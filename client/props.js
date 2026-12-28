// Small working things: the swab, sparks and droplets, peeled film, soldiers.
import * as THREE from 'three'
import { NOISE } from './glsl.js'
import { figureGeometry, figureMaterial } from './puppet.js'
import { CELL } from './easel.js'

export class Swab {
  constructor(size = 1) {
    this.root = new THREE.Group(); const pts = []; for (let i = 0; i <= 22; i++) { const t = i / 22; pts.push(new THREE.Vector2(Math.max(.0001, Math.sin(Math.PI * Math.pow(t, .8)) * (1 - .25 * t) * .5 + (t > .8 ? .05 : 0)), t * 2.1 - .5)) }
    const g = new THREE.LatheGeometry(pts, 28); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const n = 1 + .07 * Math.sin(p.getY(i) * 13 + Math.atan2(p.getZ(i), p.getX(i)) * 5) + .05 * Math.sin(p.getY(i) * 31); p.setX(i, p.getX(i) * n); p.setZ(i, p.getZ(i) * n) } g.computeVertexNormals()
    this.u = { uLoad: { value: 0 }, uGrime: { value: new THREE.Color(.06, .035, .02) }, uGold: { value: 0 }, uWetC: { value: new THREE.Color(1, 1, 1) } }
    const m = new THREE.MeshStandardMaterial({ color: 0xcfc8ba, roughness: .96, envMapIntensity: .5 }); m.onBeforeCompile = s => { Object.assign(s.uniforms, this.u)
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO; uniform float uLoad,uGold; uniform vec3 uGrime,uWetC; ${NOISE}`).replace('#include <map_fragment>', `float an=abs(vO.x)+abs(vO.z)>1e-6?atan(vO.z,vO.x):0.; float fib=vnoise(vec2(an*7.,vO.y*22.))*.5+vnoise(vec2(an*19.+vO.y*6.,vO.y*9.))*.5; diffuseColor.rgb*=(.80+.28*fib)*uWetC;
        float side=smoothstep(-.35,.75,cos(an)-.5+uLoad*1.1); float up=1.-smoothstep(.55,1.2,vO.y); float st=side*up*smoothstep(0.,.25,uLoad+fib*.12)*min(1.,uLoad*1.5); diffuseColor.rgb=mix(diffuseColor.rgb,uGrime*(.6+.8*fib),st*.94);`)
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vec3(.05,.046,.04)*(1.-uLoad*.7)+vec3(1.,.66,.2)*uGold*.55;') }
    this.bud = new THREE.Mesh(g, m); this.bud.castShadow = true; this.root.add(this.bud)
    this.stick = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 1, 10).translate(0, .5, 0), new THREE.MeshStandardMaterial({ color: 0xc79a5b, roughness: .5, emissive: 0x201004 })); this.stick.castShadow = true; this.root.add(this.stick); this.spin = 0; this.size = size
  }
  // `tip` on the picture, `hand` where the stick is held.
  place(tip, hand, r, lift = 0) {
    const d = hand.clone().sub(tip), L = d.length(); d.normalize(); this.root.position.copy(tip).addScaledVector(d, lift)
    this.root.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); this.bud.scale.setScalar(r * 1.45); this.bud.rotation.y = this.spin; const th = Math.max(.007, Math.min(.03, r * .24)); this.stick.scale.set(th, L * 1.12, th); this.stick.position.y = r * 1.2
  }
}

// What stands about in a gallery: rope barriers, velvet benches, pilasters.
export class Furniture {
  constructor(brass, xs, ws, act) {
    this.root = new THREE.Group(); const velvet = new THREE.MeshPhysicalMaterial({ color: 0x6d1026, roughness: .82, sheen: 1, sheenRoughness: .4, sheenColor: new THREE.Color(.9, .25, .35) }), wood = new THREE.MeshStandardMaterial({ color: 0x3b2014, roughness: .4 }), plaster = this.plaster = new THREE.MeshStandardMaterial({ color: 0x8d7a66, roughness: .7 })
    const lathe = (pts, n = 20) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), n), add = (g, m, geo, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o }
    const post = lathe([[0, 0], [.13, 0], [.13, .025], [.05, .05], [.022, .09], [.018, .45], [.026, .5], [.018, .55], [.018, .84], [.034, .87], [.034, .90], [.02, .92], [.045, .965], [.03, 1.0], [0, 1.015]])
    this.ropes = xs.map((x, i) => { const g = new THREE.Group(), w = ws[i] / 2 + .25, n = 3, z = 1.15; for (let k = 0; k <= n - 1; k++) add(g, brass, post, x - w + k * w, 0, z); for (let k = 0; k < n - 1; k++) { const a = x - w + k * w, c = new THREE.CatmullRomCurve3([0, .2, .5, .8, 1].map(t => new THREE.Vector3(a + t * w, .86 - .24 * (1 - (2 * t - 1) ** 2), z))); const r = new THREE.Mesh(new THREE.TubeGeometry(c, 18, .021, 8), velvet); r.castShadow = true; g.add(r) } this.root.add(g); return g })
    const seat = new THREE.BoxGeometry(1.5, .15, .5, 24, 3, 8), p = seat.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), e = Math.min(1, (.75 - Math.abs(x)) / .07, (.25 - Math.abs(z)) / .07); if (y > 0) p.setY(i, y - .05 * (1 - Math.max(0, e)) ** 2 - .018 * Math.max(0, Math.cos(x * 16.8) * Math.cos(z * 25)) ** 6) } seat.computeVertexNormals()
    const leg = lathe([[0, 0], [.02, 0], [.028, .03], [.018, .08], [.034, .2], [.022, .28], [.04, .34], [0, .35]], 12); for (let i = 1; i < xs.length; i += 2) { const g = new THREE.Group(); add(g, velvet, seat, 0, .43, 0); add(g, wood, new THREE.BoxGeometry(1.46, .05, .46), 0, .345, 0); for (const a of [-.66, .66]) for (const b of [-.18, .18]) add(g, brass, leg, a, 0, b); g.position.set((xs[i] + xs[i - 1]) / 2, 0, 3.1); this.root.add(g) }
    for (let i = 1; i < xs.length; i++) if (act(i) !== act(i - 1)) { const g = new THREE.Group(), x = (xs[i] - ws[i] / 2 + xs[i - 1] + ws[i - 1] / 2) / 2; for (const [w, h, d, y] of [[.44, 3.7, .30, 2.3], [.60, .42, .40, .21], [.54, .08, .36, .46], [.56, .10, .38, 4.08], [.66, .12, .46, 4.19]]) add(g, plaster, new THREE.BoxGeometry(w, h, d), 0, y, d / 2); for (const k of [-.12, 0, .12]) add(g, plaster, new THREE.CylinderGeometry(.035, .035, 3.4, 10), k, 2.3, .30); g.position.x = x; this.root.add(g) }
  }
  update(cur, walking) { this.ropes.forEach((g, i) => { g.visible = i !== cur || walking }) }
}

export class Sparks {
  constructor(n = 700) {
    this.n = n; this.i = 0; this.p = new Float32Array(n * 3); this.v = new Float32Array(n * 3); this.c = new Float32Array(n * 4); this.s = new Float32Array(n * 2); this.life = new Float32Array(n); this.max = new Float32Array(n).fill(1); this.g = new Float32Array(n)
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('col', new THREE.BufferAttribute(this.c, 4)); g.setAttribute('sz', new THREE.BufferAttribute(this.s, 2))
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uH: { value: 800 } }, vertexShader: 'attribute vec4 col; attribute vec2 sz; varying vec4 vC; varying float vK; uniform float uH; void main(){ vC=col; vK=sz.y; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=sz.x*uH/max(-m.z,.01); }',
      fragmentShader: 'varying vec4 vC; varying float vK; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=length(p); float a; if(vK>1.5){ float r=max(abs(p.x)*abs(p.y)*9.+d*.7,d*.0); a=exp(-r*3.2)*1.6; } else a=1.-smoothstep(.35,1.,d); gl_FragColor=vec4(vC.rgb*a*vC.a,a*vC.a*(vK<.5?1.:0.)); }' })
    this.mesh = new THREE.Points(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5
  }
  // kind 0 matter, 1 glow, 2 star glint
  add(x, y, z, vx, vy, vz, col, size, life, kind = 0, grav = 0) { const i = this.i++ % this.n; this.p.set([x, y, z], i * 3); this.v.set([vx, vy, vz], i * 3); this.c.set([...col, 1], i * 4); this.s.set([size, kind], i * 2); this.life[i] = this.max[i] = life; this.g[i] = grav }
  update(dt) { for (let i = 0; i < this.n; i++) { if (this.life[i] <= 0) { this.c[i * 4 + 3] = 0; continue } this.life[i] -= dt; this.v[i * 3 + 1] -= this.g[i] * dt; for (let k = 0; k < 3; k++) { this.p[i * 3 + k] += this.v[i * 3 + k] * dt; this.v[i * 3 + k] *= 1 - 1.1 * dt } const t = this.life[i] / this.max[i]; this.c[i * 4 + 3] = Math.max(0, Math.min(1, t * 2.2)) } for (const a of ['position', 'col', 'sz']) this.mesh.geometry.attributes[a].needsUpdate = true }
}

export class Film {
  constructor() {
    const g = new THREE.PlaneGeometry(1, 1, 120, 64)
    this.u = { tFilm: { value: null }, tGuide: { value: null }, uCells: { value: new THREE.Vector2() }, uA: { value: new THREE.Vector4() }, uFront: { value: 0 }, uZone: { value: 0 }, uR: { value: 9 }, uDual: { value: 0 }, uFall: { value: 0 }, uTense: { value: 0 }, uFrom: { value: 0 } }
    const m = new THREE.MeshStandardMaterial({ roughness: .42, side: THREE.DoubleSide, envMapIntensity: .7 })
    m.onBeforeCompile = s => { Object.assign(s.uniforms, this.u)
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uCells; uniform vec4 uA; uniform float uFront,uR,uFall,uTense,uFrom; varying vec2 vC; varying float vD;')
        .replace('#include <beginnormal_vertex>', `vec2 cel=vec2(uv.x,1.-uv.y)*uCells; vec2 ax=vec2(cos(uA.x),sin(uA.x)); float s0=dot(cel,ax); float dd=uFront-s0; vD=dd; vC=cel; float R=uR*(1.-.45*uTense); float th=clamp(dd/R,0.,3.6); vec3 objectNormal=vec3(ax.x*sin(th),-ax.y*sin(th),cos(th));`)
        .replace('#include <begin_vertex>', `float ext=max(0.,dd-3.6*R); float sp=uFront-R*sin(th)-cos(3.6)*0.+ext*.93; float hz=R*(1.-cos(th))+ext*.26; vec2 cc=cel+ax*(sp-s0);
          if(dd<0.){ cc=cel; hz=0.; } vec3 transformed=vec3((cc.x-uCells.x*.5)*${CELL},-(cc.y-uCells.y*.5)*${CELL},hz*${CELL}+.004);
          transformed.y-=uFall*uFall*3.4; transformed.z+=uFall*.9; transformed.x+=sin(uFall*4.+cel.y*.01)*.12*uFall;`)
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform sampler2D tFilm,tGuide; uniform vec2 uCells; uniform float uZone,uDual,uFall; varying vec2 vC; varying float vD; ${NOISE}`)
        .replace('#include <map_fragment>', `vec2 fu=vec2(vC.x,uCells.y-vC.y)/uCells; vec3 f=texture2D(tFilm,fu).rgb; if(vD<0.) discard; float z=floor(texture2D(tGuide,(floor(vC)+.5)/512.).b*255.+.5); if(uDual>.5) z=1.+floor(vC.x*3./uCells.x); if(abs(z-uZone)>.4) discard;
          vec3 bk=vec3(.62,.47,.27)*(.75+.35*vnoise(vC*.6))*mix(vec3(1.),f*1.6,.35); diffuseColor.rgb=gl_FrontFacing?f:bk; if(h21(gl_FragCoord.xy)<uFall*uFall*1.1) discard;`)
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*.10;') }
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.visible = false; this.fall = 0
  }
}

export class Troops {
  constructor(img, map, n) {
    const g = figureGeometry(img, null, 26, .9); g.deleteAttribute('skinIndex'); g.deleteAttribute('skinWeight'); this.ph = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); g.setAttribute('march', this.ph)
    const m = figureMaterial(map, null, null); const old = m.onBeforeCompile; m.onBeforeCompile = s => { old(s)
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 march;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal.x*=march.y;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          float leg=1.-smoothstep(.20,.30,position.y); float c=cos(march.x); transformed.x=mix(position.x,-.02+(position.x+.02)*c,leg); transformed.y+=abs(sin(march.x))*.035*(1.-leg)+leg*abs(sin(march.x))*.03;
          float lean=march.z*(position.y-.25); transformed.x+=lean*(1.-leg); transformed.x*=march.y;`)
      s.fragmentShader = s.fragmentShader.replace('if(!gl_FrontFacing)', 'if(false)').replace('normal=unit(normal-vec3(hx,hy,0.)*1.5*faceDirection,normal);', 'if(normal.z<0.) normal=-normal;') }
    this.mesh = new THREE.InstancedMesh(g, m, n); this.mesh.castShadow = true; this.mesh.frustumCulled = false; this.mesh.count = 0; this.o = new THREE.Object3D()
  }
  set(i, x, y, z, h, phase, dir, lean) { const o = this.o; o.position.set(x, y, z); o.scale.setScalar(h); o.updateMatrix(); this.mesh.setMatrixAt(i, o.matrix); this.ph.setXYZ(i, phase, dir, lean) }
  done(n) { this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true; this.ph.needsUpdate = true }
}

// The conservator's trolley. Bottles appear on it as you buy them.
const LIQUID = [[.80, .86, .84], [.42, .66, .92], [.98, .72, .22], [.62, .34, .86]]
export class Trolley {
  constructor(brass) {
    this.root = new THREE.Group(); const add = (g, m, x, y, z, p = this.root) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o }
    const wood = new THREE.MeshStandardMaterial({ color: 0x4a2414, roughness: .35, envMapIntensity: .9 }), copper = new THREE.MeshStandardMaterial({ color: 0xc4693a, metalness: 1, roughness: .28 }), linen = new THREE.MeshStandardMaterial({ color: 0xd8cdb8, roughness: .95, side: THREE.DoubleSide }), cotton = new THREE.MeshStandardMaterial({ color: 0xf2ece0, roughness: 1 }), cream = new THREE.MeshStandardMaterial({ color: 0xcfc5b0, roughness: .4 })
    for (const x of [-.24, .24]) for (const z of [-.15, .15]) { add(new THREE.CylinderGeometry(.011, .011, .74, 10), brass, x, .42, z); add(new THREE.TorusGeometry(.032, .012, 8, 18), brass, x, .04, z); add(new THREE.SphereGeometry(.02, 12, 8), brass, x, .80, z) }
    for (const y of [.25, .68]) { add(new THREE.BoxGeometry(.52, .02, .34), wood, 0, y, 0); for (const z of [-.165, .165]) add(new THREE.CylinderGeometry(.007, .007, .5, 8).rotateZ(Math.PI / 2), brass, 0, y + .06, z); for (const x of [-.25, .25]) add(new THREE.CylinderGeometry(.007, .007, .33, 8).rotateX(Math.PI / 2), brass, x, y + .06, 0) }
    add(new THREE.LatheGeometry([[.001, 0], [.10, 0], [.15, .07], [.165, .12], [.155, .12], [.14, .07], [.001, .012]].map(p => new THREE.Vector2(...p)), 32), copper, 0, .262, 0)
    const cup = add(new THREE.CylinderGeometry(.05, .045, .12, 24, 1, true), cream, -.17, .75, -.05); cream.side = THREE.DoubleSide
    for (let i = 0; i < 5; i++) { const s = new THREE.Group(); s.position.set(-.17 + .02 * Math.cos(i * 1.3), .70, -.05 + .02 * Math.sin(i * 1.3)); s.rotation.set(.16 * Math.sin(i * 1.3), 0, -.17 * Math.cos(i * 1.3)); this.root.add(s); add(new THREE.CylinderGeometry(.004, .004, .22, 6), wood, 0, .11, 0, s); add(new THREE.SphereGeometry(.014, 10, 8).scale(1, 1.7, 1), cotton, 0, .23, 0, s) }
    const bp = [[.001, 0], [.038, 0], [.042, .01], [.042, .085], [.016, .115], [.013, .15], [.018, .155]].map(p => new THREE.Vector2(...p)); this.bottles = LIQUID.map((c, i) => { const g = new THREE.Group(); g.position.set(-.06 + i * .095, .69, .05 - (i % 2) * .07); this.root.add(g)
      const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(...c), roughness: .08, metalness: 0, transparent: true, opacity: .78, emissive: new THREE.Color(...c).multiplyScalar(.10), envMapIntensity: 2.4, side: THREE.DoubleSide }); add(new THREE.LatheGeometry(bp, 28), m, 0, 0, 0, g); add(new THREE.CylinderGeometry(.013, .011, .03, 12), wood, 0, .165, 0, g); const lb = add(new THREE.CylinderGeometry(.0432, .0432, .04, 20, 1, true, -.8, 1.6), linen, 0, .048, 0, g); lb.castShadow = false; return { g, m } })
    const cl = new THREE.PlaneGeometry(.17, .30, 14, 18), p = cl.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, .018 * Math.sin(x * 60 + y * 5) * (.5 - y * 1.5) + (y > .11 ? -(y - .11) * 1.2 : 0)) } cl.computeVertexNormals(); add(cl, linen, .12, .60, .185)
  }
  update(sim, t) { const own = [1, sim.rank('AMMONIA'), sim.rank('SPIRITS'), sim.rank('GEL')]; this.bottles.forEach((b, i) => { b.g.visible = own[i] > 0; const on = sim.solvent === i ? 1 : 0; b.k = (b.k ?? 0) + (on - (b.k ?? 0)) * .12; b.g.position.y = .69 + b.k * (.045 + .006 * Math.sin(t * 2.4)); b.m.emissiveIntensity = 1 + b.k * 5 }) }
}
