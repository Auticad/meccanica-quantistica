import { plain } from './text'
import type { MapData, QuizQuestion, Scientist, ScientistDetail, SearchResult } from './types'

interface Exported { scientists: Scientist[]; cards: Record<string, ScientistDetail>; pages: SearchResult[]; quiz: QuizQuestion[]; map: MapData }
let data: Promise<Exported> | null = null

const TABS: Record<string, string> = { VITA: 'vita', CONTRIBUTO: 'contributi', DISCUSSIONE: 'discussione' }

/** Ricerca semplice, senza database: contano le parole trovate, di più se rare o nel titolo. */
function search(all: Exported, query: string): SearchResult[] {
  const list: SearchResult[] = [...all.pages, ...all.scientists.flatMap((s) => [
    { kind: 'SCHEDA', heading: `${s.name}, profilo`, body: `${s.thesis}\nTemi: ${s.concepts.join(', ')}.`, link: `/scienziati/${s.slug}` },
    ...(all.cards[s.slug]?.card?.sections ?? []).map((x) => ({ kind: 'SCHEDA', heading: `${s.name}: ${x.title}`, body: x.body, link: `/scienziati/${s.slug}?vista=${TABS[x.kind]}` })),
  ])]
  // radice approssimata: «neri» trova anche «nero»
  const words = plain(query).split(/[^a-z0-9]+/).filter((w) => w.length > 2).map((w) => (w.length > 3 ? w.slice(0, -1) : w))
  const text = list.map((p) => [' ' + plain(p.heading).replace(/[^a-z0-9]+/g, ' '), ' ' + plain(p.body.replace(/\$\$?[^$]+\$\$?/g, ' ')).replace(/[^a-z0-9]+/g, ' ')])
  const score = new Array<number>(list.length).fill(0)
  for (const w of words) {
    const hits = text.map(([h, b]) => (h.includes(' ' + w) ? 3 : 0) + (b.includes(' ' + w) ? 1 : 0))
    const rare = Math.log(1 + list.length / (1 + hits.filter(Boolean).length))
    hits.forEach((h, i) => { score[i] += h * rare })
  }
  return list.map((p, i) => [p, score[i]] as const).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).slice(0, 20).map(([p]) => p)
}

/** Nella dimostrazione i laboratori calcolano come nell'app; dal file esportato arriva solo ciò che sta nel database. */
export async function demoApi<T>(path: string): Promise<T> {
  data ??= fetch('data.json').then((r) => {
    if (!r.ok) throw new Error('Dati non disponibili. Controlla la connessione e riprova.')
    return r.json() as Promise<Exported>
  })
  data.catch(() => { data = null })
  if (path === '/api/scientists') return (await data).scientists as T
  if (path === '/api/map') return (await data).map as T
  if (path === '/api/quiz') return (await data).quiz as T
  if (path.startsWith('/api/quiz/')) return undefined as T //  i progressi restano nella pagina
  if (path.startsWith('/api/search?q=')) return search(await data, decodeURIComponent(path.slice(14))) as T
  const slug = path.match(/^\/api\/scientists\/([a-z-]+)$/)?.[1]
  if (slug) {
    const { scientists, cards } = await data
    const scientist = scientists.find((s) => s.slug === slug)
    if (!scientist) throw new Error('Scienziato non trovato')
    return (cards[slug] ?? { scientist, card: null, cited: [] }) as T
  }
  throw new Error('Questa funzione è disponibile solo nell’app installata sul computer.')
}
