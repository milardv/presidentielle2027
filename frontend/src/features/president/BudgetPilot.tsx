import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { RotateCcw, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AnimatedNumber } from './fx'
import {
  CENSURE_THRESHOLD, DEFICIT_2027, DEFICIT_PCT_2027, EU_LIMIT, EU_LIMIT_PCT, GDP_2027, adoptedChoices, budgetSources, computeBudget, lowestDeficit, outOf100,
  questions, readChoices, revenueShares, sides, spendingShares,
  type BlocVote, type BudgetQuestion, type BudgetResult, type Choices, type Share,
} from './budget'

const STORAGE_KEY = 'moi-president-budget-v2'
const GAUGE_MAX = 200
const NEUTRAL = 0.05

const nf0 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })
const nf1 = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const nfShort = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
const signed = (v: number) => `${v > 0 ? '+' : '−'}${nfShort.format(Math.abs(v))} Md€`
const toneOf = (deficit: number) => (deficit < -NEUTRAL ? 'is-good' : deficit > NEUTRAL ? 'is-bad' : '')

function load(): Choices {
  try { return readChoices(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null')) } catch { return adoptedChoices() }
}

function QuestionCard({ question, value, onChange }: { question: BudgetQuestion; value: string; onChange: (id: string) => void }) {
  const titleId = `mp-bp-q-${question.id}`
  return (
    <article className="mp-bp-card">
      <h3 id={titleId}>{question.title}</h3>
      <p>{question.detail}</p>
      <div className="mp-bp-options" role="radiogroup" aria-labelledby={titleId}>
        {question.options.map((option, index) => (
          <label key={option.id} className={value === option.id ? 'is-active' : ''}>
            <input type="radio" name={`budget-${question.id}`} value={option.id} checked={value === option.id} onChange={() => onChange(option.id)} />
            <span>{option.label}</span>
            {index === 0 ? <small>Budget adopté</small> : <small className={toneOf(option.deficit)}>Déficit {signed(option.deficit)}</small>}
          </label>
        ))}
      </div>
    </article>
  )
}

function Gauge({ deficit }: { deficit: number }) {
  const at = (v: number) => `${Math.min(100, Math.max(0, (v / GAUGE_MAX) * 100))}%`
  return (
    <div className="mp-bp-gauge" aria-hidden="true">
      <div className="mp-bp-gauge-track">
        <motion.i className={deficit <= EU_LIMIT ? 'is-good' : ''} initial={false} animate={{ width: at(deficit) }} transition={{ type: 'spring', stiffness: 160, damping: 24 }} />
        <span style={{ left: at(EU_LIMIT) }} /><span style={{ left: at(DEFICIT_2027) }} />
      </div>
      <div className="mp-bp-gauge-labels">
        <span style={{ left: at(EU_LIMIT) }}>Limite européenne<b>{nf0.format(EU_LIMIT)} Md€</b></span>
        <span style={{ left: at(DEFICIT_2027) }}>Budget adopté<b>{DEFICIT_2027} Md€</b></span>
      </div>
    </div>
  )
}

function comparison(result: BudgetResult) {
  const gap = result.deficit - DEFICIT_2027
  if (Math.abs(gap) < NEUTRAL) return result.changes.length ? 'Vos choix se compensent : le déficit ne change pas.' : 'C’est le budget adopté. Changez une réponse pour voir l’effet.'
  return `${nfShort.format(Math.abs(gap))} Md€ de ${gap < 0 ? 'moins' : 'plus'} que le budget adopté.`
}

function Summary({ result, onUndo, onReset }: { result: BudgetResult; onUndo: (id: string) => void; onReset: () => void }) {
  return (
    <section className="mp-bp-box" aria-labelledby="mp-bp-total">
      <h2 id="mp-bp-total">Il manque</h2>
      <AnimatedNumber className="mp-bp-total" value={result.deficit} format={(v) => `${nf0.format(v)} Md€`} />
      <p className="mp-bp-meaning">C’est le déficit : sur 100 € dépensés, <b>{nf0.format(result.borrowedPer100)} €</b> sont empruntés. Il représente {nf1.format(result.deficitPct)} % de la richesse produite en un an.</p>
      <Gauge deficit={result.deficit} />
      <p className="mp-bp-compare" aria-live="polite">{comparison(result)}</p>
      {result.changes.length > 0 && (
        <>
          <ul className="mp-bp-receipt">
            {result.changes.map(({ question, option }) => (
              <li key={question.id}>
                <span><b>{question.short}</b><small>{option.label}</small></span>
                <strong className={toneOf(option.deficit)}>{signed(option.deficit)}</strong>
                <button type="button" onClick={() => onUndo(question.id)} aria-label={`Annuler : ${question.short}`}><X size={14} /></button>
              </li>
            ))}
          </ul>
          <button type="button" className="mp-bp-reset" onClick={onReset}><RotateCcw size={14} />Revenir au budget adopté</button>
        </>
      )}
    </section>
  )
}

function stanceText(vote: BlocVote) {
  if (vote.stance === 'censure') return 'Renverse'
  return vote.stance === 'partage' ? 'Partagé' : 'Laisse passer'
}

function Vote({ result }: { result: BudgetResult }) {
  return (
    <section className={`mp-bp-box mp-bp-vote ${result.censured ? 'is-censured' : ''}`} aria-labelledby="mp-bp-vote">
      <h2 id="mp-bp-vote">Votre budget passe-t-il ?</h2>
      <p className="mp-bp-verdict" aria-live="polite">{result.censured ? 'Non, le gouvernement tombe' : 'Oui, il passe'}</p>
      <p className="mp-bp-meaning">Le gouvernement n’a pas de majorité. Il tombe si {CENSURE_THRESHOLD} députés votent la censure. Avec vos choix, ils seraient environ <b>{result.censureVotes}</b>.</p>
      <div className="mp-bp-votebar" aria-hidden="true">
        {result.votes.filter((v) => v.votes > 0).map((v) => <motion.i key={v.id} style={{ background: v.color }} initial={false} animate={{ width: `${(v.votes / 574) * 100}%` }} transition={{ duration: 0.3 }} />)}
        <span style={{ left: `${(CENSURE_THRESHOLD / 574) * 100}%` }}><b>{CENSURE_THRESHOLD}</b></span>
      </div>
      <details className="mp-bp-groups">
        <summary>Voir la réaction de chaque groupe</summary>
        <ul className="mp-bp-blocs">
          {result.votes.map((v) => (
            <li key={v.id}>
              <i style={{ background: v.color }} />
              <span>{v.name}{v.because && <small>À cause de votre choix : {v.because.toLowerCase()}</small>}</span>
              <b className={`is-${v.stance}`}>{stanceText(v)}</b>
            </li>
          ))}
        </ul>
      </details>
    </section>
  )
}

function HundredEuros({ title, shares }: { title: string; shares: Share[] }) {
  const rows = useMemo(() => outOf100(shares), [shares])
  const max = Math.max(...rows.map((r) => r.euros))
  return (
    <figure className="mp-bp-hundred">
      <figcaption>{title}</figcaption>
      <ul>
        {rows.map((row) => (
          <li key={row.label}>
            <span><b>{row.label}</b><small>{row.detail}</small></span>
            <span className="mp-bp-hundred-bar" aria-hidden="true"><i style={{ width: `${(row.euros / max) * 100}%`, background: row.color }} /></span>
            <strong>{row.euros} €</strong>
          </li>
        ))}
      </ul>
    </figure>
  )
}

export function BudgetPilot() {
  const [choices, setChoices] = useState<Choices>(load)
  const result = useMemo(() => computeBudget(choices), [choices])

  const update = (next: Choices) => {
    setChoices(next)
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch { /* storage unavailable */ }
  }
  const choose = (id: string, option: string) => update({ ...choices, [id]: option })
  const undo = (id: string) => update({ ...choices, [id]: adoptedChoices()[id] })

  return (
    <section className="mp-bp" aria-labelledby="mp-bp-title">
      <header className="mp-bp-intro">
        <h1 id="mp-bp-title">Faites le budget 2027 de la France</h1>
        <p>En 2027, la France dépensera environ 1 780 milliards d’euros et en encaissera {DEFICIT_2027} de moins. Répondez à {questions.length} questions pour réduire ce trou, ou l’assumer. Puis voyez si les députés laissent passer votre budget.</p>
      </header>

      <div className="mp-bp-mobile" aria-hidden="true">
        <span>Il manque <b>{nf0.format(result.deficit)} Md€</b></span>
        <span className={result.censured ? 'is-bad' : 'is-good'}>{result.censured ? 'Budget rejeté' : 'Budget accepté'}</span>
      </div>

      <div className="mp-bp-layout">
        <div className="mp-bp-questions">
          {sides.map((side) => (
            <section key={side.id} aria-labelledby={`mp-bp-${side.id}`}>
              <h2 id={`mp-bp-${side.id}`}>{side.title}</h2>
              <p className="mp-bp-lede">{side.lede}</p>
              {questions.filter((q) => q.side === side.id).map((q) => <QuestionCard key={q.id} question={q} value={choices[q.id]} onChange={(option) => choose(q.id, option)} />)}
            </section>
          ))}
        </div>
        <aside className="mp-bp-aside" aria-label="Résultat de vos choix">
          <Summary result={result} onUndo={undo} onReset={() => update(adoptedChoices())} />
          <Vote result={result} />
        </aside>
      </div>

      <section className="mp-section" aria-labelledby="mp-bp-scale">
        <header className="mp-section-head">
          <h2 id="mp-bp-scale">Pour situer les montants</h2>
          <p>Toute la dépense publique compte ici : l’État, la Sécurité sociale, les communes, les départements et les régions.</p>
        </header>
        <div className="mp-bp-scale">
          <HundredEuros title="Sur 100 € dépensés, où vont-ils ?" shares={spendingShares} />
          <HundredEuros title="Sur 100 € d’impôts et de cotisations, d’où viennent-ils ?" shares={revenueShares} />
        </div>
        <p className="mp-bp-note">Même avec toutes les économies et toutes les hausses d’impôts proposées ici, il manquerait encore {nf0.format(lowestDeficit)} Md€, soit {nf1.format((lowestDeficit / GDP_2027) * 100)} % de la richesse produite. La limite européenne est de {EU_LIMIT_PCT} %.</p>
      </section>

      <details className="mp-bp-method">
        <summary>Méthode et sources</summary>
        <p><b>Point de départ.</b> Le budget adopté le 18 décembre 2026, avec un déficit de {DEFICIT_2027} Md€ ({nf1.format(DEFICIT_PCT_2027)} % du PIB). Le Conseil constitutionnel ne s’était pas encore prononcé le 28 décembre. Les budgets de l’école, des armées, de la police, de la justice et de l’écologie sont ceux du projet d’octobre. <Link to="/actu/budget-2027-adopte-ce-qui-change-president-herite/">Lire notre article sur le budget adopté</Link>.</p>
        <p><b>Calcul.</b> Le total additionne simplement vos choix. En réalité, une économie ou un impôt freine un peu l’activité et rapporte donc moins que prévu. Montants estimés par la rédaction à partir des sources : {questions.filter((q) => q.estimate).map((q) => q.short.toLowerCase()).join(', ')}.</p>
        <p><b>Vote.</b> La réaction des groupes est une approximation tirée de leurs votes et déclarations, pas une prévision. Avec le budget adopté, le simulateur compte {computeBudget(adoptedChoices()).censureVotes} voix pour la censure ; il y en a eu au plus 149 le 18 décembre, car des députés étaient absents. Les non-inscrits sont comptés comme ne votant pas la censure.</p>
        <p><b>Répartition pour 100 €.</b> Dépenses de 2023 et prélèvements de 2025, derniers détails publiés.</p>
        <ol>{budgetSources.map((s) => <li key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a> <small>{s.publisher}</small></li>)}</ol>
      </details>
    </section>
  )
}
