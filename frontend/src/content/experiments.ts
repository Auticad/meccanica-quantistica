import type { SourceKey } from './sources.ts'
import { C, H, KB, QE } from '../engine/blackbody.ts'

export interface Control { label: string; unit: string; min: number; max: number; step: number; value: number }
export interface Reading { label: string; value: number; digits: number; unit: string }
export interface Calculator { controls: Control[]; presets?: [string, number[]][]; run: (v: number[]) => Reading[]; note: string }

const HC_NM = (H * C * 1e9) / QE //  1239,84 eV·nm
const ME = 9.1093837139e-31

export interface Experiment { id: string; year: string; who: string; name: string; question: string; setup: string; result: string; change: string; lab?: [string, string]; sources: SourceKey[]; calculator?: Calculator }

const r = String.raw
export const EXPERIMENTS: Experiment[] = [
  {
    id: 'young', year: '1801–1803', who: 'Thomas Young', name: 'Interferenza della luce',
    question: 'La luce è fatta di particelle, come pensava Newton, o di onde?',
    setup: 'Un fascio di luce viene diviso in due parti che poi si sovrappongono su uno schermo.',
    result: 'Compaiono frange chiare e scure. In alcuni punti luce più luce dà buio, cosa impossibile per particelle che si sommano.',
    change: 'La teoria ondulatoria prende il sopravvento. Un secolo dopo lo stesso schema, ripetuto con elettroni singoli, diventa il simbolo della meccanica quantistica.',
    lab: ['/schrodinger/fenditure', 'Doppia fenditura'], sources: ['young', 'f3_01'],
  },
  {
    id: 'michelson', year: '1887', who: 'Albert Michelson ed Edward Morley', name: 'La ricerca dell’etere',
    question: 'Se la luce è un’onda nell’etere, si riesce a misurare la velocità della Terra attraverso di esso?',
    setup: 'La luce percorre due bracci perpendicolari e torna a sovrapporsi. Ruotando lo strumento, le frange dovrebbero spostarsi.',
    result: 'Attesi circa 0,4 spostamenti di frangia, osservato nulla di distinguibile dall’errore di misura.',
    change: 'L’etere non serve più. Nel 1905 Einstein parte proprio dalla velocità della luce uguale per tutti. Quanto l’esperimento abbia pesato sulle sue idee è discusso dagli storici.',
    lab: ['/relativita/spaziotempo', 'Spazio-tempo'], sources: ['michelson', 'f1_15'],
    calculator: {
      controls: [{ label: 'Lunghezza del braccio', unit: 'm', min: 1, max: 30, step: 0.5, value: 11 }, { label: 'Velocità nell’etere', unit: 'km/s', min: 5, max: 60, step: 1, value: 30 }, { label: 'Lunghezza d’onda', unit: 'nm', min: 400, max: 700, step: 10, value: 550 }],
      run: ([d, v, l]) => [{ label: 'Spostamento atteso', value: (2 * d * (v * 1000) ** 2) / (C * C) / (l * 1e-9), digits: 2, unit: 'frange' }],
      note: 'Formula dell’epoca: 2Dv²/λc². Con 11 metri e 30 km/s si trova il valore atteso da Michelson e Morley.',
    },
  },
  {
    id: 'fotoelettrico', year: '1887–1916', who: 'Heinrich Hertz, Philipp Lenard, Robert Millikan', name: 'Effetto fotoelettrico',
    question: 'Perché la luce strappa elettroni a un metallo, e da che cosa dipende la loro energia?',
    setup: 'Luce di colore e intensità variabili su una lastra metallica. Si misura l’energia massima degli elettroni emessi.',
    result: 'L’energia dipende dal colore, non dall’intensità. Sotto una certa frequenza non esce nulla, per quanta luce si usi.',
    change: 'Einstein lo spiega nel 1905 con i quanti di luce. Millikan non ci credeva e lavorò per anni per smentirlo: nel 1916 confermò la formula con precisione.',
    lab: ['/fondamenti/fisica', 'Corpo nero'], sources: ['nobelCentury', 'millikan'],
    calculator: {
      controls: [{ label: 'Lunghezza d’onda', unit: 'nm', min: 150, max: 750, step: 5, value: 400 }, { label: 'Energia di estrazione', unit: 'eV', min: 1.8, max: 6, step: 0.1, value: 2.3 }],
      presets: [['Sodio', [400, 2.3]], ['Rame', [400, 4.7]], ['Rame, ultravioletto', [200, 4.7]]],
      run: ([l, w]) => { const E = HC_NM / l; return [{ label: 'Energia del fotone', value: E, digits: 2, unit: 'eV' }, { label: E > w ? 'Energia massima dell’elettrone' : 'Nessun elettrone: mancano', value: Math.abs(E - w), digits: 2, unit: 'eV' }, { label: 'Soglia', value: HC_NM / w, digits: 0, unit: 'nm' }] },
      note: 'Le energie di estrazione sono valori indicativi: cambiano con la superficie del metallo.',
    },
  },
  {
    id: 'rutherford', year: '1909–1911', who: 'Hans Geiger, Ernest Marsden, Ernest Rutherford', name: 'Il nucleo',
    question: 'Come è distribuita la carica positiva dentro l’atomo?',
    setup: 'Particelle alfa contro una lamina d’oro sottilissima, contando i lampi su uno schermo a tutti gli angoli.',
    result: 'Quasi tutte passano dritte. Circa una su qualche migliaio torna indietro.',
    change: 'La carica positiva sta in un nucleo minuscolo e l’atomo è quasi tutto vuoto. Nasce un problema nuovo: secondo la fisica classica quell’atomo non è stabile.',
    lab: ['/schrodinger/idrogeno', 'Atomo di idrogeno'], sources: ['rutherford', 'rutherfordMath'],
    calculator: {
      controls: [{ label: 'Energia della particella alfa', unit: 'MeV', min: 2, max: 10, step: 0.1, value: 7.7 }, { label: 'Numero atomico del bersaglio', unit: '', min: 13, max: 92, step: 1, value: 79 }],
      presets: [['Oro', [7.7, 79]], ['Alluminio', [7.7, 13]]],
      run: ([E, Z]) => { const d = (2 * Z * 1.43996) / E; return [{ label: 'Distanza minima nell’urto frontale', value: d, digits: 1, unit: 'fm' }, { label: 'Raggio di un atomo diviso per questa distanza', value: 150000 / d, digits: 0, unit: '' }] },
      note: 'Solo repulsione elettrica e bersaglio fermo. Raggio dell’atomo: circa 0,15 nm.',
    },
  },
  {
    id: 'stern', year: '1922', who: 'Otto Stern e Walther Gerlach', name: 'Lo spazio quantizzato',
    question: 'Il momento magnetico di un atomo può puntare in qualunque direzione?',
    setup: 'Atomi d’argento attraversano un campo magnetico non uniforme e si depositano su una lastra.',
    result: 'Due macchie separate, non una striscia continua.',
    change: 'La misura ha solo due esiti. Gli autori credettero di confermare il modello di Bohr: lo spin dell’elettrone, la spiegazione corretta, fu proposto solo nel 1925.',
    lab: ['/notazione', 'Notazione di Dirac'], sources: ['stern', 'f3_06'],
  },
  {
    id: 'compton', year: '1923', who: 'Arthur Compton', name: 'La luce che rimbalza',
    question: 'I quanti di luce hanno anche un impulso, come le particelle?',
    setup: 'Raggi X contro la grafite, misurando la lunghezza d’onda a vari angoli.',
    result: 'I raggi diffusi hanno lunghezza d’onda maggiore, e l’aumento dipende solo dall’angolo.',
    change: 'Il calcolo funziona trattando l’urto come quello tra due biglie, con la relatività. Dopo Compton i fotoni diventano difficili da negare.',
    lab: ['/dirac/energie', 'Energie relativistiche'], sources: ['compton', 'codata'],
    calculator: {
      controls: [{ label: 'Lunghezza d’onda iniziale', unit: 'pm', min: 1, max: 100, step: 0.5, value: 71 }, { label: 'Angolo', unit: '°', min: 0, max: 180, step: 5, value: 90 }],
      run: ([l, a]) => { const d = 2.42631 * (1 - Math.cos((a * Math.PI) / 180)); return [{ label: 'Aumento', value: d, digits: 2, unit: 'pm' }, { label: 'Lunghezza d’onda finale', value: l + d, digits: 2, unit: 'pm' }, { label: 'Energia ceduta all’elettrone', value: (HC_NM * 1000) / l / 1000 - (HC_NM * 1000) / (l + d) / 1000, digits: 2, unit: 'keV' }] },
      note: 'Con luce visibile l’aumento relativo sarebbe di pochi milionesimi: per questo servono i raggi X.',
    },
  },
  {
    id: 'davisson', year: '1927', who: 'Clinton Davisson e Lester Germer', name: 'Gli elettroni sono onde',
    question: 'Come si distribuiscono gli elettroni lenti che rimbalzano su un cristallo?',
    setup: 'Elettroni accelerati contro un cristallo di nichel, con un rivelatore che ruota.',
    result: 'Un picco netto a 50° per 54 volt, dove la lunghezza d’onda di de Broglie prevede interferenza.',
    change: 'Le onde di materia sono reali. Lo stesso anno George Paget Thomson, figlio dello scopritore dell’elettrone come particella, lo conferma con un altro metodo.',
    lab: ['/schrodinger/fenditure', 'Doppia fenditura'], sources: ['davisson', 'f3_02'],
    calculator: {
      controls: [{ label: 'Tensione', unit: 'V', min: 35, max: 200, step: 1, value: 54 }, { label: 'Distanza tra le file di atomi', unit: 'nm', min: 0.15, max: 0.4, step: 0.005, value: 0.215 }],
      run: ([V, d]) => { const l = (H / Math.sqrt(2 * ME * QE * V)) * 1e9; const s = l / d; return [{ label: 'Lunghezza d’onda', value: l, digits: 3, unit: 'nm' }, s <= 1 ? { label: 'Angolo del primo picco', value: (Math.asin(s) * 180) / Math.PI, digits: 1, unit: '°' } : { label: 'Nessun picco: λ supera la distanza di', value: l - d, digits: 3, unit: 'nm' }] },
      note: 'Il calcolo dà circa 51° contro i 50° osservati: dentro il cristallo l’elettrone è un po’ più veloce.',
    },
  },
  {
    id: 'aspect', year: '1982', who: 'Alain Aspect e collaboratori', name: 'Entanglement a distanza',
    question: 'Le correlazioni quantistiche si spiegano con istruzioni nascoste, decise alla partenza?',
    setup: 'Coppie di fotoni emesse da atomi di calcio, con l’orientamento dei polarizzatori che cambia durante il volo.',
    result: 'La disuguaglianza di Bell è violata, nella misura prevista dalla meccanica quantistica. Il primo test era stato di Freedman e Clauser, nel 1972.',
    change: 'Nessuna teoria di istruzioni locali è compatibile con i dati. Restavano scappatoie tecniche, chiuse insieme da esperimenti del 2015. Nobel 2022 ad Aspect, Clauser e Zeilinger.',
    lab: ['/entanglement/bell', 'Test di Bell'], sources: ['aspect', 'bell'],
  },
]

const planckRatio = (energyEv: number, T: number) => Math.exp((-energyEv * QE) / (KB * T))

export interface Application { id: string; name: string; idea: string; how: string; lab: [string, string]; sources: SourceKey[]; calculator: Calculator }
export const APPLICATIONS: Application[] = [
  {
    id: 'laser', name: 'Laser',
    idea: r`Un fotone che incontra un atomo eccitato può farne uscire un secondo **identico**: stessa energia, stessa direzione, stessa fase. Einstein lo previde nel 1917, il primo laser funzionò nel 1960.`,
    how: r`A temperatura ambiente gli atomi stanno quasi tutti nel livello basso e assorbono più di quanto emettano. Serve l'**inversione di popolazione**: più atomi in alto che in basso. Si ottiene fornendo energia dall'esterno e usando almeno tre livelli. Due specchi fanno passare la luce avanti e indietro, e ogni passaggio la amplifica.`,
    lab: ['/schrodinger/livelli', 'Livelli di energia'], sources: ['laser', 'maiman', 'f1_42'],
    calculator: {
      controls: [{ label: 'Lunghezza d’onda', unit: 'nm', min: 200, max: 11000, step: 1, value: 694 }, { label: 'Temperatura', unit: 'K', min: 100, max: 6000, step: 50, value: 300 }],
      presets: [['Rubino', [694, 300]], ['Elio-neon', [633, 300]], ['CO₂', [10600, 300]]],
      run: ([l, T]) => [{ label: 'Energia del fotone', value: HC_NM / l, digits: 3, unit: 'eV' }, { label: 'Rapporto tra livello alto e basso, potenza di dieci', value: Math.log10(planckRatio(HC_NM / l, T)), digits: 1, unit: '' }],
      note: 'Un valore di −30 significa un atomo eccitato ogni 10³⁰. Il calore non basta mai: anche a temperatura altissima il rapporto resta sotto 1.',
    },
  },
  {
    id: 'risonanza', name: 'Risonanza magnetica',
    idea: r`Lo spin dei nuclei di idrogeno in un campo magnetico ha due livelli. Un'onda radio alla frequenza giusta li fa oscillare tra l'uno e l'altro: è un **qubit** in ogni protone dell'acqua del corpo.`,
    how: r`La frequenza è proporzionale al campo, $\nu = \gamma B/2\pi$. Rendendo il campo un po' diverso da punto a punto, la frequenza rivela la posizione. I tempi con cui gli spin tornano a riposo cambiano da un tessuto all'altro e danno il contrasto. Non c'è radiazione ionizzante: un fotone radio ha miliardi di volte meno energia di un raggio X.`,
    lab: ['/notazione', 'Sfera di Bloch'], sources: ['f2_35', 'codata', 'f3_07'],
    calculator: {
      controls: [{ label: 'Campo magnetico', unit: 'T', min: 0.2, max: 12, step: 0.1, value: 1.5 }, { label: 'Temperatura', unit: 'K', min: 4, max: 320, step: 1, value: 310 }],
      presets: [['Ospedale', [1.5, 310]], ['Alto campo', [3, 310]], ['Ricerca', [7, 310]]],
      run: ([B, T]) => { const f = 42.577478 * B; return [{ label: 'Frequenza', value: f, digits: 1, unit: 'MHz' }, { label: 'Spin in più nel livello basso, per milione', value: 1e6 * Math.tanh((H * f * 1e6) / (2 * KB * T)), digits: 1, unit: '' }] },
      note: 'Lo sbilanciamento è di pochi spin per milione. Il segnale esiste solo perché in un grammo d’acqua i protoni sono circa 7 · 10²².',
    },
  },
  {
    id: 'chip', name: 'Chip e transistor',
    idea: r`In un cristallo i livelli degli atomi si fondono in **bande**. Tra quella piena e quella libera c'è un intervallo vietato. Se è piccolo, il materiale è un semiconduttore e la corrente si può comandare.`,
    how: r`Aggiungendo pochi atomi diversi si ottengono zone con elettroni in più o in meno. Un transistor è un interruttore tra queste zone. Il controllo passa per uno strato isolante: quando diventa sottile come pochi atomi, gli elettroni lo attraversano per **effetto tunnel** e il chip disperde energia. È uno dei motivi per cui i materiali isolanti sono cambiati.`,
    lab: ['/schrodinger/tunnel', 'Effetto tunnel'], sources: ['f3_14', 'barrier'],
    calculator: {
      controls: [{ label: 'Spessore dell’isolante', unit: 'nm', min: 0.5, max: 5, step: 0.1, value: 2 }, { label: 'Altezza della barriera', unit: 'eV', min: 1, max: 4, step: 0.1, value: 3.1 }, { label: 'Massa efficace', unit: 'mₑ', min: 0.1, max: 1, step: 0.05, value: 0.4 }],
      presets: [['5 nm', [5, 3.1, 0.4]], ['2 nm', [2, 3.1, 0.4]], ['1,2 nm', [1.2, 3.1, 0.4]]],
      run: ([d, V, m]) => { const k = (Math.sqrt(2 * m * ME * V * QE) / 1.054571817e-34) * 1e-9; return [{ label: 'Decadimento κ', value: k, digits: 2, unit: 'nm⁻¹' }, { label: 'Potenza di dieci del fattore e⁻²ᵏᴸ', value: (-2 * k * d) / Math.LN10, digits: 1, unit: '' }, { label: 'Fattore in più togliendo 0,1 nm', value: Math.exp(0.2 * k), digits: 1, unit: '×' }] },
      note: 'Valori tipici per l’ossido di silicio. È una stima per barriera rettangolare: un dispositivo reale richiede il campo applicato.',
    },
  },
]
