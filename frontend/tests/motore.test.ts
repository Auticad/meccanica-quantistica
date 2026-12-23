import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { kinetic, waveNumber } from '../src/engine/constants.ts'
import { bloch, diracTex, evaluate, isHermitian, isProjector, isUnitary } from '../src/engine/braket.ts'
import { DiracPacket, kleinExact, kleinSmooth, launchDirac } from '../src/engine/dirac.ts'
import { ALPHA, bohr, diracExact, diracNumeric, levelName, levelsOf } from '../src/engine/diracAtom.ts'
import { PRESETS, qft, Register, runCircuit } from '../src/engine/circuit.ts'
import { BellRun, BEST, chsh, chshMax, hidden, lengthOf, quantum, steer, twoQubit, type Family, type V3 } from '../src/engine/entangle.ts'
import { bases, decode, distribution, NUMBERS, order, powMod, registerSize } from '../src/engine/shor.ts'
import { fraction, planck, rayleighJeans, SIGMA, WIEN } from '../src/engine/blackbody.ts'
import { bestExponent, bondEnergy, HARTREE_EV, minimum } from '../src/engine/molecule.ts'
import { ELEMENTS, element } from '../src/engine/atoms.ts'
import { captured, partial, target } from '../src/engine/fourier.ts'
import { same, unitDimension } from '../src/engine/units.ts'
import { FORMULAS, SYMBOLS, symbolsOf, termDimension, unitText } from '../src/content/formulary.ts'
import { SOURCES } from '../src/content/sources.ts'
import { addVelocities, ARCSEC, boost, boundOrbit, CRITICAL_B, deflection, einsteinAdvance, geodesic, interval, muons, ORBITS, orbitAdvance, potential, satelliteClock, SUN_RADIUS, SUN_RG, twins } from '../src/engine/relativity.ts'
import { parseExpression } from '../src/engine/expression.ts'
import { FFT } from '../src/engine/fft.ts'
import { A0, angular, cloud, hydrogenLevel, meanRadius, mulberry, radial } from '../src/engine/hydrogen.ts'
import { launch, obstacle, type ObstacleKind } from '../src/engine/obstacles.ts'
import { freeWidth, groupVelocity, Packet } from '../src/engine/packet.ts'
import { barrierExact, finiteWellLevels, oscillator, oscillatorLevels, transmission, wellLevels } from '../src/engine/potentials.ts'
import { DoubleSlit } from '../src/engine/slits.ts'
import { mean, solveStationary } from '../src/engine/stationary.ts'
import { Cord } from '../src/engine/wave.ts'

const K = kinetic()
const TARGET = 1e-3 // obiettivo del progetto: errore relativo sotto lo 0,1%
const near = (got: number, want: number, tol: number, what: string) =>
  assert.ok(Math.abs(got - want) <= tol * Math.max(Math.abs(want), 1e-12), `${what}: ottenuto ${got}, atteso ${want}`)

test('ħ²/2m dell’elettrone vale 0,0381 eV·nm²', () => near(K, 0.0380998, 1e-6, 'k'))

test('buca infinita: 10 livelli', () => {
  const s = solveStationary(() => 0, 0, 2, K, 10)
  wellLevels(2, K, 10).forEach((e, i) => near(s.states[i].energy, e, TARGET, `n=${i + 1}`))
})

test('oscillatore: 10 livelli e principio di indeterminazione', () => {
  const s = solveStationary(oscillator(0.5, K), -4, 4, K, 10)
  oscillatorLevels(0.5, 10).forEach((e, i) => near(s.states[i].energy, e, TARGET, `n=${i}`))
  // <V> = E/2, quindi σx·σk = ½ nello stato fondamentale
  const sx = Math.sqrt(mean(s, 0, (x) => x * x))
  const sk = Math.sqrt((s.states[0].energy - mean(s, 0, oscillator(0.5, K))) / K)
  near(sx * sk, 0.5, TARGET, 'σx·σk')
})

test('buca finita: tutti i livelli legati, per più larghezze e profondità', () => {
  for (const [L, V0] of [[1, 2], [2, 1], [3, 5], [1.37, 3.3]]) {
    const exact = finiteWellLevels(L, V0, K)
    const reach = L / 2 + 8 / Math.sqrt((V0 - exact.at(-1)!) / K)
    const s = solveStationary((x) => (Math.abs(x) < L / 2 ? 0 : V0), -reach, reach, K, exact.length, 4800)
    exact.forEach((e, i) => near(s.states[i].energy, e, TARGET, `L=${L} V0=${V0} n=${i + 1}`))
  }
})

test('buca finita molto profonda: tende alla buca infinita', () => near(finiteWellLevels(2, 1e7, K)[0], wellLevels(2, K, 1)[0], TARGET, 'E1'))

test('gli stati sono ortonormali, anche quasi degeneri', () => {
  const s = solveStationary((x) => 3 * ((x / 1.2) ** 2 - 1) ** 2, -3, 3, K, 6)
  const h = s.x[1] - s.x[0]
  assert.ok(s.states[1].energy - s.states[0].energy < 1e-3)
  for (let i = 0; i < 6; i++) for (let j = 0; j <= i; j++) {
    const dot = s.states[i].psi.reduce((a, p, q) => a + p * s.states[j].psi[q] * h, 0)
    assert.ok(Math.abs(dot - (i === j ? 1 : 0)) < 1e-6, `<${i}|${j}> = ${dot}`)
  }
})

test('potenziali senza soluzione esatta: accordo con SciPy', () => {
  const ref = JSON.parse(readFileSync(new URL('./riferimenti.json', import.meta.url), 'utf8'))
  for (const [name, c] of Object.entries<{ formula: string; half: number; energies: number[] }>(ref)) {
    const s = solveStationary(parseExpression(c.formula), -c.half, c.half, K, c.energies.length)
    c.energies.forEach((e, i) => near(s.states[i].energy, e, TARGET, `${name} n=${i}`))
  }
})

test('FFT: andata e ritorno, e confronto con la definizione', () => {
  const n = 64
  const re = Float64Array.from({ length: n }, (_, i) => Math.sin(i * i))
  const im = Float64Array.from({ length: n }, (_, i) => Math.cos(3 * i))
  const [r, m] = [re.slice(), im.slice()]
  const f = new FFT(n)
  f.run(r, m)
  let [a, b] = [0, 0]
  for (let i = 0; i < n; i++) {
    const t = (-2 * Math.PI * 5 * i) / n
    a += re[i] * Math.cos(t) - im[i] * Math.sin(t)
    b += re[i] * Math.sin(t) + im[i] * Math.cos(t)
  }
  near(r[5], a, 1e-9, 're'); near(m[5], b, 1e-9, 'im')
  f.run(r, m, true)
  r.forEach((v, i) => assert.ok(Math.abs(v - re[i]) < 1e-12))
})

test('pacchetto libero: velocità, allargamento, norma', () => {
  const p = new Packet({ width: 80, n: 2048, x0: -15, sigma: 1.5, energy: 1 })
  p.step(0.02, 2000)
  const o = p.observe()
  near(o.norm, 1, 1e-9, 'norma')
  near(o.x, -15 + groupVelocity(1) * 40, TARGET, 'posizione')
  near(o.sx, freeWidth(1.5, 40), TARGET, 'larghezza')
  assert.ok(o.sx * o.sk >= 0.5)
})

test('barriera: matrici di trasferimento contro formula esatta', () => {
  const V = (x: number) => (x > 0 && x < 0.5 ? 1.5 : 0)
  for (const E of [0.1, 0.7, 1.2, 1.499, 1.6, 2.5, 6]) near(transmission(E, V, 0, 0.5, K), barrierExact(E, 1.5, 0.5, K), 1e-6, `E=${E}`)
  near(barrierExact(1.5, 1.5, 0.5, K), barrierExact(1.4999999, 1.5, 0.5, K), 1e-5, 'E=V0')
})

test('effetto tunnel nel tempo: la parte passata coincide con la media di T sullo spettro', () => {
  const cases: [ObstacleKind, number, number, number, number][] = [['barriera', 1, 1.5, 0.3, 0], ['barriera', 2, 1, 1.2, 0], ['doppia', 1, 1, 0.2, 0.7], ['gradino', 1, 0.7, 0, 0], ['gradino', 0.5, 1, 0, 0]]
  for (const [kind, E, V0, d, gap] of cases) {
    const o = obstacle(kind, V0, d, gap)
    if (kind === 'barriera') near(o.transmission(E), barrierExact(E, V0, d, K), 1e-6, `T ${E}`)
    const { packet, expected, duration } = launch(o, E)
    packet.step(0.02, Math.round(duration / 0.02))
    const got = packet.observe(o.end / 2)
    assert.ok(Math.abs(got.right - expected) < 0.005, `${kind} E=${E} V0=${V0}: ottenuto ${got.right}, atteso ${expected}`)
    near(got.norm, 1, 1e-9, 'norma')
  }
})

test('doppia fenditura: massimo al centro, minimi dove i cammini differiscono di mezza onda', () => {
  const o = { energy: 1, distance: 4, opening: 0.9 }
  const run = (open: [boolean, boolean]) => { const s = new DoubleSlit({ ...o, open }); for (let i = 0; i < 900; i++) s.step(); return s }
  const both = run([true, true])
  const c = both.n / 2
  assert.ok(Math.abs(both.screen[c + 10] - both.screen[c - 10]) < 1e-6 * both.screen[c] + 1e-9, 'simmetria')
  const half = Math.PI / waveNumber(1)
  const L = DoubleSlit.SCREEN
  const diff = (y: number) => Math.hypot(L, y + 2) - Math.hypot(L, y - 2)
  let want = 0
  while (diff(want) < half) want += 0.001
  let i = c
  while (both.screen[i + 1] < both.screen[i]) i++
  assert.ok(Math.abs(both.at(i) - want) < 0.35, `primo minimo a ${both.at(i)} nm, atteso ${want}`)
  // con una sola fenditura il minimo sparisce
  const one = run([true, false])
  assert.ok(one.screen[i] > 3 * both.screen[i])
})

test('idrogeno: normalizzazione, raggio medio, ortogonalità', () => {
  const int = (f: (r: number) => number) => { let s = 0; for (let i = 0; i < 40000; i++) s += f((i + 0.5) * 0.004) * 0.004; return s }
  for (let n = 1; n <= 6; n++) for (let l = 0; l < n; l++) {
    near(int((r) => (radial(n, l, r) * r) ** 2), 1, 1e-6, `norma ${n}${l}`)
    near(int((r) => (radial(n, l, r) * r) ** 2 * r), meanRadius(n, l), 1e-5, `<r> ${n}${l}`)
  }
  assert.ok(Math.abs(int((r) => radial(1, 0, r) * radial(2, 0, r) * r * r)) < 1e-6)
  for (let l = 0; l <= 4; l++) for (let m = -l; m <= l; m++) {
    let s = 0
    for (let i = 0; i < 1000; i++) for (let j = 0; j < 64; j++) s += angular(l, m, (i + 0.5) / 500 - 1, (j / 64) * 2 * Math.PI) ** 2 * (1 / 500) * ((2 * Math.PI) / 64)
    near(s, 1, 1e-4, `Y ${l}${m}`)
  }
})

test('idrogeno: l’equazione radiale risolta dal motore ridà i livelli esatti', () => {
  const k = -hydrogenLevel(1) * A0 * A0 // ħ²/2μ
  for (const l of [0, 1, 2]) {
    const v = (r: number) => (-2 * k) / (A0 * r) + (k * l * (l + 1)) / (r * r)
    const s = solveStationary(v, 0, 60 * A0, k, 3 - l, 6000)
    s.states.forEach((st, i) => near(st.energy, hydrogenLevel(i + 1 + l), TARGET, `n=${i + 1 + l} l=${l}`))
  }
  near(hydrogenLevel(1), -13.5983, 1e-5, 'E1')
})

test('nuvola: i punti seguono |ψ|²', () => {
  for (const [n, l, m] of [[1, 0, 0], [2, 1, 0], [3, 2, 1], [4, 3, -2]]) {
    const { position: p } = cloud(n, l, m, 40000)
    let s = 0
    for (let i = 0; i < p.length; i += 3) s += Math.hypot(p[i], p[i + 1], p[i + 2])
    near(s / 40000, meanRadius(n, l), 0.01, `<r> ${n}${l}${m}`)
  }
})

test('corda: torna alla forma iniziale dopo un periodo, capovolta e riflessa a metà', () => {
  const shape = (s: number) => Math.exp(-(((s - 0.3) / 0.05) ** 2))
  const c = new Cord(shape)
  const start = c.u.slice()
  c.step(400)
  c.u.forEach((v, i) => assert.ok(Math.abs(v + start[400 - i]) < 1e-9))
  c.step(400)
  c.u.forEach((v, i) => assert.ok(Math.abs(v - start[i]) < 1e-9))
})

test('formule scritte dall’utente', () => {
  near(parseExpression('2*x^2 - 3*cos(pi*x) + 1,5')(1), 6.5, 1e-12, 'valore')
  near(parseExpression('-x^2')(3), -9, 1e-12, 'precedenza')
  near(parseExpression('2^3^2')(0), 512, 1e-12, 'associatività')
  near(parseExpression('1e-3*x')(2), 0.002, 1e-12, 'esponente')
  for (const bad of ['2x', 'alert(1)', '(x', '', 'x+', 'constructor', 'sin x', '1..2']) assert.throws(() => parseExpression(bad), Error, bad)
})

// --- F2: Dirac e notazione bra-ket

test('Dirac, idrogeno: l’equazione radiale risolta dal motore ridà la formula esatta', () => {
  for (const Z of [1, 20, 80, 100]) for (const n of [1, 2, 3, 4]) for (const l of levelsOf(n)) near(diracNumeric(l, Z), diracExact(l, Z), 1e-7, `Z=${Z} ${levelName(l)}`)
})

test('Dirac, idrogeno: struttura fine del livello 2 e degenerazione', () => {
  const [s, p1, p3] = levelsOf(2).map((l) => diracNumeric(l, 1))
  near((p3 - p1) / 4.135667696e-15 / 1e9, 10.9496, 1e-3, 'GHz')
  assert.ok(Math.abs(s - p1) < 1e-3 * (p3 - p1), '2s½ e 2p½ coincidono')
  // per Z piccolo si ritrova Schrödinger, con la correzione di ordine (Zα)²
  near(diracExact({ n: 1, l: 0, j2: 1 }, 1), bohr(1, 1) * (1 + ALPHA ** 2 / 4), 1e-8, '1s')
})

test('Dirac, pacchetto libero: posizione media uguale alla formula, con e senza energia negativa', () => {
  for (const preparation of ['positiva', 'mista'] as const) for (const p of [0, 0.8]) {
    const k = new DiracPacket({ width: 120, n: 1024, x0: 0, sigma: 1.5, p, preparation })
    for (let i = 0; i < 5; i++) {
      k.step(0.02, 60)
      const o = k.observe()
      assert.ok(Math.abs(o.x - k.meanExact(k.time)) < 1e-6, `${preparation} p=${p}: ottenuto ${o.x}, atteso ${k.meanExact(k.time)}`)
      near(o.norm, 1, 1e-9, 'norma')
      assert.ok(Math.abs(o.x) <= k.time, 'mai più veloce della luce')
    }
    near(k.negative() + 1, (preparation === 'positiva' ? 0 : k.negative()) + 1, 1e-9, 'energia negativa')
  }
})

test('gradino di Klein: calcolo a strati contro formula esatta', () => {
  for (const [E, V] of [[1.5, 0.3], [1.5, 5], [2, 4], [3, 1]]) near(kleinSmooth(E, V, 1e-4), kleinExact(E, V), 1e-5, `E=${E} V0=${V}`)
  assert.equal(kleinExact(1.5, 1.5), 0)
  assert.ok(kleinSmooth(2, 5, 8) < 0.01 * kleinExact(2, 5), 'un gradino graduale spegne il passaggio')
})

test('gradino di Klein nel tempo: la parte passata coincide con quella attesa', () => {
  for (const [p, V0, w] of [[1, 0.3, 0.4], [1, 4, 0.4], [1, 1.5, 0.4], [2, 5, 1]]) {
    const { packet, expected, duration } = launchDirac(p, V0, w)
    packet.step(0.05, Math.round(duration / 0.05))
    const o = packet.observe()
    assert.ok(Math.abs(o.right - expected) < 0.005, `p=${p} V0=${V0} w=${w}: ottenuto ${o.right}, atteso ${expected}`)
    near(o.norm, 1, 1e-9, 'norma')
  }
})

test('bra-ket: identità note', () => {
  const eq = (a: string, b: string) => { const [m, n] = [evaluate(a), evaluate(b)]; assert.deepEqual([m.rows, m.cols], [n.rows, n.cols], `${a} = ${b}`); m.v.forEach((z, i) => assert.ok(Math.hypot(z.re - n.v[i].re, z.im - n.v[i].im) < 1e-12, `${a} = ${b}`)) }
  for (const [a, b] of [
    ['<0|1>', '0'], ['<+|+>', '1'], ['<0|X|1>', '1'], ['⟨0|+⟩', '1/√2'], ['H|0>', '|+>'], ['X Z', '-Z X'], ['X Y', 'i Z'], ['H X H', 'Z'], ['S S', 'Z'], ['T T', 'S'], ['H†', 'H'], ['S†S', 'I'],
    ['(|0> + i|1>)/√2', '|i>'], ['<i|', '(|i>)†'], ['|0><0| + |1><1|', 'I'], ['|+><+| - |-><-|', 'X'], ['|0>|1>', '|01>'], ['|0>⊗|+>', '|0+>'], ['X⊗Z |01>', '-|11>'], ['X|0>⊗Z|1>', 'X⊗Z |01>'],
    ['exp(i*pi)', '-1'], ['exp(i pi/4)*exp(i pi/4)', 'i'], ['√(-1)', 'i'], ['<00|(|00>+|11>)/√2', '1/√2'], ['2 - 1 - 1', '0'], ['|-i>', '(|0> - i|1>)/√2'],
  ]) eq(a, b)
})

test('bra-ket: errori spiegati, non risultati senza senso', () => {
  for (const [bad, why] of [['|0> + <0|', /spazi diversi/], ['|0> X', /alla sua destra/], ['X <0|', /alla sua sinistra/], ['X |00>', /numero di qubit/], ['|0> + |00>', /numero diverso di qubit/], ['|2>', /Non conosco lo stato/], ['|0', /barre/], ['(|0>', /parentesi/], ['|0>/0', /zero/], ['Q', /Non riconosco/], ['', /Scrivi/], ['|0000>', /tre qubit/], ['constructor', /./], ['|constructor>', /Non conosco/]] as const) assert.throws(() => evaluate(bad), why, bad)
})

test('bra-ket: proprietà, sfera di Bloch, scrittura', () => {
  assert.ok(isHermitian(evaluate('Y')) && isUnitary(evaluate('H')) && isProjector(evaluate('|+><+|')))
  assert.ok(!isHermitian(evaluate('S')) && !isUnitary(evaluate('X+Z')) && !isProjector(evaluate('X')))
  for (const [k, v] of [['|0>', [0, 0, 1]], ['|1>', [0, 0, -1]], ['|+>', [1, 0, 0]], ['|i>', [0, 1, 0]], ['3|->', [-1, 0, 0]]] as const) bloch(evaluate(k)).forEach((b, i) => assert.ok(Math.abs(b - v[i]) < 1e-12, k))
  assert.equal(diracTex(evaluate('(|0> - i|1>)/√2')), '\\tfrac{1}{\\sqrt2}|0\\rangle-\\tfrac{1}{\\sqrt2}\\,i|1\\rangle')
  assert.equal(diracTex(evaluate('|01> - |10>')), '|01\\rangle-|10\\rangle')
})

// --- F3: entanglement, circuiti, Shor

const FAMILIES: [Family, string, string][] = [['phi+', '|00>', '+|11>'], ['phi-', '|00>', '-|11>'], ['psi+', '|01>', '+|10>'], ['psi-', '|01>', '-|10>']]

test('due qubit: vettori ridotti e correlazioni uguali al calcolo con le matrici', () => {
  for (const [f, x, y] of FAMILIES) for (const deg of [0, 20, 45]) {
    const t = (deg * Math.PI) / 180
    const psi = `(${Math.cos(t).toFixed(15)}${x} ${y[0]} ${Math.sin(t).toFixed(15)}${y.slice(1)})`
    const r = twoQubit(f, t, 1)
    const S = ['X', 'Y', 'Z']
    const value = (o: string) => evaluate(`(${psi})† (${o}) ${psi}`).v[0].re
    S.forEach((s, i) => {
      assert.ok(Math.abs(value(`${s}⊗I`) - r.a[i]) < 1e-9, `${f} a ${s}`)
      assert.ok(Math.abs(value(`I⊗${s}`) - r.b[i]) < 1e-9, `${f} b ${s}`)
      S.forEach((u, j) => assert.ok(Math.abs(value(`${s}⊗${u}`) - r.t[i][j]) < 1e-9, `${f} ${s}${u}`))
    })
    near(r.concurrence + 1, Math.sin(2 * t) + 1, 1e-9, 'concorrenza')
  }
})

test('misura di Alice: Bob cambia per ogni esito ma non in media (nessun segnale)', () => {
  const rnd = mulberry(3)
  for (const [f] of FAMILIES) for (let i = 0; i < 50; i++) {
    const v = rnd()
    const r = twoQubit(f, (rnd() * Math.PI) / 4, v)
    const z = 2 * rnd() - 1
    const ph = 2 * Math.PI * rnd()
    const n: V3 = [Math.sqrt(1 - z * z) * Math.cos(ph), Math.sqrt(1 - z * z) * Math.sin(ph), z]
    const [p, m] = steer(r, n)
    near(p.p + m.p, 1, 1e-12, 'probabilità')
    for (let j = 0; j < 3; j++) assert.ok(Math.abs(p.p * p.bob[j] + m.p * m.bob[j] - r.b[j]) < 1e-12, 'media di Bob')
    // stato puro entangled: ogni esito lascia Bob in uno stato puro
    const pure = twoQubit(f, 0.3, 1)
    for (const o of steer(pure, n)) near(lengthOf(o.bob), 1, 1e-9, 'stato puro')
  }
  const [up] = steer(twoQubit('psi-', Math.PI / 4, 1), [0, 0, 1])
  assert.deepEqual(up.bob.map((x) => Math.round(x)), [0, 0, -1])
})

test('CHSH: 2√2 per gli angoli migliori, mai oltre; il modello locale non supera 2', () => {
  near(chsh(quantum(1), BEST), 2 * Math.SQRT2, 1e-12, 'S')
  const rnd = mulberry(11)
  let [q, h] = [0, 0]
  for (let i = 0; i < 200000; i++) {
    const g = { a: 360 * rnd(), a2: 360 * rnd(), b: 360 * rnd(), b2: 360 * rnd() }
    q = Math.max(q, Math.abs(chsh(quantum(1), g)))
    h = Math.max(h, Math.abs(chsh(hidden, g)))
  }
  assert.ok(q <= 2 * Math.SQRT2 + 1e-9 && q > 2.75, `quantistica ${q}`)
  assert.ok(h <= 2 + 1e-9 && h > 1.95, `locale ${h}`)
  near(chshMax(twoQubit('phi+', Math.PI / 4, 1)), 2 * Math.SQRT2, 1e-12, 'Horodecki')
  near(chshMax(twoQubit('psi-', Math.PI / 4, Math.SQRT1_2)), 2, 1e-12, 'soglia del rumore')
  near(chshMax(twoQubit('phi+', 0, 1)), 2, 1e-12, 'stato separabile')
})

test('CHSH: l’esperimento simulato converge al valore teorico', () => {
  for (const [source, E] of [['quantistica', quantum(0.9)], ['nascosta', hidden]] as const) {
    const run = new BellRun(BEST, source, 0.9, mulberry(5))
    run.run(400000)
    const e = run.estimate()!
    assert.ok(e.error < 0.01 && Math.abs(e.s - chsh(E, BEST)) < 4 * e.error, `${source}: ottenuto ${e.s} ± ${e.error}, atteso ${chsh(E, BEST)}`)
  }
})

test('circuiti: la QFT coincide con la trasformata discreta, da 1 a 4 qubit', () => {
  for (let n = 1; n <= 4; n++) for (let j = 0; j < 2 ** n; j++) {
    const r = runCircuit(n, qft(n), j)
    for (let k = 0; k < 2 ** n; k++) {
      const f = (2 * Math.PI * j * k) / 2 ** n
      assert.ok(Math.hypot(r.re[k] - Math.cos(f) / 2 ** (n / 2), r.im[k] - Math.sin(f) / 2 ** (n / 2)) < 1e-12, `n=${n} j=${j} k=${k}`)
    }
  }
})

test('circuiti: Bell, GHZ, teletrasporto, Grover', () => {
  const get = (id: string) => { const p = PRESETS.find((x) => x.id === id)!; return runCircuit(p.n, p.ops, p.start) }
  const bell = get('bell')
  near(bell.probabilities()[0], 0.5, 1e-12, '00'); near(bell.probabilities()[3], 0.5, 1e-12, '11')
  assert.ok(Math.hypot(...bell.bloch(0)) < 1e-12)
  near(get('ghz').probabilities()[7], 0.5, 1e-12, '111')
  const start = runCircuit(3, PRESETS.find((x) => x.id === 'teletrasporto')!.ops.slice(0, 2)).bloch(0)
  get('teletrasporto').bloch(2).forEach((x, i) => assert.ok(Math.abs(x - start[i]) < 1e-12, 'stato trasportato'))
  near(Math.hypot(...start), 1, 1e-12, 'stato puro')
  near(get('grover').probabilities()[3], 1, 1e-12, 'Grover')
  // confronto con il calcolatore bra-ket
  const m = evaluate('(H⊗I)(X⊗S)|01>')
  const r = runCircuit(2, [{ gate: 'S', q: 1 }, { gate: 'X', q: 0 }, { gate: 'H', q: 0 }], 1)
  m.v.forEach((z, i) => assert.ok(Math.hypot(z.re - r.re[i], z.im - r.im[i]) < 1e-12))
})

test('Shor: distribuzione, picchi e fattori per ogni numero e ogni base', () => {
  for (const N of NUMBERS) for (const a of bases(N)) {
    const p = distribution(a, N)
    const Q = registerSize(N)
    assert.ok(Q >= N * N)
    near(p.reduce((s, v) => s + v, 0), 1, 1e-9, 'somma')
    const r = order(a, N)
    let peaks = 0
    let good = 0
    for (let j = 0; j < r; j++) peaks += p[Math.round((j * Q) / r) % Q]
    assert.ok(peaks > 0.4, `N=${N} a=${a}: picchi ${peaks}`)
    for (let k = 0; k < Q; k++) {
      const t = decode(k, a, N)
      if (t.period) assert.equal(t.period % r, 0)
      if (t.factors) { assert.equal(t.factors[0] * t.factors[1], N); assert.ok(t.factors[0] > 1); good += p[k] }
    }
    assert.equal(decode(0, a, N).factors, null)
    const useful = r % 2 === 0 && powMod(a, r / 2, N) !== N - 1
    if (useful) assert.ok(good > 0.3, `N=${N} a=${a} r=${r}: riuscita ${good}`)
  }
})

test('Shor: la distribuzione coincide con la simulazione porta per porta della QFT', () => {
  // versione ridotta: registro di 4 qubit, potenze di 7 modulo 15, secondo registro misurato nel valore 1
  const xs = [0, 4, 8, 12]
  const r = new Register(4)
  r.re.fill(0)
  for (const x of xs) r.re[x] = 0.5
  qft(4).forEach((o) => r.apply(o))
  const p = r.probabilities()
  for (let k = 0; k < 16; k++) assert.ok(Math.abs(p[k] - (k % 4 === 0 ? 0.25 : 0)) < 1e-12)
})

// --- F4: relatività

test('ristretta: intervallo invariante, composizione delle velocità, luce sempre a c', () => {
  const rnd = mulberry(8)
  for (let i = 0; i < 200; i++) {
    const e = { t: 10 * rnd() - 5, x: 10 * rnd() - 5 }
    const [a, b] = [1.9 * rnd() - 0.95, 1.9 * rnd() - 0.95]
    assert.ok(Math.abs(interval(boost(e, a)) - interval(e)) < 1e-9 * (1 + Math.abs(interval(e)) + 100), 'intervallo')
    const [two, one] = [boost(boost(e, a), b), boost(e, addVelocities(a, b))]
    assert.ok(Math.abs(two.t - one.t) < 1e-8 && Math.abs(two.x - one.x) < 1e-8, 'composizione')
    near(boost({ t: 3, x: 3 }, a).x, boost({ t: 3, x: 3 }, a).t, 1e-12, 'luce')
  }
  near(twins(4, 0.8).home, 10, 1e-12, 'a casa'); near(twins(4, 0.8).traveller, 6, 1e-12, 'in viaggio')
})

test('orologi: muoni e satelliti GPS', () => {
  const m = muons(15000, 0.9995)
  assert.ok(m.classical < 1e-9 && m.relativistic > 0.4)
  const g = satelliteClock(26.5617e6)
  assert.ok(Math.abs(g.gravity - 45.7) < 0.3 && Math.abs(g.speed + 7.1) < 0.2 && Math.abs(g.total - 38.5) < 0.3, JSON.stringify(g))
})

test('Mercurio: 43″ per secolo. Stella S2: 12′ per orbita', () => {
  const century = (p: (typeof ORBITS)[number]) => (orbitAdvance(p.rg, p.a, p.e) * ARCSEC * 36525) / p.days
  near(century(ORBITS[0]), 42.98, 1e-3, 'Mercurio')
  near((orbitAdvance(ORBITS[4].rg, ORBITS[4].a, ORBITS[4].e) * ARCSEC) / 60, 12.1, 0.03, 'S2')
  for (const p of ORBITS.slice(0, 4)) near(orbitAdvance(p.rg, p.a, p.e), einsteinAdvance(p.rg, p.a, p.e), 1e-6, p.name)
})

test('luce al bordo del Sole: 1,75″; vicino al buco nero cresce senza limite', () => {
  near(deflection(SUN_RADIUS / SUN_RG) * ARCSEC, 1.751, 1e-3, 'Sole')
  near(deflection(1e6), 4e-6, 1e-5, 'campo debole')
  assert.ok(deflection(3.0001) > 2 * Math.PI)
})

test('geodetiche: energia conservata e avanzamento uguale all’integrale', () => {
  for (const [r0, L] of [[30, 4.2], [20, 4], [50, 5], [12, 3.9]]) {
    const b = boundOrbit(r0, L)!
    const p = geodesic('particella', r0, 0, L, { far: 1000, turns: 12 })
    assert.equal(p.fate, 'legata')
    assert.ok(p.drift < 1e-6, `deriva ${p.drift}`)
    // angolo tra due passaggi alla stessa distanza estrema: massimi di r interpolati con una parabola
    const top: number[] = []
    for (let i = 1; i < p.r.length - 1; i++) if (p.r[i] > p.r[i - 1] && p.r[i] >= p.r[i + 1]) {
      const [y0, y1, y2] = [p.r[i - 1], p.r[i], p.r[i + 1]]
      const d = (y0 - y2) / (2 * (y0 - 2 * y1 + y2))
      top.push(p.phi[i] + (d * (p.phi[i + 1] - p.phi[i - 1])) / 2)
    }
    assert.ok(top.length >= 2)
    near(top[1] - top[0], 2 * Math.PI + b.advance, 1e-4, `r0=${r0} L=${L}`)
    near(Math.min(...p.r), b.near, 1e-3, 'pericentro'); near(Math.max(...p.r), b.far, 1e-3, 'apocentro')
  }
})

test('geodetiche: orbita circolare più interna, caduta e cattura della luce', () => {
  // per r = 6 e L = √12 il potenziale ha un flesso: ultima orbita circolare stabile
  const c = geodesic('particella', 6, 0, Math.sqrt(12), { far: 100, turns: 3 })
  assert.ok(c.r.every((r) => Math.abs(r - 6) < 1e-3))
  assert.equal(geodesic('particella', 20, 0, 3.4, { far: 100, turns: 20 }).fate, 'cade')
  assert.equal(boundOrbit(20, 3.4), null)
  const light = (b: number) => geodesic('luce', 1000, -Math.sqrt(1 - potential('luce', b, 1000)), b, { far: 1000, turns: 20 })
  assert.equal(light(CRITICAL_B * 0.999).fate, 'cade')
  const past = light(8)
  assert.equal(past.fate, 'sfugge')
  // deflessione dalla traiettoria contro integrale, corretta per la distanza finita di partenza
  near(past.phi.at(-1)! + 2 * Math.asin(8 / 1000), Math.PI + deflection(Math.min(...past.r)), 3e-3, 'deflessione')
})

// --- F5: fondamenti e formulario

test('corpo nero: Wien, Stefan e limite classico', () => {
  for (const T of [1000, 5772, 12000]) {
    near(fraction(1e-8, 1e-2, T), 1, 1e-5, 'Stefan')
    const peak = WIEN / T
    assert.ok(planck(peak, T) > planck(peak * 1.001, T) && planck(peak, T) > planck(peak * 0.999, T), 'Wien')
    near(planck(1, T), rayleighJeans(1, T), 1e-4, 'classico')
  }
  near(SIGMA, 5.670374419e-8, 1e-9, 'sigma')
})

test('H2+: 1,76 eV a 2,49 raggi di Bohr; 2,35 eV a 2,0 con orbitali adattati', () => {
  const plain = minimum((R) => bondEnergy(R, 1), 1, 6)
  near(plain.x, 2.49, 3e-3, 'distanza'); near(-plain.y * HARTREE_EV, 1.76, 3e-3, 'energia')
  const best = minimum((R) => bestExponent(R).y, 1, 6)
  near(best.x, 2.0, 5e-3, 'distanza adattata'); near(-best.y * HARTREE_EV, 2.35, 3e-3, 'energia adattata')
  for (let R = 0.5; R < 12; R += 0.5) assert.ok(bondEnergy(R, -1) > 0, 'antilegante')
})

test('elementi: elettroni pari a Z, venti eccezioni, configurazioni note', () => {
  assert.equal(ELEMENTS.length, 118)
  const show = (z: number) => element(z).outer.map((s) => s.name + s.electrons).join(' ')
  for (const e of ELEMENTS) {
    assert.equal(e.shells.reduce((s, q) => s + q.electrons, 0), e.z, e.symbol)
    assert.ok(e.shells.every((q) => q.electrons > 0 && q.electrons <= q.room), e.symbol)
    assert.ok(e.name, e.symbol)
  }
  assert.equal(new Set(ELEMENTS.map((e) => `${e.row},${e.column}`)).size, 118, 'due elementi nella stessa casella')
  assert.deepEqual(ELEMENTS.filter((e) => e.exception).map((e) => e.z), [24, 29, 41, 42, 44, 45, 46, 47, 57, 58, 64, 78, 79, 89, 90, 91, 92, 93, 96, 103])
  assert.deepEqual([8, 24, 46, 79, 92, 103].map(show), ['2s2 2p4', '3d5 4s1', '4d10', '4f14 5d10 6s1', '5f3 6d1 7s2', '5f14 7s2 7p1'])
  assert.deepEqual([7, 8, 24, 26, 46].map((z) => element(z).unpaired), [3, 2, 6, 4, 0])
  assert.deepEqual([[1, 1], [2, 18], [6, 14], [26, 8], [79, 11], [118, 18]].map(([z]) => element(z).column), [1, 18, 14, 8, 11, 18])
  assert.equal(element(118).name, 'oganesson'); assert.equal(element(79).name, 'oro'); assert.equal(element(50).name, 'stagno')
})

test('Fourier: la serie converge e la quota di energia arriva a 1', () => {
  for (const w of ['quadra', 'triangolare', 'dente'] as const) {
    near(partial(w, 4000, 1), target(w, 1), 1e-3, w); near(partial(w, 4000, -2), target(w, -2), 1e-3, w)
    assert.ok(captured(w, 4000) > 0.999 && captured(w, 4000) <= 1 + 1e-12)
  }
  // sovraelongazione di Gibbs: non scompare aggiungendo termini
  near(partial('quadra', 1999, Math.PI / 2000), 1.17898, 1e-4, 'Gibbs')
})

test('formulario: ogni formula ha unità coerenti, fonte e collegamento valido', () => {
  const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8')
  for (const f of FORMULAS) {
    const left = termDimension(f.left)
    for (const t of f.right) assert.ok(same(left, termDimension(t)), `${f.name}: ${f.left} e ${t} hanno dimensioni diverse`)
    for (const t of f.pure ?? []) assert.ok(same(termDimension(t), unitDimension('1')), `${f.name}: ${t} non è un numero puro`)
    assert.ok(SOURCES[f.source]?.url.startsWith('https://'), f.name)
    if (f.lab) assert.ok(app.includes(`path="/${f.lab.split('/')[1]}`), `${f.name}: ${f.lab}`)
    for (const k of symbolsOf(f)) assert.ok(unitText(SYMBOLS[k][2]), k)
  }
  assert.equal(new Set(FORMULAS.map((f) => f.name)).size, FORMULAS.length)
  // il controllo deve saper bocciare: senza il quadrato di ħ la formula è sbagliata
  assert.ok(!same(termDimension('E psi'), termDimension('hbar m^-1 psi x^-2')))
})
