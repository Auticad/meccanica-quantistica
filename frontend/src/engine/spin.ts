type V3 = [number, number, number]
export type Keep = 'su' | 'giù' | 'entrambi'
export interface Magnet { angle: number; keep: Keep }
export interface Beam { fraction: number; bloch: V3 }

const axis = (deg: number): V3 => [Math.sin((deg * Math.PI) / 180), 0, Math.cos((deg * Math.PI) / 180)]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** Probabilità di finire in alto per un fascio con un certo vettore di Bloch. */
export const up = (bloch: V3, angle: number) => (1 + dot(bloch, axis(angle))) / 2

/** Fascio non polarizzato attraverso magneti in fila. "entrambi" riunisce i due rami senza guardare: lo stato non cambia. */
export function sequence(magnets: Magnet[]): Beam[] {
  const out: Beam[] = [{ fraction: 1, bloch: [0, 0, 0] }]
  for (const m of magnets) {
    const b = out.at(-1)!
    if (m.keep === 'entrambi') { out.push(b); continue }
    const p = up(b.bloch, m.angle), n = axis(m.angle), s = m.keep === 'su' ? 1 : -1
    out.push({ fraction: b.fraction * (s > 0 ? p : 1 - p), bloch: n.map((v) => v * s) as V3 })
  }
  return out
}

/** Rapporto giromagnetico diviso 2π, in hertz per tesla. */
export const NUCLEI = { protone: ['protone', 42.577478518e6], carbonio: ['carbonio 13', 10.7084e6], elettrone: ['elettrone', 28.02495142e9] } as const
export type Nucleus = keyof typeof NUCLEI

/** Formula di Rabi: probabilità di ribaltare lo spin. Frequenze in hertz, tempo in secondi. */
export function rabi(drive: number, detuning: number, t: number): number {
  const w = Math.hypot(drive, detuning)
  return w ? (drive / w) ** 2 * Math.sin(Math.PI * w * t) ** 2 : 0
}

/** Moto del vettore di Bloch nel riferimento che ruota con il campo oscillante: rotazione attorno a (drive, 0, detuning). */
export function precess(drive: number, detuning: number, time: number, points = 200): V3[] {
  const w = Math.hypot(drive, detuning) || 1e-12, n: V3 = [drive / w, 0, detuning / w]
  return Array.from({ length: points }, (_, i) => {
    const a = (2 * Math.PI * w * time * i) / (points - 1), c = Math.cos(a), s = Math.sin(a)
    // formula di Rodrigues applicata a (0, 0, 1)
    return [n[0] * n[2] * (1 - c), -n[0] * s, c + n[2] * n[2] * (1 - c)]
  })
}
