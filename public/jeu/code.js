const css=`
.nova{position:relative;isolation:isolate;overflow:hidden;padding:clamp(18px,3vw,54px);max-width:1170px;margin:auto;color:white;background:radial-gradient(ellipse at 68% 0%,#6b3abd99,transparent 58%),linear-gradient(133deg,#171735,#261853 54%,#12172f);border-radius:24px;min-height:min(700px,calc(100dvh - 160px));display:grid;align-content:center;container-type:inline-size}
.nova:before{content:"";position:absolute;inset:0;z-index:-1;background-image:radial-gradient(#fff7 1px,transparent 1.2px),radial-gradient(#fff3 1px,transparent 1px);background-size:101px 113px,56px 49px;background-position:13px 15px,0 30px}
.nova .lens{max-width:915px;margin:auto;width:100%;display:grid;grid-template-columns:1.26fr 1fr;gap:6%}
.nova .machine,.nova .history{text-align:center;min-width:0}.nova .machine{display:grid;justify-items:center;gap:19px;align-content:center;padding:12px 0}
.nova h2{font:normal clamp(40px,6cqw,65px)/1 Lilita,Outfit;color:#fff4f8;letter-spacing:-.03em;text-shadow:0 4px #a84fad}
.nova .spark{color:#ffd86f}.nova p{color:#e4e0ff;font-size:1.025rem;line-height:1.39;max-width:365px}.nova .history{background:#0b0b2966;border:1px solid #fff3;border-radius:20px;padding:22px;display:flex;flex-direction:column;justify-content:center;gap:13px}.nova .history h3{display:flex;align-items:center;justify-content:space-between;font-size:1.15rem;gap:8px}.nova .history h3 span{color:#ffe495}
.nova .chip{flex:none;display:inline-grid;place-items:center;isolation:isolate;position:relative;aspect-ratio:1;width:var(--sz,44px);border-radius:50%;font-weight:730;font-size:var(--fs,1.42rem);color:white;background:radial-gradient(ellipse at 31% 18%,#fffa 0,#fff3 14%,transparent 42%),radial-gradient(circle at 50% 25%,var(--tone) 30%,#0007 100%),var(--tone);box-shadow:inset 0 2px 3px #fffa,inset 0 -4px 5px #140b3566,0 3px 4px #090520ad;text-shadow:0 1px 3px #080718cc}
.nova .chip[data-v="1"]{--tone:#ffb20a}.nova .chip[data-v="2"]{--tone:#327afa}.nova .chip[data-v="3"]{--tone:#ee3868}.nova .chip[data-v="4"]{--tone:#20bb79}.nova .chip[data-v="5"]{--tone:#ac52fa}.nova .chip[data-v="6"]{--tone:#0eafb9}
.nova .chip[data-v="0"]{background:#110d30;box-shadow:inset 0 3px 7px #040115bb;border:1px solid #875eaa;color:#aaa1cd;text-shadow:none}
.nova .socket,.nova .pads,.nova .commands,.nova .track,.nova .guess,.nova .result{display:flex;align-items:center;justify-content:center;gap:10px}
.nova .socket{border-radius:20px;gap:14px;padding:20px 22px;background:#ffffff13;box-shadow:inset 0 2px 0 #fff2,0 8px 0 #160d38;--sz:clamp(46px,6.6cqw,65px);--fs:1.9rem;margin:5px 0 11px}.nova .slot{display:grid;gap:9px;justify-items:center;color:#e3ddfe;font-size:.96rem;font-weight:650}.nova .slot.current .chip{outline:2px solid #ffe460;outline-offset:3px}
.nova .pads{--sz:clamp(40px,5.5cqw,54px);gap:clamp(6px,1.1cqw,12px)}.nova .chip:hover{filter:brightness(1.13)}
.nova .commands{width:100%;flex-wrap:wrap}.nova .pill{background:#ffffff14;border:1px solid #fff4;color:white;font-size:1rem;padding:11px 18px}.nova .check{background:#ffdf62;color:#241843;min-width:32%}.nova .pill:not(:disabled):hover{filter:brightness(1.18)}.nova .track{justify-content:space-around;min-height:44px;background:#ffffff09;border-radius:10px;padding:6px;--sz:31px;--fs:1rem}
.nova .guess{gap:7px}.nova .result{gap:10px;min-width:86px}.nova .result b{color:#69f7c4}.nova .result span{color:#ffdc7f}.nova .history .line{display:grid;gap:7px}.nova .history .sub{color:#c8c2e0}.nova .math{padding:10px 24px;border:1px solid #9075d4;border-radius:14px;color:#ffe690;font-weight:650;font-size:1.21rem;letter-spacing:.025em;background:#10083d88}.nova .note{font-size:.96rem;min-height:1.42em}.nova .hint{color:#ffe398;font-weight:600}.nova .track.empty{opacity:.55}.nova .track:first-child:not(.empty){border:1px solid #9a83db}
@container(max-width:750px){.nova .lens{grid-template-columns:1fr;gap:18px;max-width:440px}.nova .machine{padding:0;gap:12px}.nova .socket{--sz:clamp(43px,14cqw,64px);padding:13px 16px;gap:11px}.nova .pads{--sz:min(13.7cqw,54px);gap:2.5cqw}.nova .history{padding:14px}.nova .track.empty{display:none}.nova .history .line{gap:5px}.nova .pill{font-size:.94rem;padding:9px 14px}.nova p{font-size:.97rem}.nova .math{font-size:1.02rem}.nova .commands{gap:7px}.nova .track{--sz:27px}.nova .result{gap:6px;min-width:68px}.nova .guess{gap:4px}}
`
export function grade(secret,guess){
 let exact=0,total=0
 const a=[0,0,0,0,0,0,0],b=[...a]
 secret.forEach((v,i)=>{exact+=Number(v===guess[i]);a[v]++;b[guess[i]]++})
 for(let i=1;i<=6;i++)total+=Math.min(a[i],b[i])
 return [exact,total-exact]
}
function code(seed){
 let x=seed
 return Array.from({length:4},()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return 1+Math.floor(x/4294967296*6)})
}
function create(seed){
 return {seed:seed||crypto.getRandomValues(new Uint32Array(1))[0],row:[0,0,0,0],pos:0,log:[],hints:0,done:false}
}
export function mount(root,api){
 const t=(fr,en)=>api.lang==='en'?en:fr
 let s=api.load()??create(api.seed),secret=code(s.seed)
 const sym=['A','B','C','D']
 const chip=(v,tag='span')=>`<${tag} class="chip" data-v="${v}">${v||'·'}</${tag}>`
 const points=()=>Math.max(50,1600-s.log.length*150-200*s.hints)
 const won=()=>s.done&&s.log.at(-1)?.exact===4
 function render(note=''){
  api.save(s)
  const clues=[
  `A + C = ${secret[0]+secret[2]}`,`B + D = ${secret[1]+secret[3]}`,
  `B − C = ${secret[1]-secret[2]}`,`A = ${secret[0]}`]
  const revealed=1+s.hints
  const score=s.done?s.final:points()
  const msg=s.done?(won()?t('Code déchiffré !','Code cracked!'):t('Le code était…','The code was…')):t('Trouve le code à quatre chiffres. Les répétitions sont possibles.','Crack the four-digit code. Digits can repeat.')
  root.innerHTML=`<style>${css}</style><div class="nova"><div class="lens"><section class="machine"><h2>Code <span class="spark">Nova</span></h2>
  <p>${msg}</p><div class="math">${clues.slice(0,revealed).join('　·　')}</div>
  <div class="socket">${(s.done?secret:s.row).map((v,i)=>`<button class="slot ${s.pos===i&&!s.done?'current':''}" data-slot="${i}" ${s.done?'disabled':''}>${chip(v)}${sym[i]}</button>`).join('')}</div>
  ${s.done?`<h3>${score} pts</h3><button class="pill check" data-act="again">${api.seed?t('Voir les défis','View challenges'):t('Autre code','New code')}</button>`:`<div class="pads">${[1,2,3,4,5,6].map(v=>chip(v,'button')).join('')}</div>
  <div class="commands"><button class="pill" data-act="erase">${t('Effacer','Erase')}</button><button class="pill check" data-act="ok" ${s.row.includes(0)?'disabled':''}>${t('Valider','Check')}</button></div>
  <button class="hint" data-act="hint" ${s.hints===3?'disabled':''}>${s.hints===3?t('Tous les indices révélés','All clues revealed'):t('Indice suivant (−200 pts)','Next clue (−200 pts)')}</button>`}
  <p class="note" role="status">${note}</p></section>
  <section class="history"><h3>${t('Essais','Guesses')} · ${s.log.length}/8 <span>${score} pts</span></h3>
  <div class="sub"><span style="color:#69f7c4">✓ ${t('Bien placés','Correct place')}</span>　<span style="color:#ffdc7f">↔ ${t('Mal placés','Wrong place')}</span></div>
  <div class="line">${Array.from({length:8},(_,i)=>{const a=s.log[s.log.length-1-i]
   return `<div class="track ${a?'':'empty'}"><div class="guess">${(a?.vals||[0,0,0,0]).map(v=>chip(v)).join('')}</div><div class="result">${a?`<b>✓ ${a.exact}</b><span>↔ ${a.mis}</span>`:'—'}</div></div>`
  }).join('')}</div><p class="sub">${t('Chaque chiffre est compté une seule fois. Un essai manqué coûte 150 points.','Each digit counts once. A failed guess costs 150 points.')}</p></section></div></div>`
 }
 function act(action){
 if(action==='again'){if(api.seed){location.hash='matches';return} s=create();secret=code(s.seed);render();return}
 if(s.done)return
 let message=''
 if(action==='ok'){
  if(s.row.includes(0))return
  if(s.log.some(a=>a.vals.join()===s.row.join()))return render(t('Tu as déjà testé ce code.','Already tried.'))
  const [exact,mis]=grade(secret,s.row),v=points()
  s.log.push({vals:s.row.slice(),exact,mis})
  if(exact===4||s.log.length>=8){s.done=true;s.final=exact===4?v:0;api.score(s.final);api.sound(exact===4?'win':'bad')}
  else{s.row=[0,0,0,0];s.pos=0;message=`${exact} ${t('bien placé(s)','in place')} · ${mis} ${t('mal placé(s)','misplaced')}`;api.sound(exact?'good':'tap')}
 }else if(action==='hint'&&s.hints<3){s.hints++;api.sound('tap')}
 else if(action==='erase'){if(!s.row[s.pos]&&s.pos>0)s.pos--;s.row[s.pos]=0}
 else if(/^[1-6]$/.test(action)){
 s.row[s.pos]=Number(action)
 if(s.row.includes(0)){const next=s.row.findIndex((v,i)=>!v&&i>s.pos);s.pos=next<0?s.row.indexOf(0):next}
 api.sound('tap')}
 render(message)
 }
 const click=e=>{const b=e.target.closest('button');if(!b)return
 if(b.dataset.slot!=null){s.pos=+b.dataset.slot;render()}else act(b.dataset.act||b.dataset.v)}
 const key=e=>{if(e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]')||e.target.matches('input,select,textarea'))return
 if(e.key==='Enter'||e.key==='Backspace'||/^[1-6]$/.test(e.key)){e.preventDefault();act(e.key==='Enter'?'ok':e.key==='Backspace'?'erase':e.key)}}
 root.addEventListener('click',click);window.addEventListener('keydown',key);render()
 return ()=>{root.removeEventListener('click',click);window.removeEventListener('keydown',key)}
}
