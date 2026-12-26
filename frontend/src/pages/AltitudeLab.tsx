import { useMemo, useState } from 'react'
import { Choice, Downloads, Lab, Slider } from '../components/Controls'
import LineChart, { BLUE, ORANGE } from '../components/LineChart'
import * as A from '../engine/altitude'
import { saveCsv } from '../export'
import { num } from '../format'
import { sci } from './BlackHoleLabs'
import { Out, si } from './LaserLabs'

const PAIRS: [string, number, number][] = [['Torino e Plateau Rosa', 250, 3500], ['Mare e Monte Bianco', 0, 4806], ['Pianura Padana e Dolomiti', 20, 3343], ['Piano terra e decimo piano', 0, 30], ['Mare ed Everest', 0, 8849]]
const SPANS = { giorno: [A.DAY, 'un giorno'], anno: [A.YEAR, 'un anno'], vita: [80 * A.YEAR, '80 anni'] } as const
const metres = (h: number) => `${num(h, 0)} m`

export default function AltitudeLab() {
  const [low, setLow] = useState(250)
  const [high, setHigh] = useState(3500)
  const [span, setSpan] = useState<keyof typeof SPANS>('giorno')
  const [view, setView] = useState<'montagna' | 'spazio'>('montagna')
  const r = A.rate(low, high), [seconds, words] = SPANS[span], gain = Math.abs(r) * seconds
  const curves = useMemo(() => {
    const near = Array.from({ length: 181 }, (_, i) => i * 50), far = Array.from({ length: 401 }, (_, i) => i * 100)
    return { near, perDay: near.map((h) => A.rate(0, h) * A.DAY * 1e9), far, exact: far.map((h) => A.rate(0, h * 1000) * A.DAY * 1e6), flat: far.map((h) => A.rateFlat(0, h * 1000) * A.DAY * 1e6) }
  }, [])
  const upper = high >= low ? 'in alto' : 'nel primo posto'
  return (
    <Lab controls={<>
      <Slider label="Primo orologio" unit="m" value={low} min={0} max={9000} step={10} onChange={setLow} />
      <Slider label="Secondo orologio" unit="m" value={high} min={0} max={9000} step={10} onChange={setHigh} />
      <Choice label="Dopo quanto tempo" value={span} options={[['giorno', 'un giorno'], ['anno', 'un anno'], ['vita', '80 anni']]} onChange={setSpan} />
      <Choice label="Grafico" value={view} options={[['montagna', 'Fino a 9000 metri'], ['spazio', 'Fino a 40.000 chilometri']]} onChange={setView} />
      <div className="examples mt-0">{PAIRS.map(([name, a, b]) => <button key={name} type="button" className="link-like" onClick={() => { setLow(a); setHigh(b); setView('montagna') }}>{name}</button>)}</div>
    </>}>
      <section className="card"><div className="card-body">
        {view === 'montagna'
          ? <LineChart title="Anticipo rispetto al livello del mare" height={320} xLabel="quota (m)" yLabel="nanosecondi al giorno" xRange={[0, 9000]} yRange={[0, 90]} series={[{ name: 'anticipo', x: curves.near, y: curves.perDay, color: BLUE, width: 2.6 }]} marker={{ x: high, label: metres(high) }} bands={low !== high ? [{ from: Math.min(low, high), to: Math.max(low, high), label: '' }] : []} />
          : <LineChart title="Anticipo di un orologio fermo in quota" height={320} xLabel="quota (km)" yLabel="microsecondi al giorno" xRange={[0, 40000]} yRange={[0, 100]} series={[{ name: 'formula completa', x: curves.far, y: curves.exact, color: BLUE, width: 2.6 }, { name: 'gh/c², gravità costante', x: curves.far, y: curves.flat, color: ORANGE }]} />}
        <Out list={[[`Differenza dopo ${words}`, si(gain, 's')], ['Differenza relativa', sci(Math.abs(r))], ['Dislivello', metres(Math.abs(high - low))], ['Stesso effetto della velocità', `${num(Math.sqrt(2 * A.G0 * Math.abs(high - low)), 0)} m/s`]]} />
        <p className="reading-line">{high === low ? 'Alla stessa quota i due orologi restano d’accordo.' : view === 'spazio' ? 'In montagna le due curve coincidono. Lontano dalla Terra la gravità si indebolisce, e l’anticipo tende a un massimo di circa 60 microsecondi al giorno.' : `L’orologio ${upper} è avanti di ${si(gain, 's')}. ${Math.abs(r) > 1e-13 ? 'Un buon orologio al cesio lo vede in pochi giorni.' : Math.abs(r) > 1e-16 ? 'Serve un orologio atomico di laboratorio.' : 'Serve un orologio ottico.'}`}</p>
        <Downloads onCsv={() => (view === 'montagna' ? saveCsv('tempo-e-quota', ['quota (m)', 'anticipo (ns al giorno)'], [curves.near, curves.perDay]) : saveCsv('tempo-e-quota', ['quota (km)', 'formula completa (us al giorno)', 'gh/c2 (us al giorno)'], [curves.far, curves.exact, curves.flat]))} />
      </div></section>
    </Lab>
  )
}
