/* ==========================================================================
   Cours : Troubles du comportement alimentaire
   Source : documents/finis/Troubles du comportement alimentaire.docx
   ========================================================================== */
(function () {
  const { $, seg, puces, classer } = window.Fiches;

  classer($("#lang"), ["À adopter", "À éviter"], [
    ["« Comment vous sentez-vous ? »", 0], ["« Comment allez-vous ? »", 1], ["« À la fin de vos repas, vous sentez-vous lourd ? »", 1, "La question suggère la réponse"], ["« Comment vous sentez-vous à la fin de vos repas ? »", 0],
    ["« Voulez-vous me raconter dans quelles circonstances ces envies de sucre surviennent ? »", 0], ["« Si vous avez envie de sucré, prenez ce yaourt allégé »", 1, "On explore avant de conseiller"]
  ]);
  const ORI = { enf: ["Enfant ou adolescent", "Un pédopsychiatre ou un pédiatre."], ad: ["Adulte", "Un médecin généraliste, un psychiatre ou un médecin spécialisé dans les TCA."] };
  seg($("#ori-seg"), [{ id: "enf", label: "Enfant, adolescent", cls: "good-f" }, { id: "ad", label: "Adulte", cls: "good-f" }], "enf", k => { $("#ori").innerHTML = `<h3>${ORI[k][0]}</h3><p>${ORI[k][1]}</p>`; });

  puces($("#typ"), [["pro", "", [
    ["Anorexie mentale", ["Principe", "Restriction alimentaire pour contrôler son poids ou en perdre."]],
    ["Boulimie", ["Principe", "Grande quantité de nourriture en peu de temps, perte de contrôle, puis compensations."], ["Aussi", "Une mauvaise vision de soi et de son corps."]],
    ["Hyperphagie", ["Principe", "Les mêmes compulsions que la boulimie, sans compensation."]],
    ["PICA", ["Principe", "Manger des choses non comestibles."], ["Condition", "C’est inapproprié pour le stade de développement et hors des normes culturelles."]],
    ["Mérycisme", ["Principe", "Régurgitation répétée d’aliments."], ["À savoir", "Il peut être couplé à la boulimie."]],
    ["ARFID", ["Principe", "Évitement et restriction de la prise alimentaire : peu d’intérêt pour la nourriture et le fait de manger."]],
    ["Orthorexie", ["Principe", "Volonté obsessionnelle de manger sain, jusqu’à la peur de certains aliments."], ["But recherché", "La santé ou les performances."]]
  ]]], "Choisissez un trouble.");
  classer($("#typ-quiz"), ["Anorexie mentale", "Boulimie", "Hyperphagie", "PICA", "Mérycisme", "ARFID", "Orthorexie"], [
    ["Ingestion de choses non comestibles", 3], ["Crises sans comportement compensatoire", 2], ["Crises suivies de compensations", 1], ["Régurgitation répétée", 4], ["Obsession de la qualité des aliments", 6], ["Peu d’intérêt pour le fait de manger", 5], ["Restriction par peur de prendre du poids", 0]
  ]);

  puces($("#ano"), [
    ["bad-f", "Signes", [
      ["Physiques", ["Signes", "Pâleur, cheveux et ongles cassants, extrémités violacées, sensibilité au froid, œdèmes des membres inférieurs qui cachent la fonte musculaire."]],
      ["Comportementaux", ["À table", "Rituels autour des portions, tri des aliments, beaucoup de condiments, refus des repas partagés ou préparés par d’autres."], ["Au quotidien", "Vêtements amples ou, au contraire, corps exhibé ; besoin de contrôle, même pour le rangement ; parfois activité physique excessive ou conduites de purge."], ["Sens", "Ces rituels cherchent à maîtriser l’anxiété. Ils s’aggravent avec la dénutrition."]],
      ["Image du corps", ["Perceptive", "Le corps, ou une partie, est perçu plus volumineux qu’il ne l’est."], ["Subjective", "La personne se trouve sans attrait et se sent jugée."], ["Comportementale", "Elle cache son corps ou l’exhibe."], ["À savoir", "La distorsion peut durer après la fin des restrictions, et n’est pas toujours reconnue."]]
    ]],
    ["glu", "Causes", [
      ["Facteurs prédisposants", ["Terrain", "Individu (biologie, psychologie), famille, culture."]],
      ["Facteurs précipitants", ["Déclencheurs", "Insatisfaction du poids ou de la silhouette, régime pour l’estime et la maîtrise de soi."], ["Événements", "Puberté, échec, humiliation, agression, même un fait d’apparence anodine."]],
      ["Facteurs renforçants", ["Entretien", "Symptômes de dénutrition et réaction des autres."]]
    ]],
    ["ink", "Conséquences", [
      ["Corps", ["Général", "Carences, troubles digestifs, vertiges, hypothermie, hypotension, risque accru de maladies, de cancer et de décès."], ["Muscles et cœur", "Fonte musculaire, cœur compris ; rythme ralenti, arythmie, parfois arrêt cardiaque."], ["Os", "Ostéoporose précoce, retard de croissance ; colonne déminéralisée à partir de trois ans d’évolution, vertèbres tassées après cinq ans."], ["Dents, peau, cerveau", "Déchaussement des dents, peau et cheveux ternes, lanugo (fine pilosité), atrophie cérébrale en cas de perte importante."]],
      ["Psychisme et vie sociale", ["Effets", "Attention et mémorisation réduites, estime de soi diminuée."]]
    ]]
  ], "Choisissez un aspect.");

  const COMP = {
    bou: ["Boulimie", "pro", "Crises suivies de compensations", ["Au moins 2 épisodes par semaine pendant au moins 3 mois.", "Vomissements provoqués, laxatifs, jeûne ou autres moyens de neutraliser la prise de poids.", "Peur intense de grossir ; poids souvent normal, donc trouble peu visible."]],
    hyp: ["Hyperphagie boulimique", "glu", "Crises sans compensation", ["Au moins 2 jours par semaine pendant au moins 6 mois.", "Manger vite, seul, sans réelle faim, jusqu’à l’inconfort ; aliments caloriques, sucrés ou réconfortants.", "Difficulté à gérer les émotions, estime de soi basse, rapport conflictuel à la nourriture.", "Femmes et hommes, dès l’adolescence ou le début de l’âge adulte. L’un des TCA les plus fréquents.", "Prise en charge : thérapies cognitivo-comportementales (TCC), alimentation régulière et plaisir, soutien médical. Pronostic généralement favorable si elle est précoce."]]
  };
  seg($("#comp-seg"), Object.keys(COMP).map(k => ({ id: k, label: COMP[k][0], cls: COMP[k][1] })), "bou", k => {
    $("#comp").className = "result " + COMP[k][1];
    $("#comp").innerHTML = `<h3>${COMP[k][2]}</h3><ul>${COMP[k][3].map(x => `<li>${x}</li>`).join("")}</ul>`;
  });

  puces($("#bou"), [["pro", "", [
    ["La crise", ["Avant", "Faim oppressante, lutte contre l’arrivée de la crise."], ["Pendant", "Environ 1 à 2 heures, en cachette, souvent en fin de journée et hors repas ; aliments gras et sucrés, parfois stockés."], ["Après", "Torpeur, culpabilité, honte, douleurs abdominales."]],
    ["Les facteurs", ["Cumul", "Individuels, biologiques, psychologiques, socioculturels."], ["Souvent associés", "Troubles dépressifs, bipolaires ou de la personnalité, déficit de l’attention avec hyperactivité, faible estime de soi, perfectionnisme."], ["Événements", "Stress, maltraitance, deuil, traumatisme sexuel."]],
    ["Les conséquences physiques", ["Dents", "Émail altéré définitivement."], ["Cœur", "Carences en potassium : arythmie, arrêt cardiaque."], ["Digestion", "Ulcères, hémorragie et risque accru de cancer de l’œsophage."], ["Foie", "Hépatite brutale en cas de réalimentation trop rapide."]],
    ["Les conséquences psychiques", ["Effets", "Mal-être intense, culpabilité, humeur dégradée, relations réduites, risque accru de suicide."], ["Réflexe", "Orienter sans attendre."]]
  ]]], "Choisissez un aspect.");

  classer($("#ort-quiz"), ["Orthorexie", "Anorexie", "Les deux"], [
    ["Obsession de la qualité", 0], ["Obsession de la quantité", 1], ["Culpabilité en cas d’écart", 2], ["Peur de grossir envahissante", 1], ["Besoin de contrôler son alimentation", 2]
  ]);
})();
