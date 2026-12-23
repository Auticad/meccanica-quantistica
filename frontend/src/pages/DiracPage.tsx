import { lazy } from 'react'
import { ENERGY, FINE, KLEIN, ZITTER } from '../theory'
import FineLab from './FineLab'
import KleinLab from './KleinLab'
import LabsPage, { type LabEntry } from './LabsPage'
import ZitterLab from './ZitterLab'

const LABS: LabEntry[] = [
  { id: 'energie', label: 'Energie e antiparticelle', lab: lazy(() => import('./EnergyLab')), theory: ENERGY },
  { id: 'zitterbewegung', label: 'Zitterbewegung', lab: ZitterLab, theory: ZITTER },
  { id: 'klein', label: 'Paradosso di Klein', lab: KleinLab, theory: KLEIN },
  { id: 'struttura-fine', label: 'Struttura fine', lab: FineLab, theory: FINE },
]

export default function DiracPage() {
  return <LabsPage title="Equazione di Dirac" base="/dirac" labs={LABS} />
}
