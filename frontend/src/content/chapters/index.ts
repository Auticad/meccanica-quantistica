import { HOLES_A } from './buchiNeriA.ts'
import { HOLES_B } from './buchiNeriB.ts'
import { INDETERMINAZIONE } from './indeterminazione.ts'
import { LASER_A } from './laserA.ts'
import { LASER_B } from './laserB.ts'
import { LEGAME } from './legame.ts'
import { QUANTI } from './quanti.ts'
import { SPIN } from './spin.ts'
import { ATOMI } from './atomi.ts'
import { CERN_A } from './cernA.ts'
import { CERN_B } from './cernB.ts'
import { QUOTA } from './quota.ts'
import { RAFFREDDAMENTO } from './raffreddamento.ts'
import type { Block, ChapterData } from './types.ts'
export type { ChapterData } from './types.ts'

const AT = LASER_B.findIndex((c) => c.id === 'applicazioni') + 1
export const LASER = [...LASER_A, ...LASER_B.slice(0, AT), RAFFREDDAMENTO, ...LASER_B.slice(AT)]
export const CERN = [...CERN_A, ...CERN_B]
export { ATOMI }
/** Capitolo aperto come scheda della pagina Relatività. */
export { QUOTA }
export const BLACK_HOLES = [...HOLES_A, ...HOLES_B]
/** Capitoli dei Fondamenti: scheda della pagina e argomento breve da cui si aprono. */
export const FOUNDATION_CHAPTERS: Record<string, { page: string; chapter: ChapterData }> = {
  quanti: { page: 'fisica', chapter: QUANTI }, indeterminazione: { page: 'fisica', chapter: INDETERMINAZIONE }, spin: { page: 'fisica', chapter: SPIN }, legame: { page: 'chimica', chapter: LEGAME },
}

/** Un blocco come testo semplice, per ricerca e chat. */
export function blockText(b: Block): string {
  if (typeof b === 'string') return b
  if ('figure' in b || 'photo' in b) return `Figura. ${b.caption}`
  if ('lab' in b) return ''
  if ('table' in b) return b.rows.map((row) => `- ${row.map((c, i) => (i ? `${b.table[i]}: ${c}` : c)).join('; ')}`).join('\n') + (b.caption ? `\n\n${b.caption}` : '')
  if ('note' in b) return `**${b.title}.** ${b.note}`
  if ('cards' in b) return b.cards.map((c) => `**${c.name}.** ${c.text}`).join('\n\n')
  return ''
}
