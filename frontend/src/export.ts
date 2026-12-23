function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** CSV per Excel in italiano: punto e virgola tra le colonne, virgola decimale, BOM per gli accenti. */
export function saveCsv(name: string, header: string[], columns: ArrayLike<number>[]) {
  const rows = [header.join(';')]
  for (let i = 0; i < columns[0].length; i++) rows.push(columns.map((c) => String(c[i]).replace('.', ',')).join(';'))
  save(new Blob(['\ufeff' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8' }), name + '.csv')
}

/** Immagine del grafico o della scena 3D contenuti nell'elemento, a doppia risoluzione per l'SVG. */
export async function savePng(name: string, box: HTMLElement) {
  const gl = box.querySelector('canvas')
  if (gl) {
    gl.toBlob((b) => b && save(b, name + '.png'))
    return
  }
  const svg = box.querySelector('svg')
  if (!svg) return
  const { width, height } = svg.getBoundingClientRect()
  const copy = svg.cloneNode(true) as SVGSVGElement
  copy.setAttribute('width', String(width))
  copy.setAttribute('height', String(height))
  copy.setAttribute('font-family', 'Segoe UI, Arial, sans-serif')
  const img = new Image()
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(copy))
  await img.decode()
  const c = document.createElement('canvas')
  c.width = width * 2
  c.height = height * 2
  const g = c.getContext('2d')!
  g.fillStyle = '#fff'
  g.fillRect(0, 0, c.width, c.height)
  g.drawImage(img, 0, 0, c.width, c.height)
  c.toBlob((b) => b && save(b, name + '.png'))
}
