import { spawn } from "node:child_process";
import { once } from "node:events";
import path from "node:path";

const root = process.cwd();
const host = "127.0.0.1";
const port = 4311;
const origin = `http://${host}:${port}`;
const routes = {
  de: [
    "/de", "/de/bautraeger", "/de/makler", "/de/playbooks", "/de/kontakt",
    "/de/playbooks/danke", "/de/kontakt/danke", "/de/rechtliches/impressum", "/de/rechtliches/datenschutz",
    "/de/rechtliches/cookies"
  ],
  en: [
    "/en", "/en/developers", "/en/agents", "/en/playbooks", "/en/contact",
    "/en/playbooks/thank-you", "/en/contact/thank-you", "/en/legal/imprint", "/en/legal/privacy", "/en/legal/cookies",
    "/en/eula", "/en/vercel-integration-eula"
  ],
  es: [
    "/es", "/es/promotores", "/es/agencias-inmobiliarias", "/es/playbooks", "/es/analisis-del-proyecto",
    "/es/playbooks/gracias", "/es/analisis-del-proyecto/gracias", "/es/aviso-legal",
    "/es/privacidad", "/es/cookies"
  ]
};
const commercialRoutes = new Set([
  "/de/bautraeger", "/de/makler", "/de/playbooks", "/de/kontakt",
  "/en/developers", "/en/agents", "/en/playbooks", "/en/contact",
  "/es/promotores", "/es/agencias-inmobiliarias", "/es/playbooks", "/es/analisis-del-proyecto"
]);
const languageExpectations = {
  de: {
    staffLogin: "Mitarbeiter-Login",
    home: "Keine Kontaktlisten.",
    notice: "NovaLure betreibt den Lead- und Vertriebsprozess für Ihr Mandat.",
    homeSelection: "Drei Playbooks ansehen",
    playbookSelection: "Wo möchten Sie zuerst ansetzen?",
    homeInternational: "Internationale Käufer",
    playbookInternational: "Spezialausgabe"
  },
  en: {
    staffLogin: "Staff Login",
    home: "No lead lists.",
    notice: "NovaLure operates the lead and sales process for each mandate.",
    homeSelection: "Explore three playbooks",
    playbookSelection: "Where would you start?",
    homeInternational: "International Buyers",
    playbookInternational: "Specialist edition"
  },
  es: {
    staffLogin: "Acceso para el personal",
    home: "No listas de contactos.",
    notice: "NovaLure opera el proceso de captación y gestión comercial para cada encargo.",
    homeSelection: "Ver los tres playbooks",
    playbookSelection: "¿Por dónde quiere empezar?",
    homeInternational: "Compradores internacionales",
    playbookInternational: "Edición especializada"
  }
};
const forbidden = ["CRM-Login", "CRM login", "Acceso al CRM"];
const playbookFiles = [
  "novalure-project-demand-de.pdf", "novalure-owned-demand-de.pdf", "novalure-international-buyers-de.pdf",
  "novalure-project-demand-en.pdf", "novalure-owned-demand-en.pdf", "novalure-international-buyers-en.pdf",
  "novalure-project-demand-es.pdf", "novalure-owned-demand-es.pdf", "novalure-international-buyers-es.pdf"
];

const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");
const server = spawn(process.execPath, [nextBin, "start", "--hostname", host, "--port", String(port)], {
  cwd: root,
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1", NEXT_PUBLIC_SITE_URL: origin },
  stdio: ["ignore", "pipe", "pipe"]
});
let serverOutput = "";
server.stdout.on("data", (chunk) => { serverOutput += chunk.toString(); });
server.stderr.on("data", (chunk) => { serverOutput += chunk.toString(); });

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function waitForServer() {
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error(`Next.js server exited early with code ${server.exitCode}.\n${serverOutput}`);
    try {
      const response = await fetch(`${origin}/en`, { redirect: "manual" });
      if (response.status === 200) return;
    } catch {
      // Server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Timed out waiting for Next.js server.\n${serverOutput}`);
}

async function verifyRoute(locale, route) {
  const response = await fetch(`${origin}${route}`);
  assert(response.status === 200, `${route} returned ${response.status}`);
  const html = await response.text();
  const expected = languageExpectations[locale];
  // Staff-only CRM access belongs in the footer. Keep it out of public navigation
  // and marketing content, while preserving the secure external destination.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const footerLinks = [...markup.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/gi)]
    .map((match) => match[0]).filter((link) => link.includes('data-track="footer_staff_login"'));
  assert(footerLinks.length === 1, `${route} must contain exactly one footer_staff_login`);
  assert(footerLinks[0].includes('href="https://novalure-crm.app"'), `${route}: incorrect staff-login destination`);
  assert(footerLinks[0].includes(expected.staffLogin), `${route}: incorrect staff-login label`);
  assert(footerLinks[0].includes('rel="noreferrer"'), `${route}: missing external-link protection`);
  assert(!markup.includes('data-track="nav_crm_login"'), `${route} must not expose CRM login in desktop navigation`);
  assert(!markup.includes('data-track="mobile_crm_login"'), `${route} must not expose CRM login in mobile navigation`);
  const contentMarkup = markup.replace(/<header\b[^>]*>[\s\S]*?<\/header>/gi, "")
    .replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, "");
  for (const phrase of forbidden) {
    assert(!contentMarkup.includes(phrase), `${route} contains CRM access outside the approved navigation: ${phrase}`);
  }
  assert(!markup.includes("nav_system_example"), `${route} must not promote a public system example`);
  assert(!markup.includes("footer_system_example"), `${route} must not promote a public system example`);
  if (route === `/${locale}`) {
    assert(html.includes(expected.home), `${route} is missing the operated-service homepage explanation`);
    assert(markup.includes('id="buyer-handover-example"'), route + " is missing the illustrative buyer handover");
    assert(markup.includes('/videos/novalure-asme-hero.mp4'), route + " is missing the original hero video");
    assert(html.includes(expected.homeSelection), `${route} is missing the playbook pathway`);
    assert(html.includes(expected.homeInternational), `${route} is missing the international-buyer edition`);
  }
  if (commercialRoutes.has(route)) {
    assert(html.includes(expected.notice), `${route} is missing the operated-service clarification`);
  }
  if (route === `/${locale}/playbooks`) {
    assert(html.includes(expected.playbookSelection), `${route} is missing the playbook selector`);
    assert(html.includes(expected.playbookInternational), `${route} is missing the international-buyer edition`);
  }
}

async function verifyRootRedirect() {
  const response = await fetch(`${origin}/`, {
    redirect: "manual", headers: { "accept-language": "en-GB,en;q=0.9" }
  });
  assert(response.status >= 300 && response.status < 400, `/ returned ${response.status} instead of a redirect`);
  const location = response.headers.get("location") || "";
  assert(location.endsWith("/en"), `/ redirected to an unexpected location: ${location}`);
}

async function verifyPlaybooks() {
  for (const file of playbookFiles) {
    const response = await fetch(`${origin}/playbooks/${file}`);
    assert(response.status === 200, `${file} returned ${response.status}`);
    assert(response.headers.get("content-type")?.includes("application/pdf"), `${file} is not served as application/pdf`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    assert(bytes.length > 20_000, `${file} is unexpectedly small`);
    assert(new TextDecoder("ascii").decode(bytes.slice(0, 4)) === "%PDF", `${file} does not have a PDF signature`);
  }
}

async function stopServer() {
  if (server.exitCode !== null) return;
  server.kill("SIGTERM");
  await Promise.race([once(server, "exit"), new Promise((resolve) => setTimeout(resolve, 5_000))]);
  if (server.exitCode === null) server.kill("SIGKILL");
}

try {
  await waitForServer();
  await verifyRootRedirect();
  for (const [locale, localeRoutes] of Object.entries(routes)) {
    for (const route of localeRoutes) await verifyRoute(locale, route);
  }
  await verifyPlaybooks();
  console.log("Managed-service and playbook verification passed for 32 pages and 9 canonical playbook PDFs.");
} finally {
  await stopServer();
}
