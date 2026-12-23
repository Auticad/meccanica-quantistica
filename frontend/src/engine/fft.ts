/** Trasformata veloce di Fourier sul posto, per lunghezze potenza di due. L'inversa divide per n. */
export class FFT {
  readonly n: number
  private readonly cos: Float64Array
  private readonly sin: Float64Array
  private readonly swap: Uint32Array

  constructor(n: number) {
    if (n < 2 || (n & (n - 1)) !== 0) throw new Error('La lunghezza deve essere una potenza di due')
    this.n = n
    this.cos = Float64Array.from({ length: n / 2 }, (_, i) => Math.cos((2 * Math.PI * i) / n))
    this.sin = Float64Array.from({ length: n / 2 }, (_, i) => Math.sin((2 * Math.PI * i) / n))
    this.swap = new Uint32Array(n)
    for (let i = 1, j = 0; i < n; i++) {
      let bit = n >> 1
      for (; j & bit; bit >>= 1) j ^= bit
      j ^= bit
      this.swap[i] = j
    }
  }

  run(re: Float64Array, im: Float64Array, inverse = false) {
    const { n, cos, sin, swap } = this
    for (let i = 0; i < n; i++) {
      const j = swap[i]
      if (i < j) {
        const a = re[i]; re[i] = re[j]; re[j] = a
        const b = im[i]; im[i] = im[j]; im[j] = b
      }
    }
    const sign = inverse ? 1 : -1
    for (let len = 2; len <= n; len <<= 1) {
      const half = len >> 1
      const stride = n / len
      for (let s = 0; s < n; s += len) {
        for (let k = 0; k < half; k++) {
          const c = cos[k * stride]
          const d = sign * sin[k * stride]
          const p = s + k
          const q = p + half
          const tr = re[q] * c - im[q] * d
          const ti = re[q] * d + im[q] * c
          re[q] = re[p] - tr
          im[q] = im[p] - ti
          re[p] += tr
          im[p] += ti
        }
      }
    }
    if (inverse) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n }
  }
}

/** Numeri d'onda nell'ordine della FFT. */
export const frequencies = (n: number, dx: number) =>
  Float64Array.from({ length: n }, (_, i) => (2 * Math.PI * (i < n / 2 ? i : i - n)) / (n * dx))
