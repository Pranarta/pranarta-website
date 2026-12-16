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

// Race analysis must reproduce the real decisions and the measured path.
// Test live switching, loss of a checkpoint and wraparound beyond 200 s.
let attacks=0,defence=0,clips=0,points=0
for(let i=0;i<12;i++){
 const p=makePack(route(i),{tier:2,seed:2332+i,driver:i%5}),tape=new Replay(p)
 while(!p.player.done&&p.clock<75){
   advance(p,pilot(p.player))
   tape.record(p)
   if(p.player.ticks%5)continue
   const frame=tape.seek(tape.duration)
   p.list.forEach(r=>{
    const f=frame[r.id]
    assert.equal(f.s,Math.fround(r.s))
    assert.equal(f.rank,1+p.order.indexOf(r))
    if(f.tactic===1||f.tactic===2){
     assert.equal(f.tactic,r.brain.intent)
     assert.equal(f.rival,r.brain.rival)
     assert(f.rival>=0&&f.rival!==r.id)
     if(f.tactic===1)attacks++
     if(f.tactic===2)defence++
    }
   })
 }
 for(const r of p.list){
   const events=tape.moments(r.id)
   clips+=events.length
   for(const [j,e] of events.entries()){
    const seek=tape.nextClip(e.at,r.id)
    assert.equal(seek,events[(j+1)%events.length].at)
    const expected=[]
    for(let n=0;n<59&&e.at+n/24<=tape.duration;n++){
     const v=tape.seek(e.at+n/24)[r.id]
     expected.push([v.s,v.x])
    }
    const before=tape.poses.map(x=>({...x}))
    tape.trace(e.at,r.id,(index,s,x,air,brake,boost,tick)=>{
     // The ring uses exact 24 Hz timestamps.
     assert(Number.isFinite(s+x+air+brake+boost+tick))
     assert(index>=0&&index<=58)
     if(expected[index])assert(Math.abs(s-expected[index][0])<.001&&Math.abs(x-expected[index][1])<.001)
     points++
    })
    assert.deepEqual(tape.poses,before)
   }
 }
}
assert(attacks>0&&defence>0&&clips>0&&points>1000)
const longRun=makePack(route(0),{mode:'time'}),movie=new Replay(longRun)
for(let i=1;i<=5025;i++){longRun.player.s=i*.17;movie.record(longRun,true)}
assert.equal(movie.duration,200)
assert.equal(movie.seek(0)[0].s,Math.fround(225*.17))
longRun.player.s=0;movie.record(longRun,true)
let rows=0
movie.trace(movie.duration-5/24,0,()=>rows++)
assert.equal(rows,5)
console.log({attacks,defence,clips,points})
