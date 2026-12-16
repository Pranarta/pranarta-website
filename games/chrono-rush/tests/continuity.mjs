// Check restoration during jumps, attacks and a pro overtake. Also enforce
// matching surfaces when jumping between the timed samples of a replay.
import assert from 'node:assert/strict'
import {at} from '../src/course.mjs'
import {advance} from '../src/pack.mjs'
import {History,Replay,snapshot} from '../src/history.mjs'
import {ramp} from '../src/path.mjs'
let state
const api={load:()=>state,save:value=>{state=JSON.parse(JSON.stringify(value))}}
const h=new History(api)
const attempts=new Set()
let shots=0,steps=0,overtakes=0,defences=0,checkpoints=0,defenceSaved=0
for(let test=0;test<24;test++){
 const index=test%12
 h.opts.tier=test<12?2:1
 h.opts.driver=test%5
 h.select(index)
 const p=h.grid(),movie=new Replay(p),t=p.track
 assert(!attempts.has(p.seed));attempts.add(p.seed)
 assert.equal(h.grid(p.seed).seed,p.seed)
 let shadow=null,over=false,check=0
 const r=p.player
 while(!r.done&&p.clock<75){
  const lane=t.pads.find(a=>a.pos>r.s&&a.pos<r.s+63)
  const goal=((lane?.x||0)-r.x)*1.6-r.dx*.57+at(t.curve,r.s+6)*185
  const axes={left:goal<-.5,right:goal>.5}
  advance(p,axes)
  if(shadow)advance(shadow,axes)
  movie.record(p)
  if(r.ticks%5===0){
   const attack=p.list.some(a=>a.brain?.intent===1)
   const defend=p.list.some(a=>a.brain?.intent===2)
   if(attack)overtakes++
   if(defend)defences++
   if(shadow&&r.ticks%60===0){
    assert.deepEqual(snapshot(p,h.opts),snapshot(shadow,h.opts))
    steps++
   }
   if(!r.done&&(r.air>0&&r.vy>7.5&&r.check>=check||attack&&!over||defend&&defenceSaved<6)){
    if(r.air>0)check=r.check+1
    if(attack)over=true
    if(defend)defenceSaved++
    h.store(p)
    shadow=new History(api).restore()
    assert(shadow)
    assert.deepEqual(snapshot(p,h.opts),snapshot(shadow,h.opts))
    checkpoints++
   }
  }
 }
 assert.equal(r.done,true)
 if(shadow)assert.deepEqual(snapshot(p,h.opts),snapshot(shadow,h.opts))
 // A 240 Hz sweep across the replay. On every jump, the car must
 // clear the 3.2 m ramp lip without a single frame below the surface.
 for(let k=1;k<movie.duration*240;k++){
  const cars=movie.seek(k/240)
  for(const a of cars){
   if(a.respawn)continue
   const takeoff=t.jumps.find(q=>a.s>q.pos-.8&&a.s<=q.pos+.8)
   if(takeoff){
    const y=a.air||ramp(t,a.s)
    assert(y>2.95,'car under launch ramp '+[index,a.id,k,y,a.s,takeoff.pos])
    shots++
   }
  }
 }
}
assert(overtakes>0&&defences>0)
assert(shots>500&&steps>200)
const copy=new History(api)
assert(copy.slots.length>=12)
const slotCount=copy.slots.length
assert.equal(copy.attempt,attempts.size)
state.tour.slots.at(-1).list[0].s=1e7
assert.equal(new History(api).slots.length,slotCount-1)
console.log({checkpoints,steps,shots,overtakes,defences,attempts:attempts.size,slotCount})
