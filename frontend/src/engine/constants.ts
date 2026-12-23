// Unità del motore: nanometri, elettronvolt, femtosecondi. Valori CODATA.
export const HBAR = 0.6582119569 //            ħ in eV·fs
export const HBAR_C = 197.3269804 //           ħc in eV·nm
export const ELECTRON_MC2 = 510998.95 //       mc² dell'elettrone in eV
export const BOHR_NM = 0.0529177210903 //      raggio di Bohr in nm
export const RYDBERG_EV = 13.605693122994 //   energia di Rydberg, nucleo di massa infinita
export const PROTON_ELECTRON = 1836.15267343 // rapporto tra le masse

/** ħ²/2m in eV·nm², per una particella di massa m espressa in masse dell'elettrone. */
export const kinetic = (mass = 1) => (HBAR_C * HBAR_C) / (2 * ELECTRON_MC2 * mass)

/** Numero d'onda (1/nm) di una particella libera di energia E (eV). */
export const waveNumber = (energy: number, mass = 1) => Math.sqrt(energy / kinetic(mass))
