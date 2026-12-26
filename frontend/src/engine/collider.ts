// Fisica degli acceleratori in unità comode: energie in GeV, campi in tesla, lunghezze in metri.
export const MP = 0.93827209, ME = 0.00051099895, C = 299792458
const { PI, sqrt } = Math

/** Impulso (GeV/c) di una carica unitaria tenuta su un raggio R da un campo B. */
export const bendMomentum = (B: number, R: number) => 0.299792458 * B * R
export const fieldFor = (p: number, R: number) => p / (0.299792458 * R)
/** Energia disponibile per creare particelle: due fasci uguali, oppure un fascio contro un protone fermo. */
export const collider = (E: number) => 2 * E
export const fixedTarget = (E: number, target = MP) => sqrt(2 * E * target + target * target + MP * MP)
export const equivalentBeam = (rootS: number) => (rootS * rootS - 2 * MP * MP) / (2 * MP)
export const lorentz = (E: number, m = MP) => E / m
/** Quanto manca alla velocità della luce, m/s. */
export const speedGap = (E: number, m = MP) => { const g = lorentz(E, m); return C * (1 / (g * g)) / (1 + sqrt(1 - 1 / (g * g))) }
/** Energia persa per giro in luce di sincrotrone, GeV. */
export const synchrotron = (E: number, R: number, m = MP) => { const alpha = 1 / 137.035999, hc = 1.973269804e-16; return ((4 * PI * alpha * hc) / 3) * (E / m) ** 4 / R }
export const LHC = { ring: 26659, radius: 2803.95, field: 7.73, energy: 6800, bunches: 2500, protons: 1.6e11 }

// --- la risonanza Z e il numero di famiglie di neutrini
export const Z = { mass: 91.1876, lepton: 0.0839, hadrons: 1.7444, neutrino: 0.1672 }
/** Larghezza totale per un dato numero di neutrini leggeri, GeV. */
export const zWidth = (n: number) => Z.hadrons + 3 * Z.lepton + n * Z.neutrino
/** Sezione d'urto e⁺e⁻ → adroni in nanobarn, senza radiazione emessa prima dell'urto. */
export function zPeak(E: number, n: number) {
  const s = E * E, G = zWidth(n), M2 = Z.mass ** 2
  return ((12 * PI * Z.lepton * Z.hadrons) / M2) * (s / ((s - M2) ** 2 + (s * s * G * G) / M2)) * 0.3893794e6
}
/** Punti di misura inventati attorno alla curva con tre famiglie: servono solo al confronto. */
export const Z_ENERGIES = [88.2, 89.2, 89.9, 90.6, 91.2, 91.8, 92.5, 93.2, 94.2]

// --- un picco sopra un fondo: come si riconosce una particella
export const BUMP = { from: 105, to: 160, bins: 55, mass: 125.1, sigma: 1.7 }
/** Eventi attesi per intervallo: fondo che scende e segnale a campana. lumi in fb⁻¹, scala simile a H → γγ. */
export function expected(lumi: number, strength: number) {
  const w = (BUMP.to - BUMP.from) / BUMP.bins, out: { m: number; b: number; s: number }[] = []
  for (let i = 0; i < BUMP.bins; i++) {
    const m = BUMP.from + (i + 0.5) * w
    out.push({ m, b: 118 * lumi * w * Math.exp(-(m - 105) / 26) , s: (strength * 21 * lumi * w * Math.exp(-((m - BUMP.mass) ** 2) / (2 * BUMP.sigma ** 2))) / (BUMP.sigma * sqrt(2 * PI)) })
  }
  return out
}
/** Significatività dal rapporto di verosimiglianza, sommata sugli intervalli (formula di Asimov). */
export const significance = (e: { b: number; s: number }[]) => sqrt(2 * e.reduce((t, { b, s }) => t + (b + s) * Math.log(1 + s / b) - s, 0))
/** La stessa misura sui conteggi osservati, con segno. */
export function observed(e: { b: number; s: number }[], n: number[]) {
  let q = 0, excess = 0
  e.forEach(({ b, s }, i) => { q += n[i] * Math.log(1 + s / b) - s; excess += ((n[i] - b) * s) / b })
  // forma migliore per la forza del segnale, un passo di Newton basta con molti eventi
  const info = e.reduce((t, { b, s }) => t + (s * s) / b, 0), mu = info ? excess / info : 0
  return { mu, z: Math.sign(mu) * Math.abs(mu) * sqrt(info), q }
}
/** Probabilità che il solo fondo dia una fluttuazione di almeno z sigma. */
export function pValue(z: number) { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = Math.exp((-z * z) / 2) / sqrt(2 * PI), p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z >= 0 ? p : 1 - p }
/** Generatore ripetibile: stesso seme, stessi eventi. */
export function seeded(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
export function sample(e: { b: number; s: number }[], seed: number) {
  const r = seeded(seed), normal = () => sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * PI * r())
  return e.map(({ b, s }) => Math.max(0, Math.round(b + s + sqrt(b + s) * normal())))
}
