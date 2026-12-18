/* ==========================================================================
   Révisions nutrition : comportements communs à toutes les fiches de cours
   - onglets (avec lien direct : cours/xxx.html#digestion)
   - mode « Cacher les chiffres » : tous les nombres de la page, y compris
     ceux rendus plus tard par le script du cours, sont masqués automatiquement
   - pictogrammes de molécules (SVG générés)
   Aucune donnée n'est enregistrée : tout repart de zéro au rechargement.
   ========================================================================== */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const NAMES = { glu: "Glucides", pro: "Protéines", lip: "Lipides", eau: "Eau", vit: "Vitamines", min: "Minéraux", fl: "Fruits et légumes", sug: "Produits sucrés", lai: "Produits laitiers", ink: "Repères" };
  const fmt = (v, d = 1) => Number(v).toLocaleString("fr-FR", { maximumFractionDigits: d });

  /* ---------------- Onglets ---------------- */
  function initTabs() {
    const main = $("main.fiche"), tabs = $("#tabs");
    if (!main || !tabs) return;
    const secs = $$(":scope > section", main);
    tabs.innerHTML = secs.map(s => `<button role="tab" id="tab-${s.id}" aria-controls="${s.id}" aria-selected="false">${s.dataset.name}</button>`).join("");
    secs.forEach(s => { s.setAttribute("role", "tabpanel"); s.setAttribute("aria-labelledby", "tab-" + s.id); });

    // Boutons « précédent / suivant » en bas de chaque section
    secs.forEach((s, i) => {
      const prev = secs[i - 1], next = secs[i + 1];
      const pager = document.createElement("div");
      pager.className = "pager";
      pager.innerHTML = (prev ? `<button data-go="${prev.id}"><small>Précédent</small>← ${prev.dataset.name}</button>` : "") +
        (next ? `<button class="next" data-go="${next.id}"><small>Suivant</small>${next.dataset.name} →</button>` : "");
      s.appendChild(pager);
    });

    // Haut du contenu placé juste sous la barre d'onglets collante. On mesure
    // <main> et non .fnav : une fois collée, la barre a un offsetTop qui suit le défilement.
    function contentTop() {
      const nav = $(".fnav");
      const stick = nav ? (parseFloat(getComputedStyle(nav).top) || 0) + nav.offsetHeight : 0;
      return Math.max(0, main.getBoundingClientRect().top + window.scrollY - stick);
    }

    // scroll : "up" remonte seulement si on est descendu plus bas (onglets),
    // "always" ramène toujours en haut du contenu (précédent / suivant)
    function show(id, scroll) {
      const target = secs.find(s => s.id === id) || secs[0];
      secs.forEach(s => s.hidden = s !== target);
      $$("button", tabs).forEach(b => {
        const on = b.getAttribute("aria-controls") === target.id;
        b.setAttribute("aria-selected", on);
        if (on) b.scrollIntoView({ inline: "center", block: "nearest" });
      });
      if (location.hash.slice(1) !== target.id) history.replaceState(null, "", "#" + target.id);
      if (scroll) {
        const top = contentTop();
        if (scroll === "always" || window.scrollY > top) window.scrollTo({ top });
      }
    }
    tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(b.getAttribute("aria-controls"), "up"); });
    main.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) show(b.dataset.go, "always"); });
    window.addEventListener("hashchange", () => show(location.hash.slice(1)));
    show(location.hash.slice(1));
  }

  /* ---------------- Cacher les chiffres ----------------
     Un nombre = chiffres, éventuellement une fourchette (10–20, 0,8 à 1,2),
     des milliers séparés par une espace (2 000) et une unité.
     Ne sont pas touchés : les nombres collés à une lettre ou un tiret
     (B12, SGLT1, oméga-3) et tout ce qui est dans [data-nohide]. */
  const UNIT = "(?:%|kcal\\/g|kcal|g\\/kg\\/j(?:our)?|g\\/kg|g\\/L|g\\/j|mL\\/kg|mL|µg|mg|kg|g|L\\/j|L|°C)";
  const N = "\\d+(?:[\\u00a0\\u202f ]\\d{3})*(?:[,.]\\d+)?";
  const NUM_RE = new RegExp(`(?<![\\p{L}\\p{N}\\-])(?:[<>≈~]\\s?)?${N}(?:\\s?(?:–|-|à)\\s?${N})?(?:\\s?${UNIT})?(?![\\p{L}\\p{N}])`, "gu");
  let observer;

  function wrapNumbers(root) {
    if (!root || root.nodeType !== 1 && root.nodeType !== 3) return;
    const walker = document.createTreeWalker(root.nodeType === 3 ? root.parentNode : root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const p = n.parentElement;
        if (!p || p.closest("[data-nohide], .num, script, style, svg, .tabs, .pager, input, select, label.quiz-toggle")) return NodeFilter.FILTER_REJECT;
        NUM_RE.lastIndex = 0;
        return NUM_RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const txt = n.nodeValue, frag = document.createDocumentFragment();
      let last = 0;
      txt.replace(NUM_RE, (m, i) => {
        if (i > last) frag.appendChild(document.createTextNode(txt.slice(last, i)));
        const s = document.createElement("span");
        s.className = "num hideable"; s.textContent = m;
        frag.appendChild(s); last = i + m.length;
        return m;
      });
      if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });
  }

  function initQuiz() {
    const main = $("main.fiche"), box = $("#quiz");
    if (!main) return;
    const run = () => { observer.disconnect(); wrapNumbers(main); observer.observe(main, { childList: true, subtree: true, characterData: true }); };
    observer = new MutationObserver(run);
    run();
    if (!box) return;
    const banner = $("#quiz-banner");
    box.addEventListener("change", () => {
      document.body.classList.toggle("quiz", box.checked);
      $$(".shown").forEach(el => el.classList.remove("shown"));
      if (banner) banner.hidden = !box.checked;
    });
    // Révéler : un clic sur un élément masqué le dévoile (et tout ce qu'il contient)
    document.addEventListener("click", e => {
      if (!document.body.classList.contains("quiz")) return;
      let el = e.target.closest(".hideable:not(.shown)");
      if (!el) return;
      // Remonter jusqu'au bloc masqué le plus large (ex. un graphique entier)
      let up;
      while ((up = el.parentElement && el.parentElement.closest(".hideable:not(.shown)"))) el = up;
      e.preventDefault(); e.stopPropagation();
      el.classList.add("shown");
      $$(".hideable", el).forEach(x => x.classList.add("shown"));
    }, true);
  }

  /* ---------------- Pictogrammes ---------------- */
  function hex(x, y, r, fill) {
    const p = [...Array(6)].map((_, i) => { const a = Math.PI / 3 * i + Math.PI / 6; return (x + r * Math.cos(a)).toFixed(1) + "," + (y + r * Math.sin(a)).toFixed(1); }).join(" ");
    return (fill ? `<polygon points="${p}" fill="#fff"/>` : "") + `<polygon points="${p}" fill="${fill ? "currentColor" : "none"}" fill-opacity=".18" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
  }
  function hexes(n, more) {
    const r = 14, step = r * 2.1; let s = "";
    for (let i = 0; i < n; i++) {
      if (i) s += `<line x1="${18 + (i - 1) * step}" y1="26" x2="${18 + i * step}" y2="26" stroke="currentColor" stroke-width="2.5"/>`;
      s += hex(18 + i * step, 26, r, true);
    }
    const w = 18 + (n - 1) * step + 20 + (more ? 30 : 0);
    if (more) s += [0, 1, 2].map(i => `<circle cx="${w - 26 + i * 9}" cy="26" r="2.6" fill="currentColor"/>`).join("");
    return [w, s];
  }
  function zig(x, y, len, bend) {
    const pts = []; let cx = x, cy = y;
    for (let i = 0; i < len; i++) { pts.push(cx + "," + cy); cx += 11; cy += (i % 2 ? -7 : 7); if (bend && i === 3) cy += 10; }
    return `<polyline points="${pts.join(" ")}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  const PICS = {
    hex1: () => hexes(1), hex2: () => hexes(2), hex3: () => hexes(3), hexN: () => hexes(5, true),
    beads: () => {
      let s = `<path d="M10 30 C 30 6, 50 46, 70 22 S 110 6, 130 30 S 160 40, 172 24" fill="none" stroke="currentColor" stroke-width="2" opacity=".5"/>`;
      const pts = [[10, 30], [27, 16], [44, 28], [61, 28], [78, 18], [96, 14], [113, 22], [130, 30], [148, 33], [165, 27]];
      const op = [.9, .35, .6, .2, .9, .5, .3, .75, .4, .6];
      pts.forEach(([x, y], i) => s += `<circle cx="${x}" cy="${y}" r="7.5" fill="currentColor" fill-opacity="${op[i]}" stroke="currentColor" stroke-width="1.5"/>`);
      return [180, s];
    },
    tri: () => {
      let s = `<rect x="4" y="4" width="18" height="44" rx="5" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="2.5"/>`;
      [10, 26, 42].forEach(y => s += zig(22, y - 3, 12, false));
      return [150, s];
    },
    drop: () => [44, `<path d="M22 4 C 22 4, 6 24, 6 34 a16 16 0 0 0 32 0 C 38 24, 22 4, 22 4 Z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 34 a8 8 0 0 0 8 8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>`],
    sat: () => [170, [0, 1, 2].map(i => zig(6, 10 + i * 14, 15, false)).join("")],
    insat: () => [170, [0, 1, 2].map(i => `<g transform="translate(${i * 18} ${i * 3})">${zig(6, 8 + i * 9, 13, true)}</g>`).join("")],
    amine: () => [60, `<circle cx="30" cy="28" r="22" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="2.5"/><text x="30" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" fill="currentColor">AA</text>`],
    chol: () => [120, `<g fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round">${hex(16, 30, 13, false)}${hex(38, 30, 13, false)}${hex(60, 18, 13, false)}</g><path d="M73 12 l10 -6 l8 6" fill="none" stroke="currentColor" stroke-width="2.5"/>${zig(88, 8, 3, false)}`],
    lipo: () => [60, `<circle cx="30" cy="28" r="24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 3"/><circle cx="30" cy="28" r="14" fill="currentColor" fill-opacity=".25"/>`]
  };
  function pic(el, name) {
    if (!PICS[name]) return;
    const [w, s] = PICS[name]();
    el.setAttribute("viewBox", `0 0 ${w} 52`);
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = s;
  }
  function initPics(root = document) { $$("svg[data-pic]", root).forEach(el => pic(el, el.dataset.pic)); }

  /* ---------------- Composants réutilisables ---------------- */
  // Choix segmenté : options = [{id, label, cls}] ; renvoie une fonction pour changer la valeur
  function seg(el, options, value, onChange) {
    el.classList.add("seg");
    el.setAttribute("role", "group");
    const render = v => {
      value = v;
      el.innerHTML = options.map(o => `<button type="button" data-id="${o.id}" class="${o.cls || ""}" aria-pressed="${o.id === v}">${o.label}</button>`).join("");
      const cur = options.find(o => o.id === v);
      el.dataset.cls = cur && cur.cls || "";
    };
    el.addEventListener("click", e => { const b = e.target.closest("button"); if (b && b.dataset.id !== value) { render(b.dataset.id); onChange(value); } });
    render(value);
    onChange(value);
    return v => { render(v); onChange(v); };
  }

  // Explorateur : puces groupées + panneau de détail
  // groups = [{cls, label, items: [{name, pic, sub, rows: [[titre, texte], ...]}]}]
  function explorer(chipsEl, panelEl, groups) {
    chipsEl.classList.add("chip-groups");
    chipsEl.innerHTML = groups.map((g, gi) => `<div class="cg ${g.cls || ""}">${g.label ? `<span class="tag">${g.label}</span>` : ""}${g.items.map((it, i) => `<button type="button" class="chip" data-g="${gi}" data-i="${i}" aria-pressed="false">${it.name}</button>`).join("")}</div>`).join("");
    chipsEl.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      $$(".chip", chipsEl).forEach(x => x.setAttribute("aria-pressed", x === b));
      const g = groups[b.dataset.g], it = g.items[b.dataset.i];
      panelEl.className = "panel " + (it.cls || g.cls || "");
      panelEl.innerHTML = `${it.pic ? `<div class="pic"><svg data-pic="${it.pic}"></svg></div>` : ""}<div style="${it.pic ? "" : "grid-column:1/-1"}"><span class="tag">${g.label || ""}</span><h3>${it.name}</h3>${it.sub ? `<p style="color:var(--muted);margin-top:4px">${it.sub}</p>` : ""}
        <dl>${(it.rows || []).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></div>`;
      initPics(panelEl);
    });
  }

  // Barres horizontales à l'échelle. rows = [{label, sub, v: nombre ou [min, max], cls, sel, text}]
  function hbars(el, rows, o = {}) {
    const top = v => Array.isArray(v) ? v[1] : v;
    const max = o.max || Math.max(...rows.map(r => top(r.v)));
    el.classList.add("hbars");
    el.innerHTML = rows.map(r => {
      const [a, b] = Array.isArray(r.v) ? r.v : [r.v, r.v];
      const txt = r.text != null ? r.text : (a === b ? fmt(a) : fmt(a) + "–" + fmt(b)) + (o.unit ? " " + o.unit : "");
      return `<div class="hbar ${r.cls || o.cls || ""} ${r.sel ? "sel" : ""}"${r.id ? ` data-id="${r.id}"` : ""}><span class="lab">${r.label}${r.sub ? `<small>${r.sub}</small>` : ""}</span><span class="track hideable"><span class="fill ${a !== b ? "range" : ""}" style="width:${(b / max * 100).toFixed(2)}%;--a:${b ? (a / b * 100).toFixed(1) : 0}%">${txt}</span></span></div>`;
    }).join("");
  }

  // Explorateur tout prêt dans un seul bloc : groupes = [[cls, étiquette, [[nom, [titre, texte], ...], ...]], ...]
  function puces(el, groupes, vide) {
    el.style.cssText = "display:grid;gap:12px;min-width:0";
    el.innerHTML = `<div></div><div class="panel empty" aria-live="polite">${vide || "Choisissez un élément."}</div>`;
    explorer(el.firstElementChild, el.lastElementChild, groupes.map(([cls, label, items]) => ({ cls, label, items: items.map(([name, ...rows]) => ({ name, rows })) })));
  }

  // Parcours en étapes : barre numérotée, détail, précédent / suivant. liste = [[titre, html], ...]
  function etapes(el, liste, cls = "ink", nom = "Étape") {
    let cur = 0;
    el.classList.add("card", cls);
    el.style.gap = "12px";
    const draw = () => {
      el.innerHTML = `<div class="stack3" data-nohide>${liste.map((x, i) => `<button type="button" class="etp" data-i="${i}" aria-label="${nom} ${i + 1}" aria-pressed="${i === cur}">${i + 1}</button>`).join("")}</div>
        <div class="result ${cls}" aria-live="polite"><span class="tag" data-nohide>${nom} ${cur + 1} sur ${liste.length}</span><h3>${liste[cur][0]}</h3><div>${liste[cur][1]}</div></div>
        <div style="display:flex;gap:8px;justify-content:space-between"><button type="button" class="chip" data-d="-1" ${cur ? "" : "disabled"}>← Précédente</button><button type="button" class="chip" data-d="1" ${cur < liste.length - 1 ? "" : "disabled"}>Suivante →</button></div>`;
    };
    el.addEventListener("click", e => {
      const b = e.target.closest("[data-i],[data-d]"); if (!b || b.disabled) return;
      const sel = b.dataset.i != null ? `[data-i="${b.dataset.i}"]` : `[data-d="${b.dataset.d}"]`;
      cur = b.dataset.i != null ? +b.dataset.i : cur + +b.dataset.d;
      draw();
      const f = el.querySelector(sel); if (f) f.focus({ preventScroll: true });
    });
    draw();
  }

  // Exercice : relier chaque situation à la bonne réponse. items = [[situation, indice de la réponse, explication], ...]
  function classer(el, choix, items) {
    const rep = {};
    el.classList.add("card");
    const draw = () => {
      const n = Object.keys(rep).length, ok = items.filter((x, i) => rep[i] === x[1]).length;
      el.innerHTML = `<span class="tag" data-nohide aria-live="polite">${n ? `${ok} juste${ok > 1 ? "s" : ""} sur ${items.length}` : "À vous : choisissez une réponse par ligne"}</span>` + items.map(([t, bon, pq], i) => {
        const a = rep[i], juste = a === bon;
        return `<div class="clr"><div class="q"><b>${t}</b>${a != null ? `<small class="${juste ? "ok" : "ko"}">${juste ? "Juste" : "Non : " + choix[bon]}${pq ? ". " + pq : ""}</small>` : ""}</div>${choix.length <= 3
          ? `<div class="seg" role="group">${choix.map((c, j) => `<button type="button" data-q="${i}" data-a="${j}" aria-pressed="${a === j}">${c}</button>`).join("")}</div>`
          : `<div class="inp"><select data-q="${i}" aria-label="Réponse"><option value="">Choisir…</option>${choix.map((c, j) => `<option value="${j}" ${a === j ? "selected" : ""}>${c}</option>`).join("")}</select></div>`}</div>`;
      }).join("");
    };
    const set = (q, a) => {
      if (a === "") delete rep[q]; else rep[q] = +a;
      draw();
      const f = el.querySelector(`select[data-q="${q}"], button[data-q="${q}"][data-a="${a}"]`); if (f) f.focus({ preventScroll: true });
    };
    el.addEventListener("click", e => { const b = e.target.closest("button[data-a]"); if (b) set(b.dataset.q, b.dataset.a); });
    el.addEventListener("change", e => { const s = e.target.closest("select[data-q]"); if (s) set(s.dataset.q, s.value); });
    draw();
  }

  // Cartes « question / réponse » : un bouton [data-reveal] montre la réponse
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-reveal]"); if (!b) return;
    const ans = b.closest(".reveal-card").querySelector(".answer");
    ans.hidden = !ans.hidden;
    b.textContent = ans.hidden ? (b.dataset.show || "Voir la réponse") : (b.dataset.hide || "Masquer");
  });

  /* ---------------- Mémo de révision imprimé ----------------
     memos/<slug>.js appelle Fiches.memo(onglets). À l'impression (Cmd+P), la page
     de cours est remplacée par ce mémo : tous les onglets, en A4, une colonne.
     Un onglet = { onglet, blocs: [{ t, k, p, kv, list, table, retenir }] } ;
     k = classe de famille (glu, pro, lip, eau, vit, min, ink, good-f, bad-f…). */
  const kv = l => `<dl class="memo-kv">${l.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>`;
  const table = t => `<table class="memo-tb"><thead><tr>${t[0].map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const memoBloc = b => `<div class="memo-box ${b.k || "ink"}"><h3>${b.t}</h3>${b.f ? `<table class="memo-fx"><tbody>${b.f.map(x => Array.isArray(x) ? `<tr><td class="l">${x[0]}</td><td class="f">${x[1]}</td></tr>` : `<tr><td class="f" colspan="2">${x}</td></tr>`).join("")}</tbody></table>` : ""}${(b.p || []).map(x => `<p>${x}</p>`).join("")}${b.kv ? kv(b.kv) : ""}${b.list ? `<ul>${b.list.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}${b.table ? table(b.table) : ""}${b.retenir ? `<div class="memo-ret"><span>À retenir</span>${b.retenir}</div>` : ""}</div>`;
  let memoKeys = false;
  function memo(onglets) {
    $$("body > .memo").forEach(m => m.parentNode.removeChild(m));
    const titre = window.Fiches.memoTitre || ($(".top h1") || {}).textContent || document.title;
    // Le mémo suit les onglets de la page ; s'il est découpé autrement (page Formules), il parle de « parties »
    const nTabs = $$("main > section[data-name]").length || (((window.COURS || []).find(c => c.titre === titre) || {}).fiches || []).length;
    const el = document.createElement("div");
    el.className = "memo";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<div class="memo-bar"><button type="button" class="memo-back">← Retour</button><button type="button" class="memo-print">Imprimer ou enregistrer en PDF</button></div><header class="memo-h"><div><span class="memo-k">Révisions nutrition · fiche de révision</span><h1>${titre}</h1></div><span class="memo-k">${onglets.length} ${nTabs && nTabs !== onglets.length ? "parties" : "onglets"}</span></header>
      ${onglets.map((o, i) => `<section class="memo-tab"><h2><span>${i + 1}</span>${o.onglet}</h2>${o.blocs.map(memoBloc).join("")}</section>`).join("")}
      <footer class="memo-f">Révisions nutrition · ${titre}</footer>`;
    document.body.appendChild(el);
    document.body.classList.add("has-memo");
    /* Bouton dans la barre d'onglets : ouvre la fiche à l'écran, prête à imprimer */
    const open = on => { document.body.classList.toggle("memo-open", on); el.setAttribute("aria-hidden", String(!on)); window.scrollTo(0, 0); };
    window.Fiches.memoOpen = open;
    const toggle = $(".quiz-toggle");
    if (toggle && !$(".memo-btn")) {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "memo-btn";
      btn.innerHTML = `Fiche <span class="long">de révision</span>`;
      toggle.before(btn);
      btn.addEventListener("click", () => open(true));
    }
    el.querySelector(".memo-back").addEventListener("click", () => open(false));
    el.querySelector(".memo-print").addEventListener("click", () => window.print());
    if (!memoKeys) { memoKeys = true; document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("memo-open")) window.Fiches.memoOpen(false); }); }
  }

  window.Fiches = { $, $$, NAMES, fmt, pic, initPics, wrapNumbers, seg, explorer, hbars, puces, etapes, classer, memo, memoBloc };
  document.addEventListener("DOMContentLoaded", () => { initPics(); initTabs(); initQuiz(); });
})();
