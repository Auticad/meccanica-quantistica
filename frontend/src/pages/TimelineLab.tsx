import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import Spinner from '../components/Spinner'
import { EXPERIMENTS } from '../content/experiments'
import type { Scientist } from '../types'

const WIDTH = 1000
const MARGIN = 65 // spazio per l'ultima etichetta
const ROW = 25
// il primo Novecento è affollato: occupa quasi metà della larghezza
const SCALE = [[1795, 0], [1900, 0.27], [1940, 0.72], [2005, 1]] as const
const place = (year: number) => {
  const i = Math.max(1, SCALE.findIndex(([y]) => year <= y))
  const [[a, p], [b, q]] = [SCALE[i - 1], SCALE[i]]
  return (p + ((year - a) / (b - a)) * (q - p)) * WIDTH
}
const TICKS = [1800, 1850, 1900, 1910, 1920, 1930, 1940, 1960, 1980, 2000]

interface Item { id: string; lane: string; year: number; label: string; title: string; event: string; to: string }
const surname = (name: string) => (name === 'John von Neumann' ? 'von Neumann' : name === 'Louis de Broglie' ? 'de Broglie' : name === 'Marie Curie' ? 'Curie' : name.replace(/ I+$/, '').split(' ').at(-1)!)

export default function TimelineLab() {
  const [people, setPeople] = useState<Scientist[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [chosen, setChosen] = useState<string | null>(null)
  useEffect(() => { api<Scientist[]>('/api/scientists').then(setPeople).catch((e: Error) => setError(e.message)) }, [])

  const { lanes, height } = useMemo(() => {
    const items: Item[] = [
      ...(people ?? []).filter((p) => p.year && p.event).map((p) => ({ id: p.slug, lane: p.field, year: p.year!, label: surname(p.name), title: p.name, event: p.event!, to: `/scienziati/${p.slug}` })),
      ...EXPERIMENTS.map((x) => ({ id: 'exp-' + x.id, lane: 'Esperimenti', year: Number(x.year.slice(0, 4)), label: x.who.split(/,| e(?:d)? /)[0].split(' ').at(-1)!, title: x.name, event: `${x.who}. ${x.result}`, to: `/approfondimenti/esperimenti?apri=${x.id}` })),
    ]
    let top = 24
    const names = [...new Set(items.map((i) => i.lane))]
    const out = names.map((name) => {
      // ogni etichetta va nella prima riga libera della sua area
      const ends: number[] = []
      const placed = items.filter((i) => i.lane === name).sort((a, b) => a.year - b.year).map((i) => {
        const w = 26 + i.label.length * 7.6
        const x = place(i.year)
        let row = ends.findIndex((e) => e < x)
        if (row < 0) row = ends.length
        ends[row] = x + w
        return { ...i, x, row }
      })
      const lane = { name, top, placed, height: 26 + ends.length * ROW }
      top += lane.height
      return lane
    })
    return { lanes: out, height: top - 24 }
  }, [people])

  if (error) return <div className="alert alert-danger" role="alert">{error}</div>
  if (!people) return <Spinner />
  const item = lanes.flatMap((l) => l.placed).find((i) => i.id === chosen)
  return (
    <div className="card"><div className="card-body">
      <div className="time-now" aria-live="polite">
        {item
          ? <><strong>{item.year}, {item.title}</strong><span>{item.event}{/[.!?]$/.test(item.event) ? '' : '.'}</span><Link to={item.to}>{item.id.startsWith('exp-') ? 'Vedi l’esperimento' : 'Apri la scheda'}</Link></>
          : <span className="text-secondary">Scegli un nome per vedere che cosa accadde. L’anno è quello del contributo principale, non della nascita.</span>}
      </div>
      <div className="time-box" tabIndex={0} role="region" aria-label="Linea del tempo, scorre in orizzontale">
        <div className="time" style={{ width: WIDTH + MARGIN, height: height + 24 }}>
          {TICKS.map((y) => <div key={y} className="time-tick" style={{ left: place(y), height: height + 24 }}><span>{y}</span></div>)}
          {lanes.map((l) => (
            <section key={l.name} style={{ top: l.top, height: l.height }}>
              <h3>{l.name}</h3>
              {l.placed.map((i) => (
                <button key={i.id} type="button" aria-pressed={i.id === chosen} title={`${i.year}, ${i.event}`} className={l.name === 'Esperimenti' ? 'exp' : ''} style={{ left: i.x, top: 22 + i.row * ROW }} onClick={() => setChosen(i.id)}>{i.label}</button>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div></div>
  )
}
