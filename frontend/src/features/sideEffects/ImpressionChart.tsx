import { sideEffectBalance, type SideEffectMeasure } from '../../data/sideEffects.js'
import { balanceLabel, balanceSymbol, balanceTone } from './balanceText'

const position = (score: number) => `${50 + score * 50}%`

interface ImpressionChartProps {
  measures: SideEffectMeasure[]
  selectedId: string
  onSelect: (id: string) => void
}

/** Where each measure stands after one year, then after ten. */
export function ImpressionChart({ measures, selectedId, onSelect }: ImpressionChartProps) {
  return (
    <div className="impression-chart">
      <div className="impression-axis" aria-hidden="true">
        <span />
        <span className="impression-axis-labels">
          <span>▼ Plus d’effets défavorables</span>
          <span>▲ Plus d’effets favorables</span>
        </span>
        <span />
      </div>
      <ul>
        {measures.map((measure) => {
          const first = sideEffectBalance(measure, 0)
          const last = sideEffectBalance(measure, 3)
          const tone = balanceTone(last.score)
          const start = first.count > 0 ? first.score : last.score
          return (
            <li key={measure.id}>
              <button type="button" aria-pressed={measure.id === selectedId} onClick={() => onSelect(measure.id)}>
                <span className="impression-name">{measure.shortTitle}</span>
                <span className="impression-track" aria-hidden="true">
                  <span className={`impression-line is-${tone}`} style={{ left: position(Math.min(start, last.score)), width: `${Math.abs(last.score - start) * 50}%` }} />
                  {first.count > 0 ? <span className="impression-dot is-first" style={{ left: position(first.score) }} /> : null}
                  <span className={`impression-dot is-${tone}`} style={{ left: position(last.score) }} />
                </span>
                <span className="impression-result">
                  <span className="sr-only">{first.count > 0 ? `La première année : ${balanceLabel(first.score)}. ` : 'Aucun effet la première année. '}Dix ans après : </span>
                  {balanceSymbol(last.score)} {balanceLabel(last.score)}
                  {measure.consensus === 'faible' ? <small>études en désaccord</small> : null}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <p className="impression-legend">
        <span className="impression-key is-first" /> la 1re année <span className="impression-key" /> dix ans après. Sans cercle vide, la mesure ne produit pas d’effet identifié la première année.
      </p>
    </div>
  )
}
