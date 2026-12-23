import type { ChapterData } from './types.ts'

const r = String.raw

export const QUANTI: ChapterData = {
  id: 'quanti',
  title: 'Quanti: Planck, Einstein, de Broglie',
  summary: 'In ventiquattro anni la fisica scopre che l’energia si scambia a pacchetti, che la luce arriva a colpi e che la materia si comporta come un’onda. Da qui nasce la meccanica quantistica.',
  minutes: 25,
  sections: [
    { title: 'Il corpo nero', parts: [
      { title: 'Che cosa si misurava', blocks: [r`
Scalda un pezzo di ferro: diventa rosso, poi arancione, poi quasi bianco. Il colore dipende dalla temperatura, non dal materiale.

Il caso ideale è il **corpo nero**, che assorbe tutta la luce che riceve. In laboratorio si realizza con una cavità chiusa e un piccolo foro: la luce che entra rimbalza sulle pareti finché viene assorbita, e quella che esce dal foro è in equilibrio con le pareti. Il suo spettro dipende da una sola grandezza, la temperatura $T$.

Alla fine dell'Ottocento le misure erano precise. Mancava una teoria capace di riprodurle.`] },
      { title: 'La previsione classica', blocks: [r`
Dentro la cavità la luce forma onde stazionarie. Il numero di onde possibili, per unità di volume e di frequenza, cresce con il quadrato della frequenza:

$$g(\nu) = \frac{8\pi\nu^2}{c^3}$$

La fisica classica assegna a ciascuna la stessa energia media $kT$, a qualunque frequenza. La densità di energia sarebbe quindi

$$u(\nu) = \frac{8\pi\nu^2}{c^3}\,kT$$

Alle basse frequenze funziona. Alle alte cresce senza limite, e l'energia totale diventa infinita: è la **catastrofe ultravioletta**.`,
        { figure: 'Ultraviolet', caption: 'Alla temperatura della superficie solare. Verso destra le due curve si avvicinano; verso sinistra quella classica esplode. Passa sul grafico per leggere i valori.' }] },
      { title: 'L’ipotesi di Planck', blocks: [r`
Planck suppone che un oscillatore di frequenza $\nu$ possa avere solo le energie $0,\ h\nu,\ 2h\nu,\ 3h\nu\dots$ La probabilità di trovarlo a $nh\nu$ è proporzionale a $e^{-nh\nu/kT}$. Posto $x = h\nu/kT$, l'energia media è

$$\langle E\rangle = h\nu\,\frac{\sum_n n\,e^{-nx}}{\sum_n e^{-nx}}$$

La somma in basso è una serie geometrica: $\sum_n e^{-nx} = \frac{1}{1-e^{-x}}$. Quella in alto è la sua derivata cambiata di segno: $\frac{e^{-x}}{(1-e^{-x})^2}$. Il rapporto dà

$$\langle E\rangle = \frac{h\nu}{e^{h\nu/kT}-1}$$

Due controlli mostrano perché funziona.

- **Quanto piccolo rispetto a $kT$.** Con $e^x \simeq 1+x$ si ritrova $\langle E\rangle \simeq kT$: il risultato classico.
- **Quanto grande rispetto a $kT$.** Resta $h\nu\,e^{-h\nu/kT}$, che è quasi zero. L'agitazione termica non basta per comprare nemmeno un quanto, e le alte frequenze restano spente.`,
        { title: 'Come andò davvero', note: r`Si legge spesso che Planck volesse risolvere la catastrofe ultravioletta. Non è così: partì da misure che, alle grandi lunghezze d'onda, non seguivano più la formula di Wien. Il nome «catastrofe ultravioletta» è successivo. Planck considerò a lungo i quanti un espediente di calcolo.` }] },
      { title: 'Ordini di grandezza', blocks: [r`Il massimo dello spettro si sposta con la temperatura secondo la legge di Wien, $\lambda_{max}T = 2{,}898\cdot10^{-3}$ m K.`,
        { table: ['Che cosa', 'Temperatura', 'Massimo dello spettro', 'Dove cade'], rows: [
          ['Radiazione cosmica di fondo', '2,725 K', '1,06 mm', 'microonde'], ['Corpo umano', '310 K', '9,3 µm', 'infrarosso termico'], ['Filamento di una lampadina', '2700 K', '1,07 µm', 'infrarosso vicino'], ['Superficie del Sole', '5772 K', '502 nm', 'visibile, verde']],
          caption: 'Una lampadina a filamento ha il massimo fuori dal visibile: per questo scalda molto e illumina poco.' },
        { title: 'Attenzione al massimo', note: r`Il massimo cambia posto se si riporta l'intensità per intervallo di frequenza invece che di lunghezza d'onda. Dire che «il Sole è verde» dipende da questa scelta: non è una proprietà della luce solare.` }] },
    ] },
    { title: 'L’effetto fotoelettrico', parts: [
      { title: 'Tre fatti inspiegabili', blocks: [r`La luce che colpisce un metallo può estrarne elettroni. Nell'immagine classica l'onda cede energia poco alla volta, finché l'elettrone ne ha abbastanza. L'esperimento dice altro.`,
        { table: ['Domanda', 'Previsione classica', 'Che cosa si osserva'], rows: [
          ['Luce più intensa?', 'elettroni più energetici', 'più elettroni, con la stessa energia massima'],
          ['Luce di frequenza bassa?', 'basta aspettare o aumentare l’intensità', 'sotto una soglia non esce nulla'],
          ['Luce debolissima?', 'un’attesa prima dell’emissione', 'nessun ritardo misurabile']] }] },
      { title: 'L’idea di Einstein', blocks: [r`
Nel 1905 Einstein propone che la luce stessa sia fatta di quanti. Ogni quanto cede tutta la sua energia $h\nu$ a un solo elettrone. Una parte, il **lavoro di estrazione** $W$, serve a uscire dal metallo; il resto diventa energia cinetica:

$$E_{max} = h\nu - W$$

I tre fatti si spiegano subito. L'intensità è il numero di quanti, quindi cambia quanti elettroni escono, non la loro energia. Sotto la soglia $\nu_0 = W/h$ nessun quanto basta da solo. E l'urto è immediato.`,
        { figure: 'Photoelectric', caption: 'Due metalli, due soglie, la **stessa pendenza**: è $h$. Il rame richiede luce ultravioletta.' }] },
      { title: 'Esempio svolto', blocks: [r`
**Luce viola da 400 nm su sodio, $W = 2{,}3$ eV.** Conviene ricordare $hc = 1240$ eV·nm.

1. Energia del fotone: $1240/400 = 3{,}10$ eV.
2. Energia massima: $3{,}10-2{,}3 = 0{,}80$ eV.
3. Velocità: $v = \sqrt{2E/m} = \sqrt{2\cdot0{,}80\cdot1{,}602\cdot10^{-19}/9{,}109\cdot10^{-31}} \simeq 5{,}3\cdot10^5$ m/s.

**Laser rosso da 633 nm sullo stesso metallo.** Il fotone ha $1{,}96$ eV, meno di $2{,}3$: non esce nulla, neppure con un fascio potente. Solo a intensità enormi, come negli impulsi laser ultracorti, un elettrone può assorbire più fotoni insieme.

Puoi cambiare metallo e lunghezza d'onda tra gli [esperimenti storici](/approfondimenti/esperimenti).`] },
      { title: 'La verifica di Millikan', blocks: [r`
Millikan non credeva all'ipotesi di Einstein e passò circa dieci anni a metterla alla prova. Le sue misure confermarono la retta e diedero un valore preciso di $h$. Einstein ricevette il Nobel del 1921 proprio per la legge dell'effetto fotoelettrico, non per la relatività.`,
        { title: 'Una precisazione che spesso manca', note: r`L'effetto fotoelettrico **suggerisce** i fotoni ma non li dimostra. Negli anni Sessanta Lamb e Scully mostrarono che si spiega anche trattando la luce come onda classica e quantizzando solo gli atomi. La prova diretta è un'altra: un singolo fotone su uno specchio semitrasparente viene rivelato da una parte o dall'altra, non da entrambe insieme. L'esperimento è di Grangier, Roger e Aspect, 1986, e oggi si ripete nei laboratori didattici.` }] },
    ] },
    { title: 'Il fotone ha un impulso', parts: [
      { title: 'Energia e impulso', blocks: [r`
Dalla relatività, $E^2 = (pc)^2+(mc^2)^2$. Per un oggetto senza massa resta $p = E/c$. Con $E = h\nu$:

$$p = \frac{h\nu}{c} = \frac{h}{\lambda}$$

La luce quindi spinge. Alla distanza della Terra la luce solare, 1361 W/m², esercita su una superficie nera una pressione di circa $4{,}5\cdot10^{-6}$ Pa: minuscola, ma sufficiente a cambiare nel tempo l'orbita di un satellite.`] },
      { title: 'L’effetto Compton', blocks: [r`Nel 1923 Compton osserva che i raggi X diffusi da un materiale escono con lunghezza d'onda **maggiore**. Un'onda classica farebbe oscillare gli elettroni alla propria frequenza e uscirebbe invariata.`,
        { figure: 'Compton', caption: 'L’urto si calcola come quello tra due palle: si conservano energia e impulso, con le formule relativistiche.' }, r`
Dalle due leggi di conservazione, eliminando la velocità dell'elettrone, si ottiene

$$\lambda' - \lambda = \frac{h}{mc}\,(1-\cos\theta), \qquad \frac{h}{mc} = 2{,}43\ \text{pm}$$

Lo spostamento dipende solo dall'angolo, non dal materiale né dalla lunghezza d'onda iniziale.

**Esempio.** Raggi X da 71,0 pm deviati di 90°: escono a 73,4 pm. L'energia passa da 17,46 a 16,89 keV, e i 0,58 keV mancanti vanno all'elettrone.

**Perché non lo vediamo con la luce visibile.** Su 500 nm uno spostamento di 2,4 pm vale cinque parti per milione.`] },
    ] },
    { title: 'La materia è un’onda', parts: [
      { title: 'L’ipotesi di de Broglie', blocks: [r`
Se un'onda ha un impulso, una particella può avere una lunghezza d'onda? Nel 1924 de Broglie risponde di sì, con la stessa formula letta al contrario:

$$\lambda = \frac hp$$

Per una particella lenta, accelerata fino a un'energia cinetica $E$, vale $p = \sqrt{2mE}$. Per un elettrone

$$\lambda \simeq \frac{1{,}23\ \text{nm}}{\sqrt{E\ \text{in eV}}}$$`,
        { table: ['Oggetto', 'Condizione', 'Lunghezza d’onda', 'Si vede?'], rows: [
          ['Elettrone', '100 eV', '0,123 nm', 'sì, con un cristallo'], ['Neutrone lento', '0,025 eV', '0,181 nm', 'sì, si usa per studiare i materiali'], ['Elettrone veloce', '300 keV', '1,97 pm', 'sì, nel microscopio elettronico'], ['Fullerene C₆₀', '200 m/s', '2,8 pm', 'sì, dal 1999'], ['Aggregato di sodio', '170 000 u, 160 m/s', '15 fm', 'sì, dal 2026'], ['Palla da tennis', '58 g, 50 m/s', '2,3 · 10⁻³⁴ m', 'no']],
          caption: 'Per l’elettrone da 300 keV serve la formula relativistica: quella semplice darebbe un valore sbagliato del 14%.' }] },
      { title: 'La prova', blocks: [r`
Nel 1927 Davisson e Germer mandano elettroni da 54 eV su un cristallo di nichel. A un certo angolo ne torna un numero molto maggiore: i piani di atomi si comportano come un reticolo, e la condizione è la stessa dei raggi X,

$$n\lambda = 2d\sin\theta$$

La lunghezza d'onda misurata è 0,165 nm. La formula di de Broglie dà 0,167 nm.`,
        { figure: 'Scale', caption: 'In blu le lunghezze d’onda, in grigio le dimensioni reali. L’aggregato di sodio è mezzo milione di volte più grande della propria onda, eppure interferisce.' }] },
      { title: 'Perché gli oggetti grandi sembrano classici', blocks: [r`
La lunghezza d'onda minuscola è solo metà della risposta. L'altra metà è l'**ambiente**. Ogni molecola d'aria o fotone che urta un oggetto ne registra la posizione, e questo cancella l'interferenza: è la **decoerenza**. Più l'oggetto è grande, più urti riceve.

Per questo gli esperimenti con molecole grandi si fanno nel vuoto spinto. Oggi nessuna misura ha trovato una dimensione oltre la quale la meccanica quantistica smette di valere.`] },
    ] },
    { title: 'Onda o particella?', parts: [
      { title: 'Che cosa dice la teoria', blocks: [r`
Né l'una né l'altra, nel senso comune delle parole. La teoria usa un solo oggetto: un'**ampiezza** che si propaga come un'onda e il cui modulo quadro dà la probabilità di rivelare un quanto intero in un punto.

Il caso più chiaro è la [doppia fenditura](/schrodinger/fenditure) con una particella alla volta. Ogni arrivo è un puntino isolato. Solo dopo migliaia di arrivi compaiono le frange. Non si tratta quindi di particelle che interferiscono tra loro: è l'ampiezza di ciascuna a passare da entrambe le fenditure.`] },
      { title: 'Errori comuni', blocks: [
        { cards: [
          { name: '«Il fotone è una pallina di luce»', text: 'Non ha una posizione definita prima di essere rivelato, e in un fascio laser non è definito nemmeno il loro numero.' },
          { name: '«È particella quando lo guardi»', text: 'Non serve una persona. Basta un’interazione che lasci traccia del percorso.' },
          { name: '«L’energia è sempre a gradini»', text: 'Lo è nei sistemi confinati. Una particella libera può avere qualunque energia; il quanto riguarda quanta ne scambia una certa frequenza.' },
          { name: '«L’elettrone è spalmato»', text: 'Ogni misura lo trova intero. A essere estesa è la probabilità.' }] }] },
    ] },
    { title: 'Dove si usa oggi', parts: [{ title: 'Tecnologie', blocks: [
      { cards: [
        { name: 'Pannelli solari', text: r`Il silicio ha un intervallo di 1,12 eV: assorbe solo fotoni sotto i **1107 nm**. Quelli meno energetici passano; quelli più energetici liberano comunque un solo elettrone e il resto diventa calore. È la soglia di Einstein applicata a un tetto.` },
        { name: 'Fotocamere', text: r`Ogni pixel conta elettroni liberati da fotoni. In poca luce la grana della foto non è solo un difetto dell'elettronica: i fotoni arrivano a caso, e su $N$ fotoni il numero oscilla di circa $\sqrt N$.` },
        { name: 'LED', text: r`È l'effetto opposto: un elettrone perde energia ed emette un fotone. Per il blu a 450 nm servono **2,76 eV**, per il rosso a 630 nm 1,97 eV. Ecco perché un LED blu richiede una tensione maggiore di uno rosso.` },
        { name: 'Termocamere', text: r`Vedono la radiazione di Planck dei corpi a temperatura ambiente, intorno a 9–10 µm. Edilizia, medicina e manutenzione la usano per misurare a distanza.` },
        { name: 'Microscopi elettronici', text: r`A 300 kV la lunghezza d'onda è 1,97 pm, molto meno di un atomo. A limitare l'immagine erano le lenti. Nel 2021 un gruppo della Cornell University le ha aggirate con il calcolo: la sfocatura che resta è quasi tutta il tremolio termico degli atomi.` },
        { name: 'Il chilogrammo', text: r`Dal 20 maggio 2019 non è più un cilindro conservato vicino a Parigi. È definito fissando $h = 6{,}62607015\cdot10^{-34}$ J s. La bilancia di Kibble confronta una potenza meccanica con una elettrica e risale alla massa.` }] }] }] },
    { title: 'Curiosità', parts: [{ title: 'Curiosità', blocks: [
      { cards: [
        { name: 'Il metallo in due posti', text: r`A gennaio 2026 un gruppo di Vienna ha pubblicato su *Nature* l'interferenza di aggregati di oltre **7000 atomi** di sodio, larghi circa 8 nm e più pesanti di molte proteine. È il record di massa per questo tipo di esperimento.` },
        { name: 'Il corpo nero migliore', text: r`Non è in un laboratorio: è l'universo. Il satellite COBE ha misurato la radiazione di fondo a 2,725 K e gli scarti dalla curva di Planck sono sotto le **50 parti per milione**.` },
        { name: 'Quanti fotoni', text: r`Un puntatore rosso da 1 milliwatt ne emette circa **3 milioni di miliardi al secondo**. Per questo la luce ci sembra continua.` },
        { name: 'La parola «fotone»', text: r`Non è di Planck né di Einstein. La rese comune il chimico Gilbert Lewis nel 1926, che però la usava per un'idea diversa, poi abbandonata.` }] }] }] },
    { title: 'Esercizi', parts: [{ title: 'Esercizi', blocks: [{ exercises: [
      { level: 'Base', ask: r`Un puntatore laser emette 1 mW a 650 nm. Quanti fotoni al secondo?`, answer: r`Un fotone ha $1240/650 = 1{,}91$ eV, cioè $3{,}06\cdot10^{-19}$ J. Quindi $10^{-3}/3{,}06\cdot10^{-19} \simeq 3{,}3\cdot10^{15}$ al secondo.` },
      { level: 'Base', ask: r`A quale temperatura il massimo dello spettro cade a 1 µm?`, answer: r`$T = 2{,}898\cdot10^{-3}/10^{-6} \simeq 2900$ K, poco più di un filamento di lampadina.` },
      { level: 'Intermedio', ask: r`Su un metallo la luce da 400 nm dà elettroni fino a 0,80 eV, quella da 300 nm fino a 1,83 eV. Ricava $h$ e il lavoro di estrazione senza usare il valore noto di $h$.`, answer: r`Le frequenze sono $\nu_1 = c/\lambda_1 = 7{,}49\cdot10^{14}$ Hz e $\nu_2 = 9{,}99\cdot10^{14}$ Hz. La pendenza è $h = (1{,}83-0{,}80)/(2{,}50\cdot10^{14}) \simeq 4{,}12\cdot10^{-15}$ eV s, entro lo 0,4% dal valore vero. Poi $W = h\nu_1-0{,}80 \simeq 2{,}3$ eV: può essere sodio.` },
      { level: 'Intermedio', ask: r`Un fotone con energia pari a $mc^2$ dell'elettrone, 511 keV, rimbalza esattamente all'indietro. Quanta energia cede?`, answer: r`Per $\theta = 180°$ lo spostamento è $2h/mc$. La lunghezza d'onda iniziale è $\lambda = h/mc$, quella finale $3h/mc$. L'energia diventa un terzo: all'elettrone vanno due terzi, circa 341 keV.` },
      { level: 'Avanzato', ask: r`Ricava la legge di Wien da quella di Planck, scritta per lunghezza d'onda: $B_\lambda \propto \lambda^{-5}/(e^{hc/\lambda kT}-1)$.`, answer: r`Posto $x = hc/\lambda kT$, si ha $B\propto x^5/(e^x-1)$. Annullando la derivata: $5(e^x-1) = x\,e^x$, cioè $x = 5(1-e^{-x})$. Partendo da $x = 5$ e ripetendo il calcolo si arriva a $x = 4{,}9651$. Quindi

$$\lambda_{max}T = \frac{hc}{4{,}9651\,k} \simeq 2{,}898\cdot10^{-3}\ \text{m K}$$` },
    ] }] }] },
    { title: 'Per approfondire', parts: [{ title: 'Per approfondire', blocks: [r`
**Nell'app.** [Radiazione del corpo nero](/fondamenti/fisica), [doppia fenditura](/schrodinger/fenditure), [esperimenti storici](/approfondimenti/esperimenti), [formulario](/approfondimenti/formulario). Schede: [Planck](/scienziati/planck), [Einstein](/scienziati/einstein), [Compton](/scienziati/compton), [de Broglie](/scienziati/de-broglie).

**Fonti dei dati recenti**

- [Interferenza di nanoparticelle, Università di Vienna, gennaio 2026](https://arndt.univie.ac.at/detailview-news/news/publication-in-nature-1/)
- [Spettro della radiazione di fondo, NASA](https://asd.gsfc.nasa.gov/archive/arcade/cmb_intensity.html)
- [Il nuovo chilogrammo, NIST](https://www.nist.gov/si-redefinition/kilogram-future)
- [Microscopia al limite del moto termico, Cornell University](https://news.cornell.edu/stories/2021/05/cornell-researchers-see-atoms-record-resolution)
- [Silicio e luce solare, Università di Delft](https://ocw.tudelft.nl/wp-content/uploads/solar_energy_section_12_1.pdf)
- [Il comportamento quantistico della luce, American Journal of Physics 2004](https://people.reed.edu/~beckm/QM/grangier/Thorn_ajp.pdf)

**Fonti generali**

- [Feynman, La fisica, vol. III, cap. 1](https://www.feynmanlectures.caltech.edu/III_01.html) e [cap. 4](https://www.feynmanlectures.caltech.edu/III_04.html)
- [Discorso Nobel per Millikan, 1923](https://www.nobelprize.org/prizes/physics/1923/ceremony-speech/)
- [Esperimento di Davisson e Germer, HyperPhysics](https://hyperphysics.gsu.edu/hbase/quantum/davger2.html)`] }] },
  ],
}
