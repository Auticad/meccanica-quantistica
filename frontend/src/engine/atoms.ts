// Configurazioni elettroniche: regola di Madelung più le eccezioni misurate per gli atomi isolati (NIST).
const L = 'spdf'
const ORDER: [number, number][] = []
for (let sum = 1; sum <= 8; sum++) for (let l = Math.min(3, Math.floor((sum - 1) / 2)); l >= 0; l--) if (sum - l <= 7) ORDER.push([sum - l, l])

const SYMBOLS = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ')
const NAMES = 'idrogeno elio litio berillio boro carbonio azoto ossigeno fluoro neon sodio magnesio alluminio silicio fosforo zolfo cloro argon potassio calcio scandio titanio vanadio cromo manganese ferro cobalto nichel rame zinco gallio germanio arsenico selenio bromo kripton rubidio stronzio ittrio zirconio niobio molibdeno tecnezio rutenio rodio palladio argento cadmio indio stagno antimonio tellurio iodio xenon cesio bario lantanio cerio praseodimio neodimio promezio samario europio gadolinio terbio disprosio olmio erbio tulio itterbio lutezio afnio tantalio tungsteno renio osmio iridio platino oro mercurio tallio piombo bismuto polonio astato radon francio radio attinio torio protoattinio uranio nettunio plutonio americio curio berkelio californio einsteinio fermio mendelevio nobelio laurenzio rutherfordio dubnio seaborgio bohrio hassio meitnerio darmstadtio roentgenio copernicio nihonio flerovio moscovio livermorio tennesso oganesson'.split(' ')
const NOBLE = [2, 10, 18, 36, 54, 86]

/** Spostamenti rispetto alla regola: sottolivello da cui si toglie, sottolivello a cui si aggiunge, elettroni. */
const EXCEPTIONS: Record<number, [string, string, number]> = {
  24: ['4s', '3d', 1], 29: ['4s', '3d', 1], 41: ['5s', '4d', 1], 42: ['5s', '4d', 1], 44: ['5s', '4d', 1], 45: ['5s', '4d', 1], 46: ['5s', '4d', 2], 47: ['5s', '4d', 1],
  57: ['4f', '5d', 1], 58: ['4f', '5d', 1], 64: ['4f', '5d', 1], 78: ['6s', '5d', 1], 79: ['6s', '5d', 1],
  89: ['5f', '6d', 1], 90: ['5f', '6d', 2], 91: ['5f', '6d', 1], 92: ['5f', '6d', 1], 93: ['5f', '6d', 1], 96: ['5f', '6d', 1], 103: ['6d', '7p', 1],
}

export interface Shell { name: string; n: number; l: number; electrons: number; room: number }
export interface Element { z: number; symbol: string; name: string; shells: Shell[]; core: string; outer: Shell[]; exception: boolean; unpaired: number; block: string; period: number; column: number; row: number }

function fill(z: number, exact: boolean): Shell[] {
  const count = new Map<string, number>()
  let left = z
  for (const [n, l] of ORDER) {
    const put = Math.min(left, 4 * l + 2)
    count.set(n + L[l], put)
    left -= put
  }
  const move = exact ? EXCEPTIONS[z] : undefined
  if (move) {
    count.set(move[0], count.get(move[0])! - move[2])
    count.set(move[1], count.get(move[1])! + move[2])
  }
  return [...count].filter(([, e]) => e > 0).map(([name, electrons]) => { const l = L.indexOf(name[1]); return { name, n: Number(name[0]), l, electrons, room: 4 * l + 2 } })
}

export function element(z: number): Element {
  const shells = fill(z, true)
  const below = NOBLE.filter((g) => g < z).at(-1) ?? 0
  const inner = new Map(below ? fill(below, false).map((s) => [s.name, s.electrons]) : [])
  const outer = shells.filter((s) => inner.get(s.name) !== s.electrons).sort((a, b) => a.n - b.n || a.l - b.l)
  const last = fill(z, false).at(-1)!
  const period = Math.max(...fill(z, false).map((s) => s.n))
  const block = L[last.l]
  // posizione nella tavola a 18 colonne, con lantanidi e attinidi sotto
  const column = z === 2 ? 18 : block === 's' ? last.electrons : block === 'p' ? 12 + last.electrons : block === 'd' ? 2 + last.electrons : 2 + last.electrons
  return {
    z, symbol: SYMBOLS[z - 1], name: NAMES[z - 1], shells, core: below ? SYMBOLS[below - 1] : '', outer, exception: z in EXCEPTIONS,
    unpaired: shells.reduce((s, q) => s + Math.min(q.electrons, q.room - q.electrons), 0), // regola di Hund
    block, period, column, row: block === 'f' ? period + 3 : period,
  }
}

export const ELEMENTS = SYMBOLS.map((_, i) => element(i + 1))
