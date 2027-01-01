import type { PhotoKey } from './photos.ts'

/** Un capitolo è solo testo e riferimenti: lo leggono la pagina e l'indice di ricerca. */
export interface Exercise { level: 'Base' | 'Intermedio' | 'Avanzato'; ask: string; answer: string }
export type FigureKey = 'Ultraviolet' | 'Photoelectric' | 'Compton' | 'Scale' | 'Processes' | 'LineShape' | 'Levels' | 'OutputPower' | 'CavityScheme' | 'GaussianScheme' | 'CpaScheme' | 'TypesMap' | 'Harmonic' | 'Eye' | 'SingleSlit' | 'PhaseSpace' | 'AtomSize' | 'SternGerlach' | 'NeutronTurns' | 'Zeeman' | 'EnergyParts' | 'MoDiagram' | 'StarFates' | 'LightCones' | 'ShadowRays' | 'DiskJet' | 'AreaLaw' | 'PageCurve' | 'MassScale' | 'MountainClocks' | 'Elevator' | 'CoolingIdea' | 'TrapScheme' | 'AcceleratorChain' | 'DetectorLayers' | 'Particles'
export type LabKey = 'amplificatore' | 'bilancio' | 'cavita' | 'fascio' | 'coerenza' | 'impulsi' | 'armonica' | 'esposizione' | 'incertezza' | 'magneti' | 'risonanza' | 'huckel' | 'polare' | 'immagine' | 'caduta' | 'rotante' | 'fusione' | 'evaporazione' | 'quota' | 'raffreddamento' | 'anello' | 'zeta' | 'picco' | 'atomo3d' | 'coppia' | 'molecola' | 'reazione' | 'gas'
export type Block =
  | string
  | { figure: FigureKey; caption: string }
  | { photo: PhotoKey; caption: string }
  | { lab: LabKey; title: string }
  | { table: string[]; rows: string[][]; caption?: string }
  | { note: string; title: string }
  | { cards: { name: string; text: string }[] }
  | { exercises: Exercise[] }
export interface Section { title: string; parts: { title: string; blocks: Block[] }[] }
export interface ChapterData { id: string; title: string; summary: string; minutes: number; sections: Section[] }
/** Paragrafo senza sottoindice. */
export const single = (title: string, ...blocks: Block[]): Section => ({ title, parts: [{ title, blocks }] })
