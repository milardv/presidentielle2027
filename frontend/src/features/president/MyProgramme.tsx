import { useDeferredValue, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Play, Sparkles } from 'lucide-react'
import { candidateById } from './candidates'
import { axes, defaultWeights, optimise, rankCandidates, type Axis, type Weights } from './optimizer'
import { reformById, reformThemes } from './reforms'

const candidateIds = (id: string) => candidateById.get(id)?.reforms ?? []
const money = (value: number) => `${value > 0 ? '+' : value < 0 ? '−' : ''}${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(Math.abs(value))} Md€`
const axisColor: Record<Axis, string> = { securite: '#2b59c3', dette: '#7a4fb5', emploi: '#c9762b', niveau: '#2f7d57', maslow: '#c8453b' }

function AxisBars({ values, compare }: { values: Record<Axis, number>; compare?: Record<Axis, number> }) {
  return (
    <ul className="mp-axisbars">
      {axes.map((axis) => {
        const v = values[axis.id]
        const width = `${Math.min(100, (Math.abs(v) / 3) * 100) / 2}%`
        const c = compare?.[axis.id]
        return (
          <li key={axis.id}>
            <span className="mp-axisbars-label" title={axis.hint}>{axis.label}</span>
            <span className="mp-axisbars-track">
              <i className="mp-axisbars-zero" />
              <motion.b
                className={v >= 0 ? 'is-pos' : 'is-neg'}
                style={{ background: axisColor[axis.id] }}
                initial={false}
                animate={{ width, left: v >= 0 ? '50%' : `calc(50% - ${width})` }}
                transition={{ type: 'spring', stiffness: 140, damping: 20 }}
              />
              {c !== undefined && <motion.i className="mp-axisbars-mark" initial={false} animate={{ left: `${50 + (Math.max(-3, Math.min(3, c)) / 3) * 50}%` }} transition={{ type: 'spring', stiffness: 140, damping: 20 }} />}
            </span>
            <span className="mp-axisbars-value">{v >= 0 ? '+' : '−'}{Math.abs(v).toFixed(1)}</span>
          </li>
        )
      })}
    </ul>
  )
}

export function MyProgramme({ onPlay }: { onPlay: (ids: string[], candidate?: string) => void }) {
  const [weights, setWeights] = useState<Weights>(defaultWeights)
  const [maxReforms, setMaxReforms] = useState(12)
  const settings = useMemo(() => ({ weights, maxReforms }), [weights, maxReforms])
  const deferred = useDeferredValue(settings)
  const stale = deferred !== settings
  const optimal = useMemo(() => optimise(deferred.weights, deferred.maxReforms), [deferred])
  const candidates = useMemo(() => rankCandidates(optimal.ids, deferred.weights), [optimal, deferred])
  const best = candidates[0]
  const budget = optimal.ids.reduce((sum, id) => sum + (reformById.get(id)?.budget ?? 0), 0)

  return (
    <section className="mp-myprog" aria-labelledby="mp-myprog-title">
      <header className="mp-section-head">
        <h2 id="mp-myprog-title">Le programme le plus efficace, selon vos priorités</h2>
        <p>Le simulateur teste les {reformById.size} réformes du catalogue et retient la combinaison qui améliore le plus vos priorités en fin de mandat, par rapport au pays sans réforme, en moyenne sur trois contextes : monde sans choc, récession en 2029 et crise russe. C’est le résultat des hypothèses du simulateur, pas une recommandation de vote.</p>
      </header>

      <div className="mp-myprog-grid">
        <div className="mp-myprog-panel">
          <h3>Vos priorités</h3>
          {axes.map((axis) => (
            <label key={axis.id} className="mp-weight">
              <span><b style={{ color: axisColor[axis.id] }}>{axis.label}</b><small>{axis.hint}</small></span>
              <input type="range" min={0} max={3} step={0.5} value={weights[axis.id]} onChange={(e) => setWeights((w) => ({ ...w, [axis.id]: Number(e.target.value) }))} style={{ accentColor: axisColor[axis.id] }} aria-label={`Priorité ${axis.label}`} />
              <output>{weights[axis.id] === 0 ? 'ignoré' : `×${weights[axis.id]}`}</output>
            </label>
          ))}
          <label className="mp-weight">
            <span><b>Nombre de réformes</b><small>Un quinquennat ne fait pas tout passer</small></span>
            <input type="range" min={4} max={24} step={1} value={maxReforms} onChange={(e) => setMaxReforms(Number(e.target.value))} aria-label="Nombre maximal de réformes" />
            <output>{maxReforms}</output>
          </label>
          <h3 className="mp-myprog-sub">Effet attendu par objectif</h3>
          <AxisBars values={optimal.axes} compare={best?.axes} />
          <p className="mp-axisbars-legend"><i /> Barre : votre programme · <i className="is-mark" /> repère : {best?.name}. Échelle de −3 à +3 par rapport au pays sans réforme.</p>
        </div>

        <div className={`mp-myprog-list ${stale ? 'is-stale' : ''}`}>
          <div className="mp-myprog-head">
            <div>
              <span className="mp-overline">{optimal.ids.length} réformes · solde {money(budget)} par an</span>
              <h3>Votre programme</h3>
            </div>
            <motion.button type="button" className="mp-btn mp-btn-primary" onClick={() => onPlay(optimal.ids)} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.94 }}><Play size={15} />Le jouer dans le simulateur</motion.button>
          </div>
          <ol>
            <AnimatePresence initial={false} mode="popLayout">
              {optimal.ids.map((id, i) => {
                const reform = reformById.get(id)
                if (!reform) return null
                return (
                  <motion.li key={id} layout initial={{ opacity: 0, x: -20, scale: 0.96 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 20, scale: 0.96 }} transition={{ type: 'spring', stiffness: 300, damping: 26, delay: i * 0.02 }}>
                    <span className="mp-myprog-rank">{i + 1}</span>
                    <div>
                      <span className="mp-reform-theme">{reformThemes.find((t) => t.id === reform.theme)?.label}</span>
                      <strong>{reform.title}</strong>
                      <small>Portée par : {reform.carriers}</small>
                    </div>
                    <span className={`mp-myprog-cost ${reform.budget > 0 ? 'is-bad' : reform.budget < 0 ? 'is-good' : ''}`}>{reform.budget === 0 ? '0 €' : money(reform.budget)}</span>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ol>
          <p className="mp-myprog-note"><Sparkles size={14} />Classées dans l’ordre où l’algorithme les a retenues : les premières pèsent le plus dans le résultat.</p>
        </div>
      </div>

      <section className="mp-section mp-closest" aria-labelledby="mp-closest-title">
        <header className="mp-section-head">
          <h2 id="mp-closest-title">Les candidats les plus proches</h2>
          <p>Chaque programme de candidat est joué avec les mêmes priorités. La proximité compare son score à celui du programme optimal ; les mesures en commun indiquent à quel point il ressemble à vos choix.</p>
        </header>
        <ol className="mp-closest-list">
          {candidates.map((c, i) => {
            const ratio = optimal.total > 0 ? Math.max(0, Math.min(1, c.total / optimal.total)) : 0
            return (
              <motion.li key={c.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 24, delay: i * 0.03 }}>
                <span className="mp-closest-pos">{i + 1}</span>
                <div className="mp-closest-name"><strong>{c.name}</strong><small>{c.party}</small></div>
                <div className="mp-closest-bar">
                  <motion.b initial={false} animate={{ width: `${ratio * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
                  <span>{Math.round(ratio * 100)} %</span>
                </div>
                <span className="mp-closest-common">{c.common.length} / {c.size} mesures en commun</span>
                <span className="mp-closest-axes" aria-label="Effet par objectif">
                  {axes.map((axis) => <i key={axis.id} title={`${axis.label} : ${c.axes[axis.id] >= 0 ? '+' : '−'}${Math.abs(c.axes[axis.id]).toFixed(1)}`} className={c.axes[axis.id] > 0.15 ? 'is-good' : c.axes[axis.id] < -0.15 ? 'is-bad' : ''} />)}
                </span>
                <button type="button" className="mp-btn" onClick={() => onPlay(candidateIds(c.id), c.id)}><Play size={14} />Jouer</button>
              </motion.li>
            )
          })}
        </ol>
        <p className="mp-myprog-note">Les pastilles suivent l’ordre des objectifs : {axes.map((a) => a.label.toLowerCase()).join(', ')}. Vert : mieux que sans réforme ; rouge : moins bien. Les programmes des candidats sont partiels : seules les mesures présentes dans le catalogue sont jouées.</p>
      </section>
    </section>
  )
}
