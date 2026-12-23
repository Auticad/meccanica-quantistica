import { Html, Line, OrbitControls } from '@react-three/drei'
import { Canvas, useThree, type ThreeEvent } from '@react-three/fiber'
import { forceCenter, forceLink, forceManyBody, forceSimulation } from 'd3-force-3d'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import type { MapData, MapNode } from '../types'

export type Layer = 'somiglianza' | 'legami'
export const isPerson = (n: MapNode) => n.type === 'SCIENZIATO'

interface Props {
  data: MapData
  nodes: MapNode[]
  layer: Layer
  neighbours: number
  selected: string | null
  color: (n: MapNode) => string
  onSelect: (id: string | null) => void
}

type P3 = [number, number, number]

/** Una breve simulazione avvicina i punti simili, o quelli collegati finché mancano gli embedding, e stacca i sovrapposti. */
function layout(data: MapData, visible: MapNode[]): Map<string, P3> {
  const nodes = visible.map((n) => ({ id: n.id, x: n.x * 90, y: n.y * 90, z: n.z * 90 }))
  const index = new Map(nodes.map((n, i) => [n.id, i]))
  const edges = data.semantic ? data.similar.map((e) => [e.a, e.b, e.similarity] as const) : data.links.map((e) => [e.from, e.to, 0.6] as const)
  const links = edges.filter(([a, b]) => index.has(a) && index.has(b)).map(([a, b, sim]) => ({ source: index.get(a)!, target: index.get(b)!, sim }))
  const sim = forceSimulation(nodes, 3)
    .force('link', forceLink(links).distance((l: { sim: number }) => 25 + 90 * (1 - l.sim)).strength(0.06))
    .force('charge', forceManyBody().strength(-140))
    .force('center', forceCenter(0, 0, 0))
    .stop()
  for (let i = 0; i < 220; i++) sim.tick()
  // si centra e si porta a una misura fissa, cosi' la mappa riempie sempre il riquadro
  const mid = (k: 'x' | 'y' | 'z') => nodes.reduce((t, n) => t + n[k], 0) / nodes.length
  const [cx, cy, cz] = [mid('x'), mid('y'), mid('z')]
  const far = nodes.map((n) => Math.hypot(n.x - cx, n.y - cy, n.z - cz)).sort((a, b) => a - b)
  const r = 88 / Math.max(1e-6, far[Math.floor(far.length * 0.9)])
  return new Map(nodes.map((n) => [n.id, [(n.x - cx) * r, (n.y - cy) * r, (n.z - cz) * r]]))
}

function Focus({ target }: { target: P3 | null }) {
  const controls = useThree((s) => s.controls) as { target: THREE.Vector3; update: () => void } | null
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    if (!controls) return
    controls.target.set(...(target ?? [0, 0, 0]))
    controls.update()
    invalidate()
  }, [target, controls, invalidate])
  return null
}

export default function Map3D({ data, nodes, layer, neighbours, selected, color, onSelect }: Props) {
  const labels = useRef<HTMLDivElement>(null)
  const pos = useMemo(() => layout(data, nodes), [data, nodes])
  const visible = useMemo(() => new Set(nodes.map((n) => n.id)), [nodes])

  const lines = useMemo(() => {
    if (layer === 'legami') return data.links.filter((h) => visible.has(h.from) && visible.has(h.to)).map((h) => ({ a: h.from, b: h.to, w: 1.6 }))
    if (!selected) return []
    return data.similar.filter((s) => s.a === selected && visible.has(s.a) && visible.has(s.b)).slice(0, neighbours).map((s) => ({ a: s.a, b: s.b, w: 1 + 3 * s.similarity }))
  }, [data, layer, neighbours, selected, visible])
  const near = useMemo(() => {
    const s = new Set<string>()
    if (selected) lines.forEach((l) => { if (l.a === selected) s.add(l.b); if (l.b === selected) s.add(l.a) })
    return s
  }, [lines, selected])
  const target = selected ? (pos.get(selected) ?? null) : null

  return (
    <>
      {/* si ridisegna solo quando serve: a mappa ferma la scheda grafica riposa */}
      <Canvas frameloop="demand" camera={{ position: [40, 30, 205], fov: 50, near: 1, far: 2000 }} dpr={[1, 2]} onPointerMissed={() => onSelect(null)}>
        <color attach="background" args={['#ffffff']} />
        <ambientLight intensity={1.7} />
        <directionalLight position={[120, 160, 200]} intensity={1.5} />
        <OrbitControls makeDefault enableDamping={false} minDistance={40} maxDistance={500} />
        <Focus target={target} />
        {lines.map((l, i) => {
          const strong = !selected || l.a === selected || l.b === selected
          return <Line key={i} points={[pos.get(l.a)!, pos.get(l.b)!]} color={layer === 'legami' ? '#7b8794' : '#257de0'} lineWidth={l.w} transparent opacity={strong ? 0.8 : 0.12} />
        })}
        {nodes.map((n) => {
          const on = n.id === selected
          const faded = selected !== null && !on && !near.has(n.id)
          const size = (isPerson(n) ? 3 : 2) * (on ? 1.6 : 1)
          return (
            <group key={n.id} position={pos.get(n.id)}>
              <mesh onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelect(n.id) }}>
                {isPerson(n) ? <sphereGeometry args={[size, 20, 20]} /> : <octahedronGeometry args={[size * 1.2]} />}
                <meshStandardMaterial color={faded ? '#dfe5ec' : color(n)} roughness={0.5} />
              </mesh>
              {(on || near.has(n.id) || (!selected && isPerson(n))) && (
                <Html portal={labels as RefObject<HTMLElement>} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
                  <div className={'map-label' + (on ? ' on' : '')}>{n.name}</div>
                </Html>
              )}
            </group>
          )
        })}
      </Canvas>
      <div ref={labels} className="map-labels" />
    </>
  )
}
