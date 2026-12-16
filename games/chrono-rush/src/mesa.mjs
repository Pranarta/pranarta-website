// Sandstone bridges, wind farm and small, eroded rock stacks.
// All of the rock detail is in world space so the strata line up with the
// deep canyon walls. Use the same sunlight and depth cascades as the road.
import * as T from 'three'
import {common,shader,mesh,ease,clamp,vec,random} from './lights.mjs'
import {Batch,frame,shift,point,vecUp} from './path.mjs'
import {noise} from './heights.mjs'
const {cos,sin,PI,min,max,abs,exp}=Math
const TAU=2*PI
function createAtlas(){
 const p=[],indices=[],ao=[]
 return {
  tube(across,along,sample){
   const start=ao.length
   for(let j=0;j<=along;j++)for(let i=0;i<across;i++){
    const [v,s]=sample(j/along,TAU*i/across,i,j)
    p.push(v.x,v.y,v.z)
    ao.push(s)
    if(j){
     const n=start+(j-1)*across+i,sibling=start+(j-1)*across+(i+1)%across
     indices.push(n,n+across,sibling,sibling,n+across,sibling+across)
    }
   }
  },
  bake(){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
   geo.setAttribute('occ',new T.Float32BufferAttribute(ao,1))
   geo.setIndex(indices);geo.computeVertexNormals();geo.computeBoundingSphere()
   return geo
  }
 }
}
function naturalBridge(t,s,rand,b){
 const {p,f,right}=frame(t,s)
 const height=(t.hyper?48:26)+rand()*11,span=(t.hyper?44:32)+rand()*9,tilt=(rand()-.5)*8,thick=8+rand()*3
 // Stir the lateral outline before adding mineral layers. Keep the centre
 // span at least 17 metres above the takeoff trajectory.
 b.tube(31,83,(u,a)=>{
  const theta=PI*u,crest=sin(theta)
  const w=-cos(theta)*span
  const side=w-3*cos(theta*3)*crest
  const lip=height*crest**.78+tilt*cos(theta)
  const end=1-ease(.03,.29,u)+ease(.71,.97,u)
  const h=lip-61*end
  const grain=noise(side*.23+82,lip*.21+cos(a))*.53+noise(sin(a)*2+side*.294,h*.47)*.47
  const slope=.88+.48*grain+.64*end+.12*sin(side*.32)
  const y=cos(a)*slope*thick
  const x=side-cos(theta)*y
  const z=sin(a)*slope*thick+2*sin(theta*5.2)
  const v=shift(p,right,x,vecUp,h+crest*y,f,z)
  v.y+=.74*sin(v.y*1.52)+.77*sin(x*.59+a)
  const ao=.56+.364*ease(-.82,.35,cos(a))+.13*grain
  return [v,ao]
 })
}
function butte(t,s,side,rand,b,terrain,small=false){
 if(s>t.total+107)return
 const x=side*((small?22:47)+rand()*(small?17:74))
 const a=point(t,s,x)
 const d=terrain.dist(a.x,a.z)
 if(d<20||d>151)return
 const y=terrain.Y(a.x,a.z)
 if(y>54||!small&&y>35)return
 const H=(.69+rand()*.65)*(small?13:72)
 const W=min((d-16)*.59,(.57+rand()*.75)*(small?4.7:16))
 const j=rand()*7.14
 const hSmall=small?9:23
 b.tube(small?9:17,hSmall,(u,angle)=>{
  const top=ease(.942,1,u)
  const layer=noise(u*19+.27*sin(angle*2.7),j+cos(angle)*.35)
  const radius=W*(.63+.59*(1-u)**1.89+.19*layer+.064*sin(4*angle+j)+.081*noise(cos(angle)*4.4+j,u*5))*(1-top)
  const p=vec(a.x+cos(angle)*radius+.14*u*W,y-14+(H+14)*u+sin(angle*3.1)*W*.08*(1-top),a.z+sin(angle)*radius*.83)
  return [p,.60+.31*u+.129*layer]
 })
}
export function carvedStone(t,scene,L,terrain,material){
 const rand=random(3619+t.index)
 const add=batch=>{
  const g=batch.bake()
  if(!g.index.count)return
  const o=mesh(scene,g,material,true,true)
  o.layers.enable(4)
 }
 const bridges=t.impact?[66]:t.hyper?[165,...t.jumps.map(j=>j.pos+214),t.total-108]:[
   [206,t.jumps[1].end+25],
   [95,t.jumps[0].end+48,t.total-66],
   [t.jumps[0].end+64,t.jumps[1].end+46]
 ][t.level]
 const b=createAtlas()
 for(const s of bridges)naturalBridge(t,s,rand,b)
 add(b)
 for(let s=74;s<t.total;s+=402){
  const blocks=createAtlas()
  for(let i=0;i<27;i++)butte(t,s+rand()*392,rand()>.5?1:-1,rand,blocks,terrain,i%3!==0)
  add(blocks)
 }
}
const shellVS=`
 varying vec3 p,n; varying vec4 info; attribute vec4 tag;
 void main(){
  n=mat3(modelMatrix)*normal;
  p=(modelMatrix*vec4(position,1.)).xyz;
  info=tag;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`
const shellFS=common+`
 varying vec3 p,n;varying vec4 info;
 void main(){
  vec3 N=normalize(n);
  float sh=shadow(p,N);
  vec3 paint=mix(vec3(.738,.716,.689),vec3(.497,.039,.014),step(.5,info.x));
  if(info.x>1.5)paint=vec3(.089,.078,.073);
  vec3 color=paint*diffuseLight(N,sh)*info.y;
  vec3 v=normalize(cameraPosition-p);
  color+=sunlight*pow(SAT(dot(reflect(-v,N),sun)),47.)*.17*sh;
  if(info.x>2.5)color+=vec3(3.2,.048,.016)*smoothstep(.75,.83,sin(lightClock*3.35+info.z));
  gl_FragColor=vec4(fogged(color,p),1.);
 }`
const axis=vec(0,0,1)
function rotor(){
 const b=new Batch(),O=vec()
 b.tube(vec(0,0,-1.7),O,1.42,0,12,1.48)
 b.tube(O,vec(0,0,2.38),1.48,0,12,.54)
 for(let j=0;j<3;j++){
  const a=TAU*j/3
  const up=vec(sin(a),cos(a),0),side=vec(cos(a),-sin(a),0)
  b.tube(shift(O,up,.63),shift(O,up,3),.767,0,7,.623)
  let prev
  for(const [length,section,twist,rake] of [[2.3,.73,.81,0],[4.4,1.25,.56,-.11],[8.1,1.93,.36,-.75],[18,1.36,.18,-.34],[29,.76,.127,.48],[31.6,.64,.084,.73],[34.6,.51,.041,.86],[37.4,.28,.018,1.23],[38.1,.035,.01,1.36]]){
   const h=shift(O,up,length,side,rake,axis,length*.015)
   const chord=shift(vec(),side,cos(twist),axis,sin(twist))
   const A=shift(h,chord,.77*section),B=shift(h,chord,-1.07*section)
   const C=shift(h,axis,.244*section),D=shift(h,axis,-.12*section)
   const ring=[A,C,B,D]
   if(prev)for(let k=0;k<4;k++){
    const l=(k+1)%4
    b.quad(prev[k],ring[k],ring[l],prev[l],length===31.6||length>35?1:0)
   }
   prev=ring
  }
 }
 return b.geometry()
}
export function windFarm(t,scene,L,terrain){
 const r=random(182+t.index),body=new Batch(),rotors=[]
 const mat=shader(L,shellVS,shellFS)
 const geometry=rotor()
 for(let n=0,s=161;s<t.total+42;n++,s+=191+85*r()){
  const x=(r()>.5?1:-1)*(88+38*r())
  const {p}=frame(t,s,x),d=terrain.dist(p.x,p.z)
  if(d<70||d>137)continue
  p.y=terrain.Y(p.x,p.z)
  if(p.y>62)continue
  const angle=.29+r()*.45
  const normal=vec(sin(angle),0,cos(angle)),along=vec(cos(angle),0,-sin(angle))
  const H=72+21*r(),top=shift(p,vecUp,H)
  const base=shift(p,vecUp,-27)
  body.tube(base,top,3.54,0,12,1.46,.86)
  body.tube(base,shift(p,vecUp,1.35),5.18,2,12,4.76,.81)
  for(const k of [.63,.67])body.tube(shift(p,vecUp,k*H),shift(p,vecUp,k*H+2),2.29,1,12,2.26)
  body.box(top,along,vecUp,normal,3.04,3.39,9.52)
  body.box(shift(top,normal,-4.78),along,vecUp,normal,2.55,2.71,.16,2)
  body.tube(shift(top,vecUp,1.62),shift(top,vecUp,2.41),.23,3,7,.21,1,true,n)
  const rotorMesh=mesh(scene,geometry,mat,true,true)
  rotorMesh.rotation.order='YXZ'
  rotorMesh.rotation.y=angle
  rotorMesh.position.copy(shift(top,normal,5.63))
  rotors.push({o:rotorMesh,phase:TAU*r(),speed:1.04+.232*r()})
 }
 if(body.n)mesh(scene,body.geometry(),mat,true,true)
 return time=>{for(const r of rotors)r.o.rotation.z=r.phase+time*r.speed}
}
