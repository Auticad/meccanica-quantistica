import { single, type ChapterData } from './types.ts'

const r = String.raw

export const CERN_B: ChapterData[] = [
  { id: 'scoperte', title: 'Le scoperte', minutes: 9, summary: 'Tre delle diciassette particelle fondamentali sono state viste per la prima volta qui. Una quarta famiglia è stata esclusa, contando ciò che non si vede.', sections: [
    { title: 'Il quadro', parts: [{ title: 'Il modello standard', blocks: [{ figure: 'Particles', caption: 'Le particelle elementari note. Le ha trovate tutta la fisica mondiale: al CERN si devono W, Z e Higgs.' }, r`
La teoria che le descrive è una teoria quantistica dei campi, erede dell'equazione di [Dirac](/dirac/energie). Funziona da cinquant'anni, ma ha buchi noti: non contiene la gravità, non spiega la materia oscura, né perché esista più materia che antimateria.`] }] },
    { title: 'La forza debole', parts: [
      { title: '1973, le correnti neutre', blocks: [r`
La teoria di Glashow, Salam e Weinberg unisce elettromagnetismo e forza debole, e prevede un fenomeno mai visto: neutrini che urtano una particella **restando neutrini**. Il 19 luglio 1973 la camera a bolle Gargamelle ne annuncia le prime tracce. Era solo l'ottavo obiettivo in lista. Un esperimento americano prima conferma, poi smentisce, poi conferma di nuovo: l'accordo arriva nel 1974, e il Nobel ai tre teorici nel 1979.`] },
      { title: '1983, W e Z', blocks: [r`
La teoria indica anche le masse: circa 80 e 91 GeV, irraggiungibili per le macchine di allora. Carlo Rubbia propone di trasformare l'SPS in un collisore di protoni e antiprotoni. Il problema è che gli antiprotoni nascono pochi e disordinati. Simon van der Meer lo risolve con il **raffreddamento stocastico**: si misura lo scarto medio di un gruppo di particelle e, tagliando la strada attraverso l'anello, si manda dall'altra parte un impulso che lo corregge.

Nel 1983 gli esperimenti UA1 e UA2 vedono W e Z. Nobel a **Rubbia e van der Meer** l'anno dopo.`] },
      { title: '1989, tre famiglie e basta', blocks: [r`
La Z decade in ogni particella abbastanza leggera, neutrini compresi. I neutrini non si vedono, ma ogni tipo in più dà alla Z un modo in più di sparire: vive meno, e per il principio di [indeterminazione](/fondamenti/fisica/indeterminazione) la sua massa è più larga:

$$\Gamma_{tot} = \Gamma_{adroni}+3\,\Gamma_{leptoni}+N_\nu\,\Gamma_\nu = 1744+3\cdot84+N_\nu\cdot167\ \text{MeV}$$

**Svolta.** Si misura $\Gamma_{tot} = 2495$ MeV. Quindi $N_\nu = (2495-1744-252)/167 = 2{,}99$. Il risultato finale del LEP, con l'analisi completa, è **2,984 ± 0,008**.`, { lab: 'zeta', title: 'Laboratorio: conta i neutrini' }] }] },
    { title: 'Il bosone di Higgs', parts: [
      { title: 'Che cosa spiega', blocks: [r`
Nella teoria W e Z dovrebbero essere senza massa, come il fotone. Nel 1964 Robert Brout, François Englert e Peter Higgs propongono che lo spazio sia riempito da un campo: le particelle che vi interagiscono acquistano massa. Se il campo esiste, deve potersi increspare, e l'increspatura è una particella.

**Che cosa non spiega.** La massa di un protone viene per il 99% dall'energia dei quark e dei gluoni al suo interno, non dal campo di Higgs. Senza, però, gli elettroni sarebbero privi di massa e gli atomi non esisterebbero.`] },
      { title: '4 luglio 2012', blocks: [{ photo: 'evento', caption: 'Simulazione di un bosone di Higgs nel rivelatore CMS, fatta prima della scoperta per sapere che cosa cercare.' }, r`
ATLAS e CMS annunciano una particella nuova a circa **125 GeV**. La vita è di un decimillesimo di miliardesimo di miliardesimo di secondo: si vedono solo i prodotti. Uno dei canali più chiari, due fotoni, capita due volte su mille.

Si parla di scoperta oltre i **5 sigma**, quando il solo fondo darebbe un eccesso simile una volta su 3,5 milioni. La soglia è alta perché si guarda in molti punti, e in qualcuno il caso gioca sempre uno scherzo.`, { lab: 'picco', title: 'Laboratorio: scoperta o fluttuazione?' }, r`
Nel 2013 il Nobel va a Englert e Higgs. Brout era morto due anni prima.`] }] },
    { title: 'Il resto', parts: [
      { title: 'Altri risultati', blocks: [{ table: ['Anno', 'Che cosa'], rows: [
        ['1968', 'Georges Charpak inventa la camera a multifili, che sostituisce le fotografie con segnali elettronici; Nobel 1992'], ['1995', 'primi nove atomi di anti-idrogeno'], ['1999', 'conferma che i decadimenti dei kaoni distinguono materia e antimateria'], ['2010', 'prime misure del plasma di quark e gluoni all’LHC, un liquido quasi senza attrito'], ['2015', 'particelle fatte di cinque quark'], ['2024', '[entanglement](/entanglement/correlazioni) tra quark top'], ['2025', 'materia e antimateria decadono in modo diverso anche tra i barioni, la famiglia dei protoni: 2,45% di asimmetria']] }, r`
L'LHC ha scoperto anche più di 85 **adroni**, combinazioni nuove di quark già noti. Sono particelle composte, non elementari.`] },
      { title: 'Che cosa non si è trovato', blocks: [r`
Molti si aspettavano altro: particelle supersimmetriche, materia oscura, dimensioni nascoste. Dopo tre periodi di dati **non c'è traccia**. Non è un fallimento degli esperimenti, che hanno escluso intere classi di teorie, ma lascia la fisica senza un'indicazione chiara su dove guardare. È anche l'argomento principale di chi discute se costruire una macchina più grande.`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Perché la Z si può produrre da sola con elettroni e positroni a 91 GeV, e il W no?`, answer: r`La Z è neutra come la coppia che si annichila. Il W ha carica: per conservarla se ne devono creare due, W⁺ e W⁻, e serve almeno il doppio della sua massa, 161 GeV.` },
      { level: 'Intermedio', ask: r`Ricava la vita media della Z dalla sua larghezza, 2,495 GeV.`, answer: r`$\tau = \hbar/\Gamma = 6{,}58\cdot10^{-25}\ \text{GeV s}/2{,}495\ \text{GeV} = 2{,}6\cdot10^{-25}$ s. In quel tempo la luce non attraversa nemmeno un decimo di protone.` },
      { level: 'Avanzato', ask: r`Un'analisi ha 100 casi di segnale su 2500 di fondo. Quanti sigma sono? Di quanti dati in più c'è bisogno per arrivare a 5?`, answer: r`La fluttuazione del fondo è $\sqrt{2500} = 50$: $100/50 = 2$ sigma. Segnale e fondo crescono come i dati $L$, la fluttuazione come $\sqrt L$, quindi i sigma come $\sqrt L$. Servono $(5/2)^2 = 6{,}25$ volte i dati.` }] }, r`
Fonti: [CERN, cinquant'anni di scoperte elettrodeboli](https://home.cern/50-years-giant-electroweak-discoveries/), [CERN, il bosone Z](https://home.cern/science/physics/z-boson/), [CERN Courier, i risultati del LEP](https://cerncourier.com/a/leps-electroweak-leap/), [CERN, la fine dell'LHC come lo conosciamo](https://home.cern/cern-bids-farewell-to-the-lhc-and-enters-long-shutdown-3/), [CERN, materia e antimateria nei barioni](https://home.cern/new-piece-matter-antimatter-puzzle/), [ATLAS, entanglement tra quark top](https://atlas.cern/Updates/Press-Statement/Top-Entanglement).`),
  ] },

  { id: 'antimateria', title: 'La fabbrica di antimateria', minutes: 5, summary: 'Mentre l’LHC accelera, un altro anello frena. Serve a rispondere a una domanda semplice: perché esiste qualcosa invece di niente.', sections: [
    { title: 'Perché studiarla', parts: [{ title: 'Uno specchio quasi perfetto', blocks: [r`
L'antimateria esce dall'equazione di [Dirac](/dirac/energie): per ogni particella ne esiste una con la stessa massa e carica opposta. Il big bang avrebbe dovuto produrne in parti uguali, e tutto si sarebbe annichilato in luce. Invece è avanzata circa **una particella su un miliardo**: noi siamo fatti di quell'avanzo.

La teoria prevede che un anti-atomo emetta la stessa identica luce dell'atomo. Anche una differenza minima indicherebbe fisica nuova. Per cercarla servono anti-atomi fermi.`] }] },
    { title: 'Come si produce', parts: [{ title: 'Creare, frenare, raffreddare', blocks: [r`
1. **Creare.** Protoni da 26 GeV del PS colpiscono un bersaglio di iridio. Circa uno su un milione dà un antiprotone utilizzabile.
2. **Frenare.** L'*Antiproton Decelerator* li porta da un impulso di 3,6 GeV/c a un'energia di 5,3 MeV; dal 2018 l'anello ELENA prosegue fino a 100 keV.
3. **Raffreddare.** In ogni fase gli antiprotoni viaggiano accanto a un fascio di elettroni freddi e ordinati, a cui cedono il disordine.
4. **Intrappolare.** Campi elettrici e magnetici li tengono sospesi nel vuoto. BASE ne ha conservati alcuni per oltre un anno.
5. **Unire.** Mescolati a positroni, formano **anti-idrogeno**.`, { photo: 'antiprotoni', caption: 'L’anello che rallenta gli antiprotoni: magneti rossi e, dietro, uno dei sistemi di raffreddamento.' }, r`
Qui entra il **raffreddamento laser**: ALPHA lo usa sugli anti-atomi e sugli ioni che raffreddano i positroni, AEgIS sul positronio. La fisica è spiegata passo per passo in [Raffreddare gli atomi](/laser/raffreddamento).`] }] },
    { title: 'Gli esperimenti', parts: [
      { title: 'Chi fa che cosa', blocks: [{ table: ['Esperimento', 'Obiettivo'], rows: [
        ['ALPHA', 'luce emessa dall’anti-idrogeno, con precisione di parti su mille miliardi; caduta libera'], ['BASE', 'massa, carica e magnetismo dell’antiprotone; trappole trasportabili'], ['AEgIS', 'fasci di anti-idrogeno e positronio freddo'], ['ASACUSA', 'atomi di elio in cui un antiprotone sostituisce un elettrone'], ['GBAR', 'caduta di ioni di anti-idrogeno'], ['PUMA', 'portare antiprotoni a ISOLDE per esplorare la superficie di nuclei rari']] }] },
      { title: 'L’antimateria cade', blocks: [r`
Nel 2023 ALPHA apre la trappola in verticale e conta da che parte escono gli anti-atomi. Escono in basso, con accelerazione

$$a = (0{,}75\pm0{,}13\pm0{,}16)\,g$$

compatibile con $g$. L'antigravità, cara alla fantascienza, è esclusa. Resta da vedere se cade **esattamente** come la materia.`] },
      { title: 'Antimateria in camion', blocks: [r`
Il 24 marzo 2026 BASE carica su un camion una trappola con **92 antiprotoni**, le fa attraversare il CERN e riprende a misurare all'arrivo. Il motivo è pratico: i magneti della fabbrica disturbano le misure con fluttuazioni di un miliardesimo di tesla. L'obiettivo è consegnare antiprotoni a laboratori tranquilli, a cominciare da Düsseldorf.`] }] },
    single('Un’arma o un carburante?', { title: 'Il conto', note: r`Un grammo di antimateria con un grammo di materia libererebbe $2\cdot10^{-3}\cdot9\cdot10^{16} = 1{,}8\cdot10^{14}$ J, circa 43 chilotoni. Ma con dieci milioni di antiprotoni al minuto, il ritmo della fabbrica, per un grammo servirebbero oltre **cento miliardi di anni**. E produrla costa miliardi di volte l'energia che restituisce. Tutta quella mai fatta al CERN basterebbe ad accendere una lampadina per pochi minuti.` }),
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Quanta energia liberano i 92 antiprotoni del camion, se si annichilano tutti?`, answer: r`Ciascuno con un protone: $2\cdot938$ MeV. In tutto $92\cdot1876 = 1{,}7\cdot10^5$ MeV, cioè $2{,}8\cdot10^{-8}$ J. È circa un sesto dell'energia di moto di una zanzara in volo.` },
      { level: 'Avanzato', ask: r`Qual è l'energia minima di un protone contro un protone fermo per creare un antiprotone?`, answer: r`Si conserva il numero di barioni: $pp \to ppp\bar p$. Alla soglia le quattro particelle sono ferme tra loro: $E_{cm} = 4m_pc^2$. Con $E_{cm}^2 = 2m_pc^2(E+m_pc^2)$ si trova $E = 7m_pc^2$, cioè un'energia cinetica di $6m_pc^2 = 5{,}6$ GeV. Per questo l'antiprotone fu scoperto solo nel 1955, a Berkeley, con una macchina costruita apposta.` }] }, r`
Fonti: [CERN, l'antimateria in camion](https://home.cern/base-experiment-cern-succeeds-transporting-antimatter/), [CERN, ALPHA e la gravità](https://home.cern/alpha-experiment-at-cern-observes-the-influence-of-gravity-on-antimatter/), [CERN, ALPHA e il laser](https://home.cern/alpha-cools-antimatter-using-laser-light-for-the-first-time/), [CERN, ioni di berillio](https://home.cern/breakthrough-antimatter-production/), [CERN, AEgIS](https://home.cern/aegis-experiment-paves-way-new-set-antimatter-studies-laser-cooling-positronium/).`),
  ] },

  { id: 'oggi', title: 'I progetti attuali', minutes: 6, summary: 'A dicembre 2026 l’LHC è spento. Al suo posto si sta montando una macchina dieci volte più produttiva, e si discute di una lunga 91 chilometri.', sections: [
    { title: 'Adesso', parts: [{ title: 'La lunga pausa', blocks: [r`
Il 29 giugno 2026 l'LHC si è fermato per il **terzo lungo arresto**, il più grande cantiere dalla sua costruzione. A dicembre sono già usciti dal tunnel 48 magneti e 800 metri di condotte, circa 600 tonnellate, ai lati di ATLAS e CMS. Dieci metri più in alto, in gallerie nuove, sono in posa le condotte dell'elio.

Chi legge che «l'LHC sta facendo scontrare protoni» oggi legge una notizia vecchia. I fasci ripartiranno nel 2030, con la macchina nuova. Intanto si continua ad **analizzare** i dati raccolti, e i risultati escono ogni settimana.`] }] },
    { title: 'HiLumi LHC', parts: [{ title: 'Più scontri, non più energia', blocks: [r`
L'LHC ad alta luminosità, atteso per il **2030**, avrà la stessa energia ma raccoglierà fino a dieci volte i dati previsti dal progetto originale.

- Nuovi magneti in niobio e stagno stringono il fascio subito prima dello scontro.
- Cavità «a granchio» ruotano i pacchetti, perché si incontrino di fronte e non di striscio.
- Vanno sostituiti **1,2 km** di macchina su 27.
- A ogni incrocio ci saranno da 140 a 200 scontri sovrapposti, contro i 60 di oggi: ATLAS e CMS cambiano gran parte dei sensori, e misureranno anche **l'istante** di ogni traccia.

**A che cosa serve.** Produrre 380 milioni di bosoni di Higgs, contro i 55 finora. Si vuole capire se il campo di Higgs interagisce con sé stesso come previsto: da questo dipende la stabilità del vuoto.`] }] },
    { title: 'Il futuro anello', parts: [
      { title: 'FCC', blocks: [r`
Il *Future Circular Collider* sarebbe un tunnel di **91 km** a circa 200 metri di profondità, in parte sotto il lago di Ginevra. Prima ospiterebbe elettroni e positroni, per studiare Higgs e Z con precisione; decenni dopo, forse, protoni fino a 100 TeV.

Il 22 maggio 2026 il Consiglio del CERN lo ha indicato come opzione preferita per il dopo LHC. **Non è un via libera**: la decisione è attesa entro il 2028, i lavori nei primi anni Trenta, i primi fasci dopo il 2045.`] },
      { title: 'Le ragioni pro e contro', blocks: [{ table: ['A favore', 'Contro'], rows: [
        ['È il modo più sicuro per misurare l’Higgs in dettaglio', 'Costa circa 15 miliardi di franchi, un terzo per lo scavo'], ['Il tunnel servirebbe per due macchine, fino a fine secolo', 'Nessuna teoria garantisce che ci sia qualcosa da scoprire'], ['Mantiene in Europa competenze e industria', 'Assorbirebbe risorse di altri settori della fisica'], ['La precisione può rivelare particelle troppo pesanti per essere prodotte', 'Consumi, scavi e impatto sul territorio sono contestati dalle comunità locali']] }, r`
Le alternative discusse sono un acceleratore lineare o uno di muoni. Il secondo sarebbe più piccolo, ma nessuno ha ancora dimostrato che si può costruire.`] }] },
    { title: 'Le notizie più recenti', parts: [{ title: 'Fine 2026', blocks: [{ cards: [
      { name: 'Un decadimento su dieci miliardi', text: 'A novembre LHCb trova indizi, a 3,2 sigma, di una particella con quark beauty che si trasforma in due muoni. Il valore è in accordo con la teoria.' },
      { name: 'Istantoni', text: r`A dicembre ATLAS vede, a 3,5 sigma, un possibile segno di salti quantistici del vuoto della forza forte: un [effetto tunnel](/schrodinger/tunnel) tra configurazioni equivalenti. Non è ancora una scoperta.` },
      { name: 'Nuovi scontri', text: 'Nell’estate 2025 per la prima volta nuclei di ossigeno e di neon, per capire da quale dimensione in su si forma il plasma di quark e gluoni.' },
      { name: 'Antimateria', text: 'Ioni raffreddati con il laser per produrne otto volte di più, e il primo viaggio in camion.' }] }] }] },
    { title: 'Fuori dal laboratorio', parts: [{ title: 'Dove si usa', blocks: [{ cards: [
      { name: 'Curare i tumori', text: 'Fasci di protoni e ioni depositano l’energia a una profondità precisa. Il centro CNAO di Pavia usa una macchina nata da uno studio coordinato dal CERN.' },
      { name: 'Vedere dentro il corpo', text: 'I cristalli sviluppati per gli esperimenti degli anni Ottanta sono oggi negli scanner PET. I sensori Medipix danno radiografie a colori.' },
      { name: 'Calcolo', text: 'La rete mondiale di computer nata per i dati dell’LHC ha anticipato il cloud.' },
      { name: 'Energia', text: 'Cavi superconduttori studiati per i magneti si provano per aerei elettrici e linee ad alta potenza.' }] }] }] },
    single('Fonti', r`
Fonti: [CERN, dallo smontaggio al montaggio, 18 dicembre 2026](https://home.cern/hilumi-lhc-from-dismantling-to-installation/), [CERN, HiLumi LHC](https://home.cern/science/accelerators/hilumi-lhc/), [CERN, l'arresto di giugno](https://home.cern/cern-bids-farewell-to-the-lhc-and-enters-long-shutdown-3/), [CERN, la strategia europea 2026](https://home.cern/the-cern-council-decided-to-update-the-european-strategy-for-particle-physics/), [CERN, il futuro anello](https://home.cern/science/accelerators/future-circular-collider/), [LHCb, novembre 2026](https://home.cern/lhcb-finds-evidence-of-one-in-ten-billion-particle-decay/), [ATLAS, dicembre 2026](https://home.cern/atlas-sees-possible-hint-of-instantons/), [CERN, le ricadute](https://home.cern/about/what-we-do/our-impact).

Situazione aggiornata al 26 dicembre 2026.`),
  ] },

  { id: 'equivoci', title: 'Equivoci e problemi', minutes: 3, summary: 'Buchi neri, armi, «particella di Dio»: che cosa c’è di vero.', sections: [
    single('Equivoci', { cards: [
      { name: 'Può creare un buco nero che ci inghiotte', text: r`Secondo la relatività generale l’energia è troppo bassa. Teorie speculative prevedono buchi neri minuscoli, che però [evaporerebbero](/buchi-neri/hawking) subito. E i raggi cosmici producono urti più violenti da miliardi di anni.` },
      { name: 'La particella di Dio', text: 'È il titolo di un libro di Leon Lederman del 1993. L’autore raccontò che voleva chiamarla «maledetta», perché non si trovava, e che fu l’editore a cambiare. I fisici non usano questo nome.' },
      { name: 'Ricrea il big bang', text: 'Ricrea per un istante, in un volume minuscolo, la temperatura di circa un milionesimo di secondo dopo. Non l’origine.' },
      { name: 'Fa ricerca nucleare o militare', text: 'La convenzione del 1953 lo vieta e impone di pubblicare tutto.' },
      { name: 'Ha dimostrato neutrini più veloci della luce', text: 'Nel 2011 un esperimento al Gran Sasso, con neutrini partiti dal CERN, misurò un anticipo di 60 ns. Era un cavo in fibra collegato male. Lo trovarono gli stessi autori.' },
      { name: 'Il CERN ha inventato Internet', text: 'Ha inventato il web, che usa Internet. La rete esisteva da vent’anni.' }] }),
    single('Problemi finali', { exercises: [
      { level: 'Base', ask: r`Quanto pesa, in termini di massa a riposo, tutto l'idrogeno di un fascio dell'LHC? 2500 pacchetti da $1{,}6\cdot10^{11}$ protoni.`, answer: r`$4\cdot10^{14}\cdot1{,}67\cdot10^{-27} = 6{,}7\cdot10^{-13}$ kg: meno di un miliardesimo di grammo.` },
      { level: 'Intermedio', ask: r`Lo stesso principio vale per una galassia e per un protone: $R = p/eB$. Che raggio di curvatura ha un protone da $10^{11}$ GeV, un raggio cosmico estremo, nel campo della Via Lattea di $3\cdot10^{-10}$ T?`, answer: r`$R = 10^{11}/(0{,}3\cdot3\cdot10^{-10}) = 1{,}1\cdot10^{21}$ m, circa 117.000 anni luce: più della Galassia. Quel protone non può essere trattenuto, quindi viene da fuori.` },
      { level: 'Avanzato', ask: r`Il FCC con elettroni avrà un anello 3,4 volte più lungo del LEP. A parità di luce persa per giro, di quanto può salire l'energia?`, answer: r`La perdita va come $E^4/R$. A parità di perdita $E \propto R^{1/4}$: $3{,}4^{0{,}25} = 1{,}36$, da 104 a circa 142 GeV per fascio. Si guadagna poco in energia, moltissimo in numero di scontri: a energie più basse la perdita crolla e si possono far circolare fasci molto più intensi.` }] }, r`
Fonti: [CERN, domande sull'LHC](https://home.cern/science/accelerators/large-hadron-collider/), [CERN, la nostra storia](https://home.cern/about/who-we-are/our-history). Per ripassare c'è il [quiz](/approfondimenti/quiz).`),
  ] },
]
