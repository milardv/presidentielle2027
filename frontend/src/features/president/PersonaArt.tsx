import type { CSSProperties } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { Level, Look, Persona } from './personas'

const skies = ['#7f8b9b', '#aeb9c5', '#dde6ee', '#f6e7c6', '#ffdca0']
const mouths = [
  'M56 59 Q62 53 68 59',
  'M57 58 Q62 55 67 58',
  'M57 57 Q62 57 67 57',
  'M57 56 Q62 60 67 56',
  'M56 55 Q62 63 68 55',
]

type Tier = 'bad' | 'mid' | 'good'
const tierOf = (level: Level): Tier => (level <= 1 ? 'bad' : level === 2 ? 'mid' : 'good')

function Hair({ look }: { look: Look }) {
  const { hair, hairStyle } = look
  if (hairStyle === 'bald') return null
  if (hairStyle === 'long') return <path d="M48 50 Q47 32 62 33 Q77 32 76 50 L77 66 Q72 62 71 50 Q62 42 53 50 Q52 62 47 66 Z" fill={hair} />
  if (hairStyle === 'ponytail') {
    return (
      <g fill={hair}>
        <path d="M49 49 Q48 33 62 33 Q76 33 75 49 Q70 40 62 41 Q54 40 49 49 Z" />
        <path className="mp-sway" d="M74 40 Q86 44 82 60 Q78 52 73 47 Z" />
      </g>
    )
  }
  if (hairStyle === 'bun') {
    return (
      <g fill={hair}>
        <circle cx="62" cy="31" r="6" />
        <path d="M49 49 Q48 34 62 34 Q76 34 75 49 Q71 41 62 41 Q53 41 49 49 Z" />
      </g>
    )
  }
  return <path d="M49 47 Q49 33 62 33 Q75 33 75 47 Q70 39 62 40 Q54 39 49 47 Z" fill={hair} />
}

function Figure({ look, level, accessory, reduce }: { look: Look; level: Level; accessory?: 'helmet' | 'apron'; reduce: boolean | null }) {
  const slump = level === 0 ? 4 : level === 1 ? 2 : 0
  const wave = level >= 3
  return (
    <motion.g
      animate={{ y: slump, rotate: level === 0 ? -3 : 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      style={{ originX: 0.5, originY: 1 }}
    >
      <g className={level === 4 && !reduce ? 'mp-hop' : 'mp-breathe'}>
        <rect x="53" y="92" width="7" height="20" rx="3" fill={look.bottom} />
        <rect x="64" y="92" width="7" height="20" rx="3" fill={look.bottom} />
        <rect x="48" y="64" width="28" height="32" rx="11" fill={look.top} />
        {accessory === 'apron' && <path d="M53 70 H71 V95 Q62 99 53 95 Z" fill="#fff" opacity=".9" />}
        <rect x="42" y="67" width="7" height="22" rx="3.5" fill={look.top} transform={`rotate(${level <= 1 ? 6 : 10} 45 68)`} />
        <motion.rect
          x="75" y="67" width="7" height="22" rx="3.5" fill={look.top}
          animate={wave && !reduce ? { rotate: [-150, -120, -150] } : { rotate: level <= 1 ? -6 : -10 }}
          transition={wave && !reduce ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.6 }}
          style={{ originX: 0.5, originY: 0.05 }}
        />
        <circle cx="62" cy="49" r="13" fill={look.skin} />
        <Hair look={look} />
        {look.beard && <path d="M51 53 Q52 64 62 65 Q72 64 73 53 Q70 60 62 60 Q54 60 51 53 Z" fill={look.hair} opacity=".85" />}
        <g className="mp-blink">
          <ellipse cx="57.5" cy="49" rx="1.6" ry="1.9" fill="#1f2630" />
          <ellipse cx="66.5" cy="49" rx="1.6" ry="1.9" fill="#1f2630" />
        </g>
        {level <= 1 && <path d="M54 44 L60 45.5 M70 44 L64 45.5" stroke="#1f2630" strokeWidth="1.2" strokeLinecap="round" />}
        {look.glasses && <g fill="none" stroke="#3b3b3b" strokeWidth="1"><circle cx="57.5" cy="49" r="3.4" /><circle cx="66.5" cy="49" r="3.4" /><path d="M61 49 H63" /></g>}
        {level >= 3 && <g fill="#e9907c" opacity=".55"><circle cx="53" cy="54" r="2.2" /><circle cx="71" cy="54" r="2.2" /></g>}
        <path className="mp-mouth" d={mouths[level]} style={{ d: `path("${mouths[level]}")` } as CSSProperties} fill="none" stroke="#5a2b22" strokeWidth="1.6" strokeLinecap="round" />
        {level === 0 && !reduce && <circle className="mp-tear" cx="56" cy="53" r="1.3" fill="#7fb4e6" />}
        {accessory === 'helmet' && <path d="M48 44 Q48 30 62 30 Q76 30 76 44 Z M46 44 H78 V46 H46 Z" fill="#f2c230" />}
      </g>
    </motion.g>
  )
}

function Weather({ level }: { level: Level }) {
  if (level === 0) {
    return (
      <g>
        <ellipse cx="150" cy="20" rx="30" ry="10" fill="#5f6977" />
        <ellipse cx="128" cy="24" rx="16" ry="8" fill="#5f6977" />
        <g className="mp-rain" stroke="#c8d6e5" strokeWidth="1.2" strokeLinecap="round">
          {[118, 130, 142, 154, 166, 178].map((x, i) => <line key={x} x1={x} y1={32 + (i % 2) * 6} x2={x - 3} y2={40 + (i % 2) * 6} />)}
        </g>
      </g>
    )
  }
  if (level === 1) return <g><ellipse cx="150" cy="20" rx="26" ry="9" fill="#8f99a6" /><ellipse cx="130" cy="23" rx="14" ry="7" fill="#8f99a6" /></g>
  if (level === 2) return <g opacity=".8"><ellipse className="mp-drift" cx="160" cy="18" rx="18" ry="6" fill="#fff" /></g>
  return (
    <g>
      <g className="mp-spin" style={{ transformOrigin: '172px 22px' }} stroke="#f3b33d" strokeWidth="2" strokeLinecap="round">
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4
          return <line key={i} x1={172 + Math.cos(a) * 13} y1={22 + Math.sin(a) * 13} x2={172 + Math.cos(a) * 18} y2={22 + Math.sin(a) * 18} />
        })}
      </g>
      <circle cx="172" cy="22" r="9" fill="#f7c64b" />
      {level === 4 && (
        <g className="mp-float" fill="#e05d6f">
          <path d="M92 40 q-3 -4 0 -6 q3 -2 3 2 q0 -4 3 -2 q3 2 0 6 l-3 3 z" />
          <path d="M100 26 q-2 -3 0 -4.5 q2 -1.5 2.2 1.5 q0 -3 2.2 -1.5 q2 1.5 0 4.5 l-2.2 2.2 z" />
        </g>
      )}
    </g>
  )
}

const sign = (x: number, y: number, w: number, text: string, fill = '#fff', color = '#1f2630') => (
  <g>
    <rect x={x} y={y} width={w} height="11" rx="2" fill={fill} stroke="#1f2630" strokeWidth=".6" />
    <text x={x + w / 2} y={y + 8} textAnchor="middle" fontSize="6.5" fontWeight="700" fill={color} fontFamily="system-ui, sans-serif">{text}</text>
  </g>
)

function Scene({ persona, tier }: { persona: string; tier: Tier }) {
  switch (`${persona}-${tier}`) {
    case 'karim-bad':
      return <g><rect x="112" y="84" width="58" height="12" rx="4" fill="#8a6a55" /><rect x="110" y="94" width="62" height="14" rx="4" fill="#7a5c4a" /><rect x="176" y="80" width="18" height="14" rx="1.5" fill="#2c3440" /><rect className="mp-flicker" x="178" y="82" width="14" height="10" fill="#7fa6c9" /><rect x="183" y="94" width="4" height="18" fill="#2c3440" /></g>
    case 'karim-mid':
      return <g><path d="M135 112 L145 96 M175 112 L165 96" stroke="#7a5c4a" strokeWidth="2.5" /><rect x="120" y="56" width="70" height="42" rx="2" fill="#fff" stroke="#3a3f47" strokeWidth="1.2" />{sign(130, 61, 50, 'FORMATION', '#e8eef5')}<path d="M128 80 H182 M128 87 H170" stroke="#9aa5b1" strokeWidth="2" strokeLinecap="round" /></g>
    case 'karim-good':
      return <g><rect x="112" y="92" width="80" height="6" fill="#5b6470" /><rect x="118" y="98" width="5" height="14" fill="#5b6470" /><rect x="181" y="98" width="5" height="14" fill="#5b6470" /><rect x="140" y="84" width="30" height="8" fill="#9aa5b1" /><g className="mp-sparks" fill="#ffb02e"><circle cx="155" cy="80" r="1.6" /><circle cx="160" cy="76" r="1.2" /><circle cx="150" cy="75" r="1" /><circle cx="163" cy="81" r="1" /></g>{sign(120, 60, 56, 'CDI · SOUDEUR', '#dff1e6', '#23603f')}</g>
    case 'sophie-bad':
      return <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={124 + i * 2} y={100 - i * 7} width="34" height="7" rx="1" fill="#fff" stroke="#9aa5b1" strokeWidth=".6" />)}<text x="141" y="84" textAnchor="middle" fontSize="7" fontWeight="800" fill="#b44c3f" transform="rotate(-12 141 84)" fontFamily="system-ui, sans-serif">IMPAYÉ</text><rect x="166" y="66" width="26" height="46" rx="2" fill="#e9eef2" stroke="#9aa5b1" /><rect x="168" y="70" width="22" height="18" fill="#fff" /><path d="M168 79 H190" stroke="#cfd8e0" /></g>
    case 'sophie-mid':
      return <g><rect x="122" y="58" width="66" height="54" fill="#eef3f6" stroke="#9aa5b1" /><rect x="149" y="64" width="12" height="4" fill="#d9544a" /><rect x="153" y="60" width="4" height="12" fill="#d9544a" />{[0, 1, 2].map((i) => <rect key={i} x={128 + i * 20} y="80" width="12" height="10" fill="#bcd4e6" />)}<rect x="148" y="96" width="14" height="16" fill="#7fb7a4" /></g>
    case 'sophie-good':
      return <g><path d="M120 80 L155 56 L190 80 Z" fill="#c9667a" /><rect x="124" y="80" width="62" height="32" fill="#f7efe3" /><rect x="132" y="88" width="14" height="12" fill="#ffd98a" /><g className="mp-hop-soft"><circle cx="164" cy="94" r="4" fill="#f1c7a5" /><rect x="160" y="98" width="8" height="12" rx="3" fill="#f3b33d" /></g><g className="mp-hop-soft" style={{ animationDelay: '.3s' }}><circle cx="178" cy="96" r="3.5" fill="#f1c7a5" /><rect x="174.5" y="99.5" width="7" height="10" rx="3" fill="#5aa0d8" /></g></g>
    case 'lea-bad':
      return <g><rect x="112" y="58" width="80" height="54" fill="#5d6779" /><rect x="120" y="64" width="28" height="22" fill="#3c4453" />{[0, 1, 2, 3].map((i) => <line key={i} x1="120" x2="148" y1={68 + i * 5} y2={68 + i * 5} stroke="#2c323d" />)}<rect x="150" y="92" width="40" height="12" rx="3" fill="#8b7aa8" /><rect x="150" y="88" width="12" height="6" rx="2" fill="#efe7f7" /><rect className="mp-flicker" x="176" y="86" width="6" height="9" rx="1" fill="#9fd3ff" /></g>
    case 'lea-mid':
      return <g><rect x="122" y="88" width="64" height="5" fill="#8a6a55" /><rect x="126" y="93" width="4" height="19" fill="#8a6a55" /><rect x="178" y="93" width="4" height="19" fill="#8a6a55" /><rect x="140" y="80" width="18" height="8" fill="#fff" stroke="#9aa5b1" strokeWidth=".6" />{sign(124, 60, 60, 'MISSION LOCALE', '#e8eef5')}<circle cx="172" cy="80" r="4" fill="#d9a27c" /><rect x="168" y="84" width="8" height="4" fill="#2f4a6d" /></g>
    case 'lea-good':
      return <g><rect x="118" y="66" width="74" height="46" fill="#f7efe3" stroke="#8a6a55" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${118 + i * 12.3} 62 h12.3 v8 q-6 4 -12.3 0 z`} fill={i % 2 ? '#fff' : '#c9667a'} />)}{sign(128, 52, 54, 'BOULANGERIE', '#fff', '#8a4b2a')}<rect x="126" y="80" width="30" height="20" fill="#ffe7b8" /><ellipse cx="135" cy="92" rx="6" ry="3" fill="#d79a4a" /><ellipse cx="148" cy="90" rx="6" ry="3" fill="#c98b3c" /><rect x="164" y="80" width="18" height="32" fill="#8a6a55" /></g>
    case 'jean-bad':
      return <g><rect x="104" y="108" width="96" height="4" fill="#7a7f87" /><path d="M120 108 L146 72 L172 108 Z" fill="#4f7a5a" /><path d="M146 72 L152 108 H140 Z" fill="#3c5f45" /><rect x="176" y="98" width="18" height="10" fill="#c8a574" transform="rotate(-8 185 103)" /></g>
    case 'jean-mid':
      return <g><rect x="118" y="56" width="72" height="56" fill="#d9d4cb" stroke="#9aa5b1" />{[0, 1, 2].map((i) => <rect key={i} x={124 + i * 22} y="64" width="14" height="12" fill="#a9b6c3" />)}{sign(134, 82, 40, '115 · ACCUEIL', '#fff')}<rect x="146" y="96" width="16" height="16" fill="#6b5a4a" /></g>
    case 'jean-good':
      return <g><path d="M122 80 L155 58 L188 80 Z" fill="#b44c3f" /><rect x="126" y="80" width="58" height="32" fill="#f3ead8" /><rect className="mp-glow" x="134" y="86" width="14" height="12" fill="#ffd36b" /><rect x="160" y="92" width="12" height="20" fill="#6b5a4a" /><circle cx="169" cy="102" r="1" fill="#f3b33d" /><g fill="#4f9a62"><circle cx="192" cy="104" r="5" /><rect x="191" y="104" width="2" height="8" fill="#6b5a4a" /></g><g className="mp-float"><circle cx="112" cy="70" r="3" fill="none" stroke="#f3b33d" strokeWidth="1.5" /><path d="M115 70 H122 M120 70 V73" stroke="#f3b33d" strokeWidth="1.5" /></g></g>
    case 'monique-bad':
      return <g>{[0, 1, 2].map((i) => <g key={i}><rect x={118 + i * 22} y="96" width="16" height="4" fill="#5b6470" /><rect x={118 + i * 22} y="84" width="3" height="16" fill="#5b6470" /><rect x={119 + i * 22} y="100" width="2" height="12" fill="#5b6470" /><rect x={131 + i * 22} y="100" width="2" height="12" fill="#5b6470" /></g>)}<circle cx="176" cy="56" r="9" fill="#fff" stroke="#5b6470" /><path className="mp-clock-hand" d="M176 56 V50" stroke="#1f2630" strokeWidth="1.2" style={{ transformOrigin: '176px 56px' }} /><path d="M176 56 H180" stroke="#1f2630" strokeWidth="1.2" />{sign(118, 66, 56, 'RDV : 6 MOIS', '#fbe9e6', '#8f3a30')}</g>
    case 'monique-mid':
      return <g><rect x="132" y="66" width="50" height="34" rx="3" fill="#2c3440" /><rect x="135" y="69" width="44" height="28" fill="#cfe3f1" /><circle cx="157" cy="80" r="5" fill="#d9a27c" /><rect x="150" y="85" width="14" height="10" rx="3" fill="#fff" /><rect x="152" y="100" width="10" height="12" fill="#5b6470" /><rect x="142" y="110" width="30" height="2" fill="#5b6470" /></g>
    case 'monique-good':
      return <g><circle cx="160" cy="74" r="10" fill="#c68a5e" /><path d="M150 72 Q150 62 160 62 Q170 62 170 72 Q166 66 160 67 Q154 66 150 72 Z" fill="#2b2018" /><rect x="147" y="84" width="26" height="28" rx="9" fill="#fff" stroke="#cfd8e0" /><path d="M154 86 Q152 98 160 98 Q168 98 166 86" fill="none" stroke="#5b6470" strokeWidth="1.3" /><circle cx="160" cy="99" r="2" fill="#5b6470" />{[118, 128, 186].map((x, i) => <g key={x} className="mp-sway" style={{ transformOrigin: `${x}px 112px`, animationDelay: `${i * 0.4}s` }}><rect x={x - 0.75} y="100" width="1.5" height="12" fill="#4f9a62" /><circle cx={x} cy="99" r="3" fill={['#e05d6f', '#f3b33d', '#a678b5'][i]} /></g>)}</g>
    case 'thomas-bad':
      return <g><rect x="112" y="70" width="80" height="42" fill="#9aa0a8" /><path d="M112 70 L132 58 V70 L152 58 V70 L172 58 V70 L192 58 V70 Z" fill="#7e858e" /><path d="M126 82 l14 12 m0 -12 l-14 12" stroke="#5b6470" strokeWidth="1.5" />{sign(146, 84, 40, 'À VENDRE', '#fff', '#b44c3f')}</g>
    case 'thomas-mid':
      return <g><rect x="112" y="70" width="80" height="42" fill="#b9c1ca" /><path d="M112 70 L132 58 V70 L152 58 V70 L172 58 V70 L192 58 V70 Z" fill="#8e98a3" /><rect x="176" y="40" width="8" height="22" fill="#7e858e" /><circle className="mp-smoke" cx="180" cy="36" r="4" fill="#e1e6eb" />{[0, 1, 2].map((i) => <rect key={i} x={122 + i * 22} y="80" width="14" height="10" fill="#e8eef5" />)}</g>
    case 'thomas-good':
      return <g><rect x="112" y="70" width="80" height="42" fill="#cdd6df" /><path d="M112 70 L132 58 V70 L152 58 V70 L172 58 V70 L192 58 V70 Z" fill="#8e98a3" />{[176, 162].map((x, i) => <g key={x}><rect x={x} y="40" width="8" height="22" fill="#7e858e" /><circle className="mp-smoke" style={{ animationDelay: `${i * 0.7}s` }} cx={x + 4} cy="36" r="4" fill="#eef2f5" /></g>)}{[0, 1, 2].map((i) => <rect key={i} x={122 + i * 22} y="80" width="14" height="10" fill="#ffe49a" />)}{sign(118, 96, 50, 'ON RECRUTE', '#dff1e6', '#23603f')}</g>
    default:
      return null
  }
}

const accessories: Record<string, Partial<Record<Tier, 'helmet' | 'apron'>>> = { karim: { good: 'helmet' }, lea: { good: 'apron' } }

export function PersonaArt({ persona, level }: { persona: Persona; level: Level }) {
  const reduce = useReducedMotion()
  const tier = tierOf(level)
  return (
    <svg className="mp-persona-art" viewBox="0 0 200 124" role="img" aria-label={`${persona.name} : ${persona.stories[level]}`}>
      <motion.rect width="200" height="124" initial={false} animate={{ fill: skies[level] }} transition={{ duration: 0.8 }} />
      <rect y="112" width="200" height="12" fill={level <= 1 ? '#6f7680' : '#9bb08a'} />
      <Weather level={level} />
      <AnimatePresence initial={false}>
        <motion.g key={tier} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduce ? 0 : 0.45 }}>
          <Scene persona={persona.id} tier={tier} />
        </motion.g>
      </AnimatePresence>
      <Figure look={persona.look} level={level} accessory={accessories[persona.id]?.[tier]} reduce={reduce} />
    </svg>
  )
}
