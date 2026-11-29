import { useEffect, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Award, BookOpen, ChartLine, Flag, Gauge, History, Landmark, ListTree, Newspaper, ScrollText, Triangle, Users, X } from 'lucide-react'
import { maslowTiers } from './indicators'

interface NavItem { id: string; label: string; icon: LucideIcon; children?: { id: string; label: string; level: number }[] }

const baseItems: NavItem[] = [
  { id: 'commandes', label: 'Commandes du mandat', icon: Gauge },
  { id: 'bilan', label: 'Bilan du mandat', icon: Flag },
  { id: 'francais', label: 'Six Français', icon: Users },
  { id: 'succes', label: 'Vos succès', icon: Award },
  { id: 'maslow', label: 'Pyramide de Maslow', icon: Triangle, children: maslowTiers.map((t) => ({ id: `maslow-${t.id}`, label: t.title, level: t.level })) },
  { id: 'finances', label: 'Finances publiques et souveraineté', icon: Landmark },
  { id: 'trajectoire', label: 'Trajectoire de l’indicateur', icon: ChartLine },
  { id: 'journal', label: 'Journal du mandat', icon: Newspaper },
  { id: 'reformes', label: 'Catalogue des réformes', icon: ScrollText },
  { id: 'bilans', label: 'Les bilans de vos prédécesseurs', icon: History },
  { id: 'methode', label: 'Comment fonctionne le simulateur', icon: BookOpen },
]

export function SectionNav({ ended }: { ended: boolean }) {
  const reduce = useReducedMotion()
  const items = ended ? baseItems : baseItems.filter((i) => i.id !== 'bilan')
  const order = items.flatMap((i) => [i.id, ...(i.children?.map((c) => c.id) ?? [])])
  const orderKey = order.join('|')
  const [active, setActive] = useState('commandes')
  const [hovered, setHovered] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  useEffect(() => {
    const ids = orderKey.split('|')
    const visible = new Set<string>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id)
        else visible.delete(entry.target.id)
      }
      const current = [...ids].reverse().find((id) => visible.has(id))
      if (current) setActive(current)
    }, { rootMargin: '-32% 0px -58% 0px' })
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [orderKey])

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    setActive(id)
    setOpen(false)
  }
  const isActive = (item: NavItem) => active === item.id || Boolean(item.children?.some((c) => c.id === active))

  return (
    <>
      <nav className="mp-rail" aria-label="Sections du simulateur">
        <motion.i className="mp-rail-progress" style={{ scaleY: progress }} aria-hidden="true" />
        <ul>
          {items.map((item) => {
            const Icon = item.icon
            const on = isActive(item)
            return (
              <li key={item.id} onMouseEnter={() => setHovered(item.id)} onMouseLeave={() => setHovered(null)}>
                <motion.button type="button" className={`mp-rail-btn ${on ? 'is-active' : ''}`} onClick={() => go(item.id)} aria-current={on ? 'true' : undefined} aria-label={item.label} whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }}>
                  {on && <motion.span layoutId="mp-rail-active" className="mp-rail-active" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                  <Icon size={16} />
                </motion.button>
                <AnimatePresence>
                  {hovered === item.id && (
                    <motion.span className="mp-rail-label" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={{ duration: 0.16 }}>{item.label}</motion.span>
                  )}
                </AnimatePresence>
                {item.children && (
                  <ul className="mp-rail-sub">
                    {item.children.map((child) => (
                      <li key={child.id} onMouseEnter={() => setHovered(child.id)} onMouseLeave={() => setHovered(null)}>
                        <motion.button type="button" className={`mp-rail-dot ${active === child.id ? 'is-active' : ''}`} onClick={() => go(child.id)} aria-label={`${child.level}. ${child.label}`} whileHover={{ scale: 1.25 }}>{child.level}</motion.button>
                        <AnimatePresence>
                          {hovered === child.id && (
                            <motion.span className="mp-rail-label" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={{ duration: 0.16 }}>{child.level}. {child.label}</motion.span>
                          )}
                        </AnimatePresence>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mp-fab-wrap">
        <AnimatePresence>
          {open && (
            <motion.nav
              className="mp-fab-menu"
              aria-label="Sections du simulateur"
              initial={{ opacity: 0, y: 16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            >
              <ul>
                {items.map((item, i) => {
                  const Icon = item.icon
                  return (
                    <motion.li key={item.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.025 }}>
                      <button type="button" className={isActive(item) ? 'is-active' : ''} onClick={() => go(item.id)}><Icon size={15} />{item.label}</button>
                      {item.children && (
                        <div className="mp-fab-sub">
                          {item.children.map((child) => <button key={child.id} type="button" className={active === child.id ? 'is-active' : ''} onClick={() => go(child.id)}>{child.level}. {child.label}</button>)}
                        </div>
                      )}
                    </motion.li>
                  )
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
        <motion.button type="button" className="mp-fab" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Sommaire" whileTap={{ scale: 0.9 }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={open ? 'x' : 'menu'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              {open ? <X size={20} /> : <ListTree size={20} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
    </>
  )
}
