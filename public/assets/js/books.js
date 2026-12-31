/* Shop: the turning 3D books and "look inside". Data: #bx-data, written by src/pages/bookshow.mjs. No dependencies. */
(function(){"use strict";
const box=document.querySelector('[data-bx]');if(!box)return;
const $=i=>document.getElementById('bx-'+i),{books:B,ui}=JSON.parse($('data').textContent);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,big=$('big'),N=B.length;let cur=0,show=!calm,last=Date.now(),busy=0;
// Covers: b.px is set only when a picture has arrived completely and is decoded; until then a book is never shown in 3D.
// Order: first book, then a small version of every cover, then the sharp versions.
B.forEach(b=>{b.src=`/assets/img/books/${b.img}-1200.webp`;b.small=`/assets/img/books/${b.img}-600.webp`});
const got={};
function load(b,url){return got[url]||(got[url]=new Promise((ok,no)=>{const im=new Image();im.onload=()=>(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(()=>{if(!b.px||im.naturalWidth>b.px.naturalWidth)b.px=im;ok()});im.onerror=()=>{delete got[url];no()};im.src=url}))}
async function all(){for(const k of ['small','src'])for(const b of B)try{await load(b,b[k])}catch(e){}}
load(B[0],B[0].small).catch(()=>{});if(document.readyState==='complete')all();else addEventListener('load',all);
function fill(){const b=B[cur];big.style.setProperty('--r',b.r);const im=big.querySelector('img');im.src=b.px?b.px.src:b.small;im.alt=b.t;big.querySelector('b').textContent=b.t;
 $('title').textContent=b.t;$('title').lang=b.l;$('meta').textContent=b.m;$('desc').innerHTML=(b.b?`<b>${b.b}</b> `:'')+b.d;$('buy').href=b.u;$('count').textContent=cur+1+' / '+N}
const words=()=>['title','meta','desc'].forEach((x,i)=>{const e=$(x);e.classList.remove('say');void e.offsetWidth;e.style.animationDelay=i*70+'ms';e.classList.add('say')});
// Each book is a solid 3D object (WebGL). It is presented for about 9 seconds: cover, spine, cover, page edges, cover.
// The change takes 1 second: the old book turns away to one side while the next one turns in from the other, as on a turntable.
// Without WebGL the plain CSS book is shown and changes directly.
const SHOW=9000,CHANGE=1000,cv=$('gl');
const gl=calm?null:cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
const VS=`#version 300 es
precision highp float;
uniform float r,th,pitch,w,W,H;uniform vec2 at;
in vec3 P,N;out vec2 uv;out vec3 n,loc,wn;
vec3 rot(vec3 p){float c=cos(th),s=sin(th);p=vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);c=cos(pitch);s=sin(pitch);return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
void main(){vec3 p=rot(P*vec3(1.,r,.13))+vec3(at.x,0.,at.y);wn=rot(N);uv=P.xy+.5;n=N;loc=P;
 float d=5.-p.z;gl_Position=vec4(p.x*10.*w/W,p.y*10.*w/H,-p.z/6.*d,d);}`;
const FS=`#version 300 es
precision highp float;uniform sampler2D A,S;uniform float th,fade;in vec2 uv;in vec3 n,loc,wn;out vec4 o;
void main(){vec3 N=normalize(wn),c;bool front=n.z>.5;
 if(front)c=texture(A,vec2(uv.x,1.-uv.y)).rgb;
 else if(n.z<-.5)c=vec3(.03,.05,.012);
 else if(n.x<-.5)c=texture(S,vec2(loc.z+.5,1.-uv.y)).rgb;
 else{float q=loc.z*62.,f=fwidth(q);c=vec3(1.22,1.2,1.08)*(.87+.13*sin(q)*clamp(2.2-f,0.,1.));c*=.72+.28*smoothstep(.47,.3,abs(loc.z));if(abs(loc.z)>.465)c=vec3(.03,.05,.012);}
 float li=.46+.6*max(dot(N,normalize(vec3(.25,.4,.9))),0.);c*=li;
 // rim of green light from the left, white light from the right
 c+=vec3(.5,.8,0.)*.13*max(dot(N,normalize(vec3(-1.,.1,.35))),0.);
 // the gloss moves over the cover as the book turns
 if(front){float b=uv.x+uv.y*.35-(.72+th*1.5);c+=vec3(.95,1.,.86)*(.1*exp(-b*b*40.)+.022*exp(-b*b*6.));}
 o=vec4(c*fade,fade);}`;
let G=null;
function setup(){const p=gl.createProgram();for(const [y,x] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(y);gl.shaderSource(h,x);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
 gl.bindAttribLocation(p,0,'P');gl.bindAttribLocation(p,1,'N');gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}
 const F=[[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]]],v=[];
 for(const [n,a,b] of F)for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])v.push(...[0,1,2].map(k=>(n[k]+a[k]*i+b[k]*j)/2),...n);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);for(const i of [0,1]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}
 gl.useProgram(p);gl.uniform1i(u.A,0);gl.uniform1i(u.S,1);gl.enable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 G={u,an:gl.getExtension('EXT_texture_filter_anisotropic')}}
function tex(c){const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);if(G.an)gl.texParameterf(gl.TEXTURE_2D,G.an.TEXTURE_MAX_ANISOTROPY_EXT,8);return x}
// cover and spine of a book as textures, made once
function skin(b){if(!b.px||(b.tx&&(b.from===b.px||busy)))return b.tx;const c=document.createElement('canvas');c.width=760;c.height=Math.round(760*b.r);c.getContext('2d',{willReadFrequently:true}).drawImage(b.px,0,0,c.width,c.height);b.from=b.px;if(b.tx){gl.deleteTexture(b.tx[0]);b.tx[0]=tex(c);return b.tx}
 const z=document.createElement('canvas');z.width=128;z.height=Math.round(984*b.r);const q=z.getContext('2d',{willReadFrequently:true}),l=q.createLinearGradient(0,0,128,0);l.addColorStop(0,'#0a1503');l.addColorStop(.55,'#1c3008');l.addColorStop(1,'#0d1804');q.fillStyle=l;q.fillRect(0,0,128,z.height);
 q.fillStyle='#b7ff00';q.fillRect(0,34,128,5);q.fillRect(0,z.height-39,128,5);q.translate(64,z.height/2);q.rotate(Math.PI/2);q.textAlign='center';q.textBaseline='middle';let f=66;do q.font='500 '+f+'px Sora,sans-serif';while(q.measureText(b.t).width>z.height*.84&&--f>20);q.fillText(b.t,0,4);
 return b.tx=[tex(c),tex(z)]}
// angle of the book over its 9 seconds: [time 0..1, angle]; positive shows the spine, negative the page edges
const KEY=[[0,.2],[.17,.16],[.38,1.02],[.46,1.02],[.72,-.86],[.79,-.86],[1,.2]];
const soft=k=>k*k*k*(k*(k*6-15)+10),io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
function pose(ms){const t=ms/SHOW%1;let i=0;while(t>KEY[i+1][0])i++;const [a,x]=KEY[i],[b,y]=KEY[i+1];return x+(y-x)*soft((t-a)/(b-a))+.018*Math.sin(ms/700)*Math.min(1,ms/900)}
let born=0,old=0,oldA=0,dir=1,said=1;
function draw(n){const st=$('stage'),W=st.clientWidth+40,H=st.clientHeight*1.12,q=Math.min(devicePixelRatio||1,2.5),w=Math.min(st.clientWidth*.64,st.clientHeight*.56,380),u=G.u;
 if(cv.width!==Math.round(W*q)||cv.height!==Math.round(H*q)){cv.width=Math.round(W*q);cv.height=Math.round(H*q);cv.style.width=W+'px';cv.style.height=H+'px'}
 if(!skin(B[cur]))return false;if(!born)born=n;
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(u.w,w);gl.uniform1f(u.W,W);gl.uniform1f(u.H,H);
 const one=(b,a,x,z,f)=>{const k=skin(b);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,k[0]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,k[1]);gl.uniform1f(u.r,b.r);gl.uniform1f(u.th,a);gl.uniform1f(u.pitch,.05+.05*Math.abs(Math.sin(a)));gl.uniform2f(u.at,x,z);gl.uniform1f(u.fade,f);gl.drawArrays(gl.TRIANGLES,0,36)};
 const ms=Math.max(0,n-born),far=W/2/w+.75;
 if(busy){const t=Math.min(1,ms/CHANGE),e=io(t),y=1-e,fo=f=>Math.min(1,Math.max(0,f));
  if(e<1)one(B[old],oldA-dir*1.15*e,-dir*far*e,-1.1*e,fo(2.1-2.1*e));one(B[cur],pose(ms)+dir*1.15*y,dir*far*y,-1.1*y,fo(2.1*e));
  if(!said&&t>.4){said=1;fill();words()}if(t===1){busy=0;last=Date.now()}}
 else one(B[cur],pose(ms),0,0,1);
 return true}
function loop(n){if(!G)return;requestAnimationFrame(loop);if(document.hidden||$('dlg').open||$('stage').getBoundingClientRect().bottom<0)return;if(draw(n))$('stage').parentNode.classList.add('gl')}
if(gl){try{setup();document.fonts.load('500 40px Sora').finally(()=>{requestAnimationFrame(loop);setInterval(()=>{if(G&&!busy){const b=B.find(x=>x.px&&x.from!==x.px);if(b)skin(b)}},250)});cv.addEventListener('webglcontextlost',()=>{G=null;busy=0;fill();$('stage').parentNode.classList.remove('gl');cv.hidden=true})}catch(e){console.error(e);G=null}}
let want=-1;
function to(i,d=1){if(busy)return;const x=(i+N)%N,b=B[x];last=Date.now();
 if(!G){cur=x;return fill()}
 if(!skin(b)){want=x;load(b,b.small).then(()=>{if(want===x)to(x,d)},()=>{});return} // the cover is still on its way: change as soon as it is complete
 want=-1;const n=performance.now();if(!skin(B[cur])){cur=x;born=n;fill();return words()}
 old=cur;oldA=pose(Math.max(0,n-born));cur=x;dir=d;born=n;said=0;busy=1}
const hold=v=>{show=v;$('hold').textContent=v?'❚❚':'▶';$('hold').setAttribute('aria-label',v?ui.stop:ui.start)};
setInterval(()=>{if(show&&!document.hidden&&!$('dlg').open&&Date.now()-last>SHOW-CHANGE+100&&$('stage').getBoundingClientRect().bottom>0)to(cur+1)},300);
$('prev').onclick=()=>{hold(false);to(cur-1,-1)};$('next').onclick=()=>{hold(false);to(cur+1)};$('hold').onclick=()=>hold(!show);
let tx=null,ts=0;$('stage').addEventListener('pointerdown',e=>{tx=e.clientX;ts=0});$('stage').addEventListener('pointerup',e=>{const d=e.clientX-tx;if(Math.abs(d)>35){ts=1;hold(false);to(cur+(d<0?1:-1),d<0?1:-1)}});
$('stage').onclick=()=>ts||look(B[cur].k);
document.addEventListener('click',e=>{const t=e.target.closest('.bx-cv');if(t)look(t.dataset.k)});fill();hold(show);

// look inside
let pg=0,n=0;
function leaf(){[...$('open').children].forEach((l,i)=>{l.classList.toggle('t',i<pg);l.style.zIndex=i<pg?i:50-i;l.inert=i!==pg});$('open').style.translate=pg&&innerWidth>900?'25% 0':'';$('pc').textContent=pg?ui.page.replace('{a}',pg).replace('{b}',n-1):ui.tap;$('pp').disabled=!pg;$('pn').disabled=pg===n-1}
function look(k){const b=B.find(x=>x.k===k),x=b;$('dbuy').href=b.u;pg=0;n=x.p.length+1;$('dt').textContent=b.t;const bak='<div class="bak"></div>';
 $('open').innerHTML=`<div class="leaf"><img src="${b.src}" alt="${b.t}">${bak}</div>`+x.p.map(p=>`<div class="leaf"><div class="pg" lang="${x.own?document.documentElement.lang:b.l}"><h4>${p[0]}</h4><ul class="${p[1]?'n':x.own?'o':''}">${p[2].map(y=>`<li>${y}</li>`).join('')}</ul><small>${x.foot}</small></div>${bak}</div>`).join('')+``;
 leaf();$('dlg').showModal();fit()}
// shrinks the type until every page fits, whatever text size the phone uses
function fit(){document.querySelectorAll('.pg').forEach(e=>{e.style.fontSize='';let f=parseFloat(getComputedStyle(e).fontSize);while(e.scrollHeight>e.clientHeight&&f>6){f-=.5;e.style.fontSize=f+'px'}})}
addEventListener('resize',()=>$('dlg').open&&fit());
const flip=d=>{pg=Math.max(0,Math.min(n-1,pg+d));leaf()};
$('pp').onclick=()=>flip(-1);$('pn').onclick=()=>flip(1);$('close').onclick=()=>$('dlg').close();$('look').onclick=()=>look(B[cur].k);
let sx=null,sw=false;$('desk').addEventListener('pointerdown',e=>{sx=e.clientX;sw=false});
$('desk').addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>40){sw=true;flip(d<0?1:-1)}});
$('desk').addEventListener('click',e=>{if(sw||e.target.closest('a')||!e.target.closest('.leaf'))return;const r=$('open').getBoundingClientRect();flip(pg&&e.clientX<r.left+r.width*.3?-1:1)});
$('dlg').addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d)flip(d)});
})();
