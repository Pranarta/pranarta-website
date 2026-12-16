import {route,at} from '../src/course.mjs'
import {makePack,advance} from '../src/pack.mjs'
import assert from 'node:assert/strict'
const n=+(process.argv[2]||4)
for(const pilot of ['passive','keys','smooth']){
let problems={},total=0
for(let seed=0;seed<n;seed++)for(let tier=0;tier<3;tier++)for(let i=12;i<16;i++)for(let driver=0;driver<8;driver++){
 const t=route(i),p=makePack(t,{mode:'hyper',driver,seed:185+seed*6543+tier*174+driver*772,tier}),lead=p.player
 let command=0
 total++
 while(lead.ticks<275){
  const pad=t.pads.find(a=>a.pos>lead.s&&a.pos<lead.s+1.15*lead.v+23)
  const k=at(t.curve,lead.s+7)
  const err=(lead.air?0:pad?.x||0)-lead.x
  const steer=k*lead.v**2*.46/lead.race.grip+(err*9-3.98*lead.dx)/lead.race.grip
  if(pilot==='keys'){
    if(lead.ticks%14===0)command=Math.abs(steer)<.145?0:Math.sign(steer)
    advance(p,{left:command===-1,right:command===1})
  }else if(pilot==='passive')advance(p,{})
  else advance(p,{steer:Math.round(steer*9)/9})
  const hit=p.list.filter(r=>r.hits)
  if(hit.length){
   const key=i+':'+driver+' '+hit.map(r=>r.id).join('-')
   const info=(problems[key]??={n:0,first:999,time:[],x:[]});info.n++
   if(info.first>lead.ticks){info.first=lead.ticks;info.x=hit.map(r=>r.x.toFixed(1));info.time=hit.map(r=>[r.model,r.s.toFixed(2),r.v.toFixed(1)])}
   break
  }
 }
}
console.log(pilot,total,Object.keys(problems).length,JSON.stringify(problems).slice(0,875))
if(Object.keys(problems).length)process.exitCode=1
}
