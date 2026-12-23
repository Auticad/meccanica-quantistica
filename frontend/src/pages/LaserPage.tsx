import { IconChevronRight } from '@tabler/icons-react'
import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Chapter from '../components/Chapter'
import { LASER } from '../content/chapters'

export default function LaserPage() {
  return (
    <>
      <h1 className="page-title">Laser</h1>
      <p className="text-secondary mb-3 intro">Dodici capitoli, dal ragionamento di Einstein ai lampi da attosecondi. Si possono leggere in ordine o uno alla volta; otto hanno una prova interattiva.</p>
      <div className="card"><ol className="rows chapters">
        {LASER.map((c, i) => <li key={c.id}><Link to={`/laser/${c.id}`}><span className="chapter-n">{i + 1}</span><span><strong>{c.title}</strong><span className="row-thesis">{c.summary}</span></span><span className="text-secondary chapter-time">{c.sections.some((s) => s.parts.some((p) => p.blocks.some((b) => typeof b === 'object' && 'lab' in b))) ? 'interattivo' : ''}</span><IconChevronRight size={18} aria-hidden="true" /></Link></li>)}
      </ol></div>
    </>
  )
}

export function LaserChapterPage() {
  const { chapter } = useParams()
  const i = LASER.findIndex((c) => c.id === chapter), next = LASER[i + 1]
  useEffect(() => { window.scrollTo(0, 0) }, [chapter])
  if (i < 0) return <Navigate to="/laser" replace />
  return (
    <>
      <p className="mb-2 no-print"><Link to="/laser">← Laser, tutti i capitoli</Link></p>
      <Chapter key={chapter} chapter={LASER[i]} next={next && { to: `/laser/${next.id}`, title: next.title }} />
    </>
  )
}
