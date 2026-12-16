// The only proof accepted for a club record is a bounded stream of driving
// inputs. Re-run the exact same fixed-step simulation at 120 Hz on the server.
// A client never supplies the shared path, clock, split times, player, or name.
import {route,launch,step,back,valid} from './course.mjs'
const ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
const maxTicks=21588,limit=3850
const command=n=>({steer:(n%31-15)/15,brake:n>=31})
const controls=Array.from({length:62},(_,n)=>command(n))
export function proofInput(r,axes){
 const x=(axes.steer||0)+Number(!!axes.right)-Number(!!axes.left)
 const n=Math.max(0,Math.min(30,Math.round(15+x*15)))+(axes.brake?31:0)
 if(r.proof){
  if(r.ticks>=maxTicks)r.proof=null
  else{
   if(r.proof.reset){
    r.proof.frames.push(62);r.proof.reset=false
   }
   r.proof.frames.push(n)
  }
 }
 return controls[n]
}
// In most keyboard runs a single command spans dozens of ticks. Duplicated
// frames on analogue devices can be packed in pairs without resampling them.
export function encodeProof(r){
 const f=r.proof?.frames
 if(!f?.length||!r.done||!r.recordable||r.ticks>maxTicks)return null
 const paired=!f.includes(62)&&f.every((n,i)=>!(i&1)||n===f[i-1])
 const stride=paired?2:1
 let out=paired?(f.length%2?'C':'B'):'A'
 for(let i=0;i<f.length;){
  const n=f[i]
  let count=1
  while(count<67&&f[i+count*stride]===n)count++
  if(count>=4)out+='_'+ABC[n]+ABC[count-4]
  else out+=ABC[n].repeat(count)
  i+=count*stride
  if(out.length>limit)return null
 }
 return out
}
export function prove(track,data,model){
 if(!Number.isInteger(track)||track<0||track>=12||!Number.isInteger(model)||model<0||model>7||
    typeof data!=='string'||data.length<2||data.length>limit||!/^[ABC][A-Za-z0-9_-]+$/.test(data))return null
 const stepSize=data[0]==='A'?1:2
 const frames=[]
 let ticks=0,reset=false
 for(let i=1;i<data.length;){
  let n=ABC.indexOf(data[i++]),count=1
  if(n===63){
   if(i+1>=data.length)return null
   n=ABC.indexOf(data[i++])
   count=ABC.indexOf(data[i++])+4
   if(n>=62)return null
  }
  if(n===62){
   if(stepSize>1||reset)return null
   reset=true
   continue
  }
  const span=count*stepSize-Number(data[0]==='C'&&i===data.length)
  ticks+=span
  if(ticks>maxTicks)return null
  frames.push({n,span,reset})
  reset=false
 }
 if(reset||ticks<1200)return null
 const t=route(track)
 if(ticks*74/120<t.total*.8)return null
 const r=launch(t)
 for(const f of frames){
  if(f.reset)back(r)
  for(let i=0;i<f.span;i++){
   if(r.done)return null
   step(r,controls[f.n])
  }
 }
 if(!r.done||!r.recordable||r.check!==t.checks.length-1)return null
 const line={best:r.clock,times:r.times,path:r.path,model}
 return valid(line,t)?line:null
}
