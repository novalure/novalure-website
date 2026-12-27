import type { Locale } from "@/lib/i18n";

const replies = {
  de: {
    hello: "Hallo! Was interessiert Sie an NovaLure besonders?",
    identity: "Ich bin Evelyn, die KI-Assistentin von NovaLure. Was möchten Sie wissen?",
    listening: "Natürlich, fragen Sie einfach. Worum geht es?",
    thanks: "Sehr gern! Wenn Sie noch etwas wissen möchten, fragen Sie einfach.",
    bye: "Auf Wiedersehen und einen schönen Tag!",
    clarify: "Geht es Ihnen um die Vermarktung Ihres Projekts, um Kaufanfragen oder um das Honorar?",
    unknown: "Das kann ich Ihnen nicht sicher sagen. Am besten fragen Sie unser Team direkt.",
    generic: "Dazu liegen mir keine ausreichenden freigegebenen Informationen vor. Bitte wenden Sie sich direkt an das zuständige Team."
  },
  en: {
    hello: "Hello! What would you like to know about NovaLure?",
    identity: "I’m Evelyn, NovaLure’s AI assistant. What would you like to know?",
    listening: "Of course. What would you like to ask?",
    thanks: "You’re welcome! Feel free to ask if anything else comes to mind.",
    bye: "Goodbye! Have a lovely day.",
    clarify: "Are you asking about marketing your development, buyer enquiries or fees?",
    unknown: "I’m not sure about that. Our team is the best place to ask.",
    generic: "I do not have enough approved information to answer that. Please contact the team directly."
  },
  es: {
    hello: "¡Hola! ¿Qué le gustaría saber sobre NovaLure?",
    identity: "Soy Evelyn, la asistente de IA de NovaLure. ¿En qué puedo ayudarle?",
    listening: "Claro, dígame. ¿Qué le gustaría saber?",
    thanks: "¡De nada! Si tiene otra pregunta, aquí estoy.",
    bye: "¡Hasta pronto! Que tenga un buen día.",
    clarify: "¿Le interesa la promoción de su proyecto, las consultas de compradores o los honorarios?",
    unknown: "No puedo confirmárselo con certeza. Le sugiero que consulte directamente a nuestro equipo.",
    generic: "No dispongo de suficiente información aprobada para responder. Contacta directamente con el equipo."
  }
};

// Match only complete conversational phrases. A greeting plus a question
// must reach the CRM as the original, unmodified message.
export function localEvelynReply(locale: Locale, message: string) {
  const text = message.toLowerCase().normalize("NFC").replace(/[.,!?¡¿…]+/g, " ").trim().replace(/\s+/g, " ");
  const t = replies[locale];
  const phrase = text.replace(/^(hallo|hi there|hi|hey|guten tag|guten morgen|guten abend|moin|servus|hello|good morning|morning|good afternoon|good evening|hola buenas|hola|buenos días|buenas tardes|buenas noches|buenas)( evelyn)?( |$)/, "");
  if (text && !phrase) {
    return { answer: t.hello, showPrompts: true };
  }
  if (/^(wer bist du|wer sind sie|bist du (ein mensch|eine ki|ein bot)|mit wem (spreche|schreibe) ich|who are you|who am i (chatting|talking|speaking) (to|with)|are you (a real person or a bot|human|a bot|a person|an ai)|con quién hablo|quién eres|eres (una persona o una ia|una ia|un bot|una persona))$/.test(phrase)) {
    return { answer: t.identity, showPrompts: true };
  }
  if (/^((ich )?hab(e)? (nur )?(kurz )?(ne|eine) frage|bin ich hier richtig|darf ich (etwas|was) fragen|have you (got )?a minute|can i ask (you )?(something|a question)|una preguntilla|una pregunta|puedo (hacerle |hacerte )?una pregunta)$/.test(phrase)) {
    return { answer: t.listening, showPrompts: false };
  }
  if (/^(danke|vielen dank|danke schön|dankeschön|besten dank|thanks|thank you|thanks a lot|thank you very much|gracias|muchas gracias)( evelyn)?$/.test(text)) {
    return { answer: t.thanks, showPrompts: false };
  }
  if (/^(tschüss|tschüssi|tschüs|tschuess|auf wiedersehen|bis bald|ciao|bye|goodbye|see you|adiós|adios|hasta luego|hasta pronto)( evelyn)?$/.test(text)) {
    return { answer: t.bye, showPrompts: false };
  }
  if (/^(ok|okay|ja|ja bitte|nein|mehr|mehr bitte|mehr dazu|yes|yes please|no|more|more please|tell me more|sí|si|sí por favor|más|mas|más por favor|vale)$/.test(text)) {
    return { answer: t.clarify, showPrompts: true };
  }
  return null;
}

export function evelynAnswer(locale: Locale, result: { status: string; answer: string }) {
  const t = replies[locale];
  return result.status === "insufficient_knowledge" && result.answer === t.generic ? t.unknown : result.answer;
}

// Only an edition name can enter the link, never free text from the chat.
export function suggestedEdition(question: string) {
  const q = question.toLowerCase().normalize("NFC");
  if (/international|internacional|ausland|ausländisch|overseas|abroad|extranjero/.test(q)) return "international";
  if (/makler|\bagents?\b|\bagenc(y|ies)\b|agencias?|inmobiliaria|rückruf|first call|primera llamada/.test(q)) return "agent";
  if (/bauträger|entwickler|developer|promotor|kampagne|campaign|campaña/.test(q)) return "developer";
  return "general";
}
