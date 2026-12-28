// The Halloway at night: wall, floor, lamp, haze, reflections and the final
// image. Everything here is lit; nothing is a painted backdrop.
import * as THREE from 'three'
import { NOISE, BUMP } from './glsl.js'

export const TIERS = {
  low: { dpr: 1, shadow: 512, reflect: 0, msaa: 0, bloom: 3, frame: .5, haze: 0, detail: .8, grid: 48 },
  medium: { dpr: 1.5, shadow: 1024, reflect: .3, msaa: 2, bloom: 4, frame: .7, haze: 1, detail: 1, grid: 64 },
  high: { dpr: 2, shadow: 2048, reflect: .5, msaa: 4, bloom: 5, frame: 1, haze: 1, detail: 1, grid: 80 }
}
// Wall, wainscot and light by act: plum, bottle green, bare store, crimson.
export const ROOMS = [
  { wall: [.62, .40, .62], wood: [.20, .10, .09], fill: [.40, .26, .46], moon: [.30, .42, .85], key: [1, .74, .43] },
  { wall: [.30, .55, .46], wood: [.15, .11, .07], fill: [.24, .36, .36], moon: [.36, .50, .78], key: [1, .78, .50] },
  { wall: [.50, .50, .60], wood: [.24, .20, .17], fill: [.26, .28, .38], moon: [.34, .45, .80], key: [1, .80, .56] },
  { wall: [.95, .28, .26], wood: [.17, .08, .06], fill: [.44, .22, .22], moon: [.40, .38, .72], key: [1, .73, .40] },
  { wall: [2.3, 2.25, 2.1], wood: [.62, .56, .48], fill: [1.5, 1.55, 1.6], moon: [1.5, 1.45, 1.3], key: [1, .95, .86] }
]

const FSQ = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }'
export class Stage {
  constructor(canvas, tier, tex) {
    this.canvas = canvas
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false })
    this.r.outputColorSpace = THREE.LinearSRGBColorSpace; this.r.toneMapping = THREE.NoToneMapping
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.info.autoReset = false
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(.012, .008, .016); this.scene.fog = new THREE.FogExp2(0x0b0610, .034)
    this.cam = new THREE.PerspectiveCamera(34, 1, .05, 80); this.eye = new THREE.Vector3(0, 2, 6); this.aim = new THREE.Vector3(0, 1.95, 0)
    this.tex = tex; this.time = 0; this.shake = 0; this.turn = 0; this.white = 0; this.dark = 0; this.sky = 0
    this.build(); this.lights(); this.post(); this.setTier(tier); this.room(0, true)
  }
  build() {
    const { damask, crackle } = this.tex
    // Wall
    const wm = this.wallMat = new THREE.MeshStandardMaterial({ roughness: .8, envMapIntensity: .35 })
    wm.uniforms = { tDamask: { value: damask }, tCrackle: { value: crackle }, uWall: { value: new THREE.Color() }, uTurn: { value: 0 }, uBox: { value: new THREE.Vector4(0, 1.95, 1.3, 1.3) } }
    wm.onBeforeCompile = s => { Object.assign(s.uniforms, wm.uniforms)
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform sampler2D tDamask,tCrackle; uniform vec3 uWall; uniform float uTurn; uniform vec4 uBox; varying vec3 vW; ${NOISE}${BUMP}`)
        .replace('#include <map_fragment>', `vec2 du=vW.xy/1.25; float dm=luma(texture2D(tDamask,du).rgb); float pat=smoothstep(.010,.040,dm);
          diffuseColor.rgb=uWall*mix(.17,.42,pat)*(.8+.4*fbm(vW.xy*1.7)); vec4 ck=texture2D(tCrackle,vW.xy*.35);
          diffuseColor.rgb*=mix(vec3(1.),vec3(.95,.68,.32)*(1.-ck.r*.8),uTurn);
          vec2 q=abs(vW.xy-uBox.xy-vec2(.05,-.09))-uBox.zw; float sd=length(max(q,0.))+min(max(q.x,q.y),0.); diffuseColor.rgb*=mix(.22,1.,smoothstep(-.02,.42,sd));
          diffuseColor.rgb*=(1.-smoothstep(3.3,4.9,vW.y))*.7+.3;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.92,.46,pat);')
        .replace('#include <normal_fragment_maps>', `{ vec2 e=vec2(.004,0.); float a=luma(texture2D(tDamask,du+e).rgb),b=luma(texture2D(tDamask,du+e.yx).rgb); normal=bumpWall(normal,sqrt(max(dm,0.)),sqrt(max(a,0.)),sqrt(max(b,0.)),3.2); }`) }
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(130, 5.6), wm); wall.position.set(45, 3.4, -.01); wall.receiveShadow = true; this.scene.add(wall)
    // Wainscot and skirting: one extruded moulding the length of the gallery.
    const sh = new THREE.Shape(); const P = [[0, 0], [.10, 0], [.10, .17], [.075, .2], [.05, .22], [.05, .52], [.06, .54], [.09, .56], [.11, .59], [.11, .63], [.07, .65], [0, .66]]
    P.forEach((p, i) => i ? sh.lineTo(-p[0], p[1]) : sh.moveTo(-p[0], p[1]))
    const wg = new THREE.ExtrudeGeometry(sh, { depth: 130, bevelEnabled: false, steps: 1 }); wg.rotateY(Math.PI / 2)
    this.woodMat = new THREE.MeshStandardMaterial({ roughness: .38, envMapIntensity: .8 })
    const wood = new THREE.Mesh(wg, this.woodMat); wood.position.set(-20, 0, 0); wood.receiveShadow = true; this.scene.add(wood)
    // Cornice
    const cs = new THREE.Shape(); [[0, 0], [.03, .02], [.05, .12], [.14, .2], [.16, .3], [.28, .36], [.30, .5], [0, .5]].forEach((p, i) => i ? cs.lineTo(-p[0], p[1]) : cs.moveTo(-p[0], p[1]))
    const cg = new THREE.ExtrudeGeometry(cs, { depth: 130, bevelEnabled: false }); cg.rotateY(Math.PI / 2)
    this.corniceMat = new THREE.MeshStandardMaterial({ color: 0x6b4a22, roughness: .42, metalness: .7, envMapIntensity: .8 }); const co = new THREE.Mesh(cg, this.corniceMat); co.position.set(-20, 4.25, 0); this.scene.add(co); this.cornice = co
    // Floor
    this.mirror = new THREE.PerspectiveCamera(); this.mirrorVP = new THREE.Matrix4()
    const fm = this.floorMat = new THREE.MeshStandardMaterial({ roughness: .35, envMapIntensity: .25 })
    fm.uniforms = { tMirror: { value: null }, uVP: { value: this.mirrorVP }, uOn: { value: 0 }, uWarm: { value: 0 } }
    fm.onBeforeCompile = s => { Object.assign(s.uniforms, fm.uniforms)
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform sampler2D tMirror; uniform mat4 uVP; uniform float uOn,uWarm; varying vec3 vW; ${NOISE}`)
        .replace('#include <map_fragment>', `vec2 tq=vW.xz/.62; vec2 tf=fract(tq),ti=floor(tq); float ch=mod(ti.x+ti.y,2.);
          float seam=smoothstep(.0,.018,min(min(tf.x,1.-tf.x),min(tf.y,1.-tf.y))); float vein=fbm(vW.xz*3.+ch*9.); vein=smoothstep(.47,.5,vein)*(1.-smoothstep(.5,.55,vein));
          vec3 st=mix(vec3(.030,.022,.034),vec3(.085,.060,.072),ch)+vein*.05; st*=.3+.7*seam; diffuseColor.rgb=st*(.8+.4*h21(ti));`)
        .replace('#include <roughnessmap_fragment>', 'float wear=fbm(vW.xz*2.3); float roughnessFactor=mix(.16,.5,wear*wear)+.4*(1.-seam);')
        .replace('#include <emissivemap_fragment>', `if(uOn>0.){ vec2 wob=(vec2(vnoise(vW.xz*7.),vnoise(vW.xz*7.+9.))-.5)*.012+(h21(ti)-.5)*.008;
          vec4 c=uVP*vec4(vW,1.); vec2 m=c.xy/max(c.w,1e-4)*.5+.5+wob; vec3 acc=vec3(0.); float sp=.0015+roughnessFactor*.012;
          for(int i=0;i<6;i++){ float f=float(i)-2.5; acc+=texture2D(tMirror,m+vec2(f*sp*.4,f*sp*2.2*(h21(gl_FragCoord.xy+f)-.2))).rgb; } acc/=6.;
          float fr=.24+.75*rimLight(normal,vViewPosition); totalEmissiveRadiance+=acc*fr*seam*(1.-.5*wear); }`) }
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(130, 30), fm); floor.rotation.x = -Math.PI / 2; floor.position.set(45, 0, 15); floor.receiveShadow = true; this.scene.add(floor); this.floor = floor
    // Tall window at the end of the gallery
    const wmGlass = new THREE.ShaderMaterial({ fog: false, uniforms: { uDawn: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 v; uniform float uDawn; ${NOISE} void main(){ vec2 p=v; float arch=length(vec2((p.x-.5)*1.0,max(0.,p.y-.72)*1.75)); if(arch>.5) discard;
        vec3 c=mix(vec3(.02,.035,.11),vec3(.05,.10,.26),p.y); c=mix(c,mix(vec3(1.,.55,.25),vec3(.25,.5,.9),p.y),uDawn); c+=step(.996,h21(floor(p*vec2(90.,160.))))*.4*(1.-uDawn);
        float m=length((p-vec2(.62,.66))*vec2(1.,1.7)); c+=(1.-smoothstep(.065,.075,m))*vec3(.8,.88,1.)*(1.-uDawn)+.10*exp(-m*7.)*vec3(.5,.65,1.);
        float bar=min(abs(fract(p.x*3.)-.5),abs(fract(p.y*5.)-.5)); c*=(1.-smoothstep(.47,.485,max(abs(fract(p.x*3.)-.5),abs(fract(p.y*5.)-.5))))*.95+.05; gl_FragColor=vec4(c*1.5,1.); }` })
    this.glass = wmGlass; this.ends = [-9, 99].map((x, i) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 4), wmGlass); w.position.set(x, 2.5, 3); w.rotation.y = i ? -Math.PI / 2 : Math.PI / 2; this.scene.add(w); return w })
    // The brass lamp
    const brass = new THREE.MeshStandardMaterial({ color: 0xb9843c, metalness: 1, roughness: .28 }); const iron = new THREE.MeshStandardMaterial({ color: 0x2a2320, metalness: .8, roughness: .45 })
    this.lamp = new THREE.Group(); const prof = [[.02, .20], [.045, .195], [.055, .14], [.075, .12], [.12, .06], [.165, -.03], [.172, -.035]].map(p => new THREE.Vector2(...p))
    const shadeG = new THREE.LatheGeometry(prof, 36); this.shade = new THREE.Mesh(shadeG, new THREE.MeshStandardMaterial({ color: 0x8f6a35, metalness: 1, roughness: .33, side: THREE.DoubleSide })); this.bulb = new THREE.Mesh(new THREE.SphereGeometry(.052, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 6.4, 3.6) })); this.bulb.position.y = .02
    this.head = new THREE.Group(); this.head.add(this.shade, this.bulb); this.lamp.add(this.head)
    this.rods = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.014, .014, 1, 10), brass); m.castShadow = false; this.lamp.add(m); return m }); this.knee = new THREE.Mesh(new THREE.SphereGeometry(.035, 14, 10), iron); this.lamp.add(this.knee); this.scene.add(this.lamp)
    // Haze cone
    this.haze = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 40, 1, true).translate(0, -.5, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false, uniforms: { uT: { value: 0 }, uC: { value: new THREE.Color(1, .72, .4) }, uK: { value: 1 } },
      vertexShader: NOISE + 'varying vec3 vP,vN,vV; varying vec3 vL; void main(){ vL=position; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=unit(mat3(modelMatrix)*vec3(position.x,.35,position.z),vec3(0.,0.,1.)); vV=unit(cameraPosition-w.xyz,vec3(0.,0.,1.)); gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec3 vP,vN,vV,vL; uniform float uT,uK; uniform vec3 uC; ${NOISE} void main(){ float d=-vL.y; float e=pow(abs(dot(vN,vV)),2.4); float n=fbm(vP.xy*2.2+vec2(uT*.05,-uT*.03)+vP.z)*.9+.35;
        gl_FragColor=vec4(uC*e*n*(1.-smoothstep(.0,1.,d))*(.02+smoothstep(0.,.06,d))*.085*uK,1.); }` })); this.haze.frustumCulled = false; this.scene.add(this.haze)
    // Sconces
    this.sconces = new THREE.Group(); const flameM = this.flameM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { uT: { value: 0 } },
      vertexShader: 'varying vec2 v; varying float s; void main(){ v=uv; vec4 c=modelMatrix*vec4(0.,0.,0.,1.); s=c.x*7.; vec4 m=viewMatrix*c; m.xy+=position.xy; gl_Position=projectionMatrix*m; }',
      fragmentShader: `varying vec2 v; varying float s; uniform float uT; ${NOISE} void main(){ vec2 p=v*2.-1.; float fl=.85+.3*vnoise(vec2(uT*6.+s,s)); p.x+=(vnoise(vec2(uT*3.+s,p.y*2.-uT*4.))-.5)*.16*(p.y+1.); float body=length(vec2(p.x*4.6,(p.y+.18)*1.7+max(0.,p.y)*abs(p.x)*3.)); vec3 c=vec3(1.,.62,.22)*exp(-body*body*2.4)*5.+vec3(1.,.9,.7)*exp(-body*body*9.)*4.; c+=vec3(1.,.45,.14)*exp(-dot(p,p)*3.2)*.38; gl_FragColor=vec4(c*fl*(1.-smoothstep(.7,1.,length(p))),1.); }` })
    this.flameG = new THREE.PlaneGeometry(.42, .42); this.candleM = new THREE.MeshStandardMaterial({ color: 0xe9d9b0, roughness: .5, emissive: 0x3a1c06 }); this.brass = brass; this.scene.add(this.sconces)
  }
  addSconce(x) {
    const g = new THREE.Group(); const plate = new THREE.Mesh(new THREE.SphereGeometry(.09, 18, 12).scale(1, 1.6, .35), this.brass); g.add(plate)
    for (const k of [-1, 1]) { const c = new THREE.CatmullRomCurve3([[0, -.05, .02], [.05 * k, -.12, .12], [.14 * k, -.08, .16], [.15 * k, .02, .16]].map(p => new THREE.Vector3(...p))); g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 14, .011, 8), this.brass)); const cup = new THREE.Mesh(new THREE.CylinderGeometry(.036, .02, .03, 14), this.brass); cup.position.set(.15 * k, .03, .16); g.add(cup); const cn = new THREE.Mesh(new THREE.CylinderGeometry(.016, .017, .15, 10), this.candleM); cn.position.set(.15 * k, .11, .16); g.add(cn); const f = new THREE.Mesh(this.flameG, this.flameM); f.position.set(.15 * k, .225, .17); g.add(f) }
    g.position.set(x, 2.75, .02); this.sconces.add(g); return g
  }
  lights() {
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x120a10, .55); this.scene.add(this.hemi)
    this.key = new THREE.SpotLight(0xffffff, 40, 14, .62, .75, 1.0); this.key.castShadow = true; this.key.shadow.bias = -.0006; this.key.shadow.normalBias = .012; this.key.shadow.camera.near = .15; this.key.shadow.radius = 5; this.scene.add(this.key, this.key.target)
    this.moon = new THREE.DirectionalLight(0xffffff, .5); this.moon.position.set(-4, 5, 7); this.scene.add(this.moon)
    this.candle = [0, 1].map(() => { const l = new THREE.PointLight(0xffa24d, 2.2, 5, 1.8); this.scene.add(l); return l })
    this.day = new THREE.PointLight(0xbfd8ff, 0, 12, 1.4); this.scene.add(this.day)
    // Something warm and something cold for the gilt to reflect.
    const env = new THREE.Scene(); env.background = new THREE.Color(.035, .022, .04)
    const box = (c, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(...c), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m) }
    box([7, 4.4, 2.1], 3, 2, -4, 4, 4); box([.5, .8, 2.2], 2.4, 5, 6, 1, 3); box([1.6, .9, .4], 8, .7, 0, -2, 5); box([.8, .35, .4], 10, 3, 0, 2, 9); box([2.6, 1.5, .6], .5, .5, 3, 2.5, 5)
    const pm = new THREE.PMREMGenerator(this.r); this.scene.environment = pm.fromScene(env, .03).texture; this.scene.environmentIntensity = .7
  }
  post() {
    this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.qs = new THREE.Scene(); this.qs.add(this.q); this.qc = new THREE.Camera()
    const mk = (f, u) => new THREE.ShaderMaterial({ vertexShader: FSQ, fragmentShader: 'varying vec2 vUv;' + f, uniforms: u, depthTest: false, depthWrite: false })
    this.down = mk(`uniform sampler2D t; uniform vec2 p; uniform float k; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.); vec3 s=texture2D(t,vUv+o*p*1.0).rgb; if(k>0.){ float l=max(s.r,max(s.g,s.b)); s*=smoothstep(k,k*2.6,l); s=min(s,vec3(14.)); } c+=s; } gl_FragColor=vec4(c*.25,1.); }`, { t: { value: null }, p: { value: new THREE.Vector2() }, k: { value: 0 } })
    this.up = mk('uniform sampler2D t; uniform vec2 p; void main(){ vec3 c=vec3(0.); for(int y=-1;y<2;y++) for(int x=-1;x<2;x++) c+=texture2D(t,vUv+vec2(float(x),float(y))*p*1.3).rgb*float((2-abs(x))*(2-abs(y))); gl_FragColor=vec4(c/16.,1.); }', { t: { value: null }, p: { value: new THREE.Vector2() } }); this.up.blending = THREE.CustomBlending; this.up.blendSrc = THREE.OneFactor; this.up.blendDst = THREE.OneFactor; this.up.transparent = true
    this.out = mk(`uniform sampler2D t,tB,tCrackle; uniform vec2 res; uniform float uT,uTurn,uWhite,uDark,uB,uGrain; uniform vec4 uWipe; uniform sampler2D tReal,tSmile; uniform float uReal,uSmile; ${NOISE}
      vec3 aces(vec3 v){ v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081; v=a/b; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.); }
      void main(){ vec2 uv=vUv; vec3 c=texture2D(t,uv).rgb+texture2D(tB,uv).rgb*uB; vec2 a=uv-.5;
        c*=1.-dot(a,a)*.75; c*=1.12;
        // The edges of your own room are cracked and yellow too.
        if(uTurn>0.){ vec2 q=vec2(uv.x*res.x/res.y,uv.y); vec4 k=texture2D(tCrackle,q*.85); vec2 ed=min(uv,1.-uv)*vec2(res.x/res.y,1.); float e=min(ed.x,ed.y); float w=uTurn*(1.-smoothstep(0.,.10+.34*uTurn,e+(fbm(q*4.)-.5)*.16));
          float d=length((uv-uWipe.xy)*vec2(res.x/res.y,1.)); w*=1.-uWipe.w*(1.-smoothstep(max(uWipe.z,.001)*.8,max(uWipe.z,.001),d)); w=clamp(w,0.,1.);
          c*=exp(-w*vec3(.32,.95,2.5)); c=mix(c,vec3(.20,.12,.035)*(.7+.5*k.g),w*.45); c*=1.-k.r*w*.75; c+=k.g*k.g*w*vec3(.05,.035,.012); }
        c=aces(c*.95);
        // Somebody wipes the last of it away from the other side.
        if(uReal>0.){ float asp=res.x/res.y,ia=1.778; vec2 r=asp>ia?vec2(uv.x,(uv.y-.5)*ia/asp+.5):vec2((uv.x-.5)*asp/ia+.5+(asp<1.?-.02:0.),uv.y); float n=(fbm(uv*vec2(asp,1.)*6.)-.5);
          float rows=asp<1.?6.:4.,b=floor((1.-uv.y+n*.07)*rows),q=clamp(uReal*1.12*rows-b,0.,1.2),x=mod(b,2.)<.5?uv.x:1.-uv.x; float m=smoothstep(0.,.05,q*1.12-x+n*.10); float rim=smoothstep(0.,.05,q*1.12-x+n*.10)*(1.-smoothstep(.05,.20,q*1.12-x+n*.10))*step(q,1.19);
          vec3 g=mix(texture2D(tReal,r).rgb,texture2D(tSmile,r).rgb,uSmile); g=mix(g*vec3(1.05,.86,.52)*.72,g,smoothstep(.0,.42,uReal*1.3-.35+(1.-uv.y)*.1)); c=mix(c,g,m); c+=rim*vec3(.22,.20,.16); } c=mix(c,vec3(.97,.95,.90),uWhite); c*=1.-uDark; c=pow(max(c,0.),vec3(1./2.2)); c+=(h21(uv*res+fract(uT)*61.)-.5)*.022*uGrain; gl_FragColor=vec4(c,1.); }`,
      { t: { value: null }, tB: { value: null }, tCrackle: { value: this.tex.crackle }, res: { value: new THREE.Vector2() }, uT: { value: 0 }, uTurn: { value: 0 }, uWhite: { value: 0 }, uDark: { value: 0 }, uB: { value: .55 }, uGrain: { value: 1 }, uWipe: { value: new THREE.Vector4() }, tReal: { value: null }, tSmile: { value: null }, uReal: { value: 0 }, uSmile: { value: 0 } })
    this.out.uniforms.t.value = null
  }
  setTier(name) { this.tier = name; this.T = TIERS[name]; const s = this.key.shadow; s.mapSize.set(this.T.shadow, this.T.shadow); s.map?.dispose(); s.map = null; this.scale = 1; this.haze.visible = !!this.T.haze; this.resize(true) }
  resize(force) {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, this.T.dpr) * this.scale
    const W = Math.max(2, Math.round(w * d)), H = Math.max(2, Math.round(h * d)); if (!force && W === this.W && H === this.H) return
    this.W = W; this.H = H; this.r.setPixelRatio(1); this.r.setSize(W, H, false); this.cam.aspect = W / H; this.cam.updateProjectionMatrix()
    this.main?.dispose(); this.main = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: this.T.msaa })
    this.mips?.forEach(m => m.dispose()); this.mips = []; let x = W, y = H; for (let i = 0; i < this.T.bloom; i++) { x = Math.max(2, x >> 1); y = Math.max(2, y >> 1); this.mips.push(new THREE.WebGLRenderTarget(x, y, { type: THREE.HalfFloatType, depthBuffer: false })) }
    this.refl?.dispose(); this.refl = this.T.reflect ? new THREE.WebGLRenderTarget(Math.round(W * this.T.reflect), Math.round(H * this.T.reflect), { type: THREE.HalfFloatType }) : null
    this.floorMat.uniforms.tMirror.value = this.refl?.texture ?? null; this.floorMat.uniforms.uOn.value = this.refl ? 1 : 0; this.out.uniforms.res.value.set(W, H)
  }
  room(act, now) { this.goal = ROOMS[act]; if (now) { this.now = structuredClone(this.goal) } }
  // Lamp: `a` is where the light comes from round the picture, `low` how far
  // it has been brought down to rake across the surface.
  setLamp(cx, cy, w, h, a, low, side) {
    const R = Math.max(w, h), z = THREE.MathUtils.lerp(.86, .34, low), d = THREE.MathUtils.lerp(.62, .80, low)
    // At rest the lamp leans in over the top left corner, where you can see it.
    const m = THREE.MathUtils.lerp, x = m(cx - w / 2 - .16, cx + Math.cos(a) * w * d, low), y = m(cy + h / 2 + .10, Math.min(4.6, cy - Math.sin(a) * h * d), low)
    this.lampAt ??= new THREE.Vector3(x, y, z); this.lampAt.lerp(new THREE.Vector3(x, y, z), .12)
    this.lampTo ??= new THREE.Vector3(cx, cy, 0); this.lampTo.lerp(new THREE.Vector3(cx + w * .06 * (1 - low) - Math.cos(a) * w * .12 * low, cy - .08 + Math.sin(a) * h * .12 * low, 0), .12); this.low = low; this.lampR = R
    const base = new THREE.Vector3(cx - w / 2 - 1.05, 0, .60), knee = base.clone().lerp(this.lampAt, .4); knee.y = THREE.MathUtils.lerp(this.lampAt.y - .34, Math.max(this.lampAt.y, cy) + .25, low); knee.x = Math.min(knee.x, cx - w / 2 - .62)
    this.knee.position.copy(knee); const rod = (m, p, q) => { m.position.copy(p).lerp(q, .5); m.scale.y = p.distanceTo(q); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize()) }
    rod(this.rods[0], base, knee); const dir = this.lampTo.clone().sub(this.lampAt).normalize(); rod(this.rods[1], knee, this.lampAt.clone().addScaledVector(dir, -.17))
    this.head.position.copy(this.lampAt); this.head.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir)
    this.key.position.copy(this.lampAt).addScaledVector(dir, .02); this.key.position.z += (1 - low) * .75; this.key.position.x += (1 - low) * w * .12; this.key.target.position.copy(this.lampTo); this.key.angle = THREE.MathUtils.lerp(.80, 1.12, low); this.key.penumbra = .8
    const L = this.lampAt.distanceTo(this.lampTo); this.key.userData.power = THREE.MathUtils.lerp(4.6, 4.6, low) * L
    this.haze.position.copy(this.lampAt); this.haze.quaternion.copy(this.head.quaternion); const hr = Math.tan(this.key.angle * .72) * L * 1.1; this.haze.scale.set(hr, L * 1.25, hr)
  }
  light(dt) {
    const k = 1 - Math.exp(-dt * 1.6), n = this.now, g = this.goal; for (const f of Object.keys(g)) for (let i = 0; i < 3; i++) n[f][i] += (g[f][i] - n[f][i]) * k
    const D = 1 - this.dark * .97
    this.wallMat.uniforms.uWall.value.setRGB(...n.wall); this.woodMat.color.setRGB(...n.wood); this.hemi.color.setRGB(...n.fill); this.hemi.intensity = 1.5 * D * (1 + (this.dayK ?? 0) * 1.4); this.moon.color.setRGB(...n.moon); this.moon.intensity = .55 * D
    const fl = .97 + .03 * Math.sin(this.time * 11) * Math.sin(this.time * 7.3); this.key.color.setRGB(...n.key); this.key.intensity = (this.key.userData.power ?? 40) * fl * (this.lampK ?? 1); this.haze.material.uniforms.uC.value.setRGB(...n.key); this.haze.material.uniforms.uK.value = (this.lampK ?? 1) * (1 + (this.low ?? 0) * .6)
    this.candle.forEach((l, i) => { l.intensity = (2.0 + .35 * Math.sin(this.time * 9 + i * 4) * Math.sin(this.time * 5.1 + i)) * D }); this.scene.environmentIntensity = .75 * D * (1 + (this.dayK ?? 0) * .7)
  }
  // The room as it looks now, kept as a picture.
  snapshot() { const t = new THREE.WebGLRenderTarget(1280, 720, { type: THREE.HalfFloatType, depthBuffer: false }), u = this.out.uniforms, keep = [u.uReal.value, u.uTurn.value, u.uGrain.value]; u.uReal.value = 0; u.uTurn.value = 0; u.uGrain.value = 0; const c = this.cam, a = c.aspect; c.aspect = 16 / 9; c.updateProjectionMatrix(); const m = new THREE.WebGLRenderTarget(1280, 720, { type: THREE.HalfFloatType }); this.r.setRenderTarget(m); this.r.render(this.scene, c); u.t.value = m.texture; this.q.material = this.out; this.r.setRenderTarget(t); this.r.render(this.qs, this.qc); c.aspect = a; c.updateProjectionMatrix(); m.dispose();[u.uReal.value, u.uTurn.value, u.uGrain.value] = keep; this.r.setRenderTarget(null); return t.texture }
  render(dt) {
    this.time += dt; this.light(dt); this.haze.material.uniforms.uT.value = this.time; this.flameM.uniforms.uT.value = this.time
    const c = this.cam; c.position.copy(this.eye); if (this.shake > 0) { c.position.x += Math.sin(this.time * 71) * this.shake * .01; c.position.y += Math.sin(this.time * 83) * this.shake * .01; this.shake *= Math.exp(-dt * 7) } c.lookAt(this.aim); c.updateMatrixWorld()
    const r = this.r; r.info.reset()
    if (this.refl && this.floor.visible) {
      const m = this.mirror; m.copy(c); m.position.set(c.position.x, -c.position.y, c.position.z); m.up.set(0, -1, 0); m.lookAt(this.aim.x, -this.aim.y, this.aim.z); m.up.set(0, 1, 0)
      m.projectionMatrix.copy(c.projectionMatrix); m.projectionMatrix.elements[0] *= -1; m.projectionMatrixInverse.copy(m.projectionMatrix).invert(); m.updateMatrixWorld(); m.matrixWorldInverse.copy(m.matrixWorld).invert(); this.mirrorVP.multiplyMatrices(m.projectionMatrix, m.matrixWorldInverse)
      // The camera is reflected twice over, so winding comes out unchanged.
      this.floor.visible = false; const h = this.haze.visible; this.haze.visible = false; r.setRenderTarget(this.refl); r.render(this.scene, m); this.floor.visible = true; this.haze.visible = h; r.shadowMap.autoUpdate = false
    }
    r.setRenderTarget(this.main); r.render(this.scene, c); r.shadowMap.autoUpdate = true
    const pass = (mat, to) => { this.q.material = mat; r.setRenderTarget(to); r.render(this.qs, this.qc) }
    let src = this.main; this.mips.forEach((m, i) => { const u = this.down.uniforms; u.t.value = src.texture; u.p.value.set(1 / src.width, 1 / src.height); u.k.value = i ? 0 : .95; pass(this.down, m); src = m })
    r.autoClear = false; for (let i = this.mips.length - 1; i > 0; i--) { this.up.uniforms.t.value = this.mips[i].texture; this.up.uniforms.p.value.set(1 / this.mips[i].width, 1 / this.mips[i].height); pass(this.up, this.mips[i - 1]) } r.autoClear = true
    const u = this.out.uniforms; u.t.value = this.main.texture; u.tB.value = this.mips[0].texture; u.uT.value = this.time; u.uTurn.value = this.turn; u.uWhite.value = this.white; u.uDark.value = this.black ?? 0; pass(this.out, null)
  }
}
