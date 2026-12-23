import { useMemo, useReducer, useRef, useState } from 'react'
import { Choice, Downloads, Lab, Playback, Slider, useFrames } from '../components/Controls'
import LineChart, { BLUE, ORANGE } from '../components/LineChart'
import { launch, obstacle, type ObstacleKind } from '../engine/obstacles'
import { saveCsv, savePng } from '../export'
import { num, percent } from '../format'

const KINDS = [['barriera', 'Barriera'], ['doppia', 'Due barriere'], ['gradino', 'Gradino']] as const
const DT = 0.02

export default function TunnelLab() {
  const [kind, setKind] = useState<ObstacleKind>('barriera')
  const [E, setE] = useState(1)
  const [V0, setV0] = useState(1.5)
  const [d, setD] = useState(0.3)
  const [gap, setGap] = useState(1)
  const [showRe, setShowRe] = useState(false)
  const [run, restart] = useReducer((n: number) => n + 1, 0)
  const [running, setRunning] = useState(false)
  const [, draw] = useReducer((n: number) => n + 1, 0)
  const motion = useRef<HTMLDivElement>(null)
  const curve = useRef<HTMLDivElement>(null)

  const model = useMemo(() => {
    const o = obstacle(kind, V0, d, gap)
    const bands = o.parts.map(([from, to], i) => ({ from, to: Math.min(to, 40), label: i === o.parts.length - 1 && kind !== 'gradino' ? `V₀ = ${num(V0, 1)} eV` : '' }))
    const top = Math.max(2 * V0, 1.5 * E)
    const e = Float64Array.from({ length: 700 }, (_, i) => ((i + 0.5) / 700) * top)
    return { o, bands, top, e, t: e.map(o.transmission) }
  }, [kind, V0, d, gap, E])
  // run fa ripartire il pacchetto con gli stessi valori
  const sim = useMemo(() => launch(model.o, E), [model, E, run])
  const { packet, expected } = sim
  const done = packet.time >= sim.duration
  useFrames(running && !done, () => { packet.step(DT, Math.max(1, Math.round(sim.duration / DT / 420))); draw() })

  const change = <T,>(set: (v: T) => void) => (v: T) => { set(v); setRunning(false) }
  const density = packet.density()
  const o = packet.observe(model.o.end / 2)
  const amp = 0.18 / 0.4 // la parte reale è ridotta alla scala della densità, solo come forma
  return (
    <Lab controls={<>
      <Choice label="Ostacolo" value={kind} options={KINDS} onChange={change(setKind)} />
      <Slider label="Energia media" unit="eV" value={E} min={0.3} max={3} step={0.05} onChange={change(setE)} />
      <Slider label="Altezza V₀" unit="eV" value={V0} min={0.1} max={3} step={0.1} onChange={change(setV0)} />
      {kind !== 'gradino' && <Slider label="Spessore" unit="nm" value={d} min={0.1} max={2} step={0.1} onChange={change(setD)} />}
      {kind === 'doppia' && <Slider label="Distanza tra le barriere" unit="nm" value={gap} min={0.5} max={3} step={0.1} onChange={change(setGap)} />}
      <label className="form-check m-0"><input type="checkbox" className="form-check-input" checked={showRe} onChange={(e) => setShowRe(e.target.checked)} /><span className="form-check-label">Mostra anche la parte reale di ψ</span></label>
      <Playback running={running} done={done} onToggle={() => setRunning(!running)} onReset={() => { restart(); setRunning(true) }} />
    </>}>
      <section className="card">
        <div className="card-header"><h2>Il pacchetto incontra l’ostacolo</h2><span className="now">t = {num(packet.time, 1)} fs</span></div>
        <div className="card-body" ref={motion}>
          <LineChart title="Densità di probabilità nel tempo" xLabel="x (nm)" yLabel="|ψ|² (1/nm)" xRange={[-40, 40]} yRange={[showRe ? -0.21 : 0, 0.33]} height={320} bands={model.bands}
            series={[...(showRe ? [{ name: 'Re ψ (in scala ridotta)', x: packet.x, y: packet.re.map((v) => v * amp), color: ORANGE, width: 1.2 }] : []), { name: '|ψ|²', x: packet.x, y: density, color: BLUE, fill: true }]} />
          <dl className="readouts">
            <div><dt>Oltre l’ostacolo, adesso</dt><dd>{percent(o.right, 2)}</dd></div>
            <div><dt>Atteso alla fine, media di T</dt><dd>{percent(expected, 2)}</dd></div>
            <div><dt>T alla sola energia media</dt><dd>{percent(model.o.transmission(E), 2)}</dd></div>
            <div><dt>Probabilità totale</dt><dd>{percent(o.norm, 2)}</dd></div>
          </dl>
          {done && Math.abs(o.right - expected) > 0.01 && <p className="reading-line">Una parte dell’onda è ancora vicina all’ostacolo: per questo i primi due valori non coincidono.</p>}
          <Downloads onCsv={() => saveCsv('pacchetto', ['x_nm', 'V_eV', 'Re_psi', 'Im_psi', 'densita_1_su_nm'], [packet.x, packet.v, packet.re, packet.im, density])} onPng={() => void savePng('pacchetto', motion.current!)} />
        </div>
      </section>
      <section className="card">
        <div className="card-header"><h2>Probabilità di passare a ogni energia</h2></div>
        <div className="card-body" ref={curve}>
          <LineChart title="Trasmissione in funzione dell’energia" xLabel="E (eV)" yLabel="T" xRange={[0, model.top]} yRange={[0, 1.02]} height={260} series={[{ name: 'T', x: model.e, y: model.t, color: BLUE }]} marker={{ x: V0, label: 'V₀' }} />
          <Downloads onCsv={() => saveCsv('trasmissione', ['E_eV', 'T'], [model.e, model.t])} onPng={() => void savePng('trasmissione', curve.current!)} />
        </div>
      </section>
    </Lab>
  )
}
