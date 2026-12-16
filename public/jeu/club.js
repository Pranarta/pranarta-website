export const limits={orbites:6000,sudoku:1500,clairbois:200,kart:10000,crash:30000,code:1600,handpan:75,backgammon:3500,entrelacs:10000,emporium:999999,sprint:1000,ricochet:999999,pomme:999999,prisme:999999,chrono:999999}
export const players=new Map(),matches=new Map(),best=new Map()
export let me=''
const key='jeux:session:v2'
// Embedded browsers may throw even when just reading window.localStorage.
// A temporary guest session lets the page open without claiming it was saved.
const memory={getItem(k){return this[k]??null},setItem(k,v){this[k]=String(v)},removeItem(k){delete this[k]}}
export const storage=(()=>{try{window.localStorage.getItem(key);return window.localStorage}catch{return memory}})()
export const temporary=storage===memory
let token=storage.getItem(key)||'', pending=Promise.resolve()
export const hasSession=()=>!!token
const validName=n=>typeof n==='string' && /^[\p{L}\d][\p{L}\d _-]{1,17}$/u.test(n) && n===n.trim()
const isId=id=>typeof id==='string'&&/^[0-9a-f]{32}$/.test(id)
// The number is public. Only the private, random key can add or claim records.
const guestSlot='jeux:visitor:v1', localSlot='jeux:club:guestscores'
export const guestScores=new Map(),guestStats=new Map()
function read(slot){
 try{return JSON.parse(storage.getItem(slot))||{}}catch{return {}}
}
const validScore=(id,n)=>Object.hasOwn(limits,id)&&Number.isInteger(n)&&n>=0&&n<=limits[id]
const recordsFrom=data=>Object.fromEntries(Object.entries(data).filter(([id,n])=>validScore(id,n)))
export const guestRecords=()=>recordsFrom(read(localSlot))
let visitor=read(guestSlot)
const persist=()=>{try{storage.setItem(guestSlot,JSON.stringify(visitor))}catch{}}
export const guestNumber=()=>Number.isSafeInteger(visitor.number)&&visitor.number>0?visitor.number:0
function device(){
 const saved=read(guestSlot)
 if(/^[a-f0-9]{64}$/.test(saved.key))visitor=saved
 if(!/^[a-f0-9]{64}$/.test(visitor.key)){
  const bytes=crypto.getRandomValues(new Uint8Array(32))
  visitor={key:Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('')}
  persist()
 }
 return visitor
}
function retire(secret){
 if(visitor.key!==secret)return
 visitor={}
 try{
  if(read(guestSlot).key===secret){
   storage.removeItem(localSlot)
   storage.removeItem(guestSlot)
  }
 }catch{}
}
async function exchange(obj){
 const r=await fetch('/jeu/api/club',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify(token?{...obj,token}:obj),signal:AbortSignal.timeout(12000)})
 const data=await r.json()
 if(!r.ok||data.error)throw Error(data.error||'offline')
 return data
}
// Time trials have a separate, anonymous racing line per circuit.
// These responses must never replace the portal's player or score data.
export function ghostRequest(track,data,model){
 if(!Number.isInteger(track)||track<0||track>=12)throw Error('invalid')
 if(data===undefined)return exchange({op:'ghost',track})
 const who=me,session=token
 const guestKey=session?'':device().key
 return run(async()=>{
  if(who!==me||session!==token||(!session&&device().key!==guestKey))throw Error('cancelled')
  return exchange({op:'crown',track,model,data,...(session?{}:{guestKey})})
 })
}
export function songRequest(op,fields={}){
 if(!['songs','publishSong','removeSong'].includes(op))throw Error('unavailable')
 const who=me
 return run(async()=>{
  if(who!==me||op!=='songs'&&!token)throw Error('login')
  const obj={op}
  if(op==='publishSong'){
   const {bpm,scale,beat,tracks,bars}=fields.song
   const width=bars?5:4
   obj.song={bpm,scale,beat,bars,tracks:tracks.map(notes=>notes.map(n=>n.toString(36).padStart(width,'0')).join(''))}
  }else if(fields.id)obj.id=fields.id
  try{
   const data=await exchange(obj)
   if(!Array.isArray(data.items))throw Error('unavailable')
   return data
  }catch(e){
   if(e.message==='signin'){forget();throw Error('login')}
   if(e.message==='wait')throw Error('rate')
   throw e
  }
 })
}
async function request(obj){
 const data=await exchange(obj)
 if(!Array.isArray(data.players)||!Array.isArray(data.matches)||!Array.isArray(data.scores))throw Error('offline')
 if(data.token&&/^[0-9a-f]{64}$/.test(data.token)){token=data.token;try{storage.setItem(key,token)}catch{}}
 if(!data.me&&token)forget()
 players.clear();best.clear();matches.clear();guestScores.clear();guestStats.clear()
 for(const s of data.guestScores||[]){
  if(!Number.isSafeInteger(s.number)||s.number<=0||!validScore(s.game,s.value))continue
  if(!guestScores.has(s.game))guestScores.set(s.game,[])
  guestScores.get(s.game).push({number:s.number,value:s.value})
 }
 for(const s of data.guestStats||[]){
  if(Object.hasOwn(limits,s.game)&&Number.isSafeInteger(s.count)&&s.count>0&&Number.isFinite(s.average))guestStats.set(s.game,s)
 }
 if(obj.guestKey&&data.guestNumber>0&&Number.isSafeInteger(data.guestNumber)&&device().key===obj.guestKey){
  visitor.number=data.guestNumber
  for(const [id,n] of Object.entries(obj.records||{})){
   if(visitor.pending?.[id]<=n)delete visitor.pending[id]
  }
  persist()
 }
 for(const p of data.players)if(isId(p.id)&&validName(p.name)){players.set(p.id,p.name);best.set(p.id,{})}
 me=players.has(data.me)?data.me:''
 for(const s of data.scores)if(players.has(s.who)&&Object.hasOwn(limits,s.game)&&Number.isInteger(s.value))best.get(s.who)[s.game]=s.value
 for(const m of data.matches)if(isId(m.id)&&players.has(m.who)&&players.has(m.to)&&[m.who,m.to].includes(me)&&Object.hasOwn(limits,m.game)&&['fr','en'].includes(m.lang))matches.set(m.id,m)
 return data.id
}
// Serialize responses so a slow public list cannot overwrite a just-created account.
function run(fn){const next=pending.then(fn);pending=next.catch(()=>{});return next}
async function syncGuest(){
 const {key:guestKey,pending}=device()
 const records=recordsFrom(pending||{})
 try{
  return await request(Object.keys(records).length?{op:'guest',guestKey,records}:{op:'list',guestKey})
 }catch(err){
  if(err.message!=='claimed')throw err
  // A different tab (or a reply lost after registration) already claimed it.
  retire(guestKey)
  return request({op:'list',guestKey:device().key})
 }
}
export const refresh=()=>run(async()=>{
 if(token)await request({op:'list'})
 if(!token)await syncGuest()
})
// Only new results go to the anonymous board. Pre-existing private local
// records stay on the device until the player chooses to create/link a profile.
export function postGuest(id,value){
 if(token||!validScore(id,value))return
 const current=device()
 if(value<=(current.played?.[id]??-1))return
 current.played??={}
 current.pending??={}
 current.played[id]=value
 current.pending[id]=value
 persist()
 return run(()=>{if(!token&&current.key===visitor.key&&Object.keys(visitor.pending||{}).length)return syncGuest()})
}
function identify(op,name,pin,claim){
 name=name.replace(/\s+/g,' ').trim().normalize('NFC')
 if(!validName(name))throw Error('name')
 if(!/^[0-9]{4}$/.test(pin))throw Error('code')
 return run(async()=>{
  const guestKey=claim?device().key:''
  try{
   await request({op,name,pin,...(guestKey?{guestKey,records:guestRecords()}:{})})
   if(guestKey&&me)retire(guestKey)
  }catch(err){
   if(err.message==='claimed')retire(guestKey)
   throw err
  }
 })
}
export const register=(name,pin)=>identify('register',name,pin,true)
export const login=(name,pin,claim=false)=>identify('login',name,pin,claim)
export function send(obj){
 const who=me
 return run(async()=>{
  if(!who||who!==me||!token)throw Error('signin')
  try{return await request(obj)}
  catch(e){if(e.message==='signin')forget();throw e}
 })
}
function forget(){try{if(storage.getItem(key)===token)storage.removeItem(key)}catch{}token='';me='';matches.clear()}
export const logout=()=>run(async()=>{try{await request({op:'logout'})}finally{forget()}})
