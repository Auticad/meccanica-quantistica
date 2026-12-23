// Equazione di Schrödinger stazionaria in una dimensione: -k ψ'' + V ψ = E ψ, con ψ = 0 ai bordi.
// Differenze finite del secondo ordine: la matrice è tridiagonale simmetrica. Gli autovalori si trovano
// contando i cambi di segno (successione di Sturm) e per bisezione, gli autovettori con l'iterazione inversa.

export interface State {
  energy: number
  psi: Float64Array
}

export interface Solution {
  x: Float64Array
  v: Float64Array
  states: State[]
}

/** Numero di autovalori della matrice minori di e. */
function countBelow(diag: Float64Array, off2: number, e: number): number {
  let count = 0
  let q = 1
  for (let i = 0; i < diag.length; i++) {
    q = diag[i] - e - (i === 0 ? 0 : off2 / q)
    if (q === 0) q = 1e-300
    if (q < 0) count++
  }
  return count
}

/** Risolve (T - e) y = b con eliminazione di Gauss e scambio di righe. */
function solveShifted(diag: Float64Array, off: number, e: number, b: Float64Array): Float64Array {
  const n = diag.length
  const d = Float64Array.from(diag, (v) => v - e)
  const u = new Float64Array(n).fill(off)
  const w = new Float64Array(n)
  const y = b.slice()
  const tiny = 1e-14 * Math.abs(off)
  for (let i = 0; i < n - 1; i++) {
    let low = off
    if (Math.abs(low) > Math.abs(d[i])) {
      ;[d[i], low] = [low, d[i]]
      const nextD = d[i + 1]
      d[i + 1] = u[i]
      u[i] = nextD
      w[i] = u[i + 1]
      u[i + 1] = 0
      ;[y[i], y[i + 1]] = [y[i + 1], y[i]]
    }
    const f = low / d[i]
    d[i + 1] -= f * u[i]
    u[i + 1] -= f * w[i]
    y[i + 1] -= f * y[i]
  }
  for (let i = n - 1; i >= 0; i--) {
    if (Math.abs(d[i]) < tiny) d[i] = tiny
    y[i] = (y[i] - (i + 1 < n ? u[i] * y[i + 1] : 0) - (i + 2 < n ? w[i] * y[i + 2] : 0)) / d[i]
  }
  return y
}

function normalize(y: Float64Array, h: number) {
  let s = 0
  for (const v of y) s += v * v
  const f = 1 / Math.sqrt(s * h)
  for (let i = 0; i < y.length; i++) y[i] *= f
}

/**
 * Primi `levels` stati tra a e b. `potential` è mediato su ogni cella della griglia: così un gradino
 * che cade tra due punti non introduce un errore di posizione.
 */
export function solveStationary(potential: (x: number) => number, a: number, b: number, k: number, levels: number, points = 2400): Solution {
  const h = (b - a) / (points + 1)
  const x = new Float64Array(points)
  const v = new Float64Array(points)
  const sub = 16
  for (let i = 0; i < points; i++) {
    x[i] = a + (i + 1) * h
    let s = 0
    for (let j = 0; j < sub; j++) s += potential(x[i] + ((j + 0.5) / sub - 0.5) * h)
    v[i] = s / sub
    if (!Number.isFinite(v[i])) throw new Error(`Il potenziale non è definito in x = ${x[i].toFixed(2)} nm.`)
  }
  const off = -k / (h * h)
  const diag = Float64Array.from(v, (vi) => vi - 2 * off)
  let min = Infinity
  let max = -Infinity
  for (const d of diag) {
    min = Math.min(min, d)
    max = Math.max(max, d)
  }
  min += 2 * off
  max -= 2 * off
  const states: State[] = []
  for (let n = 0; n < Math.min(levels, points); n++) {
    let lo = n ? states[n - 1].energy : min
    let hi = max
    for (let it = 0; it < 200 && hi - lo > 2e-16 * (Math.abs(lo) + Math.abs(hi)); it++) {
      const mid = (lo + hi) / 2
      if (mid <= lo || mid >= hi) break
      if (countBelow(diag, off * off, mid) > n) hi = mid
      else lo = mid
    }
    const energy = (lo + hi) / 2
    let psi = Float64Array.from({ length: points }, (_, i) => Math.sin(1 + i * 0.7) + 1.1)
    for (let it = 0; it < 3; it++) {
      psi = new Float64Array(solveShifted(diag, off, energy, psi))
      // livelli quasi coincidenti (doppia buca): si toglie la componente degli stati già trovati
      for (const s of states) {
        if (Math.abs(s.energy - energy) > 1e-6 * Math.abs(off)) continue
        let dot = 0
        for (let i = 0; i < points; i++) dot += s.psi[i] * psi[i]
        for (let i = 0; i < points; i++) psi[i] -= dot * h * s.psi[i]
      }
      normalize(psi, h)
    }
    let peak = 0
    for (const p of psi) peak = Math.max(peak, Math.abs(p))
    const first = psi.find((p) => Math.abs(p) > 0.3 * peak) ?? 1
    if (first < 0) for (let i = 0; i < points; i++) psi[i] = -psi[i]
    states.push({ energy, psi })
  }
  return { x, v, states }
}

/** Valore medio di una funzione di x su uno stato. */
export function mean(sol: Solution, n: number, f: (x: number) => number): number {
  const h = sol.x[1] - sol.x[0]
  return sol.states[n].psi.reduce((s, p, i) => s + p * p * f(sol.x[i]) * h, 0)
}
