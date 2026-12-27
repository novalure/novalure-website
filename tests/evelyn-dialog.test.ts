import { describe, expect, it } from "vitest";
import { evelynAnswer, localEvelynReply, suggestedEdition } from "@/lib/evelyn-dialog";
import type { Locale } from "@/lib/i18n";

describe("Evelyn’s local replies", () => {
  it.each(["Buenas tardes", "Buenas noches", "Ich habe eine Frage"])("recognises %s", phrase => {
    expect(localEvelynReply("de", phrase)).not.toBeNull();
  });
  it.each([
    ["I'm a developer", "developer"], ["Für mein Maklerteam", "agent"],
    ["Käufer aus dem Ausland", "international"], ["compradores internacionales", "international"],
    ["guía para agencias", "agent"], ["promotores", "developer"],
    ["https://example.invalid/?foo=123", "general"], ["An agent for overseas buyers", "international"]
  ])("selects just a known edition for %s", (message, edition) => {
    expect(suggestedEdition(message)).toBe(edition);
  });
  const examples: [Locale, string, string, string, string, string][] = [
    ["de", "  HALLO, Evelyn! ", "Vielen Dank!", "Auf Wiedersehen.", "Ja, bitte!", "Kaufanfragen"],
    ["en", "Hello, Evelyn!", "Thank you!", "Bye.", "Tell me more", "buyer enquiries"],
    ["es", "¡Hola, Evelyn!", "Muchas gracias", "Hasta pronto", "¿Más?", "consultas"]
  ];

  it.each(examples)("handles standalone phrases in %s", (locale, hello, thanks, bye, more, topic) => {
    expect(localEvelynReply(locale, hello)).toEqual({ answer: expect.stringContaining("NovaLure"), showPrompts: true });
    expect(localEvelynReply(locale, thanks)?.showPrompts).toBe(false);
    expect(localEvelynReply(locale, bye)?.showPrompts).toBe(false);
    expect(localEvelynReply(locale, more)).toEqual({ answer: expect.stringContaining(topic), showPrompts: true });
  });

  it.each(["ja", "Nein.", "Ok!", "mehr?"])("asks for the topic after %s", text => {
    expect(localEvelynReply("de", text)?.showPrompts).toBe(true);
  });

  it.each([
    ["de", "Servus, wer bist du?", "hab nur kurz ne frage", "KI-Assistentin"],
    ["en", "Hi there, who am I chatting to?", "Morning, have you a minute?", "AI assistant"],
    ["es", "Buenas, ¿con quién hablo?", "una preguntilla", "asistente de IA"]
  ] as const)("identifies the assistant and welcomes brief questions in %s", (locale, intro, ask, role) => {
    expect(localEvelynReply(locale, intro)?.answer).toContain(role);
    expect(localEvelynReply(locale, ask)?.showPrompts).toBe(false);
    expect(localEvelynReply(locale, "?!")).toBeNull();
  });

  it.each([
    "Was bringt mir NovaLure?", "How can NovaLure help me?", "¿Qué me aporta NovaLure?",
    "Hallo, Evelyn! Was kostet das?", "Danke, wer übernimmt die Besichtigung?", "Mehr zum Honorar",
    "Hello, do you work in Spain?", "Thanks!\nHow can I get started?", "No monthly fees?",
    "¿Más información sobre honorarios?", "¡Hola! ¿Quién recibe las consultas?", "Kontakt", "€500"
  ])("leaves substantive messages to the CRM — %s", message => {
    for (const locale of ["de", "en", "es"] as const) {
      expect(localEvelynReply(locale, message)).toBeNull();
    }
  });

  const generic: [Locale, string][] = [
    ["de", "Dazu liegen mir keine ausreichenden freigegebenen Informationen vor. Bitte wenden Sie sich direkt an das zuständige Team."],
    ["en", "I do not have enough approved information to answer that. Please contact the team directly."],
    ["es", "No dispongo de suficiente información aprobada para responder. Contacta directamente con el equipo."]
  ];

  it.each(generic)("only replaces the standard missing-knowledge message in %s", (locale, answer) => {
    const status = "insufficient_knowledge";
    expect(evelynAnswer(locale, { status, answer })).not.toBe(answer);
    expect(evelynAnswer(locale, { status, answer: "Specific guidance" })).toBe("Specific guidance");
    expect(evelynAnswer(locale, { status: "grounded", answer })).toBe(answer);
    expect(evelynAnswer(locale, { status: "temporarily_unavailable", answer })).toBe(answer);
  });
});
