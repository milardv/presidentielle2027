import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { ArrowDown, ArrowUp, Check, FastForward, Flag, Info, Landmark, Minus, RotateCcw, SkipForward, StepForward, Undo2 } from 'lucide-react'
import { AppSiteHeader } from '../components/AppSiteHeader'
import { MobileAppNav } from '../components/MobileAppNav'
import { HomeDesktopFooter } from '../features/candidates/home/components/HomeDesktopFooter'
import { appNavItems } from '../navigation/appNavItems'
import { SeoHead } from '../seo/SeoHead'
import { presidentRouteSeo } from '../seo/appRoutesSeo.js'
import { reformById, reformThemes, reforms, driverMeta, type Driver, type Reform, type ReformTheme } from '../features/president/reforms'
import { TERM_QUARTERS, buildJournal, quarterLabel, scenarios, simulate, type Adoption, type Scenario, type Snapshot } from '../features/president/simulation'
import { financeKeys, indicators, maslowTiers, type IndicatorKey } from '../features/president/indicators'
import { candidateById, candidateProgrammes, scheduleProgramme } from '../features/president/candidates'
import { Sparkline, TrajectoryChart } from '../features/president/PresidentCharts'
import '../president-sim.css'

const STORAGE_KEY = 'moi-president-v1'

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
  const current = path[path.length - 1]
  const base = baseline[baseline.length - 1]
  return (
    <button type="button" className={`mp-kpi ${selected ? 'is-selected' : ''}`} onClick={() => onSelect(keyName)} aria-pressed={selected} title={def.label}>
      <span className="mp-kpi-label">{def.short}</span>
      <strong className="mp-kpi-value">{def.format(current[keyName])}</strong>
      <Sparkline path={path} baseline={baseline} def={def} />
      <Comparison keyName={keyName} current={current} base={base} />
    </button>
  )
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
  const { adoptions, q, scenario, candidate } = state

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) } catch { /* storage unavailable */ }
  }, [state])

  const path = useMemo(() => simulate(adoptions, scenario, q), [adoptions, scenario, q])
  const baseline = useMemo(() => simulate([], scenario, q), [scenario, q])
  const journal = useMemo(() => buildJournal(path, adoptions, scenario), [path, adoptions, scenario])
  const now = path[path.length - 1]
  const start = path[0]
  const ended = q >= TERM_QUARTERS
  const adoptedIds = new Set(adoptions.map((a) => a.id))
  const adoptedGroups = new Map(adoptions.flatMap((a) => { const r = reformById.get(a.id); return r?.group ? [[r.group, r] as const] : [] }))
  const visibleReforms = theme === 'all' ? reforms : reforms.filter((r) => r.theme === theme)
  const scenarioInfo = scenarios.find((s) => s.id === scenario)

  const advance = (steps: number) => setState((s) => ({ ...s, q: Math.min(TERM_QUARTERS, s.q + steps) }))
  const adopt = (reform: Reform) => setState((s) => ({ ...s, adoptions: [...s.adoptions, { id: reform.id, q: s.q }] }))
  const cancel = (reform: Reform) => setState((s) => ({ ...s, adoptions: s.adoptions.filter((a) => !(a.id === reform.id && a.q >= s.q)) }))
  const reset = () => setState((s) => ({ adoptions: [], q: 0, scenario: s.scenario }))
  const playCandidate = (id: string) => {
    const programme = candidateById.get(id)
    setState((s) => (programme ? { adoptions: scheduleProgramme(programme, s.scenario).adoptions, q: 0, scenario: s.scenario, candidate: id } : { adoptions: [], q: 0, scenario: s.scenario }))
  }
  const programme = candidate ? candidateById.get(candidate) : undefined
  const dropped = programme ? programme.reforms.filter((id) => !adoptedIds.has(id)) : []
  const lastPlanned = adoptions.reduce((max, a) => Math.max(max, a.q), 0)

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
    if (now.capital < reform.capital) return { kind: 'blocked' as const, text: `Capital politique insuffisant (${Math.floor(now.capital)} / ${reform.capital})` }
    return { kind: 'open' as const }
  }

  const selectedDef = indicators[selected]
  const totalBudget = adoptions.reduce((sum, a) => sum + (reformById.get(a.id)?.budget ?? 0), 0)

  return (
    <div className="mp-page edition-page">
      <SeoHead title={presidentRouteSeo.title} description={presidentRouteSeo.description} path={presidentRouteSeo.path} keywords={presidentRouteSeo.keywords} />
      <AppSiteHeader />
      <main className="mp-main">
        <section className="mp-hero">
          <div>
            <span className="mp-overline">Simulateur · mandat 2027-2032</span>
            <h1>Moi président<em>.</em></h1>
            <p className="mp-lede">Avant de juger, gouvernez. Vous entrez à l’Élysée en mai 2027 avec un pays endetté à 119 % de son PIB, 350 000 personnes sans domicile et 7,7 % de chômeurs. Choisissez vos réformes parmi celles que proposent les candidats, faites passer le temps et regardez ce qui change pour les Français.</p>
          </div>
          <ol className="mp-howto">
            <li><b>1</b>Choisissez des réformes : chacune coûte du capital politique et met du temps à produire ses effets.</li>
            <li><b>2</b>Avancez d’un trimestre ou d’un an. Les marchés, les agences de notation et l’opinion réagissent.</li>
            <li><b>3</b>Comparez chaque indicateur à la trajectoire « sans vos réformes ». Personne ne gagne sur tous les tableaux.</li>
          </ol>
        </section>

        <section className="mp-console" aria-label="Commandes du mandat">
          <div className="mp-clock">
            <span>Nous sommes en</span>
            <strong>{quarterLabel(q)}</strong>
            <div className="mp-term-track" aria-label={`${q} trimestres écoulés sur ${TERM_QUARTERS}`}>
              {Array.from({ length: TERM_QUARTERS }, (_, i) => <i key={i} className={i < q ? 'is-done' : ''} />)}
            </div>
          </div>
          <div className="mp-gauge">
            <span>Capital politique</span>
            <strong>{Math.max(0, Math.floor(now.capital))}<small> / 100</small></strong>
            <div className="mp-bar"><i style={{ width: `${Math.max(0, now.capital)}%` }} /></div>
          </div>
          <div className="mp-gauge">
            <span>Popularité</span>
            <strong>{Math.round(now.popularity)}<small> %</small></strong>
            <div className="mp-bar"><i style={{ width: `${now.popularity}%` }} /></div>
          </div>
          <label className="mp-scenario">
            <span>Contexte mondial</span>
            <select value={scenario} onChange={(e) => setState((s) => ({ ...s, scenario: e.target.value as Scenario }))}>
              {scenarios.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </label>
          <div className="mp-actions">
            <button type="button" className="mp-btn mp-btn-primary" onClick={() => advance(1)} disabled={ended}><StepForward size={16} />1 trimestre</button>
            <button type="button" className="mp-btn" onClick={() => advance(4)} disabled={ended}><SkipForward size={16} />1 an</button>
            <button type="button" className="mp-btn" onClick={() => advance(TERM_QUARTERS)} disabled={ended}><FastForward size={16} />Fin du mandat</button>
            <button type="button" className="mp-btn mp-btn-quiet" onClick={reset}><RotateCcw size={16} />Recommencer</button>
          </div>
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
              ? <>Le mandat repart de mai 2027 avec les {programme.reforms.length - dropped.length} réformes du catalogue que défend {programme.name.split(' / ')[0]}, adoptées dans l’ordre de ses priorités dès que le capital politique le permet (jusqu’en {quarterLabel(lastPlanned)}). {dropped.length > 0 && <>Faute de capital, pas adoptées : {dropped.map((id) => { const t = reformById.get(id)?.title ?? ''; return t.charAt(0).toLowerCase() + t.slice(1) }).join(' ; ')}.</>} Avancez le temps, retirez ou ajoutez des réformes pour tester des variantes.</>
              : 'Choisissez un candidat pour appliquer automatiquement les réformes du catalogue qu’il défend publiquement. Son programme réel est plus large : seules les mesures chiffrées ici sont jouées.'}
          </p>
        </section>

        {ended && (
          <section className="mp-verdict">
            <div>
              <span className="mp-overline">Bilan du mandat · mai 2032</span>
              <h2>Ce que vos cinq ans ont changé</h2>
              <p>{adoptions.length === 0 ? 'Vous n’avez fait adopter aucune réforme : voici le pays « au fil de l’eau ». Recommencez en essayant un programme.' : `${adoptions.length} réforme${adoptions.length > 1 ? 's' : ''} adoptée${adoptions.length > 1 ? 's' : ''}. Comparé au même pays sans vos réformes :`}</p>
            </div>
            <ul>
              {(['homeless', 'foodAid', 'poverty', 'unemployment', 'workGain', 'noDoctor', 'debtRatio', 'deficit', 'rating', 'ghg'] as IndicatorKey[]).map((key) => (
                <li key={key}><span>{indicators[key].short}</span><strong>{indicators[key].format(now[key])}</strong><Comparison keyName={key} current={now} base={baseline[baseline.length - 1]} /></li>
              ))}
            </ul>
          </section>
        )}

        <div className="mp-layout">
          <div className="mp-col-main">
            <section className="mp-section">
              <header className="mp-section-head">
                <h2>La France vue par la pyramide de Maslow</h2>
                <p>Des besoins vitaux à l’avenir du pays, mesurés par des statistiques publiques. Cliquez sur un indicateur pour voir sa trajectoire.</p>
              </header>
              <div className="mp-pyramid">
                {maslowTiers.map((tier) => (
                  <div key={tier.id} className={`mp-tier mp-tier-${tier.level}`}>
                    <div className="mp-tier-head">
                      <span className="mp-tier-level">{tier.level}</span>
                      <div><strong>{tier.title}</strong><small>{tier.question}</small></div>
                    </div>
                    <div className="mp-kpis" style={{ '--n': tier.keys.length } as CSSProperties}>
                      {tier.keys.map((key) => <KpiCard key={key} keyName={key} path={path} baseline={baseline} selected={selected === key} onSelect={setSelected} />)}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mp-section">
              <header className="mp-section-head">
                <h2>Finances publiques et souveraineté</h2>
                <p>Ce qui conditionne votre marge de manœuvre : le coût de la dette, la confiance des prêteurs et des investisseurs.</p>
              </header>
              <div className="mp-kpis mp-kpis-finance">
                {financeKeys.map((key) => <KpiCard key={key} keyName={key} path={path} baseline={baseline} selected={selected === key} onSelect={setSelected} />)}
              </div>
              {now.outlook !== 0 && <p className="mp-outlook">Perspective de la note : <b>{now.outlook > 0 ? 'positive' : 'négative'}</b>. Les agences révisent leur note deux fois par an.</p>}
            </section>

            <section className="mp-section mp-focus" aria-live="polite">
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
            <section className="mp-section mp-journal">
              <header className="mp-section-head"><h2>Journal du mandat</h2></header>
              {journal.length === 0 ? <p className="mp-empty">Rien encore. Adoptez une réforme ou faites passer le temps.</p> : (
                <ol>
                  {journal.slice(0, 14).map((entry, i) => <li key={`${entry.q}-${i}`} className={`is-${entry.tone}`}><time>{quarterLabel(entry.q)}</time><span>{entry.text}</span></li>)}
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
            <button type="button" role="tab" aria-selected={theme === 'all'} className={theme === 'all' ? 'is-active' : ''} onClick={() => setTheme('all')}>Toutes ({reforms.length})</button>
            {reformThemes.map((t) => <button key={t.id} type="button" role="tab" aria-selected={theme === t.id} className={theme === t.id ? 'is-active' : ''} onClick={() => setTheme(t.id)}>{t.label}</button>)}
          </div>
          <div className="mp-reforms">
            {visibleReforms.map((reform) => {
              const status = reformStatus(reform)
              const isAdopted = adoptedIds.has(reform.id)
              return (
                <article key={reform.id} className={`mp-reform ${isAdopted ? 'is-adopted' : ''}`}>
                  <div className="mp-reform-top">
                    <span className="mp-reform-theme">{reformThemes.find((t) => t.id === reform.theme)?.label}</span>
                    <span className={`mp-reform-cost ${reform.budget > 0 ? 'is-bad' : reform.budget < 0 ? 'is-good' : ''}`}>{reform.budget === 0 ? 'Coût budgétaire nul' : `${money(reform.budget)} / an sur le déficit`}</span>
                  </div>
                  <h3>{reform.title}</h3>
                  <p>{reform.summary}</p>
                  <p className="mp-carriers">Portée par : {reform.carriers}</p>
                  <div className="mp-chips">{effectChips(reform)}</div>
                  <dl className="mp-reform-meta">
                    <div><dt>Capital</dt><dd>{reform.capital}</dd></div>
                    <div><dt>Entrée en vigueur</dt><dd>{reform.delay === 0 ? 'immédiate' : `${reform.delay} trim.`}</dd></div>
                    <div><dt>Opinion</dt><dd>{reform.popularity > 0 ? '+' : reform.popularity < 0 ? '−' : '±'}{Math.abs(reform.popularity)} pt</dd></div>
                  </dl>
                  <button type="button" className="mp-reform-more" onClick={() => setOpenReform(openReform === reform.id ? null : reform.id)} aria-expanded={openReform === reform.id}><Info size={13} />Hypothèses et limites</button>
                  {openReform === reform.id && <p className="mp-caveat">{reform.caveat}</p>}
                  <div className="mp-reform-action">
                    {status.kind === 'open' && <button type="button" className="mp-btn mp-btn-primary" onClick={() => adopt(reform)}><Flag size={15} />Faire adopter</button>}
                    {status.kind === 'cancel' && <button type="button" className="mp-btn" onClick={() => cancel(reform)}><Undo2 size={15} />{status.text}</button>}
                    {status.kind === 'done' && <span className="mp-status is-done"><Check size={14} />{status.text}</span>}
                    {status.kind === 'blocked' && <span className="mp-status">{status.text}</span>}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="mp-section mp-method">
          <header className="mp-section-head"><h2>Comment fonctionne le simulateur</h2></header>
          <div className="mp-method-grid">
            <p><b>Point de départ.</b> Les valeurs de mai 2027 reprennent les dernières statistiques publiques connues à l’automne 2026 : Insee (dette, chômage, pauvreté), projet de budget 2027, Dares, Assurance maladie, Fondation pour le logement des défavorisés, Citepa, baromètre EY. La source de chaque indicateur s’affiche sous son graphique.</p>
            <p><b>Mécanique.</b> Chaque trimestre, le modèle calcule la croissance, le déficit et la dette ; le taux d’emprunt réagit à la dette, au déficit et à la note ; une agence révise la note deux fois par an. Le chômage suit la croissance (loi d’Okun), la pauvreté suit le chômage et les prix, le sans-abrisme suit la construction et le chômage. Le « sans réforme » applique les mêmes règles sans vos décisions.</p>
            <p><b>Limites.</b> Ce n’est pas une prévision. Les effets des réformes sont des ordres de grandeur, discutés par les économistes, et volontairement affichés. Les financements annoncés par les candidats ne sont comptés que s’ils figurent comme réformes à part (cotisations, ISF, taxe Zucman…). À vous de composer un programme cohérent.</p>
          </div>
        </section>
      </main>
      <HomeDesktopFooter />
      <MobileAppNav items={appNavItems} />
    </div>
  )
}

