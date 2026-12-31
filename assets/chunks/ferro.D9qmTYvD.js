import{c5 as tt,bT as et,bU as at}from"./theme.BlAqGrgu.js";import"./framework.Cpchblui.js";const ot="attribute vec2 aPos; varying vec2 vUv; void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }",rt=`#extension GL_OES_standard_derivatives : enable
precision highp float;
varying vec2 vUv;
uniform sampler2D uField;
uniform sampler2D uSlope;
uniform vec2 uRes;
uniform float uSlopeScale;
uniform vec3 uA[32];
uniform vec3 uB[32];
void add(vec2 p, vec3 d, inout float f, inout vec2 g) {
  if (d.z > 0.0) {
    vec2 q = p - d.xy;
    float dd = dot(q, q) + 1.0;
    float k = d.z * d.z / dd;
    f += k;
    g += -2.0 * k * q / dd;
  }
}
float shade(float f, vec2 g, float base, out float mask) {
  float w = clamp(fwidth(f), 0.0001, 0.35);
  mask = smoothstep(1.0 - w, 1.0 + w, f);
  float k = exp(-max(f - 1.0, 0.0) * 2.5);
  vec3 n = normalize(vec3(-g * 2.5 * k * 18.0, 1.0));
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  float spec = pow(max(dot(r, normalize(vec3(-0.5, 0.6, 0.62))), 0.0), 34.0);
  float soft = smoothstep(0.55, 0.9, dot(r, normalize(vec3(0.2, 0.8, 0.55))));
  float rim = pow(1.0 - n.z, 2.0);
  return base + spec * 0.95 + soft * 0.18 + rim * 0.22;
}
void main() {
  vec2 p = vUv * uRes;
  vec4 F = texture2D(uField, vUv);
  vec4 S = texture2D(uSlope, vUv);
  float fa = F.r * 2.0;
  float fb = F.g * 2.0;
  vec2 ga = (S.rg * 2.0 - 1.0) / uSlopeScale;
  vec2 gb = (S.ba * 2.0 - 1.0) / uSlopeScale;
  for (int i = 0; i < 32; i++) {
    add(p, uA[i], fa, ga);
    add(p, uB[i], fb, gb);
  }
  float shadow = smoothstep(0.5, 1.0, texture2D(uField, vUv + vec2(-10.0, 16.0) / uRes).r * 2.0) * 0.06;
  float ma;
  float mb;
  float ca = shade(fa, ga, 0.035, ma);
  float cb = shade(fb, gb, 0.42, mb);
  float alpha = max(max(ma, mb), shadow);
  vec3 c = mix(vec3(0.0), vec3(clamp(ca, 0.0, 1.0)), ma);
  c = mix(c, vec3(clamp(cb, 0.0, 1.0)), mb);
  float liquid = max(ma, mb);
  float edge = smoothstep(0.0, 90.0, p.y);
  gl_FragColor = vec4(c * liquid, alpha) * edge;
}`;function Q(p,i,t,d){const F=m=>{const U=new Float32Array(m.length),L=new Float32Array(m.length);for(let s=0;s<t;s++){let M=0;for(let l=-d;l<=d;l++)M+=m[s*i+Math.min(i-1,Math.max(0,l))]??0;for(let l=0;l<i;l++)U[s*i+l]=M/(2*d+1),M+=(m[s*i+Math.min(i-1,l+d+1)]??0)-(m[s*i+Math.max(0,l-d)]??0)}for(let s=0;s<i;s++){let M=0;for(let l=-d;l<=d;l++)M+=U[Math.min(t-1,Math.max(0,l))*i+s]??0;for(let l=0;l<t;l++)L[l*i+s]=M/(2*d+1),M+=(U[Math.min(t-1,l+d+1)*i+s]??0)-(U[Math.max(0,l-d)*i+s]??0)}return L};return F(F(F(p)))}const st=(p,i)=>{const t=p.getContext("webgl",{antialias:!1,premultipliedAlpha:!0});if(!(t!=null&&t.getExtension("OES_standard_derivatives")))return null;const d=(e,a)=>{const n=t.createShader(e);if(!n)throw new Error("shader");if(t.shaderSource(n,a),t.compileShader(n),!t.getShaderParameter(n,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(n)??"shader");return n},F=()=>{var e;return(e=t.getExtension("WEBGL_lose_context"))==null?void 0:e.loseContext()},m=t.createProgram();if(!m)return null;try{if(t.attachShader(m,d(t.VERTEX_SHADER,ot)),t.attachShader(m,d(t.FRAGMENT_SHADER,rt)),t.linkProgram(m),!t.getProgramParameter(m,t.LINK_STATUS))throw new Error("link")}catch{return F(),null}const U=e=>{e.preventDefault(),i.lost()};p.addEventListener("webglcontextlost",U),t.useProgram(m),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);const L=t.getAttribLocation(m,"aPos");t.enableVertexAttribArray(L),t.vertexAttribPointer(L,2,t.FLOAT,!1,0,0);const s=e=>t.getUniformLocation(m,e),M=[t.createTexture(),t.createTexture()];t.uniform1i(s("uField"),0),t.uniform1i(s("uSlope"),1);const l=8;t.uniform1f(s("uSlopeScale"),l);let B=i.width,D=i.height,g=i.mark,b=i.word,X=[],N=[],O=17;const W=(e,a,n,o)=>{t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,M[e]??null),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,a,n,0,t.RGBA,t.UNSIGNED_BYTE,o),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)},H=()=>{p.width=Math.round(B),p.height=Math.round(D);const e=Math.max(2,Math.round(B/2)),a=Math.max(2,Math.round(D/2)),n=tt(g),o=new Path2D(et),A=new Path2D(at),k=r=>{const c=document.createElement("canvas");c.width=e,c.height=a;const u=c.getContext("2d"),h=new Float32Array(e*a);if(!u)return h;u.setTransform(n.scale/2,0,0,n.scale/2,n.x/2,n.y/2),u.fillStyle="#fff",u.strokeStyle="#fff",r(u);const x=u.getImageData(0,0,e,a).data;for(let S=0;S<h.length;S++)h[S]=(x[S*4+3]??0)/255;return h},I=Math.max(2,Math.round(n.scale*.9)),E=Q(k(r=>{r.fill(o),r.globalCompositeOperation="destination-out",r.lineWidth=12,r.lineJoin="round",r.stroke(A),r.fill(A),r.globalCompositeOperation="source-over",r.setTransform(.5,0,0,.5,0,0),r.textAlign="center",r.textBaseline="middle",r.font=`800 ${Math.min(b.height*.82,b.width/4.1)}px Inter, ui-sans-serif, system-ui, sans-serif`,r.fillText("Shapeon",b.x+b.width/2,b.y+b.height/2)}),e,a,I),R=Q(k(r=>r.fill(A)),e,a,I),P=new Uint8Array(e*a*4),y=new Uint8Array(e*a*4),_=r=>Math.round((Math.max(-1,Math.min(1,r*l))*.5+.5)*255);for(let r=0;r<a;r++)for(let c=0;c<e;c++){const u=r*e+c,h=((a-1-r)*e+c)*4,x=r*e+Math.max(0,c-1),S=r*e+Math.min(e-1,c+1),C=Math.max(0,r-1)*e+c,G=Math.min(a-1,r+1)*e+c,q=E[u]??0,j=R[u]??0;P[h]=Math.round(q*255),P[h+1]=Math.round(j*255),P[h+3]=255;const f=(v,Z)=>v[Z]??0;y[h]=_((f(E,S)-f(E,x))/2),y[h+1]=_(-(f(E,G)-f(E,C))/2),y[h+2]=_((f(R,S)-f(R,x))/2),y[h+3]=_(-(f(R,G)-f(R,C))/2)}W(0,e,a,P),W(1,e,a,y),t.uniform2f(s("uRes"),B,D);const $=Math.max(6,Math.round(n.scale*2)),z=(r,c,u,h=$)=>{const x=[],S=Math.max(2,Math.round(c.x/2)),C=Math.max(2,Math.round(c.y/2)),G=Math.min(e,Math.round((c.x+c.width)/2)),q=Math.min(a,Math.round((c.y+c.height)/2));for(let f=C;f<q;f+=h)for(let v=S;v<G;v+=h)(r[f*e+v]??0)>.97&&x.push([v*2,f*2]);return(x.length<=u?x:Array.from({length:u},(f,v)=>x[Math.floor(v*x.length/u)]??x[0])).filter(f=>f!==void 0).map(([f,v])=>({hx:f,hy:v,x:f,y:v,vx:0,vy:0}))};X=[...z(E,g,12),...z(E,b,18,Math.max(4,Math.round($/2)))],N=z(R,g,24),O=Math.max(8,n.scale*4.9)};H();let T=null;const w={x:g.x+g.width/2,y:g.y+g.height/2,r:0},K=new Float32Array(96),V=new Float32Array(96),Y=(e,a)=>{const n=Math.max(g.width,g.height)*1.6;for(const o of e){const A=Math.hypot(o.hx-o.x,o.hy-o.y),k=.025+Math.min(.14,A/1400);let I=(o.hx-o.x)*k,E=(o.hy-o.y)*k;if(T){const R=T.x-o.x,P=T.y-o.y,y=Math.hypot(R,P)||1;if(y<n){const _=1-y/n;I+=R/y*_*_*a,E+=P/y*_*_*a}}o.vx=(o.vx+I)*.86,o.vy=(o.vy+E)*.86,o.x+=o.vx,o.y+=o.vy}},J=(e,a,n)=>{a.fill(0);for(let o=0;o<e.length;o++){const A=e[o];A&&(a[o*3]=A.x,a[o*3+1]=D-A.y,a[o*3+2]=O)}n&&(a[93]=n.x,a[94]=D-n.y,a[95]=n.r)};return{resize(e){B=e.width,D=e.height,g=e.mark,b=e.word,H()},scroll(){},move(e,a){i.still||(T={x:e,y:a})},leave(){T=null},frame(){i.still||(Y(X,14),Y(N,10),T&&(w.x+=(T.x-w.x)*.2,w.y+=(T.y-w.y)*.2),w.r+=((T?O*1.4:0)-w.r)*.12),J(X,K,w.r>.5?w:null),J(N,V,null),t.viewport(0,0,p.width,p.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.uniform3fv(s("uA"),K),t.uniform3fv(s("uB"),V),t.drawArrays(t.TRIANGLE_STRIP,0,4)},destroy(){p.removeEventListener("webglcontextlost",U),F()}}};export{st as start};
