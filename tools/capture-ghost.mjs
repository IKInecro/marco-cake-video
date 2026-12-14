// Capture the site's CSS ghost as transparent PNGs in several palette colors.
import { writeFileSync, mkdirSync } from "node:fs";

const OUT = "public";
mkdirSync(OUT, { recursive: true });

const page = await (
  await fetch("http://127.0.0.1:9222/json/new?url=about:blank", { method: "PUT" })
).json();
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

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 900, height: 900, deviceScaleFactor: 4, mobile: false });
await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
await send("Page.navigate", { url: "http://localhost:8099/" });
for (let i = 0; i < 60; i++) {
  if (await evaluate("!!document.getElementById('ghost')")) break;
  await sleep(300);
}

console.log(
  await evaluate(`
  (() => {
    const g = document.getElementById('ghost');
    if (!g) return 'no-ghost';
    g.remove();
    document.body.textContent = '';
    document.documentElement.style.cssText = 'background:transparent;margin:0;';
    document.body.style.cssText = 'margin:0;background:transparent;overflow:hidden;height:900px;display:flex;align-items:center;justify-content:center;';
    g.className = '';
    g.style.cssText = 'position:relative;display:block;zoom:3;';
    document.documentElement.style.setProperty('--ghost', '#FF4D8D');
    document.body.appendChild(g);
    const r = g.getBoundingClientRect();
    return 'ghost ready ' + Math.round(r.width) + 'x' + Math.round(r.height);
  })()
`),
);

const shots = [
  { name: "ghost-pink", color: "#FF4D8D" },
  { name: "ghost-blue", color: "#0038FF" },
  { name: "ghost-yellow", color: "#FACC15" },
  { name: "ghost-green", color: "#22C55E" },
];
for (const s of shots) {
  await evaluate(`document.documentElement.style.setProperty('--ghost', '${s.color}'); 1`);
  await sleep(500);
  const r = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${OUT}/${s.name}.png`, Buffer.from(r.data, "base64"));
  console.log("saved", s.name);
}

ws.close();
