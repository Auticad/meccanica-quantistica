import { Line } from '@react-three/drei'
import * as THREE from 'three'
import Label3D from './Label3D'
import Scene from './Scene'

type V3 = [number, number, number]
/** Assi di Bloch nella scena: x verso chi guarda, y a destra, z in alto. */
export const toScene = ([x, y, z]: V3, r = 1): V3 => [y * r, z * r, x * r]

const circle = (f: (a: number) => V3): V3[] => Array.from({ length: 97 }, (_, i) => f((i / 96) * 2 * Math.PI))
const RINGS = [circle((a) => [Math.cos(a), 0, Math.sin(a)]), circle((a) => [Math.cos(a), Math.sin(a), 0]), circle((a) => [0, Math.cos(a), Math.sin(a)])]
const POLES: [string, V3][] = [['|0⟩', [0, 0, 1.2]], ['|1⟩', [0, 0, -1.2]], ['|+⟩', [1.25, 0, 0]], ['|−⟩', [-1.25, 0, 0]], ['|i⟩', [0, 1.25, 0]], ['|−i⟩', [0, -1.25, 0]]]

/** Freccia dal centro, in coordinate di Bloch. */
export function Arrow({ vector, color = '#257de0' }: { vector: V3; color?: string }) {
  const dir = new THREE.Vector3(...toScene(vector))
  const len = dir.length()
  if (len < 0.02) return <mesh><sphereGeometry args={[0.045, 24, 16]} /><meshStandardMaterial color={color} /></mesh>
  const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize())
  const head = Math.min(0.14, len)
  return (
    <group quaternion={turn}>
      <mesh position={[0, (len - head) / 2, 0]}><cylinderGeometry args={[0.022, 0.022, len - head, 16]} /><meshStandardMaterial color={color} /></mesh>
      <mesh position={[0, len - head / 2, 0]}><coneGeometry args={[0.065, head, 24]} /><meshStandardMaterial color={color} /></mesh>
    </group>
  )
}

/** Sfera con cerchi e assi, senza frecce. Le etichette minime sono solo i due poli. */
export function BlochFrame({ poles = 'tutti' }: { poles?: 'tutti' | 'z' }) {
  return (
    <>
      <mesh><sphereGeometry args={[1, 48, 32]} /><meshStandardMaterial color="#cce3fd" transparent opacity={0.22} depthWrite={false} /></mesh>
      {RINGS.map((points, i) => <Line key={i} points={points} color="#9aa7b5" lineWidth={1} />)}
      {([[0, 0, 1], [0, 1, 0], [1, 0, 0]] as V3[]).map((a) => <Line key={a.join()} points={[a.map((v) => -v) as V3, a]} color="#c4ccd5" lineWidth={1} />)}
      {POLES.slice(0, poles === 'z' ? 2 : 6).map(([t, p]) => <Label3D key={t} text={t} at={toScene(p)} size={0.3} />)}
    </>
  )
}

export default function BlochSphere({ vector }: { vector: V3 }) {
  return (
    <Scene label={`Sfera di Bloch, vettore (${vector.map((v) => v.toFixed(2)).join('; ')})`} camera={[1.6, 1.3, 3.4]}>
      <BlochFrame />
      <Arrow vector={vector} />
    </Scene>
  )
}
