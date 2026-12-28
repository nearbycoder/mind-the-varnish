// A whole evening in a real page, from an empty save to the credits, with a
// real mouse and keyboard.
//
//   node tests/evening.mjs [--url=…] [--browser=chromium|firefox|webkit]
//     [--channel=chrome] [--size=1280x720] [--speed=4] [--player=hand|forgetful]
//     [--no-apron] [--save=file] [--until=19] [--minutes=240] [--out=file.json]
//
// Without --url it serves docs/ itself. --speed runs the game that many times
// faster than the clock. Past 4 the browser cannot pass the mouse on quickly
// enough and the hand gets slower. --minutes is the real time allowed.
// The forgetful player spends pages two pictures late, never moves a helper and
// buys one thing every half a minute. The page now insists on an apron, so
// --no-apron closes that question from the console, which a player cannot do.
import * as pw from 'playwright'
import { readFileSync, writeFileSync } from 'node:fs'
import { spawn } from 'node:child_process'
const opt = { browser: 'chromium', size: '1280x720', speed: 4, player: 'hand', until: 19, minutes: 240, ...Object.fromEntries(process.argv.slice(2).map(a => { const [, k, v] = /^--([a-z-]+)(?:=(.*))?$/.exec(a) ?? (() => { throw Error('what is ' + a + '?') })(); return [k, v ?? true] })) }
const [w, h] = opt.size.split('x').map(Number), speed = Math.max(1, +opt.speed), slow = opt.player === 'forgetful', KEY = 'mind-the-varnish'
let url = opt.url, server; if (!url) { const port = 4500 + Math.floor(Math.random() * 400); server = spawn(process.execPath, [new URL('../tools/serve.mjs', import.meta.url).pathname, port]); await new Promise(r => server.stdout.once('data', r)); url = `http://127.0.0.1:${port}/play/` }
if (!/\/play\/?(\?|$)/.test(url)) url = url.replace(/\/?$/, '/play/')
const gpu = ['--use-angle=vulkan', '--enable-features=Vulkan', '--ignore-gpu-blocklist', '--enable-gpu']
const b = await pw[opt.browser].launch({ ...(opt.browser === 'chromium' ? { channel: opt.channel ?? 'chromium', args: gpu } : opt.browser === 'firefox' ? { firefoxUserPrefs: { 'webgl.force-enabled': true } } : {}), headless: !opt.show })
const p = await b.newPage({ viewport: { width: w, height: h } }), bad = [], T0 = Date.now(), wait = ms => p.waitForTimeout(ms), say = (...a) => console.log(((Date.now() - T0) / 60000).toFixed(1).padStart(6) + 'm', ...a)
p.on('pageerror', e => { bad.push(e.message); say('PAGE ERROR', e.message) }); p.on('response', r => { if (r.status() >= 400) { bad.push(r.status() + ' ' + r.url()); say('HTTP', r.status(), r.url()) } })
if (opt.save) await p.addInitScript(([k, v]) => { if (!sessionStorage.begun) { sessionStorage.begun = 1; localStorage.setItem(k, v) } }, [KEY, readFileSync(opt.save, 'utf8')])
await p.goto(url); await p.waitForFunction(() => window.G?.mode === 'play' || window.G?.mode === 'done', null, { timeout: 90000 })
await p.evaluate(speed => {
  const s = G.sim, tick = G.tick.bind(G), pace = window.pace = {}, P = 512 * 512 * 4
  const note = () => { if (s.save_mark || G.mode !== 'play') return; const q = pace[s.canvas] ??= { one: null, sec: 0, whole: s.left > s.total_dirt * .99 }; q.sec = s.canvas_time; q.left = s.left / s.total_dirt; if (q.whole && q.one === null && q.left < .99) q.one = s.canvas_time }
  G.tick = dt => { for (let i = 1; i < speed; i++) { G.input.apply(1 / 60); if (G.mode === 'play' && !G.ui.modal()) s.step(1); G.events() } tick(dt); note() }
  const dirt = (x, y, lost) => { if (x < 0 || y < 0 || x >= s.width || y >= s.height) return 0; const i = ((y | 0) * 512 + (x | 0)) * 4, C = s.cells; return lost ? C[P + i + 3] : C[i] + C[i + 1] + C[i + 2] }, R = Math.random
  window.look = () => ({ mode: G.mode, c: s.canvas, t: s.canvas_time, played: s.played, left: s.left / s.total_dirt, load: s.load, title: G.ui.top?.box.querySelector('h2')?.textContent, modal: G.ui.modal(), school: s.school, pages: s.pages, rake: s.furthest >= 6, top: s.top_layer, bottle: s.solvent, foe: s.foe_on > 0 && [s.foe_x, s.foe_y], stars: Array.from({ length: s.stars_on }, (_, k) => [s.arr('star_x', k), s.arr('star_y', k)]), giant: s.canvas === 18 && s.giant_on >= 1 && [s.giant_x, s.giant_y], retouch: G.input.retouch, wcb: [s.rank('WRIST'), s.rank('CATALYST'), s.rank('BISCUITS')].join('/'), meter: document.querySelector('#plaque small').textContent, films: [0, 1, 2, 3, 4, 5].map(k => ({ st: s.patch(k, 'state'), a: s.patch(k, 'angle'), x: s.patch(k, 'tab_x'), y: s.patch(k, 'tab_y'), len: s.patch(k, 'to') - s.patch(k, 'front') })) })
  // The dirtiest band while there is plenty, the dirtiest spot near the end.
  window.aim = lost => { const W = s.width, H = s.height; let best; if (s.left > s.total_dirt * .16 && !lost) for (let k = 0; k < 40; k++) { const flat = R() < .6, L = (flat ? W : H) * (.35 + .65 * R()), a = R(), q = R(), l = flat ? [[q * (W - L), a * H], [q * (W - L) + L, a * H + 12]] : [[a * W, q * (H - L)], [a * W + 12, q * (H - L) + L]]; let v = 0; for (let i = 0; i <= 12; i++) v += dirt(l[0][0] + (l[1][0] - l[0][0]) * i / 12, l[0][1] + (l[1][1] - l[0][1]) * i / 12); if (!best || v > best.v) best = { v, l } } if (best?.v > 288) return best.l; let m = 0, at = [W / 2, H / 2]; for (let y = 3; y < H; y += 5) for (let x = 3; x < W; x += 5) { const v = dirt(x, y, lost) * (.7 + .6 * R()); if (v > m) { m = v; at = [x, y] } } return [[at[0] - 24, at[1] - 5], [at[0] + 24, at[1] + 5], [at[0] - 20, at[1] + 9]] }
  // Where the mouse goes next, in screen pixels, and what has to be pressed first.
  window.plan = was => { const v = look(), t = v.c >= 14 && v.c <= 16 && !v.foe && v.left < (was ? .07 : .045) && losses() > 400; v.path = v.mode === 'play' ? onScreen(v.stars.length ? v.stars : v.foe ? [[v.foe[0] - 10, v.foe[1]], [v.foe[0] + 10, v.foe[1]]] : v.giant && R() < .5 ? [v.giant, [v.giant[0] + 4, v.giant[1] + 4]] : aim(t)) : []; v.lost = t; return v }
  window.losses = () => { let n = 0; for (let y = 2; y < s.height; y += 4) for (let x = 2; x < s.width; x += 4) n += dirt(x, y, 1); return n }
  window.onScreen = l => l.map(([x, y]) => { const q = G.project(x, y); return [Math.max(2, Math.min(innerWidth - 2, q.x)), Math.max(2, Math.min(innerHeight - 2, q.y))] })
}, speed)
const look = () => p.evaluate(() => look()); let at = [w / 2, h / 2]
const move = async (l, stride) => { stride *= Math.max(1, speed * .7); for (const [x, y] of l) { await p.mouse.move(x, y, { steps: Math.max(1, Math.ceil(Math.hypot(x - at[0], y - at[1]) / stride)) }); at = [x, y] } }
const press = async (sel, n = 0) => { const e = p.locator(sel).nth(n); if (!await e.count()) return false; try { await e.click({ timeout: 4000, force: true, noWaitAfter: true }); return true } catch { return false } }
const CAN = '#trolley .price.can:not(:has-text("Swap")):not(:has-text("back"))', tab = async n => { const t = p.locator('#trolley [role=tab]').nth(n); if (await t.isVisible().catch(() => false)) await t.click({ timeout: 4000 }).catch(() => {}); await wait(80) }
const openTrolley = async () => { if (!await p.locator('#trolley').count()) { await p.keyboard.press('t'); await wait(250) } return await p.locator('#trolley').count() }, shut = async () => { if (await p.locator('#trolley').count()) { await p.keyboard.press('t'); await wait(200) } }
const shelf = async n => { await tab(n); for (let i = 0; i < 12 && await press(CAN); i++) await wait(60) }
async function shop(s) {
  if (slow) { if (!await press('#next.can:has-text("Buy for")')) return; if (s.pages > 0 && s.c % 3 === 1 && await openTrolley()) { await shelf(3); await shut() } return }
  for (let i = 0; i < 8 && await press('#next.can:has-text("Buy for")'); i++) await wait(60)
  if (Math.random() < .3 && await openTrolley()) {
    for (const n of [0, 1, 2]) await shelf(n); if (s.pages > 0) await shelf(3)
    await tab(2); for (let i = 0; i < 6 && await press('#trolley .who .seg button:nth-child(2)[aria-pressed=false]:not([disabled])'); i++) await wait(60); await shut()
  }
}
async function films(s) {
  if (s.rake && s.left < .5 && s.films.some(q => q.st === 1)) { await p.keyboard.press('k'); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; await move([[w / 2 + Math.cos(a) * w * .3, h / 2 + Math.sin(a) * h * .35]], 26); await wait(250) } await p.keyboard.press('k') }
  for (const q of (await look()).films) if (q.st === 2) { const L = q.len + 50, l = await p.evaluate(l => onScreen(l), [[q.x, q.y], [q.x + Math.cos(q.a) * L, q.y + Math.sin(q.a) * L]]); await move([l[0]], 26); await wait(120); await p.mouse.down(); await wait(60); await move([[(l[0][0] * 2 + l[1][0]) / 3, (l[0][1] * 2 + l[1][1]) / 3]], 6); await move([l[1]], 7); await p.mouse.up() }
}
let c = -1, next = 0, beat = 0, retouch = false, night = false, finished = false; const rows = [], until = +opt.until, start = (await look()).c
const row = async () => { const q = await p.evaluate(c => pace[c], c); if (!q) return; const s = await look(), r = { picture: c + 1, minutes: +(q.sec / 60).toFixed(1), one: q.one === null ? null : Math.round(q.one), at: +(s.played / 60).toFixed(1), school: s.school, wcb: s.wcb }; rows.push(r); say(`picture ${String(c + 1).padStart(2)}  ${r.minutes.toFixed(1).padStart(5)} game min  first 1% in ${String(r.one ?? '-').padStart(4)}s  total ${r.at.toFixed(1).padStart(6)} min  apron ${['none', 'hand', 'chemist', 'household'][s.school + 1]}  W/C/B ${s.wcb}`) }
say(`${opt.player}${opt['no-apron'] ? ' without an apron' : ''}, ${opt.browser} ${opt.size}, ${speed}x, ${url}`)
while (Date.now() - T0 < +opt.minutes * 60000) {
  const s = await p.evaluate(r => plan(r), retouch)
  if (s.c !== c && s.mode === 'play') { if (c >= 0 && rows.at(-1)?.picture !== c + 1) await row(); c = s.c; next = 0; if (c >= until) { finished = true; break } }
  if (Date.now() - beat > 60000) { beat = Date.now(); say(`   … ${s.mode} picture ${s.c + 1}, ${(s.t / 60).toFixed(1)} min, "${s.meter}"${s.title ? ', ' + s.title : ''}`) }
  if (s.mode === 'credits') { finished = true; say('the credits'); break }
  if (s.mode === 'ending') { if (rows.at(-1)?.picture !== c + 1) await row(); await wait(1500); continue }
  if (s.title) {
    await wait(400); await shut(); if (s.title === 'Clean' && rows.at(-1)?.picture !== c + 1) { await row(); if (c + 1 >= until) { finished = true; break } }
    if (s.title === 'Which apron tonight?') { if (opt['no-apron']) await p.evaluate(() => G.ui.top.close()); else await press('.three button', 0) } else if (s.title === 'Keep which one?') await press('.two button', 0); else { if (/^Midnight/.test(s.title)) night = true; if (!await press('.dlg .act')) await p.keyboard.press('Escape') }
    await wait(700); continue
  }
  if (s.mode !== 'play') { await wait(300); continue }
  if (night) { night = false; await wait(400); if (await openTrolley()) { if (!slow) await shelf(3); await tab(0); await press('#trolley .act:has-text("Restock")'); await wait(200); await shut() } }
  if (await p.locator('#trolley').count()) await shut()
  if (s.played > next) { next = s.played + (slow ? 30 : 7); await shop(s); await films(s) }
  retouch = s.lost; if (retouch !== s.retouch) await p.keyboard.press('b')
  const want = ['', 1, 2][s.top] ?? 0, q = s.path; if (!retouch && want && s.bottle !== want && Math.random() < .2) await p.keyboard.press(String(want + 1))
  await move([q[0]], 60); await p.mouse.down(); await move(q.slice(1), 22); await p.mouse.up(); if (s.load > .7) await p.keyboard.press('r')
}
const total = (await look()).played / 60; await b.close(); server?.kill()
console.log('\npicture  game min  to 1% (s)  total min'); for (const r of rows) console.log(String(r.picture).padStart(7), r.minutes.toFixed(1).padStart(9), String(r.one ?? '-').padStart(10), r.at.toFixed(1).padStart(10))
console.log(`\n${finished ? until < 19 ? `Reached picture ${until}` : start ? `Reached the credits from picture ${start + 1}` : 'Start to credits' : 'STOPPED EARLY'}: ${total.toFixed(0)} game minutes, slowest picture ${Math.max(...rows.map(r => r.minutes))} min, slowest first 1% ${Math.max(...rows.map(r => r.one ?? 0))} s, ${bad.length} page errors, ${((Date.now() - T0) / 60000).toFixed(0)} real minutes`)
if (opt.out) writeFileSync(opt.out, JSON.stringify({ ...opt, url, finished, total, rows, errors: bad }, null, 1))
if (!finished || bad.length) process.exitCode = 1
