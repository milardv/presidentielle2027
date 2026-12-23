import { ExternalLink, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AppSiteHeader } from '../components/AppSiteHeader'
import { MethodDisclosure } from '../components/MethodDisclosure'
import { getCandidate2027ById } from '../data/candidates2027.js'
import { SIDE_EFFECTS_UPDATED_AT, getSupporterSource, sideEffectBalance, sideEffectMeasures, sideEffectPeriods, type SideEffectMeasure } from '../data/sideEffects.js'
import { HomeDesktopFooter } from '../features/candidates/home/components/HomeDesktopFooter'
import { HomeMobileNav } from '../features/candidates/home/components/HomeMobileNav'
import { formatFrenchDate } from '../features/candidates/shared/candidateUi'
import { EffectBalance } from '../features/sideEffects/EffectBalance'
import { ImpressionChart } from '../features/sideEffects/ImpressionChart'
import { MeasureTimeline } from '../features/sideEffects/MeasureTimeline'
import { balanceLabel } from '../features/sideEffects/balanceText'
import { sideEffectsRouteSeo } from '../seo/appRoutesSeo.js'
import { SeoHead } from '../seo/SeoHead'

const LAST_PERIOD = sideEffectPeriods.length - 1
const STEP_DELAY = 1800
const CONSENSUS = {
  fort: 'Les études lues vont dans le même sens.',
  moyen: 'Les études lues s’accordent sur une partie des effets seulement.',
  faible: 'Les études lues se contredisent.',
}

function MeasureDetail({ measure }: { measure: SideEffectMeasure }) {
  const [period, setPeriod] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const balance = sideEffectBalance(measure, period)
  const hiddenCount = measure.effects.filter((effect) => effect.hidden).length

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setTimeout(() => {
      setPeriod(period + 1)
      if (period + 1 >= LAST_PERIOD) setIsPlaying(false)
    }, STEP_DELAY)
    return () => window.clearTimeout(timer)
  }, [isPlaying, period])

  const togglePlay = () => {
    if (!isPlaying && period >= LAST_PERIOD) setPeriod(0)
    setIsPlaying(!isPlaying)
  }

  return (
    <>
      <div className="effect-stage">
        <div>
          <p className="effect-theme">{measure.theme}</p>
          <h2>{measure.title}</h2>
          <dl className="effect-promise">
            <div>
              <dt>La promesse</dt>
              <dd>{measure.promise}</dd>
            </div>
            <div>
              <dt>Le gain mis en avant</dt>
              <dd>{measure.headlineGain}</dd>
            </div>
          </dl>
        </div>
        <figure>
          <EffectBalance balance={balance} label={sideEffectPeriods[period].long} />
          <figcaption aria-live="polite">
            <strong>{sideEffectPeriods[period].long}</strong>, {balance.count > 0 ? `la balance ${balanceLabel(balance.score).replace('presque', 'est presque')}` : 'rien n’a encore changé'}
            {balance.disputed > 0 ? `. ${balance.disputed} de poids discuté, compté d’aucun côté` : ''}.
          </figcaption>
        </figure>
      </div>

      <div className="effect-slider">
        <button type="button" onClick={togglePlay} className="effect-play">
          {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />} {isPlaying ? 'Pause' : 'Faire passer le temps'}
        </button>
        <div>
          <input
            type="range"
            min={0}
            max={LAST_PERIOD}
            step={1}
            value={period}
            aria-label="Temps écoulé depuis l’adoption de la mesure"
            aria-valuetext={sideEffectPeriods[period].long}
            onChange={(event) => {
              setIsPlaying(false)
              setPeriod(Number(event.target.value))
            }}
          />
          <div className="effect-slider-labels" aria-hidden="true">
            {sideEffectPeriods.map((entry) => (
              <span key={entry.id} className={entry.id === period ? 'is-current' : undefined}>
                {entry.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <MeasureTimeline measure={measure} period={period} />

      <div className="effect-verdict">
        <div>
          <h3>Ce que disent les études</h3>
          <p className="effect-verdict-main">{measure.verdict}</p>
          <p>{measure.verdictReason}</p>
          <p>
            {CONSENSUS[measure.consensus]} {hiddenCount} effet{hiddenCount > 1 ? 's' : ''} sur {measure.effects.length} ne figure{hiddenCount > 1 ? 'nt' : ''} pas dans la promesse.
          </p>
        </div>
        <div>
          <h3>Ce que répondent ses partisans</h3>
          <ul>
            {measure.arguments.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Ce qui changerait la conclusion</h3>
          <ul>
            {measure.conditions.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="effect-supporters">
        <h3>Qui la propose</h3>
        <ul>
          {measure.supporters.map((supporter) => {
            const source = getSupporterSource(supporter)
            return (
              <li key={supporter.candidateId}>
                <Link to={`/candidats/${supporter.candidateId}`}>{getCandidate2027ById(supporter.candidateId)?.name ?? supporter.candidateId}</Link>
                <span>{supporter.position}</span>
                {source ? (
                  <a href={source.url} target="_blank" rel="noopener noreferrer">
                    {source.label} <ExternalLink size={11} aria-hidden="true" />
                  </a>
                ) : null}
              </li>
            )
          })}
        </ul>
      </div>
    </>
  )
}

export default function SideEffects() {
  const [searchParams, setSearchParams] = useSearchParams()
  const detailRef = useRef<HTMLElement>(null)
  const measure = sideEffectMeasures.find((entry) => entry.id === searchParams.get('mesure')) ?? sideEffectMeasures[0]

  const select = (id: string) => {
    setSearchParams({ mesure: id }, { replace: true, preventScrollReset: true })
    detailRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div className="edition-page relative min-h-screen bg-background-light font-display text-slate-900">
      <SeoHead
        title={sideEffectsRouteSeo.title}
        description={sideEffectsRouteSeo.description}
        path={sideEffectsRouteSeo.path}
        keywords={sideEffectsRouteSeo.keywords}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: sideEffectsRouteSeo.title,
          description: sideEffectsRouteSeo.description,
          inLanguage: 'fr-FR',
          dateModified: SIDE_EFFECTS_UPDATED_AT,
        }}
      />
      <AppSiteHeader containerClassName="w-full" />

      <main className="edition-main decryptage-main">
        <header className="decryptage-intro">
          <h1>Bonne idée aujourd’hui, et dans dix ans ?</h1>
          <p>
            Une mesure peut soulager tout de suite et coûter cher plus tard, ou l’inverse. Voici {sideEffectMeasures.length} propositions de tous les camps, suivies dans le temps, avec les effets que la promesse ne mentionne pas.
          </p>
        </header>

        <section className="decryptage-panel">
          <h2>La première impression, puis le recul</h2>
          <p>Le cercle vide montre l’équilibre des effets la première année, le point plein celui de tous les effets connus dix ans après. Choisissez une mesure pour la dérouler.</p>
          <ImpressionChart measures={sideEffectMeasures} selectedId={measure.id} onSelect={select} />
          <MethodDisclosure title="Comment la balance est calculée" formula="équilibre = (poids favorables − poids défavorables) ÷ (favorables + défavorables + discutés)">
            <p>Chaque effet vient d’une étude, d’une institution ou d’un calcul affiché. Son poids suit la même règle pour toutes les mesures :</p>
            <ul>
              <li>3 : des millions de personnes, ou au moins 0,3 % du PIB par an (environ 9 Md€) ;</li>
              <li>2 : des centaines de milliers de personnes, ou plusieurs milliards d’euros ;</li>
              <li>1 : un effet plus limité, ou qui s’atténue vite.</li>
            </ul>
            <p>
              Un effet sur lequel les études se contredisent est « discuté » : il ne penche d’aucun côté. Entre −15 % et +15 %, la balance est dite presque à l’équilibre. Le classement favorable ou défavorable et les poids sont des choix de la
              rédaction : ils ordonnent les effets connus, sans dire si une mesure est juste. La liberté, la dignité, la souveraineté ou la sécurité ressentie ne se pèsent pas ici.
            </p>
          </MethodDisclosure>
        </section>

        <section ref={detailRef} className="decryptage-panel effect-detail">
          <label className="effect-select">
            Mesure affichée
            <select value={measure.id} onChange={(event) => setSearchParams({ mesure: event.target.value }, { replace: true, preventScrollReset: true })}>
              {sideEffectMeasures.map((entry) => (
                <option key={entry.id} value={entry.id}>
                  {entry.shortTitle}
                </option>
              ))}
            </select>
          </label>
          <MeasureDetail key={measure.id} measure={measure} />
        </section>

        <p className="decryptage-next">
          Pour voir l’effet d’un programme entier sur le chômage, la dette ou les émissions, ouvrez « France 2032 » sur la fiche d’un candidat, par exemple{' '}
          <Link to="/candidats/edouard-philippe/france-2032">Édouard Philippe</Link>, <Link to="/candidats/marine-le-pen/france-2032">Marine Le Pen</Link> ou{' '}
          <Link to="/candidats/jean-luc-melenchon/france-2032">Jean-Luc Mélenchon</Link>. Mis à jour le {formatFrenchDate(SIDE_EFFECTS_UPDATED_AT)}.
        </p>
      </main>

      <HomeMobileNav />
      <HomeDesktopFooter />
    </div>
  )
}
