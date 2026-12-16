import assert from 'node:assert/strict'
import {impactPack,stadium,stepImpact,restoreImpact,snapshotImpact,ImpactReplay,validImpact,medalsFor,arenas} from '../src/impact.mjs'
let total=0,checks=0,done=0
const n=+(process.argv[2]||1)
const fresh=(id,config)=>impactPack(stadium(id),config)
function run(i,driver,turn,plan,trace=false){
 const config={mode:'impact',driver,color:3,assist:1,auto:true,tier:0}
 const p=fresh(i,config),m=trace?new ImpactReplay(p):null
 let second=null,hit=-1
 let prev=0
 let top=0
 const log=p=>JSON.stringify([p.score,p.hits,p.cells,p.cores,p.chain,p.used,p.first,p.end,p.list.map(c=>[c.s,c.x,c.y,c.qw,c.damage]),p.boxes.map(c=>c.x),p.dents,p.breaks])
 while(!p.player.done){
  const dt=p.clock-p.first,player=p.player
  let steer=p.first<0?(turn-player.x)*.22-player.dx*.083:plan>1?Math.sin(dt*2+.17*turn)*.87:0
  const brake=plan>0&&p.first>=0&&((dt>.27&&dt<.49)||(dt>1.92&&dt<2.1)||(dt>3.74&&dt<3.86))
  stepImpact(p,{steer,brake})
  if(p.first<0)assert.equal(p.score,0,JSON.stringify([i,driver,turn,plan,p.clock,player.s,p.breaks.slice(-1),p.boxes.filter(c=>c.active).slice(-1)]))
  assert(p.score>=prev&&p.score===p.damage+p.bonus&&Number.isFinite(p.clock))
  if(p.first>=0&&hit===-1)hit=p.clock
  prev=p.score
  m?.record(p,p.player.done)
  top=Math.max(top,...p.list.map(a=>a.y),...p.boxes.map(b=>b.y))
  if(second)stepImpact(second,{steer,brake})
  if(trace&&(player.ticks===291||hit>=0&&player.ticks===Math.round(hit*120)+124)){
    if(second)assert.equal(log(second),log(p))
    const s=JSON.parse(JSON.stringify(snapshotImpact(p,config)))
    assert(validImpact(s));assert(!validImpact({...s,tape:'bad'}))
    assert(!validImpact({...s,tape:s.tape.repeat(20)}))
    second=restoreImpact(s,config)
    assert.equal(log(second),log(p))
    checks++
  }
 }
 if(trace){
  assert(second&&second.player.done)
  assert.equal(log(p),log(second))
  for(let tt=0;tt<=m.duration;tt+=.027){
   let a=m.seek(tt)
   assert(a.every(c=>Number.isFinite(c.x+c.s+c.v+c.qw+c.spin+c.rpm)&&c.y>-.11))
   assert(m.cargo.every(c=>Number.isFinite(c.y+c.s+c.qw)&&c.y>-.25))
  }
  assert(Math.abs(m.seek(m.duration)[0].x-p.player.x)<.001)
  assert(m.nextClip(0)>=0)
 }
 assert(p.player.ticks<2200&&p.first>0&&p.first<6,'stuck '+i+' '+driver+' '+turn+' '+p.first)
 assert(p.hits<p.list.length&&p.used<=3&&p.used>=0&&p.charges+p.used<=3)
 assert(p.dents.length<=3*p.list.length&&p.cells+p.cores<=p.boxes.length)
 assert(Number.isFinite(top)&&top<72)
 done++;total+=p.score
 return {score:p.score,top,stars:medalsFor(i,p.score),pulses:p.used,cars:p.hits}
}
const start=performance.now()
for(let i=16;i<20;i++){
 const info=[]
 for(let j=0;j<n;j++)for(let plan=0;plan<3;plan++)for(let k=0;k<(n>1?8:1);k++){
  const driver=n>1?k:(i+plan+2)%8
  const turn=j===0?0:j===1?-5:j===2?5:Math.sin(.75+driver*17+j*1.918)*9
  info.push(run(i,driver,turn,plan,j===0&&plan===2&&!k))
 }
 const scores=info.map(q=>q.score).sort((a,b)=>a-b)
 const pct=i=>scores[Math.floor(i*scores.length)]
 const avg=k=>Math.round(info.filter((q,j)=>Math.floor(j/(n>1?8:1))%3===k).reduce((a,r)=>a+r.score,0)/info.length*3)
 console.log(i,'scores',scores[0],pct(.2),pct(.5),pct(.8),pct(.95),scores.at(-1),'by plan',avg(0),avg(1),avg(2),'peak',Math.round(Math.max(...info.map(a=>a.top))),'stars',[0,1,2,3].map(n=>info.filter(o=>o.stars===n).length))
}
console.log('PASS',done,'complete runs',checks,'bit-exact restores',Math.round(performance.now()-start),'ms')


// Every arena has its own resumable run. Racing, time trials and the
// existing progression must survive all four arena saves in parallel.
import {History} from '../src/history.mjs'
let data,posts=0
const api={load:()=>data,save:o=>{data=JSON.parse(JSON.stringify(o))},score:()=>posts++}
let profile=new History(api)
profile.select(8)
profile.setMode('impact')
assert.equal(profile.current,18)
let memory=[]
for(let i=16;i<20;i++){
 profile.select(i)
 const p=profile.grid()
 for(let n=0;n<1000&&p.first<0;n++)stepImpact(p)
 assert(p.first>=0)
 // A one-frame press during initial slow motion is buffered, including
 // across a complete reconstruction from the saved input stream.
 stepImpact(p,{brake:true})
 for(let n=0;n<4;n++)stepImpact(p)
 assert.equal(p.used,0)
 profile.store(p)
 memory.push([p.player.x,p.score,p.clock,p.aim,p.tape])
}
profile=new History(api)
profile.setMode('race')
assert.equal(profile.current,8)
assert.equal(profile.checkpoint,null)
profile.setMode('time')
assert.equal(profile.current,8)
profile.setMode('hyper')
assert.equal(profile.current,14)
profile.setMode('impact')
for(let i=16;i<20;i++){
 profile.select(i)
 const p=profile.restore()
 assert.equal(p.track.index,i)
 assert.deepEqual([p.player.x,p.score,p.clock,p.aim,p.tape],memory[i-16])
 for(let n=0;n<26;n++)stepImpact(p)
 assert.equal(p.used,1)
 while(!p.player.done)stepImpact(p)
 const a=profile.finish(p,[])
 assert.equal(a.medals,medalsFor(i,p.score))
 assert.equal(a.stars,a.medals)
 assert.equal(profile.checkpoint,null)
 const saved=profile.awards
 const repeat=profile.finish(p,[])
 assert.equal(repeat.stars,0)
 assert.equal(repeat.best,false)
 assert.equal(repeat.old,p.score)
 assert.equal(profile.awards,saved)
 profile=new History(api)
 assert.equal(profile.awards,saved)
 assert.equal(profile.impactScores[i-16],p.score)
}
assert(profile.awards>0&&profile.owns(5))
assert.equal(profile.impactSlots.filter(Boolean).length,0)
assert.equal(posts,0)
const duel=new History({...api,seed:37})
duel.setMode('impact')
assert.equal(duel.opts.mode,'time')
assert.equal(duel.awards,0)
assert.equal(duel.current,1)
console.log('PASS 4 arena saves with buffered taps, unlocks, medals, replay, isolation and duplicate results')
