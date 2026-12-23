import { createNormal } from '../shared/random.js'

export const POLL_AVERAGE_RULES = {
  windowDays: 30,
  halfLifeDays: 10,
  minPollsters: 2,
  // Typical gap between final polls and the result, for a candidate at 50 %; scales with √(p(1-p)).
  // Editorial assumption: about 2.5 points at 30 %, 2 at 18 %, 1.6 at 10 %.
  systematicErrorAtHalf: 2.7,
  draws: 20000,
}

const DAY_MS = 24 * 60 * 60 * 1000
const Z_95 = 1.96

function toTime(isoDate) {
  return Date.parse(`${isoDate}T12:00:00Z`)
}

// One scenario per study: the closest to the current field, i.e. the most running candidates and the fewest
// withdrawn ones. Counting every hypothesis would give more weight to the pollsters testing the most of them.
export function selectReferenceScenario(poll, isRunning) {
  let best = null
  let bestRank = -Infinity
  for (const scenario of poll.scenarios) {
    const running = scenario.scores.filter((entry) => isRunning(entry.candidateId)).length
    const rank = running - 2 * (scenario.scores.length - running)
    if (rank > bestRank) {
      best = scenario
      bestRank = rank
    }
  }
  return best
}

export function computePollAverage(polls, isRunning, rules = POLL_AVERAGE_RULES) {
  const dated = polls.filter((poll) => poll.scenarios.length > 0 && Number.isFinite(toTime(poll.fieldworkEnd)))
  if (dated.length === 0) {
    return { candidates: [], studies: [], latestFieldworkEnd: null, totalSample: 0 }
  }

  const latest = Math.max(...dated.map((poll) => toTime(poll.fieldworkEnd)))
  const recent = dated.filter((poll) => latest - toTime(poll.fieldworkEnd) <= rules.windowDays * DAY_MS)
  const pollsterCounts = new Map()
  recent.forEach((poll) => pollsterCounts.set(poll.pollster, (pollsterCounts.get(poll.pollster) ?? 0) + 1))

  const studies = recent.map((poll) => {
    const ageDays = Math.round((latest - toTime(poll.fieldworkEnd)) / DAY_MS)
    const sampleSize = poll.sampleSize > 0 ? poll.sampleSize : 1000
    const weight = (Math.sqrt(sampleSize) * 0.5 ** (ageDays / rules.halfLifeDays)) / pollsterCounts.get(poll.pollster)
    return { id: poll.id, pollster: poll.pollster, fieldworkEnd: poll.fieldworkEnd, sourceUrl: poll.sourceUrl, sampleSize, ageDays, weight, scenario: selectReferenceScenario(poll, isRunning) }
  })
  const totalWeight = studies.reduce((sum, study) => sum + study.weight, 0)
  studies.forEach((study) => {
    study.share = study.weight / totalWeight
  })

  const byCandidate = new Map()
  for (const study of studies) {
    for (const entry of study.scenario.scores) {
      if (!isRunning(entry.candidateId)) continue
      const current = byCandidate.get(entry.candidateId) ?? { candidateName: entry.candidateName, entries: [] }
      current.entries.push({ study, score: entry.score })
      byCandidate.set(entry.candidateId, current)
    }
  }

  const candidates = [...byCandidate.entries()]
    .map(([candidateId, { candidateName, entries }]) => {
      const weight = entries.reduce((sum, entry) => sum + entry.study.weight, 0)
      const averageScore = entries.reduce((sum, entry) => sum + entry.score * entry.study.weight, 0) / weight
      const spread = Math.sqrt(entries.reduce((sum, entry) => sum + entry.study.weight * (entry.score - averageScore) ** 2, 0) / weight)
      // Kish effective sample: Σ(w)² / Σ(w²/n) for a weighted mean of independent samples.
      const effectiveSample = weight ** 2 / entries.reduce((sum, entry) => sum + entry.study.weight ** 2 / entry.study.sampleSize, 0)
      const share = averageScore / 100
      const samplingError = 100 * Math.sqrt((share * (1 - share)) / effectiveSample)
      const systematicError = rules.systematicErrorAtHalf * 2 * Math.sqrt(share * (1 - share))
      return {
        candidateId,
        candidateName,
        averageScore,
        studyCount: entries.length,
        pollsterCount: new Set(entries.map((entry) => entry.study.pollster)).size,
        leaderCount: entries.filter((entry) => entry.score === Math.max(...entry.study.scenario.scores.map((score) => score.score))).length,
        low: Math.min(...entries.map((entry) => entry.score)),
        high: Math.max(...entries.map((entry) => entry.score)),
        spread,
        effectiveSample,
        marginOfError: Z_95 * samplingError,
        sigma: Math.hypot(samplingError, systematicError),
      }
    })
    .filter((candidate) => candidate.pollsterCount >= Math.min(rules.minPollsters, pollsterCounts.size))
    .sort((first, second) => second.averageScore - first.averageScore)

  return {
    candidates,
    studies: studies.sort((first, second) => second.weight - first.weight),
    latestFieldworkEnd: new Date(latest).toISOString().slice(0, 10),
    totalSample: studies.reduce((sum, study) => sum + study.sampleSize, 0),
  }
}

// Share of simulated first rounds in which each candidate finishes in the top two, if the vote took place
// on the date of the latest fieldwork.
export function simulateQualification(candidates, rules = POLL_AVERAGE_RULES) {
  if (candidates.length < 2) return new Map()
  const normal = createNormal(20270418)
  const qualified = new Array(candidates.length).fill(0)
  for (let draw = 0; draw < rules.draws; draw += 1) {
    let first = -1
    let second = -1
    let firstScore = -Infinity
    let secondScore = -Infinity
    for (let index = 0; index < candidates.length; index += 1) {
      const score = candidates[index].averageScore + normal() * candidates[index].sigma
      if (score > firstScore) {
        second = first
        secondScore = firstScore
        first = index
        firstScore = score
      } else if (score > secondScore) {
        second = index
        secondScore = score
      }
    }
    qualified[first] += 1
    qualified[second] += 1
  }
  return new Map(candidates.map((candidate, index) => [candidate.candidateId, qualified[index] / rules.draws]))
}
