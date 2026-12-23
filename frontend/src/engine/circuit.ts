// Simulatore esatto di circuiti quantistici. q0 è il bit più significativo, come nel simulatore QFT.
import { evaluate, type C, type Matrix } from './braket.ts'

export type SingleGate = 'H' | 'X' | 'Y' | 'Z' | 'S' | 'T'
export type PairGate = 'CX' | 'CZ' | 'CP' | 'SWAP'
export interface Op {
  gate: SingleGate | PairGate
  q: number
  /** Controllo, oppure secondo qubit dello scambio. */
  c?: number
  /** Fase di CP: 2π/2^k. */
  k?: number
}

export class Register {
  readonly n: number
  readonly re: Float64Array
  readonly im: Float64Array

  constructor(n: number, start = 0) {
    this.n = n
    this.re = new Float64Array(2 ** n)
    this.im = new Float64Array(2 ** n)
    this.re[start] = 1
  }

  private bit(q: number) { return 1 << (this.n - 1 - q) }

  private single(m: Matrix, q: number, control = 0) {
    const { re, im } = this
    const b = this.bit(q)
    const [a00, a01, a10, a11] = m.v
    for (let i = 0; i < re.length; i++) {
      if (i & b || (i & control) !== control) continue
      const j = i | b
      const [r0, i0, r1, i1] = [re[i], im[i], re[j], im[j]]
      re[i] = a00.re * r0 - a00.im * i0 + a01.re * r1 - a01.im * i1
      im[i] = a00.re * i0 + a00.im * r0 + a01.re * i1 + a01.im * r1
      re[j] = a10.re * r0 - a10.im * i0 + a11.re * r1 - a11.im * i1
      im[j] = a10.re * i0 + a10.im * r0 + a11.re * i1 + a11.im * r1
    }
  }

  apply(o: Op): this {
    if (o.gate === 'SWAP') {
      for (const [x, y] of [[o.q, o.c!], [o.c!, o.q], [o.q, o.c!]]) this.single(GATES.X, x, this.bit(y))
    } else if (o.gate === 'CX') this.single(GATES.X, o.q, this.bit(o.c!))
    else if (o.gate === 'CZ') this.single(GATES.Z, o.q, this.bit(o.c!))
    else if (o.gate === 'CP') {
      const f = (2 * Math.PI) / 2 ** o.k!
      const z = (re: number, im = 0): C => ({ re, im })
      this.single({ rows: 2, cols: 2, v: [z(1), z(0), z(0), z(Math.cos(f), Math.sin(f))] }, o.q, this.bit(o.c!))
    } else this.single(GATES[o.gate], o.q)
    return this
  }

  probabilities(): Float64Array { return this.re.map((r, i) => r * r + this.im[i] ** 2) }

  /** Vettore di Bloch ridotto: più corto di 1 se il qubit è entangled con gli altri. */
  bloch(q: number): [number, number, number] {
    const { re, im } = this
    const b = this.bit(q)
    let [x, y, z] = [0, 0, 0]
    for (let i = 0; i < re.length; i++) {
      if (i & b) continue
      const j = i | b
      x += 2 * (re[i] * re[j] + im[i] * im[j])
      y += 2 * (re[i] * im[j] - im[i] * re[j])
      z += re[i] ** 2 + im[i] ** 2 - re[j] ** 2 - im[j] ** 2
    }
    return [x, y, z]
  }
}

const GATES = Object.fromEntries(['H', 'X', 'Y', 'Z', 'S', 'T'].map((g) => [g, evaluate(g)])) as Record<SingleGate, Matrix>

export const runCircuit = (n: number, ops: Op[], start = 0) => ops.reduce((r, o) => r.apply(o), new Register(n, start))

/** Trasformata di Fourier quantistica: H e fasi controllate, poi gli scambi finali. */
export function qft(n: number): Op[] {
  const out: Op[] = []
  for (let j = 0; j < n; j++) {
    out.push({ gate: 'H', q: j })
    for (let m = j + 1; m < n; m++) out.push({ gate: 'CP', q: j, c: m, k: m - j + 1 })
  }
  for (let j = 0; j < Math.floor(n / 2); j++) out.push({ gate: 'SWAP', q: j, c: n - 1 - j })
  return out
}

export interface Preset { id: string; name: string; n: number; start?: number; ops: Op[]; about: string }
export const PRESETS: Preset[] = [
  { id: 'bell', name: 'Coppia di Bell', n: 2, ops: [{ gate: 'H', q: 0 }, { gate: 'CX', q: 1, c: 0 }], about: 'Dopo la seconda porta le due frecce si azzerano: ogni qubit, da solo, non ha più uno stato definito.' },
  { id: 'ghz', name: 'Stato GHZ', n: 3, ops: [{ gate: 'H', q: 0 }, { gate: 'CX', q: 1, c: 0 }, { gate: 'CX', q: 2, c: 1 }], about: 'Tre qubit legati insieme: escono solo 000 oppure 111.' },
  {
    id: 'teletrasporto', name: 'Teletrasporto', n: 3,
    ops: [{ gate: 'H', q: 0 }, { gate: 'T', q: 0 }, { gate: 'H', q: 1 }, { gate: 'CX', q: 2, c: 1 }, { gate: 'CX', q: 1, c: 0 }, { gate: 'H', q: 0 }, { gate: 'CX', q: 2, c: 1 }, { gate: 'CZ', q: 2, c: 0 }],
    about: 'Le prime due porte preparano uno stato su q0. Alla fine la stessa freccia si trova su q2, e q0 l’ha persa: nessuna copia. Le due correzioni finali, nella realtà, richiedono un messaggio ordinario: per questo il teletrasporto non supera la luce.',
  },
  {
    id: 'grover', name: 'Ricerca di Grover', n: 2,
    ops: [{ gate: 'H', q: 0 }, { gate: 'H', q: 1 }, { gate: 'CZ', q: 1, c: 0 }, { gate: 'H', q: 0 }, { gate: 'H', q: 1 }, { gate: 'X', q: 0 }, { gate: 'X', q: 1 }, { gate: 'CZ', q: 1, c: 0 }, { gate: 'X', q: 0 }, { gate: 'X', q: 1 }, { gate: 'H', q: 0 }, { gate: 'H', q: 1 }],
    about: 'La terza porta segna la risposta giusta, 11, cambiandole solo il segno. Le altre trasformano quel segno in certezza.',
  },
  { id: 'qft', name: 'Fourier (QFT)', n: 3, start: 5, ops: qft(3), about: 'Parte da 101. Alla fine tutte le probabilità sono uguali: l’informazione sta nelle fasi, visibili nella tabella.' },
]
