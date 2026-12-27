"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ClipboardList, ImageIcon, MailCheck, Megaphone } from "lucide-react";
import type { PageContent } from "@/content/pages";
import type { Locale } from "@/lib/i18n";
import { handoverExamples } from "./BuyerHandoverExample";
import DeveloperPage from "./DeveloperPage";
import { MarketingLayout } from "./MarketingSections";
import { homeCopy } from "./DraftHomeCopy";
import ProjectQuestions from "./ProjectQuestions";
import { siteHome, sitePath, sitePlaybookPath, siteProjectConversationPath } from "./SiteRoutes";
import shared from "./DraftHome.module.css";
import project from "./DeveloperPage.module.css";
import styles from "./DraftEditorialPage.module.css";

const labels = {
  en: {
    sampleBody: "You already know which home the buyer wants to see and when to call. You can use that first conversation to arrange a viewing.",
    team: "Support for your next launch.", steps: "How an enquiry reaches you.",
    guide: "Get the agent playbook", faq: "Frequently asked questions", questions: "Working with NovaLure.",
    example: "Sample buyer enquiry", source: "Facebook campaign", next: "A call about a viewing",
    contact: "Tell us about your next development.", about: "Share the location, the homes coming to market and your preferred launch date."
  },
  de: {
    sampleBody: "Sie wissen schon vor dem Rückruf, welche Wohnung der Käufer sehen möchte und wann er erreichbar ist. So können Sie direkt einen Besichtigungstermin besprechen.",
    team: "So unterstützen wir Ihr Maklerteam.", steps: "So kommt die Anfrage zu Ihnen.",
    guide: "Leitfaden für Makler anfordern", faq: "Häufige Fragen", questions: "Zusammenarbeit mit NovaLure.",
    example: "Beispiel einer Kaufanfrage", source: "Facebook-Kampagne", next: "Rückruf zur Besichtigung",
    contact: "Was planen Sie als Nächstes?", about: "Nennen Sie uns den Standort, die geplanten Wohneinheiten und Ihren gewünschten Vermarktungsstart."
  },
  es: {
    sampleBody: "Ya sabe qué vivienda quiere ver el comprador y cuándo puede llamarle. En esa primera conversación puede proponerle una fecha para la visita.",
    team: "Apoyo para su próximo lanzamiento.", steps: "Cómo llega la consulta a su equipo.",
    guide: "Solicitar la guía para agencias", faq: "Preguntas frecuentes", questions: "Trabajar con NovaLure.",
    example: "Ejemplo de consulta", source: "Campaña de Facebook", next: "Llamada para concertar una visita",
    contact: "Háblenos de su próxima promoción.", about: "Indique la ubicación, las viviendas disponibles y la fecha prevista de lanzamiento."
  }
};

const serviceIcons = [ImageIcon, Megaphone, ClipboardList];

function EnquiryCard({ locale }: { locale: Locale }) {
  const example = handoverExamples[locale];
  const t = labels[locale];
  return (
    <figure className={styles.sample} aria-labelledby="sample-title">
      <div className={styles.sampleHead}>
        <Image src="/images/project-material-poster.jpg" alt="" width={100} height={80} />
        <div><p>{t.source}</p><h2 id="sample-title">{t.example}</h2></div>
      </div>
      <dl>
        {example.facts.map(([field, value]) => (
          <div key={field}><dt>{field}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <figcaption>{example.note}</figcaption>
    </figure>
  );
}

function Confirmation({ content, preview }: { content: PageContent; preview: boolean }) {
  const { locale } = content;
  const guide = content.key === "playbookThanks";
  const home = siteHome(locale, preview);
  const books = sitePlaybookPath(locale, preview);
  const Icon = guide ? MailCheck : Check;
  return (
    <section className={styles.thanks} aria-labelledby="confirmation-title">
      <div className={styles.wrap}>
        <span className={styles.confirmIcon}><Icon size={34} aria-hidden="true" /></span>
        <p className={shared.kicker}>{content.eyebrow}</p>
        <h1 id="confirmation-title">{content.title}</h1>
        <p className={styles.lead}>{content.description}</p>
        <div className={shared.heroActions}>
          <Link className={shared.heroCta} href={guide ? books : home}>{content.primaryCta.label}<ArrowRight size={20} aria-hidden="true" /></Link>
          <Link className={shared.exampleLink} href={guide ? home : books}>{content.secondaryCta.label}<ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

function AgentMarketing({ content, preview }: { content: PageContent; preview: boolean }) {
  const { locale } = content;
  const example = content.key === "handover";
  const t = labels[locale];
  const home = homeCopy[locale];
  const contactHref = siteProjectConversationPath(locale, preview);
  const moreHref = sitePath(locale, example ? "agents" : "handover", preview);
  return (
    <>
      <section className={example ? styles.handover : styles.agents} aria-labelledby="agent-title">
        {!example && <Image src="/images/agent-viewing.webp" className={styles.agentImage} alt="" fill sizes="100vw" preload />}
        <div className={styles.wrap}>
          <div className={styles.pitch}>
            <p className={shared.kicker}>{content.eyebrow}</p>
            <h1 id="agent-title">{content.title}</h1>
            <p className={styles.lead}>{content.description}</p>
            <div className={shared.heroActions}>
              <Link className={shared.heroCta} href={contactHref}>{content.primaryCta.label}<ArrowRight size={20} aria-hidden="true" /></Link>
              <a className={shared.exampleLink} href="#inhalt">{home.process}<ArrowDown size={17} aria-hidden="true" /></a>
            </div>
          </div>
          {example && <EnquiryCard locale={locale} />}
        </div>
      </section>
      <section className={shared.partnership} id="inhalt" aria-labelledby="service-title">
        <div className={shared.partnershipInner}>
          <div>
            <p className={shared.kicker}>{home.process}</p>
            <h2 id="service-title">{example ? t.steps : t.team}</h2>
            {example && <Link href={moreHref} className={styles.secondary}>{content.secondaryCta.label}<ArrowUpRight size={18} aria-hidden="true" /></Link>}
          </div>
          <ol className={shared.terms}>
            {content.sections?.map((step, index) => {
              const Icon = serviceIcons[index];
              return (
                <li key={step.title}>
                  {example
                    ? <span className={styles.index} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    : <Icon size={28} strokeWidth={1.7} aria-hidden="true" />}
                  <div><h3>{step.title}</h3><p>{step.body}</p></div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      {!example && (
        <section className={styles.strip} aria-labelledby="sample-action-title">
          <div className={styles.wrap}>
            <EnquiryCard locale={locale} />
            <div>
              <p className={shared.kicker}>{t.next}</p>
              <h2 id="sample-action-title">{home.systemTitle} {home.systemAccent}</h2>
              <p className={styles.stripBody}>{t.sampleBody}</p>
              <Link className={styles.secondary} href={moreHref}>{content.secondaryCta.label}<ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      )}
      <ProjectQuestions items={content.faq} label={t.faq} title={t.questions} />
      <section className={project.contact} aria-labelledby="team-contact">
        <div className={project.wrap}>
          <p className={shared.kicker}>{home.contact}</p>
          <h2 id="team-contact">{t.contact}</h2>
          <p className={project.brief}>{t.about}</p>
          <div className={shared.heroActions}>
            <Link href={contactHref} className={shared.heroCta}>{content.primaryCta.label}<ArrowRight size={20} aria-hidden="true" /></Link>
            <Link href={`${sitePlaybookPath(locale, preview, "agent")}#anfrage`} className={shared.exampleLink}>{t.guide}<ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function DraftEditorialPage({ content, preview = true }: { content: PageContent; preview?: boolean }) {
  if (content.key === "developers") return <DeveloperPage content={content} preview={preview} />;
  return (
    <MarketingLayout locale={content.locale} preview={preview} pageKey={content.key}>
      {content.key === "playbookThanks" || content.key === "auditThanks"
        ? <Confirmation content={content} preview={preview} />
        : <AgentMarketing content={content} preview={preview} />}
    </MarketingLayout>
  );
}
