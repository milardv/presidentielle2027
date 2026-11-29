import { reformById } from './reforms'
import { TERM_QUARTERS, simulate, type Adoption, type Scenario } from './simulation'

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
  { id: 'bardella', name: 'Jordan Bardella / Marine Le Pen', party: 'Rassemblement national', reforms: ['tva-energie', 'retraite-62', 'immigration', 'priorite-nationale', 'fraude', 'prisons', 'plan-sante', 'nucleaire', 'choc-offre'] },
  { id: 'zemmour', name: 'Éric Zemmour', party: 'Reconquête', reforms: ['immigration', 'priorite-nationale', 'impots-production', 'prisons'] },
]

export const candidateById = new Map(candidateProgrammes.map((c) => [c.id, c]))

// Schedules a programme over the term: each quarter, adopts pending reforms in priority order
// whenever the political capital allows it. Reforms that never fit are returned as dropped.
export function scheduleProgramme(programme: CandidateProgramme, scenario: Scenario) {
  const pending = programme.reforms.filter((id) => reformById.has(id))
  const adoptions: Adoption[] = []
  for (let t = 0; t < TERM_QUARTERS && pending.length > 0; t += 1) {
    let capital = simulate(adoptions, scenario, t)[t].capital
    for (const id of [...pending]) {
      const reform = reformById.get(id)!
      if (capital < reform.capital) continue
      adoptions.push({ id, q: t })
      capital -= reform.capital
      pending.splice(pending.indexOf(id), 1)
    }
  }
  return { adoptions, dropped: pending }
}
