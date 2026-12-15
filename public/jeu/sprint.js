import Challenge from './clair/challenge.js'
import {banks as US,englishMatch} from './clair/english.js'
import {button,clock,icon,keyboard,styles} from './clair/view.js'

const artwork={
  mammiferes:'<path fill="#a15224" d="M10 55 6 8Q28 10 38 31h24Q72 10 94 8l-4 47Z"/><path fill="#592e22" d="m16 44-4-27 21 19 34 1 21-20-4 27Z"/><path fill="#e67638" d="M6 57Q15 25 50 25t44 32Q71 91 50 92T6 57"/><path fill="#ffefcb" d="M50 79Q27 48 5 54q9 28 45 38 36-10 45-38-22-6-45 25"/><g fill="#40281c"><circle cx="32" cy="50" r="4"/><circle cx="68" cy="50" r="4"/><path d="M41 76q9-6 18 0-9 17-18 0"/></g>',
  oiseaux:'<path fill="#bb621d" d="M60 71v18h12V85h-7V71ZM41 71v18h12v-4h-7V71Z"/><path fill="#204766" d="M30 48 4 33 18 57 3 65q10 3 30 1Z"/><path fill="#386ca6" d="M20 49Q41 42 46 27C57 0 90 12 86 43Q83 81 50 80 20 80 15 52Z"/><path fill="#fffadf" d="M64 42Q68 52 85 45 81 78 54 80q-8-12 10-38"/><path fill="#ff9831" d="M84 30 99 39 85 43Z"/><path fill="#86cbe1" d="M56 48Q40 35 14 60 39 82 56 48"/><circle cx="71" cy="30" r="5" fill="#132c46"/><circle cx="72" cy="28" r="1.5" fill="white"/>',
  fruits:'<path fill="#784121" d="M50 39Q49 21 34 12l6-6q16 12 15 32"/><path fill="#227747" d="M54 26Q58 8 81 10 75 29 54 26"/><path fill="#ef5334" d="M50 34C15 16 5 51 24 83c10 15 18 6 26 6s16 9 26-6c19-32 9-67-26-49"/><path fill="#b43527" d="M29 88Q77 90 76 31C98 42 84 89 66 92 50 87 36 96 29 88"/><path d="M28 52Q29 41 39 41" fill="none" stroke="#ffe2bd" stroke-width="6" stroke-linecap="round"/>'
}
const art=k=>'<svg width="86" height="86" viewBox="0 0 100 100" aria-hidden="true">'+artwork[k]+'</svg>'
const css=`
.clairplay .cx-hero{text-align:center;padding:clamp(15px,4cqw,40px) 2px}
.clairplay .cx-hero h2{font-size:clamp(1.65em,4cqw,2.4em);margin:7px 0 9px;letter-spacing:-.04em}
.clairplay .cx-hero p{font-size:1.13em;max-width:39em;margin:0 auto}
.clairplay .cx-choices{display:flex;justify-content:center;flex-wrap:wrap;gap:14px}
.clairplay .cx-choice{background:#ffead2;min-height:220px;border-radius:22px;border:1px solid #331e200f;box-shadow:0 4px #dca76e;width:min(330px,31%);display:flex;gap:9px;align-items:center;justify-content:center;flex-direction:column;padding:21px 10px 24px;color:#522511}
.clairplay .cx-oiseaux{background:#dceffc;box-shadow:0 4px #9dcadd;color:#144460}
.clairplay .cx-fruits{background:#ffe5e1;box-shadow:0 4px #e9aa9f;color:#80281c}
.clairplay .cx-choice{background-image:radial-gradient(ellipse at 38% 16%,#fff9,transparent 70%),linear-gradient(155deg,#fff1,transparent 65%,#96381213)}
.clairplay .cx-choice>svg{filter:drop-shadow(0 3px 1px #5a310d2b)}
.clairplay .cx-choice b{box-shadow:0 2px #44250f21,0 5px 10px -5px #3c201334}
.clairplay .cx-play .cb-sheet,.clairplay .cx-result{background-image:linear-gradient(155deg,#fffdf5,#fff6dc);box-shadow:inset 0 2px white,0 3px #d8c8a9,0 7px 10px -5px #5139152b}
.clairplay .cb-keys button:enabled{background-image:linear-gradient(155deg,#fff,#faf8f0);box-shadow:inset 0 2px white,0 2px #bcc5b8,0 4px 4px -2px #11362d2b}
.clairplay .cx-form .cb-go{background:linear-gradient(#16735c,#084a3b);box-shadow:0 2px #062d27}
.clairplay .cx-choice strong{font-size:1.34em}
.clairplay .cx-choice b{font-size:1em;display:inline-flex;align-items:center;gap:7px;background:white;border-radius:26px;padding:10px 20px;margin-top:8px}
.clairplay .cx-choice b svg{width:18px;height:18px}
.clairplay .cx-choice:hover{transform:translateY(-2px)}
.clairplay .cx-info{text-align:center;font-size:1em;max-width:45em;margin:23px auto 0;color:var(--ink)}
.clairplay .cx-bar{display:flex;align-items:center;gap:10px}
.clairplay .cx-bar>svg{width:54px;height:54px}
.clairplay .cx-bar strong,.clairplay .cx-count strong{font-size:1.43em;font-weight:780}
.clairplay .cx-count{display:flex;align-items:center;gap:10px;font-variant-numeric:tabular-nums}
.clairplay .cx-count.cx-hurry{color:#a32b10}
.clairplay .cx-score{display:flex;justify-content:space-between;font-size:1.05em;gap:6px;flex-wrap:wrap;align-items:center;margin:15px 0 12px}
.clairplay .cx-score strong{font-size:1.29em}
.clairplay .cx-form{display:grid;grid-template-columns:1fr auto;gap:8px}
.clairplay .cx-form input{border:2px solid #97afa0;color:var(--ink);border-radius:14px;min-width:0;width:100%;padding:12px .75em;min-height:52px;font-weight:650;font-size:1.2em;caret-color:#005938;text-transform:uppercase}
.clairplay .cx-form input::placeholder{text-transform:none;font-weight:480;color:#5d6e65}
.clairplay .cx-feedback{margin:13px 0 18px;font-size:1.05em;font-weight:600;line-height:1.38;color:var(--accent);overflow-wrap:anywhere}
.clairplay .cx-feedback.cx-miss{color:var(--warn)}
.clairplay .cx-list{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}
.clairplay .cx-list b{font-size:1em;border-radius:10px;background:var(--tint);padding:.43em .66em;font-weight:650}
.clairplay .cx-list b.cx-missing{background:white;border:1px solid var(--line);font-weight:500}
.clairplay .cx-result{max-width:750px;margin:16px auto}
.clairplay .cx-result p{margin:12px 0;font-size:1.15em}
.clairplay .cx-result h3{margin:20px 0 4px}
@container clairbox (max-width:670px){
 .clairplay .cx-choice{width:100%;min-height:90px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-rows:auto auto;text-align:left;gap:4px 10px;padding:12px 15px}
 .clairplay .cx-choice>svg{width:clamp(48px,14cqw,73px);height:auto;grid-row:span 2}
 .clairplay .cx-choice strong{align-self:end;font-size:1.17em;overflow-wrap:anywhere}
 .clairplay .cx-choice span{align-self:start}
 .clairplay .cx-choice b{grid-column:3;grid-row:1/3;margin:0;padding:13px;font-size:.95em}
 .clairplay .cx-form input{font-size:1.07em;padding:12px}
 .clairplay .cx-choice b svg,.clairplay .cx-bar>svg,.clairplay .cx-form svg{display:none}
 .clairplay .cx-info{margin-top:19px}
 .clairplay .cx-bar strong,.clairplay .cx-count strong{font-size:1.16em}
 .clairplay .cx-count{gap:7px}
}
.stage.is-full .cx-hero{padding-top:0}
.stage.is-full .cx-info,.stage.is-full .cx-hero p{text-wrap:balance}
.stage.is-full .cx-feedback{min-height:1.38em}
.stage.is-full .cx-form input{font-size:max(16px,1.1em);outline-offset:0}
.stage.is-full .cx-play{display:flex;flex-direction:column;max-height:calc(var(--game-h) - 42px)}
.stage.is-full .cx-play>*:not(.cx-list){flex-shrink:0}
.stage.is-full .cx-play>.cx-list{flex-basis:clamp(50px,calc(var(--game-h)*.16),206px);min-height:40px;overflow-y:auto;align-content:start}
@media(orientation:portrait) and (max-height:800px){
 .stage.is-full .cx-play{max-height:calc(var(--game-h) - 16px)}
 .stage.is-full .cx-play .cb-sheet{padding:9px}
 .stage.is-full .cx-score{margin:6px 0}
 .stage.is-full .cx-feedback{min-height:2.5em;margin:8px 0 10px;font-size:.95em;line-height:1.25}
 .stage.is-full .cx-play>.cx-list{margin-top:5px}
 .stage.is-full .cx-play .cx-form,.stage.is-full .cx-play>.cb-row{margin-top:8px}
 .stage.is-full .cx-bar strong,.stage.is-full .cx-count strong{font-size:1em}
 .stage.is-full .cx-count button svg{display:none}
 .stage.is-full .cx-count button{padding-inline:7px}
 .stage.is-full .cx-choice{padding:9px;min-height:76px}
 .stage.is-full .cx-choice strong{font-size:1.03em}
 .stage.is-full .cx-hero p{font-size:1em;line-height:1.25}
 .stage.is-full .cx-info{font-size:.94em;margin-top:14px;line-height:1.25}
}
@media(orientation:portrait) and (max-height:610px){
 .stage.is-full .cx-hero h2{margin:4px 0}
 .stage.is-full .cx-choice{min-height:69px;padding:6px 9px}
 .stage.is-full .cx-info{margin-top:11px}
 .stage.is-full .cx-play .cb-sheet{padding:7px}
 .stage.is-full .cx-feedback{margin:4px 0 7px;font-size:.86em}
 .stage.is-full .cx-play .cx-form,.stage.is-full .cx-play>.cb-row{margin-top:6px}
 .stage.is-full .cx-form input{min-height:43px;padding-block:6px}
 .stage.is-full .cx-play>.cx-list{font-size:.89em}
}
@media(orientation:landscape) and (max-height:640px){
 .stage.is-full .clairplay:has(.cx-play){padding-block:7px}
 .stage.is-full .cx-play{
   display:grid;max-width:1020px;max-height:none;height:calc(var(--game-h) - 16px);
   grid-template-columns:minmax(0, .87fr) minmax(0, 1fr);
   grid-template-areas:'timer answer' 'timer feedback' 'words keyboard' 'list keyboard';
   grid-template-rows:auto auto 45px minmax(0,1fr);column-gap:2.1vw
 }
 .stage.is-full .cx-play .cb-sheet{grid-area:timer;padding:7px 10px;border-radius:12px}
 .stage.is-full .cx-score{margin:4px 0;font-size:.91em}
 .stage.is-full .cx-play .cx-form{grid-area:answer;margin:0}
 .stage.is-full .cx-form input{padding:5px 8px;min-height:40px}
 .stage.is-full .cx-form .cb-button{padding:5px 11px;min-height:40px}
 .stage.is-full .cx-feedback{grid-area:feedback;margin:5px 0;font-size:14px;min-height:2.5em;line-height:1.25}
 .stage.is-full .cx-play>.cb-row{grid-area:words;margin:0}
 .stage.is-full .cx-play>.cx-list{grid-area:list;margin:0;gap:4px;font-size:.84em}
 .stage.is-full .cx-layout{grid-area:keyboard;align-self:start}
 .stage.is-full .cx-bar>svg{width:32px;height:32px}
 .stage.is-full .cx-count{gap:6px}
 .stage.is-full .cx-count button{padding:5px 9px;min-height:36px;font-size:.88em}
 .stage.is-full .cx-bar strong,.stage.is-full .cx-count strong{font-size:1.08em}
 .stage.is-full .cx-count button svg,.stage.is-full .cx-form .cb-button svg{display:none}
 .stage.is-full .cx-hero{padding:0 2px 7px}
 .stage.is-full .cx-hero h2{margin:0 0 4px;font-size:1.39em}
 .stage.is-full .cx-hero p,.stage.is-full .cx-info{font-size:.92em;line-height:1.2}
 .stage.is-full .cx-info{margin-top:12px}
 .stage.is-full .cx-choices{gap:10px}
 .stage.is-full .cx-choice{
   display:flex;flex-direction:column;width:min(295px,31%);padding:7px 4px;gap:3px;
   min-height:0;text-align:center;border-radius:16px
 }
 .stage.is-full .cx-choice>svg{width:clamp(34px,calc(var(--game-h)*.13),71px);height:auto}
 .stage.is-full .cx-choice strong,.stage.is-full .cx-choice span{align-self:center;font-size:1em}
 .stage.is-full .cx-choice b{margin-top:3px;padding:7px 18px;font-size:.89em}
}
@media(orientation:landscape) and (max-height:360px){
 .stage.is-full .cx-play{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
 .stage.is-full .cx-choice span{display:none}
 .stage.is-full .cx-play .cb-sheet{padding:7px}
 .stage.is-full .cx-hero .cb-tag{display:none}
 .stage.is-full .cx-feedback{margin:3px 0}
 .stage.is-full .cx-count button{padding:4px}
 .stage.is-full .cx-bar strong,.stage.is-full .cx-count strong{font-size:.92em}
}
.clairplay .cx-form{margin-top:16px}
.clairplay .cx-layout+.cb-row{margin-top:15px}
`
export function mount(root,api){
  const en=api.lang==='en',t=(fr,us)=>en?us:fr,seed=api.seed>>>0
  const banks=en?US:Challenge.banks, ids=Object.keys(banks)
  const shared=seed?ids[seed%ids.length]:null
  const node=document.createElement('section')
  node.className='clairplay'
  node.lang=en?'en':'fr'
  root.replaceChildren(node)
  const $=s=>node.querySelector(s)
  const loaded=api.load()
  let round=loaded?.seed===seed && ids.includes(loaded.theme) && (!seed||loaded.theme===shared) &&
    Number.isFinite(loaded.end) && Number.isInteger(loaded.errors) && loaded.errors>=0 &&
    Array.isArray(loaded.found) && loaded.found.every(w=>banks[loaded.theme].words.includes(w))?loaded:null
  let timer=0,alive=true
  let layout=['QWERTY','AZERTY'].includes(loaded?.layout)?loaded.layout:en?'QWERTY':'AZERTY'
  const save=()=>api.save({...round,layout})
  const sound=key=>api.sound?.(key)
  const page=markup=>node.innerHTML='<style>'+styles+css+'</style>'+markup
  const left=()=>Math.max(0,Math.ceil((round.end-Date.now())/1000))
  const points=()=>Challenge.score(round.found,round.errors)
  const setTime=()=>{
    if(!alive||round?.paused||round?.done||!round)return
    if(!left())return finish()
    const time=$('.cx-count strong')
    if(!time)return
    time.textContent=clock(left())
    time.parentElement.classList.toggle('cx-hurry',left()<=15)
    $('.cb-track i').style.width=left()/1.2+'%'
  }
  function home(){
    const choices=(seed?[shared]:ids).map(k=>{
      const bank=banks[k]
      return '<button class="cx-choice cx-'+k+'" data-theme="'+k+'">'+art(k)+'<strong>'+bank.title+'</strong><span>'+bank.words.length+t(' mots',' words')+'</span><b>'+icon('play')+t('Jouer','Play')+'</b></button>'
    }).join('')
    page('<div class="cx-hero"><span class="cb-tag">'+icon('clock')+' 2 min</span><h2>'+
      (seed?t('Ton défi','Your challenge'):t('Choisis ton thème','Pick a theme'))+'</h2><p>'+
      t('Retrouve les mots de la liste cachée. Chaque mot rapporte 10 points plus le nombre de lettres.','Find words on the hidden list. Each word earns 10 points plus the number of letters.')+'</p></div>'+
      '<div class="cx-choices">'+choices+'</div><p class="cx-info">'+
      t('Un mot absent de la liste coûte 3 points. Les doublons sont ignorés.','A word outside the list costs 3 points. Duplicates are ignored.')+' '+
      (seed?t('En défi, le temps continue même si tu quittes la page.','The challenge clock runs even when you leave the page.'):t('Le chrono démarre dès que tu choisis un thème.','The timer starts as soon as you choose a theme.'))+'</p>')
  }
  function start(theme){
    if (!ids.includes(theme)||(seed&&theme!==shared))return
    round={theme,seed,end:Date.now()+120000,errors:0,found:[],done:false,paused:0}
    save()
    play()
  }
  function stop(){
    if(!round||seed||round.done||round.paused)return
    if(!left())return finish()
    round.paused=Math.max(1,round.end-Date.now())
    save();pauseScreen()
  }
  function pauseScreen(){
    clearInterval(timer)
    page('<div class="cb-sheet cb-center cx-result"><h2>'+t('En pause','Paused')+'</h2><p>'+banks[round.theme].title+' · '+clock(Math.ceil(round.paused/1000))+'</p>'+button('resume',t('Reprendre','Resume'),'play','cb-go')+'</div>')
  }
  function list(words,other=false){
    return words.map(w=>'<b'+(other?' class="cx-missing"':'')+'>'+w+'</b>').join('')
  }
  function update(){
    $('.cx-score span').textContent=round.found.length+' / '+banks[round.theme].words.length+t(' mots',' words')
    $('.cx-score strong').textContent=points()+' pts'
    $('.cx-list').innerHTML=list([...round.found].reverse())
  }
  function submit(){
    if(!round || round.done || round.paused)return
    if(!left())return finish()
    const input=$('.cx-form input')
    const word=Challenge.norm(input.value.trim())
    if(!word)return input.focus({preventScroll:true})
    const answer=en?englishMatch(round.theme,word):Challenge.match(round.theme,word)
    const feed=$('.cx-feedback')
    feed.classList.toggle('cx-miss',!answer)
    if(!answer){
      round.errors++
      feed.textContent=word+' · '+t('Absent de la liste. −3 pts','Not on the list. −3 pts')
      sound('tap')
    } else if (round.found.includes(answer)) {
      feed.textContent=answer+' · '+t('Déjà trouvé. Aucun point perdu.','Already found. No points lost.')
    } else {
      round.found.push(answer)
      feed.textContent=answer+' · +'+(10+Challenge.norm(answer).length)+' pts'
      sound('good')
    }
    input.value=''
    save()
    if(round.found.length===banks[round.theme].words.length)return finish()
    update()
    input.focus({preventScroll:true})
  }
  function result(){
    const bank=banks[round.theme],leftovers=bank.words.filter(w=>!round.found.includes(w))
    page('<div class="cb-sheet cx-result"><div class="cb-row"><h2>'+(leftovers.length?t('Temps écoulé','Time’s up'):t('Liste complète !','All words found!'))+'</h2>'+
      (!seed?button('home',t('Rejouer','Play again'),'replay','cb-go'):'')+'</div><p><strong>'+points()+' pts</strong> · '+bank.title+' · '+round.found.length+' / '+bank.words.length+t(' mots',' words')+'</p>'+
      (round.found.length?'<h3>'+t('Tes réponses','Your answers')+'</h3><div class="cx-list">'+list(round.found)+'</div>':'')+
      (leftovers.length?'<h3>'+t('À découvrir','Missed words')+'</h3><div class="cx-list">'+list(leftovers,true)+'</div>':'')+'</div>')
  }
  function finish(){
    if(!alive||!round||round.done)return
    round.done=true
    clearInterval(timer)
    save();result()
    sound('win')
    api.score(points())
  }
  function play(){
    if(!left())return finish()
    const bank=banks[round.theme]
    page('<div class="cb-screen cx-play"><div class="cb-sheet"><div class="cb-row"><div class="cx-bar">'+art(round.theme)+'<strong>'+bank.title+'</strong></div>'+
      '<div class="cx-count"><strong role="timer">'+clock(left())+'</strong>'+(!seed?button('pause','Pause','pause'):'')+'</div></div>'+
      '<div class="cx-score"><span></span><strong></strong></div><div class="cb-track"><i></i></div></div>'+
      '<form class="cx-form"><input aria-label="'+t('Ta réponse','Your answer')+'" maxlength="24" autocomplete="off" autocapitalize="off" spellcheck="false" autocorrect="off" inputmode="none" placeholder="'+t('Écris un mot','Type a word')+'"><button type="submit" class="cb-button cb-go">'+icon('check')+t('Valider','Submit')+'</button></form>'+
      '<p class="cx-feedback" aria-live="polite">'+t('Tape au clavier ou touche les lettres. Les accents sont facultatifs.','Type or tap letters to spell a word.')+'</p>'+
      '<div class="cx-layout">'+keyboard(layout,t('Effacer','Delete'))+'</div>'+
      '<div class="cb-row"><b>'+t('Mots trouvés','Words found')+'</b>'+button('layout',layout,'settings','cb-plain')+'</div>'+
      '<div class="cx-list"></div></div>')
    $('.cx-form').onsubmit=e=>{e.preventDefault();submit()}
    update();setTime()
    clearInterval(timer)
    timer=setInterval(setTime,200)
    $('.cx-form input').focus({preventScroll:true})
  }
  node.onclick=e=>{
    const b=e.target.closest('button')
    if(!b)return
    if(b.dataset.theme)return start(b.dataset.theme)
    if(b.dataset.act==='home'){round=null;save();return home()}
    if(!round||round.done)return
    if(b.dataset.act==='pause')return stop()
    if(b.dataset.act==='resume'){
      round.end=Date.now()+round.paused
      round.paused=0
      save();return play()
    }
    if(!left())return finish()
    const input=$('.cx-form input')
    if (b.dataset.act==='layout'){
      layout=layout==='AZERTY'?'QWERTY':'AZERTY'
      $('.cx-layout').innerHTML=keyboard(layout,t('Effacer','Delete'))
      b.innerHTML=icon('settings')+layout
      save()
    }
    if(b.dataset.key&&input.value.length<24) {input.value+=b.dataset.key;sound('tap')}
    if(b.dataset.act==='erase')input.value=input.value.slice(0,-1)
    if (b.type!=='submit')input.focus({preventScroll:true})
  }
  const hide=()=>{if(document.hidden)stop();else if(round)setTime()}
  document.addEventListener('visibilitychange',hide)
  window.addEventListener('pagehide',stop)
  if(!round)home()
  else if(round.done)result()
  else if(round.paused&&!seed)pauseScreen()
  else play()
  return ()=>{stop();alive=false;clearInterval(timer);window.removeEventListener('pagehide',stop);document.removeEventListener('visibilitychange',hide);node.remove()}
}
