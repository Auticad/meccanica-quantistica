import { IconMicrophone, IconPlayerStop, IconPrinter, IconSend } from '@tabler/icons-react'
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { api, sse } from '../api'
import { useDictation } from '../useDictation'
import type { ChatMessage, Consumption, Reply } from '../types'
import AnswerCard from './AnswerCard'

interface Props {
  conversation: string | null
  messages: ChatMessage[]
  empty?: ReactNode
  onReply: (conversation: string) => void
}

/** Durante la scrittura il titolo arriva come prima riga del testo: qui lo si separa. */
function split(live: string): { title: string | null; body: string } {
  if (!live.startsWith('TITOLO:')) return { title: null, body: 'TITOLO:'.startsWith(live) ? '' : live }
  const nl = live.indexOf('\n')
  return nl < 0 ? { title: live.slice(7).trim(), body: '' } : { title: live.slice(7, nl).trim(), body: live.slice(nl + 1) }
}

/** La scelta vale anche passando da una conversazione all'altra. */
let lastFull = false

/** Il contatore in fondo: domande di oggi e spesa della settimana. */
export function Usage({ u }: { u: Consumption | null }) {
  if (!u) return null
  const eur = (n: number) => n.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return <span className="usage">Domande oggi: {u.todayRequests} su {u.dayMaxRequests}. Spesa della settimana: {eur(u.weekEur)} € su {eur(u.weekMaxEur)} €</span>
}

export default function Thread({ conversation, messages, empty, onReply }: Props) {
  const [list, setList] = useState(messages)
  const [text, setText] = useState('')
  const [full, setFull] = useState(lastFull)
  const [busy, setBusy] = useState<string | null>(null)
  const [live, setLive] = useState('')
  const [refused, setRefused] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [usage, setUsage] = useState<Consumption | null>(null)
  const [printing, setPrinting] = useState<number | null>(null)
  const end = useRef<HTMLDivElement>(null)
  const voice = useDictation((t) => setText((x) => (x ? x + ' ' : '') + t))

  useEffect(() => setList(messages), [messages])
  useEffect(() => { api<Consumption>('/api/usage').then(setUsage).catch(() => undefined) }, [])
  useEffect(() => { if (busy) end.current?.scrollIntoView({ block: 'end' }) }, [busy, live])
  // si stampa una sola risposta: le altre si nascondono finche' la finestra di stampa e' aperta
  useEffect(() => {
    if (printing === null) return
    window.print()
    setPrinting(null)
  }, [printing])

  async function send(question: string) {
    if (busy || !question.trim()) return
    voice.stop()
    setError(null)
    setRefused(null)
    setLive('')
    setBusy('Invio la domanda')
    const mine: ChatMessage = { id: -Date.now(), role: 'UTENTE', title: null, body: question.trim(), sources: [], note: null }
    setList((l) => [...l, mine])
    setText('')
    let finished = false
    const undo = () => {
      setList((l) => l.filter((m) => m.id !== mine.id))
      setText(question)
    }
    try {
      for await (const e of sse('/api/chat', { body: { conversation, text: question, full } })) {
        const data = JSON.parse(e.data)
        if (e.event === 'stato') { setBusy(data as string); if (data === 'Scrivo la risposta') setLive('') }
        else if (e.event === 'testo') setLive((x) => x + (data as { t: string }).t)
        else if (e.event === 'errore') { finished = true; undo(); setError((data as { message: string }).message) }
        else if (e.event === 'fine') {
          finished = true
          const r = data as Reply
          setUsage(r.consumption)
          if (r.refused) { undo(); setRefused(r.body) }
          else {
            setList((l) => [...l, { id: r.id, role: 'APP', title: r.title, body: r.body, sources: r.sources, note: r.note, person: r.person, personName: r.personName, missing: r.missing }])
            if (!conversation && r.conversation) onReply(r.conversation)
          }
        }
      }
      if (!finished) { undo(); setError('La risposta si è interrotta. Riprova.') }
    } catch (e) {
      undo()
      setError((e as Error).message)
    } finally {
      setBusy(null)
      setLive('')
    }
  }

  function key(e: KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      void send(text)
    }
  }
  const now = split(live)

  return (
    <div className="thread">
      {list.length === 0 && !busy && empty}
      <div className="messages" aria-live="polite">
        {list.map((m, i) => m.role === 'UTENTE' ? (
          <div key={m.id} className={'mine' + (printing !== null && list[i + 1]?.id !== printing ? ' no-print' : '')}>{m.body}</div>
        ) : (
          <div key={m.id} className={printing !== null && m.id !== printing ? 'no-print' : ''}>
            <AnswerCard
              id={String(m.id)} title={m.title} body={m.body} refs={m.sources} note={m.note} missing={m.missing}
              person={m.person && m.personName ? { slug: m.person, name: m.personName } : null}
              actions={<button type="button" className="btn btn-sm" onClick={() => setPrinting(m.id)}><IconPrinter size={16} className="me-1" />Stampa</button>}
            />
          </div>
        ))}
        {busy && <div className="busy"><span className="spinner-border spinner-border-sm text-primary" aria-hidden="true" /> {busy}</div>}
        {live && <AnswerCard id="viva" title={now.title} body={now.body} refs={[]} />}
      </div>
      <div ref={end} />

      <div className="composer no-print">
        {refused && <div className="alert alert-warning mb-2" role="alert">{refused}</div>}
        {error && <div className="alert alert-danger mb-2" role="alert">{error}</div>}
        <textarea className="form-control" rows={2} maxLength={2000} placeholder="Fai una domanda di fisica quantistica o relatività" aria-label="Messaggio" value={text + (voice.interim ? ` ${voice.interim}` : '')} onChange={(e) => setText(e.target.value)} onKeyDown={key} />
        <div className="composer-bar">
          {voice.supported && <button type="button" className={'btn btn-icon ' + (voice.listening ? 'btn-danger' : 'btn-ghost-secondary')} aria-label={voice.listening ? 'Ferma la dettatura' : 'Detta la domanda'} title="Detta la domanda. In Chrome ed Edge l'audio passa dal servizio di riconoscimento del browser." onClick={voice.listening ? voice.stop : voice.start}>{voice.listening ? <IconPlayerStop size={20} /> : <IconMicrophone size={20} />}</button>}
          <label className="form-check mb-0"><input type="checkbox" className="form-check-input" checked={full} onChange={(e) => { lastFull = e.target.checked; setFull(lastFull) }} /><span className="form-check-label">Con formule e passaggi</span></label>
          <Usage u={usage} />
          <button type="button" className="btn btn-primary" disabled={!!busy || !text.trim()} onClick={() => void send(text)}><IconSend size={18} className="me-1" />Invia</button>
        </div>
        {voice.error && <div className="small text-danger">{voice.error}</div>}
      </div>
    </div>
  )
}
