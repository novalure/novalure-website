
import type { Locale } from "@/lib/i18n";
import styles from "./BuyerHandoverExample.module.css";

const examples = {
  de: {
    label: "Beispiel einer Übergabe", title: "Was Ihr Vertrieb bekommt.",
    intro: "Wir betreuen Interessenten bis zum konkreten Besichtigungswunsch. Ihr Team übernimmt die Besichtigung vor Ort.",
    facts: [["Wunscheinheit", "3-Zimmer-Wohnung mit Terrasse"], ["Budgetrahmen", "Bis 450.000 € laut Interessent"], ["Kaufzeitraum", "In den nächsten drei Monaten"], ["Nächster Schritt", "Besichtigung gewünscht. Ihr Team stimmt den Termin ab."]],
    note: "Fiktives Beispiel, keine echten Kundendaten."
  },
  en: {
    label: "Example handover", title: "What your sales team receives.",
    intro: "We look after prospects until they request a viewing. Your team takes it from there and shows them the property.",
    facts: [["Preferred unit", "Two-bedroom apartment with a terrace"], ["Budget range", "Up to €450,000, stated by the buyer"], ["Purchase timeframe", "Within the next three months"], ["Next step", "Viewing requested. Your team arranges the appointment."]],
    note: "Illustrative example, not real buyer data."
  },
  es: {
    label: "Ejemplo de entrega", title: "Qué recibe su equipo comercial.",
    intro: "Atendemos a los interesados hasta que solicitan una visita. Su equipo se encarga de mostrarles la vivienda.",
    facts: [["Vivienda de interés", "Piso de dos dormitorios con terraza"], ["Presupuesto", "Hasta 450.000 €, según el interesado"], ["Plazo de compra", "En los próximos tres meses"], ["Siguiente paso", "Visita solicitada. Su equipo acuerda la cita."]],
    note: "Ejemplo ficticio, sin datos reales de compradores."
  }
} as const;

export default function BuyerHandoverExample({ locale }: { locale: Locale }) {
  const copy = examples[locale];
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
