// Prisme — falling clusters. Components split under gravity after a clear.
import {stickStyles,connectStick} from './stick.js?v=202'
const W=9,H=15, U=48, tint=['','#23d8d0','#fa658b','#ffb43e','#a782ff','#67d75f']
const forms=[[[0,0],[1,0],[0,1]],[[0,0],[0,1],[0,2]],[[0,0],[0,1],[1,1]],[[0,0],[1,0]],[[0,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[1,1]],[[0,1],[1,0],[1,1],[1,2],[2,1]]]
export function clusters(grid){
 const visited=new Set(), clear=new Set()
 let rows=0
 grid.forEach((row,y)=>{
  if(row.every(Boolean)){rows++;row.forEach((_,x)=>clear.add(y*W+x))}
  row.forEach((c,x)=>{
   const start=y*W+x
   if(!c||visited.has(start))return
   const group=[start];visited.add(start)
   for(const i of group){
    const a=i%W,b=Math.floor(i/W)
    for(const [u,v] of [[a,b-1],[a+1,b],[a,b+1],[a-1,b]]){
     const n=v*W+u
     if(grid[v]?.[u]===c&&!visited.has(n)){group.push(n);visited.add(n)}
    }
   }
   if(group.length>=5)for(const i of group)clear.add(i)
  })
 })
 return {clear,rows}
}
export function settle(grid,clear){
 const moves=[]
 for(let x=0;x<W;x++){
  let target=H-1
  for(let y=H-1;y>=0;y--){
   const c=grid[y][x]
   if(!c||clear.has(y*W+x))continue
   if(target!==y)moves.push({x,y,target,c})
   grid[target--][x]=c
  }
  while(target>=0)grid[target--][x]=0
 }
 return moves
}
const css=stickStyles+`
.pm{position:relative;isolation:isolate;border-radius:22px;overflow:hidden;min-height:410px;height:calc(100dvh - 151px);background:#101b40;color:#eef8ff;display:flex;align-items:center;justify-content:center;--u:min(5.8dvh,5.1vw,48px);gap:clamp(16px,3vw,60px);padding:10px;user-select:none;container-type:inline-size}
.pm:before,.pm:after{content:"";position:absolute;inset:0;z-index:-1}
.pm .pm-field{position:relative;width:min(56vw,calc((100dvh - 187px)*.6),470px);min-width:220px;border-radius:15px;box-shadow:0 0 0 2px #87dbff66,0 8px 55px #010619b0;overflow:hidden;touch-action:none}
.pm canvas{display:block;width:100%;height:auto}.pm-side{width:clamp(155px,17vw,224px);display:grid;gap:14px}
.pm h2{color:#fff;font-size:clamp(30px,4vw,60px);letter-spacing:-.05em;line-height:1;font-weight:840}.pm h2 em{font-style:normal;color:#74fff4}
.pm-record,.pm-forecast{border:1px solid #ffffff25;background:#0b153c92;padding:14px 18px;border-radius:17px}
.pm .pm-side small{font-weight:550;display:block;color:#cad9ff;font-size:.95rem}
.pm strong{font-variant-numeric:tabular-nums;font-size:clamp(24px,2.4vw,40px);display:block;line-height:1.2;color:#85fff5}
.pm .pm-level{font-size:1.05rem;margin-top:8px;font-weight:650}
.pm .pm-forecast canvas{max-width:145px;margin:auto}.pm p{font-size:1rem;line-height:1.36;color:#e4ebff}.pm button{border:1px solid #ffffff33;font-weight:700;color:#fff;padding:11px 8px;border-radius:14px;background:#ffffff14;cursor:pointer;touch-action:none}
.pm button:hover,.pm button:active{background:#ffffff33}.pm button:active{transform:translateY(1px)}
.pm-curtain{position:absolute;inset:0;display:grid;place-content:center;text-align:center;padding:8%;background:linear-gradient(180deg,#07112c22,#080d30ef 44%,#080d30ae);gap:15px}.pm .pm-curtain h3{color:white;font-size:clamp(25px,3vw,38px);font-weight:800;line-height:1.04}.pm .pm-curtain p{margin:0 auto;max-width:255px}
.pm .pm-curtain button{color:#082043;background:#72f5e6;border:none;border-bottom:4px solid #29abaf;min-width:130px;justify-self:center;padding:12px 24px;font-size:1.08rem}
.pm [hidden]{display:none}.pm-keys{display:flex;gap:6px;max-width:380px;justify-content:center}.pm-keys button{font-size:1.27rem;flex:1;min-width:0;padding:9px 0}
.pm .pm-popup{pointer-events:none;position:absolute;left:0;right:0;top:44%;text-align:center;font-size:clamp(18px,2.6vw,32px);font-weight:850;text-shadow:0 2px 6px #07112c,0 2px 10px #07112c;color:#fff7be}
@media(max-height:680px){.pm-caption{display:none}.pm .pm-forecast canvas{max-width:92px}.pm-side{gap:7px}.pm .pm-forecast,.pm .pm-record{padding:9px 13px}}
@media(max-width:655px) and (orientation:portrait){
.pm{flex-direction:column;justify-content:center;gap:10px;min-height:480px;height:calc(100dvh - 124px);padding:8px;border-radius:16px}
.pm .pm-field{width:min(88vw,calc((100dvh - 292px)*.6));min-width:182px}
.pm-side{display:contents}.pm h2,.pm-caption,.pm .pm-forecast small{display:none}.pm-record{order:-2;margin-right:auto;border:0;background:transparent;padding:0 6px;height:54px}.pm .pm-record small{display:none}.pm .pm-level{font-size:.87rem;margin-top:0}.pm .pm-forecast{order:-1;position:absolute;left:50%;transform:translate(-50%,0);top:calc(50% - min(73.34vw,(100dvh - 292px)/2) - 62px);padding:0 4px;width:78px;border:0;background:transparent}
.pm .pm-pause{position:absolute;right:9px;top:calc(50% - min(73.34vw,(100dvh - 292px)/2) - 56px);font-size:.88rem}.pm-keys{width:100%;order:3}.pm-keys button{font-size:1.45rem;padding:10px 0}
}
@media(max-height:530px) and (orientation:landscape){.pm{height:94dvh;min-height:290px}.pm .pm-field{min-width:156px;width:min(48vw,52dvh)}.pm h2,.pm-forecast small{display:none}.pm-side{width:210px}.pm .pm-forecast{padding:0}.pm .pm-record{padding:6px 12px}.pm .pm-level{margin-top:0}.pm-keys button{padding:5px 0}}
.stage.is-full .pm{min-height:0;height:var(--game-h);border-radius:0;padding:10px;overflow:hidden}
.stage.is-full .pm .pm-field{flex:none;min-width:0;width:min(56vw,calc((var(--game-h) - 22px)*.6),620px)}
.stage.is-full .pm .pm-side{width:clamp(236px,22vw,300px)}
.stage.is-full .pm .pm-keys button,.stage.is-full .pm .pm-pause{min-height:44px}
.pm .pm-keys button{touch-action:none;-webkit-touch-callout:none}
@media(any-pointer:coarse){.pm .pm-caption{display:none}}
@media(max-width:655px) and (orientation:portrait){
 .stage.is-full .pm{
   display:grid;grid-template-columns:1fr minmax(48px,78px) 1fr;grid-template-rows:54px auto 50px;
   align-content:center;justify-items:center;gap:8px 0;padding:8px
 }
 .stage.is-full .pm .pm-field{grid-area:2/1/3/4;width:min(100%,calc((var(--game-h) - 138px)*.6))}
 .stage.is-full .pm .pm-keys{grid-area:3/1/4/4;max-width:460px}
 .stage.is-full .pm .pm-keys button{height:50px;line-height:1}
 .stage.is-full .pm .pm-record{grid-area:1/1;display:grid;align-content:center}
 .stage.is-full .pm .pm-record strong{font-size:clamp(21px,6.6cqw,29px)}
 .stage.is-full .pm .pm-forecast{grid-area:1/2;position:static;transform:none;width:100%;padding:0 3px}
 .stage.is-full .pm .pm-pause{grid-area:1/3;position:static;justify-self:end;padding:9px;font-size:15px}
}
@media(max-height:590px) and (orientation:landscape){
 .stage.is-full .pm{padding:5px;gap:clamp(12px,4vw,36px)}
 .stage.is-full .pm .pm-field{width:min(47vw,calc((var(--game-h) - 12px)*.6))}
 .stage.is-full .pm .pm-side{gap:7px;grid-template-columns:1fr 1fr}
 .stage.is-full .pm .pm-side h2,.stage.is-full .pm .pm-caption,.stage.is-full .pm .pm-forecast small{display:none}
 .stage.is-full .pm .pm-record,.stage.is-full .pm .pm-forecast{padding:5px;align-content:center;text-align:center}
 .stage.is-full .pm .pm-forecast canvas{max-width:94px}
 .stage.is-full .pm .pm-record strong{font-size:23px}
 .stage.is-full .pm .pm-record .pm-level{margin-top:0;font-size:14px}
 .stage.is-full .pm .pm-keys,.stage.is-full .pm .pm-pause{grid-column:1/-1}
 .stage.is-full .pm .pm-keys button{font-size:21px;padding:8px 0}
 .stage.is-full .pm .pm-curtain{gap:10px;padding:5%}
 .stage.is-full .pm .pm-curtain h3{font-size:22px}
 .stage.is-full .pm .pm-curtain p,.stage.is-full .pm .pm-curtain button{font-size:15px}
 .stage.is-full .pm .pm-curtain button{padding:9px;min-height:44px}
}
.pm:before{background:radial-gradient(ellipse at 38% -5%,#36658488,transparent 58%),radial-gradient(ellipse at 100% 80%,#673a6866,transparent 60%),linear-gradient(145deg,#141b38,#0d1231 62%,#161536)}
.pm:after{background:radial-gradient(circle,#fffbd4a8 1px,transparent 1.6px) center/139px 107px,radial-gradient(circle,#add6ff85 .9px,transparent 1.3px) center/81px 97px,radial-gradient(circle,#ffdc9775 .8px,transparent 1.4px) center/211px 139px;opacity:.76;filter:none}
.pm .pm-field{box-shadow:0 0 0 1px #ffedc9,0 0 0 3px #906744,0 0 0 5px #0f1730,0 12px 35px #02041bb0}
.pm .pm-curtain{background:linear-gradient(180deg,#121b3942,#0e122e00 10%,#0b113191 21%,#0b1131f5 38%,#080d30f5 63%,#080d3080 80%,#080d300c);gap:clamp(10px,1.55dvh,20px)}
.pm .pm-curtain h3,.pm h2{font-family:Lilita,Outfit,sans-serif;font-weight:400;color:#fff4d8;letter-spacing:-.02em;text-shadow:0 2px #ad7549,0 4px #5c3951,0 6px 12px #080f2c}
.pm .pm-curtain h3{font-size:clamp(34px,6dvh,70px)}
.pm .pm-curtain p{font-size:min(1.04rem,17px);text-wrap:balance;color:#e3eaff}
.pm .pm-curtain button{background:linear-gradient(#fff5ba,#ffd16e 52%,#f4af49);color:#362341;box-shadow:inset 0 2px #fffbd9,inset 0 0 0 1px #ffeba2,0 6px 18px #02081496;border-bottom:4px solid #aa5a33;border-radius:26px}
.pm .pm-curtain button:hover{filter:brightness(1.09)}
.pm .pm-keys button,.pm .pm-pause{background:linear-gradient(155deg,#334b73,#272650);box-shadow:inset 0 1px #fff3,0 3px #070d27,0 6px 9px #08091a66}
.pm .pm-keys button[data-pm="drop"]{color:#ffe7ab}
.pm .pm-record strong{color:#ffe7aa}
.pm .pm-crest{justify-self:center;width:clamp(90px,18dvh,180px);height:auto;filter:drop-shadow(0 5px 15px #3573bd80)}
.pm .pm-lesson{display:none}
.pm .pm-field:has(.pm-crest)~.pm-side h2{visibility:hidden}
@media(any-pointer:coarse) and (min-height:705px){
 .pm .pm-curtain .pm-lesson{display:block;color:#a6e8ed;font-size:14px;max-width:210px}
}
.pm .pm-popup:not(:empty){width:max-content;margin:auto;padding:.22em .55em;background:#081235de;border:1px solid #ffe4a875;border-radius:1em}
@media(min-height:600px) and (prefers-reduced-motion:no-preference){
 .pm .pm-crest{animation:pm-hover 4s ease-in-out infinite}
 .pm .pm-popup:not(:empty){animation:pm-gain .73s ease-out both}
 @keyframes pm-hover{50%{transform:translateY(-5px)}}
 @keyframes pm-gain{0%{opacity:0;transform:translateY(12px) scale(.8)}20%{opacity:1}90%{opacity:1}100%{opacity:0;transform:translateY(-22px)}}
}
@media(max-height:620px){
 .pm .pm-crest{display:none}
 .pm .pm-curtain h3{font-size:clamp(25px,6dvh,36px)}
 .pm .pm-curtain p{font-size:15px}
}
/* On touch screens, reserve separate space for the two thumbs and the field. */
.pm .pm-stick,.pm .pm-keys button small{display:none}
.stage .pm.pm-touch{
 --stick-size:clamp(88px,min(27vw,13.4dvh),148px);--stick-accent:#7df2ee;
 display:grid;container-type:size;grid-template-columns:1fr clamp(60px,19vw,108px) 1fr;
 grid-template-rows:clamp(47px,7dvh,85px) minmax(0,1fr) var(--stick-size);
 gap:12px 0;padding:10px 12px 14px;place-items:center
}
.stage .pm.pm-touch .pm-side{display:contents}
.stage .pm.pm-touch .pm-side h2,.stage .pm.pm-touch .pm-caption,
.stage .pm.pm-touch .pm-keys button:is([data-pm=left],[data-pm=right],[data-pm=down]){display:none}
.stage .pm.pm-touch .pm-field{grid-area:2/1/3/4;min-width:0;width:auto;height:min(100%,166cqw);aspect-ratio:3/5}
.stage .pm.pm-touch .pm-record{grid-area:1/1;justify-self:start;margin:0;height:auto;border:0;background:none;text-align:left;padding:0 6px}
.stage .pm.pm-touch .pm-record strong{font-size:clamp(19px,6cqw,35px)}
.stage .pm.pm-touch .pm-level{font-size:clamp(12px,3.8cqw,17px);margin:0}
.stage .pm.pm-touch .pm-forecast{grid-area:1/2;position:static;transform:none;width:100%;border:0;background:none;padding:0;max-width:9dvh}
.stage .pm.pm-touch .pm-side small{display:none}
.stage .pm.pm-touch .pm-pause{position:static;grid-area:1/3;justify-self:end;padding:8px;min-height:44px;font-size:clamp(14px,4cqw,17px)}
.stage .pm.pm-touch .pm-stick{display:block;grid-area:3/1;justify-self:start}
.stage .pm.pm-touch .pm-keys{grid-area:3/2/4/4;justify-self:end;align-items:center;width:auto;gap:clamp(8px,2vw,16px)}
.stage .pm.pm-touch .pm-keys button{
 flex:none;display:grid;place-items:center;align-content:center;gap:2px;line-height:1;
 width:clamp(61px,18.5cqw,84px);height:clamp(61px,18.5cqw,84px);padding:0;
 font-size:clamp(26px,7cqw,35px);border-radius:26%;color:#eafaff;
 background:linear-gradient(150deg,#495e98,#252954);box-shadow:inset 0 2px #c9fcff42,0 4px #0e0e27,0 6px 12px #070d2780
}
.stage .pm.pm-touch .pm-keys button[data-pm=drop]{background:linear-gradient(#fff4b6,#ffc963);color:#32234a;box-shadow:inset 0 2px white,0 4px #a75927,0 6px 12px #070d2780}
.stage .pm.pm-touch .pm-keys button small{display:block;font-size:clamp(12px,3.35cqw,15px);font-weight:750;color:inherit}
.stage .pm.pm-touch .pm-keys button:active{transform:translateY(3px);filter:brightness(1.16)}
.pm-touch .pm-field{container-type:size}
@container (max-height:405px){
 .pm-touch .pm-curtain .pm-crest{display:none}
 .pm-touch .pm-curtain{gap:10px;padding:5%}
 .pm-touch .pm-curtain p{font-size:15px}
}
@container (max-height:315px){.pm-touch .pm-curtain .pm-lesson{display:none}}
@media(orientation:landscape) and (min-width:420px){
 .stage .pm.pm-touch{
   --stick-size:clamp(88px,min(14vw,28dvh),148px);
   grid-template-columns:1fr auto 1fr;grid-template-rows:auto minmax(0,1fr) var(--stick-size);
   padding:10px clamp(12px,3.5vw,58px) 14px;gap:10px clamp(12px,2vw,28px)
 }
 .stage .pm.pm-touch .pm-field{grid-area:1/2/4/3;width:min(60cqh,calc(100cqw - clamp(270px,37cqw,420px)));height:auto}
 .stage .pm.pm-touch .pm-record{grid-area:1/1/3/2;align-self:start;padding:5px}
 .stage .pm.pm-touch .pm-forecast{grid-area:2/3;justify-self:end;max-width:min(100%,22dvh,142px)}
 .stage .pm.pm-touch .pm-record small,.stage .pm.pm-touch .pm-forecast small{display:block}
 .stage .pm.pm-touch .pm-keys{grid-area:3/3;gap:clamp(7px,1.3vw,16px)}
 .stage .pm.pm-touch .pm-keys button{width:clamp(55px,8cqw,84px);height:clamp(55px,8cqw,84px)}
 .stage .pm.pm-touch .pm-keys button small{font-size:clamp(11px,1.5cqw,15px)}
}
@media(orientation:landscape) and (min-width:420px) and (max-width:499px){
 .stage .pm.pm-touch{padding:10px 8px 14px;gap:8px}
 .stage .pm.pm-touch .pm-field{width:min(60cqh,calc(100cqw - 246px))}
 .stage .pm.pm-touch .pm-keys button{width:52px;height:53px}
}
@media(orientation:landscape) and (max-height:450px){
 .stage .pm.pm-touch .pm-forecast small{display:none}
 .stage .pm.pm-touch .pm-record strong{font-size:24px}
 .stage .pm.pm-touch .pm-keys button{font-size:26px}
}
`
// Fixed lighting. Bake the cabochons and their cuts once at twice board resolution.
function cutGem(v){
 const tile=document.createElement('canvas')
 tile.width=tile.height=U*2
 const c=tile.getContext('2d')
 c.scale(2,2)
 const color=tint[v],deep=['','#006383','#a8164c','#b34710','#5234a2','#22724f'][v]
 const grad=c.createLinearGradient(8,0,34,47)
 for(const [p,col] of [[0,'#fff'],[.11,color],[.57,deep],[.85,color],[1,deep]])grad.addColorStop(p,col)
 const ring=(a,b)=>[[b,a],[48-b,a],[48-a,b],[48-a,48-b],[48-b,48-a],[b,48-a],[a,48-b],[a,b]]
 function face(ps,col,border,w=1){
  c.beginPath()
  for(const p of ps)c.lineTo(...p)
  c.closePath()
  if(col){c.fillStyle=col;c.fill()}
  if(border){c.strokeStyle=border;c.lineWidth=w;c.stroke()}
 }
 const outer=ring(1.7,9),inner=ring(8.5,14)
 c.lineJoin='round'
 face(outer,grad,'#030125',3)
 const lights=['#fff9','#fff4','#05053942','#130d4669','#190c3d66','#ffd6ab53','#ffffff55','#fff9']
 for(let i=0;i<8;i++){
  const n=(i+1)%8
  face([outer[i],outer[n],inner[n],inner[i]],lights[i])
  face([outer[i],inner[n],inner[i]],i%2?'#07143e25':'#ffffff21')
 }
 const body=c.createRadialGradient(31,35,3,23,22,22)
 body.addColorStop(0,'#fff5d8');body.addColorStop(.33,color);body.addColorStop(1,deep)
 face(inner,body,'#05113988',1.3)
 face([inner[0],inner[1],inner[2],[39,17],[9,27],inner[7]],'#ffffff41')
 face(outer,null,'#ffffff8a',1)
 face([outer[0],outer[1],[35,3.8],[11,4.2]],'#ffffffcc')
 face([outer[4],outer[5],[11,45.3],[32,44.5]],color)
 const stamp=new Path2D()
 if(v===1)stamp.arc(24,24,6.6,0,Math.PI*2)
 else if(v===2)stamp.roundRect(18,18,12,12,1.3)
 else if(v===3){stamp.moveTo(24,16);stamp.lineTo(31.5,30);stamp.lineTo(16.5,30);stamp.closePath()}
 else if(v===4){stamp.moveTo(24,15);stamp.lineTo(32,24);stamp.lineTo(24,33);stamp.lineTo(16,24);stamp.closePath()}
 else{stamp.rect(21.3,16.3,5.4,15.4);stamp.rect(16.3,21.3,15.4,5.4)}
 c.translate(0,1.4);c.fillStyle='#fffee19e';c.fill(stamp)
 c.translate(0,-1.4);c.fillStyle='#061335a9';c.fill(stamp)
 c.fillStyle='#fff';c.beginPath();c.ellipse(9.4,5.3,2.4,1.05,-.51,0,Math.PI*2);c.fill()
 return tile
}
function vault(){
 const tile=document.createElement('canvas')
 tile.width=W*U;tile.height=H*U
 const c=tile.getContext('2d')
 const light=c.createRadialGradient(216,112,12,226,240,502)
 light.addColorStop(0,'#1c3559');light.addColorStop(.57,'#101d39');light.addColorStop(1,'#0e122c')
 c.fillStyle=light;c.fillRect(0,0,tile.width,tile.height)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  c.beginPath();c.roundRect(x*U+1,y*U+1,U-2,U-2,5)
  c.fillStyle=(x+y)%2?'#7398fe0a':'#7398fe14';c.fill()
  c.strokeStyle='#c9dcff0f';c.stroke()
  if(x&&y&&x%3===0&&y%3===0){
   c.save();c.translate(x*U,y*U);c.rotate(Math.PI/4);c.fillStyle='#ffd9a34d';c.fillRect(-2,-2,4,4);c.restore()
  }
 }
 return tile
}
export function mount(el,api){
 const t=(fr,en)=>api.lang==='en'?en:fr
 const name=t('Prisme','Prism'),intro=t('Complète une ligne ou relie cinq gemmes de même couleur.','Fill a row or connect five gems of the same color.')
 const buttons=[['left','←',t('Gauche','Left')],['rotate','↻',t('Tourner','Rotate')],['down','↓',t('Descendre','Down')],['drop','⤓',t('Poser','Drop')],['right','→',t('Droite','Right')]]
 el.innerHTML=`<style>${css}</style><div class="pm"><div class="pm-field"><canvas width="864" height="1440" tabindex="-1" aria-label="${name}"></canvas><div class="pm-popup" aria-live="polite"></div><div class="pm-curtain"></div></div><div class="pm-side">
 <h2><em>✦</em> ${name}</h2><div class="pm-record"><small>Score</small><strong>0</strong><div class="pm-level"></div></div>
 <div class="pm-forecast"><small>${t('À suivre','Next')}</small><canvas width="216" height="156"></canvas></div>
 <p class="pm-caption">${t('↑ Tourner · ↓ Descendre','↑ Rotate · ↓ Move down')}<br>${t('Espace pour poser','Space to drop')}</p>
 <div class="pm-stick"></div>
 <div class="pm-keys">${buttons.map(([k,a,b])=>`<button data-pm="${k}" aria-label="${b}" title="${b}">${a}<small>${b}</small></button>`).join('')}</div>
 <button class="pm-pause"></button></div></div>`
 const $=s=>el.querySelector(s),field=$('.pm-field'),board=$('.pm-field canvas'),c=board.getContext('2d'),nc=$('.pm-forecast canvas').getContext('2d'),overlay=$('.pm-curtain'),pauseBtn=$('.pm-pause'),popup=$('.pm-popup')
 const listeners=new AbortController(),on=(a,n,f)=>a.addEventListener(n,f,{signal:listeners.signal})
 let seed,grid,current,next,px,py,mode,paused,points,level,num,chain,fall,wait,marks,moves,hold,touch,frame,stamp,dirty,notice,lockDelay
 const coarse=matchMedia('(any-pointer:coarse)')
 function fitControls(){$('.pm').classList.toggle('pm-touch',coarse.matches||navigator.maxTouchPoints>0)}
 on(coarse,'change',fitControls);fitControls()
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 const gems=tint.map((_,i)=>i?cutGem(i):null),base=vault(),shards=[]
 c.scale(2,2)
 function crystal(ctx,x,y,v,alpha=1){
  ctx.globalAlpha=alpha
  ctx.drawImage(gems[v],x*U,y*U,U,U)
  ctx.globalAlpha=1
 }
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function piece(){
  const form=forms[Math.floor(random()*forms.length)],a=1+Math.floor(random()*5),b=1+(a+Math.floor(random()*4))%5
  return form.map(([x,y],i)=>[x,y,i%3===1?b:a])
 }
 const width=blocks=>1+Math.max(...blocks.map(p=>p[0])),height=blocks=>1+Math.max(...blocks.map(p=>p[1]))
 function fits(x,y,blocks=current){return blocks.every(([i,j])=>x+i>=0&&x+i<W&&y+j>=0&&y+j<H&&!grid[y+j][x+i])}
 function target(){let y=py;while(fits(px,y+1))y++;return y}
 function score(n){
  points=Math.min(999999,points+n)
  $('strong').textContent=points.toLocaleString(api.lang)
  $('.pm-level').textContent=t('Niveau ','Level ')+level
 }
 function announce(title,caption,btn,fn){
  const crest=`<svg class="pm-crest" aria-hidden="true" viewBox="0 0 160 72">
   <path fill="none" stroke="#eac484" d="M3 37H40M120 37H157M24 33H39M121 33H136M46 35A34 34 0 1 1 114 35A34 34 0 1 1 46 35Z" opacity=".8"/>
   <path fill="#ffe2a2" d="m27 19 2 5 5 1-5 2-2 5-2-5-5-2 5-1Zm103 21 2 5 5 1-5 2-2 5-2-5-5-2 5-1Z"/>
   <path fill="#52dce2" stroke="#ffe0a2" stroke-width="2.5" stroke-linejoin="round" d="M44 28 59 12H101L116 28 80 66Z"/>
   <path fill="#b0ffff" d="M45 28 60 13 67 28 80 13 94 28 101 13 115 28Z"/>
   <path fill="#1e6bc9" d="M45 28H67L80 65ZM80 13H101L94 28Z"/>
   <path fill="#5654ba" d="M115 28H94L80 65Z"/>
   <path fill="#349ddb" d="M94 28H80V65Z"/>
   <path fill="white" d="M60 13H80L67 28ZM67 17 70 25 80 28 70 31 67 40 65 31 55 28 65 25Z"/>
  </svg>`
  const lesson=t('Joystick à gauche pour déplacer ou descendre. Tourne et pose à droite.','Move left, right or down with the joystick. Rotate and drop on the right.')
  overlay.hidden=false;overlay.innerHTML=`${mode==='intro'?crest:''}<h3>${title}</h3><p>${caption}</p>${mode==='intro'?`<p class="pm-lesson">${lesson}</p>`:''}<button>${btn}</button>`
  overlay.querySelector('button').onclick=fn
 }
 function spawn(){
  current=next;next=piece();px=Math.floor((W-width(current))/2);py=0;chain=fall=lockDelay=0
  nc.clearRect(0,0,216,156)
  for(const [x,y,v]of next)crystal(nc,x+(4.5-width(next))/2,y+(3.25-height(next))/2,v)
  if(!fits(px,0)){
   mode='end';hold=null;pauseBtn.disabled=true;popup.textContent=''
   api.score(points);api.sound('bad')
   announce(t('Vitrail terminé','Mosaic complete'),points.toLocaleString(api.lang)+t(' points',' points'),t('Rejouer','Play again'),start)
  }else mode='fall'
  dirty=true
 }
 function reset(){
  shards.length=0
  grid=Array.from({length:H},()=>Array(W).fill(0));seed=api.seed||Math.floor(Math.random()*4294967296)
  paused=false;level=1;num=points=notice=0;popup.textContent='';marks=new Set();moves=[];hold=touch=null;pauseBtn.disabled=false
  pauseBtn.textContent='Ⅱ  Pause';next=piece();score(0);spawn()
 }
 function start(){
  reset();overlay.hidden=true;stamp=performance.now();api.sound('tap');board.focus({preventScroll:true})
  if(!el.classList.contains('is-full')&&$('.pm').getBoundingClientRect().bottom>innerHeight+2)el.scrollIntoView({block:'nearest',behavior:'instant'})
 }
 function check(){
  const {clear,rows}=clusters(grid)
  if(!clear.size){spawn();return}
  chain++;marks=clear;mode='clear';wait=190
  if(!reduced)for(const i of clear){
   const x=i%W,y=Math.floor(i/W)
   for(let j=0;j<4&&shards.length<72;j++){
    const a=1.57*j+i*2.39
    shards.push({x:(x+.5)*U,y:(y+.5)*U,dx:Math.sin(a)*55,dy:Math.cos(a)*53-52,color:j===0?'#fff':tint[grid[y][x]],age:0})
   }
  }
  const bonus=(clear.size*25+rows*175)*chain
  score(bonus);api.sound(chain>1?'win':'good')
  popup.textContent=(chain>1?t('Cascade ×','Chain ×')+chain+'   ':'')+'+'+bonus;notice=750
 }
 function lock(){
  for(const [x,y,v]of current)grid[py+y][px+x]=v
  num++;level=Math.min(13,1+Math.floor(num/10));score(current.length*3)
  current=null;hold=touch=null;stick.reset();api.sound('tap');check();dirty=true
 }
 function action(k){
  if(mode!=='fall'||paused)return
  dirty=true
  if(k==='drop'){py=target();lock();return}
  if(k==='rotate'){
   const r=current.map(([x,y,v])=>[height(current)-1-y,x,v])
   for(const [dx,dy] of [[0,0],[-1,0],[1,0],[0,-1],[-2,0],[2,0],[0,-2]])if(fits(px+dx,py+dy,r)){current=r;px+=dx;py+=dy;api.sound('tap');break}
  }else if(k==='down'){if(fits(px,py+1)){py++;fall=0}else lock()}
  else{const x=px+(k==='left'?-1:1);if(fits(x,py))px=x}
 }
 function toggle(){
  if(mode==='end'||mode==='intro')return
  paused=!paused;hold=touch=null;stick.reset();overlay.hidden=!paused
  pauseBtn.textContent=paused?t('Reprendre','Resume'):'Ⅱ  Pause'
  if(paused)announce('Pause',intro,t('Reprendre','Resume'),toggle)
  else stamp=performance.now()
 }
 // A secondary finger doesn't synthesize a click while the stick is held.
 on(pauseBtn,'pointerdown',e=>{if(e.button===0&&!pauseBtn.disabled){e.preventDefault();toggle()}})
 on(pauseBtn,'click',e=>{if(!e.detail)toggle()})
 function draw(){
  dirty=false
  c.drawImage(base,0,0)
  const moving=new Set(moves.map(m=>m.target*W+m.x))
  grid.forEach((row,y)=>row.forEach((v,x)=>{
   const i=y*W+x
   if(v&&!moving.has(i))crystal(c,x,y,v)
   if(marks.has(i)){c.fillStyle='rgba(255,255,255,'+(.78*Math.sin(wait/190*Math.PI))+')';c.fillRect(x*U,y*U,U,U)}
  }))
  for(const m of moves)crystal(c,m.x,m.y+(m.target-m.y)*(1-wait/155)**2,m.c)
  if(mode==='intro'){
   c.save();c.translate(W*U/2,272)
   for(const radius of [235,226,194]){
    c.beginPath();c.arc(0,0,radius,Math.PI,2*Math.PI)
    c.lineWidth=radius===235?2.3:1.2;c.strokeStyle='#ffdc956e';c.stroke()
   }
   for(let i=-14;i<=14;i++){
    c.save();c.rotate(i*Math.PI/31)
    c.fillStyle=i%3?'#ffe9ac73':'#ffdf9a'
    c.fillRect(-1,-226,2,i%3?7:13)
    if(i%3===0){c.translate(0,-195);c.rotate(Math.PI/4);c.fillRect(-4,-4,8,8)}
    c.restore()
   }
   c.restore()
  }else if(mode==='fall'){
   const dest=target()
   for(const [x,y,v]of current){if(dest>py)crystal(c,px+x,dest+y,v,.33);crystal(c,px+x,py+y,v)}
  }
  for(const p of shards){
   const t=p.age/520,r=6*(1-t)
   c.save();c.translate(p.x+t*p.dx,p.y+t*p.dy+75*t*t);c.rotate(t*6+p.dx)
   c.fillStyle=p.color;c.fillRect(-r,-r,r*2,r*2)
   c.fillStyle='#fffd';c.fillRect(-r,-r,r*2,r*.46);c.restore()
  }
 }
 function update(time){
  const dt=Math.max(0,Math.min(time-stamp,70));stamp=time
  if(!paused){
   if(shards.length){
    dirty=true
    for(let i=shards.length-1;i>=0;i--)if((shards[i].age+=dt)>520)shards.splice(i,1)
   }
   if(notice>0){notice-=dt;if(notice<=0)popup.textContent=''}
   if(mode==='fall'){
    if(hold&&(hold.ms-=dt)<=0){hold.ms=hold.k==='down'?53:83;action(hold.k)}
    if(mode==='fall'){
     if(fits(px,py+1)){
      lockDelay=0;fall+=dt
      if(fall>=Math.max(165,850-(level-1)*60)){py++;dirty=true;fall=0}
     }else if((lockDelay+=dt)>350)lock()
    }
   }else if(mode==='clear'||mode==='settle'){
    dirty=true;wait=Math.max(0,wait-dt)
    if(!wait){
     if(mode==='clear'){moves=settle(grid,marks);marks=new Set();mode='settle';wait=155}
     else{moves=[];check()}
    }
   }
  }
  if(dirty)draw()
  frame=requestAnimationFrame(update)
 }
 const keys={ArrowUp:'rotate',KeyX:'rotate',ArrowLeft:'left',ArrowRight:'right',ArrowDown:'down',Space:'drop'}
 function press(k,id){
  const piece=current
  action(k)
  // Soft drop can lock the gem and spawn the next one in this same call.
  if(current===piece&&['left','right','down'].includes(k)&&mode==='fall'&&!paused)hold={k,id,ms:175}
 }
 let direction=''
 const stick=connectStick($('.pm-stick'),{
  axis:'xy',directions:'three',label:t('Déplacer à gauche, à droite ou vers le bas','Move left, right or down'),
  enabled:()=>mode==='fall'&&!paused,
  onMove(x,y){
   // Hysteresis keeps a thumb resting near a diagonal from firing extra steps.
   const side=Math.abs(x),threshold=direction ? .14 : .24
   let next=''
   if(y>threshold&&y>side*(direction==='down' ? .8 : 1.26))next='down'
   else if(side>threshold&&side>-y*.85)next=x<0?'left':'right'
   if(direction===next)return
   direction=next
   if(hold?.id==='stick')hold=null
   if(next)press(next,'stick')
  }
 })
 on(window,'keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||document.querySelector('dialog[open]')||e.target.matches?.('input,select,textarea'))return
  if(e.code==='KeyP'){if(!e.repeat)toggle();return}
  if(!keys[e.code]||paused)return
  if(e.code==='Space'&&['end','intro'].includes(mode)){e.preventDefault();if(!e.repeat)start();return}
  if(mode!=='fall')return
  e.preventDefault();if(!e.repeat)press(keys[e.code],e.code)
 })
 on(window,'keyup',e=>{if(hold?.id===e.code)hold=null})
 on(window,'blur',()=>{if(!paused)toggle()})
 on(document,'visibilitychange',()=>{if(document.hidden&&!paused)toggle()})
 const observer=new MutationObserver(()=>{if(document.querySelector('dialog[open]')&&!paused)toggle()})
 observer.observe(document.querySelector('#modal')||document.body,{attributes:true,attributeFilter:['open']})
 for(const b of el.querySelectorAll('[data-pm]')){
  on(b,'pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(b.dataset.pm,e.pointerId)})
  for(const name of ['pointerup','pointercancel','lostpointercapture'])on(b,name,e=>{if(hold?.id===e.pointerId)hold=null})
  on(b,'click',e=>{if(!e.detail)action(b.dataset.pm)})
 }
 on(board,'pointerdown',e=>{if(mode!=='fall'||paused||touch||e.button!==0)return;board.setPointerCapture(e.pointerId);touch={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,moved:false,piece:current}})
 on(board,'pointermove',e=>{
  if(touch?.id!==e.pointerId||touch.piece!==current||!board.clientWidth)return
  const step=board.clientWidth/W
  while(Math.abs(e.clientX-touch.last)>=step*.76){const d=Math.sign(e.clientX-touch.last);action(d>0?'right':'left');touch.moved=true;touch.last+=step*d}
 })
 on(board,'pointerup',e=>{
  if(touch?.id!==e.pointerId)return
  if(touch.piece===current){
   const dy=e.clientY-touch.y
   if(dy>board.clientWidth*.17)action('drop')
   else if(!touch.moved)action('rotate')
  }
  touch=null
 })
 for(const name of ['pointercancel','lostpointercapture'])on(board,name,e=>{if(touch?.id===e.pointerId)touch=null})
 reset();mode='intro';pauseBtn.disabled=true
 for(let x=0;x<W;x++)for(let y=0;y<[3,4,2,1,1,0,2,4,3][x];y++)grid[H-1-y][x]=1+(x*2+y*3)%5
 announce(name,intro,t('Jouer','Play'),start)
 stamp=performance.now();draw();frame=requestAnimationFrame(update)
 return ()=>{cancelAnimationFrame(frame);listeners.abort();stick.destroy();observer.disconnect();el.replaceChildren()}
}
