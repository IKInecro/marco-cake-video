import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "css/style.css"), "utf8");
const js = fs.readFileSync(path.join(root, "js/app.js"), "utf8");

let fail = 0;
const ok = (cond, msg) => {
  if (cond) console.log("ok  -", msg);
  else { console.error("FAIL:", msg); fail = 1; }
};

for (const id of ["mouthstart", "mouth1", "mouth2", "mouth3", "mouth4", "mouth5", "mouthend"]) {
  ok(html.includes(`id="${id}"`), `markup #${id} ada`);
}

ok(/\.landing-ghost[^}]*pointer-events:\s*auto/.test(css), "landing ghost clickable");

ok(css.includes("#ghost.ghost-shake"), "class ghost-shake ada");
ok(css.includes("@keyframes ghostShake"), "keyframes geter ada");
ok(css.includes("#ghost.ghost-triggered #top0"), "morph biru ada");
ok(css.includes("flicker0blue") && css.includes("flicker1blue"), "flicker biru ada");
ok(css.includes("#ghost.ghost-triggered #mouthstart"), "mulut muncul pas trigger");
ok(css.includes("#ghost.ghost-triggered #pupil1"), "pupil versi trigger ada");

ok(/ghostEl\.addEventListener\('click'/.test(js), "handler klik terpasang");
ok(js.includes("ghost-triggered") && js.includes("ghost-shake"), "handler pasang class");
ok(/ghostSlow\s*=\s*false;\s*\},\s*3000\)/.test(js.replace(/\s+/g, " ")), "balik setelah 3 detik");
ok(/ghostSlow \? 2\.5 : 1/.test(js), "gerak lambat pas trigger");

for (const f of ["ghost-touch1.wav", "ghost-touch2.wav"]) {
  ok(fs.existsSync(path.join(root, "asset/sound", f)), `file ${f} ada`);
}
ok(js.includes("ghostTouch1: new Audio('asset/sound/ghost-touch1.wav')"), "sound 1 ke-load");
ok(js.includes("ghostTouch2: new Audio('asset/sound/ghost-touch2.wav')"), "sound 2 ke-load");
ok(/ghostTouchAlt\s*=\s*1\s*-\s*ghostTouchAlt/.test(js), "suara gantian tiap klik");
ok(/playSound\(ghostTouchAlt \? 'ghostTouch1' : 'ghostTouch2'\)/.test(js), "mainin sound sesuai giliran");

ok(js.includes("const GHOST_PALETTE"), "palette warna ghost ada");
ok(!js.includes("last=i; ghost.style.setProperty"), "interval palette 600ms sudah dihapus");
ok(/ghostEl\.style\.setProperty\('--ghost', GHOST_PALETTE/.test(js), "klik pilih 1 warna random");
ok(css.includes("background-color: var(--ghost) !important"), "warna trigger ikut var(--ghost)");
ok(css.includes("@keyframes flicker0blue { 0%,49%{background-color:var(--ghost)}"), "flicker ekor ikut warna terpilih");

ok(js.includes("'pointerdown'") && js.includes("'pointermove'") && js.includes("'pointerup'"), "handler drag terpasang");
ok(js.includes("setPointerCapture"), "pointer capture aktif");
ok(js.includes("if(ghostDrag){ setTimeout(wander, 400); return; }"), "jalan berhenti selama di-drag");
ok(/if\(ghostSlow \|\| dragMoved\) return;/.test(js), "drag tidak memicu klik/glitch");
ok(js.includes("ghostEl.classList.remove('ghost-dragging','facing-right','ghost-angry')"), "drop balikin state");
ok(css.includes("#ghost.landing-ghost.ghost-dragging"), "style diangkat ada");
ok(css.includes("@keyframes ghostDragShake"), "goyang cepet pas diangkat");
ok(/touch-action:\s*none/.test(css), "touch-action none biar bisa drag di HP");
ok(js.includes("ghostEl.classList.add('ghost-dragging','ghost-triggered')"), "diangkat pakai ekspresi glitch, bukan normal");
ok(/if\(!ghostSlow\) ghostEl\.classList\.remove\('ghost-triggered'\)/.test(js), "drop balik ekspresi normal");
ok(/\}, 1500\)/.test(js) && js.includes("ghost-angry"), "marah setelah diangkat > 1.5 detik");
ok(/setInterval\(\(\)=>\{\s*ghostEl\.style\.setProperty\('--ghost'/.test(js), "warna kedip-kedip pas marah");
ok(js.includes("clearTimeout(angerStartTimer); clearInterval(angerBlinkTimer)"), "timer marah dibersihin pas drop");
ok(css.includes("#ghost.landing-ghost.ghost-dragging.ghost-angry"), "style marah ada");

ok(js.includes("'ghost-glitch'"), "handler pasang ghost-glitch");
ok(css.includes("#ghost.ghost-glitch #red"), "rule glitch badan ada");
ok(css.includes("@keyframes ghostGlitch") && css.includes("clip-path: inset(0 0 55% 0)"), "keyframes glitch pakai clip-path");

console.log(fail ? "\nADA YANG GAGAL" : "\nSEMUA CEK LULUS");
process.exit(fail);
