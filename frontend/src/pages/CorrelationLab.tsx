import { Line } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Arrow, BlochFrame, toScene } from '../components/BlochSphere'
import { Choice, Downloads, Lab, Slider } from '../components/Controls'
import Label3D from '../components/Label3D'
import { BLUE, ORANGE } from '../components/LineChart'
import Scene from '../components/Scene'
import { chshMax, lengthOf, steer, twoQubit, type Family, type TwoQubit, type V3 } from '../engine/entangle'
import { savePng } from '../export'
import { num, percent } from '../format'

const STATES = [['phi+', 'Φ⁺: |00⟩ + |11⟩'], ['phi-', 'Φ⁻: |00⟩ − |11⟩'], ['psi+', 'Ψ⁺: |01⟩ + |10⟩'], ['psi-', 'Ψ⁻: |01⟩ − |10⟩']] as const
const vec = (v: V3) => `(${v.map((x) => num(Math.abs(x) < 5e-3 ? 0 : x, 2)).join('; ')})`

/** Tutti gli stati in cui Bob può trovarsi: l'immagine della sfera di Alice. */
function Reach({ state }: { state: TwoQubit }) {
  const invalidate = useThree((s) => s.invalidate)
  const geometry = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 48, 32)
    const pos = g.getAttribute('position')
    for (let i = 0; i < pos.count; i++) {
      // la scena usa (y, z, x): si torna alle coordinate di Bloch
      const n: V3 = [pos.getZ(i), pos.getX(i), pos.getY(i)]
      const l = lengthOf(n) || 1
      pos.setXYZ(i, ...toScene(steer(state, n.map((x) => x / l) as V3)[0].bob))
    }
    g.computeVertexNormals()
    return g
  }, [state])
  useEffect(() => { invalidate(); return () => geometry.dispose() }, [geometry, invalidate])
  return <mesh geometry={geometry}><meshStandardMaterial color="#6aabf1" transparent opacity={0.26} side={THREE.DoubleSide} depthWrite={false} /></mesh>
}

export default function CorrelationLab() {
  const [family, setFamily] = useState<Family>('phi+')
  const [degree, setDegree] = useState(100)
  const [v, setV] = useState(1)
  const [polar, setPolar] = useState(40)
  const [azimuth, setAzimuth] = useState(30)
  const scene = useRef<HTMLDivElement>(null)
  // il cursore è la concorrenza dello stato senza rumore, sin 2θ
  const state = useMemo(() => twoQubit(family, Math.asin(degree / 100) / 2, v), [family, degree, v])
  const [t, f] = [(polar * Math.PI) / 180, (azimuth * Math.PI) / 180]
  const n: V3 = [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t)]
  const [plus, minus] = steer(state, n)
  const mean = [0, 1, 2].map((i) => plus.p * plus.bob[i] + minus.p * minus.bob[i]) as V3
  const c = state.concurrence
  const s = chshMax(state)
  return (
    <Lab controls={<>
      <Choice label="Stato di partenza" value={family} options={STATES} onChange={setFamily} />
      <Slider label="Grado di entanglement" unit="%" value={degree} min={0} max={100} step={5} onChange={setDegree} />
      <Slider label="Visibilità (1 = nessun rumore)" value={v} min={0} max={1} step={0.05} onChange={setV} />
      <Slider label="Alice, angolo dall’asse z" unit="°" value={polar} min={0} max={180} step={5} onChange={setPolar} />
      <Slider label="Alice, angolo intorno a z" unit="°" value={azimuth} min={0} max={355} step={5} onChange={setAzimuth} />
    </>}>
      <section className="card">
        <div className="card-header"><h2>Alice misura, Bob cambia</h2></div>
        <div ref={scene}>
          <Scene label="Due sfere di Bloch: a sinistra la direzione misurata da Alice, a destra lo stato di Bob per ciascun esito" camera={[1.2, 1.7, 6.2]}>
            <group position={[-1.7, 0, 0]}>
              <BlochFrame poles="z" />
              <Line points={[toScene(n.map((x) => -1.15 * x) as V3), toScene(n.map((x) => 1.15 * x) as V3)]} color="#191919" lineWidth={1.5} />
              <mesh position={toScene(n, 1.15)}><sphereGeometry args={[0.06, 24, 16]} /><meshStandardMaterial color={BLUE} /></mesh>
              <mesh position={toScene(n, -1.15)}><sphereGeometry args={[0.06, 24, 16]} /><meshStandardMaterial color={ORANGE} /></mesh>
              <Arrow vector={state.a} color="#666666" />
              <Label3D text="Alice" at={[0, -1.65, 0]} size={0.36} />
            </group>
            <group position={[1.7, 0, 0]}>
              <BlochFrame poles="z" />
              <Reach state={state} />
              {plus.p > 1e-9 && <Arrow vector={plus.bob} color={BLUE} />}
              {minus.p > 1e-9 && <Arrow vector={minus.bob} color={ORANGE} />}
              <Label3D text="Bob" at={[0, -1.65, 0]} size={0.36} />
            </group>
          </Scene>
        </div>
        <div className="card-body pt-2">
          <div className="legend"><span><i style={{ background: BLUE }} />Alice ottiene +1</span><span><i style={{ background: ORANGE }} />Alice ottiene −1</span><span><i style={{ background: '#a9cdf6' }} />Stati possibili per Bob</span><span><i style={{ background: '#666666' }} />Alice prima della misura</span></div>
          <div className="table-responsive mt-2">
            <table className="table table-sm mb-0">
              <thead><tr><th>Esito di Alice</th><th className="text-end">Probabilità</th><th className="text-end">Vettore di Bob (x; y; z)</th><th className="text-end">Lunghezza</th></tr></thead>
              <tbody>
                {[['+1', plus], ['−1', minus]].map(([k, o]) => { const e = o as typeof plus; return <tr key={k as string}><td>{k as string}</td><td className="text-end">{percent(e.p)}</td><td className="text-end">{e.p > 1e-9 ? vec(e.bob) : 'non capita mai'}</td><td className="text-end">{e.p > 1e-9 ? num(lengthOf(e.bob), 2) : ''}</td></tr> })}
                <tr className="table-active"><td>In media, senza conoscere l’esito</td><td /><td className="text-end">{vec(mean)}</td><td className="text-end">{num(lengthOf(mean), 2)}</td></tr>
              </tbody>
            </table>
          </div>
          <dl className="readouts">
            <div><dt>Concorrenza</dt><dd>{num(c, 3)}</dd></div>
            <div><dt>Stato</dt><dd>{c > 1e-9 ? 'entangled' : 'separabile'}</dd></div>
            <div><dt>CHSH massimo</dt><dd>{num(s, 3)}</dd></div>
          </dl>
          <p className="reading-line">{s > 2 + 1e-9 ? 'Supera 2: nessun modello locale con variabili nascoste riproduce queste correlazioni.' : c > 1e-9 ? 'È entangled, ma il test CHSH non lo rivela.' : 'Nessun entanglement.'}</p>
          <Downloads onPng={() => void savePng('entanglement', scene.current!)} />
        </div>
      </section>
    </Lab>
  )
}
