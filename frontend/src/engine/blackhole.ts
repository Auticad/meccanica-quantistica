// Buchi neri: grandezze in unità SI per una massa data, e geometria in unità G = c = M = 1 (orizzonte senza rotazione a r = 2).
export const G = 6.6743e-11, C = 299792458, HBAR = 1.054571817e-34, K = 1.380649e-23, SUN = 1.98841e30, YEAR = 3.15576e7
const { PI, sqrt, cos, acos, cbrt, log } = Math

// --- grandezze di un buco nero senza rotazione

/** Raggio dell'orizzonte, m. */
export const radius = (M: number) => (2 * G * M) / C ** 2
/** Massa divisa per il volume di una sfera grande come l'orizzonte, kg/m³. */
export const density = (M: number) => M / ((4 / 3) * PI * radius(M) ** 3)
/** Differenza di accelerazione tra testa e piedi (2 m) alla distanza r, m/s². */
export const tide = (M: number, r = radius(M), height = 2) => (2 * G * M * height) / r ** 3
/** Temperatura di Hawking, K. */
export const temperature = (M: number) => (HBAR * C ** 3) / (8 * PI * G * M * K)
/** Tempo per evaporare del tutto, s. Conta solo la formula di corpo nero, senza le specie di particelle. */
export const lifetime = (M: number) => (5120 * PI * G ** 2 * M ** 3) / (HBAR * C ** 4)
export const massWithLifetime = (t: number) => cbrt((HBAR * C ** 4 * t) / (5120 * PI * G ** 2))
/** Potenza emessa, W. */
export const power = (M: number) => (HBAR * C ** 6) / (15360 * PI * G ** 2 * M ** 2)
/** Entropia di Bekenstein e Hawking divisa per la costante di Boltzmann. */
export const entropy = (M: number) => (4 * PI * G * M ** 2) / (HBAR * C)
/** Luminosità a cui la luce ferma la materia che cade, W (idrogeno). */
export const eddington = (M: number) => (4 * PI * G * M * 1.67262e-27 * C) / 6.65246e-29

// --- caduta radiale da fermo all'infinito

/** Tempo dell'orologio di chi cade, dal raggio r fino al centro. */
export const fallTime = (r: number) => (2 / 3) * sqrt(r ** 3 / 2)
/** Tempo di Schwarzschild a cui chi cade passa per r > 2 (origine arbitraria). */
export const farTime = (r: number) => { const s = sqrt(r / 2); return -2 * ((2 / 3) * s ** 3 + 2 * s) + 2 * log((s + 1) / (s - 1)) }
/** Quando la luce partita da r arriva a chi guarda da lontano (stessa origine). */
export const seenTime = (r: number) => farTime(r) - r - 2 * log(r / 2 - 1)
/** Frequenza ricevuta da lontano divisa per quella emessa, per luce diretta verso l'esterno. */
export const seenFrequency = (r: number) => 1 - sqrt(2 / r)

// --- rotazione (Kerr), a = Jc/GM² tra 0 e 1

export const horizon = (a: number) => 1 + sqrt(1 - a * a)
/** Bordo dell'ergosfera all'angolo theta dal polo. */
export const ergosphere = (a: number, theta: number) => 1 + sqrt(1 - (a * cos(theta)) ** 2)
/** Ultima orbita circolare stabile: way = 1 nel verso della rotazione, −1 contrario. */
export function isco(a: number, way: 1 | -1 = 1): number {
  const z1 = 1 + cbrt(1 - a * a) * (cbrt(1 + a) + cbrt(1 - a)), z2 = sqrt(3 * a * a + z1 * z1)
  return 3 + z2 - way * sqrt((3 - z1) * (3 + z1 + 2 * z2))
}
export const photonOrbit = (a: number, way: 1 | -1 = 1) => 2 * (1 + cos((2 / 3) * acos(-way * a)))
/** Quota di energia di riposo liberata da ciò che scende fino all'ultima orbita stabile. */
export const efficiency = (a: number, way: 1 | -1 = 1) => 1 - sqrt(1 - 2 / (3 * isco(a, way)))
/** Velocità angolare con cui lo spazio trascina all'equatore. */
export const dragging = (a: number, r: number) => (2 * a) / (r ** 3 + a * a * r + 2 * a * a)
/** Quota massima di energia di rotazione estraibile. */
export const rotational = (a: number) => 1 - sqrt((1 + sqrt(1 - a * a)) / 2)

// --- raggi di luce per l'immagine

type V = [number, number, number]
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const len = (a: V) => Math.hypot(...a)
/** Passo di integrazione: lo usa anche il programma che disegna l'immagine sulla scheda grafica. */
export const STEP = { scale: 0.06, count: 420, far: 60 }
/**
 * Segue un raggio nello spazio di Schwarzschild. La traiettoria coincide con quella di un punto sottoposto
 * all'accelerazione −3h²x/r⁵, con h momento angolare: è u'' = 3u² − u scritta in tre dimensioni.
 */
export function trace(from: V, direction: V): { fate: 'cade' | 'sfugge'; closest: number; direction: V; turn: number } {
  const n = len(direction)
  let p: V = [...from], v = direction.map((x) => x / n) as V, closest = len(p), turn = 0
  const h2 = len(cross(p, v)) ** 2
  const acc = (q: V) => { const r = len(q), k = (-3 * h2) / r ** 5; return q.map((x) => x * k) as V }
  for (let i = 0; i < 20000; i++) {
    const r = len(p)
    if (r < 2) return { fate: 'cade', closest: 2, direction: v, turn }
    if (r > STEP.far && p[0] * v[0] + p[1] * v[1] + p[2] * v[2] > 0) break
    const dt = STEP.scale * r, a = acc(p)
    const half = v.map((x, j) => x + (a[j] * dt) / 2) as V, next = p.map((x, j) => x + half[j] * dt) as V, b = acc(next)
    turn += Math.atan2(len(cross(p, next)), p[0] * next[0] + p[1] * next[1] + p[2] * next[2])
    p = next; v = half.map((x, j) => x + (b[j] * dt) / 2) as V
    closest = Math.min(closest, len(p))
  }
  return { fate: 'sfugge', closest, direction: v, turn }
}

/** Rapporto tra frequenza vista ed emessa dal gas di un disco in orbita a r; b = momento angolare del raggio lungo l'asse. */
export const diskShift = (r: number, b: number) => sqrt(1 - 3 / r) / (1 - b * r ** -1.5)

// --- onde gravitazionali: avvicinamento newtoniano, poi vibrazione finale

/** Fusione di due buchi neri senza rotazione propria. Masse in kg. */
export function merger(m1: number, m2: number) {
  const M = m1 + m2, nu = (m1 * m2) / M ** 2, chirp = nu ** 0.6 * M
  // formule ricavate da simulazioni numeriche: Rezzolla e altri 2008, Barausse e altri 2012, Berti e altri 2006
  const spin = 2 * sqrt(3) * nu - 3.871 * nu ** 2 + 4.028 * nu ** 3
  const e0 = sqrt(8 / 9), radiated = (1 - e0) * nu + 4 * nu ** 2 * (4 * 0.04827 + e0 - 1)
  const final = M * (1 - radiated)
  const ring = (C ** 3 / (2 * PI * G * final)) * (1.5251 - 1.1568 * (1 - spin) ** 0.1292), quality = 0.7 + 1.4187 * (1 - spin) ** -0.499
  return { chirp, spin, radiated: radiated * M, final, ring, damping: quality / (PI * ring) }
}
/** Frequenza dell'onda quando manca un tempo tau alla fusione. */
export const chirpFrequency = (chirp: number, tau: number) => (1 / PI) * (5 / (256 * tau)) ** 0.375 * ((G * chirp) / C ** 3) ** -0.625
export const timeToMerger = (chirp: number, f: number) => (5 / 256) * (PI * f) ** (-8 / 3) * ((G * chirp) / C ** 3) ** (-5 / 3)
/** Ampiezza dell'onda per una coppia vista di fronte alla distanza D, m. */
export const strain = (chirp: number, f: number, D: number) => (4 / D) * ((G * chirp) / C ** 2) ** (5 / 3) * ((PI * f) / C) ** (2 / 3)

/** Segnale campionato: tempo 0 alla fusione. */
export function waveform(m1: number, m2: number, D: number, from: number, rate: number) {
  const b = merger(m1, m2), end = 0.55 * b.ring, tEnd = timeToMerger(b.chirp, end), start = timeToMerger(b.chirp, from)
  const t: number[] = [], h: number[] = [], f: number[] = []
  const phase = (tau: number) => -2 * ((5 * G * b.chirp) / C ** 3) ** -0.625 * tau ** 0.625
  for (let i = 0; i * (1 / rate) < start - tEnd; i++) {
    const tau = start - i / rate, now = chirpFrequency(b.chirp, tau)
    t.push(tEnd - tau); f.push(now); h.push(strain(b.chirp, now, D) * cos(phase(tau)))
  }
  // la frequenza sale con continuità fino a quella della vibrazione, che poi si spegne
  let ph = phase(tEnd); const top = strain(b.chirp, end, D), last = 8 * b.damping
  for (let i = 0; i / rate < last; i++) {
    const s = i / rate, now = b.ring - (b.ring - end) * Math.exp(-s / (0.5 * b.damping))
    ph += (2 * PI * now) / rate; t.push(s); f.push(now); h.push(top * (1 + s / b.damping) * Math.exp(-s / b.damping) * cos(ph))
  }
  return { t, h, f, ...b }
}
