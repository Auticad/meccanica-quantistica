import * as THREE from 'three'

/** Testo per le scene 3D disegnato su canvas: nessun carattere da scaricare, quindi funziona anche senza rete. */
export function labelTexture(text: string, color = '#444') {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 128
  const g = c.getContext('2d')!
  g.font = "500 58px 'Inter', 'Segoe UI', Arial, sans-serif"
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillStyle = color
  g.fillText(text, 128, 66)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}
