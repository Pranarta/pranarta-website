// Receding-horizon controller. Every driver samples feasible trajectories
// with lateral inertia, tyre limits, turbo duration, curvature, take-off
// speed and predicted traffic. Only its steering, brake and throttle enter
// the game. This code never writes to the pose, the race clock or the score.
import {at} from './course.mjs'
import {express} from './express.mjs'
import {study} from './lesson.mjs'
import {lines,interval} from './lines.mjs'
const {abs,max,min,exp,floor,sqrt}=Math
const clamp=(a,b,c)=>min(c,max(b,a))
const mix=(a,b,t)=>a+(b-a)*t
export const performanceData=[
 {top:57.6,nitro:76,power:19.2,grip:31.6,brake:43.2,mass:1.04},
 {top:55.6,nitro:75,power:20.3,grip:34.1,brake:45.1,mass:.94},
 {top:59.4,nitro:78,power:18.3,grip:30.3,brake:43.3,mass:1.07},
 {top:58.3,nitro:77,power:21.1,grip:29.2,brake:39.7,mass:1.13},
 {top:56.15,nitro:75.5,power:19.7,grip:32.8,brake:45.6,mass:1.01},
 {top:62.6,nitro:81,power:21.7,grip:34.6,brake:45.8,mass:.90},
 {top:66.75,nitro:85,power:24.3,grip:33.7,brake:47.2,mass:1.19},
 {top:70.5,nitro:90,power:26.7,grip:36.4,brake:48,mass:1.06}
]
export const gridNames=['','Mika','Sol','Naya','Jules','Rin']
// race pace, appetite for risks, passing side, preference for the apex
const styles=[[1,.95,1,1],[.99,.74,-1,.91],[1,.93,1,.41],[.968,.59,-1,1.12],[1,.83,-1,.81],[.978,.64,1,.59]]
export function brain(i,difficulty,seed=4837){
 const [pace,risk,side,line]=styles[i]
 let entropy=(seed^(i+1)*7168641)>>>0
 const rand=()=>((entropy=(Math.imul(entropy,1664525)+1013904223)>>>0)/4294967296)
 return {difficulty,carry:true,pace:1-(1-pace)*[1.07,.66,.06][difficulty]-[.017,.009,0][difficulty],risk,side,line,rand,bias:rand()*1.75-.875,
  get entropy(){return entropy},set entropy(v){entropy=v>>>0},
  next:0,target:0,cap:99,decision:'line',style:i,defendUntil:0,
  intent:0,until:0,cooldown:0,rival:-1,flank:0,lane:0,chosen:[],projections:[],skip:-1,
  maxBrake:0,turnError:0,think:[18,13,10][difficulty],starts:[.076,.042,.024][difficulty]*(.53+.67*rand())}
}
// A reference provides a sequence of targets, not a set of fixed poses.
// Real cars can lose the line when they brake, pass or are squeezed out.
function reference(b,s){
 return (b.notes.charCodeAt(clamp(floor(s/interval),0,b.notes.length-1))-71)*1.5
}
export function prepareDriver(r){
 const b=r.brain
 if(!b)return
 if(b.difficulty===2||b.difficulty===1&&r.id===5||b.difficulty===0&&r.id===4&&r.track.level===0)
  b.notes=lines[r.track.index]?.[r.model]??lines[r.track.index]?.[[1,4,0][r.model-5]]
}
function racingLine(t,s,b){
 const k=at(t.curve,s)
 const ahead=at(t.curve,s+38)
 const out=at(t.curve,s+72)
 return clamp((k*390+ahead*119-out*215)*b.line+b.bias,-6.8,6.8)
}
const costSq=x=>x*x
const lengths=[18,21,24]
const dt=.094
// Nonlinear model of the tyre limit. The reduced integration step predicts
// the same banking/centripetal term as the 120 Hz solver for under 2.3 s.
function evaluate(r,b,goal,cap,traffic,pad,jump,line,nominal,padWeight,follow=false){
 const t=r.track,car=r.race,steps=lengths[b.difficulty],x0=r.x
 let x=x0,s=r.s,v=r.v,dx=r.dx,air=r.air,vy=r.vy,boost=r.boost,wheel=r.turn
 let danger=0,cost=0,stuck=0,pass=0,tow=0
 const count=traffic.length
 const mass=.412+.042*t.level

 for(let j=0;j<steps;j++){
  const time=(j+1)*dt
  const curve=at(t.curve,s)
  const turn=at(t.curve,s+5)*v*v*mass
  const vmax=min(cap+(boost>0?car.nitro-car.top:0),boost>0?car.nitro:car.top+2)
  const lift=cap>car.top*b.pace-2.27&&b.carry
  const braking=!air&&v>vmax+(lift?32:7.5)
  const accel=braking?car.brake:air?1.5:v>vmax?13:boost>0?31:car.power
  v+=clamp(vmax-v,-accel*dt,accel*dt)
  boost-=dt
  const pastPad=pad&&s>pad.pos&&b.difficulty!==0
  const desired=follow?reference(b,s):pastPad?mix(goal,line,.76):goal
  const command=clamp((turn+(8.7+b.difficulty)*(desired-x)-(3.52+b.difficulty*.18)*dx)/(car.grip*(braking?1.2:1)),-1,1)
  const steer=mix(wheel,command,.554)
  wheel=mix(wheel,command,.788)
  v=max(0,v-max(0,abs(dx)-4.5)*.49*dt)
  if(air>0){
   dx+=(steer*9-.57*dx)*dt
   vy-=dt*24
   air=max(0,air+vy*dt)
  }else dx+=(steer*car.grip*(braking?1.2:1)*min(1,v/20)-curve*v*v*mass-dx*(braking?2.54:1.88))*dt
  x+=dx*dt
  let old=s
  s+=v*dt*(1-.00034*dx*dx)/(1-x*curve)
  const safety=abs(x)
  if(safety>8.34){
   const drift=max(0,safety-8.34)
   danger+=drift*drift*(safety>10.23?24:1.2)
  }
  cost+=.006*dx*dx+.027*abs(steer)
  if(jump&&old<jump.pos&&s>=jump.pos){
   air=3.2;vy=9+.042*v
   const gap=jump.end-jump.pos,needed=gap/1.125+2.6
   if(v<needed)danger+=84+costSq(v-needed)*3
  }
  if(pad&&old<pad.pos&&s>=pad.pos){
   const off=abs(x-pad.x)
   cost+=min(off,14)*.72*padWeight
   if(!air&&off<3.42){boost=1.38;cost-=(b.difficulty===2?78:55)*padWeight}
  }
  for(let k=0;k<count;k++){
   const pr=traffic[k],delta=pr.s[j]-s
   if(abs(delta)>31)continue
   const gap=abs(pr.x[j]-x)
   const uncertainty=j*.023+.37*(1-b.risk)
   const width=2.28+uncertainty
   if(gap<width+1.4&&abs(delta)<6.65){
    const overlap=max(0,width-gap)*max(0,5.25-abs(delta))
    danger+=overlap*15+(width+1.4-gap)*(6.65-abs(delta))*.89
   }
   if(delta>0&&delta<16&&gap<width)stuck+=.48*(16-delta)*(.92+b.risk)
   if(delta>8&&delta<30&&gap<1.53)tow+=.24
   if(delta<0&&delta>-6&&pr.ahead&&gap>width)pass+=b.risk*.46
  }
  if(danger>360)break
 }
 cost+=danger*(1.84-b.risk)+stuck-pass-tow
 cost+=(b.intent===1?.4:b.intent===2?.32:.15)*costSq(goal-line)+.42*abs(goal-x0)+.24*abs(goal-b.target)
 cost+=.035*costSq(goal-b.target)*(danger<10?1:0)
 cost+=max(0,nominal-cap)*1.9
 cost-=(s-r.s)*(.62+b.difficulty*.154)
 return cost
}
function predict(r,b,all){
 let i=0
 for(const a of all){
  if(a===r||a.done||a.respawn||a.rejoin>0||a.s<r.s-35||a.s>r.s+83)continue
  let prediction=b.projections[i]
  if(!prediction)prediction=b.projections[i]={s:new Float32Array(24),x:new Float32Array(24)}
  prediction.ahead=a.s>r.s
  for(let j=0;j<lengths[b.difficulty];j++){
    const tau=(j+1)*dt,t=min(tau,.57)
    const gas=a.braking?-a.race.brake:a.boost?31:a.race.power
    const cap=a.braking?16:a.boost?a.race.nitro:a.race.top
    const delta=clamp(cap-a.v,-abs(gas)*t,abs(gas)*t)
    const lateral=a.dx*(1-exp(-1.95*tau))/1.95
    const x=clamp(a.x+lateral,-10.65,10.65)
    const curve=at(a.track.curve,a.s+a.v*tau*.5)
    prediction.s[j]=a.s+(a.v*tau+delta*(tau-t*.5))/(1-x*curve)
    prediction.x[j]=x
  }
  i++
 }
 b.projections.length=i
 return b.projections
}
// A passing move lasts several control updates. Reserve the preferred side
// until clear, even when the predicted gap momentarily closes. The planner
// still checks every candidate against the whole pack and the road limits.
function racecraft(r,b,all,line,pad,jump){
 const tick=r.ticks
 if(!b.difficulty||tick<300||r.v<25||r.air||r.respawn||r.rejoin||jump&&jump.pos-r.s<46){
  b.intent=0;b.until=0
  return line
 }
 const rival=all[b.rival]
 if(tick<b.until&&rival&&!rival.respawn&&!rival.rejoin&&!rival.done){
  const lead=rival.s-r.s
  if(b.intent===1&&lead>-6.7&&lead<24){
   // Track a moving car without chasing an evasive manoeuvre to the edge.
   const goal=clamp(rival.x+b.flank*3.48,b.lane-1.6,b.lane+1.6)
   return mix(line,clamp(goal,-8.25,8.25),.8)
  }
  if(b.intent===2&&lead< -6.4&&lead> -26)return mix(line,b.lane,.75)
 }
 b.intent=0;b.until=0
 if(pad&&pad.pos-r.s<36||tick<b.cooldown)return line
 let front,back,catchTime=1.84,pressure=1.46,beside=false
 for(const a of all){
  if(a===r||a.done||a.respawn||a.rejoin||a.air)continue
  const gap=a.s-r.s,closing=r.v-a.v,w=abs(a.x-r.x)
  if(abs(gap)<6.65&&w<4.2)beside=true
  if(w>3.74)continue
  if(gap>5.2&&gap<24&&closing>1.3){
   const seconds=(gap-4.8)/closing
   if(seconds<catchTime){front=a;catchTime=seconds}
  }
  if(gap< -9.45&&gap> -23&&closing< -1.65){
   const seconds=(gap+4.72)/closing
   if(seconds<pressure&&seconds>.64){back=a;pressure=seconds}
  }
 }
 if(beside)return line
 if(front){
  // Use predicted clearances on both sides, including traffic closing
  // from behind. A strong tow is retained until a car actually pulls out.
  const sideCost=side=>{
   const lane=front.x+side*3.44
   let risk=abs(line-lane)*.4+(side===b.side?0:.35)
   if(abs(lane)>8.95)risk+=100
   const dt=min(.78,catchTime)
   for(const a of all){
    if(a===r||a===front||a.done||a.respawn||a.rejoin)continue
    const length=abs(a.s-r.s+(a.v-r.v)*dt)
    const gap=abs(lane-a.x-a.dx*min(dt,.32))
    risk+=max(0,4.24-gap)*max(0,10.45-length)
   }
   return risk
  }
  const left=sideCost(-1),right=sideCost(1)
  if(min(left,right)<8.7){
   b.intent=1;b.rival=front.id;b.flank=left<right?-1:1
   b.lane=clamp(front.x+b.flank*3.44,-8.45,8.45)
   b.until=tick+137;b.cooldown=tick+170
   return mix(line,b.lane,.8)
  }
 }else if(back&&!r.boost&&!jump&&tick>=b.defendUntil){
  // One predictable move to protect the inside BEFORE a turn, with
  // room left on the other side. Never follow a driver into a block.
  const k=at(r.track.curve,r.s+56)
  if(abs(k)>.0038&&abs(at(r.track.curve,r.s+3))<.0034&&abs(r.x)<6.6){
   const inside=Math.sign(k)*(3.48+b.risk)
   b.lane=clamp(inside,r.x-2.8,r.x+2.8)
   b.intent=2;b.rival=back.id;b.until=tick+90
   b.cooldown=tick+117;b.defendUntil=tick+475
   return mix(line,b.lane,.75)
  }
 }
 return line
}
function choose(r,b,all){
 const t=r.track,s=r.s,skill=b.difficulty,car=r.race
 const imitate=b.tape&&r.ticks>=295
 const normal=imitate?study(r,b):racingLine(t,s+min(43,max(24,r.v*.61)),b)
 const ahead=max(56,r.v*(1.5+skill*.22))
 const pad=t.pads.find(p=>p.pos>s&&p.pos-s<ahead)
 const jump=t.jumps.find(q=>q.pos>s&&q.pos-s<119)
 if(pad&&b.lastPad!==pad.pos){
  b.lastPad=pad.pos
  b.skip=b.rand()<[.105,.052,0][skill]?pad.pos:-1
 }
 const padWeight=pad&&b.skip!==pad.pos?1:0
 const line=racecraft(r,b,all,normal,padWeight?pad:null,jump)
 const base=min(car.top+3,car.top*b.pace+(r.tow||0)*4.7)
 let cap=base,tightest=0
 for(let j=2;j<85;j+=8){
  let k=abs(at(t.curve,s+j))
  if(k>0){
   tightest=max(k,tightest)
   let limit=sqrt((.845+.25*b.risk+.035*skill)*car.grip/(k*(.412+.042*t.level)))
   cap=min(cap,sqrt(limit*limit+max(j-16,0)*car.brake*1.35))
  }
 }
 if(jump)cap=max(cap,(jump.end-jump.pos)*.91+3)
 const traffic=predict(r,b,all)
 const xs=b.chosen
 xs.length=0
 const consider=x=>{
  x=clamp(x,-8.8,8.8)
  for(const a of xs)if(abs(a-x)<.42)return
  xs.push(x)
 }
 consider(line);consider(b.target);consider(r.x);consider(0)
 if(pad&&padWeight){consider(pad.x);consider(pad.x+2.12);consider(pad.x-2.12)}
 for(let j=1;j<=3;j++){consider(j*2.83*b.side);consider(-j*2.83*b.side)}
 const spread=[.63,.32,.11][skill]
 let best=Infinity,goal=line,chosenCap=cap
 for(let j=0;j<xs.length;j++){
  const x=xs[j]
  let v=evaluate(r,b,x,cap,traffic,pad,jump,line,cap,padWeight)+spread*b.rand()
  if(v<best){best=v;goal=x;chosenCap=cap}
 }
 if((best>-13||tightest>.014||abs(r.x)>8)&&r.v>32&&!jump&&!r.air){
  const slow=max(29,min(cap-6,r.v-6))
  for(let j=0;j<xs.length;j+=2){
    let v=evaluate(r,b,xs[j],slow,traffic,pad,jump,line,cap,padWeight)
    if(v<best){best=v;goal=xs[j];chosenCap=slow}
  }
 }
 // A learned plan is just one more candidate. Prefer its longer horizon
 // until the local search spots traffic, an off-line car or a safer pad.
 b.follow=0
 if(b.notes&&(r.id!==2||r.ticks>=302)){
  const lane=reference(b,s)
  const score=evaluate(r,b,lane,base,traffic,pad,jump,lane,base,padWeight,true)
  const trust=b.intent?3:skill===2?22:skill===1?10:4
  if(score<best+trust){
   goal=lane;chosenCap=base;b.follow=1
  }
 }
 b.imitate=0
 if(imitate&&!b.intent){
  const human=evaluate(r,b,normal,cap,traffic,pad,jump,normal,cap,padWeight)
  if(human<best+32){
   goal=normal;chosenCap=cap;b.imitate=1
  }
 }
 // Leave the launching lane open for a car accelerating from the row
 // behind. A queue ahead of us can turn a safe merge into a sudden stop.
 // Rejoin ordinary planning after the first launch, without a sharp turn.
 if(r.id===2&&r.ticks<302){
   const tail=all[0]
   const gap=r.s-tail.s
   const queued=all.some(a=>a!==r&&a.s>r.s&&a.s-r.s<16&&abs(a.x-r.x)<5.4)
   const tight=gap>0&&gap<12.5&&tail.x<0&&tail.x> -5.3&&(queued||tail.v>r.v-.75)
   const merge=clamp((r.ticks-(tight?258:157))/44,0,1)
   goal=mix(mix(-6.98,-6.18,clamp((r.ticks-150)/52,0,1)),goal,merge)
 }
 b.cap=chosenCap
 b.target=goal
 b.traffic=traffic.length
 b.turnError=spread*(b.rand()-.5)*.24
 b.decision=chosenCap<base-4?'brake':b.intent===2?'defend':b.intent===1||traffic.some(p=>p.ahead&&p.s[1]<r.s+22&&abs(p.x[3]-goal)>2.35)?'pass':padWeight&&abs(goal-pad.x)<3.65?'boost':r.tow>.3?'tow':'line'
 b.next=r.ticks+b.think+floor(b.rand()*4)
}
// A second, faster safety loop keeps an already committed car from
// changing lanes across a rival between two trajectory evaluations.
function clearLane(r,all,goal){
 let left=-9.44,right=9.44
 for(const a of all){
  if(a===r||a.done||a.rejoin||a.respawn||abs(a.air-r.air)>1.65)continue
  const ds=a.s-r.s,closing=a.v-r.v
  const bound=r.ticks<295?6.75:5.62
  if(abs(ds)>bound&&abs(ds+closing*.47)>bound&&ds*(ds+closing*.47)>0)continue
  const x=a.x-r.x
  if(abs(x)<1.02||abs(x)>9.7)continue
  const t=clamp(-ds/(closing||.001),.19,.47)
  const lane=a.x+a.dx*min(.3,t)*.7
  const space=(r.ticks<295?2.78:2.33)+.069*max(0,(r.dx-a.dx)*Math.sign(x))
  if(x>0)right=min(right,lane-space)
  else left=max(left,lane+space)
 }
 if(left>right)return clamp((left+right)*.5,-9.6,9.6)
 return clamp(goal,left,right)
}
export function drive(r,all,input={}){
 const b=r.brain
 if(r.clock<b.starts&&r.s<=(r.track.hyper?40:21)){
  input.steer=0;input.targetSpeed=0;input.brake=false
  return input
 }
 if(r.track.hyper)return express(r,all,input,clearLane)
 if(r.ticks>=b.next)choose(r,b,all)
 const t=r.track,car=r.race
 const mass=(.412+.042*t.level)
 const k=at(t.curve,r.s+4.82)
 const g=k*r.v*r.v*mass
 const err=clearLane(r,all,b.follow&&b.notes?reference(b,r.s):b.target)-r.x
 let target=b.cap
 if(r.boost)target=min(car.nitro,b.cap+car.nitro-car.top)
 const danger=abs(r.x)>.84*10.94&&r.x*r.dx>0&&abs(r.dx)>3.5
 const run=t.jumps.find(j=>j.pos>=r.s&&j.pos<r.s+80)
 if(run)target=max(target,(run.end-run.pos)*.93+4)
 if(b.imitate&&!run&&!r.air)target=min(target,b.taughtSpeed)
 if(danger&&!run)target=min(target,max(31,r.v-8))
 let close=false
 for(const a of all){
  if(a===r||a.done||a.respawn>0||a.rejoin>0)continue
  const distance=a.s-r.s
  if(distance<0||distance>14||abs(a.x-r.x)>2.2)continue
  const closing=r.v-a.v
  const slow=distance<5.68+max(0,closing)*.28
  if(slow&&a.v<r.v+1&&!run){close=true;target=min(target,max(12,a.v-2))}
 }
 // Let residual boost carry a clean car past the pad. Braking hard here
 // was giving away a half second on a long straight. The same coasting
 // loss applies to the player's car and to every rival.
 const lift=b.carry&&b.cap>car.top*b.pace-2.27
 const brake=!r.air&&(target<r.v-(close?1.4:lift?32:5.5)||danger&&!run||b.imitate&&b.taughtBrake&&!run)
 const servo=(g+err*(8.7+b.difficulty)-r.dx*(3.52+b.difficulty*.18))/(car.grip*(brake?1.2:1))
 const learned=b.imitate&&!close&&!danger?mix(servo,b.taughtTurn,.18):servo
 input.steer=clamp(learned+b.turnError,-1,1)
 input.targetSpeed=target;input.brake=brake
 return input
}
