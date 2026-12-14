// Full-viewport 2x captures used for croppable UI (cart drawer / menu).
import { writeFileSync } from "node:fs";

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
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + (r.exceptionDetails.exception?.description ?? ""));
  return r.result.value;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const shot = async (name) => {
  const r = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`public/site/${name}.png`, Buffer.from(r.data, "base64"));
  console.log("saved", name);
};

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 2, mobile: false });
await send("Page.navigate", { url: "http://localhost:8099/" });
for (let i = 0; i < 60; i++) {
  if (await evaluate("!!document.getElementById('menuGrid')")) break;
  await sleep(300);
}
console.log(await evaluate(`[typeof window.openVariant, typeof window.selectRasa, typeof window.selectTopping, typeof window.confirmVariant].join(',')`));
await evaluate(`
  (() => {
    document.getElementById('loader')?.remove();
    document.body.classList.add('loaded');
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    document.getElementById('cartBar')?.classList.add('hidden');
    window.openVariant('brw-matcha');
    window.selectRasa('MATCHA');
    window.selectTopping('KEJU');
    window.confirmVariant();
    document.getElementById('cartDrawer')?.classList.remove('closed');
    document.getElementById('drawerOverlay')?.classList.add('hidden');
    document.getElementById('menu')?.scrollIntoView({ block: 'start' });
    return 1;
  })()
`);
await sleep(1200);
await shot("cart2x");

await evaluate(`
  (() => {
    document.getElementById('cartDrawer')?.classList.add('closed');
    document.getElementById('menu')?.scrollIntoView({ block: 'start' });
    return 1;
  })()
`);
await sleep(900);
await shot("menu2x");
ws.close();
