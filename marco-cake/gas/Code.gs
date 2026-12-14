const SHEET_ID = "1aYbh3JyvQfU67d3WY6O4r3NotCqpM3DLcIv8e1m9Lmc";
const SHEET_NAME = "PESANAN";
const WA = /^(\+?62|0)8[1-9][0-9]{6,11}$/;

function doGet(){ return HtmlService.createHtmlOutput("web-jualan GAS ready"); }

function text(v, max){
  const s = String(v == null ? "" : v).trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function json(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function reject(msg){ return json({ ok: false, error: msg }); }
function key(prefix, value){
  const hash = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, value);
  return prefix + Utilities.base64Encode(hash).slice(0, 24);
}
function tooMany(wa){
  const cache = CacheService.getScriptCache();
  const k = key("wa:", wa);
  const n = Number(cache.get(k) || 0);
  if(n >= 3) return true;
  cache.put(k, String(n + 1), 600);
  return false;
}
function duplicate(body){
  const cache = CacheService.getScriptCache();
  const k = key("dup:", body);
  if(cache.get(k)) return true;
  cache.put(k, "1", 120);
  return false;
}
function appendLocked(sh, row){
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try{ sh.appendRow(row); } finally { lock.releaseLock(); }
}

function doPost(e){
  try{
    if(!e.postData || !e.postData.contents) return reject("body kosong");
    const data = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("ORDER_SECRET");
    if(!secret || data.secret !== secret) return reject("unauthorized");

    if(data.type === "request"){
      const nama = text(data.nama, 60);
      const wa = text(data.wa, 20).replace(/[\s-]/g, "");
      const request = text(data.request, 1000);
      if(nama.length < 2) return reject("nama tidak valid");
      if(!WA.test(wa)) return reject("nomor WA tidak valid");
      if(request.length < 3) return reject("request kosong");
      if(tooMany(wa)) return reject("terlalu banyak request, coba lagi nanti");
      const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName("REQUEST");
      if(!sh) return reject("Sheet REQUEST belum dibuat");
      appendLocked(sh, [new Date(), nama, wa, request]);
      return json({ ok: true });
    }

    const nama = text(data.nama, 60);
    const wa = text(data.wa, 20).replace(/[\s-]/g, "");
    const kategori = text(data.kategori, 80) || "-";
    const catatan = text(data.catatan, 300);
    const metode = text(data.metode, 80);
    const items = Array.isArray(data.items) ? data.items.slice(0, 30).map(function(i){ return text(i, 80); }).filter(String) : [];
    const total = Number(data.total);
    if(nama.length < 2) return reject("nama tidak valid");
    if(!WA.test(wa)) return reject("nomor WA tidak valid");
    if(!items.length) return reject("pesanan kosong");
    if(!Number.isFinite(total) || total <= 0 || total > 10000000) return reject("total tidak valid");
    if(tooMany(wa)) return reject("terlalu banyak pesanan, coba lagi nanti");
    if(duplicate(JSON.stringify([nama, wa, items, total]))) return reject("pesanan duplikat");

    const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    if(!sh) return reject("Sheet PESANAN belum dibuat");
    appendLocked(sh, [new Date(), nama, wa, kategori, items.join(", "), total, catatan, metode]);
    return json({ ok: true });
  }catch(err){
    return reject(err.message);
  }
}

function setup(){
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName(SHEET_NAME);
  if(!sh) sh = ss.insertSheet(SHEET_NAME);
  sh.clear();
  sh.appendRow(["Waktu","Nama","WA","Kategori","Pesanan","Total","Catatan","Metode"]);
  let sh2 = ss.getSheetByName("REQUEST");
  if(!sh2) sh2 = ss.insertSheet("REQUEST");
  sh2.clear();
  sh2.appendRow(["Waktu","Nama","WA","Request"]);
}
