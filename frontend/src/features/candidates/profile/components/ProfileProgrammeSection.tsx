import { ArrowRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { candidateProgrammeMeasures, type ProgrammeMeasure } from '../../../../data/candidateProgrammeMeasures.js'
import { formatFrenchDate } from '../../shared/candidateUi'
import { ProfileSectionHeading } from './ProfileSectionHeading'

interface ProfileProgrammeSectionProps {
  candidateId: string
  isRunning: boolean
}

function groupByTheme(measures: ProgrammeMeasure[]): Array<[string, ProgrammeMeasure[]]> {
  const groups = new Map<string, ProgrammeMeasure[]>()
  measures.forEach((measure) => groups.set(measure.theme, [...(groups.get(measure.theme) ?? []), measure]))
  return [...groups]
}

export function ProfileProgrammeSection({ candidateId, isRunning }: ProfileProgrammeSectionProps) {
  const sheet = candidateProgrammeMeasures[candidateId]
  const measures = sheet?.measures ?? []
  if (!sheet || (measures.length === 0 && !sheet.notes)) return null
  const costed = measures.filter((measure) => measure.cost).length

  return (
    <section id="programme" className="programme-sheet scroll-mt-40">
      <ProfileSectionHeading icon="list_alt" title="Programme : mesures et chiffres" />
      {sheet.notes ? <p className="programme-notes">{sheet.notes}</p> : null}

      {measures.length > 0 ? (
        <>
          <p className="programme-count">
            {measures.length} mesure{measures.length > 1 ? 's' : ''} relevée{measures.length > 1 ? 's' : ''}, {costed === 0 ? 'aucun coût publié' : `${costed} avec un coût ou un effet publié`}. Sans chiffrage lu, la case reste vide : la rédaction n’estime rien ici.
          </p>
          <dl className="programme-themes">
            {groupByTheme(measures).map(([theme, entries]) => (
              <div key={theme}>
                <dt>{theme}</dt>
                {entries.map((entry) => (
                  <dd key={entry.measure}>
                    <p className="programme-measure">
                      {entry.measure}
                      {entry.figure ? <strong>{entry.figure}</strong> : null}
                    </p>
                    {entry.cost ? <p className="programme-cost">Coût ou effet : {entry.cost}</p> : null}
                    <a href={entry.source.url} target="_blank" rel="noopener noreferrer">
                      {entry.source.label}, {formatFrenchDate(entry.source.date)} <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </>
      ) : null}

      {isRunning ? (
        <p className="programme-links">
          <Link to={`/candidats/${candidateId}/france-2032`}>Voir l’effet estimé d’ici 2032 <ArrowRight size={14} aria-hidden="true" /></Link>
          <Link to="/effets-de-bord">Comprendre les effets de bord <ArrowRight size={14} aria-hidden="true" /></Link>
        </p>
      ) : null}
    </section>
  )
}
