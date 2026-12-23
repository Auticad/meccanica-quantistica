import LineChart, { BLUE, ORANGE } from './LineChart'

const RED = '#d6336c', GREEN = '#2b8a3e', INK = '#333'
const t = { fontSize: 15, fill: INK }
const mid = { ...t, textAnchor: 'middle' as const }
const wavy = (x0: number, y: number, len: number, amp = 7, period = 14) => { let d = `M${x0} ${y}`; for (let i = 1; i <= len; i++) d += `L${x0 + i} ${(y + amp * Math.sin((2 * Math.PI * i) / period)).toFixed(1)}`; return d }
const Head = ({ id, color }: { id: string; color: string }) => <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill={color} /></marker>
const Photon = ({ x, y, len = 62, color = RED, id }: { x: number; y: number; len?: number; color?: string; id: string }) => <path d={`${wavy(x, y, len)}L${x + len + 12} ${y}`} fill="none" stroke={color} strokeWidth="2.2" markerEnd={`url(#${id})`} />

/** Assorbimento, emissione spontanea, emissione stimolata. */
export const Processes = () => (
  <svg viewBox="0 0 780 250" role="img" aria-label="Tre schemi: un atomo assorbe un fotone, un atomo eccitato emette da solo, un fotone ne fa uscire un secondo identico">
    <defs><Head id="pr" color={RED} /><Head id="pk" color={INK} /></defs>
    {([['Assorbimento', 0], ['Emissione spontanea', 260], ['Emissione stimolata', 520]] as const).map(([name, x]) => (
      <g key={name} transform={`translate(${x} 0)`}><text x="125" y="24" {...mid} fontWeight="600">{name}</text>
        <path d="M80 75H175M80 185H175" stroke={INK} strokeWidth="2" /><text x="70" y="80" {...t} textAnchor="end">E₂</text><text x="70" y="190" {...t} textAnchor="end">E₁</text></g>
    ))}
    <Photon x={5} y={130} id="pr" /><circle cx="128" cy="185" r="8" fill="#c9d3df" /><circle cx="128" cy="75" r="8" fill={ORANGE} /><path d="M128 172V90" stroke={INK} strokeWidth="1.6" markerEnd="url(#pk)" />
    <g transform="translate(260 0)"><circle cx="110" cy="75" r="8" fill={ORANGE} /><circle cx="110" cy="185" r="8" fill="#c9d3df" /><path d="M110 88V170" stroke={INK} strokeWidth="1.6" markerEnd="url(#pk)" /><g transform="rotate(-28 125 130)"><Photon x={125} y={130} id="pr" /></g><text x="125" y="225" {...mid} fontSize="13.5">direzione e istante a caso</text></g>
    <g transform="translate(520 0)"><Photon x={0} y={130} len={50} id="pr" /><circle cx="110" cy="75" r="8" fill={ORANGE} /><circle cx="110" cy="185" r="8" fill="#c9d3df" /><path d="M110 88V170" stroke={INK} strokeWidth="1.6" markerEnd="url(#pk)" /><Photon x={140} y={118} id="pr" /><Photon x={140} y={142} id="pr" /><text x="125" y="225" {...mid} fontSize="13.5">due fotoni identici</text></g>
  </svg>
)

const v = Array.from({ length: 401 }, (_, i) => -5 + i / 40)
/** Riga lorentziana e gaussiana con la stessa larghezza a metà altezza. */
export const LineShape = () => <LineChart title="Forma di una riga" height={270} xLabel="distanza dal centro, in larghezze di riga" yLabel="intensità" xRange={[-5, 5]} yRange={[0, 1.05]} series={[{ name: 'lorentziana: vita del livello, urti', x: v, y: v.map((x) => 1 / (1 + 4 * x * x)), color: BLUE }, { name: 'gaussiana: effetto Doppler', x: v, y: v.map((x) => Math.exp(-4 * Math.LN2 * x * x)), color: ORANGE }]} />

/** Tre livelli contro quattro livelli. */
export const Levels = () => {
  const bar = (x: number, y: number, name: string, w = 110) => <g key={name + x + y}><path d={`M${x} ${y}H${x + w}`} stroke={INK} strokeWidth="2.5" /><text x={x + w + 8} y={y + 5} {...t} fontSize="14">{name}</text></g>
  return (
    <svg viewBox="0 0 780 346" role="img" aria-label="Schema a tre livelli del rubino e a quattro livelli del neodimio">
      <defs><Head id="lb" color={BLUE} /><Head id="lr" color={RED} /><Head id="lg" color="#888" /></defs>
      <text x="150" y="24" {...mid} fontWeight="600">Tre livelli: rubino</text><text x="545" y="24" {...mid} fontWeight="600">Quattro livelli: Nd:YAG</text>
      <rect x="60" y="50" width="110" height="22" fill="#dbeafb" />{bar(60, 72, 'bande di assorbimento')}{bar(150, 130, 'livello alto, 3 ms')}{bar(60, 290, '', 200)}<text x="160" y="309" {...mid} fontSize="14">livello di partenza: quasi pieno</text>
      <path d="M85 288V80" stroke={BLUE} strokeWidth="3" markerEnd="url(#lb)" /><text x="76" y="190" {...t} textAnchor="end" fill={BLUE}>lampada</text>
      <path d="M150 74L178 124" stroke="#888" strokeWidth="1.8" strokeDasharray="4 4" markerEnd="url(#lg)" /><path d="M215 134V282" stroke={RED} strokeWidth="3" markerEnd="url(#lr)" /><text x="225" y="215" {...t} fill={RED}>694 nm</text>
      {bar(440, 62, 'banda di pompaggio')}{bar(530, 112, 'livello alto, 230 µs')}{bar(530, 235, 'livello basso: vuoto')}{bar(440, 290, 'livello di partenza', 200)}
      <path d="M465 288V70" stroke={BLUE} strokeWidth="3" markerEnd="url(#lb)" /><text x="456" y="190" {...t} textAnchor="end" fill={BLUE}>808 nm</text>
      <path d="M530 65L558 106" stroke="#888" strokeWidth="1.8" strokeDasharray="4 4" markerEnd="url(#lg)" /><path d="M595 116V227" stroke={RED} strokeWidth="3" markerEnd="url(#lr)" /><text x="605" y="180" {...t} fill={RED}>1064 nm</text><path d="M590 238V283" stroke="#888" strokeWidth="1.8" strokeDasharray="4 4" markerEnd="url(#lg)" />
      <text x="20" y="338" {...t} fontSize="13.5" fill="#666">Tratteggio: passaggi veloci senza luce</text>
    </svg>
  )
}

const pump = Array.from({ length: 201 }, (_, i) => i / 50)
export const OutputPower = () => <LineChart title="Potenza e inversione contro pompaggio" height={270} xLabel="pompaggio (soglia = 1)" yLabel="unità di soglia" xRange={[0, 4]} yRange={[0, 3.1]} marker={{ x: 1, label: 'soglia' }} series={[{ name: 'potenza del laser', x: pump, y: pump.map((x) => Math.max(0, x - 1)), color: RED }, { name: 'inversione', x: pump, y: pump.map((x) => Math.min(1, x)), color: BLUE }]} />

export const CavityScheme = () => (
  <svg viewBox="0 0 780 250" role="img" aria-label="Due specchi con il mezzo attivo in mezzo, la pompa di lato e il fascio che esce da uno specchio">
    <defs><Head id="cr" color={RED} /><Head id="cb" color={BLUE} /></defs>
    <path d="M110 60Q92 125 110 190L96 190V60Z" fill="#8fa9c4" /><path d="M600 60Q618 125 600 190L614 190V60Z" fill="#b9cadb" />
    <path d="M108 108Q355 124 602 108V142Q355 126 108 142Z" fill="#f3a3b4" /><rect x="260" y="95" width="190" height="60" rx="6" fill="#ffe3b3" fillOpacity="0.75" stroke="#d99a1c" />
    <text x="355" y="130" {...mid}>mezzo attivo</text>
    {[295, 355, 415].map((x) => <path key={x} d={`M${x} 40V84`} stroke={BLUE} strokeWidth="3" markerEnd="url(#cb)" />)}<text x="355" y="28" {...mid} fill={BLUE}>pompaggio: luce, scarica o corrente</text>
    <path d="M620 125H735" stroke={RED} strokeWidth="5" markerEnd="url(#cr)" /><text x="680" y="105" {...mid} fill={RED}>fascio</text>
    <text x="103" y="215" {...mid}>specchio, 100%</text><text x="607" y="215" {...mid}>specchio di uscita, 90–99%</text><path d="M110 236H600" stroke="#888" /><text x="355" y="232" {...mid} fontSize="13.5" fill="#666">lunghezza L</text>
  </svg>
)

export const GaussianScheme = () => {
  const X = (z: number) => 390 + z * 95, w = (z: number) => 26 * Math.hypot(1, z), zs = Array.from({ length: 81 }, (_, i) => -4 + i / 10)
  const line = (s: number) => zs.map((z) => `${X(z).toFixed(1)} ${(140 + s * w(z)).toFixed(1)}`).join('L')
  return (
    <svg viewBox="0 0 780 290" role="img" aria-label="Fascio gaussiano: vita al centro, distanza di Rayleigh e angolo di divergenza">
      <path d={`M${line(-1)}L${line(1).split('L').reverse().join('L')}Z`} fill="#fbdde4" /><path d={`M${line(-1)}M${line(1)}`} fill="none" stroke={RED} strokeWidth="2.2" />
      <path d="M10 140H770" stroke="#888" strokeDasharray="6 4" /><path d={`M390 140L${X(4)} ${140 - 26 * 4}`} stroke={BLUE} strokeDasharray="5 4" />
      <path d="M390 140V114" stroke={INK} strokeWidth="2" /><text x="390" y="98" {...mid}>vita, w₀</text>
      <path d={`M${X(1)} ${140 - w(1)}V${140 + w(1)}`} stroke={INK} /><text x={X(1) + 6} y={140 + w(1) + 18} {...t}>√2 w₀</text>
      <path d={`M390 215H${X(1)}`} stroke={INK} strokeWidth="1.5" /><path d={`M390 208v14M${X(1)} 208v14`} stroke={INK} /><text x={X(0.5)} y="238" {...mid}>distanza di Rayleigh</text>
      <path d={`M${X(2.6)} 140A247 247 0 0 0 ${X(2.52)} ${140 - 26 * 2.52}`} fill="none" stroke={BLUE} /><text x={X(2.6) + 8} y="118" {...t} fill={BLUE}>θ</text>
    </svg>
  )
}

const bump = (x: number, base: number, h: number, s: number) => { let d = `M${x - 4 * s} ${base}`; for (let i = -40; i <= 40; i++) d += `L${(x + (i / 10) * s).toFixed(1)} ${(base - h * Math.exp(-((i / 10) ** 2) / 2)).toFixed(1)}`; return d + 'Z' }
export const CpaScheme = () => (
  <svg viewBox="0 0 780 240" role="img" aria-label="Un impulso corto viene allungato, amplificato e ricompresso">
    <defs><Head id="ca" color="#888" /></defs>
    <path d={bump(70, 170, 40, 4)} fill={RED} /><path d={bump(275, 170, 12, 20)} fill={RED} /><path d={bump(495, 170, 60, 20)} fill={RED} /><path d={bump(715, 170, 145, 4)} fill={RED} />
    <path d="M15 170H765" stroke="#888" />
    {[['allunga', 130, 175], ['amplifica', 365, 410], ['ricomprime', 590, 655]].map(([n, a, b]) => <g key={n}><path d={`M${a} 110H${b}`} stroke="#888" strokeWidth="2" markerEnd="url(#ca)" /><text x={(Number(a) + Number(b)) / 2} y="95" {...mid}>{n}</text></g>)}
    {[['corto', 70], ['lungo e debole', 275], ['lungo e intenso', 495], ['corto e fortissimo', 700]].map(([n, x]) => <text key={n} x={x} y="198" {...mid}>{n}</text>)}
  </svg>
)

/** Dove emettono i laser più comuni: asse logaritmico, da 100 nm a 100 µm. */
export const TypesMap = () => {
  const x = (nm: number) => 50 + ((Math.log10(nm) - 2) / 3) * 690
  const rows: [string, number, number, string][] = [['Eccimeri ArF, KrF, XeCl', 193, 308, GREEN], ['Diodi', 375, 2000, BLUE], ['Elio-neon', 632.8, 632.8, RED], ['Rubino', 694.3, 694.3, RED], ['Titanio-zaffiro', 650, 1100, ORANGE], ['Nd:YAG', 1064, 1064, RED], ['Fibra, itterbio', 1030, 1080, BLUE], ['Fibra, erbio', 1530, 1565, BLUE], ['Cascata quantica', 4000, 12000, GREEN], ['Anidride carbonica', 9400, 10600, RED]]
  return (
    <svg viewBox="0 0 780 370" role="img" aria-label="Lunghezze d’onda dei laser più comuni, dall’ultravioletto all’infrarosso">
      <defs><linearGradient id="vis"><stop offset="0" stopColor="#7048e8" /><stop offset=".25" stopColor="#1c7ed6" /><stop offset=".5" stopColor="#37b24d" /><stop offset=".72" stopColor="#fab005" /><stop offset="1" stopColor="#e03131" /></linearGradient></defs>
      <rect x={x(400)} y="20" width={x(700) - x(400)} height="310" fill="url(#vis)" opacity="0.16" /><text x={x(530)} y="15" {...mid} fontSize="13">visibile</text>
      {rows.map(([n, a, b, c], i) => { const y = 42 + i * 29, right = x(b) > 520; return <g key={n}><rect x={a === b ? x(a) - 2 : x(a)} y={y - 7} width={Math.max(5, x(b) - x(a))} height="14" rx="3" fill={c} /><text x={right ? x(a) - 9 : x(b) + 12} y={y + 5} {...t} fontSize="14" textAnchor={right ? 'end' : 'start'}>{n}</text></g> })}
      <path d="M50 330H740" stroke="#888" />{([[100, '100 nm'], [1000, '1 µm'], [10000, '10 µm'], [100000, '100 µm']] as const).map(([m, n]) => <g key={n}><path d={`M${x(m)} 326v8`} stroke="#888" /><text x={x(m)} y="352" {...mid} fontSize="13">{n}</text></g>)}
    </svg>
  )
}

export const Harmonic = () => (
  <svg viewBox="0 0 780 200" role="img" aria-label="Puntatore verde: un diodo a 808 nm pompa un cristallo che emette a 1064 nm, un secondo cristallo raddoppia la frequenza a 532 nm">
    <defs><Head id="hg" color={GREEN} /></defs>
    <rect x="20" y="60" width="110" height="70" rx="6" fill="#dbeafb" stroke={BLUE} /><text x="75" y="100" {...mid}>diodo</text>
    <path d={wavy(140, 95, 110, 6, 16)} fill="none" stroke="#a61e4d" strokeWidth="2.2" /><text x="195" y="75" {...mid} fontSize="14">808 nm</text>
    <rect x="265" y="60" width="110" height="70" rx="6" fill="#ffe3b3" stroke="#d99a1c" /><text x="320" y="92" {...mid}>Nd:YVO₄</text><text x="320" y="112" {...mid} fontSize="13">emette</text>
    <path d={wavy(385, 95, 110, 6, 22)} fill="none" stroke="#862e9c" strokeWidth="2.2" /><text x="440" y="75" {...mid} fontSize="14">1064 nm</text>
    <rect x="510" y="60" width="110" height="70" rx="6" fill="#d8f0dc" stroke={GREEN} /><text x="565" y="92" {...mid}>KTP</text><text x="565" y="112" {...mid} fontSize="13">raddoppia</text>
    <path d={`${wavy(630, 95, 110, 6, 11)}L755 95`} fill="none" stroke={GREEN} strokeWidth="2.6" markerEnd="url(#hg)" /><text x="690" y="75" {...mid} fontSize="14">532 nm</text>
    <text x="390" y="175" {...mid} fontSize="13.5" fill="#666">I primi due fasci sono infrarossi: senza un filtro in uscita non si vedono, ma ci sono</text>
  </svg>
)

export const Eye = () => (
  <svg viewBox="0 0 780 260" role="img" aria-label="Il cristallino concentra un fascio parallelo in un punto della retina">
    <path d="M20 95H460M20 165H460" stroke={RED} strokeWidth="2.2" /><path d="M20 95H460L684 130L460 165H20Z" fill={RED} opacity="0.13" /><path d="M460 95L684 130L460 165" fill="none" stroke={RED} strokeWidth="2.2" />
    <circle cx="560" cy="130" r="125" fill="none" stroke={INK} strokeWidth="2.2" /><path d="M462 85Q484 130 462 175Q442 130 462 85Z" fill="#dbeafb" stroke={BLUE} />
    <circle cx="684" cy="130" r="5" fill={RED} /><text x="230" y="80" {...mid}>fascio parallelo, 7 mm</text><text x="505" y="70" {...t}>cristallino</text><text x="560" y="205" {...mid}>punto sulla retina</text><path d="M620 195L678 138" stroke="#888" />
  </svg>
)
