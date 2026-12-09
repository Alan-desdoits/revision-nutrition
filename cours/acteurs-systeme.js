/* ==========================================================================
   Cours : Acteurs du système alimentaire et dynamiques territoriales
   Source : documents/finis/Acteurs du système alimentaire et dynamiques territoriales.docx
   ========================================================================== */
(function () {
  const { $, hbars, puces, classer, fmt } = window.Fiches;

  /* ---------------- Vue d’ensemble ---------------- */
  puces($("#chaine"), [
    ["fl", "Produire", [["Producteurs et éleveurs", ["Rôle", "Fournir les matières premières : céréales, fruits, légumes, lait, viande, poissons."]], ["Industries et artisans", ["Rôle", "Transformer ces matières en produits finis ou semi-finis."]]]],
    ["glu", "Proposer", [["Distribution", ["Rôle", "Faire parvenir les produits : grande distribution, magasins spécialisés, e-commerce."]], ["Restauration", ["Rôle", "Transformer les produits en repas prêts à consommer, en commercial ou en collectif."]]]],
    ["good-f", "Choisir", [["Consommateurs", ["Rôle", "Orienter l’offre par leurs achats quotidiens."]]]],
    ["ink", "Encadrer", [["Institutions", ["Rôle", "Fixer les règles, contrôler, arbitrer, dialoguer."]]]],
    ["vit", "Éclairer", [["Recherche et formation", ["Rôle", "Produire des connaissances, transmettre des compétences, changer les comportements."]]]]
  ], "Choisissez un maillon pour voir son rôle.");

  puces($("#cascade"), [["ink", "", [
    ["Un producteur local s’associe à un collège", ["Grande distribution", "Elle perd une partie de ses volumes."], ["Restauration collective", "Elle gagne en qualité et en traçabilité."]],
    ["Un restaurant passe au 100 % local", ["Grossistes", "Ils doivent réorganiser leurs circuits d’approvisionnement, parfois plus fragmentés."]],
    ["Le e-commerce et la livraison progressent", ["Restaurants physiques", "Leur fréquentation peut baisser."], ["Traiteurs", "Leur activité est stimulée."]]
  ]]], "Choisissez un changement pour voir ses effets.");

  /* ---------------- Produire ---------------- */
  puces($("#prod"), [["fl", "", [
    ["Producteurs et éleveurs", ["Rôle", "Ils posent les fondations : céréales, fruits, légumes, lait, viande, poissons. Un savoir-faire ancestral et une adaptation constante (technique, climat, économie)."], ["Priorité", "Vendre à un prix juste, qui couvre les coûts et dégage un revenu décent."], ["Défis", "Aléas climatiques, santé des cultures et du bétail, concurrence internationale, attentes de qualité (bio, circuits courts, sans OGM)."], ["Règles", "Produits phytosanitaires et vétérinaires, bien-être animal, traçabilité, normes sanitaires : des contrôles réguliers et parfois des investissements."], ["À retenir", "Ils dépendent fortement des autres maillons pour vivre de leur travail."]],
    ["Industries agroalimentaires", ["Rôle", "Transformer en produits finis ou semi-finis : pâtes, plats cuisinés, yaourts, biscuits, sauces."], ["Objectifs", "Assurer la sécurité par des contrôles rigoureux ; innover (sans gluten, riche en protéines, bio, végétarien) ; rester compétitives en maîtrisant les coûts."], ["Défi", "Équilibrer rentabilité, réglementation et attentes nutritionnelles."], ["Critiques et réponses", "Additifs, recettes trop transformées. Certaines investissent dans la reformulation : moins de sel, de sucre, de graisses saturées."]],
    ["Artisans transformateurs", ["Qui", "Bouchers, boulangers, pâtissiers, fromagers."], ["Force", "Lien direct avec la clientèle, terroir, échelle humaine."], ["Intérêt", "Se différencier par la qualité, l’authenticité, parfois l’innovation (farines anciennes, charcuterie sans nitrite)."], ["Défi", "Garder des prix accessibles avec de bonnes matières premières et respecter une hygiène stricte dans de petites structures."], ["À retenir", "Moins de puissance qu’une usine, mais flexibilité et réactivité."]]
  ]]], "Choisissez un acteur de la production.");
  hbars($("#exploit"), [{ label: "Aujourd’hui", v: 390000, text: "≈ 390 000" }, { label: "Objectif 2035", v: 400000, text: "≥ 400 000", sel: true }], { cls: "fl" });

  /* ---------------- Distribuer ---------------- */
  puces($("#dist"), [["glu", "", [
    ["Grande distribution", ["Qui", "Hypermarchés, supermarchés, enseignes spécialisées."], ["Objectif", "Un assortiment large, attractif, compétitif, et une logistique qui limite ruptures et pertes."], ["Défi", "Des attentes contradictoires : qualité, prix abordable, livraison rapide, moins d’impact. Circuits courts et labels durables obligent à repenser les approvisionnements."]],
    ["Distributeurs spécialisés", ["Qui", "Magasins bio, épiceries fines, grossistes alimentaires."], ["Stratégie", "La qualité ou la niche : marges souvent plus élevées, volumes moindres."], ["Intérêt", "Fidéliser une clientèle exigeante, prête à payer plus pour un produit éthique ou artisanal."], ["Tendance", "Retour au naturel et aux savoir-faire, loin des produits standardisés : origine, transparence, goût."]],
    ["E-commerce alimentaire", ["Services", "Commande en ligne, drive, livraison à domicile."], ["Atouts", "Souplesse et gain de temps, surtout pour les urbains pressés ou les zones où l’offre physique est limitée."], ["Défis", "Chaîne du froid, « dernier kilomètre » (souvent le plus coûteux et complexe), emballages et transport."], ["Réussir", "Rapidité, fiabilité et écologie : livraisons mutualisées, emballages réutilisables ou compostables, stocks optimisés contre le gaspillage."]]
  ]]], "Choisissez un type de distributeur.");

  /* ---------------- Institutions ---------------- */
  puces($("#inst"), [
    ["ink", "Publiques", [
      ["L’État", ["Rôle", "Via les ministères (Agriculture, Santé, Économie…), il fixe les grandes orientations de la politique alimentaire."], ["Concilier", "Sécurité sanitaire et échanges commerciaux ; promotion des fruits et légumes sans pénaliser d’autres filières ; compétitivité et normes environnementales."], ["En cas de crise", "TIAC, contamination, fraude : retraits de lots, communication publique, sanctions."], ["Défi", "Agir vite, mais sur des données vérifiées, pour ne pas nuire aux acteurs économiques ni à la crédibilité des institutions."]],
      ["ANSES et DGAL", ["ANSES", "Agence nationale de sécurité sanitaire de l’alimentation, de l’environnement et du travail : elle évalue les risques et émet des recommandations."], ["DGAL", "Direction générale de l’alimentation : elle met en œuvre les contrôles sur le terrain (services vétérinaires et phytosanitaires)."], ["Au-delà de l’inspection", "Anticiper (surveillance épidémiologique, veille), intervenir en cas d’alerte (lot de fromages contaminé), sensibiliser les professionnels."], ["Nouvelles menaces", "Résidus de pesticides, microplastiques dans les produits de la mer, nouvelles souches bactériennes."]],
      ["Collectivités territoriales", ["Qui", "Régions, départements, communes, surtout pour la restauration collective publique."], ["Leviers", "Cahiers des charges des marchés publics (part minimale de bio ou de local) et <a href='projets-territoire.html'>projets alimentaires territoriaux</a> (PAT)."], ["Défi", "Acheter local (petits volumes, saisons) et servir des milliers de repas par jour à coût maîtrisé."], ["Solutions", "Achats mutualisés, légumeries centralisées."]],
      ["Europe et monde", ["Union européenne", "Un socle commun : étiquetage, hygiène (Paquet Hygiène), limites maximales de résidus chimiques."], ["FAO et OMS", "Des recommandations via le Codex Alimentarius, référence pour de nombreux pays."], ["Double objectif", "Libre circulation des marchandises et haut niveau de sécurité."], ["Défi", "Trouver un consensus entre États aux priorités différentes : décisions lentes, compromis complexes."]]
    ]],
    ["good-f", "Société", [
      ["Associations et ONG", ["Rôle", "Des vigies sans pouvoir réglementaire direct : enquêtes, comparatifs, alertes, pression sur les normes."], ["Force", "Mobiliser l’opinion publique, ce qui peut influencer vite les décisions."], ["Exigence", "Rester crédibles avec des données fiables et transparentes."], ["Exemple", "UFC-Que Choisir a comparé les taux de sucre des céréales pour enfants, ce qui a incité les fabricants à reformuler."]],
      ["Conseil national de l’alimentation", ["Rôle", "Le CNA réunit producteurs, industriels, distributeurs, associations de consommateurs et pouvoirs publics pour formuler des avis."], ["Sujets", "Sécurité, qualité, information des consommateurs, durabilité, accessibilité ; aussi gaspillage et étiquetage nutritionnel."], ["Atout", "Une vision globale."], ["Limite", "Concilier des intérêts divergents prend du temps."]]
    ]]
  ], "Choisissez une institution.");
  classer($("#inst-quiz"), ["ANSES", "DGAL", "Collectivités", "Union européenne", "FAO et OMS", "CNA"], [
    ["Évaluer un risque et émettre une recommandation", 0], ["Contrôler sur le terrain avec les services vétérinaires", 1],
    ["Imposer une part de produits locaux dans un marché public de cantine", 2], ["Fixer les limites maximales de résidus et le Paquet Hygiène", 3],
    ["Élaborer le Codex Alimentarius", 4], ["Réunir tous les acteurs autour d’une table pour rendre un avis", 5]
  ]);
})();
