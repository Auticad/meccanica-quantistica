import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as N from '../src/engine/net.ts'

const near = (a: number, x: number, rel: number, what: string) => assert.ok(Math.abs(a - x) <= rel * Math.abs(x), `${what}: ${a} invece di ${x}`)
const run = (s: N.State, m: number, years: number, dt = 0.0004) => { for (let i = 0; i < Math.round(years / dt); i++) N.step(s, m, dt) }

test('ogni pianeta torna al punto di partenza dopo il periodo di Keplero e conserva l’energia', () => {
  for (const b of N.PLANETS.slice(0, 5)) {
    const s = N.start(b, 0.27), p = { ...s }, e = N.energy(s, 1), T = b.a ** 1.5
    run(s, 1, T, T / 40000)
    assert.ok(Math.hypot(s.x - p.x, s.y - p.y) < 0.005 * b.a, `${b.name} non torna`); near(N.energy(s, 1), e, 1e-5, b.name)
    near(360 / b.rate * 100, T, 0.001, `periodo di ${b.name}`)
  }
})
test('la Terra: velocità, distanza a gennaio, moto dritto senza Sole', () => {
  const t = N.PLANETS[2], s = N.start(t, 0.0001)
  near(Math.hypot(s.vx, s.vy) * N.YEAR_KMS, 30.29, 0.003, 'velocità al perielio'); near(Math.hypot(s.x, s.y), 0.9833, 0.001, 'perielio')
  const p = { ...s }; run(s, 0, 2)
  near(s.x, p.x + 2 * p.vx, 1e-9, 'x'); near(s.y, p.y + 2 * p.vy, 1e-9, 'y')
  // con meno di metà massa un'orbita circolare diventa aperta
  assert.ok(N.energy(N.start(t, 0.3), 0.45) > 0); assert.ok(N.energy(N.start(t, 0.3), 0.55) < 0)
})
test('orologi e curvatura vera', () => {
  near(N.clockLoss(N.PLANETS[2]), 0.022, 0.02, 'Terra'); near(N.clockLoss(N.SUN), 67, 0.01, 'Sole')
  near(N.flammDrop(N.SUN_KG, 6.957e8, N.AU), 3.92e7, 0.01, 'discesa vera dal Sole alla Terra')
})
test('la rete: buco nero e Sole uguali da lontano, Nettuno dentro il bordo', () => {
  const a: N.Well = { x: 0, y: 0, depth: 1, width: 0.42 }, b: N.Well = { x: 0, y: 0, depth: 1 / 0.3, width: 0.126 }
  near(N.wellAt(a, 3, 0), N.wellAt(b, 3, 0), 0.01, 'lontano'); assert.ok(N.wellAt(b, 0, 0) < 3 * N.wellAt(a, 0, 0))
  for (const real of [true, false]) assert.ok(N.shown(30.4, real) < N.EDGE)
})
