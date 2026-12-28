// node tests/campaign.mjs [plan] [canvases] [seed] : one simulated campaign.
// Writes the finished build to $OUT as JSON when asked, for tests/builds.mjs.
import { readFile, writeFile } from 'node:fs/promises'
import { newSim, Player } from './play.mjs'
import { upgrades } from '../client/sim.js'
const [plan = 'hand', until = '19', seed = '7'] = process.argv.slice(2), sim = await newSim(), p = new Player(sim, plan, +seed), t = Date.now(), pc = v => (v * 100).toFixed(0).padStart(3)
// FROM=5 SNAP=folder picks a campaign up at a canvas an earlier run reached.
const { FROM = 0, SNAP } = process.env; if (+FROM) sim.importFields(JSON.parse(await readFile(`${SNAP}/${plan}-${FROM}.json`)))
const ok = await p.campaign(l => console.log(plan.padEnd(9), String(l.c).padStart(2), l.title.slice(0, 22).padEnd(23), l.min.toFixed(1).padStart(5), 'min, 1% in', l.one.toFixed(0).padStart(3) + 's, at', l.at.toFixed(0).padStart(4), '| hand/react/house', l.share.map(pc).join(' '), 'rounds', pc(l.rounds) + '%', '| bought', String(l.bought).padStart(3), 'lustre', l.lustre.toExponential(1), 'W/C/B', l.ranks.join('/'), l.pages ? '+' + l.pages + 'p' : ''), +until, +FROM, SNAP && ((c, f) => writeFile(`${SNAP}/${plan}-${c}.json`, JSON.stringify(f))))
console.log(plan, ok ? sim.ended ? 'REACHED THE END' : 'got there' : 'STUCK', (p.wall / 60).toFixed(0) + ' min', 'first', Object.entries(p.first).map(([k, v]) => k + ' ' + v.toFixed(0) + 's').join(', '), '| real', ((Date.now() - t) / 1000).toFixed(0) + 's')
if (process.env.OUT) await writeFile(process.env.OUT, JSON.stringify({ plan, seed: +seed, ok, ended: sim.ended, minutes: p.wall / 60, first: p.first, log: p.log, owned: upgrades.filter(u => sim.arr('ranks', u.id) > 0).map(u => [u.key, sim.arr('ranks', u.id)]) }))
if (!ok) process.exitCode = 1
