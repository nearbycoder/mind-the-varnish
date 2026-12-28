// Three aprons, three different endings. Reads the finished campaigns that
// tests/campaigns.mjs wrote, and fails if two schools end up the same.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { upgrades, K } from '../client/sim.js'
import { TRICK } from './play.mjs'
const runs = JSON.parse(await readFile(new URL('campaigns.json', import.meta.url), 'utf8')), of = p => runs.find(r => r.plan === p), set = r => new Set(r.owned.map(o => o[0]).filter(k => TRICK(K[k])))
export const overlap = (a, b) => { const A = set(a), B = set(b), both = [...A].filter(k => B.has(k)).length; return both / (A.size + B.size - both) }
const last = (r, i) => { const late = r.log.filter(l => l.c >= 5 && l.c < 18); return late.reduce((a, l) => a + l.share[i], 0) / late.length }

test('six kinds of player all reach the end', () => { for (const p of ['hand', 'chemist', 'household', 'mixed', 'clumsy', 'forgetful']) assert.ok(of(p)?.ended, p) })
test('no two aprons end with the same trolley', () => { for (const [a, b] of [['hand', 'chemist'], ['hand', 'household'], ['chemist', 'household']]) { const v = overlap(of(a), of(b)); console.log(`${a} and ${b} share ${(v * 100).toFixed(0)}% of their tricks`); assert.ok(v < .34, `${a} and ${b}: ${v.toFixed(2)}`) } })
test('each apron cleans in its own way', () => { assert.ok(last(of('hand'), 0) > .75); assert.ok(last(of('chemist'), 1) > .4); assert.ok(last(of('household'), 2) > .3) })
// Not the forgetful player, who leaves everybody on rounds and wears no apron.
test('a good hand is always worth more than waiting', () => { for (const r of runs) if (r.plan !== 'forgetful') for (const l of r.log) assert.ok(l.rounds < .5, `${r.plan} on ${l.title}: rounds bring ${(l.rounds * 100).toFixed(0)}%`) })
test('the campaign is the promised length for everybody', () => { for (const r of runs) assert.ok(r.minutes > 70 && r.minutes < 260, `${r.plan} ${r.minutes.toFixed(0)}`); const t = runs.filter(r => ['hand', 'chemist', 'household'].includes(r.plan)).map(r => r.minutes); assert.ok(Math.max(...t) / Math.min(...t) < 1.5, t.map(x => x.toFixed(0)).join(' ')) })
// What anybody can count on, however badly they shop. `one` is the seconds
// before the first one part in a hundred is off, `min` the whole picture.
test('nobody waits more than two minutes for the first one percent', () => { for (const r of runs) for (const l of r.log) assert.ok(l.one <= 125, `${r.plan} on ${l.title}: ${l.one.toFixed(0)}s`) })
test('no picture takes anybody more than eighteen minutes', () => { for (const r of runs) for (const l of r.log) assert.ok(l.min <= 18, `${r.plan} on ${l.title}: ${l.min.toFixed(1)}`) })
test('forgetting the apron, the pages and the helpers still leaves a good evening', () => { const f = of('forgetful'); assert.ok(f.minutes < 210, `${f.minutes.toFixed(0)}`); assert.ok(f.minutes > of('hand').minutes * 1.25, 'and is still worth putting right') })
