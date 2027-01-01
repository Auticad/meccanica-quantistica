import { lazy, type ComponentType } from 'react'
import type { FigureKey, LabKey } from '../content/chapters/types'
import { AreaLaw, DiskJet, LightCones, MassScale, PageCurve, ShadowRays, StarFates } from './BlackHoleFigures'
import { AcceleratorChain, CoolingIdea, DetectorLayers, Elevator, MountainClocks, Particles, TrapScheme } from './F13Figures'
import { Compton, Photoelectric, Scale, Ultraviolet } from './Figures'
import { AtomSize, EnergyParts, MoDiagram, NeutronTurns, PhaseSpace, SingleSlit, SternGerlach, Zeeman } from './FoundationFigures'
import { CavityScheme, CpaScheme, Eye, GaussianScheme, Harmonic, Levels, LineShape, OutputPower, Processes, TypesMap } from './LaserFigures'

export const FIGURES: Record<FigureKey, ComponentType> = { Ultraviolet, Photoelectric, Compton, Scale, Processes, LineShape, Levels, OutputPower, CavityScheme, GaussianScheme, CpaScheme, TypesMap, Harmonic, Eye, SingleSlit, PhaseSpace, AtomSize, SternGerlach, NeutronTurns, Zeeman, EnergyParts, MoDiagram, StarFates, LightCones, ShadowRays, DiskJet, AreaLaw, PageCurve, MassScale, MountainClocks, Elevator, CoolingIdea, TrapScheme, AcceleratorChain, DetectorLayers, Particles }

const labs = () => import('../pages/LaserLabs'), basics = () => import('../pages/FoundationLabs'), holes = () => import('../pages/BlackHoleLabs'), cern = () => import('../pages/CernLabs'), atoms = () => import('../pages/AtomLabs')
export const LABS: Record<LabKey, ComponentType> = {
  amplificatore: lazy(() => labs().then((m) => ({ default: m.AmplifierLab }))),
  bilancio: lazy(() => labs().then((m) => ({ default: m.RateLab }))),
  cavita: lazy(() => labs().then((m) => ({ default: m.CavityLab }))),
  fascio: lazy(() => labs().then((m) => ({ default: m.GaussianLab }))),
  coerenza: lazy(() => labs().then((m) => ({ default: m.CoherenceLab }))),
  impulsi: lazy(() => labs().then((m) => ({ default: m.PulseLab }))),
  armonica: lazy(() => labs().then((m) => ({ default: m.HarmonicBox }))),
  esposizione: lazy(() => labs().then((m) => ({ default: m.ExposureBox }))),
  incertezza: lazy(() => basics().then((m) => ({ default: m.UncertaintyLab }))),
  magneti: lazy(() => basics().then((m) => ({ default: m.MagnetsLab }))),
  risonanza: lazy(() => basics().then((m) => ({ default: m.ResonanceLab }))),
  huckel: lazy(() => basics().then((m) => ({ default: m.HuckelLab }))),
  polare: lazy(() => basics().then((m) => ({ default: m.PolarLab }))),
  immagine: lazy(() => holes().then((m) => ({ default: m.ImageLab }))),
  caduta: lazy(() => holes().then((m) => ({ default: m.FallLab }))),
  rotante: lazy(() => holes().then((m) => ({ default: m.SpinLab }))),
  fusione: lazy(() => holes().then((m) => ({ default: m.MergerLab }))),
  evaporazione: lazy(() => holes().then((m) => ({ default: m.EvaporationLab }))),
  quota: lazy(() => import('../pages/AltitudeLab')),
  raffreddamento: lazy(() => import('../pages/CoolingLab')),
  anello: lazy(() => cern().then((m) => ({ default: m.RingLab }))),
  zeta: lazy(() => cern().then((m) => ({ default: m.ZetaLab }))),
  picco: lazy(() => cern().then((m) => ({ default: m.PeakLab }))),
  atomo3d: lazy(() => atoms().then((m) => ({ default: m.AtomLab }))),
  coppia: lazy(() => atoms().then((m) => ({ default: m.PairLab }))),
  molecola: lazy(() => atoms().then((m) => ({ default: m.MoleculeLab }))),
  reazione: lazy(() => atoms().then((m) => ({ default: m.ReactionLab }))),
  gas: lazy(() => atoms().then((m) => ({ default: m.GasLab }))),
}
