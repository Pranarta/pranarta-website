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
async function exchange(obj){
 const r=await fetch('/jeu/api/club',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify(token?{...obj,token}:obj),signal:AbortSignal.timeout(12000)})
 const data=await r.json()
 if(!r.ok||data.error)throw Error(data.error||'offline')
 return data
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
 players.clear();best.clear();matches.clear()
 for(const p of data.players)if(isId(p.id)&&validName(p.name)){players.set(p.id,p.name);best.set(p.id,{})}
 me=players.has(data.me)?data.me:''
 for(const s of data.scores)if(players.has(s.who)&&Object.hasOwn(limits,s.game)&&Number.isInteger(s.value))best.get(s.who)[s.game]=s.value
 for(const m of data.matches)if(isId(m.id)&&players.has(m.who)&&players.has(m.to)&&[m.who,m.to].includes(me)&&Object.hasOwn(limits,m.game)&&['fr','en'].includes(m.lang))matches.set(m.id,m)
 return data.id
}
// Serialize responses so a slow public list cannot overwrite a just-created account.
function run(fn){const next=pending.then(fn);pending=next.catch(()=>{});return next}
export const refresh=()=>run(()=>request({op:'list'}))
function identify(op,name,pin){
 name=name.replace(/\s+/g,' ').trim().normalize('NFC')
 if(!validName(name))throw Error('name')
 if(!/^[0-9]{4}$/.test(pin))throw Error('code')
 return run(()=>request({op,name,pin}))
}
export const register=(name,pin)=>identify('register',name,pin)
export const login=(name,pin)=>identify('login',name,pin)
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
