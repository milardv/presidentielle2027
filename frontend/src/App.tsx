import './App.css'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.tsx'
import Polls from './pages/Polls.tsx'
import PersonalProfile from './pages/PersonalProfile.tsx'
import Profile from './pages/Profile.tsx'
import CandidateTweets from './pages/CandidateTweets.tsx'
import CandidateVideos from './pages/CandidateVideos.tsx'
import Sources from './pages/Sources.tsx'
import SeoLandingPage from './pages/SeoLandingPage.tsx'
import Quiz from './pages/Quiz.tsx'
import { ActuArticle, ActuIndex } from './pages/Actu.tsx'
import { seoPages } from './seo/seoPagesData.js'

const CandidateAnalysis = lazy(() => import('./pages/CandidateAnalysis.tsx'))
const CandidateFuture = lazy(() => import('./pages/CandidateFuture.tsx'))
const SideEffects = lazy(() => import('./pages/SideEffects.tsx'))
const Sponsorships = lazy(() => import('./pages/Sponsorships.tsx'))
const KnowledgeGame = lazy(() => import('./pages/KnowledgeGame.tsx'))
const PresidentSimulator = lazy(() => import('./pages/PresidentSimulator.tsx'))

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/polls" element={<Polls />} />
          <Route path="/actu" element={<ActuIndex />} />
          <Route path="/actu/:slug" element={<ActuArticle />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/defi" element={<KnowledgeGame />} />
          <Route path="/moi-president" element={<PresidentSimulator />} />
          <Route path="/quiz/resultat/:candidateId" element={<Quiz />} />
          <Route path="/effets-de-bord" element={<SideEffects />} />
          <Route path="/parrainages" element={<Sponsorships />} />
          <Route path="/profile" element={<PersonalProfile />} />
          <Route path="/sources" element={<Sources />} />
          {seoPages.map((page) => (
            <Route key={page.slug} path={`/${page.slug}`} element={<SeoLandingPage pageSlug={page.slug} />} />
          ))}
          <Route path="/candidats/:candidateId" element={<Profile />} />
          <Route path="/candidats/:candidateId/france-2032" element={<CandidateFuture />} />
          <Route path="/candidats/:candidateId/videos" element={<CandidateVideos />} />
          <Route path="/candidats/:candidateId/tweets" element={<CandidateTweets />} />
          <Route path="/candidats/:candidateId/analysis" element={<CandidateAnalysis />} />
          <Route path="/analysis" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
