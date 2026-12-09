/* ==========================================================================
   Cours : Réglementation en sécurité sanitaire
   Source : documents/finis/Réglementation en sécurité sanitaire.docx
   ========================================================================== */
(function () {
  const { $, seg, puces, classer } = window.Fiches;

  puces($("#prin"), [["ink", "", [
    ["Précaution", ["Idée", "Agir face à un doute sérieux, sans attendre toutes les preuves scientifiques."], ["À retenir", "Mieux vaut agir trop tôt que trop tard."]],
    ["Prévention", ["Idée", "Réduire la probabilité d’un risque déjà bien connu."], ["Exemples", "Hygiène en restauration collective, limites de contaminants dans l’eau ou les aliments, vaccination."]],
    ["Traçabilité", ["Idée", "Suivre tout produit, de la production au consommateur."], ["Intérêt", "Retrouver vite les lots concernés sans bloquer tout le marché."]],
    ["Responsabilité", ["Idée", "Chaque acteur répond de ses pratiques, pas seulement l’État."], ["Conséquence", "Des sanctions, une responsabilité civile ou pénale."]],
    ["Transparence", ["Idée", "Dire comment les risques sont gérés."], ["Exemples", "Alertes, rappels de produits, bilans sanitaires : la confiance du public fonde la légitimité des règles."]]
  ]]], "Choisissez un principe.");
  classer($("#prin-quiz"), ["Précaution", "Prévention", "Traçabilité", "Responsabilité", "Transparence"], [
    ["Suspendre une substance sur un doute sérieux, sans preuve définitive", 0], ["Imposer des règles d’hygiène dans les cantines", 1, "Le risque est déjà connu"],
    ["Retrouver les magasins qui ont reçu un lot contaminé", 2], ["Publier les rappels de produits", 4], ["Poursuivre un restaurateur négligent", 3]
  ]);

  puces($("#monde-ex"), [
    ["ink", "Monde", [
      ["OMS", ["Rôle", "Orientations générales, surveillance des épidémies, recommandations aux États."], ["Exemple", "Protocoles de dépistage et de vaccination pendant la COVID-19."], ["Texte", "Le règlement sanitaire international (RSI) oblige les États à signaler vite toute menace de portée mondiale."]],
      ["FAO", ["Nom", "Organisation des Nations Unies pour l’alimentation et l’agriculture."], ["Texte", "Le Codex Alimentarius : hygiène, étiquetage, additifs, contaminants. Une référence pour les échanges commerciaux."]],
      ["OMSA", ["Nom", "Organisation mondiale de la santé animale, ancien OIE."], ["Rôle", "Surveiller les maladies animales, surtout les zoonoses (grippe aviaire, rage)."]],
      ["Conventions", ["Stockholm", "Polluants organiques persistants."], ["REACH", "Règlement de l’Union européenne sur les produits chimiques, devenu une référence."]]
    ]],
    ["good-f", "Europe", [["Union européenne", ["Outils", "Paquet Hygiène, EFSA (aliments), EMA (médicaments)."], ["Intérêt", "Des règles communes : libre circulation et haut niveau de protection."]]]]
  ], "Choisissez une organisation.");
  classer($("#txt-quiz"), ["178/2002", "852/2004", "853/2004", "183/2005", "2017/625"], [
    ["L’obligation HACCP", 1], ["La création de l’EFSA et du RASFF", 0], ["L’agrément pour les denrées d’origine animale", 2], ["L’organisation des contrôles officiels", 4], ["L’hygiène des aliments pour animaux", 3]
  ]);

  puces($("#fr"), [
    ["ink", "Ministères", [["Santé", ["Pilote", "Produits de santé et établissements de soins."]], ["Agriculture", ["Supervise", "Hygiène des denrées, santé animale, sécurité des végétaux."]], ["Transition écologique", ["Intervient sur", "L’environnement et les produits chimiques."]]]],
    ["good-f", "Agences", [["ANSES", ["Évalue", "Les risques liés aux aliments, pesticides, produits chimiques, expositions professionnelles."]], ["ANSM", ["Contrôle", "La mise sur le marché des médicaments et dispositifs médicaux ; surveille leurs effets indésirables."]], ["Santé publique France", ["Assure", "Veille sanitaire, prévention, gestion des crises."]]]],
    ["glu", "Terrain", [["DGCCRF", ["Contrôle", "Les produits commercialisés : sécurité et étiquetage."]], ["ARS", ["Surveille", "Établissements de santé, hygiène alimentaire collective ; participe aux alertes locales."]], ["DDPP", ["Inspecte", "Dans chaque département ; relais direct des entreprises et des citoyens."]]]]
  ], "Choisissez une autorité.");

  const SYS = {
    nat: ["<b>Direction générale de la santé</b> : pilote. <b>Autres ministères</b> (DGAL, DGCCRF, DGPR…) : risques spécifiques. <b>Haut Conseil de la santé publique</b> : expertise. <b>Autorités et agences</b> : évaluent, recommandent, voire police sanitaire (ANSM, ANSES, ASN).",
      [["pro", "Population", [["SPF", "Santé publique France : prévention, surveillance épidémiologique, investigation, intervention"]]],
       ["fl", "Environnement", [["ANSES", "environnement, alimentation, travail, produits de consommation, médicaments vétérinaires"], ["ASN", "Autorité de sûreté nucléaire : radioprotection et sûreté"], ["IRSN", "Institut de radioprotection et de sûreté nucléaire : expertise"]]],
       ["glu", "Produits de santé et pratiques", [["HAS", "Haute Autorité de santé : qualité des pratiques"], ["ANSM", "sécurité des produits de santé"], ["EFS", "Établissement français du sang : produits sanguins"], ["ABM", "Agence de la biomédecine : produits issus du corps humain, hors sang"], ["INCa", "Institut national du cancer : prises en charge"]]]]],
    reg: ["<b>Agence régionale de santé</b> : coordination territoriale. <b>Structures régionales de vigilances et d’appui</b> : signalements, investigation, appui aux professionnels.",
      [["pro", "Population", [["CIRE", "cellule d’intervention en région : missions de SPF"]]],
       ["fl", "Environnement", [["CAP-TV", "centres antipoison et de toxicovigilance : produits de consommation"]]],
       ["glu", "Produits de santé et pratiques", [["CRPV", "pharmacovigilance"], ["CEIP-A", "addictovigilance"], ["CRH-ST", "hémovigilance, sécurité transfusionnelle"], ["SRA", "structure régionale d’appui : événements indésirables graves"], ["CPIAS", "infections associées aux soins"], ["OMEDIT", "bon usage des produits de santé"]]]]]
  };
  seg($("#sys-seg"), [{ id: "nat", label: "Niveau national", cls: "ink" }, { id: "reg", label: "Niveau régional", cls: "ink" }], "nat", k => {
    $("#sys").innerHTML = `<p>${SYS[k][0]}</p><div class="g3">${SYS[k][1].map(([c, t, l]) => `<div class="card tint ${c}"><span class="tag">Pôle</span><h3>${t}</h3><ul>${l.map(x => `<li><b>${x[0]}</b> : ${x[1]}</li>`).join("")}</ul></div>`).join("")}</div>`;
  });

  classer($("#ctrl-quiz"), ["Surveillance", "Contrôle"], [
    ["Prélever des fruits au hasard pour mesurer les pesticides", 0], ["Inspecter un abattoir où un risque est identifié", 1], ["Évaluer l’exposition de toute la population", 0], ["Vérifier le respect d’un seuil dans une filière suspecte", 1]
  ]);
  classer($("#sanc-quiz"), ["Administrative", "Pénale", "Civile"], [
    ["Fermeture temporaire d’un restaurant", 0], ["Indemnisation des victimes d’un produit", 2], ["Prison pour falsification de denrées", 1], ["Mise en demeure par la DGCCRF", 0], ["Amende pour fraude délibérée, devant la justice", 1]
  ]);
})();
