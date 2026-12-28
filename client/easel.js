// The picture surface: albedo, relief, roughness and grime all read the
// simulation's layer textures, so every stroke changes how light behaves.
import * as THREE from 'three'
import { NOISE, BUMP } from './glsl.js'

export const CELL = 1 / 200
const VOID = (() => { const t = new THREE.DataTexture(new Uint8Array(4), 1, 1); t.needsUpdate = true; return t })()

const FRAG_HEAD = /* glsl */`
uniform sampler2D tBase,tEmpty,tFilm,tLayers,tFx,tCrackle;
uniform vec2 uCells; uniform float uOut,uTime,uMix,uGlow,uDust,uFilmOn,uLensMode,uDetail,uFade,uDepth;
uniform float uHunt; uniform vec4 uLens,uSpot; uniform vec3 uReact; uniform float uSweep;
varying vec2 vPic;
${NOISE}${BUMP}
float gRough; vec3 gEmit; float gH;
float relief(vec2 uv, vec4 L, vec4 F){
  vec3 c=texture2D(tBase,uv).rgb; float soft=luma(textureLod(tBase,uv,3.2).rgb);
  vec4 k=texture2D(tCrackle,uv*uCells/512.);
  float film=step(.5,L.a)*uFilmOn;
  float brush=(luma(c)-soft)*1.5;
  if(uFilmOn>.5){ vec3 q=texture2D(tFilm,uv).rgb; brush=mix(brush,(luma(q)-luma(textureLod(tFilm,uv,3.2).rgb))*1.6+.22,film); }
  float grime=L.r*.35+L.g*.12+L.b*.10;
  float h=brush*(1.-.75*L.r)+k.g*.05*(1.-F.a)-k.r*.16*(1.-.5*grime);
  h+=grime*.42+vnoise(uv*uCells*1.3)*L.r*.16;
  h-=F.a*.30; return h;
}
`
const FRAG_BODY = /* glsl */`
  vec2 uv=vPic; vec2 luv=vec2(uv.x,1.-uv.y)*uCells/512.;
  vec4 L=texture2D(tLayers,luv), F=texture2D(tFx,luv);
  vec4 K=texture2D(tCrackle,uv*uCells/512.);
  vec3 full=texture2D(tBase,uv).rgb;
  vec3 pic=mix(full,texture2D(tEmpty,uv).rgb,uOut);
  // Thin grime breaks up along the relief, so the coarse grid never shows.
  float grit=vnoise(uv*uCells*2.7)*.6+vnoise(uv*uCells*7.1)*.4;
  float raise=luma(full)-luma(textureLod(tBase,uv,3.).rgb);
  vec4 D=L; vec4 edge=4.*L*(1.-L);
  D=clamp(L+edge*((grit-.5)*.55-raise*1.3+K.r*.35),0.,1.);
  D.a=smoothstep(.42,.58,L.a+(grit-.5)*.25)*uFilmOn;
  vec3 film=texture2D(tFilm,uv).rgb;
  vec2 px=3.2/vec2(512.); float gone=F.a*.2+(texture2D(tFx,luv+px*vec2(1.,.4)).a+texture2D(tFx,luv+px*vec2(-1.,-.4)).a+texture2D(tFx,luv+px*vec2(-.4,1.)).a+texture2D(tFx,luv+px*vec2(.4,-1.)).a)*.2;
  // Old losses flake along the relief, not along the grid.
  float loss=smoothstep(.44,.56,gone+(grit-.5)*.75-raise*.6);
  pic=mix(pic,vec3(.80,.76,.68)*(.88+.12*grit),loss);
  pic=mix(pic,film,D.a);
  float show=0.;
  if(uLens.z>0.){ // X-ray and infrared: see through to the drawing below
    float d=length((uv-uLens.xy)*uCells);
    show=1.-smoothstep(uLens.z-3.,uLens.z,d);
    vec3 q=texture2D(tBase,uv).rgb; float v=luma(q); float e=abs(v-luma(textureLod(tBase,uv,2.).rgb))*5.;
    vec3 xr=mix(vec3(.05,.10,.14),vec3(.72,.93,1.),pow(max(v,0.),.8))*.85+e*vec3(.5,.8,.9);
    gEmit+=show*xr*.55+(1.-smoothstep(uLens.z-2.,uLens.z,d))*smoothstep(uLens.z-7.,uLens.z-3.,d)*vec3(.6,.9,1.)*.7;
  }
  vec3 dry=pic;
  pic*=exp(-D.b*vec3(.45,1.15,3.0));
  pic=mix(pic,vec3(.21,.125,.035),D.b*.46);
  float nic=1.-exp(-D.g*2.3); pic=mix(pic*mix(vec3(1.),vec3(.60,.40,.20),nic),vec3(.115,.066,.026),nic*.74);
  float clump=.72+.5*fbm(uv*uCells*.16);
  float sootA=min(.985,1.-exp(-D.r*3.6*clump));
  pic=mix(pic,vec3(.036,.031,.029)*(.7+.6*grit),sootA);
  pic=mix(pic,vec3(.46,.48,.52),min(.72,F.g*1.5)*(.62+.6*grit)); // haze: milky, and plain to see
  float dirt=clamp(sootA+D.g*.6+D.b*.35,0.,1.);
  // Even the worst of it lets a ghost of the picture through, so there is
  // always something under there to want.
  float form=clamp(.5+2.2*(luma(dry)-luma(textureLod(tBase,uv,6.).rgb)),0.,1.), ghost=clamp(form*.8+.25*luma(dry)-.12,0.,1.);
  pic*=mix(1.,.30+1.25*form,dirt); pic+=dirt*(.35+.65*sootA)*ghost*ghost*vec3(.150,.090,.038)*(.8+.4*grit);
  pic*=1.-K.r*(.10+.45*dirt)*(1.-loss);
  if(uDust>0.){ float du=uDust*step(uSweep,uv.x); pic=mix(pic,vec3(.15,.135,.12),du*.62*(.5+.7*fbm(uv*uCells*.05))); dirt=max(dirt,du*.5); }
  float wet=smoothstep(.0,.55,F.r)*(1.-.6*sootA);
  float l0=luma(pic); pic=mix(pic,max(vec3(0.),mix(vec3(l0),pic,1.22))*.93,wet);
  // Reactions: bubbling light under the surface.
  float rx=F.b; if(rx>.02){ float bub=vnoise(uv*uCells*.5+vec2(0.,uTime*(uMix>4.5?.4:2.2)))*vnoise(uv*uCells*1.7-uTime);
    gEmit+=uReact*rx*(.03+.62*smoothstep(.40,.66,bub))*(uMix>5.5?.9:.75); pic=mix(pic,uReact*.6,rx*.12); }
  if(uSpot.w>0.){ float d=length((uv-uSpot.xy)*uCells); float ring=(1.-smoothstep(uSpot.z,uSpot.z+3.,d))*smoothstep(uSpot.z-6.,uSpot.z-1.,d);
    gEmit+=uSpot.w*(ring*vec3(1.,.42,.55)*.8+(1.-smoothstep(0.,max(uSpot.z,1.),d))*vec3(.16,.05,.06)*.5); }
  // The last few percent glint, so nobody has to hunt for them.
  if(uHunt>0.){ float rest=smoothstep(.015,.10,max(max(L.r,L.g),max(L.b,F.g))); float band=.55+.45*sin((uv.x*uCells.x+uv.y*uCells.y)*.09-uTime*3.2); gEmit+=uHunt*rest*band*vec3(1.15,.72,.20)*.85; }
  gRough=mix(.46,.34,D.b*(1.-D.g)); gRough=mix(gRough,.78,D.g*.8); gRough=mix(gRough,.97,sootA);
  gRough=mix(gRough,.62,F.g); gRough=mix(gRough,.09,wet); gRough=mix(gRough,.9,loss*(1.-wet));
  gRough=mix(gRough,.8,uDust*.6);
  gEmit+=dry*(1.-dirt)*uGlow; pic=mix(pic,pic*.25,show);
  diffuseColor=vec4(pic,1.);
`
export function pictureMaterial() {
  const u = {
    tBase: { value: VOID }, tEmpty: { value: VOID }, tFilm: { value: VOID }, tLayers: { value: VOID }, tFx: { value: VOID }, tCrackle: { value: VOID },
    uCells: { value: new THREE.Vector2(512, 512) }, uOut: { value: 0 }, uTime: { value: 0 }, uMix: { value: 0 }, uGlow: { value: 0 }, uHunt: { value: 0 }, uDust: { value: 0 },
    uFilmOn: { value: 0 }, uLensMode: { value: 0 }, uDetail: { value: 1 }, uFade: { value: 1 }, uLens: { value: new THREE.Vector4() }, uSpot: { value: new THREE.Vector4() },
    uReact: { value: new THREE.Color(.5, .9, 1) }, uSweep: { value: 0 }, uDepth: { value: 0 }
  }
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, envMapIntensity: .55 })
  m.uniforms = u
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      varying vec2 vPic; uniform float uDepth; uniform sampler2D tBase;`).replace('#include <begin_vertex>', `#include <begin_vertex>
      vPic=uv; if(uDepth>0.){ float far=smoothstep(.0,.62,uv.y); float side=abs(uv.x-.5)*2.;
        transformed.z-=uDepth*(far*far*1.6-(1.-uv.y)*.25-side*side*.55*(1.-far)); transformed.xy*=1.+uDepth*.16*far; }`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_HEAD)
      .replace('#include <map_fragment>', 'gEmit=vec3(0.); gRough=.5;\n' + FRAG_BODY)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRough;')
      .replace('#include <normal_fragment_maps>', `{
        vec2 e=vec2(1.6)/uCells/2.; vec2 lx=vec2(e.x,0.)*uCells/512., ly=vec2(0.,-e.y)*uCells/512.;
        float h0=relief(uv,L,F);
        float hx=relief(uv+vec2(e.x,0.),texture2D(tLayers,luv+lx),texture2D(tFx,luv+lx));
        float hy=relief(uv+vec2(0.,e.y),texture2D(tLayers,luv+ly),texture2D(tFx,luv+ly));
        normal=bumpWall(normal,h0,hx,hy,2.4*uDetail); }`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=gEmit;')
  }
  return m
}

// A gilt frame: one profile swept round the rectangle, then carved by the
// ornament texture so the silhouette itself is lumpy.
const PROFILE = [[0, .015], [.02, .05], [.035, .052], [.05, .035], [.09, .06], [.13, .12], [.18, .155], [.225, .15], [.25, .115], [.27, .12], [.285, .10], [.30, .02]]
let ornament = null
export function setOrnament(img) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, 256, 128)
  const d = x.getImageData(0, 0, 256, 128).data; ornament = new Float32Array(256 * 128)
  for (let i = 0; i < ornament.length; i++) ornament[i] = (d[i * 4] * .5 + d[i * 4 + 1] * .5) / 255
}
export const FRAME_W = .30
export function frameGeometry(w, h, detail = 1, seed = 0) {
  const pos = [], uv = [], idx = [], along = []
  const per = 2 * (w + h), step = .024 / detail
  const pr = []
  for (let i = 0; i < PROFILE.length - 1; i++) { const n = detail > .7 ? 3 : 2; for (let k = 0; k < n; k++) { const t = k / n; pr.push([PROFILE[i][0] * (1 - t) + PROFILE[i + 1][0] * t, PROFILE[i][1] * (1 - t) + PROFILE[i + 1][1] * t]) } }
  pr.push(PROFILE.at(-1))
  const sides = [[-w / 2, h / 2, 1, 0, 0, 1, w], [w / 2, h / 2, 0, -1, 1, 0, h], [w / 2, -h / 2, -1, 0, 0, -1, w], [-w / 2, -h / 2, 0, 1, -1, 0, h]]
  let run = 0
  for (const [x0, y0, dx, dy, nx, ny, len] of sides) {
    const n = Math.max(8, Math.round((len + FRAME_W * 2) / step)), base = pos.length / 3
    for (let i = 0; i <= n; i++) {
      const t = i / n
      for (let j = 0; j < pr.length; j++) {
        const [o, z] = pr[j], s = -o + t * (len + 2 * o)
        const u = (run + s) / 1.35 + seed * .37, v = o / FRAME_W
        const near = Math.exp(-(((s - len / 2) / .17) ** 2)) + Math.exp(-((s / .15) ** 2)) + Math.exp(-(((s - len) / .15) ** 2))
        const m = Math.sin(Math.PI * Math.min(1, Math.max(0, (v - .3) / .62)))
        const a = ornament[(Math.floor((((u % 1) + 1) % 1) * 256) % 256) + 256 * Math.min(127, Math.floor(v * 127))]
        const lift = m > 0 ? m * ((a - .35) * .085 + near * (.018 + .05 * a)) : 0
        const out = o + (v > .55 ? (v - .55) / .45 * near * (.045 + .035 * Math.sin(s * 40)) : 0) + (v > .9 ? (a - .5) * .03 : 0)
        pos.push(x0 + dx * s + nx * out, y0 + dy * s + ny * out, z + lift); uv.push(u, v)
        along.push((run + Math.min(len, Math.max(0, s))) / per)
        if (i < n && j < pr.length - 1) { const a0 = base + i * pr.length + j; idx.push(a0, a0 + pr.length, a0 + 1, a0 + 1, a0 + pr.length, a0 + pr.length + 1) }
      }
    }
    run += len
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('along', new THREE.Float32BufferAttribute(along, 1))
  g.setIndex(idx); g.computeVertexNormals(); return g
}
export function giltMaterial(tex) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: .4, envMapIntensity: 1.9 })
  m.uniforms = { tGilt: { value: tex }, uGilt: { value: 0 }, uFlash: { value: 0 } }
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, m.uniforms)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float along; varying vec2 vG; varying float vA;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=uv; vA=along;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D tGilt; uniform float uGilt,uFlash; varying vec2 vG; varying float vA; ${NOISE}
      float gm(vec2 u){ return luma(texture2D(tGilt,vec2(u.x,u.y)).rgb); }`)
      .replace('#include <map_fragment>', `vec3 g3=texture2D(tGilt,vG).rgb; float hgt=luma(g3);
        float shine=smoothstep(-.03,.03,uGilt*1.06-vA-.02); shine=max(shine*.96,.0);
        float cav=smoothstep(.10,.55,hgt); float prof=smoothstep(.0,.13,vG.y)*mix(1.,.45,smoothstep(.16,.24,vG.y)*(1.-smoothstep(.24,.42,vG.y)));
        float ao=mix(.22,1.,cav)*mix(.35,1.,prof)*mix(1.,.5,smoothstep(.93,1.,vG.y));
        vec3 dull=vec3(.66,.42,.16)*(.55+.6*vnoise(vG*vec2(30.,9.))); vec3 gold=vec3(1.,.70,.27);
        diffuseColor.rgb=mix(dull,gold,shine)*ao; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.06,.025),(1.-cav)*.5*(1.-shine));`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.46,.22,shine)+(1.-cav)*.25;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=mix(.72,1.,shine);')
      .replace('#include <normal_fragment_maps>', `{ vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition); vec2 dux=dFdx(vG),duy=dFdy(vG);
        float h0=gm(vG),hx=gm(vG+dux)-h0,hy=gm(vG+duy)-h0; vec3 r1=cross(dpy,normal),r2=cross(normal,dpx); float det=dot(dpx,r1);
        vec3 gr=sign(det)*(hx*r1+hy*r2)*.05; normal=unit(abs(det)*normal-gr,normal); }`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vec3(1.,.72,.3)*uFlash*hgt*.8;')
  }
  return m
}
