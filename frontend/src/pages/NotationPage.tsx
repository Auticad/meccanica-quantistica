import { lazy, Suspense, useRef, useState } from 'react'
import { Downloads } from '../components/Controls'
import Spinner from '../components/Spinner'
import { Tex } from '../components/Text'
import TheoryCard from '../components/TheoryCard'
import { abs2, bloch, complexTex, dagger, diracTex, evaluate, isHermitian, isProjector, isUnitary, kindOf, matrixTex, norm2, OPERATORS, type Matrix } from '../engine/braket'
import { savePng } from '../export'
import { num, percent } from '../format'
import { NOTATION } from '../theory'

const BlochSphere = lazy(() => import('../components/BlochSphere'))
const r = String.raw
const EXAMPLES = ['(|0> + i|1>)/√2', '<+|0>', '<0|X|1>', 'H|0>', '|0><0| + |1><1|', '|+><+|', 'S†S', 'X⊗Z |01>', '(|00> + |11>)/√2', '|0> + <0|']
const KEYS = ['|0>', '|1>', '|+>', '|->', '<0|', '<1|', '√', '†', '⊗', 'i']
const DICTIONARY = [
  [r`|\psi\rangle`, 'ket', 'vettore colonna', 'lo stato del sistema'],
  [r`\langle\psi|`, 'bra', 'riga coniugata', 'lo stato visto come domanda'],
  [r`\langle\varphi|\psi\rangle`, 'prodotto interno', 'numero complesso', r`ampiezza; $|\cdot|^2$ è una probabilità`],
  [r`\hat A|\psi\rangle`, 'operatore su un ket', 'matrice per colonna', 'un nuovo ket'],
  [r`\langle\psi|\hat A|\psi\rangle`, 'valore medio', 'riga per matrice per colonna', 'media di molte misure di A'],
  [r`|\psi\rangle\langle\varphi|`, 'prodotto esterno', 'colonna per riga: matrice', 'un operatore'],
  [r`\hat A^\dagger`, 'aggiunto, «A dagger»', 'trasposta coniugata', 'lo stesso operatore, dal lato dei bra'],
  [r`|\psi\rangle\otimes|\varphi\rangle`, 'prodotto tensoriale', 'colonna più lunga', 'due sistemi insieme'],
]
const SAYS = { numero: 'Un numero', ket: 'Un ket', bra: 'Un bra', operatore: 'Un operatore' }

function Result({ m }: { m: Matrix }) {
  const sphere = useRef<HTMLDivElement>(null)
  const kind = kindOf(m)
  const ket = kind === 'bra' ? dagger(m) : m
  const n2 = norm2(m)
  const unit = Math.abs(n2 - 1) < 1e-9
  const qubits = Math.log2(Math.max(m.rows, m.cols))
  const state = kind === 'ket' || kind === 'bra'
  return (
    <div className="result">
      <div>
        <h2>{SAYS[kind]}{kind !== 'numero' && `, ${qubits} qubit`}</h2>
        {kind !== 'numero' && <div className="big-tex"><Tex>{diracTex(m)}</Tex></div>}
        <div className="big-tex"><Tex>{matrixTex(m)}</Tex></div>
        {kind === 'numero' && <p>Modulo quadro {num(abs2(m.v[0]), 4)}.{abs2(m.v[0]) <= 1 + 1e-9 && ' Se è il prodotto interno di due stati normalizzati, è una probabilità.'}</p>}
        {state && n2 < 1e-18 && <p>È il vettore nullo: non rappresenta uno stato.</p>}
        {state && n2 >= 1e-18 && (
          <>
            <p>{unit ? 'Normalizzato.' : <>Non normalizzato: la norma al quadrato è {num(n2, 4)}. Le probabilità qui sotto sono calcolate dopo averlo normalizzato.</>}</p>
            <table className="table table-sm mb-0 probabilities"><thead><tr><th>Esito</th><th className="text-end">Ampiezza</th><th className="text-end">Probabilità</th></tr></thead>
              <tbody>{ket.v.map((z, i) => <tr key={i}><td>{i.toString(2).padStart(qubits, '0')}</td><td className="text-end"><Tex>{complexTex(z)}</Tex></td><td className="text-end">{percent(abs2(z) / n2)}</td></tr>)}</tbody></table>
          </>
        )}
        {kind === 'operatore' && (
          <ul className="mb-0">
            <li>{isHermitian(m) ? 'Hermitiano: può rappresentare una grandezza misurabile.' : 'Non hermitiano.'}</li>
            <li>{isUnitary(m) ? 'Unitario: conserva la norma, può essere una porta quantistica.' : 'Non unitario.'}</li>
            <li>{isProjector(m) ? 'Proiettore: seleziona un esito di misura.' : 'Non è un proiettore.'}</li>
          </ul>
        )}
      </div>
      {state && qubits === 1 && n2 >= 1e-18 && (
        <div>
          <div ref={sphere} className="bloch"><Suspense fallback={<Spinner />}><BlochSphere vector={bloch(ket)} /></Suspense></div>
          <p className="text-secondary mb-0">Vettore di Bloch ({bloch(ket).map((v) => num(v, 2)).join('; ')})</p>
          <Downloads onPng={() => void savePng('sfera-di-bloch', sphere.current!)} />
        </div>
      )}
    </div>
  )
}

export default function NotationPage() {
  const [text, setText] = useState(EXAMPLES[0])
  const input = useRef<HTMLInputElement>(null)
  let value: Matrix | null = null
  let error = ''
  try { value = evaluate(text) } catch (e) { error = (e as Error).message }
  const insert = (k: string) => {
    const el = input.current!
    const [a, b] = [el.selectionStart ?? text.length, el.selectionEnd ?? text.length]
    setText(text.slice(0, a) + k + text.slice(b))
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + k.length, a + k.length) })
  }
  return (
    <>
      <h1 className="page-title mb-3">Notazione di Dirac</h1>
      <section className="card" aria-label="Calcolatore bra-ket">
        <div className="card-body">
          <label className="form-label" htmlFor="braket">Scrivi un’espressione</label>
          <input id="braket" ref={input} className={'form-control form-control-lg font-monospace' + (error ? ' is-invalid' : '')} value={text} maxLength={200} spellCheck={false} autoComplete="off" aria-describedby="braket-esito" onChange={(e) => setText(e.target.value)} />
          <div className="keys no-print">{KEYS.map((k) => <button key={k} type="button" className="btn btn-sm font-monospace" aria-label={`Inserisci ${k}`} onClick={() => insert(k)}>{k}</button>)}</div>
          <div className="examples no-print"><span className="text-secondary">Esempi:</span>{EXAMPLES.map((e) => <button key={e} type="button" className="link-like font-monospace" onClick={() => setText(e)}>{e}</button>)}</div>
          <p className="form-hint">Stati 0, 1, +, −, i, −i, anche più qubit insieme come |01&gt;. Operatori {Object.keys(OPERATORS).join(', ')}. Funzioni √ ed exp.</p>
          <div id="braket-esito">{value ? <Result m={value} /> : <p className="alert alert-warning mb-0" role="status">{error}</p>}</div>
        </div>
      </section>
      <section className="card mt-3">
        <div className="card-header"><h2 className="field-title m-0">Dizionario</h2></div>
        <div className="table-responsive">
          <table className="table card-table">
            <thead><tr><th>Simbolo</th><th>Si legge</th><th>In matrici</th><th>Che cosa significa</th></tr></thead>
            <tbody>{DICTIONARY.map(([tex, name, matrix, meaning]) => <tr key={tex}><td className="text-nowrap"><Tex>{tex}</Tex></td><td>{name}</td><td>{matrix}</td><td>{meaning.split('$').map((s, i) => (i % 2 ? <Tex key={i}>{s}</Tex> : s))}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <TheoryCard theory={NOTATION} />
    </>
  )
}
