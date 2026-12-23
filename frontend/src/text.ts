/** Testo per i confronti: minuscolo e senza accenti. */
export const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[’']/g, ' ')
/** Vero se ogni parola cercata è l'inizio di una parola del testo. */
export function matches(query: string, text: string) {
  const words = plain(text).split(/[^\p{L}\p{N}]+/u)
  return plain(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean).every((q) => words.some((w) => w.startsWith(q)))
}
