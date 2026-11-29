import type { LucideIcon } from 'lucide-react'
import { Anchor, Briefcase, Crown, Flag, HeartHandshake, House, Landmark, Leaf, Medal, Scale, Shield, Smile, Sparkles, Stethoscope, TrendingDown, Trophy, Users } from 'lucide-react'
import { levelOf, personaScore, personas, type Level } from './personas'
import { TERM_QUARTERS, type Adoption, type Scenario, type Snapshot } from './simulation'

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export interface GameState {
  path: Snapshot[]
  baseline: Snapshot[]
  adoptions: Adoption[]
  scenario: Scenario
  levels: Level[]
  score: number
}

// 50 = the country without your reforms. Mostly driven by how the six French people fare,
// then public finances and social cohesion.
export function gameState(path: Snapshot[], baseline: Snapshot[], adoptions: Adoption[], scenario: Scenario): GameState {
  const t = path.length - 1
  const now = path[t]
  const base = baseline[t]
  const scores = personas.map((p) => personaScore(p, adoptions, path, baseline, t))
  const wellbeing = scores.reduce((sum, s) => sum + clamp(s, -2.5, 2.5), 0) / scores.length
  const finance = clamp(-(now.debtRatio - base.debtRatio) / 4 + (now.rating - base.rating) * 0.5, -2.5, 2.5)
  const cohesion = clamp(-(now.tension - base.tension) / 10, -2.5, 2.5)
  const score = clamp(Math.round(50 + 14 * wellbeing + 4 * finance + 2 * cohesion), 0, 100)
  return { path, baseline, adoptions, scenario, levels: scores.map(levelOf), score }
}

export interface Rank { min: number; title: string; color: string }
export const ranks: Rank[] = [
  { min: 0, title: 'Crise de régime', color: '#b44c3f' },
  { min: 30, title: 'Mandat contesté', color: '#d0703f' },
  { min: 43, title: 'Au fil de l’eau', color: '#c9a227' },
  { min: 55, title: 'Mandat réformateur', color: '#5f9e57' },
  { min: 66, title: 'Mandat bâtisseur', color: '#2f7d57' },
  { min: 78, title: 'Mandat historique', color: '#2b59c3' },
]
export const rankOf = (score: number) => [...ranks].reverse().find((r) => score >= r.min) ?? ranks[0]

export interface Achievement { id: string; title: string; description: string; icon: LucideIcon; check: (g: GameState) => boolean }

const last = (g: GameState) => g.path[g.path.length - 1]
const ended = (g: GameState) => g.path.length === TERM_QUARTERS + 1
const afterYear = (g: GameState) => g.path.length > 4

export const achievements: Achievement[] = [
  { id: 'decret', title: 'Premier décret', description: 'Faire adopter une première réforme.', icon: Flag, check: (g) => g.adoptions.length > 0 },
  { id: 'reformateur', title: 'Réformateur', description: 'Faire adopter 8 réformes.', icon: Sparkles, check: (g) => g.adoptions.length >= 8 },
  { id: 'emploi', title: 'Le chômage recule', description: 'Passer sous 7 % de chômage.', icon: Briefcase, check: (g) => last(g).unemployment < 7 },
  { id: 'plein-emploi', title: 'Plein emploi', description: 'Passer sous 6 % de chômage.', icon: Trophy, check: (g) => last(g).unemployment < 6 },
  { id: 'toit', title: 'Un toit pour tous', description: 'Moins de 300 000 personnes sans domicile.', icon: House, check: (g) => last(g).homeless < 300 },
  { id: 'medecin', title: 'Un médecin pour chacun', description: 'Moins de 5 millions de Français sans médecin traitant.', icon: Stethoscope, check: (g) => last(g).noDoctor < 5 },
  { id: 'assiette', title: 'Assiettes pleines', description: 'Moins de 2 millions de recours à l’aide alimentaire.', icon: HeartHandshake, check: (g) => last(g).foodAid < 2 },
  { id: 'maastricht', title: 'Élève de Maastricht', description: 'Ramener le déficit sous 3 % du PIB.', icon: Scale, check: (g) => last(g).deficit < 3 },
  { id: 'dette', title: 'La dette reflue', description: 'Avoir moins de dette qu’à l’investiture, après un an.', icon: TrendingDown, check: (g) => afterYear(g) && last(g).debtRatio < g.path[0].debtRatio },
  { id: 'note', title: 'Retour en AA', description: 'Regagner la note AA- chez S&P.', icon: Medal, check: (g) => last(g).rating >= 18 },
  { id: 'climat', title: 'Cap 2030', description: 'Passer sous 300 Mt d’émissions.', icon: Leaf, check: (g) => last(g).ghg < 300 },
  { id: 'paix', title: 'Paix sociale', description: 'Tension sociale sous 30 après un an.', icon: Shield, check: (g) => afterYear(g) && last(g).tension < 30 },
  { id: 'cote', title: 'Cote d’amour', description: 'Plus de 45 % de popularité après un an.', icon: Smile, check: (g) => afterYear(g) && last(g).popularity >= 45 },
  { id: 'tous-mieux', title: 'Tout le monde va mieux', description: 'Les six Français vont mieux en même temps.', icon: Crown, check: (g) => g.levels.every((l) => l >= 3) },
  { id: 'solidaire', title: 'Personne ne décroche', description: 'Finir le mandat sans aucun des six Français en difficulté.', icon: Users, check: (g) => ended(g) && g.levels.every((l) => l >= 2) },
  { id: 'tempete', title: 'Capitaine dans la tempête', description: 'Finir un mandat de crise avec un score d’au moins 55.', icon: Anchor, check: (g) => ended(g) && g.scenario !== 'calme' && g.score >= 55 },
  { id: 'mandat', title: 'Cinq ans à l’Élysée', description: 'Aller au bout du mandat.', icon: Landmark, check: ended },
  { id: 'historique', title: 'Mandat historique', description: 'Atteindre un score de 78.', icon: Trophy, check: (g) => g.score >= 78 },
]

export const achievedIds = (g: GameState) => achievements.filter((a) => a.check(g)).map((a) => a.id)
