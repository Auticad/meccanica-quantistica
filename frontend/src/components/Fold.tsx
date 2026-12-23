import type { ReactNode } from 'react'

interface Props {
  title: ReactNode
  note?: ReactNode
  children: ReactNode
  /** Sezioni con lo stesso gruppo: aprirne una chiude le altre. */
  group?: string
  open?: boolean
  /** Se presente, è chi usa il componente a decidere che cosa è aperto. */
  onToggle?: () => void
}

/** Sezione chiusa finché non serve. In stampa esce aperta. */
export default function Fold({ title, note, children, group, open, onToggle }: Props) {
  return (
    <details className="fold" name={onToggle ? undefined : group} open={open}>
      <summary onClick={onToggle && ((e) => { e.preventDefault(); onToggle() })}><span className="fold-title">{title}</span>{note && <span className="fold-note">{note}</span>}</summary>
      <div className="fold-body">{children}</div>
    </details>
  )
}
