// Capture individual real UI elements (variant modal, cart drawer, menu grid) at 2x.
import { writeFileSync, mkdirSync } from "node:fs";

const OUT = "public/site";
mkdirSync(OUT, { recursive: true });

const page = await (await fetch("http://127.0.0.1:9222/json/new?url=about:blank", { method: "PUT" })).json();
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));

let id = 0;
const pending = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    const { res, rej } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
  }
};
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const i = ++id;
    pending.set(i, { res, rej });
    ws.send(JSON.stringify({ id: i, method, params }));
  });
const evaluate = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + " " + (r.exceptionDetails.exception?.description ?? ""));
  return r.result.value;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const crop = async (name, selector, scale = 2) => {
  const rect = await evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.x + window.scrollX, y: r.y + window.scrollY, w: r.width, h: r.height };
  })()`);
  if (!rect) return console.log("MISS", name, selector);
  const r = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: rect.x, y: rect.y, width: rect.w, height: rect.h, scale },
  });
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(r.data, "base64"));
  console.log("saved", name, Math.round(rect.w), Math.round(rect.h), "2x");
};

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1400, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: "http://localhost:8099/" });
for (let i = 0; i < 60; i++) {
  if (await evaluate("!!document.getElementById('menuGrid')")) break;
  await sleep(300);
}
await evaluate(`
  (() => {
    document.getElementById('loader')?.remove();
    document.body.classList.add('loaded');
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    document.getElementById('cartBar')?.classList.add('hidden');
    document.getElementById('menu')?.scrollIntoView({ block: 'start' });
    return 1;
  })()
`);
await sleep(900);
await crop("el-menu-grid", "#menuGrid");

await evaluate(`
  (() => {
    window.openVariant('brw-matcha');
    window.selectRasa('MATCHA');
    window.selectTopping('KEJU');
    const m = document.getElementById('variantModal');
    m.classList.remove('hidden'); m.classList.add('flex', 'visible');
    return 1;
  })()
`);
await sleep(900);
await crop("el-variant", "#variantBox");

await evaluate(`
  (() => {
    window.confirmVariant();
    document.getElementById('cartDrawer')?.classList.remove('closed');
    document.getElementById('drawerOverlay')?.classList.add('hidden');
    return 1;
  })()
`);
await sleep(900);
await crop("el-cart", "#cartDrawer");

// hero block from the real page (no modal open, scroll top)
await evaluate(`
  (() => {
    document.getElementById('cartDrawer')?.classList.add('closed');
    const m = document.getElementById('variantModal');
    m?.classList.add('hidden'); m?.classList.remove('flex', 'visible');
    window.scrollTo(0, 0);
    return 1;
  })()
`);
await sleep(900);
await crop("el-hero", "#home");

ws.close();
