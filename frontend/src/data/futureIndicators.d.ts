import type { CandidateSource } from './candidateTypes'

export type PolicyLeverId =
  | 'fiscalImpulse'
  | 'retirementAge'
  | 'smicHike'
  | 'taxWealth'
  | 'educationInvestment'
  | 'healthInvestment'
  | 'prisonBuilding'
  | 'immigrationRestriction'
  | 'justiceRepressive'
  | 'ecologyIntensity'
  | 'nuclearRelaunch'
  | 'institutionsReform'
  | 'europeExit'

export interface PolicyLeverDefinition {
  label: string
  unit: string
  description: string
  kind: 'editorial' | 'quiz' | 'derived'
  question?: string
}

export interface FutureCategory {
  id: string
  label: string
  icon: string
}

export interface FutureEffect {
  lever: PolicyLeverId
  perUnit: number
  sigma: number
  /** Lever value from which the effect becomes more than proportional. */
  convexAt?: number
  /** Keys of literatureSources giving the order of magnitude of the elasticity. */
  refs: string[]
  note: string
}

export interface LiteratureSource {
  label: string
  url: string
}

export interface FutureIndicator {
  id: string
  category: string
  label: string
  unit: string
  decimals: number
  higherIsBetter: boolean
  bounds: [number, number]
  baseline: { value: number; date: string; label: string; source: CandidateSource }
  history: Array<{ year: number; value: number }>
  trend: { value: number; sigma: number; rationale: string; path?: Record<number, number>; from?: number; source?: CandidateSource }
  channels?: Partial<Record<'unemployment' | 'output', { perUnit: number; sigma: number; note: string }>>
  effects: FutureEffect[]
}

export interface LeverDynamics {
  /** Share of the measure in force each year from 2027 to 2032. */
  ramp: number[]
  rampNote: string
  feasibility: { share: number; reason: string }
}

export interface MacroParameter {
  value: number
  sigma: number
  min?: number
  label: string
  note: string
  refs: string[]
}

export const FUTURE_HORIZON_YEAR: number
export const FUTURE_YEARS: number[]
export const FUTURE_MODEL_UPDATED_AT: string
export const literatureSources: Record<string, LiteratureSource>
export const policyLevers: Record<PolicyLeverId, PolicyLeverDefinition>
export const futureCategories: FutureCategory[]
export const futureIndicators: FutureIndicator[]
export function getFutureIndicatorById(indicatorId: string): FutureIndicator | null
export const leverDynamics: Record<PolicyLeverId, LeverDynamics>
export const macroModel: {
  parameters: Record<string, MacroParameter>
  multiplierProfile: number[]
  outputEffects: Array<{ lever: PolicyLeverId; perUnit: number; sigma: number; labourSupply?: boolean; budgetNeutral?: boolean; refs: string[]; note: string }>
  trend: { debt2026: number; effectiveRate2026: number; marketRate: number[]; growth: number[]; inflation: number; stockFlow: number }
  debtMaturityYears: number
  europeRiskPremium: number
  cycle: { persistence: number; sigma: number }
}
