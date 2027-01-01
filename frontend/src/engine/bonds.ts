// Venti elementi comuni e che cosa succede quando due atomi si incontrano.
// Dati atomici: elettronegatività di Pauling, prima ionizzazione (NIST), affinità elettronica, raggio covalente (Cordero 2008).
// Distanze delle coppie isolate: NIST CCCBDB. Energie medie di legame: tabelle LibreTexts (O–H da tabella UT Austin: l'altra riporta un refuso).
import { ELEMENTS } from './atoms.ts'
import { seeded } from './collider.ts'

export type Family = 'gas nobile' | 'metallo' | 'non metallo'
export interface AtomData { z: number; symbol: string; name: string; family: Family; en: number | null; ie: number; ea: number; radius: number; mass: number; charge: number; need: number; valence: number; shells: number[]; period: number }

// Z, elettronegatività, ionizzazione (eV), affinità elettronica (eV), raggio covalente (pm), numero di massa più comune, carica tipica dello ione
const RAW: [number, number | null, number, number, number, number, number][] = [
  [1, 2.2, 13.598, 0.754, 31, 1, 0], [2, null, 24.587, -0.5, 28, 4, 0], [3, 0.98, 5.392, 0.618, 128, 7, 1], [6, 2.55, 11.26, 1.262, 76, 12, 0], [7, 3.04, 14.534, -0.07, 71, 14, 0],
  [8, 3.44, 13.618, 1.461, 66, 16, 0], [9, 3.98, 17.423, 3.401, 57, 19, 0], [10, null, 21.565, -1.2, 58, 20, 0], [11, 0.93, 5.139, 0.548, 166, 23, 1], [12, 1.31, 7.646, -0.4, 141, 24, 2],
  [13, 1.61, 5.986, 0.433, 121, 27, 3], [14, 1.9, 8.152, 1.39, 111, 28, 0], [15, 2.19, 10.487, 0.747, 107, 31, 0], [16, 2.58, 10.36, 2.077, 105, 32, 0], [17, 3.16, 12.968, 3.613, 102, 35, 0],
  [18, null, 15.76, -1, 106, 40, 0], [19, 0.82, 4.341, 0.501, 203, 39, 1], [20, 1, 6.113, 0.025, 176, 40, 2], [26, 1.83, 7.902, 0.153, 132, 56, 3], [29, 1.9, 7.726, 1.236, 132, 63, 2],
]

export const ATOMS: AtomData[] = RAW.map(([z, en, ie, ea, radius, mass, charge]) => {
  const e = ELEMENTS[z - 1], shells: number[] = []
  for (const s of e.shells) shells[s.n - 1] = (shells[s.n - 1] ?? 0) + s.electrons
  const family: Family = [2, 10, 18].includes(z) ? 'gas nobile' : charge ? 'metallo' : 'non metallo'
  const valence = z === 26 ? 2 : shells[e.period - 1]
  return { z, symbol: e.symbol, name: e.name, family, en, ie, ea, radius, mass, charge, valence, shells, period: e.period, need: family === 'non metallo' ? (z === 1 ? 1 : 8 - valence) : charge }
})
export const atom = (z: number) => ATOMS.find((a) => a.z === z)!

/** Distanza misurata tra i due atomi nella molecola biatomica isolata, in Å (NIST CCCBDB). */
export const LENGTH: Record<string, number> = { 'H-H': 0.741, 'H-Li': 1.595, 'H-C': 1.12, 'H-N': 1.036, 'H-O': 0.97, 'H-F': 0.917, 'H-Na': 1.887, 'H-Mg': 1.73, 'H-Al': 1.648, 'H-Si': 1.52, 'H-P': 1.422, 'H-S': 1.341, 'H-Cl': 1.275, 'H-K': 2.243, 'H-Ca': 2.003, 'H-Cu': 1.463, 'Li-Li': 2.673, 'Li-O': 1.688, 'Li-F': 1.564, 'Li-Na': 2.889, 'Li-S': 2.15, 'Li-Cl': 2.021, 'Li-K': 3.27, 'C-C': 1.243, 'C-N': 1.172, 'C-O': 1.128, 'C-F': 1.276, 'C-Al': 1.955, 'C-Si': 1.722, 'C-P': 1.562, 'C-S': 1.535, 'C-Cl': 1.649, 'C-Ca': 2.302, 'N-N': 1.098, 'N-O': 1.154, 'N-F': 1.317, 'N-Al': 1.786, 'N-Si': 1.575, 'N-P': 1.491, 'N-S': 1.497, 'N-Cl': 1.611, 'O-O': 1.208, 'O-F': 1.354, 'O-Na': 2.052, 'O-Mg': 1.749, 'O-Al': 1.618, 'O-Si': 1.51, 'O-P': 1.476, 'O-S': 1.481, 'O-Cl': 1.596, 'O-Ca': 1.822, 'O-Cu': 1.724, 'F-F': 1.412, 'F-Na': 1.926, 'F-Mg': 1.75, 'F-Al': 1.654, 'F-Si': 1.604, 'F-P': 1.593, 'F-S': 1.599, 'F-Cl': 1.628, 'F-K': 2.171, 'F-Ca': 1.967, 'F-Cu': 1.745, 'Ne-Ne': 3.1, 'Na-Na': 3.079, 'Na-S': 2.489, 'Na-Cl': 2.361, 'Na-K': 3.589, 'Mg-Mg': 3.891, 'Mg-S': 2.143, 'Mg-Cl': 2.199, 'Al-Al': 2.701, 'Al-P': 2.4, 'Al-S': 2.029, 'Al-Cl': 2.13, 'Si-Si': 2.246, 'Si-P': 2.078, 'Si-S': 1.929, 'Si-Cl': 2.061, 'P-P': 1.893, 'P-S': 1.9, 'P-Cl': 2.018, 'S-S': 1.889, 'S-Cl': 1.975, 'S-Ca': 2.318, 'Cl-Cl': 1.988, 'Cl-K': 2.667, 'Cl-Ca': 2.437, 'Cl-Cu': 2.051, 'Ar-Ar': 3.758, 'K-K': 3.905, 'Cu-Cu': 2.22 }

/** Energie medie di legame in kJ/mol: singolo, doppio, triplo. Zero dove la tabella non ha il valore. */
export const ENERGY: Record<string, number[]> = { 'H-H': [436], 'H-C': [413], 'H-N': [391], 'H-O': [463], 'H-F': [567], 'H-Si': [323], 'H-P': [322], 'H-S': [339], 'H-Cl': [431], 'C-C': [348, 614, 839], 'C-N': [293, 615, 891], 'C-O': [358, 799, 1072], 'C-F': [485], 'C-Si': [301], 'C-S': [259], 'C-Cl': [328], 'N-N': [163, 418, 941], 'N-O': [201, 607], 'N-F': [272], 'N-Cl': [200], 'O-O': [146, 495], 'O-F': [190], 'O-Si': [368], 'O-S': [0, 523], 'O-Cl': [203], 'F-F': [155], 'F-Si': [565], 'F-P': [490], 'F-S': [327], 'F-Cl': [253], 'Si-Si': [226], 'Si-Cl': [464], 'S-S': [266, 418], 'S-Cl': [253], 'Cl-Cl': [242] }
const ORDER: Record<string, number> = { 'C-O': 2, 'C-N': 3, 'N-O': 2, 'O-S': 2 }
export const KJ_PER_EV = 96.485
export const COULOMB = 14.4 // e²/4πε₀ in eV·Å

type Known = [formula: string, name: string, kind?: Kind]
/** Che cosa formano davvero le coppie più comuni. */
const KNOWN: Record<string, Known> = {
  'H-H': ['H₂', 'idrogeno molecolare'], 'Li-Li': ['Li', 'litio metallico'], 'C-C': ['C', 'diamante e grafite, reticoli di soli atomi di carbonio'], 'N-N': ['N₂', 'azoto, il 78% dell’aria'], 'O-O': ['O₂', 'ossigeno, il 21% dell’aria'], 'F-F': ['F₂', 'fluoro'],
  'Na-Na': ['Na', 'sodio metallico'], 'Mg-Mg': ['Mg', 'magnesio metallico'], 'Al-Al': ['Al', 'alluminio metallico'], 'Si-Si': ['Si', 'silicio cristallino, quello dei chip'], 'P-P': ['P₄', 'fosforo bianco'], 'S-S': ['S₈', 'zolfo, anelli di otto atomi'], 'Cl-Cl': ['Cl₂', 'cloro'],
  'K-K': ['K', 'potassio metallico'], 'Ca-Ca': ['Ca', 'calcio metallico'], 'Fe-Fe': ['Fe', 'ferro metallico'], 'Cu-Cu': ['Cu', 'rame metallico'],
  'H-C': ['CH₄', 'metano'], 'H-N': ['NH₃', 'ammoniaca'], 'H-O': ['H₂O', 'acqua'], 'H-F': ['HF', 'fluoruro di idrogeno'], 'H-Si': ['SiH₄', 'silano'], 'H-P': ['PH₃', 'fosfina'], 'H-S': ['H₂S', 'solfuro di idrogeno, odore di uova marce'], 'H-Cl': ['HCl', 'cloruro di idrogeno; in acqua, acido cloridrico'],
  'C-N': ['C≡N', 'gruppo ciano, quello dei cianuri'], 'C-O': ['CO₂', 'anidride carbonica; con meno ossigeno, monossido CO'], 'C-F': ['CF₄', 'tetrafluorometano; i legami C–F sono quelli del teflon'], 'C-Si': ['SiC', 'carburo di silicio, un abrasivo durissimo'], 'C-S': ['CS₂', 'solfuro di carbonio'], 'C-Cl': ['CCl₄', 'tetracloruro di carbonio'],
  'N-O': ['NO, NO₂', 'ossidi di azoto, inquinanti dei motori'], 'N-F': ['NF₃', 'trifluoruro di azoto'], 'N-Si': ['Si₃N₄', 'nitruro di silicio, una ceramica'], 'N-P': ['P₃N₅', 'nitruro di fosforo'], 'N-S': ['S₄N₄', 'tetranitruro di tetrazolfo'], 'N-Cl': ['NCl₃', 'tricloruro di azoto, esplosivo'],
  'O-F': ['OF₂', 'difluoruro di ossigeno'], 'O-Si': ['SiO₂', 'silice: quarzo, sabbia, vetro'], 'O-P': ['P₄O₁₀', 'anidride fosforica'], 'O-S': ['SO₂', 'anidride solforosa; con più ossigeno, SO₃'], 'O-Cl': ['ClO₂', 'biossido di cloro, un disinfettante'],
  'F-Si': ['SiF₄', 'tetrafluoruro di silicio'], 'F-P': ['PF₃', 'trifluoruro di fosforo'], 'F-S': ['SF₆', 'esafluoruro di zolfo, gas isolante'], 'F-Cl': ['ClF', 'monofluoruro di cloro'], 'Si-S': ['SiS₂', 'solfuro di silicio'], 'Si-Cl': ['SiCl₄', 'tetracloruro di silicio'], 'P-S': ['P₄S₃', 'sesquisolfuro di fosforo, nei fiammiferi'], 'P-Cl': ['PCl₃', 'tricloruro di fosforo'], 'S-Cl': ['S₂Cl₂', 'dicloruro di dizolfo'],
  'H-Li': ['LiH', 'idruro di litio'], 'Li-N': ['Li₃N', 'nitruro di litio'], 'Li-O': ['Li₂O', 'ossido di litio'], 'Li-F': ['LiF', 'fluoruro di litio'], 'Li-S': ['Li₂S', 'solfuro di litio'], 'Li-Cl': ['LiCl', 'cloruro di litio'],
  'H-Na': ['NaH', 'idruro di sodio'], 'O-Na': ['Na₂O', 'ossido di sodio'], 'F-Na': ['NaF', 'fluoruro di sodio, nei dentifrici'], 'Na-S': ['Na₂S', 'solfuro di sodio'], 'Na-Cl': ['NaCl', 'sale da cucina'],
  'H-Mg': ['MgH₂', 'idruro di magnesio'], 'N-Mg': ['Mg₃N₂', 'nitruro di magnesio'], 'O-Mg': ['MgO', 'ossido di magnesio'], 'F-Mg': ['MgF₂', 'fluoruro di magnesio, antiriflesso delle lenti'], 'Mg-Si': ['Mg₂Si', 'siliciuro di magnesio'], 'Mg-S': ['MgS', 'solfuro di magnesio'], 'Mg-Cl': ['MgCl₂', 'cloruro di magnesio'],
  'C-Al': ['Al₄C₃', 'carburo di alluminio'], 'N-Al': ['AlN', 'nitruro di alluminio'], 'O-Al': ['Al₂O₃', 'allumina: corindone, rubino, zaffiro'], 'F-Al': ['AlF₃', 'fluoruro di alluminio'], 'Al-Si': ['Al–Si', 'lega da fonderia: pistoni e cerchi', 'metallico'], 'Al-P': ['AlP', 'fosfuro di alluminio'], 'Al-S': ['Al₂S₃', 'solfuro di alluminio'], 'Al-Cl': ['AlCl₃', 'cloruro di alluminio'],
  'H-K': ['KH', 'idruro di potassio'], 'O-K': ['K₂O', 'ossido di potassio'], 'F-K': ['KF', 'fluoruro di potassio'], 'S-K': ['K₂S', 'solfuro di potassio'], 'Cl-K': ['KCl', 'cloruro di potassio, nei fertilizzanti'],
  'H-Ca': ['CaH₂', 'idruro di calcio'], 'C-Ca': ['CaC₂', 'carburo di calcio'], 'N-Ca': ['Ca₃N₂', 'nitruro di calcio'], 'O-Ca': ['CaO', 'calce viva'], 'F-Ca': ['CaF₂', 'fluorite'], 'P-Ca': ['Ca₃P₂', 'fosfuro di calcio'], 'S-Ca': ['CaS', 'solfuro di calcio'], 'Cl-Ca': ['CaCl₂', 'cloruro di calcio, il sale antighiaccio'],
  'C-Fe': ['Fe₃C', 'cementite, il composto che indurisce l’acciaio'], 'O-Fe': ['Fe₂O₃', 'ematite; idratata, la ruggine'], 'F-Fe': ['FeF₃', 'fluoruro di ferro'], 'S-Fe': ['FeS₂', 'pirite, l’oro degli sciocchi'], 'Cl-Fe': ['FeCl₃', 'cloruro ferrico'],
  'O-Cu': ['CuO', 'ossido di rame nero; con meno ossigeno, Cu₂O rosso'], 'F-Cu': ['CuF₂', 'fluoruro di rame'], 'S-Cu': ['CuS', 'covellite'], 'Cl-Cu': ['CuCl₂', 'cloruro di rame'],
  'Na-K': ['NaK', 'lega liquida a temperatura ambiente'], 'Al-Cu': ['Al–Cu', 'duralluminio, la lega degli aerei'], 'Mg-Al': ['Al–Mg', 'leghe leggere: lattine, scafi'], 'Li-Al': ['Al–Li', 'leghe aeronautiche'],
}

export type Kind = 'covalente' | 'covalente polare' | 'ionico' | 'metallico' | 'nessuno'
export interface Mo { order: number; bonding: number; anti: number; unpaired: number }

/** Ordine di legame di due atomi uguali, riempiendo gli orbitali molecolari di valenza. Per il ferro non è definito in modo semplice. */
export function diatomic(a: AtomData): Mo | null {
  if (a.z === 26) return null
  const total = 2 * (a.z === 29 ? 1 : a.valence)
  const levels: [number, boolean][] = a.period === 1 ? [[2, true], [2, false]]
    : [[2, true], [2, false], ...((total <= 10 ? [[4, true], [2, true]] : [[2, true], [4, true]]) as [number, boolean][]), [4, false], [2, false]]
  let left = total, bonding = 0, anti = 0, unpaired = 0
  for (const [room, good] of levels) {
    const n = Math.min(left, room)
    if (!n) break
    left -= n
    if (good) bonding += n; else anti += n
    unpaired = Math.min(n, room - n)
  }
  return { order: (bonding - anti) / 2, bonding, anti, unpaired }
}

export interface Verdict {
  a: AtomData; b: AtomData; key: string; kind: Kind; bonds: boolean; formula: string; name: string; known: boolean
  order: number; mo: Mo | null; delta: number | null; ionic: number | null
  /** Distanza misurata della coppia isolata (Å), se c'è, e stima dai raggi. */
  length: number | null; guess: number
  /** Energia media di legame in kJ/mol e legame a cui si riferisce. */
  energy: number | null; bond: string
  giver: AtomData | null; taker: AtomData | null; moved: number; cost: number | null; cross: number | null
  chem: string; phys: string
}

const it = (v: number, d = 2) => v.toFixed(d).replace('.', ',').replace('-', '−')
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
const SUB = '₀₁₂₃₄₅₆₇₈₉'
const sub = (n: number) => (n === 1 ? '' : String(n).split('').map((c) => SUB[+c]).join(''))
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)
const miss = (n: number) => (n === 1 ? 'manca 1 elettrone' : `mancano ${n} elettroni`)
const VDW = 'Resta l’attrazione di van der Waals: pochi millesimi di elettronvolt, mille volte meno di un legame.'

/** Che cosa succede tra due atomi dell'elenco, con il motivo chimico e quello fisico. */
export function verdict(za: number, zb: number): Verdict {
  const [a, b] = [atom(za), atom(zb)].sort((p, q) => p.z - q.z), key = `${a.symbol}-${b.symbol}`, same = a.z === b.z
  const known = KNOWN[key], nobles = [a, b].filter((x) => x.family === 'gas nobile'), metals = [a, b].filter((x) => x.family === 'metallo')
  const delta = a.en !== null && b.en !== null ? Math.abs(a.en - b.en) : null
  const giver = delta === null ? null : a.en! <= b.en! ? a : b, taker = giver && (giver === a ? b : a)
  const strong = metals.length === 1 && [3, 11, 19, 12, 20].includes(metals[0].z)
  const kind: Kind = nobles.length ? 'nessuno' : known?.[2] ?? (metals.length === 2 ? 'metallico' : metals.length === 0 ? (delta! < 0.5 ? 'covalente' : 'covalente polare') : strong || delta! >= 1.7 ? 'ionico' : 'covalente polare')
  const mo = same ? diatomic(a) : null
  const mixed = metals.length === 1 && kind !== 'metallico' && kind !== 'nessuno'
  const cost = mixed ? giver!.ie - taker!.ea : null
  const covalent = kind === 'covalente' || kind === 'covalente polare'

  let formula = '—', name = 'nessun composto'
  if (known && !nobles.length) [formula, name] = known
  else if (kind === 'metallico') [formula, name] = [`${a.symbol}–${b.symbol}`, 'lega metallica; le proporzioni possono variare']
  else if (kind !== 'nessuno') {
    const g = gcd(taker!.need, giver!.need)
    formula = giver!.symbol + sub(taker!.need / g) + taker!.symbol + sub(giver!.need / g)
    name = 'formula prevista dalla regola degli elettroni mancanti, non verificata'
  }

  // legame medio di riferimento
  const wanted = covalent && !mixed ? (same ? Math.min(3, Math.max(1, mo?.order ?? 1)) : ORDER[key] ?? 1) : 0
  const table = ENERGY[key] ?? [], used = table[wanted - 1] ? wanted : table[0] ? 1 : 0
  const energy = used ? table[used - 1] : null

  let chem: string, phys: string
  if (kind === 'nessuno') {
    const n = nobles[0]
    chem = nobles.length === 2 ? `Entrambi hanno il guscio esterno completo: non manca nulla e non c’è nulla da cedere.` : `${cap(n.name)} ha il guscio esterno completo (${n.valence} elettroni): non gli manca nulla e non ha nulla da cedere.`
    phys = (same && mo ? `Mettendo in comune gli elettroni, ${mo.bonding} andrebbero in orbitali leganti e ${mo.anti} in antileganti: ordine di legame zero, nessun guadagno. È il principio di Pauli: gli stati bassi sono già pieni.`
      : `Un elettrone in più dovrebbe andare in un guscio nuovo e più lontano (affinità elettronica negativa), e strapparne uno a ${n.symbol} costa ${it(n.ie, 1)} eV. Nessuna delle due strade ripaga.`) + ' ' + VDW
  } else if (kind === 'metallico') {
    chem = same ? `Ogni atomo tiene debolmente ${a.valence === 1 ? 'l’elettrone esterno' : `i ${a.valence} elettroni esterni`} (elettronegatività ${it(a.en!)}) e li mette in comune con tutti gli altri.`
      : `Entrambi tengono debolmente gli elettroni esterni (elettronegatività ${it(a.en!)} e ${it(b.en!)}): nessuno dei due li strappa all’altro.`
    phys = 'Gli elettroni esterni non restano tra due atomi: si distribuiscono su tutto il metallo. Con più spazio la loro energia cinetica cala, per il principio di indeterminazione, e i nuclei restano immersi in una carica negativa diffusa. Il legame non ha direzione: per questo i metalli si piegano senza rompersi e conducono corrente.'
      + (mo ? (mo.order === 0 ? ' Due soli atomi quasi non si legano (ordine di legame zero): il metallo nasce quando sono in tanti.' : ` Anche due soli atomi si legano, con ordine di legame ${mo.order}.`) : '')
  } else if (mixed) {
    const g = giver!, t = taker!
    chem = `${cap(t.name)}: ${miss(t.need)} per completare il guscio. ${cap(g.name)}: ${g.valence === 1 ? '1 elettrone esterno, tenuto' : `${g.valence} elettroni esterni, tenuti`} debolmente. `
      + (kind === 'ionico' ? `${Math.min(g.valence, g.charge) === 1 ? 'L’elettrone passa' : 'Gli elettroni passano'} da ${g.symbol} a ${t.symbol} e restano due ioni di segno opposto.` : `La differenza di elettronegatività è ${it(delta!)}: poca per un passaggio completo. Gli elettroni restano condivisi ma spostati verso ${t.symbol}.`)
    phys = `Strappare un elettrone a ${g.symbol} costa ${it(g.ie)} eV; ${t.symbol} ${t.ea > 0 ? `ne restituisce ${it(t.ea)} catturandolo` : `per catturarlo ne chiede altri ${it(-t.ea)}`}. Il saldo è un costo di ${it(cost!)} eV. `
      + (kind === 'ionico' ? `Ma i due ioni si attraggono: sotto ${it(COULOMB / cost!, 1)} Å l’attrazione elettrica supera il costo e l’elettrone salta. ` + (COULOMB / cost! < 1.35 * ((g.radius + t.radius) / 100) ? 'Qui il salto avviene solo a contatto: in due soli atomi il legame resta in parte covalente. Diventa ionico nel cristallo, dove ogni ione ha molti vicini di segno opposto.' : 'Nel cristallo ogni ione ha più vicini di segno opposto, e il guadagno cresce ancora.')
        : 'L’attrazione tra ioni non basta a ripagarlo del tutto: conviene una via di mezzo, con elettroni condivisi e cariche parziali.')
  } else {
    chem = same ? `A ogni atomo ${miss(a.need)} per completare il guscio: li ottiene condividendoli con ${a.need === 1 ? 'un altro atomo uguale' : 'altri atomi uguali'}.`
      : `${cap(a.name)}: ${miss(a.need)}. ${cap(b.name)}: ${miss(b.need)}. Mettendo in comune gli elettroni si completano a vicenda. `
        + (delta! < 0.5 ? `Le elettronegatività sono quasi uguali (differenza ${it(delta!)}): condivisione alla pari.` : `${cap(taker!.name)} attira di più gli elettroni (differenza di elettronegatività ${it(delta!)}): il legame è polare, con il lato di ${taker!.symbol} negativo.`)
    phys = `Gli elettroni condivisi passano più tempo tra i due nuclei e li attirano entrambi: l’energia scende${energy ? ` di circa ${energy} kJ/mol (${it(energy / KJ_PER_EV, 1)} eV) per legame` : ''}. Più vicino di così nuclei e gusci interni si respingono, e la curva risale.`
      + (mo ? ` Negli orbitali molecolari della coppia: ${mo.bonding} elettroni leganti e ${mo.anti} antileganti, ordine di legame ${mo.order}.` + (mo.unpaired ? ` Restano ${mo.unpaired} elettroni spaiati: la molecola è attratta da una calamita.` : '') : '')
  }

  const vdw = (x: AtomData) => (x.z === 2 ? 1.49 : x.z === 10 ? 1.55 : x.z === 18 ? 1.88 : x.radius / 100 + 0.8)
  const guess = kind === 'nessuno' ? vdw(a) + vdw(b) : ((a.radius + b.radius) / 100) * (kind === 'ionico' ? 0.88 : 1)
  return {
    a, b, key, kind, bonds: kind !== 'nessuno', formula, name, known: !!known && !nobles.length, order: covalent && !mixed ? (same ? mo?.order ?? 1 : ORDER[key] ?? 1) : 0, mo, delta,
    ionic: delta === null ? null : 1 - Math.exp(-(delta * delta) / 4), length: LENGTH[key] ?? null, guess, energy, bond: used ? a.symbol + '–=≡'[used - 1] + b.symbol : '',
    giver, taker, moved: kind === 'ionico' ? Math.min(giver!.valence, giver!.charge) : 0, cost, cross: cost && cost > 0 ? COULOMB / cost : null, chem, phys,
  }
}

const WELL: Record<number, number> = { 2: 0.9, 10: 3.6, 18: 10.3 } // meV; argon da ε/k = 120 K, gli altri come ordine di grandezza
export interface Curve { r: number[]; lines: { name: string; y: number[] }[]; rest: number; depth: number; unit: 'eV' | 'meV'; measured: boolean; jump: number | null }

/** Energia della coppia al variare della distanza: forma di Morse, ioni con repulsione a corto raggio, oppure Lennard-Jones. */
export function curve(v: Verdict, points = 240): Curve {
  const rest = v.length ?? v.guess, to = rest * (v.kind === 'ionico' ? 4 : 3), from = rest * (v.kind === 'nessuno' ? 0.86 : 0.62)
  const r = Array.from({ length: points }, (_, i) => from + ((to - from) * i) / (points - 1))
  if (v.kind === 'nessuno') {
    const e = Math.sqrt((WELL[v.a.z] ?? 10) * (WELL[v.b.z] ?? 10))
    return { r, lines: [{ name: 'energia della coppia', y: r.map((x) => e * ((rest / x) ** 12 - 2 * (rest / x) ** 6)) }], rest, depth: -e, unit: 'meV', measured: v.key === 'Ar-Ar', jump: null }
  }
  if (v.kind === 'ionico') {
    const rho = 0.33, push = (COULOMB * rho * Math.exp(rest / rho)) / (rest * rest), ions = (x: number) => v.cost! - COULOMB / x + push * Math.exp(-x / rho), neutral = (x: number) => push * Math.exp(-x / rho)
    // se il primo elettrone salta solo a contatto, la coppia isolata non è descritta bene da due ioni: curva indicativa
    if (ions(rest) < -0.5) return { r, lines: [{ name: 'ioni', y: r.map(ions) }, { name: 'atomi neutri', y: r.map(neutral) }], rest, depth: ions(rest), unit: 'eV', measured: false, jump: Math.min(v.cross!, rest * 3.6) }
  }
  const deep = v.energy ? v.energy / KJ_PER_EV : v.kind === 'metallico' ? 1 : v.kind === 'ionico' ? 2 : 3, k = 1.9
  return { r, lines: [{ name: 'energia della coppia', y: r.map((x) => deep * ((1 - Math.exp(-k * (x - rest))) ** 2 - 1)) }], rest, depth: -deep, unit: 'eV', measured: !!v.energy, jump: v.kind === 'ionico' ? rest * 1.6 : null }
}

/** Quanto il legame è formato a una certa distanza, da 0 a 1: serve al disegno. */
export function progress(v: Verdict, c: Curve, r: number): number {
  if (!v.bonds) return 0
  const edge = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))
  return v.kind === 'ionico' ? edge((c.jump! - r) / 0.35 + 0.5) : edge((c.rest * 2.2 - r) / (c.rest * 1.2))
}

// --- Nuvole elettroniche: esponenti di Slater ---
export interface Cloud { n: number; kind: 'sp' | 'd'; electrons: number; zeta: number; star: number; /** Raggio del massimo di densità, in Å. */ peak: number }
export const BOHR = 0.529177

/** Gruppi di elettroni con la carica efficace data dalle regole di Slater (1930). */
export function slater(z: number): Cloud[] {
  const groups: { n: number; kind: 'sp' | 'd'; electrons: number }[] = []
  for (const s of ELEMENTS[z - 1].shells) {
    const kind = s.l < 2 ? 'sp' : 'd', g = groups.find((x) => x.n === s.n && x.kind === kind)
    if (g) g.electrons += s.electrons; else groups.push({ n: s.n, kind, electrons: s.electrons })
  }
  return groups.sort((p, q) => p.n - q.n || (p.kind === 'sp' ? -1 : 1)).map((g) => {
    let screen = (g.electrons - 1) * (g.n === 1 ? 0.3 : 0.35)
    for (const h of groups) {
      if (h === g) continue
      if (g.kind === 'd') screen += h.n < g.n || (h.n === g.n && h.kind === 'sp') ? h.electrons : 0
      else screen += h.n === g.n - 1 ? 0.85 * h.electrons : h.n < g.n - 1 ? h.electrons : 0
    }
    const star = [1, 2, 3, 3.7][g.n - 1], zeta = (z - screen) / star
    return { ...g, zeta, star, peak: (star / zeta) * BOHR }
  })
}

/** Punti estratti dalla densità radiale r^(2n*) e^(−2ζr), in Å, con direzione uniforme. */
export function sample(c: Cloud, count: number, seed: number): Float32Array {
  const rnd = seeded(seed), normal = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd())
  const shape = 2 * c.star + 1, d = shape - 1 / 3, k = 1 / Math.sqrt(9 * d), out = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    let g = 0
    for (;;) { // Marsaglia e Tsang
      const x = normal(), t = (1 + k * x) ** 3
      if (t > 0 && Math.log(1 - rnd()) < 0.5 * x * x + d - d * t + d * Math.log(t)) { g = d * t; break }
    }
    const radius = (g / (2 * c.zeta)) * BOHR, u = 2 * rnd() - 1, phi = 2 * Math.PI * rnd(), s = Math.sqrt(1 - u * u)
    out.set([radius * s * Math.cos(phi), radius * s * Math.sin(phi), radius * u], i * 3)
  }
  return out
}
