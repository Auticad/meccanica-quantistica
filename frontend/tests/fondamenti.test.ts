import assert from 'node:assert/strict'
import { test } from 'node:test'
import { eigen, huckel, MOLECULES, polarBond } from '../src/engine/huckel.ts'
import { bestExponent, bondEnergy, energyParts, HARTREE_EV, minimum } from '../src/engine/molecule.ts'
import { NUCLEI, precess, rabi, sequence, up } from '../src/engine/spin.ts'
import { atomEnergy, wave, type Shape } from '../src/engine/uncertainty.ts'

const near = (a: number, x: number, tol: number, what: string) => assert.ok(Math.abs(a - x) <= tol, `${what}: ${a} invece di ${x}`)

test('indeterminazione: prodotto Δx·Δk uguale ai valori esatti, mai sotto ½', () => {
  // seno: √(π²/12 − ½); esponenziale: 1/√2; gaussiana con fase c: ½√(1+c²)
  const exact: [Shape, number][] = [['gaussiana', 0.5], ['seno', Math.sqrt(Math.PI ** 2 / 12 - 0.5)], ['esponenziale', Math.SQRT1_2], ['corrente', 0.5 * Math.sqrt(1 + 4)]]
  for (const d of [0.05, 1.7]) for (const [s, p] of exact) {
    const w = wave(s, d, 2)
    near(w.dx, d, 0.004 * d, `Δx ${s}`); near(w.dx * w.dk, p, 0.006, `prodotto ${s}`)
    const h = w.k[1] - w.k[0], total = w.spectrum.reduce((a, v) => a + v * h, 0), k2 = w.spectrum.reduce((a, v, i) => a + v * w.k[i] ** 2 * h, 0)
    near(total, 1, 1e-6, `spettro normalizzato ${s}`)
    near(Math.sqrt(k2) / w.dk, 1, 0.01, `Δk dallo spettro ${s}`)
  }
  assert.ok(wave('due', 1).dk > 1, 'due pacchetti: stretti ciascuno, quindi impulso largo')
})
test('indeterminazione: la stima dell’atomo dà raggio di Bohr e 13,6 eV', () => {
  const m = minimum(atomEnergy, 0.01, 0.3)
  near(m.x, 0.0529177, 1e-5, 'raggio'); near(m.y, -13.6057, 1e-3, 'energia')
})
test('spin: Stern-Gerlach in fila', () => {
  const f = (...m: [number, 'su' | 'giù' | 'entrambi'][]) => sequence(m.map(([angle, keep]) => ({ angle, keep }))).at(-1)!
  near(f([0, 'su']).fraction, 0.5, 1e-12, 'fascio non polarizzato')
  near(f([0, 'su'], [0, 'giù']).fraction, 0, 1e-12, 'stessa direzione')
  near(f([0, 'su'], [90, 'su'], [0, 'giù']).fraction, 1 / 8, 1e-12, 'z, x, z')
  near(f([0, 'su'], [90, 'entrambi'], [0, 'giù']).fraction, 0, 1e-12, 'rami riuniti: nessun effetto')
  near(up(f([0, 'su']).bloch, 60), Math.cos(Math.PI / 6) ** 2, 1e-12, 'cos²(θ/2)')
})
test('spin: la formula di Rabi coincide con la rotazione e con l’equazione integrata', () => {
  for (const [w, d, t] of [[1000, 0, 5e-4], [1000, 700, 3.3e-4], [250, -900, 2e-3]]) {
    const v = precess(w, d, t).at(-1)!
    near((1 - v[2]) / 2, rabi(w, d, t), 1e-12, 'ribaltamento')
    near(Math.hypot(...v), 1, 1e-12, 'lunghezza')
    // dv/dt = 2π (w, 0, d) × v, passo di Runge e Kutta
    let u = [0, 0, 1]; const n = 4000, h = t / n, f = (a: number[]) => [-d * a[1], d * a[0] - w * a[2], w * a[1]].map((x) => 2 * Math.PI * x)
    for (let i = 0; i < n; i++) { const k1 = f(u), k2 = f(u.map((x, j) => x + (h / 2) * k1[j])), k3 = f(u.map((x, j) => x + (h / 2) * k2[j])), k4 = f(u.map((x, j) => x + h * k3[j])); u = u.map((x, j) => x + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])) }
    u.forEach((x, j) => near(v[j], x, 1e-8, 'integrazione'))
  }
  near((NUCLEI.protone[1] * 1.5) / 1e6, 63.87, 0.01, 'protone a 1,5 T, MHz')
})
test('Hückel: livelli ed energie noti', () => {
  const e = (k: keyof typeof MOLECULES) => huckel(MOLECULES[k])
  const phi = (1 + Math.sqrt(5)) / 2
  e('butadiene').orbitals.forEach((o, i) => near(o.value, [phi, 1 / phi, -1 / phi, -phi][i], 1e-10, 'butadiene'))
  e('benzene').orbitals.forEach((o, i) => near(o.value, [2, 1, 1, -1, -1, -2][i], 1e-10, 'benzene'))
  near(e('butadiene').delocalization, 2 * Math.sqrt(5) - 4, 1e-10, 'delocalizzazione butadiene'); near(e('benzene').delocalization, 2, 1e-10, 'delocalizzazione benzene')
  near(e('naftalene').delocalization, 3.683, 1e-3, 'delocalizzazione naftalene')
  near(e('ciclobutadiene').delocalization, 0, 1e-10, 'ciclobutadiene'); assert.equal(e('ciclobutadiene').unpaired, 2); assert.equal(e('benzene').unpaired, 0)
  e('benzene').order.forEach((p) => near(p, 2 / 3, 1e-10, 'ordine π del benzene')); near(e('butadiene').order[0], 0.894, 1e-3, 'ordine π del butadiene'); near(e('butadiene').order[1], 0.447, 1e-3, 'ordine π centrale')
  const m = [[2, 1, 0.3], [1, -1, 0.5], [0.3, 0.5, 0.7]]
  for (const { value, vector } of eigen(m)) m.forEach((r, i) => near(r.reduce((s, x, j) => s + x * vector[j], 0), value * vector[i], 1e-10, 'autovettore'))
})
test('legame: due livelli e parti dell’energia', () => {
  near(polarBond(0, 3).charge, 0, 1e-12, 'omopolare'); near(polarBond(8, 3).bonding, -5, 1e-12, 'livello'); near(polarBond(8, 3).charge, 0.8, 1e-12, 'carica')
  // teorema del viriale all'equilibrio con esponente ottimizzato: 2T + V = 0 per le energie totali
  const eq = minimum((r) => bestExponent(r).y, 1, 6), p = energyParts(eq.x, bestExponent(eq.x).x)
  near(p.kinetic, -eq.y, 2e-5, 'la cinetica sale di quanto scende il totale'); near(p.kinetic + p.potential, eq.y, 1e-9, 'somma')
  assert.ok(energyParts(6, bestExponent(6).x).kinetic < 0, 'da lontano la cinetica scende')
  near(bondEnergy(2.49, 1) * HARTREE_EV, -1.76, 0.01, 'LCAO semplice')
})
