import { atomEnergy } from '../engine/uncertainty'
import { bestExponent, energyParts, HARTREE_EV } from '../engine/molecule'
import LineChart, { BLUE, ORANGE } from './LineChart'

const RED = '#d6336c', GREEN = '#2b8a3e'
const t = { fontSize: 15, fill: '#333' }
const mid = { ...t, textAnchor: 'middle' as const }
const Tip = ({ id, color }: { id: string; color: string }) => <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={color} /></marker>

/** Una fenditura larga e una stretta: più si stringe, più il fascio si apre. */
export const SingleSlit = () => {
  const panel = (x: number, a: number, spread: number, name: string) => {
    const curve = Array.from({ length: 121 }, (_, i) => { const y = -105 + i * 1.75, u = (Math.PI * y) / spread, s = Math.abs(u) < 1e-6 ? 1 : (Math.sin(u) / u) ** 2; return `${(x + 262 + s * 70).toFixed(1)} ${(150 + y).toFixed(1)}` })
    return (
      <g>
        {[0, 1, 2, 3].map((i) => <line key={i} x1={x + 15 + i * 18} x2={x + 15 + i * 18} y1="70" y2="230" stroke={BLUE} strokeWidth="1.5" opacity="0.6" />)}
        <path d={`M${x + 90} 40V${150 - a / 2}M${x + 90} ${150 + a / 2}V260`} stroke="#444" strokeWidth="6" />
        <path d={`M${x + 92} ${150 - a / 2}L${x + 258} ${150 - spread}M${x + 92} ${150 + a / 2}L${x + 258} ${150 + spread}`} stroke={BLUE} strokeDasharray="5 4" />
        <line x1={x + 260} x2={x + 260} y1="40" y2="260" stroke="#888" strokeWidth="2" />
        <path d={`M${curve.join('L')}`} fill="none" stroke={RED} strokeWidth="2.2" />
        <text x={x + 175} y="288" {...mid}>{name}</text>
      </g>
    )
  }
  return <svg viewBox="0 0 760 300" role="img" aria-label="Un’onda passa in una fenditura larga e resta quasi dritta; in una stretta si apre molto">{panel(10, 64, 26, 'fenditura larga: fascio stretto')}{panel(400, 16, 88, 'fenditura stretta: fascio largo')}</svg>
}

/** Quattro stati nel piano posizione e impulso: l'area è la stessa. */
export const PhaseSpace = () => (
  <svg viewBox="0 0 760 235" role="img" aria-label="Quattro ellissi di uguale area nel piano posizione e impulso: vuoto, compressa in posizione, compressa in impulso, inclinata">
    {([[30, 30, 0, 'minimo, simmetrico'], [13, 69, 0, 'compresso in x'], [69, 13, 0, 'compresso in p'], [69, 13, -42, 'dopo un moto libero']] as const).map(([a, b, r, n], i) => {
      const x = 95 + i * 190
      return (
        <g key={n}>
          <line x1={x - 82} x2={x + 82} y1="105" y2="105" stroke="#aaa" /><line x1={x} x2={x} y1="22" y2="188" stroke="#aaa" />
          <text x={x + 76} y="122" {...t} fontStyle="italic">x</text><text x={x + 7} y="26" {...t} fontStyle="italic">p</text>
          <ellipse cx={x} cy="105" rx={a} ry={b} transform={`rotate(${r} ${x} 105)`} fill={BLUE} fillOpacity="0.25" stroke={BLUE} strokeWidth="2" />
          <text x={x} y="220" {...mid}>{n}</text>
        </g>
      )
    })}
  </svg>
)

const a = Array.from({ length: 300 }, (_, i) => 0.018 + i * 0.0008)
/** Energia di un elettrone vicino a un protone in funzione dello spazio che occupa. */
export const AtomSize = () => (
  <LineChart title="Energia secondo il raggio" height={310} xLabel="raggio (nm)" yLabel="energia (eV)" xRange={[0.018, 0.25]} yRange={[-60, 60]} marker={{ x: 0.0529, label: 'raggio di Bohr' }}
    series={[{ name: 'cinetica, dal confinamento', x: a, y: a.map((r) => 0.0380998 / (r * r)), color: ORANGE }, { name: 'attrazione del protone', x: a, y: a.map((r) => -1.43996 / r), color: GREEN }, { name: 'somma', x: a, y: a.map(atomEnergy), color: BLUE, width: 3 }]} />
)

export const SternGerlach = () => (
  <svg viewBox="0 0 760 260" role="img" aria-label="Apparato di Stern e Gerlach: forno, fenditura, magnete con campo non uniforme, schermo con due macchie">
    <defs><Tip id="sg" color={BLUE} /></defs>
    <rect x="20" y="100" width="80" height="60" rx="5" fill="#ffe8cc" stroke={ORANGE} /><text x="60" y="135" {...mid}>forno</text>
    <path d="M150 60V124M150 136V200" stroke="#444" strokeWidth="6" /><text x="150" y="222" {...mid}>fenditura</text>
    <line x1="102" x2="250" y1="130" y2="130" stroke={BLUE} strokeWidth="3" />
    <path d="M250 40H470V92L250 92L250 40" fill="#ffd6de" stroke={RED} /><path d="M250 168H470V216H250Z" fill="#d0e4fb" stroke={BLUE} />
    <path d="M250 92L360 112L470 92" fill="#ffd6de" stroke={RED} /><text x="360" y="72" {...mid}>polo a punta</text><text x="360" y="198" {...mid}>polo piatto</text>
    <path d="M250 130C340 130 400 128 640 62" fill="none" stroke={BLUE} strokeWidth="3" markerEnd="url(#sg)" /><path d="M250 130C340 130 400 134 640 198" fill="none" stroke={BLUE} strokeWidth="3" markerEnd="url(#sg)" />
    <line x1="650" x2="650" y1="30" y2="232" stroke="#888" strokeWidth="4" /><circle cx="650" cy="60" r="8" fill="#333" /><circle cx="650" cy="200" r="8" fill="#333" />
    <rect x="645" y="70" width="10" height="120" fill="#fab005" fillOpacity="0.35" />
    <text x="668" y="55" {...t}>due macchie</text><text x="668" y="125" {...t}>attesa</text><text x="668" y="144" {...t}>classica</text>
  </svg>
)

const deg = Array.from({ length: 361 }, (_, i) => i * 4)
/** Interferenza di neutroni: uno dei due cammini subisce una rotazione. */
export const NeutronTurns = () => (
  <LineChart title="Neutroni contati secondo la rotazione dello spin" height={260} xLabel="rotazione dello spin su un cammino (gradi)" yLabel="intensità relativa" xRange={[0, 1440]} yRange={[0, 1.1]} marker={{ x: 720, label: 'due giri' }}
    series={[{ name: 'spin ½, come si osserva', x: deg, y: deg.map((d) => (1 + Math.cos((d * Math.PI) / 360)) / 2), color: BLUE, width: 2.6 }, { name: 'se bastasse un giro', x: deg, y: deg.map((d) => (1 + Math.cos((d * Math.PI) / 180)) / 2), color: '#aaa' }]} />
)

const B = Array.from({ length: 121 }, (_, i) => i / 10)
export const Zeeman = () => (
  <LineChart title="Energia dei due stati nel campo" height={270} xLabel="campo magnetico (T)" yLabel="energia, protone (µeV)" xRange={[0, 12]} yRange={[-1.2, 1.2]} marker={{ x: 3, label: '3 T, ospedale' }}
    series={[{ name: 'contro il campo', x: B, y: B.map((b) => 0.0880431 * b), color: ORANGE }, { name: 'lungo il campo', x: B, y: B.map((b) => -0.0880431 * b), color: BLUE }]} />
)

const R = Array.from({ length: 120 }, (_, i) => 1.2 + i * 0.065), parts = R.map((r) => energyParts(r, bestExponent(r).x))
export const EnergyParts = () => (
  <LineChart title="Le parti dell’energia di H2+" height={330} xLabel="distanza tra i protoni (raggi di Bohr)" yLabel="variazione (eV)" xRange={[1.2, 8.9]} yRange={[-9, 9]} marker={{ x: 2, label: 'equilibrio' }}
    series={[{ name: 'cinetica', x: R, y: parts.map((p) => p.kinetic * HARTREE_EV), color: ORANGE }, { name: 'potenziale', x: R, y: parts.map((p) => p.potential * HARTREE_EV), color: GREEN }, { name: 'totale', x: R, y: parts.map((p) => (p.kinetic + p.potential) * HARTREE_EV), color: BLUE, width: 3 }]} />
)

type Row = [string, number, number, boolean] // nome, altezza, elettroni, doppio
const N2: Row[] = [['σ', 262, 2, false], ['σ*', 222, 2, false], ['π', 172, 4, true], ['σ', 132, 2, false], ['π*', 82, 0, true], ['σ*', 42, 0, false]]
const O2: Row[] = [['σ', 262, 2, false], ['σ*', 222, 2, false], ['σ', 172, 2, false], ['π', 132, 4, true], ['π*', 82, 2, true], ['σ*', 42, 0, false]]
/** Orbitali molecolari di azoto e ossigeno, elettroni di valenza. */
export const MoDiagram = () => {
  const side = (x: number, title: string, rows: Row[], note: string) => (
    <g>
      <text x={x} y="20" {...mid} fontWeight="600">{title}</text>
      {rows.map(([n, y, e, two], i) => (two ? [-34, 34] : [0]).map((d, k) => {
        const here = two ? (e === 2 ? 1 : e / 2) : e
        return (
          <g key={`${i}${k}`}>
            <line x1={x + d - 26} x2={x + d + 26} y1={y} y2={y} stroke={n.endsWith('*') ? ORANGE : BLUE} strokeWidth="3" />
            {Array.from({ length: here }, (_, q) => <text key={q} x={x + d + (here === 1 ? 0 : q ? 8 : -8)} y={y - 4} textAnchor="middle" fontSize="21" fill="#222">{q ? '↓' : '↑'}</text>)}
            {k === 0 && <text x={x - (two ? 72 : 38)} y={y + 5} {...t} textAnchor="end">{n}</text>}
          </g>
        )
      }))}
      <text x={x} y="298" {...mid}>{note}</text>
    </g>
  )
  return <svg viewBox="0 0 760 310" role="img" aria-label="Livelli molecolari: in N₂ tutti gli elettroni sono appaiati, in O₂ due restano spaiati negli orbitali π antileganti"><line x1="18" x2="18" y1="270" y2="40" stroke="#888" /><path d="M13 48L18 34L23 48Z" fill="#888" /><text x="32" y="50" {...t}>energia</text>{side(230, 'N₂', N2, 'ordine (8 − 2)/2 = 3')}{side(550, 'O₂', O2, 'ordine (8 − 4)/2 = 2')}</svg>
}
