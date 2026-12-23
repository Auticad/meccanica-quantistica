import { useMemo, useRef, useState } from 'react'
import { Choice, Downloads, Lab, Slider } from '../components/Controls'
import LineChart, { BLUE, INK, type Series } from '../components/LineChart'
import { kinetic } from '../engine/constants'
import { functionNames, parseExpression } from '../engine/expression'
import { finiteWellLevels, oscillator, oscillatorLevels, wellLevels } from '../engine/potentials'
import { mean, solveStationary, type Solution } from '../engine/stationary'
import { saveCsv, savePng } from '../export'
import { num, percent } from '../format'

const KINDS = [['finita', 'Buca finita'], ['infinita', 'Buca infinita'], ['oscillatore', 'Oscillatore armonico'], ['doppia', 'Doppia buca'], ['libera', 'Formula scritta da te']] as const
type Kind = (typeof KINDS)[number][0]
const K = kinetic()

interface Result { sol: Solution; exact: number[] | null; top: number; first: number; potential: (x: number) => number }

export default function LevelsLab() {
  const [kind, setKind] = useState<Kind>('finita')
  const [L, setL] = useState(2)
  const [V0, setV0] = useState(3)
  const [hw, setHw] = useState(0.5)
  const [gap, setGap] = useState(1)
  const [hill, setHill] = useState(0.6)
  const [formula, setFormula] = useState('2*x^2 + 0.8*sin(3*x)')
  const [half, setHalf] = useState(3)
  const [selected, setSelected] = useState(0)
  const [squared, setSquared] = useState(false)
  const chart = useRef<HTMLDivElement>(null)

  const result = useMemo((): Result | string => {
    try {
      if (kind === 'infinita') {
        const sol = solveStationary(() => 0, -L / 2, L / 2, K, 6)
        return { sol, exact: wellLevels(L, K, 6), top: sol.states[5].energy * 1.15, first: 1, potential: () => 0 }
      }
      if (kind === 'finita') {
        const exact = finiteWellLevels(L, V0, K).slice(0, 8)
        const reach = L / 2 + Math.min(12, 8 / Math.sqrt((V0 - exact.at(-1)!) / K))
        const potential = (x: number) => (Math.abs(x) < L / 2 ? 0 : V0)
        return { sol: solveStationary(potential, -reach, reach, K, exact.length, 4800), exact, top: V0 * 1.2, first: 1, potential }
      }
      if (kind === 'oscillatore') {
        const reach = Math.sqrt((2 * K) / hw) * 6.5
        const potential = oscillator(hw, K)
        return { sol: solveStationary(potential, -reach, reach, K, 6), exact: oscillatorLevels(hw, 6), top: hw * 7, first: 0, potential }
      }
      const f = kind === 'doppia' ? (x: number) => hill * ((x / gap) ** 2 - 1) ** 2 : parseExpression(formula)
      const reach = kind === 'doppia' ? gap * 1.6 + 1.6 : half
      const sol = solveStationary(f, -reach, reach, K, 6)
      const low = Math.min(...sol.v)
      return { sol, exact: null, top: sol.states[5].energy + 0.2 * (sol.states[5].energy - low), first: 0, potential: f }
    } catch (e) {
      return (e as Error).message
    }
  }, [kind, L, V0, hw, gap, hill, formula, half])

  const bad = typeof result === 'string'
  return (
    <Lab controls={<>
      <Choice label="Potenziale" value={kind} options={KINDS} onChange={(k) => { setKind(k); setSelected(0) }} />
      {(kind === 'finita' || kind === 'infinita') && <Slider label="Larghezza" unit="nm" value={L} min={0.5} max={5} step={0.1} onChange={setL} />}
      {kind === 'finita' && <Slider label="Profondità" unit="eV" value={V0} min={0.5} max={10} step={0.5} onChange={setV0} />}
      {kind === 'oscillatore' && <Slider label="Quanto di energia ħω" unit="eV" value={hw} min={0.1} max={2} step={0.1} onChange={setHw} />}
      {kind === 'doppia' && <><Slider label="Distanza dei minimi dal centro" unit="nm" value={gap} min={0.6} max={2} step={0.1} onChange={setGap} /><Slider label="Altezza del rilievo centrale" unit="eV" value={hill} min={0.2} max={4} step={0.2} onChange={setHill} /></>}
      {kind === 'libera' && (
        <div>
          <label className="form-label mb-1" htmlFor="formula">V(x) in eV, con x in nm</label>
          <input id="formula" className={'form-control font-monospace' + (bad ? ' is-invalid' : '')} value={formula} maxLength={200} spellCheck={false} aria-describedby="formula-aiuto" onChange={(e) => setFormula(e.target.value)} />
          <div id="formula-aiuto" className={bad ? 'invalid-feedback d-block' : 'form-hint mt-1'} role={bad ? 'alert' : undefined}>{bad ? result : `Operatori + − * / ^ e funzioni ${functionNames.join(', ')}.`}</div>
          <div className="mt-3"><Slider label="Metà del dominio" unit="nm" value={half} min={1} max={10} step={0.5} onChange={setHalf} /></div>
        </div>
      )}
      <label className="form-check m-0"><input type="checkbox" className="form-check-input" checked={squared} onChange={(e) => setSquared(e.target.checked)} /><span className="form-check-label">Mostra |ψ|² al posto di ψ</span></label>
    </>}>
      {bad ? <div className="card"><div className="card-body text-secondary">Correggi la formula per vedere i livelli.</div></div> : <Levels {...result} kind={kind} selected={Math.min(selected, result.sol.states.length - 1)} squared={squared} onSelect={setSelected} box={chart} />}
    </Lab>
  )
}

function Levels({ sol, exact, top, first, potential, kind, selected, squared, onSelect, box }: Result & { kind: Kind; selected: number; squared: boolean; onSelect: (n: number) => void; box: React.RefObject<HTMLDivElement | null> }) {
  const { x, v, states } = sol
  const walls = kind === 'infinita'
  const low = Math.min(...v)
  const bottom = low - 0.04 * (top - low)
  const xr: [number, number] = walls ? [x[0] * 1.15, x.at(-1)! * 1.15] : [x[0], x.at(-1)!]
  // ogni stato è disegnato sopra la propria energia; la scala è comune a tutti
  const shown = states.map((s) => (squared ? s.psi.map((p) => p * p) : s.psi))
  const peak = Math.max(...shown.map((s) => s.reduce((m, p) => Math.max(m, Math.abs(p)), 0)))
  const scale = (0.13 * (top - bottom)) / peak
  const series: Series[] = [
    ...(walls ? [] : [{ name: 'V(x)', x, y: v, color: INK, width: 2 }]),
    ...states.map((s, i) => ({ name: `ψ${i}`, x, y: shown[i].map((p) => s.energy + p * scale), color: i === selected ? BLUE : '#9dc8f7', width: i === selected ? 2.5 : 1.5, quiet: true })),
  ]
  const psi = states[selected].psi
  const sx = Math.sqrt(Math.max(0, mean(sol, selected, (q) => q * q) - mean(sol, selected, (q) => q) ** 2))
  const sk = Math.sqrt(Math.max(0, (states[selected].energy - mean(sol, selected, potential)) / K))
  const name = (i: number) => `E${String(i + first).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[Number(d)])}`
  return (
    <>
      <section className="card">
        <div className="card-body" ref={box}>
          <LineChart title="Potenziale e stati stazionari" series={series} xLabel="x (nm)" yLabel="Energia (eV)" xRange={xr} yRange={[bottom, top]} height={430}
            bands={walls ? [{ from: xr[0], to: x[0], label: '' }, { from: x.at(-1)!, to: xr[1], label: '' }] : []}
            labels={states.map((s, i) => ({ y: s.energy, text: name(i), on: i === selected })).filter((l, i, a) => l.on || i === 0 || Math.abs(l.y - a[i - 1].y) > 0.035 * (top - bottom))} />
          <p className="reading-line">In evidenza {name(selected)}: Δx = {num(sx)} nm, Δp = {num(sk)} ħ/nm, prodotto {num(sx * sk)} ħ. Il minimo consentito è 0,5 ħ.</p>
          <Downloads onCsv={() => saveCsv('livelli', ['x_nm', 'V_eV', ...states.map((_, i) => `psi_${i + first}`)], [x, v, ...states.map((s) => s.psi)])} onPng={() => void savePng('livelli', box.current!)} />
        </div>
      </section>
      <section className="card">
        <div className="table-responsive">
          <table className="table card-table">
            <thead><tr><th>Stato</th><th className="text-end">Energia (eV)</th>{exact && <><th className="text-end">Formula esatta (eV)</th><th className="text-end">Errore</th></>}<th className="text-end">Zeri interni</th></tr></thead>
            <tbody>
              {states.map((s, i) => (
                <tr key={i} className={i === selected ? 'table-active' : ''}>
                  <td><button type="button" className="link-like" aria-pressed={i === selected} onClick={() => onSelect(i)}>{name(i)}</button></td>
                  <td className="text-end">{num(s.energy, 5)}</td>
                  {exact && <><td className="text-end">{num(exact[i], 5)}</td><td className="text-end">{percent(Math.abs(s.energy / exact[i] - 1), 4)}</td></>}
                  <td className="text-end">{i}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!exact && <p className="pending border-top">Per questo potenziale non esiste una formula semplice. Il metodo è lo stesso che nei casi risolvibili resta sotto lo 0,1% di errore.</p>}
        {psi.length > 0 && kind === 'libera' && Math.abs(psi[0]) + Math.abs(psi.at(-1)!) > 1e-3 && <p className="pending border-top">Questo stato arriva fino al bordo del dominio: allargalo, oppure tieni conto che il bordo agisce come una parete.</p>}
      </section>
    </>
  )
}
