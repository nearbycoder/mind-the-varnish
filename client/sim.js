// The only door into the Blood simulation. Fields are read through one
// Float64Array using offsets generated from the Blood source.
import { abi, SIZE, K, upgrades, canvases, portraits, rules } from '../docs/play/js/layout.js'
export { K, upgrades, canvases, portraits, rules }

const G = abi.Game, FIRST_SAVED = 512
export async function loadSim(url) {
  const bytes = await (await fetch(url)).arrayBuffer()
  const { instance } = await WebAssembly.instantiate(bytes, {})
  return new Sim(instance.exports)
}

export class Sim {
  constructor(e) {
    this.e = e; e.__wasm_call_ctors?.()
    const get = n => { const p = e.blood_alloc(n, 16) >>> 0; if (!p) throw Error('out of memory'); return p }
    this.g = get(SIZE * 8); this.s = get(SIZE * 8)
    this.c = get(K.CELL_BYTES); this.q = get(K.GUIDE_BYTES); this.k = get(K.PACK_BYTES)
    this.view(); this.u8.fill(0, this.c, this.c + K.CELL_BYTES); this.u8.fill(0, this.q, this.q + K.GUIDE_BYTES)
    e.game_new(this.g); e.game_new(this.s); this.seen = 0
    for (const [name, [at, n, size]] of Object.entries(G)) {
      if (n === 1 && size === 1) Object.defineProperty(this, name, { get: () => this.f[at], set: v => { this.f[at] = v } })
    }
  }
  view() {
    if (this.buf === this.e.memory.buffer) return
    this.buf = this.e.memory.buffer
    this.f = new Float64Array(this.buf, this.g, SIZE); this.u8 = new Uint8Array(this.buf)
    this.cells = new Uint8Array(this.buf, this.c, K.CELL_BYTES)
    this.guide = new Uint8Array(this.buf, this.q, K.GUIDE_BYTES)
  }
  get surf() { return [this.c, K.CELL_BYTES, this.q, K.GUIDE_BYTES] }
  arr(name, i) { return this.f[G[name][0] + i] }
  setArr(name, i, v) { this.f[G[name][0] + i] = v }
  rec(name, type, i, field) { return this.f[G[name][0] + i * G[name][2] + abi[type][field][0]] }
  staff(i, field) { return this.rec('staff', 'Portrait', i, field) }
  setRec(name, type, i, field, v) { this.f[G[name][0] + i * G[name][2] + abi[type][field][0]] = v }
  setStaff(i, field, v) { this.setRec('staff', 'Portrait', i, field, v) }
  setPatch(i, field, v) { this.setRec('patches', 'Patch', i, field, v) }
  patch(i, field) { return this.rec('patches', 'Patch', i, field) }
  troop(i, field) { return this.rec('troops', 'Troop', i, field) }
  mote(i, field) { return this.rec('motes', 'Mote', i, field) }
  has(key) { return this.arr('ranks', K[key]) > 0 }
  rank(key) { return this.arr('ranks', K[key]) }
  setGuide(px) { this.guide.set(px) }
  open(c) { this.e.game_open(this.g, ...this.surf, c); this.view() }
  step(n) { this.e.game_step(this.g, ...this.surf, n); this.view() }
  buy(id) { return this.e.game_buy(this.g, id) }
  blocked(id) { return this.e.game_blocked(this.g, id) }
  cost(id) { return this.e.game_cost(this.g, id) }
  wear(n) { this.e.game_school(this.g, n) }
  giveBack(id) { this.e.game_give_back(this.g, id) }
  post(p, n) { return this.e.game_post(this.g, p, n) }
  feeling(a, b) { return this.e.game_feeling(this.g, a, b) }
  choose(n) { return this.e.game_choose(this.g, ...this.surf, n) }
  rehang(c) { return this.e.game_rehang(this.g, c) }
  midnight() { return this.e.game_midnight(this.g) }
  restock() { return this.e.game_restock(this.g) }
  midnightPages() { return this.e.game_midnight_pages(this.g) }
  commission(r) { return this.e.game_commission(this.g, ...this.surf, r) }
  leave() { this.e.game_leave(this.g) }
  visit(c) { return this.e.game_visit(this.g, this.s, ...this.surf, c) }
  comeBack() { this.e.game_return(this.g, this.s) }
  measure(n) { return this.e.game_measure(this.g, n) }
  offline(s) { return this.e.game_offline(this.g, s) }
  // What a number would be with one more rank, without buying it.
  preview(id, what) {
    const a = this.measure(what); this.setArr('ranks', id, this.arr('ranks', id) + 1)
    const b = this.measure(what); this.setArr('ranks', id, this.arr('ranks', id) - 1); return [a, b]
  }
  events(fn) {
    const n = this.event_count; let i = Math.max(this.seen, n - K.EVENTS); this.seen = n
    for (; i < n; i++) { const r = f => this.rec('events', 'Event', i % K.EVENTS, f); fn(r('kind'), r('x'), r('y'), r('value')) }
  }
  // Saves: the leading fields of Game, then a small copy of the surface.
  get savedLength() { return G.save_mark[0] }
  exportState() {
    this.e.game_pack(this.c, K.CELL_BYTES, this.k, K.PACK_BYTES); this.view()
    return { fields: Array.from(this.f.subarray(0, this.savedLength)), cells: this.u8.slice(this.k, this.k + K.PACK_BYTES) }
  }
  importFields(fields) {
    const keep = this.f.slice()
    this.e.game_new(this.g); this.view()
    // The first release saved one field fewer. The new one starts at nothing.
    if (!Array.isArray(fields) && !(fields instanceof Float64Array) || fields.length !== this.savedLength && fields.length !== FIRST_SAVED) { this.f.set(keep); return false }
    for (let i = 0; i < fields.length; i++) this.f[i] = Number(fields[i])
    if (!this.e.game_sanitize(this.g)) { this.f.set(keep); return false }
    this.seen = 0; return true
  }
  importCells(bytes) {
    this.u8.set(bytes.subarray(0, K.PACK_BYTES), this.k)
    this.e.game_unpack(this.g, ...this.surf, this.k, K.PACK_BYTES); this.view()
  }
}
