import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { api, DEMO } from '../api'
import Text, { AnyLink } from '../components/Text'
import { KINDS } from '../kinds'
import type { SearchResult } from '../types'

const EXAMPLES = ['effetto tunnel', 'buco nero', 'spin', 'regola di Born', 'paradosso dei gemelli']

/** Primo paragrafo senza tagli dentro le formule. */
const first = (body: string) => body.split(/\n/).find((l) => l.trim()) ?? ''

/** Ricerca in tutta l'app: teoria, formule, esperimenti, schede. Usa le parole, quindi è gratuita e non conta tra le domande. */
export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const [found, setFound] = useState<SearchResult[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    if (!query.trim()) { setFound(null); return }
    let alive = true
    // si aspetta una pausa nella scrittura
    const wait = setTimeout(() => {
      api<SearchResult[]>(`/api/search?q=${encodeURIComponent(query)}`).then((r) => { if (alive) { setFound(r); setError(null) } }).catch((e: Error) => alive && setError(e.message))
    }, 250)
    return () => { alive = false; clearTimeout(wait) }
  }, [query])
  const look = (q: string) => setParams(q ? { q } : {}, { replace: true })
  return (
    <>
      <h1 className="page-title mb-2">Cerca</h1>
      <div className="search">
        <input type="search" className="form-control" autoFocus maxLength={200} placeholder="Una parola, un nome o un fenomeno" aria-label="Cerca in tutta l’app" value={query} onChange={(e) => look(e.target.value)} />
        <span className="text-secondary" role="status">{found && (found.length === 1 ? '1 risultato' : `${found.length === 20 ? 'Primi 20' : found.length} risultati`)}</span>
      </div>
      <p className="examples mb-3">{EXAMPLES.map((e) => <button key={e} type="button" className="link-like" onClick={() => look(e)}>{e}</button>)}</p>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {found?.length === 0 && <div className="card"><p className="pending">Nessun risultato. Prova con una parola più semplice{!DEMO && ', oppure fai la domanda in chat'}.</p></div>}
      {found && found.length > 0 && (
        <ul className="card found">
          {found.map((r) => (
            <li key={r.link + r.heading}>
              <div><strong><AnyLink to={r.link}>{r.heading}</AnyLink></strong> <span className="badge bg-secondary-lt">{KINDS[r.kind] ?? r.kind}</span></div>
              <Text>{first(r.body)}</Text>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
