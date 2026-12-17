import assert from "node:assert/strict";
import { withChrome } from "./browser-qa.mjs";

await withChrome(async ({ send, evaluate }) => {
  await send("Emulation.setDeviceMetricsOverride", { width: 320, height: 640, deviceScaleFactor: 1, mobile: true });
  await send("Page.navigate", { url: "http://127.0.0.1:18765/" });
  const wait = async (expression) => {
    for (let i = 0; i < 100; i++) {
      if (await evaluate(expression)) return;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    throw new Error("Help browser assertion timed out: " + expression);
  };
  const button = 'document.querySelector("button[aria-label=\\"Aide et contact\\"]")';
  await wait('document.readyState === "complete"');
  await wait(button + " !== null");
  // SSR markup may appear before React attaches event handlers. Wait for a real
  // click to change state, then close and exercise the keyboard independently.
  await wait(`(() => { const b = ${button}; if (b.getAttribute("aria-expanded") === "true") return true; b.click(); return false; })()`);
  await evaluate(button + ".click()");
  await wait(button + '.getAttribute("aria-expanded") === "false"');
  await evaluate(button + ".focus()");
  const key = async (key, code, vk) => {
    for (const type of ["keyDown", "keyUp"]) await send("Input.dispatchKeyEvent", { type, key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, ...(type === "keyDown" && key === "Enter" ? { text: "\r", unmodifiedText: "\r" } : {}) });
  };
  await key("Enter", "Enter", 13);
  await wait(button + '.getAttribute("aria-expanded") === "true"');
  assert.ok(await evaluate(`(() => { const b = ${button}; const p = document.getElementById(b.getAttribute("aria-controls")); const r = p.getBoundingClientRect(); return !p.hidden && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; })()`));
  assert.ok(await evaluate(`(() => { const b = ${button}; const p = document.getElementById(b.getAttribute("aria-controls")); const hrefs = [...p.querySelectorAll("a")].map(a => new URL(a.href).pathname); return hrefs.includes("/participate") && hrefs.includes("/contact") && hrefs.includes("/journal") && hrefs.includes("/transparency"); })()`));
  await key("Tab", "Tab", 9);
  await wait(`document.getElementById((${button}).getAttribute("aria-controls")).contains(document.activeElement)`);
  await key("Escape", "Escape", 27);
  await wait(button + '.getAttribute("aria-expanded") === "false"');
  assert.ok(await evaluate("document.activeElement === " + button));
  console.log("Help mobile keyboard QA PASS; no submissions");
});
