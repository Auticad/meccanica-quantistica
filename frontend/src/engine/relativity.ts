// Relatività ristretta e generale. Orbite nello spazio-tempo di Schwarzschild in unità G = c = M = 1:
// lunghezze in GM/c² (1,48 km per il Sole), l'orizzonte è a r = 2.

export const C = 299792458 //                     m/s
export const SUN_RG = 1476.625 //                 GM/c² del Sole, m
export const SUN_RADIUS = 6.957e8 //              m
const EARTH_RG = 4.4350281e-3 //                  GM/c² della Terra, m
export const ARCSEC = (180 / Math.PI) * 3600

// --- ristretta

export const gamma = (beta: number) => 1 / Math.sqrt(1 - beta * beta)
export interface Event { t: number; x: number }
/** Coordinate nel sistema che si muove con velocità beta lungo x. Tempi e lunghezze nella stessa unità (c = 1). */
export const boost = ({ t, x }: Event, beta: number): Event => ({ t: gamma(beta) * (t - beta * x), x: gamma(beta) * (x - beta * t) })
export const interval = ({ t, x }: Event) => t * t - x * x
export const addVelocities = (a: number, b: number) => (a + b) / (1 + a * b)

/** Viaggio di andata e ritorno: distanza in anni luce, velocità in unità di c. */
export const twins = (distance: number, beta: number) => ({ home: (2 * distance) / beta, traveller: (2 * distance) / beta / gamma(beta) })

const MUON_LIFE = 2.197e-6
/** Frazione di muoni che arriva a terra, con e senza dilatazione del tempo. */
export function muons(height: number, beta: number) {
  const time = height / (beta * C)
  return { time, classical: Math.exp(-time / MUON_LIFE), relativistic: Math.exp(-time / (gamma(beta) * MUON_LIFE)) }
}

/** Anticipo giornaliero, in microsecondi, di un orologio in orbita circolare rispetto a uno all'equatore. */
export function satelliteClock(radius: number) {
  const day = 86400e6
  const ground = 6378137
  const spin = 465.1 / C
  const surface = Math.sqrt(1 - (2 * EARTH_RG) / ground - spin * spin)
  const total = (Math.sqrt(1 - (3 * EARTH_RG) / radius) / surface - 1) * day
  const gravity = (Math.sqrt(1 - (2 * EARTH_RG) / radius) / Math.sqrt(1 - (2 * EARTH_RG) / ground) - 1) * day
  return { total, gravity, speed: total - gravity }
}

// --- generale

/** Integrale su [a, b] con la regola di Simpson. */
function simpson(f: (x: number) => number, a: number, b: number, n = 400): number {
  const h = (b - a) / n
  let s = f(a) + f(b)
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2)
  return (s * h) / 3
}

/**
 * Avanzamento del pericentro per orbita, in radianti: quanto l'angolo tra due pericentri supera 2π.
 * ua < ub sono i reciproci delle distanze estreme. Si integra solo l'eccesso: per i pianeti è un decimilionesimo di giro.
 */
export function advance(ua: number, ub: number): number {
  const mid = (ua + ub) / 2
  const amp = (ub - ua) / 2
  return 2 * simpson((q) => Math.expm1(-0.5 * Math.log1p(-2 * (ua + ub + mid + amp * Math.sin(q)))), -Math.PI / 2, Math.PI / 2)
}

/** Orbita con semiasse a ed eccentricità e intorno a una massa con GM/c² = rg (stessa unità di a). */
export const orbitAdvance = (rg: number, a: number, e: number) => advance(rg / (a * (1 + e)), rg / (a * (1 - e)))
/** Prima approssimazione, 6πGM/c²a(1-e²). */
export const einsteinAdvance = (rg: number, a: number, e: number) => (6 * Math.PI * rg) / (a * (1 - e * e))

/** Deflessione della luce, in radianti, per distanza minima r in unità di GM/c² (maggiore di 3). */
export function deflection(r: number): number {
  const h = 2 / r
  return 2 * simpson((q) => { const x = Math.sin(q); return 1 / Math.sqrt(1 - (h * (1 + x + x * x)) / (1 + x)) - 1 }, 0, Math.PI / 2, 2000)
}

/** Parametro d'impatto critico: sotto questo valore la luce cade nel buco nero. */
export const CRITICAL_B = 3 * Math.sqrt(3)

export type Body = 'particella' | 'luce'
export type Fate = 'legata' | 'cade' | 'sfugge'
export interface Path {
  r: Float64Array
  phi: Float64Array
  tau: Float64Array
  fate: Fate
  /** Errore relativo massimo sulla legge di conservazione dell'energia. */
  drift: number
}

/** Energia al quadrato lungo il moto: (dr/dτ)² + V(r). Per la luce manca il termine di massa. */
export const potential = (body: Body, L: number, r: number) => (1 - 2 / r) * ((body === 'luce' ? 0 : 1) + (L * L) / (r * r))

/**
 * Geodetica nel piano equatoriale, con Runge-Kutta del quarto ordine nel tempo proprio (parametro affine per la luce).
 * r'' = -m/r² + L²/r³ - 3L²/r⁴: i primi due termini sono Newton, il terzo è la relatività.
 */
export function geodesic(body: Body, r0: number, v0: number, L: number, limits: { far: number; turns: number; steps?: number }): Path {
  const m = body === 'luce' ? 0 : 1
  const acc = (r: number) => -m / (r * r) + (L * L) / r ** 3 - (3 * L * L) / r ** 4
  let [r, v, phi, tau] = [r0, v0, 0, 0]
  const E2 = v * v + potential(body, L, r)
  const out = { r: [r], phi: [phi], tau: [tau] }
  let fate: Fate = 'legata'
  let drift = 0
  for (let i = 0; i < (limits.steps ?? 60000); i++) {
    const h = 0.012 * r * Math.min(1, Math.sqrt(r) / 3)
    const k1r = v, k1v = acc(r), k1p = L / (r * r)
    const r2 = r + (h * k1r) / 2, k2r = v + (h * k1v) / 2, k2v = acc(r2), k2p = L / (r2 * r2)
    const r3 = r + (h * k2r) / 2, k3r = v + (h * k2v) / 2, k3v = acc(r3), k3p = L / (r3 * r3)
    const r4 = r + h * k3r, k4r = v + h * k3v, k4v = acc(r4), k4p = L / (r4 * r4)
    r += (h * (k1r + 2 * k2r + 2 * k3r + k4r)) / 6
    v += (h * (k1v + 2 * k2v + 2 * k3v + k4v)) / 6
    phi += (h * (k1p + 2 * k2p + 2 * k3p + k4p)) / 6
    tau += h
    if (r <= 2) { fate = 'cade'; out.r.push(2); out.phi.push(phi); out.tau.push(tau); break }
    drift = Math.max(drift, Math.abs(v * v + potential(body, L, r) - E2) / Math.max(E2, 1e-9))
    out.r.push(r); out.phi.push(phi); out.tau.push(tau)
    if (r > limits.far && v > 0) { fate = 'sfugge'; break }
    if (phi > limits.turns * 2 * Math.PI) break
  }
  return { r: Float64Array.from(out.r), phi: Float64Array.from(out.phi), tau: Float64Array.from(out.tau), fate, drift }
}

/** Lancio da r0 con velocità radiale nulla: l'altro estremo dell'orbita, se esiste, e l'avanzamento per giro. */
export function boundOrbit(r0: number, L: number): { near: number; far: number; advance: number } | null {
  // u = 1/r0 è una radice della cubica (du/dφ)² = 2u³ - u² + 2u/L² + cost: restano due radici di un'equazione di secondo grado
  const u1 = 1 / r0
  const sum = 0.5 - u1
  const product = 1 / (L * L) - u1 * sum
  const disc = sum * sum - 4 * product
  if (disc < 0) return null
  const lo = (sum - Math.sqrt(disc)) / 2
  const hi = (sum + Math.sqrt(disc)) / 2
  // servono due radici positive che racchiudono il moto, con la terza più grande di entrambe
  const other = u1 < hi ? lo : NaN
  if (!(other > 0) || Math.abs(hi - Math.max(u1, other)) < 1e-9) return null
  const [ua, ub] = [Math.min(u1, other), Math.max(u1, other)]
  return { near: 1 / ub, far: 1 / ua, advance: advance(ua, ub) }
}

/** Altezza della superficie che ha la stessa geometria del piano equatoriale (paraboloide di Flamm). */
export const flamm = (r: number) => Math.sqrt(8 * Math.max(0, r - 2))

export interface Planet { name: string; a: number; e: number; days: number; rg: number; observed: string }
export const ORBITS: Planet[] = [
  { name: 'Mercurio', a: 57.909e9, e: 0.20563, days: 87.969, rg: SUN_RG, observed: '43″ per secolo' },
  { name: 'Venere', a: 108.21e9, e: 0.00677, days: 224.701, rg: SUN_RG, observed: '' },
  { name: 'Terra', a: 149.598e9, e: 0.01671, days: 365.256, rg: SUN_RG, observed: '' },
  { name: 'Marte', a: 227.956e9, e: 0.0934, days: 686.98, rg: SUN_RG, observed: '' },
  { name: 'Stella S2, attorno a Sagittarius A*', a: 1.542e14, e: 0.8846, days: 5862, rg: 4.3e6 * SUN_RG, observed: 'circa 12′ per orbita' },
]
