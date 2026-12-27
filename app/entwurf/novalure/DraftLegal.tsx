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
              {content.sections?.map((section, index) => (
                <a key={index} href={`#abschnitt-${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.title.replace(/^\d+\.\s*/, "")}</a>
              ))}
            </nav>
            <div className={styles.companyBox}>
              <p>{t.company}</p>
              {content.heroBullets.map((item, index) => <span key={index}>{item}</span>)}
            </div>
          </aside>

          <div className={styles.sections}>
            {content.sections?.map((section, index) => (
              <article className={styles.section} tabIndex={-1} id={`abschnitt-${index + 1}`} key={index}>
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
