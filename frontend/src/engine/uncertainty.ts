import { FFT, frequencies } from './fft.ts'

/** Forme di funzione d'onda, tutte con la stessa Δx: cambia solo quanto impulso richiedono. */
export type Shape = 'gaussiana' | 'seno' | 'esponenziale' | 'due' | 'corrente'
export interface Wave { x: Float64Array; density: Float64Array; k: Float64Array; spectrum: Float64Array; dx: number; dk: number }

/** Stato con scarto Δx dato; `chirp` è quanto il pacchetto si è già allargato (0 = minimo). */
export function wave(shape: Shape, dx: number, chirp = 1, points = 8192): Wave {
  // semilarghezza del dominio in unità di Δx: serve un intervallo ampio per risolvere bene lo spettro
  const half = 40, h = (2 * half) / points
  const re = new Float64Array(points), im = new Float64Array(points), u = Float64Array.from({ length: points }, (_, i) => (i - points / 2) * h)
  const well = 1 / Math.sqrt(1 / 12 - 1 / (2 * Math.PI ** 2)) // larghezza della buca il cui stato fondamentale ha Δx = 1
  const s = 0.35, d = Math.sqrt(1 - s * s) // due gaussiane strette a ±d: lo scarto totale è 1
  for (let i = 0; i < points; i++) {
    const v = u[i]
    if (shape === 'gaussiana') re[i] = Math.exp((-v * v) / 4)
    else if (shape === 'seno') re[i] = Math.abs(v) < well / 2 ? Math.cos((Math.PI * v) / well) : 0
    else if (shape === 'esponenziale') re[i] = Math.exp(-Math.abs(v) / Math.SQRT2)
    else if (shape === 'due') re[i] = Math.exp(-((v - d) ** 2) / (4 * s * s)) + Math.exp(-((v + d) ** 2) / (4 * s * s))
    else { const a = Math.exp((-v * v) / 4), f = (chirp * v * v) / 4; re[i] = a * Math.cos(f); im[i] = a * Math.sin(f) }
  }
  let norm = 0
  for (let i = 0; i < points; i++) norm += (re[i] ** 2 + im[i] ** 2) * h
  const density = Float64Array.from(re, (r, i) => (r * r + im[i] * im[i]) / norm)
  let m2 = 0, slope = 0
  for (let i = 0; i < points; i++) {
    m2 += density[i] * u[i] ** 2 * h
    const j = (i + 1) % points
    slope += ((re[j] - re[i]) ** 2 + (im[j] - im[i]) ** 2) / h // ⟨k²⟩ = ∫|ψ′|²: non dipende dal taglio dello spettro
  }
  new FFT(points).run(re, im)
  const f = frequencies(points, h), order = Array.from({ length: points }, (_, i) => (i + points / 2) % points)
  return {
    x: u.map((v) => v * dx), density: density.map((v) => v / dx), dx: Math.sqrt(m2) * dx, dk: Math.sqrt(slope / norm) / dx,
    k: Float64Array.from(order, (i) => f[i] / dx), spectrum: Float64Array.from(order, (i) => ((re[i] ** 2 + im[i] ** 2) * h * h) / (2 * Math.PI * norm) * dx),
  }
}

/** Energia di un elettrone chiuso in un raggio a, in eV e nm: cinetica minima più attrazione del protone. */
export const atomEnergy = (a: number) => 0.0380998212 / (a * a) - 1.43996455 / a
