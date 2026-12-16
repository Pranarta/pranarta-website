import {route,at,valid,step,launch} from '../src/course.mjs'
import {advance,classify,makePack} from '../src/pack.mjs'
import {History,Replay} from '../src/history.mjs'
import assert from 'node:assert/strict'
let saved,scored=[]
const api={load:()=>saved,save:m=>saved=JSON.parse(JSON.stringify(m)),score:x=>scored.push(x)}
const pilot=(lead)=>{
 const t=lead.track
 const pad=t.pads.find(p=>p.pos>lead.s&&p.pos<lead.s+62)
 let desired=(pad?.x||0)-lead.x
 const aim=desired*1.6-lead.dx*.57+at(t.curve,lead.s+6)*185
 return {left:aim<-.47,right:aim>.47}
}
let played=0
for(let i=0;i<12;i++){
 let hist=new History(api)
 hist.setMode('cup')
 hist.select(i)
 assert.equal(hist.current,i)
 const pack=hist.build(165+i)
 const movie=new Replay(pack)
 while(pack.clock<6.35+i*.41){
   advance(pack,pilot(pack.player))
   movie.record(pack)
 }
 hist.store(pack)
 const other=new History(api)
 const next=other.restore()
 assert.ok(next)
 while(!pack.player.done&&pack.clock<92){
  const axes=pilot(pack.player)
  advance(pack,axes)
  advance(next,axes)
  movie.record(pack)
 }
 assert.equal(pack.player.done,true)
 assert.equal(next.player.clock,pack.player.clock)
 assert.equal(pack.rank,next.rank)
 assert.deepEqual(classify(pack),classify(next))
 movie.seek(movie.duration*.67)
 assert.ok(movie.poses.every(a=>a.s>0&&Number.isFinite(a.s)))
 const results=classify(pack)
 const report=hist.finish(pack,results)
 assert.equal(saved.tour.pending,null)
 assert.equal(report.stage,i%3+1)
 assert.equal(report.over,i%3===2)
 assert.equal(scored.length,0)
 played++
}
let hist=new History(api)
hist.setMode('time')
for(let i=0;i<12;i++){
 hist.select(i)
 const p=hist.build()
 while(!p.player.done&&p.clock<75){
    const y=at(p.track.curve,p.player.s+5)
    const target=p.track.pads.find(o=>o.pos>=p.player.s&&o.pos-p.player.s<64)?.x||0
    const force=(target-p.player.x)*2.65-p.player.dx*1.25+y*850
    advance(p,{right:force>.35,left:force<-.35})
 }
 assert.ok(p.player.done)
 hist.finish(p,classify(p))
 assert.equal(scored.length,i+1)
 assert.ok(valid(saved.records[i],route(i)))
}
let keep=JSON.stringify(saved)
const d=new History({...api,seed:14778})
assert.equal(d.current,14778%3)
d.write()
assert.equal(keep,JSON.stringify(saved))
assert.equal(new History(api).records.length,12)
console.log(played,'cup events restored with 6 identical finish times each.',scored.length,'valid time-trial ghosts. No writes in duel mode. Stored',keep.length,'bytes')
