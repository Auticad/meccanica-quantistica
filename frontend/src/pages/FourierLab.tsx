import { useMemo, useRef, useState } from 'react'
import { Choice, Downloads, Lab, Slider } from '../components/Controls'
import LineChart, { BLUE, INK } from '../components/LineChart'
import Topics from '../components/Topics'
import { MATHS } from '../content/foundations'
import { captured, coefficient, partial, target, type Wave } from '../engine/fourier'
import { saveCsv, savePng } from '../export'
import { percent } from '../format'

const X = Float64Array.from({ length: 1201 }, (_, i) => -2 * Math.PI + (i / 1200) * 4 * Math.PI)
const WAVES = [['quadra', 'Quadra'], ['triangolare', 'Triangolare'], ['dente', 'A dente di sega']] as const

export default function FourierLab() {
  const [wave, setWave] = useState<Wave>('quadra')
  const [terms, setTerms] = useState(5)
  const box = useRef<HTMLDivElement>(null)
  const goal = useMemo(() => X.map((x) => target(wave, x)), [wave])
  const sum = useMemo(() => X.map((x) => partial(wave, terms, x)), [wave, terms])
  const bars = useMemo(() => {
    const x: number[] = [], y: number[] = []
    for (let k = 1; k <= 40; k++) { x.push(k - 0.3, k - 0.3, k + 0.3, k + 0.3); const v = k <= terms ? Math.abs(coefficient(wave, k)) : 0; y.push(0, v, v, 0) }
    return { x, y }
  }, [wave, terms])
  return (
    <>
      <Lab
        controls={
          <>
            <Choice label="Onda da ricostruire" value={wave} options={WAVES} onChange={setWave} />
            <Slider label="Armoniche" value={terms} min={1} max={40} step={1} onChange={setTerms} />
            <p className="text-secondary mb-0">Aggiungi armoniche e guarda gli spigoli: l’onda quadra conserva sempre un picco accanto al salto. È il fenomeno di Gibbs.</p>
          </>
        }
      >
        <div className="card"><div className="card-body">
          <div ref={box}><LineChart title="Serie di Fourier" height={300} xLabel="Posizione (rad)" yLabel="Ampiezza" xRange={[-2 * Math.PI, 2 * Math.PI]} yRange={[-1.4, 1.4]} series={[{ name: 'Onda cercata', x: X, y: goal, color: INK, width: 1.5 }, { name: 'Somma delle armoniche', x: X, y: sum, color: BLUE }]} /></div>
          <LineChart title="Ampiezza delle armoniche" height={190} xLabel="Armonica" yLabel="Ampiezza" xRange={[0, 41]} yRange={[0, 1.4]} series={[{ name: 'Ampiezza', ...bars, color: BLUE, fill: true, width: 1, spikes: true }]} />
          <p className="reading-line">Energia già raccolta: <strong>{percent(captured(wave, terms), 2)}</strong>. Gli spigoli chiedono frequenze alte.</p>
          <Downloads onCsv={() => saveCsv('fourier-' + wave, ['x', 'onda', 'somma'], [X, goal, sum])} onPng={() => savePng('fourier-' + wave, box.current!)} />
        </div></div>
      </Lab>
      <Topics topics={MATHS} />
    </>
  )
}
