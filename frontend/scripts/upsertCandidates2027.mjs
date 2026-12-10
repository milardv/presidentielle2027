import { initializeApp } from 'firebase/app'
import { getFirebaseConfig } from './firebaseConfig.mjs'
import { doc, getDocs, collection, writeBatch, getFirestore } from 'firebase/firestore'
import { candidates2027 } from '../src/data/candidates2027.js'

const firebaseConfig = getFirebaseConfig()

const CANDIDATES_COLLECTION = 'candidates_2027'
const DRY_RUN = process.argv.includes('--dry-run')

// Empty photoUrl must not erase a Cloudinary URL already stored in Firestore.
const candidates = candidates2027.map(({ photoUrl, ...candidate }) =>
  photoUrl ? { ...candidate, photoUrl } : candidate,
)

// Interventions imported by syncCandidateInterventions live only in Firestore: keep them next to the curated ones.
function mergeInterventions(localEntries, storedEntries) {
  if (!Array.isArray(localEntries) || localEntries.length === 0) {
    return null
  }
  const localKeys = new Set(localEntries.flatMap((entry) => [entry.id, `${entry.type}:${entry.source?.url}`]))
  const imported = Array.isArray(storedEntries)
    ? storedEntries.filter((entry) => !localKeys.has(entry.id) && !localKeys.has(`${entry.type}:${entry.source?.url}`))
    : []
  return [...localEntries, ...imported].sort((first, second) =>
    String(second.source?.date ?? '').localeCompare(String(first.source?.date ?? '')),
  )
}

async function main() {
  const app = initializeApp(firebaseConfig)
  const db = getFirestore(app)
  const existingSnapshot = await getDocs(collection(db, CANDIDATES_COLLECTION))
  const existingIds = new Set(existingSnapshot.docs.map((entry) => entry.id))
  const existingInterventions = new Map(existingSnapshot.docs.map((entry) => [entry.id, entry.data().interventions]))

  console.log(`Preparing ${candidates.length} candidate documents for ${CANDIDATES_COLLECTION}.`)
  console.log(`Existing documents before upsert: ${existingSnapshot.size}`)

  for (const candidate of candidates) {
    console.log(`- ${existingIds.has(candidate.id) ? 'update' : 'create'} ${candidate.id} (${candidate.statusLabel})`)
  }

  if (DRY_RUN) {
    console.log('Dry run enabled. No data written.')
    return
  }

  const batch = writeBatch(db)
  for (const candidate of candidates) {
    const interventions = mergeInterventions(candidate.interventions, existingInterventions.get(candidate.id))
    batch.set(
      doc(db, CANDIDATES_COLLECTION, candidate.id),
      interventions ? { ...candidate, interventions } : candidate,
      { merge: true },
    )
  }

  await batch.commit()

  const updatedSnapshot = await getDocs(collection(db, CANDIDATES_COLLECTION))
  console.log(`Collection size after upsert: ${updatedSnapshot.size}`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
