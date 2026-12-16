// Impact is a closed stunt course. Its cars and cargo use the same metre,
// second and 120 Hz clock as the race, with a separate rigid-body world.
import {World,Body,Box,Vec3,Plane,Material,ContactMaterial,SAPBroadphase} from 'cannon-es'
import {STEP} from './course.mjs'
import {performanceData} from './drivers.mjs'

const {abs,min,max,cos,sin,PI,round,floor,hypot,atan2}=Math
const clip=(x,l,h)=>max(l,min(x,h))
const mix=(a,b,t)=>a+(b-a)*t
const unit=(x,y,z)=>new Vec3(x,y,z)
const none=()=>{}
const maxTicks=120*38
export const deck=10
export const bay=51
export const width=62
export const arenas=[
 {name:['Lac de verre','Glass lake'],run:154,boost:0,levels:[4500,13500,22500],
   lanes:[[0,1,16,6,0],[11,-1,18,6,2]],
   stacks:[[-12,19,3],[2,22,3],[16,18,2],[-29,26,2],[31,22,2],[0,38,2]]},
 {name:['Les Carrières','The quarry'],run:169,boost:-5,levels:[7500,22000,39000],
   lanes:[[0,-1,21,5,2],[15,1,14,7,0],[26,-1,19,5,-2]],
   stacks:[[-6,7,2],[7,7,2],[-19,34,3],[18,35,3],[0,41,3],[-32,-5,2],[31,2,2]]},
 {name:['Quai 7','Pier 7'],run:176,boost:5,levels:[12000,27000,46000],
   lanes:[[0,1,24,5,-1],[9,-1,22,6,2],[17,1,17,6,4],[32,-1,13,5,-1]],
   stacks:[[-15,24,2],[1,24,3],[15,24,2],[-24,41,3],[24,41,3],[0,46,2]]},
 {name:['Point de fusion','Melting point'],run:189,boost:0,levels:[23000,47000,74000],
   lanes:[[0,-1,26,6,0],[10,1,21,6,-3],[26,1,19,7,3],[36,-1,25,6,1]],
   stacks:[[-18,18,3],[-6,18,2],[6,18,2],[18,18,3],[0,44,3],[26,44,2],[-26,44,2]]}
]
export function stadium(i){
 const world=i-16,spec=arenas[world],run=spec.run,open=run-36,total=run+bay+7
 const m=total+221,zeros=new Float64Array(m)
 return {index:i,world,level:0,total,open,run,deck,width,impact:true,spec:{...spec,medals:[...spec.levels].reverse()},
  pads:[{pos:run-82,x:spec.boost}],checks:[0,total],bends:[],jumps:[],curve:zeros,heading:zeros,wx:zeros,
  wz:Float64Array.from({length:m},(_,j)=>j),elevation:zeros}
}
export const medalsFor=(i,points)=>arenas[i-16].levels.filter(n=>points>=n).length
const heights=[.611,.634,.66,.68,.728,.712,.70,.611]
const lengths=[4.45,4.36,4.86,4.88,4.82,4.22,4.60,4.62]
const car=(id,model,color)=>({
 id,model,color,center:heights[model],x:0,s:0,y:heights[model],air:0,vy:0,dx:0,v:0,turn:0,
 spin:0,lean:0,dive:0,stroke:0,rpm:1060,gear:1,braking:false,boost:0,clock:0,ticks:0,tow:0,respawn:0,
 qx:0,qy:0,qz:0,qw:1,points:0,damage:0,active:false,released:0,dirty:0,peak:0
})
function traffic(t){
 const list=[]
 const models=[3,4,0,2,1,5,6]
 for(const [row,[z,direction,pace,count,shift]] of t.spec.lanes.entries()){
  for(let j=0;j<count;j++){
   const k=list.length
   const c=car(1+k,models[(k*3+t.world*2)%7],(k*5+t.world*3+1)%8)
   Object.assign(c,{row,home:t.run+z,leg:direction,speed:pace,offset:shift+width*2*j/count})
   c.s=c.home;c.v=pace;c.gear=2;c.rpm=1180+pace*138
   c.qy=-direction*.7071067811865476;c.qw=.7071067811865476
   list.push(c)
  }
 }
 return list
}
// Pyramid stacks alternate reinforced blue modules with an amber core.
// Leave a narrow seam between rows to avoid preloading the contact solver.
export function cargo(t){
 const boxes=[]
 for(const [index,[x,z,n]] of t.spec.stacks.entries()){
  for(let row=0;row<n;row++)for(let j=0;j<n-row;j++){
   const gold=row===n-1
   const size=1.79
   const y=(row+.5)*(size+.003)
   const pos=x+(j-(n-row-1)/2)*(size+.042)
   boxes.push({id:boxes.length,x:pos,s:t.run+z,y,homeX:pos,homeY:y,homeS:t.run+z,
     group:index,size,gold,active:false,qx:0,qy:0,qz:0,qw:1})
  }
 }
 return boxes
}
function resetLane(c,t){
 const x=c.offset+c.speed*t*c.leg
 c.x=x-width*2*floor((x+width)/(width*2))
}
function runup(r,boost,steer,brake,gas){
 const car=performanceData[r.model]
 const before=r.v
 r.turn=mix(r.turn,steer,.137)
 r.braking=brake
 r.boost=max(0,r.boost-STEP)
 const vmax=brake||!gas?0:r.boost>0?car.nitro:car.top
 const accel=brake?car.brake:!gas?5:r.boost?36:car.power
 r.v+=clip(vmax-r.v,-accel*STEP,accel*STEP)
 r.dx+=STEP*(r.turn*car.grip*min(1,r.v/20)-r.dx*1.91)
 r.x+=r.dx*STEP
 if(abs(r.x)>10.36){
  r.x=Math.sign(r.x)*10.36
  r.dx*=-.23
  r.v=max(0,r.v-abs(r.dx)*.74)
 }
 const prev=r.s
 r.s+=r.v*STEP
 const hit=r.s>=boost.pos&&prev<boost.pos&&abs(r.x-boost.x)<3.65
 if(hit)r.boost=1.83
 const a=-atan2(r.dx,max(13,r.v))*.61-r.turn*.041
 r.qy=sin(a*.5);r.qw=cos(a*.5)
 r.dive=mix(r.dive,-clip((r.v-before)*3.9,-1,1)*.025,.095)
 r.lean=mix(r.lean,-r.turn*.044,.104)
 r.spin+=r.v*STEP/.345
 r.peak=max(r.peak,hypot(r.v,r.dx))
 r.gear=r.model===6?1:clip(1+floor(r.v/12.6),1,7)
 r.rpm=r.model===6?864+73*r.v:min(8100,(r.v+1.4)*[587,294,194,143,117,95,80][r.gear-1])
 r.rpm=max(975,r.rpm)
 return hit
}
function arrival(t){
 const r=car(0,0,0)
 let n=0
 while(r.s<t.run&&n<850){runup(r,t.pads[0],0,false,true);n++}
 return n*STEP
}
export function impactPack(t,options,seed=434){
 const player=car(0,options.driver,options.color)
 const list=[player,...traffic(t)]
 const target=arrival(t)
 const p={mode:'impact',track:t,seed,race:true,list,player,order:list,rank:1,seconds:0,clock:0,tier:options.tier,assist:options.assist,
  target,boxes:cargo(t),breaks:[],dents:[],tape:'',hits:0,cores:0,cells:0,chain:0,streak:0,
  score:0,damage:0,bonus:0,charges:1,used:0,aim:0,first:-1,flash:0,slowUntil:0,blockUntil:0,wasDown:false,
  last:-4,resumeAt:0,bodies:null,pulses:0}
 for(let i=1;i<list.length;i++)resetLane(list[i],-target)
 return p
}
export function slowdown(p,reduced){
 if(reduced||p.first<0)return 1
 return p.clock<p.slowUntil?.32:p.clock<p.slowUntil+.34?.32+2*(p.clock-p.slowUntil):1
}
function bodyAt(world,shape,point,mass,mat,type=0){
 const o=new Body({shape,mass,material:mat,position:point,allowSleep:true,sleepSpeedLimit:.24,sleepTimeLimit:.45,
    linearDamping:type===1?.149:.114,angularDamping:.61})
 o.tag=type
 world.addBody(o)
 return o
}
function placeCar(o,c){
 o.position.set(c.x,c.y,-c.s)
 o.quaternion.set(c.qx,c.qy,c.qz,c.qw)
 o.velocity.set(c.id?c.speed*c.leg:c.dx,0,c.id?0:-c.v)
 o.angularVelocity.set(0,0,0)
 o.aabbNeedsUpdate=true
}
function build(p){
 const t=p.track
 const world=new World({gravity:unit(0,-14.5,0),allowSleep:true})
 world.broadphase=new SAPBroadphase(world)
 world.solver.iterations=9
 world.solver.tolerance=.00001
 const asphalt=new Material('asphalt'),shell=new Material('vehicle'),crate=new Material('cargo'),rail=new Material('rail')
 for(const [a,b,friction,restitution] of [
  // The solver bounds each contact's tangent impulse directly. Convert
  // a per-second sliding resistance to the fixed step for four contact points.
  [asphalt,shell,.59*STEP/4,.14],[asphalt,crate,.66*STEP/4,.18],[shell,shell,.118,.365],
  [shell,crate,.085,.38],[crate,crate,.017,.19],[shell,rail,.168,.34],[crate,rail,.084,.32]
 ])world.addContactMaterial(new ContactMaterial(a,b,{friction,restitution,contactEquationStiffness:1e8,contactEquationRelaxation:3}))
 const ground=bodyAt(world,new Plane(),unit(0,0,0),0,asphalt)
 ground.quaternion.setFromEuler(-PI*.5,0,0)
 const wall=(x,z,w,d)=>bodyAt(world,new Box(unit(w*.5,2.1,d*.5)),unit(x,1.8,-z),0,rail,3)
 wall(0,t.total+2,width*2+10,4)
 for(const side of [-1,1]){
  // Moving convoys enter through open tunnels and exit the stage. A
  // second rail behind each tunnel catches deflected cars.
  wall(side*(width+4.8),(t.open+t.total)/2,4,t.total-t.open+8)
  wall(side*(width*.5+6),t.open-1,width-12,2)
  wall(side*12.98,(t.open-12)/2,2,t.open+12)
 }
 wall(0,-10,28,2)
 const queue=[]
 const touched=e=>{
  const c=e.contact,a=c.bi,b=c.bj
  if(!a.tag||!b.tag||a.tag===3&&b.tag===3)return
  const firstTouch=!p.player.active&&(a.item===p.player||b.item===p.player)
  // Very shallow, high-speed side contacts can have a near-zero normal
  // component. Account for the scrape before a loose module rolls away.
  const impulse=max(firstTouch?max(3,p.player.v*.116):0,abs(c.getImpactVelocityAlongNormal()))
  if(impulse<2.6)return
  if(a.tag===1&&b.tag===1&&e.target!==a)return
  const point=a.position.vadd(c.ri)
  queue.push({a,b,impulse,point})
 }
 const cars=p.list.map(c=>{
  const m=performanceData[c.model].mass*(c.id?1:1.55)
  const o=bodyAt(world,new Box(unit(.973,c.center,lengths[c.model]*.488)),unit(0,c.center,0),m,shell,1)
  o.item=c
  placeCar(o,c)
  o.addEventListener('collide',touched)
  return o
 })
 const boxes=p.boxes.map(c=>{
  const s=c.size/2,o=bodyAt(world,new Box(unit(s,s,s)),unit(c.x,c.y,-c.s),c.gold?.26:.394,crate,2)
  o.item=c
  o.addEventListener('collide',e=>{if(e.body.tag!==1&&(e.body.tag===3||e.contact.bi===o))touched(e)})
  o.sleep()
  return o
 })
 p.startTime=p.clock
 p.bodies={world,cars,boxes,queue}
}

function combo(p){
 return 1+.25*min(8,max(0,p.chain-1))
}
function arm(p){
 if(p.first>=0)return
 p.first=p.clock;p.end=p.clock+6.6;p.slowUntil=p.clock+.67
 p.aim=0;p.blockUntil=p.clock+.13
}
function score(p,c,amount,kind){
 const now=p.clock
 p.chain=now-p.last<1.24?p.chain+1:1
 p.last=now;p.streak=max(p.streak,p.chain)
 const multi=combo(p)
 const total=round(amount*multi/10)*10
 p.damage+=amount;p.score+=total
 p.bonus=p.score-p.damage
 p.player.points=p.player.score=p.score
 if(kind===1)p.hits++
 else if(c.gold)p.cores++
 else p.cells++
 if(p.charges+p.used<3&&(kind===2&&c.gold||kind===1&&p.hits%4===0))p.charges++
 if(p.first>=0)p.end=min(p.first+10.2,max(p.end,now+2.7))
 return total
}
function dent(p,o,power,point){
 if(power<5)return
 const c=o.item
 if(!c||o.tag!==1||p.clock-(c.dirty||0)<.13||c.damage>=3)return
 const local=o.pointToLocalFrame(point)
 const amount=clip((power-3)/42,.117,1)
 p.dents.push({id:c.id,at:p.clock,x:clip(local.x,-.94,.94),y:clip(local.y,-.32,.37),z:clip(local.z,-2.16,2.16),amount})
 c.dirty=p.clock;c.damage++
}
function awaken(p,o,impulse,point,near=false){
 const c=o.item
 if(!c)return 0
 if(o.tag===1)dent(p,o,impulse,point)
 if(c.active)return 0
 c.active=true;c.released=p.clock
 o.wakeUp()
 if(o.tag===1){
  const k=min(1,impulse/52)
  const side=(o.position.x-point.x||c.id%2-.5)>0?1:-1
  // Restore some vertical energy lost by the coarse box representation
  // of a flexible bumper. Hard glancing hits can roll a vehicle over.
  o.velocity.y=clip(o.velocity.y+(c.id?3.9:2.52)*k,-1,12)
  o.angularVelocity.z+=side*k*(c.id?3.92:1.75)
  if(!c.id){arm(p);return 0}
  return score(p,c,round((720+min(52,impulse)*26)*(near?.83:1)/10)*10,1)
 }
 return score(p,c,c.gold?1410:round((212+min(39,impulse)*7)/10)*10,2)
}
function burst(p,a,b,point,power,credit,kind=0){
 const now=p.clock
 if(p.breaks.length>230)return
 if(!kind&&!credit&&now-p.flash<.116)return
 p.breaks.push({at:now,x:point.x,y:max(.13,point.y),s:-point.z,power:clip(power,3,68),credit,kind,
   id:a?.tag===1?a.item.id:b?.tag===1?b.item.id:-1,
   row:p.chain,total:p.score,multi:combo(p),hits:p.hits,cores:p.cores,charges:p.charges})
 p.flash=now
}
function collisions(p,emit){
 const {queue}=p.bodies
 let force=0,credit=0
 for(const {a,b,impulse,point} of queue){
  if(!a.item?.active&&!b.item?.active&&a.item!==p.player&&b.item!==p.player)continue
  const n=awaken(p,a,impulse,point)+awaken(p,b,impulse,point)
  const gold=a.item?.gold||b.item?.gold
  credit+=n
  if(n||impulse>5){
   force=max(force,impulse)
   burst(p,a,b,point,impulse,n,gold?2:0)
  }
 }
 queue.length=0
 if(force>6&&p.clock>=(p.clangAt||0)){
  p.clangAt=p.clock+.098
  emit('crash',p.player,force)
 }
 if(credit&&p.clock>=(p.cheerAt||0)){
  p.cheerAt=p.clock+.21
  emit('chain',p.player,credit)
 }
}
function rebound(p,emit){
 const {cars,boxes}=p.bodies,body=cars[0],r=p.player
 if(!p.charges||p.clock<p.blockUntil)return
 p.charges--;p.used++
 const vx=sin(p.aim),vz=-cos(p.aim)
 body.wakeUp()
 body.velocity.set(vx*30+body.velocity.x*.126,5.28,vz*30+body.velocity.z*.126)
 body.angularVelocity.scale(.3,body.angularVelocity)
 body.angularVelocity.x+=2.72*vz
 body.angularVelocity.z-=2.72*vx
 p.blockUntil=p.clock+.61;p.slowUntil=p.clock+.255
 p.end=min(p.first+10.2,max(p.end,p.clock+3.1))
 let n=0
 for(const o of [...cars.slice(1),...boxes]){
  const dir=o.position.vsub(body.position)
  const dist=max(.37,dir.length())
  if(dist>=7.8||dir.y< -4)continue
  const k=(1-dist/7.8)
  const f=(o.tag===1?15:19)*k
  if(f>4.5)n+=awaken(p,o,f,body.position,true)
  if(!o.item.active)continue
  o.wakeUp()
  o.velocity.x+=(dir.x/dist+.44*vx)*f
  o.velocity.y+=k*5
  o.velocity.z+=(dir.z/dist+.44*vz)*f
  o.angularVelocity.x+=dir.z/dist*k*2.88
 }
 burst(p,body,null,body.position,54,n,1)
 p.pulses++
 emit('pulse',r,n)
}
function limit(o){
 const v=o.velocity,w=o.angularVelocity
 v.y=min(v.y,o.tag===1?13.5:18.5)
 const speed=v.lengthSquared(),turn=w.lengthSquared()
 if(speed>94*94)v.scale(94/Math.sqrt(speed),v)
 if(turn>11*11)w.scale(11/Math.sqrt(turn),w)
}
function read(o,c,model=false){
 const a=o.position,q=o.quaternion
 c.x=a.x;c.s=-a.z;c.y=a.y
 c.qx=q.x;c.qy=q.y;c.qz=q.z;c.qw=q.w
 if(model){
  const u=o.velocity
  c.v=hypot(u.x,u.z)
  c.dx=u.x;c.vy=u.y;c.air=max(0,c.y-c.center)
  c.peak=max(c.peak,c.v)
  c.rpm=max(953,min(8110,c.v*138))
  c.gear=clip(1+floor(c.v/14),1,7)
  c.spin+=c.v*STEP/.345
  c.lean*=.946;c.dive*=.965;c.turn*=.93
  c.boost=0;c.braking=true
 }
}
function physics(p,dt,emit){
 const {world,cars,boxes}=p.bodies
 const r=p.player
 for(let i=1;i<cars.length;i++){
  const c=p.list[i]
  if(c.active)continue
  resetLane(c,p.clock-p.target-dt)
  placeCar(cars[i],c)
 }
 world.broadphase.dirty=true
 world.step(dt)
 if(!r.active&&(r.s>p.track.run+bay-8||p.clock-p.startTime>2.6)){
   r.active=true
   arm(p)
 }
 collisions(p,emit)
 for(let i=0;i<cars.length;i++){
  const c=p.list[i],o=cars[i]
  if(c.active||!i){
    limit(o)
    const v=c.v,dx=c.dx
    read(o,c,true)
    if(!c.active){
     c.v=v;c.dx=dx*.99
     o.velocity.set(c.dx,0,-v)
     o.angularVelocity.set(0,0,0)
     c.braking=false
    }
  }else{
    resetLane(c,p.clock-p.target)
    c.spin+=c.speed*dt/.345
  }
 }
 for(const o of boxes){
  const c=o.item
  limit(o)
  read(o,c)
  // Toppling a supporting module also counts when the remaining stack falls.
  if(p.first>=0&&!c.active&&(abs(c.y-c.homeY)>.68||abs(c.x-c.homeX)>.92||abs(c.s-c.homeS)>.92)){
   const n=awaken(p,o,max(4,o.velocity.length()),o.position)
   burst(p,o,null,o.position,9,n,c.gold?2:0)
  }
 }
}
export function stepImpact(p,axes={},emit=none,encoded=0){
 const r=p.player
 if(r.done)return
 const t=p.track
 const n=encoded?encoded-1024:round(clip((axes.steer||0)+Number(!!axes.right)-Number(!!axes.left),-1,1)*100)+100+
    (axes.brake?256:0)+(axes.coast?512:0)
 const steer=((n&255)-100)*.01,brake=!!(n&256),gas=!(n&512)
 p.tape+=String.fromCharCode(1024+n)
 r.ticks++;r.clock=p.clock=p.seconds=r.ticks*STEP
 if(p.first>=0){
  if(abs(steer)>.02)p.aim+=steer*STEP*(p.clock<p.slowUntil?5.25:3.26)
  if(brake&&!p.wasDown&&p.charges&&p.clock+.155>=p.blockUntil)p.reboundPending=true
  if(p.reboundPending&&p.clock>=p.blockUntil){p.reboundPending=false;rebound(p,emit)}
 }
 p.wasDown=brake
 if(!p.bodies){
  if(runup(r,t.pads[0],steer,brake,gas))emit('boost',r)
  for(let i=1;i<p.list.length;i++){
   const c=p.list[i]
   resetLane(c,p.clock-p.target);c.spin+=c.speed*STEP/.345
  }
  if(r.s>=t.run-11)build(p)
 }else physics(p,STEP,emit)
 if(p.first>=0&&p.clock>=p.end||r.ticks>=maxTicks){
  r.done=true;r.score=p.score
  emit('finish',r)
 }
}
export function snapshotImpact(p,options){
 return {index:p.track.index,seed:p.seed,tape:p.tape,options:{...options},list:[{clock:p.clock}]}
}
export function validImpact(raw){
 return !!raw&&Number.isInteger(raw.index)&&raw.index>=16&&raw.index<20&&Number.isInteger(raw.seed)&&
   typeof raw.tape==='string'&&raw.tape.length>0&&raw.tape.length<maxTicks&&raw.options?.mode==='impact'&&
   Array.isArray(raw.list)&&Number.isFinite(raw.list[0]?.clock)&&raw.tape.split('').every(ch=>{
    const code=ch.charCodeAt(0)-1024
    return code>=0&&code<1024&&(code&255)<=200
   })
}
export function restoreImpact(raw,options){
 if(!validImpact(raw))return null
 const p=impactPack(stadium(raw.index),options,raw.seed)
 const m=new ImpactReplay(p)
 for(let j=0;j<raw.tape.length;j++){
  stepImpact(p,{},none,raw.tape.charCodeAt(j))
  m.record(p)
  if(p.player.done)return null
 }
 p.movie=m
 return p
}


// Record animation at 30 Hz, with physical clock stamps for the last,
// possibly short interval. Scrubbing never steps the physics world.
const shared=['x','y','s','qx','qy','qz','qw']
const wheel=[...shared,'v','dx','turn','air','vy','spin','boost','lean','dive','stroke','gear','rpm','braking','damage','released','peak']
function fields(a,out,n,keys){
 for(let k=0;k<keys.length;k++)out[n++]=a[keys[k]]
 return n
}
function blend(a,frames,i,j,alpha,keys){
 // The two unit quaternions q and -q denote the same orientation.
 const d=frames[i+3]*frames[j+3]+frames[i+4]*frames[j+4]+frames[i+5]*frames[j+5]+frames[i+6]*frames[j+6]
 for(let k=0;k<keys.length;k++){
  const key=keys[k]
  const discrete=key==='braking'||key==='gear'||key==='damage'||key==='released'
  const value=frames[j+k]*(k>=3&&k<7&&d<0?-1:1)
  a[key]=discrete?alpha<1?frames[i+k]:value:mix(frames[i+k],value,alpha)
 }
 const q=1/(hypot(a.qx,a.qy,a.qz,a.qw)||1)
 a.qx*=q;a.qy*=q;a.qz*=q;a.qw*=q
}
export class ImpactReplay{
 constructor(p){
  this.pack=p
  this.poses=p.list.map(c=>({...c}))
  this.cargo=p.boxes.map(c=>({...c}))
  this.base=wheel.length*p.list.length
  this.size=this.base+p.boxes.length*shared.length
  this.frames=new Float32Array(this.size*(maxTicks/4+2))
  this.duration=0;this.count=0
  this.record(p)
 }
 record(p,force=false){
  if(this.count&&p.clock===this.duration)return
  if(!force&&p.player.ticks%4!==0)return
  let k=this.size*this.count++
  for(const a of p.list)k=fields(a,this.frames,k,wheel)
  for(const a of p.boxes)k=fields(a,this.frames,k,shared)
  this.duration=p.clock
 }
 seek(at){
  const u=clip(at,0,this.duration),lo=max(0,min(this.count-2,floor(u*30))),hi=min(this.count-1,lo+1)
  const ta=lo/30,tb=hi===this.count-1?this.duration:hi/30
  const alpha=tb===ta?0:clip((u-ta)/(tb-ta),0,1)
  const a=lo*this.size,b=hi*this.size
  let j=0
  for(const c of this.poses){
   blend(c,this.frames,a+j,b+j,alpha,wheel)
   c.clock=u;c.active=c.released>0&&c.released<=u+1e-5
   j+=wheel.length
  }
  for(const c of this.cargo){
   blend(c,this.frames,a+j,b+j,alpha,shared)
   j+=shared.length
  }
  return this.poses
 }
 nextClip(time){
  const p=this.pack
  const clips=[p.first,...p.breaks.filter(e=>e.kind||e.power>17).map(e=>e.at)]
    .filter(x=>x>=0).map(x=>max(0,x-.23))
  return clips.find(x=>x>time+.23)??clips[0]??0
 }
}
