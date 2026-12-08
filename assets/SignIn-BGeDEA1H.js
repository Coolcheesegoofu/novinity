import{r as c,j as e,f as U,e as G,L}from"./react-ejxvgBWH.js";import{d as P,a5 as I,e as M,k as F,U as H,a6 as B,n as O,A as R}from"./index-BGm1_vRy.js";import{A as z}from"./arrow-left-2qnvPGKj.js";import"./motion-C9Hv2T4Q.js";const D=`
attribute vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`,V=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res;
uniform float u_t;
uniform float u_paint;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
const mat2 ROT = mat2(1.6, 1.2, -1.2, 1.6);
/* painterly: the fine detail falls away faster, so the clouds are laid in broad masses */
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  float gain = mix(0.5, 0.36, u_paint);
  float total = 0.0;
  for (int i = 0; i < 6; i++) {
    v += a * noise(p);
    total += a;
    p = ROT * p;
    a *= gain;
  }
  return v / total * 0.97;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;

  // the sky: deep blue overhead, pale at the horizon, a warm glow round the sun
  vec3 col = mix(vec3(0.70, 0.83, 0.96), vec3(0.20, 0.46, 0.86), pow(uv.y, 0.85));
  vec2 sun = vec2(0.62, 0.46);
  float sd = length(p - sun);
  col += vec3(1.0, 0.94, 0.82) * (0.22 * exp(-sd * 2.6) + 0.10 * exp(-sd * 9.0));

  float t = u_t * 0.011;
  for (int i = 0; i < 2; i++) {
    float fi = float(i);
    float scale = mix(1.35, 2.1, fi);
    vec2 q = p * scale + vec2(t * (0.8 + fi * 0.9), t * 0.1);
    // a slow warp, so the clouds billow and change shape as they go
    q += 0.32 * vec2(fbm(q * 0.55 + t * 0.6), fbm(q * 0.55 - t * 0.45 + 7.3));
    float d = fbm(q);
    // more sky near the top, fuller cloud lower down
    float cover = mix(0.50, 0.47, fi) + 0.07 * uv.y;
    // painterly: a crisper edge, as a brush would leave it
    float dens = smoothstep(cover, cover + mix(0.26, 0.16, u_paint), d);
    // light: one step toward the sun; thinner there means lit, thicker means in shade
    vec2 toSun = normalize(sun - p) * 0.05 * scale;
    float ahead = fbm(q + toSun);
    float lit = clamp(0.62 + (d - ahead) * 5.5, 0.0, 1.0);
    // painterly: the light laid in a few broad steps, softened a touch
    float stepped = floor(lit * 3.0 + 0.5) / 3.0;
    lit = mix(lit, mix(lit, smoothstep(0.0, 1.0, stepped), 0.35), u_paint);
    vec3 shade = mix(vec3(0.56, 0.62, 0.74), vec3(0.70, 0.75, 0.84), fi);
    shade = mix(shade, mix(vec3(0.52, 0.56, 0.86), vec3(0.68, 0.72, 0.93), fi), u_paint);
    vec3 high = mix(vec3(1.0, 0.985, 0.96), vec3(1.0, 0.97, 0.9), u_paint);
    vec3 cloud = mix(shade, high, lit);
    // painterly: a faint brushed grain, laid along the wind
    cloud *= 1.0 + u_paint * 0.025 * (noise(q * vec2(2.0, 12.0)) - 0.5);
    // the thin edges catch the light
    cloud += vec3(1.0, 0.96, 0.9) * 0.18 * smoothstep(0.0, 0.5, dens) * (1.0 - smoothstep(0.5, 1.0, dens));
    col = mix(col, cloud, dens * mix(0.7, 0.96, fi));
  }

  // a fine grain, so the gradients never band
  col += (hash(gl_FragCoord.xy + fract(u_t * 7.31) * 113.0) - 0.5) * 0.012;
  // painterly: the sky a little richer
  col = mix(col, col * vec3(0.96, 1.0, 1.06), u_paint * 0.5);
  gl_FragColor = vec4(col, 1.0);
}`,q=.5,$=32;function W({look:n="real",className:x=""}){const h=c.useRef(null),[S,m]=c.useState(!1);return c.useEffect(()=>{const i=h.current,d=i==null?void 0:i.parentElement;if(!i||!d)return;const t=i.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!t)return;const v=window.matchMedia("(prefers-reduced-motion: reduce)").matches,y=(l,j)=>{const A=t.createShader(l);return t.shaderSource(A,j),t.compileShader(A),t.getShaderParameter(A,t.COMPILE_STATUS)||console.warn("Clouds:",t.getShaderInfoLog(A)),A},o=t.createProgram(),u=y(t.VERTEX_SHADER,D),b=y(t.FRAGMENT_SHADER,V);if(t.attachShader(o,u),t.attachShader(o,b),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return;t.useProgram(o);const r=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,r),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW);const E=t.getAttribLocation(o,"a_position");t.enableVertexAttribArray(E),t.vertexAttribPointer(E,2,t.FLOAT,!1,0,0);const k=t.getUniformLocation(o,"u_res"),N=t.getUniformLocation(o,"u_t");t.uniform1f(t.getUniformLocation(o,"u_paint"),n==="painterly"?1:0);let f=!1;const _=()=>{const l=Math.max(1,Math.round(d.clientWidth*q)),j=Math.max(1,Math.round(d.clientHeight*q));f&&l===i.width&&j===i.height||(f=!0,i.width=l,i.height=j,t.viewport(0,0,l,j),t.uniform2f(k,l,j))},T=performance.now()-6e4;let w=!0;const C=l=>{t.uniform1f(N,(l-T)/1e3%7200),t.drawArrays(t.TRIANGLES,0,6),w&&(w=!1,requestAnimationFrame(()=>m(!0)))};let p=0,a=0;const s=l=>{p=requestAnimationFrame(s),!(document.hidden||l-a<$-4)&&(a=l,C(l))},g=new ResizeObserver(()=>{_(),v&&C(performance.now())});return g.observe(d),_(),v?C(performance.now()):p=requestAnimationFrame(s),()=>{cancelAnimationFrame(p),g.disconnect(),t.deleteProgram(o),t.deleteShader(u),t.deleteShader(b),t.deleteBuffer(r)}},[n]),e.jsx("canvas",{ref:h,className:`clouds ${x}`,"data-on":S||void 0,"aria-hidden":"true"})}function Y(n){return n&&n.startsWith("/")&&!n.startsWith("//")&&!n.includes("\\")?n:"/library"}const K=()=>e.jsxs("svg",{viewBox:"0 0 48 48",width:"20",height:"20","aria-hidden":"true",focusable:"false",children:[e.jsx("path",{fill:"#FFC107",d:"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"}),e.jsx("path",{fill:"#FF3D00",d:"m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"}),e.jsx("path",{fill:"#4CAF50",d:"M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"}),e.jsx("path",{fill:"#1976D2",d:"M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"})]});function te(){const[n]=U(),x=G(),h=Y(n.get("next")),S=P(a=>a.me),[m,i]=c.useState(()=>I()?"too-young":"email"),[d,t]=c.useState(""),[v,y]=c.useState(""),[o,u]=c.useState(!1),[b,r]=c.useState(""),[E,k]=c.useState(!1),N=c.useRef(null);c.useEffect(()=>{M&&F("/api/catalog").then(a=>{var s;return k(!!((s=a.signIn)!=null&&s.google))}).catch(()=>{})},[]),c.useEffect(()=>{!S||m==="too-young"||(S.user.ageBand?x(h,{replace:!0}):i("age"))},[S,h,x,m]);const f=a=>{if(a instanceof R&&a.code==="too_young")return i("too-young");r(a instanceof R?X(a):"Something went wrong.")};async function _(a){a==null||a.preventDefault();const s=d.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s))return r("That email does not look right.");if(!M)return r("Sign-in opens soon.");u(!0),r("");try{await F("/api/auth/email-otp/send-verification-otp",{method:"POST",json:{email:s,type:"sign-in"}}),y(""),i("code"),requestAnimationFrame(()=>{var g;return(g=N.current)==null?void 0:g.focus()})}catch(g){f(g)}finally{u(!1)}}async function T(a){u(!0),r("");try{await F("/api/auth/sign-in/email-otp",{method:"POST",json:{email:d.trim(),otp:a}});const s=await B();s&&!s.user.ageBand?i("age"):(await O().catch(()=>{}),x(h,{replace:!0}))}catch(s){y(""),s instanceof R&&s.status!==429&&s.code!=="too_young"?r("That code is not right."):f(s)}finally{u(!1)}}async function w(a){u(!0),r("");try{await F("/api/age",{method:"POST",json:{band:a}}),await B(),await O().catch(()=>{}),x(h,{replace:!0})}catch(s){s instanceof R&&s.code==="too_young"?(P.setState({me:null,books:{},order:[]}),i("too-young")):f(s)}finally{u(!1)}}async function C(){try{const a=await F("/api/auth/sign-in/social",{method:"POST",json:{provider:"google",callbackURL:`${window.location.origin}${"/".replace(/\/$/,"")}/signin?next=${encodeURIComponent(h)}`}});a.url&&window.location.assign(a.url)}catch(a){f(a)}}const p=b&&e.jsx("p",{className:"sx-error",role:"alert",children:b});return e.jsxs("main",{id:"main",className:"sx","aria-busy":o,children:[e.jsx("div",{className:"sx-art",children:e.jsx(W,{})}),e.jsx(L,{to:"/",className:"sx-back","aria-label":"Back to Novinity",children:e.jsx(z,{"aria-hidden":"true"})}),e.jsxs("div",{className:"sx-side",children:[e.jsx(L,{to:"/",className:"sx-logo","aria-label":"Novinity home",children:e.jsx(H,{decorative:!0})}),m==="email"?e.jsxs("section",{className:"sx-form",children:[e.jsx("h1",{className:"sr-only",children:"Sign in to Novinity"}),e.jsxs("form",{onSubmit:_,noValidate:!0,children:[e.jsx("label",{htmlFor:"sx-email",className:"sr-only",children:"Email address"}),e.jsx("input",{id:"sx-email",className:"sx-input",type:"email",inputMode:"email",autoComplete:"email",autoFocus:!0,placeholder:"Email",value:d,maxLength:200,onChange:a=>{t(a.target.value),b&&r("")}}),p,e.jsx("button",{type:"submit",className:"sx-btn",disabled:o||!d.trim(),children:o?"Sending…":"Send code"})]}),E&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"sx-or",role:"separator",children:e.jsx("span",{children:"or"})}),e.jsxs("button",{type:"button",className:"sx-alt",onClick:C,children:[e.jsx(K,{}),"Continue with Google"]})]})]},"email"):m==="code"?e.jsxs("section",{className:"sx-form",children:[e.jsx("h1",{className:"sx-h",children:"Enter the code we sent"}),e.jsx("label",{htmlFor:"sx-code",className:"sx-label",children:"Six-digit code"}),e.jsxs("div",{className:"sx-code",onClick:()=>{var a;return(a=N.current)==null?void 0:a.focus()},children:[e.jsx("input",{ref:N,id:"sx-code",className:"sx-code-input",inputMode:"numeric",autoComplete:"one-time-code",pattern:"[0-9]*",maxLength:6,value:v,disabled:o,onChange:a=>{const s=a.target.value.replace(/\D/g,"").slice(0,6);y(s),r(""),s.length===6&&T(s)}}),Array.from({length:6},(a,s)=>e.jsx("span",{className:"sx-cell tnum","data-on":s===Math.min(v.length,5)||void 0,"aria-hidden":"true",children:v[s]??""},s))]}),p,e.jsxs("div",{className:"sx-row",children:[e.jsx("button",{type:"button",className:"sx-link",onClick:()=>_(),disabled:o,children:"Send again"}),e.jsx("button",{type:"button",className:"sx-link",onClick:()=>{i("email"),r("")},children:"Use another email"})]})]},"code"):m==="age"?e.jsxs("section",{className:"sx-form",children:[e.jsx("h1",{className:"sx-h",children:"How old are you?"}),e.jsxs("div",{className:"sx-ages",children:[e.jsx("button",{type:"button",className:"sx-alt",disabled:o,onClick:()=>w("under13"),children:"Under 13"}),e.jsx("button",{type:"button",className:"sx-alt",disabled:o,onClick:()=>w("13-17"),children:"13 to 17"}),e.jsx("button",{type:"button",className:"sx-alt",disabled:o,onClick:()=>w("18+"),children:"18 or older"})]}),p]},"age"):e.jsx("section",{className:"sx-form",children:e.jsx("h1",{className:"sx-h",children:"Novinity is for readers 13 and up."})},"young")]})]})}function X(n){return n.status===429?"Too many tries. Wait a minute and try again.":n.status===0?n.message:n.code==="bad_origin"?"Open Novinity in its own tab and try again.":n.message||"Something went wrong."}export{te as SignIn};
