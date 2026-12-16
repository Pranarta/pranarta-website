import {launch,at,step,back,STEP,REPLAY,replay,medal} from './course.mjs'
import {brain,drive,performanceData,prepareDriver} from './drivers.mjs'
import {proofInput} from './ghost.mjs'
import {speedCars} from './express.mjs'
import {learn} from './lesson.mjs'
const {cos,sin,abs,max,min,exp,round,floor,sign,sqrt}=Math
const clamp=(a,b,c)=>min(c,max(b,a))
const mix=(a,b,t)=>a+(b-a)*t
export const cupPoints=[15,11,8,6,4,2]
export const gridPlace=[[-3.65,0],[3.65,0],[-3.65,10],[3.65,10],[-3.65,20],[3.65,20]]
export const paceOrder=(a,b)=>a.done&&b.done?a.clock-b.clock:a.done?-1:b.done?1:b.s-a.s||b.v-a.v||a.id-b.id
// Staggered launch boxes leave room for the faster cars to accelerate.
export const rollingGrid=Array.from({length:6},(_,i)=>[i%2?4.5:-4.5,i*7.8])
const pitColors=[1,2,4,3,5,7,6,0]
export function makePack(track,{mode='race',driver=0,color=0,tier=0,seed=82,assist=1,ghost=null,roster=null,lesson=null,proveRun=false}={}){
 const race=mode!=='time'
 const list=[],paints=pitColors.filter(c=>c!==color)
 const models=[0,1,2,3,4].filter(i=>i!==driver)
 models.push((driver+1+track.index)%5)
 // Give the front row a launch specialist and a fast GT. Alternate the
 // inside line by seed, with room for a different winner on every grid.
 const lineUp=(seed>>>5)%2
 for(let k=0;k<2;k++){
  const to=3+(k^lineUp),ideal=k===0?2:3
  const i=models.indexOf(ideal)
  if(i>=0)[models[i],models[to]]=[models[to],models[i]]
 }
 if(track.hyper&&driver<5){
  const front=tier===2?[2,driver]:lineUp?[2,3]:[3,2]
  models.splice(0,models.length,1,4,0,...front)
 }
 if(driver>=5){
  const same=driver,near=driver===5?2:driver-1
  models.splice(0,models.length,near,same,same,near,same)
  if(track.hyper){models[0]=same;models[2]=tier===2?same:near;models[3]=same}
  else if(lineUp)[models[3],models[4]]=[models[4],models[3]]
 }
 for(let i=0;i<(race?6:1);i++){
  const r=launch(track)
  const model=i?(roster?.[i]??(lesson&&i===1?lesson.car:models[i-1])):driver
  if(race){
   const [x,s]=(track.hyper?rollingGrid:gridPlace)[i]
   r.x=r.prevX=x;r.s=r.prevS=s
   r.race=(track.hyper?speedCars:performanceData)[model]
  }
  Object.assign(r,{id:i,color:i?paints[i-1]:color,model,rejoin:0,spin:0,lean:0,dive:0,stroke:0,compress:0,
   log:'',peak:0,longest:0,takeoff:0,hits:0,tow:0,shift:0,gear:1,rpm:1070,over:0,slowTime:0,decision:'',controller:{},recordable:!i,
   brain:i?brain(i,tier,seed+track.index*389):null})
  if(!race&&proveRun)r.proof={frames:[],reset:false}
  prepareDriver(r)
  if(lesson&&i===1){r.brain.tape=lesson;r.brain.notes=null}
  list.push(r)
 }
 const rank=race?(track.hyper?6:5):1
 return {track,mode,assist,seed,tier,lesson,player:list[0],list,order:list.slice().sort(paceOrder),rank,race,seconds:0,clock:0,previousRank:rank,
   ghost:!race&&ghost?{record:ghost,data:{s:0,x:0,air:0,dx:0,v:0,spin:0,lean:0}}:null}
}
function draft(r,all){
 let amount=0
 if(!r.respawn&&!r.air&&r.v>21)for(const o of all){
  if(o===r||o.done||o.air||o.respawn)continue
  let d=o.s-r.s
  if(d<3||d>31)continue
  const gap=abs(o.x-r.x)
  amount=max(amount,min(1,(31-d)/13)*clamp(1.47-gap*.56,0,1))
 }
 r.tow=mix(r.tow,amount,amount>r.tow?.016:.024)
}
function handle(r,axes,level){
 // Steering assist offsets part of the lateral acceleration from the corner.
 // It never picks boost lanes or gives a car more grip.
 const steer=clamp((axes.steer||0)+Number(!!axes.right)-Number(!!axes.left),-1,1)
 const input=r.controller
 input.brake=!!axes.brake
 input.coast=!!axes.coast
 input.targetSpeed=axes.coast?0:undefined
 const c=r.race
 let aim=steer
 if(r.track.hyper&&r.air){
  const rail=r.x+r.dx*.57
  const guard=max(0,abs(rail)-6.65)*sign(rail)
  aim=steer*.82-r.dx*(level===0?.054:level===1?.147:.24)-guard*(level?.38:.12)
 }
 if(level&&!r.air){
  const k=at(r.track.curve,r.s+3.9)
  const g=k*r.v*r.v*(.412+.042*r.track.level)
  const turn=g/c.grip
  const wall=sign(r.x+r.dx*.41)*max(0,abs(r.x+r.dx*.39)-8.28)
  const fence=level===2?.41:.014
  const counter=turn*(level===2?.85:.168)*(.99-.24*abs(steer))
  const release=steer===0?r.dx*(level===2?.091:.009):0
  aim=steer+counter-wall*fence-release
  if(level===2&&steer===0)aim-=r.x*.073
  const exit=abs(r.x+r.dx*.55)
  if(!axes.coast&&exit>9.7&&r.v>30&&!axes.throttle&&Math.sign(r.x)*steer>=0)input.targetSpeed=28
 }
 input.steer=clamp(aim,-1,1)
 return input
}
function touch(a,b,emit){
 if(a.done||b.done||a.respawn||b.respawn||a.rejoin||b.rejoin||abs(a.air-b.air)>.78)return
 const ds=a.s-b.s
 if(abs(ds)>5.2)return
 const x=a.x-b.x
 if(abs(x)>2.38)return
 const front=ds>0?a:b,rear=ds>0?b:a
 const X=2.042-abs(x),Z=4.57-abs(ds)
 if(X<=0||Z<=0)return
 let n=0
 if(Z<X*1.35&&abs(ds)>2.31){
  const closing=max(0,rear.v-front.v)
  const total=front.race.mass+rear.race.mass
  let impulse=closing*.86+.42
  rear.v=max(0,rear.v-impulse*front.race.mass/total)
  front.v=min(front.race.nitro,front.v+impulse*rear.race.mass/total)
  // Never push a car through a timing gate, pad or jump trigger. Resolve
  // longitudinal overlap with a velocity constraint, then let it separate.
  if(rear.v>front.v-.25)rear.v=max(0,front.v-.25)
  const extra=(rear.x-front.x||a.id-b.id)>0?1:-1
  if(Z>.09){rear.dx+=extra*.41;front.dx-=extra*.32}
  n=closing
 }else{
  const side=sign(x)||1
  const push=min(.58,X*.54)
  a.x=clamp(a.x+push*side,-10.93,10.93)
  b.x=clamp(b.x-push*side,-10.93,10.93)
  const delta=max(0,(b.dx-a.dx)*side)
  const impulse=(delta*.58+1.23)*side
  a.dx+=impulse/a.race.mass;b.dx-=impulse/b.race.mass
  const clip=min(2.07,.05*delta+X*.84)
  a.v=max(0,a.v-clip);b.v=max(0,b.v-clip)
  n=delta
 }
 if(n>1.3&&a.ticks>=(a.collisionUntil||0)&&b.ticks>=(b.collisionUntil||0)){
  a.collisionUntil=b.collisionUntil=a.ticks+42;a.hits++;b.hits++
  if(a.id===0||b.id===0)emit('bump',a.id?b:a,n)
 }
}
function suspension(r,before){
 const dv=(r.v-before)*120
 const pitch=clamp(dv/33,-1,1)*.025
 const corner=r.turn*.044
 r.dive=mix(r.dive,-pitch,.095)
 r.lean=mix(r.lean,-corner,.104)
 r.spin=(r.spin+r.v*STEP/.345)%(Math.PI*2)
 r.compress+=(-215*r.stroke-17.8*r.compress)*STEP
 r.stroke=clamp(r.stroke+r.compress*STEP,-.081,.048)
 r.shift=max(0,r.shift-STEP)
 if(r.model===6){
  r.rpm=min(8300,837+r.v*57);r.gear=1
  return
 }
 const ratios=r.track.hyper?[572,248,161,110,81,62,52]:[682,295,205,158,130,109,91]
 const rpm=(r.v+1.42)*ratios[r.gear-1]
 if(!r.shift){
  let g=r.gear
  if(rpm>7380&&g<7)g++
  else if(rpm<3110&&g>1)g--
  if(g!==r.gear){r.gear=g;r.shift=.17}
 }
 r.rpm=mix(r.rpm,clamp((r.v+1.4)*ratios[r.gear-1],945,8100),.128)
}
export function recover(r){
 if(r.done)return
 if(r.proof)r.proof.reset=true
 back(r)
 r.rejoin=1.36
 r.stroke=r.compress=r.tow=r.spin=0
 if(r.brain){r.brain.next=0;r.brain.target=0}
}
const noop=()=>{}
export function advance(pack,axes={},event=noop){
 const {player,list,order}=pack
 pack.clock+=STEP
 if(!player.done)pack.seconds+=STEP
 if(pack.race)for(const r of list)if(!r.done)draft(r,list)
 for(const r of list){
  if(r.done){r.over+=STEP;continue}
  r.rejoin=max(0,r.rejoin-STEP)
  const input=r.brain?drive(r,list,r.controller):r.race?handle(r,axes,pack.assist):pack.player.proof?proofInput(r,axes):axes
  const prev=r.v,off=r.respawn
  step(r,input,key=>{
   if(key==='jump')r.takeoff=r.s
   if(key==='land'){
    r.compress=-1.98
    if(r.takeoff)r.longest=max(r.longest,r.s-r.takeoff)
   }
   if(key==='contact')r.compress=-.36
   if(!r.id)event(key,r)
  })
  if(r.v>r.peak)r.peak=r.v
  if(off&&!r.respawn)r.rejoin=1.26
  suspension(r,prev)
  if(!r.id&&!r.track.hyper)learn(r)
 }
 if(pack.race){
  for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++)touch(list[i],list[j],event)
  order.sort(paceOrder)
  const rank=order.indexOf(player)+1
  if(rank!==pack.rank)pack.previousRank=pack.rank
  pack.rank=rank
 }else if(pack.ghost){
  const {record,data}=pack.ghost
  const s=data.s,x=data.x,y=data.air
  pack.ghost.active=replay(record,player.ticks,data)
  // The saved ghost samples are measured from open air only after the
  // lip. Keep a translucent wheel on the slope until it actually clears it.
  if(data.air){
   const lip=pack.track.jumps.find(q=>data.s>q.pos-5&&data.s<q.pos+5)
   if(lip){
    if(data.s<lip.pos)data.air=0
    else if(data.air<3.2)data.air=3.2
   }
  }
  data.v=(data.s-s)*120;data.dx=(data.x-x)*120;data.vy=y?clamp((data.air-y)*120,-28,15):data.air?11:0
  data.spin=data.s/.345
 }
}
// Continue the same deterministic solver without waiting on the result scene.
// A hard time cap keeps badly damaged cars classified behind all finishers.
export function classify(pack){
 const {list,order}=pack
 let left=120*84
 while(!list.every(r=>r.done)&&left-->0)advance(pack)
 return order.map((r,i)=>({id:r.id,model:r.model,color:r.color,time:r.done?r.clock:null,score:r.score,pads:r.pads,falls:r.falls,hits:r.hits,pts:cupPoints[i]}))
}
