import { lazy } from 'react'
import { BELL, ENTANGLEMENT } from '../theory'
import BellLab from './BellLab'
import LabsPage, { type LabEntry } from './LabsPage'

const LABS: LabEntry[] = [
  { id: 'correlazioni', label: 'Correlazioni in 3D', lab: lazy(() => import('./CorrelationLab')), theory: ENTANGLEMENT },
  { id: 'bell', label: 'Test di Bell (CHSH)', lab: BellLab, theory: BELL },
]

export default function EntanglementPage() {
  return <LabsPage title="Entanglement" base="/entanglement" labs={LABS} />
}
