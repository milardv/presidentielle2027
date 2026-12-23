interface Source {
  label: string
  url: string
  date?: string
}

export interface SponsorshipPromise {
  candidateId: string
  name: string
  count: number
  countLabel: string
  hasCount: boolean
  range?: number[]
  date: string
  note: string
  validated2022?: number
  source: Source
}

export const SPONSORSHIP_UPDATED_AT: string
export const SPONSORSHIP_THRESHOLD: number
export const sponsorshipPromises: SponsorshipPromise[]
export const sponsorshipUnknown: string[]
export const sponsorshipOtherCandidates: Array<{ name: string; party: string; source: Source }>
export const sponsorshipRules: Array<{ label: string; value: string; source: Source }>
export const sponsorshipCalendar: Array<{ event: string; date: string; earlierDate: string; note?: string; source: Source }>
export const sponsorshipElectionDate: { text: string; source: Source }
export const sponsorshipHistory: Array<{ year: number; name: string; validated: number }>
export const sponsorshipHistorySources: Record<number, string>
export const sponsorshipTotals: Array<{ year: number; total: number }>
export const sponsorshipParticipation: Array<{ year: number; share: number }>
export const mayorSurvey: {
  fieldwork: string
  sample: string
  accept: number
  refuse: number
  undecided: number
  reasons: Array<{ label: string; value: number }>
  source: Source
}
