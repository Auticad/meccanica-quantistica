import { IconChevronRight } from '@tabler/icons-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { api, DEMO } from '../api'
import CreateCard from '../components/CreateCard'
import Fold from '../components/Fold'
import Spinner from '../components/Spinner'
import { matches } from '../text'
import type { Scientist } from '../types'

const EXAMPLES = ['entanglement', 'spin', 'buco nero', 'probabilità', 'tavola periodica']

/** Elenco chiuso per area. La ricerca trova per nome, concetto o contributo; resta nell'indirizzo, così tornando indietro si ritrova. */
export default function ScientistsPage() {
  const [people, setPeople] = useState<Scientist[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [params, setParams] = useSearchParams()
  const { search } = useLocation()
  const text = params.get('cerca') ?? ''
  const area = params.get('area')
  useEffect(() => { api<Scientist[]>('/api/scientists').then(setPeople).catch((e: Error) => setError(e.message)) }, [])
  const fields = useMemo(() => [...new Set((people ?? []).map((p) => p.field))], [people])
  if (error) return <div className="alert alert-danger" role="alert">{error}</div>
  if (!people) return <Spinner />

  const searching = text.trim() !== ''
  const found = searching ? people.filter((p) => matches(text, [p.name, p.thesis, p.event, ...p.concepts].join(' '))) : []
  const look = (v: string) => setParams(v ? { cerca: v } : {}, { replace: true })
  const list = (some: Scientist[]) => (
    <ul className="rows people">
      {some.map((p) => {
        const hits = searching ? p.concepts.filter((c) => matches(text, c)) : []
        return (
          <li key={p.slug}>
            <Link to={`/scienziati/${p.slug}`} state={{ from: search }}>
              <strong>{p.name}{p.generated && <span className="badge bg-orange-lt ms-2">Generata</span>}</strong>
              <span className="row-thesis">{p.thesis}{hits.length > 0 && <span className="hits">{hits.join(', ')}</span>}</span>
              <IconChevronRight size={18} aria-hidden="true" />
            </Link>
          </li>
        )
      })}
    </ul>
  )
  return (
    <>
      <h1 className="page-title mb-2">Scienziati</h1>
      <div className="search no-print">
        <input type="search" className="form-control" placeholder="Cerca per nome o concetto" aria-label="Cerca uno scienziato per nome o concetto" value={text} onChange={(e) => look(e.target.value)} />
        <span className="text-secondary" role="status">{searching ? (found.length === 1 ? '1 scienziato' : `${found.length} scienziati`) : `${people.length} scienziati`}</span>
      </div>
      <p className="examples mb-3 no-print">
        {EXAMPLES.map((e) => <button key={e} type="button" className="link-like" onClick={() => look(e)}>{e}</button>)}
        <Link to="/approfondimenti/tempo" className="ms-auto">Vedi la linea del tempo</Link>
      </p>
      <div className="card">
        {searching && found.length === 0 && <div className="pending"><p>Nessuno scienziato corrisponde. Prova con una parola sola, per esempio «onda».</p>{!DEMO && /^[\p{L}.'’-]+( [\p{L}.'’-]+)+$/u.test(text.trim()) && <CreateCard key={text.trim()} name={text.trim()} />}</div>}
        {searching ? list(found) : fields.map((f) => {
          const some = people.filter((p) => p.field === f)
          return <Fold key={f} title={f} note={some.length} open={area === f} onToggle={() => setParams(area === f ? {} : { area: f }, { replace: true })}>{list(some)}</Fold>
        })}
      </div>
    </>
  )
}
