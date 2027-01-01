import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Atoms, AtomStage, Fit, type Link, type View } from '../components/Atoms3D'
import { Choice, Downloads, Lab, Playback, Slider, useFrames } from '../components/Controls'
import LineChart, { BLUE, ORANGE } from '../components/LineChart'
import { ELEMENTS } from '../engine/atoms'
import * as B from '../engine/bonds'
import * as M from '../engine/molecules'
import * as W from '../engine/weak'
import { saveCsv } from '../export'
import { num } from '../format'
import { Out } from './LaserLabs'

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const sup = (n: number) => String(n).split('').map((c) => SUP[+c]).join('')
const PICK = B.ATOMS.map((a) => [String(a.z), `${a.symbol} · ${a.name}`] as const)
const VIEWS = [['orbite', 'A orbite, come nei disegni'], ['nuvole', 'A nuvole, come sono davvero']] as const
const viewNote = (view: View) => (view === 'orbite' ? 'Vista a orbite: è uno schema, utile per contare gli elettroni. Gusci dal più interno: giallo, blu, verde, rosso.' : 'Vista a nuvole: ogni punto è una posizione probabile di un elettrone, estratta dalla densità calcolata con le regole di Slater.') + ' Il nucleo è ingrandito migliaia di volte.'
const config = (z: number) => { const e = ELEMENTS[z - 1]; return (e.core ? `[${e.core}] ` : '') + e.outer.map((s) => s.name + sup(s.electrons)).join(' ') }
const edge = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))

/** Un atomo alla volta: gusci, nuvole e i numeri che decidono come si lega. */
export function AtomLab() {
  const [z, setZ] = useState(11), [view, setView] = useState<View>('orbite')
  const a = B.atom(z), clouds = B.slater(z), outer = clouds.filter((c) => c.kind === 'sp').at(-1)!, size = Math.max(a.radius / 100, view === 'nuvole' ? outer.peak * 1.45 : 0)
  return (
    <Lab controls={<>
      <Choice label="Elemento" value={String(z)} options={PICK} onChange={(v) => setZ(Number(v))} />
      <Choice label="Vista" value={view} options={VIEWS} onChange={setView} />
      <p className="text-secondary m-0">{a.family === 'gas nobile' ? 'Gas nobile: guscio esterno completo.' : a.family === 'metallo' ? `Metallo: cede ${a.charge === 1 ? 'un elettrone' : `${a.charge} elettroni`} con facilità.` : `Non metallo: ${a.need === 1 ? 'gli manca 1 elettrone' : `gli mancano ${a.need} elettroni`} per completare il guscio.`}</p>
    </>}>
      <section className="card"><div className="card-body">
        <AtomStage label={`Atomo di ${a.name}: ${a.z} elettroni nei gusci ${a.shells.join(', ')}`}>
          <Fit width={2 * size + 1.4} height={2 * size + 1.6} />
          <Atoms items={[{ a, x: 0, label: a.symbol }]} view={view} bar={[0, -size - 0.95]} />
        </AtomStage>
        <p className="text-secondary mt-2 mb-0">{viewNote(view)}</p>
        <Out list={[['Configurazione', config(z)], ['Elettroni per guscio', a.shells.join(' · ')], ['Elettroni esterni', String(a.shells.at(-1))], ['Elettronegatività', a.en === null ? 'non definita' : num(a.en, 2)], ['Per strappare un elettrone', `${num(a.ie, 2)} eV`], ['Affinità elettronica', a.ea < 0 ? 'negativa: non lo trattiene' : `${num(a.ea, 2)} eV`], ['Raggio covalente', `${a.radius} pm`], ['Carica vista dagli elettroni esterni', `+${num(outer.zeta * outer.star, 2)}`]]} />
        <p className="reading-line">Il nucleo ha carica +{a.z}, ma gli elettroni interni la schermano: quelli esterni ne sentono +{num(outer.zeta * outer.star, 2)}. {outer.zeta * outer.star > 4 ? 'È una carica alta: l’atomo tiene stretti i suoi elettroni e ne attira altri.' : outer.zeta * outer.star < 2.6 && a.family !== 'gas nobile' && a.z > 2 ? 'È una carica bassa: gli elettroni esterni si staccano con poco.' : ''}</p>
      </div></section>
    </Lab>
  )
}

const EXAMPLES: [string, number, number][] = [['H + H', 1, 1], ['H + O', 1, 8], ['Na + Cl', 11, 17], ['He + He', 2, 2], ['O + O', 8, 8], ['Mg + O', 12, 8], ['Cu + Cu', 29, 29], ['Ne + Na', 10, 11], ['C + O', 6, 8], ['Al + Cl', 13, 17]]
const CHARGE = ['', '', '²', '³']

/** Due atomi che si avvicinano: si legano o no, e perché. */
export function PairLab() {
  const [za, setZa] = useState(1), [zb, setZb] = useState(8), [view, setView] = useState<View>('orbite')
  const v = useMemo(() => B.verdict(za, zb), [za, zb]), c = useMemo(() => B.curve(v), [v]), far = c.r.at(-1)!, near = c.r[0]
  const [d, setD] = useState(far), [running, setRunning] = useState(false)
  useEffect(() => { setD(far); setRunning(false) }, [v, far])
  useFrames(running, () => setD((x) => { const next = x - (far - c.rest) / 260; if (next <= c.rest) { setRunning(false); return c.rest } return next }))
  const w = B.progress(v, c, d), metal = v.kind === 'metallico', rmin = Math.min(v.a.radius, v.b.radius) / 100, rmax = Math.max(v.a.radius, v.b.radius) / 100
  const share = v.kind === 'ionico' || !v.bonds ? 0 : metal ? 2 : Math.max(1, Math.min(3, Math.ceil(v.order || 1)))
  const link: Link = { w, shared: [Math.min(share, v.a.shells.at(-1)!), Math.min(share, v.b.shells.at(-1)!)], moved: v.moved, giver: v.giver === v.b ? 1 : 0, mid: v.taker && v.ionic && !metal ? (v.taker === v.b ? 1 : -1) * v.ionic * 0.22 * d : 0, long: d / 2 + 0.5 * rmin * (metal ? 1.6 : 1), wide: (0.45 * rmin + 0.12) * (metal ? 1.7 : 1) }
  const ion = v.kind === 'ionico' && w > 0.5, name = (x: B.AtomData) => x.symbol + (ion ? (x === v.giver ? CHARGE[v.moved] + '⁺' : CHARGE[Math.min(v.moved, x.need)] + '⁻') : '')
  const lo = c.depth * 1.25, hi = c.lines.length === 2 ? Math.max(v.cost! * 1.7, -c.depth * 0.35) : -c.depth * 0.55
  const series = c.lines.map((l, i) => { const keep = c.r.map((_, k) => k).filter((k) => l.y[k] <= hi); return { name: l.name, x: keep.map((k) => c.r[k]), y: keep.map((k) => l.y[k]), color: i ? ORANGE : BLUE, width: i ? 1.6 : 2.6 } })
  const at = Math.min(c.r.length - 1, Math.max(0, Math.round(((d - near) / (far - near)) * (c.r.length - 1)))), now = Math.min(...c.lines.map((l) => l.y[at]))
  const pick = (a: number, b: number) => { setZa(a); setZb(b) }
  return (
    <Lab controls={<>
      <Choice label="Primo atomo" value={String(za)} options={PICK} onChange={(x) => setZa(Number(x))} />
      <Choice label="Secondo atomo" value={String(zb)} options={PICK} onChange={(x) => setZb(Number(x))} />
      <Choice label="Vista" value={view} options={VIEWS} onChange={setView} />
      <Slider label="Distanza tra i nuclei" unit="Å" value={Math.round(d * 100) / 100} min={Math.ceil(near * 100) / 100} max={Math.floor(far * 100) / 100} step={0.01} onChange={(x) => { setRunning(false); setD(x) }} />
      <Playback running={running} done={d <= c.rest + 1e-9} onToggle={() => setRunning((r) => !r)} onReset={() => { setD(far); setRunning(false) }} />
      <div className="examples mt-0">{EXAMPLES.map(([n, a, b]) => <button key={n} type="button" className="link-like" onClick={() => pick(a, b)}>{n}</button>)}</div>
    </>}>
      <section className="card"><div className="card-body">
        <AtomStage label={`${v.a.name} e ${v.b.name} a ${num(d, 2)} ångström: ${v.bonds ? `legame ${v.kind}` : 'nessun legame'}`}>
          <Fit width={d + 2 * rmax + (view === 'nuvole' ? 2.6 : 1.4)} height={2 * rmax + (view === 'nuvole' ? 2.8 : 1.8)} />
          <Atoms items={[{ a: v.a, x: -d / 2, label: name(v.a) }, { a: v.b, x: d / 2, label: name(v.b) }]} view={view} link={link} bar={[0, -rmax - 1]} text={Math.min(2.4, Math.max(1, (d + 2 * rmax) / 4.5))} />
        </AtomStage>
        <p className={`verdict ${v.bonds ? 'yes' : 'no'}`}>{v.bonds ? `Si legano: legame ${v.kind}` : 'Non si legano'}</p>
        <p className="mb-2">{v.bonds ? <><strong>{v.formula}</strong>, {v.name}.</> : 'Possono solo sfiorarsi e restare vicini a bassissima temperatura.'}</p>
        <p className="mb-2"><strong>Motivo chimico.</strong> {v.chem}</p>
        <p className="mb-0"><strong>Motivo fisico.</strong> {v.phys}</p>
        {v.bonds && !v.known && <p className="text-secondary mt-2 mb-0">Per questa coppia la formula viene dalle regole generali (elettroni mancanti ed elettronegatività): può non corrispondere a un composto reale.</p>}
        <Out list={[
          ['Differenza di elettronegatività', v.delta === null ? '–' : num(v.delta, 2)], ['Carattere ionico, stima di Pauling', v.ionic === null ? '–' : `${num(v.ionic * 100, 0)}%`],
          ['Ordine di legame', v.mo ? String(v.mo.order).replace('.', ',') : v.order ? String(v.order) : '–'], ['Distanza di equilibrio', `${num(c.rest, 3)} Å, ${v.length ? 'misurata' : 'stimata'}`],
          [v.kind === 'nessuno' ? 'Profondità della buca' : 'Energia di legame', v.energy ? `${v.energy} kJ/mol (${v.bond})` : c.unit === 'meV' ? `${num(-c.depth, 1)} meV${c.measured ? '' : ', ordine di grandezza'}` : `${num(-c.depth, 1)} eV, ${c.lines.length === 2 ? 'modello' : 'indicativa'}`],
          ['Energia a questa distanza', `${num(now, c.unit === 'meV' ? 1 : 2)} ${c.unit}`],
        ]} />
        <LineChart title="Energia della coppia al variare della distanza" height={300} xLabel="distanza tra i nuclei (Å)" yLabel={`energia (${c.unit})`} xRange={[near, far]} yRange={[lo, hi]} series={series} marker={{ x: d, label: `${num(d, 2)} Å` }} />
        <p className="text-secondary mb-0">{c.lines.length === 2 ? 'Modello: attrazione tra cariche opposte più una repulsione a corto raggio. Dove le due curve si incrociano l’elettrone salta da un atomo all’altro.' : v.kind === 'nessuno' ? 'Curva di Lennard-Jones: una buca mille volte meno profonda di quella di un legame. Zero è l’energia dei due atomi lontani.' : `Curva a forma di Morse: la distanza di equilibrio è ${v.length ? 'misurata' : 'stimata dai raggi'}, la profondità è ${v.energy ? 'l’energia media di legame' : 'indicativa'}. Zero è l’energia dei due atomi lontani.`}</p>
        <Downloads onCsv={() => saveCsv(`coppia-${v.key}`, ['distanza (Å)', ...c.lines.map((l) => `${l.name} (${c.unit})`)], [c.r, ...c.lines.map((l) => l.y)])} />
      </div></section>
    </Lab>
  )
}

const CPK: Record<string, string> = { H: '#f1f3f5', C: '#5c636a', N: '#4c6ef5', O: '#fa5252', Na: '#b197fc', S: '#fcc419', Cl: '#51cf66' }
const VDW: Record<string, number> = { H: 1.1, C: 1.7, N: 1.55, O: 1.52, Na: 2.27, S: 1.8, Cl: 1.75 }
const NAMES: Record<string, string> = { H: 'idrogeno', C: 'carbonio', N: 'azoto', O: 'ossigeno', Na: 'sodio', S: 'zolfo', Cl: 'cloro' }
const UP = new THREE.Vector3(0, 1, 0), OUT = new THREE.Vector3(0, 0, 1)

function Stick({ a, b, order, opacity = 1 }: { a: M.V3; b: M.V3; order: number; opacity?: number }) {
  const A = new THREE.Vector3(...a), dir = new THREE.Vector3(...b).sub(A), len = dir.length(), mid = A.clone().addScaledVector(dir, 0.5), q = new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize())
  const side = OUT.clone().cross(dir).lengthSq() < 1e-6 ? new THREE.Vector3(1, 0, 0) : OUT.clone().cross(dir).normalize(), n = Math.ceil(order), off = n === 1 ? [0] : n === 2 ? [-0.1, 0.1] : [-0.15, 0, 0.15]
  return <>{off.map((o, k) => <mesh key={k} position={mid.clone().addScaledVector(side, o)} quaternion={q}><cylinderGeometry args={[n === 1 ? 0.075 : 0.055, n === 1 ? 0.075 : 0.055, len, 10]} /><meshStandardMaterial color="#ced4da" transparent opacity={opacity * (order === 1.5 && k ? 0.35 : 1)} /></mesh>)}</>
}
/** Sfere e bastoncini, oppure sfere a grandezza reale. */
function Balls({ atoms, bonds, full }: { atoms: { el: string; at: M.V3; scale?: number }[]; bonds: [number, number, number, number?][]; full?: boolean }) {
  return (
    <>
      {atoms.map((a, i) => <mesh key={i} position={a.at} scale={a.scale ?? 1}><sphereGeometry args={[full ? VDW[a.el] : B.atom(M.zOf(a.el)).radius / 240 + 0.14, 28, 20]} /><meshStandardMaterial color={CPK[a.el]} roughness={0.35} /></mesh>)}
      {!full && bonds.map(([i, j, o, op], k) => (op ?? 1) > 0.02 && <Stick key={k} a={atoms[i].at} b={atoms[j].at} order={o} opacity={op ?? 1} />)}
    </>
  )
}
const Legend = ({ els }: { els: string[] }) => <div className="legend mt-2">{[...new Set(els)].map((e) => <span key={e}><i style={{ background: CPK[e], outline: '1px solid #adb5bd' }} />{NAMES[e]}</span>)}</div>
function Arrow({ dir, length }: { dir: M.V3; length: number }) {
  const d = new THREE.Vector3(...dir), q = new THREE.Quaternion().setFromUnitVectors(UP, d)
  return (
    <group quaternion={q} renderOrder={10}>
      <mesh><cylinderGeometry args={[0.04, 0.04, length, 8]} /><meshBasicMaterial color="#ffd43b" depthTest={false} /></mesh>
      <mesh position={[0, length / 2 + 0.12, 0]}><coneGeometry args={[0.12, 0.28, 12]} /><meshBasicMaterial color="#ffd43b" depthTest={false} /></mesh>
    </group>
  )
}

/** Le molecole più comuni, da montare atomo per atomo. */
export function MoleculeLab() {
  const [id, setId] = useState('h2o'), [full, setFull] = useState<'no' | 'si'>('no'), m = M.molecule(id), n = m.atoms.length
  const [step, setStep] = useState(n), [running, setRunning] = useState(false)
  useEffect(() => { setStep(n); setRunning(false) }, [id, n])
  useFrames(running, () => setStep((s) => { const next = s + 0.03; if (next >= n) { setRunning(false); return n } return next }))
  const size = Math.max(...m.atoms.map((a) => Math.hypot(...a.at))) + (full === 'si' ? 2 : 0.9), dir = M.dipoleDirection(m)
  const on = (i: number) => edge(step - i), atoms = m.atoms.map((a, i) => { const k = 1 - on(i), u = Math.hypot(...a.at) < 1e-6 ? [0, 1, 0] : a.at.map((x) => x / Math.hypot(...a.at)); return { el: a.el, at: [a.at[0] + u[0] * 6 * k, a.at[1] + u[1] * 6 * k + 2 * k, a.at[2] + u[2] * 6 * k] as M.V3, scale: on(i) > 0 ? 1 : 0 } })
  const formula: Record<string, number> = {}; for (const a of m.atoms) formula[a.el] = (formula[a.el] ?? 0) + 1
  return (
    <Lab controls={<>
      <Choice label="Molecola" value={id} options={M.MOLECULES.map((x) => [x.id, `${x.formula} · ${x.name}`] as const)} onChange={setId} />
      <Choice label="Disegno" value={full} options={[['no', 'Sfere e bastoncini'], ['si', 'A grandezza reale']]} onChange={setFull} />
      <Slider label="Atomi montati" value={Math.round(step * 10) / 10} min={0} max={n} step={0.1} onChange={(x) => { setRunning(false); setStep(x) }} />
      <Playback running={running} done={false} onToggle={() => { if (step >= n) setStep(0); setRunning((r) => !r) }} onReset={() => { setStep(0); setRunning(false) }} />
    </>}>
      <section className="card"><div className="card-body">
        <AtomStage still label={`${m.name}, ${m.formula}: forma ${m.shape}`}>
          <Fit width={2 * size + 0.6} height={2 * size + 0.6} />
          <Balls atoms={atoms} bonds={m.bonds.map(([i, j, o]) => [i, j, o, Math.min(on(i), on(j)) >= 1 ? 1 : 0])} full={full === 'si'} />
          {dir && step >= n && full === 'no' && <Arrow dir={dir} length={Math.min(2.6, 0.7 + 0.5 * m.dipole)} />}
        </AtomStage>
        <Legend els={m.atoms.map((a) => a.el)} />
        <Out list={[['Forma', m.shape], ['Angoli e distanze', m.angles], ['Momento di dipolo', m.dipole ? `${num(m.dipole, 2)} D: polare` : '0: non polare'], ['Atomi', Object.entries(formula).map(([e, k]) => `${k} ${e}`).join(', ')]]} />
        <p className="reading-line">{m.why}</p>
        <p className="text-secondary mb-0">{m.where}{dir ? ' La freccia gialla punta verso il lato negativo.' : ''} I legami doppi e tripli sono disegnati con due o tre bastoncini; quello più chiaro è un legame a metà.</p>
      </div></section>
    </Lab>
  )
}

function lay(side: [string, number][]) {
  const all = side.flatMap(([id, k]) => Array.from({ length: k }, () => M.molecule(id))), atoms: { el: string; at: M.V3 }[] = [], bonds: [number, number, number][] = []
  all.forEach((m, k) => { const base = atoms.length, x = (k - (all.length - 1) / 2) * 3; m.atoms.forEach((a) => atoms.push({ el: a.el, at: [x - a.at[1], a.at[0], a.at[2]] })); m.bonds.forEach(([i, j, o]) => bonds.push([base + i, base + j, o])) })
  return { atoms, bonds, width: all.length * 3 }
}
const BOND = (k: string, o: number) => k.replace('-', '–=≡'[o - 1])

/** Legami rotti e legami formati: da dove viene il calore di una reazione. */
export function ReactionLab() {
  const [id, setId] = useState('acqua'), r = M.REACTIONS.find((x) => x.id === id)!, bal = M.balance(r)
  const [t, setT] = useState(0), [running, setRunning] = useState(false)
  useEffect(() => { setT(0); setRunning(false) }, [id])
  useFrames(running, () => setT((x) => { if (x >= 1) { setRunning(false); return 1 } return Math.min(1, x + 0.004) }))
  const scene = useMemo(() => {
    const L = lay(r.left), R = lay(r.right), used = new Set<number>(), to = L.atoms.map((a) => { const j = R.atoms.findIndex((b, k) => b.el === a.el && !used.has(k)); used.add(j); return j })
    const back = new Map(to.map((j, i) => [j, i])), mid = L.atoms.map((a, i) => { const b = R.atoms[to[i]].at; return [(a.at[0] + b[0]) / 2 + ((i % 3) - 1) * 0.5, (a.at[1] + b[1]) / 2 + (i % 2 ? 1.5 : -1.5), (i % 3) - 1] as M.V3 })
    return { L, R, to, mid, after: R.bonds.map(([i, j, o]) => [back.get(i)!, back.get(j)!, o] as [number, number, number]), width: Math.max(L.width, R.width) }
  }, [r])
  const a = edge(t / 0.45), b = edge((t - 0.55) / 0.45), mix = (p: M.V3, q: M.V3, k: number): M.V3 => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k]
  const atoms = scene.L.atoms.map((x, i) => ({ el: x.el, at: t < 0.5 ? mix(x.at, scene.mid[i], a) : mix(scene.mid[i], scene.R.atoms[scene.to[i]].at, b) }))
  const bonds: [number, number, number, number][] = [...scene.L.bonds.map(([i, j, o]) => [i, j, o, 1 - edge(t / 0.3)] as [number, number, number, number]), ...scene.after.map(([i, j, o]) => [i, j, o, edge((t - 0.7) / 0.3)] as [number, number, number, number])]
  const energy = (x: number) => (x < 0.5 ? bal.broken * edge(x * 2) : bal.broken - bal.formed * edge(x * 2 - 1)), xs = Array.from({ length: 101 }, (_, i) => i), ys = xs.map((x) => energy(x / 100))
  const list = (l: [string, number, number][]) => l.map(([k, o, c]) => `${c} × ${BOND(k, o)} (${M.bondEnergy(k, o)})`).join(' + ')
  return (
    <Lab controls={<>
      <Choice label="Reazione" value={id} options={M.REACTIONS.map((x) => [x.id, x.name] as const)} onChange={setId} />
      <Slider label="Avanzamento" unit="%" value={Math.round(t * 100)} min={0} max={100} step={1} onChange={(x) => { setRunning(false); setT(x / 100) }} />
      <Playback running={running} done={t >= 1} onToggle={() => setRunning((x) => !x)} onReset={() => { setT(0); setRunning(false) }} />
      <p className="text-secondary m-0">{r.equation}</p>
    </>}>
      <section className="card"><div className="card-body">
        <AtomStage still label={`${r.name}: ${r.equation}, avanzamento ${Math.round(t * 100)}%`}>
          <Fit width={scene.width + 1.5} height={6.2} />
          <Balls atoms={atoms} bonds={bonds} />
        </AtomStage>
        <Legend els={atoms.map((x) => x.el)} />
        <Out list={[['Per rompere i legami', `+${num(bal.broken, 0)} kJ`], ['Dai legami nuovi', `−${num(bal.formed, 0)} kJ`], ['Bilancio stimato', `${num(bal.estimate, 0)} kJ`], ['Misurato', `${num(r.measured, 1)} kJ`]]} />
        <p className="reading-line">Rotti: {list(r.broken)}. Formati: {list(r.formed)}. Valori in kJ per mole di legami.</p>
        <LineChart title="Energia rispetto ai reagenti" height={250} xLabel="avanzamento (%)" yLabel="energia (kJ)" xRange={[0, 100]} yRange={[Math.min(bal.estimate, 0) - 150, bal.broken + 150]} series={[{ name: 'conto dei legami', x: xs, y: ys, color: BLUE, width: 2.6 }]} marker={{ x: Math.round(t * 100), label: `${num(energy(t), 0)} kJ` }} />
        <p className="text-secondary mb-0">{r.note} Il passaggio per atomi del tutto liberi è un modo di fare il conto, non la strada vera: la reazione reale supera una barriera molto più bassa, l’energia di attivazione.</p>
      </div></section>
    </Lab>
  )
}

const COUNT = 64, DENSITY = 0.08
function GasAtoms({ gas, tick }: { gas: { current: W.Gas }; tick: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), box = gas.current.box, frame = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(box, box, box)), [box])
  useLayoutEffect(() => {
    const g = gas.current, m = mesh.current!
    for (let i = 0; i < g.n; i++) { o.position.set(g.x[3 * i] - box / 2, g.x[3 * i + 1] - box / 2, g.x[3 * i + 2] - box / 2); o.updateMatrix(); m.setMatrixAt(i, o.matrix) }
    m.instanceMatrix.needsUpdate = true
  }, [tick, gas, o, box])
  return (
    <>
      <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]} frustumCulled={false}><sphereGeometry args={[0.5, 18, 14]} /><meshStandardMaterial color="#74c0fc" roughness={0.4} /></instancedMesh>
      <lineSegments geometry={frame}><lineBasicMaterial color="#5c6b8a" /></lineSegments>
    </>
  )
}

/** Argon a temperatura scelta: la stessa attrazione debole tiene insieme la goccia o lascia liberi gli atomi. */
export function GasLab() {
  const [kelvin, setKelvin] = useState(150), [running, setRunning] = useState(false), [tick, setTick] = useState(0)
  const gas = useRef<W.Gas>(null as unknown as W.Gas)
  if (!gas.current) gas.current = W.gas(COUNT, DENSITY, 150 / W.ARGON.epsilonK)
  useFrames(running, () => { W.advance(gas.current, 8, 0.005, kelvin / W.ARGON.epsilonK); setTick((x) => x + 1) })
  const g = gas.current, now = W.temperature(g) * W.ARGON.epsilonK, bound = W.clustered(g), kT = 0.08617 * kelvin, well = 0.08617 * W.ARGON.epsilonK
  return (
    <Lab controls={<>
      <Slider label="Temperatura" unit="K" value={kelvin} min={20} max={300} step={1} onChange={setKelvin} />
      <Playback running={running} onToggle={() => setRunning((x) => !x)} onReset={() => { gas.current = W.gas(COUNT, DENSITY, kelvin / W.ARGON.epsilonK); setRunning(false); setTick((x) => x + 1) }} />
      <div className="examples mt-0">{([['40 K', 40], ['87 K, dove l’argon bolle', 87], ['300 K, una stanza', 300]] as const).map(([n, k]) => <button key={n} type="button" className="link-like" onClick={() => { setKelvin(k); setRunning(true) }}>{n}</button>)}</div>
      <p className="text-secondary m-0">{COUNT} atomi di argon in una scatola che si ripete ai bordi. Nessun legame chimico: solo l’attrazione di van der Waals.</p>
    </>}>
      <section className="card"><div className="card-body">
        <AtomStage still label={`${COUNT} atomi di argon a ${kelvin} kelvin: ${num(bound * 100, 0)}% raggruppati`}>
          <Fit width={g.box * 1.75} height={g.box * 1.6} />
          <GasAtoms gas={gas} tick={tick} />
        </AtomStage>
        <Out list={[['Temperatura del gas', `${num(now, 0)} K`], ['Energia termica kT', `${num(kT, 1)} meV`], ['Profondità della buca', `${num(well, 1)} meV`], ['Atomi raggruppati', `${num(bound * 100, 0)}%`]]} />
        <p className="reading-line">{!tick ? 'Premi Avvia, poi abbassa la temperatura.' : bound > 0.6 ? 'L’energia termica è sotto la profondità della buca: gli atomi che si incontrano restano insieme, in gocce o piccoli cristalli.' : bound > 0.2 ? 'Si formano grappoli che poi si rompono: siamo vicini al passaggio tra gas e liquido.' : 'L’energia termica supera la buca: gli atomi si urtano e ripartono. È un gas.'}</p>
        <p className="text-secondary mb-0">Potenziale di Lennard-Jones con i valori dell’argon: buca di 120 K per la costante di Boltzmann, a 0,38 nm. Con 64 atomi il passaggio è graduale, non netto come in un recipiente vero.</p>
      </div></section>
    </Lab>
  )
}
