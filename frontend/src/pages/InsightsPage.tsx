import { lazy, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import CalculatorBox from '../components/CalculatorBox'
import Fold from '../components/Fold'
import Sources from '../components/Sources'
import Text, { Tex } from '../components/Text'
import { APPLICATIONS, EXPERIMENTS } from '../content/experiments'
import { AREAS, FORMULAS, SYMBOLS, symbolsOf, unitText } from '../content/formulary'
import { INTERPRETATIONS, MYTHS } from '../content/insights'
import { SOURCES } from '../content/sources'
import { matches, slugOf } from '../text'
import LabsPage, { type LabEntry } from './LabsPage'

const LabLink = ({ lab }: { lab: [string, string] }) => <Link to={lab[0]}>Laboratorio: {lab[1]}</Link>

function Experiments() {
  return (
    <div className="card">
      {EXPERIMENTS.map((x) => (
        <Fold key={x.id} id={x.id} title={x.name} note={`${x.year}, ${x.who}`} group="esperimenti">
            <div className="reading">
              <p><strong>Domanda.</strong> {x.question}</p>
              <p><strong>Apparato.</strong> {x.setup}</p>
              <p><strong>Risultato.</strong> {x.result}</p>
              <p><strong>Che cosa cambia.</strong> {x.change}</p>
              {x.calculator && <CalculatorBox calculator={x.calculator} />}
              {x.lab && <p className="mb-1"><LabLink lab={x.lab} /></p>}
              <Sources keys={x.sources} />
            </div>
        </Fold>
      ))}
    </div>
  )
}

function Myths() {
  return (
    <div className="card">
      {MYTHS.map((m) => (
        <Fold key={m.claim} id={slugOf(m.claim)} title={`«${m.claim.replace(/\.$/, '')}»`} group="miti">
          <div className="reading">
            <p><strong>{m.truth}</strong></p>
            <p>{m.why}</p>
            {m.lab && <p className="mb-1"><LabLink lab={m.lab} /></p>}
            <Sources keys={[m.source]} />
          </div>
        </Fold>
      ))}
    </div>
  )
}

const ROWS = [['wave', 'La funzione d’onda è'], ['measure', 'Una misura'], ['chance', 'Il caso è'], ['distance', 'Correlazioni a distanza'], ['test', 'Prevede risultati diversi'], ['strong', 'Punto di forza'], ['weak', 'Difficoltà']] as const
function Interpretations() {
  return (
    <>
      <p className="reading intro">Quattro di queste letture portano agli stessi risultati in laboratorio e discutono su che cosa la teoria dica della realtà. Il collasso oggettivo invece cambia l’equazione, quindi si può mettere alla prova. Nessuna è oggi dimostrata: la tabella le confronta, senza scegliere.</p>
      <div className="card"><div className="table-responsive">
        <table className="table compare mb-0">
          <thead><tr><th scope="col"><span className="visually-hidden">Aspetto</span></th>{INTERPRETATIONS.map((i) => <th key={i.name} scope="col">{i.name}</th>)}</tr></thead>
          <tbody>
            {ROWS.map(([k, label]) => <tr key={k}><th scope="row">{label}</th>{INTERPRETATIONS.map((i) => <td key={i.name}>{i[k]}</td>)}</tr>)}
            <tr><th scope="row">Fonte</th>{INTERPRETATIONS.map((i) => <td key={i.name}><a href={SOURCES[i.source].url} target="_blank" rel="noreferrer">Stanford Encyclopedia</a></td>)}</tr>
          </tbody>
        </table>
      </div></div>
    </>
  )
}

function Applications() {
  return (
    <div className="card">
      {APPLICATIONS.map((a) => (
        <Fold key={a.id} id={a.id} title={a.name} group="applicazioni">
          <div className="reading">
            <Text>{a.idea}</Text>
            <Text>{a.how}</Text>
            <CalculatorBox calculator={a.calculator} />
            <p className="mb-1"><LabLink lab={a.lab} /></p>
            <Sources keys={a.sources} />
          </div>
        </Fold>
      ))}
    </div>
  )
}

const FormulaRow = ({ f }: { f: (typeof FORMULAS)[number] }) => (
  <article>
    <h2>{f.name}</h2>
    <div className="formula"><Tex>{String.raw`\displaystyle ` + f.tex}</Tex></div>
    <ul className="symbols">{symbolsOf(f).map((k) => <li key={k}><Tex>{SYMBOLS[k][0]}</Tex> {SYMBOLS[k][1]}, <span className="unit">{unitText(SYMBOLS[k][2])}</span></li>)}</ul>
    {f.note && <div className="formula-note"><Text>{f.note}</Text></div>}
    <div className="formula-links">{f.lab && <Link to={f.lab}>Apri il laboratorio</Link>}<a href={SOURCES[f.source].url} target="_blank" rel="noreferrer">{SOURCES[f.source].title}</a></div>
  </article>
)

/** Chiuso, il formulario mostra le aree; una ricerca mostra subito le formule trovate. */
function Formulary() {
  const [text, setText] = useState(useSearchParams()[0].get('cerca') ?? '')
  const searching = text.trim() !== ''
  const found = FORMULAS.filter((f) => matches(text, [f.name, f.area, f.note ?? '', ...symbolsOf(f).map((k) => SYMBOLS[k][1])].join(' ')))
  return (
    <>
      <div className="search no-print">
        <input type="search" className="form-control" placeholder="Cerca una formula o una grandezza" aria-label="Cerca nel formulario" value={text} onChange={(e) => setText(e.target.value)} />
        <span className="text-secondary" role="status">{found.length === 1 ? '1 formula' : `${found.length} formule`}</span>
      </div>
      <div className="card formulas">
        {searching && found.length === 0 && <p className="pending">Nessuna formula corrisponde. Prova con una parola sola, per esempio «energia».</p>}
        {searching ? found.map((f) => <FormulaRow key={f.name} f={f} />) : AREAS.map((a) => {
          const list = FORMULAS.filter((f) => f.area === a)
          return <Fold key={a} title={a} note={`${list.length} formule`} group="formule">{list.map((f) => <FormulaRow key={f.name} f={f} />)}</Fold>
        })}
      </div>
    </>
  )
}

const LABS: LabEntry[] = [
  { id: 'tempo', label: 'Linea del tempo', lab: lazy(() => import('./TimelineLab')) },
  { id: 'mappa', label: 'Mappa 3D', lab: lazy(() => import('./MapLab')) },
  { id: 'quiz', label: 'Quiz', lab: lazy(() => import('./QuizLab')) },
  { id: 'esperimenti', label: 'Esperimenti', lab: Experiments },
  { id: 'miti', label: 'Falsi miti', lab: Myths },
  { id: 'interpretazioni', label: 'Interpretazioni', lab: Interpretations },
  { id: 'applicazioni', label: 'Applicazioni', lab: Applications },
  { id: 'formulario', label: 'Formulario', lab: Formulary },
]

export default function InsightsPage() {
  return <LabsPage title="Approfondimenti" base="/approfondimenti" labs={LABS} />
}
