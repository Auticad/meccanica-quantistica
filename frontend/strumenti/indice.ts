/**
 * Esporta teoria, esperimenti, formule e fondamenti nel file che il backend indicizza per ricerca e chat.
 * Dopo una modifica a quei testi: npm run indice. Un test controlla che il file sia aggiornato.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { ATOMI, BLACK_HOLES, blockText, CERN, QUOTA, FOUNDATION_CHAPTERS, LASER, type ChapterData } from '../src/content/chapters/index.ts'
import { APPLICATIONS, EXPERIMENTS } from '../src/content/experiments.ts'
import { FORMULAS, SYMBOLS, symbolsOf, unitText } from '../src/content/formulary.ts'
import { CHEMISTRY, MATHS, PHYSICS, type Topic } from '../src/content/foundations.ts'
import { INTERPRETATIONS, MYTHS } from '../src/content/insights.ts'
import { SOURCES, type SourceKey } from '../src/content/sources.ts'
import { slugOf } from '../src/text.ts'
import * as T from '../src/theory.ts'
import * as R from '../src/theoryRelativity.ts'

interface Passage { key: string; kind: string; node: string; heading: string; body: string; sources: { title: string; url: string }[]; link: string; lab: string | null }

export const FILE = new URL('../../backend/src/main/resources/content/pagine.json', import.meta.url)
const MAX = 1500

const LABS: [T.Theory, string, string][] = [
  [T.WAVES, '/onde', 'Equazione delle onde'], [T.LEVELS, '/schrodinger/livelli', 'Livelli di energia'], [T.TUNNEL, '/schrodinger/tunnel', 'Effetto tunnel'],
  [T.SLITS, '/schrodinger/fenditure', 'Doppia fenditura'], [T.HYDROGEN, '/schrodinger/idrogeno', 'Atomo di idrogeno'], [T.ENERGY, '/dirac/energie', 'Energie e antiparticelle'],
  [T.ZITTER, '/dirac/zitterbewegung', 'Zitterbewegung'], [T.KLEIN, '/dirac/klein', 'Paradosso di Klein'], [T.FINE, '/dirac/struttura-fine', 'Struttura fine'],
  [T.NOTATION, '/notazione', 'Notazione di Dirac'], [T.ENTANGLEMENT, '/entanglement/correlazioni', 'Entanglement'], [T.BELL, '/entanglement/bell', 'Test di Bell'],
  [T.CIRCUITS, '/computer/circuiti', 'Circuiti quantistici'], [T.SHOR, '/computer/shor', 'Algoritmo di Shor'], [R.MINKOWSKI, '/relativita/spaziotempo', 'Spazio-tempo'],
  [R.CLOCKS, '/relativita/orologi', 'Orologi'], [R.NET, '/relativita/rete', 'La rete della gravità'], [R.ORBITS_THEORY, '/relativita/orbite', 'Buco nero'], [R.TESTS, '/relativita/verifiche', 'Verifiche della relatività generale'],
]

/** Divide ai paragrafi, mai dentro una formula. */
function split(text: string): string[] {
  const out: string[] = []
  let now = ''
  for (const p of text.trim().split(/\n\s*\n/)) {
    if (now && now.length + p.length > MAX) { out.push(now); now = '' }
    now += (now ? '\n\n' : '') + p
  }
  return now ? [...out, now] : out
}

export function passages(): Passage[] {
  const out: Passage[] = []
  const cite = (keys: SourceKey[]) => keys.map((k) => ({ title: SOURCES[k].title, url: SOURCES[k].url }))
  const add = (kind: string, id: string, heading: string, text: string, link: string, lab: string | null = null, keys: SourceKey[] = []) =>
    split(text).forEach((body, i, all) => out.push({ key: `${kind.toLowerCase()}/${id}/${i + 1}`, kind, node: `${kind.toLowerCase()}:${id.replace(/\/(intuizione|oggi|derivazione|esercizio)$/, '')}`, heading: heading + (all.length > 1 ? ` (${i + 1} di ${all.length})` : ''), body, sources: cite(keys), link, lab }))

  for (const [t, path, name] of LABS) {
    add('TEORIA', `${path.slice(1)}/intuizione`, `${name}: intuizione`, t.intuition, path, path)
    if (t.today) add('TEORIA', `${path.slice(1)}/oggi`, `${name}: usi attuali e curiosità`, [...t.today.uses, ...t.today.facts].map((f) => `**${f.name}.** ${f.text}`).join('\n\n'), path, path)
    add('TEORIA', `${path.slice(1)}/derivazione`, `${name}: derivazione`, t.derivation, path, path)
  }
  const topics = (list: Topic[], page: string) => list.forEach((t) => {
    const id = slugOf(t.title)
    add('FONDAMENTI', id, t.title, t.text, `/fondamenti/${page}?apri=${id}`)
    add('FONDAMENTI', `${id}/esercizio`, `${t.title}, esercizio svolto`, `${t.ask}\n\nSoluzione. ${t.answer}`, `/fondamenti/${page}?apri=${id}`)
  })
  topics(MATHS, 'matematica')
  topics(PHYSICS, 'fisica')
  topics(CHEMISTRY, 'chimica')
  const chapter = (kind: string, c: ChapterData, path: string) => {
    const all = c.sections.flatMap((s) => s.parts.flatMap((p) => p.blocks.map(blockText))).join('\n')
    const sources = [...new Map([...all.matchAll(/\[([^\]]+)\]\((https:[^)\s]+)\)/g)].map((m) => [m[2], { title: m[1], url: m[2] }])).values()]
    // il capitolo dei fondamenti è lo stesso argomento della voce breve; quelli sui laser hanno un nome che si capisce da solo
    const series = { LASER: 'Laser', BUCO_NERO: 'Buchi neri', CERN: 'CERN', RELATIVITA: 'Relatività', ATOMI: 'Atomi e legami' }[kind], title = /^Hawking/.test(c.title) ? c.title : c.title.charAt(0).toLowerCase() + c.title.slice(1)
    const node = series ? `${kind.toLowerCase()}:${c.id}` : `fondamenti:${slugOf(c.title)}`, name = series ? `${series}, ${title}` : c.title
    c.sections.forEach((s, i) => {
    const link = path + (i ? `?par=${i + 1}` : '')
    for (const p of s.parts) {
      const text = p.blocks.map(blockText).filter((x) => x.trim() && !x.trim().startsWith('Fonti:')).join('\n\n'), id = `${c.id}/${i + 1}-${slugOf(p.title)}`
      if (text && !/^Per approfondire|^Quiz$/.test(p.title)) out.push(...split(text).map((body, n, all) => ({ key: `${kind.toLowerCase()}/capitolo/${id}/${n + 1}`, kind, node, heading: `${name}: ${p.title.toLowerCase() === s.title.toLowerCase() ? s.title : `${s.title}, ${p.title}`}${all.length > 1 ? ` (${n + 1} di ${all.length})` : ''}`, body, sources, link, lab: link })))
      const ex = p.blocks.flatMap((b) => (typeof b === 'object' && 'exercises' in b ? b.exercises : []))
      ex.forEach((e, n) => out.push({ key: `${kind.toLowerCase()}/capitolo/${id}/esercizio-${n + 1}`, kind, node, heading: `${name}, esercizio svolto ${n + 1}`, body: `${e.ask}\n\nSoluzione. ${e.answer}`, sources, link, lab: link }))
    }
    })
  }
  for (const c of LASER) chapter('LASER', c, `/laser/${c.id}`)
  for (const c of BLACK_HOLES) chapter('BUCO_NERO', c, `/buchi-neri/${c.id}`)
  for (const c of ATOMI) chapter('ATOMI', c, `/atomi/${c.id}`)
  for (const c of CERN) chapter('CERN', c, `/cern/${c.id}`)
  chapter('RELATIVITA', QUOTA, '/relativita/quota')
  for (const { page, chapter: c } of Object.values(FOUNDATION_CHAPTERS)) chapter('FONDAMENTI', c, `/fondamenti/${page}/${c.id}`)
  for (const x of EXPERIMENTS) add('ESPERIMENTO', x.id, `${x.name}, ${x.who}, ${x.year}`, `Domanda. ${x.question}\nApparato. ${x.setup}\nRisultato. ${x.result}\nChe cosa cambia. ${x.change}`, `/approfondimenti/esperimenti?apri=${x.id}`, x.lab?.[0], x.sources)
  for (const m of MYTHS) add('MITO', slugOf(m.claim), `Falso mito: ${m.claim}`, `${m.truth} ${m.why}`, `/approfondimenti/miti?apri=${slugOf(m.claim)}`, m.lab?.[0], [m.source])
  for (const i of INTERPRETATIONS) add('INTERPRETAZIONE', slugOf(i.name), `Interpretazione: ${i.name}`, `La funzione d’onda è: ${i.wave}.\nUna misura: ${i.measure}.\nIl caso è: ${i.chance}.\nCorrelazioni a distanza: ${i.distance}.\nPrevede risultati diversi: ${i.test}.\nPunto di forza: ${i.strong}.\nDifficoltà: ${i.weak}.`.replace(/\.\./g, '.'), '/approfondimenti/interpretazioni', null, [i.source])
  for (const a of APPLICATIONS) add('APPLICAZIONE', a.id, `Applicazione: ${a.name}`, `${a.idea}\n\n${a.how}`, `/approfondimenti/applicazioni?apri=${a.id}`, a.lab[0], a.sources)
  for (const f of FORMULAS) add('FORMULA', slugOf(f.name), `Formula: ${f.name}`, `$$${f.tex}$$\nSimboli: ${symbolsOf(f).map((k) => `$${SYMBOLS[k][0]}$ ${SYMBOLS[k][1]} (${unitText(SYMBOLS[k][2])})`).join('; ')}.${f.note ? `\n${f.note}` : ''}`, `/approfondimenti/formulario?cerca=${encodeURIComponent(f.name)}`, f.lab, [f.source])
  return out.map((p) => ({ ...p, lab: p.lab ?? null }))
}

export const render = () => JSON.stringify(passages(), null, 1) + '\n'
export const current = () => readFileSync(FILE, 'utf8')

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(FILE, render())
  console.log(`${passages().length} brani in content/pagine.json`)
}
