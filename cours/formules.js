/* ==========================================================================
   Formules du cas client : page transversale.
   Formules et repères repris des cours Déterminants et besoins (Black et al., DEJ,
   macronutriments, ration), Plans et menus (répartition des repas), Hors périmètre (IMC),
   Publics spécifiques (eau du nourrisson).
   Onglets Bernard et Joana, La ration de Bernard : document « Exemple Calcul de besoins nutritionnels ».
   Un seul calcul (compute) sert au calculateur et à la correction des cas à résoudre.
   ========================================================================== */
(function () {
  const { $, $$, fmt, seg } = window.Fiches;
  const MJ_KCAL = 1 / 0.00418; // 1 kcal = 0,00418 MJ (cours Déterminants et besoins)
  const REPAS = [["Petit-déjeuner", 20, 25], ["Déjeuner", 35, 40], ["Collation", 5, 10], ["Dîner", 30, 35]]; // cours Plans et menus
  const IMC = [[16.5, "insuffisance pondérale"], [18.5, "maigreur"], [25, "corpulence normale"], [30, "surpoids"], [35, "obésité stade 1"], [40, "obésité stade 2"], [Infinity, "obésité stade 3"]]; // cours Hors périmètre
  const classe = v => IMC.find(([max]) => v < max)[1];
  const f1 = v => fmt(v, 1), r = v => fmt(Math.round(v));

  /* Le calcul complet d'un profil { sexe, age, poids, taille, nap, coef, lipp } */
  function compute(c) {
    const k = c.sexe === "H" ? 1.083 : 0.963;
    const mbMJ = k * Math.pow(c.poids, 0.48) * Math.pow(c.taille, 0.5) * Math.pow(c.age, -0.13);
    const mb = mbMJ * MJ_KCAL, dej = mb * c.nap;
    const protG = c.poids * c.coef, protK = protG * 4;
    const lipK = dej * c.lipp / 100, lipG = lipK / 9;
    const gluK = dej - protK - lipK, gluG = gluK / 4;
    const imc = c.poids / (c.taille * c.taille);
    return { k, mbMJ, mb, dej, protG, protK, lipK, lipG, gluK, gluG, imc, pc: v => Math.round(v / dej * 100) };
  }

  /* Les étapes affichées : formule, calcul avec les valeurs, résultat */
  function steps(c, x) {
    return [
      { cls: "ink", t: "Métabolisme de base", f: `MB (MJ) = ${fmt(x.k, 3)} × poids<sup>0,48</sup> × taille<sup>0,50</sup> × âge<sup>−0,13</sup>`,
        calc: `${fmt(x.k, 3)} × ${fmt(c.poids)}<sup>0,48</sup> × ${fmt(c.taille, 2)}<sup>0,50</sup> × ${fmt(c.age)}<sup>−0,13</sup> = ${fmt(x.mbMJ, 2)} MJ, soit ${fmt(x.mbMJ, 2)} × 239 ≈ ${r(x.mb)} kcal`,
        res: `${r(x.mb)} kcal` },
      { cls: "ink", t: "Dépense journalière", f: "DEJ = MB × NAP", calc: `${r(x.mb)} × ${fmt(c.nap, 2)} = ${r(x.dej)} kcal`, res: `${r(x.dej)} kcal` },
      { cls: "pro", t: "Protéines", f: "Protéines (g) = poids × coefficient", calc: `${fmt(c.poids)} × ${fmt(c.coef, 1)} = ${f1(x.protG)} g, × 4 = ${r(x.protK)} kcal (${x.pc(x.protK)} %)`, res: `${r(x.protG)} g` },
      { cls: "lip", t: "Lipides", f: `Lipides (kcal) = DEJ × ${c.lipp} %, puis ÷ 9`, calc: `${r(x.dej)} × ${c.lipp} % = ${r(x.lipK)} kcal, ÷ 9 = ${r(x.lipG)} g`, res: `${r(x.lipG)} g` },
      { cls: "glu", t: "Glucides par différence", f: "Glucides (kcal) = DEJ − protéines − lipides, puis ÷ 4", calc: `${r(x.dej)} − ${r(x.protK)} − ${r(x.lipK)} = ${r(x.gluK)} kcal (${x.pc(x.gluK)} %), ÷ 4 = ${r(x.gluG)} g`, res: `${r(x.gluG)} g` },
      { cls: "ink", t: "Répartir dans la journée", f: "Repas (kcal) = DEJ × part du repas",
        calc: REPAS.map(([n, a, b]) => `${n} ${a} à ${b} % : ${r(x.dej * a / 100)} à ${r(x.dej * b / 100)} kcal`).join("<br>"),
        res: `${r(x.dej * .35)} à ${r(x.dej * .4)} <small>kcal au déjeuner</small>` },
      { cls: "ink", t: "Indice de masse corporelle", f: "IMC = poids ÷ taille²", calc: `${fmt(c.poids)} ÷ ${fmt(c.taille, 2)}<sup>2</sup> = ${f1(x.imc)} : ${classe(x.imc)}`, res: f1(x.imc) },
    ];
  }
  const stepHTML = s => `<div class="fx-step ${s.cls}"><div class="fx-head"><span class="tag">${s.t}</span><span class="fx-res">${s.res}</span></div>
    <div class="fx-f">${s.f}</div><p class="fx-calc-l">${s.calc}</p></div>`;

  /* ---------------- Calculateur ---------------- */
  // Repères du cours Déterminants et besoins : 1,4 sédentaire (comptable), 1,5 dans l'exemple
  // (travail sédentaire, activité légère mais régulière), moyenne 1,63 (sans profil type dans le cours),
  // 2 sport dense et travail actif debout (peintre en bâtiment)
  const NAP = [
    { id: "1.4", label: "Sédentaire (1,4)" },
    { id: "1.5", label: "Travail sédentaire, activité légère mais régulière (1,5)" },
    { id: "1.63", label: "NAP moyen du cours (1,63)" },
    { id: "2", label: "Sport dense, travail actif debout (2)" },
  ];
  const state = { sexe: "F", nap: 1.5 };
  let setSexe, setNap;
  function update() {
    const c = { sexe: state.sexe, age: +$("#fx-age").value, poids: +$("#fx-poids").value, taille: +$("#fx-taille").value, nap: state.nap, coef: +$("#fx-coef").value, lipp: +$("#fx-lipp").value };
    $("#fx-lipp-o").textContent = c.lipp + " %";
    if (!(c.age > 0 && c.poids > 0 && c.taille > 0)) return;
    const x = compute(c);
    const okG = x.pc(x.gluK) >= 40 && x.pc(x.gluK) <= 55, okP = x.pc(x.protK) >= 10 && x.pc(x.protK) <= 20;
    $("#fx-out").innerHTML = steps(c, x).map(stepHTML).join("") +
      `<div class="note"><span>${okG && okP ? "Répartition dans les repères (glucides 40 à 55 %, protéines 10 à 20 %)." : "Attention : " + (!okG ? `glucides à ${x.pc(x.gluK)} %, hors 40 à 55 %. ` : "") + (!okP ? `protéines à ${x.pc(x.protK)} %, hors 10 à 20 %.` : "")}</span></div>`;
  }
  $$("#fx-form input, #fx-form select").forEach(el => el.addEventListener("input", update));
  $("#fx-exemple").addEventListener("click", () => {
    $("#fx-age").value = 40; $("#fx-poids").value = 70; $("#fx-taille").value = 1.65; $("#fx-coef").value = "1.2"; $("#fx-lipp").value = 35;
    setNap("1.5");
    setSexe("F");
  });
  setNap = seg($("#fx-nap"), NAP, "1.5", v => { state.nap = +v; update(); });
  setSexe =seg($("#fx-sexe"), [{ id: "F", label: "Femme" }, { id: "H", label: "Homme" }], "F", v => { state.sexe = v; update(); });

  /* ---------------- S'entraîner : un cas tiré au hasard ---------------- */
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const between = (a, b, step) => a + step * Math.floor(Math.random() * ((b - a) / step + 1));
  let cas, x;
  // Ce que l'on demande : [libellé, unité, valeur attendue (ou [min, max]), tolérance]
  const ASK = () => [
    ["Métabolisme de base", "kcal", x.mb], ["Dépense journalière", "kcal", x.dej],
    ["Protéines", "g", x.protG], ["Lipides", "g", x.lipG], ["Glucides", "g", x.gluG],
    ["Déjeuner", "kcal", [x.dej * .35, x.dej * .4]], ["IMC", "", x.imc],
  ];
  function nouveau() {
    const sexe = pick(["F", "H"]);
    cas = {
      sexe, age: between(20, 70, 1),
      poids: sexe === "H" ? between(60, 100, 1) : between(50, 90, 1),
      taille: +(sexe === "H" ? between(1.65, 1.92, .01) : between(1.52, 1.78, .01)).toFixed(2),
      nap: +pick(NAP).id, coef: pick([0.8, 1, 1.2]), lipp: pick([35, 36, 38, 40]),
    };
    x = compute(cas);
    $("#fx-cas").innerHTML = `${sexe === "H" ? "Homme" : "Femme"}, ${cas.age} ans, ${fmt(cas.poids)} kg, ${fmt(cas.taille, 2)} m. Activité : ${NAP.find(o => +o.id === cas.nap).label.replace(/ \(.*/, "").replace(/^\w/, ch => ch.toLowerCase()).replace(/^nAP/, "NAP")}, NAP ${fmt(cas.nap, 2)}. Protéines ${fmt(cas.coef, 1)} g/kg, lipides ${cas.lipp} % de la DEJ.`;
    $("#fx-try").innerHTML = `<div class="fx-try">${ASK().map(([l, u], i) => `<label class="tag" for="fx-a${i}">${l}</label>
      <span class="fx-field"><input type="number" inputmode="decimal" step="any" id="fx-a${i}" data-i="${i}" autocomplete="off">${u ? `<small>${u}</small>` : ""}</span>
      <span class="fx-v" id="fx-v${i}" aria-live="polite"></span>`).join("")}</div>`;
    $("#fx-bilan").textContent = "";
    $("#fx-correction").hidden = true;
    $("#fx-corr").textContent = "Voir la correction";
  }
  function verifier() {
    let juste = 0, rempli = 0;
    ASK().forEach(([l, u, v], i) => {
      const raw = $("#fx-a" + i).value.replace(",", "."), out = $("#fx-v" + i);
      if (raw === "") { out.textContent = ""; out.className = "fx-v"; return; }
      rempli++;
      const n = +raw;
      const ok = Array.isArray(v) ? n >= v[0] * .96 && n <= v[1] * 1.04 : (l === "IMC" ? Math.abs(n - v) <= .3 : Math.abs(n - v) <= Math.abs(v) * .04);
      if (ok) juste++;
      out.textContent = ok ? "Juste" : "À revoir";
      out.className = "fx-v " + (ok ? "ok" : "ko");
    });
    $("#fx-bilan").textContent = rempli ? `${juste} sur ${rempli} juste${juste > 1 ? "s" : ""}${rempli < ASK().length ? ` (${ASK().length - rempli} case${ASK().length - rempli > 1 ? "s" : ""} vide${ASK().length - rempli > 1 ? "s" : ""})` : ""}.` : "Entrez au moins un résultat.";
  }
  $("#fx-verif").addEventListener("click", verifier);
  $("#fx-try").addEventListener("keydown", e => { if (e.key === "Enter") verifier(); });
  $("#fx-corr").addEventListener("click", () => {
    const box = $("#fx-correction"), open = box.hidden;
    if (open) box.innerHTML = steps(cas, x).map(stepHTML).join("");
    box.hidden = !open;
    $("#fx-corr").textContent = open ? "Cacher la correction" : "Voir la correction";
  });
  $("#fx-autre").addEventListener("click", nouveau);
  nouveau();

  /* ---------------- Cas corrigés : Bernard et Joana (document « Exemple Calcul de besoins nutritionnels ») ----------------
     Calcul en kJ, comme le document : MB arrondi à 0,01 MJ, puis AET = DEJ. */
  const QUI = {
    bernard: { nom: "Bernard", k: 1.083, age: 42, poids: 78, taille: 1.85, nap: 1.4, profil: "Bernard, 42 ans, 1,85 m, 78 kg. Comptable, sans activité physique." },
    joana: { nom: "Joana", k: 0.963, age: 25, poids: 56, taille: 1.68, nap: 1.5, profil: "Joana, 25 ans, 1,68 m, 56 kg. Étudiante, fait du sport 2 à 3 fois par semaine." },
  };
  const REP = { pro: [10, 20, 17], lip: [35, 40, 38], glu: [40, 55, 17] }; // % de l'AET min, max, kJ par gramme
  const dejKJ = c => Math.round(Math.round(c.k * Math.pow(c.poids, .48) * Math.pow(c.taille, .5) * Math.pow(c.age, -.13) * 100) * c.nap * 10);
  const bornes = (dej, m) => REP[m].slice(0, 2).map(p => dej * p / 100 / REP[m][2]);
  const entre = ([a, b]) => `${f1(a)} à ${f1(b)} g`;
  function cas2(id) {
    const c = QUI[id], dej = dejKJ(c), mb = dej / c.nap / 1000;
    const macro = (m, t, plus) => { const [a, b, kj] = REP[m], g = bornes(dej, m);
      return { cls: m, t, f: `${a} à ${b} % de l’AET, puis ÷ ${kj} kJ/g`, calc: `${f1(dej * a / 100)} à ${f1(dej * b / 100)} kJ, ÷ ${kj} = ${entre(g)}${plus || ""}`, res: entre(g) }; };
    $("#bj-profil").textContent = c.profil;
    $("#bj-out").innerHTML = [
      { cls: "ink", t: "Métabolisme de base (Black et al.)", f: `MB (MJ) = ${fmt(c.k, 3)} × poids<sup>0,48</sup> × taille<sup>0,50</sup> × âge<sup>−0,13</sup>`,
        calc: `${fmt(c.k, 3)} × ${c.poids}<sup>0,48</sup> × ${fmt(c.taille, 2)}<sup>0,50</sup> × ${c.age}<sup>−0,13</sup> = ${fmt(mb, 2)} MJ`, res: `${r(mb * 1000)} kJ` },
      { cls: "ink", t: "Dépense journalière", f: "DEJ = MB × NAP", calc: `${fmt(mb, 2)} × ${fmt(c.nap, 1)} = ${fmt(dej / 1000, 3)} MJ`, res: `${r(dej)} kJ` },
      macro("pro", "Protéines", `<br>Au poids : 0,83 g/kg/j × ${c.poids} = ${f1(.83 * c.poids)} g`),
      macro("lip", "Lipides"),
      macro("glu", "Glucides", `<br>Dont produits sucrés, 10 % : ${f1(dej * .1)} kJ, soit ${f1(dej * .1 / 17)} g`),
    ].map(stepHTML).join("");
  }
  seg($("#bj-qui"), Object.entries(QUI).map(([id, c]) => ({ id, label: c.nom, cls: "ink" })), "bernard", cas2);
  cas2("bernard");

  /* ---------------- La ration de Bernard : un seul état (quantités + repas affiché) ---------------- */
  // [aliment, quantité, protéines, lipides, glucides, petit-déjeuner, déjeuner, dîner] (g, tableaux du document)
  const RATION = [
    ["Lait ½ écrémé", 250, 8, 4, 11.5, 125, 125, 0], ["Fromage", 40, 8, 8.8, 0, 0, 0, 40], ["VPO", 200, 36, 20, 0, 0, 150, 50],
    ["Pain", 125, 10, 1.25, 70, 80, 20, 25], ["Produits céréaliers", 120, 12, 0, 90, 20, 40, 60], ["Légumes", 450, 4.5, 0, 22.5, 0, 200, 250],
    ["Fruits", 300, 0, 0, 36, 75, 150, 75], ["Beurre", 25, 0, 20.5, 0, 10, 10, 5], ["Huile", 50, 0, 50, 0, 10, 15, 25], ["Produits sucrés", 60, 0, 0, 60, 20, 20, 20],
  ];
  const MOMENTS = [
    { id: "0", label: "Petit-déjeuner", rep: [20, 25], menus: ["1 yaourt, muesli, pain et beurre, 1 kiwi, 1 thé ou 1 café", "Riz au lait, pain grillé avec beurre de cacahuète, ½ banane, 1 thé ou 1 café"] },
    { id: "1", label: "Déjeuner", rep: [35, 40], menus: ["Poulet aux champignons à la crème, pâtes, pain, 1 pomme, 1 yaourt aux fruits", "Poisson en papillote, gratin de légumes et quinoa, 1 poire, pain, 1 panna cotta"] },
    { id: "2", label: "Dîner", rep: [35, 40], menus: ["Chakchouka (tomate, oignon, œuf, feta), riz, pain, 1 clémentine, 2 carrés de chocolat", "Salade composée (mozzarella, jambon sec, croûtons de pain, boulgour, légumes crus, assaisonnement), 3 prunes, 2 carrés de chocolat"] },
  ];
  const ra = { q: RATION.map(a => a[1]), m: 0 };
  const kj = (p, l, g) => p * 17 + l * 38 + g * 17;
  const DEJ_B = dejKJ(QUI.bernard);
  $("#rb-table tbody").innerHTML = RATION.map((a, i) => `<tr><th scope="row">${a[0]}</th><td><span class="fx-field" data-nohide><input type="number" min="0" max="1000" step="5" data-i="${i}" aria-label="${a[0]}, quantité en grammes"></span></td><td class="n"></td><td class="n"></td><td class="n"></td></tr>`).join("");
  function ration() {
    const t = [0, 0, 0];
    $$("#rb-table tbody tr").forEach((tr, i) => [2, 3, 4].forEach((c, j) => {
      const v = RATION[i][c] * ra.q[i] / RATION[i][1]; t[j] += v;
      tr.children[c].textContent = RATION[i][c] ? fmt(v, 2) : "–";
    }));
    const E = kj(...t), part = [t[0] * 17, t[1] * 38, t[2] * 17];
    const ligne = (n, l, u) => `<tr><th scope="row">${n}</th><td class="n">${l[0]}</td>${l.slice(1).map(v => `<td class="n">${v}</td>`).join("")}</tr>`;
    $("#rb-table tfoot").innerHTML = ligne("Total (g)", [ra.q.reduce((a, b) => a + b, 0), ...t].map(v => fmt(v, 2)))
      + ligne("Total (kJ)", [E, ...part].map(f1)) + ligne("% de l’AET", [100, ...part.map(p => E ? p / E * 100 : 0)].map(v => fmt(v, 2) + " %")) + ligne("Total (kcal)", [E, ...part].map(v => f1(v / 4.18)));
    const etat = (ok, bas) => ok ? "dans le repère" : bas ? "sous le repère" : "au-dessus du repère";
    $("#rb-bilan").innerHTML = [["pro", "Protéines"], ["lip", "Lipides"], ["glu", "Glucides"]].map(([m, n], j) => {
      const b = bornes(DEJ_B, m), v = Math.round(t[j] * 10) / 10, ok = v >= Math.round(b[0] * 10) / 10 && v <= Math.round(b[1] * 10) / 10;
      return stepHTML({ cls: m, t: n, res: f1(v) + " g", f: `Repère de Bernard : ${entre(b)}`, calc: `${f1(v)} g : ${etat(ok, v < b[0])}` });
    }).join("") + stepHTML({ cls: "ink", t: "Énergie", res: r(E) + " kJ", f: `Besoin de Bernard : ${r(DEJ_B)} kJ`, calc: `kJ ÷ 4,18 = ${f1(E / 4.18)} kcal. La ration couvre ${f1(E / DEJ_B * 100)} % du besoin.` });
    const M = MOMENTS[ra.m], col = 5 + ra.m;
    const part1 = k => RATION.reduce((s, a, i) => s + kj(a[2], a[3], a[4]) * ra.q[i] / a[1] * a[k] / a[1], 0);
    const em = part1(col);
    $("#rb-part-t").textContent = M.label;
    $("#rb-part").innerHTML = `${f1(E ? em / E * 100 : 0)} <small>% de la ration</small>`;
    $("#rb-part-txt").textContent = `Repère du document : ${M.rep[0]} à ${M.rep[1]} % de l’AET. Ce repas apporte ${r(em)} kJ.`;
    $("#rb-liste").innerHTML = RATION.map((a, i) => a[col] ? `<li>${a[0]} : ${fmt(a[col] * ra.q[i] / a[1])} g</li>` : "").join("");
    $("#rb-m1").textContent = M.menus[0]; $("#rb-m2").textContent = M.menus[1];
  }
  const champs = $$("#rb-table input");
  const remplir = () => champs.forEach((el, i) => { el.value = ra.q[i]; });
  champs.forEach((el, i) => el.addEventListener("input", () => { ra.q[i] = Math.max(0, +el.value || 0); ration(); }));
  $("#rb-reset").addEventListener("click", () => { ra.q = RATION.map(a => a[1]); remplir(); ration(); });
  seg($("#rb-repas"), MOMENTS.map(m => ({ id: m.id, label: m.label, cls: "ink" })), "0", v => { ra.m = +v; ration(); });
  remplir(); ration();
})();
