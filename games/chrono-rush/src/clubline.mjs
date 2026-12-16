import {valid} from './course.mjs'
import {encodeProof} from './ghost.mjs'

// A screen can change tracks or be closed while the request is in flight.
// Keep confirmed results by track and never replace them with a slower read.
export class ClubLine {
 constructor(transport){
  this.transport=transport
  this.entries=new Map()
 }
 state(index){
  if(!this.entries.has(index))this.entries.set(index,{stamp:0,line:null,status:'idle'})
  return this.entries.get(index)
 }
 accept(t,response){
  const line=response?.line,entry=this.state(t.index)
  if(line!==null&&(!valid(line,t)||!Number.isInteger(line.model)||line.model<0||line.model>7||
    !line.path.length||line.best>180||line.times[0]!==0||
    line.times.at(-1)!==line.best||!line.times.every((time,i)=>!i||time>line.times[i-1])))throw Error('Invalid lap')
  if(line&&(!entry.line||entry.line.best>line.best))entry.line={...line,club:true}
  entry.status=entry.line?'ready':'open'
  entry.stamp=Date.now()
  return entry.line
 }
 refresh(t){
  const entry=this.state(t.index)
  if(entry.request)return entry.request
  if(Date.now()-entry.stamp<12000)return Promise.resolve(entry.line)
  const stamp=entry.stamp
  entry.status='loading'
  entry.request=Promise.resolve().then(()=>this.transport(t.index)).then(response=>this.accept(t,response)).catch(()=>{
   if(entry.stamp===stamp)entry.status='offline'
   return entry.line
  }).finally(()=>{entry.request=null})
  return entry.request
 }
 async compete(pack){
  const {track:t,player:r}=pack
  const next=encodeProof(r)
  if(!next)return {state:'long'}
  try{
   const proof=await this.transport(t.index,next,r.model)
   if(!proof?.line||typeof proof.won!=='boolean')throw Error('Invalid record')
   const line=this.accept(t,proof)
   return {state:proof.won?'won':'ranked',time:line.best}
  }catch{return {state:'offline'}}
 }
}
