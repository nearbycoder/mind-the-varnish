// The rules through the real wasm door: npm test
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { newSim, guide, Player } from './play.mjs'
import { K, canvases, upgrades, portraits } from '../client/sim.js'

const start = async (c = 0, act = 0) => { const s = await newSim(); s.act = act; s.furthest = c; s.setGuide(await guide(c)); s.open(c); s.lustre = 1e12; s.pages = 999; return s }
const give = (s, ...keys) => { for (const k of keys) s.setArr('ranks', K[k], 1) }
const wake = (s, i, post = 1) => { const at = (f, v) => { s.setStaff(i, f, v) }; at('awake', 1); at('post', post) }
// Rub back and forth for a while and report what came off, by whom.
function scrub(s, sec, o = {}) {
  const c = canvases[s.canvas], a = { hand: s.stat_hand, react: s.stat_react, house: s.stat_house, lustre: s.total_lustre, left: s.left }; let x = c.w * .2, d = 1; const y0 = o.y ?? c.h * .5, v = o.v ?? 420
  for (let i = 0; i < sec * 60; i++) { x += d * v / 60; if (x > c.w * .8) d = -1; if (x < c.w * .2) d = 1; s.in_x = x; s.in_y = y0 + (o.amp ?? 40) * Math.sin(i / 23); s.in_down = o.up ? 0 : 1; if (o.roll && s.load > .8) s.in_roll = 1; s.step(1); o.each?.(i) }
  return { hand: s.stat_hand - a.hand, react: s.stat_react - a.react, house: s.stat_house - a.house, lustre: s.total_lustre - a.lustre, gone: a.left - s.left }
}

test('the numbers in the book', () => {
  assert.equal(canvases.length, 19); assert.equal(portraits.length, 10)
  const real = upgrades.filter(u => u.board < 5); assert.ok(real.length >= 80, `${real.length} upgrades`)
  assert.equal(new Set(upgrades.map(u => u.name)).size, upgrades.length); for (const u of upgrades) assert.ok(u.text.length > 12 && u.text.length < 130, u.key)
})

test('a first stroke earns lustre in a second', async () => { const s = await start(); s.lustre = 0; const r = scrub(s, 1); assert.ok(r.lustre > 1); assert.ok(r.gone > 0) })

test('a full swab stops lifting until it is rolled', async () => {
  const s = await start(); s.load = 1; const dull = scrub(s, .5); s.load = 0; const fresh = scrub(s, .5, { y: 120 }); assert.ok(fresh.hand > dull.hand * 3, `${fresh.hand} against ${dull.hand}`)
  s.load = .8; const side = s.side; s.in_roll = 1; s.step(1); assert.equal(s.side, side + 1); assert.ok(s.load < .1); assert.ok(s.stat_sweet > 0)
})

test('a flick rolls the swab by itself', async () => { const s = await start(); scrub(s, .3); s.load = .5; const side = s.side; for (let i = 0; i < 12; i++) { s.in_down = 1; s.in_x = 60 + i * 60; s.step(1) } assert.ok(s.side > side) })

test('lifting the swab for a moment is enough to clean it', async () => { const s = await start(); s.load = 1; s.in_down = 0; for (let i = 0; i < 90; i++) s.step(1); assert.ok(s.load < .05) })

// What each upgrade must visibly do. Everything is measured against the same
// canvas without it.
const PROOF = {
  BUD: s => s.measure(1), WRIST: s => s.measure(0), COTTON: s => s.measure(2), EYE: s => s.measure(8), STREAK: s => s.measure(5), WAD: s => s.measure(1), MASTER: s => s.measure(0), SPIT: s => s.measure(0), CATALYST: s => s.measure(3), ELIXIR: s => s.measure(3), BISCUITS: s => s.measure(4), HEIRLOOM: s => s.measure(4), STOOL: s => s.measure(7), N_LIFT: s => s.measure(0), N_PAY: s => s.measure(6),
  N_FIND: s => { s.setArr('found', 3, 1); return s.measure(0) }, K_FLOWERS: s => s.measure(5), N_WINDOW: s => { s.setArr('done', 2, 1); return s.measure(6) }, N_FIRST: s => s.measure(0),
  GRAIN: s => scrub(s, 3).hand, TWIN: s => scrub(s, 2, { roll: true }).hand, FEATHER: s => scrub(s, 2, { roll: true }).hand, ECHO: s => scrub(s, 3, { roll: true }).hand, BOTH: s => scrub(s, 2, { roll: true }).hand, FLOURISH: s => scrub(s, 5, { roll: true, amp: 5 }).hand, SWEET: s => scrub(s, 4, { roll: true }).hand, FLICK: s => scrub(s, 4, { roll: true }).hand, CRACK: s => scrub(s, 4, { roll: true }).hand, N_ROLL: s => { s.load = .95; return scrub(s, 6).hand },
  VIRTUOSO: s => { let w = 0; s.streak = 2; scrub(s, 1, { roll: true, each: () => { s.streak = s.measure(5) } }); for (let i = K.PLANE; i < K.PLANE + 2048 * 380; i += 4) w += s.cells[i]; return w }, ENCORE: s => { s.streak = 2; return scrub(s, 4, { roll: true }).hand },
  GLIDE: s => { scrub(s, .5); const b = s.stat_hand; s.in_down = 0; for (let i = 0; i < 40; i++) s.step(1); return s.stat_hand - b },
  LOOP: s => { let t = 0; for (let i = 0; i < 70; i++) { const a = i / 60 * 6.283; s.in_x = 200 + 90 * Math.cos(a); s.in_y = 250 + 90 * Math.sin(a); s.in_down = 1; s.step(1); t = s.stat_hand } return t },
  PRESS: s => { s.in_x = 200; s.in_y = 200; s.in_down = 1; for (let i = 0; i < 70; i++) s.step(1); s.load = 0; for (let i = 0; i < 12; i++) { s.in_x += 8; s.step(1) } return s.stat_hand },
  FORGIVE: { act: 1, c: 5, low: true, run: s => { s.cells.fill(0, 0, K.PLANE); s.solvent = 2; give(s, 'SPIRITS'); const a = s.left; scrub(s, 1.5); return s.left - a } },
  SOAK: s => scrub(s, 3).react, FUME: s => { give(s, 'SOAK'); return scrub(s, 4).react }, GLASS: s => { s.mix = s.has('GLASS') ? 1 : 0; return scrub(s, 3).react },
  AMMONIA: { c: 5, run: s => { flat(s, 1); s.solvent = s.has('AMMONIA') ? 1 : 0; return scrub(s, 2).hand } }, SPIRITS: { c: 5, run: s => { flat(s, 2); s.solvent = s.has('SPIRITS') ? 2 : 0; return scrub(s, 2).hand } }, GEL: { c: 5, run: s => { flat(s, 3); s.solvent = s.has('GEL') ? 3 : 0; return scrub(s, 2).hand } },
  TRAY: { c: 5, run: s => { give(s, 'AMMONIA'); flat(s, 1); s.solvent = 0; return scrub(s, 2).hand } },
  ...Object.fromEntries(['FIZZ', 'WEEP', 'CREEP', 'POULTICE', 'SMOULDER'].map((k, i) => [k, { c: 5, run: s => { give(s, 'GLASS'); s.mix = s.has(k) ? i + 2 : 1; const a = scrub(s, 4); s.in_down = 0; for (let q = 0; q < 300; q++) s.step(1); return s.stat_react } }])),
  PIPETTE: mixed, SPREAD: mixed, CHAIN: { c: 5, run: s => { give(s, 'FIZZ'); return mixed(s, 2) } }, DRIP: mixed, THIRD: { c: 5, run: s => { give(s, 'FIZZ'); return mixed(s, 2) } }, HOTPLATE: mixed, VAPOUR: mixed, COLDBATH: s => { mixed(s); let n = 0; for (let i = K.PLANE + 2; i < K.PLANE * 2; i += 4) n += s.cells[i] > 0 ? 1 : 0; return n },
  FLOOD: s => { give(s, 'GLASS'); s.mix = 1; s.left = s.total_dirt * .45; const a = scrub(s, 4, { up: true }); return a.react }, K_ALCHEMIST: mixed,
  LODGING: rounds, PATROL: s => { for (let i = 0; i < 4; i++) wake(s, i, 2); return rounds(s, 2) }, TWOPLACES: s => { wake(s, 4, 1); return rounds(s, 0) },
  LORGNETTE: s => { wake(s, 0); for (let i = 0; i < 90; i++) s.step(1); return s.spot_r }, GILT: s => { wake(s, 1); s.gilt = .999; return scrub(s, 1, { up: true }).house }, LUNGS: s => { wake(s, 2); return scrub(s, 5, { up: true }).house }, COMPANY: crew(3), LADDERS: { c: 5, run: s => { flat(s, 2); return crew(3)(s) } }, LINEN: s => { wake(s, 4); s.load = .97; s.step(3); return s.stat_sweet }, PAWS: crew(6, 20), ORRERY: s => { wake(s, 5); for (let i = 0; i < 30; i++) s.step(1); return s.stars_on },
  GOSSIP: s => { wake(s, 4); return crew(5)(s) }, SPITE: s => { wake(s, 6); return crew(4)(s) }, TRUCE: s => { wake(s, 6); return crew(4)(s) }, OPENHOUSE: s => { wake(s, 4, 0); return scrub(s, 5, { up: true }).house }, FAVOURITE: s => { wake(s, 4, 0); s.post(4, 1); return scrub(s, 5, { up: true }).house }, PARTY: s => { wake(s, 4); s.party = 39.9; return scrub(s, 3, { up: true }).house }, MIMIC: s => { wake(s, 4); return scrub(s, 4).house }, CHAPERONE: s => { wake(s, 0); wake(s, 4); return scrub(s, 6).lustre },
  N_BELL: s => { s.setArr('done', 0, 1); wake(s, 4, 2); return s.offline(86400) }, N_SPARE: s => { s.in_down = 0; s.step(200); return s.streak }, N_CLAP: s => { s.left = 1; s.step(5); s.in_down = 0; for (let i = 0; i < 120; i++) s.step(1); return s.applause },
  N_FINISH: s => { s.left = s.total_dirt * .05; s.step(1); return s.finish }, LASTPASS: s => { s.left = s.total_dirt * .1; const c = canvases[0]; for (let i = 0; i <= 50; i++) { s.in_x = 6 + i * (c.w - 12) / 50; s.in_y = 200; s.in_down = 1; s.step(1) } return s.finish },
  PALETTE: { c: 14, act: 2, low: true, run: s => { s.cells.fill(0, 0, K.PLANE); s.in_retouch = 1; s.pigment = 1; scrub(s, 1.4, { amp: 120 }); return 1 - s.pigment } },
  K_BISHOP: s => { s.load = .5; s.in_roll = 1; s.step(1); return s.stat_sweet }, K_HUNT: s => { s.fox_timer = .1; for (let i = 0; i < 30; i++) s.step(1); return s.fox_on }
}
function mixed(s, m = 1) { give(s, 'GLASS'); s.mix = m; scrub(s, 4); s.in_down = 0; for (let q = 0; q < 240; q++) s.step(1); return s.stat_react }
function rounds(s, who = 4) { s.setArr('done', 0, 1); s.setArr('done', 1, 1); if (who > 2) wake(s, who, 2); const a = s.lustre; for (let i = 0; i < 1200; i++) s.step(1); return s.lustre - a }
function crew(i, sec = 8) { return s => { wake(s, i); return scrub(s, sec, { up: true }).house } }
function flat(s, layer) { for (let i = 0; i < K.PLANE; i += 4) for (let l = 0; l < 4; l++) s.cells[i + l] = l === layer ? 230 : 0; const g = s.guide; for (let i = 2; i < g.length; i += 4) g[i] = 0 }
// Films, retouching pulls, visits and the notebook's shop rules have tests of
// their own further down.
const ELSEWHERE = ['NAILS', 'SOUVENIR', 'N_BAG', 'N_LIST', 'N_TWOSCHOOLS', 'N_LENS', 'K_SISTERS', 'K_POET']

for (const u of upgrades.filter(u => !ELSEWHERE.includes(u.key))) test(`${u.name} does what it says`, async () => {
  const p = PROOF[u.key]; assert.ok(p, `no proof for ${u.key}`); const run = p.run ?? p, one = async on => { const s = await start(p.c ?? 0, p.act ?? 0); if (on) { s.setArr('ranks', u.id, 1); s.preview(u.id, 0) ; s.e.game_school(s.g, -1); s.radius = s.measure(1); if (u.key === 'GRAIN') s.grain = 1.7 } return run(s) }
  const [without, withIt] = await Promise.all([one(false), one(true)]); p.low ? assert.ok(withIt < without * .8, `${withIt} should be below ${without}`) : assert.ok(withIt > without * 1.02 + 1e-9, `${withIt} should beat ${without}`)
})

// --- films ---------------------------------------------------------------
async function pull(s, k, speed) {
  s.in_rake = 1; s.in_down = 0; s.in_lamp = s.patch(k, 'angle') + .1; for (let i = 0; i < 160 && s.patch(k, 'state') < 2; i++) s.step(1); s.in_rake = 0; const a = s.patch(k, 'angle'), x = s.patch(k, 'tab_x'), y = s.patch(k, 'tab_y'); s.in_x = x; s.in_y = y; for (let i = 0; i < 14; i++) s.step(1); s.in_down = 1; s.step(1)
  let t = 0; for (let i = 0; i < 900 && s.pulling === k; i++) { t += speed / 60; s.in_x = x + Math.cos(a) * t; s.in_y = y + Math.sin(a) * t; s.step(1) } s.in_down = 0; s.step(1); return s.patch(k, 'state')
}
const first = s => { for (let k = 0; k < 6; k++) if (s.patch(k, 'state') === 1) return k; return -1 }
const bareTop = s => { for (let i = 0; i < K.PLANE; i += 4) s.cells[i] = s.cells[i + 1] = s.cells[i + 2] = 0; s.left = s.total_dirt * .3 }

test('raking light finds a film and one steady pull takes it off', async () => { const s = await start(7, 1); bareTop(s); const k = first(s); assert.ok(k >= 0); assert.equal(await pull(s, k, 230), 4) })
test('a yank tears it, and the rest can still be pulled', async () => { const s = await start(7, 1); bareTop(s); const k = first(s); assert.notEqual(await pull(s, k, 1500), 4); let st = 0; for (let i = 0; i < 8 && st !== 4; i++) st = await pull(s, k, 200); assert.equal(st, 4) })
test('Long Fingernails stands a harder pull', async () => { const far = async on => { const s = await start(7, 1); bareTop(s); if (on) give(s, 'NAILS'); const k = first(s); let best = 0; for (const v of [300, 380, 460, 540, 640, 760]) { const q = await start(7, 1); bareTop(q); if (on) give(q, 'NAILS'); if (await pull(q, k, v) === 4) best = v } return best }; assert.ok(await far(true) > await far(false)) })
test('Souvenir Roll cleans a road', async () => { const run = async on => { const s = await start(7, 1); s.setArr('ranks', K.WRIST, 24); if (on) give(s, 'SOUVENIR'); s.left = s.total_dirt * .4; const k = first(s); assert.equal(await pull(s, k, 230), 4); const b = s.stat_hand; for (let i = 0; i < 200; i++) s.step(1); return s.stat_hand - b }; assert.ok(await run(true) > await run(false) + 5) })

// --- pictures under pictures ----------------------------------------------
for (const [c, a, b] of [[10, 'K_FLOWERS', 'K_ALCHEMIST'], [11, 'K_BISHOP', 'K_SISTERS'], [13, 'K_HUNT', 'K_POET']]) test(`${canvases[c].title}: you keep one of the two`, async () => {
  for (const pick of [1, 2]) {
    const s = await start(c, 2); assert.equal(s.choose(pick), 1); bareTop(s); if (pick === 2) for (let k = 0; k < 3; k++) assert.equal(await pull(s, k, 220), 4, `strip ${k}`); s.left = 0; for (let i = 0; i < 160; i++) s.step(1)
    assert.equal(s.arr('done', c), 1); assert.equal(s.has(a), pick === 1); assert.equal(s.has(b), pick === 2); assert.equal(s.arr('found', c), pick === 2 ? 1 : 0)
    assert.equal(s.rehang(c), 1); assert.equal(s.has(a), pick === 2); assert.equal(s.has(b), pick === 1); if (c !== 10) assert.equal(s.staff(c === 11 ? 7 : 8, 'awake'), pick === 1 ? 1 : 0)
  }
})

// --- the notebook ----------------------------------------------------------
test('Packed Bag, Standing Order, Second Apron and Stronger Tube', async () => {
  const s = await start(5, 2); assert.equal(s.buy(K.N_BAG), 1); for (const k of ['AMMONIA', 'SPIRITS', 'TRAY']) assert.ok(s.has(k)); s.buy(K.N_LIST); const w = s.rank('WRIST'); for (let i = 0; i < 400; i++) s.step(1); assert.ok(s.rank('WRIST') > w)
  s.wear(0); assert.equal(s.blocked(K.PARTY), 6); s.buy(K.N_TWOSCHOOLS); for (const k of ['PARTY', 'FAVOURITE', 'ELIXIR']) assert.equal(s.buy(K[k]), 1, k + s.blocked(K[k])); assert.equal(s.blocked(K.MIMIC), 6)
  const lens = async on => { const q = await start(10, 2); if (on) give(q, 'N_LENS'); q.in_lens = 1; q.in_x = 200; q.in_y = 200; q.step(3); return q.lens_r }; assert.ok(await lens(true) >= await lens(false))
})

// --- saves -------------------------------------------------------------------
test('a save survives the round trip and carries on', async () => {
  const p = new Player(await start(), 'hand'); p.x = p.y = 200; const s = p.s; s.lustre = 500; for (let i = 0; i < 1500; i++) p.stroke(); s.buy(K.WRIST); const { fields, cells } = s.exportState(), left = s.left / s.total_dirt
  const q = await newSim(); assert.equal(q.importFields(JSON.parse(JSON.stringify(fields))), true); q.setGuide(await guide(0)); q.importCells(cells)
  assert.equal(q.rank('WRIST'), 1); assert.ok(Math.abs(q.lustre - s.lustre) < 1e-6); assert.ok(Math.abs(q.left / q.total_dirt - left) < .02, `${q.left / q.total_dirt} against ${left}`); const a = q.left; q.lustre = 0; scrub(q, 2); assert.ok(q.left < a && q.lustre > 0)
})
test('bad saves are refused and leave the game alone', async () => {
  const s = await start(); s.lustre = 77; for (const bad of [null, {}, [], [1, 2, 3], 'x', Array(s.savedLength).fill(NaN), Array(s.savedLength + 1).fill(0)]) { assert.equal(s.importFields(bad), false); assert.equal(s.lustre, 77) }
  const junk = Array.from({ length: s.savedLength }, (_, i) => i ? (Math.sin(i * 77) * 1e9) : 1); assert.equal(s.importFields(junk), true); s.setGuide(await guide(s.canvas)); s.importCells(new Uint8Array(K.PACK_BYTES).map((_, i) => i * 37)); for (let i = 0; i < 200; i++) { s.in_x = i * 2; s.in_y = 100; s.in_down = 1; s.step(1) } for (const k of ['lustre', 'left', 'streak', 'load', 'x', 'y']) assert.ok(Number.isFinite(s[k]) && s[k] >= 0, k)
})

// A browser playthrough once stuck here: a spotless picture, hazed all over by
// the strong bottle, owed 11% for ever.
test('haze from the wrong bottle never stops a picture from finishing', async () => {
  const s = await start(2, 0); s.setArr('ranks', K.SPIRITS, 1); s.solvent = 2; const P = 512 * 512 * 4, c = s.cells
  for (let y = 0; y < s.height; y++) for (let x = 0; x < s.width; x++) { const i = (y * 512 + x) * 4; c[i] = c[i + 1] = c[i + 2] = c[i + 3] = 0; c[P + i + 1] = 110; c[P + i + 3] = 0 }
  for (let k = 0; k < 6; k++) s.setPatch(k, 'state', 0); s.left = 110 * s.width * s.height; assert.ok(s.left > s.total_dirt * .1)
  for (let i = 0; i < 400 && s.finish < 1; i++) { s.in_down = 1; s.in_x = 100 + i % 300; s.in_y = 200; s.step(1) } assert.equal(s.finish, 1)
})

// --- commissions and visits ------------------------------------------------
test('all eight commissions open, end in a medal and give your things back', async () => {
  for (let r = 1; r <= 8; r++) {
    const s = await start(18, 3); s.ended = 1; for (const k of ['WRIST', 'BUD']) s.setArr('ranks', K[k], 8); s.furthest = 18; for (let c = 0; c < 19; c++) s.setArr('done', c, 1); s.setGuide(await guide(+s.e.game_commission_canvas?.(r) || [0, 6, 3, 12, 1, 4, 0, 7, 9][r])); assert.equal(s.commission(r), 1); assert.equal(s.rule, r); if (r === 4) assert.equal(s.rank('WRIST'), 0)
    s.left = 0; for (let k = 0; k < 6; k++) s.setPatch(k, 'state', 0); for (let i = 0; i < 160; i++) s.step(1); assert.equal(s.arr('medals', r - 1), 1, `rule ${r}`); s.leave(); assert.equal(s.rank('WRIST'), 8)
  }
})
test('a finished canvas can be taken down to look for Augusta, then put back', async () => {
  const s = await start(7, 1); s.setArr('done', 0, 1); s.left = 123456; const lustre = s.lustre; const keep = s.exportState(); s.setGuide(await guide(0)); assert.equal(s.visit(0), 1); let k = 5; assert.equal(s.patch(k, 'state'), 1); assert.equal(await pull(s, k, 220), 4); assert.equal(s.arr('found', 0), 1); s.comeBack(); assert.equal(s.canvas, 7); assert.equal(s.left, 123456); assert.ok(s.lustre >= lustre); assert.ok(keep)
})

test('the sky only ends one way: both swabs on the same spot', async () => {
  const s = await start(18, 3); give(s, 'LASTPASS'); s.left = s.total_dirt * .04; s.canvas_time = 20; const c = canvases[18]; for (let i = 0; i < 180; i++) { s.in_x = 6 + (i % 50) * (c.w - 12) / 50; s.in_y = 20; s.in_down = i % 50 ? 1 : 0; s.step(1) } assert.equal(s.finish, 0); assert.equal(s.ended, 0)
  for (let i = 0; i < 400 && !s.ended; i++) { s.left = s.total_dirt * .03; s.in_x = s.giant_x; s.in_y = s.giant_y; s.in_down = 1; s.step(1) } assert.equal(s.ended, 1)
})
test('a hand that can only tap still finishes the sky', async () => {
  const s = await start(18, 3); give(s, 'LASTPASS'); s.canvas_time = 20; let n = 0
  for (; n < 60 * 60 && !s.ended; n++) { s.left = s.total_dirt * .03; const on = n % 40 < 6; s.in_x = s.giant_x + (on ? 12 * Math.sin(n) : 160); s.in_y = s.giant_y + (on ? 12 * Math.cos(n * 1.7) : 90); s.in_down = on ? 1 : 0; s.step(1) }
  assert.equal(s.ended, 1, 'six frames down, thirty-four up, for a minute')
})

// Nobody is left scrubbing at a wall.
const until = (s, clean, most, o = {}) => { const t0 = s.canvas_time; while (s.left > s.total_dirt * (1 - clean) && s.canvas_time - t0 < most) scrub(s, 5, { v: 520, amp: 180, ...o }); return s.canvas_time - t0 }
test('a trolley far weaker than anybody’s still gets started on every picture', async () => { for (let c = 5; c < 19; c++) { const s = await start(c, c > 14 ? 3 : c > 9 ? 2 : 1); s.setArr('ranks', K.WRIST, 2 + c); give(s, 'AMMONIA', 'SPIRITS', 'GEL', 'TRAY'); s.lustre = 0; const t = until(s, .01, 220); assert.ok(t <= 170, `${canvases[c].title}: ${t.toFixed(0)}s`) } })
test('grime only loosens under a working swab', async () => { const s = await start(12, 2); for (let i = 0; i < 200 * 60; i++) s.step(1); assert.equal(s.soak, 0); scrub(s, 20); assert.ok(s.soak > .5) })
test('a strong trolley never meets the loosening', async () => { const s = await start(12, 2); for (const k of ['WRIST', 'SPIT']) s.setArr('ranks', K[k], 40); give(s, 'AMMONIA', 'SPIRITS', 'TRAY'); s.wear(0); scrub(s, 60, { v: 520, amp: 200 }); assert.equal(s.soak, 0) })
test('a new picture starts firm, and a commission never loosens', async () => { const s = await start(12, 2); s.canvas_time = 100; scrub(s, 20); assert.ok(s.soak > 0); s.setGuide(await guide(13)); s.open(13); assert.equal(s.soak, 0); const t = await start(18, 3); t.ended = 1; t.setGuide(await guide(0)); assert.ok(t.commission(1)); t.canvas_time = 300; scrub(t, 10); assert.equal(t.soak, 0) })
test('loosening does not flatter the numbers on the trolley', async () => { const s = await start(12, 2), a = s.measure(0), q = s.measure(9); s.soak = 3; assert.equal(s.measure(0), a); assert.ok(Math.abs(s.measure(9) / q - 8) < 1e-6) })
