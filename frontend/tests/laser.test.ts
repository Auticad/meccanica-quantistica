import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as L from '../src/engine/laser.ts'

const near = (a: number, x: number, rel: number, what: string) => assert.ok(Math.abs(a - x) <= rel * Math.abs(x), `${what}: ${a} invece di ${x}`)

test('laser: con metà degli atomi eccitati la luce in media non cambia, sopra cresce, sotto cala', () => {
  const mean = (f: number, k: number, n = 3000) => { let s = 0; for (let i = 0; i < n; i++) s += L.amplify(k, f, i + 1).count.at(-1)!; return s / n }
  near(mean(0.5, 10), 10, 0.03, 'trasparenza')
  near(mean(0.2, 4, 12000), L.smallSignal(4, 0.2, L.COLUMNS), 0.05, 'assorbimento esponenziale')
  near(mean(0.65, 2), L.smallSignal(2, 0.65, L.COLUMNS), 0.05, 'guadagno con pochi fotoni')
  assert.ok(mean(1, 60, 300) < 0.8 * L.smallSignal(60, 1, L.COLUMNS), 'con molti fotoni il guadagno satura')
})
test('laser: equazioni di bilancio, regime stazionario e oscillazioni', () => {
  const tau = 230e-6, cavity = 20e-9, r = 2
  const s = L.rate({ pump: r, tau, cavity, time: 12 * tau })
  near(s.q.at(-1)!, r - 1, 1e-3, 'potenza stazionaria r − 1'); near(s.x.at(-1)!, 1, 1e-4, 'inversione bloccata alla soglia')
  assert.ok(L.rate({ pump: 0.9, tau, cavity, time: 12 * tau }).peak < 1e-6, 'sotto soglia non parte')
  // piccola perturbazione: pulsazione e smorzamento della teoria lineare
  const p = L.rate({ pump: r, tau, cavity, time: tau, x0: 1, q0: (r - 1) * 1.02, steps: 200000 }), th = L.relaxation(r, tau, cavity)
  const up: number[] = []; for (let i = 1; i < p.q.length; i++) if (p.q[i - 1] < 1 && p.q[i] >= 1) up.push(p.t[i - 1] + (p.t[i] - p.t[i - 1]) * (1 - p.q[i - 1]) / (p.q[i] - p.q[i - 1]))
  near((2 * Math.PI * (up.length - 1)) / (up.at(-1)! - up[0]), th.omega, 2e-3, 'pulsazione')
  const amp = (a: number, b: number) => Math.max(...p.q.filter((_, i) => p.t[i] >= a && p.t[i] < b)) - 1
  near(Math.log(amp(0, tau / 10) / amp(0.8 * tau, 0.9 * tau)) / (0.8 * tau), th.damping, 0.05, 'smorzamento')
})
test('laser: impulso Q-switch, picco ed energia come nelle formule', () => {
  const tau = 230e-6, cavity = 10e-9
  for (const r of [1.5, 3, 6]) {
    const g = L.giantPulse(r, tau, cavity), s = L.rate({ pump: 0, tau, cavity, time: 60 * cavity / (r - 1) * 1.6, x0: r, q0: 1e-3 })
    near(s.peak, g.peak, 0.02, `picco per r = ${r}`); near((r - s.x.at(-1)!) / r, g.extracted, 0.02, `energia estratta per r = ${r}`)
  }
})
test('laser: risonatori, vita e stabilità', () => {
  const c = L.resonator(0.5, 0.5, 0.5, 1064e-9)
  near(c.waist, Math.sqrt((1064e-9 * 0.25) / Math.PI), 1e-9, 'confocale')
  const h = L.resonator(0.3, Infinity, 0.6, 632.8e-9)
  assert.ok(h.stable); near(h.waistAt + 1, 1, 1e-9, 'la vita sta sullo specchio piano'); near(h.rayleigh, Math.sqrt(0.3 * 0.3), 1e-9, 'emisferico: zR² = L(R − L)')
  // il modo deve ripetersi: curvatura del fronte uguale a quella dello specchio
  for (const [R1, R2] of [[0.8, 1.2], [2, 0.5], [-1.5, 0.9]] as const) { const m = L.resonator(0.4, R1, R2, 1e-6); assert.ok(m.stable); const z = 0.4 - m.waistAt; near(z + m.rayleigh ** 2 / z, R2, 1e-9, 'fronte sullo specchio 2'); near(m.waistAt + m.rayleigh ** 2 / m.waistAt, R1, 1e-9, 'fronte sullo specchio 1') }
  assert.ok(!L.resonator(1, 0.4, 0.4, 1e-6).stable); assert.ok(!L.resonator(1, -2, 5, 1e-6).stable)
  assert.ok(L.bounces(0.5, 0.8, 0.8, 1e-3, 0, 0.02, 400).length === 401, 'stabile: il raggio resta'); assert.ok(L.bounces(1, 0.4, 0.4, 1e-3, 0, 0.02, 400).length < 30, 'instabile: il raggio esce')
  near(L.modeSpacing(0.3), 499.654e6, 1e-5, 'distanza tra i modi'); near(L.photonLife(0.3, 1, 0.99), 0.1991e-6, 1e-3, 'vita del fotone')
  near(L.modeSpacing(0.3) / L.finesse(0.99, 0.99), 1 / (2 * Math.PI * L.photonLife(0.3, 0.99, 0.99)), 1e-4, 'finezza e vita concordano')
})
test('laser: lente su un fascio gaussiano, con il metodo ABCD', () => {
  for (const [w0, d, f, m2] of [[0.5e-3, 1, 0.1, 1], [1e-3, 0.3, 0.5, 1.5], [0.2e-3, 0.05, -0.2, 1]] as const) {
    const lam = 633e-9, zr = L.rayleighRange(w0, lam, m2), o = L.lens(w0, lam, m2, d, f)
    // q = d + i zR prima della lente; dopo, 1/q' = 1/q − 1/f
    const n = d * d + zr * zr, [a, b] = [d / n - 1 / f, -zr / n], k = a * a + b * b
    near(o.at, -a / k, 1e-9, 'posizione'); near(o.rayleigh, -b / k, 1e-9, 'Rayleigh'); near(o.w0, Math.sqrt((m2 * lam * o.rayleigh) / Math.PI), 1e-9, 'vita')
  }
  near(633e-9 / (Math.PI * 0.5e-3) * 1e3, 0.403, 1e-3, 'divergenza in mrad')
})
test('laser: coerenza e impulsi', () => {
  near(L.visibility(0, 1e9), 1, 1e-12, 'cammini uguali')
  // la visibilità è la trasformata dello spettro
  const w = 1.5e9, path = 0.08; let [s, n] = [0, 0]; for (let i = -4000; i <= 4000; i++) { const v = i * 2e6, p = Math.exp(-4 * Math.LN2 * (v / w) ** 2); s += p * Math.cos((2 * Math.PI * v * path) / L.C); n += p }
  near(L.visibility(path, w), s / n, 1e-6, 'trasformata di Fourier')
  let area = 0; for (let i = -5000; i < 5000; i++) area += L.visibility((i + 0.5) * 2e-4, w) ** 2 * 2e-4; near(area, L.coherenceLength(w), 1e-6, 'lunghezza di coerenza come integrale')
  near(L.modesVisibility(0.6, 3, L.modeSpacing(0.3)), 1, 1e-6, 'torna a uno dopo un giro di cavità')
  const p = L.modeSum(30, true, 6000, 1); near(Math.max(...p.I), 30, 1e-6, 'picco N volte la media'); near(p.I.slice(0, -1).reduce((a, b) => a + b, 0) / 6000, 1, 1e-6, 'energia media uguale')
  const q = L.modeSum(30, false, 6000, 1); near(q.I.slice(0, -1).reduce((a, b) => a + b, 0) / 6000, 1, 1e-6, 'stessa energia con fasi a caso'); assert.ok(Math.max(...q.I) < 12)
  near(L.lockedWidth(200) * 200, 0.8859, 1e-3, 'durata 0,886/N')
  near(L.schawlowTownes(632.8e-9, 1e-3, L.photonLife(0.3, 1, 0.99)), 6.3e-4, 0.02, 'riga minima dell’elio-neon')
})
