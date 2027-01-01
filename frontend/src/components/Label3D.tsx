import { useMemo } from 'react'
import { labelTexture } from './labelTexture'

export default function Label3D({ text, at, size = 0.42, color }: { text: string; at: [number, number, number]; size?: number; color?: string }) {
  const map = useMemo(() => labelTexture(text, color), [text, color])
  return <sprite position={at} scale={[size * 2, size, 1]} renderOrder={5}><spriteMaterial map={map} transparent depthTest={false} /></sprite>
}
