/**
 * Equazione delle onde u_tt = c² u_xx su una corda con estremi fissi.
 * Con passo temporale dx/c lo schema a differenze finite è esatto sui punti della griglia (numero di Courant pari a 1).
 */
export class Cord {
  readonly u: Float64Array
  private prev: Float64Array
  steps = 0

  constructor(shape: (s: number) => number, points = 401) {
    const n = points
    this.u = Float64Array.from({ length: n }, (_, i) => (i === 0 || i === n - 1 ? 0 : shape(i / (n - 1))))
    // velocità iniziale nulla: il passo precedente coincide con quello successivo
    this.prev = this.u.map((_, i) => (i === 0 || i === n - 1 ? 0 : (this.u[i - 1] + this.u[i + 1]) / 2))
  }

  step(times = 1) {
    const { u } = this
    for (let t = 0; t < times; t++) {
      const next = u.map((_, i) => (i === 0 || i === u.length - 1 ? 0 : u[i - 1] + u[i + 1] - this.prev[i]))
      this.prev = u.slice()
      u.set(next)
      this.steps++
    }
  }

  /** Tempo trascorso, in unità L/c. Dopo 2 la corda torna alla forma iniziale. */
  get time() { return this.steps / (this.u.length - 1) }
}
