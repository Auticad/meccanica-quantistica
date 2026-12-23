import { lazy } from 'react'
import { HYDROGEN, LEVELS, SLITS, TUNNEL } from '../theory'
import LabsPage, { type LabEntry } from './LabsPage'
import LevelsLab from './LevelsLab'
import TunnelLab from './TunnelLab'

// Three.js pesa: si scarica solo quando si apre una scena 3D
const LABS: LabEntry[] = [
  { id: 'livelli', label: 'Livelli di energia', lab: LevelsLab, theory: LEVELS },
  { id: 'tunnel', label: 'Effetto tunnel', lab: TunnelLab, theory: TUNNEL },
  { id: 'fenditure', label: 'Doppia fenditura', lab: lazy(() => import('./SlitsLab')), theory: SLITS },
  { id: 'idrogeno', label: 'Atomo di idrogeno', lab: lazy(() => import('./HydrogenLab')), theory: HYDROGEN },
]

export default function SchrodingerPage() {
  return <LabsPage title="Equazione di Schrödinger" base="/schrodinger" labs={LABS} />
}
