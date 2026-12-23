import { waveNumber } from './constants.ts'

/** Livelli esatti della buca infinita larga L. */
export const wellLevels = (L: number, k: number, count: number) =>
  Array.from({ length: count }, (_, i) => k * ((i + 1) * Math.PI / L) ** 2)

/** Livelli esatti dell'oscillatore armonico. */
export const oscillatorLevels = (hw: number, count: number) => Array.from({ length: count }, (_, i) => (i + 0.5) * hw)

/** V(x) = ½mω²x², scritto con ħω e k = ħ²/2m. */
export const oscillator = (hw: number, k: number) => (x: number) => (hw * hw * x * x) / (4 * k)

/**
 * Livelli esatti della buca finita: con z = qL/2 e z0 = (L/2)·√(V0/k) le soluzioni sono
 * z·tan z = √(z0² - z²) (pari) e -z·cot z = √(z0² - z²) (dispari). Una sola in ogni intervallo lungo π/2.
 */
export function finiteWellLevels(L: number, V0: number, k: number): number[] {
  const z0 = (L / 2) * Math.sqrt(V0 / k)
  const out: number[] = []
  for (let n = 0; n * Math.PI / 2 < z0; n++) {
    // la fase cresce sempre: z - n·π/2 = arctan(√(z0² - z²) / z)
    let lo = n * Math.PI / 2
    let hi = Math.min(z0, (n + 1) * Math.PI / 2)
    for (let i = 0; i < 100; i++) {
      const z = (lo + hi) / 2
      if (z - n * Math.PI / 2 < Math.atan2(Math.sqrt(Math.max(0, z0 * z0 - z * z)), z)) lo = z
      else hi = z
    }
    out.push(k * ((lo + hi) / L) ** 2)
  }
  return out
}

/** Trasmissione esatta attraverso una barriera rettangolare. */
export function barrierExact(E: number, V0: number, d: number, k: number): number {
  if (E <= 0) return 0
  if (Math.abs(E - V0) < 1e-12) return 1 / (1 + (E / k) * d * d / 4)
  const q = Math.sqrt(Math.abs(V0 - E) / k)
  const s = E < V0 ? Math.sinh(q * d) : Math.sin(q * d)
  return 1 / (1 + (V0 * V0 * s * s) / (4 * E * Math.abs(V0 - E)))
}

/**
 * Trasmissione attraverso un potenziale qualunque, diviso in strati sottili a potenziale costante.
 * La matrice reale M porta (ψ, ψ') da sinistra a destra di ogni strato.
 */
export function transmission(E: number, potential: (x: number) => number, a: number, b: number, k: number, slabs = 400): number {
  const left = E - potential(a - 1e-9)
  const right = E - potential(b + 1e-9)
  if (left <= 0 || right <= 0) return 0
  const d = (b - a) / slabs
  let [m11, m12, m21, m22] = [1, 0, 0, 1]
  for (let i = 0; i < slabs; i++) {
    const e = (E - potential(a + (i + 0.5) * d)) / k
    const q = Math.sqrt(Math.abs(e))
    const c = e >= 0 ? Math.cos(q * d) : Math.cosh(q * d)
    const s = q < 1e-9 ? d : (e >= 0 ? Math.sin(q * d) : Math.sinh(q * d)) / q
    const t = -e * s
    ;[m11, m12, m21, m22] = [c * m11 + s * m21, c * m12 + s * m22, t * m11 + c * m21, t * m12 + c * m22]
  }
  const k1 = Math.sqrt(left / k)
  const k2 = Math.sqrt(right / k)
  return (4 * k1 * k2) / ((k2 * m11 + k1 * m22) ** 2 + (k1 * k2 * m12 - m21) ** 2)
}

/** Lunghezza d'onda di de Broglie in nm. */
export const deBroglie = (energy: number, mass = 1) => (2 * Math.PI) / waveNumber(energy, mass)
