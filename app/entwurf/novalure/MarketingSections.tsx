"use client";

import Link from "next/link";
import { ArrowUpRight, Handshake, Layers, Menu, Phone, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NovalureWordmark } from "@/components/NovalureWordmark";
import type { Locale, PageKey } from "@/lib/i18n";
import { homeCopy } from "./DraftHomeCopy";
import { siteHome, sitePath, sitePlaybookPath, siteProjectConversationPath } from "./SiteRoutes";
import StaffLoginLink from "./StaffLoginLink";
import styles from "./DraftHome.module.css";

const partnershipIcons = [Layers, SlidersHorizontal, Handshake];
const callLabels = { de: "Anrufen", en: "Call", es: "Llamar" };
const dublinNumber = "+353 1 912 8894";
export const studioHref = "https://novalurestudio.ie/";

type MarketingProps = {
  locale: Locale;
  preview: boolean;
  pageKey?: PageKey;
  languageSuffix?: string;
};

const skipLabels = { en: "Skip to content", de: "Zum Inhalt", es: "Saltar al contenido" };

function languageLinks({ locale, preview, pageKey = "home", languageSuffix = "" }: MarketingProps, closeMenu?: () => void) {
  if (pageKey === "eula" || pageKey === "vercelIntegrationEula") return null;
  return (["de", "en", "es"] as const).map((lang) => {
    const path = pageKey === "home" ? siteHome(lang, preview) : sitePath(lang, pageKey, preview);
    return (
      <Link key={lang} href={path + languageSuffix} hrefLang={lang} onClick={closeMenu} aria-current={lang === locale ? "page" : undefined}>
        {lang.toUpperCase()}
      </Link>
    );
  });
}

function marketingLinks({ locale, preview, pageKey = "home" }: MarketingProps) {
  const home = pageKey === "home" ? "" : siteHome(locale, preview);
  const process = pageKey === "developers" || pageKey === "agents" || pageKey === "handover"
    ? "#inhalt" : home + (locale === "es" ? "#proceso" : "#prozess");
  const isProject = pageKey === "developers" || pageKey === "home";
  return {
    home,
    process,
    partnership: isProject ? "#ansatz" : home + "#ansatz",
    contactHref: pageKey === "contact" ? "#formular" : siteProjectConversationPath(locale, preview, isProject ? "developer" : undefined)
  };
}

export function MarketingLayout({ children, ...props }: MarketingProps & { children: React.ReactNode }) {
  return (
    <main className={styles.draft} id="start" lang={props.locale}>
      <a className={styles.skipLink} href="#page-content">{skipLabels[props.locale]}</a>
      <MarketingHeader {...props} />
      <div id="page-content" tabIndex={-1}>{children}</div>
      <MarketingFooter {...props} />
    </main>
  );
}

export function MarketingHeader(props: MarketingProps) {
  const { locale, preview, pageKey = "home" } = props;
  const t = homeCopy[locale];
  const { home, process: processHref, contactHref } = marketingLinks(props);
  const developers = pageKey === "developers";
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateHeader = () => setHeaderScrolled(window.scrollY > 40);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const phoneLink = (
    <a
      className={styles.navPhone}
      href={`tel:${dublinNumber.replaceAll(" ", "")}`}
      aria-label={`${callLabels[locale]} ${dublinNumber}`}
      onClick={closeMenu}
    >
      <Phone size={20} aria-hidden="true" />
      <span className={styles.phoneNumber}>{dublinNumber}</span>
      <span className={styles.phoneLabel}>{callLabels[locale]}</span>
    </a>
  );

  return (
    <header className={`${styles.header} ${headerScrolled || menuOpen ? styles.headerSolid : ""}`}>
      <nav
        className={styles.nav}
        aria-label={t.navigation}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            closeMenu();
            menuButton.current?.focus();
          }
        }}
      >
        <a className={`${styles.brandWordmark} ${styles.wordmark}`} href={home || "#start"} onClick={closeMenu} aria-label={home ? "NovaLure" : t.toTop}>
          <NovalureWordmark />
        </a>
        {phoneLink}
        <button
          className={styles.menuButton}
          type="button"
          ref={menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-controls="home-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? t.menuClose : t.menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
        <div id="home-navigation" className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ""}`}>
          <Link href={developers ? "#start" : sitePath(locale, "developers", preview)} aria-current={developers ? "page" : undefined} onClick={closeMenu}>{t.forDevelopers}</Link>
          {pageKey === "home" || developers ? (
            <>
              <a href={`${home}#leistungen`} onClick={closeMenu}>{t.services}</a>
              <a href={`${home}#referenzen`} onClick={closeMenu}>{t.references}</a>
            </>
          ) : (
            <>
              <Link href={sitePath(locale, "agents", preview)} aria-current={pageKey === "agents" ? "page" : undefined} onClick={closeMenu}>{t.forAgents}</Link>
              <Link href={sitePlaybookPath(locale, preview)} aria-current={pageKey === "playbooks" ? "page" : undefined} onClick={closeMenu}>Playbooks</Link>
            </>
          )}
          <a href={processHref} onClick={closeMenu}>{t.process}</a>
          <a href={studioHref} target="_blank" rel="noopener" onClick={closeMenu} aria-label={`NovaLure Studio (${t.opensNewTab})`}>
            Studio <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <div className={styles.localeSwitch}>
            {languageLinks(props, closeMenu)}
          </div>
          {phoneLink}
          <Link className={styles.navCta} href={contactHref} onClick={closeMenu}>
            {t.projectCheck}<ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </header>
  );
}

export function Partnership({ locale, title }: { locale: Locale; title?: string }) {
  const t = homeCopy[locale];
  return (
    <section className={styles.partnership} id="ansatz" aria-labelledby="partnership-heading">
      <div className={styles.partnershipInner}>
        <div>
          <p className={styles.kicker}>{t.partnershipLabel}</p>
          <h2 id="partnership-heading">{title ?? t.partnershipTitle}</h2>
        </div>
        <ul className={styles.terms}>
          {t.partnershipItems.map(([title, body], index) => {
            const Icon = partnershipIcons[index];
            return (
              <li key={title}>
                <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function MarketingFooter(props: MarketingProps) {
  const { locale, preview } = props;
  const t = homeCopy[locale];
  const homeHref = siteHome(locale, preview);
  const { home, contactHref, process: processHref, partnership } = marketingLinks(props);
  const playbooksHref = sitePlaybookPath(locale, preview);

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          <div className={styles.footerIntro}>
            <a className={`${styles.brandWordmark} ${styles.footerBrand}`} href="#start" aria-label={t.toTop}><NovalureWordmark /></a>
            <p>{t.footerIntro}</p>
          </div>
          <nav className={styles.footerColumn} aria-label={t.discover}>
            <h2>{t.discover}</h2>
            <a href={partnership}>{t.ourApproach}</a>
            <a href={`${home}#leistungen`}>{t.services}</a>
            <a href={studioHref} target="_blank" rel="noopener" aria-label={`NovaLure Studio (${t.opensNewTab})`}>NovaLure Studio <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href={processHref}>{t.process}</a>
            <a href={`${home}#system`}>{t.theSystem}</a>
            <Link href={playbooksHref}>Playbooks</Link>
            <a href={`${home}#referenzen`}>{t.references}</a>
            <Link href={sitePath(locale, "developers", preview)}>{t.forDevelopers}</Link>
            <Link href={sitePath(locale, "agents", preview)}>{t.forAgents}</Link>
          </nav>
          <div className={styles.footerColumn}>
            <h2>{t.contact}</h2>
            <a href="mailto:hello@novalure.eu">hello@novalure.eu</a>
            <Link href={contactHref}>{t.projectCheck}</Link>
          </div>
          <div className={styles.footerColumn}>
            <h2>{t.howWeWork}</h2>
            <p>{t.howWeWorkBody}</p>
            <Link className={styles.footerAccentLink} href={homeHref}>{t.about} <ArrowUpRight size={15} /></Link>
          </div>
        </div>

        <a className={`${styles.brandWordmark} ${styles.footerWordmark}`} href="#start" aria-label={t.toTop}><NovalureWordmark /></a>

        <div className={styles.footerBottom}>
          <div>
            <p>© 2026 NovaLure. {t.copyright}</p>
            <p>NovaLure CLG · Registered in Ireland · Company no. 796735 · Dublin 2, Ireland.</p>
          </div>
          <nav aria-label={t.legalLabel}>
            <Link href={sitePath(locale, "imprint", preview)}>{t.imprint}</Link>
            <Link href={sitePath(locale, "privacy", preview)}>{t.privacy}</Link>
            <Link href={sitePath(locale, "cookies", preview)}>{t.cookies}</Link>
            <Link href={sitePath("en", "eula", preview)}>EULA</Link>
            <StaffLoginLink locale={locale} />
            {languageLinks(props)}
            {preview && <a href={`https://www.novalure.eu${sitePath(locale, props.pageKey ?? "home", false)}`}>{t.currentSite}</a>}
          </nav>
        </div>
      </div>
    </footer>
  );
}
