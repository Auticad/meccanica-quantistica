import { useState } from 'react'
import type { Calculator } from '../content/experiments'
import { num } from '../format'
import { Slider } from './Controls'

export default function CalculatorBox({ calculator: c }: { calculator: Calculator }) {
  const [v, setV] = useState(() => c.controls.map((x) => x.value))
  return (
    <div className="calculator no-print">
      <div className="calculator-in">
        {c.controls.map((x, i) => <Slider key={x.label} {...x} value={v[i]} onChange={(n) => setV(v.map((o, j) => (j === i ? n : o)))} />)}
        {c.presets && <div className="examples mt-0">{c.presets.map(([name, values]) => <button key={name} type="button" className="link-like" onClick={() => setV(values)}>{name}</button>)}</div>}
      </div>
      <div>
        <dl className="readouts mt-0">
          {c.run(v).map((o) => <div key={o.label}><dt>{o.label}</dt><dd>{num(o.value, o.digits)}{o.unit && (o.unit === '°' ? '°' : ' ' + o.unit)}</dd></div>)}
        </dl>
        <p className="reading-line text-secondary">{c.note}</p>
      </div>
    </div>
  )
}
