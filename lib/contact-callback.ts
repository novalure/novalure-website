import { parsePhoneNumberFromString } from "libphonenumber-js/max";

export const callbackConsentText = {
  en: "I’d like NovaLure’s AI assistant to call me once about this enquiry at the number I provided.",
  de: "Ich möchte, dass mich der KI-Assistent von NovaLure zu dieser Anfrage einmal unter der angegebenen Nummer zurückruft.",
  es: "Quiero que el asistente de IA de NovaLure me llame una sola vez al número indicado para hablar de esta consulta."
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
