// Films the real game one frame at a time: the page is stepped 1/60 s, a
// picture is taken, and so on. Everything the band and the effects were told
// to do is logged beside the frames, so the sound can be rendered in step.
//
// node studio/film.mjs <shot|all> [--stills] [--size 1920x1080]
// node studio/film.mjs page        the screenshots on the landing page
import { chromium } from 'playwright'
import { mkdirSync, writeFileSync, existsSync, readFileSync, rmSync } from 'node:fs'
import { spawn, execFileSync } from 'node:child_process'
import { SHOTS, PAGE } from './shots.mjs'
const args = process.argv.slice(2), want = args[0] ?? 'all', stills = args.includes('--stills'), size = (args[args.indexOf('--size') + 1] ?? '').match(/^(\d+)x(\d+)$/), [W, H] = size ? [+size[1], +size[2]] : [1920, 1080]
const OUT = process.env.FILM_OUT || new URL('./out', import.meta.url).pathname, SAVES = process.env.FILM_SAVES || new URL('./saves', import.meta.url).pathname, port = 4800 + Math.floor(Math.random() * 250)
const server = spawn(process.execPath, [new URL('../tools/serve.mjs', import.meta.url).pathname, port]); await new Promise(r => server.stdout.once('data', r))
const b = await chromium.launch({ channel: 'chromium', args: ['--use-angle=vulkan', '--enable-features=Vulkan', '--ignore-gpu-blocklist', '--enable-gpu', '--force-color-profile=srgb'] })
const sum = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36) }

// Runs in the page before the game does: a clock that only moves when told.
const clock = () => {
  const real = window.setTimeout.bind(window), F = window.FILM = { on: false, t: 0, q: [], log: [], f: 0 }
  window.setTimeout = (f, ms = 0, ...a) => F.on ? (F.q.push({ at: F.t + ms / 1000, f: () => f(...a) }), 0) : real(f, ms, ...a); F.real = real
  let seed = 7; Math.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
}
// Runs in the page once it is up.
const rig = () => {
  const g = window.G, s = g.sim, F = window.FILM; g.film = true; F.on = true; g.noSave = true; g.begun = true; g.set.calm = false
  document.documentElement.classList.add('film'); const st = document.createElement('style'); st.textContent = '.film #hud,.film #layer,.film #hint,.film #speech,.film #boot,.film #title{display:none!important}.film.hud #hud,.film.hud #layer,.film.hud #speech{display:block!important}.film.hud #layer{display:contents!important}*{cursor:none!important}'; document.head.append(st)
  // The name, for the last shot.
  F.name = o => { let n = F.card; if (!n) { n = F.card = document.createElement('div'); n.style.cssText = 'position:fixed;z-index:99;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#ffeabd;font-family:Fell,Georgia,serif;text-shadow:0 .03em .04em #000,0 0 .4em #000,0 0 .9em #000;background:radial-gradient(ellipse at center,#0a0406b8,#0a040600 72%)'; n.innerHTML = '<div style="font-size:9.6vw;line-height:1">Mind the Varnish</div><div style="font-size:2.5vw;font-style:italic;margin-top:1.1vw">They’ve been waiting two hundred years for a wipe.</div><div style="font:500 1.7vw Alegreya,Georgia,serif;margin-top:2.6vw;letter-spacing:.04em">Play free in your browser</div>'; document.body.append(n) } n.style.opacity = o }
  // The band plays later. For now just write down what it was asked for.
  const A = g.audio; A.play = (n, o = {}) => F.log.push([+F.t.toFixed(3), 'play', n, o]); A.run = (...a) => F.log.push([+F.t.toFixed(3), 'run', ...a]); A.start = async () => {}; A.speak = async () => null; A.line = async () => null
  A.frame = (dt, k) => { if (F.f % 2 === 0) F.log.push([+F.t.toFixed(3), 'frame', JSON.parse(JSON.stringify(k, (_, v) => typeof v === 'number' ? +v.toFixed(3) : v))]) }
  g.story.frame = () => { const v = F.voice; if (!v) { g.gal.voice = {}; return } const i = Math.floor((F.t - v.at) * 60); g.gal.voice = { [v.who]: v.env[i] ?? 0 } }; g.story.start = g.story.say = () => {}; g.story.watch = () => {}; g.ui.hint = () => {}
  // A camera laid over the game's own: offsets in metres, eased by the shot.
  const own = g.gal.frameShot.bind(g.gal), st3 = g.stage; g.gal.frameShot = (dt, w, h) => { const keep = g.gal.inset; if (F.cam) g.gal.inset = [0, 0, 0, 0]; if (F.base) { st3.eye.copy(F.base.e); st3.aim.copy(F.base.a) } own(dt, w, h); (F.base ??= { e: st3.eye.clone(), a: st3.aim.clone() }); F.base.e.copy(st3.eye); F.base.a.copy(st3.aim); g.gal.mat && (g.gal.mat.uniforms.uHunt.value = 0, Object.defineProperty(g.gal.mat.uniforms.uSpot.value, 'w', { get: () => 0, set() {}, configurable: true })); const c = F.cam; if (c) { const P = g.gal.at(c.at[0], c.at[1], 0), m = c.m ?? 1, L = (a, b) => a + (b - a) * m; st3.eye.set(L(st3.eye.x, P.x) + (c.dx ?? 0), L(st3.eye.y, P.y) + (c.dy ?? 0), st3.eye.z * (c.k ?? 1)); st3.aim.set(L(st3.aim.x, P.x), L(st3.aim.y, P.y), 0) } g.gal.inset = keep }
  // The hand. Paths are in canvas cells; the swab follows with a wrist's lag.
  F.pt = [s.width * .5, s.height * .5]; F.down = false
  const apply = g.input.apply.bind(g.input); g.input.apply = dt => { apply(dt); s.in_x = F.pt[0]; s.in_y = F.pt[1]; s.in_down = F.down && g.mode === 'play' ? 1 : 0; if (F.roll) { s.in_roll = 1; F.roll = false } if (F.fit) { const t = s.top_layer, own = ['', 'AMMONIA', 'SPIRITS'][t]; s.solvent = own && s.has(own) ? t : 0 } if (F.lamp !== undefined && g.input.rake) s.in_lamp = F.lamp }
  F.step = () => { F.t = ++F.f / 60; const due = F.q.filter(q => q.at <= F.t); F.q = F.q.filter(q => q.at > F.t); for (const q of due) q.f(); g.tick(1 / 60) }
  F.ease = (t, a, b) => { const q = Math.max(0, Math.min(1, (t - a) / (b - a))); return q * q * (3 - 2 * q) }
  // Clean most of a picture off camera, with the same strokes and rules.
  F.tidy = (to, o = {}) => { const K = o.skip, keep = [F.pt, F.down]; let y = 6, dir = 1, x = 0, n = 0, pass = 0, was = s.left, still = 0; while (s.left > s.total_dirt * to && n++ < (K ? 9000 : 60000) && s.finish < 1) { if (n % 600 === 0) { if (was - s.left < s.total_dirt * .004 && ++still > 2) break; was = s.left } x += dir * 11; if (x < 0 || x > s.width) { dir = -dir; y += 15; if (y > s.height) { y = 6 + (pass++ * 5) % 15 } } s.in_x = x; s.in_y = y; s.in_down = K && x > K[0] - 26 && x < K[2] + 26 && y > K[1] - 26 && y < K[3] + 26 ? 0 : 1; if (s.load > .8) s.in_roll = 1; const top = s.top_layer, own = ['', 'AMMONIA', 'SPIRITS'][top]; s.solvent = own && s.has(own) ? top : 0; s.step(1); if (to > 0) s.events(() => {}) } F.tidied = [n, +(s.left / s.total_dirt).toFixed(3)]; [F.pt, F.down] = keep; g.gal.upload(true) }
  // Swing the lamp off camera until the hidden edges have been found.
  F.find = () => { s.in_rake = 1; s.in_down = 0; for (let i = 0; i < 1400; i++) { s.in_lamp = i * .012; s.in_x = s.width / 2; s.in_y = s.height / 2; s.step(1); s.events(() => {}) } g.gal.upload(true); return [0, 1, 2, 3, 4, 5].map(k => s.patch(k, 'state')) }
  // Take hold of one and draw it off: the hand's path from tab to far edge.
  F.pull = k => { const v = f => s.patch(k, f), a = v('angle'), x = v('tab_x'), y = v('tab_y'), L = v('to') - v('front') + 46; return u => [x + Math.cos(a) * L * u, y + Math.sin(a) * L * u] }
  // Along a list of points at a steady hand speed, with rounded corners.
  F.along = (P, u) => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const at = d => { d = Math.max(0, Math.min(L.at(-1), d)); let i = 1; while (i < P.length - 1 && L[i] < d) i++; const q = (d - L[i - 1]) / (L[i] - L[i - 1] || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * q, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * q] }; const d = u * L.at(-1); let x = 0, y = 0; for (let k = -3; k <= 3; k++) { const p = at(d + k * 7); x += p[0] / 7; y += p[1] / 7 } return [x, y] }
}
// How far a mouth is open, sixty times a second, from the recorded line.
const lips = id => { const w = execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-i', `docs/play/audio/voice/${id}.mp3`, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 }), a = new Float32Array(w.buffer.slice(w.byteOffset, w.byteOffset + (w.length & ~3))), e = []; for (let i = 0; i + 800 <= a.length; i += 800) { let q = 0; for (let k = 0; k < 800; k++) q += a[i + k] ** 2; e.push(Math.sqrt(q / 800)) } const top = e.slice().sort((x, y) => y - x)[Math.floor(e.length * .1)]; return e.map(v => +Math.min(1, v / top).toFixed(2)) }
const film = async S => {
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 }); p.on('pageerror', e => console.log(S.name, 'PAGE', e.message)); await p.addInitScript(clock)
  if (S.save) { const body = readFileSync(`${SAVES}/${S.save}.json`, 'utf8').replace(/"t":\d+/, `"t":${Date.now()}`); await p.addInitScript(t => localStorage.setItem('mind-the-varnish', t), sum(body) + '.' + body) }
  await p.goto(`http://127.0.0.1:${port}/play/?q=high${S.save ? '' : '&new'}`); await p.waitForFunction('window.ready', null, { timeout: 60000 }); await p.waitForTimeout(S.settle ?? 2500); await p.evaluate(rig)
  if (S.voice) { const env = lips(S.voice.id); await p.evaluate(v => { FILM.voice = v }, { ...S.voice, env }) }
  await p.evaluate(`window.SHOT=(${S.run})(G,G.sim,FILM);FILM.dur=${S.sec}`)
  if (S.hud) await p.evaluate(S => { document.documentElement.classList.add('hud'); if (S.say) G.ui.speech(...S.say); if (S.trolley !== undefined) { G.ui.tab = S.trolley; G.ui.trolley() } }, { say: S.say, trolley: S.trolley })
  const pre = S.pre ?? 0; for (let i = 0; i < pre * 60; i++) { await p.evaluate(() => { FILM.pre = true; SHOT(FILM.t, 0); FILM.step() }); if (i % 20 === 0) await p.waitForTimeout(8) } await p.evaluate(() => { FILM.pre = false; FILM.t0 = FILM.t; FILM.f0 = FILM.f; FILM.log = [] })
  const dir = `${OUT}/${S.name}`; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true }); const n = Math.round(S.sec * 60), t0 = Date.now(), cdp = await p.context().newCDPSession(p)
  for (let i = 0; i < n; i++) {
    await p.evaluate(() => { SHOT(FILM.t - FILM.t0, FILM.dur); FILM.step() }); if (S.hud || S.one ? i < n - 1 : stills && i % Math.floor(n / 5) !== Math.floor(n / 10)) continue
    const r = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 95, optimizeForSpeed: true }); writeFileSync(`${dir}/${String(i).padStart(4, '0')}.jpg`, Buffer.from(r.data, 'base64'))
  }
  const log = await p.evaluate(() => ({ t0: FILM.t0, log: FILM.log, band: G.band(), act: G.audio.act, left: G.sim.left / G.sim.total_dirt, finish: G.sim.finish })); writeFileSync(`${OUT}/${S.name}.json`, JSON.stringify({ sec: S.sec, awake: log.band, act: log.act ?? 0, log: log.log.map(([t, ...r]) => [+(t - log.t0).toFixed(3), ...r]) })); console.log(S.name, n, 'frames', ((Date.now() - t0) / 1000).toFixed(0) + 's', 'left', log.left.toFixed(3), 'finish', log.finish, 'band', log.band.join(','), 'tidy', await p.evaluate(() => FILM.tidied)); await p.close()
}
try { for (const S of want === 'page' ? PAGE : SHOTS) if (want === 'all' || want === 'page' && (args[1] ?? '--').startsWith('--') || (want === 'page' ? args[1] ?? '' : want).split(',').includes(S.name)) await film(S) } catch (e) { console.log(e.stack) } finally { await b.close(); server.kill() }
