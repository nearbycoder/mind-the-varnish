// Shared shader pieces. GLSL leaves pow, sqrt and log of a negative number,
// normalize of nothing, and smoothstep with its edges reversed undefined, and
// some drivers do return NaN. tests/shaders.test.mjs looks for all of them.
export const NOISE = /* glsl */`
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+7.1; a*=.5; } return s; }
vec3 unit(vec3 v, vec3 other){ float l=dot(v,v); return l>1e-30?v*inversesqrt(l):other; }
float rimLight(vec3 n, vec3 v){ float k=1.-clamp(abs(dot(unit(n,vec3(0.,0.,1.)),unit(v,vec3(0.,0.,1.)))),0.,1.); return k*k*k; }
float luma(vec3 c){ return dot(c,vec3(.299,.587,.114)); }
`
// Bump from three height taps, in the tangent frame of a flat wall.
export const BUMP = /* glsl */`
vec3 bumpWall(vec3 n, float h0, float hx, float hy, float k){
  vec3 t=viewMatrix[0].xyz, b=viewMatrix[1].xyz;
  return unit(n-(t*(hx-h0)+b*(hy-h0))*k,n);
}
`
