// Disegno della rete su un canvas. Senza React, così lo stesso codice gira anche nella guida HTML.
import { EDGE, netHeight, place, PLANETS, share, start, step, SUN, YEAR_KMS, type State, type Well } from '../engine/net.ts'

export interface NetOptions { running: boolean; days: number; mass: number; depth: number; hole: boolean; realMass: boolean; realDistance: boolean; labels: boolean; target: string; tilt: number; zoom: number }
export const NET_START: NetOptions = { running: true, days: 20, mass: 1, depth: 2, hole: false, realMass: false, realDistance: false, labels: true, target: 'sole', tilt: 34, zoom: 1 }
export interface NetReading { date: Date; distance: number; speed: number }

const LINES = 78
export function mountNet(canvas: HTMLCanvasElement, first: NetOptions, onRead: (r: NetReading) => void) {
  const g = canvas.getContext('2d')!
  let o = first, turn = 1.35, begin = Date.now(), years = 0, frame = 0, last = 0, seen = true, read = 0, dirty = true
  let states: State[] = [], trails: [number, number][][] = [], moonTurn = 0, look: [number, number, number] = [0, 0, 0]
  const restart = () => { begin = Date.now(); years = 0; const T = (begin - Date.UTC(2000, 0, 1, 12)) / 3.15576e12; states = PLANETS.map((b) => start(b, T)); trails = PLANETS.map(() => []); dirty = true }
  restart()

  function advance(dt: number) {
    const n = Math.max(1, Math.ceil(dt / 0.0004))
    states.forEach((s, i) => {
      // i pianeti lontani si muovono piano: bastano meno passi
      const k = Math.max(1, Math.ceil(n / [1, 1, 2, 2, 8, 8, 8, 8][i]))
      for (let j = 0; j < k; j++) step(s, o.mass, dt / k)
      const t = trails[i], p: [number, number] = [s.x, s.y], q = t.at(-1)
      if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.03 * Math.max(0.3, Math.hypot(...p))) { t.push(p); if (t.length > 210) t.shift() }
    })
    years += dt; moonTurn += dt * 9
  }

  function draw() {
    const dpr = Math.min(2, devicePixelRatio || 1), W = canvas.clientWidth, H = canvas.clientHeight
    if (!W || !H) return
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr) }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#05060f'; g.fillRect(0, 0, W, H)
    const small = o.realDistance ? 0.32 : 1
    const spots = states.map((s) => place(s, o.realDistance))
    const wells: Well[] = [{ x: 0, y: 0, depth: 0, width: 1 }]
    const wide = SUN.size * 0.8 * small, D = o.depth * o.mass
    // massa uguale in meno spazio: lontano la conca è la stessa, al centro è più profonda
    const narrow = o.hole ? wide * 0.45 : wide
    wells[0] = { x: 0, y: 0, depth: (D * wide) / narrow, width: narrow }
    spots.forEach(([x, y], i) => wells.push({ x, y, depth: o.depth * share(PLANETS[i], o.realMass) * 0.75, width: PLANETS[i].size * 1.5 * small }))

    const el = (o.tilt * Math.PI) / 180, ce = Math.cos(el), se = Math.sin(el), ct = Math.cos(turn), st = Math.sin(turn)
    const F = Math.min(W * 1.35, H * 1.75) * o.zoom, far = 11
    const project = (x: number, y: number, z: number): [number, number, number] => {
      const X = x - look[0], Y = y - look[1], Z = z - look[2], u = X * ct - Y * st, v = X * st + Y * ct
      const d = far + v * ce - Z * se, k = F / Math.max(0.3, d)
      return [W / 2 + u * k, H * 0.5 - (v * se + Z * ce) * k, d]
    }
    const goal = PLANETS.findIndex((b) => b.id === o.target), want: [number, number, number] = goal < 0 ? [0, 0, (o.hole ? -0.95 : -0.2) * o.depth * Math.min(1.5, o.mass)] : [spots[goal][0], spots[goal][1], netHeight(wells, ...spots[goal])]
    look = look.map((v, i) => { const n = v + (want[i] - v) * 0.12; if (Math.abs(want[i] - n) > 1e-3) dirty = true; return n }) as typeof look

    // rete più fitta al centro
    const axis = Array.from({ length: LINES + 1 }, (_, i) => { const u = (2 * i) / LINES - 1; return Math.sign(u) * Math.abs(u) ** 1.35 * EDGE })
    const pts = axis.map((x) => axis.map((y) => project(x, y, netHeight(wells, x, y))))
    const middle = project(0, 0, 0)[2]
    const net = (front: boolean) => {
      g.beginPath()
      const seg = (a: [number, number, number], b: [number, number, number]) => { if (a[2] < 0.4 || b[2] < 0.4 || (a[2] + b[2]) / 2 < middle !== front) return; g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]) }
      for (let i = 0; i <= LINES; i++) for (let j = 0; j <= LINES; j++) { if (j < LINES) seg(pts[i][j], pts[i][j + 1]); if (i < LINES) seg(pts[i][j], pts[i + 1][j]) }
      g.strokeStyle = 'rgba(205,215,235,.42)'; g.lineWidth = 0.75; g.stroke()
    }
    const trail = (i: number) => {
      const t = trails[i]; if (t.length < 2) return
      g.lineWidth = 1.6; g.strokeStyle = PLANETS[i].color[0]; g.globalAlpha = 0.65; g.beginPath()
      let on = false
      for (const [x, y] of t) { const [a, b] = place({ x, y, vx: 0, vy: 0 }, o.realDistance), q = project(a, b, netHeight(wells.slice(0, 1), a, b) + 0.02); if (q[2] < 0.5) { on = false; continue } if (on) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); on = true }
      g.stroke(); g.globalAlpha = 1
    }
    const ball = (x: number, y: number, r: number, [light, dark]: [string, string], lx: number, ly: number) => {
      const n = Math.hypot(lx, ly) || 1, c = g.createRadialGradient(x + (lx / n) * r * 0.45, y + (ly / n) * r * 0.45, r * 0.08, x, y, r)
      c.addColorStop(0, light); c.addColorStop(1, dark); g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill()
    }
    const taken: [number, number, number][] = []
    const name = (text: string, x: number, y: number, big = false) => {
      if (!o.labels) return
      g.font = `600 ${big ? 15 : 13}px system-ui, "Segoe UI", Arial, sans-serif`
      // se il nome copre un altro si sposta più in alto
      const half = g.measureText(text).width / 2 + 2
      for (let k = 0; k < 16 && taken.some(([a, b, w]) => Math.abs(a - x) < w + half && Math.abs(b - y) < 15); k++) y -= 5
      taken.push([x, y, half])
      g.textAlign = 'center'; g.lineWidth = 3.5; g.strokeStyle = '#05060f'; g.strokeText(text, x, y); g.fillStyle = big ? '#ffe066' : '#fff'; g.fillText(text, x, y)
    }
    const sun = project(0, 0, 0)
    const planet = (i: number) => {
      const b = PLANETS[i], [x, y] = spots[i], z = netHeight(wells, x, y) + b.size * small, p = project(x, y, z)
      if (p[2] < 0.6) return
      const r = Math.max(2, (F * b.size * small) / p[2]), moons = b.satellites.map((k, j) => { const a = moonTurn / (0.6 + k) ** 1.5 + j * 2.1, R = b.size * small * (1.3 + k); return { q: project(x + R * Math.cos(a), y + R * Math.sin(a), z), r: Math.max(1.1, r * 0.13) } })
      const dots = (behind: boolean) => moons.forEach(({ q, r: m }) => { if (q[2] > p[2] === behind) { g.fillStyle = '#e9ecef'; g.beginPath(); g.arc(q[0], q[1], m, 0, 7); g.fill() } })
      const band = (from: number, to: number) => { g.strokeStyle = 'rgba(232,210,160,.8)'; g.lineWidth = r * 0.34; g.beginPath(); g.ellipse(p[0], p[1], r * 1.75, r * 1.75 * se, 0, from, to); g.stroke() }
      dots(true); if (b.id === 'saturno') band(Math.PI, 2 * Math.PI)
      ball(p[0], p[1], r, b.color, sun[0] - p[0], sun[1] - p[1])
      if (b.id === 'saturno') band(0, Math.PI)
      dots(false); name(b.name, p[0], p[1] - r * (b.id === 'saturno' ? 1.25 : 1) - 7)
    }
    const star = () => {
      if (o.mass === 0) return
      const z = netHeight(wells, 0, 0), s = SUN.size * small * Math.cbrt(o.mass)
      if (o.hole) { const p = project(0, 0, z), r = Math.max(3, (F * 0.05 * small) / p[2]); g.fillStyle = '#000'; g.strokeStyle = '#ffa94d'; g.lineWidth = 2; g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fill(); g.stroke(); name('Buco nero, stessa massa', p[0], p[1] + r + 18, true); return }
      const p = project(0, 0, z + s * 1.9), r = (F * s) / p[2], glow = g.createRadialGradient(p[0], p[1], r * 0.8, p[0], p[1], r * 1.9)
      glow.addColorStop(0, 'rgba(255,190,40,.55)'); glow.addColorStop(1, 'rgba(255,190,40,0)'); g.fillStyle = glow; g.beginPath(); g.arc(p[0], p[1], r * 1.9, 0, 7); g.fill()
      ball(p[0], p[1], r, SUN.color, 0, 0); name('Sole', p[0], p[1] - r - 8, true)
    }
    const order = PLANETS.map((_, i) => ({ i, d: project(...spots[i], 0)[2] })).sort((a, b) => b.d - a.d)
    net(false); PLANETS.forEach((_, i) => trail(i)); order.filter((q) => q.d >= middle).forEach((q) => planet(q.i))
    star(); net(true); order.filter((q) => q.d < middle).forEach((q) => planet(q.i))
  }

  function loop(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now
    if (seen && o.running) { advance((dt * o.days) / 365.25); dirty = true }
    if (seen && dirty) { dirty = false; draw() }
    if (now - read > 200) {
      read = now; const i = PLANETS.findIndex((b) => b.id === o.target), s = states[i]
      onRead({ date: new Date(begin + years * 3.15576e10), distance: s ? Math.hypot(s.x, s.y) : 0, speed: s ? Math.hypot(s.vx, s.vy) * YEAR_KMS : 0 })
    }
    frame = requestAnimationFrame(loop)
  }
  frame = requestAnimationFrame(loop)
  // si trascina di lato per girare attorno; in verticale la pagina scorre come sempre
  let grab: number | null = null
  const down = (e: PointerEvent) => { grab = e.clientX; canvas.setPointerCapture(e.pointerId) }
  const move = (e: PointerEvent) => { if (grab === null) return; turn += (e.clientX - grab) * 0.008; grab = e.clientX; dirty = true }
  const up = () => { grab = null }
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up)
  const size = new ResizeObserver(() => { dirty = true }); size.observe(canvas)
  const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; dirty = true }); view.observe(canvas)
  return {
    set(next: NetOptions) { o = next; dirty = true },
    restart,
    destroy() { cancelAnimationFrame(frame); size.disconnect(); view.disconnect() },
  }
}
