/* Fiches bristol : La nutrivigilance (source : cours/nutrivigilance) */
Bristol.cours("nutrivigilance", [
  {
    onglet: "Origine et rôle", titre: "Origine et rôle",
    notes: [
      [
        { h: "Définition", p: ["<b>Détecter, évaluer, prévenir</b> les effets indésirables des aliments et compléments."] },
        { h: "Pourquoi", p: ["Automédication, nouveaux ingrédients, performance, <b>interactions</b>."] },
      ],
      [
        { h: "Trois buts", p: ["<b>Protéger</b> : détection précoce, évaluation.", "<b>Prévenir</b> : signaux faibles, aide à la décision.", "<b>Informer</b> : professionnels et public."] },
      ],
    ],
    carte: { centre: "Nutrivigilance", branches: [
      ["Causes", ["Compléments", "Nouveautés", "Interactions"]],
      ["Buts", ["Protéger", "Prévenir", "Informer"]],
    ] },
  },
  {
    onglet: "Cadre et acteurs", titre: "Cadre et acteurs",
    notes: [
      [
        { h: "Cadre", p: ["Loi du <b>30 janvier 2009</b>.", "<b>ANSES</b> : recueillir, évaluer, recommander, transmettre."] },
      ],
      [
        { h: "Acteurs", p: ["<b>Soignants</b> : déclarent, évaluent la gravité.", "<b>Consommateurs</b> : signalent en ligne.", "<b>Fabricants</b> : obligation légale.", "<b>Centres antipoison</b> : données, toxicologie."] },
      ],
    ],
    carte: { centre: "Acteurs", branches: [
      ["Pilote", ["ANSES"]],
      ["Déclarants", ["Soignants", "Consommateurs", "Fabricants"]],
      ["Réseaux", ["Centres antipoison", "Pharmacovigilance"]],
    ] },
  },
  {
    onglet: "Aliments concernés", titre: "Quatre familles",
    notes: [
      [
        { h: "Compléments", p: ["Source <b>concentrée</b>, dosée. Vitamine D, ginseng, probiotiques."] },
        { h: "Denrées enrichies", p: ["<b>Aliment courant</b> avec ajout. Lait et vitamine D, boissons énergisantes."] },
      ],
      [
        { h: "Nouveaux aliments", p: ["Avant le <b>15 mai 1997</b> : peu consommés dans l’UE. Évalués par l'<b>EFSA</b>. Noni, algues, insectes."] },
        { h: "Groupes spécifiques", p: ["Enfants, malades, femmes enceintes, sportifs."] },
      ],
    ],
    carte: { centre: "Familles", branches: [
      ["Compléments", ["Gélules", "Plantes"]],
      ["Enrichies", ["Laits", "Céréales"]],
      ["Nouveaux", ["Algues", "Insectes"]],
      ["Spécifiques", ["Infantile", "Médical"]],
    ] },
  },
  {
    onglet: "Parcours d’un signalement", titre: "Le signalement",
    notes: [
      [
        { h: "Étapes", p: ["1. <b>Déclarer</b> (6 étapes en ligne).", "2. <b>Enregistrer</b> dans la base.", "3. <b>Analyser</b> la causalité.", "4. <b>Publier</b>.", "5. <b>Gérer</b> le risque."] },
      ],
      [
        { h: "L’analyse", p: ["Dose, délai, réversibilité, interactions, vulnérabilité."] },
        { h: "Sorties", p: ["Avis, recommandation, <b>alerte</b>.", "Étiquetage, restriction, <b>retrait</b>."] },
      ],
    ],
    carte: { centre: "Signalement", branches: [
      ["Recueil", ["Déclarer", "Enregistrer"]],
      ["Analyse", ["Dose", "Délai", "Interactions"]],
      ["Décision", ["Avis", "Alerte", "Retrait"]],
    ] },
  },
  {
    onglet: "Cas concrets", titre: "Cas concrets",
    notes: [
      [
        { h: "Plantes et produits", p: ["<b>Levure de riz rouge</b> : monacoline K, foie et muscles.", "<b>Kava, consoude</b> : foie.", "<b>Boissons énergisantes</b> : cœur, sommeil, anxiété."] },
      ],
      [
        { h: "Interactions", p: ["<b>Millepertuis</b> : contraceptifs, anticoagulants.", "<b>Pamplemousse</b> : statines, antihypertenseurs."] },
        { h: "Excès", p: ["Vitamine A : os, foie. Vitamine D : calcium, reins. Fer : foie."] },
      ],
    ],
    carte: { centre: "Risques", branches: [
      ["Foie", ["Riz rouge", "Kava", "Consoude"]],
      ["Interactions", ["Millepertuis", "Pamplemousse"]],
      ["Excès", ["Vitamine A", "Vitamine D", "Fer"]],
    ] },
  },
]);
