// Everything made of words and buttons: the purse, the plaque, the tools
// along the bottom, the trolley, and the dialogs. It reads the simulation
// and calls actions; it never decides a rule.
import { K, upgrades, canvases, portraits, rules } from './sim.js'
import { MIXES } from './gallery.js'

export const h = (tag, at = {}, ...kids) => {
  const e = document.createElement(tag)
  for (const [k, v] of Object.entries(at)) if (v == null || v === false && !k.startsWith('aria-')) continue; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'html') e.innerHTML = v; else e.setAttribute(k, v === true && !k.startsWith('aria-') ? '' : v)
  e.append(...kids.flat().filter(x => x != null && x !== false)); return e
}
const S = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`
export const ICON = {
  trolley: S('<path d="M4 4v13M20 4v13M4 9h16M4 16h16"/><path d="M8 9V6h2v3M13 9V4.5h2.5V9"/><circle cx="6" cy="19.5" r="1.5"/><circle cx="18" cy="19.5" r="1.5"/>'),
  gallery: S('<rect x="3" y="5" width="8" height="10"/><rect x="14" y="5" width="7" height="6"/><path d="M14 15h7M14 19h7M3 19h8"/>'),
  gear: S('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/>'),
  roll: S('<path d="M19 12a7 7 0 1 1-2.2-5.1"/><path d="M17.5 3v4.2h-4.2"/>'),
  lens: S('<circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6M7 10h6M10 7v6"/>'),
  lamp: S('<path d="M4 20h7M7.5 20V11L14 5M12 3l7 6-4 1-4-4z"/><path d="M17 13l2 3M13.5 13.5l.5 3.5"/>'),
  brush: S('<path d="M20 4L10 14M8 13l3 3c-1 3-4 4-7 4 1.500-1.500 1-5 4-7z"/>'),
  bowl: S('<path d="M3 11h18c0 5-4 8-9 8s-9-3-9-8zM8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4"/>'),
  door: S('<path d="M6 21V5l9-2v18M3 21h18M12 12v1"/>'),
  x: S('<path d="M6 6l12 12M18 6L6 18"/>')
}
const BOTTLES = [['Spit', '#d8e4e0', 0, 'lifts soot'], ['Ammonia', '#6fa8ec', 'AMMONIA', 'cuts nicotine'], ['White spirits', '#ffba3a', 'SPIRITS', 'cuts yellow varnish'], ['Vane’s Gel', '#b066e6', 'GEL', 'softens overpaint']]
const SHAPE = [`<path d="M14 6h6v5l6 6v24H8V17l6-6z"/>`, `<path d="M14 6h6v8c5 1 7 4 7 9v18H7V23c0-5 2-8 7-9z"/>`, `<path d="M15 6h4v13l8 22H7l8-22z"/>`, `<path d="M12 6h10v6h4v29H8V12h4z"/>`]
const bottle = i => `<svg viewBox="0 0 34 46" aria-hidden="true"><g fill="${BOTTLES[i][1]}" fill-opacity=".82" stroke="#fff6e0" stroke-width="1.6" stroke-linejoin="round">${SHAPE[i]}</g><path d="M13 5h8" stroke="#8a5a2a" stroke-width="5" stroke-linecap="round"/><path d="M12 24v11" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/></svg>`
export const num = n => { if (!(n < 1e15)) return '∞'; if (n < 10) return n.toFixed(n % 1 && n < 10 ? 1 : 0); if (n < 1e4) return Math.floor(n).toLocaleString('en-GB'); const e = Math.floor(Math.log10(n) / 3), s = ['', ' thousand', ' million', ' billion', ' trillion'], v = n / 1000 ** e; return (v < 10 ? v.toFixed(2) : v < 100 ? v.toFixed(1) : v.toFixed(0)) + ['', 'k', 'M', 'B', 'T'][e] }
const mins = s => s < 90 ? Math.ceil(s) + ' s' : s < 5400 ? Math.round(s / 60) + ' min' : (s / 3600).toFixed(1) + ' h'
// Which number a rank moves, so the trolley can show before and after.
const SHOWS = { WRIST: [0, 'stroke strength'], SPIT: [0, 'stroke strength'], MASTER: [0, 'stroke strength'], BUD: [1, 'swab width', 2], WAD: [1, 'swab width', 2], COTTON: [2, 'grime held', 1 / 52], CATALYST: [3, 'reaction strength'], ELIXIR: [3, 'reaction strength'], BISCUITS: [4, 'household strength'], HEIRLOOM: [4, 'household strength'], STREAK: [5, 'longest streak ×'], STOOL: [7, 'stools beside you'], N_PAY: [6, 'lustre ×'], N_WINDOW: [6, 'lustre ×'], N_LIFT: [0, 'stroke strength'], EYE: [8, 'lustre ×'] }
const n1 = v => v >= 1000 ? num(v) : v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(0) : v.toFixed(1)
const BOARDS = ['Hand', 'Chemistry', 'Household', 'Notebook']
export const SCHOOLS = [['The Hand', 'Only this one: strokes that echo, mirror and finish a canvas in one pass', 'For busy hands. Your own strokes do the work, then echo, mirror and finish a canvas in one pass.'], ['The Chemist', 'Reactions lift at least 3 times as much. They chain, drift and flood', 'For planners. Pour mixtures that foam, creep and set each other off while you watch.'], ['The Household', 'Portraits lift at least 3 times as much. They copy you and never go home', 'For company. The portraits you have woken do the scrubbing, and copy whatever you do.']]

// Below one in a hundred the first specks still count.
export const percent = p => p >= .01 ? Math.floor(p * 100) + '%' : p >= .0001 ? (Math.floor(p * 1e4) / 100).toFixed(2) + '%' : p > 0 ? 'Under 0.01%' : '0%'

export class UI {
  constructor(g) {
    this.g = g; this.hud = document.getElementById('hud'); this.layer = document.getElementById('layer'); this.ring = document.getElementById('ring'); this.speechEl = document.getElementById('speech'); this.hintEl = document.getElementById('hint')
    this.tab = 0; this.stack = []; this.shown = {}; this.rate = 0; this.build(); this.gold()
  }
  get sim() { return this.g.sim }
  build() {
    const g = this.g
    this.purse = h('div', { id: 'purse' }, h('div', {}, this.lu = h('b', {}, '0'), this.lr = h('small', {}, 'lustre')), this.pgw = h('div', { class: 'pg', hidden: true }, this.pg = h('b', {}, '0'), this.pgl = h('small', {}, 'pages')))
    this.plaque = h('div', { id: 'plaque' }, this.pt = h('div', { class: 't' }), h('div', { class: 'bar' }, this.pb = h('i')), this.pc = h('small', {}, ''))
    const rnd = (id, label, key, fn) => h('button', { class: 'rnd', id, 'aria-label': label, title: label, onclick: fn, html: ICON[id.slice(2)] + `<span class="k" data-k="${key}"></span>` })
    this.corner = h('div', { id: 'corner' }, this.bGal = rnd('b-gallery', 'Gallery', 'gallery', () => g.act.gallery()), this.bGear = rnd('b-gear', 'Menu', 'menu', () => g.act.menu()))
    this.tools = h('div', { id: 'tools' })
    this.next = h('button', { id: 'next', onclick: () => this.buyNext() })
    this.title = h('div', { id: 'title' }, h('h1', {}, 'Mind the Varnish'), this.tl = h('p', {}, 'They’ve been waiting two hundred years for a wipe.'))
    this.hud.append(this.purse, this.plaque, this.corner, this.tools, this.next, this.title)
    this.T = {}; const tool = (id, el) => { this.T[id] = el; el.hidden = true; this.tools.append(el) }
    tool('trolley', h('button', { class: 'rnd', 'aria-label': 'Trolley', title: 'Trolley', onclick: () => g.act.trolley(), html: ICON.trolley + '<span class="k" data-k="trolley"></span><span class="n" hidden></span>' }))
    this.tools.append(this.sep1 = h('span', { class: 'sep', hidden: true }))
    BOTTLES.forEach((b, i) => tool('b' + i, h('button', { class: 'bot', 'aria-label': `${b[0]}, ${b[3]}`, title: `${b[0]}: ${b[3]}`, onclick: () => g.act.bottle(i), html: bottle(i) })))
    tool('mix', h('button', { class: 'rnd', 'aria-label': 'Mixture', title: 'Mixture', onclick: () => g.act.mixes(), html: ICON.bowl + '<span class="k" data-k="mix"></span>' }))
    this.tools.append(this.sep2 = h('span', { class: 'sep', hidden: true }))
    tool('roll', h('button', { class: 'rnd', 'aria-label': 'Roll the swab to a clean side', title: 'Roll the swab', onclick: () => g.act.roll(), html: ICON.roll + '<span class="k" data-k="roll"></span>' }))
    tool('lens', h('button', { class: 'rnd', 'aria-label': 'X-ray lens', title: 'X-ray lens', onclick: () => g.act.toggle('lens'), html: ICON.lens + '<span class="k" data-k="lens"></span>' }))
    tool('rake', h('button', { class: 'rnd', 'aria-label': 'Raking light', title: 'Raking light', onclick: () => g.act.toggle('rake'), html: ICON.lamp + '<span class="k" data-k="rake"></span>' }))
    tool('retouch', h('button', { class: 'rnd', 'aria-label': 'Retouching brush', title: 'Retouching brush', onclick: () => g.act.toggle('retouch'), html: ICON.brush + '<span class="k" data-k="retouch"></span>' }))
    tool('back', h('button', { class: 'act', onclick: () => g.act.leaveVisit() }, 'Hang it back'))
  }
  set(k, el, v) { if (this.shown[k] !== v) { this.shown[k] = v; el.textContent = v } }
  vis(k, el, v) { if (this.shown['v' + k] !== v) { this.shown['v' + k] = v; el.hidden = !v } }
  keysChanged(names) { document.querySelectorAll('.k[data-k]').forEach(e => { e.textContent = names[e.dataset.k] ?? '' }) }
  // --- every frame -------------------------------------------------------
  frame(dt) {
    const s = this.sim, g = this.g, I = g.input; this.time = (this.time ?? 0) + dt; const q = this.shown
    this.disp = this.disp === undefined || s.lustre < this.disp ? s.lustre : this.disp + (s.lustre - this.disp) * Math.min(1, dt * 9); this.set('lu', this.lu, num(this.disp < 1000 ? Math.floor(this.disp + .001) : this.disp))
    if ((this.slow = (this.slow ?? 0) - dt) > 0) return this.gauge(dt); this.slow = .12
    const now = s.total_lustre; if (this.lastT !== undefined) { const r = Math.max(0, now - this.lastT) / .12; this.rate += (r - this.rate) * .04 } this.lastT = now
    this.set('lr', this.lr, this.rate > .2 ? `lustre, +${num(this.rate)} a second` : 'lustre'); this.vis('pg', this.pgw, s.total_pages > 0); this.set('pg', this.pg, String(s.pages)); this.set('pgl', this.pgl, s.pages === 1 ? 'page' : 'pages')
    const c = canvases[s.canvas], prog = Math.max(0, Math.min(1, 1 - s.left / s.total_dirt)); const visiting = s.save_mark > 0; this.set('pt', this.pt, (s.rule ? rules[s.rule - 1].name + ': ' : '') + (c.title === 'Untitled, Water-Damaged' && s.arr('done', 14) ? 'The Night Shift, by A. Vane' : c.title)); this.pb.style.width = (visiting ? 100 : prog > 0 ? Math.max(.8, prog * 100) : 0).toFixed(1) + '%'
    const films = [0, 1, 2, 3, 4].filter(k => { const t = s.patch(k, 'state'); return t > 0 && t < 4 }).length
    this.set('pc', this.pc, visiting ? 'Looking for her' : s.finish >= 1 || s.arr('done', s.canvas) && !s.rule && s.left <= 0 ? 'Clean' : `${percent(prog)} clean` + (prog < .05 && s.soak > .5 ? ', and loosening' : '') + (films && prog > .3 && s.furthest >= 6 ? `, ${films} ${films > 1 ? 'films' : 'film'} to peel` : ''))
    // Tools appear as they start to mean something.
    const play = g.mode === 'play'; this.vis('hudp', this.plaque, play || g.mode === 'done'); const two = s.has('AMMONIA') || s.has('SPIRITS') || s.has('GEL')
    this.vis('trolley', this.T.trolley, (play || g.mode === 'done') && s.total_lustre > 8 && !visiting); this.vis('s1', this.sep1, two && play); BOTTLES.forEach((b, i) => { const on = play && two && (i === 0 || s.has(b[2])); this.vis('b' + i, this.T['b' + i], on); if (on) { this.press('b' + i, s.solvent === i && !I.retouch); this.T['b' + i].classList.toggle('want', s.top_layer === i && s.solvent !== i && s.down > 0) } })
    this.vis('mix', this.T.mix, play && s.has('GLASS')); if (s.has('GLASS') && q.mixc !== s.mix) { q.mixc = s.mix; const m = MIXES[s.mix]; this.T.mix.style.color = m ? `rgb(${m.c.map(v => 120 + v * 135 | 0)})` : ''; this.T.mix.title = m ? 'Mixture: ' + m.name : 'Mixture' }
    this.vis('s2', this.sep2, play && s.total_lustre > 8); this.vis('roll', this.T.roll, play && s.stat_strokes > 3); this.vis('rake', this.T.rake, play && s.furthest >= 6); this.vis('lens', this.T.lens, play && s.furthest >= 10); this.vis('retouch', this.T.retouch, play && [14, 15, 16].includes(s.canvas) && s.finish <= 0); this.vis('back', this.T.back, visiting && play)
    this.press('rake', !!I.rake); this.press('lens', !!I.lens); this.press('retouch', !!I.retouch)
    this.vis('bg', this.bGal, s.arr('done', 0) > 0); this.nextUp(play && !visiting)
    this.gauge(dt); if (this.trolleyEl) this.refresh()
  }
  press(k, v) { if (this.shown['p' + k] !== v) { this.shown['p' + k] = v; this.T[k].setAttribute('aria-pressed', v) } }
  gold() { const C = 2 * Math.PI * 44; this.C = C; const g = this.ring.querySelector('.gold'); this.goldAt = 0; this.setGold = lo => { if (lo === this.goldAt) return; this.goldAt = lo; g.style.strokeDasharray = `0 ${C * lo} ${C * (.995 - lo)} ${C}` }; this.setGold(.62); this.loadEl = this.ring.querySelector('.load'); this.ringText = this.ring.querySelector('b') }
  // The gauge follows the swab: white is how full it is, gold is when to roll.
  gauge() {
    const s = this.sim, g = this.g, I = g.input, on = g.mode === 'play' && !this.stack.length && s.finish <= 0 && !I.hideHand && s.save_mark === 0; const show = on && (s.down > 0 || s.load > .04 || s.pulling >= 0); if (this.shown.ring !== show) { this.shown.ring = show; this.ring.classList.toggle('on', show) } if (!show) return
    const p = g.project(s.x, s.y), r = Math.max(24, p.r + 13), k = r / 50; this.ring.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) scale(${k.toFixed(3)})`; this.ringText.style.transform = `translateX(-50%) scale(${(1 / k).toFixed(3)})`
    this.setGold(s.has('K_BISHOP') ? .45 : .62); const pull = s.pulling >= 0 ? s.patch(s.pulling, 'tension') : -1, v = pull >= 0 ? Math.min(1, pull) : I.retouch ? s.pigment : s.load; this.loadEl.style.strokeDasharray = `${this.C * v} ${this.C}`
    const cls = (v >= .995 ? 'full' : '') + (s.fresh > 0 ? ' sweet' : ''); if (this.shown.rc !== cls) { this.shown.rc = cls; this.ring.className = 'on ' + cls }
    const t = pull >= 0 ? pull > .8 ? 'Ease off' : 'Pull' : I.retouch ? s.pigment < .06 ? 'Dip on sound paint' : '' : v >= .995 ? 'Full: roll' : s.spot_time > 0 && Math.hypot(s.x - s.spot_x, s.y - s.spot_y) < s.spot_r ? 'Her spot: ×2.5 lift' : s.streak > 1.05 ? '×' + s.streak.toFixed(1) : ''; if (this.shown.rt !== t) { this.shown.rt = t; this.ringText.textContent = t }
  }
  // --- the next thing worth buying -----------------------------------------
  nextUp(on) {
    const s = this.sim; let best = null, n = 0; if (on) for (const u of upgrades) { if (u.board > 2) continue; const b = s.blocked(u.id); if (b > 1) continue; const c = s.cost(u.id); if (b === 0) n++; if (u.rival >= 0) continue; if (!best || c < best.c) best = { u, c, ok: b === 0 } }
    const nag = this.nag = on ? this.nudge() : null; if (nag) n++
    const badge = this.T.trolley.querySelector('.n'); if (this.shown.badge !== n) { this.shown.badge = n; badge.hidden = !n; badge.textContent = n; this.T.trolley.setAttribute('aria-label', nag && n === 1 ? `Trolley, ${nag.t.toLowerCase()}` : n ? `Trolley, ${n} you can afford` : 'Trolley') }
    const show = on && (best || nag) && s.total_lustre > 5 && !this.trolleyEl && !this.stack.length; this.vis('next', this.next, !!show); if (!show) return
    if (nag && !best?.ok) { this.best = null; this.next.style.setProperty('--p', 0); this.next.classList.add('can'); if (this.shown.nk !== nag.t) { this.shown.nk = nag.t; this.next.replaceChildren(h('b', {}, nag.t), h('span', {}, nag.d), h('span', {}, h('em', {}, nag.go))) } return }
    this.best = best; const p = Math.min(1, s.lustre / best.c); this.next.style.setProperty('--p', p.toFixed(3)); this.next.classList.toggle('can', best.ok); const key = best.u.id + ':' + s.arr('ranks', best.u.id) + best.ok; if (this.shown.nk !== key) { this.shown.nk = key; this.next.replaceChildren(h('b', {}, best.u.name), h('span', { html: this.effect(best.u) }), h('span', {}, h('em', {}, best.ok ? `Buy for ${num(best.c)}` : `Next: ${num(best.c)} lustre`))) }
  }
  buyNext() { if (this.best?.ok) this.g.act.buy(this.best.u.id); else if (this.nag) { this.tab = this.nag.tab; this.want = this.nag.tab; this.g.act.trolley() } else this.g.act.trolley() }
  // Things people walk past: pages in a pocket, an empty stool, no apron.
  // Each is mentioned until its shelf has been looked at, then left alone
  // until there is something new to say.
  nudge() {
    const s = this.sim; if (s.act < 1 || s.rule) return null; const seen = this.looked ??= {}
    if (s.school < 0 && !s.ended) return { tab: 0, n: 1, t: 'No apron on', d: 'Each one makes its own work stronger and opens its own tricks.', go: 'Choose one' }
    if (upgrades.some(u => u.board === 3 && s.blocked(u.id) === 0) && seen.pages !== s.total_pages) return { tab: 3, n: 1, t: s.pages === 1 ? 'One loose page' : `${s.pages} loose pages`, d: 'What you spend them on lasts every night.', go: 'Open the notebook' }
    const up = portraits.filter(p => s.staff(p.id, 'awake') > 0), near = up.filter(p => s.staff(p.id, 'post') === 1).length, free = Math.min(s.measure(7), up.length) - near
    if (free > 0 && seen.seats !== s.measure(7) + ':' + up.length) return { tab: 2, n: 1, t: free === 1 ? 'An empty stool' : `${free} empty stools`, d: 'Somebody on rounds could be cleaning beside you.', go: 'See the household' }
    return null
  }
  effect(u) {
    const s = this.sim, d = SHOWS[u.key]; if (d) { const [a, b] = s.preview(u.id, d[0]), k = d[2] ?? 1; return `${d[1][0].toUpperCase() + d[1].slice(1)} ${n1(a * k)} <i>→ ${n1(b * k)}</i>` }
    return u.text
  }
  // --- the trolley -----------------------------------------------------------
  trolley() {
    if (this.trolleyEl) return this.closeTrolley(); this.stack.filter(d => d.quiet).forEach(d => d.close()); this.g.audio?.play('buy', { v: .3 }); const s = this.sim, ok = i => upgrades.some(u => u.board === i && s.blocked(u.id) === 0); this.all = false
    // Open on a shelf where there is something to buy.
    if (this.want === undefined && !ok(this.tab)) this.tab = [0, 1, 2, 3].find(ok) ?? this.tab; this.want = undefined
    this.trolleyEl = h('section', { id: 'trolley', class: 'paper', role: 'dialog', 'aria-label': 'Trolley' }, h('div', { class: 'top' }, this.th = h('h2', {}, 'The trolley'), h('button', { class: 'x', 'aria-label': 'Close trolley', onclick: () => this.closeTrolley(), html: ICON.x })), this.tabsEl = h('div', { class: 'tabs', role: 'tablist' }), this.listEl = h('div', { class: 'list' }))
    BOARDS.forEach((b, i) => this.tabsEl.append(h('button', { role: 'tab', onclick: () => { this.tab = i; this.fill() } }, b, h('span', { class: 'n' })))); this.layer.append(this.trolleyEl); this.pressed = false; this.trolleyEl.addEventListener('pointerdown', () => { this.pressed = true }); this.trolleyEl.addEventListener('click', () => { this.pressed = false }); if (!this.upSet) { this.upSet = true; for (const e of ['pointerup', 'pointercancel', 'blur']) addEventListener(e, () => setTimeout(() => { this.pressed = false }, 60)) } this.fill(); this.foot(); this.g.layout(); this.g.focusIn(this.trolleyEl)
  }
  // The card at the bottom of the room steps aside while the trolley is open,
  // and its way on moves into the trolley, under the list and over nothing.
  foot() {
    const T = this.trolleyEl, d = this.stack.findLast(s => s.soft); if (!T || T.card === d) return; T.card = d; T.querySelector('.foot')?.remove(); if (!d) return
    const go = d.fixed && d.box.querySelector('.go .act'), said = d.box.querySelector('p')?.textContent; T.append(h('div', { class: 'foot' }, h('small', {}, go ? d.box.querySelector('h2').textContent : said), go ? h('button', { class: 'act', onclick: () => { this.closeTrolley(); go.click() } }, go.textContent) : null))
  }
  closeTrolley() { if (!this.trolleyEl) return; this.trolleyEl.remove(); this.trolleyEl = null; this.g.layout(); this.g.focusBack() }
  takes(u) { return u.board < 3 && u.max < 12 && ![K.BUD, K.COTTON, K.STOOL, K.GLASS, K.AMMONIA, K.SPIRITS, K.GEL].includes(u.id) && !(u.id === K.TRAY && this.sim.has('N_BAG')) }
  row(u, o = {}) {
    const s = this.sim, b = s.blocked(u.id), r = s.arr('ranks', u.id), page = u.board === 3, cost = b === 2 ? 0 : s.cost(u.id)
    const price = b === 2 ? null : h('button', { class: 'price' + (b === 0 ? ' can' : ''), 'data-id': u.id, 'aria-label': b === 8 ? `${num(cost)} no room, ${u.name}` : `${b === 0 ? 'Buy' : 'Cannot afford'} ${u.name}, ${num(cost)} ${page ? 'pages' : 'lustre'}`, onclick: () => this.g.act.buy(u.id) }, page ? `${cost} ${cost === 1 ? 'page' : 'pages'}` : num(cost), b === 8 ? ' ' : null, b === 8 ? h('small', {}, 'no room') : null); if (price) this.prices.push([price, u, cost, page, b])
    const rank = u.max > 1 && r ? ` ${r}` : ''; return h('div', { class: 'row' + (o.big ? ' big' : '') }, h('div', { class: 'nm' }, h('b', {}, u.name + rank), h('small', { html: SHOWS[u.key] && r + 0 >= 0 && u.max > 1 ? this.effect(u) + (r ? '' : '. ' + u.text) : u.text })), price ?? h('small', {}, 'Owned'))
  }
  fill(keep) {
    const s = this.sim, L = this.listEl, top = keep ? L.scrollTop : 0, B = this.tab, focus = document.activeElement?.dataset?.id; this.prices = []; const out = []; [...this.tabsEl.children].forEach((t, i) => { t.setAttribute('aria-selected', i === B); t.hidden = i === 3 && !(s.act >= 1); t.tabIndex = i === B ? 0 : -1 })
    this.th.textContent = ['For the hand', 'Bottles and mixtures', 'The household', 'Augusta’s notebook'][B]
    if (s.act >= 1 && s.nights >= 1 && B < 3) { const lost = upgrades.some(u => u.board < 3 && s.arr('last_ranks', u.id) > s.arr('ranks', u.id) && s.blocked(u.id) <= 1 && s.blocked(u.id) === 0); if (lost && s.canvas_time < 240 && !this.g.restocked) out.push(h('button', { class: 'act', style: 'width:100%;margin:4px 0 8px', onclick: () => this.g.act.restock() }, 'Restock as last night')) }
    if (B < 3) { const m = s.measure(12), n = s.measure(13); if (n > 0) out.push(h('p', { class: 'room' + (n >= m ? ' full' : '') }, h('span', { class: 'pips', 'aria-hidden': true }, Array.from({ length: m }, (_, i) => h('i', { class: i < n ? 'on' : '' }))), n >= m ? 'The trolley is full. To try something new, put something of yours back.' : `Tricks on the trolley: ${n} of ${m}`)) }
    if (B === 2) out.push(...this.staff())
    const all = upgrades.filter(u => u.board === B), avail = u => { const b = s.blocked(u.id); return b <= 1 || b === 8 }, cost = (a, b) => s.cost(a.id) - s.cost(b.id)
    const again = u => u.max >= 12 || [K.BUD, K.COTTON, K.STOOL].includes(u.id), plain = all.filter(u => avail(u) && again(u) && !u.deep || u.max >= 12 && avail(u) && u.deep), one = all.filter(u => avail(u) && !again(u) && !u.deep && u.rival < 0).sort(cost), pairs = all.filter(u => u.rival > u.id && s.act >= u.act && (B < 3) && !u.deep), deep = all.filter(u => u.deep && s.act >= u.act)
    if (plain.length) out.push(h('div', { class: 'sect' }, B === 3 ? 'Every night from now on' : 'Buy again and again'), ...plain.map(u => this.row(u)))
    if (one.length) out.push(h('div', { class: 'sect' }, B === 3 ? 'Pages' : 'Tricks'), ...one.slice(0, this.all ? 99 : 5).map(u => this.row(u))); if (one.length > 5) out.push(h('button', { class: 'more', 'aria-expanded': !!this.all, 'data-id': 'more', onclick: () => { this.all = !this.all; this.fill(true) } }, this.all ? 'Only the cheapest' : `Show ${one.length - 5} more`))
    for (const u of pairs) out.push(h('div', { class: 'sect' }, 'One or the other'), ...this.pair(u))
    if (B < 3 && s.act >= 1) { out.push(h('div', { class: 'sect' }, 'Your apron tonight')); if (B === 0 || s.school < 0 || s.school === B) out.push(h('div', { class: 'aprons' }, SCHOOLS.map((a, i) => h('button', { 'aria-pressed': s.school === i, onclick: () => this.g.act.school(i) }, a[0], h('small', {}, a[1]))))); if (s.school === B || s.has('N_TWOSCHOOLS')) { const d = deep.filter(u => avail(u) && u.rival < 0 && u.max < 12).sort(cost); out.push(...d.slice(0, 5).map(u => this.row(u))); for (const u of deep.filter(u => u.rival > u.id)) out.push(...this.pair(u)) } else if (s.school >= 0) out.push(h('small', { style: 'color:var(--ink2)' }, `You are wearing ${SCHOOLS[s.school][0]}. Changing aprons refunds what the old one bought.`)) }
    if (B === 1 && s.has('GLASS')) out.push(h('div', { class: 'sect' }, 'In the bowl'), h('div', { class: 'seg', style: 'grid-template-columns:repeat(3,1fr)' }, MIXES.map((m, i) => i && (i === 1 || s.arr('ranks', K.FIZZ + i - 2)) ? h('button', { 'aria-pressed': s.mix === i, onclick: () => this.g.act.mix(i) }, m.name) : null)))
    if (B === 3) { (this.looked ??= {}).pages = s.total_pages; const f = Array.from({ length: 19 }, (_, i) => s.arr('found', i)).reduce((a, b) => a + b); out.unshift(h('p', { style: 'margin:4px 0;color:var(--ink2);font-size:15px' }, `You have ${s.pages} ${s.pages === 1 ? 'page' : 'pages'}. A finished canvas gives one, finding Augusta gives two, midnight gives more.` + (f ? ` Augustas found: ${f}.` : ''))) }
    const own = all.filter(u => s.arr('ranks', u.id) > 0 && (s.blocked(u.id) === 2 || this.takes(u)) && u.rival < 0); if (own.length) out.push(h('div', { class: 'sect' }, 'Yours'), h('div', { class: 'shelf' }, own.map(u => h('button', { 'data-id': 'o' + u.id, 'aria-expanded': this.openOwn === u.id, onclick: () => { this.openOwn = this.openOwn === u.id ? -1 : u.id; this.fill(true) } }, u.name))), ...own.filter(u => u.id === this.openOwn).map(u => h('div', { class: 'row' }, h('div', { class: 'nm' }, h('b', {}, u.name), h('small', {}, u.text)), s.arr('ranks', u.id) && this.takes(u) ? h('button', { class: 'price can', 'data-id': 'x' + u.id, onclick: () => { this.openOwn = -1; this.g.act.putBack(u.id) } }, 'Put back', h('small', {}, 'full refund')) : null)))
    const later = all.filter(u => s.blocked(u.id) === 3).length; if (later) out.push(h('p', { style: 'font-size:14px;color:var(--ink2)' }, `${later} more arrive in later rooms.`))
    L.replaceChildren(...out); L.scrollTop = top; if (focus) L.querySelector(`[data-id="${focus}"]`)?.focus({ preventScroll: true }); this.sig = this.signature()
  }
  pair(u) { const s = this.sim, v = upgrades[u.rival]; const have = s.arr('ranks', u.id) ? u : s.arr('ranks', v.id) ? v : null; if (!have) return [this.row(u, { big: true }), h('small', { style: 'display:block;text-align:center' }, 'or'), this.row(v, { big: true })]; const other = have === u ? v : u; return [h('div', { class: 'row big' }, h('div', { class: 'nm' }, h('b', {}, have.name), h('small', {}, have.text)), h('small', {}, 'Owned')), h('div', { class: 'row' }, h('div', { class: 'nm' }, h('b', {}, other.name), h('small', {}, other.text)), h('button', { class: 'price can', 'data-id': 'r' + have.id, onclick: () => this.g.act.swapRival(have.id, other.id) }, 'Swap', h('small', {}, 'full refund')))] }
  staff() {
    const s = this.sim, o = [], up = portraits.filter(p => s.staff(p.id, 'awake') > 0); (this.looked ??= {}).seats = s.measure(7) + ':' + up.length; if (!up.length) return [h('p', { style: 'color:var(--ink2)' }, 'Clean a face and it will have opinions.')]
    const seats = s.measure(7), used = up.filter(p => s.staff(p.id, 'post') === 1).length; o.push(h('p', { style: 'margin:4px 0;font-size:15px;color:var(--ink2)' }, `${used} of ${seats} stools beside you taken. Rounds dust finished canvases for lustre${s.rounds_rate > .05 ? `, now +${num(s.rounds_rate)} a second` : ''}.`))
    for (const p of up) { const post = s.staff(p.id, 'post'), near = up.filter(q => q.id !== p.id && s.staff(q.id, 'post') === post).map(q => [q, s.feeling(p.id, q.id)]).filter(x => x[1]); const short = n => n.name.replace(/^The /, 'the ').replace(/,.*/, '').replace(' Who Did It', '')
      o.push(h('div', { class: 'who' }, h('b', {}, p.name), h('p', {}, p.text), h('div', { class: 'seg', role: 'group', 'aria-label': p.name }, ['Rest', 'Beside you', 'Rounds'].map((t, i) => h('button', { 'data-id': `s${p.id}-${i}`, 'aria-pressed': post === i, disabled: i === 1 && post !== 1 && used >= seats, onclick: () => this.g.act.post(p.id, i) }, t))), near.length ? h('div', { class: 'feel' }, near.map(([q, f]) => h('span', { class: f > 0 ? 'f' : 'e' }, f > 0 ? `♥ Friends with ${short(q)}, works faster. ` : `✗ Feuding with ${short(q)}, ${s.has('SPITE') ? 'works faster out of spite' : 'works slower'}. `))) : null)) }
    return o
  }
  signature() { const s = this.sim; let a = ''; for (const u of upgrades) a += s.arr('ranks', u.id) + (u.board === this.tab ? s.blocked(u.id) > 1 ? 'b' : 'a' : ''); for (let i = 0; i < 10; i++) a += s.staff(i, 'awake') + '' + s.staff(i, 'post'); return a + s.act + s.school + s.mix }
  refresh() { if (!this.pressed && this.signature() !== this.sig) this.fill(true); const s = this.sim; for (const [b, , c, page, why] of this.prices) { const ok = why !== 8 && (page ? s.pages : s.lustre) >= c; if (b.ok !== ok) { b.ok = ok; b.classList.toggle('can', ok) } } [...this.tabsEl.children].forEach((t, i) => { let n = 0; for (const u of upgrades) if (u.board === i && s.blocked(u.id) === 0) n++; const e = t.querySelector('.n'); if (e.textContent !== (n ? String(n) : '')) e.textContent = n || '' }) }
  // --- dialogs ----------------------------------------------------------------
  dialog(o) {
    const id = {}; const close = r => { const i = this.stack.indexOf(id); if (i < 0) return; this.stack.splice(i, 1); el.remove(); this.foot(); this.g.layout(); this.g.focusBack(); o.onclose?.(r) }
    const box = h('section', { class: 'dlg paper' + (o.wide ? ' wide' : '') + (o.bar ? ' bar' : ''), role: 'dialog', 'aria-modal': !o.soft, 'aria-label': o.title }, h('div', { class: 'top' }, h('h2', {}, o.title), o.fixed || o.quiet ? null : h('button', { class: 'x', 'aria-label': 'Close', onclick: () => close(), html: ICON.x })), ...(o.body ?? []), o.go ? h('div', { class: 'go' }, o.go.map(([t, fn, q]) => h('button', { class: 'act' + (q ? ' q' : ''), onclick: () => { if (fn?.() !== false) close(t) } }, t))) : null)
    const el = h('div', { class: 'veil' + (o.soft ? ' soft' : '') }, box); id.el = el; id.box = box; id.close = close; id.soft = o.soft; id.fixed = o.fixed; id.quiet = o.quiet; this.stack.push(id); this.layer.append(el); this.foot(); this.g.focusIn(box); return id
  }
  get top() { return this.stack.at(-1) }
  back() { const t = this.top; if (this.trolleyEl && !this.modal()) { this.closeTrolley(); return true } if (t) { if (!t.fixed) t.close(); return true } if (this.trolleyEl) { this.closeTrolley(); return true } return false }
  modal() { return this.stack.some(s => !s.soft) }
  hint(t, sec = 5) { clearTimeout(this.ht); this.hintEl.innerHTML = t; this.hintEl.classList.add('on'); this.ht = setTimeout(() => this.hintEl.classList.remove('on'), sec * 1000) }
  speech(who, text) { if (!text) { this.speechEl.classList.remove('on'); return } this.speechEl.replaceChildren(h('i', {}, h('span', {}, who)), h('span', {}, text)); this.speechEl.classList.add('on') }
}
