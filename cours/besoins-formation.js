/* ==========================================================================
   Cours : Analyse des besoins en formation en alimentation
   Source : documents/finis/Analyse des besoins en formation en alimentation.docx
   ========================================================================== */
(function () {
  const { $, seg, puces, etapes, classer } = window.Fiches;

  const NIV = {
    ind: ["Le professionnel", "Ses compétences, connaissances et pratiques : on cherche l’écart entre ses acquis et ce que demande son poste.", "Un cuisinier de collectivité maîtrise la préparation, mais doit se former aux normes de sécurité alimentaire ou à la durabilité."],
    eq: ["L’équipe", "Le fonctionnement collectif : compétences partagées, coordination, communication.", "Dans un service hospitalier, toute l’équipe doit comprendre les mêmes recommandations pour donner des messages cohérents aux patients."],
    org: ["L’organisation", "Les orientations stratégiques, les objectifs globaux, les contraintes de structure.", "Un établissement veut une offre plus respectueuse de l’environnement : il faut des compétences en approvisionnement et en menus durables."]
  };
  seg($("#niv-seg"), [{ id: "ind", label: "Individuel", cls: "vit" }, { id: "eq", label: "Équipe", cls: "vit" }, { id: "org", label: "Organisation", cls: "vit" }], "ind", k => {
    $("#niv").innerHTML = `<h3>${NIV[k][0]}</h3><p>${NIV[k][1]}</p><p><b>Exemple</b> : ${NIV[k][2]}</p>`;
  });
  classer($("#niv-quiz"), ["Individuel", "Équipe", "Organisation"], [
    ["Les soignants d’un service donnent des conseils différents", 1], ["L’entreprise lance une stratégie de menus durables", 2], ["Une cuisinière ne connaît pas les normes d’hygiène de son poste", 0]
  ]);
  classer($("#rec-quiz"), ["Entretien", "Questionnaire", "Observation", "Analyse de poste"], [
    ["Interroger rapidement un grand nombre de salariés", 1], ["Comprendre les freins et la motivation d’une personne", 0], ["Voir si la procédure est vraiment suivie en cuisine", 2], ["Lister les tâches et compétences d’un métier", 3]
  ]);

  puces($("#moy"), [["glu", "", [
    ["Finances", ["Effet", "Le budget conditionne la durée, les intervenants spécialisés, les supports numériques."], ["Risque", "Sans financement suffisant, les objectifs restent trop généraux."]],
    ["Temps", ["Difficulté", "En restauration collective ou à l’hôpital, il est difficile de libérer du temps."], ["Solutions", "Sessions courtes, formation en ligne, modules fractionnés."]],
    ["Moyens humains", ["À vérifier", "Nombre de participants, disponibilité, relais internes : référents en nutrition, encadrants."]],
    ["Matériel et technique", ["À vérifier", "Locaux, projection, plateformes numériques, matériel pour ateliers culinaires."]]
  ]]], "Choisissez un type de ressource.");

  /* ---------------- Priorités ---------------- */
  const CR = [["Urgence", "un changement réglementaire récent impose une mise à jour immédiate"], ["Impact", "la compétence conditionne la qualité du service ou la sécurité alimentaire"], ["Faisabilité", "la formation est réalisable rapidement avec les moyens disponibles"]], st = [true, true, false];
  $("#prio").innerHTML = CR.map((c, i) => `<label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" class="switch" data-i="${i}" ${st[i] ? "checked" : ""}><span><b>${c[0]}</b> : ${c[1]}</span></label>`).join("");
  const prio = () => {
    const n = st.filter(Boolean).length, o = $("#prio-out");
    o.className = "result " + (n === 3 ? "good-f" : n ? "ink" : "glu");
    o.innerHTML = `<span class="tag" data-nohide>${n} critère${n > 1 ? "s" : ""} sur 3</span><h3>${["Besoin à garder pour plus tard", "Besoin à comparer aux autres", "Besoin prioritaire, à préparer", "Besoin à traiter en premier"][n]}</h3><p>${n === 2 && !st[2] ? "Il reste à trouver les moyens : budget, temps, personnes, matériel." : "Le classement se fait toujours en comparant les besoins entre eux."}</p>`;
  };
  $("#prio").addEventListener("change", e => { st[e.target.dataset.i] = e.target.checked; prio(); });
  prio();

  etapes($("#gap"), [
    ["Lister les compétences attendues", "<p>Pour chaque poste : connaissances et savoir-faire requis.</p><p><b>En restauration collective</b> : recommandations nutritionnelles, allergies alimentaires, durabilité (local, gaspillage).</p>"],
    ["Évaluer les compétences actuelles", "<p>Observations, questionnaires, entretiens : un état des lieux réaliste.</p>"],
    ["Comparer les deux niveaux", "<p>Trois types d’écart : manque de théorie, difficulté d’application, décalage entre procédure et pratique.</p>"],
    ["Mesurer l’ampleur de l’écart", "<p>Un petit écart se corrige par un rappel de consignes ou un document. Un grand écart demande une formation structurée.</p>"]
  ], "vit");

  classer($("#obj-quiz"), ["Général", "Opérationnel"], [
    ["Former le personnel à une alimentation durable et équilibrée", 0], ["Identifier les catégories d’aliments à privilégier selon le PNNS", 1], ["Élaborer un menu hebdomadaire avec des protéines végétales", 1], ["Appliquer les bonnes pratiques d’hygiène dans la manipulation des denrées", 1]
  ]);
})();
