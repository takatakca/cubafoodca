import assert from "node:assert/strict";
import { withChrome } from "./browser-qa.mjs";

await withChrome(async ({ send, evaluate }) => {
  const base = "http://127.0.0.1:18765";
  const wait = async (expression, label = expression) => {
    for (let i = 0; i < 100; i++) {
      if (await evaluate(expression)) return;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    throw new Error("Privacy browser assertion timed out: " + label);
  };
  const navigate = async (path) => {
    await send("Page.navigate", { url: base + path });
    await wait(`location.pathname === ${JSON.stringify(path)} && document.readyState === "complete"`, path);
    await wait('document.body?.textContent.includes("CUBAFOOD")', "CUBAFOOD content");
  };
  const chooseLanguage = async (currentLabel, option, lang) => {
    await wait(`[...document.querySelectorAll("button")].some(b => b.getAttribute("aria-label") === ${JSON.stringify(currentLabel)})`, "language button");
    assert.ok(await evaluate(`(() => { const b = [...document.querySelectorAll("button")].find(b => b.getAttribute("aria-label") === ${JSON.stringify(currentLabel)}); b?.click(); return Boolean(b); })()`));
    await wait(`[...document.querySelectorAll("button")].some(b => b.textContent.trim().includes(${JSON.stringify(option)}))`, option);
    assert.ok(await evaluate(`(() => { const b = [...document.querySelectorAll("button")].find(b => b.textContent.trim().includes(${JSON.stringify(option)})); b?.click(); return Boolean(b); })()`));
    await wait(`document.documentElement.lang === ${JSON.stringify(lang)}`, lang);
  };

  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await navigate("/cuba");
  const trigger = 'document.querySelector(\'header button[aria-haspopup="dialog"][aria-expanded][aria-label="Menu"]\')';
  const panel = 'document.querySelector(\'[role="dialog"] nav\')';
  await wait(trigger + " !== null", "mobile menu trigger");
  await wait(`(() => { if (${panel}) return true; (${trigger}).click(); return false; })()`, "hydrate and open menu");
  await wait(`(${panel}).closest('[role="dialog"]').contains(document.activeElement)`, "focus inside menu");
  assert.ok(await evaluate(`!!(${panel}).querySelector('a[href="/participate"]')`));
  assert.ok(await evaluate(`!document.querySelector('button[aria-label="Connexion"]')`));
  for (const type of ["keyDown", "keyUp"]) {
    await send("Input.dispatchKeyEvent", { type, key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  }
  await wait(`!(${panel}) && document.activeElement === (${trigger})`, "Escape restores focus");
  await evaluate(trigger + ".click()");
  await wait(`document.querySelector('[role="dialog"] a[href="/cuba"]') !== null`, "current page link");
  await evaluate(`document.querySelector('[role="dialog"] a[href="/cuba"]').click()`);
  await wait(`!(${panel}) && !document.body.hasAttribute("data-scroll-locked")`, "current page closes menu");
  const checkCuba = async (title, skip) => {
    await wait(`document.querySelector("h1")?.textContent.includes(${JSON.stringify(title)})`, title);
    assert.equal(await evaluate(`document.querySelector('a[href="#main"]').textContent.trim()`), skip);
    assert.ok(await evaluate(`!document.querySelector('header button:is([aria-label="Connexion"],[aria-label="Conexión"],[aria-label="Sign in"])')`));
  };
  await checkCuba("Aidez Cuba", "Aller au contenu");
  await chooseLanguage("Langue", "Español", "es");
  await checkCuba("Cuba necesita", "Saltar al contenido");
  await chooseLanguage("Idioma", "English", "en");
  await checkCuba("Help grow", "Skip to content");
  await chooseLanguage("Language", "Français", "fr");
  console.log("Cuba navigation PASS: localized titles, skip link, active route, Escape, focus, no inactive auth");
  await navigate("/farmers");

  const consentSelector = 'input[name="cubafood-purpose-consent"][type="checkbox"][required]';
  await wait(`document.querySelector(${JSON.stringify(consentSelector)}) !== null`, "required consent field");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(consentSelector)}).checked`), false);
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(consentSelector)}).checkValidity()`), false);
  assert.ok(await evaluate('document.body.textContent.includes("Utiliser les renseignements de ce formulaire")'));

  const farmersName = `document.querySelector('input[autocomplete="name"][required]')`;
  await wait(farmersName + " !== null", "farmer name input");
  await evaluate(farmersName + ".focus()");
  await send("Input.insertText", { text: "Essai Canada" });
  const checkbox = `document.querySelector(${JSON.stringify(consentSelector)})`;
  const agree = async () => {
    await evaluate(checkbox + ".click()");
    assert.ok(await evaluate(checkbox + ".checked && " + checkbox + ".checkValidity()"));
  };
  const requireNewConsent = async () => {
    assert.equal(await evaluate(checkbox + ".checked"), false);
    assert.equal(await evaluate(checkbox + ".checkValidity()"), false);
    assert.equal(await evaluate(farmersName + ".value"), "Essai Canada");
  };
  await agree();
  await chooseLanguage("Langue", "Español", "es");
  assert.ok(await evaluate('document.body.textContent.includes("Usar la información de este formulario")'));
  await requireNewConsent();
  await agree();
  await chooseLanguage("Idioma", "English", "en");
  assert.ok(await evaluate('document.body.textContent.includes("Use the information in this form")'));
  await requireNewConsent();
  console.log("PASS changing language requires renewed consent and preserves answers. No submission.");

  await navigate("/canada");
  await wait(`document.querySelector(${JSON.stringify(consentSelector)}) !== null`, "partner consent field");
  await wait('document.body.textContent.includes("Use the information in this form")', "partner form hydrated in English");
  assert.ok(!await evaluate('document.body.textContent.includes("Subscribe me to project updates sent by email.")'));

  // Exercise the native buttons while leaving the partner form unsubmitted.
  const chips = 'document.querySelectorAll("#contribute form fieldset button[aria-pressed]")';
  assert.ok(await evaluate(`(() => {
    const buttons = ${chips};
    if (buttons.length < 2) return false;
    const group = buttons[0].closest("fieldset");
    return group.querySelector(":scope > legend")?.textContent.trim() === "How could you contribute?"
      && [...buttons].every(b => group.contains(b) && !b.closest("label") && b.type === "button"
        && b.textContent.trim() && b.getAttribute("aria-pressed") === "false");
  })()`), "individually named partner options in a labelled group");
  const press = async (key, code, vk) => {
    for (const type of ["keyDown", "keyUp"]) {
      await send("Input.dispatchKeyEvent", { type, key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
    }
  };
  await evaluate(`${chips}[0].focus()`);
  await press(" ", "Space", 32);
  await wait(`${chips}[0].getAttribute("aria-pressed") === "true"`, "Space selects first contribution");
  await press("Tab", "Tab", 9);
  await wait(`document.activeElement === ${chips}[1]`, "Tab reaches second contribution");
  await press(" ", "Space", 32);
  await wait(`${chips}[1].getAttribute("aria-pressed") === "true"`, "Space selects second contribution");
  assert.ok(await evaluate(`${chips}[0].getAttribute("aria-pressed") === "true"`));
  await press(" ", "Space", 32);
  await wait(`${chips}[1].getAttribute("aria-pressed") === "false"`, "Space clears only second contribution");
  assert.ok(await evaluate(`${chips}[0].getAttribute("aria-pressed") === "true" && document.activeElement === ${chips}[1]`));
  console.log("Partner options PASS: named group, Tab, Space, independent selections and focus retained");

  await navigate("/transparency");
  assert.ok(await evaluate('document.body.textContent.includes("Expected outcomes")'));
  assert.ok(await evaluate('document.body.textContent.includes("Verified achieved outcomes")'));

  console.log("Privacy browser QA PASS: required purpose consent FR/ES/EN and expected-vs-achieved transparency; no submissions");
});
