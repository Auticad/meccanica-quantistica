/** Metodo di Hückel: elettroni π di molecole piane. Energie in unità di |β| rispetto ad α: positivo = legante. */
export interface Pi { name: string; atoms: [number, number][]; bonds: [number, number][]; electrons: number }

const ring = (n: number, r = 1 / (2 * Math.sin(Math.PI / n)), turn = Math.PI / 2): [number, number][] => Array.from({ length: n }, (_, i) => [r * Math.cos(turn + (2 * Math.PI * i) / n), r * Math.sin(turn + (2 * Math.PI * i) / n)])
const zigzag = (n: number): [number, number][] => Array.from({ length: n }, (_, i) => [(i - (n - 1) / 2) * 0.87, i % 2 ? 0.25 : -0.25])
const chain = (n: number): [number, number][] => Array.from({ length: n - 1 }, (_, i) => [i, i + 1])
const loop = (n: number): [number, number][] => [...chain(n), [n - 1, 0]]
const H = Math.sqrt(3) / 2

export const MOLECULES = {
  etilene: { name: 'Etilene', atoms: [[-0.5, 0], [0.5, 0]], bonds: chain(2), electrons: 2 },
  butadiene: { name: 'Butadiene', atoms: zigzag(4), bonds: chain(4), electrons: 4 },
  esatriene: { name: 'Esatriene', atoms: zigzag(6), bonds: chain(6), electrons: 6 },
  ciclobutadiene: { name: 'Ciclobutadiene', atoms: ring(4, undefined, Math.PI / 4), bonds: loop(4), electrons: 4 },
  benzene: { name: 'Benzene', atoms: ring(6), bonds: loop(6), electrons: 6 },
  naftalene: { name: 'Naftalene', atoms: [[0, 0.5], [H, 1], [2 * H, 0.5], [2 * H, -0.5], [H, -1], [0, -0.5], [-H, -1], [-2 * H, -0.5], [-2 * H, 0.5], [-H, 1]], bonds: [...loop(10), [0, 5]], electrons: 10 },
} satisfies Record<string, Pi>
export type Molecule = keyof typeof MOLECULES

/** Autovalori e autovettori di una matrice simmetrica con il metodo di Jacobi, dal più grande al più piccolo. */
export function eigen(a: number[][]): { value: number; vector: number[] }[] {
  const n = a.length, m = a.map((r) => [...r]), v = a.map((_, i) => a.map((__, j) => +(i === j)))
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      off += m[p][q] ** 2
      if (Math.abs(m[p][q]) < 1e-14) continue
      const th = (m[q][q] - m[p][p]) / (2 * m[p][q]), t = (th < 0 ? -1 : 1) / (Math.abs(th) + Math.hypot(th, 1)), c = 1 / Math.hypot(t, 1), s = t * c
      for (let k = 0; k < n; k++) [m[k][p], m[k][q]] = [c * m[k][p] - s * m[k][q], s * m[k][p] + c * m[k][q]]
      for (let k = 0; k < n; k++) [m[p][k], m[q][k]] = [c * m[p][k] - s * m[q][k], s * m[p][k] + c * m[q][k]]
      for (let k = 0; k < n; k++) [v[k][p], v[k][q]] = [c * v[k][p] - s * v[k][q], s * v[k][p] + c * v[k][q]]
    }
    if (off < 1e-24) break
  }
  return m.map((r, i) => ({ value: r[i], vector: v.map((x) => x[i]) })).sort((x, y) => y.value - x.value)
}

export function huckel({ atoms, bonds, electrons }: Pi) {
  const h = atoms.map(() => atoms.map(() => 0))
  for (const [i, j] of bonds) h[i][j] = h[j][i] = 1
  const orbitals = eigen(h)
  // livelli di uguale energia si riempiono in modo equo: conta per ordini di legame ed elettroni spaiati
  const occupation = orbitals.map(() => 0)
  let left = electrons, open = 0
  for (let i = 0; i < orbitals.length && left > 0;) {
    let j = i
    while (j < orbitals.length && Math.abs(orbitals[j].value - orbitals[i].value) < 1e-9) j++
    const room = 2 * (j - i), put = Math.min(room, left)
    for (let k = i; k < j; k++) occupation[k] = put / (j - i)
    if (put < room) open = put <= j - i ? put : room - put
    left -= put; i = j
  }
  const energy = orbitals.reduce((s, o, i) => s + occupation[i] * o.value, 0)
  const order = bonds.map(([i, j]) => orbitals.reduce((s, o, k) => s + occupation[k] * o.vector[i] * o.vector[j], 0))
  return { orbitals, occupation, energy, delocalization: energy - electrons, order, unpaired: open }
}

/** Due orbitali con energie diverse: livelli e quota di elettrone sull'atomo più avido. Energie in eV. */
export function polarBond(difference: number, coupling: number) {
  const w = Math.hypot(difference / 2, coupling)
  const share = 0.5 * (1 + difference / 2 / w) // peso dell'atomo B, quello con l'energia più bassa, nel legante
  return { bonding: -w, anti: w, share, charge: 2 * share - 1, stabilization: 2 * (w - difference / 2) }
}
