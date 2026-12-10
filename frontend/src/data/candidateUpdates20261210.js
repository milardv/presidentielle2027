// Actualisation du 10 décembre 2026 : faits, citations et interventions médiatiques
// publiés entre le 23 novembre et le 10 décembre, chacun avec la source lue.
const src = (label, url, date) => ({ label, url, date })
const wikiAt = (slug) => src('Wikipédia', `https://fr.wikipedia.org/wiki/${slug}`, '2026-12-10')

const quote = (id, date, title, excerpt, context, source) => ({ id: `${id}-${date.replaceAll('-', '')}`, type: 'quote', title, excerpt, context, source })

const s = {
  tondelierAccord: src('franceinfo', 'https://www.franceinfo.fr/elections/marine-tondelier-annonce-que-les-ecologistes-ont-conclu-un-accord-avec-lfi-et-souhaite-faire-campagne-pour-que-jean-luc-melenchon-gagne-l-election-presidentielle_8307546.html', '2026-11-30'),
  ecologistesVote: src('France 24', 'https://www.france24.com/fr/france/20261210-france-presidentielle-2027-les-ecologistes-se-prononcent-accord-coalition-la-france-insoumise-tondelier-melenchon', '2026-12-10'),
  melenchonHavre: src('France 3 Normandie', 'https://france3-regions.franceinfo.fr/normandie/seine-maritime/havre/entrez-en-etat-d-alerte-electorale-au-havre-jean-luc-melenchon-defend-la-jeunesse-et-l-ecologie-et-s-attaque-a-edouard-philippe-3461495.html', '2026-12-05'),
  melenchonMediapart: src('France 24', 'https://www.france24.com/fr/france/20261210-france-presidentielle-jean-luc-melenchon-mediapart-partage-messages-antisemites-facebook-erreurs', '2026-12-10'),
  bouamraneRetrait: src('franceinfo', 'https://www.franceinfo.fr/elections/le-maire-de-saint-ouen-karim-bouamrane-annonce-le-retrait-de-sa-candidature-a-l-election-presidentielle-et-son-soutien-a-raphael-glucksmann_8312481.html', '2026-12-03'),
  glucksmannMeetingLcp: src('LCP', 'https://lcp.fr/actualites/lors-de-son-premier-grand-meeting-parisien-raphael-glucksmann-se-reve-en-recours-d-un', '2026-12-06'),
  glucksmannMeetingEuronews: src('Euronews', 'https://fr.euronews.com/2026/12/06/presidentielle-2027-raphael-glucksmann-joue-gros-pour-son-premier-grand-meeting', '2026-12-06'),
  glucksmannMeetingFranceinfo: src('franceinfo', 'https://www.franceinfo.fr/politique/raphael-glucksmann/presidentielle-raphael-glucksmann-reunit-12-000-personnes-a-paris-pour-tenter-de-relancer-sa-campagne_8317482.html', '2026-12-06'),
  debatIaLcp: src('LCP', 'https://lcp.fr/actualites/intelligence-artificielle-fonction-publique-modele-social-europe-ce-qu-il-faut-retenir', '2026-12-04'),
  rousselAvion: src('franceinfo', 'https://www.franceinfo.fr/elections/il-nous-faut-une-gauche-qui-sache-rassembler-plaide-le-communiste-fabien-roussel-pour-son-premier-grand-meeting-de-campagne_8317218.html', '2026-12-06'),
  rousselAvionAfp: src('Sud Radio avec AFP', 'https://www.sudradio.fr/societe/on-ira-jusquau-bout-au-meeting-de-fabien-roussel-le-camp-communiste-determine-a-garder-son-candidat', '2026-12-06'),
  hollandeRtbf: src('RTBF', 'https://www.rtbf.be/article/francois-hollande-refuse-d-etre-un-candidat-de-plus-a-la-presidentielle-de-2027-mais-pas-d-etre-candidat-11824539', '2026-12-03'),
  bathoCommunique: src('Site de campagne de Delphine Batho', 'https://www.delphinebatho.fr/construire-une-nouvelle-ecologie-en-france/', '2026-12-01'),
  wikiTondelier: wikiAt('Marine_Tondelier'),
  wikiMelenchon: wikiAt('Jean-Luc_M%C3%A9lenchon'),
  wikiGlucksmann: wikiAt('Rapha%C3%ABl_Glucksmann'),
  wikiRoussel: wikiAt('Fabien_Roussel'),
  wikiHollande: wikiAt('Fran%C3%A7ois_Hollande'),
}

export const candidateUpdates20261210 = {
  'marine-tondelier': {
    statusLabel: 'Maintenue jusqu’au vote des adhérents (10-13 décembre)',
    summary: 'Secrétaire nationale des Écologistes, elle annonce le 30 novembre 2026 un accord de coalition avec La France insoumise pour faire gagner Jean-Luc Mélenchon. Les adhérents votent du 10 au 13 décembre : en cas de oui, elle retire sa candidature et soutient le candidat insoumis.',
    biography: [
      'Le 30 novembre 2026, au 20 Heures de France 2, elle annonce avec LFI une « coalition gouvernementale, programmatique, législative ». Le texte prévoit 95 circonscriptions pour les écologistes aux législatives et leur participation au gouvernement en cas de victoire de Jean-Luc Mélenchon. Les adhérents se prononcent par un oui ou un non, du 10 au 13 décembre.',
    ],
    parentBackground: [
      { relation: 'Père', profession: 'Médecin homéopathe', source: s.wikiTondelier },
      { relation: 'Mère', profession: 'Dentiste', source: s.wikiTondelier },
    ],
    familySituation: { text: 'Pacsée, mère de deux garçons, Joseph (né en 2018) et Léon (né en septembre 2026 à Lens).', source: s.wikiTondelier },
    timeline: [
      { date: '2026-11-30', title: 'Accord de coalition avec LFI', description: 'Au 20 Heures de France 2, elle annonce un accord avec La France insoumise pour soutenir Jean-Luc Mélenchon, soumis au vote des adhérents ; elle reste candidate d’ici là.', source: s.tondelierAccord },
      { date: '2026-12-10', title: 'Ouverture du vote des adhérents', description: 'Vote électronique du 10 décembre 9 h au 13 décembre 9 h. Dominique Voynet votera contre, Éric Piolle pour. En cas de oui, elle se retire au profit de Jean-Luc Mélenchon.', source: s.ecologistesVote },
    ],
    interventions: [
      quote('tondelier-france2', '2026-11-30', 'France 2 : l’accord avec LFI', '« Nous sommes tombés d’accord sur une coalition gouvernementale, programmatique, législative. » Invitée du 20 Heures, elle renvoie la question de son retrait au vote des adhérents : « ce sont les électeurs écologistes qui décideront ».', 'Intervention télévisée du 30 novembre, rapportée par franceinfo.', s.tondelierAccord),
      quote('tondelier-lci', '2026-12-09', 'LCI : « pas un choix facile »', '« ce n’est pas un choix facile à faire », dit-elle à la veille du vote des adhérents, qu’elle appelle à approuver l’accord.', 'Entretien du 9 décembre sur LCI, cité par France 24.', s.ecologistesVote),
    ],
    sources: [s.tondelierAccord, s.ecologistesVote, s.wikiTondelier],
  },
  'jean-luc-melenchon': {
    biography: [
      'Le 30 novembre 2026, Les Écologistes de Marine Tondelier concluent avec LFI un accord de coalition en sa faveur, soumis au vote de leurs adhérents du 10 au 13 décembre. Le 5 décembre, au Havre, ville d’Édouard Philippe, il appelle à entrer « en état d’alerte électorale ». Le 9 décembre, Mediapart révèle des messages antisémites ou complotistes partagés depuis ses comptes Facebook ; son équipe invoque des erreurs de modérateurs.',
    ],
    parentBackground: [
      { relation: 'Père', profession: 'Receveur des PTT', source: s.wikiMelenchon },
      { relation: 'Mère', profession: 'Institutrice', source: s.wikiMelenchon },
    ],
    familySituation: { text: 'Divorcé de Bernadette Abriel, bibliothécaire, père d’une fille, Maryline, née en 1974.', source: s.wikiMelenchon },
    timeline: [
      { date: '2026-11-30', title: 'Accord avec Les Écologistes', description: 'Marine Tondelier annonce une coalition avec LFI pour le soutenir ; il salue « une très bonne nouvelle pour notre pays et notre peuple ».', source: s.tondelierAccord },
      { date: '2026-12-05', title: 'Meeting au Havre', description: 'Au Carré des Docks, il place la jeunesse et l’écologie au centre de son discours et attaque Édouard Philippe. LFI revendique 4 000 personnes dans la salle et 6 000 dehors.', source: s.melenchonHavre },
      { date: '2026-12-09', title: 'Enquête de Mediapart sur ses comptes Facebook', description: 'Au moins six messages antisémites ou complotistes ont été partagés depuis ses comptes entre juin et septembre ; son équipe parle d’erreurs de modérateurs.', source: s.melenchonMediapart },
    ],
    interventions: [
      quote('melenchon-havre', '2026-12-05', 'Au Havre : l’écologie d’abord', '« la crise écologique est première, tout le reste en dépend », lance-t-il devant ses soutiens, en appelant à entrer « en état d’alerte électorale ».', 'Meeting du 5 décembre au Havre, rapporté par France 3 Normandie.', s.melenchonHavre),
      quote('melenchon-mediapart', '2026-12-10', 'Réponse à Mediapart', '« Triste de voir Mediapart relayer la campagne d’accusation d’antisémitisme contre moi », écrit-il sur X après l’enquête sur ses comptes Facebook.', 'Message publié sur X, cité par France 24 le 10 décembre.', s.melenchonMediapart),
    ],
    sources: [s.tondelierAccord, s.melenchonHavre, s.melenchonMediapart, s.wikiMelenchon],
  },
  'raphael-glucksmann': {
    biography: [
      'Début décembre 2026, il reçoit le ralliement de Karim Bouamrane (3 décembre) et débat sur BFMTV de l’intelligence artificielle avec Marine Le Pen, Édouard Philippe, Gabriel Attal et Bruno Retailleau (4 décembre). Le 6 décembre, à La Villette, il tient son premier grand meeting devant environ 12 000 personnes selon les organisateurs et promet une hausse de 85 à 150 euros nets par mois pour les salariés gagnant moins de 4 000 euros, financée par une taxe sur les « méga-héritages ».',
    ],
    parentBackground: [
      { relation: 'Père', profession: 'Philosophe et essayiste (André Glucksmann)', source: s.wikiGlucksmann },
    ],
    familySituation: { text: 'En couple avec la journaliste Léa Salamé depuis 2015, père de deux garçons, Alexandre (né en 2011) et Gabriel (né en 2017).', source: s.wikiGlucksmann },
    timeline: [
      { date: '2026-12-03', title: 'Ralliement de Karim Bouamrane', description: 'Le maire de Saint-Ouen retire sa candidature sur BFMTV et le soutient.', source: s.bouamraneRetrait },
      { date: '2026-12-04', title: 'Débat BFMTV sur l’intelligence artificielle', description: 'Face à Le Pen, Philippe, Attal et Retailleau, il défend une contribution de l’IA et des robots au financement de la protection sociale.', source: s.debatIaLcp },
      { date: '2026-12-06', title: 'Premier grand meeting à Paris', description: 'Au Paris Event Center, environ 12 000 personnes selon les organisateurs ; il dénonce un « second tour suicidaire » Mélenchon-Le Pen et annonce son programme complet pour janvier.', source: s.glucksmannMeetingLcp },
    ],
    interventions: [
      quote('glucksmann-villette', '2026-12-06', 'La Villette : le capitalisme algorithmique', '« Mon ennemi, notre ennemi, c’est lui, le capitalisme algorithmique », déclare-t-il, avant de conclure : « Nous avons repris le drapeau, nous avons repris la Marseillaise. »', 'Meeting du 6 décembre à Paris, rapporté par Euronews et franceinfo.', s.glucksmannMeetingEuronews),
      quote('glucksmann-bfmtv-ia', '2026-12-04', 'Débat BFMTV : taxer l’IA', '« On doit étendre l’assiette de financement du modèle social à l’IA, aux robots, à ce qui crée de la plus-value », plaide-t-il, ce qui l’oppose vivement à Gabriel Attal.', 'Débat de près de deux heures diffusé par BFMTV le 4 décembre, résumé par LCP.', s.debatIaLcp),
      quote('glucksmann-second-tour', '2026-12-06', 'Contre un duel Mélenchon-Le Pen', 'Il décrit un éventuel second tour Mélenchon-Le Pen comme « fureur contre fureur, meute contre meute, Poutine contre Poutine ».', 'Meeting du 6 décembre, rapporté par LCP.', s.glucksmannMeetingLcp),
    ],
    sources: [s.bouamraneRetrait, s.debatIaLcp, s.glucksmannMeetingLcp, s.glucksmannMeetingEuronews, s.glucksmannMeetingFranceinfo, s.wikiGlucksmann],
  },
  'karim-bouamrane': {
    status: 'not_running',
    statusLabel: 'Retiré le 3 décembre 2026',
    summary: 'Maire socialiste de Saint-Ouen-sur-Seine, candidat déclaré depuis le 9 juin 2026, il retire sa candidature le 3 décembre 2026 sur BFMTV et soutient Raphaël Glucksmann.',
    biography: [
      'Le 3 décembre 2026, sur BFMTV, il retire sa candidature et rallie Raphaël Glucksmann, qu’il juge « le mieux placé pour faire gagner la social-démocratie ». Il prend la parole au meeting parisien du candidat le 6 décembre.',
    ],
    timeline: [
      { date: '2026-12-03', title: 'Retrait et soutien à Glucksmann', description: 'Sur BFMTV, il renonce à se présenter et rallie Raphaël Glucksmann, dont il rejoint le meeting du 6 décembre.', source: s.bouamraneRetrait },
    ],
    interventions: [
      quote('bouamrane-bfmtv', '2026-12-03', 'BFMTV : « pas un ego trip »', 'Ce choix « n’est pas une histoire d’ego, ce n’est pas un ego trip, ce qui doit prévaloir c’est l’intérêt des Français », explique-t-il en annonçant son retrait.', 'Entretien du 3 décembre sur BFMTV, rapporté par franceinfo.', s.bouamraneRetrait),
    ],
    sources: [s.bouamraneRetrait],
  },
  'fabien-roussel': {
    biography: [
      'Le 6 décembre 2026, à Avion (Pas-de-Calais), il tient son premier grand meeting devant au moins 2 000 militants selon l’AFP. Il fait de la vie chère sa priorité, propose un SMIC à 2 200 euros bruts et exclut de se retirer, alors que la majorité des députés communistes soutiennent Jean-Luc Mélenchon.',
    ],
    parentBackground: [
      { relation: 'Père', profession: 'Journaliste à L’Humanité, puis réalisateur de documentaires', source: s.wikiRoussel },
      { relation: 'Mère', profession: 'Employée de banque', source: s.wikiRoussel },
    ],
    familySituation: { text: 'En couple avec Dorothée, fonctionnaire, au sein d’une famille recomposée de cinq enfants.', source: s.wikiRoussel },
    timeline: [
      { date: '2026-12-06', title: 'Premier grand meeting à Avion', description: 'Devant au moins 2 000 militants, il défend un SMIC à 2 200 euros bruts et assure qu’il ira « jusqu’au bout ».', source: s.rousselAvion },
    ],
    interventions: [
      quote('roussel-avion', '2026-12-06', 'Avion : « jusqu’au bout »', '« Il y a une chose que je peux vous dire avec certitude, c’est que j’y serai jusqu’au bout », promet-il, en plaidant pour « une gauche qui sache rassembler ».', 'Meeting du 6 décembre, rapporté par l’AFP et franceinfo.', s.rousselAvionAfp),
    ],
    sources: [s.rousselAvion, s.rousselAvionAfp, s.wikiRoussel],
  },
  'francois-hollande': {
    biography: [
      'Le 2 décembre 2026, à Bruxelles, où il présente son livre « Unir », il refuse sur la RTBF d’être « un candidat qui se rajoute à d’autres » sans exclure de se présenter, et renvoie sa décision à février 2027.',
    ],
    parentBackground: [
      { relation: 'Père', profession: 'Médecin ORL', source: s.wikiHollande },
      { relation: 'Mère', profession: 'Assistante sociale', source: s.wikiHollande },
    ],
    familySituation: { text: 'Marié à Julie Gayet depuis le 4 juin 2022, père de quatre enfants nés de sa relation avec Ségolène Royal.', source: s.wikiHollande },
    timeline: [
      { date: '2026-12-02', title: 'Sur la RTBF, décision renvoyée à février', description: 'Il refuse d’être un candidat de plus à gauche sans renoncer, et fixe à février 2027 le moment de sa décision.', source: s.hollandeRtbf },
    ],
    interventions: [
      quote('hollande-rtbf', '2026-12-02', 'RTBF : « pas un candidat de plus »', '« Je ne suis pas un candidat qui se rajoute à d’autres. » Sur l’émiettement de la gauche : « S’il y a plusieurs candidats qui sont à 10 % au mois de février... ils ne remonteront pas à 20 %. »', 'Entretien à Matin Première, le 2 décembre, publié par la RTBF le 3.', s.hollandeRtbf),
    ],
    sources: [s.hollandeRtbf, s.wikiHollande],
  },
  'delphine-batho': {
    timeline: [
      { date: '2026-12-01', title: 'Réponse à l’accord Tondelier-LFI', description: 'Elle estime que l’accord entérine la disparition de l’écologie politique et appelle à construire une nouvelle écologie autour de sa candidature.', source: s.bathoCommunique },
    ],
    interventions: [
      quote('batho-communique', '2026-12-01', 'Communiqué : « l’échec de Marine Tondelier »', '« L’échec de Marine Tondelier ne doit pas être celui de l’écologie en France. »', 'Communiqué publié sur son site de campagne le 1er décembre.', s.bathoCommunique),
    ],
    sources: [s.bathoCommunique],
  },
  'olivier-faure': {
    timeline: [
      { date: '2026-12-06', title: 'Au meeting de Raphaël Glucksmann', description: 'Le premier secrétaire du PS prend la parole au meeting parisien du candidat et s’en prend à David Lisnard.', source: s.glucksmannMeetingLcp },
    ],
    sources: [s.glucksmannMeetingLcp],
  },
}

const r = {
  larcherPublicSenat: src('Public Sénat avec AFP', 'https://www.publicsenat.fr/actualites/politique/primaire-de-la-droite-les-divergences-demeurent-gerard-larcher-ne-parvient-pas-a-mettre-daccord-edouard-philippe-et-david-lisnard', '2026-12-01'),
  lisnardJdd: src('Le JDD', 'https://www.lejdd.fr/politique/primaire-de-la-droite-apres-le-diner-de-larcher-lisnard-acte-limpasse-et-se-concentre-sur-sa-demarche-190104', '2026-12-01'),
  lisnardAmf: src('LCP', 'https://lcp.fr/actualites/presidentielle-2027-david-lisnard-tres-largement-reelu-a-la-tete-de-l-association-des', '2026-11-25'),
  ipsosAfp: src('Arab News en français avec AFP', 'https://www.arabnews.fr/france/pr%C3%A9sidentielle-derri%C3%A8re-le-pen-et-m%C3%A9lenchon-lisnard-simpose-en-3e-homme-selon-un-sondage-ipsos-bva-3000821', '2026-12-06'),
  odoxaPublicSenat: src('Public Sénat', 'https://www.publicsenat.fr/actualites/politique/sondage-exclusif-david-lisnard-donne-gagnant-au-second-tour-a-53-des-voix-contre-47-pour-marine-le-pen', '2026-12-08'),
  villepinRtl: src('franceinfo', 'https://www.franceinfo.fr/elections/dominique-de-villepin-accuse-david-lisnard-de-vouloir-demanteler-l-etat-et-d-etre-a-la-tete-d-un-mouvement-ultraliberal_8316243.html', '2026-12-05'),
  debatIa: s.debatIaLcp,
  secuLcp: src('LCP', 'https://lcp.fr/actualites/presidentielle-2027-david-lisnard-veut-il-ou-non-privatiser-la-securite-sociale-446580', '2026-12-10'),
  philippeRtl: src('RTL · L’invité de 7 h 40', 'https://www.rtl.fr/programmes/l-invite-de-7h40/7900704895-edouard-philippe-est-l-invite-de-celine-landreau', '2026-12-08'),
  lePenVa: src('franceinfo', 'https://www.franceinfo.fr/elections/dans-une-interview-a-valeurs-actuelles-marine-le-pen-assure-qu-il-n-y-a-aucune-chance-qu-elle-ne-soit-pas-candidate-a-la-presidentielle-malgre-sa-situation-judiciaire-encore-floue_8311275.html', '2026-12-02'),
  lePenLci: src('franceinfo, direct du 5 décembre', 'https://www.franceinfo.fr/elections/presidentielle-suivez-la-journee-du-samedi-5-decembre-marquee-par-le-meeting-de-jean-luc-melenchon-au-havre_8315838.html', '2026-12-05'),
  lePenRome: src('RTS', 'https://www.rts.ch/info/monde/2026/article/marine-le-pen-cherche-l-alliance-avec-giorgia-meloni-a-rome-29439253.html', '2026-12-06'),
  lePenApp: src('franceinfo', 'https://www.franceinfo.fr/elections/les-drama-queen-c-est-bon-quoi-marine-le-pen-qualifie-de-grotesque-la-polemique-qui-a-suivi-ses-propos-visant-mediapart_8318295.html', '2026-12-07'),
  appLcp: src('LCP', 'https://lcp.fr/actualites/presse-presidentielle-ce-qu-il-faut-retenir-du-grand-oral-des-candidats-a-l-elysee', '2026-12-07'),
  appPublicSenat: src('Public Sénat', 'https://www.publicsenat.fr/actualites/politique/en-direct-suivez-le-grand-oral-des-candidats-a-la-presidentielle-sur-la-liberte-dinformer', '2026-12-07'),
  attalEcole: src('Public Sénat', 'https://www.publicsenat.fr/actualites/education/la-republique-a-un-moteur-cest-lecole-gabriel-attal-place-leducation-au-coeur-de-ses-propositions', '2026-12-02'),
  attalBloque: src('Public Sénat', 'https://www.publicsenat.fr/actualites/politique/primaire-de-la-droite-et-du-centre-gabriel-attal-denonce-une-situation-bloquee', '2026-12-07'),
  bardellaEcrits: src('Public Sénat avec AFP', 'https://www.publicsenat.fr/actualites/politique/ecrits-antisemites-jordan-bardella-mis-en-cause-par-de-nouvelles-preuves-revelees-par-le-monde-et-mediapart', '2026-11-26'),
  zemmourAmiens: src('ICI Picardie', 'https://www.ici.fr/hauts-de-france/somme-80/amiens/amiens-vise-par-des-jets-d-oeufs-sur-le-marche-de-noel-eric-zemmour-se-refugie-dans-la-cathedrale-7372039', '2026-12-05'),
  riner: src('franceinfo', 'https://www.franceinfo.fr/elections/la-notoriete-ouvre-la-porte-elle-ne-remplit-pas-l-urne-on-vous-raconte-les-debuts-laborieux-de-teddy-riner-sur-le-tatami-politique_8306604.html', '2026-12-01'),
  wikiPhilippe: wikiAt('%C3%89douard_Philippe'),
  wikiLePen: wikiAt('Marine_Le_Pen'),
  wikiPierretteLePen: wikiAt('Pierrette_Le_Pen'),
  wikiRetailleau: wikiAt('Bruno_Retailleau'),
  wikiAttal: wikiAt('Gabriel_Attal'),
  wikiBardella: wikiAt('Jordan_Bardella'),
  wikiZemmour: wikiAt('%C3%89ric_Zemmour'),
}

Object.assign(candidateUpdates20261210, {
  'david-lisnard': {
    biography: [
      'Fin novembre et début décembre 2026, il est réélu président de l’Association des maires de France avec plus de 72 % des voix (25 novembre), constate l’échec du dîner organisé par Gérard Larcher sur une primaire (30 novembre) et s’installe en troisième position des intentions de vote, derrière Marine Le Pen et Jean-Luc Mélenchon. Un sondage Odoxa du 8 décembre le donne vainqueur de Marine Le Pen au second tour (53 % contre 47 %) ; les autres instituts le placent à égalité ou perdant. Sa percée lui vaut les attaques de Dominique de Villepin, de Bruno Retailleau et du RN sur son projet libéral.',
    ],
    timeline: [
      { date: '2026-11-25', title: 'Réélu président de l’AMF', description: 'Il l’emporte avec plus de 72 % des voix face à Philippe Laurent, maire UDI de Sceaux.', source: r.lisnardAmf },
      { date: '2026-11-30', title: 'Impasse au dîner Larcher', description: 'Aucun accord sur une primaire avec Philippe, Attal et Retailleau ; il dit se concentrer sur sa propre démarche.', source: r.lisnardJdd },
      { date: '2026-12-06', title: 'Troisième homme chez Ipsos', description: 'L’enquête Ipsos bva le mesure à 13,5 % avec tous les candidats de droite et du centre, 15,5 % si Attal et Retailleau se retirent.', source: r.ipsosAfp },
      { date: '2026-12-08', title: 'Vainqueur de Le Pen chez Odoxa', description: 'Odoxa le donne gagnant au second tour à 53 % contre 47 % ; Toluna Harris Interactive mesure une égalité, Ifop et OpinionWay une défaite.', source: r.odoxaPublicSenat },
    ],
    interventions: [
      quote('lisnard-x-larcher', '2026-11-30', 'Après le dîner Larcher : « ni arrangement ni connivence »', '« Je n’accepterai pour ma part ni arrangement ni connivence avec ceux qui ont mené notre pays à l’échec. »', 'Message publié sur X le 30 novembre, cité par Le JDD.', r.lisnardJdd),
      quote('lisnard-x-villepin', '2026-12-05', 'Réplique à Dominique de Villepin', '« Il n’est pas pire sourd que celui qui ne veut pas entendre », répond-il à l’ancien Premier ministre, qui l’accusait sur RTL de vouloir « démanteler l’État ».', 'Message publié sur X le 5 décembre, rapporté par franceinfo.', r.villepinRtl),
    ],
    sources: [r.lisnardAmf, r.lisnardJdd, r.ipsosAfp, r.odoxaPublicSenat, r.villepinRtl],
  },
  'edouard-philippe': {
    biography: [
      'Fin 2026, il maintient son refus d’une primaire au dîner organisé par Gérard Larcher (30 novembre) tout en acceptant des débats à quatre. Le 4 décembre, il débat de l’intelligence artificielle sur BFMTV. Distancé par David Lisnard dans les enquêtes de début décembre (7,5 % chez Ipsos avec tous les candidats), il défend sur RTL, le 8 décembre, la Sécurité sociale et l’école publique et exclut toute alliance avec l’extrême droite.',
    ],
    parentBackground: [
      { relation: 'Père', profession: 'Professeur de français, puis proviseur du lycée français de Bonn', source: r.wikiPhilippe },
      { relation: 'Mère', profession: 'Professeure de français', source: r.wikiPhilippe },
    ],
    familySituation: { text: 'Marié à Édith Chabre, universitaire, père de trois enfants.', source: r.wikiPhilippe },
    timeline: [
      { date: '2026-11-30', title: 'Toujours non à la primaire', description: 'Au dîner de Gérard Larcher, il refuse la primaire et propose des débats entre les quatre candidats ; « les divergences demeurent », conclut le président du Sénat.', source: r.larcherPublicSenat },
      { date: '2026-12-04', title: 'Débat BFMTV sur l’intelligence artificielle', description: 'Face à Le Pen, Attal, Retailleau et Glucksmann, il s’oppose à une taxe sur l’IA et plaide pour des centres de données plus petits et proches de l’industrie.', source: r.debatIa },
      { date: '2026-12-06', title: 'Recul dans le sondage Ipsos', description: 'Crédité de 7,5 % avec tous les candidats (9,5 % sans Attal ni Retailleau), il perd 6,5 points depuis septembre et passe derrière David Lisnard.', source: r.ipsosAfp },
    ],
    interventions: [
      quote('philippe-rtl', '2026-12-08', 'RTL : « pas envie de casser la Sécurité sociale »', '« Je n’ai pas envie de casser la Sécurité sociale », dit-il en réponse au projet de David Lisnard de mettre en concurrence l’assurance maladie.', 'Invité de 7 h 40 sur RTL le 8 décembre, cité par LCP.', r.secuLcp),
      quote('philippe-bfmtv-ia', '2026-12-04', 'Débat BFMTV : l’IA et les fonctionnaires', '« Les fonctionnaires on ne les licencie pas », répond-il, en plaidant pour des centres de données « plus petits », « plus nombreux et plus près de l’industriel ».', 'Débat diffusé par BFMTV depuis le Grand Palais, résumé par LCP.', r.debatIa),
    ],
    sources: [r.larcherPublicSenat, r.debatIa, r.ipsosAfp, r.secuLcp, r.philippeRtl, r.wikiPhilippe],
  },
  'marine-le-pen': {
    biography: [
      'Le 2 décembre 2026, dans Valeurs actuelles, elle assure qu’il n’y a « aucune chance » qu’elle ne soit pas candidate ; la Cour de cassation doit examiner le 16 décembre la transmission de ses questions prioritaires de constitutionnalité. Le 6 décembre, à Rome, elle rencontre Giorgia Meloni et intervient pour la première fois à Atreju, la fête de Fratelli d’Italia, où elle appelle à une alliance France-Italie-Espagne pour réformer l’Union européenne.',
    ],
    parentBackground: [
      { relation: 'Père', profession: 'Homme politique, fondateur du Front national (Jean-Marie Le Pen)', source: r.wikiPierretteLePen },
    ],
    familySituation: { text: 'Mère de trois enfants, Jehanne (née en 1998) et les jumeaux Louis et Mathilde (nés en 1999), issus de son mariage avec Franck Chauffroy.', source: r.wikiLePen },
    timeline: [
      { date: '2026-12-02', title: '« Aucune chance » de ne pas être candidate', description: 'Dans Valeurs actuelles, elle confirme sa candidature malgré son pourvoi ; la Cour de cassation se penche le 16 décembre sur ses QPC.', source: r.lePenVa },
      { date: '2026-12-06', title: 'À Rome avec Giorgia Meloni', description: 'Première participation à Atreju, la fête de Fratelli d’Italia, où elle plaide pour une alliance France-Italie-Espagne en Europe.', source: r.lePenRome },
      { date: '2026-12-07', title: 'Grand oral de la presse présidentielle', description: 'Elle juge « grotesque » la polémique sur ses propos visant Mediapart et promet deux conférences de presse présidentielles par an.', source: r.lePenApp },
    ],
    interventions: [
      quote('le-pen-va', '2026-12-02', 'Valeurs actuelles : candidature maintenue', '« Il n’y a aucune chance que je ne sois pas candidate. »', 'Entretien paru début décembre, rapporté par franceinfo le 2 décembre.', r.lePenVa),
      quote('le-pen-lci', '2026-12-05', 'LCI : face à la percée de Lisnard', '« Je n’ai pas particulièrement peur de David Lisnard », dit-elle, en comparant sa montée à celle d’Éric Zemmour dans les sondages de 2021.', 'Entretien du 5 décembre sur LCI, rapporté par franceinfo.', r.lePenLci),
      quote('le-pen-bfmtv-ia', '2026-12-04', 'Débat BFMTV : l’IA dans l’administration', 'Elle juge que « les ministères sont sous-dotés en matière d’IA » et veut des fonctionnaires « beaucoup plus performants » plutôt que des suppressions de postes.', 'Débat diffusé par BFMTV le 4 décembre, résumé par LCP.', r.debatIa),
    ],
    sources: [r.lePenVa, r.lePenLci, r.lePenRome, r.lePenApp, r.debatIa, r.wikiLePen, r.wikiPierretteLePen],
  },
  'bruno-retailleau': {
    biography: [
      'Partisan d’une primaire de la droite et du centre, il constate le 30 novembre 2026 l’échec du dîner organisé par Gérard Larcher. Le 4 décembre, sur BFMTV, il propose d’économiser environ 300 000 postes publics grâce à l’IA. Le 7 décembre, devant l’Association de la presse présidentielle, il annonce qu’il dissoudrait l’Assemblée dès son élection et se démarque de David Lisnard sur la Sécurité sociale.',
    ],
    parentBackground: [
      { relation: 'Père', profession: 'Négociant en grains, maire de Saint-Malô-du-Bois', source: r.wikiRetailleau },
    ],
    familySituation: { text: 'Marié à une médecin, père de trois enfants.', source: r.wikiRetailleau },
    timeline: [
      { date: '2026-11-30', title: 'Dîner Larcher sans accord', description: 'Favorable à une primaire, il ne parvient pas à un accord ; son porte-parole dénonce la « logique kamikaze » d’Édouard Philippe.', source: r.larcherPublicSenat },
      { date: '2026-12-04', title: 'Débat BFMTV sur l’intelligence artificielle', description: 'Il propose environ 300 000 postes publics en moins grâce à l’IA, dont la moitié redéployés, et des dérogations temporaires à l’AI Act et au RGPD.', source: r.debatIa },
      { date: '2026-12-07', title: 'Grand oral de la presse présidentielle', description: 'Il annonce une dissolution au lendemain de son élection, pour des législatives en juin 2027, et juge le projet de Lisnard « pas abouti ».', source: r.appLcp },
    ],
    interventions: [
      quote('retailleau-app', '2026-12-07', 'Presse présidentielle : la Sécurité sociale', '« Je ne propose pas, dans mon projet, de privatiser la Sécurité sociale », déclare-t-il pour se démarquer de David Lisnard.', 'Grand oral de l’Association de la presse présidentielle, le 7 décembre, rapporté par LCP.', r.secuLcp),
      quote('retailleau-bfmtv-ia', '2026-12-04', 'Débat BFMTV : l’IA contre la bureaucratie', '« L’IA sera le remède contre la bureaucratie », affirme-t-il, en proposant des « dérogations de deux ou trois ans » à l’AI Act et au RGPD.', 'Débat diffusé par BFMTV le 4 décembre, résumé par LCP.', r.debatIa),
    ],
    sources: [r.larcherPublicSenat, r.debatIa, r.appLcp, r.secuLcp, r.wikiRetailleau],
  },
  'gabriel-attal': {
    biography: [
      'Le 2 décembre 2026, il présente le « fil rouge » de son programme, centré sur l’école : retour des groupes de niveau au collège et revalorisation des enseignants de 200 à 500 euros. Après l’échec du dîner Larcher, il juge le 7 décembre la situation « bloquée » à droite et au centre et souhaite un débat entre les quatre candidats le 12 janvier.',
    ],
    parentBackground: [
      { relation: 'Père', profession: 'Avocat et producteur de cinéma (Yves Attal)', source: r.wikiAttal },
      { relation: 'Mère', profession: 'Salariée d’une société de production', source: r.wikiAttal },
    ],
    familySituation: { text: 'En couple avec Stéphane Séjourné.', source: r.wikiAttal },
    timeline: [
      { date: '2026-12-02', title: 'L’école au cœur du programme', description: 'En conférence de presse puis devant les étudiants d’HEC, il propose le retour des groupes de niveau et une revalorisation des enseignants.', source: r.attalEcole },
      { date: '2026-12-04', title: 'Débat BFMTV sur l’intelligence artificielle', description: 'Il s’oppose à une taxe sur l’IA, qui risquerait selon lui d’en ralentir l’adoption, face à Raphaël Glucksmann.', source: r.debatIa },
      { date: '2026-12-07', title: 'Primaire « bloquée »', description: 'Il juge la situation « assez compliquée » et espère un débat des quatre candidats le 12 janvier, réclamé par 187 parlementaires.', source: r.attalBloque },
    ],
    interventions: [
      quote('attal-hec', '2026-12-02', 'HEC : l’école, moteur de la République', '« La République a un moteur, c’est l’école. Et aujourd’hui, quelque part, notre école trahit cette promesse. »', 'Devant les étudiants d’HEC, le 2 décembre, rapporté par Public Sénat.', r.attalEcole),
      quote('attal-bfmtv-ia', '2026-12-04', 'Débat BFMTV : contre une taxe sur l’IA', '« Moi, je ne crois pas au ruissellement, je crois à l’économie de la part du gâteau », lance-t-il lors d’un vif échange avec Raphaël Glucksmann.', 'Débat diffusé par BFMTV le 4 décembre, résumé par LCP.', r.debatIa),
    ],
    sources: [r.attalEcole, r.debatIa, r.attalBloque, r.wikiAttal],
  },
  'jordan-bardella': {
    biography: [
      'Le 26 novembre 2026, Le Monde et Mediapart publient de nouvelles pièces qu’ils lui attribuent sur des écrits antisémites, dont une conversation Messenger de 2013 ; son avocat affirme qu’il « réfute catégoriquement être l’auteur des propos ». Marine Le Pen dénonce une « tentative de déstabilisation » et confirme qu’elle le nommerait Premier ministre.',
    ],
    parentBackground: [
      { relation: 'Père', profession: 'Chef d’une PME de distributeurs automatiques de boissons', source: r.wikiBardella },
      { relation: 'Mère', profession: 'Agente territoriale spécialisée des écoles maternelles (ATSEM)', source: r.wikiBardella },
    ],
    familySituation: { text: 'Fils unique ; sa relation avec Maria Carolina de Bourbon des Deux-Siciles est rendue publique en avril 2026.', source: r.wikiBardella },
    timeline: [
      { date: '2026-11-26', title: 'Nouvelles pièces sur des écrits antisémites', description: 'Le Monde et Mediapart publient 19 pièces qu’ils lui attribuent ; son avocat conteste qu’il en soit l’auteur.', source: r.bardellaEcrits },
      { date: '2026-12-02', title: 'Soutien de Marine Le Pen', description: 'Elle parle d’une « tentative de déstabilisation » et confirme qu’il serait son Premier ministre.', source: r.lePenVa },
    ],
    sources: [r.bardellaEcrits, r.lePenVa, r.wikiBardella],
  },
  'eric-zemmour': {
    biography: [
      'Le 5 décembre 2026, pris à partie au marché de Noël d’Amiens, il se réfugie plus d’une heure dans la cathédrale ; la préfecture annonce trois interpellations. Le 7 décembre, devant l’Association de la presse présidentielle, il propose de privatiser totalement l’audiovisuel public et de supprimer l’Arcom.',
    ],
    parentBackground: [
      { relation: 'Père', profession: 'Préparateur en pharmacie, puis directeur d’une société d’ambulances', source: r.wikiZemmour },
      { relation: 'Mère', profession: 'Femme au foyer', source: r.wikiZemmour },
    ],
    familySituation: { text: 'Marié en 1982 à Mylène Chichportich, avec qui il a trois enfants ; compagnon de Sarah Knafo depuis 2021.', source: r.wikiZemmour },
    timeline: [
      { date: '2026-12-05', title: 'Visite écourtée à Amiens', description: 'Visé par des jets d’œufs au marché de Noël, il se réfugie dans la cathédrale ; trois personnes sont interpellées.', source: r.zemmourAmiens },
      { date: '2026-12-07', title: 'Grand oral de la presse présidentielle', description: 'Il propose de privatiser l’audiovisuel public, de supprimer l’Arcom et d’accorder aux influenceurs les droits des journalistes.', source: r.appPublicSenat },
    ],
    interventions: [
      quote('zemmour-app', '2026-12-07', 'Presse présidentielle : privatiser l’audiovisuel public', 'Il défend « la privatisation totale du service public » de l’audiovisuel et la suppression de l’Arcom.', 'Grand oral de l’Association de la presse présidentielle, le 7 décembre, rapporté par LCP.', r.appLcp),
    ],
    sources: [r.zemmourAmiens, r.appPublicSenat, r.appLcp, r.wikiZemmour],
  },
  'dominique-de-villepin': {
    timeline: [
      { date: '2026-12-05', title: 'Charge contre David Lisnard sur RTL', description: 'Il l’accuse de vouloir « démanteler l’État » et de diriger un « mouvement ultralibéral ».', source: r.villepinRtl },
      { date: '2026-12-07', title: 'Grand oral de la presse présidentielle', description: 'Il défend l’audiovisuel public et veut mettre fin à l’« hyperprésidence ».', source: r.appPublicSenat },
    ],
    interventions: [
      quote('villepin-rtl', '2026-12-05', 'RTL : « une bulle Lisnard »', '« Il y a une bulle Lisnard », estime-t-il, avant d’ajouter : « Vous n’entendrez jamais David Lisnard parler de justice sociale. »', 'Entretien du 5 décembre sur RTL, rapporté par franceinfo.', r.villepinRtl),
    ],
    sources: [r.villepinRtl, r.appPublicSenat],
  },
  'teddy-riner': {
    timeline: [
      { date: '2026-11-25', title: 'Au Salon des maires', description: 'Il critique l’éventuel envoi de troupes françaises en Ukraine.', source: r.riner },
      { date: '2026-11-29', title: 'Première interview télévisée de candidat', description: 'Au journal de France 2, après des déplacements à Coutances et Béziers.', source: r.riner },
    ],
    interventions: [
      quote('riner-france2', '2026-11-29', 'France 2 : « m’occuper des Français »', '« Ma première des guerres, ce sera de m’occuper des Français. » Quelques jours plus tôt : « Je ne comprends pas qu’on envoie des troupes en Ukraine, alors que ce n’est pas notre guerre. »', 'Journal de France 2 du 29 novembre et Salon des maires du 25 novembre, rapportés par franceinfo.', r.riner),
    ],
    sources: [r.riner],
  },
})

const UPDATE_DATE = '2026-12-10'

function bySourceUrl(entries) {
  return [...new Map(entries.map((entry) => [entry.url, entry])).values()]
}

function insertBeforeMethodNote(paragraphs, additions) {
  const methodIndex = paragraphs.findIndex((paragraph) => paragraph.startsWith('Sources et méthode'))
  return methodIndex === -1
    ? [...paragraphs, ...additions]
    : [...paragraphs.slice(0, methodIndex), ...additions, ...paragraphs.slice(methodIndex)]
}

export function applyCandidateUpdates20261210(candidate) {
  const update = candidateUpdates20261210[candidate.id]
  if (!update) {
    return candidate
  }

  const { biography = [], parentBackground, familySituation, timeline = [], interventions = [], sources = [], ...fields } = update
  const newDates = new Set(timeline.map((event) => event.date))
  const familyParagraph = familySituation ? [`Famille : ${familySituation.text}`] : []

  return {
    ...candidate,
    ...fields,
    biography: insertBeforeMethodNote(candidate.biography, [...familyParagraph, ...biography]),
    ...(candidate.parentBackground?.length || !parentBackground ? {} : { parentBackground }),
    timeline: [...candidate.timeline.filter((event) => !newDates.has(event.date)), ...timeline].sort((first, second) => first.date.localeCompare(second.date)),
    interventions: [...interventions, ...(candidate.interventions ?? [])],
    sources: bySourceUrl([...candidate.sources, ...sources, ...(familySituation ? [familySituation.source] : [])]),
    dataLastUpdated: UPDATE_DATE,
  }
}
