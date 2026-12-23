import { getCandidateLeverEvidence } from '../../data/candidateLeverEvidence.js'
import { getCandidatePolicyLevers } from '../../data/candidatePolicyLevers.js'
import { FUTURE_YEARS, futureCategories, futureIndicators, leverDynamics, macroModel, policyLevers } from '../../data/futureIndicators.js'
import { createNormal, quantile } from '../shared/random.js'

export const FUTURE_DRAWS = 1200
const SEED = 2032
const LAST = FUTURE_YEARS.length - 1
// A gap counts as an improvement or a deterioration when at least three simulations out of four agree on its sign.
export const VERDICT_CONFIDENCE = 0.75

const LEVER_IDS = Object.keys(policyLevers)
const MACRO_IDS = new Set(['chomage', 'croissance', 'dette', 'deficit'])

function clamp(value, [min, max]) {
  return Math.min(max, Math.max(min, value))
}

function roundTo(value, decimals) {
  const factor = 10 ** decimals
  return Math.round(value * factor) / factor
}

export function applyScenario(levers, scenario) {
  return Object.fromEntries(LEVER_IDS.map((lever) => [lever, (levers[lever] ?? 0) * (scenario === 'negotiated' ? leverDynamics[lever].feasibility.share : 1)]))
}

// Straight line from today to the trend value, unless the indicator gives year-by-year official forecasts.
function trendPath(indicator) {
  const startYear = Number.parseInt(indicator.baseline.date.slice(0, 4), 10)
  const start = indicator.trend.from ?? indicator.baseline.value
  return FUTURE_YEARS.map((year) => {
    if (indicator.trend.path?.[year] !== undefined) return indicator.trend.path[year]
    const progress = Math.min(1, Math.max(0, (year - startYear) / (FUTURE_YEARS[LAST] - startYear)))
    return start + (indicator.trend.value - start) * progress
  })
}

const trendPaths = new Map(futureIndicators.map((indicator) => [indicator.id, trendPath(indicator)]))

// Size of a measure can matter more than proportionally (e.g. a large SMIC rise).
function leverIntensity(value, effect) {
  return effect.convexAt ? value * (0.5 + (0.5 * Math.abs(value)) / effect.convexAt) : value
}

function directEffect(indicator, levers, yearIndex, noise) {
  return indicator.effects.reduce((sum, effect, index) => {
    const value = levers[effect.lever]
    if (!value) return sum
    const perUnit = effect.perUnit + (noise ? noise[index] * effect.sigma : 0)
    return sum + leverIntensity(value, effect) * perUnit * leverDynamics[effect.lever].ramp[yearIndex]
  }, 0)
}

const macroTrend = {
  growth: macroModel.trend.growth,
  unemployment: trendPaths.get('chomage'),
  deficit: trendPaths.get('deficit'),
}

function parameter(definition, noise) {
  return Math.max(definition.min ?? -Infinity, definition.value + noise * definition.sigma)
}

// One mandate, year by year. `noise` is null for the central path.
// `fiscalSigma` is the uncertainty on the costing of the programme itself, in points of GDP.
function simulateMacro(levers, noise, fiscalSigma = 0) {
  const read = (key) => parameter(macroModel.parameters[key], noise ? noise.parameters[key] : 0)
  const multiplierScale = read('multiplier') / macroModel.parameters.multiplier.value
  const okun = read('okun')
  const semiElasticity = read('budgetSemiElasticity')
  const ratePerDeficit = read('ratePerDeficitPoint')
  const ratePerDebt = read('ratePerDebtPoint')
  const persistence = macroModel.multiplierProfile
  const impulses = FUTURE_YEARS.map((_, index) => (levers.fiscalImpulse + (noise ? noise.fiscal * fiscalSigma : 0)) * leverDynamics.fiscalImpulse.ramp[index])

  let debt = macroModel.trend.debt2026
  let referenceDebt = macroModel.trend.debt2026
  let effectiveRate = macroModel.trend.effectiveRate2026
  let referenceRate = macroModel.trend.effectiveRate2026
  let previousGap = 0
  let previousDeficitGap = 0
  const result = { output: [], growth: [], unemployment: [], deficit: [], debt: [], marketRate: [], interest: [] }

  for (let index = 0; index < FUTURE_YEARS.length; index += 1) {
    let demand = 0
    for (let past = 0; past <= index; past += 1) {
      const change = impulses[past] - (past > 0 ? impulses[past - 1] : 0)
      demand += change * persistence[Math.min(index - past, persistence.length - 1)] * multiplierScale
    }
    const supplyEffect = (selects) =>
      macroModel.outputEffects.reduce(
        (sum, effect, position) =>
          selects(effect)
            ? sum + levers[effect.lever] * (effect.perUnit + (noise ? noise.output[position] * effect.sigma : 0)) * leverDynamics[effect.lever].ramp[index]
            : sum,
        0,
      )
    // More or fewer workers changes output without changing the unemployment rate.
    const workforce = supplyEffect((effect) => effect.labourSupply)
    const supply = supplyEffect((effect) => !effect.labourSupply) + workforce
    // Migration changes revenue and spending in similar proportions: no effect on the balance.
    const budgetNeutral = supplyEffect((effect) => effect.budgetNeutral)
    const cycle = noise ? noise.cycle[index] : 0
    const output = demand + supply
    const growth = macroTrend.growth[index] + (output - previousGap) + cycle - (noise && index > 0 ? noise.cycle[index - 1] : 0)
    const nominalGrowth = (growth + macroModel.trend.inflation) / 100

    const unemployment =
      macroTrend.unemployment[index] - okun * (output - workforce + cycle) + directEffect(indicatorById.chomage, levers, index, noise?.effects.chomage)

    const primaryGap =
      impulses[index] + directEffect(indicatorById.deficit, levers, index, noise?.effects.deficit) - semiElasticity * (output - budgetNeutral + cycle)
    const riskPremium = levers.europeExit * leverDynamics.europeExit.ramp[index] * macroModel.europeRiskPremium
    const marketRate = macroModel.trend.marketRate[index] + ratePerDeficit * previousDeficitGap + ratePerDebt * (debt - referenceDebt) + riskPremium
    effectiveRate += (marketRate - effectiveRate) / macroModel.debtMaturityYears
    referenceRate += (macroModel.trend.marketRate[index] - referenceRate) / macroModel.debtMaturityYears

    const interest = (effectiveRate * debt) / (100 * (1 + nominalGrowth))
    const referenceGrowth = (macroTrend.growth[index] + macroModel.trend.inflation) / 100
    const referenceInterest = (referenceRate * referenceDebt) / (100 * (1 + referenceGrowth))
    const deficit = macroTrend.deficit[index] + primaryGap + (interest - referenceInterest)

    debt = debt / (1 + nominalGrowth) + deficit + macroModel.trend.stockFlow
    referenceDebt = referenceDebt / (1 + referenceGrowth) + macroTrend.deficit[index] + macroModel.trend.stockFlow
    previousDeficitGap = deficit - macroTrend.deficit[index]
    previousGap = output

    result.output.push(output)
    result.growth.push(growth)
    result.unemployment.push(unemployment)
    result.deficit.push(deficit)
    result.debt.push(debt)
    result.marketRate.push(marketRate)
    result.interest.push(interest)
  }

  return result
}

const indicatorById = Object.fromEntries(futureIndicators.map((indicator) => [indicator.id, indicator]))
const ZERO_LEVERS = Object.fromEntries(LEVER_IDS.map((lever) => [lever, 0]))

function mean(values) {
  return values.reduce((sum, value) => sum + value, 0) / values.length
}

// Value of an indicator each year, once the macro path is known.
function indicatorPath(indicator, levers, macro, reference, noise) {
  if (indicator.id === 'chomage') return macro.unemployment
  if (indicator.id === 'deficit') return macro.deficit
  if (indicator.id === 'dette') return macro.debt
  if (indicator.id === 'croissance') return macro.growth.map((_, index) => mean(macro.growth.slice(Math.min(1, index), index + 1)))

  const trend = trendPaths.get(indicator.id)
  const shock = noise ? noise.trend[indicator.id] : 0
  return FUTURE_YEARS.map((_, index) => {
    const channels = indicator.channels ?? {}
    const unemploymentGap = macro.unemployment[index] - reference.unemployment[index]
    const outputGap = macro.output[index]
    const channelNoise = noise ? noise.channels[indicator.id] : 0
    const viaUnemployment = channels.unemployment ? unemploymentGap * (channels.unemployment.perUnit + channelNoise * channels.unemployment.sigma) : 0
    const viaOutput = channels.output ? outputGap * (channels.output.perUnit + channelNoise * channels.output.sigma) : 0
    return trend[index] + shock * Math.sqrt((index + 1) / FUTURE_YEARS.length) + viaUnemployment + viaOutput + directEffect(indicator, levers, index, noise?.effects[indicator.id])
  })
}

function drawNoise(normal) {
  let cycle = 0
  const cyclePath = FUTURE_YEARS.map(() => {
    cycle = macroModel.cycle.persistence * cycle + normal() * macroModel.cycle.sigma
    return cycle
  })
  return {
    cycle: cyclePath,
    fiscal: normal(),
    parameters: Object.fromEntries(Object.keys(macroModel.parameters).map((key) => [key, normal()])),
    output: macroModel.outputEffects.map(() => normal()),
    trend: Object.fromEntries(futureIndicators.map((indicator) => [indicator.id, normal() * indicator.trend.sigma])),
    channels: Object.fromEntries(futureIndicators.map((indicator) => [indicator.id, normal()])),
    effects: Object.fromEntries(futureIndicators.map((indicator) => [indicator.id, indicator.effects.map(() => normal())])),
  }
}

let cachedNoise = null
let cachedReference = null

// The same draws are used with and without the programme, so that the gap only reflects the measures.
function getNoise() {
  if (!cachedNoise) {
    const normal = createNormal(SEED)
    cachedNoise = Array.from({ length: FUTURE_DRAWS }, () => drawNoise(normal))
    cachedReference = cachedNoise.map((noise) => simulateMacro(ZERO_LEVERS, noise))
  }
  return { draws: cachedNoise, references: cachedReference }
}

const centralReference = simulateMacro(ZERO_LEVERS, null)

// Structural uncertainty the macro loop does not carry (forecast errors on the trend itself).
function residualShock(indicator, noise, yearIndex) {
  return MACRO_IDS.has(indicator.id) ? noise.trend[indicator.id] * Math.sqrt((yearIndex + 1) / FUTURE_YEARS.length) : 0
}

function describeChannel(indicator) {
  if (MACRO_IDS.has(indicator.id)) return 'macro'
  return indicator.channels ? 'mixed' : 'direct'
}

function projectAll(levers, fiscalSigma) {
  const central = simulateMacro(levers, null)
  const { draws, references } = getNoise()
  const macroDraws = draws.map((noise) => simulateMacro(levers, noise, fiscalSigma))
  const activeLevers = LEVER_IDS.filter((lever) => levers[lever])
  const isolated = activeLevers.map((lever) => {
    const single = { ...ZERO_LEVERS, [lever]: levers[lever] }
    return { lever, levers: single, macro: simulateMacro(single, null) }
  })

  return futureIndicators.map((indicator) => {
    const centralPath = indicatorPath(indicator, levers, central, centralReference, null)
    const referencePath = indicatorPath(indicator, ZERO_LEVERS, centralReference, centralReference, null)
    const samples = FUTURE_YEARS.map(() => new Float64Array(FUTURE_DRAWS))
    let favourable = 0
    let changed = 0

    draws.forEach((noise, draw) => {
      const path = indicatorPath(indicator, levers, macroDraws[draw], references[draw], noise)
      const reference = indicatorPath(indicator, ZERO_LEVERS, references[draw], references[draw], noise)
      for (let index = 0; index <= LAST; index += 1) {
        samples[index][draw] = clamp(path[index] + residualShock(indicator, noise, index), indicator.bounds)
      }
      const gap = path[LAST] - reference[LAST]
      if (Math.abs(gap) > 1e-9) {
        changed += 1
        if (gap > 0 === indicator.higherIsBetter) favourable += 1
      }
    })

    const path = FUTURE_YEARS.map((year, index) => {
      const sorted = samples[index].sort()
      return {
        year,
        trend: roundTo(referencePath[index], indicator.decimals),
        median: roundTo(clamp(centralPath[index], indicator.bounds), indicator.decimals),
        p10: roundTo(quantile(sorted, 0.1), indicator.decimals),
        p90: roundTo(quantile(sorted, 0.9), indicator.decimals),
      }
    })

    const contributions = isolated
      .map(({ lever, levers: single, macro }) => ({
        lever,
        label: policyLevers[lever].label,
        unit: policyLevers[lever].unit,
        value: levers[lever],
        contribution: indicatorPath(indicator, single, macro, centralReference, null)[LAST] - referencePath[LAST],
        effect: indicator.effects.find((effect) => effect.lever === lever) ?? null,
      }))
      .filter((entry) => Math.abs(entry.contribution) >= 0.5 * 10 ** -(indicator.decimals + 1))
      .sort((first, second) => Math.abs(second.contribution) - Math.abs(first.contribution))

    const gap = centralPath[LAST] - referencePath[LAST]
    const visible = Math.abs(gap) >= 10 ** -indicator.decimals / 2
    const probabilityBetter = changed > 0 ? favourable / changed : null
    const improvesVsTrend =
      !visible || probabilityBetter === null ? null : probabilityBetter >= VERDICT_CONFIDENCE ? true : probabilityBetter <= 1 - VERDICT_CONFIDENCE ? false : null

    return {
      indicator,
      channel: describeChannel(indicator),
      today: indicator.baseline.value,
      trend: path[LAST].trend,
      median: path[LAST].median,
      p10: path[LAST].p10,
      p90: path[LAST].p90,
      path,
      deltaVsTrend: roundTo(gap, indicator.decimals),
      deltaVsToday: roundTo(centralPath[LAST] - indicator.baseline.value, indicator.decimals),
      probabilityBetter,
      isVisible: visible,
      improvesVsTrend,
      contributions,
      interaction: gap - contributions.reduce((sum, entry) => sum + entry.contribution, 0),
    }
  })
}

function summariseMacro(levers) {
  const macro = simulateMacro(levers, null)
  return FUTURE_YEARS.map((year, index) => ({
    year,
    outputGap: roundTo(macro.output[index], 2),
    marketRate: roundTo(macro.marketRate[index], 2),
    referenceMarketRate: roundTo(centralReference.marketRate[index], 2),
    interest: roundTo(macro.interest[index], 2),
    referenceInterest: roundTo(centralReference.interest[index], 2),
  }))
}

export function buildCandidateFutureModel(candidateId, scenario = 'full') {
  const levers = getCandidatePolicyLevers(candidateId)
  if (!levers) {
    return null
  }

  const applied = applyScenario(levers.values, scenario)
  const projections = projectAll(applied, levers.fiscalSigma)
  const categories = futureCategories.map((category) => {
    const entries = projections.filter((projection) => projection.indicator.category === category.id)
    return {
      category,
      projections: entries,
      improving: entries.filter((projection) => projection.improvesVsTrend === true).length,
      worsening: entries.filter((projection) => projection.improvesVsTrend === false).length,
    }
  })
  const improving = projections.filter((projection) => projection.improvesVsTrend === true).length
  const worsening = projections.filter((projection) => projection.improvesVsTrend === false).length

  return {
    levers,
    appliedValues: applied,
    scenario,
    evidence: getCandidateLeverEvidence(candidateId) ?? {},
    categories,
    macro: summariseMacro(applied),
    improving,
    worsening,
    neutral: projections.length - improving - worsening,
  }
}

export function formatLeverValue(value, unit) {
  const signed = (number) => `${number > 0 ? '+' : number < 0 ? '−' : ''}${Math.abs(number).toLocaleString('fr-FR', { maximumFractionDigits: 2 })}`
  const scale = unit.match(/^(?:intensité|position) (-?\d) à (\d)$/)
  if (scale) return `${signed(value)} sur une échelle de ${scale[1].replace('-', '−')} à +${scale[2]}`
  if (unit.startsWith('année')) return `${signed(value)} an${Math.abs(value) >= 2 ? 's' : ''} par rapport à 64 ans`
  if (unit.startsWith('dizaine')) return `${signed(value * 10_000)} places`
  return `${signed(value)} ${unit}`
}
