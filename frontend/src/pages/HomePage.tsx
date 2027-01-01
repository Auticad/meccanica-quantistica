import { IconChevronRight } from '@tabler/icons-react'
import { Link } from 'react-router-dom'
import Fold from '../components/Fold'
import { Tex } from '../components/Text'

const r = String.raw
const GROUPS = [
  { title: 'Onde e Schrödinger', note: 'Livelli, tunnel, doppia fenditura, idrogeno', items: [
    { to: '/onde', name: 'Equazione delle onde', tex: r`\partial_t^2 u = c^2\,\partial_x^2 u`, about: 'Una corda classica e un pacchetto quantistico a confronto.' },
    { to: '/schrodinger/livelli', name: 'Livelli di energia', tex: r`\hat H\psi = E\psi`, about: 'Buche, oscillatore, doppia buca e un potenziale scritto da te.' },
    { to: '/schrodinger/tunnel', name: 'Effetto tunnel', tex: r`i\hbar\,\partial_t\Psi = \hat H\Psi`, about: 'Un pacchetto contro una barriera, con la probabilità di passare.' },
    { to: '/schrodinger/fenditure', name: 'Doppia fenditura', tex: r`|\psi_1+\psi_2|^2`, about: 'L’interferenza in 3D e le frange sullo schermo.' },
    { to: '/schrodinger/idrogeno', name: 'Atomo di idrogeno', tex: r`\psi_{nlm} = R_{nl}Y_{lm}`, about: 'Gli orbitali in 3D e la distanza dal nucleo.' },
  ] },
  { title: 'Dirac', note: 'Energie relativistiche, struttura fine, notazione', items: [
    { to: '/dirac/energie', name: 'Energie e antiparticelle', tex: r`E = \pm\sqrt{p^2c^2+m^2c^4}`, about: 'Le due superfici di energia dell’equazione di Dirac, in 3D.' },
    { to: '/dirac/zitterbewegung', name: 'Zitterbewegung', tex: r`\dot{\hat x} = c\,\sigma_x`, about: 'Un pacchetto relativistico che avanza tremando.' },
    { to: '/dirac/klein', name: 'Paradosso di Klein', tex: r`V_0 > E + mc^2`, about: 'Un gradino altissimo che torna a lasciar passare l’elettrone.' },
    { to: '/dirac/struttura-fine', name: 'Struttura fine', tex: r`E_{nj}`, about: 'I livelli dell’idrogeno secondo Dirac, dall’idrogeno all’uranio.' },
    { to: '/notazione', name: 'Notazione di Dirac', tex: r`\langle\varphi|\hat A|\psi\rangle`, about: 'Un calcolatore per bra, ket e operatori, con la sfera di Bloch.' },
  ] },
  { title: 'Entanglement e computer', note: 'Bell, circuiti, algoritmo di Shor', items: [
    { to: '/entanglement/correlazioni', name: 'Entanglement in 3D', tex: r`|\Phi^+\rangle = \tfrac{|00\rangle+|11\rangle}{\sqrt2}`, about: 'Alice misura e lo stato di Bob cambia, ma nessun segnale passa.' },
    { to: '/entanglement/bell', name: 'Test di Bell', tex: r`|S| \leq 2`, about: 'Coppie entangled contro istruzioni nascoste, una misura alla volta.' },
    { to: '/computer/circuiti', name: 'Circuiti quantistici', tex: r`\mathrm{CX}\,(H\otimes I)|00\rangle`, about: 'Bell, GHZ, teletrasporto, Grover, QFT e i tuoi circuiti fino a 4 qubit.' },
    { to: '/computer/shor', name: 'Algoritmo di Shor', tex: r`a^r \equiv 1 \pmod N`, about: 'Dal periodo ai fattori, per numeri fino a 35.' },
  ] },
  { title: 'Relatività', note: 'Spazio-tempo, orologi in montagna, rete della gravità', items: [
    { to: '/relativita/spaziotempo', name: 'Spazio-tempo', tex: r`s^2 = c^2t^2 - x^2`, about: 'Chi si muove può vedere due eventi in ordine opposto.' },
    { to: '/relativita/orologi', name: 'Orologi', tex: r`\tau = t/\gamma`, about: 'Gemelli, muoni e i 38 microsecondi al giorno del GPS.' },
    { to: '/relativita/quota', name: 'Il tempo in montagna', tex: r`\tfrac{\Delta t}{t} = \tfrac{gh}{c^2}`, about: 'Perché in alto gli orologi corrono, con i conti svolti e l’esperimento di Plateau Rosa.' },
    { to: '/relativita/rete', name: 'La rete della gravità', tex: r`z \propto -M/d`, about: 'Sole e pianeti su una rete che si incurva. Togli il Sole e guarda che cosa succede.' },
    { to: '/relativita/orbite', name: 'Buco nero in 3D', tex: r`\ddot r = -\tfrac{1}{r^2}+\tfrac{L^2}{r^3}-\tfrac{3L^2}{r^4}`, about: 'Orbite a rosetta, caduta e luce che gira attorno al buco nero.' },
    { to: '/relativita/verifiche', name: 'Verifiche classiche', tex: r`\Delta\varphi = \tfrac{6\pi GM}{c^2a(1-e^2)}`, about: 'Il perielio di Mercurio e la luce che sfiora il Sole.' },
  ] },
  { title: 'Buchi neri', note: 'Nove capitoli, cinque laboratori, le foto vere', items: [
    { to: '/buchi-neri', name: 'Tutti i capitoli', tex: '', about: 'Storia, nascita, orizzonte, dischi, fusioni, Hawking e domande aperte.' },
    { to: '/buchi-neri/immagine?par=2', name: 'Disegna un buco nero', tex: r`b_c = 3\sqrt3\,GM/c^2`, about: 'Il disco di gas come lo vedresti, con la luce piegata.' },
    { to: '/buchi-neri/orizzonte?par=2', name: 'Cadere dentro', tex: r`\tau \propto r^{3/2}`, about: 'Lo stesso evento visto da chi cade e da chi guarda.' },
    { to: '/buchi-neri/rotazione', name: 'Rotazione in 3D', tex: r`r_+ = 1+\sqrt{1-a^2}`, about: 'Ergosfera, ultima orbita stabile e spazio trascinato.' },
    { to: '/buchi-neri/fusioni', name: 'Due buchi neri che si uniscono', tex: r`A_{fin} \geq A_1+A_2`, about: 'L’onda gravitazionale, da vedere e da ascoltare.' },
    { to: '/buchi-neri/hawking?par=3', name: 'Evaporazione', tex: r`T = \tfrac{\hbar c^3}{8\pi GMk}`, about: 'Temperatura, durata ed entropia per ogni massa.' },
  ] },
  { title: 'Laser', note: 'Tredici capitoli, sette laboratori, due calcolatori', items: [
    { to: '/laser', name: 'Tutti i capitoli', tex: '', about: 'Dalla storia alle applicazioni, con fonti ed esercizi.' },
    { to: '/laser/luce-e-atomi?par=4', name: 'Amplificare la luce', tex: r`I = I_0\,e^{gz}`, about: 'Un fascio attraversa gli atomi, un fotone alla volta.' },
    { to: '/laser/inversione?par=4', name: 'Accensione e impulsi giganti', tex: r`\dot q = (x-1)\,q/\tau_c`, about: 'La soglia, le oscillazioni e il Q-switch.' },
    { to: '/laser/cavita?par=3', name: 'Risonatore in 3D', tex: r`0 \leq g_1g_2 \leq 1`, about: 'Due specchi e il fascio che ci sta in mezzo.' },
    { to: '/laser/fascio?par=3', name: 'Fascio e lente', tex: r`w_f \simeq \lambda f/\pi w`, about: 'Quanto si può stringere un raggio laser.' },
    { to: '/laser/coerenza?par=2', name: 'Interferometro', tex: r`l_c \simeq 0{,}66\,c/\Delta\nu`, about: 'Fin dove la luce ricorda la propria fase.' },
    { to: '/laser/impulsi?par=2', name: 'Impulsi ultracorti', tex: r`\Delta t \simeq T/N`, about: 'Mettere d’accordo i modi fino al femtosecondo.' },
    { to: '/laser/raffreddamento', name: 'Raffreddare gli atomi', tex: r`k_BT_D = \hbar\Gamma/2`, about: 'Come la luce ferma un gas, fino all’antimateria del CERN.' },
  ] },
  { title: 'CERN', note: 'Otto capitoli, tre laboratori, la situazione a fine 2026', items: [
    { to: '/cern', name: 'Tutti i capitoli', tex: '', about: 'Storia, struttura, macchine, scoperte, antimateria e progetti.' },
    { to: '/cern/lhc', name: 'Progetta un acceleratore', tex: r`p = 0{,}3\,BR`, about: 'Scegli anello, magneti e particelle, e guarda quale energia si raggiunge.' },
    { to: '/cern/scoperte?par=2', name: 'Conta i neutrini', tex: r`N_\nu = 2{,}984`, about: 'La forma di un picco dice quante famiglie di particelle esistono.' },
    { to: '/cern/scoperte?par=3', name: 'Scoperta o fluttuazione?', tex: r`5\,\sigma`, about: 'Raccogli dati e decidi se la particella c’è davvero.' },
    { to: '/cern/antimateria', name: 'La fabbrica di antimateria', tex: r`\bar p + e^+ \to \bar H`, about: 'Come si crea, si frena e si raffredda con il laser.' },
    { to: '/cern/oggi', name: 'I progetti attuali', tex: '', about: 'L’LHC è fermo fino al 2030: che cosa si costruisce e che cosa si discute.' },
  ] },
  { title: 'Atomi e legami', note: 'Atomi in 3D: si legano o no, e perché', items: [
    { to: '/atomi', name: 'Tutti i capitoli', tex: '', about: 'Atomo, coppie, molecole, reazioni, legami deboli.' },
    { to: '/atomi/coppia?par=2', name: 'Avvicina due atomi', tex: r`\text{Na}+\text{Cl} \to \text{Na}^+\text{Cl}^-`, about: 'Venti elementi: scegli la coppia e scopri se si lega, con il motivo chimico e quello fisico.' },
    { to: '/atomi/atomo?par=2', name: 'Un atomo in 3D', tex: r`Z_{eff} = Z - S`, about: 'A orbite come nei disegni, oppure a nuvole come è davvero.' },
    { to: '/atomi/molecole?par=2', name: 'Monta una molecola', tex: r`104{,}45°`, about: 'Acqua, metano, benzene e altre quattordici, con forma e polarità.' },
    { to: '/atomi/reazioni?par=2', name: 'Da dove viene il calore', tex: r`\Delta H \simeq \textstyle\sum_{rotti}-\sum_{formati}`, about: 'Cinque reazioni, legame per legame.' },
    { to: '/atomi/deboli?par=2', name: 'Dal gas alla goccia', tex: r`V = 4\varepsilon[(\sigma/r)^{12}-(\sigma/r)^6]`, about: 'Sessantaquattro atomi di argon che condensano quando li raffreddi.' },
  ] },
  { title: 'Per capire meglio', note: 'Fondamenti, quiz, mappa 3D, linea del tempo', items: [
    { to: '/fondamenti/matematica', name: 'Matematica', tex: r`\sum_k b_k\sin kx`, about: 'Otto argomenti con esercizi svolti e le serie di Fourier.' },
    { to: '/fondamenti/fisica', name: 'Fisica', tex: r`E = h\nu`, about: 'Sette argomenti e lo spettro che fece nascere i quanti.' },
    { to: '/fondamenti/chimica', name: 'Chimica', tex: r`\psi_A \pm \psi_B`, about: 'Il legame più semplice, la tavola periodica e sei argomenti.' },
    { to: '/approfondimenti/quiz', name: 'Quiz', tex: '', about: 'Centottantatré domande con spiegazione, fonte e ripasso degli errori.' },
    { to: '/approfondimenti/mappa', name: 'Mappa 3D', tex: '', about: 'Chi ha ispirato chi, e quali laboratori riguardano ciascuno.' },
    { to: '/approfondimenti/tempo', name: 'Linea del tempo', tex: '', about: 'Due secoli di idee ed esperimenti, dal 1801 al 1997.' },
    { to: '/approfondimenti/esperimenti', name: 'Esperimenti storici', tex: '', about: 'Otto esperimenti da Young ad Aspect, con i numeri da provare.' },
    { to: '/approfondimenti/miti', name: 'Falsi miti', tex: '', about: 'Nove frasi che si sentono spesso, e perché non reggono.' },
    { to: '/approfondimenti/interpretazioni', name: 'Interpretazioni', tex: '', about: 'Cinque modi di leggere la teoria, a confronto.' },
    { to: '/approfondimenti/applicazioni', name: 'Applicazioni', tex: '', about: 'Laser, risonanza magnetica e chip.' },
    { to: '/approfondimenti/formulario', name: 'Formulario', tex: '', about: 'Tutte le formule, con unità, fonte e laboratorio.' },
  ] },
]

export default function HomePage() {
  return (
    <>
      <h1 className="page-title">Laboratori</h1>
      <p className="text-secondary mb-3">Apri un argomento, scegli un laboratorio e cambia i valori.</p>
      <div className="card">
        {GROUPS.map((g) => (
          <Fold key={g.title} title={g.title} note={g.note} group="home">
            <ul className="rows labs">
              {g.items.map((s) => (
                <li key={s.to}><Link to={s.to}><strong>{s.name}</strong><span className="row-thesis">{s.about}</span><span className="row-tex">{s.tex && <Tex>{s.tex}</Tex>}</span><IconChevronRight size={18} aria-hidden="true" /></Link></li>
              ))}
            </ul>
          </Fold>
        ))}
      </div>
    </>
  )
}
