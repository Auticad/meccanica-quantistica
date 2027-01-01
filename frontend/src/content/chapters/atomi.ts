import { single, type ChapterData } from './types.ts'

const r = String.raw
const WIKI = 'https://en.wikipedia.org/wiki/'
const CCC = '[NIST, distanze delle molecole biatomiche](https://cccbdb.nist.gov/diatomicexpbondx.asp)'
const LIBRE = '[LibreTexts, energie medie di legame](https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Inorganic_Chemistry_(Wikibook)/12:_Resources_for_Students_and_Teachers/12.07:_Appendix_3-_Bond_Enthalpies)'

export const ATOMI: ChapterData[] = [
  { id: 'atomo', title: 'Com’è fatto un atomo', minutes: 8, summary: 'Le orbite dei disegni sono uno schema comodo. Gli elettroni veri sono nuvole, e tre numeri decidono come un atomo si comporta con gli altri.', sections: [
    { title: 'Orbite o nuvole?', parts: [
      { title: 'Il disegno che tutti conoscono', blocks: [r`
Un nucleo al centro e gli elettroni che gli girano attorno come pianeti: è l'immagine di Bohr, del 1913. Serve ancora per **contare** gli elettroni, guscio per guscio. Ma non descrive ciò che accade.

Un elettrone non ha una traiettoria. Ha una **nuvola di probabilità**: zone dove è facile trovarlo e zone dove è quasi impossibile. Il laboratorio qui sotto mostra entrambe le viste, per lo stesso atomo.`] },
      { title: 'Perché l’atomo non crolla', blocks: [r`
Una carica che gira irradia energia. Secondo la fisica classica l'elettrone cadrebbe sul nucleo in un centesimo di miliardesimo di secondo.

La meccanica quantistica lo impedisce con il principio di [indeterminazione](/fondamenti/fisica/indeterminazione): chiudere l'elettrone in una regione di raggio $r$ gli dà un impulso dell'ordine di $\hbar/r$, quindi energia cinetica. L'energia totale è

$$E(r) \simeq \frac{\hbar^2}{2mr^2}-\frac{e^2}{4\pi\varepsilon_0 r}$$

Più vicino al nucleo l'attrazione cresce come $1/r$, ma il costo cinetico cresce come $1/r^2$ e vince. Il minimo si trova derivando:

$$r = \frac{4\pi\varepsilon_0\hbar^2}{me^2} = a_0 = 0{,}529\ \text{Å}, \qquad E = -13{,}6\ \text{eV}$$

Sono il raggio di Bohr e l'energia dell'[idrogeno](/schrodinger/idrogeno). La dimensione degli atomi è un compromesso tra attrazione elettrica e indeterminazione.`] }] },
    single('Laboratorio', { lab: 'atomo3d', title: 'Laboratorio: un atomo in 3D' }, r`
**Che cosa provare.** Confronta sodio e cloro: undici e diciassette elettroni, ma il sodio è più grande. Passa alla vista a nuvole e guarda quanto è lontano il suo unico elettrone esterno. Poi scegli neon: tutto compatto, nessun posto libero.`),
    { title: 'I gusci', parts: [{ title: 'Due elettroni per stato', blocks: [r`
Due elettroni non possono stare nello stesso stato: è il principio di esclusione di [Pauli](/scienziati/pauli). Ogni orbitale ne ospita due, con [spin](/fondamenti/fisica/spin) opposto. Per questo gli elettroni si dispongono a strati.`, { table: ['Guscio', 'Orbitali', 'Posti'], rows: [['1 (K)', '1s', '2'], ['2 (L)', '2s, 2p', '8'], ['3 (M)', '3s, 3p, 3d', '18'], ['4 (N)', '4s, 4p, 4d, 4f', '32']] }, r`
L'ordine di riempimento non segue sempre il numero del guscio: il 4s si riempie prima del 3d, quindi potassio e calcio hanno già elettroni nel quarto guscio. Il rame fa eccezione: preferisce il 3d completo e un solo elettrone 4s.

Contano soprattutto gli **elettroni esterni**. Un guscio esterno completo, con 8 elettroni (2 per l'elio), è particolarmente stabile: è la regola dell'ottetto.`] }] },
    { title: 'Tre numeri che decidono', parts: [
      { title: 'Quanto tiene i suoi elettroni', blocks: [{ cards: [
        { name: 'Energia di ionizzazione', text: 'Quanto costa strappare un elettrone. Bassa nei metalli (sodio 5,1 eV), altissima nei gas nobili (neon 21,6 eV).' },
        { name: 'Affinità elettronica', text: 'Quanto si guadagna aggiungendone uno. Massima nel cloro (3,6 eV); negativa nei gas nobili, che non lo trattengono.' },
        { name: 'Elettronegatività', text: 'Quanto un atomo attira gli elettroni di un legame. Nella scala di Pauling va da 0,8 (potassio) a 4,0 (fluoro). Segue all’incirca la media delle prime due.' }] }, { table: ['Elemento', 'Ionizzazione (eV)', 'Affinità (eV)', 'Elettronegatività'], rows: [['Na', '5,14', '0,55', '0,93'], ['C', '11,26', '1,26', '2,55'], ['O', '13,62', '1,46', '3,44'], ['Cl', '12,97', '3,61', '3,16'], ['F', '17,42', '3,40', '3,98'], ['Ne', '21,56', 'negativa', 'non definita']] }] },
      { title: 'Da dove vengono, la carica schermata', blocks: [r`
Un elettrone esterno non sente tutta la carica del nucleo: quelli interni la **schermano**. Le regole di Slater (1930) danno una stima rapida. Ogni elettrone dello stesso guscio scherma 0,35, ogni elettrone del guscio sotto 0,85, quelli più interni 1.

**Sodio**, $1s^2\,2s^22p^6\,3s^1$: $Z_{eff} = 11-(8\cdot0{,}85+2\cdot1) = 2{,}2$.

**Cloro**, $1s^2\,2s^22p^6\,3s^23p^5$: $Z_{eff} = 17-(6\cdot0{,}35+8\cdot0{,}85+2\cdot1) = 6{,}1$.

Stesso guscio, ma il cloro tiene i suoi elettroni con una carica quasi tripla. Ecco perché il sodio cede e il cloro prende: è il punto di partenza del capitolo [Si legano o no?](/atomi/coppia).`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Quanti elettroni ha il calcio ($Z = 20$) in ogni guscio, e quanti sono esterni?`, answer: r`2, 8, 8, 2. Gli esterni sono 2: per questo forma ioni $\text{Ca}^{2+}$.` },
      { level: 'Intermedio', ask: r`Calcola con le regole di Slater la carica vista da un elettrone esterno dell'ossigeno.`, answer: r`$1s^2\,2s^22p^4$. Gli altri 5 del secondo guscio schermano $5\cdot0{,}35 = 1{,}75$, i 2 interni $2\cdot0{,}85 = 1{,}7$. $Z_{eff} = 8-3{,}45 = 4{,}55$.` },
      { level: 'Avanzato', ask: r`Ricava il raggio di Bohr minimizzando $E(r) = \hbar^2/2mr^2 - e^2/4\pi\varepsilon_0r$.`, answer: r`$dE/dr = -\hbar^2/mr^3 + e^2/4\pi\varepsilon_0r^2 = 0$, da cui $r = 4\pi\varepsilon_0\hbar^2/me^2$. Sostituendo, $E = -me^4/2(4\pi\varepsilon_0)^2\hbar^2 = -13{,}6$ eV. La stima dà il valore esatto: in generale fissa solo l'ordine di grandezza.` }] }, r`
Fonti: [energie di ionizzazione](${WIKI}Ionization_energies_of_the_elements_(data_page)), [affinità elettroniche](${WIKI}Electron_affinity_(data_page)), [elettronegatività](${WIKI}Electronegativities_of_the_elements_(data_page)), [raggi covalenti](${WIKI}Covalent_radius).`),
  ] },

  { id: 'coppia', title: 'Si legano o no?', minutes: 12, summary: 'Due atomi si legano se insieme hanno meno energia che separati. Scegli la coppia, avvicinali e guarda che cosa fanno gli elettroni.', sections: [
    { title: 'La regola', parts: [{ title: 'Una buca di energia', blocks: [r`
Prendi due atomi lontani e avvicinali. Se a una certa distanza l'energia scende sotto quella di partenza, si forma una **buca**: per separarli bisogna restituire quell'energia. È un legame.

Ci sono tre modi di scavare la buca, e uno in cui non si scava:

- **covalente:** gli elettroni vengono messi in comune;
- **ionico:** uno o più elettroni passano da un atomo all'altro;
- **metallico:** gli elettroni esterni diventano di tutti;
- **nessun legame:** i gusci sono già pieni.

La chimica dice quale caso si verifica contando gli elettroni. La fisica spiega perché, con l'energia.`] }] },
    single('Laboratorio', { lab: 'coppia', title: 'Laboratorio: avvicina due atomi' }, r`
**Che cosa provare.** Parti da H + H e premi Avvia: gli elettroni finiscono tra i nuclei. Poi He + He: non succede nulla. Con Na + Cl guarda il grafico: l'elettrone salta quando i due atomi sono ancora lontani, poi gli ioni si attirano. Cambia vista per vedere le nuvole fondersi.`),
    { title: 'Legame covalente', parts: [
      { title: 'Elettroni tra i nuclei', blocks: [r`
Due atomi di idrogeno hanno un elettrone ciascuno e posto per due. Quando si avvicinano, le due nuvole si sommano: gli elettroni passano più tempo **tra** i nuclei e li attirano entrambi. L'energia scende di 436 kJ/mol, cioè 4,5 eV per molecola. La derivazione è nel capitolo sul [legame chimico](/fondamenti/chimica/legame).

Le nuvole possono anche sottrarsi. Ne risulta un orbitale **antilegante**, con un vuoto tra i nuclei e un'energia più alta. Ogni coppia di atomi ha entrambi: tutto dipende da quanti elettroni ci sono da sistemare.`] },
      { title: 'Contare leganti e antileganti', blocks: [r`
$$\text{ordine di legame} = \frac{\text{elettroni leganti}-\text{elettroni antileganti}}{2}$$`, { table: ['Coppia', 'Leganti', 'Antileganti', 'Ordine', 'Energia (kJ/mol)', 'Distanza (Å)'], rows: [['H–H', '2', '0', '1', '436', '0,741'], ['He–He', '2', '2', '0', 'nessun legame', '–'], ['N≡N', '8', '2', '3', '941', '1,098'], ['O=O', '8', '4', '2', '495', '1,208'], ['F–F', '8', '6', '1', '155', '1,412'], ['Ne–Ne', '8', '8', '0', 'nessun legame', '3,100']], caption: 'Solo gli elettroni esterni. Più alto l’ordine, più forte e corto il legame.' }, r`
Nell'ossigeno gli ultimi due elettroni occupano due orbitali diversi della stessa energia e restano **spaiati**. Per questo l'ossigeno liquido resta appeso tra i poli di una calamita: un fatto che il disegno con i trattini, O=O, non prevede.`] },
      { title: 'Quando gli atomi sono diversi', blocks: [r`
Se uno dei due attira di più, gli elettroni condivisi si spostano dalla sua parte: il legame è **polare**. Pauling stimò la quota ionica dalla differenza di elettronegatività $\Delta\chi$:

$$\text{carattere ionico} \simeq 1-e^{-\Delta\chi^2/4}$$`, { table: ['Legame', 'Δχ', 'Carattere ionico'], rows: [['H–H', '0', '0%'], ['C–H', '0,35', '3%'], ['H–Cl', '0,96', '21%'], ['O–H', '1,24', '32%'], ['Na–Cl', '2,23', '71%']] }, r`
Non c'è un confine netto tra covalente e ionico: è una scala continua.`] }] },
    { title: 'Legame ionico', parts: [{ title: 'Il conto del sale', blocks: [r`
Sodio e cloro, passo per passo.

1. Strappare un elettrone al sodio costa $5{,}14$ eV.
2. Il cloro, catturandolo, ne restituisce $3{,}61$.
3. Il saldo è un **costo** di $1{,}53$ eV: a distanza, il passaggio non conviene.
4. Ma ora ci sono due ioni, e si attirano con energia

$$U = -\frac{e^2}{4\pi\varepsilon_0 r} = -\frac{14{,}4\ \text{eV·Å}}{r}$$

5. L'attrazione ripaga il costo quando $14{,}4/r = 1{,}53$, cioè a $r = 9{,}4$ Å: lì l'elettrone salta. I chimici lo chiamano meccanismo dell'arpione.
6. Alla distanza di equilibrio, $2{,}36$ Å, l'attrazione vale $6{,}1$ eV.

Nel cristallo ogni ione ha sei vicini di segno opposto e il guadagno cresce ancora. Per questo il sale fonde solo a 801 °C.`] }] },
    { title: 'Legame metallico', parts: [{ title: 'Elettroni di tutti', blocks: [r`
Due atomi di metallo tengono entrambi poco i loro elettroni esterni. Nessuno li strappa all'altro, e in due soli il legame è debole: due atomi di magnesio restano a 3,89 Å, quasi slegati.

In tanti è diverso. Gli elettroni esterni si distribuiscono sull'intero cristallo, con molto più spazio: la loro energia cinetica scende, ed è questo a tenere insieme il metallo. Il legame non ha direzione, quindi gli strati di atomi scorrono senza rompersi. Gli elettroni liberi portano corrente e calore, e riflettono la luce.`] }] },
    { title: 'Quando non si legano', parts: [{ title: 'Gusci pieni', blocks: [r`
Elio, neon e argon hanno il guscio esterno completo. Mettere in comune gli elettroni non serve: tanti andrebbero in orbitali leganti quanti in antileganti, e l'ordine di legame è zero. È ancora il principio di Pauli.

Resta un'attrazione debolissima, di cui parla il capitolo sui [legami deboli](/atomi/deboli). Due atomi di argon stanno a 3,76 Å, contro 1,10 Å dei due atomi dell'azoto: si sfiorano, non si legano.`] }] },
    single('Limiti del laboratorio', { title: 'Che cosa è misurato e che cosa è stimato', note: r`Le distanze di 92 coppie sono misure del NIST; le energie vengono da tabelle di valori medi. Per circa 50 coppie meno comuni la risposta viene dalle regole generali, e il laboratorio lo segnala. La forma delle curve è un modello. Ferro e rame sono trattati in modo semplificato: i loro elettroni 3d contano più di quanto qui appaia.` }),
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: 'Che legame formano potassio e fluoro, e con quale formula?', answer: r`Ionico. Il potassio ha 1 elettrone esterno, al fluoro ne manca 1: $\text{KF}$, con ioni $\text{K}^+$ e $\text{F}^-$.` },
      { level: 'Intermedio', ask: r`A quale distanza salta l'elettrone tra potassio (ionizzazione 4,34 eV) e cloro (affinità 3,61 eV)?`, answer: r`Costo: $4{,}34-3{,}61 = 0{,}73$ eV. $r = 14{,}4/0{,}73 = 19{,}7$ Å, il doppio che per il sodio: il potassio cede l'elettrone ancora più volentieri.` },
      { level: 'Avanzato', ask: r`Lo ione $\text{O}_2^+$ ha un elettrone in meno dell'ossigeno. Il suo legame è più forte o più debole?`, answer: r`L'elettrone tolto era antilegante. Restano 8 leganti e 3 antileganti: ordine $(8-3)/2 = 2{,}5$, più di 2. Il legame è più forte e più corto, anche se c'è un elettrone in meno.` }] }, r`
Fonti: ${CCC}, ${LIBRE}, [UT Austin, energie di legame](https://gchem.cm.utexas.edu/data/section2.php?target=bond-energies-table4.php), [diagrammi degli orbitali molecolari](${WIKI}Molecular_orbital_diagram), [elettronegatività](${WIKI}Electronegativities_of_the_elements_(data_page)).`),
  ] },

  { id: 'molecole', title: 'Le molecole comuni', minutes: 8, summary: 'Acqua piegata, anidride carbonica diritta, metano a tetraedro. La forma viene dagli elettroni, e decide il comportamento.', sections: [
    { title: 'Perché hanno una forma', parts: [{ title: 'Gli elettroni si evitano', blocks: [r`
Attorno a un atomo, legami e coppie solitarie sono zone di carica negativa. Si respingono e si dispongono **il più lontano possibile**. Basta contarle.`, { table: ['Zone di elettroni', 'Disposizione', 'Angolo', 'Esempi'], rows: [['2', 'retta', '180°', 'CO₂, acetilene'], ['3', 'triangolo piano', '120°', 'etilene; con una coppia solitaria SO₂, ozono'], ['4', 'tetraedro', '109,5°', 'metano; ammoniaca (1 coppia solitaria); acqua (2)']] }, r`
Le coppie solitarie non si vedono nella forma, ma occupano posto e spingono più dei legami. Nell'ammoniaca l'angolo scende a 106,7°, nell'acqua a 104,45°.`] }] },
    single('Laboratorio', { lab: 'molecola', title: 'Laboratorio: monta una molecola' }, r`
**Che cosa provare.** Porta a zero «Atomi montati» e premi Avvia. Confronta acqua e anidride carbonica: tre atomi ciascuna, forme opposte. Con «A grandezza reale» si vede quanto poco spazio vuoto c'è.`),
    { title: 'Polare o no', parts: [{ title: 'Il momento di dipolo', blocks: [r`
Un legame tra atomi diversi ha un lato negativo. Se i legami di una molecola si compensano, la molecola nel complesso non è polare.

- **CO₂:** due legami polari uguali e opposti. Dipolo zero.
- **H₂O:** due legami polari a 104°. Non si annullano: 1,85 debye.

Da qui vengono molte proprietà dell'acqua. Scioglie il sale perché le molecole circondano gli ioni con il lato giusto. Il forno a microonde scalda il cibo facendo ruotare le sue molecole d'acqua, che seguono il campo elettrico. E le molecole si attraggono tra loro: è il [legame a idrogeno](/atomi/deboli).`] }] },
    { title: 'Singoli, doppi, tripli', parts: [{ title: 'Più elettroni, più corto', blocks: [{ table: ['Legame', 'Energia media (kJ/mol)', 'Dove'], rows: [['C–C', '348', 'etano, diamante'], ['C=C', '614', 'etilene'], ['C≡C', '839', 'acetilene'], ['C–O', '358', 'alcol'], ['C=O', '799', 'anidride carbonica'], ['C≡O', '1072', 'monossido di carbonio']] }, r`
Il doppio legame non vale il doppio del singolo: il secondo paio di elettroni sta ai lati dell'asse e lega meno. Nel benzene i sei legami dell'anello sono tutti uguali, lunghi 1,40 Å: a metà tra il singolo e il doppio. Il perché è nel laboratorio di [Hückel](/fondamenti/chimica/legame?par=5).`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: 'Che forma ha il metano, e perché non è polare?', answer: 'Tetraedro: quattro zone di elettroni uguali. I quattro legami C–H sono poco polari e disposti in modo simmetrico: si compensano.' },
      { level: 'Intermedio', ask: 'L’ammoniaca ha quattro zone di elettroni come il metano. Perché è una piramide e non un tetraedro?', answer: 'Una delle quattro zone è una coppia solitaria: occupa un vertice del tetraedro ma non ha un atomo. Restano l’azoto in punta e i tre idrogeni alla base, con angoli di 106,7°.' },
      { level: 'Avanzato', ask: r`Nell'acqua ogni legame O–H ha un dipolo di circa 1,5 D e l'angolo è 104,45°. Quanto vale il dipolo totale?`, answer: r`Le componenti lungo la bisettrice si sommano: $2\cdot1{,}5\cdot\cos(52{,}2°) = 1{,}84$ D, vicino al valore misurato di 1,85 D.` }] }, r`
Fonti: [geometria molecolare](${WIKI}Molecular_geometry), ${CCC}, ${LIBRE}.`),
  ] },

  { id: 'reazioni', title: 'Rompere e rifare i legami', minutes: 8, summary: 'Una reazione chimica sposta atomi da una molecola all’altra. Il calore è la differenza tra i legami rotti e quelli formati.', sections: [
    { title: 'Il conto', parts: [{ title: 'Idrogeno e ossigeno', blocks: [r`
$$2\,\text{H}_2+\text{O}_2 \to 2\,\text{H}_2\text{O}$$

**Da rompere:** 2 legami H–H e 1 legame O=O.

$$2\cdot436+495 = 1367\ \text{kJ}$$

**Da formare:** 4 legami O–H.

$$4\cdot463 = 1852\ \text{kJ}$$

**Bilancio:** $1367-1852 = -485$ kJ. Il valore misurato è $-483{,}6$ kJ. Il segno meno dice che l'energia esce: i legami nuovi sono più forti dei vecchi.`] }] },
    single('Laboratorio', { lab: 'reazione', title: 'Laboratorio: da dove viene il calore' }, r`
**Che cosa provare.** Fai avanzare la reazione e segui il grafico: prima si sale, poi si scende più in basso del punto di partenza. Confronta la sintesi dell'ammoniaca: il guadagno finale è piccolo, la salita iniziale enorme.`),
    { title: 'Perché serve una scintilla', parts: [{ title: 'La barriera', blocks: [r`
Idrogeno e ossigeno mescolati a temperatura ambiente non fanno nulla. La reazione conviene, ma per cominciare bisogna allentare i legami esistenti: c'è una **barriera**, l'energia di attivazione $E_a$. Solo le molecole che si urtano con abbastanza energia la superano, e la loro quota cresce in fretta con la temperatura:

$$k = A\,e^{-E_a/RT}$$

Una scintilla scalda un punto; il calore liberato lì accende il resto.

Un **catalizzatore** offre una strada con una barriera più bassa. Non cambia il bilancio: punto di partenza e di arrivo restano gli stessi.`] }] },
    { title: 'Cinque reazioni a confronto', parts: [{ title: 'Stima e misura', blocks: [{ table: ['Reazione', 'Conto dei legami (kJ)', 'Misurato (kJ)'], rows: [['2 H₂ + O₂ → 2 H₂O', '−485', '−483,6'], ['CH₄ + 2 O₂ → CO₂ + 2 H₂O', '−808', '−802,3'], ['N₂ + 3 H₂ → 2 NH₃', '−97', '−92,2'], ['H₂ + Cl₂ → 2 HCl', '−184', '−184,6'], ['2 CO + O₂ → 2 CO₂', '−557', '−566,0']], caption: 'Tutte le sostanze allo stato gassoso.' }, r`
Il conto sbaglia di qualche punto percentuale perché usa energie **medie**: un legame O–H non vale lo stesso in ogni molecola. Per molecole grandi, o quando ci sono liquidi e solidi, l'errore cresce.

**Per grammo** l'idrogeno rende 120 kJ, il metano 50. È il motivo per cui i razzi lo usano, nonostante sia difficile da conservare.`] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Stima il calore di $\text{H}_2+\text{Cl}_2 \to 2\,\text{HCl}$ con H–H 436, Cl–Cl 242, H–Cl 431 kJ/mol.`, answer: r`Rotti: $436+242 = 678$. Formati: $2\cdot431 = 862$. Bilancio $-184$ kJ.` },
      { level: 'Intermedio', ask: 'Bruciando un grammo di metano, quanta energia si ottiene? La reazione libera 802,3 kJ per mole.', answer: r`Una mole pesa 16,04 g: $802{,}3/16{,}04 = 50{,}0$ kJ per grammo.` },
      { level: 'Avanzato', ask: r`Con $E_a = 50$ kJ/mol, di quanto cresce la velocità passando da 300 a 310 K?`, answer: r`$k_2/k_1 = \exp\!\left[\dfrac{E_a}{R}\left(\dfrac1{300}-\dfrac1{310}\right)\right] = \exp(6014\cdot1{,}075\cdot10^{-4}) = 1{,}9$. Quasi il doppio: è la regola pratica dei dieci gradi.` }] }, r`
Fonti: [entalpie standard di formazione](${WIKI}Standard_enthalpy_of_formation), ${LIBRE}, [energie di dissociazione](${WIKI}Bond-dissociation_energy).`),
  ] },

  { id: 'deboli', title: 'I legami deboli', minutes: 7, summary: 'Anche gli atomi che non si legano si attirano un poco. Basta a fare i liquidi, il ghiaccio e la doppia elica.', sections: [
    { title: 'Attrazione senza legame', parts: [{ title: 'Nuvole che oscillano', blocks: [r`
La nuvola di un atomo non è ferma: in ogni istante è un po' spostata da una parte. Questo squilibrio sposta la nuvola dell'atomo vicino, e i due si attirano. Fritz London lo spiegò nel 1930. L'attrazione cala come $1/r^6$; a distanza troppo piccola i gusci pieni si respingono. Il modello più usato è di Lennard-Jones:

$$V(r) = 4\varepsilon\left[\left(\frac{\sigma}{r}\right)^{12}-\left(\frac{\sigma}{r}\right)^{6}\right]$$

Per l'argon $\varepsilon/k_B = 120$ K e $\sigma = 0{,}34$ nm. Il minimo cade a $2^{1/6}\sigma = 0{,}38$ nm, in accordo con la distanza misurata tra due atomi di argon, 0,376 nm.`] }] },
    single('Laboratorio', { lab: 'gas', title: 'Laboratorio: dal gas alla goccia' }, r`
**Che cosa provare.** Avvia a 300 K, poi scendi a 40 K e aspetta qualche secondo: gli atomi si raccolgono. Risali a 150 K e la goccia evapora. Nessun legame si è formato o rotto: è cambiata solo l'agitazione termica.`),
    { title: 'Quanto sono deboli', parts: [{ title: 'Il confronto', blocks: [{ table: ['Attrazione', 'Energia', 'Rispetto a kT a 25 °C'], rows: [['Legame O–H nell’acqua', '463 kJ/mol', '190 volte'], ['Legame a idrogeno', '5–40 kJ/mol', 'da 2 a 16 volte'], ['Van der Waals, argon', '1,0 kJ/mol', '0,4 volte'], ['Agitazione termica, kT', '2,5 kJ/mol', '1']] }, r`
Il confronto con $kT$ decide tutto. Un legame covalente resiste a temperatura ambiente. L'attrazione tra atomi di argon no: l'argon è un gas, e diventa liquido solo a 87 K. Il neon bolle a 27 K, l'elio a circa 4 K.`] }] },
    { title: 'Il legame a idrogeno', parts: [{ title: 'L’anomalia dell’acqua', blocks: [{ table: ['Composto', 'Bolle a'], rows: [['H₂Te', '−4 °C'], ['H₂Se', '−41 °C'], ['H₂S', '−60 °C'], ['H₂O', '+100 °C']] }, r`
Molecole simili, sempre più leggere, bollono a temperature sempre più basse. Seguendo la tendenza, l'acqua dovrebbe bollire sotto i −60 °C. Bolle a +100.

Nell'acqua l'idrogeno, legato a un atomo molto elettronegativo, resta quasi scoperto e attira una coppia solitaria dell'ossigeno di un'altra molecola. Ogni molecola ne tiene fino a quattro. È un'attrazione dieci volte più forte di quella di van der Waals, e ha una direzione.`, { cards: [
      { name: 'Il ghiaccio galleggia', text: 'I legami a idrogeno tengono le molecole in una struttura aperta, meno densa del liquido. I laghi gelano dall’alto.' },
      { name: 'La doppia elica', text: 'I due filamenti del DNA sono uniti da legami a idrogeno: abbastanza forti da restare, abbastanza deboli da aprirsi per la copia.' },
      { name: 'Le proteine', text: 'La forma di una proteina è tenuta da centinaia di legami deboli. Il calore li rompe: è ciò che accade cuocendo un uovo.' },
      { name: 'Il geco', text: 'Cammina sul vetro grazie alle forze di van der Waals tra milioni di setole e la superficie.' }] }] }] },
    single('Esercizi e fonti', { exercises: [
      { level: 'Base', ask: r`Quanto vale $kT$ a 87 K, in millesimi di elettronvolt? $k_B = 0{,}0862$ meV/K.`, answer: r`$0{,}0862\cdot87 = 7{,}5$ meV, poco meno della buca dell'argon (10,3 meV): è la temperatura a cui l'argon bolle.` },
      { level: 'Intermedio', ask: 'Ricava la distanza del minimo del potenziale di Lennard-Jones.', answer: r`$dV/dr = 4\varepsilon\left[-12\sigma^{12}/r^{13}+6\sigma^6/r^7\right] = 0$ dà $r^6 = 2\sigma^6$, cioè $r = 2^{1/6}\sigma = 1{,}12\,\sigma$. Lì $V = -\varepsilon$.` },
      { level: 'Avanzato', ask: 'Perché l’elio resta liquido fino allo zero assoluto, a pressione ordinaria?', answer: r`La buca tra due atomi di elio è profonda meno di 1 meV, e l'atomo è leggerissimo. Chiuderlo in un sito del cristallo gli darebbe, per l'indeterminazione, un'energia cinetica paragonabile alla buca: il solido non regge. Serve una pressione di circa 25 atmosfere.` }] }, r`
Fonti: [potenziale di Lennard-Jones](${WIKI}Lennard-Jones_potential), [composti dell'idrogeno con ossigeno, zolfo, selenio e tellurio](${WIKI}Hydrogen_chalcogenide), [gas nobili](${WIKI}Noble_gas), ${CCC}.`),
  ] },
]
