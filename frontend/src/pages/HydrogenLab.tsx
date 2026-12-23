import { Line } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Choice, Downloads, Lab, Slider } from '../components/Controls'
import LineChart, { BLUE, ORANGE } from '../components/LineChart'
import Scene from '../components/Scene'
import { A0, cloud, hydrogenLevel, meanRadius, radial } from '../engine/hydrogen'
import { solveStationary } from '../engine/stationary'
import { saveCsv, savePng } from '../export'
import { num, percent } from '../format'

const LETTERS = ['s', 'p', 'd', 'f', 'g']
const COUNT = 30000

function dot() {
  const c = document.createElement('canvas')
  c.width = c.height = 32
  const g = c.getContext('2d')!
  g.fillStyle = '#fff'
  g.beginPath()
  g.arc(16, 16, 14, 0, 2 * Math.PI)
  g.fill()
  return new THREE.CanvasTexture(c)
}

function Cloud({ n, l, m, cut }: { n: number; l: number; m: number; cut: boolean }) {
  const invalidate = useThree((s) => s.invalidate)
  const texture = useMemo(dot, [])
  const geometry = useMemo(() => {
    const { position, positive } = cloud(n, l, m, COUNT)
    const scale = 3 / (meanRadius(n, l) * 1.35)
    const [plus, minus] = [new THREE.Color(BLUE), new THREE.Color(ORANGE)]
    const pos: number[] = []
    const col: number[] = []
    for (let i = 0; i < COUNT; i++) {
      const [x, y, z] = position.subarray(i * 3, i * 3 + 3)
      if (cut && y < 0) continue
      pos.push(x * scale, z * scale, y * scale) // z del testo di fisica verso l'alto
      const c = positive[i] ? plus : minus
      col.push(c.r, c.g, c.b)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
    return g
  }, [n, l, m, cut])
  useEffect(() => { invalidate(); return () => geometry.dispose() }, [geometry, invalidate])
  return <points geometry={geometry} frustumCulled={false}><pointsMaterial size={0.06} map={texture} alphaTest={0.1} transparent opacity={0.6} vertexColors depthWrite={false} /></points>
}

export default function HydrogenLab() {
  const [n, setN] = useState(3)
  const [l, setL] = useState(2)
  const [m, setM] = useState(0)
  const [cut, setCut] = useState(false)
  const scene = useRef<HTMLDivElement>(null)
  const chart = useRef<HTMLDivElement>(null)
  const pickN = (v: number) => { const q = Math.min(l, v - 1); setN(v); pickL(q) }
  const pickL = (v: number) => { setL(v); setM((x) => Math.max(-v, Math.min(v, x))) }

  const radialData = useMemo(() => {
    const end = 2.2 * meanRadius(n, l) + 4
    const r = Float64Array.from({ length: 600 }, (_, i) => ((i + 0.5) / 600) * end)
    return { r: r.map((v) => v * A0), p: r.map((v) => (radial(n, l, v) * v) ** 2 / A0) }
  }, [n, l])
  // la stessa equazione risolta dal motore numerico, senza usare la formula
  const numeric = useMemo(() => {
    const k = -hydrogenLevel(1) * A0 * A0
    const v = (r: number) => (-2 * k) / (A0 * r) + (k * l * (l + 1)) / (r * r)
    return solveStationary(v, 0, (3 * n * n + 25 * n) * A0, k, n - l, 6000).states[n - l - 1].energy
  }, [n, l])
  const peak = Math.max(...radialData.p)
  return (
    <Lab controls={<>
      <Slider label="Numero principale n" value={n} min={1} max={5} step={1} onChange={pickN} />
      <Choice label="Forma l" value={String(l)} options={LETTERS.slice(0, n).map((s, i) => [String(i), `${i} (${s})`] as const)} onChange={(v) => pickL(Number(v))} />
      <Choice label="Orientamento m" value={String(m)} options={Array.from({ length: 2 * l + 1 }, (_, i) => [String(i - l), String(i - l).replace('-', '−')] as const)} onChange={(v) => setM(Number(v))} />
      <label className="form-check m-0"><input type="checkbox" className="form-check-input" checked={cut} onChange={(e) => setCut(e.target.checked)} /><span className="form-check-label">Taglia a metà per vedere l’interno</span></label>
    </>}>
      <section className="card">
        <div className="card-header"><h2>Orbitale {n}{LETTERS[l]}{m !== 0 || l > 0 ? `, m = ${num(m, 0)}` : ''}</h2></div>
        <div ref={scene}>
          <Scene label={`Nuvola di probabilità dell’orbitale ${n}${LETTERS[l]}`} camera={[6.5, 4, 8]}>
            <Cloud n={n} l={l} m={m} cut={cut} />
            <Line points={[[0, -4.2, 0], [0, 4.2, 0]]} color="#9a9a9a" lineWidth={1} />
          </Scene>
        </div>
        <div className="card-body pt-2">
          <div className="legend"><span><i style={{ background: BLUE }} />ψ positiva</span><span><i style={{ background: ORANGE }} />ψ negativa</span></div>
          <p className="reading-line">{COUNT.toLocaleString('it-IT')} posizioni estratte da |ψ|². La linea grigia è l’asse z. La dimensione è adattata al riquadro: il raggio medio è {num(meanRadius(n, l) * A0)} nm.</p>
          <Downloads onPng={() => void savePng(`orbitale-${n}${LETTERS[l]}`, scene.current!)} />
        </div>
      </section>
      <section className="card">
        <div className="card-header"><h2>A quale distanza dal nucleo</h2></div>
        <div className="card-body" ref={chart}>
          <LineChart title="Densità di probabilità radiale" xLabel="r (nm)" yLabel="r²R² (1/nm)" xRange={[0, radialData.r.at(-1)!]} yRange={[0, peak * 1.08]} height={260} series={[{ name: 'r²R²', x: radialData.r, y: radialData.p, color: BLUE, fill: true }]} marker={{ x: meanRadius(n, l) * A0, label: 'raggio medio' }} />
          <dl className="readouts">
            <div><dt>Energia dalla formula</dt><dd>{num(hydrogenLevel(n), 4)} eV</dd></div>
            <div><dt>Energia dal motore</dt><dd>{num(numeric, 4)} eV</dd></div>
            <div><dt>Errore</dt><dd>{percent(Math.abs(numeric / hydrogenLevel(n) - 1), 4)}</dd></div>
            <div><dt>Stati con questa energia</dt><dd>{2 * n * n}</dd></div>
          </dl>
          <Downloads onCsv={() => saveCsv(`radiale-${n}${LETTERS[l]}`, ['r_nm', 'densita_1_su_nm'], [radialData.r, radialData.p])} onPng={() => void savePng(`radiale-${n}${LETTERS[l]}`, chart.current!)} />
        </div>
      </section>
    </Lab>
  )
}
