import { ratingLabel, type Snapshot } from './simulation'

export type IndicatorKey = Exclude<keyof Snapshot, 'q' | 'outlook' | 'gdp' | 'debt' | 'capital' | 'reformBudget'>

export interface IndicatorDef {
  key: IndicatorKey
  label: string
  short: string
  better: 1 | -1 | 0
  format: (value: number) => string
  delta: (value: number) => string
  source: string
}

const nf = (digits: number) => new Intl.NumberFormat('fr-FR', { minimumFractionDigits: digits, maximumFractionDigits: digits })
const sign = (value: number, text: string) => `${value > 0 ? '+' : value < 0 ? '−' : '±'}${text}`
const fmt = (digits: number, suffix: string) => (value: number) => `${nf(digits).format(value)}${suffix}`
const dfmt = (digits: number, suffix: string) => (value: number) => sign(value, `${nf(digits).format(Math.abs(value))}${suffix}`)

function def(key: IndicatorKey, label: string, short: string, better: 1 | -1 | 0, digits: number, unit: string, deltaUnit: string, source: string): IndicatorDef {
  return { key, label, short, better, format: fmt(digits, unit), delta: dfmt(digits, deltaUnit), source }
}

export const indicators: Record<IndicatorKey, IndicatorDef> = {
  foodAid: def('foodAid', 'Personnes ayant recours à l’aide alimentaire', 'Aide alimentaire', -1, 2, ' M', ' M', 'Banques alimentaires, Restos du cœur, Drees : environ 2,4 millions de bénéficiaires'),
  homeless: def('homeless', 'Personnes sans domicile', 'Sans-domicile', -1, 0, ' 000', ' 000', 'Fondation pour le logement des défavorisés, rapport 2026 : environ 350 000, chiffre doublé en dix ans'),
  poverty: def('poverty', 'Taux de pauvreté (60 % du revenu médian)', 'Pauvreté', -1, 1, ' %', ' pt', 'Insee, 15,4 % en 2023'),
  hlmDemand: def('hlmDemand', 'Ménages en attente d’un logement social', 'Demandes HLM', -1, 2, ' M', ' M', 'Union sociale pour l’habitat : 2,8 millions de demandes'),
  housingStarts: def('housingStarts', 'Logements mis en chantier par an', 'Mises en chantier', 1, 0, ' 000', ' 000', 'SDES, Sitadel : environ 275 000 sur douze mois'),
  unemployment: def('unemployment', 'Taux de chômage (BIT)', 'Chômage', -1, 1, ' %', ' pt', 'Insee, enquête Emploi : 7,7 %'),
  employmentRate: def('employmentRate', 'Taux d’emploi des 15-64 ans', 'Taux d’emploi', 1, 1, ' %', ' pt', 'Insee : 69,3 %, record historique'),
  noDoctor: def('noDoctor', 'Personnes sans médecin traitant', 'Sans médecin', -1, 1, ' M', ' M', 'Assurance maladie : environ 6 millions'),
  inflation: def('inflation', 'Inflation sur un an', 'Inflation', -1, 1, ' %', ' pt', 'Insee, prévision Banque de France pour 2027'),
  prisonDensity: def('prisonDensity', 'Densité carcérale', 'Prisons', -1, 0, ' %', ' pt', 'Ministère de la Justice : 85 000 détenus pour 62 500 places'),
  tension: def('tension', 'Indice de tension sociale (0 à 100)', 'Tension sociale', -1, 0, '', ' pt', 'Indice du simulateur : réformes contestées, chômage, prix, impopularité'),
  neet: def('neet', 'Jeunes de 15-29 ans ni en emploi, ni en études, ni en formation', 'Jeunes NEET', -1, 1, ' %', ' pt', 'Insee : 12,4 %'),
  longTerm: def('longTerm', 'Part des chômeurs depuis plus d’un an', 'Chômage longue durée', -1, 0, ' %', ' pt', 'Insee : environ 27 % des chômeurs'),
  workGain: def('workGain', 'Gain mensuel à reprendre un emploi au SMIC (personne seule, ordre de grandeur)', 'Le travail paie', 1, 0, ' €', ' €', 'Calcul simplifié : SMIC net + prime d’activité − (RSA + aides au logement)'),
  vacancies: def('vacancies', 'Emplois vacants non pourvus', 'Emplois non pourvus', -1, 0, ' 000', ' 000', 'Dares : environ 380 000 postes vacants'),
  ghg: def('ghg', 'Émissions de gaz à effet de serre', 'Émissions', -1, 0, ' Mt', ' Mt', 'Citepa : 365 Mt CO₂e ; objectif 2030 ≈ 270 Mt'),
  energy: def('energy', 'Taux d’indépendance énergétique', 'Indépendance énergétique', 1, 0, ' %', ' pt', 'SDES, bilan énergétique : environ 56 %'),
  industry: def('industry', 'Part de l’industrie manufacturière dans le PIB', 'Industrie', 1, 1, ' %', ' pt', 'Insee, comptes nationaux : environ 10 %'),
  defense: def('defense', 'Dépenses de défense', 'Défense', 0, 1, ' % PIB', ' pt', 'Loi de programmation militaire, critères OTAN : 2,2 %'),
  deficit: def('deficit', 'Déficit public', 'Déficit', -1, 1, ' % PIB', ' pt', 'Insee, projet de budget 2027 : environ 5 %'),
  debtRatio: def('debtRatio', 'Dette publique', 'Dette', -1, 1, ' % PIB', ' pt', 'Insee : 119 % du PIB fin juin 2026'),
  interest: def('interest', 'Charge d’intérêts de la dette', 'Intérêts', -1, 0, ' Md€', ' Md€', 'Projet de budget 2027 : 91 Md€ toutes administrations'),
  oat: def('oat', 'Taux d’emprunt de l’État à 10 ans', 'Taux à 10 ans', -1, 2, ' %', ' pt', 'Agence France Trésor, Banque de France : environ 3,5 %'),
  rating: { key: 'rating', label: 'Note souveraine Standard & Poor’s', short: 'Note S&P', better: 1, format: ratingLabel, delta: (value) => (value === 0 ? 'identique' : `${sign(value, String(Math.abs(Math.round(value))))} cran${Math.abs(value) > 1 ? 's' : ''}`), source: 'S&P : A+ depuis octobre 2025' },
  growth: def('growth', 'Croissance du PIB en volume (rythme annuel)', 'Croissance', 1, 1, ' %', ' pt', 'OFCE, gouvernement : entre 0,5 et 1 % pour 2027'),
  fdi: def('fdi', 'Projets d’investissement étrangers par an', 'Investissements étrangers', 1, 0, '', '', 'Baromètre EY : environ 1 000 projets par an'),
  popularity: def('popularity', 'Popularité du président', 'Popularité', 1, 0, ' %', ' pt', 'Point de départ : état de grâce, puis érosion habituelle'),
}

export interface Tier { id: string; level: number; title: string; question: string; keys: IndicatorKey[] }

// Maslow's hierarchy read through public statistics.
export const maslowTiers: Tier[] = [
  { id: 'accomplissement', level: 5, title: 'Accomplissement', question: 'Préparons-nous l’avenir ?', keys: ['ghg', 'energy', 'industry'] },
  { id: 'estime', level: 4, title: 'Estime', question: 'Le travail paie-t-il, se reconvertir est-il possible ?', keys: ['workGain', 'vacancies', 'employmentRate'] },
  { id: 'appartenance', level: 3, title: 'Appartenance', question: 'Le pays tient-il ensemble ?', keys: ['tension', 'neet', 'longTerm'] },
  { id: 'securite', level: 2, title: 'Sécurité', question: 'Un emploi, des soins, des prix stables ?', keys: ['unemployment', 'noDoctor', 'inflation', 'prisonDensity'] },
  { id: 'vitaux', level: 1, title: 'Besoins vitaux', question: 'Se nourrir, avoir un toit ?', keys: ['foodAid', 'homeless', 'poverty', 'hlmDemand', 'housingStarts'] },
]

export const financeKeys: IndicatorKey[] = ['deficit', 'debtRatio', 'interest', 'oat', 'rating', 'growth', 'fdi', 'defense']
