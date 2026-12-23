import BlackbodyLab from './BlackbodyLab'
import ChemistryLab from './ChemistryLab'
import FourierLab from './FourierLab'
import LabsPage, { type LabEntry } from './LabsPage'

const LABS: LabEntry[] = [
  { id: 'matematica', label: 'Matematica', lab: FourierLab },
  { id: 'fisica', label: 'Fisica', lab: BlackbodyLab },
  { id: 'chimica', label: 'Chimica', lab: ChemistryLab },
]

export default function FoundationsPage() {
  return <LabsPage title="Fondamenti" base="/fondamenti" labs={LABS} />
}
