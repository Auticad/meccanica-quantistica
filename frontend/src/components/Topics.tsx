import { Link } from 'react-router-dom'
import { FOUNDATION_CHAPTERS } from '../content/chapters'
import type { Topic } from '../content/foundations'
import { slugOf } from '../text'
import Fold from './Fold'
import Text from './Text'

/** Argomenti da aprire uno alla volta, ciascuno con un esercizio e la soluzione. In stampa sono tutti aperti. */
export default function Topics({ topics }: { topics: Topic[] }) {
  return (
    <section className="card topics" aria-label="Argomenti">
      {topics.map((t) => (
        <Fold key={t.title} id={slugOf(t.title)} title={t.title} note={t.chapter && 'capitolo completo'} group="argomenti">
          <div className="reading">
            <Text>{t.text}</Text>
            {t.chapter && <p><Link className="btn btn-primary no-print" to={`/fondamenti/${FOUNDATION_CHAPTERS[t.chapter].page}/${t.chapter}`}>Leggi il capitolo completo →</Link></p>}
            <div className="exercise">
              <h3>Esercizio</h3>
              <Text>{t.ask}</Text>
              <details><summary className="link-like">Soluzione</summary><Text>{t.answer}</Text></details>
            </div>
          </div>
        </Fold>
      ))}
    </section>
  )
}
