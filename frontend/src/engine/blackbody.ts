// Radiazione di corpo nero, in unità SI. Costanti h, c, k esatte (SI 2019).
export const H = 6.62607015e-34
export const KB = 1.380649e-23
export const QE = 1.602176634e-19
export const C = 299792458
export const SIGMA = (2 * Math.PI ** 5 * KB ** 4) / (15 * H ** 3 * C ** 2)
export const WIEN = 2.897771955e-3

/** Radianza spettrale di Planck, W/(m²·sr·m). Lunghezza d'onda in metri. */
export const planck = (lambda: number, T: number) => (2 * H * C * C) / lambda ** 5 / Math.expm1((H * C) / (lambda * KB * T))
/** Previsione classica di Rayleigh e Jeans. */
export const rayleighJeans = (lambda: number, T: number) => (2 * C * KB * T) / lambda ** 4

/** Frazione della potenza emessa tra due lunghezze d'onda. */
export function fraction(from: number, to: number, T: number): number {
  const n = 2000
  const step = Math.log(to / from) / n
  let sum = 0
  for (let i = 0; i <= n; i++) {
    const l = from * Math.exp(i * step)
    sum += planck(l, T) * l * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2)
  }
  return (Math.PI * sum * step) / 3 / (SIGMA * T ** 4)
}
