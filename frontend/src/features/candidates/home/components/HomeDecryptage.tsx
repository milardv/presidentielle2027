import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { sideEffectMeasures } from '../../../../data/sideEffects.js'
import { sponsorshipPromises } from '../../../../data/sponsorships.js'

const reached = sponsorshipPromises.filter((entry) => entry.count >= 500).length

export function HomeDecryptage() {
  return (
    <section className="home-decryptage" aria-label="Décryptages">
      <Link to="/effets-de-bord">
        <h2>Bonne idée aujourd’hui, et dans dix ans ?</h2>
        <p>{sideEffectMeasures.length} mesures de tous les camps, avec leurs gains immédiats et leurs conséquences moins visibles.</p>
        <span>
          Voir les effets de bord <ArrowRight size={15} aria-hidden="true" />
        </span>
      </Link>
      <Link to="/parrainages">
        <h2>Qui aura ses 500 parrainages ?</h2>
        <p>
          {sponsorshipPromises.length} candidats se sont exprimés, {reached === 1 ? 'un seul dit' : `${reached} disent`} avoir assez de promesses.
        </p>
        <span>
          Suivre la collecte <ArrowRight size={15} aria-hidden="true" />
        </span>
      </Link>
    </section>
  )
}
