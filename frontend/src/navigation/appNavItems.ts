import type { DesktopAppTabItem } from '../components/DesktopAppTabs'

export const appNavItems: DesktopAppTabItem[] = [
  { label: 'Accueil', to: '/', icon: 'home', end: true },
  { label: 'Sondage', to: '/polls', icon: 'poll' },
  { label: 'Actu', to: '/actu', icon: 'news' },
  { label: 'Effets de bord', to: '/effets-de-bord', icon: 'effects', desktopOnly: true },
  { label: 'Quiz', to: '/quiz', icon: 'quiz' },
  { label: 'Défi', to: '/defi', icon: 'challenge' },
  { label: 'Moi président', to: '/moi-president', icon: 'president' },
  { label: 'Profil', to: '/profile', icon: 'person' },
]
