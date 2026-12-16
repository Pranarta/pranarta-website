import {makePack,advance} from '../src/pack.mjs'
import {route} from '../src/course.mjs'
import assert from 'node:assert/strict'
const runs=Number(process.argv[2]||1)
let n=0,problems=[]
for(let trial=0;trial<runs;trial++)for(let index=0;index<12;index++)for(let driver=0;driver<5;driver++)for(let tier=0;tier<3;tier++){
 const p=makePack(route(index),{driver,tier,seed:(31415+index*607+Math.imul(trial,0x9e3779b9))>>>0})
 let first=-1
 for(let j=0;j<282;j++)advance(p,{},e=>{if(e==='bump'&&first===-1)first=j})
 if(first>=0)problems.push([trial,index,driver,tier,first])
 n++
}
console.log(n,'starts',problems.length,'contacts',problems.slice(0,8))
assert.equal(problems.length,0)
