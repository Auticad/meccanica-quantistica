import { useDeferredValue, useMemo, useRef, useState } from 'react'
import { Downloads, Lab, Slider } from '../components/Controls'
import { BLUE, INK } from '../components/LineChart'
import { bohr, diracExact, diracNumeric, levelName, levelsOf } from '../engine/diracAtom'
import { saveCsv, savePng } from '../export'
import { num } from '../format'

const SYMBOLS = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U'.split(' ')
const PLANCK = 4.135667696e-15 // h in eV·s

/** Energia con un'unità leggibile. */
function energy(v: number, digits = 4): string {
  const a = Math.abs(v)
  if (a >= 1000) return num(v / 1000, digits) + ' keV'
  if (a >= 0.1) return num(v, digits) + ' eV'
  if (a >= 1e-4) return num(v * 1e3, digits) + ' meV'
  return num(v * 1e6, 2) + ' µeV'
}

export default function FineLab() {
  const [Z, setZ] = useState(1)
  const [n, setN] = useState(2)
  const box = useRef<HTMLDivElement>(null)
  // il calcolo di un livello richiede qualche decina di millisecondi: il cursore resta fluido
  const [z, m] = [useDeferredValue(Z), useDeferredValue(n)]
  const rows = useMemo(() => levelsOf(m).map((l) => ({ l, numeric: diracNumeric(l, z), exact: diracExact(l, z) })), [z, m])
  const base = bohr(m, z)
  // stati con lo stesso j hanno la stessa energia: una sola linea
  const lines = [...new Set(rows.map((r) => r.l.j2))].map((j2) => ({ j2, e: rows.find((r) => r.l.j2 === j2)!.numeric, names: rows.filter((r) => r.l.j2 === j2).map((r) => levelName(r.l)) }))
  const split = lines.length > 1 ? lines.at(-1)!.e - lines[0].e : null
  const all = [base, ...lines.map((l) => l.e)]
  const [lo, hi] = [Math.min(...all), Math.max(...all)]
  const y = (e: number) => 40 + ((hi - e) / (hi - lo)) * 190
  return (
    <Lab controls={<>
      <Slider label={`Carica del nucleo Z (${SYMBOLS[Z - 1]})`} value={Z} min={1} max={92} step={1} onChange={setZ} />
      <Slider label="Numero principale n" value={n} min={1} max={4} step={1} onChange={setN} />
      <p className="text-secondary m-0">Atomo con un solo elettrone: per Z maggiore di 1 è uno ione.</p>
    </>}>
      <section className="card">
        <div className="card-header"><h2>Livello n = {m} con Z = {z} ({SYMBOLS[z - 1]}), da vicino</h2></div>
        <div className="card-body" ref={box}>
          <svg viewBox="0 0 720 270" className="w-100" role="img" aria-label={`Livello ${m} secondo Schrödinger e secondo Dirac`}>
            <text x="110" y="18" fontSize="13" fill={INK} textAnchor="middle">Schrödinger</text>
            <text x="390" y="18" fontSize="13" fill={INK} textAnchor="middle">Dirac</text>
            <line x1="30" x2="190" y1={y(base)} y2={y(base)} stroke={INK} strokeWidth="2.5" />
            <text x="110" y={y(base) + 20} fontSize="13" fill="#191919" textAnchor="middle">n = {m}</text>
            {lines.map((l) => (
              <g key={l.j2}>
                <line x1="190" x2="300" y1={y(base)} y2={y(l.e)} stroke="#c4c4c4" strokeDasharray="4 4" />
                <line x1="300" x2="480" y1={y(l.e)} y2={y(l.e)} stroke={BLUE} strokeWidth="2.5" />
                <text x="490" y={y(l.e) + 4} fontSize="13" fill="#191919">{l.names.join(', ')}</text>
              </g>
            ))}
          </svg>
          <dl className="readouts">
            <div><dt>Schrödinger</dt><dd>{energy(base)}</dd></div>
            <div><dt>Abbassamento maggiore</dt><dd>{energy(base - lo)}</dd></div>
            <div><dt>Separazione tra gli estremi</dt><dd>{split === null ? 'un solo livello' : energy(split)}</dd></div>
            {split !== null && <div><dt>Come frequenza</dt><dd>{split / PLANCK < 1e13 ? num(split / PLANCK / 1e9, 2) + ' GHz' : num(split / PLANCK / 1e12, 0) + ' THz'}</dd></div>}
          </dl>
          <Downloads onCsv={() => saveCsv(`struttura-fine-Z${z}-n${m}`, ['l', 'due_j', 'E_motore_eV', 'E_formula_eV', 'E_schrodinger_eV'], [rows.map((r) => r.l.l), rows.map((r) => r.l.j2), rows.map((r) => r.numeric), rows.map((r) => r.exact), rows.map(() => base)])} onPng={() => void savePng('struttura-fine', box.current!)} />
        </div>
      </section>
      <section className="card">
        <div className="table-responsive">
          <table className="table card-table">
            <thead><tr><th>Stato</th><th className="text-end">Motore (eV)</th><th className="text-end">Formula esatta (eV)</th><th className="text-end">Errore relativo</th></tr></thead>
            <tbody>{rows.map((r) => {
              const err = Math.abs(r.numeric / r.exact - 1)
              return <tr key={levelName(r.l)}><td>{levelName(r.l)}</td><td className="text-end">{num(r.numeric, 7)}</td><td className="text-end">{num(r.exact, 7)}</td><td className="text-end">{err < 1e-10 ? 'sotto 10⁻¹⁰' : err.toExponential(1).replace('.', ',').replace('e-', '·10^−').replace(/\^−(\d+)/, (_, d: string) => '⁻' + [...d].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)]).join(''))}</td></tr>
            })}</tbody>
          </table>
        </div>
      </section>
    </Lab>
  )
}
