import{r as z,j as n}from"./react-DKDK-Rvf.js";import{S as J,M as fe}from"./plans-BFapeB28.js";import{I as de,a as me}from"./price-DSM8LnSn.js";import{c as ue,u as pe,e as B}from"./index-BKp58upx.js";import{I as he}from"./Details-CEeGFZKc.js";import{C as ve,S as xe}from"./kit-DwFBaSzy.js";import"./motion-C9MUWHiK.js";/* empty css               */import"./sections-BSfO-2ry.js";import"./catalog-BD7kXBzI.js";/**
 * @license lucide-react v1.59.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const re={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};re.node;const Ee=ue(re),ge=280,Z=.95,ye=90,Ae=60,we=(()=>{const t=Array.from({length:256},(a,l)=>l);let s=1013;for(let a=255;a>0;a--){s=s*16807%2147483647;const l=s%(a+1);[t[a],t[l]]=[t[l],t[a]]}return Uint8Array.from([...t,...t])})(),Te=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,Re=`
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
`;function be(t){const s=document.createElement("canvas").getContext("2d");if(!s)return[.45,.45,.45];s.fillStyle=t,s.fillRect(0,0,1,1);const[a,l,c]=s.getImageData(0,0,1,1).data;return[a/255,l/255,c/255]}const N=t=>({x:t,v:0});function C(t,s,a,l,c){const p=l*(s-t.x)-c*t.v;t.v+=p*a,t.x+=t.v*a}function _e({lineColor:t="#336cce",opacity:s=1,levels:a=16,speed:l=1,scale:c=1,peak:p=1,interactive:x=!0,className:ie,style:se}){const P=z.useRef(null);return z.useEffect(()=>{const f=P.current;if(!f)return;const e=f.getContext("webgl",{premultipliedAlpha:!0,antialias:!1});if(!e||!e.getExtension("OES_standard_derivatives"))return;const q=(r,o)=>{const m=e.createShader(r);return m?(e.shaderSource(m,o),e.compileShader(m),e.getShaderParameter(m,e.COMPILE_STATUS)?m:null):null},j=q(e.VERTEX_SHADER,Te),F=q(e.FRAGMENT_SHADER,Re),u=e.createProgram();if(!j||!F||!u||(e.attachShader(u,j),e.attachShader(u,F),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)))return;e.useProgram(u);const U=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,U),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const D=e.getAttribLocation(u,"position");e.enableVertexAttribArray(D),e.vertexAttribPointer(D,2,e.FLOAT,!1,0,0);const k=e.createTexture();e.bindTexture(e.TEXTURE_2D,k),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,e.LUMINANCE,256,1,0,e.LUMINANCE,e.UNSIGNED_BYTE,we.subarray(0,256)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const i=r=>e.getUniformLocation(u,r),d={size:i("size"),dpr:i("dpr"),feature:i("feature"),z:i("z"),step:i("step"),amount:i("amount"),lift:i("lift"),hill:i("hill"),ripples:i("ripples"),reach:i("reach"),color:i("color"),alpha:i("alpha")};e.uniform1i(i("permutation"),0),e.uniform1f(i("range"),Z),e.uniform1f(i("hillRadius"),ye),e.uniform1f(i("rippleWidth"),Ae),e.uniform3f(d.color,...be(t)),e.uniform1f(d.alpha,s),e.uniform1f(d.step,2*Z/Math.max(2,Math.round(a))),e.uniform1f(d.feature,ge*c);const R=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let E=0,g=0,b=1;const le=()=>{const r=f.getBoundingClientRect();E=r.width,g=r.height,b=Math.max(1,Math.min(window.devicePixelRatio||1,2)),f.width=Math.max(1,Math.round(E*b)),f.height=Math.max(1,Math.round(g*b))};let $=0,_=R?1:0;const y=N(0),A=N(0),S=N(0);let h={x:0,y:0,on:0},w=[];const L=new Float32Array(16),O=r=>{!E||!g||(L.fill(0),w=w.filter(o=>r-o.t0<2600),w.slice(-4).forEach((o,m)=>{const T=(r-o.t0)/2600;L.set([o.x,o.y,1-Math.pow(1-T,2.2),1],m*4)}),e.viewport(0,0,f.width,f.height),e.uniform2f(d.size,f.width,f.height),e.uniform1f(d.dpr,b),e.uniform1f(d.z,$*5e-5*l),e.uniform1f(d.amount,1-Math.pow(1-_,3)),e.uniform1f(d.lift,Math.max(0,S.x)*p*1.5),e.uniform2f(d.hill,y.x,A.x),e.uniform4fv(d.ripples,L),e.uniform1f(d.reach,Math.hypot(E,g)*.8),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,3))};let v=0,I=performance.now(),G=!1;const ce=r=>{v=0;const o=Math.min(.064,(r-I)/1e3);I=r,$+=o*1e3,_=Math.min(1,_+o/1.8),C(y,h.x,o,120,20),C(A,h.y,o,120,20),C(S,h.on,o,80,18),O(r),M()},M=()=>{const r=!R&&G&&!document.hidden;r&&!v?(I=performance.now(),v=requestAnimationFrame(ce)):!r&&v&&(cancelAnimationFrame(v),v=0)},W=r=>{const o=f.getBoundingClientRect(),m=r.clientX-o.left,T=r.clientY-o.top;return{x:m,y:T,inside:m>=0&&T>=0&&m<=o.width&&T<=o.height}},X=r=>{if(!x||R||r.pointerType!=="mouse")return;const o=W(r);S.x<.02&&(y.x=o.x,A.x=o.y),h={x:o.x,y:o.y,on:o.inside?1:0}},Y=r=>{if(!x||R)return;const o=W(r);o.inside&&(w=[...w.slice(-3),{x:o.x,y:o.y,t0:performance.now()}])},H=()=>h={...h,on:0};window.addEventListener("pointermove",X,{passive:!0}),window.addEventListener("pointerdown",Y,{passive:!0}),document.documentElement.addEventListener("pointerleave",H);const Q=new ResizeObserver(()=>{le(),!y.x&&!A.x&&(y.x=h.x=E/2,A.x=h.y=g/2),O(performance.now())});Q.observe(f);const V=new IntersectionObserver(r=>{G=r[r.length-1].isIntersecting,M()});V.observe(f);const K=()=>M();return document.addEventListener("visibilitychange",K),()=>{cancelAnimationFrame(v),Q.disconnect(),V.disconnect(),document.removeEventListener("visibilitychange",K),window.removeEventListener("pointermove",X),window.removeEventListener("pointerdown",Y),document.documentElement.removeEventListener("pointerleave",H),e.deleteTexture(k),e.deleteBuffer(U),e.deleteProgram(u)}},[t,s,a,l,c,p,x]),n.jsx("canvas",{ref:P,"aria-hidden":"true",className:ie,style:{display:"block",width:"100%",height:"100%",pointerEvents:"none",...se}})}const ne=B?J.filter(t=>t.credits===1):J,ae=B?[]:fe,Se=Math.round(me*100),Le=t=>t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`,Ie=t=>t.charAt(0).toLowerCase()+t.slice(1),ee=ne.filter(t=>t.credits===1).slice(-1)[0],te=ne[0],Me=ae.map(t=>`${t.name} is $${t.price} a month: ${t.perks.slice(0,3).join(", ").toLowerCase()}.`).join(" "),oe=[["Who writes the book?","An AI writing system, guided by your choices. It plans the whole arc, writes every chapter and checks it for continuity. In this preview, the chapters were written in advance."],["How long is a book?",`As long as you choose: from ${te.words.toLowerCase()} for a ${te.name.toLowerCase()} to ${ee.words.toLowerCase()} for an ${ee.name.toLowerCase()}.`],["Can I change the story?","Yes. You can change your choices until writing starts."],["What if I do not like the plan?","You see the plan before anything is written. Edit it yourself, or ask for one redo. Members get more redos."],...B?[]:[["Can I add illustrations?",`Yes. Each one is ${Se} cents, up to ${de} a book, in ${Le(he.map(t=>Ie(t.label)))}. The cover is always included.`]],["What formats do I get?","Read it on the web, or download it as an EPUB or a PDF."],...ae.length?[["What does a membership add?",`Extras on top of the books you buy. ${Me} Devotee adds the strongest writing model, audiobooks and more.`],["Does a membership include books?","No. You still buy each book, at the member price."],["Can I cancel a membership?","Yes, any time. Your books stay yours."]]:[],["Is my book private?","Yes. Your books are kept in My Space, and only you see them."],["What do I own?","The book is yours to read, download and keep."]],Ne="";function Ce(){const[t,s]=z.useState(""),a=t.trim().toLowerCase().split(/\s+/).filter(Boolean),l=a.length?oe.filter(([c,p])=>a.every(x=>`${c} ${p}`.toLowerCase().includes(x))):oe;return n.jsxs("div",{className:"fq-box","data-reveal":!0,children:[n.jsx("label",{htmlFor:"fq-q",className:"sr-only",children:"Search the questions"}),n.jsx("input",{id:"fq-q",className:"fq-search",type:"search",placeholder:"Search questions",autoComplete:"off",spellCheck:!1,value:t,onChange:c=>s(c.target.value)}),n.jsxs("div",{className:"fq-list",children:[l.map(([c,p])=>n.jsxs("details",{className:"fq-q",children:[n.jsxs("summary",{children:[n.jsx("span",{children:c}),n.jsx(Ee,{"aria-hidden":"true"})]}),n.jsx("p",{children:p})]},c)),l.length===0&&n.jsx("p",{className:"fq-none",role:"status",children:"No questions match."})]})]})}function Oe(){return pe("FAQ"),n.jsxs(ve,{className:"cp fq",children:[n.jsx("div",{className:"fq-topo","aria-hidden":"true",children:n.jsx("div",{className:"fq-topo-pin",children:n.jsx(_e,{lineColor:"#0f1f3d",opacity:.32,levels:11,speed:.6,scale:1.3,peak:.5})})}),n.jsxs(xe,{labelledBy:"fq-faq",className:"fq-faq",children:[n.jsx("h1",{id:"fq-faq",className:"fq-h2","data-reveal":!0,children:"Frequently asked questions."}),n.jsx(Ce,{}),Ne]})]})}export{Oe as CinemaFaq};
