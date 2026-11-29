export type ToastKind = 'good' | 'bad' | 'neutral' | 'achievement' | 'persona-up' | 'persona-down'

export interface Toast { id: number; kind: ToastKind; tag: string; title: string; text?: string; ttl: number }

export interface Particle { dx: number; dy: number; rotate: number; color: string; size: number; round: boolean }
export interface BurstSpec { id: number; x: number; y: number; particles: Particle[] }

export const confettiColors = ['#2b59c3', '#e1303c', '#f3b33d', '#cfd8e6', '#2f7d57']

export function makeParticles(count: number, colors: string[] = confettiColors, spread = 1): Particle[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = Math.random() * Math.PI * 2
    const distance = (40 + Math.random() * 110) * spread
    return {
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance * 0.8 - 50 * spread,
      rotate: Math.random() * 720 - 360,
      color: colors[i % colors.length],
      size: 5 + Math.random() * 5,
      round: Math.random() > 0.55,
    }
  })
}
