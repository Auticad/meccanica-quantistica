import { useEffect, useRef, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'

interface Props {
  title: ReactNode
  note?: ReactNode
  children: ReactNode
  /** Con un id la sezione si apre da sola quando l'indirizzo contiene ?apri=id. */
  id?: string
  /** Sezioni con lo stesso gruppo: aprirne una chiude le altre. */
  group?: string
  open?: boolean
  /** Se presente, è chi usa il componente a decidere che cosa è aperto. */
  onToggle?: () => void
}

/** Sezione chiusa finché non serve. In stampa esce aperta. */
export default function Fold({ title, note, children, id, group, open, onToggle }: Props) {
  const asked = useSearchParams()[0].get('apri') === id && id !== undefined
  const box = useRef<HTMLDetailsElement>(null)
  useEffect(() => { if (asked) box.current?.scrollIntoView({ block: 'start' }) }, [asked])
  return (
    <details ref={box} className="fold" name={onToggle ? undefined : group} open={open || asked || undefined}>
      <summary onClick={onToggle && ((e) => { e.preventDefault(); onToggle() })}><span className="fold-title">{title}</span>{note && <span className="fold-note">{note}</span>}</summary>
      <div className="fold-body">{children}</div>
    </details>
  )
}
