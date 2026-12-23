import type { LeverEvidence } from '../../data/candidateLeverEvidence'
import type { CandidatePolicyLevers } from '../../data/candidatePolicyLevers'
import type { FutureCategory, FutureEffect, FutureIndicator, PolicyLeverId } from '../../data/futureIndicators'

export type FutureScenario = 'full' | 'negotiated'

export interface LeverContribution {
  lever: PolicyLeverId
  label: string
  unit: string
  value: number
  contribution: number
  effect: FutureEffect | null
}

export interface ProjectionYear {
  year: number
  trend: number
  median: number
  p10: number
  p90: number
}

export interface IndicatorProjection {
  indicator: FutureIndicator
  channel: 'macro' | 'mixed' | 'direct'
  today: number
  trend: number
  median: number
  p10: number
  p90: number
  path: ProjectionYear[]
  deltaVsTrend: number
  deltaVsToday: number
  probabilityBetter: number | null
  isVisible: boolean
  improvesVsTrend: boolean | null
  contributions: LeverContribution[]
  interaction: number
}

export interface CategoryProjection {
  category: FutureCategory
  projections: IndicatorProjection[]
  improving: number
  worsening: number
}

export interface MacroYear {
  year: number
  outputGap: number
  marketRate: number
  referenceMarketRate: number
  interest: number
  referenceInterest: number
}

export interface CandidateFutureModel {
  levers: CandidatePolicyLevers
  appliedValues: Record<PolicyLeverId, number>
  scenario: FutureScenario
  evidence: Partial<Record<PolicyLeverId, LeverEvidence>>
  categories: CategoryProjection[]
  macro: MacroYear[]
  improving: number
  worsening: number
  neutral: number
}

export const FUTURE_DRAWS: number
export const VERDICT_CONFIDENCE: number
export function buildCandidateFutureModel(candidateId: string, scenario?: FutureScenario): CandidateFutureModel | null

export function formatLeverValue(value: number, unit: string): string
