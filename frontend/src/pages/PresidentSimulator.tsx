import { useEffect, useEffectEvent, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { AnimatePresence, motion, useAnimate, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowUp, Check, FastForward, Flag, Gauge, Info, Landmark, Minus, Pause, Play, RotateCcw, SkipForward, StepForward, Undo2 } from 'lucide-react'
import { AppSiteHeader } from '../components/AppSiteHeader'
import { MobileAppNav } from '../components/MobileAppNav'
import { HomeDesktopFooter } from '../features/candidates/home/components/HomeDesktopFooter'
import { appNavItems } from '../navigation/appNavItems'
import { SeoHead } from '../seo/SeoHead'
import { presidentRouteSeo } from '../seo/appRoutesSeo.js'
import { reformById, reformThemes, reforms, driverMeta, type Driver, type Reform, type ReformTheme } from '../features/president/reforms'
import { TERM_QUARTERS, buildJournal, quarterLabel, scenarios, simulate, type Adoption, type Scenario, type Snapshot } from '../features/president/simulation'
import { financeKeys, indicators, maslowTiers, type IndicatorKey } from '../features/president/indicators'
import { candidateById, candidateProgrammes, programmeAdoptions } from '../features/president/candidates'
import { PersonasSection } from '../features/president/PersonasSection'
import { SectionNav } from '../features/president/SectionNav'
import { MyProgramme } from '../features/president/MyProgramme'
import { BudgetPilot } from '../features/president/BudgetPilot'
import { AchievementsSection } from '../features/president/AchievementsSection'
import { AnimatedNumber, Bursts, ScoreRing, ScreenFlash, ToastStack } from '../features/president/fx'
import { makeParticles, type BurstSpec, type Toast } from '../features/president/fxModel'
import { achievedIds, achievements, gameState, rankOf } from '../features/president/gamification'
import { personaTimeline, personas } from '../features/president/personas'
import { PresidentRecords } from '../features/president/PresidentRecords'
import { Sparkline, TrajectoryChart } from '../features/president/PresidentCharts'
import '../president-sim.css'

const STORAGE_KEY = 'moi-president-v1'

type Tab = 'simulateur' | 'programme' | 'budget'
const tabHash: Record<Tab, string> = { simulateur: '', programme: '#mon-programme', budget: '#pilote-budget' }
const tabFromHash = (hash: string): Tab => (hash === '#mon-programme' ? 'programme' : hash === '#pilote-budget' ? 'budget' : 'simulateur')

interface SavedState { adoptions: Adoption[]; q: number; scenario: Scenario; candidate?: string }

function loadState(): SavedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as SavedState
      if (Array.isArray(parsed.adoptions) && typeof parsed.q === 'number') {
        return { adoptions: parsed.adoptions.filter((a) => reformById.has(a.id)), q: Math.min(TERM_QUARTERS, Math.max(0, parsed.q)), scenario: scenarios.some((s) => s.id === parsed.scenario) ? parsed.scenario : 'calme', candidate: parsed.candidate && candidateById.has(parsed.candidate) ? parsed.candidate : undefined }
      }
    }
  } catch { /* storage unavailable */ }
  return { adoptions: [], q: 0, scenario: 'calme' }
}

const PROGRESS_KEY = 'moi-president-progres'
interface Progress { unlocked: Record<string, true>; best: number | null }

function loadProgress(): Progress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Progress>
      return { unlocked: parsed.unlocked && typeof parsed.unlocked === 'object' ? parsed.unlocked : {}, best: typeof parsed.best === 'number' ? parsed.best : null }
    }
  } catch { /* storage unavailable */ }
  return { unlocked: {}, best: null }
}

const speeds = [{ label: '×1', delay: 720 }, { label: '×2', delay: 380 }, { label: '×4', delay: 170 }]
const TURBO_DELAY = 130

const money = (value: number) => `${value > 0 ? '+' : value < 0 ? '−' : ''}${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(Math.abs(value))} Md€`

function Comparison({ keyName, current, base }: { keyName: IndicatorKey; current: Snapshot; base: Snapshot }) {
  const def = indicators[keyName]
  const diff = current[keyName] - base[keyName]
  const threshold = keyName === 'rating' ? 0.5 : Math.max(Math.abs(base[keyName]) * 0.004, 0.01)
  if (Math.abs(diff) < threshold) return <span className="mp-cmp is-neutral"><Minus size={12} aria-hidden="true" />comme sans réforme</span>
  const tone = def.better === 0 ? 'is-neutral' : diff * def.better > 0 ? 'is-good' : 'is-bad'
  const Icon = diff > 0 ? ArrowUp : ArrowDown
  return <span className={`mp-cmp ${tone}`}><Icon size={12} aria-hidden="true" />{def.delta(diff)} vs sans réforme</span>
}

function KpiCard({ keyName, path, baseline, selected, onSelect }: { keyName: IndicatorKey; path: Snapshot[]; baseline: Snapshot[]; selected: boolean; onSelect: (key: IndicatorKey) => void }) {
  const def = indicators[keyName]
  const t = path.length - 1
  const current = path[t]
  const base = baseline[baseline.length - 1]
  const prev = t > 0 ? path[t - 1][keyName] : current[keyName]
  const diff = current[keyName] - prev
  const changed = t > 0 && def.format(current[keyName]) !== def.format(prev)
  const tone = def.better === 0 ? 'is-neutral' : diff * def.better > 0 ? 'is-good' : 'is-bad'
  const big = changed && (keyName === 'rating' || Math.abs(diff) > Math.abs(prev) * 0.02)
  return (
    <motion.button type="button" className={`mp-kpi ${selected ? 'is-selected' : ''}`} onClick={() => onSelect(keyName)} aria-pressed={selected} title={def.label} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
      {big && <motion.span key={`flash-${t}`} className={`mp-kpi-flash ${tone}`} initial={{ opacity: 0.7 }} animate={{ opacity: 0 }} transition={{ duration: 1.1 }} aria-hidden="true" />}
      <span className="mp-kpi-label">{def.short}</span>
      <AnimatedNumber className="mp-kpi-value" value={current[keyName]} format={def.format} />
      {changed && (
        <motion.span key={`pop-${t}`} className={`mp-kpi-pop ${tone}`} initial={{ opacity: 0, y: 6, scale: 0.7 }} animate={{ opacity: [0, 1, 1, 0], y: [6, -2, -5, -14], scale: [0.7, 1.12, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.15, 0.72, 1] }} aria-hidden="true">
          {/[1-9]/.test(def.delta(diff)) ? def.delta(diff) : diff > 0 ? '▲' : '▼'}
        </motion.span>
      )}
      <Sparkline path={path} baseline={baseline} def={def} />
      <Comparison keyName={keyName} current={current} base={base} />
    </motion.button>
  )
}

function tierTones(keys: IndicatorKey[], now: Snapshot, base: Snapshot) {
  return keys.map((key) => {
    const def = indicators[key]
    const diff = now[key] - base[key]
    const threshold = key === 'rating' ? 0.5 : Math.max(Math.abs(base[key]) * 0.004, 0.01)
    if (def.better === 0 || Math.abs(diff) < threshold) return 'is-neutral'
    return diff * def.better > 0 ? 'is-good' : 'is-bad'
  })
}

function effectChips(reform: Reform) {
  return (Object.entries(reform.effects) as [Driver, { d: number }][]).map(([key, effect]) => {
    const meta = driverMeta[key]
    const tone = meta.good === 0 ? 'is-neutral' : effect.d * meta.good > 0 ? 'is-good' : 'is-bad'
    const value = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: meta.digits, minimumFractionDigits: 0 }).format(Math.abs(effect.d))
    return <span key={key} className={`mp-chip ${tone}`}>{effect.d > 0 ? '▲' : '▼'} {meta.label} {effect.d > 0 ? '+' : '−'}{value}{meta.unit}</span>
  })
}

export default function PresidentSimulator() {
  const [state, setState] = useState<SavedState>(loadState)
  const [selected, setSelected] = useState<IndicatorKey>('unemployment')
  const [theme, setTheme] = useState<ReformTheme | 'all'>('all')
  const [openReform, setOpenReform] = useState<string | null>(null)
  const [run, setRun] = useState<{ to: number; turbo: boolean } | null>(null)
  const [speed, setSpeed] = useState(0)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [bursts, setBursts] = useState<BurstSpec[]>([])
  const [flash, setFlash] = useState<{ id: number; tone: 'good' | 'bad' } | null>(null)
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [fresh, setFresh] = useState<string | null>(null)
  const [justAdopted, setJustAdopted] = useState<string | null>(null)
  const [tab, setTab] = useState<Tab>(() => (typeof window !== 'undefined' ? tabFromHash(window.location.hash) : 'simulateur'))
  const fxId = useRef(0)
  const timers = useRef(new Map<number, number>())
  const [consoleRef, animateConsole] = useAnimate<HTMLElement>()
  const reduce = useReducedMotion()
  const { adoptions, q, scenario, candidate } = state

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) } catch { /* storage unavailable */ }
  }, [state])
  useEffect(() => {
    try { window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)) } catch { /* storage unavailable */ }
  }, [progress])

  const path = useMemo(() => simulate(adoptions, scenario, q), [adoptions, scenario, q])
  const baseline = useMemo(() => simulate([], scenario, q), [scenario, q])
  const journal = useMemo(() => buildJournal(path, adoptions, scenario), [path, adoptions, scenario])
  const game = useMemo(() => gameState(path, baseline, adoptions, scenario), [path, baseline, adoptions, scenario])
  const rank = rankOf(game.score)
  const currentAchieved = useMemo(() => achievedIds(game), [game])
  const now = path[path.length - 1]
  const start = path[0]
  const ended = q >= TERM_QUARTERS
  const playing = run !== null && q < run.to
  const adoptedIds = new Set(adoptions.map((a) => a.id))
  const adoptedGroups = new Map(adoptions.flatMap((a) => { const r = reformById.get(a.id); return r?.group ? [[r.group, r] as const] : [] }))
  const visibleReforms = theme === 'all' ? reforms : reforms.filter((r) => r.theme === theme)
  const scenarioInfo = scenarios.find((s) => s.id === scenario)

  // Toasts disappear on their own.
  useEffect(() => {
    const map = timers.current
    for (const toast of toasts) {
      if (!map.has(toast.id)) map.set(toast.id, window.setTimeout(() => { map.delete(toast.id); setToasts((list) => list.filter((t) => t.id !== toast.id)) }, toast.ttl))
    }
  }, [toasts])
  useEffect(() => { const map = timers.current; return () => map.forEach((id) => window.clearTimeout(id)) }, [])

  const nextId = () => { fxId.current += 1; return fxId.current }
  const pushToasts = (items: Omit<Toast, 'id'>[]) => {
    if (items.length === 0) return
    const withIds = items.map((t) => ({ ...t, id: nextId() }))
    setToasts((list) => [...list, ...withIds].slice(-4))
  }
  const burstAt = (x: number, y: number, count = 28, spread = 1) => {
    const id = nextId()
    setBursts((list) => [...list, { id, x, y, particles: makeParticles(count, undefined, spread) }])
    window.setTimeout(() => setBursts((list) => list.filter((b) => b.id !== id)), 1600)
  }

  // Everything that reacts to a new state of the country: flash news, the six French people, achievements.
  const reactTo = (next: SavedState, fromQ: number, options: { events: boolean; quiet?: boolean }) => {
    const nextPath = simulate(next.adoptions, next.scenario, next.q)
    const nextBase = simulate([], next.scenario, next.q)
    const g = gameState(nextPath, nextBase, next.adoptions, next.scenario)
    const items: Omit<Toast, 'id'>[] = []
    let bad = false
    let good = false
    if (options.events && next.q > fromQ) {
      const entries = buildJournal(nextPath, next.adoptions, next.scenario).filter((e) => e.q > fromQ && e.q <= next.q && !e.text.startsWith('Réforme adoptée')).reverse()
      for (const e of entries) {
        items.push({ kind: e.tone, tag: `Flash info · ${quarterLabel(e.q)}`, title: e.text, ttl: 5200 })
        if (e.tone === 'bad') bad = true
        if (e.tone === 'good') good = true
      }
      if (!options.quiet) {
        for (const persona of personas) {
          const { changes } = personaTimeline(persona, next.adoptions, nextPath, nextBase)
          for (const c of changes.filter((ch) => ch.q > fromQ && ch.q <= next.q)) {
            items.push({ kind: c.up ? 'persona-up' : 'persona-down', tag: `${persona.name} · ${c.up ? 'ça va mieux' : 'ça se dégrade'}`, title: c.text, ttl: 4800 })
          }
        }
      }
    }
    const newly = achievedIds(g).filter((id) => !progress.unlocked[id])
    for (const id of newly) {
      const a = achievements.find((x) => x.id === id)
      if (a) items.push({ kind: 'achievement', tag: 'Succès débloqué', title: a.title, text: a.description, ttl: 6000 })
    }
    const endOfTerm = next.q === TERM_QUARTERS && fromQ < TERM_QUARTERS
    const record = endOfTerm && (progress.best === null || g.score > progress.best)
    if (record) items.push({ kind: 'achievement', tag: 'Nouveau record', title: `Score de ${g.score} : ${rankOf(g.score).title.toLowerCase()}`, ttl: 6500 })
    if (newly.length > 0 || record) {
      setProgress((p) => ({ unlocked: { ...p.unlocked, ...Object.fromEntries(newly.map((id) => [id, true as const])) }, best: record ? g.score : p.best }))
      if (newly.length > 0) setFresh(newly[newly.length - 1])
      burstAt(window.innerWidth - 190, window.innerHeight - 140, 34, 1.1)
    }
    if (endOfTerm) burstAt(window.innerWidth / 2, window.innerHeight * 0.3, 60, 1.8)
    pushToasts(items)
    if (bad && !reduce) {
      setFlash({ id: nextId(), tone: 'bad' })
      if (consoleRef.current) animateConsole(consoleRef.current, { x: [0, -9, 9, -6, 6, -3, 0] }, { duration: 0.5 })
    } else if (good && !reduce) {
      setFlash({ id: nextId(), tone: 'good' })
    }
  }

  const stepOnce = (turbo = false) => {
    if (q >= TERM_QUARTERS) { setRun(null); return }
    const next = { ...state, q: q + 1 }
    setState(next)
    reactTo(next, q, { events: true, quiet: turbo })
  }
  const onTick = useEffectEvent(() => stepOnce(run?.turbo ?? false))
  const stepDelay = run?.turbo ? TURBO_DELAY : speeds[speed].delay
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => onTick(), stepDelay)
    return () => window.clearTimeout(id)
  }, [playing, q, stepDelay])

  const togglePlay = () => {
    if (playing) { setRun(null); return }
    setRun({ to: TERM_QUARTERS, turbo: false })
    stepOnce()
  }
  const stepQuarter = () => { setRun(null); stepOnce() }
  const stepYear = () => { setRun({ to: Math.min(TERM_QUARTERS, q + 4), turbo: false }); stepOnce() }
  const toEnd = () => { setRun({ to: TERM_QUARTERS, turbo: true }); stepOnce(true) }
  const adopt = (reform: Reform, event: MouseEvent<HTMLButtonElement>) => {
    const next = { ...state, adoptions: [...adoptions, { id: reform.id, q }] }
    setState(next)
    setJustAdopted(reform.id)
    const rect = event.currentTarget.getBoundingClientRect()
    burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 26)
    reactTo(next, q, { events: false })
  }
  const cancel = (reform: Reform) => setState((s) => ({ ...s, adoptions: s.adoptions.filter((a) => !(a.id === reform.id && a.q >= s.q)) }))
  const reset = () => { setRun(null); setState((s) => ({ adoptions: [], q: 0, scenario: s.scenario })) }
  const playCandidate = (id: string) => {
    const chosen = candidateById.get(id)
    setRun(null)
    const next: SavedState = chosen ? { adoptions: programmeAdoptions(chosen), q: 0, scenario, candidate: id } : { adoptions: [], q: 0, scenario }
    setState(next)
    if (chosen) {
      burstAt(window.innerWidth / 2, window.innerHeight * 0.35, 40, 1.4)
      reactTo(next, 0, { events: false })
    }
  }
  const programme = candidate ? candidateById.get(candidate) : undefined
  const switchTab = (next: Tab) => {
    setTab(next)
    try { window.history.replaceState(null, '', tabHash[next] || window.location.pathname) } catch { /* history unavailable */ }
  }
  const playProgramme = (ids: string[], candidateId?: string) => {
    setRun(null)
    const next: SavedState = { adoptions: ids.map((id) => ({ id, q: 0 })), q: 0, scenario, candidate: candidateId }
    setState(next)
    switchTab('simulateur')
    burstAt(window.innerWidth / 2, window.innerHeight * 0.35, 46, 1.5)
    reactTo(next, 0, { events: false })
    window.setTimeout(() => document.getElementById('commandes')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 60)
  }

  const reformStatus = (reform: Reform) => {
    const adoption = adoptions.find((a) => a.id === reform.id)
    if (adoption) {
      if (adoption.q === q) return { kind: 'cancel' as const, text: 'Retirer (ce trimestre)' }
      if (adoption.q > q) return { kind: 'cancel' as const, text: `Prévue ${quarterLabel(adoption.q)} · retirer` }
      return { kind: 'done' as const, text: `Adoptée ${quarterLabel(adoption.q)}` }
    }
    if (ended) return { kind: 'blocked' as const, text: 'Mandat terminé' }
    const rival = reform.group ? adoptedGroups.get(reform.group) : undefined
    if (rival) return { kind: 'blocked' as const, text: `Incompatible avec « ${rival.title} »` }
    return { kind: 'open' as const }
  }

  const selectedDef = indicators[selected]
  const totalBudget = adoptions.reduce((sum, a) => sum + (reformById.get(a.id)?.budget ?? 0), 0)
  const fadeUp = { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 } }

  return (
    <div className="mp-page edition-page">
      <SeoHead title={presidentRouteSeo.title} description={presidentRouteSeo.description} path={presidentRouteSeo.path} keywords={presidentRouteSeo.keywords} />
      <AppSiteHeader />
      <main className="mp-main">
        <section className="mp-hero">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
            <span className="mp-overline">Simulateur · mandat 2027-2032</span>
            <h1>Moi président<motion.em initial={{ scale: 0 }} animate={{ scale: [0, 1.6, 1] }} transition={{ delay: 0.5, duration: 0.5 }}>.</motion.em></h1>
            <p className="mp-lede">Avant de juger, gouvernez. Vous entrez à l’Élysée en mai 2027 avec un pays endetté à 119 % de son PIB, 350 000 personnes sans domicile et 7,7 % de chômeurs. Choisissez vos réformes parmi celles que proposent les candidats, lancez le temps et regardez ce qui change pour les Français.</p>
          </motion.div>
          <ol className="mp-howto">
            {['Choisissez des réformes : chacune a un coût budgétaire, un effet sur l’opinion et met du temps à produire ses effets.', 'Lancez le temps. Les marchés, les agences de notation, l’opinion et six Français réagissent en direct.', 'Visez le meilleur score et débloquez les succès. Personne ne gagne sur tous les tableaux.'].map((text, i) => (
              <motion.li key={i} {...fadeUp} transition={{ delay: 0.2 + i * 0.12, duration: 0.5 }}><b>{i + 1}</b>{text}</motion.li>
            ))}
          </ol>
        </section>

        <div className="mp-tabs" role="tablist" aria-label="Vues du simulateur">
          {([['simulateur', 'Simulateur'], ['programme', 'Mon programme'], ['budget', 'Pilote du budget']] as const).map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'is-active' : ''} onClick={() => switchTab(id)}>
              {tab === id && <motion.span layoutId="mp-tab-pill" className="mp-tab-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span>{label}</span>
              {id === 'programme' && <small>optimal</small>}
              {id === 'budget' && <small>2027</small>}
            </button>
          ))}
        </div>

        {tab === 'programme' ? <MyProgramme onPlay={playProgramme} /> : tab === 'budget' ? <BudgetPilot /> : (<>
        <section className="mp-console" id="commandes" aria-label="Commandes du mandat" ref={consoleRef}>
          <div className="mp-clock">
            <span>Nous sommes en</span>
            <span className="mp-flip">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.strong key={q} initial={{ y: 24, opacity: 0, rotateX: -70 }} animate={{ y: 0, opacity: 1, rotateX: 0 }} exit={{ y: -24, opacity: 0, rotateX: 70 }} transition={{ type: 'spring', stiffness: 420, damping: 30 }}>{quarterLabel(q)}</motion.strong>
              </AnimatePresence>
            </span>
            <div className="mp-term-track" aria-label={`${q} trimestres écoulés sur ${TERM_QUARTERS}`}>
              {Array.from({ length: TERM_QUARTERS }, (_, i) => <i key={i} className={`${i < q ? 'is-done' : ''} ${i === q - 1 ? 'is-now' : ''}`} />)}
            </div>
          </div>
          <div className="mp-score-box">
            <ScoreRing score={game.score} color={rank.color} />
            <div>
              <span className="mp-console-label">Score du mandat</span>
              <AnimatedNumber className="mp-score-value" value={game.score} format={(v) => String(Math.round(v))} />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.b key={rank.title} className="mp-score-rank" style={{ color: rank.color }} initial={{ opacity: 0, y: 8, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }}>{rank.title}</motion.b>
              </AnimatePresence>
            </div>
          </div>
          <div className="mp-gauge">
            <span>Popularité</span>
            <strong><AnimatedNumber value={now.popularity} format={(v) => String(Math.round(v))} /><small> %</small></strong>
            <div className="mp-bar"><motion.i initial={false} animate={{ width: `${now.popularity}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} /></div>
          </div>
          <label className="mp-scenario">
            <span>Contexte mondial</span>
            <select value={scenario} onChange={(e) => setState((s) => ({ ...s, scenario: e.target.value as Scenario }))}>
              {scenarios.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </label>
          <div className="mp-actions">
            <motion.button type="button" className={`mp-btn mp-btn-play ${playing ? 'is-playing' : ''}`} onClick={togglePlay} disabled={ended} whileTap={{ scale: 0.92 }} aria-pressed={playing}>
              {playing ? <Pause size={16} /> : <Play size={16} />}{playing ? 'Pause' : 'Lancer le temps'}
            </motion.button>
            <motion.button type="button" className="mp-btn" onClick={stepQuarter} disabled={ended} whileTap={{ scale: 0.92 }}><StepForward size={16} />1 trim.</motion.button>
            <motion.button type="button" className="mp-btn" onClick={stepYear} disabled={ended} whileTap={{ scale: 0.92 }}><SkipForward size={16} />1 an</motion.button>
            <motion.button type="button" className="mp-btn" onClick={toEnd} disabled={ended} whileTap={{ scale: 0.92 }}><FastForward size={16} />Fin</motion.button>
            <button type="button" className="mp-btn mp-btn-quiet" onClick={() => setSpeed((s) => (s + 1) % speeds.length)} title="Vitesse du temps"><Gauge size={16} />{speeds[speed].label}</button>
            <button type="button" className="mp-btn mp-btn-quiet" onClick={reset}><RotateCcw size={16} />Recommencer</button>
          </div>
          {playing && <motion.i className="mp-console-progress" key={`p-${q}`} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: stepDelay / 1000, ease: 'linear' }} aria-hidden="true" />}
        </section>
        {scenarioInfo && scenario !== 'calme' && <p className="mp-scenario-note"><Info size={14} />{scenarioInfo.description}</p>}

        <section className="mp-programme" aria-label="Programme d’un candidat">
          <label>
            <span>Jouer le programme d’un candidat</span>
            <select value={candidate ?? ''} onChange={(e) => playCandidate(e.target.value)}>
              <option value="">Programme libre</option>
              {candidateProgrammes.map((c) => <option key={c.id} value={c.id}>{c.name} · {c.party}</option>)}
            </select>
          </label>
          <p>
            {programme
              ? <>Le mandat repart de mai 2027 avec les {programme.reforms.length} réformes du catalogue que défend {programme.name.split(' / ')[0]}, toutes adoptées dès l’investiture. Lancez le temps, retirez ou ajoutez des réformes pour tester des variantes.</>
              : 'Choisissez un candidat pour appliquer automatiquement les réformes du catalogue qu’il défend publiquement. Son programme réel est plus large : seules les mesures chiffrées ici sont jouées.'}
          </p>
        </section>

        <AnimatePresence>
          {ended && (
            <motion.section className="mp-verdict" id="bilan" initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 18 }}>
              <div>
                <span className="mp-overline">Bilan du mandat · mai 2032</span>
                <h2>Ce que vos cinq ans ont changé</h2>
                <div className="mp-verdict-score">
                  <ScoreRing score={game.score} color={rank.color} size={112} />
                  <AnimatedNumber className="mp-verdict-number" value={game.score} from={0} duration={1.8} format={(v) => String(Math.round(v))} />
                  <motion.span className="mp-verdict-rank" style={{ color: rank.color, borderColor: rank.color }} initial={{ scale: 2.6, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: -6 }} transition={{ delay: 1.6, type: 'spring', stiffness: 300, damping: 13 }}>{rank.title}</motion.span>
                </div>
                {progress.best !== null && <p className="mp-verdict-best">Votre record : <b>{progress.best}</b></p>}
                <p>{adoptions.length === 0 ? 'Vous n’avez fait adopter aucune réforme : voici le pays « au fil de l’eau ». Recommencez en essayant un programme.' : `${adoptions.length} réforme${adoptions.length > 1 ? 's' : ''} adoptée${adoptions.length > 1 ? 's' : ''}. Comparé au même pays sans vos réformes :`}</p>
              </div>
              <ul>
                {(['homeless', 'foodAid', 'poverty', 'unemployment', 'workGain', 'noDoctor', 'debtRatio', 'deficit', 'rating', 'ghg'] as IndicatorKey[]).map((key, i) => (
                  <motion.li key={key} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.08 }}><span>{indicators[key].short}</span><strong>{indicators[key].format(now[key])}</strong><Comparison keyName={key} current={now} base={baseline[baseline.length - 1]} /></motion.li>
                ))}
              </ul>
            </motion.section>
          )}
        </AnimatePresence>

        <PersonasSection adoptions={adoptions} path={path} baseline={baseline} />

        <AchievementsSection unlocked={progress.unlocked} current={currentAchieved} fresh={fresh} />

        <div className="mp-layout">
          <div className="mp-col-main">
            <section className="mp-section" id="maslow">
              <header className="mp-section-head">
                <h2>La France vue par la pyramide de Maslow</h2>
                <p>Des besoins vitaux à l’avenir du pays, mesurés par des statistiques publiques. Cliquez sur un indicateur pour voir sa trajectoire.</p>
              </header>
              <div className="mp-pyramid">
                {maslowTiers.map((tier, ti) => {
                  const tones = tierTones(tier.keys, now, baseline[baseline.length - 1])
                  const health = tones.filter((t) => t === 'is-good').length - tones.filter((t) => t === 'is-bad').length
                  return (
                    <motion.div key={tier.id} id={`maslow-${tier.id}`} className={`mp-tier mp-tier-${tier.level} ${health > 0 ? 'is-up' : health < 0 ? 'is-down' : ''}`} initial={{ opacity: 0, scaleX: 0.92 }} whileInView={{ opacity: 1, scaleX: 1 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: ti * 0.08, type: 'spring', stiffness: 140, damping: 20 }}>
                      <div className="mp-tier-head">
                        <span className="mp-tier-level">{tier.level}</span>
                        <div>
                          <strong>{tier.title}</strong><small>{tier.question}</small>
                          <span className="mp-tier-health" aria-label="Indicateurs mieux ou moins bien que sans vos réformes">
                            {tones.map((tone, i) => <motion.i key={i} className={tone} initial={false} animate={{ scale: tone === 'is-neutral' ? 1 : [1.6, 1] }} transition={{ duration: 0.4 }} />)}
                          </span>
                        </div>
                      </div>
                      <div className="mp-kpis" style={{ '--n': tier.keys.length } as CSSProperties}>
                        {tier.keys.map((key) => <KpiCard key={key} keyName={key} path={path} baseline={baseline} selected={selected === key} onSelect={setSelected} />)}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </section>

            <section className="mp-section" id="finances">
              <header className="mp-section-head">
                <h2>Finances publiques et souveraineté</h2>
                <p>Ce qui conditionne votre marge de manœuvre : le coût de la dette, la confiance des prêteurs et des investisseurs.</p>
              </header>
              <div className="mp-kpis mp-kpis-finance">
                {financeKeys.map((key) => <KpiCard key={key} keyName={key} path={path} baseline={baseline} selected={selected === key} onSelect={setSelected} />)}
              </div>
              {now.outlook !== 0 && <p className="mp-outlook">Perspective de la note : <b>{now.outlook > 0 ? 'positive' : 'négative'}</b>. Les agences révisent leur note deux fois par an.</p>}
            </section>

            <section className="mp-section mp-focus" id="trajectoire" aria-live="polite">
              <header className="mp-section-head">
                <h2>{selectedDef.label}</h2>
                <p>Départ {selectedDef.format(start[selected])} · aujourd’hui {selectedDef.format(now[selected])} · source du point de départ : {selectedDef.source}.</p>
              </header>
              <TrajectoryChart path={path} baseline={baseline} def={selectedDef} />
              <details className="mp-table">
                <summary>Voir les valeurs en tableau</summary>
                <table>
                  <thead><tr><th>Trimestre</th><th>Avec vos décisions</th><th>Sans vos réformes</th></tr></thead>
                  <tbody>
                    {path.map((s, i) => <tr key={s.q}><td>{quarterLabel(s.q)}</td><td>{selectedDef.format(s[selected])}</td><td>{selectedDef.format(baseline[i][selected])}</td></tr>)}
                  </tbody>
                </table>
              </details>
            </section>
          </div>

          <aside className="mp-col-side">
            <section className="mp-section mp-journal" id="journal">
              <header className="mp-section-head"><h2>Journal du mandat</h2></header>
              {journal.length === 0 ? <p className="mp-empty">Rien encore. Adoptez une réforme ou lancez le temps.</p> : (
                <ol>
                  <AnimatePresence initial={false}>
                    {journal.slice(0, 14).map((entry) => (
                      <motion.li key={`${entry.q}-${entry.text}`} layout className={`is-${entry.tone}`} initial={{ opacity: 0, x: -24, backgroundColor: entry.tone === 'bad' ? '#f6e5e1' : entry.tone === 'good' ? '#e6f1ea' : '#efece5' }} animate={{ opacity: 1, x: 0, backgroundColor: 'rgba(0,0,0,0)' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.5 }}>
                        <time>{quarterLabel(entry.q)}</time><span>{entry.text}</span>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ol>
              )}
              {adoptions.length > 0 && <p className="mp-budget-sum"><Landmark size={14} /><span>Solde de vos réformes à plein régime : <b>{money(totalBudget)}</b> par an sur le déficit</span></p>}
            </section>
          </aside>
        </div>

        <section className="mp-section mp-catalog" id="reformes">
          <header className="mp-section-head">
            <h2>Catalogue des réformes</h2>
            <p>Inspirées des programmes et déclarations des candidats à l’automne 2026. Les montants sont des ordres de grandeur issus d’évaluations publiques ; les effets sont des hypothèses explicites, consultables pour chaque réforme.</p>
          </header>
          <div className="mp-filters" role="tablist" aria-label="Thèmes">
            {[{ id: 'all' as const, label: `Toutes (${reforms.length})` }, ...reformThemes].map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={theme === t.id} className={theme === t.id ? 'is-active' : ''} onClick={() => setTheme(t.id)}>
                {theme === t.id && <motion.span layoutId="mp-filter-pill" className="mp-filter-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span>{t.label}</span>
              </button>
            ))}
          </div>
          <motion.div className="mp-reforms" layout>
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleReforms.map((reform) => {
                const status = reformStatus(reform)
                const isAdopted = adoptedIds.has(reform.id)
                const adoption = adoptions.find((a) => a.id === reform.id)
                const planned = adoption !== undefined && adoption.q > q
                return (
                  <motion.article
                    key={reform.id}
                    layout
                    className={`mp-reform ${isAdopted ? 'is-adopted' : ''}`}
                    initial={{ opacity: 0, scale: 0.92, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.18 } }}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                  >
                    {isAdopted && (
                      <motion.span
                        className={`mp-stamp ${planned ? 'is-planned' : ''}`}
                        initial={justAdopted === reform.id && !reduce ? { scale: 3, opacity: 0, rotate: -35 } : false}
                        animate={{ scale: 1, opacity: 1, rotate: -11 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 15 }}
                        aria-hidden="true"
                      >
                        {planned ? 'Prévue' : 'Adoptée'}
                      </motion.span>
                    )}
                    <div className="mp-reform-top">
                      <span className="mp-reform-theme">{reformThemes.find((t) => t.id === reform.theme)?.label}</span>
                      <span className={`mp-reform-cost ${reform.budget > 0 ? 'is-bad' : reform.budget < 0 ? 'is-good' : ''}`}>{reform.budget === 0 ? 'Coût budgétaire nul' : `${money(reform.budget)} / an sur le déficit`}</span>
                    </div>
                    <h3>{reform.title}</h3>
                    <p>{reform.summary}</p>
                    <p className="mp-carriers">Portée par : {reform.carriers}</p>
                    <div className="mp-chips">{effectChips(reform)}</div>
                    <dl className="mp-reform-meta">
                      <div><dt>Entrée en vigueur</dt><dd>{reform.delay === 0 ? 'immédiate' : `${reform.delay} trim.`}</dd></div>
                      <div><dt>Opinion</dt><dd>{reform.popularity > 0 ? '+' : reform.popularity < 0 ? '−' : '±'}{Math.abs(reform.popularity)} pt</dd></div>
                    </dl>
                    <button type="button" className="mp-reform-more" onClick={() => setOpenReform(openReform === reform.id ? null : reform.id)} aria-expanded={openReform === reform.id}><Info size={13} />Hypothèses et limites</button>
                    <AnimatePresence initial={false}>
                      {openReform === reform.id && <motion.p className="mp-caveat" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>{reform.caveat}</motion.p>}
                    </AnimatePresence>
                    <div className="mp-reform-action">
                      {status.kind === 'open' && <motion.button type="button" className="mp-btn mp-btn-primary" onClick={(e) => adopt(reform, e)} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.9 }}><Flag size={15} />Faire adopter</motion.button>}
                      {status.kind === 'cancel' && <button type="button" className="mp-btn" onClick={() => cancel(reform)}><Undo2 size={15} />{status.text}</button>}
                      {status.kind === 'done' && <span className="mp-status is-done"><Check size={14} />{status.text}</span>}
                      {status.kind === 'blocked' && <span className="mp-status">{status.text}</span>}
                    </div>
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </section>

        <PresidentRecords path={path} scenario={scenario} />
        </>)}

        {tab !== 'budget' && <section className="mp-section mp-method" id="methode">
          <header className="mp-section-head"><h2>Comment fonctionne le simulateur</h2></header>
          <div className="mp-method-grid">
            <p><b>Point de départ.</b> Les valeurs de mai 2027 reprennent les dernières statistiques publiques connues à l’automne 2026 : Insee (dette, chômage, pauvreté), projet de budget 2027, Dares, Assurance maladie, Fondation pour le logement des défavorisés, Citepa, baromètre EY. La source de chaque indicateur s’affiche sous son graphique.</p>
            <p><b>Mécanique.</b> Chaque trimestre, le modèle calcule la croissance, le déficit et la dette ; le taux d’emprunt réagit à la dette, au déficit et à la note ; une agence révise la note deux fois par an. Le chômage suit la croissance (loi d’Okun), la pauvreté suit le chômage et les prix, le sans-abrisme suit la construction et le chômage. Le « sans réforme » applique les mêmes règles sans vos décisions.</p>
            <p><b>Score.</b> 50 correspond au pays sans vos réformes. Le score monte surtout quand la situation des six Français s’améliore, puis avec la dette, la note souveraine et la paix sociale. <b>Limites :</b> ce n’est pas une prévision ; les effets des réformes sont des ordres de grandeur affichés pour chaque mesure.</p>
          </div>
        </section>}
      </main>
      {tab === 'simulateur' && <SectionNav ended={ended} />}
      <ToastStack toasts={toasts} onDismiss={(id) => setToasts((list) => list.filter((t) => t.id !== id))} />
      <Bursts bursts={bursts} />
      <ScreenFlash flash={flash} />
      <HomeDesktopFooter />
      <MobileAppNav items={appNavItems} />
    </div>
  )
}
