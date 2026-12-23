import { useRef, useState } from 'react'
import { Downloads, Lab, Slider } from '../components/Controls'
import { boost, gamma, interval } from '../engine/relativity'
import { savePng } from '../export'
import { num, tick } from '../format'

const R = 5
const S = 520
const at = (v: number) => S / 2 + (v / R) * (S / 2 - 24)
const p = (x: number, t: number) => `${at(x).toFixed(1)},${at(-t).toFixed(1)}`

/** Diagramma di Minkowski: gli assi del secondo osservatore si chiudono a forbice verso la luce. */
export default function MinkowskiLab() {
  const [beta, setBeta] = useState(0.5)
  const [t, setT] = useState(1.5)
  const [x, setX] = useState(3)
  const box = useRef<HTMLDivElement>(null)
  const there = boost({ t, x }, beta)
  const s2 = interval({ t, x })
  const kind = Math.abs(s2) < 1e-9 ? 'luce' : s2 > 0 ? 'tempo' : 'spazio'
  const order = (v: number) => (Math.abs(v) < 0.005 ? 'nello stesso istante' : v > 0 ? 'B dopo A' : 'B prima di A')
  const g = gamma(beta)
  // linee t' = k e x' = k nel piano (x, t)
  const line = (k: number, time: boolean) => {
    const ends = [-14, 14].map((s) => (time ? { t: g * (k + beta * s), x: g * (s + beta * k) } : { t: g * (s + beta * k), x: g * (k + beta * s) }))
    return `M${p(ends[0].x, ends[0].t)}L${p(ends[1].x, ends[1].t)}`
  }
  const grid = [-4, -3, -2, -1, 1, 2, 3, 4]
  return (
    <Lab
      controls={
        <>
          <Slider label="Velocità del secondo osservatore" unit="c" value={beta} min={-0.95} max={0.95} step={0.01} onChange={setBeta} />
          <Slider label="Evento B: posizione" unit="anni luce" value={x} min={-4.5} max={4.5} step={0.1} onChange={setX} />
          <Slider label="Evento B: istante" unit="anni" value={t} min={-4.5} max={4.5} step={0.1} onChange={setT} />
          <p className="text-secondary mb-0">L’evento A è al centro. Muovi la velocità e guarda se l’ordine tra A e B cambia.</p>
        </>
      }
    >
      <div className="card"><div className="card-body">
        <div ref={box} className="minkowski">
          <svg viewBox={`0 0 ${S} ${S}`} role="img" aria-label={`Diagramma di Minkowski, B a x ${tick(x)} e t ${tick(t)}, secondo osservatore a ${tick(beta)} c`}>
            <defs><clipPath id="area"><rect x="24" y="24" width={S - 48} height={S - 48} /></clipPath></defs>
            <g clipPath="url(#area)">
              <path d={`M${p(0, 0)}L${p(-R, R)}L${p(R, R)}Z M${p(0, 0)}L${p(-R, -R)}L${p(R, -R)}Z`} fill="#fdf1d6" />
              {grid.map((k) => <g key={k} stroke="#e6e6e6"><path d={`M${p(-R, k)}L${p(R, k)}`} /><path d={`M${p(k, -R)}L${p(k, R)}`} /></g>)}
              {grid.map((k) => <g key={k} stroke="#257de0" opacity="0.28"><path d={line(k, true)} /><path d={line(k, false)} /></g>)}
              <path d={`M${p(-R, -R)}L${p(R, R)}M${p(-R, R)}L${p(R, -R)}`} stroke="#e0a21b" strokeWidth="2" />
              <path d={`M${p(-R, 0)}L${p(R, 0)}M${p(0, -R)}L${p(0, R)}`} stroke="#191919" strokeWidth="1.6" />
              <path d={line(0, true) + line(0, false)} stroke="#257de0" strokeWidth="2.2" />
              <path d={line(there.t, true)} stroke="#f47230" strokeWidth="1.8" strokeDasharray="6 4" />
            </g>
            {[['A', 0, 0], ['B', x, t]].map(([name, ex, et]) => (
              <g key={name}>
                <circle cx={at(ex as number)} cy={at(-(et as number))} r="6" fill="#f47230" stroke="#fff" strokeWidth="2" />
                <text x={at(ex as number) + 10} y={at(-(et as number)) - 8} fontSize="17" fontWeight="600" fill="#191919" stroke="#fff" strokeWidth="4" paintOrder="stroke">{name}</text>
              </g>
            ))}
            <text x={at(0) + 8} y="17" fontSize="14" fill="#191919">tempo</text>
            <text x={S - 4} y={at(0) + 18} fontSize="14" fill="#191919" textAnchor="end">spazio</text>
          </svg>
        </div>
        <div className="legend justify-content-center"><span><i style={{ background: '#191919' }} />Primo osservatore</span><span><i style={{ background: '#257de0' }} />Secondo osservatore</span><span><i style={{ background: '#e0a21b' }} />Luce</span><span><i style={{ background: '#f47230' }} />Istanti di B per il secondo</span></div>
        <dl className="readouts">
          <div><dt>Primo osservatore</dt><dd>{order(t)}</dd></div>
          <div><dt>Secondo osservatore</dt><dd>{order(there.t)}</dd></div>
          <div><dt>B per il secondo</dt><dd>x′ {num(there.x, 2)}, t′ {num(there.t, 2)}</dd></div>
          <div><dt>Intervallo, uguale per tutti</dt><dd>{num(s2, 2)}</dd></div>
          <div><dt>Fattore γ</dt><dd>{num(g, 3)}</dd></div>
        </dl>
        <p className="reading-line">
          {kind === 'spazio' && <>Separazione di tipo <strong>spazio</strong>: distanza minima {num(Math.sqrt(-s2), 2)} anni luce. Nessun segnale può andare da A a B e l’ordine dipende da chi guarda.</>}
          {kind === 'tempo' && <>Separazione di tipo <strong>tempo</strong>: un orologio che va da A a B segna {num(Math.sqrt(s2), 2)} anni. L’ordine è lo stesso per tutti.</>}
          {kind === 'luce' && <>Separazione di tipo <strong>luce</strong>: A e B sono uniti da un raggio di luce, per qualunque osservatore.</>}
        </p>
        <Downloads onPng={() => savePng('minkowski', box.current!)} />
      </div></div>
    </Lab>
  )
}
