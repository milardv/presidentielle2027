import type { CandidateSource } from './candidateTypes'

export type EffectDirection = 1 | 0 | -1

export interface SideEffect {
  label: string
  magnitude: string
  period: number
  direction: EffectDirection
  weight: number
  hidden: boolean
  winners?: string
  losers?: string
  calculation?: string
  sources: Array<Pick<CandidateSource, 'label' | 'url'> & { date?: string }>
}

export interface SideEffectSupporter {
  candidateId: string
  position: string
  measure?: string
  source?: { label: string; url: string; date?: string }
}

export interface SideEffectMeasure {
  id: string
  theme: string
  shortTitle: string
  title: string
  promise: string
  headlineGain: string
  effects: SideEffect[]
  arguments: string[]
  conditions: string[]
  consensus: 'faible' | 'moyen' | 'fort'
  verdict: string
  verdictReason: string
  supporters: SideEffectSupporter[]
}

export interface SideEffectBalance {
  count: number
  favourable: number
  unfavourable: number
  disputed: number
  score: number
  low: number
  high: number
}

export const SIDE_EFFECTS_UPDATED_AT: string
export const sideEffectPeriods: Array<{ id: number; label: string; long: string }>
export const sideEffectMeasures: SideEffectMeasure[]
export function sideEffectBalance(measure: SideEffectMeasure, period: number): SideEffectBalance
export function getSupporterSource(supporter: SideEffectSupporter): { label: string; url: string; date?: string } | null
