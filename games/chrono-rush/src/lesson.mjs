// Driver lessons are distance based. Rejoining a checkpoint overwrites the
// missed sector, so the learner always sees one continuous line to the exit.
// Six base64 digits every four metres keep a whole notebook small. There are
// no login details, names, dates or device identifiers in this format.
const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
const {min,max,round,floor,abs,ceil}=Math
const clip=(a,b,c)=>min(c,max(b,a))
const step=4
function cell(v){
 const n=clip(round(v),0,4095)
 return chars[n>>6]+chars[n&63]
}
const digit=(s,i)=>chars.indexOf(s[i])
const pair=(s,i)=>digit(s,i)*64+digit(s,i+1)
export function learn(r){
 if(r.respawn)return
 const i=floor(r.s/step)*6
 if(i===r.log.length){
  const flags=+!!r.braking+2*+(r.air>0)+4*+(r.boost>0)+8*+(r.tow>.35)+16*+(r.controller.coast===true)
  r.log+=cell(2048+r.x*100)+cell(r.v*20)+chars[clip(round(31.5+31.5*r.turn),0,63)]+chars[flags]
 }else if(i+6<r.log.length)r.log=r.log.slice(0,i)
}
export function readLog(s,t,complete=false){
 if(typeof s!=='string'||s.length>6*(1+floor(t.total/step))||s.length%6||/[^A-Za-z0-9_-]/.test(s))return ''
 if(complete&&s.length<6*ceil(t.total/step))return ''
 return s
}
export function lesson(raw,t){
 if(!raw||raw.v!==1||raw.course!==t.index||!Number.isInteger(raw.car)||raw.car<0||raw.car>7||
  !Number.isInteger(raw.ms)||raw.ms<1000||raw.ms>3600000||!readLog(raw.samples,t,true))return null
 return {v:1,course:t.index,car:raw.car,ms:raw.ms,samples:raw.samples}
}
export function recorded(p){
 const r=p.player
 if(!r.done)return null
 return lesson({v:1,course:p.track.index,car:r.model,ms:round(r.clock*1000),samples:r.log},p.track)
}
export function sample(s,x){
 const i=clip(floor(x/step)*6,0,s.length-6),flags=digit(s,i+5)
 return {x:(pair(s,i)-2048)*.01,v:pair(s,i+2)*.05,turn:digit(s,i+4)/31.5-1,brake:!!(flags&1),air:!!(flags&2),boost:!!(flags&4),tow:!!(flags&8),coast:!!(flags&16)}
}
export function lineAt(s,x){
 const i=clip(x/step,0,s.length/6-1),k=floor(i)*6
 const a=pair(s,k),b=pair(s,min(k+6,s.length-6))
 return (a+(b-a)*(i%1)-2048)*.01
}
export function readout(log){
 const rows=[]
 for(let i=0;i<log.samples.length;i+=6){
  const s=i/6*step,p=sample(log.samples,s)
  rows.push([s,round(p.x*100),round(p.v*100),round(p.turn*1000),+p.brake,+p.air,+p.boost,+p.tow,+p.coast])
 }
 return {game:'Chrono Rush',...log,columns:['m','offset_cm','cm_per_s','steering_1000','brake','airborne','boost','draft','coast'],rows}
}
// Track a human's intended line and feed in a short section of the original
// steering. The regular collision planner can take control in a tight pack.
export function study(r,b){
 const s=b.tape.samples
 const pose=sample(s,r.s)
 const ahead=sample(s,r.s+max(8,r.v*.24))
 const v=pose.brake?min(pose.v,ahead.v):pose.v
 b.taughtBrake=+(pose.brake&&r.v>v-2&&!r.air)
 b.taughtSpeed=clip(v+1.6,32,r.race.nitro)
 b.taughtTurn=pose.turn
 const dt=.42
 return clip(lineAt(s,r.s+r.v*dt)+.11*clip((ahead.x-pose.x)*3,-6,6),-8.74,8.74)
}
