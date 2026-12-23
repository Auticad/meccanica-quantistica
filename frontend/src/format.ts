/** Numeri in italiano: virgola decimale e segno meno tipografico. */
export const num = (v: number, digits = 3) =>
  v.toLocaleString('it-IT', { minimumFractionDigits: digits, maximumFractionDigits: digits }).replace(/^-(?=[0.,]*$)/, '').replace('-', '−')

/** Etichetta di un asse: niente zeri inutili, notazione scientifica solo per valori molto piccoli o grandi. */
export const tick = (v: number) => {
  if (v === 0) return '0'
  const a = Math.abs(v)
  if (a >= 1e5 || a < 1e-3) return v.toExponential(0).replace('-', '−')
  return Number(v.toPrecision(4)).toLocaleString('it-IT', { maximumFractionDigits: 4 }).replace('-', '−')
}

export const percent = (v: number, digits = 1) => num(v * 100, digits) + '%'
