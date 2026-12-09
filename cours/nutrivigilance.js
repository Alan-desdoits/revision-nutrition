/* ==========================================================================
   Cours : La nutrivigilance
   Source : documents/finis/La nutrivigilance.docx
   ========================================================================== */
(function () {
  const { $, puces, etapes, classer } = window.Fiches;

  puces($("#act"), [["ink", "", [
    ["Professionnels de santé", ["Qui", "Médecins, pharmaciens, sages-femmes, infirmiers, diététiciens et autres professionnels paramédicaux."], ["Rôle", "Ils constatent les effets chez leurs patients et remplissent une déclaration auprès de l’ANSES."], ["Apport", "Ils évaluent la gravité clinique et repèrent les interactions avec un traitement."]],
    ["Consommateurs", ["Rôle", "Ils signalent eux-mêmes un effet suspecté, avec le formulaire en ligne de l’ANSES."], ["Apport", "Les effets mineurs ou passagers ne sont pas toujours rapportés aux soignants : leurs déclarations évitent de sous-estimer les risques."]],
    ["Fabricants et distributeurs", ["Obligation légale", "Déclarer à l’ANSES tout effet indésirable porté à leur connaissance et surveiller la sécurité de leurs produits."], ["Double rôle", "Prévenir les risques et collaborer avec l’autorité sanitaire."]],
    ["Centres antipoison et vigilances", ["Qui", "Centres antipoison, réseaux de pharmacovigilance et de toxicovigilance."], ["Rôle", "Ils recueillent intoxications, surdosages, interactions, et transmettent leurs données à l’ANSES."], ["Apport", "Une expertise en toxicologie qui fiabilise les analyses."]]
  ]]], "Choisissez un acteur.");
  classer($("#act-quiz"), ["ANSES", "Professionnel de santé", "Consommateur", "Fabricant", "Centre antipoison"], [
    ["J’ai l’obligation légale de déclarer un effet signalé sur mon produit", 3], ["J’évalue la gravité clinique chez mon patient", 1],
    ["Je centralise et j’évalue tous les signalements", 0], ["Je recueille les surdosages et j’apporte une expertise en toxicologie", 4], ["Je signale en ligne un effet passager que j’ai ressenti", 2]
  ]);

  puces($("#ali"), [["glu", "", [
    ["Compléments alimentaires", ["Définition", "Des denrées qui complètent le régime normal : une source concentrée de nutriments ou de substances à effet nutritionnel ou physiologique (directive 2002/46/CE)."], ["Vitamines, minéraux", "Vitamine D, fer, magnésium."], ["Acides aminés", "L-carnitine, tryptophane."], ["Plantes", "Ginseng, curcuma, millepertuis."], ["Substances bioactives", "Oméga-3, coenzyme Q10, probiotiques, mélatonine."]],
    ["Denrées enrichies", ["Définition", "Des aliments courants auxquels on ajoute vitamines, minéraux, acides aminés, acides gras, fibres ou substances bioactives."], ["Boissons", "Boissons énergisantes : caféine, taurine, guarana."], ["Laitiers", "Lait enrichi en vitamine D, yaourts en calcium ou probiotiques."], ["Céréales", "Petit-déjeuner enrichi en fer et vitamines B."], ["Végétal", "Laits végétaux enrichis en calcium et vitamine B12."], ["Margarines", "Aux phytostérols : elles contribuent à réduire le cholestérol sanguin."]],
    ["Nouveaux aliments", ["Définition", "Les novel foods : peu ou pas consommés dans l’Union européenne avant le 15 mai 1997. Nouvelles sources, nouvelles technologies ou transformations inédites."], ["Contrôle", "L’EFSA évalue leur sécurité avant la mise sur le marché."], ["Plantes exotiques", "Jus de noni, pulpe de baobab."], ["Algues", "Spiruline, chlorelle, wakamé."], ["Insectes", "Poudre de grillon, vers de farine."], ["Technologies", "Huile enrichie produite par des microalgues, nanotechnologies, protéines végétales texturées."], ["Fibres, additifs", "Gomme de guar, fibres de nouvelles plantes."]],
    ["Groupes spécifiques", ["Définition", "Des denrées formulées pour des besoins liés à l’âge, à la physiologie ou à une pathologie."], ["Enfants", "Laits, laits de croissance, farines, petits pots."], ["Fins médicales spéciales", "Maladies métaboliques héréditaires, produits hyperprotéinés ou hypercaloriques contre la dénutrition, substituts pour la gériatrie ou les soins intensifs."], ["Situations particulières", "Femmes enceintes, sportifs de haut niveau."]]
  ]]], "Choisissez une famille.");
  classer($("#ali-quiz"), ["Complément", "Denrée enrichie", "Nouvel aliment", "Groupe spécifique"], [
    ["Gélules de magnésium", 0], ["Lait enrichi en vitamine D", 1], ["Poudre de grillon", 2], ["Produit hyperprotéiné contre la dénutrition", 3], ["Boisson énergisante à la taurine", 1], ["Comprimés de millepertuis", 0], ["Jus de noni", 2]
  ]);

  etapes($("#etp"), [
    ["Déclarer l’effet indésirable", "<p>Trouble digestif, allergie, atteinte du foie, interaction médicamenteuse… Formulaire en ligne en 6 étapes, ou centre antipoison.</p><p><b>À préciser</b> : aliment suspect, circonstances, symptômes, antécédents médicaux, traitements.</p>"],
    ["Enregistrer et centraliser", "<p>La base nationale de nutrivigilance, gérée par l’ANSES, permet une analyse épidémiologique. Chaque cas est codé selon la gravité, le type d’aliment et le profil du consommateur.</p>"],
    ["Analyser", "<p>Les experts évaluent si le lien de cause à effet est plausible. Enquêtes possibles : produits similaires, analyses de lots, revue bibliographique.</p>"],
    ["Publier un avis ou une alerte", "<p>Quand plusieurs cas concordent, ou pour un seul cas grave.</p>"],
    ["Gérer le risque", "<p>Les ministères décident : information du public, étiquetage modifié, usage restreint, retrait du marché.</p><p><b>Exemple</b> : des compléments à base de kava ou de millepertuis ont été restreints après des signalements d’effets sur le foie et d’interactions.</p>"]
  ]);

  puces($("#cas-ex"), [["bad-f", "", [
    ["Levure de riz rouge", ["Substance", "La monacoline K, très proche de la lovastatine, une statine prescrite contre le cholestérol. Elle agit comme un médicament."], ["Effets", "Atteintes du foie, douleurs ou faiblesses musculaires."], ["Décision", "Avis de l’ANSES dès 2013 : limiter l’usage, surtout en cas d’antécédents hépatiques ou musculaires."]],
    ["Plantes et foie", ["Kava", "Graves atteintes hépatiques : interdit en France."], ["Consoude", "Alcaloïdes pyrrolizidiniques toxiques pour le foie : retirée du marché des compléments."], ["Thé vert concentré", "Dans des produits minceur : cas d’hépatotoxicité."]],
    ["Boissons énergisantes", ["Cause", "Beaucoup de caféine, souvent avec taurine, guarana ou ginseng."], ["Effets d’un excès", "Palpitations, troubles du sommeil, anxiété, parfois incidents cardiovasculaires."], ["Publics à risque", "Adolescents et sportifs surtout."]],
    ["Interactions", ["Millepertuis", "Il réduit l’efficacité des contraceptifs oraux, anticoagulants, immunosuppresseurs."], ["Jus de pamplemousse", "Il gêne le métabolisme d’antihypertenseurs et de statines, avec parfois un surdosage."]]
  ]]], "Choisissez un cas.");
})();
