"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { callbackConsentText, isEuCallbackPhone, normalizeContactPhone } from "@/lib/contact-callback";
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
    name: "Name", email: "Geschäftliche E-Mail", company: "Unternehmen", role: "Sie sind", developer: "Bauträger", agent: "Makler / Vertriebsteam", other: "Sonstiges",
    phone: "Telefonnummer", projectUrl: "Projektlink (optional)", required: "Pflichtfeld", sending: "Anfrage wird gesendet …",
    send: { email: "Projektgespräch anfragen", human: "Rückruf vom Team anfragen", ai: "KI-Rückruf anfragen" },
    phoneHint: "Ohne Ländervorwahl nehmen wir eine irische Nummer an (+353).",
    invalidPhone: "Bitte geben Sie eine gültige Telefonnummer mit Ländervorwahl ein.",
    invalidAiPhone: "Für den KI-Rückruf benötigen wir eine Festnetz- oder Mobilnummer aus der EU. Sie können auch E-Mail oder einen Rückruf vom Team wählen.",
    method: "Wie sollen wir antworten?",
    methods: { email: "E-Mail", human: "Rückruf vom Team", ai: "KI-Rückruf (EU)" },
    callbackTime: "Bevorzugte Rückrufzeit", hours: "Montag bis Freitag, 08–18 Uhr (Dubliner Zeit).",
    windows: { next: "Nächstmögliche Gelegenheit", morning: "Vormittags (08–12 Uhr)", afternoon: "Nachmittags (12–18 Uhr)" },
    privacy: "Ihre Angaben nutzen wir zur Bearbeitung Ihrer Anfrage. Einzelheiten finden Sie in unserer", privacyLink: "Datenschutzerklärung", newTab: "öffnet in einem neuen Tab",
    successTitle: "Ihre Anfrage ist angekommen.", back: "Zur Startseite",
    successBody: {
      email: "Wir melden uns per E-Mail. Ein Termin ist noch nicht gebucht.",
      human: "Sie haben einen Rückruf von unserem Team angefragt. Ein Termin ist noch nicht gebucht.",
      ai: "Sie haben einen einmaligen Rückruf von unserem KI-Assistenten angefragt. Ein Termin ist noch nicht gebucht."
    },
    error: "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an hello@novalure.eu.",
    nextTitle: "Nach Ihrer Anfrage",
    reply: "Wir prüfen Ihre Anfrage und melden uns auf dem von Ihnen gewählten Weg.",
    meeting: "In 30 Minuten besprechen wir, welche Käufer Sie erreichen möchten und wie Sie Ihr Projekt präsentieren können.",
    emailAlternative: "Lieber direkt schreiben?"
  },
  en: {
    title: "Let’s talk about your development.",
    intro: "Tell us about the homes you plan to bring to market.",
    name: "Name", email: "Work email", company: "Company", role: "Your role", developer: "Property developer", agent: "Agent / sales team", other: "Other",
    phone: "Phone number", projectUrl: "Project link (optional)", required: "Required", sending: "Sending your enquiry …",
    send: { email: "Request a project consultation", human: "Request a call from the team", ai: "Request an AI callback" },
    phoneHint: "We treat numbers without a country code as Irish (+353).",
    invalidPhone: "Enter a valid phone number including your country code.",
    invalidAiPhone: "For an AI callback, enter an EU landline or mobile number. You can also choose email or a call from our team.",
    method: "How should we respond?",
    methods: { email: "Email", human: "Call from our team", ai: "AI callback (EU)" },
    callbackTime: "Preferred callback time", hours: "Monday to Friday, 08:00–18:00 Dublin time.",
    windows: { next: "Next available time", morning: "Morning (08:00–12:00)", afternoon: "Afternoon (12:00–18:00)" },
    privacy: "We use your details to respond to your enquiry. Read more in our", privacyLink: "privacy policy", newTab: "opens in a new tab",
    successTitle: "We’ve received your enquiry.", back: "Back to homepage",
    successBody: {
      email: "We’ll be in touch by email. No appointment has been booked yet.",
      human: "You’ve requested a call from our team. No appointment has been booked yet.",
      ai: "You’ve requested a single call from our AI assistant. No appointment has been booked yet."
    },
    error: "We could not send your enquiry. Please try again or email hello@novalure.eu.",
    nextTitle: "After your enquiry",
    reply: "We’ll review your enquiry and contact you in the way you choose.",
    meeting: "In a 30-minute conversation, we’ll discuss which buyers you want to reach and how to present your development.",
    emailAlternative: "Prefer to email us directly?"
  },
  es: {
    title: "Hablemos de su promoción.",
    intro: "Cuéntenos qué viviendas quiere comercializar.",
    name: "Nombre", email: "Correo electrónico profesional", company: "Empresa", role: "Su perfil", developer: "Promotor inmobiliario", agent: "Agencia / equipo comercial", other: "Otro",
    phone: "Teléfono", projectUrl: "Enlace del proyecto (opcional)", required: "Obligatorio", sending: "Enviando su consulta …",
    send: { email: "Solicitar una reunión", human: "Solicitar una llamada del equipo", ai: "Solicitar una llamada de la IA" },
    phoneHint: "Si omite el prefijo internacional, usaremos el de Irlanda (+353).",
    invalidPhone: "Introduzca un teléfono válido con el prefijo internacional.",
    invalidAiPhone: "Para recibir una llamada de la IA, introduzca un número fijo o móvil de la UE. También puede elegir el correo electrónico o una llamada del equipo.",
    method: "¿Cómo prefiere que le respondamos?",
    methods: { email: "Correo electrónico", human: "Llamada del equipo", ai: "Llamada de la IA (UE)" },
    callbackTime: "Horario de llamada preferido", hours: "De lunes a viernes, de 08:00 a 18:00 (hora de Dublín).",
    windows: { next: "En cuanto sea posible", morning: "Mañana (08:00–12:00)", afternoon: "Tarde (12:00–18:00)" },
    privacy: "Utilizamos sus datos para responder a su consulta. Encontrará más información en nuestra", privacyLink: "política de privacidad", newTab: "se abre en una pestaña nueva",
    successTitle: "Hemos recibido su consulta.", back: "Volver al inicio",
    successBody: {
      email: "Le escribiremos por correo electrónico. Aún no se ha reservado ninguna cita.",
      human: "Ha solicitado una llamada de nuestro equipo. Aún no se ha reservado ninguna cita.",
      ai: "Ha solicitado una única llamada de nuestro asistente de IA. Aún no se ha reservado ninguna cita."
    },
    error: "No se ha podido enviar su consulta. Inténtelo de nuevo o escriba a hello@novalure.eu.",
    nextTitle: "Tras su consulta",
    reply: "Revisaremos su consulta y nos pondremos en contacto con usted por el medio que elija.",
    meeting: "En una primera reunión de 30 minutos, hablaremos de los compradores a los que quiere llegar y de cómo presentar su promoción.",
    emailAlternative: "¿Prefiere escribirnos directamente?"
  }
} as const;

const serviceKeys = ["project_presentation", "campaigns", "qualification_handover", "full_journey", "other", "unsure"] as const;
type Service = typeof serviceKeys[number];
const timingKeys = ["asap", "within_3_months", "later_or_undecided"] as const;
const contactMethods = ["ai", "email", "human"] as const;
const callbackWindows = ["next", "morning", "afternoon"] as const;
type ContactMethod = typeof contactMethods[number];
type CallbackWindow = typeof callbackWindows[number];

const wizardCopy = {
  de: {
    progress: "Schritt", of: "von", next: "Weiter", back: "Zurück", optional: "Optional",
    steps: ["Ihr Vorhaben", "Kontakt"],
    serviceTitle: "Wie können wir helfen?", serviceHint: "Sie können die gesamte Vermarktung oder einzelne Leistungen anfragen.",
    services: ["Projektwebsite und Visualisierungen", "Google- und Meta-Kampagnen", "Kaufanfragen an Ihr Vertriebsteam oder Ihren Makler weiterleiten", "Neubauprojekt vermarkten", "Etwas anderes", "Noch nicht sicher"],
    otherLabel: "Was benötigen Sie?", otherHint: "Erzählen Sie uns kurz davon.",
    projectLabel: "Ihr Projekt", projectHint: "Wo liegt das Projekt, wie viele Einheiten sind geplant und wann startet der Verkauf?",
    contactTitle: "Wie erreichen wir Sie?", contactHint: "Bitte geben Sie Ihren Namen, Ihre E-Mail-Adresse und Ihre Telefonnummer an. Wir rufen Sie nur auf Wunsch an.",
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
    contactTitle: "How can we reach you?", contactHint: "Please enter your name, email and phone number. We’ll only call if you ask us to.",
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
    contactTitle: "¿Cómo podemos contactar con usted?", contactHint: "Indique su nombre, correo electrónico y teléfono. Solo le llamaremos si lo solicita.",
    timings: ["Lo antes posible", "En los próximos tres meses", "Más adelante o por decidir"], timingLabel: "Inicio previsto", choose: "Seleccione una opción",
    moreDetails: "Datos adicionales (opcional)", roleNone: "Sin indicar", summary: "Su selección", edit: "Editar selección", emptyServices: "Seleccione al menos una opción.", emptyField: "Introduzca su nombre.", invalidEmail: "Introduzca una dirección de correo válida.", invalidUrl: "Introduzca un enlace que empiece por http:// o https://."
  }
} as const;

type Values = { name: string; email: string; company: string; role: string; inquiry: string; phone: string; projectUrl: string; website: string; otherService: string; startTiming: string };
const emptyValues: Values = { name: "", email: "", company: "", role: "", inquiry: "", phone: "", projectUrl: "", website: "", otherService: "", startTiming: "" };

export default function DraftContact({ locale, preview = true, aiCallbackEnabled = false }: { locale: Locale; preview?: boolean; aiCallbackEnabled?: boolean }) {
  const t = copy[locale];
  const w = wizardCopy[locale];
  const homeHref = siteHome(locale, preview);
  const [developerEntry, setDeveloperEntry] = useState(false);
  const [values, setValues] = useState<Values>(emptyValues);
  const [phoneError, setPhoneError] = useState<"invalidPhone" | "invalidAiPhone" | null>(null);
  const [method, setMethod] = useState<ContactMethod>("email");
  const [callbackWindow, setCallbackWindow] = useState<CallbackWindow>("next");
  const [aiConsent, setAiConsent] = useState(false);
  const [confirmedMethod, setConfirmedMethod] = useState<ContactMethod>("email");
  const aiAvailable = aiCallbackEnabled && values.role === "developer";
  const contactMethod = method === "ai" && !aiAvailable ? "email" : method;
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

  function chooseMethod(next: ContactMethod) {
    setMethod(next);
    setCallbackWindow("next");
    setAiConsent(false);
    if (phoneError === "invalidAiPhone") setPhoneError(null);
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
    const phone = normalizeContactPhone(values.phone);
    if (!phone || (contactMethod === "ai" && !isEuCallbackPhone(phone))) {
      const field = fields.querySelector<HTMLInputElement>('input[name="phone"]');
      setPhoneError(phone ? "invalidAiPhone" : "invalidPhone");
      field?.focus();
      return;
    }
    if (contactMethod === "ai" && !aiConsent) {
      fields.querySelector<HTMLInputElement>('input[name="aiCallbackConsent"]')?.reportValidity();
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
          phone,
          contactMethod,
          callbackWindow: contactMethod === "email" ? "next" : callbackWindow,
          aiCallbackConsent: contactMethod === "ai" && aiConsent,
          services,
          otherService: services.includes("other") ? values.otherService : "",
          language: locale,
          source: "asme_draft_project_check",
          submissionId: attempt.id,
          pageUri: attempt.pageUri,
          utm: attempt.utm
        })
      });
      if (!response.ok) throw new Error("Request failed");
      const result = await response.json();
      if (!result.ok) throw new Error("Request failed");
      setConfirmedMethod(result.contactMethod === "ai" || result.contactMethod === "human" ? result.contactMethod : "email");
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
              <p>{t.successBody[confirmedMethod]}</p>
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
                  <label className={styles.field}><span>{t.email} <small>{t.required}</small></span><input name="email" type="email" value={values.email} onChange={(event) => { event.target.setCustomValidity(""); setValues({ ...values, email: event.target.value }); }} autoComplete="email" spellCheck={false} required maxLength={254} /></label>
                  <div className={styles.field}>
                    <label htmlFor="contact-phone">{t.phone} <small>{t.required}</small></label>
                    <input
                      id="contact-phone" name="phone" type="tel" autoComplete="tel" required maxLength={60}
                      value={values.phone}
                      aria-invalid={phoneError ? true : undefined}
                      aria-describedby="contact-phone-help"
                      onInvalid={() => setPhoneError("invalidPhone")}
                      onChange={(event) => {
                        setPhoneError(null);
                        setAiConsent(false);
                        setValues({ ...values, phone: event.target.value });
                      }}
                    />
                    {phoneError
                      ? <p id="contact-phone-help" className={styles.error} role="alert">{t[phoneError]}</p>
                      : <p id="contact-phone-help" className={styles.hint}>{t.phoneHint}</p>}
                  </div>
                  <fieldset className={styles.role}>
                    <legend>{t.role} <small>{w.optional}</small></legend>
                    <div>
                      {(["developer", "agent", "other", ""] as const).map((role) => (
                        <label key={role || "none"}>
                          <input type="radio" name="role" value={role} checked={values.role === role} onChange={() => {
                            setValues({ ...values, role });
                            chooseMethod("email");
                          }} />
                          <span>{role ? t[role] : w.roleNone}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset className={styles.role}>
                    <legend>{t.method}</legend>
                    <div className={styles.methods}>
                      {contactMethods.map((key) => key === "ai" && !aiAvailable ? null : (
                        <label key={key}>
                          <input type="radio" name="contactMethod" value={key} checked={contactMethod === key} onChange={() => chooseMethod(key)} />
                          <span>{t.methods[key]}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  {contactMethod !== "email" && (
                    <div className={styles.field}>
                      <label htmlFor="callback-time">{t.callbackTime} <small>{w.optional}</small></label>
                      <select id="callback-time" name="callbackWindow" value={callbackWindow} aria-describedby="callback-hours" onChange={(event) => setCallbackWindow(event.target.value as CallbackWindow)}>
                        {callbackWindows.map((key) => <option key={key} value={key}>{t.windows[key]}</option>)}
                      </select>
                      <p id="callback-hours" className={styles.hint}>{t.hours}</p>
                    </div>
                  )}
                  {contactMethod === "ai" && (
                    <label className={styles.consent}>
                      <input type="checkbox" name="aiCallbackConsent" required checked={aiConsent} onChange={(event) => setAiConsent(event.target.checked)} />
                      <span>{callbackConsentText[locale]}</span>
                    </label>
                  )}
                  <details ref={optionalDetails} className={styles.optionalDetails} onInvalidCapture={(event) => { event.currentTarget.open = true; }}>
                    <summary>{w.moreDetails}<Plus size={20} aria-hidden="true" /></summary>
                    <div className={styles.optionalFields}>
                      <label className={styles.field}><span>{t.company} <small>{w.optional}</small></span><input name="company" value={values.company} onChange={(event) => setValues({ ...values, company: event.target.value })} autoComplete="organization" maxLength={160} /></label>
                      <label className={styles.field}><span>{t.projectUrl}</span><input name="projectUrl" type="url" value={values.projectUrl} onChange={(event) => { event.target.setCustomValidity(""); setValues({ ...values, projectUrl: event.target.value }); }} placeholder="https://" maxLength={500} /></label>
                      <label className={styles.field}><span>{w.timingLabel} <small>{w.optional}</small></span><select name="startTiming" value={values.startTiming} onChange={(event) => setValues({ ...values, startTiming: event.target.value })}><option value="">{w.choose}</option>{timingKeys.map((key, index) => <option value={key} key={key}>{w.timings[index]}</option>)}</select></label>
                    </div>
                  </details>
                </>}
              </fieldset>
              <label className={styles.honeypot} aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => setValues({ ...values, website: event.target.value })} /></label>
              <div className={styles.actions}>
                {step > 0 && <button className={styles.previous} type="button" disabled={status === "sending"} onClick={() => moveTo(step - 1)}><ArrowLeft size={17} aria-hidden="true" />{w.back}</button>}
                <button className={styles.submit} type="submit" disabled={status === "sending"}>{status === "sending" ? t.sending : step === 1 ? t.send[contactMethod] : w.next}<ArrowRight size={18} aria-hidden="true" /></button>
              </div>
              {status === "error" && <p className={styles.error} role="alert">{t.error}</p>}
              {step === 1 && <p className={styles.privacy}>
                {t.privacy}{" "}
                <Link
                  href={sitePath(locale, "privacy", preview) + (preview ? "" : "#callback")}
                  target="_blank" rel="noopener noreferrer" aria-label={t.privacyLink + " (" + t.newTab + ")"}
                >{t.privacyLink}<ArrowUpRight size={14} aria-hidden="true" /></Link>.
              </p>}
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
