// Calcolatore per la notazione di Dirac: legge espressioni come (|0> + i|1>)/√2, <+|X|0>, |0><1|, H⊗I |00>.
// Ogni valore è una matrice complessa: numero 1×1, ket N×1, bra 1×N, operatore N×N.

export interface C { re: number; im: number }
export interface Matrix { rows: number; cols: number; v: C[] }
export type Kind = 'numero' | 'ket' | 'bra' | 'operatore'

const c = (re: number, im = 0): C => ({ re, im })
export const mul = (a: C, b: C): C => c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re)
const plus = (a: C, b: C): C => c(a.re + b.re, a.im + b.im)
export const abs2 = (a: C) => a.re * a.re + a.im * a.im
const matrix = (rows: number, cols: number, f: (r: number, k: number) => C): Matrix => ({ rows, cols, v: Array.from({ length: rows * cols }, (_, i) => f(Math.floor(i / cols), i % cols)) })
const scalar = (z: C): Matrix => ({ rows: 1, cols: 1, v: [z] })
const op = (...v: (C | number)[]): Matrix => ({ rows: 2, cols: 2, v: v.map((x) => (typeof x === 'number' ? c(x) : x)) })
export const at = (m: Matrix, r: number, k: number) => m.v[r * m.cols + k]

const S = Math.SQRT1_2
const I = c(0, 1)
export const OPERATORS: Record<string, Matrix> = {
  I: op(1, 0, 0, 1),
  X: op(0, 1, 1, 0),
  Y: op(0, c(0, -1), I, 0),
  Z: op(1, 0, 0, -1),
  H: op(S, S, S, -S),
  S: op(1, 0, 0, I),
  T: op(1, 0, 0, c(S, S)),
}
const KETS: Record<string, C[]> = { '0': [c(1), c(0)], '1': [c(0), c(1)], '+': [c(S), c(S)], '-': [c(S), c(-S)], i: [c(S), c(0, S)], '-i': [c(S), c(0, -S)] }

const MAX = 8 // tre qubit
const isScalar = (m: Matrix) => m.rows === 1 && m.cols === 1

export function dagger(m: Matrix): Matrix {
  return matrix(m.cols, m.rows, (r, k) => { const z = at(m, k, r); return c(z.re, -z.im) })
}
export function kron(a: Matrix, b: Matrix): Matrix {
  if (Math.max(a.rows * b.rows, a.cols * b.cols) > MAX) throw new Error('Si possono usare al massimo tre qubit.')
  return matrix(a.rows * b.rows, a.cols * b.cols, (r, k) => mul(at(a, Math.floor(r / b.rows), Math.floor(k / b.cols)), at(b, r % b.rows, k % b.cols)))
}
const scale = (m: Matrix, z: C): Matrix => ({ ...m, v: m.v.map((x) => mul(x, z)) })

export function kindOf(m: Matrix): Kind {
  if (isScalar(m)) return 'numero'
  if (m.cols === 1) return 'ket'
  if (m.rows === 1) return 'bra'
  return 'operatore'
}

function product(a: Matrix, b: Matrix): Matrix {
  if (isScalar(a)) return scale(b, a.v[0])
  if (isScalar(b)) return scale(a, b.v[0])
  if (a.cols === b.rows) return matrix(a.rows, b.cols, (r, k) => {
    let s = c(0)
    for (let i = 0; i < a.cols; i++) s = plus(s, mul(at(a, r, i), at(b, i, k)))
    return s
  })
  // |0>|1> e <0|<1| sono la forma breve del prodotto tensoriale
  if ((a.cols === 1 && b.cols === 1) || (a.rows === 1 && b.rows === 1)) return kron(a, b)
  if (kindOf(a) === 'ket' && kindOf(b) === 'operatore') throw new Error('Un operatore agisce sul ket che ha alla sua destra: scrivi prima l’operatore, poi il ket.')
  if (kindOf(a) === 'operatore' && kindOf(b) === 'bra') throw new Error('Un operatore agisce sul bra che ha alla sua sinistra: scrivi prima il bra, poi l’operatore.')
  throw new Error(`Le dimensioni non si accordano: ${kindOf(a)} ${a.rows}×${a.cols} per ${kindOf(b)} ${b.rows}×${b.cols}. Controlla il numero di qubit.`)
}

function sum(a: Matrix, b: Matrix, sign: number): Matrix {
  if (kindOf(a) !== kindOf(b)) throw new Error(`Non si possono sommare un ${kindOf(a)} e un ${kindOf(b)}: vivono in spazi diversi.`)
  if (a.rows !== b.rows || a.cols !== b.cols) throw new Error('Non si possono sommare stati con un numero diverso di qubit.')
  return { ...a, v: a.v.map((z, i) => c(z.re + sign * b.v[i].re, z.im + sign * b.v[i].im)) }
}

type Token = { t: 'val'; m: Matrix } | { t: 'sym'; s: string }

function basis(label: string): Matrix {
  const l = label.trim()
  const whole = Object.hasOwn(KETS, l) ? KETS[l] : undefined
  if (whole) return { rows: 2, cols: 1, v: whole }
  if (!/^[01+-]+$/.test(l)) throw new Error(`Non conosco lo stato «${l}». Puoi usare 0, 1, +, −, i, −i, oppure più qubit insieme, come 01.`)
  return [...l].map((q): Matrix => ({ rows: 2, cols: 1, v: KETS[q] })).reduce(kron)
}

function tokenize(text: string): Token[] {
  const s = text.replaceAll('⟨', '<').replaceAll('⟩', '>').replaceAll('−', '-').replaceAll(',', '.').replaceAll('π', 'pi').replaceAll('ψ', '?')
  const out: Token[] = []
  const val = (m: Matrix) => out.push({ t: 'val', m })
  let p = 0
  const take = (re: RegExp) => { const m = re.exec(s.slice(p)); if (m) p += m[0].length; return m }
  while (p < s.length) {
    let m
    if (take(/^\s+/)) continue
    if ((m = take(/^<([^|<>]+)\|/))) {
      val(dagger(basis(m[1])))
      // <0|1>: la barra è in comune tra bra e ket
      if ((m = take(/^\s*([01+\-i]+)\s*>/))) val(basis(m[1]))
      continue
    }
    if ((m = take(/^\|([^|<>]+)>/))) { val(basis(m[1])); continue }
    if ((m = take(/^\d+\.?\d*|^\.\d+/))) { val(scalar(c(Number(m[0])))); continue }
    if (take(/^pi(?![a-z])/)) { val(scalar(c(Math.PI))); continue }
    if (take(/^i(?![a-z])/)) { val(scalar(I)); continue }
    if (take(/^(sqrt|√)/)) { out.push({ t: 'sym', s: '√' }); continue }
    if (take(/^exp/)) { out.push({ t: 'sym', s: 'exp' }); continue }
    if ((m = take(/^[IXYZHST]/))) { val(OPERATORS[m[0]]); continue }
    if ((m = take(/^[()+\-*/⊗†']/))) { out.push({ t: 'sym', s: m[0] === "'" ? '†' : m[0] }); continue }
    if (s[p] === '|' || s[p] === '<' || s[p] === '>') throw new Error('Un ket si scrive |0>, un bra <0|. Controlla barre e parentesi angolari.')
    throw new Error(`Non riconosco «${text[p] ?? s[p]}». Operatori disponibili: ${Object.keys(OPERATORS).join(', ')}.`)
  }
  return out
}

export function evaluate(text: string): Matrix {
  if (text.length > 200) throw new Error('L’espressione è troppo lunga (massimo 200 caratteri).')
  const tokens = tokenize(text)
  if (!tokens.length) throw new Error('Scrivi un’espressione, per esempio (|0> + |1>)/√2.')
  let i = 0
  const sym = () => { const t = tokens[i]; return t?.t === 'sym' ? t.s : null }
  const eat = (s: string) => (sym() === s ? (i++, true) : false)
  const number = (m: Matrix, what: string) => { if (!isScalar(m)) throw new Error(`${what} vuole un numero.`); return m.v[0] }

  function additive(): Matrix {
    let a = term()
    for (;;) {
      if (eat('+')) a = sum(a, term(), 1)
      else if (eat('-')) a = sum(a, term(), -1)
      else return a
    }
  }
  function term(): Matrix {
    let a = signed()
    for (;;) {
      if (eat('*')) a = product(a, signed())
      else if (eat('⊗')) a = kron(a, signed())
      else if (eat('/')) {
        const z = number(signed(), 'La divisione')
        if (abs2(z) === 0) throw new Error('Non si può dividere per zero.')
        a = scale(a, c(z.re / abs2(z), -z.im / abs2(z)))
      } else if (tokens[i]?.t === 'val' || ['(', '√', 'exp'].includes(sym() ?? '')) a = product(a, postfix())
      else return a
    }
  }
  function signed(): Matrix {
    if (eat('-')) return scale(signed(), c(-1))
    if (eat('+')) return signed()
    return postfix()
  }
  function postfix(): Matrix {
    let a = atom()
    while (eat('†')) a = dagger(a)
    return a
  }
  function atom(): Matrix {
    const t = tokens[i++]
    if (!t) throw new Error('L’espressione è incompleta.')
    if (t.t === 'val') return t.m
    if (t.s === '(') {
      const a = additive()
      if (!eat(')')) throw new Error('Manca una parentesi chiusa.')
      return a
    }
    if (t.s === '√') {
      const z = number(atom(), 'La radice')
      const r = Math.sqrt(abs2(z)) ** 0.5
      const f = Math.atan2(z.im, z.re) / 2
      return scalar(c(r * Math.cos(f), r * Math.sin(f)))
    }
    if (t.s === 'exp') {
      const z = number(atom(), 'L’esponenziale')
      return scalar(c(Math.exp(z.re) * Math.cos(z.im), Math.exp(z.re) * Math.sin(z.im)))
    }
    throw new Error(`Non mi aspettavo «${t.s}» in quel punto.`)
  }
  const r = additive()
  if (i < tokens.length) throw new Error(sym() === ')' ? 'C’è una parentesi chiusa di troppo.' : 'L’espressione non è chiara: controlla i segni.')
  return r
}

export const norm2 = (m: Matrix) => m.v.reduce((s, z) => s + abs2(z), 0)

/** Vettore di Bloch di un ket di un qubit, normalizzato prima del calcolo. */
export function bloch(m: Matrix): [number, number, number] {
  const n = norm2(m)
  const [a, b] = m.v
  return [(2 * (a.re * b.re + a.im * b.im)) / n, (2 * (a.re * b.im - a.im * b.re)) / n, (abs2(a) - abs2(b)) / n]
}

const same = (a: Matrix, b: Matrix) => a.v.every((z, i) => Math.hypot(z.re - b.v[i].re, z.im - b.v[i].im) < 1e-9)
const identity = (n: number) => matrix(n, n, (r, k) => c(r === k ? 1 : 0))
export const isHermitian = (m: Matrix) => m.rows === m.cols && same(m, dagger(m))
export const isUnitary = (m: Matrix) => m.rows === m.cols && same(product(dagger(m), m), identity(m.rows))
export const isProjector = (m: Matrix) => isHermitian(m) && same(product(m, m), m)

// --- scrittura in LaTeX, con le forme esatte più comuni

const EXACT: [number, string][] = [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [0.5, '\\tfrac{1}{2}'], [S, '\\tfrac{1}{\\sqrt2}'], [S / 2, '\\tfrac{1}{2\\sqrt2}'], [0.25, '\\tfrac{1}{4}'], [0.125, '\\tfrac{1}{8}'], [Math.SQRT2, '\\sqrt2'], [Math.sqrt(3), '\\sqrt3'], [1 / Math.sqrt(3), '\\tfrac{1}{\\sqrt3}'], [Math.sqrt(3) / 2, '\\tfrac{\\sqrt3}{2}'], [1.5, '\\tfrac{3}{2}'], [0.75, '\\tfrac{3}{4}'], [2 / 3, '\\tfrac{2}{3}'], [1 / 3, '\\tfrac{1}{3}'], [0.6, '\\tfrac{3}{5}'], [0.8, '\\tfrac{4}{5}']]
function realTex(v: number): string {
  const e = EXACT.find(([x]) => Math.abs(Math.abs(v) - x) < 1e-9)
  return (v < 0 ? '-' : '') + (e ? e[1] : Number(Math.abs(v).toPrecision(4)).toString().replace('.', '{,}').replace(/e([+-]\d+)/, (_, x: string) => `\\cdot10^{${Number(x)}}`))
}
export function complexTex(z: C): string {
  const re = Math.abs(z.re) < 1e-10 ? 0 : z.re
  const im = Math.abs(z.im) < 1e-10 ? 0 : z.im
  if (im === 0) return re === 0 ? '0' : realTex(re)
  const unit = Math.abs(Math.abs(im) - 1) < 1e-9
  const i = unit ? (im < 0 ? '-i' : 'i') : realTex(im) + '\\,i'
  return re === 0 ? i : realTex(re) + (im > 0 ? '+' : '') + i
}
export function matrixTex(m: Matrix): string {
  if (isScalar(m)) return complexTex(m.v[0])
  return `\\begin{pmatrix}${Array.from({ length: m.rows }, (_, r) => Array.from({ length: m.cols }, (_, k) => complexTex(at(m, r, k))).join(' & ')).join(' \\\\[4pt] ')}\\end{pmatrix}`
}
/** Lo stesso valore scritto con ket e bra della base. */
export function diracTex(m: Matrix): string {
  if (isScalar(m)) return complexTex(m.v[0])
  const bits = (n: number, size: number) => n.toString(2).padStart(Math.log2(size), '0')
  const terms: string[] = []
  for (let r = 0; r < m.rows; r++) for (let k = 0; k < m.cols; k++) {
    const z = at(m, r, k)
    if (Math.hypot(z.re, z.im) < 1e-10) continue
    const name = (m.rows > 1 ? `|${bits(r, m.rows)}\\rangle` : '') + (m.cols > 1 ? `\\langle ${bits(k, m.cols)}|` : '')
    const t = complexTex(z)
    const mixed = Math.abs(z.re) > 1e-10 && Math.abs(z.im) > 1e-10
    terms.push((mixed ? `\\left(${t}\\right)` : t === '1' ? '' : t === '-1' ? '-' : t) + name)
  }
  return terms.length ? terms.join('+').replaceAll('+-', '-') : '0'
}
