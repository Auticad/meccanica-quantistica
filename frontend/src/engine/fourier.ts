// Serie di Fourier di tre onde dispari di periodo 2π, ampiezza 1.
export type Wave = 'quadra' | 'triangolare' | 'dente'

export const coefficient = (wave: Wave, k: number): number => {
  if (wave === 'dente') return ((k % 2 ? 1 : -1) * 2) / (Math.PI * k)
  if (k % 2 === 0) return 0
  return wave === 'quadra' ? 4 / (Math.PI * k) : ((k % 4 === 1 ? 1 : -1) * 8) / (Math.PI * k) ** 2
}
export function target(wave: Wave, x: number): number {
  const t = x - 2 * Math.PI * Math.round(x / (2 * Math.PI)) //  in [-π, π]
  if (wave === 'quadra') return Math.sign(Math.sin(t))
  if (wave === 'dente') return t / Math.PI
  return Math.abs(t) <= Math.PI / 2 ? (2 * t) / Math.PI : Math.sign(t) * 2 - (2 * t) / Math.PI
}
export const partial = (wave: Wave, terms: number, x: number) => {
  let s = 0
  for (let k = 1; k <= terms; k++) s += coefficient(wave, k) * Math.sin(k * x)
  return s
}
/** Quota di energia (integrale del quadrato) già raccolta dai primi termini: identità di Parseval. */
export function captured(wave: Wave, terms: number): number {
  let s = 0
  for (let k = 1; k <= terms; k++) s += coefficient(wave, k) ** 2 / 2
  return s / (wave === 'quadra' ? 1 : 1 / 3)
}
