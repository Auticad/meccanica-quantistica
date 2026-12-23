import { IconPlus, IconTrash } from '@tabler/icons-react'
import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api } from '../api'
import Thread from '../components/Thread'
import type { ChatMessage, ConversationItem } from '../types'

const EXAMPLES = ['Perché un elettrone può attraversare una barriera?', 'L’entanglement permette di comunicare più veloce della luce?', 'Che differenza c’è tra Bohr e Schrödinger sull’atomo?']

interface Open { id: string | null; messages: ChatMessage[] }

export default function ChatPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [list, setList] = useState<ConversationItem[]>([])
  const [open, setOpen] = useState<Open | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [draft, setDraft] = useState(0)

  const refresh = useCallback(() => api<ConversationItem[]>('/api/conversations').then(setList).catch((e: Error) => setError(e.message)), [])
  useEffect(() => { void refresh() }, [refresh])
  useEffect(() => {
    setError(null)
    if (!id) { setOpen({ id: null, messages: [] }); return }
    let alive = true
    api<{ messages: ChatMessage[] }>(`/api/conversations/${id}`)
      .then((c) => alive && setOpen({ id, messages: c.messages }))
      .catch((e: Error) => alive && setError(e.message))
    return () => { alive = false }
  }, [id])

  async function remove(c: ConversationItem) {
    if (!window.confirm(`Eliminare la conversazione «${c.title}»?`)) return
    await api(`/api/conversations/${c.id}`, { method: 'DELETE' }).catch((e: Error) => setError(e.message))
    void refresh()
    if (c.id === id) navigate('/chat')
  }
  const fresh = () => { setDraft((d) => d + 1); navigate('/chat') }

  return (
    <div className="chat-layout">
      <aside className="history no-print">
        <button type="button" className="btn btn-outline-primary w-100 mb-2" onClick={fresh}><IconPlus size={18} className="me-1" />Nuova domanda</button>
        <ul>
          {list.map((c) => (
            <li key={c.id} className={c.id === id ? 'active' : ''}>
              <Link to={`/chat/${c.id}`}><span className="history-title">{c.title}</span><span className="text-secondary small">{c.updated}</span></Link>
              <button type="button" className="btn btn-icon btn-sm btn-ghost-secondary" aria-label={`Elimina ${c.title}`} onClick={() => void remove(c)}><IconTrash size={16} /></button>
            </li>
          ))}
        </ul>
        <select className="form-select history-select" aria-label="Conversazioni" value={id ?? ''} onChange={(e) => navigate(e.target.value ? `/chat/${e.target.value}` : '/chat')}>
          <option value="">Conversazioni precedenti</option>
          {list.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
      </aside>
      <div>
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {open && (
          <Thread
            key={(open.id ?? 'nuova') + draft}
            conversation={open.id}
            messages={open.messages}
            onReply={(c) => { void refresh(); navigate(`/chat/${c}`, { replace: true }) }}
            empty={
              <div className="intro">
                <h1 className="page-title">Che cosa vuoi capire?</h1>
                <p className="text-secondary">Le risposte si basano sui contenuti dell’app e indicano il brano usato. Per i numeri rimandano ai laboratori. Il modello può sbagliare: controlla le fonti.</p>
                <p className="mb-1">Per esempio:</p>
                <ul>{EXAMPLES.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            }
          />
        )}
      </div>
    </div>
  )
}
