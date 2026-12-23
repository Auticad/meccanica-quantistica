import { IconDownload, IconPhoto, IconPlayerPause, IconPlayerPlay, IconRotate } from '@tabler/icons-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { tick } from '../format'

const withUnit = (value: number, unit: string) => tick(value) + (unit && (/^[°%]/.test(unit) ? unit : ' ' + unit))

export function Slider({ label, unit = '', value, min, max, step, onChange }: { label: string; unit?: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  const id = useId()
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{withUnit(value, unit)}</output>
      <input id={id} type="range" className="form-range" min={min} max={max} step={step} value={value} aria-valuetext={withUnit(value, unit)} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  )
}

export function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void }) {
  const id = useId()
  return (
    <div>
      <label className="form-label mb-1" htmlFor={id}>{label}</label>
      <select id={id} className="form-select" value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </div>
  )
}

export function Playback({ running, done, onToggle, onReset }: { running: boolean; done?: boolean; onToggle: () => void; onReset: () => void }) {
  return (
    <div className="d-flex gap-2">
      <button type="button" className="btn btn-primary" onClick={done ? onReset : onToggle}>
        {done ? <><IconRotate size={18} className="me-1" />Ripeti</> : running ? <><IconPlayerPause size={18} className="me-1" />Pausa</> : <><IconPlayerPlay size={18} className="me-1" />Avvia</>}
      </button>
      {!done && <button type="button" className="btn" onClick={onReset}><IconRotate size={18} className="me-1" />Da capo</button>}
    </div>
  )
}

export function Downloads({ onCsv, onPng }: { onCsv?: () => void; onPng?: () => void }) {
  return (
    <div className="downloads no-print">
      {onCsv && <button type="button" className="btn btn-sm" onClick={onCsv}><IconDownload size={16} className="me-1" />Dati CSV</button>}
      {onPng && <button type="button" className="btn btn-sm" onClick={onPng}><IconPhoto size={16} className="me-1" />Immagine PNG</button>}
    </div>
  )
}

/** Laboratorio: comandi a sinistra, risultato a destra. Su schermo stretto uno sotto l'altro. */
export function Lab({ controls, children }: { controls: ReactNode; children: ReactNode }) {
  return (
    <div className="lab">
      <div className="card no-print"><div className="card-body lab-controls">{controls}</div></div>
      <div className="lab-main">{children}</div>
    </div>
  )
}

/** Chiama `frame` a ogni fotogramma finché `active` è vero. */
export function useFrames(active: boolean, frame: () => void) {
  const last = useRef(frame)
  last.current = frame
  useEffect(() => {
    if (!active) return
    let id = requestAnimationFrame(function loop() {
      last.current()
      id = requestAnimationFrame(loop)
    })
    return () => cancelAnimationFrame(id)
  }, [active])
}
