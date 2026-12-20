(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
  };

  const state = {
    cats: [], data: {}, quotes: [],
    selected: new Set(), // always starts empty; not persisted
    items: [], // {cat, text, locked}
  };

  const toast = (msg) => {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove("show"), 1800);
  };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // ---------- year ----------
  const FIRST_YEAR = 2027, LAST_YEAR = 2040;
  const yearSel = $("#year");
  for (let y = FIRST_YEAR; y <= LAST_YEAR; y++) yearSel.add(new Option(y, y, false, y === FIRST_YEAR));

  // ---------- year name ----------
  const names = store.get("yearNames", {}); // { "2027": "Moon Landing" }
  const nameInput = $("#nameInput"), namePanel = $("#namePanel"), nameBtn = $("#nameBtn");
  const curName = () => names[yearSel.value] || "";
  function syncName() {
    const n = curName();
    $("#nameYear").textContent = yearSel.value;
    $("#nameShown").replaceChildren();
    if (n) {
      const b = document.createElement("b"); b.textContent = `“${n}”`;
      $("#nameShown").append(`${yearSel.value} is named `, b);
    } else {
      $("#nameShown").innerHTML = "Give your year a name, like <em>“Moon Landing”</em>.";
    }
    nameBtn.textContent = n ? "✎ Rename" : "✎ Add a name";
    $("#nameClear").hidden = !n;
    $("#resName").textContent = n ? `“${n}”` : "";
  }
  function openName(open) {
    namePanel.hidden = !open;
    nameBtn.setAttribute("aria-expanded", open);
    if (open) { nameInput.value = curName(); nameInput.focus(); }
  }
  nameBtn.addEventListener("click", () => openName(namePanel.hidden));
  function saveName() {
    const v = nameInput.value.replace(/\s+/g, " ").trim();
    if (v) names[yearSel.value] = v; else delete names[yearSel.value];
    store.set("yearNames", names);
    syncName(); openName(false);
    toast(v ? "Name saved" : "Name removed");
  }
  $("#nameSave").addEventListener("click", saveName);
  nameInput.addEventListener("keydown", (e) => { if (e.key === "Enter") saveName(); if (e.key === "Escape") openName(false); });
  $("#nameClear").addEventListener("click", () => { nameInput.value = ""; saveName(); });

  // the 10,000-name library (data/names.js) loads only when first needed
  let namesReady = null;
  const loadNames = () => namesReady ??= new Promise((res, rej) => {
    if (window.YEAR_NAMES) return res(window.YEAR_NAMES);
    const s = document.createElement("script");
    s.src = "data/names.js";
    s.onload = () => res(window.YEAR_NAMES);
    s.onerror = () => { namesReady = null; rej(); };
    document.head.append(s);
  });
  $("#nameSuggest").addEventListener("click", () =>
    loadNames().then((list) => { nameInput.value = pick(list); nameInput.focus(); }, () => toast("Could not load data/names.js")));

  // ---------- quotes ----------
  function showQuote() {
    const q = pick(state.quotes);
    $("#quoteText").textContent = q.q;
    $("#quoteAuthor").textContent = q.a;
  }
  $("#newQuote").addEventListener("click", showQuote);

  // ---------- categories ----------
  const svg = (d) => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICONS = {
    growth: svg('<path d="M12 21V11"/><path d="M12 11C12 7 9 5 5 5c0 4 2 6 7 6z"/><path d="M12 14c0-3 2.5-5 7-5 0 4-2.500 6-7 6z"/>'),
    business: svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2"/><path d="M3 13h18"/>'),
    wealth: svg('<path d="M3 17l5-5 4 4 8-9"/><path d="M15 7h5v5"/>'),
    health: svg('<path d="M12 20s-7-4.500-7-10a4 4 0 017-2.500A4 4 0 0119 10c0 5.500-7 10-7 10z"/>'),
    home: svg('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
    social: svg('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'),
    travel: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),
  };
  const iconFor = (id) => ICONS[id] || svg('<circle cx="12" cy="12" r="8"/>');

  function renderChips() {
    const wrap = $("#cats");
    wrap.innerHTML = "";
    state.cats.forEach((c) => {
      const label = document.createElement("label");
      label.className = "card";
      label.innerHTML = `<input type="checkbox" value="${c.id}">
        <span class="ico">${iconFor(c.id)}</span>
        <span class="txt"><strong></strong><small></small></span>
        <span class="tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7"/></svg></span>`;
      label.querySelector("strong").textContent = c.name;
      label.querySelector("small").textContent = c.desc;
      const input = label.querySelector("input");
      input.checked = state.selected.has(c.id);
      input.addEventListener("change", () => {
        input.checked ? state.selected.add(c.id) : state.selected.delete(c.id);
        syncCount();
      });
      wrap.append(label);
    });
    $("#selTotal").textContent = state.cats.length;
    syncCount();
  }
  function syncCount() {
    $("#selCount").textContent = state.selected.size;
    $("#selAll").disabled = state.selected.size === state.cats.length;
    $("#selNone").disabled = state.selected.size === 0 && state.items.length === 0;
    $("#gen").disabled = state.selected.size === 0 || +per.value === 0;
    syncTotal();
  }
  function setAll(on) {
    state.selected = on ? new Set(state.cats.map((c) => c.id)) : new Set();
    document.querySelectorAll("#cats input").forEach((i) => (i.checked = on));
    syncCount();
  }
  $("#selAll").addEventListener("click", () => setAll(true));
  $("#selNone").addEventListener("click", () => {
    setAll(false);
    const kept = state.items.filter((i) => i.locked); // Clear removes everything except locked items
    if (kept.length !== state.items.length) { state.items = kept; render(); }
  });

  const per = $("#per");
  per.value = store.get("per", 0);
  function syncTotal() {
    $("#perVal").textContent = per.value;
    const total = +per.value * state.selected.size;
    $("#perHint").textContent = total
      ? `${per.value} for each of your ${state.selected.size} area${state.selected.size > 1 ? "s" : ""} = ${total} resolution${total > 1 ? "s" : ""} in total`
      : +per.value === 0 ? "Slide to 1 or more to get ideas for each area" : "Pick at least one area below";
  }
  per.addEventListener("input", () => { syncCount(); store.set("per", +per.value); });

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

  function generate() {
    if (!state.selected.size) { toast("Pick at least one life area"); return; }
    if (+per.value === 0) { toast("Slide “Ideas for each area” to 1 or more"); return; }
    const locked = state.items.filter((i) => i.locked); // a lock always survives, whichever button is used
    const taken = new Set(locked.map((i) => i.text));
    const n = +per.value;
    const items = [];
    state.cats.filter((c) => state.selected.has(c.id)).forEach((c) => {
      const kept = locked.filter((i) => i.cat === c.id);
      items.push(...kept);
      for (let k = kept.length; k < n; k++) items.push({ cat: c.id, text: draw(c.id, taken), locked: false });
    });
    // locked items from areas that are no longer selected stay too
    items.push(...locked.filter((i) => !state.selected.has(i.cat)));
    state.items = items;
    render();
    showQuote();
    $("#results").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------- render ----------
  const padlock = (shackle) => `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="${shackle}"/></svg>`;
  const LOCK_ON = padlock("M8 11V7a4 4 0 018 0v4");
  const LOCK_OFF = padlock("M8 11V7a4 4 0 017.5-2");
  function render() {
    const wrap = $("#list");
    wrap.innerHTML = "";
    $("#results").hidden = !state.items.length;
    $("#resYear").textContent = yearSel.value;
    $("#resCount").textContent = `${state.items.length} items`;
    syncCount(); // keeps the Clear button's enabled state in step with the list
    let n = 0;
    state.cats.forEach((c) => {
      const group = state.items.map((it, idx) => ({ it, idx })).filter((x) => x.it.cat === c.id);
      if (!group.length) return;
      const g = document.createElement("div"); g.className = "group";
      g.innerHTML = `<h3></h3>`; g.firstChild.textContent = c.name;
      group.forEach(({ it, idx }) => {
        n++;
        const el = document.createElement("div");
        el.className = "item" + (it.locked ? " locked" : "");
        el.innerHTML = `<span class="n">${String(n).padStart(2, "0")}</span><p></p>
          <span class="btns">
            <button class="lockbtn" data-a="lock" aria-pressed="${it.locked}" title="${it.locked ? "Locked: click to unlock" : "Click to lock: keeps this one when you generate or shuffle"}">${it.locked ? LOCK_ON : LOCK_OFF}<span>${it.locked ? "Locked" : "Lock"}</span></button>
            <button class="icon" data-a="swap" title="Swap for another" aria-label="Swap">↻</button>
            <button class="icon" data-a="copy" title="Copy" aria-label="Copy">⧉</button>
            <button class="icon" data-a="del" title="Remove" aria-label="Remove">✕</button>
          </span>`;
        el.querySelector("p").textContent = it.text; // textContent: no HTML injection
        el.addEventListener("click", (e) => {
          const a = e.target.closest("[data-a]")?.dataset.a;
          if (!a) return;
          if (a === "copy") { copy(it.text); return; }
          if (it.locked && (a === "swap" || a === "del")) { toast("Unlock it first to swap or remove"); return; }
          if (a === "lock") it.locked = !it.locked;
          if (a === "swap") it.text = draw(it.cat, used());
          if (a === "del") state.items.splice(idx, 1);
          render();
        });
        g.append(el);
      });
      const top = document.createElement("button");
      top.type = "button"; top.className = "totop";
      top.textContent = "↑ Back to top";
      top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
      g.append(top);
      wrap.append(g);
    });
  }

  // ---------- export ----------
  function asText() {
    const lines = [`My ${yearSel.value}${curName() ? ` “${curName()}”` : ""} resolutions`, ""];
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
  $("#print").addEventListener("click", () => window.print());
  yearSel.addEventListener("change", () => { $("#resYear").textContent = yearSel.value; syncName(); if (!namePanel.hidden) nameInput.value = curName(); });
  $("#gen").addEventListener("click", () => generate());
  $("#regen").addEventListener("click", () => generate());

  // ---------- boot ----------
  const D = window.RESOLVE_DATA;
  if (!D) { toast("Could not load data/data.js"); return; }
  state.cats = D.categories; state.quotes = D.quotes; state.data = D.items;
  renderChips();
  syncName();
  showQuote();
})();
