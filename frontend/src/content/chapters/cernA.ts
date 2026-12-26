import { single, type ChapterData } from './types.ts'

const r = String.raw

export const CERN_A: ChapterData[] = [
  { id: 'storia', title: 'La storia', minutes: 4, summary: 'Nasce da un’Europa in macerie, con due obiettivi: non perdere gli scienziati e dare a ex nemici qualcosa da fare insieme. Settant’anni dopo ci lavora mezzo mondo.', sections: [
    { title: 'La nascita', parts: [
      { title: 'Un laboratorio per la pace', blocks: [r`
Dopo la guerra i fisici europei emigrano negli Stati Uniti e nessun Paese, da solo, può permettersi gli acceleratori che servono. Nel dicembre 1949 [de Broglie](/scienziati/de-broglie) propone un laboratorio comune. Tra chi lo costruisce davvero ci sono Pierre Auger, [Niels Bohr](/scienziati/bohr) ed **Edoardo Amaldi**, allievo di Fermi, che ne è il primo segretario generale.

- **Dicembre 1951.** Una riunione dell'UNESCO approva la creazione di un consiglio: *Conseil Européen pour la Recherche Nucléaire*. Da qui la sigla.
- **1° luglio 1953.** Dodici Paesi fondatori firmano la convenzione, Italia compresa.
- **29 settembre 1954.** La convenzione entra in vigore: è la data di nascita ufficiale.
- **10 giugno 1955.** Prima pietra a Meyrin, vicino a Ginevra.

La convenzione vieta ogni attività militare e impone di pubblicare tutti i risultati.`] },
      { title: 'Il nome', blocks: [r`
«Nucleare» descriveva la fisica degli anni Cinquanta. Oggi si studiano le particelle **dentro** i protoni, e il nome corretto sarebbe Laboratorio europeo di fisica delle particelle. La sigla è rimasta.`, { photo: 'aereo', caption: 'Il tracciato dell’LHC tra Francia e Svizzera, circa 100 metri sotto i campi. Sullo sfondo il lago di Ginevra e il Monte Bianco.' }] }] },
    { title: 'Le macchine', parts: [{ title: 'Sempre più grandi', blocks: [{ table: ['Anno', 'Macchina', 'Perché conta'], rows: [
      ['1957', 'Sincrociclotrone, 600 MeV', 'il primo acceleratore'], ['1959', 'Protosincrotrone, PS, 28 GeV', 'per pochi mesi il più potente al mondo; funziona ancora'], ['1971', 'ISR', 'i primi scontri frontali tra protoni'], ['1976', 'SPS, 7 km', 'trasformato nel 1981 in collisore di protoni e antiprotoni'], ['1989', 'LEP, 27 km', 'elettroni e positroni; conta le famiglie di particelle'], ['2008', 'LHC, nello stesso tunnel del LEP', 'la più alta energia mai raggiunta'], ['2030', 'LHC ad alta luminosità', 'in costruzione']] }, r`
Nessuna macchina viene buttata: ognuna diventa il primo stadio della successiva.`] }] },
    { title: 'Il web', parts: [{ title: 'Una proposta «vaga ma interessante»', blocks: [{ photo: 'server', caption: 'Il computer di Tim Berners-Lee, primo server web. L’etichetta chiede di non spegnerlo.' }, r`
Nel marzo 1989 Tim Berners-Lee, informatico al CERN, propone un sistema per collegare i documenti di migliaia di ricercatori. Alla fine del 1990 funzionano il primo server, il primo browser e la prima pagina. Il 30 aprile 1993 il CERN rinuncia ai diritti e mette tutto a disposizione di chiunque.

Non era un obiettivo della ricerca. È il caso più citato di ricaduta imprevista, e anche quello che si presta di più a esagerazioni: Internet esisteva già, il CERN ha inventato il **web**, cioè pagine, indirizzi e collegamenti che la usano.`] }] },
    single('Fonti', r`
Fonti: [CERN, la nostra storia](https://home.cern/about/who-we-are/our-history), [CERN, i Paesi membri](https://home.cern/about/who-we-are/our-governance/member-states), [CERN, le ricadute](https://home.cern/about/what-we-do/our-impact).`),
  ] },

  { id: 'struttura', title: 'Com’è organizzato', minutes: 4, summary: 'Venticinque Stati, 2500 dipendenti, migliaia di ospiti e una catena di acceleratori in cui ogni anello alimenta il successivo.', sections: [
    { title: 'Chi decide e chi paga', parts: [
      { title: 'Il governo', blocks: [r`
- **Il Consiglio** è l'autorità massima. Ogni Stato membro ha due delegati, uno del governo e uno scienziato, ma **un solo voto**.
- **Il direttore generale** dura in carica cinque anni. Dal gennaio 2026 è il britannico Mark Thomson, dopo i dieci anni di Fabiola Gianotti, la prima donna. Due italiani prima di lei: Carlo Rubbia e Luciano Maiani.
- **Gli esperimenti** sono collaborazioni autonome, con centinaia di università. Il CERN ospita e fornisce i fasci, non è il loro padrone.

I Paesi membri sono **25**, la Slovenia è l'ultima entrata, nel 2025. Altri 11 sono associati, tra cui India, Brasile, Turchia e Ucraina.`] },
      { title: 'Il bilancio', blocks: [r`
Per il 2026 i contributi degli Stati ammontano a **1232 milioni di franchi**, in proporzione alla ricchezza di ciascuno. L'Italia ne versa 118,8, il 9,6%: circa **2 franchi per abitante all'anno**.

Il personale dipendente è di circa 2500 persone: tecnici, ingegneri, informatici, e solo una piccola parte di fisici. I ricercatori che usano le macchine sono molti di più, ma restano dipendenti delle loro università. L'elettricità richiesta è 1,3 TWh all'anno, quanto circa 480.000 famiglie italiane.`] }] },
    { title: 'La catena degli acceleratori', parts: [{ title: 'Dalla bombola all’LHC', blocks: [r`
Tutto comincia da una bombola di idrogeno grande come un estintore. Un campo elettrico prepara ioni, e poi ogni macchina porta l'energia fin dove la successiva può riceverla.`, { figure: 'AcceleratorChain', caption: 'Lo schema non è in scala. Le linee tratteggiate sono le deviazioni verso altri esperimenti: gran parte dei protoni non arriva mai all’LHC.' }, { table: ['Macchina', 'Energia finale', 'Quota della velocità della luce'], rows: [['Linac4', '160 MeV', '52%'], ['Booster', '2 GeV', '94,8%'], ['PS', '26 GeV', '99,93%'], ['SPS', '450 GeV', '99,9998%'], ['LHC', '6800 GeV', '99,999999%']], caption: 'L’energia cresce quarantamila volte, la velocità solo del doppio: vicino a c l’energia aggiunta aumenta l’impulso, quasi più la velocità.' }] }] },
    { title: 'Non solo LHC', parts: [{ title: 'Gli altri impianti', blocks: [{ cards: [
      { name: 'ISOLDE', text: 'Produce nuclei instabili, che in natura si formano nelle stelle. Ne ricava anche isotopi per la medicina, con l’impianto MEDICIS.' },
      { name: 'Fabbrica di antimateria', text: 'Rallenta antiprotoni invece di accelerarli. È l’unico posto al mondo dove si possono studiare fermi.' },
      { name: 'n_TOF', text: 'Un fascio di neutroni per capire come si sono formati gli elementi pesanti e come trattare le scorie nucleari.' },
      { name: 'CLOUD', text: 'Una camera in cui si formano nubi artificiali: studia il ruolo dei raggi cosmici e dei vapori nel clima.' },
      { name: 'AWAKE', text: 'Accelera elettroni con le onde in un plasma. Potrebbe rendere gli acceleratori molto più corti.' },
      { name: 'Centro di controllo', text: 'Una sola sala con 39 postazioni guida fasci, freddo ed elettricità di tutto il complesso.' }] }] }] },
    single('Fonti', r`
Fonti: [CERN, i Paesi membri](https://home.cern/about/who-we-are/our-governance/member-states), [contributi per il 2026](https://fap-dep.web.cern.ch/2026-annual-contributions-to-cern-budget/), [CERN, chi siamo](https://home.cern/about/who-we-are/), [CERN, il complesso di acceleratori](https://home.cern/science/accelerators/accelerator-complex), [CERN, i numeri dell'LHC](https://home.cern/science/accelerators/large-hadron-collider/).`),
  ] },

  { id: 'lhc', title: 'Come funziona l’LHC', minutes: 7, summary: 'Due fasci sottili come un capello, lanciati in versi opposti per 27 chilometri, che devono incontrarsi al centesimo di millimetro undicimila volte al secondo.', sections: [
    { title: 'Accelerare e curvare', parts: [
      { title: 'I due compiti', blocks: [r`
**Accelerare** spetta ai campi elettrici. In ciascun fascio otto cavità superconduttrici danno una spinta a ogni giro. Bastano 20 minuti per passare da 450 a 6800 GeV.

**Curvare** spetta ai magneti: 1232 dipoli lunghi 15 metri. Il campo magnetico non dà energia, cambia solo la direzione. Altri 392 magneti, i quadrupoli, fanno da lenti e tengono il fascio stretto.`, { photo: 'tunnel', caption: 'I dipoli azzurri nel tunnel dell’LHC. Dentro ogni cilindro passano entrambi i fasci, in due tubi separati.' }] },
      { title: 'La formula che decide tutto', blocks: [r`
Una particella di carica $e$ e impulso $p$ in un campo $B$ percorre un cerchio di raggio $R$:

$$p = eBR \quad\Rightarrow\quad p\,[\text{GeV}/c] = 0{,}3\,B\,[\text{T}]\,R\,[\text{m}]$$

**Svolta per l'LHC.** I dipoli occupano due terzi dell'anello, quindi il raggio di curvatura è 2804 m, non 4243. Per 6800 GeV serve

$$B = \frac{6800}{0{,}2998\cdot2804} = 8{,}1\ \text{T}$$

circa 160.000 volte il campo terrestre. Ci vogliono 11.000 ampere, che in un filo normale fonderebbero il cavo. Da qui i **superconduttori**, tenuti a 1,9 K da circa 120 tonnellate di elio.

L'energia dipende dal prodotto $BR$: o magneti più forti, o un tunnel più lungo.`, { lab: 'anello', title: 'Laboratorio: progetta un acceleratore' }] }] },
    { title: 'Perché far scontrare due fasci', parts: [{ title: 'L’energia che serve davvero', blocks: [r`
Per creare particelle nuove conta l'energia misurata da chi vede lo scontro fermo. Se un fascio colpisce un bersaglio immobile, quasi tutta l'energia resta nel moto dei frammenti:

$$E_{cm} = \sqrt{2E\,m_pc^2} \quad\text{(bersaglio fermo)}, \qquad E_{cm} = 2E \quad\text{(due fasci opposti)}$$

**Svolta.** Con $E = 6800$ GeV: contro un protone fermo $\sqrt{2\cdot6800\cdot0{,}938} = 113$ GeV, meno della massa del bosone di Higgs. Con due fasci **13.600 GeV**. Per pareggiare con un bersaglio fermo servirebbe un fascio di cento milioni di GeV.

**In proporzioni umane** 13,6 TeV sono poca cosa: l'energia di uno spillo che cade da un paio di millimetri. Eccezionale è che stia nello spazio di un protone.`] }] },
    { title: 'Quanti scontri', parts: [
      { title: 'Pacchetti e luminosità', blocks: [r`
Il fascio non è continuo: sono circa 2500 pacchetti da 160 miliardi di protoni, distanti 7 metri. Quando due pacchetti si attraversano, quasi tutti passano oltre. Si scontrano in media **una sessantina di coppie**.

$$2500 \cdot 11\,245\ \text{giri/s} \simeq 28\ \text{milioni di incroci al secondo} \;\to\; 1{,}5\ \text{miliardi di scontri}$$

La **luminosità** misura quante occasioni si creano. Quella accumulata si conta in femtobarn inversi: uno corrisponde a circa centomila miliardi di scontri. Fino a giugno 2026 l'LHC ne ha prodotti quasi 550, quasi il doppio dei 300 previsti.`] },
      { title: 'Un fascio pericoloso', blocks: [r`
$$2500\cdot1{,}6\cdot10^{11}\cdot6{,}8\ \text{TeV} \simeq 4\cdot10^{8}\ \text{J}$$

È l'energia di un treno di 400 tonnellate a 160 km/h, in un filo più sottile di un capello. A fine corsa, o al primo segno di instabilità, il fascio viene deviato in tre decimillesimi di secondo contro un blocco di grafite lungo 8 metri.`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Quanti giri fa un protone in un'ora? L'anello è lungo 26.659 m.`, answer: r`$c/L = 2{,}998\cdot10^8/26\,659 = 11\,245$ giri al secondo, cioè 40 milioni all'ora: più di un miliardo di chilometri, sette volte la distanza dal Sole.` },
      { level: 'Intermedio', ask: r`Con lo stesso tunnel e magneti da 16 T, quale energia si raggiungerebbe?`, answer: r`$p = 0{,}2998\cdot16\cdot2804 = 13\,450$ GeV per fascio, 27 TeV nello scontro: il doppio di oggi.` },
      { level: 'Avanzato', ask: r`Quanto manca a un protone da 6800 GeV per raggiungere la velocità della luce?`, answer: r`$\gamma = 6800/0{,}938 = 7247$. $1-\beta \simeq 1/2\gamma^2 = 9{,}5\cdot10^{-9}$, cioè 2,9 m/s: il passo di una corsa leggera.` },
      { level: 'Avanzato', ask: r`Il LEP usava lo stesso tunnel con elettroni da 104,5 GeV. Perché non di più?`, answer: r`Una carica che curva emette luce, e perde a ogni giro un'energia $\propto (E/m)^4/R$. Per l'elettrone, 1836 volte più leggero del protone, erano circa 3,5 GeV per giro, il 3%. Raddoppiando l'energia la perdita cresce di 16 volte: più di un quarto dell'energia a ogni giro. Per questo il prossimo anello di elettroni sarebbe molto più lungo.` }] }, r`
Fonti: [CERN, l'LHC in numeri](https://home.cern/science/accelerators/large-hadron-collider/), [CERN Courier, la fine della terza presa dati](https://cerncourier.com/the-lhc-completes-its-third-run/), [CERN, l'inizio dei lavori](https://home.cern/cern-bids-farewell-to-the-lhc-and-enters-long-shutdown-3/).`),
  ] },

  { id: 'rivelatori', title: 'I rivelatori e gli esperimenti', minutes: 5, summary: 'Le particelle interessanti vivono troppo poco per essere viste. Se ne ricostruisce l’esistenza dai frammenti, come da un incidente si risale alle auto.', sections: [
    { title: 'Come si vede l’invisibile', parts: [
      { title: 'Strati uno dentro l’altro', blocks: [{ figure: 'DetectorLayers', caption: 'Ogni particella ha una firma: dove lascia una traccia e dove si ferma. I neutrini escono senza farsi notare e si deducono dall’energia mancante.' }, r`
1. Il **tracciatore**, immerso in un campo magnetico, segue le cariche: più la traccia è curva, minore è l'impulso.
2. I **calorimetri** assorbono la particella e ne misurano l'energia: prima elettroni e fotoni, poi protoni e neutroni.
3. Le **camere esterne** vedono i muoni, i soli a passare tutto.`] },
      { title: 'Ricostruire una massa', blocks: [r`
Una particella che decade in due fotoni di energia $E_1$, $E_2$ con angolo $\theta$ tra loro aveva massa

$$m = \frac{1}{c^2}\sqrt{2E_1E_2(1-\cos\theta)}$$

**Svolta.** Due fotoni da 80 e 65 GeV a 120°: $\sqrt{2\cdot80\cdot65\cdot1{,}5} = 125$ GeV. Un solo caso non prova nulla, perché coppie simili nascono di continuo da altri processi. Conta che molte coppie diano **lo stesso** valore: si forma un picco sopra un fondo regolare.`] },
      { title: 'Scegliere in fretta', blocks: [r`
Un esperimento non può registrare un miliardo di scontri al secondo. Un sistema automatico decide in pochi milionesimi di secondo che cosa tenere, e poi un gruppo di computer sceglie ancora: resta circa **un incrocio su diecimila**. I dati si distribuiscono a oltre 150 centri di calcolo nel mondo.`] }] },
    { title: 'I grandi esperimenti dell’LHC', parts: [
      { title: 'Quattro giganti', blocks: [{ photo: 'atlas', caption: 'ATLAS durante una manutenzione. È lungo 46 metri e alto 25: il più grande rivelatore mai costruito attorno a un collisore.' }, { table: ['Esperimento', 'Che cosa cerca', 'Particolarità'], rows: [
        ['ATLAS', 'tutto: Higgs, nuove particelle', '46 m per 25, 7000 tonnellate'], ['CMS', 'lo stesso, con tecniche diverse', 'più compatto e più pesante: 14.000 tonnellate, un magnete da 3,8 T'], ['ALICE', 'la materia dei primi istanti dopo il big bang', 'scontri tra nuclei di piombo'], ['LHCb', 'perché la materia ha vinto sull’antimateria', 'guarda solo in avanti, dove vanno i quark beauty']] }, r`
**Perché due che fanno lo stesso?** Per potersi smentire. ATLAS e CMS hanno strumenti e gruppi indipendenti: una scoperta vale quando la vedono entrambi.`] },
      { title: 'Quelli piccoli', blocks: [{ cards: [
        { name: 'TOTEM e LHCf', text: 'Studiano i protoni che si sfiorano appena e le particelle emesse quasi lungo il fascio. Servono anche a capire i raggi cosmici.' },
        { name: 'MoEDAL-MAPP', text: 'Cerca monopoli magnetici, cioè poli nord senza polo sud. Mai trovati.' },
        { name: 'FASER e SND@LHC', text: 'A 480 metri dallo scontro, dietro la roccia. Nel 2023 hanno visto i primi neutrini prodotti da un collisore.' }] }] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Una particella lascia una traccia nel tracciatore e si ferma nel calorimetro elettromagnetico. Che cos'è?`, answer: r`Un elettrone o un positrone: è carico, quindi lascia la traccia, e si ferma nel primo calorimetro. Il verso della curva dice quale dei due.` },
      { level: 'Intermedio', ask: r`In un campo di 3,8 T una traccia ha raggio di 10 m. Quanto vale l'impulso?`, answer: r`$p = 0{,}3\cdot3{,}8\cdot10 = 11{,}4$ GeV/c.` },
      { level: 'Avanzato', ask: r`Dimostra la formula della massa di due fotoni.`, answer: r`$m^2c^4 = (E_1+E_2)^2-|\vec p_1+\vec p_2|^2c^2$. Per i fotoni $p = E/c$, quindi $|\vec p_1+\vec p_2|^2c^2 = E_1^2+E_2^2+2E_1E_2\cos\theta$. Sottraendo restano $2E_1E_2(1-\cos\theta)$. La massa è la stessa per ogni osservatore: per questo si chiama invariante.` }] }, r`
Fonti: [CERN, gli esperimenti](https://home.cern/science/experiments), [CERN, l'LHC in numeri](https://home.cern/science/accelerators/large-hadron-collider/), [CERN, SND@LHC e i neutrini](https://home.cern/sndlhc-experiment-set-to-push-the-neutrino-frontier/).`),
  ] },
]
