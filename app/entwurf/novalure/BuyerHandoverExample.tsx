
import type { Locale } from "@/lib/i18n";
import styles from "./BuyerHandoverExample.module.css";

export const handoverExamples = {
  de: {
    label: "Beispiel einer Übergabe", title: "Was Ihr Team erhält.",
    intro: "Ihr Vertriebsteam oder Ihr Makler erhält die Anfrage direkt, klärt offene Fragen und vereinbart die Besichtigung.",
    facts: [["Wunschwohnung", "Dreizimmerwohnung mit Terrasse"], ["Kontaktwunsch", "Rückruf am Nachmittag"], ["Kaufzeitraum", "In den nächsten drei Monaten"], ["Nächster Schritt", "Besichtigungswunsch beim Rückruf besprechen."]],
    note: "Fiktives Beispiel, keine echten Kundendaten."
  },
  en: {
    label: "Example handover", title: "What your team receives.",
    intro: "We send the buyer’s details straight to your sales team or estate agent so they can answer questions and arrange a viewing.",
    facts: [["Preferred home", "Two-bedroom apartment with a terrace"], ["Contact preference", "Afternoon phone call"], ["Purchase timeframe", "Within the next three months"], ["Next step", "Call to arrange the requested viewing."]],
    note: "Illustrative example, not real buyer data."
  },
  es: {
    label: "Ejemplo de consulta", title: "Qué recibe su equipo.",
    intro: "Enviamos la consulta a su equipo comercial o a su agente inmobiliario para que resuelva las dudas del comprador y organice la visita.",
    facts: [["Vivienda de interés", "Piso de dos dormitorios con terraza"], ["Contacto preferido", "Llamada por la tarde"], ["Plazo de compra", "En los próximos tres meses"], ["Siguiente paso", "Llamar para concertar la visita solicitada."]],
    note: "Ejemplo ficticio, sin datos reales de compradores."
  }
} as const;

export default function BuyerHandoverExample({ locale }: { locale: Locale }) {
  const copy = handoverExamples[locale];
  return (
    <section className={styles.section} aria-labelledby="buyer-handover-example">
      <div className={styles.inner}>
        <div>
          <p className={styles.eyebrow}>{copy.label}</p>
          <h2 id="buyer-handover-example">{copy.title}</h2>
          <p className={styles.intro}>{copy.intro}</p>
        </div>
        <div className={styles.card}>
          <dl>{copy.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p className={styles.note}>{copy.note}</p>
        </div>
      </div>
    </section>
  );
}
