import { IconArrowLeft, IconFlask, IconPrinter, IconTrash } from '@tabler/icons-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { api } from '../api'
import Fold from '../components/Fold'
import Spinner from '../components/Spinner'
import Text from '../components/Text'
import { useActiveInView } from '../components/useActiveInView'
import type { Card, ScientistDetail, Source } from '../types'

const RELATION = { RIPRENDE: 'Riprende', ISPIRA: 'Ispira', COLLABORA: 'Collabora con', DISCUTE: 'Discute con' }
const TABS = [['vita', 'Vita'], ['contributi', 'Contributi'], ['discussione', 'Discussione'], ['opere', 'Opere'], ['legami', 'Legami'], ['esercizi', 'Esercizi']] as const
type Tab = (typeof TABS)[number][0]

function Refs({ keys, cited }: { keys: string[]; cited: Source[] }) {
  return (
    <p className="sources">
      {keys.length > 1 ? 'Fonti: ' : 'Fonte: '}
      {keys.map((k, n) => {
        const i = cited.findIndex((s) => s.key === k)
        return <span key={k}>{n > 0 && ', '}<a href={cited[i].url} target="_blank" rel="noreferrer" title={cited[i].title}>{cited[i].author.split(',')[0]} [{i + 1}]</a></span>
      })}
    </p>
  )
}

const LabLink = ({ to }: { to: string | null }) => to && <p className="mb-1 no-print"><Link to={to}><IconFlask size={16} className="me-1" />Prova nel laboratorio</Link></p>

function Exercise({ x }: { x: Card['exercises'][number] }) {
  return (
    <section className="exercise mb-3">
      <h3>{x.title}</h3>
      <Text>{x.question}</Text>
      <details><summary className="link-like">Soluzione</summary><Text>{x.answer}</Text></details>
      <LabLink to={x.lab} />
    </section>
  )
}

export default function ScientistPage() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const from: string = state?.from ?? '' //  ricerca o area da cui si arriva
  const [d, setD] = useState<ScientistDetail | null>(null)
  const [error, setError] = useState<string | null>(null)
  // una scheda generata può non avere discussione, opere, legami o esercizi
  const c = d?.scientist.generated ? d.card : null
  const empty = c ? { discussione: !c.sections.some((s) => s.kind === 'DISCUSSIONE'), opere: !c.works.length, legami: !c.relations.length, esercizi: !c.exercises.length } as Partial<Record<Tab, boolean>> : {}
  const tabs = TABS.filter(([id]) => !empty[id])
  const tab: Tab = tabs.find(([id]) => id === params.get('vista'))?.[0] ?? 'vita'
  const nav = useActiveInView(d && tab)
  useEffect(() => {
    let alive = true
    setD(null)
    setError(null)
    api<ScientistDetail>(`/api/scientists/${slug}`).then((r) => alive && setD(r)).catch((e: Error) => alive && setError(e.message))
    return () => { alive = false }
  }, [slug])

  async function remove() {
    if (!window.confirm('Eliminare questa scheda generata?')) return
    try {
      await api(`/api/scientists/${slug}`, { method: 'DELETE' })
      navigate('/scienziati')
    } catch (e) {
      setError((e as Error).message)
    }
  }
  const back = <Link to={{ pathname: '/scienziati', search: from }} className="btn btn-sm mb-3 no-print"><IconArrowLeft size={16} className="me-1" />Tutti gli scienziati</Link>
  if (error) return <>{back}<div className="alert alert-danger" role="alert">{error}</div></>
  if (!d) return <Spinner />
  const { scientist: p, card, cited } = d
  const head = (
    <>
      {back}
      <div className="person-head">
        <div><h1 className="page-title">{p.name}</h1><p className="text-secondary mb-0">{p.thesis}</p></div>
        {card && <div className="d-flex gap-2 no-print">{p.generated && <button type="button" className="btn btn-sm" onClick={() => void remove()}><IconTrash size={16} className="me-1" />Elimina</button>}<button type="button" className="btn btn-sm no-print" onClick={() => window.print()}><IconPrinter size={16} className="me-1" />Stampa</button></div>}
      </div>
      {p.generated && <div className="alert alert-warning mt-3 mb-0">Scheda creata dall’AI da Wikipedia e non rivista. Ogni parte ha una frase di riscontro nella fonte, ma il riassunto può contenere errori: controlla le voci indicate.</div>}
    </>
  )
  if (!card) return <>{head}<div className="card card-body text-secondary mt-3">Questa scheda è in preparazione.</div></>

  const sections = (kind: Card['sections'][number]['kind']) => card.sections.filter((s) => s.kind === kind).map((s) => (
    <section key={s.title} className="entry">
      <h2>{s.title}</h2>
      <Text>{s.body}</Text>
      <LabLink to={s.lab} />
      <Refs keys={s.sources} cited={cited} />
    </section>
  ))
  const content: Record<Tab, ReactNode> = {
    vita: sections('VITA'),
    contributi: sections('CONTRIBUTO'),
    discussione: sections('DISCUSSIONE'),
    opere: (
      <>
        {card.works.map((w) => (
          <section key={w.title} className="entry">
            <h2>{w.title}</h2>
            <p className="text-secondary mb-1">{w.originalTitle && <><cite>{w.originalTitle}</cite>{/[?!]$/.test(w.originalTitle) ? ' ' : '. '}</>}{w.dating}</p>
            <Text>{w.summary}</Text>
            <Refs keys={w.sources} cited={cited} />
          </section>
        ))}
        {card.excerpts.map((e) => (
          <figure key={e.original} className="entry excerpt">
            <blockquote>{e.translation}</blockquote>
            <p className="text-secondary">{e.original}</p>
            <figcaption className="text-secondary">{e.locus}. Originale {e.lang}. {e.translator}.</figcaption>
            <Refs keys={[e.source]} cited={cited} />
          </figure>
        ))}
        {card.excerpts.length === 0 && <p className="text-secondary mb-0">{p.rightsProtected ? 'Nessun brano originale: le opere sono ancora protette, o la data di morte è incerta. Qui trovi solo sintesi scritte per il progetto.' : 'Le opere sono libere da diritti. Qui trovi per ora solo sintesi, senza brani originali.'}</p>}
      </>
    ),
    legami: card.relations.map((r) => (
      <section key={r.to + r.kind} className="entry">
        <h2><span className="text-secondary fw-normal">{RELATION[r.kind]}</span> <Link to={`/scienziati/${r.to}`}>{r.toName}</Link></h2>
        <p className="mb-1">{r.description}</p>
        <Refs keys={r.sources} cited={cited} />
      </section>
    )),
    esercizi: card.exercises.map((x) => <Exercise key={x.title} x={x} />),
  }
  return (
    <>
      {head}
      <nav ref={nav} className="sub-nav no-print mt-2" aria-label="Parti della scheda">
        {tabs.map(([id, label]) => <Link key={id} to={{ search: id === 'vita' ? '' : `?vista=${id}` }} replace state={state} className={tab === id ? 'active' : ''} aria-current={tab === id ? 'page' : undefined}>{label}</Link>)}
      </nav>
      <div className="person">
        <div className="card"><div className="card-body reading">
          {/* in stampa esce la scheda intera */}
          {tabs.map(([id, label]) => <div key={id} className={tab === id ? '' : 'print-only'}><div className="print-only print-label">{label}</div>{content[id]}</div>)}
        </div></div>
        <aside>
          <div className="card mb-3"><div className="card-body">
            <dl className="facts">
              <dt>Nascita</dt><dd>{card.born}</dd>
              <dt>Morte</dt><dd>{card.death}</dd>
              <dt>Luoghi</dt><dd>{card.places}</dd>
              {card.nobel && <><dt>Nobel</dt><dd>{card.nobel}</dd></>}
              <dt>Area</dt><dd>{p.field}</dd>
            </dl>
          </div></div>
          <div className="card"><Fold title="Fonti" note={cited.length}>
            <ol className="source-list">{cited.map((s) => <li key={s.key}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a><div className="text-secondary">{s.author}. {s.license}.</div></li>)}</ol>
          </Fold></div>
        </aside>
      </div>
    </>
  )
}
