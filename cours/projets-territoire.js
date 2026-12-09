/* ==========================================================================
   Cours : Projets alimentaires de territoire
   Source : documents/finis/Projets alimentaires de territoire.docx
   ========================================================================== */
(function () {
  const { $, seg, puces, etapes, classer } = window.Fiches;

  /* ---------------- Acteurs ---------------- */
  puces($("#act"), [["good-f", "", [
    ["Collectivités locales", ["Qui", "Communes, départements, région."], ["Rôle", "Coordonner, donner une cohérence politique, mobiliser des financements."]],
    ["Agriculteurs et entreprises", ["Rôle", "Apporter savoir-faire, production et connaissance du terrain."]],
    ["Associations et ONG", ["Rôle", "Relayer auprès de la population : sensibilisation, éducation alimentaire, lutte contre le gaspillage."]],
    ["Habitants", ["Rôle", "Participer : ateliers, conseils citoyens, jardins partagés, coopératives de consommateurs."]]
  ]]], "Choisissez un acteur pour voir son rôle.");
  classer($("#act-quiz"), ["Collectivités", "Agriculteurs et entreprises", "Associations", "Habitants"], [
    ["Mobiliser une subvention et coordonner le projet", 0], ["Animer une campagne contre le gaspillage", 2],
    ["Créer une coopérative de consommateurs", 3], ["Apporter la production et la connaissance du terrain", 1]
  ]);

  /* ---------------- Étapes et niveaux ---------------- */
  etapes($("#etp"), [
    ["Réaliser un diagnostic territorial", "<p>Une analyse partagée de la situation locale.</p><ul><li><b>Atouts</b> : productions variées, artisans, marchés de proximité.</li><li><b>Fragilités</b> : manque de producteurs, importations, gaspillage, accès difficile à une alimentation de qualité.</li></ul>"],
    ["Mobiliser les acteurs locaux", "<p>Agriculteurs, associations, collectivités, entreprises agroalimentaires, commerçants, artisans, citoyens. Leur implication garantit une stratégie partagée et adaptée au terrain.</p>"],
    ["Élaborer une stratégie commune", "<p>À partir du diagnostic : des objectifs clairs et des actions concrètes. Circuits courts, sensibilisation des habitants, offre en restauration collective, nouvelles installations agricoles.</p>"],
    ["Mettre en œuvre et suivre", "<p>Les initiatives sont lancées, puis évaluées régulièrement pour mesurer leur impact. On ajuste selon les besoins et pour garder la dynamique collective.</p>"]
  ], "good-f");
  const NIV = {
    1: ["PAT émergent", "La phase de lancement : le territoire définit sa stratégie, identifie ses priorités et engage les premières actions.", "Durée : généralement trois ans."],
    2: ["PAT opérationnel", "La maturité : le projet est intégré aux politiques du territoire (urbanisme, environnement, santé). Ses actions sont suivies et évaluées.", "Cette reconnaissance peut ouvrir un soutien financier renforcé de l’État. Dans l’exemple de Tarn-Agout, elle dure 5 ans."]
  };
  $("#niv").setAttribute("data-nohide", "");
  seg($("#niv"), [{ id: "1", label: "Niveau 1", cls: "ink" }, { id: "2", label: "Niveau 2", cls: "good-f" }], "1", k => {
    $("#niv-out").innerHTML = `<h3>${NIV[k][0]}</h3><p>${NIV[k][1]}</p><p>${NIV[k][2]}</p>`;
  });

  /* ---------------- Financements ---------------- */
  puces($("#fin"), [["glu", "", [
    ["Europe", ["FEADER", "Fonds européen agricole pour le développement rural, surtout via les initiatives LEADER : projets innovants et de proximité."], ["FEDER", "Fonds européen de développement régional : aménagement et développement durable."]],
    ["État et collectivités", ["Collectivités", "Régions, départements, intercommunalités, communes : subventions directes ou intégration dans les politiques locales."], ["Appels à projets", "PNA, ADEME, France Relance, etc."]],
    ["Privé et partenaires", ["Fondations, associations", "Alimentation durable, solidarité, éducation."], ["Partenariats locaux", "Entreprises, coopératives, acteurs économiques."]],
    ["Ressources propres", ["Exemples", "Manifestations, vente de services d’accompagnement, plateformes logistiques, groupements d’achat."]]
  ]]], "Choisissez une source de financement.");

  /* ---------------- Exemples ---------------- */
  const card = (c, h, t) => `<div class="card ${c}"><h3>${h}</h3><p>${t}</p></div>`;
  const EX = {
    mouans: `<p>Commune d’environ 10 000 habitants (Alpes-Maritimes), lauréate du PNA en 2017. Toutes les générations et tout le tissu local participent.</p>
      <div class="g2"><div class="card tint good-f"><span class="tag">Cantine bio et locale</span><div class="big">100 %</div><p>Grâce à une <b>régie municipale agricole</b>. Elle a surmonté la pression foncière et touristique et réinstallé des agriculteurs.</p></div>
      <div class="card tint good-f"><span class="tag">Familles qui ont changé leurs pratiques</span><div class="big">≈ 87 %</div><p>D’après une enquête locale : plus de produits de qualité, locaux, respectueux de l’environnement.</p></div></div>
      <h2 class="sec">Ses cinq axes</h2><div class="grid">${card("", "Installer et protéger", "Soutenir l’installation d’agriculteurs et protéger le foncier agricole.")}${card("", "Structurer l’économie locale", "Circuits courts et échanges de proximité autour de l’alimentation durable.")}${card("", "Sensibiliser tous les publics", "La Maison d’éducation à l’alimentation durable forme et expérimente.")}${card("", "Mobiliser la recherche", "Mesurer les impacts sociaux et environnementaux.")}${card("", "Diffuser l’expérience", "Partager avec d’autres collectivités françaises et européennes.")}</div>`,
    tarn: `<p>Communauté de communes Tarn-Agout (CCTA) : un plan d’action 2024-2029, fondé sur un diagnostic partagé. Le PAT anime le territoire avec producteurs, familles et écoles.</p>
      <div class="g3">${card("tint good-f", "À la cantine", "Plus de produits locaux dans la restauration scolaire.")}${card("tint good-f", "Avec les ruches", "Des ruches communales à visée pédagogique.")}${card("tint good-f", "Avec les citoyens", "Des défis autour de l’alimentation bas carbone.")}</div>
      <div class="flow"><div class="st"><span class="tag">Août 2021</span><b>Niveau 1</b><p>Phase d’émergence, trois ans.</p></div><div class="st"><span class="tag">2024</span><b>Niveau 2</b><p>PAT opérationnel pour 5 ans, avec droit à une subvention de l’État.</p></div></div>`,
    flandre: `<p>Cœur de Flandre Agglomération : niveau 2 atteint fin 2024. Ici, le PAT organise les filières et planifie leur évolution.</p>
      <div class="card tint good-f"><span class="tag">L’innovation</span><h3>La « toile de la transition agricole et agroalimentaire »</h3><p>Une carte interactive qui relie producteurs, transformateurs, distributeurs et consommateurs.</p><ul><li>Qui produit quoi ?</li><li>Où les produits sont-ils transformés ?</li><li>Par quels circuits sont-ils distribués ?</li><li>Où sont-ils consommés ?</li></ul></div>
      <p>Elle aide à coordonner les politiques locales, à soutenir les filières fragiles et à créer des synergies au-delà des limites administratives.</p>`
  };
  seg($("#ex-seg"), [{ id: "mouans", label: "Mouans-Sartoux", cls: "good-f" }, { id: "tarn", label: "Tarn-Agout", cls: "good-f" }, { id: "flandre", label: "Cœur de Flandre", cls: "good-f" }], "mouans", k => { $("#ex-out").innerHTML = EX[k]; });
})();
