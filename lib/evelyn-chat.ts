import type { Locale } from "@/lib/i18n";

type Answer = {
  status: "grounded" | "insufficient_knowledge" | "temporarily_unavailable";
  answer: string;
};

const endpoint = "https://www.novalure-crm.app/api/public/integrations/chat";
const siteKeyPattern = /^nov_pk_[A-Za-z0-9_-]{24,80}$/;
const sessionIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readSession(data: unknown, locale: Locale) {
  if (
    !isObject(data) || data.status !== "active" || data.mode !== "real_customer" ||
    !isObject(data.widget) || data.widget.chatEnabled !== true ||
    data.widget.brandName !== "NovaLure" || data.widget.assistantName !== "Evelyn" ||
    data.widget.language !== locale ||
    typeof data.sessionId !== "string" || !sessionIdPattern.test(data.sessionId) ||
    typeof data.sessionToken !== "string" || !/^[A-Za-z0-9_-]{32,128}$/.test(data.sessionToken)
  ) throw new Error("Invalid CRM session");
  return { id: data.sessionId, token: data.sessionToken };
}

function readAnswer(data: unknown): Answer {
  if (
    !isObject(data) || data.contractVersion !== "website-answer-v1" ||
    (data.answerStatus !== "grounded" && data.answerStatus !== "insufficient_knowledge" &&
      data.answerStatus !== "temporarily_unavailable") ||
    typeof data.answer !== "string" || !data.answer.trim() || data.answer.length > 2400 ||
    !Array.isArray(data.citations) || data.citations.length > 5 ||
    (data.answerStatus === "grounded") !== (data.citations.length > 0) ||
    !data.citations.every(item => isObject(item) && typeof item.title === "string" && item.title.trim())
  ) throw new Error("Invalid CRM answer");
  return { status: data.answerStatus, answer: data.answer.trim() };
}

export function createEvelynChat(locale: Locale, siteKey: string) {
  // Only this instance owns its session. Never send earlier turns or CRM cookies.
  let session: ReturnType<typeof readSession> | undefined;
  let pending = false;

  return async (message: string, signal: AbortSignal): Promise<Answer> => {
    const question = message.trim();
    if (pending || !siteKeyPattern.test(siteKey) || !question || question.length > 2000 || question.includes("\0")) {
      throw new Error("Invalid chat request");
    }

    async function post(path: "sessions" | "answers", body: object, headers: Record<string, string>): Promise<unknown> {
      signal.throwIfAborted();
      const response = await fetch(`${endpoint}/${path}?site_key=${siteKey}`, {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        redirect: "error",
        referrerPolicy: "no-referrer",
        cache: "no-store",
        signal,
        headers: { "content-type": "application/json", "x-novalure-site-key": siteKey, ...headers },
        body: JSON.stringify(body)
      });
      if (!response.ok) throw new Error("CRM request failed");
      return response.json();
    }

    pending = true;
    try {
      if (!session) {
        const data = await post("sessions", { language: locale }, { "idempotency-key": crypto.randomUUID() });
        session = readSession(data, locale);
      }
      const data = await post("answers", { sessionId: session.id, message: question }, {
        "x-novalure-session-token": session.token
      });
      signal.throwIfAborted();
      return readAnswer(data);
    } catch {
      session = undefined;
      if (signal.aborted) throw new DOMException("Chat cancelled", "AbortError");
      throw new Error("Chat unavailable");
    } finally {
      pending = false;
    }
  };
}
