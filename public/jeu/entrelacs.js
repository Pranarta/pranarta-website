// Entrelacs. A central letter, six fresh tiles per hand and seven rounds.
// The separate, adapted word lists include their own sources and licences.
const dictionaries={en:new URL('./entrelacs/words.txt',import.meta.url),fr: new URL('./entrelacs/lexique.txt', import.meta.url)}
const N = 9, CENTER = 40, ROUNDS = 7
const triple = new Set([0,8,72,80,13,37,43,67])
const double = new Set([2,6,18,26,54,62,74,78,20,24,56,60,30,32,48,50])
const factor = x => triple.has(x) ? 3 : double.has(x) ? 2 : 1
const values = {B:3,C:2,D:2,F:3,G:2,H:3,J:4,K:4,M:2,P:2,Q:4,V:3,W:4,X:4,Y:4,Z:4}
const value = c => values[c] || 1
// Separate streams keep the duel draws stable even after shuffling or reloading.
function stream(seed) {
  let n=seed>>>0
  return ()=>{
    n=(Math.imul(n,1664525)+1013904223)>>>0
    return n/4294967296
  }
}
const random = (a,next=Math.random) => a[Math.floor(next()*a.length)]
const vowel = c => 'AEIOUY'.includes(c)
const shuffle = (a,next=Math.random) => {
  for (let i=a.length-1;i>0;i--) {
    const j = Math.floor(next()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
function refill(initial=[],next=Math.random) {
  const tiles = [...initial]
  while (tiles.length < 6) {
    const count = tiles.filter(vowel).length
    const vowels = 'AAAAAEEEEEEEEIIIIOOOUUY'
    const consonants = 'BBCCCCDDDDFFGGHJKLLLLLMMMNNNNNNPPQRRRRRRSSSSSSTTTTTTVVWXZ'
    const pool = count >= 3 ? consonants : tiles.length-count >= 3 ? vowels : vowels+consonants
    const c = random(pool,next)
    if (tiles.filter(x=>x===c).length<2 && (!tiles.some(x=>value(x)===4) || value(c)<4)) tiles.push(c)
  }
  return tiles
}
const seeds = 'PLUME JARDIN ETOILE MOTIF CHANT PIANO ORAGE BRUME CIRQUE PLAGE TIGRE ROUGE BLEUE ENCRE ARTISTE FLEUR RUCHE LOUTRE CERISE HERBE COMETE SOLEIL MAISON BATEAU MUSIQUE NUAGE SOMMET SABLE PISTE VAGUE LAMPE LUTIN RENARD VERTU VALISE LIGNE MOUCHE TABLE ROSEAU SOUPE TIGES NATURE CROIX COSMOS MONTRE'.split(' ')
const seedsEn = 'GARDEN BRIDGE STREAM PIANO PUZZLE BERRY COIN PAINT HOUSE FLOWER ORANGE RIVER ISLAND FOREST LIGHT SONG SOUND NATURE MUSIC CLOUD STONE STORY WHEAT LEAVES MAPLE SUNSET TRAIL BREEZE ENGINE SUMMER MARKET DESERT SNOW BEACH KITE PEARL TREE STARS FEATHER'.split(' ')
function newMatch(en=false,seed=0) {
  const next=seed?stream(seed):Math.random
  const pieces = shuffle([...random(en ? seedsEn : seeds,next)],next)
  const board = Array(N*N).fill('')
  board[CENTER] = pieces.pop()
  return {version:1,seed,board,racks:[shuffle(refill(pieces,next),next),refill([],next)],scores:[0,0],history:[],hints:2}
}
function validLetter(c) { return typeof c==='string' && /^[A-Z]$/.test(c) }
function validMatch(g) {
  return g?.version===1 && Array.isArray(g.board) && g.board.length===81 && g.board.every(c=> c==='' || validLetter(c)) && validLetter(g.board[CENTER])
    && Array.isArray(g.racks) && g.racks.length===2 && g.racks.every(r=>Array.isArray(r) && r.length===6 && r.every(validLetter))
    && Array.isArray(g.scores) && g.scores.length===2 && g.scores.every(n=>Number.isSafeInteger(n) && n>=0 && n<=10000)
    && Array.isArray(g.history) && g.history.length<=14 && g.history.every(m=>m && typeof m.word==='string' && /^[A-Z]{0,9}$/.test(m.word)
      && Number.isSafeInteger(m.score) && m.score>=0 && Array.isArray(m.cells) && m.cells.every(i=>Number.isInteger(i) && i>=0 && i<81))
    && [0,1,2].includes(g.hints)
}
function compile(text,en=false) {
  const words = new Set(), common = new Set(), stems = new Set()
  let usual = true
  for (const word of text.split(/\r?\n/)) {
    if (word==='# Autres formes') usual=false
    if (!/^[A-Z]{2,9}$/.test(word)) continue
    words.add(word)
    if (usual) common.add(word)
    for (let i=1;i<word.length;i++) stems.add(word.slice(0,i))
  }
  if (!words.has(en?'HOUSE':'MAISON') || !common.has(en?'GAME':'JEU')) throw Error('Lexique incomplet')
  return {words,common,stems,en}
}
// Stepping across the end of a row never spills into the next one.
function step(pos,d) {
  if (pos<0 || pos+d<0 || pos+d>=81 || (d===1 && pos%9===8) || (d===-1 && pos%9===0)) return -1
  return pos+d
}
function readLine(board,start,d) {
  let pos=start, word='',cells=[]
  while (board[step(pos,-d)]) pos=step(pos,-d)
  while (board[pos]) {
    word+=board[pos]; cells.push(pos)
    pos=step(pos,d)
  }
  return {word,cells}
}
// Evaluate the complete placement including every perpendicular word. A square
// multiplies its tile on the turn it is covered, then loses the multiplier.
function evaluate(board,draft,lex) {
  const en=lex?.en
  if (!draft.length) return {error:en?'Pick a tile, then tap a square.':'Choisis une lettre, puis touche une case.'}
  const indexes = new Set(draft.map(t=>t.pos))
  if (indexes.size!==draft.length || draft.some(t=>t.pos<0 || t.pos>=81 || board[t.pos])) return {error:en?'This square is occupied.':'Case déjà occupée.'}
  const cells = board.slice(), first=draft[0].pos
  for (const t of draft) cells[t.pos]=t.c
  let d=1
  if (draft.length>1) {
    if (draft.every(t=>t.pos%9===first%9)) d=9
    else if (!draft.every(t=>Math.floor(t.pos/9)===Math.floor(first/9))) return {error:en?'Align your letters in one row or column.':'Aligne tes lettres sur une ligne ou une colonne.'}
  } else if (readLine(cells,first,1).word.length===1) d=9
  const main=readLine(cells,first,d)
  if (draft.some(t=>!main.cells.includes(t.pos))) return {error:en?'Fill in any gaps between the letters.':'Il reste un trou entre tes lettres.'}
  const lines=[main,...draft.map(t=>readLine(cells,t.pos,10-d))].filter(l=>l.word.length>1)
  if (!lines.some(line=>line.cells.some(x=>board[x]))) return {error:en?'Connect to a letter on the board.':'Relie ton mot à une lettre du plateau.'}
  if (!lex) return {error:'Chargement du lexique…'}
  const invalid=lines.find(l=>!lex.words.has(l.word))
  if (invalid) return {error:en?'“'+invalid.word+'” is not in the dictionary.':'« '+invalid.word+' » est absent du lexique.'}
  const bonus=(lines.length-1)*5+(draft.length===6?12:0)
  const score=lines.reduce((sum,line)=>sum+line.cells.reduce((s,x)=>s+value(cells[x])*(indexes.has(x)?factor(x):1),0),bonus)
  return {score, bonus, word:main.word, words:lines.map(l=>l.word), cells:[...indexes]}
}

// Generate moves using the available tiles and only valid lexical prefixes.
// Cross-checks depend solely on the position, orientation and letter.
function findMove(board,rack,lex,hint=false,next=Math.random) {
  const known = lex.words
  const options = [], moves=[], remaining = [...new Set(rack)]
  const counts=Object.fromEntries(remaining.map(c=>[c,rack.filter(x=>x===c).length]))
  const shadow=board.slice()
  const restricted=/(?:BITES?|CONNARD|PUTE|SALOPE|SEX|MERDE|CULO?S?|FOUTR|PENIS|VAGIN|NEGRE|BANDER|FESSE|VIOL|CACA|PIPI|CHIER|FION|ENCUL|NAZI|RACIS|BORDel|GOUINE|BOUGRE|FUCK|SHIT|PORN|SLUT|NIGG|RAPE|COCK|DICK|CUNT|BITCH|^ASS$|^CUM$)/i
  for (const d of [1,9]) {
    const cross=new Map()
    function crossAt(i,c) {
      const key=i+c
      if (cross.has(key)) return cross.get(key)
      shadow[i]=c
      const w=readLine(shadow,i,10-d).word
      shadow[i]=''
      const result=w.length===1 ? 0 : known.has(w) ? 1 : -1
      cross.set(key,result)
      return result
    }
    function visit(i,word,touch) {
      if (touch && moves.length && word.length>=2 && !board[i] && known.has(word)) {
        const check=evaluate(board,moves,lex)
        if (!check.error && !check.words.some(w=>restricted.test(w))) {
          options.push({placement:moves.slice(),...check,usual:check.words.every(w=>lex.common.has(w))})
        }
      }
      if (i===-1 || (word && !lex.stems.has(word))) return
      const next=step(i,d)
      if (board[i]) return visit(next,word+board[i],true)
      for (const c of remaining) {
        if (!counts[c]) continue
        const adjacent=crossAt(i,c)
        if (adjacent<0) continue
        counts[c]--
        moves.push({pos:i,c})
        visit(next,word+c,touch || adjacent===1)
        moves.pop()
        counts[c]++
      }
    }
    for (let i=0;i<81;i++) {
      if (board[step(i,-d)]) continue
      // Skip starts that cannot reach the existing grid with this hand.
      let reachable=false, p=i
      for (let n=0;p!==-1 && n<=6;n++,p=step(p,d)) {
        if (board[p] || (n<6 && (board[step(p,d-10)] || board[step(p,10-d)]))) { reachable=true;break }
      }
      if (reachable) visit(i,'',false)
    }
  }
  const ordinary=options.filter(o=>o.usual)
  const pool=ordinary.length?ordinary:options
  if (!pool.length) return null
  pool.sort((a,b)=>b.score-a.score || b.word.length-a.word.length)
  if (hint) return pool[0]
  // Prefer natural, fairly strong plays without always picking the optimum.
  const ceiling=Math.max(6,Math.round(pool[0].score*0.68))
  const target=pool.findIndex(o=>o.score<=ceiling)
  const top=target<0 ? pool : pool.slice(target)
  return random(top.slice(0,Math.min(7,Math.max(1,Math.ceil(top.length/4)))),next)
}

function play(g,placement,lex) {
  const who=g.history.length%2
  if (g.history.length>=2*ROUNDS) return false
  let result={word:'',score:0,cells:[]}, rack=[]
  if (placement.length) {
    result=evaluate(g.board,placement,lex)
    if (result.error) return false
    rack=g.racks[who].slice()
    for (const t of placement) {
      const n=rack.indexOf(t.c)
      if (n<0) return false
      rack.splice(n,1)
    }
    for (const t of placement) g.board[t.pos]=t.c
  }
  g.racks[who]=refill(rack,g.seed?stream(g.seed^Math.imul(g.history.length+1,0x9e3779b9)):Math.random)
  g.scores[who]+=result.score
  g.history.push({word:result.word,score:result.score,cells:result.cells})
  return true
}

const styles=`
.entrelacs {--ink:#172e29;--green:#006457;--line:#deded3;--orange:#ff5632;position:relative;max-width:917px;margin:12px auto 24px;color:var(--ink);font:inherit;line-height:1.28;text-align:left;container:entrelacs/inline-size}
.entrelacs *{box-sizing:border-box}
.entrelacs button{font:inherit;min-width:0;color:inherit;margin:0;padding:0;border:0;text-align:center;line-height:1.2;background:none;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-tap-highlight-color:transparent}
.entrelacs button:disabled{cursor:default;opacity:1}
.entrelacs button:focus-visible,.entrelacs a:focus-visible{outline:3px solid #fc6434;outline-offset:3px;z-index:3;position:relative}
.entrelacs svg{display:inline-block;flex:none;width:1.3em;height:1.3em;vertical-align:middle}
.entrelacs .et-wrap{display:grid;grid-template-columns:minmax(320px,clamp(390px,59vh,538px)) minmax(270px,314px);grid-template-areas:'board scores' 'board controls' 'board foot';grid-template-rows:auto auto 1fr;gap:14px clamp(18px,4cqw,38px);justify-content:center;align-items:start}
.entrelacs .et-stage{grid-area:board;container-type:inline-size}
.entrelacs .et-grid{display:grid;position:relative;isolation:isolate;grid-template-columns:repeat(9,minmax(0,1fr));grid-template-rows:repeat(9,minmax(0,1fr));width:100%;aspect-ratio:1;padding:2.1%;gap:.57%;background:linear-gradient(137deg,#195946,#0e483e 55%,#0f3f35);box-shadow:0 6px 0 #092f28,0 11px 20px -7px #062d274d,inset 0 2px 3px #ffffff38;border-radius:4cqw;touch-action:manipulation;user-select:none}
.entrelacs .et-grid{
 background:linear-gradient(140deg,#23604e,#0c332d 45%,#102d2b 82%,#1d5147);
 box-shadow:inset 0 1px #98cbb7,inset 0 -2px #03261d,0 4px #0e382e,0 6px #04201b,0 12px 16px -6px #04231f70;
}
.entrelacs .et-grid:before{content:'';position:absolute;inset:1.03%;border-radius:3cqw;border:1px solid #e8c679b3;box-shadow:inset 0 1px 3px #011b18,0 1px #072e28;z-index:-1}
.entrelacs .et-cell{
 display:grid;place-items:center;position:relative;border-radius:1.13cqw;
 background:linear-gradient(155deg,#245e53,#337f6b 63%,#478f77);color:#ddf0e2;font-weight:800;font-size:3.35cqw;
 box-shadow:inset .16cqw .38cqw .56cqw #00271f94,inset 0 0 0 1px #09231928,0 .17cqw #83c4a26b;transition:background .1s
}
.entrelacs .et-cell:nth-child(odd){background:linear-gradient(148deg,#164c45,#226455 60%,#307360)}
.entrelacs .et-cell.et-m2,.entrelacs .et-dot2{background:linear-gradient(152deg,#beefda,#80ccb8 57%,#64b9a2);color:#083d35}
.entrelacs .et-cell.et-m3,.entrelacs .et-dot3{background:linear-gradient(146deg,#ffcc95,#ff9b67 52%,#f57749);color:#592010}
.entrelacs :is(.et-m2,.et-m3,.et-dot2,.et-dot3){text-shadow:0 1px #fff5;box-shadow:inset 0 2px 2px #ffffff85,inset 0 -2px #50251035,0 1px 2px #04271985}
.entrelacs .et-cell:is(.et-m2,.et-m3)::before{position:absolute;content:'';inset:8%;border-radius:.7cqw;border:1px solid #fff5;pointer-events:none}
.entrelacs .et-cell.et-edge:after{content:'';position:absolute;border-radius:50%;width:13%;height:13%;background:#c9ebda90}
.entrelacs .et-cell.et-on,.entrelacs .et-cell.et-over{background:#ffd46d;color:#574212;box-shadow:inset 0 0 0 2px #fff3ad,0 0 0 1.5px #152f23}
.entrelacs .et-cell.et-on:after{display:none}
.entrelacs .et-cell.et-on svg{width:63%;height:63%;transition:transform .1s}
.entrelacs .et-chip{
 --face:linear-gradient(137deg,#fff6d8,#f5d399 78%,#eac182);--edge:#ae6f32;
 display:grid;place-items:center;width:100%;height:97%;border-radius:1.24cqw;position:relative;
 background:repeating-linear-gradient(6deg,transparent 0 3px,#8c470f0b 3px 4px),var(--face);
 box-shadow:inset 0 .32cqw .13cqw #fffcdecc,inset 0 -.34cqw .23cqw #ac601840,inset 0 0 0 1px #fff2cb73,0 .58cqw var(--edge),0 1cqw .84cqw #0a110a72;
 color:#402714;font-size:5.85cqw;font-weight:900;line-height:1;letter-spacing:-.04em;padding:0 .41cqw .52cqw 0;user-select:none;
 text-shadow:0 1px #fffaddc9,0 -1px #4e1b0440;
}
.entrelacs .et-chip::before{content:'';position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(130deg,#fff5,transparent 35% 83%,#fff3)}
.entrelacs .et-chip small{position:absolute;bottom:5%;right:7%;font-size:clamp(9px,2.38cqw,15px);font-weight:750;line-height:1;letter-spacing:0}
.entrelacs .et-center .et-chip{--face:linear-gradient(135deg,#fff299,#ffbd3d 72%,#ee941f);--edge:#935018;outline:.24cqw solid #bb6b21;outline-offset:-.77cqw}
.entrelacs .et-fresh .et-chip{--face:linear-gradient(132deg,#f3fffd,#99e4d7);--edge:#478f80;color:#023d37}
.entrelacs .et-draft .et-chip,.entrelacs .et-selected .et-chip{--face:linear-gradient(135deg,#fff8ad,#ffdf71 53%,#ffbc37);--edge:#be7826;color:#422408;outline:.41cqw solid #fff6bf;outline-offset:-.48cqw}
.entrelacs .et-draft .et-chip{transform:translateY(-.45cqw)}
.entrelacs .et-pop{animation:et-landing .25s ease-out}
@keyframes et-landing{0%{opacity:.25;transform:perspective(220px) translateY(-30%) rotateX(29deg) scale(1.1)}66%{transform:translateY(5%) scale(.97)}85%{transform:translateY(-2%)}}
.entrelacs .et-rack{
 margin:4.7cqw auto 0;padding:1.7cqw 1.7cqw 2.4cqw;border-radius:2.3cqw;display:grid;grid-template-columns:repeat(6,1fr);gap:1.5cqw;width:91%;
 background:repeating-linear-gradient(2deg,transparent 0 3px,#34130526 4px 5px),linear-gradient(#d08a50,#784020 13%,#8d502b 75%,#c88a51 90%,#ecb778 92%,#a55b2a);
 box-shadow:0 .95cqw 0 #623018,0 1.8cqw 2.8cqw #5023004d,inset 0 0 0 .27cqw #bc7c49,inset 0 .33cqw .51cqw #ffd49a;
}
.entrelacs .et-key{aspect-ratio:1;display:grid;position:relative;place-items:center;background:#824924;box-shadow:inset 0 .65cqw .7cqw #4a221c80;border-radius:1.5cqw;touch-action:none}
.entrelacs .et-key .et-chip{font-size:7.7cqw;transition:transform .13s ease}
.entrelacs .et-key .et-chip small{font-size:3cqw}
.entrelacs .et-key.et-selected .et-chip{transform:translateY(-1.5cqw) scale(1.05)}
.entrelacs .et-key.et-used{background:#965b38;color:#edc89b99;font-size:6.25cqw;font-weight:800}
.entrelacs .et-ghost{position:fixed;pointer-events:none;z-index:20;width:53px;height:53px;display:grid;place-items:center;border-radius:7px;background:#ffe284;color:#432a13;font-size:31px;font-weight:900;box-shadow:0 3px #bf791e,0 8px 18px #24180455;transform:translate(-50%,-108%) rotate(-7deg)}
.entrelacs .et-scores{grid-area:scores;display:grid;grid-template-columns:1fr 1fr;gap:10px}
.entrelacs .et-score{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:13px 15px;border-radius:18px;border:1px solid var(--line);background:#fffef9;min-width:0}
.entrelacs .et-score{box-shadow:inset 0 1px #fff,0 3px 8px #18372e0d}
.entrelacs .et-score.et-active{background:linear-gradient(130deg,#176c59,#094b40 75%,#0d4039);color:white;border-color:#10594b;box-shadow:inset 0 1px #68b7a16b,inset 0 -2px #05352c82,0 4px 7px #092b2523}
.entrelacs .et-score.et-active strong{color:#ffdc81;text-shadow:0 1px 2px #08292482}
.entrelacs .et-label{display:flex;align-items:center;font-size:.94rem;font-weight:750;gap:6px;max-width:100%}
.entrelacs .et-score strong{font-size:2rem;color:inherit;line-height:1.1;letter-spacing:-.035em;font-weight:850;font-variant-numeric:tabular-nums}
.entrelacs .et-last{font-size:.81rem;font-weight:700;opacity:.82;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.entrelacs .et-turn{grid-column:span 2;display:flex;gap:6px;align-items:center;margin-top:3px}
.entrelacs .et-turn strong{font-size:.91rem;margin-right:5px;font-weight:750}
.entrelacs .et-turn i{height:6px;flex:1;background:#dfdfd5;border-radius:6px}
.entrelacs .et-turn .et-past{background:#287b65}
.entrelacs .et-turn .et-now{background:var(--orange)}
.entrelacs .et-controls{grid-area:controls}
.entrelacs .et-message{display:flex;flex-direction:column;justify-content:center;gap:4px;min-height:77px;color:#51655f;font-size:.94rem;margin-bottom:12px;line-height:1.4}
.entrelacs .et-message strong{font-size:1.3rem;letter-spacing:-.025em;color:var(--ink);font-weight:800;line-height:1.15}
.entrelacs .et-message .et-ok{color:var(--green)}
.entrelacs .et-play,.entrelacs .et-yes,.entrelacs .et-no{border-radius:14px;background:#ff643d;color:#291208;font-size:1.045rem;font-weight:820;display:flex;align-items:center;justify-content:center;height:48px;gap:9px;width:100%;padding:0 12px;box-shadow:0 3px 0 #cc4323;transition:transform .16s ease}
.entrelacs .et-play:disabled{background:#e5e6da;color:#65756d;box-shadow:0 2px #d5d9cd}
.entrelacs .et-play:enabled,.entrelacs .et-yes{background:linear-gradient(#ff9663,#ff7043 49%,#ff6238);box-shadow:inset 0 1px #ffc39c,inset 0 -2px #e54b21,0 2px #aa3414,0 5px 8px -3px #94331e52}
.entrelacs .et-actions{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:13px}
.entrelacs .et-actions button{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:7px;min-height:63px;font-weight:680;position:relative;border-radius:11px;font-size:.84rem;letter-spacing:-.03em}
.entrelacs .et-actions button svg{width:23px;height:23px}
.entrelacs .et-actions button span{position:absolute;top:3px;left:calc(50% + 6px);display:grid;place-items:center;border-radius:50%;background:#ffcf61;color:#422303;width:18px;height:18px;font-size:.77rem}
.entrelacs .et-actions button:disabled{opacity:.48}
.entrelacs .et-foot{grid-area:foot;border-top:1px solid var(--line);padding-top:15px;color:#4b615c;font-size:.9rem}
.entrelacs .et-legend{display:flex;gap:12px;flex-wrap:wrap}
.entrelacs .et-legend span{display:flex;align-items:center;gap:6px}
.entrelacs .et-legend b{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:7px;font-size:.88rem;font-weight:800}
.entrelacs .et-links{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:15px}
.entrelacs .et-links a,.entrelacs .et-links button{color:var(--green);font-weight:650;font-size:.875rem;text-decoration:underline;text-underline-offset:3px;text-decoration-color:#0064574d}
.entrelacs .et-links a{font-weight:550}
.entrelacs .et-confirm{display:flex;gap:9px}
.entrelacs .et-no{background:#fffdf9;color:var(--ink);border:1px solid #cecfc5;box-shadow:none}
@media (hover:hover) {
  .entrelacs .et-cell:not(:disabled):hover{background-color:#ffe8a569;box-shadow:inset 0 0 0 2px #ffe0aa}
  .entrelacs .et-key:not(.et-used):not(.et-selected):not(:disabled):hover .et-chip{transform:translateY(-.8cqw)}
  .entrelacs .et-actions button:not(:disabled):hover{background:#0b45310f}
  .entrelacs .et-play:not(:disabled):hover,.entrelacs .et-yes:hover{transform:translateY(-2px)}
}
@container entrelacs (max-width: 685px) {
  .entrelacs .et-wrap{max-width:470px;grid-template-columns:minmax(0,1fr);grid-template-rows:auto;grid-template-areas:'scores' 'board' 'controls' 'foot';margin:auto;gap:14px}
  .entrelacs .et-scores{grid-template-columns:1fr 1fr auto;align-items:center;gap:6px}
  .entrelacs .et-score{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;padding:6px 8px;border-radius:12px;gap:1px 4px}
  .entrelacs .et-score strong{grid-column:2;grid-row:1/3;font-size:clamp(1.1rem,5cqw,1.65rem)}
  .entrelacs .et-last{font-size:.75rem}
  .entrelacs .et-label{font-size:.86rem}
  .entrelacs .et-turn{grid-column:auto;width:52px;display:flex;flex-wrap:wrap;gap:3px;text-align:center;margin:0}
  .entrelacs .et-turn strong{width:100%;font-size:.8rem;margin:0}
  .entrelacs .et-turn i{height:5px}
  .entrelacs .et-message{min-height:56px;gap:2px;margin:0;font-size:.9rem}
  .entrelacs .et-message strong{font-size:1.07rem}
  .entrelacs .et-controls{margin-top:4px;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px}
  .entrelacs .et-play{width:auto;padding:0 15px;height:45px}
  .entrelacs .et-play svg{display:none}
  .entrelacs .et-actions{grid-column:span 2;margin:0}
  .entrelacs .et-actions button{min-height:50px;gap:4px}
  .entrelacs .et-legend{justify-content:center}
  .entrelacs .et-confirm{grid-column:span 2}
  .entrelacs .et-message:has(+.et-confirm){grid-column:span 2}
}
@container entrelacs (max-width: 355px) {
  .entrelacs .et-label svg{display:none}
  .entrelacs .et-play,.entrelacs .et-score{padding-inline:7px}
  .entrelacs .et-play{font-size:.95rem}
  .entrelacs .et-turn{width:46px}
  .entrelacs .et-turn strong{font-size:.75rem}
}
.entrelacs .et-message{overflow-wrap:anywhere;min-width:0}
.stage.is-full .entrelacs{
  width:100%;max-width:1180px;min-height:var(--game-h);
  margin:auto;align-content:safe center;padding:clamp(7px,1.3vmin,16px)
}
.stage.is-full .et-links>*{min-height:38px;display:inline-flex;align-items:center}
@media(orientation:landscape),(min-width:1024px){
  .stage.is-full .et-wrap{
    grid-template-columns:minmax(0,min(61cqw,calc((var(--game-h) - 42px)*.81))) minmax(0,365px);
    grid-template-areas:'board scores' 'board controls' 'board foot';grid-template-rows:auto auto auto;
    column-gap:clamp(14px,3cqw,38px);max-width:none
  }
  .stage.is-full .et-stage{align-self:center}
  .stage.is-full .et-scores{align-self:end}
}
@media(orientation:portrait) and (max-width:1023px){
  .stage.is-full .et-wrap{
    width:min(100%,max(286px,calc((var(--game-h) - 300px)*.81)),660px);max-width:none;
    grid-template-columns:minmax(0,1fr);grid-template-rows:auto;grid-template-areas:'scores' 'board' 'controls' 'foot';
    margin:auto;gap:clamp(7px,1.2vh,13px)
  }
  .stage.is-full .et-scores{grid-template-columns:1fr 1fr auto;align-items:center;gap:6px}
  .stage.is-full .et-score{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;padding:5px 8px;gap:1px 5px}
  .stage.is-full .et-score strong{grid-column:2;grid-row:1/3;font-size:clamp(1.16rem,5cqw,1.65rem)}
  .stage.is-full .et-turn{grid-column:auto;flex-wrap:wrap;width:clamp(54px,16cqw,122px);gap:3px;text-align:center;margin:0}
  .stage.is-full .et-turn strong{width:100%;margin:0}
  .stage.is-full .et-message{min-height:48px;gap:2px;margin:0;line-height:1.2}
  .stage.is-full .et-controls{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px 7px;margin-top:6px}
  .stage.is-full .et-actions,.stage.is-full .et-message:has(+.et-confirm),.stage.is-full .et-confirm{grid-column:span 2;margin:0}
  .stage.is-full .et-actions button{min-height:49px;gap:4px}
  .stage.is-full .et-legend{justify-content:center}
  .stage.is-full .et-foot{padding-top:6px}
  .stage.is-full .et-links{margin-top:0}
}
@media(orientation:portrait) and (max-height:730px){
  .stage.is-full .et-wrap{width:100%;gap:7px}
  .stage.is-full .et-stage{width:min(100%,max(260px,calc((var(--game-h) - 264px)*.81)));justify-self:center}
  .stage.is-full .et-legend{font-size:.81rem}
  .stage.is-full .et-legend b{height:20px;width:22px}
  .stage.is-full .et-foot{padding-top:4px}
  .stage.is-full .et-links>*{min-height:34px}
}
@media(orientation:portrait) and (max-height:610px){
  .stage.is-full .et-wrap{gap:5px}
  .stage.is-full .et-legend{display:none}
  .stage.is-full .et-foot{padding:0}
  .stage.is-full .et-controls{margin-top:3px;row-gap:1px}
  .stage.is-full .et-message{font-size:.82rem;min-height:42px}
  .stage.is-full .et-actions button{min-height:42px;gap:2px}
  .stage.is-full .et-actions button svg{width:19px;height:19px}
}
@media(orientation:landscape) and (max-height:575px){
  .stage.is-full .et-wrap{
    grid-template-areas:'board scores' 'board rack' 'board controls' 'board foot';
    grid-template-columns:minmax(0,min(53cqw,calc(var(--game-h) - 25px))) minmax(0,400px);
    grid-template-rows:auto auto auto auto;gap:8px clamp(10px,2.4cqw,22px);align-items:center
  }
  .stage.is-full .et-stage{display:contents}
  .stage.is-full .et-grid{grid-area:board;container-type:inline-size;border-radius:16px}
  .stage.is-full .et-rack{grid-area:rack;container-type:inline-size;justify-self:center;margin:0;width:min(95%,350px,calc(var(--game-h)*.94));padding:5px 6px 8px;gap:5px;border-radius:9px;box-shadow:0 3px #8f512c}
  .stage.is-full .et-scores{grid-template-columns:1fr 1fr auto;align-items:center;gap:5px}
  .stage.is-full .et-score{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;padding:4px 7px;gap:0 4px;border-radius:11px}
  .stage.is-full .et-score strong{grid-column:2;grid-row:1/3;font-size:1.33rem}
  .stage.is-full .et-turn{grid-column:auto;flex-wrap:wrap;width:62px;gap:3px;text-align:center;margin:0}
  .stage.is-full .et-turn strong{font-size:.83rem;width:100%;margin:0}
  .stage.is-full .et-label{font-size:.88rem}
  .stage.is-full .et-last{font-size:.76rem}
  .stage.is-full .et-message{min-height:48px;gap:2px;margin:0;font-size:.86rem;line-height:1.25}
  .stage.is-full .et-message strong{font-size:1rem}
  .stage.is-full .et-controls{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px 7px;margin:0}
  .stage.is-full .et-play{padding:0 11px;height:42px}
  .stage.is-full .et-play svg{display:none}
  .stage.is-full .et-actions,.stage.is-full .et-message:has(+.et-confirm),.stage.is-full .et-confirm{grid-column:span 2;margin:0}
  .stage.is-full .et-actions button{min-height:46px;gap:3px}
  .stage.is-full .et-foot{padding:4px 0 0;margin-top:0}
  .stage.is-full .et-legend{justify-content:center;font-size:.84rem}
  .stage.is-full .et-legend b{width:22px;height:21px}
  .stage.is-full .et-links{margin:0}
  .stage.is-full .et-links>*{min-height:32px}
}
@media(orientation:landscape) and (max-height:363px){
  .stage.is-full .et-wrap{row-gap:5px}
  .stage.is-full .et-legend{display:none}
  .stage.is-full .et-foot{padding:0}
  .stage.is-full .et-message{min-height:43px}
  .stage.is-full .et-actions button{font-size:.78rem}
}
@media (prefers-reduced-motion:reduce){.entrelacs *{animation:none!important;transition:none!important}}
`

const paths={
  person:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>',
  bot:'<rect x="3" y="6" width="18" height="14" rx="4"/><path d="M12 2v4 M1 12v3 M23 12v3 M8 11v2 M16 11v2 M10 16h4"/>',
  shuffle:'<path d="M2 5h3c6 0 7 14 13 14h4 M19 16l3 3-3 3 M2 19h3c2 0 3-2 4.2-4 M14.5 8C16 6 16 5 19 5h3 M19 2l3 3-3 3"/>',
  undo:'<path d="M3 9h11a6 6 0 1 1 0 12H8 M9 3 3 9l6 6"/>',
  hint:'<path d="M8.5 15.5C8 13 5 12 5 9a7 7 0 1 1 14 0c0 3-3 4-3.5 6.5z M9 19h6 M11 22h2"/>',
  exchange:'<path d="M3 8h17l-5-5 M21 16H4l5 5"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  cursor:'<path d="M4 12h16 M12 4l8 8-8 8"/>'
}
const icon=(name,vertical=false)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'+(vertical?' style="transform:rotate(90deg)"':'')+'>'+paths[name]+'</svg>'
const chip=c=>'<span class="et-chip">'+c+'<small>'+value(c)+'</small></span>'

let cached
export function mount(root,api) {
  const en=api.lang==='en', t=(fr,us)=>en?us:fr
  const url=en?dictionaries.en:dictionaries.fr
  const loaded=api.load(),seed=api.seed>>>0
  let game=validMatch(loaded) && (loaded.seed||0)===seed?loaded:newMatch(en,seed)
  let draft=[],selected=-1,cursor=-1,direction=1,note='',question='',alive=true,timer,drag,ghost
  let lex=cached?.en===en?cached:null,failed=false
  const over=()=>game.history.length===ROUNDS*2
  const busy=()=>game.history.length%2===1
  const blocked=()=>over()||busy()||!!question
  const wrap=document.createElement('section')
  wrap.className='entrelacs'
  wrap.lang=en?'en':'fr'
  const controller=new AbortController()
  const listen=(target,type,fn)=>target.addEventListener(type,fn,{signal:controller.signal})
  const sound=key=>api.sound?.(key)
  const save=()=>{
    game.trial=draft.map(({pos,index})=>({pos,index}))
    api.save(JSON.parse(JSON.stringify(game)))
  }
  if (!over() && !busy() && Array.isArray(game.trial) && game.trial.length<=6) {
    for (const tile of game.trial) {
      if (!Number.isInteger(tile?.pos) || !Number.isInteger(tile?.index) || game.board[tile.pos]!=='' ||
          !game.racks[0][tile.index] || draft.some(a=>a.index===tile.index||a.pos===tile.pos)) continue
      draft.push({...tile,c:game.racks[0][tile.index]})
    }
  }
  wrap.innerHTML='<style>'+styles+'</style><div class="et-wrap">'+
    '<div class="et-scores"></div>'+
    '<div class="et-stage">'+
      '<div class="et-grid" role="group" aria-label="'+t('Plateau','Board')+'"></div>'+
      '<div class="et-rack" role="group" aria-label="'+t('Tes lettres','Your tiles')+'"></div>'+
    '</div>'+
    '<div class="et-controls"></div>'+
    '<div class="et-foot"><div class="et-legend"><span><b class="et-dot2">×2</b>'+t('Lettre double','Double letter')+'</span><span><b class="et-dot3">×3</b>'+t('Lettre triple','Triple letter')+'</span></div>'+
      '<div class="et-links"><button type="button" data-do="restart">'+t('Nouvelle partie','New game')+'</button>'+
      '<a href="'+url.href+'" rel="noopener" target="_blank">'+t('Lexique · FR','Dictionary · US')+'</a></div></div></div>'
  root.replaceChildren(wrap)
  const el=sel=>wrap.querySelector(sel)
  const grid=el('.et-grid'),rack=el('.et-rack'),scores=el('.et-scores'),controls=el('.et-controls')
  const boardButtons=game.board.map((_,i)=>{
    const cell=document.createElement('button')
    cell.dataset.pos=i
    cell.type='button'
    grid.appendChild(cell)
    return cell
  })
  const rackButtons=game.racks[0].map((_,i)=>{
    const key=document.createElement('button')
    key.dataset.index=i
    key.type='button'
    rack.appendChild(key)
    return key
  })
  const used=i=>draft.some(u=>u.index===i)
  const reserved=x=>draft.find(u=>u.pos===x)
  const occupied=x=>!!game.board[x]||!!reserved(x)
  const adjacent=x=>[1,-1,9,-9].some(d=>game.board[step(x,d)])
  const round=()=>Math.min(7,Math.floor(game.history.length/2)+1)
  function drawBoard(pop=[]) {
    const last=game.history.at(-1)
    const tab=cursor===-1?game.board.findIndex((c,i)=>!c&&adjacent(i)):cursor
    boardButtons.forEach((b,i)=>{
      const placed=reserved(i),c=game.board[i]||placed?.c
      const color=placed?' et-draft':i===CENTER?' et-center':last?.cells.includes(i)?' et-fresh':''
      const m=factor(i)
      const content=c?chip(c):cursor===i?icon('cursor',direction===9):m>1?'×'+m:''
      if (content!==b.innerHTML) b.innerHTML=content
      b.className='et-cell'+color+(c?'':cursor===i?' et-on':m>1?' et-m'+m:adjacent(i)?' et-edge':'')+(pop.includes(i)?' et-pop':'')
      b.disabled=!!game.board[i] || blocked()
      b.tabIndex=i===tab?0:-1
      const label=String.fromCharCode(65+i%9)+(Math.floor(i/9)+1)
      b.setAttribute('aria-label',label+' · '+(c?(placed?t('Retirer ','Remove '):'')+c:m>1?'×'+m:t('Vide','Empty')))
      if (!c)b.setAttribute('aria-pressed',String(cursor===i))
      else b.removeAttribute('aria-pressed')
    })
    rackButtons.forEach((b,i)=>{
      const c=game.racks[0][i],onBoard=used(i)
      b.className='et-key'+(selected===i?' et-selected':onBoard?' et-used':'')
      b.innerHTML=onBoard?c:chip(c)
      b.disabled=blocked()
      b.setAttribute('aria-pressed',String(selected===i))
      b.setAttribute('aria-label',(onBoard?t('Reprendre ','Recall '):'')+c+' · '+value(c)+(value(c)>1?' points':' point'))
    })
    el('[data-do="restart"]').disabled=busy()||!!question
  }
  function drawScores() {
    const row=(who,label,mark)=>{
      const last=game.history[game.history.length-(game.history.length%2===who?2:1)]
      const action=last?(last.word?last.word+' +'+last.score:t('Échange','Swap')):who?t('Ordinateur','Computer'):t('Joueur','Player')
      const active=over()?game.scores[who]>game.scores[1-who]:game.history.length%2===who
      return '<div class="et-score'+(active?' et-active':'')+'"><div class="et-label">'+icon(mark)+label+'</div><strong>'+game.scores[who]+'</strong><span class="et-last" title="'+action+'">'+action+'</span></div>'
    }
    const progress=Array.from({length:ROUNDS},(_,i)=>'<i class="'+(over()||i<round()-1?'et-past':i===round()-1?'et-now':'')+'"></i>').join('')
    scores.innerHTML=row(0,t('Toi','You'),'person')+row(1,'Iris','bot')+'<div class="et-turn"><strong>'+t('Tour ','Round ')+round()+'/7</strong>'+progress+'</div>'
  }
  function drawControls() {
    const result=evaluate(game.board,draft,lex)
    const action=(key,label,disabled=false)=>'<button type="button" data-do="'+key+'"'+(disabled?' disabled':'')+'>'+icon(key)+label+(key==='hint'?'<span>'+game.hints+'</span>':'')+'</button>'
    let title='',msg='',buttons=''
    if (question) {
      if (question==='exchange') {
        title=t('Échanger les six lettres ?','Swap all six tiles?')
        msg=t('Tu passes ce tour pour recevoir une nouvelle main.','You skip this turn to draw a new hand.')
      } else {
        title=t('Recommencer ?','Start over?')
        msg=t('La partie en cours sera perdue.','Your current game will be lost.')
      }
      buttons='<div class="et-confirm"><button class="et-no" data-do="cancel">'+t('Annuler','Cancel')+'</button><button class="et-yes" data-do="yes">'+t('Confirmer','Confirm')+'</button></div>'
    } else if (over()) {
      const diff=game.scores[0]-game.scores[1]
      title=diff===0?t('Égalité !','A tie!'):diff>0?t('Victoire !','You win!'):t('Iris gagne','Iris wins')
      msg=t('Ton score final','Your final score')+' · '+game.scores[0]+' pts'
      buttons='<button type="button" class="et-play" data-do="again">'+t('Rejouer','Play again')+'</button>'
    } else if (failed) {
      title=t('Lexique indisponible','Dictionary unavailable')
      msg=t('Ta partie est conservée.','Your game was saved.')
      buttons='<button type="button" class="et-play" data-do="retry">'+t('Réessayer','Retry')+'</button>'
    } else {
      title=busy()?t('Iris réfléchit…','Iris is thinking…'):t('À toi de jouer','Your turn')
      if (!lex) msg=t('Chargement du lexique…','Loading dictionary…')
      else if (busy()) {
        const last=game.history.at(-1)
        msg=last.word?last.word+' · +'+last.score+' pts':t('Ta nouvelle main est prête.','Your new tiles are ready.')
      }
      else if (note) msg=note
      else if (result.score) {
        title=result.words.join(' · ')
        msg=result.bonus?t('Bonus inclus','Bonus included')+' · +'+result.bonus+' pts':t('Mot valide','Valid word')
      } else if (draft.length) msg=result.error
      else if (selected>=0) msg=t('Touche la case où poser le ','Tap a square to place ')+game.racks[0][selected]+'.'
      else if (cursor!==-1) msg=t('Choisis tes lettres. Retouche la case pour tourner.','Choose your tiles. Tap the square again to turn.')
      else if (!game.history.length) msg=t('Pose une lettre près du ','Place a tile next to ')+game.board[CENTER]+'.'
      else msg=t('Relie ton mot à une lettre du plateau.','Connect your word to a letter on the board.')
      buttons='<button type="button" data-do="play" class="et-play"'+(result.error||busy()?' disabled':'')+'>'+icon('check')+t('Jouer','Play')+(result.score?' +'+result.score:'')+'</button>'+
        '<div class="et-actions">'+action('undo',t('Annuler','Undo'),!draft.length||busy())+action('shuffle',t('Mélanger','Shuffle'),busy())+action('hint',t('Indice','Hint'),!game.hints||!lex||busy())+action('exchange',t('Échanger','Swap'),!lex||busy())+'</div>'
    }
    const previous=controls.contains(document.activeElement)?document.activeElement.dataset.do:''
    controls.innerHTML='<div class="et-message" aria-live="polite"><strong'+(result.score?' class="et-ok"':'')+'>'+title+'</strong>'+msg+'</div>'+buttons
    if (previous && document.activeElement===document.body) controls.querySelector('[data-do="'+previous+'"]')?.focus({preventScroll:true})
  }
  function draw(pop) {
    drawScores()
    drawBoard(pop)
    drawControls()
  }
  function resetInput() {
    note=''; selected=-1; cursor=-1; direction=1
  }
  function place(index,pos,advance=false) {
    if (blocked() || pos<0 || occupied(pos) || !game.racks[0][index] || used(index)) return
    draft.push({index,pos,c:game.racks[0][index]})
    selected=-1
    cursor=-1
    if (advance) {
      let next=step(pos,direction)
      while (next!==-1 && occupied(next)) next=step(next,direction)
      cursor=next
    }
    note=''
    sound('tap')
    save()
    draw([pos])
  }
  function recall(index) {
    if (blocked()) return
    const tile=draft.find(t=>t.index===index)
    if (!tile) return
    draft=draft.filter(t=>t.index!==index)
    if (cursor!==-1) cursor=tile.pos
    selected=-1; note=''
    sound('tap')
    save()
    draw()
  }
  function chooseTile(i) {
    if (blocked()) return
    if (used(i)) return recall(i)
    if (cursor!==-1) return place(i,cursor,true)
    selected=selected===i?-1:i
    note=''
    sound('tap')
    draw()
  }
  function chooseCell(i) {
    if (blocked() || game.board[i]) return
    const tile=reserved(i)
    if (tile) return recall(tile.index)
    if (selected>=0) return place(selected,i)
    if (cursor===i) direction=10-direction
    cursor=i; note=''
    sound('tap')
    draw()
  }
  function assign(placement) {
    const result=[]
    for (const item of placement) {
      const index=game.racks[0].findIndex((c,i)=>c===item.c && !result.some(r=>r.index===i))
      result.push({c:item.c,pos:item.pos,index})
    }
    draft=result
  }
  function cpu() {
    if (!lex || !busy()) return
    clearTimeout(timer)
    timer=setTimeout(()=>{
      if (!alive || !busy()) return
      const move=findMove(game.board,game.racks[1],lex,false,seed?stream(seed+game.history.length):Math.random)
      play(game,move?.placement||[],lex)
      save()
      draw(game.history.at(-1).cells)
      if (over()) {
        sound(game.scores[0]>game.scores[1]?'win':'good')
        api.score(game.scores[0])
      } else sound('tap')
    },730)
  }
  function commit(exchange=false) {
    if (blocked() || !lex) return
    if (!exchange && !draft.length) return
    if (!play(game,exchange?[]:draft,lex)) return
    resetInput(); draft=[]
    save()
    draw()
    sound(exchange?'tap':'good')
    cpu()
  }
  function start() {
    game=newMatch(en,seed)
    resetInput(); draft=[]; question=''
    save()
    draw()
  }
  function act(key) {
    if (key==='retry') return loadLexicon()
    if (busy()) return
    if (key==='again'||(key==='restart'&&over())) return start()
    if (key==='cancel') {question='';return draw()}
    if (key==='yes') {
      const exchange=question==='exchange'
      question=''
      return exchange?commit(true):start()
    }
    if (blocked()) return
    if (key==='restart'||key==='exchange') {question=key;return draw()}
    if (key==='play') return commit()
    if (key==='undo') return recall(draft.at(-1)?.index)
    if (key==='hint' && lex && game.hints>0) {
      resetInput()
      const move=findMove(game.board,game.racks[0],lex,true)
      if (move) {game.hints--;assign(move.placement)}
      else note=t('Aucun mot trouvé. Échange ta main.','No word found. Try swapping your tiles.')
      save()
      draw(move?.cells)
      sound('tap')
    }
    if (key==='shuffle') {
      resetInput()
      const prev=draft
      shuffle(game.racks[0])
      assign(prev)
      sound('tap')
      save()
      draw()
    }
  }
  listen(wrap,'click',e=>{
    const button=e.target.closest('button')
    if (!button || button.disabled) return
    if (button.dataset.do) act(button.dataset.do)
    else if (button.dataset.index!==undefined) chooseTile(+button.dataset.index)
    else if (button.dataset.pos!==undefined) chooseCell(+button.dataset.pos)
  })
  function endDrag() {
    if (ghost) ghost.remove()
    el('.et-over')?.classList.remove('et-over')
    drag=null; ghost=null
  }
  listen(rack,'pointerdown',e=>{
    if (blocked()||!e.isPrimary||e.button!==0) return
    const key=e.target.closest('[data-index]')
    if (!key||used(+key.dataset.index)) return
    key.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,index:+key.dataset.index}
  })
  const hit=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-pos]')
  listen(rack,'pointermove',e=>{
    if (!drag||drag.id!==e.pointerId) return
    if (!ghost && Math.hypot(drag.x-e.clientX,drag.y-e.clientY)<9) return
    if (!ghost) {
      ghost=document.createElement('div')
      ghost.className='et-ghost'
      ghost.textContent=game.racks[0][drag.index]
      wrap.appendChild(ghost)
    }
    ghost.style.left=e.clientX+'px'
    ghost.style.top=e.clientY+'px'
    el('.et-over')?.classList.remove('et-over')
    const cell=hit(e)
    if (cell && grid.contains(cell) && !occupied(+cell.dataset.pos)) cell.classList.add('et-over')
  })
  listen(rack,'pointerup',e=>{
    if (!drag || drag.id!==e.pointerId) return
    if (ghost) {
      const cell=hit(e), index=drag.index
      // Ignore the synthesized click that follows this completed drag.
      const owner=rackButtons[index]
      const suppress=ev=>{ev.stopPropagation();ev.preventDefault()}
      owner.addEventListener('click',suppress,{once:true})
      setTimeout(()=>owner.removeEventListener('click',suppress),0)
      if (cell && grid.contains(cell)) place(index,+cell.dataset.pos)
    }
    endDrag()
  })
  listen(rack,'pointercancel',endDrag)
  listen(rack,'lostpointercapture',endDrag)
  listen(document,'keydown',e=>{
    if (e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented||!alive||!wrap.isConnected||
       (document.activeElement!==document.body && !wrap.contains(document.activeElement))||
       document.querySelector('dialog[open],[aria-modal="true"]:not([hidden])')) return
    if (e.key==='Escape') {
      if (root.classList.contains('is-full')) return
      if (question) return act('cancel')
      resetInput(); draft=[];save();draw()
      return
    }
    if (blocked()) return
    if (e.key==='Backspace') {e.preventDefault();return act('undo')}
    if (e.key==='Enter'&&(document.activeElement===document.body||grid.contains(document.activeElement))) {
      if (draft.length&&evaluate(game.board,draft,lex).score) {e.preventDefault();commit()}
      return
    }
    const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9}[e.key]
    if (d) {
      e.preventDefault()
      let p=cursor!==-1?cursor:grid.contains(document.activeElement)?+document.activeElement.dataset.pos:CENTER
      p=step(p,d)
      while (p!==-1 && occupied(p)) p=step(p,d)
      if (p!==-1) {
        if (selected>=0) return place(selected,p)
        direction=Math.abs(d)
        cursor=p
        note=''
        draw()
        boardButtons[p].focus({preventScroll:true})
      }
      return
    }
    const c=e.key.normalize('NFD')[0]?.toUpperCase()
    if (e.key.length!==1 || !validLetter(c)) return
    const index=game.racks[0].findIndex((letter,i)=>letter===c&&!used(i))
    if (index!==-1) {e.preventDefault(); chooseTile(index)}
  })
  async function loadLexicon() {
    if (lex) return cpu()
    failed=false
    drawControls()
    try {
      const response=await fetch(url,{signal:controller.signal})
      if (!response.ok) throw Error()
      const text=await response.text()
      if (!alive) return
      cached=lex=compile(text,en)
    } catch {
      if (!alive) return
      failed=true
    }
    draw()
    cpu()
  }
  save()
  draw()
  loadLexicon()
  return ()=>{alive=false;clearTimeout(timer);controller.abort();endDrag();wrap.remove()}
}
