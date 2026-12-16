import assert from "node:assert/strict";
import { withChrome } from "./browser-qa.mjs";

const targetUrl = process.argv[2];
assert.ok(targetUrl, "Usage: node scripts/browser-playback-qa.mjs <local-fixture-url>");
const target = new URL(targetUrl);
assert.equal(target.protocol, "http:", "Playback QA must use the local HTTP fixture");
assert.equal(target.hostname, "127.0.0.1", "Playback QA must not access a public host");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const button = 'document.querySelector("header button[aria-pressed]")';
const buttonSelector = "header button[aria-pressed]";

async function until(evaluate, expression, label, limitMs = 12000) {
  const started = Date.now();
  let last;
  while (Date.now() - started < limitMs) {
    try {
      if (await evaluate(expression)) return;
    } catch (error) {
      last = error;
    }
    await sleep(100);
  }
  throw new Error(`Browser timeout: ${label}${last ? ` (${last.message})` : ""}`);
}

async function clickSelector(evaluate, selector, label) {
  const clicked = await evaluate(`(() => {
    const element = document.querySelector(${JSON.stringify(selector)});
    if (!element) return false;
    element.click();
    return true;
  })()`);
  assert.ok(clicked, `Browser action unavailable: ${label}`);
}

async function focusSelector(send, evaluate, selector, label) {
  const { root } = await send("DOM.getDocument", { depth: 0 });
  const { nodeId } = await send("DOM.querySelector", { nodeId: root.nodeId, selector });
  assert.ok(nodeId, `Browser focus target unavailable: ${label}`);
  await send("DOM.focus", { nodeId });
  await until(
    evaluate,
    `document.activeElement === document.querySelector(${JSON.stringify(selector)})`,
    `focus ${label}`,
  );
}

async function pressKey(send, key, code, virtualKey) {
  const event = {
    modifiers: 0,
    windowsVirtualKeyCode: virtualKey,
    nativeVirtualKeyCode: virtualKey,
    code,
    key,
    autoRepeat: false,
    location: 0,
    isKeypad: false,
  };
  const text = key === "Enter" ? "\r" : key === " " ? " " : "";
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    ...event,
    text,
    unmodifiedText: text,
  });
  await send("Input.dispatchKeyEvent", { type: "keyUp", ...event });
}

async function chooseLanguage(evaluate, lang, expectedPlayLabel) {
  await clickSelector(evaluate, `[data-lang="${lang}"]`, `set language ${lang}`);
  await until(
    evaluate,
    `${button}?.textContent.trim() === ${JSON.stringify(expectedPlayLabel)}`,
    `${lang} accessible play label`,
  );
}

await withChrome(async ({ send, evaluate }) => {
  const navigation = await send("Page.navigate", { url: targetUrl });
  assert.ok(!navigation.errorText, `Cannot open playback fixture: ${navigation.errorText}`);
  await send("Page.bringToFront");
  await send("Emulation.setFocusEmulationEnabled", { enabled: true });
  await until(
    evaluate,
    'document.readyState === "complete" && document.hasFocus() && document.querySelector("#fixture-ready")?.textContent.includes("READY") && window.__cubafoodVideo instanceof HTMLVideoElement',
    "focused fixture and patched video element",
  );
  assert.equal(await evaluate(`${button}?.type`), "button");
  assert.equal(await evaluate(`${button}?.getAttribute("aria-pressed")`), "false");
  assert.equal(await evaluate(`${button}?.getAttribute("aria-busy")`), "false");
  assert.equal(await evaluate(`${button}?.disabled`), false);
  assert.equal(await evaluate('document.querySelector("header video")?.getAttribute("preload")'), "none");
  assert.equal(await evaluate('document.querySelector("header video")?.hasAttribute("autoplay")'), false);
  assert.equal(await evaluate('document.querySelector("header video")?.paused'), true);

  await chooseLanguage(evaluate, "en", "Play background video");
  await evaluate(`(() => {
    window.__cubafoodPlaybackMode = "pending";
    window.__cubafoodInputEvents = [];
    for (const type of ["keydown", "keypress", "keyup", "click"]) {
      document.addEventListener(type, (event) => {
        if (event.target === document.querySelector("header button[aria-pressed]")) {
          window.__cubafoodInputEvents.push({
            type,
            key: event.key ?? null,
            code: event.code ?? null,
            isTrusted: event.isTrusted,
          });
        }
      }, { capture: true });
    }
    return true;
  })()`);
  await focusSelector(send, evaluate, buttonSelector, "editorial hero play button");
  await pressKey(send, "Enter", "Enter", 13);
  try {
    await until(
      evaluate,
      `${button}?.getAttribute("aria-busy") === "true" && ${button}?.getAttribute("aria-disabled") === "true" && !${button}?.disabled`,
      "pending accessible state",
    );
  } catch (error) {
    const state = await evaluate(`JSON.stringify({
      hasFocus: document.hasFocus(),
      activeTag: document.activeElement?.tagName ?? null,
      activeText: document.activeElement?.textContent?.trim() ?? null,
      ariaBusy: ${button}?.getAttribute("aria-busy") ?? null,
      disabled: ${button}?.disabled ?? null,
      playCalls: window.__cubafoodPlayCalls,
      events: window.__cubafoodInputEvents,
    })`);
    throw new Error(`${error.message}; keyboard state: ${state}`);
  }
  assert.equal(await evaluate(`${button}?.textContent.trim()`), "Starting background video");
  assert.equal(await evaluate(`document.activeElement === ${button}`), true);
  const pendingCalls = await evaluate("window.__cubafoodPlayCalls");
  await pressKey(send, "Enter", "Enter", 13);
  await clickSelector(evaluate, buttonSelector, "ignore duplicate start");
  assert.equal(await evaluate("window.__cubafoodPlayCalls"), pendingCalls);
  assert.equal(await evaluate(`document.activeElement === ${button}`), true);
  await evaluate("window.__cubafoodResolvePlayback?.(); true");
  await until(
    evaluate,
    `${button}?.getAttribute("aria-pressed") === "true" && ${button}?.getAttribute("aria-busy") === "false" && ${button}?.getAttribute("aria-disabled") === "false" && !${button}?.disabled`,
    "manual play started",
  );
  assert.equal(await evaluate(`${button}?.textContent.trim()`), "Pause background video");
  assert.equal(await evaluate('document.querySelector("header video")?.paused'), false);

  await pressKey(send, " ", "Space", 32);
  await until(
    evaluate,
    `${button}?.getAttribute("aria-pressed") === "false" && ${button}?.getAttribute("aria-busy") === "false"`,
    "keyboard pause",
  );
  assert.equal(await evaluate(`${button}?.textContent.trim()`), "Play background video");
  assert.equal(await evaluate('document.querySelector("header video")?.paused'), true);

  const cases = [
    {
      lang: "fr",
      play: "Lire la vidéo d’arrière-plan",
      failure: "La lecture n'a pas démarré. Vérifiez les réglages multimédias du navigateur et réessayez.",
    },
    {
      lang: "es",
      play: "Reproducir video de fondo",
      failure: "La reproducción no comenzó. Comprueba la configuración multimedia del navegador e inténtalo de nuevo.",
    },
    {
      lang: "en",
      play: "Play background video",
      failure: "Playback did not start. Check the browser's media settings and try again.",
    },
  ];

  for (const testCase of cases) {
    await chooseLanguage(evaluate, testCase.lang, testCase.play);
    await evaluate('window.__cubafoodPlaybackMode = "reject"; true');
    const calls = await evaluate("window.__cubafoodPlayCalls");
    await clickSelector(evaluate, buttonSelector, "retryable manual play");
    await until(
      evaluate,
      `window.__cubafoodPlayCalls > ${calls} && document.querySelector("header [role=\\"status\\"]")?.textContent.trim() === ${JSON.stringify(testCase.failure)}`,
      `${testCase.lang} playback failure message`,
    );
    assert.equal(await evaluate('document.querySelector("header [role=\\"status\\"]")?.getAttribute("aria-live")'), "polite");
    assert.equal(await evaluate(`${button}?.getAttribute("aria-pressed")`), "false");
    assert.equal(await evaluate(`${button}?.getAttribute("aria-busy")`), "false");
    assert.equal(await evaluate(`${button}?.disabled`), false);
    assert.equal(await evaluate(`${button}?.textContent.trim()`), testCase.play);
  }

  await evaluate('window.__cubafoodPlaybackMode = "resolve"; document.querySelector("header button[aria-pressed]")?.click(); true');
  await until(
    evaluate,
    `${button}?.getAttribute("aria-pressed") === "true" && !document.querySelector("header [role=\\"status\\"]")`,
    "retry succeeds after rejection",
  );
  assert.equal(await evaluate(`${button}?.textContent.trim()`), "Pause background video");
  await clickSelector(evaluate, buttonSelector, "pause after retry");
  await until(evaluate, `${button}?.getAttribute("aria-pressed") === "false"`, "pause after retry");
  await sleep(50);
  assert.equal(await evaluate("window.__cubafoodUnhandledRejections"), 0, "play() rejection leaked as an unhandled promise");

  console.log(
    "CUBAFOOD EditorialHero browser playback PASS: manual start, no autoplay, pending aria-busy, Enter/Space, play/pause aria-pressed, EN/ES/FR failure messages, retry. Media play/pause API mocked; no source asset decode claimed.",
  );
});
