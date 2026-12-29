"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import type { PageContent } from "@/content/pages";
import type { DraftLegalKey } from "./LegalContent";
import { MarketingLayout } from "./MarketingSections";
import shared from "./DraftHome.module.css";
import styles from "./DraftLegal.module.css";

const copy = {
  de: { contents: "Inhalt", company: "Unternehmensangaben" },
  en: { contents: "Contents", company: "Company details" },
  es: { contents: "Contenido", company: "Datos de la empresa" }
};

const callbackPrivacy = {
  de: {
    title: "Kontakt und Rückruf",
    body: "Im Kontaktformular benötigen wir Ihren Namen, Ihre E-Mail-Adresse und Ihre Telefonnummer, um Ihre Projektanfrage zuzuordnen. Wir rufen Sie nur an, wenn Sie das ausdrücklich wünschen.",
    items: [
      "Rückrufwünsche erhalten wir per E-Mail. Bei automatisierter Bearbeitung speichern wir Ihre Angaben, die Sprache, den gewünschten Zeitraum und das Ergebnis im CRM. Zum Schutz vor Missbrauch begrenzen wir diese Anfragen anhand eines aus Ihrer IP-Adresse abgeleiteten Prüfwerts.",
      "Für einen einmaligen KI-Rückruf bitten wir gesondert um Ihre Einwilligung. Wir übermitteln Ihre Rufnummer und die Sprache an Vapi. Vapi verarbeitet das Gespräch in den USA. Wir speichern im CRM das Ergebnis und den Zeitpunkt Ihrer Einwilligung. Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft unter hello@novalure.eu widerrufen."
    ]
  },
  en: {
    title: "Contact and callbacks",
    body: "The contact form requires your name, email and phone number to identify your project enquiry. We only call if you explicitly ask us to.",
    items: [
      "We receive callback requests by email. When we process a request automatically, we store your details, language, preferred time and outcome in our CRM. To prevent abuse, we limit these requests using a keyed hash of your IP address.",
      "We ask for separate consent for a single AI callback. We send your number and language to Vapi, which processes the conversation in the US. We record the outcome and the time of your consent in our CRM. You can withdraw consent for future processing at any time by emailing hello@novalure.eu."
    ]
  },
  es: {
    title: "Contacto y llamadas solicitadas",
    body: "El formulario requiere su nombre, correo electrónico y teléfono para identificar su consulta. Solo le llamaremos si lo solicita expresamente.",
    items: [
      "Recibimos las solicitudes de llamada por correo electrónico. Cuando las procesamos de forma automática, guardamos sus datos, idioma, horario preferido y resultado en nuestro CRM. Para evitar abusos, limitamos estas solicitudes mediante un código derivado de su dirección IP.",
      "Pedimos su consentimiento por separado para una única llamada de IA. Enviamos su número e idioma a Vapi, que procesa la conversación en EE. UU. Registramos el resultado y la hora de su consentimiento en el CRM. Puede retirar su consentimiento para el tratamiento futuro en cualquier momento escribiendo a hello@novalure.eu."
    ]
  }
};

const chatPrivacy = {
  de: {
    title: "Website-Chat mit Evelyn",
    body: "Einige kurze Nachrichten wie Begrüßungen beantwortet Evelyn im Browser. Bei anderen Nachrichten erhält unser CRM nach dem Absenden die einzelne Nachricht, die gewählte Sprache und technische Daten zur Sitzung und zum Schutz vor Missbrauch.",
    items: [
      "Bei passenden Fragen erstellt ein KI-Modell die Antwort. Über das Vercel AI Gateway erhält es die aktuelle Frage und Auszüge aus veröffentlichten Inhalten von NovaLure. Der bisherige Chatverlauf wird nicht an die KI übermittelt.",
      "Der Chat sendet kein Kontaktformular ab. Bitte geben Sie keine persönlichen oder vertraulichen Daten ein. Sie können uns auch direkt per E-Mail erreichen."
    ]
  },
  en: {
    title: "Website chat with Evelyn",
    body: "Evelyn answers some short messages such as greetings in your browser. For other messages, our CRM receives the individual message when you send it, your selected language and technical data used to manage the session and prevent misuse.",
    items: [
      "For relevant questions, an AI model generates the answer. It receives the current question and excerpts from NovaLure’s published content through Vercel AI Gateway. We do not send earlier chat messages to the model.",
      "The chat does not submit a contact form. Please leave out personal or confidential information. You can also email us directly."
    ]
  },
  es: {
    title: "Chat con Evelyn en el sitio web",
    body: "Evelyn responde a algunos mensajes breves, como los saludos, en el navegador. Cuando envía otros mensajes, el CRM recibe cada mensaje por separado, el idioma elegido y datos técnicos para gestionar la sesión y prevenir el uso indebido.",
    items: [
      "Cuando procede, un modelo de IA genera la respuesta. A través de Vercel AI Gateway recibe la pregunta actual y fragmentos de contenido publicado por NovaLure. No enviamos al modelo los mensajes anteriores del chat.",
      "El chat no envía ningún formulario de contacto. Evite incluir datos personales o confidenciales. También puede escribirnos directamente por correo electrónico."
    ]
  }
};

function remapLegalHref(href: string, preview: boolean) {
  if (preview && /^\/(de|en|es)\/(rechtliches|legal|aviso-legal|privacidad|cookies|eula|vercel-integration-eula)/.test(href)) {
    return `/entwurf/novalure${href}`;
  }
  return href;
}

export default function DraftLegal({ content, keyName, preview = true }: { content: PageContent; keyName: DraftLegalKey; preview?: boolean }) {
  const locale = content.locale;
  const t = copy[locale];
  const [expanded, setExpanded] = useState(false);
  const sections = (content.sections ?? []).map((section, index) => ({ ...section, id: `abschnitt-${index + 1}` }));
  if (!preview && keyName === "privacy") {
    const chat = chatPrivacy[locale];
    sections.push({
      ...chat, id: "evelyn", title: `${sections.length + 1}. ${chat.title}`,
      links: [{ href: "mailto:hello@novalure.eu", label: "hello@novalure.eu" }]
    });
    const callback = callbackPrivacy[locale];
    sections.push({
      ...callback, id: "callback", title: `${sections.length + 1}. ${callback.title}`,
      links: [{ href: "mailto:hello@novalure.eu", label: "hello@novalure.eu" }]
    });
  }

  return (
    <MarketingLayout locale={locale} preview={preview} pageKey={keyName}>
      <section className={styles.hero} id="top" aria-labelledby="legal-title">
        <div className={styles.inner}>
          <p className={shared.kicker}>{content.eyebrow}</p>
          <h1 id="legal-title">{content.title}<span aria-hidden="true">.</span></h1>
          <p className={styles.description}>{content.description}</p>
          <a className={styles.down} href="#inhalt">{t.contents}<ArrowDown size={17} aria-hidden="true" /></a>
        </div>
      </section>

      <section className={styles.document} id="inhalt">
        <div className={styles.documentInner}>
          <aside className={styles.sidebar} aria-label={t.contents}>
            <div className={styles.sidebarTop}>
              <p>{t.contents}</p>
              <button type="button" aria-expanded={expanded} aria-controls="legal-index" onClick={() => setExpanded(!expanded)}>
                {t.contents}<ChevronDown size={20} aria-hidden="true" />
              </button>
            </div>
            <nav id="legal-index" className={styles.contentsNav} aria-label={t.contents} data-expanded={expanded}>
              {sections.map((section, index) => (
                <a key={section.id} href={`#${section.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.title.replace(/^\d+\.\s*/, "")}</a>
              ))}
            </nav>
            <div className={styles.companyBox}>
              <p>{t.company}</p>
              {content.heroBullets.map((item, index) => <span key={index}>{item}</span>)}
            </div>
          </aside>

          <div className={styles.sections}>
            {sections.map(section => (
              <article className={styles.section} tabIndex={-1} id={section.id} key={section.id}>
                <div className={styles.sectionContent}>
                  <h2>{section.title}</h2>
                  <p>{section.body}</p>
                  {section.items && <ul>{section.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ul>}
                  {section.links && <div className={styles.sectionLinks}>{section.links.map((link, linkIndex) => <Link key={linkIndex} href={remapLegalHref(link.href, preview)}>{link.label}<ArrowUpRight size={15} /></Link>)}</div>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
