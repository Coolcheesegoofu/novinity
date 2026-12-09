import{r as q,j as w,e as dt,f as mt,L as Le}from"./react-ejxvgBWH.js";import{u as ht,Q as ot,b as j,d as vt,e as pt,n as xt,j as rt,S as bt,B as Et,W as Tt,a as gt,t as at}from"./index-SPi4f3UI.js";import{a as yt}from"./catalog-CATDGh8Q.js";import{s as nt}from"./text-Bap1hsSt.js";import"./motion-C9Hv2T4Q.js";import"./text-CH8xL2lm.js";const Rt="https://cdn.21st.dev/assets/mirror/40/40c5e18595e5990ba66793d296dbc4a229028e24fd215175ab82a778a65c6fa5.webp",pe={w:1940,h:712},be={otter:[0,0,646,710],bear:[656,0,489,686],penguin:[1155,0,426,699],flipperL:[1591,0,118,301],flipperR:[1719,0,115,301],frog:[1591,311,346,289]},se=16,ie=10;function st(n,m){const u=Math.round(Math.max(16,Math.min(n,m)*.075)),E=Math.max(n-2*u,1),s=Math.max(m-2*u,1),d=E>=s,h=Math.max(E,s),M=Math.min(E,s),c=M*Math.min(1,h/(1.78*M));return{W:n,H:m,inset:u,fx:u,fy:u,fw:E,fh:s,land:d,A:h,B:M,u:c}}const A={otter:{d:.3,r:.15,drift:.05},bear:{h:.27,r:.166},frog:{w:.12,r:.078},penguin:{len:.19,r:.14,lane:.15,corner:.2,speed:.36,strokeHz:1.15},gap:.02},G=Math.PI*2,ee=n=>n<=0?0:n>=1?1:n*n*(3-2*n);function Mt(n,m){const u=A.penguin,E=u.lane*n.u,s=E,d=E,h=n.A-E,M=n.B-E,c=Math.min(u.corner*n.u,(h-s)/2,(M-d)/2),D=h-s-2*c,g=M-d-2*c,f=Math.PI/2*c,p=2*D+2*g+4*f;let x=(m%p+p)%p;const R=[[D,t=>[s+c+t,d,1,0]],[f,t=>{const e=-Math.PI/2+t/c;return[h-c+c*Math.cos(e),d+c+c*Math.sin(e),-Math.sin(e),Math.cos(e)]}],[g,t=>[h,d+c+t,0,1]],[f,t=>{const e=t/c;return[h-c+c*Math.cos(e),M-c+c*Math.sin(e),-Math.sin(e),Math.cos(e)]}],[D,t=>[h-c-t,M,-1,0]],[f,t=>{const e=Math.PI/2+t/c;return[s+c+c*Math.cos(e),M-c+c*Math.sin(e),-Math.sin(e),Math.cos(e)]}],[g,t=>[s,M-c-t,0,-1]],[f,t=>{const e=Math.PI+t/c;return[s+c+c*Math.cos(e),d+c+c*Math.sin(e),-Math.sin(e),Math.cos(e)]}]];for(const[t,e]of R){if(x<=t)return{p:e(x),per:p};x-=t}return{p:R[0][1](0),per:p}}function xe(n,m,u){return n.land?[n.fx+m,n.fy+u]:[n.fx+u,n.fy+m]}function St(n,m,u){return n.land?[m,u]:[u,m]}function it(n){const m=(n%1+1)%1,u=165*Math.PI/180;return m<.6?{a:ee(m/.6)*u,under:!0}:{a:u*(1-ee((m-.6)/.4)),under:!1}}const Ie=7.5;function wt(n){const{A:m,B:u,u:E}=n,s=A.frog,d=A.otter,h=A.penguin,M=A.gap*E,c=m/2+(d.r+d.drift+s.r)*E+M,D=m-(h.lane+h.r+s.r)*E-M,g=Math.max(0,u/2-(h.lane+h.r+s.r)*E-M),f=Math.min(c,D),p=Math.max(c,D),x=(f+p)/2;return[[f+(p-f)*.15,u/2-.7*g],[p,u/2+.55*g],[x,u/2+.95*g],[f+(p-f)*.05,u/2+.1*g],[p-(p-f)*.1,u/2-.9*g]]}function Ue(n,m){const{A:u,B:E,u:s}=m,d=A.otter,h=A.bear,M=A.frog,c=A.penguin,D=A.gap*s,g=[];{const f=u/2+d.drift*s*(.7*Math.sin(n*.083*G)+.3*Math.sin(n*.031*G+1.3)),p=E/2+.03*s*Math.sin(n*.061*G+.6),[x,R]=xe(m,f,p);g.push({id:"otter",x,y:R,rot:-.25+.2*Math.sin(n*.045*G),r:d.r*s,sub:0,s:1+.018*Math.sin(n*.21*G)})}{const f=(c.lane+c.r+h.r)*s+D,p=u/2-(d.r+d.drift+h.r)*s-D,x=(f+p)/2+.015*s*Math.sin(n*.05*G),R=E/2+.015*s*Math.cos(n*.04*G),[t,e]=xe(m,x,R);g.push({id:"bear",x:t,y:e,rot:.6+n*.16,r:h.r*s,sub:0,s:1+.012*Math.sin(n*.17*G+2)})}{const f=wt(m),p=Math.floor(n/Ie),x=n-p*Ie,R=f[(p%f.length+f.length)%f.length],t=f[((p+1)%f.length+f.length)%f.length];let e=R[0],r=R[1],b=0,v=1,L=.15*Math.sin(x*2.3);if(x<4.4)v=1+.035*Math.sin(x*5.5);else if(x<4.9)b=ee((x-4.4)/.5),v=1-.08*b;else if(x<6.9){const U=ee((x-4.9)/2);e=R[0]+(t[0]-R[0])*U,r=R[1]+(t[1]-R[1])*U,b=1,v=.92,L=Math.atan2(t[1]-R[1],t[0]-R[0])*.25}else{e=t[0],r=t[1];const U=(x-6.9)/.6;b=1-ee(U/.6),v=.92+.08*ee(U/.6)+.12*Math.sin(Math.PI*Math.min(U,1))*(1-U),L=.15*Math.sin(x*2.3)}const[k,H]=xe(m,e,r);g.push({id:"frog",x:k,y:H,rot:L,r:M.r*s,sub:b,s:v})}{const{p:f}=Mt(m,n*c.speed*s),[p,x]=xe(m,f[0],f[1]),[R,t]=St(m,f[2],f[3]),e=n*c.strokeHz,r=it(e),b=it(e+.5),v=.07*Math.sin(e*G);g.push({id:"penguin",x:p,y:x,rot:Math.atan2(t,R)+Math.PI/2+v,r:c.r*s,sub:0,s:1,armL:-r.a,armR:b.a,underL:r.under,underR:b.under,hx:R,hy:t})}return g}const Pt=n=>Math.min(.012+n*.9,.09),ct=`#version 300 es
out vec2 vUv;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,At=`#version 300 es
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
}`,_t=`#version 300 es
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
}`,Ft=`#version 300 es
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
}`,Dt=`#version 300 es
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
}`;function Lt(n,m){const u=[],E=d=>be[d];for(const d of n)if(d.id==="otter"){const h=A.otter.d*m/E("otter")[2];u.push({pose:d,part:{piece:"otter",w:646*h,h:710*h,pivot:[.5,380/710],off:[0,0],rot:0,rock:1,sub:0}})}else if(d.id==="bear"){const h=A.bear.h*m/E("bear")[3];u.push({pose:d,part:{piece:"bear",w:489*h,h:686*h,pivot:[.5,.5],off:[0,0],rot:0,rock:1.2,sub:0}})}else if(d.id==="frog"){const h=A.frog.w*m/E("frog")[2];u.push({pose:d,part:{piece:"frog",w:346*h,h:289*h,pivot:[.5,.5],off:[0,0],rot:0,rock:1.6,sub:d.sub}})}const s=n.find(d=>d.id==="penguin");if(s){const d=A.penguin.len*m/E("penguin")[3],h=f=>[f*165*d,-60*d],M=(f,p,x,R)=>({piece:p,w:be[p][2]*d,h:be[p][3]*d,pivot:[f<0?.55:.45,.95],off:h(f),rot:x,rock:.8,sub:R?.75:0}),c=M(-1,"flipperL",s.armL??0,!!s.underL),D=M(1,"flipperR",s.armR??0,!!s.underR),g={piece:"penguin",w:426*d,h:699*d,pivot:[.5,.5],off:[0,0],rot:0,rock:.8,sub:0};s.underL&&u.push({pose:s,part:c}),s.underR&&u.push({pose:s,part:D}),u.push({pose:s,part:g}),s.underL||u.push({pose:s,part:c}),s.underR||u.push({pose:s,part:D})}return u}function Ut({height:n="100svh",resolution:m=512,interactive:u=!0,touch:E="scroll",castSrc:s=Rt,className:d="",style:h,children:M}){const c=q.useRef(null),[D,g]=q.useState(!1),[f,p]=q.useState(0),[x,R]=q.useState(!1);return q.useEffect(()=>{const t=window.matchMedia("(prefers-reduced-motion: reduce)"),e=()=>R(t.matches);return e(),t.addEventListener("change",e),()=>t.removeEventListener("change",e)},[]),q.useEffect(()=>{const t=c.current;if(!t)return;const e=t.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,premultipliedAlpha:!0});if(!e)return void g(!0);const r=e.getExtension("EXT_color_buffer_float"),b=e.getExtension("EXT_color_buffer_half_float");if(!r&&!b)return void g(!0);e.getExtension("OES_texture_half_float_linear");const v=(o,l)=>{const a=e.createShader(o);return a?(e.shaderSource(a,l),e.compileShader(a),e.getShaderParameter(a,e.COMPILE_STATUS)?a:(console.error("lazy-float-pool:",e.getShaderInfoLog(a)),null)):null},L=(o,l)=>{const a=v(e.VERTEX_SHADER,o),i=v(e.FRAGMENT_SHADER,l),T=a&&i?e.createProgram():null;return!T||!a||!i?null:(e.attachShader(T,a),e.attachShader(T,i),e.linkProgram(T),e.deleteShader(a),e.deleteShader(i),e.getProgramParameter(T,e.LINK_STATUS)?T:(console.error("lazy-float-pool:",e.getProgramInfoLog(T)),null))},k=L(ct,At),H=L(ct,_t),U=L(Ft,Dt);if(!k||!H||!U)return void g(!0);const Ee=(o,l)=>{const a={};for(const i of l)a[i]=e.getUniformLocation(o,i);return a},K=Ee(k,["uState","uTexel","uAspect","uDropCount","uDrops","uFoamCount","uFoam"]),O=Ee(H,["uState","uShadow","uTexel","uPx","uResolution","uTime","uInset","uTile","uShadowOff","uHasShadow"]),N=Ee(U,["uState","uTexel","uPx","uChar","uLocal","uSize","uPivot","uRect","uAtlas","uCanvas","uSub","uShadowPass"]),I=m,ce=(o,l,a)=>{const i=e.createTexture();e.bindTexture(e.TEXTURE_2D,i),a?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,o,l,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,l,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const T=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,T),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),{tex:i,fbo:T,w:o,h:l}},$=[ce(I,I,!0),ce(I,I,!0)];if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)return void g(!0);for(const o of $)e.bindFramebuffer(e.FRAMEBUFFER,o.fbo),e.viewport(0,0,I,I),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let X=ce(4,4,!1);e.bindFramebuffer(e.FRAMEBUFFER,null);let te=0;const ue=e.createVertexArray();let C=0,Te=!1;const ge=e.createTexture();let ye=!1;const W=new Image;W.crossOrigin="anonymous",W.decoding="async",W.onload=()=>{Te||(e.bindTexture(e.TEXTURE_2D,ge),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,W),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),ye=!0,C||ve())},W.onerror=()=>{},W.src=s;let z=1,_=1,oe=st(1,1);const Ne=()=>{const o=Math.min(window.devicePixelRatio||1,2);z=Math.max(t.clientWidth,1),_=Math.max(t.clientHeight,1);const l=Math.floor(z*o),a=Math.floor(_*o);(t.width!==l||t.height!==a)&&(t.width=l,t.height=a),oe=st(z,_);const i=Math.max(Math.round(z/3),4),T=Math.max(Math.round(_/3),4);(X.w!==i||X.h!==T)&&(e.deleteFramebuffer(X.fbo),e.deleteTexture(X.tex),X=ce(i,T,!1),e.bindFramebuffer(e.FRAMEBUFFER,null)),C||ve()},Ce=new Float32Array(se*4),ke=new Float32Array(ie*4);let re=[],ae=[];const B=(o,l,a,i)=>{re.length<se&&re.push([o/z,1-l/_,a,i/_])},ne=(o,l,a,i)=>{ae.length<ie&&ae.push([o/z,1-l/_,a,i/_])};let Re=0,Me=0,le=!1,fe=!1;const Xe=o=>{const l=t.getBoundingClientRect();return[o.clientX-l.left,o.clientY-l.top]},Be=o=>{if(!u)return;const[l,a]=Xe(o);if(le&&(fe||o.pointerType==="mouse")){const i=Math.hypot((l-Re)/_,(a-Me)/_);B(l,a,Pt(i),.032*_)}Re=l,Me=a,le=!0},ze=o=>{if(!u)return;const[l,a]=Xe(o);fe=!0,B(l,a,.22,.05*_),Re=l,Me=a,le=!0},de=()=>{fe=!1},Oe=()=>{fe=!1,le=!1};t.addEventListener("pointermove",Be),t.addEventListener("pointerdown",ze),t.addEventListener("pointerup",de),t.addEventListener("pointercancel",de),t.addEventListener("pointerleave",Oe);const je=o=>{o.preventDefault(),cancelAnimationFrame(C),C=0},Ge=()=>p(o=>o+1);t.addEventListener("webglcontextlost",je),t.addEventListener("webglcontextrestored",Ge);let V=7.3,Y=Ue(V,oe),Se=-1,we=0,Pe=.4,Ae=1.1,_e=.2,me=-1;const ut=o=>{const l=oe,a=l.u;Y=Ue(V,l);const i=Y.find(y=>y.id==="penguin");if(i&&i.hx!==void 0&&i.hy!==void 0){const y=i.hx,F=i.hy,P=A.penguin.len*a,$e=i.x-y*P*.55+(Math.random()-.5)*P*.25,Qe=i.y-F*P*.55+(Math.random()-.5)*P*.25;B($e,Qe,.012+.01*Math.random(),P*.12),ne($e,Qe,.07,P*.16),B(i.x+y*P*.42,i.y+F*P*.42,.006,P*.14),ne(i.x-y*P*.1,i.y-F*P*.1,.02,P*.32);const Je=V*A.penguin.strokeHz%.5;if(Se>=0&&Je<Se){const Ze=Math.floor(V*A.penguin.strokeHz*2)%2===0?-1:1,lt=-F,ft=y,et=i.x+lt*Ze*P*.36+y*P*.55,tt=i.y+ft*Ze*P*.36+F*P*.55;B(et,tt,.07,P*.13),ne(et,tt,.55,P*.17)}Se=Je}const T=Y.find(y=>y.id==="otter");if(T&&(Pe-=o,Pe<=0)){Pe=1.5+Math.random()*.6;const y=A.otter.r*a*.95;for(let F=0;F<3;F++){const P=Math.random()*G;B(T.x+Math.cos(P)*y,T.y+Math.sin(P)*y,.012,y*.22)}}const Z=Y.find(y=>y.id==="bear");if(Z&&(Ae-=o,Ae<=0)){Ae=2.2+Math.random();const y=A.bear.r*a*.85,F=Z.rot+Math.PI/2;B(Z.x+Math.cos(F)*y,Z.y+Math.sin(F)*y,.012,y*.2)}const S=Y.find(y=>y.id==="frog");if(S){const y=V%Ie,F=A.frog.r*a;me>=0&&(me<4.45&&y>=4.45&&(B(S.x,S.y,-.05,F*.7),ne(S.x,S.y,.3,F*.7)),me<7&&y>=7&&(B(S.x,S.y,.09,F*.75),ne(S.x,S.y,.75,F*.9))),me=y,S.sub===0&&(_e-=o,_e<=0&&(_e=.7,B(S.x,S.y,.008,F*.5)))}we-=o,we<=0&&(we=.35+Math.random()*.5,B(l.fx+Math.random()*l.fw,l.fy+Math.random()*l.fh,.02+Math.random()*.015,.012*_))},he=(o,l)=>{l&&ye&&ut(o),V+=o;const a=Math.min(re.length,se);for(let S=0;S<a;S++)Ce.set(re[S],S*4);const i=Math.min(ae.length,ie);for(let S=0;S<i;S++)ke.set(ae[S],S*4);re=[],ae=[];const T=$[te],Z=$[te^1];e.useProgram(k),e.bindVertexArray(ue),e.bindFramebuffer(e.FRAMEBUFFER,Z.fbo),e.viewport(0,0,I,I),e.disable(e.BLEND),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,T.tex),e.uniform1i(K.uState,0),e.uniform2f(K.uTexel,1/I,1/I),e.uniform1f(K.uAspect,z/_),e.uniform1i(K.uDropCount,a),e.uniform4fv(K.uDrops,Ce),e.uniform1i(K.uFoamCount,i),e.uniform4fv(K.uFoam,ke),e.drawArrays(e.TRIANGLES,0,3),te^=1},He=o=>{const l=Lt(Y,oe.u);e.useProgram(U),e.bindVertexArray(ue),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,$[te].tex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,ge),e.uniform1i(N.uState,0),e.uniform1i(N.uAtlas,1),e.uniform2f(N.uTexel,1/I,1/I),e.uniform2f(N.uPx,z,_),e.uniform1f(N.uShadowPass,o?1:0);for(const{pose:a,part:i}of l){const T=be[i.piece];e.uniform4f(N.uChar,a.x,a.y,a.rot,a.s),e.uniform4f(N.uLocal,i.off[0],i.off[1],i.rot,i.rock),e.uniform2f(N.uSize,i.w,i.h),e.uniform2f(N.uPivot,i.pivot[0],i.pivot[1]),e.uniform4f(N.uRect,T[0]/pe.w,T[1]/pe.h,(T[0]+T[2])/pe.w,(T[1]+T[3])/pe.h),e.uniform1f(N.uSub,Math.max(i.sub,a.sub)),e.drawArrays(e.TRIANGLE_STRIP,0,4)}},ve=()=>{const o=oe,l=Math.min(z,_);Y=Ue(V,o);const a=ye;a&&(e.bindFramebuffer(e.FRAMEBUFFER,X.fbo),e.viewport(0,0,X.w,X.h),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.MAX),e.blendFunc(e.ONE,e.ONE),e.useProgram(U),e.uniform2f(N.uCanvas,X.w,X.h),He(!0),e.blendEquation(e.FUNC_ADD),e.disable(e.BLEND)),e.useProgram(H),e.bindVertexArray(ue),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,$[te].tex),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,X.tex),e.uniform1i(O.uState,0),e.uniform1i(O.uShadow,2),e.uniform2f(O.uTexel,1/I,1/I),e.uniform2f(O.uPx,z,_),e.uniform2f(O.uResolution,t.width,t.height),e.uniform1f(O.uTime,V),e.uniform1f(O.uInset,o.inset),e.uniform1f(O.uTile,Math.max(l/15,14)),e.uniform2f(O.uShadowOff,l*.045,l*.06),e.uniform1f(O.uHasShadow,a?1:0),e.drawArrays(e.TRIANGLES,0,3),a&&(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(U),e.uniform2f(N.uCanvas,t.width,t.height),He(!1),e.disable(e.BLEND))};let Fe=performance.now(),Q=0;const J=1/60,Ve=o=>{C=0;let l=(o-Fe)/1e3;l>.25&&(l=.25),Fe=o,Q+=l;let a=0;for(;Q>=J&&a<4;)he(J,!0),Q-=J,a++;a===0&&Q>0&&(he(J,!0),Q=0),ve(),C=requestAnimationFrame(Ve)};let qe=!0;const De=()=>{const o=!x&&qe&&!document.hidden&&!Te;o&&!C?(Fe=performance.now(),Q=0,C=requestAnimationFrame(Ve)):!o&&C&&(cancelAnimationFrame(C),C=0)},Ke=new IntersectionObserver(o=>{qe=o[o.length-1].isIntersecting,De()});Ke.observe(t);const We=()=>De();document.addEventListener("visibilitychange",We),Ne();const Ye=new ResizeObserver(Ne);Ye.observe(t);for(let o=0;o<6;o++)B(z*(.15+.7*Math.random()),_*(.15+.7*Math.random()),.04+.04*Math.random(),_*.03),o%3===2&&he(J,!1);for(let o=0;o<150;o++)he(J,!x);return ve(),De(),()=>{Te=!0,cancelAnimationFrame(C),C=0,Ke.disconnect(),Ye.disconnect(),document.removeEventListener("visibilitychange",We),W.onload=null,t.removeEventListener("pointermove",Be),t.removeEventListener("pointerdown",ze),t.removeEventListener("pointerup",de),t.removeEventListener("pointercancel",de),t.removeEventListener("pointerleave",Oe),t.removeEventListener("webglcontextlost",je),t.removeEventListener("webglcontextrestored",Ge);for(const o of[...$,X])e.deleteFramebuffer(o.fbo),e.deleteTexture(o.tex);e.deleteTexture(ge),e.deleteVertexArray(ue),e.deleteProgram(k),e.deleteProgram(H),e.deleteProgram(U)}},[m,u,x,f,s]),w.jsxs("section",{className:d,style:{position:"relative",width:"100%",height:n,overflow:"hidden",background:"#0d5a66",...h},"aria-label":"A pool seen from above: an otter floats on a ring, a penguin swims laps, a bear naps on a lilo and a frog bobs",children:[D?w.jsx("div",{style:{position:"absolute",inset:0,background:"radial-gradient(120% 90% at 40% 30%, #6fd3d6 0%, #2aa3b0 40%, #13707d 75%, #0d5a66 100%)"}}):w.jsx("canvas",{ref:c,"aria-hidden":"true",style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",maxWidth:"none",cursor:u?"crosshair":void 0,touchAction:E==="draw"?"none":"pan-y"}}),M]})}function Ot(){ht(ot);const n=yt(),m=j(r=>r.progress),u=j(r=>r.saved),E=j(r=>r.removed),s=j(r=>r.drafts),d=j(r=>r.openDraft),h=j(r=>r.deleteDraft),M=j(r=>r.hideFromLibrary),c=j(r=>r.unhideFromLibrary),D=dt(),g=vt(r=>r.me);q.useEffect(()=>{pt&&g&&xt().catch(()=>{})},[g]);const f=q.useMemo(()=>{const r=b=>{var v,L;return((v=m[b.id])==null?void 0:v.updatedAt)||((L=b.user)==null?void 0:L.createdAt)||0};return n.filter(b=>{var L,k;if(E.includes(b.id))return!1;const v=(k=(L=b.user)==null?void 0:L.server)==null?void 0:k.status;return!(v==="planning"||v==="failed"||v==="cancelled")}).sort((b,v)=>r(v)-r(b))},[n,m,u,E]),p=r=>{const b=u.includes(r.id);M(r.id),at("Removed from your Library",{description:nt(r.meta.title),action:{label:"Undo",onClick:()=>{c(r.id),b&&j.setState(v=>({saved:v.saved.includes(r.id)?v.saved:[r.id,...v.saved]}))}}})},x=r=>{const b=s.find(v=>v.id===r);b&&(h(r),at("Draft deleted",{action:{label:"Undo",onClick:()=>j.setState(v=>({drafts:[b,...v.drafts]}))}}))},R=r=>{d(r),D("/create")},[t]=mt(),e=f.length===0&&s.length===0||t.get("look")==="empty";return w.jsxs("div",{className:"ms",children:[w.jsx("h1",{className:"sr-only",children:ot}),w.jsx("div",{className:"ms-pad",children:w.jsx("div",{className:"ms-sheet",children:e?w.jsx(Ut,{className:"ms-empty ms-pool",height:"auto",children:w.jsxs("div",{className:"ms-empty-copy",children:[w.jsx("p",{className:"ms-empty-title",children:"Nothing here yet."}),w.jsxs("div",{className:"ms-empty-actions",children:[w.jsx(Le,{to:"/create",className:"btn btn-accent",children:rt.startNew}),w.jsx(Le,{to:"/explore",className:"btn btn-outline",children:rt.browseShelf})]})]})}):w.jsxs("div",{className:"ms-grid",children:[s.map(r=>{const b=r.commission.genres.length?bt(r.commission):r.commission.premise.trim()||"Untitled";return w.jsxs("article",{className:"ms-card",children:[w.jsx("button",{type:"button",className:"ms-cover",onClick:()=>R(r.id),"aria-label":`Open draft: ${b}`,children:w.jsx(Et,{title:"Draft"})}),w.jsx("button",{type:"button",className:"ms-remove","data-draft":!0,onClick:()=>x(r.id),"aria-label":`Delete draft: ${b}`,children:"Delete"})]},r.id)}),f.map(r=>{var k,H;const b=nt(r.meta.title),v=(H=(k=r.user)==null?void 0:k.server)==null?void 0:H.status,L=!!v&&(Tt.has(v)||v==="plan_ready");return w.jsxs("article",{className:`ms-card ${L?"is-unfinished":""}`,children:[w.jsx(Le,{to:`/book/${r.id}`,className:"ms-cover","aria-label":b,children:w.jsx(gt,{spec:r.cover,title:r.meta.title,subtitle:r.kind==="user"?r.meta.subtitle:void 0})}),w.jsx("button",{type:"button",className:"ms-remove",onClick:()=>p(r),"aria-label":`Remove ${b} from your Library`,children:"Remove"})]},r.id)})]})})})]})}export{Ot as CinemaLibrary};
