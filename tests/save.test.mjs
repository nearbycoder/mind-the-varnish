// The browser's half of saving: two slots, checksums, and export codes.
import test from 'node:test'
import assert from 'node:assert/strict'
const mem = new Map(); globalThis.localStorage = { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) }; globalThis.matchMedia = () => ({ matches: false })
const S = await import('../client/save.js'), { newSim, Player } = await import('./play.mjs'), { K } = await import('../client/sim.js')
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
