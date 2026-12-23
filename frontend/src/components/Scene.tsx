import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import type { ReactNode } from 'react'

/** Scena 3D comune ai laboratori: si ruota trascinando e si ingrandisce con la rotella. Ridisegna solo quando serve. */
export default function Scene({ label, camera, children }: { label: string; camera: [number, number, number]; children: ReactNode }) {
  return (
    <div className="scene" role="img" aria-label={label}>
      <Canvas frameloop="demand" dpr={[1, 2]} camera={{ position: camera, fov: 40, near: 0.1, far: 500 }} gl={{ preserveDrawingBuffer: true, antialias: true }}>
        <color attach="background" args={['#ffffff']} />
        <ambientLight intensity={2.2} />
        <directionalLight position={[6, 14, 8]} intensity={1.6} />
        {children}
        <OrbitControls makeDefault enableDamping={false} />
      </Canvas>
    </div>
  )
}
