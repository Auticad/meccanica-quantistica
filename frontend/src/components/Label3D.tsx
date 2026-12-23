import { useMemo } from 'react'
import { labelTexture } from './labelTexture'

export default function Label3D({ text, at, size = 0.42 }: { text: string; at: [number, number, number]; size?: number }) {
  const map = useMemo(() => labelTexture(text), [text])
  return <sprite position={at} scale={[size * 2, size, 1]} renderOrder={5}><spriteMaterial map={map} transparent depthTest={false} /></sprite>
}
