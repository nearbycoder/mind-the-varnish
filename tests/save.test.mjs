// The browser's half of saving: two slots, checksums, and export codes.
import test from 'node:test'
import assert from 'node:assert/strict'
const mem = new Map(); globalThis.localStorage = { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) }; globalThis.matchMedia = () => ({ matches: false })
const S = await import('../client/save.js'), { newSim, guide, Player } = await import('./play.mjs'), { K } = await import('../client/sim.js')
const s = await newSim(), p = new Player(s, 'hand'); await p.open(0); for (let i = 0; i < 40 * 60 && s.left > s.total_dirt * .6; i++) p.stroke ? p.stroke() : s.step(1)
const rec = S.record(s, { seen: ['p_start'], eggs: [], restocked: false }), KEY = 'mind-the-varnish'
const cells = () => Buffer.from(s.exportState().cells)

test('a night comes back, half-cleaned picture and all', async () => { assert.ok(S.store(rec)); const r = S.fetchSave(), t = await newSim(); assert.ok(t.importFields(r.f)); t.importCells(S.openCells(r.c, K.PACK_BYTES)); assert.equal(t.canvas, s.canvas); assert.ok(Math.abs(t.lustre - s.lustre) < 1e-6 * Math.max(1, s.lustre)); const grime = b => b.filter((_, i) => i % 4 < 3); assert.deepEqual(grime(Buffer.from(t.exportState().cells).subarray(0, 65536)), grime(cells().subarray(0, 65536))); assert.ok(Math.abs(t.left / t.total_dirt - s.left / s.total_dirt) < .02); assert.deepEqual(r.x.seen, ['p_start']) })
test('a save cut off half way falls back to the one before', () => { S.store(rec); S.store({ ...rec, x: { seen: ['later'] } }); mem.set(KEY, mem.get(KEY).slice(0, 900)); assert.deepEqual(S.fetchSave().x.seen, ['p_start']) })
test('two bad slots mean a fresh night, not a crash', () => { for (const junk of ['', 'x', 'abc.{}', '0.null', '{"v":1}']) { mem.set(KEY, junk); mem.set(KEY + '-before', junk); assert.equal(S.fetchSave(), null) } })
test('an export code goes out and comes back', () => { const code = S.toCode(rec); assert.match(code, /^VARNISH1\./); assert.deepEqual(S.fromCode(code), JSON.parse(JSON.stringify(rec))); assert.deepEqual(S.fromCode(code.replace(/(.{70})/g, '$1\n')), JSON.parse(JSON.stringify(rec)), 'line breaks from a mail program do no harm') })
test('a damaged code is refused', () => { const code = S.toCode(rec), at = code.length >> 1; for (const bad of [code.slice(0, -9), code.slice(0, at) + (code[at] === 'A' ? 'B' : 'A') + code.slice(at + 1), 'VARNISH1.zz.AAAA', 'hello', '']) assert.equal(S.fromCode(bad), null) })
test('a picture that is too short is refused', () => { assert.throws(() => S.openCells(rec.c.slice(0, rec.c.length >> 2), K.PACK_BYTES)) })
test('bad settings are ignored', () => { mem.set(KEY + '-settings', '{"music":"loud","calm":true,"nonsense":4}'); const o = S.settings(); assert.equal(o.music, .7); assert.equal(o.calm, true); assert.equal(o.nonsense, undefined); mem.set(KEY + '-settings', 'not json'); assert.equal(S.settings().fx, .85) })

// Two real saves from the first release, written by a real page.
const { readFile } = await import('node:fs/promises'), first = async n => readFile(new URL(`saves/a7b70f1-${n}.txt`, import.meta.url), 'utf8')
for (const [name, c, left] of [['before-midnight', 4, null], ['half-a-bishop', 11, .247]]) test(`a save from the first release still opens: ${name}`, async () => {
  mem.set(KEY, await first(name)); const r = S.fetchSave(), t = await newSim(); assert.equal(r.f.length, t.savedLength - 1); assert.ok(t.importFields(r.f)); t.importCells(S.openCells(r.c, K.PACK_BYTES))
  assert.equal(t.canvas, c); assert.equal(t.soak, 0); assert.equal(t.save_mark, 0); assert.ok(Math.abs(t.lustre - r.f[1]) <= 1e-6 * r.f[1]); if (left) assert.ok(Math.abs(t.left / t.total_dirt - left) < .01, String(t.left / t.total_dirt))
  const again = S.record(t, r.x); assert.equal(again.f.length, t.savedLength); assert.deepEqual(again.f.slice(0, 307), r.f.slice(0, 307)); const u = await newSim(); assert.ok(u.importFields(again.f))
  const was = t.left; t.setGuide(await guide(c)); t.in_down = 1; for (let i = 0; i < 600; i++) { t.in_x = 40 + (i * 7) % (t.width - 80); t.in_y = t.height * (.2 + .6 * (i / 600)); t.step(1) } if (left) assert.ok(t.left < was, 'and can be worked on')
})
test('a save of any other length is refused', async () => { const t = await newSim(), n = t.savedLength; for (const k of [0, 1, n - 2, n + 1]) assert.equal(t.importFields(Array(k).fill(0)), false, String(k)) })
test('loosened grime is saved, and a silly value is not', async () => { const t = await newSim(), f = [...rec.f], u = await newSim(); f[t.savedLength - 1] = 7.5; assert.ok(t.importFields(f)); assert.equal(t.soak, 7.5); for (const v of [-3, 1e9, NaN]) { f[f.length - 1] = v; assert.ok(u.importFields(f)); assert.equal(u.soak, 0) } })
