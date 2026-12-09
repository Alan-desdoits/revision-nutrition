/* Fiches bristol : Évaluer et suivre une formation (source : cours/evaluer-formation) */
Bristol.cours("evaluer-formation", [
  {
    onglet: "Pourquoi évaluer", titre: "Pourquoi évaluer",
    notes: [
      [
        { h: "Trois finalités", p: ["<b>Acquis</b> : objectifs atteints ?", "<b>Ressenti</b> : satisfaction, difficultés.", "<b>Impact</b> : pratiques changées ?"] },
      ],
      [
        { h: "En nutrition", p: ["Soignant : discours. Restauration : hygiène. Consommateur : choix.", "But : <b>amélioration continue</b>."] },
      ],
    ],
    carte: { centre: "Évaluer", branches: [
      ["Finalités", ["Acquis", "Ressenti", "Impact"]],
      ["Publics", ["Soignants", "Restauration", "Consommateurs"]],
    ] },
  },
  {
    onglet: "Les outils", titre: "Les outils",
    notes: [
      [
        { h: "Pendant", p: ["<b>Quiz</b>, observation, échanges oraux, mises en situation."] },
      ],
      [
        { h: "Après", p: ["<b>Questionnaires</b>, bilans, entretiens, suivi à distance."] },
        { h: "Indicateurs", p: ["Réussite, satisfaction, progression, application."] },
      ],
    ],
    carte: { centre: "Outils", branches: [
      ["Pendant", ["Quiz", "Observation", "Échanges", "Situations"]],
      ["Après", ["Questionnaire", "Bilan", "Entretien", "Suivi"]],
    ] },
  },
  {
    onglet: "Quatre niveaux", titre: "Quatre niveaux",
    notes: [
      [
        { h: "Court terme", p: ["<b>Acquisition</b> : ce qui est appris.", "<b>Satisfaction</b> : ce qui est ressenti, pas les acquis réels."] },
      ],
      [
        { h: "Long terme", p: ["<b>Transfert</b> : ce qui est appliqué.", "<b>Impact</b> : les résultats globaux."] },
      ],
    ],
    carte: { centre: "Niveaux", branches: [
      ["Immédiat", ["Acquisition", "Satisfaction"]],
      ["Durée", ["Transfert", "Impact"]],
    ] },
  },
  {
    onglet: "Quatre formes", titre: "Quatre formes",
    notes: [
      [
        { h: "Avant et pendant", p: ["<b>Diagnostique</b> : situer, sans sanction.", "<b>Formative</b> : suivre, ajuster."] },
      ],
      [
        { h: "À la fin", p: ["<b>Sommative</b> : vérifier les objectifs.", "<b>Certificative</b> : diplôme, titre, référentiel."] },
      ],
    ],
    carte: { centre: "Formes", branches: [
      ["Avant", ["Diagnostique"]],
      ["Pendant", ["Formative"]],
      ["Fin", ["Sommative", "Certificative"]],
    ] },
  },
  {
    onglet: "Le suivi", titre: "Après la formation",
    notes: [
      [
        { h: "Trois leviers", p: ["<b>Ressources</b> : livrets, vidéos, forum.", "<b>Sessions</b> : retour d’expérience, webinaire.", "<b>Individuel</b> : tutorat, feedback différé."] },
      ],
      [
        { h: "Exemple scolaire", p: ["2 jours en présentiel.", "<b>1 mois</b> : retour d’expérience.", "<b>3 mois</b> : webinaire, feedback.", "Clôture : questionnaire, synthèse."] },
      ],
    ],
    carte: { centre: "Suivi", branches: [
      ["Leviers", ["Ressources", "Sessions", "Individuel"]],
      ["Exemple", ["2 jours", "1 mois", "3 mois"]],
    ] },
  },
  {
    onglet: "Agir", titre: "Décider",
    notes: [
      [
        { h: "Constat et décision", p: ["Trop complexe : <b>adapter</b>.", "Ateliers efficaces : <b>changer</b> les méthodes."] },
      ],
      [
        { h: "Suite", p: ["Difficile à appliquer : <b>accompagner</b>.", "Réussites : <b>capitaliser</b>."] },
      ],
    ],
    carte: { centre: "Agir", branches: [
      ["Corriger", ["Contenu", "Méthodes"]],
      ["Prolonger", ["Accompagner", "Capitaliser"]],
    ] },
  },
]);
