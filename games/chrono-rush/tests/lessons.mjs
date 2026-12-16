// Compare normal and taught drivers, with matched car and start, on a clear
// track. Separately test the complete grid and save/resume around a jump.
import assert from 'node:assert/strict'
import {History,snapshot} from '../src/history.mjs'
import {route,at} from '../src/course.mjs'
import {makePack,advance} from '../src/pack.mjs'
import {lesson,recorded,lineAt,readout} from '../src/lesson.mjs'
let save,api={load:()=>save,save:data=>{save=JSON.parse(JSON.stringify(data))}}
let trained=0,plain=0,n=0,decisions=0,rounds=0,driven=0
for(let idx=0;idx<12;idx++){
 const t=route(idx)
 const drive=(p)=>{
  const a=p.player
  const pad=t.pads.find(e=>e.pos>a.s&&e.pos-a.s<64)
  const target=(pad?.x??(idx%2?2:-2))+Math.cos(a.s/36)*1.02
  const v=(target-a.x)*2.65-a.dx*1.25+at(t.curve,a.s+5)*350
  return {left:v<-.35,right:v>.35,brake:(a.s>241&&a.s<252)}
 }
 const test=makePack(t,{driver:idx%5,tier:2})
 while(!test.player.done&&test.clock<90)advance(test,drive(test))
 const tape=recorded(test)
 assert(tape)
 assert.equal(lesson({...tape,course:12},t),null)
 assert.equal(lesson({...tape,samples:'xx'},t),null)
 assert.deepEqual(tape,lesson(readout(tape),t))
 assert(readout(tape).rows.some(row=>row[5]))
 for(let tier=0;tier<3;tier++){
  const h=new History(api)
  h.setMode('race');h.opts.tier=tier;h.select(idx)
  h.lessons[idx]=tape
  const p=h.grid(31415+idx)
  let clone
  while(!p.player.done&&p.clock<75){
   const cmd=drive(p)
   advance(p,cmd)
   if(clone)advance(clone,cmd)
   if(!clone&&p.player.air){
    h.store(p)
    clone=new History(api).restore()
    assert(clone)
    assert.deepEqual(snapshot(p,h.opts),snapshot(clone,h.opts))
   }
  }
  assert(clone&&p.player.done)
  assert.deepEqual(snapshot(p,h.opts),snapshot(clone,h.opts))
  assert.equal(p.list[1].falls,0)
  assert(recorded(p))
  h.finish(p,[])
  const hh=new History(api);assert.deepEqual(hh.learner,tape)
  const alone=active=>{
   const g=makePack(t,{tier,driver:2,seed:333,lesson:active?tape:null,roster:[0,tape.car]})
   const a=g.list[1]
   for(const enemy of g.list)if(enemy!==a)enemy.done=true
   let error=0,N=0
   while(!a.done&&g.clock<85){
    advance(g)
    if(a.s>100&&a.ticks%6===0){
     error+=Math.abs(lineAt(tape.samples,a.s)-a.x);N++
     if(a.brain.imitate)decisions++
     if(active)driven++
    }
   }
   assert(a.done&&a.falls===0)
   return error/N
  }
  plain+=alone(false);trained+=alone(true)
  n++;rounds++
 }
}
console.log({rounds,defaultError:plain/n,echoError:trained/n,imitated:decisions/driven,bytes:JSON.stringify(save).length})
assert(trained<plain*.72)
