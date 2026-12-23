import { HBAR, kinetic, waveNumber } from './constants.ts'
import { FFT, frequencies } from './fft.ts'

export interface SlitOptions {
  energy: number
  distance: number
  opening: number
  open: [boolean, boolean]
}

/**
 * Doppia fenditura: Schrödinger in due dimensioni, split-operator su una griglia quadrata.
 * Ai bordi l'onda viene assorbita. Lo schermo somma nel tempo la densità che lo attraversa.
 */
export class DoubleSlit {
  static readonly N = 256
  static readonly SIZE = 38.4 //  lato del dominio in nm
  static readonly DT = 0.05 //    fs
  static readonly SCREEN = 12 //  distanza dello schermo dalle fenditure, nm
  static readonly WALL = 0.9 //   spessore della parete, nm
  readonly n = DoubleSlit.N
  readonly dx = DoubleSlit.SIZE / DoubleSlit.N
  readonly re = new Float64Array(this.n * this.n)
  readonly im = new Float64Array(this.n * this.n)
  readonly wall = new Uint8Array(this.n * this.n)
  readonly screen = new Float64Array(this.n)
  time = 0
  private readonly fft = new FFT(this.n)
  private readonly pc = new Float64Array(this.n * this.n)
  private readonly ps = new Float64Array(this.n * this.n)
  private readonly kc: Float64Array
  private readonly ks: Float64Array
  private readonly cr = new Float64Array(this.n)
  private readonly ci = new Float64Array(this.n)

  /** Coordinata del punto i. Le righe sono x (direzione del moto), le colonne y. */
  at(i: number) { return (i - this.n / 2) * this.dx }

  constructor(o: SlitOptions) {
    const { n, dx } = this
    const dt = DoubleSlit.DT
    const k = kinetic()
    const k0 = waveNumber(o.energy)
    const sx = 2
    const sy = 4.5
    const edge = n * 0.1
    const fade = (i: number) => {
      const d = Math.min(i, n - 1 - i)
      return d >= edge ? 1 : Math.sin((Math.PI / 2) * (d / edge)) ** 0.15
    }
    let norm = 0
    for (let i = 0; i < n; i++) {
      const x = this.at(i)
      for (let j = 0; j < n; j++) {
        const y = this.at(j)
        const c = i * n + j
        const inWall = Math.abs(x) < DoubleSlit.WALL / 2
        const gap = [o.distance / 2, -o.distance / 2].some((y0, s) => o.open[s] && Math.abs(y - y0) < o.opening / 2)
        this.wall[c] = inWall && !gap ? 1 : 0
        const v = this.wall[c] ? 6 : 0
        const m = fade(i) * fade(j)
        this.pc[c] = m * Math.cos((v * dt) / HBAR)
        this.ps[c] = -m * Math.sin((v * dt) / HBAR)
        const g = Math.exp(-((x + 8) ** 2) / (4 * sx * sx) - (y * y) / (4 * sy * sy))
        this.re[c] = g * Math.cos(k0 * x)
        this.im[c] = g * Math.sin(k0 * x)
        norm += g * g * dx * dx
      }
    }
    const f = 1 / Math.sqrt(norm)
    for (let c = 0; c < n * n; c++) { this.re[c] *= f; this.im[c] *= f }
    const q = frequencies(n, dx)
    this.kc = q.map((v) => Math.cos((k * v * v * dt) / HBAR))
    this.ks = q.map((v) => -Math.sin((k * v * v * dt) / HBAR))
  }

  /** Passo cinetico lungo le righe o le colonne: l'operatore si separa, quindi basta una direzione per volta. */
  private sweep(stride: number, gap: number) {
    const { n, re, im, cr, ci, kc, ks } = this
    for (let l = 0; l < n; l++) {
      const base = l * gap
      for (let i = 0; i < n; i++) { cr[i] = re[base + i * stride]; ci[i] = im[base + i * stride] }
      this.fft.run(cr, ci)
      for (let i = 0; i < n; i++) {
        const r = cr[i]
        cr[i] = r * kc[i] - ci[i] * ks[i]
        ci[i] = r * ks[i] + ci[i] * kc[i]
      }
      this.fft.run(cr, ci, true)
      for (let i = 0; i < n; i++) { re[base + i * stride] = cr[i]; im[base + i * stride] = ci[i] }
    }
  }

  step() {
    const { n, re, im, pc, ps } = this
    this.sweep(1, n)
    this.sweep(n, 1)
    for (let c = 0; c < n * n; c++) {
      const r = re[c]
      re[c] = r * pc[c] - im[c] * ps[c]
      im[c] = r * ps[c] + im[c] * pc[c]
    }
    const row = Math.round(DoubleSlit.SCREEN / this.dx + n / 2) * n
    for (let j = 0; j < n; j++) this.screen[j] += (re[row + j] ** 2 + im[row + j] ** 2) * DoubleSlit.DT
    this.time += DoubleSlit.DT
  }
}
