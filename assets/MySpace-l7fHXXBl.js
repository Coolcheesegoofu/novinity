import{r as k,j as E,L as be,e as ht,f as vt}from"./react-DKDK-Rvf.js";import{C as lt,O as Ie,u as pt,b as H,d as xt,e as bt,q as gt,j as rt,Q as Et,B as Tt,W as yt,t as nt}from"./index-yu8bWdJY.js";import{a as Rt}from"./catalog-Byfz69UD.js";import{s as at}from"./text-Bap1hsSt.js";import{u as Mt}from"./kit-DarO8cM2.js";import"./motion-C9MUWHiK.js";import"./plans-BObBgKW4.js";import"./price-DSM8LnSn.js";import"./sections-D8rUuQh-.js";const st=12,St=18,wt=16;function Pt({books:n}){const m=k.useRef(null),[l,x]=k.useState(!1),a=k.useMemo(()=>{const s=n.slice(0,St);if(!s.length)return[];const f=[];for(;f.length<Math.max(st,s.length);)f.push(...s);const p=Math.max(st,s.length);return f.slice(0,p).map((c,A)=>({b:c,i:A,total:p}))},[n]);return k.useEffect(()=>{const s=m.current;if(!s)return;let f=!0;const p=()=>x(!f||document.visibilityState!=="visible"),c=new IntersectionObserver(([A])=>{f=A.isIntersecting,p()});return c.observe(s),document.addEventListener("visibilitychange",p),()=>{c.disconnect(),document.removeEventListener("visibilitychange",p)}},[]),a.length?E.jsxs("section",{ref:m,className:"ms-tunnel","data-off":l||void 0,"aria-labelledby":"ms-tunnel-title",children:[E.jsx("div",{className:"ms-scene","aria-hidden":"true",children:E.jsx("div",{className:"ms-world",children:a.map(({b:s,i:f,total:p})=>E.jsx(be,{to:`/book/${s.id}`,className:"ms-plane",tabIndex:-1,"data-side":f%2===0?"left":"right",style:{"--d":`${(-(f/p)*wt).toFixed(3)}s`,"--p":(f/p).toFixed(4)},draggable:!1,children:E.jsx(lt,{spec:s.cover,title:s.meta.title,subtitle:s.kind==="user"?s.meta.subtitle:void 0})},f))})}),E.jsx("h1",{id:"ms-tunnel-title",className:"ms-tunnel-title",children:Ie})]}):null}const At="https://cdn.21st.dev/assets/mirror/40/40c5e18595e5990ba66793d296dbc4a229028e24fd215175ab82a778a65c6fa5.webp",pe={w:1940,h:712},ge={otter:[0,0,646,710],bear:[656,0,489,686],penguin:[1155,0,426,699],flipperL:[1591,0,118,301],flipperR:[1719,0,115,301],frog:[1591,311,346,289]},se=16,ie=10;function it(n,m){const l=Math.round(Math.max(16,Math.min(n,m)*.075)),x=Math.max(n-2*l,1),a=Math.max(m-2*l,1),s=x>=a,f=Math.max(x,a),p=Math.min(x,a),c=p*Math.min(1,f/(1.78*p));return{W:n,H:m,inset:l,fx:l,fy:l,fw:x,fh:a,land:s,A:f,B:p,u:c}}const _={otter:{d:.3,r:.15,drift:.05},bear:{h:.27,r:.166},frog:{w:.12,r:.078},penguin:{len:.19,r:.14,lane:.15,corner:.2,speed:.36,strokeHz:1.15},gap:.02},V=Math.PI*2,ee=n=>n<=0?0:n>=1?1:n*n*(3-2*n);function _t(n,m){const l=_.penguin,x=l.lane*n.u,a=x,s=x,f=n.A-x,p=n.B-x,c=Math.min(l.corner*n.u,(f-a)/2,(p-s)/2),A=f-a-2*c,R=p-s-2*c,h=Math.PI/2*c,v=2*A+2*R+4*h;let b=(m%v+v)%v;const S=[[A,t=>[a+c+t,s,1,0]],[h,t=>{const e=-Math.PI/2+t/c;return[f-c+c*Math.cos(e),s+c+c*Math.sin(e),-Math.sin(e),Math.cos(e)]}],[R,t=>[f,s+c+t,0,1]],[h,t=>{const e=t/c;return[f-c+c*Math.cos(e),p-c+c*Math.sin(e),-Math.sin(e),Math.cos(e)]}],[A,t=>[f-c-t,p,-1,0]],[h,t=>{const e=Math.PI/2+t/c;return[a+c+c*Math.cos(e),p-c+c*Math.sin(e),-Math.sin(e),Math.cos(e)]}],[R,t=>[a,p-c-t,0,-1]],[h,t=>{const e=Math.PI+t/c;return[a+c+c*Math.cos(e),s+c+c*Math.sin(e),-Math.sin(e),Math.cos(e)]}]];for(const[t,e]of S){if(b<=t)return{p:e(b),per:v};b-=t}return{p:S[0][1](0),per:v}}function xe(n,m,l){return n.land?[n.fx+m,n.fy+l]:[n.fx+l,n.fy+m]}function Ft(n,m,l){return n.land?[m,l]:[l,m]}function ct(n){const m=(n%1+1)%1,l=165*Math.PI/180;return m<.6?{a:ee(m/.6)*l,under:!0}:{a:l*(1-ee((m-.6)/.4)),under:!1}}const Ne=7.5;function Dt(n){const{A:m,B:l,u:x}=n,a=_.frog,s=_.otter,f=_.penguin,p=_.gap*x,c=m/2+(s.r+s.drift+a.r)*x+p,A=m-(f.lane+f.r+a.r)*x-p,R=Math.max(0,l/2-(f.lane+f.r+a.r)*x-p),h=Math.min(c,A),v=Math.max(c,A),b=(h+v)/2;return[[h+(v-h)*.15,l/2-.7*R],[v,l/2+.55*R],[b,l/2+.95*R],[h+(v-h)*.05,l/2+.1*R],[v-(v-h)*.1,l/2-.9*R]]}function Ue(n,m){const{A:l,B:x,u:a}=m,s=_.otter,f=_.bear,p=_.frog,c=_.penguin,A=_.gap*a,R=[];{const h=l/2+s.drift*a*(.7*Math.sin(n*.083*V)+.3*Math.sin(n*.031*V+1.3)),v=x/2+.03*a*Math.sin(n*.061*V+.6),[b,S]=xe(m,h,v);R.push({id:"otter",x:b,y:S,rot:-.25+.2*Math.sin(n*.045*V),r:s.r*a,sub:0,s:1+.018*Math.sin(n*.21*V)})}{const h=(c.lane+c.r+f.r)*a+A,v=l/2-(s.r+s.drift+f.r)*a-A,b=(h+v)/2+.015*a*Math.sin(n*.05*V),S=x/2+.015*a*Math.cos(n*.04*V),[t,e]=xe(m,b,S);R.push({id:"bear",x:t,y:e,rot:.6+n*.16,r:f.r*a,sub:0,s:1+.012*Math.sin(n*.17*V+2)})}{const h=Dt(m),v=Math.floor(n/Ne),b=n-v*Ne,S=h[(v%h.length+h.length)%h.length],t=h[((v+1)%h.length+h.length)%h.length];let e=S[0],X=S[1],r=0,g=1,T=.15*Math.sin(b*2.3);if(b<4.4)g=1+.035*Math.sin(b*5.5);else if(b<4.9)r=ee((b-4.4)/.5),g=1-.08*r;else if(b<6.9){const D=ee((b-4.9)/2);e=S[0]+(t[0]-S[0])*D,X=S[1]+(t[1]-S[1])*D,r=1,g=.92,T=Math.atan2(t[1]-S[1],t[0]-S[0])*.25}else{e=t[0],X=t[1];const D=(b-6.9)/.6;r=1-ee(D/.6),g=.92+.08*ee(D/.6)+.12*Math.sin(Math.PI*Math.min(D,1))*(1-D),T=.15*Math.sin(b*2.3)}const[U,O]=xe(m,e,X);R.push({id:"frog",x:U,y:O,rot:T,r:p.r*a,sub:r,s:g})}{const{p:h}=_t(m,n*c.speed*a),[v,b]=xe(m,h[0],h[1]),[S,t]=Ft(m,h[2],h[3]),e=n*c.strokeHz,X=ct(e),r=ct(e+.5),g=.07*Math.sin(e*V);R.push({id:"penguin",x:v,y:b,rot:Math.atan2(t,S)+Math.PI/2+g,r:c.r*a,sub:0,s:1,armL:-X.a,armR:r.a,underL:X.under,underR:r.under,hx:S,hy:t})}return R}const Lt=n=>Math.min(.012+n*.9,.09),ut=`#version 300 es
out vec2 vUv;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Ut=`#version 300 es
precision highp float;
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uAspect;
uniform int uDropCount;
uniform vec4 uDrops[${se}];
uniform int uFoamCount;
uniform vec4 uFoam[${ie}];
in vec2 vUv;
out vec4 o;
void main(){
  vec2 uv = vUv;
  vec4 s = texture(uState, uv);
  vec4 l = texture(uState, uv - vec2(uTexel.x, 0.0));
  vec4 r = texture(uState, uv + vec2(uTexel.x, 0.0));
  vec4 u = texture(uState, uv + vec2(0.0, uTexel.y));
  vec4 d = texture(uState, uv - vec2(0.0, uTexel.y));
  float nv = (2.0 * s.r - s.g) + (l.r + r.r + u.r + d.r - 4.0 * s.r) * 0.245;
  nv *= 0.9955;
  for (int i = 0; i < ${se}; i++) {
    if (i >= uDropCount) break;
    vec2 dp = uv - uDrops[i].xy;
    dp.x *= uAspect;
    float rr = uDrops[i].w;
    nv += uDrops[i].z * exp(-dot(dp, dp) / (rr * rr));
  }
  float f = mix(s.b, (l.b + r.b + u.b + d.b) * 0.25, 0.22) * 0.979;
  for (int i = 0; i < ${ie}; i++) {
    if (i >= uFoamCount) break;
    vec2 dp = uv - uFoam[i].xy;
    dp.x *= uAspect;
    float rr = uFoam[i].w;
    f += uFoam[i].z * exp(-dot(dp, dp) / (rr * rr));
  }
  vec2 e = min(uv, 1.0 - uv);
  nv *= mix(0.9, 1.0, smoothstep(0.0, 0.03, min(e.x, e.y)));
  o = vec4(clamp(nv, -1.6, 1.6), s.r, clamp(f, 0.0, 1.4), 1.0);
}`,It=`#version 300 es
precision highp float;
uniform sampler2D uState;
uniform sampler2D uShadow;
uniform vec2 uTexel;
uniform vec2 uPx;
uniform vec2 uResolution;
uniform float uTime;
uniform float uInset;
uniform float uTile;
uniform vec2 uShadowOff;
uniform float uHasShadow;
in vec2 vUv;
out vec4 frag;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 hash2(vec2 p){ return vec2(hash(p), hash(p + 17.31)); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; } return s; }
float border(vec2 p, float t){
  vec2 i = floor(p), f = fract(p);
  float d1 = 9.0, d2 = 9.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 o = 0.5 + 0.38 * sin(t + 6.2831 * hash2(i + g));
    vec2 r = g + o - f;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
  }
  return sqrt(d2) - sqrt(d1);
}
float web(vec2 p, float t){
  vec2 w = vec2(fbm(p * 0.35 + t * 0.05), fbm(p * 0.35 + 7.3 - t * 0.04)) * 1.4;
  float a = border(p + w, t * 0.55);
  float b = border(p * 1.31 + w.yx + 4.7, -t * 0.47 + 1.7);
  float la = exp(-a * a * 60.0), lb = exp(-b * b * 70.0);
  return la * 0.7 + lb * 0.5 + la * lb * 1.4;
}

void main(){
  vec2 uv = vUv, t = uTexel;
  vec4 S = texture(uState, uv);
  float hc = S.r;
  float hl = texture(uState, uv - vec2(t.x, 0.0)).r, hr = texture(uState, uv + vec2(t.x, 0.0)).r;
  float hu = texture(uState, uv + vec2(0.0, t.y)).r, hd = texture(uState, uv - vec2(0.0, t.y)).r;
  float hpp = texture(uState, uv + t).r, hmm = texture(uState, uv - t).r;
  float hpm = texture(uState, uv + vec2(t.x, -t.y)).r, hmp = texture(uState, uv + vec2(-t.x, t.y)).r;
  float hx = (hr - hl) * 0.5, hy = (hu - hd) * 0.5;
  float hxx = hr - 2.0 * hc + hl, hyy = hu - 2.0 * hc + hd, hxy = (hpp - hpm - hmp + hmm) * 0.25;
  float A = 11.0;
  float jxx = 1.0 - A * hxx, jyy = 1.0 - A * hyy, jxy = -A * hxy;
  float det = jxx * jyy - jxy * jxy;
  float ca = clamp(1.0 / max(abs(det), 0.06), 0.0, 6.0);
  ca = clamp(pow(ca, 1.35), 0.0, 9.0);
  vec2 px = vec2(uv.x, 1.0 - uv.y) * uPx;
  vec2 bed = px + vec2(hx, -hy) * 2.6 * uPx.y;
  vec2 c = uPx * 0.5;
  float K = 0.42;
  float sD = 1.0 - 1.0 / (1.0 + K);
  vec4 tt = vec4(bed.x, uPx.x - bed.x, bed.y, uPx.y - bed.y) / uInset;
  float tm = min(min(tt.x, tt.y), min(tt.z, tt.w));
  float second = 9.0;
  for (int i = 0; i < 4; i++) { float v = tt[i]; if (v > tm && v < second) second = v; }
  bool floorHit = tm >= 1.0;
  float zn = 1.0, z = K;
  vec2 tileP;
  float wallLight = 1.0;
  if (floorHit) {
    tileP = (bed - c) / uTile;
  } else {
    float q = clamp(tm, 0.0, 1.0);
    z = 1.0 / (1.0 - q * sD) - 1.0;
    zn = z / K;
    float wallDepth = 2.2 * uInset / uTile;
    if (tm == tt.x || tm == tt.y) {
      float side = tm == tt.x ? -1.0 : 1.0;
      float along = (bed.y - c.y) * (1.0 + z) / (1.0 + K) / uTile;
      float edge = (uPx.x * 0.5 - uInset) / uTile;
      tileP = vec2(side * (edge + (1.0 - zn) * wallDepth), along);
      wallLight = side < 0.0 ? 0.62 : 0.95;
    } else {
      float side = tm == tt.z ? -1.0 : 1.0;
      float along = (bed.x - c.x) * (1.0 + z) / (1.0 + K) / uTile;
      float edge = (uPx.y * 0.5 - uInset) / uTile;
      tileP = vec2(along, side * (edge + (1.0 - zn) * wallDepth));
      wallLight = side < 0.0 ? 0.7 : 0.92;
    }
  }
  vec2 cell = floor(tileP + 0.5);
  vec2 g = abs(fract(tileP + 0.5) - 0.5);
  float aa = fwidth(tileP.x) + fwidth(tileP.y);
  float grout = 1.0 - smoothstep(0.035, 0.035 + aa, 0.5 - max(g.x, g.y));
  vec3 tile = vec3(0.80, 0.94, 0.95) * (0.95 + 0.07 * hash(cell));
  tile = mix(tile, vec3(0.50, 0.70, 0.74), grout * 0.8);
  float ao = 1.0;
  if (floorHit) ao *= mix(0.72, 1.0, smoothstep(0.0, 0.55, tm - 1.0));
  else {
    ao *= mix(0.78, 1.0, smoothstep(0.0, 0.08, second - tm));
    ao *= mix(0.8, 1.0, smoothstep(1.0, 0.6, tm));
  }
  vec2 fl = bed - vec2(uInset);
  float sun = 1.0;
  if (floorHit) sun = smoothstep(0.6, 1.25, fl.x / max(uShadowOff.x, 1.0)) * smoothstep(0.6, 1.25, fl.y / max(uShadowOff.y, 1.0));
  sun = mix(0.5, 1.0, sun);
  float shade = 0.0;
  if (uHasShadow > 0.5) {
    vec2 so = uShadowOff * zn;
    vec2 su = (bed - so) / uPx;
    su.y = 1.0 - su.y;
    float bl = (3.0 + 5.0 * zn) / uPx.y;
    shade = texture(uShadow, su).r * 0.4
      + (texture(uShadow, su + vec2(bl, 0.0)).r + texture(uShadow, su - vec2(bl, 0.0)).r
      + texture(uShadow, su + vec2(0.0, bl)).r + texture(uShadow, su - vec2(0.0, bl)).r) * 0.15;
  }
  float lit = sun * (1.0 - 0.82 * shade);
  vec2 wp = (bed - c + vec2(hx, -hy) * 9.0 * uPx.y) / (uTile * 1.25);
  float w = web(wp, uTime * 0.9);
  float light = 0.46 + (w * 0.95 + (ca - 1.0) * 0.32) * mix(0.55, 1.0, zn);
  light = max(light, 0.2);
  vec3 col = tile * ao * wallLight * (0.3 + lit * light);
  col += vec3(0.55, 0.95, 1.0) * max(ca - 1.4, 0.0) * 0.06 * lit;
  col *= 1.0 - 0.5 * shade;
  float depth = mix(0.38, 1.0, zn) * 1.05 - hc * 0.8;
  col *= exp(-vec3(1.25, 0.34, 0.24) * max(depth, 0.05) * 1.15);
  col += vec3(0.0, 0.10, 0.13) * depth * 0.35;
  vec3 N = normalize(vec3(-hx * 9.0, -hy * 9.0, 1.0)), V = vec3(0.0, 0.0, 1.0);
  vec3 s1 = normalize(vec3(-0.32, 0.42, 0.85));
  vec3 s2 = normalize(vec3(0.5, -0.1, 0.8));
  float sp = pow(max(dot(N, normalize(s1 + V)), 0.0), 170.0) + pow(max(dot(N, normalize(s2 + V)), 0.0), 80.0) * 0.35;
  col += sp * vec3(1.0, 0.98, 0.92) * 0.95;
  col = mix(col, vec3(0.62, 0.86, 0.92), pow(1.0 - N.z, 3.0) * 0.4);
  col = vec3(1.0) - exp(-col * 1.85);
  col = pow(max(col, vec3(0.0)), vec3(0.85));
  float fo = S.b;
  if (fo > 0.01) {
    vec2 fp = px / 7.0 + vec2(uTime * 0.6, -uTime * 0.4);
    float bub = smoothstep(0.25, 0.75, vnoise(fp) * 0.6 + vnoise(fp * 2.3 + 3.1) * 0.4);
    float m = smoothstep(0.18, 0.75, fo * (0.55 + 0.9 * bub));
    col = mix(col, vec3(0.93, 0.99, 1.0), m * 0.92);
  }
  col += (hash(uv * uResolution + fract(uTime)) - 0.5) * 0.018;
  frag = vec4(col, 1.0);
}`,Nt=`#version 300 es
uniform sampler2D uState;
uniform vec2 uTexel;
uniform vec2 uPx;
uniform vec4 uChar;
uniform vec4 uLocal;
uniform vec2 uSize;
uniform vec2 uPivot;
uniform vec4 uRect;
out vec2 vTex;
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
void main(){
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vec2 a = vec2(uChar.x / uPx.x, 1.0 - uChar.y / uPx.y);
  float h = texture(uState, a).r;
  float gx = (texture(uState, a + vec2(uTexel.x * 3.0, 0.0)).r - texture(uState, a - vec2(uTexel.x * 3.0, 0.0)).r);
  float gy = (texture(uState, a + vec2(0.0, uTexel.y * 3.0)).r - texture(uState, a - vec2(0.0, uTexel.y * 3.0)).r);
  float k = uLocal.w;
  vec2 drift = clamp(vec2(-gx, gy) * 26.0 * k, -14.0, 14.0);
  float tilt = clamp((gx - gy) * 0.55 * k, -0.3, 0.3);
  float bob = 1.0 + clamp(h, -1.0, 1.0) * 0.05 * k;
  vec2 p = (corner - uPivot) * uSize;
  p = rot(uLocal.z) * p + uLocal.xy;
  p = rot(uChar.z + tilt) * (p * uChar.w * bob) + uChar.xy + drift;
  vTex = mix(uRect.xy, uRect.zw, corner);
  vec2 clip = p / uPx * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`,Ct=`#version 300 es
precision highp float;
uniform sampler2D uAtlas;
uniform sampler2D uState;
uniform vec2 uCanvas;
uniform float uSub;
uniform float uShadowPass;
in vec2 vTex;
out vec4 o;
void main(){
  vec2 su = gl_FragCoord.xy / uCanvas;
  vec2 wob = vec2(0.0);
  if (uSub > 0.0) {
    float l = texture(uState, su - vec2(0.004, 0.0)).r, r = texture(uState, su + vec2(0.004, 0.0)).r;
    float d = texture(uState, su - vec2(0.0, 0.004)).r, u = texture(uState, su + vec2(0.0, 0.004)).r;
    wob = vec2(r - l, u - d) * 0.02 * uSub;
  }
  vec4 t = texture(uAtlas, vTex + wob);
  if (uShadowPass > 0.5) { o = vec4(t.a * (1.0 - 0.45 * uSub)); return; }
  vec3 under = t.rgb * vec3(0.26, 0.6, 0.64) + vec3(0.03, 0.2, 0.22) * t.a;
  vec3 c = mix(t.rgb, under, uSub);
  float k = 1.0 - 0.58 * uSub;
  o = vec4(c * k, t.a * k);
}`;function kt(n,m){const l=[],x=s=>ge[s];for(const s of n)if(s.id==="otter"){const f=_.otter.d*m/x("otter")[2];l.push({pose:s,part:{piece:"otter",w:646*f,h:710*f,pivot:[.5,380/710],off:[0,0],rot:0,rock:1,sub:0}})}else if(s.id==="bear"){const f=_.bear.h*m/x("bear")[3];l.push({pose:s,part:{piece:"bear",w:489*f,h:686*f,pivot:[.5,.5],off:[0,0],rot:0,rock:1.2,sub:0}})}else if(s.id==="frog"){const f=_.frog.w*m/x("frog")[2];l.push({pose:s,part:{piece:"frog",w:346*f,h:289*f,pivot:[.5,.5],off:[0,0],rot:0,rock:1.6,sub:s.sub}})}const a=n.find(s=>s.id==="penguin");if(a){const s=_.penguin.len*m/x("penguin")[3],f=h=>[h*165*s,-60*s],p=(h,v,b,S)=>({piece:v,w:ge[v][2]*s,h:ge[v][3]*s,pivot:[h<0?.55:.45,.95],off:f(h),rot:b,rock:.8,sub:S?.75:0}),c=p(-1,"flipperL",a.armL??0,!!a.underL),A=p(1,"flipperR",a.armR??0,!!a.underR),R={piece:"penguin",w:426*s,h:699*s,pivot:[.5,.5],off:[0,0],rot:0,rock:.8,sub:0};a.underL&&l.push({pose:a,part:c}),a.underR&&l.push({pose:a,part:A}),l.push({pose:a,part:R}),a.underL||l.push({pose:a,part:c}),a.underR||l.push({pose:a,part:A})}return l}function Xt({height:n="100svh",resolution:m=512,interactive:l=!0,touch:x="scroll",castSrc:a=At,className:s="",style:f,children:p}){const c=k.useRef(null),[A,R]=k.useState(!1),[h,v]=k.useState(0),[b,S]=k.useState(!1);return k.useEffect(()=>{const t=window.matchMedia("(prefers-reduced-motion: reduce)"),e=()=>S(t.matches);return e(),t.addEventListener("change",e),()=>t.removeEventListener("change",e)},[]),k.useEffect(()=>{const t=c.current;if(!t)return;const e=t.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,premultipliedAlpha:!0});if(!e)return void R(!0);const X=e.getExtension("EXT_color_buffer_float"),r=e.getExtension("EXT_color_buffer_half_float");if(!X&&!r)return void R(!0);e.getExtension("OES_texture_half_float_linear");const g=(o,d)=>{const i=e.createShader(o);return i?(e.shaderSource(i,d),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(console.error("lazy-float-pool:",e.getShaderInfoLog(i)),null)):null},T=(o,d)=>{const i=g(e.VERTEX_SHADER,o),u=g(e.FRAGMENT_SHADER,d),y=i&&u?e.createProgram():null;return!y||!i||!u?null:(e.attachShader(y,i),e.attachShader(y,u),e.linkProgram(y),e.deleteShader(i),e.deleteShader(u),e.getProgramParameter(y,e.LINK_STATUS)?y:(console.error("lazy-float-pool:",e.getProgramInfoLog(y)),null))},U=T(ut,Ut),O=T(ut,It),D=T(Nt,Ct);if(!U||!O||!D)return void R(!0);const Ee=(o,d)=>{const i={};for(const u of d)i[u]=e.getUniformLocation(o,u);return i},$=Ee(U,["uState","uTexel","uAspect","uDropCount","uDrops","uFoamCount","uFoam"]),G=Ee(O,["uState","uShadow","uTexel","uPx","uResolution","uTime","uInset","uTile","uShadowOff","uHasShadow"]),N=Ee(D,["uState","uTexel","uPx","uChar","uLocal","uSize","uPivot","uRect","uAtlas","uCanvas","uSub","uShadowPass"]),I=m,ce=(o,d,i)=>{const u=e.createTexture();e.bindTexture(e.TEXTURE_2D,u),i?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,o,d,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,d,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const y=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,u,0),{tex:u,fbo:y,w:o,h:d}},Y=[ce(I,I,!0),ce(I,I,!0)];if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)return void R(!0);for(const o of Y)e.bindFramebuffer(e.FRAMEBUFFER,o.fbo),e.viewport(0,0,I,I),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let B=ce(4,4,!1);e.bindFramebuffer(e.FRAMEBUFFER,null);let te=0;const ue=e.createVertexArray();let C=0,Te=!1;const ye=e.createTexture();let Re=!1;const K=new Image;K.crossOrigin="anonymous",K.decoding="async",K.onload=()=>{Te||(e.bindTexture(e.TEXTURE_2D,ye),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,K),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),Re=!0,C||ve())},K.onerror=()=>{},K.src=a;let z=1,F=1,oe=it(1,1);const Ce=()=>{const o=Math.min(window.devicePixelRatio||1,2);z=Math.max(t.clientWidth,1),F=Math.max(t.clientHeight,1);const d=Math.floor(z*o),i=Math.floor(F*o);(t.width!==d||t.height!==i)&&(t.width=d,t.height=i),oe=it(z,F);const u=Math.max(Math.round(z/3),4),y=Math.max(Math.round(F/3),4);(B.w!==u||B.h!==y)&&(e.deleteFramebuffer(B.fbo),e.deleteTexture(B.tex),B=ce(u,y,!1),e.bindFramebuffer(e.FRAMEBUFFER,null)),C||ve()},ke=new Float32Array(se*4),Xe=new Float32Array(ie*4);let re=[],ne=[];const j=(o,d,i,u)=>{re.length<se&&re.push([o/z,1-d/F,i,u/F])},ae=(o,d,i,u)=>{ne.length<ie&&ne.push([o/z,1-d/F,i,u/F])};let Me=0,Se=0,le=!1,fe=!1;const Oe=o=>{const d=t.getBoundingClientRect();return[o.clientX-d.left,o.clientY-d.top]},Be=o=>{if(!l)return;const[d,i]=Oe(o);if(le&&(fe||o.pointerType==="mouse")){const u=Math.hypot((d-Me)/F,(i-Se)/F);j(d,i,Lt(u),.032*F)}Me=d,Se=i,le=!0},je=o=>{if(!l)return;const[d,i]=Oe(o);fe=!0,j(d,i,.22,.05*F),Me=d,Se=i,le=!0},de=()=>{fe=!1},ze=()=>{fe=!1,le=!1};t.addEventListener("pointermove",Be),t.addEventListener("pointerdown",je),t.addEventListener("pointerup",de),t.addEventListener("pointercancel",de),t.addEventListener("pointerleave",ze);const Ge=o=>{o.preventDefault(),cancelAnimationFrame(C),C=0},He=()=>v(o=>o+1);t.addEventListener("webglcontextlost",Ge),t.addEventListener("webglcontextrestored",He);let q=7.3,W=Ue(q,oe),we=-1,Pe=0,Ae=.4,_e=1.1,Fe=.2,me=-1;const ft=o=>{const d=oe,i=d.u;W=Ue(q,d);const u=W.find(M=>M.id==="penguin");if(u&&u.hx!==void 0&&u.hy!==void 0){const M=u.hx,L=u.hy,P=_.penguin.len*i,Qe=u.x-M*P*.55+(Math.random()-.5)*P*.25,Je=u.y-L*P*.55+(Math.random()-.5)*P*.25;j(Qe,Je,.012+.01*Math.random(),P*.12),ae(Qe,Je,.07,P*.16),j(u.x+M*P*.42,u.y+L*P*.42,.006,P*.14),ae(u.x-M*P*.1,u.y-L*P*.1,.02,P*.32);const Ze=q*_.penguin.strokeHz%.5;if(we>=0&&Ze<we){const et=Math.floor(q*_.penguin.strokeHz*2)%2===0?-1:1,dt=-L,mt=M,tt=u.x+dt*et*P*.36+M*P*.55,ot=u.y+mt*et*P*.36+L*P*.55;j(tt,ot,.07,P*.13),ae(tt,ot,.55,P*.17)}we=Ze}const y=W.find(M=>M.id==="otter");if(y&&(Ae-=o,Ae<=0)){Ae=1.5+Math.random()*.6;const M=_.otter.r*i*.95;for(let L=0;L<3;L++){const P=Math.random()*V;j(y.x+Math.cos(P)*M,y.y+Math.sin(P)*M,.012,M*.22)}}const Z=W.find(M=>M.id==="bear");if(Z&&(_e-=o,_e<=0)){_e=2.2+Math.random();const M=_.bear.r*i*.85,L=Z.rot+Math.PI/2;j(Z.x+Math.cos(L)*M,Z.y+Math.sin(L)*M,.012,M*.2)}const w=W.find(M=>M.id==="frog");if(w){const M=q%Ne,L=_.frog.r*i;me>=0&&(me<4.45&&M>=4.45&&(j(w.x,w.y,-.05,L*.7),ae(w.x,w.y,.3,L*.7)),me<7&&M>=7&&(j(w.x,w.y,.09,L*.75),ae(w.x,w.y,.75,L*.9))),me=M,w.sub===0&&(Fe-=o,Fe<=0&&(Fe=.7,j(w.x,w.y,.008,L*.5)))}Pe-=o,Pe<=0&&(Pe=.35+Math.random()*.5,j(d.fx+Math.random()*d.fw,d.fy+Math.random()*d.fh,.02+Math.random()*.015,.012*F))},he=(o,d)=>{d&&Re&&ft(o),q+=o;const i=Math.min(re.length,se);for(let w=0;w<i;w++)ke.set(re[w],w*4);const u=Math.min(ne.length,ie);for(let w=0;w<u;w++)Xe.set(ne[w],w*4);re=[],ne=[];const y=Y[te],Z=Y[te^1];e.useProgram(U),e.bindVertexArray(ue),e.bindFramebuffer(e.FRAMEBUFFER,Z.fbo),e.viewport(0,0,I,I),e.disable(e.BLEND),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,y.tex),e.uniform1i($.uState,0),e.uniform2f($.uTexel,1/I,1/I),e.uniform1f($.uAspect,z/F),e.uniform1i($.uDropCount,i),e.uniform4fv($.uDrops,ke),e.uniform1i($.uFoamCount,u),e.uniform4fv($.uFoam,Xe),e.drawArrays(e.TRIANGLES,0,3),te^=1},Ve=o=>{const d=kt(W,oe.u);e.useProgram(D),e.bindVertexArray(ue),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,Y[te].tex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,ye),e.uniform1i(N.uState,0),e.uniform1i(N.uAtlas,1),e.uniform2f(N.uTexel,1/I,1/I),e.uniform2f(N.uPx,z,F),e.uniform1f(N.uShadowPass,o?1:0);for(const{pose:i,part:u}of d){const y=ge[u.piece];e.uniform4f(N.uChar,i.x,i.y,i.rot,i.s),e.uniform4f(N.uLocal,u.off[0],u.off[1],u.rot,u.rock),e.uniform2f(N.uSize,u.w,u.h),e.uniform2f(N.uPivot,u.pivot[0],u.pivot[1]),e.uniform4f(N.uRect,y[0]/pe.w,y[1]/pe.h,(y[0]+y[2])/pe.w,(y[1]+y[3])/pe.h),e.uniform1f(N.uSub,Math.max(u.sub,i.sub)),e.drawArrays(e.TRIANGLE_STRIP,0,4)}},ve=()=>{const o=oe,d=Math.min(z,F);W=Ue(q,o);const i=Re;i&&(e.bindFramebuffer(e.FRAMEBUFFER,B.fbo),e.viewport(0,0,B.w,B.h),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.MAX),e.blendFunc(e.ONE,e.ONE),e.useProgram(D),e.uniform2f(N.uCanvas,B.w,B.h),Ve(!0),e.blendEquation(e.FUNC_ADD),e.disable(e.BLEND)),e.useProgram(O),e.bindVertexArray(ue),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,Y[te].tex),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,B.tex),e.uniform1i(G.uState,0),e.uniform1i(G.uShadow,2),e.uniform2f(G.uTexel,1/I,1/I),e.uniform2f(G.uPx,z,F),e.uniform2f(G.uResolution,t.width,t.height),e.uniform1f(G.uTime,q),e.uniform1f(G.uInset,o.inset),e.uniform1f(G.uTile,Math.max(d/15,14)),e.uniform2f(G.uShadowOff,d*.045,d*.06),e.uniform1f(G.uHasShadow,i?1:0),e.drawArrays(e.TRIANGLES,0,3),i&&(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(D),e.uniform2f(N.uCanvas,t.width,t.height),Ve(!1),e.disable(e.BLEND))};let De=performance.now(),Q=0;const J=1/60,qe=o=>{C=0;let d=(o-De)/1e3;d>.25&&(d=.25),De=o,Q+=d;let i=0;for(;Q>=J&&i<4;)he(J,!0),Q-=J,i++;i===0&&Q>0&&(he(J,!0),Q=0),ve(),C=requestAnimationFrame(qe)};let $e=!0;const Le=()=>{const o=!b&&$e&&!document.hidden&&!Te;o&&!C?(De=performance.now(),Q=0,C=requestAnimationFrame(qe)):!o&&C&&(cancelAnimationFrame(C),C=0)},Ke=new IntersectionObserver(o=>{$e=o[o.length-1].isIntersecting,Le()});Ke.observe(t);const We=()=>Le();document.addEventListener("visibilitychange",We),Ce();const Ye=new ResizeObserver(Ce);Ye.observe(t);for(let o=0;o<6;o++)j(z*(.15+.7*Math.random()),F*(.15+.7*Math.random()),.04+.04*Math.random(),F*.03),o%3===2&&he(J,!1);for(let o=0;o<150;o++)he(J,!b);return ve(),Le(),()=>{Te=!0,cancelAnimationFrame(C),C=0,Ke.disconnect(),Ye.disconnect(),document.removeEventListener("visibilitychange",We),K.onload=null,t.removeEventListener("pointermove",Be),t.removeEventListener("pointerdown",je),t.removeEventListener("pointerup",de),t.removeEventListener("pointercancel",de),t.removeEventListener("pointerleave",ze),t.removeEventListener("webglcontextlost",Ge),t.removeEventListener("webglcontextrestored",He);for(const o of[...Y,B])e.deleteFramebuffer(o.fbo),e.deleteTexture(o.tex);e.deleteTexture(ye),e.deleteVertexArray(ue),e.deleteProgram(U),e.deleteProgram(O),e.deleteProgram(D)}},[m,l,b,h,a]),E.jsxs("section",{className:s,style:{position:"relative",width:"100%",height:n,overflow:"hidden",background:"#0d5a66",...f},"aria-label":"A pool seen from above: an otter floats on a ring, a penguin swims laps, a bear naps on a lilo and a frog bobs",children:[A?E.jsx("div",{style:{position:"absolute",inset:0,background:"radial-gradient(120% 90% at 40% 30%, #6fd3d6 0%, #2aa3b0 40%, #13707d 75%, #0d5a66 100%)"}}):E.jsx("canvas",{ref:c,"aria-hidden":"true",style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",maxWidth:"none",cursor:l?"crosshair":void 0,touchAction:x==="draw"?"none":"pan-y"}}),p]})}function Wt(){pt(Ie);const n=Rt(),m=H(r=>r.progress),l=H(r=>r.saved),x=H(r=>r.removed),a=H(r=>r.drafts),s=H(r=>r.openDraft),f=H(r=>r.deleteDraft),p=H(r=>r.hideFromLibrary),c=H(r=>r.unhideFromLibrary),A=ht(),R=k.useRef(null),h=xt(r=>r.me);k.useEffect(()=>{bt&&h&&gt().catch(()=>{})},[h]);const v=k.useMemo(()=>{const r=g=>{var T,U;return((T=m[g.id])==null?void 0:T.updatedAt)||((U=g.user)==null?void 0:U.createdAt)||0};return n.filter(g=>{var U,O;if(x.includes(g.id))return!1;const T=(O=(U=g.user)==null?void 0:U.server)==null?void 0:O.status;return!(T==="planning"||T==="failed"||T==="cancelled")}).sort((g,T)=>r(T)-r(g))},[n,m,l,x]),b=r=>{const g=l.includes(r.id);p(r.id),nt("Removed from My Space",{description:at(r.meta.title),action:{label:"Undo",onClick:()=>{c(r.id),g&&H.setState(T=>({saved:T.saved.includes(r.id)?T.saved:[r.id,...T.saved]}))}}})},S=r=>{const g=a.find(T=>T.id===r);g&&(f(r),nt("Draft deleted",{action:{label:"Undo",onClick:()=>H.setState(T=>({drafts:[g,...T.drafts]}))}}))},t=r=>{s(r),A("/create")},[e]=vt(),X=v.length===0&&a.length===0||e.get("look")==="empty";return Mt(R,v.length>0&&!X),E.jsxs("div",{className:"ms",children:[v.length>0&&!X?E.jsx(Pt,{books:v}):E.jsx("h1",{className:"sr-only",children:Ie}),E.jsx("div",{className:"ms-pad",children:E.jsx("div",{className:"ms-sheet",children:X?E.jsx(Xt,{className:"ms-empty ms-pool",height:"auto",children:E.jsxs("div",{className:"ms-empty-copy",children:[E.jsx("p",{className:"ms-empty-title",children:"Nothing here yet."}),E.jsxs("div",{className:"ms-empty-actions",children:[E.jsx(be,{to:"/create",className:"btn btn-accent",children:rt.startNew}),E.jsx(be,{to:"/explore",className:"btn btn-outline",children:rt.browseShelf})]})]})}):E.jsxs("div",{ref:R,className:"ms-grid",children:[a.map(r=>{const g=r.commission.genres.length?Et(r.commission):r.commission.premise.trim()||"Untitled";return E.jsxs("article",{className:"ms-card",children:[E.jsx("button",{type:"button",className:"ms-cover",onClick:()=>t(r.id),"aria-label":`Open draft: ${g}`,children:E.jsx(Tt,{title:"Draft"})}),E.jsx("button",{type:"button",className:"ms-remove","data-draft":!0,onClick:()=>S(r.id),"aria-label":`Delete draft: ${g}`,children:"Delete"})]},r.id)}),v.map(r=>{var O,D;const g=at(r.meta.title),T=(D=(O=r.user)==null?void 0:O.server)==null?void 0:D.status,U=!!T&&(yt.has(T)||T==="plan_ready");return E.jsxs("article",{className:`ms-card ${U?"is-unfinished":""}`,children:[E.jsx(be,{to:`/book/${r.id}`,className:"ms-cover","aria-label":g,children:E.jsx(lt,{spec:r.cover,title:r.meta.title,subtitle:r.kind==="user"?r.meta.subtitle:void 0})}),E.jsx("button",{type:"button",className:"ms-remove",onClick:()=>b(r),"aria-label":`Remove ${g} from My Space`,children:"Remove"})]},r.id)})]})})})]})}export{Wt as CinemaLibrary};
