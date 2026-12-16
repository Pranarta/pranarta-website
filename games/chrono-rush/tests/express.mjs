import {route,at} from '../src/course.mjs'
import {makePack,advance} from '../src/pack.mjs'
import {brain} from '../src/drivers.mjs'
import assert from 'node:assert/strict'
const {abs}=Math
let matrix={},wins=Array.from({length:3},()=>Array(8).fill(0))
let completed=0,bad=0,falls=0,highest=0,stunts=0,dist=0,speed=0,contacts=0,count=0,early=0
const n=+(process.argv[2]||1)
for(let seed=0;seed<n;seed++)for(let tier=0;tier<3;tier++)for(let circuit=12;circuit<16;circuit++)for(let driver=0;driver<8;driver++){
 const t=route(circuit),p=makePack(t,{mode:'hyper',driver,seed:185+seed*6543+tier*174+driver*772,tier}),lead=p.player
 if(process.env.AI)lead.brain=brain(0,2,11474+seed)
 const start=Array(6).fill(null)
 let top=0,launch=0,command=0
 while(p.seconds<140&&p.clock<190&&p.list.some(r=>!r.done)){
  const pad=t.pads.find(a=>a.pos>lead.s&&a.pos<lead.s+1.15*lead.v+23)
  const k=at(t.curve,lead.s+7)
  const err=(lead.air?0:pad?.x||0)-lead.x
  const steer=k*lead.v**2*.46/lead.race.grip+(err*9-3.98*lead.dx)/lead.race.grip
  if(process.env.PILOT==='keys'){
    if(lead.ticks%14===0)command=Math.abs(steer)<.145?0:Math.sign(steer)
    advance(p,{left:command===-1,right:command===1})
  }else if(process.env.PILOT==='passive')advance(p,{})
  else advance(p,{steer:Math.round(steer*9)/9})
  for(const r of p.list){
    if(!Number.isFinite(r.s)||!Number.isFinite(r.x)||!Number.isFinite(r.air))throw Error('invalid motion')
    if(r.air&&!r.prevAir)start[r.id]=r.s
    if(!r.air&&r.prevAir&&start[r.id]){
      stunts++
      dist=Math.max(dist,r.s-start[r.id])
      start[r.id]=null
    }
    highest=Math.max(highest,r.air);speed=Math.max(speed,r.v)
  }
  top=Math.max(top,lead.v)
  if(lead.ticks===260)early+=p.list.reduce((v,r)=>v+r.hits,0)
 }
 const human=matrix[circuit]??={time:[],speed:[],hits:[],wins:[0,0,0]}
 if(p.rank===1){human.wins[tier]++;wins[tier][driver]++}
 if(!tier&&!seed){human.time.push(+lead.clock.toFixed(2));human.speed.push(Math.round(top*3.6));human.hits.push(lead.hits)}
 for(const r of p.list){
  completed+=+r.done
  if(!r.done)bad++
  if((!r.done||r.falls)&&falls<4)console.log('problem',seed,circuit,tier,driver,r.id,r.model,r.s,r.falls)
  falls+=r.falls
  contacts+=r.hits
 }
 count+=6
}
for(const [id,m]of Object.entries(matrix))console.log(id,'s',m.time.join(' '),'km/h',m.speed.join(' '),'hits',m.hits.join(' '),'won',m.wins.join(' '))
console.log('wins by driver',JSON.stringify(wins),'out of',n*4)
console.log(JSON.stringify({completed,count,bad,falls,stunts,highest,dist,kmh:Math.round(speed*3.6),contacts,early}))
assert.equal(bad,0)
assert.equal(early,0)
if(!process.env.PILOT)assert.equal(falls,0)
assert(dist>295&&highest>19&&speed*3.6>530)
