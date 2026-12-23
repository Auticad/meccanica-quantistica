// Atomo a un elettrone con l'equazione di Dirac, nucleo puntiforme e fermo di carica Z.
// ε = E - mc² è l'incognita: sottrarre mc² alla fine cancellerebbe le cifre che contano.
import { ELECTRON_MC2 } from './constants.ts'

export const ALPHA = 7.2973525643e-3

export interface Level {
  n: number
  l: number
  /** 2j, sempre dispari. */
  j2: number
}

const LETTERS = ['s', 'p', 'd', 'f', 'g']
export const levelName = ({ n, l, j2 }: Level) => `${n}${LETTERS[l]} ${j2}/2`

/** Numero quantico κ: -(l+1) se j = l+½, l se j = l-½. */
const kappa = ({ l, j2 }: Level) => (j2 === 2 * l + 1 ? -(l + 1) : l)

export function levelsOf(n: number): Level[] {
  const out: Level[] = []
  for (let l = 0; l < n; l++) for (const j2 of l ? [2 * l - 1, 2 * l + 1] : [1]) out.push({ n, l, j2 })
  return out
}

/** Energia di legame esatta (Sommerfeld-Dirac), eV. Scritta in modo da non perdere cifre per Z piccolo. */
export function diracExact({ n, j2 }: Level, Z: number): number {
  const za = Z * ALPHA
  const k = (j2 + 1) / 2
  const delta = (za * za) / (k + Math.sqrt(k * k - za * za))
  const x = (za / (n - delta)) ** 2
  const s = Math.sqrt(1 + x)
  return (-ELECTRON_MC2 * x) / (s * (1 + s)) // = mc²·(1/√(1+x) - 1)
}

/** Energia di Schrödinger per lo stesso atomo, eV. */
export const bohr = (n: number, Z: number) => (-ELECTRON_MC2 * (Z * ALPHA) ** 2) / (2 * n * n)

/**
 * Livello calcolato risolvendo il sistema radiale G' = -κG/r + (2+ε-V)F, F' = κF/r - (ε-V)G, senza usare la formula.
 * Con G = ρ·cos θ e F = Zα·ρ·sin θ resta una sola equazione per θ (il fattore Zα rende simili le due componenti). Si integra dal nucleo verso fuori e
 * dall'infinito verso dentro; dove si incontrano la differenza è un multiplo di π solo se ε è un autovalore.
 */
export function diracNumeric(level: Level, Z: number, steps = 6000): number {
  const za = Z * ALPHA
  const k = kappa(level)
  const gamma = Math.sqrt(k * k - za * za)
  const radial = level.n - Math.abs(k)
  // con κ > 0 la fase parte da vicino a π/2 e il primo stato legato chiude senza giri completi
  const target = -(k > 0 ? radial - 1 : radial) * Math.PI
  const mid = Math.log((level.n * level.n) / za)

  const mismatch = (eps: number): number => {
    const slope = (t: number, th: number) => {
      const r = Math.exp(t)
      const s = Math.sin(th)
      const c = Math.cos(th)
      return 2 * k * s * c - ((eps * r + za) * c * c) / za - ((2 + eps) * r + za) * za * s * s
    }
    const run = (from: number, to: number, th: number, n: number) => {
      const h = (to - from) / n
      let t = from
      for (let i = 0; i < n; i++, t += h) {
        const k1 = slope(t, th)
        const k2 = slope(t + h / 2, th + (h * k1) / 2)
        const k3 = slope(t + h / 2, th + (h * k2) / 2)
        const k4 = slope(t + h, th + h * k3)
        th += (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6
      }
      return th
    }
    const lambda = Math.sqrt(-eps * (2 + eps))
    const far = Math.max(Math.log(30 / lambda), mid + 0.5)
    const near = Math.log(1e-7 / za)
    const out = run(near, mid, Math.atan2(gamma + k, za * za), steps)
    const inn = run(far, mid, Math.atan(-lambda / (2 + eps) / za), steps)
    return out - inn - target
  }

  // la differenza scende sempre al crescere di ε: bisezione, poi secante protetta
  let lo = -1.999999
  let hi = bohr(level.n, Z) / ELECTRON_MC2 / 4
  let flo = mismatch(lo)
  let fhi = mismatch(hi)
  if (!(flo > 0 && fhi < 0)) throw new Error('Livello non racchiuso')
  for (let i = 0; i < 200; i++) {
    // le energie coprono molti ordini di grandezza: a metà in senso geometrico, finché l'intervallo è largo
    const wide = lo / hi > 1.02
    let e = wide ? -Math.sqrt(lo * hi) : hi - (fhi * (hi - lo)) / (fhi - flo)
    if (!wide && i % 3 === 2) e = (lo + hi) / 2
    const f = mismatch(e)
    if (f > 0) { lo = e; flo = f } else { hi = e; fhi = f }
    if (Math.abs(f) < 1e-12 || hi - lo < 1e-14 * -hi) return e * ELECTRON_MC2
  }
  return ((lo + hi) / 2) * ELECTRON_MC2
}
