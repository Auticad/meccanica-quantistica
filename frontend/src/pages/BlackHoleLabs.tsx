import { Line } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Choice, Downloads, Lab, Playback, Slider, useFrames } from '../components/Controls'
import LineChart, { BLUE, ORANGE } from '../components/LineChart'
import Scene from '../components/Scene'
import * as B from '../engine/blackhole'
import { CRITICAL_B } from '../engine/relativity'
import { saveCsv, savePng } from '../export'
import { num } from '../format'
import { Out, si } from './LaserLabs'

const RED = '#d6336c'
const LY = 9.4607e15, AU = 1.495979e11
/** Numero come potenza di dieci: 2,1 · 10⁶⁷. */
export function sci(v: number, unit = ''): string {
  if (!Number.isFinite(v)) return '–'
  const tail = unit && ` ${unit}`
  if (v === 0) return `0${tail}`
  if (v >= 0.01 && v < 1e4) return num(v, v < 1 ? 3 : v < 100 ? 1 : 0) + tail
  let e = Math.floor(Math.log10(v)), m = v / 10 ** e
  if (m >= 9.95) { m = 1; e++ }
  return `${num(m, 1)} · 10${String(e).replace(/./g, (c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)]))}${tail}`
}
const length = (m: number) => (m >= 0.1 * LY ? `${sci(m / LY)} anni luce` : m >= 0.1 * AU ? `${sci(m / AU)} volte la distanza Terra-Sole` : m >= 1e3 ? `${sci(m / 1e3)} km` : si(m, 'm'))
const time = (s: number) => (s >= B.YEAR ? `${sci(s / B.YEAR)} anni` : s >= 172800 ? `${num(s / 86400, 1)} giorni` : s >= 7200 ? `${num(s / 3600, 1)} ore` : s >= 120 ? `${num(s / 60, 1)} minuti` : si(s, 's'))
const suns = (m: number) => `${sci(m / B.SUN)} Soli`

// --- immagine di un disco attorno al buco nero

const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'
const FRAGMENT = `
precision highp float;
uniform vec2 size; uniform float tilt, inner, outer, bend, doppler, grid;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 sky(vec3 d) {
  float th = acos(clamp(d.z, -1.0, 1.0)), ph = atan(d.y, d.x);
  vec2 g = vec2(ph, th) * 11.459156; // una casella ogni 5 gradi
  if (grid > 0.5) { vec2 q = abs(fract(g / 2.0) - 0.5); float l = max(smoothstep(0.455, 0.49, q.x) * step(0.2, sin(th)), smoothstep(0.455, 0.49, q.y)); return mix(vec3(0.03, 0.05, 0.09), vec3(0.20, 0.42, 0.68), l); }
  vec2 c = g * 5.0, i = floor(c); float s = hash(i); vec2 o = vec2(hash(i + 7.0), hash(i + 13.0)) * 0.6 + 0.2;
  return s > 0.93 ? vec3(0.9, 0.93, 1.0) * smoothstep(0.16, 0.0, length((fract(c) - o) * vec2(max(sin(th), 0.15), 1.0))) * (0.35 + 0.65 * hash(i + 3.0)) : vec3(0.0);
}
vec3 heat(float t) { t = clamp(t, 0.0, 1.0); return vec3(smoothstep(0.0, 0.45, t), smoothstep(0.18, 0.85, t) * 0.92, smoothstep(0.62, 1.0, t) * 0.85); }
vec3 ray(vec2 q) {
  float s = sin(tilt), c = cos(tilt);
  vec3 eye = vec3(s, 0.0, c), right = vec3(0.0, 1.0, 0.0), up = vec3(-c, 0.0, s);
  vec3 p = eye * 40.0, v = normalize(-eye + right * q.x * 1.05 + up * q.y * 1.05);
  vec3 hv = cross(p, v); float h2 = dot(hv, hv) * bend;
  vec3 color = vec3(0.0); float left = 1.0; bool fell = false;
  for (int i = 0; i < ${B.STEP.count}; i++) {
    float r = length(p);
    if (r < 2.0) { fell = true; break; }
    if (r > ${B.STEP.far}.0 && dot(p, v) > 0.0) break;
    float dt = ${B.STEP.scale} * r; if (abs(p.z) < 1.0) dt = min(dt, 0.35);
    vec3 half_ = v - p * (1.5 * h2 / pow(r, 5.0) * dt), n = p + half_ * dt;
    if (p.z * n.z < 0.0) {
      vec3 x = mix(p, n, p.z / (p.z - n.z)); float d = length(x);
      if (d > inner && d < outer) {
        float b = -hv.z, g = doppler > 0.5 ? sqrt(max(1.0 - 3.0 / d, 0.0)) / max(1.0 - b * pow(d, -1.5), 0.05) : 1.0;
        float flux = 11.5 * pow(d / 6.0, -3.0) * (1.0 - sqrt(0.97 * inner / d)) * smoothstep(outer, outer * 0.8, d);
        float rings = 0.86 + 0.14 * sin(d * 5.0) * sin(d * 2.3);
        color += left * heat(0.62 * pow(max(flux * rings, 0.0), 0.5) * g * g) * 1.05; left *= 0.18;
      }
    }
    float m = length(n); v = half_ - n * (1.5 * h2 / pow(m, 5.0) * dt); p = n;
  }
  if (!fell) color += left * sky(normalize(v));
  return color;
}
// due raggi per punto: l'anello di fotoni è più sottile di un pixel
void main() {
  vec2 c = gl_FragCoord.xy - 0.5 * size;
  gl_FragColor = vec4(0.5 * (ray((c + vec2(0.25, 0.25)) / size.y) + ray((c - vec2(0.25, 0.25)) / size.y)), 1.0);
}`

function BlackHoleImage({ tilt, bend, doppler, grid, outer }: { tilt: number; bend: boolean; doppler: boolean; grid: boolean; outer: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)
  const [width, setWidth] = useState(0)
  const program = useRef<{ gl: WebGLRenderingContext; at: (n: string) => WebGLUniformLocation | null } | null>(null)
  useEffect(() => {
    const el = canvas.current!, gl = el.getContext('webgl', { preserveDrawingBuffer: true })
    if (!gl) { setFailed(true); return }
    const build = (type: number, text: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, text); gl.compileShader(s); return s }
    const made = gl.createProgram()!
    gl.attachShader(made, build(gl.VERTEX_SHADER, VERTEX)); gl.attachShader(made, build(gl.FRAGMENT_SHADER, FRAGMENT)); gl.linkProgram(made)
    if (!gl.getProgramParameter(made, gl.LINK_STATUS)) { setFailed(true); return }
    gl.useProgram(made)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const a = gl.getAttribLocation(made, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
    program.current = { gl, at: (n) => gl.getUniformLocation(made, n) }
    const o = new ResizeObserver(([e]) => setWidth(Math.min(1100, Math.round(e.contentRect.width * Math.min(1.5, devicePixelRatio)))))
    o.observe(el)
    return () => o.disconnect()
  }, [])
  useEffect(() => {
    if (!program.current || !width) return
    // un disegno per fotogramma: mentre si trascina un cursore quelli superati si saltano
    const id = requestAnimationFrame(() => {
      const { gl, at } = program.current!, el = canvas.current!, height = Math.round(width * 0.6)
      if (el.width !== width || el.height !== height) { el.width = width; el.height = height }
      gl.viewport(0, 0, width, height); gl.uniform2f(at('size'), width, height)
      for (const [n, v] of [['tilt', (tilt * Math.PI) / 180], ['inner', 6], ['outer', outer], ['bend', bend ? 1 : 0], ['doppler', doppler ? 1 : 0], ['grid', grid ? 1 : 0]] as const) gl.uniform1f(at(n), v)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    })
    return () => cancelAnimationFrame(id)
  }, [width, tilt, bend, doppler, grid, outer])
  if (failed) return <p className="pending m-3">Questa immagine richiede WebGL, che qui non è disponibile.</p>
  return <canvas ref={canvas} className="bh-image" role="img" aria-label={`Buco nero con un disco di gas visto a ${tilt} gradi dall’asse`} />
}

const KNOWN = { m87: { name: 'M87*', M: 6.5e9, D: 55e6 }, sgr: { name: 'Sagittarius A*', M: 4.3e6, D: 26700 } } as const
export function ImageLab() {
  const [tilt, setTilt] = useState(80)
  const [outer, setOuter] = useState(16)
  const [bend, setBend] = useState(true)
  const [doppler, setDoppler] = useState(true)
  const [back, setBack] = useState<'stelle' | 'griglia'>('stelle')
  const [who, setWho] = useState<keyof typeof KNOWN>('m87')
  const box = useRef<HTMLDivElement>(null)
  const k = KNOWN[who], rs = B.radius(k.M * B.SUN), shadow = CRITICAL_B * rs, angle = (shadow / (k.D * LY)) * 206264.806e6
  const check = (label: string, on: boolean, set: (v: boolean) => void) => <label className="form-check m-0"><input type="checkbox" className="form-check-input" checked={on} onChange={(e) => set(e.target.checked)} /><span className="form-check-label">{label}</span></label>
  return (
    <Lab controls={<>
      <Slider label="Angolo dall’asse del disco" unit="°" value={tilt} min={0} max={89} step={1} onChange={setTilt} />
      <Slider label="Raggio esterno del disco" unit="GM/c²" value={outer} min={8} max={20} step={0.5} onChange={setOuter} />
      {check('La gravità piega la luce', bend, setBend)}
      {check('Il moto cambia la luminosità', doppler, setDoppler)}
      <Choice label="Sfondo" value={back} options={[['stelle', 'stelle'], ['griglia', 'griglia di 10 gradi']]} onChange={setBack} />
      <Choice label="Dimensioni riferite a" value={who} options={[['m87', 'M87*'], ['sgr', 'Sagittarius A*']]} onChange={setWho} />
      <div className="examples mt-0">
        <button type="button" className="link-like" onClick={() => setTilt(85)}>Quasi di taglio</button><button type="button" className="link-like" onClick={() => setTilt(17)}>Come M87*, 17°</button><button type="button" className="link-like" onClick={() => setTilt(0)}>Dall’alto</button>
      </div>
    </>}>
      <section className="card">
        <div ref={box}><BlackHoleImage tilt={tilt} bend={bend} doppler={doppler} grid={back === 'griglia'} outer={outer} /></div>
        <div className="card-body pt-3">
          <p className="reading-line">{!bend ? 'Con la luce dritta il disco resta un anello piatto, e la metà posteriore si nasconde dietro il buco nero.' : tilt > 60 ? 'L’arco sopra il buco nero è la parte posteriore del disco: la sua luce ci scavalca intorno. Quello sottile sotto è la faccia inferiore.' : 'Visto quasi dall’asse, il disco è un anello. Il cerchio sottile all’interno è luce che ha girato attorno al buco nero.'}{doppler && tilt > 15 ? ' Il lato in cui il gas ci viene incontro è più luminoso.' : ''}</p>
          <Out list={[[`Diametro dell’orizzonte, ${k.name}`, length(2 * rs)], ['Diametro dell’ombra', length(shadow)], ['Ombra vista dalla Terra', `${num(angle, 0)} microsecondi d’arco`], ['Tempo della luce per attraversarla', time(shadow / B.C)]]} />
          <p className="text-secondary mt-3 mb-0">Buco nero senza rotazione, disco sottile dall’ultima orbita stabile. I colori indicano l’intensità, non sono quelli reali.</p>
          <Downloads onPng={() => box.current && savePng('buco-nero', box.current)} />
        </div>
      </section>
    </Lab>
  )
}

// --- caduta

export function FallLab() {
  const [logM, setLogM] = useState(1)
  const [r, setR] = useState(4)
  const M = 10 ** logM * B.SUN, unit = (B.G * M) / B.C ** 3, start = 12
  const lines = useMemo(() => {
    const own = Array.from({ length: 400 }, (_, i) => start * (1 - i / 399)), far = Array.from({ length: 400 }, (_, i) => 2 + (start - 2) * Math.exp(-i / 24)).filter((x) => x > 2.00001)
    return { own, ownT: own.map((x) => B.fallTime(start) - B.fallTime(x)), far, farT: far.map((x) => B.seenTime(x) - B.seenTime(start)) }
  }, [])
  const rs = B.radius(M), out = r > 2, tide = B.tide(M, (r / 2) * rs), limit = Math.cbrt((4 * B.G * M) / 98.1) / rs
  return (
    <Lab controls={<>
      <Slider label="Posizione di chi cade" unit="GM/c²" value={r} min={0.1} max={12} step={0.1} onChange={setR} />
      <Slider label="Massa, potenza di dieci in Soli" value={logM} min={0.5} max={10} step={0.1} onChange={setLogM} />
      <p className="text-secondary m-0">{suns(M)}, orizzonte di raggio {length(rs)}.</p>
      <div className="examples mt-0"><button type="button" className="link-like" onClick={() => setLogM(1)}>Resto di una stella</button><button type="button" className="link-like" onClick={() => setLogM(6.6)}>Centro della Via Lattea</button><button type="button" className="link-like" onClick={() => setLogM(9.8)}>M87*</button><button type="button" className="link-like" onClick={() => setR(2)}>All’orizzonte</button></div>
    </>}>
      <section className="card"><div className="card-body">
        <LineChart title="Distanza dal centro nel tempo" height={330} xLabel="tempo (GM/c³)" yLabel="distanza (GM/c²)" xRange={[0, 90]} yRange={[0, start]}
          series={[{ name: 'orizzonte', x: [0, 90], y: [2, 2], color: '#777', quiet: true }, { name: 'orologio di chi cade', x: lines.ownT, y: lines.own, color: BLUE, width: 2.5 }, { name: 'visto da lontano', x: lines.farT, y: lines.far, color: ORANGE, width: 2.5 }]} marker={{ x: B.fallTime(start) - B.fallTime(r), label: 'chi cade' }} />
        <Out list={[['Manca alla fine, per chi cade', time(B.fallTime(r) * unit)], ['Frequenza ricevuta da lontano', out ? `${num(100 * B.seenFrequency(r), 1)}% di quella emessa` : 'nessun segnale esce'], ['Un secondo a bordo dura, da lontano', out ? time(1 / B.seenFrequency(r)) : '–'], ['Stiramento testa-piedi', `${sci(tide / 9.81)} volte il peso`]]} />
        <p className="reading-line">{r <= 2 ? 'Oltre l’orizzonte il centro non è più un luogo da evitare: è un momento del futuro. ' : ''}{limit > 1 ? `Lo stiramento arriva a dieci volte il peso già a ${sci(limit)} raggi dell’orizzonte: qui si viene distrutti prima di entrare.` : `All’orizzonte lo stiramento è solo ${sci(B.tide(M) / 9.81)} volte il peso: si entra senza accorgersene. Diventa dieci volte il peso a ${num(limit * 100, limit > 0.01 ? 1 : 3)}% del raggio dell’orizzonte.`}</p>
        <Downloads onCsv={() => saveCsv('caduta', ['distanza (GM/c2)', 'tempo a bordo (GM/c3)'], [lines.own, lines.ownT])} />
      </div></section>
    </Lab>
  )
}

// --- rotazione

const ring = (r: number, k: number): [number, number, number][] => Array.from({ length: 121 }, (_, i) => [k * r * Math.cos((i * Math.PI) / 60), 0, k * r * Math.sin((i * Math.PI) / 60)])
function Kerr({ a, angle }: { a: number; angle: number }) {
  const k = 0.42, rh = B.horizon(a)
  // il disegno usa la coordinata r come raggio
  const shell = useMemo(() => new THREE.LatheGeometry(Array.from({ length: 61 }, (_, i) => { const th = (i * Math.PI) / 60, r = B.ergosphere(a, th); return new THREE.Vector2(k * r * Math.sin(th), -k * r * Math.cos(th)) }), 72), [a])
  useEffect(() => () => shell.dispose(), [shell])
  return (
    <>
      <mesh><sphereGeometry args={[k * rh, 48, 32]} /><meshBasicMaterial color="#111" /></mesh>
      <mesh geometry={shell}><meshStandardMaterial color={ORANGE} transparent opacity={0.28} side={THREE.DoubleSide} depthWrite={false} /></mesh>
      <Line points={ring(B.isco(a), k)} color={BLUE} lineWidth={3} />
      <Line points={ring(B.isco(a, -1), k)} color={BLUE} lineWidth={1.5} dashed dashSize={0.16} gapSize={0.12} />
      <Line points={ring(B.photonOrbit(a), k)} color={RED} lineWidth={2.5} />
      <Line points={[[0, -1.7, 0], [0, 1.7, 0]]} color="#888" lineWidth={1.5} />
      {[1.02, 1.35, 1.8, 2.5, 3.6].map((x) => { const r = rh * x, phi = -B.dragging(a, r) * angle; return <mesh key={x} position={[k * r * Math.cos(phi), 0, k * r * Math.sin(phi)]}><sphereGeometry args={[0.07, 16, 12]} /><meshBasicMaterial color="#2b8a3e" /></mesh> })}
    </>
  )
}
export function SpinLab() {
  const [a, setA] = useState(0.9)
  const [running, setRunning] = useState(false)
  const [angle, setAngle] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  useFrames(running, () => setAngle((x) => x + 0.12))
  const x = Array.from({ length: 251 }, (_, i) => (i / 250) * 0.998)
  const curves = useMemo(() => [x.map((v) => B.isco(v, -1)), x.map((v) => B.isco(v)), x.map(B.horizon)], []) // eslint-disable-line react-hooks/exhaustive-deps
  const spin = B.dragging(a, B.horizon(a)) / (2 * Math.PI) / ((B.G * 10 * B.SUN) / B.C ** 3)
  return (
    <Lab controls={<>
      <Slider label="Rotazione, frazione del massimo" value={a} min={0} max={0.998} step={0.002} onChange={setA} />
      <Playback running={running} onToggle={() => setRunning((v) => !v)} onReset={() => { setRunning(false); setAngle(0) }} />
      <div className="examples mt-0"><button type="button" className="link-like" onClick={() => setA(0)}>Fermo</button><button type="button" className="link-like" onClick={() => setA(0.686)}>Dopo una fusione</button><button type="button" className="link-like" onClick={() => setA(0.998)}>Quasi al massimo</button></div>
      <p className="text-secondary m-0">Le palline verdi non hanno spinta laterale: si muovono perché lo spazio le trascina.</p>
    </>}>
      <section className="card">
        <div className="card-header"><div className="legend m-0"><span><i style={{ background: '#111' }} />orizzonte</span><span><i style={{ background: ORANGE }} />ergosfera</span><span><i style={{ background: BLUE }} />ultima orbita stabile (tratteggiata: contraria)</span><span><i style={{ background: RED }} />orbita della luce</span></div></div>
        <div ref={box}><Scene label="Buco nero rotante con ergosfera, ultima orbita stabile e orbita della luce" camera={[0, 4.6, 8.8]}><Kerr a={a} angle={angle} /></Scene></div>
        <div className="card-body pt-2">
          <LineChart title="Raggi caratteristici al variare della rotazione" height={280} xLabel="rotazione a" yLabel="raggio (GM/c²)" xRange={[0, 1]} yRange={[0, 9.5]} marker={{ x: a, label: `a = ${num(a, 3)}` }}
            series={[{ name: 'ultima orbita, contraria', x, y: curves[0], color: ORANGE }, { name: 'ultima orbita, nel verso', x, y: curves[1], color: BLUE }, { name: 'orizzonte', x, y: curves[2], color: '#444' }]} />
          <Out list={[['Orizzonte', `${num(B.horizon(a), 2)} GM/c²`], ['Ultima orbita stabile', `${num(B.isco(a), 2)} GM/c²`], ['Energia liberata dal disco', `${num(100 * B.efficiency(a), 1)}% di mc²`], ['Energia di rotazione estraibile', `${num(100 * B.rotational(a), 1)}% di Mc²`], ['Giri al secondo, 10 Soli', num(spin, 0)]]} />
          <Downloads onCsv={() => saveCsv('buco-nero-rotante', ['a', 'ultima orbita contraria', 'ultima orbita', 'orizzonte'], [x, ...curves])} onPng={() => box.current && savePng('buco-nero-rotante', box.current)} />
        </div>
      </section>
    </Lab>
  )
}

// --- fusione

const RATE = 8192
export function MergerLab() {
  const [m1, setM1] = useState(36)
  const [m2, setM2] = useState(29)
  const [gly, setGly] = useState(1.3)
  const audio = useRef<AudioContext | null>(null)
  const w = useMemo(() => {
    const [a, b] = [m1 * B.SUN, m2 * B.SUN], g = B.merger(a, b)
    return B.waveform(a, b, gly * 1e9 * LY, B.chirpFrequency(g.chirp, 0.25 + B.timeToMerger(g.chirp, 0.55 * g.ring)), RATE)
  }, [m1, m2, gly])
  useEffect(() => () => void audio.current?.close(), [])
  const listen = (speed: number) => {
    const ctx = (audio.current ??= new AudioContext()), top = Math.max(...w.h.map(Math.abs)), buffer = ctx.createBuffer(1, w.h.length, RATE)
    buffer.getChannelData(0).set(w.h.map((v, i) => (0.6 * v * Math.min(1, i / 200)) / top))
    const node = ctx.createBufferSource(); node.buffer = buffer; node.playbackRate.value = speed; node.connect(ctx.destination); node.start()
  }
  const h = w.h.map((v) => v * 1e21), top = Math.max(...h.map(Math.abs)) * 1.1, end = Math.max(0.03, w.t.at(-1)!), range: [number, number] = [-0.25, end]
  const area = (m: number, a: number) => (4 * Math.PI * B.radius(m) ** 2 * (1 + Math.sqrt(1 - a * a))) / 2
  const before = area(m1 * B.SUN, 0) + area(m2 * B.SUN, 0), after = area(w.final, w.spin)
  return (
    <Lab controls={<>
      <Slider label="Primo buco nero" unit="Soli" value={m1} min={5} max={150} step={1} onChange={setM1} />
      <Slider label="Secondo buco nero" unit="Soli" value={m2} min={5} max={150} step={1} onChange={setM2} />
      <Slider label="Distanza" unit="miliardi di anni luce" value={gly} min={0.1} max={10} step={0.1} onChange={setGly} />
      <div className="d-flex gap-2 flex-wrap"><button type="button" className="btn btn-primary" onClick={() => listen(1)}>Ascolta</button><button type="button" className="btn" onClick={() => listen(3)}>Tre volte più acuto</button></div>
      <p className="text-secondary m-0">Il suono è grave: con gli altoparlanti di un telefono si sente solo la versione acuta.</p>
      <div className="examples mt-0"><button type="button" className="link-like" onClick={() => { setM1(36); setM2(29); setGly(1.3) }}>Il primo segnale, 2015</button><button type="button" className="link-like" onClick={() => { setM1(140); setM2(100) }}>Il più pesante, 2023</button><button type="button" className="link-like" onClick={() => { setM1(8); setM2(7) }}>Leggeri</button></div>
    </>}>
      <section className="card"><div className="card-body">
        <LineChart title="Deformazione dello spazio" height={260} xLabel="tempo dalla fusione (s)" yLabel="ΔL/L (10⁻²¹)" xRange={range} yRange={[-top, top]} series={[{ name: 'onda', x: w.t, y: h, color: BLUE, spikes: true, width: 1.6 }]} />
        <LineChart title="Frequenza dell’onda" height={210} xLabel="tempo dalla fusione (s)" yLabel="frequenza (Hz)" xRange={range} yRange={[0, w.ring * 1.15]} series={[{ name: 'frequenza', x: w.t, y: w.f, color: ORANGE }]} marker={{ x: 0, label: 'fusione' }} />
        <Out list={[['Massa finale', `${num(w.final / B.SUN, 1)} Soli`], ['Massa diventata onde', `${num(w.radiated / B.SUN, 1)} Soli`], ['Rotazione finale', num(w.spin, 2)], ['Vibrazione finale', `${num(w.ring, 0)} Hz, si spegne in ${si(w.damping, 's')}`], ['Area degli orizzonti', `da ${sci(before / 1e6)} a ${sci(after / 1e6)} km²`], ['Un braccio di 4 km cambia di', sci(4000 * Math.max(...w.h), 'm')]]} />
        <p className="text-secondary mt-3 mb-0">Modello semplificato: avvicinamento alla Newton, poi vibrazione del buco nero finale. L’ampiezza è quella di una coppia vista di fronte. Il raccordo attorno alla fusione è disegnato, mentre massa, rotazione e vibrazione finali usano formule ricavate da simulazioni complete.</p>
        <Downloads onCsv={() => saveCsv('fusione', ['tempo (s)', 'deformazione', 'frequenza (Hz)'], [w.t, w.h, w.f])} />
      </div></section>
    </Lab>
  )
}

// --- evaporazione

const CMB = 2.725
export function EvaporationLab() {
  const [logM, setLogM] = useState(30.3)
  const M = 10 ** logM, T = B.temperature(M), life = B.lifetime(M), age = 13.8e9 * B.YEAR
  const x = Array.from({ length: 400 }, (_, i) => 1 - (1 - i / 399) ** 3), left = x.map((t) => Math.cbrt(1 - t)), heat = left.map((m) => 1 / Math.max(m, 1e-9))
  const set = (m: number) => () => setLogM(Math.log10(m))
  return (
    <Lab controls={<>
      <Slider label="Massa, potenza di dieci in kg" value={Number(logM.toFixed(2))} min={6} max={41} step={0.1} onChange={setLogM} />
      <p className="text-secondary m-0">{M > 1e28 ? suns(M) : sci(M, 'kg')}</p>
      <div className="examples mt-0"><button type="button" className="link-like" onClick={set(1e12)}>Una montagna</button><button type="button" className="link-like" onClick={set(7.35e22)}>La Luna</button><button type="button" className="link-like" onClick={set(5.97e24)}>La Terra</button><button type="button" className="link-like" onClick={set(B.SUN)}>Il Sole</button><button type="button" className="link-like" onClick={set(4.3e6 * B.SUN)}>Sagittarius A*</button></div>
    </>}>
      <section className="card"><div className="card-body">
        <Out list={[['Raggio dell’orizzonte', length(B.radius(M))], ['Temperatura', sci(T, 'K')], ['Potenza emessa', sci(B.power(M), 'W')], ['Tempo per evaporare', time(life)], ['Entropia', `${sci(B.entropy(M))} k`]]} />
        <p className="reading-line">{T < CMB ? `È più freddo del fondo cosmico, ${num(CMB, 1)} K: assorbe più energia di quanta ne emetta e oggi cresce.` : life > age ? 'È più caldo del cielo attorno e si consuma, ma gli serve più dell’età dell’universo.' : 'Nato con il big bang, sarebbe già scomparso.'}</p>
        <LineChart title="Massa e temperatura durante l’evaporazione" height={290} xLabel="tempo, frazione della durata" yLabel="rispetto all’inizio" xRange={[0, 1]} yRange={[0, 5]} series={[{ name: 'massa', x, y: left, color: BLUE }, { name: 'temperatura', x, y: heat, color: ORANGE }]} />
        <p className="text-secondary mb-0">Formula di corpo nero senza correzioni. Un calcolo completo, con le specie di particelle emesse, cambia i tempi di qualche volta. Il grafico vale per ogni massa.</p>
        <Downloads onCsv={() => saveCsv('evaporazione', ['frazione del tempo', 'massa', 'temperatura'], [x, left, heat])} />
      </div></section>
    </Lab>
  )
}
