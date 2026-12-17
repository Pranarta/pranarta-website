(()=>{
'use strict'
const $=s=>document.querySelector(s), get=id=>document.getElementById(id)
const {levels,kinds,roles}=data, ids=Object.keys(kinds), pages=['A','B']
const key='emporium.carnet.1'
const same=(a,b)=>a.join('')===b.join('')
/*MODEL*/
const {solve,catalog}=buildModel(kinds)
let saved={}
try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
let english=[0,1].includes(saved.lang)?saved.lang:+/^en\b/i.test(navigator.language)
const language=new URL(location.href).searchParams.get('lang')||document.documentElement.dataset.language
if(['fr','en'].includes(language))english=+(language==='en')
let shared=readPlans(location.hash)
function readPlans(hash){
 if(hash.length>42 || !/^#[A-Za-z]+[.][0-5]{6}[+][A-Za-z]+[.][0-5]{6}$/.test(hash))return null
 const pair=hash.slice(1).split('+'),plans={}
 for(const [index,s] of pages.entries()){
  const [id,code]=pair[index].split('.')
  if(!ids.includes(id))return null
  const p=catalog[id].paths.find(path=>path.join('')===code)
  if(!p)return null
  plans[s]={id,builds:{[id]:p.slice()},row:5}
 }
 return plans
}
let mobilePage
const tr=(a,b)=>english?b:a, title=id=>tr(kinds[id].short,id)
function makeBoard(saved){
 const state={}
 for(const s of pages){
 const id=ids.includes(saved[s]?.id)?saved[s].id:s==='A'?'Mage':'Warrior'
 const builds={}
 for(const k of ids){
  const f=catalog[k],route=saved[s]?.builds?.[k]
  builds[k]=Array.isArray(route)&&route.length===6&&f.paths.some(p=>p.every((num,i)=>num===route[i]))?route:f.sets[k==='Warrior'?2:k==='Guardian'?0:1].slice()
 }
 const prior=saved[s]?.row
 state[s]={id,builds,row:Number.isInteger(prior)&&prior>=0&&prior<6?prior:5}
 }
 return {state,undo:{A:[],B:[]},side:saved.side==='B'?'B':'A'}
}
// The local board remains intact, including its undo stacks, even without storage.
const personal=makeBoard(saved)
let state,undo
function chooseBoard(){
 const board=shared?makeBoard(shared):personal
 state=board.state
 undo=board.undo
 mobilePage=board.side
}
chooseBoard()
const current=s=>state[s].builds[state[s].id]
const info=s=>catalog[state[s].id]
const nameAt=(f,row,n)=>f.cells[f.offset(row)+n][english]
const summary=(f,path)=>nameAt(f,0,path[0])+'  ›  '+nameAt(f,5,path[5])
const desc=(f,row,i)=>f.cells[f.offset(row)+i][2+english]
const safe=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
function store(){
 get('linkrow').hidden=true
 get('play').href=trialURL()
 get('local').hidden=!shared
 if(shared){
   get('storage').textContent=tr('Aperçu partagé · tes choix personnels restent intacts.','Shared preview · your own plans are unchanged.')
   get('local').href='#'
   get('local').textContent=tr('Mes voies','My plans')
   return
 }
 personal.side=mobilePage
 let ok=true
 try{localStorage.setItem(key,JSON.stringify({...state,lang:english,side:mobilePage}))}catch{ok=false}
 get('storage').textContent=ok?tr('Choix mémorisés dans ce navigateur','Plans saved in this browser'):tr('Stockage indisponible · exporte tes choix','Storage unavailable · export your plans')
}
function face(id){
 const [scale,x,y]=catalog[id].face
 return `<i class="face" aria-hidden="true" style="background-size:${scale} auto;background-position:${x} ${y}"></i>`
}
const icon=i=>`<i class="gem" aria-hidden="true" style="background-position:${(i%5+.1)*100/4.2}% ${(Math.floor(i/5)+.1)*100/4.2}%"></i>`
function remember(s){
 const stack=undo[s]
 stack.push({id:state[s].id,row:state[s].row,path:current(s).slice()})
 if(stack.length>36)stack.shift()
}
function adjust(s,row,route){
 if(!same(current(s),route)) remember(s)
 const t=state[s]
 t.row=row;t.builds[t.id]=route.slice()
 paint(s)
}
function wire(s){
 const root=get(s),w=root.querySelector('.graph'),svg=w.querySelector('svg')
 if(!w.clientWidth)return
 const bounds=w.getBoundingClientRect(),width=w.clientWidth,height=w.clientHeight
 const f=info(s),p=current(s),lines=[],lit=[]
 const selector=root.querySelector('select')
 selector.title=selector.selectedOptions[0].textContent
 const labels=[...w.querySelectorAll('.tag')].map(e=>[e,Math.min(1,(e.parentElement.clientWidth-4)/e.offsetWidth)])
 for(const [e,scale] of labels)e.style.transform='scaleX('+scale+')'
 const locate=(row,x)=>{
  const el=w.querySelector('[data-cell="'+row+'-'+x+'"]')
  const a=el.querySelector('.gem').getBoundingClientRect(),b=el.querySelector('.tag').getBoundingClientRect()
  return {x:a.x+a.width/2-bounds.x,head:a.top-bounds.top-3,tail:b.bottom-bounds.top+2}
 }
 const points=f.rows.map((n,r)=>Array.from({length:n},(_,i)=>locate(r,i)))
 for(let r=1;r<6;r++)for(let i=0;i<f.rows[r];i++){
  const b=points[r][i],opts=f.parents(r,i)
  for(const prev of opts){
   const active=p[r-1]===prev&&p[r]===i
   if(!active&&p[r-1]!==prev&&opts.length>1)continue
   const a=points[r-1][prev],mid=(a.tail+b.head)/2
   const line=`<path d="M${a.x} ${a.tail} V${mid} H${b.x} V${b.head}"/>`
   ;(active?lit:lines).push(line)
  }
 }
 svg.setAttribute('viewBox','0 0 '+width+' '+height)
 svg.innerHTML='<g>'+lines.join('')+'</g><g class="path">'+lit.join('')+'</g>'
}
const linkIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12"/></svg>'
const backIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 4 10l5 5M4 10h10a6 6 0 1 1 0 12h-2"/></svg>'
const saveIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 16v4h16v-4"/></svg>'
function updateTabs(){
 for(const s of pages){
  const tab=get('page'+s),t=state[s]
  tab.innerHTML='<em>'+s+'</em>'+title(t.id)+' · '+nameAt(info(s),0,current(s)[0])
  tab.setAttribute('aria-pressed',String(mobilePage===s))
  get(s).classList.toggle('show',s===mobilePage)
 }
}
function paint(s){
 const t=state[s],root=get(s),id=t.id,f=info(s),route=current(s),row=t.row,index=route[row]
 const focus=document.activeElement,wasInside=root.contains(focus),focusId=wasInside?focus?.id:''
 const preset=f.sets.findIndex(q=>same(q,route))
 root.style.cssText='--base:#'+f.base+';--accent:#'+f.tint+';--atlas:var(--'+id+')'
 root.setAttribute('aria-label',s+' · '+title(id))
 const cards=ids.map(k=>`<button class="hero" id="${s}-${k}" data-hero="${k}" aria-pressed="${id===k}" title="${title(k)}">${face(k)}<span>${title(k)}</span></button>`).join('')
 const presets=f.sets.map((p,i)=>`<option value="${i}" ${preset===i?'selected':''}>${summary(f,p)}</option>`).join('')
 let rows=''
 for(const [r,n] of f.rows.entries()){
  let result=''
  for(let c=0;c<n;c++){
   const i=f.pos[r]?f.pos[r].indexOf(c):c
   const name=nameAt(f,r,i),label=roles[english][r]+' · '+name
   const act=route[r]===i
   result+=`<button id="${s}-${r}-${i}" data-cell="${r}-${i}" data-tier="${r}" data-id="${i}" class="node ${row===r&&act?'focus':''}" aria-pressed="${act}" aria-label="${safe(label+' · '+desc(f,r,i))}">${icon(f.offset(r)+i)}<span class="tag">${name}</span></button>`
  }
  rows+=`<div class="step"><div class="level" aria-label="${tr('Niveau','Level')} ${levels[r]}">${levels[r]}</div>${result}</div>`
 }
 const undoText=tr('Annuler le dernier changement','Undo last change')
 root.innerHTML=`<div class="pickers" role="group" aria-label="${tr('Classe','Class')}">${cards}</div>
  <div class="named"><h2><em>${s}</em>${f.title[english]}</h2><div class="options">
    <select id="${s}-preset" aria-label="${tr('Styles de départ','Starting styles')}">${preset<0?'<option value="-1" disabled selected>'+tr('Voie personnalisée','Custom path')+'</option>':''}${presets}</select>
    <button class="undo" id="${s}-undo" title="${undoText}" aria-label="${undoText}" ${undo[s].length?'':'disabled'}>${backIcon}</button>
   </div></div>
  <div class="graph" role="group" aria-label="${tr('Arbre de talents','Talent tree')}"><svg preserveAspectRatio="none" aria-hidden="true"></svg>${rows}</div>
  <div class="detail" aria-live="polite">
    <div class="topline">${icon(f.offset(row)+index)}<div><div class="kicker">${tr('Niveau','Level')} ${levels[row]} · ${roles[english][row]}</div><h3>${nameAt(f,row,index)}</h3></div></div>
    <p>${desc(f,row,index)}</p>
  </div>`
 updateTabs();wire(s)
 if(focusId&&get(focusId))get(focusId).focus({preventScroll:true})
 store()
}
const chainIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 15l6-6m-4-3 2-2a5 5 0 0 1 7 7l-3 3m-10-4-3 3a5 5 0 0 0 7 7l2-2"/></svg>'
const codes=()=>pages.map(s=>state[s].id+'.'+current(s).join(''))
const shareURL=()=> 'https://www.pranarta.com/jeux/emporium/talents#'+codes().join('+')
const trialURL=()=> 'https://www.pranarta.com/jeux/emporium?lang='+(english?'en':'fr')+'&essai='+codes().join('~')
let timer
function restoreLabel(){
 const text=tr('Copier le lien','Copy link')
 get('share').innerHTML=chainIcon+'<span>'+text+'</span>'
 get('share').setAttribute('aria-label',text)
 get('share').title=text
}
get('pairURL').onclick=()=>get('pairURL').select()
get('dismiss').onclick=()=>{get('linkrow').hidden=true;get('share').focus()}
get('share').onclick=async()=>{
 const url=shareURL()
 clearTimeout(timer)
 restoreLabel()
 try{
  await navigator.clipboard.writeText(url)
  const done=tr('Lien copié','Link copied')
  get('share').innerHTML='<b aria-hidden="true">✓</b><span>'+done+'</span>'
  get('share').setAttribute('aria-label',done)
  timer=setTimeout(restoreLabel,2300)
 }catch{
  get('pairURL').value=url
  get('linkrow').hidden=false
  get('pairURL').focus();get('pairURL').select()
 }
}
window.addEventListener('hashchange',()=>{
 const next=readPlans(location.hash)
 if(!shared&&!next)return
 clearTimeout(timer)
 shared=next
 chooseBoard()
 render()
})
function render(){
 document.documentElement.lang=english?'en':'fr'
 restoreLabel()
 get('copyLabel').textContent=tr('Lien à copier','Link to copy')
 get('dismiss').setAttribute('aria-label',tr('Fermer','Close'))
 const label=tr('Carnet des talents','Talent notebook')
 document.title='War of Emporium · '+label
 $('h1').textContent=label
 get('hint').textContent=tr('Choisis tes talents, puis essaie les deux voies en combat.','Choose your talents, then try both paths in combat.')
 get('note').textContent=tr('Ce carnet est indépendant de tes sauvegardes.','This notebook is separate from your game saves.')
 get('en').textContent=english?'FR':'EN'
 get('en').title=tr('Read in English','Lire en français')
 get('save').innerHTML=saveIcon+tr('Exporter les deux voies','Export both paths')
 get('save').setAttribute('aria-label',get('save').textContent);get('save').title=get('save').textContent
 get('play').innerHTML=tr('Essayer','Try')+linkIcon
 get('play').title=tr('Essayer A et B en combat au niveau 18','Try A and B in combat at level 18')
 get('play').setAttribute('aria-label',get('play').title)
 for(const s of pages)paint(s)
}
get('en').onclick=()=>{english=1-english;render()}
get('save').onclick=()=>{
 const content=['War of Emporium · '+$('h1').textContent,shareURL(),'',tr('Essayer les deux voies en combat','Try both paths in combat'),trialURL(),'']
 for(const s of pages){
  const t=state[s],f=info(s),p=current(s),preset=f.sets.findIndex(q=>same(q,p))
  content.push(s+'   '+title(t.id)+' · '+f.title[english],summary(f,p))
  if(preset>=0)content.push(f.hints[preset][english])
  content.push('')
  for(const [r,i] of p.entries())content.push(tr('Niveau ','Level ')+levels[r]+' · '+nameAt(f,r,i),desc(f,r,i),'')
  content.push('')
 }
 const link=document.createElement('a')
 link.href='data:text/plain;charset=utf-8,'+encodeURIComponent(content.join('\n'))
 link.download='Emporium-'+title(state.A.id)+'-'+title(state.B.id)+'.txt'
 document.body.append(link);link.click();link.remove()
}
for(const s of pages){
 const root=get(s)
 root.onclick=event=>{
  const pane=state[s]
  const b=event.target.closest('button')
  if(!b||b.disabled)return
  if(b.dataset.hero&&b.dataset.hero!==pane.id){
   remember(s);pane.id=b.dataset.hero;pane.row=5;paint(s)
  }else if(b.dataset.cell){
   const r=+b.dataset.tier,i=+b.dataset.id
   adjust(s,r,solve(info(s),current(s),r,i))
  }else if(b.classList.contains('undo')&&undo[s].length){
   const last=undo[s].pop()
   pane.id=last.id;pane.row=last.row;pane.builds[last.id]=last.path;paint(s)
  }
 }
 root.onchange=event=>{
  const n=Number(event.target.value)
  if(info(s).sets[n])adjust(s,5,info(s).sets[n])
 }
 const tab=document.createElement('button')
 tab.id='page'+s;tab.setAttribute('aria-controls',s)
 tab.onclick=()=>{mobilePage=s;updateTabs();wire(s);store()}
 get('tabs').appendChild(tab)
}
render()
window.addEventListener('resize',()=>{for(const s of pages)wire(s)})
document.fonts.ready.then(()=>{for(const s of pages)wire(s)})
})()
