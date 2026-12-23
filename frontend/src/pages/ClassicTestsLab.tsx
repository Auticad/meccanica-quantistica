import { useMemo, useRef, useState } from 'react'
import { Downloads, Lab, Slider } from '../components/Controls'
import LineChart, { BLUE } from '../components/LineChart'
import { ARCSEC, deflection, einsteinAdvance, orbitAdvance, ORBITS, SUN_RADIUS, SUN_RG } from '../engine/relativity'
import { saveCsv, savePng } from '../export'
import { num } from '../format'

const sun = (radii: number) => deflection((radii * SUN_RADIUS) / SUN_RG) * ARCSEC

/** Le due verifiche storiche, calcolate con gli integrali esatti e non con le formule approssimate. */
export default function ClassicTestsLab() {
  const [a, setA] = useState(57.9)
  const [e, setE] = useState(0.206)
  const [radii, setRadii] = useState(1)
  const box = useRef<HTMLDivElement>(null)
  const days = 365.256 * (a / 149.598) ** 1.5
  const exact = orbitAdvance(SUN_RG, a * 1e9, e) * ARCSEC
  const century = (exact * 36525) / days
  const curve = useMemo(() => {
    const x = Float64Array.from({ length: 160 }, (_, i) => 1 + (9 * i) / 159)
    return { x, y: x.map(sun) }
  }, [])
  return (
    <Lab
      controls={
        <>
          <h2 className="field-title mb-0">Il tuo pianeta</h2>
          <Slider label="Distanza media dal Sole" unit="milioni di km" value={a} min={10} max={250} step={0.1} onChange={setA} />
          <Slider label="Eccentricità" value={e} min={0} max={0.95} step={0.001} onChange={setE} />
          <h2 className="field-title mb-0">Il tuo raggio di luce</h2>
          <Slider label="Passa a" unit="raggi solari" value={radii} min={1} max={10} step={0.1} onChange={setRadii} />
        </>
      }
    >
      <div className="card">
        <div className="card-header"><h2>Perielio che avanza</h2></div>
        <div className="card-body">
          <dl className="readouts mt-0">
            <div><dt>Il tuo pianeta, per secolo</dt><dd>{num(century, 2)}″</dd></div>
            <div><dt>Per orbita</dt><dd>{num(exact, 4)}″</dd></div>
            <div><dt>Anno</dt><dd>{num(days, 1)} giorni</dd></div>
          </dl>
          <div className="table-responsive mt-3">
            <table className="table table-vcenter mb-0">
              <thead><tr><th>Orbita</th><th className="text-end">Per orbita</th><th className="text-end">Per secolo</th><th className="text-end">Scarto dalla formula di Einstein</th><th>Osservato</th></tr></thead>
              <tbody>
                {ORBITS.map((o) => {
                  const v = orbitAdvance(o.rg, o.a, o.e)
                  return <tr key={o.name}><td>{o.name}</td><td className="text-end">{num(v * ARCSEC, v * ARCSEC > 10 ? 0 : 3)}″</td><td className="text-end">{num((v * ARCSEC * 36525) / o.days, 2)}″</td><td className="text-end">{num((v / einsteinAdvance(o.rg, o.a, o.e) - 1) * 100, 5)}%</td><td>{o.observed || '–'}</td></tr>
                })}
              </tbody>
            </table>
          </div>
          <p className="reading-line">Il perielio di Mercurio avanza di circa 574″ per secolo. Gli altri pianeti ne spiegano 531: i 43 rimasti sono la relatività.</p>
        </div>
      </div>
      <div className="card">
        <div className="card-header"><h2>Luce che sfiora il Sole</h2><span className="now">{num(sun(radii), 3)}″</span></div>
        <div className="card-body">
          <div ref={box}><LineChart title="Deviazione della luce" height={280} xLabel="Distanza minima (raggi solari)" yLabel="Deviazione (″)" xRange={[1, 10]} yRange={[0, 2]} series={[{ name: 'Deviazione', ...curve, color: BLUE }]} marker={{ x: radii, label: 'scelta' }} /></div>
          <p className="reading-line">Al bordo del Sole la relatività prevede {num(sun(1), 2)}″, il doppio di quanto darebbe la gravità di Newton applicata a una particella veloce come la luce.</p>
          <Downloads onCsv={() => saveCsv('deviazione-luce', ['raggi solari', 'secondi d’arco'], [curve.x, curve.y])} onPng={() => savePng('deviazione-luce', box.current!)} />
        </div>
      </div>
    </Lab>
  )
}
