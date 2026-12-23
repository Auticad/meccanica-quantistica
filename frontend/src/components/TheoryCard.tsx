import { useState } from 'react'
import type { Fact, Theory } from '../theory'
import Text from './Text'

const LEVELS = [['intuition', 'Intuizione'], ['today', 'Oggi e curiosità'], ['derivation', 'Derivazione']] as const
const Facts = ({ title, list }: { title: string; list: Fact[] }) => <><h3>{title}</h3><dl className="ch-uses">{list.map((f) => <div key={f.name}><dt>{f.name}</dt><dd><Text>{f.text}</Text></dd></div>)}</dl></>

/** La teoria del laboratorio su due livelli. In stampa escono entrambi. */
export default function TheoryCard({ theory }: { theory: Theory }) {
  const [level, setLevel] = useState<keyof Theory>('intuition')
  const levels = LEVELS.filter(([id]) => theory[id])
  return (
    <section className="card theory" aria-label="Teoria">
      <div className="card-header no-print">
        <div className="btn-group" role="group" aria-label="Livello della spiegazione">
          {levels.map(([id, label]) => (
            <button key={id} type="button" className={'btn' + (level === id ? ' btn-primary' : '')} aria-pressed={level === id} onClick={() => setLevel(id)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="card-body reading">
        {levels.map(([id, label]) => (
          <div key={id} className={level === id ? '' : 'print-only'}>
            <h2 className="print-only">{label}</h2>
            {id === 'today' ? theory.today && <div className="today"><Facts title="Dove lo incontri" list={theory.today.uses} /><Facts title="Lo sapevi?" list={theory.today.facts} /><div className="sources"><Text>{theory.today.sources}</Text></div></div> : <Text>{theory[id]}</Text>}
          </div>
        ))}
      </div>
    </section>
  )
}
