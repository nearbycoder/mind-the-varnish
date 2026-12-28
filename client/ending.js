// What is on the other side.
import * as THREE from 'three'
import { image, texture } from './assets.js'
import { h } from './ui.js'
import { canvases } from './sim.js'
const wait = ms => new Promise(r => setTimeout(r, ms)), ease = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t)
const ROLL = [['The Night Shift', 'by Augusta Vane\noil on canvas, two hundred years late'], ['Conserved by', 'Ines Marrow'], ['Night desk', 'Mr Pell'], ['With', 'The Dowager Duchess\nThe Lobster\nThe Cherub\nThe Pasture Regiment\nGrietje, with the Jug\nDoctor Quill\nThe Cat Who Did It\nThe Sisters Bellacourt\nLucian Thrale\nAugusta Vane'], ['Opposed by', 'Sir Erasmus Halloway, Benefactor'], ['A game by', 'nearbycoder'], ['Made with', 'Code, rules, shaders and score written by Claude\nPaintings and figures made with OpenAI image generation\nVoices and sounds made with OpenAI Sound\nInstruments from MuseScore General\nGame logic in Blood, pictures with three.js'], ['Thank you', 'for your patience with the varnish']]
export class Ending {
  constructor(g) { this.g = g; this.on = false; this.p = 0; this.smile = 0; this.t = 0 }
  async start() {
    if (this.on) return; this.on = true; const g = this.g, T = g.stage, U = T.out.uniforms; g.mode = 'ending'; g.ui.closeTrolley(); g.ui.hud.style.opacity = 0; g.ui.hud.inert = true; g.audio.hush = true; g.story.clear()
    const [a, b] = await Promise.all([image('real-ines.webp'), image('smile-real-ines.webp')]); this.tex = [texture(a), texture(b)]; U.tReal.value = this.tex[0]; U.tSmile.value = this.tex[1]; this.shot = T.snapshot(); await wait(900)
    this.wiping = true; g.audio.play('crack', { v: .6 }); await this.till(() => this.p >= 1, 9000); g.story.near = true; g.story.say('r_hello'); await this.said(); await wait(700); g.story.say('p_end'); await this.said(); this.smiling = true; g.story.say('r_end'); await this.said(); await wait(900); g.story.say('p_kettle'); await this.said(); await wait(1200)
    // Pull back to a white wall, in daylight, where the picture hangs.
    this.fade = 1; await wait(1400); this.wiping = this.smiling = false; this.p = 0; U.uReal.value = 0; g.gal.frameFinal(this.shot); T.room(4, true); g.gal.cut = true; g.audio.hush = false; this.fade = 0; this.credits()
  }
  till(f, max) { return new Promise(r => { const t = performance.now(), k = () => f() || performance.now() - t > max ? r() : setTimeout(k, 60); k() }) }
  said() { return this.till(() => !this.g.story.now && !this.g.story.q.length, 16000) }
  credits() {
    const g = this.g, roll = h('div', { class: 'roll' }, ROLL.map(([a, b]) => [h('h2', {}, a), h('p', {}, b.split('\n').flatMap((x, i) => i ? [h('br'), x] : [x]))]).flat()); this.el = h('div', { id: 'credits' }, roll); document.getElementById('layer').append(this.el); this.rollEl = roll; this.y = 0; this.skip = h('button', { class: 'act q', style: 'position:fixed;left:18px;bottom:18px;background:#f4e6c4;color:#33241a', onclick: () => this.finish() }, 'Close the credits'); this.el.append(this.skip); this.skip.style.pointerEvents = 'auto'; g.mode = 'credits'; g.focusSkip = this.skip; setTimeout(() => this.skip.focus({ preventScroll: true }), 50)
  }
  finish() { if (!this.el) return; this.el.remove(); this.el = null; const g = this.g; g.ui.hud.style.opacity = 1; g.ui.hud.inert = false; g.mode = 'done'; this.on = false; g.save(); g.story.once('p_post'); g.gallery() }
  frame(dt) {
    const U = this.g.stage.out.uniforms, T = this.g.stage; if (this.on || this.white > 0) { this.white = (this.white ?? 0) + ((this.fade ?? 0) - (this.white ?? 0)) * Math.min(1, dt * 2.4); T.white = this.white < .004 ? 0 : this.white } if (!this.on) return
    if (this.wiping) this.p = Math.min(1, this.p + dt / 6.5); U.uReal.value = this.p; this.smile += ((this.smiling ? 1 : 0) - this.smile) * Math.min(1, dt * 1.8); U.uSmile.value = this.smile
    if (this.wiping && this.p < 1) this.g.audio.loop('giant', .9, 1, .2)
    if (this.el) { this.y += dt * (this.g.input.down || this.g.input.latch ? 220 : 46); this.rollEl.style.transform = `translateY(${-this.y}px)`; if (this.y > this.rollEl.offsetHeight + innerHeight + 40) this.finish() }
  }
}
