// Expands seed patterns into exactly COUNT unique resolutions per category -> data/<id>.json
import { writeFileSync, mkdirSync } from "node:fs";
import { seeds, categories } from "./seeds.mjs";

const COUNT = 1000;

function expand([tpl, slots]) {
  let out = [tpl];
  for (const [k, vals] of Object.entries(slots)) {
    out = out.flatMap((s) => vals.map((v) => s.replaceAll(`{${k}}`, v)));
  }
  return out;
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
for (const cat of categories) {
  const r = rng(cat.id.length * 7919 + 17);
  const pools = seeds[cat.id].map((p) => shuffle([...new Set(expand(p))], r));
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
  const final = shuffle(picked, r).map((s) => s.charAt(0).toUpperCase() + s.slice(1));
  writeFileSync(new URL(`../data/${cat.id}.json`, import.meta.url), JSON.stringify(final));
  summary.push(`${cat.id}: ${final.length} (candidates ${total}, patterns ${pools.length})`);
}
writeFileSync(new URL("../data/categories.json", import.meta.url), JSON.stringify(categories));
console.log(summary.join("\n"));
