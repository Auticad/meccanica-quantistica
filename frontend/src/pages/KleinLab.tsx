import { useMemo, useReducer, useRef, useState } from 'react'
import { Downloads, Lab, Playback, Slider, useFrames } from '../components/Controls'
import LineChart, { BLUE } from '../components/LineChart'
import { energyOf, kleinExact, kleinSmooth, launchDirac, regime } from '../engine/dirac'
import { saveCsv, savePng } from '../export'
import { num, percent } from '../format'

const DT = 0.05
const REGIME = {
  passa: 'Gradino basso: l’onda prosegue, più lenta.',
  vietata: 'Zona vietata: riflessione totale.',
  klein: 'Zona di Klein: oltre il gradino l’onda usa stati di energia negativa.',
}

export default function KleinLab() {
  const [p, setP] = useState(1)
  const [V0, setV0] = useState(4)
  const [width, setWidth] = useState(0.4)
  const [run, restart] = useReducer((n: number) => n + 1, 0)
  const [running, setRunning] = useState(false)
  const [, draw] = useReducer((n: number) => n + 1, 0)
  const motion = useRef<HTMLDivElement>(null)
  const curve = useRef<HTMLDivElement>(null)
  const E = energyOf(p)
  // run fa ripartire il pacchetto con gli stessi valori
  const sim = useMemo(() => launchDirac(p, V0, width), [p, V0, width, run])
  const sweep = useMemo(() => {
    const v = Float64Array.from({ length: 351 }, (_, i) => (i / 350) * 7)
    return { v, t: v.map((x) => kleinSmooth(E, x, width)) }
  }, [E, width])
  const { packet, expected } = sim
  const done = packet.time >= sim.duration
  useFrames(running && !done, () => { packet.step(DT, Math.max(1, Math.round(sim.duration / DT / 400))); draw() })
  const change = (set: (v: number) => void) => (v: number) => { set(v); setRunning(false) }
  const density = packet.density()
  const o = packet.observe(0)
  return (
    <Lab controls={<>
      <Slider label="Quantità di moto media" unit="mc" value={p} min={0.4} max={3} step={0.1} onChange={change(setP)} />
      <Slider label="Altezza del gradino V₀" unit="mc²" value={V0} min={0} max={7} step={0.1} onChange={change(setV0)} />
      <Slider label="Larghezza della salita" unit="ħ/mc" value={width} min={0.4} max={6} step={0.2} onChange={change(setWidth)} />
      <p className="text-secondary m-0">Energia media {num(E, 3)} mc².</p>
      <Playback running={running} done={done} onToggle={() => setRunning(!running)} onReset={() => { restart(); setRunning(true) }} />
    </>}>
      <section className="card">
        <div className="card-header"><h2>Il pacchetto incontra il gradino</h2><span className="now">t = {num(packet.time, 0)} ħ/mc²</span></div>
        <div className="card-body" ref={motion}>
          <LineChart title="Densità di probabilità nel tempo" xLabel="x (ħ/mc)" yLabel="ψ†ψ (mc/ħ)" xRange={[-120, 120]} yRange={[0, 0.082]} height={320} bands={V0 > 0 ? [{ from: 0, to: 120, label: '' }] : []} marker={V0 > 0 ? { x: 0, label: `V₀ = ${num(V0, 1)} mc²` } : undefined}
            series={[{ name: 'ψ†ψ', x: packet.x, y: density, color: BLUE, fill: true }]} />
          <p className="reading-line">{REGIME[regime(E, V0)]}</p>
          <dl className="readouts">
            <div><dt>Oltre il gradino, adesso</dt><dd>{percent(o.right, 2)}</dd></div>
            <div><dt>Atteso alla fine, media di T</dt><dd>{percent(expected, 2)}</dd></div>
            <div><dt>T con gradino netto, energia media</dt><dd>{percent(kleinExact(E, V0), 2)}</dd></div>
            <div><dt>Probabilità totale</dt><dd>{percent(o.norm, 2)}</dd></div>
          </dl>
          {done && Math.abs(o.right - expected) > 0.01 && <p className="reading-line">Una parte dell’onda è ancora vicina al gradino: per questo i primi due valori non coincidono.</p>}
          <Downloads onCsv={() => saveCsv('klein', ['x', 'V', 'densita'], [packet.x, packet.v, density])} onPng={() => void savePng('klein', motion.current!)} />
        </div>
      </section>
      <section className="card">
        <div className="card-header"><h2>Probabilità di passare a ogni altezza</h2></div>
        <div className="card-body" ref={curve}>
          <LineChart title="Trasmissione in funzione dell’altezza del gradino" xLabel="V₀ (mc²)" yLabel="T" xRange={[0, 7]} yRange={[0, 1.02]} height={280} series={[{ name: 'T', x: sweep.v, y: sweep.t, color: BLUE }]} marker={{ x: V0, label: 'V₀' }}
            bands={[{ from: Math.max(0, E - 1), to: Math.min(7, E + 1), label: E + 1 < 6 ? 'zona di Klein' : '' }]} />
          <p className="reading-line">La fascia grigia è la zona vietata, tra E − mc² ed E + mc².</p>
          <Downloads onCsv={() => saveCsv('klein-trasmissione', ['V0', 'T'], [sweep.v, sweep.t])} onPng={() => void savePng('klein-trasmissione', curve.current!)} />
        </div>
      </section>
    </Lab>
  )
}
