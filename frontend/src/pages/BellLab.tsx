import { useMemo, useReducer, useRef, useState } from 'react'
import { Choice, Downloads, Lab, Playback, Slider, useFrames } from '../components/Controls'
import LineChart, { BLUE, INK, ORANGE } from '../components/LineChart'
import { BellRun, BEST, chsh, hidden, quantum, type Angles, type Source } from '../engine/entangle'
import { saveCsv, savePng } from '../export'
import { num } from '../format'

const SOURCES = [['quantistica', 'Coppie entangled (Φ⁺)'], ['nascosta', 'Istruzioni nascoste']] as const
const END = 20000
const PAIRS = [['a', 'b'], ['a', 'b2'], ['a2', 'b'], ['a2', 'b2']] as const
const NAME = { a: 'a', a2: 'a′', b: 'b', b2: 'b′' }

export default function BellLab() {
  const [source, setSource] = useState<Source>('quantistica')
  const [v, setV] = useState(1)
  const [g, setG] = useState<Angles>(BEST)
  const [run, restart] = useReducer((n: number) => n + 1, 0)
  const [running, setRunning] = useState(false)
  const [, draw] = useReducer((n: number) => n + 1, 0)
  const history = useRef<HTMLDivElement>(null)
  const curve = useRef<HTMLDivElement>(null)
  // run fa ripartire l'esperimento con gli stessi valori
  const sim = useMemo(() => ({ bell: new BellRun(g, source, v), x: [] as number[], y: [] as number[] }), [g, source, v, run])
  const E = source === 'quantistica' ? quantum(v) : hidden
  const theory = chsh(E, g)
  const { bell } = sim
  const done = bell.pairs >= END
  useFrames(running && !done, () => {
    // all'inizio poche coppie per volta, per vedere le oscillazioni
    bell.run(Math.min(END - bell.pairs, Math.max(4, Math.round(bell.pairs / 60))))
    const e = bell.estimate()
    if (e) { sim.x.push(bell.pairs); sim.y.push(e.s) }
    draw()
  })
  const change = <T,>(set: (v: T) => void) => (v: T) => { set(v); setRunning(false) }
  const angle = (k: keyof Angles) => (x: number) => { setG({ ...g, [k]: x }); setRunning(false) }
  const e = bell.estimate()
  const curves = useMemo(() => {
    const d = Float64Array.from({ length: 181 }, (_, i) => i)
    return { d, q: d.map((x) => quantum(v)(x, 0)), h: d.map((x) => hidden(x, 0)) }
  }, [v])
  const side = theory < -0.1 ? -1 : 1
  const flat = (y: number) => ({ x: [0, END], y: [y, y] })
  return (
    <Lab controls={<>
      <Choice label="Sorgente delle coppie" value={source} options={SOURCES} onChange={change(setSource)} />
      {source === 'quantistica' && <Slider label="Visibilità (1 = nessun rumore)" value={v} min={0.5} max={1} step={0.01} onChange={change(setV)} />}
      <Slider label="Alice, direzione a" unit="°" value={g.a} min={-180} max={180} step={5} onChange={angle('a')} />
      <Slider label="Alice, direzione a′" unit="°" value={g.a2} min={-180} max={180} step={5} onChange={angle('a2')} />
      <Slider label="Bob, direzione b" unit="°" value={g.b} min={-180} max={180} step={5} onChange={angle('b')} />
      <Slider label="Bob, direzione b′" unit="°" value={g.b2} min={-180} max={180} step={5} onChange={angle('b2')} />
      <button type="button" className="btn btn-sm" onClick={() => { setG(BEST); setRunning(false) }}>Angoli migliori</button>
      <Playback running={running} done={done} onToggle={() => setRunning(!running)} onReset={() => { restart(); setRunning(true) }} />
    </>}>
      <section className="card">
        <div className="card-header"><h2>Il valore di S, coppia dopo coppia</h2><span className="now">{bell.pairs.toLocaleString('it-IT')} coppie</span></div>
        <div className="card-body" ref={history}>
          <LineChart title="Stima di S al crescere delle coppie misurate" xLabel="Coppie misurate" yLabel="S" xRange={[0, END]} yRange={theory < -0.1 ? [-4.1, 0.5] : [-0.5, 4.1]} height={320}
            series={[{ name: 'Limite locale, 2', ...flat(2 * side), color: ORANGE, width: 1.5, quiet: true }, { name: 'Limite quantistico, 2√2', ...flat(2 * side * Math.SQRT2), color: INK, width: 1.5, quiet: true }, { name: 'S misurato', x: sim.x.length ? sim.x : [0], y: sim.y.length ? sim.y : [-99], color: BLUE }]}
            labels={[{ y: 2 * side, text: side < 0 ? '−2' : '2', on: true }, { y: 2 * side * Math.SQRT2, text: side < 0 ? '−2√2' : '2√2', on: true }]} />
          <dl className="readouts">
            <div><dt>S misurato</dt><dd>{e ? `${num(e.s, 3)} ± ${num(e.error, 3)}` : 'nessuna misura'}</dd></div>
            <div><dt>S previsto</dt><dd>{num(theory, 3)}</dd></div>
            <div><dt>Limite locale, in valore assoluto</dt><dd>2</dd></div>
          </dl>
          <p className="reading-line">{!e ? 'Avvia per misurare le coppie.' : Math.abs(e.s) - 5 * e.error > 2 ? 'Il limite locale è superato di oltre cinque errori statistici.' : 'Il limite locale non è superato in modo netto.'}</p>
          <Downloads onCsv={() => saveCsv('chsh', ['coppie', 'S'], [sim.x, sim.y])} onPng={() => void savePng('chsh', history.current!)} />
        </div>
      </section>
      <section className="card">
        <div className="table-responsive">
          <table className="table card-table">
            <thead><tr><th>Direzioni</th><th className="text-end">Coppie</th><th className="text-end">Correlazione misurata</th><th className="text-end">Prevista</th><th className="text-end">Segno in S</th></tr></thead>
            <tbody>{PAIRS.map(([x, y], i) => <tr key={x + y}><td>{NAME[x]}, {NAME[y]}</td><td className="text-end">{bell.count[i].toLocaleString('it-IT')}</td><td className="text-end">{bell.count[i] ? num(bell.sum[i] / bell.count[i], 3) : ''}</td><td className="text-end">{num(E(g[x], g[y]), 3)}</td><td className="text-end">{i < 3 ? '+' : '−'}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="card">
        <div className="card-header"><h2>Correlazione al variare dell’angolo</h2></div>
        <div className="card-body" ref={curve}>
          <LineChart title="Correlazione tra i due esiti in funzione dell’angolo tra le direzioni" xLabel="Angolo tra le direzioni (°)" yLabel="E" xRange={[0, 180]} yRange={[-1.05, 1.05]} height={280} series={[{ name: 'Coppie entangled', x: curves.d, y: curves.q, color: BLUE }, { name: 'Istruzioni nascoste', x: curves.d, y: curves.h, color: ORANGE }]} />
          <p className="reading-line">A 0°, 90° e 180°, senza rumore, i due modelli coincidono. La differenza sta negli angoli intermedi: per questo servono quattro combinazioni.</p>
          <Downloads onCsv={() => saveCsv('correlazione', ['angolo', 'quantistica', 'nascosta'], [curves.d, curves.q, curves.h])} onPng={() => void savePng('correlazione', curve.current!)} />
        </div>
      </section>
    </Lab>
  )
}
