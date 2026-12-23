import { useEffect, useState } from 'react'
import { api } from '../api'
import Spinner from '../components/Spinner'
import type { Status } from '../types'

function Row({ title, detail, badge, ok }: { title: string; detail: string; badge: string; ok: boolean }) {
  return <li><div><strong>{title}</strong><div className="text-secondary">{detail}</div></div><span className={`badge ${ok ? 'bg-green-lt' : 'bg-orange-lt'}`}>{badge}</span></li>
}

export default function StatusPage() {
  const [s, setS] = useState<Status | null>(null)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => { api<Status>('/api/status').then(setS).catch((e: Error) => setError(e.message)) }, [])
  if (!s) return error ? <div className="alert alert-danger" role="alert">{error}</div> : <Spinner />
  const key = (ok: boolean) => (ok ? 'Chiave presente' : 'Chiave mancante')
  return (
    <>
      <h1 className="page-title mb-3">Stato dell’installazione</h1>
      <div className="card">
        <ul className="status-rows">
          <Row title="Database" detail={`PostgreSQL ${s.postgres.split(' ')[0]}, pgvector ${s.pgvector}`} badge="Attivo" ok />
          <Row title={`Chat: ${s.chatProvider === 'anthropic' ? 'Anthropic' : 'OpenAI'}`} detail="Non ancora attiva: arriva con la fase F7." badge={key(s.chatKey)} ok={s.chatKey} />
          <Row title="Ricerca per significato: OpenAI" detail="Non ancora attiva: arriva con la fase F7." badge={key(s.embeddingKey)} ok={s.embeddingKey} />
          <Row title="Tetti di spesa" detail={`${s.weeklyMaxEur} € a settimana e ${s.dailyMaxRequests} domande al giorno. Oggi l’app non fa chiamate a pagamento.`} badge="Impostati" ok />
        </ul>
      </div>
    </>
  )
}
