import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

const html = read("index.html");
const js = read("js/app.js");
const utils = read("css/tailwind.css");
const custom = read("css/style.css");

const PREFIX = String.raw`(?:(?:sm|md|lg|xl|2xl):)?!?-?(?:flex|grid|hidden|block|inline|relative|absolute|fixed|sticky|container|sr-only|p[xytrbl]?-.+|m[xytrbl]?-.+|w-.+|h-.+|min-.+|max-.+|gap-.+|space-[xy]-.+|text-.+|font-.+|leading-.+|tracking-.+|bg-.+|border.*|divide-.+|rounded.*|shadow.*|opacity-.+|scale-.+|rotate-.+|translate-.+|skew-.+|origin-.+|z-.+|top-.+|left-.+|right-.+|bottom-.+|inset-.+|order-.+|col-.+|row-.+|grid-.+|auto-.+|items-.+|justify-.+|place-.+|self-.+|content-.+|overflow-.+|object-.+|aspect-.+|cursor-.+|pointer-events-.+|select-.+|resize.*|outline-.+|ring.*|fill-.+|stroke-.+|transition.*|duration-.+|ease-.+|delay-.+|animate-.+|whitespace-.+|break-.+|truncate|uppercase|lowercase|capitalize|underline|line-through|no-underline|antialiased|indent-.+|align-.+|table.*|border-collapse|mix-blend-.+|filter|blur.*|brightness-.+|contrast-.+|drop-shadow.*|grayscale|hue-rotate-.+|invert|saturate-.+|sepia|backdrop-.+)`;

const isUtility = (t) => new RegExp(`^${PREFIX}$`).test(t);
const escapeClass = (t) => "." + t.replace(/[[\]#%().,/\\:!]/g, (c) => "\\" + c);
const inCustom = (t) => new RegExp("\\." + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\w-])").test(custom);

const tokens = new Set();
const addAll = (text) => text.split(/\s+/).forEach((t) => t && tokens.add(t));
for (const m of html.matchAll(/class="([^"]*)"/g)) addAll(m[1]);
for (const m of js.matchAll(/class="([^"]*)"/g)) if (!m[1].includes("${")) addAll(m[1]);
for (const m of js.matchAll(/className\s*=\s*["']([^"']+)["']/g)) addAll(m[1]);
for (const m of js.matchAll(/["']([a-z0-9:_[\]/#%().,\- ]{6,})["']/gi)) addAll(m[1]);

const IGNORE = /^(content-type|application\/json|(?:expired|timeout|error|before-interactive|after-interactive|unsupported)-callback)$/;
const missing = [...tokens].filter((t) => isUtility(t) && !IGNORE.test(t) && !inCustom(t) && !utils.includes(escapeClass(t)));

console.log(`token dicek: ${tokens.size}`);
if (missing.length) {
  console.error("FAIL: kelas tidak ada di css/tailwind.css — jalankan tools/build-css.sh");
  missing.slice(0, 30).forEach((t) => console.error("  -", t));
  process.exit(1);
}
console.log("ok  - semua utility yang dipakai ada di CSS hasil build");
console.log("\nSEMUA CEK LULUS");
