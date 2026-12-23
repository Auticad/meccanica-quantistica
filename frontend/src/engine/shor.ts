// Algoritmo di Shor. La parte quantistica è riprodotta calcolando la distribuzione esatta della misura;
// per farlo si enumerano le potenze di a, cosa che un computer classico può permettersi solo con numeri piccoli.
import { FFT } from './fft.ts'

export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)
export function powMod(a: number, e: number, N: number): number {
  let r = 1
  for (let b = a % N; e > 0; e = Math.floor(e / 2), b = (b * b) % N) if (e % 2) r = (r * b) % N
  return r
}

/** Numero di stati del registro: la prima potenza di due non minore di N². */
export const registerSize = (N: number) => 2 ** Math.ceil(Math.log2(N * N))

/** Periodo di a^x mod N, cercato per tentativi: serve solo per confrontare il risultato. */
export function order(a: number, N: number): number {
  let r = 1
  for (let v = a % N; v !== 1; v = (v * a) % N) r++
  return r
}

/** Probabilità di misurare ogni k dopo la QFT. Il secondo registro vale a^x mod N: si somma sui suoi valori. */
export function distribution(a: number, N: number): Float64Array {
  const Q = registerSize(N)
  const fft = new FFT(Q)
  const values = new Map<number, number[]>()
  for (let x = 0, v = 1; x < Q; x++, v = (v * a) % N) {
    const l = values.get(v)
    if (l) l.push(x)
    else values.set(v, [x])
  }
  const p = new Float64Array(Q)
  for (const xs of values.values()) {
    const re = new Float64Array(Q)
    const im = new Float64Array(Q)
    for (const x of xs) re[x] = 1 / Q // 1/√Q dello stato iniziale per 1/√Q della QFT
    fft.run(re, im)
    for (let k = 0; k < Q; k++) p[k] += re[k] ** 2 + im[k] ** 2
  }
  return p
}

/** Convergenti della frazione continua di k/Q con denominatore minore di N. */
export function convergents(k: number, Q: number, N: number): [number, number][] {
  const out: [number, number][] = []
  let [n, d] = [k, Q]
  let [p0, q0, p1, q1] = [0, 1, 1, 0]
  while (d) {
    const t = Math.floor(n / d)
    ;[p0, q0, p1, q1] = [p1, q1, t * p1 + p0, t * q1 + q0]
    if (q1 >= N) break
    out.push([p1, q1])
    ;[n, d] = [d, n - t * d]
  }
  return out
}

export interface Attempt {
  k: number
  fractions: [number, number][]
  period: number | null
  factors: [number, number] | null
  reason: string
}

/** Dalla misura k ai fattori, usando solo k: è la parte classica dell'algoritmo. */
export function decode(k: number, a: number, N: number): Attempt {
  const fractions = convergents(k, registerSize(N), N)
  // il denominatore può essere un divisore del periodo: si provano anche i suoi primi multipli.
  // Il denominatore 1 non dice nulla sul periodo, quindi si scarta.
  let period: number | null = null
  for (const [, q] of fractions) if (q > 1) for (let m = 1; m * q < N && m <= 4 && !period; m++) if (powMod(a, m * q, N) === 1) period = m * q
  const fail = (reason: string): Attempt => ({ k, fractions, period, factors: null, reason })
  if (!period) return fail('Da questa misura il periodo non si ricava. Si ripete.')
  if (period % 2) return fail(`Il periodo trovato, ${period}, è dispari: non si può dimezzare. Si ripete con un’altra base.`)
  const half = powMod(a, period / 2, N)
  if (half === N - 1) return fail(`${a}^${period / 2} vale −1 modulo ${N}: i fattori sono banali. Si ripete con un’altra base.`)
  const f = gcd(half - 1, N)
  if (f === 1 || f === N) return fail('Si ottengono solo fattori banali. Si ripete.')
  return { k, fractions, period, factors: [Math.min(f, N / f), Math.max(f, N / f)], reason: '' }
}

export const NUMBERS = [15, 21, 33, 35]
export const bases = (N: number) => Array.from({ length: N - 3 }, (_, i) => i + 2).filter((a) => gcd(a, N) === 1)

/** Estrae un esito secondo la distribuzione. */
export function sample(p: Float64Array, u: number): number {
  let s = 0
  for (let k = 0; k < p.length; k++) { s += p[k]; if (u < s) return k }
  return p.length - 1
}
