import { NextRequest } from "next/server";
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ send: vi.fn() }));
vi.mock("resend", () => ({ Resend: class { emails = { send: mocks.send }; } }));

import { POST } from "@/app/api/contact/route";

function request(overrides: Record<string, unknown> = {}) {
  return new NextRequest("https://www.novalure.eu/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://www.novalure.eu", "x-vercel-forwarded-for": "192.0.2.1" },
    body: JSON.stringify({
      source: "asme_draft_project_check", language: "de", name: "Ada Lovelace",
      email: "ada@example.com", company: "Example Homes", role: "developer",
      inquiry: "Neubauprojekt in Wien mit Fragen zur Vertriebsübergabe.",
      phone: "+353 1 555 0123", projectUrl: "", website: "", ...overrides
    })
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("CONTACT_SENDER_EMAIL", "NovaLure <hello@novalure.eu>");
  mocks.send.mockResolvedValue({ data: { id: "email-1" }, error: null });
});

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("ASME draft contact request", () => {
  it("sends the short project context to NovaLure and acknowledges the sender", async () => {
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect(mocks.send).toHaveBeenCalledTimes(2);
    const internal = mocks.send.mock.calls[0][0] as { to: string; text: string; subject: string };
    expect(internal.to).toBe("hello@novalure.eu");
    expect(internal.subject).toContain("ASME Project Check");
    expect(internal.text).toContain("Neubauprojekt in Wien");
    const acknowledgement = mocks.send.mock.calls[1][0] as { to: string; text: string };
    expect(acknowledgement.to).toBe("ada@example.com");
    expect(acknowledgement.text).toContain("melden uns bei Ihnen");
    expect(acknowledgement.text).not.toContain("/de/kontakt/danke");
  });

  it("rejects missing project context without sending an email", async () => {
    const response = await POST(request({ inquiry: "" }));
    expect(response.status).toBe(400);
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it("discards honeypot submissions without sending an email", async () => {
    const response = await POST(request({ website: "spam.example" }));
    expect(response.status).toBe(200);
    expect(mocks.send).not.toHaveBeenCalled();
  });
});

describe("guided project enquiry", () => {
  const submissionId = "2b4d6ed5-f647-429c-a92d-f6afe4b3fe16";
  const guided = {
    services: ["project_presentation", "campaigns", "other"],
    otherService: "Verkaufsunterlagen",
    inquiry: "Ein Wohnprojekt in Wien",
    startTiming: "within_3_months",
    submissionId
  };

  it("delivers all selections and optional context in the selected language", async () => {
    const response = await POST(request({ ...guided, language: "de" }));
    expect(response.status).toBe(200);
    const [internal, internalOptions] = mocks.send.mock.calls[0];
    expect(internal.text).toContain("Projektauftritt und Visualisierung, Nachfrage und Kampagnen, Sonstiges");
    expect(internal.text).toContain("Verkaufsunterlagen");
    expect(internal.text).toContain("Ein Wohnprojekt in Wien");
    expect(internal.text).toContain("In den nächsten drei Monaten");
    expect(internal.text).not.toContain("Timestamp:");
    expect(internalOptions).toEqual({ idempotencyKey: `contact/${submissionId}` });
    expect(mocks.send.mock.calls[1][1]).toEqual({ idempotencyKey: `contact-reply/${submissionId}` });
  });

  it.each([
    ["en", "Demand and campaigns", "As soon as possible"],
    ["es", "Demanda y campañas", "Lo antes posible"]
  ])("renders selections for %s", async (language, service, timing) => {
    const response = await POST(request({ ...guided, language, services: ["campaigns"], otherService: "", startTiming: "asap" }));
    expect(response.status).toBe(200);
    expect(mocks.send.mock.calls[0][0].text).toContain(service);
    expect(mocks.send.mock.calls[0][0].text).toContain(timing);
  });

  it("accepts just a name, email, phone and a selection", async () => {
    const response = await POST(request({ ...guided, services: ["unsure"], otherService: "", inquiry: "", company: "", role: "", startTiming: "" }));
    expect(response.status).toBe(200);
    expect(mocks.send.mock.calls[0][0].text).toContain("Noch nicht sicher");
  });

  it("escapes user input in email HTML", async () => {
    const response = await POST(request({ ...guided, name: "<script>alert(1)</script>", otherService: "<img src=x>", inquiry: "<b>project</b>" }));
    expect(response.status).toBe(200);
    expect(mocks.send.mock.calls[0][0].html).toContain("&lt;img src=x&gt;");
    expect(mocks.send.mock.calls[0][0].html).not.toContain("<img src=x>");
    expect(mocks.send.mock.calls[1][0].html).not.toContain("<script>");
  });

  it.each([
    { phone: "" },
    { phone: "hello" },
    { services: [] },
    { services: ["campaigns", "campaigns"] },
    { services: ["unsure", "campaigns"] },
    { services: ["invalid"] },
    { services: "campaigns" },
    { email: "missing@example" },
    { name: " " },
    { startTiming: "tomorrow" },
    { role: "incorrect" },
    { projectUrl: "https://" },
    { otherService: "x".repeat(501) },
    { inquiry: "x".repeat(1501) },
    { submissionId: "invalid" },
    { services: ["campaigns"], otherService: "unexpected" }
  ])("rejects invalid guided input %#", async (overrides) => {
    const response = await POST(request({ ...guided, ...overrides }));
    expect(response.status).toBe(400);
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it("does not report failure when the acknowledgement throws after internal delivery", async () => {
    mocks.send.mockResolvedValueOnce({ data: { id: "internal" }, error: null }).mockRejectedValueOnce(new Error("network"));
    const response = await POST(request(guided));
    expect(response.status).toBe(200);
    expect(mocks.send).toHaveBeenCalledTimes(2);
  });

  it("does not report failure when the acknowledgement is rejected by Resend", async () => {
    mocks.send.mockResolvedValueOnce({ data: { id: "internal" }, error: null }).mockResolvedValueOnce({ data: null, error: { message: "failed" } });
    const response = await POST(request(guided));
    expect(response.status).toBe(200);
  });

  it("reports an internal delivery failure and does not send an acknowledgement", async () => {
    mocks.send.mockResolvedValueOnce({ data: null, error: { message: "failed" } });
    const response = await POST(request(guided));
    expect(response.status).toBe(500);
    expect(mocks.send).toHaveBeenCalledTimes(1);
  });

  it("uses identical internal payloads and keys for an unchanged retry", async () => {
    await POST(request(guided));
    await POST(request(guided));
    expect(mocks.send.mock.calls[0]).toEqual(mocks.send.mock.calls[2]);
    expect(mocks.send.mock.calls[1]).toEqual(mocks.send.mock.calls[3]);
  });
});
describe("one requested AI callback", () => {
  const valid = {
    submissionId: "e679b8a1-36ae-4aeb-8891-c7a29cfcad72", services: ["campaigns"],
    contactMethod: "ai", callbackWindow: "morning", aiCallbackConsent: true,
  };
  const submit = vi.fn();
  beforeEach(() => {
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("NOVALURE_CALLBACK_SECRET", "test".repeat(10));
    vi.stubEnv("NOVALURE_CALLBACK_URL", "https://www.novalure-crm.app/api/integrations/developer-callback");
    vi.stubEnv("NOVALURE_AI_CALLBACK_ENABLED", "true");
    vi.stubGlobal("fetch", submit);
    submit.mockImplementation(async () => Response.json({ accepted: true }, { status: 202 }));
  });
  it.each(["de", "en", "es"])("delivers only signed requests to the CRM for %s", async language => {
    const response = await POST(request({ ...valid, language }));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ contactMethod: "ai" });
    expect(submit).toHaveBeenCalledTimes(1);
    const [url, options] = submit.mock.calls[0];
    expect(url).toBe("https://www.novalure-crm.app/api/integrations/developer-callback");
    expect(JSON.parse(options.body)).toMatchObject({
      source: "novalure.eu", contact: { ...valid, language, phone: "+35315550123", consentVersion: "novalure-callback-v1" }
    });
    expect(options.body).not.toContain("192.0.2.1");
    const { createHmac } = await import("node:crypto");
    expect(options.headers["x-novalure-signature"]).toBe(createHmac("sha256", "test".repeat(10))
      .update("callback-v1." + options.headers["x-novalure-timestamp"] + "." + options.body).digest("hex"));
  });
  it.each(["developer", "agent", "other", ""])("preserves role %j for a requested AI callback", async role => {
    const response = await POST(request({ ...valid, role }));
    expect(response.status).toBe(200);
    expect(submit).toHaveBeenCalledTimes(1);
    expect(JSON.parse(submit.mock.calls[0][1].body).contact).toMatchObject({ role, ...valid });
  });
  it.each([{ role: "invalid" }, { role: 42 }, { role: "agent", aiCallbackConsent: false },
    { role: "", aiCallbackConsent: false }, { aiCallbackConsent: "true" }, { aiCallbackConsent: false }, { phone: "+44 20 7946 0123" },
    { phone: "+49 800 1234567" }, { submissionId: "" }, { callbackWindow: "sunday" }, { contactMethod: "email" }])
  ("rejects invalid AI requests %#", async overrides => {
    expect((await POST(request({ ...valid, ...overrides }))).status).toBe(400);
    expect(submit).not.toHaveBeenCalled();
    expect(mocks.send).not.toHaveBeenCalled();
  });
  it("prevents dispatch in preview and when disabled", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    expect((await POST(request(valid))).status).toBe(503);
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("NOVALURE_AI_CALLBACK_ENABLED", "false");
    expect((await POST(request(valid))).status).toBe(503);
    expect(submit).not.toHaveBeenCalled();
  });
  it("keeps email requests out of the callback system", async () => {
    expect((await POST(request({ ...valid, contactMethod: "email", aiCallbackConsent: false }))).status).toBe(200);
    expect(submit).not.toHaveBeenCalled();
  });
  it("records a manual contact request without any AI consent", async () => {
    expect((await POST(request({ ...valid, contactMethod: "human", aiCallbackConsent: false }))).status).toBe(200);
    expect(JSON.parse(submit.mock.calls[0][1].body).contact).toMatchObject({ contactMethod: "human", consentVersion: "", aiCallbackConsent: false });
  });
  it("does not confirm an unacknowledged callback and never retries automatically", async () => {
    submit.mockRejectedValueOnce(new Error("timeout"));
    expect((await POST(request(valid))).status).toBe(503);
    expect(submit).toHaveBeenCalledTimes(1);
    expect(mocks.send).not.toHaveBeenCalled();
  });
  it("does not invite a second request if the CRM accepted and email failed", async () => {
    mocks.send.mockRejectedValueOnce(new Error("notification failure"));
    expect((await POST(request(valid))).status).toBe(200);
    expect(submit).toHaveBeenCalledTimes(1);
  });
});
