// Who says what, and when. Lines queue up; nothing here ever stops play.
import { LINES, WHO } from './lines.js'
import { K } from './sim.js'
const INTRO = { 1: ['p_lobster'], 2: ['p_estuary'], 4: ['p_battle'], 5: ['p_dutch'], 6: ['p_frost'], 9: ['p_regents'], 10: ['p_store'], 12: ['p_light'], 14: ['p_retouch'], 15: ['p_garden'], 18: ['p_sky'] }
const WOKE = [['d_wake', 'p_wake', 'd_work'], ['l_wake'], ['c_wake', 'c_work'], ['s_wake'], ['m_wake', 'm_work'], ['a_astro'], ['k_wake'], ['h_one', 'h_two'], ['t_wake'], ['g_hello', 'g_sky']]
const DONE = { 2: ['i_morning', 'p_morning'], 3: ['i_cover', 'p_cover'], 14: ['i_room', 'p_room'], 17: ['f_lost'] }
const QUIPS = [['d_quip1', 'd_quip2'], ['l_quip1', 'l_quip2'], ['c_quip1'], ['s_quip1'], ['m_quip1'], ['a_quip1'], ['k_quip1'], ['h_quip1', 'h_quip2'], ['t_quip1'], ['g_quip1', 'g_quip2']]
const FACE = { sister1: 'sisters', sister2: 'sisters2' }
export class Story {
  constructor(g) { this.g = g; this.q = []; this.seen = new Set(); this.now = null; this.gap = 0; this.quiet = 0; this.quip = 60 }
  say(...ids) { for (const id of ids) if (LINES[id] && !this.q.includes(id)) { this.q.push(id); this.g.audio.line(id) } }
  once(...ids) { if (this.seen.has(ids[0])) return false; ids.forEach(i => this.seen.add(i)); this.say(...ids); return true }
  clear() { this.q = []; this.g.audio.hushVoice(); this.end() }
  end() { if (!this.now) return; this.now = null; this.gap = .4; this.g.ui.speech(); this.g.gal.voice = {} }
  frame(dt) {
    const g = this.g, n = this.now
    if (n) {
      n.t += dt; const face = FACE[n.who] ?? n.who; const loud = n.heard ? g.audio.loud() : Math.max(0, Math.sin(n.t * 17) * Math.sin(n.t * 5.3)) * .8; g.gal.voice = n.t < n.d ? { [face]: loud } : {}; if (n.t > n.d + (n.heard ? .25 : .5)) this.end(); return
    }
    if ((this.gap -= dt) > 0) return
    if (this.q.length) { this.start(this.q.shift()); this.quiet = 0; return } this.quiet += dt
  }
  start(id) {
    const g = this.g, [who, text] = LINES[id], n = this.now = { id, who, t: 0, d: 1 + text.split(' ').length * .33, heard: false }; if (g.set.captions) g.ui.speech(WHO[who], text)
    const how = who === 'pell' ? g.sim.ended || this.near ? 'near' : 'tin' : who === 'ines' || who === 'real' ? 'near' : 'hall'; g.audio.speak(id, how, d => { if (this.now === n) { n.heard = true; n.t = 0; n.d = d + (how === 'tin' ? .16 : 0) } }).catch(() => {})
    if (id.endsWith('_wake') || id === 'h_one' || id === 'a_astro' || id === 'g_hello') g.gal.climbHold = Math.max(3.4, (n.d) + 1.4)
  }
  enter(c) { const s = this.g.sim; if (s.rule || s.save_mark) return; if (INTRO[c] && !s.arr('done', c)) this.once(...INTRO[c]) }
  woke(p) { this.once(...WOKE[p]) }
  done(c) { if (DONE[c]) this.once(...DONE[c]) }
  event(k, v) {
    const s = this.g.sim
    if (k === K.EV_FOUND) this.once('i_edge'); else if (k === K.EV_TEAR) this.once('p_tear'); else if (k === K.EV_BLOOM) { this.bl = (this.bl ?? 0) + 1; if (this.bl > 30) this.once('p_bloom') } else if (k === K.EV_AUGUSTA) this.once('i_found', 'p_found', 'i_found2', 'n_two')
    else if (k === K.EV_FOE) { if (s.canvas === 16) this.once('f_wake', 'd_founder'); else if (s.canvas === 17) this.once('f_brown') } else if (k === K.EV_FOE_HIT && (v === 1 || v === 4)) this.say('f_hit'); else if (k === K.EV_BUY && v === K.GLASS) this.once('p_mix')
  }
  // Slow checks, a few times a second.
  watch() {
    const g = this.g, s = g.sim, u = g.ui; if (g.mode !== 'play') return; const frac = s.left / s.total_dirt
    if (!s.act && s.canvas === 0) { if (s.stat_strokes >= 1 && s.left < s.total_dirt * .995) this.once('p_start'); if (s.lustre >= 48 && !this.now && !this.q.length) this.once('p_trolley') }
    if (s.load > .97 && s.stat_strokes > 1 && !this.seen.has('p_roll') && !this.now && !this.q.length) { this.once('p_roll'); u.hint(g.rollHint(), 7) }
    if (s.furthest >= 6 && s.canvas >= 6 && frac < .85) { if (this.once('p_rake')) u.hint(g.hintFor('rake'), 9) } if (s.canvas === 10 && frac < .8) { if (this.once('p_lens')) u.hint(g.hintFor('lens'), 9) }
    if (s.soak > 1 && !this.seen.has('h_soak')) { this.seen.add('h_soak'); u.hint('Slow going softens it. The longer you work at this one, the looser it gets.', 7) }
    if (s.canvas === 17 && frac < .55) this.once('f_walls', 'i_walls'); if (s.canvas === 18 && s.giant_on > .5 && frac < .06) this.once('g_meet')
    if (s.canvas >= 14 && s.canvas <= 16 && frac < .4 && !this.seen.has('h_retouch') && !s.rule) { this.seen.add('h_retouch'); u.hint(g.hintFor('retouch'), 9) }
    if (this.quiet > this.quip && !s.rule) { const near = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(i => s.staff(i, 'awake') && s.staff(i, 'post') === 1); if (near.length) { const p = near[Math.random() * near.length | 0], id = QUIPS[p][Math.random() * QUIPS[p].length | 0]; if (id !== this.lastQuip) { this.lastQuip = id; this.say(id); if (id === 'h_quip1') this.say('h_quip2') } } this.quip = 75 + Math.random() * 60; this.quiet = 0 }
  }
}
