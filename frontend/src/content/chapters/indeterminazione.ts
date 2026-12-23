import { single, type ChapterData } from './types.ts'

const r = String.raw

export const INDETERMINAZIONE: ChapterData = {
  id: 'indeterminazione',
  title: 'Indeterminazione',
  summary: 'Posizione e impulso non possono essere entrambi netti. Non è un difetto degli strumenti: è una proprietà delle onde, e tiene in piedi gli atomi.',
  minutes: 24,
  sections: [
    { title: 'Che cosa afferma', parts: [
      { title: 'La disuguaglianza', blocks: [r`
Prepara molte volte lo stesso stato. Su metà delle copie misura la posizione, sull'altra metà l'impulso. I risultati si sparpagliano: chiama $\Delta x$ e $\Delta p$ i due scarti. Qualunque stato tu abbia preparato, vale

$$\Delta x\,\Delta p \geq \frac\hbar2$$

Lo dimostrò Kennard nel 1927, pochi mesi dopo l'articolo in cui Heisenberg aveva introdotto l'idea in forma qualitativa.

Nota che nessuna copia viene misurata due volte. La formula **non descrive il disturbo** di una misura sull'altra: dice che uno stato con entrambi gli scarti piccoli non esiste.`,
        { lab: 'incertezza', title: 'Laboratorio: stringi l’onda' }] },
      { title: 'Quanto conta', blocks: [
        { table: ['Che cosa', 'Posizione nota entro', 'Velocità incerta di almeno'], rows: [['Elettrone in un atomo', '0,1 nm', '580 km/s'], ['Atomo di rubidio in trappola', '1 µm', '0,37 mm/s'], ['Granello da 1 µg', '1 nm', '5 · 10⁻¹⁷ m/s']], caption: 'Per il granello la velocità incerta porta a uno spostamento di un milionesimo di millimetro in circa sette mesi: nessuno se ne accorge.' }] },
    ] },
    { title: 'Da dove viene', parts: [
      { title: 'Dalle onde', blocks: [r`
Un'onda con una sola lunghezza d'onda ha impulso preciso, $p = \hbar k$, ma si estende ovunque. Per ottenere un gruppo corto bisogna sommare onde con $k$ diversi, che si rinforzano in un punto e si cancellano altrove. Più corto è il gruppo, più lunghezze d'onda servono.

È un fatto di matematica, valido per qualunque onda: $\Delta x\,\Delta k \geq \tfrac12$. Una nota brevissima non ha un'altezza definita, un impulso laser cortissimo contiene molti colori. La meccanica quantistica aggiunge solo $p = \hbar k$.`] },
      { title: 'Dagli operatori', blocks: [r`
La dimostrazione generale, di Robertson, vale per ogni coppia di grandezze $\hat A$ e $\hat B$. Si pone $\hat a = \hat A-\langle A\rangle$ e $\hat b = \hat B-\langle B\rangle$ e si applica la disuguaglianza di Schwarz ai vettori $\hat a|\psi\rangle$ e $\hat b|\psi\rangle$:

$$(\Delta A)^2(\Delta B)^2 = \langle\hat a^2\rangle\langle\hat b^2\rangle \geq |\langle\hat a\hat b\rangle|^2$$

Il prodotto si divide in una parte simmetrica e una antisimmetrica: $\hat a\hat b = \tfrac12\{\hat a,\hat b\}+\tfrac12[\hat a,\hat b]$. Il valore medio della prima è reale, quello della seconda immaginario, quindi i loro quadrati si sommano. Trascurando il primo:

$$\Delta A\,\Delta B \geq \tfrac12\left|\langle[\hat A,\hat B]\rangle\right|$$

Con $[\hat x,\hat p] = i\hbar$ si ritrova il risultato di Kennard. Due grandezze che **commutano** non hanno questo limite.`] },
      { title: 'Lo stato migliore', blocks: [r`
L'uguaglianza richiede due cose: che i due vettori siano proporzionali e che la parte simmetrica sia nulla. Per posizione e impulso, con valori medi nulli:

$$-i\hbar\,\psi' = i\lambda\,x\,\psi \quad\Rightarrow\quad \psi \propto e^{-\lambda x^2/2\hbar}$$

Solo la **gaussiana** raggiunge il minimo. È lo stato più basso di un oscillatore armonico, ed è il profilo del fascio di un buon [laser](/laser/fascio).

Lasciata libera, una gaussiana si allarga: l'impulso resta uguale, la posizione si sparge.

$$\Delta x(t) = \Delta x_0\sqrt{1+\left(\frac{\hbar t}{2m\,\Delta x_0^2}\right)^2}$$

Un elettrone localizzato entro 0,1 nm raddoppia il suo scarto in 0,3 femtosecondi.`,
        { figure: 'PhaseSpace', caption: 'Ogni stato occupa almeno un’area fissata nel piano posizione e impulso. Si può schiacciarla in una direzione, ma si allarga nell’altra.' }] },
    ] },
    { title: 'Le conseguenze', parts: [
      { title: 'Niente sta davvero fermo', blocks: [r`
Una pallina in fondo a una molla può restare immobile. Una particella no: posizione e impulso sarebbero entrambi nulli. L'energia minima si stima scrivendo $p\simeq\hbar/2x$:

$$E(x) = \frac{\hbar^2}{8mx^2}+\tfrac12m\omega^2x^2 \quad\Rightarrow\quad E_{min} = \tfrac12\hbar\omega$$

In questo caso la stima coincide con il risultato esatto. È l'**energia di punto zero**. Si vede nell'elio: a pressione normale resta liquido anche vicino allo zero assoluto, perché quel movimento vince sulla debole attrazione tra gli atomi.`] },
      { title: 'Perché gli atomi hanno una dimensione', blocks: [r`
L'attrazione del protone vorrebbe l'elettrone sul nucleo. Stringerlo, però, costa energia cinetica. Con $p\simeq\hbar/a$:

$$E(a) = \frac{\hbar^2}{2ma^2}-\frac{e^2}{4\pi\varepsilon_0a}$$

Il minimo è in $a_0 = 4\pi\varepsilon_0\hbar^2/me^2 = 0{,}053$ nm e vale $-13{,}6$ eV.`,
        { figure: 'AtomSize', caption: 'L’energia cinetica cresce come 1/a², l’attrazione solo come 1/a: a piccole distanze la prima vince sempre.' },
        { title: 'Una stima fortunata', note: r`I valori escono esatti perché si è scelto $p\simeq\hbar/a$ e non $\hbar/2a$. Il ragionamento garantisce che un minimo esiste e l'ordine di grandezza, non le cifre. Quelle vengono dall'[equazione di Schrödinger](/schrodinger/idrogeno).` }] },
      { title: 'La fenditura', blocks: [r`
Un fascio passa in una fenditura larga $a$. Subito dopo la posizione trasversale è nota entro $a$, quindi l'impulso trasversale deve spargersi. La diffrazione lo conferma: il primo zero cade a $\sin\theta = \lambda/a$, cioè

$$\Delta p_x \simeq p\,\frac{\lambda}{a} = \frac ha$$

Stringere la fenditura **allarga** il fascio.`,
        { figure: 'SingleSlit', caption: 'La curva rossa è l’intensità sullo schermo. Le due onde hanno la stessa lunghezza d’onda.' }] },
    ] },
    { title: 'Energia e tempo', parts: [
      { title: 'Una relazione diversa', blocks: [r`
Si scrive spesso $\Delta E\,\Delta t\geq\hbar/2$, ma il significato cambia: il tempo non è una grandezza misurata sul sistema, è il parametro con cui lo si descrive. Nella forma di Mandelstam e Tamm $\Delta t$ è **il tempo che serve perché qualcosa cambi** in modo visibile. Uno stato con energia esatta non cambia mai. Uno che cambia in fretta ha un'energia incerta.`] },
      { title: 'La larghezza delle righe', blocks: [r`
Uno stato eccitato che vive in media $\tau$ ha un'energia definita solo entro

$$\Gamma = \frac\hbar\tau, \qquad \Delta\nu = \frac{1}{2\pi\tau}$$

Lo stato 2p dell'idrogeno vive 1,6 ns: la sua riga ha una larghezza naturale di 100 MHz. Uno stato usato negli orologi ottici vive molti secondi e ha una riga di una frazione di hertz.

Al contrario, la larghezza misura la vita. Il bosone Z si disintegra in circa $2{,}6\cdot10^{-25}$ s: nessun cronometro ci arriva, ma la sua massa è sparsa su 2,5 GeV e da lì si ricava il tempo.`,
        { title: 'L’energia in prestito', note: r`Si legge che una particella può «prendere in prestito» energia purché la restituisca in fretta. È un'immagine, non una legge: in ogni istante l'energia media si conserva, e la relazione non autorizza eccezioni.` }] },
    ] },
    { title: 'Misurare e disturbare', parts: [
      { title: 'Il microscopio di Heisenberg', blocks: [r`
Nel 1927 Heisenberg immaginò di guardare un elettrone con un microscopio. Per vedere bene serve luce di piccola lunghezza d'onda, ma ogni fotone porta un impulso $h/\lambda$ e lo trasmette in parte all'elettrone. Più nitida la posizione, più forte la spinta.

L'esempio è utile e fuorviante insieme. È utile perché mostra che ogni misura è un'interazione. È fuorviante perché fa pensare che l'elettrone avesse già posizione e impulso precisi, rovinati dal fotone.`] },
      { title: 'Una discussione recente', blocks: [r`
Errore di una misura e disturbo prodotto sono un terzo tema, distinto dagli scarti di Kennard. Nel 2003 Ozawa propose una disuguaglianza più complessa, e nel 2012 alcuni esperimenti trovarono coppie di errore e disturbo sotto $\hbar/2$. I giornali scrissero che Heisenberg aveva torto.

Busch, Lahti e Werner obiettarono che dipende da come si definiscono errore e disturbo: con definizioni valide per lo strumento, e non per un singolo stato, il limite regge. Nessuno ha messo in dubbio $\Delta x\,\Delta p\geq\hbar/2$ per gli stati.`] },
      { title: 'Aggirare il limite', blocks: [r`
La disuguaglianza fissa un'area, non una forma. Se interessa una sola grandezza si può **comprimere** l'incertezza su quella e scaricarla sull'altra.

È ciò che fa LIGO con la luce. Il rumore dei fotoni ha due facce: a frequenze alte conta l'incertezza sul loro arrivo, a frequenze basse la spinta irregolare sugli specchi. Dal 2023 la luce iniettata nell'interferometro è compressa in modo diverso a seconda della frequenza, così da ridurre ogni volta il rumore che pesa di più.`] },
    ] },
    { title: 'Oggi', parts: [{ title: 'Oggi', blocks: [{ cards: [
      { name: 'Onde gravitazionali', text: r`Con la compressione dipendente dalla frequenza LIGO si aspettava di rivelare circa il 60% di fusioni in più.` },
      { name: 'Oggetti grandi quasi fermi', text: r`Nel 2021 il moto collettivo degli specchi di LIGO, equivalente a un corpo di 10 kg, è stato raffreddato fino a 77 miliardesimi di grado: in media 10,8 quanti di vibrazione sopra il minimo.` },
      { name: 'Crittografia quantistica', text: r`Chi intercetta un fotone deve scegliere quale grandezza misurare. Se sbaglia scelta altera l'altra, e i due interlocutori se ne accorgono confrontando una parte dei dati.` },
      { name: 'Impulsi ultracorti', text: r`Un impulso di pochi femtosecondi contiene per forza un'ampia banda di colori: la stessa relazione decide quali [laser](/laser/impulsi) possono generarlo.` },
      { name: 'Microscopi elettronici', text: r`Per vedere dettagli più fini servono impulsi maggiori, cioè elettroni più veloci. È lo stesso scambio del microscopio di Heisenberg.` },
    ] }] }] },
    single('Equivoci', { table: ['Si sente dire', 'In realtà'], rows: [
      ['È un limite degli strumenti', 'Vale per lo stato, anche con strumenti perfetti'],
      ['Guardare disturba, tutto qui', 'Il disturbo esiste, ma la relazione riguarda misure su copie diverse'],
      ['Nulla si può conoscere con precisione', 'Una grandezza sola può essere netta quanto si vuole'],
      ['Vale per ogni coppia di grandezze', r`Solo per quelle che non commutano: $x$ e $p_y$ si conoscono insieme`],
      ['È come guardare un’auto in corsa in una foto mossa', 'La foto mossa nasconde valori che esistono; qui quei valori non sono definiti']] }),
    single('Esercizi', { exercises: [
      { level: 'Base', ask: r`Un elettrone è localizzato entro $\Delta x=0{,}1$ nm. Qual è l'incertezza minima sulla velocità?`, answer: r`$\Delta v = \dfrac{\hbar}{2m\,\Delta x} = \dfrac{1{,}055\cdot10^{-34}}{2\cdot9{,}11\cdot10^{-31}\cdot10^{-10}} \simeq 5{,}8\cdot10^5$ m/s, cioè 580 km/s.` },
      { level: 'Base', ask: r`Il bosone Z ha larghezza $\Gamma = 2{,}495$ GeV. Quanto vive?`, answer: r`$\tau = \hbar/\Gamma = 6{,}582\cdot10^{-25}/2{,}495 \simeq 2{,}6\cdot10^{-25}$ s. La luce, in quel tempo, percorre un decimo del raggio di un protone.` },
      { level: 'Intermedio', ask: r`Calcola $\Delta x\,\Delta p$ per lo stato più basso di una buca infinita larga $L$.`, answer: r`Per simmetria $\langle p\rangle=0$ e $\Delta p = \pi\hbar/L$. L'integrale dà $\Delta x = L\sqrt{\tfrac1{12}-\tfrac1{2\pi^2}} \simeq 0{,}181\,L$. Il prodotto è $0{,}568\,\hbar$: solo il 14% sopra il minimo. Confronta con il laboratorio, scegliendo «In una buca».` },
      { level: 'Intermedio', ask: r`Dopo quanto tempo raddoppia lo scarto di un pacchetto libero? Calcola il caso di un elettrone con $\Delta x_0 = 0{,}1$ nm e di un granello da 1 µg con $\Delta x_0 = 1$ nm.`, answer: r`Serve $\hbar t/2m\Delta x_0^2=\sqrt3$, cioè $t = 2\sqrt3\,m\,\Delta x_0^2/\hbar$. Elettrone: $3{,}0\cdot10^{-16}$ s. Granello: $3{,}3\cdot10^7$ s, circa un anno.` },
      { level: 'Avanzato', ask: r`Applica la disuguaglianza di Robertson a $S_x$ e $S_y$ per uno spin $\tfrac12$ orientato lungo $z$. È raggiunto il minimo?`, answer: r`$[S_x,S_y]=i\hbar S_z$, quindi $\Delta S_x\,\Delta S_y\geq\tfrac\hbar2|\langle S_z\rangle| = \hbar^2/4$. Dato che $\langle S_x\rangle=0$ e $S_x^2=\hbar^2/4$, si ha $\Delta S_x=\Delta S_y=\hbar/2$: il prodotto è esattamente $\hbar^2/4$. Attenzione: per uno spin lungo $x$ il limite vale zero e non dice nulla, perché qui il membro di destra dipende dallo stato.` },
    ] }),
    single('Per approfondire', r`
**Nell'app.** [Livelli di energia](/schrodinger/livelli), [serie di Fourier](/fondamenti/matematica), [momento angolare e spin](/fondamenti/fisica/spin), [formulario](/approfondimenti/formulario). Schede: [Heisenberg](/scienziati/heisenberg), [Schrödinger](/scienziati/schrodinger).

**Fonti.** [Stanford Encyclopedia of Philosophy, il principio di indeterminazione](https://plato.stanford.edu/entries/qt-uncertainty/), [Busch, Lahti e Werner, errore e disturbo, 2015](https://link.aps.org/doi/10.1103/PhysRevLett.114.070402), [LIGO, compressione dipendente dalla frequenza, 2023](https://www.ligo.caltech.edu/news/ligo20231023), [Science, un oggetto di 10 kg vicino al minimo, 2021](https://doi.org/10.1126/science.abh2634), [Northwestern, vita dello stato 2p](https://cfp.physics.northwestern.edu/gabrielse-group/lasercoolinghydrogenbeam.html).`),
  ],
}
