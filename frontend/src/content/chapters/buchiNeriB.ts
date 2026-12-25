import { single, type ChapterData } from './types.ts'

const r = String.raw

export const HOLES_B: ChapterData[] = [
  { id: 'immagine', title: 'Che aspetto hanno', minutes: 11, summary: 'Un buco nero non si vede, ma piega la luce di ciò che gli sta attorno. Ne esce un’immagine che si può calcolare, e che dal 2019 si può confrontare con una vera.', sections: [
    { title: 'Come si piega la luce', parts: [
      { title: 'La deviazione', blocks: [r`
Un raggio che passa a distanza $b$ da una massa viene deviato di

$$\alpha \simeq \frac{4GM}{c^2b}$$

il doppio di quanto prevede Newton. Per il Sole è 1,75 secondi d'arco, e la [misura del 1919](/relativita/verifiche) rese famoso Einstein. La traiettoria esatta segue un'equazione semplice, con $u = GM/c^2r$:

$$\frac{d^2u}{d\varphi^2}+u = 3u^2$$

Senza il termine a destra la soluzione è una retta. Con quello, a $r = 3GM/c^2$ la luce può girare **in cerchio**. L'orbita è instabile: il minimo disturbo la fa cadere o fuggire.`] },
      { title: 'L’ombra', blocks: [{ figure: 'ShadowRays', caption: 'Raggi paralleli calcolati con l’equazione esatta. Quelli diretti entro 5,2 volte GM/c² dal centro cadono, anche se l’orizzonte è molto più piccolo.' }, r`
La soglia è $b_c = 3\sqrt3\,GM/c^2 \simeq 5{,}2\,GM/c^2$. Per questo l'**ombra** è larga 2,6 volte l'orizzonte. Appena fuori si accumula la luce che ha fatto mezzo giro, un giro, due giri: è l'**anello di fotoni**, una serie di cerchi sempre più sottili.`] }] },
    { title: 'Il disco', parts: [{ title: 'L’immagine calcolata', blocks: [r`
Un buco nero circondato da un disco sottile di gas mostra tre effetti insieme.

1. **Il retro si vede sopra e sotto.** La luce del disco dietro il buco nero lo scavalca e arriva a noi.
2. **Un lato è più luminoso.** Il gas gira a metà della velocità della luce; dalla parte che ci viene incontro la luce è più intensa e più blu.
3. **Un anello sottile** segna il bordo dell'ombra.

Il primo a disegnarlo fu Jean-Pierre Luminet, nel 1979, trasferendo a mano su carta i risultati di un calcolatore a schede perforate.

La frequenza che riceviamo da un gas in orbita a distanza $r$ (in unità $GM/c^2$) cambia di un fattore $g$, e l'intensità di $g^4$:

$$g = \frac{\sqrt{1-3/r}}{1-b_z\,r^{-3/2}}$$

dove $b_z$ è il momento angolare del raggio rispetto all'asse. Il numeratore unisce due rallentamenti, quello della gravità e quello del moto.`, { lab: 'immagine', title: 'Laboratorio: disegna un buco nero' }, r`
**Che cosa provare.** Togli la piegatura della luce: resta un anello di Saturno con una palla nera. Poi rimettila e abbassa l'angolo a 17°, quello di M87*. L'arco sparisce e compare un anello, come nella foto.`] }] },
    { title: 'Le fotografie vere', parts: [
      { title: 'Un telescopio grande come la Terra', blocks: [r`
L'ombra di M87* è larga 40 microsecondi d'arco: come un'arancia sulla Luna. Il dettaglio che uno strumento distingue è circa $\lambda/D$. A 1,3 mm di lunghezza d'onda serve un diametro pari a quello della Terra:

$$\frac{1{,}3\cdot10^{-3}}{1{,}27\cdot10^7} = 1{,}0\cdot10^{-10}\ \text{rad} \simeq 21\ \mu\text{as}$$

L'Event Horizon Telescope collega antenne in più continenti, ognuna con un orologio atomico. Registra le onde, poi le fa interferire al calcolatore. Mancando gran parte dello specchio, l'immagine va **ricostruita**: gruppi indipendenti con metodi diversi hanno ottenuto lo stesso anello.`] },
      { title: 'Due buchi neri a confronto', blocks: [{ photo: 'ombra', caption: 'M87*: 6,5 miliardi di Soli a 55 milioni di anni luce. Il lato in basso è più luminoso perché il gas ci viene incontro.' }, { photo: 'sagittarius', caption: 'Sagittarius A*, al centro della Via Lattea: 1500 volte più piccolo ma 2000 volte più vicino, quindi quasi della stessa dimensione apparente.' }, r`
Fotografare il nostro è stato più difficile. Il gas gli gira attorno in minuti, invece che in giorni, e il soggetto cambiava durante la posa. L'immagine del 2022 è una media.

In entrambi i casi il diametro dell'anello coincide con quello previsto dalla relatività generale, nonostante masse diverse di oltre mille volte. I colori sono scelti per comodità: sono onde radio.`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Perché l'ombra è più grande dell'orizzonte?`, answer: r`Perché cade anche la luce che passa fuori dall'orizzonte ma troppo vicina. Il raggio dell'ombra è $3\sqrt3\,GM/c^2$, quello dell'orizzonte $2\,GM/c^2$: il rapporto è 2,6.` },
      { level: 'Intermedio', ask: r`Calcola il diametro apparente dell'ombra di Sagittarius A*: 4,3 milioni di Soli a 26.700 anni luce.`, answer: r`$2b_c = 2\cdot5{,}196\cdot GM/c^2$, con $GM/c^2 = 6{,}35\cdot10^9$ m, dà $6{,}6\cdot10^{10}$ m. Diviso per $2{,}53\cdot10^{20}$ m: $2{,}6\cdot10^{-10}$ rad, cioè 54 microsecondi d'arco. Quella misurata è circa 50.` },
      { level: 'Avanzato', ask: r`Ricava il raggio dell'orbita circolare della luce e la soglia di cattura dall'equazione della traiettoria.`, answer: r`Un cerchio ha $u$ costante: $u = 3u^2$, quindi $u = 1/3$ e $r = 3\,GM/c^2$. Moltiplicando per $u'$ e integrando, $u'^2+u^2-2u^3 = 1/b^2$. Sul cerchio $u' = 0$: $1/b^2 = 1/9-2/27 = 1/27$, da cui $b = 3\sqrt3$.` }] }, r`
Fonti: [EHT, M87* nel 2019](https://eventhorizontelescope.org/press-release-april-10-2019-astronomers-capture-first-image-black-hole), [ESO, Sagittarius A* nel 2022](https://www.eso.org/public/news/eso2208-eht-mw/).`),
  ] },

  { id: 'dischi', title: 'Dischi, getti e quasar', minutes: 11, summary: 'Gli oggetti più bui del cosmo alimentano i più luminosi. Tutto succede fuori dall’orizzonte, nel gas che sta per attraversarlo.', sections: [
    { title: 'Il disco di accrescimento', parts: [
      { title: 'Perché la materia non cade dritta', blocks: [r`
Il gas ha quasi sempre un momento angolare, quindi gira invece di cadere. Per scendere deve cederlo. Nel disco gli strati interni corrono più di quelli esterni e l'attrito, in realtà **turbolenza magnetica**, porta il momento verso l'esterno e la materia verso l'interno. Il modello che si usa ancora è di Nikolaj Shakura e Rashid Sunyaev, 1973.

L'energia persa diventa calore:

$$L = \eta\,\dot Mc^2, \qquad \eta \simeq 0{,}06\text{–}0{,}4$$

Per una massa stellare il bordo interno arriva a dieci milioni di gradi e brilla nei **raggi X**. Per i supermassicci è più freddo, circa centomila gradi, e brilla nell'ultravioletto.`, { figure: 'DiskJet', caption: 'Le parti di un buco nero attivo. Le proporzioni non sono in scala: i getti possono essere miliardi di volte più lunghi dell’orizzonte.' }] },
      { title: 'Il limite di Eddington', blocks: [r`
La luce spinge. Se è troppa, respinge il gas che la produce. L'equilibrio tra spinta sugli elettroni e peso dei protoni dà una luminosità massima:

$$L_{Edd} = \frac{4\pi GMm_pc}{\sigma_T} \simeq 1{,}3\cdot10^{31}\,\frac{M}{M_\odot}\ \text{W}$$

Ne segue un ritmo massimo di crescita. Con $\eta = 0{,}1$ la massa cresce di un fattore $e$ ogni **50 milioni di anni**, cioè raddoppia ogni 35. Il limite vale per un afflusso sferico: con un disco si può superare, e serve forse proprio questo per spiegare i primi giganti.`] }] },
    { title: 'Galassie attive', parts: [
      { title: 'Quasar', blocks: [r`
Quando un supermassiccio riceve abbastanza gas, il suo disco supera in luce l'intera galassia. Un quasar da un miliardo di Soli al limite di Eddington emette $10^{40}$ W, come trentamila miliardi di stelle, da una regione poco più grande del sistema solare. Inghiotte circa **20 Soli all'anno**.

Oggi sono rari. Il loro massimo fu circa dieci miliardi di anni fa; la maggior parte delle galassie, compresa la nostra, ospita un buco nero a digiuno.`] },
      { title: 'I getti', blocks: [{ photo: 'getto', caption: 'Il getto di M87 visto dal telescopio Hubble: plasma quasi alla velocità della luce, per migliaia di anni luce.' }, r`
Parte del gas non cade: viene lanciata lungo l'asse in due fasci sottili. L'energia viene probabilmente dalla rotazione del buco nero, attraverso i campi magnetici che lo attraversano. Nel gennaio 2026 l'Event Horizon Telescope ha indicato la probabile **base del getto** di M87, a distanze confrontabili con la dimensione del buco nero.`, { photo: 'centauro', caption: 'Centaurus A, la galassia attiva più vicina, in luce visibile, microonde (arancione) e raggi X (blu). I getti si estendono ben oltre le stelle.' }, r`
I getti scaldano il gas attorno alla galassia e gli impediscono di raffreddarsi e formare stelle. È una delle ragioni per cui la massa del buco nero e quella della galassia sono legate, pur essendo la prima circa un millesimo della seconda.`] }] },
    { title: 'Una stella fatta a pezzi', parts: [{ title: 'Eventi di distruzione mareale', blocks: [r`
Una stella che passa troppo vicino viene stirata finché si rompe. Accade alla distanza

$$r_t \simeq R_\star\left(\frac{M}{M_\star}\right)^{1/3}$$

Circa metà del gas ricade e per mesi il buco nero, prima invisibile, diventa brillante. La luminosità cala come $t^{-5/3}$, una firma che si riconosce.

Il raggio $r_t$ cresce come $M^{1/3}$, l'orizzonte come $M$. Oltre circa **cento milioni di Soli** l'orizzonte arriva prima: una stella come il nostro Sole entra intera, senza lampo.`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Trova la luminosità di Eddington di Sagittarius A*. Quella vera è circa $10^{29}$ W: che cosa significa?`, answer: r`$1{,}26\cdot10^{31}\cdot4{,}3\cdot10^6 \simeq 5\cdot10^{37}$ W. Il nostro buco nero lavora a pochi miliardesimi del massimo: quasi non mangia.` },
      { level: 'Intermedio', ask: r`Quanta massa inghiotte in un anno un quasar da $10^{40}$ W con efficienza 0,1?`, answer: r`$\dot M = L/\eta c^2 = 10^{40}/(0{,}1\cdot9\cdot10^{16}) = 1{,}1\cdot10^{24}$ kg/s, cioè $3{,}5\cdot10^{31}$ kg all'anno: circa 18 Soli.` },
      { level: 'Avanzato', ask: r`Stima la massa oltre cui una stella come il Sole cade intera.`, answer: r`Si pone $R_\star(M/M_\star)^{1/3} = 2GM/c^2$. Risolvendo, $\dfrac{M}{M_\star} = \left(\dfrac{c^2R_\star}{2GM_\star}\right)^{3/2} = (6{,}96\cdot10^5/2{,}95)^{3/2} \simeq 1{,}1\cdot10^8$.` }] }, r`
Fonti: [Shakura e Sunyaev, 1973](https://scixplorer.org/abs/1973A%26A....24..337S/abstract), [EHT, la base del getto, 2026](https://eventhorizontelescope.org/news/2026/01/probing-jet-base-m87s-supermassive-black-hole-0), [NASA, distruzione mareale](https://science.nasa.gov/asset/hubble/black-hole-tidal-disruption-event/).`),
  ] },

  { id: 'fusioni', title: 'Fusioni e onde gravitazionali', minutes: 12, summary: 'Due buchi neri che si uniscono non emettono luce. Scuotono lo spazio, e da quel segnale si leggono masse, rotazione e distanza.', sections: [
    { title: 'Il segnale', parts: [
      { title: 'Tre fasi', blocks: [r`
Due masse che orbitano perdono energia in onde gravitazionali, quindi si avvicinano, quindi girano più in fretta e ne emettono di più.

1. **Avvicinamento.** Dura milioni o miliardi di anni; dalla Terra si sente solo l'ultima frazione di secondo.
2. **Fusione.** Gli orizzonti diventano uno. Servono simulazioni della relatività completa, riuscite solo dal 2005.
3. **Vibrazione finale.** Il buco nero deformato si assesta in pochi millesimi di secondo, come una campana molto smorzata.`, { lab: 'fusione', title: 'Laboratorio: due buchi neri che si uniscono' }] },
      { title: 'La massa di chirp', blocks: [r`
Nella prima fase la frequenza dell'onda sale secondo

$$\dot f = \frac{96}{5}\,\pi^{8/3}\left(\frac{G\mathcal M}{c^3}\right)^{5/3}f^{11/3}, \qquad \mathcal M = \frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}$$

Basta misurare quanto in fretta sale la nota per ricavare $\mathcal M$, senza conoscere la distanza. L'ampiezza dipende da $\mathcal M$, $f$ e distanza: note le prime due, **il segnale dice da solo quanto è lontano**. È un modo di misurare l'espansione dell'universo indipendente da tutti gli altri.`] },
      { title: 'Come si misura', blocks: [{ photo: 'ligo', caption: 'LIGO a Hanford, nello stato di Washington. Un laser confronta la lunghezza dei due bracci di 4 km.' }, r`
La deformazione arriva a $10^{-21}$: un braccio di 4 km cambia di $4\cdot10^{-18}$ m, meno di un centesimo del diametro di un protone. Lo strumento è un [interferometro laser](/laser/applicazioni) con specchi sospesi e luce compressa, uno stato quantistico che riduce il rumore. Il segnale vero deve comparire in rivelatori a migliaia di chilometri, con il ritardo giusto.`] }] },
    { title: 'Che cosa si è trovato', parts: [
      { title: 'GW150914', blocks: [r`
Il primo segnale: 36 e 29 Soli, un buco nero finale di 62. I **3 Soli** che mancano sono diventati onde in circa due centesimi di secondo. Al culmine la potenza era $3{,}6\cdot10^{49}$ W, più di tutte le stelle dell'universo osservabile messe insieme. Eppure a chi si fosse trovato a un miliardo di anni luce non avrebbe spostato un atomo.`] },
      { title: 'Dieci anni dopo', blocks: [r`
Il catalogo pubblicato il 16 dicembre 2026, GWTC-6, porta il totale a **490 segnali** raccolti tra settembre 2015 e novembre 2025.

- **GW170817**, 2017: due stelle di neutroni, visto anche con i telescopi. Mostrò dove si forma parte dell'oro.
- **GW231123**, 2023: la fusione più pesante, con un risultato di circa 225 Soli.
- **GW250114**, 2025: il più nitido, usato per verificare il teorema dell'area.
- **GW250207**, 2025: il secondo più intenso, 35 e 30 Soli.
- **GW250813 e GW250818**, 2025: rotazioni opposte all'orbita. È improbabile per due stelle nate insieme: suggerisce buchi neri che si sono incontrati dopo.`] }] },
    { title: 'Il teorema dell’area', parts: [{ title: 'Hawking, 1971', blocks: [r`
Hawking dimostra che, in relatività generale classica, l'area totale degli orizzonti **non può diminuire**:

$$A = 8\pi\left(\frac{GM}{c^2}\right)^2\left(1+\sqrt{1-a^2}\right), \qquad A_{fin} \geq A_1+A_2$$`, { figure: 'AreaLaw', caption: 'GW150914: la massa diminuisce di 3 Soli, l’area cresce di oltre metà. I raggi disegnati sono proporzionali alla radice dell’area.' }, r`
Pone anche un tetto all'energia emessa: due buchi neri uguali e fermi non possono perdere più del 29% della massa. In realtà ne perdono circa il 5%.

Con GW250114 l'area iniziale si ricava dall'avvicinamento e quella finale dalla vibrazione, in modo indipendente: la seconda è maggiore, con alta confidenza. Una grandezza che può solo crescere ricorda l'**entropia**. All'inizio sembrava solo un'analogia, e il [capitolo seguente](/buchi-neri/hawking) racconta come si scoprì che non lo era.`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Quanta energia corrisponde a 3 masse solari?`, answer: r`$3\cdot2\cdot10^{30}\cdot9\cdot10^{16} = 5{,}4\cdot10^{47}$ J. Il Sole, al ritmo attuale, impiegherebbe 45.000 miliardi di anni.` },
      { level: 'Intermedio', ask: r`Calcola la massa di chirp di GW150914 e quanto manca alla fusione quando l'onda è a 35 Hz.`, answer: r`$\mathcal M = (36\cdot29)^{0{,}6}/65^{0{,}2} = 28$ Soli. $\tau = \dfrac{5}{256}(\pi f)^{-8/3}(G\mathcal M/c^3)^{-5/3} \simeq 0{,}19$ s: la durata osservata.` },
      { level: 'Avanzato', ask: r`Ricava il limite del 29% per due buchi neri uguali senza rotazione.`, answer: r`L'area va come $M^2$ per $a = 0$. $M_{fin}^2 \geq 2m^2$, quindi $M_{fin} \geq \sqrt2\,m$. L'energia persa è al massimo $2m-\sqrt2\,m$, cioè $1-1/\sqrt2 = 29{,}3\%$ di $2m$.` }] }, r`
Fonti: [Istituto Max Planck, il catalogo GWTC-6](https://www.aei.mpg.de/1537519/490-signals-in-total-new-ligo-virgo-kagra-gravitational-wave-catalog-completes-analysis-of-fourth-observing-run), [LIGO e Virgo, GW150914](https://arxiv.org/abs/1602.03837), [Caltech, GW231123](https://www.caltech.edu/about/news/ligo-detects-most-massive-black-hole-merger-to-date), [Università di Barcellona, GW250114](https://icc.ub.edu/news/ten-years-after-discovery-gravitational-waves-verify-stephen-hawkings-black-hole-area-theorem).`),
  ] },

  { id: 'hawking', title: 'Hawking e l’evaporazione', minutes: 16, summary: 'Nel 1974 Stephen Hawking applica la meccanica quantistica all’orizzonte e trova che un buco nero ha una temperatura. Da allora si discute se distrugga l’informazione.', sections: [
    { title: 'Dall’area al calore', parts: [
      { title: 'La provocazione di Bekenstein', blocks: [r`
Se getto una tazza di tè caldo in un buco nero, l'entropia dell'universo diminuisce? La seconda legge della termodinamica sembrerebbe violata. Nel 1972 Jacob Bekenstein, dottorando, propone che il buco nero abbia un'entropia proporzionale all'**area** dell'orizzonte.

Hawking lo ritiene un errore: chi ha un'entropia ha una temperatura, chi ha una temperatura emette, e da un buco nero non esce nulla. Si mette a fare i conti per dimostrarlo.`] },
      { title: 'Quattro leggi', blocks: [{ table: ['Legge', 'Termodinamica', 'Buchi neri'], rows: [
        ['Zero', r`$T$ è uniforme in equilibrio`, r`la gravità di superficie $\kappa$ è uniforme sull’orizzonte`],
        ['Prima', r`$dE = T\,dS$`, r`$dM\,c^2 = \dfrac{\kappa c^2}{8\pi G}\,dA$, più la rotazione`],
        ['Seconda', 'l’entropia non diminuisce', 'l’area non diminuisce'],
        ['Terza', 'lo zero assoluto non si raggiunge', r`$\kappa = 0$, cioè $a = 1$, non si raggiunge`]], caption: 'Per un buco nero senza rotazione $\\kappa = c^4/4GM$. La corrispondenza era nota nel 1973, ma considerata un’analogia.' }] }] },
    { title: 'La radiazione', parts: [
      { title: 'Il risultato', blocks: [r`
Alla fine del 1973 Hawking tratta i campi quantistici nello spazio-tempo di una stella che collassa. Trova un flusso di particelle in uscita, con lo spettro di un corpo caldo:

$$T = \frac{\hbar\kappa}{2\pi ck} = \frac{\hbar c^3}{8\pi GMk} \simeq 6{,}2\cdot10^{-8}\,\frac{M_\odot}{M}\ \text{K}$$

È la prima formula che contiene insieme $\hbar$, $c$, $G$ e $k$. Bekenstein aveva ragione, e l'entropia ha un valore preciso:

$$S = \frac{kc^3A}{4G\hbar}$$`] },
      { title: 'Da dove viene', blocks: [r`
**L'idea.** In uno spazio-tempo curvo che cambia non c'è un solo vuoto. Ciò che è vuoto per i modi del campo prima del collasso contiene particelle per chi osserva da lontano dopo. È un effetto di **campi quantistici e tempo**, come nell'effetto Unruh, dove chi accelera vede caldo un vuoto freddo.

L'immagine della coppia di particelle, una che cade e una che fugge, è di Hawking stesso, che la presentava solo come illustrazione. La radiazione non nasce in un punto dell'orizzonte: la lunghezza d'onda tipica è circa **sedici volte** il raggio.

**Un calcolo breve.** Vicino all'orizzonte si pone $\rho$ come distanza e la metrica diventa

$$ds^2 \simeq -\left(\frac{\kappa\rho}{c}\right)^2dt^2+d\rho^2$$

Con un tempo immaginario, $t = -i\tau$, è il piano in coordinate polari, con angolo $\kappa\tau/c$. Perché l'origine non sia una punta, l'angolo deve avere periodo $2\pi$, quindi $\tau$ ha periodo $2\pi c/\kappa$. In meccanica statistica un periodo $\hbar/kT$ nel tempo immaginario **è** una temperatura:

$$\frac{\hbar}{kT} = \frac{2\pi c}{\kappa} \;\Rightarrow\; T = \frac{\hbar\kappa}{2\pi ck}$$`] }] },
    { title: 'L’evaporazione', parts: [
      { title: 'Quanto dura', blocks: [r`
Se emette, perde massa. Con la legge di Stefan e Boltzmann sull'area dell'orizzonte:

$$P = \frac{\hbar c^6}{15360\,\pi G^2M^2}, \qquad t = \frac{5120\,\pi G^2M^3}{\hbar c^4}$$

Perdendo massa **si scalda**, quindi accelera: ha capacità termica negativa. Negli ultimi istanti è un'esplosione. Un buco nero di massa solare impiegherebbe $2\cdot10^{67}$ anni, e oggi non comincia nemmeno: è più freddo del fondo cosmico a 2,7 K e assorbe più di quanto emetta. L'equilibrio sarebbe a $4{,}5\cdot10^{22}$ kg, poco più di metà della Luna.`, { lab: 'evaporazione', title: 'Laboratorio: temperatura e durata' }] },
      { title: 'Si può osservare?', blocks: [r`
**Nei buchi neri veri, no.** La radiazione di uno da 10 Soli è $10^{-30}$ W, coperta da tutto il resto.

**In quelli primordiali, forse.** Se dopo il big bang se ne fossero formati di circa $10^{11}$ kg, starebbero esplodendo ora in raggi gamma. Si cercano dagli anni Settanta senza risultato. Nel 2026 si è discusso se il neutrino da 220 PeV captato nel Mediterraneo da KM3NeT venisse da un'esplosione simile: secondo un'analisi, molto improbabile, perché altri strumenti avrebbero visto i raggi gamma.

**Nei modelli di laboratorio, sì.** In un gas di atomi freddissimi che scorre più veloce del suono, le onde sonore non possono risalire: è un orizzonte per il suono. Nel 2019 il gruppo di Jeff Steinhauer ha misurato la radiazione corrispondente, con lo spettro termico e la temperatura attesi. Conferma il **meccanismo**, non che i buchi neri veri facciano lo stesso.`] }] },
    { title: 'Il paradosso dell’informazione', parts: [
      { title: 'Il problema', blocks: [r`
In meccanica quantistica l'evoluzione è [unitaria](/fondamenti/matematica): dallo stato finale si può, in linea di principio, risalire a quello iniziale. Brucio due libri diversi e il fumo, analizzato alla perfezione, è diverso.

La radiazione di Hawking invece dipende solo dalla massa. Se il buco nero evapora del tutto, due libri diversi danno **lo stesso** risultato. Uno stato puro diventerebbe una miscela, e questo la teoria lo vieta. Hawking nel 1976 conclude che l'informazione si perde.`] },
      { title: 'La curva di Page', blocks: [{ figure: 'PageCurve', caption: 'Quanto è entangled la radiazione con il buco nero. Se l’informazione si conserva, l’entropia deve tornare a zero. Curve con normalizzazione semplificata.' }, r`
Nel 1993 Don Page nota che, se tutto è unitario, l'[entanglement](/entanglement/correlazioni) tra radiazione e buco nero deve crescere fino a circa metà dell'evaporazione, poi scendere. L'effetto deve comparire quando il buco nero è ancora **grande**, dove la gravità quantistica non dovrebbe servire. Il calcolo di Hawking invece sale sempre.`] },
      { title: 'Chi ha vinto la scommessa', blocks: [r`
Nel 1997 Hawking e Thorne scommettono con John Preskill che l'informazione va persa. Il 21 luglio 2004, a Dublino, Hawking si arrende e consegna il premio, un'enciclopedia del baseball. Thorne in quel momento non lo segue, e Preskill ammette di non aver capito l'argomento.

Le ragioni più forti sono venute da altri.

- **1996.** Strominger e Vafa contano gli stati microscopici di certi buchi neri nella teoria delle stringhe e ritrovano l'area divisa per quattro.
- **1997.** La corrispondenza di Maldacena descrive un buco nero con una teoria quantistica ordinaria su una superficie, dove l'informazione non può perdersi.
- **2012.** L'argomento del **muro di fuoco**: unitarietà, orizzonte tranquillo e fisica normale all'esterno non possono valere tutti insieme.
- **2019 e 2020.** Più gruppi ottengono la curva di Page con la sola gravità, includendo regioni interne, le **isole**, che vanno contate come parte della radiazione.

La maggioranza dei fisici oggi pensa che l'informazione si conservi. **Come esca** non lo sa nessuno.`] }] },
    { title: 'Chi era Hawking', parts: [{ title: 'Il suo posto nella fisica', blocks: [r`
Stephen Hawking nasce a Oxford l'8 gennaio 1942. Nel 1963, a ventuno anni, gli viene diagnosticata una malattia dei motoneuroni con una previsione di pochi anni. Lavora per altri cinquantacinque: dal 1979 è professore lucasiano a Cambridge, la cattedra di Newton. Perso l'uso delle mani, faceva i calcoli a mente, per immagini geometriche.

Quattro risultati restano:

1. con Penrose, i **teoremi sulle singolarità**, anche per l'inizio dell'universo;
2. il **teorema dell'area**, 1971;
3. la **radiazione**, 1974;
4. con James Hartle, nel 1983, la proposta di un universo **senza bordo** nel tempo.

È stato tra i massimi esperti di buchi neri, e quello che più di tutti li ha legati ai quanti. Non fu il solo: Penrose, Bekenstein, Kerr, Wheeler, Thorne e Carter hanno costruito la stessa teoria. Il Nobel non arrivò perché la radiazione non è mai stata osservata.

Dal 15 giugno 2018 le sue ceneri sono nell'Abbazia di Westminster, tra Newton e Darwin. Sulla lapide è incisa la formula della temperatura. La sua [scheda](/scienziati/hawking) raccoglie opere e legami.`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Un buco nero raddoppia la massa. Come cambiano temperatura, durata ed entropia?`, answer: r`$T \propto 1/M$: si dimezza. $t \propto M^3$: otto volte. $S \propto M^2$: quattro volte.` },
      { level: 'Intermedio', ask: r`Quanta massa resta un secondo prima della fine, e quanta energia libera?`, answer: r`$M = (\hbar c^4t/5120\pi G^2)^{1/3} \simeq 2{,}3\cdot10^5$ kg. L'energia è $Mc^2 \simeq 2\cdot10^{22}$ J, come cinque milioni di megatoni. Con tutte le specie di particelle il valore cambia, l'ordine di grandezza no.` },
      { level: 'Avanzato', ask: r`Ricava l'entropia dalla temperatura con la prima legge, e confronta un buco nero solare con il Sole, $S \simeq 10^{58}\,k$.`, answer: r`$dS = c^2dM/T = \dfrac{8\pi GkM}{\hbar c}dM$, quindi $S = \dfrac{4\pi GkM^2}{\hbar c}$. Con $A = 16\pi G^2M^2/c^4$ è proprio $kc^3A/4G\hbar$. Per una massa solare vale $10^{77}\,k$: dieci miliardi di miliardi di volte quella del Sole. Il collasso è il più grande aumento di entropia che si conosca.` }] }, r`
Fonti: [Hawking, Nature 1974](https://www.nature.com/articles/248030a0), [Scholarpedia, entropia di Bekenstein e Hawking](https://www.scholarpedia.org/article/Bekenstein-Hawking_entropy), [Page, 1993](https://arxiv.org/abs/hep-th/9306083), [L’entropia della radiazione, rassegna](https://arxiv.org/abs/2006.06872), [Preskill sulla scommessa](https://www.preskill.caltech.edu/jp_24jul04.html), [Science News, il buco nero sonoro](https://www.sciencenews.org/article/first-scientists-took-temperature-sonic-black-hole), [Phys.org, il neutrino di KM3NeT](https://phys.org/news/2026-02-high-energy-neutrino-event-primordial.html), [Abbazia di Westminster](https://www.westminster-abbey.org/abbey-commemorations/commemorations/stephen-hawking/).`),
  ] },

  { id: 'domande', title: 'Equivoci e domande aperte', minutes: 8, summary: 'Che cosa non è vero di ciò che si racconta, e che cosa nessuno sa ancora.', sections: [
    { title: 'Equivoci', parts: [{ title: 'Che cosa non è vero', blocks: [{ cards: [
      { name: 'Risucchiano tutto', text: r`A distanza un buco nero attira come qualunque corpo della stessa massa. Se il Sole lo diventasse, la Terra resterebbe in orbita, al buio. Si può provare con la [rete della gravità](/relativita/rete).` },
      { name: 'Il centro della Galassia ci inghiottirà', text: r`Sagittarius A* è circa lo 0,0004% della massa della Via Lattea. Il Sole gira attorno a tutta la Galassia, non a lui.` },
      { name: 'Chi cade resta sull’orizzonte', text: r`Lo sembra da lontano. Chi cade passa in un tempo finito, senza notare nulla.` },
      { name: 'Sono densissimi', text: r`Quelli piccoli. La densità media di M87* è inferiore a quella dell’aria.` },
      { name: 'Portano in un altro universo', text: r`Le soluzioni ideali contengono ponti e altre regioni, ma si chiudono prima che qualcosa passi, e un collasso vero non le produce.` },
      { name: 'Al CERN se ne può creare uno pericoloso', text: r`Raggi cosmici molto più energici colpiscono Terra e stelle da miliardi di anni senza effetti. Se uno minuscolo si formasse, evaporerebbe subito.` },
      { name: 'Hawking ha detto che non esistono', text: r`Nel 2014 propose che l’orizzonte potesse essere solo apparente e temporaneo. È un’ipotesi sull’interno, non una smentita.` }] }] }] },
    { title: 'Domande aperte', parts: [{ title: 'Che cosa non si sa', blocks: [r`
1. **Che cosa c'è al centro?** La singolarità segna il limite della relatività generale, non un oggetto. Serve una teoria quantistica della gravità.
2. **Come esce l'informazione?** I calcoli recenti dicono che esce, non con quale meccanismo.
3. **Che cosa conta l'entropia?** Per i buchi neri reali non si sa quali siano gli stati microscopici, né perché l'informazione stia su una superficie.
4. **Da dove vengono i giganti?** Stelle, ammassi, o nubi crollate intere.
5. **Esistono quelli primordiali?** Potrebbero essere parte della materia oscura, ma gran parte delle masse possibili è già esclusa.
6. **La censura cosmica è vera?** Penrose ipotizzò che ogni singolarità sia nascosta da un orizzonte. Nessuno l'ha dimostrato.`] },
      { title: 'I prossimi strumenti', blocks: [{ cards: [
        { name: 'LISA', text: 'Tre satelliti a 2,5 milioni di chilometri l’uno dall’altro, con lancio previsto a metà degli anni Trenta. Sentirà le fusioni dei supermassicci.' },
        { name: 'Einstein Telescope', text: 'Un rivelatore europeo sotterraneo, con la Sardegna tra i siti candidati. Potrebbe registrare fusioni avvenute quando le prime stelle si accendevano.' },
        { name: 'Radiotelescopi nello spazio', text: 'Con antenne più lontane del diametro della Terra si potrebbe vedere l’anello di fotoni e misurare la rotazione.' }] }] }] },
    { title: 'Problemi finali', parts: [{ title: 'Per mettere insieme', blocks: [{ exercises: [
      { level: 'Base', ask: r`Il Sole diventa di colpo un buco nero. Cambia la durata dell'anno?`, answer: r`No. L'orbita dipende dalla massa e dalla distanza, che non cambiano. Le correzioni relativistiche a 150 milioni di km sono le stesse di oggi.` },
      { level: 'Intermedio', ask: r`Quale buco nero ha una densità media uguale a quella dell'acqua?`, answer: r`$\rho = \dfrac{3c^6}{32\pi G^3M^2}$. Per 1 Sole vale $1{,}84\cdot10^{19}$ kg/m³, quindi $M = \sqrt{1{,}84\cdot10^{19}/10^3} \simeq 1{,}4\cdot10^8$ Soli. Il raggio è 400 milioni di km: ci starebbe l'orbita di Marte.` },
      { level: 'Avanzato', ask: r`Ricava la lunghezza d'onda di picco della radiazione di Hawking in raggi dell'orizzonte. Che cosa dice dell'idea di particelle che nascono in un punto dell'orizzonte?`, answer: r`Con la legge di Wien $\lambda_{max} = \dfrac{hc}{4{,}965\,kT}$ e $kT = \hbar c/4\pi r_s$: $\lambda_{max} = \dfrac{8\pi^2}{4{,}965}\,r_s \simeq 16\,r_s$. Un'onda più grande dell'oggetto non può essere localizzata su un suo punto: l'emissione riguarda tutta la regione attorno.` }] }] }] },
    single('Fonti', r`
Fonti: quelle dei capitoli precedenti, [ESA, i buchi neri di Gaia](https://www.cosmos.esa.int/web/gaia/dr4-black-holes), [NASA, i tipi di buco nero](https://science.nasa.gov/universe/black-holes/types/). Per ripassare c'è il [quiz](/approfondimenti/quiz).`),
  ] },
]
