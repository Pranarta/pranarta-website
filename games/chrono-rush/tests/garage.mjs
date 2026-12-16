import assert from 'node:assert/strict'
import {History,Replay} from '../src/history.mjs'
import {makePack,classify,advance} from '../src/pack.mjs'
import {brain} from '../src/drivers.mjs'
let save,posts=0
const api={save:v=>save=JSON.parse(JSON.stringify(v)),load:()=>save,score:()=>posts++}
const fresh=()=>new History(api)
let h=fresh()
assert.equal(h.awards,0)
assert.equal(h.nextCar,5)
for(let id=0;id<5;id++)assert(h.owns(id))
for(let id=5;id<8;id++)assert(!h.owns(id))
h.pick(3);h.pick(7);h.write()
assert.equal(fresh().opts.driver,3)
function finish(h,i,rank){
 h.select(i)
 const p=h.build()
 Object.assign(p.player,{done:true,clock:60})
 p.rank=rank
 const result=h.finish(p,[])
 assert.equal(h.awards,fresh().awards)
 return result
}
assert.equal(finish(h,0,6).newCar,5)
assert.equal(finish(h,0,2).stars,1)
h.setMode('cup')
h.setMode('race')
assert.equal(finish(h,0,5).stars,0)
assert.equal(finish(h,0,1).stars,1)
assert.equal(finish(h,1,1).newCar,6)
h=fresh()
assert.equal(h.awards,6)
delete save.tour.awards
save.tour.ranks.length=12
h=fresh()
assert.equal(h.awards,6)
assert.equal(h.current,1)
assert(h.owns(6)&&!h.owns(7))
finish(h,2,1);finish(h,6,1)
assert.equal(finish(h,7,3).newCar,7)
assert.equal(h.awards,14)
h.pick(7)
h.setMode('hyper')
assert.equal(h.current,14)
assert.equal(h.nextCar,-1)
h.setMode('time')
assert.equal(h.current,7)
h.setMode('hyper')
let bestAir=0,maxkm=0,maxDistance=0,passed=0
for(let level=0;level<3;level++)for(let i=12;i<16;i++){
 h=fresh()
 h.opts.tier=level
 h.setMode('hyper')
 h.select(i)
 h.pick(7)
 const p=h.grid()
 const a=p.player
 const movie=new Replay(p)
 while(a.air<17&&p.clock<54){advance(p,{});movie.record(p)}
 assert(a.air>=17)
 h.store(p)
 const restored=fresh()
 const q=restored.restore()
 assert(q&&q.track.index===i&&q.player.model===7)
 assert.deepEqual(q.player.air,a.air)
 const arrival=r=>{
  while(!r.player.done&&r.clock<178){
   const lead=r.player,k=r.track.curve[Math.floor(lead.s+6)]
   const target=r.track.pads.find(x=>x.pos>lead.s&&x.pos<lead.s+135)?.x||0
   const steer=k*lead.v**2*.457/lead.race.grip+((target-lead.x)*8.5-lead.dx*4)/lead.race.grip
   advance(r,{steer})
   if(r===p)movie.record(p)
   bestAir=Math.max(bestAir,r.player.air)
   maxkm=Math.max(maxkm,r.player.v*3.6)
  }
  assert(r.player.done)
  return classify(r)
 }
 const outcome=arrival(p)
 assert.deepEqual(arrival(q),outcome)
 assert.equal(a.peak,q.player.peak)
 assert.equal(a.longest,q.player.longest)
 maxDistance=Math.max(maxDistance,a.longest)
 for(let t=0;t<movie.duration;t+=.082){
  movie.seek(t)
  for(const sample of movie.poses)assert(Number.isFinite(sample.s)&&Number.isFinite(sample.air))
 }
 h.finish(p,outcome)
 const saved=fresh()
 assert.equal(saved.checkpoint,null)
 assert.equal(saved.result.peak,a.peak);assert.equal(saved.result.longest,a.longest)
 passed++
}
assert.equal(posts,0)
console.log('All 3 unlocks, v1 restoration,',passed,'identical high speed saves from midair and continuous replays.',{maxkm,bestAir,maxDistance})
