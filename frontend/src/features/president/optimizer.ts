import type { IndicatorKey } from './indicators'
import { personaScore, personas } from './personas'
import { reformById, reforms } from './reforms'
import { TERM_QUARTERS, simulate, type Adoption, type Scenario, type Snapshot } from './simulation'
import { candidateProgrammes } from './candidates'

// Searches the catalogue for the set of reforms that maximises a weighted mix of five goals,
// measured at the end of the term against the country without reforms, over several world contexts.

export type Axis = 'securite' | 'dette' | 'emploi' | 'niveau' | 'maslow'

interface Component { key: IndicatorKey | 'gdp' | 'personas'; better: 1 | -1; scale: number }

export const axes: { id: Axis; label: string; hint: string; components: Component[] }[] = [
  {
    id: 'securite', label: 'Sécurité', hint: 'Emploi stable, soins, prix, prisons, paix civile',
    components: [
      { key: 'prisonDensity', better: -1, scale: 10 },
      { key: 'tension', better: -1, scale: 8 },
      { key: 'noDoctor', better: -1, scale: 0.5 },
      { key: 'inflation', better: -1, scale: 0.5 },
      { key: 'defense', better: 1, scale: 0.5 },
    ],
  },
  {
    id: 'dette', label: 'Dette', hint: 'Dette, déficit, note, charge d’intérêts',
    components: [
      { key: 'debtRatio', better: -1, scale: 4 },
      { key: 'deficit', better: -1, scale: 1 },
      { key: 'rating', better: 1, scale: 1 },
      { key: 'interest', better: -1, scale: 10 },
    ],
  },
  {
    id: 'emploi', label: 'Emploi', hint: 'Chômage, taux d’emploi, chômage de longue durée, jeunes',
    components: [
      { key: 'unemployment', better: -1, scale: 0.5 },
      { key: 'employmentRate', better: 1, scale: 0.6 },
      { key: 'longTerm', better: -1, scale: 2 },
      { key: 'neet', better: -1, scale: 0.8 },
    ],
  },
  {
    id: 'niveau', label: 'Niveau de vie', hint: 'Pauvreté, gain au travail, aide alimentaire, PIB',
    components: [
      { key: 'poverty', better: -1, scale: 0.5 },
      { key: 'workGain', better: 1, scale: 80 },
      { key: 'foodAid', better: -1, scale: 0.15 },
      { key: 'gdp', better: 1, scale: 1 },
    ],
  },
  {
    id: 'maslow', label: 'Maslow', hint: 'Toit, besoins vitaux et situation des six Français',
    components: [
      { key: 'personas', better: 1, scale: 0.5 },
      { key: 'homeless', better: -1, scale: 25 },
      { key: 'hlmDemand', better: -1, scale: 0.15 },
      { key: 'housingStarts', better: 1, scale: 30 },
    ],
  },
]

export type Weights = Record<Axis, number>
export const defaultWeights: Weights = { securite: 1, dette: 1, emploi: 1, niveau: 1, maslow: 1 }

export const optimizerScenarios: Scenario[] = ['calme', 'recession', 'russie']

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

interface Context { scenario: Scenario; baseline: Snapshot[] }
const contexts = (scenarios: Scenario[]): Context[] => scenarios.map((scenario) => ({ scenario, baseline: simulate([], scenario) }))

function axisScores(adoptions: Adoption[], ctx: Context): Record<Axis, number> {
  const path = simulate(adoptions, ctx.scenario)
  const now = path[TERM_QUARTERS]
  const base = ctx.baseline[TERM_QUARTERS]
  const personasScore = personas.reduce((sum, p) => sum + personaScore(p, adoptions, path, ctx.baseline, TERM_QUARTERS), 0) / personas.length
  const out = {} as Record<Axis, number>
  for (const axis of axes) {
    let total = 0
    for (const c of axis.components) {
      const delta = c.key === 'personas' ? personasScore : c.key === 'gdp' ? (now.gdp / base.gdp - 1) * 100 : now[c.key] - base[c.key]
      total += clamp((delta * c.better) / c.scale, -3, 3)
    }
    out[axis.id] = total / axis.components.length
  }
  return out
}

export function evaluate(adoptions: Adoption[], weights: Weights, scenarios: Scenario[] = optimizerScenarios) {
  const ctxs = contexts(scenarios)
  return evaluateIn(adoptions, weights, ctxs)
}

function evaluateIn(adoptions: Adoption[], weights: Weights, ctxs: Context[]) {
  const sums = { securite: 0, dette: 0, emploi: 0, niveau: 0, maslow: 0 } as Record<Axis, number>
  for (const ctx of ctxs) {
    const s = axisScores(adoptions, ctx)
    for (const axis of axes) sums[axis.id] += s[axis.id] / ctxs.length
  }
  const weightSum = Math.max(1e-6, Object.values(weights).reduce((a, b) => a + b, 0))
  const total = axes.reduce((acc, axis) => acc + (sums[axis.id] * weights[axis.id]) / weightSum, 0)
  return { axes: sums, total }
}

const toAdoptions = (ids: string[]): Adoption[] => ids.map((id) => ({ id, q: 0 }))
const compatible = (ids: string[], id: string) => {
  const group = reformById.get(id)?.group
  return !group || !ids.some((other) => reformById.get(other)?.group === group)
}

export interface OptimalProgramme { ids: string[]; total: number; axes: Record<Axis, number> }

export function optimise(weights: Weights, maxReforms = 12, scenarios: Scenario[] = optimizerScenarios): OptimalProgramme {
  const ctxs = contexts(scenarios)
  const score = (ids: string[]) => evaluateIn(toAdoptions(ids), weights, ctxs).total
  let ids: string[] = []
  let best = score(ids)
  // Greedy: add, one at a time, the reform that improves the objective the most.
  while (ids.length < maxReforms) {
    let pick: string | null = null
    let pickScore = best
    for (const reform of reforms) {
      if (ids.includes(reform.id) || !compatible(ids, reform.id)) continue
      const s = score([...ids, reform.id])
      if (s > pickScore + 1e-4) { pick = reform.id; pickScore = s }
    }
    if (!pick) break
    ids = [...ids, pick]
    best = pickScore
  }
  // Local search: drop reforms that hurt, then try one-for-one swaps.
  for (const id of [...ids]) {
    const without = ids.filter((x) => x !== id)
    const s = score(without)
    if (s > best + 1e-4) { ids = without; best = s }
  }
  for (let i = 0; i < ids.length; i += 1) {
    const others = ids.filter((_, k) => k !== i)
    for (const reform of reforms) {
      if (ids.includes(reform.id) || !compatible(others, reform.id)) continue
      const swapped = ids.map((x, k) => (k === i ? reform.id : x))
      const s = score(swapped)
      if (s > best + 1e-4) { ids = swapped; best = s }
    }
  }
  const result = evaluateIn(toAdoptions(ids), weights, ctxs)
  return { ids, total: result.total, axes: result.axes }
}

export interface CandidateMatch { id: string; name: string; party: string; total: number; axes: Record<Axis, number>; common: string[]; size: number }

export function rankCandidates(optimal: string[], weights: Weights, scenarios: Scenario[] = optimizerScenarios): CandidateMatch[] {
  const ctxs = contexts(scenarios)
  return candidateProgrammes
    .map((c) => {
      const result = evaluateIn(toAdoptions(c.reforms), weights, ctxs)
      return { id: c.id, name: c.name, party: c.party, total: result.total, axes: result.axes, common: c.reforms.filter((id) => optimal.includes(id)), size: c.reforms.length }
    })
    .sort((a, b) => b.total - a.total)
}
