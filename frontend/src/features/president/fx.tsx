import { useEffect } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { Award, Newspaper, TrendingDown, TrendingUp, X } from 'lucide-react'
import type { BurstSpec, Toast } from './fxModel'

const easeOut = [0.22, 1, 0.36, 1] as const

export function AnimatedNumber({ value, format, from, duration = 0.6, className }: { value: number; format: (v: number) => string; from?: number; duration?: number; className?: string }) {
  const reduce = useReducedMotion()
  const mv = useMotionValue(from ?? value)
  const text = useTransform(mv, (v) => format(v))
  useEffect(() => {
    const controls = animate(mv, value, { duration: reduce ? 0 : duration, ease: easeOut })
    return () => controls.stop()
  }, [mv, value, duration, reduce])
  return <motion.span className={className}>{text}</motion.span>
}

const toastIcon = { good: TrendingUp, bad: TrendingDown, neutral: Newspaper, achievement: Award, 'persona-up': TrendingUp, 'persona-down': TrendingDown }

export function ToastStack({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: number) => void }) {
  const reduce = useReducedMotion()
  return (
    <div className="mp-toasts" aria-live="polite">
      <AnimatePresence initial={false} mode="popLayout">
        {toasts.map((toast) => {
          const Icon = toastIcon[toast.kind]
          return (
            <motion.div
              key={toast.id}
              layout
              className={`mp-toast is-${toast.kind}`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 80, scale: 0.85, rotate: 3 }}
              animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, x: 60, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            >
              <span className="mp-toast-icon"><Icon size={16} /></span>
              <div>
                <span className="mp-toast-tag">{toast.tag}</span>
                <strong>{toast.title}</strong>
                {toast.text && <p>{toast.text}</p>}
              </div>
              <button type="button" className="mp-toast-close" onClick={() => onDismiss(toast.id)} aria-label="Fermer"><X size={14} /></button>
              <motion.i className="mp-toast-timer" initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ duration: toast.ttl / 1000, ease: 'linear' }} />
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

export function Bursts({ bursts }: { bursts: BurstSpec[] }) {
  const reduce = useReducedMotion()
  if (reduce) return null
  return (
    <div className="mp-bursts" aria-hidden="true">
      {bursts.map((burst) => (
        <div key={burst.id} className="mp-burst" style={{ left: burst.x, top: burst.y }}>
          {burst.particles.map((p, i) => (
            <motion.i
              key={i}
              style={{ background: p.color, width: p.size, height: p.round ? p.size : p.size * 0.45, borderRadius: p.round ? '50%' : 1 }}
              initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.4 }}
              animate={{ x: p.dx, y: [0, p.dy, p.dy + 90], opacity: [1, 1, 0], rotate: p.rotate, scale: [0.4, 1.1, 0.8] }}
              transition={{ duration: 1.3, ease: 'easeOut', times: [0, 0.45, 1] }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export function ScreenFlash({ flash }: { flash: { id: number; tone: 'good' | 'bad' } | null }) {
  const reduce = useReducedMotion()
  if (!flash || reduce) return null
  return <motion.div key={flash.id} className={`mp-flash is-${flash.tone}`} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1, times: [0, 0.2, 1] }} aria-hidden="true" />
}

export function ScoreRing({ score, color, size = 58 }: { score: number; color: string; size?: number }) {
  const r = 23
  const c = 2 * Math.PI * r
  return (
    <svg className="mp-ring" width={size} height={size} viewBox="0 0 56 56" aria-hidden="true">
      <circle cx="28" cy="28" r={r} className="mp-ring-track" />
      <motion.circle
        cx="28" cy="28" r={r} className="mp-ring-fill" transform="rotate(-90 28 28)" strokeDasharray={c}
        initial={false}
        animate={{ strokeDashoffset: c * (1 - score / 100), stroke: color }}
        transition={{ type: 'spring', stiffness: 80, damping: 16 }}
      />
    </svg>
  )
}
