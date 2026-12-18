/* Dossier de révision : réunit tous les cours dans un seul document A4 (dossier.html).
   Version détaillée : memos/<slug>.js (Fiches.memo). Version essentielle : notes des fiches bristol (Bristol.cours).
   Rien n'est recopié ici : un cours ajouté dans cours.js entre tout seul dans le dossier. */
(function () {
  const V = document.currentScript.src.split("?v=")[1] || "";
  const { $, $$, seg, memoBloc } = window.Fiches;
  const cours = (window.COURS || []).filter(c => c.statut === "disponible");
  const themes = (window.THEMES || []).map(t => ({ ...t, cours: cours.filter(c => c.theme === t.id) })).filter(t => t.cours.length);
  const memos = {}, notes = {}, coches = new Set(cours.map(c => c.slug));
  let version = "detail";
  // Une couleur par thème (classes de famille de fiches.css) : sommaire, marge et titres du cours
  const COULEURS = { memo: "ink", bases: "eau", aliments: "lip", accompagnement: "pro", collectif: "glu", securite: "min", durable: "lai", formation: "sug" };
  const couleur = t => COULEURS[t.id || t] || "ink";

  // Un fichier qui ne se charge pas est redemandé deux fois ; s'il manque toujours, la page le signale
  const charge = (src, essais = 3) => new Promise(ok => {
    const s = document.createElement("script");
    s.src = src + (V ? "?v=" + V : "");
    s.onload = ok;
    s.onerror = () => essais > 1 ? setTimeout(() => charge(src, essais - 1).then(ok), 300) : ok();
    document.head.appendChild(s);
  });
  // Chaque mémo s'enregistre sous le nom de son fichier
  window.Fiches.memo = onglets => { memos[document.currentScript.src.match(/memos\/([^.]+)\.js/)[1]] = onglets; };
  window.Bristol = { cours(slug, fiches) { notes[slug] = fiches; } };

  // Un titre reste toujours avec son premier cadre (.dos-tete ne se coupe pas à l'impression) ; l'en-tête du cours suit le premier onglet
  const onglet = (titre, i, blocs, k, tete) => { const h = blocs.map(b => memoBloc({ ...b, k })); return `<section class="memo-tab"><div class="dos-tete">${i ? "" : tete}<h2>${titre}</h2>${h[0]}</div>${h.slice(1).join("")}</section>`; };
  const corps = {
    detail: (c, tete) => (memos[c.slug] || []).map((o, i) => onglet(o.onglet, i, o.blocs, couleur(c.theme), tete)).join(""),
    court: (c, tete) => (notes[c.slug] || []).map((f, i) => onglet(f.onglet, i, f.notes.flat().map(b => ({ t: b.h, p: b.p })), couleur(c.theme), tete)).join("")
  };

  // Espaces insécables : pas de « % » ou de « ? » seul en début de ligne, pas de « 10 237 » coupé
  const insecable = h => h.replace(/ (?=[:;?!%»])/g, "\u00a0").replace(/« /g, "«\u00a0").replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0");

  function dessine() {
    let n = 0;
    const choisis = themes.map(t => ({ ...t, cours: t.cours.filter(c => coches.has(c.slug)).map(c => ({ ...c, n: ++n })) })).filter(t => t.cours.length);
    // Sommaire en deux colonnes équilibrées, sans couper un thème
    const som = [[], []]; let vus = 0;
    choisis.forEach(t => { som[vus < n / 2 ? 0 : 1].push(t); vus += t.cours.length; });
    $("#dossier").classList.toggle("court", version === "court");
    $("#dossier").innerHTML = !n ? `<p class="dos-vide">Cochez au moins un cours.</p>` : `
      <section class="dos-couv">
        <div class="dos-etq"><h1>Dossier de révision</h1></div>
        <div class="dos-som">${som.map(col => `<div>${col.map(t => `<section class="${couleur(t)}"><h2>${t.titre}</h2><ol>${t.cours.map(c => `<li data-slug="${c.slug}"><span>${c.n}</span><a href="#d-${c.slug}">${c.titre}</a></li>`).join("")}</ol></section>`).join("")}</div>`).join("")}</div>
      </section>
      ${choisis.map(t => t.cours.map(c => `<article class="dos-cours ${couleur(t)}" id="d-${c.slug}">${insecable(corps[version](c, `<header class="memo-h"><h1>${c.titre}</h1><span>Cours ${c.n} sur ${n}, ${t.titre}</span></header>`))}</article>`).join("")).join("")}`;
    const lus = version === "detail" ? memos : notes, manque = cours.filter(c => coches.has(c.slug) && !lus[c.slug]);
    $("#dos-n").textContent = manque.length ? `Contenu non chargé : ${manque.map(c => c.titre).join(", ")}. Rechargez la page.` : `${n} cours sur ${cours.length}`;
    $("#dos-print").disabled = !n || manque.length > 0;
    $("#dos-aide").textContent = version === "detail" ? "Toutes les notions, tableaux et chiffres de chaque cours." : "Les notes des fiches bristol : l’essentiel de chaque onglet, pour les dernières révisions.";
    themes.forEach(t => {
      const b = $(`[data-theme="${t.id}"]`), k = t.cours.filter(c => coches.has(c.slug)).length;
      b.checked = k === t.cours.length; b.indeterminate = k > 0 && k < t.cours.length;
    });
    $$("[data-slug][type=checkbox]").forEach(b => { b.checked = coches.has(b.dataset.slug); });
  }

  $("#dos-choix").innerHTML = themes.map(t => `<fieldset class="card"><label class="dos-t"><input type="checkbox" data-theme="${t.id}"><b>${t.titre}</b></label>${t.cours.map(c => `<label><input type="checkbox" data-slug="${c.slug}">${c.titre}</label>`).join("")}</fieldset>`).join("");
  $("#dos-choix").addEventListener("change", e => {
    const d = e.target.dataset, l = d.slug ? [d.slug] : themes.find(t => t.id === d.theme).cours.map(c => c.slug);
    l.forEach(s => coches[e.target.checked ? "add" : "delete"](s));
    dessine();
  });
  $(".dos-act").addEventListener("click", e => {
    const b = e.target.closest("[data-tout]"); if (!b) return;
    cours.forEach(c => coches[b.dataset.tout === "1" ? "add" : "delete"](c.slug));
    dessine();
  });
  $("#dos-print").addEventListener("click", () => window.print());

  Promise.all(cours.flatMap(c => [charge(`memos/${c.slug}.js`), charge(`fiches/${c.slug}.js`)])).then(() => {
    if (location.hash === "#essentiel") version = "court";
    seg($("#dos-seg"), [{ id: "detail", label: "Détaillée", cls: "ink" }, { id: "court", label: "Essentielle", cls: "ink" }], version, v => { version = v; dessine(); });
    dessine();
    if (!$("#dos-print").disabled) document.body.dataset.pret = "1";
  });
})();
