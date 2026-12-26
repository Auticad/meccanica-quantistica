import { single, type ChapterData } from './types.ts'

const r = String.raw

export const RAFFREDDAMENTO: ChapterData = { id: 'raffreddamento', title: 'Raffreddare gli atomi', minutes: 13, summary: 'Lo stesso strumento che taglia l’acciaio può portare un gas a un milionesimo di grado dallo zero assoluto. Al CERN lo si usa per fermare l’antimateria.', sections: [
  { title: 'Che cosa vuol dire freddo', parts: [{ title: 'Temperatura e velocità', blocks: [r`
In un gas la temperatura è il disordine delle velocità: in ogni direzione $\tfrac12m\langle v^2\rangle = \tfrac12kT$. Raffreddare significa **rallentare e rendere simili** le velocità, non togliere calore con qualcosa di più freddo. A queste temperature non esiste nessun recipiente che possa fare da frigorifero: ogni contatto scalderebbe gli atomi.`, { table: ['Temperatura', 'Dove', 'Velocità tipica del rubidio'], rows: [
    ['300 K', 'una stanza', '290 m/s'], ['2,7 K', 'lo spazio tra le galassie', '28 m/s'], ['1,9 K', 'i magneti dell’LHC', '23 m/s'], ['146 µK', 'limite Doppler del rubidio', '20 cm/s'], ['1 µK', 'raffreddamento di Sisifo', '1,7 cm/s'], ['100 nK', 'condensati di Bose-Einstein', '5 mm/s']] }] }] },
  { title: 'La luce spinge', parts: [{ title: 'Il calcio di un fotone', blocks: [r`
Un fotone porta un impulso $\hbar k = h/\lambda$. L'atomo che lo assorbe cambia velocità di

$$v_r = \frac{h}{m\lambda}$$

**Svolto per il rubidio 87**, $m = 1{,}443\cdot10^{-25}$ kg, $\lambda = 780$ nm:

$$v_r = \frac{6{,}626\cdot10^{-34}}{1{,}443\cdot10^{-25}\cdot7{,}80\cdot10^{-7}} = 5{,}9\cdot10^{-3}\ \text{m/s}$$

Meno di 6 millimetri al secondo, contro i 300 metri al secondo di un atomo caldo. Servono circa **50.000 fotoni**. Ma l'atomo riemette in 26 ns e può ricominciare: al massimo assorbe $\Gamma/2 = 1{,}9\cdot10^7$ fotoni al secondo. La frenata è

$$a_{max} = \frac{v_r\Gamma}{2} \simeq 1{,}1\cdot10^5\ \text{m/s}^2$$

**undicimila volte g**. Da 300 m/s ci si ferma in 2,7 ms e 40 cm.

**E la riemissione?** Dà un altro calcio, ma in direzione casuale. In media si annulla, mentre quelli di assorbimento sono tutti nello stesso verso.`] }] },
  { title: 'La melassa ottica', parts: [
    { title: 'L’effetto Doppler sceglie', blocks: [r`
Un solo fascio frena e poi respinge indietro. L'idea del 1975, di Theodor Hänsch e Arthur Schawlow, e di David Wineland e Hans Dehmelt per gli ioni, è usare **due fasci opposti con una frequenza appena sotto la riga**.`, { figure: 'CoolingIdea', caption: 'La frequenza del laser è la stessa da entrambi i lati, ma l’atomo in moto ne vede due diverse. Assorbe quasi solo dal fascio che lo frena.' }, r`
La forza dei due fasci, per intensità $s$ bassa e scostamento $\delta$ in unità di $\Gamma$, è

$$F = \hbar k\,\frac{\Gamma}{2}\,s\left[\frac{1}{1+4(\delta-kv/\Gamma)^2}-\frac{1}{1+4(\delta+kv/\Gamma)^2}\right]$$

Per velocità piccole diventa proporzionale a $v$, con il segno meno se $\delta < 0$:

$$F \simeq -\alpha v, \qquad \alpha = 8\hbar k^2\,\frac{|\delta|\,s}{(1+4\delta^2)^2}$$

È l'attrito di un liquido denso: per questo si chiama **melassa ottica**. Con sei fasci, due per ogni direzione, l'atomo è frenato ovunque vada.`] },
    { title: 'Il limite Doppler', blocks: [r`
L'attrito da solo porterebbe a zero. Ma i calci arrivano uno alla volta e a caso, e scaldano. All'equilibrio:

$$\underbrace{\alpha\langle v^2\rangle}_{\text{energia tolta al secondo}} = \underbrace{\frac{\hbar^2k^2}{m}\,\frac{\Gamma s}{1+4\delta^2}}_{\text{energia data dai calci}}$$

Sostituendo $\alpha$ e $m\langle v^2\rangle = kT$ (qui $k$ di Boltzmann):

$$k_BT = \frac{\hbar\Gamma}{8}\,\frac{1+4\delta^2}{|\delta|}$$

Il minimo si trova derivando: $\delta = -\tfrac12$, mezza larghezza sotto la riga, e

$$k_BT_D = \frac{\hbar\Gamma}{2}$$

Per il rubidio sono **146 µK**. Il laboratorio fa lo stesso esperimento con centinaia di atomi, un fotone alla volta.`, { lab: 'raffreddamento', title: 'Laboratorio: raffredda una nube di atomi' }] }] },
  { title: 'Intrappolare', parts: [{ title: 'La trappola magneto-ottica', blocks: [r`
La melassa rallenta ma non trattiene: gli atomi si allontanano piano. Due bobine con correnti opposte creano un campo magnetico nullo al centro e crescente verso l'esterno. Il campo sposta la riga ([effetto Zeeman](/fondamenti/fisica/spin)) in modo che un atomo fuori centro assorba di più dal fascio che lo riporta indietro. Attrito e richiamo insieme: una **molla immersa nel miele**.`, { figure: 'TrapScheme', caption: 'Sei fasci e due bobine. In pochi secondi si raccolgono da milioni a miliardi di atomi.' }, { photo: 'nube', caption: 'Una nube di rubidio sospesa in una cella di vetro, all’Istituto Max Planck di ottica quantistica. Il puntino rosso è la luce riemessa dagli atomi.' }] }] },
  { title: 'Sotto il limite', parts: [
    { title: 'Sisifo', blocks: [r`
Nel 1988 il gruppo di William Phillips misura la temperatura di una melassa di sodio e la trova **sei volte più bassa** del limite Doppler. Un errore a favore, evento raro in fisica.

La spiegazione arriva da Claude Cohen-Tannoudji e Jean Dalibard. Un atomo vero ha più livelli fondamentali. Nella luce dei fasci opposti le loro energie formano colline e valli, sfasate tra loro. L'atomo sale una collina perdendo velocità, e proprio in cima la luce lo trasferisce nella valle dell'altro livello. Poi ricomincia a salire. È il mito di **Sisifo**, e porta a pochi milionesimi di grado.`] },
    { title: 'L’ultimo fotone e oltre', blocks: [r`
Finché si usa luce, ogni emissione dà almeno un calcio. È il **limite di rinculo**, $k_BT_r = \hbar^2k^2/m$: 0,36 µK per il rubidio.

Per scendere ancora si spegne il laser e si fa come con una tazza di caffè: si lasciano andare gli atomi più veloci, e quelli rimasti si riequilibrano a temperatura minore. È il **raffreddamento per evaporazione**. Quando la lunghezza d'onda degli atomi supera la distanza tra loro, si fondono in un'unica onda: il condensato previsto da [Bose](/scienziati/bose) ed Einstein.`, { photo: 'condensato', caption: 'Velocità degli atomi di rubidio prima, durante e dopo la condensazione, 1995. Il picco stretto sono atomi tutti nello stesso stato, a pochi miliardesimi di grado.' }] }] },
  single('Storia', { table: ['Anno', 'Che cosa'], rows: [['1975', 'proposta del raffreddamento Doppler, per atomi e per ioni'], ['1978', 'primi ioni raffreddati con il laser'], ['1985', 'Steven Chu ottiene la prima melassa ottica, con il sodio'], ['1987', 'prima trappola magneto-ottica'], ['1988', 'Phillips scende sotto il limite Doppler'], ['1995', 'Cornell e Wieman: condensato di circa 2000 atomi di rubidio, a 20 nK'], ['1997', 'Nobel a Chu, Cohen-Tannoudji e Phillips'], ['2001', 'Nobel a Cornell, Ketterle e Wieman per i condensati'], ['2021', 'al CERN il primo anti-atomo raffreddato con il laser'], ['2024', 'al CERN il positronio']] }),
  { title: 'Al CERN', parts: [
    { title: 'Un chiarimento', blocks: [{ title: 'Non è una tecnica nata al CERN', note: r`Il raffreddamento laser è stato sviluppato nei laboratori di fisica atomica. Al CERN **non** serve a raffreddare l'LHC, i cui magneti sono tenuti a 1,9 K da elio liquido. Lo usano gli esperimenti sull'antimateria, dove si lavora con pochi atomi quasi fermi invece che con fasci velocissimi.` }] },
    { title: 'ALPHA: anti-idrogeno', blocks: [r`
L'anti-idrogeno è un antiprotone con un positrone attorno. Va tenuto in una trappola magnetica, senza toccare le pareti, perché si annichilerebbe. Più è freddo, più la sua luce si misura con precisione.

La difficoltà è la lunghezza d'onda: la transizione 1s–2p è a **121,6 nm**, nell'ultravioletto lontano, dove l'aria è opaca e i laser sono debolissimi. Nel 2021 ALPHA illumina gli anti-atomi per ore e riduce la loro energia tipica di **oltre dieci volte**. Molti scendono sotto un milionesimo di elettronvolt, l'equivalente di 0,012 gradi sopra lo zero assoluto.

Il calcio di un fotone qui è enorme: 3,3 m/s, contro 6 mm/s per il rubidio. L'atomo è quasi novanta volte più leggero e la luce ha una lunghezza d'onda sei volte minore.`] },
    { title: 'Raffreddare per contatto', blocks: [r`
Per formare anti-idrogeno servono anche positroni freddi, che però non hanno righe da colpire con il laser. ALPHA li mescola nella stessa trappola a **ioni di berillio raffreddati con il laser**: gli ioni fanno da frigorifero. I positroni scendono a −266 °C e la produzione diventa otto volte più rapida: oltre 15.000 anti-atomi in meno di sette ore, contro le dieci settimane di prima. Il risultato è del novembre 2025.`] },
    { title: 'AEgIS: positronio', blocks: [r`
Il positronio è un elettrone legato a un positrone, senza nucleo. Vive 142 miliardesimi di secondo: bisogna raffreddarlo prima che sparisca. Nel 2024 AEgIS usa un solo impulso di 70 ns, con uno spettro largo per colpire insieme atomi di velocità diverse, e scende da **380 a 170 K**. Sembra poco freddo, ma è l'atomo più leggero che esista, e una nube fredda di positronio servirebbe a produrre anti-idrogeno in quantità.

Il seguito è nel capitolo sull'[antimateria al CERN](/cern/antimateria).`] }] },
  single('A che cosa serve', { cards: [
    { name: 'Orologi', text: 'Atomi lenti si osservano più a lungo, e la loro frequenza si misura meglio. Gli orologi che definiscono il secondo lanciano in alto una nube di cesio raffreddata.' },
    { name: 'Sensori di gravità', text: 'Una nube fredda si comporta come un’onda e può interferire con sé stessa. Se ne ricavano gravimetri che cercano cavità, falde e giacimenti.' },
    { name: 'Computer quantistici', text: 'Nelle macchine a ioni e ad atomi neutri ogni qubit è un atomo raffreddato con il laser e tenuto fermo da campi o da fasci di luce.' },
    { name: 'Simulare materiali', text: 'Atomi freddi in una griglia di luce imitano gli elettroni in un cristallo, ma si possono vedere uno per uno.' }] }, r`
A questa tecnica si devono anche le misure di dislivello con gli orologi, nel capitolo [Il tempo in montagna](/relativita/quota).`),
  single('Esercizi e fonti', { exercises: [
    { level: 'Base', ask: r`Quanti fotoni servono per fermare un atomo di sodio da 600 m/s? $\lambda = 589$ nm, $m = 3{,}82\cdot10^{-26}$ kg.`, answer: r`$v_r = 6{,}626\cdot10^{-34}/(3{,}82\cdot10^{-26}\cdot5{,}89\cdot10^{-7}) = 2{,}9\cdot10^{-2}$ m/s. Servono $600/0{,}029 \simeq 20\,000$ fotoni.` },
    { level: 'Intermedio', ask: r`Calcola il limite Doppler dell'anti-idrogeno, con vita del livello 2p di 1,6 ns, e confrontalo con il limite di rinculo.`, answer: r`$\Gamma = 6{,}3\cdot10^8$ s⁻¹, $T_D = \hbar\Gamma/2k_B = 2{,}4$ mK. Con $v_r = 3{,}26$ m/s, $T_r = mv_r^2/k_B = 1{,}3$ mK. Sono quasi uguali: per l'idrogeno ogni fotone conta, e scendere molto sotto con la luce non si può.` },
    { level: 'Avanzato', ask: r`Di quanto va spostato il laser per frenare atomi di rubidio a 300 m/s? Che cosa succede mentre rallentano?`, answer: r`L'effetto Doppler è $v/\lambda = 300/7{,}8\cdot10^{-7} = 385$ MHz, cioè 63 volte la larghezza naturale di 6 MHz. Rallentando, l'atomo esce subito dalla risonanza. Si rimedia variando la frequenza del laser oppure con un campo magnetico che cambia lungo il percorso, il rallentatore Zeeman.` }] }, r`
Fonti: [Nobel 1997](https://www.nobelprize.org/prizes/physics/1997/press-release/), [Nobel 2001](https://www.nobelprize.org/prizes/physics/2001/press-release/), [CERN, ALPHA 2021](https://home.cern/alpha-cools-antimatter-using-laser-light-for-the-first-time/), [CERN, ioni di berillio, 2025](https://home.cern/breakthrough-antimatter-production/), [CERN, AEgIS 2024](https://home.cern/aegis-experiment-paves-way-new-set-antimatter-studies-laser-cooling-positronium/), [CERN Courier, il positronio](https://cerncourier.com/a/the-promise-of-laser-cooled-positronium/).`),
] }
