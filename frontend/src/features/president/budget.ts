// Budget game: starts from the 2027 budget adopted on 18 December 2026 and asks a dozen plain
// questions. Every option has one figure, its effect on the public deficit in billions of euros,
// so that the total is always the adopted deficit plus the sum of the choices.

export type Side = 'depenses' | 'recettes'
export type BlocId = 'lfi' | 'eco' | 'ps' | 'liot' | 'centre' | 'lr' | 'rn'
export type Reaction = Partial<Record<BlocId, number>>

export const DEFICIT_2027 = 158
export const GDP_2027 = 3160
export const SPENDING_2027 = 1782
export const DEFICIT_PCT_2027 = (DEFICIT_2027 / GDP_2027) * 100
export const EU_LIMIT_PCT = 3
export const EU_LIMIT = (EU_LIMIT_PCT / 100) * GDP_2027
export const CENSURE_THRESHOLD = 288

export interface BudgetOption {
  id: string
  label: string
  /** Md€ added to the deficit: negative when the option saves money or brings some in. */
  deficit: number
  reaction?: Reaction
}
export interface BudgetQuestion {
  id: string
  side: Side
  title: string
  short: string
  detail: string
  estimate?: boolean
  /** The first option is the one of the adopted budget. */
  options: BudgetOption[]
  sources: number[]
}

export const questions: BudgetQuestion[] = [
  {
    id: 'pensions', side: 'depenses', title: 'Augmenter les retraites ?', short: 'Pensions de retraite', sources: [1, 2],
    detail: 'Les pensions de base suivent la hausse des prix au 1er janvier. Le gouvernement voulait d’abord geler celles au-dessus de 1 260 € par mois.',
    options: [
      { id: 'adopte', label: 'Oui, toutes : +1,8 %', deficit: 0 },
      { id: 'partiel', label: 'Seulement jusqu’à 1 260 €', deficit: -4.3, reaction: { lfi: -4, eco: -4, ps: -8, liot: -6, centre: 3, lr: -5, rn: -12 } },
      { id: 'gel', label: 'Non, aucune', deficit: -5.7, reaction: { lfi: -10, eco: -9, ps: -20, liot: -14, centre: 4, lr: -13, rn: -26 } },
    ],
  },
  {
    id: 'age', side: 'depenses', title: 'Reculer l’âge de la retraite ?', short: 'Âge de la retraite', sources: [3], estimate: true,
    detail: 'La réforme de 2023 est suspendue jusqu’au 1er janvier 2028 : l’âge légal est bloqué à 62 ans et 9 mois.',
    options: [
      { id: 'adopte', label: 'Non, garder la suspension', deficit: 0 },
      { id: 'reprendre', label: 'Oui, reprendre dès 2027', deficit: -1.8, reaction: { lfi: -8, eco: -8, ps: -16, liot: -6, centre: 4, lr: 4, rn: -10 } },
    ],
  },
  {
    id: 'sante', side: 'depenses', title: 'Combien pour la santé ?', short: 'Santé', sources: [4, 5], estimate: true,
    detail: 'Hôpital, médecins, médicaments : 279 Md€ en 2027. Avec le vieillissement, freiner la hausse oblige à faire des économies.',
    options: [
      { id: 'adopte', label: 'Hausse de 2,2 %', deficit: 0 },
      { id: 'moins', label: 'Freiner à 1,5 %', deficit: -1.9, reaction: { lfi: -3, eco: -2, ps: -4, liot: -2, centre: -1, lr: -1, rn: -3 } },
      { id: 'plus', label: 'Monter à 3 %', deficit: 2.2, reaction: { lfi: 3, eco: 2, ps: 4, liot: 2, centre: 1, lr: 1, rn: 3 } },
    ],
  },
  {
    id: 'ecole', side: 'depenses', title: 'Combien pour l’école ?', short: 'École', sources: [6], estimate: true,
    detail: 'Écoles, collèges et lycées : environ 91 Md€, surtout des salaires d’enseignants. Une variation de 2 % représente 1,8 Md€.',
    options: [
      { id: 'adopte', label: 'Comme prévu', deficit: 0 },
      { id: 'moins', label: '2 % de moins', deficit: -1.8, reaction: { lfi: -2, eco: -2, ps: -3, liot: -1, centre: -1, rn: -1 } },
      { id: 'plus', label: '2 % de plus', deficit: 1.8, reaction: { lfi: 2, eco: 2, ps: 3, liot: 1, centre: 1, rn: 1 } },
    ],
  },
  {
    id: 'defense', side: 'depenses', title: 'Augmenter le budget des armées ?', short: 'Armées', sources: [6],
    detail: 'Le projet ajoute 6,7 Md€ en 2027, pour atteindre environ 73 Md€, face à la menace russe.',
    options: [
      { id: 'adopte', label: 'Oui, comme prévu', deficit: 0 },
      { id: 'moins', label: 'Non, annuler la hausse', deficit: -6.7, reaction: { lfi: 4, eco: 3, ps: -2, liot: -3, centre: -7, lr: -9, rn: -7 } },
      { id: 'plus', label: '3 Md€ de plus', deficit: 3, reaction: { lfi: -2, eco: -1, ps: 1, liot: 1, centre: 3, lr: 4, rn: 3 } },
    ],
  },
  {
    id: 'securite', side: 'depenses', title: 'Combien pour la police et la justice ?', short: 'Police et justice', sources: [6], estimate: true,
    detail: 'Police, gendarmerie, tribunaux et prisons : environ 40 Md€. Une variation de 5 % représente 2 Md€.',
    options: [
      { id: 'adopte', label: 'Comme prévu', deficit: 0 },
      { id: 'moins', label: '5 % de moins', deficit: -2, reaction: { lfi: 1, eco: 1, ps: -2, liot: -2, centre: -3, lr: -5, rn: -5 } },
      { id: 'plus', label: '5 % de plus', deficit: 2, reaction: { lfi: -1, eco: -1, ps: 2, liot: 2, centre: 3, lr: 5, rn: 5 } },
    ],
  },
  {
    id: 'ecologie', side: 'depenses', title: 'Combien pour l’écologie et les transports ?', short: 'Écologie et transports', sources: [6], estimate: true,
    detail: 'Rénovation des logements, trains, prévention des risques : environ 23 Md€. Une variation de 10 % représente 2,3 Md€.',
    options: [
      { id: 'adopte', label: 'Comme prévu', deficit: 0 },
      { id: 'moins', label: '10 % de moins', deficit: -2.3, reaction: { lfi: -8, eco: -16, ps: -8, liot: -3, centre: -3, lr: 4, rn: 5 } },
      { id: 'plus', label: '10 % de plus', deficit: 2.3, reaction: { lfi: 8, eco: 16, ps: 8, liot: 3, centre: 3, lr: -4, rn: -5 } },
    ],
  },
  {
    id: 'revenu', side: 'recettes', title: 'Augmenter l’impôt sur le revenu ?', short: 'Impôt sur le revenu', sources: [7, 8], estimate: true,
    detail: 'Chaque année, les tranches montent avec les prix. Si on les bloque, un salaire qui suit l’inflation paie plus d’impôt.',
    options: [
      { id: 'adopte', label: 'Non, relever les tranches de 2,2 %', deficit: 0 },
      { id: 'gel', label: 'Oui, bloquer les tranches', deficit: -4, reaction: { lfi: -4, eco: -3, ps: -6, liot: -4, centre: -1, lr: -8, rn: -10 } },
    ],
  },
  {
    id: 'retraites-impot', side: 'recettes', title: 'Réduire l’avantage fiscal des retraités ?', short: 'Avantage fiscal des retraités', sources: [1, 7],
    detail: 'Les retraités déduisent 10 % de leurs pensions avant impôt. Le budget adopté limite cette déduction à 1 000 € par foyer.',
    options: [
      { id: 'adopte', label: 'Oui, plafond de 1 000 €', deficit: 0 },
      { id: 'projet', label: 'Moins fort : plafond de 3 000 €', deficit: 4, reaction: { lfi: 3, eco: 3, ps: 4, liot: 4, centre: 2, lr: 6, rn: 6 } },
    ],
  },
  {
    id: 'tva', side: 'recettes', title: 'Changer la TVA ?', short: 'TVA', sources: [6], estimate: true,
    detail: 'Elle est payée par tout le monde, à chaque achat. Un point de taux normal représente environ 8 Md€.',
    options: [
      { id: 'adopte', label: 'Non, rester à 20 %', deficit: 0 },
      { id: 'plus', label: 'Monter à 21 %', deficit: -8, reaction: { lfi: -10, eco: -6, ps: -10, liot: -6, centre: -3, lr: -6, rn: -14 } },
      { id: 'moins', label: 'Baisser à 19 %', deficit: 8, reaction: { lfi: 8, eco: 4, ps: 6, liot: 4, centre: -4, lr: 2, rn: 10 } },
    ],
  },
  {
    id: 'entreprises', side: 'recettes', title: 'Taxer plus les très grandes entreprises ?', short: 'Surtaxe des grandes entreprises', sources: [9],
    detail: 'Au-dessus de 1,5 Md€ de chiffre d’affaires, elles paient une surtaxe sur leurs bénéfices. Elle doit rapporter 5,7 Md€ en 2027.',
    options: [
      { id: 'adopte', label: 'Garder la surtaxe', deficit: 0 },
      { id: 'supprimer', label: 'La supprimer', deficit: 5.7, reaction: { lfi: -6, eco: -5, ps: -8, liot: -2, centre: 4, lr: 6, rn: 1 } },
      { id: 'plein', label: 'Revenir aux taux de 2026', deficit: -0.9, reaction: { lfi: 2, eco: 1, ps: 2, centre: -2, lr: -3 } },
    ],
  },
  {
    id: 'fortunes', side: 'recettes', title: 'Taxer plus les très grandes fortunes ?', short: 'Taxe sur les grandes fortunes', sources: [8, 10], estimate: true,
    detail: 'La « taxe Zucman » prendrait 2 % par an aux patrimoines de plus de 100 M€. Ce qu’elle rapporterait est très discuté : nous retenons 5 Md€.',
    options: [
      { id: 'adopte', label: 'Non', deficit: 0 },
      { id: 'zucman', label: 'Oui, 2 % par an', deficit: -5, reaction: { lfi: 8, eco: 8, ps: 14, liot: 2, centre: -10, lr: -16, rn: -4 } },
    ],
  },
]

export const sides: { id: Side; title: string; lede: string }[] = [
  { id: 'depenses', title: 'Ce que l’on dépense', lede: 'Dépenser moins réduit le trou. Dépenser plus le creuse.' },
  { id: 'recettes', title: 'Ce que l’on prélève', lede: 'Plus d’impôts réduisent le trou. Moins d’impôts le creusent.' },
]

export interface Bloc {
  id: BlocId
  name: string
  seats: number
  /** Opinion of the adopted budget: below zero, the group votes to bring the government down. */
  base: number
  /** Votes cast when the group splits, and how close to zero it has to be. */
  split?: { votes: number; within: number }
  color: string
}
export const blocs: Bloc[] = [
  { id: 'lfi', name: 'LFI et communistes', seats: 87, base: -70, color: '#cc2443' },
  { id: 'eco', name: 'Écologistes', seats: 39, base: -30, color: '#3d9a4a' },
  { id: 'ps', name: 'Socialistes', seats: 67, base: 0, split: { votes: 35, within: 6 }, color: '#e2659a' },
  { id: 'liot', name: 'LIOT', seats: 24, base: 8, color: '#b39b2d' },
  { id: 'centre', name: 'Centre (Renaissance, MoDem, Horizons)', seats: 162, base: 50, color: '#e8a800' },
  { id: 'lr', name: 'Les Républicains', seats: 46, base: 20, color: '#2457b8' },
  { id: 'rn', name: 'RN et alliés', seats: 137, base: 8, color: '#0f1d4a' },
]

export type Choices = Record<string, string>
export const adoptedChoices = (): Choices => Object.fromEntries(questions.map((q) => [q.id, q.options[0].id]))

export function readChoices(value: unknown): Choices {
  const stored = value && typeof value === 'object' ? value as Record<string, unknown> : {}
  return Object.fromEntries(questions.map((q) => [q.id, (q.options.find((o) => o.id === stored[q.id]) ?? q.options[0]).id]))
}

export interface Change { question: BudgetQuestion; option: BudgetOption }
export type Stance = 'censure' | 'partage' | 'non'
export interface BlocVote extends Bloc { stance: Stance; votes: number; because?: string }
export interface BudgetResult {
  changes: Change[]
  deficit: number
  deficitPct: number
  /** Euros borrowed for every 100 € of public spending. */
  borrowedPer100: number
  votes: BlocVote[]
  censureVotes: number
  censured: boolean
}

function voteOf(bloc: Bloc, changes: Change[]): BlocVote {
  const reactions = changes.map((c) => ({ label: c.question.short, value: c.option.reaction?.[bloc.id] ?? 0 }))
  const score = bloc.base + reactions.reduce((sum, r) => sum + r.value, 0)
  const stance: Stance = bloc.split && Math.abs(score) <= bloc.split.within ? 'partage' : score < 0 ? 'censure' : 'non'
  const votes = stance === 'censure' ? bloc.seats : stance === 'partage' ? bloc.split!.votes : 0
  const before: Stance = bloc.split ? 'partage' : bloc.base < 0 ? 'censure' : 'non'
  const worsened = stance === 'censure' && before !== 'censure'
  const improved = stance === 'non' && before !== 'non'
  const decisive = worsened || improved
    ? [...reactions].sort((a, b) => (worsened ? a.value - b.value : b.value - a.value))[0]
    : undefined
  return { ...bloc, stance, votes, because: decisive?.label }
}

export function computeBudget(choices: Choices): BudgetResult {
  const changes = questions.flatMap((question) => {
    const option = question.options.find((o) => o.id === choices[question.id])
    return option && option !== question.options[0] ? [{ question, option }] : []
  })
  const deficit = DEFICIT_2027 + changes.reduce((sum, c) => sum + c.option.deficit, 0)
  const spending = SPENDING_2027 + changes.filter((c) => c.question.side === 'depenses').reduce((sum, c) => sum + c.option.deficit, 0)
  const votes = blocs.map((bloc) => voteOf(bloc, changes))
  const censureVotes = votes.reduce((sum, v) => sum + v.votes, 0)
  return {
    changes, deficit, votes, censureVotes,
    deficitPct: (deficit / GDP_2027) * 100,
    borrowedPer100: (deficit / spending) * 100,
    censured: censureVotes >= CENSURE_THRESHOLD,
  }
}

/** Lowest deficit reachable by ticking every saving and every tax increase. */
export const lowestDeficit = DEFICIT_2027 + questions.reduce((sum, q) => sum + Math.min(...q.options.map((o) => o.deficit)), 0)

export interface Share { label: string; detail: string; value: number; color: string }

// Public spending by function, all administrations, % of GDP (Eurostat, 2023, latest breakdown).
export const spendingShares: Share[] = [
  { label: 'Retraites', value: 14.5, color: '#2a78d6', detail: 'pensions du privé et du public' },
  { label: 'Santé', value: 11.7, color: '#eb6834', detail: 'hôpital, médecins, médicaments' },
  { label: 'Économie et transports', value: 6.3, color: '#1baf7a', detail: 'routes, trains, énergie, aides aux entreprises' },
  { label: 'Familles, chômage, logement', value: 6.1, color: '#eda100', detail: 'allocations, RSA, APL' },
  { label: 'École et recherche', value: 5.7, color: '#e87ba4', detail: 'de la maternelle à l’université' },
  { label: 'Administrations', value: 3.7, color: '#008300', detail: 'mairies, préfectures, impôts, diplomatie' },
  { label: 'Défense, police, justice', value: 3.5, color: '#6250d6', detail: 'armées, police, tribunaux, prisons' },
  { label: 'Intérêts de la dette', value: 1.8, color: '#e34948', detail: 'environ 5 € en 2027, avec la hausse des taux' },
  { label: 'Culture, environnement, équipements', value: 3.8, color: '#8d97a3', detail: 'sport, eau, déchets, logement social' },
]

// Compulsory levies, all administrations, % of the total (2025).
export const revenueShares: Share[] = [
  { label: 'Cotisations sociales', value: 34.2, color: '#2a78d6', detail: 'prélevées sur les salaires' },
  { label: 'Impôt sur le revenu et CSG', value: 22.5, color: '#eb6834', detail: 'salaires, pensions, épargne' },
  { label: 'TVA', value: 16.0, color: '#1baf7a', detail: 'à chaque achat' },
  { label: 'Impôts sur la production', value: 10.2, color: '#eda100', detail: 'taxes foncières, taxe sur les salaires' },
  { label: 'Énergie, tabac, alcool', value: 9.8, color: '#e87ba4', detail: 'carburants, électricité, cigarettes' },
  { label: 'Impôt sur les sociétés', value: 5.1, color: '#008300', detail: 'sur les bénéfices des entreprises' },
  { label: 'Successions et patrimoine', value: 2.2, color: '#6250d6', detail: 'héritages, fortune immobilière' },
]

/** Whole euros out of 100, by largest remainder, so that the list always adds up to 100. */
export function outOf100(shares: Share[]): (Share & { euros: number })[] {
  const total = shares.reduce((sum, s) => sum + s.value, 0)
  const rows = shares.map((s) => ({ ...s, exact: (s.value / total) * 100 }))
  const missing = 100 - rows.reduce((sum, r) => sum + Math.floor(r.exact), 0)
  const rounded = new Set([...rows].sort((a, b) => (b.exact % 1) - (a.exact % 1)).slice(0, missing))
  return rows.map((row) => ({ label: row.label, detail: row.detail, value: row.value, color: row.color, euros: Math.floor(row.exact) + (rounded.has(row) ? 1 : 0) }))
}

export const budgetSources = [
  { id: 1, label: 'Avis du Haut Conseil des finances publiques sur le texte final : déficit, retraites, impôts nouveaux', publisher: 'LégiFiscal, décembre 2026', url: 'https://www.legifiscal.fr/actualites-fiscales/4797-budget-2027-hcfp-valide-cible-deficit-portee-27-md-hausses-prelevements.html' },
  { id: 2, label: 'Rapport sur le projet de loi de financement de la Sécurité sociale pour 2027', publisher: 'Sénat, 4 novembre 2026', url: 'https://www.senat.fr/rap/l26-144-1/l26-144-1_mono.html' },
  { id: 3, label: 'Suspension de la réforme des retraites de 2023', publisher: 'La Finance pour tous', url: 'https://www.lafinancepourtous.com/2025/10/16/retraites-suspension-de-la-reforme-des-retraites-de-2023/' },
  { id: 4, label: 'Le PLFSS 2027 définitivement adopté : dépenses de santé', publisher: 'Weka, 21 décembre 2026', url: 'https://www.weka.fr/actualite/sanitaire-et-social/article/le-plfss-2027-definitivement-adopte-232344/' },
  { id: 5, label: 'Les budgets de l’État et de la Sécurité sociale définitivement adoptés', publisher: 'Échos Plus, 19 décembre 2026', url: 'https://echosplus.com/2026/12/19/budget-2027-les-budgets-de-letat-et-de-la-securite-sociale-definitivement-adoptes/' },
  { id: 6, label: 'Le projet de budget 2027, mission par mission', publisher: 'Chiffres publics', url: 'https://chiffrespublics.fr/budget-2027/' },
  { id: 7, label: 'Impôts, retraites, santé : ce qui va changer pour vous', publisher: 'LCP, 17 décembre 2026', url: 'https://lcp.fr/actualites/budget-2027-impots-retraites-sante-ce-qui-va-changer-pour-vous-l-annee-prochaine-446923' },
  { id: 8, label: 'PLF et PLFSS 2027 : que vaut la proposition du gouvernement ?', publisher: 'Le Cahier d’un unique, 4 octobre 2026', url: 'https://lecahierdauniquien.substack.com/p/plf-et-plfss-2027-que-vaut-la-proposition' },
  { id: 9, label: 'Budget 2027 adopté : ce qui change pour les entreprises', publisher: 'Max Compta, 19 décembre 2026', url: 'https://www.maxcompta.com/blogs/actualites/budget-2027-adopte-mesures-entreprises-independants' },
  { id: 10, label: 'Budget 2027 : mesures et calendrier', publisher: 'FranceBudget', url: 'https://francebudget.fr/budget-2027' },
  { id: 11, label: 'Votes des motions de censure du 18 décembre et sièges des groupes', publisher: 'NosParlementaires, 19 décembre 2026', url: 'https://nosparlementaires.fr/actualites/budget-2027-calendrier-assemblee-cinq-semaines' },
  { id: 12, label: 'Dépenses publiques : niveau et répartition', publisher: 'Fipeco, mai 2026 (Insee, Eurostat)', url: 'https://www.fipeco.fr/fiche/La-d%C3%A9finition,-le-niveau-et-la-r%C3%A9partition-des-d%C3%A9penses-publiques' },
  { id: 13, label: 'Prélèvements obligatoires : niveau et répartition', publisher: 'Fipeco, octobre 2026 (Insee)', url: 'https://www.fipeco.fr/fiche/La-d%C3%A9finition,-le-niveau-et-la-r%C3%A9partition-des-pr%C3%A9l%C3%A8vements-obligatoires' },
]
