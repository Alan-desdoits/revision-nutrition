/* Fiches bristol : Les projets alimentaires territoriaux (source : cours/projets-territoire) */
Bristol.cours("projets-territoire", [
  {
    onglet: "Pourquoi les PAT", titre: "Pourquoi les PAT",
    notes: [
      [
        { h: "Définition", p: ["<b>Relocaliser</b> agriculture et alimentation avec les acteurs du territoire. Loi d’avenir pour l’agriculture, <b>2014</b>."] },
        { h: "Constats", p: ["Fermes qui disparaissent, importations, gaspillage, accès inégal.", "Climat, biodiversité, carbone."] },
      ],
      [
        { h: "Quatre objectifs", p: ["<b>Circuits courts</b>.", "<b>Installer</b> des agriculteurs.", "Réduire le <b>gaspillage</b>.", "Améliorer l'<b>accès</b> à une alimentation saine."] },
        { h: "Échelle", p: ["De la commune à la région."] },
      ],
    ],
    carte: { centre: "Le PAT", branches: [
      ["Constats", ["Fermes", "Importations", "Gaspillage", "Accès"]],
      ["Attentes", ["Transparence", "Juste prix"]],
      ["Objectifs", ["Circuits courts", "Installer", "Moins gaspiller", "Accès"]],
    ] },
  },
  {
    onglet: "Les acteurs", titre: "Qui porte un PAT",
    notes: [
      [
        { h: "Démarche", p: ["<b>Locale et volontaire</b>, non imposée par l’État."] },
        { h: "Acteurs", p: ["<b>Collectivités</b> : coordonner, financer.", "<b>Agriculteurs, entreprises</b> : produire, connaître le terrain.", "<b>Associations</b> : relayer, sensibiliser.", "<b>Habitants</b> : participer."] },
      ],
      [
        { h: "Le PNA", p: ["Programme national pour l’alimentation : <b>reconnaît et soutient</b> les PAT.", "Axes : accès pour tous, circuits courts, gastronomie et éducation."] },
      ],
    ],
    carte: { centre: "Les acteurs", branches: [
      ["Locaux", ["Collectivités", "Agriculteurs", "Associations", "Habitants"]],
      ["National", ["PNA", "Appels à projets"]],
    ] },
  },
  {
    onglet: "Monter un PAT", titre: "Monter un PAT",
    notes: [
      [
        { h: "Quatre étapes", p: ["1. <b>Diagnostic</b> : atouts et fragilités.", "2. <b>Mobiliser</b> les acteurs.", "3. <b>Stratégie</b> commune.", "4. <b>Mettre en œuvre</b>, suivre, ajuster."] },
      ],
      [
        { h: "Deux niveaux", p: ["<b>Niveau 1</b>, émergent : stratégie, premières actions, ≈ 3 ans.", "<b>Niveau 2</b>, opérationnel : intégré, suivi, évalué, aide renforcée possible."] },
        { h: "Actions", p: ["Écoles, jardins, marchés, plateformes."] },
      ],
    ],
    carte: { centre: "Monter", branches: [
      ["Étapes", ["Diagnostic", "Mobiliser", "Stratégie", "Suivre"]],
      ["Niveau 1", ["Émergent", "3 ans"]],
      ["Niveau 2", ["Opérationnel", "Évalué"]],
    ] },
  },
  {
    onglet: "Financer et évoluer", titre: "Financer et évoluer",
    notes: [
      [
        { h: "Quatre sources", p: ["<b>Europe</b> : FEADER (LEADER), FEDER.", "<b>État, collectivités</b> : subventions, PNA, ADEME.", "<b>Privé</b> : fondations, entreprises.", "<b>Propres</b> : manifestations, services.", "État : <b>10 millions d’euros</b> en 2025."] },
      ],
      [
        { h: "Évolution", p: ["<b>2014</b> : création.", "<b>2021</b> : essor après le Covid-19.", "<b>2024</b> : critères du niveau 2 revus.", "<b>2025</b> : 11 PAT de plus."] },
        { h: "Outils", p: ["France PAT, réseaux régionaux."] },
      ],
    ],
    carte: { centre: "Financer", branches: [
      ["Public", ["Europe", "État", "Collectivités"]],
      ["Autre", ["Privé", "Ressources propres"]],
      ["Dates", ["2014", "2021", "2024", "2025"]],
    ] },
  },
  {
    onglet: "Sur le terrain", titre: "Trois exemples",
    notes: [
      [
        { h: "Mouans-Sartoux", p: ["≈ 10 000 habitants. Cantine <b>100 % bio et locale</b>, régie agricole.", "≈ <b>87 %</b> des familles ont changé.", "Axes : installer, économie, sensibiliser, recherche, diffuser."] },
      ],
      [
        { h: "Tarn-Agout", p: ["Plan <b>2024-2029</b> : cantines, ruches, défis bas carbone.", "Niveau 1 en 2021, niveau 2 en 2024."] },
        { h: "Cœur de Flandre", p: ["Niveau 2 fin 2024. <b>Toile de la transition</b> : carte interactive des acteurs."] },
      ],
    ],
    carte: { centre: "Exemples", branches: [
      ["Mouans-Sartoux", ["100 % bio local", "87 % des familles"]],
      ["Tarn-Agout", ["Cantines", "Ruches", "Défis"]],
      ["Cœur de Flandre", ["Carte interactive"]],
    ] },
  },
]);
