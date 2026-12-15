// A deterministic nine-by-nine puzzle for duels; a fresh seed for every solo board.
const range=n=>Array.from({length:n},(_,i)=>i);
const indices=range(81), digits=range(9).map(i=>i+1), blank=()=>Array(81).fill(0);
const row=indices.map(i=>Math.floor(i/9)), col=indices.map(i=>i%9);
const box=indices.map(i=>3*Math.floor(i/27)+Math.floor(i%9/3));
const peers=indices.map(i=>indices.filter(j=>i!==j && (row[i]===row[j]||col[i]===col[j]||box[i]===box[j])));
const full=0x3fe;
const sizes=range(1024).map(n=>digits.reduce((s,d)=>s+((n>>d)&1),0));
const unit=indices.map(i=>[row[i],9+col[i],18+box[i]]);
const available=(used,i)=>full & ~(used[row[i]] | used[9+col[i]] | used[18+box[i]]);
const values=[700,1100,1500];

function random(seed){
  let x=seed>>>0;
  return ()=>{
    x=(x+0x6d2b79f5)>>>0;
    let a=Math.imul(x^x>>>15,x|1);
    a^=a+Math.imul(a^a>>>7,a|61);
    return ((a^a>>>14)>>>0)/4294967296;
  };
}
function shuffle(values,rnd){
  const copy=values.slice();
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(rnd()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}

// Search the most constrained cell first. Only accept clue removals for which
// the entire search proves uniqueness. Over-budget branches reject removal.
function solve(grid,order=digits,singlesOnly=false,limit=2){
  const board=grid.slice(),used=new Uint16Array(27);
  let count=0,answer=null,budget=18000;
  for(let i=0;i<81;i++)if(board[i]){
    const bit=1<<board[i];
    if(!(available(used,i)&bit))return {count:0,answer:null};
    for(const u of unit[i])used[u]|=bit;
  }
  function visit(){
    if(--budget<0){count=limit;return}
    let best=-1,mask=0,n=10;
    for(let i=0;i<81;i++)if(!board[i]){
      const m=available(used,i);
      if(!m)return;
      if(sizes[m]<n){
        best=i;mask=m;n=sizes[m];
        if(n===1)break;
      }
    }
    if(best<0){count++;if(!answer)answer=board.slice();return}
    if(singlesOnly&&n>1)return;
    for(const d of order){
      const bit=1<<d;
      if(!(mask&bit))continue;
      board[best]=d;
      for(const u of unit[best])used[u]|=bit;
      visit();
      for(const u of unit[best])used[u]^=bit;
      board[best]=0;
      if(count>=limit)break;
    }
  }
  visit();
  return {count,answer};
}
function generate(seed,level){
  const rnd=random(seed),target=[44,34,27][level];
  // The three diagonal boxes have no common row or column.
  const initial=blank();
  for(const band of [0,4,8]){
    const bag=shuffle(digits,rnd);
    for(const i of indices)if(box[i]===band)initial[i]=bag.pop();
  }
  const solution=solve(initial,shuffle(digits,rnd),false,1).answer || solve(blank(),shuffle(digits,rnd),false,1).answer;
  let puzzle=solution.slice();
  for(let attempt=0;attempt<(level===2?3:2);attempt++){
    const draft=solution.slice();
    let remaining=81;
    for(const i of shuffle(indices,rnd)){
      const d=draft[i];draft[i]=0;
      const check=solve(draft,digits,level===0);
      if(check.count===1&&check.answer){remaining--;if(remaining===target)break}
      else draft[i]=d;
    }
    if(remaining<puzzle.filter(Boolean).length)puzzle=draft;
    if(remaining===target)break;
  }
  return {puzzle,solution};
}
function fresh(seed,level){
  const {puzzle,solution}=generate(seed,level);
  return {version:1,seed,level,puzzle,solution,entries:puzzle.slice(),notes:blank(),
          hints:[],history:[],focus:puzzle.indexOf(0),pencil:false,complete:false};
}
function restore(saved,duel){
  if(!saved||saved.version!==1||!Number.isInteger(saved.seed)||saved.seed<=0||
      saved.seed>4294967295||![0,1,2].includes(saved.level)||
      (duel&&(saved.seed!==duel||saved.level!==1)))return null;
  const state=fresh(saved.seed,saved.level);
  const valid=(v,max)=>Array.isArray(v)&&v.length===81&&v.every(x=>Number.isInteger(x)&&x>=0&&x<=max);
  if(!valid(saved.entries,9)||!valid(saved.notes,1023)||!indices.includes(saved.focus)||
      !Array.isArray(saved.hints)||!saved.hints.every(i=>indices.includes(i)&&!state.puzzle[i])||
      saved.entries.some((d,i)=>state.puzzle[i]&&d!==state.puzzle[i]))return null;
  state.entries=saved.entries.slice();
  state.notes=saved.notes.slice();
  state.hints=Array.from(new Set(saved.hints));
  for(const i of state.hints)state.entries[i]=state.solution[i];
  state.focus=saved.focus;
  state.pencil=!!saved.pencil;
  state.complete=state.entries.every((d,i)=>state.solution[i]===d);
  if(Array.isArray(saved.history)){
    state.history=saved.history.slice(-100).filter(action=>Array.isArray(action)&&action.length>=1&&
      action.length<=21&&action.every(item=>Array.isArray(item)&&item.length===3&&
        item.every(Number.isInteger)&&indices.includes(item[0])&&item[1]>=0&&item[1]<=9&&item[2]>=0&&item[2]<=1023));
  }
  return state;
}
const glyphs={
 undo:'<path d="M3 9h12a6 6 0 0 1 0 12h-4M8 4 3 9l5 5"/>',
 pencil:'<path d="M4 15 16 3a1.8 1.8 0 0 1 2.5 0L21 5.5a1.8 1.8 0 0 1 0 2.5L9 20l-7 2zM14 5l5 5M4 15l5 5"/>',
 erase:'<path d="m3 13 10-10a2 2 0 0 1 3 0l5 5a2 2 0 0 1 0 3L11 21H8l-5-5a2 2 0 0 1 0-3Zm5-5 8 8m-6 5h11"/>',
 hint:'<path d="M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9H9Zm1 4h4m-2-4v-6m-2-2 2 2 2-2"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 add:'<path d="M5 12h14M12 5v14"/>',
 trophy:'<path d="M6 3h12v5c0 10-12 10-12 0V3Zm0 2H2c0 5 2 7 5 7m11-7h4c0 5-2 7-5 7m-5 4v5m-4 0h8"/>'
};
const icon=name=>`<svg width="23" height="23" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${glyphs[name]}</svg>`;
const CSS=`
.sud9 {
 --sd-navy:#153451;--sd-blue:#244e6b;--sd-sea:#046a65;--sd-muted:#476073;
 --sd-mist:#eaf3f7;--sd-gold:#ffdf89;--sd-border:#7b96a6;--sd-red:#ab2328;
 width:100%;margin:12px auto 28px;color:var(--sd-navy);
 display:grid;grid-template-columns:minmax(0,min(63vw,72vh,610px)) minmax(320px,min(41vw,23rem));
 align-items:center;justify-content:center;gap:clamp(22px,3.8vw,60px);text-align:left;
 line-height:1.3;font-size:1rem;
}
.sud9 *{box-sizing:border-box}
.sud9 [hidden]{display:none!important}
.sud9 :is(button,select){color:inherit;font:inherit;line-height:1.2;cursor:pointer;margin:0;padding:0;min-width:0;touch-action:manipulation}
.sud9 button{border:0;background:transparent;font-weight:650;user-select:none;-webkit-tap-highlight-color:transparent}
.sud9 button:disabled{opacity:.5;cursor:default}
.sud9 button:focus-visible,.sud9 select:focus-visible{outline:3px solid #c75009;outline-offset:3px}
.sud9 button:not(:disabled):active{scale:.98}
.sud9 .sd-panel{display:flex;flex-direction:column;justify-content:center;gap:16px;min-width:0}
.sud9 .sd-row{display:flex;gap:8px;align-items:center;justify-content:space-between}
.sud9 .sd-game{display:flex;align-items:center;gap:10px}
.sud9 .sd-game select{
 flex:1;border:1.6px solid #8eacbf;padding:12px 29px 12px 15px;appearance:none;
 border-radius:14px;color:var(--sd-navy);font-weight:650;
 background:white url("data:image/svg+xml,%3Csvg viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4 7l6 6 6-6' fill='none' stroke='%23153451' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") right 11px center/15px no-repeat;
}
.sud9 .sd-game .sd-new,.sud9 .sd-action {
 color:white;background:var(--sd-navy);padding:12px 15px;display:inline-flex;
 align-items:center;justify-content:center;gap:5px;border-radius:14px;min-height:46px;
}
.sud9 .sd-new svg{width:19px;height:19px;flex-shrink:0}
.sud9 .sd-fig{margin:0;min-width:0;position:relative}
.sud9 .sd-grid{
 display:grid;grid-template-columns:repeat(9,minmax(0,1fr));grid-template-rows:repeat(9,minmax(0,1fr));
 aspect-ratio:1;width:100%;border:3px solid var(--sd-navy);background:white;
 border-radius:13px;overflow:hidden;container-type:inline-size;box-shadow:0 3px #0e2943,0 6px 0 #183f581c,0 10px 20px -9px #102f4655;
}
.sud9 .sd-square {
 display:grid;place-items:center;position:relative;line-height:1;letter-spacing:0;border-radius:0;
 font-size:clamp(1.2rem,6.45cqw,2.4rem);font-weight:690;font-variant-numeric:tabular-nums;
 color:var(--sd-navy);border-right:1px solid var(--sd-border);border-bottom:1px solid var(--sd-border);
 transition:background-color .09s;box-shadow:inset 1px 1px #ffffffbc,inset -1px -1px #44677912;
}
.sud9 .sd-square:not(:disabled):active{scale:1}
.sud9 .sd-square:nth-child(3n){border-right:3px solid var(--sd-navy)}
.sud9 .sd-square:nth-child(9n){border-right:0}
.sud9 .sd-square:nth-child(n+19):nth-child(-n+27),.sud9 .sd-square:nth-child(n+46):nth-child(-n+54){border-bottom:3px solid var(--sd-navy)}
.sud9 .sd-square:nth-child(n+73){border-bottom:0}
.sud9 .sd-square.sd-peer{background:#e8f2f7}
.sud9 .sd-square.sd-same{background:#addddc}
.sud9 .sd-square.sd-entry{color:var(--sd-sea);font-weight:570}
.sud9 .sd-square.sd-hinted:before{content:'';position:absolute;right:9%;top:9%;width:14%;aspect-ratio:1;border-radius:50%;background:#a96805}
.sud9 .sd-square.sd-error{color:#98222a;background:#ffe4e3}
.sud9 .sd-square.sd-error:after{content:'';position:absolute;bottom:9%;left:30%;right:30%;height:4%;background:var(--sd-red)}
.sud9 .sd-square[aria-pressed=true]{background:linear-gradient(145deg,#fff1ad,var(--sd-gold) 54%,#ffb946);box-shadow:inset 0 0 0 2px #b8760c,inset 0 4px #fff4bc,inset 0 -4px #e29118}
.sud9 .sd-square:focus-visible{outline:3px solid #b46109;outline-offset:-3px}
.sud9 .sd-pencilmarks{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);position:absolute;inset:2%;align-items:center;font-size:clamp(9px,3.03cqw,1.08rem);text-align:center;color:#284b61}
.sud9 .sd-stat{display:flex;align-items:center;justify-content:space-between;gap:5px;font-weight:670}
.sud9 .sd-stat span {display:flex;align-items:center;gap:7px}
.sud9 .sd-points{color:var(--sd-sea)}
.sud9 .sd-progress{height:8px;border-radius:6px;overflow:hidden;background:#dbe5e8;margin-top:8px}
.sud9 .sd-progress span{display:block;height:100%;background:linear-gradient(#1b9788,#006c62);border-radius:6px;transition:width .18s}
.sud9 .sd-game .sd-new,.sud9 .sd-action{background:linear-gradient(#275776,#113652);box-shadow:inset 0 1px #6d8898,0 2px #092941}
.sud9 .sd-tools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
.sud9 .sd-tools button{
 display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;
 padding:10px 0;border-radius:13px;color:var(--sd-blue);font-size:.944rem;
}
.sud9 .sd-tools button:disabled{opacity:.53}
.sud9 .sd-tools [aria-pressed=true]{background:var(--sd-sea);color:white}
.sud9 .sd-tools [data-ctrl=hint]{background:linear-gradient(#fff4d4,#ffde95);color:#603801;box-shadow:0 2px #d7982f}
.sud9 .sd-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.sud9 .sd-digit{
 height:clamp(51px,8vh,78px);font-size:clamp(1.55rem,4vh,2.1rem);background:linear-gradient(157deg,#f6fcff,#d6e8f4);color:#103b55;
 border-radius:15px;box-shadow:inset 0 0 0 1px #b6d2e3,0 3px 0 #92b4c6,0 4px 5px #14334b14;position:relative;
}
.sud9 .sd-digit.sd-selected{background:#addddc;color:#064c48;box-shadow:0 3px 0 #7abbb6}
.sud9 .sd-digit svg{position:absolute;right:9%;top:11%;width:16px;color:var(--sd-sea)}
.sud9 .sd-digit.sd-all{background:#f0f3f2;color:#697b83;box-shadow:0 3px 0 #dae3e6}
.sud9 .sd-message{margin:0;min-height:2.6em;color:var(--sd-muted);font-size:1rem}
.sud9 .sd-message.sd-alert{color:var(--sd-red);font-weight:600}
.sud9 .sd-confirm{padding:18px;border-radius:18px;background:#f7ecd5;display:grid;gap:14px}
.sud9 .sd-confirm .sd-cancel{padding:11px 12px}
.sud9 .sd-win{border:1px solid #d5e4de;border-radius:20px;background:#edf8f2;padding:22px;text-align:center}
.sud9 .sd-win h3{margin:0 0 10px;font-size:1.56rem}
.sud9 .sd-win p{margin:0;line-height:1.5}
.sud9 .sd-win svg{height:46px;width:46px;color:#996407;margin:0 0 10px}
.sud9 .sd-solved .sd-square{background:#fbfffc;cursor:default;box-shadow:none}
@media (hover:hover) {
 .sud9 .sd-square:not([aria-pressed=true]):hover{box-shadow:inset 0 0 0 2px #397f8a}
 .sud9 :is(.sd-tools button,.sd-digit,.sd-new,.sd-action):not(:disabled):hover{filter:brightness(.93);transform:translateY(-1px)}
}
@media(max-width:820px),(max-width:980px) and (orientation:portrait) {
 .sud9{max-width:570px;display:flex;flex-direction:column;gap:13px;margin:6px auto 25px}
 .sud9 .sd-panel{display:contents}
 .sud9 .sd-panel>*,.sud9 .sd-fig{width:100%}
 .sud9 .sd-game{order:-3}
 .sud9 .sd-stats{order:-1}
 .sud9 .sd-confirm{order:-2}
 .sud9 .sd-win{order:-1}
 .sud9 .sd-progress{margin-top:5px;height:6px}
 .sud9 .sd-pad{grid-template-columns:repeat(9,minmax(0,1fr));gap:4px}
 .sud9 .sd-digit{height:clamp(47px,11vw,65px);font-size:1.55rem;border-radius:9px}
 .sud9 .sd-digit svg{width:10px;height:10px;right:3%;top:4%}
 .sud9 .sd-tools button{padding:7px 0}
 .sud9 .sd-tools svg{width:21px;height:21px}
 .sud9 .sd-game .sd-new,.sud9 .sd-game select{padding-block:10px}
}
@media(max-width:430px) {
 .sud9{gap:10px}
 .sud9 .sd-game .sd-new,.sud9 .sd-game select{font-size:.91rem;min-height:43px}
 .sud9 .sd-game select{padding-left:10px;padding-right:24px;background-position:right 7px center}
 .sud9 .sd-game .sd-new{padding-inline:10px}
 .sud9 .sd-tools button{font-size:.84rem}
 .sud9 .sd-stat,.sud9 .sd-message{font-size:.92rem}
 .sud9 .sd-confirm{padding:12px}
}
.stage.is-full .sud9{
 margin:0 auto;min-height:var(--game-h);padding:10px;
 grid-template-columns:minmax(0,min(61vw,calc(var(--game-h) - 36px),760px)) minmax(312px,min(37vw,25rem));
 gap:clamp(16px,3vw,60px)
}
.stage.is-full .sd-square{font-size:clamp(17px,6.45cqw,3rem)}
.stage.is-full .sd-confirm{border:1px solid #e3d2ad}
.stage.is-full .sud9:has(.sd-confirm:not([hidden])) .sd-message{display:none}
@media (max-width:980px) and (orientation:portrait),(max-width:559px){
 .stage.is-full .sud9{display:flex;flex-direction:column;justify-content:center;max-width:738px;height:var(--game-h);gap:clamp(7px,1.3dvh,17px)}
 .stage.is-full .sud9 .sd-panel{display:contents}
 .stage.is-full .sud9 .sd-panel>*{width:100%;flex-shrink:0}
 .stage.is-full .sud9 .sd-tools button{min-height:50px}
 .stage.is-full .sud9 .sd-fig{min-height:0;display:flex;justify-content:center;aspect-ratio:1;width:100%}
 .stage.is-full .sud9 .sd-grid{width:auto;height:100%;max-width:100%}
 .stage.is-full .sud9 .sd-message{text-align:center;text-wrap:balance}
 .stage.is-full .sud9 .sd-win{padding:14px}
 .stage.is-full .sud9 .sd-win svg{height:28px;margin-bottom:4px}
 .stage.is-full .sud9 .sd-win h3{margin-bottom:4px}
 .stage.is-full .sud9:has(.sd-confirm:not([hidden])) .sd-tools{display:none}
}
@media (max-width:559px) and (max-height:740px){
 .stage.is-full .sud9{padding:6px;gap:7px}
 .stage.is-full .sud9 .sd-panel .sd-tools button{gap:3px;padding:5px 0}
 .stage.is-full .sud9 .sd-message{font-size:min(.93rem,15px)}
}
@media (min-width:560px) and (orientation:landscape) and (max-height:670px){
 .stage.is-full .sud9{
  max-width:none;display:grid;grid-template-columns:minmax(0,min(calc(var(--game-h) - 18px),54vw)) minmax(278px,min(45vw,408px));
  padding:6px 12px 10px;gap:clamp(12px,3vw,40px)
 }
 .stage.is-full .sud9 .sd-panel{display:flex;gap:clamp(6px,1.5dvh,10px)}
 .stage.is-full .sud9 .sd-panel>*{order:0}
 .stage.is-full .sud9 :is(.sd-stat,.sd-message){font-size:min(.93rem,15px)}
 .stage.is-full .sud9 .sd-pad{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
 .stage.is-full .sud9 .sd-digit{height:clamp(36px,calc((var(--game-h) - 257px)/3),66px);font-size:1.47rem}
 .stage.is-full .sud9 .sd-game .sd-new,.stage.is-full .sud9 .sd-game select{font-size:min(.98rem,16px);min-height:42px;padding-block:8px}
 .stage.is-full .sud9 .sd-game select{padding-inline:9px 24px}
 .stage.is-full .sud9 .sd-new{padding-inline:10px}
 .stage.is-full .sud9 .sd-tools button{font-size:min(.9rem,15px);gap:3px;padding:5px 0}
 .stage.is-full .sud9 .sd-tools svg{width:19px;height:19px}
 .stage.is-full .sud9 .sd-progress{height:5px;margin-top:3px}
 .stage.is-full .sud9 .sd-confirm{padding:12px;gap:4px}
 .stage.is-full .sud9:has(.sd-confirm:not([hidden])) .sd-tools{display:none}
 .stage.is-full .sud9 .sd-message{min-height:2.4em;line-height:1.2}
}
@media(min-width:560px) and (orientation:landscape) and (max-height:382px){
 .stage.is-full .sud9 .sd-pad{grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}
 .stage.is-full .sud9 .sd-digit{height:clamp(36px,calc((var(--game-h) - 228px)/2),48px)}
 .stage.is-full .sud9 .sd-digit:last-child{grid-column:span 2}
 .stage.is-full .sud9 .sd-tools button{font-size:14px}
 .stage.is-full .sud9 .sd-message{font-size:14px}
 .stage.is-full .sud9 .sd-win{padding:12px}
 .stage.is-full .sud9 .sd-win svg{display:none}
}
@media(min-width:560px) and (orientation:landscape) and (max-height:350px){
 .stage.is-full .sud9 .sd-panel{gap:4px}
 .stage.is-full .sud9 .sd-progress{display:none}
 .stage.is-full .sud9 .sd-tools button{padding:2px 0}
 .stage.is-full .sud9 .sd-confirm{font-size:15px}
 .stage.is-full .sud9 .sd-panel .sd-game .sd-new,.stage.is-full .sud9 .sd-game select{font-size:14px;min-height:38px}
}
@media(prefers-reduced-motion:reduce){.sud9 *{transition:none!important}}
`;

export function mount(root,api){
  const tr=(fr,en)=>api.lang==='en'?en:fr;
  const levels=tr(['Facile','Normal','Difficile'],['Easy','Normal','Hard']);
  const duel=api.seed>>>0;
  const newSeed=()=>1+Math.floor(Math.random()*4294967295);
  const controls={undo:tr('Annuler','Undo'),erase:tr('Effacer','Erase'),pencil:tr('Crayon','Pencil'),hint:tr('Indice','Hint')};
  const controller=new AbortController(), {signal}=controller;
  let board=restore(api.load(),duel)||fresh(duel||newSeed(),duel?1:0);
  let pending=null;
  root.innerHTML=`<div class="sud9">
    <style>${CSS}</style>
    <div class="sd-fig"><div class="sd-grid" role="group" aria-label="Sudoku">${indices.map(i=>`<button type="button" class="sd-square" data-cell="${i}"></button>`).join('')}</div></div>
    <div class="sd-panel">
      <div class="sd-game" ${duel?'hidden':''}>
        <select aria-label="${tr('Difficulté','Difficulty')}">${levels.map((text,i)=>`<option value="${i}">${text}</option>`).join('')}</select>
        <button class="sd-new">${icon('add')}${tr('Nouvelle grille','New puzzle')}</button>
      </div>
      <div class="sd-confirm" hidden role="group" aria-labelledby="sd-again">
        <p id="sd-again">${tr('Remplacer la grille en cours ? Ta progression sera perdue.','Replace this puzzle? Your current progress will be lost.')}</p>
        <div class="sd-row"><button class="sd-cancel">${tr('Garder','Keep')}</button><button class="sd-action">${tr('Remplacer','Replace')}</button></div>
      </div>
      <div class="sd-stats">
        <div class="sd-stat"><span class="sd-count"></span><span class="sd-points">${icon('trophy')}<span></span></span></div>
        <div class="sd-progress"><span></span></div>
      </div>
      <div class="sd-tools">${Object.entries(controls).map(([id,title])=>`<button data-ctrl="${id}">${icon(id)}${title}</button>`).join('')}</div>
      <div class="sd-pad">${digits.map(d=>`<button class="sd-digit" data-digit="${d}">${d}${icon('check')}</button>`).join('')}</div>
      <div class="sd-win" hidden role="status">${icon('trophy')}<h3>${tr('Bravo !','Well done!')}</h3><p></p></div>
      <p class="sd-message" aria-live="polite"></p>
    </div>
  </div>`;
  const q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
  const grid=q('.sd-grid'), cells=all('[data-cell]'),keys=all('[data-digit]'),level=q('select');
  const prompt=q('.sd-confirm'),status=q('.sd-message');
  const tools=Object.fromEntries(all('[data-ctrl]').map(el=>[el.dataset.ctrl,el]));
  tools.hint.title=tr('Révéler une case · −50 points','Reveal one square · −50 points');
  tools.hint.setAttribute('aria-label',controls.hint+' · −50 points');
  function locked(i){return !!board.puzzle[i]||board.hints.includes(i)}
  function points(){return Math.max(0,values[board.level]-50*board.hints.length)}
  function save(){
    // Rebuild puzzle and solution from the seed when loading.
    const {puzzle,solution,...data}=board;
    api.save(data);
  }
  function draw(){
    const {entries,notes,hints,pencil,focus,complete,history}=board;
    const mark=entries[focus];
    const errors=indices.map(i=>entries[i]&&peers[i].some(j=>entries[i]===entries[j]));
    const count=entries.filter(Boolean).length;
    level.value=String(board.level);
    grid.classList.toggle('sd-solved',complete);
    for(const i of indices){
      const el=cells[i],d=entries[i],fixed=locked(i);
      let style='sd-square';
      if(!complete&&peers[focus].includes(i))style+=' sd-peer';
      if(!complete&&mark&&d===mark)style+=' sd-same';
      if(d&&!board.puzzle[i])style+=' sd-entry';
      if(hints.includes(i))style+=' sd-hinted';
      if(errors[i])style+=' sd-error';
      el.className=style;
      el.tabIndex=i===focus?0:-1;
      el.setAttribute('aria-pressed',String(i===focus&&!complete));
      let label=tr(`Ligne ${row[i]+1}, colonne ${col[i]+1}`,`Row ${row[i]+1}, column ${col[i]+1}`);
      if(d){
        label+=', '+d+(fixed?tr(', fixe',', fixed'):'')+(errors[i]?tr(', doublon',', duplicate'):'');
        if(el.textContent!==String(d)||el.firstElementChild)el.textContent=d;
      }else if(notes[i]){
        const marks=digits.map(n=>notes[i]&(1<<n)?n:'');
        label+=', notes '+marks.filter(Boolean).join(', ');
        el.innerHTML=`<span class="sd-pencilmarks">${marks.map(n=>`<span>${n}</span>`).join('')}</span>`;
      }else{label+=tr(', vide',', empty');el.textContent=''}
      el.setAttribute('aria-label',label);
    }
    keys.forEach((key,i)=>{
      const d=i+1;
      const done=entries.filter(n=>n===d).length===9&&!errors.some((e,k)=>e&&entries[k]===d);
      key.classList.toggle('sd-all',done);
      key.querySelector('svg').toggleAttribute('hidden',!done);
      key.classList.toggle('sd-selected',mark===d||(!mark&&!!(notes[focus]&(1<<d))));
    });
    tools.pencil.setAttribute('aria-pressed',String(pencil));
    tools.undo.disabled=!history.length;
    tools.erase.disabled=locked(focus)||(!notes[focus]&&!mark);
    q('.sd-count').textContent=`${duel?'Duel · ':''}${count} / 81 ${tr('cases','filled')}`;
    q('.sd-progress span').style.width=count/81*100+'%';
    q('.sd-points span').textContent=points()+' pts';
    q('.sd-tools').hidden=q('.sd-pad').hidden=status.hidden=complete;
    q('.sd-win').hidden=!complete;
    if(complete){
      q('.sd-win p').textContent=`${levels[board.level]} · ${points()} pts · ${hints.length} ${hints.length===1?tr('indice','hint'):tr('indices','hints')}`;
      return;
    }
    const error=errors.includes(true);
    status.classList.toggle('sd-alert',error);
    status.textContent=error?tr('Ce chiffre apparaît deux fois. Vérifie les cases soulignées.','This number is repeated. Check the underlined squares.'):
      locked(focus)?tr('Cette case est fixe. Choisis une autre case.','This square is fixed. Choose another square.'):
      pencil?tr('Crayon actif. Touche un chiffre pour ajouter ou retirer une note.','Pencil on. Tap a number to add or remove a note.'):
      tr('Choisis une case, puis un chiffre. Un indice coûte 50 points.','Pick a square, then a number. Each hint costs 50 points.');
  }
  function select(i,focus=false){
    if(board.complete||pending!==null)return;
    board.focus=i;draw();
    if(focus)cells[i].focus({preventScroll:true});
  }
  function commit(sound){
    const won=board.entries.every((d,i)=>d===board.solution[i]);
    if(won){board.complete=true;board.history=[]}
    save();draw();
    api.sound?.(won?'win':sound);
    if(won)api.score(points());
  }
  function enter(d,hint=false){
    if(board.complete||pending!==null)return;
    const {entries,notes,solution,history}=board;
    let i=board.focus;
    if(hint){
      if(entries[i]===solution[i])i=indices.find(j=>entries[j]&&entries[j]!==solution[j])??entries.indexOf(0);
      if(i<0)return;
      board.focus=i;
      d=solution[i];
    }
    if(locked(i))return;
    const mark=board.pencil&&!hint&&d;
    if(mark&&entries[i]){
      status.textContent=tr('Efface ce chiffre avant de poser des notes.','Erase this number before making notes.');return;
    }
    if(!mark&&!hint&&entries[i]===d&&!notes[i])return;
    const action=[[i,entries[i],notes[i]]];
    if(mark)notes[i]^=1<<d;
    else{
      entries[i]=d;notes[i]=0;
      if(d)for(const j of peers[i])if(notes[j]&(1<<d)){
        action.push([j,entries[j],notes[j]]);
        notes[j]&=~(1<<d);
      }
    }
    if(hint){
      board.hints.push(i);
      board.pencil=false;
      // A paid hint remains locked even after undoing older moves.
      board.history=history.filter(a=>a[0][0]!==i);
    }else{
      history.push(action);
      if(history.length>100)history.shift();
    }
    commit(hint?'good':'tap');
  }
  function control(kind){
    if(board.complete||pending!==null)return;
    if(kind==='hint')return enter(0,true);
    if(kind==='erase')return enter(0);
    if(kind==='pencil')board.pencil=!board.pencil;
    if(kind==='undo'){
      const action=board.history.pop();
      if(!action)return;
      board.focus=action[0][0];
      for(const [i,d,mask] of action)if(!locked(i)){
        board.entries[i]=d;
        board.notes[i]=mask;
        for(const hint of board.hints)if(peers[i].includes(hint))board.notes[i]&=~(1<<board.entries[hint]);
      }
    }
    commit('tap');
  }
  function finishPrompt(replace){
    if(pending===null)return;
    if(replace){board=fresh(newSeed(),pending);save()}
    pending=null;prompt.hidden=true;
    q('.sd-game').hidden=false;
    grid.inert=q('.sd-tools').inert=q('.sd-pad').inert=false;
    draw();
    cells[board.focus].focus({preventScroll:true});
  }
  function another(){
    if(duel||pending!==null)return;
    pending=Number(level.value);
    if(board.complete||!indices.some(i=>board.entries[i]!==board.puzzle[i]||board.notes[i]))return finishPrompt(true);
    q('.sd-game').hidden=true;prompt.hidden=false;
    grid.inert=q('.sd-tools').inert=q('.sd-pad').inert=true;
    q('.sd-cancel').focus({preventScroll:true});
  }
  level.addEventListener('change',another,{signal});
  root.addEventListener('click',event=>{
    const b=event.target.closest('button');
    if(!b)return;
    if(b.dataset.cell!==undefined)select(+b.dataset.cell);
    else if(b.dataset.digit)enter(+b.dataset.digit);
    else if(b.dataset.ctrl)control(b.dataset.ctrl);
    else if(b.matches('.sd-new'))another();
    else if(b.matches('.sd-cancel,.sd-action'))finishPrompt(b.matches('.sd-action'));
  },{signal});
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.target.closest?.('input,textarea,select,[contenteditable]')||
       document.querySelector('dialog[open]')||board.complete)return;
    if(pending!==null){if(e.key==='Escape')finishPrompt(false);return}
    const i=board.focus;
    const move={ArrowLeft:col[i]?i-1:i,ArrowRight:col[i]!==8?i+1:i,ArrowUp:row[i]?i-9:i,ArrowDown:row[i]!==8?i+9:i};
    const digit=/^[0-9]$/.test(e.key)?+e.key:/^Digit[0-9]$/.test(e.code)?+e.code.at(-1):null;
    if(Object.hasOwn(move,e.key))select(move[e.key],true);
    else if(digit!==null&&!e.repeat)enter(digit);
    else if(e.key==='Backspace'||e.key==='Delete')control('erase');
    else if(e.key.toLowerCase()==='n'&&!e.repeat)control('pencil');
    else return;
    e.preventDefault();
  },{signal});
  save();draw();
  return ()=>controller.abort();
}
