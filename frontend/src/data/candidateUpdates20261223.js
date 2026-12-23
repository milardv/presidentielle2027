import { candidateUpdates20261223 } from './candidateUpdates20261223Data.js'

const UPDATE_DATE = '2026-12-23'

// Positions documentées plus tôt et devenues inexactes depuis.
const outdatedTopics = {
  'bernard-cazeneuve': ['Candidature hors primaire'],
  'bruno-retailleau': ['Primaire des démocrates'],
  'david-lisnard': ['Désignation à droite'],
  'edouard-philippe': ['Primaire des démocrates'],
  'gabriel-attal': ['Primaire des démocrates'],
  'marine-tondelier': ['Candidature en suspens'],
}

function bySourceUrl(entries) {
  return [...new Map(entries.map((entry) => [entry.url, entry])).values()]
}

function insertBeforeMethodNote(paragraphs, additions) {
  const methodIndex = paragraphs.findIndex((paragraph) => paragraph.startsWith('Sources et méthode'))
  return methodIndex === -1
    ? [...paragraphs, ...additions]
    : [...paragraphs.slice(0, methodIndex), ...additions, ...paragraphs.slice(methodIndex)]
}

function mergePositions(candidate, additions) {
  const replaced = new Set([...additions.map((position) => position.topic), ...(outdatedTopics[candidate.id] ?? [])])
  return [...additions, ...candidate.keyPositions.filter((position) => !replaced.has(position.topic))]
}

export function applyCandidateUpdates20261223(candidate) {
  const update = candidateUpdates20261223[candidate.id]
  if (!update) {
    return candidate
  }

  const { biography = [], timeline = [], interventions = [], keyPositions = [], sources = [], ...fields } = update
  const known = new Set(timeline.map((event) => `${event.date}:${event.title}`))
  const interventionIds = new Set(interventions.map((entry) => entry.id))

  return {
    ...candidate,
    ...fields,
    biography: insertBeforeMethodNote(candidate.biography, biography),
    keyPositions: mergePositions(candidate, keyPositions),
    timeline: [...candidate.timeline.filter((event) => !known.has(`${event.date}:${event.title}`)), ...timeline].sort((first, second) => first.date.localeCompare(second.date)),
    interventions: [...interventions, ...(candidate.interventions ?? []).filter((entry) => !interventionIds.has(entry.id))],
    sources: bySourceUrl([...candidate.sources, ...sources]),
    dataLastUpdated: UPDATE_DATE,
  }
}
