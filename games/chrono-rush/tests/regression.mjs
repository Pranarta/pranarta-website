import {simulation as R} from '../src/course.mjs'
import assert from 'node:assert/strict'
function pilot(i,m){
 const r=R.launch(R.route(i,m))
 const events=[]
 while(!r.done && r.clock<80) {
   const y=r.track.curve[Math.floor(r.s+5)]
   const target=r.track.pads.find(p=>p.pos>=r.s && p.pos-r.s<64)?.x || 0
   const force=(target-r.x)*2.65-r.dx*1.25+y*850
   R.step(r,{right:force>.35,left:force<-.35},e=>events.push(e))
   assert.ok(Number.isFinite(r.s)&&r.s>=0)
   assert.ok(Number.isFinite(r.x)&&Math.abs(r.x)<=14)
 }
 assert.ok(r.done)
 assert.ok(r.score>0&&r.score<=999999)
 assert.equal(r.falls,0)
 assert.equal(r.medal,0)
 assert.equal(events.filter(x=>x==='finish').length,1)
 assert.equal(events.filter(x=>x==='jump').length,r.track.jumps.length)
 assert.equal(events.filter(x=>x==='land').length,r.track.jumps.length)
 assert.equal(events.filter(x=>x==='check').length,r.track.checks.length-2)
 const record={best:r.clock,times:r.times,path:r.path}
 assert.ok(R.valid(record,r.track))
 assert.ok(!R.valid({...record,path:[1e5,1e9,0]},r.track))
 const ghost={}
 assert.ok(R.replay(record,42,ghost))
 assert.equal(ghost.s,record.path[21]/100)
 assert.ok(!R.replay(record,r.ticks+999,ghost))
 const snapshot=JSON.stringify(r)
 R.step(r,{left:true},()=>assert.fail())
 assert.equal(snapshot,JSON.stringify(r))
 console.log(i,m,r.clock,r.score,r.pads)
 return [r.score,r.clock,r.path]
}
for(let i=0;i<3;i++){
 const a=pilot(i,1)
 assert.deepEqual(a,pilot(i,1))
 assert.equal(a[0],pilot(i,-1)[0])
 const t=R.route(i),b=R.launch(t)
 b.s=t.jumps[0].pos-1
 b.v=21
 b.check=1
 for(let j=0;j<175;j++)R.step(b,{brake:true})
 assert.ok(b.respawn>0)
 assert.equal(b.falls,1)
 for(let j=0;j<115;j++)R.step(b,{})
 assert.ok(b.s>=t.checks[1] && b.s<t.checks[1]+14)
 const sec=b.clock
 R.back(b)
 assert.equal(b.clock,sec)
 assert.equal(b.s,t.checks[1])
 const edge=R.launch(t)
 for(let j=0;j<400;j++)R.step(edge,{left:true})
 assert.ok(edge.falls>0)
}
console.log('Physics, jumps, timing, mirror, medals, ghost and seeded retry verified.')
