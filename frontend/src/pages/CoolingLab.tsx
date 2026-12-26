import { useEffect, useMemo, useRef, useState } from 'react'
import { Choice, Downloads, Lab, Playback, Slider, useFrames } from '../components/Controls'
import LineChart, { BLUE, INK, ORANGE } from '../components/LineChart'
import * as L from '../engine/cooling'
import { saveCsv } from '../export'
import { num } from '../format'
import { Out, si } from './LaserLabs'

const COUNT = 450, START = 12
/** Quattro fasci in un piano e gli atomi in mezzo: colore secondo la velocità. */
function draw(canvas: HTMLCanvasElement, c: L.Cloud, unit: number, red: boolean) {
  const g = canvas.getContext('2d')!, dpr = Math.min(2, devicePixelRatio || 1), W = canvas.clientWidth, H = canvas.clientHeight
  if (!W) return
  if (canvas.width !== Math.round(W * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr) }
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#0b0d17'; g.fillRect(0, 0, W, H)
  const R = Math.min(W, H) * 0.42, beam = red ? 'rgba(240,62,62,' : 'rgba(77,171,247,'
  for (let i = 0; i < 4; i++) {
    g.save(); g.translate(W / 2, H / 2); g.rotate((i * Math.PI) / 2)
    const f = g.createLinearGradient(0, 0, Math.max(W, H) / 2, 0); f.addColorStop(0, `${beam}.05)`); f.addColorStop(1, `${beam}.28)`); g.fillStyle = f; g.fillRect(0, -R * 0.9, Math.max(W, H) / 2, R * 1.8); g.restore()
  }
  for (let i = 0; i < c.v.length; i += 2) {
    const s = Math.hypot(c.v[i], c.v[i + 1]) / unit, hue = Math.max(0, 215 - s * 45)
    g.fillStyle = `hsl(${hue} 95% 66%)`; g.beginPath(); g.arc(W / 2 + c.x[i] * R, H / 2 + c.x[i + 1] * R, 2.4, 0, 7); g.fill()
  }
}
export default function CoolingLab() {
  const [id, setId] = useState('rb')
  const [detuning, setDetuning] = useState(-0.5)
  const [s, setS] = useState(0.1)
  const [running, setRunning] = useState(false)
  const [run, setRun] = useState<{ t: number[]; T: number[] }>({ t: [0], T: [START] })
  const a = L.SPECIES.find((x) => x.id === id)!, TD = L.dopplerLimit(a), unit = L.speedAt(a, TD)
  const cloud = useRef<L.Cloud | null>(null), canvas = useRef<HTMLCanvasElement>(null)
  if (!cloud.current) cloud.current = L.cloud(a, COUNT, START * TD)
  const dt = L.dampingTime(a, -0.5, 0.1) / 30
  const show = () => canvas.current && draw(canvas.current, cloud.current!, unit, detuning < 0)
  const reset = (to = a) => { cloud.current = L.cloud(to, COUNT, START * L.dopplerLimit(to)); setRun({ t: [0], T: [START] }); setRunning(false) }
  useEffect(() => { show(); const o = new ResizeObserver(show); o.observe(canvas.current!); return () => o.disconnect() })
  const done = run.t.length > 600
  useFrames(running && !done, () => {
    const c = cloud.current!
    L.advance(c, a, detuning, s, dt)
    for (let i = 0; i < c.x.length; i++) { c.x[i] += (c.v[i] / unit) * 0.006; if (c.x[i] > 1) c.x[i] -= 2; else if (c.x[i] < -1) c.x[i] += 2 }
    setRun((r) => ({ t: [...r.t, c.time * 1e3], T: [...r.T, L.temperature(c, a) / TD] }))
  })
  const now = run.T.at(-1)!, goal = detuning < 0 ? L.equilibrium(a, detuning, s) : Infinity
  const force = useMemo(() => { const v = Array.from({ length: 301 }, (_, i) => ((i - 150) / 150) * 4), k = L.captureSpeed(a); return { v, f: v.map((x) => (L.molasses(a, detuning, x * k, s) / L.maxDeceleration(a)) * 100) } }, [a, detuning, s])
  const span = Math.max(run.t.at(-1)!, dt * 300 * 1e3), topF = Math.max(5, ...force.f.map(Math.abs)) * 1.15
  return (
    <Lab controls={<>
      <Playback running={running} done={done} onToggle={() => setRunning((v) => !v)} onReset={() => reset()} />
      <Choice label="Atomo" value={id} options={L.SPECIES.map((x) => [x.id, x.name] as const)} onChange={(v) => { setId(v); reset(L.SPECIES.find((x) => x.id === v)!) }} />
      <Slider label="Laser rispetto alla riga" unit="larghezze" value={detuning} min={-3} max={1} step={0.1} onChange={setDetuning} />
      <Slider label="Intensità del laser" value={s} min={0.02} max={1} step={0.02} onChange={setS} />
      <p className="text-secondary m-0">Luce a {num(a.lambda * 1e9, 1)} nm. Un fotone cambia la velocità di {si(L.recoil(a), 'm/s')}.</p>
      <div className="examples mt-0"><button type="button" className="link-like" onClick={() => setDetuning(-0.5)}>Mezza larghezza sotto</button><button type="button" className="link-like" onClick={() => setDetuning(-2)}>Troppo sotto</button><button type="button" className="link-like" onClick={() => setDetuning(0.5)}>Sopra: scalda</button></div>
    </>}>
      <section className="card">
        <canvas ref={canvas} className="cool-canvas" role="img" aria-label="Atomi tra quattro fasci laser, colorati secondo la velocità" />
        <div className="card-body pt-3">
          <Out list={[['Temperatura', si(now * TD, 'K')], ['Prevista all’equilibrio', Number.isFinite(goal) ? si(goal, 'K') : 'nessuna'], ['Limite Doppler', si(TD, 'K')], ['Limite di un fotone', si(L.recoilTemperature(a), 'K')], ['Velocità tipica', si(L.speedAt(a, now * TD), 'm/s')], ['Frenata massima', `${num(L.maxDeceleration(a) / 9.81, 0)} volte g`]]} />
          <p className="reading-line">{detuning > 0 ? 'Sopra la riga ogni atomo assorbe dal fascio che lo insegue: accelera e il gas si scalda.' : detuning === 0 ? 'Sulla riga i due fasci spingono uguale: nessuna frenata, solo gli urti casuali che scaldano.' : now < 1.35 * (goal / TD) ? 'Equilibrio: la frenata compensa gli urti casuali dei fotoni.' : 'Chi va incontro a un fascio lo vede più vicino alla riga e ne assorbe di più: rallenta.'}</p>
          <LineChart title="Temperatura nel tempo" height={230} xLabel="tempo (ms)" yLabel="rispetto al limite Doppler" xRange={[0, span]} yRange={[0, detuning >= 0 ? Math.max(START * 2, Math.max(...run.T) * 1.1) : START * 1.15]} series={[{ name: 'limite Doppler', x: [0, span], y: [1, 1], color: INK, quiet: true }, { name: 'temperatura', x: run.t, y: run.T, color: BLUE, width: 2.4 }]} />
          <LineChart title="Forza sull’atomo secondo la sua velocità" height={220} xLabel="velocità (quella che sposta la riga di una larghezza)" yLabel="% della massima" xRange={[-4, 4]} yRange={[-topF, topF]} series={[{ name: 'zero', x: [-4, 4], y: [0, 0], color: INK, quiet: true }, { name: 'forza', x: force.v, y: force.f, color: ORANGE, width: 2.4 }]} />
          <p className="text-secondary mt-3 mb-0">Ogni atomo riceve i fotoni uno alla volta, a caso. Il modello ha due soli livelli: non arriva sotto il limite Doppler, mentre gli atomi veri sì. Nel disegno il moto è rallentato.</p>
          <Downloads onCsv={() => saveCsv('raffreddamento', ['tempo (ms)', 'temperatura / limite Doppler'], [run.t, run.T])} />
        </div>
      </section>
    </Lab>
  )
}
