"use client";

import Image from "next/image";
import Link from "next/link";
import { NovalureWordmark } from "@/components/NovalureWordmark";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useEffect, useState } from "react";
import type { PageContent } from "@/content/pages";
import { siteHome, sitePath, sitePlaybookPath, siteProjectConversationPath } from "./SiteRoutes";
import chrome from "./DraftLegal.module.css";
import styles from "./DraftEditorialPage.module.css";
import StaffLoginLink from "./StaffLoginLink";
import ManagedServiceBrief from "./ManagedServiceBrief";
import BuyerHandoverExample from "./BuyerHandoverExample";

const ui = {
  de: { back: "Zur Startseite", contents: "Inhalte", next: "Nächster Schritt", check: "Projektgespräch anfragen", guide: "Passendes Playbook ansehen", questions: "Häufige Fragen", legal: "Rechtliches", contact: "Kontakt", imprint: "Impressum", privacy: "Datenschutz", cookies: "Cookies", example: "Illustratives Beispiel – keine echten Kundendaten." },
  en: { back: "Back to homepage", contents: "Explore", next: "Next step", check: "Request a project consultation", guide: "Explore the relevant playbook", questions: "Common questions", legal: "Legal", contact: "Contact", imprint: "Imprint", privacy: "Privacy", cookies: "Cookies", example: "Illustrative example – no real customer data." },
  es: { back: "Volver al inicio", contents: "Explorar", next: "Siguiente paso", check: "Solicitar una reunión", guide: "Ver el playbook correspondiente", questions: "Preguntas frecuentes", legal: "Información legal", contact: "Contacto", imprint: "Aviso legal", privacy: "Privacidad", cookies: "Cookies", example: "Ejemplo ilustrativo – sin datos reales de clientes." }
} as const;

const covers = {
  developer: "project-demand",
  agent: "owned-demand"
} as const;

export default function DraftEditorialPage({ content, preview = true }: { content: PageContent; preview?: boolean }) {
  const locale = content.locale;
  const t = ui[locale];
  const [scrolled, setScrolled] = useState(false);
  const homeHref = siteHome(locale, preview);
  const contactHref = siteProjectConversationPath(locale, preview, content.key === "developers" ? "developer" : undefined);
  const edition = content.key === "agents" ? "agent" : "developer";
  const guideHref = `${sitePlaybookPath(locale, preview, edition)}#anfrage`;
  const isDeveloper = content.key === "developers";
  const isAudience = isDeveloper || content.key === "agents";
  const isInquiryThanks = content.key === "auditThanks";
  const developerIntro = {
    de: "So wird aus Interesse ein Besichtigungswunsch",
    en: "How interest turns into viewing requests",
    es: "Del interés a la solicitud de visita"
  }[locale];
  const developerProcess = {
    de: { bullets: ["Wir machen Ihr Projekt sichtbar: mit Projektseite, Visualisierung, Exposé und Kampagnen.", "Wir klären Interesse, Budget und Zeitrahmen und betreuen Interessenten bis zum Besichtigungswunsch.", "Ihr Team erhält die vorbereitete Übergabe und übernimmt die Besichtigung vor Ort."], image: "Beispielvisualisierung eines Neubauprojekts" },
    en: { bullets: ["We make your development visible with a project website, visualisations, a sales brochure and campaigns.", "We establish interest, budget and timing, and follow up until a buyer requests a viewing.", "Your team receives the buyer’s details and next step, and handles the viewing."], image: "Sample visualisation of a new development" },
    es: { bullets: ["Damos visibilidad a su promoción con una web, visualizaciones, un dossier comercial y campañas.", "Aclaramos el interés, el presupuesto y los plazos, y atendemos al comprador hasta que solicita una visita.", "Su equipo recibe la información y el siguiente paso, y se encarga de la visita."], image: "Ejemplo de visualización de una promoción de obra nueva" }
  }[locale];
  const inquiryReceived = {
    de: ["Ihre Anfrage ist eingegangen.", "Wir melden uns per E-Mail mit dem nächsten Schritt. Ein Termin ist noch nicht gebucht."],
    en: ["We received your enquiry.", "We’ll email you about the next step. No appointment has been booked yet."],
    es: ["Hemos recibido su consulta.", "Le escribiremos por correo electrónico para indicarle el siguiente paso. Aún no se ha reservado ninguna cita."]
  }[locale];
  const isSystem = content.key === "handover";
  const isThankYou = content.key === "playbookThanks" || content.key === "auditThanks";

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <main className={chrome.page}>
    <header className={chrome.header}><nav className={`${chrome.nav} ${scrolled ? chrome.navScrolled : ""}`} aria-label={t.contents}>
      <Link className={chrome.brand} href={homeHref}><NovalureWordmark /></Link>
      <div className={chrome.headerLinks}><Link href={homeHref}>{t.back}</Link>{!isInquiryThanks && <a href="#inhalt">{t.contents}</a>}</div>
      <div className={chrome.localeSwitch} aria-label="Language">{(["de", "en", "es"] as const).map((lang) => <Link key={lang} href={sitePath(lang, content.key, preview)} hrefLang={lang} aria-current={lang === locale ? "page" : undefined}>{lang.toUpperCase()}</Link>)}</div>
    </nav></header>

    <section className={styles.hero} aria-labelledby="editorial-title"><div className={styles.heroGlow} aria-hidden="true" /><div className={styles.wrap}>
      <span className={styles.eyebrow}>{content.eyebrow}</span>
      <h1 id="editorial-title">{isInquiryThanks ? inquiryReceived[0] : content.title}</h1><p className={styles.lead}>{isInquiryThanks ? inquiryReceived[1] : content.description}</p>
      <div className={styles.heroActions}>{isInquiryThanks ? <Link className={styles.lightButton} href={homeHref}>{t.back}<ArrowLeft size={17} /></Link> : isDeveloper ? <><Link className={styles.lightButton} href={contactHref}>{t.check}<ArrowRight size={17} /></Link><a className={styles.textLight} href="#inhalt">{t.contents}<ArrowDown size={16} /></a></> : <><a className={styles.lightButton} href="#inhalt">{t.contents}<ArrowDown size={17} /></a><Link className={styles.textLight} href={contactHref}>{t.check}<ArrowUpRight size={16} /></Link></>}</div>
      <div className={styles.heroBottom}><span>NovaLure CLG</span><span>{locale.toUpperCase()} / 2026</span></div>
    </div></section>

    {isDeveloper && <BuyerHandoverExample locale={locale} />}

    {!isInquiryThanks && <><section className={styles.body} id="inhalt"><div className={styles.wrap}>
      {isAudience && <div className={styles.introGrid}><div className={isDeveloper ? styles.projectSampleWrap : styles.cover}>{isDeveloper ? <figure className={styles.projectSample}><Image src="/images/ai-render-15594499.jpg" alt={developerProcess.image} width={600} height={360} /><figcaption>{developerProcess.image}</figcaption></figure> : <Image src={`/playbooks/covers/novalure-${covers[edition]}-${locale}.png`} alt="" width={300} height={424} />}</div><div><span className={styles.sectionLabel}>01 / {content.eyebrow}</span><h2>{isDeveloper ? developerIntro : content.title}</h2><ul className={styles.bullets}>{(isDeveloper ? developerProcess.bullets : content.heroBullets).map((bullet, index) => <li key={bullet}>{isDeveloper ? <span className={styles.processNumber} aria-hidden="true">0{index + 1}</span> : <Check size={18} />}{bullet}</li>)}</ul><Link className={isDeveloper ? styles.guideLink : styles.blueButton} href={guideHref}>{t.guide}<ArrowUpRight size={18} /></Link></div></div>}
      {isSystem && <div className={styles.systemExample}><span className={styles.sectionLabel}>01 / {content.eyebrow}</span><div className={styles.systemGrid}>{content.heroBullets.map((bullet, index) => <div key={bullet}><span>0{index + 1}</span><strong>{bullet}</strong></div>)}</div><p>{t.example}</p></div>}
      {isThankYou && <div className={styles.thanks}><span className={styles.sectionLabel}>01 / {content.eyebrow}</span><ul className={styles.bullets}>{content.heroBullets.map((bullet) => <li key={bullet}><Check size={18} />{bullet}</li>)}</ul></div>}
      {content.sections && <div className={styles.sections}>{content.sections.map((section, index) => <article className={styles.section} key={section.title}><span className={styles.sectionLabel}>{String(index + 2).padStart(2, "0")}</span><div><h2>{section.title}</h2><p>{section.body}</p>{section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}</div></article>)}</div>}
      {content.faq && <div className={styles.faq}><span className={styles.sectionLabel}>{t.questions}</span><h2>{t.questions}</h2><div>{content.faq.slice(0, 5).map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></div>}
    </div></section>

    <section className={styles.finalCta}><div className={styles.wrap}><span className={styles.eyebrow}>{t.next}</span><h2>{isSystem ? content.description : content.title}</h2><div><Link className={styles.lightButton} href={content.key === "auditThanks" ? homeHref : content.key === "playbookThanks" ? sitePlaybookPath(locale, preview) : contactHref}>{content.key === "auditThanks" ? t.back : content.key === "playbookThanks" ? t.guide : t.check}<ArrowRight size={18} /></Link>{(isAudience || isThankYou) && <Link className={styles.textLight} href={isAudience ? guideHref : contactHref}>{isAudience ? t.guide : t.check}<ArrowUpRight size={16} /></Link>}</div></div></section>

    {(isAudience || isSystem) && <ManagedServiceBrief locale={locale} />}</>}
    <footer className={chrome.footer}><div className={chrome.footerInner}><div className={chrome.footerTop}>
      <div><Link className={chrome.footerBrand} href={homeHref}><NovalureWordmark /></Link><p>NovaLure CLG · Dublin 2, Ireland</p></div>
      <nav aria-label={t.legal}><p>{t.legal}</p><Link href={sitePath(locale, "imprint", preview)}>{t.imprint}</Link><Link href={sitePath(locale, "privacy", preview)}>{t.privacy}</Link><Link href={sitePath(locale, "cookies", preview)}>{t.cookies}</Link></nav>
      <div className={chrome.footerContact}><p>{t.contact}</p><a href="mailto:hello@novalure.eu">hello@novalure.eu</a><Link href={homeHref}><ArrowLeft size={14} />{t.back}</Link></div>
    </div><Link className={chrome.footerWordmark} href={homeHref}><NovalureWordmark /></Link><div className={chrome.footerBottom}><span>© 2026 NovaLure CLG</span><div><StaffLoginLink locale={locale} />{(["de", "en", "es"] as const).map((lang) => <Link key={lang} href={sitePath(lang, content.key, preview)} hrefLang={lang}>{lang.toUpperCase()}</Link>)}</div></div></div></footer>
  </main>;
}
