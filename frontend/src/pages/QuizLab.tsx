import { IconCheck, IconPrinter, IconX } from '@tabler/icons-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, DEMO } from '../api'
import Spinner from '../components/Spinner'
import type { QuizArea, QuizQuestion } from '../types'

const AREAS: Record<QuizArea, string> = { ONDE: 'Onde e Schrödinger', DIRAC: 'Dirac e notazione', INFORMAZIONE: 'Entanglement e computer', RELATIVITA: 'Relatività', ATOMI: 'Atomi e materia', STORIA: 'Scienziati ed esperimenti', LASER: 'Laser', BUCHI_NERI: 'Buchi neri', CERN: 'CERN' }
const AREA_IDS = Object.keys(AREAS) as QuizArea[]

interface Drawn { q: QuizQuestion; options: string[] }
interface Given { q: QuizQuestion; option: string; correct: boolean }

function shuffle<T>(list: T[]): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Le etichette dicono che cosa fare dopo, non danno un voto alla persona. */
function level(done: number, right: number): string {
  if (done < 5) return 'Ancora poche risposte per dirlo'
  const r = right / done
  return r >= 0.85 ? 'Solido' : r >= 0.6 ? 'Buono, con qualche incertezza' : 'Da allenare'
}

const More = ({ q }: { q: QuizQuestion }) => (
  <p className="small mb-0 no-print"><Link to={q.link}>Approfondisci</Link>{q.lab && <>, <Link to={q.lab}>prova nel laboratorio</Link></>}. {q.sources.length > 1 ? 'Fonti' : 'Fonte'}: {q.sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></span>)}.</p>
)

export default function QuizLab() {
  const [all, setAll] = useState<QuizQuestion[] | null>(null)
  const [area, setArea] = useState<QuizArea | ''>('')
  const [count, setCount] = useState(10)
  const [round, setRound] = useState<Drawn[] | null>(null)
  const [given, setGiven] = useState<Given[]>([])
  const [next, setNext] = useState(0)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => { api<QuizQuestion[]>('/api/quiz').then(setAll).catch((e: Error) => setError(e.message)) }, [])

  const alert = error && <div className="alert alert-danger" role="alert">{error}</div>
  if (!all) return alert || <Spinner />
  const wrong = all.filter((q) => q.last === false)

  /** Prima le domande mai viste, poi quelle sbagliate, infine le altre. */
  function start(mistakes = false) {
    const rank = (q: QuizQuestion) => (q.last === null ? 0 : q.last ? 2 : 1)
    const pool = mistakes ? wrong : shuffle(all!.filter((q) => !area || q.area === area)).sort((a, b) => rank(a) - rank(b)).slice(0, count)
    setRound(shuffle(pool).map((q) => ({ q, options: shuffle(q.options) })))
    setGiven([])
    setNext(0)
    setError(null)
  }
  function answer(q: QuizQuestion, option: string) {
    const correct = option === q.options[0]
    setGiven((g) => [...g, { q, option, correct }])
    setAll((l) => l!.map((x) => (x.id === q.id ? { ...x, last: correct } : x)))
    api(`/api/quiz/${q.id}`, { body: { correct } }).catch((e: Error) => setError(`Risposta non salvata. ${e.message}`))
  }
  async function reset() {
    if (!window.confirm('Azzerare tutti i progressi del quiz?')) return
    await api('/api/quiz', { method: 'DELETE' }).then(() => setAll((l) => l!.map((q) => ({ ...q, last: null })))).catch((e: Error) => setError(e.message))
  }

  if (!round) {
    return (
      <>
        {alert}
        <div className="card mb-3">
          <div className="card-body quiz-start">
            <label><span className="form-label">Argomento</span>
              <select className="form-select" value={area} onChange={(e) => setArea(e.target.value as QuizArea | '')}>
                <option value="">Tutti gli argomenti</option>
                {AREA_IDS.map((a) => <option key={a} value={a}>{AREAS[a]}</option>)}
              </select>
            </label>
            <label><span className="form-label">Domande</span>
              <select className="form-select" value={count} onChange={(e) => setCount(Number(e.target.value))}>
                {[5, 10, 20, all.length].map((n) => <option key={n} value={n}>{n === all.length ? 'Tutte' : n}</option>)}
              </select>
            </label>
            <button type="button" className="btn btn-primary" onClick={() => start()}>Inizia</button>
            {wrong.length > 0 && <button type="button" className="btn btn-outline-primary" onClick={() => start(true)}>Ripassa {wrong.length === 1 ? 'l’errore' : `i ${wrong.length} errori`}</button>}
          </div>
        </div>
        <div className="card">
          <ul className="progress-rows">
            {AREA_IDS.map((id) => {
              const list = all.filter((q) => q.area === id)
              const done = list.filter((q) => q.last !== null).length
              const right = list.filter((q) => q.last).length
              return (
                <li key={id}>
                  <strong>{AREAS[id]}</strong>
                  <div className="progress" role="img" aria-label={`${right} giuste, ${done - right} sbagliate su ${list.length}`}>
                    <div className="progress-bar bg-green" style={{ width: `${(right / list.length) * 100}%` }} />
                    <div className="progress-bar bg-red" style={{ width: `${((done - right) / list.length) * 100}%` }} />
                  </div>
                  <span className="text-secondary small">{done === 0 ? `${list.length} domande da vedere` : `Giuste ${right} su ${done}, ancora da vedere ${list.length - done}. ${level(done, right)}`}.</span>
                </li>
              )
            })}
          </ul>
        </div>
        <p className="text-secondary small mt-2">Conta l’ultima risposta data a ogni domanda.{DEMO ? ' In questa dimostrazione i progressi si perdono chiudendo la pagina.' : all.some((q) => q.last !== null) && <> <button type="button" className="link-like" onClick={() => void reset()}>Azzera i progressi</button></>}</p>
      </>
    )
  }

  const close = <button type="button" className="btn btn-sm no-print" onClick={() => setRound(null)}>Chiudi il quiz</button>
  if (next >= round.length) {
    const errors = given.filter((g) => !g.correct)
    const right = given.length - errors.length
    return (
      <div className="quiz">
        <div className="d-flex flex-wrap align-items-start justify-content-between gap-2 mb-3">
          <div><h2 className="page-title">{right === 1 ? '1 risposta giusta' : `${right} risposte giuste`} su {given.length}</h2><p className="text-secondary mb-0">{errors.length === 0 ? 'Nessun errore. Prova un altro argomento.' : 'Gli errori sono la parte utile: leggi la spiegazione e riprova tra qualche giorno.'}</p></div>
          <div className="d-flex gap-2 no-print"><button type="button" className="btn btn-sm" onClick={() => window.print()}><IconPrinter size={16} className="me-1" />Stampa</button>{close}</div>
        </div>
        {errors.map((g) => (
          <div key={g.q.id} className="card mb-3"><div className="card-body reading">
            <h3>{g.q.question}</h3>
            <p className="mb-1"><span className="text-secondary">Hai risposto:</span> {g.option}</p>
            <p><span className="text-secondary">Risposta giusta:</span> <strong>{g.q.options[0]}</strong></p>
            <p>{g.q.explanation}</p>
            <More q={g.q} />
          </div></div>
        ))}
      </div>
    )
  }

  const { q, options } = round[next]
  const done = given.find((g) => g.q.id === q.id)
  return (
    <div className="quiz">
      <div className="d-flex align-items-center justify-content-between mb-2"><span className="text-secondary">Domanda {next + 1} di {round.length}. {AREAS[q.area]}</span>{close}</div>
      {alert}
      <div className="card"><div className="card-body">
        <h2>{q.question}</h2>
        <div className="options">
          {options.map((o) => {
            const state = !done ? '' : o === q.options[0] ? ' right' : o === done.option ? ' wrong' : ' off'
            return (
              <button key={o} type="button" className={'option' + state} disabled={!!done} onClick={() => answer(q, o)}>
                <span>{o}</span>
                {state === ' right' && <IconCheck size={18} aria-label="Risposta giusta" />}
                {state === ' wrong' && <IconX size={18} aria-label="La tua risposta, sbagliata" />}
              </button>
            )
          })}
        </div>
        {done && <>
          <div className="mt-3" role="status"><p><strong>{done.correct ? 'Giusto.' : 'Non è questa.'}</strong> {q.explanation}</p><More q={q} /></div>
          <button type="button" className="btn btn-primary mt-3" autoFocus onClick={() => setNext(next + 1)}>{next + 1 === round.length ? 'Vedi il risultato' : 'Prossima domanda'}</button>
        </>}
      </div></div>
    </div>
  )
}
