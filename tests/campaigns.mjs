// node tests/campaigns.mjs : all six players, start to finish, four at a
// time. Writes tests/campaigns.json, which builds.test.mjs judges.
import { spawn } from 'node:child_process'
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
const dir = await mkdtemp(join(tmpdir(), 'varnish-')), list = ['clumsy', 'forgetful', 'household', 'mixed', 'chemist', 'hand'], all = [...list], here = new URL('campaign.mjs', import.meta.url).pathname
const one = async () => { for (let p; p = list.shift();) await new Promise(r => spawn(process.execPath, [here, p], { stdio: 'inherit', env: { ...process.env, OUT: join(dir, p + '.json') } }).on('exit', r)) }
await Promise.all([one(), one(), one(), one()])
const out = []; for (const p of all) out.push(JSON.parse(await readFile(join(dir, p + '.json'), 'utf8')))
const r3 = (k, v) => typeof v === 'number' ? +v.toPrecision(4) : v
await writeFile(new URL('campaigns.json', import.meta.url), JSON.stringify(out, r3)); await rm(dir, { recursive: true })
