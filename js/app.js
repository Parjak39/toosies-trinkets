(() => {
  "use strict";

  const SITE = window.SITE || {};
  const COLLECTIONS = window.COLLECTIONS || [];
  const TRINKETS = window.TRINKETS || [];

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const rand = (a, b) => a + Math.random() * (b - a);

  const STATUS = {
    available: "Available",
    sold: "Sold",
    "made-to-order": "Made to order",
    "one-of-a-kind": "One of a kind",
  };

  /* =====================================================================
     HOLIDAY SCENES: the background effects at the top of the page.
     A collection picks one with  scene: "christmas"  in data/trinkets.js
     ===================================================================== */
  const BAT =
    '<svg viewBox="0 0 64 32" aria-hidden="true"><path d="M32 12 30 8 29 12C24 6 12 4 2 10c6 1 9 5 10 10 3-3 7-3 10 0 2-3 5-3 7 1l3 2 3-2c2-4 5-4 7-1 3-3 7-3 10 0 1-5 4-9 10-10-10-6-22-4-27 2l-1-4z"/></svg>';

  const EDGES = {
    snow:
      '<svg class="edge" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path class="back" d="M0 30 C80 12 150 16 220 28 S360 44 440 24 S580 8 660 26 S800 46 890 26 S1040 10 1120 24 S1180 30 1200 26 V60 H0Z"/><path d="M0 42 C60 24 120 26 170 36 S270 52 330 34 S440 20 510 36 S630 54 700 38 S810 22 880 34 S1000 52 1070 36 S1160 26 1200 34 V60 H0Z"/></svg>',
    hills:
      '<svg class="edge" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path class="back" d="M0 34 C180 10 360 14 560 32 S940 50 1200 20 V60 H0Z"/><path d="M0 46 C200 26 420 26 620 40 S1000 56 1200 34 V60 H0Z"/></svg>',
  };

  function webSVG() {
    // A cobweb in the top-left corner: spokes from the corner + sagging rings.
    const spokes = [0, 16, 32, 48, 64, 80, 90].map((d) => (d * Math.PI) / 180);
    const pt = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
    let d = spokes.map((a) => `M0 0L${pt(260, a).map((n) => n.toFixed(1)).join(" ")}`).join("");
    [42, 84, 128, 172, 218].forEach((r) => {
      spokes.forEach((a, i) => {
        if (!i) return d += `M${pt(r, a).map((n) => n.toFixed(1)).join(" ")}`;
        const mid = (a + spokes[i - 1]) / 2;
        const [cx, cy] = pt(r * 0.86, mid);
        const [x, y] = pt(r, a);
        d += `Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
      });
    });
    return `<svg class="web" viewBox="0 0 260 260" aria-hidden="true"><path d="${d}"/></svg>`;
  }

  function lightsHTML() {
    const colors = ["#ff3b30", "#ffd60a", "#30d158", "#0a84ff", "#ff9f0a"];
    let s = '<div class="lights">';
    for (let k = 0; k < 60; k++) {
      s += `<i style="left:${k * 56 + 28}px;--b:${colors[k % colors.length]};--r:${k % 2 ? 7 : -7}deg;--d:-${rand(0, 3.4).toFixed(2)}s"></i>`;
    }
    return s + "</div>";
  }

  const SPIDER =
    '<div class="spider"><span class="thread"></span><svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="#111" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M15 17Q7 10 3 15M14 21Q5 18 2 23M14 24Q6 27 4 33M16 27Q11 32 10 38M25 17Q33 10 37 15M26 21Q35 18 38 23M26 24Q34 27 36 33M24 27Q29 32 30 38"/></g><circle cx="20" cy="23" r="7" fill="#111"/><circle cx="20" cy="13.5" r="4.5" fill="#111"/><circle cx="18.4" cy="13" r="1" fill="#ff8a1f"/><circle cx="21.6" cy="13" r="1" fill="#ff8a1f"/></svg></div>';

  const SCENES = {
    christmas: {
      particles: ["❄", "❅", "❆", "•", "•"], motion: "fall", count: 38, color: "#ffffff",
      edge: "snow", header: lightsHTML,
    },
    halloween: {
      particles: [BAT], motion: "fly", count: 6, edge: "hills", header: () => SPIDER,
      extras: () => '<div class="moon"></div>' + webSVG() + '<div class="fog"></div><div class="fog f2"></div>',
    },
    hearts: { particles: ["♥", "♥", "♡"], motion: "rise", count: 16, color: "#f3a6c0", edge: "hills" },
    spring: { particles: ["✿", "❀", "•"], motion: "fall", count: 18, color: "#f6dd8a", edge: "hills" },
    stars: { particles: ["★", "✦", "•"], motion: "twinkle", count: 26, color: "#ffffff", edge: "hills" },
    leaves: { particles: ["🍁", "🍂"], motion: "fall", count: 14, edge: "hills" },
    plain: { particles: ["✦", "•"], motion: "twinkle", count: 18, color: "#d9a66c", edge: "hills" },
  };

  function particlesHTML(sc) {
    const small = window.innerWidth < 700;
    const n = Math.round(sc.count * (small ? 0.55 : 1));
    const list = sc.particles;
    return Array.from({ length: n }, (_, i) => {
      const s = list[i % list.length];
      const o = rand(0.3, 0.8).toFixed(2);
      if (sc.motion === "fly") {
        const w = rand(34, 62);
        return `<span class="p-fly${i % 2 ? " rev" : ""}" style="top:${rand(6, 55).toFixed(1)}%;width:${w.toFixed(0)}px;--o:${rand(0.7, 0.95).toFixed(2)};animation-duration:${rand(16, 28).toFixed(1)}s;animation-delay:-${rand(0, 28).toFixed(1)}s">${s}</span>`;
      }
      if (sc.motion === "twinkle") {
        return `<span class="p-twinkle" style="left:${rand(2, 98).toFixed(1)}%;top:${rand(4, 85).toFixed(1)}%;font-size:${rand(8, 18).toFixed(0)}px;--o:${o};animation-duration:${rand(2.5, 5.5).toFixed(1)}s;animation-delay:-${rand(0, 5).toFixed(1)}s">${s}</span>`;
      }
      const cls = sc.motion === "rise" ? "p-rise" : "p-fall";
      return `<span class="${cls}" style="left:${rand(0, 100).toFixed(1)}%;font-size:${rand(8, 20).toFixed(0)}px;--o:${o};--drift:${rand(-70, 70).toFixed(0)}px;animation-duration:${rand(10, 22).toFixed(1)}s;animation-delay:-${rand(0, 22).toFixed(1)}s">${s}</span>`;
    }).join("");
  }

  let sceneKey = "";
  function applyScene(name) {
    const key = SCENES[name] ? name : "plain";
    if (key === sceneKey) return;
    sceneKey = key;
    const sc = SCENES[key];
    const hero = $("#hero");
    hero.dataset.scene = key;
    $("#flurry").style.setProperty("--pc", sc.color || "#fff");
    $("#flurry").innerHTML = particlesHTML(sc);
    $("#scene").innerHTML = (sc.extras ? sc.extras() : "") + (EDGES[sc.edge] || "");
    $("#header-decor").innerHTML = sc.header ? sc.header() : "";
  }

  /* =====================================================================
     DATA
     ===================================================================== */
  const byId = Object.fromEntries(COLLECTIONS.map((c) => [c.id, c]));
  const season = byId[SITE.currentSeason] || COLLECTIONS[0] || {};
  const ALL = {
    id: "all",
    name: "All Trinkets",
    emoji: "🪵",
    color: season.color,
    color2: season.color2,
    scene: season.scene,
    blurb: "Every piece we've cut, sanded and painted, from every holiday and season.",
  };
  const FALLBACK = { name: "Trinkets", emoji: "🪵", color: "#8a5a2b", color2: "#d9a66c" };
  const collOf = (t) => byId[t.collection] || FALLBACK;

  // Featured first, otherwise keep the order from the data file.
  const ordered = TRINKETS.map((t, i) => ({ t, i }))
    .sort((a, b) => (b.t.featured ? 1 : 0) - (a.t.featured ? 1 : 0) || a.i - b.i)
    .map((x) => x.t);

  const active = COLLECTIONS.filter((c) => TRINKETS.some((t) => t.collection === c.id));
  const upcoming = COLLECTIONS.filter((c) => !active.includes(c));
  const countFor = (c) => (c.id === "all" ? TRINKETS.length : TRINKETS.filter((t) => t.collection === c.id).length);

  const state = { collection: "all", query: "", list: [], index: -1, image: 0 };

  /* ---------- Site text ---------- */
  document.querySelectorAll("[data-site]").forEach((el) => {
    const v = SITE[el.dataset.site];
    if (v) el.textContent = v;
  });
  $("#about-text").innerHTML = [].concat(SITE.about || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#year").textContent = new Date().getFullYear();
  /* ---------- Email ----------
     "mailto:" links only work when the visitor's device has an email app set up,
     so the address is also shown on the page, with Copy and Gmail options. */
  const gmailLink = (subject) =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE.email)}${subject ? `&su=${encodeURIComponent(subject)}` : ""}`;

  if (SITE.email) {
    $("#contact-email").href = `mailto:${SITE.email}`;
    $("#contact-address").href = `mailto:${SITE.email}`;
    $("#contact-address").textContent = SITE.email;
    $("#contact-gmail").href = gmailLink();
    document.querySelectorAll(".email-text").forEach((el) => (el.textContent = SITE.email));
  } else {
    $("#email-card").hidden = true;
    $("#ask-alt").hidden = true;
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = Object.assign(document.createElement("textarea"), { value: text });
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.append(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  }
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy-email]");
    if (!btn || !SITE.email) return;
    const label = btn.dataset.label || (btn.dataset.label = btn.textContent);
    btn.textContent = (await copyText(SITE.email)) ? "Copied!" : "Couldn't copy";
    clearTimeout(btn._t);
    btn._t = setTimeout(() => (btn.textContent = label), 2000);
  });

  /* ---------- Theme ---------- */
  function applyTheme(c) {
    const root = document.documentElement.style;
    root.setProperty("--accent", c.color || FALLBACK.color);
    root.setProperty("--accent-2", c.color2 || FALLBACK.color2);
    $("#hero-eyebrow").textContent =
      c.id === "all" ? `${season.emoji || "🪵"} Now in the workshop: ${season.name || "new trinkets"}` : `${c.emoji} The ${c.name} collection`;
    applyScene(c.scene);
  }

  /* ---------- Header dropdown + chips ---------- */
  const picker = $("#picker");
  picker.innerHTML = [ALL, ...active]
    .map((c) => `<option value="${esc(c.id)}">${c.emoji || ""} ${esc(c.name)}</option>`)
    .join("");
  picker.addEventListener("change", () => {
    setCollection(picker.value);
    $("#collections").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  const chips = $("#chips");
  function renderChips() {
    chips.innerHTML = [ALL, ...active]
      .map(
        (c) => `<button class="chip" type="button" data-id="${esc(c.id)}" aria-pressed="${state.collection === c.id}" style="--chip:${esc(c.color || FALLBACK.color)}">
          <span aria-hidden="true">${c.emoji || ""}</span>${esc(c.name)}<span class="count">${countFor(c)}</span></button>`
      )
      .join("");
  }
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (b) setCollection(b.dataset.id);
  });

  /* ---------- Grid ---------- */
  function artHTML(t, imgIndex = 0) {
    const c = collOf(t);
    const img = (t.images || [])[imgIndex];
    if (img) return `<img src="${esc(img)}" alt="${esc(t.name)}" loading="lazy">`;
    return `<div class="art-ph"><span aria-hidden="true">${t.emoji || c.emoji}</span></div>`;
  }

  function filtered() {
    const q = state.query.trim().toLowerCase();
    return ordered.filter((t) => {
      if (state.collection !== "all" && t.collection !== state.collection) return false;
      if (!q) return true;
      return [t.name, t.description, t.materials, collOf(t).name].some((f) => String(f || "").toLowerCase().includes(q));
    });
  }

  function render() {
    const c = state.collection === "all" ? ALL : byId[state.collection];
    $("#collection-title").textContent = c.name;
    $("#collection-blurb").textContent = c.blurb || "";
    applyTheme(c);
    renderChips();
    picker.value = state.collection;

    state.list = filtered();
    $("#grid").innerHTML = state.list
      .map((t, i) => {
        const tc = collOf(t);
        const status = STATUS[t.status] && t.status !== "available" ? t.status : "";
        return `<a class="card${t.status === "sold" ? " is-sold" : ""}" href="?item=${encodeURIComponent(t.id)}" data-id="${esc(t.id)}" style="--i:${Math.min(i, 12)};--c1:${esc(tc.color)}">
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
  const dialog = $("#detail");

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
      ["Wood & finish", t.materials],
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
    if (n > 1) openDetail((state.index + d + n) % n);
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
