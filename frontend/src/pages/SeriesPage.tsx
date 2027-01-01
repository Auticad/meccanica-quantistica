import { IconChevronRight } from '@tabler/icons-react'
import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Chapter from '../components/Chapter'
import { ATOMI, BLACK_HOLES, CERN, LASER } from '../content/chapters'

const SERIES = {
  laser: { name: 'Laser', chapters: LASER, intro: 'Tredici capitoli, dal ragionamento di Einstein agli atomi quasi fermi. Si possono leggere in ordine o uno alla volta; nove hanno una prova interattiva.' },
  'buchi-neri': { name: 'Buchi neri', chapters: BLACK_HOLES, intro: 'Nove capitoli, dalle stelle oscure del Settecento alle fusioni registrate nel 2025. Si possono leggere in ordine o uno alla volta; cinque hanno un laboratorio.' },
  atomi: { name: 'Atomi e legami', chapters: ATOMI, intro: 'Cinque capitoli, ciascuno con un laboratorio in 3D: com’è fatto un atomo, che cosa succede quando due atomi si incontrano, le molecole comuni, le reazioni e i legami deboli.' },
  cern: { name: 'CERN', chapters: CERN, intro: 'Otto capitoli: come nasce, com’è fatto, che cosa ha scoperto e a che cosa lavora oggi. Si possono leggere in ordine o uno alla volta; due hanno un laboratorio.' },
}
type Name = keyof typeof SERIES

/** Elenco dei capitoli di una sezione. */
export default function SeriesPage({ of }: { of: Name }) {
  const s = SERIES[of]
  return (
    <>
      <h1 className="page-title">{s.name}</h1>
      <p className="text-secondary mb-3 intro">{s.intro}</p>
      <div className="card"><ol className="rows chapters">
        {s.chapters.map((c, i) => <li key={c.id}><Link to={`/${of}/${c.id}`}><span className="chapter-n">{i + 1}</span><span><strong>{c.title}</strong><span className="row-thesis">{c.summary}</span></span><span className="text-secondary chapter-time">{c.sections.some((x) => x.parts.some((p) => p.blocks.some((b) => typeof b === 'object' && 'lab' in b))) ? 'interattivo' : ''}</span><IconChevronRight size={18} aria-hidden="true" /></Link></li>)}
      </ol></div>
    </>
  )
}

export function SeriesChapterPage({ of }: { of: Name }) {
  const { chapter } = useParams(), s = SERIES[of]
  const i = s.chapters.findIndex((c) => c.id === chapter), next = s.chapters[i + 1]
  useEffect(() => { window.scrollTo(0, 0) }, [chapter])
  if (i < 0) return <Navigate to={`/${of}`} replace />
  return (
    <>
      <p className="mb-2 no-print"><Link to={`/${of}`}>← {s.name}, tutti i capitoli</Link></p>
      <Chapter key={chapter} chapter={s.chapters[i]} next={next && { to: `/${of}/${next.id}`, title: next.title }} />
    </>
  )
}
