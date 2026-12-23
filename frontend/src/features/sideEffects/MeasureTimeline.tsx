import { ExternalLink, EyeOff } from 'lucide-react'
import { sideEffectPeriods, type SideEffect, type SideEffectMeasure } from '../../data/sideEffects.js'

const TONES = { 1: { className: 'is-better', label: '▲ Favorable' }, 0: { className: 'is-even', label: '≈ Discuté' }, [-1]: { className: 'is-worse', label: '▼ Défavorable' } } as const

function EffectItem({ effect }: { effect: SideEffect }) {
  const tone = TONES[effect.direction]
  return (
    <li className={`effect-item ${tone.className}`}>
      <p className="effect-item-tone">
        {tone.label}
        <span title={`Poids ${effect.weight} sur 3`}>
          {[1, 2, 3].map((step) => (
            <span key={step} className={step <= effect.weight ? 'is-on' : undefined} />
          ))}
          <span className="sr-only">Poids {effect.weight} sur 3</span>
        </span>
      </p>
      <h4>{effect.label}</h4>
      <p>{effect.magnitude}</p>
      {effect.hidden ? (
        <p className="effect-item-hidden">
          <EyeOff size={13} aria-hidden="true" /> Absent de la promesse
        </p>
      ) : null}
      <details>
        <summary>Qui gagne, qui perd, sources</summary>
        <dl>
          {effect.winners ? (
            <div>
              <dt>Y gagnent</dt>
              <dd>{effect.winners}</dd>
            </div>
          ) : null}
          {effect.losers ? (
            <div>
              <dt>Y perdent</dt>
              <dd>{effect.losers}</dd>
            </div>
          ) : null}
          {effect.calculation ? (
            <div>
              <dt>Calcul et limites</dt>
              <dd>{effect.calculation}</dd>
            </div>
          ) : null}
        </dl>
        {effect.sources.map((source) => (
          <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
            {source.label} <ExternalLink size={11} aria-hidden="true" />
          </a>
        ))}
      </details>
    </li>
  )
}

export function MeasureTimeline({ measure, period }: { measure: SideEffectMeasure; period: number }) {
  return (
    <ol className="effect-timeline">
      {sideEffectPeriods.map((entry) => {
        const effects = measure.effects.filter((effect) => effect.period === entry.id)
        const isRevealed = entry.id <= period
        return (
          <li key={entry.id} className={isRevealed ? 'is-revealed' : undefined}>
            <h3>{entry.label}</h3>
            {isRevealed ? (
              effects.length > 0 ? (
                <ul>
                  {effects.map((effect) => (
                    <EffectItem key={effect.label} effect={effect} />
                  ))}
                </ul>
              ) : (
                <p className="effect-timeline-empty">Aucun effet identifié à ce stade.</p>
              )
            ) : (
              <p className="effect-timeline-empty">
                {effects.length > 0 ? `${effects.length} effet${effects.length > 1 ? 's' : ''} à venir` : 'Rien de plus à venir'}
              </p>
            )}
          </li>
        )
      })}
    </ol>
  )
}
