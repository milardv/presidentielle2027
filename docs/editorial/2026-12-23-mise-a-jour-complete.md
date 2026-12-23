# Actualisation du 23 décembre 2026

## Articles

- `/actu/presidentielle-2027-retraits-ralliements-etat-des-candidatures-noel-2026/` : retraits et ralliements à gauche, fin de la primaire à droite, écart entre Mélenchon et Lisnard, décisions attendues en janvier et février.
  - Sources : Public Sénat (13 décembre), LCP (25 novembre, 14, 17 et 18 décembre), franceinfo (20, 22 et 23 décembre), AFP via Boursorama (16 décembre), BFMTV (21 décembre), sondages Harris Interactive, Ifop, YouGov, OpinionWay et Elabe.
  - Écart Mélenchon-Lisnard : 1 à 2,5 points dans les cinq derniers sondages, dans un sens ou dans l'autre.
- `/actu/marine-le-pen-cour-de-cassation-qpc-rejetees-pourvoi-4-mars-2027/` : rejet des onze QPC le 16 décembre, audience du 4 mars 2027, scénarios.
  - Sources : Le Club des juristes (17 décembre), LCP et Public Sénat (16 décembre), Public Sénat (8 juillet), AFP via Boursorama (18 décembre), franceinfo (17 et 20 décembre), Politique Matin d'après BFMTV (16 décembre), Toute l'Europe (22 décembre).

## Visuels

- `frontend/public/actu/palais-elysee-jardin-2014.webp` : « Palais Élysée depuis jardin.JPG », Leurent.t, Wikimedia Commons, CC BY-SA 4.0, 15 août 2014.
- `frontend/public/actu/cour-de-cassation-paris-2014.webp` : « Cour de Cassation, Paris 140320 1.jpg », DXR, Wikimedia Commons, CC BY-SA 3.0, mars 2014.
- Images redimensionnées à 1 600 px, compressées en WebP, sans métadonnées, non utilisées par un autre article.

## Sondages

84 études et 319 scénarios de premier tour. Dernier terrain : 17 décembre 2026 (Harris Interactive). La moyenne pondère chaque étude par sa date et son échantillon ; la méthode est affichée sous chaque indicateur.

## Candidats

Fichiers `candidateUpdates20261223.js` et `candidateUpdates20261223Data.js` ; programmes dans `candidateProgrammeMeasures.js` (171 mesures sourcées).

- Retirés de la liste des candidats, fiche conservée : Marine Tondelier (13 décembre), François Ruffin (21 novembre), Karim Bouamrane (3 décembre), Bernard Cazeneuve (soutien à Raphaël Glucksmann, 18 décembre).
- Décision attendue : Xavier Bertrand (janvier), François Hollande (fin janvier).
- Les pages X étant illisibles sans compte, les messages récents sont cités d'après la presse, avec le lien de l'article.
- Quiz : positions de Raphaël Glucksmann sur les retraites et le SMIC revues d'après son programme.

## La France dans 5 ans

Modèle réécrit (`futureIndicators.js`, `futureModel.js`, `candidatePolicyLevers.js`) : 16 indicateurs, 21 candidats, 1 200 tirages par scénario, deux scénarios (tout est voté, sans majorité).

- Coût des programmes repris de Trajectoires France quand la simulation existe. Estimation de la rédaction pour Bertrand, Roussel, Batho, Arthaud, Dupont-Aignan et Asselineau, signalée comme telle.
- Tendance alignée sur les projections de la Banque de France de décembre 2026 jusqu'en 2029, prolongée ensuite.
- Le résultat est comparé à celui de Trajectoires France sur chaque page, avec la raison des écarts.
- Limite : les leviers tirés du quiz (sécurité, écologie, nucléaire, immigration) sont des positions de −2 à +2, pas des montants.

## Effets de bord

`/effets-de-bord/`, données dans `sideEffects.js` : 14 mesures, effets classés par période, sens et poids.

- Règle de poids : 3 pour des millions de personnes ou au moins 0,3 % du PIB par an, 2 pour des centaines de milliers de personnes ou plusieurs milliards d'euros, 1 en dessous.
- Un effet contesté par les études compte comme « discuté », sans pencher d'un côté.
- Le classement et les poids sont des choix de la rédaction, indiqués dans la méthode de la page.

## Parrainages

`/parrainages/`, données dans `sponsorships.js` : promesses déclarées par les équipes, non vérifiées. Historique 2017 et 2022 calculé sur les fichiers du Conseil constitutionnel.

- À suivre : décision sur un scrutin avancé aux 11 et 25 avril, décret de convocation des électeurs, premières listes validées par le Conseil constitutionnel.
