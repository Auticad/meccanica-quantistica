import type { Today } from './theory.ts'

const r = String.raw

// Usi attuali e curiosità dei laboratori: ogni dato recente ha la sua fonte.
export const TUNNEL_TODAY: Today = {
  uses: [
    { name: 'Memorie flash', text: r`Chiavette, SSD e telefoni conservano i dati come elettroni chiusi dietro un isolante spesso circa 8–12 nm. Per scrivere o cancellare si applica un campo elettrico intenso, che rende la barriera più sottile per gli elettroni: passano per tunnel. Ogni passaggio danneggia un po' l'isolante, e per questo le memorie si consumano.` },
    { name: 'Microscopio a scansione', text: r`Una punta che termina con un solo atomo scorre a circa un nanometro dalla superficie. La corrente di tunnel cambia così tanto con la distanza da rivelare i singoli atomi. Binnig e Rohrer ebbero il Nobel nel 1986.` },
    { name: 'Computer quantistici', text: r`Molti qubit superconduttori usano una **giunzione Josephson**: due superconduttori separati da un isolante sottilissimo, attraversato per tunnel da coppie di elettroni.` },
    { name: 'Transistor', text: r`Qui il tunnel è un nemico. Se l'isolante che comanda il transistor è di pochi atomi, gli elettroni lo attraversano e il chip consuma anche da fermo.` },
    { name: 'Il Sole', text: r`Al centro ci sono circa 15 milioni di gradi. Per vincere del tutto la repulsione tra due protoni ne servirebbero, secondo la fisica classica, centinaia di milioni. I protoni si fondono perché attraversano la barriera per tunnel.` },
  ],
  facts: [
    { name: 'Un Nobel recente', text: r`Il Nobel per la fisica 2025 è andato a Clarke, Devoret e Martinis. Nel 1984 e 1985 mostrarono l'effetto tunnel in un circuito elettrico intero, abbastanza grande da stare in una mano: a passare la barriera non era una particella, ma lo stato di tutto il circuito.` },
    { name: 'La prima applicazione', text: r`Fu nel nucleo atomico. Nel 1928 Gamow, e indipendentemente Gurney e Condon, spiegarono con il tunnel la radioattività alfa. La sensibilità alla barriera spiega perché alcuni nuclei vivono frazioni di secondo e altri miliardi di anni.` },
  ],
  sources: r`Fonti: [Nobel 2025](https://www.nobelprize.org/prizes/physics/2025/press-release/), [Nobel 1986](https://nobelprize.org/prizes/physics/1986/press-release), [fusione nel Sole, University of Maryland](https://www.astro.umd.edu/~miller/teaching/astr406/lecture05.pdf), [cella flash, brevetto US 6326660](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6326660)`,
}
