/* ==========================================================================
   Cours : Information et communication réglementaire
   Source : documents/finis/Information et communication réglementaire.docx
   ========================================================================== */
(function () {
  const { $, puces, etapes, classer } = window.Fiches;

  puces($("#enj"), [["ink", "", [
    ["Informer et protéger", ["But", "Dire ce qui est risqué, pourquoi et comment se protéger, avec un langage et des canaux adaptés."], ["Effet", "Alerter vite évite que des produits dangereux continuent d’être consommés."], ["Exemple", "La plateforme RappelConso."]],
    ["Renforcer la confiance", ["But", "Parler avec honnêteté : les mesures sont mieux acceptées."], ["Fragilité", "Les débats sur la vaccination contre la COVID-19 ont montré que rumeurs et messages contradictoires nourrissent la défiance."]],
    ["Réagir en crise", ["But", "Orienter vite vers les bonnes pratiques et limiter la panique."], ["Exemple", "Grippe H1N1 en 2009."]],
    ["Contrer la désinformation", ["Problème", "Sur les réseaux, les rumeurs vont plus vite que les communiqués. Elles peuvent mener à refuser un vaccin ou à consommer des produits « miracles »."], ["Réponse", "Un contre-discours : répondre rapidement aux fausses informations."]]
  ]]], "Choisissez un enjeu.");

  classer($("#crise-quiz"), ["Rapide", "Claire", "Cohérente", "Adaptée"], [
    ["Le ministère et l’établissement donnent des consignes opposées", 2], ["Le message cite des seuils de laboratoire sans dire quoi faire", 1],
    ["L’alerte part alors que le lot est déjà largement consommé", 0], ["Le ton est si rassurant que personne ne rapporte le produit", 3]
  ]);

  puces($("#act"), [
    ["ink", "Institutions", [
      ["Autorités publiques", ["France", "Le ministère de la Santé pilote. ANSES, ANSM et Santé publique France produisent des avis et des campagnes."], ["Europe", "EFSA (aliments) et EMA (médicaments), relayées au niveau national."]],
      ["Professionnels de santé", ["Rôle", "Médecins, pharmaciens, vétérinaires, infirmiers traduisent les recommandations en conseils adaptés."], ["Force", "Une forte crédibilité, plus qu’une affiche institutionnelle."]]
    ]],
    ["glu", "Relais", [
      ["Médias traditionnels", ["Force", "Presse, radio, télévision touchent vite un large public et mènent des enquêtes."], ["Limite", "Un message alarmiste ou mal expliqué crée la peur plutôt que la vigilance."], ["Exemple", "Laits infantiles contaminés en 2017 : les reportages ont rendu le problème visible."]],
      ["Réseaux sociaux", ["Force", "Toucher directement le public, en temps réel. Exemple : les alertes de RappelConso."], ["Limite", "Une rumeur peut circuler encore plus vite."]],
      ["Citoyens", ["Force", "Chacun relaie, commente, questionne : une diffusion rapide."], ["Limite", "La propagation des rumeurs."]]
    ]]
  ], "Choisissez un acteur.");

  etapes($("#etp"), [
    ["Susciter l’attention", "<p>Pictogrammes, couleurs d’alerte, formules simples, slogans.</p><p><b>Exemple</b> : « Les antibiotiques, c’est pas automatique ».</p>"],
    ["Répéter et varier les supports", "<p>La mémoire est sélective. Le même message à la radio, sur une affiche et sur les réseaux se retient mieux qu’un communiqué unique.</p>"],
    ["Raconter plutôt qu’énoncer", "<p>Une histoire touche plus qu’une statistique.</p><p><b>Exemple</b> : le cas d’une femme enceinte atteinte de listériose après un produit contaminé, plutôt qu’un nombre de cas par an.</p>"],
    ["Créer un dialogue", "<p>Répondre aux doutes, écouter : hotlines, réseaux sociaux, séances de formation, questions/réponses en ligne. Le public se tourne moins vers des sources non fiables.</p>"],
    ["Évaluer l’impact", "<p>Mesurer compréhension, adhésion, changements de comportement.</p><p><b>Exemple</b> : l’évolution des pratiques de cuisson ou de lavage des mains après une campagne.</p>"]
  ], "good-f", "Règle");

  const AFF = [["Visible", "les convives ne la remarquent pas"], ["Lisible", "ils ne peuvent pas la lire"], ["Compréhensible par tous", "une partie du public est exclue"], ["Actualisée", "l’information peut être erronée"]], on = new Set([0]);
  const aff = () => {
    $("#aff").innerHTML = AFF.map((a, i) => `<button type="button" class="chip good-f" data-i="${i}" aria-pressed="${on.has(i)}">${a[0]}</button>`).join("");
    const m = AFF.filter((a, i) => !on.has(i)), o = $("#aff-out");
    o.className = "result " + (m.length ? "bad-f" : "good-f");
    o.innerHTML = m.length ? `<h3>Il manque ${m.length} critère${m.length > 1 ? "s" : ""}</h3><ul>${m.map(a => `<li><b>${a[0]}</b> : sinon, ${a[1]}.</li>`).join("")}</ul>` : "<h3>Affiche efficace</h3><p>Elle informe au bon moment et installe la confiance.</p>";
  };
  $("#aff").addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (!b) return; const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); aff(); $(`#aff [data-i="${i}"]`).focus(); });
  aff();

  puces($("#dom"), [["ink", "", [
    ["Alimentaire", ["Public", "Restauration, cantines, hôpitaux, industries."], ["Contenu", "HACCP, températures de cuisson et de conservation, contaminations croisées, nettoyage et désinfection."], ["Enjeu", "Une négligence peut provoquer une intoxication collective : des modules sont obligatoires."]],
    ["Produits de santé", ["Contenu", "Pharmacovigilance (médicaments), matériovigilance (prothèses, pacemakers), antibiorésistance."], ["Aussi", "Traçabilité, protocoles d’administration, communication avec les patients."]],
    ["Environnement et industrie", ["Public", "Salariés exposés aux produits chimiques, pesticides, agents biologiques."], ["Contenu", "Équipements de protection, stockage, manipulation ; règlements REACH (enregistrement, autorisation) et CLP (classification, étiquetage)."]],
    ["Vétérinaire", ["Enjeu", "Les zoonoses, transmises de l’animal à l’homme."], ["Contenu", "Biosécurité, vaccination animale, surveillance (grippe aviaire, brucellose)."]]
  ]]], "Choisissez un domaine.");
  classer($("#form-quiz"), ["Présentiel", "En ligne", "Atelier pratique", "Certifiante", "Continue"], [
    ["Simuler une situation de crise", 2], ["Se former à son rythme, à distance", 1], ["Obtenir l’attestation exigée pour exercer", 3], ["Mettre à jour ses connaissances au fil de sa carrière", 4], ["Poser ses questions directement à un expert hygiéniste", 0]
  ]);
})();
