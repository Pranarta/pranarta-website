import {route,layouts,hyperLayouts,valid,medal,STEP} from './course.mjs'
import {ClubLine} from './clubline.mjs'
import {stadium,impactPack,medalsFor,validImpact,restoreImpact,snapshotImpact,arenas} from './impact.mjs'
import {lesson,readLog} from './lesson.mjs'
import {makePack,paceOrder,cupPoints} from './pack.mjs'
const {abs,min,max,floor,round}=Math
const integer=(n,min,max,alt)=>Number.isInteger(n)&&n>=min&&n<=max?n:alt
const rank=(n)=>integer(n,1,6,0)
const finite=(n,min,max)=>Number.isFinite(n)&&n>=min&&n<=max
const drives=['race','time','cup','hyper','impact']
const circuits=[...layouts,...hyperLayouts]
export const milestones=[0,0,0,0,0,1,6,14]
const six=[0,1,2,3,4,5]
const intTime=t=>finite(t,.001,3600)?t:0
function standings(cup){
 const order=six.map(id=>({id,pts:0,time:0,firsts:0}))
 for(const results of cup.rounds){
  for(const [place,r] of results.entries()){
   let stat=order[r.id]
   stat.pts+=cupPoints[place];stat.time+=r.time||178
   if(!place)stat.firsts++
  }
 }
 return order.sort((a,b)=>b.pts-a.pts||b.firsts-a.firsts||a.time-b.time||a.id-b.id)
}
export function userOptions(data={}){
 data=data||{}
 return {
  driver:integer(data.driver,0,7,0),color:integer(data.color,0,7,0),stripe:integer(data.stripe,0,2,0),
  mode:drives.includes(data.mode)?data.mode:'race',view:integer(data.view,0,3,0),
  quality:integer(data.quality,-1,3,-1),tier:integer(data.tier,0,2,0),
  assist:integer(data.assist,0,2,1),reduced:typeof data.reduced==='boolean'?data.reduced:!!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  labels:data.labels!==false,guide:data.guide!==false,echo:data.echo!==false,auto:data.auto!==false
 }
}
function goodCup(c){
 return c&&Array.isArray(c.rounds)&&c.rounds.length<=3&&
  c.rounds.every(results=>Array.isArray(results)&&results.length===6&&
   results.every(r=>integer(r?.id,0,5,-1)>=0&&(r.time===null||intTime(r.time)))&&
   new Set(results.map(r=>r.id)).size===6)
}
function safeRows(saved){
 return circuits.map((_,i)=>Array.from({length:3},(_,j)=>{
  const raw=saved?.[i]?.[j]
  return {place:rank(raw?.place),time:intTime(raw?.time),
   peak:finite(raw?.peak,0,160)?raw.peak:0,longest:finite(raw?.longest,0,420)?raw.longest:0}
 }))
}
function makeCup(raw){
 const rounds=goodCup(raw)?raw.rounds.map(list=>list.map(r=>({id:r.id,time:r.time}))):[]
 const cup={best:rank(raw?.best),rounds}
 cup.board=standings(cup)
 return cup
}
export class History{
 constructor(api){
  this.api=api
  this.duel=api.seed>>>0
  let old
  try{old=api.load?.()}catch{this.failed=true}
  const data=old?.v===1&&!this.duel?old:{}
  const info=data.tour||{}
  this.opts=userOptions(info.options)
  this.attempt=integer(info.attempt,0,4294967295,0)
  if(this.duel)this.opts.mode='time'
  this.current=this.duel?this.duel%3:integer(data.current,0,circuits.length+arenas.length-1,0)
  this.classic=integer(info.classic,0,11,0)
  this.ghost=!this.duel&&data.ghost!==false
  this.club=!this.duel&&typeof api.ghosts==='function'?new ClubLine(api.ghosts):null
  this.shared=info.shared!==false
  this.records=layouts.map((_,i)=>valid(data.records?.[i],route(i))?data.records[i]:null)
  this.lessons=layouts.map((_,i)=>lesson(info.lessons?.[i],route(i)))
  this.ranks=safeRows(info.ranks)
  this.impactScores=arenas.map((_,j)=>integer(info.impactScores?.[j],0,2000000,0))
  this.impactSlots=arenas.map((_,j)=>{
   const s=info.impactSlots?.[j]
   return validImpact(s)&&s.index===j+16?{...s,options:userOptions(s.options)}:null
  })
  this.awards=integer(info.awards,0,60,0)
  this.cups=Array.from({length:4},(_,i)=>Array.from({length:3},(_,k)=>makeCup(info.cups?.[i]?.[k])))
  this.slots=(Array.isArray(info.slots)?info.slots:[info.pending]).slice(-48).filter(canRestore).map(slot=>({...slot,options:userOptions(slot.options)}))
  this.recount()
  if(!this.owns(this.opts.driver))this.opts.driver=0
  this.lastOwned=this.opts.driver
  this.select(this.current)
 }
 starsAt(i){
  if(i>=16)return medalsFor(i,this.impactScores[i-16])
  const place=min(...this.ranks[i].map(r=>r.place||7))
  const time=this.records[i]?.best
  const badge=time?medal({spec:layouts[i]},time):-1
  return max(place===1?3:place<=3?2:place<7?1:0,badge<0?0:3-badge)
 }
 recount(){
  const score=this.impactScores.reduce((a,n,j)=>a+medalsFor(j+16,n),0)
  this.awards=max(this.awards,this.ranks.reduce((count,row,i)=>count+this.starsAt(i),score))
 }
 owns(driver){return this.awards>=milestones[driver]}
 get locked(){return !this.owns(this.opts.driver)}
 get nextCar(){return milestones.findIndex(n=>n>this.awards)}
 pick(driver){
  this.opts.driver=integer(driver,0,7,0)
  if(!this.locked)this.lastOwned=this.opts.driver
 }
 get cup(){return this.cups[this.current>=12?this.current%4:floor(this.current/3)][this.opts.tier]}
 get round(){return this.cup.rounds.length%3}
 slotAt(index,mode=this.opts.mode,tier=this.opts.tier){
  if(mode==='impact')return this.impactSlots[index-16]
  return this.slots.find(r=>r.index===index&&r.options.mode===mode&&r.options.tier===tier)
 }
 get checkpoint(){return this.slotAt(this.current)||null}
 set checkpoint(value){
  if(this.t.impact){this.impactSlots[this.current-16]=value;return}
  const key=this.checkpoint
  this.slots=this.slots.filter(r=>r!==key)
  if(value)this.slots.push(value)
 }
 get sharing(){return !!this.club&&this.single&&this.shared&&this.ghost}
 get clubEntry(){return this.sharing?this.club.state(this.current):null}
 get target(){return this.ghost?(this.clubEntry?.line||this.best):null}
 switchGhost(){
  if(!this.ghost){this.ghost=true;this.shared=true}
  else if(this.sharing)this.shared=false
  else this.ghost=false
 }
 get best(){return this.records[this.current]}
 get tape(){return this.lessons[this.current]}
 get learner(){return this.opts.mode==='race'&&this.opts.echo&&this.tape||null}
 get result(){return this.t.impact?{score:this.impactScores[this.current-16]}:this.ranks[this.current][this.opts.tier]}
 get single(){return this.opts.mode==='time'}
 select(id){
  if(this.opts.mode==='impact'){
   this.current=integer(id,16,19,16+(id>=12?id%4:floor(this.classic/3)))
   this.t=stadium(this.current)
   return
  }
  if(this.opts.mode==='hyper')this.current=integer(id,12,15,12+floor(this.classic/3))
  else{
   this.current=integer(id,0,11,this.classic)
   if(this.opts.mode==='cup')this.current=floor(this.current/3)*3+this.round
   this.classic=this.current
  }
  const mirror=this.duel&&((this.duel>>>10)&1)?-1:1
  this.t=route(this.current,mirror)
 }
 setMode(mode){
  if(this.duel||!drives.includes(mode))return
  this.opts.mode=mode;this.select(this.current)
 }
 write(){
  if(this.duel)return
  try{
   this.api.save({v:1,current:this.current,records:this.records,ghost:this.ghost,tour:{
    classic:this.classic,awards:this.awards,impactScores:this.impactScores,impactSlots:this.impactSlots,shared:this.shared,lessons:this.lessons,attempt:this.attempt,options:this.locked?{...this.opts,driver:this.lastOwned}:this.opts,ranks:this.ranks,cups:this.cups.map(a=>a.map(c=>({best:c.best,rounds:c.rounds}))),slots:this.slots,pending:null
   }})
   this.failed=!!this.api.temporary
  }catch{this.failed=true}
 }
 // A fresh start changes the rivals' decisions. Retrying, resuming and
 // time trial challenges keep their seed and remain reproducible.
 grid(previous){
  if(this.single)return this.build()
  if(previous!=null)return this.build(previous)
  const seed=(31415+this.t.index*607+Math.imul(this.attempt,0x9e3779b9))>>>0
  this.attempt=(this.attempt+1)>>>0
  return this.build(seed)
 }
 build(seed,roster=null,tape=this.learner){
  if(this.t.impact)return impactPack(this.t,this.opts,seed)
  return makePack(this.t,{...this.opts,roster,lesson:tape,seed:seed??(31415+this.t.index*607),proveRun:this.sharing,ghost:this.target})
 }
 store(pack){
  if(!pack||!pack.race||pack.player.done||pack.player.clock<.3||this.duel)return
  this.checkpoint=pack.track.impact?snapshotImpact(pack,this.opts):snapshot(pack,this.opts)
  this.write()
 }
 restore(){
  const raw=this.checkpoint
  if(!(this.t.impact?validImpact(raw):canRestore(raw)))return null
  const config=userOptions(raw.options)
  if(!this.owns(config.driver))return null
  const run=this.t.impact?restoreImpact(raw,config):null
  if(this.t.impact&&!run)return null
  for(const key of ['driver','mode','tier','assist','color','stripe','auto'])this.opts[key]=config[key]
  this.lastOwned=config.driver
  this.select(raw.index)
  if(this.current!==raw.index)return null
  if(run)return run
  const prev=[0,1,2,3,4].filter(i=>i!==config.driver)
  prev.push((config.driver+raw.index+1)%5)
  const pack=this.build(raw.seed,raw.list.map((r,i)=>integer(r.model,0,7,prev[i-1])),lesson(raw.tape,this.t))
  pack.player.log=readLog(raw.log,this.t)
  for(let i=0;i<6;i++)readCar(pack.list[i],raw.list[i])
  pack.clock=pack.seconds=pack.player.clock
  pack.order.sort(paceOrder);pack.rank=pack.order.indexOf(pack.player)+1
  return pack
 }
 finish(pack,results){
  const r=pack.player
  const report={old:0,best:false,results,place:pack.rank,won:pack.rank===1}
  if(pack.track.impact){
   const i=this.current-16
   report.old=this.impactScores[i]
   report.best=pack.score>report.old
   if(report.best)this.impactScores[i]=pack.score
   report.medals=medalsFor(pack.track.index,pack.score)
   report.won=report.medals===3
   this.checkpoint=null
  }else if(!pack.race){
   report.old=this.best?.best||0
   report.best=(!report.old||r.clock<report.old)&&!this.duel
   if(report.best)this.records[this.current]={best:r.clock,times:r.times.slice(),path:r.path.slice()}
   this.api.score?.(r.score)
  }else{
   const prev=this.result
   report.old=prev.time
   report.best=!prev.time||r.clock<prev.time
   if(!prev.place||prev.place>pack.rank)prev.place=pack.rank
   if(report.best)prev.time=r.clock
   if(pack.track.hyper){prev.peak=max(prev.peak,r.peak);prev.longest=max(prev.longest,r.longest)}
   if(pack.mode==='cup'){
    const c=this.cup
    if(c.rounds.length===3)c.rounds=[]
    c.rounds.push(results.map(({id,time})=>({id,time})))
    c.board=standings(c)
    report.board=c.board
    report.stage=c.rounds.length
    report.over=report.stage===3
    report.cupPlace=c.board.findIndex(q=>q.id===0)+1
    if(report.over&&(!c.best||report.cupPlace<c.best))c.best=report.cupPlace
   }
   this.checkpoint=null
  }
  const before=this.awards
  this.recount()
  report.stars=this.awards-before
  report.awards=this.awards
  report.newCar=milestones.findIndex(n=>n>before&&n<=this.awards)
  this.write()
  return report
 }
}
const fields=['x','s','v','air','vy','dx','turn','boost','clock','ticks','respawn','check','pads','falls','hits','spin','dive','lean','stroke','compress','rejoin','tow','gear','shift','rpm','over','score','medal','wallUntil','collisionUntil','peak','longest','takeoff']
const brainFields=['next','target','cap','turnError','entropy','skip','lastPad','intent','defendUntil','until','cooldown','rival','flank','lane','follow','imitate','taughtSpeed','taughtTurn','taughtBrake']
function pick(a,keys){
 const obj={}
 for(const key of keys)if(Number.isFinite(a[key]))obj[key]=a[key]
 return obj
}
export function snapshot(pack,opts){
 return {index:pack.track.index,log:pack.player.log,tape:pack.lesson,options:{...opts},seed:pack.seed,list:pack.list.map(r=>({
  ...pick(r,fields),model:r.model,times:r.times.slice(),done:r.done,braking:!!r.braking,missed:r.missed==='gap'?'gap':'edge',
  mind:r.brain?pick(r.brain,brainFields):null
 }))}
}
function canRestore(raw){
 if(!raw||integer(raw.index,0,15,-1)<0||!(raw.index>=12?raw.options?.mode==='hyper':['race','cup'].includes(raw.options?.mode))||!Array.isArray(raw.list)||raw.list.length!==6||!Number.isInteger(raw.seed))return false
 const t=route(raw.index)
 return raw.list.every((r,i)=>{
  if(!r||!finite(r.s,0,t.total+.04)||!finite(r.clock,0,86400)||!finite(r.x,-40,40)||
      !finite(r.v,0,t.hyper?160:101)||!finite(r.vy,-100,100)||!finite(r.dx,-53,53)||!finite(r.air,0,t.hyper?31:19)||!finite(r.respawn,0,1.1)||
      integer(r.check,0,t.checks.length-1,-1)<0||!Number.isInteger(r.ticks)||r.ticks<0||!finite(r.gear,1,7)||
      !Array.isArray(r.times)||r.times.length!==r.check+1||!r.times.every(Number.isFinite))return false
  if(r.done&&(!i||r.check!==t.checks.length-1))return false
  if(!r.done&&(r.check===t.checks.length-1||r.s<t.checks[r.check]-.1))return false
  return true
 })
}
function readCar(r,raw){
 Object.assign(r,pick(raw,fields))
 r.times=raw.times.slice()
 r.braking=!!raw.braking;r.done=!!raw.done;r.missed=raw.missed
 r.prevX=r.x;r.prevS=r.s;r.prevAir=r.air
 if(r.brain&&raw.mind)Object.assign(r.brain,pick(raw.mind,brainFields))
}
// The race replay is a ring of real, synchronised positions. Playback,
// scrubbing or switching camera never advances the live solver.
const columns=['s','x','v','dx','turn','air','vy','boost','lean','dive','stroke','respawn','gear','rpm','tow','over','braking','done']
const stride=columns.length,capacity=4801
// A compact record of measured position and decisions. No simulation
// or planner runs during replay, even after changing the car or time.
function manoeuvre(a){
 if(a.done)return 10
 if(a.respawn||a.rejoin)return 9
 if(a.air>0)return 5
 const mind=a.brain
 if(mind&&mind.intent&&mind.until>a.ticks)return mind.intent===1?1:2
 if(a.braking)return 4
 if(a.boost>0)return 3
 if(a.tow>.46)return 6
 if(mind?.decision==='boost')return 7
 if(mind?.decision==='pass')return 8
 return a.v<22?11:0
}
export class Replay{
 constructor(pack){
  this.track=pack.track
  this.n=pack.list.length;this.frames=new Float32Array(this.n*capacity*stride);this.count=0
  this.intel=new Uint8Array(capacity*this.n*3)
  this.poses=pack.list.map(a=>({id:a.id,model:a.model,color:a.color}))
  this.record(pack)
 }
 get duration(){return (min(capacity,this.count)-1)/24}
 record(pack,force=false){
  if(!force&&pack.player.ticks%5!==0)return
  let k=(this.count++%capacity)*this.n*stride
  let m=k/stride*3
  for(const a of pack.list){
   for(const col of columns)this.frames[k++]=+a[col]||0
   this.intel[m++]=pack.order.indexOf(a)+1
   this.intel[m++]=manoeuvre(a)
   this.intel[m++]=1+(a.brain?.rival??-1)
  }
 }
 offset(t){
  return min(this.duration,max(0,t))*24+max(0,this.count-capacity)
 }
 // A return to a checkpoint is discontinuous. Never draw a path through
 // that gap, nor extend the line with projected or invented positions.
 trace(t,id,draw){
  const first=this.offset(t)
  let n=0,prev=null
  for(let f=floor(first);f<this.count&&n<=58;f++){
   const k=((f%capacity)*this.n+id)*stride
   const s=this.frames[k]
   if(this.frames[k+11]>0||prev!=null&&abs(prev-s)>6)break
   draw(n,s,this.frames[k+1],this.frames[k+5],this.frames[k+16],this.frames[k+7],f-first)
   if(this.frames[k+17])break
   prev=s
   n++
  }
 }
 moments(id){
  const start=max(0,this.count-capacity)
  const ix=k=>((k%capacity)*this.n+id)*3
  const clips=[]
  function clip(f,score){
    const t=(f-start)/24
    const past=clips.at(-1)
    if(past&&t-past.at<1.38){
      if(past.score>=score)return
      clips.pop()
    }
    clips.push({at:t,score})
  }
  for(let f=start+20;f<this.count;f++){
    const i=ix(f),state=this.intel[i+1],prev=this.intel[ix(f-1)+1],next=ix(min(this.count-1,f+7))
    if(state===9||state===10)continue
    if(this.intel[i]<this.intel[ix(f-1)]&&this.intel[next]<=this.intel[i])clip(f,4)
    if(prev===state)continue
    if(state===1||state===2)clip(f,3)
    if(state===5)clip(f,2)
    if(state===3)clip(f,1)
  }
  return clips
 }
 nextClip(t,id){
  const clips=this.moments(id)
  if(!clips.length)return 0
  return (clips.find(p=>p.at>t+.42)||clips[0]).at
 }
 seek(t){
  let x=this.offset(t)
  const a=floor(x),b=min(this.count-1,a+1)
  for(let j=0;j<this.n;j++){
   const off=((a%capacity)*this.n+j)*stride,to=((b%capacity)*this.n+j)*stride
   const c=this.poses[j],step=x-a
   const quick=abs(this.frames[off]-this.frames[to])>(this.track.hyper?8:6)
   for(let i=0;i<columns.length;i++){
    const q=this.frames[off+i],p=this.frames[to+i]
    const f=quick||i>=16||i===12||i===7&&abs(q-p)>1||i===5&&abs(q-p)>2?(step<.5?0:1):step
    c[columns[i]]=q+(p-q)*f
   }
   // A launch changes the height reference from the ramp to open
   // air. Interpolating across that change can put the car inside the lip.
   if(!quick&&this.frames[off+5]===0&&this.frames[to+5]>=3.19){
    const lip=this.track.jumps.find(q=>q.pos>this.frames[off]&&q.pos<=this.frames[to])
    if(lip){
     const u=max(0,(c.s-lip.pos)/max(.0001,this.frames[to]-lip.pos))
     const height=this.track.hyper?7.8:3.2
     c.air=c.s<lip.pos?0:height+u*(this.frames[to+5]-height)
     c.vy=c.s<lip.pos?0:this.frames[to+6]
    }
   }
   const m=(quick&&step>=.5?to:off)/stride*3
   c.rank=this.intel[m]
   c.tactic=this.intel[m+1]
   c.rival=this.intel[m+2]-1
   c.spin=c.s/.345
  }
  return this.poses
 }
}
