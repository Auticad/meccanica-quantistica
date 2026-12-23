import { useMemo, useRef, useState } from 'react'
import { Choice, Downloads, Lab, Slider } from '../components/Controls'
import LineChart, { BLUE, INK, ORANGE } from '../components/LineChart'
import Sources from '../components/Sources'
import Topics from '../components/Topics'
import { CHEMISTRY } from '../content/foundations'
import { ELEMENTS, element } from '../engine/atoms'
import { A0 } from '../engine/hydrogen'
import { axisDensity, bestExponent, bondEnergy, HARTREE_EV, minimum } from '../engine/molecule'
import { saveCsv, savePng } from '../export'
import { num } from '../format'

const R = Float64Array.from({ length: 200 }, (_, i) => 0.7 + (i / 199) * 7.3)
const SUPER = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const power = (n: number) => [...String(n)].map((c) => SUPER[+c]).join('')
const BLOCKS: Record<string, string> = { s: '#fde3d6', p: '#dcebfc', d: '#fdf1d6', f: '#e3f1e5' }
type Orbitals = 'semplici' | 'adattati'

export default function ChemistryLab() {
  const [distance, setDistance] = useState(2.49)
  const [kind, setKind] = useState<Orbitals>('semplici')
  const [z, setZ] = useState(24)
  const box = useRef<HTMLDivElement>(null)
  const adapted = kind === 'adattati'
  const energy = useMemo(() => {
    const f = (r: number) => (adapted ? bestExponent(r).y : bondEnergy(r, 1))
    return { bond: R.map((r) => f(r) * HARTREE_EV), anti: R.map((r) => bondEnergy(r, -1) * HARTREE_EV), best: minimum(f, 1, 6) }
  }, [adapted])
  const zeta = adapted ? bestExponent(distance).x : 1
  const axis = useMemo(() => {
    const x = Float64Array.from({ length: 500 }, (_, i) => -6 + (12 * i) / 499)
    return { x, bond: x.map((v) => axisDensity(v, distance, 1, zeta)), anti: x.map((v) => axisDensity(v, distance, -1)) }
  }, [distance, zeta])
  const now = (adapted ? bestExponent(distance).y : bondEnergy(distance, 1)) * HARTREE_EV
  const e = element(z)
  return (
    <>
      <Lab
        controls={
          <>
            <Slider label="Distanza tra i protoni" unit="a₀" value={distance} min={1} max={8} step={0.01} onChange={setDistance} />
            <Choice label="Orbitali di partenza" value={kind} options={[['semplici', '1s dell’idrogeno'], ['adattati', '1s che si adattano']]} onChange={setKind} />
            <button type="button" className="link-like" onClick={() => setDistance(Number(energy.best.x.toFixed(2)))}>Vai all’equilibrio</button>
          </>
        }
      >
        <div className="card">
          <div className="card-header"><h2>Un elettrone lega due protoni</h2></div>
          <div className="card-body">
            <div ref={box}><LineChart title="Energia dello ione H2+" height={280} xLabel="Distanza (a₀)" yLabel="Energia (eV)" xRange={[0.7, 8]} yRange={[-3.2, 6]} series={[{ name: 'Legante', x: R, y: energy.bond, color: BLUE, width: 2.5 }, { name: 'Antilegante', x: R, y: energy.anti, color: ORANGE }, { name: 'zero', x: [0.7, 8], y: [0, 0], color: '#bdbdbd', quiet: true, width: 1 }]} marker={{ x: distance, label: 'scelta' }} /></div>
            <LineChart title="Densità lungo l’asse" height={220} xLabel="Posizione sull’asse (a₀)" yLabel="Densità (a₀⁻³)" xRange={[-6, 6]} yRange={[0, 0.5]} series={[{ name: 'Legante', x: axis.x, y: axis.bond, color: BLUE, fill: true }, { name: 'Antilegante', x: axis.x, y: axis.anti, color: ORANGE }]} />
            <dl className="readouts">
              <div><dt>Energia a questa distanza</dt><dd>{num(now, 2)} eV</dd></div>
              <div><dt>Distanza di equilibrio</dt><dd>{num(energy.best.x, 2)} a₀, {num(energy.best.x * A0, 3)} nm</dd></div>
              <div><dt>Energia di legame calcolata</dt><dd>{num(-energy.best.y * HARTREE_EV, 2)} eV</dd></div>
              <div><dt>Soluzione esatta</dt><dd>2,79 eV a 2,00 a₀</dd></div>
            </dl>
            <p className="reading-line">Il legame c’è, ma l’energia di legame calcolata è il {num((1 + (energy.best.y * HARTREE_EV) / 2.79) * 100, 0)}% sotto il valore esatto. Ogni miglioramento la avvicina senza mai superarlo: è il principio variazionale.</p>
            <Sources keys={['h2plus', 'h2methods']} />
            <Downloads onCsv={() => saveCsv('legame-h2', ['distanza (a0)', 'legante (eV)', 'antilegante (eV)'], [R, energy.bond, energy.anti])} onPng={() => savePng('legame-h2', box.current!)} />
          </div>
        </div>
      </Lab>
      <section className="card mt-3">
        <div className="card-header"><h2 className="field-title mb-0">Tavola periodica</h2></div>
        <div className="card-body">
          <div className="element-now" aria-live="polite">
            <span className="element-big">{e.symbol}</span>
            <div>
              <strong>{e.name[0].toUpperCase() + e.name.slice(1)}</strong>, Z = {e.z}
              <div className="config">{e.core && `[${e.core}] `}{e.outer.map((s) => s.name + power(s.electrons)).join(' ')}</div>
              <div className="text-secondary">{e.unpaired === 0 ? 'Nessun elettrone spaiato' : e.unpaired === 1 ? '1 elettrone spaiato' : `${e.unpaired} elettroni spaiati`} nell’atomo isolato{e.exception && <>. <strong className="text-body">Non segue la regola di riempimento</strong></>}</div>
            </div>
            <div className="boxes" aria-hidden="true">
              {e.outer.map((s) => (
                <span key={s.name}>
                  <small>{s.name}</small>
                  {Array.from({ length: 2 * s.l + 1 }, (_, i) => <i key={i}>{(i < s.electrons ? '↑' : '') + (i < s.electrons - (2 * s.l + 1) ? '↓' : '')}</i>)}
                </span>
              ))}
            </div>
          </div>
          <div className="periodic-box"><div className="periodic">
            {ELEMENTS.map((x) => (
              <button key={x.z} type="button" title={x.name} aria-label={`${x.name}, ${x.z}`} aria-pressed={x.z === z} className={x.exception ? 'odd' : ''} style={{ gridColumn: x.column, gridRow: x.row, background: BLOCKS[x.block] }} onClick={() => setZ(x.z)}>
                <small>{x.z}</small>{x.symbol}
              </button>
            ))}
          </div></div>
          <div className="legend mt-3">{Object.entries(BLOCKS).map(([b, c]) => <span key={b}><i style={{ background: c, border: `1px solid ${INK}` }} />blocco {b}</span>)}<span><i className="odd-mark" />eccezione alla regola</span></div>
          <p className="reading-line text-secondary">Oltre Z = 103 le configurazioni sono previsioni. Il conteggio degli elettroni spaiati usa la regola di Hund.</p>
          <Sources keys={['elements', 'f3_19']} />
        </div>
      </section>
      <Topics topics={CHEMISTRY} />
    </>
  )
}
