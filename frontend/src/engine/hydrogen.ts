import { BOHR_NM, PROTON_ELECTRON, RYDBERG_EV } from './constants.ts'

/** Livelli dell'idrogeno con la massa ridotta dell'elettrone. Senza struttura fine: arriva con Dirac. */
export const hydrogenLevel = (n: number) => -RYDBERG_EV / (1 + 1 / PROTON_ELECTRON) / (n * n)
/** Raggio di Bohr corretto per la massa ridotta, nm. */
export const A0 = BOHR_NM * (1 + 1 / PROTON_ELECTRON)

const factorial = (n: number) => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f }

/** Polinomio di Laguerre generalizzato, per ricorrenza. */
function laguerre(p: number, a: number, x: number): number {
  let [l0, l1] = [1, 1 + a - x]
  if (p === 0) return l0
  for (let k = 1; k < p; k++) [l0, l1] = [l1, ((2 * k + 1 + a - x) * l1 - (k + a) * l0) / (k + 1)]
  return l1
}

/** Funzione associata di Legendre P_l^m con m >= 0, senza il segno di Condon-Shortley. */
function legendre(l: number, m: number, x: number): number {
  let pmm = 1
  for (let i = 1; i <= m; i++) pmm *= (2 * i - 1) * Math.sqrt(1 - x * x)
  if (l === m) return pmm
  let next = x * (2 * m + 1) * pmm
  for (let k = m + 2; k <= l; k++) [pmm, next] = [next, ((2 * k - 1) * x * next - (k + m - 1) * pmm) / (k - m)]
  return next
}

/** R_nl(r), con r in raggi di Bohr. Normalizzata: ∫R²r²dr = 1. */
export function radial(n: number, l: number, r: number): number {
  const rho = (2 * r) / n
  const c = Math.sqrt((2 / n) ** 3 * factorial(n - l - 1) / (2 * n * factorial(n + l)))
  return c * Math.exp(-rho / 2) * rho ** l * laguerre(n - l - 1, 2 * l + 1, rho)
}

/** Armonica sferica reale: m > 0 va con cos(mφ), m < 0 con sin(|m|φ). */
export function angular(l: number, m: number, cosTheta: number, phi: number): number {
  const a = Math.abs(m)
  const c = Math.sqrt(((2 * l + 1) * factorial(l - a)) / (4 * Math.PI * factorial(l + a)))
  const p = c * legendre(l, a, cosTheta)
  return m === 0 ? p : Math.SQRT2 * p * (m > 0 ? Math.cos(a * phi) : Math.sin(a * phi))
}

export const psi = (n: number, l: number, m: number, r: number, cosTheta: number, phi: number) => radial(n, l, r) * angular(l, m, cosTheta, phi)

/** Raggio medio in raggi di Bohr. */
export const meanRadius = (n: number, l: number) => (3 * n * n - l * (l + 1)) / 2

/** Inverte la distribuzione cumulativa di una densità data su un intervallo. */
function sampler(f: (x: number) => number, a: number, b: number, bins: number) {
  const cum = new Float64Array(bins + 1)
  const h = (b - a) / bins
  for (let i = 0; i < bins; i++) cum[i + 1] = cum[i] + f(a + (i + 0.5) * h)
  return (u: number) => {
    const t = u * cum[bins]
    let [lo, hi] = [0, bins]
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (cum[mid] <= t) lo = mid; else hi = mid }
    return a + (lo + (t - cum[lo]) / (cum[hi] - cum[lo] || 1)) * h
  }
}

/** Generatore ripetibile: la stessa scelta produce sempre la stessa nuvola. */
export function mulberry(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Posizioni estratte da |ψ|², in raggi di Bohr, con il segno di ψ in ogni punto. La densità si separa in r, θ, φ. */
export function cloud(n: number, l: number, m: number, count: number, seed = 1) {
  const rnd = mulberry(seed)
  const a = Math.abs(m)
  const r = sampler((x) => (radial(n, l, x) * x) ** 2, 0, 4 * n * n + 12, 4000)
  const c = sampler((x) => angular(l, a, x, 0) ** 2, -1, 1, 2000)
  const f = sampler((x) => (m === 0 ? 1 : m > 0 ? Math.cos(a * x) ** 2 : Math.sin(a * x) ** 2), 0, 2 * Math.PI, 2000)
  const position = new Float32Array(count * 3)
  const positive = new Uint8Array(count)
  for (let i = 0; i < count; i++) {
    const [rr, ct, ph] = [r(rnd()), c(rnd()), f(rnd())]
    const st = Math.sqrt(1 - ct * ct)
    position.set([rr * st * Math.cos(ph), rr * st * Math.sin(ph), rr * ct], i * 3)
    positive[i] = psi(n, l, m, rr, ct, ph) >= 0 ? 1 : 0
  }
  return { position, positive }
}
