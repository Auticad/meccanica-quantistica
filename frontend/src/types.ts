export interface Me {
  id: string
  username: string
  role: 'ADMIN' | 'USER'
}

export interface Status {
  postgres: string
  pgvector: string
  chatProvider: 'anthropic' | 'openai'
  chatModel: string
  chatKey: boolean
  embeddingModel: string
  embeddingKey: boolean
  consumption: Consumption
  passages: number
  embedded: number
  externalSearch: boolean
  allowedSites: string[]
}

export interface Consumption { weekEur: number; weekMaxEur: number; todayRequests: number; dayMaxRequests: number }

/** Esito delle prove di qualità. */
export interface Report { name: string; method: string; passed: number; total: number; target: number; misses: { input: string; expected: string; got: string }[] }

export interface SearchResult { kind: string; heading: string; body: string; link: string }

/** Brano citato in una risposta: n è il numero usato nel testo. */
export interface Ref { n: number; kind: string; heading: string; text: string; link: string; lab: string | null; sources: { title: string; author?: string | null; url: string }[] }

export interface ChatMessage { id: number; role: 'UTENTE' | 'APP'; title: string | null; body: string; sources: Ref[]; note: string | null; person?: string | null; personName?: string | null; missing?: string | null }

export interface Reply { id: number; conversation: string | null; title: string; body: string; sources: Ref[]; note: string | null; person: string | null; personName: string | null; missing: string | null; refused: boolean; consumption: Consumption }

export interface ConversationItem { id: string; title: string; updated: string }

export interface Scientist {
  slug: string
  name: string
  field: string
  rightsProtected: boolean
  thesis: string
  ready: boolean
  /** Momento chiave, per la linea del tempo. */
  year: number | null
  event: string | null
  concepts: string[]
  /** Creata dall'AI su richiesta: contenuti da Wikipedia, non rivisti. */
  generated: boolean
}

export interface Source { key: string; title: string; author: string; url: string; license: string }
export interface Card {
  born: string
  death: string
  places: string
  nobel: string | null
  sections: { kind: 'VITA' | 'CONTRIBUTO' | 'DISCUSSIONE'; title: string; body: string; lab: string | null; sources: string[] }[]
  works: { title: string; originalTitle: string | null; dating: string; summary: string; sources: string[] }[]
  excerpts: { locus: string; lang: string; original: string; translation: string; translator: string; source: string }[]
  relations: { to: string; toName: string; kind: 'RIPRENDE' | 'ISPIRA' | 'COLLABORA' | 'DISCUTE'; description: string; sources: string[] }[]
  exercises: { title: string; question: string; answer: string; lab: string | null }[]
}
/** card è vuota finché la scheda non è scritta. */
export interface ScientistDetail { scientist: Scientist; card: Card | null; cited: Source[] }

export type QuizArea = 'ONDE' | 'DIRAC' | 'INFORMAZIONE' | 'RELATIVITA' | 'ATOMI' | 'STORIA' | 'LASER' | 'BUCHI_NERI' | 'CERN'
/** options: la prima è quella giusta. last: ultimo esito, null se mai vista. */
export interface QuizQuestion { id: string; area: QuizArea; question: string; options: string[]; explanation: string; lab: string | null; link: string; sources: { title: string; author: string; url: string }[]; last: boolean | null }

export interface MapNode { id: string; type: string; name: string; group: string; link: string; x: number; y: number; z: number }
export interface MapLink { from: string; to: string; kind: string; description: string; sources: Source[] }
export interface MapData { semantic: boolean; nodes: MapNode[]; similar: { a: string; b: string; similarity: number }[]; links: MapLink[] }
