import { parsePhoneNumberFromString } from "libphonenumber-js/max";

export const callbackConsentText = {
  en: "I request one automated call from NovaLure’s AI assistant about this enquiry. I can be reached on this number. NovaLure will save the outcome in its CRM. Vapi processes the call in the US.",
  de: "Ich wünsche einen einmaligen automatischen Anruf des KI-Assistenten von NovaLure zu dieser Anfrage. Ich bin unter dieser Nummer erreichbar. NovaLure speichert das Ergebnis im CRM. Vapi verarbeitet das Gespräch in den USA.",
  es: "Solicito una única llamada automática del asistente de IA de NovaLure sobre esta consulta. Pueden localizarme en este número. NovaLure guardará el resultado en su CRM. Vapi procesa la llamada en EE. UU."
} as const;

// Allow Irish domestic numbers and international numbers with a country code.
export function normalizeContactPhone(raw: string): string | null {
  if (raw.length > 60 || !/^\+?[\d ().-]+$/.test(raw.trim())) return null;
  const input = raw.trim().replace(/^00/, "+");
  if (!/^(?:\+|0)/.test(input)) return null;
  const number = parsePhoneNumberFromString(input, { defaultCountry: "IE", extract: false });
  return number?.isValid() ? number.number : null;
}

const eu = new Set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split(" "));

export function isEuCallbackPhone(phone: string) {
  const number = parsePhoneNumberFromString(phone, { extract: false });
  if (!number?.country || number.number !== phone || !eu.has(number.country) || !number.isValid()) return false;
  return ["FIXED_LINE", "MOBILE", "FIXED_LINE_OR_MOBILE"].includes(number.getType() ?? "");
}
