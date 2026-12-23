export const SPONSORSHIP_UPDATED_AT = '2026-12-23'
export const SPONSORSHIP_THRESHOLD = 500

// Promises declared by candidates or their teams. None is a validated sponsorship: the official collection has not started.
export const sponsorshipPromises = [
  {
    candidateId: 'david-lisnard',
    name: 'David Lisnard',
    count: 500,
    countLabel: '500',
    hasCount: true,
    date: '2026-09-02',
    note: 'Le candidat dit être « tranquille » ; à confirmer en février.',
    source: { label: 'Entrevue', url: 'https://entrevue.fr/presidentielle-2027/presidentielle-2027-ou-en-sont-les-candidats-dans-la-course-aux-500-parrainages/', date: '2026-09-03' },
  },
  {
    candidateId: 'marine-le-pen',
    name: 'Marine Le Pen',
    count: 400,
    countLabel: 'un peu plus de 400',
    hasCount: true,
    date: '2026-11-23',
    note: 'Le RN compte environ 400 élus prêts à signer.',
    source: { label: 'Politique Matin (BFMTV)', url: 'https://www.politiquematin.fr/jordan-bardella-bfmtv-parrainages-marine-le-pen-23-novembre-2026', date: '2026-11-23' },
    validated2022: 622,
  },
  {
    candidateId: 'eric-zemmour',
    name: 'Éric Zemmour',
    count: 350,
    countLabel: '300 à 350',
    hasCount: true,
    date: '2026-11-26',
    note: 'Fourchette donnée par le candidat.',
    source: { label: 'franceinfo', url: 'https://www.franceinfo.fr/politique/eric-zemmour/c-est-ma-derniere-campagne-annonce-le-candidat-de-reconquete-a-la-presidentielle-eric-zemmour_8302101.html', date: '2026-11-26' },
    range: [
      300,
      350,
    ],
    validated2022: 741,
  },
  {
    candidateId: 'natacha-polony',
    name: 'Natacha Polony',
    count: 324,
    countLabel: '324',
    hasCount: true,
    date: '2026-12-20',
    note: 'Dernier chiffre donné par la candidate.',
    source: { label: 'BFMTV', url: 'https://www.bfmtv.com/politique/elections/presidentielle/natacha-polony-dit-avoir-obtenu-324-parrainages-en-vue-du-premier-tour-de-la-presidentielle_AV-202612210597.html', date: '2026-12-21' },
  },
  {
    candidateId: 'dominique-de-villepin',
    name: 'Dominique de Villepin',
    count: 300,
    countLabel: 'plus de 300',
    hasCount: true,
    date: '2026-10-31',
    note: 'Annoncé par son équipe fin octobre.',
    source: { label: 'LCP', url: 'https://lcp.fr/actualites/presidentielle-2027-ou-en-sont-les-candidats-dans-leur-recolte-des-500-parrainages', date: '2026-11-25' },
  },
  {
    candidateId: 'jean-luc-melenchon',
    name: 'Jean-Luc Mélenchon',
    count: 250,
    countLabel: 'un peu plus de la moitié',
    hasCount: true,
    date: '2026-11-25',
    note: '« Un peu plus de la moitié », selon un dirigeant de LFI ; converti en 250.',
    source: { label: 'LCP', url: 'https://lcp.fr/actualites/presidentielle-2027-ou-en-sont-les-candidats-dans-leur-recolte-des-500-parrainages', date: '2026-11-25' },
    validated2022: 906,
  },
  {
    candidateId: 'olivier-becht',
    name: 'Olivier Becht',
    count: 250,
    countLabel: '200 à 250',
    hasCount: true,
    date: '2026-12-22',
    note: 'Fourchette donnée par le candidat.',
    source: { label: 'Politique Matin (franceinfo)', url: 'https://www.politiquematin.fr/olivier-becht-franceinfo-200-250-parrainages-candidat-centre-22-decembre-2026', date: '2026-12-22' },
    range: [
      200,
      250,
    ],
  },
  {
    candidateId: 'jean-lassalle',
    name: 'Jean Lassalle',
    count: 250,
    countLabel: '250',
    hasCount: true,
    date: '2026-07-10',
    note: 'Chiffre ancien, antérieur au lancement de sa collecte. Candidature conditionnelle.',
    source: { label: 'franceinfo', url: 'https://www.franceinfo.fr/elections/presidentielle/presidentielle-2027-jean-lassalle-lance-une-cagnotte-pour-pouvoir-etre-de-nouveau-candidat-a-l-election_8102522.html', date: '2026-07-15' },
    validated2022: 642,
  },
  {
    candidateId: 'teddy-riner',
    name: 'Teddy Riner',
    count: 100,
    countLabel: 'une centaine',
    hasCount: true,
    date: '2026-11-25',
    note: 'Aucun chiffre plus récent.',
    source: { label: 'LCP', url: 'https://lcp.fr/actualites/presidentielle-2027-ou-en-sont-les-candidats-dans-leur-recolte-des-500-parrainages', date: '2026-11-25' },
  },
  {
    candidateId: 'nicolas-dupont-aignan',
    name: 'Nicolas Dupont-Aignan',
    count: 0,
    countLabel: 'sans chiffre',
    hasCount: false,
    date: '2026-12-21',
    note: 'Il dit ne pas avoir atteint le seuil, sans donner de chiffre.',
    source: { label: 'Sud Radio', url: 'https://www.sudradio.fr/linvite-politique/nicolas-dupont-aignan-il-y-a-une-espece-de-machine-incroyable-autour-de-david-lisnard-comme-il-y-a-eu-pour-macron', date: '2026-12-21' },
    validated2022: 600,
  },
]

// Running candidates with no published figure.
export const sponsorshipUnknown = [
  'edouard-philippe',
  'bruno-retailleau',
  'gabriel-attal',
  'raphael-glucksmann',
  'fabien-roussel',
  'nathalie-arthaud',
  'delphine-batho',
  'florian-philippot',
  'francois-asselineau',
  'gilles-platret',
]

// Declared candidates followed here only for their sponsorships.
export const sponsorshipOtherCandidates = [
  {
    name: 'Selma Labib',
    party: 'NPA-Révolutionnaires',
    source: { label: 'franceinfo, portraits des candidats déclarés', url: 'https://www.franceinfo.fr/elections/presidentielle/portraits-qui-sont-les-candidats-declares-a-l-election-presidentielle-de-2027_8208032.html', date: '2026-12-15' },
  },
  {
    name: 'Anasse Kazib',
    party: 'Révolution permanente',
    source: { label: 'franceinfo, portraits des candidats déclarés', url: 'https://www.franceinfo.fr/elections/presidentielle/portraits-qui-sont-les-candidats-declares-a-l-election-presidentielle-de-2027_8208032.html', date: '2026-12-15' },
  },
  {
    name: 'Clara Egger',
    party: 'Solution démocratique',
    source: { label: 'Toute l’Europe, candidats déclarés', url: 'https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-qui-sont-les-candidats-deja-declares/', date: '2026-12-21' },
  },
  {
    name: 'Mira Markovic',
    party: 'Parti animaliste',
    source: { label: 'Toute l’Europe, candidats déclarés', url: 'https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-qui-sont-les-candidats-deja-declares/', date: '2026-12-21' },
  },
  {
    name: 'Juan Branco',
    party: 'Les Ruches',
    source: { label: 'franceinfo, portraits des candidats déclarés', url: 'https://www.franceinfo.fr/elections/presidentielle/portraits-qui-sont-les-candidats-declares-a-l-election-presidentielle-de-2027_8208032.html', date: '2026-12-15' },
  },
  {
    name: 'Antoine Mikolajczak',
    party: 'Équinoxe',
    source: { label: 'franceinfo, portraits des candidats déclarés', url: 'https://www.franceinfo.fr/elections/presidentielle/portraits-qui-sont-les-candidats-declares-a-l-election-presidentielle-de-2027_8208032.html', date: '2026-12-15' },
  },
]

export const sponsorshipRules = [
  {
    label: 'Nombre de parrainages requis',
    value: '500',
    source: { label: 'Préfecture d’Ille-et-Vilaine (source officielle)', url: 'https://www.ille-et-vilaine.gouv.fr/Actions-de-l-Etat/Citoyennete-et-elections/Elections/Elections-politiques/Presidentielles-2027/Les-parrainages' },
  },
  {
    label: 'Répartition géographique',
    value: 'Au moins 30 départements ou collectivités d’outre-mer',
    source: { label: 'Préfecture d’Ille-et-Vilaine (source officielle)', url: 'https://www.ille-et-vilaine.gouv.fr/Actions-de-l-Etat/Citoyennete-et-elections/Elections/Elections-politiques/Presidentielles-2027/Les-parrainages' },
  },
  {
    label: 'Plafond par département',
    value: 'Un dixième au plus, soit 50 par département ou collectivité',
    source: { label: 'Préfecture d’Ille-et-Vilaine (source officielle)', url: 'https://www.ille-et-vilaine.gouv.fr/Actions-de-l-Etat/Citoyennete-et-elections/Elections/Elections-politiques/Presidentielles-2027/Les-parrainages' },
  },
  {
    label: 'Un seul parrainage par élu',
    value: 'Un élu ne présente qu’un candidat, et son choix est irrévocable',
    source: { label: 'Préfecture d’Ille-et-Vilaine (source officielle)', url: 'https://www.ille-et-vilaine.gouv.fr/Actions-de-l-Etat/Citoyennete-et-elections/Elections/Elections-politiques/Presidentielles-2027/Les-parrainages' },
  },
  { label: 'Élus habilités', value: 'Environ 42 000', source: { label: 'LCP', url: 'https://lcp.fr/actualites/presidentielle-2027-pourquoi-autant-de-maires-refusent-de-donner-leur-parrainage-a-un', date: '2026-11-24' } },
  {
    label: 'Qui peut parrainer',
    value: 'Notamment maires, maires délégués et d’arrondissement, présidents d’intercommunalité, conseillers départementaux et régionaux, membres des assemblées territoriales, parlementaires ; pas les adjoints ni les simples conseillers municipaux',
    source: { label: 'Maire-info', url: 'https://www.maire-info.com/a-lection-pra-sidentielle/parrainages-des-candidats-a-la-lection-pra-sidentielle-vers-une-a-volution-majeure-sur-lenvoi-des-formulaires-art26-31318' },
  },
  {
    label: 'Transmission',
    value: 'Voie postale, ou voie électronique par un téléservice du Conseil constitutionnel avec FranceConnect+',
    source: { label: 'Compte rendu du Conseil des ministres (source officielle, PDF)', url: 'https://www.elysee.fr/front/pdf/elysee-module-27851-fr.pdf' },
  },
  { label: 'Date prise en compte', value: 'La réception par le Conseil constitutionnel, et non l’envoi', source: { label: 'Maire-info', url: 'https://www.maire-info.com/imprimer2.php?param=31383', date: '2026-12-10' } },
  {
    label: 'Publicité',
    value: 'Noms et candidats choisis publiés par le Conseil constitutionnel, au moins deux fois par semaine',
    source: { label: 'LCP', url: 'https://lcp.fr/actualites/presidentielle-2027-ou-en-sont-les-candidats-dans-leur-recolte-des-500-parrainages', date: '2026-11-25' },
  },
  {
    label: 'Valeur d’une promesse',
    value: 'Un engagement public n’est pas un parrainage : seul le formulaire officiel compte',
    source: { label: 'Maire-info, entretien avec François Pillet (Conseil constitutionnel)', url: 'https://www.maire-info.com/imprimer2.php?param=31386' },
  },
]

export const sponsorshipCalendar = [
  {
    event: 'Envoi électronique des parrainages possible au plus tôt',
    date: '2027-01-01',
    earlierDate: '2027-01-01',
    note: 'Et pas avant la publication du décret de convocation.',
    source: { label: 'Maire-info, entretien avec François Pillet (Conseil constitutionnel)', url: 'https://www.maire-info.com/imprimer2.php?param=31386' },
  },
  {
    event: 'Décret de convocation des électeurs, au plus tard',
    date: '2027-02-07',
    earlierDate: '2027-01-31',
    note: 'Sa publication ouvre le recueil des parrainages.',
    source: { label: 'Toute l’Europe, calendrier', url: 'https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/', date: '2026-12-22' },
  },
  {
    event: 'Date limite de réception des parrainages',
    date: '2027-03-12',
    earlierDate: '2027-03-05',
    note: '18 heures ; la date du 12 mars est confirmée par la préfecture d’Ille-et-Vilaine.',
    source: { label: 'Toute l’Europe, calendrier', url: 'https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/', date: '2026-12-22' },
  },
  {
    event: 'Publication de la liste des candidats',
    date: '2027-03-16',
    earlierDate: '2027-03-09',
    source: { label: 'Toute l’Europe, calendrier', url: 'https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/', date: '2026-12-22' },
  },
  {
    event: 'Début de la campagne officielle',
    date: '2027-04-05',
    earlierDate: '2027-03-29',
    source: { label: 'Toute l’Europe, calendrier', url: 'https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/', date: '2026-12-22' },
  },
  {
    event: 'Premier tour',
    date: '2027-04-18',
    earlierDate: '2027-04-11',
    source: { label: 'Toute l’Europe, calendrier', url: 'https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/', date: '2026-12-22' },
  },
  {
    event: 'Second tour',
    date: '2027-05-02',
    earlierDate: '2027-04-25',
    source: { label: 'Toute l’Europe, calendrier', url: 'https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/', date: '2026-12-22' },
  },
]

export const sponsorshipElectionDate = {
  text: 'Dates actuelles : 18 avril et 2 mai 2027. Un passage aux 11 et 25 avril est à l’étude ; aucune décision n’était publiée au 23 décembre 2026.',
  source: { label: 'franceinfo', url: 'https://www.franceinfo.fr/elections/la-decision-de-changer-les-dates-de-la-presidentielle-sera-prise-dans-les-jours-qui-viennent-selon-laurent-nunez_8337624.html', date: '2026-12-20' },
}

// Sponsorships validated by the Conseil constitutionnel.
export const sponsorshipHistory = [
  { year: 2022, name: 'Valérie Pécresse', validated: 2636 },
  { year: 2022, name: 'Emmanuel Macron', validated: 2098 },
  { year: 2022, name: 'Anne Hidalgo', validated: 1440 },
  { year: 2022, name: 'Jean-Luc Mélenchon', validated: 906 },
  { year: 2022, name: 'Éric Zemmour', validated: 741 },
  { year: 2022, name: 'Yannick Jadot', validated: 712 },
  { year: 2022, name: 'Jean Lassalle', validated: 642 },
  { year: 2022, name: 'Fabien Roussel', validated: 626 },
  { year: 2022, name: 'Marine Le Pen', validated: 622 },
  { year: 2022, name: 'Nicolas Dupont-Aignan', validated: 600 },
  { year: 2022, name: 'Philippe Poutou', validated: 596 },
  { year: 2022, name: 'Nathalie Arthaud', validated: 576 },
  { year: 2022, name: 'François Asselineau', validated: 293 },
  { year: 2022, name: 'Anasse Kazib', validated: 160 },
  { year: 2022, name: 'Hélène Thouy', validated: 139 },
  { year: 2022, name: 'Clara Egger', validated: 36 },
  { year: 2022, name: 'Florian Philippot', validated: 1 },
  { year: 2017, name: 'François Fillon', validated: 3635 },
  { year: 2017, name: 'Benoît Hamon', validated: 2039 },
  { year: 2017, name: 'Emmanuel Macron', validated: 1829 },
  { year: 2017, name: 'Jean-Luc Mélenchon', validated: 805 },
  { year: 2017, name: 'Jean Lassalle', validated: 708 },
  { year: 2017, name: 'Nicolas Dupont-Aignan', validated: 707 },
  { year: 2017, name: 'Nathalie Arthaud', validated: 637 },
  { year: 2017, name: 'Marine Le Pen', validated: 627 },
  { year: 2017, name: 'François Asselineau', validated: 587 },
  { year: 2017, name: 'Philippe Poutou', validated: 573 },
]

export const sponsorshipHistorySources = { 2022: 'https://www.data.gouv.fr/datasets/parrainages-des-candidats-a-lelection-presidentielle-francaise-de-2022', 2017: 'https://www.data.gouv.fr/datasets/parrainages-des-candidats-a-lelection-presidentielle-francaise-de-2017' }

export const sponsorshipTotals = [
  { year: 2022, total: 13427 },
  { year: 2017, total: 14296 },
]

export const sponsorshipParticipation = [
  { year: 2012, share: 36 },
  { year: 2017, share: 34 },
  { year: 2022, share: 32 },
]

export const mayorSurvey = {
  fieldwork: '5 octobre au 13 novembre 2026',
  sample: '33 345 maires interrogés, 4 489 réponses complètes',
  accept: 27.6,
  refuse: 48.3,
  undecided: 24.1,
  reasons: [
    { label: 'Crainte d’un parrainage perçu comme un soutien politique', value: 45 },
    { label: 'Publicité du parrainage', value: 21 },
    { label: 'Reproches du conseil municipal', value: 18 },
    { label: 'Reproches des administrés', value: 16 },
  ],
  source: { label: 'Maire-info, enquête AMF-Cevipof', url: 'https://www.maire-info.com/imprimer2.php?param=31316' },
}
