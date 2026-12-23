import type { SideEffectBalance } from '../../data/sideEffects.js'

const CENTER = { x: 180, y: 46 }
const ARM = 118
const MAX_ANGLE = 15

function Pan({ side, weight, disputed }: { side: 'better' | 'worse'; weight: number; disputed?: boolean }) {
  const columns = 4
  const size = 15
  const gap = 2
  const rows = Math.ceil(weight / columns)
  return (
    <>
      {Array.from({ length: weight }, (_, index) => {
        const row = Math.floor(index / columns)
        const inRow = row === rows - 1 ? weight - row * columns : columns
        const x = (index % columns) * (size + gap) - (inRow * (size + gap) - gap) / 2
        return <rect key={index} x={x} y={72 - (row + 1) * (size + gap)} width={size} height={size} rx={2} className={disputed ? 'is-disputed' : `is-${side}`} />
      })}
    </>
  )
}

/** Each square is one unit of weight; the beam leans towards the heavier side. */
export function EffectBalance({ balance, label }: { balance: SideEffectBalance; label: string }) {
  const angle = balance.score * MAX_ANGLE
  const radians = (angle * Math.PI) / 180
  const left = { x: CENTER.x - ARM * Math.cos(radians), y: CENTER.y - ARM * Math.sin(radians) }
  const right = { x: CENTER.x + ARM * Math.cos(radians), y: CENTER.y + ARM * Math.sin(radians) }

  return (
    <svg className="effect-balance" viewBox="0 0 360 216" role="img" aria-label={`${label} : ${balance.unfavourable} de poids défavorable, ${balance.favourable} favorable, ${balance.disputed} discuté.`}>
      <line x1={CENTER.x} y1={CENTER.y} x2={CENTER.x} y2={196} className="effect-balance-stand" />
      <line x1={CENTER.x - 34} y1={196} x2={CENTER.x + 34} y2={196} className="effect-balance-stand" />
      <g className="effect-balance-beam" style={{ transform: `rotate(${angle}deg)`, transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}>
        <line x1={CENTER.x - ARM} y1={CENTER.y} x2={CENTER.x + ARM} y2={CENTER.y} />
      </g>
      <circle cx={CENTER.x} cy={CENTER.y} r={6} className="effect-balance-pivot" />
      {(
        [
          ['worse', left, balance.unfavourable],
          ['better', right, balance.favourable],
        ] as const
      ).map(([side, point, weight]) => (
        <g key={side} className="effect-balance-pan" style={{ transform: `translate(${point.x}px, ${point.y}px)` }}>
          <path d="M0 0 L-46 72 M0 0 L46 72" />
          <line x1={-52} y1={73} x2={52} y2={73} />
          <Pan side={side} weight={weight} />
          <text x={0} y={92} textAnchor="middle">
            {side === 'worse' ? `▼ Défavorable : ${weight}` : `▲ Favorable : ${weight}`}
          </text>
        </g>
      ))}
    </svg>
  )
}
