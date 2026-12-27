import { NextRequest, NextResponse } from "next/server";
import {
  getDoubleOptInTokenFingerprint,
  verifyDoubleOptInToken,
  type DoubleOptInPayload
} from "@/lib/double-opt-in-token";
import {
  claimDoubleOptInToken,
  completeDoubleOptInToken,
  releaseDoubleOptInToken
} from "@/lib/double-opt-in-state";
import { persistMarketingConfirmation } from "@/lib/resend-marketing";

const responseHeaders = {
  "cache-control": "no-store, max-age=0",
  "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  "content-type": "text/html; charset=utf-8",
  "referrer-policy": "no-referrer",
  "x-content-type-options": "nosniff"
};

type Locale = "de" | "en" | "es";

const confirmationCopy: Record<Locale, {
  status: string;
  security: string;
  unavailableTitle: string;
  unavailableBody: string;
  confirmTitle: string;
  confirmBody: string;
  confirmButton: string;
  invalidTitle: string;
  invalidBody: string;
  processingTitle: string;
  processingBody: string;
  usedTitle: string;
  usedBody: string;
  blockedTitle: string;
  blockedBody: string;
  success: string;
}> = {
  de: {
    status: "E-Mail-Bestätigung", security: "Sicherer NovaLure Bestätigungsschritt",
    unavailableTitle: "Bestätigung vorübergehend nicht möglich", unavailableBody: "Bitte versuchen Sie es in einigen Minuten erneut.",
    confirmTitle: "E-Mail-Updates bestätigen", confirmBody: "Bitte bestätigen Sie Ihre Zustimmung. Erst danach werden E-Mail-Updates aktiviert.", confirmButton: "Zustimmung bestätigen",
    invalidTitle: "Bestätigungslink ungültig", invalidBody: "Der Link ist ungültig oder abgelaufen.",
    processingTitle: "Bestätigung wird verarbeitet", processingBody: "Die Bestätigung wird bereits verarbeitet. Bitte versuchen Sie es in einigen Minuten erneut.",
    usedTitle: "Bereits bestätigt", usedBody: "Dieser Bestätigungslink wurde bereits verwendet.",
    blockedTitle: "E-Mail-Einstellungen unverändert", blockedBody: "Ihre bestehende Abmeldung wurde nicht aufgehoben.",
    success: "Danke. Ihre E-Mail-Updates sind bestätigt."
  },
  en: {
    status: "Email confirmation", security: "Secure NovaLure confirmation step",
    unavailableTitle: "Confirmation temporarily unavailable", unavailableBody: "Please try again in a few minutes.",
    confirmTitle: "Confirm email updates", confirmBody: "Please confirm your consent. Email updates are activated only after this step.", confirmButton: "Confirm subscription",
    invalidTitle: "Invalid confirmation link", invalidBody: "This link is invalid or has expired.",
    processingTitle: "Confirmation in progress", processingBody: "This confirmation is already being processed. Please try again in a few minutes.",
    usedTitle: "Already confirmed", usedBody: "This confirmation link has already been used.",
    blockedTitle: "Email preferences unchanged", blockedBody: "Your existing unsubscribe preference was not changed.",
    success: "Thank you. Your email updates are confirmed."
  },
  es: {
    status: "Confirmación por correo", security: "Paso seguro de confirmación de NovaLure",
    unavailableTitle: "La confirmación no está disponible temporalmente", unavailableBody: "Inténtelo de nuevo en unos minutos.",
    confirmTitle: "Confirmar las novedades por correo", confirmBody: "Confirme su consentimiento. Las novedades solo se activarán después de este paso.", confirmButton: "Confirmar la suscripción",
    invalidTitle: "Enlace de confirmación no válido", invalidBody: "El enlace no es válido o ha caducado.",
    processingTitle: "Confirmación en curso", processingBody: "Esta confirmación ya se está procesando. Inténtelo de nuevo en unos minutos.",
    usedTitle: "Suscripción ya confirmada", usedBody: "Este enlace de confirmación ya se ha utilizado.",
    blockedTitle: "Preferencias de correo sin cambios", blockedBody: "No se ha anulado su baja existente.",
    success: "Gracias. Ha confirmado las novedades por correo."
  }
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[character] || character));
}

function page({
  title,
  body,
  form,
  locale = "de"
}: {
  title: string;
  body?: string;
  form?: { token: string; label: string };
  locale?: Locale;
}) {
  const copy = confirmationCopy[locale];
  const statusLabel = copy.status;
  const securityLabel = copy.security;

  return `<!doctype html>
    <html lang="${locale}">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <title>NovaLure</title>
      </head>
      <body style="margin:0;min-height:100vh;color:#fff;background:#0a192d;font-family:Montserrat,Arial,sans-serif">
        <header style="padding:32px 7vw 0">
          <strong style="font-size:32px;font-weight:900;letter-spacing:-.075em">novalure<span style="color:#7096ff">.</span></strong>
        </header>
        <main style="box-sizing:border-box;display:grid;align-items:center;min-height:76vh;padding:48px 7vw">
          <section style="max-width:780px">
            <p style="display:flex;gap:12px;align-items:center;margin:0 0 20px;font-size:12px;font-weight:700;letter-spacing:.13em;text-transform:uppercase"><span style="display:inline-block;width:34px;height:3px;background:#7096ff"></span>${statusLabel}</p>
            <h1 style="margin:0;color:#fff;font-size:clamp(34px,5.5vw,76px);font-weight:800;letter-spacing:-.04em;line-height:1.07;overflow-wrap:anywhere">${escapeHtml(title)}</h1>
            ${body ? `<p style="max-width:560px;margin:20px 0 0;color:#dae4f6;font-size:18px;line-height:1.7">${escapeHtml(body)}</p>` : ""}
            ${form ? `
              <form method="post" action="/api/playbook/confirm" style="margin-top:28px">
                <input type="hidden" name="token" value="${escapeHtml(form.token)}">
                <button type="submit" style="appearance:none;min-height:52px;border:0;border-radius:32px;background:#fff;color:#0a192d;font:700 15px Montserrat,Arial,sans-serif;padding:14px 24px;cursor:pointer">
                  ${escapeHtml(form.label)}
                </button>
              </form>
            ` : ""}
            <p style="margin:28px 0 0;padding-top:18px;color:#c4cfe4;border-top:1px solid #465875;font-size:12px;line-height:1.5">${securityLabel}</p>
          </section>
        </main>
      </body>
    </html>`;
}

function htmlResponse(html: string, status = 200) {
  return new NextResponse(html, { status, headers: responseHeaders });
}

function getPayload(token: string): {
  payload: DoubleOptInPayload | null;
  configurationError: boolean;
} {
  try {
    return { payload: verifyDoubleOptInToken(token), configurationError: false };
  } catch (error) {
    console.error("novalure_double_opt_in_configuration_failed", error);
    return { payload: null, configurationError: true };
  }
}

function configurationUnavailable(locale: Locale = "de") {
  const copy = confirmationCopy[locale];
  return htmlResponse(page({
    locale,
    title: copy.unavailableTitle,
    body: copy.unavailableBody
  }), 503);
}

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token") || "";
  const { payload, configurationError } = getPayload(token);

  if (configurationError) {
    return configurationUnavailable();
  }

  if (!payload) {
    return htmlResponse(page({
      title: "Bestätigungslink ungültig",
      body: "Der Link ist ungültig oder abgelaufen."
    }), 400);
  }

  const copy = confirmationCopy[payload.locale];
  return htmlResponse(page({
    locale: payload.locale,
    title: copy.confirmTitle,
    body: copy.confirmBody,
    form: {
      token,
      label: copy.confirmButton
    }
  }));
}

export async function POST(request: NextRequest) {
  let token = "";
  try {
    const formData = await request.formData();
    token = typeof formData.get("token") === "string" ? String(formData.get("token")) : "";
  } catch {
    return htmlResponse(page({
      title: "Bestätigungslink ungültig",
      body: "Der Link ist ungültig oder abgelaufen."
    }), 400);
  }

  const { payload, configurationError } = getPayload(token);

  if (configurationError) {
    return configurationUnavailable();
  }

  if (!payload) {
    return htmlResponse(page({
      title: "Bestätigungslink ungültig",
      body: "Der Link ist ungültig oder abgelaufen."
    }), 400);
  }

  const copy = confirmationCopy[payload.locale];
  let claim: Awaited<ReturnType<typeof claimDoubleOptInToken>>;
  try {
    claim = await claimDoubleOptInToken(payload.tokenId);
  } catch (error) {
    console.error("novalure_double_opt_in_state_claim_failed", error);
    return configurationUnavailable(payload.locale);
  }

  if (claim.status === "missing") {
    return htmlResponse(page({
      locale: payload.locale,
      title: copy.invalidTitle,
      body: copy.invalidBody
    }), 400);
  }

  if (claim.status === "processing") {
    return htmlResponse(page({
      locale: payload.locale,
      title: copy.processingTitle,
      body: copy.processingBody
    }), 409);
  }

  if (claim.status === "used") {
    return htmlResponse(page({
      locale: payload.locale,
      title: copy.usedTitle,
      body: copy.usedBody
    }));
  }

  if (claim.status === "blocked") {
    return htmlResponse(page({
      locale: payload.locale,
      title: copy.blockedTitle,
      body: copy.blockedBody
    }));
  }

  const confirmedAt = new Date().toISOString();
  let result: Awaited<ReturnType<typeof persistMarketingConfirmation>>;
  try {
    result = await persistMarketingConfirmation({
      email: payload.email,
      playbook: payload.playbook,
      confirmedAt,
      privacyPolicyVersion: payload.privacyPolicyVersion,
      tokenFingerprint: getDoubleOptInTokenFingerprint(token)
    });
  } catch (error) {
    console.error("novalure_marketing_consent_persistence_failed", error);
    try {
      await releaseDoubleOptInToken(payload.tokenId, claim.claimId);
    } catch (releaseError) {
      console.error("novalure_double_opt_in_state_release_failed", releaseError);
    }
    return configurationUnavailable(payload.locale);
  }

  try {
    await completeDoubleOptInToken(
      payload.tokenId,
      claim.claimId,
      result.status === "suppressed" ? "blocked" : "used"
    );
  } catch (error) {
    console.error("novalure_double_opt_in_state_completion_failed", error);
    return configurationUnavailable(payload.locale);
  }

  if (result.status === "suppressed") {
    console.info("novalure_marketing_consent_preserved_opt_out", JSON.stringify({
      email: payload.email,
      locale: payload.locale,
      playbook: payload.playbook,
      confirmedAt,
      privacyPolicyVersion: payload.privacyPolicyVersion,
      systemOfRecord: "resend"
    }));

    return htmlResponse(page({
      locale: payload.locale,
      title: copy.blockedTitle,
      body: copy.blockedBody
    }));
  }

  if (result.status === "already_confirmed") {
    return htmlResponse(page({
      locale: payload.locale,
      title: copy.usedTitle,
      body: copy.usedBody
    }));
  }

  console.info("novalure_marketing_consent_confirmed", JSON.stringify({
    email: payload.email,
    locale: payload.locale,
    playbook: payload.playbook,
    confirmedAt,
    privacyPolicyVersion: payload.privacyPolicyVersion,
    systemOfRecord: "resend"
  }));

  const message = copy.success;

  return htmlResponse(page({ title: message, locale: payload.locale }));
}
