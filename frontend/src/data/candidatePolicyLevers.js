import { candidateStances } from './quizData.js'

// Editorial levers per candidate, read from programmes and public commitments.
// Each lever carries the measure it rests on and its proof: `measure` is the beginning of a sourced measure of
// candidateProgrammeMeasures, `topic` a sourced key position of the fiche, `source` a direct link.
// fiscalImpulse is the net cost of the whole programme in points of GDP (positive = larger deficit), taken from
// Trajectoires France when available; `fiscalSigma` is its uncertainty. Withdrawn candidates have no projection.
export const candidatePolicyLeverDetails = {
  'marine-le-pen': {
    notes: 'Le RN annonce 140 Md€ d’économies nettes en 2032. Trajectoires France en retient environ 40, car une partie des économies n’est pas détaillée ; l’Institut de l’Entreprise en compte 7,5 en 2031.',
    fiscalSigma: 0.8,
    evaluation: { netBalance: -1.3, debt: 135.4, deficit: 6.2, url: 'https://trajectoiresfrance.com/programmes/rn/' },
    levers: {
      fiscalImpulse: { value: -1.3, statement: '31 mesures simulées par Trajectoires France, dont 26 chiffrées : le déficit baisserait de 1,3 point de PIB environ.', measure: 'Effet ' },
      retirementAge: { value: -2, statement: 'Départ entre 60 et 62 ans selon l’âge d’entrée dans la vie active.', measure: 'Cinq paliers de départ' },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 1, statement: 'Plan de soutien à l’hôpital de 20 Md€, repris par un comparateur qui cite aussi des textes plus anciens du RN.', source: { label: 'Votons-2027, programme de Marine Le Pen', url: 'https://votons-2027.fr/candidats/le-pen/programme/sante', date: '2026-12-22' } },
      prisonBuilding: { value: 2, statement: '85 000 places visées, soit environ 20 000 de plus ; l’objectif figurait déjà dans son programme de 2022.', source: { label: 'Votons-2027, programme de Marine Le Pen', url: 'https://votons-2027.fr/candidats/le-pen/programme/securite', date: '2026-12-22' } },
    },
  },
  'edouard-philippe': {
    notes: 'Il vise un déficit sous 2,5 % du PIB avec près de 150 Md€ d’économies. Seules 4 mesures sur 31 sont assez précises pour être chiffrées par Trajectoires France : l’effet calculé est donc presque nul.',
    fiscalSigma: 1.5,
    evaluation: { netBalance: -0.1, debt: 141.4, deficit: 7.6, url: 'https://trajectoiresfrance.com/programmes/horizons/' },
    levers: {
      fiscalImpulse: { value: -0.1, statement: '31 mesures lues par Trajectoires France, 4 chiffrées : effet presque nul sur le déficit à ce stade.', measure: 'Effet ' },
      retirementAge: { value: 1, statement: 'Âge légal porté à 65 ans en moins de dix ans, avec 45 ans de cotisation.', measure: 'Report de l’âge' },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 1, statement: 'Salaire des enseignants relevé de 20 % en moyenne sur le quinquennat.', measure: 'Hausse moyenne du salaire' },
      healthInvestment: { value: 1, statement: '14 000 médecins formés par an, 20 000 assistants médicaux et 10 000 infirmiers en pratique avancée.', measure: 'Formation de médecins' },
      prisonBuilding: { value: 3, statement: '30 000 places pour les peines courtes.', measure: 'Places de prison pour' },
    },
  },
  'bruno-retailleau': {
    notes: 'Il annonce 197 Md€ d’économies en 2032, dont 146 pour réduire le déficit. Trajectoires France en retient l’essentiel : c’est la baisse du déficit la plus forte parmi les programmes simulés.',
    fiscalSigma: 1,
    evaluation: { netBalance: -4.5, debt: 130.9, deficit: 3.8, url: 'https://trajectoiresfrance.com/programmes/lr/' },
    levers: {
      fiscalImpulse: { value: -4.5, statement: '25 mesures simulées par Trajectoires France, dont 19 chiffrées : baisse du déficit d’environ 4,5 points de PIB avant effets sur l’activité.', measure: 'Effet ' },
      retirementAge: { value: 0.5, statement: 'Départ possible dès 63 ans avec une décote de 7 % par an, taux plein à 65 ans : valeur intermédiaire retenue.', measure: 'Âge minimal de 63 ans' },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
  'gabriel-attal': {
    notes: 'Il annonce 150 Md€ d’économies sur le quinquennat, finance une baisse de la CSG et remplace l’âge légal par la durée de cotisation. L’effet de cette réforme sur l’âge de départ n’est pas chiffré.',
    fiscalSigma: 1,
    evaluation: { netBalance: -1.2, debt: 136.3, deficit: 6.4, url: 'https://trajectoiresfrance.com/programmes/renaissance/' },
    levers: {
      fiscalImpulse: { value: -1.2, statement: '20 mesures lues par Trajectoires France, dont 6 chiffrées : le déficit baisserait de 1,2 point de PIB environ.', measure: 'Effet ' },
      retirementAge: { value: 0, statement: 'Âge légal supprimé au profit de la durée de cotisation : aucun âge à comparer aux 64 ans, levier laissé neutre.', measure: 'Suppression de l’âge légal' },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 1, statement: '200 € nets de plus par mois pour les enseignants dès la rentrée 2027, 500 € en milieu de carrière.', measure: 'Revalorisation des enseignants' },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
  'jean-luc-melenchon': {
    notes: 'Le contre-budget de LFI pour 2027 affiche 106,4 Md€ de recettes et 81,7 Md€ de dépenses nouvelles. Trajectoires France calcule un coût net, car les retraites à 60 ans et les services publics montent en charge ensuite. Le chiffrage complet est annoncé pour début 2027.',
    fiscalSigma: 1.5,
    evaluation: { netBalance: 1.9, debt: 141.9, deficit: 8.3, url: 'https://trajectoiresfrance.com/programmes/lfi/' },
    levers: {
      fiscalImpulse: { value: 1.9, statement: 'Coût net calculé par Trajectoires France : le déficit augmenterait de 1,9 point de PIB environ avant effets sur l’activité.', source: { label: 'Trajectoires France, programme de La France insoumise', url: 'https://trajectoiresfrance.com/programmes/lfi/', date: '2026-12-07' } },
      retirementAge: { value: -4, statement: 'Retour à 62 ans, puis 60 ans avec 40 annuités.', measure: 'Abroger les 64 ans' },
      smicHike: { value: 13, statement: 'SMIC à 1 700 € net, contre 1 501,94 € aujourd’hui : +13 %.', measure: 'Smic à 1 700' },
      taxWealth: { value: 2, statement: 'ISF, taxe de 2 % sur les très grandes fortunes, héritage maximal de 12 M€.', measure: 'Impôt sur le revenu à 14 tranches' },
      educationInvestment: { value: 2, statement: 'Moins de 19 élèves par classe en moyenne, cantine gratuite, recrutements.', measure: 'Moins de 19 élèves' },
      healthInvestment: { value: 2, statement: 'Recrutements à l’hôpital, fin de la tarification à l’activité, régulation de l’installation.', measure: 'Fin de la tarification' },
      prisonBuilding: { value: 0 },
    },
  },
  'raphael-glucksmann': {
    notes: 'Programme complet attendu fin janvier 2027. Trajectoires France simule les mesures déjà publiées, dont le plan écologique de 200 Md€ sur cinq ans, financé pour un quart par une contribution des hauts patrimoines.',
    fiscalSigma: 1.5,
    evaluation: { netBalance: 2.4, debt: 140.5, deficit: 8.6, url: 'https://trajectoiresfrance.com/programmes/place-publique/' },
    levers: {
      fiscalImpulse: { value: 2.4, statement: 'Coût net calculé par Trajectoires France : le déficit augmenterait de 2,4 points de PIB environ avant effets sur l’activité.', source: { label: 'Trajectoires France, programme de Place publique', url: 'https://trajectoiresfrance.com/programmes/place-publique/', date: '2026-12-07' } },
      retirementAge: { value: -2, statement: 'Abrogation de la réforme de 2023 et retour à 62 ans.', measure: 'Abroger la réforme de 2023' },
      smicHike: { value: 6.5, statement: 'SMIC à 1 600 € net dans les deux ans, contre 1 501,94 € aujourd’hui : +6,5 %.', measure: 'Smic à 1 600' },
      taxWealth: { value: 1, statement: 'Successions au-delà de 1,8 M€ plus taxées et contribution exceptionnelle des hauts patrimoines.', measure: 'Taxer davantage' },
      educationInvestment: { value: 1.5, statement: 'Salaires relevés de 10 %, jusqu’à 25 % en milieu de carrière, classes allégées en primaire.', measure: 'Augmenter tous les enseignants' },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
  'eric-zemmour': {
    notes: 'Son plan de 280 Md€ de baisse de dépenses, présenté après la simulation de Trajectoires France, n’y figure pas. Si toutes ces économies étaient réalisées, le déficit baisserait beaucoup plus que ce qui est affiché ici.',
    fiscalSigma: 2,
    evaluation: { netBalance: -0.6, debt: 141.9, deficit: 7.4, url: 'https://trajectoiresfrance.com/programmes/reconquete/', note: 'Simulation antérieure au plan de 280 Md€.' },
    levers: {
      fiscalImpulse: { value: -0.6, statement: '23 mesures simulées par Trajectoires France avant le plan à 280 Md€ : baisse du déficit de 0,6 point de PIB environ.', measure: 'Effet ' },
      retirementAge: { value: 0 },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 4, statement: '100 000 places annoncées en 24 mois. Le modèle en plafonne le nombre à 40 000, dont 16 000 livrées en 2032.', measure: 'Construction de places de prison' },
    },
  },
  'xavier-bertrand': {
    notes: 'Pas encore de programme pour 2027. Seul un effort modéré de redressement est supposé, d’après ses positions connues.',
    fiscalSigma: 1.2,
    levers: {
      fiscalImpulse: { value: -0.3, statement: 'Aucun chiffrage d’ensemble : estimation de la rédaction, très incertaine.' },
      retirementAge: { value: 0 },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
  'david-lisnard': {
    notes: 'Il annonce 200 Md€ d’économies par an en fin de mandat, sans liste publiée. Trajectoires France applique à tous la même règle : une économie non détaillée compte pour 20 %. Les baisses d’impôts, elles, sont précises : le déficit simulé augmente donc. Si les 200 Md€ étaient réalisés, le résultat s’inverserait.',
    fiscalSigma: 2.8,
    evaluation: { netBalance: 3.8, debt: 145.9, deficit: 10.3, url: 'https://trajectoiresfrance.com/programmes/nouvelle-energie/', note: 'Simulation antérieure au meeting de Lyon.' },
    levers: {
      fiscalImpulse: { value: 3.8, statement: '17 mesures lues par Trajectoires France, dont 4 chiffrées, avant le meeting de Lyon : le déficit augmenterait de 3,8 points de PIB, faute d’économies détaillées.', measure: 'Effet ' },
      retirementAge: { value: 0.5, statement: '65 ans annoncés en novembre, puis liberté de choix selon la durée cotisée le 14 décembre : valeur intermédiaire retenue.', topic: 'Retraites : 65 ans' },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 2, statement: '20 000 places supplémentaires.', measure: 'Places de prison supplémentaires' },
    },
  },
  'fabien-roussel': {
    notes: 'Programme publié le 30 novembre, sans chiffrage global. L’estimation tient compte des retraites à 60 ans, des soins remboursés à 100 % et des recrutements, en partie financés par des hausses d’impôts.',
    fiscalSigma: 1.8,
    levers: {
      fiscalImpulse: { value: 3, statement: 'Aucun chiffrage d’ensemble : estimation de la rédaction, très incertaine.' },
      retirementAge: { value: -4, statement: 'Retraite à 60 ans à taux plein.', measure: 'Retraite à 60 ans' },
      smicHike: { value: 16, statement: 'SMIC à 2 200 € brut, contre 1 897,35 € aujourd’hui : +16 %.', measure: 'Smic à 2 200' },
      taxWealth: { value: 2, statement: 'Fiscalité du capital renforcée pour financer le programme.', topic: 'Gauche du travail' },
      educationInvestment: { value: 2, statement: '90 000 enseignants recrutés, 300 000 places dans le supérieur.', measure: 'Recrutement d’enseignants' },
      healthInvestment: { value: 2, statement: '100 000 recrutements et soins remboursés à 100 % par la Sécurité sociale.', measure: 'Recrutements et prise en charge' },
      prisonBuilding: { value: 0 },
    },
  },
  'delphine-batho': {
    notes: 'Ses priorités sont publiées presque sans chiffrage. Aucune position trouvée sur l’âge de la retraite ou le SMIC : ces leviers restent neutres.',
    fiscalSigma: 1.2,
    levers: {
      fiscalImpulse: { value: 0.5, statement: 'Aucun chiffrage d’ensemble : estimation de la rédaction, très incertaine.' },
      retirementAge: { value: 0 },
      smicHike: { value: 0 },
      taxWealth: { value: 1, statement: 'Fiscalité écologique et patrimoniale.', topic: 'Écologie de gouvernement' },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 1, statement: 'Régulation de l’installation des médecins et création de centres de santé.', measure: 'Réguler l’installation' },
      prisonBuilding: { value: 0 },
    },
  },
  'nathalie-arthaud': {
    notes: 'Elle présente des revendications et non un programme de gouvernement : la projection donne seulement un ordre de grandeur. Aucun âge de retraite trouvé.',
    fiscalSigma: 2.5,
    levers: {
      fiscalImpulse: { value: 4, statement: 'Aucun chiffrage d’ensemble : estimation de la rédaction, très incertaine.' },
      retirementAge: { value: 0 },
      smicHike: { value: 46, statement: 'Salaire minimum de 2 200 € net, contre 1 501,94 € aujourd’hui : +46 %.', measure: 'Salaire minimum, augmentation' },
      taxWealth: { value: 2, statement: 'Hausses de salaires prises sur les profits et le capital.', topic: 'Programme social radical' },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
  'nicolas-dupont-aignan': {
    notes: 'Son parti affiche 140 Md€ d’économies et de recettes, 90 Md€ de dépenses et de baisses d’impôts. Une partie des économies repose sur la sortie de l’Union européenne et la lutte contre la fraude, au rendement incertain.',
    fiscalSigma: 1.8,
    levers: {
      fiscalImpulse: { value: 1.6, statement: 'Aucun chiffrage d’ensemble : estimation de la rédaction, très incertaine.' },
      retirementAge: { value: -1.25, statement: 'Âge légal de 62 ans et 9 mois dans le projet du parti.', topic: 'Retraites' },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
  'florian-philippot': {
    notes: 'Le projet affiche un équilibre fondé en partie sur 3 % de croissance et sur les droits de douane. Ces recettes ne sont pas reprises ici.',
    fiscalSigma: 1.8,
    levers: {
      fiscalImpulse: { value: 1.8, statement: 'Aucun chiffrage d’ensemble : estimation de la rédaction, très incertaine.', measure: 'Recettes supplémentaires visées' },
      retirementAge: { value: 0 },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
  'francois-asselineau': {
    notes: 'Le programme de 2027 n’est pas publié. Les mesures viennent d’un site tiers et peuvent dater de 2022.',
    fiscalSigma: 1.8,
    levers: {
      fiscalImpulse: { value: 1.3, statement: 'Aucun chiffrage d’ensemble : estimation de la rédaction, très incertaine.' },
      retirementAge: { value: 0 },
      smicHike: { value: 15, statement: 'Hausse de 24 % du SMIC brut sur le quinquennat, soit environ 15 % après inflation.', measure: 'Hausse du SMIC brut' },
      taxWealth: { value: 0 },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
  'dominique-de-villepin': {
    notes: 'Il vise un déficit de 3 % du PIB en fin de quinquennat, sans détailler les économies. L’âge de la retraite serait tranché par référendum en 2028.',
    fiscalSigma: 1.3,
    levers: {
      fiscalImpulse: { value: -0.5, statement: 'Retour à 3 % de déficit annoncé sans mesures détaillées : une petite partie seulement est retenue par la rédaction.', measure: 'Retour du déficit public' },
      retirementAge: { value: 0, statement: 'Âge renvoyé à un référendum prévu en avril 2028.', measure: 'Référendum sur les retraites' },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 1, statement: 'Métiers pédagogiques revalorisés d’au moins 10 %.', measure: 'Revalorisation des métiers' },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
  'natacha-polony': {
    notes: 'Elle transfère des cotisations vers une CSG élargie, mesure présentée comme neutre. Le chiffrage complet est annoncé pour janvier 2027.',
    fiscalSigma: 1.3,
    levers: {
      fiscalImpulse: { value: 0, statement: 'Transfert de cotisations vers la CSG présenté comme neutre pour les comptes publics ; aucun chiffrage d’ensemble.', measure: 'Transfert de cotisations' },
      retirementAge: { value: 0 },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 1.5, statement: 'Écoles normales rétablies et professeurs revalorisés d’au moins 20 %.', measure: 'Retour des écoles normales' },
      healthInvestment: { value: 1, statement: 'Service territorial de 20 000 médecins et 4 000 places de formation de plus par an.', measure: 'Service territorial des médecins' },
      prisonBuilding: { value: 0 },
    },
  },
  'olivier-becht': {
    notes: 'Mesures lues sur un site tiers, sans chiffrage d’ensemble : le programme est supposé neutre pour les comptes publics.',
    fiscalSigma: 1.3,
    levers: {
      fiscalImpulse: { value: 0, statement: 'Aucun chiffrage d’ensemble publié : effet supposé neutre.' },
      retirementAge: { value: 0 },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
  'gilles-platret': {
    notes: 'Il veut ramener la dette sous 100 % du PIB, sans publier de mesures chiffrées. La fin des 35 heures n’est pas simulée.',
    fiscalSigma: 1.3,
    levers: {
      fiscalImpulse: { value: -0.3, statement: 'Objectif de réduction de la dette sans mesures détaillées : une petite partie seulement est retenue.', measure: 'Réduction de la dette' },
      retirementAge: { value: 0 },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
  'francois-hollande': {
    notes: 'Il n’a pas annoncé sa candidature ni publié de programme : la projection suit donc presque la tendance.',
    fiscalSigma: 1.2,
    levers: {
      fiscalImpulse: { value: 0, statement: 'Aucun programme publié : effet supposé neutre.' },
      retirementAge: { value: 0 },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
  'teddy-riner': {
    notes: 'Programme détaillé non présenté au 22 décembre 2026 : la projection suit presque la tendance.',
    fiscalSigma: 1.2,
    levers: {
      fiscalImpulse: { value: 0, statement: 'Priorités non chiffrées : effet supposé neutre.' },
      retirementAge: { value: 0 },
      smicHike: { value: 0 },
      taxWealth: { value: 0 },
      educationInvestment: { value: 0 },
      healthInvestment: { value: 0 },
      prisonBuilding: { value: 0 },
    },
  },
}

// Situation without any new measure, in the same simulator.
export const trajectoiresFranceReference = { debt: 139.8, deficit: 7.6, url: 'https://trajectoiresfrance.com/methodologie/' }

function stance(candidateId, questionId) {
  return candidateStances[candidateId]?.[questionId] ?? 0
}

export function europeLever(position) {
  return position <= -2 ? 2 : position === -1 ? 0.5 : 0
}

export function institutionsLever(proportionnelle, ric) {
  return Math.max(0, Math.round((proportionnelle + ric) / 2))
}

export function getCandidatePolicyLevers(candidateId) {
  const details = candidatePolicyLeverDetails[candidateId]
  if (!details) {
    return null
  }
  const editorial = Object.fromEntries(Object.entries(details.levers).map(([lever, entry]) => [lever, entry.value]))

  return {
    values: {
      fiscalImpulse: editorial.fiscalImpulse,
      retirementAge: editorial.retirementAge,
      smicHike: editorial.smicHike,
      taxWealth: editorial.taxWealth,
      educationInvestment: editorial.educationInvestment,
      healthInvestment: editorial.healthInvestment,
      prisonBuilding: editorial.prisonBuilding,
      immigrationRestriction: stance(candidateId, 'immigration'),
      justiceRepressive: stance(candidateId, 'justice'),
      ecologyIntensity: stance(candidateId, 'ecologie'),
      nuclearRelaunch: stance(candidateId, 'nucleaire'),
      institutionsReform: institutionsLever(stance(candidateId, 'proportionnelle'), stance(candidateId, 'ric')),
      europeExit: europeLever(stance(candidateId, 'europe')),
    },
    notes: details.notes,
    fiscalSigma: details.fiscalSigma,
    evaluation: details.evaluation ?? null,
  }
}

export const candidatesWithPolicyLevers = Object.keys(candidatePolicyLeverDetails)
