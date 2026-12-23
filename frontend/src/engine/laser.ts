// Fisica dei laser: amplificazione, equazioni di bilancio, risonatori, fasci gaussiani, coerenza, impulsi. Unità SI.
export const C = 299792458
const H = 6.62607015e-34

/** Generatore pseudocasuale ripetibile. */
export function random(seed: number) {
  let a = seed >>> 0
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

export const COLUMNS = 60
export const ROWS = 12
/** Probabilità che un fotone interagisca con un atomo che incontra. */
export const PROBABILITY = 0.005

/**
 * Fotoni che attraversano un mezzo di atomi eccitati (con probabilità `excited`) o a riposo.
 * Un atomo eccitato può aggiungere un fotone identico, uno a riposo può assorbirlo. Ogni atomo agisce al massimo una volta.
 */
export function amplify(photons: number, excited: number, seed: number) {
  const rnd = random(seed)
  const before: boolean[] = [], after: boolean[] = [], count = [photons]
  let k = photons
  for (let c = 0; c < COLUMNS; c++) {
    for (let r = 0; r < ROWS; r++) {
      const up = rnd() < excited
      const hit = rnd() < 1 - (1 - PROBABILITY) ** k
      before.push(up)
      after.push(hit ? !up : up)
      if (hit) k += up ? 1 : -1
    }
    count.push(k)
  }
  return { count, before, after }
}
/** Crescita prevista quando i fotoni sono pochi e gli atomi non si esauriscono. */
export const smallSignal = (photons: number, excited: number, column: number) => photons * Math.exp(PROBABILITY * ROWS * (2 * excited - 1) * column)

/**
 * Laser a quattro livelli. x è l'inversione divisa per quella di soglia, q la potenza in unità della potenza di saturazione:
 * dx/dt = (r − x − xq)/τ,  dq/dt = (x − 1)q/τc + un'emissione spontanea minuscola che fa da innesco.
 */
export function rate({ pump, tau, cavity, time, x0 = 0, q0 = 1e-10, steps }: { pump: number; tau: number; cavity: number; time: number; x0?: number; q0?: number; steps?: number }) {
  const n = steps ?? Math.ceil(time / Math.min(cavity / (5 * Math.max(1, x0) ** 1.5), tau / 2000)), dt = time / n, every = Math.max(1, Math.floor(n / 3000))
  const t: number[] = [], x: number[] = [], q: number[] = []
  let [a, b, peak] = [x0, q0, 0]
  for (let i = 0; i <= n; i++) {
    if (i % every === 0) { t.push(i * dt); x.push(a); q.push(b) }
    peak = Math.max(peak, b)
    // punto medio per l'inversione, esponenziale per la luce: stabile anche quando q cresce di dieci ordini di grandezza
    const mid = a + ((pump - a - a * b) * dt) / (2 * tau)
    const next = b * Math.exp(((mid - 1) * dt) / cavity) + (1e-10 * mid * dt) / cavity
    const m = (b + next) / 2
    a = (a * (1 - ((1 + m) * dt) / (2 * tau)) + (pump * dt) / tau) / (1 + ((1 + m) * dt) / (2 * tau))
    b = next
  }
  return { t, x, q, peak }
}
/** Oscillazioni di rilassamento attorno al valore stazionario: pulsazione e smorzamento. */
export const relaxation = (r: number, tau: number, cavity: number) => {
  const damping = r / (2 * tau), w2 = (r - 1) / (tau * cavity) - damping ** 2
  return { omega: w2 > 0 ? Math.sqrt(w2) : 0, damping }
}
/** Impulso Q-switch da un'inversione iniziale r volte la soglia: picco e frazione di energia estratta. */
export function giantPulse(r: number, tau: number, cavity: number) {
  let left = 1 / r
  for (let i = 0; i < 200; i++) left = r * Math.exp(left - r)
  return { peak: (tau / cavity) * (r - 1 - Math.log(r)), extracted: (r - left) / r }
}

export interface Resonator { g1: number; g2: number; stable: boolean; waist: number; waistAt: number; w1: number; w2: number; rayleigh: number }
/** Risonatore con due specchi a distanza L. Raggio positivo se concavo, Infinity se piano. */
export function resonator(L: number, R1: number, R2: number, lambda: number): Resonator {
  const g1 = 1 - L / R1, g2 = 1 - L / R2, p = g1 * g2
  const s = g1 + g2 - 2 * p
  const stable = p > 1e-9 && p < 1 - 1e-9
  // caso confocale simmetrico (g1 = g2 = 0): sul bordo, ma con un modo ben definito
  if (Math.abs(g1) < 1e-9 && Math.abs(g2) < 1e-9) { const zr = L / 2, w = Math.sqrt((lambda * zr) / Math.PI); return { g1, g2, stable: true, waist: w, waistAt: L / 2, w1: w * Math.SQRT2, w2: w * Math.SQRT2, rayleigh: zr } }
  if (!stable) return { g1, g2, stable: false, waist: NaN, waistAt: NaN, w1: NaN, w2: NaN, rayleigh: NaN }
  const rayleigh = (L * Math.sqrt(p * (1 - p))) / Math.abs(s)
  const waist = Math.sqrt((lambda * rayleigh) / Math.PI), waistAt = (L * g2 * (1 - g1)) / s
  return { g1, g2, stable, waist, waistAt, w1: beam(waist, rayleigh, waistAt), w2: beam(waist, rayleigh, L - waistAt), rayleigh }
}
/** Raggio del fascio a distanza z dalla vita. */
export const beam = (w0: number, rayleigh: number, z: number) => w0 * Math.hypot(1, z / rayleigh)
/** Rimbalzi di un raggio parassiale: altezze sugli specchi, finché resta entro `edge`. */
export function bounces(L: number, R1: number, R2: number, y0: number, a0: number, edge: number, max = 60) {
  const out = [y0]
  let [y, a] = [y0, a0]
  for (let i = 0; i < max; i++) { y += L * a; out.push(y); if (Math.abs(y) > edge) break; a -= (2 * y) / (i % 2 ? R1 : R2) }
  return out
}
export const modeSpacing = (L: number) => C / (2 * L)
/** Tempo di vita del fotone in cavità e finezza, con le riflettività in potenza. */
export const photonLife = (L: number, R1: number, R2: number) => (2 * L) / (C * -Math.log(R1 * R2))
export const finesse = (R1: number, R2: number) => (Math.PI * (R1 * R2) ** 0.25) / (1 - Math.sqrt(R1 * R2))

export const rayleighRange = (w0: number, lambda: number, m2 = 1) => (Math.PI * w0 * w0) / (m2 * lambda)
/** Lente sottile a distanza d dopo la vita: nuova vita e sua posizione dopo la lente. */
export function lens(w0: number, lambda: number, m2: number, d: number, f: number) {
  const zr = rayleighRange(w0, lambda, m2), k = (f * f) / ((d - f) ** 2 + zr * zr)
  return { w0: w0 * Math.sqrt(k), at: f + (d - f) * k, rayleigh: zr * k }
}

/** Visibilità delle frange con uno spettro gaussiano largo `width` (Hz, a metà altezza), per una differenza di cammino. */
export const visibility = (path: number, width: number) => Math.exp(-((Math.PI * width * path / C) ** 2) / (4 * Math.LN2))
export const coherenceLength = (width: number) => Math.sqrt((2 * Math.LN2) / Math.PI) * C / width
/** Lo stesso per un laser che oscilla su più modi uguali, distanti `spacing`. */
export function modesVisibility(path: number, modes: number, spacing: number) {
  const a = (Math.PI * spacing * path) / C, s = Math.sin(a)
  return Math.abs(s) < 1e-9 ? 1 : Math.abs(Math.sin(modes * a) / (modes * s))
}

/** Intensità nel tempo di N modi equidistanti, media uguale a 1. Il tempo è in unità di un giro della cavità. */
export function modeSum(modes: number, locked: boolean, points: number, turns: number, seed = 7) {
  const rnd = random(seed), phase = Array.from({ length: modes }, () => (locked ? 0 : 2 * Math.PI * rnd()))
  const t: number[] = [], I: number[] = []
  for (let i = 0; i <= points; i++) {
    const s = -0.5 + (turns * i) / points
    let [re, im] = [0, 0]
    for (let k = 0; k < modes; k++) { const a = 2 * Math.PI * k * s + phase[k]; re += Math.cos(a); im += Math.sin(a) }
    t.push(s); I.push((re * re + im * im) / modes)
  }
  return { t, I }
}
/** Larghezza a metà altezza dell'impulso di N modi in fase, in frazioni di giro. */
export const lockedWidth = (modes: number) => { let [a, b] = [0, 1 / modes]; const f = (x: number) => (Math.sin(modes * Math.PI * x) / (modes * Math.sin(Math.PI * x))) ** 2; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (m === 0 || f(m) > 0.5) a = m; else b = m } return a + b }

/** Larghezza minima di riga di Schawlow e Townes, da potenza e tempo di vita in cavità. */
export const schawlowTownes = (lambda: number, power: number, life: number) => (Math.PI * H * (C / lambda) * (1 / (2 * Math.PI * life)) ** 2) / power
