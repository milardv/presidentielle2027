import { useEffect, useMemo, useState } from 'react'
import type { VotingIntentPoll } from '../../../data/pollTypes'
import { getVotingIntentPolls } from '../../../services/pollRepository'

interface UsePollsResult {
  polls: VotingIntentPoll[]
  isLoading: boolean
  loadError: string | null
  dataLastUpdated: string | null
}

export function usePolls(): UsePollsResult {
  const [polls, setPolls] = useState<VotingIntentPoll[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true

    void getVotingIntentPolls().then((entries) => {
      if (active) {
        setPolls(entries)
        setIsLoading(false)
      }
    })

    return () => {
      active = false
    }
  }, [])

  const dataLastUpdated = useMemo(
    () => polls.reduce<string | null>((latest, poll) => (poll.dataLastUpdated && poll.dataLastUpdated > (latest ?? '') ? poll.dataLastUpdated : latest), null),
    [polls],
  )

  return { polls, isLoading, loadError: !isLoading && polls.length === 0 ? 'Impossible de lire les sondages.' : null, dataLastUpdated }
}
