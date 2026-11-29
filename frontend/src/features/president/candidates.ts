import { reformById } from './reforms'
import type { Adoption } from './simulation'

export interface CandidateProgramme { id: string; name: string; party: string; reforms: string[] }

// Reforms of the catalogue each candidate has publicly defended, in order of priority.
// Partial by construction: only measures present in the catalogue are played.
export const candidateProgrammes: CandidateProgramme[] = [
  { id: 'melenchon', name: 'Jean-Luc Mélenchon', party: 'La France insoumise', reforms: ['retraite-60', 'cotisations', 'isf', 'smic-1600', 'regles-ue', 'hlm-150k', 'encadrement-loyers', 'rsa-jeunes', 'planification'] },
  { id: 'roussel', name: 'Fabien Roussel', party: 'Parti communiste', reforms: ['retraite-60', 'cotisations', 'isf', 'smic-1600', 'plan-sante', 'nucleaire', 'hlm-150k', 'cheque-alimentaire'] },
  { id: 'tondelier', name: 'Marine Tondelier', party: 'Les Écologistes', reforms: ['zucman', 'isf', 'smic-1600', 'planification', 'hlm-150k', 'encadrement-loyers', 'cheque-alimentaire', 'rsa-jeunes', 'regularisation'] },
  { id: 'glucksmann', name: 'Raphaël Glucksmann', party: 'Place publique', reforms: ['zucman', 'defense-3', 'preference-europeenne', 'reconversion', 'planification', 'logement-d-abord', 'regularisation'] },
  { id: 'attal', name: 'Gabriel Attal', party: 'Renaissance', reforms: ['assurance-chomage', 'rsa-activite', 'prime-activite', 'fraude', 'reconversion', 'defense-3', 'allocation-unique'] },
  { id: 'philippe', name: 'Édouard Philippe', party: 'Horizons', reforms: ['retraite-65', 'economies-40', 'regle-or', 'assurance-chomage', 'niches', 'nucleaire', 'defense-3', 'choc-offre', 'fin-35h'] },
  { id: 'retailleau', name: 'Bruno Retailleau', party: 'Les Républicains', reforms: ['immigration', 'economies-40', 'regle-or', 'impots-production', 'fraude', 'assurance-chomage', 'rsa-activite', 'prisons', 'nucleaire', 'defense-3', 'choc-offre', 'allocation-unique'] },
  { id: 'lisnard', name: 'David Lisnard', party: 'Nouvelle Énergie', reforms: ['economies-100', 'retraite-65', 'csg-activite', 'impots-production', 'contrat-unique', 'fin-35h', 'choc-offre', 'immigration', 'prisons', 'defense-3', 'succession'] },
  { id: 'bardella', name: 'Jordan Bardella / Marine Le Pen', party: 'Rassemblement national', reforms: ['tva-energie', 'retraite-62', 'immigration', 'priorite-nationale', 'fraude', 'prisons', 'plan-sante', 'nucleaire', 'choc-offre'] },
  { id: 'zemmour', name: 'Éric Zemmour', party: 'Reconquête', reforms: ['immigration', 'priorite-nationale', 'impots-production', 'prisons'] },
]

export const candidateById = new Map(candidateProgrammes.map((c) => [c.id, c]))

// Adopts the whole programme at the inauguration.
export function programmeAdoptions(programme: CandidateProgramme): Adoption[] {
  return programme.reforms.filter((id) => reformById.has(id)).map((id) => ({ id, q: 0 }))
}
