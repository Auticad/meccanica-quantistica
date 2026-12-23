import type { Scientist, ScientistDetail } from './types'

interface Exported { scientists: Scientist[]; cards: Record<string, ScientistDetail> }
let data: Promise<Exported> | null = null

/** Nella dimostrazione i laboratori calcolano come nell'app; dal file esportato arriva solo ciò che sta nel database. */
export async function demoApi<T>(path: string): Promise<T> {
  data ??= fetch('data.json').then((r) => {
    if (!r.ok) throw new Error('Dati non disponibili. Controlla la connessione e riprova.')
    return r.json() as Promise<Exported>
  })
  data.catch(() => { data = null })
  if (path === '/api/scientists') return (await data).scientists as T
  const slug = path.match(/^\/api\/scientists\/([a-z-]+)$/)?.[1]
  if (slug) {
    const { scientists, cards } = await data
    const scientist = scientists.find((s) => s.slug === slug)
    if (!scientist) throw new Error('Scienziato non trovato')
    return (cards[slug] ?? { scientist, card: null, cited: [] }) as T
  }
  throw new Error('Questa funzione è disponibile solo nell’app installata sul computer.')
}
