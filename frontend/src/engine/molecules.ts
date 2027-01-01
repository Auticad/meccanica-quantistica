// Molecole comuni: geometrie sperimentali di uso corrente (NIST CCCBDB), momenti di dipolo in debye, e reazioni semplici.
import { atom, ENERGY } from './bonds.ts'

export type V3 = [number, number, number]
/** Riga di matrice Z: elemento, atomo a cui è legato, distanza (Å), atomo dell'angolo, angolo, atomo del diedro, diedro (gradi). */
type Row = [string, number?, number?, number?, number?, number?, number?]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => { const n = Math.hypot(...a); return [a[0] / n, a[1] / n, a[2] / n] }
export const distance = (a: V3, b: V3) => Math.hypot(...sub(a, b))
export const angle = (a: V3, centre: V3, b: V3) => (Math.acos(dot(unit(sub(a, centre)), unit(sub(b, centre)))) * 180) / Math.PI
const rad = Math.PI / 180

/** Dalle coordinate interne a quelle cartesiane. */
export function place(rows: Row[]): V3[] {
  const p: V3[] = []
  rows.forEach(([, a, r, b, th, c, phi], i) => {
    if (i === 0) p.push([0, 0, 0])
    else if (i === 1) p.push([r!, 0, 0])
    else {
      const A = p[a!], B = p[b!], bc = unit(sub(A, B))
      // senza terzo riferimento il piano è quello xy
      const n = c === undefined ? ([0, 0, 1] as V3) : unit(cross(sub(B, p[c]), bc)), m = cross(n, bc), t = th! * rad, f = (phi ?? 0) * rad
      const d: V3 = [-r! * Math.cos(t), r! * Math.sin(t) * Math.cos(f), r! * Math.sin(t) * Math.sin(f)]
      p.push([A[0] + d[0] * bc[0] + d[1] * m[0] + d[2] * n[0], A[1] + d[0] * bc[1] + d[1] * m[1] + d[2] * n[1], A[2] + d[0] * bc[2] + d[1] * m[2] + d[2] * n[2]])
    }
  })
  return p
}

export interface Molecule { id: string; formula: string; name: string; atoms: { el: string; at: V3 }[]; bonds: [number, number, number][]; shape: string; angles: string; dipole: number; why: string; where: string }
const line = (els: string[], xs: number[]) => els.map((el, i) => ({ el, at: [xs[i], 0, 0] as V3 }))
const fromZ = (rows: Row[]) => place(rows).map((at, i) => ({ el: rows[i][0], at }))
const ring = Array.from({ length: 6 }, (_, i) => [Math.cos((i * Math.PI) / 3), Math.sin((i * Math.PI) / 3)])
const star = (a: number): Row[] => [['N'], ['H', 0, 1.012], ['H', 0, 1.012, 1, a], ['H', 0, 1.012, 1, a, 2, (Math.acos((Math.cos(a * rad) - Math.cos(a * rad) ** 2) / Math.sin(a * rad) ** 2) * 180) / Math.PI]]

export const MOLECULES: Molecule[] = []
const add = (m: Molecule) => { const c = m.atoms.reduce((s, a) => [s[0] + a.at[0], s[1] + a.at[1], s[2] + a.at[2]] as V3, [0, 0, 0] as V3).map((v) => v / m.atoms.length) as V3; MOLECULES.push({ ...m, atoms: m.atoms.map((a) => ({ el: a.el, at: sub(a.at, c) })) }) }

add({ id: 'h2', formula: 'H₂', name: 'idrogeno', atoms: line(['H', 'H'], [0, 0.741]), bonds: [[0, 1, 1]], shape: 'lineare', angles: 'H–H 0,741 Å', dipole: 0, why: 'Due atomi stanno sempre su una retta. Sono uguali: nessuna carica spostata.', where: 'Il gas più leggero; carburante dei razzi e delle celle a combustibile.' })
add({ id: 'o2', formula: 'O₂', name: 'ossigeno', atoms: line(['O', 'O'], [0, 1.208]), bonds: [[0, 1, 2]], shape: 'lineare', angles: 'O=O 1,208 Å', dipole: 0, why: 'Doppio legame. Due elettroni restano spaiati: l’ossigeno liquido si attacca a una calamita.', where: 'Il 21% dell’aria.' })
add({ id: 'n2', formula: 'N₂', name: 'azoto', atoms: line(['N', 'N'], [0, 1.098]), bonds: [[0, 1, 3]], shape: 'lineare', angles: 'N≡N 1,098 Å', dipole: 0, why: 'Triplo legame, tra i più forti che esistano: per questo l’azoto dell’aria reagisce a fatica.', where: 'Il 78% dell’aria.' })
add({ id: 'hcl', formula: 'HCl', name: 'cloruro di idrogeno', atoms: line(['H', 'Cl'], [0, 1.275]), bonds: [[0, 1, 1]], shape: 'lineare', angles: 'H–Cl 1,275 Å', dipole: 1.08, why: 'Il cloro attira gli elettroni più dell’idrogeno: la molecola ha un lato negativo e uno positivo.', where: 'Sciolto in acqua è l’acido cloridrico, presente anche nello stomaco.' })
add({ id: 'co', formula: 'CO', name: 'monossido di carbonio', atoms: line(['C', 'O'], [0, 1.128]), bonds: [[0, 1, 3]], shape: 'lineare', angles: 'C≡O 1,128 Å', dipole: 0.11, why: 'Triplo legame, il più forte in una molecola neutra. Il dipolo è quasi nullo, nonostante la differenza di elettronegatività.', where: 'Gas velenoso delle combustioni incomplete.' })
add({ id: 'nacl', formula: 'NaCl', name: 'cloruro di sodio, coppia isolata', atoms: line(['Na', 'Cl'], [0, 2.361]), bonds: [[0, 1, 1]], shape: 'lineare', angles: 'Na–Cl 2,361 Å nel vapore', dipole: 9, why: 'Legame ionico: un elettrone è passato dal sodio al cloro. Il dipolo è enorme. Nel sale solido non ci sono coppie: ogni ione ha sei vicini.', where: 'Il sale da cucina; la coppia isolata esiste solo nel vapore, sopra i 1400 °C.' })
add({ id: 'h2o', formula: 'H₂O', name: 'acqua', atoms: fromZ([['O'], ['H', 0, 0.958], ['H', 0, 0.958, 1, 104.45]]), bonds: [[0, 1, 1], [0, 2, 1]], shape: 'piegata', angles: 'H–O–H 104,45°, O–H 0,958 Å', dipole: 1.85, why: 'Attorno all’ossigeno ci sono 4 zone di elettroni: 2 legami e 2 coppie solitarie. Si dispongono a tetraedro; le coppie solitarie spingono di più e stringono l’angolo da 109,5° a 104,5°.', where: 'Per la forma piegata è polare: scioglie i sali e forma legami a idrogeno.' })
add({ id: 'co2', formula: 'CO₂', name: 'anidride carbonica', atoms: line(['O', 'C', 'O'], [-1.16, 0, 1.16]), bonds: [[0, 1, 2], [1, 2, 2]], shape: 'lineare', angles: 'O=C=O 180°, C=O 1,160 Å', dipole: 0, why: 'Attorno al carbonio ci sono 2 zone di elettroni, ai lati opposti. I due legami sono polari, ma uguali e contrari: la molecola nel complesso non lo è.', where: 'Respirazione, combustioni, bibite gassate; assorbe l’infrarosso perché vibrando si piega.' })
add({ id: 'nh3', formula: 'NH₃', name: 'ammoniaca', atoms: fromZ(star(106.67)), bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], shape: 'piramide a base triangolare', angles: 'H–N–H 106,7°, N–H 1,012 Å', dipole: 1.47, why: 'Quattro zone di elettroni attorno all’azoto: 3 legami e 1 coppia solitaria, che occupa la punta del tetraedro.', where: 'Fertilizzanti e detergenti.' })
add({ id: 'ch4', formula: 'CH₄', name: 'metano', atoms: fromZ([['C'], ['H', 0, 1.087], ['H', 0, 1.087, 1, 109.471], ['H', 0, 1.087, 1, 109.471, 2, 120], ['H', 0, 1.087, 1, 109.471, 2, -120]]), bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], shape: 'tetraedro', angles: 'H–C–H 109,47°, C–H 1,087 Å', dipole: 0, why: 'Quattro legami uguali e nessuna coppia solitaria: si allontanano il più possibile, ai vertici di un tetraedro.', where: 'Il gas di casa.' })
add({ id: 'o3', formula: 'O₃', name: 'ozono', atoms: fromZ([['O'], ['O', 0, 1.278], ['O', 0, 1.278, 1, 116.8]]), bonds: [[0, 1, 1.5], [0, 2, 1.5]], shape: 'piegata', angles: 'O–O–O 116,8°, O–O 1,278 Å', dipole: 0.53, why: 'Tre zone di elettroni attorno all’atomo centrale: 2 legami e 1 coppia solitaria. I due legami sono uguali, a metà tra singolo e doppio.', where: 'In alta atmosfera ferma l’ultravioletto; al suolo è un inquinante.' })
add({ id: 'so2', formula: 'SO₂', name: 'anidride solforosa', atoms: fromZ([['S'], ['O', 0, 1.431], ['O', 0, 1.431, 1, 119.3]]), bonds: [[0, 1, 2], [0, 2, 2]], shape: 'piegata', angles: 'O–S–O 119,3°, S–O 1,431 Å', dipole: 1.63, why: 'Come l’ozono: 3 zone di elettroni attorno allo zolfo, una è una coppia solitaria.', where: 'Vulcani e combustione del carbone; conservante del vino (solfiti).' })
add({ id: 'h2s', formula: 'H₂S', name: 'solfuro di idrogeno', atoms: fromZ([['S'], ['H', 0, 1.336], ['H', 0, 1.336, 1, 92.1]]), bonds: [[0, 1, 1], [0, 2, 1]], shape: 'piegata', angles: 'H–S–H 92,1°, S–H 1,336 Å', dipole: 0.97, why: 'Stessa struttura dell’acqua, ma l’angolo è quasi retto: lo zolfo è più grande e usa orbitali p quasi puri.', where: 'Odore di uova marce. Bolle a −60 °C: niente legami a idrogeno efficaci.' })
add({ id: 'c2h4', formula: 'C₂H₄', name: 'etilene', atoms: fromZ([['C'], ['C', 0, 1.339], ['H', 0, 1.086, 1, 121.2], ['H', 0, 1.086, 1, 121.2, 2, 180], ['H', 1, 1.086, 0, 121.2, 2, 0], ['H', 1, 1.086, 0, 121.2, 2, 180]]), bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]], shape: 'piana', angles: 'H–C–C 121,2°, C=C 1,339 Å', dipole: 0, why: 'Tre zone di elettroni per carbonio, a 120° in un piano. Il doppio legame impedisce la rotazione: i sei atomi restano complanari.', where: 'Fa maturare la frutta; materia prima del polietilene.' })
add({ id: 'c2h2', formula: 'C₂H₂', name: 'acetilene', atoms: line(['H', 'C', 'C', 'H'], [-1.6645, -0.6015, 0.6015, 1.6645]), bonds: [[0, 1, 1], [1, 2, 3], [2, 3, 1]], shape: 'lineare', angles: '180°, C≡C 1,203 Å', dipole: 0, why: 'Due zone di elettroni per carbonio: tutto su una retta.', where: 'Fiamma ossiacetilenica per saldare.' })
add({ id: 'c6h6', formula: 'C₆H₆', name: 'benzene', atoms: [...ring.map(([x, y]) => ({ el: 'C', at: [1.397 * x, 1.397 * y, 0] as V3 })), ...ring.map(([x, y]) => ({ el: 'H', at: [2.481 * x, 2.481 * y, 0] as V3 }))], bonds: [...ring.map((_, i) => [i, (i + 1) % 6, 1.5] as [number, number, number]), ...ring.map((_, i) => [i, i + 6, 1] as [number, number, number])], shape: 'esagono piano', angles: '120°, C–C 1,397 Å', dipole: 0, why: 'Sei legami tutti uguali, a metà tra singolo e doppio: sei elettroni sono condivisi dall’intero anello.', where: 'Base di plastiche, farmaci, coloranti. È cancerogeno.' })
add({ id: 'etanolo', formula: 'C₂H₅OH', name: 'etanolo', atoms: fromZ([['C'], ['C', 0, 1.512], ['O', 1, 1.431, 0, 107.8], ['H', 2, 0.971, 1, 105.4, 0, 180], ['H', 0, 1.09, 1, 110.5, 2, 180], ['H', 0, 1.09, 1, 110.5, 2, 60], ['H', 0, 1.09, 1, 110.5, 2, -60], ['H', 1, 1.09, 0, 110, 4, 60], ['H', 1, 1.09, 0, 110, 4, -60]]), bonds: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1], [1, 7, 1], [1, 8, 1]], shape: 'due tetraedri e un gruppo O–H piegato', angles: 'C–C–O 107,8°, C–O–H 105,4°', dipole: 1.69, why: 'Ogni carbonio ha 4 legami a tetraedro. L’ossigeno ha 2 coppie solitarie, come nell’acqua: il gruppo O–H rende la molecola polare.', where: 'L’alcol di vino e birra. Il gruppo O–H lo fa mescolare con l’acqua.' })

/** Direzione del dipolo: somma dei legami pesati con la differenza di elettronegatività. Il modulo viene dalla tabella. */
export function dipoleDirection(m: Molecule): V3 | null {
  if (!m.dipole) return null
  const sum: V3 = [0, 0, 0]
  for (const [i, j] of m.bonds) {
    const a = m.atoms[i], b = m.atoms[j], de = en(b.el) - en(a.el), u = unit(sub(b.at, a.at))
    sum[0] += de * u[0]; sum[1] += de * u[1]; sum[2] += de * u[2]
  }
  if (Math.hypot(...sum) > 1e-6) return unit(sum)
  // atomi uguali, come nell'ozono: l'atomo centrale è il lato positivo
  const rest = m.atoms.slice(1).reduce((t, a) => [t[0] + a.at[0], t[1] + a.at[1], t[2] + a.at[2]] as V3, [0, 0, 0] as V3)
  return unit(sub(rest.map((x) => x / (m.atoms.length - 1)) as V3, m.atoms[0].at))
}
const Z: Record<string, number> = { H: 1, C: 6, N: 7, O: 8, Na: 11, S: 16, Cl: 17 }
const en = (el: string) => atom(Z[el]).en!
export const zOf = (el: string) => Z[el]

export interface Reaction { id: string; equation: string; name: string; left: [string, number][]; right: [string, number][]; broken: [string, number, number][]; formed: [string, number, number][]; measured: number; note: string }
/** Legami rotti e formati: chiave della tabella, ordine, quanti. Entalpia misurata in kJ per l'equazione scritta, tutto gassoso. */
export const REACTIONS: Reaction[] = [
  { id: 'acqua', equation: '2 H₂ + O₂ → 2 H₂O', name: 'Idrogeno che brucia', left: [['h2', 2], ['o2', 1]], right: [['h2o', 2]], broken: [['H-H', 1, 2], ['O-O', 2, 1]], formed: [['H-O', 1, 4]], measured: -483.6, note: 'È la reazione dei razzi e delle celle a combustibile. Serve una scintilla: prima di guadagnare bisogna rompere.' },
  { id: 'metano', equation: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', name: 'Metano che brucia', left: [['ch4', 1], ['o2', 2]], right: [['co2', 1], ['h2o', 2]], broken: [['H-C', 1, 4], ['O-O', 2, 2]], formed: [['C-O', 2, 2], ['H-O', 1, 4]], measured: -802.3, note: 'Il fornello di casa. I legami C=O dell’anidride carbonica sono tra i più forti: da lì viene quasi tutto il calore.' },
  { id: 'ammoniaca', equation: 'N₂ + 3 H₂ → 2 NH₃', name: 'Sintesi dell’ammoniaca', left: [['n2', 1], ['h2', 3]], right: [['nh3', 2]], broken: [['N-N', 3, 1], ['H-H', 1, 3]], formed: [['H-N', 1, 6]], measured: -92.2, note: 'Il bilancio è favorevole, ma il triplo legame dell’azoto è così forte che servono catalizzatore, 450 °C e 200 atmosfere: è il processo Haber-Bosch, da cui dipendono i fertilizzanti.' },
  { id: 'hcl', equation: 'H₂ + Cl₂ → 2 HCl', name: 'Idrogeno e cloro', left: [['h2', 1], ['cl2', 1]], right: [['hcl', 2]], broken: [['H-H', 1, 1], ['Cl-Cl', 1, 1]], formed: [['H-Cl', 1, 2]], measured: -184.6, note: 'Al buio la miscela resta ferma. Un lampo di luce rompe le prime molecole di cloro e la reazione diventa esplosiva.' },
  { id: 'co', equation: '2 CO + O₂ → 2 CO₂', name: 'Il monossido diventa anidride', left: [['co', 2], ['o2', 1]], right: [['co2', 2]], broken: [['C-O', 3, 2], ['O-O', 2, 1]], formed: [['C-O', 2, 4]], measured: -566, note: 'Avviene nella marmitta catalitica. Si rompe un legame triplo per farne due doppi: conviene lo stesso.' },
]
MOLECULES.push({ id: 'cl2', formula: 'Cl₂', name: 'cloro', atoms: line(['Cl', 'Cl'], [-0.994, 0.994]), bonds: [[0, 1, 1]], shape: 'lineare', angles: 'Cl–Cl 1,988 Å', dipole: 0, why: 'Due atomi uguali: un legame singolo, nessuna carica spostata.', where: 'Gas giallo-verde; disinfetta l’acqua.' })
export const molecule = (id: string) => MOLECULES.find((m) => m.id === id)!

export const bondEnergy = (key: string, order: number) => ENERGY[key][order - 1]
/** Bilancio con le energie medie di legame, in kJ. */
export function balance(r: Reaction) {
  const total = (list: [string, number, number][]) => list.reduce((s, [k, o, n]) => s + n * bondEnergy(k, o), 0)
  const broken = total(r.broken), formed = total(r.formed)
  return { broken, formed, estimate: broken - formed }
}
