// Ione H2+ con orbitali 1s combinati (LCAO). Unità atomiche: distanze in raggi di Bohr, energie in hartree.
export const HARTREE_EV = 27.211386245988

/** Energia totale rispetto a un atomo di idrogeno e un protone lontani. z è l'esponente dell'orbitale 1s. */
export function bondEnergy(R: number, sign: 1 | -1, z = 1): number {
  const w = z * R
  const S = Math.exp(-w) * (1 + w + (w * w) / 3)
  const J = 1 / w - Math.exp(-2 * w) * (1 + 1 / w) //  attrazione dell'altro nucleo
  const K = Math.exp(-w) * (1 + w)
  const same = (z * z) / 2 - z - z * J
  const cross = z * z * (K - S / 2) - 2 * z * K
  return (same + sign * cross) / (1 + sign * S) + 1 / R + 0.5
}

/** Minimo di una funzione con un solo minimo in [a, b], sezione aurea. */
export function minimum(f: (x: number) => number, a: number, b: number): { x: number; y: number } {
  const g = (Math.sqrt(5) - 1) / 2
  while (b - a > 1e-7) {
    const [c, d] = [b - g * (b - a), a + g * (b - a)]
    if (f(c) < f(d)) b = d; else a = c
  }
  return { x: (a + b) / 2, y: f((a + b) / 2) }
}

/** Orbitali che si adattano: per ogni distanza si sceglie l'esponente che abbassa di più l'energia. */
export const bestExponent = (R: number) => minimum((z) => bondEnergy(R, 1, z), 0.8, 2.2)

/** Densità dell'elettrone lungo l'asse dei nuclei, posti in ±R/2. */
export function axisDensity(x: number, R: number, sign: 1 | -1, z = 1): number {
  const w = z * R
  const S = Math.exp(-w) * (1 + w + (w * w) / 3)
  const s = (d: number) => Math.sqrt(z ** 3 / Math.PI) * Math.exp(-z * Math.abs(d))
  return (s(x - R / 2) + sign * s(x + R / 2)) ** 2 / (2 * (1 + sign * S))
}

/** Le due parti dell'energia rispetto ad atomo e protone lontani, in hartree: cinetica e potenziale (repulsione compresa). */
export function energyParts(R: number, z: number): { kinetic: number; potential: number } {
  const w = z * R
  const S = Math.exp(-w) * (1 + w + (w * w) / 3), K = Math.exp(-w) * (1 + w)
  const kinetic = (z * z * (0.5 + K - S / 2)) / (1 + S) - 0.5
  return { kinetic, potential: bondEnergy(R, 1, z) - kinetic }
}
