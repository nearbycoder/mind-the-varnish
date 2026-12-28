var Gf=Object.defineProperty;var ra=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(i){throw e=[i],i}};var Vf=(s,t)=>{for(var e in t)Gf(s,e,{get:t[e],enumerable:!0})};function Xf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Yf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cd(){let s=cr("canvas");return s.style.display="block",s}function Jc(...s){let t="THREE."+s.shift();Ms?Ms("log",t,...s):console.log(t,...s)}function hd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ot(...s){s=hd(s);let t="THREE."+s.shift();if(Ms)Ms("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function zt(...s){s=hd(s);let t="THREE."+s.shift();if(Ms)Ms("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function _i(...s){let t=s.join(" ");t in Vh||(Vh[t]=!0,Ot(...s))}function ud(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function bn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[s&255]+Qe[s>>8&255]+Qe[s>>16&255]+Qe[s>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function jt(s,t,e){return Math.max(t,Math.min(e,s))}function jc(s,t){return(s%t+t)%t}function $f(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Zf(s,t,e){return s!==t?(e-s)/(t-s):0}function sr(s,t,e){return(1-e)*s+e*t}function Kf(s,t,e,i){return sr(s,t,1-Math.exp(-e*i))}function Jf(s,t=1){return t-Math.abs(jc(s,t*2)-t)}function jf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Qf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function tp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ep(s,t){return s+Math.random()*(t-s)}function ip(s){return s*(.5-Math.random())}function np(s){s!==void 0&&(Wh=s);let t=Wh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sp(s){return s*nr}function rp(s){return s*Un}function ap(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function op(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Zr(s){return Math.pow(2,Math.floor(Math.log2(s)))}function lp(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),p=r((i-t)/2),m=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*p,o*h,o*c);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Qc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function pd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}function cp(){let s={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(n.r=Qi(n.r),n.g=Qi(n.g),n.b=Qi(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(n.r=xs(n.r),n.g=xs(n.g),n.b=xs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Li?lr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Fn]:{primaries:t,whitePoint:i,transfer:lr,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),s}function Qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Gl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ja.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}function Yl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function ec(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Ln.fromArray(s,r);let o=n.x*Math.abs(Ln.x)+n.y*Math.abs(Ln.y)+n.z*Math.abs(Ln.z),l=t.dot(Ln),c=e.dot(Ln),h=i.dot(Ln);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Tp(s,t,e,i,n,r,a,o){let l;if(t.side===ai?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===_n,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Aa);return c<e.near||c>e.far?null:{distance:c,point:Aa.clone(),object:s}}function Ra(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,ya),s.getVertexAttribute("position",l,Ma),s.getVertexAttribute("position",c,ba);let h=Tp(s,t,e,i,ya,Ma,ba,ou);if(h){let u=new N;fr.getBarycoord(ou,ya,Ma,ba,u),n&&(s.getVertexAttribute("uv",o,Sa),s.getVertexAttribute("uv",l,wa),s.getVertexAttribute("uv",c,Ea),h.uv=new et().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ea,u.z)),r&&(s.getVertexAttribute("uv1",o,Sa),s.getVertexAttribute("uv1",l,wa),s.getVertexAttribute("uv1",c,Ea),h.uv1=new et().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ea,u.z)),a&&(s.getVertexAttribute("normal",o,su),s.getVertexAttribute("normal",l,ru),s.getVertexAttribute("normal",c,au),h.normal=new N().addScaledVector(su,u.x).addScaledVector(ru,u.y).addScaledVector(au,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};fr.getNormal(ya,Ma,ba,d.normal),h.face=d,h.barycoord=u}return h}function xu(s,t,e,i,n,r,a){let o=vc.distanceSqToPoint(s);if(o<e){let l=new N;vc.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function th(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}function yu(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Ip(s,t){let e=1-s;return e*e*t}function Pp(s,t){return 2*(1-s)*s*t}function Lp(s,t){return s*s*t}function rr(s,t,e,i){return Ip(s,t)+Pp(s,e)+Lp(s,i)}function Dp(s,t){let e=1-s;return e*e*e*t}function Np(s,t){let e=1-s;return 3*e*e*s*t}function Fp(s,t){return 3*(1-s)*s*s*t}function Up(s,t){return s*s*s*t}function ar(s,t,e,i,n){return Dp(s,t)+Np(s,e)+Fp(s,i)+Up(s,n)}function Op(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=gd(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Gp(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<n;d+=e){let p=s[d],m=s[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Cr(r,a,e,o,l,c,0),a}function gd(s,t,e,i,n){let r;if(n===Qp(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Mu(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Mu(a/i|0,s[a],s[a+1],r);return r&&As(r,r.next)&&(Pr(r),r=r.next),r}function zn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(As(e,e.next)||Te(e.prev,e,e.next)===0)){if(Pr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Cr(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Yp(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Bp(s,i,n,r):kp(s)){t.push(l.i,s.i,c.i),Pr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=zp(zn(s),t),Cr(s,t,e,i,n,r,2)):a===2&&Hp(s,t,e,i,n,r):Cr(zn(s),t,e,i,n,r,1);break}}}function kp(s){let t=s.prev,e=s,i=s.next;if(Te(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&ir(n,o,r,l,a,c,m.x,m.y)&&Te(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bp(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Te(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,p=Math.min(o,l,c),m=Math.min(h,u,d),v=Math.max(o,l,c),f=Math.max(h,u,d),g=_c(p,m,t,e,i),_=_c(v,f,t,e,i),S=s.prevZ,y=s.nextZ;for(;S&&S.z>=g&&y&&y.z<=_;){if(S.x>=p&&S.x<=v&&S.y>=m&&S.y<=f&&S!==n&&S!==a&&ir(o,h,l,u,c,d,S.x,S.y)&&Te(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=p&&y.x<=v&&y.y>=m&&y.y<=f&&y!==n&&y!==a&&ir(o,h,l,u,c,d,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=p&&S.x<=v&&S.y>=m&&S.y<=f&&S!==n&&S!==a&&ir(o,h,l,u,c,d,S.x,S.y)&&Te(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=f&&y!==n&&y!==a&&ir(o,h,l,u,c,d,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zp(s,t){let e=s;do{let i=e.prev,n=e.next.next;!As(i,n)&&vd(i,e,e.next,n)&&Ir(i,n)&&Ir(n,i)&&(t.push(i.i,e.i,n.i),Pr(e),Pr(e.next),e=s=n),e=e.next}while(e!==s);return zn(e)}function Hp(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kp(a,o)){let l=_d(a,o);a=zn(a,a.next),l=zn(l,l.next),Cr(a,t,e,i,n,r,0),Cr(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Gp(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=gd(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Zp(c))}n.sort(Vp);for(let r=0;r<n.length;r++)e=Wp(n[r],e);return e}function Vp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Wp(s,t){let e=Xp(s,t);if(!e)return t;let i=_d(e,s);return zn(i,i.next),zn(e,e.next)}function Xp(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(As(s,e))return e;do{if(As(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&xd(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Ir(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&qp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function qp(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function Yp(s,t,e,i){let n=s;do n.z===0&&(n.z=_c(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,$p(n)}function $p(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function _c(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Zp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function xd(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function ir(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&xd(s,t,e,i,n,r,a,o)}function Kp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Jp(s,t)&&(Ir(s,t)&&Ir(t,s)&&jp(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||As(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function As(s,t){return s.x===t.x&&s.y===t.y}function vd(s,t,e,i){let n=Fa(Te(s,t,e)),r=Fa(Te(s,t,i)),a=Fa(Te(e,i,s)),o=Fa(Te(e,i,t));return!!(n!==r&&a!==o||n===0&&Na(s,e,t)||r===0&&Na(s,i,t)||a===0&&Na(e,s,i)||o===0&&Na(e,t,i))}function Na(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Fa(s){return s>0?1:s<0?-1:0}function Jp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&vd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ir(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function jp(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function _d(s,t){let e=yc(s.i,s.x,s.y),i=yc(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Mu(s,t,e,i){let n=yc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Pr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function yc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qp(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}function bu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Su(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function em(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function im(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}function Kn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(wu(n))n.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(wu(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ei(s){let t={};for(let e=0;e<s.length;e++){let i=Kn(s[e]);for(let n in i)t[n]=i[n]}return t}function wu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function nm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function eh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}function ps(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ua(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Md(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function am(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function om(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Md(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=am(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Eu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Tu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}function sh(s,t,e,i){let n=gm(i);switch(e){case Xc:return s*t;case To:return s*t/n.components*n.byteLength;case Ao:return s*t/n.components*n.byteLength;case Mn:return s*t*2/n.components*n.byteLength;case Ro:return s*t*2/n.components*n.byteLength;case qc:return s*t*3/n.components*n.byteLength;case ci:return s*t*4/n.components*n.byteLength;case Co:return s*t*4/n.components*n.byteLength;case Vr:case Wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:case Do:return Math.max(s,16)*Math.max(t,8)/4;case Io:case Lo:return Math.max(s,8)*Math.max(t,8)/2;case No:case Fo:case Oo:case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Uo:case Yr:case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Go:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case jo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case tl:case el:case il:return Math.ceil(s/4)*Math.ceil(t/4)*16;case nl:case sl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case $r:case rl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gm(s){switch(s){case oi:case Hc:return{byteLength:1,components:1};case Us:case Gc:case Ze:return{byteLength:2,components:1};case wo:case Eo:return{byteLength:2,components:4};case Pi:case So:case li:return{byteLength:4,components:1};case Vc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Pu,Ac,Lu,Wn,Du,Ls,_n,ai,Ee,Xn,Ds,Ns,Rc,Cc,Fs,qn,Nu,Fu,Uu,Ou,ku,Yn,Bu,zu,Ic,zr,Hu,Gu,Vu,Wu,Xu,qu,Yu,$u,Zu,Ga,Va,Wa,vs,Xa,qa,Ya,$a,Pc,Ku,Ju,yi,Lc,Dc,Nc,Fc,Uc,Oc,kc,fc,ju,Bc,sn,yn,Hr,Gr,_s,xi,Za,we,bo,zc,He,Qu,$n,oi,Hc,Gc,Us,So,Pi,li,Ze,wo,Eo,Zn,Vc,Wc,Xc,qc,ci,Oi,Wi,To,Ao,Mn,Ro,Co,Vr,Wr,Xr,qr,Io,Po,Lo,Do,No,Fo,Uo,Oo,ko,Yr,Bo,zo,Ho,Go,Vo,Wo,Xo,qo,Yo,$o,Zo,Ko,Jo,jo,Qo,tl,el,il,nl,sl,$r,rl,or,Ka,za,pc,mc,gc,xc,td,al,ed,Li,ze,Fn,lr,ge,Ha,id,nd,sd,rd,Yc,ad,od,$c,Zc,ld,Kc,vi,ys,qf,Vh,Ms,dd,ki,Qe,Wh,nr,Un,Sn,et,Bi,N,zl,Xh,qt,Hl,qh,Yh,ce,ns,Ja,hp,bs,up,Vl,Ye,Kt,ja,Ge,hr,Qa,ne,ss,wi,dp,fp,cn,ca,hi,$h,Zh,tn,ur,pp,Kh,rs,$i,ha,$s,mp,gp,Jh,jh,Qh,tu,xp,as,Wl,Xl,ql,Oe,_e,vp,Ss,md,Ei,In,It,ti,dr,On,Ti,Zi,$l,Ki,os,ls,eu,Zl,Kl,Jl,jl,Ql,tc,fr,Ci,Ji,Ai,ua,cs,hs,us,hn,un,Pn,Zs,da,fa,Ln,_p,Ue,pa,yp,ri,kn,pr,te,Mp,Ks,ic,Ii,bp,gi,nc,ds,ui,Js,Ni,ma,ga,Ce,sc,Sp,wp,Ri,Ep,en,ji,rc,xa,va,ws,zi,iu,Dn,_a,nu,ya,Ma,ba,su,ru,au,Sa,wa,Ea,ac,Ta,ou,Aa,Ht,js,lu,cu,hu,Qs,Ca,oc,uu,lc,mr,Es,di,du,Ap,gr,Bn,fs,fu,Ia,pu,Rp,tr,er,xr,Nn,Cp,Pa,fn,mu,to,eo,gu,vc,La,Da,vr,_r,pn,nn,yr,Mr,fi,Pe,br,pi,Ts,io,vu,_u,cc,hc,uc,mn,Sr,no,wr,so,Er,Tr,Ar,ro,ao,Rr,Hi,Mc,Ui,Rs,tm,Gi,Ie,Lr,Vi,Dr,Hn,yd,sm,rm,$e,oo,he,Nr,lo,co,gn,ho,uo,fo,po,mi,xn,mo,go,xo,Fr,vn,vo,_o,bd,yo,Gn,Ur,dc,Au,Ru,Cs,Oa,ka,Fi,Vn,dn,Cu,Iu,qe,bc,Or,Sc,Is,kr,wc,Br,ms,gs,Ps,Mo,ih,lm,nh,cm,hm,um,dm,fm,pm,mm,Ba,Ec,Se,F_,Tc,rh=ra(()=>{Pu=0,Ac=1,Lu=2,Wn=1,Du=2,Ls=3,_n=0,ai=1,Ee=2,Xn=0,Ds=1,Ns=2,Rc=3,Cc=4,Fs=5,qn=100,Nu=101,Fu=102,Uu=103,Ou=104,ku=200,Yn=201,Bu=202,zu=203,Ic=204,zr=205,Hu=206,Gu=207,Vu=208,Wu=209,Xu=210,qu=211,Yu=212,$u=213,Zu=214,Ga=0,Va=1,Wa=2,vs=3,Xa=4,qa=5,Ya=6,$a=7,Pc=0,Ku=1,Ju=2,yi=0,Lc=1,Dc=2,Nc=3,Fc=4,Uc=5,Oc=6,kc=7,fc="attached",ju="detached",Bc=300,sn=301,yn=302,Hr=303,Gr=304,_s=1e3,xi=1001,Za=1002,we=1003,bo=1004,zc=1005,He=1006,Qu=1007,$n=1008,oi=1009,Hc=1010,Gc=1011,Us=1012,So=1013,Pi=1014,li=1015,Ze=1016,wo=1017,Eo=1018,Zn=1020,Vc=35902,Wc=35899,Xc=1021,qc=1022,ci=1023,Oi=1026,Wi=1027,To=1028,Ao=1029,Mn=1030,Ro=1031,Co=1033,Vr=33776,Wr=33777,Xr=33778,qr=33779,Io=35840,Po=35841,Lo=35842,Do=35843,No=36196,Fo=37492,Uo=37496,Oo=37488,ko=37489,Yr=37490,Bo=37491,zo=37808,Ho=37809,Go=37810,Vo=37811,Wo=37812,Xo=37813,qo=37814,Yo=37815,$o=37816,Zo=37817,Ko=37818,Jo=37819,jo=37820,Qo=37821,tl=36492,el=36494,il=36495,nl=36283,sl=36284,$r=36285,rl=36286,or=2300,Ka=2301,za=2302,pc=2303,mc=2400,gc=2401,xc=2402,td=3200,al=0,ed=1,Li="",ze="srgb",Fn="srgb-linear",lr="linear",ge="srgb",Ha=7680,id=519,nd=512,sd=513,rd=514,Yc=515,ad=516,od=517,$c=518,Zc=519,ld=35044,Kc="300 es",vi=2e3,ys=2001;qf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qf.Float16Array=Float16Array);Vh={},Ms=null;dd={[Ga]:Ga,[Wa]:Ya,[Xa]:Xa,[vs]:qa,[Va]:Va,[Ya]:Wa,[$a]:$a,[qa]:vs},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wh=1234567,nr=Math.PI/180,Un=180/Math.PI;Sn={DEG2RAD:nr,RAD2DEG:Un,generateUUID:bn,clamp:jt,euclideanModulo:jc,mapLinear:$f,inverseLerp:Zf,lerp:sr,damp:Kf,pingpong:Jf,smoothstep:jf,smootherstep:Qf,randInt:tp,randFloat:ep,randFloatSpread:ip,seededRandom:np,degToRad:sp,radToDeg:rp,isPowerOfTwo:ap,ceilPowerOfTwo:op,floorPowerOfTwo:Zr,setQuaternionFromProperEuler:lp,normalize:pd,denormalize:fd},et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==p||h!==m){let f=l*d+c*p+h*m+u*v;f<0&&(d=-d,p=-p,m=-m,v=-v,f=-f);let g=1-o;if(f<.9995){let _=Math.acos(f),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+d*o,c=c*g+p*o,h=h*g+m*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+p*o,h=h*g+m*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-o*p,t[e+2]=c*m+h*p+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),p=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zl.copy(this).projectOnVector(t),this.sub(zl)}reflect(t){return this.sub(zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zl=new N,Xh=new Bi,qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=n[0],f=n[3],g=n[6],_=n[1],S=n[4],y=n[7],T=n[2],w=n[5],x=n[8];return r[0]=a*v+o*_+l*T,r[3]=a*f+o*S+l*w,r[6]=a*g+o*y+l*x,r[1]=c*v+h*_+u*T,r[4]=c*f+h*S+u*w,r[7]=c*g+h*y+u*x,r[2]=d*v+p*_+m*T,r[5]=d*f+p*S+m*w,r[8]=d*g+p*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=e*u+i*d+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hl.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hl.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new qt,qh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce=cp();Ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ns===void 0&&(ns=cr("canvas")),ns.width=t.width,ns.height=t.height;let n=ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ns}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qi(e[i]/255)*255):e[i]=Qi(e[i]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hp=0,bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Gl(n[a].image)):r.push(Gl(n[a]))}else r=Gl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};up=0,Vl=new N,Ye=class s extends ki{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=xi,n=xi,r=He,a=$n,o=ci,l=oi,c=s.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=bn(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Bc;Ye.DEFAULT_ANISOTROPY=1;Kt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],v=l[2],f=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(p+1)/2,T=(g+1)/2,w=(h+d)/4,x=(u+v)/4,b=(m+f)/4;return S>y&&S>T?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=w/i,r=x/i):y>T?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=w/n,r=b/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=x/r,n=b/r),this.set(i,n,r,e),this}let _=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Kt(0,0,t,e),this.scissorTest=!1,this.viewport=new Kt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ye({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},hr=class extends Ye{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=we,this.minFilter=we,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Qa=class extends Ye{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=we,this.minFilter=we,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ne=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,d,p,m,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,p,m,v,f)}set(t,e,i,n,r,a,o,l,c,h,u,d,p,m,v,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,v=c*u;e[0]=d+v*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,fp)}lookAt(t,e,i){let n=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),cn.crossVectors(i,hi),cn.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),cn.crossVectors(i,hi)),cn.normalize(),ca.crossVectors(hi,cn),n[0]=cn.x,n[4]=ca.x,n[8]=hi.x,n[1]=cn.y,n[5]=ca.y,n[9]=hi.y,n[2]=cn.z,n[6]=ca.z,n[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],_=i[3],S=i[7],y=i[11],T=i[15],w=n[0],x=n[4],b=n[8],C=n[12],R=n[1],L=n[5],D=n[9],I=n[13],O=n[2],B=n[6],W=n[10],z=n[14],j=n[3],q=n[7],K=n[11],at=n[15];return r[0]=a*w+o*R+l*O+c*j,r[4]=a*x+o*L+l*B+c*q,r[8]=a*b+o*D+l*W+c*K,r[12]=a*C+o*I+l*z+c*at,r[1]=h*w+u*R+d*O+p*j,r[5]=h*x+u*L+d*B+p*q,r[9]=h*b+u*D+d*W+p*K,r[13]=h*C+u*I+d*z+p*at,r[2]=m*w+v*R+f*O+g*j,r[6]=m*x+v*L+f*B+g*q,r[10]=m*b+v*D+f*W+g*K,r[14]=m*C+v*I+f*z+g*at,r[3]=_*w+S*R+y*O+T*j,r[7]=_*x+S*L+y*B+T*q,r[11]=_*b+S*D+y*W+T*K,r[15]=_*C+S*I+y*z+T*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],v=t[7],f=t[11],g=t[15],_=l*p-c*d,S=o*p-c*u,y=o*d-l*u,T=a*p-c*h,w=a*d-l*h,x=a*u-o*h;return e*(v*_-f*S+g*y)-i*(m*_-f*T+g*w)+n*(m*S-v*T+g*x)-r*(m*y-v*w+f*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],v=t[13],f=t[14],g=t[15],_=e*o-i*a,S=e*l-n*a,y=e*c-r*a,T=i*l-n*o,w=i*c-r*o,x=n*c-r*l,b=h*v-u*m,C=h*f-d*m,R=h*g-p*m,L=u*f-d*v,D=u*g-p*v,I=d*g-p*f,O=_*I-S*D+y*L+T*R-w*C+x*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=(o*I-l*D+c*L)*B,t[1]=(n*D-i*I-r*L)*B,t[2]=(v*x-f*w+g*T)*B,t[3]=(d*w-u*x-p*T)*B,t[4]=(l*R-a*I-c*C)*B,t[5]=(e*I-n*R+r*C)*B,t[6]=(f*y-m*x-g*S)*B,t[7]=(h*x-d*y+p*S)*B,t[8]=(a*D-o*R+c*b)*B,t[9]=(i*R-e*D-r*b)*B,t[10]=(m*w-v*y+g*_)*B,t[11]=(u*y-h*w-p*_)*B,t[12]=(o*C-a*L-l*b)*B,t[13]=(e*L-i*C+n*b)*B,t[14]=(v*S-m*T-f*_)*B,t[15]=(h*T-u*S+d*_)*B,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,v=a*h,f=a*u,g=o*u,_=l*c,S=l*h,y=l*u,T=i.x,w=i.y,x=i.z;return n[0]=(1-(v+g))*T,n[1]=(p+y)*T,n[2]=(m-S)*T,n[3]=0,n[4]=(p-y)*w,n[5]=(1-(d+g))*w,n[6]=(f+_)*w,n[7]=0,n[8]=(m+S)*x,n[9]=(f-_)*x,n[10]=(1-(d+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ss.set(n[0],n[1],n[2]).length(),o=ss.set(n[4],n[5],n[6]).length(),l=ss.set(n[8],n[9],n[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,h=1/o,u=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,e.setFromRotationMatrix(wi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=vi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===vi)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ys)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=vi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===vi)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===ys)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ss=new N,wi=new ne,dp=new N(0,0,0),fp=new N(1,1,1),cn=new N,ca=new N,hi=new N,$h=new ne,Zh=new Bi,tn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $h.makeRotationFromQuaternion(t),this.setFromRotationMatrix($h,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pp=0,Kh=new N,rs=new Bi,$i=new ne,ha=new N,$s=new N,mp=new N,gp=new Bi,Jh=new N(1,0,0),jh=new N(0,1,0),Qh=new N(0,0,1),tu={type:"added"},xp={type:"removed"},as={type:"childadded",child:null},Wl={type:"childremoved",child:null},Xl=!0,ql=!0,Oe=class s extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new tn,i=new Bi,n=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ne},normalMatrix:{value:new qt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Xl,this.matrixWorldAutoUpdate=ql,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(jh,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(jh,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ha.copy(t):ha.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt($s,ha,this.up):$i.lookAt(ha,$s,this.up),this.quaternion.setFromRotationMatrix($i),n&&($i.extractRotation(n.matrixWorld),rs.setFromRotationMatrix($i),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tu),as.child=t,this.dispatchEvent(as),as.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),Wl.child=t,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tu),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ql=t}};Oe.DEFAULT_UP=new N(0,1,0);_e=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let f=e.getJointPose(v,i),g=this._getHandJoint(c,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new _e;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},In={h:0,s:0,l:0};It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ce.workingColorSpace){if(t=jc(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Yl(a,r,t+1/3),this.g=Yl(a,r,t),this.b=Yl(a,r,t-1/3)}return ce.colorSpaceToWorking(this,n),this}setStyle(t,e=ze){function i(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let i=md[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ce.workingToColorSpace(ti.copy(this),t),Math.round(jt(ti.r*255,0,255))*65536+Math.round(jt(ti.g*255,0,255))*256+Math.round(jt(ti.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(ti.copy(this),e);let i=ti.r,n=ti.g,r=ti.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=ze){ce.workingToColorSpace(ti.copy(this),t);let e=ti.r,i=ti.g,n=ti.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(In),Ei.s===0&&(Ei.h=In.h),In.s===0&&(In.h=Ei.h);let i=sr(Ei.h,In.h,e),n=sr(Ei.s,In.s,e),r=sr(Ei.l,In.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new It;It.NAMES=md;dr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},On=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new N,Zi=new N,$l=new N,Ki=new N,os=new N,ls=new N,eu=new N,Zl=new N,Kl=new N,Jl=new N,jl=new Kt,Ql=new Kt,tc=new Kt,fr=class s{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ti.subVectors(t,e),n.cross(Ti);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ti.subVectors(n,e),Zi.subVectors(i,e),$l.subVectors(t,e);let a=Ti.dot(Ti),o=Ti.dot(Zi),l=Ti.dot($l),c=Zi.dot(Zi),h=Zi.dot($l),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return jl.setScalar(0),Ql.setScalar(0),tc.setScalar(0),jl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,i),tc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(jl,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(tc,r.z),a}static isFrontFacing(t,e,i,n){return Ti.subVectors(i,e),Zi.subVectors(t,e),Ti.cross(Zi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Ti.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;os.subVectors(n,i),ls.subVectors(r,i),Zl.subVectors(t,i);let l=os.dot(Zl),c=ls.dot(Zl);if(l<=0&&c<=0)return e.copy(i);Kl.subVectors(t,n);let h=os.dot(Kl),u=ls.dot(Kl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(os,a);Jl.subVectors(t,r);let p=os.dot(Jl),m=ls.dot(Jl);if(m>=0&&p<=m)return e.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(ls,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return eu.subVectors(r,n),o=(u-h)/(u-h+(p-m)),e.copy(n).addScaledVector(eu,o);let g=1/(f+v+d);return a=v*g,o=d*g,e.copy(i).addScaledVector(os,a).addScaledVector(ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ci=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ai):Ai.fromBufferAttribute(r,a),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ua.copy(i.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zs),da.subVectors(this.max,Zs),cs.subVectors(t.a,Zs),hs.subVectors(t.b,Zs),us.subVectors(t.c,Zs),!ec(_p,cs,hs,us,da)))return!1;hn.subVectors(hs,cs),un.subVectors(us,hs),Pn.subVectors(cs,us);let e=[0,-hn.z,hn.y,0,-un.z,un.y,0,-Pn.z,Pn.y,hn.z,0,-hn.x,un.z,0,-un.x,Pn.z,0,-Pn.x,-hn.y,hn.x,0,-un.y,un.x,0,-Pn.y,Pn.x,0];return ec(e,cs,hs,us,da)?(fa.crossVectors(hn,un),e=[fa.x,fa.y,fa.z],ec(e,cs,hs,us,da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new N,new N,new N,new N,new N,new N,new N,new N],Ai=new N,ua=new Ci,cs=new N,hs=new N,us=new N,hn=new N,un=new N,Pn=new N,Zs=new N,da=new N,fa=new N,Ln=new N,_p=[1,0,0,0,1,0,0,0,1];Ue=new N,pa=new et,yp=0,ri=class extends ki{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ld,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?Qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pd(t,this.array)}},kn=class extends ri{constructor(t,e,i){super(new Uint16Array(t),e,i)}},pr=class extends ri{constructor(t,e,i){super(new Uint32Array(t),e,i)}},te=class extends ri{constructor(t,e,i){super(new Float32Array(t),e,i)}},Mp=new Ci,Ks=new N,ic=new N,Ii=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Mp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ks,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(ic)),this.expandByPoint(Ks.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bp=0,gi=new ne,nc=new Oe,ds=new N,ui=new Ci,Js=new Ci,Ni=new N,ma=new N,ga=new N,Ce=class s extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xf(t)?pr:kn)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,i){return gi.makeTranslation(t,e,i),this.applyMatrix4(gi),this}scale(t,e,i){return gi.makeScale(t,e,i),this.applyMatrix4(gi),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,ui.min),ga.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(ma.addVectors(ui.min,Js.min),ga.addVectors(ui.max,Js.max),ui.expandByPoint(ma),ui.expandByPoint(ga)):(ui.expandByPoint(Js.min),ui.expandByPoint(Js.max))}ui.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ni.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ni));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ni.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(t,c),Ni.add(ds)),n=Math.max(n,i.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ri(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new N,l[C]=new N;let h=new N,u=new N,d=new N,p=new et,m=new et,v=new et,f=new N,g=new N;function _(C,R,L){c[C]=c[R]=c[L]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(p),v.sub(p);let D=1/(m.x*v.y-v.x*m.y);isFinite(D)&&(f.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(D),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(D),o[C].add(f),o[R].add(f),o[L].add(f),l[C].add(g),l[R].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,R=S.length;C<R;++C){let L=S[C],D=L.start,I=L.count;for(let O=D,B=Math.min(t.count,D+I);O<B;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new N,T=new N,w=new N,x=new N;function b(C){w.fromBufferAttribute(n,C),x.copy(w);let R=o[C];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,R);let D=T.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,R=i.count;C<R;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ri(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),v=t.getX(d+1),f=t.getX(d+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ni.fromBufferAttribute(t,e),Ni.normalize(),t.setXYZ(e,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let g=0;g<h;g++)d[m++]=c[p++]}return new ri(d,h,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sc=new N,Sp=new N,wp=new qt,Ri=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=sc.subVectors(i,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(sc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wp.getNormalMatrix(t),n=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ep=0,en=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=Ds,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=zr,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ri().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ji=new N,rc=new N,xa=new N,va=new N,ws=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){rc.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),va.copy(this.origin).sub(rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xa),o=va.dot(this.direction),l=-va.dot(xa),c=va.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(rc).addScaledVector(xa,d),p}intersectSphere(t,e){if(t.radius<0)return null;ji.subVectors(t.center,this.origin);let i=ji.dot(this.direction),n=ji.dot(ji)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,v=e.y-a.y,f=e.z-a.z,g=i.x-a.x,_=i.y-a.y,S=i.z-a.z,y=Math.abs(l),T=Math.abs(c),w=Math.abs(h),x,b,C,R,L,D,I,O,B,W,z,j;if(y>=T&&y>=w?(C=l,D=u,B=m,j=g,l>=0?(x=c,b=h,R=d,L=p,I=v,O=f,W=_,z=S):(x=h,b=c,R=p,L=d,I=f,O=v,W=S,z=_)):T>=w?(C=c,D=d,B=v,j=_,c>=0?(x=h,b=l,R=p,L=u,I=f,O=m,W=S,z=g):(x=l,b=h,R=u,L=p,I=m,O=f,W=g,z=S)):(C=h,D=p,B=f,j=S,h>=0?(x=l,b=c,R=u,L=d,I=m,O=v,W=g,z=_):(x=c,b=l,R=d,L=u,I=v,O=m,W=_,z=g)),C===0)return null;let q=x/C,K=b/C,at=1/C,wt=R-q*D,Xt=L-K*D,$=I-q*B,mt=O-K*B,Et=W-q*j,Nt=z-K*j,vt=Et*mt-Nt*$,Ut=wt*Nt-Xt*Et,Me=$*Xt-mt*wt;if(n){if(vt<0||Ut<0||Me<0)return null}else if((vt<0||Ut<0||Me<0)&&(vt>0||Ut>0||Me>0))return null;let kt=vt+Ut+Me;if(kt===0)return null;let ie=at*(vt*D+Ut*B+Me*j);return(kt>0?ie<0:ie>0)?null:this.at(ie/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends en{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},iu=new ne,Dn=new ws,_a=new Ii,nu=new N,ya=new N,Ma=new N,ba=new N,su=new N,ru=new N,au=new N,Sa=new et,wa=new et,Ea=new et,ac=new Kt,Ta=new Kt,ou=new N,Aa=new N,Ht=class extends Oe{constructor(t=new Ce,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ta.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(ac.fromBufferAttribute(a[c],e),o?Ta.addScaledVector(ac,u):Ta.addScaledVector(ac.sub(i),u))}i.add(Ta)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(r),Dn.copy(t.ray).recast(t.near),!(_a.containsPoint(Dn.origin)===!1&&(Dn.intersectSphere(_a,nu)===null||Dn.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(iu.copy(r).invert(),Dn.copy(t.ray).applyMatrix4(iu),!(i.boundingBox!==null&&Dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Dn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=a[f.materialIndex],_=Math.max(f.start,p.start),S=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let y=_,T=S;y<T;y+=3){let w=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);n=Ra(this,g,t,i,c,h,u,w,x,b),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=f.materialIndex,e.push(n))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=m,g=v;f<g;f+=3){let _=o.getX(f),S=o.getX(f+1),y=o.getX(f+2);n=Ra(this,a,t,i,c,h,u,_,S,y),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=a[f.materialIndex],_=Math.max(f.start,p.start),S=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let y=_,T=S;y<T;y+=3){let w=y,x=y+1,b=y+2;n=Ra(this,g,t,i,c,h,u,w,x,b),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=f.materialIndex,e.push(n))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let f=m,g=v;f<g;f+=3){let _=f,S=f+1,y=f+2;n=Ra(this,a,t,i,c,h,u,_,S,y),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}}}};js=new Kt,lu=new Kt,cu=new Kt,hu=new Kt,Qs=new Kt,Ca=new N,oc=new Ii,uu=new ne,lc=new ws,mr=class extends Ht{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fc,this.bindMatrix=new ne,this.bindMatrixInverse=new ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ci),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ca),this.boundingBox.expandByPoint(Ca)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ii),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ca),this.boundingSphere.expandByPoint(Ca)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(n),t.ray.intersectsSphere(oc)!==!1&&(uu.copy(n).invert(),lc.copy(t.ray).applyMatrix4(uu),!(this.boundingBox!==null&&lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,lc)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Qs.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Qs),i.x=Qs.x,i.y=Qs.y,i.z=Qs.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Kt,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===fc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ju?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ot("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;lu.fromBufferAttribute(n.attributes.skinIndex,t),cu.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(js.copy(e),e.set(0,0,0,0)):(js.set(e.x,e.y,e.z,1),e.set(0,0,0)),js.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=cu.getComponent(r);if(a!==0){let o=lu.getComponent(r);hu.copy(js).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(hu,a)}}return e.isVector4&&(e.w=js.w),e.applyMatrix4(this.bindMatrixInverse)}},Es=class extends Oe{constructor(){super(),this.isBone=!0,this.type="Bone"}},di=class extends Ye{constructor(t=null,e=1,i=1,n,r,a,o,l,c=we,h=we,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},du=new ne,Ap=new ne,gr=class s{constructor(t=[],e=[]){this.uuid=bn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ot("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new ne)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ne;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ap;du.multiplyMatrices(o,e[r]),du.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new di(e,t,t,ci,li);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],a=e[r];a===void 0&&(Ot("Skeleton: No bone found with UUID:",r),a=new Es),this.bones.push(a),this.boneInverses.push(new ne().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},Bn=class extends ri{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new ne,fu=new ne,Ia=[],pu=new Ci,Rp=new ne,tr=new Ht,er=new Ii,xr=class extends Ht{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Rp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),pu.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),er.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,fs),fu.multiplyMatrices(i,fs),tr.matrixWorld=fu,tr.raycast(t,Ia);for(let a=0,o=Ia.length;a<o;a++){let l=Ia[a];l.instanceId=r,l.object=this,e.push(l)}Ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(n*this.count),n,this.count,To,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Nn=new Ii,Cp=new et(.5,.5),Pa=new N,fn=class{constructor(t=new Ri,e=new Ri,i=new Ri,n=new Ri,r=new Ri,a=new Ri){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],v=r[9],f=r[10],g=r[11],_=r[12],S=r[13],y=r[14],T=r[15];if(n[0].setComponents(c-a,p-h,g-m,T-_).normalize(),n[1].setComponents(c+a,p+h,g+m,T+_).normalize(),n[2].setComponents(c+o,p+u,g+v,T+S).normalize(),n[3].setComponents(c-o,p-u,g-v,T-S).normalize(),i)n[4].setComponents(l,d,f,y).normalize(),n[5].setComponents(c-l,p-d,g-f,T-y).normalize();else if(n[4].setComponents(c-l,p-d,g-f,T-y).normalize(),e===vi)n[5].setComponents(c+l,p+d,g+f,T+y).normalize();else if(e===ys)n[5].setComponents(l,d,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Nn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nn)}intersectsSprite(t){Nn.center.set(0,0,0);let e=Cp.distanceTo(t.center);return Nn.radius=.7071067811865476+e,Nn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Pa.x=n.normal.x>0?t.max.x:t.min.x,Pa.y=n.normal.y>0?t.max.y:t.min.y,Pa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mu=new ne,to=class s{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new fn),i[n].setFromProjectionMatrix(mu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new fn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}},eo=class extends en{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gu=new ne,vc=new ws,La=new Ii,Da=new N,vr=class extends Oe{constructor(t=new Ce,e=new eo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(n),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;gu.copy(n).invert(),vc.copy(t.ray).applyMatrix4(gu);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,v=p;m<v;m++){let f=c.getX(m);Da.fromBufferAttribute(u,f),xu(Da,f,l,n,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,v=p;m<v;m++)Da.fromBufferAttribute(u,m),xu(Da,m,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};_r=class extends Ye{constructor(t=[],e=sn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pn=class extends Ye{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nn=class extends Ye{constructor(t,e,i=Pi,n,r,a,o=we,l=we,c,h=Oi,u=1){if(h!==Oi&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yr=class extends nn{constructor(t,e=Pi,i=sn,n,r,a=we,o=we,l,c=Oi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fi=class s extends Ce{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function m(v,f,g,_,S,y,T,w,x,b,C){let R=y/x,L=T/b,D=y/2,I=T/2,O=w/2,B=x+1,W=b+1,z=0,j=0,q=new N;for(let K=0;K<W;K++){let at=K*L-I;for(let wt=0;wt<B;wt++){let Xt=wt*R-D;q[v]=Xt*_,q[f]=at*S,q[g]=O,c.push(q.x,q.y,q.z),q[v]=0,q[f]=0,q[g]=w>0?1:-1,h.push(q.x,q.y,q.z),u.push(wt/x),u.push(1-K/b),z+=1}}for(let K=0;K<b;K++)for(let at=0;at<x;at++){let wt=d+at+B*K,Xt=d+at+B*(K+1),$=d+(at+1)+B*(K+1),mt=d+(at+1)+B*K;l.push(wt,Xt,mt),l.push(Xt,$,mt),j+=6}o.addGroup(p,j,C),p+=j,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Pe=class s extends Ce{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,v=[],f=i/2,g=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(p,2));function _(){let y=new N,T=new N,w=0,x=(e-t)/i;for(let b=0;b<=r;b++){let C=[],R=b/r,L=R*(e-t)+t;for(let D=0;D<=n;D++){let I=D/n,O=I*l+o,B=Math.sin(O),W=Math.cos(O);T.x=L*B,T.y=-R*i+f,T.z=L*W,u.push(T.x,T.y,T.z),y.set(B,x,W).normalize(),d.push(y.x,y.y,y.z),p.push(I,1-R),C.push(m++)}v.push(C)}for(let b=0;b<n;b++)for(let C=0;C<r;C++){let R=v[C][b],L=v[C+1][b],D=v[C+1][b+1],I=v[C][b+1];(t>0||C!==0)&&(h.push(R,L,I),w+=3),(e>0||C!==r-1)&&(h.push(L,D,I),w+=3)}c.addGroup(g,w,0),g+=w}function S(y){let T=m,w=new et,x=new N,b=0,C=y===!0?t:e,R=y===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,f*R,0),d.push(0,R,0),p.push(.5,.5),m++;let L=m;for(let D=0;D<=n;D++){let O=D/n*l+o,B=Math.cos(O),W=Math.sin(O);x.x=C*W,x.y=f*R,x.z=C*B,u.push(x.x,x.y,x.z),d.push(0,R,0),w.x=B*.5+.5,w.y=W*.5*R+.5,p.push(w.x,w.y),m++}for(let D=0;D<n;D++){let I=T+D,O=L+D;y===!0?h.push(O,O+1,I):h.push(O+1,O,I),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},br=class s extends Pe{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,p=(a-h)/d;return(n+p)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new et:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,n=[],r=[],a=[],o=new N,l=new ne;for(let p=0;p<=t;p++){let m=p/t;n[p]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(jt(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(n[p],r[p])}if(e===!0){let p=Math.acos(jt(r[0].dot(r[t]),-1,1));p/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(n[m],p*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ts=class extends pi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},io=class extends Ts{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};vu=new N,_u=new N,cc=new th,hc=new th,uc=new th,mn=class extends pi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new N){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(_u.subVectors(n[0],n[1]).add(n[0]),c=_u);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(vu.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=vu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),cc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,f),hc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,f),uc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,f)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),hc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),uc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(cc.calc(l),hc.calc(l),uc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new N().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Sr=class extends pi{constructor(t=new et,e=new et,i=new et,n=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new et){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ar(t,n.x,r.x,a.x,o.x),ar(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends pi{constructor(t=new N,e=new N,i=new N,n=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new N){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ar(t,n.x,r.x,a.x,o.x),ar(t,n.y,r.y,a.y,o.y),ar(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wr=class extends pi{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends pi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends pi{constructor(t=new et,e=new et,i=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new et){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(rr(t,n.x,r.x,a.x),rr(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends pi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(rr(t,n.x,r.x,a.x),rr(t,n.y,r.y,a.y),rr(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(yu(o,l.x,c.x,h.x,u.x),yu(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new et().fromArray(n))}return this}},ro=Object.freeze({__proto__:null,ArcCurve:io,CatmullRomCurve3:mn,CubicBezierCurve:Sr,CubicBezierCurve3:no,EllipseCurve:Ts,LineCurve:wr,LineCurve3:so,QuadraticBezierCurve:Er,QuadraticBezierCurve3:Tr,SplineCurve:Ar}),ao=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ro[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new ro[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Rr=class extends ao{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wr(this.currentPoint.clone(),new et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Er(this.currentPoint.clone(),new et(t,e),new et(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Sr(this.currentPoint.clone(),new et(t,e),new et(i,n),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ar(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Ts(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hi=class extends Rr{constructor(t){super(t),this.uuid=bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Rr().fromJSON(n))}return this}};Mc=class{static triangulate(t,e,i=2){return Op(t,e,i)}},Ui=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];bu(t),Su(i,t);let a=t.length;e.forEach(bu);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Su(i,e[l]);let o=Mc.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Rs=class s extends Ce{constructor(t=new Hi([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new te(n,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:tm,S,y=!1,T,w,x,b;if(g){S=g.getSpacedPoints(h),y=!0,d=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,tt),w=new N,x=new N,b=new N}d||(f=0,p=0,m=0,v=0);let C=o.extractPoints(c),R=C.shape,L=C.holes;!Ui.isClockWise(R)&&(R=R.reverse());for(let tt=0,ht=L.length;tt<ht;tt++){let ot=L[tt];Ui.isClockWise(ot)&&(L[tt]=ot.reverse())}function I(tt){let ot=10000000000000001e-36,Tt=tt[0];for(let gt=1;gt<=tt.length;gt++){let Zt=gt%tt.length,Dt=tt[Zt],se=Dt.x-Tt.x,oe=Dt.y-Tt.y,pe=se*se+oe*oe,U=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Ne=ot*U*U;if(pe<=Ne){tt.splice(Zt,1),gt--;continue}Tt=Dt}}I(R),L.forEach(I);let O=L.length,B=R;for(let tt=0;tt<O;tt++){let ht=L[tt];R=R.concat(ht)}function W(tt,ht,ot){return ht||zt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ht,ot)}let z=R.length;function j(tt,ht,ot){let Tt,gt,Zt,Dt=tt.x-ht.x,se=tt.y-ht.y,oe=ot.x-tt.x,pe=ot.y-tt.y,U=Dt*Dt+se*se,Ne=Dt*pe-se*oe;if(Math.abs(Ne)>Number.EPSILON){let re=Math.sqrt(U),xe=Math.sqrt(oe*oe+pe*pe),lt=ht.x-se/re,Ae=ht.y+Dt/re,Bt=ot.x-pe/xe,Wt=ot.y+oe/xe,A=((Bt-lt)*pe-(Wt-Ae)*oe)/(Dt*pe-se*oe);Tt=lt+Dt*A-tt.x,gt=Ae+se*A-tt.y;let M=Tt*Tt+gt*gt;if(M<=2)return new et(Tt,gt);Zt=Math.sqrt(M/2)}else{let re=!1;Dt>Number.EPSILON?oe>Number.EPSILON&&(re=!0):Dt<-Number.EPSILON?oe<-Number.EPSILON&&(re=!0):Math.sign(se)===Math.sign(pe)&&(re=!0),re?(Tt=-se,gt=Dt,Zt=Math.sqrt(U)):(Tt=Dt,gt=se,Zt=Math.sqrt(U/2))}return new et(Tt/Zt,gt/Zt)}let q=[];for(let tt=0,ht=B.length,ot=ht-1,Tt=tt+1;tt<ht;tt++,ot++,Tt++)ot===ht&&(ot=0),Tt===ht&&(Tt=0),q[tt]=j(B[tt],B[ot],B[Tt]);let K=[],at,wt=q.concat();for(let tt=0,ht=O;tt<ht;tt++){let ot=L[tt];at=[];for(let Tt=0,gt=ot.length,Zt=gt-1,Dt=Tt+1;Tt<gt;Tt++,Zt++,Dt++)Zt===gt&&(Zt=0),Dt===gt&&(Dt=0),at[Tt]=j(ot[Tt],ot[Zt],ot[Dt]);K.push(at),wt=wt.concat(at)}let Xt;if(f===0)Xt=Ui.triangulateShape(B,L);else{let tt=[],ht=[];for(let ot=0;ot<f;ot++){let Tt=ot/f,gt=p*Math.cos(Tt*Math.PI/2),Zt=m*Math.sin(Tt*Math.PI/2)+v;for(let Dt=0,se=B.length;Dt<se;Dt++){let oe=W(B[Dt],q[Dt],Zt);Ut(oe.x,oe.y,-gt),Tt===0&&tt.push(oe)}for(let Dt=0,se=O;Dt<se;Dt++){let oe=L[Dt];at=K[Dt];let pe=[];for(let U=0,Ne=oe.length;U<Ne;U++){let re=W(oe[U],at[U],Zt);Ut(re.x,re.y,-gt),Tt===0&&pe.push(re)}Tt===0&&ht.push(pe)}}Xt=Ui.triangulateShape(tt,ht)}let $=Xt.length,mt=m+v;for(let tt=0;tt<z;tt++){let ht=d?W(R[tt],wt[tt],mt):R[tt];y?(x.copy(T.normals[0]).multiplyScalar(ht.x),w.copy(T.binormals[0]).multiplyScalar(ht.y),b.copy(S[0]).add(x).add(w),Ut(b.x,b.y,b.z)):Ut(ht.x,ht.y,0)}for(let tt=1;tt<=h;tt++)for(let ht=0;ht<z;ht++){let ot=d?W(R[ht],wt[ht],mt):R[ht];y?(x.copy(T.normals[tt]).multiplyScalar(ot.x),w.copy(T.binormals[tt]).multiplyScalar(ot.y),b.copy(S[tt]).add(x).add(w),Ut(b.x,b.y,b.z)):Ut(ot.x,ot.y,u/h*tt)}for(let tt=f-1;tt>=0;tt--){let ht=tt/f,ot=p*Math.cos(ht*Math.PI/2),Tt=m*Math.sin(ht*Math.PI/2)+v;for(let gt=0,Zt=B.length;gt<Zt;gt++){let Dt=W(B[gt],q[gt],Tt);Ut(Dt.x,Dt.y,u+ot)}for(let gt=0,Zt=L.length;gt<Zt;gt++){let Dt=L[gt];at=K[gt];for(let se=0,oe=Dt.length;se<oe;se++){let pe=W(Dt[se],at[se],Tt);y?Ut(pe.x,pe.y+S[h-1].y,S[h-1].x+ot):Ut(pe.x,pe.y,u+ot)}}}Et(),Nt();function Et(){let tt=n.length/3;if(d){let ht=0,ot=z*ht;for(let Tt=0;Tt<$;Tt++){let gt=Xt[Tt];Me(gt[2]+ot,gt[1]+ot,gt[0]+ot)}ht=h+f*2,ot=z*ht;for(let Tt=0;Tt<$;Tt++){let gt=Xt[Tt];Me(gt[0]+ot,gt[1]+ot,gt[2]+ot)}}else{for(let ht=0;ht<$;ht++){let ot=Xt[ht];Me(ot[2],ot[1],ot[0])}for(let ht=0;ht<$;ht++){let ot=Xt[ht];Me(ot[0]+z*h,ot[1]+z*h,ot[2]+z*h)}}i.addGroup(tt,n.length/3-tt,0)}function Nt(){let tt=n.length/3,ht=0;vt(B,ht),ht+=B.length;for(let ot=0,Tt=L.length;ot<Tt;ot++){let gt=L[ot];vt(gt,ht),ht+=gt.length}i.addGroup(tt,n.length/3-tt,1)}function vt(tt,ht){let ot=tt.length;for(;--ot>=0;){let Tt=ot,gt=ot-1;gt<0&&(gt=tt.length-1);for(let Zt=0,Dt=h+f*2;Zt<Dt;Zt++){let se=z*Zt,oe=z*(Zt+1),pe=ht+Tt+se,U=ht+gt+se,Ne=ht+gt+oe,re=ht+Tt+oe;kt(pe,U,Ne,re)}}}function Ut(tt,ht,ot){l.push(tt),l.push(ht),l.push(ot)}function Me(tt,ht,ot){ie(tt),ie(ht),ie(ot);let Tt=n.length/3,gt=_.generateTopUV(i,n,Tt-3,Tt-2,Tt-1);ue(gt[0]),ue(gt[1]),ue(gt[2])}function kt(tt,ht,ot,Tt){ie(tt),ie(ht),ie(Tt),ie(ht),ie(ot),ie(Tt);let gt=n.length/3,Zt=_.generateSideWallUV(i,n,gt-6,gt-3,gt-2,gt-1);ue(Zt[0]),ue(Zt[1]),ue(Zt[3]),ue(Zt[1]),ue(Zt[2]),ue(Zt[3])}function ie(tt){n.push(l[tt*3+0]),n.push(l[tt*3+1]),n.push(l[tt*3+2])}function ue(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return em(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ro[n.type]().fromJSON(n)),new s(i,t.options)}},tm={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new et(r,a),new et(o,l),new et(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],p=t[n*3+1],m=t[n*3+2],v=t[r*3],f=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-u),new et(d,1-m),new et(v,1-g)]:[new et(o,1-l),new et(h,1-u),new et(p,1-m),new et(f,1-g)]}};Gi=class s extends Ce{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=jt(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,d=new et,p=new N,m=new N,v=new N,f=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:f=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-f,p.z=g*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:f=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-f,p.z=g*0,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let _=0;_<=e;_++){let S=i+_*h*n,y=Math.sin(S),T=Math.cos(S);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*T,a.push(u.x,u.y,u.z),d.x=_/e,d.y=w/(t.length-1),o.push(d.x,d.y);let x=l[3*w+0]*y,b=l[3*w+1],C=l[3*w+0]*T;c.push(x,b,C)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let y=S+_*t.length,T=y,w=y+t.length,x=y+t.length+1,b=y+1;r.push(T,w,b),r.push(x,b,w)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Ie=class s extends Ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let _=g*d-a;for(let S=0;S<c;S++){let y=S*u-r;m.push(y,-_,0),v.push(0,0,1),f.push(S/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let S=_+c*g,y=_+c*(g+1),T=_+1+c*(g+1),w=_+1+c*g;p.push(S,y,w),p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Lr=class s extends Ce{constructor(t=new Hi([new et(0,.5),new et(-.5,-.5),new et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new te(n,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function c(h){let u=n.length/3,d=h.extractPoints(e),p=d.shape,m=d.holes;Ui.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let _=m[f];Ui.isClockWise(_)===!0&&(m[f]=_.reverse())}let v=Ui.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let _=m[f];p=p.concat(_)}for(let f=0,g=p.length;f<g;f++){let _=p[f];n.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let f=0,g=v.length;f<g;f++){let _=v[f],S=_[0]+u,y=_[1]+u,T=_[2]+u;i.push(S,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return im(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};Vi=class s extends Ce{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,p=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let _=[],S=g/i,y=a+S*o,T=t*Math.cos(y),w=Math.sqrt(t*t-T*T),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let C=b/e,R=n+C*r;u.x=-w*Math.cos(R),u.y=T,u.z=w*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(C+x,1-S),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let S=h[g][_+1],y=h[g][_],T=h[g+1][_],w=h[g+1][_+1];(g!==0||a>0)&&p.push(S,y,w),(g!==i-1||l<Math.PI)&&p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Dr=class s extends Ce{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new N,p=new N,m=new N;for(let v=0;v<=i;v++){let f=a+v/i*o;for(let g=0;g<=n;g++){let _=g/n*r;p.x=(t+e*Math.cos(f))*Math.cos(_),p.y=(t+e*Math.cos(f))*Math.sin(_),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let f=1;f<=n;f++){let g=(n+1)*v+f-1,_=(n+1)*(v-1)+f-1,S=(n+1)*(v-1)+f,y=(n+1)*v+f;l.push(g,_,y),l.push(_,S,y)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Hn=class s extends Ce{constructor(t=new Tr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new et,h=new N,u=[],d=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(p,2));function v(){for(let S=0;S<e;S++)f(S);f(r===!1?e:0),_(),g()}function f(S){h=t.getPointAt(S/e,h);let y=a.normals[S],T=a.binormals[S];for(let w=0;w<=n;w++){let x=w/n*Math.PI*2,b=Math.sin(x),C=-Math.cos(x);l.x=C*y.x+b*T.x,l.y=C*y.y+b*T.y,l.z=C*y.z+b*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let y=1;y<=n;y++){let T=(n+1)*(S-1)+(y-1),w=(n+1)*S+(y-1),x=(n+1)*S+y,b=(n+1)*(S-1)+y;m.push(T,w,b),m.push(w,x,b)}}function _(){for(let S=0;S<=e;S++)for(let y=0;y<=n;y++)c.x=S/e,c.y=y/n,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ro[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};yd={clone:Kn,merge:ei},sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends en{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kn(t.uniforms),this.uniformsGroups=nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(n.value);break;case"v2":this.uniforms[i].value=new et().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Kt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ne().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},oo=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},he=class extends en{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nr=class extends he{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return _i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){_i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},lo=class extends en{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},co=class extends en{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};gn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ho=class extends gn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case gc:r=t,o=2*e-i;break;case xc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gc:a=t,l=2*i-e;break;case xc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(n-e),v=m*m,f=v*m,g=-d*f+2*d*v-d*m,_=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*m+1,S=(-1-p)*f+(1.5+p)*v+.5*m,y=p*f-p*v;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+_*a[c+T]+S*a[l+T]+y*a[u+T];return r}},uo=class extends gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},fo=class extends gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},po=class extends gn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(n-e),v=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*v+a[l+f]*m;return r}let d=o*2,p=t-1;for(let m=0;m!==o;++m){let v=a[c+m],f=a[l+m],g=p*d+m*2,_=u[g],S=u[g+1],y=t*d+m*2,T=h[y],w=h[y+1],x=om(i,e,_,T,n);r[m]=Md(x,v,S,w,f)}return r}};mi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ps(e,this.TimeBufferType),this.values=ps(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ps(t.times,Array),values:ps(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Ua(t.settings)&&(i.settings={inTangents:ps(t.settings.inTangents,Array),outTangents:ps(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new po(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case or:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break;case pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ot("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Ua(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Ua(this.settings)&&(Tu(this.settings.inTangents,t),Tu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Yf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===za,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let v=e[u+m];if(v!==e[d+m]||v!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Ua(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Ka;xn=class extends mi{constructor(t,e,i){super(t,e,i)}};xn.prototype.ValueTypeName="bool";xn.prototype.ValueBufferType=Array;xn.prototype.DefaultInterpolation=or;xn.prototype.InterpolantFactoryMethodLinear=void 0;xn.prototype.InterpolantFactoryMethodSmooth=void 0;mo=class extends mi{constructor(t,e,i,n){super(t,e,i,n)}};mo.prototype.ValueTypeName="color";go=class extends mi{constructor(t,e,i,n){super(t,e,i,n)}};go.prototype.ValueTypeName="number";xo=class extends gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Bi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fr=class extends mi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;vn=class extends mi{constructor(t,e,i){super(t,e,i)}};vn.prototype.ValueTypeName="string";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=or;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;vo=class extends mi{constructor(t,e,i,n){super(t,e,i,n)}};vo.prototype.ValueTypeName="vector";_o=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bd=new _o,yo=class{constructor(t){this.manager=t!==void 0?t:bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";Gn=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ur=class extends Gn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dc=new ne,Au=new N,Ru=new N,Cs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fn,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Au.setFromMatrixPosition(t.matrixWorld),e.position.copy(Au),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(dc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===ys||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new N,ka=new Bi,Fi=new N,Vn=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,ka,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,ka,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Oa,ka,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,ka,Fi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},dn=new N,Cu=new et,Iu=new et,qe=class extends Vn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Un*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Un*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(dn.x,dn.y).multiplyScalar(-t/dn.z),dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dn.x,dn.y).multiplyScalar(-t/dn.z)}getViewSize(t,e){return this.getViewBounds(t,Cu,Iu),e.subVectors(Iu,Cu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bc=class extends Cs{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Un*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Or=class extends Gn{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new bc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Sc=class extends Cs{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0}},Is=class extends Gn{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Sc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},kr=class extends Vn{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wc=class extends Cs{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Gn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ms=-90,gs=1,Ps=class extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new qe(ms,gs,t,e);n.layers=this.layers,this.add(n);let r=new qe(ms,gs,t,e);r.layers=this.layers,this.add(r);let a=new qe(ms,gs,t,e);a.layers=this.layers,this.add(a);let o=new qe(ms,gs,t,e);o.layers=this.layers,this.add(o);let l=new qe(ms,gs,t,e);l.layers=this.layers,this.add(l);let c=new qe(ms,gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Mo=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ih="\\[\\]\\.:\\/",lm=new RegExp("["+ih+"]","g"),nh="[^"+ih+"]",cm="[^"+ih.replace("\\.","")+"]",hm=/((?:WC+[\/:])*)/.source.replace("WC",nh),um=/(WCOD+)?/.source.replace("WCOD",cm),dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),pm=new RegExp("^"+hm+um+dm+fm+"$"),mm=["material","materials","bones","map"],Ba=["__proto__","constructor","prototype"],Ec=class{constructor(t,e,i){let n=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lm,"")}static parseTrackName(t){let e=pm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);mm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ba.includes(i)||Ba.includes(e.objectIndex)||Ba.includes(n)||Ba.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Ec;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];F_=new Float32Array(1),Tc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Wd(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function vm(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let p=0;for(let m=1;m<d.length;m++){let v=d[p],f=d[m];f.start<=v.start+v.count+1?v.count=Math.max(v.count,f.start+f.count-v.start):(++p,d[p]=f)}d.length=p+1;for(let m=0,v=d.length;m<v;m++){let f=d[m];s.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function hl(s,t,e){return new jr(s,{minFilter:$n,generateMipmaps:t,type:Ze,colorSpace:Fn,depthBuffer:e})}function Bs(s,t,e){return new $e({name:s,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:ai,blending:Xn,depthTest:!1,depthWrite:!1})}function Sd(s){return Bs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wd(s){return Bs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function tx(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function ix(s,t,e,i,n,r){let a=new It(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,m=null;function v(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let x=w.mapping;(x===sn||x===yn||x===Hr||x===Gr)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(T):w=t.get(w)}return w}function f(T){let w=T.background,x=p.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==b){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new lh(s)),x.renderTarget=m.fromTexture(w,b,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(T){let w=!1,x=v(T);x===null?S(a,o):x&&x.isColor&&(S(x,1),w=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(T,w){let x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new Ht(new fi(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Kn(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xd),c.material.toneMapped=ce.getTransfer(x.colorSpace)!==ge,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ht(new Ie(2,2),new $e({name:"BackgroundMaterial",uniforms:Kn(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ce.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,w){T.getRGB(ol,eh(s)),e.buffers.color.setClear(ol.r,ol.g,ol.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:g,addToRenderList:_,dispose:y}}function nx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(L,D,I,O,B){let W=!1,z=u(L,O,I,D);r!==z&&(r=z,c(r.object)),W=p(L,O,I,B),W&&m(L,O,I,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(L,D,I,O),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,D,I,O){let B=O.wireframe===!0,W=i[D.id];W===void 0&&(W={},i[D.id]=W);let z=L.isInstancedMesh===!0?L.id:0,j=W[z];j===void 0&&(j={},W[z]=j);let q=j[I.id];q===void 0&&(q={},j[I.id]=q);let K=q[B];return K===void 0&&(K=d(l()),q[B]=K),K}function d(L){let D=[],I=[],O=[];for(let B=0;B<e;B++)D[B]=0,I[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:O,object:L,attributes:{},index:null}}function p(L,D,I,O){let B=r.attributes,W=D.attributes,z=0,j=I.getAttributes();for(let q in j)if(j[q].location>=0){let at=B[q],wt=W[q];if(wt===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(wt=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(wt=L.instanceColor)),at===void 0||at.attribute!==wt||wt&&at.data!==wt.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function m(L,D,I,O){let B={},W=D.attributes,z=0,j=I.getAttributes();for(let q in j)if(j[q].location>=0){let at=W[q];at===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(at=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(at=L.instanceColor));let wt={};wt.attribute=at,at&&at.data&&(wt.data=at.data),B[q]=wt,z++}r.attributes=B,r.attributesNum=z,r.index=O}function v(){let L=r.newAttributes;for(let D=0,I=L.length;D<I;D++)L[D]=0}function f(L){g(L,0)}function g(L,D){let I=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;I[L]=1,O[L]===0&&(s.enableVertexAttribArray(L),O[L]=1),B[L]!==D&&(s.vertexAttribDivisor(L,D),B[L]=D)}function _(){let L=r.newAttributes,D=r.enabledAttributes;for(let I=0,O=D.length;I<O;I++)D[I]!==L[I]&&(s.disableVertexAttribArray(I),D[I]=0)}function S(L,D,I,O,B,W,z){z===!0?s.vertexAttribIPointer(L,D,I,B,W):s.vertexAttribPointer(L,D,I,O,B,W)}function y(L,D,I,O){v();let B=O.attributes,W=I.getAttributes(),z=D.defaultAttributeValues;for(let j in W){let q=W[j];if(q.location>=0){let K=B[j];if(K===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let at=K.normalized,wt=K.itemSize,Xt=t.get(K);if(Xt===void 0)continue;let $=Xt.buffer,mt=Xt.type,Et=Xt.bytesPerElement,Nt=mt===s.INT||mt===s.UNSIGNED_INT||K.gpuType===So;if(K.isInterleavedBufferAttribute){let vt=K.data,Ut=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Me=K.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let kt=0;kt<q.locationSize;kt++)g(q.location+kt,vt.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let kt=0;kt<q.locationSize;kt++)f(q.location+kt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let kt=0;kt<q.locationSize;kt++)S(q.location+kt,wt/q.locationSize,mt,at,Ut*Et,(Me+wt/q.locationSize*kt)*Et,Nt)}else{if(K.isInstancedBufferAttribute){for(let vt=0;vt<q.locationSize;vt++)g(q.location+vt,K.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let vt=0;vt<q.locationSize;vt++)f(q.location+vt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let vt=0;vt<q.locationSize;vt++)S(q.location+vt,wt/q.locationSize,mt,at,wt*Et,wt/q.locationSize*vt*Et,Nt)}}else if(z!==void 0){let at=z[j];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(q.location,at);break;case 3:s.vertexAttrib3fv(q.location,at);break;case 4:s.vertexAttrib4fv(q.location,at);break;default:s.vertexAttrib1fv(q.location,at)}}}}_()}function T(){C();for(let L in i){let D=i[L];for(let I in D){let O=D[I];for(let B in O){let W=O[B];for(let z in W)h(W[z].object),delete W[z];delete O[B]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let D=i[L.id];for(let I in D){let O=D[I];for(let B in O){let W=O[B];for(let z in W)h(W[z].object),delete W[z];delete O[B]}}delete i[L.id]}function x(L){for(let D in i){let I=i[D];for(let O in I){let B=I[O];if(B[L.id]===void 0)continue;let W=B[L.id];for(let z in W)h(W[z].object),delete W[z];delete B[L.id]}}}function b(L){for(let D in i){let I=i[D],O=L.isInstancedMesh===!0?L.id:0,B=I[O];if(B!==void 0){for(let W in B){let z=B[W];for(let j in z)h(z[j].object),delete z[j];delete B[W]}delete I[O],Object.keys(I).length===0&&delete i[D]}}}function C(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:f,disableUnusedAttributes:_}}function sx(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==ci&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==oi&&x!==li&&!b&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:w}}function ax(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ri,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,g=s.get(u);if(!n||m===null||m.length===0||r&&!f)r?h(null):c();else{let _=r?0:i,S=_*4,y=g.clippingState||null;l.value=y,y=h(m,d,S,p);for(let T=0;T!==S;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=l.value,m!==!0||f===null){let g=p+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<g)&&(f=new Float32Array(g));for(let S=0,y=p;S!==v;++S,y+=4)a.copy(u[S]).applyMatrix4(_,o),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function dx(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fx(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function px(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function mx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Hr||p===Gr)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new jr(m.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Hr||p===Gr,v=p===sn||p===yn;if(m||v){let f=e.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new ks(s)),f=m?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let _=d.image;return m&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new ks(s)),f=m?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,p){return p===Hr?d.mapping=sn:p===Gr&&(d.mapping=yn),d}function l(d){let p=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function gx(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&_i("WebGLRenderer: "+i+" extension not supported."),n}}}function xx(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let f in v)t.update(v[f],s.ARRAY_BUFFER)}function u(m){let v=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let _=v!==null?v.count:f.count-1,S=f.count>=65535?pr:kn,y=new S(Math.ceil(_/3)*6,1),T=y.array;if(v!==null){let x=v.array;g=v.version;for(let b=0,C=0;b<_;b+=3){let R=x[b+0],L=x[b+1],D=x[b+2];T[C++]=R,T[C++]=L,T[C++]=L,T[C++]=D,T[C++]=D,T[C++]=R}}else{g=f.version;for(let x=0,b=0;x<_;x+=3){let C=x+0,R=x+1,L=x+2;T[b++]=C,T[b++]=R,T[b++]=R,T[b++]=L,T[b++]=L,T[b++]=C}}y.version=g;let w=r.get(m);w&&t.remove(w),r.set(m,y)}function d(m){let v=r.get(m);if(v){let f=m.index;f!==null&&v.version<f.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in n){let v=n[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function vx(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,p){p!==0&&(s.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let v=0;for(let f=0;f<p;f++)v+=d[f];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _x(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function yx(s,t,e){let i=new WeakMap,n=new Kt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let y=o.attributes.position.count*S,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*T*4*u),x=new hr(w,y,T,u);x.type=li,x.needsUpdate=!0;let b=S*4;for(let R=0;R<u;R++){let L=f[R],D=g[R],I=_[R],O=y*T*4*R;for(let B=0;B<L.count;B++){let W=B*b;p===!0&&(n.fromBufferAttribute(L,B),w[O+W+0]=n.x,w[O+W+1]=n.y,w[O+W+2]=n.z,w[O+W+3]=0),m===!0&&(n.fromBufferAttribute(D,B),w[O+W+4]=n.x,w[O+W+5]=n.y,w[O+W+6]=n.z,w[O+W+7]=0),v===!0&&(n.fromBufferAttribute(I,B),w[O+W+8]=n.x,w[O+W+9]=n.y,w[O+W+10]=n.z,w[O+W+11]=I.itemSize===4?n.w:1)}}d={count:u,texture:x,size:new et(y,T)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Mx(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Sx(s,t,e,i,n,r){let a=new Ge(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let u=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ht(h,u),p=new kr(-1,1,1,-1,0,1),m=null,v=null,f=!1,g,_=null,S=[],y=!1,T=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let b=0;b<S.length;b++){let C=S[b];C.setSize&&C.setSize(w,x)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;let x=a.width,b=a.height;S.length>0&&o===null&&(o=new Ge(x,b,{type:Ze,depthBuffer:!1,stencilBuffer:!1}),l=new Ge(x,b,{type:Ze,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&S.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new nn(x,b),r===!0&&(c.format=Wi,c.type=Zn)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<S.length;R++){let L=S[R];L.setSize&&L.setSize(x,b),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,x){if(f||w.toneMapping===yi&&S.length===0)return!1;if(_=x,x!==null){let b=x.width,C=x.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return y===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=yi,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=g,f=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let C=a,R=o;for(let L=0;L<S.length;L++){let D=S[L];D.enabled!==!1&&(D.render(w,R,C,b),D.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,u.defines={},ce.getTransfer(m)===ge&&(u.defines.SRGB_TRANSFER="");let L=bx[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(_),w.render(d,p),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function zs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Ad[n];if(r===void 0&&(r=new Float32Array(n),Ad[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ve(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function We(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function dl(s,t){let e=Rd[t];e===void 0&&(e=new Int32Array(t),Rd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function wx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2fv(this.addr,t),We(e,t)}}function Tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;s.uniform3fv(this.addr,t),We(e,t)}}function Ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4fv(this.addr,t),We(e,t)}}function Rx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Pd.set(i),s.uniformMatrix2fv(this.addr,!1,Pd),We(e,i)}}function Cx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Id.set(i),s.uniformMatrix3fv(this.addr,!1,Id),We(e,i)}}function Ix(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Cd.set(i),s.uniformMatrix4fv(this.addr,!1,Cd),We(e,i)}}function Px(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2iv(this.addr,t),We(e,t)}}function Dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3iv(this.addr,t),We(e,t)}}function Nx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4iv(this.addr,t),We(e,t)}}function Fx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2uiv(this.addr,t),We(e,t)}}function Ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3uiv(this.addr,t),We(e,t)}}function kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4uiv(this.addr,t),We(e,t)}}function fl(s){return s.version===0&&(s.compareFunction=Zc,s.needsUpdate=!0),s}function Bx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=fl(Zd):r=$d,e.setTexture2D(t||r,n)}function zx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||jd,n)}function Hx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=fl(Kd):r=Qd,e.setTextureCube(t||r,n)}function Gx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Jd,n)}function Vx(s){switch(s){case 5126:return wx;case 35664:return Ex;case 35665:return Tx;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Fx;case 36294:return Ux;case 36295:return Ox;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Wx(s,t){s.uniform1fv(this.addr,t)}function Xx(s,t){let e=zs(t,this.size,2);s.uniform2fv(this.addr,e)}function qx(s,t){let e=zs(t,this.size,3);s.uniform3fv(this.addr,e)}function Yx(s,t){let e=zs(t,this.size,4);s.uniform4fv(this.addr,e)}function $x(s,t){let e=zs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Zx(s,t){let e=zs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Kx(s,t){let e=zs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Jx(s,t){s.uniform1iv(this.addr,t)}function jx(s,t){s.uniform2iv(this.addr,t)}function Qx(s,t){s.uniform3iv(this.addr,t)}function tv(s,t){s.uniform4iv(this.addr,t)}function ev(s,t){s.uniform1uiv(this.addr,t)}function iv(s,t){s.uniform2uiv(this.addr,t)}function nv(s,t){s.uniform3uiv(this.addr,t)}function sv(s,t){s.uniform4uiv(this.addr,t)}function rv(s,t,e){let i=this.cache,n=t.length,r=dl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=fl(Zd):a=$d;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function av(s,t,e){let i=this.cache,n=t.length,r=dl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||jd,r[a])}function ov(s,t,e){let i=this.cache,n=t.length,r=dl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=fl(Kd):a=Qd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function lv(s,t,e){let i=this.cache,n=t.length,r=dl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Jd,r[a])}function cv(s){switch(s){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return $x;case 35675:return Zx;case 35676:return Kx;case 5124:case 35670:return Jx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return iv;case 36295:return nv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return lv}}function Ld(s,t){s.seq.push(t),s.map[t.id]=t}function hv(s,t,e){let i=s.name,n=i.length;for(ah.lastIndex=0;;){let r=ah.exec(i),a=ah.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Ld(e,c===void 0?new ch(o,s,t):new hh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new uh(o),Ld(e,u)),e=u}}}function Dd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function fv(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function pv(s){ce._getMatrix(Nd,ce.workingColorSpace,s);let t=`mat3( ${Nd.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case lr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Fd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+fv(s.getShaderSource(t),o)}else return r}function mv(s,t){let e=pv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function xv(s,t){let e=gv[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function vv(){ce.getLuminanceCoefficients(ll);let s=ll.x.toFixed(4),t=ll.y.toFixed(4),e=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function yv(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mv(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Jr(s){return s!==""}function Ud(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Od(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function dh(s){return s.replace(bv,Sv)}function Sv(s,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dh(e)}function kd(s){return s.replace(wv,Ev)}function Ev(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Bd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Av(s){return Tv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Cv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Rv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Pv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Iv[s.combine]||"ENVMAP_BLENDING_NONE"}function Lv(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Av(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cv(e),u=Pv(e),d=_v(e),p=yv(r),m=n.createProgram(),v,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Jr).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Jr).join(`
`),f.length>0&&(f+=`
`)):(v=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),f=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ee.tonemapping_pars_fragment:"",e.toneMapping!==yi?xv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,mv("linearToOutputTexel",e.outputColorSpace),vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),a=dh(a),a=Ud(a,e),a=Od(a,e),o=dh(o),o=Ud(o,e),o=Od(o,e),a=kd(a),o=kd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=g+v+a,S=g+f+o,y=Dd(n,n.VERTEX_SHADER,_),T=Dd(n,n.FRAGMENT_SHADER,S);n.attachShader(m,y),n.attachShader(m,T),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function w(R){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(m)||"",D=n.getShaderInfoLog(y)||"",I=n.getShaderInfoLog(T)||"",O=L.trim(),B=D.trim(),W=I.trim(),z=!0,j=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,y,T);else{let q=Fd(n,y,"vertex"),K=Fd(n,T,"fragment");zt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+q+`
`+K)}else O!==""?Ot("WebGLProgram: Program Info Log:",O):(B===""||W==="")&&(j=!1);j&&(R.diagnostics={runnable:z,programLog:O,vertexShader:{log:B,prefix:v},fragmentShader:{log:W,prefix:f}})}n.deleteShader(y),n.deleteShader(T),x=new Os(n,m),b=Mv(n,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(m,uv)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}function Nv(s){return s===Mn||s===Yr||s===$r}function Fv(s,t,e,i,n,r){let a=new ur,o=new fh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,C,R,L,D){let I=R.fog,O=L.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||B,W),j=d[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Ot("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,at=K!==void 0?K.length:0,wt=0;O.morphAttributes.position!==void 0&&(wt=1),O.morphAttributes.normal!==void 0&&(wt=2),O.morphAttributes.color!==void 0&&(wt=3);let Xt,$,mt,Et;if(j){let yt=qi[j];Xt=yt.vertexShader,$=yt.fragmentShader}else{Xt=x.vertexShader,$=x.fragmentShader;let yt=o.getVertexShaderStage(x),Qt=o.getFragmentShaderStage(x);o.update(x,yt,Qt),mt=yt.id,Et=Qt.id}let Nt=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,Me=L.isBatchedMesh===!0,kt=!!x.map,ie=!!x.matcap,ue=!!z,tt=ue&&z.isPMREMTexture===!0,ht=!!x.aoMap,ot=!!x.lightMap,Tt=!!x.bumpMap&&x.wireframe===!1,gt=!!x.normalMap,Zt=!!x.displacementMap,Dt=!!x.emissiveMap,se=!!x.metalnessMap,oe=!!x.roughnessMap,pe=x.anisotropy>0,U=x.clearcoat>0,Ne=x.diffuseRoughness>0,re=x.dispersion>0,xe=x.retroreflectivity>0,lt=x.iridescence>0,Ae=x.sheen>0,Bt=x.transmission>0,Wt=pe&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,M=U&&!!x.clearcoatNormalMap,H=U&&!!x.clearcoatRoughnessMap,it=Ne&&!!x.diffuseRoughnessMap,Q=lt&&!!x.iridescenceMap,ct=lt&&!!x.iridescenceThicknessMap,dt=Ae&&!!x.sheenColorMap,Z=Ae&&!!x.sheenRoughnessMap,J=!!x.specularMap,ut=!!x.specularColorMap,At=!!x.specularIntensityMap,P=Bt&&!!x.transmissionMap,Y=Bt&&!!x.thicknessMap,nt=!!x.gradientMap,rt=!!x.alphaMap,xt=x.alphaTest>0,_t=!!x.alphaHash,Gt=!!x.extensions,st=yi;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(st=s.toneMapping);let Jt=tt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Lt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Xt,fragmentShader:$,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Me,batchingColor:Me&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,outputColorSpace:Nt===null?s.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:ie,envMap:ue,envMapMode:ue&&z.mapping,envMapPMREM:tt,envMapMaxLod:tt?Jt.length-1:null,envMapSize:tt?Jt[0].width:null,aoMap:ht,lightMap:ot,bumpMap:Tt,normalMap:gt,displacementMap:Zt,emissiveMap:Dt,normalMapObjectSpace:gt&&x.normalMapType===ed,normalMapTangentSpace:gt&&x.normalMapType===al,packedNormalMap:gt&&x.normalMapType===al&&Nv(x.normalMap.format),metalnessMap:se,roughnessMap:oe,anisotropy:pe,anisotropyMap:Wt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:Ne,diffuseRoughnessMap:it,dispersion:re,retroreflection:xe,iridescence:lt,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:Ae,sheenColorMap:dt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ut,specularIntensityMap:At,transmission:Bt,transmissionMap:P,thicknessMap:Y,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Ds&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:xt,alphaHash:_t,combine:x.combine,mapUv:kt&&p(x.map.channel),aoMapUv:ht&&p(x.aoMap.channel),lightMapUv:ot&&p(x.lightMap.channel),bumpMapUv:Tt&&p(x.bumpMap.channel),normalMapUv:gt&&p(x.normalMap.channel),displacementMapUv:Zt&&p(x.displacementMap.channel),emissiveMapUv:Dt&&p(x.emissiveMap.channel),metalnessMapUv:se&&p(x.metalnessMap.channel),roughnessMapUv:oe&&p(x.roughnessMap.channel),anisotropyMapUv:Wt&&p(x.anisotropyMap.channel),clearcoatMapUv:A&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(x.sheenRoughnessMap.channel),specularMapUv:J&&p(x.specularMap.channel),specularColorMapUv:ut&&p(x.specularColorMap.channel),specularIntensityMapUv:At&&p(x.specularIntensityMap.channel),transmissionMapUv:P&&p(x.transmissionMap.channel),thicknessMapUv:Y&&p(x.thicknessMap.channel),alphaMapUv:rt&&p(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(gt||pe),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(kt||rt),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:wt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===ge,decodeVideoTextureEmissive:Dt&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===ge,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===ai,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(f(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function f(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=d[x.type],C;if(b){let R=qi[b];C=yd.clone(R.uniforms)}else C=x.uniforms;return C}function S(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new Lv(s,b,x,n),c.push(C),h.set(b,C)),C}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function Uv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Ov(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function zd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,v,f,g){let _=s[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:g},s[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=m,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=f,_.group=g),t++,_}function l(d,p,m,v,f,g,_){_.reversedDepth===!0&&(f=-f);let S=o(d,p,m,v,f,g);m.transmission>0?i.push(S):m.transparent===!0?n.push(S):e.push(S)}function c(d,p,m,v,f,g){let _=o(d,p,m,v,f,g);m.transmission>0?i.unshift(_):m.transparent===!0?n.unshift(_):e.unshift(_)}function h(d,p){e.length>1&&e.sort(d||Ov),i.length>1&&i.sort(p||zd),n.length>1&&n.sort(p||zd)}function u(){for(let d=t,p=s.length;d<p;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function kv(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Hd,s.set(i,[a])):n>=r.length?(a=new Hd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Bv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new It};break;case"SpotLight":e={position:new N,direction:new N,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function zv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function Gv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vv(s){let t=new Bv,e=zv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new N,r=new ne,a=new ne;function o(c){let h=0,u=0,d=0,p=0,m=0,v=0,f=0,g=0,_=0,S=0,y=0,T=0,w=0,x=0,b=0,C=0;c.sort(Gv);for(let L=0,D=c.length;L<D;L++){let I=c[L],O=I.color,B=I.intensity,W=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Mn?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*B,u+=O.g*B,d+=O.b*B;else if(I.isSunLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,K=e.get(I);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=K,i.sunShadowMap[m]=z;let at=q.getViewportCount();for(let wt=0;wt<at;wt++)i.sunShadowMatrix[v+wt]=q.getMatrix(wt),i.sunShadowCascade[v+wt]=q._cascadeData[wt];v+=at,m++}i.sun[p]=j,p++}else if(I.isDirectionalLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,K=e.get(I);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,i.directionalShadow[f]=K,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=I.shadow.matrix,T++}i.directional[f]=j,f++}else if(I.isSpotLight){let j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(O).multiplyScalar(B),j.distance=W,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[_]=j;let q=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,q.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[_]=q.matrix,I.castShadow){let K=e.get(I);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,i.spotShadow[_]=K,i.spotShadowMap[_]=z,x++}_++}else if(I.isRectAreaLight){let j=t.get(I);j.color.copy(O).multiplyScalar(B),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=j,S++}else if(I.isPointLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let q=I.shadow,K=e.get(I);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=I.shadow.matrix,w++}i.point[g]=j,g++}else if(I.isHemisphereLight){let j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(B),j.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[y]=j,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==T||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=f,i.spot.length=_,i.rectArea.length=S,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,R.sunLength=p,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=T,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=b,i.version=Hv++)}function l(c,h){let u=0,d=0,p=0,m=0,v=0,f=0,g=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let y=c[_];if(y.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),d++}else if(y.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let T=i.hemi[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:i}}function Gd(s){let t=new Vv(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Gd(s),t.set(n,[o])):r>=a.length?(o=new Gd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function Zv(s,t,e){let i=new fn,n=new et,r=new et,a=new Kt,o=new lo,l=new co,c={},h=e.maxTextureSize,u={[_n]:ai,[ai]:_n,[Ee]:Ee},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Xv,fragmentShader:qv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ce;m.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ht(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wn;let g=this.type;this.render=function(w,x,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Du&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wn);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Xn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=w.length;O<B;O++){let W=w[O],z=W.shadow;if(z===void 0){Ot("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let j=z.getFrameExtents();n.multiply(j),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/j.x),n.x=r.x*j.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/j.y),n.y=r.y*j.y,z.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ls){if(W.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ge(n.x,n.y,{format:Mn,type:Ze,minFilter:He,magFilter:He,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new nn(n.x,n.y,li),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Oi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=we,z.map.depthTexture.magFilter=we}else W.isPointLight?(z.map=new jr(n.x),z.map.depthTexture=new yr(n.x,Pi)):(z.map=new Ge(n.x,n.y),z.map.depthTexture=new nn(n.x,n.y,Pi)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Oi,this.type===Wn?(z.map.depthTexture.compareFunction=q?$c:Yc,z.map.depthTexture.minFilter=He,z.map.depthTexture.magFilter=He):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=we,z.map.depthTexture.magFilter=we);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,b);let at=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let wt=0;wt<K;wt++){let Xt=z.getCamera(wt);if(W.isPointLight){let $=z.camera,mt=z.matrix,Et=W.distance||$.far;Et!==$.far&&($.far=Et,$.updateProjectionMatrix()),Kr.setFromMatrixPosition(W.matrixWorld),$.position.copy(Kr),oh.copy($.position),oh.add(Yv[wt]),$.up.copy($v[wt]),$.lookAt(oh),$.updateMatrixWorld(),mt.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Vd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Vd,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,wt),s.clear();else{wt===0&&(s.setRenderTarget(z.map),s.clear());let $=z.getViewport(wt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(a)}i=z.getFrustum(wt),y(x,b,Xt,W,at,this.type)}z.isPointLightShadow!==!0&&this.type===Ls&&_(z,b),z.needsUpdate=!1}g=this.type,f.needsUpdate=!1,s.setRenderTarget(C,R,L)};function _(w,x){let b=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ge(n.x,n.y,{format:Mn,type:Ze}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,b,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,b,p,v,null)}function S(w,x,b,C){let R=null,L=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)R=L;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=R.uuid,I=x.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let B=O[I];B===void 0&&(B=R.clone(),O[I]=B,x.addEventListener("dispose",T)),R=B}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Ls?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=s.properties.get(R);D.light=b}return R}function y(w,x,b,C,R,L){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Ls)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let O=t.update(w),B=w.material;if(Array.isArray(B)){let W=O.groups;for(let z=0,j=W.length;z<j;z++){let q=W[z],K=B[q.materialIndex];if(K&&K.visible){let at=S(w,K,C,L);w.onBeforeShadow(s,w,x,b,O,at,q),s.renderBufferDirect(b,null,O,at,w,q),w.onAfterShadow(s,w,x,b,O,at,q)}}}else if(B.visible){let W=S(w,B,C,L);w.onBeforeShadow(s,w,x,b,O,W,null),s.renderBufferDirect(b,null,O,W,w,null),w.onAfterShadow(s,w,x,b,O,W,null)}}let I=w.children;for(let O=0,B=I.length;O<B;O++)y(I[O],x,b,C,R,L)}function T(w){w.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Kv(s,t){function e(){let P=!1,Y=new Kt,nt=null,rt=new Kt(0,0,0,0);return{setMask:function(xt){nt!==xt&&!P&&(s.colorMask(xt,xt,xt,xt),nt=xt)},setLocked:function(xt){P=xt},setClear:function(xt,_t,Gt,st,Jt){Jt===!0&&(xt*=st,_t*=st,Gt*=st),Y.set(xt,_t,Gt,st),rt.equals(Y)===!1&&(s.clearColor(xt,_t,Gt,st),rt.copy(Y))},reset:function(){P=!1,nt=null,rt.set(-1,0,0,0)}}}function i(){let P=!1,Y=!1,nt=null,rt=null,xt=null;return{setReversed:function(_t){if(Y!==_t){let Gt=t.get("EXT_clip_control");_t?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Y=_t;let st=xt;xt=null,this.setClear(st)}},getReversed:function(){return Y},setTest:function(_t){_t?vt(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!P&&(s.depthMask(_t),nt=_t)},setFunc:function(_t){if(Y&&(_t=dd[_t]),rt!==_t){switch(_t){case Ga:s.depthFunc(s.NEVER);break;case Va:s.depthFunc(s.ALWAYS);break;case Wa:s.depthFunc(s.LESS);break;case vs:s.depthFunc(s.LEQUAL);break;case Xa:s.depthFunc(s.EQUAL);break;case qa:s.depthFunc(s.GEQUAL);break;case Ya:s.depthFunc(s.GREATER);break;case $a:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=_t}},setLocked:function(_t){P=_t},setClear:function(_t){xt!==_t&&(xt=_t,Y&&(_t=1-_t),s.clearDepth(_t))},reset:function(){P=!1,nt=null,rt=null,xt=null,Y=!1}}}function n(){let P=!1,Y=null,nt=null,rt=null,xt=null,_t=null,Gt=null,st=null,Jt=null;return{setTest:function(Lt){P||(Lt?vt(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(Lt){Y!==Lt&&!P&&(s.stencilMask(Lt),Y=Lt)},setFunc:function(Lt,yt,Qt){(nt!==Lt||rt!==yt||xt!==Qt)&&(s.stencilFunc(Lt,yt,Qt),nt=Lt,rt=yt,xt=Qt)},setOp:function(Lt,yt,Qt){(_t!==Lt||Gt!==yt||st!==Qt)&&(s.stencilOp(Lt,yt,Qt),_t=Lt,Gt=yt,st=Qt)},setLocked:function(Lt){P=Lt},setClear:function(Lt){Jt!==Lt&&(s.clearStencil(Lt),Jt=Lt)},reset:function(){P=!1,Y=null,nt=null,rt=null,xt=null,_t=null,Gt=null,st=null,Jt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],v=null,f=!1,g=null,_=null,S=null,y=null,T=null,w=null,x=null,b=new It(0,0,0),C=0,R=!1,L=null,D=null,I=null,O=null,B=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=j>=2);let K=null,at={},wt=s.getParameter(s.SCISSOR_BOX),Xt=s.getParameter(s.VIEWPORT),$=new Kt().fromArray(wt),mt=new Kt().fromArray(Xt);function Et(P,Y,nt,rt){let xt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(P,_t),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<nt;Gt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(Y+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return _t}let Nt={};Nt[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),Nt[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Nt[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(s.DEPTH_TEST),a.setFunc(vs),gt(!1),Zt(Ac),vt(s.CULL_FACE),ot(Xn);function vt(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ut(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Me(P,Y){return P===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Y&&d[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),d[s.DRAW_FRAMEBUFFER]=Y,d[s.READ_FRAMEBUFFER]=Y,!0):d[P]===Y?!1:(s.bindFramebuffer(P,Y),d[P]=Y,!0)}function kt(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),d[P]||null}function ie(P,Y){let nt=m,rt=!1;if(P){nt=p.get(Y),nt===void 0&&(nt=[],p.set(Y,nt));let xt=P.textures;if(nt.length!==xt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,Gt=xt.length;_t<Gt;_t++)nt[_t]=s.COLOR_ATTACHMENT0+_t;nt.length=xt.length,rt=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,rt=!0);rt&&s.drawBuffers(nt)}function ue(P){return v!==P?(s.useProgram(P),v=P,!0):!1}let tt={[qn]:s.FUNC_ADD,[Nu]:s.FUNC_SUBTRACT,[Fu]:s.FUNC_REVERSE_SUBTRACT};tt[Uu]=s.MIN,tt[Ou]=s.MAX;let ht={[ku]:s.ZERO,[Yn]:s.ONE,[Bu]:s.SRC_COLOR,[Ic]:s.SRC_ALPHA,[Xu]:s.SRC_ALPHA_SATURATE,[Vu]:s.DST_COLOR,[Hu]:s.DST_ALPHA,[zu]:s.ONE_MINUS_SRC_COLOR,[zr]:s.ONE_MINUS_SRC_ALPHA,[Wu]:s.ONE_MINUS_DST_COLOR,[Gu]:s.ONE_MINUS_DST_ALPHA,[qu]:s.CONSTANT_COLOR,[Yu]:s.ONE_MINUS_CONSTANT_COLOR,[$u]:s.CONSTANT_ALPHA,[Zu]:s.ONE_MINUS_CONSTANT_ALPHA};function ot(P,Y,nt,rt,xt,_t,Gt,st,Jt,Lt){if(P===Xn){f===!0&&(Ut(s.BLEND),f=!1);return}if(f===!1&&(vt(s.BLEND),f=!0),P!==Fs){if(P!==g||Lt!==R){if((_!==qn||T!==qn)&&(s.blendEquation(s.FUNC_ADD),_=qn,T=qn),Lt)switch(P){case Ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ns:s.blendFunc(s.ONE,s.ONE);break;case Rc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:zt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Rc:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",P);break}S=null,y=null,w=null,x=null,b.set(0,0,0),C=0,g=P,R=Lt}return}xt=xt||Y,_t=_t||nt,Gt=Gt||rt,(Y!==_||xt!==T)&&(s.blendEquationSeparate(tt[Y],tt[xt]),_=Y,T=xt),(nt!==S||rt!==y||_t!==w||Gt!==x)&&(s.blendFuncSeparate(ht[nt],ht[rt],ht[_t],ht[Gt]),S=nt,y=rt,w=_t,x=Gt),(st.equals(b)===!1||Jt!==C)&&(s.blendColor(st.r,st.g,st.b,Jt),b.copy(st),C=Jt),g=P,R=!1}function Tt(P,Y){P.side===Ee?Ut(s.CULL_FACE):vt(s.CULL_FACE);let nt=P.side===ai;Y&&(nt=!nt),gt(nt),P.blending===Ds&&P.transparent===!1?ot(Xn):ot(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let rt=P.stencilWrite;o.setTest(rt),rt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),se(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function gt(P){L!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),L=P)}function Zt(P){P!==Pu?(vt(s.CULL_FACE),P!==D&&(P===Ac?s.cullFace(s.BACK):P===Lu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),D=P}function Dt(P){P!==I&&(z&&s.lineWidth(P),I=P)}function se(P,Y,nt){P?(vt(s.POLYGON_OFFSET_FILL),(O!==Y||B!==nt)&&(O=Y,B=nt,a.getReversed()&&(Y=-Y,nt=-nt),s.polygonOffset(Y,nt))):Ut(s.POLYGON_OFFSET_FILL)}function oe(P){P?vt(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function pe(P){P===void 0&&(P=s.TEXTURE0+W-1),K!==P&&(s.activeTexture(P),K=P)}function U(P,Y,nt){nt===void 0&&(K===null?nt=s.TEXTURE0+W-1:nt=K);let rt=at[nt];rt===void 0&&(rt={type:void 0,texture:void 0},at[nt]=rt),(rt.type!==P||rt.texture!==Y)&&(K!==nt&&(s.activeTexture(nt),K=nt),s.bindTexture(P,Y||Nt[P]),rt.type=P,rt.texture=Y)}function Ne(){let P=at[K];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function re(){try{s.compressedTexImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function xe(){try{s.compressedTexImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function lt(){try{s.texSubImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function Ae(){try{s.texSubImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function Wt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function A(){try{s.texStorage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function M(){try{s.texStorage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function H(){try{s.texImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function it(){try{s.texImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function Q(P){return u[P]!==void 0?u[P]:s.getParameter(P)}function ct(P,Y){u[P]!==Y&&(s.pixelStorei(P,Y),u[P]=Y)}function dt(P){$.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function Z(P){mt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),mt.copy(P))}function J(P,Y){let nt=c.get(Y);nt===void 0&&(nt=new WeakMap,c.set(Y,nt));let rt=nt.get(P);rt===void 0&&(rt=s.getUniformBlockIndex(Y,P.name),s.uniformBlockBinding(Y,rt,rt),nt.set(P,rt))}function ut(P,Y,nt){let xt=c.get(Y).get(P);l[xt]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,xt,nt),l[xt]=nt)}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,at={},d={},l={},p=new WeakMap,m=[],v=null,f=!1,g=null,_=null,S=null,y=null,T=null,w=null,x=null,b=new It(0,0,0),C=0,R=!1,L=null,D=null,I=null,O=null,B=null,$.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Ut,bindFramebuffer:Me,getBoundFramebuffer:kt,drawBuffers:ie,useProgram:ue,setBlending:ot,setMaterial:Tt,setFlipSided:gt,setCullFace:Zt,setLineWidth:Dt,setPolygonOffset:se,setScissorTest:oe,activeTexture:pe,bindTexture:U,unbindTexture:Ne,compressedTexImage2D:re,compressedTexImage3D:xe,texImage2D:H,texImage3D:it,pixelStorei:ct,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:ut,texStorage2D:A,texStorage3D:M,texSubImage2D:lt,texSubImage3D:Ae,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Wt,scissor:dt,viewport:Z,reset:At}}function Jv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,v=new FinalizationRegistry(A=>m.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):cr("canvas")}function _(A,M,H){let it=1,Q=Wt(A);if((Q.width>H||Q.height>H)&&(it=H/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ct=Math.floor(it*Q.width),dt=Math.floor(it*Q.height);d===void 0&&(d=g(ct,dt));let Z=M?g(ct,dt):d;return Z.width=ct,Z.height=dt,Z.getContext("2d").drawImage(A,0,0,ct,dt),Ot("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+dt+")."),Z}else return"data"in A&&Ot("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function S(A){return A.type===li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,M,H,it,Q,ct=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8),H===s.UNSIGNED_SHORT&&dt&&(Z=dt.R16_EXT),H===s.SHORT&&dt&&(Z=dt.R16_SNORM_EXT)),M===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),M===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8),H===s.UNSIGNED_SHORT&&dt&&(Z=dt.RG16_EXT),H===s.SHORT&&dt&&(Z=dt.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),M===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),M===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),M===s.RGB&&(H===s.UNSIGNED_SHORT&&dt&&(Z=dt.RGB16_EXT),H===s.SHORT&&dt&&(Z=dt.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),M===s.RGBA){let J=ct?lr:ce.getTransfer(Q);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=J===ge?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&dt&&(Z=dt.RGBA16_EXT),H===s.SHORT&&dt&&(Z=dt.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(A,M){let H;return A?M===null||M===Pi||M===Zn?H=s.DEPTH24_STENCIL8:M===li?H=s.DEPTH32F_STENCIL8:M===Us&&(H=s.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Pi||M===Zn?H=s.DEPTH_COMPONENT24:M===li?H=s.DEPTH_COMPONENT32F:M===Us&&(H=s.DEPTH_COMPONENT16),H}function b(A,M){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==we&&A.minFilter!==He?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){let M=new WeakRef(A);i.get(A).__ref=M,m.add(M),v.register(A,M,M)}function R(A){let M=i.get(A).__ref;M!==void 0&&(m.delete(M),v.unregister(M))}function L(A){I(A.target)}function D(A){O(A.target)}function I(A){A.removeEventListener("dispose",L),R(A),W(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function O(A){A.removeEventListener("dispose",D),R(A),j(A)}function B(){for(let A of m){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):I(M))}m.clear(),u.clear()}function W(A){let M=i.get(A);if(M.__webglInit===void 0)return;let H=A.source,it=p.get(H);if(it){let Q=it[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(A),Object.keys(it).length===0&&p.delete(H)}i.remove(A)}function z(A){let M=i.get(A);s.deleteTexture(M.__webglTexture);let H=A.source,it=p.get(H);delete it[M.__cacheKey],a.memory.textures--}function j(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&I(H),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ct=0;ct<M.__webglFramebuffer[Q].length;ct++)s.deleteFramebuffer(M.__webglFramebuffer[Q][ct]);else s.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[Q]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let it=A.textures;for(let Q=0,ct=it.length;Q<ct;Q++){let dt=i.get(it[Q]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(it[Q])}i.remove(A)}let q=0;function K(){q=0}function at(){return q}function wt(A){q=A}function Xt(){let A=q;return A>=n.maxTextures&&Ot("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,A}function $(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function mt(A,M){let H=i.get(A);if(A.isVideoTexture&&Ae(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let it=A.image;if(it===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(H,A,M);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+M)}function Et(A,M){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ot(H,A,M);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+M)}function Nt(A,M){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ot(H,A,M);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+M)}function vt(A,M){let H=i.get(A);if(A.version>0&&H.__version!==A.version){Tt(H,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+M)}let Ut={[_s]:s.REPEAT,[xi]:s.CLAMP_TO_EDGE,[Za]:s.MIRRORED_REPEAT},Me={[we]:s.NEAREST,[bo]:s.NEAREST_MIPMAP_NEAREST,[zc]:s.NEAREST_MIPMAP_LINEAR,[He]:s.LINEAR,[Qu]:s.LINEAR_MIPMAP_NEAREST,[$n]:s.LINEAR_MIPMAP_LINEAR},kt={[nd]:s.NEVER,[Zc]:s.ALWAYS,[sd]:s.LESS,[Yc]:s.LEQUAL,[rd]:s.EQUAL,[$c]:s.GEQUAL,[ad]:s.GREATER,[od]:s.NOTEQUAL};function ie(A,M){let H=M.magFilter,it=M.minFilter;if(M.type===li&&M.format!==Oi&&M.format!==Wi&&t.has("OES_texture_float_linear")===!1&&((H!==we||it!==we&&it!==bo)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=we,it=it!==we&&it!==He&&M.mipmaps.length>0?bo:we),s.texParameteri(A,s.TEXTURE_WRAP_S,Ut[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Ut[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Ut[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Me[H]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Me[it]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,kt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===we||M.minFilter!==zc&&M.minFilter!==$n||M.type===li&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ue(A,M){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",L),C(M));let it=M.source,Q=p.get(it);Q===void 0&&(Q={},p.set(it,Q));let ct=$(M);if(ct!==A.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[ct].usedTimes++;let dt=Q[A.__cacheKey];dt!==void 0&&(Q[A.__cacheKey].usedTimes--,dt.usedTimes===0&&z(M)),A.__cacheKey=ct,A.__webglTexture=Q[ct].texture}return H}function tt(A,M,H){return Math.floor(Math.floor(A/H)/M)}function ht(A,M,H,it){let ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,H,it,M.data);else{ct.sort((At,P)=>At.start-P.start);let dt=0;for(let At=1;At<ct.length;At++){let P=ct[dt],Y=ct[At],nt=P.start+P.count,rt=tt(Y.start,M.width,4),xt=tt(P.start,M.width,4);Y.start<=nt+1&&rt===xt&&tt(Y.start+Y.count-1,M.width,4)===rt?P.count=Math.max(P.count,Y.start+Y.count-P.start):(++dt,ct[dt]=Y)}ct.length=dt+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),ut=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let At=0,P=ct.length;At<P;At++){let Y=ct[At],nt=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),xt=nt%M.width,_t=Math.floor(nt/M.width),Gt=rt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(s.TEXTURE_2D,0,xt,_t,Gt,st,H,it,M.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut)}}function ot(A,M,H){let it=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=s.TEXTURE_3D);let Q=ue(A,M),ct=M.source;e.bindTexture(it,A.__webglTexture,s.TEXTURE0+H);let dt=i.get(ct);if(ct.version!==dt.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let st=ce.getPrimaries(ce.workingColorSpace),Jt=M.colorSpace===Li?null:ce.getPrimaries(M.colorSpace),Lt=M.colorSpace===Li||st===Jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let J=_(M.image,!1,n.maxTextureSize);J=Bt(M,J);let ut=r.convert(M.format,M.colorSpace),At=r.convert(M.type),P=w(M.internalFormat,ut,At,M.normalized,M.colorSpace,M.isVideoTexture);ie(it,M);let Y,nt=M.mipmaps,rt=M.isVideoTexture!==!0,xt=dt.__version===void 0||Q===!0,_t=ct.dataReady,Gt=b(M,J);if(M.isDepthTexture)P=x(M.format===Wi,M.type),xt&&(rt?e.texStorage2D(s.TEXTURE_2D,1,P,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,P,J.width,J.height,0,ut,At,null));else if(M.isDataTexture)if(nt.length>0){rt&&xt&&e.texStorage2D(s.TEXTURE_2D,Gt,P,nt[0].width,nt[0].height);for(let st=0,Jt=nt.length;st<Jt;st++)Y=nt[st],rt?_t&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Y.width,Y.height,ut,At,Y.data):e.texImage2D(s.TEXTURE_2D,st,P,Y.width,Y.height,0,ut,At,Y.data);M.generateMipmaps=!1}else rt?(xt&&e.texStorage2D(s.TEXTURE_2D,Gt,P,J.width,J.height),_t&&ht(M,J,ut,At)):e.texImage2D(s.TEXTURE_2D,0,P,J.width,J.height,0,ut,At,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,P,nt[0].width,nt[0].height,J.depth);for(let st=0,Jt=nt.length;st<Jt;st++)if(Y=nt[st],M.format!==ci)if(ut!==null)if(rt){if(_t)if(M.layerUpdates.size>0){let Lt=sh(Y.width,Y.height,M.format,M.type);for(let yt of M.layerUpdates){let Qt=Y.data.subarray(yt*Lt/Y.data.BYTES_PER_ELEMENT,(yt+1)*Lt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,yt,Y.width,Y.height,1,ut,Qt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ut,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,P,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?_t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,J.depth,ut,At,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,P,Y.width,Y.height,J.depth,0,ut,At,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&xt&&e.texStorage2D(s.TEXTURE_2D,Gt,P,nt[0].width,nt[0].height);for(let st=0,Jt=nt.length;st<Jt;st++)Y=nt[st],M.format!==ci?ut!==null?rt?_t&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,Y.width,Y.height,ut,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,st,P,Y.width,Y.height,0,Y.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?_t&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Y.width,Y.height,ut,At,Y.data):e.texImage2D(s.TEXTURE_2D,st,P,Y.width,Y.height,0,ut,At,Y.data)}else if(M.isDataArrayTexture)if(rt){if(xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,P,J.width,J.height,J.depth),_t)if(M.layerUpdates.size>0){let st=sh(J.width,J.height,M.format,M.type);for(let Jt of M.layerUpdates){let Lt=J.data.subarray(Jt*st/J.data.BYTES_PER_ELEMENT,(Jt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Jt,J.width,J.height,1,ut,At,Lt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ut,At,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ut,At,J.data);else if(M.isData3DTexture)rt?(xt&&e.texStorage3D(s.TEXTURE_3D,Gt,P,J.width,J.height,J.depth),_t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ut,At,J.data)):e.texImage3D(s.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ut,At,J.data);else if(M.isFramebufferTexture){if(xt)if(rt)e.texStorage2D(s.TEXTURE_2D,Gt,P,J.width,J.height);else{let st=J.width,Jt=J.height;for(let Lt=0;Lt<Gt;Lt++)e.texImage2D(s.TEXTURE_2D,Lt,P,st,Jt,0,ut,At,null),st>>=1,Jt>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let st=s.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),u.add(M),st.onpaint=Qt=>{let Fe=Qt.changedElements;for(let bi of u)Fe.includes(bi.image)&&(bi.needsUpdate=!0)},st.requestPaint();return}let Jt;try{Jt=st.getElementImageDefaultSize(J)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;st.requestPaint();return}let Lt=Math.ceil(Jt.width),yt=Math.ceil(Jt.height);if(Lt===0||yt===0)return;(xt||A.__width!==Lt||A.__height!==yt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Lt,yt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Lt,A.__height=yt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Lt,height:yt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&xt){let st=Wt(nt[0]);e.texStorage2D(s.TEXTURE_2D,Gt,P,st.width,st.height)}for(let st=0,Jt=nt.length;st<Jt;st++)Y=nt[st],rt?_t&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,ut,At,Y):e.texImage2D(s.TEXTURE_2D,st,P,ut,At,Y);M.generateMipmaps=!1}else if(rt){if(xt){let st=Wt(J);e.texStorage2D(s.TEXTURE_2D,Gt,P,st.width,st.height)}_t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,At,J)}else e.texImage2D(s.TEXTURE_2D,0,P,ut,At,J);S(M)&&M.mipmapsAutoUpdate===!0&&y(it),dt.__version=ct.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Tt(A,M,H){if(M.image.length!==6)return;let it=ue(A,M),Q=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+H);let ct=i.get(Q);if(Q.version!==ct.__version||it===!0){e.activeTexture(s.TEXTURE0+H);let dt=ce.getPrimaries(ce.workingColorSpace),Z=M.colorSpace===Li?null:ce.getPrimaries(M.colorSpace),J=M.colorSpace===Li||dt===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ut=M.isCompressedTexture||M.image[0].isCompressedTexture,At=M.image[0]&&M.image[0].isDataTexture,P=[];for(let yt=0;yt<6;yt++)!ut&&!At?P[yt]=_(M.image[yt],!0,n.maxCubemapSize):P[yt]=At?M.image[yt].image:M.image[yt],P[yt]=Bt(M,P[yt]);let Y=P[0],nt=r.convert(M.format,M.colorSpace),rt=r.convert(M.type),xt=w(M.internalFormat,nt,rt,M.normalized,M.colorSpace),_t=M.isVideoTexture!==!0,Gt=ct.__version===void 0||it===!0,st=Q.dataReady,Jt=b(M,Y);ie(s.TEXTURE_CUBE_MAP,M);let Lt;if(M.isDepthTexture){if(xt=x(M.format===Wi,M.type),Gt)if(_t)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,xt,Y.width,Y.height);else for(let yt=0;yt<6;yt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,xt,Y.width,Y.height,0,nt,rt,null)}else if(ut){_t&&Gt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,xt,Y.width,Y.height);for(let yt=0;yt<6;yt++){Lt=P[yt].mipmaps;for(let Qt=0;Qt<Lt.length;Qt++){let Fe=Lt[Qt];M.format!==ci?nt!==null?_t?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,0,0,Fe.width,Fe.height,nt,Fe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,xt,Fe.width,Fe.height,0,Fe.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,0,0,Fe.width,Fe.height,nt,rt,Fe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt,xt,Fe.width,Fe.height,0,nt,rt,Fe.data)}}}else{if(Lt=M.mipmaps,_t&&Gt){Lt.length>0&&Jt++;let yt=Wt(P[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,xt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(At){_t?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,P[yt].width,P[yt].height,nt,rt,P[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,xt,P[yt].width,P[yt].height,0,nt,rt,P[yt].data);for(let Qt=0;Qt<Lt.length;Qt++){let bi=Lt[Qt].image[yt].image;_t?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,0,0,bi.width,bi.height,nt,rt,bi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,xt,bi.width,bi.height,0,nt,rt,bi.data)}}else{_t?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,nt,rt,P[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,xt,nt,rt,P[yt]);for(let Qt=0;Qt<Lt.length;Qt++){let Fe=Lt[Qt];_t?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,0,0,nt,rt,Fe.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Qt+1,xt,nt,rt,Fe.image[yt])}}}S(M)&&M.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ct.__version=Q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function gt(A,M,H,it,Q,ct){let dt=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),J=w(H.internalFormat,dt,Z,H.normalized,H.colorSpace),ut=i.get(M),At=i.get(H);if(At.__renderTarget=M,!ut.__hasExternalTextures){let P=Math.max(1,M.width>>ct),Y=Math.max(1,M.height>>ct);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,J,P,Y,M.depth,0,dt,Z,null):e.texImage2D(Q,ct,J,P,Y,0,dt,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),lt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,Q,At.__webglTexture,0,xe(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,Q,At.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Zt(A,M,H){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){let it=M.depthTexture,Q=it&&it.isDepthTexture?it.type:null,ct=x(M.stencilBuffer,Q),dt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;lt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(M),ct,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(M),ct,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ct,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,A)}else{let it=M.textures;for(let Q=0;Q<it.length;Q++){let ct=it[Q],dt=r.convert(ct.format,ct.colorSpace),Z=r.convert(ct.type),J=w(ct.internalFormat,dt,Z,ct.normalized,ct.colorSpace);lt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(M),J,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(M),J,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,J,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(A,M,H){let it=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(M.depthTexture);Q.__renderTarget=M;let ct=it?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||ct.width!==M.width||ct.height!==M.height)&&(ct.width=M.width,ct.height=M.height,M.depthTexture.needsUpdate=!0),it?vt(M.depthTexture,0):mt(M.depthTexture,0);let dt=Q.__webglTexture,Z=xe(M),J=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,ut=M.depthTexture.format===Wi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Oi)lt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,J,dt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ut,J,dt,0);else if(M.depthTexture.format===Wi)lt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,J,dt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ut,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(A){let M=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let it=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=it}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)Dt(M.__webglFramebuffer[it],A,it);else A.texture.mipmaps.length>0?Dt(M.__webglFramebuffer[0],A,0):Dt(M.__webglFramebuffer,A,0);else if(H){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=s.createRenderbuffer(),Zt(M.__webglDepthbuffer[it],A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Zt(M.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(A,M,H){let it=i.get(A);M!==void 0&&gt(it.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&se(A)}function pe(A){let M=A.texture,H=i.get(A),it=i.get(M);A.addEventListener("dispose",D),C(A);let Q=A.textures,ct=A.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=M.version,a.memory.textures++),ct){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let J=0;J<M.mipmaps.length;J++)H.__webglFramebuffer[Z][J]=s.createFramebuffer()}else H.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)H.__webglFramebuffer[Z]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(dt)for(let Z=0,J=Q.length;Z<J;Z++){let ut=i.get(Q[Z]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&lt(A)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];H.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let ut=r.convert(J.format,J.colorSpace),At=r.convert(J.type),P=w(J.internalFormat,ut,At,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=xe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,P,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Zt(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),ie(s.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)gt(H.__webglFramebuffer[Z][J],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else gt(H.__webglFramebuffer[Z],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(M)?y(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Z=0,J=Q.length;Z<J;Z++){let ut=Q[Z],At=i.get(ut),P=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(P,At.__webglTexture),ie(P,ut),gt(H.__webglFramebuffer,A,ut,s.COLOR_ATTACHMENT0+Z,P,0),S(ut)&&y(P)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),ie(Z,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)gt(H.__webglFramebuffer[J],A,M,s.COLOR_ATTACHMENT0,Z,J);else gt(H.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,Z,0);S(M)?y(Z):M.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&se(A)}function U(A){let M=A.textures;for(let H=0,it=M.length;H<it;H++){let Q=M[H];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let ct=T(A),dt=i.get(Q).__webglTexture;e.bindTexture(ct,dt),y(ct),e.unbindTexture()}}}let Ne=[];function re(A){if(A.samples>0){if(lt(A)===!1){let M=A.textures,H=A.width,it=A.height,Q=s.COLOR_BUFFER_BIT,ct=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=i.get(A),Z=M.length>1;if(Z)for(let ut=0;ut<M.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ut=0;ut<M.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let At=i.get(M[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,At,0)}s.blitFramebuffer(0,0,H,it,0,0,H,it,Q,s.NEAREST),l===!0&&(Ne.length=0,Ne.push(s.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ne.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ut=0;ut<M.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let At=i.get(M[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,At,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function xe(A){return Math.min(n.maxSamples,A.samples)}function lt(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ae(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Bt(A,M){let H=A.colorSpace,it=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Fn&&H!==Li&&(ce.getTransfer(H)===ge?(it!==ci||Q!==oi)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",H)),M}function Wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=K,this.getTextureUnits=at,this.setTextureUnits=wt,this.setTexture2D=mt,this.setTexture2DArray=Et,this.setTexture3D=Nt,this.setTextureCube=vt,this.rebindTextures=oe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=lt,this.dispose=B}function jv(s,t){function e(i,n=Li){let r,a=ce.getTransfer(n);if(i===oi)return s.UNSIGNED_BYTE;if(i===wo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Eo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Vc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Wc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hc)return s.BYTE;if(i===Gc)return s.SHORT;if(i===Us)return s.UNSIGNED_SHORT;if(i===So)return s.INT;if(i===Pi)return s.UNSIGNED_INT;if(i===li)return s.FLOAT;if(i===Ze)return s.HALF_FLOAT;if(i===Xc)return s.ALPHA;if(i===qc)return s.RGB;if(i===ci)return s.RGBA;if(i===Oi)return s.DEPTH_COMPONENT;if(i===Wi)return s.DEPTH_STENCIL;if(i===To)return s.RED;if(i===Ao)return s.RED_INTEGER;if(i===Mn)return s.RG;if(i===Ro)return s.RG_INTEGER;if(i===Co)return s.RGBA_INTEGER;if(i===Vr||i===Wr||i===Xr||i===qr)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Io||i===Po||i===Lo||i===Do)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===No||i===Fo||i===Uo||i===Oo||i===ko||i===Yr||i===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===No||i===Fo)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Oo)return r.COMPRESSED_R11_EAC;if(i===ko)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Yr)return r.COMPRESSED_RG11_EAC;if(i===Bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zo||i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===qo||i===Yo||i===$o||i===Zo||i===Ko||i===Jo||i===jo||i===Qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ho)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Go)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$o)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tl||i===el||i===il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===tl)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nl||i===sl||i===$r||i===rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function i_(s,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,eh(s)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function n(f,g,_,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),u(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),d(f,g),g.isMeshPhysicalMaterial&&p(f,g,y)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),v(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,_,S):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===ai&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===ai&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let _=t.get(g),S=_.envMap,y=_.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(tf),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,_,S){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*_,f.scale.value=S*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function u(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,_){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ai&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function v(f,g){let _=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function n_(s,t,e,i){let n={},r={};function a(_,S){let y=S.program;i.uniformBlockBinding(_,y,n[_.id])}function o(_,S){let y=n[_.id];y===void 0&&(m(_),y=l(_),n[_.id]=y,_.addEventListener("dispose",f));let T=S.program;i.updateUBOMapping(_,T);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let S=s.createBuffer(),y=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(_){let S=n[_.id],y=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,x=y.length;w<x;w++){let b=y[w];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)h(b[C],w,C,T);else h(b,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,S,y,T){if(d(_,S,y,T)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let R=x[C],L=v(R,!0);u(R,_.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,_.__data)}}function u(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function d(_,S,y,T){let w=_.value,x=S+"_"+y;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let b=T[x],C=!1;for(let R=0;R<w.length;R++)p(w[R],b,R)===!0&&(C=!0);return C}return p(w,T,x)}function p(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let T=S[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(_){let S=_.uniforms,y=0,T=16;for(let x=0,b=S.length;x<b;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,L=C.length;R<L;R++){let D=C[R],I=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(S[x])||Array.isArray(D.value),B=y;for(let z=0,j=I.length;z<j;z++){let q=I[z],K=v(q,O),at=y%T,wt=at%K.boundary,Xt=at+wt;y+=wt,Xt!==0&&T-Xt<K.storage&&(y+=T-Xt),z===0&&(B=y),y+=K.storage}let W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((y-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let w=y%T;return w>0&&(y+=T-w),_.__size=y,_.__cache={},this}function v(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(_){let S=_.target;S.removeEventListener("dispose",f),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function g(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:g}}function r_(){return Xi===null&&(Xi=new di(s_,16,16,Mn,Ze),Xi.name="DFG_LUT",Xi.minFilter=He,Xi.magFilter=He,Xi.wrapS=xi,Xi.wrapT=xi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var _m,ym,Mm,bm,Sm,wm,Em,Tm,Am,Rm,Cm,Im,Pm,Lm,Dm,Nm,Fm,Um,Om,km,Bm,zm,Hm,Gm,Vm,Wm,Xm,qm,Ym,$m,Zm,Km,Jm,jm,Qm,tg,eg,ig,ng,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,vg,_g,yg,Mg,bg,Sg,wg,Eg,Tg,Ag,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Fg,Ug,Og,kg,Bg,zg,Hg,Gg,Vg,Wg,Xg,qg,Yg,$g,Zg,Kg,Jg,jg,Qg,t0,e0,i0,n0,s0,r0,a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,x0,v0,_0,y0,M0,b0,S0,w0,E0,T0,A0,R0,C0,I0,P0,L0,D0,N0,F0,U0,O0,k0,B0,z0,H0,G0,V0,W0,X0,q0,Y0,$0,Z0,K0,J0,ee,jr,cl,j0,Ed,Q0,lh,Mt,qi,ol,ex,Xd,Td,ox,lx,qd,Yd,cx,hx,ux,ks,bx,$d,Zd,Kd,Jd,jd,Qd,Ad,Rd,Cd,Id,Pd,ch,hh,uh,ah,Os,uv,dv,Nd,gv,ll,bv,wv,Tv,Rv,Iv,Dv,fh,ph,Hv,Xv,qv,Yv,$v,Vd,Kr,oh,Qv,t_,mh,gh,e_,tf,s_,Xi,ul,Jn=ra(()=>{rh();rh();_m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Dm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Vm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,hg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,xg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Rg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Og=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,i0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,n0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,f0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,E0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,T0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,A0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,L0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,D0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,O0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,B0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,z0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,V0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Y0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,J0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ee={alphahash_fragment:_m,alphahash_pars_fragment:ym,alphamap_fragment:Mm,alphamap_pars_fragment:bm,alphatest_fragment:Sm,alphatest_pars_fragment:wm,aomap_fragment:Em,aomap_pars_fragment:Tm,batching_pars_vertex:Am,batching_vertex:Rm,begin_vertex:Cm,beginnormal_vertex:Im,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Om,color_fragment:km,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:Hm,common:Gm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:qm,emissivemap_pars_fragment:Ym,colorspace_fragment:$m,colorspace_pars_fragment:Zm,envmap_fragment:Km,envmap_common_pars_fragment:Jm,envmap_pars_fragment:jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:hg,envmap_vertex:tg,fog_vertex:eg,fog_pars_vertex:ig,fog_fragment:ng,fog_pars_fragment:sg,gradientmap_pars_fragment:rg,lightmap_pars_fragment:ag,lights_lambert_fragment:og,lights_lambert_pars_fragment:lg,lights_pars_begin:cg,lights_toon_fragment:ug,lights_toon_pars_fragment:dg,lights_phong_fragment:fg,lights_phong_pars_fragment:pg,lights_physical_fragment:mg,lights_physical_pars_fragment:gg,lights_fragment_begin:xg,lights_fragment_maps:vg,lights_fragment_end:_g,lightprobes_pars_fragment:yg,logdepthbuf_fragment:Mg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:wg,map_fragment:Eg,map_pars_fragment:Tg,map_particle_fragment:Ag,map_particle_pars_fragment:Rg,metalnessmap_fragment:Cg,metalnessmap_pars_fragment:Ig,morphinstance_vertex:Pg,morphcolor_vertex:Lg,morphnormal_vertex:Dg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Fg,normal_fragment_begin:Ug,normal_fragment_maps:Og,normal_pars_fragment:kg,normal_pars_vertex:Bg,normal_vertex:zg,normalmap_pars_fragment:Hg,clearcoat_normal_fragment_begin:Gg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Xg,opaque_fragment:qg,packing:Yg,premultiplied_alpha_fragment:$g,project_vertex:Zg,dithering_fragment:Kg,dithering_pars_fragment:Jg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Qg,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:i0,shadowmask_pars_fragment:n0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:a0,skinnormal_vertex:o0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:d0,transmission_pars_fragment:f0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:v0,background_frag:_0,backgroundCube_vert:y0,backgroundCube_frag:M0,cube_vert:b0,cube_frag:S0,depth_vert:w0,depth_frag:E0,distance_vert:T0,distance_frag:A0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:I0,linedashed_frag:P0,meshbasic_vert:L0,meshbasic_frag:D0,meshlambert_vert:N0,meshlambert_frag:F0,meshmatcap_vert:U0,meshmatcap_frag:O0,meshnormal_vert:k0,meshnormal_frag:B0,meshphong_vert:z0,meshphong_frag:H0,meshphysical_vert:G0,meshphysical_frag:V0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Y0,shadow_vert:$0,shadow_frag:Z0,sprite_vert:K0,sprite_frag:J0},jr=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new _r(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new fi(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:Xn});r.uniforms.tEquirect.value=e;let a=new Ht(n,r),o=e.minFilter;return e.minFilter===$n&&(e.minFilter=He),new Ps(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},cl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new Ht(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===sn||t.mapping===yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};j0=256,Ed=256,Q0=512,lh=class{constructor(t){this._cubeMapGenerator=new cl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Zr(6/r),16),j0),o=Math.min(2*a,Ed),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=hl(a,!1,!1),i.texture.minFilter=He);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=tx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===sn||t.mapping===yn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zr(n),Ed),Q0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Mt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},qi={basic:{uniforms:ei([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:ei([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:ei([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:ei([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:ei([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new It(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:ei([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:ei([Mt.points,Mt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:ei([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:ei([Mt.common,Mt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:ei([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:ei([Mt.sprite,Mt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:ei([Mt.common,Mt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:ei([Mt.lights,Mt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};qi.physical={uniforms:ei([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};ol={r:0,b:0,g:0},ex=new ne,Xd=new qt;Xd.set(-1,0,0,0,1,0,0,0,1);Td=256,ox=3,lx=20,qd=256,Yd=16,cx=3,hx=new N,ux=new It,ks=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=hx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(ux));let f=new Ps(i,n,h);return f.position.copy(o),f.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Td,Zr(t))}_fromTexture(t,e){t.mapping===sn||t.mapping===yn?this._setSize(t.image.length===0?Td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=hl(t,!1,!1),i=Math.log2(t)-ox;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dx(),this._integrationMaterial=fx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-cx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(qd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=px());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};bx={[Lc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Uc]:"CUSTOM_TONE_MAPPING"};$d=new Ye,Zd=new nn(1,1),Kd=new yr(1),Jd=new hr,jd=new Qa,Qd=new _r,Ad=[],Rd=[],Cd=new Float32Array(16),Id=new Float32Array(9),Pd=new Float32Array(4);ch=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vx(e.type)}},hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cv(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},ah=/(\w+)(\])?(\[|\.)?/g;Os=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);hv(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};uv=37297,dv=0;Nd=new qt;gv={[Lc]:"Linear",[Dc]:"Reinhard",[Nc]:"Cineon",[Fc]:"ACESFilmic",[Oc]:"AgX",[kc]:"Neutral",[Uc]:"Custom"};ll=new N;bv=/^[ \t]*#include +<([\w\d./]+)>/gm;wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Tv={[Wn]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};Rv={[yn]:"ENVMAP_MODE_REFRACTION"};Iv={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};Dv=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ph(t),e.set(t,i)),i}},ph=class{constructor(t){this.id=Dv++,this.code=t,this.usedTimes=0}};Hv=0;Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Yv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],$v=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Vd=new ne,Kr=new N,oh=new N;Qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $e({vertexShader:Qv,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Ie(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends ki{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,v=typeof XRWebGLBinding<"u",f=new mh,g={},_=e.getContextAttributes(),S=null,y=null,T=[],w=[],x=new et,b=null,C=null,R=new qe;R.viewport=new Kt;let L=new qe;L.viewport=new Kt;let D=[R,L],I=new Mo,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let mt=T[$];return mt===void 0&&(mt=new Ss,T[$]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function($){let mt=T[$];return mt===void 0&&(mt=new Ss,T[$]=mt),mt.getGripSpace()},this.getHand=function($){let mt=T[$];return mt===void 0&&(mt=new Ss,T[$]=mt),mt.getHandSpace()};function W($){let mt=w.indexOf($.inputSource);if(mt===-1)return;let Et=T[mt];Et!==void 0&&(Et.update($.inputSource,$.frame,c||a),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",j);for(let $=0;$<T.length;$++){let mt=w[$];mt!==null&&(w[$]=null,T[$].disconnect(mt))}O=null,B=null,f.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(S),p=null,d=null,u=null,n=null,y=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",z),n.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Nt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=_.stencil?Wi:Oi,Nt=_.stencil?Zn:Pi);let Ut={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ut),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ge(d.textureWidth,d.textureHeight,{format:ci,type:oi,depthTexture:new nn(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,Et),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ge(p.framebufferWidth,p.framebufferHeight,{format:ci,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Xt.setContext(n),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j($){for(let mt=0;mt<$.removed.length;mt++){let Et=$.removed[mt],Nt=w.indexOf(Et);Nt>=0&&(w[Nt]=null,T[Nt].disconnect(Et))}for(let mt=0;mt<$.added.length;mt++){let Et=$.added[mt],Nt=w.indexOf(Et);if(Nt===-1){for(let Ut=0;Ut<T.length;Ut++)if(Ut>=w.length){w.push(Et),Nt=Ut;break}else if(w[Ut]===null){w[Ut]=Et,Nt=Ut;break}if(Nt===-1)break}let vt=T[Nt];vt&&vt.connect(Et)}}function q($,mt){mt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(mt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let mt=$.near,Et=$.far;f.texture!==null&&(f.depthNear>0&&(mt=f.depthNear),f.depthFar>0&&(Et=f.depthFar)),I.near=L.near=R.near=mt,I.far=L.far=R.far=Et,(O!==I.near||B!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,B=I.far),I.layers.mask=$.layers.mask|6,R.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let Nt=$.parent,vt=I.cameras;q(I,Nt);for(let Ut=0;Ut<vt.length;Ut++)q(vt[Ut],Nt);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),K($,I,Nt)};function K($,mt,Et){Et===null?$.matrix.copy(mt.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(mt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(mt.projectionMatrix),$.projectionMatrixInverse.copy(mt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Un*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(I)},this.getCameraTexture=function($){return g[$]};let at=null;function wt($,mt){if(h=mt.getViewerPose(c||a),m=mt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Nt=!1;Et.length!==I.cameras.length&&(I.cameras.length=0,Nt=!0);for(let kt=0;kt<Et.length;kt++){let ie=Et[kt],ue=null;if(p!==null)ue=p.getViewport(ie);else{let ht=u.getViewSubImage(d,ie);ue=ht.viewport,kt===0&&(t.setRenderTargetTextures(y,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(y))}let tt=D[kt];tt===void 0&&(tt=new qe,tt.layers.enable(kt),tt.viewport=new Kt,D[kt]=tt),tt.matrix.fromArray(ie.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ie.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ue.x,ue.y,ue.width,ue.height),kt===0&&(I.matrix.copy(tt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Nt===!0&&I.cameras.push(tt)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let kt=u.getDepthInformation(Et[0]);kt&&kt.isValid&&kt.texture&&f.init(kt,n.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<Et.length;kt++){let ie=Et[kt].camera;if(ie){let ue=g[ie];ue||(ue=new Mr,g[ie]=ue);let tt=u.getCameraImage(ie);ue.sourceTexture=tt}}}}for(let Et=0;Et<T.length;Et++){let Nt=w[Et],vt=T[Et];Nt!==null&&vt!==void 0&&vt.update(Nt,mt,c||a)}at&&at($,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),m=null}let Xt=new Wd;Xt.setAnimationLoop(wt),this.setAnimationLoop=function($){at=$},this.dispose=function(){}}},e_=new ne,tf=new qt;tf.set(-1,0,0,0,1,0,0,0,1);s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;ul=class{constructor(t={}){let{canvas:e=cd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=oi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=p,f=new Set([Co,Ro,Ao]),g=new Set([oi,Pi,Us,Zn,wo,Eo]),_=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,D=null,I=null,O=null,B=null;this._outputColorSpace=ze;let W=0,z=0,j=null,q=-1,K=null,at=new Kt,wt=new Kt,Xt=null,$=new It(0),mt=0,Et=e.width,Nt=e.height,vt=1,Ut=null,Me=null,kt=new Kt(0,0,Et,Nt),ie=new Kt(0,0,Et,Nt),ue=!1,tt=new fn,ht=new to,ot=!1,Tt=!1,gt=new ne,Zt=new N,Dt=new Kt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function pe(){return j===null?vt:1}let U=i;function Ne(E,F){return e.getContext(E,F)}let re,xe,lt,Ae,Bt,Wt,A,M,H,it,Q,ct,dt,Z,J,ut,At,P,Y,nt,rt,xt,_t;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),U===null){let F="webgl2";if(U=Ne(F,E),U===null)throw Ne(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(E){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),zt("WebGLRenderer: "+E.message),E}function Gt(){re=new gx(U),re.init(),rt=new jv(U,re),xe=new rx(U,re,t,rt),lt=new Kv(U,re),xe.reversedDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),I=U.createFramebuffer(),O=U.createFramebuffer(),B=U.createFramebuffer(),Ae=new _x(U),Bt=new Uv,Wt=new Jv(U,re,lt,Bt,xe,rt,Ae),A=new mx(R),M=new vm(U),xt=new nx(U,M),H=new xx(U,M,Ae,xt),it=new Mx(U,H,M,xt,Ae),P=new yx(U,xe,Wt),J=new ax(Bt),Q=new Fv(R,A,re,xe,xt,J),ct=new i_(R,Bt),dt=new kv,Z=new Wv(re),At=new ix(R,A,lt,it,m,l),ut=new Zv(R,it,xe),_t=new n_(U,Ae,xe,lt),Y=new sx(U,re,Ae),nt=new vx(U,re,Ae),Ae.programs=Q.programs,R.capabilities=xe,R.extensions=re,R.properties=Bt,R.renderLists=dt,R.shadowMap=ut,R.state=lt,R.info=Ae}v!==oi&&(C=new Sx(v,e.width,e.height,o,n,r));let st=new gh(R,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(E){E===void 0||E===vt||(vt=E,this.setSize(Et,Nt,!1))},this.getSize=function(E){return E.set(Et,Nt)},this.setSize=function(E,F,X=!0){if(st.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=E,Nt=F,e.width=Math.floor(E*vt),e.height=Math.floor(F*vt),X===!0&&(e.style.width=E+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(Et*vt,Nt*vt).floor()},this.setDrawingBufferSize=function(E,F,X){Et=E,Nt=F,vt=X,e.width=Math.floor(E*X),e.height=Math.floor(F*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(v===oi){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(at)},this.getViewport=function(E){return E.copy(kt)},this.setViewport=function(E,F,X,G){E.isVector4?kt.set(E.x,E.y,E.z,E.w):kt.set(E,F,X,G),lt.viewport(at.copy(kt).multiplyScalar(pe()).round())},this.getScissor=function(E){return E.copy(ie)},this.setScissor=function(E,F,X,G){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,F,X,G),lt.scissor(wt.copy(ie).multiplyScalar(pe()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){lt.setScissorTest(ue=E)},this.setOpaqueSort=function(E){Ut=E},this.setTransparentSort=function(E){Me=E},this.getClearColor=function(E){return E.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,X=!0){let G=0;if(E){let V=!1;if(j!==null){let ft=j.texture.format;V=f.has(ft)}if(V){let ft=j.texture.type,Rt=g.has(ft),pt=At.getClearColor(),St=At.getClearAlpha(),Ft=pt.r,Vt=pt.g,le=pt.b;Rt?(_[0]=Ft,_[1]=Vt,_[2]=le,_[3]=St,U.clearBufferuiv(U.COLOR,0,_)):(S[0]=Ft,S[1]=Vt,S[2]=le,S[3]=St,U.clearBufferiv(U.COLOR,0,S))}else G|=U.COLOR_BUFFER_BIT}F&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),C!==null&&C.dispose(),At.dispose(),dt.dispose(),Z.dispose(),Wt.dispose(),Bt.dispose(),A.dispose(),it.dispose(),H.dispose(),xt.dispose(),_t.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",Lh),st.removeEventListener("sessionend",Dh),An.stop()};function Jt(E){E.preventDefault(),Jc("WebGLRenderer: Context Lost."),L=!0}function Lt(){Jc("WebGLRenderer: Context Restored."),L=!1;let E=Ae.autoReset,F=ut.enabled,X=ut.autoUpdate,G=ut.needsUpdate,V=ut.type;Gt(),Ae.autoReset=E,ut.enabled=F,ut.autoUpdate=X,ut.needsUpdate=G,ut.type=V}function yt(E){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Qt(E){let F=E.target;F.removeEventListener("dispose",Qt),Fe(F)}function Fe(E){bi(E),Bt.remove(E)}function bi(E){let F=Bt.get(E).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,X,G,V,ft){F===null&&(F=se);let Rt=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=Bf(E,F,X,G,V);lt.setMaterial(G,Rt);let St=X.index,Ft=1;if(G.wireframe===!0){if(St=H.getWireframeAttribute(X),St===void 0)return;Ft=2}let Vt=X.drawRange,le=X.attributes.position,Pt=Vt.start*Ft,ae=(Vt.start+Vt.count)*Ft;ft!==null&&(Pt=Math.max(Pt,ft.start*Ft),ae=Math.min(ae,(ft.start+ft.count)*Ft)),St!==null?(Pt=Math.max(Pt,0),ae=Math.min(ae,St.count)):le!=null&&(Pt=Math.max(Pt,0),ae=Math.min(ae,le.count));let Re=ae-Pt;if(Re<0||Re===1/0)return;xt.setup(V,G,pt,X,St);let ye,ve=Y;if(St!==null&&(ye=M.get(St),ve=nt,ve.setIndex(ye)),V.isMesh)G.wireframe===!0?(lt.setLineWidth(G.wireframeLinewidth*pe()),ve.setMode(U.LINES)):ve.setMode(U.TRIANGLES);else if(V.isLine){let Je=G.linewidth;Je===void 0&&(Je=1),lt.setLineWidth(Je*pe()),V.isLineSegments?ve.setMode(U.LINES):V.isLineLoop?ve.setMode(U.LINE_LOOP):ve.setMode(U.LINE_STRIP)}else V.isPoints?ve.setMode(U.POINTS):V.isSprite&&ve.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(re.get("WEBGL_multi_draw"))ve.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Je=V._multiDrawStarts,Ct=V._multiDrawCounts,ni=V._multiDrawCount,me=St?M.get(St).bytesPerElement:1,Rn=Bt.get(G).currentProgram.getUniforms();for(let je=0;je<ni;je++)Rn.setValue(U,"_gl_DrawID",je),ve.render(Je[je]/me,Ct[je])}else if(V.isInstancedMesh)ve.renderInstances(Pt,Re,V.count);else if(X.isInstancedBufferGeometry){let Je=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ct=Math.min(X.instanceCount,Je);ve.renderInstances(Pt,Re,Ct)}else ve.render(Pt,Re)};function Ph(E,F,X,G){D!==null&&E.isNodeMaterial&&D.setObject(G,E),ot===!0&&J.setState(E,X,!1),E.transparent===!0&&E.side===Ee&&E.forceSinglePass===!1?(E.side=ai,E.needsUpdate=!0,Ys(E,F,G),E.side=_n,E.needsUpdate=!0,Ys(E,F,G),E.side=Ee):Ys(E,F,G)}this.compile=function(E,F,X=null){X===null&&(X=E),D!==null&&D.renderStart(E,F,X),w=Z.get(X),w.init(F),b.push(w),X.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),E!==X&&E.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Tt=this.localClippingEnabled,ot=J.init(this.clippingPlanes,Tt),ot===!0&&J.setGlobalState(this.clippingPlanes,F),D!==null&&ut.render(w.state.shadowsArray,X,F);let G=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ft=V.material;if(ft)if(Array.isArray(ft))for(let Rt=0;Rt<ft.length;Rt++){let pt=ft[Rt];Ph(pt,X,F,V),G.add(pt)}else Ph(ft,X,F,V),G.add(ft)}),w=b.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(E,F,X=null){let G=this.compile(E,F,X);return new Promise(V=>{function ft(){if(G.forEach(function(Rt){let St=Bt.get(Rt).currentProgram;(St===void 0||St.isReady())&&G.delete(Rt)}),G.size===0){V(E);return}setTimeout(ft,10)}re.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ol=null;function Of(E){Ol&&Ol(E)}function Lh(){An.stop()}function Dh(){An.start()}let An=new Wd;An.setAnimationLoop(Of),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(E){Ol=E,st.setAnimationLoop(E),E===null?An.stop():An.start()},st.addEventListener("sessionstart",Lh),st.addEventListener("sessionend",Dh),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(E,F);let X=st.enabled===!0&&st.isPresenting===!0,G=C!==null&&(j===null||X)&&C.begin(R,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,F,j),w=Z.get(E,b.length),w.init(F),w.state.textureUnits=Wt.getTextureUnits(),b.push(w),gt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ht.setFromArrayCamera(F):tt.setFromProjectionMatrix(gt,vi,F.reversedDepth),Tt=this.localClippingEnabled,ot=J.init(this.clippingPlanes,Tt),T=dt.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&kl(Rt,F,-1/0,R.sortObjects)}kl(E,F,0,R.sortObjects),T.finish(),D!==null&&D.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Ut,Me),oe=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,oe&&At.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),ot===!0&&J.beginShadows();let V=w.state.shadowsArray;if(ut.render(V,E,F),ot===!0&&J.endShadows(),(G&&C.hasRenderPass())===!1){let Rt=T.opaque,pt=T.transmissive;if(w.setupLights(),F.isArrayCamera){let St=F.cameras;if(pt.length>0)for(let Ft=0,Vt=St.length;Ft<Vt;Ft++){let le=St[Ft];Fh(Rt,pt,E,le)}oe&&At.render(E);for(let Ft=0,Vt=St.length;Ft<Vt;Ft++){let le=St[Ft];Nh(T,E,le,le.viewport)}}else pt.length>0&&Fh(Rt,pt,E,F),oe&&At.render(E),Nh(T,E,F)}j!==null&&z===0&&(Wt.updateMultisampleRenderTarget(j),Wt.updateRenderTargetMipmap(j)),G&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,F),xt.resetDefaultState(),q=-1,K=null,b.pop(),b.length>0?(w=b[b.length-1],Wt.setTextureUnits(w.state.textureUnits),ot===!0&&J.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,D!==null&&D.renderEnd()};function kl(E,F,X,G){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Rt=F.isArrayCamera?ht:tt;if(!E.frustumCulled||E.intersectsFrustum(Rt)){G&&Dt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(gt);let pt=it.update(E),St=E.material;St.visible&&T.push(E,pt,St,X,Dt.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Rt=F.isArrayCamera?ht:tt;if(!E.frustumCulled||E.intersectsFrustum(Rt)){let pt=it.update(E),St=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Dt.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Dt.copy(pt.boundingSphere.center)),Dt.applyMatrix4(E.matrixWorld).applyMatrix4(gt)),Array.isArray(St)){let Ft=pt.groups;for(let Vt=0,le=Ft.length;Vt<le;Vt++){let Pt=Ft[Vt],ae=St[Pt.materialIndex];ae&&ae.visible&&T.push(E,pt,ae,X,Dt.z,Pt,F)}}else St.visible&&T.push(E,pt,St,X,Dt.z,null,F)}}}let ft=E.children;for(let Rt=0,pt=ft.length;Rt<pt;Rt++)kl(ft[Rt],F,X,G)}function Nh(E,F,X,G){let{opaque:V,transmissive:ft,transparent:Rt}=E;w.setupLightsView(X),ot===!0&&J.setGlobalState(R.clippingPlanes,X),G&&lt.viewport(at.copy(G)),V.length>0&&na(V,F,X),ft.length>0&&na(ft,F,X),Rt.length>0&&na(Rt,F,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Fh(E,F,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Pt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Ge(1,1,{generateMipmaps:!0,type:Pt?Ze:oi,minFilter:$n,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let ft=w.state.transmissionRenderTarget[G.id],Rt=G.viewport||at;ft.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),St=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor($),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),oe&&At.render(X);let Vt=R.toneMapping;R.toneMapping=yi;let le=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),ot===!0&&J.setGlobalState(R.clippingPlanes,G),na(E,X,G),Wt.updateMultisampleRenderTarget(ft),Wt.updateRenderTargetMipmap(ft),re.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ae=0,Re=F.length;ae<Re;ae++){let ye=F[ae],{object:ve,geometry:Je,material:Ct,group:ni}=ye;if(Ct.side===Ee&&ve.layers.test(G.layers)){let me=Ct.side;Ct.side=ai,Ct.needsUpdate=!0,Uh(ve,X,G,Je,Ct,ni),Ct.side=me,Ct.needsUpdate=!0,Pt=!0}}Pt===!0&&(Wt.updateMultisampleRenderTarget(ft),Wt.updateRenderTargetMipmap(ft))}R.setRenderTarget(pt,St,Ft),R.setClearColor($,mt),le!==void 0&&(G.viewport=le),R.toneMapping=Vt}function na(E,F,X){let G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,ft=E.length;V<ft;V++){let Rt=E[V],{object:pt,geometry:St,group:Ft}=Rt,Vt=Rt.material;Vt.allowOverride===!0&&G!==null&&(Vt=G),pt.layers.test(X.layers)&&Uh(pt,F,X,St,Vt,Ft)}}function Uh(E,F,X,G,V,ft){D!==null&&V.isNodeMaterial&&D.setObject(E,V),E.onBeforeRender(R,F,X,G,V,ft),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(R,F,X,G,E,ft),V.transparent===!0&&V.side===Ee&&V.forceSinglePass===!1?(V.side=ai,V.needsUpdate=!0,R.renderBufferDirect(X,F,G,V,E,ft),V.side=_n,V.needsUpdate=!0,R.renderBufferDirect(X,F,G,V,E,ft),V.side=Ee):R.renderBufferDirect(X,F,G,V,E,ft),E.onAfterRender(R,F,X,G,V,ft)}function Oh(E){let F=0;for(let X of E)X.texture!==null&&F++;return F}function Ys(E,F,X){F.isScene!==!0&&(F=se);let G=Bt.get(E),V=w.state.lights,ft=w.state.shadowsArray,Rt=V.state.version,pt=Q.getParameters(E,V.state,ft,F,X,w.state.lightProbeGridArray),St=Q.getProgramCacheKey(pt),Ft=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Vt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=A.get(E.envMap||G.environment,Vt),G.envMapRotation=G.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",Qt),Ft=new Map,G.programs=Ft,G.programVariants=new Map);let le=Ft.get(St);if(le!==void 0){if(G.currentProgram===le&&G.lightsStateVersion===Rt)return Bh(E,pt),le}else pt.uniforms=Q.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,X,pt),E.onBeforeCompile(pt,R),le=Q.acquireProgram(pt,St),Ft.set(St,le),G.uniforms=pt.uniforms;let Pt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pt.clippingPlanes=J.uniform),Bh(E,pt),G.needsLights=Hf(E),G.lightsStateVersion=Rt,G.needsLights&&(Pt.ambientLightColor.value=V.state.ambient,Pt.sunLights.value=V.state.sun,Pt.sunLightShadows.value=V.state.sunShadow,Pt.directionalLights.value=V.state.directional,Pt.directionalLightShadows.value=V.state.directionalShadow,Pt.spotLights.value=V.state.spot,Pt.spotLightShadows.value=V.state.spotShadow,Pt.rectAreaLights.value=V.state.rectArea,Pt.ltc_1.value=V.state.rectAreaLTC1,Pt.ltc_2.value=V.state.rectAreaLTC2,Pt.pointLights.value=V.state.point,Pt.pointLightShadows.value=V.state.pointShadow,Pt.hemisphereLights.value=V.state.hemi,Pt.sunShadowMatrix.value=V.state.sunShadowMatrix,Pt.sunShadowCascade.value=V.state.sunShadowCascade,Pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pt.spotLightMatrix.value=V.state.spotLightMatrix,Pt.spotLightMap.value=V.state.spotLightMap,Pt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Oh(w.state.lightProbeGridArray),G.currentProgram=le,G.uniformsList=null,le}function kf(E,F,X,G,V){let ft=Bt.get(E),Rt=ft.currentProgram.id+","+G+","+V,pt=ft.programVariants.get(Rt);return pt===void 0?(pt=Ys(E,F,X),ft.programVariants.set(Rt,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=G,ft.toneMapping=V),pt}function kh(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Os.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Bh(E,F){let X=Bt.get(E);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Bf(E,F,X,G,V){F.isScene!==!0&&(F=se),Wt.resetTextureUnits();let ft=F.fog,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,pt=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ce.workingColorSpace,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ft=A.get(G.envMap||Rt,St),Vt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,le=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pt=!!X.morphAttributes.position,ae=!!X.morphAttributes.normal,Re=!!X.morphAttributes.color,ye=yi;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ye=R.toneMapping);let ve=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Je=ve!==void 0?ve.length:0,Ct=Bt.get(G),ni=w.state.lights;if(ot===!0&&(Tt===!0||E!==K)){let be=E===K&&G.id===q;J.setState(G,E,be)}let me=!1,Rn=!1;G.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==ni.state.version||V.isBatchedMesh&&Ct.batching===!1||!V.isBatchedMesh&&Ct.batching===!0||V.isBatchedMesh&&Ct.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ct.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ct.instancing===!1||!V.isInstancedMesh&&Ct.instancing===!0||V.isSkinnedMesh&&Ct.skinning===!1||!V.isSkinnedMesh&&Ct.skinning===!0||V.isInstancedMesh&&Ct.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ct.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ct.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ct.instancingMorph===!1&&V.morphTexture!==null||Ct.envMap!==Ft||G.fog===!0&&Ct.fog!==ft||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==J.numPlanes||Ct.numIntersection!==J.numIntersection)||Ct.vertexAlphas!==Vt||Ct.vertexTangents!==le||Ct.morphTargets!==Pt||Ct.morphNormals!==ae||Ct.morphColors!==Re||Ct.morphTargetsCount!==Je||Ct.numLightProbeGrids!==Oh(w.state.lightProbeGridArray)?me=!0:(Ct.outputColorSpace!==pt||Ct.toneMapping!==ye)&&(Rn=!0):(me=!0,Ct.__version=G.version);let je=Ct.currentProgram;(me===!0||Rn===!0)&&(je=Rn===!0?kf(G,F,V,pt,ye):Ys(G,F,V),D&&G.isNodeMaterial&&D.onUpdateProgram(G,je,Ct));let sa=!1,on=!1,Cn=!1,de=je.getUniforms(),Xe=Ct.uniforms;if(lt.useProgram(je.program)&&(sa=!0,on=!0,Cn=!0),G.id!==q&&(q=G.id,on=!0),sa||K!==E){lt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),de.setValue(U,"projectionMatrix",E.projectionMatrix),de.setValue(U,"viewMatrix",E.matrixWorldInverse);let Be=de.map.cameraPosition;Be!==void 0&&Be.setValue(U,Zt.setFromMatrixPosition(E.matrixWorld)),xe.logarithmicDepthBuffer&&de.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&de.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,on=!0,Cn=!0)}if(Ct.needsLights&&(ni.state.sunShadowMap.length>0&&de.setValue(U,"sunShadowMap",ni.state.sunShadowMap,Wt),ni.state.directionalShadowMap.length>0&&de.setValue(U,"directionalShadowMap",ni.state.directionalShadowMap,Wt),ni.state.spotShadowMap.length>0&&de.setValue(U,"spotShadowMap",ni.state.spotShadowMap,Wt),ni.state.pointShadowMap.length>0&&de.setValue(U,"pointShadowMap",ni.state.pointShadowMap,Wt)),V.isSkinnedMesh){de.setOptional(U,V,"bindMatrix"),de.setOptional(U,V,"bindMatrixInverse");let be=V.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),de.setValue(U,"boneTexture",be.boneTexture,Wt))}V.isBatchedMesh&&(de.setOptional(U,V,"batchingTexture"),de.setValue(U,"batchingTexture",V._matricesTexture,Wt),de.setOptional(U,V,"batchingIdTexture"),de.setValue(U,"batchingIdTexture",V._indirectTexture,Wt),de.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&de.setValue(U,"batchingColorTexture",V._colorsTexture,Wt));let Si=X.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&P.update(V,X,je),(on||Ct.receiveShadow!==V.receiveShadow)&&(Ct.receiveShadow=V.receiveShadow,de.setValue(U,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Xe.envMapIntensity.value=F.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=r_()),on){if(de.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&zf(Xe,Cn),ft&&G.fog===!0&&ct.refreshFogUniforms(Xe,ft),ct.refreshMaterialUniforms(Xe,G,vt,Nt,w.state.transmissionRenderTarget[E.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let be=y,Be=0;for(let Di of w.state.lightProbeGridArray)Di.texture!==null&&(be.textures[Be]=Di.texture,be.min[Be]=Di.boundingBox.min,be.max[Be]=Di.boundingBox.max,be.resolution[Be]=Di.resolution,be.intensity[Be]=Di.intensity,Be++);for(let Di in be)be[Di].length=Be;Xe.probesSH.value=be.textures,Xe.probesMin.value=be.min,Xe.probesMax.value=be.max,Xe.probesResolution.value=be.resolution,Xe.probesIntensity.value=be.intensity}Os.upload(U,kh(Ct),Xe,Wt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Os.upload(U,kh(Ct),Xe,Wt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&de.setValue(U,"center",V.center),de.setValue(U,"modelViewMatrix",V.modelViewMatrix),de.setValue(U,"normalMatrix",V.normalMatrix),de.setValue(U,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let be=G.uniformsGroups;for(let Be=0,Di=be.length;Be<Di;Be++){let Hh=be[Be];_t.update(Hh,je),_t.bind(Hh,je)}}return je}function zf(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Hf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,F,X){let G=Bt.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Bt.get(E.texture).__webglTexture=F,Bt.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let X=Bt.get(E);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,X=0){j=E,W=F,z=X;let G=null,V=!1,ft=!1;if(E){let pt=Bt.get(E);if(pt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(U.FRAMEBUFFER,pt.__webglFramebuffer),at.copy(E.viewport),wt.copy(E.scissor),Xt=E.scissorTest,lt.viewport(at),lt.scissor(wt),lt.setScissorTest(Xt),q=-1;return}else if(pt.__webglFramebuffer===void 0)Wt.setupRenderTarget(E);else if(pt.__hasExternalTextures)Wt.rebindTextures(E,Bt.get(E.texture).__webglTexture,Bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Vt=E.depthTexture;if(pt.__boundDepthTexture!==Vt){if(Vt!==null&&Bt.has(Vt)&&(E.width!==Vt.image.width||E.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(ft=!0);let Ft=Bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[F])?G=Ft[F][X]:G=Ft[F],V=!0):E.samples>0&&Wt.useMultisampledRTT(E)===!1?G=Bt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?G=Ft[X]:G=Ft,at.copy(E.viewport),wt.copy(E.scissor),Xt=E.scissorTest}else at.copy(kt).multiplyScalar(vt).round(),wt.copy(ie).multiplyScalar(vt).round(),Xt=ue;if(X!==0&&(G=I),lt.bindFramebuffer(U.FRAMEBUFFER,G)&&lt.drawBuffers(E,G),lt.viewport(at),lt.scissor(wt),lt.setScissorTest(Xt),V){let pt=Bt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,pt.__webglTexture,X)}else if(ft){let pt=F;for(let St=0;St<E.textures.length;St++){let Ft=Bt.get(E.textures[St]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+St,Ft.__webglTexture,X,pt)}}else if(E!==null&&X!==0){let pt=Bt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pt.__webglTexture,X)}q=-1};function zh(E){let F=Bt.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=xe.textureFormatReadable(E.format),F.__typeReadable=xe.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,X,G,V,ft,Rt,pt=0){if(!(E&&E.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt]),Array.isArray(St)&&(St=St[0]),St){let Ft=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,St);try{let Vt=E.textures[pt],le=Vt.format,Pt=Vt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);let ae=zh(Vt);if(ae.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-G&&X>=0&&X<=E.height-V&&U.readPixels(F,X,G,V,rt.convert(le),rt.convert(Pt),ft)}finally{lt.bindFramebuffer(U.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,F,X,G,V,ft,Rt,pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt]),Array.isArray(St)&&(St=St[0]),St)if(F>=0&&F<=E.width-G&&X>=0&&X<=E.height-V){let Ft=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,St);let Vt=E.textures[pt],le=Vt.format,Pt=Vt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);let ae=zh(Vt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.bufferData(U.PIXEL_PACK_BUFFER,ft.byteLength,U.STREAM_READ),U.readPixels(F,X,G,V,rt.convert(le),rt.convert(Pt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(U.READ_FRAMEBUFFER,Ft);let ye=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ud(U,ye,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ft),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Re),U.deleteSync(ye),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,X=0){let G=Math.pow(2,-X),V=Math.floor(E.image.width*G),ft=Math.floor(E.image.height*G),Rt=F!==null?F.x:0,pt=F!==null?F.y:0;Wt.setTexture2D(E,0),lt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Rt,pt,V,ft),lt.unbindTexture()},this.copyTextureToTexture=function(E,F,X=null,G=null,V=0,ft=0){let Rt,pt,St,Ft,Vt,le,Pt,ae,Re,ye=E.isCompressedTexture?E.mipmaps[ft]:E.image;if(X!==null)Rt=X.max.x-X.min.x,pt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,Vt=X.min.y,le=X.isBox3?X.min.z:0;else{let de=Math.pow(2,-V);Rt=Math.floor(E.width*de),pt=Math.floor(E.height*de),E.isDataArrayTexture?St=ye.depth:E.isData3DTexture?St=Math.floor(ye.depth*de):St=1,Ft=0,Vt=0,le=0}G!==null?(Pt=G.x,ae=G.y,Re=G.z):(Pt=0,ae=0,Re=0);let ve=rt.convert(F.format),Je=rt.convert(F.type),Ct;F.isData3DTexture?(Wt.setTexture3D(F,0),Ct=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Wt.setTexture2DArray(F,0),Ct=U.TEXTURE_2D_ARRAY):(Wt.setTexture2D(F,0),Ct=U.TEXTURE_2D),lt.activeTexture(U.TEXTURE0),lt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),lt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),lt.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let ni=lt.getParameter(U.UNPACK_ROW_LENGTH),me=lt.getParameter(U.UNPACK_IMAGE_HEIGHT),Rn=lt.getParameter(U.UNPACK_SKIP_PIXELS),je=lt.getParameter(U.UNPACK_SKIP_ROWS),sa=lt.getParameter(U.UNPACK_SKIP_IMAGES);lt.pixelStorei(U.UNPACK_ROW_LENGTH,ye.width),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye.height),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),lt.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,le);let on=E.isDataArrayTexture||E.isData3DTexture,Cn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let de=Bt.get(E),Xe=Bt.get(F),Si=Bt.get(de.__renderTarget),be=Bt.get(Xe.__renderTarget);lt.bindFramebuffer(U.READ_FRAMEBUFFER,Si.__webglFramebuffer),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Be=0;Be<St;Be++)on&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(E).__webglTexture,V,le+Be),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.get(F).__webglTexture,ft,Re+Be)),U.blitFramebuffer(Ft,Vt,Ft+Rt,Vt+pt,Pt,ae,Pt+Rt,ae+pt,U.DEPTH_BUFFER_BIT,U.NEAREST);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Bt.has(E)){let de=Bt.get(E),Xe=Bt.get(F);lt.bindFramebuffer(U.READ_FRAMEBUFFER,O),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let Si=0;Si<St;Si++)on?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.__webglTexture,V,le+Si):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,V),Cn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.__webglTexture,ft,Re+Si):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,ft),V!==0?U.blitFramebuffer(Ft,Vt,Ft+Rt,Vt+pt,Pt,ae,Pt+Rt,ae+pt,U.COLOR_BUFFER_BIT,U.NEAREST):Cn?U.copyTexSubImage3D(Ct,ft,Pt,ae,Re+Si,Ft,Vt,Rt,pt):U.copyTexSubImage2D(Ct,ft,Pt,ae,Ft,Vt,Rt,pt);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Cn?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Ct,ft,Pt,ae,Re,Rt,pt,St,ve,Je,ye.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,ft,Pt,ae,Re,ye.width,ye.height,St,ve,ye.data):U.texSubImage3D(Ct,ft,Pt,ae,Re,Rt,pt,St,ve,Je,ye):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ft,Pt,ae,Rt,pt,ve,Je,ye.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ft,Pt,ae,ye.width,ye.height,ve,ye.data):U.texSubImage2D(U.TEXTURE_2D,ft,Pt,ae,Rt,pt,ve,Je,ye);lt.pixelStorei(U.UNPACK_ROW_LENGTH,ni),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,Rn),lt.pixelStorei(U.UNPACK_SKIP_ROWS,je),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,sa),ft===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Ct),lt.unbindTexture()},this.initRenderTarget=function(E){Bt.get(E).__webglFramebuffer===void 0&&Wt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Wt.setTextureCube(E,0):E.isData3DTexture?Wt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Wt.setTexture2DArray(E,0):Wt.setTexture2D(E,0),lt.unbindTexture()},this.resetState=function(){W=0,z=0,j=null,lt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}});var ii,pl,Qr=ra(()=>{ii=`
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+7.1; a*=.5; } return s; }
vec3 unit(vec3 v, vec3 other){ float l=dot(v,v); return l>1e-30?v*inversesqrt(l):other; }
float rimLight(vec3 n, vec3 v){ float k=1.-clamp(abs(dot(unit(n,vec3(0.,0.,1.)),unit(v,vec3(0.,0.,1.)))),0.,1.); return k*k*k; }
float luma(vec3 c){ return dot(c,vec3(.299,.587,.114)); }
`,pl=`
vec3 bumpWall(vec3 n, float h0, float hx, float hy, float k){
  vec3 t=viewMatrix[0].xyz, b=viewMatrix[1].xyz;
  return unit(n-(t*(hx-h0)+b*(hy-h0))*k,n);
}
`});var uf={};Vf(uf,{Lap:()=>ea,Puppet:()=>Qn,RIGS:()=>hf,figureGeometry:()=>xl,figureMaterial:()=>vl});function u_(s,t){let e=t/Math.max(s.width,s.height),i=Math.max(2,Math.round(s.width*e)),n=Math.max(2,Math.round(s.height*e)),r=document.createElement("canvas");r.width=i,r.height=n;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0,i,n);let o=a.getImageData(0,0,i,n).data,l=new Float32Array(i*n);for(let c=0;c<l.length;c++)l[c]=o[c*4+3]/255;return{w:i,h:n,a:l}}function d_({w:s,h:t,a:e},i){let n=new Float32Array(s*t),r=1e4;for(let h=0;h<n.length;h++)n[h]=e[h]>.5?r:0;let a=(h,u)=>u<0&&i?r:h<0||u<0||h>=s?0:u>=t?r:n[u*s+h];for(let h=0;h<t;h++)for(let u=0;u<s;u++)n[h*s+u]&&(n[h*s+u]=Math.min(n[h*s+u],a(u-1,h)+1,a(u,h-1)+1,a(u-1,h-1)+1.41,a(u+1,h-1)+1.41));for(let h=t-1;h>=0;h--)for(let u=s-1;u>=0;u--)n[h*s+u]&&(n[h*s+u]=Math.min(n[h*s+u],u+1<s?n[h*s+u+1]+1:1,h+1<t?n[(h+1)*s+u]+1:r,h+1<t&&u+1<s?n[(h+1)*s+u+1]+1.41:r,h+1<t&&u?n[(h+1)*s+u-1]+1.41:r));let o=0;for(let h of n)h<r&&h>o&&(o=h);let l=Math.min(o,Math.max(s,t)*.15),c=new Float32Array(s*t);for(let h=0;h<c.length;h++){let u=Math.min(1,n[h]/l);c[h]=Math.sqrt(1-(1-u)**2)*l/Math.max(s,t)}return cf(cf(c,s,t),s,t)}function cf(s,t,e){let i=new Float32Array(s.length);for(let n=0;n<e;n++)for(let r=0;r<t;r++){let a=0,o=0;for(let l=-1;l<2;l++)for(let c=-1;c<2;c++){let h=r+c,u=n+l;h>=0&&u>=0&&h<t&&u<e&&(a+=s[u*t+h],o++)}i[n*t+r]=a/o}return i}function xl(s,t,e=72,i=1,n=!1){let r=u_(s,e*2),a=d_(r,n),o=s.width/s.height,l=Math.round(o>=1?e:e*o),c=Math.round(o>=1?e/o:e),h=t?Object.keys(t):["hips"],u=new Int32Array((l+1)*(c+1)).fill(-1),d=[],p=[],m=[],v=[],f=[],g=(T,w,x)=>{let b=Math.min(r.w-1,Math.max(0,Math.round(w*r.w-.5))),C=Math.min(r.h-1,Math.max(0,Math.round(x*r.h-.5)));return T[C*r.w+b]},_=(T,w)=>{for(let[x,b]of[[0,0],[.5,.5],[-.5,.5],[.5,-.5],[-.5,-.5]])if(g(r.a,T+x/l,w+b/c)>.15)return!0;return!1},S=(T,w)=>{let x=w*(l+1)+T;if(u[x]>=0)return u[x];let b=T/l,C=w/c;u[x]=d.length/3,d.push((b-.5)*o,1-C,g(a,b,C)*i*(o>=1?o:1)),p.push(b,1-C);let R=h.map((D,I)=>{if(!t)return[1,I];let O=t[D],B=h_(b,C,O.a,O.b,o)/O.r;return O.top&&C<O.a[1]-.02&&(B*=.62),O.top&&C>O.a[1]+.04&&(B+=1),[Math.exp(-B*B*2.2)+1e-6,I]}).sort((D,I)=>I[0]-D[0]).slice(0,4),L=R.reduce((D,I)=>D+I[0],0);for(let D=0;D<4;D++)m.push(R[D]?.[1]??0),v.push((R[D]?.[0]??0)/L);return u[x]};for(let T=0;T<c;T++)for(let w=0;w<l;w++)if(_((w+.5)/l,(T+.5)/c)){let x=S(w,T),b=S(w+1,T),C=S(w,T+1),R=S(w+1,T+1);f.push(x,C,b,b,C,R)}let y=new Ce;return y.setAttribute("position",new te(d,3)),y.setAttribute("uv",new te(p,2)),y.setAttribute("skinIndex",new kn(m,4)),y.setAttribute("skinWeight",new te(v,4)),y.setIndex(f),y.computeVertexNormals(),y}function vl(s,t,e){let i=new he({map:s,roughness:.55,metalness:0,alphaTest:.42,side:Ee,envMapIntensity:.5});return i.alphaToCoverage=!0,i.uniforms={tTalk:{value:e||s},uBox:{value:new Kt(...t?.box??[0,0,1,1])},uEyes:{value:Array.from({length:4},(n,r)=>new et(...t?.eyes?.[r]??[-9,-9]))},uMouths:{value:[0,1].map(n=>new et(...t?.mouth?.[n]??[-9,-9]))},uR:{value:t?.r??.05},uAsp:{value:t?t.w/t.h:1},uBlink:{value:0},uTalk:{value:new et},uPaint:{value:0},uFadeP:{value:1},uRim:{value:new It(.95,.55,.75)}},i.onBeforeCompile=n=>{Object.assign(n.uniforms,i.uniforms),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D tTalk; uniform vec4 uBox; uniform vec2 uEyes[4],uMouths[2],uTalk; uniform float uR,uAsp,uBlink,uPaint,uFadeP; uniform vec3 uRim; ${ii}
      float gLift;`).replace("#include <map_fragment>",`
        vec2 fuv=vMapUv; vec4 tex=texture2D(map,fuv); vec2 p=vec2(fuv.x,1.-fuv.y);
        ${e?`vec2 q=(p-uBox.xy)/(uBox.zw-uBox.xy); vec2 gx=dFdx(vec2(q.x,1.-q.y)),gy=dFdy(vec2(q.x,1.-q.y));
        if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){
          for(int i=0;i<4;i++){ vec2 d=(p-uEyes[i])*vec2(uAsp,1.); float r=uR*.78; float m=1.-smoothstep(.72,1.,length(d/vec2(r,r*.82)));
            float lid=smoothstep(-.12,.12,uBlink*1.3-.15-(d.y/r+.55)); tex.rgb=mix(tex.rgb,textureGrad(tTalk,vec2(q.x,1.-q.y),gx,gy).rgb,m*lid); }
          for(int i=0;i<2;i++){ float o=i==0?uTalk.x:uTalk.y; vec2 d=(p-uMouths[i])*vec2(uAsp,1.); float r=uR*1.15; float m=1.-smoothstep(.66,1.,length(d/vec2(r,r*1.0)));
            float sq=mix(2.2,1.,smoothstep(0.,1.,o)); vec2 pp=vec2(p.x,uMouths[i].y+(p.y-uMouths[i].y)*sq); vec2 qq=(pp-uBox.xy)/(uBox.zw-uBox.xy);
            tex.rgb=mix(tex.rgb,textureGrad(tTalk,vec2(qq.x,1.-qq.y),gx,gy).rgb,m*smoothstep(.06,.3,o)); }
        }`:""}
        if(!gl_FrontFacing) tex.rgb=vec3(.52,.44,.33)*(.8+.3*h21(floor(fuv*vec2(420.)))); 
        diffuseColor*=tex; diffuseColor.a*=uFadeP>=1.?1.:step(h21(gl_FragCoord.xy),uFadeP);`).replace("#include <normal_fragment_maps>",`{ vec2 e=vec2(.0016); float k=luma(texture2D(map,vMapUv).rgb);
        float hx=luma(texture2D(map,vMapUv+vec2(e.x,0.)).rgb)-k,hy=luma(texture2D(map,vMapUv+vec2(0.,e.y)).rgb)-k; normal=unit(normal-vec3(hx,hy,0.)*1.5*faceDirection,normal); }`).replace("#include <emissivemap_fragment>",`{ float fr=rimLight(normal,vViewPosition);
        totalEmissiveRadiance+=diffuseColor.rgb*(.09+uPaint*.17)+uRim*fr*.13*(1.-uPaint); }`)},i}var wn,En,Ws,hf,h_,jn,f_,ea,Qn,_l=ra(()=>{Jn();Qr();wn=(s,t)=>({...s,...t}),En=(s,t,e=.075)=>{let i={};for(let[n,r]of[["L",s],["R",t]])i["up"+n]={a:r[0],b:r[1],p:"chest",r:e*1.25},i["fore"+n]={a:r[1],b:r[2],p:"up"+n,r:e},i["hand"+n]={a:r[2],b:r[3],p:"fore"+n,r:e*.95};return i},Ws=(s,t,e=.2,i=[.5,.75])=>({hips:{a:[.5,1],b:i,p:null,r:e*1.2},chest:{a:i,b:s,p:"hips",r:e},head:{a:s,b:t,p:"chest",r:.17,top:1}}),hf={duchess:wn({...Ws([.5,.42],[.49,.15]),plume:{a:[.42,.17],b:[.22,.08],p:"head",r:.11}},En([[.28,.54],[.17,.78],[.165,.6],[.07,.53]],[[.7,.54],[.8,.78],[.82,.62],[.93,.53]],.085)),maid:wn(Ws([.5,.33],[.5,.12],.19),En([[.27,.42],[.17,.7],[.13,.51],[.06,.43]],[[.7,.42],[.8,.7],[.86,.51],[.94,.43]])),astronomer:wn(Ws([.51,.37],[.51,.13],.2),En([[.27,.5],[.13,.84],[.14,.6],[.09,.46]],[[.73,.5],[.83,.84],[.84,.6],[.9,.46]],.09)),poet:wn(Ws([.5,.35],[.47,.14],.2),En([[.21,.47],[.12,.82],[.12,.68],[.06,.59]],[[.72,.47],[.82,.82],[.84,.71],[.93,.62]])),augusta:wn(Ws([.5,.4],[.49,.16],.19),En([[.25,.52],[.17,.81],[.14,.6],[.07,.52]],[[.72,.52],[.8,.81],[.84,.65],[.92,.57]])),founder:wn(Ws([.5,.27],[.5,.1],.24),En([[.28,.42],[.13,.65],[.12,.51],[.06,.43]],[[.72,.42],[.87,.65],[.88,.5],[.94,.42]])),sisters:wn({hips:{a:[.5,1],b:[.5,.75],p:null,r:.3},chest:{a:[.5,.75],b:[.5,.5],p:"hips",r:.3},head:{a:[.37,.39],b:[.36,.13],p:"chest",r:.13,top:1},head2:{a:[.65,.39],b:[.63,.13],p:"chest",r:.13,top:1}},En([[.17,.55],[.06,.8],[.09,.5],[.04,.38]],[[.84,.55],[.94,.8],[.905,.5],[.95,.38]],.05)),lobster:wn({hips:{a:[.5,.62],b:[.5,.5],p:null,r:.17},chest:{a:[.5,.5],b:[.5,.28],p:"hips",r:.16},head:{a:[.5,.27],b:[.5,.06],p:"chest",r:.12,top:1},tail:{a:[.5,.64],b:[.5,.8],p:"hips",r:.14},fan:{a:[.5,.82],b:[.5,.95],p:"tail",r:.16}},En([[.38,.37],[.24,.37],[.2,.31],[.1,.18]],[[.62,.37],[.76,.37],[.8,.31],[.9,.18]],.1)),putto:{hips:{a:[.62,.66],b:[.5,.55],p:null,r:.17},chest:{a:[.5,.55],b:[.38,.42],p:"hips",r:.14},head:{a:[.41,.37],b:[.38,.2],p:"chest",r:.11},upL:{a:[.33,.47],b:[.24,.5],p:"chest",r:.06},foreL:{a:[.24,.5],b:[.15,.47],p:"upL",r:.05},handL:{a:[.15,.46],b:[.1,.3],p:"foreL",r:.12},upR:{a:[.55,.4],b:[.66,.4],p:"chest",r:.06},foreR:{a:[.66,.4],b:[.76,.39],p:"upR",r:.05},handR:{a:[.76,.38],b:[.84,.34],p:"foreR",r:.05},wingL:{a:[.32,.34],b:[.33,.05],p:"chest",r:.075},wingR:{a:[.55,.32],b:[.72,.08],p:"chest",r:.1},legs:{a:[.72,.72],b:[.94,.82],p:"hips",r:.12},sash:{a:[.7,.52],b:[.94,.5],p:"hips",r:.07}},cat:{hips:{a:[.45,.92],b:[.45,.7],p:null,r:.24},chest:{a:[.45,.66],b:[.45,.36],p:"hips",r:.17},head:{a:[.5,.29],b:[.46,.1],p:"chest",r:.16,top:1},upL:{a:[.31,.42],b:[.14,.3],p:"chest",r:.075},foreL:{a:[.14,.3],b:[.09,.2],p:"upL",r:.06},handL:{a:[.09,.2],b:[.07,.11],p:"foreL",r:.06},tail:{a:[.72,.84],b:[.88,.72],p:"hips",r:.09},tail2:{a:[.92,.62],b:[.94,.48],p:"tail",r:.09},tail3:{a:[.92,.42],b:[.8,.37],p:"tail2",r:.1}},lap:{hips:{a:[.5,0],b:[.5,.32],p:null,r:.42},legL:{a:[.32,.42],b:[.32,.98],p:"hips",r:.22},legR:{a:[.68,.42],b:[.68,.98],p:"hips",r:.22}},forearm:{hips:{a:[.74,1],b:[.62,.72],p:null,r:.3},foreR:{a:[.58,.66],b:[.44,.42],p:"hips",r:.2},handR:{a:[.38,.35],b:[.2,.08],p:"foreR",r:.2}},arm:{hips:{a:[.95,.8],b:[.72,.7],p:null,r:.16},foreR:{a:[.72,.68],b:[.38,.44],p:"hips",r:.13},handR:{a:[.34,.4],b:[.04,.17],p:"foreR",r:.16}}},h_=(s,t,e,i,n)=>{let r=(i[0]-e[0])*n,a=i[1]-e[1],o=(s-e[0])*n,l=t-e[1],c=Math.max(0,Math.min(1,(o*r+l*a)/(r*r+a*a||1)));return Math.hypot(o-c*r,l-c*a)};jn=class{constructor(t=60,e=.55){this.x=0,this.v=0,this.t=0,this.k=t,this.c=e*2*Math.sqrt(t)}step(t){return this.v+=(this.k*(this.t-this.x)-this.c*this.v)*t,this.x+=this.v*t,this.x}},f_=(s,t,e)=>Math.atan2(-(t[1]-s[1]),(t[0]-s[0])*e),ea=class{constructor(t,e,[i,n,r,a],o,l){this.h=i,this.w=i*r,this.up=a,this.stand=o;let c=this.p=new Qn("lap",t,e,null,null,l);this.root=c.root;let h=c.geo.attributes.position;this.fwd=o?0:.2/i;let u=d=>this.fwd*Math.min(1,d/.4)**1.5;for(let d=0;d<h.count;d++){let p=1-h.getY(d);h.setZ(d,h.getZ(d)*.8+u(p))}c.geo.computeVertexNormals();for(let d of["legL","legR"])c.bones[d].position.z=this.fwd;c.root.updateMatrixWorld(!0),c.mesh.skeleton.calculateInverses(),this.root.position.set(n,a-i,o?.02:.05),this.out=1,this.kick=[new jn(26,.22),new jn(24,.2)],this.time=Math.random()*9}update(t,e=0,i=1){this.time+=t;let n=this.time,r=this.p.bones;this.out+=(i-this.out)*Math.min(1,t*9),this.root.visible=this.out>.04,this.root.scale.set(this.w*(.7+.3*this.out),this.h*this.out,this.h),this.root.position.y=this.up-this.h*this.out,this.stand?r.hips.rotation.z=Math.sin(n*.9)*.012:["legL","legR"].forEach((a,o)=>{let l=this.kick[o],c=Math.sin(n*(1.15+o*.13)+o*1.9);l.t=c*.055+e*.5+(Math.sin(n*.37+o*3)>.82?Math.sin(n*7)*.1:0),r[a].rotation.z=l.step(t),r[a].rotation.x=-.05+.1*Math.sin(n*1.3+o*2.2)}),r.hips.scale.x=1+.012*Math.sin(n*1.7)}},Qn=class{constructor(t,e,i,n,r,a=72){this.name=t,this.rig=hf[t],this.asp=e.width/e.height,this.geo=xl(e,this.rig,a,1,t==="lap"),this.mat=vl(i,n,r),this.bones={};let o=[];for(let[l,c]of Object.entries(this.rig)){let h=new Es;h.name=l,this.bones[l]=h,o.push(h),h.userData.at=new N((c.a[0]-.5)*this.asp,1-c.a[1],0)}for(let[l,c]of Object.entries(this.rig)){let h=this.bones[l],u=c.p?this.bones[c.p]:null;h.position.copy(h.userData.at),u&&(h.position.sub(u.userData.at),u.add(h)),h.userData.rest=h.position.clone(),h.userData.angle=f_(c.a,c.b,this.asp),h.userData.len=Math.hypot((c.b[0]-c.a[0])*this.asp,c.b[1]-c.a[1])}this.mesh=new mr(this.geo,this.mat),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.root=new _e,this.root.add(this.mesh);for(let l of o)l.parent||this.mesh.add(l);this.root.updateMatrixWorld(!0),this.mesh.bind(new gr(o)),this.mesh.normalizeSkinWeights(),this.sp={},this.time=Math.random()*20,this.blink=0,this.nextBlink=1+Math.random()*3,this.mouth=[0,0],this.look=new et,this.flat=1,this.mood=0,this.reach={},this.hop=new jn(90,.38),this.puff=new jn(50,.4),this.puff.x=this.puff.t=1}s(t,e,i,n=55,r=.5){let a=this.sp[t]??=new jn(n,r);return a.t=e,a.step(i)}arm(t,e,i,n,r=1){let a=this.bones["up"+t],o=this.bones["fore"+t],l=this.bones["hand"+t];if(!a||!o)return;let c=a.userData.at,h=Math.max(.02,o.userData.at.distanceTo(c)),u=Math.max(.02,l.userData.at.distanceTo(o.userData.at)),d=e-c.x,p=i-c.y,m=Math.min(h+u-.004,Math.max(Math.abs(h-u)+.01,Math.hypot(d,p))),v=Math.atan2(p,d),f=Math.acos(Math.max(-1,Math.min(1,(h*h+m*m-u*u)/(2*h*m)))),g=Math.acos(Math.max(-1,Math.min(1,(h*h+u*u-m*m)/(2*h*u)))),_=Math.atan2(o.userData.at.y-c.y,o.userData.at.x-c.x),S=Math.atan2(l.userData.at.y-o.userData.at.y,l.userData.at.x-o.userData.at.x),y=x=>Math.atan2(Math.sin(x),Math.cos(x)),T=y(v+r*f-_),w=y(v+r*f-r*(Math.PI-g)-S-T);a.rotation.z=this.s("u"+t,T,n,90,.6),o.rotation.z=this.s("f"+t,w,n,90,.6),this.reach.wrist!==void 0&&(l.rotation.z=this.s("h"+t,y(this.reach.wrist-l.userData.angle-a.rotation.z-o.rotation.z),n,90,.6))}handWorld(t,e){let i=this.bones["hand"+t],n=this.rig["hand"+t];return e.set((n.b[0]-n.a[0])*this.asp*.75,-(n.b[1]-n.a[1])*.75,.05),i.localToWorld(e)}update(t,e={}){t=Math.min(t,.033),this.time+=t;let i=this.time,n=this.bones;(this.nextBlink-=t)<0&&(this.nextBlink=Math.random()<.2?.22:1.6+Math.random()*3.6,this.blinkT=.19),this.blinkT=Math.max(0,(this.blinkT??0)-t),this.mat.uniforms.uBlink.value=e.asleep?1:Math.sin(Math.min(1,this.blinkT/.19)*Math.PI);let r=e.talk??0;this.mouth[0]+=(r-this.mouth[0])*Math.min(1,t*26),this.mouth[1]+=((e.talk2??0)-this.mouth[1])*Math.min(1,t*26),this.mat.uniforms.uTalk.value.set(this.mouth[0],this.mouth[1]);let a=e.asleep?.25:1,o=Math.sin(i*1.7)*a;n.chest&&(n.chest.scale.set(1+o*.008,1+o*.012,1+o*.02),n.chest.rotation.z=this.s("cz",(e.lean??0)*.35+Math.sin(i*.73)*.018*a,t),n.chest.rotation.y=this.s("cy",(e.yaw??0)*.4,t,30)),n.hips&&(n.hips.rotation.z=this.s("hz",(e.lean??0)*.4,t));let l=r*.07*Math.sin(i*11);for(let h of["head","head2"])if(n[h]){let u=h==="head"?1:-1,d=h==="head"?0:2;n[h].rotation.y=this.s(h+"y",(e.yaw??0)+Math.sin(i*.5+d)*.1*a,t,38,.45),n[h].rotation.x=this.s(h+"x",-(e.pitch??0)+l*u,t,38,.45),n[h].rotation.z=this.s(h+"z",(e.tilt??0)+Math.sin(i*.61+d)*.035*a+l*.4,t,30,.35)}if(n.plume&&(n.plume.rotation.z=this.s("pl",-n.head.rotation.z*.8-n.head.rotation.y*.35+Math.sin(i*1.4)*.05,t,34,.16),n.plume.rotation.x=this.s("px",-n.head.rotation.x*.9+Math.sin(i*1.1)*.04,t,30,.18)),n.tail&&(n.tail.rotation.z=Math.sin(i*1.9)*.1+(e.wag??0)*Math.sin(i*9)*.2),n.tail2&&(n.tail2.rotation.z=Math.sin(i*1.9-.9)*.16),n.tail3&&(n.tail3.rotation.z=Math.sin(i*1.9-1.8)*.26),n.fan&&(n.fan.rotation.z=Math.sin(i*2.6)*.12),n.wingL){let h=Math.sin(i*13)*.3;n.wingL.rotation.y=.5+h,n.wingR.rotation.y=-.5-h,n.wingL.rotation.z=h*.5,n.wingR.rotation.z=-h*.5,n.legs.rotation.z=Math.sin(i*5)*.1,n.sash.rotation.z=Math.sin(i*4)*.13,n.handL.rotation.z=Math.sin(i*6.5)*.38}for(let h of["L","R"]){let u=e["reach"+h];if(u)this.arm(h,u[0],u[1],t,h==="L"?e.bend??1:-(e.bend??1));else if(n["up"+h]){let d=h==="L"?1:-1,p=r*Math.sin(i*5.1+d)*.22+(e.gesture??0)*d;n["up"+h].rotation.z=this.s("u"+h,Math.sin(i*.8+d)*.03*a+p*.5,t),n["fore"+h].rotation.z=this.s("f"+h,Math.sin(i*.9+d*2)*.04*a+p,t),n["hand"+h]&&!n.wingL&&(n["hand"+h].rotation.z=this.s("h"+h,p*1.2,t,40,.3))}}let c=this.puff.step(t);this.mesh.scale.set(1/Math.sqrt(Math.max(.3,c)),c,Math.max(.001,this.flat)),this.mat.uniforms.uPaint.value=1-Math.min(1,this.flat)}}});var aa={Event:{kind:[0,1,1],x:[1,1,1],y:[2,1,1],value:[3,1,1]},Portrait:{awake:[0,1,1],post:[1,1,1],x:[2,1,1],y:[3,1,1],tx:[4,1,1],ty:[5,1,1],timer:[6,1,1],phase:[7,1,1],busy:[8,1,1],canvas:[9,1,1],sweep:[10,1,1],speed:[11,1,1]},Troop:{x:[0,1,1],y:[1,1,1],life:[2,1,1],lane:[3,1,1]},Patch:{state:[0,1,1],angle:[1,1,1],from:[2,1,1],to:[3,1,1],front:[4,1,1],tab_x:[5,1,1],tab_y:[6,1,1],light:[7,1,1],tension:[8,1,1],run:[9,1,1],half:[10,1,1]},Mote:{x:[0,1,1],y:[1,1,1],dx:[2,1,1],dy:[3,1,1],life:[4,1,1],kind:[5,1,1]},Game:{version:[0,1,1],lustre:[1,1,1],night_lustre:[2,1,1],total_lustre:[3,1,1],pages:[4,1,1],total_pages:[5,1,1],nights:[6,1,1],act:[7,1,1],canvas:[8,1,1],furthest:[9,1,1],school:[10,1,1],played:[11,1,1],ended:[12,1,1],turn_seen:[13,1,1],rule:[14,1,1],medals:[15,8,1],ranks:[23,104,1],last_ranks:[127,104,1],done:[231,19,1],found:[250,19,1],choice:[269,19,1],dust:[288,19,1],staff:[307,10,12],solvent:[427,1,1],mix:[428,1,1],stat_strokes:[429,1,1],stat_sweet:[430,1,1],stat_peel:[431,1,1],stat_react:[432,1,1],stat_hand:[433,1,1],stat_house:[434,1,1],width:[435,1,1],height:[436,1,1],total_dirt:[437,1,1],left:[438,1,1],face_total:[439,1,1],face_left:[440,1,1],woke:[441,1,1],finish:[442,1,1],gilt:[443,1,1],patches:[444,6,11],foe_hits:[510,1,1],canvas_time:[511,1,1],soak:[512,1,1],save_mark:[513,1,1],in_x:[514,1,1],in_y:[515,1,1],in_down:[516,1,1],in_roll:[517,1,1],in_lens:[518,1,1],in_lamp:[519,1,1],in_rake:[520,1,1],in_retouch:[521,1,1],in_assist:[522,1,1],x:[523,1,1],y:[524,1,1],vx:[525,1,1],vy:[526,1,1],down:[527,1,1],load:[528,1,1],side:[529,1,1],fresh:[530,1,1],roll_lock:[531,1,1],streak:[532,1,1],align:[533,1,1],radius:[534,1,1],press:[535,1,1],glide:[536,1,1],grain:[537,1,1],zig:[538,1,1],zig_x:[539,1,1],zig_y:[540,1,1],rub_rate:[541,1,1],lift_hand:[542,1,1],lift_react:[543,1,1],lift_house:[544,1,1],top_layer:[545,1,1],wrong:[546,1,1],pigment:[547,1,1],pulling:[548,1,1],lamp:[549,1,1],lens_r:[550,1,1],skid:[551,1,1],spot_x:[552,1,1],spot_y:[553,1,1],spot_r:[554,1,1],spot_time:[555,1,1],applause:[556,1,1],stars_on:[557,1,1],star_x:[558,5,1],star_y:[563,5,1],star_hit:[568,5,1],troops:[573,40,4],motes:[733,32,6],trail_x:[925,64,1],trail_y:[989,64,1],trail_down:[1053,64,1],trail_at:[1117,1,1],foe_x:[1118,1,1],foe_y:[1119,1,1],foe_on:[1120,1,1],foe_timer:[1121,1,1],giant_x:[1122,1,1],giant_y:[1123,1,1],giant_on:[1124,1,1],giant_t:[1125,1,1],meet:[1126,1,1],fox_x:[1127,1,1],fox_y:[1128,1,1],fox_on:[1129,1,1],fox_timer:[1130,1,1],drip:[1131,1,1],party:[1132,1,1],react_live:[1133,1,1],sweep_row:[1134,1,1],tick:[1135,1,1],clock:[1136,1,1],rounds_rate:[1137,1,1],rows:[1138,64,1],events:[1202,48,4],event_count:[1394,1,1]}},oa=1395,bt={C_DUCHESS:0,C_LOBSTER:1,C_ESTUARY:2,C_CHERUB:3,C_BATTLE:4,C_MAID:5,C_FROST:6,C_ASTRONOMER:7,C_CAT:8,C_REGENTS:9,C_FLOWERS:10,C_BISHOP:11,C_LIGHTHOUSE:12,C_HUNT:13,C_ROOM:14,C_GARDEN:15,C_OPENING:16,C_FOUNDER:17,C_SKY:18,SOAK_MOST:40,P_DUCHESS:0,P_LOBSTER:1,P_CHERUB:2,P_SOLDIERS:3,P_MAID:4,P_ASTRONOMER:5,P_CAT:6,P_SISTERS:7,P_POET:8,P_AUGUSTA:9,RULE_HANDS:1,RULE_TINY:2,RULE_DARK:3,RULE_EMPTY:4,RULE_SOOT:5,RULE_SPIT:6,RULE_FOUNDER:7,RULE_MIRROR:8,PACK_W:128,PACK_BYTES:131072,DT:.016666666666666666,PI:3.141592653589793,STRIDE:512,PLANE:1048576,CELL_BYTES:2097152,GUIDE_BYTES:1048576,CANVASES:19,PORTRAITS:10,UPGRADES:104,TROOPS:40,EVENTS:48,PATCHES:6,CAP:1e15,SOOT:0,NICOTINE:1,VARNISH:2,OVERPAINT:3,WET:0,BLOOM:1,REACT:2,LOSS:3,EV_ROLL:1,EV_SWEET:2,EV_WAKE:3,EV_DONE:4,EV_FOUND:5,EV_PEEL_START:6,EV_TEAR:7,EV_PEELED:8,EV_LOOP:9,EV_PRESS:10,EV_POP:11,EV_SPOT:12,EV_STAR:13,EV_GILT:14,EV_POUNCE:15,EV_BLOOM:16,EV_BUY:17,EV_MIDNIGHT:18,EV_AUGUSTA:19,EV_CHOICE:20,EV_FOE:21,EV_FOE_HIT:22,EV_MEET:23,EV_FLING:24,EV_TURN:25,EV_END:26,EV_FOX:27,EV_QUARREL:28,EV_LIFT:29,REGION_AUGUSTA:6,REGION_LOSS:8,BY_HAND:0,BY_REACTION:1,BY_HOUSE:2,BUD:0,WRIST:1,COTTON:2,EYE:3,FLICK:4,GRAIN:5,STREAK:6,GLIDE:7,FEATHER:8,CRACK:9,LOOP:10,PRESS:11,TWIN:12,WAD:13,SWEET:14,FORGIVE:15,PALETTE:16,NAILS:17,SOUVENIR:18,VIRTUOSO:19,ECHO:20,FLOURISH:21,BOTH:22,ENCORE:23,MASTER:24,LASTPASS:25,SPIT:26,AMMONIA:27,SPIRITS:28,GEL:29,TRAY:30,SOAK:31,FUME:32,GLASS:33,FIZZ:34,WEEP:35,CREEP:36,POULTICE:37,SMOULDER:38,CATALYST:39,PIPETTE:40,SPREAD:41,CHAIN:42,DRIP:43,THIRD:44,COLDBATH:45,HOTPLATE:46,VAPOUR:47,ELIXIR:48,FLOOD:49,BISCUITS:50,STOOL:51,LODGING:52,LORGNETTE:53,GILT:54,LUNGS:55,COMPANY:56,LADDERS:57,LINEN:58,ORRERY:59,PAWS:60,GOSSIP:61,SPITE:62,TRUCE:63,PATROL:64,OPENHOUSE:65,FAVOURITE:66,PARTY:67,HEIRLOOM:68,MIMIC:69,TWOPLACES:70,CHAPERONE:71,N_LIFT:72,N_PAY:73,N_BAG:74,N_LIST:75,N_ROLL:76,N_SPARE:77,N_BELL:78,N_WINDOW:79,N_FIND:80,N_FINISH:81,N_CLAP:82,N_TWOSCHOOLS:83,N_LENS:84,N_FIRST:85,K_FLOWERS:86,K_ALCHEMIST:87,K_BISHOP:88,K_SISTERS:89,K_HUNT:90,K_POET:91,COUNT:92},si=[{id:0,key:"BUD",name:"Bigger Bud",text:"The swab is 12% wider with each rank.",board:0,act:0,deep:0,max:8,rival:-1,needs:-1},{id:1,key:"WRIST",name:"Firm Wrist",text:"Every stroke lifts 35% more.",board:0,act:0,deep:0,max:30,rival:-1,needs:-1},{id:2,key:"COTTON",name:"Long-Staple Cotton",text:"The swab holds 35% more grime before it needs rolling.",board:0,act:0,deep:0,max:8,rival:-1,needs:-1},{id:3,key:"EYE",name:"Practised Eye",text:"All work earns 35% more lustre, whoever does it.",board:0,act:0,deep:0,max:30,rival:-1,needs:-1},{id:4,key:"FLICK",name:"Loose Wrist",text:"A flick flings the old grime off as droplets, and each one cleans where it lands.",board:0,act:0,deep:0,max:3,rival:-1,needs:-1},{id:5,key:"GRAIN",name:"With the Grain",text:"Strokes that follow the brushwork lift up to 2.2 times as much, instead of 1.6.",board:0,act:0,deep:0,max:1,rival:-1,needs:-1},{id:6,key:"STREAK",name:"Unbroken Line",text:"An unbroken stroke builds to triple lustre instead of double.",board:0,act:0,deep:0,max:1,rival:-1,needs:-1},{id:7,key:"GLIDE",name:"Follow-Through",text:"The swab glides on after you lift it, still cleaning.",board:0,act:0,deep:0,max:1,rival:-1,needs:-1},{id:8,key:"FEATHER",name:"Feather Edge",text:"A soft halo half as wide again cleans around the bud.",board:0,act:1,deep:0,max:1,rival:-1,needs:-1},{id:9,key:"CRACK",name:"Crackle Runner",text:"Clean lines run away from the swab along the cracks.",board:0,act:1,deep:0,max:3,rival:-1,needs:-1},{id:10,key:"LOOP",name:"Ring-Fence",text:"Draw a closed loop and everything inside it loosens at once.",board:0,act:0,deep:0,max:3,rival:-1,needs:-1},{id:11,key:"PRESS",name:"Held Breath",text:"Hold still to build pressure, then move to let it out in a wide ring.",board:0,act:1,deep:0,max:1,rival:-1,needs:-1},{id:12,key:"TWIN",name:"Double-Ended Swab",text:"A second bud works half a turn behind the first. Rules out the Broad Wad.",board:0,act:1,deep:0,max:1,rival:13,needs:-1},{id:13,key:"WAD",name:"Broad Wad",text:"The swab becomes a wide cotton wad, 60% broader and slower to roll. Rules out the Double-Ended Swab.",board:0,act:1,deep:0,max:1,rival:12,needs:-1},{id:14,key:"SWEET",name:"Fresh Side",text:"Roll in the gold band and the fresh side lifts 2.5 times as much for three seconds.",board:0,act:0,deep:0,max:1,rival:-1,needs:-1},{id:15,key:"FORGIVE",name:"Light Touch",text:"Strong solvent no longer hazes bare paint.",board:0,act:1,deep:0,max:1,rival:-1,needs:-1},{id:16,key:"PALETTE",name:"Loaded Brush",text:"A dip of colour lasts twice as long when retouching.",board:0,act:2,deep:0,max:1,rival:-1,needs:-1},{id:17,key:"NAILS",name:"Long Fingernails",text:"Overpaint stands 60% more pull before it tears.",board:0,act:1,deep:0,max:1,rival:-1,needs:-1},{id:18,key:"SOUVENIR",name:"Souvenir Roll",text:"A film peeled in one pull rolls down the canvas and cleans a road.",board:0,act:1,deep:0,max:1,rival:-1,needs:-1},{id:19,key:"VIRTUOSO",name:"Virtuoso",text:"At full streak your stroke stays wet and goes on cleaning for three seconds.",board:0,act:1,deep:1,max:1,rival:-1,needs:-1},{id:20,key:"ECHO",name:"Echo Stroke",text:"Each stroke repeats itself alongside, one swab over and a beat late.",board:0,act:1,deep:1,max:3,rival:-1,needs:-1},{id:21,key:"FLOURISH",name:"Flourish",text:"Each change of direction along the brushwork adds 15% lift, up to double.",board:0,act:1,deep:1,max:1,rival:-1,needs:-1},{id:22,key:"BOTH",name:"Both Hands",text:"A second swab mirrors yours on the other half of the canvas.",board:0,act:2,deep:1,max:1,rival:-1,needs:-1},{id:23,key:"ENCORE",name:"Encore",text:"Rolling never breaks a streak, and a gold roll rings out as a cleaning burst.",board:0,act:1,deep:1,max:1,rival:-1,needs:-1},{id:24,key:"MASTER",name:"Master's Hand",text:"All handwork lifts and earns 50% more.",board:0,act:1,deep:1,max:15,rival:-1,needs:-1},{id:25,key:"LASTPASS",name:"One Clean Pass",text:"At 88% clean, one stroke right across finishes the canvas.",board:0,act:2,deep:1,max:1,rival:-1,needs:-1},{id:26,key:"SPIT",name:"Better Tea",text:"Your spit is a conservation solvent. All bottles lift 35% more, in portraits' hands 22%.",board:1,act:0,deep:0,max:30,rival:-1,needs:-1},{id:27,key:"AMMONIA",name:"Ammonia",text:"The second bottle. It cuts nicotine.",board:1,act:0,deep:0,max:1,rival:-1,needs:-1},{id:28,key:"SPIRITS",name:"White Spirits",text:"The third bottle. It cuts yellow varnish. Too strong for bare paint.",board:1,act:0,deep:0,max:1,rival:-1,needs:-1},{id:29,key:"GEL",name:"Vane's Gel",text:"The fourth bottle, in handwriting nobody recognises. It softens overpaint.",board:1,act:1,deep:0,max:1,rival:-1,needs:-1},{id:30,key:"TRAY",name:"Smart Tray",text:"The right bottle hands itself to you.",board:1,act:0,deep:0,max:1,rival:-1,needs:-1},{id:31,key:"SOAK",name:"Soaking",text:"Wet grime goes on loosening by itself.",board:1,act:0,deep:0,max:6,rival:-1,needs:-1},{id:32,key:"FUME",name:"Fume Hood",text:"Solvent stays wet 40% longer.",board:1,act:0,deep:0,max:6,rival:-1,needs:-1},{id:33,key:"GLASS",name:"Mixing Glass",text:"Pour two bottles together. Comes with Suds, which spread through soot.",board:1,act:0,deep:0,max:1,rival:-1,needs:-1},{id:34,key:"FIZZ",name:"Recipe: Fizz",text:"Ammonia and spirits. It stays put and pops in wide clean rings.",board:1,act:0,deep:0,max:1,rival:-1,needs:33},{id:35,key:"WEEP",name:"Recipe: Weep",text:"Spit and spirits. It runs down the picture, taking the varnish with it.",board:1,act:1,deep:0,max:1,rival:-1,needs:33},{id:36,key:"CREEP",name:"Recipe: Creep",text:"Spirits and gel. It hunts along the cracks and under old paint.",board:1,act:1,deep:0,max:1,rival:-1,needs:33},{id:37,key:"POULTICE",name:"Recipe: Poultice",text:"Spit and gel. It sits where you leave it and eats through anything.",board:1,act:1,deep:0,max:1,rival:-1,needs:33},{id:38,key:"SMOULDER",name:"Recipe: Smoulder",text:"Ammonia and gel. A slow fire that feeds on soot and grows as it goes.",board:1,act:1,deep:0,max:1,rival:-1,needs:33},{id:39,key:"CATALYST",name:"Catalyst",text:"Reactions are 35% stronger.",board:1,act:0,deep:0,max:30,rival:-1,needs:33},{id:40,key:"PIPETTE",name:"Glass Pipette",text:"Mixtures go on 40% heavier and a drop lands ahead of the swab.",board:1,act:1,deep:0,max:5,rival:-1,needs:33},{id:41,key:"SPREAD",name:"Thin Layers",text:"Reactions carry further before they fade.",board:1,act:1,deep:0,max:4,rival:-1,needs:33},{id:42,key:"CHAIN",name:"Chain Reaction",text:"Pops set off more pops.",board:1,act:1,deep:0,max:1,rival:-1,needs:33},{id:43,key:"DRIP",name:"The Leaky Tap",text:"Every two seconds a drop of your mixture falls on the dirtiest spot.",board:1,act:1,deep:1,max:3,rival:-1,needs:-1},{id:44,key:"THIRD",name:"Third Bottle",text:"Every mixture also spreads, whatever else it does.",board:1,act:2,deep:1,max:1,rival:-1,needs:-1},{id:45,key:"COLDBATH",name:"Cold Bath",text:"Reactions last more than twice as long but work gently. Rules out the Hot Plate.",board:1,act:1,deep:1,max:1,rival:46,needs:-1},{id:46,key:"HOTPLATE",name:"Hot Plate",text:"Reactions burn out twice as fast and hit three times as hard. Rules out the Cold Bath.",board:1,act:1,deep:1,max:1,rival:45,needs:-1},{id:47,key:"VAPOUR",name:"Vapour",text:"A mixture that burns out drifts off and starts again somewhere dirtier.",board:1,act:2,deep:1,max:1,rival:-1,needs:-1},{id:48,key:"ELIXIR",name:"Grand Elixir",text:"Reactions lift and earn 42% more.",board:1,act:1,deep:1,max:15,rival:-1,needs:-1},{id:49,key:"FLOOD",name:"The Bath",text:"At half clean, your mixture sweeps the whole canvas like a tide.",board:1,act:2,deep:1,max:1,rival:-1,needs:-1},{id:50,key:"BISCUITS",name:"Proper Biscuits",text:"Portraits work 35% faster.",board:2,act:0,deep:0,max:30,rival:-1,needs:-1},{id:51,key:"STOOL",name:"Another Stool",text:"One more portrait can work beside you.",board:2,act:0,deep:0,max:3,rival:-1,needs:-1},{id:52,key:"LODGING",name:"Board and Lodging",text:"Portraits on their rounds bring back 45% more.",board:2,act:0,deep:0,max:24,rival:-1,needs:-1},{id:53,key:"LORGNETTE",name:"Lorgnette",text:"The duchess points at a patch half as wide again, and never at a clean one.",board:2,act:0,deep:0,max:1,rival:-1,needs:-1},{id:54,key:"GILT",name:"Gilt Trip",text:"A fully polished frame bursts with light and cleans the edges.",board:2,act:0,deep:0,max:1,rival:-1,needs:-1},{id:55,key:"LUNGS",name:"Stronger Lungs",text:"The cherub blows reactions into a gale and dries haze away.",board:2,act:0,deep:0,max:1,rival:-1,needs:-1},{id:56,key:"COMPANY",name:"Second Company",text:"Twenty more soldiers fall in.",board:2,act:1,deep:0,max:1,rival:-1,needs:-1},{id:57,key:"LADDERS",name:"Siege Ladders",text:"The soldiers bring heavy swabs and take on varnish.",board:2,act:1,deep:0,max:1,rival:-1,needs:-1},{id:58,key:"LINEN",name:"Clean Linen",text:"Every swab the maid hands you counts as a gold roll.",board:2,act:1,deep:0,max:1,rival:-1,needs:-1},{id:59,key:"ORRERY",name:"Pocket Orrery",text:"The astronomer pins five stars instead of three, and they pay double.",board:2,act:1,deep:0,max:1,rival:-1,needs:-1},{id:60,key:"PAWS",name:"Nine Lives",text:"The cat pounces twice as often and her prints come out clean.",board:2,act:1,deep:0,max:1,rival:-1,needs:-1},{id:61,key:"GOSSIP",name:"Gossip",text:"Friends beside each other work 70% faster, up from 30%.",board:2,act:1,deep:0,max:1,rival:-1,needs:-1},{id:62,key:"SPITE",name:"Spite",text:"Enemies beside each other work twice as fast to show off. Rules out the Truce.",board:2,act:1,deep:0,max:1,rival:63,needs:-1},{id:63,key:"TRUCE",name:"Truce",text:"All feuds end and everybody counts as a friend. Rules out Spite.",board:2,act:1,deep:0,max:1,rival:62,needs:-1},{id:64,key:"PATROL",name:"Night Rounds",text:"Dust settles faster on finished canvases, so rounds pay 60% more.",board:2,act:1,deep:0,max:4,rival:-1,needs:-1},{id:65,key:"OPENHOUSE",name:"Open House",text:"Portraits left resting come and help at half speed anyway.",board:2,act:2,deep:1,max:1,rival:-1,needs:-1},{id:66,key:"FAVOURITE",name:"Favourite",text:"The last portrait you called over works three times as fast.",board:2,act:1,deep:1,max:1,rival:-1,needs:-1},{id:67,key:"PARTY",name:"House Party",text:"Every forty seconds everyone downs tools, then does a great sweep together.",board:2,act:1,deep:1,max:1,rival:-1,needs:-1},{id:68,key:"HEIRLOOM",name:"Heirloom Silver",text:"The whole household lifts and earns 50% more.",board:2,act:1,deep:1,max:15,rival:-1,needs:-1},{id:69,key:"MIMIC",name:"Mimicry",text:"Portraits beside you copy your last stroke at their own size.",board:2,act:1,deep:1,max:1,rival:-1,needs:-1},{id:70,key:"TWOPLACES",name:"Two Places at Once",text:"A portrait beside you is also out on rounds.",board:2,act:2,deep:1,max:1,rival:-1,needs:-1},{id:71,key:"CHAPERONE",name:"Chaperone",text:"Everyone follows the pointing finger, and the pointed patch pays double.",board:2,act:2,deep:1,max:1,rival:-1,needs:-1},{id:72,key:"N_LIFT",name:"Steady Years",text:"Everything lifts 30% more, every night from now on.",board:3,act:1,deep:0,max:8,rival:-1,needs:-1},{id:73,key:"N_PAY",name:"A Better Lamp",text:"All lustre is worth 25% more, every night from now on.",board:3,act:1,deep:0,max:8,rival:-1,needs:-1},{id:74,key:"N_BAG",name:"Packed Bag",text:"Ammonia, white spirits and the Smart Tray are on the house, every night.",board:3,act:1,deep:0,max:1,rival:-1,needs:-1},{id:75,key:"N_LIST",name:"Standing Order",text:"The trolley buys plain ranks by itself once they cost less than a fifth of what you hold.",board:3,act:1,deep:0,max:1,rival:-1,needs:-1},{id:76,key:"N_ROLL",name:"Endless Swab",text:"The swab rolls itself when full, without lifting.",board:3,act:1,deep:0,max:1,rival:-1,needs:-1},{id:77,key:"N_SPARE",name:"Warm Hands",text:"Streaks start half built.",board:3,act:1,deep:0,max:1,rival:-1,needs:-1},{id:78,key:"N_BELL",name:"Night Bell",text:"The household works 10 hours without you instead of 4.",board:3,act:1,deep:0,max:1,rival:-1,needs:-1},{id:79,key:"N_WINDOW",name:"Skylights",text:"Each clean landscape lights the room for 30% more lustre, up from 12%.",board:3,act:1,deep:0,max:1,rival:-1,needs:-1},{id:80,key:"N_FIND",name:"In Her Hand",text:"Each Augusta you have found lifts everything 6% more.",board:3,act:1,deep:0,max:1,rival:-1,needs:-1},{id:81,key:"N_FINISH",name:"Knowing When to Stop",text:"A canvas is finished at 93% clean instead of 96%.",board:3,act:1,deep:0,max:1,rival:-1,needs:-1},{id:82,key:"N_CLAP",name:"Applause",text:"Finishing a canvas doubles all lustre for a minute.",board:3,act:1,deep:0,max:1,rival:-1,needs:-1},{id:83,key:"N_TWOSCHOOLS",name:"Second Apron",text:"Buy up to three deep upgrades from outside your school.",board:3,act:2,deep:0,max:1,rival:-1,needs:-1},{id:84,key:"N_LENS",name:"Stronger Tube",text:"The X-ray lens is twice as wide and earns lustre from what it finds.",board:3,act:2,deep:0,max:1,rival:-1,needs:-1},{id:85,key:"N_FIRST",name:"First Impressions",text:"The first quarter of every canvas comes away three times as fast.",board:3,act:1,deep:0,max:1,rival:-1,needs:-1},{id:86,key:"K_FLOWERS",name:"Kept: the Flowers",text:"Petal by petal: streaks run one step higher and the grain always helps.",board:4,act:2,deep:0,max:1,rival:87,needs:-1},{id:87,key:"K_ALCHEMIST",name:"Kept: the Alchemist",text:"Every stroke strikes a spark of your mixture.",board:4,act:2,deep:0,max:1,rival:86,needs:-1},{id:88,key:"K_BISHOP",name:"Kept: the Bishop",text:"Blessed egg: gold rolls last twice as long and are easier to hit.",board:4,act:2,deep:0,max:1,rival:89,needs:-1},{id:89,key:"K_SISTERS",name:"Kept: the Sisters",text:"The quarrelling sisters join the household. They clean at each other from opposite walls.",board:4,act:2,deep:0,max:1,rival:88,needs:-1},{id:90,key:"K_HUNT",name:"Kept: the Hunt",text:"A fox gets loose on every canvas. Touch it with the swab for a clean streak behind it.",board:4,act:2,deep:0,max:1,rival:91,needs:-1},{id:91,key:"K_POET",name:"Kept: the Poet",text:"Lucian Thrale joins the household. His sighs keep a streak alive.",board:4,act:2,deep:0,max:1,rival:90,needs:-1}],Yt=[{id:0,title:"The Dowager Duchess, Displeased",art:"duchess",w:408,h:512,sitter:0},{id:1,title:"Still Life with Lobster and Regret",art:"lobster",w:512,h:384,sitter:1},{id:2,title:"Estuary, Early, with One Boat",art:"estuary",w:512,h:344,sitter:99},{id:3,title:"Allegory of Punctuality",art:"cherub",w:448,h:448,sitter:2},{id:4,title:"The Battle of Little Pasture",art:"battle",w:512,h:288,sitter:3},{id:5,title:"Girl Who Has Put Down the Jug",art:"maid",w:408,h:512,sitter:4},{id:6,title:"Frost Fair with Dropped Bun",art:"frost",w:512,h:344,sitter:99},{id:7,title:"The Astronomer, Having Lost His Place",art:"astronomer",w:408,h:512,sitter:5},{id:8,title:"Interior with the Cat Who Did It",art:"cat",w:448,h:448,sitter:6},{id:9,title:"The Governors of the Fever House",art:"regents",w:512,h:288,sitter:99},{id:10,title:"A Perfectly Nice Vase of Flowers",art:"flowers",w:408,h:512,sitter:99},{id:11,title:"The Bishop and the Egg",art:"bishop",w:408,h:512,sitter:99},{id:12,title:"Lighthouse, Weather Coming",art:"lighthouse",w:512,h:344,sitter:99},{id:13,title:"The Halloway Hunt, Looking the Wrong Way",art:"hunt",w:512,h:384,sitter:99},{id:14,title:"Untitled, Water-Damaged",art:"room",w:512,h:344,sitter:99},{id:15,title:"The Walled Garden",art:"garden",w:512,h:288,sitter:99},{id:16,title:"Opening Night",art:"opening",w:512,h:288,sitter:99},{id:17,title:"Sir Erasmus Halloway, Benefactor",art:"founder",w:408,h:512,sitter:99},{id:18,title:"The Sky",art:"sky",w:512,h:288,sitter:99}],la=[{id:0,name:"The Dowager Duchess",art:"duchess",text:"Points at the dirtiest patch. Your swab lifts 2.5 times as much there."},{id:1,name:"The Lobster",art:"lobster",text:"Polishes the frame. Gilt raises lustre by up to half."},{id:2,name:"The Cherub",art:"cherub",text:"Fans solvent, so wet and reactions travel."},{id:3,name:"The Pasture Regiment",art:"soldiers",text:"Marches across the canvas in ranks, swabbing soot and nicotine."},{id:4,name:"Grietje, with the Jug",art:"maid",text:"Hands you a fresh swab whenever yours is full."},{id:5,name:"Doctor Quill",art:"astronomer",text:"Holds the lamp and pins stars. Join them in one stroke for a burst."},{id:6,name:"The Cat Who Did It",art:"cat",text:"Pounces on the worst of the grime. Leaves prints."},{id:7,name:"The Sisters Bellacourt",art:"sisters",text:"Clean at each other from opposite walls. Sparks where they meet."},{id:8,name:"Lucian Thrale, Poet",art:"poet",text:"Sighs. While he sighs, a streak never fades."},{id:9,name:"Augusta Vane",art:"augusta",text:"Works beside you, stroke for stroke."}],is=[{id:1,name:"By Hand Alone",text:"The household has the night off. Your hand lifts 60% more.",canvas:6},{id:2,name:"Miniature",text:"The swab is half its size.",canvas:3},{id:3,name:"Lights Out",text:"You only see what the lamp can reach.",canvas:12},{id:4,name:"Empty Trolley",text:"You start with nothing, as you did on the first night. It all comes back afterwards.",canvas:1},{id:5,name:"Chimney Trouble",text:"Soot keeps drifting back down.",canvas:4},{id:6,name:"Spit and Polish",text:"One bottle. You know which.",canvas:0},{id:7,name:"The Benefactor Returns",text:"Sir Erasmus varnishes as fast as you clean.",canvas:7},{id:8,name:"Wrong Hand",text:"The swab goes left when you go right.",canvas:9}];var ln=aa.Game,Wf=512;async function Gh(s){let t=await(await fetch(s)).arrayBuffer(),{instance:e}=await WebAssembly.instantiate(t,{});return new Bl(e.exports)}var Bl=class{constructor(t){this.e=t,t.__wasm_call_ctors?.();let e=i=>{let n=t.blood_alloc(i,16)>>>0;if(!n)throw Error("out of memory");return n};this.g=e(oa*8),this.s=e(oa*8),this.c=e(bt.CELL_BYTES),this.q=e(bt.GUIDE_BYTES),this.k=e(bt.PACK_BYTES),this.view(),this.u8.fill(0,this.c,this.c+bt.CELL_BYTES),this.u8.fill(0,this.q,this.q+bt.GUIDE_BYTES),t.game_new(this.g),t.game_new(this.s),this.seen=0;for(let[i,[n,r,a]]of Object.entries(ln))r===1&&a===1&&Object.defineProperty(this,i,{get:()=>this.f[n],set:o=>{this.f[n]=o}})}view(){this.buf!==this.e.memory.buffer&&(this.buf=this.e.memory.buffer,this.f=new Float64Array(this.buf,this.g,oa),this.u8=new Uint8Array(this.buf),this.cells=new Uint8Array(this.buf,this.c,bt.CELL_BYTES),this.guide=new Uint8Array(this.buf,this.q,bt.GUIDE_BYTES))}get surf(){return[this.c,bt.CELL_BYTES,this.q,bt.GUIDE_BYTES]}arr(t,e){return this.f[ln[t][0]+e]}setArr(t,e,i){this.f[ln[t][0]+e]=i}rec(t,e,i,n){return this.f[ln[t][0]+i*ln[t][2]+aa[e][n][0]]}staff(t,e){return this.rec("staff","Portrait",t,e)}setRec(t,e,i,n,r){this.f[ln[t][0]+i*ln[t][2]+aa[e][n][0]]=r}setStaff(t,e,i){this.setRec("staff","Portrait",t,e,i)}setPatch(t,e,i){this.setRec("patches","Patch",t,e,i)}patch(t,e){return this.rec("patches","Patch",t,e)}troop(t,e){return this.rec("troops","Troop",t,e)}mote(t,e){return this.rec("motes","Mote",t,e)}has(t){return this.arr("ranks",bt[t])>0}rank(t){return this.arr("ranks",bt[t])}setGuide(t){this.guide.set(t)}open(t){this.e.game_open(this.g,...this.surf,t),this.view()}step(t){this.e.game_step(this.g,...this.surf,t),this.view()}buy(t){return this.e.game_buy(this.g,t)}blocked(t){return this.e.game_blocked(this.g,t)}cost(t){return this.e.game_cost(this.g,t)}wear(t){this.e.game_school(this.g,t)}giveBack(t){this.e.game_give_back(this.g,t)}post(t,e){return this.e.game_post(this.g,t,e)}feeling(t,e){return this.e.game_feeling(this.g,t,e)}choose(t){return this.e.game_choose(this.g,...this.surf,t)}rehang(t){return this.e.game_rehang(this.g,t)}midnight(){return this.e.game_midnight(this.g)}restock(){return this.e.game_restock(this.g)}midnightPages(){return this.e.game_midnight_pages(this.g)}commission(t){return this.e.game_commission(this.g,...this.surf,t)}leave(){this.e.game_leave(this.g)}visit(t){return this.e.game_visit(this.g,this.s,...this.surf,t)}comeBack(){this.e.game_return(this.g,this.s)}measure(t){return this.e.game_measure(this.g,t)}offline(t){return this.e.game_offline(this.g,t)}preview(t,e){let i=this.measure(e);this.setArr("ranks",t,this.arr("ranks",t)+1);let n=this.measure(e);return this.setArr("ranks",t,this.arr("ranks",t)-1),[i,n]}events(t){let e=this.event_count,i=Math.max(this.seen,e-bt.EVENTS);for(this.seen=e;i<e;i++){let n=r=>this.rec("events","Event",i%bt.EVENTS,r);t(n("kind"),n("x"),n("y"),n("value"))}}get savedLength(){return ln.save_mark[0]}exportState(){return this.e.game_pack(this.c,bt.CELL_BYTES,this.k,bt.PACK_BYTES),this.view(),{fields:Array.from(this.f.subarray(0,this.savedLength)),cells:this.u8.slice(this.k,this.k+bt.PACK_BYTES)}}importFields(t){let e=this.f.slice();if(this.e.game_new(this.g),this.view(),!Array.isArray(t)&&!(t instanceof Float64Array)||t.length!==this.savedLength&&t.length!==Wf)return this.f.set(e),!1;for(let i=0;i<t.length;i++)this.f[i]=Number(t[i]);return this.e.game_sanitize(this.g)?(this.seen=0,!0):(this.f.set(e),!1)}importCells(t){this.u8.set(t.subarray(0,bt.PACK_BYTES),this.k),this.e.game_unpack(this.g,...this.surf,this.k,bt.PACK_BYTES),this.view()}};Jn();Qr();var xh={low:{dpr:1,shadow:512,reflect:0,msaa:0,bloom:3,frame:.5,haze:0,detail:.8,grid:48},medium:{dpr:1.5,shadow:1024,reflect:.3,msaa:2,bloom:4,frame:.7,haze:1,detail:1,grid:64},high:{dpr:2,shadow:2048,reflect:.5,msaa:4,bloom:5,frame:1,haze:1,detail:1,grid:80}},a_=[{wall:[.62,.4,.62],wood:[.2,.1,.09],fill:[.4,.26,.46],moon:[.3,.42,.85],key:[1,.74,.43]},{wall:[.3,.55,.46],wood:[.15,.11,.07],fill:[.24,.36,.36],moon:[.36,.5,.78],key:[1,.78,.5]},{wall:[.5,.5,.6],wood:[.24,.2,.17],fill:[.26,.28,.38],moon:[.34,.45,.8],key:[1,.8,.56]},{wall:[.95,.28,.26],wood:[.17,.08,.06],fill:[.44,.22,.22],moon:[.4,.38,.72],key:[1,.73,.4]},{wall:[2.3,2.25,2.1],wood:[.62,.56,.48],fill:[1.5,1.55,1.6],moon:[1.5,1.45,1.3],key:[1,.95,.86]}],o_="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",ml=class{constructor(t,e,i){this.canvas=t,this.r=new ul({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),this.r.outputColorSpace=Fn,this.r.toneMapping=yi,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Wn,this.r.info.autoReset=!1,this.scene=new On,this.scene.background=new It(.012,.008,.016),this.scene.fog=new dr(722448,.034),this.cam=new qe(34,1,.05,80),this.eye=new N(0,2,6),this.aim=new N(0,1.95,0),this.tex=i,this.time=0,this.shake=0,this.turn=0,this.white=0,this.dark=0,this.sky=0,this.build(),this.lights(),this.post(),this.setTier(e),this.room(0,!0)}build(){let{damask:t,crackle:e}=this.tex,i=this.wallMat=new he({roughness:.8,envMapIntensity:.35});i.uniforms={tDamask:{value:t},tCrackle:{value:e},uWall:{value:new It},uTurn:{value:0},uBox:{value:new Kt(0,1.95,1.3,1.3)}},i.onBeforeCompile=y=>{Object.assign(y.uniforms,i.uniforms),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D tDamask,tCrackle; uniform vec3 uWall; uniform float uTurn; uniform vec4 uBox; varying vec3 vW; ${ii}${pl}`).replace("#include <map_fragment>",`vec2 du=vW.xy/1.25; float dm=luma(texture2D(tDamask,du).rgb); float pat=smoothstep(.010,.040,dm);
          diffuseColor.rgb=uWall*mix(.17,.42,pat)*(.8+.4*fbm(vW.xy*1.7)); vec4 ck=texture2D(tCrackle,vW.xy*.35);
          diffuseColor.rgb*=mix(vec3(1.),vec3(.95,.68,.32)*(1.-ck.r*.8),uTurn);
          vec2 q=abs(vW.xy-uBox.xy-vec2(.05,-.09))-uBox.zw; float sd=length(max(q,0.))+min(max(q.x,q.y),0.); diffuseColor.rgb*=mix(.22,1.,smoothstep(-.02,.42,sd));
          diffuseColor.rgb*=(1.-smoothstep(3.3,4.9,vW.y))*.7+.3;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.92,.46,pat);").replace("#include <normal_fragment_maps>","{ vec2 e=vec2(.004,0.); float a=luma(texture2D(tDamask,du+e).rgb),b=luma(texture2D(tDamask,du+e.yx).rgb); normal=bumpWall(normal,sqrt(max(dm,0.)),sqrt(max(a,0.)),sqrt(max(b,0.)),3.2); }")};let n=new Ht(new Ie(130,5.6),i);n.position.set(45,3.4,-.01),n.receiveShadow=!0,this.scene.add(n);let r=new Hi;[[0,0],[.1,0],[.1,.17],[.075,.2],[.05,.22],[.05,.52],[.06,.54],[.09,.56],[.11,.59],[.11,.63],[.07,.65],[0,.66]].forEach((y,T)=>T?r.lineTo(-y[0],y[1]):r.moveTo(-y[0],y[1]));let o=new Rs(r,{depth:130,bevelEnabled:!1,steps:1});o.rotateY(Math.PI/2),this.woodMat=new he({roughness:.38,envMapIntensity:.8});let l=new Ht(o,this.woodMat);l.position.set(-20,0,0),l.receiveShadow=!0,this.scene.add(l);let c=new Hi;[[0,0],[.03,.02],[.05,.12],[.14,.2],[.16,.3],[.28,.36],[.3,.5],[0,.5]].forEach((y,T)=>T?c.lineTo(-y[0],y[1]):c.moveTo(-y[0],y[1]));let h=new Rs(c,{depth:130,bevelEnabled:!1});h.rotateY(Math.PI/2),this.corniceMat=new he({color:7031330,roughness:.42,metalness:.7,envMapIntensity:.8});let u=new Ht(h,this.corniceMat);u.position.set(-20,4.25,0),this.scene.add(u),this.cornice=u,this.mirror=new qe,this.mirrorVP=new ne;let d=this.floorMat=new he({roughness:.35,envMapIntensity:.25});d.uniforms={tMirror:{value:null},uVP:{value:this.mirrorVP},uOn:{value:0},uWarm:{value:0}},d.onBeforeCompile=y=>{Object.assign(y.uniforms,d.uniforms),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D tMirror; uniform mat4 uVP; uniform float uOn,uWarm; varying vec3 vW; ${ii}`).replace("#include <map_fragment>",`vec2 tq=vW.xz/.62; vec2 tf=fract(tq),ti=floor(tq); float ch=mod(ti.x+ti.y,2.);
          float seam=smoothstep(.0,.018,min(min(tf.x,1.-tf.x),min(tf.y,1.-tf.y))); float vein=fbm(vW.xz*3.+ch*9.); vein=smoothstep(.47,.5,vein)*(1.-smoothstep(.5,.55,vein));
          vec3 st=mix(vec3(.030,.022,.034),vec3(.085,.060,.072),ch)+vein*.05; st*=.3+.7*seam; diffuseColor.rgb=st*(.8+.4*h21(ti));`).replace("#include <roughnessmap_fragment>","float wear=fbm(vW.xz*2.3); float roughnessFactor=mix(.16,.5,wear*wear)+.4*(1.-seam);").replace("#include <emissivemap_fragment>",`if(uOn>0.){ vec2 wob=(vec2(vnoise(vW.xz*7.),vnoise(vW.xz*7.+9.))-.5)*.012+(h21(ti)-.5)*.008;
          vec4 c=uVP*vec4(vW,1.); vec2 m=c.xy/max(c.w,1e-4)*.5+.5+wob; vec3 acc=vec3(0.); float sp=.0015+roughnessFactor*.012;
          for(int i=0;i<6;i++){ float f=float(i)-2.5; acc+=texture2D(tMirror,m+vec2(f*sp*.4,f*sp*2.2*(h21(gl_FragCoord.xy+f)-.2))).rgb; } acc/=6.;
          float fr=.24+.75*rimLight(normal,vViewPosition); totalEmissiveRadiance+=acc*fr*seam*(1.-.5*wear); }`)};let p=new Ht(new Ie(130,30),d);p.rotation.x=-Math.PI/2,p.position.set(45,0,15),p.receiveShadow=!0,this.scene.add(p),this.floor=p;let m=new $e({fog:!1,uniforms:{uDawn:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 v; uniform float uDawn; ${ii} void main(){ vec2 p=v; float arch=length(vec2((p.x-.5)*1.0,max(0.,p.y-.72)*1.75)); if(arch>.5) discard;
        vec3 c=mix(vec3(.02,.035,.11),vec3(.05,.10,.26),p.y); c=mix(c,mix(vec3(1.,.55,.25),vec3(.25,.5,.9),p.y),uDawn); c+=step(.996,h21(floor(p*vec2(90.,160.))))*.4*(1.-uDawn);
        float m=length((p-vec2(.62,.66))*vec2(1.,1.7)); c+=(1.-smoothstep(.065,.075,m))*vec3(.8,.88,1.)*(1.-uDawn)+.10*exp(-m*7.)*vec3(.5,.65,1.);
        float bar=min(abs(fract(p.x*3.)-.5),abs(fract(p.y*5.)-.5)); c*=(1.-smoothstep(.47,.485,max(abs(fract(p.x*3.)-.5),abs(fract(p.y*5.)-.5))))*.95+.05; gl_FragColor=vec4(c*1.5,1.); }`});this.glass=m,this.ends=[-9,99].map((y,T)=>{let w=new Ht(new Ie(2.6,4),m);return w.position.set(y,2.5,3),w.rotation.y=T?-Math.PI/2:Math.PI/2,this.scene.add(w),w});let v=new he({color:12158012,metalness:1,roughness:.28}),f=new he({color:2761504,metalness:.8,roughness:.45});this.lamp=new _e;let g=[[.02,.2],[.045,.195],[.055,.14],[.075,.12],[.12,.06],[.165,-.03],[.172,-.035]].map(y=>new et(...y)),_=new Gi(g,36);this.shade=new Ht(_,new he({color:9398837,metalness:1,roughness:.33,side:Ee})),this.bulb=new Ht(new Vi(.052,16,12),new zi({color:new It(9,6.4,3.6)})),this.bulb.position.y=.02,this.head=new _e,this.head.add(this.shade,this.bulb),this.lamp.add(this.head),this.rods=[0,1].map(y=>{let T=new Ht(new Pe(.014,.014,1,10),v);return T.castShadow=!1,this.lamp.add(T),T}),this.knee=new Ht(new Vi(.035,14,10),f),this.lamp.add(this.knee),this.scene.add(this.lamp),this.haze=new Ht(new br(1,1,40,1,!0).translate(0,-.5,0),new $e({transparent:!0,depthWrite:!1,side:Ee,blending:Ns,fog:!1,uniforms:{uT:{value:0},uC:{value:new It(1,.72,.4)},uK:{value:1}},vertexShader:ii+"varying vec3 vP,vN,vV; varying vec3 vL; void main(){ vL=position; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=unit(mat3(modelMatrix)*vec3(position.x,.35,position.z),vec3(0.,0.,1.)); vV=unit(cameraPosition-w.xyz,vec3(0.,0.,1.)); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vP,vN,vV,vL; uniform float uT,uK; uniform vec3 uC; ${ii} void main(){ float d=-vL.y; float e=pow(abs(dot(vN,vV)),2.4); float n=fbm(vP.xy*2.2+vec2(uT*.05,-uT*.03)+vP.z)*.9+.35;
        gl_FragColor=vec4(uC*e*n*(1.-smoothstep(.0,1.,d))*(.02+smoothstep(0.,.06,d))*.085*uK,1.); }`})),this.haze.frustumCulled=!1,this.scene.add(this.haze),this.sconces=new _e;let S=this.flameM=new $e({transparent:!0,depthWrite:!1,blending:Ns,fog:!1,uniforms:{uT:{value:0}},vertexShader:"varying vec2 v; varying float s; void main(){ v=uv; vec4 c=modelMatrix*vec4(0.,0.,0.,1.); s=c.x*7.; vec4 m=viewMatrix*c; m.xy+=position.xy; gl_Position=projectionMatrix*m; }",fragmentShader:`varying vec2 v; varying float s; uniform float uT; ${ii} void main(){ vec2 p=v*2.-1.; float fl=.85+.3*vnoise(vec2(uT*6.+s,s)); p.x+=(vnoise(vec2(uT*3.+s,p.y*2.-uT*4.))-.5)*.16*(p.y+1.); float body=length(vec2(p.x*4.6,(p.y+.18)*1.7+max(0.,p.y)*abs(p.x)*3.)); vec3 c=vec3(1.,.62,.22)*exp(-body*body*2.4)*5.+vec3(1.,.9,.7)*exp(-body*body*9.)*4.; c+=vec3(1.,.45,.14)*exp(-dot(p,p)*3.2)*.38; gl_FragColor=vec4(c*fl*(1.-smoothstep(.7,1.,length(p))),1.); }`});this.flameG=new Ie(.42,.42),this.candleM=new he({color:15325616,roughness:.5,emissive:3808262}),this.brass=v,this.scene.add(this.sconces)}addSconce(t){let e=new _e,i=new Ht(new Vi(.09,18,12).scale(1,1.6,.35),this.brass);e.add(i);for(let n of[-1,1]){let r=new mn([[0,-.05,.02],[.05*n,-.12,.12],[.14*n,-.08,.16],[.15*n,.02,.16]].map(c=>new N(...c)));e.add(new Ht(new Hn(r,14,.011,8),this.brass));let a=new Ht(new Pe(.036,.02,.03,14),this.brass);a.position.set(.15*n,.03,.16),e.add(a);let o=new Ht(new Pe(.016,.017,.15,10),this.candleM);o.position.set(.15*n,.11,.16),e.add(o);let l=new Ht(this.flameG,this.flameM);l.position.set(.15*n,.225,.17),e.add(l)}return e.position.set(t,2.75,.02),this.sconces.add(e),e}lights(){this.hemi=new Ur(16777215,1182224,.55),this.scene.add(this.hemi),this.key=new Or(16777215,40,14,.62,.75,1),this.key.castShadow=!0,this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.012,this.key.shadow.camera.near=.15,this.key.shadow.radius=5,this.scene.add(this.key,this.key.target),this.moon=new Br(16777215,.5),this.moon.position.set(-4,5,7),this.scene.add(this.moon),this.candle=[0,1].map(()=>{let n=new Is(16753229,2.2,5,1.8);return this.scene.add(n),n}),this.day=new Is(12572927,0,12,1.4),this.scene.add(this.day);let t=new On;t.background=new It(.035,.022,.04);let e=(n,r,a,o,l,c)=>{let h=new Ht(new Ie(r,a),new zi({color:new It(...n),side:Ee}));h.position.set(o,l,c),h.lookAt(0,0,0),t.add(h)};e([7,4.4,2.1],3,2,-4,4,4),e([.5,.8,2.2],2.4,5,6,1,3),e([1.6,.9,.4],8,.7,0,-2,5),e([.8,.35,.4],10,3,0,2,9),e([2.6,1.5,.6],.5,.5,3,2.5,5);let i=new ks(this.r);this.scene.environment=i.fromScene(t,.03).texture,this.scene.environmentIntensity=.7}post(){this.q=new Ht(new Ie(2,2)),this.q.frustumCulled=!1,this.qs=new On,this.qs.add(this.q),this.qc=new Vn;let t=(e,i)=>new $e({vertexShader:o_,fragmentShader:"varying vec2 vUv;"+e,uniforms:i,depthTest:!1,depthWrite:!1});this.down=t("uniform sampler2D t; uniform vec2 p; uniform float k; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.); vec3 s=texture2D(t,vUv+o*p*1.0).rgb; if(k>0.){ float l=max(s.r,max(s.g,s.b)); s*=smoothstep(k,k*2.6,l); s=min(s,vec3(14.)); } c+=s; } gl_FragColor=vec4(c*.25,1.); }",{t:{value:null},p:{value:new et},k:{value:0}}),this.up=t("uniform sampler2D t; uniform vec2 p; void main(){ vec3 c=vec3(0.); for(int y=-1;y<2;y++) for(int x=-1;x<2;x++) c+=texture2D(t,vUv+vec2(float(x),float(y))*p*1.3).rgb*float((2-abs(x))*(2-abs(y))); gl_FragColor=vec4(c/16.,1.); }",{t:{value:null},p:{value:new et}}),this.up.blending=Fs,this.up.blendSrc=Yn,this.up.blendDst=Yn,this.up.transparent=!0,this.out=t(`uniform sampler2D t,tB,tCrackle; uniform vec2 res; uniform float uT,uTurn,uWhite,uDark,uB,uGrain; uniform vec4 uWipe; uniform sampler2D tReal,tSmile; uniform float uReal,uSmile; ${ii}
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
          vec3 g=mix(texture2D(tReal,r).rgb,texture2D(tSmile,r).rgb,uSmile); g=mix(g*vec3(1.05,.86,.52)*.72,g,smoothstep(.0,.42,uReal*1.3-.35+(1.-uv.y)*.1)); c=mix(c,g,m); c+=rim*vec3(.22,.20,.16); } c=mix(c,vec3(.97,.95,.90),uWhite); c*=1.-uDark; c=pow(max(c,0.),vec3(1./2.2)); c+=(h21(uv*res+fract(uT)*61.)-.5)*.022*uGrain; gl_FragColor=vec4(c,1.); }`,{t:{value:null},tB:{value:null},tCrackle:{value:this.tex.crackle},res:{value:new et},uT:{value:0},uTurn:{value:0},uWhite:{value:0},uDark:{value:0},uB:{value:.55},uGrain:{value:1},uWipe:{value:new Kt},tReal:{value:null},tSmile:{value:null},uReal:{value:0},uSmile:{value:0}}),this.out.uniforms.t.value=null}setTier(t){this.tier=t,this.T=xh[t];let e=this.key.shadow;e.mapSize.set(this.T.shadow,this.T.shadow),e.map?.dispose(),e.map=null,this.scale=1,this.haze.visible=!!this.T.haze,this.resize(!0)}resize(t){let e=this.canvas.clientWidth||innerWidth,i=this.canvas.clientHeight||innerHeight,n=Math.min(devicePixelRatio||1,this.T.dpr)*this.scale,r=Math.max(2,Math.round(e*n)),a=Math.max(2,Math.round(i*n));if(!t&&r===this.W&&a===this.H)return;this.W=r,this.H=a,this.r.setPixelRatio(1),this.r.setSize(r,a,!1),this.cam.aspect=r/a,this.cam.updateProjectionMatrix(),this.main?.dispose(),this.main=new Ge(r,a,{type:Ze,samples:this.T.msaa}),this.mips?.forEach(c=>c.dispose()),this.mips=[];let o=r,l=a;for(let c=0;c<this.T.bloom;c++)o=Math.max(2,o>>1),l=Math.max(2,l>>1),this.mips.push(new Ge(o,l,{type:Ze,depthBuffer:!1}));this.refl?.dispose(),this.refl=this.T.reflect?new Ge(Math.round(r*this.T.reflect),Math.round(a*this.T.reflect),{type:Ze}):null,this.floorMat.uniforms.tMirror.value=this.refl?.texture??null,this.floorMat.uniforms.uOn.value=this.refl?1:0,this.out.uniforms.res.value.set(r,a)}room(t,e){this.goal=a_[t],e&&(this.now=structuredClone(this.goal))}setLamp(t,e,i,n,r,a,o){let l=Math.max(i,n),c=Sn.lerp(.86,.34,a),h=Sn.lerp(.62,.8,a),u=Sn.lerp,d=u(t-i/2-.16,t+Math.cos(r)*i*h,a),p=u(e+n/2+.1,Math.min(4.6,e-Math.sin(r)*n*h),a);this.lampAt??=new N(d,p,c),this.lampAt.lerp(new N(d,p,c),.12),this.lampTo??=new N(t,e,0),this.lampTo.lerp(new N(t+i*.06*(1-a)-Math.cos(r)*i*.12*a,e-.08+Math.sin(r)*n*.12*a,0),.12),this.low=a,this.lampR=l;let m=new N(t-i/2-1.05,0,.6),v=m.clone().lerp(this.lampAt,.4);v.y=Sn.lerp(this.lampAt.y-.34,Math.max(this.lampAt.y,e)+.25,a),v.x=Math.min(v.x,t-i/2-.62),this.knee.position.copy(v);let f=(y,T,w)=>{y.position.copy(T).lerp(w,.5),y.scale.y=T.distanceTo(w),y.quaternion.setFromUnitVectors(new N(0,1,0),w.clone().sub(T).normalize())};f(this.rods[0],m,v);let g=this.lampTo.clone().sub(this.lampAt).normalize();f(this.rods[1],v,this.lampAt.clone().addScaledVector(g,-.17)),this.head.position.copy(this.lampAt),this.head.quaternion.setFromUnitVectors(new N(0,-1,0),g),this.key.position.copy(this.lampAt).addScaledVector(g,.02),this.key.position.z+=(1-a)*.75,this.key.position.x+=(1-a)*i*.12,this.key.target.position.copy(this.lampTo),this.key.angle=Sn.lerp(.8,1.12,a),this.key.penumbra=.8;let _=this.lampAt.distanceTo(this.lampTo);this.key.userData.power=Sn.lerp(4.6,4.6,a)*_,this.haze.position.copy(this.lampAt),this.haze.quaternion.copy(this.head.quaternion);let S=Math.tan(this.key.angle*.72)*_*1.1;this.haze.scale.set(S,_*1.25,S)}light(t){let e=1-Math.exp(-t*1.6),i=this.now,n=this.goal;for(let o of Object.keys(n))for(let l=0;l<3;l++)i[o][l]+=(n[o][l]-i[o][l])*e;let r=1-this.dark*.97;this.wallMat.uniforms.uWall.value.setRGB(...i.wall),this.woodMat.color.setRGB(...i.wood),this.hemi.color.setRGB(...i.fill),this.hemi.intensity=1.5*r*(1+(this.dayK??0)*1.4),this.moon.color.setRGB(...i.moon),this.moon.intensity=.55*r;let a=.97+.03*Math.sin(this.time*11)*Math.sin(this.time*7.3);this.key.color.setRGB(...i.key),this.key.intensity=(this.key.userData.power??40)*a*(this.lampK??1),this.haze.material.uniforms.uC.value.setRGB(...i.key),this.haze.material.uniforms.uK.value=(this.lampK??1)*(1+(this.low??0)*.6),this.candle.forEach((o,l)=>{o.intensity=(2+.35*Math.sin(this.time*9+l*4)*Math.sin(this.time*5.1+l))*r}),this.scene.environmentIntensity=.75*r*(1+(this.dayK??0)*.7)}snapshot(){let t=new Ge(1280,720,{type:Ze,depthBuffer:!1}),e=this.out.uniforms,i=[e.uReal.value,e.uTurn.value,e.uGrain.value];e.uReal.value=0,e.uTurn.value=0,e.uGrain.value=0;let n=this.cam,r=n.aspect;n.aspect=16/9,n.updateProjectionMatrix();let a=new Ge(1280,720,{type:Ze});return this.r.setRenderTarget(a),this.r.render(this.scene,n),e.t.value=a.texture,this.q.material=this.out,this.r.setRenderTarget(t),this.r.render(this.qs,this.qc),n.aspect=r,n.updateProjectionMatrix(),a.dispose(),[e.uReal.value,e.uTurn.value,e.uGrain.value]=i,this.r.setRenderTarget(null),t.texture}render(t){this.time+=t,this.light(t),this.haze.material.uniforms.uT.value=this.time,this.flameM.uniforms.uT.value=this.time;let e=this.cam;e.position.copy(this.eye),this.shake>0&&(e.position.x+=Math.sin(this.time*71)*this.shake*.01,e.position.y+=Math.sin(this.time*83)*this.shake*.01,this.shake*=Math.exp(-t*7)),e.lookAt(this.aim),e.updateMatrixWorld();let i=this.r;if(i.info.reset(),this.refl&&this.floor.visible){let o=this.mirror;o.copy(e),o.position.set(e.position.x,-e.position.y,e.position.z),o.up.set(0,-1,0),o.lookAt(this.aim.x,-this.aim.y,this.aim.z),o.up.set(0,1,0),o.projectionMatrix.copy(e.projectionMatrix),o.projectionMatrix.elements[0]*=-1,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.updateMatrixWorld(),o.matrixWorldInverse.copy(o.matrixWorld).invert(),this.mirrorVP.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),this.floor.visible=!1;let l=this.haze.visible;this.haze.visible=!1,i.setRenderTarget(this.refl),i.render(this.scene,o),this.floor.visible=!0,this.haze.visible=l,i.shadowMap.autoUpdate=!1}i.setRenderTarget(this.main),i.render(this.scene,e),i.shadowMap.autoUpdate=!0;let n=(o,l)=>{this.q.material=o,i.setRenderTarget(l),i.render(this.qs,this.qc)},r=this.main;this.mips.forEach((o,l)=>{let c=this.down.uniforms;c.t.value=r.texture,c.p.value.set(1/r.width,1/r.height),c.k.value=l?0:.95,n(this.down,o),r=o}),i.autoClear=!1;for(let o=this.mips.length-1;o>0;o--)this.up.uniforms.t.value=this.mips[o].texture,this.up.uniforms.p.value.set(1/this.mips[o].width,1/this.mips[o].height),n(this.up,this.mips[o-1]);i.autoClear=!0;let a=this.out.uniforms;a.t.value=this.main.texture,a.tB.value=this.mips[0].texture,a.uT.value=this.time,a.uTurn.value=this.turn,a.uWhite.value=this.white,a.uDark.value=this.black??0,n(this.out,null)}};Jn();Jn();var ef=new URL("../art/",import.meta.url),ta=new Map,rn=null;async function nf(){return rn=await(await fetch(new URL("art.json",ef))).json(),rn}function Le(s){return ta.has(s)||ta.set(s,(async()=>{for(let t=0;;t++)try{let e=await fetch(new URL(s,ef));if(!e.ok)throw Error(s+" "+e.status);return await createImageBitmap(await e.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch(e){if(t>2)throw ta.delete(s),e;await new Promise(i=>setTimeout(i,400<<t))}})()),ta.get(s)}var sf=8,rf=s=>{sf=s};function ke(s,t={}){let e=document.createElement("canvas"),i=s;e.width=t.w??s.width,e.height=t.h??s.height,e.getContext("2d").drawImage(i,0,0,e.width,e.height);let r=new Ye(e);return r.colorSpace=t.data?Li:ze,r.anisotropy=sf,r.wrapS=r.wrapT=t.wrap?_s:xi,r.needsUpdate=!0,r}async function vh(s,t,e){let i=await Le(s+"-guide.png"),n=document.createElement("canvas");n.width=t,n.height=e;let r=n.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0);let a=r.getImageData(0,0,t,e).data,o=new Uint8Array(512*512*4);for(let l=0;l<e;l++)for(let c=0;c<t;c++){let h=(l*t+c)*4,u=(l*512+c)*4;o[u]=a[h],o[u+1]=a[h+1],o[u+2]=a[h+2]&15,o[u+3]=a[h+2]&128?255:0}return ta.delete(s+"-guide.png"),o}Jn();Qr();var $t=1/200,Gs=(()=>{let s=new di(new Uint8Array(4),1,1);return s.needsUpdate=!0,s})(),l_=`
uniform sampler2D tBase,tEmpty,tFilm,tLayers,tFx,tCrackle;
uniform vec2 uCells; uniform float uOut,uTime,uMix,uGlow,uDust,uFilmOn,uLensMode,uDetail,uFade,uDepth;
uniform float uHunt; uniform vec4 uLens,uSpot; uniform vec3 uReact; uniform float uSweep;
varying vec2 vPic;
${ii}${pl}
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
`,c_=`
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
`;function _h(){let s={tBase:{value:Gs},tEmpty:{value:Gs},tFilm:{value:Gs},tLayers:{value:Gs},tFx:{value:Gs},tCrackle:{value:Gs},uCells:{value:new et(512,512)},uOut:{value:0},uTime:{value:0},uMix:{value:0},uGlow:{value:0},uHunt:{value:0},uDust:{value:0},uFilmOn:{value:0},uLensMode:{value:0},uDetail:{value:1},uFade:{value:1},uLens:{value:new Kt},uSpot:{value:new Kt},uReact:{value:new It(.5,.9,1)},uSweep:{value:0},uDepth:{value:0}},t=new he({roughness:1,metalness:0,envMapIntensity:.55});return t.uniforms=s,t.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      varying vec2 vPic; uniform float uDepth; uniform sampler2D tBase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vPic=uv; if(uDepth>0.){ float far=smoothstep(.0,.62,uv.y); float side=abs(uv.x-.5)*2.;
        transformed.z-=uDepth*(far*far*1.6-(1.-uv.y)*.25-side*side*.55*(1.-far)); transformed.xy*=1.+uDepth*.16*far; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+l_).replace("#include <map_fragment>",`gEmit=vec3(0.); gRough=.5;
`+c_).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <normal_fragment_maps>",`{
        vec2 e=vec2(1.6)/uCells/2.; vec2 lx=vec2(e.x,0.)*uCells/512., ly=vec2(0.,-e.y)*uCells/512.;
        float h0=relief(uv,L,F);
        float hx=relief(uv+vec2(e.x,0.),texture2D(tLayers,luv+lx),texture2D(tFx,luv+lx));
        float hy=relief(uv+vec2(0.,e.y),texture2D(tLayers,luv+ly),texture2D(tFx,luv+ly));
        normal=bumpWall(normal,h0,hx,hy,2.4*uDetail); }`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gEmit;")},t}var Vs=[[0,.015],[.02,.05],[.035,.052],[.05,.035],[.09,.06],[.13,.12],[.18,.155],[.225,.15],[.25,.115],[.27,.12],[.285,.1],[.3,.02]],gl=null;function af(s){let t=document.createElement("canvas");t.width=256,t.height=128;let e=t.getContext("2d",{willReadFrequently:!0});e.drawImage(s,0,0,256,128);let i=e.getImageData(0,0,256,128).data;gl=new Float32Array(256*128);for(let n=0;n<gl.length;n++)gl[n]=(i[n*4]*.5+i[n*4+1]*.5)/255}var De=.3;function of(s,t,e=1,i=0){let n=[],r=[],a=[],o=[],l=2*(s+t),c=.024/e,h=[];for(let m=0;m<Vs.length-1;m++){let v=e>.7?3:2;for(let f=0;f<v;f++){let g=f/v;h.push([Vs[m][0]*(1-g)+Vs[m+1][0]*g,Vs[m][1]*(1-g)+Vs[m+1][1]*g])}}h.push(Vs.at(-1));let u=[[-s/2,t/2,1,0,0,1,s],[s/2,t/2,0,-1,1,0,t],[s/2,-t/2,-1,0,0,-1,s],[-s/2,-t/2,0,1,-1,0,t]],d=0;for(let[m,v,f,g,_,S,y]of u){let T=Math.max(8,Math.round((y+De*2)/c)),w=n.length/3;for(let x=0;x<=T;x++){let b=x/T;for(let C=0;C<h.length;C++){let[R,L]=h[C],D=-R+b*(y+2*R),I=(d+D)/1.35+i*.37,O=R/De,B=Math.exp(-(((D-y/2)/.17)**2))+Math.exp(-((D/.15)**2))+Math.exp(-(((D-y)/.15)**2)),W=Math.sin(Math.PI*Math.min(1,Math.max(0,(O-.3)/.62))),z=gl[Math.floor((I%1+1)%1*256)%256+256*Math.min(127,Math.floor(O*127))],j=W>0?W*((z-.35)*.085+B*(.018+.05*z)):0,q=R+(O>.55?(O-.55)/.45*B*(.045+.035*Math.sin(D*40)):0)+(O>.9?(z-.5)*.03:0);if(n.push(m+f*D+_*q,v+g*D+S*q,L+j),r.push(I,O),o.push((d+Math.min(y,Math.max(0,D)))/l),x<T&&C<h.length-1){let K=w+x*h.length+C;a.push(K,K+h.length,K+1,K+1,K+h.length,K+h.length+1)}}}d+=y}let p=new Ce;return p.setAttribute("position",new te(n,3)),p.setAttribute("uv",new te(r,2)),p.setAttribute("along",new te(o,1)),p.setIndex(a),p.computeVertexNormals(),p}function lf(s){let t=new he({color:16777215,metalness:1,roughness:.4,envMapIntensity:1.9});return t.uniforms={tGilt:{value:s},uGilt:{value:0},uFlash:{value:0}},t.onBeforeCompile=e=>{Object.assign(e.uniforms,t.uniforms),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float along; varying vec2 vG; varying float vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=uv; vA=along;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D tGilt; uniform float uGilt,uFlash; varying vec2 vG; varying float vA; ${ii}
      float gm(vec2 u){ return luma(texture2D(tGilt,vec2(u.x,u.y)).rgb); }`).replace("#include <map_fragment>",`vec3 g3=texture2D(tGilt,vG).rgb; float hgt=luma(g3);
        float shine=smoothstep(-.03,.03,uGilt*1.06-vA-.02); shine=max(shine*.96,.0);
        float cav=smoothstep(.10,.55,hgt); float prof=smoothstep(.0,.13,vG.y)*mix(1.,.45,smoothstep(.16,.24,vG.y)*(1.-smoothstep(.24,.42,vG.y)));
        float ao=mix(.22,1.,cav)*mix(.35,1.,prof)*mix(1.,.5,smoothstep(.93,1.,vG.y));
        vec3 dull=vec3(.66,.42,.16)*(.55+.6*vnoise(vG*vec2(30.,9.))); vec3 gold=vec3(1.,.70,.27);
        diffuseColor.rgb=mix(dull,gold,shine)*ao; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.06,.025),(1.-cav)*.5*(1.-shine));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.46,.22,shine)+(1.-cav)*.25;").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(.72,1.,shine);").replace("#include <normal_fragment_maps>",`{ vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition); vec2 dux=dFdx(vG),duy=dFdy(vG);
        float h0=gm(vG),hx=gm(vG+dux)-h0,hy=gm(vG+duy)-h0; vec3 r1=cross(dpy,normal),r2=cross(normal,dpx); float det=dot(dpx,r1);
        vec3 gr=sign(det)*(hx*r1+hy*r2)*.05; normal=unit(abs(det)*normal-gr,normal); }`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.72,.3)*uFlash*hgt*.8;")},t}_l();Jn();Qr();_l();var ts=class{constructor(t=1){this.root=new _e;let e=[];for(let a=0;a<=22;a++){let o=a/22;e.push(new et(Math.max(1e-4,Math.sin(Math.PI*Math.pow(o,.8))*(1-.25*o)*.5+(o>.8?.05:0)),o*2.1-.5))}let i=new Gi(e,28),n=i.attributes.position;for(let a=0;a<n.count;a++){let o=1+.07*Math.sin(n.getY(a)*13+Math.atan2(n.getZ(a),n.getX(a))*5)+.05*Math.sin(n.getY(a)*31);n.setX(a,n.getX(a)*o),n.setZ(a,n.getZ(a)*o)}i.computeVertexNormals(),this.u={uLoad:{value:0},uGrime:{value:new It(.06,.035,.02)},uGold:{value:0},uWetC:{value:new It(1,1,1)}};let r=new he({color:13617338,roughness:.96,envMapIntensity:.5});r.onBeforeCompile=a=>{Object.assign(a.uniforms,this.u),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; uniform float uLoad,uGold; uniform vec3 uGrime,uWetC; ${ii}`).replace("#include <map_fragment>",`float an=abs(vO.x)+abs(vO.z)>1e-6?atan(vO.z,vO.x):0.; float fib=vnoise(vec2(an*7.,vO.y*22.))*.5+vnoise(vec2(an*19.+vO.y*6.,vO.y*9.))*.5; diffuseColor.rgb*=(.80+.28*fib)*uWetC;
        float side=smoothstep(-.35,.75,cos(an)-.5+uLoad*1.1); float up=1.-smoothstep(.55,1.2,vO.y); float st=side*up*smoothstep(0.,.25,uLoad+fib*.12)*min(1.,uLoad*1.5); diffuseColor.rgb=mix(diffuseColor.rgb,uGrime*(.6+.8*fib),st*.94);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.05,.046,.04)*(1.-uLoad*.7)+vec3(1.,.66,.2)*uGold*.55;")},this.bud=new Ht(i,r),this.bud.castShadow=!0,this.root.add(this.bud),this.stick=new Ht(new Pe(.5,.5,1,10).translate(0,.5,0),new he({color:13081179,roughness:.5,emissive:2101252})),this.stick.castShadow=!0,this.root.add(this.stick),this.spin=0,this.size=t}place(t,e,i,n=0){let r=e.clone().sub(t),a=r.length();r.normalize(),this.root.position.copy(t).addScaledVector(r,n),this.root.quaternion.setFromUnitVectors(new N(0,1,0),r),this.bud.scale.setScalar(i*1.45),this.bud.rotation.y=this.spin;let o=Math.max(.007,Math.min(.03,i*.24));this.stick.scale.set(o,a*1.12,o),this.stick.position.y=i*1.2}},yl=class{constructor(t,e,i,n){this.root=new _e;let r=new Nr({color:7147558,roughness:.82,sheen:1,sheenRoughness:.4,sheenColor:new It(.9,.25,.35)}),a=new he({color:3874836,roughness:.4}),o=this.plaster=new he({color:9271910,roughness:.7}),l=(m,v=20)=>new Gi(m.map(f=>new et(...f)),v),c=(m,v,f,g,_,S)=>{let y=new Ht(f,v);return y.position.set(g,_,S),y.castShadow=y.receiveShadow=!0,m.add(y),y},h=l([[0,0],[.13,0],[.13,.025],[.05,.05],[.022,.09],[.018,.45],[.026,.5],[.018,.55],[.018,.84],[.034,.87],[.034,.9],[.02,.92],[.045,.965],[.03,1],[0,1.015]]);this.ropes=e.map((m,v)=>{let f=new _e,g=i[v]/2+.25,_=3,S=1.15;for(let y=0;y<=_-1;y++)c(f,t,h,m-g+y*g,0,S);for(let y=0;y<_-1;y++){let T=m-g+y*g,w=new mn([0,.2,.5,.8,1].map(b=>new N(T+b*g,.86-.24*(1-(2*b-1)**2),S))),x=new Ht(new Hn(w,18,.021,8),r);x.castShadow=!0,f.add(x)}return this.root.add(f),f});let u=new fi(1.5,.15,.5,24,3,8),d=u.attributes.position;for(let m=0;m<d.count;m++){let v=d.getX(m),f=d.getY(m),g=d.getZ(m),_=Math.min(1,(.75-Math.abs(v))/.07,(.25-Math.abs(g))/.07);f>0&&d.setY(m,f-.05*(1-Math.max(0,_))**2-.018*Math.max(0,Math.cos(v*16.8)*Math.cos(g*25))**6)}u.computeVertexNormals();let p=l([[0,0],[.02,0],[.028,.03],[.018,.08],[.034,.2],[.022,.28],[.04,.34],[0,.35]],12);for(let m=1;m<e.length;m+=2){let v=new _e;c(v,r,u,0,.43,0),c(v,a,new fi(1.46,.05,.46),0,.345,0);for(let f of[-.66,.66])for(let g of[-.18,.18])c(v,t,p,f,0,g);v.position.set((e[m]+e[m-1])/2,0,3.1),this.root.add(v)}for(let m=1;m<e.length;m++)if(n(m)!==n(m-1)){let v=new _e,f=(e[m]-i[m]/2+e[m-1]+i[m-1]/2)/2;for(let[g,_,S,y]of[[.44,3.7,.3,2.3],[.6,.42,.4,.21],[.54,.08,.36,.46],[.56,.1,.38,4.08],[.66,.12,.46,4.19]])c(v,o,new fi(g,_,S),0,y,S/2);for(let g of[-.12,0,.12])c(v,o,new Pe(.035,.035,3.4,10),g,2.3,.3);v.position.x=f,this.root.add(v)}}update(t,e){this.ropes.forEach((i,n)=>{i.visible=n!==t||e})}},Ml=class{constructor(t=700){this.n=t,this.i=0,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t*2),this.life=new Float32Array(t),this.max=new Float32Array(t).fill(1),this.g=new Float32Array(t);let e=new Ce;e.setAttribute("position",new ri(this.p,3)),e.setAttribute("col",new ri(this.c,4)),e.setAttribute("sz",new ri(this.s,2)),this.mat=new $e({transparent:!0,depthWrite:!1,blending:Fs,blendSrc:Yn,blendDst:zr,uniforms:{uH:{value:800}},vertexShader:"attribute vec4 col; attribute vec2 sz; varying vec4 vC; varying float vK; uniform float uH; void main(){ vC=col; vK=sz.y; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=sz.x*uH/max(-m.z,.01); }",fragmentShader:"varying vec4 vC; varying float vK; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=length(p); float a; if(vK>1.5){ float r=max(abs(p.x)*abs(p.y)*9.+d*.7,d*.0); a=exp(-r*3.2)*1.6; } else a=1.-smoothstep(.35,1.,d); gl_FragColor=vec4(vC.rgb*a*vC.a,a*vC.a*(vK<.5?1.:0.)); }"}),this.mesh=new vr(e,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(t,e,i,n,r,a,o,l,c,h=0,u=0){let d=this.i++%this.n;this.p.set([t,e,i],d*3),this.v.set([n,r,a],d*3),this.c.set([...o,1],d*4),this.s.set([l,h],d*2),this.life[d]=this.max[d]=c,this.g[d]=u}update(t){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.c[e*4+3]=0;continue}this.life[e]-=t,this.v[e*3+1]-=this.g[e]*t;for(let n=0;n<3;n++)this.p[e*3+n]+=this.v[e*3+n]*t,this.v[e*3+n]*=1-1.1*t;let i=this.life[e]/this.max[e];this.c[e*4+3]=Math.max(0,Math.min(1,i*2.2))}for(let e of["position","col","sz"])this.mesh.geometry.attributes[e].needsUpdate=!0}},bl=class{constructor(){let t=new Ie(1,1,120,64);this.u={tFilm:{value:null},tGuide:{value:null},uCells:{value:new et},uA:{value:new Kt},uFront:{value:0},uZone:{value:0},uR:{value:9},uDual:{value:0},uFall:{value:0},uTense:{value:0},uFrom:{value:0}};let e=new he({roughness:.42,side:Ee,envMapIntensity:.7});e.onBeforeCompile=i=>{Object.assign(i.uniforms,this.u),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uCells; uniform vec4 uA; uniform float uFront,uR,uFall,uTense,uFrom; varying vec2 vC; varying float vD;`).replace("#include <beginnormal_vertex>","vec2 cel=vec2(uv.x,1.-uv.y)*uCells; vec2 ax=vec2(cos(uA.x),sin(uA.x)); float s0=dot(cel,ax); float dd=uFront-s0; vD=dd; vC=cel; float R=uR*(1.-.45*uTense); float th=clamp(dd/R,0.,3.6); vec3 objectNormal=vec3(ax.x*sin(th),-ax.y*sin(th),cos(th));").replace("#include <begin_vertex>",`float ext=max(0.,dd-3.6*R); float sp=uFront-R*sin(th)-cos(3.6)*0.+ext*.93; float hz=R*(1.-cos(th))+ext*.26; vec2 cc=cel+ax*(sp-s0);
          if(dd<0.){ cc=cel; hz=0.; } vec3 transformed=vec3((cc.x-uCells.x*.5)*${$t},-(cc.y-uCells.y*.5)*${$t},hz*${$t}+.004);
          transformed.y-=uFall*uFall*3.4; transformed.z+=uFall*.9; transformed.x+=sin(uFall*4.+cel.y*.01)*.12*uFall;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tFilm,tGuide; uniform vec2 uCells; uniform float uZone,uDual,uFall; varying vec2 vC; varying float vD; ${ii}`).replace("#include <map_fragment>",`vec2 fu=vec2(vC.x,uCells.y-vC.y)/uCells; vec3 f=texture2D(tFilm,fu).rgb; if(vD<0.) discard; float z=floor(texture2D(tGuide,(floor(vC)+.5)/512.).b*255.+.5); if(uDual>.5) z=1.+floor(vC.x*3./uCells.x); if(abs(z-uZone)>.4) discard;
          vec3 bk=vec3(.62,.47,.27)*(.75+.35*vnoise(vC*.6))*mix(vec3(1.),f*1.6,.35); diffuseColor.rgb=gl_FrontFacing?f:bk; if(h21(gl_FragCoord.xy)<uFall*uFall*1.1) discard;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*.10;")},this.mesh=new Ht(t,e),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.fall=0}},Sl=class{constructor(t,e,i){let n=xl(t,null,26,.9);n.deleteAttribute("skinIndex"),n.deleteAttribute("skinWeight"),this.ph=new Bn(new Float32Array(i*3),3),n.setAttribute("march",this.ph);let r=vl(e,null,null),a=r.onBeforeCompile;r.onBeforeCompile=o=>{a(o),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 march;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal.x*=march.y;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float leg=1.-smoothstep(.20,.30,position.y); float c=cos(march.x); transformed.x=mix(position.x,-.02+(position.x+.02)*c,leg); transformed.y+=abs(sin(march.x))*.035*(1.-leg)+leg*abs(sin(march.x))*.03;
          float lean=march.z*(position.y-.25); transformed.x+=lean*(1.-leg); transformed.x*=march.y;`),o.fragmentShader=o.fragmentShader.replace("if(!gl_FrontFacing)","if(false)").replace("normal=unit(normal-vec3(hx,hy,0.)*1.5*faceDirection,normal);","if(normal.z<0.) normal=-normal;")},this.mesh=new xr(n,r,i),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0,this.o=new Oe}set(t,e,i,n,r,a,o,l){let c=this.o;c.position.set(e,i,n),c.scale.setScalar(r),c.updateMatrix(),this.mesh.setMatrixAt(t,c.matrix),this.ph.setXYZ(t,a,o,l)}done(t){this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.ph.needsUpdate=!0}},p_=[[.8,.86,.84],[.42,.66,.92],[.98,.72,.22],[.62,.34,.86]],wl=class{constructor(t){this.root=new _e;let e=(d,p,m,v,f,g=this.root)=>{let _=new Ht(d,p);return _.position.set(m,v,f),_.castShadow=_.receiveShadow=!0,g.add(_),_},i=new he({color:4858900,roughness:.35,envMapIntensity:.9}),n=new he({color:12871994,metalness:1,roughness:.28}),r=new he({color:14208440,roughness:.95,side:Ee}),a=new he({color:15920352,roughness:1}),o=new he({color:13616560,roughness:.4});for(let d of[-.24,.24])for(let p of[-.15,.15])e(new Pe(.011,.011,.74,10),t,d,.42,p),e(new Dr(.032,.012,8,18),t,d,.04,p),e(new Vi(.02,12,8),t,d,.8,p);for(let d of[.25,.68]){e(new fi(.52,.02,.34),i,0,d,0);for(let p of[-.165,.165])e(new Pe(.007,.007,.5,8).rotateZ(Math.PI/2),t,0,d+.06,p);for(let p of[-.25,.25])e(new Pe(.007,.007,.33,8).rotateX(Math.PI/2),t,p,d+.06,0)}e(new Gi([[.001,0],[.1,0],[.15,.07],[.165,.12],[.155,.12],[.14,.07],[.001,.012]].map(d=>new et(...d)),32),n,0,.262,0);let l=e(new Pe(.05,.045,.12,24,1,!0),o,-.17,.75,-.05);o.side=Ee;for(let d=0;d<5;d++){let p=new _e;p.position.set(-.17+.02*Math.cos(d*1.3),.7,-.05+.02*Math.sin(d*1.3)),p.rotation.set(.16*Math.sin(d*1.3),0,-.17*Math.cos(d*1.3)),this.root.add(p),e(new Pe(.004,.004,.22,6),i,0,.11,0,p),e(new Vi(.014,10,8).scale(1,1.7,1),a,0,.23,0,p)}let c=[[.001,0],[.038,0],[.042,.01],[.042,.085],[.016,.115],[.013,.15],[.018,.155]].map(d=>new et(...d));this.bottles=p_.map((d,p)=>{let m=new _e;m.position.set(-.06+p*.095,.69,.05-p%2*.07),this.root.add(m);let v=new he({color:new It(...d),roughness:.08,metalness:0,transparent:!0,opacity:.78,emissive:new It(...d).multiplyScalar(.1),envMapIntensity:2.4,side:Ee});e(new Gi(c,28),v,0,0,0,m),e(new Pe(.013,.011,.03,12),i,0,.165,0,m);let f=e(new Pe(.0432,.0432,.04,20,1,!0,-.8,1.6),r,0,.048,0,m);return f.castShadow=!1,{g:m,m:v}});let h=new Ie(.17,.3,14,18),u=h.attributes.position;for(let d=0;d<u.count;d++){let p=u.getX(d),m=u.getY(d);u.setZ(d,.018*Math.sin(p*60+m*5)*(.5-m*1.5)+(m>.11?-(m-.11)*1.2:0))}h.computeVertexNormals(),e(h,r,.12,.6,.185)}update(t,e){let i=[1,t.rank("AMMONIA"),t.rank("SPIRITS"),t.rank("GEL")];this.bottles.forEach((n,r)=>{n.g.visible=i[r]>0;let a=t.solvent===r?1:0;n.k=(n.k??0)+(a-(n.k??0))*.12,n.g.position.y=.69+n.k*(.045+.006*Math.sin(e*2.4)),n.m.emissiveIntensity=1+n.k*5})}};var Tn=[null,{name:"Suds",c:[.75,.95,1]},{name:"Fizz",c:[.45,1,.75]},{name:"Weep",c:[.95,.85,.35]},{name:"Creep",c:[.75,.45,1]},{name:"Poultice",c:[.95,.6,.75]},{name:"Smoulder",c:[1,.42,.1]}],m_={cherub:"putto",soldiers:null},g_=[.18,.06],x_=["duchess","lobster","cherub","soldiers","maid","astronomer","cat","sisters","poet","augusta"],df={duchess:.92,lobster:.62,cherub:.5,maid:.84,astronomer:.86,cat:.52,sisters:.84,poet:.86,augusta:.86},Ke=(s=0,t=0,e=0)=>new N(s,t,e),fe=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i));function ff(s){let t=document.createElement("canvas");t.width=620,t.height=100;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,620,100);i.addColorStop(0,"#8d6428"),i.addColorStop(.45,"#c79a4e"),i.addColorStop(1,"#7d5620"),e.fillStyle=i,e.fillRect(0,0,620,100),e.strokeStyle="#4b3010",e.lineWidth=3,e.strokeRect(9,9,602,82);for(let r of[22,598])e.beginPath(),e.arc(r,50,5,0,7),e.fillStyle="#4b3010",e.fill();e.font="40px Fell, serif",e.textAlign="center",e.textBaseline="middle",e.fillStyle="#e8c98a",e.fillText(s,310,54,530),e.fillStyle="#2f1c08",e.fillText(s,310,52,530);let n=new pn(t);return n.colorSpace=ze,n.anisotropy=4,n}function v_(){let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.62)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new pn(s)}var El=(s,t)=>s>=480&&(t<=480||s<=760&&t<=560&&s>t)?"low":s<=760?"slim":"",Tl=class{constructor(t,e,i){this.st=t,this.sim=e,this.tex=i,this.group=new _e,t.scene.add(this.group),this.x=[];let n=0;Yt.forEach((l,c)=>{let h=l.w*$t;c&&(n+=Yt[c-1].w*$t/2+h/2+1.75+(c===5||c===10||c===15?1.6:0)),this.x.push(n)}),this.x[18]+=3,this.y=Yt.map(l=>l.h*$t>2.3?1.98:2.02),this.hung=new Map,this.puppets=new Map,this.cur=-1,this.mode="work",this.walk=0,this.mat=_h(),this.mat.uniforms.tCrackle.value=i.crackle;let r=()=>{let l=new di(new Uint8Array(1048576),512,512,ci);return l.minFilter=l.magFilter=He,l.needsUpdate=!0,l};this.L=r(),this.F=r(),this.G=r(),this.G.minFilter=this.G.magFilter=we,this.mat.uniforms.tLayers.value=this.L,this.mat.uniforms.tFx.value=this.F,this.pic=new Ht(new Ie(1,1),this.mat),this.pic.receiveShadow=!0,this.group.add(this.pic),this.swab=new ts,this.swab2=new ts,this.swab2.root.visible=!1,this.group.add(this.swab.root,this.swab2.root),this.sparks=new Ml,this.group.add(this.sparks.mesh),this.film=new bl,this.film.u.tGuide.value=this.G,this.group.add(this.film.mesh);let a=(()=>{let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),h=c.createLinearGradient(0,0,128,0);h.addColorStop(0,"#f2dcb0"),h.addColorStop(.22,"#c69a5c"),h.addColorStop(.5,"#7d5329"),h.addColorStop(1,"#4a2e16"),c.fillStyle=h,c.fillRect(0,0,128,128);for(let d=0;d<128;d+=3)c.fillStyle=`rgba(60,34,12,${.1+.1*Math.random()})`,c.fillRect(d,0,1,128),c.fillRect(0,d,128,1);for(let d=0;d<60;d++)c.fillStyle=`rgba(${d%2?"255,240,205":"70,40,16"},.22)`,c.fillRect(Math.random()*128,Math.random()*128,2+Math.random()*7,1.5);let u=new pn(l);return u.colorSpace=ze,u})();this.tabs=Array.from({length:6},(l,c)=>{let h=new Ie(1,1,18,8),u=h.attributes.position,d=.25,p=.062;for(let v=0;v<u.count;v++){let f=u.getX(v)+.5,g=u.getY(v)*2,_=(1-f)*d/p,S=1+.1*Math.sin(f*23+c*2+(g>0?1.7:0))+.06*Math.sin(f*51+c),y=(.012+.105*f**.75)*S;u.setXYZ(v,.05-p*Math.sin(Math.min(_,2.7))+Math.max(0,_-2.7)*p*.9,g*y+(1-f)*.015,p*(1-Math.cos(Math.min(_,2.7)))+.004+Math.max(0,_-2.7)*p*.25)}h.computeVertexNormals();let m=new Ht(h,new he({map:a,roughness:.55,side:Ee,emissive:16760944,emissiveMap:a,emissiveIntensity:.1}));return m.visible=!1,m.castShadow=!0,this.group.add(m),m});let o=new zi({color:new It(2.4,2.1,1.2)});this.stars=Array.from({length:5},()=>{let l=new Hi;for(let h=0;h<10;h++){let u=h*Math.PI/5+Math.PI/2,d=h%2?.021:.052;h?l.lineTo(Math.cos(u)*d,Math.sin(u)*d):l.moveTo(Math.cos(u)*d,Math.sin(u)*d)}let c=new Ht(new Lr(l),o.clone());return c.visible=!1,this.group.add(c),c}),this.trolley=new wl(t.brass),this.group.add(this.trolley.root),this.furniture=new yl(t.brass,this.x,Yt.map(l=>l.w*$t+2*De),l=>l<5?0:l<10?1:l<15?2:3),this.group.add(this.furniture.root),this.time=0,this.zoom=1,this.out=0,this.inset=[0,0,0,0],this.voice={},this.coming=null,this.drops=[],this.tip=Ke(),this.handAt=Ke(0,0,.3),this.lens=0,this.glow=0,this.gilt=0,this.depth=0,this.arm=null,this.armFade=1}cx(t){return this.x[t]}at(t,e,i=.02,n=Ke()){let r=Yt[this.cur];return n.set(this.x[this.cur]+(t-r.w/2)*$t,this.y[this.cur]-(e-r.h/2)*$t,i)}pick(t,e){let i=Yt[this.cur];if(!i)return null;let n=Ke(t,e,.5).unproject(this.st.cam),r=this.st.cam.position;n.sub(r);let a=(.015-r.z)/n.z;return a<0?null:(n.multiplyScalar(a).add(r),[(n.x-this.x[this.cur])/$t+i.w/2,i.h/2-(n.y-this.y[this.cur])/$t])}async figure(t){let e=m_[t]??t;if(!rn.figures[e])return null;if(this.puppets.has(t))return this.puppets.get(t);let i=(async()=>{let r=rn.figures[e],[a,o]=await Promise.all([Le(`fig-${e}.webp`),r?.box?Le(`talk-${e}.webp`):null]),l=ke(a);l.generateMipmaps=!0;let c=new Qn(e,a,l,r,o?ke(o):null,this.st.T.grid);if(r?.lap){let h=await Le(`lap-${e}.webp`);c.lap=new ea(h,ke(h),r.lap,e==="founder",this.st.T.grid*.7|0),c.root.add(c.lap.root)}return c.id=t,c.root.visible=!1,this.group.add(c.root),c})();this.puppets.set(t,i);let n=await i;return this.puppets.set(t,n),n}pup(t){let e=this.puppets.get(t);return e instanceof Promise?null:e}plateName(t){return t===14&&this.sim.arr("done",14)?"The Night Shift":Yt[t].title}async hang(t){if(t<0||t>18||this.hung.has(t))return this.hung.get(t);let e=Yt[t],i=e.w*$t,n=e.h*$t,r=new _e;r.position.set(this.x[t],this.y[t],0);let a=lf(this.tex.gilt),o=new Ht(of(i,n,this.st.T.frame,t),a);o.castShadow=o.receiveShadow=!0,r.add(o);let l=new Ht(new fi(.62,.1,.02),[0,1,2,3,4,5].map(h=>h===4?new he({map:ff(this.plateName(t)),roughness:.38,metalness:.25}):this.st.brass));l.position.set(0,-n/2-.43,.014),r.add(l);let c={g:r,fr:o,m:a,i:t,plaque:l,pic:null,dust:0,sconces:[this.st.addSconce(this.x[t]-i/2-.88)]};return this.hung.set(t,c),this.group.add(r),(t===18||Yt[t+1]&&(t===4||t===9||t===14))&&c.sconces.push(this.st.addSconce(this.x[t]+i/2+.9)),c}async dress(t,e){let i=this.hung.get(t);if(!i||i.state===e)return;i.state=e;let n=Yt[t];if(t===14&&e==="done"&&!i.named&&(i.named=!0,i.plaque.material[4].map=ff(this.plateName(14))),i.pic&&(i.pic.visible=e!=="easel",e==="easel")||e==="easel")return;if(!i.pic){let h=_h();h.uniforms.tCrackle.value=this.tex.crackle,h.uniforms.uCells.value.set(n.w,n.h),i.pic=new Ht(new Ie(n.w*$t,n.h*$t),h),i.pic.receiveShadow=!0,i.g.add(i.pic)}let r=i.pic.material.uniforms,a=640/Math.max(n.w,n.h);e==="dirty"?r.tLayers.value=this.filth??=(()=>{let u=new Uint8Array(16384);for(let p=0;p<4096;p++)u.set([150+Math.random()*60,120,110,0],p*4);let d=new di(u,64,64);return d.minFilter=d.magFilter=He,d.needsUpdate=!0,d})():r.tLayers.value=this.clear??=(()=>{let h=new di(new Uint8Array(4),1,1);return h.needsUpdate=!0,h})();let o=this.sim.arr("choice",t)===1,l=o?n.art+"-film":n.art,c=await Le(l+".webp");i.state===e&&(r.tBase.value=ke(c,{w:Math.round(n.w*a),h:Math.round(n.h*a)}),r.tEmpty.value=r.tBase.value,e==="done"&&rn.canvases[n.art].empty&&!o&&(r.tEmpty.value=ke(await Le(n.art+"-empty.webp"),{w:Math.round(n.w*a),h:Math.round(n.h*a)}),r.uOut.value=1),e==="done"&&rn.canvases[n.art].film&&!o&&!this.sim.arr("found",t)&&this.cover(t,r))}async cover(t,e){let i=Yt[t];if([10,11,13,17].includes(t))return;let n=await vh(i.art,i.w,i.h),r=new Uint8Array(512*512*4);for(let o=0;o<r.length;o+=4)n[o+2]===6&&(r[o+3]=255);let a=new di(r,512,512);a.minFilter=a.magFilter=He,a.needsUpdate=!0,e.tLayers.value=a,e.tFilm.value=ke(await Le(i.art+"-film.webp"),{w:i.w,h:i.h}),e.uFilmOn.value=1}async load(t){let e=Yt[t],i=rn.canvases[e.art],[n,r,a,o]=await Promise.all([Le(e.art+".webp"),i.empty?Le(e.art+"-empty.webp"):null,i.film?Le(e.art+"-film.webp"):null,vh(e.art,e.w,e.h)]);return{b:n,e:r,f:a,g:o}}async mount(t){let e=Yt[t],i=await this.load(t),n=this.mat.uniforms;await this.hang(t);for(let a of["tBase","tEmpty","tFilm"]){let o=n[a].value;o?.isTexture&&o.image?.width>1&&o.dispose()}n.tBase.value=ke(i.b),n.tEmpty.value=i.e?ke(i.e):n.tBase.value,n.tFilm.value=i.f?ke(i.f):n.tBase.value,n.uFilmOn.value=i.f?1:0,this.G.image.data.set(i.g),this.G.needsUpdate=!0;let r=this.hung.get(this.cur);this.cur=t,r&&r.i!==t&&this.dress(r.i,this.sim.arr("done",r.i)?"done":"dirty"),this.dress(t,"easel"),n.uCells.value.set(e.w,e.h),this.film.u.uCells.value.set(e.w,e.h),this.film.u.tFilm.value=n.tFilm.value,this.film.mesh.position.set(this.x[t],this.y[t],0),this.pic.geometry.dispose(),this.pic.geometry=new Ie(e.w*$t,e.h*$t,t===15?96:1,t===15?60:1),this.pic.position.set(this.x[t],this.y[t],0),this.out=0,this.sitter=null,this.act=t<5?0:t<10?1:t<15?2:3,this.st.room(this.museum?4:this.act),this.perch=null,this.gilt=0,this.falling=0;for(let[a,o]of this.hung)Math.abs(a-t)>3&&(this.group.remove(o.g),o.fr.geometry.dispose(),o.sconces.forEach(l=>this.st.sconces.remove(l)),this.hung.delete(a));return(async()=>{for(let o of[t+1,t-1,t+2,t-2])Yt[o]&&o!==18&&(await this.hang(o),await this.dress(o,this.sim.arr("done",o)?"done":"dirty"));Yt[t+1]&&this.load(t+1).catch(()=>{})})().catch(()=>{}),this.st.wallMat.uniforms.uBox.value.set(this.x[t],this.y[t],e.w*$t/2+De,e.h*$t/2+De),i.e&&!this.sim.staff(e.sitter===99?9:e.sitter,"awake")&&this.figure({bishop:"sisters",hunt:"poet"}[Yt[t].art]??Yt[t].art).catch(()=>{}),this.upload(!0),i.g}upload(t){let e=this.sim,i=this.st.r.getContext(),n=bt.PLANE;if(t){this.L.image.data.set(e.cells.subarray(0,n)),this.F.image.data.set(e.cells.subarray(n,n*2)),this.L.needsUpdate=this.F.needsUpdate=!0;for(let h=0;h<64;h++)e.setArr("rows",h,0);return}let r=this.st.r.properties,a=r.get(this.L).__webglTexture,o=r.get(this.F).__webglTexture;if(!a||!o)return;let l=-1,c=[];for(let h=0;h<=64;h++)h<64&&e.arr("rows",h)>0?(e.setArr("rows",h,0),l<0&&(l=h)):l>=0&&(c.push([l,h]),l=-1);if(c.length){this.st.r.state.activeTexture(i.TEXTURE0),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_ALIGNMENT,4);for(let[h,u]of[[a,0],[o,n]]){this.st.r.state.bindTexture(i.TEXTURE_2D,h);for(let[d,p]of c)i.texSubImage2D(i.TEXTURE_2D,0,0,d*8,512,(p-d)*8,i.RGBA,i.UNSIGNED_BYTE,e.cells,u+d*8*2048)}this.st.r.state.unbindTexture()}}frameFinal(t){let e=this.mat.uniforms;for(let i of["tBase","tEmpty","tFilm"])e[i].value=t;e.uFilmOn.value=0,e.uGlow.value=0,this.final=!0,this.L.image.data.fill(0),this.F.image.data.fill(0),this.L.needsUpdate=this.F.needsUpdate=!0,this.mode="final"}frameShot(t,e,i){let n=Yt[this.cur],r=n.w*$t,a=n.h*$t,[o,l,c,h]=this.inset,u=Math.max(80,e-o-l),d=Math.max(80,i-c-h),p=this.st.cam,m=Math.tan(p.fov*Math.PI/360),v=u/d,f=v>r/a*1.32,g=r+2*De+(f?1.45:.16),_=a+2*De+(f?.62:this.perchTop?.92:.28),S=El(e,i);S==="low"&&(_=a+1.15*De);let y=Math.max(_/(2*m*d/i),g/(2*m*p.aspect*u/e))/this.zoom,T=this.x[this.cur],w=this.y[this.cur]+(El(e,i)==="low"?.02:f?-.12:this.perchTop?.3:.03),x=T,b=w,C=y,R=(o-l)/e,L=(c-h)/i;if(this.mode==="walk"){if(T=this.walkX-3.1,C=4.7,w=1.9,x=this.walkX+1.6,b=1.85,e<i){let B=0;this.x.forEach((W,z)=>{Math.abs(W-this.walkX)<Math.abs(this.x[B]-this.walkX)&&(B=z)}),C=Math.max(4.2,(Yt[B].w*$t+2*De+.3)/(2*m*p.aspect)),T=this.walkX-.9,x=this.walkX,b=1.6}R=L=0}if(this.mode==="pull"&&(C=y*1.6,w=1.9,T-=1.9,x+=.9),this.mode==="admire"){let B=this.cur?1:-1,W=Math.max(4.1,y*1.12);v>1?(T+=B*W*.5,C=W,w=1.62,x-=B*.62,b=Math.min(b,1.78)):(T+=B*W*.24,C=W*1.12,w=1.7,x-=B*.1)}if(this.mode==="final"){let B=S==="slim"?0:1;C=y*(B?1.75:1.12),T+=B*(S==="low"?1.1:.55),x=T,w=b=B?1.95:1.42}this.push&&(C*=1-.16*this.push,w+=.05*this.push),this.cut&&(t=Math.max(t,.1));let D=this.cut?1e3:this.mode==="work"?3.4:this.mode==="admire"?1.5:2.2;this.cut=!1;let I=this.st,O=this.calm?0:1;I.eye.set(fe(I.eye.x,T+Math.sin(this.time*.21)*.03*O+(this.lx??0),D,t),fe(I.eye.y,w+Math.sin(this.time*.17)*.02*O+(this.ly??0),D,t),fe(I.eye.z,C,D,t)),I.aim.set(fe(I.aim.x,x,D,t),fe(I.aim.y,b,D,t),0),this.sx=fe(this.sx??R,R,5,t),this.sy=fe(this.sy??L,L,5,t),p.updateProjectionMatrix(),p.projectionMatrix.elements[8]=-this.sx,p.projectionMatrix.elements[9]=this.sy,p.projectionMatrixInverse.copy(p.projectionMatrix).invert(),this.sideRoom=f}seats(){let t=Yt[this.cur],e=t.w*$t/2+De,i=t.h*$t/2+De,n=this.x[this.cur],r=this.y[this.cur];return this.sideRoom?[[n-e-.5,.58,.62,.3,1],[n+e+.56,.58,.56,-.3,1],[n+e+1.36,.58,.86,-.42,1],[n-e-2.15,.58,.98,.42,1],[n+e+2.1,.58,1.2,-.5,1],[n-e-1.3,.58,1.5,.5,1]]:[[n-e*.6,r+i-.03,.05,.16,0],[n+e*.6,r+i-.03,.05,-.16,0],[n,r+i-.03,.05,0,0],[n-e*.3,r+i-.03,.03,.08,0],[n+e*.3,r+i-.03,.03,-.08,0],[n+e*.86,r+i-.03,.03,-.2,0]]}seated(){let t=this.sim,e=new Map,i=this.seats();for(let[n,r]of[["duchess",0],["maid",4],["astronomer",5],["sisters",7],["poet",8],["augusta",9]])t.staff(r,"awake")>0&&(t.staff(r,"post")===1||t.staff(r,"post")===0&&t.has("OPENHOUSE"))&&t.rule!==1&&e.set(n,i[Math.min(e.size,i.length-1)]);return e}size(t,e){return(df[t.id]??.85)*(e&&!e[4]?.74:1)}sitAt(t,e,i){let n=t.lap;return n?e+(.3*n.h*(i[4]?1:.66)-n.up)*this.size(t,i)+.03:e}stool(t,e,i){if(!e?.[4])t.stool&&(t.stool.visible=!1),t.blob&&(t.blob.visible=!1);else if(!t.stool){let r=t.stool=new _e,a=new he({color:7028770,roughness:.55}),o=new Ht(new Pe(.23,.21,.05,28),a);o.position.y=.555,r.add(o);for(let l=0;l<3;l++){let c=l*2.094+.5,h=new Ht(new Pe(.019,.026,.58,8),a);h.position.set(Math.cos(c)*.17,.27,Math.sin(c)*.17),h.rotation.set(Math.sin(c)*.13,0,-Math.cos(c)*-.13),r.add(h)}r.traverse(l=>{l.isMesh&&(l.castShadow=l.receiveShadow=!0)}),this.group.add(r)}t.stool&&e?.[4]&&(t.stool.visible=i>.3,t.stool.position.set(e[0],e[1]-.58,e[2]-.02),t.stool.scale.setScalar(Math.min(1,i*1.2))),t.shade||(t.shade=new Ht(new Ie(1,1),new zi({map:this.softTex??=v_(),transparent:!0,depthWrite:!1,color:0})),t.shade.renderOrder=1,this.group.add(t.shade));let n=t.shade;if(n.visible=!!e&&i>.2,n.visible){let r=this.size(t,e);e[4]?(n.rotation.set(-Math.PI/2,0,0),n.position.set(e[0],.012,e[2]+.06),n.scale.set(r*1.25,.85,1),n.material.opacity=.62*i):(n.rotation.set(-.12,0,0),n.position.set(e[0]+.015,e[1]-.16,.185),n.scale.set(r*.98,.42,1),n.material.opacity=.72*i)}}perches(){let t=Yt[this.cur],e=t.w*$t/2+De,i=t.h*$t/2+De,n=this.x[this.cur],r=this.y[this.cur],a=[[-e*.62,i-.1,.1],[e*.62,i-.1,-.1],[0,i-.1,0],[-e*.3,i-.1,.04],[e*.3,i-.1,-.04]],o=[[-e+.12,-i*.04,.66],[e-.12,-i*.04,-.66],[-e+.12,-i*.78,.56],[e-.12,-i*.78,-.56],[0,i-.1,0]];return(this.sideRoom?o:a).map(([l,c,h])=>[n+l,r+c,h])}update(t,e){let i=this.sim,n=this.st,r=this.mat.uniforms,a=Yt[this.cur];if(this.time+=t,!a)return;this.upload(!1),r.uTime.value=this.time,r.uMix.value=i.mix;let o=Tn[i.mix];o&&r.uReact.value.setRGB(...o.c);let l=[2,6,12,15].includes(this.cur),c=1-i.left/i.total_dirt;this.glow=fe(this.glow,l&&i.finish>0?.42:l?Math.max(0,c-.45)*.4:this.cur===18?.55*c:.03,1.2,t),r.uGlow.value=this.glow,r.uHunt.value=fe(r.uHunt.value,i.finish<=0&&!i.save_mark?Math.max(0,Math.min(1,(.115-i.left/i.total_dirt)/.05)):0,2,t);let h=0;for(let p of[2,6,12,15])i.arr("done",p)&&h++;n.dayK=fe(n.dayK??0,h*.1+this.glow*.3,1,t),n.day.position.set(this.x[this.cur],2,1.2),n.day.intensity=this.glow*5,this.lens=fe(this.lens,e.lens?i.has("N_LENS")?104:56:0,9,t),r.uLens.value.set(i.x/a.w,1-i.y/a.h,this.lens,0);let u=Math.min(1,i.spot_time)*(i.spot_time>0&&i.finish<=0?1:0);r.uSpot.value.set(i.spot_x/a.w,1-i.spot_y/a.h,i.spot_r*(1+.03*Math.sin(this.time*5)),u),this.gilt=fe(this.gilt,i.gilt,4,t);let d=this.hung.get(this.cur);d&&(d.m.uniforms.uGilt.value=i.finish>=1||i.arr("done",this.cur)?Math.max(this.gilt,.999):this.gilt,d.m.uniforms.uFlash.value*=Math.exp(-t*2));for(let[p,m]of this.hung)if(p!==this.cur&&m.pic){let v=m.pic.material.uniforms;v.uDust.value=m.state==="done"?i.arr("dust",p):0,v.uGlow.value=m.state==="done"&&[2,6,12,15].includes(p)?.55:m.state==="done"&&(this.museum||this.mode==="walk"||this.mode==="admire")?.38:.02,m.m.uniforms.uGilt.value=m.state==="done"?1:0}this.st.setLamp(this.x[this.cur],this.y[this.cur],a.w*$t,a.h*$t,e.rake?i.lamp:3.95,fe(this.st.low??0,e.rake?1:0,5,t)),n.candle[0].position.set(this.x[this.cur]-a.w*$t/2-.88,3,.45),n.candle[1].position.set(this.x[this.cur]+a.w*$t/2+.9,3,.45),this.depth=fe(this.depth,this.cur===15&&this.inside?1:0,1.5,t),r.uDepth.value=this.depth;{let p=this.trolley.root;p.visible=this.sideRoom&&this.mode!=="none";let m=this.x[this.cur]-a.w*$t/2-De-1.36;p.position.set(Math.abs(p.position.x-m)>6?m:fe(p.position.x,m,3,t),0,.62),p.rotation.y=.16+(m-p.position.x)*.05,this.trolley.update(i,this.time)}this.furniture.update(this.cur,this.mode==="walk"||this.mode==="final"),this.hands(t,e),this.peel(t),this.crew(t),this.extras(t),this.sparks.update(t),this.sparks.mat.uniforms.uH.value=n.H*1.6}hands(t,e){let i=this.sim,n=this.st,r=this.swab,a=Yt[this.cur],o=i.radius*$t*(this.cur===15?2.3-1.6*i.y/a.h:1),l=i.down>0||i.glide>0;this.at(i.x,i.y,0,this.tip),this.tip.z=-.1*0,this.lift=fe(this.lift??0,l?0:.07,16,t);let c=i.press,h=n.cam,u=.42,d=Ke(0,-1+2*(this.inset?.[3]??0)/innerHeight*.55,.5).unproject(h).sub(h.position),p=h.position.y+d.y*(u-h.position.z)/d.z,m=this.y[this.cur]-a.h*$t/2-De,v=1-i.y/a.h,f=Math.max(p+.24,Math.min(this.tip.y-.3,Math.min(m+.06+v*.3,p+.8))),g=Ke(this.tip.x+.16+(this.tip.y-f)*.2-(i.x/a.w-.5)*.22,f,u),_=g.clone().sub(this.tip).normalize(),S=g.distanceTo(this.tip);this.handAt.lerp(g,1-Math.exp(-t*26));let y=i.side*2.1+(i.load>0?i.load*.3:0);r.spin=fe(r.spin,y,15,t),r.root.visible=this.mode==="work"&&!e.hideHand&&!(e.lens&&!l),r.u.uLoad.value=fe(r.u.uLoad.value,i.in_retouch?0:i.load,20,t);let T=i.top_layer,w=[[.05,.042,.04],[.2,.105,.04],[.46,.27,.06],[.35,.22,.15]][T]??[.1,.07,.04];r.u.uGrime.value.lerp(new It(...w),.06),r.u.uGold.value=fe(r.u.uGold.value,i.fresh>0?1:0,8,t),r.place(this.tip,this.handAt,o*(i.has("WAD")?.8:1)*(1-.12*c),this.lift+o*.25);let x=i.has("BOTH")||i.has("TWIN");if(this.swab2.root.visible=x&&r.root.visible&&l,x){let C=i.clock*9,R=i.has("BOTH")?this.at(a.w-i.x,i.y,0):this.at(i.x+Math.cos(C)*i.radius*1.7,i.y+Math.sin(C)*i.radius*1.7,0);this.swab2.u.uLoad.value=r.u.uLoad.value,this.swab2.u.uGrime.value.copy(r.u.uGrime.value),this.swab2.spin=-r.spin;let L=i.has("BOTH")?R.clone().add(Ke(-_.x*S,_.y*S,_.z*S)):this.handAt;this.swab2.place(R,L,o*.8,o*.25)}!this.arm&&!this.armP&&(this.armP=(async()=>{let C=await Le("fig-forearm.webp"),R=new Qn("forearm",C,ke(C),null,null,72);this.group.add(R.root),R.root.traverse(L=>{L.material&&(L.material.depthTest=!1,L.renderOrder=5)}),this.swab.root.traverse(L=>{L.renderOrder=6}),this.arm=R})().catch(()=>{}));let b=this.arm;if(b){b.root.visible=r.root.visible;let C=1.02,[R,L]=g_,D=-.04+(i.x/a.w-.5)*.16+i.vx*5e-5,I=(R-.5)*b.asp*C,O=(1-L)*C;b.root.scale.setScalar(C),b.root.rotation.z=fe(b.root.rotation.z,D,10,t);let B=Math.cos(b.root.rotation.z),W=Math.sin(b.root.rotation.z);b.root.position.set(this.handAt.x-(I*B-O*W),this.handAt.y-(I*W+O*B),this.handAt.z-.03),b.flat=1,b.update(t,{});let z=l?Math.min(1,Math.hypot(i.vx,i.vy)/500):0;b.bones.handR.rotation.z=fe(b.bones.handR.rotation.z,(i.roll_lock>0?.2:0)-i.vx*16e-5+Math.sin(this.time*1.3)*.012,14,t),b.bones.foreR.rotation.z=fe(b.bones.foreR.rotation.z,i.vx*1e-4,9,t),b.bones.handR.rotation.y=fe(b.bones.handR.rotation.y,i.vy*2e-4*z,9,t);let j=l&&e.ghost?.4:1;this.armFade=fe(this.armFade,j,8,t),b.mat.uniforms.uFadeP.value=this.armFade>.97?1:this.armFade}}peel(t){let e=this.sim,i=this.film,n=e.pulling,r=[10,11,13].includes(this.cur);n>=0?(this.falling=0,i.mesh.visible=!0,i.u.uDual.value=r?1:0,i.u.uZone.value=n+1,i.u.uA.value.x=e.patch(n,"angle"),i.u.uFront.value=e.patch(n,"front"),i.u.uTense.value=fe(i.u.uTense.value,Math.min(1,e.patch(n,"tension")),12,t),i.u.uR.value=10,i.u.uFall.value=0,this.lastPull=n):i.mesh.visible&&(this.falling+=t*1.15,i.u.uFall.value=this.falling,this.falling>1&&(i.mesh.visible=!1)),this.tabs.forEach((a,o)=>{let l=e.patch(o,"state")===2&&e.finish<=0;if(a.visible=l,l){this.at(e.patch(o,"tab_x"),e.patch(o,"tab_y"),.02,a.position),a.rotation.z=-e.patch(o,"angle");let c=Math.sin(this.time*4);a.scale.set(1+.1*c,1,1+.28*c),a.material.emissiveIntensity=.16+.12*c}})}crew(t){let e=this.sim,i=this.st,n=Yt[this.cur],r=this.perches(),a=0,o=this.seated(),l=this.seats(),c=["duchess","lobster","cherub","soldiers","maid","astronomer","cat","sisters","poet","augusta"],h=!1;c.forEach((u,d)=>{let p=e.staff(d,"awake")>0,m=e.staff(d,"post"),v=p&&e.rule!==1&&(m===1||m===0&&e.has("OPENHOUSE"))&&this.mode!=="none"&&(this.mode!=="final"||u==="cat");if(d===3){this.march(v&&e.finish<=0,t);return}let f=this.pup(u);if(p&&!f&&(v||m===2)){this.puppets.has(u)||this.figure(u).catch(()=>{});return}if(!f||f===this.sitter){v&&!["lobster","cherub","cat"].includes(u)&&a++;return}f.show??=0;let g=u==="lobster"||u==="cherub"||u==="cat",_=null;if(!v&&p&&m===2){let D=e.staff(d,"canvas"),I=this.hung.get(D);I&&D!==this.cur&&e.staff(d,"busy")>0&&(_=I)}let S=e.foe_on>0&&this.sideRoom&&v&&o.get(u)?.[0]===l[1][0],y=(v||_)&&!S?1:0,T=v?"here":_?"r"+_.i:f.where;if(f.where!==T&&f.show>.02?f.show=Math.max(0,f.show-t*4):(f.where=T,f.show=fe(f.show,y,y?5:8,t)),f.root.visible=f.show>.02,!f.root.visible){f.stool&&(f.stool.visible=!1),f.shade&&(f.shade.visible=!1),v&&!g&&a++;return}let w=this.voice[u]??0,x={talk:w,talk2:u==="sisters"?this.voice.sisters2??0:0},b=(f.lap&&v?this.size(f,o.get(u)):df[u])*(.35+.65*f.show);f.root.scale.setScalar(b),f.flat=.9;let C=e.staff(d,"x"),R=e.staff(d,"y"),L=this.at(C,R,.03);if(_&&T!=="here"){let D=Yt[_.i],I=D.w*$t/2+De,O=D.h*$t/2+De,B=e.staff(d,"sweep")%1;f.root.position.set(this.x[_.i]+(B-.5)*I*1.3,this.y[_.i]+(g?O*.5*Math.sin(B*9):O-.12)-(1-f.show)*.5,g?.2:.03),f.root.rotation.set(.12,0,Math.sin(this.time*3)*.06),x.reachL=[-.5*f.asp+.1,.1+.15*Math.sin(this.time*7)],f.update(t,x);return}if(!v&&f.where!=="here"){f.update(t,x);return}if(u==="lobster"){let D=e.staff(d,"phase")*2*(n.w+n.h),I=D<n.w?0:D<n.w+n.h?1:D<2*n.w+n.h?2:3,O=[[0,.15],[.15,0],[0,-.15],[-.15,0]][I],B=this.at(C,R,.17);f.root.position.lerp(Ke(B.x+O[0],B.y+O[1]-.3*b,.19),.2),f.root.rotation.set(-.1,0,Math.sin(this.time*6)*.05);let W=Math.sin(this.time*13)*.12;x.reachL=[-.24+W,.42],x.reachR=[.24+W,.42],x.yaw=Math.sin(this.time)*.3,this.cloth(f,I,W)}else if(u==="cherub"){let D=this.at(C,R,.36),I=D.x-(f.px??D.x);f.px=D.x,f.face=fe(f.face??1,I>4e-4?-1:I<-4e-4?1:f.face??1,4,t),f.root.position.set(D.x,D.y-.1+Math.sin(this.time*2.2)*.03,.36),f.root.rotation.set(0,(1-f.face)*.5*0,0),f.root.scale.x=b*(Math.abs(f.face)<.15?.15*Math.sign(f.face||1):f.face);let O=Math.hypot(D.x-this.tip.x,D.y-this.tip.y);f.mat.uniforms.uFadeP.value=fe(f.mat.uniforms.uFadeP.value,O<.5&&e.down?.4:1.01,6,t)}else if(u==="cat"){let D=e.staff(d,"phase"),I=e.staff(d,"busy")>0,O=Ke(r[1][0]-.55*0,r[1][1],.2),B=I?Math.min(1,D):0;if(I){f.from??=f.root.position.clone();let W=Ke(L.x+.16,L.y-.16,.1);f.root.position.lerpVectors(f.from,W,B),f.root.position.y+=Math.sin(B*Math.PI)*.5,f.root.position.z=.12+Math.sin(B*Math.PI)*.5,x.reachL=[-.4,.55+.3*B],x.tilt=-.3*B,f.hop.v=2}else{f.from=null;let W=Ke(this.x[this.cur]+n.w*$t/2*.55,this.y[this.cur]+n.h*$t/2+De-.1,.06);f.rest=fe(f.rest??0,e.staff(d,"timer")<2.2?1:0,6,t),f.rest>.3&&f.root.position.lerp(W,.1),x.pitch=-.25,x.wag=1}f.root.rotation.set(0,0,I?Math.sin(B*Math.PI)*.5:0)}else{let D=f.seat=o.get(u)??f.seat??l[0],[I,O,B,W]=D;this.sideRoom||(h=!0);let z=Math.max(-1,Math.min(1,(L.x-I)*.5)),j=-z*.07+Math.sin(this.time*.7+d)*.015,q=Math.abs(f.hop.step(t))*.02;f.root.rotation.set(.03,fe(f.root.rotation.y,this.mode==="work"?W+z*.22:Math.atan2(i.eye.x-I,i.eye.z-B)*.8,4,t),fe(f.root.rotation.z,j,5,t)),f.root.position.set(I,this.sitAt(f,O,D)+q-(1-f.show)*.25,B);let K=Ke().copy(L).sub(f.root.position).applyAxisAngle(Ke(0,0,1),-f.root.rotation.z).divideScalar(b),at=K.x<0?"L":"R",wt=at==="L"?"R":"L",Xt=f.bones["hand"+at].userData.at,$=Math.hypot(K.x,K.y-.5),mt=K.x/($||1),Et=(K.y-.5)/($||1),Nt=f.bones["up"+at].userData.at;x["reach"+at]=[Nt.x+mt*.42,Nt.y+Et*.4-.02],u==="duchess"&&!(e.spot_time>0)&&delete x["reach"+at],x.yaw=Math.max(-.6,Math.min(.6,K.x*.5)),x.pitch=Math.max(-.35,Math.min(.35,Et*.4)),x.tilt=-j*.5,x.lean=j*1.2,f.reach.wrist=Math.atan2(Et,mt),u==="sisters"?(x.reachL=[-.62*1,.35+.06*Math.sin(this.time*6)],x.reachR=[.62,.35+.06*Math.cos(this.time*6)],delete f.reach.wrist,x.yaw=.2*Math.sin(this.time*.9),this.stick(f,"L",this.at(C,R,.03),t),this.stick(f,"R",this.at(n.w-C,R,.03),t)):u!=="duchess"?this.stick(f,at,L,t):f.sticks&&f.sticks.L&&(f.sticks.L.root.visible=!1)}f.update(t,x),f.lap&&(f.lap.update(t,f.root.rotation.z,f.seat&&!f.seat[4]?.66:1),this.stool(f,v?f.seat:null,f.show)),f.after&&f.after()}),this.perchTop=h,this.climb(t)}cloth(t,e,i){if(!t.rag){let o=new Ie(1,1,18,14),l=document.createElement("canvas"),c=l.width=l.height=64,h=l.getContext("2d");h.fillStyle="#d9c39a",h.fillRect(0,0,c,c),h.fillStyle="#a5443a";for(let d of[8,52])h.globalAlpha=.75,h.fillRect(d,0,4,c),h.fillRect(0,d,c,4);h.globalAlpha=.1,h.fillStyle="#5b4020";for(let d=0;d<c;d+=2)h.fillRect(d,0,1,c),h.fillRect(0,d,c,1);h.globalAlpha=.28,h.beginPath(),h.arc(36,40,11,0,7),h.fill();let u=new pn(l);u.colorSpace=ze,t.rag=new Ht(o,new he({map:u,roughness:.95,side:Ee,emissive:1708554})),t.root.add(t.rag),t.rag.castShadow=!0,o.userData.uv=o.attributes.uv.array.slice()}let n=t.rag.geometry,r=n.attributes.position,a=n.userData.uv;for(let o=0;o<r.count;o++){let l=a[o*2]*2-1,c=1-a[o*2+1],h=.2+.8*Math.pow(c,.7),u=Math.sin(c*5-this.time*13)*.03*c;r.setXYZ(o,l*.105*h+u+.018*Math.sin(c*9+l*2),-c*.23-.035*c*Math.cos(l*3.1),.03*Math.sin(l*7+c*3+this.time*5)*h+.02*c*Math.sin(this.time*9))}r.needsUpdate=!0,n.computeVertexNormals(),t.rag.position.set(-.27+i,.6,.17),t.rag.rotation.z=Math.sin(this.time*13)*.22-i*1.4}stick(t,e,i,n){t.sticks??={};let r=t.sticks[e]??=(()=>{let o=new ts;return this.group.add(o.root),o})();for(let[o,l]of Object.entries(t.sticks))o!==e&&t.id!=="sisters"&&(l.root.visible=!1);r.root.visible=t.root.visible&&t.show>.5;let a=t.handWorld(e,Ke());(r.tip??=i.clone()).lerp(i,1-Math.exp(-n*20)),r.u.uLoad.value=.5,r.place(r.tip,a,.055,.02)}march(t,e){if(t&&!this.troops){this.troopP||(this.troopP=(async()=>{let n=await Le("fig-soldier.webp");this.troops=new Sl(n,ke(n),40),this.group.add(this.troops.mesh)})().catch(()=>{}));return}if(!this.troops)return;let i=0;if(t)for(let n=0;n<40;n++){if(this.sim.troop(n,"life")<=0)continue;let r=this.sim.troop(n,"x"),a=this.sim.troop(n,"y"),o=Yt[this.cur];if(r<-12||r>o.w+12)continue;let l=this.at(r,a+11,.02),c=this.sim.troop(n,"lane");this.troops.set(i++,l.x,l.y,.02+n%5*.004,.15,r*.28+n%5*.5,c,.35+.12*Math.sin(this.time*8+n))}this.troops.done(i)}async wake(t){let e=await this.figure(t);if(!e)return;let i=rn.canvases[Yt[this.cur].art].sitter;i&&(this.sitter=e,this.sit=i,e.climb=0,e.root.visible=!0,e.show=0,e.where=null,e.mat.uniforms.uFadeP.value=1)}climb(t){let e=this.sitter,i=this.mat.uniforms;if(!e){i.uOut.value=this.out;return}let n=this.sim,r=Yt[this.cur],[a,o,l,c]=this.sit;e.climb+=t;let h=e.climb,u=r.w*$t,d=r.h*$t,p=w=>w<=0?0:w>=1?1:w*w*(3-2*w);this.out=i.uOut.value=p(h/.5);let m=p((h-.3)/1.1),v=p((h-.8)/1),f=this.climbHold??5.2,g=p((h-f)/.95);this.push=v*(1-g)*.7,e.flat=.02+m*.95;let _=c*d*(1+.1*v);e.root.scale.setScalar(_),e.root.position.set(this.x[this.cur]+(a+l/2-.5)*u,this.y[this.cur]+(.5-o-c)*d-.02*v,.012+v*.16),e.root.rotation.set(v*.16,Math.sin(h*1.3)*.16*v,Math.sin(h*1.1)*.03*v);let S=x_.indexOf(e.id),y=this.seated().get(e.id),T=y?Ke(y[0],this.sitAt(e,y[1],y),y[2]):this.at(this.sim.staff(S,"x"),this.sim.staff(S,"y"),.2);g>0&&(e.root.position.lerp(T,g),e.root.position.y+=Math.sin(g*Math.PI)*.38,e.root.position.z+=Math.sin(g*Math.PI)*.55,e.root.scale.setScalar(_+(this.size(e,y)-_)*g),e.root.rotation.z+=Math.sin(g*Math.PI*2)*.16,y&&(e.root.rotation.y=y[3]*g)),e.lap&&(e.lap.update(t,Math.sin(g*9)*.3*(1-g),g>.02?y&&!y[4]?.66:1:0),this.stool(e,y,g)),e.mat.uniforms.uFadeP.value=1,e.update(t,{talk:this.voice[e.id]??0,talk2:this.voice.sisters2??0,asleep:h<.75,yaw:Math.sin(h*.9)*.35*v,pitch:Math.sin(h*.7)*.12*v,tilt:.06*Math.sin(h*1.7)*v,gesture:Math.sin(h*2.1)*.3*v}),g>=1&&(this.sitter=null,this.push=0,e.show=1,e.where="here",e.seat=y,e.hop.v=6,this.onSeat?.(e.id),e.mat.uniforms.uFadeP.value=1,e.flat=.9,this.out=1)}extras(t){let e=this.sim,i=Yt[this.cur];this.stars.forEach((o,l)=>{let c=l<e.stars_on&&e.finish<=0;if(o.visible=c,c){this.at(e.arr("star_x",l),e.arr("star_y",l),.05,o.position),o.rotation.z=Math.sin(this.time*1.4+l)*.2;let h=e.arr("star_hit",l);o.scale.setScalar(h?1.7:1.15+.2*Math.sin(this.time*3+l)),o.material.color.setRGB(...h?[5,3.4,1.1]:[2,1.8,1.3])}});let n=e.foe_on>0;n&&!this.puppets.has("founder")&&this.figure("founder").catch(()=>{});let r=this.pup("founder");if(r&&r!==this.sitter)if(r.show=fe(r.show??0,n?1:0,n?5:9,t),r.root.visible=r.show>.03,r.root.visible){let o=this.at(e.foe_x,e.foe_y,.05),l=i.w*$t/2+De,c=i.h*$t/2+De,h=this.sideRoom?1.02:.8,u=r.lap,d=(1-r.show)*(this.sideRoom?.9:.5),p=this.sideRoom?.1+.1*Math.max(0,Math.min(1,(this.x[this.cur]+l-o.x)/l)):0;r.flat=.9,r.root.scale.setScalar(h),r.root.rotation.set(.02,this.sideRoom?-.34:0,fe(r.root.rotation.z,p+Math.sin(this.time*2.1)*.02,6,t)),this.sideRoom?r.root.position.set(this.x[this.cur]+l+.62+d,(u?(u.h-u.up)*h:.5)+.01,.72):r.root.position.set(this.x[this.cur]+l*.45,this.y[this.cur]+c-.12-d,.02),u&&u.update(t,r.root.rotation.z,this.sideRoom?1:0);let m=o.clone().sub(r.root.position).applyAxisAngle(Ke(0,0,1),-r.root.rotation.z).divideScalar(h),v=Math.hypot(m.x,m.y-.5)||1;r.update(t,{reachL:[-.12+m.x/v*.42,.5+(m.y-.5)/v*.42],yaw:-.4,pitch:Math.max(-.3,Math.min(.3,(m.y-.5)*.3)),tilt:-.1,talk:this.voice.founder??0}),this.brush||(this.brush=new ts,this.brush.bud.material.color.set(12155167),this.group.add(this.brush.root)),this.brush.root.visible=!0,this.brush.u.uLoad.value=.2,this.brush.place(o,r.handWorld("L",Ke()),.11,.02)}else this.brush&&(this.brush.root.visible=!1);let a=e.fox_on>0;if(a&&!this.fox&&!this.foxP&&(this.foxP=this.figureFlat("fox").then(o=>{this.fox=o}).catch(()=>{})),this.fox&&(this.fox.visible=a,a)){let o=this.at(e.fox_x,e.fox_y,.06);this.fox.position.set(o.x,o.y-.16+Math.abs(Math.sin(this.time*9))*.04,.06),this.fox.scale.set(.42*(1+.1*Math.sin(this.time*18)),.42*(1-.08*Math.sin(this.time*18)),.42),this.fox.rotation.z=Math.sin(this.time*9)*.07}}async figureFlat(t){let{figureGeometry:e,figureMaterial:i}=await Promise.resolve().then(()=>(_l(),uf)),n=await Le(`fig-${t}.webp`),r=new Ht(e(n,null,40),i(ke(n),null,null));return r.castShadow=!0,r.visible=!1,this.group.add(r),r}burst(t,e,i,n,r={}){let a=this.at(t,e,.04);for(let o=0;o<i;o++){let l=Math.random()*6.283,c=(r.v??.5)*(.3+Math.random());this.sparks.add(a.x+(r.r??0)*Math.cos(l),a.y+(r.r??0)*Math.sin(l),a.z,Math.cos(l)*c+(r.dx??0),Math.sin(l)*c+(r.dy??0),Math.random()*.4,n,(r.s??.014)*(.5+Math.random()),(r.t??.7)*(.5+Math.random()),r.k??0,r.g??0)}}};var k=(s,t={},...e)=>{let i=document.createElement(s);for(let[n,r]of Object.entries(t))r==null||r===!1&&!n.startsWith("aria-")||(n.startsWith("on")?i.addEventListener(n.slice(2),r):n==="html"?i.innerHTML=r:i.setAttribute(n,r===!0&&!n.startsWith("aria-")?"":r));return i.append(...e.flat().filter(n=>n!=null&&n!==!1)),i},Yi=s=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${s}</svg>`,an={trolley:Yi('<path d="M4 4v13M20 4v13M4 9h16M4 16h16"/><path d="M8 9V6h2v3M13 9V4.5h2.5V9"/><circle cx="6" cy="19.5" r="1.5"/><circle cx="18" cy="19.5" r="1.5"/>'),gallery:Yi('<rect x="3" y="5" width="8" height="10"/><rect x="14" y="5" width="7" height="6"/><path d="M14 15h7M14 19h7M3 19h8"/>'),gear:Yi('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/>'),roll:Yi('<path d="M19 12a7 7 0 1 1-2.2-5.1"/><path d="M17.5 3v4.2h-4.2"/>'),lens:Yi('<circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6M7 10h6M10 7v6"/>'),lamp:Yi('<path d="M4 20h7M7.5 20V11L14 5M12 3l7 6-4 1-4-4z"/><path d="M17 13l2 3M13.5 13.5l.5 3.5"/>'),brush:Yi('<path d="M20 4L10 14M8 13l3 3c-1 3-4 4-7 4 1.500-1.500 1-5 4-7z"/>'),bowl:Yi('<path d="M3 11h18c0 5-4 8-9 8s-9-3-9-8zM8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4"/>'),door:Yi('<path d="M6 21V5l9-2v18M3 21h18M12 12v1"/>'),x:Yi('<path d="M6 6l12 12M18 6L6 18"/>')},yh=[["Spit","#d8e4e0",0,"lifts soot"],["Ammonia","#6fa8ec","AMMONIA","cuts nicotine"],["White spirits","#ffba3a","SPIRITS","cuts yellow varnish"],["Vane\u2019s Gel","#b066e6","GEL","softens overpaint"]],__=['<path d="M14 6h6v5l6 6v24H8V17l6-6z"/>','<path d="M14 6h6v8c5 1 7 4 7 9v18H7V23c0-5 2-8 7-9z"/>','<path d="M15 6h4v13l8 22H7l8-22z"/>','<path d="M12 6h10v6h4v29H8V12h4z"/>'],y_=s=>`<svg viewBox="0 0 34 46" aria-hidden="true"><g fill="${yh[s][1]}" fill-opacity=".82" stroke="#fff6e0" stroke-width="1.6" stroke-linejoin="round">${__[s]}</g><path d="M13 5h8" stroke="#8a5a2a" stroke-width="5" stroke-linecap="round"/><path d="M12 24v11" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/></svg>`,Mi=s=>{if(!(s<1e15))return"\u221E";if(s<10)return s.toFixed(s%1&&s<10?1:0);if(s<1e4)return Math.floor(s).toLocaleString("en-GB");let t=Math.floor(Math.log10(s)/3),e=[""," thousand"," million"," billion"," trillion"],i=s/1e3**t;return(i<10?i.toFixed(2):i<100?i.toFixed(1):i.toFixed(0))+["","k","M","B","T"][t]};var pf={WRIST:[0,"stroke strength"],SPIT:[0,"stroke strength"],MASTER:[0,"stroke strength"],BUD:[1,"swab width",2],WAD:[1,"swab width",2],COTTON:[2,"grime held",1/52],CATALYST:[3,"reaction strength"],ELIXIR:[3,"reaction strength"],BISCUITS:[4,"household strength"],HEIRLOOM:[4,"household strength"],STREAK:[5,"longest streak \xD7"],STOOL:[7,"stools beside you"],N_PAY:[6,"lustre \xD7"],N_WINDOW:[6,"lustre \xD7"],N_LIFT:[0,"stroke strength"],EYE:[8,"lustre \xD7"]},mf=s=>s>=1e3?Mi(s):s>=100||s>=10?s.toFixed(0):s.toFixed(1),M_=["Hand","Chemistry","Household","Notebook"],Al=[["The Hand","Only this one: strokes that echo, mirror and finish a canvas in one pass","For busy hands. Your own strokes do the work, then echo, mirror and finish a canvas in one pass."],["The Chemist","Reactions lift at least 3 times as much. They chain, drift and flood","For planners. Pour mixtures that foam, creep and set each other off while you watch."],["The Household","Portraits lift at least 3 times as much. They copy you and never go home","For company. The portraits you have woken do the scrubbing, and copy whatever you do."]],b_=s=>s>=.01?Math.floor(s*100)+"%":s>=1e-4?(Math.floor(s*1e4)/100).toFixed(2)+"%":s>0?"Under 0.01%":"0%",Rl=class{constructor(t){this.g=t,this.hud=document.getElementById("hud"),this.layer=document.getElementById("layer"),this.ring=document.getElementById("ring"),this.speechEl=document.getElementById("speech"),this.hintEl=document.getElementById("hint"),this.tab=0,this.stack=[],this.shown={},this.rate=0,this.build(),this.gold()}get sim(){return this.g.sim}build(){let t=this.g;this.purse=k("div",{id:"purse"},k("div",{},this.lu=k("b",{},"0"),this.lr=k("small",{},"lustre")),this.pgw=k("div",{class:"pg",hidden:!0},this.pg=k("b",{},"0"),this.pgl=k("small",{},"pages"))),this.plaque=k("div",{id:"plaque"},this.pt=k("div",{class:"t"}),k("div",{class:"bar"},this.pb=k("i")),this.pc=k("small",{},""));let e=(n,r,a,o)=>k("button",{class:"rnd",id:n,"aria-label":r,title:r,onclick:o,html:an[n.slice(2)]+`<span class="k" data-k="${a}"></span>`});this.corner=k("div",{id:"corner"},this.bGal=e("b-gallery","Gallery","gallery",()=>t.act.gallery()),this.bGear=e("b-gear","Menu","menu",()=>t.act.menu())),this.tools=k("div",{id:"tools"}),this.next=k("button",{id:"next",onclick:()=>this.buyNext()}),this.title=k("div",{id:"title"},k("h1",{},"Mind the Varnish"),this.tl=k("p",{},"They\u2019ve been waiting two hundred years for a wipe.")),this.hud.append(this.purse,this.plaque,this.corner,this.tools,this.next,this.title),this.T={};let i=(n,r)=>{this.T[n]=r,r.hidden=!0,this.tools.append(r)};i("trolley",k("button",{class:"rnd","aria-label":"Trolley",title:"Trolley",onclick:()=>t.act.trolley(),html:an.trolley+'<span class="k" data-k="trolley"></span><span class="n" hidden></span>'})),this.tools.append(this.sep1=k("span",{class:"sep",hidden:!0})),yh.forEach((n,r)=>i("b"+r,k("button",{class:"bot","aria-label":`${n[0]}, ${n[3]}`,title:`${n[0]}: ${n[3]}`,onclick:()=>t.act.bottle(r),html:y_(r)}))),i("mix",k("button",{class:"rnd","aria-label":"Mixture",title:"Mixture",onclick:()=>t.act.mixes(),html:an.bowl+'<span class="k" data-k="mix"></span>'})),this.tools.append(this.sep2=k("span",{class:"sep",hidden:!0})),i("roll",k("button",{class:"rnd","aria-label":"Roll the swab to a clean side",title:"Roll the swab",onclick:()=>t.act.roll(),html:an.roll+'<span class="k" data-k="roll"></span>'})),i("lens",k("button",{class:"rnd","aria-label":"X-ray lens",title:"X-ray lens",onclick:()=>t.act.toggle("lens"),html:an.lens+'<span class="k" data-k="lens"></span>'})),i("rake",k("button",{class:"rnd","aria-label":"Raking light",title:"Raking light",onclick:()=>t.act.toggle("rake"),html:an.lamp+'<span class="k" data-k="rake"></span>'})),i("retouch",k("button",{class:"rnd","aria-label":"Retouching brush",title:"Retouching brush",onclick:()=>t.act.toggle("retouch"),html:an.brush+'<span class="k" data-k="retouch"></span>'})),i("back",k("button",{class:"act",onclick:()=>t.act.leaveVisit()},"Hang it back"))}set(t,e,i){this.shown[t]!==i&&(this.shown[t]=i,e.textContent=i)}vis(t,e,i){this.shown["v"+t]!==i&&(this.shown["v"+t]=i,e.hidden=!i)}keysChanged(t){document.querySelectorAll(".k[data-k]").forEach(e=>{e.textContent=t[e.dataset.k]??""})}frame(t){let e=this.sim,i=this.g,n=i.input;this.time=(this.time??0)+t;let r=this.shown;if(this.disp=this.disp===void 0||e.lustre<this.disp?e.lustre:this.disp+(e.lustre-this.disp)*Math.min(1,t*9),this.set("lu",this.lu,Mi(this.disp<1e3?Math.floor(this.disp+.001):this.disp)),(this.slow=(this.slow??0)-t)>0)return this.gauge(t);this.slow=.12;let a=e.total_lustre;if(this.lastT!==void 0){let p=Math.max(0,a-this.lastT)/.12;this.rate+=(p-this.rate)*.04}this.lastT=a,this.set("lr",this.lr,this.rate>.2?`lustre, +${Mi(this.rate)} a second`:"lustre"),this.vis("pg",this.pgw,e.total_pages>0),this.set("pg",this.pg,String(e.pages)),this.set("pgl",this.pgl,e.pages===1?"page":"pages");let o=Yt[e.canvas],l=Math.max(0,Math.min(1,1-e.left/e.total_dirt)),c=e.save_mark>0;this.set("pt",this.pt,(e.rule?is[e.rule-1].name+": ":"")+(o.title==="Untitled, Water-Damaged"&&e.arr("done",14)?"The Night Shift, by A. Vane":o.title)),this.pb.style.width=(c?100:l>0?Math.max(.8,l*100):0).toFixed(1)+"%";let h=[0,1,2,3,4].filter(p=>{let m=e.patch(p,"state");return m>0&&m<4}).length;this.set("pc",this.pc,c?"Looking for her":e.finish>=1||e.arr("done",e.canvas)&&!e.rule&&e.left<=0?"Clean":`${b_(l)} clean`+(l<.05&&e.soak>.5?", and loosening":"")+(h&&l>.3&&e.furthest>=6?`, ${h} ${h>1?"films":"film"} to peel`:""));let u=i.mode==="play";this.vis("hudp",this.plaque,u||i.mode==="done");let d=e.has("AMMONIA")||e.has("SPIRITS")||e.has("GEL");if(this.vis("trolley",this.T.trolley,(u||i.mode==="done")&&e.total_lustre>8&&!c),this.vis("s1",this.sep1,d&&u),yh.forEach((p,m)=>{let v=u&&d&&(m===0||e.has(p[2]));this.vis("b"+m,this.T["b"+m],v),v&&(this.press("b"+m,e.solvent===m&&!n.retouch),this.T["b"+m].classList.toggle("want",e.top_layer===m&&e.solvent!==m&&e.down>0))}),this.vis("mix",this.T.mix,u&&e.has("GLASS")),e.has("GLASS")&&r.mixc!==e.mix){r.mixc=e.mix;let p=Tn[e.mix];this.T.mix.style.color=p?`rgb(${p.c.map(m=>120+m*135|0)})`:"",this.T.mix.title=p?"Mixture: "+p.name:"Mixture"}this.vis("s2",this.sep2,u&&e.total_lustre>8),this.vis("roll",this.T.roll,u&&e.stat_strokes>3),this.vis("rake",this.T.rake,u&&e.furthest>=6),this.vis("lens",this.T.lens,u&&e.furthest>=10),this.vis("retouch",this.T.retouch,u&&[14,15,16].includes(e.canvas)&&e.finish<=0),this.vis("back",this.T.back,c&&u),this.press("rake",!!n.rake),this.press("lens",!!n.lens),this.press("retouch",!!n.retouch),this.vis("bg",this.bGal,e.arr("done",0)>0),this.nextUp(u&&!c),this.gauge(t),this.trolleyEl&&this.refresh()}press(t,e){this.shown["p"+t]!==e&&(this.shown["p"+t]=e,this.T[t].setAttribute("aria-pressed",e))}gold(){let t=2*Math.PI*44;this.C=t;let e=this.ring.querySelector(".gold");this.goldAt=0,this.setGold=i=>{i!==this.goldAt&&(this.goldAt=i,e.style.strokeDasharray=`0 ${t*i} ${t*(.995-i)} ${t}`)},this.setGold(.62),this.loadEl=this.ring.querySelector(".load"),this.ringText=this.ring.querySelector("b")}gauge(){let t=this.sim,e=this.g,i=e.input,r=e.mode==="play"&&!this.stack.length&&t.finish<=0&&!i.hideHand&&t.save_mark===0&&(t.down>0||t.load>.04||t.pulling>=0);if(this.shown.ring!==r&&(this.shown.ring=r,this.ring.classList.toggle("on",r)),!r)return;let a=e.project(t.x,t.y),o=Math.max(24,a.r+13),l=o/50;this.ring.style.transform=`translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px) scale(${l.toFixed(3)})`,this.ringText.style.transform=`translateX(-50%) scale(${(1/l).toFixed(3)})`,this.setGold(t.has("K_BISHOP")?.45:.62);let c=t.pulling>=0?t.patch(t.pulling,"tension"):-1,h=c>=0?Math.min(1,c):i.retouch?t.pigment:t.load;this.loadEl.style.strokeDasharray=`${this.C*h} ${this.C}`;let u=(h>=.995?"full":"")+(t.fresh>0?" sweet":"");this.shown.rc!==u&&(this.shown.rc=u,this.ring.className="on "+u);let d=c>=0?c>.8?"Ease off":"Pull":i.retouch?t.pigment<.06?"Dip on sound paint":"":h>=.995?"Full: roll":t.spot_time>0&&Math.hypot(t.x-t.spot_x,t.y-t.spot_y)<t.spot_r?"Her spot: \xD72.5 lift":t.streak>1.05?"\xD7"+t.streak.toFixed(1):"";this.shown.rt!==d&&(this.shown.rt=d,this.ringText.textContent=d)}nextUp(t){let e=this.sim,i=null,n=0;if(t)for(let h of si){if(h.board>2)continue;let u=e.blocked(h.id);if(u>1)continue;let d=e.cost(h.id);u===0&&n++,!(h.rival>=0)&&(!i||d<i.c)&&(i={u:h,c:d,ok:u===0})}let r=this.nag=t?this.nudge():null;r&&n++;let a=this.T.trolley.querySelector(".n");this.shown.badge!==n&&(this.shown.badge=n,a.hidden=!n,a.textContent=n,this.T.trolley.setAttribute("aria-label",r&&n===1?`Trolley, ${r.t.toLowerCase()}`:n?`Trolley, ${n} you can afford`:"Trolley"));let o=t&&(i||r)&&e.total_lustre>5&&!this.trolleyEl&&!this.stack.length;if(this.vis("next",this.next,!!o),!o)return;if(r&&!i?.ok){this.best=null,this.next.style.setProperty("--p",0),this.next.classList.add("can"),this.shown.nk!==r.t&&(this.shown.nk=r.t,this.next.replaceChildren(k("b",{},r.t),k("span",{},r.d),k("span",{},k("em",{},r.go))));return}this.best=i;let l=Math.min(1,e.lustre/i.c);this.next.style.setProperty("--p",l.toFixed(3)),this.next.classList.toggle("can",i.ok);let c=i.u.id+":"+e.arr("ranks",i.u.id)+i.ok;this.shown.nk!==c&&(this.shown.nk=c,this.next.replaceChildren(k("b",{},i.u.name),k("span",{html:this.effect(i.u)}),k("span",{},k("em",{},i.ok?`Buy for ${Mi(i.c)}`:`Next: ${Mi(i.c)} lustre`))))}buyNext(){this.best?.ok?this.g.act.buy(this.best.u.id):this.nag?(this.tab=this.nag.tab,this.want=this.nag.tab,this.g.act.trolley()):this.g.act.trolley()}nudge(){let t=this.sim;if(t.act<1||t.rule)return null;let e=this.looked??={};if(t.school<0&&!t.ended)return{tab:0,n:1,t:"No apron on",d:"Each one makes its own work stronger and opens its own tricks.",go:"Choose one"};if(si.some(a=>a.board===3&&t.blocked(a.id)===0)&&e.pages!==t.total_pages)return{tab:3,n:1,t:t.pages===1?"One loose page":`${t.pages} loose pages`,d:"What you spend them on lasts every night.",go:"Open the notebook"};let i=la.filter(a=>t.staff(a.id,"awake")>0),n=i.filter(a=>t.staff(a.id,"post")===1).length,r=Math.min(t.measure(7),i.length)-n;return r>0&&e.seats!==t.measure(7)+":"+i.length?{tab:2,n:1,t:r===1?"An empty stool":`${r} empty stools`,d:"Somebody on rounds could be cleaning beside you.",go:"See the household"}:null}effect(t){let e=this.sim,i=pf[t.key];if(i){let[n,r]=e.preview(t.id,i[0]),a=i[2]??1;return`${i[1][0].toUpperCase()+i[1].slice(1)} ${mf(n*a)} <i>\u2192 ${mf(r*a)}</i>`}return t.text}trolley(){if(this.trolleyEl)return this.closeTrolley();this.stack.filter(i=>i.quiet).forEach(i=>i.close()),this.g.audio?.play("buy",{v:.3});let t=this.sim,e=i=>si.some(n=>n.board===i&&t.blocked(n.id)===0);if(this.all=!1,this.want===void 0&&!e(this.tab)&&(this.tab=[0,1,2,3].find(e)??this.tab),this.want=void 0,this.trolleyEl=k("section",{id:"trolley",class:"paper",role:"dialog","aria-label":"Trolley"},k("div",{class:"top"},this.th=k("h2",{},"The trolley"),k("button",{class:"x","aria-label":"Close trolley",onclick:()=>this.closeTrolley(),html:an.x})),this.tabsEl=k("div",{class:"tabs",role:"tablist"}),this.listEl=k("div",{class:"list"})),M_.forEach((i,n)=>this.tabsEl.append(k("button",{role:"tab",onclick:()=>{this.tab=n,this.fill()}},i,k("span",{class:"n"})))),this.layer.append(this.trolleyEl),this.pressed=!1,this.trolleyEl.addEventListener("pointerdown",()=>{this.pressed=!0}),this.trolleyEl.addEventListener("click",()=>{this.pressed=!1}),!this.upSet){this.upSet=!0;for(let i of["pointerup","pointercancel","blur"])addEventListener(i,()=>setTimeout(()=>{this.pressed=!1},60))}this.fill(),this.foot(),this.g.layout(),this.g.focusIn(this.trolleyEl)}foot(){let t=this.trolleyEl,e=this.stack.findLast(r=>r.soft);if(!t||t.card===e||(t.card=e,t.querySelector(".foot")?.remove(),!e))return;let i=e.fixed&&e.box.querySelector(".go .act"),n=e.box.querySelector("p")?.textContent;t.append(k("div",{class:"foot"},k("small",{},i?e.box.querySelector("h2").textContent:n),i?k("button",{class:"act",onclick:()=>{this.closeTrolley(),i.click()}},i.textContent):null))}closeTrolley(){this.trolleyEl&&(this.trolleyEl.remove(),this.trolleyEl=null,this.g.layout(),this.g.focusBack())}takes(t){return t.board<3&&t.max<12&&![bt.BUD,bt.COTTON,bt.STOOL,bt.GLASS,bt.AMMONIA,bt.SPIRITS,bt.GEL].includes(t.id)&&!(t.id===bt.TRAY&&this.sim.has("N_BAG"))}row(t,e={}){let i=this.sim,n=i.blocked(t.id),r=i.arr("ranks",t.id),a=t.board===3,o=n===2?0:i.cost(t.id),l=n===2?null:k("button",{class:"price"+(n===0?" can":""),"data-id":t.id,"aria-label":n===8?`${Mi(o)} no room, ${t.name}`:`${n===0?"Buy":"Cannot afford"} ${t.name}, ${Mi(o)} ${a?"pages":"lustre"}`,onclick:()=>this.g.act.buy(t.id)},a?`${o} ${o===1?"page":"pages"}`:Mi(o),n===8?" ":null,n===8?k("small",{},"no room"):null);l&&this.prices.push([l,t,o,a,n]);let c=t.max>1&&r?` ${r}`:"";return k("div",{class:"row"+(e.big?" big":"")},k("div",{class:"nm"},k("b",{},t.name+c),k("small",{html:pf[t.key]&&r+0>=0&&t.max>1?this.effect(t)+(r?"":". "+t.text):t.text})),l??k("small",{},"Owned"))}fill(t){let e=this.sim,i=this.listEl,n=t?i.scrollTop:0,r=this.tab,a=document.activeElement?.dataset?.id;this.prices=[];let o=[];if([...this.tabsEl.children].forEach((_,S)=>{_.setAttribute("aria-selected",S===r),_.hidden=S===3&&!(e.act>=1),_.tabIndex=S===r?0:-1}),this.th.textContent=["For the hand","Bottles and mixtures","The household","Augusta\u2019s notebook"][r],e.act>=1&&e.nights>=1&&r<3&&si.some(S=>S.board<3&&e.arr("last_ranks",S.id)>e.arr("ranks",S.id)&&e.blocked(S.id)<=1&&e.blocked(S.id)===0)&&e.canvas_time<240&&!this.g.restocked&&o.push(k("button",{class:"act",style:"width:100%;margin:4px 0 8px",onclick:()=>this.g.act.restock()},"Restock as last night")),r<3){let _=e.measure(12),S=e.measure(13);S>0&&o.push(k("p",{class:"room"+(S>=_?" full":"")},k("span",{class:"pips","aria-hidden":!0},Array.from({length:_},(y,T)=>k("i",{class:T<S?"on":""}))),S>=_?"The trolley is full. To try something new, put something of yours back.":`Tricks on the trolley: ${S} of ${_}`))}r===2&&o.push(...this.staff());let l=si.filter(_=>_.board===r),c=_=>{let S=e.blocked(_.id);return S<=1||S===8},h=(_,S)=>e.cost(_.id)-e.cost(S.id),u=_=>_.max>=12||[bt.BUD,bt.COTTON,bt.STOOL].includes(_.id),d=l.filter(_=>c(_)&&u(_)&&!_.deep||_.max>=12&&c(_)&&_.deep),p=l.filter(_=>c(_)&&!u(_)&&!_.deep&&_.rival<0).sort(h),m=l.filter(_=>_.rival>_.id&&e.act>=_.act&&r<3&&!_.deep),v=l.filter(_=>_.deep&&e.act>=_.act);d.length&&o.push(k("div",{class:"sect"},r===3?"Every night from now on":"Buy again and again"),...d.map(_=>this.row(_))),p.length&&o.push(k("div",{class:"sect"},r===3?"Pages":"Tricks"),...p.slice(0,this.all?99:5).map(_=>this.row(_))),p.length>5&&o.push(k("button",{class:"more","aria-expanded":!!this.all,"data-id":"more",onclick:()=>{this.all=!this.all,this.fill(!0)}},this.all?"Only the cheapest":`Show ${p.length-5} more`));for(let _ of m)o.push(k("div",{class:"sect"},"One or the other"),...this.pair(_));if(r<3&&e.act>=1)if(o.push(k("div",{class:"sect"},"Your apron tonight")),(r===0||e.school<0||e.school===r)&&o.push(k("div",{class:"aprons"},Al.map((_,S)=>k("button",{"aria-pressed":e.school===S,onclick:()=>this.g.act.school(S)},_[0],k("small",{},_[1]))))),e.school===r||e.has("N_TWOSCHOOLS")){let _=v.filter(S=>c(S)&&S.rival<0&&S.max<12).sort(h);o.push(..._.slice(0,5).map(S=>this.row(S)));for(let S of v.filter(y=>y.rival>y.id))o.push(...this.pair(S))}else e.school>=0&&o.push(k("small",{style:"color:var(--ink2)"},`You are wearing ${Al[e.school][0]}. Changing aprons refunds what the old one bought.`));if(r===1&&e.has("GLASS")&&o.push(k("div",{class:"sect"},"In the bowl"),k("div",{class:"seg",style:"grid-template-columns:repeat(3,1fr)"},Tn.map((_,S)=>S&&(S===1||e.arr("ranks",bt.FIZZ+S-2))?k("button",{"aria-pressed":e.mix===S,onclick:()=>this.g.act.mix(S)},_.name):null))),r===3){(this.looked??={}).pages=e.total_pages;let _=Array.from({length:19},(S,y)=>e.arr("found",y)).reduce((S,y)=>S+y);o.unshift(k("p",{style:"margin:4px 0;color:var(--ink2);font-size:15px"},`You have ${e.pages} ${e.pages===1?"page":"pages"}. A finished canvas gives one, finding Augusta gives two, midnight gives more.`+(_?` Augustas found: ${_}.`:"")))}let f=l.filter(_=>e.arr("ranks",_.id)>0&&(e.blocked(_.id)===2||this.takes(_))&&_.rival<0);f.length&&o.push(k("div",{class:"sect"},"Yours"),k("div",{class:"shelf"},f.map(_=>k("button",{"data-id":"o"+_.id,"aria-expanded":this.openOwn===_.id,onclick:()=>{this.openOwn=this.openOwn===_.id?-1:_.id,this.fill(!0)}},_.name))),...f.filter(_=>_.id===this.openOwn).map(_=>k("div",{class:"row"},k("div",{class:"nm"},k("b",{},_.name),k("small",{},_.text)),e.arr("ranks",_.id)&&this.takes(_)?k("button",{class:"price can","data-id":"x"+_.id,onclick:()=>{this.openOwn=-1,this.g.act.putBack(_.id)}},"Put back",k("small",{},"full refund")):null)));let g=l.filter(_=>e.blocked(_.id)===3).length;g&&o.push(k("p",{style:"font-size:14px;color:var(--ink2)"},`${g} more arrive in later rooms.`)),i.replaceChildren(...o),i.scrollTop=n,a&&i.querySelector(`[data-id="${a}"]`)?.focus({preventScroll:!0}),this.sig=this.signature()}pair(t){let e=this.sim,i=si[t.rival],n=e.arr("ranks",t.id)?t:e.arr("ranks",i.id)?i:null;if(!n)return[this.row(t,{big:!0}),k("small",{style:"display:block;text-align:center"},"or"),this.row(i,{big:!0})];let r=n===t?i:t;return[k("div",{class:"row big"},k("div",{class:"nm"},k("b",{},n.name),k("small",{},n.text)),k("small",{},"Owned")),k("div",{class:"row"},k("div",{class:"nm"},k("b",{},r.name),k("small",{},r.text)),k("button",{class:"price can","data-id":"r"+n.id,onclick:()=>this.g.act.swapRival(n.id,r.id)},"Swap",k("small",{},"full refund")))]}staff(){let t=this.sim,e=[],i=la.filter(a=>t.staff(a.id,"awake")>0);if((this.looked??={}).seats=t.measure(7)+":"+i.length,!i.length)return[k("p",{style:"color:var(--ink2)"},"Clean a face and it will have opinions.")];let n=t.measure(7),r=i.filter(a=>t.staff(a.id,"post")===1).length;e.push(k("p",{style:"margin:4px 0;font-size:15px;color:var(--ink2)"},`${r} of ${n} stools beside you taken. Rounds dust finished canvases for lustre${t.rounds_rate>.05?`, now +${Mi(t.rounds_rate)} a second`:""}.`));for(let a of i){let o=t.staff(a.id,"post"),l=i.filter(h=>h.id!==a.id&&t.staff(h.id,"post")===o).map(h=>[h,t.feeling(a.id,h.id)]).filter(h=>h[1]),c=h=>h.name.replace(/^The /,"the ").replace(/,.*/,"").replace(" Who Did It","");e.push(k("div",{class:"who"},k("b",{},a.name),k("p",{},a.text),k("div",{class:"seg",role:"group","aria-label":a.name},["Rest","Beside you","Rounds"].map((h,u)=>k("button",{"data-id":`s${a.id}-${u}`,"aria-pressed":o===u,disabled:u===1&&o!==1&&r>=n,onclick:()=>this.g.act.post(a.id,u)},h))),l.length?k("div",{class:"feel"},l.map(([h,u])=>k("span",{class:u>0?"f":"e"},u>0?`\u2665 Friends with ${c(h)}, works faster. `:`\u2717 Feuding with ${c(h)}, ${t.has("SPITE")?"works faster out of spite":"works slower"}. `))):null))}return e}signature(){let t=this.sim,e="";for(let i of si)e+=t.arr("ranks",i.id)+(i.board===this.tab?t.blocked(i.id)>1?"b":"a":"");for(let i=0;i<10;i++)e+=t.staff(i,"awake")+""+t.staff(i,"post");return e+t.act+t.school+t.mix}refresh(){!this.pressed&&this.signature()!==this.sig&&this.fill(!0);let t=this.sim;for(let[e,,i,n,r]of this.prices){let a=r!==8&&(n?t.pages:t.lustre)>=i;e.ok!==a&&(e.ok=a,e.classList.toggle("can",a))}[...this.tabsEl.children].forEach((e,i)=>{let n=0;for(let a of si)a.board===i&&t.blocked(a.id)===0&&n++;let r=e.querySelector(".n");r.textContent!==(n?String(n):"")&&(r.textContent=n||"")})}dialog(t){let e={},i=a=>{let o=this.stack.indexOf(e);o<0||(this.stack.splice(o,1),r.remove(),this.foot(),this.g.layout(),this.g.focusBack(),t.onclose?.(a))},n=k("section",{class:"dlg paper"+(t.wide?" wide":"")+(t.bar?" bar":""),role:"dialog","aria-modal":!t.soft,"aria-label":t.title},k("div",{class:"top"},k("h2",{},t.title),t.fixed||t.quiet?null:k("button",{class:"x","aria-label":"Close",onclick:()=>i(),html:an.x})),...t.body??[],t.go?k("div",{class:"go"},t.go.map(([a,o,l])=>k("button",{class:"act"+(l?" q":""),onclick:()=>{o?.()!==!1&&i(a)}},a))):null),r=k("div",{class:"veil"+(t.soft?" soft":"")},n);return e.el=r,e.box=n,e.close=i,e.soft=t.soft,e.fixed=t.fixed,e.quiet=t.quiet,this.stack.push(e),this.layer.append(r),this.foot(),this.g.focusIn(n),e}get top(){return this.stack.at(-1)}back(){let t=this.top;return this.trolleyEl&&!this.modal()?(this.closeTrolley(),!0):t?(t.fixed||t.close(),!0):this.trolleyEl?(this.closeTrolley(),!0):!1}modal(){return this.stack.some(t=>!t.soft)}hint(t,e=5){clearTimeout(this.ht),this.hintEl.innerHTML=t,this.hintEl.classList.add("on"),this.ht=setTimeout(()=>this.hintEl.classList.remove("on"),e*1e3)}speech(t,e){if(!e){this.speechEl.classList.remove("on");return}this.speechEl.replaceChildren(k("i",{},k("span",{},t)),k("span",{},e)),this.speechEl.classList.add("on")}};var Cl={keys:{trolley:"T",gallery:"G",menu:"Esc",mix:"M",roll:"R",lens:"L",rake:"K",retouch:"B",wipe:"Space",move:"arrows",next:"N"},pad:{trolley:"Y",gallery:"\u29C9",menu:"\u2630",mix:"\u2192",roll:"X",lens:"\u2191",rake:"\u2193",retouch:"\u2190",wipe:"A",move:"left stick",next:"L3"}},Il=class{constructor(t,e){this.el=t,this.g=e,this.device="mouse",this.nx=.15,this.ny=0,this.cell=null,this.v=[0,0],this.held=new Set,this.down=!1,this.latch=!1,this.lens=this.rake=this.retouch=!1,this.lamp=null,this.pads={},this.pointers=new Map,this.touchLift=0;let i=r=>{this.nx=r.clientX/innerWidth*2-1,this.ny=1-(r.clientY-(r.pointerType==="touch"?this.touchLift:0))/innerHeight*2,this.cell=null};t.addEventListener("pointerdown",r=>{if(r.preventDefault(),this.use(r.pointerType==="mouse"?"mouse":"touch"),e.gesture(),document.activeElement?.blur?.(),this.pointers.set(r.pointerId,1),r.button===2||this.pointers.size===2){this.roll=!0;return}if(this.pointers.size>2)return;try{t.setPointerCapture(r.pointerId)}catch{}i(r),this.jump=r.pointerType!=="mouse",e.set.hold==="toggle"?this.latch=!this.latch:this.down=!0}),addEventListener("pointermove",r=>{r.pointerType==="mouse"&&this.device!=="mouse"&&Math.hypot(r.movementX,r.movementY)<3||(r.pointerType==="mouse"&&this.use("mouse"),this.over=r.target===t,!(this.pointers.size&&!this.pointers.has(r.pointerId))&&(this.pointers.size>1&&[...this.pointers.keys()][0]!==r.pointerId||i(r.getCoalescedEvents?.().at(-1)??r)))});let n=r=>{this.pointers.delete(r.pointerId),this.pointers.size||(this.down=!1)};addEventListener("pointerup",n),addEventListener("pointercancel",n),t.addEventListener("contextmenu",r=>r.preventDefault()),t.addEventListener("wheel",r=>{r.preventDefault(),Math.abs(r.deltaY)>8&&performance.now()>(this.wheelAt??0)&&(this.roll=!0,this.wheelAt=performance.now()+260)},{passive:!1}),addEventListener("keydown",r=>this.key(r)),addEventListener("keyup",r=>{this.held.delete(r.code),r.code==="Space"&&e.set.hold==="hold"&&(this.down=!1)}),addEventListener("blur",()=>{this.held.clear(),this.down=!1,this.pointers.clear()}),addEventListener("gamepadconnected",r=>{this.use("pad"),e.act.padBack?.()}),addEventListener("gamepaddisconnected",()=>{this.down=this.latch=!1,this.device==="pad"&&e.act.padLost()})}use(t){if(this.device===t)return;let e=t==="keys"||t==="pad";if(this.device=t,document.body.classList.toggle("keys",t==="keys"),document.body.classList.toggle("pad",t==="pad"),Cl[t]&&this.g.ui.keysChanged(Cl[t]),this.latch=!1,this.down=!1,e){let i=this.g.gal.pick(this.nx,this.ny),n=this.g.sim;this.cell=[Math.max(0,Math.min(n.width,i?.[0]??n.width/2)),Math.max(0,Math.min(n.height,i?.[1]??n.height/2))]}this.touchLift=t==="touch"&&this.g.set.above?54:0,this.g.act.device?.(t)}word(){return{mouse:"Hold the button and draw",touch:"Draw with one finger",keys:"Hold <kbd>Space</kbd> and steer with the arrows",pad:"Hold <kbd>A</kbd> and steer with the left stick"}[this.device]}key(t){let e=this.g,i=t.target,n=i.matches?.("input,textarea,select");if(t.ctrlKey||t.metaKey||t.altKey)return;let r=e.ui,a=r.stack.length||r.trolleyEl,o=i!==document.body&&i!==this.el&&i.closest?.("#layer,#hud");if(t.code!=="Tab"&&e.gesture(),t.code==="Tab"){this.use("keys");return}if(t.code==="Escape"){t.preventDefault(),r.back()||e.act.menu();return}if(n&&!(i.type==="range"&&["ArrowUp","ArrowDown"].includes(t.code)))return;let l={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t.code];if(l&&a&&(o||r.modal()||r.trolleyEl)){t.preventDefault(),this.use("keys"),this.focus(...l);return}if(o&&(t.code==="Space"||t.code==="Enter")){this.use("keys");return}if(r.trolleyEl&&t.code==="KeyT"){r.closeTrolley();return}if(e.mode==="walk"&&l){t.preventDefault(),this.use("keys"),e.act.walk(l[0]);return}if(r.modal())return;if(l||/^Key[WASD]$/.test(t.code)){t.preventDefault(),this.use("keys"),o&&i.blur(),this.held.add(t.code);return}if(t.code==="Space"){if(t.preventDefault(),this.use("keys"),t.repeat)return;e.set.hold==="hold"?this.down=!0:this.latch=!this.latch;return}if(t.repeat)return;let c={KeyR:()=>{this.roll=!0},KeyT:()=>e.act.trolley(),KeyG:()=>e.act.gallery(),KeyM:()=>e.act.nextMix(),KeyL:()=>e.act.toggle("lens"),KeyK:()=>e.act.toggle("rake"),KeyB:()=>e.act.toggle("retouch"),KeyN:()=>r.buyNext(),Digit1:()=>e.act.bottle(0),Digit2:()=>e.act.bottle(1),Digit3:()=>e.act.bottle(2),Digit4:()=>e.act.bottle(3),Enter:()=>e.act.enter(),KeyQ:()=>this.held.add("KeyQ"),KeyE:()=>this.held.add("KeyE")}[t.code];c&&(this.use("keys"),t.preventDefault(),c())}focusables(){let t=this.g.ui,e=t.stack.findLast(i=>!i.soft)?.box??t.trolleyEl??t.top?.box??null;return e?[...e.querySelectorAll("button:not([disabled]),input,select,textarea,a[href]")].filter(i=>i.offsetParent&&i.tabIndex>=-1):[]}focus(t,e){let i=this.focusables();if(!i.length)return;let n=document.activeElement;if(!i.includes(n)){i.find(c=>c.matches(".price.can,.act"))?i.find(c=>c.matches(".price.can,.act")).focus():i[0].focus();return}if(n.type==="range"&&t){n.stepUp&&(t>0?n.stepUp(5):n.stepDown(5)),n.dispatchEvent(new Event("input",{bubbles:!0}));return}if(n.tagName==="SELECT"&&t){n.selectedIndex=Math.max(0,Math.min(n.options.length-1,n.selectedIndex+t)),n.dispatchEvent(new Event("change",{bubbles:!0}));return}let r=n.getBoundingClientRect(),a=r.x+r.width/2,o=r.y+r.height/2,l=null;for(let c of i){if(c===n)continue;let h=c.getBoundingClientRect(),u=Math.max(h.left,Math.min(a,h.right)),d=h.y+h.height/2,p=h.x+h.width/2,m=t?(p-a)*t:(d-o)*e,v=Math.abs(t?d-o:u-a);if(m<4)continue;let f=m+v*(t?3:1.6);(!l||f<l.d)&&(l={d:f,e:c})}l&&(l.e.focus({preventScroll:!0}),l.e.scrollIntoView({block:"nearest",inline:"nearest"}))}pad(t){let e=[...navigator.getGamepads?.()??[]].find(m=>m&&m.connected&&m.mapping==="standard")??[...navigator.getGamepads?.()??[]].find(m=>m?.connected);if(this.stick=null,!e)return;let i=this.g,n=i.ui,r=m=>e.buttons[m]?.pressed||e.buttons[m]?.value>.5,a=this.pads,o=m=>r(m)&&!a[m],l=(m,v)=>{let f=e.axes[m]??0,g=e.axes[v]??0,_=Math.hypot(f,g);if(_<.16)return[0,0];let S=Math.min(1,(_-.16)/(1-.16));return[f/_*S,g/_*S]},c=l(0,1),h=l(2,3);if((e.buttons.some((m,v)=>r(v))||c[0]||c[1])&&(this.use("pad"),i.gesture()),this.device!=="pad"){this.pads=Object.fromEntries(e.buttons.map((m,v)=>[v,r(v)]));return}let d=n.stack.length&&!(n.top.soft&&!n.top.grab)||n.trolleyEl,p=[[12,0,-1],[13,0,1],[14,-1,0],[15,1,0]];if(o(9))n.back()||i.act.menu();else if(o(1))n.back();else if(o(8))i.act.gallery();else if(o(3))i.act.trolley();else if(d){for(let[v,f,g]of p)o(v)&&this.focus(f,g);let m=Math.abs(c[0])>.5||Math.abs(c[1])>.5;if(this.rep=m?(this.rep??0)-t:0,m&&this.rep<=0&&(this.rep=this.repd?.16:.36,this.repd=!0,Math.abs(c[0])>Math.abs(c[1])?this.focus(Math.sign(c[0]),0):this.focus(0,Math.sign(c[1]))),m||(this.repd=!1),o(0)){let v=document.activeElement;v&&v!==document.body&&v.closest("#layer")?v.click():this.focus(0,1)}if(n.trolleyEl&&(o(4)||o(5))){let v=[0,1,2,3].filter(g=>!n.tabsEl.children[g].hidden),f=v.indexOf(n.tab);n.tab=v[(f+(o(5)?1:v.length-1))%v.length],n.fill(),this.focus(0,1)}h[1]&&(n.listEl?.isConnected?n.listEl:n.top?.box)?.scrollBy(0,h[1]*900*t)}else i.mode==="walk"?((o(14)||o(15))&&i.act.walk(o(15)?1:-1),this.stick=c,o(0)&&i.act.enter()):(this.stick=c,i.set.hold==="hold"?this.down=r(0)||r(7):(o(0)||o(7))&&(this.latch=!this.latch),(o(2)||o(6))&&(this.roll=!0),o(5)&&i.act.nextBottle(1),o(4)&&i.act.nextBottle(-1),o(12)&&i.act.toggle("lens"),o(13)&&i.act.toggle("rake"),o(14)&&i.act.toggle("retouch"),o(15)&&i.act.nextMix(),o(10)&&n.buyNext(),o(0)&&n.top?.soft&&i.act.enter(),Math.hypot(...h)>.5&&(this.lamp=Math.atan2(h[1],h[0])));this.pads=Object.fromEntries(e.buttons.map((m,v)=>[v,r(v)]))}apply(t){this.pad(t);let e=this.g.sim,i=this.g,n=i.mode==="play"&&!i.ui.modal();if(this.device==="keys"||this.device==="pad"){let a=this.held,o=(a.has("ArrowRight")||a.has("KeyD")?1:0)-(a.has("ArrowLeft")||a.has("KeyA")?1:0),l=(a.has("ArrowDown")||a.has("KeyS")?1:0)-(a.has("ArrowUp")||a.has("KeyW")?1:0);this.stick?[o,l]=this.stick:o&&l&&(o*=.707,l*=.707);let c=e.pulling>=0?235:this.stick?780:620,h=1-Math.exp(-t*(this.stick?16:11));this.v[0]+=(o*c-this.v[0])*h,this.v[1]+=(l*c-this.v[1])*h,this.cell??=[e.width/2,e.height/2],this.cell[0]=Math.max(-6,Math.min(e.width+6,this.cell[0]+this.v[0]*t)),this.cell[1]=Math.max(-6,Math.min(e.height+6,this.cell[1]+this.v[1]*t)),e.in_x=this.cell[0],e.in_y=this.cell[1],a.has("KeyQ")&&(this.lamp=(this.lamp??e.lamp)-t*1.8),a.has("KeyE")&&(this.lamp=(this.lamp??e.lamp)+t*1.8)}else{let a=i.gal.pick(this.nx,this.ny);a&&(e.in_x=a[0],e.in_y=a[1],this.jump&&(e.x=a[0],e.y=a[1],this.jump=!1))}e.rule===8&&(e.in_x=e.width-e.in_x);let r=i.set.hold==="hover"&&this.device==="mouse"?this.over:this.down||this.latch;if(e.in_down=n&&r?1:0,this.roll&&n&&(e.in_roll=1),this.roll=!1,i.set.autoroll&&e.load>=.97&&(e.in_roll=1),e.in_lens=this.lens?1:0,e.in_rake=this.rake?1:0,e.in_retouch=this.retouch?1:0,e.in_assist=i.set.notear?1:0,this.rake){if(this.lamp===null||this.device!=="pad"&&!this.held.has("KeyQ")&&!this.held.has("KeyE")&&e.pulling<0){let a=Math.atan2(e.in_y-e.height/2,e.in_x-e.width/2);Math.hypot(e.in_y-e.height/2,e.in_x-e.width/2)>20&&(this.lamp=a)}this.lamp!==null&&(e.in_lamp=this.lamp)}}};var S_={C:0,D:2,E:4,F:5,G:7,A:9,B:11},xf=s=>{let t=/^([A-G])([#b]?)(\d)$/.exec(s);return 12*(+t[3]+1)+S_[t[1]]+(t[2]==="#"?1:t[2]==="b"?-1:0)},Pl=s=>{let t=0;return s.split("|").flatMap((e,i)=>(t=i*3,e.trim().split(/\s+/).filter(Boolean).map(n=>{let[r,a]=n.split(":"),o=r==="-"?null:[t,xf(r),+a];return t+=+a,o}).filter(Boolean)))},gf=s=>s.split("|").map(t=>t.trim().split(" ").map(xf)),Mh={major:{home:"G",chords:gf("G2 B3 D4 G4|F#2 A3 D4 F#4|E2 B3 E4 G4|D2 B3 D4 F#4|C2 C4 E4 G4|B2 B3 D4 G4|A2 C4 E4 G4|D2 A3 D4 F#4|G2 B3 D4 G4|F#2 A3 D4 F#4|E2 B3 E4 G4|D#2 A3 B3 F#4|C2 C4 E4 G4|D2 B3 D4 G4|D2 A3 C4 F#4|G2 B3 D4 G4"),tune:Pl("B4:2 D5:1|A4:2 D5:1|G4:1.5 A4:.5 B4:1|F#4:3|E4:1 G4:1 C5:1|B4:2 G4:1|A4:1 C5:1 E5:1|D5:3|B4:1 D5:1 G5:1|F#5:2 D5:1|E5:1.5 D5:.5 B4:1|D#5:2 F#5:1|E5:1 G5:1 E5:1|D5:1.5 C5:.5 B4:1|C5:1 A4:1 F#4:1|G4:3"),answer:Pl("D5:3|D5:1.5 C#5:.5 D5:1|B4:3|D5:2 B4:1|G4:3|D5:1 E5:1 D5:1|C5:3|A4:1 B4:1 C5:1|D5:3|A4:3|G4:1 B4:1 E5:1|B4:3|C5:3|B4:1 A4:1 G4:1|F#4:3|B4:3")},minor:{home:"E",chords:gf("E2 B3 E4 G4|D#2 A3 B3 F#4|D2 B3 E4 G4|C#2 A3 C#4 E4|C2 C4 E4 G4|B2 B3 D4 G4|A2 C4 E4 A4|B2 A3 D#4 F#4|E2 B3 E4 G4|D2 A3 D4 F#4|C2 C4 E4 G4|B2 B3 D4 G4|A2 C4 E4 A4|G2 B3 E4 G4|B2 A3 D#4 F#4|E2 B3 E4 G4"),tune:Pl("E5:2 B4:1|A4:1 B4:1 F#4:1|G4:2 E4:1|E4:1 A4:1 C#5:1|C5:1.5 B4:.5 A4:1|B4:1 D5:1 G5:1|E5:1.5 D5:.5 C5:1|B4:3|G4:1 B4:1 E5:1|F#5:1.5 E5:.5 D5:1|E5:2 C5:1|D5:1 B4:1 G4:1|C5:1 E5:1 A4:1|B4:2 G4:1|A4:1 F#4:1 D#4:1|E4:3"),answer:Pl("G4:3|F#4:3|B4:1 G4:1 B4:1|A4:3|G4:3|G4:1 B4:1 D5:1|C5:3|D#5:2 B4:1|E5:3|D5:3|C5:1 B4:1 A4:1|G4:3|E4:3|G4:1 F#4:1 E4:1|D#4:3|B4:3")}},vf=[{t:"major",up:0,bpm:84},{t:"minor",up:-2,bpm:76},{t:"minor",up:0,bpm:66},{t:"major",up:3,bpm:88},{t:"major",up:5,bpm:80}],bh=["cello","bassoon","flute","drum","pizz","celesta","clarinet","violin","oboe","horn"];var Sh=new URL("../audio/",import.meta.url),wh=(s,t,e)=>Math.max(t,Math.min(e,s)),Ll=class{constructor(t){this.set=t,this.buf=new Map,this.loops={},this.awake=[],this.act=0,this.energy=0,this.t=0,this.lines=new Map,this.level=0,this.man=null}async start(){if(this.ctx){this.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"}),i=m=>{let v=e.createGain();return v.gain.value=m,v};this.master=i(1);let n=e.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=6,n.attack.value=.004,n.release.value=.2,this.master.connect(n).connect(e.destination),this.music=i(0),this.fx=i(0),this.voice=i(0),this.duck=i(1),this.music.connect(this.duck).connect(this.master),this.fx.connect(this.master),this.voice.connect(this.master),this.volumes(!0);let r=e.sampleRate*2.4|0,a=e.createBuffer(2,r,e.sampleRate);for(let m=0;m<2;m++){let v=a.getChannelData(m),f=0;for(let g=0;g<r;g++){let _=g/r;f+=(Math.random()*2-1-f)*(.55-.45*_),v[g]=f*Math.pow(1-_,3.2)*(g<300?g/300:1)}}this.rev=e.createConvolver(),this.rev.buffer=a,this.revIn=i(1);let o=i(.9);this.revIn.connect(this.rev).connect(o).connect(this.duck),this.fxRev=i(.18),this.fxRev.connect(this.rev);let l=e.createBiquadFilter();l.type="highpass",l.frequency.value=380;let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=3100;let h=e.createBiquadFilter();h.type="peaking",h.frequency.value=1500,h.gain.value=5;let u=e.createWaveShaper();u.curve=Float32Array.from({length:257},(m,v)=>Math.tanh((v-128)/128*1.7)*.8),this.tin=l,l.connect(c).connect(h).connect(u).connect(this.voice),this.hall=i(1),this.hall.connect(this.voice);let d=i(.16);this.hall.connect(d).connect(this.rev),this.meter=e.createAnalyser(),this.meter.fftSize=512,this.md=new Float32Array(512),e.onstatechange=()=>{e.state==="interrupted"&&(this.wasCut=!0)},this.man=await(await fetch(new URL("sounds.json",Sh))).json();let p=["wipe","squeak","roll","buy",...Object.keys(this.man.band)];await Promise.all(p.map(m=>this.get(m))),this.ready=!0,this.next=e.currentTime+.4,this.beat=0;for(let m of Object.keys(this.man.fx))this.get(m)}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}suspend(){this.ctx?.suspend().catch(()=>{})}volumes(t){if(!this.ctx)return;let e=this.set,i=this.ctx.currentTime,n=e.mute?0:1;for(let[r,a]of[[this.music,e.music*.8],[this.fx,e.fx],[this.voice,e.voice*1.15]])t?r.gain.value=a*a*n:r.gain.setTargetAtTime(a*a*n,i,.05)}async get(t){return this.buf.has(t)||this.buf.set(t,(async()=>{try{let e=this.man.fx[t]?.f??this.man.band[t].f,i=await this.ctx.decodeAudioData(await(await fetch(new URL(e,Sh))).arrayBuffer());return this.buf.set(t,i),i}catch{return this.buf.delete(t),null}})()),this.buf.get(t)}play(t,e={}){if(!this.ready||this.set.mute)return;let i=this.buf.get(t),n=this.man.fx[t];if(!i||i instanceof Promise||!n)return;let r=this.ctx,a=n.cuts??[[0,i.duration]];this.lastCut??={};let o=Math.random()*a.length|0;a.length>1&&o===this.lastCut[t]&&(o=(o+1)%a.length),this.lastCut[t]=o;let l=r.createBufferSource(),c=r.createGain(),h=r.createStereoPanner();l.buffer=i,l.playbackRate.value=(e.rate??1)*(.96+Math.random()*.08),c.gain.value=e.v??1,h.pan.value=wh(e.pan??0,-.8,.8),l.connect(c).connect(h),h.connect(this.fx),h.connect(this.fxRev),l.start(r.currentTime+(e.at??0),a[o][0],a[o][1])}loop(t,e,i=1,n=.06){if(!this.ready)return;let r=this.loops[t];if(!r){if(e<.004)return;let o=this.buf.get(t),l=this.man.fx[t];if(!o||o instanceof Promise)return;let c=this.ctx.createBufferSource(),h=this.ctx.createGain();c.buffer=o,c.loop=!0,c.loopStart=l.loop[0],c.loopEnd=l.loop[1],h.gain.value=0,c.connect(h),h.connect(this.fx),["peel","giant","march"].includes(t)&&h.connect(this.fxRev),c.start(0,l.loop[0]+Math.random()*(l.loop[1]-l.loop[0])),r=this.loops[t]={s:c,g:h}}let a=this.ctx.currentTime;r.g.gain.setTargetAtTime(e,a,n),r.s.playbackRate.setTargetAtTime(i,a,.08),e<.004?(r.idle=(r.idle??0)+1,r.idle>400&&(r.s.stop(),delete this.loops[t])):r.idle=0}note(t,e,i,n,r,a=0){let o=this.buf.get(t),l=this.man.band[t];if(!o||o instanceof Promise)return;let c=l.keys[0];for(let y of l.keys)Math.abs(y[0]-e)<Math.abs(c[0]-e)&&(c=y);let h=this.ctx,u=h.createBufferSource(),d=h.createGain(),p=h.createStereoPanner();u.buffer=o;let m=2**((e-c[0])/12+(this.bend??0)/12);u.playbackRate.value=m;let v=l.soft?.07:.004,f=l.soft?.22:.12,g=(c[2]-.06)/m,_=Math.min(n,g);d.gain.setValueAtTime(0,i),d.gain.linearRampToValueAtTime(r*l.v,i+v),d.gain.setValueAtTime(r*l.v,i+Math.max(v,_-f)),d.gain.linearRampToValueAtTime(0,i+_+(l.soft?.1:.2)),p.pan.value=a,u.connect(d).connect(p),p.connect(this.music);let S=h.createGain();S.gain.value=l.wet??.35,p.connect(S).connect(this.revIn),u.start(i,c[1],c[2]),u.stop(i+_+.3)}get room(){return vf[this.act]}chord(){let t=Mh[this.room.t],e=Math.floor((this.beat??0)/3)%16;return t.chords[e].map(i=>i+this.room.up)}run(t=4,e="celesta",i=.5,n=12){if(!this.ready)return;let r=this.chord().slice(1),a=this.ctx.currentTime;for(let o=0;o<t;o++)this.note(e,r[o%r.length]+n+12*Math.floor(o/r.length),a+.01+o*.065,.9,i*(.7+.3*o/t),(o/t-.5)*.5)}schedule(){let t=this.ctx;if(this.hush){this.next=Math.max(this.next,t.currentTime+.3);return}for(this.next<t.currentTime-.5&&(this.next=t.currentTime+.1);this.next<t.currentTime+.35;){let e=60/this.room.bpm/(this.slowly??1);this.half(this.beat,this.next,e),this.beat+=.5,this.next+=e/2}}half(t,e,i){let n=this.room,r=Mh[n.t],a=t%48,o=Math.floor(t/48),l=Math.floor(a/3),c=a%3,h=r.chords[l].map(y=>y+n.up),u=y=>this.awake.includes(y),d=()=>(Math.random()-.5)*.012,p=c%1===0,m=this.energy,v=[0,2,6,7,8,9].filter(u),f=v.length?v[o%v.length]:-1,g=v.length>2?v[(o+2)%v.length]:-1,_=o%4===3&&v.length<3;p?c===0?(this.note("harpsichord",h[0]+12,e+d(),i*2.6,.5,-.2),this.note("bass",h[0]+(h[0]<40,0),e,i*1.5,.62,.05)):(this.note("harpsichord",h[c],e+d(),i*1.4,.34+m*.1,-.2),c===2&&this.note("harpsichord",h[3],e+.02+d(),i,.26,-.15)):(m>.25||o%2)&&this.note("harpsichord",h[1+Math.floor(c+l)%3]+(m>.6?12:0),e+d(),i*.8,.16+m*.22,-.2);let S=(y,T,w,x,b)=>{for(let[C,R,L]of y)C>=a-.001&&C<a+.499&&this.note(T,R+n.up+w,e+(C-a)*i+d()+.01,L*i*1.02,x,b)};if(!_)if(f<0)o%3!==2&&S(r.tune,"harpsichord",0,.5,-.1);else{let y=bh[f];S(r.tune,y,y==="flute"?12:y==="cello"||y==="horn"?-12:0,.62,[.25,0,.35,0,0,0,-.35,.3,-.25,.1][f])}if(g>=0&&g!==f){let y=bh[g];S(r.answer,y,y==="flute"?12:y==="cello"||y==="horn"?-12:0,.36,-.3)}if(u(1)&&p&&c!==1&&this.note("bassoon",h[0]+12+(c===2?7:0)-(h[0]+12>52?12:0),e+d(),i*.7,.42,.3),u(4)&&(c===1||c===2)&&(this.note("pizz",h[c+1]+12,e+d(),.6,.42,.35),m>.5&&this.note("pizz",h[1]+12,e+i*.5,.5,.26,.35)),u(5)&&l%2===1&&!p&&this.note("celesta",h[1+Math.floor(c)%3]+24,e+d(),1.2,.25,-.4),u(3)&&(this.act===0||m>.3)){let y=c===0?.5:c===2?.3:c===2.5?.24:0;y&&this.note("drum",60,e+d(),.3,y*(.5+m*.5),.15)}u(0)&&f!==0&&c===0&&this.note("cello",h[1]-(h[1]>60?12:0),e,i*2.9,.3,.25),u(9)&&f!==9&&c===0&&l%2===0&&this.note("horn",h[2]-12,e,i*5.6,.28,.1),u(7)&&f!==7&&c===0&&(this.note("violin",h[3]+12,e,i*1.45,.22,.4),this.note("violin",h[2]+12,e+i*1.5,i*1.4,.22,-.4))}async line(t){return!this.ctx||!this.man?null:(this.lines.has(t)||this.lines.set(t,(async()=>{try{let e=await fetch(new URL(`voice/${t}.mp3`,Sh));return e.ok?await this.ctx.decodeAudioData(await e.arrayBuffer()):null}catch{return null}})()),this.lines.get(t))}async speak(t,e,i){let n=await this.line(t);if(!n||!this.ctx||this.ctx.state!=="running")return null;let r=this.ctx,a=r.createBufferSource();a.buffer=n,this.said?.stop?.(),this.said=a,a.connect(this.meter);let o=r.currentTime+(e==="tin"?.16:.02);return e==="tin"?(this.play("intercom",{v:.35}),a.connect(this.tin)):e==="near"?a.connect(this.voice):a.connect(this.hall),this.duck.gain.setTargetAtTime(.42,r.currentTime,.12),a.start(o),i?.(n.duration),new Promise(l=>{a.onended=()=>{this.said===a&&(this.said=null,this.duck.gain.setTargetAtTime(1,r.currentTime,.4)),l(n.duration)}})}hushVoice(){try{this.said?.stop()}catch{}}loud(){if(!this.said||!this.meter)return 0;this.meter.getFloatTimeDomainData(this.md);let t=0;for(let e of this.md)t+=e*e;return wh(Math.sqrt(t/512)*7,0,1)}frame(t,e){if(!this.ready||this.ctx.state!=="running")return;this.energy+=((e.down?.35+Math.min(.65,e.rub):0)-this.energy)*t*.8,this.schedule();let i=wh(e.speed/700,0,1.6),n=e.down&&!e.pulling;this.loop("wipe",n?(.1+.5*Math.min(1,i))*(.35+.65*Math.min(1,e.rub*2+.2)):0,.75+i*.45),this.loop("peel",e.pulling&&e.peel>.02?.25+.6*e.peel:0,.8+e.tension*.5),n&&e.rub<.22&&i>.35&&(this.sq=(this.sq??0)-t)<0&&(this.sq=.22+Math.random()*.5,this.play("squeak",{v:.22,rate:.9+i*.3,pan:e.pan})),n&&e.varnish&&(this.ck=(this.ck??0)-t*i)<0&&(this.ck=.12+Math.random()*.3,this.play("crackle",{v:.16,pan:e.pan})),this.loop("fizz",e.mix===2||e.mix===1?e.react*.3:0,1,.2),this.loop("smoulder",e.mix>2?e.react*.32:0,1,.2),this.loop("march",e.march?.2:0,1,.4),this.loop("polish",e.polish?.08:0,1,.3),this.loop("lens",e.lens?.25:0,1,.1),this.loop("giant",e.giant*.7,1,.3),this.loop("room",.22,1,.5);for(let[r,a]of Object.entries(e.air))this.loop(r,a*.34,1,.8)}};var _f={pell:"Mr Pell, night porter",ines:"Ines Marrow",note:"The notebook",duchess:"The Dowager Duchess",lobster:"The Lobster",cherub:"The Cherub",soldiers:"The Pasture Regiment",maid:"Grietje",astronomer:"Doctor Quill",cat:"The Cat",sister1:"Honoria Bellacourt",sister2:"Araminta Bellacourt",poet:"Lucian Thrale, Poet",augusta:"Augusta Vane",founder:"Sir Erasmus Halloway",real:"Ines Marrow"},Eh={p_start:["pell","Evening, Miss Marrow. Pell here, on the night desk. Start with the big one. They've been waiting two hundred years for a wipe."],p_roll:["pell","Swab's full. Give it a flick and it'll turn to a clean side."],p_trolley:["pell","The trolley's yours. Spend what shines."],d_wake:["duchess","At last. Two hundred years behind other people's cigars. Don't gawp, child. There is a whole wall of us."],d_work:["duchess","I shall point. You shall scrub."],p_wake:["pell","Ah. They do that. Nobody minds, if you don't."],p_lobster:["pell","Next along, the lobster. Don't read anything into the expression."],l_wake:["lobster","I was painted at my worst moment. I should like to be useful now. Have you a cloth?"],p_estuary:["pell","That one's just a view. Clean it right through and see what it does to the room."],i_morning:["ines","Oh. That's morning. In the frame."],p_morning:["pell","Is it? It's pitch dark where you are. Out here, I mean. Out here."],c_wake:["cherub","Four hundred years I've held this pose. Four hundred. My back's gone."],c_work:["cherub","Fan? I'll fan. It's better than pouting."],p_battle:["pell","Battle of Little Pasture. Nobody won. Mostly they were sorry about the grass."],s_wake:["soldiers","Pasture Regiment! Shoulder swabs! By the left, and mind the paint, advance!"],i_cover:["ines","Someone's been painted out of this one."],p_cover:["pell","Same woman every time, I'm told. Carry on. You're doing lovely."],p_midnight:["pell","That's midnight, Miss Marrow."],i_midnight:["ines","It was midnight when I started."],p_midnight2:["pell","It often is. The trolley's been tidied away. The company can stay up."],n_one:["note","Page one. If you are reading this, trust your hands. They have been right for longer than you have."],p_dutch:["pell","The Dutch Rooms. Brown gravy, most of it. Somewhere under there it's daytime."],m_wake:["maid","Nobody ever let me put down the jug. There. Now, who is going to do this properly?"],m_work:["maid","Dirty swab? Give. Clean swab. Go."],p_frost:["pell","Mind the ice. I'd say don't lean in too far, but you never listen."],p_rake:["pell","There's a hinge on that lamp. Bring it down low and the edges show. Old paint that was never meant to be there."],i_edge:["ines","There's an edge. It lifts."],a_astro:["astronomer","One moment. I had a star under my thumb. Ah. No. It's a crumb. Join these up, would you?"],k_wake:["cat","I did it. I would do it again."],p_regents:["pell","Board of Governors. Somebody paid extra to look kind."],i_found:["ines","There you are."],p_found:["pell","What's she doing, in that one?"],i_found2:["ines","Looking at me. She's holding a swab."],n_two:["note","Augusta Vane. First conservator of this house. I am told I was also the last."],p_again:["pell","Midnight again."],i_long:["ines","Mr Pell? How long have I been here?"],p_long:["pell","Long enough that I bring two cups up now. Keep going."],p_store:["pell","The Store. Nothing down here was meant to be seen. I'd call that a recommendation."],p_lens:["pell","Two pictures on one canvas, that. The lens shows you what's underneath. You can only keep one."],h_one:["sister1","She started it."],h_two:["sister2","I was painted first."],p_light:["pell","Careful of the storm. It's been holding its breath since eighteen-oh-nine."],t_wake:["poet","You have freed me from horses. I shall sigh for you. Constantly. At no charge."],p_retouch:["pell","Some of that one's simply gone. You'll have to paint it back. Small strokes. You've the hand for it."],i_room:["ines","Mr Pell. This is a picture of my room. That's my trolley. That's my lamp."],p_room:["pell","Yes. I was hoping you'd get to that one last."],i_turn:["ines","The wall is cracked. No. Not the wall. The air."],n_last:["note","Last page. I never met her. I painted her anyway. A conservator, working late. I thought somebody would need one."],p_turn:["pell","Don't be frightened. There's somebody out here with a swab, and they're ever so careful."],p_garden:["pell","You can step right into this one, if you like. Wipe your feet."],f_wake:["founder","Who authorised this? I had that woman varnished for a reason!"],f_hit:["founder","Unhand my brush!"],f_brown:["founder","That is my brown!"],d_founder:["duchess","Erasmus. You are a draught in a wig."],f_walls:["founder","I paid for these walls. I decide who is on them."],i_walls:["ines","She did the work."],f_lost:["founder","It was only ever a little paint."],g_hello:["augusta","Hello, Ines. You are exactly as I imagined. Well. I did have to imagine all of you."],g_sky:["augusta","Shall we do the sky?"],p_sky:["pell","This is the last of it. Both sides at once. Everybody up."],g_meet:["augusta","There's a hand on the other side. Go and meet it."],r_hello:["real","Oh. Hello, you."],p_end:["pell","Found her, have you, Miss Marrow?"],r_end:["real","She was here the whole time. Look. She's holding a swab."],p_kettle:["pell","Kettle's on."],p_post:["pell","They've asked for a few more. Odd requests, some of them. I've pinned them up."],p_bloom:["pell","Bit strong, that bottle. It leaves a haze. Spit'll bring it back. Spit always does."],p_tear:["pell","Tore, did it? It happens. Pick up the new edge."],p_mix:["pell","Pour two together and stand back. I'm not supposed to say that."],p_school:["pell","Three aprons on the hook. You can only wear the one."],d_quip1:["duchess","You have missed a bit."],d_quip2:["duchess","In my day one was dusted by professionals."],l_quip1:["lobster","Leave the left corner, if you can. I have grown fond of it."],l_quip2:["lobster","It shines. I had forgotten that things did."],c_quip1:["cherub","Is that the good solvent? Don't waste it on angels."],s_quip1:["soldiers","Left! Left! Left a bit!"],m_quip1:["maid","Long strokes. You are not scratching a dog."],a_quip1:["astronomer","Fascinating. Dirt."],k_quip1:["cat","No."],t_quip1:["poet","Ah, the yellow. It had my best years."],h_quip1:["sister1","Her side is worse."],h_quip2:["sister2","Her face is worse."],g_quip1:["augusta","With the brushwork. There. Do you feel it?"],g_quip2:["augusta","I used to talk to you while I worked. It helped."]};var yf={1:["p_lobster"],2:["p_estuary"],4:["p_battle"],5:["p_dutch"],6:["p_frost"],9:["p_regents"],10:["p_store"],12:["p_light"],14:["p_retouch"],15:["p_garden"],18:["p_sky"]},w_=[["d_wake","p_wake","d_work"],["l_wake"],["c_wake","c_work"],["s_wake"],["m_wake","m_work"],["a_astro"],["k_wake"],["h_one","h_two"],["t_wake"],["g_hello","g_sky"]],Mf={2:["i_morning","p_morning"],3:["i_cover","p_cover"],14:["i_room","p_room"],17:["f_lost"]},bf=[["d_quip1","d_quip2"],["l_quip1","l_quip2"],["c_quip1"],["s_quip1"],["m_quip1"],["a_quip1"],["k_quip1"],["h_quip1","h_quip2"],["t_quip1"],["g_quip1","g_quip2"]],E_={sister1:"sisters",sister2:"sisters2"},Dl=class{constructor(t){this.g=t,this.q=[],this.seen=new Set,this.now=null,this.gap=0,this.quiet=0,this.quip=60}say(...t){for(let e of t)Eh[e]&&!this.q.includes(e)&&(this.q.push(e),this.g.audio.line(e))}once(...t){return this.seen.has(t[0])?!1:(t.forEach(e=>this.seen.add(e)),this.say(...t),!0)}clear(){this.q=[],this.g.audio.hushVoice(),this.end()}end(){this.now&&(this.now=null,this.gap=.4,this.g.ui.speech(),this.g.gal.voice={})}frame(t){let e=this.g,i=this.now;if(i){i.t+=t;let n=E_[i.who]??i.who,r=i.heard?e.audio.loud():Math.max(0,Math.sin(i.t*17)*Math.sin(i.t*5.3))*.8;e.gal.voice=i.t<i.d?{[n]:r}:{},i.t>i.d+(i.heard?.25:.5)&&this.end();return}if(!((this.gap-=t)>0)){if(this.q.length){this.start(this.q.shift()),this.quiet=0;return}this.quiet+=t}}start(t){let e=this.g,[i,n]=Eh[t],r=this.now={id:t,who:i,t:0,d:1+n.split(" ").length*.33,heard:!1};e.set.captions&&e.ui.speech(_f[i],n);let a=i==="pell"?e.sim.ended||this.near?"near":"tin":i==="ines"||i==="real"?"near":"hall";e.audio.speak(t,a,o=>{this.now===r&&(r.heard=!0,r.t=0,r.d=o+(a==="tin"?.16:0))}).catch(()=>{}),(t.endsWith("_wake")||t==="h_one"||t==="a_astro"||t==="g_hello")&&(e.gal.climbHold=Math.max(3.4,r.d+1.4))}enter(t){let e=this.g.sim;e.rule||e.save_mark||yf[t]&&!e.arr("done",t)&&this.once(...yf[t])}woke(t){this.once(...w_[t])}done(t){Mf[t]&&this.once(...Mf[t])}event(t,e){let i=this.g.sim;t===bt.EV_FOUND?this.once("i_edge"):t===bt.EV_TEAR?this.once("p_tear"):t===bt.EV_BLOOM?(this.bl=(this.bl??0)+1,this.bl>30&&this.once("p_bloom")):t===bt.EV_AUGUSTA?this.once("i_found","p_found","i_found2","n_two"):t===bt.EV_FOE?i.canvas===16?this.once("f_wake","d_founder"):i.canvas===17&&this.once("f_brown"):t===bt.EV_FOE_HIT&&(e===1||e===4)?this.say("f_hit"):t===bt.EV_BUY&&e===bt.GLASS&&this.once("p_mix")}watch(){let t=this.g,e=t.sim,i=t.ui;if(t.mode!=="play")return;let n=e.left/e.total_dirt;if(!e.act&&e.canvas===0&&(e.stat_strokes>=1&&e.left<e.total_dirt*.995&&this.once("p_start"),e.lustre>=48&&!this.now&&!this.q.length&&this.once("p_trolley")),e.load>.97&&e.stat_strokes>1&&!this.seen.has("p_roll")&&!this.now&&!this.q.length&&(this.once("p_roll"),i.hint(t.rollHint(),7)),e.furthest>=6&&e.canvas>=6&&n<.85&&this.once("p_rake")&&i.hint(t.hintFor("rake"),9),e.canvas===10&&n<.8&&this.once("p_lens")&&i.hint(t.hintFor("lens"),9),e.soak>1&&!this.seen.has("h_soak")&&(this.seen.add("h_soak"),i.hint("Slow going softens it. The longer you work at this one, the looser it gets.",7)),e.canvas===17&&n<.55&&this.once("f_walls","i_walls"),e.canvas===18&&e.giant_on>.5&&n<.06&&this.once("g_meet"),e.canvas>=14&&e.canvas<=16&&n<.4&&!this.seen.has("h_retouch")&&!e.rule&&(this.seen.add("h_retouch"),i.hint(t.hintFor("retouch"),9)),this.quiet>this.quip&&!e.rule){let r=[0,1,2,3,4,5,6,7,8,9].filter(a=>e.staff(a,"awake")&&e.staff(a,"post")===1);if(r.length){let a=r[Math.random()*r.length|0],o=bf[a][Math.random()*bf[a].length|0];o!==this.lastQuip&&(this.lastQuip=o,this.say(o),o==="h_quip1"&&this.say("h_quip2"))}this.quip=75+Math.random()*60,this.quiet=0}}};var es="mind-the-varnish",Th=es+"-before",Sf=es+"-settings",wf=s=>{let t="";for(let e=0;e<s.length;e+=32768)t+=String.fromCharCode(...s.subarray(e,e+32768));return btoa(t)},Ef=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0)),Ah=s=>{let t=2166136261;for(let e=0;e<s.length;e++)t=Math.imul(t^s.charCodeAt(e),16777619);return(t>>>0).toString(36)},T_=s=>{let t=[];for(let e=0;e<s.length;){let i=1;for(;i<255&&s[e+i*4]===s[e]&&e+i*4<s.length;)i++;t.push(i,s[e]),e+=i*4}return t};function A_(s){let t=[];for(let r=0;r<4;r++)t.push(T_(s.subarray(r)));let e=t.reduce((r,a)=>r+a.length+4,0),i=new Uint8Array(e),n=0;for(let r of t)new DataView(i.buffer).setUint32(n,r.length),i.set(r,n+4),n+=r.length+4;return wf(i)}function Rh(s,t){let e=Ef(s),i=new Uint8Array(t),n=new DataView(e.buffer),r=0;for(let a=0;a<4;a++){let o=n.getUint32(r);if(r+=4,r+o>e.length)throw Error("short");let l=a;for(let c=0;c<o;c+=2)for(let h=0;h<e[r+c]&&l<t;h++,l+=4)i[l]=e[r+c+1];r+=o}return i}function Tf(s,t){let{fields:e,cells:i}=s.exportState();return{v:1,t:Date.now(),f:e.map(n=>Number.isFinite(n)?+n.toPrecision(12):0),c:A_(i),x:t}}function Ch(s){try{let t=JSON.stringify(s),e=localStorage.getItem(es);return e&&localStorage.setItem(Th,e),localStorage.setItem(es,Ah(t)+"."+t),!0}catch{return!1}}var Af=s=>{if(!s)return null;let t=s.indexOf("."),e=s.slice(t+1);if(t<0||Ah(e)!==s.slice(0,t))return null;try{let i=JSON.parse(e);return i?.v===1&&Array.isArray(i.f)&&typeof i.c=="string"?i:null}catch{return null}};function Rf(){try{for(let s of[es,Th]){let t=Af(localStorage.getItem(s));if(t)return t}}catch{}return null}function Cf(){try{return!!localStorage.getItem(es)}catch{return!1}}function If(){try{localStorage.removeItem(es),localStorage.removeItem(Th)}catch{}}var Pf=s=>{let t=JSON.stringify(s);return"VARNISH1."+Ah(t)+"."+wf(new TextEncoder().encode(t))};function Lf(s){let t=/^VARNISH1\.(\w+)\.([A-Za-z0-9+/=]+)$/.exec(s.replace(/\s+/g,""));if(!t)return null;try{return Af(t[1]+"."+new TextDecoder().decode(Ef(t[2])))}catch{return null}}var R_={music:.7,fx:.85,voice:1,mute:!1,captions:!0,quality:"auto",hold:"hold",autoroll:!1,notear:!1,ghost:!1,above:!1,calm:!1,flash:!0,buzz:!0,text:1};function Df(){let s={};try{s=JSON.parse(localStorage.getItem(Sf)||"{}")}catch{}let t={...R_,calm:matchMedia("(prefers-reduced-motion:reduce)").matches};for(let e in t)typeof s?.[e]==typeof t[e]&&(t[e]=s[e]);return t}function Nf(s){try{localStorage.setItem(Sf,JSON.stringify(s))}catch{}}var ia=s=>new Promise(t=>setTimeout(t,s));var I_=[["The Night Shift",`by Augusta Vane
oil on canvas, two hundred years late`],["Conserved by","Ines Marrow"],["Night desk","Mr Pell"],["With",`The Dowager Duchess
The Lobster
The Cherub
The Pasture Regiment
Grietje, with the Jug
Doctor Quill
The Cat Who Did It
The Sisters Bellacourt
Lucian Thrale
Augusta Vane`],["Opposed by","Sir Erasmus Halloway, Benefactor"],["A game by","nearbycoder"],["Made with",`Code, rules, shaders and score written by Claude
Paintings and figures made with OpenAI image generation
Voices and sounds made with OpenAI Sound
Instruments from MuseScore General
Game logic in Blood, pictures with three.js`],["Thank you","for your patience with the varnish"]],Nl=class{constructor(t){this.g=t,this.on=!1,this.p=0,this.smile=0,this.t=0}async start(){if(this.on)return;this.on=!0;let t=this.g,e=t.stage,i=e.out.uniforms;t.mode="ending",t.ui.closeTrolley(),t.ui.hud.style.opacity=0,t.ui.hud.inert=!0,t.audio.hush=!0,t.story.clear();let[n,r]=await Promise.all([Le("real-ines.webp"),Le("smile-real-ines.webp")]);this.tex=[ke(n),ke(r)],i.tReal.value=this.tex[0],i.tSmile.value=this.tex[1],this.shot=e.snapshot(),await ia(900),this.wiping=!0,t.audio.play("crack",{v:.6}),await this.till(()=>this.p>=1,9e3),t.story.near=!0,t.story.say("r_hello"),await this.said(),await ia(700),t.story.say("p_end"),await this.said(),this.smiling=!0,t.story.say("r_end"),await this.said(),await ia(900),t.story.say("p_kettle"),await this.said(),await ia(1200),this.fade=1,await ia(1400),this.wiping=this.smiling=!1,this.p=0,i.uReal.value=0,t.gal.frameFinal(this.shot),e.room(4,!0),t.gal.cut=!0,t.audio.hush=!1,this.fade=0,this.credits()}till(t,e){return new Promise(i=>{let n=performance.now(),r=()=>t()||performance.now()-n>e?i():setTimeout(r,60);r()})}said(){return this.till(()=>!this.g.story.now&&!this.g.story.q.length,16e3)}credits(){let t=this.g,e=k("div",{class:"roll"},I_.map(([i,n])=>[k("h2",{},i),k("p",{},n.split(`
`).flatMap((r,a)=>a?[k("br"),r]:[r]))]).flat());this.el=k("div",{id:"credits"},e),document.getElementById("layer").append(this.el),this.rollEl=e,this.y=0,this.skip=k("button",{class:"act q",style:"position:fixed;left:18px;bottom:18px;background:#f4e6c4;color:#33241a",onclick:()=>this.finish()},"Close the credits"),this.el.append(this.skip),this.skip.style.pointerEvents="auto",t.mode="credits",t.focusSkip=this.skip,setTimeout(()=>this.skip.focus({preventScroll:!0}),50)}finish(){if(!this.el)return;this.el.remove(),this.el=null;let t=this.g;t.ui.hud.style.opacity=1,t.ui.hud.inert=!1,t.mode="done",this.on=!1,t.save(),t.story.once("p_post"),t.gallery()}frame(t){let e=this.g.stage.out.uniforms,i=this.g.stage;(this.on||this.white>0)&&(this.white=(this.white??0)+((this.fade??0)-(this.white??0))*Math.min(1,t*2.4),i.white=this.white<.004?0:this.white),this.on&&(this.wiping&&(this.p=Math.min(1,this.p+t/6.5)),e.uReal.value=this.p,this.smile+=((this.smiling?1:0)-this.smile)*Math.min(1,t*1.8),e.uSmile.value=this.smile,this.wiping&&this.p<1&&this.g.audio.loop("giant",.9,1,.2),this.el&&(this.y+=t*(this.g.input.down||this.g.input.latch?220:46),this.rollEl.style.transform=`translateY(${-this.y}px)`,this.y>this.rollEl.offsetHeight+innerHeight+40&&this.finish()))}};var Fl=document.getElementById("boot"),Uf=document.getElementById("bootline"),Xs=new URLSearchParams(location.search),qs=s=>new Promise(t=>setTimeout(t,s)),Ul=s=>{Fl.classList.remove("off"),Uf.textContent=s};addEventListener("error",s=>{window.G||Ul("Something went wrong while loading. Reload to try again.")});var Ih=class{constructor(){this.set=Df(),this.mode="boot",this.saved=0,this.time=0,this.act=this.actions()}async load(){let t=document.getElementById("view");if(!document.createElement("canvas").getContext("webgl2"))return Ul("This game needs WebGL 2, which this browser does not offer.");let[e,,i,n,r]=await Promise.all([Gh(new URL("../game.wasm",import.meta.url)),nf(),Le("crackle.webp"),Le("damask.webp"),Le("gilt.webp")]);this.sim=e,af(r);let a=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<900,o=Xs.get("q")||(this.set.quality!=="auto"?this.set.quality:a?"medium":"high");rf(o==="low"?2:8),this.tex={crackle:ke(i,{wrap:1,data:1}),damask:ke(n,{wrap:1}),gilt:ke(r,{wrap:1})},this.stage=new ml(t,o,this.tex),this.gal=new Tl(this.stage,e,this.tex),this.audio=new Ll(this.set),this.ui=new Rl(this),this.input=new Il(t,this),this.story=new Dl(this),this.ending=new Nl(this),this.applySettings();let l=Xs.has("new")?null:Rf(),c=null,h=!l&&Cf()&&!Xs.has("new");l&&e.importFields(l.f)?(this.restore(l),c=l):l=null;let u=Xs.has("c")&&!l?+Xs.get("c"):e.canvas;Uf.textContent=Yt[u].title,this.gal.museum=!!e.ended&&!e.rule;let d=await this.gal.mount(u);if(e.setGuide(d),l)try{e.importCells(Rh(l.c,bt.PACK_BYTES))}catch{e.open(u)}else e.open(u);(e.woke>0||e.finish>=1)&&(this.gal.out=1),this.gal.upload(!0),this.gal.cut=!0,this.layout(),matchMedia("(pointer:coarse)").matches?this.input.use("touch"):this.input.use("mouse"),this.mode="play",this.begun=!!l,l?(this.ui.title.hidden=!0,e.finish>=1&&this.finished(e.canvas,!0)):this.ui.tl.innerHTML='They\u2019ve been waiting two hundred years for a wipe.<br><span style="font:700 17px Alegreya,sans-serif">'+this.input.word()+"</span>",h&&this.ui.hint("The saved night could not be read, so this is a fresh one.",7),this.last=performance.now(),requestAnimationFrame(p=>this.frame(p)),await qs(60),Fl.classList.add("off"),setTimeout(()=>Fl.remove(),900),c&&(this.away((Date.now()-c.t)/1e3),this.apron()),this.stage.turn=this.turnGoal(),addEventListener("visibilitychange",()=>{document.hidden?(this.save(),this.audio.suspend(),this.hid=Date.now()):(this.audio.resume(),this.last=performance.now(),this.hid&&Date.now()-this.hid>9e4&&this.away((Date.now()-this.hid)/1e3),this.hid=0)}),addEventListener("pagehide",()=>this.save()),t.addEventListener("webglcontextlost",p=>{p.preventDefault(),this.save(),Ul("The graphics card dropped the picture. Your work is saved. Reload to carry on."),document.body.append(Fl)})}restore(t){let e=t.x??{};this.story.seen=new Set(Array.isArray(e.seen)?e.seen.filter(i=>typeof i=="string").slice(0,300):[]),this.eggs=new Set(Array.isArray(e.eggs)?e.eggs.slice(0,20):[]),this.restocked=!!e.restocked}record(){return Tf(this.sim,{seen:[...this.story.seen],eggs:[...this.eggs??[]],restocked:!!this.restocked})}save(){this.sim.save_mark||!["play","done","walk"].includes(this.mode)||this.noSave||(this.saved=0,!Ch(this.record())&&!this.warned&&(this.warned=!0,this.ui.hint("This browser is not letting the game save. Use Export in the menu to keep your place.",8)))}gesture(){this.audio.start().then(()=>this.audio.volumes()).catch(()=>{}),this.begun||(this.begun=!0,setTimeout(()=>{this.ui.title.style.opacity=0,setTimeout(()=>{this.ui.title.hidden=!0},900)},700))}away(t){let e=this.sim;if(t<90)return;let i=e.offline(Math.min(t,1e7));if(i<=0||this.mode==="ending"||this.mode==="credits")return;let n=this.ui.dialog({title:"While you were out",soft:!0,bar:!0,quiet:!0,onclose:()=>{this.mode==="done"&&!this.moving&&this.finished(e.canvas,!0)},body:[k("p",{},`The household kept up its rounds and brought in ${Mi(i)} lustre${t>(e.has("N_BELL")?36e3:14400)?`, then sat down after ${e.has("N_BELL")?"ten":"four"} hours`:""}.`)],go:[["Back to work"]]});setTimeout(()=>n.close(),14e3)}turnGoal(){let t=this.sim;return t.ended?0:t.canvas===18?.5*Math.max(0,t.left/t.total_dirt)+.12:t.act>=3?.34:t.act>=2?.07:0}project(t,e){let i=this.gal.at(t,e,0,this.pv??=this.gal.tip.clone()).project(this.stage.cam),n=this.gal.at(t+this.sim.radius,e,0,this.pw??=this.gal.tip.clone()).project(this.stage.cam);return{x:(i.x+1)/2*innerWidth,y:(1-i.y)/2*innerHeight,r:Math.abs(n.x-i.x)/2*innerWidth}}layout(){let t=innerWidth,e=innerHeight,i=El(t,e),n=i==="slim",r=i==="low",a=this.ui.trolleyEl?.getBoundingClientRect(),o=this.ui.tools.offsetHeight||60;document.documentElement.style.setProperty("--th",o+"px");let l=document.getElementById("plaque")?.getBoundingClientRect().bottom??0;document.documentElement.style.setProperty("--hb",Math.max(60,l+8)+"px"),a&&!n&&document.documentElement.style.setProperty("--tw",a.width+"px");let c=0,h=0,u=n?104:r?50:58,d=n?o+(e<=480?14:96):r?8:58;r&&(c=60),a&&(n?d=a.height+6:h=a.width),this.mode==="done"&&(d=n?o+150:r?84:o+118),this.gal.inset=[c,h,u,d],document.body.classList.toggle("menu",!!this.ui.stack.length||!!a)}focusIn(t){this.backTo??=document.activeElement,(this.input.device==="keys"||this.input.device==="pad")&&setTimeout(()=>{let e=this.input.focusables();(e.find(i=>i.matches(".price.can"))??e.find(i=>i.matches(".act"))??e.find(i=>!i.matches(".x"))??e[0])?.focus({preventScroll:!0})},30),this.layout()}focusBack(){if(this.ui?.stack.length||this.ui?.trolleyEl)return this.focusIn();document.activeElement?.blur?.(),this.backTo=null}rollHint(){return{mouse:"Flick the mouse, or right click, to roll the swab to a clean side. The gold part of the ring is the best moment.",touch:"Flick your finger to roll the swab to a clean side. The gold part of the ring is the best moment.",keys:"Press <kbd>R</kbd> to roll the swab to a clean side. The gold part of the ring is the best moment.",pad:"Press <kbd>X</kbd> to roll the swab to a clean side. The gold part of the ring is the best moment."}[this.input.device]}hintFor(t){let e=this.input.device,i=Cl[e]?.[t];return(i?`Press <kbd>${i}</kbd>`:{rake:"Take the lamp at the bottom",lens:"Take the lens at the bottom",retouch:"Take the brush at the bottom"}[t])+{rake:", then move round the picture until an edge lights up. Draw along the lifted corner to peel it.",lens:" to see the picture underneath.",retouch:" to paint back what is missing. Follow the brushwork. When it runs dry, dip it on sound paint."}[t]}applySettings(){let t=this.set;Nf(t),document.documentElement.style.setProperty("--fs",t.text),document.body.classList.toggle("calm",t.calm),this.gal.calm=t.calm,this.input&&(this.input.touchLift=this.input.device==="touch"&&t.above?54:0,this.input.ghost=t.ghost),this.audio?.volumes(),this.stage.out.uniforms.uGrain.value=t.calm?0:1,t.captions||this.ui.speech(),t.quality!=="auto"&&t.quality!==this.stage.tier&&this.stage.setTier(t.quality),this.input.latch=this.input.down=!1}async go(t,e="open"){let i=this.sim,n=this.gal;if(this.moving)return;this.moving=!0,document.body.classList.remove("day","walk"),this.ui.stack.slice().forEach(a=>a.close()),this.mode="move",this.input.lens=this.input.rake=this.input.retouch=!1,this.input.down=!1,n.mode="pull";let r=n.load(t);await Promise.all([qs(this.set.calm?200:750),r]).catch(()=>{}),await qs(0),n.museum=!!i.ended&&e!=="rule";try{let a=await n.mount(t);i.setGuide(a);let o=Yt[t].sitter;o<99&&i.staff(o,"awake")&&e!=="back"&&(n.out=1),e==="open"?i.open(t):e==="visit"?i.visit(t):e==="back"?(i.comeBack(),i.cells.set(this.stash),this.stash=null):e==="rule"&&i.commission(this.wantRule),n.upload(!0)}catch(a){console.error(a),this.ui.hint("That picture did not arrive. Check the connection and try again.",6),this.moving=!1,this.mode="done";return}n.inside=t===15,document.body.classList.toggle("day",!!n.museum),await qs(this.set.calm?60:420),n.mode="work",await qs(this.set.calm?60:500),this.mode="play",this.moving=!1,this.input.cell=this.input.device==="keys"||this.input.device==="pad"?[i.width/2,i.height/2]:null,this.layout(),this.save(),this.story.enter(t),this.apron(),e==="back"&&i.finish>=1&&(n.out=1),e==="back"&&i.finish>=1&&this.finished(i.canvas,!0)}finished(t,e){let i=this.sim;if(this.mode="done",this.layout(),i.rule||t>=100)return this.ruleDone();if(document.body.classList.toggle("day",!!this.gal.museum),t===18&&!(i.ended&&this.story.seen.has("p_post")))return this.ending.start();let n=[4,9,14].includes(t)&&i.act==={4:0,9:1,14:2}[t];setTimeout(()=>{if(this.mode!=="done"||this.ui.stack.length)return;this.gal.mode="admire";let a=i.canvas_time;this.doneBox=this.ui.dialog({title:e?Yt[t].title:"Clean",soft:!0,fixed:!0,bar:!0,body:[k("p",{},t===18?"Open to the public. You have the keys.":e?"This one is done.":`${Yt[t].title}. ${a<90?Math.round(a)+" seconds":Math.round(a/60)+" minutes"}, one more page for the notebook.`)],go:i.ended?[["Back to the gallery",()=>{this.act.gallery()}]]:n?[["It is getting late",()=>(this.midnight(),!0)]]:[[t===17?"The sky":"Next picture",()=>(this.go(t+1),!0)]]}),this.doneBox.grab=!1},e?200:2600)}midnight(){let t=this.sim,e=t.nights,i=t.midnightPages();this.story.once(...[["p_midnight","i_midnight","p_midnight2"],["p_again","i_long","p_long"],["i_turn","p_turn"]][e]),this.audio.hush=!0,this.audio.play("bell",{v:.8}),this.ui.dialog({title:["Midnight","Midnight. Again","Midnight. Still"][e],fixed:!0,body:[k("p",{},`Everything on the trolley goes back for what you paid, ${Mi([...si].reduce((n,r)=>{if(r.board>2)return n;let a=t.arr("ranks",r.id),o=a;for(;a>0;a--)t.setArr("ranks",r.id,a-1),n+=t.cost(r.id);return t.setArr("ranks",r.id,o),n},0)+t.lustre)} lustre in all, so tonight can be a different build. Everyone you have woken stays up.`),k("p",{},`You turn up ${i} loose pages of a notebook. What you spend them on lasts every night.`),e===0?k("p",{},"There are three aprons on the hook now, and you can wear one."):null],go:[["Start the next night",()=>{this.turnOver()}]]})}async turnOver(){let t=this.sim,e=t.canvas;this.wore=t.school,t.midnight(),this.restocked=!1,t.act===3&&this.audio.play("crack",{v:.9}),this.story.once(["n_one","n_one","n_two","n_last"][t.nights]??"n_one"),this.dim=1,await qs(this.set.calm?100:900),await this.go(e+1),this.dim=0,this.audio.hush=!1,t.nights===1&&this.story.once("p_school"),await this.asked,this.ui.tab=3,this.ui.trolley()}apron(){let t=this.sim;t.act<1||t.school>=0||t.rule||t.ended||t.save_mark||this.asking||t.finish>=1||(this.asking=!0,this.asked=new Promise(e=>{let i=this.ui.dialog({title:"Which apron tonight?",wide:!0,fixed:!0,onclose:()=>{this.asking=!1,e()},body:[k("p",{},"You can only wear one. It makes its own kind of work stronger, and opens tricks the others cannot use. Change your mind on the trolley whenever you like, for nothing."),k("div",{class:"two three"},Al.map((n,r)=>k("button",{onclick:()=>{this.act.school(r),i.close()}},k("h3",{},n[0]),k("small",{},n[2]),r===this.wore?k("small",{class:"was"},"Last night\u2019s"):null)))]})}))}ruleDone(){let t=this.sim,e=is[t.rule-1];this.audio.run(8,"celesta",.6),setTimeout(()=>this.ui.dialog({title:"Commission finished",soft:!0,fixed:!0,bar:!0,body:[k("p",{},`${e.name}. Three pages, and a brass star on the wall.`)],go:[["Back to the gallery",()=>{this.sim.leave(),this.save(),this.act.gallery()}]]}),1800)}actions(){let t=this,e=()=>t.mode==="play"&&!t.ui.modal();return{buy:i=>{t.sim.buy(i)?(t.audio.play("buy",{v:.7}),t.audio.run(2,"pizz",.5,12),t.story.event(bt.EV_BUY,i),[bt.AMMONIA,bt.SPIRITS,bt.GEL].includes(i)&&t.ui.hint(["It cuts nicotine, the brown layer.","It cuts yellow varnish. Too strong for bare paint.","It softens overpaint."][i-bt.AMMONIA]+" A dashed ring marks the bottle that fits what is under the swab.",7),i===bt.GLASS&&t.ui.hint("Your strokes now leave a mixture that carries on without you. Change it with the bowl.",7)):t.audio.play("squeak",{v:.3,rate:.7})},trolley:()=>{t.sim.total_lustre>5&&(t.mode==="play"||t.mode==="done")&&!t.ui.modal()&&!t.sim.save_mark&&t.ui.trolley()},school:i=>{t.sim.wear(i),t.audio.play("page",{v:.7})},putBack:i=>{t.sim.giveBack(i),t.audio.play("page",{v:.6})},swapRival:(i,n)=>{t.sim.giveBack(i),t.sim.buy(n),t.audio.play("buy",{v:.7})},restock:()=>{let i=t.sim.restock();t.restocked=!0,t.audio.play("buy",{v:.8}),t.ui.hint(`${i} things back on the trolley.`,4)},post:(i,n)=>{t.sim.post(i,n),t.audio.play("page",{v:.4})},bottle:i=>{let n=t.sim;i&&!n.has(["","AMMONIA","SPIRITS","GEL"][i])||!e()||(t.input.retouch=!1,n.solvent!==i&&(n.solvent=i,t.audio.play("buy",{v:.4,rate:1.1+i*.08})))},nextBottle:i=>{let n=t.sim,r=[0,...["AMMONIA","SPIRITS","GEL"].flatMap((a,o)=>n.has(a)?[o+1]:[])];t.act.bottle(r[(r.indexOf(n.solvent)+i+r.length)%r.length])},mix:i=>{t.sim.mix=i,t.audio.play("pour",{v:.5})},nextMix:()=>{let i=t.sim;if(!i.has("GLASS")||!e())return;let n=Tn.map((r,a)=>a).filter(r=>r===1||r>1&&i.arr("ranks",bt.FIZZ+r-2));t.act.mix(n[(n.indexOf(i.mix)+1)%n.length]),t.ui.hint(Tn[i.mix].name,1.6)},mixes:()=>{t.sim.has("GLASS")&&t.act.nextMix()},roll:()=>{t.input.roll=!0},toggle:i=>{let n=t.sim;if(!{lens:n.furthest>=10,rake:n.furthest>=6,retouch:[14,15,16].includes(n.canvas)}[i]||!e())return;let a=t.input,o=!a[i];a.lens=a.rake=a.retouch=!1,a[i]=o,i==="rake"&&(t.audio.play("lamp",{v:.7}),a.lamp=null,o&&!t.told&&(t.told=1,t.ui.hint(t.hintFor("rake").replace(/^.*?, then m/,"M"),7)))},enter:()=>{let i=t.ui.top;i?.soft&&i.box.querySelector(".act")?.click()},menu:()=>t.menu(),gallery:()=>t.gallery(),walk:i=>t.walkBy(i),leaveVisit:()=>{t.sim.save_mark&&t.go(t.visitFrom,"back")},device:i=>{!t.begun&&t.ui.tl&&t.ui.tl.lastElementChild&&(t.ui.tl.lastElementChild.innerHTML=t.input.word())},padLost:()=>{t.padBox||(t.padBox=t.ui.dialog({title:"Controller disconnected",body:[k("p",{},"Paused. Plug it back in, or carry on with whatever is to hand.")],go:[["Carry on"]],onclose:()=>{t.padBox=null}}))},padBack:()=>t.padBox?.close()}}menu(){if(this.ui.modal()||this.mode==="move"||this.mode==="ending")return;let t=this.set,e=this,i=()=>e.applySettings(),n=(o,l)=>[k("label",{for:"r-"+o},l),k("input",{id:"r-"+o,type:"range",min:0,max:100,value:Math.round(t[o]*100),oninput:c=>{t[o]=c.target.value/100,t.mute=!1,i()}})],r=(o,l,c)=>[k("label",{id:"l-"+o},l,c?k("small",{style:"display:block;color:var(--ink2)"},c):null),k("button",{class:"sw",role:"switch","aria-labelledby":"l-"+o,"aria-checked":t[o],onclick:h=>{t[o]=!t[o],h.currentTarget.setAttribute("aria-checked",t[o]),i()}})],a=(o,l,c)=>[k("label",{for:"p-"+o},l),k("select",{id:"p-"+o,onchange:h=>{let u=h.target.value;t[o]=typeof t[o]=="number"?+u:u,o==="quality"&&u==="auto"&&e.stage.setTier("high"),i()}},c.map(([h,u])=>k("option",{value:h,selected:String(t[o])===String(h)},u)))];this.ui.dialog({title:"Menu",wide:!1,body:[k("div",{class:"set"},n("music","Music"),n("fx","Sounds"),n("voice","Voices"),r("mute","Mute everything"),r("captions","Captions"),a("hold","Keeping the swab on the canvas",[["hold","Hold to wipe"],["toggle","Press once on, once off"],["hover","Always on, for a mouse"]]),r("autoroll","Roll the swab for me","It turns to a clean side by itself when full"),r("notear","Films never tear"),r("ghost","See through my arm"),r("above","Swab sits above my finger","For touch screens"),r("calm","Less motion","No sway, shake, grain or sliding panels"),r("flash","Bright flashes"),r("buzz","Vibration"),a("text","Text size",[[1,"Usual"],[1.15,"Larger"],[1.3,"Largest"]]),a("quality","Picture quality",[["auto","Automatic"],["high","High"],["medium","Medium"],["low","Low"]])),k("div",{class:"sect"},"Controls"),this.controls(),k("div",{class:"sect"},"Your night"),k("p",{style:"font-size:15px"},"The game saves by itself in this browser."),k("div",{class:"go"},k("button",{class:"act q",onclick:()=>this.exportBox()},"Export"),k("button",{class:"act q",onclick:()=>this.importBox()},"Import"),k("button",{class:"act q",onclick:()=>this.resetBox()},"Start again")),k("p",{style:"margin-top:16px;font-size:15px"},k("a",{href:"https://buymeacoffee.com/nearbycoder",target:"_blank",rel:"noopener",style:"color:#7c1a33"},"Buy Mr Pell a tea")," \xB7 ",k("a",{href:"../",style:"color:#7c1a33"},"About the game")," \xB7 ",k("a",{href:"https://github.com/nearbycoder/mind-the-varnish",target:"_blank",rel:"noopener",style:"color:#7c1a33"},"Source"))],go:[["Back to work"]]})}controls(){let t=this.input.device,e={mouse:[["Draw","Hold the button and move"],["Roll","Flick, right click or wheel"],["Everything else","The buttons along the bottom"]],touch:[["Draw","One finger"],["Roll","Flick, or tap with a second finger"],["Everything else","The buttons along the bottom"]],keys:[["Arrows or WASD","Move the swab"],["Space","Wipe"],["R","Roll to a clean side"],["1 to 4","Bottles"],["M","Mixture"],["L, K, B","Lens, lamp, brush"],["Q, E","Swing the lamp"],["T, G, N","Trolley, gallery, buy the next thing"],["Esc","Back, or this menu"]],pad:[["Left stick","Move the swab"],["A or right trigger","Wipe"],["X or left trigger","Roll to a clean side"],["Bumpers","Bottles"],["D-pad","Lens, lamp, brush, mixture"],["Right stick","Swing the lamp"],["Y, View","Trolley, gallery"],["Press left stick","Buy the next thing"],["B, Menu","Back, or this menu"]]}[t];return k("div",{class:"keys"},e.flatMap(([i,n])=>[k("b",{},i),k("span",{},n)]))}exportBox(){let t=Pf(this.record()),e=k("textarea",{readonly:!0,"aria-label":"Saved night"},t);this.ui.dialog({title:"Export",body:[k("p",{},"Keep this somewhere safe. Paste it into Import to pick up from here."),e],go:[["Copy",()=>(navigator.clipboard?.writeText(t).then(()=>this.ui.hint("Copied.",2),()=>{e.select()}),!1)],["Save a file",()=>(k("a",{href:URL.createObjectURL(new Blob([t])),download:"mind-the-varnish.txt"}).click(),!1),1],["Done",null,1]]})}importBox(){let t=k("textarea",{"aria-label":"Paste a saved night"}),e=k("input",{type:"file",accept:".txt,text/plain","aria-label":"Or choose a file",style:"min-height:44px",onchange:async n=>{t.value=await n.target.files[0]?.text()??""}}),i=k("p",{role:"alert",style:"color:#8e1530;min-height:1.3em"});this.ui.dialog({title:"Import",body:[k("p",{},"Paste an exported night here. It replaces the one you are playing."),t,e,i],go:[["Load it",()=>{let n=Lf(t.value),r=this.sim.f.slice();if(!n||!this.sim.importFields(n.f))return i.textContent="That is not a complete saved night. Nothing has changed.",!1;this.sim.f.set(r);try{Rh(n.c,bt.PACK_BYTES)}catch{return i.textContent="The picture in that save is damaged. Nothing has changed.",!1}this.noSave=!0,Ch(n),location.replace(location.pathname)}],["Cancel",null,1]]})}resetBox(){this.ui.dialog({title:"Start again?",body:[k("p",{},"This clears the saved night in this browser. Export it first if you might want it back.")],go:[["Clear it and start again",()=>{this.noSave=!0,If(),location.replace(location.pathname)}],["Keep it",null,1]]})}gallery(){let t=this.sim,e=this;if(this.ui.modal()||!["play","done"].includes(this.mode)||t.save_mark||!t.arr("done",0))return;this.ui.closeTrolley();let i=k("div",{style:"min-height:112px"}),n=t.ended?18:t.furthest,r,a=h=>{[...o.children].forEach((f,g)=>f.setAttribute("aria-pressed",g===h));let u=Yt[h],d=t.arr("done",h),p=[10,11,13].includes(h),m=d&&!t.arr("found",h)&&!p&&t.furthest>=6&&h!==18,v=[];h===t.canvas&&!t.rule&&v.push(k("span",{},"On the easel now.")),m&&v.push(k("button",{class:"act",onclick:()=>{e.visitFrom=t.canvas,e.stash=t.cells.slice(),r.close(),e.go(h,"visit").then(()=>{e.input.rake=!0,e.ui.hint(e.hintFor("rake").replace(/^.*?, then m/,"M"),8)})}},"Look for her")),p&&d&&v.push(k("button",{class:"act",onclick:()=>{t.rehang(h),e.audio.play("chalk",{v:.7});let f=e.gal.hung.get(h);f?.pic&&(f.state=null,e.gal.dress(h,"done")),a(h),e.save()}},"Hang the other picture")),t.ended&&v.push(k("button",{class:"act q",onclick:()=>{t.leave(),e.go(h)}},"Dirty it and start over")),i.replaceChildren(k("h3",{style:"margin:4px 0;font-size:22px"},u.title),k("p",{style:"margin:2px 0 8px;font-size:16px"},d?p?`You kept ${["","the picture on top","the one underneath"][t.arr("choice",h)]}: ${si[[86,88,90][[10,11,13].indexOf(h)]+(t.arr("choice",h)===2?1:0)].text}`:t.arr("found",h)?"Augusta is back in this one.":m?"A piece of this is still painted over.":"Clean.":"Still under it all."),k("div",{class:"go",style:"margin:0;align-items:center"},v))},o=k("div",{class:"hang"},Yt.slice(0,n+1).map((h,u)=>k("button",{class:t.arr("done",u)?"":"no",onclick:()=>a(u)},k("span",{class:"fr",style:`background-image:url(art/${h.art}${t.arr("choice",u)===1||!t.arr("done",u)&&[10,11,13].includes(u)?"-film":""}.webp)`}),u===14&&t.arr("done",14)?"The Night Shift":h.title))),l=t.ended?[k("div",{class:"sect"},"Commissions"),k("div",{class:"hang"},is.map((h,u)=>k("button",{style:"flex-basis:190px;border-color:#a27b3c;background:#fff5;padding:10px",onclick:()=>{r.close(),e.wantRule=h.id,e.go(h.canvas,"rule").then(()=>e.ui.hint(h.text,7))}},k("b",{style:"font:400 18px Fell,serif"},(t.arr("medals",u)?"\u2605 ":"")+h.name),k("br"),h.text)))]:[],c=Yt.reduce((h,u,d)=>h+t.arr("found",d),0);r=this.ui.dialog({title:"The Halloway Collection",wide:!0,body:[k("p",{style:"margin:0 0 6px;font-size:16px"},`${Yt.reduce((h,u,d)=>h+t.arr("done",d),0)} of 19 clean`+(c?`, Augusta found ${c} of 18 times.`:".")),o,i,...l],go:[["Walk the gallery",()=>{this.walk()},1],...t.rule?[["Give up this commission",()=>{t.leave(),this.go(18>t.furthest?t.furthest:t.canvas)},1]]:[]],onclose:()=>{this.mode==="done"&&!this.moving&&this.gal.mode!=="walk"&&this.finished(t.canvas,!0)}}),a(Math.min(t.canvas,n)),o.children[Math.min(t.canvas,n)]?.scrollIntoView({inline:"center",block:"nearest"})}walk(){document.body.classList.add("walk"),this.was=this.mode,this.mode="walk",this.gal.mode="walk",this.gal.walkX=this.gal.x[this.sim.canvas],this.walkAt=this.sim.canvas,this.ui.stack.slice().forEach(i=>i.close());let t=k("button",{class:"act q",onclick:()=>this.walkBy(-1),"aria-label":"Previous picture"},"\u2190"),e=k("button",{class:"act q",onclick:()=>this.walkBy(1),"aria-label":"Next picture"},"\u2192");this.walkT=k("h2",{style:"text-align:center;font-size:22px;margin:0 10px;flex:1"},Yt[this.walkAt].title),this.walkBox=this.ui.dialog({title:"Walking",soft:!0,fixed:!0,bar:!0,body:[],go:[["Back to the easel",()=>this.stopWalk()]]}),this.walkBox.box.querySelector(".top").replaceChildren(t,this.walkT,e)}walkBy(t){if(this.mode!=="walk")return;let e=this.sim.ended?18:this.sim.furthest;this.walkAt=Math.max(0,Math.min(e,this.walkAt+t)),this.walkT.textContent=this.walkAt===14&&this.sim.arr("done",14)?"The Night Shift, by A. Vane":Yt[this.walkAt].title;let i=this.walkAt;for(let n of[i,i+1,i-1,i+2])n>=0&&n<19&&n!==this.gal.cur&&this.gal.hang(n).then(()=>this.gal.dress(n,this.sim.arr("done",n)?"done":"dirty"))}stopWalk(){document.body.classList.remove("walk"),this.gal.mode="work",this.mode=this.was,this.was==="done"&&setTimeout(()=>this.finished(this.sim.canvas,!0),50)}offer(){let t=this.sim,e=t.canvas,i=[10,11,13].indexOf(e);if(i<0||t.arr("choice",e)||t.left>t.total_dirt*.3||this.offered===e||this.ui.modal()||this.story.now)return;this.offered=e;let n=Yt[e].art,r=[["The flowers","What is underneath"],["The bishop","What is underneath"],["The hunt","What is underneath"]][i],a=si[[86,88,90][i]],o=si[a.id+1],l=["The Alchemist, Interrupted","The Sisters Bellacourt","Lucian Thrale, Poet"][i],c=(u,d,p,m,v)=>k("button",{onclick:()=>{t.choose(m),this.audio.play("chalk",{v:.8}),h.close(),m===2&&this.ui.hint("Swing the lamp to find the edges, then peel the top picture off.",7)}},k("img",{src:`art/${d}.webp`,alt:""}),k("h3",{},p),k("small",{},v),k("small",{style:"color:#1f5a35;font-weight:700"},u.text)),h=this.ui.dialog({title:"Keep which one?",wide:!0,fixed:!0,body:[k("p",{},"There is a second picture under this one. The other is lost behind it, though you can swap them later from the gallery for nothing."),k("div",{class:"two"},c(a,n+"-film",r[0],1,"Leave it as it is. Quick to finish."),c(o,n,l,2,"Peel off three films. Augusta is under there too."))]})}events(){let t=this.sim,e=this.gal,i=this.audio,n=o=>(o/t.width-.5)*1.1,r=o=>this.set.buzz&&navigator.vibrate?.(o),a=this.set.flash;t.events((o,l,c,h)=>{switch(this.story.event(o,h),o){case bt.EV_ROLL:i.play("roll",{v:.5,pan:n(l)}),e.burst(l,c,9,[.1,.07,.05],{v:.5,s:.02,g:1.6,t:.5});break;case bt.EV_SWEET:i.play("roll",{v:.6,pan:n(l)}),i.run(3,"celesta",.42),e.burst(l,c,26,[2.6,1.8,.6],{v:.8,s:.016,t:.7}),r(12);break;case bt.EV_WAKE:e.wake(["duchess","lobster","cherub","battle","maid","astronomer","cat","sisters","poet","augusta"][h]),i.play("wake",{v:.8}),i.awake=this.band(),i.run(6,"harpsichord",.5,0),this.story.woke(h),e.burst(l,c,60,[2.2,1.7,1.1],{v:1.1,r:.3,t:1.4}),r([20,40,30]),this.ui.hint(["The duchess points at trouble. Clean there and it comes away faster.","The lobster polishes the frame. Gilt raises what you earn.","The cherub fans whatever is wet.","The regiment marches across, swabbing as it goes.","Grietje swaps your swab when it fills.","Join the doctor\u2019s stars in one stroke.","The cat pounces on the worst of it.","","While the poet sighs, a streak never fades.","Augusta works beside you."][h],8);break;case bt.EV_DONE:i.play("sweep",{v:.8}),i.run(8,"celesta",.5),i.play("chalk",{v:.5,at:1.8}),e.push=0,e.hung.get(e.cur)&&(e.hung.get(e.cur).m.uniforms.uFlash.value=a?1:.3),h<100&&this.story.done(h),this.finished(h);break;case bt.EV_FOUND:i.run(3,"pizz",.5),e.burst(l,c,30,[2.4,1.6,.7],{v:.5,t:.9});break;case bt.EV_BLOOM:this.hazy=(this.hazy??0)+1,this.hazy>14&&this.time-(this.hazeAt??-99)>25&&(this.hazy=0,this.hazeAt=this.time,this.ui.hint("That bottle is too strong for clean paint. It leaves a haze. Spit takes it off.",6));break;case bt.EV_PEEL_START:r(8);break;case bt.EV_TEAR:i.play("tear",{v:.8,pan:n(l)}),r(25);break;case bt.EV_PEELED:i.play("flop",{v:.9}),i.run(h?8:4,"pizz",.6),e.burst(l,c,40,[2.2,1.8,1.2],{v:.9,t:1}),h&&this.ui.hint("One clean pull.",2),r([15,30,45]);break;case bt.EV_LOOP:i.run(5,"harpsichord",.5,12),e.burst(l,c,34,[1.6,1.9,2.2],{v:.9,r:.1,t:.8});break;case bt.EV_PRESS:i.play("sweep",{v:.4,rate:1.5}),e.burst(l,c,36,[1.8,1.9,2],{v:.4,r:h*$t,t:.6}),this.set.calm||(this.stage.shake=.5);break;case bt.EV_POP:{let u=performance.now();u>(this.popAt??0)&&(this.popAt=u+55,i.play("pop",{v:.28,pan:n(l),rate:.8+Math.random()*.6})),e.burst(l,c,7,Tn[2].c.map(d=>d*1.6),{v:.45,s:.012,t:.4});break}case bt.EV_STAR:i.run(1,"celesta",.6,12+h*5),e.burst(l,c,14,[2.6,2.1,.9],{v:.4});break;case bt.EV_GILT:i.play("gilt",{v:.7}),e.hung.get(e.cur)&&(e.hung.get(e.cur).m.uniforms.uFlash.value=a?.9:.3);break;case bt.EV_POUNCE:i.play("pounce",{v:.4,pan:n(l)}),e.burst(l,c,12,[.3,.24,.18],{v:.5,g:1.2});break;case bt.EV_FLING:e.burst(l,c,h*3,[.5,.7,.8],{v:1.5,s:.012,t:.4});break;case bt.EV_AUGUSTA:i.run(10,"harpsichord",.5,0),t.save_mark&&setTimeout(()=>this.act.leaveVisit(),3800);break;case bt.EV_FOE:i.play("varnish",{v:.7,pan:.6}),this.ui.hint("Wipe across his brush to see him off.",5);break;case bt.EV_FOE_HIT:i.play("flop",{v:.7}),i.run(5,"pizz",.6),e.burst(l,c,40,[1.6,.9,.2],{v:1.2,g:1,s:.02}),this.set.calm||(this.stage.shake=.7);break;case bt.EV_FOX:i.run(6,"pizz",.5);break;case bt.EV_MEET:i.run(4,"celesta",.5,12);break}})}band(){let t=this.sim;return[0,1,2,3,4,5,6,7,8,9].filter(e=>t.staff(e,"awake")>0)}frame(t){let e=(t-this.last)/1e3,i=Math.max(0,Math.min(.05,e)),n=this.sim,r=this.gal,a=this.input;this.last=t,this.time+=i,requestAnimationFrame(o=>this.frame(o)),!this.film&&(this.tick(i),this.pace(e))}tick(t){let e=this.sim,i=this.gal,n=this.input,r=this.stage,a=this.ui.modal()||this.mode==="move"||this.mode==="boot"||this.mode==="ending";if(n.apply(t),!a){this.acc=(this.acc??0)+t;let h=Math.min(4,Math.floor(this.acc*60+1e-6));this.acc=Math.max(0,Math.min(.05,this.acc-h/60)),h&&this.steps(h)}if(this.events(),this.mode==="play"&&this.offer(),n.hideHand=this.mode!=="play"||e.save_mark&&!n.rake||i.mode!=="work"||i.sitter&&e.down<=0,n.device==="touch"&&this.set.ghost!==!0?n.ghost=!0:n.ghost=this.set.ghost,i.mode==="walk"){let h=1-Math.exp(-t*2.4);if(n.stick?.[0]){i.walkX+=n.stick[0]*t*3.2;let u=0;i.x.forEach((d,p)=>{Math.abs(d-i.walkX)<Math.abs(i.x[u]-i.walkX)&&(u=p)}),u!==this.walkAt&&u<=(e.ended?18:e.furthest)&&this.walkBy(u-this.walkAt)}else i.walkX+=(i.x[this.walkAt]-i.walkX)*h}let o=this.turnGoal();r.turn+=(o-r.turn)*t*.5,r.black=(r.black??0)+((this.dim??0)-(r.black??0))*Math.min(1,t*3.2),this.stage.lampK=e.rule===3?1.1:1,this.stage.dark=e.rule===3?.96:0,r.resize(),(r.cw!==innerWidth||r.ch!==innerHeight)&&(r.cw=innerWidth,r.ch=innerHeight,this.layout()),i.frameShot(t,innerWidth,innerHeight),i.update(t,n),this.ending.frame(t),r.render(t),this.story.frame(t),(this.w=(this.w??0)-t)<0&&(this.w=.25,this.story.watch(),this.ui.tools.offsetHeight!==this.thh&&(this.thh=this.ui.tools.offsetHeight,this.layout()),this.audio.awake=this.band(),this.audio.act=e.canvas===18?4:i.act??0),this.ui.frame(t);let l=Math.hypot(e.vx,e.vy),c=e.canvas;this.audio.frame(t,{down:e.down>0&&e.finish<=0&&!a,rub:Math.min(1,e.rub_rate/60),speed:l,pan:e.x/e.width-.5,pulling:e.pulling>=0,peel:e.pulling>=0?Math.min(1,l/200):0,tension:e.pulling>=0?e.patch(e.pulling,"tension"):0,varnish:e.top_layer===2,mix:e.mix,react:Math.min(1,e.react_live/900),march:i.troops?.mesh.count>0&&!a,polish:e.staff(1,"post")===1&&e.staff(1,"awake")&&!a,lens:n.lens,giant:c===18?e.giant_on*.6:0,air:{sea:c===2?i.glow:0,ice:c===6?i.glow:0,storm:c===12?i.glow:0,garden:c===15?.3+i.glow:0}}),(this.saved+=t)>12&&this.save()}steps(t){let e=this.sim,i=e.in_x,n=e.in_y,r=this.lastIn??[i,n];if(this.lastIn=[i,n],t<2||e.down<=0){e.step(t);return}for(let a=1;a<=t;a++)e.in_x=r[0]+(i-r[0])*a/t,e.in_y=r[1]+(n-r[1])*a/t,e.step(1)}pace(t){if(this.set.quality!=="auto"||Xs.has("q")||t>.4||document.hidden)return;let e=this.P??={n:0,t:0,bad:0};if(!(this.time<3)&&(e.n++,e.t+=t,e.t>2)){let i=e.t/e.n*1e3;if(e.bad=i>21?e.bad+1:0,this.ms=i,e.bad>=2){e.bad=0;let n=this.stage,r=Object.keys(xh),a=r.indexOf(n.tier),o=Math.min(devicePixelRatio||1,n.T.dpr),l=(a?1:.75)/o;n.scale>l+.01?(n.scale=Math.max(l,n.scale*.85),n.resize(!0)):a>0&&n.setTier(r[a-1])}e.n=e.t=0}}},Ff=new Ih;Ff.load().then(()=>{window.G=Ff,window.ready=!0}).catch(s=>{console.error(s),Ul("The first picture did not arrive. Check the connection and reload.")});
/*! For license information please see game.js.LEGAL.txt */
