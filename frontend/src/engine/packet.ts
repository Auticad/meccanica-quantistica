import { HBAR, kinetic, waveNumber } from './constants.ts'
import { FFT, frequencies } from './fft.ts'

export interface Observables {
  norm: number
  x: number
  sx: number
  k: number
  sk: number
  left: number
  right: number
}

/**
 * Equazione di Schrödinger dipendente dal tempo in una dimensione, metodo split-operator:
 * mezzo passo di potenziale, un passo cinetico esatto nello spazio dei numeri d'onda, mezzo passo di potenziale.
 * Conserva la norma e l'errore scende con dt². Il dominio è periodico: chi lo usa si ferma prima dei bordi.
 */
export class Packet {
  readonly x: Float64Array
  readonly dx: number
  readonly re: Float64Array
  readonly im: Float64Array
  readonly v: Float64Array
  time = 0
  private readonly fft: FFT
  private readonly q: Float64Array
  private readonly k: number
  private dt = 0
  private vc = new Float64Array(0)
  private vs = new Float64Array(0)
  private kc = new Float64Array(0)
  private ks = new Float64Array(0)

  constructor(o: { width: number; n?: number; x0: number; sigma: number; energy: number; mass?: number; potential?: (x: number) => number }) {
    const n = o.n ?? 1024
    this.k = kinetic(o.mass)
    this.dx = o.width / n
    this.fft = new FFT(n)
    this.q = frequencies(n, this.dx)
    this.x = Float64Array.from({ length: n }, (_, i) => (i - n / 2) * this.dx)
    this.v = Float64Array.from(this.x, o.potential ?? (() => 0))
    const k0 = waveNumber(o.energy, o.mass)
    const a = (2 * Math.PI * o.sigma ** 2) ** -0.25
    const g = (x: number) => a * Math.exp(-((x - o.x0) ** 2) / (4 * o.sigma ** 2))
    this.re = Float64Array.from(this.x, (x) => g(x) * Math.cos(k0 * x))
    this.im = Float64Array.from(this.x, (x) => g(x) * Math.sin(k0 * x))
  }

  private prepare(dt: number) {
    this.dt = dt
    this.vc = this.v.map((v) => Math.cos((v * dt) / (2 * HBAR)))
    this.vs = this.v.map((v) => -Math.sin((v * dt) / (2 * HBAR)))
    this.kc = this.q.map((q) => Math.cos((this.k * q * q * dt) / HBAR))
    this.ks = this.q.map((q) => -Math.sin((this.k * q * q * dt) / HBAR))
  }

  private rotate(c: Float64Array, s: Float64Array) {
    const { re, im } = this
    for (let i = 0; i < re.length; i++) {
      const r = re[i]
      re[i] = r * c[i] - im[i] * s[i]
      im[i] = r * s[i] + im[i] * c[i]
    }
  }

  step(dt: number, times = 1) {
    if (dt !== this.dt) this.prepare(dt)
    for (let i = 0; i < times; i++) {
      this.rotate(this.vc, this.vs)
      this.fft.run(this.re, this.im)
      this.rotate(this.kc, this.ks)
      this.fft.run(this.re, this.im, true)
      this.rotate(this.vc, this.vs)
      this.time += dt
    }
  }

  density(): Float64Array {
    return this.re.map((r, i) => r * r + this.im[i] * this.im[i])
  }

  /** Densità nello spazio dei numeri d'onda, con somma pari a 1. Ordine della FFT. */
  spectrum(): { k: Float64Array; p: Float64Array } {
    const re = this.re.slice()
    const im = this.im.slice()
    this.fft.run(re, im)
    const p = re.map((r, i) => r * r + im[i] * im[i])
    const s = p.reduce((a, b) => a + b, 0)
    return { k: this.q, p: p.map((v) => v / s) }
  }

  /** `split` separa la probabilità di trovare la particella a sinistra e a destra. */
  observe(split = 0): Observables {
    const d = this.density()
    let [norm, mx, mxx, right] = [0, 0, 0, 0]
    for (let i = 0; i < d.length; i++) {
      const p = d[i] * this.dx
      norm += p
      mx += p * this.x[i]
      mxx += p * this.x[i] ** 2
      if (this.x[i] >= split) right += p
    }
    const s = this.spectrum()
    let [mk, mkk] = [0, 0]
    for (let i = 0; i < s.p.length; i++) {
      mk += s.p[i] * s.k[i]
      mkk += s.p[i] * s.k[i] ** 2
    }
    const x = mx / norm
    return { norm, x, sx: Math.sqrt(Math.max(0, mxx / norm - x * x)), k: mk, sk: Math.sqrt(Math.max(0, mkk - mk * mk)), left: norm - right, right }
  }
}

/** Larghezza esatta di un pacchetto gaussiano libero dopo il tempo t. */
export const freeWidth = (sigma: number, t: number, mass = 1) => sigma * Math.sqrt(1 + ((kinetic(mass) * t) / (HBAR * sigma * sigma)) ** 2)
/** Velocità di gruppo in nm/fs. */
export const groupVelocity = (energy: number, mass = 1) => (2 * kinetic(mass) * waveNumber(energy, mass)) / HBAR
