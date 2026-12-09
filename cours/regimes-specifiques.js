/* ==========================================================================
   Cours : Les régimes spécifiques
   Source : documents/finis/Les régimes spécifiques.docx
   ========================================================================== */
(function () {
  const { $, seg, puces, etapes, classer, hbars, fmt } = window.Fiches;

  /* ---------------- Panorama ---------------- */
  const ALI = ["Viande", "Poisson, fruits de mer", "Œufs, lait", "Miel", "Cuir, laine, soie"];
  const QUI = {
    flexi: ["Flexitarien", [1, 2, 2, 2, 2], "Un « végétarien flexible » : il limite la viande, souvent pour mieux manger, par éthique ou pour l’environnement."],
    pesco: ["Pesco-végétarien", [0, 2, 2, 2, 2], "Pas de viande, mais du poisson et des fruits de mer."],
    vege: ["Végétarien", [0, 0, 2, 2, 2], "Aussi appelé ovo-lacto-végétarien : aucune chair animale, mais des œufs et des produits laitiers."],
    vgl: ["Végétalien", [0, 0, 0, 0, 2], "Aucun produit d’origine animale dans l’assiette, additifs compris (gélatine)."],
    vgn: ["Végane", [0, 0, 0, 0, 0], "L’assiette végétalienne, et aucun produit de l’exploitation animale : cuir, laine, soie, produits de la ruche, rouge cochenille."]
  };
  const qui = k => { $("#qui").innerHTML = `<p style="margin-bottom:10px">${QUI[k][2]}</p><div class="tbl fl"><table><tbody>${ALI.map((a, i) => `<tr><th>${a}</th><td class="${["bad-f", "ink", "good-f"][QUI[k][1][i]]}" style="color:var(--c)"><b>${["Exclu", "Limité", "Accepté"][QUI[k][1][i]]}</b></td></tr>`).join("")}</tbody></table></div>`; };
  seg($("#qui-seg"), Object.keys(QUI).map(k => ({ id: k, label: QUI[k][0], cls: "fl" })), "vege", qui); qui("vege");
  classer($("#qui-quiz"), ["Flexitarien", "Pesco-végétarien", "Végétarien", "Végétalien", "Végane"], [
    ["Je mange des sardines, jamais de poulet", 1], ["Je mange de la viande de temps en temps", 0], ["Omelette oui, saumon non", 2], ["Ni œufs ni lait, mais je porte un pull en laine", 3], ["Je refuse aussi le cuir et la soie", 4]
  ]);

  /* ---------------- Protéines ---------------- */
  const EQ = [["Gros œufs", 2, ""], ["Lait", 500, " mL"], ["Légumes secs crus", 100, " g"], ["Pain blanc", 250, " g"], ["Céréales crues", [200, 250], " g"], ["Graines oléagineuses", 100, " g"]];
  const prot = () => {
    const kg = +$("#kg").value, j = kg * 0.8;
    $("#kg-o").textContent = kg + " kg";
    $("#prot").innerHTML = `<h3>${fmt(j)} g de protéines par jour</h3><p><span data-nohide>${kg}</span> × 0,8 g, soit environ <b>${fmt(j / 3)} g par repas</b> sur trois repas.</p>`;
  };
  $("#equiv").innerHTML = `<div class="tbl pro"><table><thead><tr><th>Aliment</th><th>Pour 20 à 25 g de protéines</th></tr></thead><tbody>${EQ.map(([n, q, u]) => `<tr><th>${n}</th><td>${Array.isArray(q) ? q.join(" à ") : q}${u}</td></tr>`).join("")}</tbody></table></div>`;
  $("#kg").addEventListener("input", prot); prot();

  const FAM = { cer: "Céréales", leg: "Légumes secs", ole: "Fruits secs gras" };
  const CP = { "cer-leg": "semoule et pois chiches, pain et soupe de pois cassés, riz et haricots secs", "cer-ole": "salade de riz aux noix, tartine de beurre d’amandes", "leg-ole": "salade de lentilles aux noisettes" };
  let cA = "cer", cB = "leg";
  const cp = () => {
    const x = CP[cA + "-" + cB] || CP[cB + "-" + cA], o = $("#cp");
    o.className = "result " + (x ? "good-f" : "bad-f");
    o.innerHTML = x ? `<h3>Complémentaires</h3><p>Exemples : ${x}.</p>` : `<h3>Une seule famille</h3><p>${cA === "cer" ? "Les céréales manquent de lysine. Exception : le quinoa." : cA === "leg" ? "Les légumineuses manquent de méthionine. Exception : le soja." : "Associez-les à des céréales ou à des légumes secs."}</p>`;
  };
  const opts = Object.keys(FAM).map(k => ({ id: k, label: FAM[k], cls: "pro" }));
  seg($("#cpA"), opts, cA, k => { cA = k; cp(); }); seg($("#cpB"), opts, cB, k => { cB = k; cp(); }); cp();

  /* ---------------- Au quotidien ---------------- */
  etapes($("#astuces"), [
    ["Remplacer", "<p>Chaque aliment animal par un équivalent végétal, selon la recette. On évite les carences et on garde le plaisir.</p>"],
    ["Rechercher", "<p>De nouveaux aliments et d’autres cuisines. Inde : lentilles, maïs, pois cassés, pois chiches, riz, paneer. Thaïlande : soja, tofu, riz, bambou, épices. Boutiques, marchés exotiques et blogs donnent des idées.</p>"],
    ["Sortir", "<p>Continuer le restaurant. Pas de plat végétarien ? Commander plusieurs entrées, ou une assiette d’accompagnements : purée, ratatouille, salade, riz.</p>"],
    ["Demander", "<p>Conseil aux médecins, diététiciens, pharmaciens. Les autres végétariens et les vendeurs en magasin bio donnent aussi des idées.</p>"],
    ["Prévoir", "<p>Un accompagnement par un diététicien ou un nutritionniste. Quelques consultations peuvent suffire.</p>"],
    ["Consulter", "<p>Son médecin généraliste chaque année, avec un bilan sanguin pour repérer les déficits.</p>"]
  ], "fl", "Astuce");
  puces($("#roles"), [["ink", "Nutriments", [
    ["Glucides", ["Rôle", "Muscles et cerveau. La source d’énergie la plus rapidement utilisable."]],
    ["Lipides", ["Rôle", "Stocker l’énergie, composer les cellules."]],
    ["Fibres", ["Rôle", "Transit, flore digestive, régulation du cholestérol et de la glycémie."]],
    ["Vitamines et minéraux", ["Rôle", "Maintenir l’équilibre vital."], ["Magnésium et potassium", "Alcalinisants, ils aident à réguler l’équilibre acido-basique."]],
    ["Oméga-3", ["Rôle", "Protéger le cœur et le cerveau, rôle anti-inflammatoire."]]
  ]]], "Choisissez un nutriment.");
  const J = [
    [["Petit-déjeuner", "Boisson chaude, pain complet et purée d’amande, jus de fruit pressé"], ["Déjeuner", "Quinoa au cumin, panais rôtis et sauce au yaourt, mousse de fraises"], ["Dîner", "Omelette aux champignons, salade d’épinards, melon"]],
    [["Petit-déjeuner", "Boisson chaude, faisselle avec muesli et miel, myrtilles"], ["Déjeuner", "Tarte courgettes et chèvre, salade de tomates et pois chiches, compote de pommes"], ["Dîner", "Soupe de carottes et lentilles corail, graines germées, biscuits aux amandes"]],
    [["Petit-déjeuner", "Boisson chaude, salade de pêches, pancakes"], ["Déjeuner", "Salade composée (roquette, fèves, maïs, tomates cerises, feta, pamplemousse), crumble"], ["Dîner", "Pâtes aux aubergines, pomme au four"]]
  ];
  const jour = k => { $("#jour").innerHTML = `<div class="tbl fl"><table><tbody>${J[k].map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join("")}</tbody></table></div>`; };
  $("#jour-seg").setAttribute("data-nohide", "");
  seg($("#jour-seg"), J.map((x, i) => ({ id: String(i), label: "Jour " + (i + 1), cls: "fl" })), "0", jour); jour(0);

  /* ---------------- Végétalisme ---------------- */
  puces($("#nutri"), [
    ["bad-f", "Toujours", [["Vitamine B12", ["Pourquoi", "Seule une alimentation omnivore en garantit assez. Déficit relatif chez les végétariens, critique chez les végétaliens. C’est un facteur de risque cardiovasculaire."], ["Que faire", "Supplémentation indispensable, quotidienne ou hebdomadaire."]]]],
    ["min", "Au cas par cas, avec un médecin", [
      ["Oméga-3", ["Pourquoi", "Très souvent très bas : ils viennent surtout de certains poissons."], ["Que faire", "Plus de noix, d’algues, ou des gélules."]],
      ["Fer", ["Pourquoi", "Le fer végétal est moins bien absorbé, mais des apports suffisants sont possibles."], ["Que faire", "Complément décidé selon un bilan martial."]],
      ["Calcium", ["Pourquoi", "Sans laitages, les apports restent insuffisants."], ["Que faire", "Boissons végétales enrichies en calcium et vitamine D. Lithothamne (algue) en gélules si besoin."]],
      ["Vitamine D", ["Pourquoi", "Elle fait partie des carences fréquentes."], ["Que faire", "Boissons végétales enrichies."]],
      ["Iode et zinc", ["Pourquoi", "Carences fréquentes, mais données insuffisantes pour supplémenter tout le monde."], ["Que faire", "Suivre par un bilan sanguin régulier."]]
    ]]
  ], "Choisissez un nutriment.");

  /* ---------------- Transition ---------------- */
  etapes($("#trans"), [
    ["Arrêter la viande", "<p>D’abord ne plus en acheter, puis ne plus en manger à l’extérieur. Maîtriser les équivalences protéiques avant de tout supprimer. Tofu fumé à la place des lardons, jambon végétal, protéines de soja en bolognaise.</p>"],
    ["Arrêter le poisson et les produits de la mer", "<p>En deux temps aussi. Attention aux protéines et au fer : œufs et laitages ne peuvent pas revenir à chaque repas.</p>"],
    ["Arrêter les œufs", "<p>Faciles à supprimer seuls (durs, omelette). Plus cachés dans quiches, gâteaux, crèmes, mousses, flans, sauces et produits industriels : lire les compositions, questionner au restaurant.</p>"],
    ["Arrêter les produits laitiers", "<p>Le lait est le plus simple à remplacer. Les yaourts végétaux se trouvent partout, les fromages végétaux surtout en boutique bio.</p>"],
    ["Arrêter le miel", "<p>Confiture, sirops d’agave, de riz ou d’érable, cramaillotte.</p>"],
    ["Repérer les additifs animaux", "<p>Pas toujours annoncés clairement, et dans des produits où on ne les attend pas.</p>"]
  ], "fl");
  const c = (n, u) => `${fmt(n)} ${u}`, pl = (n, a, b) => `${fmt(n)} ${n > 1 ? b : a}`;
  const OEUF = {
    gat: ["Gâteaux", n => [pl(n, "petite banane", "petites bananes"), pl(n, "compote de pommes", "compotes de pommes"), c(2 * n, "c. à s. de fécule de maïs + autant d’eau"), c(2 * n, "c. à s. de yaourt nature (végétal en régime végane)"), c(3 * n, "c. à c. de beurre de cacahuète"), `${2 * n} c. à c. de graines de lin ou de chia moulues + ${3 * n} c. à s. d’eau`]],
    qui: ["Quiches, gratins", n => [c(50 * n, "g de tofu soyeux"), c(50 * n, "g de « soja cuisine » (crème de soja)")]],
    mou: ["Mousses, meringues, chantilly", n => [c(60 * n, "mL de jus de pois chiches (aquafaba)")]],
    fla: ["Flans, panna cotta", n => [`${n} c. à c. d’agar-agar + ${n} c. à s. d’eau, pour gélifier`]]
  };
  let us = "gat";
  const oeuf = () => { const n = +$("#nb").value, l = OEUF[us][1](n); $("#nb-o").textContent = n; $("#oeuf").innerHTML = `<h3>${pl(n, "œuf", "œufs")} =</h3><ul>${l.map(x => `<li>${x}</li>`).join("")}</ul>${l.length > 1 ? "<p>Une seule de ces solutions suffit.</p>" : ""}`; };
  seg($("#oeuf-seg"), Object.keys(OEUF).map(k => ({ id: k, label: OEUF[k][0], cls: "lai" })), us, k => { us = k; oeuf(); });
  $("#nb").addEventListener("input", oeuf); oeuf();

  /* ---------------- Gluten ---------------- */
  classer($("#glu-quiz"), ["Cœliaque", "Allergie", "Sensibilité"], [
    ["La paroi de l’intestin est abîmée", 0], ["Un choc anaphylactique est possible", 1], ["Pas d’anticorps spécifiques", 2], ["Éviction à vie", 0], ["Elle touche surtout le nourrisson, à la diversification", 1], ["De nombreuses personnes s’autodiagnostiquent", 2]
  ]);
  classer($("#glu-alim"), ["Oui", "Non"], [
    ["Une galette de sarrasin", 0], ["Une bière", 1], ["Du seitan", 1, "Aliment végétarien, très riche en gluten"], ["Du riz", 0], ["Une béchamel classique", 1], ["Un poisson pané", 1], ["Des pommes de terre", 0]
  ]);

  /* ---------------- Lactose ---------------- */
  classer($("#lac-quiz"), ["Intolérance", "Allergie (APLV)"], [
    ["Il manque une enzyme", 0], ["Les protéines du lait sont en cause", 1], ["Un écart n’est pas grave", 0], ["Éviction totale", 1], ["Fréquente chez le nourrisson", 1]
  ]);
  classer($("#lac-alim"), ["Riche", "Modérée", "Traces"], [
    ["Un verre de lait", 0], ["Le comté", 2], ["La mozzarella", 1], ["Le camembert", 2], ["La ricotta", 1], ["Le parmesan", 2]
  ]);

  /* ---------------- Recettes ---------------- */
  const R = (nom, ing, prep) => [nom, ["Ingrédients", ing], ["Préparation", prep]];
  puces($("#rec"), [
    ["lai", "Végétariennes", [
      R("Chakchouka algérienne", "2 poivrons rouges, 1 poivron vert, 2 tomates, 2 œufs, 2 gousses d’ail, paprika, persil, sel, poivre.", "Émincer l’ail, ciseler le persil. Cuire les poivrons au four 20 min, les enfermer 15 min dans une boîte, les peler et les tailler en lamelles. Bouillir les tomates 1 min, les peler, les couper en julienne. Faire revenir l’ail dans l’huile d’olive, ajouter tomates puis poivrons, assaisonner et cuire jusqu’à ce qu’ils fondent. Casser les œufs dessus, cuire quelques minutes sans remuer. Se mange dans la poêle, avec du pain de semoule."),
      R("Risotto aux poireaux et petits pois", "1 petit oignon, 2 blancs de poireaux, 300 g de riz rond, 10 cL de vin blanc, 75 cL de bouillon de légumes, 600 g de petits pois frais en cosses, 60 g de parmesan râpé, 1 zeste de citron.", "Cuire l’oignon 2 min dans l’huile d’olive, puis le poireau 2 min. Ajouter le riz, puis le vin jusqu’à évaporation. Verser le bouillon louche par louche, environ 20 min. Ajouter les petits pois 5 min avant la fin. Hors du feu, ajouter le parmesan et les zestes."),
      R("Chili végétarien", "1 oignon, 1 gousse d’ail, 2 c. à s. de chili en poudre, 1 c. à s. de cumin, 0,5 c. à s. d’origan, 1 poivron rouge, 200 g de carottes, 2 branches de céleri, 400 g de tomates concassées, 400 g de haricots rouges cuits, 200 g de maïs, 1 avocat, 100 g de cheddar râpé.", "Cuire l’oignon 2 min dans l’huile d’olive, l’ail 1 min, les épices 1 min, puis poivron, carottes et céleri 1 min. Ajouter les tomates, mouiller à hauteur, cuire environ 20 min. Ajouter haricots et maïs, saler, poivrer, 5 min. Servir avec l’avocat et le cheddar.")
    ]],
    ["fl", "Véganes", [
      R("Curry de pois chiches", "200 g de pois chiches en bocal, 140 g de riz, 2 c. à s. de curry, 150 mL de lait de coco, 1 c. à c. de cumin, 0,5 oignon rouge, 0,5 gousse d’ail, 1 c. à c. de gingembre, 200 g de chair de tomates, coriandre fraîche.", "Cuire le riz. Faire revenir ail, oignon et épices 4 min dans l’huile d’olive. Égoutter les pois chiches en gardant le jus pour la mousse, les rincer. Ajouter tomates, lait de coco, environ 100 mL d’eau par personne et pois chiches. Saler, couvrir, 10 min à feu doux. Servir avec la coriandre."),
      R("Mousse au chocolat à l’aquafaba", "150 g de chocolat noir à pâtisserie sans lait, 150 mL de jus de pois chiches en bocal, 50 g de sucre.", "Fouetter le jus comme des blancs en neige, ajouter le sucre en filet. Incorporer le chocolat fondu au bain-marie. Réserver plusieurs heures au frais."),
      R("Quiche végane à la crème de soja", "30 cL de soja cuisine, 10 cL de lait végétal, 20 g de farine de pois chiches, 30 g de fécule de maïs, 1 c. à c. de moutarde, 2 courgettes épluchées et râpées, 1 pâte brisée végane, 150 g de tomates cerises coupées en deux.", "Mélanger soja cuisine, lait, farine, fécule et moutarde, saler, poivrer. Ajouter la courgette. Verser sur la pâte, ajouter les tomates, cuire 30 min.")
    ]]
  ], "Choisissez une recette.");
})();
