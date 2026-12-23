import { Suspense, useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PHOTOS, type Photo as PhotoInfo, type PhotoKey } from '../content/chapters/photos'
import type { Block, ChapterData } from '../content/chapters/types'
import { FIGURES, LABS } from './chapterParts'
import Spinner from './Spinner'
import Text from './Text'

/** Foto da Wikimedia Commons, con autore e licenza. Senza rete resta la didascalia. */
function Photo({ id, caption }: { id: PhotoKey; caption: string }) {
  const [missing, setMissing] = useState(false)
  const p: PhotoInfo = PHOTOS[id]
  return (
    <figure className="ch-photo">
      {missing ? <p className="pending">La foto si carica da Wikimedia Commons: serve la connessione.</p> : <img src={`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(p.file)}?width=960`} alt={p.alt} width={p.size[0]} height={p.size[1]} loading="lazy" onError={() => setMissing(true)} />}
      <figcaption><Text>{caption}</Text><small>Foto: {p.author}, <a href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file)}`} target="_blank" rel="noreferrer">Wikimedia Commons</a>, {p.licenseUrl ? <a href={p.licenseUrl} target="_blank" rel="noreferrer">{p.license}</a> : p.license}</small></figcaption>
    </figure>
  )
}

function BlockView({ block: b }: { block: Block }) {
  if (typeof b === 'string') return <Text>{b}</Text>
  if ('photo' in b) return <Photo id={b.photo} caption={b.caption} />
  if ('lab' in b) { const View = LABS[b.lab]; return <section className="ch-lab" id="laboratorio"><h3>{b.title}</h3><Suspense fallback={<Spinner />}><View /></Suspense></section> }
  if ('figure' in b) { const View = FIGURES[b.figure]; return <figure className="ch-figure"><View /><figcaption><Text>{b.caption}</Text></figcaption></figure> }
  if ('table' in b) return (
    <div className="ch-table table-responsive">
      <table className="table"><thead><tr>{b.table.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{b.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}><Text>{c}</Text></td>)}</tr>)}</tbody></table>
      {b.caption && <div className="ch-caption"><Text>{b.caption}</Text></div>}
    </div>
  )
  if ('note' in b) return <aside className="ch-note"><h4>{b.title}</h4><Text>{b.note}</Text></aside>
  if ('cards' in b) return <dl className="ch-uses">{b.cards.map((c) => <div key={c.name}><dt>{c.name}</dt><dd><Text>{c.text}</Text></dd></div>)}</dl>
  return <div className="ch-exercises">{b.exercises.map((e, i) => (
    <div key={i} className="exercise"><h4>{i + 1}. {e.level}</h4><Text>{e.ask}</Text><details><summary className="link-like">Soluzione</summary><Text>{e.answer}</Text></details></div>
  ))}</div>
}

/** Capitolo lungo: indice con sottoindice, un paragrafo alla volta oppure tutto insieme. In stampa esce intero. */
export default function Chapter({ chapter, next }: { chapter: ChapterData; next?: { to: string; title: string } }) {
  const [params, setParams] = useSearchParams()
  const now = Math.min(chapter.sections.length, Math.max(1, Number(params.get('par')) || 1)) - 1
  const [all, setAll] = useState(false)
  const [target, setTarget] = useState<string | null>(null)
  const top = useRef<HTMLDivElement>(null)
  const index = useRef<HTMLDetailsElement>(null)
  const go = (i: number, part?: number) => {
    setParams(i ? { par: String(i + 1) } : {}, { replace: true, preventScrollReset: true })
    setTarget(part === undefined ? `cap-${i}` : `cap-${i}-${part}`)
    if (matchMedia('(max-width: 900px)').matches && index.current) index.current.open = false
  }
  useEffect(() => { if (matchMedia('(min-width: 901px)').matches && index.current) index.current.open = true }, [])
  useEffect(() => {
    if (!target) return
    if (target === `cap-${now}` && !all) top.current?.scrollIntoView({ block: 'start' })
    else document.getElementById(target)?.scrollIntoView({ block: 'start' })
    setTarget(null)
  }, [target, now, all])
  const { sections } = chapter
  return (
    <div ref={top} className="chapter">
      <details ref={index} className="card ch-index no-print">
        <summary>Indice<span>{now + 1} di {sections.length}</span></summary>
        <ol>{sections.map((s, i) => (
          <li key={s.title} className={i === now ? 'on' : ''}>
            <button type="button" aria-current={i === now ? 'true' : undefined} onClick={() => go(i)}>{i + 1}. {s.title}</button>
            {(i === now || all) && s.parts.length > 1 && <ol>{s.parts.map((p, j) => <li key={p.title}><button type="button" onClick={() => go(i, j)}>{p.title}</button></li>)}</ol>}
          </li>
        ))}</ol>
        <label className="form-check"><input type="checkbox" className="form-check-input" checked={all} onChange={(e) => setAll(e.target.checked)} /><span className="form-check-label">Mostra tutto di seguito</span></label>
      </details>
      <article className="card">
        <div className="card-body reading">
          {(now === 0 || all) && <><h2 className="ch-title">{chapter.title}</h2><p className="ch-lead">{chapter.summary}</p>{chapter.minutes > 0 && <p className="text-secondary">Circa {chapter.minutes} minuti di lettura, esercizi esclusi.</p>}</>}
          {sections.map((s, i) => (
            <section key={s.title} id={`cap-${i}`} className={all || i === now ? '' : 'print-only'}>
              <h2>{i + 1}. {s.title}</h2>
              {s.parts.map((p, j) => <div key={p.title} id={`cap-${i}-${j}`} className="ch-part">{s.parts.length > 1 && <h3>{p.title}</h3>}{p.blocks.map((b, k) => <BlockView key={k} block={b} />)}</div>)}
            </section>
          ))}
          {!all && <nav className="ch-steps no-print" aria-label="Paragrafi">
            {now > 0 ? <button type="button" className="btn" onClick={() => go(now - 1)}>← {sections[now - 1].title}</button> : <span />}
            {now < sections.length - 1 && <button type="button" className="btn btn-primary" onClick={() => go(now + 1)}>{sections[now + 1].title} →</button>}
            {now === sections.length - 1 && next && <Link className="btn btn-primary" to={next.to}>Capitolo successivo: {next.title} →</Link>}
          </nav>}
        </div>
      </article>
    </div>
  )
}
