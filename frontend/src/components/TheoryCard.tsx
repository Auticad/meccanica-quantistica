import { useState } from 'react'
import type { Theory } from '../theory'
import Text from './Text'

const LEVELS = [['intuition', 'Intuizione'], ['derivation', 'Derivazione']] as const

/** La teoria del laboratorio su due livelli. In stampa escono entrambi. */
export default function TheoryCard({ theory }: { theory: Theory }) {
  const [level, setLevel] = useState<keyof Theory>('intuition')
  return (
    <section className="card theory" aria-label="Teoria">
      <div className="card-header no-print">
        <div className="btn-group" role="group" aria-label="Livello della spiegazione">
          {LEVELS.map(([id, label]) => (
            <button key={id} type="button" className={'btn' + (level === id ? ' btn-primary' : '')} aria-pressed={level === id} onClick={() => setLevel(id)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="card-body reading">
        {LEVELS.map(([id, label]) => (
          <div key={id} className={level === id ? '' : 'print-only'}>
            <h2 className="print-only">{label}</h2>
            <Text>{theory[id]}</Text>
          </div>
        ))}
      </div>
    </section>
  )
}
