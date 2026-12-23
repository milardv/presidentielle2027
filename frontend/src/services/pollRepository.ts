import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import pollsSnapshot from '../data/pollsSnapshot.json'
import { db } from '../firebase'
import type { VotingIntentPoll } from '../data/pollTypes'
import { parseVotingIntentPoll } from './pollParsers'

const POLLS_COLLECTION = 'polls_2027'

const snapshotPolls: VotingIntentPoll[] = pollsSnapshot.firstRound.studies.map((study) => ({
  ...study,
  sourceLabel: study.pollster,
  scenarios: study.scenarios.map((scenario, index) => ({
    id: `scenario-${index + 1}`,
    label: scenario.label,
    scores: scenario.scores,
    leader: scenario.scores[0] ?? null,
    runnerUp: scenario.scores[1] ?? null,
  })),
  dataLastUpdated: pollsSnapshot.generatedAt,
}))

// Firestore holds the full history, the snapshot shipped with the site holds the latest weeks.
export async function getVotingIntentPolls(): Promise<VotingIntentPoll[]> {
  const merged = new Map(snapshotPolls.map((poll) => [poll.id, poll]))

  try {
    const snapshot = await getDocs(query(collection(db, POLLS_COLLECTION), orderBy('fieldworkEnd', 'desc')))
    for (const entry of snapshot.docs) {
      const poll = parseVotingIntentPoll(entry.id, entry.data())
      if (poll && (poll.dataLastUpdated ?? '') >= (merged.get(poll.id)?.dataLastUpdated ?? '')) {
        merged.set(poll.id, poll)
      }
    }
  } catch (error) {
    console.warn('Firestore unavailable, serving the latest polls only.', error)
  }

  return [...merged.values()].sort((first, second) => second.fieldworkEnd.localeCompare(first.fieldworkEnd))
}
