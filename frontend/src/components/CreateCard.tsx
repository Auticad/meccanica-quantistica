import { IconUserPlus } from '@tabler/icons-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'

/** Crea la scheda di uno scienziato che manca. Parte solo con un clic e conta come una domanda. */
export default function CreateCard({ name }: { name: string }) {
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  async function create() {
    setBusy(true)
    setError(null)
    try {
      const r = await api<{ slug: string }>('/api/scientists', { body: { name } })
      navigate(`/scienziati/${r.slug}`)
    } catch (e) {
      setError((e as Error).message)
      setBusy(false)
    }
  }
  return (
    <div className="create-card no-print">
      <p className="mb-2">Manca la scheda di <strong>{name}</strong>. Posso crearla da Wikipedia: vale come una domanda.</p>
      <button type="button" className="btn btn-primary btn-sm" disabled={busy} onClick={() => void create()}>
        {busy ? <><span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />Leggo le fonti e scrivo la scheda</> : <><IconUserPlus size={16} className="me-1" />Crea la scheda</>}
      </button>
      {error && <p className="text-danger mt-2 mb-0" role="alert">{error}</p>}
    </div>
  )
}
