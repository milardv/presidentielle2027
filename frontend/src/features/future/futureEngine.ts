import type { FutureIndicator } from '../../data/futureIndicators.js'

export { FUTURE_DRAWS, VERDICT_CONFIDENCE, buildCandidateFutureModel } from './futureModel.js'
export type { CandidateFutureModel, CategoryProjection, FutureScenario, IndicatorProjection, LeverContribution, ProjectionYear } from './futureModel.js'

export function formatIndicatorValue(value: number, indicator: FutureIndicator): string {
  return value.toLocaleString('fr-FR', {
    minimumFractionDigits: indicator.decimals,
    maximumFractionDigits: indicator.decimals,
  })
}

export function formatDelta(value: number, indicator: FutureIndicator): string {
  const sign = value > 0 ? '+' : value < 0 ? '−' : '±'
  return `${sign}${formatIndicatorValue(Math.abs(value), indicator)}`
}
