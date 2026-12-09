/* Fiches bristol : L’alimentation du sportif (source : cours/sportif) */
Bristol.cours("sportif", [
  {
    onglet: "Bases", titre: "Le sportif et ses objectifs",
    notes: [
      [
        { h: "Quatre objectifs", p: ["<b>Couvrir</b> les besoins, <b>optimiser</b> la performance, <b>protéger</b> la santé, <b>maintenir</b> la composition corporelle."] },
        { h: "OMS", p: ["Moyenne : <b>2 à 5 h</b>/semaine. Soutenue : <b>1 h 30 à 2 h 30</b>. Renforcement : <b>2 fois</b>."] },
      ],
      [
        { h: "Disciplines", p: ["Endurance : <b>60–70 %</b> ou <b>80–90 %</b> de la FC max.", "Force et puissance : masse progressive, protéines.", "Vitesse : court, vite anaérobie.", "Souplesse : amplitude."] },
      ],
    ],
    carte: { centre: "Sportif", branches: [
      ["Objectifs", ["Couvrir", "Optimiser", "Protéger", "Maintenir"]],
      ["Disciplines", ["Endurance", "Force", "Vitesse", "Souplesse"]],
      ["Trio", ["Alimentation", "Hydratation", "Repos"]],
    ] },
  },
  {
    onglet: "Énergie du muscle", titre: "L’énergie du muscle",
    notes: [
      [
        { h: "Deux milieux", p: ["<b>Aérobie</b> : oxygène, glucides puis lipides.", "<b>Anaérobie</b> : sans oxygène, glucose, <b>lactates</b>."] },
      ],
      [
        { h: "Réserves", p: ["Muscle : <b>200 à 250 g</b>. Foie : <b>≈ 100 g</b>. Sang : <b>5 à 7 g</b>."] },
        { h: "Limite", p: ["Glycogène musculaire épuisé après <b>2 h</b>."] },
      ],
    ],
    carte: { centre: "ATP", branches: [
      ["Aérobie", ["Endurance", "Glucides", "Lipides"]],
      ["Anaérobie", ["Force", "Glucose", "Lactates"]],
      ["Glycogène", ["Muscle", "Foie"]],
    ] },
  },
  {
    onglet: "Hydratation", titre: "S’hydrater",
    notes: [
      [
        { h: "Seuils", p: ["<b>1 %</b> perdu = <b>10 %</b> de performance en moins.", "Dès <b>5 %</b> : aiguë. Jusqu’à <b>3 L/h</b> perdus."] },
        { h: "Double pesée", p: ["Boire <b>1,5 à 2 fois</b> la perte."] },
      ],
      [
        { h: "Autour de l’effort", p: ["Avant : 2 à 3 verres. Pendant : <b>500 mL</b> par demi-heure. Après : 500 mL bicarbonatée."] },
        { h: "Boisson, 1 L", p: ["20 g : <b>150 + 850 mL</b>, 1 g de sel.", "60 g : <b>400 + 600 mL</b>, 1 g de sel."] },
      ],
    ],
    carte: { centre: "Hydratation", branches: [
      ["Avant", ["2 à 3 verres"]],
      ["Pendant", ["500 mL par demi-heure", "Boisson si plus d’1 h"]],
      ["Après", ["Double pesée", "Bicarbonates"]],
      ["À éviter", ["Énergisantes", "Alcool"]],
    ] },
  },
  {
    onglet: "Besoins", titre: "Les besoins selon le sport",
    notes: [
      [
        { h: "Protéines, g/kg", p: ["Endurance : <b>1 à 1,2</b>.", "Force : <b>1,4 à 1,6</b>.", "Prise de masse : <b>1,8 à 2</b>."] },
      ],
      [
        { h: "Glucides, % AET", p: ["Général : <b>50–60</b>. Endurance : <b>50–70</b>. Force et masse : <b>45–50</b>."] },
        { h: "Micronutriments", p: ["Vitamine D, fer, selon un <b>bilan</b>."] },
      ],
    ],
    carte: { centre: "Besoins", branches: [
      ["Protéines", ["Structure", "Muscle"]],
      ["Glucides", ["Énergie", "Glycogène"]],
      ["Lipides", ["Réserve", "Chaleur"]],
      ["Bilan", ["Vitamine D", "Fer"]],
    ] },
  },
  {
    onglet: "Avant et après", titre: "Autour de l’effort",
    notes: [
      [
        { h: "Avant", p: ["Jours avant : moins de fibres, plus de glucides.", "Dernier repas : <b>3 h avant</b>, peu de lipides."] },
      ],
      [
        { h: "Après", p: ["0 : eau bicarbonatée. <b>30 min</b> : jus. <b>1 h</b> : laitage. <b>1 h 30</b> : eau peu minéralisée."] },
        { h: "Repas suivant", p: ["Glucides <b>60–65 %</b>, alcalinisant."] },
      ],
    ],
    carte: { centre: "Effort", branches: [
      ["Avant", ["Protéines", "Féculent raffiné", "Sucre rapide"]],
      ["Après", ["Eau", "Jus", "Laitage", "Eau"]],
      ["24 h", ["2,5 à 3 L"]],
    ] },
  },
  {
    onglet: "Blessures", titre: "Prévenir les blessures",
    notes: [
      [
        { h: "Troubles", p: ["<b>Crampes</b> : eau, minéraux, glucides.", "<b>Tendinites</b> : eau, oméga-3.", "<b>Fracture</b> : 6 à 12 semaines.", "<b>Digestif</b> : repas 3 h avant."] },
      ],
      [
        { h: "Fer", p: ["Héminique : <b>15–35 %</b>. Non héminique : <b>2–10 %</b>.", "Sportif : jusqu’à <b>16 mg</b> (H), <b>25 mg</b> (F)."] },
        { h: "Os", p: ["Calcium : <b>1 g/jour</b>, vitamine D."] },
      ],
    ],
    carte: { centre: "Blessures", branches: [
      ["Muscle", ["Crampes", "Minéraux"]],
      ["Tendon", ["Oméga-3", "Repos"]],
      ["Sang", ["Fer", "Vitamine C"]],
      ["Os", ["Calcium", "Vitamine D"]],
    ] },
  },
  {
    onglet: "Régimes", titre: "Régimes particuliers",
    notes: [
      [
        { h: "Végétarien", p: ["Protéines, fer, calcium à remplacer.", "<b>2/3</b> céréales, <b>1/3</b> légumineuses."] },
        { h: "Végétalien", p: ["<b>B12</b> toujours supplémentée, bilan annuel."] },
      ],
      [
        { h: "Lactose", p: ["Déficit en <b>lactase</b>. Pâtes dures possibles."] },
        { h: "Gluten", p: ["Éviction totale : blé, avoine, seigle, orge, triticale."] },
      ],
    ],
    carte: { centre: "Régimes", branches: [
      ["Végétarien", ["Complémentarité", "Fer + vitamine C"]],
      ["Végétalien", ["B12", "Calcium enrichi"]],
      ["Intolérances", ["Lactose", "Gluten"]],
    ] },
  },
  {
    onglet: "Recettes", titre: "Cinq recettes",
    notes: [
      [
        { h: "Végétariennes", p: ["Courgettes farcies au soja.", "Lentilles corail au lait de coco.", "Boules aux abricots secs."] },
      ],
      [
        { h: "Végétaliennes", p: ["Gratin de quinoa aux épinards.", "Petit épeautre, crème de légumes verts."] },
      ],
    ],
    carte: { centre: "Recettes", branches: [
      ["Végétariennes", ["Courgettes, soja", "Lentilles, riz", "Abricots, cajou"]],
      ["Végétaliennes", ["Quinoa, épinards", "Épeautre, pois"]],
    ] },
  },
]);
