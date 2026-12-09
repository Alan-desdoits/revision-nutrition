/* ==========================================================================
   Cours : Conception et animation dactions de formation
   Source : documents/finis/Conception et animation dactions de formation.docx
   ========================================================================== */
(function () {
  const { $, puces, classer } = window.Fiches;

  /* ---------------- Rythme ---------------- */
  const h = m => (m >= 60 ? Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "") : m + " min");
  const ryt = () => {
    const m = +$("#mag").value, p = +$("#pau").value;
    $("#mag-v").textContent = h(m); $("#pau-v").textContent = h(p);
    const a = m < 20 ? "Apport un peu court : le sujet risque de rester en surface." : m > 30 ? "Apport trop long : la concentration baisse. Coupez avec une activité." : "Bonne durée d’apport, à suivre d’une activité interactive.";
    const b = p > 90 ? "Pause trop tardive." : "La pause arrive à temps.", ok = m >= 20 && m <= 30 && p <= 90;
    $("#ryt").className = "result " + (ok ? "good-f" : "bad-f");
    $("#ryt").innerHTML = `<h3>${ok ? "Rythme équilibré" : "Rythme à revoir"}</h3><p>${a} Repère : 20 à 30 minutes.</p><p>${b} Repère : toutes les 1 h 30 maximum.</p>`;
  };
  ["mag", "pau"].forEach(i => $("#" + i).addEventListener("input", ryt)); ryt();

  /* ---------------- Méthodes ---------------- */
  puces($("#met"), [["vit", "", [
    ["Expositive", ["Principe", "Le formateur transmet un savoir structuré, à l’oral ou avec des supports."], ["En nutrition", "Repères du PNNS, règles d’hygiène."], ["Attention", "Rythmer et illustrer pour éviter la passivité."]],
    ["Démonstrative", ["Principe", "Le formateur montre, les apprenants reproduisent."], ["En nutrition", "Analyser une étiquette, calculer un apport à partir d’un menu, préparer un repas équilibré."], ["Pour", "Les contenus techniques et pratiques."]],
    ["Participative", ["Principe", "Échanger, faire émerger les représentations, confronter les points de vue."], ["En nutrition", "Débat sur les habitudes, brainstorming sur les freins au « bien manger », menu équilibré à moindre coût en groupe."], ["Pour", "L’implication et l’apprentissage entre pairs."]],
    ["Expérientielle", ["Principe", "Vivre une expérience, réelle ou fictive, puis l’analyser avec le groupe."], ["En nutrition", "Atelier culinaire, dégustation comparative, simulation d’entretien, jeu de rôle avec un « patient »."], ["Pour", "Des enseignements transférables au métier."]]
  ]]], "Choisissez une méthode.");
  classer($("#met-quiz"), ["Expositive", "Démonstrative", "Participative", "Expérientielle"], [
    ["Présenter les repères du PNNS avec un diaporama", 0], ["Jouer un entretien avec un « patient » puis en discuter", 3], ["Lire une étiquette en direct, que le groupe refait ensuite", 1], ["Lancer un brainstorming sur les freins au bien manger", 2]
  ]);

  /* ---------------- Supports ---------------- */
  puces($("#sup"), [
    ["ink", "Les plus utilisés", [
      ["Écrits", ["Exemples", "Fiches mémo, livrets, guides pratiques."], ["Atout", "Une trace durable pour réviser."], ["Conseil", "Présentation aérée et hiérarchisée, avec visuels ou schémas."]],
      ["Numériques", ["Exemples", "Diaporamas, plateformes, vidéos, quiz interactifs."], ["Atout", "Une information visuelle et dynamique : graphique de la répartition énergétique, capsule sur l’étiquette."]]
    ]],
    ["vit", "En complément", [
      ["Concrets", ["Exemples", "Emballages, aliments factices pour les portions, posters."], ["Atout", "Manipuler, observer, discuter."]],
      ["Audiovisuels", ["Exemples", "Vidéos, podcasts, témoignages."], ["Atout", "Immersion et impact émotionnel."]],
      ["Réalité virtuelle", ["Exemples", "Visite d’une cuisine collective, rayon de supermarché, recettes simulées."], ["Atout", "Tester ses choix sans conséquences réelles."]]
    ]]
  ], "Choisissez un type de support.");
  classer($("#sup-quiz"), ["Écrit", "Numérique", "Concret", "Audiovisuel", "Réalité virtuelle"], [
    ["Faire visualiser des portions avec de faux aliments", 2], ["Laisser un mémo à relire chez soi", 0], ["Proposer un quiz interactif en ligne", 1], ["Faire entendre le témoignage d’un professionnel", 3], ["Visiter une cuisine collective sans s’y rendre", 4]
  ]);

  /* ---------------- Fiche ---------------- */
  const C = ["Objectif principal, décliné en objectifs spécifiques", "Cible visée", "Durée totale et durée des séquences", "Contenu abordé", "Méthodes pédagogiques", "Supports nécessaires", "Modalités d’évaluation"], ok = C.map(() => false);
  $("#chk").innerHTML = C.map((c, i) => `<label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" class="switch" data-i="${i}"><span>${c}</span></label>`).join("");
  const chk = () => {
    const n = ok.filter(Boolean).length;
    $("#chk-out").className = "result " + (n === C.length ? "good-f" : "ink");
    $("#chk-out").innerHTML = `<h3 data-nohide>${n} élément${n > 1 ? "s" : ""} sur ${C.length}</h3><p>${n === C.length ? "La fiche est complète. Vérifiez que l’évaluation mesure bien l’objectif." : "Prochain élément à rédiger : " + C[ok.indexOf(false)].toLowerCase() + "."}</p>`;
  };
  $("#chk").addEventListener("change", e => { ok[e.target.dataset.i] = e.target.checked; chk(); }); chk();

  /* ---------------- Logistique ---------------- */
  puces($("#log"), [["ink", "", [
    ["Lieu", ["Choisir", "Salle classique pour la théorie, cuisine pédagogique ou salle équipée pour la pratique."], ["Disposition", "En U pour échanger, en rangées pour un exposé, en petits groupes pour collaborer."], ["Vérifier", "Capacité, accessibilité aux personnes à mobilité réduite, sécurité."]],
    ["Équipement", ["Prévoir", "Vidéoprojecteur, paperboard, kits, ustensiles, denrées, accès numérique."], ["Conseils", "Inventaire précis, arrivée en avance pour tester, plan B sur papier."]],
    ["Temps", ["Organiser", "Un déroulé chronométré. Une journée : trois séquences principales, des pauses courtes, une restitution."], ["Pauses", "Toutes les 1 h 30 maximum."], ["Temps tampon", "5 à 10 minutes par séquence pour les imprévus et les questions."]],
    ["Participants", ["Anticiper", "Transports, stationnement, allergies, régimes, handicap."], ["Conseils", "Signalétique claire ; kit remis au début : programme, bloc-notes, stylos, fiches."]]
  ]]], "Choisissez un point à préparer.");
})();
