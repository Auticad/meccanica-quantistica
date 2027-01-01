import { Line, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import { sample, slater, type AtomData } from '../engine/bonds'
import { seeded } from '../engine/collider'
import Label3D from './Label3D'

export const SHELL = ['#ffd43b', '#4dabf7', '#63e6be', '#ff8787']
export type View = 'orbite' | 'nuvole'

/** Scena scura per atomi e molecole: si ruota trascinando. `still` ridisegna solo quando cambia qualcosa. */
export function AtomStage({ label, children, still }: { label: string; children: ReactNode; still?: boolean }) {
  return (
    <div className="scene atom-stage" role="img" aria-label={label}>
      <Canvas frameloop={still ? 'demand' : 'always'} dpr={[1, 2]} camera={{ position: [0, 2, 9], fov: 40, near: 0.05, far: 500 }} gl={{ preserveDrawingBuffer: true, antialias: true }}>
        <color attach="background" args={['#070a1c']} />
        <ambientLight intensity={1.5} />
        <directionalLight position={[6, 14, 8]} intensity={2.2} />
        {children}
        <OrbitControls makeDefault enableDamping={false} />
      </Canvas>
    </div>
  )
}

/** Avvicina o allontana la camera perché entri un oggetto largo `width` e alto `height`; la direzione scelta dall'utente resta. */
export function Fit({ width, height }: { width: number; height: number }) {
  const camera = useThree((s) => s.camera), size = useThree((s) => s.size), invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    const t = Math.tan((20 * Math.PI) / 180), aspect = size.width / Math.max(size.height, 1)
    camera.position.setLength(Math.max(width / 2 / (t * aspect), height / 2 / t) * 1.08)
    invalidate()
  }, [camera, size, width, height, invalidate])
  return null
}

let halo: THREE.Texture | null = null
function glow() {
  if (!halo) {
    const c = document.createElement('canvas'); c.width = c.height = 128
    const g = c.getContext('2d')!, f = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    f.addColorStop(0, 'rgba(255,214,170,1)'); f.addColorStop(0.25, 'rgba(255,140,120,.55)'); f.addColorStop(1, 'rgba(255,90,120,0)')
    g.fillStyle = f; g.fillRect(0, 0, 128, 128); halo = new THREE.CanvasTexture(c)
  }
  return halo
}

/** Protoni e neutroni: molto ingranditi, il nucleo vero è centomila volte più piccolo dell'atomo. */
function Nucleus({ a }: { a: AtomData }) {
  const ref = useRef<THREE.InstancedMesh>(null), count = Math.min(a.mass, 40), ball = 0.034 * Math.cbrt(count)
  useLayoutEffect(() => {
    const m = ref.current!, o = new THREE.Object3D(), red = new THREE.Color('#ff6b81'), blue = new THREE.Color('#91a7ff')
    for (let i = 0; i < count; i++) {
      const r = count === 1 ? 0 : ball * Math.cbrt((i + 0.5) / count), u = 1 - (2 * (i + 0.5)) / count, s = Math.sqrt(1 - u * u), p = i * 2.399963
      o.position.set(r * s * Math.cos(p), r * u, r * s * Math.sin(p)); o.updateMatrix(); m.setMatrixAt(i, o.matrix)
      m.setColorAt(i, Math.floor(((i + 1) * a.z) / a.mass) > Math.floor((i * a.z) / a.mass) ? red : blue)
    }
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true
  }, [a, count, ball])
  return (
    <>
      <instancedMesh ref={ref} args={[undefined, undefined, count]} key={count}><sphereGeometry args={[0.036, 14, 10]} /><meshStandardMaterial roughness={0.45} /></instancedMesh>
      <sprite scale={[ball * 7 + 0.3, ball * 7 + 0.3, 1]}><spriteMaterial map={glow()} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
    </>
  )
}

interface Orbit { shell: number; outer: number; radius: number; u: THREE.Vector3; v: THREE.Vector3; phase: number; speed: number; ring: number }
/** Un'orbita per elettrone: due elettroni per anello, anelli inclinati in modo diverso. Il guscio esterno ha il raggio covalente. */
function orbits(a: AtomData): { list: Orbit[]; rings: { radius: number; points: [number, number, number][]; shell: number; outer: boolean }[] } {
  const list: Orbit[] = [], rings: ReturnType<typeof orbits>['rings'] = [], n = a.shells.length
  a.shells.forEach((count, i) => {
    const radius = (a.radius / 100) * ((i + 1) / n) ** 0.85, many = Math.ceil(count / 2)
    for (let k = 0; k < many; k++) {
      const al = (Math.PI * (k + 0.5)) / many, be = k * 2.399963 + i * 1.3, normal = new THREE.Vector3(Math.sin(al) * Math.cos(be), Math.cos(al), Math.sin(al) * Math.sin(be))
      const u = new THREE.Vector3(1, 0, 0).cross(normal).lengthSq() < 1e-4 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0).cross(normal).normalize(), v = normal.clone().cross(u)
      rings.push({ radius, shell: i, outer: i === n - 1, points: Array.from({ length: 65 }, (_, j) => { const t = (j * Math.PI) / 32; return [radius * (Math.cos(t) * u.x + Math.sin(t) * v.x), radius * (Math.cos(t) * u.y + Math.sin(t) * v.y), radius * (Math.cos(t) * u.z + Math.sin(t) * v.z)] as [number, number, number] }) })
      for (let e = 2 * k; e < Math.min(count, 2 * k + 2); e++) list.push({ shell: i, outer: i === n - 1 ? e : -1, radius, u, v, phase: (e % 2) * Math.PI + k * 0.9, speed: (k % 2 ? -1 : 1) * (1.5 / (i + 1) ** 1.1), ring: rings.length - 1 })
    }
  })
  return { list, rings }
}

/** Che cosa fanno gli elettroni esterni quando i due atomi sono vicini. */
export interface Link { w: number; shared: [number, number]; moved: number; giver: number; /** Centro, semiassi della zona condivisa. */ mid: number; long: number; wide: number }
export interface Placed { a: AtomData; x: number; label?: string }

function OrbitAtoms({ items, link }: { items: Placed[]; link?: Link }) {
  const data = useMemo(() => items.map((it) => orbits(it.a)), [items.map((i) => i.a.z).join()]) // eslint-disable-line react-hooks/exhaustive-deps
  const total = data.reduce((s, d) => s + d.list.length, 0), mesh = useRef<THREE.InstancedMesh>(null), live = useRef({ items, link })
  live.current = { items, link }
  useLayoutEffect(() => {
    const m = mesh.current!; let n = 0
    for (const d of data) for (const o of d.list) m.setColorAt(n++, new THREE.Color(SHELL[o.shell]))
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  }, [data])
  const tmp = useMemo(() => ({ o: new THREE.Object3D(), p: new THREE.Vector3(), q: new THREE.Vector3() }), [])
  useFrame(({ clock }) => {
    const m = mesh.current, t = clock.elapsedTime, { items: at, link: l } = live.current
    if (!m) return
    let n = 0
    data.forEach((d, ai) => d.list.forEach((o) => {
      const th = o.phase + o.speed * t, { p, q } = tmp
      p.copy(o.u).multiplyScalar(o.radius * Math.cos(th)).addScaledVector(o.v, o.radius * Math.sin(th)); p.x += at[ai].x
      if (l && l.w > 0 && o.outer >= 0) {
        if (o.outer < l.shared[ai]) {
          const all = l.shared[0] + l.shared[1], k = ai * l.shared[0] + o.outer, tilt = (k * Math.PI) / all, a2 = 1.25 * t + (k * 2 * Math.PI) / all, y = l.wide * Math.sin(a2)
          q.set(l.mid + l.long * Math.cos(a2), y * Math.cos(tilt), y * Math.sin(tilt)); p.lerp(q, l.w)
        } else if (ai === l.giver && o.outer < l.moved) {
          const other = at[1 - ai], r = other.a.radius / 100, a2 = 1.3 * t + o.outer * 2.1, tilt = 0.6 + o.outer * 1.1
          q.set(other.x + r * Math.cos(a2), r * Math.sin(a2) * Math.cos(tilt), r * Math.sin(a2) * Math.sin(tilt)); p.lerp(q, l.w)
        }
      }
      tmp.o.position.copy(p); tmp.o.updateMatrix(); m.setMatrixAt(n++, tmp.o.matrix)
    }))
    m.instanceMatrix.needsUpdate = true
  })
  return (
    <>
      <instancedMesh ref={mesh} args={[undefined, undefined, total]} key={total} frustumCulled={false}><sphereGeometry args={[0.055, 14, 10]} /><meshBasicMaterial toneMapped={false} /></instancedMesh>
      {items.map((it, ai) => <group key={ai} position={[it.x, 0, 0]}>
        {data[ai].rings.map((r, i) => <Line key={i} points={r.points} color={SHELL[r.shell]} lineWidth={1} transparent opacity={r.outer && link && ai === link.giver && link.moved >= it.a.shells.at(-1)! ? 0.4 * (1 - link.w) : 0.4} />)}
      </group>)}
    </>
  )
}

const PER = 56
function CloudAtoms({ items, link }: { items: Placed[]; link?: Link }) {
  const built = useMemo(() => {
    const home: number[] = [], role: number[] = [], owner: number[] = [], color: number[] = [], extra: number[] = [], r = seeded(11), normal = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r())
    items.forEach((it, ai) => {
      const groups = slater(it.a.z), last = groups.filter((g) => g.kind === 'sp').at(-1)!, other = items[1 - ai], far = other ? sample(slater(other.a.z).filter((g) => g.kind === 'sp').at(-1)!, last.electrons * PER, 90 + ai) : null
      groups.forEach((g, gi) => {
        const pts = sample(g, g.electrons * PER, 17 * it.a.z + gi + ai), c = new THREE.Color(SHELL[g.n - 1])
        for (let i = 0; i < pts.length / 3; i++) {
          home.push(pts[3 * i], pts[3 * i + 1], pts[3 * i + 2]); owner.push(ai); color.push(c.r, c.g, c.b)
          // numero dell'elettrone esterno: i primi sono quelli condivisi o ceduti
          const e = g === last ? Math.floor(i / PER) : -1
          role.push(e < 0 ? -1 : e)
          if (far && g === last) extra.push(far[3 * i], far[3 * i + 1], far[3 * i + 2], normal(), normal(), normal()); else extra.push(0, 0, 0, 0, 0, 0)
        }
      })
    })
    return { home, role, owner, extra, color: new Float32Array(color), count: owner.length }
  }, [items.map((i) => i.a.z).join()]) // eslint-disable-line react-hooks/exhaustive-deps
  const geometry = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(built.count * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(built.color, 3)); return g }, [built])
  useEffect(() => () => geometry.dispose(), [geometry])
  const live = useRef({ items, link }); live.current = { items, link }
  useFrame(() => {
    const { items: at, link: l } = live.current, p = geometry.getAttribute('position') as THREE.BufferAttribute, a = p.array as Float32Array, { home, role, owner, extra } = built
    for (let i = 0; i < built.count; i++) {
      const ai = owner[i]; let x = home[3 * i] + at[ai].x, y = home[3 * i + 1], z = home[3 * i + 2]
      if (l && l.w > 0 && role[i] >= 0) {
        let tx = x, ty = y, tz = z, on = false
        if (role[i] < l.shared[ai]) { tx = l.mid + extra[6 * i + 3] * l.long * 0.42; ty = extra[6 * i + 4] * l.wide * 0.8; tz = extra[6 * i + 5] * l.wide * 0.8; on = true }
        else if (ai === l.giver && role[i] < l.moved) { tx = at[1 - ai].x + extra[6 * i]; ty = extra[6 * i + 1]; tz = extra[6 * i + 2]; on = true }
        if (on) { x += (tx - x) * l.w; y += (ty - y) * l.w; z += (tz - z) * l.w }
      }
      a[3 * i] = x; a[3 * i + 1] = y; a[3 * i + 2] = z
    }
    p.needsUpdate = true
  })
  return <points geometry={geometry} frustumCulled={false}><pointsMaterial size={0.085} sizeAttenuation vertexColors transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></points>
}

/** Uno o due atomi, a orbite o a nuvole, con il nucleo e il nome. */
export function Atoms({ items, view, link, bar, text = 1 }: { items: Placed[]; view: View; link?: Link; bar?: [number, number]; /** Ingrandimento delle scritte quando la scena è larga. */ text?: number }) {
  return (
    <>
      {view === 'orbite' ? <OrbitAtoms items={items} link={link} /> : <CloudAtoms items={items} link={link} />}
      {items.map((it, i) => <group key={i} position={[it.x, 0, 0]}><Nucleus a={it.a} />{it.label && <Label3D text={it.label} at={[0, -(it.a.radius / 100) - 0.3 - 0.14 * text, 0]} size={0.34 * text} color="#e9ecef" />}</group>)}
      {bar && <><Line points={[[bar[0] - 0.5, bar[1], 0], [bar[0] + 0.5, bar[1], 0]]} color="#ced4da" lineWidth={2} /><Label3D text="1 Å" at={[bar[0], bar[1] - 0.2 * text, 0]} size={0.26 * text} color="#ced4da" /></>}
    </>
  )
}
