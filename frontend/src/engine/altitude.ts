// Quanto corre il tempo in quota rispetto al livello del mare. Terra ferma e sferica: sul geoide la rotazione si compensa (vedi il capitolo).
import { C } from './relativity.ts'
export const GM_EARTH = 3.986004418e14, R_EARTH = 6.371e6, G0 = 9.80665
export const DAY = 86400, YEAR = 365.25 * DAY

/** Differenza relativa di ritmo tra un orologio a quota h2 e uno a quota h1 (m), con il potenziale esatto. */
export const rate = (h1: number, h2: number) => (GM_EARTH * (h2 - h1)) / (C * C * (R_EARTH + h1) * (R_EARTH + h2))
/** La stessa cosa con g costante: gh/c². */
export const rateFlat = (h1: number, h2: number) => (G0 * (h2 - h1)) / (C * C)
/** Differenza dalla metrica di Schwarzschild, senza approssimare la radice. */
export const rateExact = (h1: number, h2: number) => {
  const u = (h: number) => (2 * GM_EARTH) / (C * C * (R_EARTH + h))
  // (√(1−u2) − √(1−u1)) / √(1−u1), scritto in modo da non perdere cifre
  return (u(h1) - u(h2)) / (Math.sqrt(1 - u(h1)) * (Math.sqrt(1 - u(h1)) + Math.sqrt(1 - u(h2))))
}
/** Effetto della velocità, −v²/2c²: per confrontare un aereo con un rifugio. */
export const speedRate = (v: number) => (-v * v) / (2 * C * C)
/** Dislivello più piccolo che un orologio di incertezza relativa u può vedere, m. */
export const visibleHeight = (u: number) => (u * C * C) / G0
