// Driver-only fittings. All templates use millimetres in the hub or body
// frame and become two static meshes. The light bar samples the actual motor.
import * as T from 'three'
import {mesh,shader,U,common} from './lights.mjs'
const {cos,sin,PI,sqrt}=Math
const vs=`
 attribute vec2 finish;
 varying vec3 p,n,mm;
 varying vec2 trim;
 void main(){
  mm=position*1000.;
  p=(modelMatrix*vec4(position,1.)).xyz;
  n=mat3(modelMatrix)*normal;
  trim=finish;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`
const fs=common+`
 varying vec3 p,n,mm;
 varying vec2 trim;
 uniform vec3 paint;
 uniform float motor,charge;
 void main(){
  vec3 N=normalize(n),V=normalize(cameraPosition-p);
  if(dot(N,V)<0.)N=-N;
  float nv=SAT(dot(N,V));
  float k=trim.x,ao=trim.y,metal=.12;
  vec3 base=vec3(.014,.018,.023);
  vec3 color=vec3(0.);
  vec3 R=reflect(-V,N);
  float tooth=rng(floor((mm.xy+mm.z*.64)*.7));
  if(k==1.){
   base=vec3(.126,.143,.17);metal=.73;
  }else if(k==2.){
   base=vec3(.082,.092,.111);metal=.57;
   float t=(mm.x+mm.y*1.76)*.23;
   float a=sin(t*3.1416)*cos(fract((mm.y-mm.x*.33)*.27)*6.283);
   base*=1.+.26*a;
  }else if(k==3.){
   base=vec3(.76,.44,.037);
   color=vec3(.205,.092,.006);
  }else if(k==4.){
   base=vec3(.21,.26,.31);
   color=vec3(.34,.48,.59)*(.65+.13*night);
  }else if(k==5.){
   base=vec3(.006,.008,.01);metal=.05;
  }else if(k==6.){
   base=vec3(.014,.019,.024);
   color=vec3(.04,.31,.52)*(.64+.17*night);
  }else if(k==7.){
   base=vec3(.24,.024,.011);metal=.38;
   color=vec3(.62,.023,.009)*(.14+.94*braking);
  }else if(k==8.){
   base=vec3(.019,.046,.069);metal=.55;
   color=vec3(.013,.41,.8)*(.2+1.15*charge);
  }else if(k==9.){
   // The genuine centreline stripe is on the outside of the wheel rim.
   base=mix(paint,vec3(.76,.42,.065),.85);
   color=vec3(.02,.012,.0);
   metal=.06;
  }else if(k>=10.){
   float row=k-10.;
   float lit=smoothstep(row*620.+1400.,row*620.+1630.,motor);
   color=mix(vec3(.015,.47,.66),vec3(.9,.35,.024),step(6.,row));
   color=mix(color,vec3(1.,.049,.011),step(8.,row));
   color*=.018+lit*1.72;
   base=vec3(.008);metal=.28;
  }
  float key=SAT(N.y+.14);
  float light=SAT(dot(sun,N))*shadow(p,N);
  float strip=pow(SAT(dot(R,normalize(focusF*.72+vec3(0.,.61,0.)+focusR*.24))),7.);
  float phase=mod(station+16.,32.)-16.;
  float street=night*6./(6.+.15*phase*phase);
  float side=SAT(dot(R,focusR)*.5+.5);
  vec3 ambient=skylight*(.38+.51*key)+vec3(.23,.25,.3);
  ambient+=mix(vec3(.16,.19,.56),vec3(.61,.124,.23),side)*street;
  vec3 glint=mix(vec3(.76,.83,.94),vec3(.32,.68,.94),night);
  vec3 rim=glint*(.027+.15*metal)*pow5(1.-nv);
  rim+=glint*(.031+metal*.18)*strip;
  rim+=sunlight*light*pow(SAT(dot(R,sun)),41.)*(.06+.236*metal);
  base*=.87+.28*tooth;
  vec3 lit=base*(ambient+sunlight*light*.49)+rim;
  gl_FragColor=vec4((lit*ao+color),1.);
 }`

// Face, fillet and skirt are separate rings. Smoothing across the rounded
// corners leaves a narrow specular line when the wheel turns into the sun.
class Mould{
 constructor(){this.pos=[];this.finish=[];this.idx=[]}
 ring(n,layers,material,fn){
  const first=this.pos.length/3
  for(let j=0;j<layers;j++)for(let i=0;i<n;i++){
   const [x,y,z,ao=1]=fn(i,j)
   this.pos.push(x*.001,y*.001,z*.001);this.finish.push(material,ao)
   if(!j)continue
   const a=first+j*n+i,b=first+j*n+(i+1)%n
   this.idx.push(a-n,a,b,b,b-n,a-n)
  }
 }
 // The front of a panel is at z, with its backing extending towards +Z.
 pad(x,y,z,w,h,d,r,m,skew=0,slope=0){
  const bevel=Math.min(d*.34,r*.64,2),A=w*.5,B=h*.5
  const rr=Math.min(r,A-.01,B-.01)
  const rings=[[bevel*1.11,0,1],[bevel*.33,bevel*.17,.95],[0,bevel,.79],[0,d,.29]]
  const steps=rr>=4.5?6:3,count=steps*4,start=this.pos.length/3
  this.ring(count,4,m,(i,j)=>{
    const [inset,dz,a]=rings[j]
    const q=Math.floor(i/steps),u=PI*.5*(q+(i%steps)/(steps-1))
    const yy=(q<2?1:-1)*(B-rr)+sin(u)*(rr-inset)
    const xx=(q===0||q===3?1:-1)*(A-rr)+cos(u)*(rr-inset)
    return [x+xx+skew*yy,y+yy,z+dz+slope*yy,a]
  })
  for(let i=1;i<count-1;i++)this.idx.push(start,start+i,start+i+1)
 }
 disc(x,y,z,r,d,m,knurl=false){
  const steps=knurl?88:r<3?10:32,b=Math.min(d*.33,r*.16,1.3)
  const start=this.pos.length/3
  const profile=[[r-b,0,1],[r-b*.32,b*.22,.95],[r,b,.82],[r,d,.33]]
  this.ring(steps,4,m,(i,j)=>{
    const [radius,dz,a]=profile[j],angle=i*PI*2/steps
    const l=knurl&&j>1?radius-.45*(i%2):radius
    return [x+l*cos(angle),y+l*sin(angle),z+dz,a]
  })
  for(let i=1;i<steps-1;i++)this.idx.push(start,start+i,start+i+1)
 }
 finishMesh(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(this.pos),3))
  g.setAttribute('finish',new T.BufferAttribute(new Float32Array(this.finish),2))
  g.setIndex(this.idx);g.computeVertexNormals()
  return g
 }
}

function hubTrim(model){
 const b=new Mould()
 // Axial radii measured from the five original steering meshes.
 const radius=[170,175,178,185,180,180,178][model]
 const strap=(x0,x1,m)=>b.ring(20,5,m,(i,j)=>{
   const a=i*PI/10,t=(x0+(x1-x0)*j*.25)/radius
   const r=17.33+.36*sin(j*PI*.25)
   const R=radius+r*cos(a)
   return [sin(t)*R,cos(t)*R,sin(a)*r,.95-.23*Math.abs(j*.5-1)]
 })
 strap(-7.3,7.3,9)
 for(const i of [-1,1]){
  strap(i*8.15,i*10.34,5)
  strap(i*11.19,i*12.98,4)
  // Two metal paddles and a pair of knurled rotary switches.
  const x=i*(radius-53)
  b.pad(x,42,38,28,125,7,9,1,-.078*i)
  b.pad(x-2.6*i,63,36,23,76,5,7,2,-.078*i)
  b.pad(x-3.63*i,83,34.8,13,2.4,1.6,1,4)
  if(i<0)b.pad(x-3.63*i,83,34.7,2.4,13,1.6,1,4)
  b.pad(i*100,0,-10,72,48,33,12,5,.11*i)
  b.pad(i*101,0,-12.1,69,44,6,9,2,.11*i)
  b.pad(i*101,0,-13.7,65,41,5,8,5,.11*i)
  b.disc(i*112,0,-15,17,4,1)
  b.disc(i*112,0,-20.4,15.2,6,1,true)
  b.disc(i*112,0,-21.5,13.3,3,i>0?7:8)
  b.disc(i*112,0,-22.3,11.3,2,5)
  b.pad(i*112,6.6,-22.9,1.6,6.2,1.1,.8,4)
  b.pad(i*85,8.5,-17,13,13,6,3,1)
  b.pad(i*85,-8.5,-17,13,13,6,3,1)
  b.pad(i*85,8.5,-17.35,7.2,1.35,1,.65,4)
  b.pad(i*85,8.5,-17.55,1.35,7.2,1,.65,4)
  b.pad(i*85,-8.5,-17.35,7.2,1.35,1,.65,4)
 }
 // A machined badge with the three slashes from the Chrono Rush wordmark.
 b.disc(0,0,-24.4,27.5,10,5)
 b.disc(0,0,-25.5,25,4,1)
 b.disc(0,0,-26.5,22.6,3,5)
 b.disc(0,0,-27,20.5,2,2)
 for(let i=-1;i<=1;i++)b.pad(i*8.4,0,-28.5,5,18.3,2.1,1,i<0?3:4,-.44)
 b.pad(0,44,-20.6,105,19,12,7,5)
 b.pad(0,44,-21.76,99,13.6,4,5,1)
 b.pad(0,44,-22.56,96,11,3,4,5)
 for(let i=0;i<11;i++)b.pad(41-i*8.2,44,-23.03,5.9,4.2,1.9,1.5,10+i)
 return b.finishMesh()
}
// Coordinates match the vent surrounds and screen bezels of each body.
const vents=[[560,656.4,532.4],[560,761.4,250.4],[600,801.4,332.2],[610,861.2,279.9],[620,851.1,411.8],[610,856.2,401.7],[618,873.4,540.5]]
const display=[[100,683.4,525],[145,785.2,244.3],[145,825.2,324.3],[145,885.2,274.3],[145,875.2,404.3],[145,880.2,394.3],[180,876.1,520.2]]
function dashTrim(model){
 const b=new Mould(),[x,y,z]=vents[model]
 const round=model===1||model===3
 for(const s of [-1,1]){
   if(model===6)continue
   const X=s*x,rows=round?3:2
   if(round)b.disc(X,y,z-.2,36.8,4,5)
   else b.pad(X,y,z-.1,112.6,42.4,5,4,5)
   for(let j=-rows;j<=rows;j++){
     const w=round?2*sqrt(34.56**2-(j*9.38)**2):110
     b.pad(X,y+j*(round?9.38:7.6),z-1.6,w,2.7,6,1.22,2)
   }
   b.pad(X,y,z-3.7,23,6,5,2.4,1)
   b.pad(X,y,z-4.1,17,2,1.8,.88,6)
 }
 const [w,bottom,depth]=display[model]
 const h=model===6?218:model?158.5:148.5,dz=.141
 for(const s of [-1,1]){
   b.pad(s*(w+1.6),bottom+h*.5,depth+dz*h*.5-1,2.8,h+3,4,1.2,1,0,dz)
   const low=s<0
   b.pad(0,bottom+(low?-1.4:h+1.4),depth+dz*(low?0:h)-1,w*2+2,2.85,4,1.2,1)
 }
 b.pad(0,bottom-5,depth-.5,w*.77,1.34,3,.6,6)
 return b.finishMesh()
}
export function instruments(body,hub,model,L,paint){
 const motor=U(0),charge=U(0)
 const mat=shader(L,vs,fs,{paint,motor,charge})
 const wheel=mesh(hub,hubTrim(model),mat,false,false)
 const dash=mesh(body,dashTrim(model),mat,false,false)
 wheel.renderOrder=dash.renderOrder=2
 return {
   update(show,rpm,boost){
    wheel.visible=dash.visible=show
    motor.value=rpm;charge.value=boost>0?1:0
   },
   dispose(){wheel.geometry.dispose();dash.geometry.dispose();mat.dispose()}
 }
}
