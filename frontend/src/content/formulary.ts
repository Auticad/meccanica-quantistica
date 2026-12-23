import { dimension, unitDimension } from '../engine/units.ts'
import type { SourceKey } from './sources.ts'

const r = String.raw

/** Simboli: formula, significato, unità. Il controllo delle dimensioni parte da qui. */
export const SYMBOLS = {
  h: ['h', 'costante di Planck', 'J s'], hbar: [r`\hbar`, 'costante di Planck ridotta', 'J s'], c: ['c', 'velocità della luce', 'm s^-1'],
  e: ['e', 'carica elementare', 'C'], eps0: [r`\varepsilon_0`, 'costante dielettrica del vuoto', 'C^2 N^-1 m^-2'], kB: ['k', 'costante di Boltzmann', 'J K^-1'],
  G: ['G', 'costante di gravitazione', 'N m^2 kg^-2'], sigma: [r`\sigma`, 'costante di Stefan e Boltzmann', 'W m^-2 K^-4'], b: ['b', 'costante di Wien', 'm K'],
  alpha: [r`\alpha`, 'costante di struttura fine', '1'], Ry: [r`R_\infty`, 'costante di Rydberg', 'm^-1'], a0: ['a_0', 'raggio di Bohr', 'm'],
  m: ['m', 'massa', 'kg'], M: ['M', 'massa del corpo centrale', 'kg'], E: ['E', 'energia', 'J'], V: ['V', 'energia potenziale', 'J'], W: ['W', 'energia di estrazione', 'J'], Eg: ['E_g', 'intervallo tra le bande', 'J'],
  T: ['T', 'temperatura', 'K'], t: ['t', 'tempo', 's'], tau: [r`\tau`, 'tempo proprio', 's'], x: ['x', 'posizione', 'm'], r: ['r', 'distanza dal centro', 'm'], R: ['R', 'distanza', 'm'], d: ['d', 'distanza', 'm'], a: ['a', 'semiasse maggiore', 'm'], Lw: ['L', 'larghezza', 'm'],
  u: ['u', 'spostamento della corda', 'm'], v: ['v', 'velocità', 'm s^-1'], lambda: [r`\lambda`, 'lunghezza d’onda', 'm'], nu: [r`\nu`, 'frequenza', 'Hz'], omega: [r`\omega`, 'pulsazione', 's^-1'], k: ['k', 'numero d’onda', 'm^-1'], kappa: [r`\kappa`, 'decadimento nella barriera', 'm^-1'],
  p: ['p', 'impulso', 'kg m s^-1'], psi: [r`\psi`, 'funzione d’onda in una dimensione', 'm^-1/2'], phi: [r`\varphi(k)`, 'funzione d’onda negli impulsi', 'm^1/2'], Psi: [r`\Psi`, 'funzione d’onda in tre dimensioni', 'm^-3/2'],
  j1: ['j', 'corrente di probabilità', 's^-1'], j3: [r`\mathbf j`, 'corrente di probabilità', 'm^-2 s^-1'], L: ['L', 'momento angolare', 'J s'], S: ['S', 'spin', 'J s'], mu: [r`\mu`, 'momento magnetico', 'J T^-1'], B: ['B', 'campo magnetico', 'T'], gyro: [r`\gamma`, 'rapporto giromagnetico', 's^-1 T^-1'],
  Bl: [r`B_\lambda`, 'radianza spettrale, per steradiante', 'W m^-3'], I: ['I', 'potenza emessa per area', 'W m^-2'], s: ['s', 'intervallo', 'm'], rs: ['r_s', 'raggio dell’orizzonte', 'm'], angle: [r`\theta`, 'angolo', '1'],
  Gmn: [r`G_{\mu\nu}`, 'tensore di Einstein', 'm^-2'], Tmn: [r`T_{\mu\nu}`, 'energia e impulso', 'Pa'], ne: ['n_e', 'elettroni per volume', 'm^-3'], nh: ['n_h', 'lacune per volume', 'm^-3'], Nc: ['N_c', 'stati disponibili in conduzione', 'm^-3'], Nv: ['N_v', 'stati disponibili in valenza', 'm^-3'],
  Z: ['Z', 'numero atomico', '1'], n: ['n', 'numero quantico intero', '1'], l: ['l', 'numero quantico orbitale', '1'], P: ['P', 'probabilità', '1'], Sb: ['S', 'combinazione di Bell', '1'], ov: ['S', 'sovrapposizione', '1'], g: [r`\gamma`, 'fattore di Lorentz', '1'], ecc: ['e', 'eccentricità', '1'],
} as const satisfies Record<string, readonly [string, string, string]>
export type SymbolKey = keyof typeof SYMBOLS

export const AREAS = ['Onde e quanti', 'Schrödinger', 'Dirac', 'Operatori e spin', 'Entanglement e computer', 'Relatività', 'Atomi e materia'] as const
export interface Formula {
  name: string
  area: (typeof AREAS)[number]
  tex: string
  /** Primo membro e addendi del secondo: devono avere tutti le stesse dimensioni. */
  left: string
  right: string[]
  /** Argomenti di esponenziali o seni, e quantità sotto radice accanto a 1: numeri puri. */
  pure?: string[]
  /** Simboli senza dimensioni che compaiono nella formula. */
  also?: SymbolKey[]
  /** Simboli non elencati sopra e condizioni in cui la formula vale. */
  note?: string
  source: SourceKey
  lab?: string
}

const [W, Q, D, O, N, G, A] = AREAS
export const FORMULAS: Formula[] = [
  { name: 'Equazione delle onde', area: W, tex: r`\frac{\partial^2 u}{\partial t^2} = v^2\frac{\partial^2 u}{\partial x^2}`, left: 'u t^-2', right: ['v^2 u x^-2'], source: 'f1_47', lab: '/onde' },
  { name: 'Lunghezza d’onda e frequenza', area: W, tex: r`v = \lambda\nu`, left: 'v', right: ['lambda nu'], source: 'f1_47', lab: '/onde' },
  { name: 'Energia di un quanto', area: W, tex: r`E = h\nu = \hbar\omega`, left: 'E', right: ['h nu', 'hbar omega'], source: 'f3_07', lab: '/fondamenti/fisica' },
  { name: 'Onda di de Broglie', area: W, tex: r`p = \frac{h}{\lambda} = \hbar k`, left: 'p', right: ['h lambda^-1', 'hbar k'], source: 'f3_02', lab: '/schrodinger/fenditure' },
  { name: 'Indeterminazione', area: W, tex: r`\Delta x\,\Delta p \geq \frac{\hbar}{2}`, left: 'x p', right: ['hbar'], note: r`$\Delta x$ e $\Delta p$ sono le deviazioni standard di posizione e impulso.`, source: 'f3_16', lab: '/onde' },
  { name: 'Spettro di Planck', area: W, tex: r`B_\lambda = \frac{2hc^2}{\lambda^5}\,\frac{1}{e^{hc/\lambda kT}-1}`, left: 'Bl', right: ['h c^2 lambda^-5'], pure: ['h c lambda^-1 kB^-1 T^-1'], source: 'f3_04', lab: '/fondamenti/fisica' },
  { name: 'Legge di Wien', area: W, tex: r`\lambda_{max}\,T = b`, left: 'lambda T', right: ['b'], source: 'codata', lab: '/fondamenti/fisica' },
  { name: 'Legge di Stefan e Boltzmann', area: W, tex: r`I = \sigma T^4`, left: 'I', right: ['sigma T^4'], note: r`Vale per un corpo nero, che assorbe tutta la luce che riceve.`, source: 'codata', lab: '/fondamenti/fisica' },
  { name: 'Effetto fotoelettrico', area: W, tex: r`E_{max} = h\nu - W`, left: 'E', right: ['h nu', 'W'], note: r`È l’energia massima degli elettroni emessi. Sotto la soglia $h\nu = W$ non ne esce nessuno.`, source: 'millikan', lab: '/approfondimenti/esperimenti' },
  { name: 'Effetto Compton', area: W, tex: r`\lambda' - \lambda = \frac{h}{mc}\,(1-\cos\theta)`, left: 'lambda', right: ['h m^-1 c^-1'], also: ['angle'], note: r`$\lambda$ prima dell’urto, $\lambda'$ dopo. L’elettrone è libero e fermo prima dell’urto; $m$ è la sua massa.`, source: 'codata', lab: '/approfondimenti/esperimenti' },

  { name: 'Equazione di Schrödinger', area: Q, tex: r`i\hbar\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\psi}{\partial x^2} + V\psi`, left: 'hbar psi t^-1', right: ['hbar^2 m^-1 psi x^-2', 'V psi'], source: 'f3_16', lab: '/schrodinger/tunnel' },
  { name: 'Stati stazionari', area: Q, tex: r`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi`, left: 'E psi', right: ['hbar^2 m^-1 psi x^-2', 'V psi'], source: 'f3_16', lab: '/schrodinger/livelli' },
  { name: 'Normalizzazione', area: Q, tex: r`\int|\psi|^2\,dx = 1`, left: 'P', right: ['psi^2 x'], source: 'f3_16', lab: '/schrodinger/livelli' },
  { name: 'Corrente di probabilità', area: Q, tex: r`j = \frac{\hbar}{m}\,\mathrm{Im}\left(\psi^*\frac{\partial\psi}{\partial x}\right)`, left: 'j1', right: ['hbar m^-1 psi^2 x^-1'], source: 'flux', lab: '/schrodinger/tunnel' },
  { name: 'Buca infinita', area: Q, tex: r`E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}`, left: 'E', right: ['hbar^2 m^-1 Lw^-2'], also: ['n'], note: r`$n$ parte da 1.`, source: 'potentials', lab: '/schrodinger/livelli' },
  { name: 'Oscillatore armonico', area: Q, tex: r`E_n = \hbar\omega\left(n+\tfrac12\right)`, left: 'E', right: ['hbar omega'], also: ['n'], note: r`$n$ parte da 0.`, source: 'oscillator', lab: '/schrodinger/livelli' },
  { name: 'Decadimento in una barriera', area: Q, tex: r`\kappa = \frac{\sqrt{2m(V-E)}}{\hbar}`, left: 'kappa', right: ['m^1/2 V^1/2 hbar^-1', 'm^1/2 E^1/2 hbar^-1'], note: r`Vale dove l’energia è minore del potenziale.`, source: 'barrier', lab: '/schrodinger/tunnel' },
  { name: 'Tunnel attraverso una barriera spessa', area: Q, tex: r`P \sim e^{-2\kappa L}`, left: 'P', right: ['1'], pure: ['kappa Lw'], note: r`Dà l’andamento, non il valore: davanti manca un fattore. Vale quando $\kappa L$ è molto maggiore di 1.`, source: 'barrier', lab: '/schrodinger/tunnel' },
  { name: 'Livelli dell’idrogeno', area: Q, tex: r`E_n = -\frac{m e^4}{8\varepsilon_0^2h^2n^2}`, left: 'E', right: ['m e^4 eps0^-2 h^-2'], also: ['n'], note: r`Nucleo fermo. Con la massa vera del protone l’energia cambia di circa una parte su duemila.`, source: 'f3_19', lab: '/schrodinger/idrogeno' },
  { name: 'Raggio di Bohr', area: Q, tex: r`a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m e^2}`, left: 'a0', right: ['eps0 hbar^2 m^-1 e^-2'], note: r`Nucleo fermo; $m$ è la massa dell’elettrone.`, source: 'codata', lab: '/schrodinger/idrogeno' },
  { name: 'Righe dell’idrogeno', area: Q, tex: r`\frac1\lambda = R_\infty\left(\frac{1}{n_1^2}-\frac{1}{n_2^2}\right)`, left: 'lambda^-1', right: ['Ry'], also: ['n'], note: r`$n_1$ è il livello di arrivo, $n_2$ quello di partenza, più alto. Nucleo fermo.`, source: 'codata', lab: '/schrodinger/idrogeno' },

  { name: 'Energia, impulso e massa', area: D, tex: r`E^2 = (pc)^2 + (mc^2)^2`, left: 'E^2', right: ['p^2 c^2', 'm^2 c^4'], source: 'f1_16', lab: '/dirac/energie' },
  { name: 'Equazione di Dirac', area: D, tex: r`i\hbar\frac{\partial\Psi}{\partial t} = \left(c\,\boldsymbol\alpha\cdot\hat{\mathbf p} + \beta mc^2\right)\Psi`, left: 'hbar Psi t^-1', right: ['c p Psi', 'm c^2 Psi'], note: r`Particella libera. $\boldsymbol\alpha$ e $\beta$ sono matrici 4 × 4 e $\Psi$ ha quattro componenti.`, source: 'dirac', lab: '/dirac/energie' },
  { name: 'Corrente di Dirac', area: D, tex: r`\mathbf j = c\,\Psi^\dagger\boldsymbol\alpha\Psi`, left: 'j3', right: ['c Psi^2'], note: r`$\boldsymbol\alpha$ sono le tre matrici dell’equazione di Dirac.`, source: 'diracCurrent', lab: '/dirac/zitterbewegung' },
  { name: 'Frequenza dello Zitterbewegung', area: D, tex: r`\omega = \frac{2mc^2}{\hbar}`, left: 'omega', right: ['m c^2 hbar^-1'], note: r`Per una particella con impulso vicino a zero.`, source: 'diracAll', lab: '/dirac/zitterbewegung' },
  { name: 'Momento magnetico dell’elettrone', area: D, tex: r`\boldsymbol\mu = -g\,\frac{e}{2m}\,\mathbf S,\quad g = 2`, left: 'mu', right: ['e m^-1 S'], note: r`$g$ è un numero puro. L’equazione di Dirac dà 2; il valore misurato è circa 2,00232, per effetti dell’elettrodinamica quantistica.`, source: 'diracSlow', lab: '/dirac/struttura-fine' },
  { name: 'Costante di struttura fine', area: D, tex: r`\alpha = \frac{e^2}{4\pi\varepsilon_0\hbar c} \simeq \frac{1}{137{,}036}`, left: 'alpha', right: ['e^2 eps0^-1 hbar^-1 c^-1'], source: 'codata', lab: '/dirac/struttura-fine' },
  { name: 'Idrogeno secondo Dirac', area: D, tex: r`E_{nj} = mc^2\left[1+\left(\frac{Z\alpha}{n-j-\frac12+\sqrt{(j+\frac12)^2-Z^2\alpha^2}}\right)^2\right]^{-1/2}`, left: 'E', right: ['m c^2'], pure: ['Z alpha'], also: ['n'], note: r`$j$ è il numero quantico del momento angolare totale: 1/2, 3/2… fino a $n-\frac12$. L’energia comprende quella a riposo. Nucleo fermo e puntiforme.`, source: 'diracAtom', lab: '/dirac/struttura-fine' },

  { name: 'Valore medio dell’energia', area: O, tex: r`\langle E\rangle = \int\psi^*\hat H\psi\,dx`, left: 'E', right: ['psi^2 E x'], note: r`$\hat H$ è l’operatore dell’energia, o hamiltoniana. $\psi$ è normalizzata.`, source: 'f3_20', lab: '/notazione' },
  { name: 'Commutatore di posizione e impulso', area: O, tex: r`[\hat x,\hat p] = i\hbar`, left: 'x p', right: ['hbar'], note: r`$[\hat x,\hat p] = \hat x\hat p - \hat p\hat x$.`, source: 'f3_20', lab: '/fondamenti/matematica' },
  { name: 'Evoluzione nel tempo', area: O, tex: r`|\psi(t)\rangle = e^{-i\hat Ht/\hbar}\,|\psi(0)\rangle`, left: 'psi', right: ['psi'], pure: ['E t hbar^-1'], note: r`$\hat H$ è l’operatore dell’energia, qui costante nel tempo.`, source: 'f3_08', lab: '/notazione' },
  { name: 'Variazione di un valore medio', area: O, tex: r`\frac{d\langle\hat p\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H,\hat p]\rangle`, left: 'p t^-1', right: ['hbar^-1 E p'], note: r`$\hat H$ è l’operatore dell’energia. La stessa forma vale per ogni grandezza che non dipende dal tempo in modo esplicito.`, source: 'f3_20' },
  { name: 'Da posizione a impulso', area: O, tex: r`\varphi(k) = \frac{1}{\sqrt{2\pi}}\int\psi(x)\,e^{-ikx}dx`, left: 'phi', right: ['psi x'], pure: ['k x'], source: 'f3_16', lab: '/fondamenti/matematica' },
  { name: 'Spin un mezzo', area: O, tex: r`\hat{\mathbf S} = \frac\hbar2\,\boldsymbol\sigma`, left: 'S', right: ['hbar'], note: r`$\boldsymbol\sigma$ sono le tre matrici di Pauli.`, source: 'f3_11', lab: '/notazione' },
  { name: 'Momento angolare orbitale', area: O, tex: r`L^2 = \hbar^2\,l(l+1)`, left: 'L^2', right: ['hbar^2'], also: ['l'], source: 'f3_18', lab: '/schrodinger/idrogeno' },
  { name: 'Precessione in un campo magnetico', area: O, tex: r`\omega = \gamma B`, left: 'omega', right: ['gyro B'], source: 'f2_35', lab: '/approfondimenti/applicazioni' },

  { name: 'Regola di Born', area: N, tex: r`P(\varphi) = |\langle\varphi|\psi\rangle|^2`, left: 'P', right: ['psi^2 x'], note: r`$|\psi\rangle$ è lo stato prima della misura, $|\varphi\rangle$ quello corrispondente al risultato. Entrambi hanno norma 1.`, source: 'f3_03', lab: '/notazione' },
  { name: 'Limite di Bell (CHSH)', area: N, tex: r`|S| \leq 2,\qquad |S|_{QM} \leq 2\sqrt2`, left: 'Sb', right: ['1'], note: r`2 è il limite di ogni teoria locale con valori prefissati; $2\sqrt2$ è il massimo della meccanica quantistica (QM).`, source: 'bell', lab: '/entanglement/bell' },
  { name: 'Trasformata di Fourier quantistica', area: N, tex: r`|j\rangle \to \frac{1}{\sqrt N}\sum_k e^{2\pi i jk/N}|k\rangle`, left: '1', right: ['1'], note: r`$N = 2^n$ è il numero di stati di base di $n$ qubit; $j$ e $k$ vanno da 0 a $N-1$.`, source: 'shor', lab: '/computer/circuiti' },
  { name: 'Periodo e fattori', area: N, tex: r`a^r \equiv 1 \pmod N \;\Rightarrow\; \gcd(a^{r/2}\pm1,\,N)`, left: '1', right: ['1'], note: r`$N$ è il numero da scomporre, $a$ un numero senza fattori comuni con $N$, $r$ il periodo delle potenze di $a$. Serve $r$ pari e $a^{r/2}$ diverso da $-1$ modulo $N$.`, source: 'shor', lab: '/computer/shor' },

  { name: 'Fattore di Lorentz', area: G, tex: r`\gamma = \frac{1}{\sqrt{1-v^2/c^2}}`, left: 'g', right: ['1'], pure: ['v^2 c^-2'], source: 'f1_15', lab: '/relativita/spaziotempo' },
  { name: 'Trasformazione del tempo', area: G, tex: r`t' = \gamma\left(t-\frac{vx}{c^2}\right)`, left: 't', right: ['g t', 'g v x c^-2'], note: r`Il secondo osservatore si muove a velocità $v$ lungo $x$.`, source: 'f1_15', lab: '/relativita/spaziotempo' },
  { name: 'Trasformazione dello spazio', area: G, tex: r`x' = \gamma\,(x-vt)`, left: 'x', right: ['g x', 'g v t'], note: r`Il secondo osservatore si muove a velocità $v$ lungo $x$.`, source: 'f1_15', lab: '/relativita/spaziotempo' },
  { name: 'Somma delle velocità', area: G, tex: r`w = \frac{u+v}{1+uv/c^2}`, left: 'v', right: ['v'], pure: ['v^2 c^-2'], note: r`$u$ è la velocità dell’oggetto nel sistema in moto, $v$ quella del sistema, $w$ quella vista da fermi. Tutte lungo la stessa retta.`, source: 'f1_16', lab: '/relativita/spaziotempo' },
  { name: 'Intervallo', area: G, tex: r`s^2 = c^2t^2 - x^2`, left: 's^2', right: ['c^2 t^2', 'x^2'], note: r`Con questa scelta di segno è positivo se tra i due eventi può passare un segnale più lento della luce.`, source: 'f1_17', lab: '/relativita/spaziotempo' },
  { name: 'Dilatazione del tempo', area: G, tex: r`\tau = \frac{t}{\gamma}`, left: 'tau', right: ['t g^-1'], source: 'f1_15', lab: '/relativita/orologi' },
  { name: 'Energia totale', area: G, tex: r`E = \gamma mc^2`, left: 'E', right: ['g m c^2'], source: 'f1_16', lab: '/dirac/energie' },
  { name: 'Equazioni di Einstein', area: G, tex: r`G_{\mu\nu} = \frac{8\pi G}{c^4}\,T_{\mu\nu}`, left: 'Gmn', right: ['G c^-4 Tmn'], note: r`Senza costante cosmologica. Il segno dipende dalle convenzioni; qui sono quelle della fonte.`, source: 'carroll' },
  { name: 'Orizzonte di un buco nero', area: G, tex: r`r_s = \frac{2GM}{c^2}`, left: 'rs', right: ['G M c^-2'], note: r`Buco nero senza rotazione né carica.`, source: 'carroll', lab: '/relativita/orbite' },
  { name: 'Tempo in un campo gravitazionale', area: G, tex: r`\tau = t\,\sqrt{1-\frac{2GM}{rc^2}}`, left: 'tau', right: ['t'], pure: ['G M r^-1 c^-2'], note: r`Orologio fermo fuori da una massa sferica che non ruota; $t$ è il tempo di un osservatore molto lontano.`, source: 'carroll', lab: '/relativita/orologi' },
  { name: 'Avanzamento del perielio', area: G, tex: r`\theta = \frac{6\pi GM}{c^2a(1-e^2)}`, left: 'angle', right: ['G M c^-2 a^-1'], also: ['ecc'], note: r`In radianti per orbita, con gravità debole.`, source: 'will', lab: '/relativita/verifiche' },
  { name: 'Deviazione della luce', area: G, tex: r`\theta = \frac{4GM}{c^2R}`, left: 'angle', right: ['G M c^-2 R^-1'], note: r`In radianti, con gravità debole; $R$ è la distanza minima dalla massa.`, source: 'eclipse', lab: '/relativita/verifiche' },

  { name: 'Energia di Coulomb', area: A, tex: r`V = -\frac{Ze^2}{4\pi\varepsilon_0r}`, left: 'V', right: ['Z e^2 eps0^-1 r^-1'], note: r`Tra un nucleo di carica $Ze$ e un elettrone.`, source: 'f3_19', lab: '/schrodinger/idrogeno' },
  { name: 'Diffrazione da un cristallo', area: A, tex: r`n\lambda = 2d\sin\theta`, left: 'n lambda', right: ['d'], also: ['angle'], note: r`$\theta$ si misura dal piano degli atomi, non dalla sua perpendicolare.`, source: 'f3_02', lab: '/approfondimenti/esperimenti' },
  { name: 'Distanza minima dal nucleo', area: A, tex: r`d = \frac{2Ze^2}{4\pi\varepsilon_0E}`, left: 'd', right: ['Z e^2 eps0^-1 E^-1'], note: r`Per una particella alfa, che ha carica $2e$, in un urto frontale. $E$ è la sua energia; il nucleo resta fermo.`, source: 'rutherfordMath', lab: '/approfondimenti/esperimenti' },
  { name: 'Sovrapposizione di due orbitali 1s', area: A, tex: r`S = e^{-R/a_0}\left(1+\frac{R}{a_0}+\frac{R^2}{3a_0^2}\right)`, left: 'ov', right: ['1', 'R a0^-1', 'R^2 a0^-2'], pure: ['R a0^-1'], source: 'h2plus', lab: '/fondamenti/chimica' },
  { name: 'Popolazione di due livelli', area: A, tex: r`\frac{n_2}{n_1} = e^{-h\nu/kT}`, left: '1', right: ['1'], pure: ['h nu kB^-1 T^-1'], note: r`$n_1$ e $n_2$ sono gli atomi nel livello basso e in quello alto, all’equilibrio e con la stessa molteplicità.`, source: 'f1_42', lab: '/approfondimenti/applicazioni' },
  { name: 'Portatori in un semiconduttore', area: A, tex: r`n_e n_h = N_cN_v\,e^{-E_g/kT}`, left: 'ne nh', right: ['Nc Nv'], pure: ['Eg kB^-1 T^-1'], note: r`All’equilibrio e con pochi portatori. In un cristallo puro $n_e = n_h$.`, source: 'f3_14', lab: '/approfondimenti/applicazioni' },
]

/** Dimensioni di un prodotto di simboli; "1" è un numero puro. */
export const termDimension = (term: string) => dimension(term, (n) => (n === '1' ? unitDimension('1') : Object.hasOwn(SYMBOLS, n) ? unitDimension(SYMBOLS[n as SymbolKey][2]) : undefined))
/** Simboli da spiegare sotto la formula, senza ripetizioni. */
export const symbolsOf = (f: Formula): SymbolKey[] => {
  const keys = [f.left, ...f.right, ...(f.pure ?? [])].join(' ').split(' ').map((x) => x.split('^')[0]).filter((k) => k !== '1')
  return [...new Set([...keys, ...(f.also ?? [])])] as SymbolKey[]
}
const SUPER = '⁰¹²³⁴⁵⁶⁷⁸⁹'
/** Unità da leggere: "J s", "m s⁻¹". */
export const unitText = (unit: string) => (unit === '1' ? 'numero puro' : unit.replace(/\^(-?)(\d)(?:\/(\d))?/g, (_, sign, a, b) => (sign ? '⁻' : '') + SUPER[+a] + (b ? 'ᐟ' + SUPER[+b] : '')).replace(/ /g, ' · '))
