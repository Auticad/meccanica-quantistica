// Analisi dimensionale: ogni unità è un vettore di esponenti su kg, m, s, A, K.
export type Dim = number[]
const D = (kg = 0, m = 0, s = 0, a = 0, k = 0): Dim => [kg, m, s, a, k]
const UNITS: Record<string, Dim> = {
  '1': D(), kg: D(1), m: D(0, 1), s: D(0, 0, 1), A: D(0, 0, 0, 1), K: D(0, 0, 0, 0, 1),
  Hz: D(0, 0, -1), N: D(1, 1, -2), J: D(1, 2, -2), W: D(1, 2, -3), Pa: D(1, -1, -2), C: D(0, 0, 1, 1), T: D(1, 0, -2, -1),
}

/** Somma pesata di fattori scritti come "a b^2 c^-1/2". */
export function dimension(text: string, table: (name: string) => Dim | undefined): Dim {
  const out = D()
  for (const factor of text.split(' ')) {
    const [name, power = '1'] = factor.split('^')
    const base = table(name)
    if (!base) throw new Error(`Simbolo o unità sconosciuta: ${name}`)
    const [a, b = '1'] = power.split('/')
    base.forEach((v, i) => { out[i] += (v * Number(a)) / Number(b) })
  }
  return out
}
export const unitDimension = (unit: string) => dimension(unit, (n) => (Object.hasOwn(UNITS, n) ? UNITS[n] : undefined))
export const same = (a: Dim, b: Dim) => a.every((v, i) => Math.abs(v - b[i]) < 1e-9)
