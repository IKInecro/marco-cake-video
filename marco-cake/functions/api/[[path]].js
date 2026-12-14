const MAX_BODY = 8192;

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const WA = /^(\+?62|0)8[1-9][0-9]{6,11}$/;

export function validateOrder(d) {
  const nama = str(d.nama, 60);
  const wa = str(d.wa, 20).replace(/[\s-]/g, "");
  const kategori = str(d.kategori, 80);
  const catatan = str(d.catatan, 300);
  const metode = str(d.metode, 80);
  const items = Array.isArray(d.items)
    ? d.items.slice(0, 30).map((i) => str(i, 80)).filter(Boolean)
    : [];
  const total = Number(d.total);

  if (nama.length < 2) return { error: "nama tidak valid" };
  if (!WA.test(wa)) return { error: "nomor WA tidak valid" };
  if (!kategori) return { error: "kategori kosong" };
  if (!items.length) return { error: "pesanan kosong" };
  if (!Number.isFinite(total) || total <= 0 || total > 10000000) return { error: "total tidak valid" };

  return { value: { nama, wa, kategori, catatan, metode, items, total, waktu: new Date().toISOString() } };
}

export function validateRequest(d) {
  const nama = str(d.nama, 60);
  const wa = str(d.wa, 20).replace(/[\s-]/g, "");
  const request = str(d.request, 1000);

  if (nama.length < 2) return { error: "nama tidak valid" };
  if (!WA.test(wa)) return { error: "nomor WA tidak valid" };
  if (request.length < 3) return { error: "request kosong" };

  return { value: { type: "request", nama, wa, request, waktu: new Date().toISOString() } };
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

async function verifyTurnstile(secret, token, ip) {
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: form,
  });
  const out = await res.json().catch(() => ({}));
  return out.success === true;
}

export async function onRequest({ request, env }) {
  const { pathname } = new URL(request.url);
  const route = pathname === "/api/order" ? "order" : pathname === "/api/request" ? "request" : null;
  if (!route) return json({ ok: false, error: "not found" }, 404);

  if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);

  if (!env.GAS_URL || !env.ORDER_SECRET) {
    return json({ ok: false, error: "server belum dikonfigurasi" }, 503);
  }

  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_BODY) return json({ ok: false, error: "payload terlalu besar" }, 413);

  let raw;
  try {
    raw = await request.text();
  } catch {
    return json({ ok: false, error: "body tidak terbaca" }, 400);
  }
  if (raw.length > MAX_BODY) return json({ ok: false, error: "payload terlalu besar" }, 413);

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "body bukan JSON" }, 400);
  }
  if (!data || typeof data !== "object") return json({ ok: false, error: "body bukan JSON" }, 400);

  if (env.TURNSTILE_SECRET) {
    const token = typeof data.turnstileToken === "string" ? data.turnstileToken : "";
    const ok = token && (await verifyTurnstile(env.TURNSTILE_SECRET, token, request.headers.get("cf-connecting-ip")));
    if (!ok) return json({ ok: false, error: "verifikasi gagal, coba lagi" }, 403);
  }

  const checked = route === "order" ? validateOrder(data) : validateRequest(data);
  if (checked.error) return json({ ok: false, error: checked.error }, 400);

  try {
    const res = await fetch(env.GAS_URL, {
      method: "POST",
      headers: { "content-type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...checked.value, secret: env.ORDER_SECRET }),
      redirect: "follow",
    });

    const text = await res.text().catch(() => "");
    let out = null;
    try { out = JSON.parse(text); } catch {}
    if (out && out.ok === false) return json({ ok: false, error: out.error || "ditolak server" }, 400);
    if (!res.ok) return json({ ok: false, error: "gagal kirim ke server" }, 502);
  } catch {
    return json({ ok: false, error: "gagal kirim ke server" }, 502);
  }
  return json({ ok: true });
}
