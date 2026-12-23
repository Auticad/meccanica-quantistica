import { lazy } from 'react'
import { CIRCUITS, SHOR } from '../theory'
import LabsPage, { type LabEntry } from './LabsPage'
import ShorLab from './ShorLab'

const LABS: LabEntry[] = [
  { id: 'circuiti', label: 'Circuiti', lab: lazy(() => import('./CircuitLab')), theory: CIRCUITS },
  { id: 'shor', label: 'Algoritmo di Shor', lab: ShorLab, theory: SHOR },
]

export default function ComputerPage() {
  return <LabsPage title="Computer quantistico" base="/computer" labs={LABS} />
}
