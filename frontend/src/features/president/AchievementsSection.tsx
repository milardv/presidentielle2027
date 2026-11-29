import { motion } from 'motion/react'
import { Lock } from 'lucide-react'
import { achievements } from './gamification'

export function AchievementsSection({ unlocked, current, fresh }: { unlocked: Record<string, true>; current: string[]; fresh: string | null }) {
  const count = achievements.filter((a) => unlocked[a.id]).length
  return (
    <section className="mp-section mp-achievements" id="succes">
      <header className="mp-section-head mp-achievements-head">
        <div>
          <h2>Vos succès</h2>
          <p>Débloqués au fil de vos mandats et gardés d’une partie à l’autre. Un halo signale ceux atteints dans le mandat en cours.</p>
        </div>
        <div className="mp-achievements-count">
          <strong>{count}</strong><span>/ {achievements.length}</span>
          <i><motion.b initial={false} animate={{ width: `${(count / achievements.length) * 100}%` }} transition={{ type: 'spring', stiffness: 90, damping: 18 }} /></i>
        </div>
      </header>
      <ul className="mp-badges">
        {achievements.map((a, i) => {
          const isOn = Boolean(unlocked[a.id])
          const Icon = isOn ? a.icon : Lock
          return (
            <motion.li
              key={a.id}
              className={`mp-badge ${isOn ? 'is-on' : ''} ${current.includes(a.id) ? 'is-current' : ''}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: (i % 9) * 0.04 }}
              whileHover={{ y: -4, scale: 1.04 }}
            >
              <motion.span
                key={fresh === a.id ? 'fresh' : 'idle'}
                className="mp-badge-medal"
                initial={fresh === a.id ? { scale: 0.2, rotate: -200 } : false}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 12 }}
              >
                <Icon size={20} />
              </motion.span>
              <strong>{a.title}</strong>
              <small>{a.description}</small>
            </motion.li>
          )
        })}
      </ul>
    </section>
  )
}
