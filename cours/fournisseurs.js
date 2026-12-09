/* ==========================================================================
   Cours : Choix des fournisseurs
   Source : documents/finis/Choix des fournisseurs.docx
   ========================================================================== */
(function () {
  const { $, seg, puces, etapes, classer, fmt } = window.Fiches;

  /* ---------------- Critères ---------------- */
  puces($("#crit"), [
    ["bad-f", "Sécurité", [
      ["Hygiène et HACCP", ["Exigence", "Un plan de maîtrise sanitaire conforme au Paquet Hygiène et une étude HACCP propre au site : dangers, points critiques (CCP), surveillance, actions correctives, vérification."], ["S’y ajoutent", "Nettoyage-désinfection, nuisibles, allergènes, formation du personnel, étalonnage des instruments."], ["Preuves", "Relevés de températures, journaux des CCP, rapports de vérification internes."], ["Alerte", "Pas de relevés, ou une étude HACCP générique."]],
      ["Traçabilité et rappels", ["Exigence", "Tracer de l’amont (matières premières, origine) à l’aval (clients livrés, volumes) : lots, DLC et DDM, certificats d’analyse, documents logistiques."], ["Test", "Une simulation de rappel en moins de 2 heures."], ["Preuves", "Procès-verbal d’un exercice de rappel récent, étiquettes avec codes-barres ou QR codes."], ["À la réception", "Comparer lots livrés, bons de livraison et étiquettes."]],
      ["Températures", ["Exigence", "Respect strict du froid et du chaud."], ["Preuves", "Courbes thermiques des véhicules, certificats d’étalonnage des sondes, procédures de suivi."], ["Alerte", "Absence de contrôle ou fluctuations répétées : motif sérieux d’exclusion."]],
      ["Microbiologie", ["Exigence", "Critères du règlement CE 2073/2005."], ["Preuves", "Plans d’autocontrôle, analyses de laboratoires accrédités, études de durée de vie qui valident les DLC."], ["En plus", "Des contre-analyses ponctuelles par le client."]]
    ]],
    ["ink", "Conformité", [
      ["Régularité", ["Exigence", "Des produits homogènes d’une livraison à l’autre."], ["Preuves", "Fiches techniques : composition, allergènes, nutrition, calibres, tolérances de poids, pertes en jus, critères organoleptiques."], ["À la réception", "Contrôle par échantillonnage : pH, dégustation cadrée, calibre."]],
      ["Allergènes et étiquetage", ["Exigence", "Une matrice allergènes claire, la prévention des contaminations croisées (flux séparés, nettoyage validé par écouvillonnage), un étiquetage fiable."], ["Recette modifiée", "Elle est notifiée avant livraison."], ["Alerte", "« Peut contenir des traces de… » écrit partout, sans preuve."]],
      ["Certificats et labels", ["Système", "ISO 22000, FSSC 22000, IFS, BRCGS : management structuré de la sécurité."], ["Produit", "AB, Label Rouge : origine et qualité."], ["À vérifier", "Validité, périmètre exact (site, activités), score d’audit."], ["À retenir", "Un label ne remplace pas les contrôles."]],
      ["Transport et emballage", ["Véhicules", "Propres, désinfectés régulièrement, adaptés."], ["Conditionnement", "Étanche, résistant, conforme à l’usage."], ["Matériaux au contact (MOCA)", "Déclarations de conformité et rapports de migration, règlement CE 1935/2004."]]
    ]]
  ], "Choisissez un critère.");
  classer($("#crit-quiz"), ["Preuve", "Alerte"], [
    ["Une étude HACCP générique, la même pour tous les sites", 1, "Elle doit être propre au site"],
    ["Un procès-verbal d’exercice de rappel récent", 0], ["La courbe thermique du camion", 0],
    ["« Peut contenir des traces de… » sur tous les produits", 1, "La mention doit être justifiée"],
    ["Des températures qui fluctuent à chaque livraison", 1], ["Une analyse d’un laboratoire accrédité", 0]
  ]);

  /* ---------------- Réception ---------------- */
  const T = { ref: ["Produits réfrigérés", 0, 4], vh: ["Viandes hachées", -Infinity, 2], poi: ["Poissons sous glace", 0, 2], sur: ["Surgelés", -Infinity, -18] };
  let prod = "ref";
  const temp = () => {
    const v = +$("#temp").value, [n, a, b] = T[prod], s = x => (x > 0 ? "+" : "") + x;
    const haut = v > b, bas = v < a, out = $("#temp-out");
    $("#temp-v").textContent = s(v) + " °C";
    out.className = "result " + (haut || bas ? "bad-f" : "good-f");
    out.innerHTML = haut ? `<h3>Non conforme : quarantaine, voire rejet</h3><p>${n} : le repère est dépassé de <span data-nohide>${v - b} °C</span>.</p>`
      : bas ? `<h3>Sous la fourchette du cours</h3><p>${n} : la livraison se fait entre ${a} et ${s(b)} °C. Un écart se note et se vérifie.</p>`
      : `<h3>Conforme</h3><p>${n} : la température respecte le repère. Vérifiez aussi les lots et les étiquettes.</p>`;
  };
  seg($("#temp-seg"), Object.keys(T).map(k => ({ id: k, label: T[k][0], cls: "ink" })), prod, k => { prod = k; temp(); });
  $("#temp").addEventListener("input", temp);

  /* ---------------- Exercices ---------------- */
  classer($("#cadre-quiz"), ["Obligatoire", "Volontaire"], [
    ["Le Paquet Hygiène", 0], ["ISO 22000", 1], ["L’agrément sanitaire d’un abattoir", 0], ["IFS et BRC", 1, "Mais la grande distribution les exige"], ["L’étiquetage des denrées", 0], ["Le label Fairtrade", 1]
  ]);
  classer($("#eng-quiz"), ["Équité", "Social", "Environnement"], [
    ["Acheter en commerce équitable", 0], ["Refuser un fournisseur qui néglige la sécurité des travailleurs", 1], ["Préférer des emballages recyclables", 2], ["Garantir un prix stable au producteur", 0], ["Raccourcir les trajets de livraison", 2]
  ]);

  /* ---------------- Méthode ---------------- */
  etapes($("#etp"), [
    ["Définir les besoins : le cahier des charges", "<p>Volumes, budget, qualité, délais, règles, développement durable. Une référence commune qui précise :</p><ul><li><b>Technique et qualité</b> : caractéristiques, normes, certifications, labels.</li><li><b>Logistique</b> : délais, fréquence, stockage, transport.</li><li><b>Finances</b> : budget maximal, paiement, retard ou non-conformité.</li><li><b>Social et environnement</b> : droit du travail, emballages, circuits courts.</li></ul>"],
    ["Rechercher et présélectionner", "<p><b>Où chercher</b> : bases de données professionnelles, salons, recommandations, chambres consulaires (CCI), appels à manifestation d’intérêt. Élargir évite la dépendance et accroît la concurrence.</p><p><b>Vérifier</b> : références clients, certifications, solidité financière, obligations légales.</p><p>Une grille notée réduit la liste à 3 à 5 fournisseurs.</p>"],
    ["Lancer l’appel d’offres", "<p>Les mêmes informations pour tous :</p><ul><li>le cahier des charges ;</li><li>les critères de sélection ;</li><li>les modalités de réponse : forme, délai de remise, validité.</li></ul>"],
    ["Analyser les propositions", "<p>Un tableau comparatif centralise les offres. Le prix ne suffit pas :</p><ul><li>qualité prouvée (échantillons, certifications, références) ;</li><li>délais et capacité logistique réalistes ;</li><li>garanties : assurances, service après-vente, flexibilité ;</li><li>fiabilité financière et juridique ;</li><li>engagements RSE.</li></ul>"],
    ["Négocier et choisir", "<p>La direction ou le service achat valide, selon l’analyse, les points négociés et la stratégie (qualité, RSE, coûts, délais).</p><p>Le fournisseur est informé officiellement. Un contrat ou un bon de commande formalise la collaboration.</p>"]
  ]);

  const CR = ["Prix", "Qualité", "Délais", "RSE"], F = ["A", "B", "C"];
  const g = { poids: [2, 3, 2, 1], notes: [[5, 2, 3, 2], [3, 5, 4, 3], [2, 4, 3, 5]] };
  const opt = (v, max) => Array.from({ length: max }, (_, i) => `<option ${i + 1 === v ? "selected" : ""}>${i + 1}</option>`).join("");
  const sel = (k, i, j, v, max, l) => `<select class="mini-sel" data-k="${k}" data-i="${i}" data-j="${j}" aria-label="${l}">${opt(v, max)}</select>`;
  $("#grille").innerHTML = `<thead><tr><th>Critère</th><th>Poids</th>${F.map(f => `<th>${f}</th>`).join("")}</tr></thead><tbody>${CR.map((c, j) => `<tr><th>${c}</th><td>${sel("p", 0, j, g.poids[j], 3, "Poids " + c)}</td>${F.map((f, i) => `<td>${sel("n", i, j, g.notes[i][j], 5, c + " fournisseur " + f)}</td>`).join("")}</tr>`).join("")}</tbody>`;
  const grille = () => {
    const tot = g.poids.reduce((a, b) => a + b, 0);
    const r = F.map((f, i) => ({ label: "Fournisseur " + f, v: g.notes[i].reduce((s, n, j) => s + n * g.poids[j], 0) / tot }));
    const m = Math.max(...r.map(x => x.v));
    window.Fiches.hbars($("#grille-out"), r.map(x => ({ ...x, sel: x.v === m, text: fmt(x.v, 1) + " / 5" })), { max: 5, cls: "ink" });
  };
  $("#grille").addEventListener("change", e => {
    const d = e.target.dataset, v = +e.target.value;
    if (d.k === "p") g.poids[d.j] = v; else g.notes[d.i][d.j] = v;
    grille();
  });
  grille();
})();
