import { useThree } from '@react-three/fiber'
import { useEffect, useMemo, useReducer, useRef, useState } from 'react'
import * as THREE from 'three'
import { Choice, Downloads, Lab, Playback, Slider, useFrames } from '../components/Controls'
import LineChart, { BLUE } from '../components/LineChart'
import Scene from '../components/Scene'
import { deBroglie } from '../engine/potentials'
import { DoubleSlit } from '../engine/slits'
import { saveCsv, savePng } from '../export'
import { num } from '../format'

const OPEN = [['entrambe', 'Entrambe aperte'], ['una', 'Una sola aperta']] as const
const END = 48 // fs
const SCALE = 0.35 // nm -> unità della scena
const M = DoubleSlit.N / 2

/** Superficie: altezza e colore seguono |ψ|, un punto ogni due della griglia. */
function Surface({ sim, tick }: { sim: DoubleSlit; tick: number }) {
  const invalidate = useThree((s) => s.invalidate)
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const pos = new Float32Array(M * M * 3)
    const index: number[] = []
    for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) {
      pos.set([(i - M / 2) * 2 * (DoubleSlit.SIZE / DoubleSlit.N) * SCALE, 0, (j - M / 2) * 2 * (DoubleSlit.SIZE / DoubleSlit.N) * SCALE], (i * M + j) * 3)
      if (i && j) { const c = i * M + j; index.push(c - M - 1, c - M, c, c - M - 1, c, c - 1) }
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(M * M * 3), 3))
    g.setIndex(index)
    return g
  }, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  useEffect(() => {
    const pos = geometry.getAttribute('position') as THREE.BufferAttribute
    const col = geometry.getAttribute('color') as THREE.BufferAttribute
    const [low, high] = [new THREE.Color('#f4f8fe'), new THREE.Color('#0f4a96')]
    const c = new THREE.Color()
    for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) {
      const s = 2 * i * DoubleSlit.N + 2 * j
      const a = Math.hypot(sim.re[s], sim.im[s])
      const p = i * M + j
      pos.setY(p, a * 14)
      c.lerpColors(low, high, Math.min(1, a / 0.1))
      col.setXYZ(p, c.r, c.g, c.b)
    }
    pos.needsUpdate = true
    col.needsUpdate = true
    geometry.computeVertexNormals()
    invalidate()
  }, [sim, tick, geometry, invalidate])
  return <mesh geometry={geometry} frustumCulled={false}><meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={0.8} /></mesh>
}

function Walls({ distance, opening, both }: { distance: number; opening: number; both: boolean }) {
  const half = DoubleSlit.SIZE / 2
  const [a, b] = [distance / 2 - opening / 2, distance / 2 + opening / 2]
  // tratti pieni della parete lungo y; la fenditura chiusa è quella dal lato negativo
  const parts = both ? [[-half, -b], [-a, a], [b, half]] : [[-half, a], [b, half]]
  const x = DoubleSlit.SCREEN * SCALE
  return (
    <>
      {parts.map(([from, to]) => (
        <mesh key={from} position={[0, 0.45, ((from + to) / 2) * SCALE]}><boxGeometry args={[DoubleSlit.WALL * SCALE, 0.9, (to - from) * SCALE]} /><meshStandardMaterial color="#8a8a8a" /></mesh>
      ))}
      <mesh position={[x, 0.6, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[DoubleSlit.SIZE * SCALE, 1.2]} /><meshBasicMaterial color="#f47230" transparent opacity={0.22} side={THREE.DoubleSide} depthWrite={false} /></mesh>
    </>
  )
}

export default function SlitsLab() {
  const [energy, setEnergy] = useState(1)
  const [distance, setDistance] = useState(4)
  const [opening, setOpening] = useState(0.9)
  const [open, setOpen] = useState<'entrambe' | 'una'>('entrambe')
  const [run, restart] = useReducer((n: number) => n + 1, 0)
  const [running, setRunning] = useState(false)
  const [tick, draw] = useReducer((n: number) => n + 1, 0)
  const scene = useRef<HTMLDivElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const sim = useMemo(() => new DoubleSlit({ energy, distance, opening, open: [true, open === 'entrambe'] }), [energy, distance, opening, open, run])
  const y = useMemo(() => Float64Array.from({ length: sim.n }, (_, i) => sim.at(i)), [sim])
  const done = sim.time >= END
  useFrames(running && !done, () => { sim.step(); sim.step(); draw() })
  const change = <T,>(set: (v: T) => void) => (v: T) => { set(v); setRunning(false) }
  const peak = Math.max(...sim.screen)
  const lambda = deBroglie(energy)
  // primo minimo previsto: i due cammini differiscono di mezza lunghezza d'onda
  const minimum = useMemo(() => {
    const diff = (q: number) => Math.hypot(DoubleSlit.SCREEN, q + distance / 2) - Math.hypot(DoubleSlit.SCREEN, q - distance / 2)
    let q = 0
    while (q < 15 && diff(q) < lambda / 2) q += 0.005
    return q < 15 ? q : null
  }, [distance, lambda])
  return (
    <Lab controls={<>
      <Choice label="Fenditure" value={open} options={OPEN} onChange={change(setOpen)} />
      <Slider label="Energia" unit="eV" value={energy} min={0.5} max={2} step={0.1} onChange={change(setEnergy)} />
      <Slider label="Distanza tra i centri" unit="nm" value={distance} min={2.4} max={6} step={0.3} onChange={change(setDistance)} />
      <Slider label="Apertura" unit="nm" value={opening} min={0.6} max={1.8} step={0.3} onChange={change(setOpening)} />
      <p className="text-secondary m-0">Lunghezza d’onda {num(lambda, 2)} nm</p>
      <Playback running={running} done={done} onToggle={() => setRunning(!running)} onReset={() => { restart(); setRunning(true) }} />
    </>}>
      <section className="card">
        <div className="card-header"><h2>L’onda attraversa la parete</h2><span className="now">t = {num(sim.time, 1)} fs</span></div>
        <div ref={scene}>
          <Scene label="Onda di probabilità dell’elettrone che attraversa le fenditure" camera={[8.5, 9, 10]}>
            <Surface sim={sim} tick={tick} />
            <Walls distance={distance} opening={opening} both={open === 'entrambe'} />
          </Scene>
        </div>
        <div className="card-body pt-2">
          <p className="reading-line">Altezza e colore indicano |ψ|. Il piano arancione è lo schermo. Trascina per ruotare.</p>
          <Downloads onPng={() => void savePng('doppia-fenditura', scene.current!)} />
        </div>
      </section>
      <section className="card">
        <div className="card-header"><h2>Che cosa registra lo schermo</h2></div>
        <div className="card-body" ref={screen}>
          <LineChart title="Arrivi sommati nel tempo lungo lo schermo" xLabel="Posizione sullo schermo (nm)" yLabel="Arrivi (relativi)" xRange={[-15, 15]} yRange={[0, 1.05]} height={260}
            series={[{ name: 'Arrivi', x: y, y: peak > 1e-9 ? sim.screen.map((v) => v / peak) : sim.screen, color: BLUE, fill: true }]}
            marker={open === 'entrambe' && minimum ? { x: minimum, label: 'primo minimo previsto' } : undefined} />
          <Downloads onCsv={() => saveCsv('schermo', ['y_nm', 'arrivi'], [y, sim.screen])} onPng={() => void savePng('schermo', screen.current!)} />
        </div>
      </section>
    </Lab>
  )
}
