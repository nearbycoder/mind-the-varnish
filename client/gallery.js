// Hangs the pictures, shows the simulation on the one being cleaned, and
// puts everybody who is helping where they ought to be.
import * as THREE from 'three'
import { K, canvases } from './sim.js'
import { ART, image, texture, guidePixels } from './assets.js'
import { CELL, pictureMaterial, frameGeometry, giltMaterial, FRAME_W } from './easel.js'
import { Puppet, Lap } from './puppet.js'
import { Swab, Sparks, Film, Troops, Trolley, Furniture } from './props.js'

export const MIXES = [null, { name: 'Suds', c: [.75, .95, 1] }, { name: 'Fizz', c: [.45, 1, .75] }, { name: 'Weep', c: [.95, .85, .35] }, { name: 'Creep', c: [.75, .45, 1] }, { name: 'Poultice', c: [.95, .6, .75] }, { name: 'Smoulder', c: [1, .42, .10] }]
const FIG_OF = { cherub: 'putto', soldiers: null }
const PINCH = [.18, .06] // where the fingers close, in the arm's own picture
const NAMES = ['duchess', 'lobster', 'cherub', 'soldiers', 'maid', 'astronomer', 'cat', 'sisters', 'poet', 'augusta']
const SIZE = { duchess: .92, lobster: .62, cherub: .5, maid: .84, astronomer: .86, cat: .52, sisters: .84, poet: .86, augusta: .86 }
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt))

// A brass plate with the title cut into it.
function engraved(t) { const c = document.createElement('canvas'); c.width = 620; c.height = 100; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 620, 100); g.addColorStop(0, '#8d6428'); g.addColorStop(.45, '#c79a4e'); g.addColorStop(1, '#7d5620'); x.fillStyle = g; x.fillRect(0, 0, 620, 100); x.strokeStyle = '#4b3010'; x.lineWidth = 3; x.strokeRect(9, 9, 602, 82); for (const a of [22, 598]) { x.beginPath(); x.arc(a, 50, 5, 0, 7); x.fillStyle = '#4b3010'; x.fill() } x.font = '40px Fell, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#e8c98a'; x.fillText(t, 310, 54, 530); x.fillStyle = '#2f1c08'; x.fillText(t, 310, 52, 530); const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; m.anisotropy = 4; return m }

function soft() { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.45, 'rgba(255,255,255,.62)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c) }

// Which layout a window gets: 'low' for a phone on its side, 'slim' for one held
// upright, '' for the rest. style.css asks the same questions; never both at once.
export const shape = (w, h) => w >= 480 && (h <= 480 || w <= 760 && h <= 560 && w > h) ? 'low' : w <= 760 ? 'slim' : ''
export class Gallery {
  constructor(stage, sim, tex) {
    this.st = stage; this.sim = sim; this.tex = tex; this.group = new THREE.Group(); stage.scene.add(this.group)
    this.x = []; let x = 0; canvases.forEach((c, i) => { const w = c.w * CELL; if (i) x += canvases[i - 1].w * CELL / 2 + w / 2 + 1.75 + (i === 5 || i === 10 || i === 15 ? 1.6 : 0); this.x.push(x) }); this.x[18] += 3
    this.y = canvases.map(c => c.h * CELL > 2.3 ? 1.98 : 2.02); this.hung = new Map(); this.puppets = new Map(); this.cur = -1; this.mode = 'work'; this.walk = 0
    this.mat = pictureMaterial(); this.mat.uniforms.tCrackle.value = tex.crackle
    const mk = () => { const t = new THREE.DataTexture(new Uint8Array(512 * 512 * 4), 512, 512, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t }
    this.L = mk(); this.F = mk(); this.G = mk(); this.G.minFilter = this.G.magFilter = THREE.NearestFilter; this.mat.uniforms.tLayers.value = this.L; this.mat.uniforms.tFx.value = this.F
    this.pic = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat); this.pic.receiveShadow = true; this.group.add(this.pic)
    this.swab = new Swab(); this.swab2 = new Swab(); this.swab2.root.visible = false; this.group.add(this.swab.root, this.swab2.root); this.sparks = new Sparks(); this.group.add(this.sparks.mesh)
    this.film = new Film(); this.film.u.tGuide.value = this.G; this.group.add(this.film.mesh)
    // The lifted corner of a loose film: a ragged dog-ear, curling back to show
    // the bare underside of the paint.
    const under = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 128, 0); g.addColorStop(0, '#f2dcb0'); g.addColorStop(.22, '#c69a5c'); g.addColorStop(.5, '#7d5329'); g.addColorStop(1, '#4a2e16'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); for (let k = 0; k < 128; k += 3) { x.fillStyle = `rgba(60,34,12,${.10 + .10 * Math.random()})`; x.fillRect(k, 0, 1, 128); x.fillRect(0, k, 128, 1) } for (let k = 0; k < 60; k++) { x.fillStyle = `rgba(${k % 2 ? '255,240,205' : '70,40,16'},.22)`; x.fillRect(Math.random() * 128, Math.random() * 128, 2 + Math.random() * 7, 1.5) } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t })()
    this.tabs = Array.from({ length: 6 }, (_, n) => {
      const g = new THREE.PlaneGeometry(1, 1, 18, 8), p = g.attributes.position, L = .25, R = .062
      for (let i = 0; i < p.count; i++) { const u = p.getX(i) + .5, v = p.getY(i) * 2, a = (1 - u) * L / R, rag = 1 + .10 * Math.sin(u * 23 + n * 2 + (v > 0 ? 1.7 : 0)) + .06 * Math.sin(u * 51 + n), wide = (.012 + .105 * u ** .75) * rag; p.setXYZ(i, .05 - R * Math.sin(Math.min(a, 2.7)) + Math.max(0, a - 2.7) * R * .9, v * wide + (1 - u) * .015, R * (1 - Math.cos(Math.min(a, 2.7))) + .004 + Math.max(0, a - 2.7) * R * .25) }
      g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: under, roughness: .55, side: THREE.DoubleSide, emissive: 0xffc070, emissiveMap: under, emissiveIntensity: .1 })); m.visible = false; m.castShadow = true; this.group.add(m); return m
    })
    const starM = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.1, 1.2) }); this.stars = Array.from({ length: 5 }, () => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .021 : .052; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r) } const m = new THREE.Mesh(new THREE.ShapeGeometry(s), starM.clone()); m.visible = false; this.group.add(m); return m })
    this.trolley = new Trolley(stage.brass); this.group.add(this.trolley.root); this.furniture = new Furniture(stage.brass, this.x, canvases.map(c => c.w * CELL + 2 * FRAME_W), i => i < 5 ? 0 : i < 10 ? 1 : i < 15 ? 2 : 3); this.group.add(this.furniture.root); this.time = 0; this.zoom = 1; this.out = 0; this.inset = [0, 0, 0, 0]; this.voice = {}; this.coming = null; this.drops = []; this.tip = V(); this.handAt = V(0, 0, .3); this.lens = 0; this.glow = 0; this.gilt = 0; this.depth = 0; this.arm = null; this.armFade = 1
  }
  cx(c) { return this.x[c] }
  // Surface cells to world.
  at(x, y, z = .02, out = V()) { const c = canvases[this.cur]; return out.set(this.x[this.cur] + (x - c.w / 2) * CELL, this.y[this.cur] - (y - c.h / 2) * CELL, z) }
  // A ray through the screen, answered in cells.
  pick(nx, ny) {
    const c = canvases[this.cur]; if (!c) return null; const p = V(nx, ny, .5).unproject(this.st.cam), o = this.st.cam.position; p.sub(o); const t = (.015 - o.z) / p.z; if (t < 0) return null; p.multiplyScalar(t).add(o)
    return [(p.x - this.x[this.cur]) / CELL + c.w / 2, c.h / 2 - (p.y - this.y[this.cur]) / CELL]
  }
  async figure(name) {
    const n = FIG_OF[name] ?? name; if (!ART.figures[n]) return null // the toy soldiers march out on their own
    if (this.puppets.has(name)) return this.puppets.get(name)
    const p = (async () => { const info = ART.figures[n], [img, talk] = await Promise.all([image(`fig-${n}.webp`), info?.box ? image(`talk-${n}.webp`) : null]); const map = texture(img); map.generateMipmaps = true; const q = new Puppet(n, img, map, info, talk ? texture(talk) : null, this.st.T.grid); if (info?.lap) { const li = await image(`lap-${n}.webp`); q.lap = new Lap(li, texture(li), info.lap, n === 'founder', this.st.T.grid * .7 | 0); q.root.add(q.lap.root) } q.id = name; q.root.visible = false; this.group.add(q.root); return q })()
    this.puppets.set(name, p); const q = await p; this.puppets.set(name, q); return q
  }
  pup(name) { const p = this.puppets.get(name); return p instanceof Promise ? null : p }
  // Fourteen gets its real name once you can read the signature.
  plateName(i) { return i === 14 && this.sim.arr('done', 14) ? 'The Night Shift' : canvases[i].title }
  async hang(i) {
    if (i < 0 || i > 18 || this.hung.has(i)) return this.hung.get(i); const c = canvases[i], w = c.w * CELL, h = c.h * CELL, g = new THREE.Group(); g.position.set(this.x[i], this.y[i], 0)
    const m = giltMaterial(this.tex.gilt); const fr = new THREE.Mesh(frameGeometry(w, h, this.st.T.frame, i), m); fr.castShadow = fr.receiveShadow = true; g.add(fr)
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(.62, .1, .02), [0, 1, 2, 3, 4, 5].map(k => k === 4 ? new THREE.MeshStandardMaterial({ map: engraved(this.plateName(i)), roughness: .38, metalness: .25 }) : this.st.brass)); plaque.position.set(0, -h / 2 - .43, .014); g.add(plaque)
    const o = { g, fr, m, i, plaque, pic: null, dust: 0, sconces: [this.st.addSconce(this.x[i] - w / 2 - .88)] }; this.hung.set(i, o); this.group.add(g); if (i === 18 || canvases[i + 1] && (i === 4 || i === 9 || i === 14)) o.sconces.push(this.st.addSconce(this.x[i] + w / 2 + .9)); return o
  }
  // Pictures other than the one on the easel: a simple material with dust.
  async dress(i, state) {
    const o = this.hung.get(i); if (!o || o.state === state) return; o.state = state; const c = canvases[i]; if (i === 14 && state === 'done' && !o.named) { o.named = true; o.plaque.material[4].map = engraved(this.plateName(14)) }
    if (o.pic) { o.pic.visible = state !== 'easel'; if (state === 'easel') return }
    if (state === 'easel') return
    if (!o.pic) { const m = pictureMaterial(); m.uniforms.tCrackle.value = this.tex.crackle; m.uniforms.uCells.value.set(c.w, c.h); o.pic = new THREE.Mesh(new THREE.PlaneGeometry(c.w * CELL, c.h * CELL), m); o.pic.receiveShadow = true; o.g.add(o.pic) }
    const u = o.pic.material.uniforms, low = 640 / Math.max(c.w, c.h)
    if (state === 'dirty') { u.tLayers.value = this.filth ??= (() => { const n = 64, d = new Uint8Array(n * n * 4); for (let k = 0; k < n * n; k++) d.set([150 + Math.random() * 60, 120, 110, 0], k * 4); const t = new THREE.DataTexture(d, n, n); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t })() } else u.tLayers.value = this.clear ??= (() => { const t = new THREE.DataTexture(new Uint8Array(4), 1, 1); t.needsUpdate = true; return t })()
    const lowerPic = this.sim.arr('choice', i) === 1; const name = lowerPic ? c.art + '-film' : c.art
    const img = await image(name + '.webp'); if (o.state !== state) return
    u.tBase.value = texture(img, { w: Math.round(c.w * low), h: Math.round(c.h * low) }); u.tEmpty.value = u.tBase.value
    if (state === 'done' && ART.canvases[c.art].empty && !lowerPic) { u.tEmpty.value = texture(await image(c.art + '-empty.webp'), { w: Math.round(c.w * low), h: Math.round(c.h * low) }); u.uOut.value = 1 }
    if (state === 'done' && ART.canvases[c.art].film && !lowerPic && !this.sim.arr('found', i)) this.cover(i, u)
  }
  // Augusta stays painted out of the pictures you have not peeled yet.
  async cover(i, u) { const c = canvases[i]; if ([10, 11, 13, 17].includes(i)) return; const g = await guidePixels(c.art, c.w, c.h); const d = new Uint8Array(512 * 512 * 4); for (let k = 0; k < d.length; k += 4) if (g[k + 2] === 6) d[k + 3] = 255; const t = new THREE.DataTexture(d, 512, 512); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; u.tLayers.value = t; u.tFilm.value = texture(await image(c.art + '-film.webp'), { w: c.w, h: c.h }); u.uFilmOn.value = 1 }
  async load(i) { const c = canvases[i], a = ART.canvases[c.art]; const [b, e, f, g] = await Promise.all([image(c.art + '.webp'), a.empty ? image(c.art + '-empty.webp') : null, a.film ? image(c.art + '-film.webp') : null, guidePixels(c.art, c.w, c.h)]); return { b, e, f, g } }
  // Put canvas i on the easel. The simulation must be opened by the caller.
  async mount(i) {
    const c = canvases[i], a = await this.load(i), u = this.mat.uniforms; await this.hang(i)
    for (const k of ['tBase', 'tEmpty', 'tFilm']) { const t = u[k].value; if (t?.isTexture && t.image?.width > 1) t.dispose() }
    u.tBase.value = texture(a.b); u.tEmpty.value = a.e ? texture(a.e) : u.tBase.value; u.tFilm.value = a.f ? texture(a.f) : u.tBase.value; u.uFilmOn.value = a.f ? 1 : 0
    this.G.image.data.set(a.g); this.G.needsUpdate = true; const old = this.hung.get(this.cur); this.cur = i
    if (old && old.i !== i) this.dress(old.i, this.sim.arr('done', old.i) ? 'done' : 'dirty')
    this.dress(i, 'easel'); u.uCells.value.set(c.w, c.h); this.film.u.uCells.value.set(c.w, c.h); this.film.u.tFilm.value = u.tFilm.value; this.film.mesh.position.set(this.x[i], this.y[i], 0)
    this.pic.geometry.dispose(); this.pic.geometry = new THREE.PlaneGeometry(c.w * CELL, c.h * CELL, i === 15 ? 96 : 1, i === 15 ? 60 : 1); this.pic.position.set(this.x[i], this.y[i], 0)
    this.out = 0; this.sitter = null; this.act = i < 5 ? 0 : i < 10 ? 1 : i < 15 ? 2 : 3; this.st.room(this.museum ? 4 : this.act); this.perch = null; this.gilt = 0; this.falling = 0
    for (const [k, o] of this.hung) if (Math.abs(k - i) > 3) { this.group.remove(o.g); o.fr.geometry.dispose(); o.sconces.forEach(s => this.st.sconces.remove(s)); this.hung.delete(k) }
    ;(async () => { for (const k of [i + 1, i - 1, i + 2, i - 2]) if (canvases[k] && k !== 18) { await this.hang(k); await this.dress(k, this.sim.arr('done', k) ? 'done' : 'dirty') } const nx = canvases[i + 1]; if (nx) this.load(i + 1).catch(() => {}) })().catch(() => {})
    this.st.wallMat.uniforms.uBox.value.set(this.x[i], this.y[i], c.w * CELL / 2 + FRAME_W, c.h * CELL / 2 + FRAME_W)
    if (a.e && !this.sim.staff(c.sitter === 99 ? 9 : c.sitter, 'awake')) this.figure({ bishop: 'sisters', hunt: 'poet' }[canvases[i].art] ?? canvases[i].art).catch(() => {})
    this.upload(true); return a.g
  }
  upload(all) {
    const s = this.sim, gl = this.st.r.getContext(), P = K.PLANE
    if (all) { this.L.image.data.set(s.cells.subarray(0, P)); this.F.image.data.set(s.cells.subarray(P, P * 2)); this.L.needsUpdate = this.F.needsUpdate = true; for (let i = 0; i < 64; i++) s.setArr('rows', i, 0); return }
    // Only the bands of rows the simulation touched go to the GPU.
    const props = this.st.r.properties; const tl = props.get(this.L).__webglTexture, tf = props.get(this.F).__webglTexture; if (!tl || !tf) return
    let from = -1; const runs = []; for (let i = 0; i <= 64; i++) { const d = i < 64 && s.arr('rows', i) > 0; if (d) { s.setArr('rows', i, 0); if (from < 0) from = i } else if (from >= 0) { runs.push([from, i]); from = -1 } }
    if (!runs.length) return
    this.st.r.state.activeTexture(gl.TEXTURE0); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4)
    for (const [t, o] of [[tl, 0], [tf, P]]) { this.st.r.state.bindTexture(gl.TEXTURE_2D, t); for (const [a, b] of runs) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, a * 8, 512, (b - a) * 8, gl.RGBA, gl.UNSIGNED_BYTE, s.cells, o + a * 8 * 2048) }
    this.st.r.state.unbindTexture()
  }
  frameFinal(tex) { const u = this.mat.uniforms; for (const k of ['tBase', 'tEmpty', 'tFilm']) u[k].value = tex; u.uFilmOn.value = 0; u.uGlow.value = 0; this.final = true; this.L.image.data.fill(0); this.F.image.data.fill(0); this.L.needsUpdate = this.F.needsUpdate = true; this.mode = 'final' }
  // --- camera ------------------------------------------------------------
  frameShot(dt, vw, vh) {
    const c = canvases[this.cur], w = c.w * CELL, h = c.h * CELL, [l, r, t, b] = this.inset, aw = Math.max(80, vw - l - r), ah = Math.max(80, vh - t - b), cam = this.st.cam
    const tan = Math.tan(cam.fov * Math.PI / 360), va = aw / ah, sideRoom = va > (w / h) * 1.32; let needW = w + 2 * FRAME_W + (sideRoom ? 1.45 : .16), needH = h + 2 * FRAME_W + (sideRoom ? .62 : this.perchTop ? .92 : .28)
    const kind = shape(vw, vh); if (kind === 'low') needH = h + 1.15 * FRAME_W // a short screen: let the frame run off, keep the picture
    let dist = Math.max(needH / (2 * tan * ah / vh), needW / (2 * tan * cam.aspect * aw / vw)) / this.zoom, ex = this.x[this.cur], ey = this.y[this.cur] + (shape(vw, vh) === 'low' ? .02 : sideRoom ? -.12 : this.perchTop ? .30 : .03), ax = ex, ay = ey, ez = dist
    let sx = (l - r) / vw, sy = (t - b) / vh
    if (this.mode === 'walk') { ex = this.walkX - 3.1; ez = 4.7; ey = 1.9; ax = this.walkX + 1.6; ay = 1.85; if (vw < vh) { let b = 0; this.x.forEach((x, i) => { if (Math.abs(x - this.walkX) < Math.abs(this.x[b] - this.walkX)) b = i }); ez = Math.max(4.2, (canvases[b].w * CELL + 2 * FRAME_W + .3) / (2 * tan * cam.aspect)); ex = this.walkX - .9; ax = this.walkX; ay = 1.6 } sx = sy = 0 }
    if (this.mode === 'pull') { ez = dist * 1.6; ey = 1.9; ex -= 1.9; ax += .9 }
    // Finished: step back and look down the wall at everything done so far.
    if (this.mode === 'admire') { const k = this.cur ? 1 : -1, near = Math.max(4.1, dist * 1.12); if (va > 1) { ex += k * near * .50; ez = near; ey = 1.62; ax -= k * .62; ay = Math.min(ay, 1.78) } else { ex += k * near * .24; ez = near * 1.12; ey = 1.7; ax -= k * .1 } }
    if (this.mode === 'final') { const side = kind === 'slim' ? 0 : 1; ez = dist * (side ? 1.75 : 1.12); ex += side * (kind === 'low' ? 1.1 : .55); ax = ex; ey = ay = side ? 1.95 : 1.42 }
    if (this.push) { ez *= 1 - .16 * this.push; ey += .05 * this.push }
    if (this.cut) dt = Math.max(dt, .1); const k = this.cut ? 1e3 : this.mode === 'work' ? 3.4 : this.mode === 'admire' ? 1.5 : 2.2; this.cut = false; const s = this.st, sway = this.calm ? 0 : 1
    s.eye.set(damp(s.eye.x, ex + Math.sin(this.time * .21) * .03 * sway + (this.lx ?? 0), k, dt), damp(s.eye.y, ey + Math.sin(this.time * .17) * .02 * sway + (this.ly ?? 0), k, dt), damp(s.eye.z, ez, k, dt)); s.aim.set(damp(s.aim.x, ax, k, dt), damp(s.aim.y, ay, k, dt), 0)
    this.sx = damp(this.sx ?? sx, sx, 5, dt); this.sy = damp(this.sy ?? sy, sy, 5, dt); cam.updateProjectionMatrix(); cam.projectionMatrix.elements[8] = -this.sx; cam.projectionMatrix.elements[9] = this.sy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); this.sideRoom = sideRoom
  }
  // Where people sit: along the top of the frame with their feet over the gilt,
  // or on studio stools beside a tall picture. [x, waist height, depth, turn, stool]
  seats() {
    const c = canvases[this.cur], w = c.w * CELL / 2 + FRAME_W, h = c.h * CELL / 2 + FRAME_W, X = this.x[this.cur], Y = this.y[this.cur]
    return this.sideRoom ? [[X - w - .50, .58, .62, .30, 1], [X + w + .56, .58, .56, -.30, 1], [X + w + 1.36, .58, .86, -.42, 1], [X - w - 2.15, .58, .98, .42, 1], [X + w + 2.1, .58, 1.2, -.5, 1], [X - w - 1.3, .58, 1.5, .5, 1]]
      : [[X - w * .60, Y + h - .03, .05, .16, 0], [X + w * .60, Y + h - .03, .05, -.16, 0], [X, Y + h - .03, .05, 0, 0], [X - w * .30, Y + h - .03, .03, .08, 0], [X + w * .30, Y + h - .03, .03, -.08, 0], [X + w * .86, Y + h - .03, .03, -.2, 0]]
  }
  seated() { const s = this.sim, m = new Map(), S = this.seats(); for (const [n, i] of [['duchess', 0], ['maid', 4], ['astronomer', 5], ['sisters', 7], ['poet', 8], ['augusta', 9]]) if (s.staff(i, 'awake') > 0 && (s.staff(i, 'post') === 1 || s.staff(i, 'post') === 0 && s.has('OPENHOUSE')) && s.rule !== 1) m.set(n, S[Math.min(m.size, S.length - 1)]); return m }
  // On a frame people tuck themselves up small, so their feet stay off the picture.
  size(p, seat) { return (SIZE[p.id] ?? .85) * (seat && !seat[4] ? .74 : 1) }
  sitAt(p, y, seat) { const L = p.lap; return L ? y + (.30 * L.h * (seat[4] ? 1 : .66) - L.up) * this.size(p, seat) + .03 : y }
  // A paint-spattered three-legged stool, made when somebody first needs one.
  stool(p, seat, show) {
    if (!seat?.[4]) { if (p.stool) p.stool.visible = false; if (p.blob) p.blob.visible = false } else if (!p.stool) {
      const g = p.stool = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ color: 0x6b4022, roughness: .55 }), top = new THREE.Mesh(new THREE.CylinderGeometry(.23, .21, .05, 28), wood); top.position.y = .555; g.add(top)
      for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5, l = new THREE.Mesh(new THREE.CylinderGeometry(.019, .026, .58, 8), wood); l.position.set(Math.cos(a) * .17, .27, Math.sin(a) * .17); l.rotation.set(Math.sin(a) * .13, 0, -Math.cos(a) * -.13); g.add(l) } g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true }); this.group.add(g)
    }
    if (p.stool && seat?.[4]) { p.stool.visible = show > .3; p.stool.position.set(seat[0], seat[1] - .58, seat[2] - .02); p.stool.scale.setScalar(Math.min(1, show * 1.2)) }
    if (!p.shade) { p.shade = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.softTex ??= soft(), transparent: true, depthWrite: false, color: 0 })); p.shade.renderOrder = 1; this.group.add(p.shade) }
    const S = p.shade; S.visible = !!seat && show > .2; if (S.visible) { const sz = this.size(p, seat); if (seat[4]) { S.rotation.set(-Math.PI / 2, 0, 0); S.position.set(seat[0], .012, seat[2] + .06); S.scale.set(sz * 1.25, .85, 1); S.material.opacity = .62 * show } else { S.rotation.set(-.12, 0, 0); S.position.set(seat[0] + .015, seat[1] - .16, .185); S.scale.set(sz * .98, .42, 1); S.material.opacity = .72 * show } }
  }
  perches() {
    const c = canvases[this.cur], w = c.w * CELL / 2 + FRAME_W, h = c.h * CELL / 2 + FRAME_W, X = this.x[this.cur], Y = this.y[this.cur]
    // [x, y, turn]: over the top edge, or leaning out round a side.
    const top = [[-w * .62, h - .10, .10], [w * .62, h - .10, -.10], [0, h - .10, 0], [-w * .3, h - .1, .04], [w * .3, h - .1, -.04]], side = [[-w + .12, -h * .04, .66], [w - .12, -h * .04, -.66], [-w + .12, -h * .78, .56], [w - .12, -h * .78, -.56], [0, h - .1, 0]]
    return (this.sideRoom ? side : top).map(([x, y, t]) => [X + x, Y + y, t])
  }
  // --- every frame ---------------------------------------------------------
  update(dt, input) {
    const s = this.sim, st = this.st, u = this.mat.uniforms, c = canvases[this.cur]; this.time += dt; if (!c) return
    this.upload(false); u.uTime.value = this.time; u.uMix.value = s.mix; const mx = MIXES[s.mix]; if (mx) u.uReact.value.setRGB(...mx.c)
    const win = [2, 6, 12, 15].includes(this.cur), prog = 1 - s.left / s.total_dirt; this.glow = damp(this.glow, win && s.finish > 0 ? .42 : win ? Math.max(0, prog - .45) * .4 : this.cur === 18 ? .55 * prog : .03, 1.2, dt); u.uGlow.value = this.glow; u.uHunt.value = damp(u.uHunt.value, s.finish <= 0 && !s.save_mark ? Math.max(0, Math.min(1, (.115 - s.left / s.total_dirt) / .05)) : 0, 2, dt)
    let day = 0; for (const k of [2, 6, 12, 15]) if (s.arr('done', k)) day++; st.dayK = damp(st.dayK ?? 0, day * .10 + this.glow * .3, 1, dt); st.day.position.set(this.x[this.cur], 2, 1.2); st.day.intensity = this.glow * 5
    this.lens = damp(this.lens, input.lens ? (s.has('N_LENS') ? 104 : 56) : 0, 9, dt); u.uLens.value.set(s.x / c.w, 1 - s.y / c.h, this.lens, 0)
    const sp = Math.min(1, s.spot_time) * (s.spot_time > 0 && s.finish <= 0 ? 1 : 0); u.uSpot.value.set(s.spot_x / c.w, 1 - s.spot_y / c.h, s.spot_r * (1 + .03 * Math.sin(this.time * 5)), sp)
    this.gilt = damp(this.gilt, s.gilt, 4, dt); const H = this.hung.get(this.cur); if (H) { H.m.uniforms.uGilt.value = s.finish >= 1 || s.arr('done', this.cur) ? Math.max(this.gilt, .999) : this.gilt; H.m.uniforms.uFlash.value *= Math.exp(-dt * 2) }
    for (const [i, o] of this.hung) if (i !== this.cur && o.pic) { const pu = o.pic.material.uniforms; pu.uDust.value = o.state === 'done' ? s.arr('dust', i) : 0; pu.uGlow.value = o.state === 'done' && [2, 6, 12, 15].includes(i) ? .55 : o.state === 'done' && (this.museum || this.mode === 'walk' || this.mode === 'admire') ? .38 : .02; o.m.uniforms.uGilt.value = o.state === 'done' ? 1 : 0 }
    this.st.setLamp(this.x[this.cur], this.y[this.cur], c.w * CELL, c.h * CELL, input.rake ? s.lamp : 3.95, damp(this.st.low ?? 0, input.rake ? 1 : 0, 5, dt)); st.candle[0].position.set(this.x[this.cur] - c.w * CELL / 2 - .88, 3, .45); st.candle[1].position.set(this.x[this.cur] + c.w * CELL / 2 + .9, 3, .45)
    this.depth = damp(this.depth, this.cur === 15 && this.inside ? 1 : 0, 1.5, dt); u.uDepth.value = this.depth
    { const T = this.trolley.root; T.visible = this.sideRoom && this.mode !== 'none'; const tx = this.x[this.cur] - c.w * CELL / 2 - FRAME_W - 1.36; T.position.set(Math.abs(T.position.x - tx) > 6 ? tx : damp(T.position.x, tx, 3, dt), 0, .62); T.rotation.y = .16 + (tx - T.position.x) * .05; this.trolley.update(s, this.time) }
    this.furniture.update(this.cur, this.mode === 'walk' || this.mode === 'final'); this.hands(dt, input); this.peel(dt); this.crew(dt); this.extras(dt); this.sparks.update(dt); this.sparks.mat.uniforms.uH.value = st.H * 1.6
  }
  hands(dt, input) {
    const s = this.sim, st = this.st, S = this.swab, c = canvases[this.cur], r = s.radius * CELL * (this.cur === 15 ? 2.3 - 1.6 * s.y / c.h : 1), down = s.down > 0 || s.glide > 0; this.at(s.x, s.y, 0, this.tip); this.tip.z = -.1 * 0
    this.lift = damp(this.lift ?? 0, down ? .0 : .07, 16, dt); const press = s.press
    // The stick gets longer the higher you work, so the hand stays low and out of the picture.
    const cam = st.cam, zh = .42, k0 = V(0, -1 + 2 * (this.inset?.[3] ?? 0) / innerHeight * .55, .5).unproject(cam).sub(cam.position), yb = cam.position.y + k0.y * (zh - cam.position.z) / k0.z, foot = this.y[this.cur] - c.h * CELL / 2 - FRAME_W, rel = 1 - s.y / c.h
    const hy = Math.max(yb + .24, Math.min(this.tip.y - .30, Math.min(foot + .06 + rel * .30, yb + .80))), hand = V(this.tip.x + .16 + (this.tip.y - hy) * .20 - (s.x / c.w - .5) * .22, hy, zh); const dir = hand.clone().sub(this.tip).normalize(), L = hand.distanceTo(this.tip)
    this.handAt.lerp(hand, 1 - Math.exp(-dt * 26)); const spinTo = s.side * 2.1 + (s.load > 0 ? s.load * .3 : 0); S.spin = damp(S.spin, spinTo, 15, dt)
    S.root.visible = this.mode === 'work' && !input.hideHand && !(input.lens && !down); S.u.uLoad.value = damp(S.u.uLoad.value, s.in_retouch ? 0 : s.load, 20, dt); const top = s.top_layer; const G = [[.05, .042, .04], [.20, .105, .04], [.46, .27, .06], [.35, .22, .15]][top] ?? [.1, .07, .04]; S.u.uGrime.value.lerp(new THREE.Color(...G), .06); S.u.uGold.value = damp(S.u.uGold.value, s.fresh > 0 ? 1 : 0, 8, dt); S.place(this.tip, this.handAt, r * (s.has('WAD') ? .8 : 1) * (1 - .12 * press), this.lift + r * .25)
    const twin = s.has('BOTH') || s.has('TWIN'); this.swab2.root.visible = twin && S.root.visible && down; if (twin) { const a = s.clock * 9, t2 = s.has('BOTH') ? this.at(c.w - s.x, s.y, 0) : this.at(s.x + Math.cos(a) * s.radius * 1.7, s.y + Math.sin(a) * s.radius * 1.7, 0); this.swab2.u.uLoad.value = S.u.uLoad.value; this.swab2.u.uGrime.value.copy(S.u.uGrime.value); this.swab2.spin = -S.spin; const h2 = s.has('BOTH') ? t2.clone().add(V(-dir.x * L, dir.y * L, dir.z * L)) : this.handAt; this.swab2.place(t2, h2, r * .8, r * .25) }
    if (!this.arm && !this.armP) this.armP = (async () => { const img = await image('fig-forearm.webp'), p = new Puppet('forearm', img, texture(img), null, null, 72); this.group.add(p.root); p.root.traverse(o => { if (o.material) { o.material.depthTest = false; o.renderOrder = 5 } }); this.swab.root.traverse(o => { o.renderOrder = 6 }); this.arm = p })().catch(() => {})
    const A = this.arm; if (A) {
      A.root.visible = S.root.visible; const sc = 1.02, [pu, pv] = PINCH, rot = -.04 + (s.x / c.w - .5) * .16 + s.vx * .00005, px = (pu - .5) * A.asp * sc, py = (1 - pv) * sc
      A.root.scale.setScalar(sc); A.root.rotation.z = damp(A.root.rotation.z, rot, 10, dt); const cs = Math.cos(A.root.rotation.z), sn = Math.sin(A.root.rotation.z); A.root.position.set(this.handAt.x - (px * cs - py * sn), this.handAt.y - (px * sn + py * cs), this.handAt.z - .03)
      A.flat = 1; A.update(dt, {}); const work = down ? Math.min(1, Math.hypot(s.vx, s.vy) / 500) : 0; A.bones.handR.rotation.z = damp(A.bones.handR.rotation.z, (s.roll_lock > 0 ? .20 : 0) - s.vx * .00016 + Math.sin(this.time * 1.3) * .012, 14, dt); A.bones.foreR.rotation.z = damp(A.bones.foreR.rotation.z, s.vx * .00010, 9, dt); A.bones.handR.rotation.y = damp(A.bones.handR.rotation.y, s.vy * .0002 * work, 9, dt)
      const want = down && input.ghost ? .4 : 1; this.armFade = damp(this.armFade, want, 8, dt); A.mat.uniforms.uFadeP.value = this.armFade > .97 ? 1 : this.armFade
    }
  }
  peel(dt) {
    const s = this.sim, f = this.film, k = s.pulling; const dual = [10, 11, 13].includes(this.cur)
    if (k >= 0) { this.falling = 0; f.mesh.visible = true; f.u.uDual.value = dual ? 1 : 0; f.u.uZone.value = k + 1; f.u.uA.value.x = s.patch(k, 'angle'); f.u.uFront.value = s.patch(k, 'front'); f.u.uTense.value = damp(f.u.uTense.value, Math.min(1, s.patch(k, 'tension')), 12, dt); f.u.uR.value = 10; f.u.uFall.value = 0; this.lastPull = k }
    else if (f.mesh.visible) { this.falling += dt * 1.15; f.u.uFall.value = this.falling; if (this.falling > 1) f.mesh.visible = false }
    this.tabs.forEach((t, i) => { const on = s.patch(i, 'state') === 2 && s.finish <= 0; t.visible = on; if (on) { this.at(s.patch(i, 'tab_x'), s.patch(i, 'tab_y'), .02, t.position); t.rotation.z = -s.patch(i, 'angle'); const p = Math.sin(this.time * 4); t.scale.set(1 + .10 * p, 1, 1 + .28 * p); t.material.emissiveIntensity = .16 + .12 * p } })
  }
  // Everyone beside you, at their own scale and in their own manner.
  crew(dt) {
    const s = this.sim, st = this.st, c = canvases[this.cur], P = this.perches(); let slot = 0; const seats = this.seated(), S0 = this.seats(), names = ['duchess', 'lobster', 'cherub', 'soldiers', 'maid', 'astronomer', 'cat', 'sisters', 'poet', 'augusta']; let topUsed = false
    names.forEach((n, i) => {
      const awake = s.staff(i, 'awake') > 0, post = s.staff(i, 'post'), here = awake && s.rule !== 1 && (post === 1 || post === 0 && s.has('OPENHOUSE')) && this.mode !== 'none' && (this.mode !== 'final' || n === 'cat')
      if (i === 3) { this.march(here && s.finish <= 0, dt); return }
      let p = this.pup(n); if (awake && !p && (here || post === 2)) { if (!this.puppets.has(n)) this.figure(n).catch(() => {}); return } if (!p || p === this.sitter) { if (here && !['lobster', 'cherub', 'cat'].includes(n)) slot++; return }
      p.show ??= 0; const roams = n === 'lobster' || n === 'cherub' || n === 'cat'
      let onRound = null; if (!here && awake && post === 2) { const rc = s.staff(i, 'canvas'), o = this.hung.get(rc); if (o && rc !== this.cur && s.staff(i, 'busy') > 0) onRound = o }
      const shoved = s.foe_on > 0 && this.sideRoom && here && seats.get(n)?.[0] === S0[1][0]; const want = (here || onRound) && !shoved ? 1 : 0, where = here ? 'here' : onRound ? 'r' + onRound.i : p.where
      if (p.where !== where && p.show > .02) p.show = Math.max(0, p.show - dt * 4); else { p.where = where; p.show = damp(p.show, want, want ? 5 : 8, dt) }
      p.root.visible = p.show > .02; if (!p.root.visible) { if (p.stool) p.stool.visible = false; if (p.shade) p.shade.visible = false; if (here && !roams) slot++; return }
      const v = this.voice[n] ?? 0, o = { talk: v, talk2: n === 'sisters' ? this.voice.sisters2 ?? 0 : 0 }; const sz = (p.lap && here ? this.size(p, seats.get(n)) : SIZE[n]) * (.35 + .65 * p.show); p.root.scale.setScalar(sz); p.flat = .9
      const tx = s.staff(i, 'x'), ty = s.staff(i, 'y'), T = this.at(tx, ty, .03)
      if (onRound && where !== 'here') { const oc = canvases[onRound.i], hw = oc.w * CELL / 2 + FRAME_W, hh = oc.h * CELL / 2 + FRAME_W, sw = s.staff(i, 'sweep') % 1; p.root.position.set(this.x[onRound.i] + (sw - .5) * hw * 1.3, this.y[onRound.i] + (roams ? hh * .5 * Math.sin(sw * 9) : hh - .12) - (1 - p.show) * .5, roams ? .2 : .03); p.root.rotation.set(.12, 0, Math.sin(this.time * 3) * .06); o.reachL = [-.5 * p.asp + .1, .1 + .15 * Math.sin(this.time * 7)]; p.update(dt, o); return }
      if (!here && p.where !== 'here') { p.update(dt, o); return } // Fading out where they were working.
      if (n === 'lobster') { const k = s.staff(i, 'phase') * 2 * (c.w + c.h), e = k < c.w ? 0 : k < c.w + c.h ? 1 : k < 2 * c.w + c.h ? 2 : 3, off = [[0, .15], [.15, 0], [0, -.15], [-.15, 0]][e]; const q = this.at(tx, ty, .17); p.root.position.lerp(V(q.x + off[0], q.y + off[1] - .3 * sz, .19), .2); p.root.rotation.set(-.1, 0, Math.sin(this.time * 6) * .05); const w = Math.sin(this.time * 13) * .12; o.reachL = [-.24 + w, .42]; o.reachR = [.24 + w, .42]; o.yaw = Math.sin(this.time) * .3; this.cloth(p, e, w) }
      else if (n === 'cherub') { const q = this.at(tx, ty, .36); const vx = q.x - (p.px ?? q.x); p.px = q.x; p.face = damp(p.face ?? 1, vx > .0004 ? -1 : vx < -.0004 ? 1 : (p.face ?? 1), 4, dt); p.root.position.set(q.x, q.y - .1 + Math.sin(this.time * 2.2) * .03, .36); p.root.rotation.set(0, (1 - p.face) * .5 * 0, 0); p.root.scale.x = sz * (Math.abs(p.face) < .15 ? .15 * Math.sign(p.face || 1) : p.face); const near = Math.hypot(q.x - this.tip.x, q.y - this.tip.y); p.mat.uniforms.uFadeP.value = damp(p.mat.uniforms.uFadeP.value, near < .5 && s.down ? .4 : 1.01, 6, dt) }
      else if (n === 'cat') { const ph = s.staff(i, 'phase'), busy = s.staff(i, 'busy') > 0, home = V(P[1][0] - .55 * 0, P[1][1], .2); const k = busy ? Math.min(1, ph) : 0; if (busy) { p.from ??= p.root.position.clone(); const q = V(T.x + .16, T.y - .16, .1); p.root.position.lerpVectors(p.from, q, k); p.root.position.y += Math.sin(k * Math.PI) * .5; p.root.position.z = .12 + Math.sin(k * Math.PI) * .5; o.reachL = [-.4, .55 + .3 * k]; o.tilt = -.3 * k; p.hop.v = 2 } else { p.from = null; const sit = V(this.x[this.cur] + (c.w * CELL / 2) * .55, this.y[this.cur] + c.h * CELL / 2 + FRAME_W - .10, .06); p.rest = damp(p.rest ?? 0, s.staff(i, 'timer') < 2.2 ? 1 : 0, 6, dt); if (p.rest > .3) p.root.position.lerp(sit, .10); o.pitch = -.25; o.wag = 1 } p.root.rotation.set(0, 0, busy ? Math.sin(k * Math.PI) * .5 : 0) }
      else {
        const seat = p.seat = seats.get(n) ?? p.seat ?? S0[0], [x, y, z, turn] = seat; if (!this.sideRoom) topUsed = true; const toPic = Math.max(-1, Math.min(1, (T.x - x) * .5)), lean = -toPic * .07 + Math.sin(this.time * .7 + i) * .015, hop = Math.abs(p.hop.step(dt)) * .02
        p.root.rotation.set(.03, damp(p.root.rotation.y, this.mode === 'work' ? turn + toPic * .22 : Math.atan2(st.eye.x - x, st.eye.z - z) * .8, 4, dt), damp(p.root.rotation.z, lean, 5, dt)); p.root.position.set(x, this.sitAt(p, y, seat) + hop - (1 - p.show) * .25, z)
        const local = V().copy(T).sub(p.root.position).applyAxisAngle(V(0, 0, 1), -p.root.rotation.z).divideScalar(sz); const side = local.x < 0 ? 'L' : 'R', other = side === 'L' ? 'R' : 'L'; const rest = p.bones['hand' + side].userData.at, L = Math.hypot(local.x, local.y - .5), rx = local.x / (L || 1), ry = (local.y - .5) / (L || 1)
        const sh = p.bones['up' + side].userData.at; o['reach' + side] = [sh.x + rx * .42, sh.y + ry * .40 - .02]; if (n === 'duchess' && !(s.spot_time > 0)) delete o['reach' + side]
        o.yaw = Math.max(-.6, Math.min(.6, local.x * .5)); o.pitch = Math.max(-.35, Math.min(.35, ry * .4)); o.tilt = -lean * .5; o.lean = lean * 1.2; p.reach.wrist = Math.atan2(ry, rx)
        if (n === 'sisters') { o.reachL = [-.62 * 1, .35 + .06 * Math.sin(this.time * 6)]; o.reachR = [.62, .35 + .06 * Math.cos(this.time * 6)]; delete p.reach.wrist; o.yaw = .2 * Math.sin(this.time * .9); this.stick(p, 'L', this.at(tx, ty, .03), dt); this.stick(p, 'R', this.at(c.w - tx, ty, .03), dt) } else if (n !== 'duchess') this.stick(p, side, T, dt); else if (p.sticks) p.sticks.L && (p.sticks.L.root.visible = false)
      }
      p.update(dt, o); if (p.lap) { p.lap.update(dt, p.root.rotation.z, p.seat && !p.seat[4] ? .66 : 1); this.stool(p, here ? p.seat : null, p.show) } if (p.after) p.after()
    })
    this.perchTop = topUsed; this.climb(dt)
  }
  // A polishing rag, bunched where the claw grips it and trailing below.
  cloth(p, e, w) {
    if (!p.rag) {
      const g = new THREE.PlaneGeometry(1, 1, 18, 14), cv = document.createElement('canvas'), n = cv.width = cv.height = 64, c = cv.getContext('2d'); c.fillStyle = '#d9c39a'; c.fillRect(0, 0, n, n); c.fillStyle = '#a5443a'; for (const q of [8, 52]) { c.globalAlpha = .75; c.fillRect(q, 0, 4, n); c.fillRect(0, q, n, 4) } c.globalAlpha = .10; c.fillStyle = '#5b4020'; for (let i = 0; i < n; i += 2) { c.fillRect(i, 0, 1, n); c.fillRect(0, i, n, 1) } c.globalAlpha = .28; c.beginPath(); c.arc(36, 40, 11, 0, 7); c.fill(); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace
      p.rag = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, roughness: .95, side: THREE.DoubleSide, emissive: 0x1a120a })); p.root.add(p.rag); p.rag.castShadow = true; g.userData.uv = g.attributes.uv.array.slice()
    }
    const g = p.rag.geometry, P = g.attributes.position, uv = g.userData.uv; for (let i = 0; i < P.count; i++) { const u = uv[i * 2] * 2 - 1, v = 1 - uv[i * 2 + 1], open = .20 + .80 * Math.pow(v, .7), flap = Math.sin(v * 5 - this.time * 13) * .030 * v; P.setXYZ(i, u * .105 * open + flap + .018 * Math.sin(v * 9 + u * 2), -v * .23 - .035 * v * Math.cos(u * 3.1), .030 * Math.sin(u * 7 + v * 3 + this.time * 5) * open + .02 * v * Math.sin(this.time * 9)) } P.needsUpdate = true; g.computeVertexNormals(); p.rag.position.set(-.27 + w, .60, .17); p.rag.rotation.z = Math.sin(this.time * 13) * .22 - w * 1.4
  }
  // A helper's own swab: from the hand to wherever the simulation is wiping.
  stick(p, side, T, dt) { p.sticks ??= {}; const k = p.sticks[side] ??= (() => { const s = new Swab(); this.group.add(s.root); return s })(); for (const [n, s] of Object.entries(p.sticks)) if (n !== side && p.id !== 'sisters') s.root.visible = false; k.root.visible = p.root.visible && p.show > .5; const h = p.handWorld(side, V()); (k.tip ??= T.clone()).lerp(T, 1 - Math.exp(-dt * 20)); k.u.uLoad.value = .5; k.place(k.tip, h, .055, .02) }
  march(on, dt) {
    if (on && !this.troops) { if (!this.troopP) this.troopP = (async () => { const img = await image('fig-soldier.webp'); this.troops = new Troops(img, texture(img), 40); this.group.add(this.troops.mesh) })().catch(() => {}); return }
    if (!this.troops) return; let n = 0; if (on) for (let i = 0; i < 40; i++) { if (this.sim.troop(i, 'life') <= 0) continue; const x = this.sim.troop(i, 'x'), y = this.sim.troop(i, 'y'), c = canvases[this.cur]; if (x < -12 || x > c.w + 12) continue; const p = this.at(x, y + 11, .02); const d = this.sim.troop(i, 'lane'); this.troops.set(n++, p.x, p.y, .02 + (i % 5) * .004, .15, x * .28 + (i % 5) * .5, d, .35 + .12 * Math.sin(this.time * 8 + i)) } this.troops.done(n)
  }
  // The sitter peels off the canvas, gets some volume, says something, goes.
  async wake(name) { const p = await this.figure(name); if (!p) return; const a = ART.canvases[canvases[this.cur].art].sitter; if (!a) { return } this.sitter = p; this.sit = a; p.climb = 0; p.root.visible = true; p.show = 0; p.where = null; p.mat.uniforms.uFadeP.value = 1 }
  climb(dt) {
    const p = this.sitter; const u = this.mat.uniforms; if (!p) { u.uOut.value = this.out; return } const s = this.sim, c = canvases[this.cur], [x, y, w, h] = this.sit; p.climb += dt; const t = p.climb, W = c.w * CELL, H = c.h * CELL, ease = q => q <= 0 ? 0 : q >= 1 ? 1 : q * q * (3 - 2 * q)
    this.out = u.uOut.value = ease(t / .5); const vol = ease((t - .3) / 1.1), lean = ease((t - .8) / 1), hold = this.climbHold ?? 5.2, go = ease((t - hold) / .95); this.push = lean * (1 - go) * .7
    p.flat = .02 + vol * .95; const sz = h * H * (1 + .10 * lean); p.root.scale.setScalar(sz); p.root.position.set(this.x[this.cur] + (x + w / 2 - .5) * W, this.y[this.cur] + (.5 - y - h) * H - .02 * lean, .012 + lean * .16); p.root.rotation.set(lean * .16, Math.sin(t * 1.3) * .16 * lean, Math.sin(t * 1.1) * .03 * lean)
    // Out of the picture and over to a seat, in one undignified hop.
    const i = NAMES.indexOf(p.id), seat = this.seated().get(p.id), to = seat ? V(seat[0], this.sitAt(p, seat[1], seat), seat[2]) : this.at(this.sim.staff(i, 'x'), this.sim.staff(i, 'y'), .2); if (go > 0) { p.root.position.lerp(to, go); p.root.position.y += Math.sin(go * Math.PI) * .38; p.root.position.z += Math.sin(go * Math.PI) * .55; p.root.scale.setScalar(sz + (this.size(p, seat) - sz) * go); p.root.rotation.z += Math.sin(go * Math.PI * 2) * .16; if (seat) p.root.rotation.y = seat[3] * go } if (p.lap) { p.lap.update(dt, Math.sin(go * 9) * .3 * (1 - go), go > .02 ? seat && !seat[4] ? .66 : 1 : 0); this.stool(p, seat, go) }
    p.mat.uniforms.uFadeP.value = 1; p.update(dt, { talk: this.voice[p.id] ?? 0, talk2: this.voice.sisters2 ?? 0, asleep: t < .75, yaw: Math.sin(t * .9) * .35 * lean, pitch: Math.sin(t * .7) * .12 * lean, tilt: .06 * Math.sin(t * 1.7) * lean, gesture: Math.sin(t * 2.1) * .3 * lean })
    if (go >= 1) { this.sitter = null; this.push = 0; p.show = 1; p.where = 'here'; p.seat = seat; p.hop.v = 6; this.onSeat?.(p.id); p.mat.uniforms.uFadeP.value = 1; p.flat = .9; this.out = 1 }
  }
  extras(dt) {
    const s = this.sim, c = canvases[this.cur]
    this.stars.forEach((m, i) => { const on = i < s.stars_on && s.finish <= 0; m.visible = on; if (on) { this.at(s.arr('star_x', i), s.arr('star_y', i), .05, m.position); m.rotation.z = Math.sin(this.time * 1.4 + i) * .2; const h = s.arr('star_hit', i); m.scale.setScalar(h ? 1.7 : 1.15 + .2 * Math.sin(this.time * 3 + i)); m.material.color.setRGB(...(h ? [5, 3.4, 1.1] : [2, 1.8, 1.3])) } })
    // Sir Erasmus, with a varnish brush
    const foe = s.foe_on > 0; if (foe && !this.puppets.has('founder')) this.figure('founder').catch(() => {}); const f = this.pup('founder'); if (f && f !== this.sitter) { f.show = damp(f.show ?? 0, foe ? 1 : 0, foe ? 5 : 9, dt); f.root.visible = f.show > .03; if (f.root.visible) {
      // He stands on the floor beside the picture, or looms over the top edge where there is no floor to show.
      const T = this.at(s.foe_x, s.foe_y, .05), w = c.w * CELL / 2 + FRAME_W, h = c.h * CELL / 2 + FRAME_W, sc = this.sideRoom ? 1.02 : .8, L = f.lap, out = (1 - f.show) * (this.sideRoom ? .9 : .5), lean = this.sideRoom ? .10 + .10 * Math.max(0, Math.min(1, (this.x[this.cur] + w - T.x) / w)) : 0
      f.flat = .9; f.root.scale.setScalar(sc); f.root.rotation.set(.02, this.sideRoom ? -.34 : 0, damp(f.root.rotation.z, lean + Math.sin(this.time * 2.1) * .02, 6, dt))
      if (this.sideRoom) f.root.position.set(this.x[this.cur] + w + .62 + out, (L ? (L.h - L.up) * sc : .5) + .01, .72); else f.root.position.set(this.x[this.cur] + w * .45, this.y[this.cur] + h - .12 - out, .02)
      if (L) L.update(dt, f.root.rotation.z, this.sideRoom ? 1 : 0)
      const l = T.clone().sub(f.root.position).applyAxisAngle(V(0, 0, 1), -f.root.rotation.z).divideScalar(sc), n = Math.hypot(l.x, l.y - .5) || 1; f.update(dt, { reachL: [-.12 + l.x / n * .42, .5 + (l.y - .5) / n * .42], yaw: -.4, pitch: Math.max(-.3, Math.min(.3, (l.y - .5) * .3)), tilt: -.1, talk: this.voice.founder ?? 0 })
      if (!this.brush) { this.brush = new Swab(); this.brush.bud.material.color.set(0xb9791f); this.group.add(this.brush.root) } this.brush.root.visible = true; this.brush.u.uLoad.value = .2; this.brush.place(T, f.handWorld('L', V()), .11, .02) } else if (this.brush) this.brush.root.visible = false }
    const fx = s.fox_on > 0; if (fx && !this.fox && !this.foxP) this.foxP = this.figureFlat('fox').then(m => { this.fox = m }).catch(() => {}); if (this.fox) { this.fox.visible = fx; if (fx) { const q = this.at(s.fox_x, s.fox_y, .06); this.fox.position.set(q.x, q.y - .16 + Math.abs(Math.sin(this.time * 9)) * .04, .06); this.fox.scale.set(.42 * (1 + .1 * Math.sin(this.time * 18)), .42 * (1 - .08 * Math.sin(this.time * 18)), .42); this.fox.rotation.z = Math.sin(this.time * 9) * .07 } }
  }
  async figureFlat(n) { const { figureGeometry, figureMaterial } = await import('./puppet.js'); const img = await image(`fig-${n}.webp`); const m = new THREE.Mesh(figureGeometry(img, null, 40), figureMaterial(texture(img), null, null)); m.castShadow = true; m.visible = false; this.group.add(m); return m }
  // Little bursts.
  burst(x, y, n, col, o = {}) { const p = this.at(x, y, .04); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = (o.v ?? .5) * (.3 + Math.random()); this.sparks.add(p.x + (o.r ?? 0) * Math.cos(a), p.y + (o.r ?? 0) * Math.sin(a), p.z, Math.cos(a) * v + (o.dx ?? 0), Math.sin(a) * v + (o.dy ?? 0), Math.random() * .4, col, (o.s ?? .014) * (.5 + Math.random()), (o.t ?? .7) * (.5 + Math.random()), o.k ?? 0, o.g ?? 0) } }
}
