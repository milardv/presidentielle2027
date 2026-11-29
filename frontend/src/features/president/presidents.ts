// Records of previous terms, rounded public figures (Insee comptes nationaux base 2020, enquête Emploi,
// ERFS ; S&P). "start" is the last full year before the election, "end" the last full year of the term.
// Poverty and homelessness series have methodological breaks: orders of magnitude only.

export type EventKind = 'ingerence' | 'pandemie' | 'guerre' | 'crise' | 'attentat' | 'social' | 'politique' | 'catastrophe'

export const eventKinds: Record<EventKind, string> = {
  ingerence: 'Ingérence étrangère',
  pandemie: 'Pandémie',
  guerre: 'Guerre',
  crise: 'Crise économique',
  attentat: 'Terrorisme',
  social: 'Mouvement social',
  politique: 'Crise politique',
  catastrophe: 'Catastrophe',
}

export interface TermEvent { year: string; kind: EventKind; text: string }

export interface TermRecord {
  id: string
  president: string
  period: string
  ongoing?: boolean
  growth: number
  debt: [number, number]
  deficit: number
  unemployment: [number, number]
  inflationPeak: [number, string]
  poverty?: [number, number]
  homeless?: string
  rating: string
  events: TermEvent[]
}

export const previousTerms: TermRecord[] = [
  {
    id: 'mitterrand-1', president: 'François Mitterrand (1er septennat)', period: '1981-1988',
    growth: 1.8, debt: [21, 33], deficit: 2.0, unemployment: [6.0, 8.6], inflationPeak: [13.4, '1981'], rating: 'AAA',
    events: [
      { year: '1983', kind: 'crise', text: 'Tournant de la rigueur après trois dévaluations du franc' },
      { year: '1986', kind: 'politique', text: 'Première cohabitation' },
      { year: '1986', kind: 'attentat', text: 'Vague d’attentats à Paris' },
      { year: '1987', kind: 'crise', text: 'Krach boursier d’octobre' },
    ],
  },
  {
    id: 'mitterrand-2', president: 'François Mitterrand (2e septennat)', period: '1988-1995',
    growth: 2.0, debt: [33, 56], deficit: 5.1, unemployment: [8.6, 10.1], inflationPeak: [3.6, '1989'], rating: 'AAA',
    events: [
      { year: '1991', kind: 'guerre', text: 'Guerre du Golfe' },
      { year: '1992', kind: 'crise', text: 'Crise du système monétaire européen' },
      { year: '1993', kind: 'crise', text: 'Récession, le chômage dépasse 10 %' },
      { year: '1993', kind: 'politique', text: 'Deuxième cohabitation' },
    ],
  },
  {
    id: 'chirac-1', president: 'Jacques Chirac (septennat)', period: '1995-2002',
    growth: 2.7, debt: [56, 60], deficit: 1.4, unemployment: [10.1, 7.5], inflationPeak: [2.0, '1996'], poverty: [14.5, 12.9], homeless: '≈ 86 000 (2001)', rating: 'AAA',
    events: [
      { year: '1995', kind: 'social', text: 'Grèves contre le plan Juppé' },
      { year: '1995', kind: 'attentat', text: 'Attentats du RER à Paris' },
      { year: '1997', kind: 'politique', text: 'Dissolution ratée, troisième cohabitation' },
      { year: '1999', kind: 'guerre', text: 'Guerre du Kosovo' },
      { year: '2001', kind: 'attentat', text: '11 Septembre, éclatement de la bulle internet' },
    ],
  },
  {
    id: 'chirac-2', president: 'Jacques Chirac (quinquennat)', period: '2002-2007',
    growth: 1.8, debt: [60, 65], deficit: 2.3, unemployment: [7.5, 7.7], inflationPeak: [2.3, '2003'], poverty: [12.9, 13.4], rating: 'AAA',
    events: [
      { year: '2003', kind: 'catastrophe', text: 'Canicule : environ 15 000 morts' },
      { year: '2003', kind: 'guerre', text: 'Refus de participer à la guerre d’Irak' },
      { year: '2005', kind: 'social', text: 'Émeutes dans les banlieues, état d’urgence' },
      { year: '2006', kind: 'social', text: 'Mobilisation contre le CPE' },
    ],
  },
  {
    id: 'sarkozy', president: 'Nicolas Sarkozy', period: '2007-2012',
    growth: 0.7, debt: [65, 91], deficit: 5.1, unemployment: [7.7, 9.4], inflationPeak: [2.8, '2008'], poverty: [13.4, 13.9], homeless: '≈ 141 000 (2012)', rating: 'AA+',
    events: [
      { year: '2008', kind: 'crise', text: 'Crise financière mondiale, récession de 2009 (−2,9 %)' },
      { year: '2010', kind: 'crise', text: 'Crise des dettes souveraines de la zone euro' },
      { year: '2010', kind: 'social', text: 'Réforme des retraites (62 ans), grèves' },
      { year: '2011', kind: 'guerre', text: 'Intervention en Libye' },
      { year: '2012', kind: 'crise', text: 'Perte du triple A chez S&P' },
    ],
  },
  {
    id: 'hollande', president: 'François Hollande', period: '2012-2017',
    growth: 0.8, debt: [91, 98], deficit: 3.6, unemployment: [9.4, 9.4], inflationPeak: [2.0, '2012'], poverty: [13.9, 14.1], rating: 'AA',
    events: [
      { year: '2013', kind: 'guerre', text: 'Opération Serval au Mali' },
      { year: '2015', kind: 'attentat', text: 'Charlie Hebdo, Hyper Cacher, 13-Novembre ; Nice en 2016' },
      { year: '2015', kind: 'politique', text: 'Crise migratoire en Europe, état d’urgence' },
      { year: '2016', kind: 'social', text: 'Mobilisation contre la loi Travail' },
    ],
  },
  {
    id: 'macron-1', president: 'Emmanuel Macron (1er mandat)', period: '2017-2022',
    growth: 1.1, debt: [98, 113], deficit: 6.5, unemployment: [9.4, 7.3], inflationPeak: [2.1, '2021'], poverty: [14.1, 14.5], homeless: '≈ 300 000 (2020)', rating: 'AA',
    events: [
      { year: '2018', kind: 'social', text: 'Gilets jaunes' },
      { year: '2019', kind: 'social', text: 'Grève contre la retraite à points' },
      { year: '2020', kind: 'pandemie', text: 'Covid-19 : confinements, récession de 7,4 %, « quoi qu’il en coûte »' },
      { year: '2022', kind: 'guerre', text: 'Invasion russe de l’Ukraine' },
    ],
  },
  {
    id: 'macron-2', president: 'Emmanuel Macron (2e mandat)', period: '2022-2027', ongoing: true,
    growth: 1.3, debt: [113, 118], deficit: 5.4, unemployment: [7.3, 7.7], inflationPeak: [5.2, '2022'], poverty: [14.5, 15.4], homeless: '≈ 350 000 (2026)', rating: 'A+',
    events: [
      { year: '2022', kind: 'guerre', text: 'Guerre en Ukraine, choc énergétique et inflation' },
      { year: '2023', kind: 'social', text: 'Réforme des retraites (64 ans), émeutes après la mort de Nahel' },
      { year: '2024', kind: 'politique', text: 'Dissolution, Assemblée sans majorité, gouvernements renversés' },
      { year: '2025', kind: 'crise', text: 'Dégradation de la note à A+' },
    ],
  },
]

export const scenarioTermEvents: Record<string, TermEvent[]> = {
  calme: [],
  recession: [{ year: '2029', kind: 'crise', text: 'Récession mondiale' }],
  energie: [{ year: '2028', kind: 'crise', text: 'Choc énergétique' }],
  pandemie: [{ year: '2029', kind: 'pandemie', text: 'Pandémie : confinements, chômage partiel, aides d’urgence' }],
  attentats: [{ year: '2028', kind: 'attentat', text: 'Vague d’attentats, état d’urgence' }],
  russie: [
    { year: '2028', kind: 'ingerence', text: 'Cyberattaques et sabotages russes' },
    { year: '2029', kind: 'guerre', text: 'Crise militaire sur le flanc est de l’OTAN' },
  ],
}
