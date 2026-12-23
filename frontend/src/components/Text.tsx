import 'katex/dist/katex.min.css'
import katex from 'katex'
import Markdown from 'react-markdown'
import { Link } from 'react-router-dom'
import rehypeKatex from 'rehype-katex'
import remarkMath from 'remark-math'

/** Markdown con formule LaTeX: $in riga$ e $$centrate$$. I collegamenti con / restano nell'app, gli altri si aprono a parte. */
export default function Text({ children }: { children: string }) {
  // remark-math centra solo le formule con i delimitatori su righe proprie
  const body = children.replace(/^\$\$(.+)\$\$$/gm, (_, f: string) => `$$\n${f}\n$$`)
  return (
    <div className="md">
      <Markdown
        remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}
        components={{ a: ({ href = '', children: text }) => (href.startsWith('/') ? <Link to={href}>{text}</Link> : <a href={href} target="_blank" rel="noreferrer">{text}</a>) }}
      >{body}</Markdown>
    </div>
  )
}

/** Una formula sola. KaTeX scrive anche il MathML, letto dai lettori di schermo. */
export function Tex({ children }: { children: string }) {
  return <span dangerouslySetInnerHTML={{ __html: katex.renderToString(children, { throwOnError: false }) }} />
}
