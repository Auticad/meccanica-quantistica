// Sistema solare sulla rete: moto calcolato con Newton (distanze in unità astronomiche, tempo in anni), forma della rete a scopo illustrativo.
const { PI, sqrt, sin, cos, atan2 } = Math
const G = 6.6743e-11, C = 299792458, SUN_KG = 1.98841e30, AU = 1.495978707e11
export const GM = 4 * PI * PI

export interface Body { id: string; name: string; mass: number; radius: number; moons: number; color: [string, string]; size: number; a: number; e: number; L: number; peri: number; rate: number; satellites: number[] }
// Elementi orbitali: JPL, Approximate Positions of the Planets, tabella 1. Masse (10²⁴ kg), raggi (km) e lune: NASA, Planetary Fact Sheet.
const P = (id: string, name: string, mass: number, diameter: number, moons: number, color: [string, string], size: number, a: number, e: number, L: number, peri: number, rate: number, satellites: number[] = []): Body => ({ id, name, mass: mass * 1e24, radius: diameter / 2, moons, color, size, a, e, L, peri, rate, satellites })
export const SUN: Body = P('sole', 'Sole', 1988410, 1391400, 0, ['#fff3b0', '#f59f00'], 0.4, 0, 0, 0, 0, 0)
export const PLANETS: Body[] = [
  P('mercurio', 'Mercurio', 0.33, 4879, 0, ['#e9ecef', '#868e96'], 0.06, 0.38709927, 0.20563593, 252.2503235, 77.45779628, 149472.67411175),
  P('venere', 'Venere', 4.87, 12104, 0, ['#fff3bf', '#e8a200'], 0.085, 0.72333566, 0.00677672, 181.9790995, 131.60246718, 58517.81538729),
  P('terra', 'Terra', 5.97, 12756, 1, ['#a5d8ff', '#1864ab'], 0.09, 1.00000261, 0.01671123, 100.46457166, 102.93768193, 35999.37244981, [1]),
  P('marte', 'Marte', 0.642, 6792, 2, ['#ffc9b5', '#c92a2a'], 0.07, 1.52371034, 0.0933941, -4.55343205, -23.94362959, 19140.30268499, [0.6, 1]),
  P('giove', 'Giove', 1898, 142984, 95, ['#fff0dc', '#b9713a'], 0.2, 5.202887, 0.04838624, 34.39644051, 14.72847983, 3034.74612775, [0.55, 0.72, 0.95, 1.3]),
  P('saturno', 'Saturno', 568, 120536, 274, ['#fff4cf', '#c29a4b'], 0.17, 9.53667594, 0.05386179, 49.95424423, 92.59887831, 1222.49362201, [1.1, 1.45]),
  P('urano', 'Urano', 86.8, 51118, 28, ['#e3fafc', '#3bb3c3'], 0.13, 19.18916464, 0.04725744, 313.23810451, 170.9542763, 428.48202785, [0.8, 1.15]),
  P('nettuno', 'Nettuno', 102, 49528, 16, ['#bac8ff', '#3047c5'], 0.13, 30.06992276, 0.00859048, -55.12002969, 44.96476227, 218.45945325, [0.9]),
]

export interface State { x: number; y: number; vx: number; vy: number }
/** Posizione e velocità in una data (secoli dal 1° gennaio 2000), su orbite tutte nello stesso piano. */
export function start(b: Body, centuries: number): State {
  const rad = PI / 180, w = b.peri * rad, M = (((b.L + b.rate * centuries) * rad - w) % (2 * PI))
  let E = M; for (let i = 0; i < 30; i++) E -= (E - b.e * sin(E) - M) / (1 - b.e * cos(E))
  const q = sqrt(1 - b.e ** 2), X = b.a * (cos(E) - b.e), Y = b.a * q * sin(E), k = sqrt(GM / b.a) / (1 - b.e * cos(E)), U = -k * sin(E), V = k * q * cos(E)
  return { x: X * cos(w) - Y * sin(w), y: X * sin(w) + Y * cos(w), vx: U * cos(w) - V * sin(w), vy: U * sin(w) + V * cos(w) }
}
/** Un passo di Verlet attorno a un Sole di massa m (1 = quella vera). */
export function step(s: State, m: number, dt: number) {
  const pull = () => { const r2 = s.x * s.x + s.y * s.y + 1e-6, k = (-GM * m) / (r2 * sqrt(r2)); s.vx += (k * s.x * dt) / 2; s.vy += (k * s.y * dt) / 2 }
  pull(); s.x += s.vx * dt; s.y += s.vy * dt; pull()
}
export const energy = (s: State, m: number) => (s.vx ** 2 + s.vy ** 2) / 2 - (GM * m) / sqrt(s.x ** 2 + s.y ** 2)
export const YEAR_KMS = AU / 1000 / 3.15576e7

export const EDGE = 5.2
/** Dalla distanza vera a quella disegnata: Nettuno resta dentro la rete. */
export const shown = (r: number, real: boolean) => (real ? (r * 4.6) / 30.4 : 4.6 * (r / 30.4) ** 0.45)
export function place(s: State, real: boolean): [number, number] {
  const r = sqrt(s.x * s.x + s.y * s.y), k = shown(r, real), a = atan2(s.y, s.x)
  return [k * cos(a), k * sin(a)]
}
/** Una conca: profondità al centro e larghezza. Lontano va come 1/distanza, come il potenziale. */
export interface Well { x: number; y: number; depth: number; width: number }
export const wellAt = (w: Well, x: number, y: number) => (-w.depth * w.width) / sqrt((x - w.x) ** 2 + (y - w.y) ** 2 + w.width ** 2)
export const netHeight = (wells: Well[], x: number, y: number) => { let z = 0; for (const w of wells) z += wellAt(w, x, y); return z }
/** Profondità relativa a quella del Sole: vera oppure esagerata per vederla. */
export const share = (b: Body, real: boolean) => { const q = b.mass / SUN_KG; return real ? q : q ** 0.2 }

/** Di quanto rallenta un orologio in superficie rispetto a uno lontano, secondi all'anno. */
export const clockLoss = (b: Body, m = 1) => (1 - sqrt(Math.max(0, 1 - (2 * G * b.mass * m) / (b.radius * 1000 * C * C)))) * 3.15576e7
/** Quanto «scende» la vera superficie dello spazio (paraboloide di Flamm) tra due distanze dal Sole, m. */
export const flammDrop = (M: number, r1: number, r2: number) => { const rs = (2 * G * M) / C ** 2; return 2 * sqrt(rs) * (sqrt(r2 - rs) - sqrt(r1 - rs)) }
export { AU, SUN_KG }
