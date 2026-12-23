import type { CandidateSource } from './candidateTypes'

export interface ProgrammeMeasure {
  theme: string
  measure: string
  figure?: string
  /** Published costing and who published it, when one exists. */
  cost?: string
  source: CandidateSource
}

export interface ProgrammeSheet {
  retirementAge?: number
  notes?: string
  measures?: ProgrammeMeasure[]
}

export const candidateProgrammeMeasures: Record<string, ProgrammeSheet>
