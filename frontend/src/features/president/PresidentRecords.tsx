import { eventKinds, previousTerms, scenarioTermEvents, type TermRecord } from './presidents'
import { ratingLabel, type Scenario, type Snapshot } from './simulation'

const nf = (digits: number) => new Intl.NumberFormat('fr-FR', { minimumFractionDigits: digits, maximumFractionDigits: digits })
const pct = (value: number, digits = 1) => `${nf(digits).format(value)} %`

function Change({ pair, digits = 0, suffix = ' %' }: { pair: [number, number]; digits?: number; suffix?: string }) {
  const [from, to] = pair
  const diff = to - from
  const tone = Math.abs(diff) < 0.05 ? '' : diff > 0 ? 'is-bad' : 'is-good'
  return <dd><span>{nf(digits).format(from)} → </span><b className={tone}>{nf(digits).format(to)}{suffix}</b></dd>
}

function simulatedTerm(path: Snapshot[], scenario: Scenario): TermRecord {
  const first = path[0]
  const last = path[path.length - 1]
  const growth = path.slice(1).reduce((sum, s) => sum + s.growth, 0) / Math.max(1, path.length - 1)
  const peak = path.reduce((best, s) => (s.inflation > best.inflation ? s : best), first)
  const peakYear = String(2027 + Math.floor((peak.q + 1) / 4))
  const lastYear = 2027 + Math.floor((last.q + 1) / 4)
  return {
    id: 'vous',
    president: 'Vous (simulation)',
    period: `2027-${lastYear}`,
    ongoing: path.length <= 20,
    growth,
    debt: [first.debtRatio, last.debtRatio],
    deficit: last.deficit,
    unemployment: [first.unemployment, last.unemployment],
    inflationPeak: [peak.inflation, peakYear],
    poverty: [first.poverty, last.poverty],
    homeless: `≈ ${nf(0).format(Math.round(last.homeless) * 1000)}`,
    rating: ratingLabel(last.rating),
    events: (scenarioTermEvents[scenario] ?? []).filter((e) => Number(e.year) <= lastYear),
  }
}

function TermCard({ term, mine }: { term: TermRecord; mine?: boolean }) {
  return (
    <article className={`mp-term ${mine ? 'is-mine' : ''}`}>
      <header>
        <span>{term.period}{term.ongoing ? ' · en cours' : ''}</span>
        <h3>{term.president}</h3>
      </header>
      <dl>
        <div><dt>Croissance moyenne</dt><dd><b>{pct(term.growth)}</b> / an</dd></div>
        <div><dt>Dette publique</dt><Change pair={term.debt} suffix=" % PIB" /></div>
        <div><dt>Déficit en fin de mandat</dt><dd><b>{pct(term.deficit)}</b> PIB</dd></div>
        <div><dt>Chômage</dt><Change pair={term.unemployment} digits={1} /></div>
        <div><dt>Pic d’inflation</dt><dd><b>{pct(term.inflationPeak[0])}</b> en {term.inflationPeak[1]}</dd></div>
        <div><dt>Pauvreté</dt>{term.poverty ? <Change pair={term.poverty} digits={1} /> : <dd>non comparable</dd>}</div>
        <div><dt>Sans-domicile</dt><dd>{term.homeless ?? 'non mesuré'}</dd></div>
        <div><dt>Note S&amp;P</dt><dd><b>{term.rating}</b></dd></div>
      </dl>
      {term.events.length > 0 && (
        <ul className="mp-term-events">
          {term.events.map((event) => (
            <li key={`${event.year}-${event.text}`}>
              <span className={`mp-event mp-event-${event.kind}`}>{eventKinds[event.kind]}</span>
              <span><time>{event.year}</time> {event.text}</span>
            </li>
          ))}
        </ul>
      )}
      {mine && term.events.length === 0 && <p className="mp-term-quiet">Aucun choc mondial dans ce contexte.</p>}
    </article>
  )
}

export function PresidentRecords({ path, scenario }: { path: Snapshot[]; scenario: Scenario }) {
  const terms = [...previousTerms].reverse()
  return (
    <section className="mp-section mp-records" id="bilans">
      <header className="mp-section-head">
        <h2>Les bilans de vos prédécesseurs</h2>
        <p>Chaque président a hérité d’un pays et affronté des événements qu’il n’avait pas choisis : guerres, pandémie, crises financières, attentats. Comparez avec votre propre mandat. Chiffres arrondis : Insee (comptes nationaux, enquête Emploi, revenus fiscaux et sociaux), Standard &amp; Poor’s, Fondation pour le logement des défavorisés ; séries de pauvreté et de sans-abrisme à méthodes changeantes.</p>
      </header>
      <div className="mp-terms">
        {path.length > 1 && <TermCard term={simulatedTerm(path, scenario)} mine />}
        {terms.map((term) => <TermCard key={term.id} term={term} />)}
      </div>
    </section>
  )
}
