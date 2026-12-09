/* Fiches bristol : Analyser les besoins en formation (source : cours/besoins-formation) */
Bristol.cours("besoins-formation", [
  {
    onglet: "Comprendre les besoins", titre: "Comprendre les besoins",
    notes: [
      [
        { h: "Définition", p: ["<b>Recueillir et interpréter</b> pour savoir quoi faire apprendre."] },
        { h: "Enjeux", p: ["Efficacité <b>pédagogique</b>, <b>ressources</b> optimisées."] },
      ],
      [
        { h: "Trois niveaux", p: ["<b>Individuel</b> : acquis et poste.", "<b>Équipe</b> : coordination, cohérence.", "<b>Organisation</b> : stratégie, contraintes."] },
      ],
    ],
    carte: { centre: "Besoins", branches: [
      ["Enjeux", ["Efficacité", "Ressources"]],
      ["Niveaux", ["Individuel", "Équipe", "Organisation"]],
    ] },
  },
  {
    onglet: "Recueillir", titre: "Quatre méthodes",
    notes: [
      [
        { h: "Interroger", p: ["<b>Entretiens</b> : freins, motivation.", "<b>Questionnaires</b> : beaucoup de réponses, tendances."] },
      ],
      [
        { h: "Regarder", p: ["<b>Observation</b> : prévu et réel.", "<b>Analyse de poste</b> : tâches, compétences."] },
        { h: "Croiser", p: ["Stratégie, règles, recommandations, métiers."] },
      ],
    ],
    carte: { centre: "Recueil", branches: [
      ["Interroger", ["Entretiens", "Questionnaires"]],
      ["Regarder", ["Observation", "Poste"]],
      ["Croiser", ["Stratégie", "Règles", "Métiers"]],
    ] },
  },
  {
    onglet: "Le contexte", titre: "Le contexte",
    notes: [
      [
        { h: "Règles", p: ["<b>PNNS</b>, hygiène, <b>1169/2011</b>, secteur."] },
        { h: "Public", p: ["Profil, niveau, attentes, contraintes."] },
      ],
      [
        { h: "Moyens", p: ["<b>Finances</b>, <b>temps</b>, <b>humains</b>, <b>matériel</b>.", "Peu de temps : sessions courtes, en ligne, fractionnées."] },
      ],
    ],
    carte: { centre: "Contexte", branches: [
      ["Règles", ["France", "Europe", "Secteur"]],
      ["Public", ["Profil", "Niveau", "Attentes"]],
      ["Moyens", ["Budget", "Temps", "Matériel"]],
    ] },
  },
  {
    onglet: "Diagnostic", titre: "Le diagnostic",
    notes: [
      [
        { h: "Deux besoins", p: ["<b>Exprimé</b> : souhaité. <b>Réel</b> : nécessaire."] },
        { h: "Priorités", p: ["<b>Urgence</b>, <b>impact</b>, <b>faisabilité</b>."] },
      ],
      [
        { h: "Écart de compétences", p: ["1. Attendues.", "2. Actuelles.", "3. Comparer.", "4. Mesurer : rappel ou <b>formation</b>."] },
      ],
    ],
    carte: { centre: "Diagnostic", branches: [
      ["Trier", ["Exprimé", "Réel"]],
      ["Classer", ["Urgence", "Impact", "Faisabilité"]],
      ["Écart", ["Attendu", "Actuel"]],
    ] },
  },
  {
    onglet: "Objectifs", titre: "Les objectifs",
    notes: [
      [
        { h: "SMART", p: ["<b>S</b>pécifique, <b>M</b>esurable, <b>A</b>tteignable, <b>R</b>éaliste, <b>T</b>emporellement défini."] },
      ],
      [
        { h: "Général", p: ["Former à une alimentation durable et équilibrée."] },
        { h: "Opérationnel", p: ["Un <b>verbe d’action</b> : identifier, élaborer, appliquer."] },
      ],
    ],
    carte: { centre: "Objectifs", branches: [
      ["SMART", ["Spécifique", "Mesurable", "Atteignable", "Réaliste", "Temporel"]],
      ["Types", ["Général", "Opérationnel"]],
    ] },
  },
]);
