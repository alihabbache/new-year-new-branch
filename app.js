(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
  };

  const state = {
    cats: [], data: {}, quotes: [],
    selected: new Set(store.get("cats", [])),
    items: [], // {cat, text, locked}
  };

  const toast = (msg) => {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove("show"), 1800);
  };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // ---------- theme ----------
  function setTheme(name) {
    document.documentElement.dataset.theme = name;
    document.querySelectorAll("[data-theme-btn]").forEach((b) => b.classList.toggle("on", b.dataset.themeBtn === name));
    store.set("theme", name);
  }
  document.querySelectorAll("[data-theme-btn]").forEach((b) => b.addEventListener("click", () => setTheme(b.dataset.themeBtn)));
  setTheme(store.get("theme", "neon"));

  // ---------- year ----------
  const now = new Date();
  const defaultYear = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear();
  const yearSel = $("#year");
  for (let y = now.getFullYear() - 1; y <= now.getFullYear() + 10; y++) {
    yearSel.add(new Option(y, y, false, y === defaultYear));
  }

  // ---------- quotes ----------
  function showQuote() {
    const q = pick(state.quotes);
    $("#quoteText").textContent = q.q;
    $("#quoteAuthor").textContent = q.a;
  }
  $("#newQuote").addEventListener("click", showQuote);

  // ---------- categories ----------
  function renderChips() {
    $("#cats").innerHTML = "";
    state.cats.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip";
      b.setAttribute("aria-pressed", state.selected.has(c.id));
      b.textContent = `${c.icon} ${c.name}`;
      b.addEventListener("click", () => {
        state.selected.has(c.id) ? state.selected.delete(c.id) : state.selected.add(c.id);
        b.setAttribute("aria-pressed", state.selected.has(c.id));
        store.set("cats", [...state.selected]);
        syncToggle();
      });
      $("#cats").append(b);
    });
    syncToggle();
  }
  function syncToggle() {
    $("#toggleAll").textContent = state.selected.size === state.cats.length ? "clear all" : "select all";
  }
  $("#toggleAll").addEventListener("click", () => {
    state.selected = state.selected.size === state.cats.length ? new Set() : new Set(state.cats.map((c) => c.id));
    store.set("cats", [...state.selected]);
    renderChips();
  });

  const per = $("#per");
  per.value = store.get("per", 2);
  $("#perVal").textContent = per.value;
  per.addEventListener("input", () => { $("#perVal").textContent = per.value; store.set("per", +per.value); });

  // ---------- generation ----------
  const used = () => new Set(state.items.map((i) => i.text));
  function draw(catId, taken) {
    const pool = state.data[catId];
    for (let tries = 0; tries < 50; tries++) {
      const t = pick(pool);
      if (!taken.has(t)) { taken.add(t); return t; }
    }
    return pick(pool);
  }

  function generate(keepLocked) {
    if (!state.selected.size) { toast("Pick at least one life area"); return; }
    const locked = keepLocked ? state.items.filter((i) => i.locked) : [];
    const taken = new Set(locked.map((i) => i.text));
    const n = +per.value;
    const items = [];
    state.cats.filter((c) => state.selected.has(c.id)).forEach((c) => {
      const kept = locked.filter((i) => i.cat === c.id);
      items.push(...kept);
      for (let k = kept.length; k < n; k++) items.push({ cat: c.id, text: draw(c.id, taken), locked: false });
    });
    // keep locked items from categories that are no longer selected out of the list
    state.items = items;
    render();
    showQuote();
    $("#results").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------- render ----------
  function render() {
    const wrap = $("#list");
    wrap.innerHTML = "";
    $("#results").hidden = !state.items.length;
    $("#resYear").textContent = yearSel.value;
    $("#resCount").textContent = `${state.items.length} items`;
    let n = 0;
    state.cats.forEach((c) => {
      const group = state.items.map((it, idx) => ({ it, idx })).filter((x) => x.it.cat === c.id);
      if (!group.length) return;
      const g = document.createElement("div"); g.className = "group";
      g.innerHTML = `<h3>${c.icon} ${c.name}</h3>`;
      group.forEach(({ it, idx }) => {
        n++;
        const el = document.createElement("div");
        el.className = "item" + (it.locked ? " locked" : "");
        el.innerHTML = `<span class="n">${String(n).padStart(2, "0")}</span><p></p>
          <span class="btns">
            <button class="icon" data-a="lock" aria-pressed="${it.locked}" title="Lock / unlock" aria-label="Lock">${it.locked ? "🔒" : "🔓"}</button>
            <button class="icon" data-a="swap" title="Swap for another" aria-label="Swap">↻</button>
            <button class="icon" data-a="copy" title="Copy" aria-label="Copy">⧉</button>
            <button class="icon" data-a="del" title="Remove" aria-label="Remove">✕</button>
          </span>`;
        el.querySelector("p").textContent = it.text; // textContent: no HTML injection
        el.addEventListener("click", (e) => {
          const a = e.target.closest("[data-a]")?.dataset.a;
          if (!a) return;
          if (a === "lock") it.locked = !it.locked;
          if (a === "swap") it.text = draw(it.cat, used());
          if (a === "copy") { copy(it.text); return; }
          if (a === "del") state.items.splice(idx, 1);
          render();
        });
        g.append(el);
      });
      wrap.append(g);
    });
  }

  // ---------- export ----------
  function asText() {
    const lines = [`My ${yearSel.value} resolutions`, ""];
    let n = 0;
    state.cats.forEach((c) => {
      const g = state.items.filter((i) => i.cat === c.id);
      if (!g.length) return;
      lines.push(c.name.toUpperCase());
      g.forEach((i) => lines.push(`${++n}. ${i.text}`));
      lines.push("");
    });
    lines.push(`“${$("#quoteText").textContent}” — ${$("#quoteAuthor").textContent}`);
    return lines.join("\n");
  }
  function copy(text) {
    (navigator.clipboard?.writeText(text) ?? Promise.reject()).then(() => toast("Copied"), () => toast("Copy not available"));
  }
  $("#copyAll").addEventListener("click", () => copy(asText()));
  $("#dlTxt").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([asText()], { type: "text/plain" }));
    a.download = `resolutions-${yearSel.value}.txt`;
    a.click(); URL.revokeObjectURL(a.href);
  });
  $("#print").addEventListener("click", () => window.print());
  yearSel.addEventListener("change", () => { $("#resYear").textContent = yearSel.value; });
  $("#gen").addEventListener("click", () => generate(false));
  $("#regen").addEventListener("click", () => generate(true));

  // ---------- boot ----------
  const load = (f) => fetch(`data/${f}.json`).then((r) => { if (!r.ok) throw new Error(f); return r.json(); });
  Promise.all([load("categories"), load("quotes")]).then(async ([cats, quotes]) => {
    state.cats = cats; state.quotes = quotes;
    if (!state.selected.size) state.selected = new Set(cats.map((c) => c.id));
    state.selected = new Set([...state.selected].filter((id) => cats.some((c) => c.id === id)));
    const lists = await Promise.all(cats.map((c) => load(c.id)));
    cats.forEach((c, i) => (state.data[c.id] = lists[i]));
    renderChips();
    showQuote();
  }).catch(() => toast("Could not load data — serve via http, not file://"));
})();
