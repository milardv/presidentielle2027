// Catalogue of reforms for the "Moi président" simulator.
// Amounts are orders of magnitude drawn from candidates' programmes and public evaluations
// (COR, Cour des comptes, OFCE, IPP, CAE, Insee). They are editorial hypotheses, not forecasts.

export type Driver =
  | 'growth' | 'inflation' | 'spread' | 'rating'
  | 'unemployment' | 'employment' | 'longTerm' | 'neet' | 'vacancies' | 'workGain'
  | 'poverty' | 'foodAid' | 'homeless' | 'housingStarts' | 'socialHousing'
  | 'doctors' | 'prisonPlaces' | 'energy' | 'industry' | 'defense' | 'ghg' | 'fdi'

export interface ReformEffect {
  /** Value reached at full effect, in the driver unit. */
  d: number
  /** Quarters after the reform comes into force before the effect starts. */
  delay?: number
  /** Quarters to reach full effect (default 4). */
  ramp?: number
  /** Quarters at full effect before fading out (temporary effects only). */
  duration?: number
}

export type ReformTheme = 'finances' | 'travail' | 'solidarite' | 'logement' | 'sante' | 'souverainete' | 'securite'

export interface Reform {
  id: string
  theme: ReformTheme
  title: string
  summary: string
  carriers: string
  /** Net impact on the public deficit at full effect, in billions of euros a year (positive = cost). */
  budget: number
  budgetRamp: number
  /** Quarters of parliamentary process before the reform comes into force. */
  delay: number
  popularity: number
  tension: number
  group?: string
  effects: Partial<Record<Driver, ReformEffect>>
  caveat: string
}

export const reformThemes: { id: ReformTheme; label: string }[] = [
  { id: 'finances', label: 'Budget et fiscalité' },
  { id: 'travail', label: 'Travail et retraites' },
  { id: 'solidarite', label: 'Revenus et solidarité' },
  { id: 'logement', label: 'Logement' },
  { id: 'sante', label: 'Santé' },
  { id: 'souverainete', label: 'Souveraineté, industrie, énergie' },
  { id: 'securite', label: 'Sécurité et immigration' },
]

export const driverMeta: Record<Driver, { label: string; unit: string; good: 1 | -1 | 0; digits: number }> = {
  growth: { label: 'Croissance', unit: ' pt', good: 1, digits: 2 },
  inflation: { label: 'Inflation', unit: ' pt', good: -1, digits: 1 },
  spread: { label: 'Taux d’emprunt de l’État', unit: ' pt', good: -1, digits: 2 },
  rating: { label: 'Crédibilité auprès des agences', unit: ' cran', good: 1, digits: 1 },
  unemployment: { label: 'Chômage', unit: ' pt', good: -1, digits: 2 },
  employment: { label: 'Taux d’emploi', unit: ' pt', good: 1, digits: 1 },
  longTerm: { label: 'Chômage de longue durée', unit: ' pt', good: -1, digits: 0 },
  neet: { label: 'Jeunes sans emploi ni formation', unit: ' pt', good: -1, digits: 1 },
  vacancies: { label: 'Emplois non pourvus', unit: ' %', good: -1, digits: 0 },
  workGain: { label: 'Gain à reprendre un emploi', unit: ' €/mois', good: 1, digits: 0 },
  poverty: { label: 'Taux de pauvreté', unit: ' pt', good: -1, digits: 2 },
  foodAid: { label: 'Recours à l’aide alimentaire', unit: ' %', good: -1, digits: 0 },
  homeless: { label: 'Progression du sans-abrisme', unit: ' pt/an', good: -1, digits: 1 },
  housingStarts: { label: 'Logements mis en chantier', unit: ' k/an', good: 1, digits: 0 },
  socialHousing: { label: 'Logements sociaux en plus', unit: ' k/an', good: 1, digits: 0 },
  doctors: { label: 'Personnes sans médecin traitant', unit: ' M/an', good: -1, digits: 2 },
  prisonPlaces: { label: 'Places de prison', unit: ' k', good: 1, digits: 0 },
  energy: { label: 'Indépendance énergétique', unit: ' pt', good: 1, digits: 0 },
  industry: { label: 'Industrie', unit: ' pt de PIB', good: 1, digits: 1 },
  defense: { label: 'Effort de défense', unit: ' pt de PIB', good: 0, digits: 1 },
  ghg: { label: 'Émissions de gaz à effet de serre', unit: ' %', good: -1, digits: 1 },
  fdi: { label: 'Projets d’investissement étrangers', unit: ' %', good: 1, digits: 0 },
}

export const reforms: Reform[] = [
  // Budget et fiscalité
  {
    id: 'isf', theme: 'finances', title: 'Rétablir l’impôt sur la fortune',
    summary: 'Retour d’un ISF sur l’ensemble du patrimoine au-delà de 1,3 M€, à la place de l’IFI.',
    carriers: 'Mélenchon, Roussel, Tondelier (ISF climatique)',
    budget: -4.5, budgetRamp: 4, delay: 2, popularity: 3, tension: -2,
    effects: { fdi: { d: -4 }, growth: { d: -0.03, ramp: 8 } },
    caveat: 'L’ISF rapportait environ 4,2 Md€ en 2017. L’effet sur les départs de contribuables et l’investissement reste débattu (France Stratégie, rapports 2019 et 2021).',
  },
  {
    id: 'zucman', theme: 'finances', title: 'Taxe Zucman : 2 % minimum sur les patrimoines de plus de 100 M€',
    summary: 'Impôt plancher sur les quelque 1 800 foyers les plus fortunés, quelle que soit la forme de leur patrimoine.',
    carriers: 'Glucksmann, Faure, Guedj, Tondelier',
    budget: -10, budgetRamp: 6, delay: 3, popularity: 4, tension: -3,
    effects: { fdi: { d: -5 } },
    caveat: 'Rendement estimé entre 5 et 25 Md€ selon l’évasion supposée (≈ 20 Md€ selon G. Zucman, nettement moins dans les hypothèses basses du CAE). Le simulateur retient 10 Md€.',
  },
  {
    id: 'impots-production', theme: 'finances', title: 'Supprimer les impôts de production restants (CVAE, C3S)',
    summary: 'Allègement de la fiscalité qui pèse sur les entreprises avant même qu’elles fassent du bénéfice.',
    carriers: 'Retailleau, Lisnard, Zemmour, Bertrand',
    budget: 8, budgetRamp: 4, delay: 2, popularity: -1, tension: 2,
    effects: { growth: { d: 0.15, delay: 2, ramp: 6 }, fdi: { d: 7 }, industry: { d: 0.4, ramp: 12 }, unemployment: { d: -0.15, delay: 2, ramp: 8 } },
    caveat: 'Les impôts de production français restent parmi les plus élevés d’Europe ; l’effet sur l’emploi industriel est réel mais lent et discuté (CAE, 2019).',
  },
  {
    id: 'tva-energie', theme: 'finances', title: 'TVA à 5,5 % sur l’énergie',
    summary: 'Baisse de la TVA sur l’électricité, le gaz et les carburants.',
    carriers: 'Le Pen, Bardella, Philippot',
    budget: 12, budgetRamp: 1, delay: 1, popularity: 5, tension: -4,
    effects: { inflation: { d: -0.5, ramp: 1, duration: 4 }, poverty: { d: -0.2 }, ghg: { d: 1.5, ramp: 8 } },
    caveat: 'Mesure universelle : elle profite davantage, en euros, aux ménages qui consomment le plus d’énergie. Coût estimé entre 10 et 13 Md€.',
  },
  {
    id: 'economies-40', theme: 'finances', group: 'economies', title: 'Plan de 40 Md€ d’économies sur la dépense publique',
    summary: 'Non-remplacement de fonctionnaires, gel de prestations, réduction des aides aux entreprises et des opérateurs de l’État.',
    carriers: 'Philippe, Lisnard, Retailleau',
    budget: -40, budgetRamp: 12, delay: 2, popularity: -7, tension: 14,
    effects: { growth: { d: -0.25, ramp: 8, duration: 8 }, poverty: { d: 0.4, ramp: 12 }, rating: { d: 0.4 }, spread: { d: -0.1 }, doctors: { d: 0.05 }, homeless: { d: 0.8 } },
    caveat: 'Effet multiplicateur de court terme estimé entre 0,5 et 1 par l’OFCE : réduire la dépense freine d’abord l’activité. Le détail des coupes décide de qui paie.',
  },
  {
    id: 'economies-100', theme: 'finances', group: 'economies', title: 'Grand plan d’économies : 100 Md€ par an en fin de mandat',
    summary: 'Suppression d’agences et d’opérateurs, moins d’agents administratifs, simplification massive, gel des prestations les plus élevées.',
    carriers: 'Lisnard (200 Md€ d’économies visées d’ici 2032, 8 points de PIB en dix ans)',
    budget: -100, budgetRamp: 16, delay: 2, popularity: -12, tension: 24,
    effects: { growth: { d: -0.6, ramp: 8, duration: 8 }, poverty: { d: 0.8, ramp: 16 }, rating: { d: 0.9 }, spread: { d: -0.25 }, doctors: { d: 0.1 }, homeless: { d: 1.2 }, fdi: { d: 4, ramp: 8 } },
    caveat: 'Aucun pays n’a réduit sa dépense de plusieurs points de PIB sans freiner d’abord l’activité (multiplicateur de 0,5 à 1 selon l’OFCE). Le simulateur ne joue que la moitié de l’objectif de Lisnard sur le mandat ; le résultat dépend entièrement de ce qui est coupé.',
  },
  {
    id: 'regle-or', theme: 'finances', title: 'Inscrire une règle d’or budgétaire dans la Constitution',
    summary: 'Obligation constitutionnelle de présenter des budgets à l’équilibre structurel hors investissement.',
    carriers: 'Philippe, Retailleau',
    budget: 0, budgetRamp: 1, delay: 3, popularity: 0, tension: 2,
    effects: { rating: { d: 0.4 }, spread: { d: -0.15 } },
    caveat: 'Révision constitutionnelle : il faut trois cinquièmes du Congrès ou un référendum. La règle rassure les prêteurs mais ne réduit le déficit que si les budgets suivent.',
  },
  {
    id: 'fraude', theme: 'finances', title: 'Plan contre la fraude fiscale et sociale',
    summary: 'Recrutement de contrôleurs, croisement des fichiers, carte Vitale biométrique, lutte contre l’optimisation agressive.',
    carriers: 'Le Pen, Retailleau, Attal ; la gauche sur la fraude fiscale',
    budget: -4, budgetRamp: 8, delay: 1, popularity: 3, tension: 0,
    effects: {},
    caveat: 'La fraude est estimée à plusieurs dizaines de milliards par an, mais les montants réellement recouvrables sont bien plus faibles (Cour des comptes). Les promesses de 15 à 20 Md€ ne sont pas documentées.',
  },
  {
    id: 'niches', theme: 'finances', title: 'Raboter de 15 % les niches fiscales',
    summary: 'Réduction générale des crédits et réductions d’impôt, hors dispositifs pour les ménages modestes.',
    carriers: 'Cazeneuve, Villepin, Philippe',
    budget: -12, budgetRamp: 4, delay: 2, popularity: -4, tension: 6,
    effects: { growth: { d: -0.05 }, housingStarts: { d: -5, ramp: 6 } },
    caveat: 'Les quelque 470 niches coûtent plus de 80 Md€ par an. Chacune a ses bénéficiaires, ce qui explique qu’elles résistent aux rabots.',
  },
  {
    id: 'csg-activite', theme: 'finances', title: 'Baisser la CSG sur les revenus d’activité de 9,2 % à 6,6 %',
    summary: 'Hausse directe du salaire net d’environ 2,6 % du brut, pour que le travail paie davantage.',
    carriers: 'Lisnard',
    budget: 30, budgetRamp: 2, delay: 1, popularity: 6, tension: -3,
    effects: { workGain: { d: 45 }, growth: { d: 0.15, ramp: 4 }, unemployment: { d: -0.1, delay: 2, ramp: 8 }, employment: { d: 0.15, ramp: 8 }, poverty: { d: -0.1 } },
    caveat: 'Un point de CSG sur les revenus d’activité rapporte environ 11 Md€. Lisnard la finance par ses économies : dans le simulateur, elle ne l’est que si vous adoptez aussi un plan d’économies.',
  },
  {
    id: 'succession', theme: 'finances', title: 'Supprimer les droits de succession en ligne directe',
    summary: 'Plus d’impôt sur ce que les parents transmettent à leurs enfants.',
    carriers: 'Lisnard',
    budget: 12, budgetRamp: 2, delay: 2, popularity: 4, tension: 3,
    effects: { fdi: { d: 2 }, growth: { d: 0.02 } },
    caveat: 'Les droits de mutation à titre gratuit rapportent environ 20 Md€ par an, dont une majorité en ligne directe. La mesure profite surtout aux gros patrimoines ; son effet sur la croissance est peu documenté.',
  },
  {
    id: 'cotisations', theme: 'finances', title: 'Hausse d’un point des cotisations sociales',
    summary: 'Financer les retraites ou la protection sociale par le travail plutôt que par la dette.',
    carriers: 'Mélenchon, Roussel (pour financer la retraite à 60 ans)',
    budget: -12, budgetRamp: 2, delay: 1, popularity: -3, tension: 4,
    effects: { growth: { d: -0.08, ramp: 8 }, unemployment: { d: 0.12, delay: 2, ramp: 8 }, fdi: { d: -2 } },
    caveat: 'Un point de cotisation rapporte environ 12 Md€. Il renchérit le travail ou réduit le salaire net, selon qui le paie.',
  },
  {
    id: 'regles-ue', theme: 'finances', title: 'S’affranchir des règles budgétaires européennes',
    summary: 'Refus d’appliquer la trajectoire de réduction du déficit négociée avec Bruxelles.',
    carriers: 'Maurel, Mélenchon',
    budget: 0, budgetRamp: 1, delay: 0, popularity: 1, tension: 0,
    effects: { spread: { d: 0.6, ramp: 2 }, rating: { d: -1.2, ramp: 2 }, fdi: { d: -8 } },
    caveat: 'Ne coûte rien directement, mais renchérit le coût de la dette : chaque point de taux en plus finit par représenter plus de 35 Md€ d’intérêts par an.',
  },

  // Travail et retraites
  {
    id: 'retraite-60', theme: 'travail', group: 'retraite', title: 'Retraite à 60 ans',
    summary: 'Retour de l’âge légal à 60 ans avec 40 annuités.',
    carriers: 'Mélenchon, Roussel, Arthaud',
    budget: 35, budgetRamp: 12, delay: 2, popularity: 6, tension: -6,
    effects: { employment: { d: -1.6, ramp: 16 }, growth: { d: -0.15, delay: 4, ramp: 12 }, rating: { d: -0.8 }, spread: { d: 0.15 } },
    caveat: 'Coût estimé entre 30 et 40 Md€ par an à terme (COR, Institut Montaigne), financé dans les programmes par des cotisations nouvelles, non modélisées ici.',
  },
  {
    id: 'retraite-62', theme: 'travail', group: 'retraite', title: 'Retour à 62 ans (60 ans pour les carrières longues)',
    summary: 'Abrogation de la réforme de 2023.',
    carriers: 'Le Pen, Bardella, Royal, Dupont-Aignan, Faure',
    budget: 16, budgetRamp: 8, delay: 2, popularity: 5, tension: -5,
    effects: { employment: { d: -0.8, ramp: 12 }, growth: { d: -0.07, delay: 4, ramp: 8 }, rating: { d: -0.4 } },
    caveat: 'La réforme de 2023 devait rapporter environ 18 Md€ par an en 2030. Son abrogation coûte un peu moins selon les hypothèses d’emploi des seniors.',
  },
  {
    id: 'retraite-65', theme: 'travail', group: 'retraite', title: 'Retraite à 65 ans pour 45 annuités, avec une part de capitalisation',
    summary: 'Recul de l’âge légal et introduction d’un étage de retraite par capitalisation.',
    carriers: 'Philippe, Lisnard',
    budget: -10, budgetRamp: 16, delay: 2, popularity: -9, tension: 18,
    effects: { employment: { d: 0.7, ramp: 16 }, growth: { d: 0.08, delay: 4, ramp: 12 }, rating: { d: 0.3 } },
    caveat: 'Les gains montent lentement, au rythme du relèvement de l’âge. La capitalisation crée une transition coûteuse : il faut payer les pensions actuelles et épargner pour les futures.',
  },
  {
    id: 'fin-35h', theme: 'travail', title: 'Fin des 35 heures : durée du travail négociée dans l’entreprise',
    summary: 'Suppression de la durée légale de référence au profit d’accords d’entreprise ou de branche.',
    carriers: 'Philippe, Platret, Lisnard',
    budget: -1, budgetRamp: 4, delay: 2, popularity: -4, tension: 10,
    effects: { growth: { d: 0.12, delay: 2, ramp: 8 }, employment: { d: 0.2, ramp: 8 } },
    caveat: 'Beaucoup d’assouplissements existent déjà. L’effet dépend surtout de ce que négocient les entreprises.',
  },
  {
    id: 'contrat-unique', theme: 'travail', title: 'Contrat de travail unique remplaçant le CDI et le CDD',
    summary: 'Un seul contrat dont les droits en cas de licenciement augmentent avec l’ancienneté.',
    carriers: 'Lisnard ; idée portée par les économistes Blanchard, Tirole et Cahuc',
    budget: 0, budgetRamp: 1, delay: 3, popularity: -2, tension: 12,
    effects: { unemployment: { d: -0.3, delay: 4, ramp: 12 }, longTerm: { d: -2, ramp: 12 }, neet: { d: -0.5, ramp: 12 }, fdi: { d: 3 } },
    caveat: 'Jamais appliqué en France. Le Jobs Act italien de 2015, proche dans l’esprit, a surtout converti des CDD en contrats stables, avec un effet modeste sur le chômage.',
  },
  {
    id: 'assurance-chomage', theme: 'travail', title: 'Durcir l’assurance chômage',
    summary: 'Durée d’indemnisation réduite, dégressivité pour les hauts salaires, règles plus strictes quand l’emploi va bien.',
    carriers: 'Attal, Retailleau, Philippe',
    budget: -4, budgetRamp: 4, delay: 1, popularity: -3, tension: 7,
    effects: { unemployment: { d: -0.25, delay: 2, ramp: 6 }, poverty: { d: 0.2 }, longTerm: { d: -1 } },
    caveat: 'Les évaluations des réformes de 2019-2023 (Dares, Unédic) montrent un retour à l’emploi un peu plus rapide, souvent sur des contrats plus courts.',
  },
  {
    id: 'reconversion', theme: 'travail', title: 'Plan massif de reconversion vers les métiers en tension',
    summary: 'Formations longues rémunérées vers le soin, le BTP, l’industrie et le numérique, avec embauche à la clé.',
    carriers: 'Attal, Glucksmann, Bertrand, Bouamrane',
    budget: 5, budgetRamp: 4, delay: 1, popularity: 2, tension: -1,
    effects: { vacancies: { d: -22, delay: 2, ramp: 8 }, longTerm: { d: -3, delay: 2, ramp: 8 }, unemployment: { d: -0.3, delay: 3, ramp: 8 }, neet: { d: -0.8, delay: 2, ramp: 8 }, industry: { d: 0.1, ramp: 12 } },
    caveat: 'Une reconversion prend 1 à 2 ans : l’effet n’apparaît pas avant la deuxième année. Les plans passés (PIC 2018-2022) ont eu des résultats inégaux selon la Cour des comptes.',
  },
  {
    id: 'rsa-activite', theme: 'travail', title: 'RSA conditionné à 15 heures d’activité, accompagnement renforcé',
    summary: 'Généralisation et durcissement de l’obligation d’activité, avec un conseiller pour chaque allocataire.',
    carriers: 'Attal, Retailleau, Bertrand',
    budget: 1, budgetRamp: 4, delay: 1, popularity: 3, tension: 3,
    effects: { longTerm: { d: -2, ramp: 8 }, unemployment: { d: -0.1, ramp: 8 }, poverty: { d: 0.1 }, employment: { d: 0.2, ramp: 8 } },
    caveat: 'Les expérimentations de 2023-2024 montrent un meilleur retour à l’emploi quand l’accompagnement suit ; sans moyens, la mesure produit surtout des radiations.',
  },
  {
    id: 'smic-1600', theme: 'travail', title: 'SMIC à 1 600 € net',
    summary: 'Hausse d’environ 12 % du salaire minimum.',
    carriers: 'Mélenchon, Roussel, Tondelier, Ruffin',
    budget: 6, budgetRamp: 2, delay: 1, popularity: 6, tension: -4,
    effects: { workGain: { d: 170, ramp: 1 }, poverty: { d: -0.5 }, unemployment: { d: 0.35, delay: 2, ramp: 8 }, inflation: { d: 0.4, ramp: 2, duration: 4 }, fdi: { d: -3 }, employment: { d: -0.2, delay: 2, ramp: 8 } },
    caveat: 'Le coût public vient des allègements de cotisations indexés sur le SMIC. L’effet sur l’emploi peu qualifié est négatif dans la plupart des études, d’ampleur discutée.',
  },

  // Revenus et solidarité
  {
    id: 'prime-activite', theme: 'solidarite', title: 'Prime d’activité augmentée de 100 €',
    summary: 'Hausse du complément de revenu versé aux travailleurs modestes.',
    carriers: 'Attal, Bertrand, Cazeneuve',
    budget: 5.5, budgetRamp: 1, delay: 1, popularity: 4, tension: -2,
    effects: { workGain: { d: 100, ramp: 1 }, poverty: { d: -0.35 }, employment: { d: 0.1, ramp: 8 } },
    caveat: 'Mesure qui rend le travail plus payant sans peser sur le coût du travail ; la hausse de 2019 avait coûté environ 4 Md€.',
  },
  {
    id: 'allocation-unique', theme: 'solidarite', title: 'Allocation sociale unique',
    summary: 'Fusion du RSA, de la prime d’activité et des aides au logement, plafonnée pour que le travail paie toujours plus.',
    carriers: 'Attal, Retailleau',
    budget: -1, budgetRamp: 4, delay: 4, popularity: -1, tension: 4,
    effects: { workGain: { d: 120 }, poverty: { d: 0.1 }, longTerm: { d: -1, ramp: 8 } },
    caveat: 'Fusionner sans perdants coûte cher ; sans moyens supplémentaires, des allocataires (souvent des familles locataires) perdent des aides.',
  },
  {
    id: 'rsa-jeunes', theme: 'solidarite', title: 'Garantie d’autonomie : RSA ouvert dès 18 ans',
    summary: 'Revenu minimum pour les 18-25 ans, aujourd’hui largement exclus du RSA.',
    carriers: 'Mélenchon, Tondelier, Faure',
    budget: 8, budgetRamp: 2, delay: 2, popularity: 2, tension: -2,
    effects: { poverty: { d: -0.6 }, neet: { d: 0.3, ramp: 8 }, workGain: { d: -40 } },
    caveat: 'Les jeunes adultes ont le taux de pauvreté le plus élevé. L’effet sur la recherche d’emploi est débattu ; le Contrat d’engagement jeune y associe un accompagnement.',
  },
  {
    id: 'cheque-alimentaire', theme: 'solidarite', title: 'Sécurité sociale de l’alimentation (expérimentation nationale)',
    summary: 'Crédit mensuel pour acheter des produits alimentaires conventionnés, d’abord pour les ménages modestes.',
    carriers: 'Tondelier, Ruffin, Roussel',
    budget: 4, budgetRamp: 2, delay: 1, popularity: 3, tension: -2,
    effects: { foodAid: { d: -15, ramp: 4 }, poverty: { d: -0.15 } },
    caveat: 'Les expérimentations locales (Montpellier, Bordeaux) sont récentes et de petite taille : l’effet à grande échelle reste une hypothèse.',
  },

  // Logement
  {
    id: 'hlm-150k', theme: 'logement', title: 'Construire 150 000 logements sociaux par an',
    summary: 'Doublement environ du rythme actuel, avec aides à la pierre et fin de la ponction sur les bailleurs.',
    carriers: 'Mélenchon, Faure, Tondelier, Roussel',
    budget: 7, budgetRamp: 6, delay: 1, popularity: 3, tension: -2,
    effects: { socialHousing: { d: 55, delay: 2, ramp: 8 }, growth: { d: 0.05, ramp: 8 }, ghg: { d: 0.3, ramp: 8 }, unemployment: { d: -0.05, ramp: 8 } },
    caveat: 'Entre le financement et la livraison, il faut 2 à 3 ans. Le foncier et les maires bâtisseurs sont souvent le vrai goulet d’étranglement.',
  },
  {
    id: 'choc-offre', theme: 'logement', title: 'Choc de l’offre : simplifier les normes, libérer le foncier, assouplir le ZAN',
    summary: 'Permis accélérés, recours limités, objectif « zéro artificialisation nette » repoussé.',
    carriers: 'Retailleau, Lisnard, Philippe, Bardella',
    budget: 0, budgetRamp: 1, delay: 1, popularity: 1, tension: 2,
    effects: { housingStarts: { d: 35, delay: 2, ramp: 8 }, ghg: { d: 0.4, ramp: 8 }, growth: { d: 0.05, ramp: 8 } },
    caveat: 'La construction dépend aussi beaucoup des taux d’intérêt : si les taux montent, l’effet est en partie annulé.',
  },
  {
    id: 'logement-d-abord', theme: 'logement', title: 'Logement d’abord : 30 000 places en pensions de famille et intermédiation locative',
    summary: 'Sortir les personnes de la rue directement vers un logement accompagné plutôt que vers l’hébergement d’urgence.',
    carriers: 'Glucksmann, Bouamrane, Cazeneuve ; associations',
    budget: 1.5, budgetRamp: 4, delay: 1, popularity: 2, tension: -1,
    effects: { homeless: { d: -7, delay: 1, ramp: 6 } },
    caveat: 'Les évaluations (Finlande, plan français 2018-2022) montrent de bons résultats sur le maintien dans le logement ; le nombre de sans-domicile dépend aussi des flux d’arrivée.',
  },
  {
    id: 'encadrement-loyers', theme: 'logement', title: 'Encadrement des loyers généralisé',
    summary: 'Plafonnement des loyers dans toutes les zones tendues.',
    carriers: 'Mélenchon, Faure, Tondelier',
    budget: 0, budgetRamp: 1, delay: 1, popularity: 3, tension: 1,
    effects: { housingStarts: { d: -12, delay: 2, ramp: 8 }, poverty: { d: -0.15 }, homeless: { d: -0.5 } },
    caveat: 'Protège les locataires en place ; risque de réduire l’offre locative privée selon plusieurs études (IPP, études sur Berlin). L’effet net reste débattu.',
  },
  {
    id: 'priorite-nationale', theme: 'logement', title: 'Priorité nationale pour le logement social et les aides',
    summary: 'Accès prioritaire des Français aux HLM et à certaines prestations.',
    carriers: 'Le Pen, Bardella, Zemmour',
    budget: -2, budgetRamp: 4, delay: 4, popularity: 2, tension: 14,
    effects: { fdi: { d: -3 }, vacancies: { d: 3, ramp: 8 } },
    caveat: 'Contraire au principe d’égalité selon le Conseil constitutionnel : il faut réviser la Constitution. Elle ne construit aucun logement : la file d’attente change d’ordre, pas de longueur.',
  },

  // Santé
  {
    id: 'plan-sante', theme: 'sante', title: 'Plan santé : 10 Md€ pour l’hôpital, la médecine de ville et les soignants',
    summary: 'Revalorisations, recrutements, maisons de santé et assistants médicaux.',
    carriers: 'Le Pen, Faure, Guedj, Roussel',
    budget: 10, budgetRamp: 4, delay: 1, popularity: 5, tension: -4,
    effects: { doctors: { d: -0.45, delay: 2, ramp: 8 } },
    caveat: 'L’argent ne forme pas de médecins plus vite : il en faut 10 ans. Les gains viennent d’abord du temps médical libéré.',
  },
  {
    id: 'regulation-medecins', theme: 'sante', title: 'Réguler l’installation des médecins',
    summary: 'Pas de nouvelle installation en zone bien dotée sans départ d’un confrère.',
    carriers: 'Proposition transpartisane (Garot), Bouamrane, Royal',
    budget: 0, budgetRamp: 1, delay: 2, popularity: 3, tension: 4,
    effects: { doctors: { d: -0.3, delay: 2, ramp: 8 } },
    caveat: 'Rejetée par les syndicats de médecins, qui craignent des déconventionnements. Les exemples étrangers (Allemagne) montrent un effet modéré.',
  },

  // Souveraineté, industrie, énergie
  {
    id: 'nucleaire', theme: 'souverainete', title: 'Accélérer le nucléaire : 14 EPR2 et prolongation du parc',
    summary: 'Programme de construction élargi et prolongation des réacteurs existants au-delà de 60 ans.',
    carriers: 'Le Pen, Retailleau, Philippe, Roussel',
    budget: 6, budgetRamp: 8, delay: 1, popularity: 1, tension: 1,
    effects: { energy: { d: 3, delay: 4, ramp: 12 }, ghg: { d: -1.5, delay: 8, ramp: 8 }, industry: { d: 0.15, ramp: 12 } },
    caveat: 'Les premiers EPR2 sont attendus vers 2038 : l’essentiel de l’effet arrivera après le mandat. C’est un choix pour le président suivant.',
  },
  {
    id: 'planification', theme: 'souverainete', title: 'Planification écologique : 25 Md€ par an',
    summary: 'Rénovation thermique, transports en commun, renouvelables, agriculture.',
    carriers: 'Mélenchon, Tondelier ; Glucksmann (version à 20 Md€)',
    budget: 25, budgetRamp: 6, delay: 1, popularity: 2, tension: 2,
    effects: { ghg: { d: -9, delay: 2, ramp: 16 }, energy: { d: 4, delay: 4, ramp: 12 }, growth: { d: 0.15, ramp: 4, duration: 12 }, unemployment: { d: -0.2, ramp: 8 }, industry: { d: 0.2, ramp: 12 } },
    caveat: 'Le rapport Pisani-Ferry–Mahfouz (2023) estime le besoin d’investissement climatique à 66 Md€ par an d’ici 2030, dont une partie publique.',
  },
  {
    id: 'defense-3', theme: 'souverainete', title: 'Défense à 3 % du PIB',
    summary: 'Hausse de la loi de programmation militaire : munitions, défense aérienne, cyber, industrie d’armement.',
    carriers: 'Glucksmann, Retailleau, Philippe, Attal, Lisnard (au-delà de 3 %)',
    budget: 25, budgetRamp: 16, delay: 1, popularity: 1, tension: 1,
    effects: { defense: { d: 0.8, ramp: 16 }, industry: { d: 0.3, ramp: 12 }, growth: { d: 0.05, ramp: 8 }, fdi: { d: 2 } },
    caveat: 'Passer de 2,2 % à 3 % du PIB représente environ 25 Md€ de plus par an. L’effet sur l’industrie dépend de la part achetée en Europe.',
  },
  {
    id: 'preference-europeenne', theme: 'souverainete', title: 'Préférence européenne dans les marchés publics',
    summary: 'Réserver une part de la commande publique à des produits fabriqués en Europe, protections commerciales ciblées.',
    carriers: 'Glucksmann, Villepin, Bertrand, Polony',
    budget: 1, budgetRamp: 2, delay: 2, popularity: 3, tension: 0,
    effects: { industry: { d: 0.4, ramp: 12 }, inflation: { d: 0.2, ramp: 4, duration: 8 }, fdi: { d: -2 }, unemployment: { d: -0.1, ramp: 8 } },
    caveat: 'Nécessite l’accord des partenaires européens pour l’essentiel. Produire en Europe coûte souvent plus cher : les prix publics augmentent.',
  },
  {
    id: 'frexit', theme: 'souverainete', title: 'Sortie de l’Union européenne et de l’euro',
    summary: 'Déclenchement de l’article 50, retour au franc, fin de la contribution au budget européen.',
    carriers: 'Asselineau, Philippot',
    budget: -8, budgetRamp: 4, delay: 8, popularity: -6, tension: 25,
    effects: { spread: { d: 2, delay: -8, ramp: 2 }, rating: { d: -3, delay: -8, ramp: 1 }, fdi: { d: -45, delay: -8, ramp: 4 }, growth: { d: -1.5, delay: -2, ramp: 4, duration: 8 }, inflation: { d: 3, ramp: 2, duration: 6 }, unemployment: { d: 1.2, ramp: 6 }, industry: { d: 0.3, ramp: 12 } },
    caveat: 'Aucun précédent de sortie de l’euro. Le Brexit aurait coûté 2 à 4 % de PIB au Royaume-Uni à long terme (OBR). Les marchés réagissent dès l’annonce, pas à la sortie effective.',
  },

  // Sécurité et immigration
  {
    id: 'prisons', theme: 'securite', title: '20 000 places de prison supplémentaires',
    summary: 'Programme immobilier pénitentiaire au-delà du plan de 15 000 places en cours.',
    carriers: 'Retailleau, Le Pen, Zemmour, Bertrand, Lisnard',
    budget: 1.8, budgetRamp: 4, delay: 1, popularity: 3, tension: 0,
    effects: { prisonPlaces: { d: 20, delay: 6, ramp: 12 } },
    caveat: 'Une prison met 5 à 8 ans à sortir de terre : le plan de 2018 a pris du retard. La surpopulation dépend aussi de la politique pénale.',
  },
  {
    id: 'immigration', theme: 'securite', title: 'Réduire fortement l’immigration',
    summary: 'Quotas, fin du regroupement familial, conditions durcies pour les titres de séjour.',
    carriers: 'Le Pen, Bardella, Zemmour, Retailleau, Lisnard (titres de séjour divisés par huit)',
    budget: -1, budgetRamp: 4, delay: 4, popularity: 3, tension: 12,
    effects: { vacancies: { d: 15, delay: 4, ramp: 12 }, growth: { d: -0.1, delay: 4, ramp: 12 }, fdi: { d: -3 } },
    caveat: 'Les économies revendiquées (jusqu’à 16 Md€) ne sont pas documentées. Le BTP, le soin, la restauration et l’agriculture dépendent fortement de la main-d’œuvre immigrée (Dares).',
  },
  {
    id: 'regularisation', theme: 'securite', title: 'Régulariser les travailleurs sans papiers des métiers en tension',
    summary: 'Titre de séjour pour les salariés déjà en emploi dans les secteurs qui recrutent.',
    carriers: 'Faure, Tondelier, Glucksmann',
    budget: -0.5, budgetRamp: 4, delay: 1, popularity: -3, tension: 8,
    effects: { vacancies: { d: -7, ramp: 6 }, employment: { d: 0.15, ramp: 6 } },
    caveat: 'Les cotisations nouvelles compensent le coût administratif. L’effet politique est clivant.',
  },
]

export const reformById = new Map(reforms.map((reform) => [reform.id, reform]))
