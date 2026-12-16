// An eroded cinder cone. The cone, its rim, the ash column and its glow use
// the same slow parallax transform as the far ridges. Their reflections are
// visible on the paint and glass, including when the camera is inside a car.
import * as T from 'three'
import {common,shader,U,vec,mesh,random,ease,mix,clamp} from './lights.mjs'
import {noise} from './heights.mjs'
const {cos,sin,PI,min,max,exp,abs,floor}=Math
const falloff=`
 uniform vec3 focusP,peak;
 vec3 landmark(vec3 pos){return peak+pos+focusP*vec3(.964,.25,.964);}
`
const coneVS=falloff+`
 varying vec3 p,n,local;
 varying vec2 detail;
 void main(){
  local=position;
  detail=uv;
  p=landmark(position);
  n=normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`
const coneFS=common+`
 varying vec3 p,n,local;
 varying vec2 detail;
 uniform sampler2D basalt;
 void main(){
  vec3 norm=normalize(n);
  if(dot(cameraPosition-p,norm)<0.)norm=-norm;
  vec3 tex=texture2D(basalt,(local.xz*.87+local.y*.35)*.0196).rgb;
  vec2 q=vec2(detail.x*6.,1.-detail.y);
  float ribs=texture2D(basalt,q*vec2(4.,2.2)).r;
  norm=normalize(norm+vec3(tex.y-.5,ribs-.5,tex.z-.5)*.81);
  float soot=.039+.118*tex.r+.061*ribs;
  vec3 c=vec3(.59,.43,.48)*soot*diffuseLight(norm,1.);
  float t=lightClock*.065;
  float wander=valueNoise(vec2(q.x*31.,q.y*24.))-.5;
  float edge=valueNoise(vec2(q.x*9.,q.y*4.))-.5;
  float lane=q.x*2.7+edge*.17+wander*.049+.023*(ribs-.5);
  float delta=abs(fract(lane)-.5);
  float seed=rng(vec2(1.,floor(lane)));
  float threshold=seed*.61+.076+edge*.068;
  float run=smoothstep(threshold,threshold+.097,q.y);
  float inner=1.-smoothstep(.006,.041,delta);
  float halo=exp(-delta*9.3);
  float current=.47+.79*valueNoise(vec2(q.x*122.,q.y*43.+t*2.3));
  vec3 flow=vec3(3.21,.248,.013)*inner*current+vec3(.74,.079,.014)*halo;
  c+=run*flow;
  c+=vec3(4.29,.57,.047)*smoothstep(.958,.998,q.y+tex.r*.026)*current;
  float fog=.21+.44*(1.-smoothstep(.09,.83,q.y));
  c=mix(c,haze*vec3(.61,.7,.84),fog);
  c+=sunlight*pow(SAT(dot(normalize(p-cameraPosition),sun)),19.)*.056;
  gl_FragColor=vec4(c,1.);
 }
`
const smokeVS=falloff+`
 varying vec2 tc;
 void main(){
  tc=uv;
  vec3 center=landmark(vec3(0.));
  vec3 across=normalize(cross(vec3(0.,1.,0.),cameraPosition-center));
  vec3 p=center+across*(uv.x-.5)*760.+vec3(0.,uv.y*486.-69.,0.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`
const smokeFS=common+`
 varying vec2 tc;
 float turbulence(vec2 p){
  mat2 r=mat2(.93,.306,-.306,.93);
  float cloud=valueNoise(p)*.49;
  p=r*p*1.98;
  cloud+=valueNoise(p)*.27;
  p=r*p*2.08;
  cloud+=valueNoise(p)*.145;
  p=r*p*2.08;
  cloud+=valueNoise(p)*.083;
  cloud+=valueNoise(r*p*2.04)*.044;
  return cloud;
 }
 void main(){
  vec2 q=vec2((tc.x-.5)*1.56,tc.y-.142);
  float t=lightClock*.142;
  float x=q.x-.451*q.y*abs(q.y);
  vec2 p=vec2(x,q.y);
  float h=max(q.y,0.);
  float r=.095+h*.327;
  vec2 st=p*6.-vec2(0.,t);
  float wind=turbulence(st*.92+vec2(-.085*t,2.1));
  float v=turbulence(st*1.79+vec2(wind*.82,-.63*t));
  float mask=1.-abs(x+(.53-wind)*r*.77)/r;
  float fog=smoothstep(.0,.54,mask+(v-.536)*1.71+wind*.22);
  fog*=smoothstep(-.081,.015,q.y)*(1.-smoothstep(.42,.85,h));
  float glimmer=exp(-length(q*vec2(5.,6.1))*2.68);
  float rise=exp(-h*12.);
  vec3 smoke=mix(vec3(.091,.062,.086),vec3(.388,.243,.189),SAT(v+.16-x*.95));
  smoke*=.74+.68*wind;
  smoke+=vec3(.76,.083,.012)*rise*(.42+.7*v);
  smoke=mix(smoke,haze,.17+.29*h);
  float backlight=pow(SAT(dot(sun,normalize(vec3(-.2,.3,-1.)))),13.);
  smoke+=vec3(.223,.092,.031)*backlight*wind;
  float ash=fog*.91;
  float emit=glimmer*(.78+v*.49);
  float fade=(1.-smoothstep(.36,.5,abs(tc.x-.5)))*smoothstep(.0,.04,tc.y);
  vec3 lit=smoke*ash+vec3(2.07,.226,.018)*emit;
  gl_FragColor=vec4(lit/max(.001,ash+emit),min(1.,ash+emit)*fade);
 }`
export function caldera(t,L,scene,maps){
 const a=[-.224,.124,-.313][t.level],d=965,H=255
 const anchor=vec(sin(a)*d,H,-cos(a)*d)
 const uniforms={peak:U(anchor),basalt:U(maps.cliff)}
 const P=[],TEX=[],idx=[]
 const n=259,m=42
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const u=i/n,v=j/m,angle=u*2*PI
  const ca=cos(angle),sa=sin(angle)
  const column=noise(ca*5.4,sa*5.4)
  const jitter=noise(ca*24+v*1.29,sa*24-v*1.64)
  const rock=noise(ca*31+v*19,sa*23-v*13)
  const width=49+v*425+(jitter-.54)*33*v+v*76*(column-.49)
  const h=-H*(v**.829)-126*(v**3)+(rock-.5)*(6+v*15)+(jitter-.5)*(10+v*35)+(column-.5)*(6+v*29)
  P.push(sa*width,h,ca*width)
  TEX.push(u,v)
  if(i&&j){const k=j*(n+1)+i;idx.push(k-n-2,k-n-1,k,k-n-2,k,k-1)}
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(P,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(TEX,2))
 geo.setIndex(idx);geo.computeVertexNormals()
 const mountain=mesh(scene,geo,shader(L,coneVS,coneFS,uniforms),false,true)
 mountain.frustumCulled=false;mountain.renderOrder=2
 const smoke=mesh(scene,new T.PlaneGeometry(1,1),shader(L,smokeVS,smokeFS,uniforms,{transparent:true,depthWrite:false,forceSinglePass:true}),false,true)
 smoke.renderOrder=-2;smoke.frustumCulled=false
}
