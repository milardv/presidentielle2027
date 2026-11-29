import { reformById, type Driver, type Reform, type ReformEffect } from './reforms'

// Quarterly model of the 2027-2032 term. Snapshot q describes the country at the start of quarter q
// (q = 0 is the inauguration, May 2027 ; q = 20 is the end of the term, May 2032).
// Starting values are the latest public figures available in autumn 2026 (Insee, Banque de France,
// Dares, Drees, Fondation pour le logement des défavorisés, Citepa, EY). The couplings are simple,
// documented rules of thumb, not an econometric forecast.

export const TERM_QUARTERS = 20

export interface Adoption { id: string; q: number }
export type Scenario = 'calme' | 'recession' | 'energie' | 'russie' | 'pandemie' | 'attentats'

export const scenarios: { id: Scenario; label: string; description: string }[] = [
  { id: 'calme', label: 'Monde sans choc', description: 'Croissance mondiale régulière, pas de crise.' },
  { id: 'recession', label: 'Récession mondiale en 2029', description: 'Une année de récession chez nos partenaires, comme en 2009 en moins fort.' },
  { id: 'energie', label: 'Choc énergétique en 2028', description: 'Flambée du gaz et du pétrole pendant un an ; moins le pays dépend des importations, moins il souffre.' },
  { id: 'russie', label: 'Ingérence puis crise russe', description: 'Hypothèse calée sur les alertes publiques (Revue nationale stratégique 2025, renseignements allemand et danois : armée russe prête à tester l’OTAN vers 2029-2030). Désinformation et pressions dès 2027, cyberattaques et sabotages en 2028, crise militaire sur le flanc est en 2029 avec flambée de l’énergie, fuite des capitaux et rallonge militaire imposée. Une défense et une indépendance énergétique plus fortes amortissent le choc.' },
  { id: 'pandemie', label: 'Pandémie en 2029', description: 'Un virus du type Covid-19 en 2029 : confinements, chute brutale de l’activité au premier semestre puis rebond, chômage partiel et aides d’urgence (environ 3 points de PIB par an pendant un an), hôpitaux saturés et files à l’aide alimentaire.' },
  { id: 'attentats', label: 'Vague d’attentats en 2028', description: 'Une série d’attentats comme en 2015 : union nationale de courte durée, tension durable, tourisme et investissements en recul, dépenses de sécurité en hausse.' },
]

export interface Snapshot {
  q: number
  gdp: number
  debt: number
  debtRatio: number
  deficit: number
  interest: number
  oat: number
  rating: number
  outlook: -1 | 0 | 1
  growth: number
  inflation: number
  unemployment: number
  employmentRate: number
  longTerm: number
  neet: number
  vacancies: number
  workGain: number
  poverty: number
  foodAid: number
  homeless: number
  housingStarts: number
  hlmDemand: number
  noDoctor: number
  prisonDensity: number
  energy: number
  industry: number
  defense: number
  ghg: number
  fdi: number
  popularity: number
  tension: number
  reformBudget: number
}

const ratingNames: Record<number, string> = {
  21: 'AAA', 20: 'AA+', 19: 'AA', 18: 'AA-', 17: 'A+', 16: 'A', 15: 'A-', 14: 'BBB+', 13: 'BBB', 12: 'BBB-', 11: 'BB+', 10: 'BB', 9: 'BB-', 8: 'B+', 7: 'B',
}
export function ratingLabel(score: number) { return ratingNames[Math.max(7, Math.min(21, Math.round(score)))] }

export function quarterLabel(q: number) {
  if (q === 0) return 'mai 2027'
  if (q === TERM_QUARTERS) return 'mai 2032'
  const index = q + 1
  return `T${(index % 4) + 1} ${2027 + Math.floor(index / 4)}`
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

function effectAt(effect: ReformEffect, start: number, t: number) {
  const begin = start + (effect.delay ?? 0)
  const ramp = Math.max(1, effect.ramp ?? 4)
  if (t < begin) return 0
  let frac = Math.min(1, (t - begin + 1) / ramp)
  if (effect.duration !== undefined) {
    const fadeStart = begin + ramp + effect.duration
    if (t >= fadeStart) frac *= Math.max(0, 1 - (t - fadeStart + 1) / 4)
  }
  return effect.d * frac
}

function budgetAt(reform: Reform, adoptedAt: number, t: number) {
  const start = adoptedAt + reform.delay
  if (t < start) return 0
  return reform.budget * Math.min(1, (t - start + 1) / Math.max(1, reform.budgetRamp))
}

interface Shock { growth: number; inflation: number; spread: number; tension: number; fdi: number; popularity: number; defense: number; spending: number; cushion: number; foodAid: number; doctors: number; ratingHold: boolean }
const noShock: Shock = { growth: 0, inflation: 0, spread: 0, tension: 0, fdi: 0, popularity: 0, defense: 0, spending: 0, cushion: 0, foodAid: 0, doctors: 0, ratingHold: false }

// Russian scenario: hybrid pressure from the start of the term, cyberattacks and sabotage in 2028,
// a military crisis on NATO's eastern flank in 2029. Deterrence (defence spending) and energy
// independence reduce the economic damage; below 3 % of GDP, an emergency military budget is imposed.
function russianShock(t: number, energyIndep: number, defense: number): Shock {
  const exposure = clamp(1 - (energyIndep - 56) / 30, 0.3, 1.3)
  const deterrence = clamp(1 - (defense - 2.2) / 2, 0.5, 1)
  const shock = { ...noShock, growth: -0.1, tension: 4, fdi: -3 }
  if (t >= 5 && t <= 6) Object.assign(shock, { growth: -0.7, inflation: 0.3, tension: 9, fdi: -6 })
  if (t >= 9 && t <= 12) {
    const peak = t <= 10 ? 1 : 0.5
    Object.assign(shock, {
      growth: -2.2 * peak * deterrence * (0.6 + 0.4 * exposure),
      inflation: 2.5 * peak * exposure,
      spread: 0.4 * peak * deterrence,
      tension: 14 * peak,
      fdi: -18 * peak * deterrence,
      popularity: t === 9 ? 8 : 4,
    })
  }
  if (t >= 13) Object.assign(shock, { growth: -0.2, tension: 6, fdi: -6 * deterrence })
  if (t >= 9) shock.defense = Math.max(0, 3 - defense) * Math.min(1, (t - 8) / 4)
  return shock
}

// Covid-like pandemic from T1 2029: lockdown slump then rebound; short-time work absorbs most of the
// job losses (cushion) at the cost of emergency spending, as in 2020; agencies look through the
// temporary deficit until 2030.
function pandemicShock(t: number): Shock {
  const growth: Record<number, number> = { 7: -18, 8: -6, 9: 9, 10: 6, 11: 2 }
  if (t < 7 || t > 13) return noShock
  return {
    ...noShock,
    growth: growth[t] ?? 0,
    inflation: t <= 8 ? -0.6 : t >= 11 ? 1.2 : 0,
    tension: t <= 9 ? 10 : 4,
    popularity: t === 7 ? 6 : t <= 9 ? -2 : 0,
    spending: t <= 10 ? 3 : t <= 12 ? 1.2 : 0,
    cushion: 0.75,
    ratingHold: t <= 11,
    foodAid: t <= 10 ? 15 : 5,
    doctors: t <= 9 ? 0.15 : 0,
    fdi: t <= 9 ? -12 : -4,
  }
}

// Wave of attacks in T2-T3 2028, comparable to 2015-2016.
function terrorShock(t: number): Shock {
  if (t < 4) return noShock
  if (t <= 5) return { ...noShock, growth: -0.5, tension: 12, popularity: t === 4 ? 9 : 4, fdi: -8, spending: 0.1 }
  return { ...noShock, tension: 5, fdi: t <= 9 ? -4 : 0, spending: 0.1 }
}

function scenarioShock(scenario: Scenario, t: number, energyIndep: number, defense: number): Shock {
  if (scenario === 'recession' && t >= 6 && t <= 9) return { ...noShock, growth: t === 6 ? -2 : -3, inflation: -0.4 }
  if (scenario === 'energie' && t >= 3 && t <= 6) {
    const exposure = clamp(1 - (energyIndep - 56) / 30, 0.3, 1.3)
    return { ...noShock, growth: -1.2 * exposure, inflation: 3 * exposure }
  }
  if (scenario === 'russie') return russianShock(t, energyIndep, defense)
  if (scenario === 'pandemie') return pandemicShock(t)
  if (scenario === 'attentats') return terrorShock(t)
  return noShock
}

export function adoptedReforms(adoptions: Adoption[]) {
  return adoptions.flatMap((adoption) => {
    const reform = reformById.get(adoption.id)
    return reform ? [{ reform, q: adoption.q }] : []
  })
}

export function simulate(adoptions: Adoption[], scenario: Scenario, until = TERM_QUARTERS): Snapshot[] {
  const list = adoptedReforms(adoptions)
  const gdp0 = 3080
  let gdp = gdp0
  let debt = 3680
  let rEff = 2.5
  let oat = 3.5
  let uCyc = 0
  let homeless = 350
  let hlmDemand = 2.8
  let noDoctor = 6.0
  let rating = 17
  let outlook: -1 | 0 | 1 = 0
  const budgets: number[] = []
  const ratios: number[] = []
  const snapshots: Snapshot[] = []
  let energyPrev = 56

  for (let t = 0; t <= until; t += 1) {
    const drivers: Partial<Record<Driver, number>> = {}
    let reformBudget = 0
    let popEffect = 0
    let tensionEffect = 0
    for (const { reform, q } of list) {
      if (q > t) continue
      const start = q + reform.delay
      for (const [key, effect] of Object.entries(reform.effects) as [Driver, ReformEffect][]) {
        drivers[key] = (drivers[key] ?? 0) + effectAt(effect, start, t)
      }
      reformBudget += budgetAt(reform, q, t) * (gdp / gdp0)
      const age = t - q
      popEffect += reform.popularity * (0.35 + 0.65 * 0.82 ** age)
      tensionEffect += reform.tension * (0.3 + 0.7 * 0.75 ** age)
    }
    const d = (key: Driver) => drivers[key] ?? 0
    const years = t / 4

    const shock = scenarioShock(scenario, t, energyPrev, 2.2 + d('defense'))
    const impulse = 0.5 * (reformBudget - (budgets[t - 4] ?? 0)) / gdp * 100
    const growth = 1.0 + d('growth') + impulse - 0.35 * Math.max(0, oat - 3.5) + shock.growth
    const inflation = 1.7 + d('inflation') + shock.inflation
    const primary = 2.0 + reformBudget / gdp * 100 + shock.defense + shock.spending - 0.5 * (growth - 1.0)
    const interest = rEff / 100 * debt
    const deficit = primary + interest / gdp * 100
    const debtRatio = debt / gdp * 100

    ratios.push(debtRatio)
    const trend = debtRatio - (ratios[t - 4] ?? ratios[0])
    const fundamentals = 17 - 0.08 * (debtRatio - 119.5) - 0.35 * (deficit - 5) - 0.12 * Math.max(0, trend) + 0.1 * Math.max(0, -trend) + d('rating')
    const gap = fundamentals - rating
    if (t > 0 && t % 2 === 0 && !shock.ratingHold && Math.abs(gap) > 0.75) rating = Math.max(9, rating + Math.sign(gap) * Math.min(3, Math.floor(Math.abs(gap) + 0.25)))
    outlook = gap > 0.4 ? 1 : gap < -0.4 ? -1 : 0
    oat = 3.5 + 0.03 * (debtRatio - 119.5) + 0.08 * (deficit - 5) - 0.3 * (rating - 17) + d('spread') + shock.spread

    const unemployment = Math.max(3, 7.7 + uCyc + d('unemployment'))
    const uGap = unemployment - 7.7
    const housingStarts = Math.max(120, 275 + d('housingStarts') + d('socialHousing') - 18 * (oat - 3.5) + 6 * (growth - 1))
    const energy = 56 + d('energy')
    const poverty = 15.4 + 0.3 * uGap + d('poverty') + 0.25 * Math.max(0, inflation - 2)
    const capacity = 62.5 + years + d('prisonPlaces')
    const detainees = 85 * 1.015 ** years

    const popularity = clamp(28 + 14 * 0.8 ** t + popEffect + shock.popularity - 2.2 * uGap - 1.5 * Math.max(0, inflation - 2) + (clamp(growth, -3, 4) - 1), 5, 80)
    const tension = clamp(38 + tensionEffect + shock.tension + 3.5 * uGap + 3 * Math.max(0, inflation - 2) + 0.25 * Math.max(0, 30 - popularity), 0, 100)

    snapshots.push({
      q: t, gdp, debt, debtRatio, deficit, interest, oat, rating, outlook, growth, inflation, unemployment,
      employmentRate: 69.3 - 0.55 * uGap + d('employment'),
      longTerm: clamp(27 + 1.8 * uGap + d('longTerm'), 5, 60),
      neet: Math.max(4, 12.4 + 0.35 * uGap + d('neet')),
      vacancies: 380 * (1 + d('vacancies') / 100) * (1 + 0.05 * (growth - 1)),
      workGain: 760 + d('workGain'),
      poverty,
      foodAid: 2.4 * (poverty / 15.4) ** 1.6 * (1 + 0.04 * Math.max(0, inflation - 2)) * (1 + (d('foodAid') + shock.foodAid) / 100),
      homeless, housingStarts, hlmDemand, noDoctor,
      prisonDensity: detainees / capacity * 100,
      energy,
      industry: 10 + d('industry'),
      defense: 2.2 + d('defense') + shock.defense,
      ghg: 365 * 0.98 ** years * (1 + d('ghg') / 100),
      fdi: Math.max(50, 1000 * (1 + (d('fdi') + shock.fdi) / 100) * (1 + 0.07 * (rating - 17)) * (1 - 0.004 * Math.max(0, tension - 45)) * (1 + 0.05 * (clamp(growth, -4, 6) - 1))),
      popularity, tension, reformBudget,
    })

    budgets.push(reformBudget)
    energyPrev = energy
    gdp *= 1 + (growth + inflation) / 400
    debt += deficit / 100 * gdp / 4
    rEff += (oat - rEff) * 0.035
    uCyc += -0.4 * (growth - shock.growth * shock.cushion - 1.1) / 4
    homeless *= 1 + (2.5 + d('homeless') - (housingStarts - 275) * 0.02 + 0.6 * uGap) / 400
    hlmDemand = Math.max(1, hlmDemand + (0.05 - (housingStarts - 275) * 0.0025 + 0.02 * uGap) / 4)
    noDoctor = Math.max(1, noDoctor + (0.1 + d('doctors') + shock.doctors) / 4)
  }
  return snapshots
}

export interface JournalEntry { q: number; text: string; tone: 'good' | 'bad' | 'neutral' }

const scenarioEvents: Partial<Record<Scenario, JournalEntry[]>> = {
  recession: [{ q: 6, tone: 'bad', text: 'Récession mondiale : la demande de nos partenaires s’effondre.' }],
  energie: [{ q: 3, tone: 'bad', text: 'Choc énergétique : le gaz et le pétrole flambent.' }],
  pandemie: [
    { q: 7, tone: 'bad', text: 'Pandémie : confinement général, les hôpitaux saturent.' },
    { q: 7, tone: 'neutral', text: 'Chômage partiel et aides d’urgence : l’État soutient les revenus « quoi qu’il en coûte ».' },
    { q: 9, tone: 'good', text: 'Déconfinement : l’activité rebondit.' },
  ],
  attentats: [
    { q: 4, tone: 'bad', text: 'Vague d’attentats : union nationale et état d’urgence.' },
    { q: 6, tone: 'neutral', text: 'Le tourisme et les investissements étrangers reculent ; les dépenses de sécurité augmentent.' },
  ],
  russie: [
    { q: 1, tone: 'bad', text: 'Viginum révèle une campagne de désinformation russe visant le gouvernement et les investisseurs.' },
    { q: 5, tone: 'bad', text: 'Cyberattaques contre des hôpitaux et des réseaux d’énergie, sabotages ferroviaires attribués à la Russie.' },
    { q: 9, tone: 'bad', text: 'Crise militaire sur le flanc est de l’OTAN : l’énergie flambe, les capitaux fuient l’Europe.' },
    { q: 9, tone: 'neutral', text: 'Union nationale : votre popularité remonte le temps de la crise.' },
  ],
}

export function buildJournal(path: Snapshot[], adoptions: Adoption[], scenario: Scenario = 'calme'): JournalEntry[] {
  const entries: JournalEntry[] = (scenarioEvents[scenario] ?? []).filter((e) => e.q < path.length)
  if (scenario === 'russie' && path.length > 10 && path[10].defense > path[8].defense + 0.1) {
    entries.push({ q: 10, tone: 'bad', text: `Loi de programmation militaire d’urgence : la défense monte à ${path[Math.min(path.length - 1, 12)].defense.toFixed(1).replace('.', ',')} % du PIB.` })
  }
  for (const { reform, q } of adoptedReforms(adoptions)) {
    if (q < path.length) entries.push({ q, tone: 'neutral', text: `Réforme adoptée : ${reform.title.charAt(0).toLowerCase()}${reform.title.slice(1)}${reform.delay ? ` (en vigueur ${quarterLabel(Math.min(TERM_QUARTERS, q + reform.delay))})` : ''}.` })
  }
  for (let i = 1; i < path.length; i += 1) {
    const prev = path[i - 1]
    const cur = path[i]
    if (cur.rating !== prev.rating) {
      const up = cur.rating > prev.rating
      entries.push({ q: i, tone: up ? 'good' : 'bad', text: `Standard & Poor’s ${up ? 'relève' : 'abaisse'} la note de la France à ${ratingLabel(cur.rating)}.` })
    }
    if (prev.deficit >= 3 && cur.deficit < 3) entries.push({ q: i, tone: 'good', text: 'Le déficit repasse sous 3 % du PIB.' })
    if (prev.deficit < 3 && cur.deficit >= 3) entries.push({ q: i, tone: 'bad', text: 'Le déficit repasse au-dessus de 3 % du PIB.' })
    for (const level of [125, 130, 140]) if (prev.debtRatio < level && cur.debtRatio >= level) entries.push({ q: i, tone: 'bad', text: `La dette dépasse ${level} % du PIB.` })
    if (prev.oat < 4.5 && cur.oat >= 4.5) entries.push({ q: i, tone: 'bad', text: 'Le taux d’emprunt à 10 ans dépasse 4,5 % : la charge de la dette s’emballe.' })
    if (prev.unemployment >= 7 && cur.unemployment < 7) entries.push({ q: i, tone: 'good', text: 'Le chômage passe sous 7 %.' })
    if (prev.unemployment < 9 && cur.unemployment >= 9) entries.push({ q: i, tone: 'bad', text: 'Le chômage dépasse 9 %.' })
    if (prev.tension < 70 && cur.tension >= 70) entries.push({ q: i, tone: 'bad', text: 'Mouvement social d’ampleur : grèves et manifestations dans tout le pays.' })
    if (prev.popularity >= 20 && cur.popularity < 20) entries.push({ q: i, tone: 'bad', text: 'Popularité sous 20 % : une motion de censure menace votre gouvernement.' })
    if (prev.growth >= 0 && cur.growth < 0) entries.push({ q: i, tone: 'bad', text: 'L’économie entre en récession.' })
  }
  return entries.sort((a, b) => b.q - a.q)
}
