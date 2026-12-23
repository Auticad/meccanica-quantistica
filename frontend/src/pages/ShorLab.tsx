import { IconDice5 } from '@tabler/icons-react'
import { useMemo, useRef, useState } from 'react'
import { Choice, Downloads, Lab } from '../components/Controls'
import LineChart, { BLUE } from '../components/LineChart'
import { Tex } from '../components/Text'
import { bases, decode, distribution, gcd, NUMBERS, powMod, registerSize, sample, type Attempt } from '../engine/shor'
import { saveCsv, savePng } from '../export'
import { num, percent } from '../format'

function Steps({ t, a, N }: { t: Attempt; a: number; N: number }) {
  const Q = registerSize(N)
  return (
    <ol className="steps-list">
      <li>Misura: <Tex>{`k = ${t.k}`}</Tex>, cioè <Tex>{`k/Q = ${t.k}/${Q} \\approx ${num(t.k / Q, 5).replace(',', '{,}')}`}</Tex></li>
      <li>Frazioni vicine con denominatore minore di {N}: {t.fractions.map(([p, q]) => <span key={q + '/' + p} className="me-2"><Tex>{`\\tfrac{${p}}{${q}}`}</Tex></span>)}</li>
      {t.period !== null && <li>Periodo: <Tex>{`${a}^{${t.period}} \\equiv 1 \\pmod{${N}}`}</Tex>, quindi {t.period} o un suo divisore</li>}
      {t.factors ? <li><Tex>{`\\gcd(${a}^{${t.period! / 2}} - 1,\\; ${N}) = \\gcd(${powMod(a, t.period! / 2, N) - 1},\\; ${N}) = ${gcd(powMod(a, t.period! / 2, N) - 1, N)}`}</Tex></li> : null}
      <li className={t.factors ? 'found' : ''}>{t.factors ? <>Risultato: <strong>{N} = {t.factors[0]} × {t.factors[1]}</strong></> : t.reason}</li>
    </ol>
  )
}

export default function ShorLab() {
  const [N, setN] = useState(15)
  const [a, setA] = useState(7)
  const [tries, setTries] = useState<Attempt[]>([])
  const [seen, setSeen] = useState({ total: 0, good: 0 })
  const chart = useRef<HTMLDivElement>(null)
  const data = useMemo(() => {
    const p = distribution(a, N)
    let chance = 0
    p.forEach((x, k) => { if (x > 1e-12 && decode(k, a, N).factors) chance += x })
    // un bastoncino per ogni k: salita e discesa dalla base
    const x = new Float64Array(p.length * 3)
    const y = new Float64Array(p.length * 3)
    p.forEach((v, k) => { x.set([k, k, k], 3 * k); y[3 * k + 1] = v })
    return { p, x, y, chance, k: Float64Array.from(p, (_, k) => k), peak: Math.max(...p) }
  }, [a, N])
  const powers = useMemo(() => Array.from({ length: 14 }, (_, i) => powMod(a, i + 1, N)), [a, N])
  const clear = () => { setTries([]); setSeen({ total: 0, good: 0 }) }
  const measure = (times: number) => {
    const l = Array.from({ length: times }, () => decode(sample(data.p, Math.random()), a, N))
    setTries(l.slice(-1))
    setSeen({ total: seen.total + times, good: seen.good + l.filter((t) => t.factors).length })
  }
  const last = tries.at(-1)
  return (
    <Lab controls={<>
      <Choice label="Numero da fattorizzare" value={String(N)} options={NUMBERS.map((v) => [String(v), String(v)] as const)} onChange={(v) => { setN(Number(v)); setA(bases(Number(v))[0]); clear() }} />
      <Choice label="Base a" value={String(a)} options={bases(N).map((v) => [String(v), String(v)] as const)} onChange={(v) => { setA(Number(v)); clear() }} />
      <p className="text-secondary m-0">Registro di {Math.log2(registerSize(N))} qubit, cioè {registerSize(N).toLocaleString('it-IT')} valori possibili.</p>
      <button type="button" className="btn btn-primary" onClick={() => measure(1)}><IconDice5 size={18} className="me-1" />Misura</button>
      <button type="button" className="btn" onClick={() => measure(100)}>Misura 100 volte</button>
    </>}>
      <section className="card">
        <div className="card-header"><h2>Le potenze di {a} modulo {N}</h2></div>
        <div className="card-body"><p className="powers m-0">{powers.map((v, i) => <span key={i} className={v === 1 ? 'one' : ''}>{v}</span>)}…</p><p className="reading-line">Il periodo è la distanza tra un 1 e il successivo. Con numeri grandi questo elenco sarebbe troppo lungo da scrivere.</p></div>
      </section>
      <section className="card">
        <div className="card-header"><h2>Probabilità di misurare ogni k</h2></div>
        <div className="card-body" ref={chart}>
          <LineChart title="Distribuzione della misura dopo la QFT" xLabel="k" yLabel="P(k)" xRange={[0, registerSize(N)]} yRange={[0, data.peak * 1.08]} height={280} series={[{ name: 'P(k)', x: data.x, y: data.y, color: BLUE, width: 1.5, spikes: true }]} marker={last ? { x: last.k, label: `k = ${last.k}` } : undefined} />
          <Downloads onCsv={() => saveCsv(`shor-${N}-${a}`, ['k', 'P'], [data.k, data.p])} onPng={() => void savePng(`shor-${N}-${a}`, chart.current!)} />
        </div>
      </section>
      <section className="card" aria-live="polite">
        <div className="card-header"><h2>Dalla misura ai fattori</h2></div>
        <div className="card-body">
          {last ? <Steps t={last} a={a} N={N} /> : <p className="text-secondary m-0">Premi Misura per estrarre un valore di k e seguire i passaggi.</p>}
          <dl className="readouts">
            <div><dt>Probabilità di riuscita per misura</dt><dd>{percent(data.chance)}</dd></div>
            <div><dt>Misure riuscite</dt><dd>{seen.total ? `${seen.good} su ${seen.total}` : 'nessuna misura'}</dd></div>
          </dl>
          {data.chance < 1e-9 && <p className="reading-line">Con questa base l’algoritmo non può riuscire: il periodo è dispari oppure porta a fattori banali. Cambia base.</p>}
        </div>
      </section>
    </Lab>
  )
}
