/* Fiches bristol : Concevoir et animer une formation (source : cours/animer-formation) */
Bristol.cours("animer-formation", [
  {
    onglet: "Le scénario", titre: "Le scénario pédagogique",
    notes: [
      [
        { h: "Progression", p: ["Du <b>général au pratique</b>.", "Séquences <b>courtes</b>.", "<b>Un objectif</b> par séquence.", "Des <b>synthèses</b>."] },
      ],
      [
        { h: "Alterner", p: ["Théorie, pratique, échanges."] },
        { h: "Durée", p: ["Apport : <b>20 à 30 min</b>, puis activité."] },
      ],
    ],
    carte: { centre: "Scénario", branches: [
      ["Progression", ["Général", "Pratique", "Synthèse"]],
      ["Apports", ["Théorie", "Pratique", "Échanges"]],
      ["Rythme", ["20 à 30 min"]],
    ] },
  },
  {
    onglet: "Les méthodes", titre: "Quatre méthodes",
    notes: [
      [
        { h: "Les méthodes", p: ["<b>Expositive</b> : transmettre.", "<b>Démonstrative</b> : montrer.", "<b>Participative</b> : échanger.", "<b>Expérientielle</b> : vivre."] },
      ],
      [
        { h: "Choisir selon", p: ["L'<b>objectif</b>, le <b>public</b>, les <b>moyens</b>.", "Débutants : apports structurés.", "Expérimentés : échanges, situations."] },
      ],
    ],
    carte: { centre: "Méthodes", branches: [
      ["Formateur", ["Expositive", "Démonstrative"]],
      ["Groupe", ["Participative", "Expérientielle"]],
      ["Critères", ["Objectif", "Public", "Moyens"]],
    ] },
  },
  {
    onglet: "Impliquer", titre: "Rendre actif",
    notes: [
      [
        { h: "Leviers", p: ["<b>Responsabiliser</b>.", "Esprit <b>critique</b>.", "Valoriser l'<b>expérience</b>.", "<b>Produire</b> ensemble."] },
      ],
      [
        { h: "Bonnes pratiques", p: ["Varier les formats.", "Temps de <b>feedback</b>.", "<b>Autonomie</b> progressive."] },
      ],
    ],
    carte: { centre: "Impliquer", branches: [
      ["Leviers", ["Rôle", "Critique", "Expérience", "Production"]],
      ["Pratiques", ["Varier", "Feedback", "Autonomie"]],
    ] },
  },
  {
    onglet: "Les supports", titre: "Les supports",
    notes: [
      [
        { h: "Courants", p: ["<b>Écrits</b> : trace durable.", "<b>Numériques</b> : visuels, dynamiques."] },
      ],
      [
        { h: "Complémentaires", p: ["<b>Concrets</b> : emballages, factices.", "<b>Audiovisuels</b> : immersion.", "<b>Réalité virtuelle</b> : essai sans risque."] },
        { h: "Piège", p: ["La <b>surcharge</b>."] },
      ],
    ],
    carte: { centre: "Supports", branches: [
      ["Courants", ["Écrits", "Numériques"]],
      ["Autres", ["Concrets", "Audiovisuels", "Virtuels"]],
    ] },
  },
  {
    onglet: "Fiche pédagogique", titre: "La fiche pédagogique",
    notes: [
      [
        { h: "Rôle", p: ["<b>Mode d’emploi</b> de la séance : préparer, garder le cap."] },
      ],
      [
        { h: "Rubriques", p: ["Objectifs, cible, durée, contenu, méthodes, supports, <b>évaluation</b>."] },
      ],
    ],
    carte: { centre: "Fiche", branches: [
      ["Cadre", ["Objectifs", "Cible", "Durée"]],
      ["Contenu", ["Notions", "Méthodes", "Supports"]],
      ["Bilan", ["Évaluation"]],
    ] },
  },
  {
    onglet: "Le jour J", titre: "Le jour J",
    notes: [
      [
        { h: "Logistique", p: ["<b>Lieu</b> : U, rangées, groupes.", "<b>Équipement</b> : test, plan B.", "<b>Temps</b> : pause toutes les <b>1 h 30</b> maximum, tampon <b>5 à 10 min</b>.", "<b>Participants</b> : accès, kit."] },
      ],
      [
        { h: "Animer", p: ["1. Créer une <b>dynamique</b>.", "2. <b>Observer</b>, s’adapter.", "3. Gérer les <b>imprévus</b>."] },
      ],
    ],
    carte: { centre: "Jour J", branches: [
      ["Préparer", ["Lieu", "Équipement", "Temps", "Participants"]],
      ["Animer", ["Dynamique", "Adaptation", "Imprévus"]],
    ] },
  },
]);
