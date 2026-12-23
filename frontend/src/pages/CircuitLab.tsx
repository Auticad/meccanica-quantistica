import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { useMemo, useRef, useState } from 'react'
import { Arrow, BlochFrame } from '../components/BlochSphere'
import { Choice, Downloads, Lab, Slider } from '../components/Controls'
import Label3D from '../components/Label3D'
import { BLUE } from '../components/LineChart'
import Scene from '../components/Scene'
import { PRESETS, runCircuit, type Op, type PairGate, type SingleGate } from '../engine/circuit'
import { saveCsv, savePng } from '../export'
import { num, percent } from '../format'

const SINGLE: SingleGate[] = ['H', 'X', 'Y', 'Z', 'S', 'T']
const PAIR = [['CX', 'CX (CNOT)'], ['CZ', 'CZ'], ['CP', 'Fase controllata 90°'], ['SWAP', 'Scambio']] as const
const MAX_OPS = 24
const [CELL, ROW, LEFT] = [46, 48, 74]

function Diagram({ n, start, ops, step }: { n: number; start: number; ops: Op[]; step: number }) {
  const width = Math.max(420, LEFT + ops.length * CELL + 30)
  const y = (q: number) => 26 + q * ROW
  return (
    <div className="circuit">
      <svg width={width} height={n * ROW + 8} role="img" aria-label={`Circuito con ${n} qubit e ${ops.length} porte, eseguite ${step}`}>
        {Array.from({ length: n }, (_, q) => (
          <g key={q}>
            <text x="4" y={y(q) + 4} fontSize="13" fill="#666">q{q}</text>
            <text x="30" y={y(q) + 4} fontSize="13" fill="#191919">|{(start >> (n - 1 - q)) & 1}⟩</text>
            <line x1={LEFT - 14} x2={width - 8} y1={y(q)} y2={y(q)} stroke="#b5b5b5" />
          </g>
        ))}
        {ops.map((o, i) => {
          const x = LEFT + i * CELL + CELL / 2
          const color = i < step ? BLUE : '#9a9a9a'
          const box = (q: number, t: string) => <g><rect x={x - 16} y={y(q) - 16} width="32" height="32" rx="4" fill={i < step ? '#e3effc' : '#fff'} stroke={color} strokeWidth={i === step - 1 ? 2.5 : 1.2} /><text x={x} y={y(q) + 5} fontSize="14" fontWeight="600" textAnchor="middle" fill="#191919">{t}</text></g>
          const cross = (q: number) => <path d={`M${x - 6} ${y(q) - 6}l12 12m0-12l-12 12`} stroke={color} strokeWidth="2.2" />
          return (
            <g key={i}>
              {o.c !== undefined && <line x1={x} x2={x} y1={y(o.q)} y2={y(o.c)} stroke={color} strokeWidth="1.8" />}
              {o.gate === 'SWAP' ? <>{cross(o.q)}{cross(o.c!)}</> : (
                <>
                  {o.c !== undefined && <circle cx={x} cy={y(o.c)} r="5" fill={color} />}
                  {o.gate === 'CX' ? <g><circle cx={x} cy={y(o.q)} r="12" fill="#fff" stroke={color} strokeWidth="1.8" /><path d={`M${x - 12} ${y(o.q)}h24M${x} ${y(o.q) - 12}v24`} stroke={color} strokeWidth="1.8" /></g>
                    : box(o.q, o.gate === 'CZ' ? 'Z' : o.gate === 'CP' ? `${360 / 2 ** o.k!}°` : o.gate)}
                </>
              )}
            </g>
          )
        })}
        {step > 0 && step < ops.length && <line x1={LEFT + step * CELL} x2={LEFT + step * CELL} y1="2" y2={n * ROW + 4} stroke="#f47230" strokeDasharray="4 3" />}
      </svg>
    </div>
  )
}

export default function CircuitLab() {
  const [preset, setPreset] = useState<string>('bell')
  const [n, setN] = useState(PRESETS[0].n)
  const [start, setStart] = useState(0)
  const [ops, setOps] = useState<Op[]>(PRESETS[0].ops)
  const [step, setStep] = useState(PRESETS[0].ops.length)
  const [target, setTarget] = useState('0')
  const [control, setControl] = useState('1')
  const [pair, setPair] = useState<PairGate>('CX')
  const box = useRef<HTMLDivElement>(null)

  const load = (id: string) => {
    setPreset(id)
    const p = PRESETS.find((x) => x.id === id)
    if (p) { setN(p.n); setStart(p.start ?? 0); setOps(p.ops); setStep(0) }
    else { setOps([]); setStep(0) }
    setTarget('0'); setControl('1')
  }
  const resize = (v: number) => {
    setPreset('mio'); setN(v); setStart(0); setTarget('0'); setControl('1')
    const kept = ops.filter((o) => o.q < v && (o.c ?? 0) < v)
    setOps(kept); setStep(kept.length)
  }
  const add = (o: Op) => { const l = [...ops, o]; setPreset('mio'); setOps(l); setStep(l.length) }
  const undo = () => { const l = ops.slice(0, -1); setPreset('mio'); setOps(l); setStep(l.length) }
  const reg = useMemo(() => runCircuit(n, ops.slice(0, step), start), [n, ops, step, start])
  const p = reg.probabilities()
  const bits = (i: number) => i.toString(2).padStart(n, '0')
  const qubits = Array.from({ length: n }, (_, q) => [String(q), `q${q}`] as const)
  const full = ops.length >= MAX_OPS
  const arrows = qubits.map((_, q) => reg.bloch(q))
  const about = PRESETS.find((x) => x.id === preset)?.about
  return (
    <Lab controls={<>
      <Choice label="Circuito" value={preset} options={[...PRESETS.map((x) => [x.id, x.name] as const), ['mio', 'Il tuo circuito']]} onChange={load} />
      <Slider label="Numero di qubit" value={n} min={2} max={4} step={1} onChange={resize} />
      <Choice label="Stato iniziale" value={String(start)} options={Array.from({ length: 2 ** n }, (_, i) => [String(i), `|${bits(i)}⟩`] as const)} onChange={(v) => setStart(Number(v))} />
      <div>
        <Choice label="Aggiungi una porta su" value={target} options={qubits} onChange={(v) => { setTarget(v); if (v === control) setControl(target) }} />
        <div className="keys">{SINGLE.map((s) => <button key={s} type="button" className="btn btn-sm" disabled={full} onClick={() => add({ gate: s, q: Number(target) })}>{s}</button>)}</div>
      </div>
      <div className="d-grid gap-2">
        <Choice label="Oppure una porta a due qubit" value={pair} options={PAIR} onChange={setPair} />
        <Choice label={pair === 'SWAP' ? 'Con il qubit' : 'Qubit di controllo'} value={control} options={qubits.filter(([v]) => v !== target)} onChange={setControl} />
        <button type="button" className="btn" disabled={full} onClick={() => add({ gate: pair, q: Number(target), c: Number(control), ...(pair === 'CP' ? { k: 2 } : {}) })}>Aggiungi</button>
      </div>
      <div className="d-flex gap-2">
        <button type="button" className="btn btn-sm" disabled={!ops.length} onClick={undo}>Togli l’ultima</button>
        <button type="button" className="btn btn-sm" disabled={!ops.length} onClick={() => load('mio')}>Svuota</button>
      </div>
      {full && <p className="text-secondary m-0">Hai raggiunto il massimo di {MAX_OPS} porte.</p>}
    </>}>
      <section className="card">
        <div className="card-header"><h2>Circuito</h2><span className="now">Porta {step} di {ops.length}</span></div>
        <div className="card-body">
          <Diagram n={n} start={start} ops={ops} step={step} />
          <div className="stepper no-print">
            <button type="button" className="btn btn-icon" aria-label="Porta precedente" disabled={step === 0} onClick={() => setStep(step - 1)}><IconChevronLeft size={20} /></button>
            <input type="range" className="form-range" aria-label="Porte eseguite" min={0} max={ops.length} value={step} onChange={(e) => setStep(Number(e.target.value))} />
            <button type="button" className="btn btn-icon btn-primary" aria-label="Porta successiva" disabled={step >= ops.length} onClick={() => setStep(step + 1)}><IconChevronRight size={20} /></button>
          </div>
          {about && <p className="reading-line">{about}</p>}
        </div>
        <div ref={box} className="short">
          <Scene key={n} label={`Sfere di Bloch dei ${n} qubit`} camera={[1.2, 1.4, 3.4 + n * 1.15]}>
            {arrows.map((a, q) => (
              <group key={q} position={[(q - (n - 1) / 2) * 2.7, 0, 0]}>
                <BlochFrame poles="z" /><Arrow vector={a} /><Label3D text={`q${q}`} at={[0, -1.6, 0]} size={0.34} />
              </group>
            ))}
          </Scene>
        </div>
        <div className="card-body pt-2">
          <p className="reading-line m-0">Lunghezza delle frecce: {arrows.map((a, q) => `q${q} ${num(Math.hypot(...a), 2)}`).join(', ')}. Sotto 1 il qubit è entangled con gli altri.</p>
          <Downloads onPng={() => void savePng('circuito', box.current!)} />
        </div>
      </section>
      <section className="card">
        <div className="table-responsive">
          <table className="table card-table table-sm">
            <thead><tr><th>Esito</th><th className="w-50">Probabilità</th><th className="text-end">Ampiezza</th><th className="text-end">Fase</th></tr></thead>
            <tbody>{Array.from(p, (x, i) => (
              <tr key={i}>
                <td>{bits(i)}</td>
                <td><div className="bar-row"><div className="bar"><span style={{ width: `${x * 100}%` }} /></div><span>{percent(x)}</span></div></td>
                <td className="text-end">{num(Math.sqrt(x), 3)}</td>
                <td className="text-end">{x < 1e-12 ? '' : num((Math.round((Math.atan2(reg.im[i], reg.re[i]) * 1800) / Math.PI) / 10 + 360) % 360, 0) + '°'}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <div className="card-body pt-0"><Downloads onCsv={() => saveCsv('circuito', ['esito', 'probabilita', 're', 'im'], [Array.from(p, (_, i) => i), p, reg.re, reg.im])} /></div>
      </section>
      {preset === 'qft' && <p className="text-secondary m-0">Per la QFT fino a 5 qubit, con l’animazione di ogni porta, c’è il <a href="https://auticad.github.io/QFT/" target="_blank" rel="noreferrer">simulatore dedicato</a>.</p>}
    </Lab>
  )
}
