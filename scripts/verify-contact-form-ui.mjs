import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

// Use the same isolated Playwright installation as verify-playbook-form-ui.mjs.
const requireQa = createRequire(path.resolve(process.env.PLAYBOOK_QA_ROOT || ".playbook-qa", "package.json"));
const { chromium } = requireQa("playwright");
const base = new URL(process.env.CONTACT_UI_BASE_URL || "http://127.0.0.1:3000");
assert(["127.0.0.1", "localhost"].includes(base.hostname) && base.protocol === "http:", "Only use a local test server");
const aiEnabled = process.env.CONTACT_UI_EXPECT_AI === "true";
const out = path.resolve(".codex-temp", "contact-ui-report", aiEnabled ? "enabled" : "disabled");
await fs.mkdir(out, { recursive: true });

const locales = {
  en: { path: "/en/contact", developer: "Property developer", aiButton: /AI callback/, email: /by email/, human: /call from our team/, ai: /single call from our AI assistant/ },
  de: { path: "/de/kontakt", developer: "Bauträger", aiButton: /KI-Rückruf/, email: /per E-Mail/, human: /Rückruf von unserem Team/, ai: /einmaligen Rückruf von unserem KI-Assistenten/ },
  es: { path: "/es/analisis-del-proyecto", developer: "Promotor inmobiliario", aiButton: /llamada de la IA/, email: /por correo electrónico/, human: /llamada de nuestro equipo/, ai: /única llamada de nuestro asistente de IA/ }
};

async function checkForm(browser, locale, width, method) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
  const requests = [];
  const errors = [];
  try {
    await context.addInitScript(() => localStorage.setItem("novalure-cookie-consent", JSON.stringify({
      necessary: true, analytics: false, marketing: false, external: false, savedAt: new Date().toISOString()
    })));
    await context.route("**/*", async (route) => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.origin !== base.origin) return route.abort();
      if (request.method() === "POST" && url.pathname === "/api/contact") {
        requests.push(request.postDataJSON());
        if (requests.length < 3) return route.fulfill({ status: 503, json: { ok: false } });
        return route.fulfill({ json: { ok: true, contactMethod: method } });
      }
      if (!["GET", "HEAD"].includes(request.method())) return route.abort();
      // The form is self-contained and can also be tested in sparse worktrees without public media.
      if (["image", "media"].includes(request.resourceType())) return route.fulfill({ status: 204 });
      return route.continue();
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => errors.push(error.message));
    page.setDefaultTimeout(10_000);
    const config = locales[locale];
    const directEntry = width === 768;
    const suffix = directEntry ? "#formular" : "?anliegen=neubau#formular";
    const response = await page.goto(new URL(config.path + suffix, base).href, { waitUntil: "domcontentloaded", timeout: 60_000 });
    assert(response?.ok(), config.path + " returned status " + response?.status());
    const panel = page.locator("#formular");
    const form = panel.locator("form");
    const submit = form.locator('button[type="submit"]');
    const phone = form.locator('[name="phone"]');
    const role = (value) => form.locator('input[name="role"][value="' + value + '"]');
    const choice = (value) => form.locator('input[name="contactMethod"][value="' + value + '"]');
    const consent = form.locator('[name="aiCallbackConsent"]');
    const time = form.locator('[name="callbackWindow"]');
    if (directEntry) {
      await page.waitForLoadState("networkidle");
      await form.locator('[name="services"][value="unsure"]').check();
    } else await form.locator('[name="services"][value="full_journey"]:checked').waitFor();
    await submit.click();
    await phone.waitFor({ state: "visible" });
    assert(await phone.evaluate((input) => input.required && input.type === "tel" && input.labels.length === 1));
    const privacy = form.locator('a[href$="#callback"]');
    assert.equal(await privacy.getAttribute("target"), "_blank");
    if (width === 375) {
      const [notice] = await Promise.all([context.waitForEvent("page"), privacy.click()]);
      await notice.locator("article#callback").waitFor();
      const callbackNotice = await notice.locator("article#callback").innerText();
      assert.equal(callbackNotice.includes("Vapi"), aiEnabled);
      assert.doesNotMatch(callbackNotice, /\bCRM\b/i);
      assert.equal(new URL(notice.url()).hash, "#callback");
      await notice.close();
    }
    assert(await form.getByRole("radio", { name: config.developer, exact: true }).isChecked(), "Default to developer on every entry path");
    assert(await choice("email").isChecked());
    assert(await choice("human").isVisible());
    assert.equal(await consent.count(), 0);
    assert.equal(await time.count(), 0);
    await form.locator('[name="name"]').fill("Contact QA");
    await form.locator('[name="email"]').fill("contact-ui@example.invalid");
    await submit.click();
    assert(await phone.evaluate((input) => input.validity.valueMissing));
    await phone.fill("+1");
    await submit.click();
    await form.getByRole("alert").waitFor();
    assert(await phone.evaluate((input) => document.activeElement === input && input.getAttribute("aria-invalid") === "true"));
    assert.equal(requests.length, 0);
    await phone.fill("+353 1 555 0123");
    assert.equal(await phone.getAttribute("aria-invalid"), null);

    const displayedMethods = await form.locator('input[name="contactMethod"]').evaluateAll(
      (inputs) => inputs.map((input) => input.value)
    );
    assert.deepEqual(displayedMethods, aiEnabled ? ["ai", "email", "human"] : ["email", "human"]);
    if (aiEnabled) {
      assert(await choice("ai").isVisible());
      assert(!await choice("ai").isChecked());
      await choice("ai").check();
      assert.match(await submit.innerText(), config.aiButton);
      assert(await consent.evaluate((input) => input.required && !input.checked));
      const consentText = await consent.evaluate((input) => input.labels[0].textContent);
      assert.match(consentText, /NovaLure/);
      assert.match(consentText, /einmal|once|una sola vez/i);
      assert.doesNotMatch(consentText, /Vapi|CRM|USA|EE\. UU\.|United States/i);
      await submit.click();
      assert.equal(requests.length, 0, "AI callback must require explicit consent");
      await consent.check();
      await phone.fill("+44 20 7946 0123");
      assert(!await consent.isChecked(), "A changed number needs fresh consent");
      await consent.check();
      await submit.click();
      await form.getByRole("alert").waitFor();
      assert.match(await form.getByRole("alert").innerText(), /\b(EU|UE)\b/);
      assert.equal(requests.length, 0, "AI callbacks must be limited to EU numbers");
      await choice("human").check();
      assert.equal(await consent.count(), 0);
      assert.equal(await form.getByRole("alert").count(), 0);
      await phone.fill("+353 1 555 0123");
      await choice("ai").check();
      assert(!await consent.isChecked());
      await consent.check();
      await time.selectOption("afternoon");
    }
    for (const other of ["agent", "other", ""]) {
      await role(other).check();
      assert.equal(await choice("ai").count(), aiEnabled ? 1 : 0);
      if (aiEnabled) {
        assert(await choice("ai").isChecked());
        assert(!await consent.isChecked());
        assert.equal(await time.inputValue(), "afternoon");
      }
      await choice("human").check();
      assert.equal(await time.inputValue(), "next");
      assert.equal(await consent.count(), 0);
      if (aiEnabled) {
        await choice("ai").check();
        assert(!await consent.isChecked());
        await consent.check();
        await time.selectOption("afternoon");
      }
    }
    await choice("email").check();
    assert.equal(await time.count(), 0);
    assert.equal(await consent.count(), 0);
    const selectedRole = method === "ai" ? "developer" : method === "human" ? "agent" : "other";
    await role(selectedRole).check();
    assert(await choice("email").isChecked());
    const window = method === "ai" ? "afternoon" : method === "human" ? "morning" : "next";
    if (method !== "email") {
      await choice(method).check();
      await time.selectOption(window);
      assert.match(await form.locator("#callback-hours").innerText(), /08.*18.*Dubl[ií]n/);
    }
    if (method === "ai") {
      assert(!await consent.isChecked());
      await consent.focus();
      await consent.press("Space");
      assert(await consent.isChecked());
    }
    await page.evaluate(() => document.fonts.ready);
    assert(await form.evaluate((node) => node.scrollWidth <= node.clientWidth + 1 && node.getBoundingClientRect().right <= innerWidth + 1));
    const height = await form.evaluate((node) => node.offsetHeight);
    await page.setViewportSize({ width, height: height + 240 });
    await form.evaluate((node) => node.scrollIntoView({ block: "center", behavior: "instant" }));
    await form.screenshot({ path: path.join(out, locale + "-" + width + "-" + method + ".png"), animations: "disabled" });
    await page.setViewportSize({ width, height: 900 });

    await submit.click();
    await form.getByRole("alert").waitFor();
    assert.equal(requests.length, 1);
    const payload = requests[0];
    assert.equal(payload.language, locale);
    assert.equal(payload.role, selectedRole);
    assert.equal(payload.phone, "+35315550123");
    assert.equal(payload.contactMethod, method);
    assert.equal(payload.callbackWindow, window);
    assert.equal(payload.aiCallbackConsent, method === "ai");
    assert(payload.submissionId);
    await Promise.all([page.waitForResponse((response) => new URL(response.url()).pathname === "/api/contact"), submit.click()]);
    await form.getByRole("alert").waitFor();
    assert.deepEqual(requests, [payload, payload], "An unchanged retry must reuse the submission ID");
    await form.locator('[name="name"]').fill("Updated Contact QA");
    await submit.click();
    const confirmation = panel.getByRole("status");
    await confirmation.waitFor();
    assert.match(await confirmation.innerText(), config[method]);
    assert.equal(requests.length, 3);
    assert(requests[2].submissionId && requests[2].submissionId !== payload.submissionId, "Edits must create a new submission ID");
    assert.deepEqual(requests[2], { ...payload, name: "Updated Contact QA", submissionId: requests[2].submissionId });
    assert.deepEqual(errors, []);
    console.log("Passed", { locale, width, method, aiEnabled, intercepted: requests.length });
  } finally {
    await context.close();
  }
}

const browser = await chromium.launch();
try {
  const methods = aiEnabled ? ["email", "human", "ai"] : ["email", "human"];
  for (const [index, locale] of Object.keys(locales).entries()) {
    for (const [size, width] of [375, 768, 1440].entries()) {
      await checkForm(browser, locale, width, methods[(size + index) % methods.length]);
    }
  }
} finally {
  await browser.close();
}
