// Below this gap the two sides are considered even.
const EVEN = 0.15

export function balanceTone(score: number): 'better' | 'worse' | 'even' {
  return score >= EVEN ? 'better' : score <= -EVEN ? 'worse' : 'even'
}

export function balanceLabel(score: number): string {
  return { better: 'penche du bon côté', worse: 'penche du mauvais côté', even: 'presque à l’équilibre' }[balanceTone(score)]
}

export function balanceSymbol(score: number): string {
  return { better: '▲', worse: '▼', even: '≈' }[balanceTone(score)]
}
