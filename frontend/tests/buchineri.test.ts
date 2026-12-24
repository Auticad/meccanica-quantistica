import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as B from '../src/engine/blackhole.ts'
import { CRITICAL_B, deflection } from '../src/engine/relativity.ts'

const near = (a: number, x: number, rel: number, what: string) => assert.ok(Math.abs(a - x) <= rel * Math.max(Math.abs(x), 1e-300), `${what}: ${a} invece di ${x}`)

test('grandezze del buco nero di massa solare e bilancio della radiazione', () => {
  near(B.radius(B.SUN), 2953.3, 1e-3, 'raggio'); near(B.temperature(B.SUN), 6.17e-8, 3e-3, 'temperatura')
  near(B.lifetime(B.SUN) / B.YEAR, 2.1e67, 0.01, 'durata'); near(B.entropy(B.SUN), 1.05e77, 0.01, 'entropia')
  near(B.massWithLifetime(B.lifetime(1e12)), 1e12, 1e-9, 'inversa')
  // la potenza è quella di Stefan e Boltzmann sull'area dell'orizzonte e, integrata, dà la durata
  const M = 1e12, sigma = 5.670374e-8
  near(B.power(M), sigma * 4 * Math.PI * B.radius(M) ** 2 * B.temperature(M) ** 4, 1e-4, 'corpo nero')
  let t = 0, m = M; while (m > M * 1e-3) { const dm = m * 1e-4, mid = m - dm / 2; t += (dm * B.C ** 2) / B.power(mid); m -= dm }
  near(t, B.lifetime(M), 1e-3, 'durata per integrazione')
  // prima legge: dE = T dS
  const d = M * 1e-6; near(B.K * B.temperature(M) * (B.entropy(M + d) - B.entropy(M - d)), 2 * d * B.C ** 2, 1e-6, 'dE = T dS')
})
test('caduta: orologio a bordo, orologio lontano e luce ricevuta', () => {
  near(B.fallTime(2), 4 / 3, 1e-12, 'dall’orizzonte al centro')
  for (const r of [2.05, 3, 8, 40]) {
    const e = 1e-5 * r
    near((B.fallTime(r + e) - B.fallTime(r - e)) / (2 * e), Math.sqrt(r / 2), 1e-6, 'dτ/dr')
    near((B.farTime(r + e) - B.farTime(r - e)) / (2 * e), -Math.sqrt(r / 2) / (1 - 2 / r), 1e-4, 'dt/dr')
    // intervallo tra due segnali: a bordo dτ, da lontano dτ / rapporto di frequenza
    near(-(B.seenTime(r + e) - B.seenTime(r - e)) / (B.fallTime(r + e) - B.fallTime(r - e)), 1 / B.seenFrequency(r), 1e-4, 'rallentamento dei segnali')
  }
})
test('rotazione: limiti noti di Kerr', () => {
  near(B.isco(0), 6, 1e-12, 'ISCO fermo'); near(B.isco(1), 1, 1e-6, 'ISCO massimo'); near(B.isco(1, -1), 9, 1e-9, 'ISCO contrario')
  near(B.photonOrbit(0), 3, 1e-12, 'fotoni'); near(B.photonOrbit(1), 1, 1e-9, 'fotoni massimo'); near(B.photonOrbit(1, -1), 4, 1e-9, 'fotoni contrario')
  near(B.efficiency(0), 0.0572, 1e-3, 'efficienza ferma'); near(B.efficiency(1), 0.4226, 1e-3, 'efficienza massima'); near(B.rotational(1), 0.2929, 1e-3, 'energia di rotazione')
  assert.equal(B.ergosphere(0.9, Math.PI / 2) > B.horizon(0.9), true); near(B.ergosphere(0.9, 0), B.horizon(0.9), 1e-12, 'ergosfera ai poli')
  near(B.dragging(0.7, B.horizon(0.7)), 0.7 / (2 * B.horizon(0.7)), 1e-12, 'rotazione dell’orizzonte')
})
test('raggi dell’immagine: cattura alla soglia esatta e deviazione uguale all’integrale', () => {
  const D = 60, shoot = (b: number) => { const s = (b * Math.sqrt(1 - 0)) / D; return B.trace([D, 0, 0], [-Math.sqrt(1 - s * s), s, 0]) }
  assert.equal(shoot(CRITICAL_B * 0.985).fate, 'cade'); assert.equal(shoot(CRITICAL_B * 1.015).fate, 'sfugge')
  for (const b of [5.6, 7, 12]) {
    const r = shoot(b), exact = deflection(r.closest), straight = Math.PI - Math.asin(b / D) * 2
    near(r.turn - straight, exact, 0.06, `deviazione b=${b}`)
  }
  near(B.diskShift(6, 0), Math.SQRT1_2, 1e-12, 'gas visto di fronte')
})
test('onde: GW150914', () => {
  const b = B.merger(36 * B.SUN, 29 * B.SUN)
  near(b.chirp / B.SUN, 28.1, 0.01, 'massa di chirp'); near(b.final / B.SUN, 62, 0.01, 'massa finale'); near(b.radiated / B.SUN, 3, 0.05, 'energia'); near(b.spin, 0.67, 0.03, 'rotazione'); near(b.ring, 272, 0.05, 'vibrazione')
  near(B.chirpFrequency(b.chirp, B.timeToMerger(b.chirp, 35)), 35, 1e-9, 'inversa')
  // l'area totale degli orizzonti cresce
  const area = (m: number, a: number) => m * m * (1 + Math.sqrt(1 - a * a))
  assert.ok(area(b.final, b.spin) > area(36 * B.SUN, 0) + area(29 * B.SUN, 0))
  const w = B.waveform(36 * B.SUN, 29 * B.SUN, 1.3e9 * 9.4607e15, 35, 8192)
  assert.ok(w.h.every(Number.isFinite)); const peak = Math.max(...w.h); assert.ok(peak > 1e-21 && peak < 2.5e-21, `ampiezza ${peak}`)
  // fase e frequenza raccontano la stessa cosa: conta i passaggi per lo zero
  const k = w.t.findIndex((x) => x >= 0); let z = 0; for (let i = 1; i < k; i++) if (w.h[i] * w.h[i - 1] < 0) z++
  const cycles = w.f.slice(0, k).reduce((s, f) => s + f / 8192, 0); near(z / 2, cycles, 0.05, 'cicli')
})
