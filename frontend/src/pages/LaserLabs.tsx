import { Line } from '@react-three/drei'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Choice, Downloads, Lab, Slider } from '../components/Controls'
import LineChart, { BLUE, ORANGE } from '../components/LineChart'
import Scene from '../components/Scene'
import * as L from '../engine/laser'
import { saveCsv, savePng } from '../export'
import { num } from '../format'

const RED = '#d6336c'
export const Out = ({ list }: { list: [string, string][] }) => <dl className="readouts">{list.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
/** Numero con prefisso: 1,3 cm, 199 m, 0,2 µs. */
export function si(value: number, unit: string, digits = 3): string {
  if (!Number.isFinite(value)) return '–'
  if (value === 0) return `0 ${unit}`
  const p: [number, string][] = [[1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f'], [1e-18, 'a']]
  const [k, name] = p.find(([x]) => Math.abs(value) >= x * 0.9995) ?? p.at(-1)!
  const v = value / k
  return `${num(v, Math.max(0, digits - 1 - Math.floor(Math.log10(Math.abs(v)))))} ${name}${unit}`
}

export function AmplifierLab() {
  const [photons, setPhotons] = useState(10)
  const [up, setUp] = useState(80)
  const [seed, setSeed] = useState(1)
  const [after, setAfter] = useState(false)
  const run = useMemo(() => L.amplify(photons, up / 100, seed), [photons, up, seed])
  const x = Array.from({ length: L.COLUMNS + 1 }, (_, i) => i)
  const ideal = x.map((c) => L.smallSignal(photons, up / 100, c))
  const last = run.count.at(-1)!
  const top = Math.max(photons * 1.4, last * 1.15, 5)
  const atoms = after ? run.after : run.before
  return (
    <Lab controls={<>
      <Slider label="Atomi eccitati" unit="%" value={up} min={0} max={100} step={5} onChange={setUp} />
      <Slider label="Fotoni in ingresso" value={photons} min={1} max={100} step={1} onChange={setPhotons} />
      <Choice label="Mostra gli atomi" value={after ? 'dopo' : 'prima'} options={[['prima', 'prima'], ['dopo', 'dopo']]} onChange={(v) => setAfter(v === 'dopo')} />
      <button type="button" className="btn" onClick={() => setSeed((s) => s + 1)}>Ripeti con altri atomi</button>
      <p className="text-secondary m-0">Con due soli livelli la luce non può portare gli atomi oltre il 50%. Prova quel valore.</p>
    </>}>
      <section className="card"><div className="card-body">
        <div className="legend"><span><i style={{ background: ORANGE }} />atomo eccitato</span><span><i style={{ background: '#c9d3df' }} />atomo a riposo</span></div>
        <svg className="atoms" viewBox={`0 0 ${L.COLUMNS * 12 + 60} ${L.ROWS * 12 + 8}`} role="img" aria-label={`${up}% di atomi eccitati, entrano ${photons} fotoni ed escono ${last}`}>
          <text x="2" y={L.ROWS * 6 + 9} fontSize="16" fill={BLUE}>{photons} →</text>
          {atoms.map((on, i) => <circle key={i} cx={52 + Math.floor(i / L.ROWS) * 11.6} cy={8 + (i % L.ROWS) * 12} r="4.2" fill={on ? ORANGE : '#c9d3df'} />)}
        </svg>
        <LineChart title="Fotoni lungo il mezzo" height={260} xLabel="posizione nel mezzo (colonne di atomi)" yLabel="fotoni" xRange={[0, L.COLUMNS]} yRange={[0, top]}
          series={[{ name: 'questa prova', x, y: run.count, color: BLUE, spikes: true }, { name: 'legge esponenziale', x, y: ideal, color: ORANGE }]} />
        <Out list={[['Fotoni in uscita', num(last, 0)], ['Guadagno', `${num(last / photons, 2)} volte`], ['Legge esponenziale', `${num(ideal.at(-1)! / photons, 2)} volte`]]} />
        <p className="reading-line">{up < 50 ? 'Meno di metà degli atomi è eccitata: prevale l’assorbimento.' : up === 50 ? 'Assorbimento ed emissione stimolata si compensano: il mezzo è trasparente.' : last < 0.75 * ideal.at(-1)! ? 'C’è guadagno, ma i fotoni sono tanti e consumano l’inversione: il guadagno satura.' : 'C’è inversione di popolazione: la luce cresce.'}</p>
        <Downloads onCsv={() => saveCsv('amplificazione', ['colonna', 'fotoni', 'esponenziale'], [x, run.count, ideal])} />
      </div></section>
    </Lab>
  )
}

export function RateLab() {
  const [mode, setMode] = useState<'continuo' | 'q'>('continuo')
  const [pump, setPump] = useState(2)
  const [tau, setTau] = useState(230)
  const [cavity, setCavity] = useState(20)
  const [T, C] = [tau * 1e-6, cavity * 1e-9]
  const cw = mode === 'continuo'
  const run = useMemo(() => {
    if (cw) return L.rate({ pump, tau: T, cavity: C, time: 4 * T })
    const g = L.rate({ pump: 0, tau: T, cavity: C, time: (45 * C) / (Math.max(pump, 1.05) - 1), x0: pump, q0: 1e-6 })
    return g
  }, [cw, pump, T, C])
  const pulse = L.giantPulse(Math.max(pump, 1.0001), T, C), rel = L.relaxation(pump, T, C)
  const unit = cw ? 1e6 : 1e9, t = run.t.map((x) => x * unit)
  const topQ = Math.max(...run.q)
  // in continuo il primo picco è altissimo: la scala segue il valore stazionario
  const yTop = cw ? Math.max(1, Math.min(topQ * 1.05, 12 * Math.max(pump - 1, 0.1))) : Math.max(topQ * 1.08, 1)
  const half = topQ / 2, on = run.t.filter((_, i) => run.q[i] > half), width = on.length > 1 ? on.at(-1)! - on[0] : 0
  return (
    <Lab controls={<>
      <Choice label="Funzionamento" value={mode} options={[['continuo', 'continuo'], ['q', 'Q-switch']]} onChange={setMode} />
      <Slider label={cw ? 'Pompaggio, in soglie' : 'Inversione iniziale, in soglie'} value={pump} min={cw ? 0.5 : 1.1} max={cw ? 6 : 10} step={0.1} onChange={setPump} />
      <Slider label="Vita del livello alto" unit="µs" value={tau} min={20} max={1000} step={10} onChange={setTau} />
      <Slider label="Vita del fotone in cavità" unit="ns" value={cavity} min={5} max={100} step={5} onChange={setCavity} />
      <div className="examples mt-0"><button type="button" className="link-like" onClick={() => { setTau(230); setCavity(20) }}>Nd:YAG</button></div>
    </>}>
      <section className="card"><div className="card-body">
        <LineChart title="Potenza emessa" height={280} xLabel={cw ? 'tempo (µs)' : 'tempo (ns)'} yLabel="potenza (unità di saturazione)" xRange={[0, t.at(-1)!]} yRange={[0, yTop]} series={[{ name: 'potenza', x: t, y: run.q, color: RED, fill: true, spikes: true }]} />
        <LineChart title="Inversione di popolazione" height={200} xLabel={cw ? 'tempo (µs)' : 'tempo (ns)'} yLabel="inversione (soglia = 1)" xRange={[0, t.at(-1)!]} yRange={[0, Math.max(1.6, cw ? 1.6 : pump * 1.05)]}
          series={[{ name: 'inversione', x: t, y: run.x, color: BLUE, spikes: true }, { name: 'soglia', x: [0, t.at(-1)!], y: [1, 1], color: '#999', width: 1.2 }]} />
        {cw
          ? <Out list={[['Potenza a regime', num(Math.max(0, pump - 1), 2)], ['Primo picco', num(topQ, topQ > 20 ? 0 : 1)], ['Frequenza delle oscillazioni', pump > 1 && rel.omega ? si(rel.omega / (2 * Math.PI), 'Hz') : '–'], ['Si smorzano in', pump > 1 ? si(1 / rel.damping, 's') : '–']]} />
          : <Out list={[['Potenza di picco', num(topQ, 0)], ['Durata a metà altezza', si(width, 's')], ['Energia estratta', `${num(100 * pulse.extracted, 0)}%`], ['Rispetto al continuo', `${num(topQ / Math.max(pump - 1, 0.01), 0)} volte`]]} />}
        <p className="reading-line">{cw ? pump <= 1 ? 'Sotto soglia le perdite vincono: solo emissione spontanea.' : 'Dopo qualche picco la potenza si assesta e l’inversione resta bloccata alla soglia, per quanto si pompi.' : 'L’energia accumulata esce tutta insieme. Il picco cresce molto più in fretta dell’inversione iniziale.'}</p>
        <Downloads onCsv={() => saveCsv('laser-nel-tempo', ['tempo_s', 'potenza', 'inversione'], [run.t, run.q, run.x])} />
      </div></section>
    </Lab>
  )
}

const FLAT = 3.05
function Beam3D({ r, R1, R2, length }: { r: L.Resonator; R1: number; R2: number; length: number }) {
  const S = 5.6 // lunghezza sulla scena
  const show = r.stable && Math.max(r.w1, r.w2) < 0.05
  const scale = show ? 1.05 / Math.max(r.w1, r.w2) : 1
  const surface = useMemo(() => {
    if (!show) return null
    const pts = Array.from({ length: 80 }, (_, i) => { const z = (i / 79) * length; return new THREE.Vector2(L.beam(r.waist, r.rayleigh, z - r.waistAt) * scale, (z / length - 0.5) * S) })
    return new THREE.LatheGeometry(pts, 48)
  }, [r, length, show, scale])
  const mirror = (R: number, side: number) => {
    const bend = Number.isFinite(R) ? Math.max(-0.7, Math.min(0.7, (0.45 * length) / R)) : 0
    const pts = Array.from({ length: 24 }, (_, i) => { const y = (i / 23) * 1.5; return new THREE.Vector2(y, side * (S / 2 - bend * (y / 1.5) ** 2)) })
    return new THREE.LatheGeometry([...pts, new THREE.Vector2(1.5, side * (S / 2 + 0.25)), new THREE.Vector2(0, side * (S / 2 + 0.25))], 48)
  }
  const [m1, m2] = [mirror(R1, -1), mirror(R2, 1)]
  const ray = useMemo(() => show ? null : L.bounces(length, R1, R2, 0.12, 0, 1.5, 40).map((y, i) => new THREE.Vector3(Math.max(-1.6, Math.min(1.6, y)), (i % 2 ? 0.5 : -0.5) * S, 0)), [show, length, R1, R2])
  return (
    <group rotation={[0, 0, -Math.PI / 2]}>
      <mesh geometry={m1}><meshStandardMaterial color="#8fa9c4" side={THREE.DoubleSide} transparent opacity={0.55} metalness={0.2} roughness={0.3} /></mesh>
      <mesh geometry={m2}><meshStandardMaterial color="#8fa9c4" side={THREE.DoubleSide} transparent opacity={0.55} metalness={0.2} roughness={0.3} /></mesh>
      {surface && <mesh geometry={surface}><meshStandardMaterial color="#e8384f" side={THREE.DoubleSide} transparent opacity={0.5} depthWrite={false} /></mesh>}
      {ray && ray.length > 1 && <Line points={ray} color="#e8384f" lineWidth={2} />}
      <Line points={[[0, -S / 2, 0], [0, S / 2, 0]]} color="#777" lineWidth={1} />
    </group>
  )
}

/** Piano di stabilità: g1 in orizzontale, g2 in verticale, zona stabile colorata. */
function Stability({ g1, g2 }: { g1: number; g2: number }) {
  const s = (v: number) => 150 + (v / FLAT) * 140, y = (v: number) => 300 - s(v)
  const branch = (k: number) => Array.from({ length: 60 }, (_, i) => { const a = k * (1 / FLAT + (i / 59) * (FLAT - 1 / FLAT)); return `${s(a).toFixed(1)} ${y(1 / a).toFixed(1)}` })
  const area = (k: number) => `M${s(0)} ${y(0)}L${s(0)} ${y(k * FLAT)}L${branch(k).join('L')}L${s(k * FLAT)} ${y(0)}Z`
  const c = (v: number) => Math.max(-FLAT, Math.min(FLAT, v))
  return (
    <svg className="stability" viewBox="0 0 300 300" role="img" aria-label={`Diagramma di stabilità, g1 = ${num(g1, 2)}, g2 = ${num(g2, 2)}`}>
      <path d={area(1)} fill="#dbeafb" /><path d={area(-1)} fill="#dbeafb" />
      <path d={`M${branch(1).join('L')}M${branch(-1).join('L')}`} fill="none" stroke={BLUE} strokeWidth="1.5" />
      <path d="M10 150H290M150 10V290" stroke="#888" />
      <text x="272" y="144" fontSize="14" fill="#444">g₁</text><text x="156" y="22" fontSize="14" fill="#444">g₂</text>
      {([[1, 1, 'piano'], [0, 0, 'confocale'], [-1, -1, 'concentrico']] as const).map(([a, b, n]) => <g key={n}><circle cx={s(a)} cy={y(b)} r="3" fill="#555" /><text x={s(a) + (a < 0 ? -8 : 7)} y={y(b) + (a < 0 ? 16 : a ? -4 : 15)} textAnchor={a < 0 ? 'end' : 'start'} fontSize="12" fill="#444">{n}</text></g>)}
      <circle cx={s(c(g1))} cy={y(c(g2))} r="6.5" fill={ORANGE} stroke="#fff" strokeWidth="2" />
    </svg>
  )
}

export function CavityLab() {
  const [length, setLength] = useState(50)
  const [c1, setC1] = useState(0)
  const [c2, setC2] = useState(1.25)
  const [lambda, setLambda] = useState(1064)
  const [reflect, setReflect] = useState(98)
  const box = useRef<HTMLDivElement>(null)
  // si sceglie la curvatura, 1/R: lo zero è lo specchio piano e non serve un valore "infinito"
  const [Lm, R1, R2] = [length / 100, c1 === 0 ? Infinity : 1 / c1, c2 === 0 ? Infinity : 1 / c2]
  const r = L.resonator(Lm, R1, R2, lambda * 1e-9)
  const radius = (c: number) => (c === 0 ? 'piano' : `${c > 0 ? 'concavo' : 'convesso'}, R = ${num(Math.abs(1 / c), 2)} m`)
  const set = (l: number, a: number, b: number) => { setLength(l); setC1(a); setC2(b) }
  return (
    <Lab controls={<>
      <Slider label="Distanza tra gli specchi" unit="cm" value={length} min={5} max={200} step={5} onChange={setLength} />
      <Slider label="Curvatura specchio 1" unit="1/m" value={c1} min={-2} max={4} step={0.05} onChange={setC1} />
      <Slider label="Curvatura specchio 2" unit="1/m" value={c2} min={-2} max={4} step={0.05} onChange={setC2} />
      <Slider label="Lunghezza d’onda" unit="nm" value={lambda} min={400} max={10600} step={1} onChange={setLambda} />
      <Slider label="Riflettività specchio di uscita" unit="%" value={reflect} min={50} max={99.9} step={0.1} onChange={setReflect} />
      <div className="examples mt-0">
        <button type="button" className="link-like" onClick={() => set(50, 0, 1.25)}>Piano e concavo</button><button type="button" className="link-like" onClick={() => set(50, 2, 2)}>Confocale</button>
        <button type="button" className="link-like" onClick={() => set(50, 3.8, 3.8)}>Quasi concentrico</button><button type="button" className="link-like" onClick={() => set(50, -0.5, 1.5)}>Instabile</button>
      </div>
    </>}>
      <section className="card">
        <div className="card-header"><h2>{r.stable ? 'Risonatore stabile' : 'Risonatore instabile o al limite'}</h2></div>
        <div ref={box}><Scene label={r.stable ? 'Fascio rosso tra due specchi, più stretto nella vita' : 'Un raggio che a ogni rimbalzo si allontana dall’asse'} camera={[2.4, 3, 10]}><Beam3D r={r} R1={R1} R2={R2} length={Lm} /></Scene></div>
        <div className="card-body pt-2">
          <p className="reading-line">{r.stable ? 'Il fascio ha la stessa curvatura degli specchi: dopo ogni giro torna uguale a sé stesso. Il diametro è ingrandito rispetto alla lunghezza.' : 'La linea è un raggio partito vicino all’asse: a ogni rimbalzo se ne allontana ed esce. Nel caso limite resta parallelo, ma basta uno specchio storto.'}</p>
          <div className="cavity-out"><Stability g1={r.g1} g2={r.g2} />
            <Out list={[['Specchio 1', radius(c1)], ['Specchio 2', radius(c2)], ['g₁ · g₂', num(r.g1 * r.g2, 3)], ['Raggio nella vita', si(r.waist, 'm')], ['Raggio sugli specchi', r.stable ? `${si(r.w1, 'm')} e ${si(r.w2, 'm')}` : '–'], ['Distanza tra i modi', si(L.modeSpacing(Lm), 'Hz')], ['Vita del fotone', si(L.photonLife(Lm, 1, reflect / 100), 's')], ['Finezza', num(L.finesse(1, reflect / 100), 0)]]} /></div>
          <Downloads onPng={() => box.current && savePng('risonatore', box.current)} />
        </div>
      </section>
    </Lab>
  )
}

export function GaussianLab() {
  const [w, setW] = useState(0.5)
  const [lambda, setLambda] = useState(633)
  const [m2, setM2] = useState(1)
  const [d, setD] = useState(40)
  const [f, setF] = useState(20)
  const [w0, lam, D, F] = [w * 1e-3, lambda * 1e-9, d / 100, f / 100]
  const zr = L.rayleighRange(w0, lam, m2), o = L.lens(w0, lam, m2, D, F)
  const end = D + Math.max(0.5, Math.min(3, 2.6 * Math.max(o.at, 0) || 1))
  const z = Array.from({ length: 700 }, (_, i) => (i / 699) * end)
  const y = z.map((p) => 1e3 * (p < D ? L.beam(w0, zr, p) : L.beam(o.w0, o.rayleigh, p - D - o.at)))
  const top = Math.max(...y) * 1.15
  const peak = 1 / (Math.PI * o.w0 * o.w0) * 2e-3 / 1e4 // W/cm² per 1 mW
  return (
    <Lab controls={<>
      <Slider label="Raggio nella vita" unit="mm" value={w} min={0.05} max={3} step={0.05} onChange={setW} />
      <Slider label="Lunghezza d’onda" unit="nm" value={lambda} min={200} max={10600} step={1} onChange={setLambda} />
      <Slider label="Qualità del fascio M²" value={m2} min={1} max={20} step={0.1} onChange={setM2} />
      <Slider label="Lente a distanza" unit="cm" value={d} min={1} max={200} step={1} onChange={setD} />
      <Slider label="Focale della lente" unit="cm" value={f} min={1} max={100} step={1} onChange={setF} />
      <div className="examples mt-0"><button type="button" className="link-like" onClick={() => { setLambda(633); setW(0.5); setM2(1) }}>Elio-neon</button><button type="button" className="link-like" onClick={() => { setLambda(10600); setW(3); setM2(1.5) }}>CO₂ industriale</button><button type="button" className="link-like" onClick={() => { setLambda(1070); setW(3); setM2(1.1) }}>Fibra</button></div>
    </>}>
      <section className="card"><div className="card-body">
        <LineChart title="Profilo del fascio" height={330} xLabel="distanza dalla vita iniziale (m)" yLabel="raggio (mm)" xRange={[0, end]} yRange={[-top, top]} marker={{ x: D, label: 'lente' }}
          series={[{ name: 'bordo del fascio', x: z, y, color: RED }, { name: 'bordo opposto', x: z, y: y.map((v) => -v), color: RED }, { name: 'asse', x: [0, end], y: [0, 0], color: '#bbb', width: 1, quiet: true }]} />
        <Out list={[['Distanza di Rayleigh', si(zr, 'm')], ['Divergenza, mezzo angolo', si((m2 * lam) / (Math.PI * w0), 'rad')], ['Raggio nel fuoco', si(o.w0, 'm')], ['Fuoco dopo la lente', si(o.at, 'm')], ['Profondità di fuoco', si(2 * o.rayleigh, 'm')], ['Intensità nel fuoco, per 1 mW', `${num(peak, peak > 100 ? 0 : 2)} W/cm²`]]} />
        <p className="reading-line">Per un punto più piccolo serve un fascio più largo sulla lente, una focale più corta o una lunghezza d’onda minore. Il fuoco cade nel punto previsto dall’ottica dei raggi solo se la distanza di Rayleigh è molto maggiore della focale.</p>
        <Downloads onCsv={() => saveCsv('fascio-gaussiano', ['z_m', 'raggio_mm'], [z, y])} />
      </div></section>
    </Lab>
  )
}

const LIGHTS = { led: ['LED rosso', 1.51e13], gas: ['Lampada a gas', 1.5e9], multi: ['Laser a 3 modi', 0], single: ['Laser a 1 modo', 1e6] } as const
export function CoherenceLab() {
  const [light, setLight] = useState<keyof typeof LIGHTS>('gas')
  const [part, setPart] = useState(20)
  const width = LIGHTS[light][1], spacing = L.modeSpacing(0.3)
  const range = light === 'multi' ? 1.3 : 2.4 * L.coherenceLength(width)
  const see = (p: number) => (light === 'multi' ? L.modesVisibility(p, 3, spacing) : L.visibility(p, width))
  const path = (part / 100) * range, V = see(path)
  const unit: [number, string] = range > 5 ? [1, 'm'] : range > 0.01 ? [100, 'cm'] : [1e6, 'µm']
  const x = Array.from({ length: 500 }, (_, i) => (i / 499) * range)
  return (
    <Lab controls={<>
      <Choice label="Sorgente" value={light} options={(Object.keys(LIGHTS) as (keyof typeof LIGHTS)[]).map((k) => [k, LIGHTS[k][0]] as const)} onChange={setLight} />
      <Slider label="Differenza di cammino, % della scala" unit="%" value={part} min={0} max={100} step={1} onChange={setPart} />
      <p className="text-secondary m-0">Un fascio si divide in due bracci e si ricombina. Le frange restano nitide finché la differenza tra i bracci sta dentro la lunghezza di coerenza.</p>
    </>}>
      <section className="card"><div className="card-body">
        <div className="fringes" role="img" aria-label={`Frange con visibilità ${num(100 * V, 0)} per cento`}>{Array.from({ length: 120 }, (_, i) => <i key={i} style={{ background: `rgb(214 34 60 / ${((1 + V * Math.cos((2 * Math.PI * i) / 12)) / 2).toFixed(3)})` }} />)}</div>
        <LineChart title="Visibilità delle frange" height={270} xLabel={`differenza di cammino (${unit[1]})`} yLabel="visibilità" xRange={[0, range * unit[0]]} yRange={[0, 1.05]} marker={{ x: path * unit[0], label: 'qui' }} series={[{ name: 'visibilità', x: x.map((v) => v * unit[0]), y: x.map(see), color: BLUE, fill: true }]} />
        <Out list={[['Differenza di cammino', si(path, 'm')], ['Visibilità', `${num(100 * V, 0)}%`], ['Lunghezza di coerenza', light === 'multi' ? 'le frange tornano ogni 60 cm' : si(L.coherenceLength(width), 'm')]]} />
      </div></section>
    </Lab>
  )
}

export function PulseLab() {
  const [modes, setModes] = useState(30)
  const [locked, setLocked] = useState(true)
  const [length, setLength] = useState(150)
  const run = useMemo(() => L.modeSum(modes, locked, Math.max(3000, modes * 60), 2), [modes, locked])
  const T = 1 / L.modeSpacing(length / 100), peak = Math.max(...run.I), t = run.t.map((s) => (s + 0.5) * T * 1e9)
  const real = Number((1e14 / L.modeSpacing(length / 100)).toPrecision(2))
  return (
    <Lab controls={<>
      <Slider label="Modi che oscillano" value={modes} min={2} max={200} step={1} onChange={setModes} />
      <Choice label="Fasi" value={locked ? 'si' : 'no'} options={[['si', 'agganciate'], ['no', 'a caso']]} onChange={(v) => setLocked(v === 'si')} />
      <Slider label="Lunghezza della cavità" unit="cm" value={length} min={10} max={300} step={10} onChange={setLength} />
    </>}>
      <section className="card"><div className="card-body">
        <LineChart title="Intensità nel tempo" height={310} xLabel="tempo (ns)" yLabel="intensità (media = 1)" xRange={[0, 2 * T * 1e9]} yRange={[0, Math.max(peak * 1.05, 4)]} series={[{ name: 'intensità', x: t, y: run.I, color: RED, fill: true, spikes: true }]} />
        <Out list={[['Picco rispetto alla media', `${num(peak, 1)} volte`], ['Durata di un impulso', locked ? si(L.lockedWidth(modes) * T, 's') : 'nessun impulso'], ['Impulsi al secondo', locked ? si(1 / T, 'Hz') : '–'], ['Banda occupata', si(modes / T, 'Hz')]]} />
        <p className="reading-line">{locked ? 'Le onde sono d’accordo in un solo istante per giro: lì l’intensità è pari al numero di modi, altrove si cancellano.' : 'Stessa energia media, ma nessun ordine: il risultato è rumore.'} In un laser titanio-zaffiro la banda è di circa 100 THz: con questa cavità sono circa {num(real, 0)} modi e l’impulso scende sotto i 10 femtosecondi.</p>
        <Downloads onCsv={() => saveCsv('somma-di-modi', ['tempo_ns', 'intensita'], [t, run.I])} />
      </div></section>
    </Lab>
  )
}

/** Seconda armonica: potenza lungo il cristallo con e senza accordo di fase. */
export function HarmonicBox() {
  const [lambda, setLambda] = useState(1064)
  const [dn, setDn] = useState(0.02)
  const Lc = (lambda * 1e-9) / (4 * dn), end = 6 * Lc, x = Array.from({ length: 400 }, (_, i) => (i / 399) * end)
  const off = x.map((v) => Math.sin((Math.PI * v) / (2 * Lc)) ** 2), on = x.map((v) => ((Math.PI * v) / (2 * Lc)) ** 2)
  return (
    <Lab controls={<><Slider label="Lunghezza d’onda in ingresso" unit="nm" value={lambda} min={700} max={2000} step={1} onChange={setLambda} /><Slider label="Differenza tra gli indici" value={dn} min={0.005} max={0.1} step={0.005} onChange={setDn} /></>}>
      <section className="card"><div className="card-body">
        <LineChart title="Seconda armonica lungo il cristallo" height={260} xLabel="spessore (µm)" yLabel="potenza (unità relative)" xRange={[0, end * 1e6]} yRange={[0, 8]} series={[{ name: 'senza accordo di fase', x: x.map((v) => v * 1e6), y: off, color: ORANGE }, { name: 'con accordo di fase', x: x.map((v) => v * 1e6), y: on, color: '#2b8a3e' }]} />
        <Out list={[['Lunghezza d’onda in uscita', `${num(lambda / 2, 0)} nm`], ['Lunghezza di coerenza del cristallo', si(Lc, 'm')], ['Vantaggio dell’accordo su 1 cm', `circa ${num(Number((((Math.PI * 0.01) / (2 * Lc)) ** 2).toPrecision(2)), 0)} volte`]]} />
        <p className="reading-line">Senza accordo la luce nuova nasce e si cancella ogni due lunghezze di coerenza. Con l’accordo cresce con il quadrato dello spessore. Le curve valgono finché si converte una piccola parte della potenza.</p>
      </div></section>
    </Lab>
  )
}

/** Quanto entra nell'occhio e quanto deve attenuare un occhiale. Solo luce visibile continua: è un ordine di grandezza, non una valutazione. */
export function ExposureBox() {
  const [log, setLog] = useState(0.7)
  const [size, setSize] = useState(2)
  const P = 10 ** log // mW
  const inside = P * (1 - Math.exp(-2 * (3.5 / (size / 2)) ** 2)) // pupilla da 7 mm
  const cls = P <= 1 ? '2' : P <= 5.05 ? '3R' : P <= 500 ? '3B' : '4'
  const od = Math.max(0, Math.log10(inside))
  return (
    <Lab controls={<><Slider label="Potenza, potenza di dieci in mW" value={log} min={-1} max={4} step={0.1} onChange={setLog} /><Slider label="Diametro del fascio" unit="mm" value={size} min={1} max={50} step={1} onChange={setSize} /></>}>
      <section className="card"><div className="card-body">
        <Out list={[['Potenza', si(P * 1e-3, 'W')], ['Classe, luce visibile continua', cls], ['Entra in una pupilla di 7 mm', si(inside * 1e-3, 'W')], ['Rispetto al limite di 1 mW', inside <= 1 ? 'entro il limite' : `${num(inside, inside < 10 ? 1 : 0)} volte`], ['Densità ottica minima', od === 0 ? 'non serve' : num(Math.ceil(od * 10) / 10, 1)]]} />
        <p className="reading-line">Il limite di 1 mW vale per luce visibile e per un quarto di secondo, il tempo di chiudere le palpebre. Non vale per infrarosso, ultravioletto e impulsi. <strong>Serve a capire gli ordini di grandezza: la scelta degli occhiali spetta a chi si occupa della sicurezza laser.</strong></p>
      </div></section>
    </Lab>
  )
}
