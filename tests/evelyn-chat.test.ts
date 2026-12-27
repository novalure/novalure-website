import { afterEach, describe, expect, it, vi } from "vitest";
import { createEvelynChat } from "@/lib/evelyn-chat";

const key = `nov_pk_${"k".repeat(32)}`;
const base = "https://www.novalure-crm.app/api/public/integrations/chat";
const session = {
  status: "active",
  mode: "real_customer",
  sessionId: "11111111-2222-4333-8444-555555555555",
  sessionToken: "t".repeat(43),
  widget: { chatEnabled: true, assistantName: "Evelyn", brandName: "NovaLure", language: "de" }
};
const grounded = {
  contractVersion: "website-answer-v1",
  answerStatus: "grounded",
  answer: "NovaLure unterstützt Bauträger.",
  citations: [{ title: "Bauträger" }]
};

function mockChat(...responses: unknown[]) {
  const request = vi.fn<typeof fetch>().mockRejectedValue(new Error("Unexpected request"));
  for (const data of responses) request.mockResolvedValueOnce(data instanceof Response ? data : Response.json(data));
  vi.stubGlobal("fetch", request);
  const ask = createEvelynChat("de", key);
  const { signal } = new AbortController();
  return { request, ask, signal };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Evelyn CRM chat", () => {
  it("starts on demand, reuses only the session and sends each question separately", async () => {
    const { request, ask, signal } = mockChat(session, grounded, grounded);
    expect(request).not.toHaveBeenCalled();
    await expect(ask(" Für wen? ", signal)).resolves.toEqual({ status: "grounded", answer: grounded.answer });
    await ask("Kontakt?", signal);
    expect(request).toHaveBeenCalledTimes(3);
    const headers = { "content-type": "application/json", "x-novalure-site-key": key };
    const options = {
      method: "POST", mode: "cors", credentials: "omit", redirect: "error", referrerPolicy: "no-referrer",
      cache: "no-store", signal
    };
    expect(request).toHaveBeenNthCalledWith(1, `${base}/sessions?site_key=${key}`, {
      ...options, headers: { ...headers, "idempotency-key": expect.stringMatching(/^[0-9a-f-]{36}$/i) },
      body: JSON.stringify({ language: "de" })
    });
    ["Für wen?", "Kontakt?"].forEach((message, index) => {
      expect(request).toHaveBeenNthCalledWith(index + 2, `${base}/answers?site_key=${key}`, {
        ...options, headers: { ...headers, "x-novalure-session-token": session.sessionToken },
        body: JSON.stringify({ sessionId: session.sessionId, message })
      });
    });
  });

  it.each(["insufficient_knowledge", "temporarily_unavailable"])("preserves %s without provider details", async status => {
    const { ask, signal } = mockChat(session, {
      ...grounded, answerStatus: status, answer: "Bitte kontaktieren Sie das Team.", citations: [], operationalReason: "access_denied"
    });
    await expect(ask("Frage", signal)).resolves.toEqual({ status, answer: "Bitte kontaktieren Sie das Team." });
  });

  it.each([
    { status: "expired" }, { mode: "training" }, { sessionToken: "bad" }, { sessionId: "bad" },
    { widget: { ...session.widget, brandName: "NovaLure Studio" } },
    { widget: { ...session.widget, assistantName: "Another assistant" } },
    { widget: { ...session.widget, language: "en" } },
    { widget: { ...session.widget, chatEnabled: false } }
  ])("blocks an invalid or mismatched session before sending question #%#", async change => {
    const { request, ask, signal } = mockChat({ ...session, ...change });
    await expect(ask("Frage", signal)).rejects.toThrow("Chat unavailable");
    expect(request).toHaveBeenCalledTimes(1);
  });

  it.each([
    { contractVersion: "unknown" }, { answerStatus: "unknown" }, { answer: " " },
    { answer: "a".repeat(2401) }, { citations: [] }, { citations: [null] }
  ])("rejects malformed or unsupported answers #%#", async change => {
    const { ask, signal } = mockChat(session, { ...grounded, ...change });
    await expect(ask("Frage", signal)).rejects.toThrow("Chat unavailable");
  });

  it("drops a denied session without exposing its response or replaying the question", async () => {
    const { request, ask, signal } = mockChat(session, new Response(session.sessionToken, { status: 403 }), session, grounded);
    await expect(ask("Frage", signal)).rejects.toThrow(/^Chat unavailable$/);
    expect(request).toHaveBeenCalledTimes(2);
    await ask("Andere Frage", signal);
    expect(request.mock.calls[2][0]).toBe(`${base}/sessions?site_key=${key}`);
  });

  it("rejects malformed keys, empty or oversized messages and cancelled requests locally", async () => {
    const { request, ask, signal } = mockChat();
    await expect(createEvelynChat("de", `${key}&other=1`)("Frage", signal)).rejects.toThrow();
    await expect(ask("  ", signal)).rejects.toThrow();
    await expect(ask("x".repeat(2001), signal)).rejects.toThrow();
    await expect(ask("Frage", AbortSignal.abort())).rejects.toMatchObject({ name: "AbortError" });
    expect(request).not.toHaveBeenCalled();
  });
});
