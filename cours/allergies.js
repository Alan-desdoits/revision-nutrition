/* ==========================================================================
   Cours : Allergies et intolérances alimentaires
   Source : documents/finis/Allergies et intolérances alimentaires.docx
   ========================================================================== */
(function () {
  const { $, seg, puces, etapes, classer } = window.Fiches;
  const ul = l => `<ul>${l.map(x => `<li>${x}</li>`).join("")}</ul>`;
  // Choix segmenté qui redessine un bloc : data = { id: [libellé, ...contenu] }
  const choix = (id, data, depart, cls, draw) => seg($(id), Object.keys(data).map(k => ({ id: k, label: data[k][0], cls })), depart, k => draw(data[k], k));

  /* ---------------- Distinguer ---------------- */
  const DOSE = {
    trace: ["Une trace", "Réaction possible, même sévère, chez les personnes les plus sensibles.", "La réaction est proportionnelle à la dose : une trace compte peu."],
    peu: ["Un peu de lait dans le café", "Interdit : l’éviction est stricte.", "Souvent toléré par une personne intolérante au lactose."],
    bol: ["Un grand bol de lait", "Interdit : l’éviction est stricte.", "Trop pour une personne intolérante au lactose : ballonnements, douleurs, diarrhées."]
  };
  choix("#dose-seg", DOSE, "trace", "ink", d => { $("#dose").innerHTML = `<div class="result bad-f"><h3>Allergie</h3><p>${d[1]}</p></div><div class="result glu"><h3>Intolérance</h3><p>${d[2]}</p></div>`; });
  classer($("#dist-quiz"), ["Allergie", "Intolérance"], [
    ["Une trace d’arachide suffit", 0], ["Il manque une enzyme", 1, "C’est le déficit enzymatique"], ["Le système immunitaire se trompe", 0], ["Les symptômes suivent la quantité mangée", 1], ["Le pronostic vital peut être engagé", 0], ["Migraine après un fromage affiné riche en tyramine", 1, "Réaction pharmacologique"]
  ]);

  /* ---------------- Mécanismes ---------------- */
  // IgE posées sur le bord de la cellule (rayon 66), une par angle
  const IG = [-50, 0, 50, -130, 130].map(a => [160 + 81 * Math.sin(a * Math.PI / 180), 120 - 81 * Math.cos(a * Math.PI / 180), a]);
  const schema = k => {
    const lie = k === "declenche";
    const ig = IG.map(([x, y, r]) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})"><path d="M0 16V0L-9 -12M0 0L9 -12" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>${lie ? `<circle cx="0" cy="-19" r="8" fill="var(--bad)"/>` : ""}</g>`).join("");
    const grains = [[135, 105], [160, 92], [185, 105], [130, 135], [160, 148], [190, 135]];
    const sortie = [[60, 120], [40, 100], [36, 136], [262, 120], [284, 100], [284, 138], [160, 216], [138, 226], [184, 226]];
    return `<svg viewBox="0 0 320 240" role="img" aria-label="${lie ? "Les allergènes se lient aux IgE : le mastocyte libère son histamine" : "Les IgE se fixent à la surface du mastocyte, qui garde son histamine"}" style="width:100%;max-width:360px;margin:auto;display:block">
      <circle cx="160" cy="120" r="66" fill="var(--bad-s)" stroke="var(--bad)" stroke-width="2.5" ${lie ? 'stroke-dasharray="9 6"' : ""}/>
      ${(lie ? grains.slice(0, 2).concat(sortie) : grains).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="var(--glu-m)" stroke="var(--glu)" stroke-width="1.5"/>`).join("")}
      ${lie ? "" : [[26, 30], [52, 20], [34, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="var(--bad)"/>`).join("")}
      ${ig}<text x="160" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="var(--fg)">Mastocyte</text></svg>
      <div class="pills" style="justify-content:center"><span class="ink">Y : IgE</span><span class="bad-f">Rond rouge : allergène</span><span class="glu">Petit rond jaune : histamine</span></div>`;
  };
  const MECA = {
    sensibilise: ["Premier contact", "La sensibilisation", "Chez une personne prédisposée (<b>terrain atopique</b>), le système immunitaire prend une protéine alimentaire pour un danger. Il produit des <b>IgE</b>, qui se fixent sur les mastocytes et les basophiles.", ["<b>Aucun symptôme</b>, mais le corps est sensibilisé", "Plus fréquent avec des antécédents d’allergie respiratoire (pollens, acariens) ou cutanée (eczéma)"]],
    declenche: ["Nouvelle ingestion", "Le déclenchement", "L’allergène se lie aux IgE déjà en place. Les mastocytes libèrent en masse <b>histamine</b>, <b>leucotriènes</b> et <b>prostaglandines</b> : vaisseaux dilatés et plus perméables, muscles lisses contractés.", ["Rougeurs, démangeaisons, urticaire, œdème", "Douleurs abdominales, vomissements", "Toux, difficultés respiratoires", "Cas graves : chute de tension, choc anaphylactique"]]
  };
  choix("#meca-seg", MECA, "sensibilise", "bad-f", (m, k) => { $("#meca-svg").innerHTML = schema(k); $("#meca").innerHTML = `<h3>${m[1]}</h3><p>${m[2]}</p>${ul(m[3])}`; });
  puces($("#acteurs"), [
    ["ink", "Anticorps", [
      ["Un anticorps", ["C’est quoi", "Une protéine produite par les lymphocytes B face à un agent étranger (bactérie, virus, allergène)."], ["Rôle", "Reconnaître un seul antigène précis et s’y lier, comme une clé dans sa serrure. Le système immunitaire peut alors neutraliser, détruire ou éliminer l’intrus."], ["Types", "IgA, IgG, IgM, IgE, IgD."]],
      ["IgE", ["Rôle", "Impliquées dans les réactions allergiques."]],
      ["IgG", ["Rôle", "Les plus nombreuses. Protection durable contre les infections."]],
      ["IgA", ["Rôle", "Protègent les muqueuses : intestins, voies respiratoires."]],
      ["IgM", ["Rôle", "Première réponse à une infection."]]
    ]],
    ["bad-f", "Cellules et médiateurs", [
      ["Mastocytes", ["Où", "Dans les tissus : peau, muqueuses respiratoires et digestives."], ["Rôle", "Ils libèrent aussitôt l’histamine et d’autres médiateurs quand leurs IgE reconnaissent l’allergène."]],
      ["Basophiles", ["Où", "Dans le sang : un type de globules blancs."], ["Rôle", "Activés par les IgE, ils libèrent des substances comme l’histamine."]],
      ["Lymphocytes T", ["Rôle", "Ils agissent dans les allergies retardées, sans participation directe des IgE."]],
      ["Histamine", ["Effet", "Elle rend les capillaires plus perméables : rougeur, œdème, démangeaisons."]]
    ]]
  ], "Choisissez un acteur.");
  const CROIS = {
    bouleau: ["Pollen de bouleau", "Pomme, poire, noisette"],
    arachide: ["Arachide", "Soja, pois, lentilles (légumineuses) et fruits à coque"],
    coque: ["Un fruit à coque", "D’autres fruits à coque : réactions croisées fréquentes"],
    poisson: ["Un poisson", "Souvent tous les poissons"]
  };
  choix("#crois-seg", CROIS, "bouleau", "min", c => { $("#crois").innerHTML = `<span class="tag">Réaction possible aussi à</span><h3>${c[1]}</h3>`; });

  /* ---------------- Signes ---------------- */
  puces($("#sg"), [
    ["bad-f", "Par zone", [
      ["Peau", ["Fréquence", "Les signes les plus fréquents, souvent les premiers."], ["Urticaire", "Plaques rouges, surélevées, très irritantes, souvent migrantes."], ["Œdème de Quincke", "Gonflement rapide des paupières, des lèvres, du visage ou de la gorge."], ["Eczéma, dermatite atopique", "Inflammation chronique, surtout chez l’enfant allergique au lait ou à l’œuf."]],
      ["Digestion", ["Qui", "Fréquent chez le nourrisson et le jeune enfant, possible chez l’adulte."], ["Signes", "Nausées, vomissements parfois immédiats, douleurs ou crampes, diarrhée, plus rarement constipation."], ["Nourrisson", "Coliques, reflux, selles sanglantes dans les formes sévères. Sans prise en charge : croissance ralentie, refus de manger."]],
      ["Respiration", ["Pourquoi s’en méfier", "Évolution rapide possible vers une détresse respiratoire."], ["Rhinite", "Nez bouché, éternuements, écoulement."], ["Bronches", "Toux sèche, sifflements, oppression thoracique."], ["Asthme allergique", "Souvent associé à des allergies alimentaires chez l’enfant atopique."]]
    ]],
    ["min", "Dans le temps", [
      ["Formes retardées", ["Délai", "Plusieurs heures, voire plusieurs jours."], ["Qui", "Fréquentes chez les nourrissons allergiques aux protéines du lait de vache."], ["Signes", "Coliques persistantes, troubles du transit, retard de croissance, fatigue chronique liée à la malabsorption."], ["Piège", "Elles passent inaperçues ou sont prises pour une intolérance."]]
    ]]
  ], "Choisissez une zone.");
  classer($("#sg-quiz"), ["Peau", "Digestion", "Respiration"], [
    ["Plaques rouges qui se déplacent", 0, "C’est l’urticaire"], ["Sifflements et oppression thoracique", 2], ["Paupières et lèvres qui gonflent", 0, "Œdème de Quincke"], ["Vomissements juste après le repas", 1], ["Nez bouché, éternuements", 2, "Rhinite allergique"]
  ]);

  /* ---------------- Les 14 allergènes ---------------- */
  const S = t => ["Dans la liste", t || "Déclaration obligatoire. Le cours ne le détaille pas davantage."];
  puces($("#liste14"), [
    ["lai", "Animaux", [
      ["Lait", ["Protéines", "Bêta-lactoglobuline, caséine, alpha-lactalbumine."], ["Qui", "Très fréquent chez le nourrisson et le jeune enfant."], ["Signes", "Vomissements, diarrhées, coliques ; eczéma, urticaire ; signes respiratoires."], ["Évolution", "Disparaît avant 5 ans dans la majorité des cas."], ["En attendant", "Laits de substitution : hydrolysats de protéines, formules à base d’acides aminés."]],
      ["Œufs", ["Protéines", "Dont l’ovalbumine et l’ovomucoïde."], ["Qui", "Courant chez l’enfant, dès les premiers mois de vie."], ["Cuisson", "Elle modifie certaines protéines : certains enfants tolèrent l’œuf cuit, pas l’œuf cru."], ["Évolution", "Disparaît le plus souvent avec l’âge. Éviction complète en attendant."]],
      ["Poissons", ["Protéine", "La parvalbumine, très stable à la chaleur."], ["À savoir", "Allergie à un poisson : souvent à tous les poissons."], ["Contamination", "Poêle, huile ou vapeur de cuisson peuvent suffire."], ["Évolution", "Souvent persistante toute la vie."]],
      ["Crustacés", ["Exemples", "Crevettes, crabes, homards."], ["Qui", "Avec poissons et mollusques, parmi les plus fréquents chez l’adulte."], ["Évolution", "Persiste à vie."]],
      ["Mollusques", ["Exemples", "Huîtres, moules, calamars, escargots."], ["À savoir", "Réactions similaires à celles des poissons, souvent toute la vie."]]
    ]],
    ["glu", "Végétaux", [
      ["Céréales avec gluten", ["Lesquelles", "Blé, seigle, orge, avoine, épeautre, kamut."], ["Protéines du blé", "Gliadines, gluténines, albumines, globulines."], ["Allergie au blé", "Réaction immédiate : urticaire, asthme, troubles digestifs."]],
      ["Arachides", ["Danger", "Risque élevé d’anaphylaxie, même avec des traces infimes."], ["Pourquoi", "Protéines très stables à la chaleur et à la digestion."], ["Évolution", "Persiste souvent à l’âge adulte. Éviction stricte et permanente."], ["Croisées", "Soja, pois, lentilles, fruits à coque."]],
      ["Soja", ["Où", "Sauces, desserts, substituts de viande, laits végétaux."], ["Qui", "Surtout les enfants allergiques à l’arachide. Plus rare chez l’adulte : signes digestifs ou cutanés."], ["Selon le cours", "Perturbateur endocrinien, mais favorable contre les maladies cardiovasculaires et l’ostéoporose."]],
      ["Fruits à coque", ["Lesquels", "Noix, noisettes, amandes, pistaches, noix de cajou, du Brésil, de pécan."], ["Danger", "Réactions immédiates sévères, parfois avec de très petites quantités."], ["Cuisson", "Allergènes très résistants à la cuisson et à la digestion."], ["Évolution", "Persiste à vie."]],
      ["Graines de sésame", S()],
      ["Lupin", S("Utilisé dans certaines farines et des produits végétariens.")],
      ["Céleri", S()], ["Moutarde", S()]
    ]],
    ["ink", "Additifs", [
      ["Sulfites", S("Anhydride sulfureux et sulfites, à plus de 10 mg/kg.")]
    ]]
  ], "Choisissez un allergène.");
  classer($("#dur-quiz"), ["Disparaît souvent", "Persiste souvent"], [
    ["Lait de vache", 0, "Avant 5 ans dans la majorité des cas"], ["Arachide", 1], ["Œuf", 0], ["Fruits à coque", 1], ["Crustacés", 1]
  ]);

  /* ---------------- Diagnostic ---------------- */
  etapes($("#dg"), [
    ["L’interrogatoire clinique", "<p>Première étape, souvent la plus importante. Le médecin ou l’allergologue cherche un <b>lien chronologique</b> entre l’aliment et les symptômes.</p>"],
    ["Les prick-tests", "<p>Une goutte d’extrait allergénique sur l’avant-bras, puis une légère piqûre à travers la goutte. Après <b>15 à 20 minutes</b>, une papule rouge et gonflée indique une sensibilisation.</p><ul><li><b>Intérêt</b> : rapide, peu invasif, peu coûteux, plusieurs allergènes en une séance</li><li><b>Limites</b> : inadapté aux allergies retardées ; certains médicaments (antihistaminiques) doivent être arrêtés pour le test</li></ul>"],
    ["Le dosage sanguin des IgE", "<p>Il mesure les IgE spécifiques d’un allergène. Utile si les prick-tests sont impossibles (eczéma étendu, dermographisme, antihistaminiques en cours), ou en complément.</p><ul><li><b>Intérêt</b> : quantitatif et reproductible</li><li><b>Limite</b> : il ne prédit pas toujours la sévérité</li></ul>"],
    ["Le test de provocation orale (TPO)", "<p>La <b>méthode de référence</b>. La personne, à jeun et sous observation constante à l’hôpital ou en service spécialisé, mange des quantités croissantes de l’aliment (cru, cuit ou caché). À la moindre réaction, on arrête et on traite.</p><ul><li><b>Intérêt</b> : confirme l’allergie ou la tolérance, évalue le seuil de réactivité</li><li><b>Limites</b> : risque de réaction grave ; réservé aux cas où les autres tests sont insuffisants ou contradictoires</li></ul>"]
  ], "ink");
  classer($("#dg-quiz"), ["Prick-test", "Dosage des IgE", "Provocation orale"], [
    ["Le patient a un eczéma étendu", 1, "Le prick-test est impossible"], ["La méthode de référence", 2], ["Une papule apparaît sur l’avant-bras", 0], ["Les autres tests se contredisent", 2], ["Plusieurs allergènes testés en une séance", 0]
  ]);

  /* ---------------- Vivre avec une allergie ---------------- */
  const SUB = {
    lait: ["Sans lait", "Calcium et vitamine D", ["Boissons végétales enrichies (soja, amande, avoine)", "Eaux riches en calcium", "Légumes verts", "Amandes"]],
    oeuf: ["Sans œuf", "Protéines", ["Tofu soyeux", "Compote", "Graines de lin moulues", "Produits sans œuf"]],
    gluten: ["Sans gluten", "Fibres et vitamines du groupe B", ["Riz, maïs, quinoa", "Sarrasin, millet", "Légumineuses", "Produits certifiés sans gluten"]],
    poisson: ["Sans poisson ni fruits de mer", "Oméga-3", ["Huiles de colza et de noix", "Graines de lin", "Noix", "Compléments végétaux à base d’algues"]]
  };
  choix("#sub-seg", SUB, "lait", "good-f", s => { $("#sub").innerHTML = `<div class="g2"><div class="result bad-f"><span class="tag">À surveiller</span><h3>${s[1]}</h3></div><div class="result good-f"><span class="tag">${s[0] === "Sans œuf" ? "Substituts culinaires" : "À privilégier"}</span>${ul(s[2])}</div></div>`; });
  classer($("#cache-quiz"), ["Lait", "Œuf"], [["Caséine", 0], ["Albumine", 1], ["Lactosérum", 0], ["Ovomucoïde", 1], ["Bêta-lactoglobuline", 0]]);

  /* ---------------- L'intolérance ---------------- */
  puces($("#org"), [["glu", "Causes", [
    ["Déficit enzymatique", ["Fréquence", "La cause la plus fréquente."], ["Exemple", "Le lactose, quand la lactase manque."], ["Gravité", "Pas dangereux. L’inconfort varie selon la quantité et la personne."]],
    ["Substances bioactives", ["Nom", "Réactions pharmacologiques, dose-dépendantes, variables d’une personne à l’autre."], ["Histamine", "Vin rouge, thon, fromages fermentés : bouffées de chaleur, démangeaisons, maux de tête."], ["Caféine, théobromine", "Elles stimulent le système nerveux : palpitations, anxiété."], ["Tyramine", "Charcuteries, fromages affinés : migraines chez les personnes sensibles."]],
    ["Additifs", ["Nom", "Réactions pseudo-allergiques : elles imitent l’allergie, sans activer l’immunité."], ["Sulfites", "Vin, fruits secs, produits transformés : toux, asthme, rougeurs du visage."], ["Glutamate (E621)", "Parfois maux de tête, sensations de chaleur."], ["Colorants, conservateurs", "Certains donnent des symptômes digestifs ou cutanés."]],
    ["Gluten", ["Maladie cœliaque", "Maladie auto-immune : le cours la classe ici comme une forme particulière d’intolérance."], ["Sensibilité non cœliaque", "Inconfort sans lésion ni réaction auto-immune."]]
  ]]], "Choisissez une cause.");
  classer($("#int-quiz"), ["Lactose", "Histamine", "Tyramine", "Sulfites", "Caféine"], [
    ["Maux de tête et bouffées de chaleur après du thon", 1], ["Ballonnements après un grand bol de lait", 0], ["Palpitations et anxiété", 4], ["Toux après des fruits secs", 3], ["Migraine après de la charcuterie", 2]
  ]);

  /* ---------------- Gérer l'intolérance ---------------- */
  let disp = "oui", retour = "oui";
  const ev = () => {
    const o = $("#ev"); if (!o) return;
    $("#ev2-bloc").hidden = disp !== "oui";
    const [c, t, p] = disp !== "oui" ? ["ink", "Ce n’est pas confirmé", "Le cours ne détaille pas ce cas. Il demande un bilan médical complet pour écarter d’autres causes."]
      : retour === "oui" ? ["glu", "Intolérance confirmée", "On retient la quantité tolérée et on adapte les repas, sans éviction excessive."]
        : ["good-f", "L’aliment est toléré", "Le retour des symptômes aurait confirmé l’intolérance. Une éviction inutile expose aux carences."];
    o.className = "result " + c; o.innerHTML = `<h3>${t}</h3><p>${p}</p>`;
  };
  seg($("#ev1"), [{ id: "oui", label: "disparaissent", cls: "glu" }, { id: "non", label: "persistent", cls: "glu" }], disp, v => { disp = v; ev(); });
  seg($("#ev2"), [{ id: "oui", label: "réapparaissent", cls: "glu" }, { id: "non", label: "ne reviennent pas", cls: "glu" }], retour, v => { retour = v; ev(); });
  puces($("#tests"), [["ink", "Tests", [
    ["Lactose, fructose, sorbitol", ["Test", "Test respiratoire à l’hydrogène (H₂)."], ["Principe", "La personne avale une dose de sucre. Mal digéré, il fermente dans le côlon et produit de l’hydrogène, mesuré dans l’air expiré."], ["Résultat", "Une élévation importante confirme la mauvaise digestion."], ["Atouts", "Simple, indolore, fiable."]],
    ["Maladie cœliaque", ["Prise de sang", "Anticorps anti-transglutaminase et anti-endomysium."], ["Confirmation", "Biopsie de l’intestin grêle : atrophie des villosités."]],
    ["Histamine", ["Mesure", "Activité de la DAO (diamine oxydase), l’enzyme qui dégrade l’histamine."]]
  ]]], "Choisissez une substance ou une maladie.");
  const PEC = {
    lactose: ["Lactose", "Limiter selon la tolérance", ["Beurre et fromages affinés souvent bien tolérés", "Laits délactosés, yaourts enrichis en ferments lactiques, boissons végétales", "Pas d’éviction totale inutile : préserver le calcium"]],
    coel: ["Maladie cœliaque", "Éviction stricte et définitive du gluten", ["Exclure blé, orge, seigle, épeautre, kamut", "Seulement des aliments certifiés « sans gluten »", "Surveiller fer, calcium et vitamines B"]],
    hista: ["Histamine", "Éviter les aliments riches en histamine", ["Poissons bleus, fromages fermentés, charcuteries, vin rouge", "Favoriser une alimentation fraîche et peu transformée"]],
    addi: ["Additifs", "Repérer les codes E", ["Sulfites : E220 à E228", "Glutamate : E621", "Limiter les aliments ultra-transformés"]]
  };
  choix("#pec-seg", PEC, "lactose", "good-f", p => { $("#pec").innerHTML = `<div class="result ${p[0] === "Maladie cœliaque" ? "bad-f" : "good-f"}"><h3>${p[1]}</h3>${ul(p[2])}</div>`; });

  /* ---------------- Prévenir ---------------- */
  const PREV = {
    un: ["Primaire", "Avant la sensibilisation", "Limiter le risque de développer une allergie, surtout chez les nourrissons au terrain atopique familial.", ["Allaitement maternel", "Introduction précoce et progressive des aliments", "Microbiote diversifié et stable"]],
    deux: ["Secondaire", "Après la sensibilisation", "Éviter les réactions et réduire les complications. Le suivi s’adapte à la tolérance, à l’âge et au mode de vie.", ["Éviction ciblée et justifiée", "Attention aux contaminations croisées", "Information sur les situations à risque : restauration, produits transformés", "Préparation à l’urgence : elle relève du suivi médical"]],
    trois: ["Tertiaire", "Vivre avec, dans la durée", "Pour les personnes déjà diagnostiquées : préserver l’état nutritionnel, la qualité de vie et l’autonomie.", ["Réintroduction progressive pour certaines allergies infantiles : elle augmente le seuil de tolérance, toujours avec un spécialiste, jamais seul", "Éducation nutritionnelle : prévenir les carences, trouver des alternatives sûres et équivalentes, manger varié et avec plaisir"]]
  };
  choix("#prev-seg", PREV, "un", "good-f", p => { $("#prev").innerHTML = `<div class="result good-f"><span class="tag">${p[1]}</span><p>${p[2]}</p>${ul(p[3])}</div>`; });
  classer($("#prev-quiz"), ["Primaire", "Secondaire", "Tertiaire"], [
    ["Faire goûter de l’œuf cuit à un bébé en bonne santé, entre 4 et 6 mois", 0], ["Éviter les contaminations croisées après la sensibilisation", 1], ["Trouver des alternatives équivalentes pour la vie entière", 2], ["Allaiter un nourrisson à risque", 0], ["Suivre un protocole de réintroduction avec un spécialiste", 2]
  ]);
})();
