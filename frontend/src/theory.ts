// Testi dei laboratori, su due livelli: prima l'idea, poi la derivazione. Le formule sono in LaTeX.
const r = String.raw

import { TUNNEL_TODAY } from './theoryToday.ts'
import { BELL_INTRO, CIRCUITS_INTRO, ENERGY_INTRO, ENTANGLEMENT_INTRO, FINE_INTRO, HYDROGEN_INTRO, KLEIN_INTRO, LEVELS_INTRO, NOTATION_INTRO, SHOR_INTRO, SLITS_INTRO, WAVES_INTRO, ZITTER_INTRO } from './theoryIntro.ts'

export interface Fact { name: string; text: string }
/** Usi attuali e curiosità, con le fonti. */
export interface Today { uses: Fact[]; facts: Fact[]; sources: string }
export interface Theory { intuition: string; derivation: string; today?: Today }

export const WAVES: Theory = {
  intuition: r`
Pizzica una corda tesa: ogni tratto viene tirato dai tratti vicini. Più la corda è **curva** in un punto, più forte è la spinta che la raddrizza. L'equazione delle onde dice solo questo: l'accelerazione è proporzionale alla curvatura.

L'impulso si divide in due metà che corrono in versi opposti senza cambiare forma. Agli estremi, che sono fissi, tornano indietro capovolte.

L'equazione di Schrödinger sembra simile, ma ha una differenza decisiva: contiene la derivata **prima** nel tempo e un numero complesso. Per questo un pacchetto quantistico libero si allarga, mentre l'impulso sulla corda resta uguale.` + WAVES_INTRO.more,
  today: WAVES_INTRO.today,
  derivation: r`
Per una corda con tensione $T$ e densità lineare $\mu$, la forza verticale su un tratto $dx$ è $T\,[u_x(x+dx)-u_x(x)] = T\,u_{xx}\,dx$. Con la legge di Newton, per spostamenti piccoli:

$$\frac{\partial^2 u}{\partial t^2} = c^2\,\frac{\partial^2 u}{\partial x^2}, \qquad c = \sqrt{T/\mu}$$

**Soluzione di d'Alembert.** Ogni soluzione è la somma di due profili che viaggiano: $u(x,t) = f(x-ct) + g(x+ct)$. Se la corda parte ferma con forma $u_0$, allora $f = g = u_0/2$.

**Modi normali.** Con estremi fissi in $0$ e $L$ si prova $u = X(x)\,\Theta(t)$. Le condizioni ai bordi ammettono solo

$$X_n(x) = \sin\frac{n\pi x}{L}, \qquad \omega_n = \frac{n\pi c}{L}, \qquad n = 1, 2, 3, \dots$$

Sono le stesse funzioni della particella in una buca infinita: i bordi rendono discrete le frequenze qui e le energie là.

**Dispersione.** Inserisci $e^{i(kx-\omega t)}$ nelle due equazioni:

$$\text{corda: } \omega = ck \qquad\qquad \text{particella libera: } \omega = \frac{\hbar k^2}{2m}$$

Nel primo caso tutte le componenti hanno la stessa velocità. Nel secondo la velocità di gruppo $v_g = d\omega/dk = \hbar k/m$ dipende da $k$, quindi il pacchetto si allarga.

**Calcolo.** $u_i^{j+1} = u_{i-1}^{j} + u_{i+1}^{j} - u_i^{j-1}$, con passo temporale $\Delta x/c$. Con questa scelta lo schema è esatto sui punti della griglia.`,
}

export const LEVELS: Theory = {
  intuition: r`
Una particella confinata si comporta come una corda tra due estremi: si adattano solo certe onde. Ogni onda permessa ha la sua energia, quindi l'energia è a **gradini**.

Tre fatti da verificare con i cursori:

- **Più stringi la buca, più i livelli salgono.** Confinare costa energia.
- **Il livello più basso non è mai sul fondo.** Una particella ferma in un punto preciso violerebbe il principio di indeterminazione.
- **Se le pareti hanno altezza finita, l'onda sporge oltre il bordo.** È l'origine dell'effetto tunnel.

La curva $|\psi|^2$ indica dove è probabile trovare la particella, non una particella spalmata nello spazio.` + LEVELS_INTRO.more,
  today: LEVELS_INTRO.today,
  derivation: r`
Si parte dall'equazione dipendente dal tempo, in una dimensione:

$$i\hbar\,\frac{\partial \Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2 \Psi}{\partial x^2} + V(x)\,\Psi$$

Se $V$ non dipende dal tempo si cerca $\Psi(x,t) = \psi(x)\,e^{-iEt/\hbar}$. Resta un problema agli autovalori:

$$-\frac{\hbar^2}{2m}\,\psi'' + V(x)\,\psi = E\,\psi$$

**Buca infinita larga $L$.** Dentro $V=0$, quindi $\psi'' = -k^2\psi$ con $k = \sqrt{2mE}/\hbar$. Le condizioni $\psi(0)=\psi(L)=0$ impongono $kL = n\pi$:

$$\psi_n = \sqrt{\tfrac{2}{L}}\,\sin\frac{n\pi x}{L}, \qquad E_n = \frac{\hbar^2\pi^2 n^2}{2mL^2}$$

**Buca finita di profondità $V_0$.** Fuori l'onda decade come $e^{-\kappa|x|}$, con $\kappa = \sqrt{2m(V_0-E)}/\hbar$. Si impone la continuità di $\psi$ e $\psi'$ ai bordi. Con $z = kL/2$ e $z_0 = \tfrac{L}{2\hbar}\sqrt{2mV_0}$:

$$z\tan z = \sqrt{z_0^2 - z^2}\ \text{(pari)}, \qquad -z\cot z = \sqrt{z_0^2 - z^2}\ \text{(dispari)}$$

C'è sempre almeno uno stato legato, e il loro numero è finito.

**Oscillatore armonico.** Con $V = \tfrac12 m\omega^2x^2$ si definisce $\hat a = \sqrt{\tfrac{m\omega}{2\hbar}}\left(\hat x + \tfrac{i\hat p}{m\omega}\right)$. Da $[\hat x,\hat p]=i\hbar$ segue $[\hat a,\hat a^\dagger]=1$ e $\hat H = \hbar\omega(\hat a^\dagger\hat a + \tfrac12)$, quindi

$$E_n = \hbar\omega\left(n + \tfrac12\right), \qquad n = 0, 1, 2, \dots$$

**Calcolo.** La derivata seconda diventa $(\psi_{i+1}-2\psi_i+\psi_{i-1})/h^2$. L'equazione si riduce agli autovalori di una matrice tridiagonale simmetrica, trovati per bisezione. L'errore scende come $h^2$.`,
}

export const TUNNEL: Theory = {
  today: TUNNEL_TODAY,
  intuition: r`
Lancia una pallina contro un muro più alto della sua energia: torna sempre indietro. Un elettrone a volte si trova dall'altra parte. È l'**effetto tunnel**.

L'onda non si ferma di colpo sulla barriera: dentro si attenua in modo esponenziale. Se la barriera è sottile, dall'altro lato resta un'ampiezza non nulla, e quindi una probabilità di trovare lì la particella. L'elettrone non scava e non prende energia in prestito: esce con la stessa energia con cui è entrato.

### Quanto conta lo spessore

Per un elettrone bloccato da una barriera di 4,5 eV, tipica di un metallo nel vuoto, la probabilità cala di circa **nove volte per ogni decimo di nanometro**, meno del diametro di un atomo. Nessun altro effetto comune è così sensibile alla distanza. È il motivo per cui il tunnel è sia uno strumento preciso sia un problema per chi progetta chip.

### Che cosa provare con i cursori

- **Raddoppia la larghezza:** la probabilità di passare crolla.
- **Aumenta la massa:** crolla ancora. Per questo il tunnel riguarda elettroni e nuclei leggeri, non le palline.
- **Sali sopra la barriera:** una parte viene comunque riflessa. Classicamente non succede.
- **Prova le due barriere:** a certe energie il passaggio è quasi completo. È il principio del diodo a tunnel risonante.

### L'equivoco più comune

L'elettrone non si divide in due: a dividersi è l'onda di probabilità. Una misura lo trova intero, da una parte o dall'altra.`,
  derivation: r`
Per una barriera rettangolare di altezza $V_0$ e larghezza $d$, con $E<V_0$:

$$\psi = \begin{cases} e^{ikx} + r\,e^{-ikx} & x<0 \\ A\,e^{\kappa x} + B\,e^{-\kappa x} & 0<x<d \\ t\,e^{ikx} & x>d \end{cases} \qquad k = \frac{\sqrt{2mE}}{\hbar}, \quad \kappa = \frac{\sqrt{2m(V_0-E)}}{\hbar}$$

Le quattro condizioni di continuità di $\psi$ e $\psi'$ determinano $r, A, B, t$. Eliminando $A$ e $B$:

$$T = |t|^2 = \left[1 + \frac{V_0^2\,\sinh^2(\kappa d)}{4E(V_0-E)}\right]^{-1}$$

Se $\kappa d \gg 1$ si ottiene $T \approx 16\,\tfrac{E}{V_0}\left(1-\tfrac{E}{V_0}\right)e^{-2\kappa d}$. Per $E>V_0$ si sostituisce $\sinh$ con $\sin$: $T=1$ quando nella barriera entra un numero intero di mezze onde.

**Conservazione.** La corrente $j = \tfrac{\hbar}{m}\,\mathrm{Im}(\psi^*\psi')$ è uguale ai due lati, quindi $R + T = 1$.

**Un pacchetto non ha un'energia sola.** La probabilità di passare è la media di $T$ sulle sue componenti:

$$P = \int |\tilde\psi(k)|^2\,T(k)\,dk$$

L'app calcola $P$ e la confronta con la simulazione nel tempo: sono due strade indipendenti.

**Calcolo.** Il pacchetto evolve con lo schema

$$e^{-i\hat H\Delta t/\hbar} \approx e^{-i\hat V\Delta t/2\hbar}\; e^{-i\hat p^2\Delta t/2m\hbar}\; e^{-i\hat V\Delta t/2\hbar}$$

dove il fattore centrale è esatto dopo una trasformata di Fourier. La curva $T(E)$ usa le matrici di trasferimento.`,
}

export const SLITS: Theory = {
  intuition: r`
Un elettrone alla volta attraversa una parete con due aperture. Sullo schermo, dopo molti arrivi, compaiono **frange**: zone dove arrivano in tanti e zone dove non arriva quasi nessuno.

Ogni apertura diventa la sorgente di una nuova onda. Dove le due onde arrivano in fase si rinforzano; dove arrivano opposte si cancellano.

Chiudi una fenditura: le frange principali spariscono. Aprire una seconda strada può quindi **diminuire** gli arrivi in un punto. Con probabilità ordinarie sarebbe impossibile: qui si sommano le ampiezze, non le probabilità.` + SLITS_INTRO.more,
  today: SLITS_INTRO.today,
  derivation: r`
Dietro la parete l'ampiezza è la somma dei contributi delle due aperture:

$$\psi = \psi_1 + \psi_2 \quad\Rightarrow\quad |\psi|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\mathrm{Re}(\psi_1^*\psi_2)$$

L'ultimo termine è l'interferenza. Con cammini $r_1$ e $r_2$ la differenza di fase è $k(r_1-r_2)$, quindi

$$r_1 - r_2 = n\lambda \ \text{(massimi)}, \qquad r_1 - r_2 = \left(n+\tfrac12\right)\lambda \ \text{(minimi)}, \qquad \lambda = \frac{h}{p} = \frac{2\pi\hbar}{\sqrt{2mE}}$$

Lontano dalle fenditure, a distanza $D \gg d$, la distanza tra le frange è $\Delta y \approx \lambda D/d$. Qui lo schermo è vicino (12 nm): l'app usa la differenza di cammino esatta.

**Sapere da dove passa.** Se un rivelatore registra il cammino negli stati $|D_1\rangle$ e $|D_2\rangle$, il termine di interferenza si moltiplica per $\langle D_1|D_2\rangle$. Se i due stati sono distinguibili il prodotto è zero e le frange spariscono.

**Calcolo.** È l'equazione di Schrödinger in due dimensioni su una griglia di 256 × 256 punti. La parete è una barriera di 6 eV. Ai bordi l'onda viene assorbita per non tornare indietro.`,
}

export const HYDROGEN: Theory = {
  intuition: r`
L'elettrone non gira intorno al nucleo come un pianeta. Si trova in uno stato la cui forma dice dove è probabile trovarlo: un **orbitale**.

Ogni punto della nuvola è un possibile esito di una misura di posizione. Dove i punti sono fitti, l'elettrone si trova spesso.

- $n$ fissa l'energia e la dimensione.
- $l$ fissa la forma: 0 è s, 1 è p, 2 è d, 3 è f.
- $m$ fissa l'orientamento.

I due colori indicano il **segno** di $\psi$, non la carica elettrica. Il segno conta quando due atomi si avvicinano: decide se gli orbitali si rinforzano, formando un legame, oppure si cancellano.` + HYDROGEN_INTRO.more,
  today: HYDROGEN_INTRO.today,
  derivation: r`
Con $\mu = \tfrac{m_e m_p}{m_e+m_p}$ e potenziale coulombiano:

$$\left[-\frac{\hbar^2}{2\mu}\nabla^2 - \frac{e^2}{4\pi\varepsilon_0 r}\right]\psi = E\,\psi$$

Il potenziale dipende solo da $r$, quindi si separa $\psi = R_{nl}(r)\,Y_{lm}(\theta,\varphi)$. La parte angolare è comune a tutti i potenziali centrali:

$$\hat L^2\,Y_{lm} = \hbar^2\,l(l+1)\,Y_{lm}, \qquad \hat L_z\,Y_{lm} = \hbar m\,Y_{lm}$$

Con $u(r) = r\,R(r)$ resta un problema in una dimensione, con una barriera centrifuga:

$$-\frac{\hbar^2}{2\mu}\,u'' + \left[-\frac{e^2}{4\pi\varepsilon_0 r} + \frac{\hbar^2\,l(l+1)}{2\mu r^2}\right]u = E\,u, \qquad u(0)=0$$

Per grandi $r$ la soluzione decade, vicino a zero va come $r^{l+1}$. Il polinomio che collega i due andamenti deve terminare, altrimenti $u$ diverge. Questo dà

$$E_n = -\frac{\mu}{m_e}\,\frac{R_\infty hc}{n^2} \approx -\frac{13{,}598\ \text{eV}}{n^2}, \qquad R_{nl} \propto e^{-r/na}\left(\tfrac{2r}{na}\right)^{l} L_{n-l-1}^{2l+1}\!\left(\tfrac{2r}{na}\right)$$

con $l = 0,\dots,n-1$ e $m = -l,\dots,l$. Contando lo spin, il livello $n$ ha $2n^2$ stati.

**Orbitali reali.** Gli stati con $m \neq 0$ sono complessi. Come si usa in chimica, qui sono combinati a coppie in funzioni reali, con $\cos m\varphi$ e $\sin m\varphi$.

**Limiti.** Mancano struttura fine, effetto Lamb e struttura iperfina. La prima arriva con l'equazione di Dirac.`,
}

export const ENERGY: Theory = {
  intuition: r`
Schrödinger parte dall'energia cinetica $p^2/2m$, che vale solo per velocità piccole. La relatività ne chiede un'altra: $E^2 = (pc)^2 + (mc^2)^2$. Dirac cercò nel 1928 un'equazione che la rispettasse e restasse del primo ordine nel tempo.

L'equazione che trovò ammette **due superfici** di energia: una sopra e una sotto. Tra le due c'è un intervallo vietato largo $2mc^2$, cioè 1,022 MeV per l'elettrone.

La superficie inferiore sembrava un difetto. Era una previsione: descrive l'antiparticella. Il **positrone** fu osservato da Anderson nel 1932.

Porta la massa a zero: l'intervallo si chiude e le superfici diventano due coni. È la forma delle energie nel grafene, dove gli elettroni si comportano come se non avessero massa.` + ENERGY_INTRO.more,
  today: ENERGY_INTRO.today,
  derivation: r`
Si cerca una hamiltoniana lineare nella quantità di moto, il cui quadrato dia l'energia relativistica:

$$\hat H = c\,\boldsymbol\alpha\cdot\hat{\mathbf p} + \beta mc^2, \qquad \hat H^2 = c^2\hat{\mathbf p}^2 + m^2c^4$$

Sviluppando il quadrato, i termini misti si annullano solo se

$$\alpha_i\alpha_j + \alpha_j\alpha_i = 2\delta_{ij}, \qquad \alpha_i\beta + \beta\alpha_i = 0, \qquad \alpha_i^2 = \beta^2 = 1$$

I numeri ordinari non possono soddisfare queste regole, le matrici sì. In tre dimensioni servono matrici almeno $4\times4$:

$$\alpha_i = \begin{pmatrix} 0 & \sigma_i \\ \sigma_i & 0 \end{pmatrix}, \qquad \beta = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$$

La funzione d'onda ha quindi quattro componenti: due stati di spin per ciascun segno dell'energia. Lo spin ½ non è aggiunto a mano, **viene fuori dall'equazione**.

**Forma covariante.** Con $\gamma^0 = \beta$ e $\gamma^i = \beta\alpha_i$:

$$\left(i\hbar\,\gamma^\mu\partial_\mu - mc\right)\psi = 0$$

**Una dimensione.** Lungo un solo asse bastano due matrici che anticommutano. I laboratori usano $\hat H = c\hat p\,\sigma_x + mc^2\sigma_z$, con autovalori $\pm\sqrt{(pc)^2+(mc^2)^2}$ e velocità di gruppo $v = pc^2/E$, sempre minore di $c$. In questa versione le due componenti distinguono il segno dell'energia, non lo spin.

**Limite non relativistico.** Per $p \ll mc$ si ha $E \approx mc^2 + p^2/2m - p^4/8m^3c^2$. In un campo magnetico si ottiene l'equazione di Pauli, con fattore giromagnetico $g = 2$. Il valore misurato è circa 2,00232: la differenza è spiegata dall'elettrodinamica quantistica.`,
}

export const ZITTER: Theory = {
  intuition: r`
Prepara un pacchetto in modo che abbia velocità media $c$. Un elettrone ha massa e non può mantenerla: la posizione media avanza **tremando**. Schrödinger chiamò questo effetto Zitterbewegung.

Il tremolio nasce dall'interferenza tra la parte di energia positiva e quella di energia negativa. Scegli "solo energia positiva": sparisce.

È rapidissimo e minuscolo: per l'elettrone la pulsazione è circa $1{,}6\cdot10^{21}$ radianti al secondo e l'ampiezza non supera circa 193 femtometri. Nell'elettrone libero non è mai stato osservato direttamente. Nel 2010 è stato riprodotto con uno ione intrappolato, governato da un'equazione con la stessa forma.` + ZITTER_INTRO.more,
  today: ZITTER_INTRO.today,
  derivation: r`
Nel quadro di Heisenberg, per $\hat H = c\hat p\,\sigma_x + mc^2\sigma_z$:

$$\frac{d\hat x}{dt} = \frac{i}{\hbar}[\hat H, \hat x] = c\,\sigma_x$$

La velocità istantanea ha autovalori $\pm c$, ma $\sigma_x$ non commuta con $\hat H$ e cambia nel tempo. Integrando:

$$\hat x(t) = \hat x(0) + c^2\hat p\,\hat H^{-1}t + \frac{i\hbar c}{2}\,\hat H^{-1}\left(e^{-2i\hat Ht/\hbar} - 1\right)\left(\sigma_x - c\hat p\hat H^{-1}\right)$$

Il secondo termine è il moto uniforme atteso, con velocità $c^2p/E$. Il terzo oscilla con pulsazione $2E/\hbar \geq 2mc^2/\hbar$.

**Perché servono entrambe le energie.** L'operatore $\sigma_x - c\hat p\hat H^{-1}$ anticommuta con $\hat H$, quindi collega solo stati con energie opposte. Se il pacchetto contiene un solo segno, il suo valore medio è zero.

**Perché si smorza.** Ogni componente oscilla con la propria frequenza $2E(k)/\hbar$. Con il tempo le fasi si disperdono e resta il moto uniforme.

**Calcolo.** Il passo libero è esatto nello spazio dei numeri d'onda: $e^{-i\hat Ht/\hbar} = \cos\tfrac{Et}{\hbar} - i\,\tfrac{\hat H}{E}\sin\tfrac{Et}{\hbar}$. La curva arancione usa la formula, quella blu la simulazione.`,
}

export const KLEIN: Theory = {
  intuition: r`
Manda un elettrone contro un gradino più alto della sua energia. Per Schrödinger viene riflesso. Per Dirac la risposta dipende dall'altezza:

- **gradino basso:** passa, rallentando;
- **gradino medio:** viene riflesso del tutto;
- **gradino altissimo,** oltre $E + mc^2$: **torna a passare.**

È il paradosso di Klein, del 1929. Un gradino così alto solleva gli stati di energia negativa fino all'energia dell'elettrone, che trova così una strada.

Attenzione a come lo si racconta. Il passaggio è forte solo se il gradino sale in uno spazio paragonabile a $\hbar/mc$, circa 386 femtometri. Allarga il gradino e il passaggio si spegne. Con campi così intensi, inoltre, il vuoto produce coppie elettrone-positrone, e la teoria a una sola particella non basta più.

Nel grafene un effetto analogo si osserva davvero, perché lì gli elettroni seguono un'equazione simile con massa nulla.` + KLEIN_INTRO.more,
  today: KLEIN_INTRO.today,
  derivation: r`
In unità $\hbar = c = m = 1$, a sinistra $E^2 = p^2 + 1$ e a destra $(E-V_0)^2 = q^2 + 1$. Quindi $q$ è reale, e l'onda si propaga, in due casi:

$$E > V_0 + 1 \qquad\text{oppure}\qquad V_0 > E + 1$$

Gli spinori sono

$$\psi_{\text{sx}} = \begin{pmatrix} 1 \\ \tfrac{p}{E+1} \end{pmatrix}e^{ipx} + r\begin{pmatrix} 1 \\ \tfrac{-p}{E+1} \end{pmatrix}e^{-ipx}, \qquad \psi_{\text{dx}} = t\begin{pmatrix} 1 \\ \tfrac{q}{E-V_0+1} \end{pmatrix}e^{iqx}$$

L'equazione è del primo ordine: basta la continuità dello spinore, senza condizioni sulla derivata. Con

$$\rho = \frac{q}{p}\,\frac{E+1}{E-V_0+1} \quad\Rightarrow\quad R = \left(\frac{1-\rho}{1+\rho}\right)^2, \qquad T = \frac{4\rho}{(1+\rho)^2}$$

**Il segno di $q$.** La velocità di gruppo a destra è $v = q/(E-V_0)$. Nella zona di Klein $E-V_0<0$, quindi un'onda che si allontana dal gradino ha $q<0$. Con questa scelta $\rho>0$ e $R+T=1$. Se si prende $q>0$ si trova $R>1$: è la forma paradossale che si legge spesso, e corrisponde a un'onda che arriva da destra.

La simulazione non richiede di scegliere un segno: evolve il pacchetto e misura quanto è passato. Concorda con la prima scelta.

**Gradino graduale.** Per un campo uniforme lungo un tratto $w$ la trasmissione è soppressa come $e^{-\pi m^2c^3/(\hbar\,|F|)}$, dove $F \approx V_0/w$ è la forza (Sauter, 1931). Lo stesso esponente compare nella produzione di coppie di Schwinger.

**Calcolo.** Il valore atteso è la media di $T$ sullo spettro del pacchetto, ottenuta dividendo il gradino in strati sottili. Un gradino perfettamente netto non si può rappresentare su una griglia: per questo la larghezza minima è $0{,}4\,\hbar/mc$.`,
}

export const FINE: Theory = {
  intuition: r`
Per Schrödinger l'energia dell'idrogeno dipende solo da $n$. Uno spettroscopio preciso mostra che alcune righe sono **doppie**: è la struttura fine.

L'equazione di Dirac la spiega senza aggiunte. L'energia dipende anche da $j$, il momento angolare totale: orbitale più spin.

Nell'idrogeno la separazione è minuscola: per $n = 2$ sono 45 milionesimi di elettronvolt. Cresce però come $Z^4$. Sposta il cursore verso gli elementi pesanti: nell'uranio, con un solo elettrone, arriva a migliaia di elettronvolt.

Dirac prevede che 2s ½ e 2p ½ abbiano la **stessa** energia. Nel 1947 Lamb e Retherford misurarono una piccola differenza, circa 1058 MHz. Da lì è nata l'elettrodinamica quantistica moderna.` + FINE_INTRO.more,
  today: FINE_INTRO.today,
  derivation: r`
In un potenziale centrale $V = -Z\alpha\hbar c/r$ si separano le due parti radiali $G(r)$ e $F(r)$. Con $\kappa = -(l+1)$ se $j = l+\tfrac12$ e $\kappa = l$ se $j = l-\tfrac12$:

$$\hbar c\left(\frac{dG}{dr} + \frac{\kappa}{r}G\right) = (E - V + mc^2)\,F, \qquad \hbar c\left(\frac{dF}{dr} - \frac{\kappa}{r}F\right) = -(E - V - mc^2)\,G$$

Vicino al nucleo le soluzioni vanno come $r^\gamma$, con $\gamma = \sqrt{\kappa^2 - (Z\alpha)^2}$. Imponendo che decadano all'infinito:

$$E_{nj} = mc^2\left[1 + \left(\frac{Z\alpha}{n - \delta_j}\right)^2\right]^{-1/2}, \qquad \delta_j = j + \tfrac12 - \sqrt{\left(j+\tfrac12\right)^2 - (Z\alpha)^2}$$

**Sviluppo per $Z\alpha$ piccolo:**

$$E_{nj} - mc^2 \approx -\frac{mc^2(Z\alpha)^2}{2n^2}\left[1 + \frac{(Z\alpha)^2}{n^2}\left(\frac{n}{j+\frac12} - \frac34\right)\right]$$

Il primo termine è Schrödinger. Il secondo riunisce tre effetti: correzione relativistica all'energia cinetica, interazione spin-orbita e termine di Darwin.

**Limite di validità.** Per $j = \tfrac12$ la radice diventa immaginaria quando $Z\alpha > 1$, cioè $Z > 137$. Con un nucleo di dimensioni finite il limite si sposta a circa 170.

**Che cosa manca.** Effetto Lamb, struttura iperfina, dimensioni e moto del nucleo. Il nucleo qui è fermo, quindi i valori differiscono di circa lo 0,05% da quelli del laboratorio Schrödinger, che usa la massa ridotta.

**Calcolo.** Con $G = \varrho\cos\theta$ e $F = Z\alpha\,\varrho\sin\theta$ resta una sola equazione per $\theta$. Si integra dal nucleo verso l'esterno e dall'infinito verso l'interno: l'energia è giusta quando i due rami si raccordano. La formula esatta non entra nel calcolo.`,
}

export const NOTATION: Theory = {
  intuition: r`
Uno stato quantistico è una freccia in uno spazio astratto. Dirac la scrisse $|\psi\rangle$ e la chiamò **ket**. Dentro il simbolo va qualsiasi etichetta utile: $|0\rangle$, $|{\uparrow}\rangle$, $|2p\rangle$.

A ogni ket corrisponde un **bra**, $\langle\psi|$. Accostandoli si chiude una parentesi, in inglese *bracket*:

- $\langle\varphi|\psi\rangle$ è un **numero**: quanto i due stati si somigliano. Il suo modulo quadro è la probabilità di trovare $\varphi$ quando il sistema è in $\psi$.
- $|\psi\rangle\langle\varphi|$ è un **operatore**: aspetta un ket a destra e ne produce un altro.

Il vantaggio è che la forma dell'espressione dice già che cosa si ottiene. Prova nel calcolatore a scrivere qualcosa di sbagliato, come |0> + <0|: ti spiega perché non ha senso.

**La sfera di Bloch.** Ogni stato di un qubit è un punto della sfera. Stati opposti sulla sfera sono ortogonali, cioè perfettamente distinguibili.` + NOTATION_INTRO.more,
  today: NOTATION_INTRO.today,
  derivation: r`
**Dai simboli alle matrici.** Scelta una base ortonormale $\{|n\rangle\}$, un ket diventa una colonna e un bra una riga coniugata:

$$|\psi\rangle = \sum_n c_n|n\rangle \;\to\; \begin{pmatrix} c_0 \\ c_1 \\ \vdots \end{pmatrix}, \qquad \langle\psi| = \sum_n c_n^*\langle n| \;\to\; \begin{pmatrix} c_0^* & c_1^* & \cdots \end{pmatrix}$$

**Completezza.** $\sum_n |n\rangle\langle n| = \hat I$. Inserire questa somma in un'espressione è il modo per cambiare base:

$$\langle\varphi|\hat A|\psi\rangle = \sum_{m,n}\langle\varphi|m\rangle\,A_{mn}\,\langle n|\psi\rangle, \qquad A_{mn} = \langle m|\hat A|n\rangle$$

**La funzione d'onda è una componente.** Nella base delle posizioni $\psi(x) = \langle x|\psi\rangle$. In quella degli impulsi $\tilde\psi(p) = \langle p|\psi\rangle$, e il passaggio è una trasformata di Fourier perché $\langle x|p\rangle = e^{ipx/\hbar}/\sqrt{2\pi\hbar}$.

**Aggiunto.** $(\hat A\hat B|\psi\rangle)^\dagger = \langle\psi|\hat B^\dagger\hat A^\dagger$: l'ordine si inverte.

**Tre famiglie di operatori:**

- hermitiani, $\hat A^\dagger = \hat A$: autovalori reali, rappresentano grandezze misurabili;
- unitari, $\hat U^\dagger\hat U = \hat I$: conservano la norma, descrivono l'evoluzione nel tempo e le porte quantistiche;
- proiettori, $\hat P^2 = \hat P = \hat P^\dagger$: selezionano un esito di misura, con probabilità $\langle\psi|\hat P|\psi\rangle$.

**Sfera di Bloch.** A meno di una fase globale, che non ha effetti osservabili, ogni stato di un qubit è

$$|\psi\rangle = \cos\tfrac\theta2\,|0\rangle + e^{i\varphi}\sin\tfrac\theta2\,|1\rangle$$

e corrisponde al punto di coordinate $(\langle X\rangle, \langle Y\rangle, \langle Z\rangle)$.

**Più qubit.** $|0\rangle\otimes|1\rangle$ si abbrevia $|01\rangle$. Lo spazio di $N$ qubit ha dimensione $2^N$.`,
}

export const ENTANGLEMENT: Theory = {
  intuition: r`
Due qubit possono trovarsi in uno stato che non si può descrivere guardandoli uno alla volta. È l'**entanglement**: la coppia ha uno stato preciso, i singoli no. Per questo, con il grado al massimo, la freccia di ciascuno ha lunghezza zero.

L'informazione sta nelle **correlazioni**. Alice sceglie una direzione e misura: a ogni esito corrisponde uno stato preciso di Bob, blu per +1 e arancione per −1.

La superficie azzurra raccoglie tutti gli stati in cui Bob può trovarsi, al variare della direzione scelta da Alice.

- **Entanglement puro:** riempie l'intera sfera.
- **Abbassa il grado a zero:** si riduce a un punto.
- **Aggiungi rumore:** si restringe. Sotto una certa soglia l'entanglement scompare, anche se resta una correlazione.

**Non si può usare per comunicare.** Bob non sa quale esito ha ottenuto Alice. In media il suo stato è sempre lo stesso, qualunque direzione lei scelga: lo leggi nell'ultima riga dei valori.` + ENTANGLEMENT_INTRO.more,
  today: ENTANGLEMENT_INTRO.today,
  derivation: r`
Uno stato puro di due qubit è separabile se si scrive $|\alpha\rangle\otimes|\beta\rangle$, altrimenti è entangled. I quattro **stati di Bell** hanno entanglement massimo:

$$|\Phi^\pm\rangle = \frac{|00\rangle \pm |11\rangle}{\sqrt2}, \qquad |\Psi^\pm\rangle = \frac{|01\rangle \pm |10\rangle}{\sqrt2}$$

**Stato generale.** Ogni stato di due qubit, anche con rumore, si scrive con due vettori e una matrice $3\times3$:

$$\rho = \frac14\Big(I\otimes I + \mathbf a\cdot\boldsymbol\sigma\otimes I + I\otimes\mathbf b\cdot\boldsymbol\sigma + \sum_{ij}T_{ij}\,\sigma_i\otimes\sigma_j\Big)$$

$\mathbf a$ e $\mathbf b$ sono le frecce delle due sfere, $T_{ij} = \langle\sigma_i\otimes\sigma_j\rangle$ contiene le correlazioni. Per $\cos\theta|00\rangle + \sin\theta|11\rangle$:

$$\mathbf a = \mathbf b = (0,0,\cos2\theta), \qquad T = \mathrm{diag}(\sin2\theta,\,-\sin2\theta,\,1)$$

**Dopo la misura di Alice** lungo $\mathbf n$, con esito $\pm1$:

$$p_\pm = \frac{1\pm\mathbf a\cdot\mathbf n}{2}, \qquad \mathbf b_\pm = \frac{\mathbf b \pm T^{\mathsf T}\mathbf n}{1\pm\mathbf a\cdot\mathbf n}$$

Al variare di $\mathbf n$, $\mathbf b_\pm$ descrive un ellissoide: è la superficie azzurra.

**Nessun segnale.** $p_+\mathbf b_+ + p_-\mathbf b_- = \mathbf b$, che non dipende da $\mathbf n$. Bob, da solo, non può accorgersi di nulla.

**Quanto entanglement.** La concorrenza va da 0 a 1. Con visibilità $v$, cioè $\rho = v|\psi\rangle\langle\psi| + (1-v)I/4$:

$$C = \max\left(0,\; v\sin2\theta - \frac{1-v}{2}\right)$$

Per uno stato di Bell si annulla a $v = 1/3$: sotto quella soglia lo stato è separabile.`,
}

export const BELL: Theory = {
  intuition: r`
Einstein, Podolsky e Rosen pensavano nel 1935 che le correlazioni si potessero spiegare così: ogni coppia parte con istruzioni nascoste, come due guanti in due scatole. Nessun mistero, solo informazione che ci manca.

Nel 1964 John Bell trovò che questa idea si può **mettere alla prova**. Alice e Bob scelgono ciascuno tra due direzioni e combinano i risultati in un numero, $S$:

- con istruzioni nascoste e nessuna influenza a distanza, $S$ non supera **2**;
- la meccanica quantistica arriva a **2√2 ≈ 2,83**.

Avvia l'esperimento con le due sorgenti. Con poche coppie il valore oscilla, poi si assesta: la sorgente quantistica supera 2, l'altra no.

Gli esperimenti danno ragione alla meccanica quantistica: Freedman e Clauser nel 1972, Aspect nel 1982, e dal 2015 prove che chiudono insieme le principali scappatoie. Clauser, Aspect e Zeilinger hanno ricevuto il Nobel nel 2022.` + BELL_INTRO.more,
  today: BELL_INTRO.today,
  derivation: r`
Ogni coppia ha una variabile nascosta $\lambda$ e gli esiti sono $A(a,\lambda) = \pm1$ e $B(b,\lambda) = \pm1$. **Località:** $A$ non dipende da $b$, $B$ non dipende da $a$. Per ogni $\lambda$:

$$A(a)\,[B(b)+B(b')] + A(a')\,[B(b)-B(b')] = \pm2$$

perché una delle due parentesi vale zero e l'altra $\pm2$. Mediando su $\lambda$ si ottiene la **disuguaglianza CHSH** (Clauser, Horne, Shimony, Holt, 1969):

$$|S| = |E(a,b) + E(a,b') + E(a',b) - E(a',b')| \leq 2$$

Si assume anche che la scelta delle direzioni sia indipendente da $\lambda$.

**Previsione quantistica.** Per $|\Phi^+\rangle$ con direzioni nel piano $x$-$z$ si ha $E(a,b) = \cos(a-b)$. Con $a=0°$, $a'=90°$, $b=45°$, $b'=-45°$:

$$S = 3\cos45° - \cos135° = 2\sqrt2$$

**Limite di Tsirelson.** Nessuno stato e nessuna misura quantistica superano $2\sqrt2$. Si vede dal quadrato dell'operatore: $\hat S^2 = 4 - [\hat A,\hat A']\otimes[\hat B,\hat B']$, e ogni commutatore ha norma al massimo 2.

**Con il rumore** $S = 2\sqrt2\,v$, quindi la violazione richiede $v > 1/\sqrt2 \approx 0{,}707$. Tra $1/3$ e $1/\sqrt2$ lo stato è ancora entangled, ma questo test non lo rivela.

**Il modello locale dell'app.** Ogni coppia porta una direzione casuale $\lambda$ e ciascun lato risponde con il segno di $\cos(a-\lambda)$. La correlazione è una retta spezzata, $E = 1 - 2|a-b|/\pi$, e raggiunge al massimo $S = 2$.

**Che cosa si conclude.** Non possono essere vere insieme località, esiti prestabiliti e scelte indipendenti. Quale abbandonare è materia di interpretazione. In nessun caso si può inviare un segnale più veloce della luce.

Gli angoli sono quelli sulla sfera di Bloch. Per la polarizzazione dei fotoni gli angoli dei filtri sono la metà.`,
}

export const CIRCUITS: Theory = {
  intuition: r`
Un computer quantistico non prova tutte le risposte insieme per poi scegliere quella giusta. Se fosse così, la misura darebbe una risposta a caso.

Il lavoro vero è far **interferire** le ampiezze: quelle delle risposte sbagliate si cancellano, quelle delle risposte giuste si rinforzano. Un algoritmo quantistico è un modo ingegnoso di ottenere questo effetto, e se ne conoscono pochi.

Le porte sono di due tipi:

- **su un qubit:** ruotano la freccia sulla sfera;
- **su due qubit:** possono creare entanglement, e allora le frecce si accorciano.

Segui la ricerca di Grover un passo alla volta: fino a metà circuito le probabilità sono tutte uguali. Cambia solo un segno, invisibile a una misura. Poi quel segno diventa certezza.` + CIRCUITS_INTRO.more,
  today: CIRCUITS_INTRO.today,
  derivation: r`
Lo stato di $n$ qubit ha $2^n$ ampiezze complesse. Una porta è un operatore unitario, quindi reversibile. Le più comuni:

$$H = \frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}, \qquad T = \begin{pmatrix}1&0\\0&e^{i\pi/4}\end{pmatrix}, \qquad \mathrm{CX}|c,t\rangle = |c,\,t\oplus c\rangle$$

$H$, $T$ e $\mathrm{CX}$ sono un insieme **universale**: con abbastanza porte approssimano qualunque operazione.

**Trasformata di Fourier quantistica:**

$$|j\rangle \;\to\; \frac{1}{\sqrt{2^n}}\sum_{k=0}^{2^n-1} e^{2\pi i\,jk/2^n}\,|k\rangle$$

Richiede circa $n^2/2$ porte, contro le $n2^n$ operazioni della versione classica veloce. Non la sostituisce: il risultato sta nelle ampiezze e una misura non le legge. È utile come passaggio interno di un algoritmo.

**Grover.** Con $N$ possibilità servono circa $\tfrac{\pi}{4}\sqrt N$ passi al posto di $N/2$ in media. Il vantaggio è quadratico, non esponenziale. Con $N=4$ basta un passo.

**Teletrasporto.** Lo stato passa da q0 a q2 usando una coppia di Bell. Qui le correzioni sono porte controllate; in laboratorio si misurano q0 e q1 e si inviano due bit ordinari. L'originale viene distrutto, come impone il teorema di non clonazione.

**Freccia ridotta.** Per ogni qubit $\mathbf r = (\langle X\rangle, \langle Y\rangle, \langle Z\rangle)$. In uno stato puro globale, $|\mathbf r|<1$ indica entanglement con il resto del registro.

**Convenzione.** q0 è la linea in alto e il bit più a sinistra, come nel simulatore QFT.`,
}

export const SHOR: Theory = {
  intuition: r`
Moltiplicare due numeri primi è facile, tornare indietro è difficile. Su questa differenza si regge la crittografia RSA. Nel 1994 Peter Shor mostrò che un computer quantistico potrebbe colmarla.

L'idea è trasformare la fattorizzazione nella ricerca di un **periodo**. Le potenze di un numero, divise per $N$, danno resti che si ripetono: 7, 4, 13, 1, 7, 4, 13, 1… Trovato il periodo, i fattori si ricavano con un calcolo da scuola.

La trasformata di Fourier quantistica fa emergere il periodo come una serie di **picchi**. Ogni misura cade quasi sempre su un picco, e una frazione rivela il periodo.

A volte non funziona: il periodo può essere dispari o la misura poco utile. Si ripete, e bastano pochi tentativi.

**Quanto è vicino il pericolo?** Le dimostrazioni fatte finora riguardano numeri piccolissimi. Per una chiave RSA da 2048 bit le stime scendono di anno in anno: meno di un milione di qubit fisici nel 2025, decine di migliaia in alcuni progetti del 2026. Sono comunque macchine che oggi non esistono. Gli standard di crittografia resistente sono già pubblicati, perché i dati copiati oggi si potrebbero decifrare domani.` + SHOR_INTRO.more,
  today: SHOR_INTRO.today,
  derivation: r`
Si vuole un fattore di $N$, dispari e non potenza di un primo.

**1. Base.** Si sceglie $a<N$ con $\gcd(a,N)=1$. Se il massimo comun divisore non è 1, è già un fattore.

**2. Periodo.** Sia $r$ il più piccolo intero con $a^r \equiv 1 \pmod N$. Se $r$ è pari e $a^{r/2}\not\equiv-1$, allora

$$(a^{r/2}-1)(a^{r/2}+1) \equiv 0 \pmod N$$

e $\gcd(a^{r/2}\pm1,\,N)$ dà fattori non banali. Per una base casuale succede con probabilità almeno $\tfrac12$.

**3. Parte quantistica.** Con un registro di $Q = 2^m \geq N^2$ stati:

$$\frac{1}{\sqrt Q}\sum_{x=0}^{Q-1}|x\rangle|a^x \bmod N\rangle$$

Il secondo registro fissa un resto: nel primo restano solo gli $x = x_0 + jr$. Dopo la QFT:

$$P(k) \propto \left|\sum_j e^{2\pi i\,jrk/Q}\right|^2$$

che è grande solo se $k \approx sQ/r$, con $s$ intero.

**4. Frazioni continue.** Poiché $Q\geq N^2$, la frazione $s/r$ è l'unica con denominatore minore di $N$ che dista da $k/Q$ meno di $1/2Q$. Si trova tra i convergenti di $k/Q$. Se $s$ e $r$ hanno un divisore comune si ottiene un divisore di $r$: l'app prova anche i primi multipli.

**Costo.** Circa $O((\log N)^3)$ operazioni, contro il tempo quasi esponenziale del miglior metodo classico noto. La parte costosa è l'elevamento a potenza, non la QFT.

**Che cosa fa l'app.** Calcola la distribuzione $P(k)$ in modo esatto ed estrae le misure da quella. Per farlo elenca tutte le potenze di $a$, quindi non ha alcun vantaggio quantistico. La decodifica invece usa solo $k$, come nell'algoritmo reale.`,
}
