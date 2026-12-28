// Renders the trailer's sound in step with the picture. It runs the game's
// own Audio class on an offline context: the band plays the real score, and
// every wipe, roll and peel comes from the log written while filming.
//
// node studio/sound.mjs   (after film.mjs) -> studio/out/mix.wav
import { chromium } from 'playwright'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { extname } from 'node:path'
import { CUT, CUES, VOICES, LENGTH } from './cut.mjs'
const root = new URL('../', import.meta.url).pathname, OUT = process.env.FILM_OUT || root + 'studio/out', TAKES = process.env.FILM_TAKES || root + 'studio/voice', MIME = { '.js': 'text/javascript', '.json': 'application/json', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.html': 'text/html' }
const events = []; for (const c of CUT) { const f = `${OUT}/${c.shot}.json`; if (!existsSync(f)) { console.log('no log for', c.shot); continue } for (const [t, ...r] of JSON.parse(readFileSync(f)).log) if (t >= c.from && t < c.from + c.sec) events.push([+(c.at + t - c.from).toFixed(4), ...r]) } events.sort((a, b) => a[0] - b[0])
const b = await chromium.launch({ channel: 'chromium' }), p = await b.newPage(); p.on('pageerror', e => console.log('PAGE', e.message)); p.on('console', m => m.type() === 'error' && console.log(m.text()))
await p.route('http://studio/**', r => { const u = new URL(r.request().url()).pathname; if (u === '/') return r.fulfill({ contentType: 'text/html', body: '<!doctype html>' }); const f = u.startsWith('/audio/') ? root + 'docs/play' + u : u.startsWith('/takes/') ? TAKES + u.slice(6) : root + u.slice(1); try { return r.fulfill({ contentType: MIME[extname(f)] ?? 'text/plain', body: readFileSync(f) }) } catch { console.log('missing', u); return r.fulfill({ status: 404 }) } })
await p.goto('http://studio/')
const out = await p.evaluate(async ({ events, CUES, VOICES, LENGTH }) => {
  const RATE = 48000, ctx = new OfflineAudioContext(2, Math.ceil(LENGTH * RATE), RATE); Object.defineProperty(ctx, 'state', { get: () => 'running' }); window.AudioContext = function () { return ctx }; let seed = 11; Math.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const { Audio } = await import('/client/audio.js'), A = new Audio({ music: .80, fx: .92, voice: 1, mute: false }); await A.start(); for (const n of Object.keys(A.man.fx)) await A.get(n)
  // Voices sit on their own bus at exact times, and the band makes room.
  for (const v of VOICES) { const buf = await ctx.decodeAudioData(await (await fetch(v.file)).arrayBuffer()), s = ctx.createBufferSource(), g = ctx.createGain(), len = (v.to ?? buf.duration) - (v.from ?? 0); s.buffer = buf; const k = v.gain ?? 1; g.gain.setValueAtTime(0, 0); g.gain.setValueAtTime(0, v.at); g.gain.linearRampToValueAtTime(k, v.at + .015); g.gain.setValueAtTime(k, v.at + len - .06); g.gain.linearRampToValueAtTime(0, v.at + len); s.connect(g).connect(v.how === 'hall' ? A.hall : A.voice); s.start(v.at, v.from ?? 0, len + .02); A.duck.gain.setTargetAtTime(.40, Math.max(0, v.at - .12), .08); A.duck.gain.setTargetAtTime(1, v.at + len, .28) }
  let e = 0, cue = 0, last = null; const tick = t => {
    while (cue < CUES.length && CUES[cue].t <= t + 1e-6) { const c = CUES[cue++]; if (c.hush) { A.hush = true; continue } A.hush = false; if (c.act !== undefined) A.act = c.act; if (c.awake) A.awake = c.awake; if (c.beat !== undefined) { A.beat = c.beat; A.next = t + .03 } if (c.energy !== undefined) A.lift = c.energy; if (c.run) A.run(...c.run); if (c.play) A.play(...c.play); if (c.final) { const n = t + .03; for (const [i, m, d, v] of [['bass', 36, 3, .6], ['cello', 48, 4, .5], ['horn', 55, 4, .42], ['violin', 64, 4, .34], ['oboe', 67, 4, .3], ['harpsichord', 60, 2.4, .5], ['harpsichord', 64, 2.4, .42], ['harpsichord', 72, 2.4, .42], ['pizz', 76, 1, .4]]) A.note(i, m, n + Math.abs(m - 36) * .002, d, v) } }
    while (e < events.length && events[e][0] <= t + 1e-6) { const [, k, ...r] = events[e++]; if (k === 'play') A.play(...r); else if (k === 'run') A.run(...r); else if (k === 'frame') last = r[0] }
    if (last) { if (A.lift) A.energy = Math.max(A.energy, A.lift); A.frame(1 / 30, last) }
  }
  for (let i = 0; i < LENGTH * 30 - 1; i++) { const t = i / 30; ctx.suspend(t).then(() => { try { tick(ctx.currentTime) } catch (x) { console.error(x.stack) } ctx.resume() }) }
  const R = await ctx.startRendering(), L = R.getChannelData(0), Q = R.getChannelData(1), pcm = new Int16Array(L.length * 2); for (let i = 0; i < L.length; i++) { pcm[i * 2] = Math.max(-1, Math.min(1, L[i])) * 32767; pcm[i * 2 + 1] = Math.max(-1, Math.min(1, Q[i])) * 32767 }
  const u = new Uint8Array(pcm.buffer); let s = ''; for (let i = 0; i < u.length; i += 32766) s += btoa(String.fromCharCode(...u.subarray(i, i + 32766))); return s
}, { events, CUES, VOICES, LENGTH })
const pcm = Buffer.from(out, 'base64'), h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(48000, 24); h.writeUInt32LE(192000, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40); writeFileSync(OUT + '/mix.wav', Buffer.concat([h, pcm])); console.log('mix', (pcm.length / 192000).toFixed(2) + 's', events.length, 'events'); await b.close()
