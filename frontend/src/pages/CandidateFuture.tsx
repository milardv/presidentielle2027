import { ExternalLink } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MethodDisclosure } from '../components/MethodDisclosure'
import { MobileAppNav } from '../components/MobileAppNav'
import { trajectoiresFranceReference } from '../data/candidatePolicyLevers.js'
import { FUTURE_HORIZON_YEAR, FUTURE_MODEL_UPDATED_AT, futureIndicators, leverDynamics, literatureSources, macroModel, policyLevers, type PolicyLeverId } from '../data/futureIndicators.js'
import { CandidateProfileTabs } from '../features/candidates/profile/components/CandidateProfileTabs'
import { ProfileErrorState } from '../features/candidates/profile/components/ProfileErrorState'
import { ProfileLoadingState } from '../features/candidates/profile/components/ProfileLoadingState'
import { ProfilePageHeader } from '../features/candidates/profile/components/ProfilePageHeader'
import { useCandidateProfile } from '../features/candidates/profile/hooks/useCandidateProfile'
import { formatFrenchDate, getCandidatePartyAccentColor } from '../features/candidates/shared/candidateUi'
import { FutureCategoryList } from '../features/future/components/FutureCategoryList'
import { FUTURE_DRAWS, buildCandidateFutureModel, formatDelta, type CandidateFutureModel, type FutureScenario } from '../features/future/futureEngine'
import { formatLeverValue } from '../features/future/futureModel.js'
import { appNavItems } from '../navigation/appNavItems'
import { buildCandidateFutureSeo, candidateFuturePath } from '../seo/candidateSeo.js'
import { SeoHead } from '../seo/SeoHead'
import { buildCanonicalUrl } from '../seo/site'

const SCENARIOS: Array<{ id: FutureScenario; label: string; note: string }> = [
  { id: 'full', label: 'Tout est voté', note: 'Le programme est adopté en entier, avec des délais réalistes : premier budget en 2028, paliers pour les retraites, chantiers pour les prisons.' },
  {
    id: 'negotiated',
    label: 'Sans majorité',
    note: 'Seule une partie de chaque mesure passe, selon ce qui dépend d’un décret, d’une loi ou d’une révision de la Constitution. Les mêmes parts s’appliquent à tous les candidats.',
  },
]

function findProjection(model: CandidateFutureModel, indicatorId: string) {
  return model.categories.flatMap((entry) => entry.projections).find((projection) => projection.indicator.id === indicatorId)
}

function CrossCheck({ model }: { model: CandidateFutureModel }) {
  const { evaluation } = model.levers
  const debt = findProjection(model, 'dette')
  const deficit = findProjection(model, 'deficit')
  if (!evaluation || !debt || !deficit) {
    return null
  }
  const other = (value: number, reference: number, projection: typeof debt) => formatDelta(value - reference, projection.indicator)

  return (
    <div className="future-crosscheck">
      <h3>Comparaison avec un autre simulateur</h3>
      <table>
        <thead>
          <tr>
            <th scope="col">Écart en {FUTURE_HORIZON_YEAR}, en points de PIB</th>
            <th scope="col">Notre modèle</th>
            <th scope="col">Trajectoires France</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Déficit</th>
            <td>{formatDelta(deficit.deltaVsTrend, deficit.indicator)}</td>
            <td>{other(evaluation.deficit, trajectoiresFranceReference.deficit, deficit)}</td>
          </tr>
          <tr>
            <th scope="row">Dette</th>
            <td>{formatDelta(debt.deltaVsTrend, debt.indicator)}</td>
            <td>{other(evaluation.debt, trajectoiresFranceReference.debt, debt)}</td>
          </tr>
        </tbody>
      </table>
      <p>
        Nous reprenons son coût net des mesures, puis ajoutons ce qu’il ne chiffre pas : l’effet de l’âge de la retraite et de l’immigration sur le nombre d’actifs, et la réaction des taux d’intérêt à la dette.{' '}
        {evaluation.note ? `${evaluation.note} ` : ''}
        <a href={evaluation.url} target="_blank" rel="noopener noreferrer">
          Voir sa fiche <ExternalLink size={11} aria-hidden="true" />
        </a>
      </p>
    </div>
  )
}

function OutcomeSummary({ model }: { model: CandidateFutureModel }) {
  const projections = model.categories.flatMap((category) => category.projections)
  const groups = [
    { id: 'better', label: '▲ Mieux que sans changement', entries: projections.filter((entry) => entry.improvesVsTrend === true) },
    { id: 'worse', label: '▼ Moins bien', entries: projections.filter((entry) => entry.improvesVsTrend === false) },
    { id: 'even', label: '≈ Sans écart net', entries: projections.filter((entry) => entry.improvesVsTrend === null) },
  ]
  return (
    <dl className="future-outcomes" aria-live="polite">
      {groups.map((group) => (
        <div key={group.id} className={`is-${group.id}`}>
          <dt>{group.label}</dt>
          <dd>{group.entries.length > 0 ? group.entries.map((entry) => entry.indicator.label).join(', ') : 'Aucun indicateur'}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function CandidateFuture() {
  const { candidateId } = useParams<{ candidateId: string }>()
  const { candidate, isLoading, loadError } = useCandidateProfile(candidateId)
  const [scenario, setScenario] = useState<FutureScenario>('full')
  const model = useMemo(() => (candidateId ? buildCandidateFutureModel(candidateId, scenario) : null), [candidateId, scenario])

  if (isLoading) {
    return <ProfileLoadingState />
  }

  if (loadError || !candidate) {
    return <ProfileErrorState errorMessage={loadError ?? 'Candidat indisponible.'} />
  }

  const seo = buildCandidateFutureSeo(candidate)
  const accent = getCandidatePartyAccentColor(candidate.party)

  return (
    <div className="edition-page edition-future-page relative min-h-screen bg-background-light font-display text-slate-900 dark:bg-background-dark dark:text-slate-100">
      <SeoHead
        title={seo.title}
        description={seo.description}
        path={candidateFuturePath(candidate)}
        keywords={seo.keywords}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'AnalysisNewsArticle',
          headline: seo.title,
          description: seo.description,
          url: buildCanonicalUrl(candidateFuturePath(candidate)),
          inLanguage: 'fr-FR',
          dateModified: FUTURE_MODEL_UPDATED_AT,
          about: { '@type': 'Person', name: candidate.name },
        }}
      />
      <ProfilePageHeader />

      <main className="edition-main relative w-full pb-16 sm:pb-24">
        <CandidateProfileTabs candidateId={candidate.id} />

        <div className="future-page">
          <header className="future-intro">
            <h1>
              La France en {FUTURE_HORIZON_YEAR} avec le programme de {candidate.name}
            </h1>
            <p>
              {futureIndicators.length} indicateurs suivis année par année, comparés à une France qui ne change rien à ses lois. Ce n’est pas une prédiction : les fourchettes sont larges et chaque calcul est détaillé.
            </p>

            {model ? (
              <>
                <div className="future-scenario" role="group" aria-label="Hypothèse d’application du programme">
                  {SCENARIOS.map((entry) => (
                    <button key={entry.id} type="button" aria-pressed={scenario === entry.id} onClick={() => setScenario(entry.id)}>
                      {entry.label}
                    </button>
                  ))}
                </div>
                <p className="future-scenario-note">{SCENARIOS.find((entry) => entry.id === scenario)?.note}</p>
                <OutcomeSummary model={model} />
                <p className="future-scenario-note">
                  Ce n’est pas une note. Une dépense publique améliore vite plusieurs indicateurs, alors que son coût se lit surtout dans deux d’entre eux, le déficit et la dette.
                </p>
              </>
            ) : null}
          </header>

          {model ? (
            <>
              <section className="future-assumptions">
                <h2>Ce que le modèle retient du programme</h2>
                <p>{model.levers.notes}</p>
                <dl className="future-levers">
                  {(Object.entries(model.appliedValues) as Array<[PolicyLeverId, number]>)
                    .filter(([, value]) => value !== 0)
                    .map(([lever, value]) => {
                      const proof = model.evidence[lever]
                      return (
                        <div key={lever}>
                          <dt>{policyLevers[lever].label}</dt>
                          <dd className="future-lever-value">{formatLeverValue(value, policyLevers[lever].unit)}</dd>
                          <dd>
                            {proof?.statement ?? policyLevers[lever].description}{' '}
                            {proof?.source ? (
                              <a href={proof.source.url} target="_blank" rel="noopener noreferrer">
                                {proof.source.label} <ExternalLink size={11} aria-hidden="true" />
                              </a>
                            ) : null}
                          </dd>
                          {scenario === 'negotiated' ? (
                            <dd>
                              Part retenue : {Math.round(leverDynamics[lever].feasibility.share * 100)} %. {leverDynamics[lever].feasibility.reason}
                            </dd>
                          ) : null}
                        </div>
                      )
                    })}
                </dl>
                {scenario === 'full' ? <CrossCheck model={model} /> : null}
              </section>

              <FutureCategoryList categories={model.categories} accent={accent} evidence={model.evidence} />

              <section className="future-assumptions">
                <h2>Comment fonctionne le calcul</h2>
                <p>
                  Le modèle avance d’une année à l’autre, de 2027 à {FUTURE_HORIZON_YEAR}. Les mesures changent l’activité ; l’activité change le chômage et les recettes ; le déficit alimente la dette ; la dette renchérit les
                  intérêts de l’année suivante. Les autres indicateurs suivent le chômage, l’activité et les mesures qui les concernent.
                </p>
                <MethodDisclosure title="Voir les équations et les paramètres" formula="dette(t) = dette(t−1) ÷ (1 + croissance en valeur) + déficit(t)">
                  <ul>
                    {Object.entries(macroModel.parameters).map(([key, entry]) => (
                      <li key={key}>
                        {entry.label} : {entry.value.toLocaleString('fr-FR')} (± {entry.sigma.toLocaleString('fr-FR')}). {entry.note}{' '}
                        {entry.refs.map((reference) => (
                          <a key={reference} href={literatureSources[reference].url} target="_blank" rel="noopener noreferrer">
                            {literatureSources[reference].label}{' '}
                          </a>
                        ))}
                      </li>
                    ))}
                    {macroModel.outputEffects.map((effect) => (
                      <li key={effect.lever}>
                        {policyLevers[effect.lever].label}, effet sur l’activité : {effect.perUnit.toLocaleString('fr-FR')} % de PIB par unité (± {effect.sigma.toLocaleString('fr-FR')}). {effect.note}{' '}
                        {effect.refs.map((reference) => (
                          <a key={reference} href={literatureSources[reference].url} target="_blank" rel="noopener noreferrer">
                            {literatureSources[reference].label}{' '}
                          </a>
                        ))}
                      </li>
                    ))}
                    <li>
                      Sortie de l’Union européenne : les taux d’intérêt augmentent de {(macroModel.europeRiskPremium * 2).toLocaleString('fr-FR')} point. Hypothèse de la rédaction, faute de précédent dans la zone euro.
                    </li>
                    <li>La dette est renouvelée en {macroModel.debtMaturityYears.toLocaleString('fr-FR')} ans en moyenne : une hausse des taux se transmet peu à peu.</li>
                  </ul>
                  <p>
                    La fourchette vient de {FUTURE_DRAWS.toLocaleString('fr-FR')} simulations où la conjoncture, le coût du programme et chaque effet varient ; elle contient 8 résultats sur 10.
                  </p>
                  <h5>Ce que le modèle ne voit pas</h5>
                  <p>
                    Crises, guerres, réactions des partenaires, qualité d’exécution, libertés publiques, défense. Il ne dit pas non plus qui gagne et qui perd :{' '}
                    <Link to="/effets-de-bord">les effets de bord des grandes mesures</Link> le détaillent.
                  </p>
                </MethodDisclosure>
                <p>Modèle mis à jour le {formatFrenchDate(FUTURE_MODEL_UPDATED_AT)}.</p>
              </section>
            </>
          ) : (
            <section className="future-assumptions">
              <p>Pas de projection pour {candidate.name}, qui ne se présente pas à l’élection.</p>
            </section>
          )}
        </div>
      </main>

      <MobileAppNav items={appNavItems} />
    </div>
  )
}
