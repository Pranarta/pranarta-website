import * as T from 'three'
import {vec,clamp,mix,ease} from './lights.mjs'
import {at} from './course.mjs'

const {sin,cos,abs,min,max}=Math
const dirs=new T.Matrix4(),zz=vec(),vx=vec(),vy=vec()
export const vecUp=vec(0,1,0)
export const roadLength=t=>t.total+111
// The same world transform is used by track geometry, camera rig, vehicles
// and their shadows. Gameplay stays in Frenet coordinates, in metres.
export function elevation(t,s){
 const w=t.world
 if(t.impact)return t.deck
 if(t.hyper)return 6+8*sin(s*.0038)+2.4*sin(s*.009)+3*cos(s*.0013)
 const r=s+95*t.level,p=sin(r*.013),q=sin(r*.024)
 if(w===2){
  // On Orbital the exit of the hairpin crosses the approach to the grid.
  // Run the second visit along a viaduct, with clearance for the light masts.
  const over=t.index===7?17*ease(857,1040,s)*(1-ease(1124,1310,s)):0
  return 1.53*p+.63*q+2.23*sin(s*.006)+over
 }
 if(w===1)return 4.65*p+1.4*q+6*cos(s*.007)+sin(s*.019)
 if(w===3)return 5.42*p+1.61*q+6.6*sin(s*.009)
 return 4.8*sin(r*.011)+1.4*sin(r*.021-1)+2.42*cos(r*.006)
}
export function bank(t,s){
 return (t.hyper?-31:-4.8)*(at(t.curve,s-6)*.25+at(t.curve,s)*.5+at(t.curve,s+6)*.25)
}
export function ramp(t,s){
 for(const {pos} of t.jumps){
  const span=t.hyper?58:31
  if(s<pos-span)return 0
  if(s<=pos){
   const f=(s-pos+span)/span
   return (t.hyper?7.8:3.2)*f*f*(1.28-.28*f)
  }
 }
 return 0
}
export function ground(t,s,x,onRamp=true){
 return elevation(t,s)+bank(t,s)*x+(onRamp?ramp(t,s):0)
}
export function point(t,s,x=0,y=0,out=vec(),onRamp=true){
 const a=at(t.heading,s)
 return out.set(at(t.wx,s)+cos(a)*x,ground(t,s,x,onRamp)+y,-at(t.wz,s)+sin(a)*x-min(s,0))
}
export function frame(t,s,x=0,onRamp=true){
 const h=at(t.heading,s)
 const c=cos(h),sn=sin(h),b=bank(t,s)
 const g=1-x*at(t.curve,s)
 let grade=(ground(t,s+.55,x,false)-ground(t,s-.55,x,false))/1.1
 if(onRamp&&ramp(t,s)>0)grade+=(ramp(t,s)-ramp(t,s-.68))/.68
 const f=vec(sn,grade/g,-c).normalize()
 const right=vec(c,b,sn).normalize()
 const u=vec().crossVectors(right,f).normalize()
 right.crossVectors(f,u)
 return {p:point(t,s,x,0,vec(),onRamp),f,u,right,h,grade}
}
export function transform(t,o,s,x,air=0,pitch=0){
 const {p,f,u,right,grade}=frame(t,s,x,air<=0)
 o.container.position.copy(p)
 dirs.makeBasis(vx.copy(right).negate(),u,f)
 o.container.quaternion.setFromRotationMatrix(dirs)
 o.root.position.copy(vy.set(0,air,0).applyQuaternion(o.container.quaternion.clone().invert()))
 o.root.rotation.order='YXZ'
 o.root.rotation.x=-pitch
 o.footprint.visible=!air&&!o.uniforms.ghost.value
 return {p:p.addScaledVector(vecUp,air),f,u,right,grade}
}
export const shift=(p,a,x,b,y,c,z)=>{let r=p.clone().addScaledVector(a,x);if(b)r.addScaledVector(b,y);if(c)r.addScaledVector(c,z);return r}

// A small indexed batch for static panels, barriers, towers and cables.
// The four tag channels are material, baked occlusion, variation and style.
export class Batch{
 constructor(){this.pos=[];this.nor=[];this.tex=[];this.tags=[];this.idx=[]}
 get n(){return this.pos.length/3}
 vertex(p,n,x,y,i=0,a=1,b=0,c=0){
  this.pos.push(p.x,p.y,p.z);this.nor.push(n.x,n.y,n.z)
  this.tex.push(x,y);this.tags.push(i,a,b,c)
 }
 quad(a,b,c,d,i=0,n=null,ao=1,extra=0,style=0,U=1,V=1){
  const k=this.n
  n=n||vec().crossVectors(zz.subVectors(b,a),vx.subVectors(d,a)).normalize()
  this.vertex(a,n,0,0,i,ao,extra,style);this.vertex(b,n,U,0,i,ao,extra,style)
  this.vertex(c,n,U,V,i,ao,extra,style);this.vertex(d,n,0,V,i,ao,extra,style)
  this.idx.push(k,k+1,k+3,k+3,k+1,k+2)
 }
 tube(a,b,r,i=0,count=6,r1=r,ao=1,end=true,extra=0){
  const dir=b.clone().sub(a).normalize()
  const u=vec().crossVectors(dir,abs(dir.y)<.98?vecUp:vec(0,0,-1)).normalize()
  const v=vec().crossVectors(dir,u)
  const k=this.n
  for(let j=0;j<count;j++){
   const h=j*2*Math.PI/count,n=vec().copy(u).multiplyScalar(cos(h)).addScaledVector(v,sin(h))
   this.vertex(shift(a,n,r),n,j/count,0,i,ao*.84,extra)
   this.vertex(shift(b,n,r1),n,j/count,1,i,ao,extra)
   const m=k+2*j,l=k+(j+1)%count*2
   this.idx.push(m,l,m+1,l,l+1,m+1)
   if(end&&j>=2)this.idx.push(k+1,m+1,m-1,k,m-2,m)
  }
 }
 box(p,a,b,c,width,height,depth,i=0,ao=1,ex=0){
  const x=width*.5,y=height*.5,z=depth*.5
  const p1=shift(p,a,-x,b,-y,c,-z),p2=shift(p,a,x,b,-y,c,-z),p3=shift(p,a,x,b,y,c,-z),p4=shift(p,a,-x,b,y,c,-z)
  const p5=shift(p,a,-x,b,-y,c,z),p6=shift(p,a,x,b,-y,c,z),p7=shift(p,a,x,b,y,c,z),p8=shift(p,a,-x,b,y,c,z)
  this.quad(p1,p2,p3,p4,i,c.clone().negate(),ao,ex)
  this.quad(p6,p5,p8,p7,i,c,ao,ex)
  this.quad(p5,p1,p4,p8,i,a.clone().negate(),ao,ex);this.quad(p2,p6,p7,p3,i,a,ao,ex)
  this.quad(p4,p3,p7,p8,i,b,ao,ex);this.quad(p5,p6,p2,p1,i,b.clone().negate(),ao*.75,ex)
 }
 beam(a,b,w,h,i=0,ao=1,ex=0){
  const f=b.clone().sub(a),len=f.length();f.normalize()
  const v=vec().crossVectors(f,abs(f.y)>.995?vec(0,0,1):vecUp).normalize()
  const u=vec().crossVectors(v,f)
  this.box(a.clone().lerp(b,.5),v,u,f,w,h,len,i,ao,ex)
 }
 geometry(){
  if(__DEV__&&this.idx.some(i=>i<0||i>=this.n))throw Error("Invalid geometry indices")
  const g=new T.BufferGeometry()
  for(const [name,arr,size] of [['position',this.pos,3],['normal',this.nor,3],['uv',this.tex,2],['tag',this.tags,4]])
   g.setAttribute(name,new T.Float32BufferAttribute(arr,size))
  g.setIndex(this.idx);g.computeBoundingSphere()
  return g
 }
}
