import type { Theory } from './theory'
import { CLOCKS_INTRO, MINKOWSKI_INTRO, ORBITS_INTRO, TESTS_INTRO } from './theoryIntro.ts'

const r = String.raw

export const MINKOWSKI: Theory = {
  intuition: r`
Einstein parte da due affermazioni. Le leggi della fisica sono le stesse per tutti gli osservatori in moto uniforme. La luce nel vuoto ha la stessa velocità per tutti, anche per chi le corre dietro.

La seconda ha un prezzo: **spazio e tempo non possono essere uguali per tutti**. Se due persone misurano la stessa velocità per lo stesso raggio, devono essere in disaccordo su distanze e durate.

Nel diagramma il tempo sale e lo spazio va di lato. La luce corre sulle diagonali gialle. Gli assi blu sono quelli di chi si muove: si chiudono a forbice verso la luce, senza mai raggiungerla.

**Prova.** Lascia B fuori dalla zona gialla e aumenta la velocità: a un certo punto B avviene *prima* di A. Non è un paradosso, perché nessun segnale può collegare i due eventi. Porta B dentro la zona gialla: ora l'ordine è lo stesso per tutti. **Causa ed effetto sono al sicuro.**

**Che cosa resta uguale per tutti.** L'intervallo, una specie di distanza che tiene insieme spazio e tempo. La relatività, nonostante il nome, è costruita su ciò che non è relativo.` + MINKOWSKI_INTRO.more,
  today: MINKOWSKI_INTRO.today,
  derivation: r`
Per un osservatore che si muove con velocità $v = \beta c$ lungo $x$:

$$ct' = \gamma\,(ct - \beta x), \qquad x' = \gamma\,(x - \beta\, ct), \qquad \gamma = \frac{1}{\sqrt{1-\beta^2}}$$

**Intervallo.** Sostituendo si vede che non cambia:

$$s^2 = (ct)^2 - x^2 = (ct')^2 - x'^2$$

- $s^2 > 0$, tipo tempo: un orologio può andare da A a B e segna $\tau = s/c$.
- $s^2 < 0$, tipo spazio: esiste un osservatore per cui i due eventi sono simultanei, con $\beta = ct/x$.
- $s^2 = 0$, tipo luce.

**Forma compatta.** Con la rapidità $\eta = \operatorname{artanh}\beta$ la trasformazione è una rotazione iperbolica:

$$\begin{pmatrix}ct'\\x'\end{pmatrix} = \begin{pmatrix}\cosh\eta&-\sinh\eta\\-\sinh\eta&\cosh\eta\end{pmatrix}\begin{pmatrix}ct\\x\end{pmatrix}$$

Le rapidità si sommano, le velocità no:

$$w = \frac{u+v}{1+uv/c^2}$$

Se $u=c$ si ottiene $w=c$, qualunque sia $v$.

**Energia e impulso.** Anche $(E/c,\,p)$ si trasforma così. L'invariante è la massa: $E^2 = (pc)^2 + (mc^2)^2$. È la relazione da cui parte [l'equazione di Dirac](/dirac/energie).

**Legame con i quanti.** Le misure di Alice e Bob in un [test di Bell](/entanglement/bell) possono essere separate da un intervallo di tipo spazio. Allora non esiste un «prima» valido per tutti, ed è un motivo per cui il collasso non può essere un segnale.`,
}

export const CLOCKS: Theory = {
  intuition: r`
Un orologio in movimento batte più lentamente di uno fermo. Non è un difetto dell'orologio: rallentano allo stesso modo gli atomi, il cuore, tutto.

**Gemelli.** Chi parte e torna trova il fratello più vecchio. Non è una situazione simmetrica, perché solo chi viaggia inverte la rotta. Chi va dritto nello spazio-tempo è chi invecchia di più.

**Muoni.** Nascono in alto nell'atmosfera e vivono in media circa due milionesimi di secondo. Alla velocità della luce farebbero poco più di 600 metri. Eppure arrivano a terra, perché per noi il loro orologio va piano. Dal loro punto di vista è l'atmosfera a essere sottile.

**Satelliti.** Qui si aggiunge la gravità: **più sei in alto, più il tempo corre**. Vale anche in montagna: i conti sono in [Pianura e montagna](/relativita/quota). Per un satellite GPS la velocità toglie circa 7 microsecondi al giorno e la gravità ne aggiunge circa 45. Restano 38 microsecondi, che senza correzione diventerebbero un errore di chilometri ogni giorno.

La relatività generale, quindi, lavora ogni volta che apri una mappa.` + CLOCKS_INTRO.more,
  today: CLOCKS_INTRO.today,
  derivation: r`
Il tempo segnato da un orologio è la lunghezza del suo percorso nello spazio-tempo:

$$\tau = \int \sqrt{1 - \frac{v(t)^2}{c^2}}\;dt$$

A velocità costante $\Delta\tau = \Delta t/\gamma$. Un percorso con una svolta è sempre più corto, in tempo proprio, di quello dritto tra gli stessi eventi.

**Muoni.** Con vita media $\tau_\mu$ e quota $h$:

$$\frac{N}{N_0} = \exp\left(-\frac{h}{\beta c\,\gamma\,\tau_\mu}\right)$$

Senza relatività si toglie $\gamma$ dall'esponente.

**Satelliti.** Per un orologio in orbita circolare di raggio $r$ nel campo di una massa $M$:

$$\frac{d\tau}{dt} = \sqrt{1 - \frac{3GM}{rc^2}}$$

Il 3 raccoglie i due effetti: $2GM/rc^2$ dalla gravità e $v^2/c^2 = GM/rc^2$ dalla velocità. Per l'orologio a terra, all'equatore:

$$\frac{d\tau_0}{dt} = \sqrt{1 - \frac{2GM}{Rc^2} - \frac{(\Omega R)^2}{c^2}}$$

Il grafico mostra $(d\tau/d\tau_0 - 1)$ per un giorno. I due effetti si annullano a circa $r = \tfrac32R$, cioè a quota 3200 km.

**Limiti.** La Terra è trattata come una sfera e l'orbita come circolare. Il sistema reale corregge anche l'eccentricità e l'effetto Sagnac.`,
}

export const NET: Theory = {
  intuition: r`
Ogni massa incurva lo spazio-tempo, e la curvatura dice agli altri corpi come muoversi. Nella rete una conca più profonda indica una gravità più intensa. I pianeti non sono tirati da un filo: a ogni istante proseguono per la via più dritta che trovano.

### Che cosa provare

- **Togli il Sole**, massa 0. I pianeti non cadono e non si fermano: vanno dritti. Ciò che li teneva in orbita era solo la deviazione continua.
- **Dimezza la massa.** Sotto la metà un'orbita quasi circolare si apre e il pianeta non torna più. Non è un caso: la velocità di fuga è $\sqrt2$ volte quella di un'orbita circolare, e la velocità va come la radice della massa.
- **Metti un buco nero** di massa uguale. L'imbuto si approfondisce al centro, i pianeti non se ne accorgono.
- **Accendi le masse vere.** Le conche dei pianeti spariscono: tutti insieme pesano lo 0,13% del Sole.
- **Inquadra Giove o Saturno** e gira attorno alla scena trascinando di lato.

### Che cosa la rete non dice

È l'immagine più usata e anche la più criticata. Sembra che i corpi scivolino giù per una buca, ma per scivolare servirebbe un'altra gravità sotto la rete. Mostra solo lo spazio, mentre a muovere i pianeti è quasi soltanto la curvatura del **tempo**: gli orologi vicini a una massa vanno più piano.

Ed è molto esagerata. La vera superficie dello spazio, dal bordo del Sole alla Terra, si abbassa di circa 39.000 km su 150 milioni: su un telo largo un metro sarebbero 0,3 millimetri.`,
  derivation: r`
**Il moto.** Per corpi lenti in un campo debole la relatività si riduce a Newton. L'app integra, per ogni pianeta,

$$\ddot{\vec r} = -\frac{GM}{r^3}\,\vec r$$

con il metodo di Verlet, che non accumula errori di energia. Le posizioni iniziali vengono dagli elementi orbitali della NASA per la data di oggi. Si trascurano l'attrazione tra pianeti e l'inclinazione delle orbite.

**La forma della rete.** Ogni corpo aggiunge una conca

$$z(d) = -\frac{D\,w}{\sqrt{d^2+w^2}}$$

che lontano va come $1/d$, cioè come il potenziale di Newton. $D$ è la profondità scelta con il cursore, $w$ la larghezza. Per i pianeti la profondità cresce come $M^{0{,}2}$, altrimenti non si vedrebbero.

**Perché conta il tempo.** In campo debole, con $\Phi = -GM/r$:

$$ds^2 = -\left(1+\frac{2\Phi}{c^2}\right)c^2dt^2+\left(1-\frac{2\Phi}{c^2}\right)(dx^2+dy^2+dz^2)$$

In un secondo un pianeta percorre $v\,dt$ nello spazio e $c\,dt$ nel tempo. Il termine spaziale conta quindi $v^2/c^2$ volte quello temporale: per la Terra **un centomilionesimo**. Per la luce, che ha $v = c$, i due contano uguale, e la deviazione è doppia rispetto a Newton.

**La superficie vera.** Lo spazio attorno al Sole ha la geometria del paraboloide $z = 2\sqrt{r_s(r-r_s)}$. Con $r_s = 2{,}95$ km:

$$\Delta z = 2\sqrt{r_s}\left(\sqrt{r_{Terra}}-\sqrt{R_{Sole}}\right) \simeq 39.000\ \text{km}$$

**L'orologio.** In superficie il ritmo è $\sqrt{1-2GM/Rc^2}$: sulla Terra si perdono 22 millisecondi all'anno, sul Sole 67 secondi.`,
  today: {
    uses: [
      { name: 'Navigazione satellitare', text: r`Gli orologi dei satelliti corrono più in fretta di quelli a terra, perché sono più in alto nella conca. Senza correzione il GPS sbaglierebbe di chilometri al giorno: i conti sono nel laboratorio [Orologi](/relativita/orologi).` },
      { name: 'Lenti gravitazionali', text: r`Gli ammassi di galassie piegano la luce di ciò che sta dietro. Dalle immagini deformate si ricava quanta massa c'è, anche quella che non emette luce.` },
    ],
    facts: [
      { name: 'Otto minuti di ritardo', text: r`Se il Sole sparisse, la Terra continuerebbe a girare per altri 8 minuti: la curvatura si aggiorna alla velocità della luce. Il simulatore trascura il ritardo.` },
      { name: 'Un Sole che dimagrisce', text: r`Brillando perde 4 milioni di tonnellate al secondo. L'orbita della Terra si allarga per questo di circa un centimetro all'anno.` },
      { name: 'Quante lune', text: r`Nella tabella della NASA Saturno ne ha 274 e Giove 95. Quasi tutte sono piccole; nel simulatore ne sono disegnate solo alcune.` },
    ],
    sources: r`Fonti: [JPL, elementi orbitali](https://ssd.jpl.nasa.gov/planets/approx_pos.html), [NASA, tabella dei pianeti](https://nssdc.gsfc.nasa.gov/planetary/factsheet/), [Lo spazio curvo non spiega le orbite](https://arxiv.org/abs/1803.08346), [Il telo elastico a scuola, pregi e limiti](https://doi.org/10.1007/s11191-018-9997-4)`,
  },
}

export const ORBITS_THEORY: Theory = {
  intuition: r`
Per Newton la gravità è una forza. Per Einstein **non c'è forza**: la massa curva lo spazio-tempo e i corpi seguono la via più dritta possibile. In uno spazio curvo, la via più dritta può chiudersi in un'orbita.

Quasi tutto si vede dalle differenze con la linea grigia di Newton.

- **La rosetta.** L'orbita non si chiude: a ogni giro il punto più vicino avanza. Per Mercurio l'effetto è minuscolo, qui è di molti gradi.
- **Il limite.** Sotto una certa distanza le orbite stabili non esistono più. Per un buco nero che non ruota è tre volte il raggio dell'orizzonte.
- **La luce.** Non ha massa, ma piega comunque. Se mira troppo vicino può fare uno o più giri prima di scappare, oppure non scappare più.

**Attenzione all'imbuto.** La superficie mostra la geometria dello spazio, cioè quanto le distanze vere superano quelle disegnate su un foglio. **Non è una buca in cui si scivola.** Le orbite dipendono soprattutto da come cambia il tempo, che qui non si vede.` + ORBITS_INTRO.more,
  today: ORBITS_INTRO.today,
  derivation: r`
Fuori da una massa sferica vale la metrica di Schwarzschild. Con $G=c=M=1$:

$$ds^2 = \left(1-\frac2r\right)dt^2 - \frac{dr^2}{1-2/r} - r^2 d\varphi^2$$

Le simmetrie danno due quantità conservate, $E = (1-2/r)\,\dot t$ e $L = r^2\dot\varphi$. Ne segue

$$\dot r^2 + V(r) = E^2, \qquad V(r) = \left(1-\frac2r\right)\left(\epsilon + \frac{L^2}{r^2}\right)$$

con $\epsilon = 1$ per una particella e $\epsilon = 0$ per la luce. Derivando:

$$\ddot r = -\frac{\epsilon}{r^2} + \frac{L^2}{r^3} - \frac{3L^2}{r^4}$$

I primi due termini sono Newton. **L'ultimo è tutta la differenza.** È questa l'equazione che l'app integra, con Runge-Kutta del quarto ordine nel tempo proprio, controllando che $E^2$ resti costante.

**Orbite circolari.** Da $V'=0$:

$$r = \frac{L^2}{2}\left(1 \pm \sqrt{1-\frac{12}{L^2}}\right)$$

Per $L=\sqrt{12}$ le due soluzioni coincidono a $r=6$: è l'ultima orbita circolare stabile, $6GM/c^2$.

**Luce.** La barriera $V = b^2(1-2/r)/r^2$ ha il massimo a $r=3$, la sfera dei fotoni. Un raggio con parametro d'impatto minore di $b_c = 3\sqrt3 \simeq 5{,}196$ viene catturato.

**Superficie.** Il piano equatoriale a tempo fissato ha la stessa geometria del paraboloide di Flamm:

$$z(r) = \sqrt{8\,(r-2)}$$

È solo una parte della metrica: contiene la curvatura dello spazio e non quella del tempo.

**Unità.** $GM/c^2$ vale 1,48 km per il Sole e circa 6,3 milioni di km per Sagittarius A*. L'orizzonte è a 2.`,
}

export const TESTS: Theory = {
  intuition: r`
Una teoria nuova deve spiegare ciò che la vecchia non spiegava, e poi rischiare con una previsione.

**Mercurio.** L'ellisse di Mercurio ruota lentamente. Quasi tutto l'effetto viene dagli altri pianeti, ma nell'Ottocento avanzavano circa 43 secondi d'arco per secolo. Qualcuno ipotizzò un pianeta nascosto, Vulcano. Nel 1915 Einstein ottenne quel numero **senza aggiungere nulla e senza parametri da regolare**.

**La luce.** La previsione era che una stella vista accanto al Sole apparisse spostata di 1,75 secondi d'arco. Durante l'eclissi del 1919 due spedizioni inglesi misurarono valori compatibili con quello e non con la metà, che ci si aspetterebbe da Newton. Le misure moderne con le onde radio confermano con precisione molto maggiore.

**Oggi.** La stella S2 gira in 16 anni attorno al buco nero al centro della galassia. Nel 2020 è stata misurata la sua rosetta: circa 12 primi d'arco per orbita, come previsto.

Un secondo d'arco è la larghezza di una moneta da un euro vista da quasi cinque chilometri.` + TESTS_INTRO.more,
  today: TESTS_INTRO.today,
  derivation: r`
**Perielio.** Con $u = 1/r$ l'equazione dell'orbita è

$$\frac{d^2u}{d\varphi^2} + u = \frac{GM}{L^2} + \frac{3GM}{c^2}\,u^2$$

Il termine in $u^2$ sposta il perielio. Al primo ordine

$$\Delta\varphi = \frac{6\pi GM}{c^2 a(1-e^2)}$$

**Che cosa calcola l'app.** Non usa questa formula, ma l'integrale esatto tra i due estremi. Se $u_1<u_2$ sono i reciproci delle distanze massima e minima:

$$\Delta\varphi + 2\pi = 2\int_{-\pi/2}^{\pi/2}\frac{d\chi}{\sqrt{1 - \frac{2GM}{c^2}(u_1+u_2+u(\chi))}}, \qquad u(\chi) = \frac{u_1+u_2}{2} + \frac{u_2-u_1}{2}\sin\chi$$

Integra solo la parte che supera $2\pi$: per Mercurio è mezzo milionesimo di radiante, e sottrarre dopo farebbe perdere cifre. Lo scarto dalla formula di Einstein è nella tabella.

**Luce.** Per distanza minima $R$, con $x=\sin\theta$ e $h = 2GM/c^2R$:

$$\alpha = 2\int_0^{\pi/2}\left[\left(1 - h\,\frac{1+x+x^2}{1+x}\right)^{-1/2} - 1\right]d\theta \;\simeq\; \frac{4GM}{c^2R}$$

Metà dell'effetto viene dalla curvatura del tempo e coincide con il valore di Newton. L'altra metà viene dalla curvatura dello spazio.

**Fonti dei numeri osservati.** Mercurio: 42,98″ previsti ([Will, 2018](https://link.aps.org/accepted/10.1103/PhysRevLett.120.191101)). Bilancio 574 e 531: [OpenStax Astronomy](https://courses.lumenlearning.com/suny-ncc-astronomy/chapter/tests-of-general-relativity/). S2: [collaborazione GRAVITY, 2020](https://arxiv.org/abs/2004.07187v1), accordo $1{,}10\pm0{,}19$ con 1 come valore di Einstein.

**Limiti.** Il Sole è trattato come una sfera che non ruota. Il suo schiacciamento e la rotazione contribuiscono molto meno.`,
}
