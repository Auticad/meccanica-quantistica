import { single, type ChapterData } from './types.ts'

const r = String.raw

export const HOLES_A: ChapterData[] = [
  { id: 'storia', title: 'Una storia lunga due secoli', minutes: 9, summary: 'Prima un’idea di un pastore inglese, poi una soluzione matematica a cui nemmeno Einstein credeva. Infine oggetti veri, pesati, ascoltati e fotografati.', sections: [
    { title: 'Le stelle oscure', parts: [
      { title: 'Michell, 1783', blocks: [r`
John Michell, ecclesiastico e scienziato, scrive a Henry Cavendish una lettera sulla massa delle stelle. Se la luce è fatta di corpuscoli, ragiona, una stella abbastanza grande la rallenterebbe fino a farla ricadere. Quella stella sarebbe invisibile, ma potremmo accorgerci di lei **dal moto di ciò che le gira attorno**. È il metodo che si usa ancora oggi.

Basta porre la velocità di fuga di Newton uguale a $c$:

$$\frac12v^2 = \frac{GM}{R} \;\Rightarrow\; R = \frac{2GM}{c^2}$$

La formula è quella giusta, ma per caso. Il ragionamento usa un'energia cinetica che per la luce non vale, e descrive un oggetto diverso: dalla stella di Michell la luce parte, sale e torna giù; dall'orizzonte di un buco nero non sale affatto.`] },
      { title: 'Schwarzschild, 1915', blocks: [r`
Poche settimane dopo la pubblicazione della relatività generale, [Schwarzschild](/scienziati/schwarzschild) trova la prima soluzione esatta: lo spazio-tempo attorno a una massa sferica. Nella formula compare una distanza, $2GM/c^2$, dove qualcosa sembra diventare infinito. Per quarant'anni quasi tutti la considerano un difetto senza significato, perché nessuna stella nota è così compatta.`] }] },
    { title: 'Da stranezza a oggetto', parts: [
      { title: 'Il crollo delle stelle', blocks: [r`
- **1931.** [Chandrasekhar](/scienziati/chandrasekhar) dimostra che una nana bianca non può superare circa 1,4 masse solari.
- **1939.** Robert Oppenheimer e Hartland Snyder calcolano il collasso di una sfera di polvere: chi sta sulla superficie cade in un tempo finito, chi guarda da lontano la vede rallentare e spegnersi. Nello stesso anno Einstein pubblica un articolo per sostenere che oggetti simili non possono esistere.
- **1958.** David Finkelstein chiarisce che la superficie a $2GM/c^2$ non è un muro ma una **membrana a senso unico**.
- **1963.** Roy Kerr trova la soluzione per una massa che ruota. Nello stesso anno Maarten Schmidt capisce che i quasar sono lontanissimi, e quindi enormemente luminosi.
- **1965.** [Penrose](/scienziati/penrose) dimostra che, superato un certo punto, la singolarità è inevitabile anche senza simmetria perfetta.
- **1967.** John Wheeler rende popolare il nome **buco nero**.`] },
      { title: 'Le prime prove', blocks: [r`
Nel 1971 si capisce che Cygnus X-1, una sorgente di raggi X nel Cigno, è una stella che gira attorno a un compagno invisibile troppo pesante per essere una stella di neutroni. La stima aggiornata è di **21 masse solari**.

[Hawking](/scienziati/hawking), che ai buchi neri aveva dedicato la vita, scommise con Kip Thorne che Cygnus X-1 non lo fosse. La chiamava una polizza: se avesse avuto torto sulla fisica, almeno avrebbe vinto un abbonamento a una rivista. Si arrese nel 1990.`] }] },
    { title: 'Il secolo delle conferme', parts: [
      { title: 'Pesati, ascoltati, fotografati', blocks: [{ cards: [
        { name: 'Pesati', text: 'Per trent’anni due gruppi, guidati da Reinhard Genzel e Andrea Ghez, seguono le stelle al centro della Via Lattea. Una, S2, compie un’orbita in 16 anni attorno a un punto buio di oltre 4 milioni di Soli.' },
        { name: 'Ascoltati', text: 'Il 14 settembre 2015 i due rivelatori LIGO registrano per 0,2 secondi la fusione di due buchi neri a 1,3 miliardi di anni luce.' },
        { name: 'Fotografati', text: 'Il 10 aprile 2019 otto radiotelescopi mostrano l’ombra di quello della galassia M87. Il 12 maggio 2022 tocca a Sagittarius A*, il nostro.' }] },
      { photo: 'ombra', caption: 'M87*, la prima immagine di un buco nero. L’anello è luce radio di gas caldissimo; il buio al centro è l’ombra.' }, r`
Il Nobel per la fisica 2020 va per metà a [Penrose](/scienziati/penrose), per aver mostrato che i buchi neri sono una conseguenza solida della relatività generale, e per l'altra metà a Genzel e Ghez. Hawking era morto due anni prima, e il premio non si assegna alla memoria.`] }] },
    single('Fonti', r`
Fonti: [Royal Society, la lettera di Michell](https://royalsociety.org/blog/2019/06/black-holes/), [Oppenheimer e Snyder, 1939](https://doi.org/10.1103/PhysRev.56.455), [Nobel 2020](https://www.nobelprize.org/prizes/physics/2020/popular-information/), [Science News, Cygnus X-1](https://www.sciencenews.org/article/first-black-hole-discovery-cygnus-massive), [APS, le scommesse di Hawking](https://www.aps.org/apsnews/2013/07/hawking-bet-black-hole), [EHT, 2019](https://eventhorizontelescope.org/press-release-april-10-2019-astronomers-capture-first-image-black-hole).`),
  ] },

  { id: 'nascita', title: 'Come nascono', minutes: 12, summary: 'Una stella vive in equilibrio tra gravità e pressione. Quando il combustibile finisce, la meccanica quantistica può salvarla. Fino a un certo peso.', sections: [
    { title: 'La resistenza della materia', parts: [
      { title: 'Pressione quantistica', blocks: [r`
Una stella accesa si regge sul calore della fusione. Spenta quella, resta la pressione di **degenerazione**: per il principio di esclusione di [Pauli](/scienziati/pauli), elettroni schiacciati in poco spazio devono occupare impulsi sempre più alti. Non serve temperatura, la pressione esiste anche a zero gradi assoluti.

Con $N$ elettroni in una sfera di raggio $R$ l'impulso tipico è $p \sim \hbar N^{1/3}/R$. Se sono lenti, l'energia totale è

$$E \sim \frac{\hbar^2N^{5/3}}{m_eR^2}-\frac{GM^2}{R}$$

Il primo termine cresce più in fretta quando $R$ diminuisce, quindi esiste sempre un raggio di equilibrio.`] },
      { title: 'Il limite di Chandrasekhar', blocks: [r`
Aumentando la massa gli elettroni si avvicinano alla velocità della luce, e la loro energia diventa $pc$ invece di $p^2/2m_e$:

$$E \sim \frac{\hbar cN^{4/3}}{R}-\frac{GN^2m_p^2}{R}$$

Ora i due termini dipendono da $R$ **nello stesso modo**. Restringersi non aiuta più: vince chi ha il coefficiente maggiore, e oltre un certo $N$ vince la gravità.

$$N_{max} \sim \left(\frac{\hbar c}{Gm_p^2}\right)^{3/2} \simeq 2\cdot10^{57}, \qquad M_{Ch} \simeq 1{,}4\,M_\odot$$

Il peso massimo di una nana bianca dipende solo da $\hbar$, $c$, $G$ e dalla massa del protone. È uno dei pochi risultati in cui quanti, relatività e gravità decidono insieme il destino di un oggetto che si vede con un telescopio.`] },
      { title: 'Le stelle di neutroni', blocks: [r`
Oltre quel limite gli elettroni vengono catturati dai protoni e restano neutroni, che resistono per lo stesso principio e per la repulsione nucleare. Una stella di neutroni concentra 1,4 Soli in una sfera di circa 12 km: un cucchiaino pesa come una montagna.

Anche qui c'è un massimo, attorno a **2,2 masse solari**. Il valore esatto non è noto, perché dipende da come si comporta la materia a densità che in laboratorio non si raggiungono. Sopra non si conosce nulla che possa fermare il crollo.`, { figure: 'StarFates', caption: 'Che cosa resta di una stella. Le soglie sono indicative: contano anche la composizione, la rotazione e la presenza di una compagna.' }] }] },
    { title: 'Il collasso', parts: [
      { title: 'La supernova', blocks: [{ photo: 'granchio', caption: 'La nebulosa del Granchio, ciò che resta di una stella vista esplodere nel 1054. Al centro c’è una stella di neutroni, non un buco nero: la stella non era abbastanza pesante.' }, r`
Nel nucleo di una stella massiccia la fusione si ferma al ferro, che non libera più energia. Il centro crolla in meno di un secondo, a una frazione della velocità della luce. Spesso rimbalza e l'esterno esplode. Se il nucleo resta troppo pesante, o se parte del materiale ricade, si forma un buco nero.

A volte non c'è nemmeno l'esplosione: la stella **sparisce**. La coppia VFTS 243, nella Grande Nube di Magellano, ha un'orbita quasi circolare: un'esplosione violenta l'avrebbe deformata.`] },
      { title: 'Il vuoto tra le masse', blocks: [r`
Nelle stelle più grandi il nucleo diventa così caldo che i fotoni si trasformano in coppie di elettrone e positrone. La pressione cala, la stella si contrae, il combustibile esplode tutto insieme e **non resta nulla**. Per questo una stella singola non dovrebbe lasciare buchi neri tra circa 60 e 130 masse solari.

Eppure nel 2023 si è registrata la fusione di due oggetti da circa 100 e 140 Soli, GW231123. Entrambi ruotavano quasi al massimo consentito. Una spiegazione è che fossero a loro volta il risultato di fusioni precedenti.`] }] },
    { title: 'Le famiglie', parts: [
      { title: 'Quanto pesano', blocks: [{ figure: 'MassScale', caption: 'Le masse coprono dieci ordini di grandezza. I due gruppi agli estremi sono numerosi, quello in mezzo quasi vuoto.' }, { table: ['Famiglia', 'Massa in Soli', 'Origine', 'Esempi'], rows: [
        ['Stellari', 'da 3 a circa 200', 'collasso di stelle, fusioni', 'Cygnus X-1, 21; GW150914, 62'],
        ['Intermedi', 'da centinaia a 100.000', 'incerta: ammassi, resti dei primi buchi neri', 'Omega Centauri, almeno 8200'],
        ['Supermassicci', 'da 100.000 a decine di miliardi', 'crescita al centro delle galassie, seme ignoto', 'Sagittarius A*, 4,3 milioni; M87*, 6,5 miliardi; Ferro di cavallo cosmico, 36 miliardi'],
        ['Primordiali', 'qualsiasi', 'fluttuazioni dopo il big bang', 'mai osservati']] }] },
      { title: 'I più vicini', blocks: [r`
La maggior parte non emette nulla: **dormono**, e si scoprono solo dal moto di una stella compagna, come voleva Michell. Con i dati pubblicati a dicembre 2026 il satellite Gaia ne ha trovati 23 nuovi.

- **Gaia BH21**, il più vicino conosciuto: circa 650 anni luce, 10 masse solari, con una nana bianca come compagna.
- **Gaia BH15**, il più pesante di origine stellare nella Via Lattea: 37 masse solari, a 9000 anni luce.

Nella Galassia se ne stimano decine di milioni. Nessuno è un pericolo: alla distanza a cui si trovano pesano su di noi meno di una stella qualsiasi.`] },
      { title: 'Il problema dei giganti', blocks: [r`
Si vedono quasar con un miliardo di masse solari quando l'universo aveva meno di 800 milioni di anni. Un buco nero che cresce al ritmo massimo, spiegato nel capitolo sui [dischi](/buchi-neri/dischi), raddoppia ogni 35 milioni di anni: partendo da una stella il tempo non basta, o basta appena.

Il telescopio James Webb ha aggiunto un indizio. Nell'agosto 2026 un gruppo del MIT ha descritto un punto rosso molto antico come una **stella con un buco nero al centro**: circa 100.000 Soli dentro un guscio di gas denso grande come il sistema solare. Se l'interpretazione regge, sarebbe una fase in cui i giganti crescono in fretta.`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Quale raggio dovrebbe avere la Terra, $6\cdot10^{24}$ kg, per diventare un buco nero?`, answer: r`$R = 2GM/c^2 = 2\cdot6{,}67\cdot10^{-11}\cdot6\cdot10^{24}/9\cdot10^{16} \simeq 8{,}9$ mm: una biglia.` },
      { level: 'Intermedio', ask: r`Un buco nero di 100 Soli cresce raddoppiando ogni 35 milioni di anni. Quanto impiega a raggiungere un miliardo di Soli?`, answer: r`Il rapporto è $10^7 = 2^{23{,}3}$. Servono $23{,}3\cdot35 \simeq 810$ milioni di anni, senza interruzioni. È più dell'età che aveva l'universo quando si vedono alcuni quasar.` },
      { level: 'Avanzato', ask: r`Ricava l'ordine di grandezza del limite di Chandrasekhar uguagliando i due termini relativistici e calcolalo.`, answer: r`$\hbar cN^{4/3} = GN^2m_p^2$ dà $N^{2/3} = \hbar c/Gm_p^2 \simeq 1{,}7\cdot10^{38}$, quindi $N \simeq 2{,}2\cdot10^{57}$ e $M = Nm_p \simeq 3{,}7\cdot10^{30}$ kg, circa 1,9 Soli. Il calcolo completo, con la struttura della stella e due nucleoni per elettrone, dà 1,4.` }] }, r`
Fonti: [ESA, i buchi neri di Gaia](https://www.cosmos.esa.int/web/gaia/dr4-black-holes), [Caltech, GW231123](https://www.caltech.edu/about/news/ligo-detects-most-massive-black-hole-merger-to-date), [Max Planck, Omega Centauri](https://www.mpg.de/22157737/astronomers-find-the-nearest-massive-black-hole), [Phys.org, il Ferro di cavallo cosmico](https://phys.org/news/2025-08-billion-solar-masses-cosmic-horseshoe.html), [MIT, la stella con un buco nero](https://news.mit.edu/2026/astronomers-discover-brand-new-type-astrophysical-object-black-hole-star-0812).`),
  ] },

  { id: 'orizzonte', title: 'L’orizzonte e la caduta', minutes: 14, summary: 'Il confine di un buco nero non è fatto di niente e chi lo attraversa non sente nulla. È un punto di non ritorno nel tempo, più che nello spazio.', sections: [
    { title: 'Lo spazio-tempo di Schwarzschild', parts: [
      { title: 'La metrica', blocks: [r`
Fuori da una massa sferica che non ruota, la distanza tra due eventi vicini è

$$ds^2 = -\left(1-\frac{r_s}{r}\right)c^2dt^2+\frac{dr^2}{1-r_s/r}+r^2d\Omega^2, \qquad r_s = \frac{2GM}{c^2}$$

- $t$ è il tempo di un orologio **lontanissimo**.
- $r$ non è la distanza dal centro: è definita in modo che una sfera abbia area $4\pi r^2$.
- $r_s$ vale 2,95 km per ogni massa solare.

Un orologio fermo a distanza $r$ segna $d\tau = \sqrt{1-r_s/r}\,dt$. Vicino a $r_s$ rallenta senza limite, per chi guarda da fuori.`] },
      { title: 'Due infiniti diversi', blocks: [r`
La formula ha un problema a $r = r_s$ e uno a $r = 0$. Per distinguerli si guarda una grandezza che non dipende dalle coordinate, la curvatura:

$$R_{\alpha\beta\gamma\delta}R^{\alpha\beta\gamma\delta} = \frac{48\,G^2M^2}{c^4r^6}$$

All'orizzonte è **finita**, e per un buco nero grande è piccolissima. L'infinito viene dalle coordinate, come la longitudine che perde senso ai poli della Terra. A $r = 0$ diverge davvero: è la **singolarità**, dove la teoria smette di dare risposte.`] },
      { title: 'I coni di luce', blocks: [{ figure: 'LightCones', caption: 'Ogni cono racchiude tutte le direzioni possibili da quel punto, luce compresa. Più si va verso il centro, più si inclina. All’orizzonte il bordo esterno è verticale: anche la luce che punta fuori resta ferma.' }, r`
Dentro l'orizzonte il segno di $dt^2$ e $dr^2$ si scambia. La coordinata $r$ diventa un tempo, e diminuire è l'unica cosa che può fare. Il centro **non è un luogo da evitare, è un momento del futuro**: accelerare per scappare serve solo ad arrivarci prima.`] }] },
    { title: 'Cadere', parts: [
      { title: 'Due racconti dello stesso evento', blocks: [r`
Chi si lascia cadere da fermo, da molto lontano, ha velocità $v = c\sqrt{r_s/r}$, la stessa formula di Newton. Sul suo orologio il tempo che resta da $r$ al centro è finito:

$$\tau = \frac{2}{3}\,\frac{r_s}{c}\left(\frac{r}{r_s}\right)^{3/2}$$

Dall'orizzonte in poi restano 66 microsecondi per 10 Soli, 28 secondi per Sagittarius A*, 12 ore per M87*.

Da lontano si vede altro. I segnali arrivano sempre più distanziati e più rossi, con frequenza ridotta di

$$\frac{\nu_{ric}}{\nu_{em}} = 1-\sqrt{\frac{r_s}{r}}$$

L'immagine rallenta, sbiadisce e scompare senza mai mostrare l'attraversamento. Non è un'illusione né una contraddizione: chi cade passa, ma la notizia non può raggiungerci.

Qui si parla di chi cade dritto. Per le orbite e i raggi in 3D c'è il laboratorio della [Relatività](/relativita/orbite).`, { lab: 'caduta', title: 'Laboratorio: chi cade e chi guarda' }] },
      { title: 'Lo stiramento', blocks: [r`
Il pericolo non è la gravità, che in caduta libera non si sente, ma la sua **differenza** tra testa e piedi. Per un'altezza $h$:

$$\Delta a \simeq \frac{2GMh}{r^3} \quad\Rightarrow\quad \text{all'orizzonte} \;\propto\; \frac{1}{M^2}$$

Più il buco nero è grande, più l'ingresso è dolce. A 10 Soli lo stiramento all'orizzonte è 20 milioni di volte il peso. Per Sagittarius A* è un decimillesimo: si entra senza accorgersene, e il corpo resiste fin quasi alla fine.`] }] },
    { title: 'Quanto è denso', parts: [{ title: 'La sorpresa della densità', blocks: [r`
Il raggio cresce come la massa, il volume come il suo cubo. Se si divide la massa per il volume di una sfera grande quanto l'orizzonte, la densità **diminuisce** come $1/M^2$.

- 10 Soli: $1{,}8\cdot10^{17}$ kg/m³, come un nucleo atomico.
- Sagittarius A*: $10^6$ kg/m³, mille volte l'acqua.
- M87*: 0,44 kg/m³, **meno dell'aria**.

Per fare un buco nero non serve materia compressa oltre ogni limite: ne basta tantissima. Questa densità è solo un confronto. L'interno non è una palla uniforme, e il suo volume non è nemmeno definito in modo unico.`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Quanto rallenta un orologio fermo a $r = 2r_s$?`, answer: r`$\sqrt{1-1/2} = 0{,}71$: per ogni ora lontana segna circa 42 minuti.` },
      { level: 'Intermedio', ask: r`Da quale massa in su lo stiramento all'orizzonte, su 2 metri, è inferiore al peso normale?`, answer: r`Con $r = 2GM/c^2$ si ha $\Delta a = hc^6/4G^2M^2$. Ponendolo uguale a $g$: $M = \dfrac{c^3}{2G}\sqrt{h/g} \simeq 9\cdot10^{34}$ kg, circa 46.000 Soli.` },
      { level: 'Avanzato', ask: r`Mostra che la luce radiale in uscita ha $dr/dt = 0$ all'orizzonte e che, passando a $T = t+\frac{r_s}{c}\ln|r/r_s-1|$, resta ferma anche in coordinate regolari.`, answer: r`Per la luce $ds^2 = 0$: $dr/dt = \pm c(1-r_s/r)$, che si annulla a $r_s$. Derivando $T$ si ha $c\,dT = c\,dt+\dfrac{r_s/r}{1-r_s/r}dr$. Per il raggio uscente $c\,dt = dr/(1-r_s/r)$, quindi $\dfrac{dr}{c\,dT} = \dfrac{1-r_s/r}{1+r_s/r}$: ancora zero a $r_s$, negativo dentro. Per quello entrante si ottiene $-1$ ovunque. Sono le pendenze disegnate nella figura.` }] }, r`
Fonti: [Oppenheimer e Snyder, 1939](https://doi.org/10.1103/PhysRev.56.455), [Nobel 2020](https://www.nobelprize.org/prizes/physics/2020/popular-information/), [NASA, i tipi di buco nero](https://science.nasa.gov/universe/black-holes/types/).`),
  ] },

  { id: 'rotazione', title: 'La rotazione', minutes: 11, summary: 'Le stelle girano, quindi girano anche i loro resti. Un buco nero in rotazione trascina con sé lo spazio, ed è il motore più efficiente che si conosca.', sections: [
    { title: 'La soluzione di Kerr', parts: [
      { title: 'Due numeri bastano', blocks: [r`
Un buco nero isolato è descritto da **massa e momento angolare**, più una carica elettrica che in natura è trascurabile. Tutto il resto di ciò che lo ha formato, composizione, forma, colore, non lascia traccia all'esterno. Wheeler lo riassumeva dicendo che i buchi neri non hanno capelli.

La rotazione si misura con un numero puro tra 0 e 1:

$$a = \frac{cJ}{GM^2}, \qquad r_+ = \frac{GM}{c^2}\left(1+\sqrt{1-a^2}\right)$$

Con $a = 1$ l'orizzonte è grande la metà. Oltre sparirebbe, lasciando una **singolarità nuda**. Si pensa che la natura non lo permetta, ma non è dimostrato. Nella pratica la luce del disco, che frena la rotazione, ferma la crescita attorno a 0,998.`] },
      { title: 'Lo spazio trascinato', blocks: [r`
Attorno a una massa che ruota lo spazio stesso gira. L'effetto esiste anche per la Terra, dove è minuscolo: il satellite Gravity Probe B lo ha misurato nel 2011.

Vicino a un buco nero diventa totale. Dentro l'**ergosfera**, il cui bordo è

$$r_E(\theta) = \frac{GM}{c^2}\left(1+\sqrt{1-a^2\cos^2\theta}\right)$$

nessuno può stare fermo, con qualunque motore. Però si può ancora uscire: l'ergosfera sta fuori dall'orizzonte.`, { lab: 'rotante', title: 'Laboratorio: orizzonte, ergosfera e orbite' }] }] },
    { title: 'Un motore', parts: [
      { title: 'L’ultima orbita stabile', blocks: [r`
Con Newton esistono orbite circolari a qualunque distanza. Qui no: sotto l'**ultima orbita stabile** la materia cade a spirale. Senza rotazione è a $6\,GM/c^2$; con $a = 1$, nel verso della rotazione, scende fino a $1\,GM/c^2$.

Prima di arrivarci, il gas deve cedere energia. La quota liberata è

$$\eta = 1-\sqrt{1-\frac{2GM}{3c^2\,r_{ISCO}}}$$

- senza rotazione: **5,7%** della massa;
- $a = 0{,}9$: 15,6%;
- al massimo teorico: **42%**.

La fusione dell'idrogeno libera lo 0,7%. Far cadere materia è il modo più efficiente di produrre energia dopo l'annichilazione.`] },
      { title: 'Rubare energia', blocks: [r`
Nell'ergosfera una particella può avere, vista da lontano, **energia negativa**. Penrose nel 1969 immagina un oggetto che entra e si spezza: una parte con energia negativa cade, l'altra esce con più energia di quella iniziale. Il conto lo paga la rotazione.

Se ne può estrarre al massimo il 29% della massa. Resta sempre una **massa irriducibile**:

$$M_{irr}^2 = \frac{M^2}{2}\left(1+\sqrt{1-a^2}\right)$$

Dato che è proporzionale all'area dell'orizzonte, dire che non può diminuire equivale al teorema di Hawking sull'[area](/buchi-neri/fusioni). In natura il lavoro lo fanno probabilmente i campi magnetici, con il meccanismo proposto da Blandford e Znajek nel 1977: è la spiegazione più accettata dei [getti](/buchi-neri/dischi).`] }] },
    { title: 'Come si misura', parts: [{ title: 'Tre metodi', blocks: [{ cards: [
      { name: 'Raggi X', text: 'Più l’ultima orbita è vicina, più la riga del ferro emessa dal disco è allargata verso il rosso, e più il bordo interno è caldo.' },
      { name: 'Onde gravitazionali', text: 'La rotazione di ciascun buco nero cambia l’ultima parte del segnale. Quella del buco nero finale si legge dalla sua vibrazione.' },
      { name: 'Oscillazione del getto', text: 'In 22 anni di osservazioni radio il getto di M87 cambia direzione con un periodo di circa 11 anni. Lo si spiega con un disco inclinato, trascinato da un buco nero che ruota.' }] }] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Quanta energia libera un chilogrammo di gas che scende fino all'ultima orbita stabile di un buco nero fermo?`, answer: r`$0{,}057\cdot9\cdot10^{16} \simeq 5\cdot10^{15}$ J, poco più di una bomba da un megatone.` },
      { level: 'Intermedio', ask: r`Calcola il periodo sull'ultima orbita stabile di Sagittarius A*, senza rotazione.`, answer: r`Per un orologio lontano $T = 2\pi\sqrt{r^3/GM}$ vale anche qui. Con $r = 6GM/c^2$: $T = 2\pi\,6^{3/2}\,GM/c^3 \simeq 33$ minuti. Bagliori con periodi di questo ordine si osservano davvero.` },
      { level: 'Avanzato', ask: r`Dimostra che l'energia di rotazione massima è $1-1/\sqrt2$ della massa.`, answer: r`Con $a = 1$, $M_{irr}^2 = M^2/2$. L'energia estraibile è $M-M_{irr} = M(1-1/\sqrt2) = 0{,}293\,M$.` }] }, r`
Fonti: [Scholarpedia, entropia e rotazione](https://www.scholarpedia.org/article/Bekenstein-Hawking_entropy), [la precessione del getto di M87](https://arxiv.org/abs/2310.09015), [Shakura e Sunyaev, 1973](https://scixplorer.org/abs/1973A%26A....24..337S/abstract).`),
  ] },
]
