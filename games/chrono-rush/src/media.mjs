// Static public car meshes and textures only. No account data, saved games,
// ghost traffic or API responses enter this cache. All keys are per asset
// so a new revision replaces the old bytes instead of accumulating copies.
import {resources} from './resources.mjs'
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const type=file=>file.endsWith('.webp')?'image/webp':'application/octet-stream'
const cancellation=()=>Error('Renderer disposed')
function bounded(promise,limit=1100){
 let timer
 const timeout=new Promise(resolve=>{timer=setTimeout(()=>resolve(null),limit)})
 return Promise.race([promise.catch(()=>null),timeout]).finally(()=>clearTimeout(timer))
}
async function matches(buffer,expected){
 if(!globalThis.crypto?.subtle)return true
 const hash=await crypto.subtle.digest('SHA-256',buffer)
 return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')===expected
}
// Store binary data, not a URL response. This also survives navigation in
// WebKit contexts whose HTTP/Cache Storage data is cleared on reload.
function openCache(){
 if(!globalThis.crypto?.subtle||!globalThis.isSecureContext)return Promise.resolve(null)
 return new Promise(resolve=>{
  let req,ended=false
  const stop=db=>{
   if(ended){db?.close();return}
   ended=true
   clearTimeout(timer)
   resolve(db)
  }
  const timer=setTimeout(()=>stop(null),1700)
  try{
   req=indexedDB.open('pranarta-chrono-media',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('files')
   req.onsuccess=()=>{
    const db=req.result
    db.onversionchange=()=>db.close()
    stop(db)
   }
   req.onerror=req.onblocked=()=>stop(null)
  }catch{stop(null)}
 })
}
function access(db,file,value){
 return bounded(new Promise((resolve,reject)=>{
  const tx=db.transaction('files',value?'readwrite':'readonly')
  const store=tx.objectStore('files')
  const req=value?store.put(value,file):store.get(file)
  tx.oncomplete=()=>resolve(req.result)
  tx.onerror=tx.onabort=()=>reject(tx.error)
 }))
}
export const carFile=(model,low)=>'car'+(model===7?0:model)+(low?'-r':'')+'.bin'
export class Media{
 constructor(){
  this.active=true;this.controllers=new Set();this.amounts=new Map();this.waiting=new Set();this.pending=new Map()
 }
 dispose(){
  this.active=false
  for(const stop of this.controllers)stop.abort()
  this.controllers.clear();this.pending.clear()
  this.opened?.then(db=>db?.close())
  this.onChange=null
 }
 // Report bytes rather than counting a 700 KiB model as a single tick.
 watch(files,emit){
  if(!emit){this.onChange=null;return}
  const keys=new Set(files)
  let last=-1
  const total=[...keys].reduce((n,k)=>n+resources[k][0],0)
  this.onChange=()=>{
   let received=0,retry=false
   for(const k of keys){
    received+=this.amounts.get(k)||0
    retry||=this.waiting.has(k)
   }
   const percent=total?Math.min(99,Math.floor(received*100/total)):0
   const label=percent+(retry?100:0)
   if(last!==label)emit(percent,100,retry)
   last=label
  }
  this.onChange()
 }
 report(file,n,waiting=false){
  if(!this.active)return
  this.amounts.set(file,n)
  if(waiting)this.waiting.add(file)
  else this.waiting.delete(file)
  this.onChange?.()
 }
 async read(file,url){
  // The self-contained HTML already has its assets in memory.
  if(url.startsWith('blob:'))return fetch(url)
  const [size,hash]=resources[file]
  const wrap=data=>new Response(data,{headers:{'Content-Type':type(file)}})
  const cache=await (this.opened??=openCache())
  const data=new Uint8Array(size)
  let offset=0,reached=0,stalls=0,corrupt=0,tried=0
  {
   const item=this.pending.get(file)||(cache&&await access(cache,file))
   const buf=item?.bytes
   if(item?.hash===hash&&buf instanceof Uint8Array){
    if(buf.length===size&&await matches(buf,hash)){
     this.report(file,size)
     return wrap(buf)
    }
    if(buf.length>0&&buf.length<size){
     data.set(buf)
     reached=offset=buf.length
     this.report(file,offset)
    }
   }
  }
  while(offset<size){
   if(!this.active)throw cancellation()
   const stop=new AbortController()
   this.controllers.add(stop)
   let timer
   const arm=()=>{
    clearTimeout(timer)
    // An open TCP connection with no more bytes must not leave the loader up indefinitely.
    timer=setTimeout(()=>stop.abort(),14000)
   }
   try{
    arm()
    const headers=offset?{Range:'bytes='+offset+'-'}:{}
    const r=await fetch(url,{headers,signal:stop.signal,cache:tried++?'reload':'default'})
    if(r.status===200)offset=0
    else if(r.status!==206||r.headers.get('content-range')!=='bytes '+offset+'-'+(size-1)+'/'+size){
     if(r.status===416||r.status===206)offset=0
     throw Error('Unexpected media response '+r.status)
    }
    const reader=r.body.getReader()
    while(offset<size){
     arm()
     const {value,done}=await reader.read()
     if(done||!value||value.length>size-offset)throw Error('Incomplete file '+file)
     data.set(value,offset)
     offset+=value.length
     this.report(file,offset)
    }
    clearTimeout(timer)
    if(!await matches(data,hash)){
     corrupt++
     reached=offset=0
     throw Error('File verification failed '+file)
    }
   }catch(error){
    clearTimeout(timer)
    stop.abort()
    if(!this.active)throw cancellation()
    if(offset>=size)offset=0
    if(offset>=reached+32768){reached=offset;stalls=0}
    this.report(file,offset,true)
    if(offset>=32768){
     const partial={hash,bytes:data.slice(0,offset)}
     this.pending.set(file,partial)
     if(cache)await access(cache,file,partial)
    }else if(!offset)this.pending.delete(file)
    // Do not restart the entire pack when only this one request stalled.
    if(++stalls>3||corrupt>=2){
     const fault=Error('Unfinished transfer '+file)
     fault.mediaFailed=true
     throw fault
    }
    await pause(stalls*360)
   }finally{
    clearTimeout(timer)
    this.controllers.delete(stop)
   }
  }
  this.pending.delete(file)
  if(cache)await access(cache,file,{hash,bytes:data})
  if(!this.active)throw cancellation()
  this.report(file,size)
  return wrap(data)
 }
}
