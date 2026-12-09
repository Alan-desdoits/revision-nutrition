/* ==========================================================================
   Cours : Évaluation et suivi des formations
   Source : documents/finis/Évaluation et suivi des formations.docx
   ========================================================================== */
(function () {
  const { $, seg, puces, etapes, classer } = window.Fiches;

  puces($("#out"), [
    ["vit", "Pendant", [
      ["Quiz rapides", ["Mesure", "Les acquis sur un point précis, immédiatement. Papier ou numérique."]],
      ["Observation directe", ["Mesure", "Le savoir-faire pendant un exercice : analyser une étiquette, élaborer un menu."]],
      ["Échanges oraux", ["Mesure", "Les incompréhensions, dans un espace d’expression."]],
      ["Mises en situation", ["Mesure", "La capacité à mobiliser ses acquis dans un contexte proche du métier."]]
    ]],
    ["good-f", "Après", [
      ["Questionnaire de satisfaction", ["Mesure", "La perception des participants."]],
      ["Bilan écrit", ["Mesure", "Ce que les apprenants retiennent, formulé par eux. Aussi : retours d’expérience."]],
      ["Entretiens", ["Mesure", "En profondeur, comment les acquis se traduisent concrètement. Individuels ou collectifs."]],
      ["Suivi à distance", ["Mesure", "La mise en pratique dans le temps : plateformes, mails de rappel, classes virtuelles."]]
    ]]
  ], "Choisissez un outil.");
  classer($("#out-quiz"), ["Pendant", "Après"], [["Quiz sur un point précis", 0], ["Mail de rappel et classe virtuelle", 1], ["Observation d’un exercice d’étiquetage", 0], ["Questionnaire de satisfaction", 1], ["Mise en situation", 0]]);
  classer($("#niv-quiz"), ["Acquisition", "Satisfaction", "Transfert", "Impact"], [
    ["Le cuisinier applique les repères dans ses menus", 2], ["Les participants ont aimé le rythme", 1], ["Les repas servis sont de meilleure qualité nutritionnelle", 3], ["L’apprenant sait lire une étiquette en fin de séance", 0]
  ]);

  const F = {
    d: ["Diagnostique", "Avant", "Connaître le niveau initial et adapter le contenu. Elle oriente, elle ne sanctionne pas.", "Un quiz sur les groupes d’aliments ou la lecture d’étiquettes."],
    f: ["Formative", "Pendant", "Suivre la progression, repérer les difficultés, ajuster en temps réel. Elle accompagne et rassure.", "Échanges interactifs, exercices pratiques, corrections collectives."],
    s: ["Sommative", "À la fin", "Vérifier que les objectifs sont atteints, en fin de formation ou de module.", "Test écrit, étude de cas, ou menu équilibré pour un public donné."],
    c: ["Certificative", "Pour un titre", "Valider officiellement les acquis : diplôme, titre, attestation.", "Des modalités normalisées, encadrées par un référentiel."]
  };
  seg($("#for-seg"), Object.keys(F).map(k => ({ id: k, label: F[k][0], cls: "vit" })), "d", k => {
    $("#for").innerHTML = `<span class="tag">${F[k][1]}</span><h3>Évaluation ${F[k][0].toLowerCase()}</h3><p><b>But</b> : ${F[k][2]}</p><p><b>Exemples</b> : ${F[k][3]}</p>`;
  });
  classer($("#for-quiz"), Object.values(F).map(x => x[0]), [
    ["Un quiz avant de commencer, pour situer le groupe", 0], ["Une épreuve qui délivre un diplôme", 3], ["Une correction collective en cours de séance", 1], ["Une étude de cas en fin de module", 2]
  ]);

  puces($("#sui"), [
    ["ink", "Ressources", [["Supports écrits", ["Exemples", "Livrets de synthèse, fiches pratiques, grilles de menus types, guides. Un livret « Concevoir un menu équilibré en restauration scolaire »."]], ["Ressources numériques", ["Exemples", "Vidéos tutoriels, podcasts, infographies interactives, quiz en ligne."]], ["Plateforme collaborative", ["Exemples", "Forum, groupe privé, plateforme LMS : continuer à échanger."]]]],
    ["good-f", "Sessions", [["Retour d’expérience", ["Quand", "Quelques semaines ou mois après : réussites et difficultés."]], ["Classe virtuelle, webinaire", ["But", "Réactiver les connaissances, ajouter un complément : nouvelle réglementation, études récentes."]], ["Groupes de travail", ["Exemple", "Concevoir à plusieurs une campagne de sensibilisation en établissement de santé."]]]],
    ["vit", "Individuel", [["Coaching, tutorat", ["But", "Travailler sur les situations propres au participant."]], ["Feedback différé", ["Principe", "L’apprenant envoie menus, outils ou plans d’action ; le formateur répond précisément."]], ["Réseautage", ["But", "L’entraide entre apprenants."]]]]
  ], "Choisissez un levier.");
  etapes($("#ex"), [
    ["Formation initiale : 2 jours en présentiel", "<ul><li><b>Jour 1</b> : repères nutritionnels, besoins des enfants de 6-11 ans, organisation des repas.</li><li><b>Jour 2</b> : analyse de menus, construction d’un menu équilibré, ateliers.</li><li><b>Remis</b> : livret, fiches « repères par âge », exemples de menus.</li></ul>"],
    ["Juste après : les ressources", "<p>Plateforme en ligne : livret et fiches en PDF, capsules vidéo de 5 minutes (« comment lire une étiquette », « éviter les déséquilibres fréquents »), quiz de révision.</p>"],
    ["À 1 mois : retour d’expérience", "<p>En visioconférence : chacun partage un menu mis en place. Discussion, conseils personnalisés.</p>"],
    ["À 3 mois : approfondir", "<ul><li>Webinaire de 1 h : ajuster les menus face aux contraintes de budget et de logistique.</li><li>Plan de menu hebdomadaire envoyé au formateur, retour écrit.</li><li>Groupe privé pour partager menus et affiches.</li></ul>"],
    ["Clôture", "<p>Questionnaire de satisfaction et d’application. Synthèse du formateur : points forts, bonnes pratiques, suggestions.</p>"]
  ], "good-f");

  puces($("#dec"), [["good-f", "", [
    ["Notions trop complexes", ["Décision", "Adapter le contenu : supports simplifiés, progression plus douce."]],
    ["Ateliers très efficaces", ["Décision", "Faire évoluer les méthodes : plus d’ateliers, moins d’exposés."]],
    ["Difficultés à appliquer", ["Décision", "Renforcer l’accompagnement : module complémentaire, atelier de rappel, ressource en ligne."]],
    ["Supports appréciés", ["Décision", "Capitaliser : un « socle de bonnes pratiques » réutilisable ailleurs."]]
  ]]], "Choisissez un constat.");
  classer($("#dec-quiz"), ["Adapter le contenu", "Changer les méthodes", "Renforcer l’accompagnement", "Capitaliser"], [
    ["Trois mois après, les cuisiniers peinent encore à appliquer", 2], ["Plusieurs participants n’ont pas compris les calculs", 0], ["Un exemple concret a plu à tous les groupes", 3], ["On retient mieux les ateliers que les exposés", 1]
  ]);
})();
