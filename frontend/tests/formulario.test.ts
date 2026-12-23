import assert from 'node:assert/strict'
import { test } from 'node:test'
import { FORMULAS } from '../src/content/formulary.ts'
import { evalTex, sides, type Value } from './tex.ts'

// CODATA 2022, unità SI
const h = 6.62607015e-34, hb = h / (2 * Math.PI), c = 299792458, e = 1.602176634e-19, k = 1.380649e-23, me = 9.1093837139e-31
const eps0 = 8.8541878188e-12, G = 6.6743e-11, sigma = 5.670374419e-8, b = 2.897771955e-3, Rinf = 10973731.568157, a0 = 5.29177210544e-11, alpha = 7.2973525643e-3
const GMsun = 1.32712440018e20, GMearth = 3.986004418e14, day = 86400, year = 365.25 * day, arcsec = Math.PI / 648000
const C: Record<string, Value> = { h, '\\hbar': hb, c, k, m: me, G, '\\sigma': sigma, '\\varepsilon_0': eps0, 'R_\\infty': Rinf, a_0: a0, '\\alpha': alpha }

const near = (a: number, x: number, rel: number, what: string) => assert.ok(Math.abs(a - x) <= rel * Math.abs(x), `${what}: calcolato ${a}, atteso ${x}`)
const integrate = (f: (x: number) => number, a: number, z: number, n = 20000) => { const d = (z - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * d); return s * d }
const d1 = (f: (x: number) => number, x: number, s = 1e-4) => (f(x + s) - f(x - s)) / (2 * s)
const d2 = (f: (x: number) => number, x: number, s = 1e-4) => (f(x + s) - 2 * f(x) + f(x - s)) / (s * s)

type Check = (rhs: (part: number, vars: Record<string, Value>) => number, tex: string) => void
/** La formula deve contenere proprio il pezzo che la prova ha usato: se il testo cambia, la prova si ferma. */
const has = (tex: string, ...parts: string[]) => parts.forEach((p) => assert.ok(tex.includes(p), `manca «${p}» in ${tex}`))
const nm = 1e-9, eV = e

/** Una prova per ogni formula, contro un valore misurato o tabulato, oppure contro una via di calcolo diversa. */
const CHECKS: Record<string, Check> = {
  'Equazione delle onde': (_, t) => { has(t, String.raw`\frac{\partial^2 u}{\partial t^2} = v^2\frac{\partial^2 u}{\partial x^2}`); const v = 2.3, f = (x: number) => Math.exp(-x * x); near(d2((s) => f(0.4 - v * s), 0.1), v ** 2 * d2((x) => f(x - v * 0.1), 0.4), 1e-5, 'onda che viaggia') },
  'Lunghezza d’onda e frequenza': (r) => near(r(1, { '\\lambda': 0.21106114054, '\\nu': 1420405751.77 }), c, 1e-9, 'riga a 21 cm'),
  'Energia di un quanto': (r) => { const nu = c / (500 * nm); for (const p of [1, 2]) near(r(p, { '\\nu': nu, '\\omega': 2 * Math.PI * nu }) / eV, 2.479684, 1e-6, 'fotone a 500 nm') },
  'Onda di de Broglie': (r) => { const l = 1.22643e-10; for (const p of [1, 2]) near(r(p, { '\\lambda': l, k: 2 * Math.PI / l }), Math.sqrt(2 * me * 100 * eV), 1e-5, 'elettrone a 100 eV') },
  'Indeterminazione': (_, t) => { has(t, String.raw`\geq \frac{\hbar}{2}`); const s = 0.7, psi = (x: number) => (2 * Math.PI * s * s) ** -0.25 * Math.exp(-x * x / (4 * s * s)); const dx = Math.sqrt(integrate((x) => x * x * psi(x) ** 2, -9, 9)), dp = Math.sqrt(integrate((x) => d1(psi, x) ** 2, -9, 9)); near(dx * dp, 0.5, 1e-5, 'la gaussiana raggiunge ħ/2') },
  'Spettro di Planck': (r) => { const T = 5772, f = (l: number) => r(1, { '\\lambda': l, T, e: Math.E }); near(Math.PI * (integrate(f, 5e-8, 5e-6) + integrate(f, 5e-6, 1e-3, 40000)), sigma * T ** 4, 1e-4, 'somma su tutto lo spettro'); let best = 0; for (let l = 400; l < 600; l += 0.05) if (f(l * nm) > f(best * nm || 1)) best = l; near(best * nm * T, b, 2e-4, 'massimo di Wien') },
  'Legge di Wien': (r, t) => { has(t, String.raw`\lambda_{max}\,T`); near(r(1, { b }), h * c / (k * 4.965114231744276), 1e-8, 'costante di Wien da h, c, k') },
  'Legge di Stefan e Boltzmann': (r) => near(r(1, { T: 5772 }) * 4 * Math.PI * 6.957e8 ** 2, 3.828e26, 1e-3, 'luminosità del Sole'),
  'Effetto fotoelettrico': (r) => near(r(1, { '\\nu': c / (250 * nm), W: 2.36 * eV }) / eV, 2.59937, 1e-5, 'sodio a 250 nm'),
  'Effetto Compton': (r, t) => { has(t, String.raw`\lambda' - \lambda = `); near(r(1, { '\\theta': Math.PI / 2 }), 2.42631023538e-12, 1e-8, 'lunghezza Compton'); near(r(1, { '\\theta': Math.PI }), 2 * 2.42631023538e-12, 1e-8, 'rimbalzo all’indietro') },

  'Equazione di Schrödinger': (_, t) => { has(t, String.raw`i\hbar\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\psi}{\partial x^2} + V\psi`); const p = me * 1e6, K = p / hb, E = p * p / (2 * me); near(evalTex(String.raw`\frac{\hbar^2}{2m}`, C) * K * K, E, 1e-12, 'onda piana: E = p²/2m') },
  'Stati stazionari': (_, t) => { has(t, String.raw`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi`); const f = (x: number) => Math.exp(-x * x / 2); for (const x of [0, 0.6, 1.4]) near(-0.5 * d2(f, x) + 0.5 * x * x * f(x), 0.5 * f(x), 1e-6, 'stato fondamentale dell’oscillatore, ħ = m = ω = 1') },
  'Normalizzazione': (_, t) => { has(t, String.raw`\int|\psi|^2\,dx = 1`); near(integrate((x) => (Math.SQRT2 * Math.sin(3 * Math.PI * x)) ** 2, 0, 1), 1, 1e-9, 'terzo stato della buca') },
  'Corrente di probabilità': (_, t) => { has(t, String.raw`\frac{\hbar}{m}\,\mathrm{Im}`); const v = 1e6, K = me * v / hb; near(evalTex(String.raw`\frac{\hbar}{m}`, C) * K, v, 1e-12, 'onda piana: densità per velocità') },
  'Buca infinita': (r) => { near(r(1, { n: 1, L: nm }) / eV, 0.3760301, 1e-6, 'elettrone in 1 nm'); near(r(1, { n: 3, L: nm }), 9 * r(1, { n: 1, L: nm }), 1e-12, 'n al quadrato') },
  'Oscillatore armonico': (r) => { const w = 5e14, a = me * w / hb, f = (y: number) => y * Math.exp(-y * y / 2); const y = 0.8; near(r(1, { n: 1, '\\omega': w }), (hb * hb * a / me) * (-0.5 * d2(f, y) / f(y) + 0.5 * y * y), 1e-6, 'primo stato eccitato') },
  'Decadimento in una barriera': (r) => near(r(1, { V: 5 * eV, E: 4 * eV }), 5.123167e9, 1e-6, 'un elettronvolt sotto la barriera'),
  'Tunnel attraverso una barriera spessa': (_, t) => { const T = (E: number, V: number, q: number) => 1 / (1 + V * V * Math.sinh(q) ** 2 / (4 * E * (V - E))); const q = String(t.split('\\sim')[1].trim()); const f = (L: number) => evalTex(q, { e: Math.E, '\\kappa': 5, L }); near(T(1, 3, 5 * 3) / T(1, 3, 5 * 2.6), f(3) / f(2.6), 1e-5, 'andamento della soluzione esatta') },
  'Livelli dell’idrogeno': (r) => { near(r(1, { n: 1, e }) / eV, -13.605693, 1e-7, 'energia di Rydberg'); near(r(1, { n: 2, e }) / eV, -3.401423, 1e-6, 'secondo livello') },
  'Raggio di Bohr': (r, t) => { has(t, 'a_0 = '); near(r(1, { e }), a0, 1e-8, 'valore CODATA') },
  'Righe dell’idrogeno': (_, t) => { has(t, String.raw`\frac1\lambda = `); near(1 / evalTex(sides(t)[1], { ...C, n_1: 2, n_2: 3 }) / nm, 656.1123, 1e-6, 'riga H-alfa, nucleo fermo') },

  'Energia, impulso e massa': (_, t) => { has(t, 'E^2 = '); const p = 3e-22; near(Math.sqrt(evalTex(sides(t)[1], { ...C, p })), me * c * c / Math.sqrt(1 - (p * c / Math.hypot(p * c, me * c * c)) ** 2), 1e-12, 'uguale a γmc²') },
  'Equazione di Dirac': (_, t) => {
    has(t, String.raw`c\,\boldsymbol\alpha\cdot\hat{\mathbf p} + \beta mc^2`)
    // H² = (p²c² + m²c⁴)·1 con le matrici scritte per esteso, c = m = 1
    const p = [0.3, -0.7, 1.1], [x, y, z] = p, H = [[[1, 0], [0, 0], [z, 0], [x, -y]], [[0, 0], [1, 0], [x, y], [-z, 0]], [[z, 0], [x, -y], [-1, 0], [0, 0]], [[x, y], [-z, 0], [0, 0], [-1, 0]]]
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let re = 0, im = 0; for (let n = 0; n < 4; n++) { const [a, q] = H[i][n], [f, g] = H[n][j]; re += a * f - q * g; im += a * g + q * f } assert.ok(Math.hypot(re - (i === j ? 1 + x * x + y * y + z * z : 0), im) < 1e-12) }
  },
  'Corrente di Dirac': (_, t) => { has(t, String.raw`c\,\Psi^\dagger\boldsymbol\alpha\Psi`); const p = 0.8, E = Math.hypot(1, p), u = [1, p / (E + 1)]; near(2 * u[0] * u[1] / (u[0] ** 2 + u[1] ** 2), p / E, 1e-12, 'densità per velocità di gruppo') },
  'Frequenza dello Zitterbewegung': (r) => near(r(1, {}), 1.5526881e21, 1e-6, 'elettrone fermo'),
  'Momento magnetico dell’elettrone': (_, t) => { has(t, String.raw`-g\,\frac{e}{2m}\,\mathbf S,\quad g = 2`); near(2 * evalTex(String.raw`\frac{e}{2m}`, { ...C, e }) * hb / 2, 9.2740100657e-24, 1e-8, 'magnetone di Bohr') },
  'Costante di struttura fine': (_, t) => { const [, a, z] = t.split(/=|\\simeq/); near(evalTex(a, { ...C, e }), alpha, 1e-9, 'valore CODATA'); near(evalTex(z, {}), alpha, 1e-7, '1/137,036') },
  'Idrogeno secondo Dirac': (r) => { const E = (n: number, j: number, Z = 1) => r(1, { n, j, Z }) / eV, mc2 = me * c * c / eV; near(mc2 - E(1, 0.5), 13.605874, 1e-5, 'primo livello'); near(E(2, 1.5) - E(2, 0.5), 4.52838e-5, 1e-4, 'struttura fine 2p'); near(E(1, 0.5, 92) / mc2, Math.sqrt(1 - (92 * alpha) ** 2), 1e-12, 'uranio') },

  'Valore medio dell’energia': (_, t) => { has(t, String.raw`\int\psi^*\hat H\psi\,dx`); const f = (x: number) => Math.sqrt(30) * x * (1 - x); near(integrate((x) => f(x) * -0.5 * d2(f, x), 0, 1), 5, 1e-6, 'parabola nella buca: 5 contro π²/2') },
  'Commutatore di posizione e impulso': (_, t) => { has(t, String.raw`[\hat x,\hat p] = i\hbar`); const f = (x: number) => Math.exp(-x * x) * (1 + x), x = 0.4; near(-(x * d1(f, x) - d1((y) => y * f(y), x)), f(x), 1e-6, 'x p − p x applicato a una funzione, diviso i') },
  'Evoluzione nel tempo': (_, t) => { has(t, String.raw`|\psi(t)\rangle = e^{-i\hat Ht/\hbar}\,|\psi(0)\rangle`); const E = 3, s = 0.2, re = (x: number) => Math.cos(-E * x), im = (x: number) => Math.sin(-E * x); near(-d1(im, s), E * re(s), 1e-6, 'parte reale di iħ∂ψ/∂t = Eψ'); near(d1(re, s), E * im(s), 1e-6, 'parte immaginaria') },
  // H = p²/2 + V: i[H, p] = i[V, p] = −V′, cioè la forza
  'Variazione di un valore medio': (_, t) => { has(t, String.raw`\frac{i}{\hbar}\langle[\hat H,\hat p]\rangle`); const V = (x: number) => x ** 4, f = (x: number) => Math.exp(-((x - 0.5) ** 2)), x = 0.7; near(V(x) * d1(f, x) - d1((y) => V(y) * f(y), x), -4 * x ** 3 * f(x), 1e-5, 'uguale alla forza') },
  'Da posizione a impulso': (_, t) => { has(t, String.raw`\frac{1}{\sqrt{2\pi}}\int\psi(x)\,e^{-ikx}dx`); const psi = (x: number) => Math.PI ** -0.25 * Math.exp(-x * x / 2), q = 1.3; near(evalTex(String.raw`\frac{1}{\sqrt{2\pi}}`, {}) * integrate((x) => psi(x) * Math.cos(q * x), -10, 10), psi(q), 1e-7, 'la gaussiana unitaria resta tale, norma compresa') },
  'Spin un mezzo': (_, t) => { has(t, String.raw`\frac\hbar2\,\boldsymbol\sigma`); near(evalTex(String.raw`\frac\hbar2`, C), 5.272859e-35, 1e-6, 'autovalore ħ/2'); const s = evalTex(String.raw`\frac\hbar2`, C); near(3 * s * s, 0.5 * 1.5 * hb * hb, 1e-12, 's(s+1)ħ²') },
  // l = 2, m = 2: L² = Lz² + ħLz sullo stato più alto
  'Momento angolare orbitale': (_, t) => { has(t, 'L^2 = '); near(evalTex(sides(t)[1], { ...C, l: 2 }), (4 + 2) * hb * hb, 1e-12, 'l = 2') },
  'Precessione in un campo magnetico': (r) => near(r(1, { '\\gamma': 2.6752218708e8, B: 1.5 }) / (2 * Math.PI) / 1e6, 63.86622, 1e-6, 'protoni a 1,5 tesla, in MHz'),

  'Regola di Born': (_, t) => { has(t, String.raw`|\langle\varphi|\psi\rangle|^2`); const a = 0.9, P = [Math.cos(a), Math.sin(a)].map((x) => x ** 2); near(P[0] + P[1], 1, 1e-12, 'le probabilità sommano a uno') },
  'Limite di Bell (CHSH)': (_, t) => {
    has(t, String.raw`\leq 2,`, String.raw`|S|_{QM} \leq 2\sqrt2`)
    let classic = 0; for (let n = 0; n < 16; n++) { const [A, B, X, Y] = [1, 2, 4, 8].map((q) => (n & q ? 1 : -1)); classic = Math.max(classic, Math.abs(A * X - A * Y + B * X + B * Y)) }
    const E = (a: number, z: number) => -Math.cos(a - z), g = Math.PI / 4
    assert.equal(classic, 2); near(Math.abs(E(0, g) - E(0, 3 * g) + E(2 * g, g) + E(2 * g, 3 * g)), evalTex(String.raw`2\sqrt2`, {}), 1e-12, 'singoletto agli angoli migliori')
  },
  'Trasformata di Fourier quantistica': (_, t) => { has(t, String.raw`\frac{1}{\sqrt N}\sum_k e^{2\pi i jk/N}|k\rangle`); const N = 8; for (const j of [0, 3]) { let re = 0; for (let n = 0; n < N; n++) re += Math.cos(2 * Math.PI * (j - 3) * n / N) / N; near(1 + re, j === 3 ? 2 : 1, 1e-12, 'le colonne sono ortonormali') } },
  'Periodo e fattori': (_, t) => { has(t, String.raw`a^r \equiv 1 \pmod N`, String.raw`\gcd(a^{r/2}\pm1,\,N)`); const gcd = (a: number, z: number): number => (z ? gcd(z, a % z) : a), N = 21, a = 2; let q = 1, x = a; while (x !== 1) { x = x * a % N; q++ } assert.equal(q, 6); assert.deepEqual([gcd(a ** (q / 2) - 1, N), gcd(a ** (q / 2) + 1, N)], [7, 3]) },

  'Fattore di Lorentz': (r) => near(r(1, { v: 0.6 * c }), 1.25, 1e-12, 'a 0,6 c'),
  'Trasformazione del tempo': (_, t) => near(evalTex(sides(t)[1], { ...C, '\\gamma': 1.25, v: 0.6 * c, t: 5, x: 0.6 * c * 5 }), 4, 1e-12, 'orologio in moto a 0,6 c dopo 5 s'),
  'Trasformazione dello spazio': (_, t) => { const v = { ...C, '\\gamma': 1.25, v: 0.6 * c }, x = 2e9, s = 3, tt = 1.25 * (s - 0.6 * x / c); near(c * c * tt * tt - evalTex(sides(t)[1], { ...v, x, t: s }) ** 2, c * c * s * s - x * x, 1e-10, 'l’intervallo non cambia') },
  'Somma delle velocità': (r) => { near(r(1, { u: 0.5 * c, v: 0.5 * c }) / c, 0.8, 1e-12, 'metà più metà'); near(r(1, { u: c, v: 0.3 * c }), c, 1e-12, 'la luce resta a c') },
  'Intervallo': (_, t) => { has(t, 's^2 = '); assert.ok(Math.abs(evalTex(sides(t)[1], { ...C, t: 2, x: 2 * c })) < 1) },
  'Dilatazione del tempo': (_, t) => near(2.1969811e-6 / (evalTex(sides(t)[1], { t: 1, '\\gamma': 29.327 })), 64.43e-6, 1e-3, 'muoni nell’anello del CERN'),
  'Energia totale': (r) => { near(r(1, { '\\gamma': 1 }) / eV, 510998.95, 1e-7, 'elettrone fermo'); const g = 1.0001; near(r(1, { '\\gamma': g }) - r(1, { '\\gamma': 1 }), 0.5 * me * c * c * (1 - 1 / g ** 2), 2e-4, 'a bassa velocità resta mv²/2') },
  // Campo debole: G_00 = 2∇²Φ/c² e ∇²Φ = 4πGρ, con T_00 = ρc²
  'Equazioni di Einstein': (_, t) => { has(t, String.raw`\frac{8\pi G}{c^4}\,T_{\mu\nu}`); const rho = 1000; near(evalTex(String.raw`\frac{8\pi G}{c^4}`, C) * rho * c * c, 2 * 4 * Math.PI * G * rho / (c * c), 1e-12, 'limite di Newton') },
  'Orizzonte di un buco nero': (r) => near(r(1, { G: 1, M: GMsun }), 2953.25, 1e-5, 'massa del Sole, in metri'),
  'Tempo in un campo gravitazionale': (r) => { const q = (rr: number) => r(1, { t: 1, G: 1, M: GMearth, r: rr }); near((q(2.6562e7) - q(6.371e6)) * day * 1e6, 45.7, 5e-3, 'satelliti GPS: microsecondi al giorno per la sola gravità') },
  'Avanzamento del perielio': (_, t) => near(evalTex(sides(t)[1], { ...C, G: 1, M: GMsun, a: 5.7909e10, e: 0.20563 }) * 100 * year / (87.9691 * day) / arcsec, 42.98, 5e-4, 'Mercurio, secondi d’arco al secolo'),
  'Deviazione della luce': (r) => near(r(1, { G: 1, M: GMsun, R: 6.957e8 }) / arcsec, 1.7512, 5e-4, 'al bordo del Sole'),

  'Energia di Coulomb': (r) => near(r(1, { Z: 1, e, r: a0 }) / eV, -27.211386, 1e-6, 'due volte l’energia di Rydberg'),
  'Diffrazione da un cristallo': (r) => near(r(1, { d: 0.0909 * nm, '\\theta': 65 * Math.PI / 180 }), h / Math.sqrt(2 * me * 54 * eV), 0.02, 'Davisson e Germer: elettroni a 54 eV sul nichel'),
  'Distanza minima dal nucleo': (_, t) => { const E = 7.7e6 * eV, d = evalTex(sides(t)[1], { ...C, Z: 79, e, E }); near(2 * 79 * 1.43996448e-9 * eV / d, E, 1e-7, 'tutta l’energia diventa repulsione'); near(d, 2.955e-14, 1e-3, 'oro, particelle alfa da 7,7 MeV') },
  'Sovrapposizione di due orbitali 1s': (_, t) => {
    const R = 2, S = evalTex(sides(t)[1], { e: Math.E, R: 2 * a0, a_0: a0 })
    // integrale nelle coordinate ellittiche: dV = R³/8 (μ² − ν²) dμ dν dφ, r₁ + r₂ = Rμ
    near(S, integrate((mu) => Math.exp(-R * mu) * (2 * mu * mu - 2 / 3), 1, 30, 60000) * R ** 3 / 4, 1e-6, 'integrale nello spazio')
  },
  'Popolazione di due livelli': (_, t) => { has(t, String.raw`\frac{n_2}{n_1} = `); const f = (nu: number) => evalTex(sides(t)[1], { ...C, e: Math.E, T: 300, '\\nu': nu }); near(f(k * 300 / h), Math.exp(-1), 1e-12, 'salto pari a kT'); near(1 - f(63.87e6), 1.0217e-5, 1e-3, 'protoni a 1,5 tesla e 300 K') },
  'Portatori in un semiconduttore': (_, t) => { const n = Math.sqrt(evalTex(sides(t)[1], { ...C, e: Math.E, N_c: 2.86e25, N_v: 2.69e25, E_g: 1.1246 * eV, T: 300 })); near(n, 1e16, 0.05, 'silicio puro a 300 K, per metro cubo') },
}

test('formulario: ogni formula, letta come è stampata, dà il valore atteso', () => {
  assert.deepEqual(Object.keys(CHECKS).sort(), FORMULAS.map((f) => f.name).sort(), 'ogni formula ha la sua prova')
  const errors: string[] = []
  for (const f of FORMULAS) {
    try { CHECKS[f.name]((part, vars) => evalTex(sides(f.tex)[part], { ...C, ...vars }), f.tex) } catch (x) { errors.push(`${f.name}: ${(x as Error).message}`) }
  }
  assert.deepEqual(errors, [])
})

test('formulario: il controllo sa bocciare un coefficiente sbagliato', () => {
  near(evalTex(String.raw`e^{-h\nu/kT}`, { e: Math.E, h: 2, '\\nu': 3, k: 4, T: 5 }), Math.exp(-6 / 20), 1e-12, 'precedenza della barra')
  near(evalTex(String.raw`\frac12\sqrt{(j+\frac12)^2}`, { j: 1.5 }), 1, 1e-12, 'frazioni senza graffe')
  assert.throws(() => near(evalTex(String.raw`\frac{2GM}{c^2R}`, { ...C, G: 1, M: GMsun, R: 6.957e8 }) / arcsec, 1.7512, 5e-4, 'metà della deviazione'))
  assert.throws(() => evalTex('q x', { x: 1 }), /simbolo senza valore/)
})
