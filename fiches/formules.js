/* Fiches bristol : Formules du cas client (source : cours/formules, formules des cours Déterminants, Plans et menus, Hors périmètre, Publics spécifiques) */
Bristol.cours("formules", [
  {
    onglet: "Énergie et macronutriments", titre: "Calculer les besoins",
    notes: [
      [
        { h: "Métabolisme de base", p: ["MB (MJ) = <b>0,963</b> × poids<sup>0,48</sup> × taille<sup>0,50</sup> × âge<sup>−0,13</sup> (femme).", "Homme : <b>1,083</b>. Poids en kg, taille en m, âge en ans (Black et al.)."] },
        { h: "En kcal", p: ["1 MJ ≈ <b>239 kcal</b> ; 1 kcal = 4,184 kJ."] },
        { h: "Dépense journalière", p: ["<b>DEJ = MB × NAP</b>, NAP de 1,4 à 2 (moyenne 1,63).", "Enfant, ado : MB + activité + ≈ 1 % pour la croissance."] },
      ],
      [
        { h: "Protéines d’abord", p: ["Poids × <b>0,8 à 1,2</b> g/kg (adulte), puis × 4 kcal/g.", "Ado 1 à 1,5 · âgé 1 à 1,2 · sportif 1,2 à 2."] },
        { h: "Puis les lipides", p: ["DEJ × <b>35 %</b>, puis ÷ 9 kcal/g."] },
        { h: "Glucides par différence", p: ["<b>DEJ − protéines − lipides</b>, puis ÷ 4 kcal/g.", "Exemple : 2 080 − 1 064 = 1 016 kcal, soit 254 g."] },
      ],
    ],
    carte: { centre: "Besoins", branches: [
      ["Énergie", ["MB : Black et al.", "1 MJ ≈ 239 kcal", "DEJ = MB × NAP"]],
      ["Protéines", ["Poids × 0,8 à 1,2", "× 4 kcal/g"]],
      ["Lipides", ["DEJ × 35 %", "÷ 9 kcal/g"]],
      ["Glucides", ["Par différence", "÷ 4 kcal/g"]],
    ] },
  },
  {
    onglet: "Ration, repas et corps", titre: "Vérifier et répartir",
    notes: [
      [
        { h: "Énergie d’une ration", p: ["kJ = P × <b>17</b> + L × <b>38</b> + G × <b>17</b> (+ fibres × 8).", "kcal = kJ ÷ 4,18."] },
        { h: "Répartir la journée", p: ["Petit-déjeuner <b>20 à 25 %</b> · déjeuner <b>35 à 40 %</b>.", "Collation 5 à 10 % · dîner 30 à 35 % (Plans et menus)."] },
      ],
      [
        { h: "IMC", p: ["<b>Poids ÷ taille²</b> (kg, m). Ex. 70 ÷ 1,7² = 24,2.", "Normal <b>18,5 à 24,99</b> · surpoids 25 à 29,99 · obésité dès 30."] },
        { h: "Eau du nourrisson", p: ["<b>150 mL/kg/j</b> à la naissance ; 120 avant 6 mois.", "6 kg ≈ 720 mL, couverts par le lait."] },
      ],
    ],
    carte: { centre: "Ajuster", branches: [
      ["Ration", ["P et G × 17 kJ", "L × 38 kJ", "kJ ÷ 4,18"]],
      ["Repas", ["Petit-déj 20 à 25 %", "Déjeuner 35 à 40 %", "Dîner 30 à 35 %"]],
      ["IMC", ["Poids ÷ taille²", "Normal 18,5 à 24,99"]],
      ["Nourrisson", ["150 mL/kg/j"]],
    ] },
  },
  {
    onglet: "Bernard et Joana", titre: "Deux cas corrigés en kJ",
    notes: [
      [
        { h: "Bernard", p: ["42 ans, 1,85 m, 78 kg, comptable : NAP 1,4.", "MB 7,33 MJ, DEJ <b>10 262 kJ</b>.", "P <b>60,4 à 120,7 g</b> · L <b>94,5 à 108 g</b> · G <b>241,5 à 332 g</b>."] },
        { h: "Joana", p: ["25 ans, 1,68 m, 56 kg, sport 2 à 3 fois par semaine : NAP 1,5.", "MB 5,67 MJ, DEJ <b>8 505 kJ</b>.", "P <b>50 à 100,1 g</b> · L <b>78,3 à 89,5 g</b> · G <b>200,1 à 275,2 g</b>."] },
      ],
      [
        { h: "La méthode", p: ["AET × % ÷ kJ/g : protéines 10 à 20 % ÷ 17, lipides 35 à 40 % ÷ 38, glucides 40 à 55 % ÷ 17.", "Produits sucrés : 10 % de l’AET."] },
        { h: "La ration de Bernard", p: ["P 78,5 g · L 104,55 g · G 290 g : <b>10 237 kJ</b>, soit 2 449 kcal.", "13 % · 38,8 % · 48,2 % de l’AET."] },
      ],
    ],
    carte: { centre: "Cas en kJ", branches: [
      ["Énergie", ["AET = DEJ = MB × NAP", "Bernard 10 262 kJ", "Joana 8 505 kJ"]],
      ["Protéines", ["10 à 20 % ÷ 17", "ou 0,83 g/kg"]],
      ["Lipides", ["35 à 40 % ÷ 38"]],
      ["Glucides", ["40 à 55 % ÷ 17", "Dont 10 % sucrés"]],
    ] },
  },
]);
