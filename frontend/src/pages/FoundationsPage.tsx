import BlackbodyLab from './BlackbodyLab'
import ChemistryLab from './ChemistryLab'
import FourierLab from './FourierLab'
import { Link, Navigate, useParams } from 'react-router-dom'
import Chapter from '../components/Chapter'
import { FOUNDATION_CHAPTERS } from '../content/chapters'
import LabsPage, { type LabEntry } from './LabsPage'

const LABS: LabEntry[] = [
  { id: 'matematica', label: 'Matematica', lab: FourierLab },
  { id: 'fisica', label: 'Fisica', lab: BlackbodyLab },
  { id: 'chimica', label: 'Chimica', lab: ChemistryLab },
]

/** Un argomento dei fondamenti trattato per esteso. */
export function FoundationChapterPage() {
  const { lab, chapter = '' } = useParams()
  const found = FOUNDATION_CHAPTERS[chapter]
  if (!found || found.page !== lab) return <Navigate to={`/fondamenti/${lab}`} replace />
  return <><p className="mb-2 no-print"><Link to={`/fondamenti/${lab}`}>← {LABS.find((l) => l.id === lab)?.label}</Link></p><Chapter key={chapter} chapter={found.chapter} /></>
}

export default function FoundationsPage() {
  return <LabsPage title="Fondamenti" base="/fondamenti" labs={LABS} />
}
