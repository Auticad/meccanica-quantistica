import { useMemo, useState } from 'react'
import { Choice, Downloads, Lab, Slider } from '../components/Controls'
import LineChart, { BLUE, INK, ORANGE } from '../components/LineChart'
import * as K from '../engine/collider'
import { saveCsv } from '../export'
import { num } from '../format'
import { sci } from './BlackHoleLabs'
import { Out, si } from './LaserLabs'

const energy = (gev: number) => si(gev * 1e9, 'eV')
/** Parte dell'anello occupata dai magneti che curvano: quella dell'LHC. */
const FILL = K.LHC.radius / (K.LHC.ring / 2 / Math.PI)
const RINGS = { lhc: ['LHC', 26.7, 8.1, 'p'], sps: ['SPS', 6.9, 2.0, 'p'], lep: ['LEP, elettroni', 26.7, 0.12, 'e'], ee: ['FCC, elettroni', 90.7, 0.06, 'e'], hh: ['FCC, protoni', 90.7, 14, 'p'] } as const
export function RingLab() {
  const [km, setKm] = useState(26.7)
  const [B, setB] = useState(8.1)
  const [kind, setKind] = useState<'p' | 'e'>('p')
  const m = kind === 'p' ? K.MP : K.ME, R = (km * 1000 * FILL) / 2 / Math.PI, E = K.bendMomentum(B, R), loss = K.synchrotron(E, R, m), limit = kind === 'e' && loss > 0.05 * E
  const x = Array.from({ length: 101 }, (_, i) => i), y = x.map((v) => K.bendMomentum(B, (v * 1000 * FILL) / 2 / Math.PI) / 1000)
  return (
    <Lab controls={<>
      <Choice label="Particelle" value={kind} options={[['p', 'Protoni'], ['e', 'Elettroni']]} onChange={setKind} />
      <Slider label="Lunghezza dell’anello" unit="km" value={km} min={1} max={100} step={0.1} onChange={setKm} />
      <Slider label="Campo dei magneti" unit="T" value={B} min={0.01} max={16} step={0.01} onChange={setB} />
      <div className="examples mt-0">{Object.entries(RINGS).map(([k, [name, l, b, p]]) => <button key={k} type="button" className="link-like" onClick={() => { setKm(l); setB(b); setKind(p) }}>{name}</button>)}</div>
    </>}>
      <section className="card"><div className="card-body">
        <svg viewBox="70 0 620 200" className="d-block w-100" role="img" aria-label="Anello scelto a confronto con quello dell’LHC">
          <ellipse cx="380" cy="100" rx={(300 * 26.7) / 100} ry={(95 * 26.7) / 100} fill="none" stroke={INK} strokeWidth="2" strokeDasharray="6 5" />
          <ellipse cx="380" cy="100" rx={3 * km} ry={0.95 * km} fill="none" stroke={BLUE} strokeWidth="4" />
          <text x="74" y="18" fontSize="15" fill="#333">scelto: {num(km, 1)} km</text><text x="74" y="38" fontSize="15" fill="#666">tratteggiato: LHC</text>
        </svg>
        <Out list={[['Energia di un fascio', energy(E)], ['Energia nello scontro frontale', energy(2 * E)], ['Contro un protone fermo', energy(K.fixedTarget(E, K.MP))], ['Manca alla velocità della luce', si(K.speedGap(E, m), 'm/s')], ['Un orologio a bordo rallenta di', `${sci(K.lorentz(E, m))} volte`], ['Luce persa a ogni giro', energy(loss)]]} />
        <p className="reading-line">{limit ? `A ogni giro un elettrone perderebbe ${loss > E ? 'più di tutta' : `il ${num((100 * loss) / E, 0)}% de`}${loss > E ? ' la sua energia' : 'lla sua energia'} in luce: questa macchina non può funzionare. Serve un campo più basso.` : kind === 'e' ? 'Per gli elettroni il limite non sono i magneti ma la luce emessa in curva, che cresce con la quarta potenza dell’energia.' : 'Per i protoni la luce emessa è trascurabile: comanda il campo dei magneti. Per salire di energia servono magneti più forti o un anello più lungo.'}</p>
        <LineChart title="Energia del fascio con questo campo" height={230} xLabel="lunghezza dell’anello (km)" yLabel="energia (TeV)" xRange={[0, 100]} yRange={[0, Math.max(...y) * 1.08]} series={[{ name: 'energia', x, y, color: BLUE, width: 2.4 }]} marker={{ x: km, label: energy(E) }} />
        <p className="text-secondary mb-0">I magneti che curvano occupano il {num(100 * FILL, 0)}% dell’anello, come nell’LHC.</p>
        <Downloads onCsv={() => saveCsv('anello', ['lunghezza (km)', 'energia (TeV)'], [x, y])} />
      </div></section>
    </Lab>
  )
}

export function ZetaLab() {
  const [n, setN] = useState(2)
  const x = useMemo(() => Array.from({ length: 401 }, (_, i) => 88 + i * 0.0165), [])
  const mine = x.map((e) => K.zPeak(e, n)), top = Math.max(...mine), width = K.zWidth(n)
  const fits = Math.abs(n - 3) < 0.15
  return (
    <Lab controls={<>
      <Slider label="Tipi di neutrino leggero" value={n} min={1} max={6} step={0.1} onChange={setN} />
      <p className="text-secondary m-0">Cerca il valore che riproduce le due misure del LEP: altezza 41,5 nb e larghezza 2,495 GeV.</p>
      <div className="examples mt-0">{[2, 3, 4].map((v) => <button key={v} type="button" className="link-like" onClick={() => setN(v)}>{v} tipi</button>)}</div>
    </>}>
      <section className="card"><div className="card-body">
        <LineChart title="Probabilità di produrre adroni vicino alla Z" height={330} xLabel="energia dello scontro (GeV)" yLabel="sezione d’urto (nb)" xRange={[88, 94.6]} yRange={[0, 80]} labels={[{ y: 41.5, text: 'misura', on: true }]}
          series={[{ name: 'altezza misurata', x: [88, 94.6], y: [41.5, 41.5], color: INK, quiet: true }, { name: `con ${num(n, 1)} tipi`, x, y: mine, color: fits ? BLUE : ORANGE, width: 2.8 }]} />
        <Out list={[['Altezza del picco', `${num(top, 1)} nb`], ['Misurata al LEP', '41,5 nb'], ['Larghezza', `${num(width, 3)} GeV`], ['Misurata al LEP', '2,495 GeV'], ['Vita della Z', sci(6.582119569e-25 / width, 's')]]} />
        <p className="reading-line">{fits ? 'Coincide. I tipi di neutrino leggero sono tre: non c’è posto per una quarta famiglia simile alle prime.' : n < 3 ? 'Il picco è troppo alto: mancano modi invisibili di decadere.' : 'Il picco è troppo basso: più modi di decadere rendono la Z più larga e meno probabile in ogni canale visibile.'}</p>
        <p className="text-secondary mb-0">Curva teorica senza la luce emessa dagli elettroni prima dell’urto, che nei dati veri abbassa e deforma il picco e va corretta.</p>
        <Downloads onCsv={() => saveCsv('picco-z', ['energia (GeV)', 'sezione d’urto (nb)'], [x, mine])} />
      </div></section>
    </Lab>
  )
}

export function PeakLab() {
  const [lumi, setLumi] = useState(5)
  const [mode, setMode] = useState<'si' | 'no' | 'segreto'>('si')
  const [seed, setSeed] = useState(3)
  const [shown, setShown] = useState(false)
  const real = mode === 'si' || (mode === 'segreto' && K.seeded(seed * 77 + 5)() > 0.5)
  const { model, data, result } = useMemo(() => { const model = K.expected(lumi, 1), truth = K.expected(lumi, real ? 1 : 0), data = K.sample(truth, seed); return { model, data, result: K.observed(model, data) } }, [lumi, real, seed])
  const W = 560, X = (m: number) => 62 + ((m - K.BUMP.from) / (K.BUMP.to - K.BUMP.from)) * (W - 78), max = Math.max(...data) * 1.1, Y = (v: number) => 230 - (v / max) * 215
  const diff = model.map((e, i) => data[i] - e.b), md = Math.max(...diff.map((d, i) => Math.abs(d) + Math.sqrt(model[i].b))) * 1.1, D = (v: number) => 325 - (v / md) * 62
  const line = (f: (i: number) => number) => 'M' + model.map((e, i) => `${X(e.m).toFixed(1)} ${f(i).toFixed(1)}`).join('L')
  const z = result.z, step = (v: number) => { const p = 10 ** Math.floor(Math.log10(v)); return [1, 2, 5, 10].map((k) => k * p).find((k) => k >= v)! }, dy = step(max / 4)
  return (
    <Lab controls={<>
      <Slider label="Dati raccolti" unit="fb⁻¹" value={lumi} min={1} max={80} step={1} onChange={setLumi} />
      <Choice label="La particella c’è?" value={mode} options={[['si', 'Sì'], ['no', 'No, solo fondo'], ['segreto', 'Non dirmelo']]} onChange={(v) => { setMode(v); setShown(false) }} />
      <button type="button" className="btn btn-primary align-self-start" onClick={() => { setSeed((v) => v + 1); setShown(false) }}>Ripeti l’esperimento</button>
      {mode === 'segreto' && <button type="button" className="btn align-self-start" onClick={() => setShown(true)}>{shown ? (real ? 'La particella c’era' : 'Era solo fondo') : 'Rivela'}</button>}
    </>}>
      <section className="card"><div className="card-body">
        <svg viewBox={`0 0 ${W} 430`} className="d-block w-100" role="img" aria-label="Eventi osservati per intervallo di massa, e sotto gli stessi dopo aver tolto il fondo previsto">
          {Array.from({ length: Math.floor(max / dy) + 1 }, (_, i) => i * dy).map((v) => <g key={v}><line x1="62" x2={W - 16} y1={Y(v)} y2={Y(v)} stroke="#e6e7e9" /><text x="55" y={Y(v) + 5} textAnchor="end" fontSize="14" fill="#555">{num(v, 0)}</text></g>)}
          <path d={line((i) => Y(model[i].b))} fill="none" stroke={INK} strokeWidth="2" strokeDasharray="6 4" /><path d={line((i) => Y(model[i].b + model[i].s))} fill="none" stroke={ORANGE} strokeWidth="2.2" />
          {data.map((n, i) => <g key={i}><line x1={X(model[i].m)} x2={X(model[i].m)} y1={Y(n + Math.sqrt(n))} y2={Y(Math.max(0, n - Math.sqrt(n)))} stroke="#222" /><circle cx={X(model[i].m)} cy={Y(n)} r="3" fill="#222" /></g>)}
          <line x1="62" x2={W - 16} y1={D(0)} y2={D(0)} stroke={INK} strokeDasharray="6 4" /><path d={line((i) => D(model[i].s))} fill="none" stroke={ORANGE} strokeWidth="2.2" />
          {diff.map((d, i) => <g key={i}><line x1={X(model[i].m)} x2={X(model[i].m)} y1={D(d + Math.sqrt(model[i].b))} y2={D(d - Math.sqrt(model[i].b))} stroke="#222" /><circle cx={X(model[i].m)} cy={D(d)} r="2.6" fill="#222" /></g>)}
          {[110, 120, 130, 140, 150, 160].map((m) => <text key={m} x={X(m) - (m === 160 ? 8 : 0)} y="406" textAnchor="middle" fontSize="14" fill="#555">{m}</text>)}
          <text x={W / 2} y="426" textAnchor="middle" fontSize="14" fill="#333">massa della coppia di fotoni (GeV)</text><text x="70" y="262" fontSize="14" fill="#333">dopo aver tolto il fondo</text>
        </svg>
        <div className="legend"><span><i style={{ background: '#222' }} />dati simulati</span><span><i style={{ background: INK }} />solo fondo</span><span><i style={{ background: ORANGE }} />fondo più Higgs</span></div>
        <Out list={[['Evidenza', `${num(z, 1)} sigma`], ['Probabilità che sia un caso', z > 0 ? sci(K.pValue(z)) : 'nessun eccesso'], ['Segnale trovato', `${num(result.mu, 2)} volte il previsto`], ['Attesa con questi dati', `${num(K.significance(model), 1)} sigma`]]} />
        <p className="reading-line">{z >= 5 ? 'Oltre 5 sigma: si annuncia una scoperta.' : z >= 3 ? 'Tra 3 e 5 sigma: è un indizio. Molti sono svaniti con più dati.' : 'Sotto 3 sigma: può essere una fluttuazione del fondo.'}</p>
        <p className="text-secondary mb-0">Dati inventati dal calcolatore, con numeri verosimili per il decadimento in due fotoni. Un’analisi vera divide gli eventi in categorie e tiene conto degli errori sistematici.</p>
        <Downloads onCsv={() => saveCsv('picco', ['massa (GeV)', 'eventi', 'fondo previsto', 'segnale previsto'], [model.map((e) => e.m), data, model.map((e) => e.b), model.map((e) => e.s)])} />
      </div></section>
    </Lab>
  )
}
