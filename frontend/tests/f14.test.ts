import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as B from '../src/engine/bonds.ts'
import * as M from '../src/engine/molecules.ts'
import * as W from '../src/engine/weak.ts'

const near = (a: number, x: number, rel: number, what: string) => assert.ok(Math.abs(a - x) <= rel * Math.abs(x), `${what}: ${a} invece di ${x}`)
const z = (s: string) => B.ATOMS.find((a) => a.symbol === s)!.z
const v = (a: string, b: string) => B.verdict(z(a), z(b))

test('atomi: venti elementi con gusci e famiglia giusti', () => {
  assert.equal(B.ATOMS.length, 20)
  assert.deepEqual(B.atom(29).shells, [2, 8, 18, 1]); assert.deepEqual(B.atom(19).shells, [2, 8, 8, 1]); assert.equal(B.atom(8).need, 2); assert.equal(B.atom(1).need, 1)
  assert.deepEqual(B.ATOMS.filter((a) => a.family === 'gas nobile').map((a) => a.symbol), ['He', 'Ne', 'Ar'])
  for (const a of B.ATOMS) assert.equal(a.shells.reduce((s, e) => s + e, 0), a.z, a.symbol)
})

test('orbitali molecolari: ordini di legame noti', () => {
  const order = (s: string) => B.diatomic(B.atom(z(s)))!
  for (const [s, o] of [['H', 1], ['He', 0], ['Li', 1], ['C', 2], ['N', 3], ['O', 2], ['F', 1], ['Ne', 0], ['Na', 1], ['Mg', 0], ['S', 2], ['Cl', 1], ['Ar', 0], ['Ca', 0], ['Cu', 1]] as const) assert.equal(order(s).order, o, s)
  assert.equal(order('O').unpaired, 2, 'ossigeno paramagnetico'); assert.equal(order('N').unpaired, 0)
})

test('coppie: i casi da manuale', () => {
  for (const [a, b, kind] of [['H', 'H', 'covalente'], ['H', 'O', 'covalente polare'], ['C', 'H', 'covalente'], ['Na', 'Cl', 'ionico'], ['Mg', 'O', 'ionico'], ['He', 'He', 'nessuno'], ['Ne', 'Na', 'nessuno'], ['Ar', 'F', 'nessuno'], ['Cu', 'Cu', 'metallico'], ['Na', 'K', 'metallico'], ['Al', 'Cl', 'covalente polare'], ['Li', 'H', 'ionico'], ['Al', 'O', 'ionico'], ['Cl', 'Cl', 'covalente']] as const) assert.equal(v(a, b).kind, kind, a + b)
  assert.equal(v('H', 'O').formula, 'H₂O'); assert.equal(v('Na', 'Cl').formula, 'NaCl'); assert.equal(v('O', 'O').energy, 495); assert.equal(v('N', 'N').bond, 'N≡N'); assert.equal(v('Na', 'Cl').moved, 1)
  assert.equal(v('K', 'P').formula, 'K₃P'); assert.equal(v('K', 'P').known, false) // regola degli elettroni mancanti
  // ogni coppia dà una risposta completa, senza numeri impossibili
  for (const a of B.ATOMS) for (const b of B.ATOMS) {
    const r = B.verdict(a.z, b.z), c = B.curve(r)
    assert.ok(r.chem.length > 30 && r.phys.length > 60 && !/undefined|NaN|\bnull\b/.test(r.chem + r.phys + r.formula + r.name), r.key)
    assert.ok(c.lines.every((l) => l.y.every(Number.isFinite)) && c.depth < 0 && c.rest > 0.5 && c.rest < 5, r.key)
    assert.equal(r.bonds, r.kind !== 'nessuno'); assert.ok(B.progress(r, c, c.rest) === (r.bonds ? 1 : 0) && B.progress(r, c, c.r.at(-1)!) < 0.01, r.key)
  }
})

test('sale: il salto dell’elettrone e la profondità', () => {
  const r = v('Na', 'Cl'), c = B.curve(r)
  near(r.cost!, 1.526, 0.01, 'costo'); near(r.cross!, 9.44, 0.01, 'distanza del salto'); assert.ok(c.depth < -3.3 && c.depth > -4.6, `profondità ${c.depth}: la misura è circa −4,2 eV`)
  const ions = c.lines[0].y, i = ions.indexOf(Math.min(...ions)); near(c.r[i], 2.361, 0.02, 'minimo alla distanza misurata')
})

test('nuvole: regole di Slater', () => {
  const outer = (zz: number) => B.slater(zz).at(-1)!
  near(outer(1).zeta, 1, 1e-9, 'H'); near(outer(6).zeta * 2, 3.25, 1e-9, 'C'); near(outer(11).zeta * 3, 2.2, 1e-9, 'Na'); near(outer(29).zeta * 3.7, 3.7, 1e-9, 'Cu 4s')
  near(outer(1).peak, 0.529, 0.001, 'raggio di Bohr')
  const c = outer(6), p = B.sample(c, 4000, 3); let mean = 0
  for (let i = 0; i < p.length; i += 3) mean += Math.hypot(p[i], p[i + 1], p[i + 2]) / 4000
  near(mean, ((2 * c.star + 1) / (2 * c.zeta)) * B.BOHR, 0.03, 'raggio medio del campione')
})

test('molecole: distanze e angoli tornano', () => {
  const m = (id: string) => M.molecule(id).atoms.map((a) => a.at)
  const w = m('h2o'); near(M.distance(w[0], w[1]), 0.958, 1e-6, 'O–H'); near(M.angle(w[1], w[0], w[2]), 104.45, 1e-6, 'H–O–H')
  const a = m('nh3'); for (const [i, j] of [[1, 2], [1, 3], [2, 3]]) near(M.angle(a[i], a[0], a[j]), 106.67, 1e-6, 'H–N–H')
  const c = m('ch4'); for (const [i, j] of [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]) near(M.angle(c[i], c[0], c[j]), 109.471, 1e-4, 'tetraedro')
  const e = m('etanolo'); near(M.distance(e[0], e[1]), 1.512, 1e-6, 'C–C'); near(M.angle(e[0], e[1], e[2]), 107.8, 1e-6, 'C–C–O'); near(M.angle(e[7], e[1], e[8]), 108, 0.03, 'H–C–H')
  const b = m('c6h6'); near(M.distance(b[0], b[1]), 1.397, 1e-6, 'anello'); near(M.distance(b[0], b[6]), 1.084, 1e-6, 'C–H')
  for (const x of M.MOLECULES) {
    for (const [i, j] of x.bonds) assert.ok(M.distance(x.atoms[i].at, x.atoms[j].at) < 2.5, x.id)
    assert.equal(M.dipoleDirection(x) === null, x.dipole === 0, `dipolo di ${x.id}`)
  }
  const d = M.dipoleDirection(M.molecule('h2o'))!, o = w[0], h = [(w[1][0] + w[2][0]) / 2, (w[1][1] + w[2][1]) / 2, (w[1][2] + w[2][2]) / 2]
  assert.ok(d[0] * (o[0] - h[0]) + d[1] * (o[1] - h[1]) + d[2] * (o[2] - h[2]) > 0, 'il dipolo punta verso l’ossigeno')
})

test('reazioni: atomi conservati e bilancio vicino alla misura', () => {
  for (const r of M.REACTIONS) {
    const count = (side: [string, number][]) => { const c: Record<string, number> = {}; for (const [id, n] of side) for (const a of M.molecule(id).atoms) c[a.el] = (c[a.el] ?? 0) + n; return c }
    assert.deepEqual(count(r.left), count(r.right), r.id)
    const bonds = (side: [string, number][]) => side.reduce((s, [id, n]) => s + n * M.molecule(id).bonds.length, 0)
    assert.equal(r.broken.reduce((s, b) => s + b[2], 0), bonds(r.left), r.id); assert.equal(r.formed.reduce((s, b) => s + b[2], 0), bonds(r.right), r.id)
    near(M.balance(r).estimate, r.measured, 0.06, r.id)
  }
})

test('gas di argon: energia conservata, al freddo si raggruppa', () => {
  const g = W.gas(64, 0.08, 1.2), e0 = W.energy(g)
  W.advance(g, 400); assert.ok(Math.abs(W.energy(g) - e0) < 0.02 * 64, `energia ${e0} → ${W.energy(g)}`)
  const cold = W.gas(64, 0.08, 1.2), hot = W.gas(64, 0.08, 1.2)
  W.advance(cold, 6000, 0.005, 0.45); W.advance(hot, 6000, 0.005, 2.5)
  near(W.temperature(hot), 2.5, 0.15, 'termostato'); assert.ok(W.clustered(cold) > 0.5 && W.clustered(hot) < 0.15, `freddo ${W.clustered(cold)}, caldo ${W.clustered(hot)}`)
})
