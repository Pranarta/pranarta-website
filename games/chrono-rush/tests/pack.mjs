import {route,at,STEP} from '../src/course.mjs'
import {makePack,advance,paceOrder} from '../src/pack.mjs'
import {brain} from '../src/drivers.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
const runs=[],n=Number(process.argv[2]||1),s=performance.now()
const driverType=process.env.PILOT||'pro',level=+(process.env.LEVEL||1)
const models=(process.env.MODELS||"0,1,2,3,4").split(",").map(Number)
const stats={defend:0,pass:0,boost:0,tow:0,brake:0,line:0}
for(let trial=0;trial<n;trial++)for(let tier=0;tier<3;tier++){
 let losses=0
 for(let i=+(process.env.FIRST||0);i<+(process.env.END||12);i++){
   const t=route(i)
   const pack=makePack(t,{tier,driver:models[trial%models.length],seed:1234+trial*178,assist:level})
   if(driverType==='pro')pack.player.brain=brain(0,2,473+trial*218)
   const lead=pack.player
   let overtake=0,problems=0,bad=0,was=5
   let records=[]
   while(pack.clock<95&&pack.list.some(r=>!r.done)){
    let input={}
    if(driverType==='key'){
     const pad=t.pads.find(e=>e.pos>lead.s&&e.pos-lead.s<64)
     const force=((pad?.x||0)-lead.x)*2.65-lead.dx*1.25+at(t.curve,lead.s+5)*350
     input.left=force<-.35;input.right=force>.35
    }
    if(driverType==='arcade'){
     const pad=t.pads.find(p=>p.pos>lead.s&&p.pos<lead.s+62)
     let desired=(pad?.x||0)-lead.x
     const aim=desired*1.6-lead.dx*.57+at(t.curve,lead.s+6)*185
     input.left=aim<-.47;input.right=aim>.47
    }
    advance(pack,input)
    if(pack.rank<was)overtake+=was-pack.rank
    was=pack.rank
    if(lead.ticks%16===0){
     for(const r of pack.list)if(!r.done){
      if(!Number.isFinite(r.s)||!Number.isFinite(r.x)||Math.abs(r.x)>34)throw Error('bad physics')
      if(r.id)stats[r.brain.decision]++
      if(r.s<r.prevS-.01&&!r.rejoin)bad++
     }
    }
   }
   for(const r of pack.order)records.push({id:r.id,t:+r.clock.toFixed(2),pads:r.pads,h:r.hits,f:r.falls,end:r.done})
   if(pack.rank!==1)losses++
   runs.push({trial,tier,i,pads:t.pads.length,rank:pack.rank,records})
   const cpu=records.filter(r=>r.id)
   const issue=cpu.filter(r=>!r.end||r.f>0)
   if(n===1||issue.length)console.log(tier,i,'#'+pack.rank,records.map(r=>r.t.toFixed(1)).join(' '),'pads',records.map(r=>r.pads).join('/'),'hits',cpu.reduce((a,r)=>a+r.h,0),'falls',issue.length,'unfinished',issue.filter(r=>!r.end).length)
   if(issue.some(r=>!r.end))problems++
   assert.equal(bad,0)
 }
 console.log('lost',losses,trial,tier)
}
await fs.mkdir('qa',{recursive:true})
await fs.writeFile('qa/runs-'+driverType+'.json',JSON.stringify(runs))
for(let tier=0;tier<3;tier++){
 const all=runs.filter(r=>r.tier===tier)
 const ai=all.flatMap(r=>r.records.filter(c=>c.id!==0))
 const human=all.map(r=>r.records.find(c=>c.id===0))
 const sum=(arr,key)=>arr.reduce((v,r)=>v+r[key],0)
 console.log({tier,total:all.length,cars:ai.length,DNF:ai.filter(r=>!r.end).length,falls:sum(ai,'f'),hits:sum(ai,'h'),wins:all.filter(r=>r.rank===1).length,failed:sum(human,'f'),pads:sum(ai,'pads')/(sum(all,'pads')*5)})
}
console.log('runtime',Math.round(performance.now()-s),stats)
