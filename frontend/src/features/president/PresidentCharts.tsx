import { useState, type PointerEvent } from 'react'
import { motion } from 'motion/react'
import { TERM_QUARTERS, quarterLabel, type Snapshot } from './simulation'
import type { IndicatorDef } from './indicators'

function domain(values: number[]) {
  let min = Math.min(...values)
  let max = Math.max(...values)
  if (max - min < 1e-6) { min -= 1; max += 1 }
  const pad = (max - min) * 0.12
  return [min - pad, max + pad] as const
}

export function Sparkline({ path, baseline, def }: { path: Snapshot[]; baseline: Snapshot[]; def: IndicatorDef }) {
  const w = 132
  const h = 34
  const values = path.map((s) => s[def.key])
  const base = baseline.map((s) => s[def.key])
  const [min, max] = domain([...values, ...base])
  const x = (i: number) => (i / TERM_QUARTERS) * (w - 4) + 2
  const y = (v: number) => h - 3 - ((v - min) / (max - min)) * (h - 6)
  const line = (arr: number[]) => arr.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const last = values.length - 1
  return (
    <svg className="mp-spark" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      {path.length > 1 && <polyline className="mp-spark-base" points={line(base)} />}
      <polyline className="mp-spark-line" points={line(values)} />
      <circle className="mp-spark-dot" cx={x(last)} cy={y(values[last])} r="3" />
    </svg>
  )
}

export function TrajectoryChart({ path, baseline, def }: { path: Snapshot[]; baseline: Snapshot[]; def: IndicatorDef }) {
  const [hover, setHover] = useState<number | null>(null)
  const w = 720
  const h = 260
  const m = { l: 56, r: 16, t: 16, b: 30 }
  const values = path.map((s) => s[def.key])
  const base = baseline.map((s) => s[def.key])
  const [min, max] = domain([...values, ...base])
  const x = (i: number) => m.l + (i / TERM_QUARTERS) * (w - m.l - m.r)
  const y = (v: number) => m.t + (1 - (v - min) / (max - min)) * (h - m.t - m.b)
  const line = (arr: number[]) => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('')
  const ticks = [0, 1, 2, 3].map((i) => min + ((max - min) * (i + 0.5)) / 4)
  const years = [0, 3, 7, 11, 15, 19]
  const onMove = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const px = ((event.clientX - rect.left) / rect.width) * w
    const i = Math.round(((px - m.l) / (w - m.l - m.r)) * TERM_QUARTERS)
    setHover(i < 0 || i >= path.length ? null : i)
  }
  const hv = hover === null ? null : { v: values[hover], b: base[hover] }
  return (
    <div className="mp-chart">
      <div className="mp-chart-legend">
        <span><i className="mp-key-you" />Avec vos décisions</span>
        <span><i className="mp-key-base" />Sans vos réformes</span>
      </div>
      <div className="mp-chart-frame">
        <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${def.label} : ${def.format(values[values.length - 1])} en ${quarterLabel(path.length - 1)}`} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
          {ticks.map((t) => (
            <g key={t}>
              <line className="mp-grid" x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} />
              <text className="mp-axis" x={m.l - 8} y={y(t) + 4} textAnchor="end">{def.format(t).replace(/ (%|M|Md€|Mt|000|€|% PIB)$/, '')}</text>
            </g>
          ))}
          {years.map((q) => <text key={q} className="mp-axis" x={x(q)} y={h - 8} textAnchor="middle">{q === 0 ? 'mai 2027' : 2027 + (q + 1) / 4}</text>)}
          <rect className="mp-future" x={x(path.length - 1)} y={m.t} width={Math.max(0, x(TERM_QUARTERS) - x(path.length - 1))} height={h - m.t - m.b} />
          <motion.path key={`base-${def.key}`} className="mp-line-base" d={line(base)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} />
          <motion.path key={`you-${def.key}`} className="mp-line-you" d={line(values)} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: 'easeInOut', delay: 0.15 }} />
          <circle className="mp-dot-pulse" cx={x(values.length - 1)} cy={y(values[values.length - 1])} r="5" />
          <circle className="mp-dot" cx={x(values.length - 1)} cy={y(values[values.length - 1])} r="5" />
          {hover !== null && (
            <g>
              <line className="mp-cross" x1={x(hover)} x2={x(hover)} y1={m.t} y2={h - m.b} />
              <circle className="mp-dot" cx={x(hover)} cy={y(values[hover])} r="4.5" />
            </g>
          )}
          <rect x={m.l} y={m.t} width={w - m.l - m.r} height={h - m.t - m.b} fill="transparent" />
        </svg>
        {hover !== null && hv && (
          <div className="mp-tooltip" style={{ left: `${(x(hover) / w) * 100}%` }}>
            <strong>{quarterLabel(hover)}</strong>
            <span><i className="mp-key-you" />{def.format(hv.v)}</span>
            <span><i className="mp-key-base" />{def.format(hv.b)}</span>
          </div>
        )}
      </div>
    </div>
  )
}
