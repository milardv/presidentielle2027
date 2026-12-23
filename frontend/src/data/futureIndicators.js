export const FUTURE_HORIZON_YEAR = 2032
export const FUTURE_YEARS = [2027, 2028, 2029, 2030, 2031, 2032]
export const FUTURE_MODEL_UPDATED_AT = '2026-12-23'

// Policy levers: how a programme is translated into model inputs.
// Quiz-derived levers reuse the candidate stances (-2..+2); editorial levers are set per candidate.
export const policyLevers = {
  fiscalImpulse: {
    label: 'Coût ou économie nette du programme',
    unit: 'point de PIB par an',
    description:
      'Coût net de toutes les mesures en 2032, en points de PIB (1 point ≈ 30 Md€) : retraites, impôts et dépenses compris. Positif = le programme coûte plus qu’il ne rapporte. Repris des simulations de Trajectoires France quand elles existent, estimé par la rédaction sinon.',
    kind: 'editorial',
  },
  retirementAge: {
    label: 'Âge légal de départ à la retraite',
    unit: 'année(s) par rapport à 64 ans',
    description: 'Écart entre l’âge légal visé et les 64 ans prévus par la loi de 2023. La montée vers 64 ans est aujourd’hui suspendue : selon le COR, elle n’aboutirait qu’avec la génération 1969, vers 2033.',
    kind: 'editorial',
  },
  smicHike: {
    label: 'Hausse réelle du SMIC',
    unit: '% au-delà de l’indexation',
    description: 'Hausse promise par rapport au SMIC du 1er décembre 2026 (1 501,94 € net), au-delà de la revalorisation automatique.',
    kind: 'editorial',
  },
  taxWealth: {
    label: 'Fiscalité du patrimoine et des hauts revenus',
    unit: 'intensité 0 à 2',
    description: '0 = pas de hausse, 1 = hausse ciblée (ex. impôt minimum sur les très hauts patrimoines), 2 = retour de l’ISF et taxe sur les ultra-riches.',
    kind: 'editorial',
  },
  educationInvestment: {
    label: 'Effort éducatif',
    unit: 'intensité -2 à 2',
    description: 'Moyens supplémentaires pour l’école (recrutements, revalorisation, effectifs par classe) ; négatif en cas de baisse assumée des moyens.',
    kind: 'editorial',
  },
  healthInvestment: {
    label: 'Effort pour le système de santé',
    unit: 'intensité -2 à 2',
    description: 'Moyens supplémentaires pour l’hôpital, la médecine de ville et la prévention ; négatif en cas de coupes.',
    kind: 'editorial',
  },
  prisonBuilding: {
    label: 'Construction de places de prison',
    unit: 'dizaine(s) de milliers de places',
    description: 'Places supplémentaires annoncées, en dizaines de milliers, plafonnées à 40 000 : au-delà, aucune étude ne permet d’estimer un délai de construction.',
    kind: 'editorial',
  },
  immigrationRestriction: {
    label: 'Restriction de l’immigration',
    unit: 'position -2 à 2',
    description: 'Position du candidat sur la réduction forte de l’immigration (issue du quiz).',
    kind: 'quiz',
    question: 'immigration',
  },
  justiceRepressive: {
    label: 'Durcissement pénal',
    unit: 'position -2 à 2',
    description: 'Position sur les peines planchers, la fin des réductions automatiques et l’exécution des peines (issue du quiz).',
    kind: 'quiz',
    question: 'justice',
  },
  ecologyIntensity: {
    label: 'Intensité de la transition écologique',
    unit: 'position -2 à 2',
    description: 'Position sur l’accélération de la transition, normes et fiscalité carbone comprises (issue du quiz).',
    kind: 'quiz',
    question: 'ecologie',
  },
  nuclearRelaunch: {
    label: 'Relance du nucléaire',
    unit: 'position -2 à 2',
    description: 'Position sur la construction de nouveaux réacteurs (issue du quiz).',
    kind: 'quiz',
    question: 'nucleaire',
  },
  institutionsReform: {
    label: 'Réforme démocratique',
    unit: 'intensité 0 à 2',
    description: 'Moyenne des positions sur la proportionnelle et le référendum d’initiative citoyenne, bornée à zéro (issue du quiz).',
    kind: 'derived',
  },
  europeExit: {
    label: 'Rupture avec l’Union européenne ou l’euro',
    unit: 'intensité 0 à 2',
    description: '0 = maintien, 0,5 = désobéissance aux traités ou renégociation conflictuelle, 2 = sortie de l’Union européenne (issue du quiz).',
    kind: 'derived',
  },
}

export const futureCategories = [
  { id: 'economie', label: 'Économie et emploi', icon: 'briefcase' },
  { id: 'finances', label: 'Finances publiques', icon: 'landmark' },
  { id: 'niveau-de-vie', label: 'Niveau de vie et cohésion', icon: 'wallet' },
  { id: 'sante', label: 'Santé et démographie', icon: 'heart-pulse' },
  { id: 'education', label: 'Éducation et jeunesse', icon: 'graduation-cap' },
  { id: 'securite', label: 'Sécurité et justice', icon: 'shield' },
  { id: 'environnement', label: 'Environnement et énergie', icon: 'leaf' },
  { id: 'democratie', label: 'Démocratie et confiance', icon: 'vote' },
]


// Published work behind each parameter. Keys are used by `refs` below.
export const literatureSources = {
  avantgarde: { label: 'Institut Avant-garde, multiplicateurs du modèle Mésange (tableau 7)', url: 'https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf' },
  senatMultiplicateur: { label: 'Sénat, rapport n° 144 (2024-2025)', url: 'https://www.senat.fr/rap/l24-144-1/l24-144-13.html' },
  ofceOkun: { label: 'OFCE, document de travail n° 27/2025', url: 'https://www.ofce.sciences-po.fr/pdf/dtravail/OFCEWP2025-27.pdf' },
  semiElasticite: { label: 'Mourre et Poissonnier, Intereconomics, 2019', url: 'https://www.intereconomics.eu/contents/year/2019/number/4/article/what-drives-the-responsiveness-of-the-budget-balance-to-the-business-cycle-in-eu-countries.html' },
  laubach: { label: 'Laubach, Journal of the European Economic Association, 2009', url: 'https://ideas.repec.org/a/tpr/jeurec/v7y2009i4p858-885.html' },
  senatTaux: { label: 'Sénat, rapport n° 156 (2026-2027), charge de la dette', url: 'https://www.senat.fr/rap/l26-156-313/l26-156-3131.pdf' },
  bdf: { label: 'Banque de France, projections de décembre 2026', url: 'https://www.banque-france.fr/system/files/2026-12/Projections-macroeconomiques_Decembre-2026.pdf' },
  cor: { label: 'COR, rapport annuel 2026 (tableau 2.10)', url: 'https://www.cor-retraites.fr/sites/default/files/2026-07/RA_2026_def_0.pdf' },
  corSubstitution: { label: 'Rabaté et Rochut, document du COR, 2016', url: 'https://www.cor-retraites.fr/sites/default/files/2019-06/doc-3747.pdf' },
  smic: { label: 'Groupe d’experts sur le SMIC, rapport 2025', url: 'https://www.vie-publique.fr/files/rapport/pdf/301429_0.pdf' },
  brexit: { label: 'NBER, coût économique du Brexit, 2026', url: 'https://www.nber.org/digest/202602/measuring-brexits-economic-toll-united-kingdom' },
  exil: { label: 'CAE, Focus n° 118, 2025', url: 'https://cae-eco.fr/static/pdf/Focus_118_emigration_fiscale_250725_v2.pdf' },
  population: { label: 'Insee Première n° 2108, projections de population', url: 'https://www.insee.fr/fr/statistiques/9004289' },
  immigration: { label: 'CAE, Focus n° 72, 2021', url: 'https://cae-eco.fr/static/pdf/cae-focus072.pdf' },
  chomageInsee: { label: 'Insee, Informations rapides n° 270', url: 'https://www.insee.fr/fr/statistiques/9118603' },
  niveauVie: { label: 'Insee Première n° 2117', url: 'https://www.insee.fr/fr/statistiques/9019316' },
  demographie: { label: 'Insee, Bilan démographique 2025', url: 'https://www.insee.fr/fr/statistiques/8719824' },
  pisa: { label: 'DEPP, note n° 26-40, PISA 2025', url: 'https://www.education.gouv.fr/sites/default/files/document/depp-ni-2026-40pisa-mathspdf-520231.pdf' },
  planchers: { label: 'IPP, note n° 105, peines planchers', url: 'https://www.ipp.eu/wp-content/uploads/2024/03/Note_IPP_105_peines_planchers.pdf' },
  prisons: { label: 'Ministère de la Justice, Références statistiques 2026', url: 'https://www.justice.gouv.fr/sites/default/files/2026-07/RSJ2026%2012_2.pdf' },
  citepa: { label: 'Citepa, Secten 2026', url: 'https://www.citepa.org/wp-content/uploads/2026/06/Synthese-et-messages-cles-Secten-2026.pdf' },
  snbc: { label: 'Connaissance des énergies, prévision Citepa et objectif SNBC 3', url: 'https://www.connaissancedesenergies.org/gaz-a-effet-de-serre-des-emissions-en-forte-baisse-mais-loin-detre-dans-les-clous' },
  sdes: { label: 'SDES, énergies renouvelables, édition 2026', url: 'https://www.statistiques.developpement-durable.gouv.fr/chiffres-cles-des-energies-renouvelables-edition-2026' },
  cevipof: { label: 'Cevipof, baromètre de la confiance politique, vague 17', url: 'https://www.sciencespo.fr/cevipof/sites/sciencespo.fr.cevipof/files/Barometre_confiance_CEVIPOFVague17_fev2026_vd1.pdf' },
}

// Share of each measure in force from 2027 to 2032, and what a president without a majority could keep of it.
// `feasibility` is an editorial assumption, the same for every candidate.
export const leverDynamics = {
  fiscalImpulse: {
    ramp: [0, 0.3, 0.55, 0.75, 0.9, 1],
    rampNote: 'Premier budget complet en 2028, plein effet en 2032.',
    feasibility: { share: 0.5, reason: 'Le budget se vote chaque année : sans majorité, la moitié du programme est retenue.' },
  },
  retirementAge: {
    ramp: [0, 0.2, 0.4, 0.6, 0.8, 1],
    rampNote: 'L’âge change par paliers, génération après génération.',
    feasibility: { share: 0.5, reason: 'Une loi est nécessaire ; la réforme de 2023 a été adoptée puis suspendue faute de majorité.' },
  },
  smicHike: {
    ramp: [0, 0.5, 1, 1, 1, 1],
    rampNote: 'Hausse supposée étalée sur deux ans.',
    feasibility: { share: 0.9, reason: 'Le gouvernement fixe le SMIC par décret.' },
  },
  taxWealth: {
    ramp: [0, 0.5, 1, 1, 1, 1],
    rampNote: 'Vote dans le budget 2028, plein effet l’année suivante.',
    feasibility: { share: 0.5, reason: 'Vote du Parlement et contrôle du Conseil constitutionnel.' },
  },
  educationInvestment: {
    ramp: [0, 0.1, 0.25, 0.5, 0.75, 1],
    rampNote: 'Recruter et former prend plusieurs rentrées.',
    feasibility: { share: 0.7, reason: 'Une partie passe par décret, les moyens par le budget.' },
  },
  healthInvestment: {
    ramp: [0, 0.15, 0.35, 0.6, 0.8, 1],
    rampNote: 'Former un médecin prend environ dix ans : l’effet à 2032 vient surtout de l’organisation des soins.',
    feasibility: { share: 0.7, reason: 'Une partie passe par décret, les moyens par le budget de la Sécurité sociale.' },
  },
  prisonBuilding: {
    ramp: [0, 0, 0.05, 0.12, 0.25, 0.4],
    rampNote: 'Quatre places promises sur dix sont supposées livrées en 2032, au vu des retards du plan 15 000 places.',
    feasibility: { share: 0.7, reason: 'Crédits votés chaque année, accord local pour les terrains.' },
  },
  immigrationRestriction: {
    ramp: [0, 0.4, 0.8, 1, 1, 1],
    rampNote: 'Les titres déjà délivrés restent valables : l’effet monte sur deux à trois ans.',
    feasibility: { share: 0.5, reason: 'Droit européen et Conseil constitutionnel limitent quotas et priorité nationale.' },
  },
  justiceRepressive: {
    ramp: [0, 0.2, 0.5, 0.8, 1, 1],
    rampNote: 'Une loi pénale ne vaut que pour les faits commis après son entrée en vigueur.',
    feasibility: { share: 0.6, reason: 'Une loi est nécessaire ; le juge garde l’individualisation des peines.' },
  },
  ecologyIntensity: {
    ramp: [0, 0.15, 0.35, 0.6, 0.8, 1],
    rampNote: 'Rénovations, véhicules et réseaux se renouvellent lentement.',
    feasibility: { share: 0.6, reason: 'Normes en partie européennes, aides votées dans le budget.' },
  },
  nuclearRelaunch: {
    ramp: [0, 0.2, 0.4, 0.6, 0.8, 1],
    rampNote: 'Aucun nouveau réacteur ne produira avant 2032 : seul l’arbitrage avec les renouvelables joue.',
    feasibility: { share: 0.9, reason: 'Le programme engagé repose surtout sur EDF et l’État.' },
  },
  institutionsReform: {
    ramp: [0, 0.25, 0.5, 0.75, 1, 1],
    rampNote: 'La proportionnelle ne s’applique qu’à l’élection législative suivante.',
    feasibility: { share: 0.3, reason: 'Le référendum d’initiative citoyenne demande une révision de la Constitution.' },
  },
  europeExit: {
    ramp: [0, 0.3, 0.7, 1, 1, 1],
    rampNote: 'L’article 50 prévoit deux ans de négociation ; l’incertitude pèse avant la sortie.',
    feasibility: { share: 0.4, reason: 'Un référendum et l’accord des partenaires sont nécessaires.' },
  },
}

export const macroModel = {
  parameters: {
    multiplier: {
      value: 0.8,
      sigma: 0.2,
      min: 0.2,
      label: 'Multiplicateur budgétaire à deux ans',
      note: 'Dépenser 1 point de PIB ajoute 0,8 point d’activité au bout de deux ans, puis l’effet s’use. Mésange donne 1,06 pour la dépense et 0,83 pour l’impôt des ménages ; le gouvernement retient environ 0,5.',
      refs: ['avantgarde', 'senatMultiplicateur'],
    },
    okun: {
      value: 0.31,
      sigma: 0.06,
      min: 0.1,
      label: 'Coefficient d’Okun',
      note: 'Un point d’activité en plus réduit le chômage de 0,31 point.',
      refs: ['ofceOkun'],
    },
    budgetSemiElasticity: {
      value: 0.63,
      sigma: 0.05,
      min: 0.4,
      label: 'Sensibilité du solde public à l’activité',
      note: 'Un point d’activité en moins creuse le déficit de 0,63 point : moins d’impôts, plus d’allocations.',
      refs: ['semiElasticite'],
    },
    ratePerDeficitPoint: {
      value: 0.1,
      sigma: 0.08,
      min: 0,
      label: 'Taux d’intérêt et déficit',
      note: 'Un point de déficit en plus relève les taux longs de 0,10 point. L’étude de référence, américaine, trouve 0,25 ; la valeur est réduite car la zone euro partage une même monnaie et une même banque centrale.',
      refs: ['laubach'],
    },
    ratePerDebtPoint: {
      value: 0.03,
      sigma: 0.015,
      min: 0,
      label: 'Taux d’intérêt et dette',
      note: 'Un point de dette en plus relève les taux longs de 0,03 point (étude américaine : 0,03 à 0,04).',
      refs: ['laubach'],
    },
  },
  // Output effect of a permanent 1-point impulse, 0 to 5 years after it: average of the Mésange
  // profiles for spending and household taxes, scaled to 0.8 at two years.
  multiplierProfile: [0.51, 0.8, 0.79, 0.75, 0.71, 0.67],
  outputEffects: [
    {
      lever: 'retirementAge',
      perUnit: 0.35,
      sigma: 0.15,
      labourSupply: true,
      refs: ['cor'],
      note: 'Un an d’âge légal en plus : +0,1 à +0,5 % de PIB à deux ans, +0,5 à +0,7 % à dix ans. Valeur intermédiaire à cinq ans.',
    },
    {
      lever: 'immigrationRestriction',
      perUnit: -0.25,
      sigma: 0.15,
      labourSupply: true,
      budgetNeutral: true,
      refs: ['population', 'immigration'],
      note: 'Calcul : solde migratoire réduit de 150 000 à 70 000 par an pour la position la plus restrictive, soit environ 0,5 % d’actifs en moins en 2032. Le PIB total baisse, le PIB par habitant change peu. Pas d’effet sur le déficit : la contribution nette des immigrés aux finances publiques est proche de zéro.',
    },
    {
      lever: 'europeExit',
      perUnit: -1.75,
      sigma: 0.6,
      refs: ['brexit'],
      note: 'Brexit : 6 à 8 % de PIB par habitant en moins après neuf ans. La moitié est retenue en 2032 pour une sortie complète. Quitter l’euro n’a pas de précédent : l’effet pourrait être plus fort.',
    },
    {
      lever: 'taxWealth',
      perUnit: -0.03,
      sigma: 0.05,
      refs: ['exil'],
      note: 'Départs et moindre activité : au plus 0,05 % de valeur ajoutée pour une réforme de 4 Md€.',
    },
  ],
  trend: {
    debt2026: 120,
    effectiveRate2026: 2.3,
    marketRate: [4.8, 5.1, 5.3, 5.3, 5.3, 5.3],
    growth: [0.5, 1.0, 1.2, 1.2, 1.2, 1.2],
    inflation: 1.7,
    stockFlow: 0,
  },
  debtMaturityYears: 8.4,
  europeRiskPremium: 0.75,
  cycle: { persistence: 0.6, sigma: 0.5 },
}

function src(label, url, date) {
  return { label, url, date }
}

const BDF_SOURCE = src('Banque de France, projections de décembre 2026', 'https://www.banque-france.fr/system/files/2026-12/Projections-macroeconomiques_Decembre-2026.pdf', '2026-12-18')

// Each effect is the impact on the indicator at the horizon, per unit of lever once fully in force, with a
// standard deviation for its uncertainty. Unemployment, growth, deficit and debt come from the yearly
// loop of futureModel.js; the other indicators follow activity and unemployment through `channels`.
export const futureIndicators = [
  {
    id: 'chomage',
    category: 'economie',
    label: 'Taux de chômage',
    unit: '%',
    decimals: 1,
    higherIsBetter: false,
    bounds: [3, 18],
    baseline: {
      value: 8.2,
      date: '2026-09-30',
      label: 'T3 2026',
      source: src('Insee, Informations rapides n° 270', 'https://www.insee.fr/fr/statistiques/9118603', '2026-11-10'),
    },
    history: [
      { year: 2017, value: 9.4 },
      { year: 2019, value: 8.4 },
      { year: 2022, value: 7.3 },
      { year: 2024, value: 7.4 },
      { year: 2026, value: 8.2 },
    ],
    trend: {
      value: 7.8,
      sigma: 0.4,
      rationale: 'La Banque de France prévoit 8,4 % en 2027, 8,3 % en 2028, 8,0 % en 2029 et 7,8 % fin 2029. Ce dernier niveau est prolongé jusqu’en 2032.',
      path: { 2027: 8.4, 2028: 8.3, 2029: 8.0, 2030: 7.8, 2031: 7.8, 2032: 7.8 },
      source: BDF_SOURCE,
    },
    effects: [
      { lever: 'smicHike', perUnit: 0.03, sigma: 0.025, convexAt: 15, refs: ['smic'], note: 'Une hausse de 1 % du coût du travail au SMIC réduit de 0,8 % l’emploi à ce niveau (2,2 millions de salariés du privé). Environ la moitié de l’effet est retenue, car l’État compense d’ordinaire une partie de la hausse par des allègements. Au-delà de 15 %, l’effet s’amplifie.' },
      { lever: 'retirementAge', perUnit: 0.1, sigma: 0.1, refs: ['cor', 'corSubstitution'], note: 'Reporter l’âge fait monter le chômage pendant quelques années : 37 % seulement des personnes concernées restent en emploi. Valeur retenue : jugement.' },
    ],
  },
  {
    id: 'croissance',
    category: 'economie',
    label: 'Croissance annuelle moyenne du PIB',
    unit: '% par an, moyenne 2028-2032',
    decimals: 1,
    higherIsBetter: true,
    bounds: [-3, 5],
    baseline: {
      value: 0.2,
      date: '2026-12-31',
      label: 'prévision 2026',
      source: src('Banque de France, projections de décembre 2026', 'https://www.banque-france.fr/system/files/2026-12/Projections-macroeconomiques_Decembre-2026.pdf', '2026-12-18'),
    },
    history: [
      { year: 2022, value: 2.7 },
      { year: 2023, value: 1.6 },
      { year: 2024, value: 1.5 },
      { year: 2025, value: 0.8 },
    ],
    trend: {
      value: 1.2,
      sigma: 0.2,
      rationale: 'Prévisions de la Banque de France jusqu’en 2029 (0,5 %, 1,0 %, 1,2 %), puis 1,2 % par an, proche de la croissance potentielle.',
      source: BDF_SOURCE,
    },
    effects: [],
  },
  {
    id: 'dette',
    category: 'finances',
    label: 'Dette publique',
    unit: '% du PIB',
    decimals: 0,
    higherIsBetter: false,
    bounds: [80, 220],
    baseline: {
      value: 119.6,
      date: '2026-09-30',
      label: 'fin T3 2026',
      source: src('Insee, Informations rapides n° 312', 'https://www.insee.fr/fr/statistiques/9203481', '2026-12-18'),
    },
    history: [
      { year: 2019, value: 98.2 },
      { year: 2023, value: 109.5 },
      { year: 2024, value: 112.6 },
      { year: 2025, value: 115.7 },
      { year: 2026, value: 119.6 },
    ],
    trend: {
      value: 132,
      sigma: 2.5,
      rationale: 'Calcul année par année : la trajectoire passe par les 126 % que la Banque de France prévoit pour 2029 à législation inchangée. Trajectoires France, avec d’autres hypothèses, arrive à 139,8 % en 2032.',
      source: BDF_SOURCE,
    },
    effects: [],
  },
  {
    id: 'deficit',
    category: 'finances',
    label: 'Déficit public',
    unit: '% du PIB',
    decimals: 1,
    higherIsBetter: false,
    bounds: [-3, 18],
    baseline: {
      value: 5.1,
      date: '2025-12-31',
      label: '2025',
      source: src('Insee, Informations rapides n° 78', 'https://www.insee.fr/fr/statistiques/8956575', '2026-03-27'),
    },
    history: [
      { year: 2023, value: 5.4 },
      { year: 2024, value: 5.8 },
      { year: 2025, value: 5.1 },
    ],
    trend: {
      value: 5.8,
      sigma: 0.5,
      rationale: 'Cible du gouvernement en 2027 (5,0 %), puis remontée sous l’effet des intérêts : la Banque de France écrit que le déficit « repartirait à la hausse après 2027 » sans nouvelles mesures. Le chiffre de 2032 est un prolongement ; Trajectoires France calcule 7,6 %.',
      path: { 2027: 5.0, 2028: 5.2, 2029: 5.4, 2030: 5.6, 2031: 5.7, 2032: 5.8 },
      source: BDF_SOURCE,
    },
    effects: [],
  },
  {
    id: 'pauvrete',
    category: 'niveau-de-vie',
    label: 'Taux de pauvreté monétaire',
    unit: '% de la population',
    decimals: 1,
    higherIsBetter: false,
    bounds: [9, 24],
    baseline: {
      value: 15.4,
      date: '2024-12-31',
      label: '2024',
      source: src('Insee Première n° 2117', 'https://www.insee.fr/fr/statistiques/9019316', '2026-07-09'),
    },
    history: [
      { year: 2023, value: 15.4 },
      { year: 2024, value: 15.4 },
    ],
    trend: {
      value: 15.4,
      sigma: 0.7,
      rationale: 'Aucune prévision officielle : la dernière valeur, la plus haute depuis 1996, est maintenue.',
    },
    channels: {
      unemployment: { perUnit: 0.25, sigma: 0.15, note: 'Le chômage est la première cause de basculement dans la pauvreté ; valeur retenue : jugement.' },
    },
    effects: [
      { lever: 'smicHike', perUnit: -0.015, sigma: 0.02, refs: ['smic'], note: 'Aucune estimation française. La pauvreté a reculé en Espagne après +22 % en 2019, sans effet durable aux États-Unis. Valeur retenue : jugement.' },
      { lever: 'fiscalImpulse', perUnit: -0.1, sigma: 0.2, refs: ['niveauVie'], note: 'L’effet dépend de ce qui est financé ou coupé : prestations ciblées ou baisses d’impôt générales. Valeur retenue : jugement.' },
      { lever: 'retirementAge', perUnit: 0.1, sigma: 0.12, refs: ['corSubstitution'], note: 'Une partie des seniors reste sans emploi ni retraite plus longtemps. Aucun chiffrage trouvé ; valeur retenue : jugement.' },
    ],
  },
  {
    id: 'niveau-de-vie-median',
    category: 'niveau-de-vie',
    label: 'Niveau de vie médian',
    unit: '€ par mois, euros constants 2024',
    decimals: 0,
    higherIsBetter: true,
    bounds: [1700, 2900],
    baseline: {
      value: 2228,
      date: '2024-12-31',
      label: '2024',
      source: src('Insee Première n° 2117', 'https://www.insee.fr/fr/statistiques/9019316', '2026-07-09'),
    },
    history: [
      { year: 2017, value: 2081 },
      { year: 2018, value: 2085 },
      { year: 2019, value: 2139 },
      { year: 2021, value: 2172 },
      { year: 2022, value: 2170 },
      { year: 2023, value: 2191 },
      { year: 2024, value: 2228 },
    ],
    trend: {
      value: 2300,
      sigma: 60,
      rationale: '2 228 € prolongés avec le pouvoir d’achat par habitant prévu par la Banque de France (−0,7 % en 2025, −0,5 % en 2026, 0 en 2027, +0,9 % ensuite).',
      source: BDF_SOURCE,
    },
    channels: {
      output: { perUnit: 22, sigma: 8, note: 'Un point d’activité vaut 1 % de revenu, soit environ 22 € par mois.' },
    },
    effects: [
      { lever: 'fiscalImpulse', perUnit: 15, sigma: 20, refs: ['niveauVie'], note: 'Un point de PIB représente environ 36 € par mois et par habitant. Moins de la moitié est supposée atteindre le ménage médian.' },
      { lever: 'smicHike', perUnit: 1.5, sigma: 1.2, refs: ['smic'], note: 'Le ménage médian gagne plus que le SMIC : la hausse ne se diffuse que partiellement.' },
    ],
  },
  {
    id: 'esperance-de-vie',
    category: 'sante',
    label: 'Espérance de vie à la naissance',
    unit: 'ans, moyenne femmes-hommes',
    decimals: 1,
    higherIsBetter: true,
    bounds: [79, 88],
    baseline: {
      value: 83.1,
      date: '2025-12-31',
      label: '2025 : 85,9 ans (F), 80,3 ans (H)',
      source: src('Insee, Bilan démographique 2025', 'https://www.insee.fr/fr/statistiques/8719824', '2026-01-13'),
    },
    history: [
      { year: 2020, value: 82.1 },
      { year: 2021, value: 82.2 },
      { year: 2022, value: 82.2 },
      { year: 2023, value: 82.8 },
      { year: 2024, value: 83.0 },
      { year: 2025, value: 83.1 },
    ],
    trend: {
      value: 83.9,
      sigma: 0.5,
      rationale: 'Interpolation entre 83,1 ans en 2025 et 88,1 ans en 2070, scénario central de l’Insee.',
    },
    effects: [
      { lever: 'healthInvestment', perUnit: 0.05, sigma: 0.06, refs: ['demographie'], note: 'Les politiques de santé agissent sur dix à vingt ans : effet très faible en 2032. Valeur retenue : jugement.' },
      { lever: 'ecologyIntensity', perUnit: 0.02, sigma: 0.03, refs: ['demographie'], note: 'Qualité de l’air et logement : effet lent. Valeur retenue : jugement.' },
    ],
  },
  {
    id: 'mortalite-infantile',
    category: 'sante',
    label: 'Mortalité infantile',
    unit: '‰ des naissances vivantes',
    decimals: 1,
    higherIsBetter: false,
    bounds: [2, 6],
    baseline: {
      value: 4.0,
      date: '2025-12-31',
      label: '2025',
      source: src('Insee, Bilan démographique 2025', 'https://www.insee.fr/fr/statistiques/8719824', '2026-01-13'),
    },
    history: [
      { year: 2010, value: 3.6 },
      { year: 2015, value: 3.7 },
      { year: 2020, value: 3.6 },
      { year: 2022, value: 4.0 },
      { year: 2024, value: 4.1 },
      { year: 2025, value: 4.0 },
    ],
    trend: {
      value: 4.0,
      sigma: 0.25,
      rationale: 'Stable depuis 2022, sans prévision officielle : la dernière valeur est maintenue.',
    },
    effects: [
      { lever: 'healthInvestment', perUnit: -0.08, sigma: 0.07, refs: ['demographie'], note: 'Suivi des grossesses et maternités : levier plausible, sans chiffrage trouvé. Valeur retenue : jugement.' },
    ],
  },
  {
    id: 'pisa-maths',
    category: 'education',
    label: 'Score PISA en mathématiques',
    unit: 'points, élèves de 15 ans',
    decimals: 0,
    higherIsBetter: true,
    bounds: [400, 540],
    baseline: {
      value: 458,
      date: '2025-12-31',
      label: 'PISA 2025 (moyenne OCDE : 463)',
      source: src('DEPP, note n° 26-40', 'https://www.education.gouv.fr/sites/default/files/document/depp-ni-2026-40pisa-mathspdf-520231.pdf', '2026-09-01'),
    },
    history: [
      { year: 2022, value: 474 },
      { year: 2025, value: 458 },
    ],
    trend: {
      value: 458,
      sigma: 13,
      rationale: 'Dernière valeur maintenue, sans prévision officielle. Une seule enquête sera publiée avant 2032.',
    },
    effects: [
      { lever: 'educationInvestment', perUnit: 2, sigma: 3, refs: ['pisa'], note: 'Aucune étude trouvée ne relie le salaire des enseignants français aux résultats des élèves. Effet supposé faible en cinq ans ; valeur retenue : jugement.' },
    ],
  },
  {
    id: 'neet',
    category: 'education',
    label: 'Jeunes sans emploi, études ni formation',
    unit: '% des 15-29 ans',
    decimals: 1,
    higherIsBetter: false,
    bounds: [6, 22],
    baseline: {
      value: 13.3,
      date: '2026-09-30',
      label: 'T3 2026',
      source: src('Insee, Informations rapides n° 270', 'https://www.insee.fr/fr/statistiques/9118603', '2026-11-10'),
    },
    history: [
      { year: 2017, value: 13.5 },
      { year: 2019, value: 12.6 },
      { year: 2020, value: 13.8 },
      { year: 2021, value: 13.0 },
      { year: 2022, value: 12.1 },
      { year: 2023, value: 12.5 },
      { year: 2024, value: 12.7 },
      { year: 2025, value: 13.0 },
      { year: 2026, value: 13.3 },
    ],
    trend: {
      value: 13.0,
      sigma: 0.7,
      rationale: 'Suit le chômage : retour au niveau de 2025 quand le chômage repasse sous 8 %.',
    },
    channels: {
      unemployment: { perUnit: 0.7, sigma: 0.25, note: 'Calcul sur la série Insee : quand le chômage bouge de 1 point, la part des jeunes concernés bouge d’environ 0,7 point.' },
    },
    effects: [
      { lever: 'educationInvestment', perUnit: -0.15, sigma: 0.15, refs: ['chomageInsee'], note: 'Moins de décrochage scolaire ; valeur retenue : jugement.' },
      { lever: 'smicHike', perUnit: 0.02, sigma: 0.02, convexAt: 15, refs: ['smic'], note: 'Les jeunes peu qualifiés sont les plus exposés au coût du travail ; valeur retenue : jugement.' },
    ],
  },
  {
    id: 'homicides',
    category: 'securite',
    label: 'Homicides',
    unit: 'victimes pour 100 000 habitants',
    decimals: 2,
    higherIsBetter: false,
    bounds: [0.7, 2.5],
    baseline: {
      value: 1.42,
      date: '2024-12-31',
      label: '2024 : 980 victimes',
      source: src('Insee, indicateurs de sécurité (données SSMSI 2024)', 'https://www.insee.fr/fr/statistiques/fichier/8642563/lm_ind_28_16.pdf', '2025-12-31'),
    },
    history: [
      { year: 2019, value: 1.4 },
      { year: 2024, value: 1.42 },
    ],
    trend: {
      value: 1.4,
      sigma: 0.15,
      rationale: 'Niveau stable depuis 2019, sans prévision officielle : il est maintenu.',
    },
    effects: [
      { lever: 'justiceRepressive', perUnit: -0.01, sigma: 0.03, refs: ['planchers'], note: 'Les peines planchers de 2007 ont réduit la récidive des seuls délits visés, sans effet sur les autres : aucun effet mesuré sur les homicides.' },
    ],
  },
  {
    id: 'densite-carcerale',
    category: 'securite',
    label: 'Densité carcérale',
    unit: 'détenus pour 100 places',
    decimals: 0,
    higherIsBetter: false,
    bounds: [80, 240],
    baseline: {
      value: 144.3,
      date: '2026-11-01',
      label: '1er novembre 2026 : 91 511 détenus',
      source: src('AFP, chiffres du ministère de la Justice', 'https://www.lnc.nc/article/nouveau-record-de-surpopulation-carcerale-en-france-avec-91-511-detenus', '2026-12-01'),
    },
    history: [
      { year: 2022, value: 114.5 },
      { year: 2023, value: 119.1 },
      { year: 2024, value: 123.1 },
      { year: 2025, value: 129.5 },
      { year: 2026, value: 136.1 },
    ],
    trend: {
      value: 165,
      sigma: 14,
      rationale: 'La densité a augmenté de 5,4 points par an de 2022 à 2026 (au 1er janvier). Ce rythme est prolongé, un peu ralenti par les places en construction.',
    },
    effects: [
      { lever: 'justiceRepressive', perUnit: 4, sigma: 2.5, refs: ['planchers', 'prisons'], note: 'Les peines planchers de 2007 ont ajouté environ 4 000 détenus, soit 6 points de densité avec les 63 434 places actuelles.' },
      { lever: 'prisonBuilding', perUnit: -20, sigma: 5, refs: ['prisons'], note: 'Calcul : 10 000 places livrées feraient passer la densité de 165 à environ 143.' },
    ],
  },
  {
    id: 'ges',
    category: 'environnement',
    label: 'Émissions de gaz à effet de serre',
    unit: 'Mt CO₂e par an',
    decimals: 0,
    higherIsBetter: false,
    bounds: [200, 420],
    baseline: {
      value: 359.4,
      date: '2025-12-31',
      label: '2025',
      source: src('Citepa, Secten 2026', 'https://www.citepa.org/wp-content/uploads/2026/06/Synthese-et-messages-cles-Secten-2026.pdf', '2026-06-16'),
    },
    history: [
      { year: 2017, value: 466.1 },
      { year: 2018, value: 446.5 },
      { year: 2019, value: 437.7 },
      { year: 2020, value: 398.0 },
      { year: 2021, value: 422.3 },
      { year: 2022, value: 405.8 },
      { year: 2023, value: 378.2 },
      { year: 2024, value: 367.1 },
      { year: 2025, value: 359.5 },
    ],
    trend: {
      value: 300,
      sigma: 18,
      rationale: '349,4 Mt prévus par le Citepa en 2026, puis −2,5 % par an, le rythme des dernières années. L’objectif du projet de stratégie bas-carbone est de 274 Mt dès 2030.',
    },
    channels: {
      output: { perUnit: 3, sigma: 1, note: 'À technique égale, 1 % d’activité en plus ajoute environ 1 % d’émissions.' },
    },
    effects: [
      { lever: 'ecologyIntensity', perUnit: -8, sigma: 5, refs: ['snbc'], note: 'Une politique très ambitieuse (+2) comblerait environ la moitié de l’écart avec la stratégie bas-carbone ; un recul (−2) ralentirait la baisse d’autant. Valeur retenue : jugement.' },
      { lever: 'europeExit', perUnit: 3, sigma: 4, refs: ['snbc'], note: 'Sortie du marché carbone et des normes communes ; valeur retenue : jugement.' },
    ],
  },
  {
    id: 'enr',
    category: 'environnement',
    label: 'Part des énergies renouvelables',
    unit: '% de la consommation finale d’énergie',
    decimals: 1,
    higherIsBetter: true,
    bounds: [15, 50],
    baseline: {
      value: 24.0,
      date: '2025-12-31',
      label: '2025 (provisoire)',
      source: src('SDES, énergies renouvelables, édition 2026', 'https://www.statistiques.developpement-durable.gouv.fr/chiffres-cles-des-energies-renouvelables-edition-2026', '2026-09-30'),
    },
    history: [
      { year: 2019, value: 17.3 },
      { year: 2020, value: 19.2 },
      { year: 2021, value: 19.3 },
      { year: 2022, value: 20.6 },
      { year: 2023, value: 22.4 },
      { year: 2024, value: 23.2 },
      { year: 2025, value: 24.0 },
    ],
    trend: {
      value: 31,
      sigma: 2.7,
      rationale: '+1,1 point par an de 2019 à 2025, prolongé. L’objectif officiel est de 33 % en 2030. La méthode de calcul a changé en 2025.',
    },
    effects: [
      { lever: 'ecologyIntensity', perUnit: 1.2, sigma: 0.9, refs: ['sdes'], note: 'Rythme de déploiement de l’éolien, du solaire et de la chaleur renouvelable ; valeur retenue : jugement.' },
      { lever: 'nuclearRelaunch', perUnit: -0.3, sigma: 0.4, refs: ['sdes'], note: 'Priorité donnée au nucléaire dans les investissements ; valeur retenue : jugement.' },
    ],
  },
  {
    id: 'confiance-gouvernement',
    category: 'democratie',
    label: 'Confiance dans le gouvernement',
    unit: '% des Français, baromètre Cevipof',
    decimals: 0,
    higherIsBetter: true,
    bounds: [3, 65],
    baseline: {
      value: 17,
      date: '2026-01-31',
      label: 'janvier 2026',
      source: src('Cevipof, baromètre de la confiance politique, vague 17', 'https://www.sciencespo.fr/cevipof/sites/sciencespo.fr.cevipof/files/Barometre_confiance_CEVIPOFVague17_fev2026_vd1.pdf', '2026-02-09'),
    },
    history: [
      { year: 2017, value: 30 },
      { year: 2018, value: 22 },
      { year: 2020, value: 27 },
      { year: 2021, value: 35 },
      { year: 2022, value: 35 },
      { year: 2023, value: 26 },
      { year: 2024, value: 28 },
      { year: 2025, value: 23 },
      { year: 2026, value: 17 },
    ],
    trend: {
      value: 25,
      sigma: 7,
      rationale: 'Retour partiel vers la moyenne des vagues 2017-2026 (27 %). Indicateur très instable.',
    },
    channels: {
      unemployment: { perUnit: -0.8, sigma: 0.8, note: 'Une économie dégradée pèse sur la confiance ; valeur retenue : jugement.' },
    },
    effects: [
      { lever: 'institutionsReform', perUnit: 1.5, sigma: 2.5, refs: ['cevipof'], note: 'Aucune étude ne chiffre l’effet d’une réforme institutionnelle sur la confiance ; valeur retenue : jugement.' },
    ],
  },
  {
    id: 'participation',
    category: 'democratie',
    label: 'Participation au premier tour de la présidentielle',
    unit: '% des inscrits',
    decimals: 1,
    higherIsBetter: true,
    bounds: [50, 92],
    baseline: {
      value: 73.7,
      date: '2022-04-10',
      label: 'premier tour 2022',
      source: src('Conseil constitutionnel, décision n° 2022-195 PDR', 'https://www.conseil-constitutionnel.fr/decision/2022/2022195PDR.htm', '2022-04-13'),
    },
    history: [
      { year: 2017, value: 77.8 },
      { year: 2022, value: 73.7 },
    ],
    trend: {
      value: 71,
      sigma: 4.5,
      rationale: 'Baisse d’environ 3 points par scrutin depuis 2012, atténuée. La projection porte sur la présidentielle de 2032.',
    },
    effects: [
      { lever: 'institutionsReform', perUnit: 0.7, sigma: 1.5, refs: ['cevipof'], note: 'Effet supposé modeste, sans étude chiffrée ; valeur retenue : jugement.' },
    ],
  },
]

export function getFutureIndicatorById(indicatorId) {
  return futureIndicators.find((indicator) => indicator.id === indicatorId) ?? null
}
