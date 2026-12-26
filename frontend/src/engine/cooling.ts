// Raffreddamento laser: forza di due fasci opposti e simulazione degli atomi, un urto di fotone alla volta.
const { PI, sqrt } = Math
export const HBAR = 1.054571817e-34, KB = 1.380649e-23, U = 1.66053907e-27

export interface Species { id: string; name: string; mass: number; lambda: number; life: number }
export const SPECIES: Species[] = [
  { id: 'rb', name: 'Rubidio 87', mass: 86.909 * U, lambda: 780.241e-9, life: 26.24e-9 },
  { id: 'na', name: 'Sodio', mass: 22.99 * U, lambda: 589.158e-9, life: 16.25e-9 },
  { id: 'cs', name: 'Cesio 133', mass: 132.905 * U, lambda: 852.347e-9, life: 30.4e-9 },
  { id: 'be', name: 'Berillio, ione', mass: 9.012 * U, lambda: 313.13e-9, life: 8.2e-9 },
  { id: 'h', name: 'Anti-idrogeno', mass: 1.00784 * U, lambda: 121.567e-9, life: 1.596e-9 },
]
export const gammaOf = (a: Species) => 1 / a.life
export const kOf = (a: Species) => (2 * PI) / a.lambda
/** Velocità che un solo fotone dà o toglie, m/s. */
export const recoil = (a: Species) => (HBAR * kOf(a)) / a.mass
export const maxDeceleration = (a: Species) => (recoil(a) * gammaOf(a)) / 2
export const dopplerLimit = (a: Species) => (HBAR * gammaOf(a)) / (2 * KB)
export const recoilTemperature = (a: Species) => (a.mass * recoil(a) ** 2) / KB
/** Velocità a cui l'effetto Doppler vale una larghezza di riga. */
export const captureSpeed = (a: Species) => gammaOf(a) / kOf(a)
export const speedAt = (a: Species, T: number) => sqrt((KB * T) / a.mass)

/** Fotoni al secondo diffusi da un fascio. detuning in unità di Γ (negativo = verso il rosso), shift = kv/Γ, s = intensità relativa, beams = fasci che saturano insieme. */
export const scatter = (a: Species, detuning: number, shift: number, s: number, beams = 2) => ((gammaOf(a) / 2) * s) / (1 + beams * s + 4 * (detuning - shift) ** 2)
/** Accelerazione di un atomo a velocità v tra due fasci opposti, m/s². */
export function molasses(a: Species, detuning: number, v: number, s: number) {
  const x = (kOf(a) * v) / gammaOf(a)
  return recoil(a) * (scatter(a, detuning, x, s) - scatter(a, detuning, -x, s))
}
/** Temperatura di equilibrio per intensità bassa, con emissione casuale. */
export function equilibrium(a: Species, detuning: number, s = 0) {
  const d = 2 * Math.abs(detuning), broad = 1 + 2 * s
  return ((HBAR * gammaOf(a)) / (4 * KB)) * ((broad + d * d) / d)
}

const gauss = (rnd: () => number) => sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * PI * rnd())
export interface Cloud { v: Float64Array; x: Float64Array; time: number }
/** Atomi in due direzioni: v = vx, vy alternati. */
export function cloud(a: Species, count: number, T: number, rnd = Math.random): Cloud {
  const v = Float64Array.from({ length: 2 * count }, () => speedAt(a, T) * gauss(rnd))
  return { v, x: Float64Array.from({ length: 2 * count }, () => rnd() * 2 - 1), time: 0 }
}
/** Un passo: ogni direzione ha due fasci; assorbimenti ed emissioni sono casuali. */
export function advance(c: Cloud, a: Species, detuning: number, s: number, dt: number, rnd = Math.random) {
  const vr = recoil(a), k = kOf(a) / gammaOf(a)
  for (let i = 0; i < c.v.length; i++) {
    const x = k * c.v[i], up = scatter(a, detuning, x, s) * dt, down = scatter(a, detuning, -x, s) * dt
    const pick = (mean: number) => (mean > 12 ? Math.max(0, mean + sqrt(mean) * gauss(rnd)) : poisson(mean, rnd))
    const n = pick(up), m = pick(down)
    // emissione: un calcio ±ħk per fotone in questa direzione
    c.v[i] += vr * (n - m + sqrt(n + m) * gauss(rnd))
  }
  c.time += dt
}
function poisson(mean: number, rnd: () => number) { let n = 0, p = Math.exp(-mean), q = rnd(), sum = p; while (q > sum && n < 60) { n++; p *= mean / n; sum += p } return n }
export function temperature(c: Cloud, a: Species) { let s = 0; for (const v of c.v) s += v * v; return (a.mass * s) / c.v.length / KB }
/** Tempo in cui la forza dimezza circa la velocità di un atomo lento: serve a scegliere il passo. */
export function dampingTime(a: Species, detuning: number, s: number) { const v = captureSpeed(a) * 1e-3; return -v / molasses(a, detuning, v, s) }
