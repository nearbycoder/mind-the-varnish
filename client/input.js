// One hand, four ways to move it. Everything ends up as the same few values:
// where the swab is, whether it touches, and which tool is out.
const DEAD = .16
export const NAMES = {
  keys: { trolley: 'T', gallery: 'G', menu: 'Esc', mix: 'M', roll: 'R', lens: 'L', rake: 'K', retouch: 'B', wipe: 'Space', move: 'arrows', next: 'N' },
  pad: { trolley: 'Y', gallery: '⧉', menu: '☰', mix: '→', roll: 'X', lens: '↑', rake: '↓', retouch: '←', wipe: 'A', move: 'left stick', next: 'L3' }
}
export class Input {
  constructor(el, g) {
    this.el = el; this.g = g; this.device = 'mouse'; this.nx = .15; this.ny = 0; this.cell = null; this.v = [0, 0]; this.held = new Set(); this.down = false; this.latch = false; this.lens = this.rake = this.retouch = false; this.lamp = null; this.pads = {}; this.pointers = new Map(); this.touchLift = 0
    const at = e => { this.nx = e.clientX / innerWidth * 2 - 1; this.ny = 1 - (e.clientY - (e.pointerType === 'touch' ? this.touchLift : 0)) / innerHeight * 2; this.cell = null }
    el.addEventListener('pointerdown', e => { e.preventDefault(); this.use(e.pointerType === 'mouse' ? 'mouse' : 'touch'); g.gesture(); document.activeElement?.blur?.(); this.pointers.set(e.pointerId, 1); if (e.button === 2 || this.pointers.size === 2) { this.roll = true; return } if (this.pointers.size > 2) return; try { el.setPointerCapture(e.pointerId) } catch {} at(e); this.jump = e.pointerType !== 'mouse'; const m = g.set.hold; if (m === 'toggle') this.latch = !this.latch; else this.down = true })
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && this.device !== 'mouse' && Math.hypot(e.movementX, e.movementY) < 3) return; if (e.pointerType === 'mouse') this.use('mouse'); this.over = e.target === el; if (this.pointers.size && !this.pointers.has(e.pointerId)) return; if (this.pointers.size > 1 && [...this.pointers.keys()][0] !== e.pointerId) return; at(e.getCoalescedEvents?.().at(-1) ?? e) }) // some browsers hand back an empty list
    const up = e => { this.pointers.delete(e.pointerId); if (!this.pointers.size) this.down = false }; addEventListener('pointerup', up); addEventListener('pointercancel', up)
    el.addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('wheel', e => { e.preventDefault(); if (Math.abs(e.deltaY) > 8 && performance.now() > (this.wheelAt ?? 0)) { this.roll = true; this.wheelAt = performance.now() + 260 } }, { passive: false })
    addEventListener('keydown', e => this.key(e)); addEventListener('keyup', e => { this.held.delete(e.code); if (e.code === 'Space' && g.set.hold === 'hold') this.down = false })
    addEventListener('blur', () => { this.held.clear(); this.down = false; this.pointers.clear() })
    addEventListener('gamepadconnected', e => { this.use('pad'); g.act.padBack?.() }); addEventListener('gamepaddisconnected', () => { this.down = this.latch = false; if (this.device === 'pad') g.act.padLost() })
  }
  use(d) { if (this.device === d) return; const typed = d === 'keys' || d === 'pad'; this.device = d; document.body.classList.toggle('keys', d === 'keys'); document.body.classList.toggle('pad', d === 'pad'); if (NAMES[d]) this.g.ui.keysChanged(NAMES[d]); this.latch = false; this.down = false; if (typed) { const p = this.g.gal.pick(this.nx, this.ny), s = this.g.sim; this.cell = [Math.max(0, Math.min(s.width, p?.[0] ?? s.width / 2)), Math.max(0, Math.min(s.height, p?.[1] ?? s.height / 2))] } this.touchLift = d === 'touch' ? this.g.set.above ? 54 : 0 : 0; this.g.act.device?.(d) }
  // Which wipe is right for prompts.
  word() { return { mouse: 'Hold the button and draw', touch: 'Draw with one finger', keys: 'Hold <kbd>Space</kbd> and steer with the arrows', pad: 'Hold <kbd>A</kbd> and steer with the left stick' }[this.device] }
  key(e) {
    const g = this.g, t = e.target, typing = t.matches?.('input,textarea,select'); if (e.ctrlKey || e.metaKey || e.altKey) return; const ui = g.ui, open = ui.stack.length || ui.trolleyEl; const inUi = t !== document.body && t !== this.el && t.closest?.('#layer,#hud')
    if (e.code !== 'Tab') g.gesture(); if (e.code === 'Tab') { this.use('keys'); return } if (e.code === 'Escape') { e.preventDefault(); if (!ui.back()) g.act.menu(); return }
    if (typing && !(t.type === 'range' && ['ArrowUp', 'ArrowDown'].includes(e.code))) return
    const arrow = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.code]
    if (arrow && open && (inUi || ui.modal() || ui.trolleyEl)) { e.preventDefault(); this.use('keys'); this.focus(...arrow); return } if (inUi && (e.code === 'Space' || e.code === 'Enter')) { this.use('keys'); return }
    if (ui.trolleyEl && e.code === 'KeyT') { ui.closeTrolley(); return } if (g.mode === 'walk' && arrow) { e.preventDefault(); this.use('keys'); g.act.walk(arrow[0]); return } if (ui.modal()) return
    if (arrow || /^Key[WASD]$/.test(e.code)) { e.preventDefault(); this.use('keys'); if (inUi) t.blur(); this.held.add(e.code); return }
    if (e.code === 'Space') { e.preventDefault(); this.use('keys'); if (e.repeat) return; if (g.set.hold === 'hold') this.down = true; else this.latch = !this.latch; return } if (e.repeat) return
    const k = { KeyR: () => { this.roll = true }, KeyT: () => g.act.trolley(), KeyG: () => g.act.gallery(), KeyM: () => g.act.nextMix(), KeyL: () => g.act.toggle('lens'), KeyK: () => g.act.toggle('rake'), KeyB: () => g.act.toggle('retouch'), KeyN: () => ui.buyNext(), Digit1: () => g.act.bottle(0), Digit2: () => g.act.bottle(1), Digit3: () => g.act.bottle(2), Digit4: () => g.act.bottle(3), Enter: () => g.act.enter(), KeyQ: () => this.held.add('KeyQ'), KeyE: () => this.held.add('KeyE') }[e.code]; if (k) { this.use('keys'); e.preventDefault(); k() }
  }
  focusables() { const ui = this.g.ui, box = ui.stack.findLast(s => !s.soft)?.box ?? ui.trolleyEl ?? ui.top?.box ?? null; return box ? [...box.querySelectorAll('button:not([disabled]),input,select,textarea,a[href]')].filter(e => e.offsetParent && e.tabIndex >= -1) : [] }
  // Move focus towards the nearest control in a direction.
  focus(dx, dy) {
    const L = this.focusables(); if (!L.length) return; const a = document.activeElement; if (!L.includes(a)) { L.find(e => e.matches('.price.can,.act')) ? L.find(e => e.matches('.price.can,.act')).focus() : L[0].focus(); return }
    if (a.type === 'range' && dx) { a.stepUp ? dx > 0 ? a.stepUp(5) : a.stepDown(5) : 0; a.dispatchEvent(new Event('input', { bubbles: true })); return } if (a.tagName === 'SELECT' && dx) { a.selectedIndex = Math.max(0, Math.min(a.options.length - 1, a.selectedIndex + dx)); a.dispatchEvent(new Event('change', { bubbles: true })); return }
    const r = a.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2; let best = null; for (const e of L) { if (e === a) continue; const q = e.getBoundingClientRect(), ex = Math.max(q.left, Math.min(x, q.right)), ey = q.y + q.height / 2, cx = q.x + q.width / 2; const along = dx ? (cx - x) * dx : (ey - y) * dy, off = dx ? Math.abs(ey - y) : Math.abs(ex - x); if (along < 4) continue; const d = along + off * (dx ? 3 : 1.6); if (!best || d < best.d) best = { d, e } } if (best) { best.e.focus({ preventScroll: true }); best.e.scrollIntoView({ block: 'nearest', inline: 'nearest' }) }
  }
  pad(dt) {
    const p = [...(navigator.getGamepads?.() ?? [])].find(q => q && q.connected && q.mapping === 'standard') ?? [...(navigator.getGamepads?.() ?? [])].find(q => q?.connected); this.stick = null; if (!p) return; const g = this.g, ui = g.ui, B = i => p.buttons[i]?.pressed || p.buttons[i]?.value > .5, was = this.pads, hit = i => B(i) && !was[i]; const ax = (a, b) => { let x = p.axes[a] ?? 0, y = p.axes[b] ?? 0, m = Math.hypot(x, y); if (m < DEAD) return [0, 0]; const k = Math.min(1, (m - DEAD) / (1 - DEAD)); return [x / m * k, y / m * k] }
    const L = ax(0, 1), R = ax(2, 3), any = p.buttons.some((b, i) => B(i)) || L[0] || L[1]; if (any) { this.use('pad'); g.gesture() } if (this.device !== 'pad') { this.pads = Object.fromEntries(p.buttons.map((b, i) => [i, B(i)])); return }
    const open = ui.stack.length && !(ui.top.soft && !ui.top.grab) || ui.trolleyEl; const nav = [[12, 0, -1], [13, 0, 1], [14, -1, 0], [15, 1, 0]]
    if (hit(9)) { if (!ui.back()) g.act.menu() } else if (hit(1)) ui.back(); else if (hit(8)) g.act.gallery(); else if (hit(3)) g.act.trolley(); else if (open) {
      for (const [b, x, y] of nav) if (hit(b)) this.focus(x, y); const m = Math.abs(L[0]) > .5 || Math.abs(L[1]) > .5; this.rep = m ? (this.rep ?? 0) - dt : 0; if (m && this.rep <= 0) { this.rep = this.repd ? .16 : .36; this.repd = true; Math.abs(L[0]) > Math.abs(L[1]) ? this.focus(Math.sign(L[0]), 0) : this.focus(0, Math.sign(L[1])) } if (!m) this.repd = false
      if (hit(0)) { const a = document.activeElement; if (a && a !== document.body && a.closest('#layer')) a.click(); else this.focus(0, 1) } if (ui.trolleyEl && (hit(4) || hit(5))) { const n = [0, 1, 2, 3].filter(i => !ui.tabsEl.children[i].hidden), i = n.indexOf(ui.tab); ui.tab = n[(i + (hit(5) ? 1 : n.length - 1)) % n.length]; ui.fill(); this.focus(0, 1) } if (R[1]) (ui.listEl?.isConnected ? ui.listEl : ui.top?.box)?.scrollBy(0, R[1] * 900 * dt)
    } else if (g.mode === 'walk') { if (hit(14) || hit(15)) g.act.walk(hit(15) ? 1 : -1); this.stick = L; if (hit(0)) g.act.enter() } else {
      this.stick = L; const hold = g.set.hold === 'hold'; if (hold) this.down = B(0) || B(7); else if (hit(0) || hit(7)) this.latch = !this.latch; if (hit(2) || hit(6)) this.roll = true; if (hit(5)) g.act.nextBottle(1); if (hit(4)) g.act.nextBottle(-1); if (hit(12)) g.act.toggle('lens'); if (hit(13)) g.act.toggle('rake'); if (hit(14)) g.act.toggle('retouch'); if (hit(15)) g.act.nextMix(); if (hit(10)) ui.buyNext(); if (hit(0) && ui.top?.soft) g.act.enter()
      if (Math.hypot(...R) > .5) this.lamp = Math.atan2(R[1], R[0])
    }
    this.pads = Object.fromEntries(p.buttons.map((b, i) => [i, B(i)]))
  }
  // Fill in the simulation's input for this frame.
  apply(dt) {
    this.pad(dt); const s = this.g.sim, g = this.g; let live = g.mode === 'play' && !g.ui.modal()
    if (this.device === 'keys' || this.device === 'pad') {
      const h = this.held; let x = (h.has('ArrowRight') || h.has('KeyD') ? 1 : 0) - (h.has('ArrowLeft') || h.has('KeyA') ? 1 : 0), y = (h.has('ArrowDown') || h.has('KeyS') ? 1 : 0) - (h.has('ArrowUp') || h.has('KeyW') ? 1 : 0); if (this.stick) [x, y] = this.stick; else if (x && y) { x *= .707; y *= .707 }
      const top = s.pulling >= 0 ? 235 : this.stick ? 780 : 620, k = 1 - Math.exp(-dt * (this.stick ? 16 : 11)); this.v[0] += (x * top - this.v[0]) * k; this.v[1] += (y * top - this.v[1]) * k; this.cell ??= [s.width / 2, s.height / 2]; this.cell[0] = Math.max(-6, Math.min(s.width + 6, this.cell[0] + this.v[0] * dt)); this.cell[1] = Math.max(-6, Math.min(s.height + 6, this.cell[1] + this.v[1] * dt)); s.in_x = this.cell[0]; s.in_y = this.cell[1]
      if (h.has('KeyQ')) this.lamp = (this.lamp ?? s.lamp) - dt * 1.8; if (h.has('KeyE')) this.lamp = (this.lamp ?? s.lamp) + dt * 1.8
    } else { const p = g.gal.pick(this.nx, this.ny); if (p) { s.in_x = p[0]; s.in_y = p[1]; if (this.jump) { s.x = p[0]; s.y = p[1]; this.jump = false } } }
    if (s.rule === 8) s.in_x = s.width - s.in_x
    const on = g.set.hold === 'hover' && this.device === 'mouse' ? this.over : this.down || this.latch; s.in_down = live && on ? 1 : 0; if (this.roll && live) s.in_roll = 1; this.roll = false; if (g.set.autoroll && s.load >= .97) s.in_roll = 1
    s.in_lens = this.lens ? 1 : 0; s.in_rake = this.rake ? 1 : 0; s.in_retouch = this.retouch ? 1 : 0; s.in_assist = g.set.notear ? 1 : 0; if (this.rake) { if (this.lamp === null || this.device !== 'pad' && !this.held.has('KeyQ') && !this.held.has('KeyE') && s.pulling < 0) { const a = Math.atan2(s.in_y - s.height / 2, s.in_x - s.width / 2); if (Math.hypot(s.in_y - s.height / 2, s.in_x - s.width / 2) > 20) this.lamp = a } if (this.lamp !== null) s.in_lamp = this.lamp }
  }
}
