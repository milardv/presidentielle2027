import {
  Briefcase,
  ChevronDown,
  GraduationCap,
  HeartPulse,
  Landmark,
  Leaf,
  Shield,
  Vote,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { useState } from 'react'
import type { LeverEvidence } from '../../../data/candidateLeverEvidence.js'
import type { PolicyLeverId } from '../../../data/futureIndicators.js'
import type { CategoryProjection } from '../futureEngine'
import { IndicatorCard } from './IndicatorCard'

const icons: Record<string, LucideIcon> = {
  briefcase: Briefcase,
  landmark: Landmark,
  wallet: Wallet,
  'heart-pulse': HeartPulse,
  'graduation-cap': GraduationCap,
  shield: Shield,
  leaf: Leaf,
  vote: Vote,
}

interface FutureCategoryListProps {
  categories: CategoryProjection[]
  accent: string
  evidence: Partial<Record<PolicyLeverId, LeverEvidence>>
}

export function FutureCategoryList({ categories, accent, evidence }: FutureCategoryListProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set(categories.slice(0, 2).map((entry) => entry.category.id)))

  const toggle = (id: string) => {
    setOpenIds((current) => {
      const next = new Set(current)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className="future-categories">
      {categories.map((entry) => {
        const Icon = icons[entry.category.icon] ?? Briefcase
        const isOpen = openIds.has(entry.category.id)
        const neutral = entry.projections.length - entry.improving - entry.worsening

        return (
          <section key={entry.category.id}>
            <h2>
              <button type="button" onClick={() => toggle(entry.category.id)} aria-expanded={isOpen}>
                <Icon size={20} aria-hidden="true" />
                <span>{entry.category.label}</span>
                <span className="future-category-count">
                  {entry.improving > 0 ? <span className="is-better">▲ {entry.improving} mieux</span> : null}
                  {entry.worsening > 0 ? <span className="is-worse">▼ {entry.worsening} moins bien</span> : null}
                  {neutral > 0 ? <span>≈ {neutral} incertain{neutral > 1 ? 's' : ''}</span> : null}
                </span>
                <ChevronDown size={20} className={isOpen ? 'is-open' : undefined} aria-hidden="true" />
              </button>
            </h2>

            {isOpen ? (
              <div className="future-category-body">
                {entry.projections.map((projection) => (
                  <IndicatorCard key={projection.indicator.id} projection={projection} accent={accent} evidence={evidence} />
                ))}
              </div>
            ) : null}
          </section>
        )
      })}
    </div>
  )
}
