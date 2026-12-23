/**
 * Calcola una formula LaTeX così come è scritta nel formulario: serve solo alle prove.
 * Un prodotto senza segno lega più della barra: hc/\lambda kT vale hc/(λkT), come si legge sulla carta.
 */
export type Value = number | ((x: number) => number)

const SKIP = /^(?:\\[,;!]|\\q?quad|\\left|\\right|\\displaystyle|\s|~)/
const tokenize = (tex: string) => {
  const out: string[] = []
  let s = tex
  while (s) {
    const skip = SKIP.exec(s)
    if (skip) { s = s.slice(skip[0].length); continue }
    const t = /^(?:\\[a-zA-Z]+|\d+(?:\{,\}\d+)?|.)/su.exec(s)![0]
    out.push(t)
    s = s.slice(t.length)
  }
  return out
}

export function evalTex(tex: string, vars: Record<string, Value>): number {
  const t = tokenize(tex)
  let i = 0
  const fail = (m: string): never => { throw new Error(`${m} in ${tex} alla posizione ${i} (${t[i]})`) }
  const eat = (x: string) => { if (t[i++] !== x) fail(`manca ${x}`) }
  const group = (): number => { eat('{'); const v = sum(); eat('}'); return v }
  const raw = (): string => { if (t[i] !== '{') return t[i++]; let s = ''; for (i++; t[i] !== '}'; i++) s += t[i]; i++; return s }
  // \frac12 e \frac1\lambda: senza graffe l'argomento è una sola cifra o un solo simbolo
  const argument = (): number => {
    if (t[i] === '{') return group()
    if (/^\d\d+$/.test(t[i])) { const d = t[i]; t.splice(i, 1, d[0], d.slice(1)) }
    return bare()
  }
  function bare(): number {
    const k = t[i++]
    if (/^\d/.test(k)) return Number(k.replace('{,}', '.'))
    if (k === '\\pi') return Math.PI
    let name = k
    if (t[i] === '_') { i++; name += '_' + raw() }
    if (t[i] === "'") { i++; name += "'" }
    const v = vars[name]
    return typeof v === 'number' ? v : fail(`simbolo senza valore: ${name}`)
  }
  function atom(): number {
    const k = t[i]
    let v: number
    if (k === '(' || k === '[') { i++; v = sum(); eat(k === '(' ? ')' : ']') }
    else if (k === '{') v = group()
    else if (k === '\\frac' || k === '\\tfrac') { i++; const a = argument(); v = a / argument() }
    else if (k === '\\sqrt') { i++; v = Math.sqrt(argument()) }
    else if (k === '\\sin' || k === '\\cos') { i++; const a = atom(); v = k === '\\sin' ? Math.sin(a) : Math.cos(a) }
    else v = bare()
    if (t[i] === '^') { i++; v = v ** argument() }
    return v
  }
  const starts = () => i < t.length && !['+', '-', '/', ')', ']', '}', '='].includes(t[i])
  const product = () => { let v = atom(); while (starts()) v *= atom(); return v }
  const ratio = () => { let v = product(); while (t[i] === '/') { i++; v /= product() } return v }
  function sum(): number {
    let sign = 1
    if (t[i] === '-') { sign = -1; i++ }
    let v = sign * ratio()
    while (t[i] === '+' || t[i] === '-') v += t[i++] === '+' ? ratio() : -ratio()
    return v
  }
  const v = sum()
  if (i !== t.length) fail('formula letta solo in parte')
  return v
}

/** Membri di un'uguaglianza: "a = b = c" diventa tre pezzi. */
export const sides = (tex: string) => tex.split(/(?<![a-z])=(?![^{]*\})/).map((s) => s.trim())
