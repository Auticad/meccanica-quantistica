import { Line } from '@react-three/drei'
import { useMemo, useState } from 'react'
import { Arrow, BlochFrame, toScene } from '../components/BlochSphere'
import { Choice, Downloads, Lab, Slider } from '../components/Controls'
import LineChart, { BLUE, ORANGE } from '../components/LineChart'
import Scene from '../components/Scene'
import { huckel, MOLECULES, polarBond, type Molecule } from '../engine/huckel'
import * as S from '../engine/spin'
import { wave, type Shape } from '../engine/uncertainty'
import { saveCsv } from '../export'
import { num } from '../format'
import { Out, si } from './LaserLabs'

const NOTES: Record<Shape, string> = {
  gaussiana: 'È la forma migliore: il prodotto vale esattamente ħ/2, il minimo possibile.',
  seno: 'Stato più basso di una buca infinita. Il prodotto è 0,57 ħ: poco sopra il minimo.',
  esponenziale: 'La punta al centro richiede impulsi alti: il prodotto è 0,71 ħ.',
  due: 'Due picchi stretti e lontani. Lo spettro mostra frange, come con due fenditure: Δp è deciso dalla larghezza di ciascun picco, Δx dalla distanza.',
  corrente: 'Una gaussiana che ha già viaggiato e si è allargata. Lo spettro è lo stesso di una gaussiana più stretta: il prodotto è sopra il minimo.',
}

export function UncertaintyLab() {
  const [shape, setShape] = useState<Shape>('gaussiana')
  const [d, setD] = useState(0.2)
  const w = useMemo(() => wave(shape, d, 2), [shape, d])
  const cut = (x: Float64Array, y: Float64Array, m: number) => { const i = [...x.keys()].filter((k) => Math.abs(x[k]) <= m); return { x: i.map((k) => x[k]), y: i.map((k) => y[k]) } }
  const a = cut(w.x, w.density, 1.5), b = cut(w.k, w.spectrum, 30)
  return (
    <Lab controls={<>
      <Choice label="Forma dell’onda" value={shape} options={[['gaussiana', 'Gaussiana'], ['seno', 'In una buca'], ['esponenziale', 'A punta'], ['due', 'Due picchi'], ['corrente', 'Già allargata']]} onChange={setShape} />
      <Slider label="Scarto Δx" unit="nm" value={d} min={0.05} max={0.5} step={0.01} onChange={setD} />
      <p className="text-secondary m-0">Le scale dei due assi orizzontali restano ferme: stringi a sinistra e guarda a destra.</p>
    </>}>
      <section className="card"><div className="card-body">
        <LineChart title="Dove può trovarsi" height={220} xLabel="posizione (nm)" yLabel="|ψ|² (1/nm)" xRange={[-1.5, 1.5]} yRange={[0, Math.max(...a.y) * 1.12]} series={[{ name: 'posizione', ...a, color: BLUE, fill: true, spikes: true }]} />
        <LineChart title="Quale impulso può avere" height={220} xLabel="impulso (ħ/nm)" yLabel="|φ|² (nm)" xRange={[-30, 30]} yRange={[0, Math.max(...b.y) * 1.12]} series={[{ name: 'impulso', ...b, color: ORANGE, fill: true, spikes: true }]} />
        <Out list={[['Δx', `${num(w.dx, 2)} nm`], ['Δp', `${num(w.dk, 2)} ħ/nm`], ['Prodotto', `${num(w.dx * w.dk, 2)} ħ`], ['Energia cinetica media, elettrone', `${num(0.0380998 * w.dk ** 2, 2)} eV`]]} />
        <p className="reading-line">{NOTES[shape]}</p>
        <Downloads onCsv={() => saveCsv('indeterminazione', ['x_nm', 'densita'], [w.x, w.density])} />
      </div></section>
    </Lab>
  )
}

const START: S.Magnet[] = [{ angle: 0, keep: 'su' }, { angle: 90, keep: 'su' }, { angle: 0, keep: 'su' }]
const KEEP = [['su', 'solo il fascio su'], ['giù', 'solo il fascio giù'], ['entrambi', 'riunisci i due']] as const
export function MagnetsLab() {
  const [m, setM] = useState(START)
  const beams = S.sequence(m.slice(0, 2)), last = beams[2], p = S.up(last.bloch, m[2].angle)
  const change = (i: number, v: Partial<S.Magnet>) => setM(m.map((x, j) => (j === i ? { ...x, ...v } : x)))
  const n = (f: number) => num(1000 * f, 0)
  const box = (x: number, i: number) => {
    const k = m[i].keep, both = i === 2 || k === 'entrambi'
    return (
      <g key={i}>
        <rect x={x} y="75" width="110" height="90" rx="6" fill="#eef4fc" stroke={BLUE} strokeWidth="1.5" /><text x={x + 55} y="66" fontSize="15" textAnchor="middle" fill="#333">magnete {i + 1}, {m[i].angle}°</text>
        <g transform={`rotate(${m[i].angle} ${x + 55} 120)`}><line x1={x + 55} x2={x + 55} y1="150" y2="96" stroke={BLUE} strokeWidth="3" /><path d={`M${x + 48} 100L${x + 55} 86L${x + 62} 100Z`} fill={BLUE} /></g>
        {i < 2 && !both && <path d={`M${x + 110} ${k === 'su' ? 140 : 100}h26m0 -9v18`} stroke="#999" strokeWidth="4" fill="none" />}
      </g>
    )
  }
  return (
    <Lab controls={<>
      {[0, 1, 2].map((i) => <div key={i} className="d-grid gap-2"><Slider label={`Magnete ${i + 1}, angolo`} unit="°" value={m[i].angle} min={0} max={180} step={5} onChange={(angle) => change(i, { angle })} />{i < 2 && <Choice label="Dopo passa" value={m[i].keep} options={KEEP} onChange={(keep) => change(i, { keep })} />}</div>)}
      <div className="examples mt-0">
        <button type="button" className="link-like" onClick={() => setM(START)}>Verticale, orizzontale, verticale</button>
        <button type="button" className="link-like" onClick={() => setM([START[0], { angle: 90, keep: 'entrambi' }, START[2]])}>Con i rami riuniti</button>
      </div>
    </>}>
      <section className="card"><div className="card-body">
        <div className="wide-svg"><svg viewBox="0 0 760 235" role="img" aria-label={`Su 1000 atomi, ${n(last.fraction * p)} escono su e ${n(last.fraction * (1 - p))} giù dall’ultimo magnete`}>
          <text x="8" y="112" fontSize="17" fill="#222">1000 →</text>
          {[90, 290, 490].map((x, i) => box(x, i))}
          {[1, 2].map((i) => <text key={i} x={45 + i * 200} y={m[i - 1].keep === 'entrambi' ? 125 : m[i - 1].keep === 'su' ? 108 : 148} fontSize="17" fill="#222" textAnchor="middle">{n(beams[i].fraction)} →</text>)}
          <text x="612" y="102" fontSize="17" fill="#222">→ su: <tspan fontWeight="700">{n(last.fraction * p)}</tspan></text><text x="612" y="152" fontSize="17" fill="#222">→ giù: <tspan fontWeight="700">{n(last.fraction * (1 - p))}</tspan></text>
          <text x="380" y="215" fontSize="14" fill="#666" textAnchor="middle">valori medi; gli angoli sono misurati dalla verticale</text>
        </svg></div>
        <p className="reading-line">{m[1].keep === 'entrambi'
          ? 'I due rami del secondo magnete si riuniscono senza che nulla registri la strada: è come se quel magnete non ci fosse.'
          : m[0].keep !== 'entrambi' && m[0].angle === m[2].angle && m[1].angle % 180 !== m[0].angle % 180
            ? 'Il primo e il terzo magnete misurano la stessa direzione, eppure escono tutti e due i risultati: la misura in mezzo ha cancellato il primo.'
            : 'La quota che passa dipende dall’angolo tra un magnete e il precedente: cos²(θ/2).'}</p>
      </div></section>
    </Lab>
  )
}

export function ResonanceLab() {
  const [kind, setKind] = useState<S.Nucleus>('protone')
  const [field, setField] = useState(1.5)
  const [off, setOff] = useState(0)
  const [drive, setDrive] = useState(1)
  const [time, setTime] = useState(250)
  const larmor = S.NUCLEI[kind][1] * field, T = time * 1e-6
  const p = S.rabi(drive * 1e3, off * 1e3, T)
  const trail = useMemo(() => S.precess(drive * 1e3, off * 1e3, T, 300), [drive, off, T])
  const x = Array.from({ length: 401 }, (_, i) => -6 + i * 0.03), y = x.map((f) => S.rabi(drive * 1e3, f * 1e3, T))
  return (
    <Lab controls={<>
      <Choice label="Che cosa risuona" value={kind} options={[['protone', 'Protone'], ['carbonio', 'Carbonio 13'], ['elettrone', 'Elettrone']]} onChange={setKind} />
      <Slider label="Campo fisso" unit="T" value={field} min={0.1} max={12} step={0.1} onChange={setField} />
      <Slider label="Distanza dalla risonanza" unit="kHz" value={off} min={-6} max={6} step={0.1} onChange={setOff} />
      <Slider label="Intensità dell’impulso" unit="kHz" value={drive} min={0.2} max={4} step={0.1} onChange={setDrive} />
      <Slider label="Durata" unit="µs" value={time} min={0} max={2000} step={10} onChange={setTime} />
      <div className="examples mt-0">
        <button type="button" className="link-like" onClick={() => { setOff(0); setTime(Math.round(25 / drive) * 10) }}>Impulso di 90°</button>
        <button type="button" className="link-like" onClick={() => { setOff(0); setTime(Math.round(50 / drive) * 10) }}>Impulso di 180°</button>
      </div>
    </>}>
      <section className="card"><div className="card-body">
        <div className="short"><Scene label={`Lo spin sulla sfera di Bloch dopo l’impulso: probabilità di ribaltamento ${num(100 * p, 0)}%`} camera={[2.2, 1.5, 2.8]}>
          <BlochFrame poles="z" />{time > 0 && <Line points={trail.map((v) => toScene(v))} color={ORANGE} lineWidth={3} />}<Arrow vector={trail.at(-1)!} />
        </Scene></div>
        <LineChart title="Quanto si ribalta secondo la frequenza" height={230} xLabel="distanza dalla risonanza (kHz)" yLabel="probabilità" xRange={[-6, 6]} yRange={[0, 1.05]} marker={{ x: off, label: 'scelta' }} series={[{ name: 'ribaltamento', x, y, color: BLUE, fill: true }]} />
        <Out list={[['Frequenza di risonanza', si(larmor, 'Hz', 4)], ['Lunghezza d’onda', si(299792458 / larmor, 'm')], ['Probabilità di ribaltamento', `${num(100 * p, 0)}%`], ['Un giro completo in risonanza', si(1 / (drive * 1e3), 's')]]} />
        <p className="reading-line">La scena ruota insieme al campo oscillante: così si vede solo il moto lento dovuto all’impulso. Fuori risonanza la freccia gira attorno a un asse inclinato e non arriva mai in fondo.</p>
        <Downloads onCsv={() => saveCsv('risonanza', ['distanza_kHz', 'probabilita'], [x, y])} />
      </div></section>
    </Lab>
  )
}

export function HuckelLab() {
  const [id, setId] = useState<Molecule>('benzene')
  const [pick, setPick] = useState(0)
  const mol = MOLECULES[id], h = useMemo(() => huckel(mol), [mol]), k = Math.min(pick, h.orbitals.length - 1), o = h.orbitals[k]
  const top = 2.6, y = (v: number) => 150 - (v / top) * 130
  // livelli quasi uguali affiancati
  const place = h.orbitals.map((q, i) => { const same = h.orbitals.map((x, j) => [x, j] as const).filter(([x]) => Math.abs(x.value - q.value) < 1e-6).map(([, j]) => j); return { n: same.length, at: same.indexOf(i) } })
  const wide = Math.max(...mol.atoms.map(([a]) => Math.abs(a))), high = Math.max(...mol.atoms.map(([, b]) => Math.abs(b))), z = Math.min(150 / (wide + 0.45), 118 / (high + 0.45), 95)
  const P = mol.atoms.map(([a, b]) => [560 + a * z, 150 - b * z] as const)
  return (
    <Lab controls={<>
      <Choice label="Molecola" value={id} options={Object.entries(MOLECULES).map(([i, x]) => [i as Molecule, x.name] as const)} onChange={(v) => { setId(v); setPick(0) }} />
      <Slider label="Orbitale" value={k + 1} min={1} max={h.orbitals.length} step={1} onChange={(v) => setPick(v - 1)} />
      <p className="text-secondary m-0">I due colori sono i segni dell’onda. L’area del cerchio è la quota di elettrone su quell’atomo.</p>
    </>}>
      <section className="card"><div className="card-body">
        <div className="wide-svg"><svg viewBox="0 0 760 300" role="img" aria-label={`${mol.name}: livelli degli elettroni π e forma dell’orbitale ${k + 1}, energia α ${o.value < 0 ? '−' : '+'} ${num(Math.abs(o.value), 2)} β`}>
          <line x1="70" x2="330" y1={y(0)} y2={y(0)} stroke="#bbb" strokeDasharray="5 4" /><text x="62" y={y(0) + 5} fontSize="14" fill="#666" textAnchor="end">α</text>
          <text x="62" y={y(-2) + 5} fontSize="14" fill="#666" textAnchor="end">α + 2β</text><text x="62" y={y(2) + 5} fontSize="14" fill="#666" textAnchor="end">α − 2β</text>
          {h.orbitals.map((q, i) => { const x = 200 + (place[i].at - (place[i].n - 1) / 2) * 92, e = h.occupation[i], yy = 300 - y(q.value); return (
            <g key={i} onClick={() => setPick(i)} style={{ cursor: 'pointer' }}>
              <rect x={x - 42} y={yy - 20} width="84" height="26" fill="transparent" /><line x1={x - 38} x2={x + 38} y1={yy} y2={yy} stroke={i === k ? BLUE : '#8a96a5'} strokeWidth={i === k ? 5 : 3} />
              {Array.from({ length: Math.round(e) }, (_, s) => <text key={s} x={x + (e < 1.5 ? 0 : s ? 7 : -7)} y={yy - 2} fontSize="14" textAnchor="middle" fill="#222">{s ? '↓' : '↑'}</text>)}
            </g>) })}
          {mol.bonds.map(([i, j], n) => <line key={n} x1={P[i][0]} y1={P[i][1]} x2={P[j][0]} y2={P[j][1]} stroke="#555" strokeWidth={1.5 + 5 * h.order[n]} opacity="0.35" />)}
          {P.map(([x, yy], i) => <g key={i}><circle cx={x} cy={yy} r={z * 0.62 * Math.abs(o.vector[i])} fill={o.vector[i] > 0 ? BLUE : ORANGE} fillOpacity="0.75" /><circle cx={x} cy={yy} r="2.5" fill="#222" /></g>)}
        </svg></div>
        <Out list={[['Energia dell’orbitale', `α ${o.value < -1e-9 ? '−' : '+'} ${num(Math.abs(o.value), 3)} β`], ['Elettroni π', String(mol.electrons)], ['Guadagno per delocalizzazione', Math.abs(h.delocalization) < 1e-9 ? 'nessuno' : `${num(h.delocalization, 3)} |β|`], ['Elettroni spaiati', String(h.unpaired)]]} />
        <p className="reading-line">{id === 'benzene' ? 'Sei elettroni riempiono i tre livelli leganti, e i sei legami sono uguali.' : id === 'ciclobutadiene' ? 'Due elettroni restano su livelli a energia α: nessun guadagno. La molecola vera si deforma in un rettangolo.' : id === 'etilene' ? 'Un doppio legame isolato: è il termine di paragone, guadagno zero.' : 'I legami più spessi hanno più carattere di doppio legame.'} In basso i livelli leganti, in alto gli antileganti.</p>
      </div></section>
    </Lab>
  )
}

export function PolarLab() {
  const [diff, setDiff] = useState(3)
  const [c, setC] = useState(3)
  const b = polarBond(diff, c), x = Array.from({ length: 151 }, (_, i) => i / 10), y = (v: number) => 135 - v * 11
  return (
    <Lab controls={<>
      <Slider label="Differenza tra gli atomi" unit="eV" value={diff} min={0} max={15} step={0.5} onChange={setDiff} />
      <Slider label="Accoppiamento" unit="eV" value={c} min={0.5} max={5} step={0.1} onChange={setC} />
      <p className="text-secondary m-0">L’accoppiamento cresce quando gli atomi si avvicinano e le loro onde si sovrappongono.</p>
    </>}>
      <section className="card"><div className="card-body">
        <div className="wide-svg"><svg viewBox="0 0 760 270" role="img" aria-label={`Due elettroni nel livello legante, ${num(100 * b.share, 0)}% sull’atomo B`}>
          {([[60, diff / 2, 'atomo A', '#8a96a5'], [390, -diff / 2, 'atomo B', '#8a96a5'], [225, b.anti, 'antilegante', ORANGE], [225, b.bonding, 'legante', BLUE]] as const).map(([px, v, n, col]) => <g key={n}><line x1={px - 40} x2={px + 40} y1={y(v)} y2={y(v)} stroke={col} strokeWidth="4" /><text x={px} y={y(v) + 20} fontSize="14" textAnchor="middle" fill="#333">{n}</text></g>)}
          {[b.anti, b.bonding].flatMap((v) => [[100, diff / 2, 185, v], [350, -diff / 2, 265, v]]).map(([x1, v1, x2, v2], i) => <line key={i} x1={x1} y1={y(v1)} x2={x2} y2={y(v2)} stroke="#bbb" strokeDasharray="4 4" />)}
          <text x="216" y={y(b.bonding) - 5} fontSize="20" textAnchor="middle">↑</text><text x="234" y={y(b.bonding) - 5} fontSize="20" textAnchor="middle">↓</text>
          <circle cx="570" cy="135" r={62 * Math.sqrt(1 - b.share)} fill={BLUE} fillOpacity="0.35" /><circle cx="665" cy="135" r={62 * Math.sqrt(b.share)} fill={BLUE} fillOpacity="0.35" />
          <circle cx="570" cy="135" r="4" fill="#222" /><circle cx="665" cy="135" r="4" fill="#222" /><text x="570" y="222" fontSize="15" textAnchor="middle">A, {num(100 * (1 - b.share), 0)}%</text><text x="665" y="222" fontSize="15" textAnchor="middle">B, {num(100 * b.share, 0)}%</text>
        </svg></div>
        <LineChart title="Da legame puro a trasferimento" height={230} xLabel="differenza tra gli atomi (eV)" yLabel="carica passata a B (e)" xRange={[0, 15]} yRange={[0, 1.05]} marker={{ x: diff, label: 'scelta' }} series={[{ name: 'carica', x, y: x.map((d) => polarBond(d, c).charge), color: BLUE, width: 2.6 }]} />
        <Out list={[['Quota sull’atomo B', `${num(100 * b.share, 0)}%`], ['Carica trasferita', `${num(b.charge, 2)} e`], ['Guadagno, due elettroni', `${num(b.stabilization, 2)} eV`]]} />
        <p className="reading-line">{b.charge < 0.1 ? 'Gli elettroni sono condivisi in parti quasi uguali: legame covalente puro, come in H₂.' : b.charge < 0.7 ? 'Gli elettroni stanno più vicini a B: legame covalente polare, come in HF o in H₂O.' : 'L’elettrone è quasi tutto su B: si va verso il legame ionico, dove conta l’attrazione tra le cariche, che questo modello non include.'}</p>
      </div></section>
    </Lab>
  )
}
