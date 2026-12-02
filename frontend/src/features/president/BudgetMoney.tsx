import { useMemo, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { ArrowDownToLine, ArrowUpFromLine, SlidersHorizontal } from 'lucide-react'
import { AnimatedNumber } from './fx'
import type { Choices, Settings } from './budget'
import {
  POPULATION, REFUNDS_2027, apu, computeMoney, functionById, leverTitle, missions, moneySources, revenueSources, spenders, spendingFunctions, squarify,
  stateRevenue, toCells, type MoneyState, type Slice,
} from './budgetMoney'

const nf0 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })
const nf1 = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const mdAbs = (v: number) => `${nf1.format(Math.abs(v))} Md€`
const signed = (v: number) => `${v > 0.05 ? '+' : v < -0.05 ? '−' : ''}${nf1.format(Math.abs(v))} Md€`
const perHead = (md: number) => `${nf0.format(Math.round((md * 1000) / POPULATION / 10) * 10)} €`

type View = 'out' | 'in'

export function BudgetMoney({ choices, settings, deficitPct }: { choices: Choices; settings: Settings; deficitPct: number }) {
  const [view, setView] = useState<View>('out')
  const money = useMemo(() => computeMoney(choices, settings), [choices, settings])
  return (
    <section className="mp-bp-block mp-money" aria-labelledby="mp-money-title">
      <h3 id="mp-money-title">Où va l’argent, d’où il vient</h3>
      <p className="mp-bp-block-lede">Le budget de l’État n’est qu’une partie de l’argent public : la Sécurité sociale et les collectivités dépensent ensemble presque deux fois plus. Voici la vue d’ensemble, puis le budget de l’État tel que vous le modifiez.</p>
      <div className="mp-money-switch" role="tablist" aria-label="Sens de lecture">
        {([['out', 'Où va l’argent', ArrowUpFromLine], ['in', 'D’où vient l’argent', ArrowDownToLine]] as const).map(([id, label, Icon]) => (
          <button key={id} type="button" role="tab" aria-selected={view === id} className={view === id ? 'is-active' : ''} onClick={() => setView(id)}>
            {view === id && <motion.span layoutId="mp-money-pill" className="mp-money-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <Icon size={14} />{label}
          </button>
        ))}
      </div>
      <motion.div key={view} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        {view === 'out' ? <Outflows money={money} /> : <Inflows money={money} deficitPct={deficitPct} />}
      </motion.div>
      <p className="mp-money-sources">Sources : budget de l’État 2027 tel que déposé (voir plus bas) ; {moneySources.map((s, i) => <span key={s.url}>{i > 0 && ' ; '}<a href={s.url} target="_blank" rel="noreferrer">{s.label}</a> <small>({s.publisher})</small></span>)}. Montants par habitant sur la base de {nf1.format(POPULATION)} millions d’habitants.</p>
    </section>
  )
}

function Stats({ items }: { items: { value: ReactNode; label: string }[] }) {
  return (
    <dl className="mp-money-stats">
      {items.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
    </dl>
  )
}

// 100 squares = 100 € : one square per euro, grouped by category.
function Waffle({ slices, total, unit, caption, note }: { slices: Slice[]; total: number; unit: string; caption: string; note?: ReactNode }) {
  const [active, setActive] = useState<string | null>(null)
  const cells = useMemo(() => toCells(slices).flatMap((c) => Array.from({ length: c.count }, () => c.id)), [slices])
  const sum = slices.reduce((s, x) => s + x.value, 0)
  const current = slices.find((s) => s.id === active)
  return (
    <figure className="mp-money-waffle" onMouseLeave={() => setActive(null)}>
      <figcaption>{caption}</figcaption>
      <div className="mp-money-waffle-body">
        <div className="mp-money-cells" role="img" aria-label={slices.map((s) => `${s.label} ${nf0.format((s.value / sum) * 100)} €`).join(', ')}>
          {cells.map((id, i) => {
            const slice = slices.find((s) => s.id === id)!
            return <motion.i key={i} className={active && active !== id ? 'is-dim' : ''} style={{ background: slice.color }} onMouseEnter={() => setActive(id)} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.004, type: 'spring', stiffness: 500, damping: 26 }} />
          })}
        </div>
        <ul className="mp-money-legend">
          {slices.map((s) => {
            const euros = (s.value / sum) * 100
            return (
              <li key={s.id} className={active && active !== s.id ? 'is-dim' : active === s.id ? 'is-active' : ''}>
                <button type="button" onMouseEnter={() => setActive(s.id)} onFocus={() => setActive(s.id)} onBlur={() => setActive(null)} aria-describedby={active === s.id ? 'mp-money-detail' : undefined}>
                  <i style={{ background: s.color }} />
                  <span>{s.label}</span>
                  <b>{nf0.format(euros)} €</b>
                  <small>≈ {nf0.format(Math.round((euros * total) / 100 / 5) * 5)} Md€</small>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      <p className="mp-money-detail" id="mp-money-detail" aria-live="polite">{current ? <><b>{current.label}.</b> {current.detail}</> : <>Survolez une couleur pour savoir ce qu’elle recouvre. {unit}</>}</p>
      {note && <p className="mp-money-note">{note}</p>}
    </figure>
  )
}

function Outflows({ money }: { money: MoneyState }) {
  const stateShare = (money.stateSpending / apu.spending2027) * 100
  return (
    <div className="mp-money-view">
      <Stats items={[
        { value: <>{nf0.format(apu.spending2027)} Md€</>, label: 'de dépense publique prévue en 2027' },
        { value: <>{nf1.format(apu.spendingPct2027)} %</>, label: 'de la richesse produite en un an (PIB)' },
        { value: <>{perHead(apu.spending2027)}</>, label: 'par habitant et par an, tous âges confondus' },
      ]} />

      <figure className="mp-money-spenders">
        <figcaption>Qui dépense ces {nf0.format(apu.spending2027)} Md€ ?</figcaption>
        <div className="mp-money-spenders-bar">
          {spenders.map((s) => (
            <div key={s.id} className={`is-${s.id}`} style={{ flexGrow: s.share }}>
              <b>{s.share} %</b><span>{s.label}</span><small>{s.detail}</small>
            </div>
          ))}
        </div>
        <div className="mp-money-bracket" style={{ marginLeft: `${spenders[0].share}%`, width: `${stateShare}%` }}>
          <span>Budget de l’État voté chaque automne : <AnimatedNumber value={money.stateSpending} format={mdAbs} />, soit {nf0.format(stateShare)} % de toute la dépense publique</span>
        </div>
      </figure>

      <Waffle
        slices={spendingFunctions}
        total={apu.spending2027}
        caption="Pour 100 € de dépense publique, où vont-ils ?"
        unit="Les montants en Md€ appliquent cette répartition au total de 2027."
        note={<>Répartition par fonction de 2023, la plus récente. Depuis, les intérêts ont bondi : {nf1.format(apu.interest2027)} Md€ prévus en 2027, soit environ {nf0.format((apu.interest2027 / apu.spending2027) * 100)} € sur 100, plus que la défense.</>}
      />

      <StateTreemap money={money} />
    </div>
  )
}

function StateTreemap({ money }: { money: MoneyState }) {
  const amounts = missions.map((m) => ({ ...m, live: Math.max(0.1, m.amount + (money.missionDelta[m.id] ?? 0)) }))
  const sizeKey = amounts.map((m) => m.live.toFixed(2)).join('|')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const tiles = useMemo(() => squarify(amounts.map((m) => ({ id: m.id, value: m.live })), 160, 100), [sizeKey])
  const [selected, setSelected] = useState(amounts[0].id)
  const total = money.stateSpending
  const pick = amounts.find((m) => m.id === selected) ?? amounts[0]
  const delta = money.missionDelta[pick.id] ?? 0
  const fn = functionById.get(pick.fn)!
  const lever = leverTitle(pick.lever)
  return (
    <figure className="mp-money-tree">
      <figcaption>Le budget de l’État, mission par mission</figcaption>
      <p className="mp-money-tree-lede">Chaque rectangle est proportionnel aux crédits 2027. La couleur reprend la catégorie du tableau des 100 €. Cliquez sur une mission.</p>
      <div className="mp-money-tree-grid">
        <div className="mp-money-tree-box" role="listbox" aria-label="Missions du budget de l’État">
          {tiles.map((t) => {
            const m = amounts.find((a) => a.id === t.id)!
            const f = functionById.get(m.fn)!
            const d = money.missionDelta[m.id] ?? 0
            const big = t.w >= 16 && t.h >= 10
            return (
              <button
                key={t.id} type="button" role="option" aria-selected={selected === t.id} aria-label={`${m.label} : ${mdAbs(m.live)}`}
                className={`${selected === t.id ? 'is-selected' : ''} ${Math.abs(d) > 0.05 ? (d > 0 ? 'is-up' : 'is-down') : ''}`}
                style={{ left: `${(t.x / 160) * 100}%`, top: `${t.y}%`, width: `${(t.w / 160) * 100}%`, height: `${t.h}%`, ['--tile' as string]: f.color }}
                onClick={() => setSelected(t.id)} onMouseEnter={() => setSelected(t.id)} onFocus={() => setSelected(t.id)}
              >
                {big && <><span>{m.label}</span><b>{nf1.format(m.live)}</b></>}
              </button>
            )
          })}
        </div>
        <div className="mp-money-tree-card" aria-live="polite" style={{ ['--tile' as string]: fn.color }}>
          <span className="mp-money-tree-fn"><i />{fn.label}</span>
          <h4>{pick.label}</h4>
          <strong><AnimatedNumber value={pick.live} format={mdAbs} /></strong>
          {Math.abs(delta) > 0.05 && <em className={delta > 0 ? 'is-up' : 'is-down'}>{signed(delta)} avec vos choix</em>}
          <dl>
            <div><dt>du budget de l’État</dt><dd>{nf1.format((pick.live / total) * 100)} %</dd></div>
            <div><dt>de toute la dépense publique</dt><dd>{nf1.format((pick.live / apu.spending2027) * 100)} %</dd></div>
            <div><dt>par habitant et par an</dt><dd>{perHead(pick.live)}</dd></div>
          </dl>
          {pick.detail && <p>{pick.detail}</p>}
          {lever && <p className="mp-money-tree-lever"><SlidersHorizontal size={12} />Manette « {lever} » dans l’onglet Dépenses</p>}
        </div>
      </div>
      <p className="mp-money-note">Hors du dessin : {mdAbs(REFUNDS_2027)} de remboursements et dégrèvements d’impôts (trop-perçus, crédits d’impôt) et les 74 Md€ versés directement aux collectivités et à l’Union européenne, présentés dans « D’où vient l’argent ».</p>
    </figure>
  )
}

function Inflows({ money, deficitPct }: { money: MoneyState; deficitPct: number }) {
  const borrowed = (deficitPct / apu.spendingPct2027) * 100
  return (
    <div className="mp-money-view">
      <Stats items={[
        { value: <>{nf0.format(apu.revenue2025)} Md€</>, label: 'de recettes publiques en 2025, dont 1 305 Md€ d’impôts et de cotisations' },
        { value: <>{nf1.format(apu.poPct2027)} %</>, label: 'du PIB prélevé en impôts et cotisations en 2027, contre 43,6 % en 2025' },
        { value: <AnimatedNumber value={borrowed} format={(v) => `${nf1.format(v)} €`} />, label: 'empruntés sur 100 € de dépense publique en 2027, avec vos choix' },
      ]} />
      <Waffle
        slices={revenueSources}
        total={apu.po2025}
        caption="Pour 100 € d’impôts et de cotisations, d’où viennent-ils ?"
        unit="Montants 2025, toutes administrations confondues."
        note={<>Le reste des recettes publiques (environ 257 Md€) vient surtout de la vente de services publics (cantines, transports, hôpital), des loyers et des dividendes.</>}
      />
      <StateWaterfall money={money} />
    </div>
  )
}

interface Step { id: string; label: string; detail?: string; from: number; to: number; kind: 'plus' | 'minus' | 'total' | 'loan'; delta?: number }

function StateWaterfall({ money }: { money: MoneyState }) {
  const steps: Step[] = []
  let run = 0
  const lines = stateRevenue.map((r) => ({ ...r, live: r.base + money.revenueDelta[r.id], delta: money.revenueDelta[r.id] }))
  for (const r of lines.filter((l) => l.base > 0)) { steps.push({ id: r.id, label: r.label, detail: r.detail, from: run, to: run + r.live, kind: 'plus', delta: r.delta }); run += r.live }
  steps.push({ id: 'gross', label: 'Recettes encaissées', from: 0, to: run, kind: 'total' })
  for (const r of lines.filter((l) => l.base < 0)) { steps.push({ id: r.id, label: r.label, detail: r.detail, from: run, to: run + r.live, kind: 'minus', delta: r.delta }); run += r.live }
  steps.push({ id: 'net', label: 'Ce que l’État garde', from: 0, to: run, kind: 'total' })
  steps.push({ id: 'loan', label: 'Emprunté sur les marchés', detail: 'Le déficit de l’État, financé par de nouvelles obligations', from: run, to: run + money.stateDeficit, kind: 'loan' })
  steps.push({ id: 'spend', label: 'Dépenses de l’État', from: 0, to: money.stateSpending, kind: 'total' })
  const max = Math.max(...steps.map((s) => Math.max(s.from, s.to))) * 1.02
  const borrowedPer100 = (money.stateDeficit / money.stateSpending) * 100
  return (
    <figure className="mp-money-fall">
      <figcaption>Comment l’État paie ses dépenses</figcaption>
      <p className="mp-money-fall-head">Sur 100 € dépensés par l’État, <AnimatedNumber className="mp-money-fall-big" value={borrowedPer100} format={(v) => `${nf0.format(v)} €`} /> sont empruntés.</p>
      <ol>
        {steps.map((s) => {
          const lo = Math.min(s.from, s.to)
          const width = (Math.abs(s.to - s.from) / max) * 100
          const value = s.to - s.from
          return (
            <li key={s.id} className={`is-${s.kind}`}>
              <span className="mp-money-fall-label"><b>{s.label}</b>{s.detail && <small>{s.detail}</small>}</span>
              <span className="mp-money-fall-track" aria-hidden="true">
                <motion.i initial={false} animate={{ left: `${(lo / max) * 100}%`, width: `${width}%` }} transition={{ type: 'spring', stiffness: 160, damping: 24 }} />
              </span>
              <span className="mp-money-fall-value">
                <AnimatedNumber value={s.kind === 'total' ? s.to : value} format={s.kind === 'total' ? mdAbs : signed} />
                {s.delta !== undefined && Math.abs(s.delta) > 0.05 && <small className={s.delta > 0 ? 'is-up' : 'is-down'}>{signed(s.delta)} vos choix</small>}
              </span>
            </li>
          )
        })}
      </ol>
    </figure>
  )
}
