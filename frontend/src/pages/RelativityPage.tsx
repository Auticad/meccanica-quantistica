import { lazy } from 'react'
import { CLOCKS, MINKOWSKI, ORBITS_THEORY, TESTS } from '../theoryRelativity'
import ClassicTestsLab from './ClassicTestsLab'
import ClocksLab from './ClocksLab'
import LabsPage, { type LabEntry } from './LabsPage'
import MinkowskiLab from './MinkowskiLab'

const LABS: LabEntry[] = [
  { id: 'spaziotempo', label: 'Spazio-tempo', lab: MinkowskiLab, theory: MINKOWSKI },
  { id: 'orologi', label: 'Orologi', lab: ClocksLab, theory: CLOCKS },
  { id: 'orbite', label: 'Buco nero in 3D', lab: lazy(() => import('./OrbitLab')), theory: ORBITS_THEORY },
  { id: 'verifiche', label: 'Verifiche classiche', lab: ClassicTestsLab, theory: TESTS },
]

export default function RelativityPage() {
  return <LabsPage title="Relatività" base="/relativita" labs={LABS} />
}
