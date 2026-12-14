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
    style: { setProperty() {} },
    dataset: {},
    offsetWidth: 0,
    offsetHeight: 0,
    paused: true,
    volume: 1,
    loop: false,
    currentTime: 0,
    classList: {
      add: (...c) => c.forEach((x) => classes.add(x)),
      remove: (...c) => c.forEach((x) => classes.delete(x)),
      contains: (c) => classes.has(c),
      toggle: (c, force) => (force === undefined ? (classes.has(c) ? (classes.delete(c), false) : (classes.add(c), true)) : force ? (classes.add(c), true) : (classes.delete(c), false)),
    },
    addEventListener() {},
    removeEventListener() {},
    setAttribute() {},
    getAttribute() { return null; },
    appendChild() {},
    remove() {},
    focus() {},
    contains() { return false; },
    closest() { return null; },
    querySelector() { return null; },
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

const document = {
  readyState: "complete",
  body: makeEl("body"),
  head: makeEl("head"),
  createElement: (tag) => makeEl(tag),
  getElementById: getEl,
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener() {},
  removeEventListener() {},
};

const menu = JSON.parse(fs.readFileSync(path.join(root, "data/menu.json"), "utf8"));

const ctx = {
  console,
  setTimeout,
  clearTimeout,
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
const cartCount = () => ctx.getCartItems().length;

await tick();

const grid = getEl("menuGrid").innerHTML;
for (const id of ["brw300", "brw500", "bolu7x22", "bolu-caramel", "bread-soft", "bread-soft-16"]) {
  assert(grid.includes(`openVariant('${id}')`), `card ${id} dirender`);
}
assert(!grid.includes("brw250"), "card 250ml sudah hilang");

const browniesCard = grid.split('<div class="menu-card-premium').find((c) => c.includes("openVariant('brw300')")) || "";
assert(!browniesCard.includes("menu-promo-badge"), "brownies: promo sudah hilang");
assert(browniesCard.includes("250ml") && browniesCard.includes("Rp 15.000"), "brownies: nama 250ml + harga 15k");

const matchaCard = grid.split('<div class="menu-card-premium').find((c) => c.includes("addLangsung('brw-matcha')")) || "";
assert(matchaCard.includes("menu-card-matcha"), "matcha: card pakai style khusus");
assert(!matchaCard.includes("openVariant("), "matcha: tombol tidak buka modal varian");
assert(matchaCard.includes("PROMO MATCHA up to 300ml") && matchaCard.includes("Cup up to 300ml"), "matcha: badge & desc up to 300ml");
assert(matchaCard.includes("Rp 15.000"), "matcha: harga 15k");
assert(grid.indexOf("Brownies Matcha") < grid.indexOf("Brownies 250ml"), "matcha: card paling atas");

ctx.openVariant("brw300");
assert(!getEl("variantRasa").innerHTML.includes("matcha"), "brownies: rasa matcha sudah dihapus");
ctx.selectRasa("strawberry");
assert(getEl("variantError").textContent.includes("STOCK HABIS"), "promo: strawberry tetap STOCK HABIS");
ctx.closeVariant(true);

ctx.openVariant("bolu-caramel");
assert(getEl("variantTitle").textContent === "PILIH TOPPING", "caramel: judul PILIH TOPPING");
assert(getEl("variantRasaWrap").classList.contains("hidden"), "caramel: section rasa disembunyikan");
const caramelTop = getEl("variantTopping").innerHTML;
assert(caramelTop.includes("tanpa toping") && caramelTop.includes("biji wijen"), "caramel: 2 pilihan topping");
assert(!caramelTop.includes("MIX"), "caramel: tombol MIX tidak ada");

ctx.confirmVariant();
assert(cartCount() === 0, "caramel: tidak bisa confirm sebelum pilih topping");
assert(getEl("variantError").textContent.includes("topping"), "caramel: pesan error topping muncul");

ctx.selectTopping("biji wijen");
ctx.selectTopping("tanpa toping");
assert(getEl("variantTopping").innerHTML.match(/border-gray-950/g).length === 1, "caramel: hanya satu topping terpilih");
ctx.selectTopping("biji wijen");
assert(getEl("variantPreviewText").textContent === "biji wijen", "caramel: preview = biji wijen");
ctx.confirmVariant();
let items = ctx.getCartItems();
assert(items.length === 1 && items[0].topping === "biji wijen" && !items[0].rasa, "caramel: masuk cart tanpa rasa, topping biji wijen");

ctx.openVariant("bread-soft");
const breadTop = getEl("variantTopping").innerHTML;
assert(breadTop.includes("slay strowberry") && breadTop.includes("slay coklat") && breadTop.includes("50/50"), "bread: 3 pilihan topping");
assert(!breadTop.includes("MIX"), "bread: tombol MIX tidak ada");
ctx.selectTopping("50/50");
ctx.confirmVariant();
items = ctx.getCartItems();
assert(items.length === 2 && items.some((i) => i.id === "bread-soft" && i.topping === "50/50"), "bread: masuk cart topping 50/50");

ctx.openVariant("bread-soft-16");
const bread16Top = getEl("variantTopping").innerHTML;
assert(bread16Top.includes("slay strowberry") && bread16Top.includes("slay coklat") && bread16Top.includes("50/50"), "bread16: 3 pilihan topping sama");
assert(!bread16Top.includes("MIX"), "bread16: tanpa MIX");
ctx.selectTopping("slay coklat");
ctx.confirmVariant();
items = ctx.getCartItems();
assert(items.length === 3 && items.some((i) => i.id === "bread-soft-16" && i.topping === "slay coklat" && i.harga === 60000), "bread16: masuk cart 60k + slay coklat");

ctx.openVariant("bolu7x22");
assert(getEl("variantTitle").textContent === "PILIH RASA & TOPPING", "bolu7x22: judul tetap");
assert(getEl("variantTopping").innerHTML.includes("MIX"), "bolu7x22: tombol MIX masih ada");
ctx.selectRasa("pandan");
ctx.selectTopping("keju");
ctx.confirmVariant();
items = ctx.getCartItems();
assert(items.some((i) => i.id === "bolu7x22" && i.rasa === "pandan" && i.topping === "keju"), "bolu7x22: pandan + keju masuk cart");

ctx.openVariant("bolu7x22");
ctx.selectRasa("coklat");
ctx.toggleMix();
ctx.confirmVariant();
items = ctx.getCartItems();
assert(items.some((i) => i.id === "bolu7x22" && i.rasa === "coklat" && i.topping === "MIX"), "bolu7x22: MIX tetap jalan");

ctx.addLangsung("brw-matcha");
items = ctx.getCartItems();
assert(items.some((i) => i.id === "brw-matcha" && i.qty === 1 && !i.rasa && i.harga === 15000), "matcha: MAU INI langsung masuk cart tanpa varian");
assert(getEl("variantModal").classList.contains("hidden"), "matcha: modal varian tetap tertutup");
ctx.addLangsung("brw-matcha");
assert(ctx.getCartItems().find((i) => i.id === "brw-matcha").qty === 2, "matcha: klik kedua menambah qty");

console.log(process.exitCode ? "\nADA YANG GAGAL" : "\nSEMUA CEK LULUS");

process.exit(process.exitCode || 0);
