import type { IndicatorKey } from './indicators'
import { reformById } from './reforms'
import { quarterLabel, type Adoption, type Snapshot } from './simulation'

// Fictional but typical French people. Each one is exposed to a few indicators of the simulation;
// their situation is a weighted reading of how those indicators move compared with the start of the
// term and with the "no reform" path, plus the direct effect of the reforms that touch them.

export type Level = 0 | 1 | 2 | 3 | 4

export interface Exposure { key: IndicatorKey; weight: number; scale: number }
export interface Hook { reform: string; delta: number; text: string }

export interface Look {
  skin: string
  hair: string
  hairStyle: 'short' | 'long' | 'ponytail' | 'bun' | 'bald'
  top: string
  bottom: string
  beard?: boolean
  glasses?: boolean
}

export interface Persona {
  id: string
  name: string
  age: number
  place: string
  role: string
  look: Look
  exposures: Exposure[]
  stories: [string, string, string, string, string]
  hooks: Hook[]
}

export const levelLabels: Record<Level, string> = {
  0: 'Au bord de la rupture',
  1: 'En difficulté',
  2: 'Ça tient',
  3: 'Ça va mieux',
  4: 'Ça va bien',
}

export const personas: Persona[] = [
  {
    id: 'karim', name: 'Karim', age: 52, place: 'Roubaix', role: 'Ancien ouvrier du textile, au chômage depuis deux ans',
    look: { skin: '#c68a5e', hair: '#2b2018', hairStyle: 'short', top: '#4b6584', bottom: '#3a3f47', beard: true },
    exposures: [
      { key: 'longTerm', weight: 3, scale: 2.5 },
      { key: 'unemployment', weight: 2, scale: 0.5 },
      { key: 'vacancies', weight: 1, scale: 40 },
      { key: 'workGain', weight: 1, scale: 100 },
    ],
    stories: [
      'Fin de droits. Karim a vendu sa voiture et ne répond plus aux appels de France Travail.',
      'Les entretiens s’enchaînent sans suite. « Trop vieux », lui dit-on à demi-mot.',
      'Karim cherche toujours. Il fait quelques missions d’intérim l’hiver.',
      'Une formation qualifiante lui est proposée près de chez lui. Il s’y accroche.',
      'Karim est soudeur en CDI dans une PME de la métropole lilloise.',
    ],
    hooks: [
      { reform: 'reconversion', delta: 0.8, text: 'Le plan de reconversion lui finance une formation de soudeur.' },
      { reform: 'rsa-activite', delta: 0.2, text: 'Ses 15 heures d’activité le remettent dans un collectif, non sans contraintes.' },
      { reform: 'assurance-chomage', delta: -0.5, text: 'Le durcissement de l’assurance chômage raccourcit ses droits.' },
      { reform: 'retraite-60', delta: 0.4, text: 'La retraite à 60 ans rapproche sa sortie du marché du travail.' },
      { reform: 'retraite-65', delta: -0.5, text: 'La retraite à 65 ans l’oblige à tenir trois ans de plus.' },
      { reform: 'contrat-unique', delta: 0.3, text: 'Avec le contrat unique, les employeurs hésitent moins à embaucher un senior.' },
    ],
  },
  {
    id: 'sophie', name: 'Sophie', age: 34, place: 'Lille', role: 'Aide-soignante, deux enfants, payée au SMIC',
    look: { skin: '#f1c7a5', hair: '#8a4b2a', hairStyle: 'long', top: '#7fb7a4', bottom: '#44546a' },
    exposures: [
      { key: 'inflation', weight: 2, scale: 0.8 },
      { key: 'workGain', weight: 2, scale: 80 },
      { key: 'poverty', weight: 1, scale: 0.5 },
      { key: 'noDoctor', weight: 1, scale: 0.5 },
    ],
    stories: [
      'Découvert chaque mois, frigo vide le 20 : Sophie a poussé la porte des Restos du cœur.',
      'Les factures s’empilent et l’hôpital manque de bras. Sophie enchaîne les heures supplémentaires.',
      'Le budget est serré mais tient. Les vacances restent un luxe.',
      'Un peu d’air : Sophie a remboursé son découvert et inscrit sa fille au judo.',
      'Sophie respire : les enfants partiront en vacances cet été.',
    ],
    hooks: [
      { reform: 'smic-1600', delta: 0.8, text: 'Le SMIC à 1 600 € net lui rapporte environ 200 € de plus par mois.' },
      { reform: 'prime-activite', delta: 0.6, text: 'La prime d’activité augmente de 100 € par mois.' },
      { reform: 'plan-sante', delta: 0.4, text: 'Le plan santé recrute dans son service : moins de rappels sur ses repos.' },
      { reform: 'tva-energie', delta: 0.3, text: 'La TVA réduite allège sa facture de chauffage.' },
      { reform: 'cheque-alimentaire', delta: 0.3, text: 'La sécurité sociale de l’alimentation l’aide à mieux nourrir ses enfants.' },
      { reform: 'csg-activite', delta: 0.5, text: 'La baisse de la CSG ajoute environ 45 € à son salaire net.' },
      { reform: 'economies-100', delta: -0.5, text: 'Le grand plan d’économies gèle des postes dans son hôpital.' },
    ],
  },
  {
    id: 'lea', name: 'Léa', age: 20, place: 'Guéret (Creuse)', role: 'Sans diplôme, ni en emploi ni en formation',
    look: { skin: '#e7b48f', hair: '#1d1d1d', hairStyle: 'ponytail', top: '#c9667a', bottom: '#2f3e55' },
    exposures: [
      { key: 'neet', weight: 3, scale: 0.8 },
      { key: 'unemployment', weight: 1, scale: 0.5 },
      { key: 'poverty', weight: 1, scale: 0.5 },
    ],
    stories: [
      'Léa ne sort plus de sa chambre. Sans revenu ni permis, elle se sent invisible.',
      'Léa vit chez sa mère et enchaîne les refus. Le bus pour la ville passe deux fois par jour.',
      'La mission locale l’a reçue. Léa hésite entre plusieurs pistes.',
      'Léa a signé un contrat d’apprentissage dans une boulangerie.',
      'Diplôme en poche, Léa est embauchée et cherche son premier appartement.',
    ],
    hooks: [
      { reform: 'rsa-jeunes', delta: 0.6, text: 'Le RSA dès 18 ans lui donne de quoi passer son permis.' },
      { reform: 'reconversion', delta: 0.4, text: 'Le plan de formation ouvre des places en apprentissage près de chez elle.' },
      { reform: 'rsa-activite', delta: 0.2, text: 'L’accompagnement renforcé lui assigne une conseillère attitrée.' },
    ],
  },
  {
    id: 'jean', name: 'Jean', age: 41, place: 'Marseille', role: 'Sans domicile depuis une séparation',
    look: { skin: '#e9c2a0', hair: '#6b5a4a', hairStyle: 'short', top: '#6d6a4f', bottom: '#4a4a4a', beard: true },
    exposures: [
      { key: 'homeless', weight: 3, scale: 25 },
      { key: 'hlmDemand', weight: 2, scale: 0.12 },
      { key: 'housingStarts', weight: 1, scale: 30 },
      { key: 'foodAid', weight: 1, scale: 0.15 },
    ],
    stories: [
      'Le 115 ne répond plus. Jean dort sous une tente au bord de l’autoroute.',
      'Jean alterne la rue et des nuits d’hôtel social, au gré des places.',
      'Jean a une place en centre d’hébergement, à renouveler chaque mois.',
      'Une pension de famille l’a accueilli. Jean a retrouvé un petit boulot.',
      'Jean a signé le bail d’un studio. Il a récupéré la garde de son fils le week-end.',
    ],
    hooks: [
      { reform: 'logement-d-abord', delta: 1, text: 'Le plan Logement d’abord lui ouvre directement un logement accompagné.' },
      { reform: 'hlm-150k', delta: 0.5, text: 'La relance des HLM fait avancer son dossier de logement social.' },
      { reform: 'encadrement-loyers', delta: 0.2, text: 'L’encadrement des loyers rend un studio accessible avec son petit salaire.' },
      { reform: 'economies-100', delta: -0.4, text: 'Les coupes budgétaires réduisent les places d’hébergement d’urgence.' },
    ],
  },
  {
    id: 'monique', name: 'Monique', age: 74, place: 'Châteauroux', role: 'Retraitée, veuve, sans médecin traitant',
    look: { skin: '#f3d2bb', hair: '#e8e6e1', hairStyle: 'bun', top: '#a678b5', bottom: '#6b6b7b', glasses: true },
    exposures: [
      { key: 'noDoctor', weight: 3, scale: 0.4 },
      { key: 'inflation', weight: 2, scale: 0.8 },
      { key: 'poverty', weight: 1, scale: 0.5 },
    ],
    stories: [
      'Monique a renoncé à se soigner. Son diabète n’est plus suivi.',
      'Le premier rendez-vous est dans six mois, à 60 km. Elle repousse.',
      'Monique voit un médecin de temps en temps, par téléconsultation.',
      'Une maison de santé a ouvert dans sa ville : Monique y est suivie.',
      'Monique a un médecin traitant à dix minutes. Elle a repris la gym douce.',
    ],
    hooks: [
      { reform: 'regulation-medecins', delta: 0.7, text: 'La régulation de l’installation amène un jeune médecin dans sa ville.' },
      { reform: 'plan-sante', delta: 0.5, text: 'Le plan santé finance une maison de santé près de chez elle.' },
      { reform: 'tva-energie', delta: 0.3, text: 'La TVA réduite sur l’énergie allège sa facture de chauffage.' },
      { reform: 'economies-100', delta: -0.3, text: 'Le gel des prestations rogne sa petite pension.' },
    ],
  },
  {
    id: 'thomas', name: 'Thomas', age: 45, place: 'Annecy', role: 'Patron d’une PME industrielle de 40 salariés',
    look: { skin: '#d9a27c', hair: '#3a2a1f', hairStyle: 'short', top: '#2f4a6d', bottom: '#2b2b2b' },
    exposures: [
      { key: 'growth', weight: 2, scale: 0.5 },
      { key: 'oat', weight: 2, scale: 0.35 },
      { key: 'industry', weight: 1, scale: 0.3 },
      { key: 'fdi', weight: 1, scale: 80 },
      { key: 'tension', weight: 1, scale: 8 },
    ],
    stories: [
      'Carnet de commandes vide, crédit refusé : Thomas a mis l’usine en vente.',
      'Thomas gèle les embauches et repousse l’achat de la nouvelle machine.',
      'L’activité est stable. Thomas attend d’y voir plus clair pour investir.',
      'Thomas investit dans une ligne robotisée et embauche cinq personnes.',
      'Les commandes affluent : Thomas ouvre un second site et recrute quinze salariés.',
    ],
    hooks: [
      { reform: 'impots-production', delta: 0.6, text: 'La suppression des impôts de production lui laisse 60 000 € par an à investir.' },
      { reform: 'preference-europeenne', delta: 0.4, text: 'La préférence européenne lui ouvre des marchés publics.' },
      { reform: 'nucleaire', delta: 0.2, text: 'La relance du nucléaire sécurise le prix de son électricité.' },
      { reform: 'fin-35h', delta: 0.3, text: 'La fin des 35 heures lui donne de la souplesse sur les plannings.' },
      { reform: 'contrat-unique', delta: 0.3, text: 'Le contrat unique simplifie ses embauches.' },
      { reform: 'csg-activite', delta: 0.2, text: 'La baisse de la CSG rend ses offres d’emploi plus attractives.' },
      { reform: 'smic-1600', delta: -0.4, text: 'Le SMIC à 1 600 € alourdit sa masse salariale.' },
      { reform: 'cotisations', delta: -0.4, text: 'La hausse des cotisations rogne ses marges.' },
      { reform: 'frexit', delta: -1.5, text: 'La sortie de l’euro coupe ses fournisseurs et renchérit ses machines.' },
    ],
  },
]

const better: Partial<Record<IndicatorKey, 1 | -1>> = { workGain: 1, housingStarts: 1, growth: 1, industry: 1, fdi: 1 }
const direction = (key: IndicatorKey) => better[key] ?? -1

export function activeHooks(persona: Persona, adoptions: Adoption[], t: number) {
  return persona.hooks.filter((hook) => {
    const adoption = adoptions.find((a) => a.id === hook.reform)
    const reform = reformById.get(hook.reform)
    return adoption && reform && t >= adoption.q + reform.delay
  })
}

export function personaScore(persona: Persona, adoptions: Adoption[], path: Snapshot[], baseline: Snapshot[], t: number) {
  const start = path[0]
  const now = path[t]
  const base = baseline[t]
  let total = 0
  let weights = 0
  for (const { key, weight, scale } of persona.exposures) {
    const vsStart = (now[key] - start[key]) * direction(key) / scale
    const vsBase = (now[key] - base[key]) * direction(key) / scale
    total += weight * (0.4 * vsStart + 0.6 * vsBase)
    weights += weight
  }
  const hooks = activeHooks(persona, adoptions, t).reduce((sum, hook) => sum + hook.delta, 0)
  return total / weights + hooks
}

export function levelOf(score: number): Level {
  if (score <= -1.2) return 0
  if (score <= -0.4) return 1
  if (score < 0.4) return 2
  if (score < 1.2) return 3
  return 4
}

export function personaTimeline(persona: Persona, adoptions: Adoption[], path: Snapshot[], baseline: Snapshot[]) {
  const levels = path.map((_, t) => levelOf(personaScore(persona, adoptions, path, baseline, t)))
  const changes: { q: number; label: string; text: string; up: boolean }[] = []
  for (let t = 1; t < levels.length; t += 1) {
    if (levels[t] !== levels[t - 1]) changes.push({ q: t, label: quarterLabel(t), text: persona.stories[levels[t]], up: levels[t] > levels[t - 1] })
  }
  return { levels, changes }
}
