/* Fiches bristol : Les troubles du comportement alimentaire (source : cours/tca) */
Bristol.cours("tca", [
  {
    onglet: "Comprendre", titre: "Comprendre les TCA",
    notes: [
      [
        { h: "Définition", p: ["Problèmes <b>persistants</b> : alimentation, santé, vie psychosociale.", "Une <b>maladie</b>, pas un manque de volonté."] },
      ],
      [
        { h: "Origines", p: ["<b>Familiales</b>, <b>psychologiques</b>, <b>socioculturelles</b>, physiques."] },
        { h: "Limite", p: ["Le conseiller ne suit pas : il <b>repère et oriente</b>."] },
      ],
    ],
    carte: { centre: "Les TCA", branches: [
      ["Origines", ["Famille", "Psychologie", "Société"]],
      ["Rôle", ["Repérer", "Écouter", "Orienter"]],
    ] },
  },
  {
    onglet: "La bonne posture", titre: "Parler et orienter",
    notes: [
      [
        { h: "Valeurs", p: ["<b>Non-jugement</b>, <b>empathie</b>.", "Questions <b>ouvertes</b> : « Comment vous sentez-vous ? »"] },
        { h: "Alerte", p: ["« Pour me consoler, je mange. »"] },
      ],
      [
        { h: "Orienter", p: ["Jeunes : <b>pédopsychiatre</b>, pédiatre.", "Adultes : généraliste, <b>psychiatre</b>, spécialiste.", "Ambulatoire d’abord."] },
      ],
    ],
    carte: { centre: "Posture", branches: [
      ["Dire", ["Questions ouvertes", "Sans juger"]],
      ["Éviter", ["Suggérer", "Conseiller trop vite"]],
      ["Orienter", ["Jeune", "Adulte"]],
    ] },
  },
  {
    onglet: "Les sept TCA", titre: "Les sept TCA",
    notes: [
      [
        { h: "Poids et crises", p: ["<b>Anorexie</b> : restriction.", "<b>Boulimie</b> : crises, compensations.", "<b>Hyperphagie</b> : crises seules."] },
      ],
      [
        { h: "Autres", p: ["<b>PICA</b> : non comestible.", "<b>Mérycisme</b> : régurgitation.", "<b>ARFID</b> : évitement.", "<b>Orthorexie</b> : obsession du sain."] },
      ],
    ],
    carte: { centre: "TCA", branches: [
      ["Restriction", ["Anorexie", "ARFID", "Orthorexie"]],
      ["Crises", ["Boulimie", "Hyperphagie"]],
      ["Autres", ["PICA", "Mérycisme"]],
    ] },
  },
  {
    onglet: "L’anorexie mentale", titre: "L’anorexie mentale",
    notes: [
      [
        { h: "Trois A", p: ["<b>Anorexie</b>, <b>amaigrissement</b>, <b>aménorrhée</b>."] },
        { h: "Diagnostic médical", p: ["IMC sous <b>17,5</b> (adulte)."] },
        { h: "Signes", p: ["Froid, pâleur, rituels, isolement."] },
      ],
      [
        { h: "Facteurs", p: ["Prédisposants, précipitants, renforçants."] },
        { h: "Conséquences", p: ["Cœur, os, dents, cerveau, estime de soi."] },
        { h: "Chiffres", p: ["Surtout femmes de <b>15 à 19 ans</b>. Vie entière : <b>2,2 %</b>."] },
      ],
    ],
    carte: { centre: "Anorexie", branches: [
      ["Trois A", ["Anorexie", "Amaigrissement", "Aménorrhée"]],
      ["Risques", ["Cœur", "Os", "Carences"]],
      ["Image", ["Perçue", "Ressentie", "Cachée"]],
    ] },
  },
  {
    onglet: "Boulimie et hyperphagie", titre: "Boulimie et hyperphagie",
    notes: [
      [
        { h: "Boulimie", p: ["Crises <b>+ compensations</b>.", "2 par semaine, <b>3 mois</b>.", "Risques : dents, cœur, œsophage, suicide."] },
      ],
      [
        { h: "Hyperphagie boulimique", p: ["Crises <b>sans compensation</b>.", "2 jours par semaine, <b>6 mois</b>.", "Restriction, compulsion, culpabilité.", "Soins : TCC, nutrition, médecin."] },
      ],
    ],
    carte: { centre: "Crises", branches: [
      ["Boulimie", ["Compensations", "3 mois"]],
      ["Hyperphagie", ["Sans compensation", "6 mois"]],
      ["Commun", ["Perte de contrôle", "Honte"]],
    ] },
  },
  {
    onglet: "L’orthorexie", titre: "L’orthorexie",
    notes: [
      [
        { h: "Définition", p: ["Obsession de manger <b>sain</b>, sans raison médicale."] },
        { h: "Différence", p: ["Orthorexie : <b>qualité</b>. Anorexie : <b>quantité</b>."] },
      ],
      [
        { h: "Repérer", p: ["Test de <b>Bratman</b>."] },
        { h: "Conséquences", p: ["Isolement, carences, digestion."] },
        { h: "Prévenir", p: ["Alimentation équilibrée et raisonnée."] },
      ],
    ],
    carte: { centre: "Orthorexie", branches: [
      ["Obsession", ["Qualité", "Contrôle"]],
      ["Risques", ["Isolement", "Carences"]],
      ["Repérage", ["Bratman"]],
    ] },
  },
]);
