import assert from 'node:assert/strict'
import {route,at} from '../src/course.mjs'
import {makePack,recover,advance} from '../src/pack.mjs'
import {encodeProof,prove} from '../src/ghost.mjs'

export function run(index=0,style=0,delay=0){
 const t=route(index),p=makePack(t,{mode:'time',driver:index%5,proveRun:true})
 const r=p.player
 while(!r.done&&r.clock<92){
  const k=at(t.curve,r.s+6)
  const x=t.pads.find(o=>o.pos>=r.s&&o.pos-r.s<64)?.x||0
  const aim=(x-r.x)*2.65-r.dx*1.25+k*850
  const controls=style%2?{steer:Math.tanh(aim*.81)}:{right:aim>.35,left:aim<-.35}
  if(style===2&&r.ticks===640){recover(r);recover(r)}
  if(r.clock<delay)controls.brake=true
  advance(p,controls)
 }
 assert(r.done&&r.clock<92)
 return {track:index,data:encodeProof(r),model:r.model,r}
}
if(!process.argv.includes('--helper')){
 let count=0,max=0
 for(let track=0;track<12;track++)for(let style=0;style<3;style++){
  const {data,model,r}=run(track,style)
  assert.ok(data?.length<3900)
  const line=prove(track,data,model)
  assert.deepEqual(line,{best:r.clock,times:r.times,path:r.path,model})
  assert.equal(prove(track,data+'A',model),null)
  max=Math.max(max,data.length)
  count++
 }
 const {data}=run()
 for(const bad of [false,null,{},2,'','A_','B-','A--','AABC','A_--','B'+'_A_'.repeat(880),'+'.repeat(2155),'A3'.repeat(3180),data.slice(0,-4),data+'\n'])assert.equal(prove(0,bad,0),null)
 for(const bad of [true,'1',12,.3,Infinity,-2])assert.equal(prove(bad,data,0),null)
 for(const bad of [false,'1',8,.8,NaN,-1])assert.equal(prove(0,data,bad),null)
 console.log('Verified',count,'identical full replays with keyboard, analogue, resets. Longest proof',max,'bytes. Malformed commands, oversized runs and invalid classes rejected.')
}
