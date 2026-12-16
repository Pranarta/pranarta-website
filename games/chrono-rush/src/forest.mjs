import * as T from 'three'
import {vec,random,clamp,ease,mix,shader,mesh,U,common} from './lights.mjs'
import {point,frame,shift,Batch,vecUp,roadLength} from './path.mjs'
import {noise} from './heights.mjs'
const {abs,sin,cos,min,max,sqrt,floor,ceil,PI,exp}=Math
function coniferAtlas(){
 const c=document.createElement('canvas'),W=320,H=768
 c.width=W*4;c.height=H
 const ctx=c.getContext('2d',{alpha:true}),rnd=random(6039)
 ctx.lineCap='round';ctx.lineJoin='round'
 function line(x,y,x1,y1,w,k){
   let lum=Math.round(255*clamp(k,0,1))
   ctx.lineWidth=w;ctx.strokeStyle='rgb('+lum+','+lum+','+lum+')'
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.stroke()
 }
 function limb(x,y,dx,dy,size,color,n){
  const k=.74+.25*rnd(),l=sqrt(dy*dy+dx*dx)
  const x1=x+dx,y1=y+dy
  line(x,y,x1,y1,size,color*k)
  if(!n||l<6)return
  const by=n===2?10:4
  for(let i=0;i<by;i++){
   let f=(i+rnd())/by,sign=i%2?1:-1
   let px=x+dx*f,py=y+dy*f
   let a=(.37+rnd()*.81)*sign
   let m=(.46+.47*rnd())*(.66-.16*f)
   let tx=(cos(a)*dx+sin(a)*dy)*m,ty=(cos(a)*dy-sin(a)*dx)*m
   if(!n)continue
   if(n===2)ty=ty*.62+(1-f)*size*1.6
   if(n===1)ty=ty*.48-3.1
   limb(px,py,tx,ty,max(1.34,size*.61),color*(.86+.44*rnd()),n-1)
  }
 }
 for(let i=0;i<4;i++){
  const center=(i+.5)*W,start=143+119*rnd(),width=[.14,.176,.126,.118][i]
  const x0=center-7+14*rnd()
  ctx.save();ctx.beginPath();ctx.rect(i*W,0,W,H);ctx.clip()
  line(center,H,x0,46,9,.17+rnd()*.15);line(x0,60,x0,15,3,.28)
  for(let j=0;j<147;j++){
    const t=j/147
    const y=H-start-(H-start-15)*t
    let x=mix(center,x0,t)+4*rnd()
    const theta=j*2.39+(.44*rnd()-.22)
    let reach=(H*width)*(1.14*(1-t)**1.23+.022+rnd()*.074)*(1-.18*sin(j*.46)**2)
    if(i===2&&j%9<3)reach*=.41
    let dx=reach*cos(theta),dy=reach*(.17+.12*rnd()-.24*t)+reach*sin(theta)*.12
    let light=(.5+t*.34)*(.68+.19*sin(theta)+rnd()*.32)
    limb(x,y,dx,dy,3.7-2.23*t,light,2)
  }
  ctx.restore()
 }
 const map=new T.CanvasTexture(c);map.anisotropy=2
 return map
}
const treeVS=`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 attribute vec4 tag;
 uniform float lightClock;
 void main(){
  props=tag;
  p=position;
  p.x+=sin(lightClock*.97+p.x*.18+p.z*.056)*uv.y*uv.y*.19;
  n=normal;tc=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`
const treeFS=common+`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 uniform sampler2D trees;
 void main(){
  vec4 leaf=texture2D(trees,tc,-.38);
  vec3 ray=p-cameraPosition;
  float d=length(ray);ray/=d;
  if(leaf.a<.42-.15*smoothstep(18.,120.,d))discard;
  vec3 N=normalize(n);
  float sh=1.;
  if(d<95.&&isProbe<.5)sh=shadow(p,N);
  vec3 col=mix(vec3(.016,.047,.03),vec3(.118,.146,.039),props.z);
  float sunlit=SAT(dot(N,sun)*.69+.38);
  vec3 lit=col*(skylight*(.31+.46*tc.y)+sh*sunlight*sunlit*.72+headlights(p));
  lit*=leaf.r*1.8*props.w*(.31+.83*smoothstep(.04,.84,tc.y));
  float rim=pow(SAT(dot(ray,sun)),6.);
  lit+=sunlight*sh*rim*vec3(.036,.054,.009)*leaf.r;
  gl_FragColor=vec4(fogged(lit,p),1.);
 }`
function tree(b,p,h,style,rnd,shadow){
 const y=vecUp
 const spokes=style===0?3:2
 const angle=rnd()*PI
 const a=floor(4*rnd()),w=h*(.183+rnd()*.11)
 const tint=.07+rnd()*.47,value=.70+rnd()*.51
 for(let j=0;j<spokes;j++){
  const turn=angle+j*PI/spokes
  const v=vec(cos(turn),0,sin(turn))
  let k=b.n
  const delta=style===0?min(.49,h*.023):0
  for(let l=0;l<=2;l++){
   let dest=shift(p,v,(l-1)*w,vecUp,0),u=(a+.5*l)*.25
   let side=vec(sin(turn)*delta,.23,-cos(turn)*delta)
   const normal=vec().copy(v).multiplyScalar(l-1).add(side).normalize()
   b.vertex(dest,normal,u,0,a,1,tint,value)
   b.vertex(shift(dest,y,h),normal.clone().addScaledVector(y,.29),u,1,a,1,tint,value)
   if(l)b.idx.push(k-2,k-1,k,k,k-1,k+1)
   k+=2
  }
 }
 if(shadow){
  // Sparse shadow proxy leaves visible pools of sunlight between the tiers.
  for(let j=0;j<4;j++){
    const a=shift(p,y,h*(.18+.16*j)),b=shift(p,y,h*(.52+.16*j))
    shadow.tube(a,b,w*(.57-.082*j),0,5,.052,1,false)
  }
 }
}
export function growForest(t,scene,L,data){
 const rnd=random(9856+t.index),atlas=coniferAtlas()
 const mat=shader(L,treeVS,treeFS,{trees:U(atlas)},{depthWrite:true})
 const low=L.quality.value<1
 const parts=new Map(),casters=new Batch()
 let count=0
 const {nx,nz,x0,z0,step}=data
 const n=low?9:6.37
 for(let z=(z0+1)*step;z<(z0+nz-1)*step;z+=n)for(let x=(x0+1)*step;x<(x0+nx-1)*step;x+=n){
   const X=x+rnd()*n,Z=z+rnd()*n,d=data.dist(X,Z)
   if(d<19||d>157)continue
   const mass=noise(.029*X+t.index*.17-.23,.036*Z)
   if(mass<.316||rnd()>(mass-.19)*1.51)continue
   const y=data.Y(X,Z)
   if(y<-25||y>61)continue
   const grade=Math.max(abs(y-data.Y(X+2,Z)),abs(y-data.Y(X,Z+2)))
   if(grade>3.32&&rnd()<.83)continue
   const key=floor(X/135)*1024+floor(Z/135)
   if(!parts.has(key))parts.set(key,new Batch())
   const h=(6+14*rnd())*(.52+mass*.79)*(d>100?.79:1)
   tree(parts.get(key),vec(X,y-1.42-grade*.52,Z),h,d<58?0:1,rnd,d<54?casters:null)
   count++
 }
 for(const [key,batch] of parts){
  const o=mesh(scene,batch.geometry(),mat,false,true)
  o.userData.forest=true
 }
 if(casters.n){
  const proxy=mesh(scene,casters.geometry(),mat,true,false)
  proxy.layers.set(1)
 }
 return atlas
}

const splashVS=`varying vec3 p;
 void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`
const splashFS=common+`
 varying vec3 p;
 uniform sampler2D grit;
 void main(){
  vec3 v=cameraPosition-p;
  float d=length(v);v/=d;
  vec2 time=lightClock*vec2(.02,.015);
  vec2 coord=p.xz*vec2(.073,.158);
  vec2 n0=texture2D(grit,coord*.24+time).gb-.5;
  vec2 n1=texture2D(grit,coord*.81-time.yx).gb-.5;
  vec3 N=normalize(vec3((n0.x+n1.x)*.18,1.,(n0.y+n1.y)*.17));
  vec3 ray=reflect(-v,N);
  vec3 sheen=skyLight(ray,3.);
  vec3 col=vec3(.008,.181,.207);
  if(region==1.)col=vec3(.082,.107,.099);
  if(region==2.)col=vec3(.027,.051,.14);
  col=mix(col,sheen,.22+.39*pow5(1.-SAT(dot(N,v))));
  col+=sunlight*pow(SAT(dot(ray,sun)),658.)*3.;
  if(region==3.){
    float a=texture2D(grit,p.xz*.034+time).r+texture2D(grit,p.xz*.011-time*.29).r;
    float fire=smoothstep(.86,1.31,a);
    col=mix(vec3(.22,.017,.004),vec3(3.9,.46,.017),fire);
    col+=vec3(3.,.85,.019)*smoothstep(1.4,1.71,a);
  }
  gl_FragColor=vec4(fogged(col,p),1.);
 }`
export function addWater(scene,L,t,maps){
 const g=new T.PlaneGeometry(4600,4600)
 g.rotateX(-PI*.5);g.translate(0,t.world===2?-15:t.world===3?-27:-28.2,-680)
 mesh(scene,g,shader(L,splashVS,splashFS,{grit:U(maps.rock)}),false,true)
}
