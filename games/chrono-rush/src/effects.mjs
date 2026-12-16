import * as T from 'three'
import {vec,random,clamp,U,shader,common} from './lights.mjs'
import {point,frame,shift} from './path.mjs'
const {abs,min,max,cos,sin,PI}=Math
const cloudVS=`
 attribute vec4 spec;
 attribute vec3 drift;
 varying vec3 tint;
 varying float kind,alpha;
 uniform float height;
 void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  tint=drift;alpha=spec.y;kind=spec.z;
  gl_Position=projectionMatrix*p;
  gl_PointSize=clamp(height*spec.x*.5*projectionMatrix[1][1]/max(.1,-p.z),1.,96.);
  if(alpha<.005)gl_Position=vec4(3.,3.,3.,1.);
 }`
const cloudFS=`
 varying vec3 tint;
 varying float kind,alpha;
 void main(){
  vec2 q=gl_PointCoord-.5;
  float fall=dot(q,q);
  float mask=pow(max(0.,1.-fall*4.),kind>1.5?1.32:2.41);
  if(kind==1.)mask*=.82+.18*sin(16.*q.x-4.*q.y)*cos(q.x*14.+q.y*8.);
  if(mask*alpha<.004)discard;
  gl_FragColor=vec4(tint,alpha*mask);
 }`
const airVS=`
 attribute vec4 seed;
 varying float fade;
 uniform vec3 focusP,focusF;
 uniform float night,lightClock,speed;
 void main(){
  vec3 p=position;
  float t=lightClock;
  if(night>.8){
    p.y-=t*(22.+13.*seed.x);
    p.x+=t*1.35;
  }else{
    p.y+=t*(.68+seed.x*1.1);p.x+=sin(t+p.z)*2.;p.z+=t*1.76;
  }
  vec3 center=focusP+focusF*16.;
  p=center+mod(p-center+vec3(34.,14.,34.),vec3(68.,28.,68.))-vec3(34.,14.,34.);
  fade=clamp((length(p-cameraPosition)-.83)*.22,0.,1.)*(1.-smoothstep(24.,36.,length(p-cameraPosition)));
  if(night>.8)p+=seed.y*vec3(-.011,.23+seed.z*.09,.0)+seed.y*min(78.,speed)*.0046*focusF;
  else p+=seed.y*vec3(.029,-.051,.019);
  fade*=.32+seed.x*.68;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`
const airFS=`
 uniform float night;
 varying float fade;
 void main(){
  if(night>.8)gl_FragColor=vec4(.57,.74,.98,fade*.24);
  else gl_FragColor=vec4(3.9,.61,.039,fade);
 }`
const skidVS=`
 attribute float fade;
 varying float alpha;
 void main(){
  alpha=fade;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`
const skidFS=`varying float alpha;
 void main(){gl_FragColor=vec4(.012,.012,.014,alpha);}`
function recycleGeo(n,extra){
 const g=new T.BufferGeometry()
 for(const [name,size] of Object.entries({position:3,...extra}))g.setAttribute(name,new T.BufferAttribute(new Float32Array(size*n),size).setUsage(T.DynamicDrawUsage))
 return g
}
export function effects(scene,L,t,reduced=false){
 const low=L.quality.value<1,rnd=random(618+t.index)
 const water=t.world===2,ash=t.world===3
 let fall=null
 if(water||ash){
  let n=water?(low?750:2440):750
  const g=recycleGeo(n*2,{seed:4})
  for(let i=0;i<n;i++){
   const x=rnd()*74,y=rnd()*27,z=rnd()*70,h=rnd(),c=rnd()
   for(let j=0;j<2;j++){
    g.attributes.position.setXYZ(i*2+j,x,y,z)
    g.attributes.seed.setXYZW(i*2+j,h,j,c,rnd())
   }
  }
  fall=new T.LineSegments(g,shader(L,airVS,airFS,{},{transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
  fall.frustumCulled=false;fall.renderOrder=7;fall.visible=!reduced;scene.add(fall)
 }
 const N=low?160:540,particles=Array.from({length:N},()=>({p:vec(),v:vec(),life:0}))
 const geom=recycleGeo(N,{drift:3,spec:4})
 const layer=shader({},cloudVS,cloudFS,{height:U(720)},{depthWrite:false,transparent:true})
 const points=new T.Points(geom,layer)
 points.frustumCulled=false;points.renderOrder=6;scene.add(points)
 const maxStrips=352,marks=recycleGeo(maxStrips*4,{fade:1}),ids=[]
 for(let j=0;j<maxStrips;j++){const v=j*4;ids.push(v,v+1,v+2,v+2,v+1,v+3)}
 marks.setIndex(ids)
 const tracks=new T.Mesh(marks,shader({},skidVS,skidFS,{},{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}))
 tracks.frustumCulled=false;tracks.renderOrder=1;scene.add(tracks)
 let cursor=0,burn=0,emit=0
 const prev=new Map()
 function particle(p,v,size,life,color,strength,k=1){
  const res=particles[cursor]
  res.p.copy(p);res.v.copy(v);res.life=life;res.max=life;res.size=size;res.opacity=strength;res.k=k
  geom.attributes.drift.setXYZ(cursor,color[0],color[1],color[2])
  cursor=(cursor+1)%N
 }
 function contact(r,wall=false){
   const f=frame(t,r.s,r.x)
   for(let j=0;j<(low?14:38);j++){
    const side=wall?Math.sign(r.x):Math.sign(r.dx)||1
    const base=shift(f.p,f.right,side*.95,f.u,.28,f.f,2*rnd()-1)
    const v=f.right.clone().multiplyScalar(-side*rnd()*4.63).addScaledVector(f.f,-8-rnd()*12)
    v.y+=rnd()*5-1
    particle(base,v,.047+rnd()*.081,.21+rnd()*.33,[5,.82,.04],1,2)
   }
 }
 function update(dt,states,height){
  layer.uniforms.height.value=height
  if(dt<=0)return
  emit+=dt
  const ready=emit>1/(low?29:51)
  if(ready)emit=0
  for(const a of states){
   const v=a.v,s=a.s,old=prev.get(a.id)
   const slide=abs(a.dx)>7.8||a.braking||a.stroke<-.046
   if(!a.air&&!a.respawn&&v>9&&(slide||water)&&Math.abs(s-states[0].s)<69){
    const ref=frame(t,s-1.42,a.x)
    const diff=old?s-old.s:0
    for(const side of [-1,1]){
     const p=shift(ref.p,ref.right,side*.82,ref.u,.036)
     if(ready){
      const rel=ref.f.clone().multiplyScalar(v*(.09+.18*rnd())).addScaledVector(ref.right,rnd()*1.7-.85)
      rel.y+=(water?1.35:.54)+rnd()*1.04
      const color=water?[.27,.39,.61]:[.44,.44,.47]
      particle(p,rel,water?1.24:.94,.36+rnd()*.34,color,water?.19:.25)
     }
     if(slide&&old&&diff>.1&&diff<3.41&&old.on){
      const i=burn*4
      for(const pin of [0,1])for(const w of [-1,1]){
       let pos=pin?p:old[side],j=i+pin*2+(w>0?1:0)
       const u=shift(pos,ref.right,w*.131)
       marks.attributes.position.setXYZ(j,u.x,u.y,u.z)
       marks.attributes.fade.setX(j,water?.22:.41)
      }
      marks.attributes.position.needsUpdate=marks.attributes.fade.needsUpdate=true
      burn=(burn+1)%maxStrips
     }
     if(!prev.has(a.id))prev.set(a.id,{})
     prev.get(a.id)[side]=p
    }
    const last=prev.get(a.id)
    last.s=s;last.on=slide
   }else if(old)old.on=false
  }
  let any=false
  const {position,drift,spec}=geom.attributes
  for(let i=0;i<N;i++){
   const pt=particles[i]
   if(pt.life<=0)continue
   any=true
   pt.life=max(0,pt.life-dt)
   const u=pt.life/pt.max
   pt.p.addScaledVector(pt.v,dt)
   if(pt.k===2)pt.v.y-=dt*12
   position.setXYZ(i,pt.p.x,pt.p.y,pt.p.z)
   spec.setXYZW(i,pt.k===2?pt.size:pt.size*(1.71-u*1.29),pt.opacity*u,pt.k,u)
  }
  points.visible=any
  if(any)position.needsUpdate=spec.needsUpdate=drift.needsUpdate=true
 }
 function clear(){
  particles.forEach(p=>p.life=0)
  geom.attributes.spec.array.fill(0);geom.attributes.spec.needsUpdate=true
  marks.attributes.fade.array.fill(0);marks.attributes.fade.needsUpdate=true
  prev.clear();burn=cursor=emit=0
 }
 return {update,clear,contact,fall}
}
