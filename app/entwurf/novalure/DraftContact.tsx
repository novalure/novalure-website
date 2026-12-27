"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { siteHome, sitePath } from "./SiteRoutes";
import { homeCopy } from "./DraftHomeCopy";
import { MarketingLayout } from "./MarketingSections";
import ManagedServiceBrief from "./ManagedServiceBrief";
import shared from "./DraftHome.module.css";
import styles from "./DraftContact.module.css";

const copy = {
  de: {
    title: "Sprechen wir über Ihr Projekt.",
    intro: "Erzählen Sie uns, welche Wohnungen oder Häuser Sie vermarkten möchten.",
    name: "Name", email: "Geschäftliche E-Mail", company: "Unternehmen", role: "Sie sind", developer: "Bauträger / Projektentwickler", agent: "Makler / Vertriebsteam", other: "Sonstiges",
    phone: "Telefonnummer (optional)", projectUrl: "Projektlink (optional)", required: "Pflichtfeld", send: "Projektgespräch anfragen", sending: "Anfrage wird gesendet …",
    privacy: "Ihre Angaben nutzen wir zur Bearbeitung Ihrer Anfrage. Einzelheiten finden Sie in unserer", privacyLink: "Datenschutzerklärung",
    successTitle: "Ihre Anfrage ist angekommen.", successBody: "Wir melden uns per E-Mail. Ein Termin ist noch nicht gebucht.", back: "Zur Startseite",
    error: "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an hello@novalure.eu.",
    nextTitle: "Nach Ihrer Anfrage",
    reply: "Wir prüfen Ihre Anfrage und melden uns per E-Mail, um einen Termin abzustimmen.",
    meeting: "In 30 Minuten besprechen wir, welche Käufer Sie erreichen möchten und wie Sie Ihr Projekt präsentieren können.",
    emailAlternative: "Lieber direkt schreiben?"
  },
  en: {
    title: "Let’s talk about your development.",
    intro: "Tell us about the homes you plan to bring to market.",
    name: "Name", email: "Work email", company: "Company", role: "Your role", developer: "Developer / project owner", agent: "Agent / sales team", other: "Other",
    phone: "Phone number (optional)", projectUrl: "Project link (optional)", required: "Required", send: "Request a project consultation", sending: "Sending your enquiry …",
    privacy: "We use your details to respond to your enquiry. Read more in our", privacyLink: "privacy policy",
    successTitle: "We’ve received your enquiry.", successBody: "We’ll be in touch by email. No appointment has been booked yet.", back: "Back to homepage",
    error: "We could not send your enquiry. Please try again or email hello@novalure.eu.",
    nextTitle: "After your enquiry",
    reply: "We’ll review your enquiry and email you to arrange a time to talk.",
    meeting: "In a 30-minute conversation, we’ll discuss which buyers you want to reach and how to present your development.",
    emailAlternative: "Prefer to email us directly?"
  },
  es: {
    title: "Hablemos de su promoción.",
    intro: "Cuéntenos qué viviendas quiere comercializar.",
    name: "Nombre", email: "Correo electrónico profesional", company: "Empresa", role: "Su perfil", developer: "Promotor / desarrollador", agent: "Agencia / equipo comercial", other: "Otro",
    phone: "Teléfono (opcional)", projectUrl: "Enlace del proyecto (opcional)", required: "Obligatorio", send: "Solicitar una reunión", sending: "Enviando su consulta …",
    privacy: "Utilizamos sus datos para responder a su consulta. Encontrará más información en nuestra", privacyLink: "política de privacidad",
    successTitle: "Hemos recibido su consulta.", successBody: "Le escribiremos por correo electrónico. Aún no se ha reservado ninguna cita.", back: "Volver al inicio",
    error: "No se ha podido enviar su consulta. Inténtelo de nuevo o escriba a hello@novalure.eu.",
    nextTitle: "Tras su consulta",
    reply: "Revisaremos su consulta y le escribiremos por correo electrónico para acordar una fecha.",
    meeting: "En una primera reunión de 30 minutos, hablaremos de los compradores a los que quiere llegar y de cómo presentar su promoción.",
    emailAlternative: "¿Prefiere escribirnos directamente?"
  }
} as const;

const serviceKeys = ["project_presentation", "campaigns", "qualification_handover", "full_journey", "other", "unsure"] as const;
type Service = typeof serviceKeys[number];
const timingKeys = ["asap", "within_3_months", "later_or_undecided"] as const;

const wizardCopy = {
  de: {
    progress: "Schritt", of: "von", next: "Weiter", back: "Zurück", optional: "Optional",
    steps: ["Ihr Vorhaben", "Kontakt"],
    serviceTitle: "Wie können wir helfen?", serviceHint: "Sie können die gesamte Vermarktung oder einzelne Leistungen anfragen.",
    services: ["Projektwebsite und Visualisierungen", "Google- und Meta-Kampagnen", "Kaufanfragen an Ihr Vertriebsteam oder Ihren Makler weiterleiten", "Neubauprojekt vermarkten", "Etwas anderes", "Noch nicht sicher"],
    otherLabel: "Was benötigen Sie?", otherHint: "Erzählen Sie uns kurz davon.",
    projectLabel: "Ihr Projekt", projectHint: "Wo liegt das Projekt, wie viele Einheiten sind geplant und wann startet der Verkauf?",
    contactTitle: "Wie erreichen wir Sie?", contactHint: "Name und E-Mail genügen. Alles Weitere ist freiwillig.",
    timings: ["So bald wie möglich", "In den nächsten drei Monaten", "Später oder noch offen"], timingLabel: "Gewünschter Start", choose: "Bitte auswählen",
    moreDetails: "Weitere Angaben (optional)", roleNone: "Keine Angabe", summary: "Ihre Auswahl", edit: "Auswahl bearbeiten", emptyServices: "Bitte wählen Sie mindestens eine Möglichkeit.", emptyField: "Bitte geben Sie Ihren Namen ein.", invalidEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.", invalidUrl: "Bitte geben Sie einen Link mit http:// oder https:// ein."
  },
  en: {
    progress: "Step", of: "of", next: "Continue", back: "Back", optional: "Optional",
    steps: ["Your project", "Contact"],
    serviceTitle: "How can we help?", serviceHint: "Choose marketing for the whole development or select individual services.",
    services: ["Project website and visualisations", "Google and Meta campaigns", "Send buyer enquiries to your sales team or estate agent", "Market a new development", "Something else", "Not sure yet"],
    otherLabel: "What do you need?", otherHint: "Tell us a little more.",
    projectLabel: "Your development", projectHint: "Where is it, how many homes are planned and when do you expect to launch?",
    contactTitle: "How can we reach you?", contactHint: "Your name and email are enough. Everything else is optional.",
    timings: ["As soon as possible", "Within the next three months", "Later or undecided"], timingLabel: "Preferred start", choose: "Please select",
    moreDetails: "Additional details (optional)", roleNone: "Prefer not to say", summary: "Your selection", edit: "Edit selection", emptyServices: "Please select at least one option.", emptyField: "Please enter your name.", invalidEmail: "Please enter a valid email address.", invalidUrl: "Please enter a link starting with http:// or https://."
  },
  es: {
    progress: "Paso", of: "de", next: "Continuar", back: "Volver", optional: "Opcional",
    steps: ["Su proyecto", "Contacto"],
    serviceTitle: "¿En qué podemos ayudarle?", serviceHint: "Puede solicitar una campaña completa o elegir servicios concretos.",
    services: ["Web e imágenes de la promoción", "Campañas en Google y Meta", "Enviar consultas a su equipo comercial o a su agente inmobiliario", "Marketing de obra nueva", "Otra cosa", "Aún no lo sé"],
    otherLabel: "¿Qué necesita?", otherHint: "Cuéntenos brevemente.",
    projectLabel: "Su promoción", projectHint: "¿Dónde está, cuántas viviendas incluye y cuándo prevé iniciar la venta?",
    contactTitle: "¿Cómo podemos contactar con usted?", contactHint: "Bastan su nombre y correo electrónico. Todo lo demás es opcional.",
    timings: ["Lo antes posible", "En los próximos tres meses", "Más adelante o por decidir"], timingLabel: "Inicio previsto", choose: "Seleccione una opción",
    moreDetails: "Datos adicionales (opcional)", roleNone: "Sin indicar", summary: "Su selección", edit: "Editar selección", emptyServices: "Seleccione al menos una opción.", emptyField: "Introduzca su nombre.", invalidEmail: "Introduzca una dirección de correo válida.", invalidUrl: "Introduzca un enlace que empiece por http:// o https://."
  }
} as const;

type Values = { name: string; email: string; company: string; role: string; inquiry: string; phone: string; projectUrl: string; website: string; otherService: string; startTiming: string };
const emptyValues: Values = { name: "", email: "", company: "", role: "", inquiry: "", phone: "", projectUrl: "", website: "", otherService: "", startTiming: "" };

export default function DraftContact({ locale, preview = true }: { locale: Locale; preview?: boolean }) {
  const t = copy[locale];
  const w = wizardCopy[locale];
  const homeHref = siteHome(locale, preview);
  const [developerEntry, setDeveloperEntry] = useState(false);
  const [values, setValues] = useState<Values>(emptyValues);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [step, setStep] = useState(0);
  const [services, setServices] = useState<Service[]>([]);
  const [servicesError, setServicesError] = useState(false);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const optionalDetails = useRef<HTMLDetailsElement>(null);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const submission = useRef<{ id: string; pageUri: string; utm: Record<string, string> } | null>(null);
  const hasNavigated = useRef(false);
  const started = useRef(false);
  const initialContextApplied = useRef(false);
  const moreServices = { de: "Einzelne Leistungen auswählen", en: "Choose individual services", es: "Elegir servicios concretos" }[locale];

  useEffect(() => {
    if (initialContextApplied.current) return;
    initialContextApplied.current = true;
    if (new URLSearchParams(window.location.search).get("anliegen") === "neubau") {
      setDeveloperEntry(true);
      setServices((current) => current.length ? current : ["full_journey"]);
    }
  }, []);

  function recordStart() {
    if (started.current) return;
    started.current = true;
    window.dispatchEvent(new CustomEvent("novalure:funnel-event", {
      detail: { name: "contact_inquiry_start", source: "asme_draft_project_check", language: locale, entry: developerEntry ? "developer" : "general" }
    }));
  }

  function serviceChoice(key: Service) {
    return (
      <label key={key}>
        <input type="checkbox" name="services" value={key} checked={services.includes(key)} onChange={() => toggleService(key)} />
        <span>{w.services[serviceKeys.indexOf(key)]}</span>
      </label>
    );
  }

  useEffect(() => {
    if (hasNavigated.current) stepHeading.current?.focus();
  }, [step]);

  useEffect(() => {
    if (status === "success") successHeading.current?.focus();
  }, [status]);

  function toggleService(key: Service) {
    setServicesError(false);
    setServices((current) => {
      if (current.includes(key)) return current.filter((item) => item !== key);
      return key === "unsure" ? [key] : [...current.filter((item) => item !== "unsure"), key];
    });
  }

  function moveTo(nextStep: number) {
    hasNavigated.current = true;
    setStatus("idle");
    setStep(nextStep);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    if (step === 0) {
      recordStart();
      if (!services.length) {
        setServicesError(true);
        event.currentTarget.querySelector<HTMLInputElement>('input[name="services"]')?.focus();
        return;
      }
      moveTo(1);
      return;
    }
    const fields = event.currentTarget;
    if (!values.name.trim()) {
      const field = fields.querySelector<HTMLInputElement>('input[name="name"]');
      field?.setCustomValidity(w.emptyField);
      field?.reportValidity();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      const field = fields.querySelector<HTMLInputElement>('input[name="email"]');
      field?.setCustomValidity(w.invalidEmail);
      field?.reportValidity();
      return;
    }
    if (values.projectUrl.trim() && !/^https?:\/\//i.test(values.projectUrl.trim())) {
      const field = fields.querySelector<HTMLInputElement>('input[name="projectUrl"]');
      if (optionalDetails.current) optionalDetails.current.open = true;
      field?.setCustomValidity(w.invalidUrl);
      field?.reportValidity();
      return;
    }
    setStatus("sending");
    if (!submission.current) submission.current = { id: crypto.randomUUID(), pageUri: window.location.href, utm: Object.fromEntries(new URLSearchParams(window.location.search)) };
    const attempt = submission.current;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...values,
          services,
          otherService: services.includes("other") ? values.otherService : "",
          language: locale,
          source: "asme_draft_project_check",
          submissionId: attempt.id,
          pageUri: attempt.pageUri,
          utm: attempt.utm
        })
      });
      if (!response.ok || !(await response.json()).ok) throw new Error("Request failed");
      window.dispatchEvent(new CustomEvent("novalure:funnel-event", { detail: { name: "contact_inquiry_submit", source: "asme_draft_project_check", language: locale, entry: developerEntry ? "developer" : "general" } }));
      setValues(emptyValues);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <MarketingLayout locale={locale} preview={preview} pageKey="contact" languageSuffix={developerEntry ? "?anliegen=neubau" : ""}>
      <section className={styles.hero} aria-labelledby="contact-title">
        <div className={styles.courtyard}>
          <Image src="/images/project-material-poster.jpg" alt="" fill preload sizes="(max-width: 900px) 100vw, 65vw" />
        </div>
        <div className={styles.wrap}>
          <p className={shared.kicker}>{homeCopy[locale].contact}</p>
          <h1 id="contact-title">{t.title}</h1>
          <p className={shared.heroLead}>{t.intro}</p>
        </div>
      </section>

      <div className={`${styles.wrap} ${styles.enquiry}`} id="formular">
        <div className={styles.panel}>
          <span id="book-audit" className={styles.anchor} aria-hidden="true" />
          {status === "success" ? (
            <div className={styles.success} role="status">
              <span className={styles.successIcon} aria-hidden="true"><Check size={25} /></span>
              <h2 ref={successHeading} tabIndex={-1}>{t.successTitle}</h2>
              <p>{t.successBody}</p>
              <Link className={styles.back} href={homeHref}><ArrowLeft size={17} aria-hidden="true" />{t.back}</Link>
            </div>
          ) : (
            <form className={styles.form} aria-labelledby="step-title" onSubmit={submit} onChangeCapture={() => { submission.current = null; recordStart(); }} data-track-form="asme_project_check">
              <div className={styles.progress}>
                <span>{w.progress} {step + 1} {w.of} 2</span>
                <span>{w.steps[step]}</span>
                <div className={styles.progressTrack} aria-hidden="true"><span style={{ transform: `scaleX(${(step + 1) / 2})` }} /></div>
              </div>
              <fieldset className={styles.step} key={step} disabled={status === "sending"}>
                <div>
                  <h2 id="step-title" ref={stepHeading} tabIndex={-1}>{step === 0 ? w.serviceTitle : w.contactTitle}</h2>
                  <p className={styles.stepHint}>{step === 0 ? w.serviceHint : w.contactHint}</p>
                </div>
                {step === 0 && <>
                  <fieldset className={styles.choices} aria-describedby={servicesError ? "service-error" : undefined} aria-invalid={servicesError || undefined}>
                    <legend className={styles.srOnly}>{w.serviceTitle}</legend>
                    {(["full_journey", "unsure"] as const).map(serviceChoice)}
                    <details className={styles.optionalDetails} open={services.some((key) => key !== "full_journey" && key !== "unsure") || undefined}>
                      <summary>{moreServices}<Plus size={20} aria-hidden="true" /></summary>
                      <div className={styles.serviceDetails}>{(["project_presentation", "campaigns", "qualification_handover", "other"] as const).map(serviceChoice)}</div>
                    </details>
                  </fieldset>
                  {servicesError && <p id="service-error" className={styles.error} role="alert">{w.emptyServices}</p>}
                  {services.includes("other") && <label className={styles.field}><span>{w.otherLabel} <small>{w.optional}</small></span><input name="otherService" value={values.otherService} onChange={(event) => setValues({ ...values, otherService: event.target.value })} placeholder={w.otherHint} maxLength={300} /></label>}
                  <label className={styles.field}><span>{w.projectLabel} <small>{w.optional}</small></span><textarea name="inquiry" value={values.inquiry} onChange={(event) => setValues({ ...values, inquiry: event.target.value })} placeholder={w.projectHint} rows={3} maxLength={1500} /></label>
                </>}
                {step === 1 && <>
                  <div className={styles.summary}><span>{w.summary}: {services.map((key) => w.services[serviceKeys.indexOf(key)]).join(", ")}</span><button type="button" onClick={() => moveTo(0)}>{w.edit}</button></div>
                  <label className={styles.field}><span>{t.name} <small>{t.required}</small></span><input name="name" value={values.name} onChange={(event) => { event.target.setCustomValidity(""); setValues({ ...values, name: event.target.value }); }} autoComplete="name" required maxLength={120} /></label>
                  <label className={styles.field}><span>{t.email} <small>{t.required}</small></span><input name="email" type="email" value={values.email} onChange={(event) => { event.target.setCustomValidity(""); setValues({ ...values, email: event.target.value }); }} autoComplete="email" required maxLength={254} /></label>
                  <details ref={optionalDetails} className={styles.optionalDetails} onInvalidCapture={(event) => { event.currentTarget.open = true; }}>
                    <summary>{w.moreDetails}<Plus size={20} aria-hidden="true" /></summary>
                    <div className={styles.optionalFields}>
                      <label className={styles.field}><span>{t.company} <small>{w.optional}</small></span><input name="company" value={values.company} onChange={(event) => setValues({ ...values, company: event.target.value })} autoComplete="organization" maxLength={160} /></label>
                      <fieldset className={styles.role}><legend>{t.role} <small>{w.optional}</small></legend><div>{(["developer", "agent", "other", ""] as const).map((role) => <label key={role || "none"}><input type="radio" name="role" value={role} checked={values.role === role} onChange={(event) => setValues({ ...values, role: event.target.value })} /><span>{role ? t[role] : w.roleNone}</span></label>)}</div></fieldset>
                      <label className={styles.field}><span>{t.phone}</span><input name="phone" type="tel" value={values.phone} onChange={(event) => setValues({ ...values, phone: event.target.value })} autoComplete="tel" maxLength={60} /></label>
                      <label className={styles.field}><span>{t.projectUrl}</span><input name="projectUrl" type="url" value={values.projectUrl} onChange={(event) => { event.target.setCustomValidity(""); setValues({ ...values, projectUrl: event.target.value }); }} placeholder="https://" maxLength={500} /></label>
                      <label className={styles.field}><span>{w.timingLabel} <small>{w.optional}</small></span><select name="startTiming" value={values.startTiming} onChange={(event) => setValues({ ...values, startTiming: event.target.value })}><option value="">{w.choose}</option>{timingKeys.map((key, index) => <option value={key} key={key}>{w.timings[index]}</option>)}</select></label>
                    </div>
                  </details>
                </>}
              </fieldset>
              <label className={styles.honeypot} aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => setValues({ ...values, website: event.target.value })} /></label>
              <div className={styles.actions}>
                {step > 0 && <button className={styles.previous} type="button" disabled={status === "sending"} onClick={() => moveTo(step - 1)}><ArrowLeft size={17} aria-hidden="true" />{w.back}</button>}
                <button className={styles.submit} type="submit" disabled={status === "sending"}>{status === "sending" ? t.sending : step === 1 ? t.send : w.next}<ArrowRight size={18} aria-hidden="true" /></button>
              </div>
              {status === "error" && <p className={styles.error} role="alert">{t.error}</p>}
              {step === 1 && <p className={styles.privacy}>{t.privacy} <Link href={sitePath(locale, "privacy", preview)}>{t.privacyLink}</Link>.</p>}
            </form>
          )}
        </div>

        <aside className={styles.next} aria-labelledby="next-title">
          <h2 id="next-title" className={shared.kicker}>{t.nextTitle}</h2>
          <p>{t.reply}</p>
          <p>{t.meeting}</p>
          <div className={styles.emailLine}>
            <p>{t.emailAlternative}</p>
            <a href="mailto:hello@novalure.eu">hello@novalure.eu<ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </aside>
      </div>

      <ManagedServiceBrief locale={locale} />
    </MarketingLayout>
  );
}
