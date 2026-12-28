// Living figures. Each is one painted cut-out given real volume: a mesh is
// inflated from its silhouette, skinned to a small skeleton, lit like
// everything else, and driven by springs so nothing moves on a straight line.
import * as THREE from 'three'
import { NOISE } from './glsl.js'

const two = (l, r) => ({ ...l, ...r })
const arms = (L, R, rad = .075) => {
  const o = {}
  for (const [s, p] of [['L', L], ['R', R]]) { o['up' + s] = { a: p[0], b: p[1], p: 'chest', r: rad * 1.25 }; o['fore' + s] = { a: p[1], b: p[2], p: 'up' + s, r: rad }; o['hand' + s] = { a: p[2], b: p[3], p: 'fore' + s, r: rad * .95 } }
  return o
}
const bust = (neck, head, w = .2, chest = [.5, .75]) => ({ hips: { a: [.5, 1.0], b: chest, p: null, r: w * 1.2 }, chest: { a: chest, b: neck, p: 'hips', r: w }, head: { a: neck, b: head, p: 'chest', r: .17, top: 1 } })
// Joints are fractions of the figure's own picture, read off a grid.
export const RIGS = {
  duchess: two({ ...bust([.5, .42], [.49, .15]), plume: { a: [.42, .17], b: [.22, .08], p: 'head', r: .11 } }, arms([[.28, .54], [.17, .78], [.165, .60], [.07, .53]], [[.70, .54], [.80, .78], [.82, .62], [.93, .53]], .085)),
  maid: two(bust([.5, .33], [.5, .12], .19), arms([[.27, .42], [.17, .70], [.13, .51], [.06, .43]], [[.70, .42], [.80, .70], [.86, .51], [.94, .43]])),
  astronomer: two(bust([.51, .37], [.51, .13], .2), arms([[.27, .50], [.13, .84], [.14, .60], [.09, .46]], [[.73, .50], [.83, .84], [.84, .60], [.90, .46]], .09)),
  poet: two(bust([.5, .35], [.47, .14], .2), arms([[.21, .47], [.12, .82], [.12, .68], [.06, .59]], [[.72, .47], [.82, .82], [.84, .71], [.93, .62]])),
  augusta: two(bust([.5, .40], [.49, .16], .19), arms([[.25, .52], [.17, .81], [.14, .60], [.07, .52]], [[.72, .52], [.80, .81], [.84, .65], [.92, .57]])),
  founder: two(bust([.5, .27], [.5, .1], .24), arms([[.28, .42], [.13, .65], [.12, .51], [.06, .43]], [[.72, .42], [.87, .65], [.88, .50], [.94, .42]])),
  sisters: two({ hips: { a: [.5, 1], b: [.5, .75], p: null, r: .3 }, chest: { a: [.5, .75], b: [.5, .5], p: 'hips', r: .3 }, head: { a: [.37, .39], b: [.36, .13], p: 'chest', r: .13, top: 1 }, head2: { a: [.65, .39], b: [.63, .13], p: 'chest', r: .13, top: 1 } },
    arms([[.17, .55], [.06, .80], [.09, .50], [.04, .38]], [[.84, .55], [.94, .80], [.905, .50], [.95, .38]], .05)),
  lobster: two({ hips: { a: [.5, .62], b: [.5, .5], p: null, r: .17 }, chest: { a: [.5, .5], b: [.5, .28], p: 'hips', r: .16 }, head: { a: [.5, .27], b: [.5, .06], p: 'chest', r: .12, top: 1 }, tail: { a: [.5, .64], b: [.5, .8], p: 'hips', r: .14 }, fan: { a: [.5, .82], b: [.5, .95], p: 'tail', r: .16 } },
    arms([[.38, .37], [.24, .37], [.2, .31], [.1, .18]], [[.62, .37], [.76, .37], [.8, .31], [.9, .18]], .1)),
  putto: { hips: { a: [.62, .66], b: [.5, .55], p: null, r: .17 }, chest: { a: [.5, .55], b: [.38, .42], p: 'hips', r: .14 }, head: { a: [.41, .37], b: [.38, .2], p: 'chest', r: .11 },
    upL: { a: [.33, .47], b: [.24, .5], p: 'chest', r: .06 }, foreL: { a: [.24, .5], b: [.15, .47], p: 'upL', r: .05 }, handL: { a: [.15, .46], b: [.1, .3], p: 'foreL', r: .12 },
    upR: { a: [.55, .4], b: [.66, .4], p: 'chest', r: .06 }, foreR: { a: [.66, .4], b: [.76, .39], p: 'upR', r: .05 }, handR: { a: [.76, .38], b: [.84, .34], p: 'foreR', r: .05 },
    wingL: { a: [.32, .34], b: [.33, .05], p: 'chest', r: .075 }, wingR: { a: [.55, .32], b: [.72, .08], p: 'chest', r: .1 }, legs: { a: [.72, .72], b: [.94, .82], p: 'hips', r: .12 }, sash: { a: [.7, .52], b: [.94, .5], p: 'hips', r: .07 } },
  cat: { hips: { a: [.45, .92], b: [.45, .7], p: null, r: .24 }, chest: { a: [.45, .66], b: [.45, .36], p: 'hips', r: .17 }, head: { a: [.5, .29], b: [.46, .1], p: 'chest', r: .16, top: 1 },
    upL: { a: [.31, .42], b: [.14, .3], p: 'chest', r: .075 }, foreL: { a: [.14, .3], b: [.09, .2], p: 'upL', r: .06 }, handL: { a: [.09, .2], b: [.07, .11], p: 'foreL', r: .06 },
    tail: { a: [.72, .84], b: [.88, .72], p: 'hips', r: .09 }, tail2: { a: [.92, .62], b: [.94, .48], p: 'tail', r: .09 }, tail3: { a: [.92, .42], b: [.8, .37], p: 'tail2', r: .1 } },
  lap: { hips: { a: [.5, 0], b: [.5, .32], p: null, r: .42 }, legL: { a: [.32, .42], b: [.32, .98], p: 'hips', r: .22 }, legR: { a: [.68, .42], b: [.68, .98], p: 'hips', r: .22 } },
  forearm: { hips: { a: [.74, 1], b: [.62, .72], p: null, r: .3 }, foreR: { a: [.58, .66], b: [.44, .42], p: 'hips', r: .2 }, handR: { a: [.38, .35], b: [.2, .08], p: 'foreR', r: .2 } },
  arm: { hips: { a: [.95, .8], b: [.72, .7], p: null, r: .16 }, foreR: { a: [.72, .68], b: [.38, .44], p: 'hips', r: .13 }, handR: { a: [.34, .4], b: [.04, .17], p: 'foreR', r: .16 } }
}

const segDist = (x, y, a, b, k) => { const dx = (b[0] - a[0]) * k, dy = b[1] - a[1], px = (x - a[0]) * k, py = y - a[1]; const t = Math.max(0, Math.min(1, (px * dx + py * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(px - t * dx, py - t * dy) }

function readAlpha(img, n) {
  const s = n / Math.max(img.width, img.height), w = Math.max(2, Math.round(img.width * s)), h = Math.max(2, Math.round(img.height * s))
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h)
  const d = x.getImageData(0, 0, w, h).data, a = new Float32Array(w * h); for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3] / 255
  return { w, h, a }
}
// Two-pass chamfer distance to the silhouette, then a soft dome.
function inflate({ w, h, a }, open) {
  const d = new Float32Array(w * h), I = 1e4
  for (let i = 0; i < d.length; i++) d[i] = a[i] > .5 ? I : 0
  const at = (x, y) => y < 0 && open ? I : x < 0 || y < 0 || x >= w ? 0 : y >= h ? I : d[y * w + x]
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[y * w + x]) d[y * w + x] = Math.min(d[y * w + x], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.41, at(x + 1, y - 1) + 1.41)
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) if (d[y * w + x]) d[y * w + x] = Math.min(d[y * w + x], x + 1 < w ? d[y * w + x + 1] + 1 : 1, y + 1 < h ? d[(y + 1) * w + x] + 1 : I, y + 1 < h && x + 1 < w ? d[(y + 1) * w + x + 1] + 1.41 : I, y + 1 < h && x ? d[(y + 1) * w + x - 1] + 1.41 : I)
  let m = 0; for (const v of d) if (v < I && v > m) m = v
  const R = Math.min(m, Math.max(w, h) * .15), o = new Float32Array(w * h)
  for (let i = 0; i < o.length; i++) { const t = Math.min(1, d[i] / R); o[i] = Math.sqrt(1 - (1 - t) ** 2) * R / Math.max(w, h) }
  return blur(blur(o, w, h), w, h)
}
function blur(s, w, h) { const o = new Float32Array(s.length); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = 0, n = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const X = x + i, Y = y + j; if (X >= 0 && Y >= 0 && X < w && Y < h) { v += s[Y * w + X]; n++ } } o[y * w + x] = v / n } return o }

export function figureGeometry(img, rig, grid = 72, depth = 1, open = false) {
  const A = readAlpha(img, grid * 2), z = inflate(A, open), asp = img.width / img.height
  const nx = Math.round(asp >= 1 ? grid : grid * asp), ny = Math.round(asp >= 1 ? grid / asp : grid)
  const names = rig ? Object.keys(rig) : ['hips']
  const id = new Int32Array((nx + 1) * (ny + 1)).fill(-1), pos = [], uv = [], si = [], sw = [], idx = []
  const samp = (arr, u, v) => { const x = Math.min(A.w - 1, Math.max(0, Math.round(u * A.w - .5))), y = Math.min(A.h - 1, Math.max(0, Math.round(v * A.h - .5))); return arr[y * A.w + x] }
  const on = (u, v) => { for (const [a, b] of [[0, 0], [.5, .5], [-.5, .5], [.5, -.5], [-.5, -.5]]) if (samp(A.a, u + a / nx, v + b / ny) > .15) return true; return false }
  const vert = (i, j) => {
    const k = j * (nx + 1) + i; if (id[k] >= 0) return id[k]
    const u = i / nx, v = j / ny; id[k] = pos.length / 3
    pos.push((u - .5) * asp, 1 - v, samp(z, u, v) * depth * (asp >= 1 ? asp : 1)); uv.push(u, 1 - v)
    const ws = names.map((n, q) => { if (!rig) return [1, q]; const b = rig[n]; let d = segDist(u, v, b.a, b.b, asp) / b.r; if (b.top && v < b.a[1] - .02) d *= .62; if (b.top && v > b.a[1] + .04) d += 1; return [Math.exp(-d * d * 2.2) + 1e-6, q] }).sort((a, b) => b[0] - a[0]).slice(0, 4)
    const t = ws.reduce((s, w) => s + w[0], 0); for (let q = 0; q < 4; q++) { si.push(ws[q]?.[1] ?? 0); sw.push((ws[q]?.[0] ?? 0) / t) }
    return id[k]
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (on((i + .5) / nx, (j + .5) / ny)) { const a = vert(i, j), b = vert(i + 1, j), c = vert(i, j + 1), d = vert(i + 1, j + 1); idx.push(a, c, b, b, c, d) }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4))
  g.setIndex(idx); g.computeVertexNormals(); return g
}

export function figureMaterial(map, face, talk) {
  const m = new THREE.MeshStandardMaterial({ map, roughness: .55, metalness: 0, alphaTest: .42, side: THREE.DoubleSide, envMapIntensity: .5 })
  m.alphaToCoverage = true
  m.uniforms = { tTalk: { value: talk || map }, uBox: { value: new THREE.Vector4(...(face?.box ?? [0, 0, 1, 1])) }, uEyes: { value: Array.from({ length: 4 }, (_, i) => new THREE.Vector2(...(face?.eyes?.[i] ?? [-9, -9]))) },
    uMouths: { value: [0, 1].map(i => new THREE.Vector2(...(face?.mouth?.[i] ?? [-9, -9]))) }, uR: { value: face?.r ?? .05 }, uAsp: { value: face ? face.w / face.h : 1 }, uBlink: { value: 0 }, uTalk: { value: new THREE.Vector2() }, uPaint: { value: 0 }, uFadeP: { value: 1 }, uRim: { value: new THREE.Color(.95, .55, .75) } }
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, m.uniforms)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D tTalk; uniform vec4 uBox; uniform vec2 uEyes[4],uMouths[2],uTalk; uniform float uR,uAsp,uBlink,uPaint,uFadeP; uniform vec3 uRim; ${NOISE}
      float gLift;`)
      .replace('#include <map_fragment>', `
        vec2 fuv=vMapUv; vec4 tex=texture2D(map,fuv); vec2 p=vec2(fuv.x,1.-fuv.y);
        ${talk ? `vec2 q=(p-uBox.xy)/(uBox.zw-uBox.xy); vec2 gx=dFdx(vec2(q.x,1.-q.y)),gy=dFdy(vec2(q.x,1.-q.y));
        if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){
          for(int i=0;i<4;i++){ vec2 d=(p-uEyes[i])*vec2(uAsp,1.); float r=uR*.78; float m=1.-smoothstep(.72,1.,length(d/vec2(r,r*.82)));
            float lid=smoothstep(-.12,.12,uBlink*1.3-.15-(d.y/r+.55)); tex.rgb=mix(tex.rgb,textureGrad(tTalk,vec2(q.x,1.-q.y),gx,gy).rgb,m*lid); }
          for(int i=0;i<2;i++){ float o=i==0?uTalk.x:uTalk.y; vec2 d=(p-uMouths[i])*vec2(uAsp,1.); float r=uR*1.15; float m=1.-smoothstep(.66,1.,length(d/vec2(r,r*1.0)));
            float sq=mix(2.2,1.,smoothstep(0.,1.,o)); vec2 pp=vec2(p.x,uMouths[i].y+(p.y-uMouths[i].y)*sq); vec2 qq=(pp-uBox.xy)/(uBox.zw-uBox.xy);
            tex.rgb=mix(tex.rgb,textureGrad(tTalk,vec2(qq.x,1.-qq.y),gx,gy).rgb,m*smoothstep(.06,.3,o)); }
        }` : ''}
        if(!gl_FrontFacing) tex.rgb=vec3(.52,.44,.33)*(.8+.3*h21(floor(fuv*vec2(420.)))); 
        diffuseColor*=tex; diffuseColor.a*=uFadeP>=1.?1.:step(h21(gl_FragCoord.xy),uFadeP);`)
      .replace('#include <normal_fragment_maps>', `{ vec2 e=vec2(.0016); float k=luma(texture2D(map,vMapUv).rgb);
        float hx=luma(texture2D(map,vMapUv+vec2(e.x,0.)).rgb)-k,hy=luma(texture2D(map,vMapUv+vec2(0.,e.y)).rgb)-k; normal=unit(normal-vec3(hx,hy,0.)*1.5*faceDirection,normal); }`)
      .replace('#include <emissivemap_fragment>', `{ float fr=rimLight(normal,vViewPosition);
        totalEmissiveRadiance+=diffuseColor.rgb*(.09+uPaint*.17)+uRim*fr*.13*(1.-uPaint); }`)
  }
  return m
}

class Spring { constructor(k = 60, c = .55) { this.x = 0; this.v = 0; this.t = 0; this.k = k; this.c = c * 2 * Math.sqrt(k) } step(dt) { this.v += (this.k * (this.t - this.x) - this.c * this.v) * dt; this.x += this.v * dt; return this.x } }
const angle = (a, b, k) => Math.atan2(-(b[1] - a[1]), (b[0] - a[0]) * k)

// The half that hangs over the edge: skirts, knees and shoes. It comes forward
// over the seat, then drops, and swings from the knees a beat behind the rest.
export class Lap {
  constructor(img, map, [h, dx, wide, up], stand, grid) {
    this.h = h; this.w = h * wide; this.up = up; this.stand = stand; const p = this.p = new Puppet('lap', img, map, null, null, grid); this.root = p.root; const g = p.geo.attributes.position; this.fwd = stand ? 0 : .20 / h
    const bend = v => this.fwd * Math.min(1, v / .40) ** 1.5; for (let i = 0; i < g.count; i++) { const v = 1 - g.getY(i); g.setZ(i, g.getZ(i) * .8 + bend(v)) } p.geo.computeVertexNormals()
    for (const k of ['legL', 'legR']) p.bones[k].position.z = this.fwd; p.root.updateMatrixWorld(true); p.mesh.skeleton.calculateInverses()
    this.root.position.set(dx, up - h, stand ? .02 : .05); this.out = 1; this.kick = [new Spring(26, .22), new Spring(24, .20)]; this.time = Math.random() * 9
  }
  update(dt, sway = 0, out = 1) {
    this.time += dt; const t = this.time, B = this.p.bones; this.out += (out - this.out) * Math.min(1, dt * 9); this.root.visible = this.out > .04; this.root.scale.set(this.w * (.7 + .3 * this.out), this.h * this.out, this.h); this.root.position.y = this.up - this.h * this.out
    if (!this.stand) ['legL', 'legR'].forEach((k, i) => { const s = this.kick[i], beat = Math.sin(t * (1.15 + i * .13) + i * 1.9); s.t = beat * .055 + sway * .5 + (Math.sin(t * .37 + i * 3) > .82 ? Math.sin(t * 7) * .10 : 0); B[k].rotation.z = s.step(dt); B[k].rotation.x = -.05 + .10 * Math.sin(t * 1.3 + i * 2.2) })
    else B.hips.rotation.z = Math.sin(t * .9) * .012; B.hips.scale.x = 1 + .012 * Math.sin(t * 1.7)
  }
}

export class Puppet {
  constructor(name, img, map, info, talk, grid = 72) {
    this.name = name; this.rig = RIGS[name]; this.asp = img.width / img.height
    this.geo = figureGeometry(img, this.rig, grid, 1, name === 'lap'); this.mat = figureMaterial(map, info, talk)
    this.bones = {}; const list = []
    for (const [n, b] of Object.entries(this.rig)) { const o = new THREE.Bone(); o.name = n; this.bones[n] = o; list.push(o); o.userData.at = new THREE.Vector3((b.a[0] - .5) * this.asp, 1 - b.a[1], 0) }
    for (const [n, b] of Object.entries(this.rig)) { const o = this.bones[n], p = b.p ? this.bones[b.p] : null; o.position.copy(o.userData.at); if (p) { o.position.sub(p.userData.at); p.add(o) } o.userData.rest = o.position.clone(); o.userData.angle = angle(b.a, b.b, this.asp); o.userData.len = Math.hypot((b.b[0] - b.a[0]) * this.asp, b.b[1] - b.a[1]) }
    this.mesh = new THREE.SkinnedMesh(this.geo, this.mat); this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false
    this.root = new THREE.Group(); this.root.add(this.mesh); for (const o of list) if (!o.parent) this.mesh.add(o)
    this.root.updateMatrixWorld(true); this.mesh.bind(new THREE.Skeleton(list)); this.mesh.normalizeSkinWeights()
    this.sp = {}; this.time = Math.random() * 20; this.blink = 0; this.nextBlink = 1 + Math.random() * 3; this.mouth = [0, 0]; this.look = new THREE.Vector2(); this.flat = 1; this.mood = 0; this.reach = {}
    this.hop = new Spring(90, .38); this.puff = new Spring(50, .4); this.puff.x = this.puff.t = 1
  }
  s(k, target, dt, stiff = 55, damp = .5) { const p = this.sp[k] ??= new Spring(stiff, damp); p.t = target; return p.step(dt) }
  // Two-bone reach in the picture plane, so hands arrive where they should.
  arm(side, tx, ty, dt, bend = 1) {
    const U = this.bones['up' + side], F = this.bones['fore' + side], H = this.bones['hand' + side]; if (!U || !F) return
    const a = U.userData.at, l1 = Math.max(.02, F.userData.at.distanceTo(a)), l2 = Math.max(.02, H.userData.at.distanceTo(F.userData.at))
    const dx = tx - a.x, dy = ty - a.y, d = Math.min(l1 + l2 - .004, Math.max(Math.abs(l1 - l2) + .01, Math.hypot(dx, dy)))
    const base = Math.atan2(dy, dx), A = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))), B = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2))))
    const r1 = Math.atan2(F.userData.at.y - a.y, F.userData.at.x - a.x), r2 = Math.atan2(H.userData.at.y - F.userData.at.y, H.userData.at.x - F.userData.at.x)
    const w = v => Math.atan2(Math.sin(v), Math.cos(v)), up = w(base + bend * A - r1), fo = w(base + bend * A - bend * (Math.PI - B) - r2 - up)
    U.rotation.z = this.s('u' + side, up, dt, 90, .6); F.rotation.z = this.s('f' + side, fo, dt, 90, .6)
    if (this.reach.wrist !== undefined) H.rotation.z = this.s('h' + side, w(this.reach.wrist - H.userData.angle - U.rotation.z - F.rotation.z), dt, 90, .6)
  }
  handWorld(side, out) { const H = this.bones['hand' + side]; const b = this.rig['hand' + side]; out.set((b.b[0] - b.a[0]) * this.asp * .75, -(b.b[1] - b.a[1]) * .75, .05); return H.localToWorld(out) }
  update(dt, o = {}) {
    dt = Math.min(dt, .033); this.time += dt; const t = this.time, B = this.bones
    if ((this.nextBlink -= dt) < 0) { this.nextBlink = Math.random() < .2 ? .22 : 1.6 + Math.random() * 3.6; this.blinkT = .19 }
    this.blinkT = Math.max(0, (this.blinkT ?? 0) - dt); this.mat.uniforms.uBlink.value = o.asleep ? 1 : Math.sin(Math.min(1, this.blinkT / .19) * Math.PI)
    const talk = o.talk ?? 0; this.mouth[0] += (talk - this.mouth[0]) * Math.min(1, dt * 26); this.mouth[1] += ((o.talk2 ?? 0) - this.mouth[1]) * Math.min(1, dt * 26); this.mat.uniforms.uTalk.value.set(this.mouth[0], this.mouth[1])
    const live = o.asleep ? .25 : 1, br = Math.sin(t * 1.7) * live
    if (B.chest) { B.chest.scale.set(1 + br * .008, 1 + br * .012, 1 + br * .02); B.chest.rotation.z = this.s('cz', (o.lean ?? 0) * .35 + Math.sin(t * .73) * .018 * live, dt); B.chest.rotation.y = this.s('cy', (o.yaw ?? 0) * .4, dt, 30) }
    if (B.hips) B.hips.rotation.z = this.s('hz', (o.lean ?? 0) * .4, dt)
    const nod = talk * .07 * Math.sin(t * 11)
    for (const h of ['head', 'head2']) if (B[h]) {
      const f = h === 'head' ? 1 : -1, ph = h === 'head' ? 0 : 2
      B[h].rotation.y = this.s(h + 'y', (o.yaw ?? 0) + Math.sin(t * .5 + ph) * .10 * live, dt, 38, .45)
      B[h].rotation.x = this.s(h + 'x', -(o.pitch ?? 0) + nod * f, dt, 38, .45)
      B[h].rotation.z = this.s(h + 'z', (o.tilt ?? 0) + Math.sin(t * .61 + ph) * .035 * live + nod * .4, dt, 30, .35)
    }
    if (B.plume) { B.plume.rotation.z = this.s('pl', -B.head.rotation.z * .8 - B.head.rotation.y * .35 + Math.sin(t * 1.4) * .05, dt, 34, .16); B.plume.rotation.x = this.s('px', -B.head.rotation.x * .9 + Math.sin(t * 1.1) * .04, dt, 30, .18) }
    if (B.tail) B.tail.rotation.z = Math.sin(t * 1.9) * .10 + (o.wag ?? 0) * Math.sin(t * 9) * .2
    if (B.tail2) B.tail2.rotation.z = Math.sin(t * 1.9 - .9) * .16; if (B.tail3) B.tail3.rotation.z = Math.sin(t * 1.9 - 1.8) * .26
    if (B.fan) B.fan.rotation.z = Math.sin(t * 2.6) * .12
    if (B.wingL) { const w = Math.sin(t * 13) * .30; B.wingL.rotation.y = .5 + w; B.wingR.rotation.y = -.5 - w; B.wingL.rotation.z = w * .5; B.wingR.rotation.z = -w * .5; B.legs.rotation.z = Math.sin(t * 5) * .10; B.sash.rotation.z = Math.sin(t * 4) * .13; B.handL.rotation.z = Math.sin(t * 6.5) * .38 }
    for (const sd of ['L', 'R']) {
      const r = o['reach' + sd]
      if (r) this.arm(sd, r[0], r[1], dt, sd === 'L' ? (o.bend ?? 1) : -(o.bend ?? 1))
      else if (B['up' + sd]) { const q = sd === 'L' ? 1 : -1, g = talk * Math.sin(t * 5.1 + q) * .22 + (o.gesture ?? 0) * q
        B['up' + sd].rotation.z = this.s('u' + sd, Math.sin(t * .8 + q) * .03 * live + g * .5, dt); B['fore' + sd].rotation.z = this.s('f' + sd, Math.sin(t * .9 + q * 2) * .04 * live + g, dt); if (B['hand' + sd] && !B.wingL) B['hand' + sd].rotation.z = this.s('h' + sd, g * 1.2, dt, 40, .3) }
    }
    // Volume, and squash that keeps its volume.
    const p = this.puff.step(dt); this.mesh.scale.set(1 / Math.sqrt(Math.max(.3, p)), p, Math.max(.001, this.flat)); this.mat.uniforms.uPaint.value = 1 - Math.min(1, this.flat)
  }
}
