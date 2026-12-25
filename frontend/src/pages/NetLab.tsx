import { useEffect, useRef, useState } from 'react'
import { Choice, Downloads, Lab, Playback, Slider } from '../components/Controls'
import { mountNet, NET_START, type NetOptions, type NetReading } from '../components/gravityNet'
import { clockLoss, PLANETS, SUN } from '../engine/net'
import { savePng } from '../export'
import { num } from '../format'
import { sci } from './BlackHoleLabs'
import { Out, si } from './LaserLabs'

const BODIES = [SUN, ...PLANETS]
export default function NetLab() {
  const [o, setO] = useState<NetOptions>(() => ({ ...NET_START, running: !matchMedia('(prefers-reduced-motion: reduce)').matches }))
  const [read, setRead] = useState<NetReading | null>(null)
  const canvas = useRef<HTMLCanvasElement>(null), box = useRef<HTMLDivElement>(null)
  const net = useRef<ReturnType<typeof mountNet> | null>(null)
  useEffect(() => { net.current = mountNet(canvas.current!, o, setRead); return () => net.current?.destroy() }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => net.current?.set(o), [o])
  const set = (part: Partial<NetOptions>) => setO((v) => ({ ...v, ...part }))
  const reset = () => { setO({ ...NET_START, running: o.running }); net.current?.restart() }
  const check = (label: string, key: 'hole' | 'realMass' | 'realDistance' | 'labels') => <label className="form-check m-0"><input type="checkbox" className="form-check-input" checked={o[key]} onChange={(e) => set({ [key]: e.target.checked })} /><span className="form-check-label">{label}</span></label>
  const b = BODIES.find((x) => x.id === o.target)!, isSun = b === SUN
  return (
    <Lab controls={<>
      <Playback running={o.running} onToggle={() => set({ running: !o.running })} onReset={reset} />
      <Choice label="Inquadra" value={o.target} options={BODIES.map((x) => [x.id, x.name] as const)} onChange={(target) => set({ target, zoom: target === 'sole' ? 1 : 2.4 })} />
      <Slider label="Massa del Sole" unit="volte la vera" value={o.mass} min={0} max={3} step={0.05} onChange={(mass) => set({ mass })} />
      <Slider label="Velocità" unit="giorni al secondo" value={o.days} min={1} max={400} step={1} onChange={(days) => set({ days })} />
      <Slider label="Profondità della rete" value={o.depth} min={0} max={2.5} step={0.05} onChange={(depth) => set({ depth })} />
      <Slider label="Altezza dello sguardo" unit="°" value={o.tilt} min={5} max={90} step={1} onChange={(tilt) => set({ tilt })} />
      <Slider label="Ingrandimento" value={o.zoom} min={0.6} max={6} step={0.1} onChange={(zoom) => set({ zoom })} />
      {check('Sole sostituito da un buco nero', 'hole')}
      {check('Conche in proporzione alle masse vere', 'realMass')}
      {check('Distanze in proporzione', 'realDistance')}
      {check('Nomi', 'labels')}
    </>}>
      <section className="card">
        <div ref={box}><canvas ref={canvas} className="net-canvas" role="img" aria-label="Il Sole e gli otto pianeti su una rete che si incurva sotto di loro" /></div>
        <div className="card-body pt-3">
          <p className="reading-line mt-0">{read?.date.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })}. {o.mass === 0 ? 'Senza il Sole ogni pianeta va dritto, con la velocità che aveva.' : o.hole ? 'Stessa massa in meno spazio: l’imbuto è più profondo al centro, ma le orbite non cambiano.' : o.realMass ? 'Con le masse vere restano visibili solo la conca del Sole e, a fatica, quella di Giove.' : o.mass >= 2 ? 'Con più massa i pianeti cadono verso l’interno e le orbite diventano ellissi strette.' : o.mass < 0.5 ? 'Sotto metà della massa quasi tutti i pianeti sfuggono e non tornano.' : 'Trascina di lato per girare attorno alla scena.'}</p>
          <Out list={[
            ['Massa', isSun ? `${sci(b.mass * o.mass, 'kg')}` : sci(b.mass, 'kg')],
            ...(isSun ? [] : [['Distanza dal Sole', `${num((read?.distance ?? 0) * 149.598, 0)} milioni di km`], ['Velocità', `${num(read?.speed ?? 0, 1)} km/s`], ['Lune, tabella NASA', String(b.moons)]] as [string, string][]),
            ...(isSun && o.hole ? [] : [['Un orologio in superficie perde', `${si(clockLoss(b, isSun ? o.mass : 1), 's')} all’anno`]] as [string, string][]),
          ]} />
          <p className="text-secondary mt-3 mb-0">I moti sono calcolati, a partire dalle posizioni di oggi. La rete è un’immagine: profondità, grandezza dei corpi e lune non sono in scala, e le lune girano rallentate.</p>
          <Downloads onPng={() => box.current && savePng('rete-gravita', box.current)} />
        </div>
      </section>
    </Lab>
  )
}
