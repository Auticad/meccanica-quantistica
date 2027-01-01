// Gas di Lennard-Jones in unità ridotte: lunghezze in σ, energie in ε, tempi in σ√(m/ε). Per l'argon ε/k = 120 K, σ = 0,34 nm.
import { seeded } from './collider.ts'

export const ARGON = { epsilonK: 120, sigma: 3.4 }
export interface Gas { n: number; box: number; x: Float64Array; v: Float64Array; f: Float64Array; potential: number }
const CUT = 2.5, SHIFT = 4 * (CUT ** -12 - CUT ** -6)

function forces(g: Gas) {
  const { n, box, x, f } = g
  f.fill(0)
  let u = 0
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    let dx = x[3 * i] - x[3 * j], dy = x[3 * i + 1] - x[3 * j + 1], dz = x[3 * i + 2] - x[3 * j + 2]
    dx -= box * Math.round(dx / box); dy -= box * Math.round(dy / box); dz -= box * Math.round(dz / box)
    const r2 = Math.max(dx * dx + dy * dy + dz * dz, 0.64) // evita valori enormi se due atomi partono sovrapposti
    if (r2 > CUT * CUT) continue
    const s6 = 1 / (r2 * r2 * r2), k = (24 * s6 * (2 * s6 - 1)) / r2
    u += 4 * s6 * (s6 - 1) - SHIFT
    f[3 * i] += k * dx; f[3 * i + 1] += k * dy; f[3 * i + 2] += k * dz
    f[3 * j] -= k * dx; f[3 * j + 1] -= k * dy; f[3 * j + 2] -= k * dz
  }
  g.potential = u
}

/** Atomi su un reticolo cubico con velocità casuali alla temperatura ridotta t. */
export function gas(n: number, density: number, t: number, seed = 7): Gas {
  const box = Math.cbrt(n / density), side = Math.ceil(Math.cbrt(n)), r = seeded(seed), normal = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r())
  const g: Gas = { n, box, x: new Float64Array(3 * n), v: new Float64Array(3 * n), f: new Float64Array(3 * n), potential: 0 }
  for (let i = 0; i < n; i++) {
    g.x.set([((i % side) + 0.5) * (box / side), ((Math.floor(i / side) % side) + 0.5) * (box / side), (Math.floor(i / side / side) + 0.5) * (box / side)], 3 * i)
    for (let k = 0; k < 3; k++) g.v[3 * i + k] = normal() * Math.sqrt(t)
  }
  for (let k = 0; k < 3; k++) { let m = 0; for (let i = 0; i < n; i++) m += g.v[3 * i + k]; for (let i = 0; i < n; i++) g.v[3 * i + k] -= m / n }
  forces(g)
  return g
}

export const temperature = (g: Gas) => g.v.reduce((s, v) => s + v * v, 0) / (3 * g.n)
export const energy = (g: Gas) => g.potential + 1.5 * g.n * temperature(g)

/** Passi di Verlet; con `target` un termostato morbido porta la temperatura al valore chiesto. */
export function advance(g: Gas, steps: number, dt = 0.005, target?: number) {
  const { n, box, x, v, f } = g
  for (let s = 0; s < steps; s++) {
    for (let i = 0; i < 3 * n; i++) { v[i] += 0.5 * dt * f[i]; x[i] += dt * v[i]; x[i] -= box * Math.floor(x[i] / box) }
    forces(g)
    for (let i = 0; i < 3 * n; i++) v[i] += 0.5 * dt * f[i]
    if (target !== undefined) { const k = Math.sqrt(1 + 0.05 * (target / Math.max(temperature(g), 1e-6) - 1)); for (let i = 0; i < 3 * n; i++) v[i] *= k }
  }
}

/** Quota di atomi con almeno `min` vicini entro 1,5 σ: misura quanto il gas si è raggruppato. */
export function clustered(g: Gas, min = 3): number {
  const { n, box, x } = g, count = new Uint8Array(n)
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    let dx = x[3 * i] - x[3 * j], dy = x[3 * i + 1] - x[3 * j + 1], dz = x[3 * i + 2] - x[3 * j + 2]
    dx -= box * Math.round(dx / box); dy -= box * Math.round(dy / box); dz -= box * Math.round(dz / box)
    if (dx * dx + dy * dy + dz * dz < 2.25) { count[i]++; count[j]++ }
  }
  return count.reduce((s, c) => s + (c >= min ? 1 : 0), 0) / n
}
