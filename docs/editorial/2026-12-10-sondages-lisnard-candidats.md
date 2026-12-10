# Actualisation du 10 décembre 2026

## Article

`/actu/sondages-lisnard-troisieme-homme-le-pen-second-tour-decembre-2026/` : enquêtes du 24 novembre au 3 décembre (Ipsos bva vague 4, Toluna Harris Interactive pour M6/RTL/L'Express, Ifop-Fiducial, Odoxa, OpinionWay, Cluster17), seconds tours face à Marine Le Pen, échec du dîner Larcher (30 novembre), primaire « bloquée » selon Attal (7 décembre), réactions à la percée de David Lisnard.

- Sources : notices de la Commission des sondages (Ipsos, Harris), page Ipsos, PDF OpinionWay, Public Sénat (Odoxa, 8 décembre ; primaire, 7 décembre), franceinfo (Ifop, 2 décembre ; Odoxa, 8 décembre ; Larcher, 1er décembre ; Villepin et direct du 5 décembre), Le JDD (Harris, 6 décembre ; Cluster17, 30 novembre), Sud Radio avec AFP (7 décembre).
- Hypothèses : tableau de premier tour avec tous les candidats déclarés de la droite et du centre (Ipsos : Lisnard 13,5 % ; 15,5 % sans Attal ni Retailleau).
- Divergences : Harris publié le 6 décembre (et non le 7), numéro de vague non confirmé ; Le Pen-Philippe testé par Harris mais non publié ; Ipsos sans second tour ; seul Odoxa donne Lisnard gagnant (53-47), Harris 50-50, Ifop 47-53, OpinionWay 45-55.
- Non retenu : les chiffres d'agrégateurs non sourcés ; le second tour Ipsos « 53-47 » cité par un résumé de recherche (inexistant dans le rapport) ; les scores Ifop de second tour hors Lisnard (seulement sur un agrégateur).

## Visuel

`frontend/public/actu/david-lisnard-2013.webp`. Source : « David Lisnard - 2013.jpg », Frantogian, Wikimedia Commons, CC BY-SA 3.0, photo du 16 octobre 2013 (centenaire du lycée Carnot, Cannes). Recadrée de la tête aux épaules, posée sur un fond flouté tiré de la même image (1 600 × 842 px), compressée en WebP avec Pillow, sans métadonnées EXIF. Remplace le 10 décembre la photo du 11 novembre 2024, jugée floue. Image non utilisée par un autre article (elle sert aussi de portrait sur la fiche candidat).

## Sondages

77 études et 289 scénarios de premier tour ; 91 sondages de second tour pour huit duels (ajout de Lisnard-Le Pen). Dernier terrain : 3 décembre 2026.
Correction du script `syncPolls2027.mjs` : un terrain `{{Opdrts|26|3|Dec|2026}}` commence le 26 novembre (il était daté du 26 décembre).

## Candidats

Fichier `frontend/src/data/candidateUpdates20261210.js`, appliqué sur `candidates2027.js` : biographie, famille (professions des parents, situation familiale, d'après Wikipédia consulté le 10 décembre), frise, citations et interventions dans les médias.

- Karim Bouamrane : retiré le 3 décembre, soutient Raphaël Glucksmann (franceinfo).
- Marine Tondelier : accord de coalition avec LFI (30 novembre), vote des adhérents du 10 au 13 décembre ; statut inchangé jusqu'au résultat.
- Mélenchon (Havre, Mediapart), Glucksmann (Bouamrane, débat IA, La Villette), Roussel (Avion), Hollande (RTBF), Batho, Faure.
- Le Pen (Valeurs actuelles, Rome, APP), Philippe (Larcher, débat IA, RTL), Retailleau, Attal, Lisnard (AMF, Larcher, sondages), Bardella (écrits attribués), Zemmour (Amiens, APP), Villepin (RTL), Riner.
- Interventions de type « Presse » : aucun replay vidéo vérifié du débat BFMTV du 4 décembre.
- Non retenu : retraits de Bernard Cazeneuve et de Ségolène Royal (agrégateurs sans source) ; profession de la mère de Glucksmann et de Retailleau (non sourcée) ; proposition de débat de Philippe à Lisnard (source unique peu fiable) ; « L'Heure de vérité » de Lisnard (10 décembre au soir) et son meeting de Lyon (13 décembre), pas encore tenus.
- À suivre : résultat du vote des Écologistes (13 décembre), décision de la Cour de cassation sur les QPC de Marine Le Pen (16 décembre).
- À vérifier : l'étape « Conseil fédéral du 26 novembre » de la frise de Marine Tondelier (trois options) est sourcée par un article du 19 novembre et contredit le vote par oui ou non annoncé le 30 novembre.

## Firestore

`upsertCandidates2027.mjs` conserve désormais les interventions importées par `syncCandidateInterventions.mjs` (fusion par id et URL) au lieu de les écraser.

## Article Canon français

`/actu/canon-francais-vannes-banquet-manifestation-decembre-2026/` : banquet du Canon français au Chorus de Vannes (5 décembre), dispositif de sécurité, rassemblement d'opposants et heurts, rappel de Biarritz (28 novembre), positions des candidats sur l'interdiction, banquet prévu à Grenoble le 17 avril 2027.

- Sources : préfecture du Morbihan (points de situation des 4 et 5 décembre), AFP via France 24, franceinfo (5 et 9 décembre, entretien de Bruno Retailleau), France 3 Bretagne et Nouvelle-Aquitaine, LCP (4 décembre), AFP via Tahiti Infos, L'Express via Orange.
- Chiffres retenus : point préfectoral de 18 heures (1 000 véhicules et 1 230 personnes contrôlés dans le Morbihan, 3 gardes à vue, environ 1 000 manifestants).
- Divergences : blessés chez les CRS (3 à 5 contusionnés selon la préfecture, « 24 touchés » selon un extrait d'Ouest-France non lu), manifestants blessés (aucun selon le préfet, au moins deux selon franceinfo) ; 26 organisations cosignataires (préfecture) ou une cinquantaine (LCP).
- Non retenu : Ouest-France, CNews et X (inaccessibles) ; la condamnation à six mois avec sursis (relayée par un site partisan) ; Breizh-info, Révolution permanente et Fdesouche comme sources principales.

## Visuel Canon français

`frontend/public/actu/canon-francais-vannes-forces-de-l-ordre.webp` : photo personnelle de la rédaction prise à Vannes (membre des forces de l'ordre, tenue tachée de peinture), créditée « Photo de la rédaction ». 1 200 × 896 px, réencodée en WebP avec Pillow, sans métadonnées. Image non utilisée par un autre article.
