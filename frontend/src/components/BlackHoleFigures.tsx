import LineChart, { BLUE, ORANGE } from './LineChart'

const RED = '#d6336c', GREEN = '#2b8a3e'
const t = { fontSize: 15, fill: '#333' }
const mid = { ...t, textAnchor: 'middle' as const }
const Tip = ({ id, color }: { id: string; color: string }) => <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={color} /></marker>

/** Che cosa resta di una stella a seconda della massa iniziale. */
export const StarFates = () => (
  <svg viewBox="0 0 760 290" role="img" aria-label="Le stelle fino a circa 8 Soli diventano nane bianche, da 8 a circa 20 stelle di neutroni, sopra spesso buchi neri">
    <defs><Tip id="bh-fate" color="#555" /></defs>
    {([['meno di circa 8 Soli', 20, ORANGE, 'nana bianca', 'sostenuta dagli elettroni', 'fino a 1,4 Soli', 13, '#9ec5ee'], ['da circa 8 a 20 Soli', 32, '#ffd43b', 'stella di neutroni', 'neutroni e forza nucleare', 'fino a circa 2,2 Soli', 7, GREEN], ['oltre circa 20 Soli', 46, BLUE, 'buco nero', 'niente lo sostiene', 'da circa 3 Soli in su', 15, '#111']] as const).map(([mass, R, c, name, why, end, r, fill], i) => {
      const x = 130 + i * 250
      return (
        <g key={name}>
          <text x={x} y="20" {...mid}>{mass}</text><circle cx={x} cy="82" r={R} fill={c} opacity="0.85" />
          <line x1={x} x2={x} y1="136" y2="172" stroke="#555" strokeWidth="2" markerEnd="url(#bh-fate)" />
          <circle cx={x} cy="195" r={r} fill={fill} stroke="#333" />
          <text x={x} y="233" {...mid} fontWeight="600">{name}</text><text x={x} y="254" {...mid}>{why}</text><text x={x} y="275" {...mid}>{end}</text>
        </g>
      )
    })}
  </svg>
)

/** Coni di luce che si inclinano verso il centro. */
export const LightCones = () => {
  const X = (r: number) => 90 + r * 105
  return (
    <svg viewBox="0 0 760 270" role="img" aria-label="Lontano il cono di luce è dritto, all’orizzonte un lato è verticale, dentro è tutto rivolto verso il centro">
      <defs><Tip id="bh-cone" color={RED} /></defs>
      <rect x={X(0)} y="25" width={X(2) - X(0)} height="195" fill="#111" opacity="0.08" />
      <line x1={X(0)} x2={X(0)} y1="25" y2="220" stroke={RED} strokeWidth="4" strokeDasharray="7 4" /><line x1={X(2)} x2={X(2)} y1="25" y2="220" stroke="#111" strokeWidth="2.5" />
      <line x1={X(0)} x2="740" y1="220" y2="220" stroke="#777" />
      {[0.7, 1.35, 2, 3.2, 5.6].map((r) => {
        // coordinate regolari sull'orizzonte: la luce entrante scende a velocità 1, quella uscente a (1 − 2/r)/(1 + 2/r)
        const v = (1 - 2 / r) / (1 + 2 / r), H = 62, x = X(r), a = x - H, b = x + v * H
        return <g key={r}><path d={`M${x} 190L${a} ${190 - H}L${b} ${190 - H}Z`} fill={ORANGE} fillOpacity="0.35" stroke={ORANGE} strokeWidth="2" /><circle cx={x} cy="190" r="4.5" fill="#111" /><line x1={x} y1="190" x2={(a + b) / 2} y2={190 - H - 22} stroke={RED} strokeWidth="2" markerEnd="url(#bh-cone)" /></g>
      })}
      <text x={X(0)} y="244" {...mid}>centro</text><text x={X(2)} y="244" {...mid}>orizzonte</text><text x="735" y="244" {...t} textAnchor="end">distanza dal centro →</text><text x="28" y="30" {...t}>futuro ↑</text>
    </svg>
  )
}

/** Raggi veri, calcolati: sotto la soglia cadono, sopra vengono deviati. */
const RAYS = [2, 3.5, 4.8, 5.32, 5.7, 6.6, 8, 10].flatMap((b) => [b, -b]).map((b) => {
  const pts: [number, number][] = []
  let p: [number, number, number] = [16, b, 0], v: [number, number, number] = [-1, 0, 0], fell = false
  const h2 = b * b
  for (let i = 0; i < 1400; i++) {
    const r = Math.hypot(...p); if (r < 2) { fell = true; break } if (i > 5 && (Math.abs(p[0]) > 16.5 || Math.abs(p[1]) > 12)) break
    pts.push([p[0], p[1]]); const k = (-3 * h2) / r ** 5, dt = 0.03 * Math.min(r, 5)
    const half = v.map((x, j) => x + (p[j] * k * dt) / 2), n = p.map((x, j) => x + half[j] * dt) as typeof p, m = Math.hypot(...n), q = (-3 * h2) / m ** 5
    v = half.map((x, j) => x + (n[j] * q * dt) / 2) as typeof v; p = n
  }
  return { b, fell, pts }
})
export const ShadowRays = () => (
  <svg viewBox="0 0 760 380" role="img" aria-label="Raggi paralleli verso un buco nero: quelli entro 5,2 volte GM/c² cadono, gli altri si piegano">
    {RAYS.map(({ b, fell, pts }) => <path key={b} d={'M' + pts.filter((_, i) => i % 3 === 0).map(([x, y]) => `${(400 - x * 15).toFixed(1)} ${(180 - y * 15).toFixed(1)}`).join('L')} fill="none" stroke={fell ? RED : BLUE} strokeWidth="1.8" />)}
    <circle cx="400" cy="180" r="30" fill="#111" />
    <circle cx="400" cy="180" r="45" fill="none" stroke={ORANGE} strokeWidth="2" strokeDasharray="6 4" />
    <path d={`M130 ${180 - 5.196 * 15}V${180 + 5.196 * 15}M122 ${180 - 5.196 * 15}H138M122 ${180 + 5.196 * 15}H138`} stroke="#333" strokeWidth="2" />
    <text x="112" y="185" {...t} textAnchor="end">ombra</text>
    <g><line x1="120" x2="150" y1="365" y2="365" stroke={RED} strokeWidth="2.5" /><text x="157" y="370" {...t}>cade</text><line x1="230" x2="260" y1="365" y2="365" stroke={BLUE} strokeWidth="2.5" /><text x="267" y="370" {...t}>passa</text><line x1="350" x2="380" y1="365" y2="365" stroke={ORANGE} strokeWidth="2.5" strokeDasharray="6 4" /><text x="387" y="370" {...t}>orbita circolare della luce, r = 3 GM/c²</text></g>
  </svg>
)

/** Le parti di un buco nero che inghiotte gas. */
export const DiskJet = () => (
  <svg viewBox="0 0 760 330" role="img" aria-label="Schema: buco nero al centro, disco di gas attorno, corona calda sopra e due getti lungo l’asse">
    <path d="M380 165L352 12H408ZM380 165L352 318H408Z" fill={BLUE} opacity="0.35" />
    {[-1, 1].map((s) => <path key={s} d={`M${380 + s * 34} 159L${380 + s * 280} 138V192L${380 + s * 34} 171Z`} fill={ORANGE} opacity="0.85" />)}
    <ellipse cx="380" cy="165" rx="70" ry="52" fill="none" stroke={RED} strokeWidth="2" strokeDasharray="5 4" />
    <circle cx="380" cy="165" r="19" fill="#111" />
    <text x="425" y="35" {...t}>getto: plasma quasi alla velocità della luce</text><text x="560" y="222" {...t}>disco: gas che spiraleggia</text><text x="560" y="242" {...t}>e si scalda per attrito</text>
    <path d="M326 131L290 82" stroke="#777" /><text x="318" y="50" {...t} textAnchor="end">corona: elettroni caldissimi,</text><text x="318" y="70" {...t} textAnchor="end">emette raggi X</text>
    <path d="M366 178L300 250" stroke="#777" /><text x="296" y="266" {...t} textAnchor="end">orizzonte</text>
  </svg>
)

/** Aree degli orizzonti prima e dopo la prima fusione osservata. */
export const AreaLaw = () => (
  <svg viewBox="0 0 760 210" role="img" aria-label="La superficie finale è maggiore della somma delle due iniziali">
    <defs><Tip id="bh-area" color="#555" /></defs>
    {([[110, 36, '36 Soli'], [270, 29, '29 Soli'], [560, 62 * 0.93, '62 Soli, in rotazione']] as const).map(([x, r, n]) => <g key={n}><circle cx={x} cy="92" r={r * 1.35} fill="#111" /><text x={x} y="200" {...mid}>{n}</text></g>)}
    <text x="195" y="99" {...mid} fontSize="26">+</text><line x1="345" x2="440" y1="92" y2="92" stroke="#555" strokeWidth="2.5" markerEnd="url(#bh-area)" />
    <text x="392" y="76" {...mid}>3 Soli di onde</text>
  </svg>
)

const x = Array.from({ length: 201 }, (_, i) => i / 200)
const area = x.map((s) => (1 - s) ** (2 / 3)), out = area.map((s) => 1 - s)
/** Entropia della radiazione: calcolo di Hawking e curva di Page, con una normalizzazione semplificata. */
export const PageCurve = () => (
  <LineChart title="Entropia della radiazione" height={300} xLabel="tempo, frazione della durata" yLabel="entropia, frazione dell’iniziale" xRange={[0, 1]} yRange={[0, 1.05]}
    series={[{ name: 'calcolo di Hawking', x, y: out, color: ORANGE }, { name: 'curva di Page', x, y: x.map((_, i) => Math.min(out[i], area[i]) - 0.012), color: BLUE, width: 2.6 }]} />
)

/** Masse note, su scala logaritmica. */
export const MassScale = () => {
  const X = (m: number) => 40 + (Math.log10(m) / 11) * 690
  return (
    <svg viewBox="0 0 760 230" role="img" aria-label="Scala delle masse: stellari da 3 a 225 Soli, intermedi attorno a diecimila, supermassicci fino a decine di miliardi">
      <line x1="40" x2="730" y1="150" y2="150" stroke="#777" />
      {[0, 2, 4, 6, 8, 10].map((e) => <g key={e}><line x1={X(10 ** e)} x2={X(10 ** e)} y1="145" y2="155" stroke="#777" /><text x={X(10 ** e)} y="175" {...mid}>10{e > 0 && <tspan dy="-6" fontSize="11">{e}</tspan>}{e === 0 && <tspan dy="-6" fontSize="11">0</tspan>}</text></g>)}
      <text x="385" y="205" {...mid}>massa, in Soli</text>
      {([[3, 225, BLUE, 'stellari'], [225, 1e5, '#adb5bd', 'intermedi: pochi'], [1e5, 6e10, ORANGE, 'supermassicci']] as const).map(([a, b, c, n]) => <g key={n}><rect x={X(a)} y="118" width={X(b) - X(a) - 2} height="22" fill={c} opacity="0.85" /><text x={(X(a) + X(b)) / 2} y="102" {...mid} fontWeight="600">{n}</text></g>)}
      {([[21.2, 'Cygnus X-1', 40], [8200, 'Omega Centauri', 40], [4.3e6, 'Sagittarius A*', 40], [6.5e9, 'M87*', 40]] as const).map(([m, n, y]) => <g key={n}><line x1={X(m)} x2={X(m)} y1={y + 8} y2="84" stroke="#555" strokeDasharray="3 3" /><path d={`M${X(m)} 106V118`} stroke="#555" strokeDasharray="3 3" /><circle cx={X(m)} cy="129" r="4" fill="#111" /><text x={X(m)} y={y} {...mid}>{n}</text></g>)}
    </svg>
  )
}
