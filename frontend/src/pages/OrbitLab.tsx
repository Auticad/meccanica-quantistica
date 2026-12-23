import { Line } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Choice, Downloads, Lab, Playback, Slider, useFrames } from '../components/Controls'
import LineChart, { BLUE, ORANGE } from '../components/LineChart'
import Scene from '../components/Scene'
import { boundOrbit, CRITICAL_B, deflection, flamm, geodesic, potential, type Body } from '../engine/relativity'
import { saveCsv, savePng } from '../export'
import { num } from '../format'

const FAR = 40 //      da dove parte la luce
const STEPS = 5000 //  punti disegnati al massimo
const PRESETS = {
  particella: [['Orbita a rosetta', 30, 4.2], ['Circolare', 10, 3.78], ['Quasi catturata', 30, 3.78], ['Caduta', 20, 3.4]],
  luce: [['Deviata', 0, 9], ['Mezzo giro', 0, 5.4], ['Un giro intero', 0, 5.2], ['Catturata', 0, 5]],
} as const
const VIEWS = [['curva', 'Superficie curva'], ['piana', 'Piano']] as const

export default function OrbitLab() {
  const [body, setBody] = useState<Body>('particella')
  const [r0, setR0] = useState(30)
  const [L, setL] = useState(4.2)
  const [b, setB] = useState(5.4)
  const [view, setView] = useState<(typeof VIEWS)[number][0]>('curva')
  const [running, setRunning] = useState(false)
  const [tau, setTau] = useState(0)
  const scene = useRef<HTMLDivElement>(null)
  const light = body === 'luce'
  const start = light ? FAR : r0
  const spin = light ? b : L

  const path = useMemo(() => {
    const v = light ? -Math.sqrt(1 - potential('luce', b, FAR)) : 0
    return geodesic(body, start, v, spin, { far: light ? FAR : 80, turns: light ? 6 : 8 })
  }, [body, light, start, spin, b])
  useEffect(() => { setTau(0) }, [path])
  const orbit = useMemo(() => (light ? null : boundOrbit(r0, L)), [light, r0, L])

  // raggio massimo del disegno, poi tutto in scala 1:8 circa
  const size = Math.min(80, Math.max(16, ...path.r))
  const k = 6 / size
  const place = (r: number, phi: number, lift = 0): [number, number, number] =>
    [k * r * Math.cos(phi), view === 'curva' ? k * (flamm(r) - flamm(size)) + 1 + lift : lift, -k * r * Math.sin(phi)]

  const far = window.innerWidth < 768 ? 1.25 : 1 //  schermo stretto: si guarda da più lontano
  const every = Math.max(1, Math.ceil(path.r.length / STEPS))
  const points = useMemo(() => {
    const out: [number, number, number][] = []
    for (let i = 0; i < path.r.length; i += every) out.push(place(path.r[i], path.phi[i], 0.03))
    return out
  }, [path, view]) // eslint-disable-line react-hooks/exhaustive-deps
  // senza relatività: conica di Newton per la particella, retta per la luce
  const newton = useMemo(() => {
    const out: [number, number, number][] = []
    if (light) {
      const a = Math.asin((b / FAR) * Math.sqrt(1 - 2 / FAR))
      for (let i = 0; i <= 300; i++) {
        const s = (i / 300) * 2 * FAR * Math.cos(a)
        const [x, y] = [FAR - s * Math.cos(a), s * Math.sin(a)]
        const r = Math.hypot(x, y)
        if (r >= 2) out.push(place(r, Math.atan2(y, x), 0.02))
      }
    } else {
      const e = (L * L) / r0 - 1
      for (let i = 0; i <= 400; i++) {
        const phi = (i / 400) * 2 * Math.PI
        const r = (L * L) / (1 + e * Math.cos(phi))
        if (r < 2 || r > size * 1.001) break
        out.push(place(r, phi, 0.02))
      }
    }
    return out
  }, [light, b, L, r0, view, size]) // eslint-disable-line react-hooks/exhaustive-deps

  const surface = useMemo(() => {
    const profile = Array.from({ length: 60 }, (_, i) => { const r = 2 + (size - 2) * (i / 59) ** 2; const [x, y] = place(r, 0); return new THREE.Vector2(x, y) })
    return new THREE.LatheGeometry(profile, 72)
  }, [view, size]) // eslint-disable-line react-hooks/exhaustive-deps
  const rings = useMemo(() => {
    const step = size > 45 ? 10 : 5
    const radii = Array.from({ length: Math.floor(size / step) }, (_, i) => (i + 1) * step)
    return [2, ...radii].map((r) => Array.from({ length: 97 }, (_, i) => place(r, (i / 96) * 2 * Math.PI)))
  }, [view, size]) // eslint-disable-line react-hooks/exhaustive-deps
  const spokes = useMemo(() => Array.from({ length: 12 }, (_, s) => Array.from({ length: 40 }, (_, i) => place(2 + (size - 2) * (i / 39) ** 2, (s * Math.PI) / 6))), [view, size]) // eslint-disable-line react-hooks/exhaustive-deps

  const end = path.tau.at(-1)!
  const done = tau >= end
  const pace = end / 900
  useFrames(running && !done, () => setTau((t) => Math.min(end, t + pace)))
  let i = 0
  for (let hi = path.tau.length - 1; i < hi;) { const m = (i + hi + 1) >> 1; if (path.tau[m] <= tau) i = m; else hi = m - 1 }

  const chart = useMemo(() => {
    const x = Float64Array.from({ length: 400 }, (_, j) => 2 + ((size - 2) * j) / 399)
    const y = x.map((r) => potential(body, spin, r))
    const E = path.r.length ? (light ? 1 : potential(body, L, r0)) : 1
    const top = Math.max(E, ...y)
    const low = light ? 0 : Math.max(0.6, Math.min(E, potential(body, L, Math.min(size, (L * L + L * Math.sqrt(Math.max(0, L * L - 12))) / 2))))
    const gap = light ? top * 0.08 : Math.max(0.01, (Math.min(top, E + 0.12) - low) * 0.15)
    return { x, y, E, range: [light ? 0 : low - gap, (light ? top : Math.min(top, E + 0.12)) + gap] as [number, number] }
  }, [body, spin, size, light, L, r0, path])

  const change = (f: () => void) => { setRunning(false); f() }
  const closest = Math.min(...path.r)
  const what = { legata: light ? 'gira attorno al buco nero' : 'resta in orbita', cade: 'cade oltre l’orizzonte', sfugge: 'si allontana' }[path.fate]
  return (
    <Lab
      controls={
        <>
          <Choice label="Che cosa si muove" value={body} options={[['particella', 'Una particella'], ['luce', 'Un raggio di luce']]} onChange={(v) => change(() => setBody(v))} />
          {light
            ? <Slider label="Distanza della mira" unit="GM/c²" value={b} min={3} max={20} step={0.05} onChange={(v) => change(() => setB(v))} />
            : <>
              <Slider label="Distanza di partenza" unit="GM/c²" value={r0} min={6} max={60} step={0.5} onChange={(v) => change(() => setR0(v))} />
              <Slider label="Momento angolare" unit="GM/c" value={L} min={3} max={7} step={0.01} onChange={(v) => change(() => setL(v))} />
            </>}
          <div className="examples mt-0">
            {PRESETS[body].map(([name, r, l]) => <button key={name} type="button" className="link-like" onClick={() => change(() => { if (light) setB(l); else { setR0(r); setL(l) } })}>{name}</button>)}
          </div>
          <Choice label="Vista" value={view} options={VIEWS} onChange={setView} />
          <Playback running={running} done={done} onToggle={() => setRunning(!running)} onReset={() => { setTau(0); setRunning(done) }} />
        </>
      }
    >
      <div className="card"><div className="card-body">
        <div className="legend"><span><i style={{ background: ORANGE }} />Relatività</span><span><i style={{ background: '#7b8794' }} />{light ? 'Linea retta' : 'Newton'}</span><span><i style={{ background: '#191919' }} />Buco nero</span></div>
        <div ref={scene}>
          <Scene key={view} label={`Orbita attorno a un buco nero: ${what}`} camera={view === 'curva' ? [0, 10.5 * far, 13.4 * far] : [0, 17.5 * far, 4 * far]}>
            <mesh geometry={surface}><meshStandardMaterial color="#d6e6f8" transparent opacity={0.45} side={THREE.DoubleSide} depthWrite={false} /></mesh>
            {rings.map((ring, j) => <Line key={j} points={ring} color={j ? '#b3c6da' : '#191919'} lineWidth={j ? 1 : 2.5} />)}
            {spokes.map((s, j) => <Line key={j} points={s} color="#c9d7e6" lineWidth={1} />)}
            <mesh rotation-x={-Math.PI / 2} position={[0, place(2, 0)[1] + 0.01, 0]}><circleGeometry args={[2 * k, 64]} /><meshBasicMaterial color="#191919" side={THREE.DoubleSide} /></mesh>
            {newton.length > 1 && <Line points={newton} color="#7b8794" lineWidth={2} dashed dashSize={0.16} gapSize={0.1} />}
            <Line points={points} color={ORANGE} lineWidth={2.5} />
            <mesh position={place(path.r[i], path.phi[i], 0.05)}><sphereGeometry args={[0.14, 24, 16]} /><meshStandardMaterial color="#c4500f" /></mesh>
          </Scene>
        </div>
        <dl className="readouts">
          <div><dt>{light ? 'Il raggio' : 'La particella'}</dt><dd>{what}</dd></div>
          {orbit && path.fate === 'legata' && Math.abs(orbit.far - orbit.near) > 0.05 && <>
            <div><dt>Distanza minima e massima</dt><dd>{num(orbit.near, 1)} e {num(orbit.far, 1)}</dd></div>
            <div><dt>Il pericentro avanza di</dt><dd>{num((orbit.advance * 180) / Math.PI, 1)}° a giro</dd></div>
          </>}
          {light && path.fate === 'sfugge' && <>
            <div><dt>Distanza minima</dt><dd>{num(closest, 2)}</dd></div>
            <div><dt>Deviazione totale</dt><dd>{num((deflection(closest) * 180) / Math.PI, 0)}°</dd></div>
          </>}
          {light && <div><dt>Soglia di cattura</dt><dd>{num(CRITICAL_B, 3)}</dd></div>}
          <div><dt>Distanza ora</dt><dd>{num(path.r[i], 1)}</dd></div>
        </dl>
        <Downloads
          onCsv={() => saveCsv('orbita-' + body, ['tempo proprio (GM/c^3)', 'r (GM/c^2)', 'angolo (rad)'], [path.tau, path.r, path.phi])}
          onPng={() => savePng('orbita-' + body, scene.current!)}
        />
      </div></div>
      <div className="card">
        <div className="card-header"><h2>Barriera di energia</h2></div>
        <div className="card-body">
          <LineChart
            title="Potenziale efficace" height={260} xLabel="Distanza (GM/c²)" yLabel={light ? 'Barriera' : 'Energia² (mc²)²'} xRange={[2, size]} yRange={chart.range}
            series={[{ name: 'Barriera', x: chart.x, y: chart.y, color: BLUE }, { name: 'Energia del moto', x: [2, size], y: [chart.E, chart.E], color: ORANGE }]}
            marker={{ x: path.r[i], label: 'ora' }}
          />
          <p className="reading-line">Il moto è possibile dove la barriera sta sotto la linea dell’energia. A differenza di Newton, vicino al buco nero la barriera crolla.</p>
        </div>
      </div>
    </Lab>
  )
}
