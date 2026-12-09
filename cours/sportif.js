/* ==========================================================================
   Cours : Alimentation du sportif
   Source : documents/finis/Alimentation du sportif.docx
   ========================================================================== */
(function () {
  const { $, seg, puces, etapes, classer, hbars, fmt } = window.Fiches;
  const val = id => +$(id).value;

  /* ---------------- Bases ---------------- */
  puces($("#disc"), [["ink", "Disciplines", [
    ["Endurance", ["Définition", "Tenir un effort long sans perte d’efficacité."], ["Fondamentale", "60 à 70 % de la fréquence cardiaque maximale : intensité modérée, longue durée."], ["Maximale", "80 à 90 % de la fréquence cardiaque maximale : intensité élevée, avec des pauses."], ["Exemples", "Course de fond, cyclisme, natation."], ["Alimentation", "Les glucides sont déterminants, puis les lipides prennent le relais."]],
    ["Force et puissance", ["Définition", "Développer la musculature pour un objectif de performance et de force."], ["Exemples", "Force : haltérophilie, musculation, sports de combat. Puissance : sauts, lancers, tir à la corde."], ["Méthode", "Une prise de masse progressive, un entraînement intense (charges, répétitions), des pauses adaptées."], ["Alimentation", "Enrichie en protéines pendant la prise de masse."]],
    ["Vitesse", ["Définition", "Cyclisme, natation ou course à des allures plus vives, donc sur des distances plus courtes."], ["Pourquoi court ?", "Le seuil anaérobie est vite atteint."]],
    ["Souplesse", ["Définition", "Accomplir des mouvements de grande amplitude."], ["Exemple", "La gymnastique, avec des étirements répétés."]]
  ]]], "Choisissez une discipline.");

  /* ---------------- Énergie ---------------- */
  hbars($("#reserves"), [
    { label: "Glycogène musculaire", v: [200, 250], cls: "glu" },
    { label: "Glycogène hépatique", sub: "dans le foie", v: 100, text: "≈ 100 g", cls: "pro" },
    { label: "Glucose libre du sang", v: [5, 7], cls: "sug" }
  ], { max: 250, unit: "g" });
  etapes($("#carburant"), [
    ["Les glucides d’abord", "<p>Ils viennent de l’alimentation, du glycogène musculaire, du glycogène hépatique et de la néoglucogenèse. Ils dominent au-delà de quelques secondes et jusqu’à plusieurs heures, selon l’intensité et la durée.</p>"],
    ["Le glycogène musculaire baisse", "<p>Il couvre une grande partie des besoins. Il s’épuise après environ 2 heures d’exercice. Le travail reste possible, mais la capacité est très limitée.</p>"],
    ["Le foie prend le relais", "<p>Maintenir la glycémie devient crucial : le foie produit de plus en plus de glucose.</p>"],
    ["Les lipides ensuite", "<p>Quand les glucides diminuent, lors d’un effort très prolongé, le muscle utilise les graisses des adipocytes.</p>"]
  ], "glu");
  classer($("#aero-quiz"), ["Aérobie", "Anaérobie"], [
    ["Une longue sortie à vélo, à allure modérée", 0], ["Soulever une charge très lourde", 1], ["Un sprint", 1, "Le seuil anaérobie est vite atteint"],
    ["Le muscle utilise des lipides", 0], ["Les lactates s’accumulent", 1]
  ]);

  /* ---------------- Hydratation ---------------- */
  const pesee = () => {
    const p = val("#pav"), d = val("#per"), pc = d / p * 100, out = $("#pesee");
    $("#pav-o").textContent = fmt(p, 1) + " kg"; $("#per-o").textContent = fmt(d, 1) + " kg";
    out.className = "result " + (pc >= 5 ? "bad-f" : pc >= 1 ? "eau" : "good-f");
    out.innerHTML = `<h3 data-nohide>Déshydratation : ${fmt(pc, 1)} %</h3><p>${d ? `À boire après l’effort : <b data-nohide>${fmt(d * 1.5, 1)} à ${fmt(d * 2, 1)} L</b>.` : "Aucune perte à compenser."}</p><p>${pc >= 5 ? "Déshydratation aiguë, à partir de 5 % : chute brutale des performances, douleurs musculaires et ligamentaires, tension en baisse, cœur plus rapide. Sans compensation, l’état général s’aggrave vite." : pc >= 1 ? "Le seuil de 1 % est atteint : la performance a déjà baissé d’environ 10 %." : "Moins de 1 % : sous le premier seuil du cours."}</p>`;
  };
  ["#pav", "#per"].forEach(i => $(i).addEventListener("input", pesee)); pesee();

  const BOIS = { 20: ["Effort soutenu", 150, 850], 60: ["Effort très soutenu", 400, 600] };
  let conc = 20;
  const boisson = () => {
    const v = val("#vol"), [, j, e] = BOIS[conc];
    $("#vol-o").textContent = fmt(v, 2) + " L";
    $("#bois").innerHTML = `<h3>${conc} g de glucides par litre</h3><ul><li><b>${fmt(j * v)} mL</b> de jus de raisin</li><li><b>${fmt(e * v)} mL</b> d’eau</li><li><b>${fmt(v, 2)} g</b> de sel</li></ul><p>Soit <b>${fmt(conc * v)} g</b> de glucides en tout.</p>`;
  };
  seg($("#bois-seg"), Object.keys(BOIS).map(k => ({ id: k, label: BOIS[k][0], cls: "sug" })), "20", k => { conc = +k; boisson(); });
  $("#vol").addEventListener("input", boisson); boisson();

  const PLAN = {
    sans: ["Sans effort", [["Réveil", "1 grand verre d’eau"], ["Petit-déjeuner", "1 bol de thé, café, jus ou lait"], ["Matinée", "500 mL d’eau en petites gorgées"], ["Déjeuner", "2 verres d’eau"], ["Après-midi", "500 mL d’eau en petites gorgées"], ["Dîner", "2 verres d’eau"], ["Soirée", "1 verre d’eau"]], "Le plan de base, à suivre tous les jours."],
    avec: ["À ajouter avec un effort", [["Dans les 3 h avant", "2 à 3 verres"], ["Pendant", "Environ 500 mL par demi-heure, soit 2 à 3 gorgées toutes les 15 min"], ["Après", "500 mL d’eau riche en bicarbonates : Quézac, Badoit, Salvetat, St-Yorre, Vichy Célestins, Rozana"]], "Ces prises s’ajoutent au plan de base. Pendant l’effort, eau à 12–15 °C, à adapter à la durée et à la température."]
  };
  const plan = k => { $("#plan").innerHTML = `<div class="tbl eau"><table><thead><tr><th>Moment</th><th>Quantité</th></tr></thead><tbody>${PLAN[k][1].map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join("")}</tbody></table></div><p style="margin-top:10px">${PLAN[k][2]}</p>`; };
  seg($("#plan-seg"), Object.keys(PLAN).map(k => ({ id: k, label: PLAN[k][0], cls: "eau" })), "sans", plan); plan("sans");

  /* ---------------- Besoins ---------------- */
  const SP = {
    gen: { n: "En général", p: [10, 20], l: [30, 35], g: [50, 60] },
    court: { n: "Court, 3 à 4 h/semaine", p: [11, 15], l: [35, 40], g: [45, 54] },
    end: { n: "Endurance", p: [15, 20], l: [20, 35], g: [50, 70], k: [1, 1.2] },
    force: { n: "Force, puissance", p: [20, 25], l: [20, 25], g: [45, 50], k: [1.4, 1.6] },
    masse: { n: "Prise de masse", p: [25, 30], l: [20, 20], g: [45, 50], k: [1.8, 2] }
  };
  let sport = "end";
  const besoins = () => {
    const s = SP[sport], kg = val("#kg"), aet = val("#aet"), G = (r, k) => { const [a, b] = r.map(x => Math.round(aet * x / 100 / k)); return a === b ? fmt(a) : `${fmt(a)} à ${fmt(b)}`; };
    $("#kg-o").textContent = kg + " kg"; $("#aet-o").textContent = fmt(aet) + " kcal";
    hbars($("#sp-bars"), [{ label: "Glucides", v: s.g, cls: "glu" }, { label: "Lipides", v: s.l, cls: "lip" }, { label: "Protéines", v: s.p, cls: "pro" }], { max: 70, unit: "%" });
    $("#sp-out").innerHTML = `<h3>${s.n} : en grammes par jour</h3><ul><li>Glucides : <b>${G(s.g, 4)} g</b></li><li>Lipides : <b>${G(s.l, 9)} g</b></li><li>Protéines, selon la part d’énergie : <b>${G(s.p, 4)} g</b></li>${s.k ? `<li>Protéines, selon le poids (${fmt(s.k[0], 1)} à ${fmt(s.k[1], 1)} g/kg) : <b>${fmt(s.k[0] * kg)} à ${fmt(s.k[1] * kg)} g</b></li>` : ""}</ul><p>${s.k ? "Les deux repères de protéines du cours ne tombent pas toujours sur le même chiffre : l’un suit l’énergie, l’autre le poids." : "Pour ce sport, le cours ne donne pas de repère de protéines par kilo."}</p>`;
  };
  seg($("#sp-seg"), Object.keys(SP).map(k => ({ id: k, label: SP[k].n, cls: "ink" })), sport, k => { sport = k; besoins(); });
  ["#kg", "#aet"].forEach(i => $(i).addEventListener("input", besoins)); besoins();

  /* ---------------- Avant et après ---------------- */
  etapes($("#recup"), [
    ["Tout de suite", "<p><b>500 mL d’eau riche en bicarbonates</b> (Vichy, Badoit, Quézac, St-Yorre) : réhydrater, apporter des minéraux.</p>"],
    ["30 minutes après", "<p><b>Un jus de fruits</b> : remonter la glycémie, apporter du potassium.</p>"],
    ["1 heure après", "<p><b>Un produit laitier ou équivalent</b> : alcaliniser l’organisme, apporter vite des protéines pour reconstruire le muscle.</p>"],
    ["1 h 30 après", "<p><b>500 mL d’eau faiblement minéralisée</b> : aider les reins à éliminer les déchets, dont les lactates.</p>"]
  ], "eau", "Moment");
  hbars($("#apres-bars"), [{ label: "Glucides", v: [60, 65], cls: "glu" }, { label: "Lipides", v: [25, 30], cls: "lip" }, { label: "Protéines", v: 10, cls: "pro" }], { max: 70, unit: "%" });
  classer($("#ph-quiz"), ["Acidifiant", "Alcalinisant"], [
    ["Les agrumes", 1, "Goût acide, mais effet alcalinisant"], ["La viande rouge", 0], ["Les sucreries", 0], ["Les légumes", 1, "Les végétaux sont alcalinisants, de façon schématique"], ["Les graisses hydrogénées", 0]
  ]);

  /* ---------------- Blessures ---------------- */
  puces($("#troubles"), [["bad-f", "Troubles", [
    ["Crampes", ["C’est quoi ?", "Une contraction douloureuse, involontaire et intense, souvent la nuit ou à l’effort. Bénin, mais le muscle reste sensible plusieurs heures. Fréquent aussi chez les femmes enceintes et les personnes âgées."], ["Mécanisme", "Mal connu : des nerfs hyperexcitables, peut-être à cause d’un déséquilibre en eau et en sels minéraux."], ["Causes", "Manque d’eau, effort trop intense, trop long ou par forte chaleur, glycogène épuisé, acide dans le muscle, déficit en potassium, calcium, magnésium ou sodium, troubles de la circulation."], ["Minéraux", "Calcium : un laitage ou équivalent végétal enrichi à chaque repas, légumes verts à feuilles, sardines. Magnésium : céréales complètes, légumineuses, bananes, fruits à coque, eau type Hépar. Potassium : fruits secs après l’effort. Sodium : eau riche en bicarbonates après l’effort."], ["Glucides", "IG bas à chaque repas (féculents, céréales) ; IG élevé pendant l’effort, par la boisson."], ["Aussi", "Hydratation, échauffement, étirements, récupération."]],
    ["Tendinites", ["C’est quoi ?", "Une atteinte douloureuse du tendon, qui fixe le muscle à l’os, ou de sa gaine, qui gonfle et le comprime."], ["Cause", "Mécanique : gestes répétés, repos insuffisant. L’alimentation peut seulement aggraver."], ["Hydratation", "Au quotidien, pendant et après l’effort."], ["Oméga-3 et oméga-6", "Pour l’élasticité : au moins 2 portions de poissons gras par semaine (sardines, maquereaux, harengs) et des huiles variées (colza, noix, olive, caméline)."], ["Équilibre acido-basique", "Un organisme trop acide favorise l’inflammation des tissus."]],
    ["Anémie", ["C’est quoi ?", "Trop peu d’hémoglobine, qui transporte l’oxygène vers les muscles. La carence en fer est la cause la plus fréquente."], ["Signes", "Grande fatigue, faiblesse, essoufflement, pâleur, parfois chute de cheveux."], ["Diagnostic", "Par un médecin : bilan martial (ferritine, hémoglobine, fer sérique), complété par d’autres analyses."], ["Causes", "Apports trop faibles, régime végétarien ou végétalien mal équilibré, règles abondantes, sports traumatiques, pertes par la sueur."], ["Prévention", "Une portion de fer héminique par jour. Aliments très riches en fer les jours de récupération, moins riches les jours d’entraînement ou de compétition."]],
    ["Fractures de fatigue", ["C’est quoi ?", "Des microlésions de l’os dues à une contrainte répétée, qui évoluent en fissure sans repos. Cuisse, bassin, tibia, surtout os du pied."], ["Causes", "Mêmes appuis répétés, entraînements trop intenses ou rapprochés, chaussures inadaptées, sol dur, pied creux, ostéoporose."], ["Guérison", "6 à 12 semaines sans sport, puis une reprise progressive, avec rééducation si besoin."], ["Alimentation", "Rations réadaptées à une dépense plus faible, protéines conservées pour le muscle, calcium et vitamine D pour l’os."]],
    ["Troubles digestifs", ["Pourquoi ?", "Le sang part vers les muscles : l’irrigation du tube digestif baisse jusqu’à 80 %."], ["Signes", "Nausées, vomissements, diarrhées, coliques, brûlures d’estomac, surtout à effort intense."], ["Éviter, quelques jours avant", "Boissons gazeuses, café, thé, aliments gras, crudités, céréales complètes."], ["Privilégier", "Légumes cuits, fruits cuits ou bien mûrs, féculents « blancs », protéines maigres, laitages maigres."], ["Juste avant", "Seulement de l’eau tempérée. Dernier repas digeste, peu copieux, fini 3 h avant."], ["Vêtements", "Adaptés au climat : le froid et la chaleur perturbent le transit."], ["Vigilance", "Consulter, pas d’automédication : les chocs répétés, comme en course, peuvent causer des saignements internes."]]
  ]]], "Choisissez un trouble.");

  const FER = { hem: ["Fer héminique", [15, 35], "Origine animale, bien absorbé : fruits de mer, abats, boudin noir, viande rouge, viande blanche."], non: ["Fer non héminique", [2, 10], "Origine végétale, peu absorbé : légumes secs, graines de courge et de lupin, cacao, quinoa, germes de blé, muesli enrichi, épinards."] };
  let src = "hem";
  const fer = () => {
    const q = val("#fer"), [n, t, x] = FER[src];
    $("#fer-o").textContent = q + " mg";
    $("#fer-out").innerHTML = `<h3>${n} : ${t[0]} à ${t[1]} % absorbés</h3><p>Dans le sang : <b>${fmt(q * t[0] / 100, 1)} à ${fmt(q * t[1] / 100, 1)} mg</b>.</p><p>${x}</p>`;
  };
  seg($("#fer-seg"), Object.keys(FER).map(k => ({ id: k, label: FER[k][0], cls: "min" })), src, k => { src = k; fer(); });
  $("#fer").addEventListener("input", fer); fer();

  /* ---------------- Régimes ---------------- */
  const REG = {
    vg: ["Végétarien", "Exclut la chair animale (viande, poisson). Œufs et produits laitiers sont souvent admis. Facile à équilibrer. Le fer se surveille en endurance à haut niveau et chez les femmes.",
      [["Protéines", "Viandes, poissons, œufs, lait", "Légumineuses + céréales, graines oléagineuses"], ["Fer", "Héminique (animal), non héminique (végétal)", "Non héminique + vitamine C"], ["Calcium", "Produits laitiers, eaux, boissons végétales enrichies", "Pas de risque si on consomme des produits d’origine animale"]],
      [["Légumes", "à volonté"], ["Céréales complètes", "2 à 3 portions"], ["Légumineuses", "2 portions"], ["Fruits", "3 portions"], ["Produits laitiers ou équivalents au soja", "3 portions"], ["Huiles végétales", "à chaque repas, en alternant"]]],
    vl: ["Végétalien", "Exclut aussi œufs, laitages, miel, gélatine et additifs d’origine animale. Supplémentation en vitamine B12 systématique, après un bilan médical : celle des végétaux n’est pas assimilable. Bilan sanguin conseillé chaque année.",
      [["Protéines", "Viandes, poissons, œufs", "Quinoa, soja, légumineuses + céréales"], ["Fer", "Héminique (animal), non héminique (végétal)", "Non héminique + vitamine C"], ["Calcium", "Produits laitiers, eaux, boissons végétales enrichies", "Eaux enrichies, amandes, soja enrichi en calcium et vitamine D"], ["Vitamine B12", "Produits animaux", "<b>Aucun</b> : comprimés ou ampoules"]],
      [["Légumes", "à volonté"], ["Céréales complètes", "2 à 3 portions"], ["Légumineuses", "2 portions"], ["Fruits", "3 portions"], ["Spécialités végétales natures (soja, amande, coco, riz)", "2 à 3 portions"], ["Fruits oléagineux, graines", "30 à 35 g"], ["Huiles végétales", "à chaque repas, en alternant"], ["Graines germées", "en complément"]]]
  };
  const table = (h, r) => `<div class="tbl fl"><table><thead><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${r.map(([a, ...b]) => `<tr><th>${a}</th>${b.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const reg = k => { const [, t, n, j] = REG[k]; $("#reg").innerHTML = `<p style="margin-bottom:12px">${t}</p>${table(["À surveiller", "Sources habituelles", "Remplacement"], n)}<h3 style="margin:16px 0 8px">Sur une journée</h3>${table(["Famille", "Quantité"], j)}`; };
  seg($("#reg-seg"), Object.keys(REG).map(k => ({ id: k, label: REG[k][0], cls: "fl" })), "vg", reg); reg("vg");
  hbars($("#ration"), [{ label: "Céréales complètes", v: 2, text: "2/3 de la ration", cls: "glu" }, { label: "Légumineuses", v: 1, text: "1/3", cls: "pro" }], { max: 3 });
  classer($("#glu-quiz"), ["Avec gluten", "Sans gluten"], [
    ["Le sarrasin", 1], ["L’orge", 0], ["Le riz", 1], ["Le seigle", 0], ["Le triticale", 0], ["Le millet", 1], ["Le manioc", 1], ["L’avoine", 0, "Ce cours la place parmi les céréales à exclure"]
  ]);

  /* ---------------- Recettes ---------------- */
  const R = (nom, pour, ing, prep) => [nom, ["Pour", pour], ["Ingrédients", ing], ["Préparation", prep]];
  puces($("#rec"), [
    ["lai", "Végétariennes", [
      R("Courgettes farcies au soja", "4 personnes", "4 courgettes moyennes, 1 oignon, 1 poivron rouge, 1 à 3 gousses d’ail, 200 g de protéines de soja réhydratées, 200 g de sauce tomate, 3 c. à s. d’huile d’olive, 125 g de riz complet cuit, 3 c. à s. de parmesan râpé, 1 c. à s. d’origan, sel, poivre.", "Couper les courgettes en deux, assaisonner, huiler, cuire 10 min à 180 °C. Faire revenir oignon, poivron et ail 10 min dans 2 c. à s. d’huile. Ajouter le soja en petits morceaux, 5 min. Ajouter sauce tomate, parmesan et origan, 5 min, puis le riz. Garnir les courgettes, cuire 15 min au four."),
      R("Lentilles corail au lait de coco", "4 personnes", "250 g de lentilles corail, 100 g de petits pois frais, 100 g de riz complet, 1 cube de bouillon de légumes, 300 mL de lait de coco, 1 gousse d’ail, 1 oignon, 1 c. à c. de gingembre, de cumin et de coriandre, 1 c. à s. d’huile d’olive, sel, poivre.", "Faire sauter l’oignon et l’ail hachés. Ajouter le riz, couvrir d’eau, ajouter le bouillon, cuire 3 min. Ajouter les lentilles rincées, 8 min. Ajouter lait de coco, petits pois, épices, sel et poivre, encore 5 à 10 min."),
      R("Boules aux abricots secs et noix de cajou", "Non précisé", "150 g d’abricots secs moelleux, 4 dattes medjool, 150 g de noix de cajou (ou amandes, noix, noisettes), 8 c. à s. de noix de coco râpée, plus 3 pour l’enrobage.", "Mixer jusqu’à obtenir une pâte. Former de petites boules, les rouler dans la noix de coco. À manger tout de suite, ou dans les 3 jours au réfrigérateur.")
    ]],
    ["fl", "Végétaliennes", [
      R("Gratin de quinoa aux épinards", "6 personnes", "1 tasse de quinoa cru, 2 tasses d’eau ou de bouillon de légumes, 300 g d’épinards, 1 oignon, 30 g de noisettes, 1 L de lait de soja, 50 g de margarine, 50 g de farine, levure maltée, huile d’olive, sel, poivre.", "Cuire le quinoa 10 min à feu doux, laisser reposer. Faire un roux avec la margarine et la farine, ajouter lentement le lait de soja : c’est la béchamel végétalienne. Faire revenir l’oignon, puis les épinards. Mélanger avec la béchamel, le quinoa et les noisettes. Saupoudrer de levure maltée, gratiner 15 min à 200 °C."),
      R("Petit épeautre, crème de légumes verts", "4 personnes", "200 g de petits pois, 150 g d’asperges vertes, 200 g de pois gourmands, 20 cL de crème de coco, persil, romarin et thym frais, huile d’olive, 1 oignon, une demi-gousse d’ail, 50 cL de bouillon de légumes, 400 g de petit épeautre complet, 1 pincée de bicarbonate de soude, sel, poivre.", "Cuire l’épeautre 45 min avec le bicarbonate. Cuire les asperges 15 min à la vapeur douce. Dorer l’oignon et l’ail, ajouter les petits pois et les pois gourmands, 5 à 10 min. Verser la crème de coco et le bouillon chaud, cuire 10 min. Ajouter la moitié des asperges, 10 min, puis mixer. Servir avec l’épeautre, les herbes et le reste des asperges.")
    ]]
  ], "Choisissez une recette.");
})();
