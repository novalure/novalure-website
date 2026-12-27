"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Download, Plus } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { playbookArtwork, playbooks, playbookTypes, privacyPolicyVersion, type PlaybookType } from "@/lib/playbooks-meta";
import ManagedServiceBrief from "./ManagedServiceBrief";
import { MarketingLayout } from "./MarketingSections";
import { sitePath, siteProjectConversationPath } from "./SiteRoutes";
import shared from "./DraftHome.module.css";
import developer from "./DeveloperPage.module.css";
import styles from "./DraftPlaybooks.module.css";

const stems: Record<PlaybookType, string> = {
  developer: "project-demand",
  agent: "owned-demand",
  international: "international-buyers"
};

const copy = {
  de: {
    eyebrow: "Kostenlose PDF-Leitfäden",
    title: "Playbooks für Bauträger und Makler.",
    intro: "Welche Wohnung interessiert den Käufer? Die Vorlagen und Beispiele helfen Ihrem Vertriebsteam oder Ihrem Makler, den ersten Anruf vorzubereiten.",
    heroCta: "Playbook auswählen", directCta: "Direkt zum Download",
    chooseEyebrow: "Die drei Ausgaben", chooseTitle: "Wo möchten Sie zuerst ansetzen?",
    select: "Auswählen", chosen: "Ausgewählt", pages: "Seiten",
    bookEyebrow: "Blick ins Playbook", worksheet: "Arbeitsblatt", example: "Ausgefülltes Beispiel",
    formTitle: "PDF anfordern",
    formIntro: "Geben Sie Ihre E-Mail-Adresse ein. Der Download-Link erscheint hier und kommt zusätzlich per E-Mail.",
    edition: "Gewählte Ausgabe", email: "E-Mail-Adresse", emailHint: "name@unternehmen.de",
    marketing: "Optional: Ich möchte gelegentlich relevante Inhalte und Angebote von NovaLure per E-Mail erhalten. Dafür erhalte ich eine separate Bestätigung; ich kann mich jederzeit abmelden.",
    privacy: "Wir verwenden Ihre E-Mail zur Zustellung des PDFs. Weitere Marketing-E-Mails gibt es nur nach freiwilliger Bestätigung. Details im", privacyLink: "Datenschutz",
    submit: "Kostenloses PDF erhalten", sending: "Playbook wird bereitgestellt …",
    successTitle: "Ihr Playbook ist bereit.", successBody: "Sie können das PDF jetzt herunterladen. Den Link haben wir Ihnen auch per E-Mail geschickt.",
    download: "PDF herunterladen", next: "Projekt besprechen", error: "Das Playbook konnte gerade nicht zugestellt werden. Bitte versuchen Sie es erneut.",
    faqTitle: "Zum Download",
    faq: [
      ["Sind die Playbooks kostenlos?", "Ja. Sie erhalten das gewählte PDF kostenlos und ohne Beratungsgespräch."],
      ["Kann ich das PDF sofort herunterladen?", "Ja. Nach erfolgreicher Anfrage erscheint der Download-Link direkt auf dieser Seite. Wir senden ihn Ihnen zusätzlich per E-Mail."],
      ["Muss ich Marketing-E-Mails zustimmen?", "Nein. Die Einwilligung ist freiwillig und unabhängig vom PDF-Download."]
    ],
    topics: {
      developer: { label: "Für Bauträger", description: "Verfolgen Sie einen Verkauf bis zur ursprünglichen Kampagne und zur ersten Anfrage zurück." },
      agent: { label: "Für Maklerteams", description: "Bereiten Sie den Projektstart und den ersten Rückruf mithilfe von zwei ausfüllbaren Vorlagen vor." },
      international: { label: "Spezialausgabe", description: "Planen Sie den Rückruf von Cork nach Berlin und klären Sie die Besichtigung vor der Anreise." }
    }
  },
  en: {
    eyebrow: "Free PDF guides",
    title: "Playbooks for developers and estate agents.",
    intro: "Which home caught the buyer’s eye? The worksheets and examples help your sales team or estate agent prepare for the first call.",
    heroCta: "Choose a playbook", directCta: "Go to download",
    chooseEyebrow: "Three editions", chooseTitle: "Where would you start?",
    select: "Choose", chosen: "Selected", pages: "pages",
    bookEyebrow: "Inside the playbook", worksheet: "Worksheet", example: "Completed example",
    formTitle: "Request your PDF",
    formIntro: "Enter your email address to get the download link on this page and by email.",
    edition: "Chosen edition", email: "Email address", emailHint: "name@company.com",
    marketing: "Optional: I would like occasional relevant content and offers from NovaLure by email. I will receive a separate confirmation and can unsubscribe at any time.",
    privacy: "We use your email to deliver the PDF. Marketing emails require separate, voluntary confirmation. Details in our", privacyLink: "privacy notice",
    submit: "Get the free PDF", sending: "Preparing your playbook …",
    successTitle: "Your playbook is ready.", successBody: "You can download the PDF now. We’ve also sent the link to your email address.",
    download: "Download PDF", next: "Discuss your project", error: "We could not deliver the playbook just now. Please try again.",
    faqTitle: "About the download",
    faq: [
      ["Are the playbooks free?", "Yes. Your chosen PDF is free and does not require a consultation."],
      ["Can I download the PDF immediately?", "Yes. After a successful request, the download link appears on this page. We also email it to you."],
      ["Do I have to agree to marketing emails?", "No. Consent is voluntary and separate from the PDF download."]
    ],
    topics: {
      developer: { label: "For developers", description: "Trace a completed sale back to the original campaign and the buyer’s first enquiry." },
      agent: { label: "For estate agents", description: "Brief your team on the development and prepare for the first buyer call with two fillable worksheets." },
      international: { label: "Specialist edition", description: "Plan a call from Cork to Berlin and confirm access to the home before the buyer travels." }
    }
  },
  es: {
    eyebrow: "Guías gratuitas en PDF",
    title: "Playbooks para promotores y agencias.",
    intro: "¿Qué vivienda le interesa al comprador? Las fichas y los ejemplos ayudan a su equipo comercial o a su agente inmobiliario a preparar la primera llamada.",
    heroCta: "Elegir un playbook", directCta: "Ir a la descarga",
    chooseEyebrow: "Tres ediciones", chooseTitle: "¿Por dónde quiere empezar?",
    select: "Elegir", chosen: "Seleccionada", pages: "páginas",
    bookEyebrow: "Vista previa", worksheet: "Plantilla", example: "Ejemplo completo",
    formTitle: "Solicite su PDF",
    formIntro: "Indique su correo electrónico para recibir el enlace de descarga en esta página y por correo.",
    edition: "Edición elegida", email: "Correo electrónico", emailHint: "nombre@empresa.com",
    marketing: "Opcional: Deseo recibir ocasionalmente contenidos y ofertas relevantes de NovaLure por correo. Recibiré una confirmación aparte y podré darme de baja en cualquier momento.",
    privacy: "Usamos su correo para entregar el PDF. Los correos comerciales requieren una confirmación voluntaria y separada. Más detalles en nuestra", privacyLink: "política de privacidad",
    submit: "Obtener el PDF gratis", sending: "Preparando su playbook …",
    successTitle: "Su playbook está listo.", successBody: "Ya puede descargar el PDF. También le hemos enviado el enlace por correo electrónico.",
    download: "Descargar PDF", next: "Hablar de su proyecto", error: "Ahora mismo no hemos podido enviar el playbook. Inténtelo de nuevo.",
    faqTitle: "Sobre la descarga",
    faq: [
      ["¿Son gratuitos los playbooks?", "Sí. Recibirá el PDF elegido gratis y sin necesidad de una llamada."],
      ["¿Puedo descargar el PDF inmediatamente?", "Sí. Tras una solicitud correcta, el enlace aparece en esta página. También se lo enviamos por correo."],
      ["¿Debo aceptar correos comerciales?", "No. El consentimiento es voluntario e independiente de la descarga del PDF."]
    ],
    topics: {
      developer: { label: "Para promotores", description: "Identifique la campaña y la primera consulta que dieron lugar a una venta cerrada." },
      agent: { label: "Para agencias", description: "Prepare el lanzamiento y la primera llamada al comprador con dos fichas rellenables." },
      international: { label: "Edición especializada", description: "Planifique una llamada de Cork a Berlín y confirme la visita antes de que viaje el comprador." }
    }
  }
} as const;

const cover = (locale: Locale, type: PlaybookType) => playbookArtwork(playbooks[`${locale}-${type}`].cover);
const preview = (locale: Locale, type: PlaybookType, page: "worksheet" | "sample") => playbookArtwork(`/playbooks/previews/novalure-${stems[type]}-${locale}-${page}.png`);

export default function DraftPlaybooks({ locale, previewMode = true }: { locale: Locale; previewMode?: boolean }) {
  const t = copy[locale];
  const [selected, setSelected] = useState<PlaybookType>("developer");
  const [opened, setOpened] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [downloadUrl, setDownloadUrl] = useState("");
  const [email, setEmail] = useState("");
  const [marketing, setMarketing] = useState(false);
  const bookRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("ausgabe");
    const match = playbookTypes.find((type) => type === requested);
    if (match) setSelected(match);
  }, []);

  useEffect(() => {
    const node = bookRef.current;
    if (!node) return;
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpened(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setOpened(true);
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [selected]);

  function choose(type: PlaybookType) {
    if (status === "sending") return;
    if (type !== selected) setOpened(false);
    setSelected(type);
    setStatus("idle");
    setDownloadUrl("");
    const url = new URL(window.location.href);
    url.searchParams.set("ausgabe", type);
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new CustomEvent("novalure:funnel-event", { detail: { name: "playbook_edition_select", source: "asme_draft_playbooks", playbook: `${locale}-${type}` } }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const formData = new FormData(event.currentTarget);
    if (String(formData.get("website") || "").trim()) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/playbook", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          mode: "field-guide",
          locale,
          playbookKey: `${locale}-${selected}`,
          email: email.trim(),
          consentMarketing: marketing,
          consentTimestamp: new Date().toISOString(),
          privacyPolicyVersion,
          submissionId: crypto.randomUUID()
        })
      });
      if (!response.ok) throw new Error(`Playbook delivery: ${response.status}`);
      const result: { downloadUrl?: string } = await response.json();
      if (!result.downloadUrl?.startsWith("/playbooks/")) throw new Error("Missing download link");
      setDownloadUrl(result.downloadUrl);
      setStatus("success");
      window.dispatchEvent(new CustomEvent("novalure:funnel-event", { detail: { name: "playbook_request_submit", source: "asme_draft_playbooks", playbook: `${locale}-${selected}` } }));
    } catch {
      setStatus("error");
    }
  }

  const selectedMeta = playbooks[`${locale}-${selected}`];

  return (
    <MarketingLayout locale={locale} preview={previewMode} pageKey="playbooks" languageSuffix={`?ausgabe=${selected}`}>
      <section className={styles.hero} aria-labelledby="playbooks-title">
        <div className={styles.wrap}>
          <div className={styles.heroCopy}>
            <p className={shared.kicker}>{t.eyebrow}</p>
            <h1 id="playbooks-title">{t.title}</h1>
            <p className={shared.heroLead}>{t.intro}</p>
            <div className={shared.heroActions}>
              <a className={shared.heroCta} href="#auswahl" data-track="playbooks_choose">
                {t.heroCta}<ArrowRight size={20} aria-hidden="true" />
              </a>
              <a className={shared.exampleLink} href="#anfrage" data-track="playbooks_direct_download">
                {t.directCta}<ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className={styles.heroCovers} aria-hidden="true">
            {[selected, ...playbookTypes.filter((type) => type !== selected)].map((type) => (
              <div className={styles.heroCover} key={type}>
                <Image src={cover(locale, type)} alt="" width={849} height={1200}
                  sizes="(max-width: 690px) 36vw, (max-width: 1700px) 18vw, 300px"
                  loading="eager" fetchPriority={type === selected ? "high" : "auto"} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.choose} id="auswahl" aria-labelledby="choose-title">
        <div className={styles.wrap}>
          <p className={shared.kicker}>{t.chooseEyebrow}</p>
          <h2 id="choose-title">{t.chooseTitle}</h2>
          <ul className={styles.editions}>
            {playbookTypes.map((type) => {
              const meta = playbooks[`${locale}-${type}`];
              const topic = t.topics[type];
              const current = type === selected;
              return (
                <li key={type}>
                  <a className={styles.edition} href="#anfrage" onClick={() => choose(type)}
                    data-track={`playbooks_select_${type}`} aria-current={current ? "true" : undefined}>
                    <Image src={playbookArtwork(meta.cover)} alt="" width={849} height={1200} sizes="(max-width: 690px) 54px, 72px" />
                    <div className={styles.editionTitle}>
                      <span>{topic.label}</span>
                      <h3>{meta.title}</h3>
                    </div>
                    <p>{topic.description}</p>
                    <span className={styles.length}>{meta.pages} {t.pages}</span>
                    <span className={styles.action}>
                      {current ? t.chosen : t.select}
                      {current ? <Check size={19} aria-hidden="true" /> : <ArrowDown size={19} aria-hidden="true" />}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={styles.downloadSection} id="formular" aria-labelledby="download-title">
        <div className={styles.wrap}>
          <div className={styles.inside}>
            <p className={shared.kicker}>{t.bookEyebrow}</p>
            <h2>{selectedMeta.title}</h2>
            <div className={styles.bookStage} ref={bookRef} aria-hidden="true">
              <div key={selected} className={styles.book} data-state={opened ? "open" : "closed"}>
                <div className={styles.example}>
                  <Image src={preview(locale, selected, "sample")} alt="" fill sizes="(max-width: 900px) 44vw, 21vw" />
                </div>
                <div className={styles.coverLeaf}>
                  <div className={styles.coverFront}>
                    <Image src={playbookArtwork(selectedMeta.cover)} alt="" fill sizes="(max-width: 900px) 44vw, 21vw" />
                  </div>
                  <div className={styles.coverBack}>
                    <Image src={preview(locale, selected, "worksheet")} alt="" fill sizes="(max-width: 900px) 44vw, 21vw" />
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.previews}>
              <a href={preview(locale, selected, "worksheet")} target="_blank" rel="noopener noreferrer">
                {t.worksheet}<ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={preview(locale, selected, "sample")} target="_blank" rel="noopener noreferrer">
                {t.example}<ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.formPanel} id="anfrage" tabIndex={-1}>
            {status === "success" ? (
              <div className={styles.success} role="status" aria-live="polite">
                <span className={styles.successIcon}><Check size={28} aria-hidden="true" /></span>
                <h2 id="download-title">{t.successTitle}</h2>
                <p>{t.successBody}</p>
                <div className={styles.successBook}>
                  <Image src={playbookArtwork(selectedMeta.cover)} alt="" width={72} height={102} />
                  <div><strong>{selectedMeta.title}</strong><span>{selectedMeta.pages} {t.pages} · PDF</span></div>
                </div>
                <a className={styles.formSubmit} href={downloadUrl} download data-track="playbooks_pdf_download">
                  {t.download}<Download size={18} aria-hidden="true" />
                </a>
                <Link className={styles.nextLink} href={siteProjectConversationPath(locale, previewMode, selected === "developer" ? "developer" : undefined)}>
                  {t.next}<ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <>
                <h2 id="download-title">{t.formTitle}</h2>
                <p className={styles.formIntro}>{t.formIntro}</p>
                <form onSubmit={submit} aria-busy={status === "sending"}>
                  <label className={styles.field} htmlFor="playbook-edition">
                    {t.edition}
                    <select id="playbook-edition" value={selected} disabled={status === "sending"}
                      onChange={(event) => choose(event.target.value as PlaybookType)}>
                      {playbookTypes.map((type) => (
                        <option value={type} key={type}>{playbooks[`${locale}-${type}`].title}</option>
                      ))}
                    </select>
                  </label>
                  <label className={styles.field} htmlFor="playbook-email">
                    {t.email}
                    <input id="playbook-email" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)}
                      placeholder={t.emailHint} autoComplete="email" required />
                  </label>
                  <label className={styles.marketing}>
                    <input type="checkbox" checked={marketing} onChange={(event) => setMarketing(event.target.checked)} />
                    <span>{t.marketing}</span>
                  </label>
                  <div className={styles.honeypot} aria-hidden="true">
                    <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
                  </div>
                  <button className={styles.formSubmit} type="submit" disabled={status === "sending"}>
                    {status === "sending" ? t.sending : t.submit}<ArrowRight size={18} aria-hidden="true" />
                  </button>
                  {status === "error" && <p className={styles.error} role="alert">{t.error}</p>}
                  <p className={styles.privacy}>{t.privacy} <Link href={sitePath(locale, "privacy", previewMode)}>{t.privacyLink}</Link>.</p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <section className={developer.faq} aria-labelledby="playbooks-faq-title">
        <div className={developer.wrap}>
          <div>
            <p className={shared.kicker}>FAQ</p>
            <h2 id="playbooks-faq-title">{t.faqTitle}</h2>
          </div>
          <div className={developer.questions}>
            {t.faq.map(([question, answer], index) => (
              <details key={question} open={index === 0}>
                <summary>{question}<Plus size={24} strokeWidth={1.8} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <ManagedServiceBrief locale={locale} />
    </MarketingLayout>
  );
}
