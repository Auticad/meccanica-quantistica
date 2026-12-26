import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as A from '../src/engine/altitude.ts'
import * as K from '../src/engine/collider.ts'
import * as L from '../src/engine/cooling.ts'

const near = (a: number, x: number, rel: number, what: string) => assert.ok(Math.abs(a - x) <= rel * Math.abs(x), `${what}: ${a} invece di ${x}`)

test('quota: esperimenti veri', () => {
  near(A.rateFlat(0, 22.5), 2.46e-15, 0.01, 'Pound e Rebka'); near(A.rate(0, 0.33) * 79 * A.YEAR, 90e-9, 0.02, 'NIST, 33 cm in 79 anni')
  // Torino e Plateau Rosa: misurati da 33,8 a 36,5 ns al giorno, dislivello circa 3250 m
  const day = A.rate(250, 3500) * A.DAY * 1e9; assert.ok(day > 29 && day < 32, `Plateau Rosa ${day}`)
  for (const h of [1, 4806, 4e5, 2e7]) near(A.rateExact(0, h), A.rate(0, h), 1e-8, `metrica a ${h}`)
  near(A.rate(0, 4806), A.rateFlat(0, 4806), 0.002, 'g costante in montagna'); assert.ok(A.rate(0, 2e7) < 0.3 * A.rateFlat(0, 2e7))
  near(A.visibleHeight(1e-18), 0.00916, 0.001, 'un centimetro')
})
test('raffreddamento: grandezze note del rubidio e dell’idrogeno', () => {
  const [rb, , , , h] = L.SPECIES
  near(L.recoil(rb), 5.88e-3, 0.005, 'rinculo'); near(L.dopplerLimit(rb), 146e-6, 0.01, 'limite Doppler'); near(L.maxDeceleration(rb), 1.12e5, 0.01, 'frenata'); near(L.recoilTemperature(rb), 362e-9, 0.01, 'temperatura di rinculo')
  near(L.recoil(h), 3.26, 0.01, 'rinculo dell’idrogeno'); near(L.dopplerLimit(h), 2.39e-3, 0.01, 'limite Doppler dell’idrogeno')
  near(L.equilibrium(rb, -0.5), L.dopplerLimit(rb), 1e-9, 'minimo a mezza larghezza'); assert.ok(L.equilibrium(rb, -1.5) > L.equilibrium(rb, -0.5) && L.equilibrium(rb, -0.1) > L.equilibrium(rb, -0.5))
})
test('raffreddamento: la simulazione arriva alla temperatura prevista, e con il blu scalda', () => {
  const rb = L.SPECIES[0], rnd = K.seeded(7)
  for (const d of [-0.5, -1.5]) {
    const s = 0.05, c = L.cloud(rb, 1500, 2e-3, rnd), dt = L.dampingTime(rb, d, s) / 25
    for (let i = 0; i < 500; i++) L.advance(c, rb, d, s, dt, rnd)
    let T = 0; for (let i = 0; i < 200; i++) { L.advance(c, rb, d, s, dt, rnd); T += L.temperature(c, rb) / 200 }
    near(T, L.equilibrium(rb, d, s), 0.08, `equilibrio a ${d}`)
  }
  const c = L.cloud(rb, 300, 1e-4, rnd); for (let i = 0; i < 200; i++) L.advance(c, rb, 0.5, 0.05, 2e-6, rnd)
  assert.ok(L.temperature(c, rb) > 3e-4)
})
test('acceleratori: numeri dell’LHC', () => {
  near(K.bendMomentum(8.33, K.LHC.radius), 7000, 0.002, 'progetto'); near(K.fieldFor(6800, K.LHC.radius), 8.09, 0.002, 'campo a 6,8 TeV')
  near(K.lorentz(6800), 7247, 0.001, 'fattore di Lorentz'); near(K.speedGap(6800), 2.854, 0.005, 'manca alla luce')
  near(K.fixedTarget(K.equivalentBeam(13600)), 13600, 1e-9, 'bersaglio fermo'); near(K.equivalentBeam(13600), 9.86e7, 0.01, 'fascio equivalente')
  near(K.synchrotron(7000, K.LHC.radius), 6.7e-6, 0.03, 'sincrotrone protoni'); near(K.synchrotron(104.5, 3026, K.ME), 3.5, 0.03, 'sincrotrone LEP')
})
test('Z: larghezza, picco e famiglie', () => {
  near(K.zWidth(3), 2.4977, 0.002, 'larghezza'); let top = 0, at = 0
  for (let e = 88; e < 95; e += 0.001) { const s = K.zPeak(e, 3); if (s > top) { top = s; at = e } }
  near(top, 41.5, 0.01, 'picco'); near(at, 91.2, 0.001, 'posizione'); assert.ok(K.zPeak(91.19, 2) > 1.1 * top && K.zPeak(91.19, 4) < 0.9 * top)
})
test('picco: la significatività cresce come la radice dei dati', () => {
  const a = K.significance(K.expected(10, 1)), b = K.significance(K.expected(40, 1)); near(b / a, 2, 0.01, 'radice'); assert.ok(a > 1 && a < 6, `sigma ${a}`)
  near(K.pValue(5), 2.87e-7, 0.01, 'cinque sigma'); near(K.pValue(3), 1.35e-3, 0.01, 'tre sigma')
  let m = 0; for (let i = 0; i < 300; i++) { const e = K.expected(25, 1); m += K.observed(e, K.sample(e, i)).mu / 300 } near(m, 1, 0.05, 'segnale ritrovato')
})
