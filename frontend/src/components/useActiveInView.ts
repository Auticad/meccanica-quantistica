import { useEffect, useRef } from 'react'

/** Sul telefono menu e schede scorrono in orizzontale: la voce attiva resta visibile a ogni cambio. */
export function useActiveInView(change: unknown) {
  const nav = useRef<HTMLElement>(null)
  useEffect(() => {
    const a = nav.current?.querySelector<HTMLElement>('.active')
    if (a && nav.current) nav.current.scrollLeft = a.offsetLeft - nav.current.offsetLeft - 50
  }, [change])
  return nav
}
