import { Calculator, ExternalLink } from 'lucide-react'
import type { ReactNode } from 'react'

interface MethodDisclosureProps {
  title?: string
  formula?: string
  children: ReactNode
  source?: { label: string; url: string }
}

export function MethodDisclosure({ title = 'Méthode de calcul', formula, children, source }: MethodDisclosureProps) {
  return (
    <details className="method-disclosure">
      <summary>
        <Calculator size={14} aria-hidden="true" /> {title}
      </summary>
      <div className="method-disclosure-body">
        {formula ? <p className="method-disclosure-formula">{formula}</p> : null}
        <div>{children}</div>
        {source ? (
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            {source.label} <ExternalLink size={12} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </details>
  )
}
