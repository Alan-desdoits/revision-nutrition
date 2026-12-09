/* Fiches bristol : La réglementation sanitaire (source : cours/reglementation-sanitaire) */
Bristol.cours("reglementation-sanitaire", [
  {
    onglet: "Les principes", titre: "Cinq principes",
    notes: [
      [
        { h: "Définition", p: ["Mesures qui <b>protègent la population</b> : produits et environnement."] },
        { h: "Pourquoi", p: ["Vulnérabilité, mondialisation, confiance, anticipation."] },
      ],
      [
        { h: "Principes", p: ["<b>Précaution</b> : doute sérieux.", "<b>Prévention</b> : risque connu.", "<b>Traçabilité</b> : suivre les lots.", "<b>Responsabilité</b> : chacun répond.", "<b>Transparence</b> : informer."] },
      ],
    ],
    carte: { centre: "Principes", branches: [
      ["Avant", ["Précaution", "Prévention"]],
      ["Pendant", ["Traçabilité", "Transparence"]],
      ["Après", ["Responsabilité"]],
    ] },
  },
  {
    onglet: "Monde et Europe", titre: "Monde et Europe",
    notes: [
      [
        { h: "Monde", p: ["<b>OMS</b> : épidémies, RSI.", "<b>FAO</b> : Codex Alimentarius.", "<b>OMSA</b> : maladies animales.", "Convention de Stockholm."] },
      ],
      [
        { h: "Paquet Hygiène", p: ["<b>178/2002</b> : principes, EFSA, RASFF.", "<b>852/2004</b> : HACCP, PMS.", "<b>853/2004</b> : origine animale.", "<b>183/2005</b> : aliments pour animaux.", "<b>2017/625</b> : contrôles."] },
      ],
    ],
    carte: { centre: "Cadre", branches: [
      ["Monde", ["OMS", "FAO", "OMSA"]],
      ["Europe", ["EFSA", "EMA", "REACH"]],
      ["Paquet Hygiène", ["178/2002", "852 et 853/2004", "2017/625"]],
    ] },
  },
  {
    onglet: "En France", titre: "En France",
    notes: [
      [
        { h: "Trois codes", p: ["<b>Santé publique</b>, <b>rural</b>, <b>consommation</b>."] },
        { h: "Ministères", p: ["Santé, Agriculture, Transition écologique."] },
      ],
      [
        { h: "Agences", p: ["<b>ANSES</b> : aliments, chimie.", "<b>ANSM</b> : médicaments.", "<b>SPF</b> : veille."] },
        { h: "Terrain", p: ["<b>DGCCRF</b>, <b>ARS</b>, <b>DDPP</b>."] },
      ],
    ],
    carte: { centre: "France", branches: [
      ["Codes", ["Santé publique", "Rural", "Consommation"]],
      ["Agences", ["ANSES", "ANSM", "SPF"]],
      ["Terrain", ["DGCCRF", "ARS", "DDPP"]],
    ] },
  },
  {
    onglet: "Contrôles et alertes", titre: "Contrôler et alerter",
    notes: [
      [
        { h: "Deux plans", p: ["<b>Surveillance</b> : échantillons aléatoires.", "<b>Contrôle</b> : ciblé, seuil à respecter."] },
        { h: "Circuit", p: ["Inspecter, analyser, alerter, rappeler."] },
      ],
      [
        { h: "Alertes", p: ["Aliments : <b>RASFF</b>.", "Médicaments : pharmacovigilance.", "Chimie : REACH, CLP.", "Autres produits : Safety Gate."] },
        { h: "Rappels", p: ["<b>RappelConso</b> depuis 2021."] },
      ],
    ],
    carte: { centre: "Contrôles", branches: [
      ["Plans", ["Surveillance", "Contrôle"]],
      ["Alertes", ["RASFF", "Safety Gate", "ANSM"]],
      ["Rappels", ["RappelConso"]],
    ] },
  },
  {
    onglet: "Sanctions", titre: "Sanctions",
    notes: [
      [
        { h: "Responsabilité", p: ["Qui met un produit à disposition est <b>responsable de sa sécurité</b>."] },
        { h: "Administratives", p: ["Avertissement, mise en demeure, agrément retiré, fermeture."] },
      ],
      [
        { h: "Pénales", p: ["Amende, prison : <b>fraude</b>, falsification, mise en danger."] },
        { h: "Civile", p: ["<b>Indemniser</b> les victimes."] },
      ],
    ],
    carte: { centre: "Sanctions", branches: [
      ["Administrative", ["Mise en demeure", "Fermeture"]],
      ["Pénale", ["Amende", "Prison"]],
      ["Civile", ["Indemnisation"]],
    ] },
  },
]);
