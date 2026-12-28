// Sound: a small live band, effects cut from recorded strips, loops that
// follow the hand, and voices. Nothing plays until the first gesture.
import { THEMES, ROOMS, BAND } from './score.js'
const base = new URL('../audio/', import.meta.url), clamp = (x, a, b) => Math.max(a, Math.min(b, x))
export class Audio {
  constructor(set) { this.set = set; this.buf = new Map(); this.loops = {}; this.awake = []; this.act = 0; this.energy = 0; this.t = 0; this.lines = new Map(); this.level = 0; this.man = null }
  async start() {
    if (this.ctx) { this.resume(); return } const A = window.AudioContext || window.webkitAudioContext; if (!A) return
    const c = this.ctx = new A({ latencyHint: 'interactive' }); const g = v => { const n = c.createGain(); n.gain.value = v; return n }
    this.master = g(1); const lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 6; lim.attack.value = .004; lim.release.value = .2; this.master.connect(lim).connect(c.destination)
    this.music = g(0); this.fx = g(0); this.voice = g(0); this.duck = g(1); this.music.connect(this.duck).connect(this.master); this.fx.connect(this.master); this.voice.connect(this.master); this.volumes(true)
    // A stone gallery, made from decaying noise.
    const L = c.sampleRate * 2.4 | 0, ir = c.createBuffer(2, L, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let lp = 0; for (let i = 0; i < L; i++) { const t = i / L; lp += ((Math.random() * 2 - 1) - lp) * (.55 - .45 * t); d[i] = lp * Math.pow(1 - t, 3.2) * (i < 300 ? i / 300 : 1) } }
    this.rev = c.createConvolver(); this.rev.buffer = ir; this.revIn = g(1); const rl = g(.9); this.revIn.connect(this.rev).connect(rl).connect(this.duck); this.fxRev = g(.18); this.fxRev.connect(this.rev)
    // The intercom: a small tin speaker.
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 380; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3100; const pk = c.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 1500; pk.gain.value = 5; const sh = c.createWaveShaper(); sh.curve = Float32Array.from({ length: 257 }, (_, i) => Math.tanh((i - 128) / 128 * 1.7) * .8); this.tin = hp; hp.connect(lp).connect(pk).connect(sh).connect(this.voice)
    this.hall = g(1); this.hall.connect(this.voice); const hs = g(.16); this.hall.connect(hs).connect(this.rev)
    this.meter = c.createAnalyser(); this.meter.fftSize = 512; this.md = new Float32Array(512)
    c.onstatechange = () => { if (c.state === 'interrupted') this.wasCut = true }
    this.man = await (await fetch(new URL('sounds.json', base))).json(); const need = ['wipe', 'squeak', 'roll', 'buy', ...Object.keys(this.man.band)]; await Promise.all(need.map(n => this.get(n))); this.ready = true; this.next = c.currentTime + .4; this.beat = 0
    for (const n of Object.keys(this.man.fx)) this.get(n)
  }
  resume() { if (this.ctx && this.ctx.state !== 'running') this.ctx.resume().catch(() => {}) }
  suspend() { this.ctx?.suspend().catch(() => {}) }
  volumes(now) { if (!this.ctx) return; const s = this.set, t = this.ctx.currentTime, m = s.mute ? 0 : 1; for (const [n, v] of [[this.music, s.music * .8], [this.fx, s.fx], [this.voice, s.voice * 1.15]]) now ? n.gain.value = v * v * m : n.gain.setTargetAtTime(v * v * m, t, .05) }
  async get(n) { if (!this.buf.has(n)) this.buf.set(n, (async () => { try { const f = this.man.fx[n]?.f ?? this.man.band[n].f; const b = await this.ctx.decodeAudioData(await (await fetch(new URL(f, base))).arrayBuffer()); this.buf.set(n, b); return b } catch { this.buf.delete(n); return null } })()); return this.buf.get(n) }
  // One-shots. Strips hold several takes; a different one each time.
  play(n, o = {}) {
    if (!this.ready || this.set.mute) return; const b = this.buf.get(n), m = this.man.fx[n]; if (!b || b instanceof Promise || !m) return; const c = this.ctx, cuts = m.cuts ?? [[0, b.duration]]; this.lastCut ??= {}; let i = Math.random() * cuts.length | 0; if (cuts.length > 1 && i === this.lastCut[n]) i = (i + 1) % cuts.length; this.lastCut[n] = i
    const s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = b; s.playbackRate.value = (o.rate ?? 1) * (.96 + Math.random() * .08); g.gain.value = o.v ?? 1; p.pan.value = clamp(o.pan ?? 0, -.8, .8); s.connect(g).connect(p); p.connect(this.fx); p.connect(this.fxRev); s.start(c.currentTime + (o.at ?? 0), cuts[i][0], cuts[i][1])
  }
  loop(n, v, rate = 1, slow = .06) {
    if (!this.ready) return; let L = this.loops[n]; if (!L) { if (v < .004) return; const b = this.buf.get(n), m = this.man.fx[n]; if (!b || b instanceof Promise) return; const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.loop = true; s.loopStart = m.loop[0]; s.loopEnd = m.loop[1]; g.gain.value = 0; s.connect(g); g.connect(this.fx); if (['peel', 'giant', 'march'].includes(n)) g.connect(this.fxRev); s.start(0, m.loop[0] + Math.random() * (m.loop[1] - m.loop[0])); L = this.loops[n] = { s, g } }
    const t = this.ctx.currentTime; L.g.gain.setTargetAtTime(v, t, slow); L.s.playbackRate.setTargetAtTime(rate, t, .08); if (v < .004) { L.idle = (L.idle ?? 0) + 1; if (L.idle > 400) { L.s.stop(); delete this.loops[n] } } else L.idle = 0
  }
  // --- band -------------------------------------------------------------
  note(inst, m, t, len, v, pan = 0) {
    const b = this.buf.get(inst), I = this.man.band[inst]; if (!b || b instanceof Promise) return; let k = I.keys[0]; for (const q of I.keys) if (Math.abs(q[0] - m) < Math.abs(k[0] - m)) k = q
    const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = b; const rate = 2 ** ((m - k[0]) / 12 + (this.bend ?? 0) / 12); s.playbackRate.value = rate; const a = I.soft ? .07 : .004, r = I.soft ? .22 : .12, max = (k[2] - .06) / rate, d = Math.min(len, max)
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * I.v, t + a); g.gain.setValueAtTime(v * I.v, t + Math.max(a, d - r)); g.gain.linearRampToValueAtTime(0, t + d + (I.soft ? .1 : .2)); p.pan.value = pan; s.connect(g).connect(p); p.connect(this.music); const w = c.createGain(); w.gain.value = I.wet ?? .35; p.connect(w).connect(this.revIn); s.start(t, k[1], k[2]); s.stop(t + d + .3)
  }
  get room() { return ROOMS[this.act] }
  chord() { const T = THEMES[this.room.t], b = Math.floor((this.beat ?? 0) / 3) % 16; return T.chords[b].map(n => n + this.room.up) }
  // A little run up the present chord: gold rolls, stars, whole peels.
  run(n = 4, inst = 'celesta', v = .5, up = 12) { if (!this.ready) return; const c = this.chord().slice(1), t = this.ctx.currentTime; for (let i = 0; i < n; i++) this.note(inst, c[i % c.length] + up + 12 * Math.floor(i / c.length), t + .01 + i * .065, .9, v * (.7 + .3 * i / n), (i / n - .5) * .5) }
  schedule() {
    const c = this.ctx; if (this.hush) { this.next = Math.max(this.next, c.currentTime + .3); return } if (this.next < c.currentTime - .5) this.next = c.currentTime + .1
    while (this.next < c.currentTime + .35) { const spb = 60 / this.room.bpm / (this.slowly ?? 1); this.half(this.beat, this.next, spb); this.beat += .5; this.next += spb / 2 }
  }
  // Half a beat of music for everyone in the room.
  half(beat, t, spb) {
    const R = this.room, T = THEMES[R.t], loop = beat % 48, pass = Math.floor(beat / 48), bar = Math.floor(loop / 3), pos = loop % 3, ch = T.chords[bar].map(n => n + R.up), has = i => this.awake.includes(i), hum = () => (Math.random() - .5) * .012, whole = pos % 1 === 0, E = this.energy
    const singers = [0, 2, 6, 7, 8, 9].filter(has), lead = singers.length ? singers[pass % singers.length] : -1, second = singers.length > 2 ? singers[(pass + 2) % singers.length] : -1, rest = pass % 4 === 3 && singers.length < 3
    // Harpsichord keeps the clock: chords broken upward, busier as you work.
    if (whole) { if (pos === 0) { this.note('harpsichord', ch[0] + 12, t + hum(), spb * 2.6, .5, -.2); this.note('bass', ch[0] + (ch[0] < 40 ? 0 : 0), t, spb * 1.5, .62, .05) } else this.note('harpsichord', ch[pos], t + hum(), spb * 1.4, .34 + E * .1, -.2), pos === 2 && this.note('harpsichord', ch[3], t + .02 + hum(), spb, .26, -.15) } else if (E > .25 || pass % 2) this.note('harpsichord', ch[1 + Math.floor(pos + bar) % 3] + (E > .6 ? 12 : 0), t + hum(), spb * .8, .16 + E * .22, -.2)
    const sing = (tune, inst, up, v, pan) => { for (const [at, n, d] of tune) if (at >= loop - .001 && at < loop + .499) this.note(inst, n + R.up + up, t + (at - loop) * spb + hum() + .01, d * spb * 1.02, v, pan) }
    if (!rest) { if (lead < 0) { if (pass % 3 !== 2) sing(T.tune, 'harpsichord', 0, .5, -.1) } else { const i = BAND[lead]; sing(T.tune, i, i === 'flute' ? 12 : i === 'cello' || i === 'horn' ? -12 : 0, .62, [.25, 0, .35, 0, 0, 0, -.35, .3, -.25, .1][lead]) } }
    if (second >= 0 && second !== lead) { const i = BAND[second]; sing(T.answer, i, i === 'flute' ? 12 : i === 'cello' || i === 'horn' ? -12 : 0, .36, -.3) }
    if (has(1) && whole && pos !== 1) this.note('bassoon', ch[0] + 12 + (pos === 2 ? 7 : 0) - (ch[0] + 12 > 52 ? 12 : 0), t + hum(), spb * .7, .42, .3)
    if (has(4) && (pos === 1 || pos === 2)) { this.note('pizz', ch[pos + 1] + 12, t + hum(), .6, .42, .35); if (E > .5) this.note('pizz', ch[1] + 12, t + spb * .5, .5, .26, .35) }
    if (has(5) && bar % 2 === 1 && !whole) this.note('celesta', ch[1 + (Math.floor(pos) % 3)] + 24, t + hum(), 1.2, .25, -.4)
    if (has(3) && (this.act === 0 || E > .3)) { const hit = pos === 0 ? .5 : pos === 2 ? .3 : pos === 2.5 ? .24 : 0; if (hit) this.note('drum', 60, t + hum(), .3, hit * (.5 + E * .5), .15) }
    if (has(0) && lead !== 0 && pos === 0) this.note('cello', ch[1] - (ch[1] > 60 ? 12 : 0), t, spb * 2.9, .3, .25); if (has(9) && lead !== 9 && pos === 0 && bar % 2 === 0) this.note('horn', ch[2] - 12, t, spb * 5.6, .28, .1)
    if (has(7) && lead !== 7 && pos === 0) { this.note('violin', ch[3] + 12, t, spb * 1.45, .22, .4); this.note('violin', ch[2] + 12, t + spb * 1.5, spb * 1.4, .22, -.4) }
  }
  // --- voices --------------------------------------------------------------
  async line(id) { if (!this.ctx || !this.man) return null; if (!this.lines.has(id)) this.lines.set(id, (async () => { try { const r = await fetch(new URL(`voice/${id}.mp3`, base)); if (!r.ok) return null; return await this.ctx.decodeAudioData(await r.arrayBuffer()) } catch { return null } })()); return this.lines.get(id) }
  async speak(id, how, started) {
    const b = await this.line(id); if (!b || !this.ctx || this.ctx.state !== 'running') return null; const c = this.ctx, s = c.createBufferSource(); s.buffer = b; this.said?.stop?.(); this.said = s; s.connect(this.meter); const t = c.currentTime + (how === 'tin' ? .16 : .02)
    if (how === 'tin') { this.play('intercom', { v: .35 }); s.connect(this.tin) } else if (how === 'near') s.connect(this.voice); else s.connect(this.hall)
    this.duck.gain.setTargetAtTime(.42, c.currentTime, .12); s.start(t); started?.(b.duration); return new Promise(r => { s.onended = () => { if (this.said === s) { this.said = null; this.duck.gain.setTargetAtTime(1, c.currentTime, .4) } r(b.duration) } })
  }
  hushVoice() { try { this.said?.stop() } catch {} }
  loud() { if (!this.said || !this.meter) return 0; this.meter.getFloatTimeDomainData(this.md); let s = 0; for (const v of this.md) s += v * v; return clamp(Math.sqrt(s / 512) * 7, 0, 1) }
  // Called every frame with what the hand and the room are doing.
  frame(dt, k) {
    if (!this.ready || this.ctx.state !== 'running') return; this.energy += ((k.down ? .35 + Math.min(.65, k.rub) : 0) - this.energy) * dt * .8; this.schedule()
    const sp = clamp(k.speed / 700, 0, 1.6), wet = k.down && !k.pulling; this.loop('wipe', wet ? (.10 + .5 * Math.min(1, sp)) * (.35 + .65 * Math.min(1, k.rub * 2 + .2)) : 0, .75 + sp * .45); this.loop('peel', k.pulling && k.peel > .02 ? .25 + .6 * k.peel : 0, .8 + k.tension * .5)
    if (wet && k.rub < .22 && sp > .35 && (this.sq = (this.sq ?? 0) - dt) < 0) { this.sq = .22 + Math.random() * .5; this.play('squeak', { v: .22, rate: .9 + sp * .3, pan: k.pan }) }
    if (wet && k.varnish && (this.ck = (this.ck ?? 0) - dt * sp) < 0) { this.ck = .12 + Math.random() * .3; this.play('crackle', { v: .16, pan: k.pan }) }
    this.loop('fizz', k.mix === 2 || k.mix === 1 ? k.react * .3 : 0, 1, .2); this.loop('smoulder', k.mix > 2 ? k.react * .32 : 0, 1, .2); this.loop('march', k.march ? .20 : 0, 1, .4); this.loop('polish', k.polish ? .08 : 0, 1, .3); this.loop('lens', k.lens ? .25 : 0, 1, .1); this.loop('giant', k.giant * .7, 1, .3)
    this.loop('room', .22, 1, .5); for (const [n, v] of Object.entries(k.air)) this.loop(n, v * .34, 1, .8)
  }
}
