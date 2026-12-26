import { single, type ChapterData } from './types.ts'

const r = String.raw

export const LASER_B: ChapterData[] = [
  { id: 'impulsi', title: 'Impulsi', minutes: 15, summary: 'La stessa energia concentrata in un miliardesimo di secondo, poi in un milionesimo di miliardesimo. Così il laser è diventato la macchina fotografica più veloce che esista.', sections: [
    { title: 'Accumulare e liberare', parts: [
      { title: 'Q-switch', blocks: [r`
Si impedisce al laser di partire, per esempio bloccando la cavità, mentre la pompa continua a eccitare atomi. L'inversione sale molto oltre la soglia. Poi si apre la cavità di colpo: la luce cresce in pochi giri e porta via l'energia accumulata in un **impulso gigante** di alcuni nanosecondi.

Un Nd:YAG che emette 100 mJ in 5 ns ha una potenza di picco di **20 MW**, pur consumando in media come una lampadina. È la tecnica usata per rimuovere tatuaggi, misurare distanze e marcare metalli. La simulazione è nel capitolo sull'[inversione](/laser/inversione?par=4).`] }] },
    { title: 'Mettere d’accordo i modi', parts: [
      { title: 'Mode locking', blocks: [r`
In cavità oscillano $N$ frequenze equidistanti. Se le fasi sono casuali l'intensità è rumore. Se tutte valgono zero nello stesso istante, i campi si sommano:

$$E(t) \propto \frac{\sin(N\pi t/T)}{\sin(\pi t/T)}, \qquad T = \frac{2L}{c}$$

Una volta per giro nasce un picco con intensità $N$ volte la media, lungo circa $0{,}886\,T/N$. In pratica **un solo impulso rimbalza** tra gli specchi, e ne esce una copia a ogni passaggio.`, { lab: 'impulsi', title: 'Laboratorio: somma di modi' }] },
      { title: 'Come si ottiene', blocks: [{ cards: [{ name: 'Modulatore', text: 'Un otturatore ottico si apre una volta per giro: passa solo la luce che arriva in quel momento.' }, { name: 'Assorbitore saturabile', text: 'Un materiale che assorbe la luce debole e lascia passare quella forte. Il picco più alto perde meno e vince.' }, { name: 'Effetto Kerr', text: 'L’indice di rifrazione cresce con l’intensità, quindi un impulso forte si autofocalizza e passa meglio in un foro. Nel titanio-zaffiro dà impulsi sotto i 10 fs.' }] }] },
      { title: 'Durata e banda', blocks: [r`
Un impulso corto contiene per forza molti colori. Per un impulso gaussiano

$$\Delta t\,\Delta\nu \geq \frac{2\ln2}{\pi} \simeq 0{,}441$$

**Esempio.** Per 10 fs a 800 nm servono $\Delta\nu = 44$ THz, cioè $\Delta\lambda = \lambda^2\Delta\nu/c \simeq 94$ nm. È lo stesso teorema di Fourier dietro il principio di [indeterminazione](/fondamenti/fisica?apri=indeterminazione), applicato a tempo ed energia.

C'è un effetto collaterale prezioso. Lo spettro di un treno regolare di impulsi è un **pettine** di righe equidistanti e fisse: un righello per le frequenze ottiche. Vale il Nobel 2005 a Hänsch e Hall, e fa funzionare gli orologi ottici.`] }] },
    { title: 'Impulsi estremi', parts: [
      { title: 'Allungare per amplificare', blocks: [r`
Un impulso di pochi femtosecondi, se amplificato direttamente, distrugge l'amplificatore. Nel 1985 Donna Strickland e Gérard Mourou trovano la via d'uscita, premiata con il Nobel nel 2018.`, { figure: 'CpaScheme', caption: 'Amplificazione di impulsi allungati, CPA. L’area cresce solo nel secondo passaggio; nel terzo l’energia resta la stessa e la durata crolla.' }, r`
Un reticolo separa i colori e fa percorrere loro strade diverse: l'impulso si allunga migliaia di volte e la potenza di picco cala altrettanto. Si amplifica in sicurezza, poi un secondo reticolo rimette i colori in fila. Con questo metodo si superano i **petawatt**, milioni di miliardi di watt, per qualche decina di femtosecondi.

Lo stesso schema, in piccolo, taglia la cornea negli interventi agli occhi: l'impulso finisce prima che il calore si propaghi.`] },
      { title: 'Attosecondi', blocks: [r`
La luce visibile non può fare impulsi più corti di un suo periodo, circa 2 fs. Per andare oltre serve luce di frequenza più alta. Un impulso intenso su un gas strappa un elettrone dall'atomo, lo accelera e, quando il campo si inverte, lo fa **ricadere**. L'energia guadagnata esce come un lampo di ultravioletto o raggi X, con una energia massima di

$$E_{max} \simeq I_p+3{,}17\,U_p$$

dove $I_p$ è l'energia di ionizzazione e $U_p$ l'energia media di oscillazione dell'elettrone nel campo. Il primo passo è un [effetto tunnel](/schrodinger/tunnel).

Il Nobel 2023 è andato ad Agostini, Krausz e L'Huillier per questi metodi. Nel dicembre 2025 l'istituto ICFO di Barcellona ha annunciato un impulso di **19,2 attosecondi**: meno dell'unità atomica di tempo, 24,2 as, quella su cui si muove l'elettrone dell'idrogeno.`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Quanto spazio occupa un impulso di 10 fs?`, answer: r`$3\cdot10^8\cdot10^{-14} = 3$ µm: un ventesimo dello spessore di un capello.` },
      { level: 'Intermedio', ask: r`Un titanio-zaffiro ha una cavità di 1,5 m e potenza media di 1 W, con impulsi di 10 fs. Trova la frequenza degli impulsi, l'energia e la potenza di picco di ciascuno.`, answer: r`$c/2L = 100$ MHz. Energia $1/10^8 = 10$ nJ. Picco circa $10\cdot10^{-9}/10^{-14} = 1$ MW.` },
      { level: 'Avanzato', ask: r`Dimostra che la somma di $N$ modi in fase ha intensità di picco $N$ volte la media.`, answer: r`Con ampiezza $E_0$ per modo, al picco i campi si sommano: $I_{picco}\propto N^2E_0^2$. In media i termini incrociati si annullano, quindi $\langle I\rangle\propto NE_0^2$. Il rapporto è $N$.` }] }, r`
Fonti: [Nobel 2018](https://www.nobelprize.org/prizes/physics/2018/press-release/), [Nobel 2023](https://www.nobelprize.org/prizes/physics/2023/press-release/), [ICFO, 19,2 attosecondi](https://www.icfo.eu/news/2594/breaking-barriers-in-attoscience-with-the-shortest-light-pulse-ever-created/), [Paschotta, mode locking](https://www.rp-photonics.com/mode_locking.html).`),
  ] },

  { id: 'tipi', title: 'I tipi di laser', minutes: 12, summary: 'Cambia il mezzo attivo e cambia tutto: colore, potenza, dimensioni. Dal granello di semiconduttore in un telefono al palazzo che accende la fusione.', sections: [
    single('Panoramica', { figure: 'TypesMap', caption: 'Dove emettono i laser più comuni. La scala è logaritmica: il visibile è una fetta sottile.' }, { table: ['Laser', 'Mezzo e pompa', 'Lunghezza d’onda', 'Dove si trova'], rows: [
      ['Rubino', 'Cr³⁺ in Al₂O₃, lampada', '694 nm', 'storia, dermatologia'], ['Nd:YAG', 'Nd³⁺ in granato, diodi', '1064 nm', 'industria, medicina, ricerca'], ['Titanio-zaffiro', 'Ti³⁺ in Al₂O₃, laser verde', '650–1100 nm', 'impulsi ultracorti'], ['Fibra', 'Yb³⁺ o Er³⁺ in vetro, diodi', '1030–1080 e 1550 nm', 'taglio, telecomunicazioni'], ['Elio-neon', 'gas, scarica', '633 nm', 'allineamento, misure'], ['CO₂', 'gas, scarica', '9,4–10,6 µm', 'taglio, chirurgia, litografia'], ['Eccimeri', 'gas, scarica impulsata', '193, 248, 308 nm', 'chip, cornea'], ['Diodi', 'semiconduttore, corrente', '375 nm – 2 µm e oltre', 'ovunque'], ['Cascata quantica', 'semiconduttore a strati, corrente', '3–25 µm e terahertz', 'analisi di gas'], ['Elettroni liberi', 'fascio di elettroni in un ondulatore', 'dalle microonde ai raggi X', 'grandi laboratori']] }),
    { title: 'Stato solido', parts: [
      { title: 'Cristalli drogati', blocks: [r`
Pochi ioni di un metallo in un cristallo trasparente. Nel granato di ittrio e alluminio, **YAG**, circa un atomo di ittrio su cento è sostituito da neodimio. Gli elettroni che contano, nel guscio 4f, sono schermati da quelli esterni: sentono poco il cristallo e danno righe strette.

Nel **titanio-zaffiro** è l'opposto: l'elettrone è molto sensibile alle vibrazioni del reticolo, e la riga si allarga fino a coprire 400 nm. È poco adatto a un colore puro, perfetto per impulsi corti.`] },
      { title: 'Fibre', blocks: [r`
Il mezzo attivo è il nucleo di una fibra di vetro, lunga metri e larga micrometri. Il calore esce facilmente, perché la superficie è grande rispetto al volume, e la guida impone un fascio quasi perfetto. Una fibra all'itterbio dà molti kilowatt con $M^2$ vicino a 1 ed efficienza dalla presa elettrica di oltre il 30%: per questo ha preso il posto del CO₂ in gran parte del taglio dei metalli.

Quella all'erbio amplifica a 1550 nm, dove il vetro è più trasparente. Senza amplificatori all'erbio i cavi sottomarini non attraverserebbero gli oceani.`] }] },
    { title: 'Gas', parts: [
      { title: 'Elio-neon', blocks: [r`
La scarica eccita l'elio, che è abbondante e ha un livello di lunga vita a 20,61 eV. Il neon ne ha uno a 20,66 eV. Negli urti l'energia passa da uno all'altro e la piccola differenza viene dall'agitazione termica. Il neon si trova così con un livello alto pieno e quello più basso vuoto: inversione. Il guadagno è di pochi percento al metro e la potenza di qualche milliwatt, ma la purezza è ottima.`] },
      { title: 'Anidride carbonica ed eccimeri', blocks: [r`
**CO₂.** Qui non saltano gli elettroni: cambia il modo in cui la molecola **vibra**. L'energia in gioco è piccola, 0,12 eV, e l'azoto aggiunto al gas la trasferisce con efficienza. Rende il 10–20% e supera facilmente il kilowatt.

**Eccimeri.** Argon e fluoro non formano molecole stabili, tranne quando sono eccitati. Emesso il fotone, la molecola si rompe: il livello basso **non esiste**, quindi l'inversione è automatica. A 193 nm rimodella la cornea e ha stampato i chip per un ventennio.`] }] },
    { title: 'Semiconduttori', parts: [
      { title: 'Il diodo laser', blocks: [{ photo: 'diodo', caption: 'Un diodo laser accordabile della NASA accanto alla cruna di un ago. È pensato per misurare gas, anche su altri pianeti.' }, r`
In una giunzione percorsa da corrente elettroni e lacune si incontrano ed emettono luce. Finché la corrente è bassa è un LED. Oltre soglia, nella zona sottile dove sono confinati, ci sono più elettroni in banda di conduzione che posti liberi in quella di valenza: è l'equivalente dell'inversione. Le facce del cristallo tagliate fanno da specchi.

Il guadagno è enorme, migliaia di volte quello dell'elio-neon, e la cavità può essere di un decimo di millimetro. Le **eterostrutture**, strati di semiconduttori diversi che intrappolano elettroni e luce, sono valse il Nobel 2000 ad Alfërov e Kroemer.

**VCSEL.** Emettono dalla superficie invece che dal bordo. Se ne fanno a migliaia su un solo wafer: sono nel riconoscimento del volto dei telefoni e nei collegamenti dei centri dati.`] },
      { title: 'Cascata quantica', blocks: [r`
Il colore di un diodo dipende dal materiale. In un laser a cascata quantica dipende dallo **spessore** degli strati: ogni strato di pochi nanometri è una [buca di potenziale](/schrodinger/livelli) e la luce nasce dal salto tra due suoi livelli. Lo stesso elettrone scende poi nella buca successiva ed emette ancora, decine di volte. È la meccanica quantistica dei primi esercizi trasformata in prodotto. Fu realizzato ai Bell Labs nel 1994 dal gruppo di Federico Capasso.`] }] },
    single('Elettroni liberi', r`
Qui gli atomi non ci sono. Un fascio di elettroni quasi alla velocità della luce attraversa magneti alternati, che lo fanno serpeggiare. La lunghezza d'onda emessa è

$$\lambda = \frac{\lambda_u}{2\gamma^2}\left(1+\frac{K^2}{2}\right)$$

$\lambda_u$ è il periodo dei magneti, $\gamma$ il [fattore di Lorentz](/relativita/spaziotempo) e $K$ un numero vicino a 1 che ne misura l'intensità. La relatività accorcia centimetri fino a decimi di nanometro: con $\lambda_u = 3$ cm, $K = 1$ ed elettroni da 14 GeV si ottengono **0,03 nm**, raggi X duri. La luce prodotta raggruppa gli elettroni in pacchetti, che emettono in fase e si amplificano da soli. Servono a filmare le reazioni chimiche.`),
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Qual è l'energia di un fotone da 10,6 µm? Confrontala con l'agitazione termica a 300 K, 0,026 eV.`, answer: r`$1{,}24/10{,}6 = 0{,}117$ eV, circa 4,5 volte $kT$. Il livello basso non è del tutto vuoto a temperatura ambiente: per questo i laser a CO₂ vanno raffreddati.` },
      { level: 'Intermedio', ask: r`Un laser a cascata usa la transizione tra secondo e primo livello di una buca infinita di GaAs, $m = 0{,}067\,m_e$. Quale larghezza serve per 10 µm?`, answer: r`Serve $E_2-E_1 = 3E_1 = 0{,}124$ eV, quindi $E_1 = 0{,}0413$ eV. Per un elettrone libero in 1 nm $E_1 = 0{,}376$ eV; con la massa efficace 5,61 eV. Allora $L = \sqrt{5{,}61/0{,}0413} \simeq 11{,}7$ nm. Con barriere finite viene più stretta.` },
      { level: 'Avanzato', ask: r`Verifica il risultato di 0,03 nm per il laser a elettroni liberi.`, answer: r`$\gamma = 14\cdot10^9/511\,000 = 27\,400$. $\lambda = \frac{0{,}03}{2\cdot7{,}51\cdot10^8}\cdot1{,}5 = 3{,}0\cdot10^{-11}$ m.` }] }, r`
Fonti: [Paschotta, tipi di laser](https://www.rp-photonics.com/lasers.html), [Nobel 2000](https://www.nobelprize.org/prizes/physics/2000/press-release/), [Faist e Capasso, Quantum Cascade Laser, 1994](https://doi.org/10.1126/science.264.5158.553).`),
  ] },

  { id: 'non-lineare', title: 'Ottica non lineare', minutes: 11, summary: 'Con luce abbastanza intensa i materiali rispondono in modo nuovo: due fotoni rossi diventano uno blu, un fotone si divide in due.', sections: [
    { title: 'Quando la luce cambia colore', parts: [
      { title: 'La risposta del materiale', blocks: [r`
Il campo elettrico della luce sposta gli elettroni di un materiale, che oscillano e riemettono. Con luce normale lo spostamento è proporzionale al campo, e la frequenza non cambia. Con un laser contano anche i termini successivi:

$$P = \varepsilon_0\left(\chi^{(1)}E+\chi^{(2)}E^2+\chi^{(3)}E^3+\dots\right)$$

Con $E = E_0\cos\omega t$ il secondo termine dà $E^2 = \tfrac{E_0^2}{2}(1+\cos2\omega t)$: una parte oscilla a **frequenza doppia**. È la **seconda armonica**, osservata nel 1961, un anno dopo il primo laser.

Nei fotoni: due fotoni $\hbar\omega$ scompaiono e ne nasce uno $2\hbar\omega$. L'energia si conserva.

**Un vincolo di simmetria.** Se il cristallo è uguale a sé stesso visto allo specchio rispetto a un punto, $\chi^{(2)} = 0$. Vetro, gas e liquidi non raddoppiano; servono cristalli come KTP, BBO o niobato di litio.`] },
      { title: 'Il puntatore verde', blocks: [{ figure: 'Harmonic', caption: 'Dentro un puntatore verde comune ci sono tre lunghezze d’onda. Quella che vedi è l’ultima.' }, r`
**Un avvertimento pratico.** Nei puntatori economici il filtro che ferma l'infrarosso a volte manca. La luce a 808 e 1064 nm esce insieme al verde: non si vede, non fa chiudere le palpebre e può essere più intensa del verde.`] }] },
    { title: 'L’accordo di fase', parts: [
      { title: 'Il problema', blocks: [r`
La luce raddoppiata nasce in ogni punto del cristallo, ma i due colori viaggiano a velocità diverse perché l'indice di rifrazione dipende dalla frequenza. Dopo una **lunghezza di coerenza**

$$L_c = \frac{\lambda}{4\,(n_{2\omega}-n_\omega)}$$

la luce nuova è fuori fase con quella già presente e la cancella. Con una differenza d'indice di 0,02 a 1064 nm, $L_c = 13$ µm. La potenza lungo il cristallo va come

$$P_{2\omega} \propto P_\omega^2\,L^2\left(\frac{\sin(\Delta k\,L/2)}{\Delta k\,L/2}\right)^2$$`] },
      { title: 'Le soluzioni', blocks: [r`
- **Birifrangenza.** Alcuni cristalli hanno due indici, uno per ogni polarizzazione. Scegliendo l'angolo si fa coincidere $n_{2\omega}$ di una con $n_\omega$ dell'altra.
- **Polarizzazione periodica.** Si inverte l'orientamento del cristallo ogni $L_c$: quando la luce sta per cancellarsi, il segno cambia e torna a sommarsi.`, { lab: 'armonica', title: 'Prova: con e senza accordo di fase' }] }] },
    { title: 'Altri effetti', parts: [{ title: 'Una piccola mappa', blocks: [{ cards: [
      { name: 'Dividere un fotone', text: 'È il processo inverso: un fotone ne genera due, con energie che sommano alla sua. In cavità dà laser accordabili, gli oscillatori parametrici. Un fotone alla volta produce coppie **entangled**: sono quelle usate in molti [test di Bell](/entanglement/bell).' },
      { name: 'Effetto Kerr', text: 'L’indice cresce con l’intensità. Un fascio forte si focalizza da solo, e un impulso allarga il proprio spettro: è il supercontinuo, luce bianca con la direzionalità di un laser.' },
      { name: 'Assorbire due fotoni', text: 'Avviene solo dove la luce è intensissima, cioè nel fuoco. Permette microscopi che vedono in profondità nei tessuti e stampe 3D con dettagli sotto il micrometro.' },
      { name: 'Luce compressa', text: 'Un cristallo non lineare può ridurre il rumore quantistico in una grandezza aumentandolo in un’altra. LIGO la usa per ascoltare più lontano.' }] }] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Un laser da 1064 nm viene raddoppiato, poi il risultato si somma con un altro fotone a 1064 nm. Che lunghezza d'onda si ottiene?`, answer: r`Le energie si sommano: $1/\lambda = 1/532+1/1064 = 3/1064$, quindi 355 nm. È la terza armonica, usata dalla National Ignition Facility.` },
      { level: 'Intermedio', ask: r`Se la potenza in ingresso raddoppia, di quanto cresce la seconda armonica? E se si dimezza il raggio del fascio a parità di potenza?`, answer: r`La seconda armonica dipende dal quadrato dell'intensità. Con potenza doppia cresce di quattro volte. Con raggio dimezzato l'intensità è quattro volte maggiore e l'area un quarto: la potenza prodotta cresce di $16/4 = 4$ volte, finché il fascio resta stretto lungo tutto il cristallo.` },
      { level: 'Avanzato', ask: r`Dimostra che in un mezzo con centro di simmetria $\chi^{(2)} = 0$.`, answer: r`Invertendo tutti gli assi, $P\to-P$ ed $E\to-E$, ma il mezzo resta lo stesso e quindi $\chi^{(2)}$ non cambia. Il termine quadratico dà $-P = \varepsilon_0\chi^{(2)}(-E)^2 = \varepsilon_0\chi^{(2)}E^2 = P$. L'unica soluzione è $P = 0$.` }] }, r`
Fonti: [Franken e altri, 1961](https://doi.org/10.1103/PhysRevLett.7.118), [Paschotta, accordo di fase](https://www.rp-photonics.com/phase_matching.html).`),
  ] },

  { id: 'applicazioni', title: 'Applicazioni', minutes: 14, summary: 'Il laser è nella rete che porta questa pagina, nel chip che la mostra e nello strumento che ha sentito fondersi due buchi neri.', sections: [
    { title: 'Informazione', parts: [
      { title: 'Fibre ottiche', blocks: [r`
Un diodo laser si accende e si spegne miliardi di volte al secondo dentro una fibra di vetro. Decine di colori viaggiano insieme senza disturbarsi. Nelle fibre migliori la luce perde 0,14 decibel per chilometro: dopo 21 km ne resta metà.

Quel valore era quasi fermo da quarant'anni. Nel settembre 2025 un gruppo dell'Università di Southampton e di Microsoft ha pubblicato una fibra **cava**, in cui la luce viaggia nell'aria, con **0,091 decibel per chilometro**: metà della luce arriva a 33 km, e più in fretta, perché nell'aria va una volta e mezza più veloce che nel vetro.`] },
      { title: 'Fabbricare chip', blocks: [r`
I transistor più piccoli si stampano con luce ultravioletta estrema a 13,5 nm, che nessuna lampada e nessun laser comune produce. Si procede così: un laser a CO₂ colpisce una gocciolina di stagno fuso larga circa 25 µm, prima per appiattirla, poi per trasformarla in plasma. Il plasma emette a 13,5 nm. Si ripete **50 000 volte al secondo**.`] }] },
    { title: 'Misurare', parts: [
      { title: 'Distanze', blocks: [r`
Un impulso va e torna: in un nanosecondo la luce copre 30 cm, cioè 15 cm di distanza. È il principio del **LIDAR** su auto, droni e satelliti. Puntando i riflettori lasciati dagli astronauti si misura la distanza della Luna: si allontana di **3,8 cm all'anno**.`] },
      { title: 'Onde gravitazionali', blocks: [{ photo: 'ligo', caption: 'LIGO a Hanford, nello stato di Washington: due bracci ad angolo retto lunghi 4 km.' }, r`
LIGO è un [interferometro](/approfondimenti/esperimenti?apri=michelson) con bracci di 4 km. Un laser a 1064 nm entra in cavità in cui rimbalza quasi trecento volte: il percorso effettivo supera i mille chilometri. Un'onda gravitazionale allunga un braccio e accorcia l'altro di meno di un millesimo del diametro di un protone, e la luce ricombinata cambia intensità.`] },
      { title: 'Il tempo', blocks: [r`
Un orologio ottico confronta un laser finissimo con una transizione atomica. A luglio 2025 il NIST ha annunciato il più accurato mai costruito, con uno ione di alluminio: è affidabile fino alla **diciannovesima cifra decimale**. A quel livello due orologi con un centimetro di dislivello segnano tempi diversi, come prevede la [relatività generale](/relativita/orologi).`] }] },
    { title: 'Intervenire sulla materia', parts: [
      { title: 'Medicina e industria', blocks: [{ cards: [
        { name: 'Occhio', text: 'Impulsi a femtosecondi ritagliano un lembo della cornea; un laser a 193 nm ne rimodella la curvatura asportando meno di un micrometro per colpo.' },
        { name: 'Chirurgia', text: 'Il colore decide il bersaglio. L’acqua assorbe fortemente a 10,6 µm: taglio superficiale. L’emoglobina assorbe il verde: si chiudono i vasi. A 1064 nm la luce penetra di più.' },
        { name: 'Taglio e saldatura', text: 'Qualche kilowatt in un punto di un decimo di millimetro fonde l’acciaio. Un getto di gas soffia via il metallo.' },
        { name: 'Stampa 3D in metallo', text: 'Un laser fonde strati di polvere spessi come un foglio di carta. Si ottengono forme impossibili da fresare, come canali di raffreddamento interni.' }] }] },
      { title: 'Raffreddare con la luce', blocks: [r`
Sembra un controsenso, ma un laser può raffreddare. Si sceglie una frequenza appena **sotto** quella che l'atomo assorbe. Un atomo che va incontro al fascio la vede più alta, per effetto Doppler, e assorbe: ogni fotone gli dà una piccola spinta all'indietro. Poi riemette in direzione casuale. Con sei fasci, uno per verso, l'atomo rallenta ovunque vada. Il limite è

$$k\,T_D = \frac{\hbar\Gamma}{2}$$

con $\Gamma$ larghezza della transizione. Per il rubidio sono 146 milionesimi di grado sopra lo zero assoluto. Altre tecniche scendono sotto il milionesimo, fino ai condensati di [Bose](/scienziati/bose) ed Einstein. Il capitolo [Raffreddare gli atomi](/laser/raffreddamento) lo spiega passo per passo, con una simulazione.`] },
      { title: 'La fusione', blocks: [{ photo: 'nif', caption: 'Preamplificatori della National Ignition Facility, in California.' }, r`
192 fasci entrano in un cilindretto d'oro grande come una gomma da matita. Le pareti emettono raggi X, che comprimono una pallina di deuterio e trizio. Il 5 dicembre 2022 per la prima volta la fusione ha reso più energia di quella portata dalla luce: 3,15 MJ contro 2,05. Il 7 aprile 2025 si è arrivati a **8,6 MJ con 2,08**, quattro volte tanto.

**Che cosa non significa.** Il conto riguarda la luce che colpisce il bersaglio. Per produrla l'impianto preleva dalla rete circa 300 MJ. È un risultato di fisica, non ancora una centrale.`] }] },
    single('In cielo', { photo: 'stella', caption: 'Un laser dell’Osservatorio europeo australe, sul monte Paranal in Cile, punta verso il centro della Via Lattea.' }, r`
Il raggio giallo a 589 nm eccita atomi di sodio a circa 90 km di quota e crea una **stella artificiale**. L'atmosfera la fa tremolare come quelle vere. Un computer misura il tremolio e deforma uno specchio centinaia di volte al secondo per annullarlo. Così un telescopio a terra può vedere dettagli più fini di uno in orbita. È la tecnica che ha permesso di seguire le stelle attorno al buco nero al centro della galassia.`),
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Un LIDAR riceve l'eco dopo 400 ns. Quanto è lontano l'ostacolo?`, answer: r`$d = ct/2 = 3\cdot10^8\cdot4\cdot10^{-7}/2 = 60$ m.` },
      { level: 'Intermedio', ask: r`Quanta luce resta dopo 100 km con 0,14 e con 0,091 dB/km?`, answer: r`$10^{-14/10} = 4\%$ e $10^{-9{,}1/10} = 12\%$: tre volte tanto, quindi si possono distanziare di più gli amplificatori.` },
      { level: 'Avanzato', ask: r`Calcola la temperatura Doppler del rubidio, con vita del livello eccitato di 26,2 ns.`, answer: r`$\Gamma = 1/\tau = 3{,}82\cdot10^7$ s⁻¹. $T_D = \hbar\Gamma/2k = 1{,}055\cdot10^{-34}\cdot3{,}82\cdot10^7/(2\cdot1{,}381\cdot10^{-23}) \simeq 146$ µK.` }] }, r`
Fonti: [Nature Photonics 2025, fibra cava](https://pmc.ncbi.nlm.nih.gov/articles/PMC12586140), [ASML, luce ultravioletta estrema](https://www.asml.com/en/technology/lithography-principles/light-and-lasers), [NASA, distanza della Luna](https://www.nasa.gov/missions/lro/laser-beams-reflected-between-earth-and-moon-boost-science/), [LIGO, il laser](https://www.ligo.caltech.edu/page/laser) e [l'interferometro](https://www.ligo.caltech.edu/page/ligos-ifo), [NIST, orologio ad alluminio](https://www.nist.gov/node/1886246), [National Ignition Facility](https://lasers.llnl.gov/science/pursuit-of-ignition).`),
  ] },

  { id: 'sicurezza', title: 'Sicurezza', minutes: 8, summary: 'Un milliwatt di laser sulla retina è più intenso del Sole. Le classi servono a sapere che cosa si ha in mano.', sections: [
    { title: 'Perché l’occhio è vulnerabile', parts: [{ title: 'L’occhio concentra la luce', blocks: [{ figure: 'Eye', caption: 'Un fascio parallelo finisce in un punto di 10–20 µm sulla retina.' }, r`
Dalla pupilla alla retina l'intensità aumenta di circa **centomila volte**. Un puntatore da 1 mW, con una pupilla di pochi millimetri, produce sulla retina un'intensità maggiore di quella del Sole guardato direttamente.

- **400–1400 nm: arriva alla retina.** Il danno è permanente e può essere indolore. Tra 700 e 1400 nm la luce non si vede: le palpebre non si chiudono e si è colpiti senza accorgersene.
- **Oltre 1400 nm e sotto 400 nm: si ferma prima.** Danneggia cornea e cristallino. Le lunghezze d'onda oltre 1400 nm sono dette «sicure per gli occhi»: è un termine relativo, a potenza alta bruciano la cornea.`] }] },
    single('Le classi', { table: ['Classe', 'Potenza, luce visibile continua', 'Rischio', 'Esempi'], rows: [['1', 'molto bassa, o fascio chiuso', 'nessuno nell’uso normale', 'lettore di dischi, stampante'], ['2', 'fino a 1 mW', 'protegge il riflesso delle palpebre, 0,25 s', 'lettore di codici a barre'], ['3R', 'fino a 5 mW', 'basso, ma non fissare il fascio', 'alcuni puntatori'], ['3B', 'fino a 500 mW', 'danno immediato con fascio diretto o riflesso', 'laboratori, spettacoli'], ['4', 'oltre 500 mW', 'pericolosa anche la luce diffusa; ustioni e incendi', 'taglio, chirurgia, ricerca']], caption: 'La M in 1M e 2M avverte: con una lente o un binocolo il fascio diventa pericoloso.' }, { title: 'Potenza dichiarata e reale', note: 'I puntatori venduti in rete spesso superano di molto la potenza scritta sull’etichetta. Un puntatore che accende un fiammifero è di classe 4. Puntare un laser verso aerei o veicoli è vietato: può abbagliare chi guida.' }),
    { title: 'Proteggersi', parts: [
      { title: 'Le regole', blocks: [r`
1. Chiudere il fascio dove possibile, e terminarlo su un assorbitore.
2. Tenerlo a un'altezza diversa da quella degli occhi, seduti e in piedi.
3. Togliere orologi e anelli: i riflessi sono la causa più comune di incidente.
4. Allineare a potenza minima.
5. Usare occhiali **adatti a quella lunghezza d'onda**. Quelli per il verde non fermano l'infrarosso.

L'attenuazione si misura in **densità ottica**: $OD = \log_{10}(P_{prima}/P_{dopo})$. OD 3 lascia passare un millesimo, OD 6 un milionesimo.`, { lab: 'esposizione', title: 'Calcolatore: ordini di grandezza' }] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Occhiali con OD 4 davanti a un fascio da 2 W. Quanto passa?`, answer: r`$2/10^4 = 0{,}2$ mW, sotto il limite della classe 2 se la luce è visibile.` },
      { level: 'Intermedio', ask: r`Confronta sulla retina un puntatore da 1 mW, con immagine di 20 µm di diametro, e il Sole: 1000 W/m², pupilla di 2 mm, immagine di 160 µm.`, answer: r`Laser: $10^{-3}/(\pi\cdot10^{-10}) \simeq 3{,}2\cdot10^6$ W/m². Sole: entrano $1000\cdot\pi\cdot10^{-6} = 3{,}1$ mW su $\pi(80\cdot10^{-6})^2 = 2{,}0\cdot10^{-8}$ m², cioè $1{,}6\cdot10^5$ W/m². Il puntatore è venti volte più intenso, su un punto molto più piccolo.` }] }, r`
Fonti: [Lawrence Berkeley National Laboratory, classi dei laser](https://ehs.lbl.gov/resource/laser-classification-explanation/), [Harvard, sicurezza laser](https://www.ehs.harvard.edu/node/7565). La norma di riferimento in Europa è la EN 60825-1.`),
  ] },

  { id: 'problemi', title: 'Problemi e quiz', minutes: 0, summary: 'Problemi che uniscono più capitoli, poi il quiz.', sections: [
    single('Problemi', { exercises: [
      { level: 'Intermedio', ask: r`**Progetta un elio-neon.** Tubo di 25 cm con guadagno 0,08 m⁻¹, uno specchio al 100%, altre perdite 0,5% per giro. Quale riflettività minima deve avere lo specchio di uscita? E per avere il laser al doppio della soglia?`, answer: r`Guadagno per giro: $2\cdot0{,}08\cdot0{,}25 = 0{,}04$. Alla soglia $-\ln R+0{,}005 = 0{,}04$, quindi $R = e^{-0{,}035} = 96{,}6\%$. Al doppio della soglia le perdite devono essere metà: $-\ln R = 0{,}015$ e $R = 98{,}5\%$.` },
      { level: 'Intermedio', ask: r`**Verso la Luna.** Un laser a 532 nm manda impulsi da 100 mJ. L'atmosfera allarga il fascio fino a un raggio di 1 km sulla Luna. Quanti fotoni colpiscono un riflettore di 0,3 m²?`, answer: r`Fotoni per impulso: $0{,}1/3{,}73\cdot10^{-19} = 2{,}7\cdot10^{17}$. Frazione sul riflettore: $0{,}3/(\pi\cdot10^6) \simeq 9{,}5\cdot10^{-8}$. Arrivano circa $2{,}6\cdot10^{10}$ fotoni. Al ritorno il fascio si allarga di nuovo e un telescopio ne raccoglie pochi per impulso.` },
      { level: 'Avanzato', ask: r`**Q-switch completo.** Un Nd:YAG, $\tau = 230$ µs, ha una cavità di 30 cm con specchi al 100% e al 50%. L'inversione parte da 4 volte la soglia. Trova vita del fotone, frazione di energia estratta e durata approssimativa dell'impulso.`, answer: r`$\tau_c = 2\cdot0{,}3/(3\cdot10^8\cdot0{,}693) = 2{,}9$ ns. L'inversione finale soddisfa $r-x_f = \ln(r/x_f)$: con $r = 4$ si trova $x_f \simeq 0{,}08$, quindi si estrae il 98%. In unità ridotte l'energia è proporzionale a $r-x_f = 3{,}92$ e il picco a $r-1-\ln r = 1{,}61$: la durata è circa $\tau_c\cdot3{,}92/1{,}61 \simeq 7$ ns. Controllalo nel [laboratorio](/laser/inversione?par=4).` },
      { level: 'Avanzato', ask: r`**Dal modo al fuoco.** Un risonatore piano-concavo ha $L = 40$ cm e $R = 80$ cm, a 1064 nm. Trova la vita e il raggio nel fuoco di una lente da 5 cm posta a 1 m dallo specchio piano.`, answer: r`Con uno specchio piano $z_R = \sqrt{L(R-L)} = 0{,}40$ m e la vita è sullo specchio piano: $w_0 = \sqrt{\lambda z_R/\pi} = 0{,}37$ mm. Dopo la lente il raggio è moltiplicato per $f/\sqrt{(d-f)^2+z_R^2} = 0{,}05/\sqrt{0{,}95^2+0{,}40^2} = 0{,}0485$: circa 18 µm.` },
      { level: 'Avanzato', ask: r`**Il limite della riga.** Di quanto si riduce la larghezza di Schawlow e Townes se la cavità è dieci volte più lunga e le perdite per giro dieci volte minori?`, answer: r`$\tau_c$ cresce di 100 volte e la riga va come $1/\tau_c^2$: diecimila volte più stretta. È la strategia dei laser per orologi atomici.` }] }),
    single('Quiz', r`
Le 24 domande sui laser sono nel [quiz dell'app](/approfondimenti/quiz), area «Laser», con spiegazione e collegamento al capitolo.`),
  ] },
]
