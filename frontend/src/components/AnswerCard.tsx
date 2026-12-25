import { IconFlask, IconUser } from '@tabler/icons-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { KINDS } from '../kinds'
import type { Ref } from '../types'
import CreateCard from './CreateCard'
import Text, { AnyLink } from './Text'

interface Props { id: string; title: string | null; body: string; note?: string | null; refs: Ref[]; actions?: ReactNode; person?: { slug: string; name: string } | null; missing?: string | null }

/** Risposta della chat: testo, avvisi, laboratori collegati e fonti citate con il brano usato. */
export default function AnswerCard({ id, title, body, note, refs, actions, person, missing }: Props) {
  const anchor = `fonte-${id}`
  const labs = [...new Set(refs.flatMap((r) => r.lab ?? []))]
  return (
    <article className="card answer-card">
      <div className="card-body reading">
        {title && <h2>{title}</h2>}
        <Text anchor={anchor}>{body}</Text>
        {note && <p className="note">{note}</p>}
        {person && <p className="no-print mt-3 mb-0"><Link to={`/scienziati/${person.slug}`} className="btn btn-primary btn-sm"><IconUser size={16} className="me-1" />Apri la scheda di {person.name}</Link></p>}
        {missing && <CreateCard name={missing} />}
        {labs.length > 0 && <p className="answer-labs no-print">{labs.map((l) => <Link key={l} to={l}><IconFlask size={16} aria-hidden="true" /> {labName(l)}</Link>)}</p>}
      </div>
      {refs.length > 0 && (
        <div className="answer-refs">
          <h3>Fonti citate</h3>
          <ol>
            {refs.map((r) => (
              <li key={r.n} id={`${anchor}-${r.n}`}>
                <span className="ref-n">{r.n}</span>
                <div>
                  <AnyLink to={r.link}>{r.heading}</AnyLink> <span className="badge bg-secondary-lt">{KINDS[r.kind] ?? r.kind}</span>
                  <details>
                    <summary>Brano usato</summary>
                    <Text>{r.kind === 'SITO' ? r.text.replace(/[$[\]*_#]/g, ' ') : r.text}</Text>
                  </details>
                  {r.sources.length > 0 && <div className="small text-secondary">{r.sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.title}{s.author && `, ${s.author}`}</a></span>)}</div>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
      {actions && <div className="card-footer d-flex flex-wrap gap-2 no-print">{actions}</div>}
    </article>
  )
}

const NAMES: Record<string, string> = { livelli: 'Livelli di energia', tunnel: 'Effetto tunnel', fenditure: 'Doppia fenditura', idrogeno: 'Atomo di idrogeno', energie: 'Energie di Dirac', klein: 'Paradosso di Klein', 'struttura-fine': 'Struttura fine', correlazioni: 'Entanglement in 3D', bell: 'Test di Bell', circuiti: 'Circuiti quantistici', shor: 'Algoritmo di Shor', spaziotempo: 'Spazio-tempo', orologi: 'Orologi', rete: 'La rete della gravità', orbite: 'Buco nero in 3D', verifiche: 'Verifiche classiche' }
const labName = (path: string) => {
  const last = path.split('/').at(-1)!
  return NAMES[last] ?? last[0].toUpperCase() + last.slice(1)
}
