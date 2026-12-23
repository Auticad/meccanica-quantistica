import { Line } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Downloads, Lab, Slider } from '../components/Controls'
import Label3D from '../components/Label3D'
import LineChart, { BLUE, INK, ORANGE } from '../components/LineChart'
import Scene from '../components/Scene'
import { ELECTRON_MC2 } from '../engine/constants'
import { energyOf } from '../engine/dirac'
import { saveCsv, savePng } from '../export'
import { num } from '../format'

const MAX = 2 // quantità di moto massima, in mc dell'elettrone
const Y = 0.85 // altezza nella scena di una unità di energia

function Sheet({ mass, sign }: { mass: number; sign: 1 | -1 }) {
  const invalidate = useThree((s) => s.invalidate)
  const geometry = useMemo(() => {
    // griglia polare: rispetta la simmetria e tiene il vertice del cono al centro
    const [rings, sides] = [24, 72]
    const pos: number[] = []
    const index: number[] = []
    for (let i = 0; i <= rings; i++) for (let j = 0; j <= sides; j++) {
      const p = (i / rings) * MAX
      const a = (j / sides) * 2 * Math.PI
      pos.push(p * Math.cos(a), sign * energyOf(p, mass) * Y, p * Math.sin(a))
      if (i && j) { const c = i * (sides + 1) + j; index.push(c - sides - 2, c - sides - 1, c, c - sides - 2, c, c - 1) }
    }
    const b = new THREE.BufferGeometry()
    b.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    b.setIndex(index)
    b.computeVertexNormals()
    return b
  }, [mass, sign])
  useEffect(() => { invalidate(); return () => geometry.dispose() }, [geometry, invalidate])
  const color = sign > 0 ? BLUE : ORANGE
  return (
    <>
      <mesh geometry={geometry}><meshStandardMaterial color={color} transparent opacity={0.55} side={THREE.DoubleSide} depthWrite={false} /></mesh>
      {[0.5, 1, 1.5, 2].map((p) => <Line key={p} points={Array.from({ length: 73 }, (_, i) => [p * Math.cos((i / 72) * 2 * Math.PI), sign * energyOf(p, mass) * Y, p * Math.sin((i / 72) * 2 * Math.PI)] as [number, number, number])} color={color} lineWidth={1} />)}
    </>
  )
}

export default function EnergyLab() {
  const [mass, setMass] = useState(1)
  const [p, setP] = useState(0.8)
  const scene = useRef<HTMLDivElement>(null)
  const chart = useRef<HTMLDivElement>(null)
  const E = energyOf(p, mass)
  const curves = useMemo(() => {
    const x = Float64Array.from({ length: 401 }, (_, i) => (i / 200 - 1) * MAX)
    return { x, up: x.map((v) => energyOf(v, mass)), down: x.map((v) => -energyOf(v, mass)), slow: mass ? x.map((v) => mass + (v * v) / (2 * mass)) : null }
  }, [mass])
  const kinetic = E - mass
  const slow = mass ? (p * p) / (2 * mass) : null
  return (
    <Lab controls={<>
      <Slider label="Massa" unit="mₑ" value={mass} min={0} max={1} step={0.05} onChange={setMass} />
      <Slider label="Quantità di moto p" unit="mₑc" value={p} min={0} max={MAX} step={0.05} onChange={setP} />
      <p className="text-secondary m-0">Energie in unità di mₑc² = {num(ELECTRON_MC2 / 1e6, 3)} MeV.</p>
    </>}>
      <section className="card">
        <div className="card-header"><h2>Le due superfici di energia</h2></div>
        <div ref={scene}>
          <Scene label="Energia in funzione della quantità di moto in due direzioni: una superficie positiva e una negativa" camera={[5.8, 2, 6.6]}>
            <Sheet mass={mass} sign={1} />
            <Sheet mass={mass} sign={-1} />
            <Line points={[[0, -2.4, 0], [0, 2.4, 0]]} color="#9a9a9a" lineWidth={1} />
            <Line points={[[-2.4, 0, 0], [2.4, 0, 0]]} color="#9a9a9a" lineWidth={1} />
            <Line points={[[0, 0, -2.4], [0, 0, 2.4]]} color="#9a9a9a" lineWidth={1} />
            <Label3D text="E" at={[0, 2.6, 0]} /><Label3D text="pₓ" at={[2.65, 0, 0]} /><Label3D text="pᵧ" at={[0, 0, 2.65]} />
            {[1, -1].map((s) => <mesh key={s} position={[p, s * E * Y, 0]}><sphereGeometry args={[0.07, 24, 16]} /><meshStandardMaterial color="#191919" /></mesh>)}
          </Scene>
        </div>
        <div className="card-body pt-2">
          <div className="legend"><span><i style={{ background: BLUE }} />Energia positiva</span><span><i style={{ background: ORANGE }} />Energia negativa</span></div>
          <dl className="readouts">
            <div><dt>Intervallo vietato</dt><dd>{num((2 * mass * ELECTRON_MC2) / 1e6, 3)} MeV</dd></div>
            <div><dt>Energia totale</dt><dd>{num(E, 3)} mₑc²</dd></div>
            <div><dt>Velocità</dt><dd>{E ? num(p / E, 3) + ' c' : 'non definita'}</dd></div>
          </dl>
          <Downloads onPng={() => void savePng('energie-dirac', scene.current!)} />
        </div>
      </section>
      <section className="card">
        <div className="card-header"><h2>Dove Schrödinger smette di valere</h2></div>
        <div className="card-body" ref={chart}>
          <LineChart title="Energia in funzione della quantità di moto" xLabel="p (mₑc)" yLabel="E (mₑc²)" xRange={[-MAX, MAX]} yRange={[-3, 3]} height={320} marker={{ x: p, label: 'p scelto' }}
            series={[{ name: 'Dirac, positiva', x: curves.x, y: curves.up, color: BLUE }, { name: 'Dirac, negativa', x: curves.x, y: curves.down, color: ORANGE }, ...(curves.slow ? [{ name: 'Schrödinger, mc² + p²/2m', x: curves.x, y: curves.slow, color: INK, width: 1.5 }] : [])]} />
          <p className="reading-line">{slow === null ? 'Senza massa l’approssimazione di Schrödinger non esiste: la velocità è sempre c.' : p === 0 ? 'Con p = 0 le due teorie coincidono.' : `Energia cinetica: ${num(kinetic, 4)} per Dirac, ${num(slow, 4)} per Schrödinger. Differenza ${num((slow / kinetic - 1) * 100, 1)}%.`}</p>
          <Downloads onCsv={() => saveCsv('energie-dirac', ['p', 'E_positiva', 'E_negativa'], [curves.x, curves.up, curves.down])} onPng={() => void savePng('energie-curve', chart.current!)} />
        </div>
      </section>
    </Lab>
  )
}
