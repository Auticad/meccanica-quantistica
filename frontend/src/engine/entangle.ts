// Due qubit: stati di Bell, correlazioni, stato di Bob dopo la misura di Alice, test CHSH.
// Tutto si ricava dai vettori ridotti a, b e dalla matrice di correlazione T_ij = <σ_i ⊗ σ_j>.

export type V3 = [number, number, number]
export type Family = 'phi+' | 'phi-' | 'psi+' | 'psi-'

export interface TwoQubit {
  a: V3
  b: V3
  t: [V3, V3, V3]
  /** Concorrenza: 0 separabile, 1 massimo entanglement. */
  concurrence: number
}

export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const lengthOf = (a: V3) => Math.sqrt(dot(a, a))

/**
 * cosθ|00> ± sinθ|11> oppure cosθ|01> ± sinθ|10>, mescolato con rumore: v = 1 stato puro, v = 0 rumore completo.
 */
export function twoQubit(family: Family, theta: number, v: number): TwoQubit {
  const sign = family.endsWith('+') ? 1 : -1
  const s = Math.sin(2 * theta) * sign * v
  const c = Math.cos(2 * theta) * v
  const same = family.startsWith('phi')
  return {
    a: [0, 0, c],
    b: [0, 0, same ? c : -c],
    t: same ? [[s, 0, 0], [0, -s, 0], [0, 0, v]] : [[s, 0, 0], [0, s, 0], [0, 0, -v]],
    concurrence: Math.max(0, Math.abs(s) - (1 - v) / 2),
  }
}

/** Correlazione tra le misure lungo n (Alice) e m (Bob): media del prodotto dei due esiti ±1. */
export const correlation = (r: TwoQubit, n: V3, m: V3) => n[0] * dot(r.t[0], m) + n[1] * dot(r.t[1], m) + n[2] * dot(r.t[2], m)

/** Alice misura lungo n: probabilità di ciascun esito e vettore di Bloch di Bob dopo quell'esito. */
export function steer(r: TwoQubit, n: V3): { p: number; bob: V3 }[] {
  const tn = [0, 1, 2].map((j) => n[0] * r.t[0][j] + n[1] * r.t[1][j] + n[2] * r.t[2][j])
  return [1, -1].map((s) => {
    const w = 1 + s * dot(r.a, n)
    return { p: w / 2, bob: (w < 1e-12 ? [0, 0, 0] : [0, 1, 2].map((j) => (r.b[j] + s * tn[j]) / w)) as V3 }
  })
}

/** Direzione nel piano x-z della sfera, a un angolo in gradi dall'asse z. */
export const inPlane = (deg: number): V3 => [Math.sin((deg * Math.PI) / 180), 0, Math.cos((deg * Math.PI) / 180)]

export interface Angles { a: number; a2: number; b: number; b2: number }
export const BEST: Angles = { a: 0, a2: 90, b: 45, b2: -45 }
export type Correlator = (alice: number, bob: number) => number

export const chsh = (E: Correlator, g: Angles) => E(g.a, g.b) + E(g.a, g.b2) + E(g.a2, g.b) - E(g.a2, g.b2)

/** Stato Φ+ con visibilità v. */
export const quantum = (v: number): Correlator => (x, y) => v * Math.cos(((x - y) * Math.PI) / 180)

/** Differenza tra due direzioni, tra 0 e 180 gradi. */
const gap = (x: number, y: number) => { const d = Math.abs(x - y) % 360; return d > 180 ? 360 - d : d }
/** Modello locale: ogni coppia porta una direzione nascosta λ e ciascun lato risponde con il segno della proiezione. */
export const hidden: Correlator = (x, y) => 1 - gap(x, y) / 90

/** Massimo di CHSH su tutte le misure possibili (criterio degli Horodecki): 2√(t1² + t2²), con i due valori singolari maggiori. */
export function chshMax(r: TwoQubit): number {
  // T è diagonale per tutti gli stati di questo modulo
  const t = [r.t[0][0], r.t[1][1], r.t[2][2]].map((x) => x * x).sort((x, y) => y - x)
  return 2 * Math.sqrt(t[0] + t[1])
}

export type Source = 'quantistica' | 'nascosta'

/** Esperimento CHSH, una coppia alla volta, con impostazioni scelte a caso. */
export class BellRun {
  /** Per ogni combinazione (a,b), (a,b'), (a',b), (a',b'): somma dei prodotti e numero di coppie. */
  readonly sum = [0, 0, 0, 0]
  readonly count = [0, 0, 0, 0]
  pairs = 0
  private readonly g: Angles
  private readonly source: Source
  private readonly v: number
  private readonly random: () => number

  constructor(g: Angles, source: Source, v: number, random: () => number = Math.random) {
    this.g = g
    this.source = source
    this.v = v
    this.random = random
  }

  run(times: number) {
    for (let i = 0; i < times; i++) {
      const [i1, i2] = [this.random() < 0.5 ? 0 : 1, this.random() < 0.5 ? 0 : 1]
      const x = i1 ? this.g.a2 : this.g.a
      const y = i2 ? this.g.b2 : this.g.b
      let product: number
      if (this.source === 'quantistica') {
        product = this.random() < (1 + quantum(this.v)(x, y)) / 2 ? 1 : -1
      } else {
        // λ nasce con la coppia; ogni esito dipende solo da λ e dall'angolo locale
        const l = this.random() * 360
        const answer = (d: number) => (Math.cos(((d - l) * Math.PI) / 180) >= 0 ? 1 : -1)
        product = answer(x) * answer(y)
      }
      const k = 2 * i1 + i2
      this.sum[k] += product
      this.count[k]++
      this.pairs++
    }
  }

  /** Stima di S con il suo errore statistico, oppure null finché manca una combinazione. */
  estimate(): { s: number; error: number } | null {
    if (this.count.some((n) => n < 2)) return null
    const E = this.sum.map((s, i) => s / this.count[i])
    return { s: E[0] + E[1] + E[2] - E[3], error: Math.sqrt(E.reduce((t, e, i) => t + (1 - e * e) / this.count[i], 0)) }
  }
}
