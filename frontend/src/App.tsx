import { Navigate, Route, Routes } from 'react-router-dom'
import { DEMO } from './api'
import { useAuth } from './auth'
import Layout from './components/Layout'
import Spinner from './components/Spinner'
import ChatPage from './pages/ChatPage'
import ComputerPage from './pages/ComputerPage'
import DiracPage from './pages/DiracPage'
import EntanglementPage from './pages/EntanglementPage'
import FoundationsPage, { FoundationChapterPage } from './pages/FoundationsPage'
import HomePage from './pages/HomePage'
import InsightsPage from './pages/InsightsPage'
import LoginPage from './pages/LoginPage'
import NotationPage from './pages/NotationPage'
import RelativityPage from './pages/RelativityPage'
import ScientistPage from './pages/ScientistPage'
import SchrodingerPage from './pages/SchrodingerPage'
import ScientistsPage from './pages/ScientistsPage'
import SearchPage from './pages/SearchPage'
import SeriesPage, { SeriesChapterPage } from './pages/SeriesPage'
import StatusPage from './pages/StatusPage'
import WavesPage from './pages/WavesPage'

export default function App() {
  const { me, loading } = useAuth()
  if (loading) return <div className="page page-center text-center"><div className="mx-auto"><Spinner /></div></div>
  if (!me) return <LoginPage />
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/onde" element={<WavesPage />} />
        <Route path="/schrodinger/:lab?" element={<SchrodingerPage />} />
        <Route path="/dirac/:lab?" element={<DiracPage />} />
        <Route path="/notazione" element={<NotationPage />} />
        <Route path="/entanglement/:lab?" element={<EntanglementPage />} />
        <Route path="/computer/:lab?" element={<ComputerPage />} />
        <Route path="/relativita/:lab?" element={<RelativityPage />} />
        <Route path="/fondamenti/:lab?" element={<FoundationsPage />} />
        <Route path="/fondamenti/:lab/:chapter" element={<FoundationChapterPage />} />
        <Route path="/buchi-neri" element={<SeriesPage of="buchi-neri" />} />
        <Route path="/buchi-neri/:chapter" element={<SeriesChapterPage of="buchi-neri" />} />
        <Route path="/atomi" element={<SeriesPage of="atomi" />} />
        <Route path="/atomi/:chapter" element={<SeriesChapterPage of="atomi" />} />
        <Route path="/cern" element={<SeriesPage of="cern" />} />
        <Route path="/cern/:chapter" element={<SeriesChapterPage of="cern" />} />
        <Route path="/laser" element={<SeriesPage of="laser" />} />
        <Route path="/laser/:chapter" element={<SeriesChapterPage of="laser" />} />
        <Route path="/approfondimenti/:lab?" element={<InsightsPage />} />
        <Route path="/scienziati" element={<ScientistsPage />} />
        <Route path="/scienziati/:slug" element={<ScientistPage />} />
        <Route path="/cerca" element={<SearchPage />} />
        <Route path="/chat/:id?" element={DEMO ? <Navigate to="/" replace /> : <ChatPage />} />
        <Route path="/stato" element={DEMO ? <Navigate to="/" replace /> : <StatusPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
