import { useEffect, useId, useRef, useState, type PointerEvent } from 'react'
import { tick } from '../format'

export const BLUE = '#257de0'
export const ORANGE = '#f47230'
export const INK = '#666666'

export interface Series {
  name: string
  x: ArrayLike<number>
  y: ArrayLike<number>
  color: string
  width?: number
  fill?: boolean
  /** Fuori dal riquadro dei valori: linee di sfondo. */
  quiet?: boolean
  /** Disegna ogni punto, senza diradarli: serve quando i dati hanno picchi isolati. */
  spikes?: boolean
}

interface Props {
  title: string
  series: Series[]
  xLabel: string
  yLabel: string
  xRange: [number, number]
  yRange: [number, number]
  height?: number
  bands?: { from: number; to: number; label: string }[]
  marker?: { x: number; label: string }
  labels?: { y: number; text: string; on: boolean }[]
}

const M = { l: 58, r: 16, t: 14, b: 42 }

function ticks([a, b]: [number, number], count: number): number[] {
  const raw = (b - a) / count
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => s >= raw)!
  const out = []
  for (let i = Math.ceil(a / step - 1e-9); i * step <= b + step * 1e-9; i++) out.push(i * step)
  return out
}

/** Indice del punto con ascissa più vicina, per ascisse crescenti. */
function nearest(x: ArrayLike<number>, v: number): number {
  let [lo, hi] = [0, x.length - 1]
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (x[m] < v) lo = m; else hi = m }
  return v - x[lo] < x[hi] - v ? lo : hi
}

/** Grafico a linee in SVG, con lettura dei valori al passaggio del puntatore. */
export default function LineChart({ title, series, xLabel, yLabel, xRange, yRange, height = 360, bands = [], marker, labels = [] }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const clip = useId()
  const [w, setW] = useState(720)
  const [hover, setHover] = useState<number | null>(null)
  useEffect(() => {
    const o = new ResizeObserver(([e]) => setW(Math.max(280, e.contentRect.width)))
    o.observe(box.current!)
    return () => o.disconnect()
  }, [])
  const right = labels.length ? 52 : M.r
  const px = (v: number) => M.l + ((v - xRange[0]) / (xRange[1] - xRange[0])) * (w - M.l - right)
  const py = (v: number) => M.t + ((yRange[1] - v) / (yRange[1] - yRange[0])) * (height - M.t - M.b)
  // le parti fuori scala escono dal riquadro, dove vengono tagliate
  const clampY = (v: number) => Math.max(-9999, Math.min(9999, py(v)))
  const path = (s: Series) => {
    const every = s.spikes ? 1 : Math.max(1, Math.floor(s.x.length / 1400))
    let d = ''
    for (let i = 0; i < s.x.length; i += every) {
      if (s.x[i] < xRange[0] || s.x[i] > xRange[1]) continue
      d += (d ? 'L' : 'M') + px(s.x[i]).toFixed(1) + ' ' + clampY(s.y[i]).toFixed(1)
    }
    return d
  }
  const area = (d: string) => {
    const pts = d.slice(1).split('L')
    if (pts.length < 2) return ''
    return `${d}L${pts.at(-1)!.split(' ')[0]} ${py(Math.max(0, yRange[0]))}L${pts[0].split(' ')[0]} ${py(Math.max(0, yRange[0]))}Z`
  }
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const v = xRange[0] + ((e.clientX - e.currentTarget.getBoundingClientRect().left - M.l) / (w - M.l - right)) * (xRange[1] - xRange[0])
    setHover(v < xRange[0] || v > xRange[1] ? null : v)
  }
  const named = series.filter((s) => !s.quiet)
  const at = hover === null ? [] : named.map((s) => { const i = nearest(s.x, hover); return { s, x: s.x[i], y: s.y[i] } })
  return (
    <div className="chart">
      {named.length > 1 && (
        <div className="legend">{named.map((s) => <span key={s.name}><i style={{ background: s.color }} />{s.name}</span>)}</div>
      )}
      <div ref={box} className="chart-box">
        <svg width={w} height={height} role="img" aria-label={title} onPointerMove={move} onPointerLeave={() => setHover(null)}>
          <defs><clipPath id={clip}><rect x={M.l} y={M.t - 2} width={Math.max(0, w - M.l - right)} height={height - M.t - M.b + 4} /></clipPath></defs>
          {bands.map((b) => (
            <g key={b.label + b.from}>
              <rect x={px(b.from)} y={M.t} width={Math.max(1.5, px(b.to) - px(b.from))} height={height - M.t - M.b} fill="#e4e4e4" />
              <text x={px(b.to) + 5} y={M.t + 11} fontSize="12" fill={INK} stroke="#fff" strokeWidth="4" paintOrder="stroke">{b.label}</text>
            </g>
          ))}
          {ticks(yRange, 5).map((t) => (
            <g key={t}><line x1={M.l} x2={w - right} y1={py(t)} y2={py(t)} stroke="#ececec" /><text x={M.l - 7} y={py(t) + 4} fontSize="12" fill={INK} textAnchor="end">{tick(t)}</text></g>
          ))}
          {ticks(xRange, Math.max(3, Math.floor(w / 100))).map((t) => (
            <text key={t} x={px(t)} y={height - M.b + 17} fontSize="12" fill={INK} textAnchor="middle">{tick(t)}</text>
          ))}
          <line x1={M.l} x2={w - right} y1={height - M.b} y2={height - M.b} stroke="#bdbdbd" />
          <text x={(M.l + w - right) / 2} y={height - 6} fontSize="12.5" fill={INK} textAnchor="middle">{xLabel}</text>
          <text transform={`translate(13 ${(height - M.b + M.t) / 2}) rotate(-90)`} fontSize="12.5" fill={INK} textAnchor="middle">{yLabel}</text>
          <g clipPath={`url(#${clip})`}>{series.map((s) => {
            const d = path(s)
            return (
              <g key={s.name}>
                {s.fill && <path d={area(d)} fill={s.color} opacity="0.15" />}
                <path d={d} fill="none" stroke={s.color} strokeWidth={s.width ?? 2} strokeLinejoin="round" />
              </g>
            )
          })}</g>
          {labels.filter((l) => l.y >= yRange[0] && l.y <= yRange[1]).map((l) => (
            <text key={l.text} x={w - right + 5} y={py(l.y) + 4} fontSize="12" fontWeight={l.on ? 600 : 400} fill={l.on ? '#191919' : INK}>{l.text}</text>
          ))}
          {marker && marker.x >= xRange[0] && marker.x <= xRange[1] && (
            <g><line x1={px(marker.x)} x2={px(marker.x)} y1={M.t} y2={height - M.b} stroke="#191919" strokeDasharray="4 3" /><text x={px(marker.x) + (px(marker.x) > w - 90 ? -5 : 5)} y={M.t + 11} textAnchor={px(marker.x) > w - 90 ? 'end' : 'start'} fontSize="12" fill="#191919" stroke="#fff" strokeWidth="4" paintOrder="stroke">{marker.label}</text></g>
          )}
          {at.length > 0 && <line x1={px(at[0].x)} x2={px(at[0].x)} y1={M.t} y2={height - M.b} stroke="#9a9a9a" />}
          {at.map(({ s, x, y }) => y >= yRange[0] && y <= yRange[1] && <circle key={s.name} cx={px(x)} cy={py(y)} r="4" fill={s.color} stroke="#fff" strokeWidth="2" />)}
        </svg>
        {at.length > 0 && (
          <div className="tip" style={px(at[0].x) > w / 2 ? { right: w - px(at[0].x) + 10 } : { left: px(at[0].x) + 10 }}>
            <div>{xLabel.split(' (')[0]} = {tick(at[0].x)}</div>
            {at.map(({ s, y }) => <div key={s.name}><i style={{ background: s.color }} />{s.name}: <strong>{tick(y)}</strong></div>)}
          </div>
        )}
      </div>
    </div>
  )
}
