import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

function makeEl(id = "") {
  const classes = new Set();
  const el = {
    id,
    innerHTML: "",
    textContent: "",
    value: "",
    disabled: false,
    style: { setProperty() {} },
    dataset: {},
    _iframe: null,
    _on: {},
    classList: {
      add: (...c) => c.forEach((x) => classes.add(x)),
      remove: (...c) => c.forEach((x) => classes.delete(x)),
      contains: (c) => classes.has(c),
      toggle: (c, force) => (force === undefined ? (classes.has(c) ? (classes.delete(c), false) : (classes.add(c), true)) : force ? (classes.add(c), true) : (classes.delete(c), false)),
    },
    addEventListener(type, fn) { (el._on[type] = el._on[type] || []).push(fn); },
    removeEventListener() {},
    click() { (el._on.click || []).forEach((fn) => fn({ target: el })); },
    setAttribute() {},
    getAttribute() { return null; },
    appendChild() {},
    remove() {},
    focus() {},
    contains() { return false; },
    closest() { return null; },
    querySelector(sel) { return sel === "iframe" ? el._iframe : null; },
    querySelectorAll() { return []; },
    getBoundingClientRect() { return { width: 0, height: 0, left: 0, top: 0 }; },
    play() { return Promise.resolve(); },
    pause() {},
  };
  return el;
}

const els = new Map();
const getEl = (id) => {
  if (!els.has(id)) els.set(id, makeEl(id));
  return els.get(id);
};

const scripts = [];
const document = {
  readyState: "complete",
  body: makeEl("body"),
  head: makeEl("head"),
  getElementById: getEl,
  createElement: (tag) => {
    const el = makeEl(tag);
    el.tagName = tag;
    if (tag === "script") scripts.push(el);
    return el;
  },
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener() {},
  removeEventListener() {},
};

let seq = 0;
const timers = new Map();

const menu = JSON.parse(fs.readFileSync(path.join(root, "data/menu.json"), "utf8"));

const ctx = {
  console,
  setTimeout: (fn) => { const id = ++seq; timers.set(id, fn); return id; },
  clearTimeout: (id) => { timers.delete(id); },
  setInterval,
  clearInterval,
  Math,
  Date,
  JSON,
  Promise,
  Audio: function () { return makeEl(); },
  FormData: class {},
  CSS: { escape: (s) => s },
  navigator: { vibrate() {} },
  requestAnimationFrame: (cb) => cb(),
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  fetch: async () => ({ ok: true, json: async () => menu }),
  document,
};
ctx.window = ctx;
ctx.globalThis = ctx;
ctx.window.matchMedia = () => ({ matches: true });
ctx.window.innerWidth = 1280;
ctx.window.scrollY = 0;
ctx.window.addEventListener = () => {};

vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "js/app.js"), "utf8"), ctx, { filename: "app.js" });

const assert = (cond, msg) => {
  if (!cond) { console.error("FAIL:", msg); process.exitCode = 1; }
  else console.log("ok  -", msg);
};
const tick = () => new Promise((r) => setTimeout(r, 10));
const runTimers = () => {
  let n = 0;
  while (timers.size && n++ < 30) {
    const [id, fn] = [...timers][0];
    timers.delete(id);
    fn();
  }
};

const checkout = getEl("turnstileCheckout");
const note = getEl("turnstileNoteCheckout");
const submit = getEl("checkoutSubmit");

await tick();

assert(scripts.length === 1, "script Turnstile dimuat sejak awal, bukan nunggu modal");

ctx.mountTurnstile("turnstileCheckout");
for (let i = 0; i < 4 && scripts.length; i++) {
  const s = scripts[scripts.length - 1];
  if (s._fired) break;
  s._fired = true;
  s.onerror();
  runTimers();
}
await tick();
assert(scripts.length === 3, "script gagal dimuat dicoba 3x");
assert(note.textContent.includes("coba lagi"), "gagal total: user diberi tombol coba lagi");
assert(!note.classList.contains("hidden"), "gagal total: pesan tidak disembunyikan");
assert(submit.disabled === true, "gagal total: tombol kirim tetap terkunci");

const rendered = [];
const fake = {
  render(el, opts) {
    rendered.push({ el, opts });
    el._iframe = {};
    return "w" + rendered.length;
  },
  getResponse: () => "token-ok",
  reset(id) { fake.lastReset = id; },
  remove(id) { fake.lastRemoved = id; },
};
ctx.window.turnstile = fake;

ctx.mountTurnstile("turnstileCheckout");
await tick();

assert(rendered.length === 1, "script pulih: widget dirender");
assert(rendered[0].opts.size === "flexible", "widget pakai size flexible biar tidak kepotong di HP");
assert(rendered[0].opts.sitekey.length > 10, "sitekey terpasang");
assert(note.textContent === "" && note.classList.contains("hidden"), "pesan loading hilang setelah widget tampil");

rendered[0].opts.callback("token-ok");
assert(submit.disabled === false, "token sukses: tombol kirim aktif");

rendered[0].opts["error-callback"]("300030");
assert(submit.disabled === true, "error widget: tombol kirim terkunci lagi");

ctx.mountTurnstile("turnstileCheckout");
await tick();
assert(rendered.length === 1, "mount ulang tidak dobel widget kalau iframe masih ada");

checkout._iframe = null;
ctx.mountTurnstile("turnstileCheckout");
await tick();
assert(rendered.length === 2, "widget hilang: dirender ulang, bukan dibiarkan kosong");
assert(fake.lastRemoved === "w1", "widget lama dibersihkan dulu");

console.log(process.exitCode ? "\nADA YANG GAGAL" : "\nSEMUA CEK LULUS");

process.exit(process.exitCode || 0);
