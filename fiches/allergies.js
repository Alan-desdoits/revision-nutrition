/* Fiches bristol : Allergies et intolérances alimentaires (source : cours/allergies) */
Bristol.cours("allergies", [
  {
    onglet: "Distinguer", titre: "Allergie ou intolérance",
    notes: [
      [
        { h: "Allergie", p: ["Erreur du <b>système immunitaire</b>.", "Une <b>trace</b> peut suffire.", "Danger : <b>choc anaphylactique</b>."] },
      ],
      [
        { h: "Intolérance", p: ["Difficulté à <b>digérer</b> ou métaboliser.", "Proportionnelle à la <b>dose</b>.", "Inconfort, rarement un danger."] },
        { h: "Rôle", p: ["Repérer et <b>orienter</b>."] },
      ],
    ],
    carte: { centre: "Réactions", branches: [
      ["Allergie", ["Immunité", "Trace", "Danger vital"]],
      ["Intolérance", ["Digestion", "Dose", "Inconfort"]],
    ] },
  },
  {
    onglet: "Mécanismes", titre: "Les mécanismes",
    notes: [
      [
        { h: "Sensibilisation", p: ["Premier contact : <b>IgE</b> fixées sur les <b>mastocytes</b>.", "Aucun symptôme."] },
        { h: "Déclenchement", p: ["Nouvelle ingestion : libération d’<b>histamine</b>."] },
      ],
      [
        { h: "Retardée", p: ["Lymphocytes <b>T</b>, sans IgE : heures ou jours."] },
        { h: "Croisée", p: ["Bouleau : pomme, poire, noisette.", "Arachide : soja, légumineuses."] },
        { h: "Microbiote", p: ["Flore diversifiée : <b>tolérance orale</b>."] },
      ],
    ],
    carte: { centre: "Allergie", branches: [
      ["Sensibiliser", ["IgE", "Mastocytes"]],
      ["Déclencher", ["Histamine", "Symptômes"]],
      ["Variantes", ["Retardée", "Croisée"]],
    ] },
  },
  {
    onglet: "Les signes", titre: "Les signes de l’allergie",
    notes: [
      [
        { h: "Par zone", p: ["<b>Peau</b> : urticaire, œdème de Quincke, eczéma.", "<b>Digestion</b> : vomissements, douleurs, diarrhée.", "<b>Respiration</b> : rhinite, toux, asthme."] },
      ],
      [
        { h: "Anaphylaxie", p: ["De quelques minutes à <b>1 heure</b>.", "Plusieurs organes, chute de tension.", "<b>Adrénaline</b> immédiate."] },
        { h: "Aggravent", p: ["Dose, stress, infection, effort."] },
      ],
    ],
    carte: { centre: "Signes", branches: [
      ["Localisés", ["Peau", "Digestion", "Respiration"]],
      ["Généralisés", ["Anaphylaxie", "Adrénaline"]],
      ["Retardés", ["Coliques", "Croissance"]],
    ] },
  },
  {
    onglet: "Les 14 allergènes", titre: "Les 14 allergènes",
    notes: [
      [
        { h: "Animaux", p: ["Lait, œufs, poissons, crustacés, mollusques."] },
        { h: "Végétaux", p: ["Gluten, arachides, soja, fruits à coque, céleri, moutarde, sésame, lupin."] },
        { h: "Additif", p: ["Sulfites, plus de <b>10 mg/kg</b>."] },
      ],
      [
        { h: "Disparaissent souvent", p: ["Lait (avant <b>5 ans</b>), œuf."] },
        { h: "Persistent", p: ["Arachide, fruits à coque, crustacés."] },
        { h: "Étiquette", p: ["Gras, majuscules ou couleur."] },
      ],
    ],
    carte: { centre: "14 allergènes", branches: [
      ["Animaux", ["Lait, œufs", "Poissons", "Crustacés, mollusques"]],
      ["Végétaux", ["Gluten, soja, lupin", "Arachides, fruits à coque", "Céleri, moutarde, sésame"]],
      ["Additif", ["Sulfites"]],
    ] },
  },
  {
    onglet: "Diagnostiquer l’allergie", titre: "Diagnostiquer l’allergie",
    notes: [
      [
        { h: "Interrogatoire", p: ["Lien aliment et symptômes, journal alimentaire."] },
        { h: "Prick-tests", p: ["Papule en <b>15 à 20 minutes</b>."] },
        { h: "IgE", p: ["Prise de sang."] },
      ],
      [
        { h: "Provocation orale", p: ["La <b>référence</b>, à l’hôpital."] },
        { h: "Attention", p: ["Positif = <b>sensibilisation</b>, pas toujours allergie.", "Jamais : IgG, cheveux, biorésonance."] },
      ],
    ],
    carte: { centre: "Diagnostic", branches: [
      ["Écouter", ["Interrogatoire", "Journal"]],
      ["Tester", ["Prick-tests", "IgE"]],
      ["Confirmer", ["Provocation orale"]],
    ] },
  },
  {
    onglet: "Vivre avec une allergie", titre: "Vivre avec une allergie",
    notes: [
      [
        { h: "Éviction stricte", p: ["Aliment, dérivés et <b>traces</b>.", "Caséine, lactosérum : lait. Albumine : œuf."] },
        { h: "Urgence", p: ["Stylo d’<b>adrénaline</b>, antihistaminique, corticoïde."] },
      ],
      [
        { h: "Compenser", p: ["Lait : <b>calcium, D</b>.", "Œuf : <b>protéines</b>.", "Gluten : <b>fibres, B</b>.", "Poisson : <b>oméga-3</b>."] },
        { h: "Suivi", p: ["Chaque <b>année</b>. PAI à l’école."] },
      ],
    ],
    carte: { centre: "Vivre avec", branches: [
      ["Éviter", ["Aliment", "Dérivés", "Traces"]],
      ["Compenser", ["Nutriments perdus"]],
      ["Prévoir", ["Trousse", "Entourage", "PAI"]],
    ] },
  },
  {
    onglet: "L’intolérance", titre: "L’intolérance",
    notes: [
      [
        { h: "Causes", p: ["<b>Enzyme</b> : lactase.", "<b>Bioactifs</b> : histamine, caféine, tyramine.", "<b>Additifs</b> : sulfites, glutamate."] },
      ],
      [
        { h: "Signes", p: ["Ballonnements, douleurs, diarrhée, fatigue."] },
        { h: "Maladie cœliaque", p: ["<b>Auto-immune</b> : villosités atrophiées.", "Sans gluten <b>à vie</b>."] },
      ],
    ],
    carte: { centre: "Intolérance", branches: [
      ["Enzyme", ["Lactose"]],
      ["Substances", ["Histamine", "Tyramine", "Caféine"]],
      ["Additifs", ["Sulfites", "Glutamate"]],
      ["Gluten", ["Cœliaque", "Sensibilité"]],
    ] },
  },
  {
    onglet: "Gérer l’intolérance", titre: "Gérer l’intolérance",
    notes: [
      [
        { h: "Éviction", p: ["<b>2 à 4 semaines</b>, puis réintroduire peu à peu.", "Retour des signes : <b>confirmée</b>."] },
        { h: "Tests", p: ["Lactose : <b>hydrogène</b> expiré.", "Cœliaque : anticorps, biopsie."] },
      ],
      [
        { h: "Adapter", p: ["Trouver le <b>seuil</b> de tolérance.", "Histamine : manger frais.", "Sulfites E220 à E228, glutamate E621."] },
        { h: "Confort", p: ["Fibres, eau, flore, stress."] },
      ],
    ],
    carte: { centre: "Gérer", branches: [
      ["Tester", ["Supprimer", "Observer", "Réintroduire"]],
      ["Adapter", ["Seuil", "Étiquettes"]],
      ["Confort", ["Fibres", "Eau", "Flore"]],
    ] },
  },
  {
    onglet: "Prévenir", titre: "Prévenir",
    notes: [
      [
        { h: "Primaire", p: ["Allaitement jusqu’aux <b>4 ou 6 mois</b>.", "Allergènes entre <b>4 et 6 mois</b>, cuits, en petites quantités."] },
      ],
      [
        { h: "Secondaire", p: ["Éviction <b>ciblée</b>, contaminations croisées."] },
        { h: "Tertiaire", p: ["Réintroduction <b>encadrée</b>, éducation nutritionnelle, entourage."] },
      ],
    ],
    carte: { centre: "Prévention", branches: [
      ["Primaire", ["Allaiter", "Introduire tôt", "Microbiote"]],
      ["Secondaire", ["Éviter", "Informer"]],
      ["Tertiaire", ["Réintroduire", "Éduquer"]],
    ] },
  },
]);
