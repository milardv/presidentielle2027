import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react'
import { AlertTriangle, Check, Gavel, Landmark, Lock, RotateCcw, ShieldAlert, Sparkles, UserRound, Users } from 'lucide-react'
import { AnimatedNumber } from './fx'
import { BudgetMoney } from './BudgetMoney'
import {
  CENSURE_THRESHOLD, DEBT_2027, DEFICIT_2027, GDP_2027, SEATS, VACANT, acoss, budgetSources, caisseById, caisses, calendar, computeBudget, defaultChoices, deciderLabel,
  familyLabel, groups, leverAllowed, levers, lockedLines, optionAllowed, sliderBounds, statusLabel, statusOf,
  type BudgetResult, type CaisseId, type Choices, type ChoiceLever, type Lever, type LeverFamily, type Settings, type SliderLever,
} from './budget'

const STORAGE_KEY = 'moi-president-budget-v1'
interface Saved { choices: Choices; settings: Settings }

function load(): Saved {
  const fallback: Saved = { choices: defaultChoices(), settings: { role: 'gouvernement', outside: false } }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<Saved>
    return {
      choices: { ...fallback.choices, ...(parsed.choices ?? {}) },
      settings: { role: parsed.settings?.role === 'depute' ? 'depute' : 'gouvernement', outside: Boolean(parsed.settings?.outside) },
    }
  } catch { return fallback }
}

const nf1 = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const md = (v: number) => `${v > 0.05 ? '+' : v < -0.05 ? '−' : ''}${nf1.format(Math.abs(v))} Md€`
const pct = (v: number) => `${nf1.format(v)} %`
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

// Sanitise choices when the role changes, so a deputy never keeps a measure article 40 forbids.
function sanitise(choices: Choices, settings: Settings): Choices {
  const next = { ...choices }
  for (const lever of levers) {
    if (lever.kind === 'choice') {
      const option = lever.options.find((o) => o.id === next[lever.id])
      if (!option || !optionAllowed(lever, option, settings).ok) next[lever.id] = lever.defaultOption
    } else {
      const b = sliderBounds(lever, settings)
      next[lever.id] = clamp(Number(next[lever.id]), b.min, b.max)
    }
  }
  return next
}

function Dial({ label, value, min, max, format, sub, marks, zones, invert }: { label: string; value: number; min: number; max: number; format: (v: number) => string; sub: string; marks: { at: number; label: string }[]; zones: { to: number; color: string }[]; invert?: boolean }) {
  const reduce = useReducedMotion()
  const angleOf = (v: number) => -90 + (clamp(v, min, max) - min) / (max - min) * 180
  const point = (v: number, r: number) => {
    const a = (angleOf(v) - 90) * (Math.PI / 180)
    return [60 + r * Math.cos(a), 62 + r * Math.sin(a)]
  }
  const arc = (from: number, to: number) => {
    const [x1, y1] = point(from, 48)
    const [x2, y2] = point(to, 48)
    return `M ${x1} ${y1} A 48 48 0 0 1 ${x2} ${y2}`
  }
  const tone = zones.find((z) => value <= z.to)?.color ?? zones[zones.length - 1].color
  return (
    <div className={`mp-bp-dial ${invert ? 'is-invert' : ''}`}>
      <svg viewBox="0 0 120 72" aria-hidden="true">
        {zones.map((z, i) => <path key={z.to} d={arc(i === 0 ? min : Math.min(zones[i - 1].to, max), Math.min(z.to, max))} stroke={z.color} strokeWidth="7" fill="none" opacity=".85" />)}
        {marks.map((m) => { const [x1, y1] = point(m.at, 40); const [x2, y2] = point(m.at, 56); return <line key={m.label} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeWidth="2" /> })}
        <motion.g style={{ originX: 0.5, originY: 1 }} initial={false} animate={{ rotate: angleOf(value) }} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 11 }}>
          <line x1="60" y1="62" x2="60" y2="20" stroke={tone} strokeWidth="3" strokeLinecap="round" />
        </motion.g>
        <circle cx="60" cy="62" r="5" fill="#fff" />
      </svg>
      <span className="mp-bp-dial-label">{label}</span>
      <AnimatedNumber className="mp-bp-dial-value" value={value} format={format} />
      <small>{sub}</small>
      <span className="mp-bp-dial-marks">{marks.map((m) => <em key={m.label}>{m.label}</em>)}</span>
    </div>
  )
}

function CaisseCard({ id, result }: { id: CaisseId; result: BudgetResult }) {
  const caisse = caisseById.get(id)
  if (!caisse) return null
  const solde = result.soldes[id]
  const delta = result.delta[id]
  const status = statusOf(caisse, solde)
  const width = `${clamp(Math.abs(solde) / caisse.scale, 0.02, 1) * 50}%`
  const level = id === 'agirc' ? 0.94 : clamp(0.5 + (0.5 * solde) / caisse.scale, 0.06, 0.9)
  return (
    <motion.article layout layoutId={`caisse-${id}`} className={`mp-bp-caisse is-${status}`} transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
      <div className="mp-bp-tank" aria-hidden="true">
        <motion.i initial={false} animate={{ height: `${level * 100}%` }} transition={{ type: 'spring', stiffness: 80, damping: 14 }}><b /></motion.i>
      </div>
      <div className="mp-bp-caisse-body">
        <header>
          <span className={`mp-bp-status is-${status}`}>{statusLabel[status]}</span>
          <span className="mp-bp-decider">{deciderLabel[caisse.decider]}</span>
        </header>
        <h4>{caisse.name}</h4>
        <p className="mp-bp-mission">{caisse.role}</p>
        <div className="mp-bp-solde">
          <motion.strong key={solde.toFixed(1)} initial={{ scale: 1.18 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 18 }}>{md(solde)}</motion.strong>
          <small>{caisse.baseLabel}{caisse.estimate ? ' · estimation' : ''}</small>
          <AnimatePresence>
            {Math.abs(delta) > 0.05 && (
              <motion.em key="delta" className={delta > 0 ? 'is-up' : 'is-down'} initial={{ opacity: 0, y: 6, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>{md(delta)} vs projet</motion.em>
            )}
          </AnimatePresence>
        </div>
        <span className="mp-bp-bar" aria-hidden="true">
          <i className="mp-bp-bar-zero" />
          <motion.b initial={false} animate={{ width, left: solde >= 0 ? '50%' : `calc(50% - ${width})` }} transition={{ type: 'spring', stiffness: 160, damping: 22 }} className={solde >= 0 ? 'is-pos' : 'is-neg'} />
        </span>
        <p className="mp-bp-stock">{caisse.stock}</p>
        {caisse.previous && <p className="mp-bp-prev">{caisse.previous}</p>}
      </div>
    </motion.article>
  )
}

function AcossCard({ result }: { result: BudgetResult }) {
  const used = acoss.debt2026 / acoss.ceiling2027
  return (
    <div className="mp-bp-acoss">
      <div>
        <span className="mp-overline">La banque de la Sécu</span>
        <h4>Urssaf Caisse nationale (ex-Acoss)</h4>
        <p>Elle emprunte au jour le jour pour payer à la place des branches en déficit. Sa dette atteindrait {nf1.format(acoss.debt2026)} Md€ fin 2026, pour un plafond d’emprunt fixé à {acoss.ceiling2027} Md€ en 2027. La commission des affaires sociales du Sénat demande un nouveau transfert vers la Cades dès 2027.</p>
      </div>
      <div className="mp-bp-acoss-meter">
        <span className="mp-bp-acoss-track"><motion.i initial={{ width: 0 }} animate={{ width: `${used * 100}%` }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} /></span>
        <span className="mp-bp-acoss-legend"><b>{nf1.format(acoss.debt2026)} Md€</b> de dette fin 2026 sur un plafond de {acoss.ceiling2027} Md€</span>
        <span className="mp-bp-acoss-need">Déficits 2027 à porter avec vos choix : <AnimatedNumber value={result.acossNeed} format={(v) => `${nf1.format(v)} Md€`} /></span>
      </div>
    </div>
  )
}

function Hemicycle({ result }: { result: BudgetResult }) {
  const seats = useMemo(() => {
    const rows = 12
    const radii = Array.from({ length: rows }, (_, i) => 0.4 + (0.6 * i) / (rows - 1))
    const sum = radii.reduce((a, b) => a + b, 0)
    const counts = radii.map((r) => Math.round((SEATS * r) / sum))
    counts[rows - 1] += SEATS - counts.reduce((a, b) => a + b, 0)
    const points: { x: number; y: number; a: number; r: number }[] = []
    radii.forEach((r, i) => {
      for (let j = 0; j < counts[i]; j += 1) {
        const a = Math.PI * (1 - j / (counts[i] - 1))
        points.push({ x: 210 + 196 * r * Math.cos(a), y: 206 - 196 * r * Math.sin(a), a, r })
      }
    })
    points.sort((p, q) => q.a - p.a || p.r - q.r)
    const owners: (string | null)[] = []
    for (const g of groups) for (let k = 0; k < g.seats; k += 1) owners.push(g.id)
    for (let k = 0; k < VACANT; k += 1) owners.push(null)
    return points.map((p, i) => ({ ...p, owner: owners[i] }))
  }, [])
  const voteOf = new Map(result.votes.map((v) => [v.id, v]))
  const niSeen = { n: 0 }
  return (
    <svg className="mp-bp-hemi" viewBox="0 0 420 232" role="img" aria-label={`${result.censureVotes} députés votent la censure, ${CENSURE_THRESHOLD} sont nécessaires`}>
      {seats.map((s, i) => {
        const g = s.owner ? voteOf.get(s.owner) : undefined
        let censure = false
        if (g) censure = g.id === 'ni' ? niSeen.n++ < g.censure : g.censure > 0
        return <circle key={i} cx={s.x} cy={s.y} r="5" className={censure ? 'is-censure' : ''} style={{ fill: g ? (censure ? g.color : '#fff') : '#e3e6ea', stroke: g ? g.color : '#d0d4da', transitionDelay: `${(i % 60) * 4}ms` }} />
      })}
      <text x="210" y="200" textAnchor="middle" className="mp-bp-hemi-count">{result.censureVotes}</text>
      <text x="210" y="228" textAnchor="middle" className="mp-bp-hemi-sub">voix pour la censure · {CENSURE_THRESHOLD} nécessaires</text>
    </svg>
  )
}

function LeverRow({ lever, value, settings, onChange }: { lever: Lever; value: string | number; settings: Settings; onChange: (v: string | number) => void }) {
  const allowed = leverAllowed(lever, settings)
  return (
    <div className={`mp-bp-lever ${allowed.ok ? '' : 'is-locked'}`}>
      <div className="mp-bp-lever-head">
        <strong>{lever.title}</strong>
        <span className="mp-bp-lever-tags">
          <span className={`mp-bp-decider is-${lever.decider}`}>{deciderLabel[lever.decider]}</span>
          {lever.estimate && <span className="mp-bp-tag">estimation</span>}
          {lever.kind === 'choice' && lever.nature === 'transfert' && <span className="mp-bp-tag">transfert</span>}
        </span>
      </div>
      <p>{lever.detail}</p>
      {!allowed.ok && <p className="mp-bp-why"><Lock size={12} />{allowed.why}</p>}
      {lever.kind === 'choice' ? <ChoiceInput lever={lever} value={String(value)} settings={settings} onChange={onChange} disabled={!allowed.ok} /> : <SliderInput lever={lever} value={Number(value)} settings={settings} onChange={onChange} disabled={!allowed.ok} />}
    </div>
  )
}

function ChoiceInput({ lever, value, settings, onChange, disabled }: { lever: ChoiceLever; value: string; settings: Settings; onChange: (v: string) => void; disabled: boolean }) {
  return (
    <div className="mp-bp-options" role="radiogroup" aria-label={lever.title}>
      {lever.options.map((option) => {
        const check = optionAllowed(lever, option, settings)
        const active = value === option.id
        return (
          <button key={option.id} type="button" role="radio" aria-checked={active} disabled={disabled || !check.ok} title={check.why} className={`${active ? 'is-active' : ''} ${option.id === lever.defaultOption ? 'is-default' : ''}`} onClick={() => onChange(option.id)}>
            {active && <motion.span layoutId={`opt-${lever.id}`} className="mp-bp-option-pill" transition={{ type: 'spring', stiffness: 480, damping: 34 }} />}
            <span>{option.label}</span>
            {!check.ok && <Lock size={11} />}
            {check.ok && check.gage ? <small>gagé</small> : null}
          </button>
        )
      })}
    </div>
  )
}

function SliderInput({ lever, value, settings, onChange, disabled }: { lever: SliderLever; value: number; settings: Settings; onChange: (v: number) => void; disabled: boolean }) {
  const bounds = sliderBounds(lever, settings)
  const delta = value - lever.defaultValue
  const effect = Object.values(lever.perUnit).reduce((s, per) => s + (per ?? 0) * delta, 0)
  const base = lever.unit === 'pct' ? `${nf1.format(lever.base)} Md€ dans le projet` : 'Projet : +2,0 %'
  return (
    <div className="mp-bp-slider">
      <input type="range" min={bounds.min} max={bounds.max} step={lever.step} value={value} disabled={disabled} aria-label={lever.title} onChange={(e) => onChange(clamp(Number(e.target.value), bounds.min, bounds.max))} />
      <output className={delta === 0 ? '' : effect > 0 ? 'is-good' : 'is-bad'}>{lever.format(value)}<small>{delta === 0 ? base : `${md(effect)} pour ${lever.unit === 'pct' ? 'l’État' : 'la Sécu'}`}</small></output>
    </div>
  )
}

const objectives = (r: BudgetResult) => [
  { id: 'cap', label: `Tenir l’objectif du gouvernement : ${nf1.format(DEFICIT_2027)} % du PIB`, ok: r.deficitPct <= DEFICIT_2027 + 0.005 },
  { id: 'mieux', label: 'Faire mieux que le projet : 4,5 % ou moins', ok: r.deficitPct <= 4.505 },
  { id: 'vote', label: 'Survivre à la motion de censure', ok: !r.censured },
  { id: 'secu', label: 'Ramener la Sécu sous 8 Md€ de déficit, comme le veut le Sénat', ok: r.secuBalance >= -8 },
  { id: 'caisses', label: 'Ne mettre dans le rouge ni la famille, ni l’Unédic, ni l’Agirc-Arrco', ok: r.soldes.famille >= 0 && r.soldes.unedic >= 0 && r.soldes.agirc >= 0 },
]

export function BudgetPilot() {
  const [saved, setSaved] = useState<Saved>(load)
  const [family, setFamily] = useState<LeverFamily>('recettes')
  const { choices, settings } = saved
  const result = useMemo(() => computeBudget(choices, settings), [choices, settings])
  const goals = objectives(result)
  const stars = goals.filter((g) => g.ok).length

  const update = (next: Saved) => {
    setSaved(next)
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch { /* storage unavailable */ }
  }
  const setChoice = (id: string, v: string | number) => update({ settings, choices: { ...choices, [id]: v } })
  const setSettings = (next: Settings) => update({ settings: next, choices: sanitise(choices, next) })
  const reset = () => update({ settings, choices: defaultChoices() })

  const short = result.soldes
  const lacking = caisses.filter((c) => ['sec', 'tendu'].includes(statusOf(c, short[c.id]))).sort((a, b) => short[a.id] - short[b.id])
  const holding = caisses.filter((c) => !['sec', 'tendu'].includes(statusOf(c, short[c.id]))).sort((a, b) => short[b.id] - short[a.id])
  const families = Object.keys(familyLabel) as LeverFamily[]
  const changedIn = (f: LeverFamily) => levers.filter((l) => l.family === f && choices[l.id] !== (l.kind === 'choice' ? l.defaultOption : l.defaultValue)).length
  const verdict = result.censured ? 'censure' : result.deficitPct <= DEFICIT_2027 + 0.005 ? 'adopte' : 'derape'

  return (
    <section className="mp-bp" aria-labelledby="mp-bp-title">
      <header className="mp-section-head">
        <span className="mp-overline">Projet de loi de finances 2027 · état au 30 novembre 2026</span>
        <h2 id="mp-bp-title">Aux commandes du budget de la France</h2>
        <p>Vous partez du budget que le gouvernement Lecornu a déposé le 1er octobre 2026, avec ses vrais montants. Vous ne touchez qu’aux manettes que permet la Constitution : impôts et crédits de l’État, dépenses de la Sécu, transferts entre caisses. Le reste est verrouillé, comme dans la réalité. À la fin, l’Assemblée décide si votre budget passe.</p>
      </header>

      <div className="mp-bp-cockpit">
        <div className="mp-bp-cockpit-top">
          <div className="mp-bp-role" role="radiogroup" aria-label="Votre rôle">
            {([['gouvernement', 'Gouvernement', Landmark], ['depute', 'Député', UserRound]] as const).map(([id, label, Icon]) => (
              <button key={id} type="button" role="radio" aria-checked={settings.role === id} className={settings.role === id ? 'is-active' : ''} onClick={() => setSettings({ ...settings, role: id })}>
                {settings.role === id && <motion.span layoutId="mp-bp-role-pill" className="mp-bp-role-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <Icon size={14} />{label}
              </button>
            ))}
          </div>
          <p className="mp-bp-role-note">{settings.role === 'depute' ? 'Article 40 : vous ne pouvez ni créer ni augmenter une dépense. Une baisse d’impôt doit être « gagée » par une hausse d’un autre, en pratique les taxes sur le tabac.' : 'Le gouvernement peut tout proposer dans les deux lois budgétaires, et fixe seul certains taux par décret.'}</p>
          <label className="mp-bp-switch">
            <input type="checkbox" checked={settings.outside} onChange={(e) => setSettings({ ...settings, outside: e.target.checked })} />
            <span aria-hidden="true" />Débloquer les leviers hors budget
          </label>
          <button type="button" className="mp-btn mp-btn-quiet" onClick={reset} disabled={result.changed === 0}><RotateCcw size={14} />Revenir au projet</button>
        </div>
        <div className="mp-bp-dials">
          <Dial label="Déficit public 2027" value={result.deficitPct} min={3} max={7} format={pct} sub={`${nf1.format(result.deficitMd)} Md€ · objectif 5 %`} zones={[{ to: 3, color: '#2f7d57' }, { to: 5, color: '#e0a526' }, { to: 7, color: '#c8453b' }]} marks={[{ at: 3, label: '3 % européen' }, { at: DEFICIT_2027, label: '5 % visé' }]} />
          <Dial label="Dette publique" value={result.debtPct} min={119} max={124} format={pct} sub={`du PIB fin 2027 · projet ${nf1.format(DEBT_2027)} %`} zones={[{ to: 121.7, color: '#e0a526' }, { to: 124, color: '#c8453b' }]} marks={[{ at: DEBT_2027, label: 'projet' }]} />
          <Dial label="Effet sur la croissance" value={(result.gdpEffect / GDP_2027) * 100} min={-1} max={1} format={(v) => `${v > 0.05 ? '+' : v < -0.05 ? '−' : ''}${nf1.format(Math.abs(v))} %`} sub={`${md(result.feedback)} de recettes en retour`} zones={[{ to: -0.3, color: '#c8453b' }, { to: 0, color: '#e0a526' }, { to: 1, color: '#2f7d57' }]} marks={[{ at: 0, label: '0' }]} />
          <Dial label="Motion de censure" value={result.censureVotes} min={100} max={420} format={(v) => `${Math.round(v)} voix`} sub={`${CENSURE_THRESHOLD} pour renverser le gouvernement`} zones={[{ to: CENSURE_THRESHOLD - 1, color: '#2f7d57' }, { to: 420, color: '#c8453b' }]} marks={[{ at: CENSURE_THRESHOLD, label: `${CENSURE_THRESHOLD}` }]} />
        </div>
        <ul className="mp-bp-goals">
          {goals.map((g) => (
            <li key={g.id} className={g.ok ? 'is-ok' : ''}>
              <motion.span className="mp-bp-goal-mark" initial={false} animate={{ scale: g.ok ? [1.5, 1] : 1, rotate: g.ok ? [-30, 0] : 0 }} transition={{ duration: 0.4 }}>{g.ok ? <Check size={12} /> : null}</motion.span>
              {g.label}
            </li>
          ))}
          <li className="mp-bp-stars" aria-label={`${stars} objectifs sur 5`}>{Array.from({ length: 5 }, (_, i) => <motion.i key={i} initial={false} animate={{ scale: i < stars ? 1 : 0.7, opacity: i < stars ? 1 : 0.3 }} transition={{ type: 'spring', stiffness: 400, damping: 15, delay: i * 0.04 }}>★</motion.i>)}</li>
        </ul>
      </div>

      <div className="mp-bp-grid">
        <div className="mp-bp-main">
          <BudgetMoney choices={choices} settings={settings} deficitPct={result.deficitPct} />

          <section className="mp-bp-block" aria-labelledby="mp-bp-caisses">
            <h3 id="mp-bp-caisses">Les caisses : qui manque d’argent, qui en a</h3>
            <p className="mp-bp-block-lede">Chaque caisse a ses recettes, ses dépenses et ses propres règles. Déplacer de l’argent de l’une à l’autre change leur couleur, mais pas le déficit public : toutes font partie des comptes publics. Seules les vraies économies et les nouveaux impôts le réduisent.</p>
            <LayoutGroup>
              <div className="mp-bp-columns">
                <div className="mp-bp-col is-lacking">
                  <h4><AlertTriangle size={15} />Manquent d’argent <b>{lacking.length}</b></h4>
                  {lacking.map((c) => <CaisseCard key={c.id} id={c.id} result={result} />)}
                </div>
                <div className="mp-bp-col is-holding">
                  <h4><Sparkles size={15} />Ont de l’argent, parfois beaucoup <b>{holding.length}</b></h4>
                  {holding.map((c) => <CaisseCard key={c.id} id={c.id} result={result} />)}
                </div>
              </div>
            </LayoutGroup>
            <AcossCard result={result} />
          </section>

          <section className="mp-bp-block" aria-labelledby="mp-bp-vote">
            <h3 id="mp-bp-vote">Le vote : votre budget passe-t-il ?</h3>
            <p className="mp-bp-block-lede">Sans majorité, le gouvernement fait passer le budget avec le 49.3. Il tombe si une motion de censure réunit {CENSURE_THRESHOLD} voix, la majorité des {SEATS - VACANT} sièges occupés. En 2026, les motions contre le budget ont plafonné autour de 270 voix, les socialistes s’abstenant.</p>
            <div className="mp-bp-vote">
              <div className="mp-bp-hemi-wrap">
                <Hemicycle result={result} />
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div key={verdict} className={`mp-bp-stamp is-${verdict}`} initial={{ scale: 2.2, opacity: 0, rotate: -14 }} animate={{ scale: 1, opacity: 1, rotate: -6 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ type: 'spring', stiffness: 380, damping: 18 }}>
                    {verdict === 'censure' ? <><ShieldAlert size={18} />Gouvernement censuré</> : verdict === 'adopte' ? <><Gavel size={18} />Budget adopté</> : <><Gavel size={18} />Adopté, mais dérapage</>}
                  </motion.div>
                </AnimatePresence>
              </div>
              <ul className="mp-bp-groups">
                {result.votes.map((g) => (
                  <li key={g.id} className={g.censure > 0 ? 'is-censure' : ''}>
                    <i style={{ background: g.color }} />
                    <span className="mp-bp-group-name"><b>{g.short}</b><small>{g.seats} sièges</small></span>
                    <span className="mp-bp-mood" aria-hidden="true"><motion.b initial={false} animate={{ width: `${clamp(50 + g.score / 2, 2, 100)}%` }} transition={{ type: 'spring', stiffness: 140, damping: 20 }} /></span>
                    <span className="mp-bp-group-vote">{g.id === 'ni' ? `${g.censure} censurent` : g.censure > 0 ? 'Censure' : 'Ne censure pas'}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mp-bp-note"><Users size={13} />{result.censured ? 'Le budget tombe avec le gouvernement. Il faudrait une loi spéciale pour continuer à lever l’impôt, comme après la chute de Michel Barnier en décembre 2024.' : result.votes.find((g) => g.id === 'soc')?.censure ? 'Les socialistes ont basculé : sans eux, la censure n’a pas de majorité.' : 'Les socialistes et la droite tiennent la clé : un pas trop loin d’un côté fait basculer l’autre.'}</p>
          </section>

          <section className="mp-bp-block" aria-labelledby="mp-bp-locked">
            <h3 id="mp-bp-locked">Ce que personne ne peut voter à la baisse</h3>
            <ul className="mp-bp-locked">
              {lockedLines.map((l) => <li key={l.label}><Lock size={14} /><span><b>{l.label}</b><small>{l.why}</small></span><strong>{l.value}</strong></li>)}
            </ul>
            <h3 className="mp-bp-cal-title">Où en est le vrai budget</h3>
            <ol className="mp-bp-calendar">
              {calendar.map((c) => <li key={c.date} className={c.done ? 'is-done' : ''}><b>{c.date}</b><span>{c.text}</span></li>)}
            </ol>
          </section>
        </div>

        <aside className="mp-bp-panel" aria-label="Manettes du budget">
          <div className="mp-bp-panel-head">
            <span>Déficit <AnimatedNumber value={result.deficitPct} format={pct} className={result.deficitPct <= DEFICIT_2027 + 0.005 ? 'is-good' : 'is-bad'} /></span>
            <span>Censure <AnimatedNumber value={result.censureVotes} format={(v) => `${Math.round(v)}/${CENSURE_THRESHOLD}`} className={result.censured ? 'is-bad' : 'is-good'} /></span>
            <span>Sécu <AnimatedNumber value={result.secuBalance} format={md} className={result.secuBalance >= -8 ? 'is-good' : 'is-bad'} /></span>
          </div>
          <div className="mp-bp-families" role="tablist" aria-label="Familles de manettes">
            {families.map((f) => (
              <button key={f} type="button" role="tab" aria-selected={family === f} className={family === f ? 'is-active' : ''} onClick={() => setFamily(f)} title={familyLabel[f].hint}>
                {family === f && <motion.span layoutId="mp-bp-family-pill" className="mp-bp-family-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span>{familyLabel[f].label}</span>
                {changedIn(f) > 0 && <small>{changedIn(f)}</small>}
              </button>
            ))}
          </div>
          <p className="mp-bp-family-hint">{familyLabel[family].hint}</p>
          {result.gage > 0 && <p className="mp-bp-gage">Gage : {md(result.gage)} de taxes sur le tabac pour compenser vos baisses d’impôt.</p>}
          <motion.div key={family} className="mp-bp-levers" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>
            {levers.filter((l) => l.family === family).map((lever) => (
              <LeverRow key={lever.id} lever={lever} value={choices[lever.id]} settings={settings} onChange={(v) => setChoice(lever.id, v)} />
            ))}
          </motion.div>
        </aside>
      </div>

      <section className="mp-section mp-method" aria-labelledby="mp-bp-method">
        <header className="mp-section-head"><h2 id="mp-bp-method">Méthode et sources</h2></header>
        <div className="mp-method-grid">
          <p><b>Point de départ.</b> Les soldes sont ceux du projet de loi de finances et du projet de loi de financement de la Sécurité sociale pour 2027 tels que déposés. Le texte a depuis été rejeté en première lecture à l’Assemblée et le Sénat l’examine. L’Agirc-Arrco et la Cades sont présentées avec leurs résultats 2025, les derniers publiés ; le solde de la CNRACL est un ordre de grandeur.</p>
          <p><b>Calcul.</b> Chaque mesure modifie le solde des caisses concernées, avec les montants des documents cités, ou un ordre de grandeur signalé « estimation ». Une économie freine un peu l’activité : le simulateur applique un multiplicateur de 0,1 à 1 selon la mesure, et chaque euro d’activité perdu coûte 50 centimes de recettes. Les transferts entre caisses ne changent pas le déficit public.</p>
          <p><b>Vote.</b> Sièges des groupes fin 2026, d’après Wikipédia. Le comportement de chaque groupe est une approximation tirée de ses votes et déclarations de 2025-2026 : un groupe censure quand vos choix l’éloignent trop de ses priorités. Ce n’est ni une prévision ni une consigne de vote.</p>
        </div>
        <ol className="mp-bp-sources">
          {budgetSources.map((s) => <li key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a> <small>{s.publisher}</small></li>)}
        </ol>
      </section>
    </section>
  )
}
