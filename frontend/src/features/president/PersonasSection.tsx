import type { PointerEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { indicators } from './indicators'
import { PersonaArt } from './PersonaArt'
import { activeHooks, levelLabels, personaTimeline, personas, type Persona } from './personas'
import type { Adoption, Snapshot } from './simulation'

function PersonaCard({ persona, adoptions, path, baseline, index }: { persona: Persona; adoptions: Adoption[]; path: Snapshot[]; baseline: Snapshot[]; index: number }) {
  const reduce = useReducedMotion()
  const t = path.length - 1
  const { levels, changes } = personaTimeline(persona, adoptions, path, baseline)
  const level = levels[t]
  const hooks = activeHooks(persona, adoptions, t)
  const change = changes.find((c) => c.q === t)

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 18 })
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 200, damping: 18 })
  const onMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    px.set((event.clientX - rect.left) / rect.width - 0.5)
    py.set((event.clientY - rect.top) / rect.height - 0.5)
  }
  const onLeave = () => { px.set(0); py.set(0) }

  return (
    <motion.article
      className={`mp-persona is-level-${level}`}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.07, type: 'spring', stiffness: 160, damping: 20 }}
    >
      <motion.div
        key={change ? `change-${t}` : 'steady'}
        className="mp-persona-stage"
        initial={change && !reduce ? { scale: 0.94 } : false}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 11 }}
      >
        <PersonaArt persona={persona} level={level} />
        <AnimatePresence>
          {change && (
            <motion.span
              key={`bubble-${t}`}
              className={`mp-persona-bubble ${change.up ? 'is-good' : 'is-bad'}`}
              initial={{ opacity: 0, y: 16, scale: 0.4 }}
              animate={{ opacity: [0, 1, 1, 0], y: [16, -4, -8, -26], scale: [0.4, 1.15, 1, 0.9] }}
              transition={{ duration: 2.2, times: [0, 0.18, 0.75, 1] }}
            >
              {change.up ? '▲ Ça s’améliore !' : '▼ Ça se dégrade'}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <div className="mp-persona-body">
        <header>
          <h3>{persona.name}, {persona.age} ans <small>· {persona.place}</small></h3>
          <p>{persona.role}</p>
        </header>
        <div className="mp-persona-meter" aria-label={`Situation : ${levelLabels[level]}`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.i key={i} className={i <= level ? 'is-on' : ''} initial={false} animate={{ scaleY: i === level ? 1.6 : 1 }} transition={{ type: 'spring', stiffness: 400, damping: 14 }} />
          ))}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.b key={level} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }}>{levelLabels[level]}</motion.b>
          </AnimatePresence>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={level} className="mp-persona-story" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.25 }}>{persona.stories[level]}</motion.p>
        </AnimatePresence>
        {hooks.length > 0 && (
          <ul className="mp-persona-hooks">
            <AnimatePresence initial={false}>
              {hooks.map((hook) => (
                <motion.li key={hook.reform} className={hook.delta > 0 ? 'is-good' : 'is-bad'} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                  {hook.delta > 0 ? '▲' : '▼'} {hook.text}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
        <div className="mp-persona-factors">
          {persona.exposures.map(({ key }) => {
            const def = indicators[key]
            const diff = path[t][key] - baseline[t][key]
            const tone = Math.abs(diff) < 1e-3 || def.better === 0 ? '' : diff * def.better > 0 ? 'is-good' : 'is-bad'
            return <span key={key} className={tone} title={def.label}>{def.short} {def.format(path[t][key])}</span>
          })}
        </div>
        {changes.length > 0 && (
          <ol className="mp-persona-timeline">
            {changes.slice(-2).reverse().map((c) => <li key={c.q} className={c.up ? 'is-good' : 'is-bad'}><time>{c.label}</time> {c.up ? 'Mieux' : 'Moins bien'}</li>)}
          </ol>
        )}
      </div>
    </motion.article>
  )
}

export function PersonasSection({ adoptions, path, baseline }: { adoptions: Adoption[]; path: Snapshot[]; baseline: Snapshot[] }) {
  return (
    <section className="mp-section mp-personas" id="francais">
      <header className="mp-section-head">
        <h2>Six Français que vous gouvernez</h2>
        <p>Des personnages fictifs mais typiques. Leur vie suit les indicateurs qui les concernent, comparés au début du mandat et au pays sans vos réformes, et les mesures qui les touchent directement. Couleurs des indicateurs : mieux ou moins bien que sans vos réformes.</p>
      </header>
      <div className="mp-persona-grid">
        {personas.map((persona, i) => <PersonaCard key={persona.id} persona={persona} adoptions={adoptions} path={path} baseline={baseline} index={i} />)}
      </div>
    </section>
  )
}
