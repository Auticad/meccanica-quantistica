import { single, type ChapterData } from './types.ts'

const r = String.raw

export const SPIN: ChapterData = {
  id: 'spin',
  title: 'Momento angolare e spin',
  summary: 'Una grandezza senza equivalente classico, scoperta per caso. Decide la tavola periodica, il magnetismo e le immagini della risonanza.',
  minutes: 28,
  sections: [
    { title: 'La scoperta', parts: [
      { title: 'L’esperimento di Stern e Gerlach', blocks: [r`
Nel 1922, a Francoforte, Otto Stern e Walther Gerlach fecero passare atomi d'argento in un campo magnetico più intenso da un lato che dall'altro. Un piccolo magnete in quel campo viene spinto secondo il suo orientamento:

$$F_z = \mu_z\,\frac{\partial B_z}{\partial z}$$

Se gli atomi fossero orientati a caso, sullo schermo comparirebbe una striscia continua. Comparvero **due** macchie, e nulla in mezzo.`,
        { figure: 'SternGerlach', caption: 'Gli atomi d’argento sono neutri, quindi il campo agisce solo sul loro magnetismo.' },
        { photo: 'targa', caption: 'La targa di Francoforte che ricorda l’esperimento.' }] },
      { title: 'Il sigaro e la teoria sbagliata', blocks: [r`
Il deposito d'argento era così sottile da non vedersi. Comparve quando Stern si chinò sulla lastra: fumava sigari economici, ricchi di zolfo, e il fiato trasformò l'argento in solfuro, che è nero.

I due credettero di aver confermato l'atomo di Bohr. Oggi sappiamo che l'elettrone esterno dell'argento ha momento angolare orbitale **zero**: le due macchie vengono da altro. Lo spin fu proposto solo nel 1925, da Uhlenbeck e Goudsmit, per spiegare gli spettri.`] },
      { title: 'Perché proprio due', blocks: [r`
Un momento angolare quantistico $j$ ha $2j+1$ orientazioni. Quelli orbitali sono interi e danno un numero dispari di macchie: 1, 3, 5. Per averne due serve $2j+1=2$, cioè

$$j = \tfrac12, \qquad S_z = \pm\tfrac\hbar2$$

Non è un movimento nello spazio. Una sfera grande quanto il limite sperimentale per l'elettrone, sotto $10^{-18}$ m, dovrebbe avere la superficie molto più veloce della luce. Lo spin è una proprietà della particella, come massa e carica, e l'[equazione di Dirac](/dirac/energie) lo contiene senza aggiunte.`] },
    ] },
    { title: 'La matematica', parts: [
      { title: 'Le regole di commutazione', blocks: [r`
Tutto il momento angolare segue da una sola regola:

$$[J_x,J_y]=i\hbar J_z \quad\text{e cicliche}$$

Si definiscono $J_\pm = J_x\pm iJ_y$. Da $[J_z,J_\pm]=\pm\hbar J_\pm$ segue che $J_+$ alza il valore di $J_z$ di $\hbar$ e $J_-$ lo abbassa. La scala deve finire in alto e in basso, perché $J_z^2$ non può superare $J^2$. Le uniche possibilità sono

$$J^2 = \hbar^2j(j+1), \qquad J_z = m\hbar, \quad m=-j,\dots,j, \qquad j = 0,\tfrac12,1,\tfrac32,\dots$$

I valori **semiinteri** escono dall'algebra. Per il moto orbitale sono esclusi, perché la funzione d'onda deve tornare uguale dopo un giro.`] },
      { title: 'Le matrici di Pauli', blocks: [r`
Per $j=\tfrac12$ bastano due stati e tre matrici, $\mathbf S = \tfrac\hbar2\boldsymbol\sigma$:

$$\sigma_x = \begin{pmatrix}0&1\\1&0\end{pmatrix}, \quad \sigma_y = \begin{pmatrix}0&-i\\i&0\end{pmatrix}, \quad \sigma_z = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

Il quadrato di ciascuna è 1, e due diverse anticommutano. Lo stato che punta nella direzione di angoli $\theta$ e $\varphi$ è

$$|\mathbf n\rangle = \cos\tfrac\theta2\,|{\uparrow}\rangle + e^{i\varphi}\sin\tfrac\theta2\,|{\downarrow}\rangle$$

È lo stesso oggetto che nei computer quantistici si chiama [qubit](/notazione).`] },
      { title: 'Misure in fila', blocks: [r`
Un atomo esce «su» da un magnete. Entra in un secondo, inclinato di $\theta$. La probabilità che esca ancora «su» è

$$P = |\langle\mathbf n|{\uparrow}\rangle|^2 = \cos^2\tfrac\theta2$$

A 90° fa ½: chi è definito lungo $z$ è del tutto indefinito lungo $x$. Le conseguenze si vedono con tre magneti.`,
        { lab: 'magneti', title: 'Laboratorio: magneti in fila' }, r`
**La prova decisiva.** Metti il secondo magnete a 90° e fai passare solo un ramo: dal terzo escono di nuovo tutti e due i risultati. Riunisci i rami: tornano tutti «su». Non è il magnete a cambiare lo stato, ma il fatto che una strada sia stata **selezionata**.`] },
    ] },
    { title: 'Due giri per tornare', parts: [
      { title: 'La rotazione di uno spin', blocks: [r`
Ruotare uno spin attorno a $\mathbf n$ di un angolo $\alpha$ significa applicare

$$U = e^{-i\alpha\,\mathbf n\cdot\boldsymbol\sigma/2} = \cos\tfrac\alpha2 - i\,\mathbf n\cdot\boldsymbol\sigma\,\sin\tfrac\alpha2$$

Con $\alpha = 360°$ si ottiene $U=-1$: lo stato **cambia segno**. Servono 720° per tornare al punto di partenza.

Un segno globale non si misura. Se però si ruota solo una delle due strade di un interferometro, quel segno trasforma le creste in valli.`] },
      { title: 'L’esperimento con i neutroni', blocks: [r`Nel 1975 due gruppi lo osservarono. Un cristallo di silicio divide in due un fascio di neutroni, un campo magnetico fa ruotare lo spin su una sola strada, poi i fasci si ricongiungono.`,
        { figure: 'NeutronTurns', caption: 'Dopo un giro completo l’interferenza è rovesciata; torna uguale solo dopo due. Contrasto ideale: negli esperimenti è minore.' },
        { title: 'Provalo con una cintura', note: r`Blocca un capo di una cintura e gira l'altro di 360°: la torsione non si toglie senza ruotare i capi. Girala di 720°: basta passare un capo attorno al resto e la cintura torna piatta. Lo spazio delle rotazioni ha la stessa proprietà.` }] },
    ] },
    { title: 'Spin e magnetismo', parts: [
      { title: 'Il fattore g', blocks: [r`
Lo spin rende la particella un piccolo magnete:

$$\boldsymbol\mu = -g\,\frac{e}{2m}\,\mathbf S, \qquad \mu_B = \frac{e\hbar}{2m} = 5{,}788\cdot10^{-5}\ \text{eV/T}$$

Una carica che gira avrebbe $g=1$. L'equazione di Dirac dà $g=2$. L'elettrodinamica quantistica aggiunge una piccola correzione, che inizia con $\alpha/2\pi$. Il valore misurato nel 2023 è

$$\frac g2 = 1{,}001\,159\,652\,180\,59(13)$$

con un'incertezza di 0,13 parti su mille miliardi. È uno dei confronti più severi tra teoria ed esperimento.`] },
      { title: 'Due livelli in un campo', blocks: [r`
In un campo $B$ i due stati di uno spin ½ si separano di $\Delta E = 2\mu B$. Per il protone, a 3 tesla, sono 0,53 milionesimi di elettronvolt: cinquantamila volte meno dell'agitazione termica del corpo.`,
        { figure: 'Zeeman', caption: 'Separazione dei due stati di un protone. Il più basso è lungo il campo.' }, r`
Per questo a 37 °C i due stati sono quasi ugualmente popolati: c'è uno squilibrio di circa **dieci protoni su un milione**. La risonanza magnetica vive di quella differenza, resa visibile dal numero enorme di protoni nell'acqua.`] },
      { title: 'La precessione', blocks: [r`
Dall'equazione di Schrödinger con $H = -\gamma\,\mathbf S\cdot\mathbf B$, il valore medio dello spin segue

$$\frac{d\langle\mathbf S\rangle}{dt} = \gamma\,\langle\mathbf S\rangle\times\mathbf B$$

È l'equazione di una trottola: la freccia ruota attorno al campo con la **frequenza di Larmor** $\nu_L = \gamma B/2\pi$. Per il protone sono 42,58 MHz per tesla: onde radio.`] },
      { title: 'La risonanza', blocks: [r`
Per ribaltare lo spin si aggiunge un campo debole che oscilla. Se la frequenza è quella di Larmor, le piccole spinte arrivano sempre al momento giusto e si sommano. La formula di Rabi, con $\Omega$ intensità dell'impulso e $\delta$ distanza dalla risonanza, entrambe in hertz:

$$P(t) = \frac{\Omega^2}{\Omega^2+\delta^2}\,\sin^2\!\left(\pi\sqrt{\Omega^2+\delta^2}\;t\right)$$`,
        { lab: 'risonanza', title: 'Laboratorio: ribaltare uno spin' }, r`
La durata decide l'angolo: un impulso «da 90°» porta la freccia sull'equatore, uno «da 180°» la capovolge. La stessa operazione fa funzionare la risonanza magnetica, gli orologi atomici e le [porte di un computer quantistico](/computer/circuiti).`] },
    ] },
    { title: 'Più spin insieme', parts: [
      { title: 'Singoletto e tripletto', blocks: [r`
Due spin ½ danno quattro stati. Raggruppati per spin totale sono tre con $S=1$ e uno con $S=0$:

$$|{\uparrow\uparrow}\rangle,\quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle+|{\downarrow\uparrow}\rangle\big),\quad |{\downarrow\downarrow}\rangle \qquad\text{e}\qquad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle\big)$$

L'ultimo, il **singoletto**, è uno [stato di Bell](/entanglement/correlazioni): lo spin totale è esattamente zero, quello di ciascun elettrone è del tutto indefinito.

Gli elettroni devono avere uno stato totale antisimmetrico. Il singoletto lo è già nello spin, quindi nello spazio i due possono sovrapporsi: è la coppia che forma il [legame chimico](/fondamenti/chimica/legame).`] },
      { title: 'La riga a 21 centimetri', blocks: [r`
Nell'idrogeno anche il protone ha spin ½. Gli stati con spin paralleli e opposti differiscono di 5,9 milionesimi di elettronvolt. Il passaggio emette onde radio a 1420 MHz, lunghe **21 cm**.

Un atomo isolato impiega in media circa dieci milioni di anni. Le nubi di idrogeno però sono immense, e quella riga attraversa la polvere che ferma la luce visibile. Così si è disegnata la struttura delle galassie.`] },
    ] },
    { title: 'Oggi', parts: [{ title: 'Oggi', blocks: [
      { photo: 'cervello', caption: 'Sezione della testa ottenuta con la risonanza magnetica: si vedono i protoni dell’acqua e dei grassi.' },
      { cards: [
        { name: 'Risonanza magnetica', text: r`Un campo che varia da punto a punto dà a ogni posizione la sua frequenza, e da lì si ricostruisce l'immagine. Lo scanner Iseult in Francia usa 11,7 tesla: in quattro minuti distingue dettagli di 0,2 mm. Il Nobel per la medicina arrivò nel 2003.` },
        { name: 'Dischi e sensori', text: r`Strati magnetici sottilissimi fanno passare meglio gli elettroni con uno spin che con l'altro. La magnetoresistenza gigante, scoperta nel 1988, ha reso possibili i dischi capienti. Fert e Grünberg ebbero il Nobel nel 2007.` },
        { name: 'Memorie MRAM', text: r`Il bit è l'orientamento di uno strato magnetico, letto con una corrente di [tunnel](/schrodinger/tunnel) e scritto con elettroni di spin allineato. Conserva i dati senza alimentazione.` },
        { name: 'Il secondo', text: r`Dal 1967 è definito dal ribaltamento dello spin nel cesio 133: 9 192 631 770 oscillazioni.` },
        { name: 'Qubit di spin', text: r`Un elettrone in una trappola di silicio, o un difetto nel diamante, è un qubit naturale. Il secondo funziona anche a temperatura ambiente come sensore di campi magnetici.` },
      ] }] }] },
    single('Equivoci', { table: ['Si sente dire', 'In realtà'], rows: [
      ['L’elettrone gira su sé stesso', 'Non ha una superficie che ruota: è una proprietà interna'],
      ['Lo spin punta su o giù', 'Può puntare ovunque: sono i risultati di una misura a essere due'],
      ['Stern e Gerlach cercavano lo spin', 'Cercavano la quantizzazione delle orbite di Bohr'],
      ['La risonanza magnetica usa radiazioni ionizzanti', 'Usa onde radio: un fotone ha circa un centomiliardesimo dell’energia di un raggio X'],
      ['Spin opposti si attirano', 'Il legame viene dalla forma dell’onda nello spazio, che il singoletto permette']] }),
    single('Esercizi', { exercises: [
      { level: 'Base', ask: r`Un atomo esce «su» da un magnete verticale. Quale probabilità ha di uscire «su» da uno inclinato di 60°?`, answer: r`$\cos^2 30° = 0{,}75$.` },
      { level: 'Base', ask: r`A quale frequenza risuonano i protoni a 1,5 T e a 3 T?`, answer: r`$42{,}58\cdot1{,}5 = 63{,}9$ MHz e $127{,}7$ MHz. La seconda è appena sopra la banda della radio FM.` },
      { level: 'Intermedio', ask: r`Nell'esperimento di Stern e Gerlach gli atomi d'argento, $m = 1{,}79\cdot10^{-25}$ kg, vanno a 550 m/s in un magnete lungo 3,5 cm con gradiente di 1000 T/m. Di quanto sono deviati all'uscita?`, answer: r`$F = \mu_B\cdot1000 = 9{,}27\cdot10^{-21}$ N, quindi $a = 5{,}2\cdot10^4$ m/s². Il tempo è $6{,}4\cdot10^{-5}$ s e $\tfrac12at^2 \simeq 0{,}10$ mm. Le due macchie distano circa 0,2 mm: per questo erano difficili da vedere.` },
      { level: 'Intermedio', ask: r`Un magnete a 90° lascia passare metà degli atomi. Se invece ne metti $N$ in fila, ciascuno ruotato di $90°/N$ rispetto al precedente, quanti passano? Prova $N=10$.`, answer: r`$P = \left[\cos^2(45°/N)\right]^N$. Per $N=10$: $(\cos^2 4{,}5°)^{10} \simeq 0{,}94$. Con molti passi tende a 1: misure frequenti accompagnano lo stato invece di distruggerlo.` },
      { level: 'Avanzato', ask: r`Trova gli autovalori di $\mathbf S_1\cdot\mathbf S_2$ per due spin ½.`, answer: r`Da $\mathbf S^2 = \mathbf S_1^2+\mathbf S_2^2+2\,\mathbf S_1\cdot\mathbf S_2$ segue $\mathbf S_1\cdot\mathbf S_2 = \tfrac{\hbar^2}{2}\left[S(S+1)-\tfrac32\right]$. Tripletto: $+\tfrac{\hbar^2}{4}$. Singoletto: $-\tfrac{3\hbar^2}{4}$. La differenza, moltiplicata per l'accoppiamento, è l'energia della riga a 21 cm.` },
      { level: 'Avanzato', ask: r`Dimostra che $(\mathbf n\cdot\boldsymbol\sigma)^2=1$ e ricava la formula della rotazione.`, answer: r`$(\mathbf n\cdot\boldsymbol\sigma)^2 = \sum_{ij}n_in_j\sigma_i\sigma_j$. I termini con $i\neq j$ si cancellano a coppie perché $\sigma_i\sigma_j=-\sigma_j\sigma_i$; restano $n_x^2+n_y^2+n_z^2=1$. Nella serie di $e^{-i\alpha\,\mathbf n\cdot\boldsymbol\sigma/2}$ le potenze pari danno $\cos\tfrac\alpha2$, le dispari $-i\,\mathbf n\cdot\boldsymbol\sigma\sin\tfrac\alpha2$.` },
    ] }),
    single('Per approfondire', r`
**Nell'app.** [Notazione di Dirac](/notazione), [energie e antiparticelle](/dirac/energie), [struttura fine](/dirac/struttura-fine), [test di Bell](/entanglement/bell). Schede: [Stern](/scienziati/stern), [Pauli](/scienziati/pauli), [Dirac](/scienziati/dirac).

**Fonti.** [Physics Today, la storia di Stern e Gerlach](https://doi.org/10.1063/1.1650229), [Rauch e altri, rotazione dei neutroni, 1975](https://doi.org/10.1016/0375-9601%2875%2990798-7), [Momento magnetico dell'elettrone, 2023](https://link.aps.org/doi/10.1103/PhysRevLett.130.071801), [Nobel per la medicina 2003](https://www.nobelprize.org/prizes/medicine/2003/press-release/), [Nobel per la fisica 2007](https://www.nobelprize.org/prizes/physics/2007/press-release/), [Scanner Iseult a 11,7 T](https://healthcare-in-europe.com/en/news/11-7-tesla-first-images-world-most-powerful-mri-scanner.html), [Osservatorio di Parigi, Andromeda a 21 cm](https://observatoiredeparis.psl.eu/the-andromeda-galaxy-seen-as-never-at-the-21-cm.html?lang=en), [IBM, memorie MRAM](https://research.ibm.com/publications/advances-in-spin-transfer-torque-mram).`),
  ],
}
