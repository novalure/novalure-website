"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MarketingFooter, MarketingHeader, Partnership, studioHref } from "./MarketingSections";
import type { Locale } from "@/lib/i18n";
import { playbookArtwork, playbooks, playbookTypes } from "@/lib/playbooks-meta";
import { homeCopy } from "./DraftHomeCopy";
import { sitePath, sitePlaybookPath, siteProjectConversationPath } from "./SiteRoutes";
import BuyerHandoverExample from "./BuyerHandoverExample";
import styles from "./DraftHome.module.css";

function Eyebrow({ index, children, light = false }: { index: string; children: React.ReactNode; light?: boolean }) {
  return <div className={`${styles.eyebrow} ${light ? styles.eyebrowLight : ""}`}><span>{index}</span><span className={styles.eyebrowLine} /><span>{children}</span></div>;
}

function Reveal({ children, className = "", scrollLabel }: { children: React.ReactNode; className?: string; scrollLabel?: string }) {
  return <div className={`${styles.reveal} ${className}`} data-nl-reveal tabIndex={scrollLabel ? 0 : undefined} role={scrollLabel ? "region" : undefined} aria-label={scrollLabel}>{children}</div>;
}

function HeroFilm({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const player = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const video = player.current;
    if (!video || !window.IntersectionObserver) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;
    const update = () => {
      if (!visible || document.hidden || reduced.matches || connection?.saveData) {
        video.pause();
      } else if (!pausedByUser.current && !video.ended) {
        void video.play().catch(() => { /* Keep the poster and allow manual playback. */ });
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
      update();
    }, { threshold: 0.1 });
    observer.observe(video);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      video.pause();
    };
  }, []);

  function toggleFilm() {
    const video = player.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <>
      <Image className={styles.heroImage} src="/images/project-material-poster.jpg" alt="" fill preload unoptimized />
      {!unavailable && (
        <video
          className={styles.heroFilm}
          ref={player}
          muted
          playsInline
          preload="none"
          poster="/images/project-material-poster.jpg"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setUnavailable(true)}
        >
          <source src="/videos/courtyard-mobile.mp4" media="(max-width: 690px) and (orientation: portrait)" type="video/mp4" />
          <source src="/videos/courtyard.mp4" type="video/mp4" onError={() => setUnavailable(true)} />
        </video>
      )}
      <div className={styles.heroBottom}>
        <a href="#ansatz">{t.heroNote}</a>
        <span>{t.heroCaption}</span>
        {!unavailable && (
          <button type="button" className={styles.filmButton} onClick={toggleFilm} aria-label={playing ? t.pauseFilm : t.playFilm}>
            {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          </button>
        )}
      </div>
    </>
  );
}

export default function DraftHome({ locale = "de", preview = true }: { locale?: Locale; preview?: boolean }) {
  const t = homeCopy[locale];
  const contactHref = siteProjectConversationPath(locale, preview, "developer");
  const playbooksHref = sitePlaybookPath(locale, preview);
  const processAnchor = locale === "es" ? "proceso" : "prozess";

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-nl-reveal]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!window.IntersectionObserver || reducedMotion) {
      nodes.forEach((node) => node.classList.add(styles.visible));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(styles.visible);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <main className={styles.draft} lang={locale}>
      <MarketingHeader locale={locale} preview={preview} />

      <section className={styles.hero} id="start" aria-labelledby="draft-hero-title">
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={styles.heroContent}>
          <p className={styles.kicker}>{t.heroAudience}</p>
          <h1 id="draft-hero-title"><span>{t.heroLead}</span>{" "}<span>{t.heroAccent}</span></h1>
          <p className={styles.heroLead}>{t.heroBody}</p>
          <div className={styles.heroActions}>
            <Link className={styles.heroCta} href={contactHref}>{t.projectCheck}<ArrowRight size={20} aria-hidden="true" /></Link>
            <a className={styles.exampleLink} href="#buyer-handover-example">{t.explore}<ArrowDown size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <HeroFilm locale={locale} />
      </section>

      <Partnership locale={locale} />

      <BuyerHandoverExample locale={locale} />

      <section className={styles.proof} id="leistungen">
        <div className={styles.container}>
          <Reveal className={styles.sectionHead}>
            <Eyebrow index="01">{t.servicesLabel}</Eyebrow>
            <div className={styles.sectionHeadRow}><h2>{t.servicesTitle}</h2><p>{t.servicesIntro}</p></div>
          </Reveal>
          <div className={styles.featureGrid}>
            <Reveal className={`${styles.featureCard} ${styles.featureVisual}`}>
              <div className={styles.featureImage}><Image src="/images/ai-render-15594499.jpg" alt={t.visualAlt} fill sizes="(max-width: 900px) 100vw, 58vw" /></div>
              <div className={styles.featureOverlay}>
                <span>01 / {t.visualLabel}</span><h3>{t.visualTitle}</h3><p>{t.visualBody}</p>
                <a className={styles.featureStudioLink} href={studioHref} target="_blank" rel="noopener" aria-label={`${t.studioLink} (${t.opensNewTab})`}>{t.studioLink} <ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
            </Reveal>
            <Reveal className={`${styles.featureCard} ${styles.featureCream}`}>
              <span className={styles.cardIndex}>02 / {t.demandLabel}</span>
              <div className={styles.orbit} aria-hidden="true"><span /><span /><span /></div>
              <div><h3>{t.demandTitle}</h3><p>{t.demandBody}</p></div>
            </Reveal>
            <Reveal className={`${styles.featureCard} ${styles.featureBlue}`}>
              <span className={styles.cardIndex}>03 / {t.salesLabel}</span>
              <div className={styles.miniFlow} aria-hidden="true"><span>{t.flow[0]}</span><i /><span>{t.flow[1]}</span><i /><span>{t.flow[2]}</span></div>
              <div><h3>{t.salesTitle}</h3><p>{t.salesBody}</p></div>
            </Reveal>
          </div>
          <Reveal className={styles.proofBar}>
            <div><span className={styles.proofValue}>01</span><span>{t.proofOne}<br />{t.proofOneAfter}</span></div>
            <div><span className={styles.proofValue}>02</span><span>{t.proofTwo}<br />{t.proofTwoAfter}</span></div>
            <p>{t.proofBody}</p>
          </Reveal>
          <Reveal className={styles.proofAction}><Link className={styles.textLink} href={contactHref}>{t.proofLink} <ArrowUpRight size={18} /></Link></Reveal>
        </div>
      </section>

      <section className={styles.process} id={processAnchor}>
        <div className={styles.container}>
          <Reveal className={styles.processHeader}><Eyebrow index="02">{t.processLabel}</Eyebrow><h2>{t.processTitle} <em>{t.processAccent}</em></h2><p>{t.processIntro}</p></Reveal>
          <div className={styles.processList}>
            {t.steps.map(([number, title, body]) => <Reveal className={styles.processItem} key={number}><span className={styles.processNumber}>{number}</span><h3>{title}</h3><p>{body}</p><ArrowUpRight className={styles.processArrow} size={24} strokeWidth={1.2} /></Reveal>)}
          </div>
          <Reveal className={styles.processFoot}><span>{t.processFoot}</span><Link className={styles.textLink} href={contactHref}>{t.projectCheck} <ArrowUpRight size={18} /></Link></Reveal>
        </div>
      </section>

      <section className={styles.system} id="system">
        <div className={styles.container}>
          <div className={styles.systemGrid}>
            <Reveal className={styles.systemCopy}>
              <Eyebrow index="03" light>{t.systemLabel}</Eyebrow>
              <h2>{t.systemTitle} <em>{t.systemAccent}</em></h2>
              <p>{t.systemBody}</p>
              <ul>{t.systemPoints.map((point) => <li key={point}><Check size={17} />{point}</li>)}</ul>
              <Link className={styles.buttonLight} href={sitePath(locale, "handover", preview)}>{t.systemLink} <ArrowUpRight size={17} /></Link>
            </Reveal>
            <Reveal className={styles.systemDemo} scrollLabel={t.demoTitle}>
              <div className={styles.demoTop}><span><i /><i /><i /></span><strong>{t.demoTitle}</strong><small>{t.demo}</small></div>
              <div className={styles.demoBody}>
                <div className={styles.demoColumn}><span className={styles.demoColumnTitle}>{t.demoColumns[0]} <b>04</b></span>{t.demoCards.slice(0, 2).map(([name, state, source]) => <div className={styles.demoLead} key={name}><small>{name}</small><strong>{state}</strong><span>{source}</span></div>)}</div>
                <div className={styles.demoColumn}><span className={styles.demoColumnTitle}>{t.demoColumns[1]} <b>03</b></span>{t.demoCards.slice(2, 4).map(([name, state, source]) => <div className={styles.demoLead} key={name}><small>{name}</small><strong>{state}</strong><span>{source}</span></div>)}</div>
                <div className={styles.demoColumn}><span className={styles.demoColumnTitle}>{t.demoColumns[2]} <b>02</b></span><div className={`${styles.demoLead} ${styles.demoLeadActive}`}><small>{t.demoCards[4][0]}</small><strong>{t.demoCards[4][1]}</strong><span>{t.demoCards[4][2]}</span></div></div>
              </div>
              <p>{t.demoNote}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.playbookTeaser} id="playbooks">
        <div className={styles.container}>
          <Eyebrow index="04">{t.playbookLabel}</Eyebrow>
          <div className={styles.playbookTeaserGrid}>
            <div><h2>{t.playbookTitle}</h2><p>{t.playbookBody}</p><Link className={styles.textLink} href={playbooksHref}>{t.playbookLink} <ArrowUpRight size={18} /></Link></div>
            <div className={styles.playbookCovers}>
              {playbookTypes.map((type) => {
                const guide = playbooks[`${locale}-${type}`];
                return (
                  <Link href={`${playbooksHref}?ausgabe=${type}#anfrage`} key={type} aria-label={guide.title}>
                    <Image src={playbookArtwork(guide.cover)} alt={guide.title} width={250} height={354} sizes="(max-width: 760px) 29vw, 15vw" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.references} id="referenzen">
        <div className={styles.container}>
          <Reveal className={styles.sectionHead}><Eyebrow index="05">{t.referencesLabel}</Eyebrow><div className={styles.sectionHeadRow}><h2>{t.referencesTitle}</h2><p>{t.referencesIntro}</p></div></Reveal>
          <div className={styles.referenceGrid}>
            <Reveal className={styles.referenceMain}>
              <div className={styles.referencePhoto}>
                <video
                  aria-label={t.referenceAlt}
                  controls
                  muted
                  playsInline
                  preload="none"
                  poster="/images/project-material-poster.jpg"
                >
                  <source src="/videos/novalure-project-material.mp4" type="video/mp4" />
                </video>
              </div>
              <div className={styles.referenceCaption}><div><span>{t.referenceCaption}</span><h3>{t.referenceTitle}</h3></div><ArrowUpRight size={24} /></div>
            </Reveal>
            <Reveal className={styles.referenceSide}>
              <span className={styles.cardIndex}>{t.referenceSideLabel}</span>
              <blockquote>{t.referenceQuote}</blockquote>
              <p>{t.referenceBody}</p>
              <Link className={styles.textLink} href={playbooksHref}>{t.referenceLink} <ArrowUpRight size={18} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.contact} id="kontakt">
        <div className={styles.container}>
          <Reveal className={styles.contactInner}>
            <Eyebrow index="06" light>{t.contactLabel}</Eyebrow>
            <h2>{t.contactTitle} <em>{t.contactAccent}</em></h2>
            <p>{t.contactBody}</p>
            <div className={styles.contactActions}><Link className={styles.buttonLight} href={contactHref}>{t.projectCheck} <ArrowUpRight size={18} /></Link><a className={styles.contactMail} href="mailto:hello@novalure.eu">hello@novalure.eu <ArrowUpRight size={16} /></a></div>
          </Reveal>
        </div>
      </section>

      <MarketingFooter locale={locale} preview={preview} />
    </main>
  );
}
