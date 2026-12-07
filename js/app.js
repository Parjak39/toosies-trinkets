(() => {
  "use strict";

  const SITE = window.SITE || {};
  const COLLECTIONS = window.COLLECTIONS || [];
  const TRINKETS = window.TRINKETS || [];

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const STATUS = {
    available: "Available",
    sold: "Sold",
    "made-to-order": "Made to order",
    "one-of-a-kind": "One of a kind",
  };

  const byId = Object.fromEntries(COLLECTIONS.map((c) => [c.id, c]));
  const season = byId[SITE.currentSeason] || COLLECTIONS[0] || {};
  const ALL = {
    id: "all",
    name: "All Trinkets",
    emoji: "✨",
    color: season.color,
    color2: season.color2,
    sparkle: season.sparkle,
    blurb: "Every little thing we've made, from every holiday and season.",
  };
  const FALLBACK = { name: "Trinkets", emoji: "✨", color: "#8a5a2b", color2: "#c9a227" };
  const collOf = (t) => byId[t.collection] || FALLBACK;

  // Featured first, otherwise keep the order from the data file.
  const ordered = TRINKETS.map((t, i) => ({ t, i }))
    .sort((a, b) => (b.t.featured ? 1 : 0) - (a.t.featured ? 1 : 0) || a.i - b.i)
    .map((x) => x.t);

  const active = COLLECTIONS.filter((c) => TRINKETS.some((t) => t.collection === c.id));
  const upcoming = COLLECTIONS.filter((c) => !active.includes(c));

  const state = { collection: "all", query: "", list: [], index: -1, image: 0 };

  /* ---------- Site text ---------- */
  document.querySelectorAll("[data-site]").forEach((el) => {
    const v = SITE[el.dataset.site];
    if (v) el.textContent = v;
  });
  $("#about-text").innerHTML = [].concat(SITE.about || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#year").textContent = new Date().getFullYear();
  const contactBtn = $("#contact-email");
  if (SITE.email) contactBtn.href = `mailto:${SITE.email}`;
  else contactBtn.hidden = true;

  /* ---------- Theme ---------- */
  const flurry = $("#flurry");
  let flurryKey = "";

  function applyTheme(c) {
    const root = document.documentElement.style;
    root.setProperty("--accent", c.color || FALLBACK.color);
    root.setProperty("--accent-2", c.color2 || FALLBACK.color2);
    $("#hero-eyebrow").textContent =
      c.id === "all" ? `${season.emoji || "✨"} Handmade holiday decorations` : `${c.emoji} The ${c.name} collection`;

    const symbols = c.sparkle || ["✦", "·"];
    const key = symbols.join("");
    if (key === flurryKey) return;
    flurryKey = key;
    const n = window.innerWidth < 700 ? 14 : 26;
    flurry.innerHTML = Array.from({ length: n }, (_, i) => {
      const s = symbols[i % symbols.length];
      const size = 10 + Math.random() * 18;
      return `<span style="left:${Math.random() * 100}%;font-size:${size}px;--o:${(0.25 + Math.random() * 0.45).toFixed(2)};--drift:${Math.round(Math.random() * 120 - 60)}px;animation-duration:${(9 + Math.random() * 10).toFixed(1)}s;animation-delay:-${(Math.random() * 18).toFixed(1)}s">${s}</span>`;
    }).join("");
  }

  /* ---------- Chips ---------- */
  const chips = $("#chips");
  function renderChips() {
    const items = [ALL, ...active];
    chips.innerHTML = items
      .map((c) => {
        const count = c.id === "all" ? TRINKETS.length : TRINKETS.filter((t) => t.collection === c.id).length;
        return `<button class="chip" type="button" data-id="${esc(c.id)}" aria-pressed="${state.collection === c.id}" style="--chip:${esc(c.color || FALLBACK.color)}">
          <span aria-hidden="true">${c.emoji || ""}</span>${esc(c.name)}<span class="count">${count}</span></button>`;
      })
      .join("");
  }
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    setCollection(b.dataset.id);
  });

  /* ---------- Grid ---------- */
  function artHTML(t, imgIndex = 0) {
    const c = collOf(t);
    const img = (t.images || [])[imgIndex];
    if (img) return `<img src="${esc(img)}" alt="${esc(t.name)}" loading="lazy">`;
    return `<div class="art-ph" style="--c1:${esc(c.color)};--c2:${esc(c.color2)}"><span aria-hidden="true">${t.emoji || c.emoji}</span></div>`;
  }

  function filtered() {
    const q = state.query.trim().toLowerCase();
    return ordered.filter((t) => {
      if (state.collection !== "all" && t.collection !== state.collection) return false;
      if (!q) return true;
      const c = collOf(t);
      return [t.name, t.description, t.materials, c.name].some((f) => String(f || "").toLowerCase().includes(q));
    });
  }

  function render() {
    const c = state.collection === "all" ? ALL : byId[state.collection];
    $("#collection-title").textContent = c.id === "all" ? "All Trinkets" : `${c.name}`;
    $("#collection-blurb").textContent = c.blurb || "";
    applyTheme(c);
    renderChips();

    state.list = filtered();
    $("#grid").innerHTML = state.list
      .map((t, i) => {
        const tc = collOf(t);
        const status = STATUS[t.status] && t.status !== "available" ? t.status : "";
        return `<a class="card${t.status === "sold" ? " is-sold" : ""}" href="?item=${encodeURIComponent(t.id)}" data-id="${esc(t.id)}" style="--i:${Math.min(i, 12)};--c1:${esc(tc.color)};--c2:${esc(tc.color2)}">
          <div class="art">${artHTML(t)}${status ? `<span class="badge ${status}">${STATUS[status]}</span>` : ""}</div>
          <div class="card-body">
            <span class="card-coll">${esc(tc.name)}</span>
            <span class="card-name">${esc(t.name)}</span>
            ${t.price ? `<span class="card-price">${esc(t.price)}</span>` : ""}
          </div>
        </a>`;
      })
      .join("");

    const n = state.list.length;
    $("#result-count").textContent = `${n} ${n === 1 ? "trinket" : "trinkets"}${state.query ? ` matching “${state.query}”` : ""}`;
    $("#empty").hidden = n > 0;

    const showComing = state.collection === "all" && upcoming.length > 0;
    $("#coming").hidden = !showComing;
    if (showComing) {
      $("#coming-list").innerHTML = upcoming
        .map((u) => `<div class="coming-item" style="--c1:${esc(u.color)}"><span aria-hidden="true">${u.emoji}</span>${esc(u.name)}</div>`)
        .join("");
    }
  }

  $("#grid").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    openDetail(state.list.findIndex((t) => t.id === card.dataset.id));
  });

  let searchTimer;
  $("#search").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = e.target.value;
      render();
    }, 120);
  });

  /* ---------- URL (so links can be shared) ---------- */
  function syncURL() {
    const p = new URLSearchParams();
    if (state.collection !== "all") p.set("c", state.collection);
    if (dialog.open && state.list[state.index]) p.set("item", state.list[state.index].id);
    const qs = p.toString();
    history.replaceState(null, "", qs ? `?${qs}${location.hash}` : location.pathname + location.hash);
  }

  function setCollection(id) {
    state.collection = byId[id] ? id : "all";
    render();
    syncURL();
  }

  /* ---------- Detail dialog ---------- */
  const dialog = $("#detail");

  function openDetail(i) {
    if (i < 0 || !state.list[i]) return;
    state.index = i;
    state.image = 0;
    fillDetail();
    if (!dialog.open) dialog.showModal();
    syncURL();
  }

  function fillDetail() {
    const t = state.list[state.index];
    const c = collOf(t);
    dialog.style.setProperty("--c1", c.color);
    dialog.style.setProperty("--c2", c.color2);

    $("#detail-main").innerHTML = artHTML(t, state.image);
    const imgs = t.images || [];
    $("#detail-thumbs").innerHTML =
      imgs.length > 1
        ? imgs
            .map((src, k) => `<button type="button" data-k="${k}" aria-label="Photo ${k + 1}" aria-current="${k === state.image}"><img src="${esc(src)}" alt=""></button>`)
            .join("")
        : "";

    $("#detail-collection").textContent = `${c.emoji} ${c.name}`;
    $("#detail-title").textContent = t.name;
    $("#detail-price").textContent = t.price || "";
    $("#detail-desc").textContent = t.description || "";

    const facts = [
      ["Status", STATUS[t.status]],
      ["Size", t.size],
      ["Made from", t.materials],
      ["Made in", t.year],
    ].filter(([, v]) => v);
    $("#detail-facts").innerHTML = facts.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");

    const ask = $("#detail-ask");
    if (SITE.email) {
      ask.hidden = false;
      ask.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Question about: ${t.name}`)}`;
    } else ask.hidden = true;

    const many = state.list.length > 1;
    $("#detail-prev").hidden = $("#detail-next").hidden = !many;
    $("#detail-pos").textContent = many ? `${state.index + 1} of ${state.list.length}` : "";
  }

  function step(d) {
    const n = state.list.length;
    if (n < 2) return;
    openDetail((state.index + d + n) % n);
  }

  $("#detail-prev").addEventListener("click", () => step(-1));
  $("#detail-next").addEventListener("click", () => step(1));
  $("#detail-close").addEventListener("click", () => dialog.close());
  $("#detail-thumbs").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state.image = Number(b.dataset.k);
    fillDetail();
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close(); // click on the backdrop
  });
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  dialog.addEventListener("close", syncURL);

  /* ---------- Start ---------- */
  const params = new URLSearchParams(location.search);
  if (byId[params.get("c")]) state.collection = params.get("c");
  render();
  const item = params.get("item");
  if (item) {
    let i = state.list.findIndex((t) => t.id === item);
    if (i < 0 && TRINKETS.some((t) => t.id === item)) {
      state.collection = "all";
      render();
      i = state.list.findIndex((t) => t.id === item);
    }
    openDetail(i);
  }
})();
