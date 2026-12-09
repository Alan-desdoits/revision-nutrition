/* Fiches bristol : Choisir ses fournisseurs (source : cours/fournisseurs) */
Bristol.cours("fournisseurs", [
  {
    onglet: "Critères sanitaires", titre: "Les critères à vérifier",
    notes: [
      [
        { h: "Sécurité", p: ["<b>HACCP</b> propre au site, CCP suivis.", "<b>Traçabilité</b> amont et aval ; rappel simulé en moins de <b>2 h</b>.", "<b>Températures</b> : courbes, sondes étalonnées.", "<b>Microbiologie</b> : CE 2073/2005."] },
      ],
      [
        { h: "Conformité", p: ["<b>Régularité</b> : fiches techniques.", "<b>Allergènes</b> : matrice, flux séparés.", "<b>Labels</b> : validité, périmètre, score.", "<b>MOCA</b> : CE 1935/2004."] },
        { h: "Alertes", p: ["HACCP générique, pas de relevés, fluctuations."] },
      ],
    ],
    carte: { centre: "Critères", branches: [
      ["Sécurité", ["HACCP", "Traçabilité", "Températures", "Microbiologie"]],
      ["Conformité", ["Régularité", "Allergènes", "Certificats", "Transport"]],
    ] },
  },
  {
    onglet: "Réception", titre: "Contrôler à la réception",
    notes: [
      [
        { h: "Températures", p: ["Réfrigérés : <b>0 à +4 °C</b>.", "Viandes hachées : <b>+2 °C</b> maximum.", "Poissons sous glace : <b>0 à +2 °C</b>.", "Surgelés : <b>-18 °C</b> ou moins."] },
      ],
      [
        { h: "Microbiologie", p: ["Salmonella : <b>absence dans 25 g</b>.", "Listeria : moins de <b>100 UFC/g</b> en fin de vie."] },
        { h: "Écart", p: ["Quarantaine ou rejet, fiche, action corrective, revue."] },
      ],
    ],
    carte: { centre: "Réception", branches: [
      ["Froid", ["0 à +4 °C", "Haché +2 °C", "Surgelé -18 °C"]],
      ["Contrôles", ["Sonde", "Lots", "Étiquettes"]],
      ["Écart", ["Quarantaine", "Fiche", "Correction"]],
    ] },
  },
  {
    onglet: "Cadre légal et normes", titre: "Cadre légal et normes",
    notes: [
      [
        { h: "Obligatoire", p: ["<b>Paquet Hygiène</b> : 178/2002, 852/2004, 853/2004.", "Règles nationales, <b>agrément</b>.", "Droit de la consommation."] },
      ],
      [
        { h: "Volontaire", p: ["<b>ISO 22000</b>, IFS, BRC.", "AB, Label Rouge, Fairtrade."] },
        { h: "Documents", p: ["Agrément, analyses, fiches, audits : à <b>archiver</b>."] },
      ],
    ],
    carte: { centre: "Cadre", branches: [
      ["Obligatoire", ["Paquet Hygiène", "Agrément", "Étiquetage"]],
      ["Volontaire", ["ISO 22000", "IFS, BRC", "Labels"]],
      ["Preuves", ["Analyses", "Fiches", "Audits"]],
    ] },
  },
  {
    onglet: "Engagements", titre: "Les engagements",
    notes: [
      [
        { h: "Équité", p: ["Rémunération <b>juste et stable</b>. Commerce équitable, circuits courts."] },
        { h: "Social", p: ["<b>Droits humains</b>, sécurité, dignité."] },
      ],
      [
        { h: "Environnement", p: ["Moins de transport, <b>biodiversité</b>, moins de plastique, matériaux recyclables."] },
      ],
    ],
    carte: { centre: "Engagements", branches: [
      ["Équité", ["Juste prix", "Circuits courts"]],
      ["Social", ["Droits", "Sécurité"]],
      ["Environnement", ["Carbone", "Biodiversité", "Emballages"]],
    ] },
  },
  {
    onglet: "Méthode de sélection", titre: "Choisir avec méthode",
    notes: [
      [
        { h: "Cinq étapes", p: ["1. <b>Cahier des charges</b>.", "2. <b>Présélection</b> : grille, 3 à 5 fournisseurs.", "3. <b>Appel d’offres</b>.", "4. <b>Analyse</b> comparée.", "5. <b>Négociation</b>, choix, contrat."] },
      ],
      [
        { h: "Comparer", p: ["Qualité, délais, garanties, fiabilité, RSE, prix."] },
        { h: "Négocier", p: ["Finances, logistique, qualité, contrat.", "But : une relation <b>équilibrée et durable</b>."] },
      ],
    ],
    carte: { centre: "Sélection", branches: [
      ["Avant", ["Besoins", "Cahier des charges", "Présélection"]],
      ["Pendant", ["Appel d’offres", "Analyse"]],
      ["Décision", ["Négociation", "Contrat"]],
    ] },
  },
  {
    onglet: "Suivi", titre: "Suivre ses fournisseurs",
    notes: [
      [
        { h: "Indicateurs", p: ["Délais, <b>non-conformités</b>, réactivité, factures, RSE."] },
        { h: "Revues", p: ["Annuelles ou semestrielles, sur la base des <b>KPI</b>."] },
      ],
      [
        { h: "Améliorer", p: ["Axes, bonnes pratiques, <b>accompagnement</b>."] },
        { h: "Défaillance répétée", p: ["Réévaluer, relancer une sélection."] },
      ],
    ],
    carte: { centre: "Suivi", branches: [
      ["KPI", ["Délais", "Qualité", "Collaboration", "Finances", "RSE"]],
      ["Revues", ["Bilans", "Échanges"]],
      ["Progrès", ["Axes", "Accompagnement"]],
    ] },
  },
]);
