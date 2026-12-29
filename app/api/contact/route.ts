import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { isEuCallbackPhone, normalizeContactPhone } from "@/lib/contact-callback";
import { callbacksEnabled, registerCallback } from "@/lib/contact-callback-server";

type Locale = "en" | "de" | "es";

const serviceLabels = {
  project_presentation: { de: "Projektauftritt und Visualisierung", en: "Project presence and visualisation", es: "Presentación y visualización del proyecto" },
  campaigns: { de: "Nachfrage und Kampagnen", en: "Demand and campaigns", es: "Demanda y campañas" },
  qualification_handover: { de: "Kaufanfragen an Ihr Vertriebsteam oder Ihren Makler weiterleiten", en: "Send buyer enquiries to your sales team or estate agent", es: "Enviar consultas a su equipo comercial o a su agente inmobiliario" },
  full_journey: { de: "Den gesamten Projektweg prüfen", en: "Review the whole project journey", es: "Revisar todo el recorrido del proyecto" },
  other: { de: "Sonstiges", en: "Other", es: "Otro" },
  unsure: { de: "Noch nicht sicher", en: "Not sure yet", es: "Aún no lo sé" }
} as const;
const timingLabels = {
  asap: { de: "So bald wie möglich", en: "As soon as possible", es: "Lo antes posible" },
  within_3_months: { de: "In den nächsten drei Monaten", en: "Within the next three months", es: "En los próximos tres meses" },
  later_or_undecided: { de: "Später oder noch offen", en: "Later or undecided", es: "Más adelante o por decidir" }
} as const;
const roleLabels = {
  developer: { de: "Bauträger", en: "Property developer", es: "Promotor inmobiliario" },
  agent: { de: "Makler / Vertriebsteam", en: "Agent / sales team", es: "Agencia / equipo comercial" },
  other: { de: "Sonstiges", en: "Other", es: "Otro" }
} as const;
const missingLabels = { de: "Nicht angegeben", en: "Not provided", es: "Sin indicar" } as const;

const autoReplyCopy = {
  en: {
    auditSubject: "Your NovaLure Project Check request",
    directSubject: "Your NovaLure enquiry",
    auditButton: "View preparation checklist",
    directButton: "Visit NovaLure",
    auditBody: (name: string) => `Hi ${name},

thank you for the Project Check request.

We’ll review your project details first. The Project Check does not include a free consulting report or guarantee buyer enquiries.

Please have details of your project, current campaigns and budget plans to hand. Let us know where buyer enquiries come from and whether your sales team or estate agent handles them.`,
    directBody: (name: string) => `Hi ${name},

thank you for your enquiry.

We have received your message and will review it directly.`
  },
  de: {
    auditSubject: "Ihre NovaLure Projekt-Check-Anfrage",
    directSubject: "Ihre NovaLure Anfrage",
    auditButton: "Vorbereitungsliste ansehen",
    directButton: "NovaLure öffnen",
    auditBody: (name: string) => `Hallo ${name},

vielen Dank für Ihre Projekt-Check-Anfrage.

Wir prüfen zunächst Ihre Projektangaben. Der Projekt-Check umfasst kein kostenloses Gutachten und garantiert keine Kaufanfragen.

Bitte halten Sie Angaben zu Ihrem Projekt, zu laufenden Kampagnen und zur Budgetplanung bereit. Teilen Sie uns mit, woher Kaufanfragen kommen und ob Ihr Vertriebsteam oder Ihr Makler sie betreut.`,
    directBody: (name: string) => `Hallo ${name},

vielen Dank für Ihre Anfrage.

Wir haben Ihre Nachricht erhalten und prüfen sie direkt.`
  },
  es: {
    auditSubject: "Su solicitud de análisis del proyecto de NovaLure",
    directSubject: "Su consulta a NovaLure",
    auditButton: "Ver la lista de preparación",
    directButton: "Visitar NovaLure",
    auditBody: (name: string) => `Hola, ${name}:

Gracias por solicitar el análisis del proyecto.

Primero revisaremos los datos de su promoción. El análisis no incluye un informe de consultoría gratuito ni garantiza consultas de compradores.

Tenga a mano los datos de su promoción, las campañas activas y el presupuesto previsto. Indíquenos de dónde proceden las consultas y si las atiende su equipo comercial o su agente inmobiliario.`,
    directBody: (name: string) => `Hola, ${name}:

Gracias por su consulta.

Hemos recibido su mensaje y lo revisaremos directamente.`
  }
} as const;

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function cleanList(value: unknown) {
  return Array.isArray(value) ? value.map((item) => clean(item)).filter(Boolean) : [];
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return (url.protocol === "http:" || url.protocol === "https:") && Boolean(url.hostname);
  } catch {
    return false;
  }
}

function escapeHtml(value: string) {
  const replacements: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  };

  return value.replace(/[&<>"']/g, (character) => replacements[character] ?? character);
}

function textToHtml(value: string) {
  return escapeHtml(value).replace(/\n/g, "<br />");
}

function renderEmailButton(href: string, label: string) {
  return `
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:28px 0;">
      <tr>
        <td bgcolor="#1858f6" style="border:1px solid #1858f6;border-radius:8px;">
          <a href="${escapeHtml(href)}" target="_blank" style="display:inline-block;padding:14px 22px;font-family:Arial,sans-serif;font-size:15px;line-height:20px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:8px;">
            ${escapeHtml(label)}
          </a>
        </td>
      </tr>
    </table>
  `;
}

function getSiteUrl() {
  const configuredUrl = cleanUrl(process.env.NEXT_PUBLIC_SITE_URL);
  return (configuredUrl || "https://www.novalure.eu").replace(/\/+$/, "");
}

function cleanUrl(value: string | undefined) {
  return value?.trim() || "";
}

function formatRows(rows: Record<string, string | string[]>) {
  return Object.entries(rows)
    .map(([label, value]) => `${label}: ${Array.isArray(value) ? value.join(", ") : value}`)
    .join("\n");
}

function formatRowsHtml(rows: Record<string, string | string[]>) {
  return Object.entries(rows)
    .map(([label, value]) => `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(Array.isArray(value) ? value.join(", ") : value)}</p>`)
    .join("");
}

export async function POST(request: NextRequest) {
  try {
    if (Number(request.headers.get("content-length")) > 32768) return NextResponse.json({ error: "Too large" }, { status: 413 });
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    const language: Locale = body.language === "de" || body.language === "es" ? body.language : "en";
    const firstName = clean(body.firstName);
    const lastName = clean(body.lastName);
    const isDraftInquiry = clean(body.source) === "asme_draft_project_check";
    const isGuidedInquiry = isDraftInquiry && Object.hasOwn(body, "services");
    const isDirectInquiry = !isDraftInquiry && Boolean(firstName || lastName || body.inquiry);
    const name = clean(body.name) || `${firstName} ${lastName}`.trim();
    const email = clean(body.email);
    const company = clean(body.company);
    const role = clean(body.role);
    const website = clean(body.website);
    const targetGroup = clean(body.targetGroup || body.interest);
    const projectMarket = clean(body.projectMarket);
    const leadProblem = clean(isGuidedInquiry ? body.inquiry : body.leadProblem || body.inquiry);
    const crm = clean(body.crm);
    const leadVolume = clean(body.leadVolume);
    const salesBottleneck = clean(body.salesBottleneck);
    const assets = cleanList(body.assets);
    const startTiming = clean(body.startTiming);
    const budgetReadiness = clean(body.budgetReadiness);
    const decisionStatus = clean(body.decisionStatus);
    const whyNow = clean(body.whyNow);
    const phone = normalizeContactPhone(clean(body.phone));
    const contactMethod = body.contactMethod === undefined ? "email" : body.contactMethod;
    const callbackWindow = body.callbackWindow === undefined ? "next" : body.callbackWindow;
    const ai = contactMethod === "ai";
    const projectUrl = clean(body.projectUrl);
    const pageUri = clean(body.pageUri);
    const utm = typeof body.utm === "object" && body.utm ? body.utm as Record<string, unknown> : {};
    const services: unknown = body.services;
    const otherService = clean(body.otherService);
    const submissionId = clean(body.submissionId);

    if (isDraftInquiry && clean(body.website)) {
      return NextResponse.json({ ok: true });
    }

    const validServices = Array.isArray(services) && services.length > 0 && services.length <= Object.keys(serviceLabels).length &&
      services.every((service: unknown) => typeof service === "string" && Object.hasOwn(serviceLabels, service)) &&
      new Set(services).size === services.length && !(services.includes("unsure") && services.length > 1);
    const guidedInvalid = isGuidedInquiry && (
      !validServices || !name || name.length > 120 || !isValidEmail(email) || email.length > 254 ||
      company.length > 160 || (role !== "" && !Object.hasOwn(roleLabels, role)) ||
      leadProblem.length > 1500 || otherService.length > 500 ||
      Boolean(otherService && (!Array.isArray(services) || !services.includes("other"))) ||
      !phone || projectUrl.length > 500 || (projectUrl !== "" && !isHttpUrl(projectUrl)) ||
      (startTiming !== "" && !Object.hasOwn(timingLabels, startTiming)) ||
      (submissionId !== "" && !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(submissionId)) ||
      ["name", "email", "company", "role", "inquiry", "otherService", "phone", "projectUrl", "startTiming", "submissionId"].some(
        (field) => body[field] != null && typeof body[field] !== "string"
      )
    );

    const draftInvalid = isDraftInquiry && !isGuidedInquiry && (
      !name || name.length > 120 ||
      !isValidEmail(email) || email.length > 254 ||
      !company || company.length > 160 ||
      !["developer", "agent", "other"].includes(role) ||
      !leadProblem || leadProblem.length > 2000 ||
      !phone || projectUrl.length > 500 ||
      (projectUrl !== "" && !/^https?:\/\//i.test(projectUrl))
    );

    const directInvalid = isDirectInquiry && (
      !firstName ||
      !lastName ||
      !phone ||
      !company ||
      !targetGroup ||
      !leadProblem ||
      !isValidEmail(email)
    );
    const auditInvalid = !isDraftInquiry && !isDirectInquiry && (
      !name ||
      !company ||
      !role ||
      !website ||
      !targetGroup ||
      !projectMarket ||
      !leadProblem ||
      !crm ||
      !leadVolume ||
      !salesBottleneck ||
      !startTiming ||
      !budgetReadiness ||
      !decisionStatus ||
      !whyNow ||
      !isValidEmail(email)
    );

    if (!phone || guidedInvalid || draftInvalid || directInvalid || auditInvalid ||
        !["email", "human", "ai"].includes(contactMethod) ||
        !["next", "morning", "afternoon"].includes(callbackWindow) ||
        (contactMethod !== "email" && (!isGuidedInquiry || !submissionId || language !== body.language)) ||
        (ai && (role !== "developer" || body.aiCallbackConsent !== true || !isEuCallbackPhone(phone))) ||
        (!ai && body.aiCallbackConsent !== false && body.aiCallbackConsent !== undefined)) {
      return NextResponse.json({ error: "Invalid form submission" }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const sender = process.env.CONTACT_SENDER_EMAIL || process.env.RESEND_FROM_EMAIL || "hello@novalure.eu";

    if (!apiKey) {
      console.error("Contact form email configuration is missing.");
      return NextResponse.json({ error: "Email configuration missing" }, { status: 500 });
    }

    const saveToCrm = ai || (contactMethod === "human" && callbacksEnabled());
    if (saveToCrm) {
      if (!["https://www.novalure.eu", "https://novalure.eu"].includes(request.headers.get("origin") ?? "") ||
          request.headers.get("content-type")?.split(";")[0] !== "application/json") {
        return NextResponse.json({ error: "Invalid source" }, { status: 403 });
      }
      const accepted = await registerCallback(request.headers, {
        submissionId, language, name, email, phone, company, role, inquiry: leadProblem,
        services: services as string[], contactMethod, callbackWindow, aiCallbackConsent: ai,
      });
      if (!accepted) return NextResponse.json({ error: "Callback unavailable" }, { status: 503 });
    }

    const missing = missingLabels[language];
    const rows: Record<string, string | string[]> = isGuidedInquiry
      ? {
          Name: name,
          Email: email,
          Services: (services as Array<keyof typeof serviceLabels>).map((service) => serviceLabels[service][language]),
          "Other service": otherService || missing,
          Project: leadProblem || missing,
          Company: company || missing,
          Role: role ? roleLabels[role as keyof typeof roleLabels][language] : missing,
          Phone: phone || missing,
          "Contact preference": ai ? "One AI callback requested. Check CRM before taking any action." :
            contactMethod === "human" ? "Team callback requested. Check contact permissions first." : "Email only",
          ...(contactMethod === "email" ? {} : { "Dublin time": callbackWindow }),
          "Project link": projectUrl || missing,
          "Start timing": startTiming ? timingLabels[startTiming as keyof typeof timingLabels][language] : missing,
          Language: language.toUpperCase(),
          Source: "asme_draft_project_check",
          "Page URI": pageUri.slice(0, 2048),
          "UTM source": clean(utm.utm_source).slice(0, 500),
          "UTM medium": clean(utm.utm_medium).slice(0, 500),
          "UTM campaign": clean(utm.utm_campaign).slice(0, 500),
          ...(submissionId ? { "Submission ID": submissionId } : { Timestamp: new Date().toISOString() })
        }
      : isDraftInquiry
      ? {
          Name: name,
          Email: email,
          Company: company,
          Role: role,
          Project: leadProblem,
          Phone: phone || "Not provided",
          "Project link": projectUrl || "Not provided",
          Language: language.toUpperCase(),
          Source: "asme_draft_project_check",
          "Page URI": pageUri,
          "UTM source": clean(utm.utm_source),
          "UTM medium": clean(utm.utm_medium),
          "UTM campaign": clean(utm.utm_campaign),
          Timestamp: new Date().toISOString()
        }
      : isDirectInquiry
        ? {
          Name: name,
          Email: email,
          Phone: phone,
          Company: company,
          Interest: targetGroup,
          Message: leadProblem,
          Language: language.toUpperCase(),
          Source: clean(body.source) || "direct_inquiry_form",
          Timestamp: new Date().toISOString()
        }
      : {
          Name: name,
          Email: email,
          Company: company,
          Role: role,
          Website: website,
          "Target group": targetGroup,
          "Project / market area": projectMarket,
          "Lead problem": leadProblem,
          CRM: crm,
          "Monthly lead volume": leadVolume,
          "Sales bottleneck": salesBottleneck,
          Assets: assets,
          "Start timing": startTiming,
          "Budget readiness": budgetReadiness,
          "Decision status": decisionStatus,
          "Why now": whyNow,
          Language: language.toUpperCase(),
          "Page URI": pageUri,
          "UTM source": clean(utm.utm_source),
          "UTM medium": clean(utm.utm_medium),
          "UTM campaign": clean(utm.utm_campaign),
          "UTM content": clean(utm.utm_content),
          "UTM term": clean(utm.utm_term),
          Timestamp: new Date().toISOString()
        };

    const resend = new Resend(apiKey);
    const softFit = !isDraftInquiry && (
      budgetReadiness.toLowerCase().includes("nein") ||
      budgetReadiness.toLowerCase().includes("no,") ||
      decisionStatus.toLowerCase().includes("recherchiere") ||
      decisionStatus.toLowerCase().includes("only researching")
    );

    try {
      const internalEmail = await resend.emails.send({
        from: sender,
        to: "hello@novalure.eu",
        subject: isDraftInquiry
          ? `New NovaLure ASME Project Check request (${language.toUpperCase()})`
          : isDirectInquiry
          ? `New NovaLure direct enquiry (${language.toUpperCase()})`
          : `${softFit ? "[Soft fit] " : ""}New NovaLure Project Check request (${language.toUpperCase()})`,
        replyTo: email,
        text: `${isDirectInquiry ? "New NovaLure direct enquiry" : "New NovaLure Project Check request"}\n\n${formatRows(rows)}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
            <h2>${isDirectInquiry ? "New NovaLure direct enquiry" : "New NovaLure Project Check request"}</h2>
            ${!isDirectInquiry && softFit ? "<p><strong>Soft-fit signal:</strong> Budget or decision status suggests setup may be too early.</p>" : ""}
            ${formatRowsHtml(rows)}
          </div>
        `
      }, isGuidedInquiry && submissionId ? { idempotencyKey: `contact/${submissionId}` } : undefined);

      if (internalEmail.error) throw new Error(internalEmail.error.message);
    } catch {
      if (!saveToCrm) throw new Error("Email delivery failed");
      console.error("Contact was saved to CRM but internal notification failed");
    }

    const reply = autoReplyCopy[language];
    const replySubject = isDirectInquiry ? reply.directSubject : reply.auditSubject;
    const replyBody = contactMethod !== "email"
      ? {
          en: ai ? "We received your request for one AI callback. To cancel, please reply to this email." : "We received your request for a call from our team.",
          de: ai ? "Ihre Anfrage für einen einmaligen KI-Rückruf ist eingegangen. Zum Widerruf antworten Sie bitte auf diese E-Mail." : "Ihr Wunsch nach einem Rückruf durch unser Team ist eingegangen.",
          es: ai ? "Hemos recibido su solicitud de una única llamada de IA. Para cancelarla, responda a este correo." : "Hemos recibido su solicitud de una llamada de nuestro equipo."
        }[language]
      : isDraftInquiry
      ? language === "de"
        ? `Hallo ${name},\n\nvielen Dank für Ihre Projekt-Check-Anfrage. Wir haben Ihre Angaben erhalten, prüfen Ihr Anliegen und melden uns bei Ihnen.`
        : language === "es"
          ? `Hola, ${name}:\n\nGracias por solicitar un análisis del proyecto. Hemos recibido sus datos, revisaremos su consulta y nos pondremos en contacto con usted.`
          : `Hi ${name},\n\nthank you for requesting a Project Check. We have received your details, will review your enquiry and get back to you.`
      : isDirectInquiry ? reply.directBody(name) : reply.auditBody(name);
    const replyButton = isDirectInquiry ? reply.directButton : reply.auditButton;
    const thankYouPath = language === "de"
      ? "/de/kontakt/danke"
      : language === "es"
        ? "/es/analisis-del-proyecto/gracias"
        : "/en/contact/thank-you";
    const thankYouUrl = isDirectInquiry ? getSiteUrl() : `${getSiteUrl()}${thankYouPath}`;

    try {
      const customerEmail = await resend.emails.send({
        from: sender,
        to: email,
        subject: replySubject,
        text: isDraftInquiry ? replyBody : `${replyBody}\n\n${thankYouUrl}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.7; color: #111827; max-width: 620px; margin: 0 auto; padding: 28px;">
            <p>${textToHtml(replyBody)}</p>
            ${isDraftInquiry ? "" : renderEmailButton(thankYouUrl, replyButton)}
          </div>
        `
      }, isGuidedInquiry && submissionId ? { idempotencyKey: `contact-reply/${submissionId}` } : undefined);

      if (customerEmail.error) {
        console.error("Contact form auto-reply failed");
      }
    } catch {
      // The enquiry was already delivered; an acknowledgement failure must not invite a duplicate submission.
      console.error("Contact form auto-reply failed");
    }

    return NextResponse.json({ ok: true, contactMethod, softFit: isDirectInquiry ? false : softFit });
  } catch {
    console.error("Contact form submission failed");
    return NextResponse.json({ error: "Contact form submission failed" }, { status: 500 });
  }
}
