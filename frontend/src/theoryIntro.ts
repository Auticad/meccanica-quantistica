import type { Today } from './theory.ts'

const r = String.raw

/** Seconda parte dell'introduzione di ogni laboratorio, con usi attuali e curiosità. Ogni dato recente ha la sua fonte. */
interface Intro { more: string; today: Today }

export const WAVES_INTRO: Intro = {
  more: r`

### Quanto conta la tensione

La velocità dipende da due sole cose: quanto la corda è tesa e quanto pesa ogni metro. Quadruplicare la tensione **raddoppia** la velocità e alza il suono di un'ottava. Sulla corda più grave di una chitarra le onde corrono a circa 107 metri al secondo: è la nota a deciderlo, perché 82 oscillazioni al secondo devono stare in 65 centimetri.

### Che cosa provare

- **Impulso:** guarda i due bordi. L'onda torna capovolta perché l'estremo è bloccato.
- **Sposta il punto di partenza:** cambia quali modi si accendono. Per questo una corda pizzicata vicino al ponte ha un suono più metallico.
- **Un modo solo:** la forma non viaggia, pulsa sul posto. È un'onda stazionaria, l'antenata dei livelli di energia.

### L'equivoco più comune

L'onda si sposta, la corda no. Ogni punto sale e scende: a viaggiare sono l'energia e la forma.`,
  today: {
    uses: [
      { name: 'Ecografia', text: r`Onde sonore di alcuni megahertz rimbalzano dove cambia il tessuto. Il tempo di ritorno dà la profondità, come l'eco dell'impulso sulla corda.` },
      { name: 'Cuffie che cancellano il rumore', text: r`Un microfono ascolta il rumore e l'altoparlante emette l'onda opposta. Le due si annullano: è la sovrapposizione al lavoro.` },
      { name: 'Terremoti ascoltati con la fibra', text: r`Un impulso laser percorre una fibra ottica e una piccola parte torna indietro da ogni punto. Se il terreno vibra la fibra si allunga di pochissimo e il segnale cambia. Un cavo per telecomunicazioni diventa così una fila di migliaia di sensori sismici.` },
      { name: 'Strumenti musicali', text: r`Il timbro è la ricetta dei modi: stessa nota, dosi diverse di armoniche.` },
    ],
    facts: [
      { name: 'Una lite di matematici', text: r`D'Alembert scrisse questa equazione nel 1747. Con Eulero e Daniel Bernoulli discusse per anni su quali forme iniziali fossero ammesse. La risposta arrivò con [Fourier](/scienziati/fourier).` },
      { name: 'La stessa equazione ovunque', text: r`Suono, luce nel vuoto e onde gravitazionali deboli la seguono tutte. Cambia solo che cosa oscilla.` },
    ],
    sources: r`Fonti: [EarthScope, sensori in fibra](https://www.earthscope.org/what-is/das/), [terremoti lungo i cavi di telecomunicazione, 2024](https://www.sciencedirect.com/science/article/abs/pii/S0098300424001080)`,
  },
}

export const LEVELS_INTRO: Intro = {
  more: r`

### Quanto conta la larghezza

L'energia va come $1/L^2$. Per un elettrone in una buca infinita larga 1 nm il primo livello è a 0,38 eV; a 2 nm scende a 0,09. Un granello di polvere chiuso in un millimetro ha gli stessi gradini, ma così fitti che nessuno strumento li distingue: per questo il mondo grande sembra continuo.

### Che cosa provare

- **Oscillatore:** i livelli sono equidistanti. È il caso più importante della fisica, perché vicino a un minimo quasi ogni potenziale gli somiglia.
- **Doppia buca:** i livelli si presentano a coppie vicinissime. L'elettrone sta in entrambe le buche, e la distanza tra i due livelli dice quanto in fretta passerebbe dall'una all'altra.
- **Formula libera:** scrivi un potenziale tuo.

### L'equivoco più comune

L'elettrone non «salta» da un gradino all'altro attraversando le energie intermedie. Mentre assorbe luce si trova in una sovrapposizione dei due stati, che passa con continuità dal primo al secondo.`,
  today: {
    uses: [
      { name: 'Schermi a punti quantici', text: r`Cristalli di pochi nanometri sono buche per elettroni: i più piccoli brillano di blu, i più grandi di rosso, **a parità di materiale**. Sono nei televisori e guidano i chirurghi a riconoscere tessuti malati.` },
      { name: 'LED e diodi laser', text: r`Strati di pochi nanometri intrappolano gli elettroni e fissano il colore della luce. Lo spessore è una manopola: vedi i [tipi di laser](/laser/tipi).` },
      { name: 'Orologi atomici', text: r`Due livelli di un atomo sono identici in ogni laboratorio dell'universo: sono il metronomo ideale.` },
      { name: 'Analisi chimica', text: r`Ogni molecola ha i suoi gradini, quindi assorbe colori precisi. Così si riconoscono sostanze a distanza, anche nell'atmosfera di altri pianeti.` },
    ],
    facts: [
      { name: 'Un Nobel per la grandezza', text: r`Il Nobel per la chimica 2023 è andato a Bawendi, Brus ed Ekimov per i punti quantici: particelle le cui proprietà dipendono dalla dimensione, oltre che dalla composizione.` },
      { name: 'Vetrate colorate', text: r`Ekimov cominciò studiando vetri colorati. Con la stessa sostanza, il cloruro di rame, il colore cambiava secondo la grandezza dei cristalli.` },
    ],
    sources: r`Fonte: [Nobel per la chimica 2023](https://www.nobelprize.org/prizes/chemistry/2023/press-release/)`,
  },
}

export const SLITS_INTRO: Intro = {
  more: r`

### Perché non si vede con le palline

Le frange si allontanano quando la lunghezza d'onda cresce. Un elettrone da 1 eV ha $\lambda = 1{,}2$ nm, abbastanza per fenditure di pochi nanometri. Una pallina ha una lunghezza d'onda molto più piccola di un nucleo: le frange esisterebbero, ma fitte oltre ogni misura.

### Che cosa provare

- **Avvicina le fenditure:** le frange si allargano. Più piccola è la causa, più grande è la figura.
- **Aumenta l'energia:** la lunghezza d'onda cala e le frange si stringono.
- **Chiudi una fenditura:** in alcuni punti gli arrivi **aumentano**.

### L'equivoco più comune

Non serve un osservatore cosciente per far sparire le frange. Basta che qualcosa, anche un atomo di passaggio, conservi traccia della strada.`,
  today: {
    uses: [
      { name: 'Cercare che cosa c’è sotto terra', text: r`Un interferometro divide in due l'onda di atomi in caduta e misura la gravità. Nel 2022 uno strumento di Birmingham ha individuato così un tunnel largo due metri sotto una strada.` },
      { name: 'Struttura dei cristalli', text: r`Un cristallo è una fenditura ripetuta miliardi di volte. Le figure di raggi X, elettroni e neutroni rivelano la posizione degli atomi, dalle leghe alle proteine.` },
      { name: 'Olografia elettronica', text: r`Far interferire due metà di un fascio di elettroni rende visibili i campi magnetici dentro un materiale.` },
      { name: 'Navigazione senza satelliti', text: r`La stessa interferenza tra atomi misura accelerazioni e rotazioni: è allo studio per navi e aerei quando il GPS non arriva.` },
    ],
    facts: [
      { name: 'Il più bello', text: r`Nel 2002 la rivista Physics World chiese ai lettori quale fosse l'esperimento più bello della fisica. Vinse la doppia fenditura con elettroni singoli.` },
      { name: 'Sempre più grande', text: r`Nel gennaio 2026 un gruppo di Vienna ha pubblicato l'interferenza di aggregati di oltre 7000 atomi di sodio, larghi circa 8 nanometri.` },
    ],
    sources: r`Fonti: [Nature, mappe di gravità, 2022](https://www.nature.com/articles/s41586-021-04315-3), [Università di Vienna, 2026](https://arndt.univie.ac.at/detailview-news/news/publication-in-nature-1/), [Physics World, l'esperimento più bello](https://physicsworld.com/a/the-double-slit-experiment/)`,
  },
}

export const HYDROGEN_INTRO: Intro = {
  more: r`

### Quanto è grande

Se il protone fosse una biglia di un centimetro di raggio, l'elettrone si troverebbe in media a quasi un chilometro. La dimensione cresce con $n^2$: con $n=5$ l'atomo è venticinque volte più largo.

### Che cosa provare

- **Taglia a metà** un 3s: dentro ci sono superfici dove l'elettrone non si trova mai. Il loro numero totale è sempre $n-1$.
- **Stesso $n$, forma diversa:** l'energia non cambia. È una particolarità dell'attrazione $1/r$, e sparisce negli atomi con più elettroni.
- **Confronta $l=0$ e $l=1$:** solo gli orbitali s hanno densità sul nucleo. Per questo sentono di più i suoi effetti.

### L'equivoco più comune

Non è un sistema solare in miniatura. In uno stato stazionario **nulla gira nel tempo**: la nuvola è ferma, e per questo l'atomo non irradia e non crolla.`,
  today: {
    uses: [
      { name: 'Mappe delle galassie', text: r`L'idrogeno freddo emette onde radio lunghe 21 cm quando si ribalta lo [spin](/fondamenti/fisica/spin). Con quella riga si misurano forma e rotazione delle galassie.` },
      { name: 'Risonanza magnetica', text: r`I nuclei di idrogeno dell'acqua fanno da piccole bussole: l'immagine medica è una mappa di dove si trovano e di come si comportano.` },
      { name: 'Costanti della fisica', text: r`Le righe dell'idrogeno si misurano con una precisione tale da ricavarne la costante di Rydberg e perfino il raggio del protone.` },
      { name: 'Chimica al calcolatore', text: r`Gli orbitali dell'idrogeno sono i mattoni con cui si costruiscono quelli di molecole e materiali.` },
    ],
    facts: [
      { name: 'Vedere i nodi', text: r`Nel 2013 un gruppo ad Amsterdam ha proiettato su un rivelatore gli elettroni strappati ad atomi di idrogeno in un campo elettrico. Gli anelli scuri dell'immagine corrispondono ai nodi della funzione d'onda.` },
      { name: 'L’anti-idrogeno', text: r`Al CERN si è misurata la stessa transizione, 1s–2s, in atomi fatti di antiprotone e positrone. Coincide con quella dell'idrogeno entro due parti su mille miliardi.` },
    ],
    sources: r`Fonti: [Physical Review Letters, nodi osservati, 2013](https://doi.org/10.1103/PhysRevLett.110.213001), [Nature, anti-idrogeno, 2018](https://www.nature.com/articles/s41586-018-0017-2), [Osservatorio di Parigi, Andromeda a 21 cm](https://observatoiredeparis.psl.eu/the-andromeda-galaxy-seen-as-never-at-the-21-cm.html?lang=en)`,
  },
}

export const ENERGY_INTRO: Intro = {
  more: r`

### Quanta energia c'è nella massa

Creare una coppia elettrone-positrone costa 1,022 MeV, mezzo milione di volte un legame chimico. All'inverso, un grammo di materia che incontra un grammo di antimateria libera $1{,}8\cdot10^{14}$ joule, quanto oltre quarantamila tonnellate di tritolo.

### Che cosa provare

- **Quantità di moto piccola:** la superficie è una parabola, quella di Schrödinger. La relatività si vede solo salendo.
- **Aumenta $p$:** la velocità si avvicina a $c$ ma non la raggiunge, l'energia invece cresce senza limite.
- **Massa zero:** la velocità è $c$ per qualunque energia.

### L'equivoco più comune

L'antimateria non ha massa negativa né cade verso l'alto. Ha stessa massa e carica opposta. La superficie inferiore è un modo di fare i conti: la particella che si osserva ha energia positiva.`,
  today: {
    uses: [
      { name: 'PET', text: r`Un farmaco con fluoro 18 emette positroni nel corpo. Ciascuno incontra un elettrone e i due diventano due fotoni da 511 keV in direzioni opposte: la massa di Dirac, letta da un rivelatore. Si vede quali tessuti consumano più zucchero.` },
      { name: 'Grafene', text: r`Lì gli elettroni seguono la versione senza massa dell'equazione, con una velocità trecento volte minore di $c$. È una palestra per la fisica relativistica su un tavolo.` },
      { name: 'Studio dei materiali', text: r`Un positrone si ferma volentieri nei vuoti lasciati da atomi mancanti. Misurando quanto sopravvive si contano i difetti di un metallo.` },
    ],
    facts: [
      { name: 'L’antimateria cade', text: r`Nel 2023 l'esperimento ALPHA-g del CERN ha lasciato liberi atomi di anti-idrogeno: cadono verso il basso, come la materia comune.` },
      { name: 'Positroni a colazione', text: r`Il potassio contiene una traccia di un isotopo radioattivo che, molto raramente, emette positroni. Una banana ne produce circa uno ogni una o due ore.` },
      { name: 'Prima la formula, poi la particella', text: r`Dirac propose l'antielettrone nel 1931. Anderson lo vide l'anno dopo, senza cercarlo, nei raggi cosmici.` },
    ],
    sources: r`Fonti: [ALPHA, Nature, 2023](https://www.nature.com/articles/s41586-023-06527-1), [traccianti al fluoro 18 per la PET](https://pmc.ncbi.nlm.nih.gov/articles/PMC3478111/), [Nobel 2010, grafene](https://www.nobelprize.org/prizes/physics/2010/press-release/)`,
  },
}

export const ZITTER_INTRO: Intro = {
  more: r`

### Quanto è piccolo

Il tremolio ha la scala della lunghezza di Compton dell'elettrone: centinaia di volte meno di un atomo, decine di volte più di un nucleo. In un secondo le oscillazioni sarebbero circa $2{,}5\cdot10^{20}$.

### Che cosa provare

- **Pacchetto stretto:** servono impulsi alti, quindi entrano molte energie negative e il tremolio è più ampio.
- **Pacchetto largo:** dura più a lungo, perché le componenti restano in accordo.
- **Solo energia positiva:** sparisce del tutto. È la prova che nasce dall'interferenza, non da un movimento nascosto.

### L'equivoco più comune

Spesso viene presentato come «l'elettrone che vibra alla velocità della luce». La posizione usata qui, però, non è la sola possibile: in una teoria completa, con creazione di coppie, un elettrone libero non trema.`,
  today: {
    uses: [
      { name: 'Simulatori quantistici', text: r`Uno ione di calcio guidato dal laser può obbedire a un'equazione uguale a quella di Dirac, con massa e velocità della luce a scelta. Si studia così in laboratorio ciò che nell'elettrone è inaccessibile.` },
      { name: 'Elettronica dello spin', text: r`In alcuni semiconduttori la velocità dell'elettrone dipende dallo spin, con una matematica simile. È uno dei modi studiati per comandare lo spin con un campo elettrico.` },
      { name: 'Cristalli per la luce', text: r`Anche nei cristalli fotonici, vicino ai punti in cui due bande si toccano, sono stati cercati e osservati effetti analoghi.` },
    ],
    facts: [
      { name: 'Un nome da Schrödinger', text: r`La parola tedesca significa «moto tremolante». Schrödinger la introdusse nel 1930, analizzando l'equazione di un collega.` },
      { name: 'La prima simulazione', text: r`Nel 2010 il gruppo di Innsbruck ha seguito il tremolio di uno ione e ha regolato la massa simulata: sparisce sia quando è nulla sia quando è molto grande.` },
    ],
    sources: r`Fonti: [Nature, simulazione dell'equazione di Dirac, 2010](https://www.nature.com/articles/nature08688), [EurekAlert, la particella simulata](https://www.eurekalert.org/news-releases/489493)`,
  },
}

export const KLEIN_INTRO: Intro = {
  more: r`

### Quanto deve essere ripido

Il campo necessario per un elettrone è di circa $1{,}3\cdot10^{18}$ volt al metro: miliardi di volte più di quello che fa scoccare un fulmine. Per questo il paradosso è rimasto a lungo un esercizio sulla carta.

### Che cosa provare

- **Porta $V_0$ da 0 a 7** lasciando il resto fermo: passa, si ferma, torna a passare.
- **Allarga la salita:** il passaggio di Klein si spegne in fretta, quello ordinario quasi non cambia.
- **Confronta con il [tunnel](/schrodinger/tunnel):** là una barriera più alta lascia sempre passare meno. Qui è il contrario.

### L'equivoco più comune

La particella non «sfonda» il gradino e non esce più di quanto sia entrato. Dall'altra parte viaggia uno stato che, visto da lontano, equivale a un'antiparticella che va in senso opposto.`,
  today: {
    uses: [
      { name: 'Transistor in grafene', text: r`Nel grafene gli elettroni che arrivano di fronte attraversano qualunque barriera. È ottimo per la conduzione e pessimo per gli interruttori: un transistor così non si spegne bene.` },
      { name: 'Ottica per elettroni', text: r`Lo stesso effetto permette lenti e guide per elettroni, che nel grafene si rifrangono come raggi di luce.` },
      { name: 'Laser ultraintensi', text: r`I [laser](/laser/impulsi) più potenti si avvicinano ai campi in cui il vuoto dovrebbe produrre coppie: è la stessa soglia che rende possibile il passaggio di Klein.` },
    ],
    facts: [
      { name: 'Dalla teoria al grafene', text: r`Nel 2006 Katsnelson, Novoselov e Geim proposero il grafene come banco di prova. Nel 2009 le frange di conduzione in una giunzione di grafene ne mostrarono la firma.` },
      { name: 'Anche con il suono', text: r`Nel 2020 è stato osservato in un cristallo per onde sonore: la trasmissione resta completa, comunque sia larga e alta la barriera.` },
    ],
    sources: r`Fonti: [Nature Physics, paradosso di Klein nel grafene, 2006](https://www.nature.com/articles/nphys384), [Nature Physics, giunzioni di grafene, 2009](https://www.nature.com/articles/nphys1198), [Science, cristalli per il suono, 2020](https://doi.org/10.1126/science.abe2011)`,
  },
}

export const FINE_INTRO: Intro = {
  more: r`

### Quanto è veloce l'elettrone

Nell'idrogeno si muove a circa l'1% della velocità della luce, e le correzioni sono di qualche parte su centomila. Nell'oro l'elettrone più interno supera la metà di $c$: la relatività non è più una correzione, decide le proprietà dell'elemento.

### Che cosa provare

- **Z da 1 a 92 con n fisso:** la separazione esplode, perché cresce come $Z^4$.
- **n da 2 a 4:** diminuisce, circa come $1/n^3$.
- **Guarda le coppie con lo stesso $j$:** restano sovrapposte. È la previsione di Dirac, smentita per poco dall'effetto Lamb.

### L'equivoco più comune

Non è «lo spin che si allinea» soltanto. Contano insieme l'aumento della massa con la velocità, l'interazione tra spin e orbita e un effetto che agisce solo sugli stati s. L'equazione di Dirac li contiene tutti e tre.`,
  today: {
    uses: [
      { name: 'Il colore dell’oro', text: r`La relatività abbassa l'orbitale 6s e alza i 5d. Il salto cade nel blu: l'oro lo assorbe e riflette il giallo. Senza, sarebbe argenteo.` },
      { name: 'La batteria dell’auto', text: r`Secondo un calcolo del 2011 circa l'80% della tensione di una batteria al piombo viene da effetti relativistici negli elettroni del piombo.` },
      { name: 'Lampade al sodio', text: r`La loro luce gialla è una riga doppia, 589,0 e 589,6 nm: struttura fine visibile a occhio con uno spettroscopio da scuola.` },
      { name: 'Il mercurio liquido', text: r`Gli elettroni esterni, più legati per effetto della relatività, si condividono poco. Gli atomi si attirano debolmente e il metallo fonde a −39 °C.` },
    ],
    facts: [
      { name: 'Il numero misterioso', text: r`La separazione è regolata da $\alpha\simeq1/137$, un numero senza unità di misura. Nessuna teoria sa ricavarlo.` },
      { name: 'Un muone messo alla prova', text: r`Il magnetismo del muone ha la stessa origine, e verifica la teoria oltre Dirac. Nel giugno 2025 il Fermilab ha pubblicato il risultato finale, con una precisione di 127 parti su un miliardo.` },
    ],
    sources: r`Fonti: [APS Physics, relatività nella batteria, 2011](https://physics.aps.org/story/v27/st2), [Royal Society of Chemistry, relatività e tavola periodica](https://edu.rsc.org/feature/is-relativity-creating-cracks-in-the-periodic-table/2000091.article), [Fermilab, muone, 2025](https://news.fnal.gov/2025/06/muon-g-2-most-precise-measurement-of-muon-magnetic-anomaly/)`,
  },
}

export const NOTATION_INTRO: Intro = {
  more: r`

### Perché conviene

Una funzione d'onda per 50 qubit avrebbe $2^{50}$ ampiezze: scriverle tutte occuperebbe circa 18 milioni di gigabyte. Con i ket una riga basta, perché la notazione dice **quale** stato è senza elencarne i numeri.

### Che cosa provare

- **<0|+>** dà un numero, **|0><+|** una matrice: gli stessi simboli in ordine diverso.
- **X|0>**: gli operatori agiscono da sinistra, e una catena si legge da destra.
- **Uno stato a due qubit:** se non si scrive come prodotto, è [entangled](/entanglement/correlazioni).

### L'equivoco più comune

Quello che sta dentro il ket è solo un'etichetta. $|2\rangle$ non è il doppio di $|1\rangle$, e $|0\rangle$ **non è il vettore nullo**: è uno stato come gli altri, di lunghezza 1.`,
  today: {
    uses: [
      { name: 'Programmare computer quantistici', text: r`Linguaggi come OpenQASM descrivono operazioni che, sulla carta, si scrivono in bra e ket. Ogni riga di codice è un operatore unitario.` },
      { name: 'Risonanza magnetica', text: r`La sfera porta il nome di Felix Bloch, che studiò il moto dello spin dei nuclei. Un impulso medico è una rotazione su quella sfera.` },
      { name: 'Chimica teorica', text: r`Energie e probabilità di transizione si scrivono come $\langle f|\hat O|i\rangle$ in ogni articolo, dalla fotosintesi ai laser.` },
    ],
    facts: [
      { name: 'Una parola spezzata', text: r`Dirac presentò la notazione nel 1939, in un articolo che comincia difendendo l'importanza dei buoni simboli. Divise *bracket*, parentesi, in *bra* e *ket*: la *c* si perse per strada.` },
      { name: 'Un Nobel per la sfera', text: r`Bloch e Purcell ebbero il Nobel nel 1952 per la risonanza nucleare, trent'anni prima che diventasse un esame medico.` },
    ],
    sources: r`Fonti: [Dirac, una nuova notazione, 1939](https://doi.org/10.1017/S0305004100021162), [Nobel per la fisica 1952](https://www.nobelprize.org/prizes/physics/1952/summary/), [OpenQASM](https://openqasm.com/)`,
  },
}

export const ENTANGLEMENT_INTRO: Intro = {
  more: r`

### Perché non sono due guanti

Se spedisci un guanto a testa, chi apre la scatola sa subito che cosa ha l'altro. Fin qui nessun mistero: ciascun guanto era già destro o sinistro. Con l'entanglement si può scegliere **quale domanda** fare, e la coppia risponde in accordo per ogni domanda, anche quando le risposte non potevano essere tutte scritte in anticipo. Lo dimostra il [test di Bell](/entanglement/bell).

### Che cosa provare

- **Ruota la direzione di Alice:** la freccia di Bob la segue, o si oppone, secondo lo stato di partenza.
- **Grado al 50%:** le due frecce tornano a crescere. Più i singoli sono definiti, meno sono legati.
- **Visibilità a 0,5:** l'entanglement c'è ancora, ma il test CHSH non lo vede più.

### L'equivoco più comune

Misurare un qubit non «invia un segnale» all'altro. Gli esiti sono casuali da entrambe le parti: l'accordo si scopre solo confrontandoli, e il confronto viaggia al massimo alla velocità della luce.`,
  today: {
    uses: [
      { name: 'Chiavi segrete', text: r`Due persone che condividono coppie entangled ottengono la stessa sequenza casuale. Chi intercetta rovina le correlazioni e si fa scoprire.` },
      { name: 'Satelliti', text: r`Nel 2017 il satellite cinese Micius ha distribuito fotoni entangled a due stazioni distanti 1203 chilometri. Nella fibra ci si fermava a un centinaio.` },
      { name: 'Computer quantistici', text: r`Senza entanglement un computer ordinario saprebbe imitarli con facilità. È anche l'ingrediente dei codici che correggono gli errori.` },
      { name: 'Misure più fini', text: r`Atomi e fotoni correlati riducono il rumore sotto il limite dei singoli: si usa per orologi e per le [onde gravitazionali](/fondamenti/fisica/indeterminazione).` },
    ],
    facts: [
      { name: 'Alle energie più alte', text: r`Nel 2024 l'esperimento ATLAS del CERN ha pubblicato su Nature l'osservazione dell'entanglement tra quark top: le particelle elementari più pesanti, che vivono meno di un miliardesimo di miliardesimo di secondo.` },
      { name: 'Il nome', text: r`Lo coniò Schrödinger nel 1935: *Verschränkung*, intreccio. Lo definì il tratto caratteristico della meccanica quantistica.` },
    ],
    sources: r`Fonti: [Science, Micius, 2017](https://doi.org/10.1126/science.aan3211), [CERN, ATLAS e i quark top, 2024](https://atlas.cern/Updates/Press-Statement/Top-Entanglement)`,
  },
}

export const BELL_INTRO: Intro = {
  more: r`

### Perché proprio 2

Immagina che ogni coppia porti scritte le risposte a tutte e quattro le domande possibili. Comunque le scriva, la combinazione vale +2 o −2. La media di numeri così non può superare 2. Trovare 2,8 significa che **quel foglietto non esiste**, o che le due parti si influenzano.

### Che cosa provare

- **Visibilità a 0,71:** il valore scende a 2. È la soglia che un laboratorio deve superare: sotto, il rumore nasconde tutto.
- **Tutti gli angoli uguali:** nessuna violazione. Serve scegliere direzioni intermedie.
- **Poche coppie:** la sorgente nascosta può sembrare sopra 2 per caso. Per convincere servono molti dati.

### L'equivoco più comune

Bell non ha dimostrato che «tutto è collegato» né che si possa comunicare a distanza. Ha mostrato che tre idee ragionevoli, insieme, contraddicono gli esperimenti.`,
  today: {
    uses: [
      { name: 'Numeri casuali certificati', text: r`Se il test è violato, gli esiti non potevano essere noti a nessuno. L'Università del Colorado e il NIST offrono un servizio pubblico, CURBy, che pubblica numeri casuali con questa garanzia.` },
      { name: 'Sicurezza senza fidarsi', text: r`Violare la disuguaglianza certifica un collegamento crittografico anche se gli apparecchi vengono da un fornitore sospetto. I primi esperimenti sono del 2022.` },
      { name: 'Collaudo dei dispositivi', text: r`Il valore di $S$ è un voto unico per dire quanto è buona una sorgente di coppie o un collegamento tra computer quantistici.` },
    ],
    facts: [
      { name: 'Centomila giocatori', text: r`Il 30 novembre 2016 circa 100 000 persone hanno giocato online producendo 97 milioni di scelte. Dodici laboratori in cinque continenti le hanno usate per decidere le misure: tutti hanno trovato la violazione.` },
      { name: 'Un lavoro della domenica', text: r`Bell si occupava di acceleratori al CERN. Ai fondamenti della meccanica quantistica dedicava il tempo libero.` },
    ],
    sources: r`Fonti: [Nobel 2022](https://www.nobelprize.org/prizes/physics/2022/press-release/), [Nature, il test con scelte umane, 2018](https://www.nature.com/articles/s41586-018-0085-3), [CURBy, numeri casuali](https://random.colorado.edu/)`,
  },
}

export const CIRCUITS_INTRO: Intro = {
  more: r`

### Quanto cresce

Ogni qubit in più raddoppia i numeri necessari a descrivere lo stato. Quattro ne chiedono 16, trenta un miliardo, cinquanta riempirebbero un centro dati. La crescita spiega perché simularli è difficile, **non** perché siano veloci: la velocità viene dall'interferenza, e solo per alcuni problemi.

### Che cosa provare

- **Coppia di Bell, un passo alla volta:** dopo la seconda porta le frecce dei singoli si annullano.
- **Teletrasporto:** lo stato arriva sul terzo qubit e sparisce dal primo. Nulla viene copiato, e servono due bit ordinari per completarlo.
- **Aggiungi una H due volte:** torna tutto come prima. Una porta casuale non saprebbe farlo.

### L'equivoco più comune

Non è un computer normale più veloce. Per scrivere, navigare o fare fogli di calcolo non dà alcun vantaggio.`,
  today: {
    uses: [
      { name: 'Chimica e materiali', text: r`Simulare molecole è l'uso più naturale: un sistema quantistico ne imita un altro. Oggi però i metodi ordinari reggono ancora la sfida, come racconta il capitolo sul [legame chimico](/fondamenti/chimica/legame).` },
      { name: 'Correzione degli errori', text: r`È il lavoro principale dei laboratori. Molti qubit fisici ne formano uno logico, più affidabile se gli errori di partenza sono sotto una soglia.` },
      { name: 'Accesso da casa', text: r`Diversi produttori permettono di eseguire piccoli circuiti su macchine vere, via Internet.` },
    ],
    facts: [
      { name: 'Sotto la soglia', text: r`Con il processore Willow, Google ha mostrato che ingrandendo il codice l'errore si dimezza a ogni passo. Il risultato è uscito su Nature: 101 qubit fisici per conservarne uno logico.` },
      { name: 'Il record del 2026', text: r`In ottobre 2026 Quantinuum ha annunciato operazioni logiche con circa cinque errori su un milione. È un dato dell'azienda.` },
      { name: 'Il più freddo', text: r`I processori superconduttori lavorano a circa un centesimo di grado sopra lo zero assoluto: molto meno dello spazio profondo, che è a 2,7.` },
    ],
    sources: r`Fonti: [Nature, correzione sotto la soglia](https://www.nature.com/articles/s41586-024-08449-y), [Quantinuum, ottobre 2026](https://www.nasdaq.com/press-release/quantinuum-breaks-error-correction-world-record-10x-validating-its-leading-path-fault)`,
  },
}

export const SHOR_INTRO: Intro = {
  more: r`

### Che cosa provare

- **Cambia base:** con alcune il periodo è pari e i fattori escono, con altre no. Prova il 15 con base 14.
- **Ripeti la misura:** ogni volta cade su un picco diverso. Il periodo emerge confrontandone alcuni.
- **Passa da 15 a 35:** il registro cresce, i picchi si moltiplicano e si stringono.

### L'equivoco più comune

L'algoritmo non rompe «tutta la crittografia». Colpisce RSA e curve ellittiche, usate per scambiare le chiavi e firmare. I cifrari come AES restano solidi: basta una chiave più lunga.`,
  today: {
    uses: [
      { name: 'La nuova crittografia', text: r`Nell'agosto 2024 il NIST ha pubblicato i primi tre standard pensati per resistere a questo algoritmo. Quello per scambiare le chiavi si chiama ML-KEM.` },
      { name: 'È già nel tuo browser', text: r`I principali browser lo usano senza avvisare. A settembre 2026 proteggeva circa il 70% del traffico tra visitatori e rete Cloudflare; a inizio 2024 era il 2%.` },
      { name: 'Dati con lunga vita', text: r`Cartelle cliniche e segreti industriali copiati oggi si potrebbero leggere tra anni. Per questo il cambio è cominciato prima della macchina.` },
    ],
    facts: [
      { name: 'La stima che scende', text: r`Per una chiave RSA da 2048 bit si parlava di 20 milioni di qubit nel 2019, di meno di un milione nel 2025. Nel 2026 due studi scendono a circa 10 000 atomi, con tempi molto lunghi, e a 22 593 qubit di un altro tipo in tre giorni. Sono progetti: quelle macchine non esistono.` },
      { name: 'Quindici', text: r`Nel 2001 il primo esperimento fattorizzò 15 in 3 × 5, con sette spin nucleari di una molecola.` },
    ],
    sources: r`Fonti: [arXiv, 10 000 atomi, 2026](https://arxiv.org/abs/2603.28627), [The Quantum Insider, stima di Alice & Bob, 2026](https://thequantuminsider.com/2026/10/29/alice-bob-22593-qubits-break-rsa-2048/), [NIST, i primi tre standard, 2024](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards), [stato della crittografia a fine 2026](https://random.too-many-machines.com/posts/post-quantum-2026/)`,
  },
}

export const MINKOWSKI_INTRO: Intro = {
  more: r`

### Quanto conta nella vita di tutti i giorni

A 130 km/h il tempo rallenta di meno di un centesimo di milionesimo di milionesimo. Al 10% della velocità della luce la differenza è mezzo punto percentuale, all'87% il tempo si dimezza. Il fattore $\gamma$ resta vicino a 1 a lungo, poi esplode.

### L'equivoco più comune

«Tutto è relativo» è quasi il contrario della teoria. Sono relativi durata, lunghezza e simultaneità; sono uguali per tutti la velocità della luce, l'intervallo e l'ordine tra causa ed effetto.`,
  today: {
    uses: [
      { name: 'Acceleratori', text: r`Nel Large Hadron Collider i protoni fanno 11 245 giri al secondo di un anello lungo 27 km, con $\gamma$ vicino a 7000. Senza la relatività non resterebbero in pista nemmeno per un giro.` },
      { name: 'Luce di sincrotrone', text: r`Elettroni quasi alla velocità della luce, deviati da magneti, emettono raggi X in un fascio strettissimo. Servono per studiare proteine, batterie e dipinti antichi.` },
      { name: 'Elettromagnetismo', text: r`Il magnetismo di un filo percorso da corrente è, in fondo, un effetto relativistico della forza elettrica: ogni motore è una prova quotidiana.` },
    ],
    facts: [
      { name: 'Che cosa si vedrebbe davvero', text: r`Un oggetto velocissimo in foto non apparirebbe schiacciato, ma **ruotato**: la luce delle parti lontane è partita prima. Terrell e Penrose lo calcolarono nel 1959. Nel 2025 un gruppo di Vienna l'ha riprodotto con impulsi laser e una macchina fotografica rapidissima.` },
      { name: 'Un maestro severo', text: r`[Minkowski](/scienziati/minkowski) era stato professore di Einstein e lo ricordava pigro. Nel 1908 fu lui a trasformare la teoria dell'allievo in geometria.` },
    ],
    sources: r`Fonti: [CERN, i numeri dell'LHC](https://home.cern/resources/faqs/facts-and-figures-about-lhc), [Communications Physics, l'effetto Terrell e Penrose, 2025](https://www.nature.com/articles/s42005-025-02003-6)`,
  },
}

export const CLOCKS_INTRO: Intro = {
  more: r`

### Che cosa provare

- **Gemelli all'80% di $c$:** il rapporto tra le età è 0,6, qualunque sia la distanza.
- **Muoni:** confronta quanti arrivano con quanti ne arriverebbero senza relatività. Non è una correzione, è la differenza tra vederli e non vederli.
- **Satelliti:** a bassa quota vince la velocità e l'orologio resta indietro; sopra circa 3200 km vince la gravità. In mezzo c'è una quota in cui i due effetti si compensano.

### L'equivoco più comune

Chi viaggia non si accorge di nulla. Il suo orologio batte un secondo al secondo, il cuore pure. La differenza compare solo al ritorno, **confrontando** i due orologi.`,
  today: {
    uses: [
      { name: 'GPS e telefoni', text: r`Ogni satellite ha un orologio corretto prima del lancio per l'effetto che vedi qui. Senza, la posizione peggiorerebbe di chilometri al giorno.` },
      { name: 'Misurare l’altezza con il tempo', text: r`Un orologio più in alto va più in fretta. Nel 2020 due orologi ottici, in cima e alla base della torre Skytree di Tokyo, hanno misurato l'effetto dei 450 metri di dislivello.` },
      { name: 'Il tempo della Luna', text: r`Lassù gli orologi avanzano di circa 56 milionesimi di secondo al giorno rispetto alla Terra. Il NIST ha proposto un tempo lunare, base per un futuro sistema di navigazione.` },
    ],
    facts: [
      { name: 'La differenza in un millimetro', text: r`Nel 2022 un gruppo in Colorado ha visto il tempo scorrere in modo diverso tra la cima e il fondo di una nuvola di atomi alta un millimetro.` },
      { name: 'Orologi in prima classe', text: r`Nel 1971 Hafele e Keating fecero il giro del mondo su aerei di linea con quattro orologi al cesio. Al ritorno le differenze, di decine e centinaia di miliardesimi di secondo, erano quelle previste.` },
    ],
    sources: r`Fonti: [Nature Photonics, gli orologi della Skytree, 2020](https://www.nature.com/articles/s41566-020-0619-8), [Nature, un millimetro, 2022](https://www.nature.com/articles/s41586-021-04349-7), [NIST, che ora è sulla Luna](https://www.nist.gov/news-events/news/2024/08/what-time-it-moon)`,
  },
}

export const ORBITS_INTRO: Intro = {
  more: r`

### Quanto è compatto

Un buco nero non è un aspirapolvere. Se il Sole diventasse di colpo un buco nero avrebbe un raggio di 3 chilometri, e la Terra continuerebbe a girargli attorno come adesso. Per la Terra il raggio sarebbe di 9 millimetri. Gli effetti strani compaiono solo **da vicino**.

### Che cosa provare

- **Abbassa il momento angolare** poco alla volta: l'orbita diventa una rosetta con sempre più petali, poi di colpo cade.
- **Un raggio di luce** con mira vicina alla soglia di 5,196: fa quasi un giro completo prima di fuggire. Da lì nasce l'anello delle immagini vere.

### L'equivoco più comune

Chi cade non si blocca sull'orizzonte. Lo vede così solo chi guarda da lontano, perché la luce impiega sempre di più a uscire. Per chi cade il tempo scorre normale e il passaggio non ha nulla di speciale.

Storia, fotografie, fusioni e radiazione di Hawking sono nella sezione [Buchi neri](/buchi-neri).`,
  today: {
    uses: [
      { name: 'Fotografare un buco nero', text: r`Nel 2019 otto radiotelescopi collegati, l'Event Horizon Telescope, hanno mostrato l'ombra di quello al centro della galassia M87: 6,5 miliardi di volte il Sole, a 55 milioni di anni luce.` },
      { name: 'Ascoltare le fusioni', text: r`Quando due buchi neri si uniscono lo spazio vibra. Gli [interferometri laser](/laser/applicazioni) ne hanno registrate a centinaia: è un nuovo modo di fare astronomia.` },
      { name: 'Mandare sonde lontano', text: r`Il calcolo delle rotte interplanetarie e il segnale che torna dalle sonde includono la curvatura prodotta dal Sole.` },
    ],
    facts: [
      { name: 'Hawking aveva ragione', text: r`Nel gennaio 2025 è arrivato il segnale più nitido mai ricevuto. L'analisi mostra che la superficie del buco nero finale è maggiore della somma delle due di partenza, come Hawking aveva previsto nel 1971.` },
      { name: 'Calcolato in trincea', text: r`[Schwarzschild](/scienziati/schwarzschild) trovò questa soluzione alla fine del 1915, mentre era soldato sul fronte orientale. Einstein non si aspettava che ne esistesse una esatta.` },
    ],
    sources: r`Fonti: [Event Horizon Telescope, 2019](https://eventhorizontelescope.org/press-release-april-10-2019-astronomers-capture-first-image-black-hole), [Università di Barcellona, il segnale GW250114](https://icc.ub.edu/news/ten-years-after-discovery-gravitational-waves-verify-stephen-hawkings-black-hole-area-theorem)`,
  },
}

export const TESTS_INTRO: Intro = {
  more: r`

### Che cosa provare

- **Allunga l'orbita:** con eccentricità 0,9 il pianeta passa vicinissimo al Sole e l'effetto si moltiplica.
- **Allontana il pianeta:** per la Terra restano meno di 4 secondi d'arco al secolo. Mercurio era l'unico candidato possibile con gli strumenti dell'Ottocento.
- **Allontana il raggio di luce** dal bordo del Sole: la deviazione cala in proporzione inversa alla distanza.

### L'equivoco più comune

Newton non è «sbagliato». È il limite della teoria di Einstein quando la gravità è debole e le velocità sono basse, ed è quello che si usa per costruire ponti e mandare razzi sulla Luna.`,
  today: {
    uses: [
      { name: 'Pesare la materia oscura', text: r`Una galassia piega la luce di quelle dietro. Dalla deformazione si ricava quanta massa c'è, anche quella che non brilla.` },
      { name: 'Telescopi naturali', text: r`Lo stesso effetto ingrandisce oggetti lontanissimi: si vedono galassie che nessuno specchio potrebbe raggiungere.` },
      { name: 'Trovare pianeti', text: r`Se una stella con un pianeta passa davanti a un'altra, la luce della seconda si accende per qualche ora in modo caratteristico.` },
    ],
    facts: [
      { name: 'Un anello perfetto, vicino a noi', text: r`Nel 2025 il telescopio Euclid ha rivelato un anello di Einstein completo in NGC 6505, galassia nota da oltre un secolo e a soli 590 milioni di anni luce. Nessuno l'aveva notato.` },
      { name: 'Il laboratorio migliore', text: r`Due pulsar che si girano attorno, osservate per sedici anni, confermano l'energia persa in onde gravitazionali entro circa una parte su diecimila.` },
      { name: 'Un articolo sul New York Times', text: r`Nel novembre 1919 il risultato dell'eclissi finì sui giornali di tutto il mondo e rese Einstein celebre in pochi giorni.` },
    ],
    sources: r`Fonti: [Open University, l'anello di Euclid, 2025](https://www.open.ac.uk/blogs/news/science-mct/euclid-mission-discovers-a-stunning-einstein-ring/), [Physical Review X, la doppia pulsar, 2021](https://doi.org/10.1103/PhysRevX.11.041050)`,
  },
}
