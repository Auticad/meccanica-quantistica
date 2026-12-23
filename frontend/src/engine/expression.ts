// Legge una formula V(x) scritta dall'utente. Nessun eval: si accettano solo numeri, x, operatori e le funzioni elencate.
const FUNCTIONS: Record<string, (v: number) => number> = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, sqrt: Math.sqrt, abs: Math.abs,
  cosh: Math.cosh, sinh: Math.sinh, tanh: Math.tanh, step: (v) => (v >= 0 ? 1 : 0),
}
const CONSTANTS: Record<string, number> = { pi: Math.PI, e: Math.E }
type Node = (x: number) => number

export const functionNames = Object.keys(FUNCTIONS)

export function parseExpression(text: string): Node {
  if (text.length > 200) throw new Error('La formula è troppo lunga (massimo 200 caratteri).')
  const tokens = text.replaceAll(',', '.').match(/\d+\.?\d*(?:e[+-]?\d+)?|\.\d+|[a-z]+|\S/gi) ?? []
  let i = 0
  const eat = (t: string) => (tokens[i] === t ? (i++, true) : false)

  function sum(): Node {
    let a = product()
    for (;;) {
      if (eat('+')) { const l = a, r = product(); a = (x) => l(x) + r(x) }
      else if (eat('-')) { const l = a, r = product(); a = (x) => l(x) - r(x) }
      else return a
    }
  }
  function product(): Node {
    let a = unary()
    for (;;) {
      if (eat('*')) { const l = a, r = unary(); a = (x) => l(x) * r(x) }
      else if (eat('/')) { const l = a, r = unary(); a = (x) => l(x) / r(x) }
      else return a
    }
  }
  function unary(): Node {
    if (eat('-')) { const a = unary(); return (x) => -a(x) }
    if (eat('+')) return unary()
    const base = atom()
    if (eat('^')) { const p = unary(); return (x) => base(x) ** p(x) }
    return base
  }
  function atom(): Node {
    const t = tokens[i++]
    if (t === undefined) throw new Error('La formula è incompleta.')
    if (t === '(') {
      const a = sum()
      if (!eat(')')) throw new Error('Manca una parentesi chiusa.')
      return a
    }
    if (/^[\d.]/.test(t)) { const v = Number(t); if (Number.isNaN(v)) throw new Error(`Numero non valido: ${t}`); return () => v }
    const name = t.toLowerCase()
    if (name === 'x') return (x) => x
    if (Object.hasOwn(CONSTANTS, name)) return () => CONSTANTS[name]
    if (Object.hasOwn(FUNCTIONS, name)) {
      if (!eat('(')) throw new Error(`Dopo ${name} serve una parentesi.`)
      const a = sum()
      if (!eat(')')) throw new Error('Manca una parentesi chiusa.')
      return (x) => FUNCTIONS[name](a(x))
    }
    throw new Error(`Non riconosco «${t}».`)
  }
  const f = sum()
  if (i < tokens.length) throw new Error(`Non riconosco «${tokens[i]}». Ricorda il segno * nelle moltiplicazioni.`)
  return f
}
