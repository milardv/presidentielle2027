import type { Candidate } from '../../../data/candidateTypes'
import { MethodDisclosure } from '../../../components/MethodDisclosure'
import { formatFrenchDate, getCandidatePartyAccentColor } from '../../candidates/shared/candidateUi'
import { POLL_AVERAGE_RULES, type PollAverage } from '../pollAverage.js'

interface PollAverageSectionProps {
  average: PollAverage
  qualification: Map<string, number>
  candidatesById: Map<string, Candidate>
}

const percent = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const whole = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })

function formatChance(value: number): string {
  if (value < 0.01) return 'moins de 1 %'
  if (value > 0.99) return 'plus de 99 %'
  return `${whole.format(value * 100)} %`
}

export function PollAverageSection({ average, qualification, candidatesById }: PollAverageSectionProps) {
  if (average.candidates.length === 0) return null
  const scaleMax = Math.ceil((Math.max(...average.candidates.map((candidate) => candidate.high)) + 2) / 5) * 5
  const position = (value: number) => `${(value / scaleMax) * 100}%`
  const contenders = average.candidates.filter((candidate) => (qualification.get(candidate.candidateId) ?? 0) >= 0.01)

  return (
    <section className="poll-average">
      <header>
        <h2>Moyenne pondérée du premier tour</h2>
        <p>
          {average.studies.length} études dont le terrain s’achève dans les {POLL_AVERAGE_RULES.windowDays} jours avant le{' '}
          {average.latestFieldworkEnd ? formatFrenchDate(average.latestFieldworkEnd) : '-'}, {whole.format(average.totalSample)} interviews. Une seule hypothèse par étude, uniquement les
          personnalités encore candidates.
        </p>
      </header>

      <ol className="poll-average-list">
        {average.candidates.map((candidate) => {
          const profile = candidatesById.get(candidate.candidateId)
          const accent = getCandidatePartyAccentColor(profile?.party ?? '')
          return (
            <li key={candidate.candidateId}>
              <span className="poll-average-name">{profile?.name ?? candidate.candidateName}</span>
              <span className="poll-average-track" aria-hidden="true">
                <span className="poll-average-range" style={{ left: position(candidate.low), width: `calc(${position(candidate.high)} - ${position(candidate.low)})`, backgroundColor: accent }} />
                <span className="poll-average-dot" style={{ left: position(candidate.averageScore), backgroundColor: accent }} />
              </span>
              <strong>{percent.format(candidate.averageScore)} %</strong>
              <span className="poll-average-detail">
                {percent.format(candidate.low)} à {percent.format(candidate.high)} selon l’étude · {candidate.pollsterCount} institut{candidate.pollsterCount > 1 ? 's' : ''}
              </span>
            </li>
          )
        })}
      </ol>
      <p className="poll-average-caption">Point : moyenne pondérée. Barre : de l’étude la plus basse à la plus haute.</p>

      <MethodDisclosure title="Comment la moyenne est calculée" formula="moyenne = Σ (score × poids) ÷ Σ poids, avec poids = √échantillon × 0,5^(âge ÷ 10 jours) ÷ nombre d’études de l’institut">
        <ul>
          <li>Dans chaque étude, seule compte l’hypothèse la plus proche de l’offre actuelle : le plus de candidats en lice, le moins de candidats retirés. Une étude à cinq hypothèses ne pèse donc pas cinq fois plus.</li>
          <li>Un sondage perd la moitié de son poids tous les {POLL_AVERAGE_RULES.halfLifeDays} jours. Un institut qui publie deux fois dans la période partage son poids entre ses deux études.</li>
          <li>Un candidat doit avoir été testé par au moins {POLL_AVERAGE_RULES.minPollsters} instituts.</li>
        </ul>
        <table>
          <thead><tr><th>Étude</th><th>Fin de terrain</th><th>Échantillon</th><th>Poids</th></tr></thead>
          <tbody>
            {average.studies.map((study) => (
              <tr key={study.id}>
                <td><a href={study.sourceUrl} target="_blank" rel="noopener noreferrer">{study.pollster}</a></td>
                <td>{formatFrenchDate(study.fieldworkEnd)}</td>
                <td>{whole.format(study.sampleSize)}</td>
                <td>{percent.format(study.share * 100)} %</td>
              </tr>
            ))}
          </tbody>
        </table>
      </MethodDisclosure>

      <div className="poll-qualification">
        <h3>Et si l’on votait aujourd’hui : qui serait au second tour ?</h3>
        <ul>
          {contenders.map((candidate) => {
            const chance = qualification.get(candidate.candidateId) ?? 0
            const profile = candidatesById.get(candidate.candidateId)
            return (
              <li key={candidate.candidateId}>
                <span>{profile?.name ?? candidate.candidateName}</span>
                <span className="poll-qualification-bar" aria-hidden="true"><span style={{ width: `${chance * 100}%`, backgroundColor: getCandidatePartyAccentColor(profile?.party ?? '') }} /></span>
                <strong>{formatChance(chance)}</strong>
              </li>
            )
          })}
        </ul>
        <p className="poll-average-caption">Fréquence de qualification dans {whole.format(POLL_AVERAGE_RULES.draws)} premiers tours simulés. Ce n’est pas une prévision du 18 avril : la campagne peut tout changer.</p>
        <MethodDisclosure title="Comment ces chances sont calculées" formula="score simulé = moyenne + aléa normal, d’écart-type √(erreur d’échantillon² + erreur des sondages²)">
          <p>
            L’erreur d’échantillon vient du nombre d’interviews. L’erreur des sondages (biais commun, électeurs indécis) est une hypothèse de la rédaction : environ 2,5 points pour un candidat à 30 %,
            2 points à 18 %, 1,6 point à 10 %. À chaque tirage, les deux premiers sont qualifiés. Les erreurs sont supposées indépendantes d’un candidat à l’autre, ce qui est une simplification.
          </p>
        </MethodDisclosure>
      </div>
    </section>
  )
}
