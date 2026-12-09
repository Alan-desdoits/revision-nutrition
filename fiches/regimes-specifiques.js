/* Fiches bristol : Les régimes spécifiques (source : cours/regimes-specifiques) */
Bristol.cours("regimes-specifiques", [
  {
    onglet: "Panorama", titre: "Les régimes",
    notes: [
      [
        { h: "Sans viande", p: ["<b>Flexitarien</b> : limite la viande.", "<b>Pesco</b> : garde le poisson.", "<b>Végétarien</b> : garde œufs et lait."] },
      ],
      [
        { h: "Tout végétal", p: ["<b>Végétalien</b> : aucun produit animal dans l’assiette.", "<b>Végane</b> : ni cuir, ni laine, ni soie, ni miel."] },
        { h: "Confort digestif", p: ["Sans gluten, sans lactose."] },
      ],
    ],
    carte: { centre: "Régimes", branches: [
      ["Convictions", ["Végétarien", "Végétalien", "Végane"]],
      ["Digestion", ["Sans gluten", "Sans lactose"]],
    ] },
  },
  {
    onglet: "Protéines", titre: "Les protéines végétales",
    notes: [
      [
        { h: "Repère", p: ["<b>0,8 g/kg/jour</b> : 75 kg = 60 g."] },
        { h: "Équivalents, 20 à 25 g", p: ["2 gros œufs, <b>1/2 L</b> de lait, <b>100 g</b> de légumes secs crus."] },
      ],
      [
        { h: "Complémentarité", p: ["Céréales : sans <b>lysine</b>.", "Légumineuses : sans <b>méthionine</b>.", "Soja et quinoa : <b>complets</b>.", "Dans la <b>même journée</b>."] },
      ],
    ],
    carte: { centre: "Protéines", branches: [
      ["Associer", ["Céréales", "Légumes secs", "Fruits secs gras"]],
      ["Complets", ["Soja", "Quinoa"]],
      ["Digérer", ["Tremper", "Cuire", "Fibres"]],
    ] },
  },
  {
    onglet: "Au quotidien", titre: "Végétarien au quotidien",
    notes: [
      [
        { h: "Six astuces", p: ["<b>Remplacer</b>, rechercher, sortir, demander, prévoir, <b>consulter</b>."] },
      ],
      [
        { h: "Chaque repas", p: ["Protéines végétales, légumes, fruits, huile végétale."] },
        { h: "Suivi", p: ["Bilan sanguin <b>annuel</b>."] },
      ],
    ],
    carte: { centre: "Quotidien", branches: [
      ["Cuisine", ["Remplacer", "Rechercher"]],
      ["Vie sociale", ["Sortir", "Demander"]],
      ["Santé", ["Prévoir", "Consulter"]],
    ] },
  },
  {
    onglet: "Végétalisme", titre: "Le végétalisme",
    notes: [
      [
        { h: "Avantages", p: ["IMC, cholestérol, glycémie, fibres."] },
        { h: "Toujours", p: ["<b>B12</b> en supplément."] },
      ],
      [
        { h: "À surveiller", p: ["Oméga-3, fer, calcium, vitamine D, iode, zinc."] },
        { h: "Non recommandé", p: ["Grossesse, allaitement, enfants, personnes âgées ou malades."] },
      ],
    ],
    carte: { centre: "Végétalien", branches: [
      ["Plus", ["Fibres", "Antioxydants"]],
      ["Moins", ["B12", "Oméga-3", "Calcium"]],
      ["Suivi", ["Diététicien", "Bilan annuel"]],
    ] },
  },
  {
    onglet: "Transition", titre: "Passer au végétal",
    notes: [
      [
        { h: "Étapes", p: ["Viande, poisson, œufs, laitages, miel, additifs."] },
        { h: "1 œuf", p: ["Gâteau : <b>1 petite banane</b>. Quiche : <b>50 g</b> de tofu soyeux. Mousse : <b>60 mL</b> d’aquafaba."] },
      ],
      [
        { h: "Additifs animaux", p: ["E120 cochenille, E441 gélatine, E901 cire d’abeille, E913 lanoline, E1105 blanc d’œuf."] },
      ],
    ],
    carte: { centre: "Transition", branches: [
      ["Arrêter", ["Viande", "Poisson", "Œufs", "Laitages"]],
      ["Remplacer", ["Tofu", "Boissons végétales", "Aquafaba"]],
      ["Repérer", ["Additifs", "Label Végan"]],
    ] },
  },
  {
    onglet: "Sans gluten", titre: "Le gluten",
    notes: [
      [
        { h: "Céréales avec", p: ["Blé, orge, seigle, épeautre, kamut, parfois avoine."] },
        { h: "Cœliaque", p: ["<b>Auto-immune</b>, intestin abîmé, éviction <b>à vie</b>."] },
      ],
      [
        { h: "Allergie au blé", p: ["Minutes à heures, <b>choc</b> possible."] },
        { h: "Sensibilité", p: ["Pas d’anticorps, pas de lésion."] },
        { h: "Remplacer", p: ["Riz, maïs, sarrasin, pomme de terre, châtaigne."] },
      ],
    ],
    carte: { centre: "Gluten", branches: [
      ["Cœliaque", ["Gliadine", "Anticorps", "À vie"]],
      ["Allergie", ["Rapide", "Choc"]],
      ["Sensibilité", ["Sans lésion", "Débattue"]],
    ] },
  },
  {
    onglet: "Sans lactose", titre: "Le lactose",
    notes: [
      [
        { h: "Intolérance", p: ["Manque de <b>lactase</b>. Régime souvent partiel."] },
        { h: "APLV", p: ["<b>Allergie</b> aux protéines. Éviction totale."] },
      ],
      [
        { h: "Teneur", p: ["Lait : riche. Fromages frais : modérée. Pâtes molles et dures : <b>traces</b>."] },
        { h: "Penser au calcium", p: ["Eaux, noix, légumes, coquillages."] },
      ],
    ],
    carte: { centre: "Lactose", branches: [
      ["Intolérance", ["Enzyme", "Partiel"]],
      ["APLV", ["Protéines", "Total"]],
      ["Tolérer", ["Petites portions", "Associer", "Lactase"]],
    ] },
  },
  {
    onglet: "Recettes", titre: "Six recettes",
    notes: [
      [
        { h: "Végétariennes", p: ["Chakchouka, risotto aux poireaux, chili."] },
      ],
      [
        { h: "Véganes", p: ["Curry de pois chiches, mousse à l’aquafaba, quiche au soja."] },
      ],
    ],
    carte: { centre: "Recettes", branches: [
      ["Végétariennes", ["Chakchouka", "Risotto", "Chili"]],
      ["Véganes", ["Curry", "Mousse", "Quiche"]],
    ] },
  },
]);
