import { DAY, rate } from '../engine/altitude'
import { num } from '../format'
import { BLUE, ORANGE } from './LineChart'

const RED = '#d6336c', GREEN = '#2b8a3e'
const t = { fontSize: 15, fill: '#333' }
const mid = { ...t, textAnchor: 'middle' as const }
const Tip = ({ id, color }: { id: string; color: string }) => <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={color} /></marker>

/** Quanto anticipa in un giorno un orologio a varie quote. */
export const MountainClocks = () => {
  const Y = (h: number) => 285 - (h / 9000) * 228
  return (
    <svg viewBox="0 0 760 320" role="img" aria-label="Profilo di una montagna con l’anticipo giornaliero degli orologi a diverse quote">
      <path d={`M0 ${Y(0)}L150 ${Y(150)}L230 ${Y(1500)}L285 ${Y(1250)}L350 ${Y(3500)}L385 ${Y(3150)}L445 ${Y(4806)}L490 ${Y(3700)}L560 ${Y(6300)}L640 ${Y(8849)}L700 ${Y(6500)}L760 ${Y(5200)}V${Y(0)}Z`} fill="#dee7f0" stroke="#9fb3c8" />
      {([[60, 0, 'mare'], [230, 1500, '1500 m'], [350, 3500, 'Plateau Rosa, 3500 m'], [445, 4806, 'Monte Bianco, 4806 m'], [640, 8849, 'Everest, 8849 m']] as const).map(([x, h, name], i) => (
        <g key={name}><circle cx={x} cy={Y(h)} r="7" fill={i ? BLUE : '#555'} /><text x={x - 10} y={Y(h) - 32} {...t} textAnchor={i ? 'end' : 'middle'} dx={i ? 0 : 10}>{name}</text><text x={x - 10} y={Y(h) - 13} {...t} fontWeight="600" textAnchor={i ? 'end' : 'middle'} dx={i ? 0 : 10}>{h ? `+${num(rate(0, h) * DAY * 1e9, 0)} ns` : 'riferimento'}</text></g>
      ))}
      <text x="380" y="310" {...mid}>anticipo in un giorno, in nanosecondi (miliardesimi di secondo)</text>
    </svg>
  )
}

/** Principio di equivalenza: due orologi in un razzo che accelera. */
export const Elevator = () => (
  <svg viewBox="0 0 760 290" role="img" aria-label="A sinistra un razzo che accelera, a destra un edificio fermo a terra: in entrambi il segnale partito dal basso arriva in alto più lento">
    <defs><Tip id="el-up" color={RED} /><Tip id="el-a" color="#555" /></defs>
    {([[190, 'razzo che accelera con a = g'], [570, 'edificio fermo a terra']] as const).map(([x, name], i) => (
      <g key={name}>
        {i ? <><rect x={x - 48} y="40" width="96" height="190" fill="#f1f3f5" stroke="#868e96" /><line x1={x - 130} x2={x + 130} y1="230" y2="230" stroke="#555" strokeWidth="3" /></> : <path d={`M${x - 48} 230V75Q${x - 40} 30 ${x} 12Q${x + 40} 30 ${x + 48} 75V230Z`} fill="#f1f3f5" stroke="#868e96" />}
        <circle cx={x} cy="68" r="15" fill="#fff" stroke={BLUE} strokeWidth="3" /><path d={`M${x} 59V68H${x + 7}`} stroke={BLUE} strokeWidth="2.5" fill="none" />
        <circle cx={x} cy="208" r="15" fill="#fff" stroke={ORANGE} strokeWidth="3" /><path d={`M${x} 199V208H${x + 7}`} stroke={ORANGE} strokeWidth="2.5" fill="none" />
        <path d={`M${x} 190` + Array.from({ length: 50 }, (_, k) => { const u = (k + 1) / 50; return `L${(x + 9 * Math.sin(2 * Math.PI * (7 * u - 2.6 * u * u))).toFixed(1)} ${(190 - u * 92).toFixed(1)}` }).join('')} fill="none" stroke={RED} strokeWidth="2" />
        <line x1={x} x2={x} y1="98" y2="88" stroke={RED} strokeWidth="2" markerEnd="url(#el-up)" />
        <line x1={x + 72} x2={x + 72} y1={i ? 90 : 170} y2={i ? 170 : 90} stroke="#555" strokeWidth="2.5" markerEnd="url(#el-a)" /><text x={x + 84} y="136" {...t} fontStyle="italic">{i ? 'g' : 'a'}</text>
        <text x={x - 62} y="136" {...t} textAnchor="end" fontStyle="italic">h</text><path d={`M${x - 56} 68V208M${x - 61} 68H${x - 51}M${x - 61} 208H${x - 51}`} stroke="#555" />
        <text x={x} y="262" {...mid}>{name}</text>
      </g>
    ))}
    <text x="380" y="284" {...mid}>dentro, nessun esperimento distingue i due casi</text>
  </svg>
)

/** Perché l'atomo frena: lo spostamento Doppler sceglie il fascio. */
export const CoolingIdea = () => (
  <svg viewBox="0 0 760 270" role="img" aria-label="Un atomo che va verso destra assorbe dal fascio che gli viene incontro e rallenta">
    <defs><Tip id="ci-r" color={RED} /><Tip id="ci-b" color={BLUE} /><Tip id="ci-k" color="#555" /></defs>
    <circle cx="380" cy="80" r="22" fill="#ffd8a8" stroke={ORANGE} strokeWidth="2.5" /><line x1="380" x2="450" y1="36" y2="36" stroke="#555" strokeWidth="2.5" markerEnd="url(#ci-k)" /><text x="380" y="24" {...mid}>velocità</text>
    {[0, 1].map((i) => { const x0 = i ? 700 : 60, x1 = i ? 420 : 340, c = i ? BLUE : RED, n = i ? 14 : 8; return <g key={i}><path d={`M${x0} 80` + Array.from({ length: 120 }, (_, k) => { const u = (k + 1) / 120; return `L${(x0 + (x1 - x0) * u * 0.96).toFixed(1)} ${(80 + 11 * Math.sin(2 * Math.PI * n * u)).toFixed(1)}` }).join('')} fill="none" stroke={c} strokeWidth="2" /><line x1={x0 + (x1 - x0) * 0.95} x2={x1} y1="80" y2="80" stroke={c} strokeWidth="2" markerEnd={`url(#ci-${i ? 'b' : 'r'})`} /></g> })}
    <text x="200" y="122" {...mid}>fascio che lo insegue:</text><text x="200" y="142" {...mid}>lo vede più rosso, quasi non assorbe</text>
    <text x="560" y="122" {...mid}>fascio che gli viene incontro:</text><text x="560" y="142" {...mid}>lo vede più blu, vicino alla riga, assorbe</text>
    <line x1="120" x2="640" y1="240" y2="240" stroke="#777" />
    <path d={'M' + Array.from({ length: 131 }, (_, k) => { const x = 120 + k * 4, u = (x - 440) / 38; return `${x} ${(238 - 62 / (1 + u * u)).toFixed(1)}` }).join('L')} fill="none" stroke="#333" strokeWidth="2" />
    {([[388, '#555', 'laser'], [330, RED, 'inseguitore'], [428, BLUE, 'frontale']] as const).map(([x, c, n], i) => <g key={n}><line x1={x} x2={x} y1="240" y2={i === 0 ? 178 : 196} stroke={c} strokeWidth="3" strokeDasharray={i ? undefined : '5 4'} /><text x={x - 6} y={i === 0 ? 176 : 192} {...t} textAnchor="end" fill={c}>{i === 2 ? '' : n}</text></g>)}
    <text x="486" y="196" {...t}>assorbimento dell’atomo</text><text x="640" y="262" {...t} textAnchor="end">frequenza →</text><text x="428" y="262" {...mid} fill={BLUE}>frontale</text>
  </svg>
)

/** Trappola magneto-ottica: sei fasci e due bobine. */
export const TrapScheme = () => (
  <svg viewBox="0 0 760 290" role="img" aria-label="Sei fasci laser si incrociano al centro di due bobine: gli atomi si raccolgono dove il campo è nullo">
    <defs><marker id="ts" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0L10 5L0 10z" fill={RED} /></marker></defs>
    {[52, 238].map((y, i) => <g key={y}><ellipse cx="300" cy={y} rx="105" ry="24" fill="none" stroke={ORANGE} strokeWidth="9" opacity="0.85" /><text x="425" y={y + 5} {...t}>{i ? 'bobina, corrente opposta' : 'bobina'}</text></g>)}
    {([[60, 145, 270, 145], [540, 145, 330, 145], [300, 12, 300, 118], [300, 280, 300, 172], [185, 215, 277, 159], [415, 75, 323, 131]] as const).map(([a, b, c, d]) => <line key={`${a}${b}`} x1={a} y1={b} x2={c} y2={d} stroke={RED} strokeWidth="6" opacity="0.65" markerEnd="url(#ts)" />)}
    <circle cx="300" cy="145" r="12" fill={BLUE} /><path d="M312 152L560 196" stroke="#777" /><text x="566" y="196" {...t}>nube di atomi, grande</text><text x="566" y="216" {...t}>qualche millimetro</text><text x="60" y="130" {...t}>laser</text>
  </svg>
)

/** La catena di acceleratori verso l'LHC. */
export const AcceleratorChain = () => (
  <svg viewBox="0 0 760 358" role="img" aria-label="Linac4, Booster, PS, SPS e LHC, con le energie, e le deviazioni verso antimateria, nuclei e neutrini">
    <defs><Tip id="ac" color="#555" /></defs>
    {([[70, 262, 18, 'Linac4', '160 MeV', '86 m'], [185, 262, 13, 'Booster', '2 GeV', '157 m'], [300, 255, 25, 'PS', '26 GeV', '628 m'], [440, 235, 48, 'SPS', '450 GeV', '7 km'], [630, 160, 112, 'LHC', '6,8 TeV', '27 km']] as const).map(([x, y, r, n, e, l], i) => (
      <g key={n}>{i ? <circle cx={x} cy={y} r={r} fill="none" stroke={BLUE} strokeWidth={i === 4 ? 6 : 4} /> : <line x1={x - 34} x2={x + 34} y1={y} y2={y} stroke={BLUE} strokeWidth="6" />}
        <text x={x} y={i === 4 ? 138 : 308} {...mid} fontWeight="600">{n}</text><text x={x} y={i === 4 ? 159 : 328} {...mid}>{e}</text><text x={x} y={i === 4 ? 180 : 348} {...mid}>{l}</text></g>
    ))}
    {([[108, 262, 166, 262], [202, 260, 270, 257], [328, 250, 386, 240], [482, 208, 522, 188]] as const).map(([a, b, c, d]) => <line key={a} x1={a} y1={b} x2={c} y2={d} stroke="#555" strokeWidth="2" markerEnd="url(#ac)" />)}
    <path d="M285 228L240 120" stroke={RED} strokeWidth="2" strokeDasharray="5 4" /><text x="235" y="92" {...mid} fill={RED}>antimateria</text><text x="235" y="111" {...mid} fill={RED}>(AD, ELENA)</text>
    <path d="M178 248L110 150" stroke={GREEN} strokeWidth="2" strokeDasharray="5 4" /><text x="100" y="124" {...mid} fill={GREEN}>nuclei rari</text><text x="100" y="143" {...mid} fill={GREEN}>(ISOLDE)</text>
    <path d="M425 188L400 70" stroke={ORANGE} strokeWidth="2" strokeDasharray="5 4" /><text x="395" y="40" {...mid}>bersagli fissi</text><text x="395" y="59" {...mid}>(area Nord)</text>
    {([[630, 48, 'ATLAS'], [630, 272, 'CMS'], [530, 104, 'ALICE'], [730, 104, 'LHCb']] as const).map(([x, y, n], i) => <g key={n}><circle cx={x} cy={y} r="8" fill={ORANGE} /><text x={i === 2 ? x + 14 : i === 3 ? x - 14 : x} y={i === 1 ? 300 : i === 0 ? 34 : y + 6} {...t} textAnchor={i === 2 ? 'start' : i === 3 ? 'end' : 'middle'}>{n}</text></g>)}
  </svg>
)

/** Che cosa lascia ogni particella negli strati di un rivelatore. */
export const DetectorLayers = () => {
  const layers = [[110, 130, 'tracciatore', '#e7f1fb'], [240, 120, 'calorimetro elettromagnetico', '#fdebd9'], [360, 150, 'calorimetro adronico', '#e6f4ea'], [510, 90, 'magnete', '#e9ecef'], [600, 150, 'camere per muoni', '#f3e8f7']] as const
  const Star = ({ x, y }: { x: number; y: number }) => <path d={Array.from({ length: 9 }, (_, i) => `M${x} ${y}L${x + 26 * Math.cos(-0.7 + i * 0.175)} ${y + 26 * Math.sin(-0.7 + i * 0.175)}`).join('')} stroke={RED} strokeWidth="1.6" />
  return (
    <svg viewBox="0 0 760 330" role="img" aria-label="Fotoni ed elettroni si fermano nel primo calorimetro, gli adroni nel secondo, i muoni attraversano tutto, i neutrini non lasciano traccia">
      {layers.map(([x, w, n, c]) => <g key={n}><rect x={x} y="46" width={w - 3} height="270" fill={c} />{n.split(' ').length > 1 && n !== 'camere per muoni' ? n.split(' ').map((s, i) => <text key={s} x={x + w / 2} y={18 + i * 18} {...mid}>{s}</text>) : <text x={x + w / 2} y="36" {...mid}>{n}</text>}</g>)}
      {([['fotone', 75, 250, false, true], ['elettrone', 120, 250, true, true], ['protone', 165, 380, true, true], ['neutrone', 210, 380, false, true], ['muone', 255, 750, true, false], ['neutrino', 300, 750, false, false]] as const).map(([n, y, end, seen, stop]) => (
        <g key={n}><text x="98" y={y + 5} {...t} textAnchor="end">{n}</text><line x1="106" x2={end} y1={y} y2={y} stroke={n === 'neutrino' ? '#adb5bd' : '#333'} strokeWidth={seen ? 2.6 : 1.6} strokeDasharray={seen ? undefined : '6 5'} />{stop && <Star x={end} y={y} />}</g>
      ))}
    </svg>
  )
}

/** Le particelle elementari e quelle scoperte al CERN. */
export const Particles = () => {
  const cell = (x: number, y: number, s: string, n: string, c: string, here = false) => <g key={n}><rect x={x} y={y} width="104" height="58" rx="4" fill={c} stroke={here ? RED : '#ced4da'} strokeWidth={here ? 3.5 : 1} /><text x={x + 12} y={y + 26} fontSize="19" fontStyle="italic" fill="#222">{s}</text><text x={x + 12} y={y + 48} fontSize="14" fill="#333">{n}</text></g>
  const rows: [string, [string, string][]][] = [['#e7f1fb', [['u', 'up'], ['c', 'charm'], ['t', 'top']]], ['#e7f1fb', [['d', 'down'], ['s', 'strange'], ['b', 'beauty']]], ['#e6f4ea', [['e', 'elettrone'], ['μ', 'muone'], ['τ', 'tau']]], ['#e6f4ea', [['νₑ', 'neutrino e'], ['ν_μ', 'neutrino μ'], ['ν_τ', 'neutrino τ']]]]
  return (
    <svg viewBox="0 0 760 310" role="img" aria-label="Sei quark, sei leptoni, i mediatori delle forze e il bosone di Higgs; W, Z e Higgs sono stati scoperti al CERN">
      {rows.map(([c, list], j) => list.map(([s, n], i) => cell(110 + i * 112, 30 + j * 66, s.replace('_μ', '').replace('_τ', ''), n, c)))}
      <text x="100" y="98" {...t} textAnchor="end">quark</text><text x="100" y="230" {...t} textAnchor="end">leptoni</text><text x="276" y="18" {...mid}>materia, tre famiglie</text>
      {cell(478, 30, 'g', 'gluone', '#fdebd9')}{cell(478, 96, 'γ', 'fotone', '#fdebd9')}{cell(478, 162, 'Z', 'bosone Z', '#fdebd9', true)}{cell(478, 228, 'W', 'bosone W', '#fdebd9', true)}{cell(620, 30, 'H', 'Higgs', '#fff3bf', true)}
      <text x="530" y="18" {...mid}>forze</text><text x="672" y="18" {...mid}>massa</text><rect x="610" y="178" width="22" height="16" fill="none" stroke={RED} strokeWidth="3" /><text x="640" y="192" {...t}>scoperte</text><text x="640" y="211" {...t}>al CERN</text>
    </svg>
  )
}
