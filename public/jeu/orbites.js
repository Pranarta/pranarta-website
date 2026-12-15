import {puzzle,move,won,solve} from './orbites-math.js?v=200'
import {scene} from './orbites-scene.js?v=200'

const layout=`
.orbit{height:var(--game-h,clamp(366px,calc(100dvh - 156px),800px));position:relative;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr) auto;overflow:clip;border-radius:20px;isolation:isolate;color:#f5fbff;background:radial-gradient(ellipse at 42% 60%,#203d66,transparent 58%),radial-gradient(ellipse at 100% 10%,#42257380,transparent 60%),#071027;container:orbit / size;user-select:none;touch-action:manipulation;font-variant-numeric:tabular-nums}
.is-full .orbit{border-radius:0;height:100%}
.playarea:has(.matchline) .stage:not(.is-full) .orbit{height:clamp(312px,calc(100dvh - 211px),790px)}
.orbit:before,.orbit:after{content:'';position:absolute;inset:0;pointer-events:none;z-index:-1}
.orbit:before{background-image:radial-gradient(circle,#fff6 .65px,transparent 1.4px),radial-gradient(circle,#9cd8ff55 .8px,transparent 1.5px),radial-gradient(circle,#13eaef33 1.1px,transparent 2.2px);background-size:139px 101px,101px 89px,197px 177px;background-position:4px 12px,21px 16px,13px 10px}
.orbit:after{inset:43% -40% -63%;transform:rotate(-8deg);border-radius:50%;box-shadow:0 -1px 0 #83d2ff33,0 -8px 40px #389ee719,0 -30px 0 -29px #84a1ff33;background:linear-gradient(180deg,#7bd6fc09,#01102983 52%)}
.o-top,.o-tools{display:flex;align-items:center;justify-content:center;gap:12px;padding:18px}
.o-top{justify-content:space-between;font-size:1rem;font-weight:550;letter-spacing:-.012em}
.o-top span{display:flex;align-items:baseline;gap:6px;color:#c1d3e6}
.o-top span:first-of-type{margin-left:auto}
.o-top b{font-size:1.28em;color:#e3efff;font-weight:670}
.o-top span:last-child b{color:#59ffdb}
.orbit select,.o-tools button,.o-finish button{font-weight:600;background:#162944e6;color:#edfaff;border-radius:30px;border:1px solid #d6f9ff40;min-height:44px;padding:8px 17px;font-size:.95rem;display:inline-flex;align-items:center;justify-content:center;gap:7px;box-shadow:inset 0 1px 0 #ffffff17,0 6px 12px #080f201f}
.orbit select{cursor:pointer;color-scheme:dark;max-width:48%}
.orbit select option{background:#152640}
.o-tools button svg{width:1.23em;flex:none}
.o-tools button[aria-pressed=true],.o-tools button:not(:disabled):hover,.o-finish button:hover{background:#23445d;border-color:#94f3e8}
.o-tools button:first-child{color:#a7fff5}
.o-tools button:disabled{opacity:.48}
.o-status{margin:0 auto;text-align:center;padding:3px 12px;font-size:clamp(1rem,2cqw,1.4rem);line-height:1.18;font-weight:520;text-wrap:balance;min-height:2.6em;display:grid;align-content:center;color:#e1f3ff}
.o-status[data-guide]{color:#ffdc81}
.o-board{position:relative;isolation:isolate;min-height:0}
.o-board canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.o-peg{position:absolute;display:block;border-radius:20px;transition:background .12s,box-shadow .12s;touch-action:manipulation}
button.o-peg:active{scale:1}
.o-peg:focus-visible{outline-offset:-1px}
.o-peg:before{content:'';position:absolute;top:var(--base);height:calc(var(--r)*.88);left:50%;width:calc(2.15*var(--r));transform:translate(-50%,-24%);border-radius:50%;box-shadow:0 .45em 1em #020819b0;z-index:-1;pointer-events:none}
.o-peg span{position:absolute;top:calc(var(--base) + var(--r)*.7);transform:translateX(-50%);left:50%;width:1.84em;height:1.84em;display:grid;place-items:center;font-size:clamp(12px,calc(var(--r)*.39),20px);font-weight:660;border-radius:50%;border:1px solid #ffffff36;color:#d0def3;background:#06102c80}
.o-peg[data-ready] span,.o-peg[data-complete] span{border-color:#57e4ce;color:#74fff4;background:#0b4948b8}
.o-peg[data-complete]:before{box-shadow:0 6px 28px #64ffe467}
.o-peg[data-hint] span,.o-peg[aria-pressed=true] span{background:#ffdf88;color:#242342;border-color:transparent;box-shadow:0 0 24px #ffd08755}
.o-peg[data-hint],.o-peg[aria-pressed=true]{background:linear-gradient(0deg,#ffdf841a,transparent 88%)}
.o-peg i{position:absolute;left:50%;transform:translate(-50%,-50%);font-style:normal;font-weight:850;font-size:clamp(10px,calc(var(--r)*.36),22px);line-height:1;pointer-events:none;text-shadow:0 0 3px #ffffff90;color:#07132b}
@media(hover:hover){.o-peg:hover{background:#b4d7ff0c}}
.o-finish:not([hidden]){position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:10px;text-align:center;background:#030d23b5;backdrop-filter:blur(6px)}
.o-finish h2{color:#8effea;font-size:clamp(24px,6cqw,56px)}
.o-finish strong{font-size:clamp(24px,4cqw,50px)}
.o-finish p{color:#d2e8ff}
.o-finish button{background:#68fae2;color:#04183b;padding:12px 23px;margin-top:8px}
.o-finish button:hover{color:white}
.o-finish [hidden]{display:none}
.o-finish button[data-act=share]{background:#102844;color:#b9ffef;margin-top:0}
.o-finish button[data-act=share]:hover{border-color:#6bf7cd}
@media(prefers-reduced-motion:no-preference){
 .o-finish:not([hidden])>*{animation:o-float .42s cubic-bezier(.16,.91,.29,1.13) both}
 .o-finish strong{animation-delay:90ms}
 @keyframes o-float{from{opacity:0;transform:translateY(12px) scale(.93)}}
}
@media(max-width:690px){.orbit{height:clamp(396px,calc(100dvh - 118px),800px);border-radius:14px}}
@media(max-height:500px) and (orientation:landscape){.orbit{height:calc(100dvh - 55px)}}
@container orbit (width < 700px) or (height < 495px){
 .o-top,.o-tools{gap:6px;padding:9px}
 .o-top{font-size:.84rem}.o-top span{gap:4px}
 .o-top b{font-size:1.1em}
 .orbit select,.o-tools button{padding:7px 10px;font-size:.83rem;gap:4px}
 .o-tools button{flex-direction:column;min-width:45px;padding:7px}
 .o-tools button svg{width:20px}
 .o-tools button span{font-size:clamp(11px,3.2cqw,14px)}
 .o-status{font-size:min(1rem,4.7cqw)}
}
@container orbit (width < 420px){
 .o-top{font-size:clamp(12px,3.6cqw,16px)}
 .orbit select{font-size:clamp(13px,3.7cqw,16px);padding-inline:6px}
 .o-tools{gap:4px;padding:8px 4px;justify-content:space-evenly}
 .o-tools button{border-radius:13px;border:none;padding:9px 4px;min-width:16%}
}
@container orbit (height < 365px) and (width >= 520px){
 .o-top,.o-tools{padding:3px 8px;gap:6px}
 .o-tools button,.orbit select{min-height:36px;font-size:14px;padding:5px 10px;flex-direction:row}
 .o-tools button span{font-size:13px}
 .o-status{min-height:0;font-size:14px;padding:1px}
 .o-finish:not([hidden]){gap:4px}
}
@container orbit (height < 405px) and (width < 520px){
 .o-top,.o-tools{padding:4px}
 .o-tools button,.orbit select{min-height:37px;padding:4px}
 .o-tools button{border-radius:11px;gap:3px}
 .o-tools button svg{width:16px}
 .o-status{font-size:13px;padding:0 6px}
 .o-finish:not([hidden]){gap:4px}
}
`
const icons={
 undo:'M9 5 3 11l6 6M4 11h11a6 6 0 1 1 0 12h-2',
 hint:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4',
 retry:'M4 9a9 9 0 1 1 0 7M4 3v6h6',
 next:'M5 5l7 7-7 7M13 5l7 7-7 7',
 marks:'M12 2 2 12l10 10 10-10ZM9 12h6m-3-3v6'
}
export function mount(root,api){
 const t=(fr,en)=>api.lang==='fr'?fr:en, duel=!!api.seed, $=s=>root.querySelector(s)
 const labels={3:t('Facile','Easy'),4:t('Normal','Normal'),5:t('Difficile','Hard'),6:t('Expert','Expert'),day:t('Du jour','Daily'),duel:t('Défi','Challenge')}
 const names=t(['rouge','turquoise','or','violet','vert','bleu'],['red','turquoise','gold','purple','green','blue'])
 const glyphs=['●','◆','▲','✦','■','✚']
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const button=(key,label)=>`<button data-act="${key}" aria-label="${label}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg><span>${label}</span></button>`
 root.innerHTML=`<style>${layout}</style><section class="orbit"><div class="o-top">
 <select aria-label="${t('Difficulté','Difficulty')}" ${duel?'disabled':''}>${(duel?['duel']:['3','4','5','6','day']).map(k=>`<option value="${k}">${labels[k]} · ${+k||4}</option>`).join('')}</select>
 <span><b class="o-count"></b>${t('coups','moves')}</span><span><b class="o-points"></b>pts</span></div>
 <div role="status" class="o-status"></div><div class="o-board"></div>
 <div class="o-tools">${button('undo',t('Annuler','Undo'))}${button('hint',t('Indice','Hint'))}${button('marks',t('Symboles','Symbols'))}${button('retry',t('Rejouer','Restart'))}${duel?'':button('next',t('Autre','New'))}</div>
 <div class="o-finish" hidden><h2>${t('En harmonie !','In harmony!')}</h2><strong></strong><p></p><button data-act="continue"></button><button data-act="share" hidden>${t('Défier avec ce score','Share my score')}</button></div></section>`
 const host=$('.o-board'),mode=$('.orbit select'),status=$('.o-status'),finish=$('.o-finish')
 const stage=scene(host),saved=api.load()
 const state=saved?.v===1?saved:{v:1,key:'3',marks:false,runs:{}}
 const today=()=>+new Date().toISOString().slice(0,10).replaceAll('-','')
 let run,board,buttons=[],chosen=-1,guide=-1,flight=null,frame,geometry,liftingAt=0
 const completed=col=>col.length===4&&col.every(c=>c===col[0])
 const points=()=>Math.max(100,(board.length-2)*1000-run.count*10-run.hints*80)
 const persist=()=>api.save(state)
 const intro=()=>matchMedia('(pointer:fine)').matches?t('Choisis deux tours avec la souris ou les chiffres. Une couleur par tour.','Click or use number keys to pick two towers. One color per tower.'):t('Touche deux tours pour déplacer un anneau. Une couleur par tour.','Tap two towers to move a ring. One color per tower.')
 function redraw(){
  if(!geometry)return
  const {w,h,r,centers}=geometry
  const progress=reduce.matches?1:Math.min(1,(performance.now()-liftingAt)/155)
  if(chosen>=0&&progress<1)frame=requestAnimationFrame(redraw)
  const columns=centers.map(([x,y],j)=>{
   const rings=j===flight?.to?board[j].slice(0,-1):board[j]
   const lift=j===chosen?4.7-(5.7-rings.length)*Math.pow(1-progress,3):0
   if(state.marks&&j===chosen)buttons[j].querySelector('i:last-child').style.top='calc(var(--base) + var(--r) * '+(.12-.516*lift).toFixed(3)+')'
   return {x,y,rings,lift,rim:j===guide||j===chosen?'guide':completed(rings)||move(board,chosen,j)?'edge':'rim'}
  })
  let flying
  if(flight){
   const {from,to,started}=flight,a=centers[from],b=centers[to],time=Math.min(1,(performance.now()-started)/290)
   const z=time*time*(3-2*time),level=board[to].length-1
   const high=Math.min(a[1],b[1])-2.91*r
   const start=a[1]-r*(.27+.516*4.7),end=b[1]-r*(.27+.516*level)
   const y=(1-z)*start+z*end-4*z*(1-z)*((start+end)/2-high)
   flying={x:a[0]+(b[0]-a[0])*z,y:Math.max(.55*r,y),color:board[to].at(-1)}
   if(time<1)frame=requestAnimationFrame(redraw)
   else {flight=null;sync();return}
  }
  stage.render(w,h,r,columns,flying)
 }
 function resize(){
  cancelAnimationFrame(frame)
  const w=host.clientWidth,h=host.clientHeight,n=board.length
  if(!w||!h)return
  const rows=w/h<n*.425?2:1,across=Math.ceil(n/rows)
  const r=Math.max(1,Math.min(w/(across*2.52+.25),(h-10)/(rows*5.25),134)),dx=Math.min(w/(across+.12),r*2.86),dy=Math.min(h/rows,r*5.65)
  const centers=buttons.map((btn,i)=>{
   const line=Math.floor(i/across),cols=Math.min(n-line*across,across)
   const x=w/2+(i%across-(cols-1)/2)*dx,y=h/2+(line-(rows-1)/2)*dy+.94*r
   const box=Math.min(dy,r*5.06),ww=dx*.98
   btn.style.cssText=`left:${x-ww/2}px;top:${y-box/2-.94*r}px;width:${ww}px;height:${box}px;--r:${r}px;--base:${box/2+.94*r}px`
   return [x,y]
  })
  geometry={w,h,r,centers}
  redraw()
 }
 function sync(message){
  cancelAnimationFrame(frame)
  if(message!==undefined)status.textContent=message
  status.toggleAttribute('data-guide',guide>=0)
  $('.o-count').textContent=run.count
  $('.o-points').textContent=points().toLocaleString(api.lang)
  $('[data-act=undo]').disabled=!run.path.length
  $('[data-act=marks]').setAttribute('aria-pressed',String(state.marks))
  for(const [j,btn] of buttons.entries()){
   const col=board[j]
   btn.setAttribute('aria-pressed',String(chosen===j))
   btn.setAttribute('aria-label',t('Tour ','Tower ')+(j+1)+', '+(col.length?col.slice().reverse().map(c=>names[c]).join(', '):t('vide','empty')))
   btn.toggleAttribute('data-ready',!!move(board,chosen,j))
   btn.toggleAttribute('data-hint',j===guide)
   btn.toggleAttribute('data-complete',completed(col))
   btn.innerHTML=`<span aria-hidden="true">${completed(col)?'✓':j+1}</span>`+(state.marks?col.map((color,i)=>{
    const step=j===chosen&&i===col.length-1?4.7:i
    return flight?.to===j&&i===col.length-1?'':`<i aria-hidden="true" style="top:calc(var(--base) + var(--r) * ${(.12-.516*step).toFixed(3)})">${glyphs[color]}</i>`
   }).join(''):'')
  }
  redraw()
  const done=won(board)
  for(const q of ['.o-top','.o-tools','.o-board'])$(q).inert=done
  finish.hidden=!done
  if(done){
   const best=solve(puzzle(board.length-2,run.seed)).length
   $('.o-finish strong').textContent=points().toLocaleString(api.lang)+' pts'
   $('.o-finish p').textContent=run.count+' '+t('coups','moves')+'  ·  '+(best===run.count?t('Solution optimale','Optimal solution'):t('Minimum','Minimum')+' '+best)
   $('[data-act=share]').hidden=!api.shareScore||board.length!==6
   const next=$('[data-act=continue]')
   next.textContent=duel?t('Voir les défis','View challenges'):t('Continuer','Continue')
   next.focus({preventScroll:true})
   if(!run.sent){run.sent=true;persist();api.sound('win');api.score(points())}
  }
 }
 function start(key,reset=false){
  flight=null;chosen=guide=-1
  mode.value=state.key=key
  const seed=duel?api.seed:key==='day'?today():0
  run=state.runs[key]
  if(reset||!run||seed&&seed!==run.seed){
   run=state.runs[key]={seed:seed||crypto.getRandomValues(new Uint32Array(1))[0]||1,count:0,hints:0,path:[]}
  }
  board=puzzle(+key||4,run.seed)
  for(const [a,b] of run.path)board=move(board,a,b)
  for(const btn of buttons)btn.remove()
  buttons=board.map((_,i)=>{
   const btn=document.createElement('button')
   btn.type='button';btn.className='o-peg';btn.dataset.slot=i;host.append(btn)
   return btn
  })
  geometry=null
  sync(intro());resize();persist()
 }
 function choose(j){
  if(!finish.hidden||!board[j])return
  flight=null
  if(chosen===j){chosen=guide=-1;sync(intro());return}
  if(chosen<0){
   if(!board[j].length){sync(t('Choisis d’abord une tour avec un anneau.','First choose a tower that has a ring.'));return}
   chosen=j;liftingAt=performance.now();api.sound('tap')
   sync(board.some((_,i)=>move(board,j,i))?t('Choisis une tour vide ou de même couleur.','Choose an empty tower or a matching color.'):t('Aucune place. Choisis une autre tour.','No space. Choose another tower.'))
   return
  }
  const next=move(board,chosen,j)
  if(!next){
   api.sound('bad')
   if(board.some((_,i)=>move(board,chosen,i)))sync(t('Tour pleine ou couleur différente. Essaie une tour éclairée.','Full or mismatched. Try a highlighted tower.'))
   else {chosen=-1;choose(j)}
   return
  }
  run.path.push([chosen,j]);run.count++;board=next
  if(!reduce.matches)flight={from:chosen,to:j,started:performance.now()}
  chosen=guide=-1;persist()
  api.sound(completed(board[j])?'good':'tap')
  sync(completed(board[j])?t('Une couleur réunie !','Color complete!'):intro())
 }
 function action(cmd){
  flight=null
  if(cmd==='share'&&!finish.hidden&&board.length===6){api.shareScore?.(run.seed,points());return}
  if(cmd==='continue'){
   if(duel){location.hash='matches';return}
   start(state.key==='day'?'4':state.key,state.key!=='day');return
  }
  if(!finish.hidden)return
  if(cmd==='marks'){state.marks=!state.marks;persist();sync();return}
  if(cmd==='next'&&!duel){start(state.key==='day'?'4':state.key,state.key!=='day');return}
  if(cmd==='hint'&&guide>=0){sync(t('Tour ','Tower ')+(chosen+1)+' → '+(guide+1));return}
  chosen=guide=-1
  if(cmd==='undo'&&run.path.length){
   const [a,b]=run.path.pop()
   board[a].push(board[b].pop())
  }else if(cmd==='retry'){
   run.path=[];run.count=run.hints=0
   start(state.key);return
  }else if(cmd==='hint'){
   const path=solve(board)
   if(!path){sync(t('Impasse. Annule un coup ou recommence.','Dead end. Undo a move or restart.'));return}
   ;[chosen,guide]=path[0];liftingAt=performance.now();run.hints++;persist()
   sync(t('Tour ','Tower ')+(chosen+1)+' → '+(guide+1)+'  ·  −80 pts');return
  }
  persist();sync(intro())
 }
 function keyboard(e){
  if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||document.querySelector('dialog[open]')||e.target.closest('input,select,textarea'))return
  const digit=/^(?:Digit|Numpad)([1-8])$/.exec(e.code)
  if(digit){e.preventDefault();choose(+digit[1]-1)}
 }
 const watcher=new ResizeObserver(resize)
 mode.onchange=()=>start(mode.value)
 host.onclick=e=>{const btn=e.target.closest('[data-slot]');if(btn)choose(+btn.dataset.slot)}
 $('.orbit').onclick=e=>{const btn=e.target.closest('[data-act]');if(btn)action(btn.dataset.act)}
 start(duel?'duel':state.key)
 watcher.observe(host)
 window.addEventListener('keydown',keyboard)
 return ()=>{cancelAnimationFrame(frame);watcher.disconnect();window.removeEventListener('keydown',keyboard);stage.dispose()}
}
