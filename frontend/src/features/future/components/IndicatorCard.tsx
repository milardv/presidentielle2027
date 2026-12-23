import { ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { MethodDisclosure } from '../../../components/MethodDisclosure'
import type { LeverEvidence } from '../../../data/candidateLeverEvidence.js'
import { FUTURE_HORIZON_YEAR, leverDynamics, literatureSources, macroModel, type PolicyLeverId } from '../../../data/futureIndicators.js'
import { FUTURE_DRAWS, formatDelta, formatIndicatorValue, type IndicatorProjection } from '../futureEngine'
import { formatLeverValue } from '../futureModel.js'
import { FutureFanChart } from './FutureFanChart'

interface IndicatorCardProps {
  projection: IndicatorProjection
  accent: string
  evidence: Partial<Record<PolicyLeverId, LeverEvidence>>
}

const INDICATOR_FORMULAS: Record<string, string> = {
  chomage: 'chômage = tendance − coefficient d’Okun × écart d’activité + effets directs (SMIC, retraites, Europe)',
  croissance: 'croissance = tendance + variation annuelle de l’écart d’activité, en moyenne 2028-2032',
  deficit: 'déficit = tendance + mesures nouvelles − 0,63 × écart d’activité + supplément d’intérêts',
  dette: 'dette(t) = dette(t−1) ÷ (1 + croissance en valeur) + déficit(t)',
}

const DEFAULT_FORMULA = 'valeur 2032 = tendance + Σ (levier × effet par unité × montée en charge) + effet du chômage et de l’activité'

function Verdict({ projection }: { projection: IndicatorProjection }) {
  const { improvesVsTrend, probabilityBetter, indicator, deltaVsTrend, isVisible } = projection
  if (!isVisible || probabilityBetter === null) {
    return <p className="future-verdict">Pas d’écart mesurable avec la tendance.</p>
  }
  const chance = Math.round(probabilityBetter * 100)
  const tone = improvesVsTrend === null ? '' : improvesVsTrend ? 'is-better' : 'is-worse'
  const label = improvesVsTrend === null ? 'Issue incertaine' : improvesVsTrend ? 'Mieux que sans changement' : 'Moins bien que sans changement'
  return (
    <p className={`future-verdict ${tone}`}>
      <strong>{improvesVsTrend === null ? '≈' : improvesVsTrend ? '▲' : '▼'} {label}</strong> {formatDelta(deltaVsTrend, indicator)} · favorable dans {chance < 5 ? 'moins de 5' : chance > 95 ? 'plus de 95' : chance} % des simulations
    </p>
  )
}

function SourceLinks({ refs }: { refs: string[] }) {
  return (
    <>
      {refs.map((key) => {
        const reference = literatureSources[key]
        return reference ? (
          <span key={key}>
            {' '}
            <a href={reference.url} target="_blank" rel="noopener noreferrer">
              {reference.label} <ExternalLink size={11} aria-hidden="true" />
            </a>
          </span>
        ) : null
      })}
    </>
  )
}

export function IndicatorCard({ projection, accent, evidence }: IndicatorCardProps) {
  const { indicator, contributions } = projection
  const drivers = contributions.filter((entry) => Math.abs(entry.contribution) >= 10 ** -indicator.decimals / 2)
  const largest = Math.max(...drivers.map((entry) => Math.abs(entry.contribution)), 0)

  return (
    <article className="future-indicator">
      <header>
        <h3>{indicator.label}</h3>
        <p>{indicator.unit}</p>
      </header>

      <dl className="future-figures">
        <div>
          <dt>Aujourd’hui</dt>
          <dd>{formatIndicatorValue(projection.today, indicator)}</dd>
          <dd className="future-figures-note">{indicator.baseline.label}</dd>
        </div>
        <div>
          <dt>Sans changement</dt>
          <dd>{formatIndicatorValue(projection.trend, indicator)}</dd>
          <dd className="future-figures-note">en {FUTURE_HORIZON_YEAR}</dd>
        </div>
        <div className="is-main">
          <dt>Avec ce programme</dt>
          <dd>{formatIndicatorValue(projection.median, indicator)}</dd>
          <dd className="future-figures-note">
            de {formatIndicatorValue(projection.p10, indicator)} à {formatIndicatorValue(projection.p90, indicator)}
          </dd>
        </div>
      </dl>
      <Verdict projection={projection} />
      <FutureFanChart projection={projection} accent={accent} />

      {drivers.length > 0 ? (
        <div className="future-drivers">
          <h4>Ce qui explique l’écart</h4>
          <ul>
            {drivers.slice(0, 5).map((entry) => {
              const good = entry.contribution > 0 === indicator.higherIsBetter
              return (
                <li key={entry.lever}>
                  <span>{entry.label}</span>
                  <span className="future-driver-track" aria-hidden="true">
                    <span className={good ? 'is-better' : 'is-worse'} style={{ width: `${(Math.abs(entry.contribution) / largest) * 100}%` }} />
                  </span>
                  <strong>{good ? '▲' : '▼'} {formatDelta(entry.contribution, indicator)}</strong>
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}

      <MethodDisclosure formula={INDICATOR_FORMULAS[indicator.id] ?? DEFAULT_FORMULA}>
        <h5>1. Point de départ</h5>
        <p>
          {formatIndicatorValue(indicator.baseline.value, indicator)} {indicator.unit} ({indicator.baseline.label}).{' '}
          <a href={indicator.baseline.source.url} target="_blank" rel="noopener noreferrer">
            {indicator.baseline.source.label} <ExternalLink size={11} aria-hidden="true" />
          </a>
        </p>

        <h5>2. Sans changement de politique</h5>
        <p>
          {formatIndicatorValue(projection.trend, indicator)} en {FUTURE_HORIZON_YEAR}. {indicator.trend.rationale}{' '}
          {indicator.trend.source ? (
            <a href={indicator.trend.source.url} target="_blank" rel="noopener noreferrer">
              {indicator.trend.source.label} <ExternalLink size={11} aria-hidden="true" />
            </a>
          ) : null}
        </p>

        <h5>3. Mesures du programme et effet retenu</h5>
        {contributions.length > 0 ? (
          <ul className="future-method-levers">
            {contributions.map((entry) => {
              const proof = evidence[entry.lever]
              return (
                <li key={entry.lever}>
                  <strong>{entry.label} : {formatLeverValue(entry.value, entry.unit)} → {formatDelta(entry.contribution, indicator)}</strong>
                  {proof ? (
                    <p>
                      {proof.statement}{' '}
                      {proof.source ? (
                        <a href={proof.source.url} target="_blank" rel="noopener noreferrer">
                          {proof.source.label} <ExternalLink size={11} aria-hidden="true" />
                        </a>
                      ) : (
                        <Link to={proof.fichePath}>Lecture de la rédaction, voir la fiche</Link>
                      )}
                    </p>
                  ) : null}
                  {entry.effect ? (
                    <p>
                      Effet direct : {formatDelta(entry.effect.perUnit, { ...indicator, decimals: Math.max(2, indicator.decimals) })} par unité (± {formatIndicatorValue(entry.effect.sigma, { ...indicator, decimals: Math.max(2, indicator.decimals) })}).{' '}
                      {entry.effect.note} <SourceLinks refs={entry.effect.refs} />
                    </p>
                  ) : (
                    <p>Pas d’effet direct : la mesure agit ici par l’activité, l’emploi ou le coût de la dette.</p>
                  )}
                  <p className="future-method-note">{leverDynamics[entry.lever].rampNote}</p>
                </li>
              )
            })}
          </ul>
        ) : (
          <p>Aucune mesure du programme n’agit sur cet indicateur dans le modèle.</p>
        )}
        {Math.abs(projection.interaction) >= 10 ** -indicator.decimals / 2 ? (
          <p>Interactions entre mesures : {formatDelta(projection.interaction, indicator)}. Les mesures se renforcent ou se neutralisent, le total diffère donc de la somme.</p>
        ) : null}
        {indicator.channels
          ? Object.entries(indicator.channels).map(([key, channel]) => (
              <p key={key}>
                Lien avec {key === 'unemployment' ? 'le chômage' : 'l’activité'} : {formatDelta(channel.perUnit, { ...indicator, decimals: Math.max(2, indicator.decimals) })} par point. {channel.note}
              </p>
            ))
          : null}

        {projection.channel === 'macro' ? (
          <>
            <h5>4. Paramètres économiques</h5>
            <ul>
              {Object.entries(macroModel.parameters).map(([key, entry]) => (
                <li key={key}>
                  {entry.label} : {entry.value.toLocaleString('fr-FR')} (± {entry.sigma.toLocaleString('fr-FR')}). {entry.note} <SourceLinks refs={entry.refs} />
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <h5>Fourchette et verdict</h5>
        <p>
          Le mandat est simulé {FUTURE_DRAWS.toLocaleString('fr-FR')} fois en faisant varier la conjoncture, les effets de chaque mesure et l’erreur de prévision. La fourchette contient 8 résultats sur 10. Le verdict
          « mieux » ou « moins bien » demande que 3 simulations sur 4 aillent dans le même sens, à conjoncture identique avec et sans le programme.
        </p>
      </MethodDisclosure>
    </article>
  )
}
