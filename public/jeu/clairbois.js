import Engine from './clair/engine.js'
import Challenge from './clair/challenge.js'
import French from './clair/levels.js'
import {english} from './clair/english.js'
import {button,icon,keyboard,styles} from './clair/view.js'

const css=`
.clairplay .cb-tools{margin:0 auto 15px}
.clairplay .cb-tools .cb-button{padding:.61em .85em}
.clairplay .cb-board{
 padding:clamp(14px,2.4cqw,26px);
 background:repeating-linear-gradient(3deg,transparent 0 5px,#9c65200a 6px 7px),linear-gradient(141deg,#fffdf0,#fbf2da);
 box-shadow:inset 0 2px #fffdf9,0 3px #cab694,0 10px 16px -10px #684a1f61;
}
.clairplay .cb-score,.clairplay .cb-prompt .cb-warm{background-image:linear-gradient(#fff1a7,#ffcc65);box-shadow:inset 0 1px 1px #fff7ce,0 2px #d39939}
.clairplay .cb-tools .cb-button,.clairplay .cb-keys button:enabled{background-image:linear-gradient(155deg,#fff,#faf8f0);box-shadow:inset 0 2px white,0 2px #bcc5b8,0 4px 4px -2px #11362d2b}
.clairplay .cb-board-head{align-items:center;margin-bottom:12px}
.clairplay .cb-board-head h2{color:var(--ink);margin:0;letter-spacing:-.03em}
.clairplay .cb-score{min-width:5.2em;font-size:1.13em;font-weight:730;text-align:center;padding:9px 14px;color:#422403;background:#ffdd91;border-radius:22px;font-variant-numeric:tabular-nums}
.clairplay .cb-code{position:relative;display:flex;flex-wrap:wrap;justify-content:center;align-content:center;align-items:center;gap:14px 1.25em;margin:14px auto 18px;min-height:145px;container-type:inline-size;padding:6px;max-height:clamp(195px,36dvh,520px);overflow-y:auto;align-content:safe center;scroll-padding:8px;scrollbar-color:var(--accent) var(--tint)}
.clairplay .cb-code.cb-full{max-height:none}
.clairplay .cb-code:not(.cb-full){scroll-snap-type:y proximity}
.clairplay .cb-space{scroll-snap-align:start}
.clairplay .cb-switch{display:block;color:var(--accent);font-weight:650;min-height:38px;text-decoration:underline;text-underline-offset:3px;padding-inline:5px}
.clairplay .cb-word{display:flex;flex-wrap:wrap;align-items:center;gap:.22em;max-width:100%;justify-content:center}
.clairplay .cb-space{display:grid;grid-template-rows:1fr auto;align-content:center;align-items:center;justify-items:center;min-width:0;background:#fff;border:1px solid #c8caba;border-radius:.52em;box-shadow:0 3px 0 #d9dbcc;color:#243b33;width:var(--unit);height:calc(var(--unit) * 1.54);padding:.13em 0 .24em;line-height:1}
.clairplay .cb-space span{font-size:calc(var(--unit) * .68);font-weight:770;line-height:1}
.clairplay .cb-space span:empty{border-bottom:2px solid currentColor;width:58%;opacity:.49;height:67%}
.clairplay .cb-space b{font-size:clamp(.95rem,calc(var(--unit) * .4),1.22em);font-variant-numeric:tabular-nums;font-weight:610;line-height:1}
.clairplay .cb-space.cb-known{background:linear-gradient(145deg,#fff6d8,#ffdc90);border-color:#e4c28b;box-shadow:inset 0 2px #fff9d6,0 3px #c69248,0 5px 4px -1px #6b411931;color:#492610;text-shadow:0 1px #fff6cf}
.clairplay .cb-space.cb-same{background:var(--tint);box-shadow:0 0 0 2px var(--accent);border-color:transparent;color:var(--accent)}
.clairplay .cb-space.cb-picked{background:linear-gradient(157deg,#217c61,#084c41);border-color:var(--accent);color:white;box-shadow:inset 0 1px #95d1af82,0 3px 0 #143429,0 0 0 2px white,0 0 0 4px var(--accent)}
.clairplay .cb-space.cb-reveal{animation:cb-turn .26s ease-out}
@keyframes cb-turn{0%{transform:rotateX(75deg)}70%{transform:rotateX(-10deg)}}
.clairplay .cb-mark{font-size:calc(var(--unit)*.7);font-weight:700}
.clairplay .cb-under{margin:0 auto;color:var(--accent);font-weight:570}
.clairplay .cb-tally{display:flex;gap:13px;flex-wrap:wrap;align-items:center}
.clairplay .cb-tally strong{display:inline-flex;gap:6px;align-items:center;font-weight:680}
.clairplay .cb-prompt{margin:16px auto;width:min(760px,100%);display:flex;justify-content:space-between;align-items:center;gap:7px}
.clairplay .cb-prompt strong{font-size:1.18em;font-weight:700}
.clairplay .cb-prompt p{font-size:1em;font-weight:510;color:#43554f;margin:3px 0 0}
.clairplay .cb-prompt p.cb-oops{color:var(--warn)}
.clairplay .cb-prompt .cb-button{flex:none}
.clairplay .cb-answer{padding:20px 4px;text-align:center}
.clairplay .cb-answer blockquote{margin:12px auto;font:600 1.55em/1.26 Georgia,serif;color:var(--ink);max-width:34em}
.clairplay .cb-answer strong{font-size:1.25em;color:var(--accent)}
.clairplay .cb-answer details{max-width:48em;margin:15px auto 0}
.clairplay .cb-answer summary{font-weight:650;cursor:pointer}
.clairplay .cb-answer a{color:var(--accent);text-decoration:underline}
.clairplay .cb-answer details p{margin:10px auto}
.clairplay .cb-menu h3{margin:1em 0 .55em;font-size:1.1em}
.clairplay .cb-menu p{font-size:1.02em;line-height:1.5;margin:12px 0}
.clairplay .cb-filters{margin:20px 0 10px}
.clairplay .cb-browse{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:9px;margin:12px 0}
.clairplay .cb-browse button{flex-direction:column;justify-content:flex-start;align-items:start;gap:6px;text-align:left}
.clairplay .cb-browse button span{font-size:.92em;line-height:1.22;font-weight:480}
.clairplay .cb-browse button.cb-done{background:var(--tint);border-color:#94b19a;color:var(--accent)}
.clairplay .cb-pages{margin-top:15px}
.clairplay .cb-pages .cb-button{min-width:7em}
.clairplay .cb-setting{margin:20px 0 0}
.clairplay .cb-foot{margin:20px 0;text-align:center}
.clairplay .cb-tail{justify-content:center;gap:8px;margin:14px 0}
@media (hover:hover){.clairplay .cb-space:not(.cb-known):hover{outline:2px solid var(--accent);outline-offset:1px}}
@container clairbox (max-width:685px) {
 .clairplay .cb-tools{justify-content:center;gap:6px;margin-bottom:10px}
 .clairplay .cb-tools .cb-button{padding:.52em .64em;gap:5px}
 .clairplay .cb-prompt{gap:6px}
 .clairplay .cb-prompt strong{font-size:1.06em}
 .clairplay .cb-code{gap:11px .88em;margin:8px 0 11px;min-height:120px;max-height:clamp(180px,29dvh,330px)}
 .clairplay .cb-prompt .cb-button{flex-shrink:0;white-space:nowrap}
 .clairplay .cb-prompt p{font-size:1em}
 .clairplay .cb-tally{gap:8px}
 .clairplay .cb-score{font-size:1.02em;padding:8px 11px}
 .clairplay .cb-score + button{font-size:1em}
 .clairplay .cb-board-head>div:first-child{flex:1}
 .clairplay .cb-tag{font-size:1em}
 .clairplay .cb-pages .cb-button{min-width:0}
}
@container clairbox (max-width:510px) {
 .clairplay .cb-prompt{margin:10px auto}
 .clairplay .cb-board{padding:10px}
 .clairplay .cb-tools{display:grid;grid-template-columns:1fr 1fr}
 .clairplay .cb-tools .cb-button{padding-inline:.4em}
 .clairplay .cb-tools.cb-duel{display:flex;justify-content:end}
 .clairplay .cb-prompt .cb-button{padding-inline:.61em}
 .clairplay .cb-prompt .cb-button svg{display:none}
 .clairplay .cb-prompt p{line-height:1.22}
 .clairplay .cb-space{border-radius:7px}
 .clairplay .cb-browse{grid-template-columns:repeat(2,minmax(0,1fr))}
 .clairplay .cb-answer{padding-bottom:10px}
 .clairplay .cb-under{font-size:.95em}
}
@container clairbox (max-width:365px) {
 .clairplay .cb-tools .cb-button svg{display:none}
 .clairplay .cb-tools .cb-button{padding-inline:.2em}
 .clairplay .cb-pages{justify-content:center}
 .clairplay .cb-pages .cb-button{padding-inline:.5em}
}
/* Keep the letter keys on screen. Only the puzzle scrolls, unless expanded. */
.stage.is-full .clairplay:has(.cb-input:not([hidden])):not(:has(.cb-full)){
  display:grid;height:var(--game-h);grid-template-columns:minmax(0,1fr);
  grid-template-rows:auto minmax(138px,1fr) auto;align-content:normal
}
.stage.is-full .cb-board{display:flex;flex-direction:column;min-width:0}
.stage.is-full .cb-track{flex-shrink:0}
.stage.is-full .cb-code:not(.cb-full){flex:auto;min-height:0;max-height:none;scroll-snap-type:none;width:100%}
.stage.is-full .cb-under{margin:0;width:100%}
.stage.is-full .cb-input{align-self:center;min-width:0}
.stage.is-full .cb-tools{justify-content:center;gap:8px;margin:0 auto 10px;width:100%}
.stage.is-full .cb-switch{min-height:34px}
.stage.is-full .cb-board-head>div:first-child{flex:1}
.stage.is-full .cb-prompt{margin:12px auto}
.stage.is-full .cb-board-head h2{font-size:clamp(1.05em,4cqw,1.55em)}
@container clairbox (max-width:635px){
 .stage.is-full .cb-tools:not(.cb-duel){display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-bottom:7px}
 .stage.is-full .cb-tools .cb-button{display:flex;flex-direction:column;padding:4px 1px;gap:3px;letter-spacing:-.02em;min-height:47px;font-size:clamp(12.5px,3.54cqw,16px)}
 .stage.is-full .cb-tools .cb-button svg{display:block;width:18px;height:18px}
 .stage.is-full .cb-tools.cb-duel button{flex-direction:row;padding-inline:12px}
 .stage.is-full .cb-board-head{margin-bottom:7px}
 .stage.is-full .cb-tag,.stage.is-full .cb-under{font-size:clamp(13px,3.7cqw,16px);gap:4px}
 .stage.is-full .cb-score{padding:7px 8px;min-width:0}
 .stage.is-full .cb-tally{gap:7px}
 .stage.is-full .cb-prompt{margin:8px auto}
 .stage.is-full .cb-prompt p{font-size:max(14px,.9em)}
 .stage.is-full .cb-prompt strong{font-size:1em}
 .stage.is-full .cb-code{margin:8px auto}
}
@media(orientation:landscape) and (max-height:640px){
 .stage.is-full .clairplay:has(.cb-input:not([hidden])):not(:has(.cb-full)){
   grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto minmax(174px,1fr);
   column-gap:clamp(9px,1.8vw,22px)
 }
 .stage.is-full .cb-tools:not(.cb-duel){grid-column:span 2;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:6px;gap:6px}
 .stage.is-full .cb-tools .cb-button,.stage.is-full .cb-prompt .cb-button{min-height:38px;flex-direction:row;gap:5px;padding:4px 5px;font-size:14px}
 .stage.is-full .cb-tools.cb-duel{grid-column:span 2;justify-content:center;margin-bottom:6px}
 .stage.is-full .cb-board{padding:8px;border-radius:16px}
 .stage.is-full .cb-board-head{margin-bottom:5px}
 .stage.is-full .cb-board-head h2{font-size:1em}
 .stage.is-full .cb-track{height:5px}
 .stage.is-full .cb-code{margin:6px auto;gap:10px .72em}
 .stage.is-full .cb-under,.stage.is-full .cb-tag{font-size:13px;gap:4px}
 .stage.is-full .cb-tally{gap:6px}
 .stage.is-full .cb-score{padding:6px 8px;font-size:14px}
 .stage.is-full .cb-prompt{margin:0 auto 7px;line-height:1.13}
 .stage.is-full .cb-prompt strong{font-size:clamp(14px,1.9vw,18px)}
 .stage.is-full .cb-prompt p{font-size:14px;line-height:1.15}
 .stage.is-full .cb-prompt .cb-button svg{display:none}
 .stage.is-full .cb-switch{min-height:32px}
}
@media(orientation:landscape) and (max-height:360px){
 .stage.is-full .cb-prompt p:not(.cb-oops){display:none}
 .stage.is-full .cb-prompt{margin-bottom:4px}
 .stage.is-full .cb-tally{gap:3px}
 .stage.is-full .cb-under,.stage.is-full .cb-tag{font-size:12px}
}
`

export function mount(root,api){
  const en=api.lang==='en',t=(fr,us)=>en?us:fr,levels=en?english:French, seed=api.seed>>>0
  const wrapper=document.createElement('section')
  root.replaceChildren(wrapper)
  wrapper.lang=en?'en':'fr'
  const $=s=>wrapper.querySelector(s)
  const saved=api.load()
  const valid=saved?.v===1&&saved.seed===seed
  const state=valid?saved:{v:1,seed,index:0,layout:en?'QWERTY':'AZERTY',difficulty:'normal',done:{},sessions:{},cycle:[],stars:[],theme:'all',palette:'green',zoom:false}
  const modes={easy:t('Douce','Easy'),normal:t('Équilibrée','Normal'),hard:t('Corsée','Hard')}
  const shades={green:t('Clairière','Woodland'),sea:t('Océan','Ocean'),berry:t('Cerise','Cherry')}
  if(seed||!Object.hasOwn(modes,state.difficulty))state.difficulty='normal'
  if(!Object.hasOwn(shades,state.palette))state.palette='green'
  if(!['AZERTY','QWERTY'].includes(state.layout))state.layout=en?'QWERTY':'AZERTY'
  if(!Array.isArray(state.cycle))state.cycle=[]
  if(!Array.isArray(state.stars))state.stars=[]
  state.done=state.done||{}
  state.sessions=state.sessions||{}
  const indexes=levels.map((_,i)=>i),categories=[...new Set(levels.map(v=>v[0]))]
  const themes={all:t('Tous les thèmes','All themes'), ...(!en?{discover:t('Culture et sourires','Culture and smiles')}:{}),...categories}
  if(!Object.hasOwn(themes,state.theme))state.theme='all'
  const filters={any:t('Toutes les phrases','All puzzles'),new:t('À résoudre','Unsolved'),solved:t('Résolues','Solved'),stars:t('Favoris','Favorites')}
  const draw=()=>crypto.getRandomValues(new Uint32Array(1))[0]
  let section='play',filter='any',pageNum=0,g,puzzle,known,selection,viewKey
  const save=()=>api.save(state)
  const points=()=>Challenge.cryptogram(state.difficulty,g.errors,g.hints)
  const solved=()=>known.size===puzzle.chars.length
  const chosen=()=>puzzle.plain[selection]
  const sound=s=>api.sound?.(s)
  const sizeObserver=new ResizeObserver(()=>adjustBoard())
  function page(content){
    sizeObserver.disconnect()
    wrapper.className='clairplay cb-'+state.palette+(state.zoom?' cb-zoom':'')
    wrapper.innerHTML='<style>'+styles+css+'</style>'+content
  }
  function focusFirst(){
    const focus=$('h2')
    if(focus){focus.tabIndex=-1;focus.focus({preventScroll:true})}
    if(wrapper.getBoundingClientRect().top<-10) wrapper.scrollIntoView({block:'start'})
  }
  function nextCell(from=-1,d=1){
    const text=puzzle.plain
    for(let i=1;i<=text.length;i++){
      const n=(from+d*i+text.length)%text.length,c=text[n]
      if(puzzle.chars.includes(c)&&!known.has(c))return n
    }
    return -1
  }
  function remember(){
    g.chosen=selection
    g.known=[...known]
    if(solved()){
      state.done[state.index]=Math.max(points(),state.done[state.index]||0)
    }
    state.sessions[viewKey]=g
    save()
  }
  function begin(i,day=false,reset=false,init=false){
    section='play'
    const daySeed=Engine.daySeed(Engine.dayKey())
    state.daily=day&&!seed
    state.index=seed?seed%levels.length:day?daySeed%levels.length:indexes.includes(i)?i:0
    if(!state.cycle.includes(state.index))state.cycle.push(state.index)
    viewKey=(day?'daily':'grid'+state.index)+':'+state.difficulty
    const old=state.sessions[viewKey]
    const keep=!reset&&Number.isInteger(old?.key)&&(!day||old.key===daySeed)&&(!seed||old.key===seed)
    g=keep?old:{key:seed||(day?daySeed:draw()),known:[],errors:0,hints:0,miss:{}}
    puzzle=Engine.puzzle(levels[state.index][1],g.key,state.difficulty)
    known=Engine.restore(puzzle,g)
    selection=Number.isInteger(g.chosen)&&puzzle.chars.includes(puzzle.plain[g.chosen])&&!known.has(puzzle.plain[g.chosen])?g.chosen:nextCell()
    remember()
    renderPlay()
    if(!init)focusFirst()
  }
  function renderPlay(){
    section='play'
    const scope=seed?t('Défi','Challenge'):state.daily?t('Phrase du jour','Daily puzzle'):t('Grille ','Puzzle ')+(state.index+1)+' / '+levels.length
    const tools=(!seed?
      button('library',t('Collection','Collection'),'book')+
      button('daily',t('Aujourd’hui','Daily puzzle'),'calendar')+
      button('random',t('Au hasard','Shuffle'),'shuffle'):'')+button('settings',t('Réglages','Settings'),'settings')
    page('<div class="cb-row cb-tools'+(seed?' cb-duel':'')+'">'+tools+'</div>'+
      '<div class="cb-sheet cb-board"><div class="cb-row cb-board-head"><div><div class="cb-tag">'+scope+' · '+modes[state.difficulty]+'</div><h2>'+levels[state.index][0]+'</h2></div><div class="cb-score"></div></div>'+
      '<div class="cb-track"><i></i></div><div class="cb-code"></div><div class="cb-row cb-under"></div></div>'+
      '<div class="cb-input"><div class="cb-prompt"><div aria-live="polite"><strong></strong><p></p></div>'+button('hint',t('Indice −20','Hint −20'),'hint','cb-warm')+'</div>'+
      keyboard(state.layout)+'</div><div class="cb-answer" hidden></div>')
    const stage=$('.cb-code')
    sizeObserver.observe(stage)
    let index=0
    const long=puzzle.plain.length>60&&!state.zoom
    for (const word of puzzle.plain.split(' ')){
      const span=document.createElement('span')
      span.className='cb-word'
      const width=long?'2.14em':state.zoom?'2.75em':'clamp(1.95em,9.25cqw,2.75em)'
      const min=state.zoom?'1.82em':'1.65rem'
      span.style.setProperty('--unit','clamp('+min+',min('+width+',calc((100cqw - '+((word.length-1)*.22).toFixed(2)+'em) / '+Math.max(word.length,1)+')),'+width+')')
      for(const c of word) {
        const letter=puzzle.chars.includes(c)
        const tile=document.createElement(letter?'button':'span')
        if(letter){
          tile.type='button'
          tile.className='cb-space'
          tile.dataset.index=index
          tile.innerHTML='<span></span><b>'+puzzle.code[c]+'</b>'
        } else {
          tile.textContent=c;tile.className='cb-mark'
        }
        index++;span.appendChild(tile)
      }
      index++;stage.appendChild(span)
    }
    refresh()
  }
  function adjustBoard(){
    const stage=$('.cb-code'),active=$('.cb-picked'),under=$('.cb-under')
    if(!stage||!under)return
    const expanded=stage.classList.contains('cb-full')
    const needed=expanded||stage.scrollHeight>stage.clientHeight+1
    let expand=$('.cb-switch')
    if(needed){
      if(!expand){
        expand=document.createElement('button')
        expand.type='button';expand.className='cb-switch';expand.dataset.act='expand'
        under.firstChild.after(expand)
      }
      expand.textContent=expanded?t('Réduire','Collapse'):t('Tout voir','Show all')
    }else expand?.remove()
    // Keep the selected cell in view after rotation or a fullscreen change.
    if(active && !expanded){
      const area=stage.getBoundingClientRect(),at=active.getBoundingClientRect()
      if(at.top<area.top+5 || at.bottom>area.bottom-5)stage.scrollTop+=at.top-area.top-(area.height-at.height)/2
    }
  }
  function refresh(message='',error=false,just=''){
    const c=chosen()
    wrapper.querySelectorAll('.cb-space').forEach(tile=>{
      const pos=Number(tile.dataset.index),letter=puzzle.plain[pos],show=known.has(letter)
      tile.className='cb-space'+(show?' cb-known':pos===selection?' cb-picked':letter===c?' cb-same':'')+(just===letter?' cb-reveal':'')
      tile.firstChild.textContent=show?letter:''
      tile.setAttribute('aria-label',t('Nombre ','Number ')+puzzle.code[letter]+' · '+(show?letter:t('Lettre inconnue','Unknown letter')))
      tile.setAttribute('aria-pressed',String(pos===selection))
      tile.tabIndex=pos===selection?0:-1
    })
    $('.cb-score').textContent=points()+' pts'
    $('.cb-track i').style.width=(known.size/puzzle.chars.length)*100+'%'
    $('.cb-under').innerHTML='<span>'+known.size+' / '+puzzle.chars.length+t(' lettres',' letters')+'</span><div class="cb-tally"><strong>'+t('Erreurs','Mistakes')+' · '+g.errors+'</strong><strong>'+t('Indices','Hints')+' · '+g.hints+'</strong></div>'
    adjustBoard()
    if(solved())return celebrate()
    wrapper.querySelectorAll('[data-key]').forEach(key=>{
      const letter=key.dataset.key,wrong=g.miss[c]?.includes(letter)
      key.disabled=known.has(letter)||!!wrong
      key.classList.toggle('cb-wrong',!!wrong)
      key.setAttribute('aria-label',letter+(wrong?t(' déjà essayée',' already tried'):known.has(letter)?t(' déjà placée',' already used'):''))
    })
    $('.cb-prompt strong').textContent=t('Quelle lettre pour le ','Which letter is number ')+puzzle.code[c]+t(' ?','?')
    $('.cb-prompt p').textContent=message||t('Même nombre, même lettre. Choisis une case puis une lettre.','Same number, same letter. Select a tile, then a letter.')
    $('.cb-prompt p').classList.toggle('cb-oops',error)
  }
  function enter(letter,hint=false) {
    if(section!=='play'||solved())return
    const c=chosen(),from=selection,key=[...wrapper.querySelectorAll('[data-key]')].find(k=>k===document.activeElement)
    if(!hint&&(known.has(letter)||g.miss[c]?.includes(letter))){
      return refresh(t('Cette lettre a déjà été essayée.','You have already tried this letter.'))
    }
    if(hint)g.hints++
    if(Engine.guess(puzzle,known,c,letter)==='wrong'){
      g.errors++
      g.miss[c]=[...(g.miss[c]||[]),letter]
      sound('tap')
      refresh(letter+t(' ne convient pas. −8 points',' is not a match. −8 points'),true)
    }else{
      selection=nextCell(from)
      refresh((hint?t('Indice','Hint'):t('Bien joué !','Well done!'))+' · '+puzzle.code[c]+' = '+c,false,c)
      sound(solved()?'win':'good')
    }
    remember()
    if(solved()){
      $('.cb-answer strong')?.focus({preventScroll:true})
      $('.cb-answer').scrollIntoView({block:'nearest'})
      api.score(points())
    } else if (key) $('[data-index="'+selection+'"]')?.focus({preventScroll:true})
  }
  function celebrate(){
    const [,text,meta]=levels[state.index],a=$('.cb-answer')
    $('.cb-input').hidden=true
    a.hidden=false
    const sub=!g.errors&&!g.hints?t('Sans faute et sans indice !','Perfect, without hints!'):t('Phrase déchiffrée !','Puzzle solved!')
    const favorite=state.stars.includes(state.index)
    a.innerHTML='<strong tabindex="-1">'+sub+' · '+points()+' pts</strong><blockquote></blockquote><div class="cb-credit"></div>'+
      (meta?.detail?'<details><summary>'+t(meta.kind==='devinette'?'Voir la réponse':'En savoir plus','Show the answer')+'</summary><p></p></details>':'')+
      (seed?'':'<div class="cb-group cb-tail">'+button('next',t('Grille suivante','Next puzzle'),'play','cb-go')+button('star',favorite?t('Enregistrée','Saved'):t('Garder','Save'),'heart',favorite?'cb-warm':'')+button('replay',t('Nouveau code','New code'),'replay','cb-plain')+'</div>')
    $('blockquote').textContent=text
    $('.cb-credit').textContent=[meta?.credit,meta?.date].filter(Boolean).join(' · ')
    if(meta?.detail){
      $('details p').textContent=meta.detail
      if(meta.url?.startsWith('https://')){
        const link=document.createElement('a')
        link.href=meta.url;link.rel='noopener noreferrer';link.target='_blank';link.textContent=t('Source','Source')
        $('details').appendChild(link)
      }
    }
  }
  function pool(){
    return indexes.filter(i=>state.theme==='all'||(state.theme==='discover'?levels[i][2]&&levels[i][2].recommended!==false:levels[i][0]===state.theme))
  }
  function surprise(){
    const choices=pool()
    let index=Engine.chooseUnseen(choices,state.cycle,state.index)
    if(index===null){
      state.cycle=state.cycle.filter(i=>!choices.includes(i))
      index=Engine.chooseUnseen(choices,state.cycle,state.index)
    }
    if(index!==null)begin(index,false,true)
  }
  function select(key,names,current,title){
    return '<select aria-label="'+title+'" data-select="'+key+'">'+Object.entries(names).map(([v,label])=>'<option value="'+v+'"'+(v===current?' selected':'')+'>'+label+'</option>').join('')+'</select>'
  }
  function menu(title,body,opening) {
    page('<div class="cb-sheet cb-screen cb-menu"><div class="cb-row"><h2>'+title+'</h2>'+button('resume',t('Retour au jeu','Back to game'),'close')+'</div>'+body+'</div>')
    if(opening)focusFirst()
  }
  function library(opening=false) {
    section='library'
    const list=pool().filter(i=>filter==='any'||filter==='new'&&!state.done[i]||filter==='solved'&&state.done[i]||filter==='stars'&&state.stars.includes(i))
    const maxPage=Math.max(0,Math.ceil(list.length/16)-1)
    pageNum=Math.max(0,Math.min(maxPage,pageNum))
    const cards=list.slice(pageNum*16,(pageNum+1)*16).map(i=>{
      const score=state.done[i]
      return '<button class="cb-button'+(score?' cb-done':'')+'" data-grid="'+i+'"><strong>'+(i+1)+(score?' '+icon('check'):'')+(state.stars.includes(i)?' ♥':'')+'</strong><span>'+levels[i][0]+(score?' · '+Number(score)+' pts':'')+'</span></button>'
    }).join('')
    menu(t('Collection','Collection'),'<p>'+Object.keys(state.done).length+' / '+levels.length+t(' énigmes résolues.',' puzzles solved.')+'</p>'+
      '<div class="cb-group cb-filters">'+select('theme',themes,state.theme,t('Thème','Theme'))+select('filter',filters,filter,t('Filtrer','Filter'))+(list.length&&filter==='any'?button('random',t('Au hasard','Shuffle'),'shuffle','cb-go'):'')+'</div>'+
      (cards?'<div class="cb-browse">'+cards+'</div>':'<p>'+t('Aucune phrase dans cette sélection.','There are no puzzles in this selection.')+'</p>')+
      (maxPage?'<div class="cb-row cb-pages">'+button('prevpage',t('Précédente','Previous'))+'<strong>'+(pageNum+1)+' / '+(maxPage+1)+'</strong>'+button('nextpage',t('Suivante','Next'))+'</div>':''),opening)
    if(maxPage){$('[data-act="prevpage"]').disabled=!pageNum;$('[data-act="nextpage"]').disabled=pageNum===maxPage}
  }
  function settings(opening=false){
    section='settings'
    const field=(title,key,options)=>'<h3>'+title+'</h3><div class="cb-group">'+Object.entries(options).map(([v,label])=>'<button class="cb-button" data-setting="'+key+'" data-val="'+v+'" aria-pressed="'+(String(state[key])===v)+'">'+label+'</button>').join('')+'</div>'
    menu(t('Réglages','Settings'),
      (seed?'':field(t('Difficulté','Difficulty'),'difficulty',modes)+'<p>'+t('Le niveau s’applique à la grille actuelle. Chaque difficulté garde sa propre sauvegarde.','This changes the current puzzle. Each difficulty keeps its own progress.')+'</p>')+
      field(t('Clavier','Keyboard'),'layout',{AZERTY:'AZERTY',QWERTY:'QWERTY'})+
      field(t('Taille des lettres','Text size'),'zoom',{false:t('Standard','Standard'),true:t('Grandes lettres','Large letters')})+
      field(t('Couleurs','Colors'),'palette',shades)+
      '<div class="cb-group cb-setting">'+button('resume',t('Reprendre','Resume'),'play','cb-go')+(!seed?button('restart',t('Recommencer','Restart'),'replay'):'')+'</div>',opening)
  }
  wrapper.onchange=e=>{
    const f=e.target.dataset.select
    if(f==='theme'){state.theme=e.target.value;save()}
    if(f==='filter')filter=e.target.value
    if(!f)return
    pageNum=0
    library()
    $('[data-select="'+f+'"]').focus({preventScroll:true})
  }
  wrapper.onclick=e=>{
    const b=e.target.closest('button')
    if(!b||b.disabled)return
    const {index,key,grid,act,setting,val}=b.dataset
    if(index!==undefined && !solved()){
      const c=puzzle.plain[+index]
      if(known.has(c))return refresh(puzzle.code[c]+' = '+c)
      selection=+index
      refresh()
      remember()
      return
    }
    if(key)return enter(key)
    if(act==='expand'){
      $('.cb-code').classList.toggle('cb-full')
      refresh()
      if($('.cb-code').classList.contains('cb-full'))$('.cb-code').scrollIntoView({block:'start'})
      return
    }
    if(act==='hint')return enter(chosen(),true)
    if(setting){
      state[setting]=setting==='zoom'?val==='true':val
      if(setting==='difficulty')begin(state.index,state.daily,false,true)
      save()
      settings()
      $('[data-setting="'+setting+'"][data-val="'+val+'"]').focus({preventScroll:true})
      return
    }
    if(act==='settings')return settings(true)
    if(act==='resume'){renderPlay();return focusFirst()}
    if(seed)return
    if(grid!==undefined)return begin(+grid)
    if(act==='restart'){
      section='restart'
      return menu(t('Recommencer ?','Restart?'),'<p>'+t('Tu perdras les lettres trouvées sur cette grille. Tes records resteront dans la collection.','You will lose the letters found on this puzzle. Your records stay in your collection.')+'</p>'+button('replay',t('Recommencer','Restart'),'replay','cb-go'),true)
    }
    if(act==='daily')return begin(0,true)
    if(act==='random')return surprise()
    if(act==='next'){
      const choices=pool(),pos=choices.indexOf(state.index)
      let next=choices[(pos+1)%choices.length]
      if(next===undefined)next=(state.index+1)%levels.length
      return begin(next,false,!!state.done[next])
    }
    if(act==='star') {
      const i=state.index
      state.stars=state.stars.includes(i)?state.stars.filter(v=>v!==i):[...state.stars,i]
      save();celebrate();$('[data-act="star"]').focus({preventScroll:true})
      return
    }
    if(act==='replay')return begin(state.index,state.daily&&section==='restart',true)
    if(act==='library'){pageNum=0;filter='any';return library(true)}
    if(act==='prevpage'||act==='nextpage'){
      pageNum+=act==='prevpage'?-1:1
      library(true)
    }
  }
  function handleKey(e){
    if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented||!wrapper.isConnected||e.repeat||
      document.querySelector('dialog[open],[aria-modal="true"]:not([hidden])')||
      e.target?.matches('input,textarea,select,[contenteditable="true"]'))return
    if(section!=='play'){
      if(e.key==='Escape'){e.preventDefault();renderPlay();focusFirst()}
      return
    }
    if(solved())return
    if(['ArrowRight','ArrowLeft'].includes(e.key)) {
      e.preventDefault()
      selection=nextCell(selection,e.key==='ArrowLeft'?-1:1)
      refresh();remember()
      $('[data-index="'+selection+'"]').focus()
    }else if(e.key.length===1 && /^[A-Z]$/.test(Engine.normalize(e.key))){
      e.preventDefault();enter(Engine.normalize(e.key))
    }
  }
  document.addEventListener('keydown',handleKey)
  begin(state.index,state.daily,false,true)
  return ()=>{sizeObserver.disconnect();document.removeEventListener('keydown',handleKey);wrapper.remove()}
}
