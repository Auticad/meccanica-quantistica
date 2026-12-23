export interface Me {
  id: string
  username: string
  role: 'ADMIN' | 'USER'
}

export interface Status {
  postgres: string
  pgvector: string
  chatProvider: 'anthropic' | 'openai'
  chatKey: boolean
  embeddingKey: boolean
  weeklyMaxEur: number
  dailyMaxRequests: number
}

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
