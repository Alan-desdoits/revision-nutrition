/* ==========================================================================
   Cours : Sensibilisation à la responsabilité sociétale des organisations
   Source : documents/finis/Sensibilisation à la responsabilité sociétale des organisations.docx
   ========================================================================== */
(function () {
  const { $, seg, hbars, puces, etapes, classer, fmt } = window.Fiches;

  /* ---------------- Piliers ---------------- */
  puces($("#pil"), [["good-f", "", [
    ["Droits de l’homme", ["Principe", "Respecter et promouvoir les droits fondamentaux, en interne et avec les partenaires."], ["Exemples", "Lutter contre les discriminations, prévenir le travail forcé ou infantile, garantir l’égalité de traitement."]],
    ["Conditions de travail", ["Principe", "Aller au-delà du droit du travail."], ["Exemples", "Qualité de vie au travail, santé, sécurité, dialogue social, formation."]],
    ["Environnement", ["Principe", "Réduire l’impact écologique des activités."], ["Exemples", "Énergie, eau, déchets, gaz à effet de serre, biodiversité."], ["En nutrition", "Emballages, gaspillage alimentaire, filières durables."]],
    ["Loyauté des pratiques", ["Principe", "Transparence, intégrité, lutte contre la corruption."], ["En nutrition", "Allégations nutritionnelles honnêtes, communication responsable, juste rémunération des producteurs."]],
    ["Consommateurs", ["Principe", "Garantir sécurité, qualité et information claire."], ["En nutrition", "Traçabilité, étiquetage nutritionnel, sensibilisation à une alimentation équilibrée et accessible."]],
    ["Développement local", ["Principe", "Contribuer au territoire où l’on est implanté."], ["Exemples", "Emploi local, fournisseurs de proximité, initiatives éducatives et sociales autour de l’alimentation."]]
  ]]], "Choisissez un pilier.");
  classer($("#pil-quiz"), ["Droits de l’homme", "Conditions de travail", "Environnement", "Loyauté des pratiques", "Consommateurs", "Développement local"], [
    ["Ne pas exagérer une allégation nutritionnelle", 3], ["Trier et réduire les déchets de cuisine", 2], ["Travailler avec des fournisseurs de proximité", 5],
    ["Prévenir les discriminations", 0], ["Former les salariés et dialoguer avec eux", 1], ["Assurer la traçabilité des denrées", 4]
  ]);
  classer($("#norm-quiz"), ["ISO 26000", "AFAQ 26000", "ISO 9001", "ISO 14001", "SA 8000"], [
    ["Certifier sa gestion environnementale", 3], ["Se guider, sans certification", 0], ["Certifier ses conditions de travail", 4], ["Faire évaluer sa maturité en RSO", 1], ["Certifier sa démarche qualité", 2]
  ]);

  /* ---------------- Stratégie ---------------- */
  const CAS = {
    sain: ["Alimentation saine", "Promouvoir une alimentation saine et équilibrée", "Améliorer la santé publique par une offre nutritionnelle de qualité.", "Une entreprise de restauration collective revoit ses menus : fruits et légumes frais systématiques, moins de plats riches en sucres ajoutés, alternatives végétariennes équilibrées."],
    gasp: ["Gaspillage", "Réduire le gaspillage alimentaire", "Optimiser les coûts et réduire l’impact environnemental.", "Une chaîne de cantines pèse les déchets en fin de repas et communique les résultats aux convives chaque semaine. Les surplus consommables vont à une association locale."],
    appro: ["Approvisionnement", "Garantir un approvisionnement durable", "Renforcer la confiance des clients et valoriser l’image de marque.", "Un fabricant de plats cuisinés n’utilise que du poisson de pêche durable certifiée (MSC) et des œufs de poules élevées en plein air."],
    vuln: ["Publics vulnérables", "Répondre aux besoins spécifiques : enfants, personnes âgées, femmes enceintes", "Élargir l’offre à toutes les catégories de consommateurs.", "Une entreprise de nutrition médicale crée des produits enrichis en protéines et micronutriments pour les personnes âgées en perte d’appétit, et des menus sans allergènes pour les enfants atteints d’intolérances."]
  };
  seg($("#cas-seg"), Object.keys(CAS).map(k => ({ id: k, label: CAS[k][0], cls: "good-f" })), "sain", k => {
    const c = CAS[k];
    $("#cas").innerHTML = `<span class="tag">Enjeu prioritaire</span><h3>${c[1]}</h3><p><b>Objectif stratégique</b> : ${c[2]}</p><p><b>Exemple</b> : ${c[3]}</p>`;
  });

  /* ---------------- Déploiement ---------------- */
  etapes($("#etp"), [
    ["Réaliser un diagnostic initial", "<p>Repérer points forts et axes d’amélioration : approvisionnements, hygiène et sécurité, impact environnemental (emballages, énergie), sensibilisation des usagers.</p>"],
    ["Hiérarchiser les enjeux", "<p>Retenir les thèmes les plus pertinents : gaspillage, moins de sucre ou de sel, transparence sur l’origine, repas équilibrés à prix accessible.</p>"],
    ["Déterminer une politique claire", "<p>Des objectifs mesurables et réalistes, intégrés à la stratégie globale.</p>"],
    ["Mobiliser les acteurs", "<p>Collaborateurs, producteurs, fournisseurs, bénéficiaires (usagers, patients, élèves). Sensibiliser et former le personnel.</p>"],
    ["Mettre en œuvre les actions", "<p>Menus alternatifs (végétariens, régimes spécifiques), moins de plastique à usage unique, partenariats avec des producteurs locaux engagés.</p>"],
    ["Suivre, évaluer, ajuster", "<p>Des indicateurs : taux de gaspillage, part de produits bio, satisfaction des usagers. On corrige les écarts et on suit l’évolution des règles et de la société.</p>"]
  ], "good-f");
  const gasp = () => {
    const v = +$("#gasp").value;
    $("#gasp-v").textContent = v + " kg";
    hbars($("#gasp-out"), [{ label: "Aujourd’hui", v, text: v + " kg" }, { label: "Objectif", sub: "20 % de moins", v: v * 0.8, text: fmt(v * 0.8, 0) + " kg", sel: true }], { max: 200, cls: "good-f" });
  };
  $("#gasp").addEventListener("input", gasp); gasp();
})();
