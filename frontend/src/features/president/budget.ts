// Budget pilot: the 2027 finance bill (PLF) and social security financing bill (PLFSS) as filed on
// 1 October 2026, the funds they feed, the levers Parliament or the government can actually pull,
// and a deliberately simple model of the public deficit and of the censure vote.

export type CaisseId = 'etat' | 'maladie' | 'vieillesse' | 'atmp' | 'autonomie' | 'famille' | 'cnracl' | 'unedic' | 'agirc' | 'cades'
export type Decider = 'plf' | 'plfss' | 'decret' | 'paritaire' | 'organique'
export type Cluster = 'lfi' | 'eco' | 'soc' | 'liot' | 'centre' | 'dr' | 'rn'
export type Role = 'gouvernement' | 'depute'
export type LeverFamily = 'recettes' | 'depenses' | 'secu' | 'transferts' | 'hors'

export const deciderLabel: Record<Decider, string> = {
  plf: 'Loi de finances',
  plfss: 'Financement de la Sécu',
  decret: 'Décret du gouvernement',
  paritaire: 'Syndicats et patronat',
  organique: 'Loi organique',
}

export interface Caisse {
  id: CaisseId
  name: string
  role: string
  decider: Decider
  base: number
  baseLabel: string
  previous?: string
  stock: string
  stockKind: 'dette' | 'reserves' | 'amortit'
  scale: number
  estimate?: boolean
  sources: number[]
}

export const caisses: Caisse[] = [
  { id: 'etat', name: 'Budget de l’État', role: 'Écoles, armées, police, justice, aides au logement, dotations aux collectivités', decider: 'plf', base: -156.4, baseLabel: 'solde 2027 du projet', previous: '−134,6 Md€ voté pour 2026', stock: 'Intérêts de la dette : 72,4 Md€ en 2027, contre 58,6 Md€ en 2026', stockKind: 'dette', scale: 170, sources: [2, 3] },
  { id: 'maladie', name: 'Assurance maladie', role: 'Soins de ville, hôpital, médicaments, arrêts maladie', decider: 'plfss', base: -7.8, baseLabel: 'solde 2027 du projet', previous: '−12,5 Md€ en 2026', stock: 'Ses déficits 2023-2025 (30,5 Md€) attendent dans la trésorerie de l’Urssaf', stockKind: 'dette', scale: 14, sources: [1, 7] },
  { id: 'vieillesse', name: 'Retraites de base (Cnav)', role: 'Pensions de base des salariés du privé', decider: 'plfss', base: -4.8, baseLabel: 'solde 2027 du projet', previous: '−8,0 Md€ en 2026', stock: 'Ses déficits 2023-2025 (16,6 Md€) attendent dans la trésorerie de l’Urssaf', stockKind: 'dette', scale: 14, sources: [1, 7] },
  { id: 'cnracl', name: 'CNRACL', role: 'Retraites des fonctionnaires territoriaux et hospitaliers', decider: 'decret', base: -2.5, baseLabel: 'ordre de grandeur 2027', previous: '12,3 Md€ de déficits cumulés 2020-2025', stock: 'Cotisation employeur portée de 31,65 % (2024) à 43,65 % (2028), par paliers de 3 points', stockKind: 'dette', scale: 14, estimate: true, sources: [7, 8, 9] },
  { id: 'atmp', name: 'Accidents du travail', role: 'Accidents du travail et maladies professionnelles', decider: 'plfss', base: -1.5, baseLabel: 'solde 2027 du projet', previous: '−1,3 Md€ en 2026', stock: 'Financée par les seules cotisations des employeurs', stockKind: 'dette', scale: 14, sources: [1] },
  { id: 'autonomie', name: 'Autonomie (CNSA)', role: 'Grand âge, handicap, Ehpad', decider: 'plfss', base: -0.2, baseLabel: 'solde 2027 du projet', previous: '−0,3 Md€ en 2026', stock: 'Le Sénat prévoit un déficit de 1,6 Md€ en 2030', stockKind: 'dette', scale: 14, sources: [1] },
  { id: 'unedic', name: 'Unédic (assurance chômage)', role: 'Allocations chômage, gérée par les syndicats et le patronat', decider: 'paritaire', base: -0.6, baseLabel: 'solde 2027 après prélèvement', previous: '+1,4 Md€ sans prélèvement de l’État', stock: 'Dette : 61 Md€ fin 2026, dont 18 Md€ de crise Covid ; 12 Md€ prélevés par l’État depuis 2023', stockKind: 'dette', scale: 14, sources: [5] },
  { id: 'famille', name: 'Famille (Cnaf)', role: 'Allocations familiales, garde d’enfants, allocation de rentrée', decider: 'plfss', base: 1.6, baseLabel: 'solde 2027 du projet', previous: 'Seule branche excédentaire jusqu’en 2030', stock: 'Excédent, mais le projet y prend 1,6 Md€ d’économies', stockKind: 'reserves', scale: 14, sources: [1] },
  { id: 'agirc', name: 'Agirc-Arrco', role: 'Retraites complémentaires du privé, gérées par les syndicats et le patronat', decider: 'paritaire', base: 1.4, baseLabel: 'résultat 2025', previous: '+4,6 Md€ en 2024', stock: 'Réserves : 91,2 Md€, près de 11 mois de pensions (101 Md€ versés par an), aucune dette', stockKind: 'reserves', scale: 14, sources: [6] },
  { id: 'cades', name: 'Cades', role: 'Caisse qui rembourse la dette passée de la Sécu avec une part de la CSG et la CRDS', decider: 'organique', base: 16.2, baseLabel: 'dette remboursée en 2025', previous: '274,8 Md€ remboursés depuis 1996', stock: '121,7 Md€ restaient à rembourser fin 2025 ; fin prévue en 2033', stockKind: 'amortit', scale: 18, sources: [7] },
]
export const caisseById = new Map(caisses.map((c) => [c.id, c]))

// Trésorerie of the Sécurité sociale: it borrows short term to carry the branches' deficits.
export const acoss = { debt2026: 82.3, ceiling2027: 85, sources: [7, 1] }

export interface Reaction { lfi?: number; eco?: number; soc?: number; liot?: number; centre?: number; dr?: number; rn?: number }
type Effects = Partial<Record<CaisseId, number>>

interface LeverBase {
  id: string
  family: LeverFamily
  decider: Decider
  title: string
  detail: string
  nature: 'charge' | 'ressource' | 'transfert'
  multiplier: number
  apuShare?: number
  estimate?: boolean
  sources: number[]
}
export interface ChoiceOption { id: string; label: string; effects: Effects; reaction: Reaction }
export interface ChoiceLever extends LeverBase { kind: 'choice'; options: ChoiceOption[]; defaultOption: string }
export interface SliderLever extends LeverBase { kind: 'slider'; min: number; max: number; step: number; defaultValue: number; unit: 'pct' | 'rate'; base: number; perUnit: Effects; reactionPerUnit: Reaction; format: (v: number) => string }
export type Lever = ChoiceLever | SliderLever

const signedPct = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)} %`
const mission = (id: string, title: string, base: number, detail: string, reactionPerUnit: Reaction, multiplier: number): SliderLever => ({
  id, family: 'depenses', decider: 'plf', kind: 'slider', title, detail, nature: 'charge', multiplier,
  min: -10, max: 10, step: 1, defaultValue: 0, unit: 'pct', base, perUnit: { etat: -base / 100 }, reactionPerUnit, format: signedPct, sources: [2, 3],
})

export const levers: Lever[] = [
  {
    id: 'surtaxe-is', family: 'recettes', decider: 'plf', kind: 'choice', nature: 'ressource', multiplier: 0.3, sources: [3, 4, 11],
    title: 'Surtaxe d’impôt sur les sociétés',
    detail: 'Contribution exceptionnelle des grandes entreprises créée en 2025. Le projet la prolonge à 70 % de son niveau, environ 5 Md€. Les députés avaient supprimé l’article le 27 octobre, par 79 voix contre 77.',
    defaultOption: 'plf',
    options: [
      { id: 'supprimer', label: 'La supprimer', effects: { etat: -5 }, reaction: { lfi: -6, eco: -5, soc: -8, liot: -2, centre: 4, dr: 6, rn: 1 } },
      { id: 'plf', label: 'La prolonger à 70 % (projet)', effects: {}, reaction: {} },
      { id: 'plein', label: 'Taux plein de 2025 (+2 Md€)', effects: { etat: 2 }, reaction: { lfi: 3, eco: 2, soc: 4, centre: -4, dr: -6 } },
    ],
  },
  {
    id: 'patrimoine', family: 'recettes', decider: 'plf', kind: 'choice', nature: 'ressource', multiplier: 0.1, estimate: true, sources: [4, 11],
    title: 'Très grandes fortunes',
    detail: 'Le projet prolonge la contribution différentielle sur les très hauts revenus (impôt minimal de 20 %, environ 0,6 Md€). La « taxe Zucman », 2 % par an sur les patrimoines de plus de 100 M€, a été rejetée le 16 octobre. Son rendement est très discuté ; le simulateur retient 5 Md€.',
    defaultOption: 'plf',
    options: [
      { id: 'supprimer', label: 'Supprimer l’impôt minimal', effects: { etat: -0.6 }, reaction: { lfi: -4, eco: -3, soc: -4, centre: 1, dr: 3 } },
      { id: 'plf', label: 'Impôt minimal de 20 % (projet)', effects: {}, reaction: {} },
      { id: 'zucman', label: 'Taxe Zucman (+5 Md€)', effects: { etat: 5 }, reaction: { lfi: 8, eco: 8, soc: 14, liot: 2, centre: -10, dr: -16, rn: -4 } },
    ],
  },
  {
    id: 'bareme', family: 'recettes', decider: 'plf', kind: 'choice', nature: 'ressource', multiplier: 0.5, sources: [11],
    title: 'Barème de l’impôt sur le revenu',
    detail: 'Le projet relève les tranches comme l’inflation (+2,1 %). Les geler rapporterait environ 4 Md€ : à revenu égal en euros constants, on paie plus.',
    defaultOption: 'plf',
    options: [
      { id: 'plf', label: 'Indexé sur l’inflation (projet)', effects: {}, reaction: {} },
      { id: 'gel', label: 'Gelé (+4 Md€)', effects: { etat: 4 }, reaction: { lfi: -4, eco: -3, soc: -6, liot: -4, centre: -1, dr: -8, rn: -10 } },
    ],
  },
  {
    id: 'tva', family: 'recettes', decider: 'plf', kind: 'choice', nature: 'ressource', multiplier: 0.5, estimate: true, sources: [2],
    title: 'Taux normal de TVA',
    detail: 'La TVA rapporte 107 Md€ à l’État en 2027. Un point de plus au taux normal rapporterait de l’ordre de 8 Md€. Le projet n’y touche pas.',
    defaultOption: 'plf',
    options: [
      { id: 'plf', label: '20 % (projet)', effects: {}, reaction: {} },
      { id: 'plus1', label: '21 % (+8 Md€)', effects: { etat: 8 }, reaction: { lfi: -10, eco: -6, soc: -10, liot: -6, centre: -3, dr: -6, rn: -14 } },
    ],
  },
  {
    id: 'niches', family: 'recettes', decider: 'plf', kind: 'choice', nature: 'ressource', multiplier: 0.4, estimate: true, sources: [4, 11],
    title: 'Niches fiscales',
    detail: 'Le projet en réduit quelques-unes, dont l’abattement de 10 % des retraités, plafonné à 3 000 € au lieu de 4 439 €. Un coup de rabot général de 5 % rapporterait de l’ordre de 4 Md€.',
    defaultOption: 'plf',
    options: [
      { id: 'plf', label: 'Mesures ciblées (projet)', effects: {}, reaction: {} },
      { id: 'rabot', label: 'Rabot de 5 % (+4 Md€)', effects: { etat: 4 }, reaction: { lfi: 2, eco: 2, soc: 3, liot: -2, centre: -2, dr: -6, rn: -4 } },
    ],
  },
  {
    id: 'collectivites', family: 'recettes', decider: 'plf', kind: 'choice', nature: 'ressource', multiplier: 1, apuShare: 0.7, sources: [2, 11],
    title: 'Effort demandé aux collectivités',
    detail: 'Le projet réduit de 5,6 Md€ ce que l’État verse aux communes, départements et régions (contribution au redressement, FCTVA). Le Sénat, qui les représente, veut le ramener autour de 2,5 Md€. Les collectivités coupent surtout dans l’investissement.',
    defaultOption: 'plf',
    options: [
      { id: 'aucun', label: 'Aucun effort', effects: { etat: -5.6 }, reaction: { lfi: 3, eco: 3, soc: 5, liot: 6, centre: -3, dr: 8, rn: 4 } },
      { id: 'senat', label: 'Version du Sénat (2,5 Md€)', effects: { etat: -3.1 }, reaction: { lfi: 1, eco: 1, soc: 3, liot: 4, centre: -1, dr: 6, rn: 2 } },
      { id: 'plf', label: '5,6 Md€ (projet)', effects: {}, reaction: {} },
    ],
  },
  mission('m-enseignement', 'Enseignement scolaire', 90.86, 'Professeurs, écoles, collèges et lycées : premier budget de l’État.', { lfi: 1, eco: 1, soc: 1.4, liot: 0.6, centre: 0.5, dr: 0.2, rn: 0.5 }, 0.8),
  mission('m-defense', 'Défense', 73.15, 'Le projet ajoute 6,7 Md€ pour suivre la loi de programmation militaire et la menace russe.', { lfi: -0.4, eco: -0.3, soc: 0.2, liot: 0.3, centre: 0.8, dr: 1, rn: 0.8 }, 0.6),
  mission('m-solidarite', 'Solidarité et insertion', 32.19, 'Prime d’activité, allocation aux adultes handicapés, protection de l’enfance.', { lfi: 1.4, eco: 1, soc: 1.4, liot: 0.6, centre: 0.2, dr: -0.4, rn: 0.3 }, 0.9),
  mission('m-recherche', 'Recherche et universités', 32.05, 'Universités, organismes de recherche, vie étudiante.', { lfi: 0.8, eco: 0.8, soc: 0.8, liot: 0.4, centre: 0.6, dr: 0.2, rn: 0.2 }, 0.7),
  mission('m-securites', 'Police et gendarmerie', 26.64, 'Mission « Sécurités » : police, gendarmerie, sécurité civile.', { lfi: -0.4, eco: -0.2, soc: 0.3, liot: 0.4, centre: 0.6, dr: 1, rn: 1 }, 0.8),
  mission('m-ecologie', 'Écologie et transports', 23.41, 'Rénovation énergétique, transports, prévention des risques.', { lfi: 0.8, eco: 1.6, soc: 0.8, liot: 0.3, centre: 0.3, dr: -0.4, rn: -0.5 }, 1),
  mission('m-logement', 'Logement et territoires', 22.51, 'Mission « Cohésion des territoires » : APL, hébergement d’urgence, politique de la ville.', { lfi: 1, eco: 1, soc: 1, liot: 0.6, centre: 0.3, dr: 0.2, rn: 0.3 }, 0.9),
  mission('m-travail', 'Travail et emploi', 18.85, 'Apprentissage, France Travail, contrats aidés. Déjà en baisse de 2 Md€ dans le projet.', { lfi: 0.6, eco: 0.4, soc: 0.6, liot: 0.3, centre: 0.3, dr: -0.3 }, 0.8),
  mission('m-justice', 'Justice', 13.43, 'Tribunaux, prisons, protection judiciaire de la jeunesse.', { lfi: 0.2, eco: 0.2, soc: 0.4, liot: 0.3, centre: 0.5, dr: 0.7, rn: 0.7 }, 0.8),
  mission('m-apd', 'Aide au développement', 3.17, 'Aide aux pays pauvres, déjà réduite de 0,4 Md€ dans le projet.', { lfi: 0.6, eco: 0.7, soc: 0.6, liot: 0.2, centre: 0.3, dr: -0.3, rn: -1.2 }, 0.2),
  {
    id: 'ondam', family: 'secu', decider: 'plfss', kind: 'slider', nature: 'charge', multiplier: 0.8, sources: [1, 11],
    title: 'Hausse des dépenses d’assurance maladie (Ondam)',
    detail: 'Le projet limite la hausse à 2,0 %, soit 278,7 Md€, contre 2,8 % en 2026. La commission des affaires sociales du Sénat juge 2,5 % plus réaliste. Chaque point représente environ 2,7 Md€.',
    min: 1.5, max: 3.5, step: 0.1, defaultValue: 2, unit: 'rate', base: 273.2, perUnit: { maladie: -2.73 },
    reactionPerUnit: { lfi: 4, eco: 3, soc: 5, liot: 3, centre: 1, dr: 1, rn: 4 },
    format: (v) => `+${v.toFixed(1).replace('.', ',')} %`,
  },
  {
    id: 'pensions', family: 'secu', decider: 'plfss', kind: 'choice', nature: 'charge', multiplier: 0.7, sources: [1, 11],
    title: 'Revalorisation des pensions en 2027',
    detail: 'Le projet revalorise les pensions jusqu’à 1 260 € par mois et gèle celles au-dessus : 4,1 Md€ d’économies, dont 3 Md€ pour la Sécu. Un gel complet rapporterait environ 1,4 Md€ de plus (estimation).',
    defaultOption: 'plf',
    options: [
      { id: 'pleine', label: 'Revaloriser toutes les pensions', effects: { vieillesse: -3, etat: -0.8, cnracl: -0.3 }, reaction: { lfi: 4, eco: 4, soc: 8, liot: 6, centre: -3, dr: 5, rn: 12 } },
      { id: 'plf', label: 'Gel au-dessus de 1 260 € (projet)', effects: {}, reaction: {} },
      { id: 'gel', label: 'Gel de toutes les pensions', effects: { vieillesse: 1, etat: 0.3, cnracl: 0.1 }, reaction: { lfi: -6, eco: -5, soc: -12, liot: -8, centre: 1, dr: -8, rn: -14 } },
    ],
  },
  {
    id: 'age', family: 'secu', decider: 'plfss', kind: 'choice', nature: 'charge', multiplier: 0.3, estimate: true, sources: [12],
    title: 'Suspension de la réforme des retraites',
    detail: 'Votée fin 2025 à la demande des socialistes, elle gèle l’âge légal à 62 ans et 9 mois jusqu’au 1er janvier 2028. Le gouvernement chiffrait son coût à 1,8 Md€ en 2027 ; d’autres estimations vont jusqu’à 3 Md€ toutes caisses confondues.',
    defaultOption: 'plf',
    options: [
      { id: 'plf', label: 'Maintenir la suspension (projet)', effects: {}, reaction: {} },
      { id: 'reprendre', label: 'Reprendre le recul de l’âge (+1,8 Md€)', effects: { vieillesse: 1.4, cnracl: 0.2, etat: 0.2 }, reaction: { lfi: -8, eco: -8, soc: -16, liot: -6, centre: 4, dr: 4, rn: -10 } },
    ],
  },
  {
    id: 'allegements', family: 'secu', decider: 'plfss', kind: 'choice', nature: 'ressource', multiplier: 0.5, sources: [1],
    title: 'Allègements de cotisations patronales',
    detail: 'Les employeurs paient moins de cotisations sur les bas salaires. Le projet élargit l’assiette de ces allègements et récupère ainsi 3,7 Md€ ; l’été 2026, un décret avait déjà gelé le Smic de référence (4,2 Md€).',
    defaultOption: 'plf',
    options: [
      { id: 'aucun', label: 'Ne rien changer', effects: { maladie: -1.85, vieillesse: -1.1, famille: -0.75 }, reaction: { lfi: -3, eco: -2, soc: -3, centre: 3, dr: 5, rn: 3 } },
      { id: 'plf', label: 'Assiette élargie (projet)', effects: {}, reaction: {} },
      { id: 'plus', label: '5 Md€ d’allègements en moins', effects: { maladie: 2.5, vieillesse: 1.5, famille: 1 }, reaction: { lfi: 4, eco: 3, soc: 5, liot: -1, centre: -6, dr: -10, rn: -5 } },
    ],
  },
  {
    id: 'complementaires', family: 'secu', decider: 'plfss', kind: 'choice', nature: 'ressource', multiplier: 0.4, sources: [1],
    title: 'Taxe sur les complémentaires santé',
    detail: 'Le projet reconduit une contribution exceptionnelle des mutuelles et assureurs santé (1,1 Md€). La commission du Sénat veut la supprimer : elle finit souvent dans les cotisations des assurés.',
    defaultOption: 'plf',
    options: [
      { id: 'plf', label: 'La reconduire (projet)', effects: {}, reaction: {} },
      { id: 'supprimer', label: 'La supprimer', effects: { maladie: -1.1 }, reaction: { soc: 1, centre: 1, dr: 3, rn: 2 } },
    ],
  },
  {
    id: 'famille', family: 'secu', decider: 'plfss', kind: 'choice', nature: 'charge', multiplier: 0.9, sources: [1],
    title: 'Prestations familiales',
    detail: 'Le projet ne revalorise pas les prestations, réduit l’allocation de rentrée scolaire et freine l’action sociale des CAF : 1,6 Md€ pris sur la seule branche excédentaire.',
    defaultOption: 'plf',
    options: [
      { id: 'plf', label: 'Gel et allocation de rentrée réduite (projet)', effects: {}, reaction: {} },
      { id: 'revaloriser', label: 'Revaloriser normalement', effects: { famille: -1.6 }, reaction: { lfi: 4, eco: 3, soc: 6, liot: 4, centre: -1, dr: 5, rn: 6 } },
    ],
  },
  {
    id: 'unedic', family: 'transferts', decider: 'plf', kind: 'choice', nature: 'ressource', multiplier: 0, sources: [5],
    title: 'Prélèvement sur l’Unédic',
    detail: 'L’État prend l’excédent de l’assurance chômage pour financer France Travail : 4,1 Md€ en 2026, 2 Md€ prévus en 2027. Sans lui, l’Unédic serait excédentaire de 1,4 Md€ et réduirait sa dette.',
    defaultOption: 'plf',
    options: [
      { id: 'non', label: 'Ne rien prélever', effects: { unedic: 2, etat: -2 }, reaction: { lfi: 2, eco: 1, soc: 3, liot: 2, centre: -2, rn: 2 } },
      { id: 'plf', label: 'Prélever 2 Md€ (projet)', effects: {}, reaction: {} },
      { id: 'plus', label: 'Prélever 4 Md€, comme en 2026', effects: { unedic: -2, etat: 2 }, reaction: { lfi: -3, eco: -2, soc: -3, liot: -2, centre: 1, rn: -2 } },
    ],
  },
  {
    id: 'famille-transfert', family: 'transferts', decider: 'plfss', kind: 'choice', nature: 'transfert', multiplier: 0, sources: [1],
    title: 'Excédent de la branche famille',
    detail: 'La loi de financement répartit la CSG et les impôts affectés entre les branches. On peut faire passer une part de l’excédent de la famille vers les retraites, comme on l’a déjà fait vers la maladie.',
    defaultOption: 'non',
    options: [
      { id: 'non', label: 'Le laisser à la famille (projet)', effects: {}, reaction: {} },
      { id: 'oui', label: 'Transférer 1,5 Md€ aux retraites', effects: { famille: -1.5, vieillesse: 1.5 }, reaction: { lfi: -2, eco: -2, soc: -3, liot: -1, centre: 1, dr: -3, rn: -3 } },
    ],
  },
  {
    id: 'cnracl', family: 'transferts', decider: 'decret', kind: 'choice', nature: 'transfert', multiplier: 0, apuShare: 0, sources: [8, 9],
    title: 'Cotisation des employeurs publics à la CNRACL',
    detail: 'Un décret de 2025 relève de 3 points par an ce que paient communes et hôpitaux pour la retraite de leurs agents. Un report en 2027 soulagerait les employeurs de 1,8 Md€ mais creuserait d’autant la caisse.',
    defaultOption: 'plf',
    options: [
      { id: 'plf', label: '+3 points en 2027 (décret)', effects: {}, reaction: {} },
      { id: 'blanche', label: 'Année blanche pour les employeurs', effects: { cnracl: -1.8 }, reaction: { lfi: 2, eco: 2, soc: 3, liot: 5, centre: -2, dr: 6, rn: 3 } },
    ],
  },
  {
    id: 'cades', family: 'hors', decider: 'organique', kind: 'choice', nature: 'transfert', multiplier: 0, sources: [7],
    title: 'Ralentir le remboursement de la Cades',
    detail: 'Rendre aux retraites une part de la CSG qui rembourse la dette sociale. Cela repousse sa fin au-delà de 2033, ce qu’interdit la loi organique de 2020 : il faudrait d’abord la modifier.',
    defaultOption: 'non',
    options: [
      { id: 'non', label: 'Fin de la dette sociale en 2033', effects: {}, reaction: {} },
      { id: 'oui', label: 'Réaffecter 3 Md€ aux retraites', effects: { cades: -3, vieillesse: 3 }, reaction: { lfi: 1, soc: 1, centre: -2, dr: -2 } },
    ],
  },
  {
    id: 'agirc', family: 'hors', decider: 'paritaire', kind: 'choice', nature: 'transfert', multiplier: 0, sources: [6],
    title: 'Mettre l’Agirc-Arrco à contribution',
    detail: 'Faire payer par le régime complémentaire une partie des petites pensions. Le régime appartient aux syndicats et au patronat, qui ont refusé en 2023 : la loi de finances ne peut pas l’imposer simplement.',
    defaultOption: 'non',
    options: [
      { id: 'non', label: 'Ne pas y toucher', effects: {}, reaction: {} },
      { id: 'oui', label: 'Lui faire financer 1 Md€', effects: { agirc: -1, vieillesse: 1 }, reaction: { lfi: -3, eco: -1, soc: -2, centre: 1, rn: -2 } },
    ],
  },
]
export const leverById = new Map(levers.map((l) => [l.id, l]))

export const familyLabel: Record<LeverFamily, { label: string; hint: string }> = {
  recettes: { label: 'Impôts', hint: 'Loi de finances : recettes de l’État' },
  depenses: { label: 'Dépenses', hint: 'Loi de finances : crédits des missions' },
  secu: { label: 'Sécu', hint: 'Loi de financement de la Sécurité sociale' },
  transferts: { label: 'Transferts', hint: 'Déplacer de l’argent d’une caisse à l’autre' },
  hors: { label: 'Hors budget', hint: 'Ce qu’aucune loi de finances ne peut décider seule' },
}

// Lines of the budget nobody can vote down.
export const lockedLines = [
  { label: 'Intérêts de la dette de l’État', value: '72,4 Md€', why: 'Crédits « évaluatifs » : on paie ce que l’on doit, quel que soit le montant voté.' },
  { label: 'Contribution à l’Union européenne', value: '30,9 Md€', why: 'Fixée par les traités et le budget pluriannuel européen.' },
  { label: 'Remboursements et dégrèvements d’impôts', value: '144,5 Md€', why: 'Trop-perçus et crédits d’impôt dus aux contribuables.' },
  { label: 'Agirc-Arrco et Unédic', value: '≈ 150 Md€ de dépenses', why: 'Gérés par les syndicats et le patronat ; l’État ne peut que prélever ou négocier.' },
]

export interface Group { id: string; name: string; short: string; seats: number; cluster: Cluster | 'ni'; base: number; color: string }
export const groups: Group[] = [
  { id: 'gdr', name: 'Gauche démocrate et républicaine', short: 'GDR', seats: 17, cluster: 'lfi', base: -60, color: '#8f1022' },
  { id: 'lfi', name: 'La France insoumise', short: 'LFI', seats: 70, cluster: 'lfi', base: -80, color: '#cc2443' },
  { id: 'ecos', name: 'Écologiste et social', short: 'Écolos', seats: 39, cluster: 'eco', base: -40, color: '#3d9a4a' },
  { id: 'soc', name: 'Socialistes', short: 'PS', seats: 67, cluster: 'soc', base: 6, color: '#e2659a' },
  { id: 'liot', name: 'Libertés, indépendants, outre-mer et territoires', short: 'LIOT', seats: 24, cluster: 'liot', base: 8, color: '#b39b2d' },
  { id: 'epr', name: 'Ensemble pour la République', short: 'EPR', seats: 90, cluster: 'centre', base: 60, color: '#f2b705' },
  { id: 'dem', name: 'Les Démocrates', short: 'MoDem', seats: 37, cluster: 'centre', base: 55, color: '#f07f1d' },
  { id: 'hor', name: 'Horizons et indépendants', short: 'Horizons', seats: 35, cluster: 'centre', base: 45, color: '#4ba3d6' },
  { id: 'dr', name: 'Droite républicaine', short: 'LR', seats: 46, cluster: 'dr', base: 25, color: '#2457b8' },
  { id: 'udr', name: 'Union des droites pour la République', short: 'UDR', seats: 17, cluster: 'rn', base: -25, color: '#3c2f7a' },
  { id: 'rn', name: 'Rassemblement national', short: 'RN', seats: 121, cluster: 'rn', base: -20, color: '#0f1d4a' },
  { id: 'ni', name: 'Non-inscrits', short: 'NI', seats: 11, cluster: 'ni', base: 0, color: '#8f98a3' },
]
export const VACANT = 3
export const SEATS = 577
// Absolute majority of the members actually seated (574): a motion de censure needs 288 votes.
export const CENSURE_THRESHOLD = Math.floor((SEATS - VACANT) / 2) + 1
const NI_CENSURE = 5

export const GDP_2027 = 3130
export const DEFICIT_2027 = 5.0
export const DEBT_2027 = 121.7
export const SEMI_ELASTICITY = 0.5

export type Choices = Record<string, string | number>
export const defaultChoices = (): Choices => Object.fromEntries(levers.map((l) => [l.id, l.kind === 'choice' ? l.defaultOption : l.defaultValue]))

export interface Settings { role: Role; outside: boolean }

export function leverAllowed(lever: Lever, settings: Settings): { ok: boolean; why?: string } {
  if (lever.family === 'hors' && !settings.outside) return { ok: false, why: 'Hors du périmètre des lois budgétaires' }
  if (settings.role === 'depute' && lever.decider === 'decret') return { ok: false, why: 'Relève d’un décret du gouvernement' }
  if (settings.role === 'depute' && lever.decider === 'paritaire') return { ok: false, why: 'Relève des syndicats et du patronat' }
  return { ok: true }
}

const sumEffects = (effects: Effects) => Object.values(effects).reduce((a, b) => a + (b ?? 0), 0)

// Options a deputy may table under article 40 of the Constitution.
export function optionAllowed(lever: ChoiceLever, option: ChoiceOption, settings: Settings): { ok: boolean; gage?: number; why?: string } {
  const allowed = leverAllowed(lever, settings)
  if (!allowed.ok) return option.id === lever.defaultOption ? { ok: true } : { ok: false, why: allowed.why }
  if (settings.role !== 'depute') return { ok: true }
  const net = sumEffects(option.effects)
  if (lever.nature === 'charge' && net < -1e-9) return { ok: false, why: 'Article 40 : un député ne peut pas créer ou aggraver une charge publique' }
  if (lever.nature === 'ressource' && net < -1e-9) return { ok: true, gage: -net }
  return { ok: true }
}

export function sliderBounds(lever: SliderLever, settings: Settings): { min: number; max: number } {
  if (settings.role === 'depute') return { min: lever.min, max: lever.defaultValue }
  return { min: lever.min, max: lever.max }
}

export interface LeverOutcome { id: string; effects: Effects; reaction: Reaction; impulse: number; multiplier: number; gage: number; changed: boolean }

export function outcomeOf(lever: Lever, value: string | number, settings: Settings): LeverOutcome {
  const empty = { id: lever.id, effects: {}, reaction: {}, impulse: 0, multiplier: lever.multiplier, gage: 0, changed: false }
  if (!leverAllowed(lever, settings).ok) return empty
  if (lever.kind === 'choice') {
    const option = lever.options.find((o) => o.id === value) ?? lever.options.find((o) => o.id === lever.defaultOption)
    if (!option || option.id === lever.defaultOption) return empty
    const check = optionAllowed(lever, option, settings)
    if (!check.ok) return empty
    const gage = check.gage ?? 0
    const effects: Effects = { ...option.effects }
    if (gage) effects.etat = (effects.etat ?? 0) + gage
    return { id: lever.id, effects, reaction: option.reaction, impulse: sumEffects(effects) * (lever.apuShare ?? 1), multiplier: lever.multiplier, gage, changed: true }
  }
  const bounds = sliderBounds(lever, settings)
  const v = Math.min(bounds.max, Math.max(bounds.min, Number(value)))
  const delta = v - lever.defaultValue
  if (Math.abs(delta) < 1e-9) return empty
  const effects: Effects = {}
  for (const [k, per] of Object.entries(lever.perUnit)) effects[k as CaisseId] = (per ?? 0) * delta
  const reaction: Reaction = {}
  for (const [k, per] of Object.entries(lever.reactionPerUnit)) reaction[k as Cluster] = (per ?? 0) * delta
  return { id: lever.id, effects, reaction, impulse: sumEffects(effects) * (lever.apuShare ?? 1), multiplier: lever.multiplier, gage: 0, changed: true }
}

export interface GroupVote extends Group { score: number; censure: number }
export interface BudgetResult {
  soldes: Record<CaisseId, number>
  delta: Record<CaisseId, number>
  direct: number
  feedback: number
  gdpEffect: number
  deficitMd: number
  deficitPct: number
  debtPct: number
  secuBalance: number
  acossNeed: number
  gage: number
  changed: number
  votes: GroupVote[]
  censureVotes: number
  censured: boolean
}

export function computeBudget(choices: Choices, settings: Settings): BudgetResult {
  const delta = Object.fromEntries(caisses.map((c) => [c.id, 0])) as Record<CaisseId, number>
  const clusterScore: Record<Cluster, number> = { lfi: 0, eco: 0, soc: 0, liot: 0, centre: 0, dr: 0, rn: 0 }
  let direct = 0
  let gdpEffect = 0
  let gage = 0
  let changed = 0
  for (const lever of levers) {
    const out = outcomeOf(lever, choices[lever.id] ?? (lever.kind === 'choice' ? lever.defaultOption : lever.defaultValue), settings)
    if (!out.changed) continue
    changed += 1
    gage += out.gage
    for (const [k, v] of Object.entries(out.effects)) delta[k as CaisseId] += v ?? 0
    for (const [k, v] of Object.entries(out.reaction)) clusterScore[k as Cluster] += v ?? 0
    direct += out.impulse
    gdpEffect -= out.multiplier * out.impulse
  }
  const feedback = SEMI_ELASTICITY * gdpEffect
  const balance = -DEFICIT_2027 / 100 * GDP_2027 + direct + feedback
  const gdp = GDP_2027 + gdpEffect
  const debt = (DEBT_2027 / 100) * GDP_2027 - (balance + (DEFICIT_2027 / 100) * GDP_2027)
  const soldes = Object.fromEntries(caisses.map((c) => [c.id, c.base + delta[c.id]])) as Record<CaisseId, number>
  const secuBalance = soldes.maladie + soldes.vieillesse + soldes.atmp + soldes.autonomie + soldes.famille
  const acossNeed = Math.max(0, -(secuBalance + soldes.cnracl))
  const votes: GroupVote[] = groups.map((g) => {
    if (g.cluster === 'ni') return { ...g, score: 0, censure: NI_CENSURE }
    const score = g.base + clusterScore[g.cluster]
    return { ...g, score, censure: score < 0 ? g.seats : 0 }
  })
  const censureVotes = votes.reduce((s, g) => s + g.censure, 0)
  return {
    soldes, delta, direct, feedback, gdpEffect, gage, changed, votes, censureVotes,
    deficitMd: -balance,
    deficitPct: (-balance / gdp) * 100,
    debtPct: (debt / gdp) * 100,
    secuBalance, acossNeed,
    censured: censureVotes >= CENSURE_THRESHOLD,
  }
}

export type CaisseStatus = 'sec' | 'tendu' | 'equilibre' | 'excedent' | 'reserves'
export function statusOf(caisse: Caisse, solde: number): CaisseStatus {
  if (caisse.stockKind === 'reserves' && caisse.id === 'agirc') return solde >= 0 ? 'reserves' : 'tendu'
  if (caisse.stockKind === 'amortit') return solde > 0 ? 'excedent' : 'tendu'
  if (solde <= -1) return 'sec'
  if (solde < -0.05) return 'tendu'
  if (solde <= 0.3) return 'equilibre'
  return 'excedent'
}
export const statusLabel: Record<CaisseStatus, string> = { sec: 'À sec', tendu: 'Sous tension', equilibre: 'À l’équilibre', excedent: 'Excédent', reserves: 'Grosses réserves' }

export const budgetSources = [
  { id: 1, label: 'Rapport sur le projet de loi de financement de la Sécurité sociale pour 2027, exposé général', publisher: 'Sénat, commission des affaires sociales, 4 novembre 2026', url: 'https://www.senat.fr/rap/l26-144-1/l26-144-1_mono.html' },
  { id: 2, label: 'Budget de l’État 2027 : dépenses par ministère, déficit, vote au Parlement', publisher: 'DépensesPubliques.fr, 19 novembre 2026', url: 'https://depensespubliques.fr/budget-etat' },
  { id: 3, label: 'Le projet de budget 2027 : missions, recettes, déficit et avis du Haut Conseil', publisher: 'Chiffres publics', url: 'https://chiffrespublics.fr/budget-2027/' },
  { id: 4, label: 'Budget 2027 : PLF en examen, déficit, dette, mesures et calendrier', publisher: 'FranceBudget', url: 'https://francebudget.fr/budget-2027' },
  { id: 5, label: 'Un prélèvement de 2 Md€ maintiendrait l’Assurance chômage dans le rouge en 2027', publisher: 'Unédic, 21 octobre 2026', url: 'https://www.unedic.org/actualites/previsions-financieres-de-lassurance-chomage-lunedic-confirme-quun-prelevement-de-2-mdeur-maintiendrait-lassurance-chomage-dans-le-rouge-en-2027' },
  { id: 6, label: 'Le régime Agirc-Arrco à l’équilibre (résultats 2025)', publisher: 'Agirc-Arrco, 31 mars 2026', url: 'https://www.agirc-arrco.fr/storage/20260331_CP_Resultats-Agirc-Arrco-2025.pdf' },
  { id: 7, label: 'Une augmentation inquiétante de la dette sociale (Acoss, Cades)', publisher: 'Sénat, commission des finances, avis n° 747, juin 2026', url: 'https://www.senat.fr/rap/a25-747/a25-7471.html' },
  { id: 8, label: 'CNRACL : le régime dans une impasse financière selon un rapport', publisher: 'Maire-info, 13 mai 2026', url: 'https://www.maire-info.com/fonction-publique-territoriale/cnracl-le-regime-dans-une-impasse-financiere-selon-un-rapport-article-30786' },
  { id: 9, label: 'Amendement sur le calendrier des cotisations CNRACL', publisher: 'Assemblée nationale', url: 'https://www.assemblee-nationale.fr/dyn/17/amendements/1907/AN/1133.pdf' },
  { id: 10, label: 'XVIIe législature : composition des groupes et motions de censure', publisher: 'Wikipédia', url: 'https://fr.wikipedia.org/wiki/XVIIe_l%C3%A9gislature_de_la_Cinqui%C3%A8me_R%C3%A9publique_fran%C3%A7aise' },
  { id: 11, label: 'PLF et PLFSS 2027 : que vaut la proposition du gouvernement Lecornu ?', publisher: 'Le Cahier d’un unique, 4 octobre 2026', url: 'https://lecahierdauniquien.substack.com/p/plf-et-plfss-2027-que-vaut-la-proposition' },
  { id: 12, label: 'Suspension de la réforme des retraites de 2023', publisher: 'La Finance pour tous', url: 'https://www.lafinancepourtous.com/2025/10/16/retraites-suspension-de-la-reforme-des-retraites-de-2023/' },
]

export const calendar = [
  { date: '1er oct.', text: 'Le gouvernement dépose le projet de loi de finances et celui de la Sécurité sociale.', done: true },
  { date: '23 oct.', text: 'L’Assemblée rejette le budget de la Sécu en première lecture.', done: true },
  { date: '4 nov.', text: 'L’Assemblée rejette la partie recettes du budget de l’État : les dépenses ne sont même pas examinées et le texte du gouvernement part au Sénat.', done: true },
  { date: '20 nov. – 9 déc.', text: 'Examen au Sénat (calendrier prévu).', done: false },
  { date: 'Décembre', text: 'Commission mixte paritaire, puis dernier mot à l’Assemblée, avec un 49.3 possible et donc une motion de censure.', done: false },
  { date: 'À défaut', text: 'Loi spéciale pour continuer à lever l’impôt, comme en décembre 2024 et en décembre 2025.', done: false },
]
