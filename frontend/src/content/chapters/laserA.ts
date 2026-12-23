import { single, type ChapterData } from './types.ts'

const r = String.raw

export const LASER_A: ChapterData[] = [
  { id: 'storia', title: 'Storia', minutes: 8, summary: 'Quarantatré anni separano l’idea di Einstein dal primo lampo rosso. In mezzo ci sono un’analogia con le microonde, una gara tra laboratori e una causa durata decenni.', sections: [
    { title: 'Dall’idea al maser', parts: [
      { title: '1917: Einstein', blocks: [r`
Einstein cerca un modo semplice per ricavare la legge di Planck. Immagina atomi con due livelli in equilibrio con la luce e si accorge che assorbimento ed emissione spontanea non bastano: i conti tornano solo se la luce presente può anche **spingere** un atomo eccitato a emettere. È l'emissione stimolata.

Per decenni resta un dettaglio teorico. In equilibrio termico gli atomi a riposo sono sempre più di quelli eccitati, quindi l'assorbimento vince. Nessuno pensa a un amplificatore.`] },
      { title: '1954: il maser', blocks: [r`
Charles Townes lavora con le microonde, dove l'emissione spontanea è debolissima. Con James Gordon e Herbert Zeiger separa le molecole di ammoniaca eccitate da quelle a riposo e le manda in una cavità metallica: le microonde si amplificano. Nasce il **maser**, *microwave amplification by stimulated emission of radiation*.

Nel 1964 Townes riceve il Nobel insieme a Nikolaj Basov e Aleksandr Prochorov, che a Mosca avevano sviluppato le stesse idee.`] }] },
    { title: 'La gara per la luce', parts: [
      { title: 'Perché era difficile', blocks: [r`
Nel dicembre 1958 Townes e Arthur Schawlow pubblicano il progetto di un «maser ottico». Il passaggio alla luce ha due ostacoli:

- la frequenza è decine di migliaia di volte più alta, e l'emissione spontanea cresce con il **cubo** della frequenza: gli atomi restano eccitati per poco;
- una cavità grande quanto l'onda, come nelle microonde, sarebbe invisibile a occhio nudo. La soluzione è una cavità **aperta**: due specchi uno di fronte all'altro.

Negli stessi mesi Gordon Gould, dottorando alla Columbia, riempie un quaderno con idee simili e usa la parola **laser**. Chiederà il brevetto troppo tardi e combatterà in tribunale per quasi trent'anni: il primo brevetto sul pompaggio ottico arriva nel 1977.`] },
      { title: '16 maggio 1960', blocks: [r`
Theodore Maiman, agli Hughes Research Laboratories di Malibu, avvolge una lampada a lampo attorno a un cilindretto di rubino con le facce argentate. Molti ritenevano il rubino inadatto. Maiman aveva rifatto le misure e sapeva che non era così. Il rubino emette un impulso rosso a 694 nm: è il primo laser.

L'articolo viene respinto da *Physical Review Letters* ed esce su *Nature*. I giornali parlano di «raggio della morte».`,
        { photo: 'rubino', caption: 'Rubini artificiali illuminati con luce verde: il cromo la assorbe ed emette rosso. È il primo passo di ogni laser a rubino.' },
        { title: 'Una soluzione in cerca di un problema', note: r`Così fu definito il laser nei primi anni. Nessuno dei suoi inventori aveva in mente i codici a barre, Internet o la chirurgia dell'occhio: è un buon esempio di ricerca di base le cui applicazioni arrivano dopo, e altrove.` }] }] },
    single('Linea del tempo', { table: ['Anno', 'Che cosa'], rows: [['1917', 'Einstein introduce l’emissione stimolata'], ['1954', 'maser ad ammoniaca'], ['1960', 'laser a rubino; a dicembre elio-neon, il primo a emettere di continuo'], ['1961', 'prima generazione di seconda armonica'], ['1962', 'laser a semiconduttore; primo Q-switch'], ['1964', 'Nd:YAG e anidride carbonica'], ['1970', 'diodi laser continui a temperatura ambiente; fibre ottiche a bassa perdita'], ['1985', 'amplificazione di impulsi allungati'], ['1997', 'Nobel per il raffreddamento con luce laser'], ['2005', 'Nobel per i pettini di frequenze'], ['2015', 'LIGO rivela le onde gravitazionali'], ['2018', 'Nobel per pinzette ottiche e impulsi intensi'], ['2023', 'Nobel per gli impulsi ad attosecondi']] }),
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Quante volte è più grande la frequenza del rubino, 694 nm, rispetto a quella del maser ad ammoniaca, 24 GHz?`, answer: r`$\nu = c/\lambda = 4{,}32\cdot10^{14}$ Hz. Il rapporto è circa $18\,000$.` },
      { level: 'Intermedio', ask: r`A parità di ogni altra cosa, l'emissione spontanea cresce come $\nu^3$. Di quanto aumenta tra i due?`, answer: r`$18\,000^3 \simeq 5{,}8\cdot10^{12}$. È il motivo per cui il maser è venuto prima del laser.` }] }, r`
Fonti: [American Physical Society, i laboratori Hughes](https://aps.org/funding-recognition/historic-sites/hughes), [American Institute of Physics, cronologia di maser e laser](https://history.aip.org/phn/masers-lasers.html), [Physics Today, Bell Labs e il rubino](https://physicstoday.aip.org/features/bell-labs-and-the-ruby-laser), [Physics World, la nascita del laser](https://physicsworld.com/a/and-then-there-was-light/). Scheda: [Einstein](/scienziati/einstein).`),
  ] },

  { id: 'luce-e-atomi', title: 'Luce e atomi', minutes: 15, summary: 'Tre processi legano luce e materia. Dal loro equilibrio Einstein ricava le relazioni che decidono quando un mezzo assorbe e quando amplifica.', sections: [
    { title: 'I tre processi', parts: [
      { title: 'Assorbire, emettere, copiare', blocks: [{ figure: 'Processes', caption: 'Il terzo processo è il cuore del laser: il fotone in arrivo non viene consumato e ne esce un altro uguale.' }, r`
Consideriamo due livelli con $E_2-E_1 = h\nu$, popolati da $N_1$ e $N_2$ atomi per unità di volume, e luce con densità di energia $u(\nu)$.

- **Assorbimento.** Atomi al secondo: $B_{12}\,u\,N_1$.
- **Emissione spontanea.** Non serve luce: $A\,N_2$. L'inverso di $A$ è la vita del livello, $\tau = 1/A$ se non ci sono altri modi di diseccitarsi.
- **Emissione stimolata.** $B_{21}\,u\,N_2$.

Il fotone stimolato ha **stessa frequenza, direzione, polarizzazione e fase** di quello che lo provoca. Il motivo quantistico è che i fotoni sono bosoni: se in uno stato ce ne sono già $n$, la probabilità di aggiungerne uno è proporzionale a $n+1$. La parte $n$ è l'emissione stimolata, l'$1$ è quella spontanea.`] }] },
    { title: 'I coefficienti di Einstein', parts: [
      { title: 'La dimostrazione', blocks: [r`
In equilibrio termico, tanti atomi salgono quanti scendono:

$$B_{12}\,u\,N_1 = A\,N_2 + B_{21}\,u\,N_2$$

Ricaviamo $u$ e usiamo la distribuzione di Boltzmann, $N_1/N_2 = e^{h\nu/kT}$, per livelli non degeneri:

$$u = \frac{A}{B_{12}\,e^{h\nu/kT}-B_{21}}$$

Questa deve coincidere con la legge di Planck a **ogni** temperatura:

$$u = \frac{8\pi h\nu^3}{c^3}\,\frac{1}{e^{h\nu/kT}-1}$$

Quando $T$ tende all'infinito $u$ deve crescere senza limite, quindi il denominatore deve annullarsi: $B_{12} = B_{21} = B$. Il resto segue subito:

$$\frac AB = \frac{8\pi h\nu^3}{c^3}$$`] },
      { title: 'Che cosa ci dice', blocks: [r`
**Primo.** Assorbimento ed emissione stimolata hanno la stessa probabilità. Vince chi ha più atomi. Un mezzo amplifica solo se $N_2 > N_1$.

**Secondo.** In equilibrio il rapporto tra emissione stimolata e spontanea è $1/(e^{h\nu/kT}-1)$.

`, { table: ['Radiazione', 'Temperatura', 'Stimolata su spontanea'], rows: [['Microonde, 24 GHz', '300 K', '260'], ['Luce verde, 500 nm', '3000 K, lampadina', '0,00007'], ['Luce verde, 500 nm', '300 K', '2 · 10⁻⁴²']], caption: 'Una lampadina non è un laser nemmeno un po’: quasi tutta la sua luce è spontanea.' }, r`
**Terzo.** $A$ cresce con il cubo della frequenza a parità di $B$. Costruire laser a raggi X è difficile perché gli atomi si svuotano da soli in tempi brevissimi.`] }] },
    { title: 'Righe larghe', parts: [
      { title: 'Perché una riga ha una larghezza', blocks: [r`
Una riga spettrale non è mai infinitamente sottile. Le cause sono due famiglie.

**Allargamento omogeneo:** è uguale per tutti gli atomi. La vita finita dà una larghezza $\Delta\nu = 1/2\pi\tau$; gli urti, che interrompono l'emissione, ne aggiungono altra. La forma è **lorentziana**.

**Allargamento disomogeneo:** ogni atomo ha la sua frequenza. In un gas dipende dalla velocità, per effetto Doppler, e la forma è **gaussiana**:

$$\Delta\nu_D = \frac{2\nu}{c}\sqrt{\frac{2kT\ln2}{m}}$$`, { figure: 'LineShape', caption: 'A parità di larghezza, la lorentziana ha code molto più estese.' }, r`
**Esempio.** Neon a 400 K, $m = 20$ u, 632,8 nm: $\Delta\nu_D \simeq 1{,}5$ GHz. La larghezza naturale è cento volte più piccola.`] },
      { title: 'La sezione d’urto', blocks: [r`
Conviene riassumere tutto in un'area: la **sezione d'urto** $\sigma$, cioè quanto è grande il bersaglio che un atomo offre a un fotone di quella frequenza.

$$\sigma(\nu) = \frac{\lambda^2}{8\pi n^2}\,A\,g(\nu)$$

$g(\nu)$ è la forma della riga, con area 1, e $n$ l'indice di rifrazione. Una riga stretta concentra la sezione d'urto; una larga la distribuisce. È un compromesso che ritorna spesso: molta banda serve per impulsi corti, ma riduce il guadagno.`] }] },
    single('Prova: un fascio attraversa gli atomi', { lab: 'amplificatore', title: 'Amplificatore, un fotone alla volta' }),
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Il livello alto del rubino vive 3 ms. Quanti atomi su un milione emettono spontaneamente in 1 µs?`, answer: r`$10^{-6}/3\cdot10^{-3} = 3{,}3\cdot10^{-4}$: circa 330 su un milione.` },
      { level: 'Intermedio', ask: r`A quale temperatura l'emissione stimolata uguaglia quella spontanea a 1064 nm?`, answer: r`Serve $e^{h\nu/kT} = 2$, cioè $T = h\nu/(k\ln2)$. Con $h\nu = 1{,}165$ eV si ha $T \simeq 19\,500$ K, più del triplo della superficie del Sole.` },
      { level: 'Avanzato', ask: r`Ripeti la dimostrazione con livelli che hanno degenerazione $g_1$ e $g_2$.`, answer: r`Ora $N_1/N_2 = (g_1/g_2)\,e^{h\nu/kT}$. Il denominatore diventa $B_{12}\frac{g_1}{g_2}e^{h\nu/kT}-B_{21}$, che per $T$ infinita si annulla se $g_1B_{12} = g_2B_{21}$. Il rapporto $A/B_{21}$ non cambia. La condizione di guadagno diventa $N_2/g_2 > N_1/g_1$.` }] }, r`
Fonti: [Feynman, vol. I, cap. 42](https://www.feynmanlectures.caltech.edu/I_42.html), [Feynman, vol. III, cap. 4, fotoni come bosoni](https://www.feynmanlectures.caltech.edu/III_04.html). Nell'app: [quanti](/fondamenti/fisica/quanti).`),
  ] },

  { id: 'inversione', title: 'Inversione e guadagno', minutes: 18, summary: 'Per amplificare servono più atomi in alto che in basso. Con due livelli non si può; con tre si fatica; con quattro è quasi facile.', sections: [
    { title: 'Il guadagno', parts: [
      { title: 'Crescita esponenziale', blocks: [r`
Un fascio di intensità $I$ attraversa uno spessore $dz$. Ogni atomo in alto aggiunge fotoni, ogni atomo in basso ne toglie:

$$\frac{dI}{dz} = \sigma\,(N_2-N_1)\,I = g\,I \qquad\Rightarrow\qquad I(z) = I_0\,e^{gz}$$

Il coefficiente $g = \sigma\,\Delta N$ è il **guadagno per unità di lunghezza**. Se $\Delta N < 0$ è la normale legge di assorbimento.`] },
      { title: 'Saturazione', blocks: [r`
Il guadagno non può continuare per sempre: ogni fotone creato consuma un atomo eccitato. Quando l'intensità è alta, l'inversione cala:

$$g(I) = \frac{g_0}{1+I/I_{sat}}, \qquad I_{sat} = \frac{h\nu}{\sigma\tau}$$

Alla **intensità di saturazione** il guadagno è dimezzato. È lo stesso meccanismo che stabilizza il laser: la potenza cresce finché il guadagno scende a pareggiare le perdite.

**Esempio.** Nd:YAG: $\sigma = 2{,}8\cdot10^{-23}$ m², $\tau = 230$ µs, $h\nu = 1{,}87\cdot10^{-19}$ J. Risulta $I_{sat} \simeq 2{,}9\cdot10^7$ W/m², cioè 2,9 kW/cm².`] }] },
    { title: 'Quanti livelli servono', parts: [
      { title: 'Due non bastano', blocks: [r`
Proviamo a pompare con luce alla frequenza della transizione. Se $W$ è la probabilità al secondo di assorbire, uguale a quella di emettere per stimolazione, a regime

$$W N_1 = (W+A)\,N_2 \qquad\Rightarrow\qquad \frac{N_2}{N_1+N_2} = \frac{W}{2W+A} < \frac12$$

Per quanto si aumenti la luce ci si avvicina a metà, senza superarla. La stessa luce che porta su gli atomi li riporta giù.`] },
      { title: 'Tre e quattro livelli', blocks: [{ figure: 'Levels', caption: 'Nel rubino il livello basso del laser è quello di partenza, pieno. Nel neodimio è un livello vuoto.' }, r`
**Tre livelli.** Si pompa verso una banda alta, da cui gli atomi cadono subito in un livello che dura a lungo. Il guaio è che il laser termina sul livello di partenza: bisogna svuotarlo di **oltre metà** degli atomi. Il rubino ha circa $1{,}6\cdot10^{25}$ ioni di cromo per m³, quindi ne servono $8\cdot10^{24}$ eccitati prima di avere un guadagno qualunque.

**Quattro livelli.** Il laser termina su un livello che a temperatura ambiente è vuoto e che si svuota in fretta. Basta qualche atomo eccitato e l'inversione c'è già.`] },
      { title: 'Come si pompa', blocks: [{ cards: [{ name: 'Con la luce', text: 'Lampade a lampo o, oggi, diodi laser. Il diodo emette proprio dove il cristallo assorbe e spreca poco.' }, { name: 'Con una scarica elettrica', text: 'Nei gas gli elettroni urtano gli atomi. Nell’elio-neon l’elio si eccita e cede l’energia al neon, che ha un livello quasi alla stessa altezza.' }, { name: 'Con la corrente', text: 'Nei semiconduttori elettroni e lacune vengono iniettati nella giunzione. È il modo più efficiente.' }, { name: 'Con una reazione chimica', text: 'In alcuni laser di grande potenza le molecole nascono già eccitate.' }] }] }] },
    { title: 'La soglia', parts: [
      { title: 'Guadagno uguale a perdite', blocks: [r`
In un giro completo della cavità la luce attraversa due volte il mezzo, lungo $l$, e perde qualcosa sugli specchi, di riflettività $R_1$ e $R_2$, e altrove, $\delta$. Il laser parte quando un giro la restituisce almeno uguale:

$$R_1R_2\,(1-\delta)\,e^{2gl} = 1$$

Per perdite piccole:

$$g_{soglia} \simeq \frac{-\ln(R_1R_2)+\delta}{2l}$$

**Esempio svolto.** Cristallo di Nd:YAG lungo 10 cm, specchi al 100% e al 90%, altre perdite 2%.

1. $-\ln(0{,}9) = 0{,}105$. Con $\delta = 0{,}02$ si ha $0{,}125$.
2. $g = 0{,}125/(2\cdot0{,}1) \simeq 0{,}63$ m⁻¹.
3. $\Delta N = g/\sigma = 0{,}63/2{,}8\cdot10^{-23} \simeq 2{,}2\cdot10^{22}$ m⁻³.

Il cristallo contiene circa $1{,}4\cdot10^{26}$ ioni di neodimio per m³: ne basta eccitato **uno su seimila**. Nel rubino serviva la metà.`] },
      { title: 'Sopra soglia', blocks: [{ figure: 'OutputPower', caption: 'Oltre la soglia l’inversione non cresce più: tutta l’energia aggiunta diventa luce.' }, r`
È un fatto che sorprende. Se l'inversione salisse oltre la soglia, la luce crescerebbe a ogni giro, consumando atomi fino a riportarla lì. Il guadagno resta **bloccato** al valore delle perdite, e la potenza cresce in linea retta:

$$P_{out} = \eta\,(P_{pompa}-P_{soglia})$$

$\eta$ è l'efficienza differenziale. Nei diodi migliori supera la metà.`] }] },
    { title: 'Nel tempo', parts: [
      { title: 'Le equazioni di bilancio', blocks: [r`
Con $x$ inversione divisa per quella di soglia, $q$ potenza in unità di saturazione, $r$ pompaggio in unità di soglia, $\tau$ vita del livello e $\tau_c$ vita del fotone in cavità:

$$\frac{dx}{dt} = \frac{r-x-xq}{\tau}, \qquad \frac{dq}{dt} = \frac{(x-1)\,q}{\tau_c}$$

A regime $x = 1$ e $q = r-1$: ritroviamo l'inversione bloccata e la retta.

All'accensione però il sistema **oscilla**. L'inversione supera la soglia prima che ci sia luce; la luce esplode e la consuma; poi riparte. Per piccole oscillazioni

$$\omega^2 \simeq \frac{r-1}{\tau\,\tau_c}-\left(\frac{r}{2\tau}\right)^2$$

e lo smorzamento avviene in un tempo $2\tau/r$. Nei laser a gas, dove $\tau$ è corto rispetto a $\tau_c$, le oscillazioni non ci sono.`, { lab: 'bilancio', title: 'Laboratorio: accensione e impulso gigante' }] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Un mezzo ha guadagno di 5 m⁻¹. Di quanto cresce la luce in 20 cm?`, answer: r`$e^{5\cdot0{,}2} = e \simeq 2{,}7$ volte.` },
      { level: 'Intermedio', ask: r`Un laser elio-neon ha un tubo di 30 cm, uno specchio al 100% e uno al 99%, senza altre perdite. Quanto deve valere il guadagno alla soglia?`, answer: r`$g = -\ln(0{,}99)/(2\cdot0{,}3) \simeq 0{,}017$ m⁻¹, cioè l'1% per giro. L'elio-neon guadagna poco: per questo servono specchi ottimi.` },
      { level: 'Avanzato', ask: r`Dimostra che un impulso Q-switch ha potenza di picco $q_{max} = \frac{\tau}{\tau_c}(r-1-\ln r)$, trascurando pompa ed emissione spontanea durante l'impulso.`, answer: r`Restano $\dot x = -xq/\tau$ e $\dot q = (x-1)q/\tau_c$. Dividendo, $\frac{dq}{dx} = -\frac{\tau}{\tau_c}\,\frac{x-1}{x}$. Integrando da $x = r$, $q = 0$: $q = \frac{\tau}{\tau_c}\left(r-x+\ln\frac xr\right)$. Il massimo è dove $\dot q = 0$, cioè $x = 1$, e dà il risultato. Il laboratorio lo riproduce.` }] }, r`
Fonti: [Paschotta, RP Photonics Encyclopedia: equazioni di bilancio](https://www.rp-photonics.com/rate_equation_modeling.html), [laser a quattro livelli](https://www.rp-photonics.com/four_level_and_three_level_laser_gain_media.html).`),
  ] },

  { id: 'cavita', title: 'La cavità', minutes: 16, summary: 'Due specchi trasformano un amplificatore in un oscillatore. Decidono la direzione del fascio, la sua forma e le frequenze che può avere.', sections: [
    { title: 'A che cosa servono gli specchi', parts: [
      { title: 'Lo schema', blocks: [{ figure: 'CavityScheme', caption: 'Gli elementi di ogni laser: mezzo attivo, pompa, specchi.' }, r`
Un solo passaggio nel mezzo amplifica troppo poco. Gli specchi fanno ripassare la luce decine o migliaia di volte e **selezionano la direzione**: i fotoni emessi di lato escono subito, quelli lungo l'asse restano e si moltiplicano. Uno specchio lascia uscire una piccola parte della luce a ogni rimbalzo: è il fascio.`, { photo: 'elioneon', caption: 'Un laser elio-neon aperto. Il bagliore arancione è la scarica nel gas, **non** il fascio: quello è invisibile di lato e si vede solo dove colpisce il foglio.' }] },
      { title: 'Quanto a lungo resta la luce', blocks: [r`
In una cavità lunga $L$ un giro dura $2L/c$. Se a ogni giro resta la frazione $R_1R_2$, la vita del fotone è

$$\tau_c = \frac{2L}{c\,|\ln(R_1R_2)|}$$

Con $L = 30$ cm e uno specchio al 99% si ottiene $\tau_c \simeq 0{,}2$ µs, cioè cento giri. La **finezza** misura lo stesso fatto sulle frequenze: è il rapporto tra la distanza tra due risonanze e la larghezza di ciascuna. Nelle cavità che stabilizzano i laser degli orologi atomici si arriva a centinaia di migliaia.`] }] },
    { title: 'I modi', parts: [
      { title: 'Modi longitudinali', blocks: [r`
La luce deve tornare in fase con sé stessa dopo un giro: la cavità contiene un numero intero di mezze onde, $L = m\lambda/2$. Le frequenze ammesse sono quindi equidistanti:

$$\nu_m = m\,\frac{c}{2L}, \qquad \Delta\nu = \frac{c}{2L}$$

È la [corda con gli estremi fissi](/onde), con un'enorme differenza di scala: in 30 cm di luce rossa ci stanno quasi un milione di mezze onde.

**Quanti modi oscillano?** Quelli che cadono sotto la curva di guadagno. L'elio-neon ha una riga larga 1,5 GHz e in 30 cm i modi distano 500 MHz: ne oscillano circa tre. Un titanio-zaffiro ne ha centinaia di migliaia, e nel capitolo sugli [impulsi](/laser/impulsi) sarà un vantaggio.

Per averne **uno solo** si accorcia la cavità o si aggiunge un filtro, chiamato etalon.`] },
      { title: 'Modi trasversi', blocks: [r`
Anche il profilo del fascio deve ripetersi. Le forme possibili si chiamano TEM$_{mn}$: $m$ e $n$ contano le linee buie in orizzontale e in verticale. Il più semplice, TEM$_{00}$, è una macchia rotonda e gaussiana. È quello che si focalizza meglio, quindi di solito si mette in cavità un foro che lascia passare solo lui.`] }] },
    { title: 'Stabilità', parts: [
      { title: 'Il criterio', blocks: [r`
Due specchi curvi rifocalizzano il fascio a ogni rimbalzo. Se la curvatura è troppo poca o troppa, il raggio si allontana dall'asse ed esce. In ottica dei raggi vicini all'asse ogni elemento è una matrice $2\times2$ che agisce su altezza e pendenza:

$$\text{tratto libero: } \begin{pmatrix}1&L\\0&1\end{pmatrix} \qquad \text{specchio: } \begin{pmatrix}1&0\\-2/R&1\end{pmatrix}$$

Un giro completo è il prodotto di quattro matrici, $M$. Dopo $n$ giri si ha $M^n$, che resta limitata solo se gli autovalori hanno modulo 1, cioè se la semisomma degli elementi sulla diagonale sta tra $-1$ e $1$. Sviluppando il prodotto:

$$0 \leq g_1g_2 \leq 1, \qquad g_i = 1-\frac{L}{R_i}$$

$R$ è positivo per uno specchio concavo.`, { table: ['Risonatore', 'g₁, g₂', 'Pregi e difetti'], rows: [['Piani e paralleli', '1, 1', 'al limite: basta un disallineamento minimo'], ['Confocale, R = L', '0, 0', 'il fascio più stretto sugli specchi; facile da allineare'], ['Emisferico: uno piano, R ≥ L', '1, tra 0 e 1', 'il più usato nell’elio-neon'], ['Concentrico, R = L/2', '−1, −1', 'fuoco strettissimo al centro, delicato'], ['Instabile', 'fuori zona', 'la luce esce attorno allo specchio: utile nei laser potenti']] }] },
      { title: 'Da provare', blocks: [{ lab: 'cavita', title: 'Laboratorio: risonatore in 3D' }] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Un diodo laser ha una cavità di 0,3 mm in un materiale con indice 3,5. Quanto distano i modi?`, answer: r`Nel materiale $\Delta\nu = c/2nL = 3\cdot10^8/(2\cdot3{,}5\cdot3\cdot10^{-4}) \simeq 143$ GHz, trecento volte più che nell'elio-neon.` },
      { level: 'Intermedio', ask: r`Specchi concavi con $R = 1$ m. Per quali distanze il risonatore è stabile?`, answer: r`$g_1 = g_2 = 1-L$, con $L$ in metri. Serve $(1-L)^2 \leq 1$, cioè $0 < L \leq 2$ m. A 1 m è confocale, a 2 m concentrico.` },
      { level: 'Avanzato', ask: r`Trova il raggio nella vita di un risonatore simmetrico, imponendo che il fronte d'onda abbia la curvatura degli specchi.`, answer: r`La vita è al centro, quindi sugli specchi $z = L/2$. Un fascio gaussiano ha curvatura $R(z) = z+z_R^2/z$. Da $R = L/2+2z_R^2/L$ si ricava $z_R^2 = \frac L4(2R-L)$ e $w_0^2 = \lambda z_R/\pi$. Per $L = R$, confocale, $z_R = L/2$.` }] }, r`
Fonti: [Kogelnik e Li, Laser Beams and Resonators, 1966](https://doi.org/10.1364/AO.5.001550), [Paschotta, risonatori ottici](https://www.rp-photonics.com/optical_resonators.html).`),
  ] },

  { id: 'fascio', title: 'Il fascio gaussiano', minutes: 14, summary: 'Un raggio laser non è una retta. Si allarga sempre, e più lo si stringe più in fretta si riapre: è la diffrazione, cugina stretta dell’indeterminazione.', sections: [
    { title: 'Forma del fascio', parts: [
      { title: 'Vita, Rayleigh, divergenza', blocks: [{ figure: 'GaussianScheme', caption: 'Vicino alla vita il fascio è quasi parallelo; lontano è un cono.' }, r`
L'intensità ha un profilo a campana, $I(\rho) = I_0\,e^{-2\rho^2/w^2}$. Il raggio $w$ è dove scende a $1/e^2$, il 13,5% del massimo. Lungo l'asse:

$$w(z) = w_0\sqrt{1+\left(\frac{z}{z_R}\right)^2}, \qquad z_R = \frac{\pi w_0^2}{\lambda}$$

$z_R$ è la **distanza di Rayleigh**: lì l'area è raddoppiata. Molto più lontano il fascio si apre con angolo

$$\theta = \frac{\lambda}{\pi w_0}$$

Il prodotto $w_0\,\theta = \lambda/\pi$ è fisso: un fascio stretto diverge molto, uno largo poco.`] },
      { title: 'Il legame con l’indeterminazione', blocks: [r`
Un fotone in un fascio di raggio $w_0$ ha posizione trasversale incerta di $\Delta x = w_0/2$. La sua direzione è incerta, quindi lo è l'impulso trasversale: $\Delta p_x = \hbar/w_0$. Il prodotto vale $\hbar/2$, il minimo permesso. Il fascio gaussiano è, di fianco, lo **stesso pacchetto** che trovi nel laboratorio delle [onde](/onde): la distanza $z$ prende il posto del tempo.`] }] },
    { title: 'Numeri utili', parts: [{ title: 'Quanto si allarga', blocks: [
      { table: ['Fascio', 'Raggio nella vita', 'Distanza di Rayleigh', 'Raggio a 1 km'], rows: [['Elio-neon, 633 nm', '0,5 mm', '1,24 m', '40 cm'], ['Stesso, allargato 20 volte', '10 mm', '496 m', '2,2 cm'], ['CO₂, 10,6 µm', '3 mm', '2,7 m', '1,1 m']], caption: 'Per mandare un fascio lontano bisogna prima **allargarlo**: per questo si usa un telescopio al contrario.' },
      { photo: 'luna', caption: 'Uno dei riflettori lasciati sulla Luna. Un telescopio da 3,5 m potrebbe in teoria illuminare un cerchio di una settantina di metri; l’atmosfera lo allarga a un paio di chilometri, e di ogni impulso tornano pochissimi fotoni.' }] }] },
    { title: 'Fuoco e qualità', parts: [
      { title: 'Stringere il fascio', blocks: [r`
Una lente di focale $f$ su un fascio di raggio $w$ dà nel fuoco

$$w_f \simeq \frac{\lambda f}{\pi w}, \qquad \text{profondità di fuoco} = \frac{2\pi w_f^2}{\lambda}$$

Con 1 W a 1064 nm, $w = 5$ mm e $f = 5$ cm si ottengono 3,4 µm di raggio: l'intensità arriva a **5,5 MW/cm²**, sufficiente a bruciare molti materiali. Il prezzo è che il punto resta nitido per appena 68 µm.`, { photo: 'fuoco', caption: 'Tre laser focalizzati nello stesso punto, resi visibili con polvere di grafite. Si vedono la vita e la riapertura; dove si sovrappongono la luce appare bianca.' }] },
      { title: 'Il fattore M²', blocks: [r`
I fasci reali non sono gaussiani perfetti. $M^2$ dice quante volte il prodotto tra raggio e divergenza supera il minimo: 1 è l'ideale, 1,1 un buon laser a fibra, qualche decina una barra di diodi. A parità di lente il punto è $M^2$ volte più largo e l'intensità $M^4$ volte minore. Per tagliare lamiera conta quanto la potenza.`, { lab: 'fascio', title: 'Laboratorio: un fascio attraverso una lente' }] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Un puntatore verde, 532 nm, ha $w_0 = 0{,}4$ mm. Quanto è largo a 100 m?`, answer: r`$\theta = 532\cdot10^{-9}/(\pi\cdot4\cdot10^{-4}) = 0{,}42$ mrad. A 100 m il raggio è circa 4,2 cm, il diametro 8,5 cm.` },
      { level: 'Intermedio', ask: r`Perché i lettori di dischi sono passati dall'infrarosso, 780 nm, al blu, 405 nm?`, answer: r`Il raggio nel fuoco è proporzionale a $\lambda$. A parità di lente l'area scende di $(780/405)^2 \simeq 3{,}7$ volte. Lenti più aperte e tracce più vicine spiegano il resto del salto da 0,7 a 25 GB.` },
      { level: 'Avanzato', ask: r`Verifica che $\Delta x\,\Delta p_x = \hbar/2$ per il fascio gaussiano.`, answer: r`L'intensità $e^{-2x^2/w_0^2}$ è una gaussiana con scarto $\Delta x = w_0/2$. In campo lontano l'intensità angolare è $e^{-2\alpha^2/\theta^2}$, con scarto $\theta/2$. Quindi $\Delta p_x = \frac h\lambda\,\frac\theta2 = \frac{h}{2\pi w_0} = \frac{\hbar}{w_0}$, e il prodotto è $\hbar/2$.` }] }, r`
Fonti: [Kogelnik e Li, 1966](https://doi.org/10.1364/AO.5.001550), [Paschotta, fasci gaussiani](https://www.rp-photonics.com/gaussian_beams.html), [NASA, laser verso la Luna](https://www.nasa.gov/missions/lro/laser-beams-reflected-between-earth-and-moon-boost-science/).`),
  ] },

  { id: 'coerenza', title: 'Coerenza', minutes: 12, summary: 'È ciò che distingue davvero un laser da una lampada: la fase dell’onda in un punto e in un istante permette di prevederla altrove e più tardi.', sections: [
    { title: 'Nel tempo e nello spazio', parts: [
      { title: 'Coerenza temporale', blocks: [r`
Dividiamo un fascio in due, facciamo percorrere alle metà cammini diversi e ricombiniamole. Se la differenza è piccola compaiono frange nitide; oltre una certa **lunghezza di coerenza** spariscono. L'onda non «ricorda» più la propria fase.

La memoria dipende da quanto è pura la frequenza. Per uno spettro gaussiano largo $\Delta\nu$:

$$l_c = \sqrt{\frac{2\ln2}{\pi}}\;\frac{c}{\Delta\nu} \simeq 0{,}66\,\frac{c}{\Delta\nu}$$

La visibilità delle frange è la trasformata di Fourier dello spettro: misurandola si ricostruisce la forma della riga senza uno spettrometro.`, { table: ['Sorgente', 'Larghezza', 'Lunghezza di coerenza'], rows: [['Luce bianca', '300 nm', 'meno di 1 µm'], ['LED rosso', '20 nm', '13 µm'], ['Elio-neon a più modi', '1,5 GHz', '13 cm'], ['Elio-neon stabilizzato', '1 MHz', '200 m'], ['Laser per orologi atomici', 'meno di 1 Hz', 'oltre 200 000 km']] }] },
      { title: 'Coerenza spaziale', blocks: [r`
Riguarda punti diversi del fascio nello stesso istante. In un laser su un solo modo trasverso le fasi sono legate su tutta la sezione: per questo il fascio si può focalizzare fino al limite della diffrazione. Una lampada grande ha ogni punto indipendente dagli altri.

Si può rendere coerente anche la luce di una lampada, con un foro e un filtro, ma resta pochissima luce. Il laser dà coerenza **e** potenza.`] }] },
    { title: 'Prova: le frange', parts: [{ title: 'Da provare', blocks: [{ lab: 'coerenza', title: 'Laboratorio: interferometro a due bracci' }, r`
Prova l'elio-neon a tre modi: le frange si spengono e poi **ritornano**. Dopo un cammino pari a un giro completo della cavità le tre frequenze sono di nuovo d'accordo.`] }] },
    { title: 'Che cosa la limita', parts: [
      { title: 'Il limite quantistico', blocks: [r`
Anche in un laser perfetto ogni tanto un atomo emette spontaneamente nel modo del fascio, con fase casuale. La fase dell'onda fa piccoli passi a caso e la riga si allarga. Schawlow e Townes ne calcolarono il minimo:

$$\Delta\nu_{ST} = \frac{\pi h\nu\,(\Delta\nu_c)^2}{P}, \qquad \Delta\nu_c = \frac{1}{2\pi\tau_c}$$

Per un elio-neon da 1 mW con cavità di 30 cm e specchio al 99% dà circa **0,6 millesimi di hertz**. I laser reali sono milioni di volte più larghi: vibrazioni e temperatura muovono gli specchi. Un laser migliore si ottiene con più potenza e, soprattutto, con una cavità che trattiene la luce più a lungo.`] },
      { title: 'I granuli di luce', blocks: [{ photo: 'granuli', caption: 'Speckle: un foglio illuminato da un laser sembra coperto di granuli che si muovono quando sposti la testa.' }, r`
Il foglio è ruvido. Da ogni punto arrivano all'occhio onde coerenti con fasi casuali: in alcune direzioni si sommano, in altre si annullano. È un disturbo per i proiettori laser, ma anche uno strumento: se i granuli si agitano, qualcosa sotto si muove. In medicina si usano per vedere la circolazione del sangue.`] },
      { title: 'Laser, lampada e fotoni', blocks: [r`
La differenza più profonda si vede contando i fotoni. In un laser ben sopra soglia arrivano a caso e in modo indipendente: su una media di $N$ il numero oscilla di $\sqrt N$ (statistica di Poisson). Nella luce termica di un solo modo arrivano **a gruppi**, e l'oscillazione è grande quanto $N$.

Il laser è descritto da uno **stato coerente**, quello che più somiglia a un'onda classica. Il numero di fotoni non è definito: definirlo renderebbe del tutto incerta la fase.`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Un interferometro ha bracci che differiscono di 1 m, quindi 2 m di cammino. Basta un laser con riga di 10 MHz?`, answer: r`$l_c = 0{,}66\cdot3\cdot10^8/10^7 \simeq 20$ m: sì, ampiamente.` },
      { level: 'Intermedio', ask: r`Un LED emette a 630 nm con larghezza di 20 nm. Calcola larghezza in frequenza e lunghezza di coerenza.`, answer: r`$\Delta\nu = c\,\Delta\lambda/\lambda^2 = 1{,}5\cdot10^{13}$ Hz, quindi $l_c \simeq 13$ µm. È sfruttata nella tomografia ottica dell'occhio, OCT: solo gli strati alla distanza giusta danno frange, e si ottiene una sezione della retina.` },
      { level: 'Avanzato', ask: r`Mostra che con modi equidistanti la visibilità torna a 1 per un cammino $2L$.`, answer: r`La visibilità è $\left|\frac1N\sum_k e^{2\pi i\nu_kd/c}\right|$ con $\nu_k = \nu_0+k\,c/2L$. Per $d = 2L$ ogni termine acquista $e^{2\pi ik} = 1$, quindi la somma vale $N$ e la visibilità 1.` }] }, r`
Fonti: [Schawlow e Townes, 1958](https://doi.org/10.1103/PhysRev.112.1940), [Paschotta, coerenza](https://www.rp-photonics.com/coherence_length.html).`),
  ] },
]
