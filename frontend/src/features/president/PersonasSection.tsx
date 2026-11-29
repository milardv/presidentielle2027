import { motion } from 'motion/react'
import { indicators } from './indicators'
import { PersonaArt } from './PersonaArt'
import { activeHooks, levelLabels, personaTimeline, personas, type Persona } from './personas'
import type { Adoption, Snapshot } from './simulation'

function PersonaCard({ persona, adoptions, path, baseline }: { persona: Persona; adoptions: Adoption[]; path: Snapshot[]; baseline: Snapshot[] }) {
  const t = path.length - 1
  const { levels, changes } = personaTimeline(persona, adoptions, path, baseline)
  const level = levels[t]
  const hooks = activeHooks(persona, adoptions, t)
  return (
    <article className={`mp-persona is-level-${level}`}>
      <PersonaArt persona={persona} level={level} />
      <div className="mp-persona-body">
        <header>
          <h3>{persona.name}, {persona.age} ans <small>· {persona.place}</small></h3>
          <p>{persona.role}</p>
        </header>
        <div className="mp-persona-meter" aria-label={`Situation : ${levelLabels[level]}`}>
          {[0, 1, 2, 3, 4].map((i) => <i key={i} className={i <= level ? 'is-on' : ''} />)}
          <motion.b key={level} initial={{ scale: 1.25, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>{levelLabels[level]}</motion.b>
        </div>
        <motion.p key={`${persona.id}-${level}`} className="mp-persona-story" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>{persona.stories[level]}</motion.p>
        {hooks.length > 0 && (
          <ul className="mp-persona-hooks">
            {hooks.map((hook) => <li key={hook.reform} className={hook.delta > 0 ? 'is-good' : 'is-bad'}>{hook.delta > 0 ? '▲' : '▼'} {hook.text}</li>)}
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
            {changes.slice(-2).reverse().map((change) => <li key={change.q} className={change.up ? 'is-good' : 'is-bad'}><time>{change.label}</time> {change.up ? 'Mieux' : 'Moins bien'}</li>)}
          </ol>
        )}
      </div>
    </article>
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
        {personas.map((persona) => <PersonaCard key={persona.id} persona={persona} adoptions={adoptions} path={path} baseline={baseline} />)}
      </div>
    </section>
  )
}
