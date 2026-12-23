import { useMemo, useReducer, useRef, useState } from 'react'
import { Choice, Downloads, Lab, Playback, Slider, useFrames } from '../components/Controls'
import LineChart, { BLUE } from '../components/LineChart'
import TheoryCard from '../components/TheoryCard'
import { freeWidth, Packet } from '../engine/packet'
import { Cord } from '../engine/wave'
import { saveCsv, savePng } from '../export'
import { num } from '../format'
import { WAVES } from '../theory'

const SHAPES = [['impulso', 'Impulso'], ['pizzico', 'Corda pizzicata'], ['modo', 'Modo normale']] as const
type Shape = (typeof SHAPES)[number][0]
const SIGMA = 1
const WIDTH = 60

/** La corda classica e un pacchetto quantistico fermo, a confronto: il primo si divide, il secondo si allarga. */
export default function WavesPage() {
  const [shape, setShape] = useState<Shape>('impulso')
  const [at, setAt] = useState(0.35)
  const [mode, setMode] = useState(3)
  const [run, restart] = useReducer((n: number) => n + 1, 0)
  const [running, setRunning] = useState(false)
  const [, draw] = useReducer((n: number) => n + 1, 0)
  const cordBox = useRef<HTMLDivElement>(null)
  const packetBox = useRef<HTMLDivElement>(null)

  const sim = useMemo(() => {
    const f = (s: number) =>
      shape === 'impulso' ? Math.exp(-(((s - at) / 0.04) ** 2)) : shape === 'pizzico' ? (s < at ? s / at : (1 - s) / (1 - at)) : Math.sin(mode * Math.PI * s)
    return { cord: new Cord(f), packet: new Packet({ width: WIDTH, n: 1024, x0: 0, sigma: SIGMA, energy: 0 }) }
    // run fa ripartire la simulazione con gli stessi valori
  }, [shape, at, mode, run])
  const { cord, packet } = sim
  const s = useMemo(() => Float64Array.from(cord.u, (_, i) => i / (cord.u.length - 1)), [cord])
  const done = packet.time > 60

  useFrames(running && !done, () => {
    cord.step(2)
    packet.step(0.02, 5)
    draw()
  })
  const reset = () => { restart(); setRunning(true) }
  const change = <T,>(set: (v: T) => void) => (v: T) => { set(v); setRunning(false) }
  const density = packet.density()

  return (
    <>
      <h1 className="page-title mb-3">Equazione delle onde</h1>
      <Lab controls={<>
        <Choice label="Forma iniziale della corda" value={shape} options={SHAPES} onChange={change(setShape)} />
        {shape === 'modo'
          ? <Slider label="Modo n" value={mode} min={1} max={8} step={1} onChange={change(setMode)} />
          : <Slider label="Punto di partenza" unit="L" value={at} min={0.1} max={0.9} step={0.05} onChange={change(setAt)} />}
        <Playback running={running} done={done} onToggle={() => setRunning(!running)} onReset={reset} />
      </>}>
        <section className="card">
          <div className="card-header"><h2>Corda classica</h2><span className="now">t = {num(cord.time, 2)} L/c</span></div>
          <div className="card-body" ref={cordBox}>
            <LineChart title="Spostamento della corda" xLabel="Posizione (L)" yLabel="Spostamento" xRange={[0, 1]} yRange={[-1.1, 1.1]} height={250} series={[{ name: 'Spostamento', x: s, y: cord.u, color: BLUE }]} />
            <Downloads onCsv={() => saveCsv('corda', ['x_su_L', 'spostamento'], [s, cord.u])} onPng={() => void savePng('corda', cordBox.current!)} />
          </div>
        </section>
        <section className="card">
          <div className="card-header"><h2>Elettrone libero, fermo in media</h2><span className="now">t = {num(packet.time, 1)} fs</span></div>
          <div className="card-body" ref={packetBox}>
            <LineChart title="Densità di probabilità del pacchetto" xLabel="x (nm)" yLabel="|ψ|² (1/nm)" xRange={[-15, 15]} yRange={[0, 0.42]} height={250} series={[{ name: '|ψ|²', x: packet.x, y: density, color: BLUE, fill: true }]} />
            <p className="reading-line">Larghezza calcolata {num(packet.observe().sx)} nm, dalla formula esatta {num(freeWidth(SIGMA, packet.time))} nm.</p>
            <Downloads onCsv={() => saveCsv('pacchetto-libero', ['x_nm', 'densita_1_su_nm'], [packet.x, density])} onPng={() => void savePng('pacchetto-libero', packetBox.current!)} />
          </div>
        </section>
      </Lab>
      <TheoryCard theory={WAVES} />
    </>
  )
}
