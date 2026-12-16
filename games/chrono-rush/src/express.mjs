import {at} from './course.mjs'
const {abs,min,max,sqrt}=Math
const clip=(v,a,b)=>max(a,min(v,b))
// Gearing is set for the long tracks. A car has one fixed specification
// in each series. There are no purchased upgrades.
export const speedCars=[
 [74,96.2,23.2,38.2,51,1.04],[72,96.85,24,40,52,.94],[75.8,95.54,22.7,37,51.3,1.07],
 [75,95.39,25.1,36.7,50,1.13],[73,96.6,23.8,39,51.7,1.01],
 [83,105,25.5,40.5,52.8,.90],[95,123,27.7,42,55,1.19],[110,149,29.3,46,57,1.06]
].map(([top,nitro,power,grip,brake,mass])=>({top,nitro,power,grip,brake,mass}))

// A high-speed pass can cover more than 100 metres in one second. Aim
// for the next gate, reserve a landing lane, then check every candidate
// against the projected pack, including cars arriving from behind.
export function express(r,all,input,free){
 const b=r.brain,t=r.track,car=r.race,skill=b.difficulty
 const pacesetter=r.id===4||r.id===5&&skill>0||r.id===3&&skill===2
 const attack=pacesetter||skill===2&&r.id===2
 const v=r.v,s=r.s,k=at(t.curve,s+min(11,v*.072)),mass=.412+.042*t.level
 const jump=t.jumps.find(q=>q.pos>=s&&q.pos-s<max(144,v*2.7))
 if(r.ticks>=b.next){
  const horizon=max(93,v*(1.34+.09*skill))
  const pad=t.pads.find(p=>p.pos>s&&p.pos-s<horizon)
  if(pad&&pad.pos!==b.lastPad){
   b.lastPad=pad.pos
   if(b.rand()<(pacesetter?[.08,.045,0]:[.25,.084,.003])[skill]&&!jump)b.skip=pad.pos
  }
  const lock=pad&&b.skip!==pad.pos
  const next=at(t.curve,s+v*.54),exit=at(t.curve,min(t.total,s+v*1.5))
  const inside=clip((k*860+next*1040-exit*365)*b.line+b.bias,-6.8,6.8)
  // Target the nearest usable part of a painted boost strip. Hold
  // the inside of a bend longer when two strips lie on opposite sides.
  const exitLane=lock?at(t.curve,pad.pos+v*.49)*1380:0
  const apex=clip(next*1700,-7.35,7.35)
  const bias=lock?clip((exitLane-pad.x)*.46,-1,1)*[.76,1.31,1.94][skill]:0
  let aim=r.air?b.target*.77:lock?pad.x+bias:jump?b.bias*2.73:inside
  if(attack){
   // Carry momentum on the short way around bends. Settle the
   // suspension well before taking a ramp at over 100 m/s.
   const dir=lock?at(t.curve,pad.pos):0
   if(lock)aim=clip(abs(dir)>.001?dir*1920:pad.x*.71,pad.x-2.33,pad.x+2.33)
   else if(r.air)aim=clip(at(t.curve,s+v*1.1)*1050,-4,4)
   else if(!jump)aim=abs(next)>.0007?apex:clip(r.x*.87+b.bias*.2,-6.5,6.5)
   else aim=clip(r.x*.77,-4,4)
  }
  // A lead driver can protect the boost line. A second driver can
  // follow the slipstream until the closing speed warrants a pass.
  const towing=skill&&all.find(a=>a!==r&&!a.respawn&&!a.air&&!a.done&&a.s>s+6&&a.s<s+29&&a.v>v-5&&abs(a.x-r.x)<5.3)
  if(towing&&!jump&&!r.air&&!lock&&(!attack||abs(next)<.003)){
   aim=clip(towing.x+towing.dx*.28,-7,7)
  }else if(attack&&lock&&skill===2&&!r.air){
   const tail=all.find(a=>a!==r&&a.s<s-5&&a.s>s-19&&a.v>v-3&&abs(a.x-r.x)<3.15)
   if(tail&&abs(aim-pad.x)>.6)aim=aim*.46+pad.x*.54
  }
  let best=Infinity,chosen=aim,action=lock?'boost':'line',opponent=-1
  const rivals=all.filter(a=>a!==r&&!a.respawn&&!a.rejoin&&!a.done&&abs(a.s-s)<82)
  const lanes=[aim,r.x,b.target,-7.55,-4.58,-1.7,1.7,4.58,7.55]
  if(lock)lanes.push(pad.x-2.6,pad.x+2.6)
  for(const candidate of lanes){
   const lane=clip(candidate,-8.32,8.32)
   let cost=abs(aim-lane)*(attack?1.57:lock?.67:1.04)+abs(lane-r.x)*.18+abs(lane-b.target)*.16
   if(lock){
    const edge=abs(lane-pad.x)
    if(edge>3.18)cost+=pacesetter?26:9
    else if(edge<2.8)cost-=1.4
   }
   let tactic=lock?'boost':'line',id=-1
   for(const a of rivals){
    const ds=a.s-s,dv=a.v-v
    const dt=clip(-ds/(dv||.001),.32,1.23)
    const length=abs(ds+dv*dt)
    if(length>13)continue
    const x=a.x+clip(a.dx*dt*.36,-3.3,3.3)
    const ours=r.x+(lane-r.x)*min(1,dt*1.12)
    const gap=abs(ours-x)
    const minGap=skill===2?2.9:3.04
    if(length<9.5)cost+=max(0,minGap-gap)*(9.5-length)*1.48
    if(ds>5.6&&ds<17&&dv> -2.7&&dv<5.7&&skill===2&&length>7.5)cost-=max(0,2.4-gap)*1.02
    if(ds>0&&dv<-.53&&abs(r.x-a.x)<3.86&&!(skill===2&&length>7.5)){
     cost+=max(0,3.13-abs(lane-x))*3.27
     if(abs(lane-x)>2.12){tactic='pass';id=a.id}
    }else if(ds<0&&ds>-12&&dv>1.3&&skill>0&&!lock&&!r.air){
     cost+=abs(lane-inside)*.36
     if(abs(lane-inside)<2.1){tactic='defend';id=a.id}
    }
   }
   if(cost<best){best=cost;chosen=lane;action=tactic;opponent=id}
  }
  if(r.ticks<213)chosen=r.x
  if(jump&&jump.pos-s<max(41,v*.64))chosen=clip(chosen*.67,-4.2,4.2)
  b.target=chosen;b.decision=action;b.rival=opponent
  b.turnError=(b.rand()-.5)*[.089,.046,.017][skill]
  b.next=r.ticks+b.think
 }
 // The strongest drivers commit to full throttle more readily. Others
 // leave a small margin on boost and occasionally miss a pickup.
 // The turbo of the starting cars is available for a greater share of a run.
 const margin=attack?(car.nitro>100?.218:r.id===5?.12:0):.33
 const pace=skill===2?1:skill===1?1-(1-b.pace)*margin:attack?1:b.pace
 let cap=(car.nitro+4.7*r.tow)*pace
 // Brake only if the approach would exceed cornering grip at the turn.
 if(!r.air&&!jump)for(let q=9;q<=min(t.total-s,max(128,v*2.29));q+=12){
  const bend=abs(at(t.curve,s+q))
  if(bend<.0008)continue
  const lateral=car.grip*(.843+b.risk*.125+skill*.074)
  const vmax=sqrt(lateral/(mass*bend)+max(0,q-v*.126)*1.66*car.brake)
  cap=min(cap,vmax)
 }
 let err=free(r,all,b.target)-r.x
 let danger=abs(r.x+r.dx*.41)>9.86
 // Leave enough speed to clear the opening. The same brake, grip and
 // aero drag equations are used for each human and computer driver.
 const depart=jump&&jump.pos-s<max(143,v*1.62)
 if(!jump&&!r.air){
  for(const a of all){
   const distance=a.s-s
   if(a===r||distance<=0||distance>15||a.done||a.rejoin||a.respawn||abs(a.x-r.x)>2.24)continue
   if(distance<5.4+max(0,v-a.v)*.32)cap=min(cap,max(25,a.v-1.6))
  }
 }
 if(depart)cap=max(cap,75)
 const brake=!r.air&&(v>cap+4||danger&&!depart&&v>45)
 const centrifugal=k*v*v*mass
 const servo=(centrifugal+clip(err*(8.1+skill),-31,31)-r.dx*(3.52+skill*.23))/(car.grip*(brake?1.2:1))
 input.steer=clip(r.air?(err*1.8-r.dx*1.4)/9.5:servo+b.turnError,-1,1)
 input.targetSpeed=cap;input.brake=brake;b.cap=cap
 if(brake)b.decision='brake'
 if(r.tow>.44&&b.decision==='line')b.decision='tow'
 return input
}
