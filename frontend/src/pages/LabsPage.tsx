import { Suspense, type ComponentType } from 'react'
import { Navigate, NavLink, useParams } from 'react-router-dom'
import Spinner from '../components/Spinner'
import { useActiveInView } from '../components/useActiveInView'
import TheoryCard from '../components/TheoryCard'
import type { Theory } from '../theory'

export interface LabEntry { id: string; label: string; lab: ComponentType; theory?: Theory }

/** Pagina a schede: un laboratorio per scheda, con la teoria sotto quando c'è. */
export default function LabsPage({ title, base, labs }: { title: string; base: string; labs: LabEntry[] }) {
  const { lab } = useParams()
  const nav = useActiveInView(lab)
  const current = labs.find((l) => l.id === lab)
  if (!current) return <Navigate to={`${base}/${labs[0].id}`} replace />
  return (
    <>
      <h1 className="page-title mb-2">{title}</h1>
      <nav ref={nav} className="sub-nav no-print" aria-label="Schede">
        {labs.map((l) => <NavLink key={l.id} to={`${base}/${l.id}`} className={({ isActive }) => (isActive ? 'active' : '')}>{l.label}</NavLink>)}
      </nav>
      <Suspense fallback={<Spinner />}><current.lab key={current.id} /></Suspense>
      {current.theory && <TheoryCard key={current.id} theory={current.theory} />}
    </>
  )
}
