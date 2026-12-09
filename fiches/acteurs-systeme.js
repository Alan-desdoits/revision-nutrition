/* Fiches bristol : Les acteurs du système alimentaire (source : cours/acteurs-systeme) */
Bristol.cours("acteurs-systeme", [
  {
    onglet: "Vue d’ensemble", titre: "Le système alimentaire",
    notes: [
      [
        { h: "L’idée", p: ["De la production à l’assiette, chaque étape mobilise <b>des professionnels et des institutions</b>."] },
        { h: "Quatre enjeux", p: ["Santé publique, qualité nutritionnelle, <b>durabilité</b>, sécurité sanitaire."] },
      ],
      [
        { h: "Interdépendance", p: ["Producteur + collège : la grande distribution perd des volumes, la cantine gagne en <b>traçabilité</b>.", "Restaurant tout local : les grossistes réorganisent leurs circuits.", "E-commerce : moins de restaurant, plus de traiteur."] },
      ],
    ],
    carte: { centre: "Le système", branches: [
      ["Chaîne", ["Produire", "Distribuer", "Restaurer", "Consommer"]],
      ["Autour", ["Institutions", "Recherche et formation"]],
      ["Enjeux", ["Santé", "Nutrition", "Durabilité", "Sécurité"]],
    ] },
  },
  {
    onglet: "Produire et transformer", titre: "Produire et transformer",
    notes: [
      [
        { h: "Producteurs et éleveurs", p: ["Priorité : un <b>prix juste</b>. Défis : climat, concurrence, attentes, règles."] },
        { h: "Industries", p: ["Sécurité, innovation, compétitivité. <b>Reformulation</b> : sel, sucre, graisses saturées."] },
        { h: "Artisans", p: ["Proximité, authenticité, <b>flexibilité</b>. Défi : prix et hygiène."] },
      ],
      [
        { h: "Loi de mars 2025", p: ["≈ <b>390 000</b> exploitations aujourd’hui.", "Objectif 2035 : <b>400 000</b> exploitations, <b>500 000</b> exploitants.", "Axes : produire, former, transmettre, simplifier.", "Guichet unique, aides au relais, Bachelor Agro."] },
      ],
    ],
    carte: { centre: "Produire", branches: [
      ["Producteurs", ["Prix juste", "Climat, règles"]],
      ["Industries", ["Sécurité", "Innovation"]],
      ["Artisans", ["Proximité", "Authenticité"]],
      ["Loi 2025", ["400 000 exploitations", "500 000 exploitants"]],
    ] },
  },
  {
    onglet: "Distribuer et restaurer", titre: "Distribuer et restaurer",
    notes: [
      [
        { h: "Distribution", p: ["<b>Grande</b> : assortiment, prix, logistique.", "<b>Spécialisée</b> : qualité, niche, petits volumes.", "<b>E-commerce</b> : froid, dernier kilomètre, emballages."] },
      ],
      [
        { h: "Restauration", p: ["<b>Commerciale</b> : rentabilité, concept, tendances.", "<b>Collective</b> : public défini, budget, GEMRCN, EGAlim."] },
        { h: "Chiffres", p: ["≈ <b>7,3 milliards</b> de repas collectifs par an, 1 repas sur 5 pris hors domicile."] },
      ],
    ],
    carte: { centre: "Proposer", branches: [
      ["Distribution", ["Grande", "Spécialisée", "E-commerce"]],
      ["Commerciale", ["Rentabilité"]],
      ["Collective", ["Équilibre", "Budget", "7,3 milliards de repas"]],
    ] },
  },
  {
    onglet: "Institutions et règles", titre: "Institutions et règles",
    notes: [
      [
        { h: "En France", p: ["<b>État</b> : orientations, crises.", "<b>ANSES</b> : évalue les risques. <b>DGAL</b> : contrôle sur le terrain.", "<b>Collectivités</b> : marchés publics, PAT.", "<b>CNA</b> : dialogue entre tous, avis."] },
      ],
      [
        { h: "Europe et monde", p: ["<b>UE</b> : étiquetage, Paquet Hygiène, résidus.", "<b>FAO et OMS</b> : Codex Alimentarius."] },
        { h: "Société", p: ["<b>Associations, ONG</b> : enquêtes, alertes, opinion (UFC-Que Choisir)."] },
      ],
    ],
    carte: { centre: "Encadrer", branches: [
      ["France", ["État", "ANSES, DGAL", "Collectivités", "CNA"]],
      ["International", ["UE", "FAO, OMS"]],
      ["Société", ["Associations, ONG"]],
    ] },
  },
  {
    onglet: "Recherche et formation", titre: "Recherche et formation",
    notes: [
      [
        { h: "Connaître", p: ["<b>INRAE</b>, <b>EFSA</b> : des données pour les règles et l’innovation.", "Défis : clarté, financement, indépendance."] },
        { h: "Transmettre", p: ["Écoles : technique et compétences transversales.", "Défis : contenus à jour, lien avec la pratique."] },
      ],
      [
        { h: "Former les professionnels", p: ["Organismes : HACCP, gaspillage, normes, traçabilité."] },
        { h: "Sensibiliser", p: ["<b>PNNS</b>, Générations Futures : campagnes, ateliers, écoles.", "But : changer durablement les habitudes."] },
      ],
    ],
    carte: { centre: "Éclairer", branches: [
      ["Connaître", ["INRAE", "EFSA"]],
      ["Transmettre", ["Écoles", "Organismes"]],
      ["Sensibiliser", ["PNNS", "Associations"]],
    ] },
  },
  {
    onglet: "Les consommateurs", titre: "Le pouvoir des choix",
    notes: [
      [
        { h: "Un signal", p: ["<b>Chaque achat</b> oriente l’offre : reformulation, partenariats locaux, retrait d’un produit."] },
        { h: "Motivations", p: ["Santé, plaisir, prix, environnement."] },
        { h: "Tendances", p: ["Moins de sucre, sel, additifs ; local ; régimes ; personnalisation."] },
      ],
      [
        { h: "Plus responsable", p: ["<b>Circuits courts</b>, <b>bio</b>, <b>emballages durables</b>."] },
        { h: "Effets", p: ["Producteurs : bio, vente directe.", "Distributeurs : rayons bio et local.", "Restauration : saison, local, transparence."] },
      ],
    ],
    carte: { centre: "Choisir", branches: [
      ["Motivations", ["Santé", "Plaisir", "Prix", "Environnement"]],
      ["Tendances", ["Local", "Moins de sucre", "Personnalisé"]],
      ["Responsable", ["Circuits courts", "Bio", "Emballages"]],
    ] },
  },
]);
