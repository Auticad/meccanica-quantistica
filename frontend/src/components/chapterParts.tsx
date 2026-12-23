import { lazy, type ComponentType } from 'react'
import type { FigureKey, LabKey } from '../content/chapters/types'
import { Compton, Photoelectric, Scale, Ultraviolet } from './Figures'
import { CavityScheme, CpaScheme, Eye, GaussianScheme, Harmonic, Levels, LineShape, OutputPower, Processes, TypesMap } from './LaserFigures'

export const FIGURES: Record<FigureKey, ComponentType> = { Ultraviolet, Photoelectric, Compton, Scale, Processes, LineShape, Levels, OutputPower, CavityScheme, GaussianScheme, CpaScheme, TypesMap, Harmonic, Eye }

const labs = () => import('../pages/LaserLabs')
export const LABS: Record<LabKey, ComponentType> = {
  amplificatore: lazy(() => labs().then((m) => ({ default: m.AmplifierLab }))),
  bilancio: lazy(() => labs().then((m) => ({ default: m.RateLab }))),
  cavita: lazy(() => labs().then((m) => ({ default: m.CavityLab }))),
  fascio: lazy(() => labs().then((m) => ({ default: m.GaussianLab }))),
  coerenza: lazy(() => labs().then((m) => ({ default: m.CoherenceLab }))),
  impulsi: lazy(() => labs().then((m) => ({ default: m.PulseLab }))),
  armonica: lazy(() => labs().then((m) => ({ default: m.HarmonicBox }))),
  esposizione: lazy(() => labs().then((m) => ({ default: m.ExposureBox }))),
}
