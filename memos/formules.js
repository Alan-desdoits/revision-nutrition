/* Mémo de révision imprimé : Formules du cas client (source : cours/formules, formules des cours Déterminants et besoins, Macronutriments, Plans et menus, Composition des repas, Hors périmètre, Publics spécifiques)
   Chaque formule est dans f : [libellé, formule] ou formule seule, rendue en tableau à deux colonnes. */
Fiches.memo([
  {
    onglet: "Toutes les formules",
    blocs: [
      { t: "L’énergie", k: "ink", f: [
        ["Métabolisme de base", "MB (MJ) = 0,963 × poids<sup>0,48</sup> × taille<sup>0,50</sup> × âge<sup>−0,13</sup><small>femme ; homme : 1,083</small>"],
        ["En kcal", "1 MJ ≈ 239 kcal<small>1 kcal = 4,184 kJ</small>"],
        ["Dépense journalière", "DEJ = MB × NAP<small>NAP de 1,4 à 2</small>"],
      ] },
      { t: "Les macronutriments", k: "pro", f: [
        ["Protéines", "Protéines (g) = poids × coefficient<small>× 4 kcal/g</small>"],
        ["Lipides", "Lipides (kcal) = DEJ × %<small>÷ 9 kcal/g</small>"],
        ["Glucides", "Glucides (kcal) = DEJ − protéines − lipides<small>÷ 4 kcal/g</small>"],
      ] },
      { t: "La ration, les repas, le corps", k: "ink", f: [
        ["Ration", "kJ = P × 17 + L × 38 + G × 17 (+ fibres × 8)<small>kcal = kJ ÷ 4,18</small>"],
        ["Repas", "Repas (kcal) = DEJ × part du repas"],
        ["IMC", "IMC = poids ÷ taille<sup>2</sup><small>kg, m</small>"],
        ["Eau du nourrisson", "Eau (mL/j) = poids × 150 mL/kg<small>à la naissance</small>"],
      ] },
    ],
  },
  {
    onglet: "La démarche",
    blocs: [
      { t: "L’ordre d’un cas client", k: "ink", list: ["1. Recueillir âge, sexe, poids, taille, activité.", "2. Calculer le <b>métabolisme de base</b> (Black et al.), puis le passer en kcal.", "3. Choisir le <b>NAP</b> et calculer la <b>DEJ</b>.", "4. Couvrir d’abord les <b>protéines</b>, puis les <b>lipides</b>, compléter avec les <b>glucides</b>.", "5. Vérifier une ration en kJ puis en kcal, et répartir l’énergie entre les repas."],
        retenir: "Le résultat est un repère autour duquel construire l’accompagnement, pas un objectif strict." },
      { t: "Exemple du cours (Déterminants et besoins)", k: "ink", p: ["Femme, 40 ans, 70 kg, 1,65 m, travail sédentaire, marche 2 à 3 fois par semaine : NAP <b>1,5</b>."] },
    ],
  },
  {
    onglet: "L’énergie",
    blocs: [
      { t: "Métabolisme de base (Black et al.)", k: "ink", f: [["Femme", "MB (MJ) = 0,963 × poids<sup>0,48</sup> × taille<sup>0,50</sup> × âge<sup>−0,13</sup>"], ["Homme", "MB (MJ) = 1,083 × poids<sup>0,48</sup> × taille<sup>0,50</sup> × âge<sup>−0,13</sup>"]],
        p: ["Poids en kg, taille en m, âge en années.", "Exemple : ≈ 5,8 MJ (calcul exact 5,89 MJ)."] },
      { t: "Passer en kcal", k: "ink", f: ["1 MJ ≈ 239 kcal"], kv: [["1 kcal", "4,184 kJ = 0,00418 MJ"], ["Exemple", "5,8 MJ ≈ 1 385 kcal"]] },
      { t: "Dépense énergétique journalière", k: "ink", f: ["DEJ = MB × NAP"],
        table: [["Activité", "NAP"], ["Sédentaire", "1,4"], ["Travail sédentaire, activité légère mais régulière (exemple du cours)", "1,5"], ["NAP moyen du cours", "1,63"], ["Sport dense, travail actif debout", "2"]],
        kv: [["Exemple", "1 385 × 1,5 ≈ 2 080 kcal"], ["Enfant, ado", "besoin = MB + activité physique + ≈ 1 % pour la croissance (Publics spécifiques)"]] },
    ],
  },
  {
    onglet: "Les macronutriments",
    blocs: [
      { t: "Protéines d’abord", k: "pro", f: ["Protéines (g) = poids × coefficient<small>puis × 4 kcal/g</small>"],
        table: [["Profil", "g/kg/j"], ["Adulte", "0,8 à 1,2"], ["Enfant, ado", "1 à 1,5"], ["Personne âgée", "1 à 1,2"], ["Sportif", "1,2 à 2"]],
        kv: [["Exemple", "70 × 1,2 = 84 g, soit 336 kcal"]] },
      { t: "Puis les lipides", k: "lip", f: ["Lipides (kcal) = DEJ × %<small>puis ÷ 9 kcal/g</small>"],
        p: ["Repère : 35 à 40 % de la DEJ (Déterminants et besoins) ; 30 à 35 % dans le cours Macronutriments."],
        kv: [["Exemple", "2 080 × 35 % = 728 kcal, soit 81 g"]] },
      { t: "Glucides par différence", k: "glu", f: ["Glucides (kcal) = DEJ − protéines − lipides<small>puis ÷ 4 kcal/g</small>"],
        p: ["Repère : 40 à 55 % de l’AET."],
        kv: [["Exemple", "2 080 − 1 064 = 1 016 kcal, soit 254 g"]],
        retenir: "4 kcal/g pour les protéines et les glucides, 9 kcal/g pour les lipides." },
    ],
  },
  {
    onglet: "La ration et les repas",
    blocs: [
      { t: "Énergie d’une ration", k: "ink", f: ["kJ = protéines × 17 + lipides × 38 + glucides × 17 (+ fibres × 8)", "kcal = kJ ÷ 4,18"],
        p: ["Nutriments en grammes. On compare ensuite à la DEJ et aux repères en % de l’AET."] },
      { t: "Répartir dans la journée", k: "ink", f: ["Repas (kcal) = DEJ × part du repas"],
        table: [["Repas", "Plans et menus", "Composition des repas", "Pour 2 000 kcal (Plans et menus)"], ["Petit-déjeuner", "20 à 25 %", "15 à 20 %", "400 à 500 kcal"], ["Déjeuner", "35 à 40 %", "40 à 45 %", "700 à 800 kcal"], ["Collation", "5 à 10 %", "–", "100 à 200 kcal"], ["Dîner", "30 à 35 %", "35 à 40 %", "600 à 700 kcal"]] },
    ],
  },
  {
    onglet: "Le corps et les publics",
    blocs: [
      { t: "Indice de masse corporelle", k: "ink", f: ["IMC = poids ÷ taille<sup>2</sup><small>kg, m</small>"],
        p: ["Exemple : 70 ÷ 1,7<sup>2</sup> = 24,2. Il ignore l’activité."],
        table: [["Classe", "IMC"], ["Insuffisance pondérale", "moins de 16,5"], ["Maigreur", "16,5 à 18,49"], ["Corpulence normale", "18,5 à 24,99"], ["Surpoids", "25 à 29,99"], ["Obésité stade 1", "30 à 34,99"], ["Obésité stade 2", "35 à 39,99"], ["Obésité stade 3 (morbide)", "plus de 40"]] },
      { t: "Eau du nourrisson", k: "eau", f: ["Eau (mL/j) = poids × 150 mL/kg<small>à la naissance</small>"],
        kv: [["Avant 6 mois", "120 mL/kg/j, couverts par le lait"], ["Exemple", "6 kg × 120 ≈ 720 mL"]] },
    ],
  },
  {
    onglet: "Cas corrigés : Bernard et Joana",
    blocs: [
      { t: "La méthode en kJ", k: "ink", f: ["AET = DEJ = MB × NAP", "Grammes = AET × % ÷ kJ par gramme"],
        p: ["Protéines 10 à 20 %, lipides 35 à 40 %, glucides 40 à 55 % dont 10 % de produits sucrés. 17 kJ/g pour les protéines et les glucides, 38 kJ/g pour les lipides."] },
      { t: "Bernard", k: "ink", p: ["42 ans, 1,85 m, 78 kg, comptable sans activité physique : NAP <b>1,4</b>."],
        kv: [["MB", "1,083 × 78<sup>0,48</sup> × 1,85<sup>0,50</sup> × 42<sup>−0,13</sup> = 7,33 MJ"], ["DEJ", "7,33 × 1,4 = 10,262 MJ, soit <b>10 262 kJ</b>"], ["Protéines", "1 026,2 à 2 052,4 kJ ÷ 17 = <b>60,4 à 120,7 g</b> ; au poids, 0,83 × 78 = 64,7 g"], ["Lipides", "3 591,7 à 4 104,8 kJ ÷ 38 = <b>94,5 à 108 g</b>"], ["Glucides", "4 104,8 à 5 644,1 kJ ÷ 17 = <b>241,5 à 332 g</b>, dont 60,4 g de produits sucrés"]] },
      { t: "Joana", k: "ink", p: ["25 ans, 1,68 m, 56 kg, étudiante, sport 2 à 3 fois par semaine : NAP <b>1,5</b>."],
        kv: [["MB", "0,963 × 56<sup>0,48</sup> × 1,68<sup>0,50</sup> × 25<sup>−0,13</sup> = 5,67 MJ"], ["DEJ", "5,67 × 1,5 = 8,505 MJ, soit <b>8 505 kJ</b>"], ["Protéines", "850,5 à 1 701 kJ ÷ 17 = <b>50 à 100,1 g</b> ; au poids, 0,83 × 56 = 46,5 g"], ["Lipides", "2 976,8 à 3 402 kJ ÷ 38 = <b>78,3 à 89,5 g</b>"], ["Glucides", "3 402 à 4 677,8 kJ ÷ 17 = <b>200,1 à 275,2 g</b>, dont 50 g de produits sucrés"]] },
    ],
  },
  {
    onglet: "La ration de Bernard",
    blocs: [
      { t: "La ration et sa répartition", k: "ink", table: [["Aliment (g)", "Jour", "Protéines", "Lipides", "Glucides", "P.-déj.", "Déjeuner", "Dîner"], ["Lait ½ écrémé", "250", "8", "4", "11,5", "125", "125", "–"], ["Fromage", "40", "8", "8,8", "–", "–", "–", "40"], ["VPO", "200", "36", "20", "–", "–", "150", "50"], ["Pain", "125", "10", "1,25", "70", "80", "20", "25"], ["Produits céréaliers", "120", "12", "–", "90", "20", "40", "60"], ["Légumes", "450", "4,5", "–", "22,5", "–", "200", "250"], ["Fruits", "300", "–", "–", "36", "75", "150", "75"], ["Beurre", "25", "–", "20,5", "–", "10", "10", "5"], ["Huile", "50", "–", "50", "–", "10", "15", "25"], ["Produits sucrés", "60", "–", "–", "60", "20", "20", "20"], ["<b>Total (g)</b>", "1 620", "<b>78,5</b>", "<b>104,55</b>", "<b>290</b>", "", "", ""], ["<b>Total (kJ)</b>", "10 237,4", "1 334,5", "3 972,9", "4 930", "", "", ""], ["<b>% de l’AET</b>", "100 %", "13,04 %", "38,8 %", "48,16 %", "20 à 25 %", "35 à 40 %", "35 à 40 %"], ["<b>Total (kcal)</b>", "2 449,1", "319,2", "950,5", "1 179,4", "", "", ""]],
        retenir: "La ration couvre le besoin (10 237 kJ pour 10 262) et les trois macronutriments sont dans les repères." },
      { t: "Deux menus", k: "ink", table: [["Repas", "Menu 1", "Menu 2"], ["Petit-déjeuner", "1 yaourt, muesli, pain et beurre, 1 kiwi, 1 thé ou 1 café", "Riz au lait, pain grillé avec beurre de cacahuète, ½ banane, 1 thé ou 1 café"], ["Déjeuner", "Poulet aux champignons à la crème, pâtes, pain, 1 pomme, 1 yaourt aux fruits", "Poisson en papillote, gratin de légumes et quinoa, 1 poire, pain, 1 panna cotta"], ["Dîner", "Chakchouka (tomate, oignon, œuf, feta), riz, pain, 1 clémentine, 2 carrés de chocolat", "Salade composée (mozzarella, jambon sec, croûtons de pain, boulgour, légumes crus, assaisonnement), 3 prunes, 2 carrés de chocolat"]] },
    ],
  },
]);
