import { ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AppSiteHeader } from '../components/AppSiteHeader'
import { MethodDisclosure } from '../components/MethodDisclosure'
import { getCandidate2027ById } from '../data/candidates2027.js'
import {
  SPONSORSHIP_THRESHOLD,
  SPONSORSHIP_UPDATED_AT,
  mayorSurvey,
  sponsorshipCalendar,
  sponsorshipElectionDate,
  sponsorshipHistory,
  sponsorshipHistorySources,
  sponsorshipOtherCandidates,
  sponsorshipParticipation,
  sponsorshipPromises,
  sponsorshipRules,
  sponsorshipTotals,
  sponsorshipUnknown,
} from '../data/sponsorships.js'
import { HomeDesktopFooter } from '../features/candidates/home/components/HomeDesktopFooter'
import { HomeMobileNav } from '../features/candidates/home/components/HomeMobileNav'
import { formatFrenchDate } from '../features/candidates/shared/candidateUi'
import { sponsorshipsRouteSeo } from '../seo/appRoutesSeo.js'
import { SeoHead } from '../seo/SeoHead'

const SCALE_MAX = 950
const share = (count: number) => `${(Math.min(count, SCALE_MAX) / SCALE_MAX) * 100}%`
const SURVEY = [
  { key: 'accept', label: 'accepteraient de parrainer', value: mayorSurvey.accept },
  { key: 'undecided', label: 'hésitent', value: mayorSurvey.undecided },
  { key: 'refuse', label: 'refuseraient', value: mayorSurvey.refuse },
] as const
const percent = (value: number) => `${value.toLocaleString('fr-FR')} %`

function SourceLink({ source }: { source: { label: string; url: string } }) {
  return (
    <a href={source.url} target="_blank" rel="noopener noreferrer" className="decryptage-source">
      {source.label} <ExternalLink size={11} aria-hidden="true" />
    </a>
  )
}

function CandidateName({ id, name }: { id: string; name: string }) {
  return getCandidate2027ById(id) ? <Link to={`/candidats/${id}`}>{name}</Link> : <span>{name}</span>
}

function PromiseChart() {
  return (
    <ul className="sponsor-chart">
      <li className="sponsor-chart-axis" aria-hidden="true">
        <span />
        <span className="sponsor-track">
          <span style={{ left: share(SPONSORSHIP_THRESHOLD) }}>500 requis</span>
        </span>
        <span />
      </li>
      {sponsorshipPromises.map((entry) => (
        <li key={entry.candidateId}>
          <span className="sponsor-name">
            <CandidateName id={entry.candidateId} name={entry.name} />
            <small>{formatFrenchDate(entry.date)}</small>
          </span>
          <span className="sponsor-track" title={`${entry.name} : ${entry.countLabel}${entry.validated2022 ? ` ; ${entry.validated2022} validés en 2022` : ''}`}>
            <span className="sponsor-threshold" style={{ left: share(SPONSORSHIP_THRESHOLD) }} />
            {entry.hasCount ? <span className="sponsor-bar" style={{ width: share(entry.range?.[0] ?? entry.count) }} /> : null}
            {entry.range ? <span className="sponsor-bar is-range" style={{ left: share(entry.range[0]), width: share(entry.range[1] - entry.range[0]) }} /> : null}
            {entry.validated2022 ? <span className="sponsor-past" style={{ left: share(entry.validated2022) }} /> : null}
          </span>
          <strong>{entry.countLabel}</strong>
          <p>
            {entry.note} <SourceLink source={entry.source} />
          </p>
        </li>
      ))}
    </ul>
  )
}

function HistoryTable({ year }: { year: number }) {
  const total = sponsorshipTotals.find((entry) => entry.year === year)?.total
  return (
    <div>
      <h3>{year}</h3>
      <ul className="sponsor-history">
        {sponsorshipHistory
          .filter((entry) => entry.year === year && entry.validated >= 100)
          .map((entry) => (
            <li key={entry.name} className={entry.validated >= SPONSORSHIP_THRESHOLD ? undefined : 'is-below'}>
              <span>{entry.name}</span>
              <span className="sponsor-history-track" aria-hidden="true">
                <span style={{ width: `${(entry.validated / 3635) * 100}%` }} />
              </span>
              <strong>{entry.validated.toLocaleString('fr-FR')}</strong>
            </li>
          ))}
      </ul>
      <p>
        {total?.toLocaleString('fr-FR')} parrainages validés au total. <SourceLink source={{ label: `Conseil constitutionnel, fichier ${year}`, url: sponsorshipHistorySources[year] }} />
      </p>
    </div>
  )
}

export default function Sponsorships() {
  return (
    <div className="edition-page relative min-h-screen bg-background-light font-display text-slate-900">
      <SeoHead
        title={sponsorshipsRouteSeo.title}
        description={sponsorshipsRouteSeo.description}
        path={sponsorshipsRouteSeo.path}
        keywords={sponsorshipsRouteSeo.keywords}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: sponsorshipsRouteSeo.title,
          description: sponsorshipsRouteSeo.description,
          inLanguage: 'fr-FR',
          dateModified: SPONSORSHIP_UPDATED_AT,
        }}
      />
      <AppSiteHeader containerClassName="w-full" />

      <main className="edition-main decryptage-main">
        <header className="decryptage-intro">
          <h1>Qui aura ses 500 parrainages ?</h1>
          <p>
            Sans 500 signatures d’élus, pas de bulletin de vote. La collecte officielle n’a pas commencé : les nombres affichés ici sont des promesses déclarées par les équipes, qu’aucune autorité n’a vérifiées.
          </p>
        </header>

        <section className="decryptage-panel">
          <h2>Où en sont les promesses</h2>
          <p>Dernier chiffre donné par chaque candidat ou son équipe. Le trait noir rappelle les parrainages validés en 2022, pour ceux qui étaient déjà candidats.</p>
          <PromiseChart />
          <p className="impression-legend">
            <span className="sponsor-key" /> promesses déclarées <span className="sponsor-key is-range" /> fourchette annoncée <span className="sponsor-key is-past" /> validés en 2022
          </p>
          <div className="sponsor-unknown">
            <h3>Aucun chiffre publié</h3>
            <p>
              {sponsorshipUnknown.map((id, index) => (
                <span key={id}>
                  {index > 0 ? ', ' : ''}
                  <Link to={`/candidats/${id}`}>{getCandidate2027ById(id)?.name}</Link>
                </span>
              ))}
              . Une absence de chiffre n’indique pas une difficulté : les candidats soutenus par un parti riche en élus communiquent rarement sur ce sujet.
            </p>
            <h3>Autres candidatures déclarées</h3>
            <ul>
              {sponsorshipOtherCandidates.map((entry) => (
                <li key={entry.name}>
                  {entry.name} ({entry.party}) <SourceLink source={entry.source} />
                </li>
              ))}
            </ul>
          </div>
          <MethodDisclosure title="Comment lire ces nombres">
            <p>
              Une promesse peut être retirée, donnée à deux candidats ou ne jamais être envoyée. Quand la source parle de « la moitié », la barre s’arrête à 250. Les dates diffèrent d’un candidat à l’autre : la comparaison donne un ordre de grandeur. Le
              Conseil constitutionnel publiera les noms des signataires au moins deux fois par semaine une fois la collecte ouverte ; cette page reprendra alors les chiffres validés.
            </p>
          </MethodDisclosure>
        </section>

        <section className="decryptage-panel">
          <h2>Les dates à retenir</h2>
          <p>
            {sponsorshipElectionDate.text} <SourceLink source={sponsorshipElectionDate.source} />
          </p>
          <div className="decryptage-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Étape</th>
                  <th scope="col">Calendrier actuel</th>
                  <th scope="col">Si le vote est avancé</th>
                </tr>
              </thead>
              <tbody>
                {sponsorshipCalendar.map((entry) => (
                  <tr key={entry.event}>
                    <th scope="row">
                      {entry.event}
                      {entry.note ? <small>{entry.note}</small> : null}
                    </th>
                    <td>{formatFrenchDate(entry.date)}</td>
                    <td>{formatFrenchDate(entry.earlierDate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <SourceLink source={sponsorshipCalendar[1].source} />
        </section>

        <section className="decryptage-panel">
          <h2>Près d’un maire sur deux compte refuser</h2>
          <div className="survey-bar" role="img" aria-label={SURVEY.map((entry) => `${percent(entry.value)} ${entry.label}`).join(', ')}>
            {SURVEY.map((entry) => (
              <span key={entry.key} className={`is-${entry.key}`} style={{ flexGrow: entry.value }} />
            ))}
          </div>
          <ul className="survey-labels">
            {SURVEY.map((entry) => (
              <li key={entry.key}>
                <span className={`survey-key is-${entry.key}`} />
                <strong>{percent(entry.value)}</strong> {entry.label}
              </li>
            ))}
          </ul>
          <p>Raisons données par ceux qui refusent : {mayorSurvey.reasons.map((entry) => `${entry.label.toLowerCase()} (${entry.value} %)`).join(', ')}.</p>
          <p>
            Enquête menée du {mayorSurvey.fieldwork}. {mayorSurvey.sample}. <SourceLink source={mayorSurvey.source} />
          </p>
          <p>
            La part des élus qui parrainent recule : {sponsorshipParticipation.map((entry) => `${entry.share} % en ${entry.year}`).join(', ')}. <SourceLink source={{ label: 'LCP', url: 'https://lcp.fr/actualites/presidentielle-2027-pourquoi-autant-de-maires-refusent-de-donner-leur-parrainage-a-un' }} />
          </p>
        </section>

        <section className="decryptage-panel">
          <h2>Ce que montrent 2017 et 2022</h2>
          <p>Les grands partis dépassent largement le seuil, les autres l’atteignent de peu. Candidats ayant reçu au moins 100 parrainages.</p>
          <div className="sponsor-history-columns">
            <HistoryTable year={2022} />
            <HistoryTable year={2017} />
          </div>
        </section>

        <section className="decryptage-panel">
          <h2>Les règles</h2>
          <dl className="sponsor-rules">
            {sponsorshipRules.map((rule) => (
              <div key={rule.label}>
                <dt>{rule.label}</dt>
                <dd>
                  {rule.value}. <SourceLink source={rule.source} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <p className="decryptage-next">Mis à jour le {formatFrenchDate(SPONSORSHIP_UPDATED_AT)}.</p>
      </main>

      <HomeMobileNav />
      <HomeDesktopFooter />
    </div>
  )
}
