import { useMemo, useRef, useState } from 'react'
import { Downloads, Lab, Slider } from '../components/Controls'
import LineChart, { BLUE, ORANGE } from '../components/LineChart'
import Topics from '../components/Topics'
import { PHYSICS } from '../content/foundations'
import { fraction, planck, rayleighJeans, SIGMA, WIEN } from '../engine/blackbody'
import { saveCsv, savePng } from '../export'
import { num, percent } from '../format'

const PRESETS = [['Lampadina', 2800], ['Sole', 5772], ['Sirio', 9900]] as const

export default function BlackbodyLab() {
  const [T, setT] = useState(5772)
  const box = useRef<HTMLDivElement>(null)
  const peak = (WIEN / T) * 1e9
  const end = Math.max(1000, 5 * peak)
  const data = useMemo(() => {
    const x = Float64Array.from({ length: 500 }, (_, i) => 20 + ((end - 20) * i) / 499)
    const top = planck(WIEN / T, T)
    return { x, quantum: x.map((l) => planck(l * 1e-9, T) / top), classic: x.map((l) => rayleighJeans(l * 1e-9, T) / top) }
  }, [T, end])
  const power = SIGMA * T ** 4
  return (
    <>
      <Lab
        controls={
          <>
            <Slider label="Temperatura" unit="K" value={T} min={1000} max={12000} step={1} onChange={setT} />
            <div className="examples mt-0">{PRESETS.map(([l, v]) => <button key={l} type="button" className="link-like" onClick={() => setT(v)}>{l}</button>)}</div>
            <p className="text-secondary mb-0">La fisica classica funziona a grandi lunghezze d’onda e poi esplode. Planck la salvò con una sola ipotesi: energia scambiata a pacchetti.</p>
          </>
        }
      >
        <div className="card"><div className="card-body">
          <div ref={box}><LineChart title="Spettro di corpo nero" height={340} xLabel="Lunghezza d’onda (nm)" yLabel="Intensità, picco = 1" xRange={[0, end]} yRange={[0, 1.3]} bands={[{ from: 380, to: 750, label: 'luce visibile' }]} series={[{ name: 'Planck', x: data.x, y: data.quantum, color: BLUE, width: 2.5 }, { name: 'Previsione classica', x: data.x, y: data.classic, color: ORANGE }]} /></div>
          <dl className="readouts">
            <div><dt>Picco</dt><dd>{num(peak, 0)} nm</dd></div>
            <div><dt>Potenza per area</dt><dd>{num(power / 1e6, 2)} MW/m²</dd></div>
            <div><dt>Quota in luce visibile</dt><dd>{percent(fraction(380e-9, 750e-9, T))}</dd></div>
            <div><dt>Quota nell’infrarosso</dt><dd>{percent(fraction(750e-9, 1e-2, T))}</dd></div>
          </dl>
          <Downloads onCsv={() => saveCsv('corpo-nero', ['nm', 'Planck', 'classica'], [data.x, data.quantum, data.classic])} onPng={() => savePng('corpo-nero', box.current!)} />
        </div></div>
      </Lab>
      <Topics topics={PHYSICS} />
    </>
  )
}
