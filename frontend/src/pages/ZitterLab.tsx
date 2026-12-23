import { useMemo, useReducer, useRef, useState } from 'react'
import { Choice, Downloads, Lab, Playback, Slider, useFrames } from '../components/Controls'
import LineChart, { BLUE, ORANGE } from '../components/LineChart'
import { COMPTON_FM, DiracPacket, TIME_S, type Preparation } from '../engine/dirac'
import { saveCsv, savePng } from '../export'
import { num, percent } from '../format'

const PREP = [['mista', 'Velocità iniziale c'], ['positiva', 'Solo energia positiva']] as const
const END = 20
const DT = 0.02

export default function ZitterLab() {
  const [preparation, setPreparation] = useState<Preparation>('mista')
  const [p, setP] = useState(0)
  const [sigma, setSigma] = useState(2)
  const [run, restart] = useReducer((n: number) => n + 1, 0)
  const [running, setRunning] = useState(false)
  const [, draw] = useReducer((n: number) => n + 1, 0)
  const motion = useRef<HTMLDivElement>(null)
  const mean = useRef<HTMLDivElement>(null)
  // run fa ripartire il pacchetto con gli stessi valori
  const sim = useMemo(() => ({ packet: new DiracPacket({ width: 100, n: 1024, x0: 0, sigma, p, preparation }), t: [0], x: [0] }), [preparation, p, sigma, run])
  const exact = useMemo(() => {
    const t = Float64Array.from({ length: 401 }, (_, i) => (i / 400) * END)
    return { t, x: t.map((v) => sim.packet.meanExact(v)) }
  }, [sim])
  const { packet } = sim
  const done = packet.time >= END - 1e-9
  useFrames(running && !done, () => {
    packet.step(DT, 2)
    sim.t.push(packet.time)
    sim.x.push(packet.observe().x)
    draw()
  })
  const change = <T,>(set: (v: T) => void) => (v: T) => { set(v); setRunning(false) }
  const density = packet.density()
  const top = Math.max(0.8, exact.x.reduce((a, b) => Math.max(a, b), 0) * 1.1)
  return (
    <Lab controls={<>
      <Choice label="Stato iniziale" value={preparation} options={PREP} onChange={change(setPreparation)} />
      <Slider label="Quantità di moto media" unit="mc" value={p} min={0} max={1.5} step={0.1} onChange={change(setP)} />
      <Slider label="Larghezza σ" unit="ħ/mc" value={sigma} min={0.6} max={4} step={0.2} onChange={change(setSigma)} />
      <p className="text-secondary m-0">Per l’elettrone ħ/mc = {num(COMPTON_FM, 0)} fm e ħ/mc² = {num(TIME_S * 1e21, 2)}·10⁻²¹ s.</p>
      <Playback running={running} done={done} onToggle={() => setRunning(!running)} onReset={() => { restart(); setRunning(true) }} />
    </>}>
      <section className="card">
        <div className="card-header"><h2>Posizione media</h2><span className="now">t = {num(packet.time, 1)} ħ/mc²</span></div>
        <div className="card-body" ref={mean}>
          <LineChart title="Posizione media del pacchetto nel tempo" xLabel="t (ħ/mc²)" yLabel="⟨x⟩ (ħ/mc)" xRange={[0, END]} yRange={[Math.min(0, ...exact.x), top]} height={300}
            series={[{ name: 'Simulazione', x: sim.t, y: sim.x, color: BLUE, width: 5 }, { name: 'Formula esatta', x: exact.t, y: exact.x, color: ORANGE, width: 1.5 }]} />
          <p className="reading-line">Parte del pacchetto con energia negativa: {percent(Math.max(0, packet.negative()))}.</p>
          <Downloads onCsv={() => saveCsv('zitterbewegung', ['t', 'x_medio'], [sim.t, sim.x])} onPng={() => void savePng('zitterbewegung', mean.current!)} />
        </div>
      </section>
      <section className="card">
        <div className="card-header"><h2>Densità di probabilità</h2></div>
        <div className="card-body" ref={motion}>
          <LineChart title="Densità del pacchetto di Dirac" xLabel="x (ħ/mc)" yLabel="ψ†ψ (mc/ħ)" xRange={[-25, 25]} yRange={[0, 0.44 / sigma]} height={260} series={[{ name: 'ψ†ψ', x: packet.x, y: density, color: BLUE, fill: true }]} />
          <Downloads onCsv={() => saveCsv('pacchetto-dirac', ['x', 'densita'], [packet.x, density])} onPng={() => void savePng('pacchetto-dirac', motion.current!)} />
        </div>
      </section>
    </Lab>
  )
}
