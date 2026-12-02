// Where public money goes and where it comes from: the whole of French public spending and
// revenue (État, Sécurité sociale, collectivités), then the State budget mission by mission and
// the State's own resources, updated live with the choices made in the budget pilot.

import { leverById, levers, outcomeOf, type Choices, type Settings } from './budget'

export const POPULATION = 68.8 // millions d'habitants, ordre de grandeur 2027

export const apu = {
  spending2027: 1782,
  spendingPct2027: 56.9,
  deficitPct2027: 5.0,
  poPct2027: 44.2,
  interest2027: 91.2,
  revenue2025: 1562,
  po2025: 1305,
}

export type FunctionId = 'retraites' | 'sante' | 'economie' | 'social' | 'education' | 'general' | 'regalien' | 'interets' | 'autres'

export interface Slice { id: string; label: string; detail: string; color: string; value: number }

// Public spending by function, all administrations, in % of GDP (Eurostat, 2023, latest breakdown).
// Colours follow the categorical order validated for adjacent parts; « autres » stays neutral.
export const spendingFunctions: (Slice & { id: FunctionId })[] = [
  { id: 'retraites', label: 'Retraites', value: 14.5, color: '#2a78d6', detail: 'Pensions de base et complémentaires, du privé comme du public.' },
  { id: 'sante', label: 'Santé', value: 11.7, color: '#eb6834', detail: 'Hôpital, soins de ville, médicaments, maternité, arrêts maladie.' },
  { id: 'economie', label: 'Économie, emploi, transports', value: 6.3, color: '#1baf7a', detail: 'Routes et rail, énergie, agriculture, aides aux entreprises, politique de l’emploi.' },
  { id: 'social', label: 'Familles, chômage, pauvreté, logement', value: 6.1, color: '#eda100', detail: 'Allocations familiales, allocations chômage, RSA, prime d’activité, APL.' },
  { id: 'education', label: 'École et recherche', value: 5.7, color: '#e87ba4', detail: 'De la maternelle à l’université, et la recherche publique.' },
  { id: 'general', label: 'Fonctionnement des administrations', value: 3.7, color: '#008300', detail: 'Collecte des impôts, préfectures, mairies, diplomatie, aide au développement.' },
  { id: 'regalien', label: 'Défense, police, justice', value: 3.5, color: '#6250d6', detail: 'Armées, police, gendarmerie, tribunaux, prisons.' },
  { id: 'interets', label: 'Intérêts de la dette', value: 1.8, color: '#e34948', detail: 'Ce que coûte chaque année l’argent déjà emprunté. En forte hausse depuis 2023.' },
  { id: 'autres', label: 'Culture, environnement, équipements', value: 3.8, color: '#8d97a3', detail: 'Culture, sport, protection de l’environnement, eau, éclairage, logement social.' },
]
export const functionById = new Map(spendingFunctions.map((f) => [f.id, f]))

// Who spends: shares of public spending by sub-sector (2024).
export const spenders = [
  { id: 'secu', label: 'Sécurité sociale', share: 45, detail: 'Retraites, maladie, famille, chômage, Agirc-Arrco' },
  { id: 'etat', label: 'État et ses agences', share: 36, detail: 'Dont le budget voté chaque automne' },
  { id: 'local', label: 'Collectivités', share: 19, detail: 'Communes, départements, régions' },
]

// Compulsory levies (prélèvements obligatoires), all administrations, % of the total (2025).
export const revenueSources: Slice[] = [
  { id: 'cotisations', label: 'Cotisations sociales', value: 34.2, color: '#2a78d6', detail: 'Prélevées sur les salaires, côté employeur et côté salarié. Elles paient les retraites, la maladie, le chômage.' },
  { id: 'revenu', label: 'Impôt sur le revenu et CSG', value: 22.5, color: '#eb6834', detail: 'L’impôt sur le revenu (environ 102 Md€, pour l’État) et surtout la CSG et les prélèvements sur l’épargne, qui vont à la Sécu.' },
  { id: 'tva', label: 'TVA', value: 16.0, color: '#1baf7a', detail: 'Payée à chaque achat. L’État n’en garde qu’à peu près la moitié : le reste va à la Sécu et aux collectivités.' },
  { id: 'production', label: 'Impôts sur la production et les salaires', value: 10.2, color: '#eda100', detail: 'Taxes foncières, CVAE, C3S, taxe sur les salaires, versement mobilité, taxe d’apprentissage.' },
  { id: 'conso', label: 'Taxes sur l’énergie, le tabac, l’alcool…', value: 9.8, color: '#e87ba4', detail: 'Accises sur les carburants et l’électricité, tabac, alcool, contrats d’assurance, cartes grises.' },
  { id: 'is', label: 'Impôt sur les sociétés', value: 5.1, color: '#008300', detail: 'Prélevé sur les bénéfices des entreprises. Très sensible à la conjoncture.' },
  { id: 'patrimoine', label: 'Successions et patrimoine', value: 2.2, color: '#6250d6', detail: 'Droits de succession et de donation, impôt sur la fortune immobilière, taxe d’habitation des résidences secondaires.' },
]

// State budget 2027 (PLF), credits by mission, Md€. Small missions are grouped.
export interface Mission { id: string; label: string; amount: number; fn: FunctionId; lever?: string; detail?: string }
export const missions: Mission[] = [
  { id: 'enseignement', label: 'Enseignement scolaire', amount: 90.86, fn: 'education', lever: 'm-enseignement' },
  { id: 'dette', label: 'Charge de la dette', amount: 74.45, fn: 'interets', detail: 'Mission « Engagements financiers de l’État », dont 72,4 Md€ d’intérêts.' },
  { id: 'defense', label: 'Défense', amount: 73.15, fn: 'regalien', lever: 'm-defense' },
  { id: 'solidarite', label: 'Solidarité et insertion', amount: 32.19, fn: 'social', lever: 'm-solidarite' },
  { id: 'recherche', label: 'Recherche et universités', amount: 32.05, fn: 'education', lever: 'm-recherche' },
  { id: 'securites', label: 'Police et gendarmerie', amount: 26.64, fn: 'regalien', lever: 'm-securites' },
  { id: 'ecologie', label: 'Écologie et transports', amount: 23.41, fn: 'economie', lever: 'm-ecologie' },
  { id: 'logement', label: 'Logement et territoires', amount: 22.51, fn: 'social', lever: 'm-logement' },
  { id: 'travail', label: 'Travail et emploi', amount: 18.85, fn: 'economie', lever: 'm-travail' },
  { id: 'justice', label: 'Justice', amount: 13.43, fn: 'regalien', lever: 'm-justice' },
  { id: 'finances', label: 'Finances publiques', amount: 11.08, fn: 'general', detail: 'Collecte des impôts, douanes, lutte contre la fraude.' },
  { id: 'regimes', label: 'Régimes spéciaux de retraite', amount: 6.27, fn: 'retraites', detail: 'SNCF, RATP, marins, mineurs : l’État comble leur déficit.' },
  { id: 'admin', label: 'Préfectures', amount: 5.52, fn: 'general', detail: 'Mission « Administration générale et territoriale de l’État ».' },
  { id: 'france2030', label: 'France 2030', amount: 4.0, fn: 'economie' },
  { id: 'collectivites', label: 'Collectivités', amount: 3.99, fn: 'general', detail: 'Crédits de la mission ; l’essentiel des dotations (43,1 Md€) est prélevé directement sur les recettes.' },
  { id: 'outremer', label: 'Outre-mer', amount: 3.74, fn: 'economie' },
  { id: 'culture', label: 'Culture', amount: 3.65, fn: 'autres' },
  { id: 'agriculture', label: 'Agriculture', amount: 3.58, fn: 'economie' },
  { id: 'economie', label: 'Économie', amount: 3.5, fn: 'economie' },
  { id: 'exterieur', label: 'Diplomatie', amount: 3.46, fn: 'general' },
  { id: 'apd', label: 'Aide au développement', amount: 3.17, fn: 'general', lever: 'm-apd' },
  { id: 'petites', label: '10 petites missions', amount: 11.32, fn: 'autres', detail: 'Immigration et asile, santé, anciens combattants, sport, pouvoirs publics, médias, Conseil d’État…' },
]

export const STATE_SPENDING_2027 = 474.9
export const STATE_DEFICIT_2027 = 156.4
// Not in the missions: refunds of overpaid tax, shown apart because they are not public services.
export const REFUNDS_2027 = 144.5

export type RevenueLineId = 'tva' | 'ir' | 'is' | 'energie' | 'autres' | 'nonfisc' | 'collectivites' | 'ue'
export interface RevenueLine { id: RevenueLineId; label: string; detail: string; base: number }
export const stateRevenue: RevenueLine[] = [
  { id: 'tva', label: 'TVA', base: 107.02, detail: 'La part de TVA que garde l’État' },
  { id: 'ir', label: 'Impôt sur le revenu', base: 102.5, detail: 'Payé par environ 45 % des foyers' },
  { id: 'is', label: 'Impôt sur les sociétés', base: 58.52, detail: 'Bénéfices des entreprises' },
  { id: 'energie', label: 'Taxes sur l’énergie', base: 23.46, detail: 'Carburants, électricité, gaz' },
  { id: 'autres', label: 'Autres impôts', base: 84.19, detail: 'Successions, tabac, timbres, taxes diverses' },
  { id: 'nonfisc', label: 'Recettes non fiscales', base: 16.68, detail: 'Dividendes de l’État actionnaire, amendes, redevances' },
  { id: 'collectivites', label: 'Reversé aux collectivités', base: -43.1, detail: 'Dotations prélevées avant même d’entrer dans le budget' },
  { id: 'ue', label: 'Reversé à l’Union européenne', base: -30.9, detail: 'Contribution au budget européen' },
]

// Which revenue line each revenue lever moves.
const revenueLeverLine: Record<string, RevenueLineId> = {
  tva: 'tva', bareme: 'ir', niches: 'ir', 'surtaxe-is': 'is', patrimoine: 'autres', collectivites: 'collectivites', unedic: 'nonfisc',
}

export interface MoneyState {
  missionDelta: Record<string, number>
  otherSpendingDelta: number
  revenueDelta: Record<RevenueLineId, number>
  stateSpending: number
  stateRevenue: number
  stateDeficit: number
}

// State-budget view of the choices: each lever's effect on the State balance is booked either as
// spending (missions, pensions) or as revenue (taxes, transfers), so that the totals match the
// State balance shown in the funds.
export function computeMoney(choices: Choices, settings: Settings): MoneyState {
  const missionDelta: Record<string, number> = {}
  const revenueDelta = Object.fromEntries(stateRevenue.map((r) => [r.id, 0])) as Record<RevenueLineId, number>
  let otherSpendingDelta = 0
  for (const lever of levers) {
    const out = outcomeOf(lever, choices[lever.id] ?? (lever.kind === 'choice' ? lever.defaultOption : lever.defaultValue), settings)
    if (!out.changed) continue
    const etat = (out.effects.etat ?? 0) - out.gage
    if (out.gage) revenueDelta.autres += out.gage
    if (!etat) continue
    const mission = missions.find((m) => m.lever === lever.id)
    if (mission) missionDelta[mission.id] = (missionDelta[mission.id] ?? 0) - etat
    else if (revenueLeverLine[lever.id]) revenueDelta[revenueLeverLine[lever.id]] += etat
    else otherSpendingDelta -= etat
  }
  const spendingDelta = Object.values(missionDelta).reduce((a, b) => a + b, 0) + otherSpendingDelta
  const revenueTotalDelta = Object.values(revenueDelta).reduce((a, b) => a + b, 0)
  const stateDeficit = STATE_DEFICIT_2027 + spendingDelta - revenueTotalDelta
  const stateSpending = STATE_SPENDING_2027 + spendingDelta
  return { missionDelta, otherSpendingDelta, revenueDelta, stateSpending, stateRevenue: stateSpending - stateDeficit, stateDeficit }
}

// Rounds shares to whole cells (largest remainder) so a 100-cell grid always sums to 100.
export function toCells(slices: Slice[], cells = 100): { id: string; count: number }[] {
  const total = slices.reduce((s, x) => s + x.value, 0)
  const raw = slices.map((x) => ({ id: x.id, exact: (x.value / total) * cells }))
  const out = raw.map((r) => ({ id: r.id, count: Math.floor(r.exact), rest: r.exact - Math.floor(r.exact) }))
  let left = cells - out.reduce((s, x) => s + x.count, 0)
  for (const r of [...out].sort((a, b) => b.rest - a.rest)) { if (left <= 0) break; r.count += 1; left -= 1 }
  return out.map(({ id, count }) => ({ id, count }))
}

export interface Tile { id: string; x: number; y: number; w: number; h: number }

// Squarified treemap (Bruls, Huizing, van Wijk) in a w × h box.
export function squarify(items: { id: string; value: number }[], w: number, h: number): Tile[] {
  const total = items.reduce((s, i) => s + i.value, 0)
  const scale = (w * h) / total
  const nodes = [...items].sort((a, b) => b.value - a.value).map((i) => ({ id: i.id, area: i.value * scale }))
  const tiles: Tile[] = []
  let x = 0, y = 0, bw = w, bh = h
  const worst = (row: number[], side: number) => {
    const s = row.reduce((a, b) => a + b, 0)
    const max = Math.max(...row), min = Math.min(...row)
    return Math.max((side * side * max) / (s * s), (s * s) / (side * side * min))
  }
  let row: typeof nodes = []
  const layout = () => {
    const s = row.reduce((a, n) => a + n.area, 0)
    if (bw >= bh) {
      const cw = s / bh
      let cy = y
      for (const n of row) { const nh = n.area / cw; tiles.push({ id: n.id, x, y: cy, w: cw, h: nh }); cy += nh }
      x += cw; bw -= cw
    } else {
      const rh = s / bw
      let cx = x
      for (const n of row) { const nw = n.area / rh; tiles.push({ id: n.id, x: cx, y, w: nw, h: rh }); cx += nw }
      y += rh; bh -= rh
    }
    row = []
  }
  for (const n of nodes) {
    const side = Math.min(bw, bh)
    if (row.length === 0 || worst([...row.map((r) => r.area), n.area], side) <= worst(row.map((r) => r.area), side)) row.push(n)
    else { layout(); row.push(n) }
  }
  if (row.length) layout()
  return tiles
}

export const leverTitle = (id?: string) => (id ? leverById.get(id)?.title : undefined)

export const moneySources = [
  { label: 'Dépenses publiques : définition, niveau et répartition', publisher: 'Fipeco, mai 2026 (données Insee et Eurostat)', url: 'https://www.fipeco.fr/fiche/La-d%C3%A9finition,-le-niveau-et-la-r%C3%A9partition-des-d%C3%A9penses-publiques' },
  { label: 'Prélèvements obligatoires : définition, niveau et répartition', publisher: 'Fipeco, octobre 2026 (données Insee)', url: 'https://www.fipeco.fr/fiche/La-d%C3%A9finition,-le-niveau-et-la-r%C3%A9partition-des-pr%C3%A9l%C3%A8vements-obligatoires' },
]
