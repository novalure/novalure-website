import type { Locale } from "@/lib/i18n";
import type { PlaybookType } from "@/lib/playbooks-meta";

export type PlaybookCatalogItem = {
  key: PlaybookType;
  audience: string;
  title: string;
  subtitle: string;
  learns: string[];
};

export const playbookCatalog: Record<Locale, PlaybookCatalogItem[]> = {
  de: [
    {
      key: "developer",
      audience: "Bauträger / Projektvertrieb",
      title: "Vermarktungsstart",
      subtitle: "So prüfen Bauträger in Irland, welche Kampagne einen Käufer auf die verkaufte Wohnung aufmerksam gemacht hat.",
      learns: [
        "Welche Wohnung zeigt die Anzeige und passt der Grundriss dazu?",
        "Welche Angaben erhält Ihr Vertriebsteam oder Ihr Makler vor dem ersten Rückruf?",
        "Welche ursprüngliche Anfrage und welcher Verkaufsbeleg stützen die Zuordnung zur Kampagne?"
      ]
    },
    {
      key: "agent",
      audience: "Makler / Agentur",
      title: "Neubau für Makler",
      subtitle: "Zwei Arbeitsblätter für den Projektstart und den ersten Anruf. Das Beispiel zeigt einen Neubau bei Dublin.",
      learns: [
        "Welche Anzeige und welchen Grundriss brauchen Sie beim Rückruf?",
        "Was möchte die Käuferin vor Ort prüfen?",
        "Wer bestätigt den Termin, nennt den Treffpunkt und bringt die Unterlagen mit?"
      ]
    },
    {
      key: "international",
      audience: "Vertriebsteams und Makler",
      title: "Internationale Käufer",
      subtitle: "Ein Arbeitsblatt für Vertriebsteams und Makler in Irland, die Kaufanfragen aus dem Ausland erhalten.",
      learns: [
        "Weiß Ihr Team, welche Kampagne und welches Haus die Anfrage ausgelöst haben?",
        "Wer kann in der gewünschten Sprache anrufen und wie spät ist es dann an beiden Orten?",
        "Hat Ihr Vertrieb oder Makler vor der Reisebuchung den Zugang zum gewünschten Haus bestätigt?"
      ]
    }
  ],
  en: [
    {
      key: "developer",
      audience: "Developer / project sales",
      title: "New Homes Launch",
      subtitle: "A checklist for developers in Ireland to trace a completed sale back to the original campaign enquiry.",
      learns: [
        "Which apartment does the ad show, and does the floor plan match?",
        "What does your sales team or estate agent receive before the first call?",
        "Which original enquiry and completion record support the campaign attribution?"
      ]
    },
    {
      key: "agent",
      audience: "Estate agency / brokerage",
      title: "New Homes for Agents",
      subtitle: "Two worksheets for the launch and the first call, with a worked example from a development near Dublin.",
      learns: [
        "Which ad and floor plan should you have open when you call?",
        "What does the buyer want to check in person?",
        "Who confirms the time, meeting point and documents for the viewing?"
      ]
    },
    {
      key: "international",
      audience: "Sales teams and estate agents",
      title: "International Buyers",
      subtitle: "A worksheet for sales teams and estate agents in Ireland handling enquiries from buyers abroad.",
      learns: [
        "Does your team know which campaign and home prompted the enquiry?",
        "Who can call in the buyer’s preferred language, and what time is that in each city?",
        "Has your sales team or agent confirmed access to the home before the buyer books travel?"
      ]
    }
  ],
  es: [
    {
      key: "developer",
      audience: "Promotor / venta de obra nueva",
      title: "Lanzamiento de obra nueva",
      subtitle: "Una guía para promotores en Irlanda, desde el primer anuncio hasta la confirmación de la venta de una vivienda.",
      learns: [
        "¿Qué vivienda muestra el anuncio y coincide con el plano?",
        "¿Qué información recibe su equipo comercial o su agente antes de llamar?",
        "¿Qué consulta original y qué justificante de venta respaldan la atribución a la campaña?"
      ]
    },
    {
      key: "agent",
      audience: "Agencia / equipo comercial",
      title: "Obra nueva para agencias",
      subtitle: "Dos fichas para preparar la campaña y la primera llamada, con un ejemplo de una promoción cerca de Dublín.",
      learns: [
        "¿Qué anuncio y qué plano conviene tener a mano al llamar?",
        "¿Qué quiere comprobar la compradora durante la visita?",
        "¿Quién confirma la hora y el punto de encuentro y lleva la documentación?"
      ]
    },
    {
      key: "international",
      audience: "Equipos comerciales y agentes",
      title: "Compradores internacionales",
      subtitle: "Una ficha para equipos comerciales y agentes en Irlanda que reciben consultas de compradores del extranjero.",
      learns: [
        "¿Sabe su equipo qué campaña y qué vivienda dieron lugar a la consulta?",
        "¿Quién puede llamar en el idioma solicitado y qué hora será en cada ciudad?",
        "¿Ha confirmado su equipo o su agente el acceso a la vivienda antes de que el comprador reserve el viaje?"
      ]
    }
  ]
};

// Keep pages that offer only the two primary guides in sync with the catalogue.
export function primaryPlaybooks(locale: Locale) {
  return playbookCatalog[locale].filter(
    (guide): guide is PlaybookCatalogItem & { key: "developer" | "agent" } => guide.key !== "international"
  );
}
