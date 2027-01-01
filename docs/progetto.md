# Meccanica Quantistica: progetto e decisioni

Approvato il 23 dicembre 2026.

## Scopo

Uno strumento di studio serio, non solo divulgativo: spiega le equazioni, le risolve e mostra quanto il risultato è affidabile.

## Decisioni

| Tema | Scelta |
|---|---|
| Teoria | due livelli: intuizione e derivazione completa |
| Calcolo | nel browser, in TypeScript; Python solo per i valori di riferimento |
| Unità | nanometri, elettronvolt, femtosecondi; costanti CODATA |
| Scienziati | 45: 39 in `V2__scienziati_scelti.sql` e 5 aggiunti in `V3__altri_scienziati.sql` (Riemann, Poincaré, Stern, Compton, Clauser) e Gödel in `V6__goedel.sql` |
| Settori in più | esperimenti storici, errori comuni e falsi miti, interpretazioni a confronto, formulario con unità, applicazioni (laser, risonanza, chip), computer quantistico con QFT e Shor, linea del tempo, esportazione di dati e grafici |
| Pubblicazione | repo pubblico `meccanica-quantistica`, licenza MIT, demo su GitHub Pages |
| Chat | Anthropic fino all'8 gennaio 2027, poi OpenAI; embedding sempre OpenAI |
| Tetti | 3 € a settimana e 20 domande al giorno, separati da quelli di Best Philosophers |

## Regole

1. **I numeri li calcola il motore.** La chat spiega e rimanda ai laboratori, non fa conti.
2. **Ogni metodo si confronta** con una soluzione esatta o con un metodo indipendente. Obiettivo: errore sotto lo 0,1%.
3. **I limiti si dichiarano.** Molti elettroni: solo approssimazioni. Relatività generale: moto in spazi-tempo noti, non le equazioni di Einstein in generale.
4. **Diritti.** Estratti solo di autori morti da oltre 70 anni; il database lo calcola dall'anno di morte. Per gli altri si scrivono sintesi originali. Majorana conta come protetto, perché la data di morte è incerta.
5. **Fonti.** Ogni scheda e ogni formula del formulario ha una fonte.

## Strade valutate

- **Derivare da Best Philosophers, calcolo nel browser (scelta).** Struttura già collaudata, grafici immediati, demo completa.
- **Calcolo in un servizio Python.** Più potente, ma un contenitore in più e una demo che non calcola.
- **Estendere Best Philosophers.** Meno codice, ma due scopi nella stessa app.

## Fasi

| Fase | Contenuto | Si chiude quando | Stato |
|---|---|---|---|
| F0 | Docker, database, accesso, formule | l'app si avvia sul PC | fatta, avviata sul PC il 23 dicembre |
| F1 | Motore e laboratori: onde, livelli, tunnel, doppia fenditura, idrogeno | errore sotto lo 0,1% sui casi esatti | fatta |
| F2 | Equazione di Dirac e notazione bra-ket | livelli dell'idrogeno uguali alla formula esatta | fatta |
| F3 | Entanglement 3D, stati di Bell, CHSH; computer quantistico con QFT e Shor | CHSH arriva a 2√2 e non lo supera | fatta |
| F4 | Relatività ristretta e generale | Mercurio circa 43″ per secolo, luce al bordo del Sole circa 1,75″ | fatta: 42,98″ e 1,751″ |
| F5 | Fondamenti di matematica, fisica e chimica; formulario, esperimenti storici, applicazioni, falsi miti, interpretazioni | ogni formula ha unità e fonte | fatta: 58 formule, controllate da un test |
| F6 | Scienziati: 5 schede pilota, poi le altre; linea del tempo | il formato è approvato | fatta: 45 schede, ricerca per concetto, elenchi chiusi, linea del tempo |
| F7 | Ricerca, chat, voce, tetti | la fonte giusta è tra le prime 5 nell'85% delle prove | fatta: 41 su 48 (85%) con le sole parole; 44 su 48 (92%) con il significato, misurato sul PC il 23 dicembre |
| F8 | Quiz e mappa 3D | ogni risposta ha spiegazione e fonte | fatta: 96 domande, controllate da un test; mappa con 109 punti |
| F9 | Verifica, demo, icona sul Desktop | il push è di Pietro | fatta: 58 formule confrontate con valori noti, demo controllata; icona da provare sul PC |
| F10 | Sezione Laser, capitolo sui quanti, introduzione del tunnel | ogni capitolo ha fonti ed esercizi; i laboratori superano i test | fatta: 12 capitoli, 8 laboratori, 120 domande in totale, mappa con 121 punti |
| F11 | Capitoli su indeterminazione, spin e legame chimico; introduzioni più ricche in tutti i laboratori | gli argomenti da scuola superiore restano brevi | fatta: 5 laboratori nuovi, 132 domande, 60 prove di ricerca |
| F12 | Sezione Buchi neri, scheda di Hawking ampliata | ogni capitolo ha fonti; i laboratori superano i test | fatta: 9 capitoli, 5 laboratori, 150 domande, simulatore della rete della gravità, mappa con 131 punti, 72 prove di ricerca |
| F13 | Tempo in montagna, raffreddamento laser, sezione CERN | ogni capitolo ha fonti; i laboratori superano i test | fatta: 10 capitoli, 5 laboratori, 170 domande, mappa con 141 punti, 84 prove di ricerca |
| F14 | Sezione Atomi e legami: atomi in 3D, coppie, molecole, reazioni, legami deboli | ogni coppia di atomi ha una risposta motivata; i laboratori superano i test | fatta: 5 capitoli, 5 laboratori 3D, 20 elementi e 210 coppie, 183 domande, mappa con 146 punti, 92 prove di ricerca |
