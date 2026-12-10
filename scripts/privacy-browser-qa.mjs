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
  await navigate("/farmers");

  const consentSelector = 'input[name="cubafood-purpose-consent"][type="checkbox"][required]';
  await wait(`document.querySelector(${JSON.stringify(consentSelector)}) !== null`, "required consent field");
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(consentSelector)}).checked`), false);
  assert.equal(await evaluate(`document.querySelector(${JSON.stringify(consentSelector)}).checkValidity()`), false);
  assert.ok(await evaluate('document.body.textContent.includes("Utiliser les renseignements de ce formulaire")'));

  assert.ok(await evaluate(`(() => { const i = document.querySelector(${JSON.stringify(consentSelector)}); i.click(); return i.checked && i.checkValidity(); })()`));
  await chooseLanguage("Langue", "Español", "es");
  assert.ok(await evaluate('document.body.textContent.includes("Usar la información de este formulario")'));
  await chooseLanguage("Idioma", "English", "en");
  assert.ok(await evaluate('document.body.textContent.includes("Use the information in this form")'));

  await navigate("/canada");
  await wait(`document.querySelector(${JSON.stringify(consentSelector)}) !== null`, "partner consent field");
  assert.ok(await evaluate('document.body.textContent.includes("Use the information in this form")'));
  assert.ok(!await evaluate('document.body.textContent.includes("Subscribe me to project updates sent by email.")'));

  await navigate("/transparency");
  assert.ok(await evaluate('document.body.textContent.includes("Expected outcomes")'));
  assert.ok(await evaluate('document.body.textContent.includes("Verified achieved outcomes")'));

  console.log("Privacy browser QA PASS: required purpose consent FR/ES/EN and expected-vs-achieved transparency; no submissions");
});
