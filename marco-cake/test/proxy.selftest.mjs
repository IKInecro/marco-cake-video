import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const worker = await import(pathToFileURL(path.join(root, "functions/api/[[path]].js")).href);
const { onRequest, validateOrder, validateRequest } = worker;

let fail = 0;
const ok = (cond, msg) => {
  if (cond) console.log("ok  -", msg);
  else { console.error("FAIL:", msg); fail = 1; }
};

let gasCalls = [];
let turnstileOk = true;
let gasReply = "ok";
globalThis.fetch = async (url, init = {}) => {
  if (String(url).includes("siteverify")) {
    return new Response(JSON.stringify({ success: turnstileOk }), { headers: { "content-type": "application/json" } });
  }
  gasCalls.push({ url: String(url), body: JSON.parse(init.body) });
  return new Response(gasReply);
};

const env = {
  GAS_URL: "https://gas.test/exec",
  ORDER_SECRET: "s3cret",
  TURNSTILE_SECRET: "ts-secret",
};

const order = {
  nama: "Budi",
  wa: "081234567890",
  kategori: "Umum",
  catatan: "jangan terlalu manis",
  metode: "Lobby",
  items: ["Brownies 300ml x1"],
  total: 15000,
  turnstileToken: "tok",
};

async function post(pathname, body, method = "POST", e = env) {
  const request = new Request("https://marcocake.pages.dev" + pathname, {
    method,
    headers: { "content-type": "application/json", "cf-connecting-ip": "1.2.3.4" },
    body: method === "POST" ? JSON.stringify(body) : undefined,
  });
  const res = await onRequest({ request, env: e });
  return { status: res.status, body: await res.json().catch(() => null) };
}

ok(validateOrder({ ...order, wa: "12345" }).error, "WA ngawur ditolak");
ok(validateOrder({ ...order, items: [] }).error, "pesanan kosong ditolak");
ok(validateOrder({ ...order, total: 0 }).error, "total 0 ditolak");
ok(validateOrder({ ...order, nama: "x" }).error, "nama 1 huruf ditolak");
ok(!validateOrder(order).error, "order valid lolos");
ok(validateOrder(order).value.secret === undefined, "field asing tidak ikut diteruskan");
ok(validateRequest({ type: "request", nama: "Ani", wa: "08123456789", request: "Bolu pandan" }).value.type === "request", "request valid lolos");

gasCalls = [];
let r = await post("/api/order", order);
ok(r.status === 200 && r.body.ok === true, "order valid → 200 ok");
ok(gasCalls.length === 1, "GAS dipanggil sekali");
ok(gasCalls[0].body.secret === "s3cret", "secret ditempel ke body");
ok(gasCalls[0].body.turnstileToken === undefined, "token Turnstile tidak diteruskan");
ok(gasCalls[0].body.waktu, "timestamp server dipakai");

gasReply = JSON.stringify({ ok: false, error: "terlalu banyak pesanan" });
r = await post("/api/order", order);
ok(r.status === 400 && r.body.error === "terlalu banyak pesanan", "penolakan GAS diteruskan ke client");
gasReply = "ok";

gasCalls = [];
r = await post("/api/order", { ...order, wa: "abc" });
ok(r.status === 400 && gasCalls.length === 0, "WA invalid → 400, GAS tidak dipanggil");

r = await post("/api/order", order, "GET");
ok(r.status === 405, "GET ditolak");

r = await post("/api/order", order, "POST", { ...env, ORDER_SECRET: "" });
ok(r.status === 503, "tanpa secret → 503");

r = await post("/api/order", { ...order, turnstileToken: "" });
ok(r.status === 403, "tanpa token Turnstile → 403");

turnstileOk = false;
r = await post("/api/order", order);
ok(r.status === 403, "token Turnstile invalid → 403");
turnstileOk = true;

r = await post("/api/lain", order);
ok(r.status === 404, "endpoint tak dikenal → 404");

gasCalls = [];
r = await post("/api/request", { type: "request", nama: "Ani", wa: "08123456789", request: "Bolu pandan", turnstileToken: "tok" });
ok(r.status === 200 && gasCalls[0].body.type === "request", "request masuk jalur REQUEST");

const fs = await import("node:fs");
const routes = JSON.parse(fs.readFileSync(path.join(root, "_routes.json"), "utf8"));
ok(routes.include.length === 1 && routes.include[0] === "/api/*", "_routes.json hanya /api/*");

process.exit(fail);
