export interface Topic { title: string; text: string; ask: string; answer: string; /** Capitolo lungo che approfondisce l'argomento. */ chapter?: string }
const r = String.raw

export const MATHS: Topic[] = [
  { title: 'Numeri complessi', text: r`
Un numero complesso $z = a+ib$ è un punto nel piano. Si può scrivere anche con distanza e angolo:

$$z = \rho\,e^{i\theta} = \rho\,(\cos\theta + i\sin\theta)$$

Moltiplicare per $e^{i\theta}$ significa ruotare di $\theta$. Il modulo quadro è $|z|^2 = z^*z = a^2+b^2$.

**Perché serve.** La funzione d'onda è complessa. L'angolo, la **fase**, non si misura da solo, ma decide come due ampiezze si sommano. L'interferenza è tutta qui.`,
    ask: r`Due ampiezze valgono $\psi_1 = \tfrac12$ e $\psi_2 = \tfrac12e^{i\theta}$. Quanto vale $|\psi_1+\psi_2|^2$ per $\theta = 0$, $90°$ e $180°$?`,
    answer: r`$|\psi_1+\psi_2|^2 = \tfrac14|1+e^{i\theta}|^2 = \tfrac12(1+\cos\theta)$. Quindi $1$, $\tfrac12$ e $0$. Sommando le probabilità invece delle ampiezze si otterrebbe sempre $\tfrac12$.` },
  { title: 'Derivate parziali', text: r`
Se una funzione dipende da più variabili, la derivata parziale ne muove una sola e tiene ferme le altre:

$$\frac{\partial}{\partial x}\,\sin(kx-\omega t) = k\cos(kx-\omega t)$$

La derivata prima è una pendenza, la seconda una **curvatura**.

**Perché serve.** Nell'equazione di Schrödinger la curvatura nello spazio misura l'energia cinetica. Una funzione d'onda molto ondulata ha molta energia.`,
    ask: r`Per $\psi = e^{i(kx-\omega t)}$ calcola $-\frac{\hbar^2}{2m}\frac{\partial^2\psi}{\partial x^2}$ e $i\hbar\frac{\partial\psi}{\partial t}$. Quando sono uguali?`,
    answer: r`La prima dà $\frac{\hbar^2k^2}{2m}\psi$, la seconda $\hbar\omega\,\psi$. Sono uguali se $\hbar\omega = \hbar^2k^2/2m$, cioè $E = p^2/2m$: è l'energia di una particella libera.` },
  { title: 'Integrali e normalizzazione', text: r`
L'integrale somma infiniti contributi. Se $|\psi(x)|^2$ è una densità di probabilità, la probabilità di trovare la particella tra $a$ e $b$ è

$$P = \int_a^b|\psi(x)|^2\,dx$$

Su tutto lo spazio deve fare 1. Molti calcoli iniziano così, scegliendo la costante davanti a $\psi$.

L'integrale più usato è quello gaussiano: $\int_{-\infty}^{\infty}e^{-ax^2}dx = \sqrt{\pi/a}$.`,
    ask: r`Trova $A$ perché $\psi = A\sin(\pi x/L)$ sia normalizzata tra $0$ e $L$. Quanto vale la probabilità nel terzo centrale?`,
    answer: r`$A^2\cdot\tfrac L2 = 1$, quindi $A = \sqrt{2/L}$. Nel terzo centrale $P = \tfrac13+\tfrac{\sqrt3}{2\pi} \simeq 0{,}609$: quasi il doppio di una distribuzione uniforme.` },
  { title: 'Vettori e prodotto interno', text: r`
Uno stato quantistico è un vettore in uno spazio con numeri complessi. Il prodotto interno misura la somiglianza:

$$\langle\varphi|\psi\rangle = \sum_i\varphi_i^*\psi_i \quad\text{oppure}\quad \int\varphi^*(x)\,\psi(x)\,dx$$

Vale zero se i due stati sono **ortogonali**, cioè perfettamente distinguibili. Una base ortonormale permette di scrivere ogni stato come somma:

$$|\psi\rangle = \sum_n c_n|n\rangle, \qquad c_n = \langle n|\psi\rangle$$

**Perché serve.** $|c_n|^2$ è la probabilità di ottenere il risultato $n$.`,
    ask: r`$|\psi\rangle = \tfrac35|0\rangle + \tfrac45i\,|1\rangle$. È normalizzato? Con che probabilità una misura nella base $|\pm\rangle$ dà $|+\rangle$?`,
    answer: r`$\tfrac9{25}+\tfrac{16}{25} = 1$, sì. $\langle+|\psi\rangle = \tfrac{1}{\sqrt2}(\tfrac35+\tfrac45i)$, il cui modulo quadro è $\tfrac12$. Puoi verificarlo nella [notazione di Dirac](/notazione).` },
  { title: 'Matrici, autovalori e operatori', text: r`
Una matrice trasforma vettori in vettori. Un **autovettore** cambia solo lunghezza:

$$\hat A|a\rangle = a\,|a\rangle$$

Le grandezze misurabili sono operatori **hermitiani**, cioè uguali alla propria trasposta coniugata. Hanno due proprietà decisive: autovalori reali e autovettori ortogonali. Gli autovalori sono i risultati possibili di una misura.

Due grandezze si conoscono insieme solo se i loro operatori commutano. Per posizione e impulso

$$[\hat x,\hat p] = \hat x\hat p-\hat p\hat x = i\hbar$$`,
    ask: r`Trova autovalori e autovettori di $X = \begin{pmatrix}0&1\\1&0\end{pmatrix}$. Commuta con $Z = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$?`,
    answer: r`$\det(X-\lambda) = \lambda^2-1$, quindi $\lambda = \pm1$ con autovettori $\tfrac{1}{\sqrt2}(1,\pm1)$. $XZ = -ZX$: non commutano. Uno spin definito lungo $z$ è del tutto indefinito lungo $x$.` },
  { title: 'Serie e trasformata di Fourier', text: r`
Ogni onda periodica è una somma di seni e coseni. Il laboratorio qui sopra ne ricostruisce tre. Per una funzione non periodica la somma diventa un integrale:

$$\varphi(k) = \frac{1}{\sqrt{2\pi}}\int\psi(x)\,e^{-ikx}\,dx$$

$\varphi(k)$ contiene le stesse informazioni di $\psi(x)$, ma lette in numeri d'onda, cioè in impulsi.

**Perché serve.** Un impulso stretto richiede molte frequenze, uno largo poche. È un fatto matematico, vero anche per i suoni. Tradotto con $p=\hbar k$ diventa il **principio di indeterminazione**.`,
    ask: r`Una gaussiana $\psi\propto e^{-x^2/4\sigma^2}$ ha $\Delta x=\sigma$. La sua trasformata è $\varphi\propto e^{-\sigma^2k^2}$. Quanto vale $\Delta x\,\Delta p$?`,
    answer: r`$|\varphi|^2\propto e^{-2\sigma^2k^2}$ ha $\Delta k = 1/2\sigma$. Quindi $\Delta x\,\Delta p = \hbar/2$: la gaussiana raggiunge il minimo possibile.` },
  { title: 'Probabilità, media e scarto', text: r`
Con risultati $x_i$ e probabilità $P_i$:

$$\langle x\rangle = \sum_iP_ix_i, \qquad (\Delta x)^2 = \langle x^2\rangle-\langle x\rangle^2$$

La media non è il risultato più probabile, e può anche non essere un risultato possibile: il valore medio di un dado è 3,5.

Con $N$ misure la media sperimentale ha un errore di circa $\Delta x/\sqrt N$. Per dimezzarlo servono quattro volte le misure. Lo vedi all'opera nel [test di Bell](/entanglement/bell).`,
    ask: r`Uno spin dà $+1$ con probabilità $0{,}8$ e $-1$ con probabilità $0{,}2$. Trova media e scarto. Quante misure servono per un errore di $0{,}01$ sulla media?`,
    answer: r`$\langle s\rangle = 0{,}6$, $\Delta s = \sqrt{1-0{,}36} = 0{,}8$. Da $0{,}8/\sqrt N = 0{,}01$ segue $N = 6400$.` },
  { title: 'Equazioni differenziali e condizioni al bordo', text: r`
Un'equazione differenziale lega una funzione alle sue derivate. Se il potenziale non dipende dal tempo si cerca $\Psi(x,t) = \psi(x)\,e^{-iEt/\hbar}$: è la **separazione delle variabili**, e lascia un'equazione solo per $\psi(x)$.

Le soluzioni sono tantissime, ma quelle accettabili poche: $\psi$ dev'essere continua e normalizzabile. **Sono le condizioni al bordo a rendere discreti i livelli**, come i due estremi fissi scelgono le note di una corda.`,
    ask: r`Risolvi $\psi'' = -k^2\psi$ con $\psi(0)=\psi(L)=0$ e trova le energie.`,
    answer: r`$\psi = A\sin kx$ soddisfa il primo bordo. Il secondo chiede $kL = n\pi$ con $n=1,2,3,\dots$ Quindi $E_n = \hbar^2k^2/2m = n^2\pi^2\hbar^2/2mL^2$.` },
]

export const PHYSICS: Topic[] = [
  { title: 'Energia e hamiltoniana', text: r`
In meccanica classica l'energia totale è $H = \frac{p^2}{2m}+V(x)$. Conoscerla basta a prevedere il moto:

$$\dot x = \frac{\partial H}{\partial p}, \qquad \dot p = -\frac{\partial H}{\partial x}$$

La meccanica quantistica parte dalla stessa funzione e sostituisce $p$ con l'operatore $-i\hbar\,\partial_x$. Il risultato è l'equazione di Schrödinger.

I valori medi seguono leggi simili a quelle classiche: è il **teorema di Ehrenfest**.`,
    ask: r`Per una molla $V = \tfrac12m\omega^2x^2$ ricava l'equazione del moto. Qual è l'energia minima classica? E quella quantistica?`,
    answer: r`$\dot p = -m\omega^2x$, quindi $\ddot x = -\omega^2x$. Classicamente il minimo è 0, a riposo. In quella quantistica è $\tfrac12\hbar\omega$: posizione e impulso non possono essere nulli insieme.` },
  { title: 'Onde e sovrapposizione', text: r`
Un'onda ha lunghezza $\lambda$, frequenza $\nu$ e velocità $v=\lambda\nu$. Due onde si sommano punto per punto: dove sono in accordo si rafforzano, dove sono in opposizione si annullano.

Un gruppo di onde vicine avanza con la **velocità di gruppo** $d\omega/dk$, che può essere diversa da quella delle singole creste. Per una particella quantistica la velocità di gruppo è $p/m$, cioè la velocità ordinaria.`,
    ask: r`Per una particella libera $\omega = \hbar k^2/2m$. Quanto valgono velocità di fase e di gruppo?`,
    answer: r`Fase: $\omega/k = \hbar k/2m = v/2$. Gruppo: $d\omega/dk = \hbar k/m = v$. Si muove con la particella il gruppo, non la cresta. Confrontale nel laboratorio delle [onde](/onde).` },
  { title: 'Forza elettrica e potenziale', text: r`
Elettrone e nucleo si attirano con energia

$$V(r) = -\frac{Ze^2}{4\pi\varepsilon_0r}$$

Un numero comodo da ricordare: $\frac{e^2}{4\pi\varepsilon_0} \simeq 1{,}44$ eV·nm.

Secondo la fisica classica un elettrone in orbita irradia, perde energia e cade nel nucleo in circa $10^{-11}$ secondi. La materia esiste, quindi serviva un'altra teoria.`,
    ask: r`Quanto vale $V$ alla distanza di $0{,}0529$ nm da un protone? Confrontala con l'energia dell'idrogeno, $-13{,}6$ eV.`,
    answer: r`$V = -1{,}44/0{,}0529 \simeq -27{,}2$ eV, il doppio dell'energia totale. L'altra metà, $+13{,}6$ eV, è energia cinetica: è il **teorema del viriale**.` },
  { title: 'Quanti: Planck, Einstein, de Broglie', chapter: 'quanti', text: r`
Tre passi in ventiquattro anni.

- **1900, Planck.** Lo spettro di un corpo caldo si spiega solo se l'energia viene scambiata a pacchetti $h\nu$. Il laboratorio qui sopra mostra che cosa succede senza quell'ipotesi.
- **1905, Einstein.** I pacchetti sono reali: la luce è fatta di quanti.
- **1924, de Broglie.** Vale anche al contrario: ogni particella ha una lunghezza d'onda $\lambda = h/p$.

La lunghezza d'onda di un oggetto quotidiano è così piccola che nessun esperimento la vede.`,
    ask: r`Calcola $\lambda$ per un elettrone da 100 eV e per una palla da tennis di 58 g a 50 m/s.`,
    answer: r`Elettrone: $\lambda = h/\sqrt{2mE} \simeq 0{,}123$ nm, come la distanza tra gli atomi. Palla: $\lambda \simeq 2{,}3\cdot10^{-34}$ m, circa $10^{19}$ volte più piccola di un protone.` },
  { title: 'Indeterminazione', chapter: 'indeterminazione', text: r`
$$\Delta x\,\Delta p \geq \frac\hbar2$$

**Non riguarda la qualità degli strumenti.** Dice che non esiste uno stato con posizione e impulso entrambi netti. È la proprietà di Fourier vista tra i fondamenti di matematica.

Conseguenza concreta: confinare costa energia. Più stretta è la scatola, più alto è il livello più basso. È anche il motivo per cui gli atomi hanno una dimensione.`,
    ask: r`Stima l'energia cinetica minima di un elettrone confinato in $\Delta x = 0{,}05$ nm. E in un nucleo, $\Delta x = 2$ fm?`,
    answer: r`$\Delta p = \hbar/2\Delta x$ e $E = \Delta p^2/2m \simeq 3{,}8$ eV per dimensione: la scala degli atomi. Nel nucleo $\Delta p\,c \simeq 49$ MeV, molto più dell'energia degli elettroni emessi nei decadimenti: gli elettroni non stanno nel nucleo.` },
  { title: 'Momento angolare e spin', chapter: 'spin', text: r`
Il momento angolare orbitale ha solo valori discreti: $L^2 = \hbar^2l(l+1)$ e $L_z = m\hbar$, con $m$ da $-l$ a $l$.

Lo **spin** è un momento angolare che la particella ha da ferma. Per l'elettrone vale $\tfrac12$ e dà sempre due risultati, $\pm\hbar/2$. **Non è una rotazione su sé stessa:** una pallina delle dimensioni compatibili con gli esperimenti dovrebbe girare molto più veloce della luce.

Una rotazione di 360° cambia segno allo stato di uno spin $\tfrac12$. Ne servono 720° per tornare all'inizio.`,
    ask: r`Quanti stati ha un elettrone con $n=3$, contando lo spin?`,
    answer: r`$l = 0, 1, 2$ danno $1+3+5 = 9$ orbitali, per due spin fanno $18$. In generale $2n^2$.` },
  { title: 'Particelle identiche e principio di Pauli', text: r`
Due elettroni non hanno targhe: scambiarli non cambia nulla di misurabile. Lo stato può solo restare uguale (**bosoni**) o cambiare segno (**fermioni**):

$$\psi(1,2) = \pm\,\psi(2,1)$$

Con il segno meno, due fermioni nello stesso stato danno $\psi = -\psi = 0$. È il **principio di esclusione**. Senza, tutti gli elettroni starebbero nel livello più basso e non ci sarebbe la chimica.

I bosoni fanno il contrario: preferiscono lo stesso stato. Il laser funziona per questo.`,
    ask: r`Quattro elettroni senza interazione in una buca infinita con livello base $E_1$. Qual è l'energia totale minima? E con quattro bosoni?`,
    answer: r`Due per livello: $2E_1+2\cdot4E_1 = 10E_1$. Quattro bosoni di spin 0 stanno tutti in basso: $4E_1$.` },
]

export const CHEMISTRY: Topic[] = [
  { title: 'Numeri quantici e orbitali', text: r`
Un orbitale è una soluzione dell'equazione di Schrödinger per un elettrone, indicata da tre numeri.

- $n = 1, 2, 3,\dots$: energia e dimensione.
- $l = 0,\dots,n-1$: forma. Le lettere sono $s$, $p$, $d$, $f$.
- $m = -l,\dots,l$: orientazione.

Il quarto numero è lo spin. Le immagini mostrano la probabilità di trovare l'elettrone, **non la sua traiettoria**. Puoi ruotarle nel laboratorio dell'[idrogeno](/schrodinger/idrogeno).`,
    ask: r`Quante superfici nodali ha un orbitale $3d$? E un $3s$? Quante di tipo sferico?`,
    answer: r`Sempre $n-1 = 2$ in totale. Le angolari sono $l$, le sferiche $n-l-1$. Il $3d$ ne ha 2 angolari e 0 sferiche, il $3s$ 0 angolari e 2 sferiche.` },
  { title: 'Riempimento e tavola periodica', text: r`
Tre regole per lo stato di energia minima.

- **Riempimento:** prima gli orbitali con $n+l$ più basso; a parità, quelli con $n$ più basso.
- **Pauli:** al massimo due elettroni per orbitale, con spin opposti.
- **Hund:** in orbitali di uguale energia gli elettroni si dispongono separati, con spin paralleli.

La forma della tavola segue da qui: blocchi larghi 2, 6, 10 e 14.

**La prima regola è approssimata.** Venti elementi la violano, come cromo e rame, perché i livelli $s$ e $d$ sono vicini. Nella tavola qui sotto li trovi segnati.`,
    ask: r`Il ferro ha $Z=26$. Quanti elettroni spaiati? Quali elettroni perde per diventare Fe²⁺?`,
    answer: r`$[\mathrm{Ar}]\,3d^6\,4s^2$: sei elettroni in cinque orbitali $d$, quindi 4 spaiati. Perde i due $4s$, che stanno più all'esterno: $\mathrm{Fe}^{2+}$ è $[\mathrm{Ar}]\,3d^6$.` },
  { title: 'Legame chimico', chapter: 'legame', text: r`
Quando due atomi si avvicinano le loro onde si sovrappongono. Sommate danno un orbitale **legante**, sottratte uno **antilegante**.

Il laboratorio lo calcola per il caso più semplice, un elettrone e due protoni. Nel legante la carica si accumula tra i nuclei e l'energia scende. Nell'antilegante c'è un nodo e l'energia sale.

L'ordine di legame è $\tfrac12(\text{leganti}-\text{antileganti})$.

**Attenzione.** Il legame non nasce solo dall'attrazione: conta molto anche l'energia cinetica, che scende perché l'elettrone ha più spazio.`,
    ask: r`Qual è l'ordine di legame di $\mathrm{H_2}$, $\mathrm{He_2}$ e $\mathrm{He_2^+}$?`,
    answer: r`$\mathrm{H_2}$: $\tfrac12(2-0) = 1$. $\mathrm{He_2}$: $\tfrac12(2-2) = 0$, nessun legame covalente. $\mathrm{He_2^+}$: $\tfrac12(2-1) = \tfrac12$, debole ma esiste.` },
  { title: 'Ibridazione e forma delle molecole', text: r`
Il carbonio ha un orbitale $2s$ e tre $2p$, eppure nel metano i quattro legami sono uguali. Si possono combinare i quattro orbitali in quattro equivalenti, gli $sp^3$, diretti ai vertici di un tetraedro.

Con tre legami si usano gli $sp^2$, a 120°, e resta un $p$ libero per il doppio legame. Con due gli $sp$, a 180°.

**È un cambio di base, non un processo fisico.** Lo stesso stato si può descrivere con orbitali diffusi su tutta la molecola, che spiegano meglio altri dati, come gli spettri.`,
    ask: r`Calcola l'angolo tra due vertici di un tetraedro regolare.`,
    answer: r`Con vertici $(1,1,1)$ e $(1,-1,-1)$ il prodotto scalare è $-1$ e i moduli sono $\sqrt3$. Quindi $\cos\theta = -\tfrac13$ e $\theta = 109{,}5°$.` },
  { title: 'Spettri e transizioni', text: r`
Un atomo assorbe o emette luce solo se il fotone ha l'energia giusta:

$$h\nu = E_{alto}-E_{basso}$$

Ogni elemento ha quindi una firma di righe. Una conversione utile: $E\,[\mathrm{eV}] = 1239{,}8/\lambda\,[\mathrm{nm}]$.

Non tutti i salti sono permessi. Per la luce ordinaria $l$ cambia di 1, perché il fotone porta con sé momento angolare.

Il righello dell'energia è anche un orologio: il secondo è definito da una transizione del cesio.`,
    ask: r`Calcola la lunghezza d'onda della riga dell'idrogeno da $n=3$ a $n=2$. Di che colore è?`,
    answer: r`$\Delta E = 13{,}606\,(\tfrac14-\tfrac19) = 1{,}890$ eV, quindi $\lambda \simeq 656$ nm: rosso. È il colore delle nebulose di idrogeno.` },
  { title: 'Carica efficace e ionizzazione', text: r`
Con molti elettroni non esiste una soluzione esatta. Un'idea utile: ogni elettrone vede il nucleo schermato dagli altri, con una **carica efficace** $Z_{eff}<Z$:

$$E \simeq -13{,}6\,\mathrm{eV}\;\frac{Z_{eff}^2}{n^2}$$

Lungo un periodo $Z_{eff}$ cresce: gli atomi si restringono e diventa più difficile strappare un elettrone. Scendendo in un gruppo cresce $n$ e accade il contrario.

È un'approssimazione. I calcoli seri usano metodi numerici come Hartree-Fock o il funzionale della densità.`,
    ask: r`L'elettrone esterno del sodio ($3s$) si strappa con $5{,}14$ eV. Quanto vale $Z_{eff}$?`,
    answer: r`$Z_{eff} = 3\sqrt{5{,}14/13{,}6} \simeq 1{,}84$. Il nucleo ha carica 11, ma gli altri dieci elettroni ne schermano circa nove.` },
]
