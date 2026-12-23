import { useMemo, useRef, useState } from 'react'
import { Choice, Downloads, Lab, Slider } from '../components/Controls'
import LineChart, { BLUE, INK, ORANGE, type Series } from '../components/LineChart'
import { gamma, muons, satelliteClock, twins } from '../engine/relativity'
import { saveCsv, savePng } from '../export'
import { num, percent } from '../format'

const span = (a: number, b: number, n = 240) => Float64Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)
const EARTH = 6378.137
const CASES = [['gemelli', 'Gemelli'], ['muoni', 'Muoni dall’atmosfera'], ['satelliti', 'Orologi sui satelliti']] as const
type Case = (typeof CASES)[number][0]

export default function ClocksLab() {
  const [kind, setKind] = useState<Case>('gemelli')
  const [beta, setBeta] = useState(0.8)
  const [distance, setDistance] = useState(4)
  const [muBeta, setMuBeta] = useState(0.995)
  const [height, setHeight] = useState(10)
  const [altitude, setAltitude] = useState(20184)
  const box = useRef<HTMLDivElement>(null)

  const chart = useMemo((): { series: Series[]; xLabel: string; yLabel: string; xRange: [number, number]; yRange: [number, number]; marker: { x: number; label: string } } => {
    if (kind === 'gemelli') {
      const x = span(0.2, 0.99)
      const y = Array.from(x, (b) => twins(distance, b))
      return {
        series: [{ name: 'Chi resta', x, y: y.map((v) => v.home), color: BLUE }, { name: 'Chi viaggia', x, y: y.map((v) => v.traveller), color: ORANGE }],
        xLabel: 'Velocità (c)', yLabel: 'Durata del viaggio (anni)', xRange: [0.2, 1], yRange: [0, (2 * distance) / 0.2], marker: { x: beta, label: 'scelta' },
      }
    }
    if (kind === 'muoni') {
      const x = span(0, 20)
      const y = Array.from(x, (h) => muons(h * 1000, muBeta))
      return {
        series: [{ name: 'Con dilatazione del tempo', x, y: y.map((v) => 100 * v.relativistic), color: BLUE }, { name: 'Senza', x, y: y.map((v) => 100 * v.classical), color: ORANGE }],
        xLabel: 'Quota di produzione (km)', yLabel: 'Muoni che arrivano (%)', xRange: [0, 20], yRange: [0, 100], marker: { x: height, label: 'scelta' },
      }
    }
    const x = span(200, 40000)
    const y = Array.from(x, (h) => satelliteClock((EARTH + h) * 1000))
    return {
      series: [
        { name: 'Totale', x, y: y.map((v) => v.total), color: BLUE, width: 2.5 },
        { name: 'Gravità più debole', x, y: y.map((v) => v.gravity), color: ORANGE },
        { name: 'Velocità', x, y: y.map((v) => v.speed), color: INK },
      ],
      xLabel: 'Quota (km)', yLabel: 'Anticipo (µs al giorno)', xRange: [0, 40000], yRange: [-30, 60], marker: { x: altitude, label: 'scelta' },
    }
  }, [kind, distance, muBeta, beta, height, altitude])

  const tw = twins(distance, beta)
  const mu = muons(height * 1000, muBeta)
  const sat = satelliteClock((EARTH + altitude) * 1000)
  return (
    <Lab
      controls={
        <>
          <Choice label="Caso" value={kind} options={CASES} onChange={setKind} />
          {kind === 'gemelli' && <>
            <Slider label="Velocità" unit="c" value={beta} min={0.2} max={0.99} step={0.01} onChange={setBeta} />
            <Slider label="Distanza della meta" unit="anni luce" value={distance} min={1} max={20} step={0.5} onChange={setDistance} />
          </>}
          {kind === 'muoni' && <>
            <Slider label="Velocità" unit="c" value={muBeta} min={0.9} max={0.999} step={0.001} onChange={setMuBeta} />
            <Slider label="Quota" unit="km" value={height} min={1} max={20} step={0.5} onChange={setHeight} />
          </>}
          {kind === 'satelliti' && <>
            <Slider label="Quota" unit="km" value={altitude} min={200} max={40000} step={1} onChange={setAltitude} />
            <div className="examples mt-0">
              {([['Stazione spaziale', 420], ['GPS', 20184], ['Geostazionario', 35786]] as const).map(([l, v]) => <button key={l} type="button" className="link-like" onClick={() => setAltitude(v)}>{l}</button>)}
            </div>
          </>}
        </>
      }
    >
      <div className="card"><div className="card-body">
        <div ref={box}><LineChart title="Orologi a confronto" {...chart} /></div>
        {kind === 'gemelli' && <>
          <dl className="readouts">
            <div><dt>Chi resta invecchia di</dt><dd>{num(tw.home, 2)} anni</dd></div>
            <div><dt>Chi viaggia invecchia di</dt><dd>{num(tw.traveller, 2)} anni</dd></div>
            <div><dt>Differenza</dt><dd>{num(tw.home - tw.traveller, 2)} anni</dd></div>
            <div><dt>Distanza vista in viaggio</dt><dd>{num(distance / gamma(beta), 2)} anni luce</dd></div>
          </dl>
          <p className="reading-line">I due non sono equivalenti: chi viaggia inverte la rotta e cambia sistema di riferimento, chi resta no.</p>
        </>}
        {kind === 'muoni' && <>
          <dl className="readouts">
            <div><dt>Arrivano, secondo la relatività</dt><dd>{percent(mu.relativistic)}</dd></div>
            <div><dt>Arriverebbero senza</dt><dd>{mu.classical < 1e-4 ? (mu.classical * 100).toExponential(1).replace('.', ',').replace('e-', ' · 10⁻').replace(/⁻(\d+)$/, (_, d: string) => '⁻' + [...d].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('')) + '%' : percent(mu.classical, 2)}</dd></div>
            <div><dt>Durata del volo a terra</dt><dd>{num(mu.time * 1e6, 1)} µs</dd></div>
            <div><dt>Quota vista dal muone</dt><dd>{num(height / gamma(muBeta), 2)} km</dd></div>
          </dl>
          <p className="reading-line">Vita media a riposo: 2,197 µs. Il modello ignora la perdita di energia nell’aria.</p>
        </>}
        {kind === 'satelliti' && <>
          <dl className="readouts">
            <div><dt>Anticipo totale</dt><dd>{num(sat.total, 1)} µs al giorno</dd></div>
            <div><dt>Per la gravità</dt><dd>{num(sat.gravity, 1)} µs</dd></div>
            <div><dt>Per la velocità</dt><dd>{num(sat.speed, 1)} µs</dd></div>
            <div><dt>Errore di distanza, se ignorato</dt><dd>{num(Math.abs(sat.total) * 0.299792458, 1)} km al giorno</dd></div>
          </dl>
          <p className="reading-line">In basso vince la velocità e l’orologio ritarda. In alto vince la gravità e anticipa.</p>
        </>}
        <Downloads onCsv={() => saveCsv('orologi-' + kind, [chart.xLabel, ...chart.series.map((s) => s.name)], [chart.series[0].x, ...chart.series.map((s) => s.y)])} onPng={() => savePng('orologi-' + kind, box.current!)} />
      </div></div>
    </Lab>
  )
}
