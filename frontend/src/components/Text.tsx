import 'katex/dist/katex.min.css'
import katex from 'katex'
import Markdown, { type Components } from 'react-markdown'
import { Link } from 'react-router-dom'
import rehypeKatex from 'rehype-katex'
import remarkMath from 'remark-math'

const PAGES: Components = { a: ({ href = '', children: text }) => <AnyLink to={href}>{text}</AnyLink> }
const MATH = /(\$\$[\s\S]+?\$\$|\$[^$\n]+\$)/

/** Testo del modello: accetta anche \\( \\) e \\[ \\], e fuori dalle formule trasforma [n] in un collegamento alla fonte n. */
function withCitations(text: string, anchor: string) {
  const dollars = text.replace(/\\\[([\s\S]+?)\\\]/g, (_, f: string) => `\n$$${f.trim()}$$\n`).replace(/\\\((.+?)\\\)/g, (_, f: string) => `$${f.trim()}$`)
  return dollars.split(MATH).map((part, i) => (i % 2 ? part : part.replace(/\[(\d{1,2})\](?!\()/g, `[$1](#${anchor}-$1)`))).join('')
}

/**
 * Markdown con formule LaTeX: $in riga$ e $$centrate$$. I collegamenti con / restano nell'app, gli altri si aprono a parte.
 * Con anchor il testo viene dalla chat: valgono solo le citazioni, ogni altro collegamento o immagine potrebbe essere inventato.
 */
export default function Text({ children, anchor }: { children: string; anchor?: string }) {
  // remark-math centra solo le formule con i delimitatori su righe proprie
  const body = (anchor ? withCitations(children, anchor) : children).replace(/^[ \t]*\$\$(.+?)\$\$[ \t]*$/gm, (_, f: string) => `$$\n${f}\n$$`)
  const chat: Components = {
    a: ({ href, children: c }) => href?.startsWith('#' + anchor)
      ? <button type="button" className="cite" aria-label={`Vai alla fonte ${String(c)}`} onClick={() => document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>{c}</button>
      : <>{c}</>,
    img: () => null,
    h1: ({ children: c }) => <h3>{c}</h3>,
    h2: ({ children: c }) => <h3>{c}</h3>,
  }
  return (
    <div className="md">
      <Markdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]} components={anchor ? chat : PAGES}>{body}</Markdown>
    </div>
  )
}

/** Collegamento interno o esterno, secondo l'indirizzo. */
export function AnyLink({ to, children }: { to: string; children: React.ReactNode }) {
  return to.startsWith('/') ? <Link to={to}>{children}</Link> : <a href={to} target="_blank" rel="noreferrer">{children}</a>
}

/** Una formula sola. KaTeX scrive anche il MathML, letto dai lettori di schermo. */
export function Tex({ children }: { children: string }) {
  return <span dangerouslySetInnerHTML={{ __html: katex.renderToString(children, { throwOnError: false }) }} />
}
