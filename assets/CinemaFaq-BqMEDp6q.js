import{r as B,j as i}from"./react-DKDK-Rvf.js";import{S as J,M as ae}from"./plans-CAeBBv7h.js";import{c as ie,I as se,u as le,e as ce}from"./index-Ck3L3kHx.js";import{I as fe,a as de}from"./price-DSM8LnSn.js";import{C as me,S as ue}from"./kit-sdRlwDlo.js";import"./motion-BnGbe6dB.js";import"./sections-B1OWE_3h.js";import"./catalog-BZ1qFaqU.js";/**
 * @license lucide-react v1.59.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const te={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};te.node;const pe=ie(te),he=t=>t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`,xe=t=>t.charAt(0).toLowerCase()+t.slice(1);function Ee(t){const a=t?J.filter(u=>u.credits===1):J,n=t?[]:ae,s=Math.round(de*100),l=a.filter(u=>u.credits===1).slice(-1)[0],m=a[0],E=n.map(u=>`${u.name} is $${u.price} a month: ${u.perks.slice(0,3).join(", ").toLowerCase()}.`).join(" ");return[["Who writes the book?","An AI writing system, guided by your choices. It plans the whole arc, writes every chapter and checks it for continuity. In this preview, the chapters were written in advance."],["How long is a book?",`As long as you choose: from ${m.words.toLowerCase()} for a ${m.name.toLowerCase()} to ${l.words.toLowerCase()} for an ${l.name.toLowerCase()}.`],["Can I change the story?","Yes. You can change your choices until writing starts."],["What if I do not like the plan?","You see the plan before anything is written. Edit it yourself, or ask for one redo. Members get more redos."],...t?[]:[["Can I add illustrations?",`Yes. Each one is ${s} cents, up to ${fe} a book, in ${he(se.map(u=>xe(u.label)))}. The cover is always included.`]],["What formats do I get?","Read it on the web, or download it as an EPUB or a PDF."],...n.length?[["What does a membership add?",`Extras on top of the books you buy. ${E} Devotee adds the strongest writing model, audiobooks and more.`],["Does a membership include books?","No. You still buy each book, at the member price."],["Can I cancel a membership?","Yes, any time. Your books stay yours."]]:[],["Is my book private?","Yes. Your books are kept in your Library, and only you see them."],["What do I own?","The book is yours to read, download and keep."]]}const ve=280,Z=.95,ge=90,ye=60,Ae=(()=>{const t=Array.from({length:256},(n,s)=>s);let a=1013;for(let n=255;n>0;n--){a=a*16807%2147483647;const s=a%(n+1);[t[n],t[s]]=[t[s],t[n]]}return Uint8Array.from([...t,...t])})(),we=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,Te=`
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform sampler2D permutation;
uniform vec2 size;
uniform float dpr;
uniform float feature;
uniform float z;
uniform float step;
uniform float range;
uniform float amount;
uniform float lift;
uniform float hillRadius;
uniform vec2 hill;
uniform vec4 ripples[4];
uniform float reach;
uniform float rippleWidth;
uniform vec3 color;
uniform float alpha;

float perm(float i) {
  return floor(texture2D(permutation, vec2((mod(i, 256.0) + 0.5) / 256.0, 0.5)).r * 255.0 + 0.5);
}
float fade(float t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
float grad(float hash, float x, float y, float z) {
  float h = mod(hash, 16.0);
  float u = h < 8.0 ? x : y;
  float v = h < 4.0 ? y : (h == 12.0 || h == 14.0 ? x : z);
  return (mod(h, 2.0) == 0.0 ? u : -u) + (mod(floor(h / 2.0), 2.0) == 0.0 ? v : -v);
}
float noise(vec3 p) {
  vec3 cell = mod(floor(p), 256.0);
  vec3 f = p - floor(p);
  float u = fade(f.x), v = fade(f.y), w = fade(f.z);
  float A = perm(cell.x) + cell.y;
  float AA = perm(A) + cell.z;
  float AB = perm(A + 1.0) + cell.z;
  float B = perm(cell.x + 1.0) + cell.y;
  float BA = perm(B) + cell.z;
  float BB = perm(B + 1.0) + cell.z;
  return mix(
    mix(mix(grad(perm(AA), f.x, f.y, f.z), grad(perm(BA), f.x - 1.0, f.y, f.z), u),
        mix(grad(perm(AB), f.x, f.y - 1.0, f.z), grad(perm(BB), f.x - 1.0, f.y - 1.0, f.z), u), v),
    mix(mix(grad(perm(AA + 1.0), f.x, f.y, f.z - 1.0), grad(perm(BA + 1.0), f.x - 1.0, f.y, f.z - 1.0), u),
        mix(grad(perm(AB + 1.0), f.x, f.y - 1.0, f.z - 1.0), grad(perm(BB + 1.0), f.x - 1.0, f.y - 1.0, f.z - 1.0), u), v),
    w);
}
void main() {
  vec2 point = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / dpr;
  vec2 n = point / feature;
  float value = noise(vec3(n, z)) * 1.1 + noise(vec3(n * 2.1, z * 1.7)) * 0.45;
  if (lift > 0.0) value += lift * exp(-length(point - hill) / hillRadius);
  for (int i = 0; i < 4; i++) {
    vec4 ripple = ripples[i];
    if (ripple.w > 0.5) {
      float d = length(point - ripple.xy) - ripple.z * reach;
      value += 0.9 * (1.0 - ripple.z) * cos(d / rippleWidth * 1.8) * exp(-(d * d) / (2.0 * rippleWidth * rippleWidth));
    }
  }
  value *= amount;
  float level = (value + range) / step;
  float nearest = floor(level + 0.5);
  float slope = length(vec2(dFdx(level), dFdy(level)));
  float pixels = abs(level - nearest) / max(slope, 1e-6);
  bool major = mod(nearest, 5.0) == 0.0;
  float width = (major ? 1.5 : 1.0) * dpr;
  float a = slope > 1e-6 ? clamp(width * 0.5 + 0.5 - pixels, 0.0, 1.0) * (major ? 0.85 : 0.4) : 0.0;
  a *= alpha;
  gl_FragColor = vec4(color * a, a);
}
`;function Re(t){const a=document.createElement("canvas").getContext("2d");if(!a)return[.45,.45,.45];a.fillStyle=t,a.fillRect(0,0,1,1);const[n,s,l]=a.getImageData(0,0,1,1).data;return[n/255,s/255,l/255]}const C=t=>({x:t,v:0});function z(t,a,n,s,l){const m=s*(a-t.x)-l*t.v;t.v+=m*n,t.x+=t.v*n}function be({lineColor:t="#336cce",opacity:a=1,levels:n=16,speed:s=1,scale:l=1,peak:m=1,interactive:E=!0,className:u,style:oe}){const P=B.useRef(null);return B.useEffect(()=>{const f=P.current;if(!f)return;const e=f.getContext("webgl",{premultipliedAlpha:!0,antialias:!1});if(!e||!e.getExtension("OES_standard_derivatives"))return;const q=(r,o)=>{const p=e.createShader(r);return p?(e.shaderSource(p,o),e.compileShader(p),e.getShaderParameter(p,e.COMPILE_STATUS)?p:null):null},j=q(e.VERTEX_SHADER,we),F=q(e.FRAGMENT_SHADER,Te),h=e.createProgram();if(!j||!F||!h||(e.attachShader(h,j),e.attachShader(h,F),e.linkProgram(h),!e.getProgramParameter(h,e.LINK_STATUS)))return;e.useProgram(h);const U=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,U),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const D=e.getAttribLocation(h,"position");e.enableVertexAttribArray(D),e.vertexAttribPointer(D,2,e.FLOAT,!1,0,0);const k=e.createTexture();e.bindTexture(e.TEXTURE_2D,k),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,e.LUMINANCE,256,1,0,e.LUMINANCE,e.UNSIGNED_BYTE,Ae.subarray(0,256)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const c=r=>e.getUniformLocation(h,r),d={size:c("size"),dpr:c("dpr"),feature:c("feature"),z:c("z"),step:c("step"),amount:c("amount"),lift:c("lift"),hill:c("hill"),ripples:c("ripples"),reach:c("reach"),color:c("color"),alpha:c("alpha")};e.uniform1i(c("permutation"),0),e.uniform1f(c("range"),Z),e.uniform1f(c("hillRadius"),ge),e.uniform1f(c("rippleWidth"),ye),e.uniform3f(d.color,...Re(t)),e.uniform1f(d.alpha,a),e.uniform1f(d.step,2*Z/Math.max(2,Math.round(n))),e.uniform1f(d.feature,ve*l);const b=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let g=0,y=0,_=1;const re=()=>{const r=f.getBoundingClientRect();g=r.width,y=r.height,_=Math.max(1,Math.min(window.devicePixelRatio||1,2)),f.width=Math.max(1,Math.round(g*_)),f.height=Math.max(1,Math.round(y*_))};let $=0,L=b?1:0;const A=C(0),w=C(0),S=C(0);let x={x:0,y:0,on:0},T=[];const I=new Float32Array(16),O=r=>{!g||!y||(I.fill(0),T=T.filter(o=>r-o.t0<2600),T.slice(-4).forEach((o,p)=>{const R=(r-o.t0)/2600;I.set([o.x,o.y,1-Math.pow(1-R,2.2),1],p*4)}),e.viewport(0,0,f.width,f.height),e.uniform2f(d.size,f.width,f.height),e.uniform1f(d.dpr,_),e.uniform1f(d.z,$*5e-5*s),e.uniform1f(d.amount,1-Math.pow(1-L,3)),e.uniform1f(d.lift,Math.max(0,S.x)*m*1.5),e.uniform2f(d.hill,A.x,w.x),e.uniform4fv(d.ripples,I),e.uniform1f(d.reach,Math.hypot(g,y)*.8),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,3))};let v=0,M=performance.now(),G=!1;const ne=r=>{v=0;const o=Math.min(.064,(r-M)/1e3);M=r,$+=o*1e3,L=Math.min(1,L+o/1.8),z(A,x.x,o,120,20),z(w,x.y,o,120,20),z(S,x.on,o,80,18),O(r),N()},N=()=>{const r=!b&&G&&!document.hidden;r&&!v?(M=performance.now(),v=requestAnimationFrame(ne)):!r&&v&&(cancelAnimationFrame(v),v=0)},W=r=>{const o=f.getBoundingClientRect(),p=r.clientX-o.left,R=r.clientY-o.top;return{x:p,y:R,inside:p>=0&&R>=0&&p<=o.width&&R<=o.height}},X=r=>{if(!E||b||r.pointerType!=="mouse")return;const o=W(r);S.x<.02&&(A.x=o.x,w.x=o.y),x={x:o.x,y:o.y,on:o.inside?1:0}},Y=r=>{if(!E||b)return;const o=W(r);o.inside&&(T=[...T.slice(-3),{x:o.x,y:o.y,t0:performance.now()}])},H=()=>x={...x,on:0};window.addEventListener("pointermove",X,{passive:!0}),window.addEventListener("pointerdown",Y,{passive:!0}),document.documentElement.addEventListener("pointerleave",H);const Q=new ResizeObserver(()=>{re(),!A.x&&!w.x&&(A.x=x.x=g/2,w.x=x.y=y/2),O(performance.now())});Q.observe(f);const V=new IntersectionObserver(r=>{G=r[r.length-1].isIntersecting,N()});V.observe(f);const K=()=>N();return document.addEventListener("visibilitychange",K),()=>{cancelAnimationFrame(v),Q.disconnect(),V.disconnect(),document.removeEventListener("visibilitychange",K),window.removeEventListener("pointermove",X),window.removeEventListener("pointerdown",Y),document.documentElement.removeEventListener("pointerleave",H),e.deleteTexture(k),e.deleteBuffer(U),e.deleteProgram(h)}},[t,a,n,s,l,m,E]),i.jsx("canvas",{ref:P,"aria-hidden":"true",className:u,style:{display:"block",width:"100%",height:"100%",pointerEvents:"none",...oe}})}const ee=Ee(ce),_e="";function Le(){const[t,a]=B.useState(""),n=t.trim().toLowerCase().split(/\s+/).filter(Boolean),s=n.length?ee.filter(([l,m])=>n.every(E=>`${l} ${m}`.toLowerCase().includes(E))):ee;return i.jsxs("div",{className:"fq-box","data-reveal":!0,children:[i.jsx("label",{htmlFor:"fq-q",className:"sr-only",children:"Search the questions"}),i.jsx("input",{id:"fq-q",className:"fq-search",type:"search",placeholder:"Search questions",autoComplete:"off",spellCheck:!1,value:t,onChange:l=>a(l.target.value)}),i.jsxs("div",{className:"fq-list",children:[s.map(([l,m])=>i.jsxs("details",{className:"fq-q",children:[i.jsxs("summary",{children:[i.jsx("span",{children:l}),i.jsx(pe,{"aria-hidden":"true"})]}),i.jsx("p",{children:m})]},l)),s.length===0&&i.jsx("p",{className:"fq-none",role:"status",children:"No questions match."})]})]})}function qe(){return le("FAQ"),i.jsxs(me,{className:"cp fq",children:[i.jsx("div",{className:"fq-topo","aria-hidden":"true",children:i.jsx("div",{className:"fq-topo-pin",children:i.jsx(be,{lineColor:"#0f1f3d",opacity:.32,levels:11,speed:.6,scale:1.3,peak:.5})})}),i.jsxs(ue,{labelledBy:"fq-faq",className:"fq-faq",children:[i.jsx("h1",{id:"fq-faq",className:"fq-h2","data-reveal":!0,children:"Frequently asked questions."}),i.jsx(Le,{}),_e]})]})}export{qe as CinemaFaq};
