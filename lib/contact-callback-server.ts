import { createHmac } from "node:crypto";
import { isIP } from "node:net";

const endpoint = "https://www.novalure-crm.app/api/integrations/developer-callback";
export function callbacksEnabled() {
  return process.env.NOVALURE_AI_CALLBACK_ENABLED === "true" &&
    process.env.NOVALURE_CALLBACK_URL === endpoint &&
    /^[!-~]{32,256}$/.test(process.env.NOVALURE_CALLBACK_SECRET ?? "") &&
    (process.env.VERCEL_ENV === "production" || process.env.NODE_ENV === "development");
}

type Contact = {
  submissionId: string;
  language: "en" | "de" | "es";
  name: string;
  company: string;
  role: string;
  phone: string;
  email: string;
  inquiry: string;
  services: string[];
  contactMethod: "ai" | "human";
  callbackWindow: "next" | "morning" | "afternoon";
  aiCallbackConsent: boolean;
};

export async function registerCallback(headers: Headers, contact: Contact) {
  const secret = process.env.NOVALURE_CALLBACK_SECRET;
  const ip = headers.get("x-vercel-forwarded-for")?.trim();
  if (!secret || !callbacksEnabled() || process.env.VERCEL_ENV !== "production" || !ip || !isIP(ip)) return false;
  const sign = (message: string) => createHmac("sha256", secret).update(message).digest("hex");
  const body = JSON.stringify({
    source: "novalure.eu",
    clientHash: sign("callback-client-v1." + ip),
    contact: { ...contact, consentVersion: contact.aiCallbackConsent ? "novalure-callback-v1" : "" },
  });
  const timestamp = String(Date.now());
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
      headers: {
        "content-type": "application/json",
        "x-novalure-timestamp": timestamp,
        "x-novalure-signature": sign("callback-v1." + timestamp + "." + body),
      },
    });
    return response.status === 202 && (await response.json())?.accepted === true;
  } catch {
    return false;
  }
}
