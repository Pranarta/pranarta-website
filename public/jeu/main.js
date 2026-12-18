import {toggleView,closeView} from './plein-ecran.js?v=2'
import {catalog,ico} from './data.js?v=226'
import {me,players,matches,best,limits,register,login,logout,hasSession,send,refresh,songRequest,storage,temporary,guestNumber,guestScores,guestStats,guestRecords,postGuest,ghostRequest} from './club.js?v=217'
const $=q=>document.querySelector(q), main=$('#main'), modal=$('#modal'), top=$('#top')
// Keep ordinary game links intact when an app strips everything after #.
// Challenge IDs and mix IDs still belong in the fragment, never in a server path.
const paths=new Map([
 ['play/emporium','/jeux/emporium'],
 ['play/emporium/coop','/jeux/emporium/coop'],
 ['play/handpan','/jeux/handpan'],
 ['play/chrono','/jeux/chrono']
])
const pages=new Map([...paths].map(([page,path])=>[path,page]))
const route=()=> (location.hash.slice(1)||pages.get(location.pathname)||'').split('/')
function normalizeLink(){
 const url=new URL(location.href)
 if(!['/jeu','/jeux'].includes(url.pathname)&&!pages.has(url.pathname))return
 const hash=url.hash.slice(1)
 if(paths.has(hash)){
   url.pathname=paths.get(hash)
   url.hash=''
 }else if(url.href.includes('#')){
   url.pathname='/jeux'
   if(!hash||hash==='home')url.hash=''
 }else if(url.pathname==='/jeu')url.pathname='/jeux'
 if(url.href!==location.href)history.replaceState(history.state,'',url)
}
const qs=new URLSearchParams(location.search)
const languageKey='jeux:lang'
const requested=qs.get('lang')
const preferred=navigator.languages?.[0]||navigator.language||'fr'
const lang=[requested,storage[languageKey]].find(code=>code==='fr'||code==='en')||
 (/^en(?:-|$)/i.test(preferred)?'en':'fr')
const t=(f,e)=>lang==='en'?e:f
const games=catalog(t)
// Two trial builds carry one choice per level and no profile data. Godot checks
// the class-specific prerequisites again before offering a trial.
function notebookPlans(){
 if(location.pathname!=='/jeux/emporium'||location.hash)return ''
 const code=new URLSearchParams(location.search).get('essai')||''
 const parts=code.split('~')
 return parts.length===2&&parts.every(x=>/^(?:Warrior|Mage|Priest|Guardian|Archer)[.][0-5]{6}$/.test(x))?code:''
}
function rulesFor(id){
 const pair=notebookPlans()
 const guide=id==='emporium'
  ? `<p><a class="txt" href="/jeux/emporium/talents?lang=${lang}${pair?'#'+pair.replace('~','+'):''}" target="_blank" rel="noopener noreferrer">${t('Comparer deux arbres de talents','Compare two talent trees')} ↗</a></p>`
  : ''
 return guide+games[id].rules.split('\n\n').map(line=>`<p>${line}</p>`).join('')
}
const calm=['entrelacs','sudoku','clairbois','backgammon','handpan','orbites','code','sprint','prisme','pomme']
const ids=[...new Set([...calm,...Object.keys(games)])].filter(k=>Object.hasOwn(games,k))
const themes={
 light:{name:t('Clair','Light'),detail:t('Papier crème et encre verte','Cream paper and green ink'),color:'#f9f8f2'},
 night:{name:t('Nuit','Night'),detail:t('Fond bleu nuit, texte ivoire','Midnight blue with ivory text'),color:'#141f2b'},
 matrix:{name:'Matrix',detail:t('Pluie de code 3D animée','Animated 3D code rain'),color:'#030906'}
}
const themeKey='jeux:family:appearance:v1'
let theme=Object.hasOwn(themes,storage[themeKey])?storage[themeKey]:'light'
const play=t('Jouer','Play'),sign=t('Se connecter','Sign in'),ch=t('Défis','Challenges'),start=t('Défier','Challenge'),favs=t('Favoris','Favorites')
const num=n=>(+n).toLocaleString(lang)
const pic=id=>id==='chrono'?'/jeu/art/studio/chrono.webp?v=210':id==='emporium'?'/jeu/art/studio/belvedere.webp':'/jeu/art/'+(['sudoku','sprint'].includes(id)?'':'studio/')+id+'.webp'
const owner=()=>me||'guest',get=(k,def)=>{try{return JSON.parse(storage.getItem('jeux:club:'+owner()+k))??def}catch{return def}},put=(k,v)=>storage.setItem('jeux:club:'+owner()+k,JSON.stringify(v))
let q='',cat=0,clean,generation=0,busy=false,offline=false,timer,muted=storage['jeux:silent']==='1',soundContext,ready=false
let renderedURL='',scoresLoaded=false
// A game can resize the page or change orientation. Remember the tile, not only scrollY.
let shelf=null
if('scrollRestoration' in history)history.scrollRestoration='manual'
main.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#play/"]')
 if(!link||!link.closest('.grid,.hero')||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
 shelf={page:route()[0],cat,q,top:window.scrollY,x:$('.categories').scrollLeft,
        hash:link.hash,hero:!!link.closest('.hero'),width:innerWidth,account:owner()}
})
function restoreShelf(state){
 const tile=state.hero?$('.heroactions a'):[...document.querySelectorAll('.tilepic')].find(a=>a.hash===state.hash)
 $('.categories').scrollLeft=state.x
 window.scrollTo(0,state.top)
 if(tile){
   tile.focus({preventScroll:true})
   const box=tile.getBoundingClientRect()
   if(innerWidth!==state.width||box.bottom<=0||box.top>=innerHeight)tile.scrollIntoView({block:'center'})
 }
}
if(!location.hash&&!['/jeux/handpan','/jeux/chrono'].includes(location.pathname)&&(qs.has('salon')||qs.get('mode')==='coop'))history.replaceState(null,'',location.pathname+location.search+'#play/emporium/coop')
normalizeLink()
document.documentElement.lang=lang
document.documentElement.classList.toggle('large',storage['jeux:comfort']==='1')
function toast(s,kind=''){const el=$('.toast');el.dataset.kind=kind;el.hidden=false;el.textContent=s;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,3200)}
function aBtn(icon,label,cmd,css='round'){return `<button type="button" class="${css}" title="${label}" aria-label="${label}" data-do="${cmd}">${ico(icon)}</button>`}
function info(label,body){modal.innerHTML=`<div class="row"><h2 id="modalname">${label}</h2>${aBtn('close',t('Fermer','Close'),'close')}</div>${body}`;modal.setAttribute('aria-labelledby','modalname');if(!modal.open)modal.showModal()}
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}})
function sound(kind){
 if(muted)return
 try{
 const c=soundContext??=new AudioContext();if(c.state==='suspended')c.resume()
 const notes={tap:[440],good:[525,787],win:[523,660,784,1046],hit:[90,52],bad:[190,135],turbo:[240,360,540]}
 ;(notes[kind]||notes.tap).forEach((freq,i)=>{const a=c.currentTime+i*.068,o=c.createOscillator(),v=c.createGain();o.type=kind==='hit'?'sawtooth':'sine';o.frequency.value=freq;v.gain.setValueAtTime(.0001,a);v.gain.exponentialRampToValueAtTime(.082,a+.01);v.gain.exponentialRampToValueAtTime(.0001,a+.17);o.connect(v).connect(c.destination);o.start(a);o.stop(a+.18)})
 }catch{}
}
function myMatches(){return [...matches.values()].filter(m=>me&&(m.who===me||m.to===me)).reverse()}
// Friendly link duels are self-contained. No name or login information goes into a link.
const online=!document.documentElement.hasAttribute('data-guest')
const baseLink=()=> (document.documentElement.dataset.share||location.origin+location.pathname)
const localDuels=()=>get('linkDuels',[])
function readDuel(game,code){
 const parts=/^d([a-f0-9]{8})\.(fr|en)(?:\.(\d{1,6}))?$/.exec(code||'')
 if(!parts||!Object.hasOwn(limits,game)||parts[3]>limits[game])return null
 const id=parts[1]+'.'+parts[2],goal=parts[3]==null?null:Number(parts[3])
 const points=localDuels().find(d=>d.id===id&&d.game===game)?.value
 return {link:true,id,game,lang:parts[2],goal,results:{[me]:points}}
}
function linkPath(d,points){
 return '#play/'+d.game+'/d'+d.id+(points==null?'':'.'+points)
}
function newDuel(id){
 if(!Object.hasOwn(games,id))return
 const code=crypto.randomUUID().slice(0,8)
 location.hash=linkPath({game:id,id:code+'.'+lang})
}
function linkRow(d){
 const mine=d.results[me]
 const target=d.goal==null?'':t('À battre','Target')+' · '+num(d.goal)
 const result=mine==null?target||t('Joue puis partage ton résultat','Play, then share your score'):(d.goal==null?t('Ton score','Your score'):mine>d.goal?t('Gagné','Won'):mine===d.goal?t('Égalité','Draw'):t('Perdu','Lost'))+' · '+num(mine)+(d.goal==null?'':' / '+num(d.goal))
 return `<strong>${result}</strong> <button class="pill slim light" data-do="duellink/${d.game}/${d.id}">${ico('copy')}${mine==null?t('Copier le défi','Copy challenge'):t('Défier avec ce score','Share my score')}</button>`
}
function linksPanel(){
 const done=localDuels().filter(d=>Object.hasOwn(games,d.game)&&/^[a-f0-9]{8}\.(fr|en)$/.test(d.id))
 return `<section class="panel"><h3>${t('Défier par lien','Challenge by link')}</h3>
 <p>${t('Joue, puis envoie ton score à battre. Tes amis auront la même épreuve, sans compte.','Play, then send a score to beat. Your friends get the same challenge, no account needed.')}</p>
 <div class="row links-form"><select id="sharedGame" class="forminput" aria-label="${t('Jeu du défi','Challenge game')}">${ids.map(k=>`<option value="${k}">${games[k].name}</option>`).join('')}</select>
 <button class="pill red" data-do="newlink">${ico('play')}${t('Jouer','Play')}</button></div>
 ${done.map(d=>`<div class="row rowlist"><div class="group"><img src="${pic(d.game)}" alt=""><b>${games[d.game].name}</b></div><div class="group">${linkRow({...d,results:{[me]:d.value}})}</div></div>`).join('')}</section>`
}
async function copyURL(b,url){
 try{await navigator.clipboard.writeText(url);b.textContent=t('Copié !','Copied!')}
 catch{const code=document.createElement('code');code.className='recovery';code.textContent=url;b.replaceWith(code)}
}


// Only share public game links. No account IDs, private duels or room codes.
async function shareGame(duelPath){
 const [page,id,mode]=route()
 const game=page==='play'&&Object.hasOwn(games,id)?games[id]:null
 const address=new URL(baseLink())
 address.searchParams.set('lang',lang)
 const pageLink=game?'play/'+game.id+(game.id==='emporium'&&mode==='coop'?'/coop':''):''
 if(duelPath)address.hash=duelPath
 else if(paths.has(pageLink))address.pathname=paths.get(pageLink)
 else address.hash=pageLink
 const url=address.href,title=duelPath?.startsWith('#play/handpan/m')?t('Partager le mix','Share mix'):duelPath?t('Défier avec ce score','Share my score'):game?game.name:'Jeux vous en prie'
 const share=t('Partager','Share')
 info(title,`<div class="handoff">
 <div class="qr" role="img" aria-label="${t('QR code pour ouvrir sur mobile','QR code to open on mobile')}"></div>
 <div><p>${t('Scanne ce code avec l’appareil photo de ton téléphone.','Scan this code with your phone camera.')}</p>
 <a class="address" href="${url}">${address.hostname+address.pathname+address.hash}</a>
 <button class="pill" data-do="copygame">${ico('copy')}${t('Copier le lien','Copy link')}</button>
 ${navigator.share?`<button class="pill light" data-do="sendgame">${ico('share')}${share}</button>`:''}
 </div></div>
 <p class="smaller">${t('Sur mobile, choisis « Ajouter à l’écran d’accueil » dans le menu du navigateur pour retrouver les jeux en un geste.','On mobile, choose “Add to Home Screen” from your browser menu to return to the games in one tap.')}</p>`)
 const block=modal.querySelector('.handoff')
 const copy=block.querySelector('[data-do=copygame]')
 copy.onclick=()=>copyURL(copy,url)
 const sendButton=block.querySelector('[data-do=sendgame]')
 if(sendButton)sendButton.onclick=async()=>{
  try{await navigator.share({title,url})}
  catch(err){if(err.name!=='AbortError')copyURL(copy,url)}
 }
 try{
  const {qrcode}=await import('./qrcode.mjs')
  const qr=qrcode(0,'M')
  qr.addData(url)
  qr.make()
  block.querySelector('.qr').innerHTML=qr.createSvgTag({scalable:true,cellSize:6})
 }catch{block.querySelector('.qr').hidden=true;block.querySelector('p').hidden=true}
}
function applyTheme(){
 document.body.dataset.theme=theme
 document.body.classList.toggle('code-rain',theme==='matrix')
 $('meta[name="theme-color"]').content=themes[theme].color
 const toggle=$('[data-do=theme]')
 if(toggle)toggle.title=t('Thème actuel · ','Current theme · ')+themes[theme].name
 if(theme==='matrix'&&!document.body.classList.contains('played')){
   import('./rain.js?v=205').catch(()=>{
     if(theme!=='matrix')return
     chooseTheme('night')
     toast(t('Pluie indisponible. Le thème Nuit est actif.','Rain unavailable. Night theme is on.'))
   })
 }
}
function chooseTheme(id){
 if(!Object.hasOwn(themes,id))return
 theme=id
 try{storage.setItem(themeKey,id)}catch{}
 applyTheme()
 if(modal.open)modal.close()
}
function themesPanel(){
 const label=t('Thème','Theme')
 info(label,`<div class="theme-options" role="group" aria-label="${label}">${Object.entries(themes).map(([id,item])=>
   `<button type="button" data-do="chooseTheme/${id}" data-theme-choice="${id}" aria-pressed="${theme===id}">
     <span class="swatch" aria-hidden="true">Aa</span>
     <span><b>${item.name}</b><small>${item.detail}</small></span>
     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>
   </button>`).join('')}</div>`)
 modal.querySelector('[aria-pressed=true]').focus()
}
const themeButton=`<button type="button" class="theme-button" data-do="theme" aria-haspopup="dialog">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path fill="currentColor" stroke="none" d="M12 3a9 9 0 0 1 0 18Z"/></svg>${t('Thème','Theme')}${ico('down')}</button>`
function nav(){
 const [page,game]=route(),isPlay=page==='play',notice=myMatches().filter(m=>m.to===me&&!m.declined&&m.results[me]==null).length
 document.body.classList.toggle('played',isPlay)
 document.body.classList.toggle('night-game',isPlay&&['orbites','chrono','kart','crash','emporium','pomme','ricochet','prisme'].includes(game))
 const tabs=[['',t('Jeux','Games')],['scores','Scores'],['matches',ch],['favs',favs]]
 const accountName=players.get(me)||(guestNumber()?myGuest():sign)
 const share=t('Partager','Share')
 const comfort=t('Agrandir le texte','Larger text')
 top.innerHTML=`<div class="wrap head">
   <a class="brand" href="#"><img src="/jeu/favicon.svg?v=205" alt=""><span>Jeux <b>vous en prie</b></span></a>
   <nav aria-label="${t('Navigation principale','Main navigation')}">
   ${tabs.map(([r,label])=>`<a href="#${r}" ${r===page?'class="on" aria-current="page"':''}>${label}${notice&&r==='matches'?`<span class="navcount">${notice}</span>`:''}</a>`).join('')}
   ${isPlay?'':themeButton}</nav>
   <div class="actions">
     <button type="button" class="comfort" data-do="comfort" aria-pressed="${storage['jeux:comfort']==='1'}" title="${comfort}" aria-label="${comfort}">A<span>+</span></button>
     <label class="language">${lang.toUpperCase()}${ico('down')}<select id="lang" aria-label="Langue / Language"><option value="fr">Français</option><option value="en">English</option></select></label>
     <button type="button" class="pill share" data-do="phone" aria-label="${share}" title="${share}">${ico('share')}<span>${share}</span></button>
     ${online?`<button class="pill" data-do="account" title="${me?accountName:accountName+' · '+sign}" aria-label="${me?accountName:accountName+' · '+sign}">${ico('user')}<span>${accountName}</span></button>`:''}
   </div>
 </div>`
 applyTheme()
 $('#lang').value=lang
 $('#lang').onchange=e=>{
   const dest=new URL(location.href)
   dest.searchParams.set('lang',e.target.value)
   try{storage.setItem(languageKey,e.target.value)}catch{}
   location.replace(dest)
 }
}
function like(id){
 const yes=get('favorites',[]).includes(id)
 const hint=yes?t('Retirer des favoris','Remove from favorites'):t('Ajouter aux favoris','Add to favorites')
 const label=hint+' · '+games[id].name
 return `<button type="button" class="like${yes?' active':''}" data-do="like/${id}" title="${hint}" aria-label="${label}" aria-pressed="${yes}">${ico('heart')}</button>`
}
// The first slide stays still until a visitor chooses a different game.
const spotIds=['backgammon','handpan','orbites','kart','emporium','chrono']
let slide=0
function hero(){
 const block=$('#spot'),id=spotIds[slide],game=games[id]
 const terrace=id==='backgammon'
 const art=terrace?'/jeu/art/terrasse.webp':id==='kart'?'/jeu/art/studio/riviera.webp':pic(id)
 const summary=terrace?t('En solo contre l’ordinateur ou à deux sur le même écran.','Play against the computer or take turns on the same screen.'):
  id==='handpan'?t('Écoute les trois démos ou enregistre ton propre mix.','Listen to three demos or record your own mix.'):game.desc
 const label=t('À l’honneur','In the spotlight')
 block.className='hero'+(terrace?'':' alternate')
 block.setAttribute('aria-label',label)
 block.innerHTML=`<img src="${art}" fetchpriority="high" alt="">
 <div class="copy">
   <div class="featured">${ico('star')}${label}</div>
   <h1 aria-live="polite">${game.name}</h1>
   <p>${summary}</p>
   <div class="heroactions"><a href="#play/${id}" class="pill">${ico('play')}${id==='handpan'?t('Ouvrir le studio','Open studio'):t('Jouer maintenant','Play now')}</a>${like(id)}</div>
 </div>
 <div class="browse">
   ${aBtn('left',t('Jeu précédent','Previous game'),'slide/prev')}
   ${aBtn('right',t('Jeu suivant','Next game'),'slide/next')}
 </div>`
}
function changeSlide(step){
 const focused=document.activeElement?.dataset.do
 slide=(slide+step+spotIds.length)%spotIds.length
 hero()
 if(focused?.startsWith('slide/'))document.querySelector(`#spot [data-do="${focused}"]`)?.focus({preventScroll:true})
}
function featuredGames(){
 hero()
 const spot=$('#spot')
 let start
 spot.ontouchstart=e=>{
   start=e.touches.length===1&&!e.target.closest('button,a')?e.touches[0]:null
 }
 spot.ontouchend=e=>{
   if(!start)return
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
   if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)changeSlide(dx>0?-1:1)
   start=null
 }
}
const empty=(title,desc,action='')=>`<div class="empt"><h3>${title}</h3><p>${desc}</p>${action}</div>`
function grid(){
 const fav=route()[0]==='favs',saved=get('favorites',[])
 const norm=x=>x.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'')
 const show=ids.filter(id=>(!fav||saved.includes(id))&&(!cat||games[id].cat===cat)&&norm(games[id].name+' '+games[id].type).includes(norm(q.trim())))
 $('.grid').innerHTML=show.map(id=>{const g=games[id];return `<article class="tile">${like(id)}<a class="tilepic" aria-label="${play} · ${g.name}" href="#play/${id}"><img src="${pic(id)}" alt="" decoding="async" loading="lazy">${id==='orbites'?`<span class="fresh">${t('Nouveau','New')}</span>`:''}</a><div class="cardfoot"><a href="#play/${id}"><h3>${g.name}</h3><div class="sub">${g.type}</div></a></div><a class="tile-score" data-game="${id}" aria-label="Scores · ${g.name}" href="#scores/${id}">${tileScore(id)}</a></article>`}).join('')||(fav&&!saved.length?empty(t('Pas encore de favoris','No favorites yet'),t('Touche le cœur d’un jeu pour le retrouver ici.','Tap a game’s heart to save it here.'),`<a class="pill" href="#">${t('Voir les jeux','Find games')}</a>`):empty(t('Aucun jeu trouvé','No games found'),'',`<button class="pill" data-do="reset">${t('Tout afficher','Show all')}</button>`))
 $('.shelf .total').textContent=show.length
 $('.categories').querySelectorAll('button').forEach(b=>{
   const selected=b.dataset.do==='cat/'+cat
   b.classList.toggle('sel',selected)
   b.setAttribute('aria-pressed',String(selected))
 })
}
function home(fav){
 const cats=[t('Tous','All'), 'Action',t('Lettres','Words'),t('Logique','Logic'),t('Plateau','Board'),t('Musique','Music')]
 const search=t('Rechercher un jeu','Find a game')
 main.innerHTML=`<div class="wrap">
 ${fav?'':'<section id="spot"></section>'}
 <div class="shelf">
   <h2>${fav?favs:t('Tous les jeux','All games')}<span class="total" aria-live="polite"></span></h2>
   <div class="categories" role="group" aria-label="${t('Catégories','Categories')}">
   ${[...new Set([0,4,2,3,5,1,...cats.keys()])].filter(i=>cats[i]).map(i=>`<button data-do="cat/${i}">${cats[i]}</button>`).join('')}</div>
   <label class="search">${ico('search')}<input type="search" aria-label="${search}" placeholder="${search}"></label>
 </div>
 <div class="grid"></div>
 <footer class="foot"><div class="row"><b>${t('Jeux gratuits et sans publicité','Free, ad-free games')}</b><div class="group"><button data-do="share">${t('Copier le lien','Copy site link')}</button><button data-do="about">${t('À propos et confidentialité','About and privacy')}</button><button data-do="credits">${t('Crédits','Credits')}</button></div></div></footer>
 </div>`
 if(!fav)featuredGames()
 $('.search input').value=q;$('.search input').oninput=e=>{q=e.target.value;grid()};grid()
}
function closeProfile(){
 if(!me)return
 const id=me,name=players.get(me)
 info(t('Supprimer mon compte','Delete my account'),`<p>${name} · ${t('Cette action est définitive. Ton compte en ligne, tes records, tes mix publiés et les défis associés seront supprimés. Les autres joueurs garderont leurs records.','This cannot be undone. Your online profile, scores, published mixes and associated challenges will be removed. Other players keep their scores.')}</p>
 <form><label for="confirmPin">${t('Confirme ton code à 4 chiffres','Confirm your 4-digit PIN')}</label>
 <input id="confirmPin" class="forminput" type="password" maxlength="4" required pattern="[0-9]{4}" autocomplete="off" inputmode="numeric">
 <p class="error" role="alert"></p>
 <button type="submit" class="pill red">${t('Supprimer définitivement','Permanently delete')}</button></form>
 <button class="pill light" data-do="close">${t('Annuler','Cancel')}</button>`)
 const f=modal.querySelector('form')
 f.onsubmit=async e=>{
  e.preventDefault()
  const b=f.querySelector('button');b.disabled=true
  try{
   if(id!==me)throw Error('signin')
   await send({op:'close',name,pin:f.querySelector('input').value})
   modal.close();await render();toast(t('Compte supprimé','Account deleted'))
  }catch(err){
   f.querySelector('.error').textContent=err.message==='code'?t('Code incorrect.','Incorrect PIN.'):err.message==='wait'?t('Réessaie dans cinq minutes.','Try again in five minutes.'):t('Impossible de confirmer la suppression. Vérifie ta connexion.','Could not confirm deletion. Check your connection.')
  }finally{b.disabled=false}
 }
}


function account(existing=false){
 if(me){
 info(players.get(me),`<p>${t('Tes records, tes défis et tes mix publiés te suivent avec ton pseudo et ton code. Les sauvegardes et les favoris restent sur cet appareil.','Sign in on another device with your nickname and PIN to find your scores, challenges and published mixes. Game saves and favorites stay on this device.')}</p>
 <a class="pill" href="#scores">${ico('cup')}${t('Mes scores','My scores')}</a><button class="pill light" data-do="logout">${t('Se déconnecter','Sign out')}</button><button type="button" class="smaller txt" style="margin-top:22px" data-do="closeProfile">${t('Supprimer mon compte','Delete my account')}</button>`)
 return}
 const hasRecords=Object.keys(guestRecords()).length>0
 const title=existing?sign:t('Créer mon compte','Create account')
 info(title,`<p>${existing?t('Retrouve tes scores et tes défis.','Get back to your scores and challenges.'):t('Un pseudo et quatre chiffres suffisent. Choisis un code réservé aux jeux.','Just a nickname and four digits. Pick a PIN you only use for games.')}</p>
 ${existing?'':`<p class="carry-note"><b>${myGuest()}</b> · ${t('Tes records sur ce navigateur passeront automatiquement sous ton pseudo.','Your records in this browser will automatically move to your nickname.')}</p>`}
 <form><label for="ident">${t('Pseudo public','Public nickname')}</label><input id="ident" name="username" class="forminput" required minlength="2" maxlength="18" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="${t('De 2 à 18 caractères','2 to 18 characters')}">
 <label for="pin">${t('Code à 4 chiffres','4-digit PIN')}</label><input class="forminput" id="pin" name="pin" type="password" inputmode="numeric" minlength="4" maxlength="4" required pattern="[0-9]{4}" autocomplete="${existing?'current':'new'}-password" placeholder="••••">
 ${existing&&hasRecords?`<label class="carry-check"><input type="checkbox" name="claim"><span>${t('Récupérer aussi les records de','Also claim records from')} ${myGuest()}. ${t('Le meilleur score de chaque jeu sera conservé.','Keep the higher score for each game.')}</span></label>`:''}
 ${existing?'':`<p class="smaller">${t('Ton pseudo et tes scores sont publics. Seuls les mix que tu publies sont partagés. Chaque défi reste entre ses deux joueurs.','Your name and scores are public. Only mixes you publish are shared. Each challenge stays between the two players.')}</p>`}
 <p class="error" role="alert"></p><button class="pill">${title}</button></form>
 <button class="pill light" data-do="${existing?'account':'signin'}">${existing?t('Créer mon compte','Create account'):t('J’ai déjà un compte','I have an account')}</button>`)
 const f=modal.querySelector('form'), pin=f.querySelector('#pin')
 pin.oninput=()=>pin.value=pin.value.replace(/[^0-9]/g,'').slice(0,4)
 f.onsubmit=async e=>{
 e.preventDefault();const button=f.querySelector('button');button.disabled=true
 try{
 const claim=!existing||!!f.elements.claim?.checked
 await (existing?login:register)(f.querySelector('#ident').value,pin.value,claim)
 scoresLoaded=true;offline=false;pin.value='';modal.close();await render();sync()
 if(hasRecords&&claim)toast(t('Records rattachés à ','Records linked to ')+players.get(me))
 }catch(err){
 const messages={claimed:t('Ces records ont déjà été rattachés. Rouvre ton profil pour continuer.','These records have already been claimed. Reopen your profile to continue.'),taken:t('Pseudo déjà pris. Choisis-en un autre.','That name is taken. Please choose another.'),name:t('Utilise des lettres, chiffres, espaces, tirets ou _.','Use letters, numbers, spaces, dashes or _.'),code:t('Pseudo ou code incorrect.','Incorrect nickname or PIN.'),wait:t('Trop d’essais. Réessaie dans cinq minutes.','Too many attempts. Try again in five minutes.')}
 f.querySelector('.error').textContent=messages[err.message]||t('Connexion impossible. Vérifie le réseau.','Unable to sign in. Check your connection.')
 }finally{button.disabled=false}
 }
}

const signBtn=()=>`<button class="pill" data-do="account">${ico('user')}${sign}</button>`
function playerOption(key,sel){return `<option value="${key}" ${key===sel?'selected':''}>${players.get(key)}</option>`}
function invite(target='',game=''){
 if(!online){if(game)newDuel(game);else location.hash='matches';return}
 if(!me)return account()
 const others=[...players.keys()].filter(k=>k!==me)
 if(!others.length)return info(ch,`<p>${t('Invite un ami à créer son compte. Tu pourras ensuite le choisir par son pseudo.','Ask a friend to create an account. Then pick them by nickname.')}</p><button class="pill" data-do="share">${t('Copier le lien du site','Copy site link')}</button>`)
 info(t('Lancer un défi','New challenge'),`<form><label for="rival">${t('Adversaire','Opponent')}</label><select class="forminput" required id="rival"><option value="">${t('Choisir un joueur','Choose a player')}</option>${others.map(k=>playerOption(k,target)).join('')}</select><label for="which">${t('Jeu','Game')}</label><select class="forminput" id="which">${ids.map(id=>`<option value="${id}" ${id===game?'selected':''}>${games[id].name}</option>`).join('')}</select><p class="smaller">${t('Chacun joue à son rythme. Le premier résultat de chacun décide du duel. Le défi apparaît dans le menu Défis de ton adversaire.','Play at your own pace. Your first results decide the match. Your opponent will see the invitation in Challenges.')}</p><p class="error"></p><button class="pill red">${ico('swords')}${t('Envoyer le défi','Send challenge')}</button></form>`)
 const form=modal.querySelector('form')
 form.onsubmit=async e=>{e.preventDefault();form.querySelector('button').disabled=true
 const game=$('#which').value,to=$('#rival').value
 try{
 const duplicate=myMatches().some(m=>m.to===to&&m.game===game&&!m.declined&&Object.keys(m.results).length<2)
 if(!duplicate)await send({op:'invite',game,to,lang})
 modal.close();if(route()[0]!=='matches')location.hash='matches';else matchPage()
 toast(duplicate?t('Un défi est déjà ouvert.','You have a pending challenge.'):t('Défi envoyé !','Challenge sent!'))
 }catch{form.querySelector('.error').textContent=t('Envoi impossible. Réessaie.','Could not send. Try again.')}
 finally{form.querySelector('button').disabled=false}}
}
function shell(title,html,extra=''){
 main.innerHTML=`<div class="smallwrap"><div class="row"><h2>${title}</h2><div class="group">${online?aBtn('refresh',t('Actualiser','Refresh'),'sync'):''}${extra}</div></div>${offline?`<p class="error">${t('Connexion indisponible. Records locaux affichés.','Offline. Showing local records.')}</p>`:''}${html}</div>`
}
const guestLabel=n=>t('Invité','Guest')+(n?' #'+String(n).padStart(3,'0'):'')
const myGuest=()=>guestLabel(guestNumber())
const bestLabel=t('Ton record','Your best')
const meanLabel=t('Moyenne des invités','Guest average')
function average(id){
 const n=guestStats.get(id)?.average
 return n==null?'—':n.toLocaleString(lang,{maximumFractionDigits:n>=100000?0:1})
}
function ranked(id){
 const list=[]
 for(const [key,name] of players){
  const value=best.get(key)?.[id]
  if(value!=null)list.push({key,name,value,mine:key===me})
 }
 for(const {number,value} of guestScores.get(id)||[]){
  list.push({name:guestLabel(number),value,mine:!me&&number===guestNumber()})
 }
 return list.sort((a,b)=>b.value-a.value)
}
function tileScore(id){
 const lead=ranked(id)[0]
 return ico('cup')+(lead?`<span>${lead.name}</span><b>${num(lead.value)}</b>`:'<span>Scores</span>')
}
// Refresh only the labels. Do not lose the catalogue scroll position or focus.
function refreshTiles(){
 for(const link of main.querySelectorAll('.tile-score'))link.innerHTML=tileScore(link.dataset.game)
}
function guestBanner(){
 if(me)return ''
 if(!online)return `<p class="sub">${t('Tes records sont enregistrés dans ce navigateur.','Your records are saved in this browser.')}</p>`
 return `<aside class="guest-banner"><div><strong>${myGuest()}</strong>
   <span>${t('Crée ton compte pour associer tes records à ton pseudo.','Create an account to link your records to your nickname.')}</span></div>
   <button class="pill slim light" data-do="account">${t('Créer mon compte','Create account')}</button></aside>`
}
const personal=id=>Math.max(get('scores',{})[id]??-1,best.get(me)?.[id]??-1)
const displayBest=id=>personal(id)<0?'—':num(personal(id))
function scores(id){
 if(!Object.hasOwn(games,id))id=''
 const link=`<button class="pill" data-do="invite//${id}">${ico('swords')}${start}</button>`
 const waiting=online&&!scoresLoaded&&!offline
 const loading=t('Chargement des scores…','Loading scores…')
 const explanation=t('La moyenne compte un seul record par invité et par jeu.','The average counts one personal best per guest per game.')
 if(!id){
  const sorted=ids.map(k=>({k,lead:ranked(k)[0]}))
  if(online)sorted.sort((a,b)=>Number(!!b.lead)-Number(!!a.lead))
  const rows=sorted.map(({k,lead})=>{
   const detail=!online?games[k].type:waiting?loading:lead?`${ico('cup')}${lead.name} · ${num(lead.value)}`:t('Première place à prendre','Top spot open')
   return `<a class="board-row" href="#scores/${k}">
    <img src="${pic(k)}" alt=""><div><h3>${games[k].name}</h3>
    <span class="leader">${detail}</span></div>
    ${online?`<span class="mean">${average(k)}</span>`:''}<strong>${displayBest(k)}</strong>${ico('right')}</a>`
  }).join('')
  return shell('Scores',guestBanner()+`<section class="panel board-list${online?'':' local'}">
   <div class="board-row board-head"><span>${online?t('Jeu et meilleur score','Game and top score'):t('Jeu','Game')}</span>
    ${online?`<span>${meanLabel}</span>`:''}<span>${bestLabel}</span></div>
   ${rows}${online?`<p class="sub">${explanation}</p>`:''}</section>`,link)
 }
 const order=ranked(id),count=guestStats.get(id)?.count||0
 const guests=waiting?'':count===1?t('1 invité','1 guest'):num(count)+t(' invités',' guests')
 const title=`<a href="#scores">Scores</a> / ${games[id].name}`
 const rulesOpen=$('.score-rules')?.open&&$('.score-compare a')?.hash==='#play/'+id
 const stats=`<div class="score-compare">
  <div><span>${bestLabel}</span><b>${displayBest(id)}</b></div>
  ${online?`<div><span>${meanLabel}</span><b>${average(id)}</b></div>`:''}
  <a class="pill" href="#play/${id}">${ico('play')}${play}</a></div>`
 let place=0
 const table=order.slice(0,50).map(({key,name,mine,value},i)=>{
  if(order[i-1]?.value!==value)place=i+1
  const challenge=!mine&&key?`<button type="button" class="pill slim light" data-do="invite/${key}/${id}" aria-label="${start} · ${name}">${ico('swords')}<span>${start}</span></button>`:''
  return `<li class="standing${mine?' mine':''}"><span class="position">${place}</span>
   <strong>${name}${mine?` <small>· ${t('Toi','You')}</small>`:''}</strong><b>${num(value)}</b>${challenge}</li>`
 }).join('')
 const cutoff=order.length>50||count>50
 const ranking=`<section class="panel podium">
   <div class="row"><h3>${t('Classement','Leaderboard')}${cutoff?' · Top 50':''}</h3><span>${guests}</span></div>
   ${waiting?`<p role="status">${loading}</p>`:table?`<ol>${table}</ol>`:empty(t('Aucun score publié','No scores yet'),t('La première place est libre.','The top spot is open.'))}
   <p class="sub">${explanation}</p></section>`
 shell(title,`<section class="panel">${stats}<details class="score-rules"${rulesOpen?' open':''}><summary>${t('Règles du jeu','How to play')}</summary>${rulesFor(id)}</details></section>`+
   (online?ranking:linksPanel())+guestBanner(),link)
 if(!online)$('#sharedGame').value=id
}
function matchPage(){
 const all=myMatches()
 const newBtn=`<button class="pill" data-do="invite">${ico('swords')}${t('Nouveau défi','New challenge')}</button>`
 if(!online)return shell(ch,linksPanel())
 if(!me)return shell(ch,linksPanel()+empty(t('Joue contre tes amis','Play your friends'),t('Connecte-toi puis choisis un adversaire par son pseudo.','Sign in, then pick a player by nickname.'),signBtn()))
 const rows=all.sort((a,b)=>Number(a.declined||Object.keys(a.results).length===2)-Number(b.declined||Object.keys(b.results).length===2)).map(m=>{
 const other=me===m.to?m.who:m.to,my=m.results[me],their=m.results[other],ended=my!=null&&their!=null
 const result=m.declined?t('Décliné','Declined'):ended?my>their?t('Gagné','Won'):my===their?t('Égalité','Draw'):t('Perdu','Lost'):my!=null?t('En attente','Waiting'):m.to===me?t('Défi reçu','Incoming'):t('Défi envoyé','Sent')
 return `<article class="row rowlist"><div class="group"><img src="${pic(m.game)}" alt=""><div><h3>${games[m.game].name}</h3><div class="sub">${result} · ${players.get(other)}</div></div></div><div class="group"><b>${my??'—'} / ${their??'—'}</b>${m.declined||ended?`<button class="pill light slim" data-do="invite/${other}/${m.game}">${t('Revanche','Rematch')}</button>`:my==null?`<a class="pill slim red" href="#play/${m.game}/${m.id}">${play}</a>${m.to===me?aBtn('close',t('Décliner','Decline'),'pass/'+m.id):''}`:''}</div></article>`})
 shell(ch,`<section class="panel"><p>${t('À chacun son tour, même à distance. Ton score apparaît à gauche, celui de ton adversaire à droite.','Take turns from anywhere. Your score is on the left, your opponent’s on the right.')}</p>${rows.join('')||empty(t('Aucun défi pour le moment','No challenges yet'),t('Propose une partie à un autre joueur ou invite tes amis sur le site.','Challenge another player or invite a friend to the site.'),`<button class="pill light" data-do="share">${ico('copy')}${t('Copier le lien du site','Copy site link')}</button>`)}</section>`+linksPanel(),newBtn)
}

let syncLock=false
async function sync(){
 if(syncLock||!me)return
 syncLock=true
 const key=owner()
 try{
  let next
  while(owner()===key&&(next=get('queue',[])[0])){
    try{await send(next)}catch(e){
     if(e.message!=='invalid')throw e
     put('queue',get('queue',[]).filter(r=>r.ticket!==next.ticket))
     toast(t('Ce défi est terminé. Ton record local est conservé.','Challenge closed. Local record saved.'))
     continue
    }
    if(owner()!==key)break
    put('queue',get('queue',[]).filter(r=>r.ticket!==next.ticket))
    if(next.match&&route()[2]===next.match){
     const bar=$('.matchline')
     if(bar)bar.innerHTML=`${t('Score envoyé','Score sent')} · ${num(next.value)} · <a class="txt" href="#matches">${ch}</a>`
    }
  }
  offline=false
 }catch{offline=true;toast(t('Score en attente de connexion.','Your score is waiting for a connection.'))}
 finally{syncLock=false}
}
function record(id,match,value){
 if(!Number.isInteger(value)||value<0||value>limits[id])return
 if(match?.link&&match.results[me]!=null)return
 if(match&&!match.link&&(match.declined||match.results[me]!=null||get('queue',[]).some(e=>e.match===match.id)))return
 const previous=personal(id),record=value>previous,improved=value>(best.get(me)?.[id]??-1)
 if(record){const b=get('scores',{});b[id]=value;put('scores',b)}
 if(match?.link){
  match.results[me]=value
  put('linkDuels',[{id:match.id,game:id,goal:match.goal,value},...localDuels().filter(d=>d.id!==match.id)].slice(0,8))
  const bar=$('.matchline')
  if(bar)bar.innerHTML=linkRow(match)
  toast(t('Défi terminé','Challenge complete')+' · '+num(value))
  match=null
 }
 if(online&&!me&&!hasSession()){
  const pending=postGuest(id,value)
  pending?.then(()=>{scoresLoaded=true;offline=false;refreshTiles();if(route()[0]==='scores')scores(route()[1])})
    .catch(()=>{offline=true;toast(t('Score en attente de connexion.','Your score is waiting for a connection.'))})
 }
 if(me&&(improved||match)){
 const queue=get('queue',[]).filter(r=>r.match||r.game!==id||r.value>value)
 queue.push({op:'score',game:id,value,match:match?.id||'',ticket:crypto.randomUUID()})
 put('queue',queue);sync()
 }
 if(match||(record&&id!=='chrono'))toast((record?t('Nouveau record','New record'):t('Résultat du défi','Challenge score'))+' · '+num(value),'score')
}
async function war(el,match,coop,token){
 const iframe=document.createElement('iframe')
 iframe.className='gameframe';iframe.title=games.emporium.name;iframe.allow='autoplay; fullscreen; clipboard-write; gamepad'
 let slot='guest'
 if(me||match){
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(owner()+'/'+(match?.id||'')))
 slot=[...new Uint8Array(hash)].slice(0,16).map(n=>n.toString(16).padStart(2,'0')).join('')}
 if(generation!==token)return
 const params=new URLSearchParams({slot,lang,v:coop?220:226})
 const duo=notebookPlans()
 if(duo&&!coop&&!match)params.set('essai',duo)
 const room=new URLSearchParams(location.search).get('salon')
 if(coop&&/^[a-f0-9]{8}$/i.test(room))params.set('salon',room)
 iframe.src=`/jeu/${coop?'game':'royaume'}/index.html?${params}`
 el.append(iframe)
 const receive=e=>{
 if(!coop&&e.source===iframe.contentWindow&&e.origin===location.origin&&e.data?.type==='gwna-war'&&Number.isInteger(e.data.kills)&&e.data.kills>0){
 if(match){
 const v=e.data.kills,bar=$('.matchline')
 if(match.results[me]==null&&bar){bar.innerHTML=`${t('Monstres vaincus','Monsters defeated')} · ${v} <button class="pill slim">${t('Valider ce score','Submit this score')}</button>`;bar.querySelector('button').onclick=()=>record('emporium',match,v)}
 }else record('emporium',null,e.data.kills)
 }}
 window.addEventListener('message',receive)
 return ()=>{
   window.removeEventListener('message',receive)
   if(!coop)iframe.contentWindow?.emporiumSaves?.checkpoint()
   iframe.remove()
 }
}
let guestMix=null
async function gamePage(id,param,token){
 const musicLink=id==='handpan'&&/^(mixes|m[0-9a-f]{32})$/.test(param||'')?param:''
 if(musicLink)param=''
 if(id!=='handpan')guestMix=null
 const g=games[id],coop=id==='emporium'&&param==='coop'
 const match=param&&!coop?(readDuel(id,param)||matches.get(param)):null
 if(param&&!coop&&!match?.link&&(!me||!match||match.declined||match.game!==id||![match.who,match.to].includes(me)||match.results[me]!=null)){location.replace('#matches');return}
 const seed=match?(parseInt(match.id.slice(0,8),16)||1):0
 const language=match&&['clairbois','sprint','entrelacs'].includes(id)?match.lang:lang
 const saveKey='save/'+id+'/'+(['clairbois','sprint','entrelacs'].includes(id)?language:'')+'/'+(match?.id||'solo')
 const muteBtn=()=>aBtn(muted?'mute':'volume',muted?t('Activer le son','Enable sound'):t('Couper le son','Mute'),'mute')
 main.innerHTML=`<div class="playarea"><div class="toolbar"><div class="ctitle"><a class="round" href="${match?'#matches':shelf?.page==='favs'?'#favs':'#'}" aria-label="${t('Retour','Back')}">${ico('left')}</a><span>${g.name}</span></div><div class="group">${id==='emporium'&&!match?`<a class="pill slim light" href="${coop?'#play/emporium':'#play/emporium/coop'}">${coop?t('Aventure','Adventure'):'Co-op'}</a>`:''}${['handpan','emporium'].includes(id)?'':muteBtn()}${aBtn('help',t('Règles','Rules'),'rules/'+id)}${aBtn('cup','Scores','rank/'+id)}${aBtn('share',t('Partager le jeu','Share game'),'phone','round share-game')}<button type="button" class="round view-switch" title="${t('Plein écran','Full screen')}" aria-label="${t('Plein écran','Full screen')}" data-do="expand">${ico('expand')}<span>${t('Plein écran','Full screen')}</span></button></div></div>${match?`<div class="matchline">${match.link?linkRow(match):`${ch} · ${players.get(match.who===me?match.to:match.who)} ${language!==lang?'· '+language.toUpperCase():''}`}</div>`:''}<div class="stage"></div></div>`
 const el=$('.stage')
 el.dataset.game=id
 el.tabIndex=-1
 el.setAttribute('aria-label',g.name)
 const focusBar=document.createElement('div')
 focusBar.className='focusbar'
 focusBar.innerHTML=`<strong>${g.name}</strong><div class="group">${['handpan','emporium'].includes(id)?'':muteBtn()}<button type="button" class="reduce" data-do="expand" aria-label="${t('Quitter le plein écran','Exit full screen')}">${ico('shrink')}${t('Réduire','Exit')}</button></div>`
 $('.toolbar').after(focusBar)
 const accountKey=owner(); const api={lang:language,seed,sound,temporary,muted:()=>muted,score:value=>{if(token===generation&&accountKey===owner())record(id,match,value)},save:v=>{if(token===generation&&accountKey===owner())put(saveKey,v)},load:()=>get(saveKey,null)}
 try{
 // The shared four-color puzzle is identified by its seed, never by a private match ID.
 if(id==='chrono'&&!match&&online&&!seed)api.ghosts=(track,data,model)=>{
   if(token!==generation||accountKey!==owner())throw Error('cancelled')
   return ghostRequest(track,data,model)
 }
 if(id==='orbites'&&!match&&online)api.shareScore=(seed,score)=>{
  const duel={game:id,id:seed.toString(16).padStart(8,'0')+'.'+lang}
  shareGame(linkPath(duel,score))
 }
 if(id==='handpan'&&online&&!match){
   const carry=me ? guestMix?.mix : null
   const direct=Boolean(carry&&guestMix.direct)
   guestMix=null
   // The gallery service stores notes only. Keep the optional flute voice in
   // the public fragment and remember the author's choice for future shares.
   const focus=musicLink.length===33?musicLink.slice(1):''
   const fluteName=value=>value==='native'||value==='bansuri'?value:''
   const linkedFlute=focus&&fluteName(route()[3])
   const request=async(op,fields)=>{
     const result=await songRequest(op,fields)
     if(accountKey!==owner())return result
     if(op==='publishSong'&&result.id&&fluteName(fields.song.flute)){
       try{put('flute/'+result.id,fields.song.flute)}catch{}
     }
     if(op==='removeSong')try{storage.removeItem('jeux:club:'+accountKey+'flute/'+fields.id)}catch{}
     for(const entry of result.items){
       if(!entry?.song?.tracks?.[3]?.length)continue
       const flute=(entry.id===focus&&linkedFlute)||
         (op==='publishSong'&&entry.id===result.id&&fluteName(fields.song.flute))||
         (entry.mine&&fluteName(get('flute/'+entry.id,'')))
       if(flute)entry.song.flute=flute
     }
     return result
   }
   api.music={request,author:players.get(me)||'',
     share:(id,flute)=>{if(/^[0-9a-f]{32}$/.test(id))shareGame('#play/handpan/m'+id+(fluteName(flute)?'/'+flute:''))},
     login:(mix,direct)=>{guestMix={mix,direct};account(direct)},
     open:!!musicLink||!!carry,focus,carry,direct}
 }
 if(id==='emporium'){let done=await war(el,match,coop,token);if(token===generation)clean=done;return}
 const module=await import('./'+id+'.js?v='+(id==='chrono'?220:id==='handpan'?229:['kart','pomme','prisme','crash','ricochet'].includes(id)?202:200))
 if(token===generation)clean=module.mount(el,api)
 }catch(err){
 console.error(err);el.innerHTML=empty(t('Chargement interrompu','Could not load the game'),t('Vérifie ta connexion.','Check your connection.'),`<button class="pill" data-do="sync">${t('Réessayer','Retry')}</button>`)
 }
}
async function render(){
 const [page,id,param]=route()
 // Switching between the two kingdom scenes should not drop native fullscreen.
 const keepView=page==='play'&&id==='emporium'&&(!param||param==='coop')&&!!$('.stage.is-full[data-game="emporium"]')
 closeView(true,keepView)
 const address=new URL(location.href)
 if(address.searchParams.has('essai')&&!(page==='play'&&id==='emporium'&&!param&&notebookPlans())){
   address.searchParams.delete('essai')
   history.replaceState(null,'',address)
 }
 if(!(page==='play'&&id==='emporium'&&param==='coop')&&(address.searchParams.has('salon')||address.searchParams.get('mode')==='coop')){
   address.searchParams.delete('salon')
   address.searchParams.delete('mode')
   history.replaceState(null,'',address)
 }
 renderedURL=location.href
 const canonical=document.querySelector('link[rel="canonical"]')
 if(canonical)canonical.href=new URL(pages.has(location.pathname)?location.pathname:'/jeux',baseLink()).href
 if(modal.open)modal.close()
 if(typeof clean==='function')clean()
 clean=null;const token=++generation
 document.body.classList.remove('compact');nav()
 document.title=((page==='play'&&games[id]?.name)||({scores:'Scores',matches:ch,favs}[page])||'')+(page?' · ':'')+'Jeux vous en prie'
 window.scrollTo(0,0)
 if(page==='scores')scores(id)
 else if(page==='matches')matchPage()
 else if(page==='play'&&Object.hasOwn(games,id)){
   await gamePage(id,param,token)
   if(keepView&&token===generation&&!$('.stage.is-full'))toggleView()
 }
 else home(page==='favs')
}
async function update(){
 if(!online||!ready||busy)return
 busy=true
 try{
 await refresh();scoresLoaded=true;offline=false

 await sync()
 }catch{offline=true}
 finally{busy=false}
 if(!modal.open&&['scores','matches'].includes(route()[0])){nav();route()[0]==='scores'?scores(route()[1]):matchPage()}
 else if(!modal.open&&route()[0]!=='play'){nav();refreshTiles()}
 else if(!modal.open&&!me&&guestNumber()){
   const button=top.querySelector('[data-do=account]')
   if(button){
    button.querySelector('span').textContent=myGuest()
    button.title=myGuest()+' · '+sign
    button.setAttribute('aria-label',button.title)
   }
 }
}
document.addEventListener('click',async e=>{
 if(e.target.closest(".stage")&&e.target.closest("[data-do]")?.dataset.do!=="sync")return
 const b=e.target.closest('[data-do]')
 if(!b){if(e.target.closest('dialog a'))modal.close();return}
 const [action,arg,id]=b.dataset.do.split('/')
 if(action==='slide')changeSlide(arg==='next'?1:-1)
 if(action==='theme')themesPanel()
 if(action==='chooseTheme')chooseTheme(arg)
 if(action==='comfort'){const enabled=storage['jeux:comfort']!=='1';storage['jeux:comfort']=enabled?'1':'0';document.documentElement.classList.toggle('large',enabled);b.setAttribute('aria-pressed',enabled);toast(enabled?t('Affichage confort activé','Large print on'):t('Affichage standard','Standard view'))}
 if(action==='like'){
 const saved=get('favorites',[]),had=saved.includes(arg)
 put('favorites',had?saved.filter(k=>k!==arg):[...saved,arg])
 if(route()[0]==='favs')grid()
 else document.querySelectorAll(`[data-do="like/${arg}"]`).forEach(btn=>{
   btn.classList.toggle('active',!had)
   btn.setAttribute('aria-pressed',String(!had))
   btn.title=had?t('Ajouter aux favoris','Add to favorites'):t('Retirer des favoris','Remove from favorites')
   btn.setAttribute('aria-label',btn.title+' · '+games[arg].name)
 })
 sound('tap')}
 if(action==='cat'){cat=+arg;grid()}
 if(action==='reset'){cat=0;q='';home(route()[0]==='favs')}
 if(action==='close')modal.close()
 if(action==='account')online?account():copyURL(b,baseLink()+'?lang='+lang)
 if(action==='signin')account(true)
 if(action==='closeProfile')closeProfile()
 if(action==='logout'){
 info(t('Se déconnecter ?','Sign out?'),`<p>${t('Ton pseudo et tes quatre chiffres suffiront pour revenir.','Use your nickname and four-digit PIN to sign in again.')}</p><button class="pill" data-do="confirmout">${t('Me déconnecter','Sign out')}</button><button class="pill light" data-do="close">${t('Annuler','Cancel')}</button>`)}
 if(action==='confirmout'){b.disabled=true;try{await logout()}catch{offline=true}await render();update()}
 if(action==='phone')shareGame()
 if(action==='share')copyURL(b,baseLink()+'?lang='+lang)
 if(action==='newlink')newDuel($('#sharedGame').value)
 if(action==='duellink'){
  const duel=readDuel(arg,'d'+id)
  if(duel)copyURL(b,baseLink()+'?lang='+lang+linkPath(duel,duel.results[me]))
 }
 if(action==='rank')location.hash='scores/'+arg
 if(action==='invite')invite(arg,id)
 if(action==='pass')info(t('Décliner ce défi ?','Decline this challenge?'),`<button class="pill" data-do="decline/${arg}">${t('Décliner','Decline')}</button>`)
 if(action==='decline'){b.disabled=true;try{await send({op:'pass',match:arg});render()}catch{b.disabled=false;b.textContent=t('Réessayer','Try again')}}
 if(action==='sync'){
 b.disabled=true;try{await update();if(offline)toast(t('Connexion indisponible','Unable to connect'));if(route()[0]==='play')render()}finally{b.disabled=false}}
 if(action==='rules')info(games[arg].name,`${rulesFor(arg)}<button class="pill" data-do="close">${t('Compris','Got it')}</button>`)
 if(action==='mute'){
  muted=!muted;storage['jeux:silent']=muted?'1':'0'
  for(const button of document.querySelectorAll('.playarea [data-do=mute]')){
   button.innerHTML=ico(muted?'mute':'volume')
   button.title=muted?t('Activer le son','Enable sound'):t('Couper le son','Mute')
   button.setAttribute('aria-label',button.title)
  }
  sound('good')
 }
 if(action==='expand')toggleView()
 if(action==='about'&&!online)info('Jeux vous en prie',`<p>${t('Jeux gratuits sans inscription ni publicité. Tes records et sauvegardes restent dans ce navigateur. Les liens de défi contiennent le jeu, le tirage, la langue et ton résultat si tu as terminé.','Free games with no ads or registration. Scores and saves stay in this browser. Challenge links include the game, seed, language and your result if you finished.')}</p>`)
 if(action==='about'&&online)info('Jeux vous en prie',`<p>${t('Ici, la pub est au piquet. Tu peux jouer gratuitement sans compte. Tes nouveaux records sont publics sous le numéro invité de ce navigateur. À la création du compte, ton pseudo remplace ce numéro et reprend aussi tes anciens records locaux. Les sauvegardes restent sur l’appareil.','No ads, just games. New records are public under this browser’s guest number. When you create an account, your nickname replaces that number and takes over your earlier local records too. Game saves stay on this device.')}</p><p>${t('Avec un compte, les pseudos et records sont publics. Seuls les deux joueurs voient leur défi. Chaque navigateur calcule les scores. La session dure 30 jours et tu peux te déconnecter à tout moment. Utilise un code unique pour ce site.','With an account, nicknames and personal bests are public. Only the two players see a challenge. Scores are calculated in the browser. Sessions last 30 days and you can sign out anytime. Pick a PIN just for this site.')}</p>` )
 if(action==='credits')info(t('Crédits','Credits'),`<p>Clairbois · War of Emporium · Jeux vous en prie</p><p><a class="txt" href="/jeu/royaume/licences.txt" target="_blank" rel="noopener">Godot</a> · <a class="txt" href="/jeu/game/THREE-LICENSE.txt" target="_blank" rel="noopener">Three.js</a></p><p>Outfit · Racing Sans One · Lilita One (OFL)</p><p><a class="txt" href="/jeu/qrcode-LICENSE.txt" target="_blank" rel="noopener">QR Code Generator · Kazuhiko Arase</a></p><p>Entrelacs · Grammalecte · SCOWL</p>`)
})
modal.addEventListener('close',()=>{if(!modal.open){modal.replaceChildren();if(!me)guestMix=null}})
// Back/forward between two clean URLs fires popstate without a hashchange.
// Browsers can also fire both events for one click. Mount the game only once.
async function navigate(){
 normalizeLink()
 if(!ready||renderedURL===location.href)return
 const [page]=route()
 const resume=shelf&&page===shelf.page&&owner()===shelf.account?shelf:null
 if(page!=='play')shelf=null
 q=resume?.q||'';cat=resume?.cat||0
 await render()
 if(resume&&$('.categories'))restoreShelf(resume)
 if(['scores','matches'].includes(page))update()
}
window.addEventListener('popstate',navigate)
window.addEventListener('hashchange',navigate)
window.addEventListener('online',update)
window.addEventListener('focus',()=>{if(['scores','matches'].includes(route()[0]))update()})
setInterval(()=>{if(!document.hidden&&(me||route()[0]==='scores')&&!modal.open&&route()[0]!=='play')update()},30000)
async function init(){
 if(online&&(hasSession()||route()[2]&&route()[2]!=='coop'&&!(route()[1]==='handpan'&&route()[2].startsWith('m'))&&!readDuel(route()[1],route()[2]))){
 try{await refresh();scoresLoaded=true}catch{offline=true}}
 ready=true;await render()
 if(temporary)toast(t('Stockage bloqué. Exporte ta partie avant de fermer cet onglet.','Storage blocked. Export your progress before closing this tab.'))
 if(!me)update();else sync()
}
init()
