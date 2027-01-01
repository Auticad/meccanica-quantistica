# Meccanica Quantistica

Laboratori che risolvono le equazioni della fisica quantistica e confrontano il risultato con la soluzione esatta.

- **Equazione delle onde:** una corda classica e un pacchetto quantistico a confronto.
- **Livelli di energia:** buca infinita e finita, oscillatore, doppia buca, potenziale scritto dall'utente.
- **Effetto tunnel:** barriera, doppia barriera e gradino, con la probabilità di passare.
- **Doppia fenditura** in 3D, con le frange sullo schermo.
- **Atomo di idrogeno:** orbitali in 3D fino a n = 5.
- **Equazione di Dirac:** superfici di energia in 3D, Zitterbewegung, paradosso di Klein, struttura fine da Z = 1 a 92.
- **Notazione di Dirac:** calcolatore per bra, ket e operatori fino a tre qubit, con la sfera di Bloch.
- **Entanglement:** correlazioni in 3D tra due qubit e test di Bell (CHSH) contro un modello a variabili nascoste.
- **Computer quantistico:** circuiti fino a 4 qubit (Bell, GHZ, teletrasporto, Grover, QFT) e algoritmo di Shor per numeri fino a 35.
- **Relatività:** diagramma di Minkowski, orologi (gemelli, muoni, GPS), orbite e luce attorno a un buco nero in 3D, perielio di Mercurio e deviazione della luce.
- **La rete della gravità:** Sole e pianeti su una rete che si incurva, con moti calcolati dalle posizioni reali; massa regolabile, anche nella guida `docs/F12-buchi-neri.html`.
- **Buchi neri:** nove capitoli a livello universitario, cinque laboratori (immagine calcolata, caduta, rotazione in 3D, fusione da ascoltare, evaporazione), foto con licenza libera, 24 problemi risolti.
- **Il tempo in montagna:** perché in quota gli orologi corrono, con conti svolti, storia delle misure e laboratorio.
- **Laser:** tredici capitoli a livello universitario, nove laboratori (cavità in 3D, impulsi, fascio gaussiano, coerenza, atomi raffreddati), 39 problemi risolti.
- **Atomi e legami:** atomi in 3D a orbite o a nuvole per 20 elementi; scegli due atomi e vedi se si legano, con il motivo chimico e quello fisico e la curva di energia; 18 molecole comuni da montare, cinque reazioni con il bilancio dei legami, un gas di argon che condensa.
- **CERN:** otto capitoli su storia, struttura, LHC, esperimenti, scoperte, antimateria e progetti a fine 2026, con tre laboratori (progetto di un anello, conteggio dei neutrini, picco dell'Higgs simulato).
- **Fondamenti** di matematica, fisica e chimica: 21 argomenti con esercizi svolti, quattro con un capitolo completo e laboratori propri (quanti, indeterminazione, spin, legame chimico), serie di Fourier, corpo nero, legame di H₂⁺, tavola periodica.
- **Approfondimenti:** otto esperimenti storici con i numeri da provare, falsi miti, interpretazioni a confronto, applicazioni, formulario di 58 formule con unità e fonti.

I laboratori sulle equazioni hanno la teoria su due livelli, intuizione e derivazione, e una scheda su usi attuali e curiosità con le fonti. I grafici si esportano in CSV e PNG.

**Scienziati:** 45 schede con vita, contributi, discussione, opere, legami ed esercizi. Si cercano per nome o concetto e una linea del tempo le unisce agli esperimenti.

**Cerca:** trova teoria, formule, esperimenti e schede in tutta l'app, senza costi.

**Chat:** risponde sui contenuti dell'app e cita il brano usato; la domanda si può dettare. Per i numeri rimanda ai laboratori. Serve una chiave Anthropic oppure OpenAI; la ricerca per significato usa OpenAI. Capisce anche i nomi scritti male («Paoli» per Pauli). Tetti: 3 € a settimana e 20 domande al giorno.

**Schede su richiesta:** se chiedi di uno scienziato in tema che manca, puoi crearne la scheda da Wikipedia. Entra solo ciò che ha una frase di riscontro nella fonte; la scheda resta segnata come generata e si può eliminare.

**Quiz:** 183 domande con spiegazione, fonte e ripasso degli errori. **Mappa 3D:** legami documentati tra scienziati e laboratori e, separata, la somiglianza calcolata sui testi.

Le foto dei capitoli vengono da Wikimedia Commons, con autore e licenza indicati sotto ciascuna: non rientrano nella licenza MIT e si caricano solo con la connessione.

I testi sono scritti con l'aiuto dell'AI e non rivisti da uno specialista. Decisioni e fasi: [docs/progetto.md](docs/progetto.md).

## Schede degli scienziati

Sono file YAML in `backend/src/main/resources/content/scienziati/`, con le fonti in `content/fonti.yml`. Dopo una modifica: `docker compose up -d --build`. Una scheda senza fonti, o con brani di un autore ancora protetto, ferma l'avvio e il messaggio indica il file.

## Testi delle pagine

Teoria, esperimenti, formule e fondamenti stanno in `frontend/src`. Dopo una modifica: `npm run indice` nella cartella `frontend`, che aggiorna il file letto da ricerca e chat. Un test avvisa se te ne dimentichi.

## Quanto è preciso

Il calcolo avviene nel browser, in TypeScript, senza librerie numeriche. `npm test` confronta il motore con le formule esatte e, dove non esistono, con valori ottenuti in SciPy con un metodo diverso. Ogni formula del formulario viene letta com'è stampata e confrontata con un valore noto.

| Caso | Errore relativo massimo |
|---|---|
| Buca infinita, 10 livelli | 0,0015% |
| Oscillatore armonico, 10 livelli | 0,005% |
| Buca finita, tutto l'intervallo dei cursori | 0,07% |
| Idrogeno, equazione radiale, n da 1 a 3 | 0,03% |
| Tre potenziali senza formula, contro SciPy | 0,002% |
| Dirac, livelli con n fino a 4 e Z fino a 100 | 0,00001% |
| Perielio di Mercurio e luce al bordo del Sole | 42,98″ e 1,751″, entro lo 0,1% dei valori pubblicati |
| Legame di H₂⁺ con orbitali 1s | 1,76 eV a 2,49 a₀, come in letteratura (il valore esatto è 2,79 eV) |

L'effetto tunnel e il gradino di Klein, simulati nel tempo, coincidono con il valore atteso entro mezzo punto percentuale.

## Avvio

Serve Docker Desktop. Su Windows: esegui una volta `Crea icona sul Desktop.bat`, poi usa l'icona **Meccanica Quantistica**, che accende tutto e lo spegne quando chiudi la finestra. In alternativa, doppio clic su `Meccanica-Quantistica.bat`. A mano, in PowerShell:

```powershell
.\scripts\init-secrets.ps1
docker compose up -d --build
```

Poi apri <http://localhost:8096>. Utente `admin`, password nel file `secrets\admin_password`.

## Struttura

| Cartella | Contenuto |
|---|---|
| `backend/` | Java 21, Spring Boot 4.2, Spring Security, Flyway |
| `frontend/src/engine/` | motore di calcolo, indipendente dall'interfaccia |
| `frontend/src/` | React 19, TypeScript, Vite, Tabler, Three.js, KaTeX |
| `frontend/src/content/` | testi, formulario ed elenco delle fonti |
| `docs/` | progetto e guida di ogni fase |

Database: PostgreSQL 17 con pgvector.

## Test

```bash
cd backend && mvn test          # con Docker acceso, oppure MQ_TEST_JDBC_URL verso un PostgreSQL con pgvector
cd frontend && npm ci && npm test && npm run build
```

I valori di riferimento si rigenerano con `python scripts/riferimenti.py`.

## Dimostrazione

`npm run build:demo` in `frontend/` produce un sito statico per GitHub Pages. I laboratori funzionano per intero, perché non usano il backend. Le schede arrivano da `frontend/demo/data.json`: dopo una modifica si rigenera con `python scripts/esporta-demo.py`, ad app accesa.

## Licenza

MIT, vedi [LICENSE](LICENSE).
