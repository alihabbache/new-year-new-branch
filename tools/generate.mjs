// Expands seed patterns into unique resolutions per category (10,000 in total) -> data/data.js
import { writeFileSync, mkdirSync, readFileSync, readdirSync, unlinkSync } from "node:fs";
import { seeds, categories } from "./seeds.mjs";
import { extra } from "./seeds-extra.mjs";

// 10,000 ideas in total: 7 categories -> four get 1,429 and three get 1,428
const TOTAL = 10000;
const BASE = Math.floor(TOTAL / categories.length);
const REMAINDER = TOTAL - BASE * categories.length;

function expand([tpl, slots]) {
  let out = [tpl];
  for (const [k, vals] of Object.entries(slots)) {
    out = out.flatMap((s) => vals.map((v) => s.replaceAll(`{${k}}`, v)));
  }
  return out;
}

// grammar clean-up applied to every generated sentence, so patterns can't reintroduce these errors
const AN_EXCEPT = /^(uni|use|usu|eur|ubi|one\b|once\b|UX\b|UI\b|U\.)/i;
function polish(t) {
  t = t.replace(/\b([Aa]) ([aeiouAEIOU][\w-]*)/g, (m, a, w) => (AN_EXCEPT.test(w) && !/^AI\b/.test(w) ? m : `${a}n ${w}`));
  t = t.replace(/\b([Aa])n (hour|honest)/g, "$1n $2");
  t = t.replace(/\b([Aa])n ((?:UX|UI|one|uni|use|eur)[\w-]*)/g, "$1 $2");
  t = t.replace(/\b1 (months|weeks|days|years|hours|minutes)\b/g, (m, u) => `1 ${u.slice(0, -1)}`);
  t = t.replace(/\b1 (acts of kindness)/g, "1 act of kindness");
  return t;
}

// deterministic shuffle so the pick is varied but reproducible
function rng(seed) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}
function shuffle(arr, r) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

mkdirSync(new URL("../data/", import.meta.url), { recursive: true });
const summary = [];
const bundle = { categories, quotes: JSON.parse(readFileSync(new URL("./quotes.json", import.meta.url), "utf8")), items: {} };
for (const [ci, cat] of categories.entries()) {
  const COUNT = BASE + (ci < REMAINDER ? 1 : 0);
  const r = rng(cat.id.length * 7919 + 17);
  const pools = [...seeds[cat.id], ...(extra[cat.id] || [])].map((p) => shuffle([...new Set(expand(p))], r));
  const total = pools.reduce((a, p) => a + p.length, 0);
  if (total < COUNT) throw new Error(`${cat.id}: only ${total} candidates`);
  // round-robin across patterns so every pattern is represented
  const seen = new Set();
  const picked = [];
  let idx = 0;
  while (picked.length < COUNT) {
    let progressed = false;
    for (const pool of pools) {
      if (idx < pool.length && picked.length < COUNT) {
        const s = pool[idx];
        const key = s.toLowerCase();
        if (!seen.has(key)) { seen.add(key); picked.push(s); }
        progressed = true;
      }
    }
    if (!progressed) break;
    idx++;
  }
  if (picked.length !== COUNT) throw new Error(`${cat.id}: ${picked.length}`);
  const final = shuffle(picked, r).map((s) => polish(s.charAt(0).toUpperCase() + s.slice(1)));
  bundle.items[cat.id] = final;
  summary.push(`${cat.id}: ${final.length} (candidates ${total}, patterns ${pools.length})`);
}
// one script file (not fetch) so the page also works when opened from disk (file://)
for (const f of readdirSync(new URL("../data/", import.meta.url))) if (f.endsWith(".json")) unlinkSync(new URL(`../data/${f}`, import.meta.url));
writeFileSync(new URL("../data/data.js", import.meta.url), "window.RESOLVE_DATA = " + JSON.stringify(bundle) + ";\n");
console.log(summary.join("\n"));
