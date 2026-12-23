import { useState, type PointerEvent } from 'react'
import { formatIndicatorValue, type IndicatorProjection } from '../futureEngine'

interface FutureFanChartProps {
  projection: IndicatorProjection
  accent: string
}

const WIDTH = 520
const HEIGHT = 210
const PAD = { left: 40, right: 16, top: 14, bottom: 26 }

export function FutureFanChart({ projection, accent }: FutureFanChartProps) {
  const [activeYear, setActiveYear] = useState<number | null>(null)
  const { indicator, path } = projection
  const baselineYear = Number.parseInt(indicator.baseline.date.slice(0, 4), 10)
  const observed = [...indicator.history.filter((point) => point.year < baselineYear), { year: baselineYear, value: indicator.baseline.value }]
  const future = path.filter((point) => point.year > baselineYear)
  const start = { year: baselineYear, trend: indicator.baseline.value, median: indicator.baseline.value, p10: indicator.baseline.value, p90: indicator.baseline.value }
  const projected = [start, ...future]

  const values = [...observed.map((point) => point.value), ...projected.flatMap((point) => [point.p10, point.p90, point.trend, point.median])]
  const rawMin = Math.min(...values)
  const rawMax = Math.max(...values)
  const padding = (rawMax - rawMin) * 0.08 || 1
  const minValue = rawMin - padding
  const maxValue = rawMax + padding
  const minYear = observed[0].year
  const maxYear = path[path.length - 1].year
  const x = (year: number) => PAD.left + ((year - minYear) / (maxYear - minYear)) * (WIDTH - PAD.left - PAD.right)
  const y = (value: number) => PAD.top + (1 - (value - minValue) / (maxValue - minValue)) * (HEIGHT - PAD.top - PAD.bottom)
  const line = (points: Array<[number, number]>) => points.map(([year, value], index) => `${index ? 'L' : 'M'}${x(year).toFixed(1)},${y(value).toFixed(1)}`).join(' ')
  const band = `${line(projected.map((point) => [point.year, point.p90]))} ${line([...projected].reverse().map((point) => [point.year, point.p10])).replace('M', 'L')} Z`
  const ticks = [rawMin, (rawMin + rawMax) / 2, rawMax]
  const timeline = [...observed.map((point) => point.year), ...future.map((point) => point.year)]

  const selectNearest = (event: PointerEvent<SVGSVGElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const pointerX = ((event.clientX - bounds.left) / bounds.width) * WIDTH
    setActiveYear(timeline.reduce((best, year) => (Math.abs(x(year) - pointerX) < Math.abs(x(best) - pointerX) ? year : best), timeline[0]))
  }

  const activeProjection = future.find((point) => point.year === activeYear)
  const activeObserved = observed.find((point) => point.year === activeYear)

  return (
    <figure className="future-chart">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`${indicator.label} : ${formatIndicatorValue(indicator.baseline.value, indicator)} aujourd’hui, ${formatIndicatorValue(projection.median, indicator)} en ${maxYear} avec le programme, ${formatIndicatorValue(projection.trend, indicator)} sans.`}
        onPointerMove={selectNearest}
        onPointerLeave={() => setActiveYear(null)}
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={PAD.left} x2={WIDTH - PAD.right} y1={y(tick)} y2={y(tick)} className="future-chart-grid" />
            <text x={PAD.left - 6} y={y(tick) + 3.5} textAnchor="end">{formatIndicatorValue(tick, indicator)}</text>
          </g>
        ))}
        <path d={band} fill={accent} opacity={0.14} />
        <path d={line(projected.map((point) => [point.year, point.trend]))} className="future-chart-trend" />
        <path d={line(observed.map((point) => [point.year, point.value]))} className="future-chart-history" />
        <path d={line(projected.map((point) => [point.year, point.median]))} fill="none" stroke={accent} strokeWidth={2.5} strokeLinejoin="round" />
        <circle cx={x(maxYear)} cy={y(projection.median)} r={4.5} fill={accent} className="future-chart-ring" />
        {activeYear !== null ? <line x1={x(activeYear)} x2={x(activeYear)} y1={PAD.top} y2={HEIGHT - PAD.bottom} className="future-chart-cursor" /> : null}
        {[minYear, baselineYear, maxYear].map((year, index) => (
          <text key={year} x={x(year)} y={HEIGHT - 8} textAnchor={index === 2 ? 'end' : 'middle'}>{year}</text>
        ))}
      </svg>
      <figcaption aria-live="polite">
        {activeProjection ? (
          <>
            <strong>{activeProjection.year}</strong> avec ce programme : {formatIndicatorValue(activeProjection.median, indicator)} (de {formatIndicatorValue(activeProjection.p10, indicator)} à{' '}
            {formatIndicatorValue(activeProjection.p90, indicator)}) · sans changement : {formatIndicatorValue(activeProjection.trend, indicator)}
          </>
        ) : activeObserved ? (
          <>
            <strong>{activeObserved.year}</strong> observé : {formatIndicatorValue(activeObserved.value, indicator)}
          </>
        ) : (
          <>
            <span className="future-key future-key-history" /> observé <span className="future-key" style={{ backgroundColor: accent }} /> avec ce programme{' '}
            <span className="future-key future-key-trend" /> sans changement · zone : 8 cas sur 10
          </>
        )}
      </figcaption>
    </figure>
  )
}
