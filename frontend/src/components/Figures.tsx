import LineChart, { BLUE, ORANGE } from './LineChart'
import { planck, rayleighJeans } from '../engine/blackbody'

const T = 5772
const l = Array.from({ length: 400 }, (_, i) => 100 + i * 7.25) // nm
const top = planck(502e-9, T)

/** Planck contro la previsione classica, alla temperatura del Sole. */
export const Ultraviolet = () => (
  <LineChart title="Spettro di un corpo a 5772 K" height={330} xLabel="lunghezza d’onda (nm)" yLabel="intensità, massimo = 1" xRange={[100, 3000]} yRange={[0, 2]}
    bands={[{ from: 380, to: 750, label: 'visibile' }]}
    series={[{ name: 'Planck, come si misura', x: l, y: l.map((x) => planck(x * 1e-9, T) / top), color: BLUE, fill: true }, { name: 'fisica classica', x: l, y: l.map((x) => rayleighJeans(x * 1e-9, T) / top), color: ORANGE }]} />
)

const nu = Array.from({ length: 200 }, (_, i) => 300 + i * 7) // THz
const line = (W: number) => nu.map((f) => { const E = 4.135667696e-3 * f - W; return E < 0 ? NaN : E })
const metal = (name: string, W: number, color: string) => { const y = line(W), from = y.findIndex((v) => !Number.isNaN(v)); return { name, x: nu.slice(from), y: y.slice(from), color } }
export const Photoelectric = () => (
  <LineChart title="Energia massima degli elettroni emessi" height={320} xLabel="frequenza della luce (THz)" yLabel="energia massima (eV)" xRange={[300, 1600]} yRange={[0, 4.5]}
    bands={[{ from: 400, to: 790, label: 'visibile' }]} series={[metal('sodio, W = 2,3 eV', 2.3, BLUE), metal('rame, W = 4,7 eV', 4.7, ORANGE)]} />
)

const txt = { fontSize: 15, fill: '#333' }
/** Un raggio X urta un elettrone fermo. */
export const Compton = () => (
  <svg viewBox="0 0 720 300" role="img" aria-label="Schema dell’effetto Compton: il fotone rimbalza con lunghezza d’onda maggiore, l’elettrone parte in avanti">
    <defs><marker id="cp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={BLUE} /></marker>
      <marker id="cq" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={ORANGE} /></marker></defs>
    <path d={wave(40, 160, 300, 160, 13, 11)} fill="none" stroke={BLUE} strokeWidth="2.5" markerEnd="url(#cp)" />
    <line x1="345" y1="160" x2="690" y2="160" stroke="#bbb" strokeDasharray="5 5" />
    <circle cx="328" cy="160" r="14" fill={ORANGE} /><text x="328" y="165" textAnchor="middle" fontSize="15" fill="#fff">e⁻</text>
    <path d={wave(342, 145, 520, 30, 9, 12)} fill="none" stroke={BLUE} strokeWidth="2.5" markerEnd="url(#cp)" />
    <line x1="343" y1="172" x2="540" y2="262" stroke={ORANGE} strokeWidth="2.5" markerEnd="url(#cq)" />
    <path d="M430 160A88 88 0 0 0 417 109" fill="none" stroke="#666" strokeWidth="1.5" /><text x="438" y="132" {...txt} fontStyle="italic">θ</text>
    <text x="40" y="128" {...txt}>raggio X in arrivo, λ</text><text x="540" y="34" {...txt}>raggio X deviato, λ′ &gt; λ</text><text x="555" y="272" {...txt}>elettrone in moto</text>
  </svg>
)
function wave(x0: number, y0: number, x1: number, y1: number, turns: number, amp: number) {
  const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L
  let d = ''
  for (let i = 0; i <= 260; i++) { const s = i / 260, a = s > 0.95 ? 0 : amp * Math.sin(2 * Math.PI * turns * s) * Math.min(1, s * 12, (0.95 - s) * 14); d += (i ? 'L' : 'M') + (x0 + ux * L * s - uy * a).toFixed(1) + ' ' + (y0 + uy * L * s + ux * a).toFixed(1) }
  return d
}

/** Lunghezze d'onda di de Broglie e dimensioni reali sullo stesso asse logaritmico. */
export const Scale = () => {
  const x = (m: number) => 40 + ((Math.log10(m) + 35) / 29) * 700
  const sizes: [number, string, number][] = [[1.7e-15, 'protone', 0], [1e-10, 'atomo', 0], [8e-9, 'aggregato di sodio', 1], [1e-7, 'virus', 0]]
  const waves: [number, string, number][] = [[2.28e-34, 'palla da tennis', 0], [1.47e-14, 'aggregato di sodio, 160 m/s', 0], [2.77e-12, 'fullerene C₆₀, 200 m/s', 1], [1.23e-10, 'elettrone, 100 eV', 2]]
  return (
    <svg viewBox="0 0 780 300" role="img" aria-label="Asse logaritmico con le lunghezze d’onda di alcuni oggetti e le dimensioni di protone, atomo e virus">
      <text x="40" y="22" {...txt} fill={BLUE} fontWeight="600">lunghezza d’onda</text><text x="40" y="288" {...txt} fontWeight="600">dimensione reale</text>
      <line x1="40" x2="740" y1="170" y2="170" stroke="#999" strokeWidth="1.5" />
      {[-35, -30, -25, -20, -15, -10].map((e) => <g key={e}><line x1={x(10 ** e)} x2={x(10 ** e)} y1="165" y2="175" stroke="#999" /><text x={x(10 ** e)} y="192" fontSize="13" fill="#666" textAnchor="middle">10<tspan dy="-5" fontSize="10">{String(e).replace('-', '−')}</tspan><tspan dy="5"> m</tspan></text></g>)}
      {waves.map(([m, n, r]) => { const y = 135 - r * 34, end = x(m) > 200; return <g key={n}><line x1={x(m)} x2={x(m)} y1={y} y2="170" stroke={BLUE} strokeWidth="1.5" /><circle cx={x(m)} cy="170" r="5" fill={BLUE} /><text x={x(m) + (end ? -7 : 7)} y={y + 4} {...txt} textAnchor={end ? 'end' : 'start'}>{n}</text></g> })}
      {sizes.map(([m, n, r]) => { const y = 222 + r * 28; return <g key={n}><line x1={x(m)} x2={x(m)} y1="198" y2={y} stroke="#777" strokeWidth="1.5" strokeDasharray="3 3" /><circle cx={x(m)} cy="170" r="4" fill="#fff" stroke="#555" strokeWidth="2" /><text x={x(m)} y={y + 14} {...txt} textAnchor="middle">{n}</text></g> })}
    </svg>
  )
}
