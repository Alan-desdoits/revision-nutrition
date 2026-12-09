/* ==========================================================================
   Cours : Relation client et satisfaction
   Source : documents/finis/Relation client et satisfaction.docx
   ========================================================================== */
(function () {
  const { $, seg, puces, etapes, classer } = window.Fiches;

  puces($("#fond"), [["glu", "", [
    ["Comprendre avant de conseiller", ["Comment", "Écoute active : questions ouvertes, reformulation, attention au ton et aux attitudes."], ["But", "Trouver les besoins réels, même non exprimés."]],
    ["Être clair", ["Comment", "Adapter son langage, illustrer les données techniques par du concret."]],
    ["Respecter chaque client", ["Principe", "L’accueil ne dépend ni du montant dépensé ni de la fréquence."], ["Piège", "Répondre trop lentement aux clients existants : ils se sentent après les nouveaux."]],
    ["Être régulier", ["Principe", "Tenir ses engagements dans le temps : délais, qualité, suivi."], ["Exemple", "Des repas diététiques livrés chaque semaine avec la même fraîcheur et la même précision."]],
    ["Personnaliser", ["Comment", "Se souvenir des préférences, contraintes, habitudes."], ["Exemple", "Proposer spontanément une recette sans lactose à un client intolérant."]]
  ]]], "Choisissez un fondamental.");

  puces($("#out"), [["ink", "", [
    ["CRM", ["Nom", "Customer Relationship Management : une plateforme qui centralise informations et échanges."], ["Utilité", "Historique, préférences et contraintes, rappels automatiques."], ["Exemple", "Un e-mail de suivi programmé 15 jours après la consultation."]],
    ["Canaux variés", ["Pratique", "Être là où sont les clients (e-mail, téléphone, réseaux), adapter le ton, répondre vite."], ["Exemple", "Répondre à un message Instagram, même si le rendez-vous se prend par téléphone."]],
    ["Suivi proactif", ["Principe", "Prendre l’initiative : relancer, informer, conseiller."], ["Exemple", "Deux semaines après un programme, demander comment va le client et proposer des ajustements."]],
    ["Enquêtes", ["Outils", "Questionnaires courts, NPS, avis en ligne."], ["Exemple", "Trois questions après un atelier : clarté, recettes, ambiance."]],
    ["Programme de fidélité", ["Formes", "Points cumulés qui donnent droit à des réductions, contenus exclusifs, événements privés."], ["Exemple", "Une réduction sur un atelier après plusieurs programmes suivis."]]
  ]]], "Choisissez un outil.");
  classer($("#out-quiz"), ["CRM", "Canaux variés", "Suivi proactif", "Enquête", "Fidélité"], [
    ["Retrouver l’historique et les allergies d’un client", 0], ["Prendre des nouvelles sans attendre sa demande", 2], ["Savoir si les explications étaient claires", 3], ["Récompenser un client régulier", 4], ["Répondre aussi sur les réseaux sociaux", 1]
  ]);

  const ATT = {
    plus: ["Dépassées", "good-f", "Satisfaction élevée", "Vous ajoutez une liste de courses et un guide de conservation."],
    ok: ["Comblées", "ink", "Satisfaction correcte", "Vous remettez simplement le plan alimentaire."],
    moins: ["Non remplies", "bad-f", "Insatisfaction", "Vous oubliez d’adapter le plan à ses allergies."]
  };
  seg($("#att-seg"), Object.keys(ATT).map(k => ({ id: k, label: ATT[k][0], cls: ATT[k][1] })), "plus", k => {
    $("#att").className = "result " + ATT[k][1];
    $("#att").innerHTML = `<h3>${ATT[k][2]}</h3><p>${ATT[k][3]}</p>`;
  });

  let note = 8;
  const nps = () => {
    const r = note >= 9 ? ["good-f", "Promoteur", "Très satisfait : il peut vous recommander."] : note >= 7 ? ["ink", "Passif", "Satisfait, mais peu engagé."] : ["bad-f", "Détracteur", "Insatisfait : risque de bouche-à-oreille négatif."];
    $("#nps").innerHTML = Array.from({ length: 11 }, (_, i) => `<button type="button" class="chip glu" data-n="${i}" aria-pressed="${i === note}" style="min-width:44px;justify-content:center">${i}</button>`).join("");
    $("#nps-out").className = "result " + r[0];
    $("#nps-out").innerHTML = `<h3>${r[1]}</h3><p>${r[2]}</p>`;
  };
  $("#nps").addEventListener("click", e => { const b = e.target.closest("[data-n]"); if (b) { note = +b.dataset.n; nps(); $(`#nps [data-n="${note}"]`).focus(); } });
  nps();

  etapes($("#rec"), [
    ["Accueillir avec ouverture", "<p>Écouter sans interrompre, prendre au sérieux, ne pas se justifier trop tôt ni minimiser.</p><p><b>À dire</b> : « Je comprends que vous soyez déçu, merci de nous le signaler. Pouvez-vous me préciser ce qui manquait ? »</p>"],
    ["Analyser avant d’agir", "<p>Vérifier les faits, la cause (erreur humaine, logistique, malentendu) et l’impact réel.</p><p><b>Exemple</b> : un plan envoyé deux jours en retard, problème technique ou manque d’anticipation ?</p>"],
    ["Proposer une solution rapide", "<p>Remplacement, remboursement partiel ou total, geste commercial.</p><p><b>Exemple</b> : un emballage de barres protéinées abîmé ; échange ou remboursement, plus une nouvelle saveur à tester.</p>"],
    ["Transformer l’incident en opportunité", "<p>Remercier, montrer les mesures prises pour que l’incident ne se répète pas, suivre après résolution.</p><p><b>Exemple</b> : un atelier jugé trop long ; annoncer les ajustements et offrir un tarif réduit pour la prochaine session.</p>"],
    ["Capitaliser", "<p>Tenir un registre, repérer les causes récurrentes, corriger à long terme.</p><p><b>Exemple</b> : recettes trop peu variées ; en tenir compte dans le programme de l’année suivante.</p>"]
  ], "bad-f");
  classer($("#rec-quiz"), ["Bonne", "Mauvaise"], [
    ["« Ce n’est pas si grave »", 1, "On ne minimise pas"], ["Laisser parler sans couper", 0], ["Rembourser avant d’avoir compris le problème", 1, "On analyse d’abord"], ["Noter l’incident dans un registre", 0], ["Se justifier tout de suite", 1], ["Reprendre contact après la solution", 0]
  ]);

  puces($("#fid"), [["good-f", "", [
    ["Offrir plus", ["Idée", "Surprendre : conseil personnalisé, contenu ou échantillon exclusif."], ["Exemple", "Un guide de recettes adapté, envoyé après un bilan sans que ce soit prévu."]],
    ["Récompenser", ["Idée", "Points, offres réservées, événements privés."], ["Exemple", "Un atelier gratuit après cinq consultations ou commandes importantes."]],
    ["Être cohérent", ["Idée", "Même qualité partout : accueil, prestation, communication, suivi, en ligne ou en boutique."], ["Exemple", "Le même soin dans l’emballage et le message de remerciement."]],
    ["Créer un lien émotionnel", ["Idée", "Intérêt sincère, valeurs partagées : bio, local, écoresponsable."], ["Exemple", "Présenter ses producteurs locaux pendant un atelier."]],
    ["Suivre et ajuster", ["Mesurer", "Réachat, recommandation, retours sur les avantages."], ["Exemple", "Des points peu utilisés deviennent une réduction dès le prochain achat."]]
  ]]], "Choisissez un levier.");

  puces($("#val"), [["ink", "", [
    ["Consentement", ["Règle", "Libre et éclairé, sans pression ni tromperie."], ["Client", "Il comprend la prestation, ses limites, son coût."], ["Professionnel", "Pas de promesse irréaliste comme « garantie de perdre 10 kg en 1 mois »."]],
    ["Capacité", ["Professionnel", "En règle : diplômes, inscription, autorisation selon son statut."], ["Client", "Majeur et capable. Sinon, le représentant légal signe."]],
    ["Objet précis", ["Oui", "« 3 consultations individuelles de 45 minutes, avec remise d’un plan alimentaire personnalisé »."], ["Non", "« Accompagnement nutritionnel général » : trop vague."]],
    ["Cause licite", ["Oui", "Une conférence sur l’alimentation équilibrée en entreprise."], ["Non", "Un « programme de jeûne extrême », contraire aux recommandations médicales."]]
  ]]], "Choisissez une condition.");
  classer($("#val-quiz"), ["Valable", "Contestable"], [
    ["Un mineur signe seul son forfait", 1, "Son représentant légal doit signer"], ["Dix ateliers collectifs sur six mois, décrits et chiffrés", 0], ["Un « partenariat nutrition » sans autre détail", 1, "Objet trop vague"], ["Une promesse de perte de poids garantie", 1, "Le consentement serait trompé"]
  ]);

  puces($("#cla"), [["ink", "", [
    ["Parties", ["Professionnel", "Nom, prénom, statut juridique, numéro SIRET, adresse, contact."], ["Client", "Identité, coordonnées, statut légal ; pour une société, le représentant habilité à signer."]],
    ["Objet", ["Règle", "Concret et mesurable."], ["Modèle", "Suivi nutritionnel personnalisé : plusieurs consultations, un plan alimentaire, un suivi éventuel."]],
    ["Durée", ["Forfait", "Nombre de séances, fréquence, validité. « Forfait valable 6 mois à compter de la première consultation »."], ["Partenariat", "Début, fin, reconduction ou non."]],
    ["Finances", ["À préciser", "Montant, modalités et délais de paiement, pénalités de retard."], ["Transparence", "Tarifs annoncés et, si possible, affichés."]],
    ["Obligations", ["Professionnel", "Données scientifiques, secret professionnel, champ de compétence."], ["Client", "Informations exactes, recommandations suivies, honoraires réglés. Le professionnel est ainsi protégé en cas d’omission volontaire."]],
    ["Résiliation", ["À prévoir", "Par le client, par le professionnel, préavis éventuel."], ["Exemple", "Seules les séances effectuées sont dues ; le reste est remboursé sous 15 jours."]],
    ["Données", ["Règles", "Confidentialité, RGPD, conservation sécurisée."], ["Exemple", "Conservation de 5 ans maximum, uniquement pour le suivi."]],
    ["Litiges", ["Ordre", "Règlement amiable, médiateur ou arbitre, puis tribunal compétent."]]
  ]]], "Choisissez une clause.");

  puces($("#resp"), [["ink", "", [
    ["Civile", ["But", "Réparer un dommage causé à autrui."], ["Exemples", "Plan inadapté qui provoque une carence ou un malaise, contre-indication non signalée, chute au cabinet."], ["Protection", "L’assurance responsabilité civile professionnelle (RCP) indemnise généralement."]],
    ["Professionnelle", ["But", "Un travail rigoureux, fondé sur des connaissances à jour."], ["Devoirs", "Évaluer la situation, ne pas dépasser ses compétences (ni diagnostic, ni médicament), adapter au profil."], ["À savoir", "Elle peut être engagée même sans intention de nuire."]],
    ["Déontologique", ["Devoirs", "Confidentialité, bienveillance, intégrité, transparence financière."]],
    ["Pénale", ["Cas graves et rares", "Mise en danger volontaire, exercice illégal de la médecine, fraude ou publicité mensongère."]]
  ]]], "Choisissez une responsabilité.");
  classer($("#resp-quiz"), ["Civile", "Professionnelle", "Déontologique", "Pénale"], [
    ["Un client se blesse dans la salle d’attente", 0], ["Vendre un « produit miracle » non autorisé", 3], ["Donner des conseils sans évaluer la situation du client", 1], ["Juger un client ou parler de lui à un proche", 2], ["Poser un diagnostic et prescrire sans en avoir le droit", 3, "C’est l’exercice illégal de la médecine"]
  ]);
})();
