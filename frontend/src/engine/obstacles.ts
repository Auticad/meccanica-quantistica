import { kinetic } from './constants.ts'
import { groupVelocity, Packet } from './packet.ts'
import { transmission } from './potentials.ts'

export type ObstacleKind = 'barriera' | 'doppia' | 'gradino'

const K = kinetic()
const N = 2048
/**
 * Passo della griglia in nm: le larghezze ammesse (multipli di 0,1 nm) ne sono multipli esatti.
 * Con dt = 0,02 fs il massimo numero d'onda (π/DX) resta sotto 2πħ/(k·dt): oltre, lo schema crea increspature false.
 */
const DX = 0.05
const START = -20
const EDGE = 1e-10 // assorbe gli arrotondamenti nella posizione dei bordi

export interface Obstacle {
  potential: (x: number) => number
  /** Probabilità di passare per una particella di energia E. */
  transmission: (E: number) => number
  /** Tratti occupati dall'ostacolo, nm. */
  parts: [number, number][]
  end: number
}

/** Ostacolo che inizia in x = 0: d è lo spessore di ogni barriera, gap la distanza tra le due. */
export function obstacle(kind: ObstacleKind, V0: number, d: number, gap: number): Obstacle {
  const parts: [number, number][] = kind === 'gradino' ? [[0, Infinity]] : kind === 'barriera' ? [[0, d]] : [[0, d], [d + gap, 2 * d + gap]]
  const potential = (x: number) => (parts.some(([a, b]) => x > a - EDGE && x < b - EDGE) ? V0 : 0)
  const end = kind === 'gradino' ? 0 : parts.at(-1)![1]
  return { potential, parts, end, transmission: (E) => transmission(E, potential, 0, end, K, Math.max(1, Math.round(end / DX))) }
}

/** Pacchetto lanciato da sinistra, con la probabilità di passare attesa alla fine e la durata della simulazione. */
export function launch(o: Obstacle, energy: number) {
  const packet = new Packet({ width: N * DX, n: N, x0: START, sigma: 2.5, energy, potential: o.potential })
  const s = packet.spectrum()
  let expected = 0
  for (let i = 0; i < N; i++) if (s.k[i] > 0 && s.p[i] > 1e-10) expected += s.p[i] * o.transmission(K * s.k[i] ** 2)
  return { packet, expected, duration: 43 / groupVelocity(energy) }
}
