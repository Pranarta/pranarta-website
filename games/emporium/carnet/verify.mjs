// Compare the notebook algorithm with the actual runner for all legal plans.
import fs from 'node:fs/promises'
import {strict as assert} from 'node:assert'
import {buildModel} from './model.mjs'
const [book,transcript]=process.argv.slice(2)
const page=await fs.readFile(book,'utf8')
const data=JSON.parse(page.split('\nconst data=')[1].split(';\n')[0])
assert(page.includes(buildModel.toString()))
const {catalog,solve}=buildModel(data.kinds)
const rows=new Map()
for(const str of (await fs.readFile(transcript,'utf8')).split(/\r?\n/)){
 if(!str.startsWith('PLAN '))continue
 const [,hero,plan,value]=str.split(' ')
 assert.equal(value.length,150)
 rows.set(hero+plan,value)
}
let checks=0,plans=0
for(const [id,hero] of Object.entries(catalog)){
 assert.equal(hero.paths.length,id==='Priest'?168:192)
 for(const preset of hero.sets)assert(rows.has(id+preset.join('')))
 for(const p of hero.paths){
  const key=id+p.join('')
  let encoded=''
  for(const [tier,count] of hero.rows.entries()){
   for(let i=0;i<count;i++){
    const answer=solve(hero,p,tier,i)
    assert.equal(answer[tier],i)
    encoded+=answer.join('')
    checks++
   }
  }
  assert.equal(encoded,rows.get(key),key)
  plans++
 }
 console.log(id,hero.paths.length)
}
assert.equal(plans,936)
assert.equal(checks,23400)
console.log('PASS',plans,'plans,',checks,'individual talent choices matched in both implementations')
