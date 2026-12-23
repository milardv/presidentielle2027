import type { VotingIntentPoll, PollScenario } from '../../data/pollTypes'

export interface PollAverageRules {
  windowDays: number
  halfLifeDays: number
  minPollsters: number
  systematicErrorAtHalf: number
  draws: number
}

export interface PollAverageStudy {
  id: string
  pollster: string
  fieldworkEnd: string
  sourceUrl: string
  sampleSize: number
  ageDays: number
  weight: number
  share: number
  scenario: Pick<PollScenario, 'label' | 'scores'>
}

export interface PollCandidateAverage {
  candidateId: string
  candidateName: string
  averageScore: number
  studyCount: number
  pollsterCount: number
  leaderCount: number
  low: number
  high: number
  spread: number
  effectiveSample: number
  marginOfError: number
  sigma: number
}

export interface PollAverage {
  candidates: PollCandidateAverage[]
  studies: PollAverageStudy[]
  latestFieldworkEnd: string | null
  totalSample: number
}

export const POLL_AVERAGE_RULES: PollAverageRules
export function selectReferenceScenario<T extends Pick<VotingIntentPoll, 'scenarios'>>(poll: T, isRunning: (candidateId: string) => boolean): T['scenarios'][number]
export function computePollAverage(polls: VotingIntentPoll[], isRunning: (candidateId: string) => boolean, rules?: PollAverageRules): PollAverage
export function simulateQualification(candidates: PollCandidateAverage[], rules?: PollAverageRules): Map<string, number>
