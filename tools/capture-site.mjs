// Capture real Marco Cake site states via Chrome DevTools Protocol.
// Usage: node tools/capture-site.mjs http://localhost:8099
import { writeFileSync, mkdirSync } from "node:fs";

const BASE = process.argv[2] ?? "http://localhost:8099";
const OUT = "public/site";
mkdirSync(OUT, { recursive: true });

const list = await (await fetch("http://127.0.0.1:9222/json/list")).json();
const page = list.find((t) => t.type === "page");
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

const evaluate = async (expression, awaitPromise = false) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + " " + JSON.stringify(r.exceptionDetails.exception?.description ?? ""));
  return r.result.value;
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const shot = async (name, opts = {}) => {
  const { fullPage = false } = opts;
  const height = fullPage
    ? await evaluate("document.documentElement.scrollHeight")
    : await evaluate("window.innerHeight");
  const r = await send(
    "Page.captureScreenshot",
    fullPage
      ? {
          format: "png",
          captureBeyondViewport: true,
          clip: { x: 0, y: 0, width: 1440, height, scale: 1 },
        }
      : { format: "png" },
  );
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(r.data, "base64"));
  console.log("saved", name, 1440, height);
};

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 1440,
  height: 1000,
  deviceScaleFactor: 1,
  mobile: false,
});
await send("Page.navigate", { url: BASE + "/" });
await sleep(1500);
await evaluate("document.fonts.ready.then(()=>1)", true);

// the site shows a 3s loader + drag hint; force the loaded state for stable captures
await evaluate(`
  (() => {
    document.getElementById('loader')?.classList.add('hide');
    document.body.classList.add('loaded');
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    const g = document.getElementById('ghost');
    if (g) { g.style.left = '10%'; g.style.top = '20%'; document.getElementById('home')?.appendChild(g); }
    window.scrollTo(0, 0);
    return 1;
  })()
`);
await sleep(1200);

// hero (viewport) + full page
await shot("home-hero");
await shot("home-full", { fullPage: true });

// menu section
await evaluate(`document.getElementById('menu')?.scrollIntoView({block:'start'}); 1`);
await sleep(600);
await shot("menu");

// variant modal: click the first menu card
const clicked = await evaluate(`
  (() => {
    const grid = document.getElementById('menuGrid');
    const card = grid?.querySelector('.menu-card-btn');
    if (!card) return 'no-card';
    card.click();
    return 'clicked:' + (card.className || card.tagName);
  })()
`);
console.log(clicked);
await sleep(900);
console.log(
  await evaluate(`
  (() => {
    window.openVariant('brw-matcha');
    window.selectRasa('MATCHA');
    window.selectTopping('KEJU');
    const m = document.getElementById('variantModal');
    m.classList.remove('hidden');
    m.classList.add('flex', 'visible');
    return [...document.querySelectorAll('#variantBox button')].map(b => b.textContent.trim()).join('|');
  })()
`),
);
await sleep(900);
await shot("variant");

const add = await evaluate(`(() => { window.confirmVariant(); return 'added'; })()`);
console.log(add);
await sleep(1200);

// close modal, scroll a bit so the cart bar shows, then open cart drawer
await evaluate(`document.getElementById('cartDrawer')?.classList.remove('closed'); document.getElementById('drawerOverlay')?.classList.remove('hidden'); 1`);
await sleep(700);
await shot("cart");

// checkout modal
await evaluate(`
  (() => {
    document.getElementById('cartDrawer')?.classList.add('closed');
    document.getElementById('drawerOverlay')?.classList.add('hidden');
    const m = document.getElementById('checkoutModal');
    if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
    return 1;
  })()
`);
await sleep(700);
await shot("checkout");

// success modal
await evaluate(`
  (() => {
    document.getElementById('checkoutModal')?.classList.add('hidden');
    const m = document.getElementById('successModal');
    if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
    return 1;
  })()
`);
await sleep(700);
await shot("success");

// ---- mobile pass (390x844 @3x) ----
await send("Emulation.setDeviceMetricsOverride", {
  width: 390,
  height: 844,
  deviceScaleFactor: 3,
  mobile: true,
});
await send("Page.navigate", { url: BASE + "/" });
await sleep(1600);
await evaluate("document.fonts.ready.then(()=>1)", true);
await evaluate(`
  (() => {
    document.getElementById('loader')?.classList.add('hide');
    document.body.classList.add('loaded');
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    const g = document.getElementById('ghost');
    if (g) { g.style.left = '8%'; g.style.top = '16%'; document.getElementById('home')?.appendChild(g); }
    document.getElementById('cartBar')?.classList.add('hidden');
    window.scrollTo(0, 0);
    return 1;
  })()
`);
await sleep(900);
await shot("m-home");

await evaluate(`document.getElementById('menu')?.scrollIntoView({block:'start'}); 1`);
await sleep(700);
await shot("m-menu");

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
await sleep(800);
await shot("m-variant");

await evaluate(`
  (() => {
    window.confirmVariant();
    document.getElementById('cartBar')?.classList.add('hidden');
    document.getElementById('cartDrawer')?.classList.remove('closed');
    document.getElementById('drawerOverlay')?.classList.remove('hidden');
    return 1;
  })()
`);
await sleep(800);
await shot("m-cart");

await evaluate(`
  (() => {
    document.getElementById('cartDrawer')?.classList.add('closed');
    document.getElementById('drawerOverlay')?.classList.add('hidden');
    const m = document.getElementById('checkoutModal');
    m.classList.remove('hidden'); m.classList.add('flex');
    return 1;
  })()
`);
await sleep(700);
await shot("m-checkout");

ws.close();
