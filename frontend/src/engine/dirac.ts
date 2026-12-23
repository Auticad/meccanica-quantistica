// Equazione di Dirac in una dimensione: H = c·p·σx + mc²·σz + V.
// Unità naturali: energie in mc², lunghezze in ħ/mc (386 fm per l'elettrone), tempi in ħ/mc².
import { ELECTRON_MC2, HBAR, HBAR_C } from './constants.ts'
import { FFT, frequencies } from './fft.ts'

export const COMPTON_FM = (HBAR_C / ELECTRON_MC2) * 1e6 // ħ/mc in femtometri
export const TIME_S = (HBAR / ELECTRON_MC2) * 1e-15 //     ħ/mc² in secondi

export const energyOf = (p: number, m = 1) => Math.hypot(p, m)

/** positiva: solo stati di energia positiva. mista: spinore (1,1)/√2, che parte con velocità media c. */
export type Preparation = 'positiva' | 'mista'

export class DiracPacket {
  readonly x: Float64Array
  readonly dx: number
  readonly v: Float64Array
  /** Parti reale e immaginaria della componente alta (a) e bassa (b) dello spinore. */
  readonly ar: Float64Array
  readonly ai: Float64Array
  readonly br: Float64Array
  readonly bi: Float64Array
  readonly k: Float64Array
  /** Peso iniziale di ogni numero d'onda, somma 1. */
  readonly weight: Float64Array
  time = 0
  private readonly fft: FFT
  private readonly prep: Preparation

  constructor(o: { width: number; n: number; x0: number; sigma: number; p: number; preparation: Preparation; potential?: (x: number) => number }) {
    const { n } = o
    this.prep = o.preparation
    this.dx = o.width / n
    this.fft = new FFT(n)
    this.k = frequencies(n, this.dx)
    this.x = Float64Array.from({ length: n }, (_, i) => (i - n / 2) * this.dx)
    this.v = Float64Array.from(this.x, o.potential ?? (() => 0))
    // si costruisce nello spazio dei numeri d'onda, dove le energie positive si separano in modo esatto
    const w = this.k.map((k) => Math.exp(-2 * ((k - o.p) * o.sigma) ** 2))
    const s = w.reduce((a, b) => a + b, 0)
    this.weight = w.map((v) => v / s)
    const [ar, ai, br, bi] = [0, 0, 0, 0].map(() => new Float64Array(n))
    const norm = Math.sqrt(n / this.dx)
    for (let i = 0; i < n; i++) {
      const g = Math.sqrt(this.weight[i]) * norm
      const phase = -this.k[i] * (o.x0 - this.x[0])
      const [u, d] = this.spinor(this.k[i])
      ar[i] = g * u * Math.cos(phase)
      ai[i] = g * u * Math.sin(phase)
      br[i] = g * d * Math.cos(phase)
      bi[i] = g * d * Math.sin(phase)
    }
    this.fft.run(ar, ai, true)
    this.fft.run(br, bi, true)
    this.ar = ar; this.ai = ai; this.br = br; this.bi = bi
  }

  /** Spinore reale normalizzato: autostato di energia +E(k), oppure (1,1)/√2. */
  private spinor(k: number): [number, number] {
    if (this.prep === 'mista') return [Math.SQRT1_2, Math.SQRT1_2]
    const E = energyOf(k)
    const c = 1 / Math.hypot(E + 1, k)
    return [(E + 1) * c, k * c]
  }

  private kick(dt: number) {
    const { ar, ai, br, bi, v } = this
    for (let i = 0; i < v.length; i++) {
      if (v[i] === 0) continue
      const c = Math.cos(v[i] * dt)
      const s = -Math.sin(v[i] * dt)
      const [a, b] = [ar[i], br[i]]
      ar[i] = a * c - ai[i] * s
      ai[i] = a * s + ai[i] * c
      br[i] = b * c - bi[i] * s
      bi[i] = b * s + bi[i] * c
    }
  }

  /** Mezzo passo di potenziale, passo libero esatto, mezzo passo di potenziale. */
  step(dt: number, times = 1) {
    const { ar, ai, br, bi, k, fft } = this
    for (let t = 0; t < times; t++) {
      this.kick(dt / 2)
      fft.run(ar, ai)
      fft.run(br, bi)
      for (let i = 0; i < k.length; i++) {
        // exp(-iHt) = cos(Et) - i·sin(Et)·(kσx + σz)/E
        const E = energyOf(k[i])
        const c = Math.cos(E * dt)
        const s = Math.sin(E * dt) / E
        const [pr, pi] = [ar[i] + k[i] * br[i], ai[i] + k[i] * bi[i]]
        const [qr, qi] = [k[i] * ar[i] - br[i], k[i] * ai[i] - bi[i]]
        ar[i] = c * ar[i] + s * pi
        ai[i] = c * ai[i] - s * pr
        br[i] = c * br[i] + s * qi
        bi[i] = c * bi[i] - s * qr
      }
      fft.run(ar, ai, true)
      fft.run(br, bi, true)
      this.kick(dt / 2)
      this.time += dt
    }
  }

  density(): Float64Array {
    return this.ar.map((a, i) => a * a + this.ai[i] ** 2 + this.br[i] ** 2 + this.bi[i] ** 2)
  }

  observe(split = 0): { norm: number; x: number; right: number } {
    const d = this.density()
    let [norm, x, right] = [0, 0, 0]
    for (let i = 0; i < d.length; i++) {
      norm += d[i] * this.dx
      x += d[i] * this.x[i] * this.dx
      if (this.x[i] >= split) right += d[i] * this.dx
    }
    return { norm, x: x / norm, right }
  }

  /**
   * Posizione media esatta del pacchetto libero, partito da 0. Per ogni k il vettore di spin s ruota intorno a
   * n = (k, 0, 1)/E con frequenza 2E; la velocità è la componente x di s.
   */
  meanExact(t: number): number {
    let x = 0
    for (let i = 0; i < this.k.length; i++) {
      const w = this.weight[i]
      if (w < 1e-14) continue
      const E = energyOf(this.k[i])
      const [u, d] = this.spinor(this.k[i])
      const [sx, sz] = [2 * u * d, u * u - d * d]
      const nx = this.k[i] / E
      const along = nx * sx + sz / E
      x += w * (nx * along * t + ((sx - nx * along) * Math.sin(2 * E * t)) / (2 * E))
    }
    return x
  }

  /** Parte del pacchetto con energia negativa. */
  negative(): number {
    let s = 0
    for (let i = 0; i < this.k.length; i++) {
      const E = energyOf(this.k[i])
      const [u, d] = this.spinor(this.k[i])
      s += this.weight[i] * (1 - (2 * u * d * this.k[i] + u * u - d * d) / E) / 2
    }
    return s
  }
}

/** Gradino di altezza V0. Con width > 0 sale in modo graduale, con una tangente iperbolica. */
export const stepPotential = (V0: number, width: number) => (x: number) =>
  width === 0 ? (x >= 0 ? V0 : 0) : (V0 / 2) * (1 + Math.tanh((2 * x) / width))

export type Regime = 'passa' | 'vietata' | 'klein'
export const regime = (E: number, V0: number): Regime => (E > V0 + 1 ? 'passa' : V0 > E + 1 ? 'klein' : 'vietata')

/**
 * Trasmissione esatta sul gradino netto. Il segno di q è quello che dà velocità di gruppo verso destra:
 * nella zona di Klein q è opposto al verso del moto, e così R + T = 1.
 */
export function kleinExact(E: number, V0: number): number {
  if (E <= 1 || regime(E, V0) === 'vietata') return 0
  const p = Math.sqrt(E * E - 1)
  const q = Math.sign(E - V0) * Math.sqrt((E - V0) ** 2 - 1)
  const r = (q / p) * ((E + 1) / (E - V0 + 1))
  return (4 * r) / (1 + r) ** 2
}

/**
 * Trasmissione su un gradino graduale. Con ψ = (u, i·w) il sistema è reale:
 * u' = -(E - V + 1)·w,  w' = (E - V - 1)·u. Ogni strato sottile ha V costante e soluzione esatta.
 */
export function kleinSmooth(E: number, V0: number, width: number): number {
  if (width === 0) return kleinExact(E, V0)
  if (E <= 1 || regime(E, V0) === 'vietata') return 0
  const V = stepPotential(V0, width)
  const reach = 5 * width
  const slabs = Math.max(400, Math.ceil((2 * reach * (E + V0 + 1)) / 0.02))
  const d = (2 * reach) / slabs
  let [m11, m12, m21, m22] = [1, 0, 0, 1]
  for (let i = 0; i < slabs; i++) {
    const e = E - V(-reach + (i + 0.5) * d)
    const [a, b] = [-(e + 1), e - 1]
    const q2 = -a * b
    const q = Math.sqrt(Math.abs(q2))
    const c = q2 >= 0 ? Math.cos(q * d) : Math.cosh(q * d)
    const s = q < 1e-9 ? d : (q2 >= 0 ? Math.sin(q * d) : Math.sinh(q * d)) / q
    ;[m11, m12, m21, m22] = [c * m11 + a * s * m21, c * m12 + a * s * m22, b * s * m11 + c * m21, b * s * m12 + c * m22]
  }
  // onda piana: w = -i·g·u, con g = p/(E+1) a sinistra (verso destra) e g' = q/(E-V0+1) a destra
  const g = Math.sqrt(E * E - 1) / (E + 1)
  const h = (Math.sign(E - V0) * Math.sqrt((E - V0) ** 2 - 1)) / (E - V0 + 1)
  // si parte da u = 1 + r, w = -i·g·(1 - r) e si impone w = -i·h·u all'uscita
  const den = (h * m11 + g * m22) ** 2 + (g * h * m12 - m21) ** 2
  return (4 * g * h) / den
}

/** Pacchetto lanciato contro il gradino, con la probabilità di passare attesa. */
export function launchDirac(p: number, V0: number, width: number) {
  const packet = new DiracPacket({ width: 600, n: 4096, x0: -60, sigma: 10, p, preparation: 'positiva', potential: stepPotential(V0, width) })
  let expected = 0
  packet.k.forEach((k, i) => { if (k > 0 && packet.weight[i] > 1e-7) expected += packet.weight[i] * kleinSmooth(energyOf(k), V0, width) })
  return { packet, expected, duration: 125 / (p / energyOf(p)) }
}
