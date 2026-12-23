import type { CandidateSource } from './candidateTypes'
import type { PolicyLeverId } from './futureIndicators'

export interface CandidatePolicyLevers {
  values: Record<PolicyLeverId, number>
  notes: string
  /** Uncertainty on the net cost of the programme, in points of GDP. */
  fiscalSigma: number
  evaluation: IndependentEvaluation | null
}

/** Simulation of the same programme published by Trajectoires France, shown next to ours. */
export interface IndependentEvaluation {
  netBalance: number
  debt: number
  deficit: number
  url: string
  note?: string
}

export interface EditorialLeverDetail {
  value: number
  statement?: string
  /** Topic of a sourced position of the candidate sheet. */
  topic?: string
  /** Beginning of a sourced measure in candidateProgrammeMeasures. */
  measure?: string
  source?: CandidateSource
}

export interface CandidatePolicyLeverDetails {
  notes: string
  fiscalSigma: number
  evaluation?: IndependentEvaluation
  levers: Record<'fiscalImpulse' | 'retirementAge' | 'smicHike' | 'taxWealth' | 'educationInvestment' | 'healthInvestment' | 'prisonBuilding', EditorialLeverDetail>
}

export const candidatePolicyLeverDetails: Record<string, CandidatePolicyLeverDetails>
export function getCandidatePolicyLevers(candidateId: string): CandidatePolicyLevers | null
export const candidatesWithPolicyLevers: string[]
export const trajectoiresFranceReference: { debt: number; deficit: number; url: string }
export function europeLever(position: number): number
export function institutionsLever(proportionnelle: number, ric: number): number
