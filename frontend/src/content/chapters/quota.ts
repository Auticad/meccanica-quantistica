import { single, type ChapterData } from './types.ts'

const r = String.raw

export const QUOTA: ChapterData = { id: 'quota', title: 'Il tempo in montagna', minutes: 14, summary: 'Un orologio in vetta corre più di uno in pianura. La differenza è di pochi miliardesimi di secondo al giorno, ma si misura, si calcola con una formula brevissima e oggi serve a fare le carte geografiche.', sections: [
  { title: 'Più in alto, più in fretta', parts: [
    { title: 'Che cosa succede', blocks: [r`
Porta un orologio perfetto in un rifugio, lascia l'altro in pianura e dopo un mese confrontali. Quello salito in montagna è **avanti**. Non è un guasto, né un effetto del freddo o della pressione: in alto il tempo scorre davvero più in fretta, per gli atomi, per il cuore, per tutto.

Vicino alla Terra ogni chilometro di dislivello vale circa **9,4 nanosecondi al giorno**, cioè 3,4 microsecondi all'anno.`, { figure: 'MountainClocks', caption: 'Anticipo di un orologio in quota rispetto a uno al livello del mare. Raddoppiando la quota raddoppia l’anticipo.' }, r`
**Chi vive in montagna invecchia prima?** Sì, ma di niente. Dopo 80 anni a 2000 metri ha vissuto mezzo millesimo di secondo in più di chi è rimasto al mare. Aria, dieta e abitudini contano miliardi di volte di più.`] },
    { title: 'Che cosa non c’entra', blocks: [r`
- **La gravità più debole.** Tra mare e vetta $g$ cambia di pochissimo. Conta il **dislivello**, cioè l'energia che serve per salire, non quanto forte si è attratti.
- **Il tipo di orologio.** Un pendolo in quota rallenta, perché $g$ è un po' minore: è un effetto meccanico, molto più grande e di segno opposto. Per vedere quello relativistico serve un orologio che non dipenda dalla gravità, come un atomo.
- **La velocità.** È un effetto distinto, trattato nel laboratorio [Orologi](/relativita/orologi). In montagna e in pianura si è entrambi fermi rispetto al suolo.`] }] },
  { title: 'Perché', parts: [
    { title: 'Con un razzo', blocks: [r`
Einstein ci arriva nel 1907 con un ragionamento semplice. In un razzo chiuso che accelera non si può distinguere la spinta del motore dal peso: è il **principio di equivalenza**.`, { figure: 'Elevator', caption: 'Un segnale parte dall’orologio in basso. Mentre sale, l’orologio in alto fugge via e lo riceve più lento. Per il principio di equivalenza lo stesso vale in un edificio.' }, r`
Nel razzo lungo $h$, con accelerazione $g$:

1. la luce impiega $t = h/c$ ad arrivare in cima;
2. intanto la cima ha guadagnato velocità $\Delta v = gt = gh/c$;
3. allontanandosi, riceve una frequenza più bassa per effetto Doppler: $\dfrac{\Delta\nu}{\nu} = -\dfrac{\Delta v}{c} = -\dfrac{gh}{c^2}$.

Chi sta in alto vede arrivare, per ogni miliardo di battiti dell'orologio basso, un po' meno battiti di quanti ne conti il suo. Nessun battito si perde per strada. L'unica conclusione possibile è che **l'orologio in basso ne produce di meno**:

$$\frac{\Delta t}{t} = \frac{gh}{c^2}$$`] },
    { title: 'Con la metrica', blocks: [r`
La relatività generale lo conferma. Attorno a una massa sferica un orologio fermo a distanza $r$ dal centro segna

$$d\tau = \sqrt{1-\frac{2GM}{rc^2}}\;dt$$

Per la Terra $2GM/rc^2 \simeq 1{,}4\cdot10^{-9}$ è minuscolo, e la radice si sviluppa in $1-GM/rc^2$. Il rapporto tra due quote $h_1$ e $h_2$ diventa

$$\frac{\Delta t}{t} = \frac{GM}{c^2}\left(\frac{1}{R+h_1}-\frac{1}{R+h_2}\right) = \frac{\Delta\Phi}{c^2}$$

cioè la differenza di potenziale gravitazionale divisa per $c^2$. Se $h$ è piccolo rispetto al raggio $R$ della Terra, con $g = GM/R^2$ si ritrova $gh/c^2$. All'altezza dell'Everest l'errore dell'approssimazione è lo 0,14%.

**Un passo in più.** Un oggetto lasciato libero segue il percorso che rende massimo il proprio tempo. Dato che in alto si guadagna tempo ma per salire bisogna muoversi, e il moto ne fa perdere, il compromesso migliore è una parabola. La caduta dei gravi viene da qui, come racconta la [rete della gravità](/relativita/rete).`] }] },
  { title: 'Formule svolte', parts: [
    { title: 'Torino e Plateau Rosa', blocks: [r`
**Dati.** Quote 250 m e 3500 m, quindi $h = 3250$ m. $g = 9{,}81$ m/s², $c = 2{,}998\cdot10^8$ m/s.

**1.** Differenza relativa:

$$\frac{gh}{c^2} = \frac{9{,}81\cdot3250}{(2{,}998\cdot10^8)^2} = \frac{3{,}188\cdot10^4}{8{,}988\cdot10^{16}} = 3{,}55\cdot10^{-13}$$

**2.** Un giorno dura $86\,400$ s:

$$\Delta t = 3{,}55\cdot10^{-13}\cdot86\,400 = 3{,}06\cdot10^{-8}\ \text{s} \simeq 31\ \text{ns}$$

**3.** Che cosa vuol dire: in 31 ns la luce percorre 9 metri.`] },
    { title: 'Una vita sul Monte Bianco', blocks: [r`
**Dati.** $h = 4806$ m, durata 80 anni, cioè $80\cdot3{,}156\cdot10^7 = 2{,}52\cdot10^9$ s.

$$\frac{gh}{c^2} = \frac{9{,}81\cdot4806}{8{,}988\cdot10^{16}} = 5{,}25\cdot10^{-13}, \qquad \Delta t = 5{,}25\cdot10^{-13}\cdot2{,}52\cdot10^9 = 1{,}3\cdot10^{-3}\ \text{s}$$

In tutta la vita si guadagna **poco più di un millesimo di secondo**.`] },
    { title: 'Un volo di linea', blocks: [r`
In aereo i due effetti si oppongono. A 11 km, 250 m/s, per 10 ore ($3{,}6\cdot10^4$ s):

$$\text{quota:}\quad \frac{gh}{c^2} = 1{,}20\cdot10^{-12} \;\Rightarrow\; +43\ \text{ns}$$

$$\text{velocità:}\quad -\frac{v^2}{2c^2} = -\frac{6{,}25\cdot10^4}{1{,}80\cdot10^{17}} = -3{,}5\cdot10^{-13} \;\Rightarrow\; -12{,}5\ \text{ns}$$

Il totale è circa **+31 ns**: chi vola invecchia di più. Il conto vero dipende anche dalla direzione, perché verso est ci si somma alla rotazione della Terra e verso ovest ci si sottrae. È l'esperimento di Hafele e Keating del 1971, con orologi al cesio su aerei di linea.`] },
    { title: 'E la rotazione della Terra?', blocks: [r`
All'equatore ci si muove a 465 m/s, al polo si è fermi. L'effetto della velocità vale

$$-\frac{v^2}{2c^2} = -\frac{465^2}{1{,}80\cdot10^{17}} = -1{,}2\cdot10^{-12} \;\Rightarrow\; -104\ \text{ns al giorno}$$

Un orologio all'equatore dovrebbe restare indietro. Ma la Terra è schiacciata: all'equatore si sta 21 km più lontani dal centro, e questo fa **guadagnare** tempo. I due effetti si annullano **esattamente**, perché la superficie del mare è quella su cui la somma di gravità e forza centrifuga è costante.

Conseguenza: **tutti gli orologi al livello del mare battono insieme**, a ogni latitudine. Per questo la quota si conta dal mare, e per questo il tempo mondiale è definito lì.`] },
    { title: 'Tabella', blocks: [{ table: ['Dislivello', 'Differenza relativa', 'In un giorno', 'In un anno'], rows: [
      ['1 cm', r`$1{,}1\cdot10^{-18}$`, '0,09 ps', '34 ps'], ['1 m, pavimento e tavolo', r`$1{,}1\cdot10^{-16}$`, '9,4 ps', '3,4 ns'], ['30 m, dieci piani', r`$3{,}3\cdot10^{-15}$`, '0,28 ns', '0,10 µs'], ['1000 m', r`$1{,}1\cdot10^{-13}$`, '9,4 ns', '3,4 µs'], ['4806 m, Monte Bianco', r`$5{,}2\cdot10^{-13}$`, '45 ns', '17 µs'], ['8849 m, Everest', r`$9{,}6\cdot10^{-13}$`, '83 ns', '30 µs']] }] }] },
  single('Laboratorio', { lab: 'quota', title: 'Laboratorio: due orologi a quote diverse' }, r`
**Che cosa provare.** Scegli «Torino e Plateau Rosa» e confronta con il conto svolto. Poi passa al grafico fino a 40.000 km: la retta $gh/c^2$ si stacca dalla curva vera, perché lontano dalla Terra la gravità si indebolisce. Un satellite GPS si trova dove la curva ha già piegato.`),
  { title: 'Come si è misurato', parts: [
    { title: 'L’esperimento italiano', blocks: [{ photo: 'plateau', caption: 'Plateau Rosa, a quasi 3500 metri, tra Valle d’Aosta e Svizzera. Qui nel 1975 fu portato un orologio atomico al cesio.' }, r`
A metà degli anni Settanta Luigi Briatore e Sigfrido Leschiutta, dell'Istituto elettrotecnico nazionale di Torino, confrontano due orologi al cesio: uno in città, a 250 m, l'altro nel laboratorio di Plateau Rosa, a 3500 m. La differenza misurata sta tra **33,8 e 36,5 ns al giorno**.

La formula ne prevede 31. Gli autori, tenendo conto degli errori possibili, conclusero che non c'era contrasto con la relatività generale. Fu tra i primi confronti diretti tra due orologi a terra, senza razzi né aerei.`] },
    { title: 'Da una torre a un millimetro', blocks: [{ table: ['Anno', 'Chi e dove', 'Dislivello'], rows: [
      ['1960', 'Pound e Rebka, torre dell’Università di Harvard, con raggi gamma', '22,5 m'], ['1971', 'Hafele e Keating, orologi su aerei di linea', 'circa 9 km'], ['1975', 'Briatore e Leschiutta, Torino e Plateau Rosa', '3250 m'], ['1976', 'Gravity Probe A, orologio su un razzo', '10.000 km'], ['2010', 'NIST, due orologi ad alluminio in laboratorio', '33 cm'], ['2018', 'orologio trasportabile nel tunnel del Fréjus, confrontato con Torino', 'circa 1000 m'], ['2020', 'due orologi trasportabili sulla torre Skytree di Tokyo', '450 m'], ['2022', 'JILA, dentro una sola nube di stronzio', '1 mm']] }, r`
Nell'ultimo caso la parte alta e quella bassa dello **stesso** campione di atomi segnano tempi diversi.

A novembre 2026 un gruppo tedesco ha usato il punto sulla rotazione visto prima: due orologi a latitudini diverse, dove gravità e forza centrifuga si compensano in parte. Così la verifica raddoppia di precisione, a **4,6 parti su centomila**, la migliore ottenuta a terra.`] }] },
  { title: 'A che cosa serve', parts: [{ title: 'Oggi', blocks: [{ cards: [
    { name: 'Misurare le quote', text: r`Con un orologio preciso a $10^{-18}$ si legge un dislivello di un centimetro senza guardare il terreno. Due Paesi separati dal mare possono così accordare le loro altezze sul livello del mare.` },
    { name: 'Il tempo mondiale', text: 'Gli orologi campione stanno a quote diverse. Quello del NIST a Boulder, a circa 1650 m, corre 16 ns al giorno di troppo: prima di fare la media si riporta tutto al livello del mare.' },
    { name: 'Vulcani e falde', text: 'Il magma o l’acqua che si spostano sottoterra cambiano il potenziale. Una rete di orologi potrebbe accorgersene. Per ora è un progetto, non un servizio.' },
    { name: 'ACES', text: 'Da aprile 2025 sulla Stazione spaziale c’è PHARAO, un orologio che usa atomi di cesio raffreddati con il laser. Si confronta con quelli a terra per verificare la formula.' },
    { name: 'Una nuova definizione di secondo', text: 'Il percorso internazionale punta a sostituire il cesio con una transizione ottica attorno al 2030. A quella precisione la quota dell’orologio va conosciuta al centimetro.' },
    { name: 'L’ora della Luna', text: 'Sulla Luna un orologio corre circa 56 µs al giorno più che sulla Terra. Per le missioni future serve un tempo lunare ufficiale.' }] }, r`
Gli orologi che permettono tutto questo funzionano con atomi quasi fermi: come si ottengono è nel capitolo [Raffreddare gli atomi](/laser/raffreddamento).`] }] },
  single('Esercizi e fonti', { exercises: [
    { level: 'Base', ask: r`Quanto anticipa in un anno un orologio in un rifugio a 2500 m rispetto a uno al mare?`, answer: r`$gh/c^2 = 9{,}81\cdot2500/8{,}988\cdot10^{16} = 2{,}73\cdot10^{-13}$. Per $3{,}156\cdot10^7$ s: $8{,}6\cdot10^{-6}$ s, circa 8,6 µs.` },
    { level: 'Intermedio', ask: r`Un orologio al cesio ha incertezza relativa $10^{-13}$, uno ottico $10^{-18}$. Quale dislivello può vedere ciascuno?`, answer: r`$h = uc^2/g$. Con $10^{-13}$: $8{,}988\cdot10^{16}\cdot10^{-13}/9{,}81 = 916$ m. Con $10^{-18}$: 9 mm. Per questo negli anni Settanta serviva una montagna e oggi basta un tavolo.` },
    { level: 'Intermedio', ask: r`A quale velocità un'auto annulla l'anticipo dovuto a un valico a 2000 m?`, answer: r`Si pone $v^2/2c^2 = gh/c^2$, da cui $v = \sqrt{2gh} = \sqrt{2\cdot9{,}81\cdot2000} = 198$ m/s, cioè 713 km/h. È la stessa velocità con cui si arriverebbe a terra cadendo da 2000 m senz'aria: non è un caso, i due effetti misurano la stessa energia.` },
    { level: 'Avanzato', ask: r`Mostra che, salendo all'infinito, l'anticipo giornaliero tende a un massimo e calcolalo.`, answer: r`$\dfrac{\Delta t}{t} = \dfrac{GM}{c^2}\left(\dfrac1R-\dfrac1{R+h}\right) \to \dfrac{GM}{Rc^2}$. Con $GM = 3{,}986\cdot10^{14}$ e $R = 6{,}371\cdot10^6$: $6{,}96\cdot10^{-10}$, cioè 60 µs al giorno. È quanto il nostro tempo resta indietro rispetto a chi è lontano da ogni massa, contando la sola Terra.` }] }, r`
Fonti: [Briatore e Leschiutta, 1977](https://ui.adsabs.harvard.edu/abs/1977NCimB..37..219B/abstract), [APS, l'esperimento di Pound e Rebka](https://physics.aps.org/story/v16/st1), [NIST, 33 centimetri](https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale), [l'orologio trasportabile al Fréjus](https://arxiv.org/abs/1705.04089), [RIKEN, Skytree](https://www.riken.jp/en/news_pubs/research_news/pr/2020/20200407_2/index.html), [JILA, un millimetro](https://arxiv.org/abs/2109.12238), [orologi a latitudini diverse, 2026](https://arxiv.org/abs/2611.27588), [ESA, ACES](https://www.esa.int/articles/about-us/directorates/human-and-robotic-exploration/aces-atomic-clock-ensemble-in-space), [BIPM, il nuovo secondo](https://www.bipm.org/en/faq-redefinition-second).`),
] }
