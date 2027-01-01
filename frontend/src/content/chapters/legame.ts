import { single, type ChapterData } from './types.ts'

const r = String.raw

export const LEGAME: ChapterData = {
  id: 'legame',
  title: 'Legame chimico',
  summary: 'Perché gli atomi si uniscono, perché proprio in quel numero e a quella distanza. La risposta è una sola equazione, ma le approssimazioni raccontano la chimica.',
  minutes: 30,
  sections: [
    { title: 'Il caso più semplice', parts: [
      { title: 'Due protoni e un elettrone', blocks: [r`
I nuclei pesano migliaia di volte più degli elettroni e si muovono molto più lentamente. Si può quindi tenerli fermi a una distanza $R$, risolvere il problema degli elettroni e ripetere per ogni $R$. È l'**approssimazione di Born e Oppenheimer**. Il risultato è una curva $E(R)$: se ha un minimo sotto l'energia degli atomi separati, c'è un legame.

Lo ione $\mathrm{H_2^+}$ è il caso minimo. Quando i protoni sono lontani l'elettrone può stare su A oppure su B, con la stessa energia. Quando si avvicinano, le due onde $\varphi_A$ e $\varphi_B$ si sovrappongono e la scelta diventa: sommarle o sottrarle.`] },
      { title: 'La derivazione', blocks: [r`
Si cerca $\psi = c_A\varphi_A+c_B\varphi_B$ e si definiscono tre numeri:

$$\alpha = \langle\varphi_A|\hat H|\varphi_A\rangle, \quad \beta = \langle\varphi_A|\hat H|\varphi_B\rangle, \quad S = \langle\varphi_A|\varphi_B\rangle$$

Rendere minima l'energia rispetto a $c_A$ e $c_B$ porta a un sistema che ha soluzione solo se

$$\begin{vmatrix}\alpha-E & \beta-ES\\ \beta-ES & \alpha-E\end{vmatrix}=0 \quad\Rightarrow\quad E_\pm = \frac{\alpha\pm\beta}{1\pm S}$$

- $E_+$, onda **sommata**: densità tra i nuclei, energia più bassa. È l'orbitale legante.
- $E_-$, onda **sottratta**: un nodo a metà strada, energia più alta. È l'antilegante.

Il denominatore ha una conseguenza: l'antilegante sale **più di quanto** il legante scenda. Riempirli entrambi non lascia le cose in pari, respinge. Per questo due atomi di elio non si legano.

Nella pagina di [chimica](/fondamenti/chimica) puoi cambiare la distanza e vedere le due curve.`] },
    ] },
    { title: 'Da dove viene l’energia', parts: [
      { title: 'La spiegazione che non basta', blocks: [r`
Si legge ovunque: «l'elettrone sta tra i nuclei e li attira entrambi». È vero in parte. Il calcolo permette di separare i contributi, e la storia è più interessante.`,
        { figure: 'EnergyParts', caption: 'Ione H₂⁺ con orbitali che si adattano alla distanza. Variazioni rispetto ad atomo e protone lontani.' }, r`
Avvicina i protoni partendo da destra.

1. **All'inizio scende l'energia cinetica.** L'elettrone ha più spazio, la sua onda è meno ripida. L'energia potenziale invece sale.
2. **Vicino all'equilibrio le parti si scambiano.** L'orbitale si contrae attorno ai nuclei: l'energia cinetica risale e quella potenziale crolla.

All'equilibrio vale il **teorema del viriale**: l'energia cinetica è aumentata esattamente di quanto è scesa quella totale.`] },
      { title: 'Una questione ancora aperta', blocks: [r`
Ruedenberg mostrò nel 1962 che il motore iniziale è la **delocalizzazione**: l'onda che si estende su due centri. La contrazione viene dopo e ne accresce l'effetto.

Vale per ogni legame? Uno studio del 2020 ha trovato che per $\mathrm{H_2^+}$ e $\mathrm{H_2}$ l'energia cinetica scende nel primo incontro, ma per legami tra atomi più pesanti può salire, perché gli elettroni interni respingono quelli del legame. Il punto comune resta l'interferenza tra le onde.`] },
    ] },
    { title: 'Due elettroni', parts: [
      { title: 'La molecola di idrogeno', blocks: [r`
Due elettroni occupano lo stesso orbitale legante se hanno spin opposti, cioè nello stato di [singoletto](/fondamenti/fisica/spin). La funzione d'onda più semplice è $\psi = \sigma(1)\,\sigma(2)$. Sviluppandola:

$$\sigma\sigma \propto \underbrace{\varphi_A(1)\varphi_B(2)+\varphi_B(1)\varphi_A(2)}_{\text{un elettrone per atomo}}+\underbrace{\varphi_A(1)\varphi_A(2)+\varphi_B(1)\varphi_B(2)}_{\text{due sullo stesso atomo}}$$

Metà del peso va a stati ionici, $\mathrm{H^+H^-}$. Vicino all'equilibrio è un difetto tollerabile. Allontanando gli atomi è assurdo: si dovrebbero ottenere due atomi neutri.

Heitler e London, nel 1927, tennero solo la prima parte. La loro descrizione si separa bene ma trascura la condivisione. **La verità sta in una combinazione**, e la differenza tra il modello a orbitali e il risultato esatto si chiama energia di **correlazione**.`] },
      { title: 'Quanto è precisa la teoria', blocks: [r`
Per $\mathrm{H_2}$ il calcolo si può fare quasi senza approssimazioni, aggiungendo relatività ed elettrodinamica quantistica. Nel 2019 l'energia per separare la molecola è stata misurata e calcolata:

- misura: 35 999,582 834(11) cm⁻¹
- teoria: 35 999,582 820(26) cm⁻¹

Coincidono entro meno di un miliardesimo. La chimica, qui, è fisica verificata a dieci cifre.`] },
    ] },
    { title: 'Atomi diversi', parts: [
      { title: 'Dal covalente allo ionico', blocks: [r`
Se i due atomi non sono uguali, le energie di partenza sono diverse. Trascurando $S$ e chiamando $\Delta$ la differenza e $\beta$ l'accoppiamento:

$$E_\pm = \bar E \pm \sqrt{\left(\tfrac\Delta2\right)^2+\beta^2}$$

L'orbitale legante si sposta verso l'atomo con l'energia più bassa, quello più **elettronegativo**. Quanta carica passa dipende solo da un rapporto:

$$q = \frac{\Delta/2}{\sqrt{(\Delta/2)^2+\beta^2}}$$`,
        { lab: 'polare', title: 'Laboratorio: chi tiene gli elettroni' }, r`
Covalente, polare e ionico **non sono tre tipi di legame**: sono tre zone della stessa curva. Lo stesso modello descrive un qubit, due [buche di potenziale](/schrodinger/livelli) vicine e un atomo nella luce.`] },
      { title: 'Azoto e ossigeno', blocks: [r`Con più elettroni si riempiono i livelli dal basso, due per orbitale. Quando due orbitali hanno la stessa energia, gli elettroni si dispongono separati e con spin paralleli.`,
        { figure: 'MoDiagram', caption: 'Elettroni di valenza. Blu leganti, arancione antileganti. Le altezze sono schematiche.' }, r`
Nell'ossigeno restano **due elettroni spaiati**, quindi la molecola è magnetica. La formula con i trattini, O=O, li mostra tutti accoppiati e sbaglia. Gli orbitali molecolari spiegano il fatto senza aggiunte.`,
        { photo: 'ossigeno', caption: 'Ossigeno liquido versato tra i poli di un magnete: il filo viene deviato.' },
        { table: ['Molecola', 'Ordine di legame', 'Lunghezza', 'Energia per separarla'], rows: [['H₂', '1', '74 pm', '436 kJ/mol'], ['N₂', '3', '110 pm', '945 kJ/mol'], ['O₂', '2', '121 pm', '498 kJ/mol'], ['F₂', '1', '141 pm', '159 kJ/mol'], ['HF', '1, polare', '92 pm', '570 kJ/mol']], caption: 'A 25 °C. Il legame triplo dell’azoto è tra i più forti: per questo l’aria è inerte e produrre fertilizzanti costa tanta energia.' }] },
    ] },
    { title: 'Molecole più grandi', parts: [
      { title: 'Il metodo di Hückel', blocks: [r`
Nelle molecole piane con doppi legami alternati ogni carbonio mette a disposizione un orbitale $p$, perpendicolare al piano. Hückel, nel 1931, li trattò da soli con tre regole: stessa energia $\alpha$ su ogni atomo, accoppiamento $\beta$ solo tra vicini, sovrapposizione trascurata.

Resta una matrice che ricalca il disegno della molecola. Per una catena e per un anello di $N$ atomi:

$$E_k = \alpha+2\beta\cos\frac{k\pi}{N+1}, \qquad E_k = \alpha+2\beta\cos\frac{2\pi k}{N}$$

Dato che $\beta$ è negativo, $\alpha+2\beta$ è l'energia più bassa.`,
        { lab: 'huckel', title: 'Laboratorio: elettroni su tutta la molecola' }] },
      { title: 'Perché il benzene è speciale', blocks: [r`
Sei atomi in anello danno livelli a $+2$, $+1$, $+1$, $-1$, $-1$, $-2$ in unità di $\beta$. Sei elettroni riempiono i tre leganti e guadagnano $2|\beta|$ rispetto a tre doppi legami isolati.

I sei legami sono **uguali**: 139,7 pm, a metà tra il singolo dell'etano, 153,5, e il doppio dell'etilene, 133,9. Non è una molecola che oscilla tra due disegni: è una sola, che i trattini non sanno rappresentare.

La regola generale: un anello è stabile con $4n+2$ elettroni, cioè 2, 6, 10. Con 4 due elettroni restano spaiati, e la molecola preferisce deformarsi. Provalo con il ciclobutadiene.`] },
      { title: 'Colore e conduzione', blocks: [r`
Più lunga è la catena, più i livelli si infittiscono e più diminuisce il salto tra l'ultimo pieno e il primo vuoto. L'etilene assorbe nell'ultravioletto. Il carotene, con undici doppi legami alternati, assorbe il blu: per questo le carote sono arancioni.

In un solido gli atomi sono miliardi di miliardi e i livelli formano **bande** continue. Metalli, semiconduttori e [diodi laser](/laser/tipi) nascono da qui.`] },
    ] },
    { title: 'I legami deboli', parts: [{ title: 'I legami deboli', blocks: [r`
Anche atomi che non condividono elettroni si attirano. Le nuvole fluttuano, e la fluttuazione di una orienta quella dell'altra: ne risulta un'attrazione che cala come $1/r^6$, spiegata da London nel 1930. È la forza di **van der Waals**.

Il **legame a idrogeno** è più forte. Un idrogeno legato a un atomo elettronegativo resta quasi scoperto e attira una coppia di elettroni di un'altra molecola.`,
      { table: ['Legame', 'Energia tipica', 'Dove'], rows: [['Covalente', '150–950 kJ/mol', 'dentro le molecole'], ['A idrogeno', '5–40 kJ/mol', 'acqua, DNA, proteine'], ['Van der Waals', '0,5–10 kJ/mol', 'gas liquefatti, grafite, zampe del geco'], ['Agitazione termica a 25 °C', '2,5 kJ/mol', 'il termine di paragone']] }, r`
Il laboratorio [Dal gas alla goccia](/atomi/deboli?par=2) mostra la forza di van der Waals all'opera.

La vita sfrutta questa differenza. I legami forti conservano la struttura, quelli deboli si aprono e si chiudono a temperatura ambiente: così due filamenti di DNA si separano senza rompersi.`] }] },
    { title: 'Oggi', parts: [{ title: 'Oggi', blocks: [{ cards: [
      { name: 'Il funzionale della densità', text: r`Con $N$ elettroni la funzione d'onda dipende da $3N$ coordinate. Kohn mostrò che per lo stato più basso basta la **densità**, che ne ha tre. Il metodo gli valse il Nobel nel 1998 ed è il cavallo da lavoro della chimica al calcolatore: farmaci, batterie, catalizzatori.` },
      { name: 'Vedere i legami', text: r`Dal 2012 un microscopio a forza atomica, con una sola molecola di monossido di carbonio sulla punta, distingue legami di ordine diverso dentro la stessa molecola.` },
      { name: 'Il banco di prova dei computer quantistici', text: r`Il nucleo di ferro e molibdeno dell'enzima nitrogenasi trasforma l'azoto dell'aria a temperatura ambiente. Era indicato come problema ideale per un computer quantistico. Nel 2026 il premio Gordon Bell è andato a un gruppo che lo ha affrontato in 105 minuti su un supercomputer **classico**. Il calcolo riguarda un modello semplificato: la chimica dell'enzima vero resta da spiegare.` },
      { name: 'Schermi OLED', text: r`Molecole con doppi legami alternati emettono luce quando elettroni e lacune si incontrano. La lunghezza della parte coniugata ne regola il colore.` },
    ] }] }] },
    single('Equivoci', { table: ['Si sente dire', 'In realtà'], rows: [
      ['Il legame è un’attrazione tra spin opposti', 'Gli spin opposti permettono ai due elettroni di stare nello stesso orbitale'],
      ['Rompere un legame libera energia', 'Richiede sempre energia: a liberarla è la formazione di legami più forti'],
      ['Gli atomi vogliono otto elettroni', 'È una regola pratica: idrogeno, boro, zolfo e metalli la violano'],
      ['Il benzene oscilla tra due forme', 'È un solo stato, con sei legami uguali'],
      ['Gli orbitali sono oggetti che si toccano', 'Sono funzioni usate per costruire lo stato: basi diverse descrivono la stessa molecola']] }),
    single('Esercizi', { exercises: [
      { level: 'Base', ask: r`Il legame di $\mathrm{H_2}$ vale 436 kJ/mol. A quanti elettronvolt per molecola corrisponde? Quale luce può romperlo?`, answer: r`$436/96{,}49 = 4{,}52$ eV. $\lambda = 1239{,}8/4{,}52 \simeq 274$ nm: ultravioletto. In pratica l'idrogeno non assorbe quella luce, e servono lunghezze d'onda molto più corte.` },
      { level: 'Base', ask: r`Togli un elettrone a $\mathrm{N_2}$ e uno a $\mathrm{O_2}$. Quale legame si indebolisce e quale si rafforza?`, answer: r`$\mathrm{N_2^+}$ perde un elettrone legante: l'ordine passa da 3 a 2,5 e si indebolisce. $\mathrm{O_2^+}$ ne perde uno **antilegante**: l'ordine sale da 2 a 2,5 e la molecola si accorcia.` },
      { level: 'Intermedio', ask: r`Mostra che l'orbitale antilegante sale più di quanto il legante scenda.`, answer: r`Rispetto ad $\alpha$: $E_+-\alpha = \dfrac{\beta-\alpha S}{1+S}$ e $E_--\alpha = -\dfrac{\beta-\alpha S}{1-S}$. Il numeratore è lo stesso e negativo; con $S>0$ il secondo denominatore è più piccolo, quindi il secondo spostamento è maggiore.` },
      { level: 'Intermedio', ask: r`Trova i livelli π del butadiene e il guadagno per delocalizzazione.`, answer: r`Con $x=(E-\alpha)/\beta$ il determinante dà $x^4-3x^2+1=0$, quindi $x=\pm1{,}618$ e $\pm0{,}618$. Quattro elettroni nei due livelli più bassi: $2(1{,}618+0{,}618)=4{,}472$. Due doppi legami isolati danno 4: il guadagno è $0{,}472\,|\beta|$.` },
      { level: 'Avanzato', ask: r`Per due atomi diversi ricava la quota di elettrone sull'atomo B nell'orbitale legante.`, answer: r`Con energie $\pm\Delta/2$ e accoppiamento $\beta$, scrivi $\psi=\sin\theta\,\varphi_A+\cos\theta\,\varphi_B$. La diagonalizzazione dà $\cos2\theta = \dfrac{\Delta/2}{\sqrt{(\Delta/2)^2+\beta^2}}$. La quota su B è $\cos^2\theta = \tfrac12(1+\cos2\theta)$ e due elettroni portano a B una carica netta $2\cos^2\theta-1=\cos2\theta$.` },
      { level: 'Avanzato', ask: r`Dal teorema del viriale, $2\langle T\rangle+\langle V\rangle=0$ all'equilibrio, dimostra che formando un legame l'energia cinetica aumenta.`, answer: r`Con $E=T+V$ segue $T=-E$. Vale per gli atomi separati e per la molecola all'equilibrio, quindi $\Delta T=-\Delta E$. Se il legame si forma $\Delta E<0$, dunque $\Delta T>0$ e $\Delta V=2\Delta E$. Non contraddice il grafico: lontano dall'equilibrio il teorema ha un termine in più, $R\,dE/dR$.` },
    ] }),
    single('Per approfondire', r`
**Nell'app.** [Chimica: H₂⁺ e tavola periodica](/fondamenti/chimica), [atomo di idrogeno](/schrodinger/idrogeno), [momento angolare e spin](/fondamenti/fisica/spin).

**Fonti.** [Levine e Head-Gordon, origine del legame covalente, 2020](https://escholarship.org/uc/item/8mk224b5), [LibreTexts, il legame secondo Slater e Ruedenberg](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Quantum_Tutorials_%28Rioux%29/03%3A_Chemical_Bonding/3.06%3A_The_Covalent_Bond_According_to_Slater_and_Ruedenberg), [energia di dissociazione di H₂, 2019](https://arxiv.org/abs/1902.09471), [NIST, dati sperimentali del benzene](https://cccbdb.nist.gov/exp2x.asp?casno=71432&charge=0), [Nobel per la chimica 1998](https://www.nobelprize.org/prizes/chemistry/1998/press-release/), [Science, ordine di legame al microscopio, 2012](https://doi.org/10.1126/science.1225621), [Supercomputing News, premio Gordon Bell 2026](https://www.supercomputing.news/hpc/gordon-bell-prize-2026-femoco-lineshine).`),
  ],
}
