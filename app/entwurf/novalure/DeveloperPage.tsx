"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import { useRef } from "react";
import type { PageContent } from "@/content/pages";
import ProjectQuestions from "./ProjectQuestions";
import BuyerHandoverExample from "./BuyerHandoverExample";
import { homeCopy } from "./DraftHomeCopy";
import { MarketingFooter, MarketingHeader, Partnership } from "./MarketingSections";
import { sitePlaybookPath, siteProjectConversationPath } from "./SiteRoutes";
import shared from "./DraftHome.module.css";
import styles from "./DeveloperPage.module.css";

const labels = {
  en: {
    skip: "Skip to content",
    film: "Watch project film", close: "Close film", filmTitle: "Architectural visualisation of a residential courtyard",
    model: "One setup. Shared success.",
    process: "From plans to buyer enquiries.",
    role: "We run the marketing. Your sales team or estate agent handles viewings, negotiations and sales.",
    guide: "Get the developer playbook",
    faq: "Frequently asked questions", questions: "Before you launch.",
    contact: "Planning your next launch?",
    brief: "Tell us where you’re building, which homes you’re releasing and when you plan to launch."
  },
  de: {
    skip: "Zum Inhalt",
    film: "Projektfilm ansehen", close: "Film schließen", filmTitle: "Architekturvisualisierung einer Wohnanlage mit Innenhof",
    model: "Einmal einrichten. Erfolg teilen.",
    process: "Vom Bauplan zur Kaufanfrage.",
    role: "Wir übernehmen das Marketing. Ihr Vertriebsteam oder Ihr Makler führt die Besichtigungen und Verhandlungen und betreut den Verkauf.",
    guide: "Leitfaden für Bauträger anfordern",
    faq: "Häufige Fragen", questions: "Vor dem Verkaufsstart.",
    contact: "Wann startet Ihr nächstes Projekt?",
    brief: "Erzählen Sie uns, wo Sie bauen, welche Wohnungen oder Häuser Sie anbieten und wann der Verkauf beginnt."
  },
  es: {
    skip: "Saltar al contenido",
    film: "Ver vídeo del proyecto", close: "Cerrar vídeo", filmTitle: "Visualización arquitectónica de una promoción con patio interior",
    model: "Un pago inicial. Éxito compartido.",
    process: "De los planos a las primeras consultas.",
    role: "Nos ocupamos del marketing. Su equipo comercial o su agente inmobiliario gestiona las visitas, la negociación y la venta.",
    guide: "Solicitar la guía para promotores",
    faq: "Preguntas frecuentes", questions: "Antes del lanzamiento.",
    contact: "¿Cuándo sale a la venta su próxima promoción?",
    brief: "Cuéntenos dónde va a construir, qué viviendas va a ofrecer y cuándo prevé iniciar la venta."
  }
};

export default function DeveloperPage({ content, preview }: { content: PageContent; preview: boolean }) {
  const locale = content.locale;
  const t = labels[locale];
  const home = homeCopy[locale];
  const contactHref = siteProjectConversationPath(locale, preview, "developer");
  const guideHref = `${sitePlaybookPath(locale, preview, "developer")}#anfrage`;

  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  function openFilm() {
    dialog.current?.showModal();
    void video.current?.play().catch(() => { /* Native controls remain available. */ });
  }

  return (
    <main className={`${shared.draft} ${styles.page}`} lang={locale}>
      <a className={styles.skipLink} href="#start">{t.skip}</a>
      <MarketingHeader locale={locale} preview={preview} pageKey="developers" />

      <section id="start" tabIndex={-1} className={`${shared.hero} ${styles.hero}`} aria-labelledby="developer-title">
        <Image src="/images/ai-render-15594499.jpg" alt="" className={`${shared.heroImage} ${styles.terrace}`} fill preload sizes="100vw" />
        <div className={styles.shade} aria-hidden="true" />
        <div className={shared.heroContent}>
          <p className={shared.kicker}>{content.eyebrow}</p>
          <h1 id="developer-title">{content.title}</h1>
          <p className={shared.heroLead}>{content.description}</p>
          <div className={shared.heroActions}>
            <Link className={shared.heroCta} href={contactHref}>{content.primaryCta.label}<ArrowRight size={20} aria-hidden="true" /></Link>
            <a className={shared.exampleLink} href="#inhalt">{content.secondaryCta.label}<ArrowDown size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <div className={styles.heroBar}>
          <a href="#ansatz">{home.heroNote}</a>
          <button className={styles.watch} onClick={openFilm} type="button" aria-haspopup="dialog">
            <span className={styles.playIcon}><Play size={16} fill="currentColor" aria-hidden="true" /></span>
            {t.film}
          </button>
        </div>
      </section>

      <Partnership locale={locale} title={t.model} />

      <section className={styles.process} id="inhalt" aria-labelledby="process-title">
        <div className={styles.wrap}>
          <div className={styles.processIntro}>
            <div>
              <p className={shared.kicker}>{home.process}</p>
              <h2 id="process-title">{t.process}</h2>
              <p className={styles.role}>{t.role}</p>
            </div>
            <button type="button" className={styles.filmPreview} aria-haspopup="dialog" onClick={openFilm}>
              <Image src="/images/project-material-poster.jpg" alt="" fill sizes="(max-width: 900px) 88vw, 43vw" />
              <span className={styles.playIcon}><Play size={22} fill="currentColor" aria-hidden="true" /></span>
              <span className={styles.caption}>{t.film}</span>
            </button>
          </div>
          <ol className={styles.steps}>
            {content.sections?.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <Link className={styles.guide} href={guideHref}>{t.guide}<ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      <BuyerHandoverExample locale={locale} />

      <ProjectQuestions items={content.faq} label={t.faq} title={t.questions} />

      <section id="kontakt" className={styles.contact} aria-labelledby="contact-title">
        <div className={styles.wrap}>
          <p className={shared.kicker}>{home.contact}</p>
          <h2 id="contact-title">{t.contact}</h2>
          <p className={styles.brief}>{t.brief}</p>
          <div className={shared.heroActions}>
            <Link className={shared.heroCta} href={contactHref}>{content.primaryCta.label}<ArrowRight size={20} aria-hidden="true" /></Link>
            <a className={shared.exampleLink} href="mailto:hello@novalure.eu">hello@novalure.eu<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <MarketingFooter locale={locale} preview={preview} pageKey="developers" />
      <dialog
        className={styles.dialog}
        aria-label={t.filmTitle}
        ref={dialog}
        onClose={() => video.current?.pause()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button type="button" aria-label={t.close} onClick={() => dialog.current?.close()}><X size={23} /></button>
        <video ref={video} aria-label={t.filmTitle} controls playsInline muted preload="none">
          <source src="/videos/courtyard.mp4" type="video/mp4" />
        </video>
      </dialog>
    </main>
  );
}
