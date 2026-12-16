// The playground, recorded collisions and the cameras all use the same
// transform. No particles or animations depend on the time between draws.
import * as T from 'three'
import {vec,clamp,mix,ease,U,common,mesh,shader,random} from './lights.mjs'
import {vecUp} from './path.mjs'
import {cargo,deck} from './impact.mjs'
const {cos,sin,abs,min,max,exp,PI,atan2,sqrt,floor}=Math
const forward=vec(0,0,-1),across=vec(1,0,0)
const q=new T.Quaternion(),Yturn=new T.Quaternion().setFromAxisAngle(vecUp,PI)
const delta=vec(),roll=vec()
export function stuntCar(o,c,L,pack,time){
 const {x,s,y,center,spin,turn,dive,lean,stroke,air,rpm,boost,braking,pov}=c
 const {container,root,uniforms:u}=o
 q.set(c.qx,c.qy,c.qz,c.qw)
 container.position.set(x,deck,-s)
 container.quaternion.identity()
 root.quaternion.copy(q).multiply(Yturn)
 root.position.set(0,-center,0).applyQuaternion(q)
 root.position.y+=y
 const f=forward.clone().applyQuaternion(q)
 const right=across.clone().applyQuaternion(q)
 const hub=vec(x,deck+y,-s)
 const p=hub.clone().addScaledVector(vecUp,-center)
 if(u.hub){
  u.hub.value.copy(hub)
  let n=0
  for(const a of pack.dents)if(a.id===c.id&&a.at<=time&&n<3){
    delta.set(a.x,a.y,a.z).applyQuaternion(q).add(hub)
    u.dents.value[n++].set(delta.x,delta.y,delta.z,a.amount)
  }
  for(;n<3;n++)u.dents.value[n].w=0
 }
 o.tune({spin,lean,dive,stroke,brake:Number(braking),air,pov,rpm,boost,wheelAngle:turn*.32})
 o.footprint.rotation.set(-PI*.5,0,atan2(-f.x,-f.z))
 o.footprint.position.y=.019
 if(L){
  L.station.value=s;L.across.value=x
  L.focusP.value.copy(p);L.focusR.value.copy(across);L.focusF.value.copy(forward)
  L.focusH.value=air;L.speed.value=c.v;L.braking.value=Number(braking)
 }
 return {p,f:forward,right:across,u:vecUp,grade:0,hub,axis:f}
}
export function arenaCamera(camera,rig,pack,aim,c,mode,time,dt,kind,reduced){
 const {p,hub}=aim
 const narrow=clamp(1.38-camera.aspect,0,1)
 const photo=kind==='finish',tv=kind==='replay'&&mode===4
 const age=pack.first<0?-100:time-pack.first
 const active=age>=0
 const follow=kind==='replay'&&c.id
 const pull=follow?1:ease(-35,0,c.s-pack.track.run)
 const open=active?ease(-.02,.92,age):0
 const raised=mode===1
 const wait=dt<=0||abs(rig.prev-c.s)>17||rig.mode!==mode||photo
 rig.mode=mode;rig.prev=c.s
 const tracking=reduced?0:1
 const vx=wait?1:1-exp(-max(0,dt)*12)
 let x=c.x,y=hub.y-.22,s=c.s
 let angle=0,look=1,dist=12.3,alt=8.5,fov=57.4+narrow*16
 if(tv){
   const before=pack.track.run-c.s
   if(!follow&&!active&&before>22){
    angle=before>84?.38:2.47
    dist=9.4+narrow*6
    look=0;alt=2.12
    fov=35+narrow*15
   }else if(!follow&&age<1.46){
    angle=-1.263+.19*max(0,age)
    dist=10.5+narrow*4.58;look=.1;alt=2.29+1.54*clamp(age,0,1)
    fov=48.2+narrow*12
   }else{
    angle=tracking*(.58+min(4.5,max(0,age-1.6))*.3)
    alt=8.6;dist=13.2+narrow*4.4;fov=47+narrow*16
   }
 }else if(photo){
   angle=.54
   alt=5.56;dist=9.64+narrow*5;look=.16
   fov=42+narrow*16
 }else{
   const chase=raised?8.26:6.54
   dist=chase+narrow*1.83+pull*1.37+open*(raised?7.77:3.37)
   alt=(raised?4.1:2.55)+narrow*.54-.4+pull*(raised?3.5:2)+open*(raised?7.11:5.76)
   look=(raised?6.48:7.31)-pull*3.86-open*(raised?2.36:2.99)
   fov=(raised?60:55.8)+narrow*17+min(1,c.v/66)*3.1*tracking+open*4
   if(follow){dist=11+narrow*3;alt=7;look=.3}
 }
 // Preserve a horizontal horizon as vehicles tumble. The live angle
 // remains aligned with the direction arrow, including a full turn.
 if(!tv&&!photo){
  if(wait||!Number.isFinite(rig.crashY))rig.crashY=y
  rig.crashY=mix(rig.crashY,y,vx)
  y=max(y-1.22,rig.crashY)
 }
 const shake=tv||reduced||photo?0:rig.bump
 rig.bump*=exp(-max(dt,0)*12)
 const cx=x+sin(angle)*dist+sin(time*127)*.16*shake
 const cz=-s+cos(angle)*dist
 camera.position.set(cx,y+alt+.16*shake*cos(time*76),cz)
 if(s>pack.track.open-12){
   camera.position.x=clamp(cx,-53,53)
   if(tv&&cz< -pack.track.total+2)camera.position.z=-pack.track.total+2
 }
 delta.set(x,y,-s-look)
 if(photo&&camera.aspect>1.17)delta.addScaledVector(roll.set(cos(angle),0,-sin(angle)),-1.62)
 camera.up.copy(vecUp)
 camera.lookAt(delta)
 if(abs(camera.fov-fov)>.007){camera.fov=fov;camera.updateProjectionMatrix()}
 camera.updateMatrixWorld()
}
const crateVS=`
 varying vec3 vP,vN,local;
 varying vec2 tc;
 void main(){
   vP=(modelMatrix*vec4(position,1.)).xyz;
   vN=normalize(mat3(modelMatrix)*normal);
   local=position;tc=uv-.5;
   gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
 }`
const crateFS=common+`
 varying vec3 vP,vN,local;
 varying vec2 tc;
 uniform float core;
 float strip(float u,float w){
  float aa=min(.032,fwidth(u)*.71)+.001;
  return 1.-smoothstep(w-aa,w+aa,abs(u));
 }
 void main(){
   vec3 N=normalize(vN),V=normalize(cameraPosition-vP);
   float vis=shadow(vP,N);
   vec2 r=abs(tc);
   float edge=max(r.x,r.y);
   float rim=smoothstep(.35,.38,edge);
   float stud=strip(length(r-.403),.024);
   float brace=strip(abs(tc.x)-abs(tc.y),.046)*smoothstep(.21,.24,edge);
   float ring=strip(r.x+r.y-.251,.014);
   float neon=strip(edge-.33,.007)+strip(edge-.443,.016)+ring;
   float plating=strip(edge-.375,.022);
   float mark=strip(r.y+abs(tc.x-.074)-.113,.027)+strip(r.y+abs(tc.x+.074)-.113,.027);
   if(core<.5)mark=strip(abs(tc.x-.37*tc.y)-.072,.027)*strip(r.y,.102);
   vec3 tint=mix(vec3(.016,.413,.59),vec3(1.,.51,.017),core);
   vec3 base=mix(tint*.55,vec3(.034,.042,.058),max(rim,brace));
   base=mix(base,vec3(.4,.43,.48),max(stud,plating));
   base=mix(base,vec3(.014,.019,.027),1.-smoothstep(.245,.264,r.x+r.y));
   float ao=.64+.36*smoothstep(0.,1.41,vP.y-10.);
   vec3 reflection=skyLight(reflect(-V,N),mix(3.6,1.3,plating));
   vec3 hot=mix(vec3(.081,1.43,2.4),vec3(2.64,.844,.017),core);
   vec3 c=base*(diffuseLight(N,vis)+headlights(vP))+.178*reflection*(.41+rim);
   c+=sunlight*pow(SAT(dot(N,normalize(V+sun))),94.)*.56*vis;
   c+=hot*(.42+.44*core+night*.31)*(neon+.91*mark);
   gl_FragColor=vec4(fogged(c*ao,vP),1.);
 }`
const floorVS=`
 varying vec2 coord;
 void main(){
   coord=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`
const shadowFS=`
 varying vec2 coord;
 void main(){
  vec2 p=max(vec2(0.),abs(coord)-.197);
  gl_FragColor=vec4(.001,.003,.006,.42*exp(-dot(p,p)*37.));
 }`
function chamfer(size){
 const radius=size*.5
 const g=new T.BoxGeometry(size,size,size,4,4,4)
 const {position,normal}=g.attributes
 const p=vec(),m=vec()
 for(let j=0;j<position.count;j++){
   p.fromBufferAttribute(position,j)
   for(const axis of ['x','y','z'])if(abs(abs(p[axis])-radius*.5)<.055)p[axis]=Math.sign(p[axis])*(radius-.093)
   m.copy(p).clampScalar(-radius+.099,radius-.099)
   p.sub(m).normalize()
   normal.setXYZ(j,p.x,p.y,p.z)
   m.addScaledVector(p,.099)
   position.setXYZ(j,m.x,m.y,m.z)
 }
 return g
}
const traceFS=`
 varying vec2 coord;
 uniform float t;
 void main(){
  vec2 q=coord*2.;
  float r=length(q);
  float aa=max(.002,fwidth(r));
  float a=.68*(1.-smoothstep(.008,.008+aa,abs(r-.55)));
  float pulse=1.-smoothstep(.0,.034,abs(r-.51-.13*fract(t*1.66)));
  gl_FragColor=vec4(vec3(.20,1.67,2.46),clamp(a+.18*pulse,0.,1.));
 }`
// The directional cue remains legible even when a vehicle crosses the ring.
// Keep the ring on the street but composite just the small arrow above it.
const aimFS=`
 varying vec2 coord;
 void main(){
  vec2 q=coord*2.;
  float d=abs(q.y+abs(q.x)*.69-.796);
  d=max(abs(q.x)-.191,d-.053);
  d=min(d,max(abs(q.x)-.147,abs(q.y+abs(q.x)*.69-.65)-.032));
  float w=max(.002,fwidth(d));
  if(d>.018+w)discard;
  float edge=smoothstep(-w,w,d);
  float mask=1.-smoothstep(.012,.012+w,d);
  gl_FragColor=vec4(mix(vec3(.35,2.38,2.98),vec3(.002,.04,.05),edge),.92*mask);
 }`
export function arenaPieces(scene,L,t){
 const boxes=cargo(t)
 const shape=chamfer(boxes[0].size)
 const material=[0,1].map(core=>shader(L,crateVS,crateFS,{core:U(core)}))
 const ground=shader({},floorVS,shadowFS,{},{transparent:true,depthWrite:false})
 const plane=new T.PlaneGeometry(3.52,3.52)
 const set=boxes.map(c=>{
  const o=mesh(scene,shape,material[+c.gold],true,false,3)
  const shade=mesh(scene,plane,ground,false,false)
  shade.rotation.x=-PI*.5
  return {o,shade}
 })
 const pulse=shader({},floorVS,traceFS,{t:U(0)},{transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 const guide=mesh(scene,new T.PlaneGeometry(12,12),pulse,false,false)
 guide.renderOrder=10
 const pointer=mesh(scene,guide.geometry,shader({},floorVS,aimFS,{},{transparent:true,depthTest:false,depthWrite:false}),false,false)
 pointer.renderOrder=18
 const sparks=shatter(scene,L)
 // Submit the otherwise hidden effects once with empty draw ranges so
 // the renderer prepares all five shader programs before the first hit.
 let warm=true
 guide.frustumCulled=pointer.frustumCulled=false
 return (pack,active,props,time,kind)=>{
  const items=props.cargo||pack.boxes
  for(let i=0;i<set.length;i++){
   const {o,shade}=set[i],c=items[i]
   o.visible=active
   shade.visible=active&&c.y<1.37
   if(!active)continue
   o.position.set(c.x,c.y+deck,-c.s)
   o.quaternion.set(c.qx,c.qy,c.qz,c.qw)
   if(shade.visible)shade.position.set(c.x,deck+.022,-c.s)
  }
  const r=pack.player
  pointer.visible=guide.visible=active&&pack.first>=0&&pack.charges>0&&kind==='drive'
  if(guide.visible){
    guide.geometry.setDrawRange(0,6)
    guide.position.set(r.x,deck+.065,-r.s)
    guide.rotation.set(-PI/2,0,-pack.aim,'XYZ')
    pointer.position.copy(guide.position);pointer.quaternion.copy(guide.quaternion)
    pulse.uniforms.t.value=L.reduced.value?0:time
  }
  if(warm&&!guide.visible){
   pointer.visible=guide.visible=true
   guide.geometry.setDrawRange(0,0)
  }
  sparks(active?pack.breaks:[],time,!!L.reduced.value,warm)
  warm=false
 }
}


// Small tumbling metal and glass pieces are lit in 3D. A second pass
// draws the hot streaks. Every trajectory is a function of impact time,
// so reverse seeks, a still photograph and normal playback agree.
const chipVS=`
 attribute vec4 tone;
 varying vec4 light;
 varying vec3 vP;
 void main(){
  light=tone;vP=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`
const chipFS=common+`
 varying vec4 light;
 varying vec3 vP;
 void main(){
  vec3 N=normalize(cross(dFdx(vP),dFdy(vP)));
  vec3 r=reflect(normalize(vP-cameraPosition),N);
  vec3 c=light.rgb*(.18+abs(dot(N,sun))*sunlight*.43+skylight*.69);
  c+=skyLight(r,1.)*.37+sunlight*pow(SAT(dot(r,sun)),68.);
  gl_FragColor=vec4(c,1.);
 }`
const streakFS=`
 varying vec4 light;
 void main(){gl_FragColor=light;}
`
const smokeVS=`
 attribute vec4 params;
 varying vec4 dust;
 uniform float height;
 void main(){
  vec4 a=viewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*a;
  gl_PointSize=min(480.,height*projectionMatrix[1][1]*params.x/max(1.,-a.z));
  dust=params;
 }`
const smokeFS=`
 varying vec4 dust;
 float hash(vec2 p){return fract(sin(dot(mod(p,4096.),vec2(79.32,88.89)))*33791.19);}
 float n(vec2 p){
  vec2 i=floor(p),u=fract(p);u*=u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),u.x),u.y);
 }
 void main(){
  vec2 p=gl_PointCoord-.5;
  float r=length(p);
  if(r>.5)discard;
  float opacity=dust.y;
  vec3 c;
  if(dust.z<0.){
    float d=exp(-r*r*39.);
    c=mix(vec3(.71,.238,.012),vec3(3.43,1.76,.46),d);
    opacity*=d;
  }else{
    vec2 k=p*5.+vec2(dust.w,dust.z*1.7);
    float m=n(k)*.57+n(2.07*k)*.32+n(4.09*k)*.11;
    opacity*=(1.-smoothstep(.03,.46,r))*(.36+m);
    c=mix(vec3(.046,.052,.064),vec3(.39,.406,.435),m+.21-p.y);
  }
  gl_FragColor=vec4(c,opacity);
 }`
function shatter(scene,L){
 const stream=(maxSize,fragment,bright)=>{
  const geometry=new T.BufferGeometry()
  const pos=new T.BufferAttribute(new Float32Array(maxSize*18),3)
  const tint=new T.BufferAttribute(new Float32Array(maxSize*24),4)
  geometry.setAttribute('position',pos);geometry.setAttribute('tone',tint)
  const mat=shader(L,chipVS,fragment,{},bright?{transparent:true,blending:T.AdditiveBlending,depthWrite:false}:{})
  let count=0
  const obj=mesh(scene,geometry,mat,false,false)
  obj.renderOrder=bright?8:2;obj.frustumCulled=false
  const add=(x,y,z,ax,ay,az,bx,by,bz,R,G,B,A)=>{
   if(count>=pos.count)return
   for(const j of [0,1,2,2,1,3]){
    const a=j%2?1:-1,b=j>1?1:-1
    const tip=bright?(a<0?.12:.65):a<0?.4:1
    pos.setXYZ(count,x+ax*a+bx*b*tip,y+ay*a+by*b*tip,z+az*a+bz*b*tip)
    tint.setXYZW(count++,R,G,B,A)
   }
  }
  return {add,flush(warm){
    obj.visible=warm||count>0
    if(count)pos.needsUpdate=tint.needsUpdate=true
    geometry.setDrawRange(0,count)
    count=0
  }}
 }
 const sparks=stream(680,streakFS,true),chips=stream(318,chipFS,false)
 const smoke=new T.BufferGeometry()
 const positions=new T.BufferAttribute(new Float32Array(256*3),3),params=new T.BufferAttribute(new Float32Array(256*4),4)
 smoke.setAttribute('position',positions);smoke.setAttribute('params',params)
 const fog=shader({},smokeVS,smokeFS,{height:U(940)},{transparent:true,depthWrite:false})
 const points=new T.Points(smoke,fog)
 points.frustumCulled=false;points.renderOrder=6;scene.add(points)
 points.onBeforeRender=(renderer)=>{fog.uniforms.height.value=renderer.domElement.height}
 let n=0
 function puff(x,y,z,a,b,c,d){
   if(n>=256)return
   positions.setXYZ(n,x,y,z);params.setXYZW(n++,a,b,c,d)
 }
 return (events,time,reduced,warm)=>{
  n=0
  for(let i=events.length-1;i>=0;i--){
   const e=events[i],t=time-e.at
   if(t<0)continue
   if(t>3.9)break
   const rand=random((i+3)*95971+floor(e.at*120))
   const energy=min(1,e.power/43),px=e.x,py=deck+min(3,e.y),pz=-e.s
   const life=t/.115
   if(!reduced&&life<1)puff(px,py,pz,2.44*energy+1.23,(.42+.24*energy)*(1-life),-1,0)
   if(t<1.53){
    const qty=(reduced?2:6)+floor(energy*(reduced?2:10))
    for(let j=0;j<qty;j++){
     const a=rand()*6.283,dist=rand()*1.7
     const f=t/1.53
     const size=.27+rand()*.36
     const y=py+rand()*.45+(1.6+rand()*1.43)*t
     puff(px+sin(a)*dist*t+t*.53,y,pz+cos(a)*dist*t,size+f*1.77,(.052+energy*.128)*(1-f)**2,t,i+j*.719)
    }
   }
   if(reduced)continue
   const r=random(72499+i*11113)
   const rays=8+floor(energy*39)
   if(t<.78)for(let k=0;k<rays;k++){
    const a=6.283*r(),v=(5.4+16*r())*(.62+energy*.65)
    const vx=sin(a)*v,vz=cos(a)*v,vy=r()*11-2.88
    const age=t/(.23+.55*r())
    const Y=py+vy*t-t*t*11.4
    if(age>=1||Y<deck)continue
    const w=.006+r()*.014
    const q=.004+r()*.009
    const R=e.kind===1?.37:4.7,G=e.kind===1?2.16:(.61+.84*r()),B=e.kind===1?4.7:.083
    sparks.add(px+vx*t,Y,pz+vz*t,vx*q,(vy-22.8*t)*q,vz*q,w*cos(a),w,-w*sin(a),R,G,B,1-age)
   }
   const k=random(9177741+821*i)
   const bits=4+floor(energy*19)
   for(let j=0;j<bits;j++){
    const a=k()*6.283,d=(2.7+12*k())*(.55+energy*.87)
    const vy=1.84+k()*10.4
    const ttl=1.78+k()*2
    const contact=(vy+sqrt(vy*vy+37.8*(py-deck)))/18.9
    const after=max(0,t-contact)
    const height=py+vy*t-9.45*t*t
    const hop=after>0?max(0,after*vy*.32-9.45*after*after):0
    const dist=d*(min(contact,t)+.48*(1-exp(-after*1.73)))
    const sx=(.036+.089*k())*clamp((ttl-t)*4,0,1)
    const sy=sx*(.17+.38*k()),axis=a+t*12,tilt=(3+k()*15)*t
    if(t>ttl)continue
    const glass=k()>.46
    const x=px+sin(a)*dist,y=max(deck+.037,height)+hop,z=pz+cos(a)*dist
    chips.add(x,y,z,cos(axis)*sx,sin(tilt)*sx*max(.18,1-after*3),sin(axis)*sx,-sin(axis)*sy,cos(tilt)*sy,cos(axis)*sy,
       glass?.144:.047,glass?.272:.042,glass?.37:.057,1)
   }
  }
  sparks.flush(warm);chips.flush(warm)
  points.visible=warm||n>0
  if(n)positions.needsUpdate=params.needsUpdate=true
  smoke.setDrawRange(0,n)
 }
}
