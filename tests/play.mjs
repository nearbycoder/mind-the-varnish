// A player made of numbers. It sees the canvas the way you do (where is it
// still dirty?), moves a swab at human speed, stops to think before buying,
// and gets things wrong as often as its profile says.
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'
import { Sim, K, canvases, upgrades } from '../client/sim.js'

const root = new URL('../', import.meta.url), guides = new Map()
export async function guide(c) {
  if (guides.has(c)) return guides.get(c)
  const { art, w, h } = canvases[c], { data, info } = await sharp(new URL(`docs/play/art/${art}-guide.png`, root).pathname).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  if (info.width !== w || info.height !== h) throw Error(`${art} guide is ${info.width}x${info.height}, not ${w}x${h}`)
  const o = new Uint8Array(K.GUIDE_BYTES)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = (y * w + x) * 3, b = (y * 512 + x) * 4; o[b] = data[a]; o[b + 1] = data[a + 1]; o[b + 2] = data[a + 2] & 15; o[b + 3] = data[a + 2] & 128 ? 255 : 0 }
  guides.set(c, o); return o
}
export async function newSim(wasm = process.env.WASM ?? new URL('docs/play/game.wasm', root)) { const { instance } = await WebAssembly.instantiate(await readFile(wasm), {}); return new Sim(instance.exports) }
const OPEN = ['BUD', 'COTTON', 'STOOL', 'GLASS', 'AMMONIA', 'SPIRITS', 'GEL'].map(k => K[k]), BY = upgrades.map(u => u.board < 3 && u.max < 12 && !OPEN.includes(u.id))
export const TRICK = u => BY[u]
const id = k => K[k], RIVALS = ['TWIN', 'WAD', 'COLDBATH', 'HOTPLATE', 'SPITE', 'TRUCE']
const HAND = ['WRIST', 'BUD', 'EYE', 'COTTON', 'SPIT', 'AMMONIA', 'SPIRITS', 'GEL', 'TRAY', 'SWEET', 'FLICK', 'GRAIN', 'STREAK', 'GLIDE', 'LOOP', 'FEATHER', 'CRACK', 'PRESS', 'FORGIVE', 'NAILS', 'SOUVENIR', 'PALETTE', 'STOOL', 'LORGNETTE', 'GILT']
export const PLANS = {
  hand: { school: 0, line: [...HAND, 'TWIN', 'VIRTUOSO', 'ECHO', 'FLOURISH', 'BOTH', 'ENCORE', 'MASTER', 'LASTPASS'], kept: 1, pages: ['N_LIFT', 'N_PAY', 'N_BAG', 'N_FIRST', 'N_SPARE', 'N_LIST'] },
  chemist: { school: 1, line: ['SPIT', 'WRIST', 'GLASS', 'AMMONIA', 'SOAK', 'CATALYST', 'FUME', 'SPIRITS', 'FIZZ', 'BUD', 'COTTON', 'TRAY', 'PIPETTE', 'SPREAD', 'CHAIN', 'WEEP', 'CREEP', 'POULTICE', 'SMOULDER', 'GEL', 'DRIP', 'THIRD', 'HOTPLATE', 'VAPOUR', 'ELIXIR', 'FLOOD', 'EYE', 'STOOL', 'LUNGS'], kept: 2, pages: ['N_LIFT', 'N_PAY', 'N_BAG', 'N_WINDOW', 'N_CLAP'] },
  household: { school: 2, line: ['BISCUITS', 'WRIST', 'STOOL', 'SPIT', 'LODGING', 'BUD', 'AMMONIA', 'SPIRITS', 'COTTON', 'TRAY', 'LORGNETTE', 'GILT', 'LUNGS', 'COMPANY', 'LADDERS', 'LINEN', 'ORRERY', 'PAWS', 'GOSSIP', 'SPITE', 'PATROL', 'GEL', 'OPENHOUSE', 'FAVOURITE', 'PARTY', 'HEIRLOOM', 'MIMIC', 'TWOPLACES', 'CHAPERONE'], kept: 2, pages: ['N_PAY', 'N_LIFT', 'N_BAG', 'N_FIND', 'N_LIST'] },
  mixed: { school: 0, any: true, line: upgrades.filter(u => u.board < 3).map(u => u.key), kept: 1, pages: ['N_LIFT', 'N_PAY', 'N_BAG', 'N_LIST', 'N_ROLL'] },
  clumsy: { school: 2, any: true, clumsy: true, line: upgrades.filter(u => u.board < 3).map(u => u.key), kept: 2, pages: ['N_ROLL', 'N_PAY', 'N_LIFT'] },
  // Misses everything the trolley says in small print: no apron, pages found
  // in a pocket two pictures later, helpers left where they landed, and one
  // thing bought every half a minute, the cheapest.
  forgetful: { school: 0, any: true, cheap: true, line: upgrades.filter(u => u.board < 3).map(u => u.key), kept: 1, pages: [], bare: true, late: true, unled: true, slow: true }
}
const rnd = s => { let a = s >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }

export class Player {
  constructor(sim, name, seed = 7) { this.s = sim; this.name = name; this.plan = PLANS[name]; this.r = rnd(seed); this.log = []; this.wall = 0; this.bought = 0; this.first = {}; this.speed = this.plan.clumsy ? 390 : 520; this.path = []; this.think = 0; this.events = {}; this.rounds = 0; for (const k of (process.env.FIX ?? '').split(',')) if (k) this.plan = { ...this.plan, [k]: false } }
  async open(c) { const s = this.s; s.setGuide(await guide(c)); s.open(c); this.path = []; this.x = canvases[c].w / 2; this.y = canvases[c].h / 2 }
  tick(n = 1) { this.s.step(n); this.wall += n / 60; this.rounds += this.s.rounds_rate * n / 60; this.s.events(k => { this.events[k] = (this.events[k] || 0) + 1; if (k === K.EV_WAKE) this.first['wake' + this.events[k]] ??= this.wall }) }
  idle(sec) { const s = this.s; s.in_down = 0; for (let t = 0; t < sec; t += 1 / 60) this.tick() }
  // How dirty a tile looks.
  tile(x, y) { const s = this.s, c = canvases[s.canvas]; if (x < 0 || y < 0 || x >= c.w || y >= c.h) return 0; const i = ((y | 0) * 512 + (x | 0)) * 4, C = s.cells; const retouch = s.in_retouch > 0; if (retouch) return C[K.PLANE + i + 3]; return C[i] + C[i + 1] + C[i + 2] }
  // Choose the next stroke: a line through the dirtiest band.
  aim() {
    const s = this.s, c = canvases[s.canvas], r = s.radius * .85, clumsy = this.plan.clumsy; let best = null
    if (s.stars_on > 0 && !clumsy && this.r() < .8) { const pts = []; for (let k = 0; k < s.stars_on; k++) pts.push([s.arr('star_x', k), s.arr('star_y', k)]); return pts }
    if (s.canvas === 18 && s.giant_on >= 1 && (s.left < s.total_dirt * .05 || this.r() < .5)) return [[s.giant_x, s.giant_y], [s.giant_x + 3, s.giant_y + 3], [s.giant_x, s.giant_y]]
    if (s.foe_on > 0 && this.r() < .6) return [[s.foe_x, s.foe_y]]
    for (let k = 0; k < 40; k++) {
      const horiz = this.r() < .6, a = this.r(), b = this.r(), len = (horiz ? c.w : c.h) * (.35 + .65 * this.r()); let x0, y0, x1, y1
      if (horiz) { y0 = y1 = a * c.h; x0 = b * (c.w - len); x1 = x0 + len; y1 += (this.r() - .5) * 30 } else { x0 = x1 = a * c.w; y0 = b * (c.h - len); y1 = y0 + len; x1 += (this.r() - .5) * 30 }
      let v = 0; const n = Math.ceil(len / 16); for (let q = 0; q <= n; q++) { const x = x0 + (x1 - x0) * q / n, y = y0 + (y1 - y0) * q / n; v += this.tile(x, y) + .7 * this.tile(x + (horiz ? 0 : r), y + (horiz ? r : 0)) + .7 * this.tile(x - (horiz ? 0 : r), y - (horiz ? r : 0)) }
      v /= n + 3; if (s.spot_time > 0 && Math.hypot((x0 + x1) / 2 - s.spot_x, (y0 + y1) / 2 - s.spot_y) < s.spot_r) v *= 1.7
      v -= Math.min(Math.hypot(x0 - this.x, y0 - this.y), Math.hypot(x1 - this.x, y1 - this.y)) * .12; if (!best || v > best.v) best = { v, p: [[x0, y0], [x1, y1]] }
    }
    if (s.left < s.total_dirt * .16 || best.v < 24) { // hunt what is left
      let m = 0, at = null; for (let y = 4; y < c.h; y += 6) for (let x = 4; x < c.w; x += 6) { const v = this.tile(x, y) * (.7 + .6 * this.r()); if (v > m) { m = v; at = [x, y] } } if (at) { const [x, y] = at; return [[x - 26, y - 6], [x + 26, y + 6], [x - 22, y + 10]] } }
    const p = best.p; if (Math.hypot(p[1][0] - this.x, p[1][1] - this.y) < Math.hypot(p[0][0] - this.x, p[0][1] - this.y)) p.reverse(); const back = r * 1.1 * (this.r() < .5 ? 1 : -1), h = Math.abs(p[1][0] - p[0][0]) > Math.abs(p[1][1] - p[0][1]); return [...p, [p[0][0] + (h ? 0 : back), p[0][1] + (h ? back : 0)]]
  }
  stroke() {
    const s = this.s; if (!this.path.length) { this.path = this.aim(); const [x, y] = this.path[0], d = Math.hypot(x - this.x, y - this.y), lift = this.r() < (this.plan.clumsy ? .6 : .25); if (lift || d > 90) { s.in_down = 0; const n = Math.max(3, Math.round(d / 1600 * 60)); for (let i = 1; i <= n; i++) { s.in_x = this.x + (x - this.x) * i / n; s.in_y = this.y + (y - this.y) * i / n; this.tick() } this.x = x; this.y = y; this.path.shift(); if (this.plan.clumsy) this.idle(.2 + .5 * this.r()) } }
    const lead = s.in_retouch > 0 && s.pigment < .06; if (lead) { s.in_down = 0; this.idle(.4); s.pigment = 1 }
    s.in_down = 1; const to = this.path[0]; if (!to) return; const dx = to[0] - this.x, dy = to[1] - this.y, d = Math.hypot(dx, dy), v = this.speed / 60 * (this.plan.clumsy ? .5 + this.r() : 1); if (d <= v) { this.x = to[0]; this.y = to[1]; this.path.shift() } else { this.x += dx / d * v; this.y += dy / d * v }
    s.in_x = this.x + (this.plan.clumsy ? (this.r() - .5) * 24 : 0); s.in_y = this.y + (this.plan.clumsy ? (this.r() - .5) * 24 : 0); this.tick()
    const gold = this.plan.clumsy ? this.r() < .02 && s.load > .3 || s.load >= 1 && this.r() < .03 : s.load > .72 && s.load < .99 || s.load >= 1
    if (gold) { s.in_roll = 1; for (let i = 0; i < 5; i++) this.tick() }
  }
  pickSolvent() { const s = this.s; if (s.has('TRAY') && s.canvas !== 0) return; if (this.plan.clumsy && this.r() < .6) return; const o = ['', 'AMMONIA', 'SPIRITS'][s.top_layer]; s.solvent = o && s.has(o) ? s.top_layer : s.top_layer === 2 && s.has('AMMONIA') ? 1 : 0 }
  shop() {
    const s = this.s; let done = 0
    for (;;) {
      let pick = null
      const line = this.plan.line; for (const { key, board } of upgrades) { const u = id(key); if (board > 2 || s.blocked(u)) continue; const i = line.indexOf(key), c = s.cost(u), score = c * (this.plan.any ? 1 : i < 0 ? 4 : 1 + i * .04); if (!this.plan.any && i < 0 && (RIVALS.includes(key) || TRICK(u))) continue; if (!pick || score < pick.score) pick = { u, score } }
      if (!pick) break; if (!s.buy(pick.u)) break; this.first.buy ??= this.wall; this.bought++; done++; this.lastBuy = this.wall; if (this.plan.slow) break
    }
    if (!this.plan.slow && s.measure(12) <= s.measure(13)) { // The trolley is full: is something worse than what is on offer?
      const line = this.plan.line, rank = k => this.plan.any ? this.r() * 99 : line.indexOf(k) < 0 ? 99 : line.indexOf(k), mine = upgrades.filter(u => TRICK(u.id) && s.arr('ranks', u.id) > 0), want = upgrades.filter(u => TRICK(u.id) && s.blocked(u.id) === 8 && s.lustre >= s.cost(u.id))
      if (!this.plan.any && want.length) { const w = want.sort((a, b) => rank(a.key) - rank(b.key))[0], late = s.act ? 1 : 0; const o = mine.filter(u => !u.deep && (!late || rank(u.key) < 99)).sort((a, b) => s.cost(a.id) - s.cost(b.id))[0]; if (o && rank(w.key) < 99 && w.deep) { s.giveBack(o.id); if (s.buy(w.id)) done++ } }
      else if (want.length && this.r() < .15) { const o = mine[this.r() * mine.length | 0], w = want[this.r() * want.length | 0]; s.giveBack(o.id); s.buy(w.id); done++ }
    }
    if (done) this.idle(Math.min(6, 1.6 + done * .7))
    if (!this.plan.late || s.canvas % 3 === 1) { for (const k of this.plan.pages) while (!s.blocked(id(k))) s.buy(id(k)); for (const u of upgrades) if (u.board === 3 && !s.blocked(id(u.key))) s.buy(id(u.key)) }
    if (s.act >= 1 && s.school < 0 && !this.plan.bare) s.wear(this.plan.school)
    if (s.has('GLASS')) for (const [k, m] of [['SMOULDER', 6], ['POULTICE', 5], ['CREEP', 4], ['WEEP', 3], ['FIZZ', 2]]) if (s.has(k)) { s.mix = m; break }
  }
  staffing() { const s = this.s; if (this.plan.unled) return; for (const p of [9, 0, 6, 3, 5, 4, 2, 7, 1, 8]) { if (s.staff(p, 'awake') && s.staff(p, 'post') !== 1) s.post(p, 1) } }
  // Films: rake until found, then one pull.
  films() {
    const s = this.s, c = s.canvas; if ([10, 11, 13].includes(c) && !s.arr('choice', c) && s.left < s.total_dirt * .3) { this.idle(5); s.choose(this.plan.kept) }
    for (let k = 0; k < 6; k++) {
      let st = s.patch(k, 'state'); if (st === 1 && s.furthest >= 6 && s.left < s.total_dirt * .5) { s.in_rake = 1; s.in_down = 0; s.in_lamp = s.patch(k, 'angle') + .1; this.idle(1.6 + (this.plan.clumsy ? 2 : 0)); s.in_rake = 0; st = s.patch(k, 'state') }
      for (let tries = 0; st === 2 && tries < 40; tries++) {
        const a = s.patch(k, 'angle'), sx = s.patch(k, 'tab_x'), sy = s.patch(k, 'tab_y'), L = s.patch(k, 'to') - s.patch(k, 'front') + 40; s.in_down = 0; s.in_x = sx; s.in_y = sy; for (let i = 0; i < 14; i++) this.tick(); s.in_down = 1; this.tick(); let t = 0; const v = this.plan.clumsy ? 300 + this.r() * 160 : 235
        while (s.pulling === k && t < L * 1.3 + 60) { t += v / 60; s.in_x = sx + Math.cos(a) * t; s.in_y = sy + Math.sin(a) * t; this.tick() } s.in_down = 0; this.tick(); this.x = sx; this.y = sy; this.path = []; st = s.patch(k, 'state')
      }
    }
  }
  loss() { const s = this.s, c = canvases[s.canvas]; let n = 0; for (let y = 2; y < c.h; y += 4) for (let x = 2; x < c.w; x += 4) n += s.cells[K.PLANE + (y * 512 + x) * 4 + 3]; return n }
  async canvas(limit = 3600) {
    const s = this.s, t0 = this.wall, c = s.canvas, st0 = ['hand', 'react', 'house'].map(k => s['stat_' + k]), r0 = this.rounds, e0 = s.total_lustre; let next = this.wall + 5, one = 0; const q0 = s.measure(9)
    while (s.finish < 1 && this.wall - t0 < limit) {
      this.stroke(); if (!one && s.left < s.total_dirt * .99) one = this.wall - t0
      if (this.wall > next) { next = this.wall + (this.plan.slow ? 30 : this.plan.clumsy ? 14 : 7); this.shop(); this.staffing(); this.films(); if (s.left < s.total_dirt * .35 && [14, 15, 16].includes(c)) { const was = s.in_retouch; s.in_retouch = this.loss() > 400 && s.left < s.total_dirt * .2 ? 1 : 0; if (was !== s.in_retouch) this.path = [] } }
      if (this.r() < .02) this.pickSolvent()
    }
    const part = ['hand', 'react', 'house'].map((k, i) => s['stat_' + k] - st0[i]), all = part.reduce((a, b) => a + b, 0) || 1
    this.log.push({ share: part.map(v => v / all), rounds: (this.rounds - r0) / Math.max(1, s.total_lustre - e0), c, title: canvases[c].title, min: (this.wall - t0) / 60, one, q: q0, at: this.wall / 60, lustre: s.lustre, bought: this.bought, left: s.left / s.total_dirt, ranks: [s.rank('WRIST'), s.rank('CATALYST'), s.rank('BISCUITS')] })
    return s.finish >= 1
  }
  async campaign(report, until = 19, from = 0, save) {
    const s = this.s; await this.open(from)
    for (let c = from; c < until; c++) {
      const ok = await this.canvas(); const L = this.log.at(-1); report?.(L, this); if (!ok) return false; if (s.ended) return true
      this.idle(12); if ([4, 9, 14].includes(c)) { L.pages = s.midnightPages(); s.midnight(); if (this.plan.slow) s.restock(); this.shop(); this.first['midnight' + s.nights] = this.wall; this.idle(20) }
      save?.(c + 1, Array.from(s.f.subarray(0, s.savedLength))); await this.open(c + 1)
    }
    return true
  }
}
