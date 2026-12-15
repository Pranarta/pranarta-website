// Fixed-step arcade derby. The car follows the direction of the stick, with lateral slip.
const css=`
.ca{background:#191d27;color:white;max-width:1230px;margin:auto;border-radius:20px;overflow:hidden;position:relative;isolation:isolate;touch-action:none;user-select:none;container-type:inline-size}
.ca canvas{width:100%;display:block}
.ca .dash{position:absolute;top:0;left:0;right:0;padding:13px 20px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;background:linear-gradient(180deg,#0f141fdf 55%,transparent);pointer-events:none;gap:12px;padding-bottom:30px}
.ca .meter{height:12px;max-width:180px;background:#1a2131;transform:skew(-10deg);border:1px solid #fff9;border-radius:3px;margin:2px 0;overflow:hidden}.ca .meter i{height:100%;display:block;background:repeating-linear-gradient(90deg,transparent 0 16px,#0b203657 16px 18px),#53efaa}
.ca b{font:400 1.5rem Race,Outfit}.ca .clock{font:400 2.2rem Race,Outfit;text-shadow:0 2px 3px #000}.ca .stats{display:flex;align-items:center;justify-content:end;gap:12px}
.ca button.pause{width:44px;height:44px;pointer-events:auto;border-radius:100%;border:2px solid #fff8;background:#131623b8;font-size:1.08rem;font-weight:800}
.ca .screen{position:absolute;inset:0;display:grid;align-content:center;justify-items:center;text-align:center;padding:24px;background:linear-gradient(#0f132239,#121524e6 70%);backdrop-filter:blur(3px);z-index:3}
.ca .screen.start{background:linear-gradient(90deg,#18131bfa,#19111dd1 27%,#25172316 80%),url(/jeu/art/crash-wide.jpg) center/cover;justify-items:start;text-align:left;padding-left:6%}
.ca h2{color:#ffcb33;font:400 clamp(50px,8cqw,102px)/.85 Race,Outfit;text-transform:uppercase;transform:rotate(-4deg);text-shadow:0 5px #ca3c1b,0 8px #2c1517;margin-bottom:26px}.ca h2 span{color:white;display:block}.ca p{font-size:clamp(1rem,1.7cqw,1.32rem);max-width:21em;line-height:1.4;margin-bottom:24px;text-shadow:0 1px 5px #000}.ca .pill{background:#ffcf32;color:#231714;min-width:170px;font-size:1.2rem;box-shadow:0 5px #b84903}
.ca .pill:hover{background:#ffe488}.ca .screen:not(.start) h2{font-size:clamp(40px,6cqw,74px)}
.ca [hidden]{display:none!important}.ca .touch{position:absolute;inset:auto 0 3% 0;display:flex;align-items:end;justify-content:space-between;padding:0 4%;pointer-events:none}.ca .touch>*{pointer-events:auto}.ca .stick,.ca .boost{width:110px;height:110px;border-radius:50%;border:2px solid #fffc;background:#17142466;display:grid;place-items:center;touch-action:none}.ca .stick i{display:block;width:45%;height:45%;background:#fffc;border-radius:100%}.ca .boost{background:#f45728e0;width:86px;height:86px;font:1.13rem Race,Outfit;box-shadow:0 4px #912c10}.ca .boost.wait{background:#292c35c9}
.ca .boost-label{font-size:.92rem;font-weight:700;color:#7ce6ff}.ca .report{margin-bottom:20px;background:#141829e0;color:white;border:1px solid #fff6;padding:14px 28px;border-radius:12px}
.ca-help{margin:12px auto 16px;text-align:center;font-size:1rem;color:#484851}
@media(not (any-pointer:coarse)) and (min-width:801px){.ca .touch{display:none}}@container(max-width:600px){.ca .dash{padding:9px 10px 24px;gap:6px}.ca b{font-size:1.04rem}.ca .stats{gap:7px}.ca .clock{font-size:1.55rem}.ca button.pause{width:36px;height:36px}.ca .meter{height:10px}.ca .screen.start{background:linear-gradient(0deg,#18131bf5,#19111dd9 39%,transparent 78%),url(/jeu/art/crash-wide.jpg) 70% top/auto 65% no-repeat;align-content:end;padding-bottom:10%}.ca h2{font-size:clamp(2rem,14cqw,4rem)}.ca p{font-size:.98rem}.ca .boost-label{font-size:.78rem}}
.ca .pill{justify-content:center}.ca button.pause,.ca .boost{touch-action:manipulation}
.ca .clock,.ca .stats b,.ca .boost-label{white-space:nowrap;font-variant-numeric:tabular-nums}
.ca .stats b{font-size:clamp(.95rem,2cqw,1.5rem)}
.ca .meter i{transition:width .12s}
.ca .touch{position:relative;inset:auto;height:102px;align-items:center;padding:0 6%;background:linear-gradient(180deg,#242d40,#141929);border-top:1px solid #fff3}
.ca .stick{width:88px;height:88px;background:radial-gradient(#131423,#31394c);border-color:#fffa}
.ca .stick i{background:linear-gradient(#fffceb,#bbbdcd);box-shadow:0 4px 0 #738191}
.ca .boost{width:74px;height:74px;font-size:1rem}
.ca .stick-tips{text-align:center;font-size:.81rem;line-height:1.3;letter-spacing:.02em;color:#d4d7e4;font-weight:650;max-width:95px}
.ca .screen:not(.start){overflow:auto;align-content:safe center}
.ca .screen .report{font-weight:650}
.ca .boost-label{color:#7ce6ff}
.ca .boost:not(.wait){background:linear-gradient(#ff7435,#ee3e20);box-shadow:0 4px #912c10,0 0 16px #f8542877}
.ca .stick:active{border-color:#ffce41}
.ca .boost:active{transform:translateY(3px)}
.ca .stats b{font-variant-numeric:tabular-nums}
.ca .dash>:first-child{min-width:0}
.ca .stats{min-width:0}
@media (any-pointer:coarse),(max-width:800px){.ca{padding-top:27px}.ca .dash{padding-bottom:18px}.ca-help .ca-keyboard{display:none}}
@container(max-width:350px){.ca .stats b{font-size:.84rem}.ca .stats{gap:4px}.ca .clock{font-size:1.25rem}.ca .dash{gap:3px;padding:8px 7px 14px}.ca .stick-tips{display:none}.ca .screen.start{padding:14px 18px 24px}.ca .screen.start p{font-size:.91rem;margin-bottom:16px}}
@media(max-height:500px) and (orientation:landscape){
.ca .screen{padding:9px 16px}.ca .screen.start{background:linear-gradient(90deg,#18131bfa,#19111dd1 27%,#25172316 80%),url(/jeu/art/crash-wide.jpg) center/cover;align-content:center;padding:10px 24px}
.ca h2,.ca .screen:not(.start) h2{font-size:clamp(2rem,7cqw,3rem);margin-bottom:13px}.ca .screen p{font-size:.91rem;margin-bottom:10px}.ca .pill{min-height:37px;font-size:1rem;padding:10px}
.ca .touch{height:82px}.ca .stick,.ca .boost{width:72px;height:72px}
.ca .dash{padding:5px 12px 12px}.ca .clock{font-size:1.25rem}.ca b{font-size:1.04rem}
}
.ca [hidden],.stage.is-full .ca-help{display:none!important}
.ca .touch{touch-action:none;-webkit-touch-callout:none}
.stage.is-full .ca{
 --hud:54px;--dock:98px;--wing:108px;
 max-width:none;border-radius:0;width:100%;height:var(--game-h);padding:0;
 display:flex;flex-direction:column;justify-content:center;align-items:center;
 background:radial-gradient(ellipse,#383f4e,#151924 75%);
}
.stage.is-full .ca canvas{flex:none}
.stage.is-full .ca .dash{
 order:-1;position:relative;inset:auto;height:var(--hud);padding:0 12px;flex:none;
 align-items:center;background:none;width:min(100%,1170px)
}
.stage.is-full .ca .dash>div:first-child{display:flex;flex-direction:column;gap:3px}
.stage.is-full .ca .dash b{font-size:clamp(15px,3.8cqw,20px)}
.stage.is-full .ca .meter{height:8px;margin:0}
.stage.is-full .ca button.pause{height:44px;width:44px}
.stage.is-full .ca .boost-label{display:none}
.stage.is-full .ca .touch{width:100%;height:var(--dock);flex:none;margin:0}
.stage.is-full .ca .stick{height:82px;width:82px}
.stage.is-full .ca .boost{height:76px;width:76px}
.stage.is-full .ca.ca-wing .touch{
 position:absolute;inset:var(--hud) 0 0;height:auto;padding:0 10px;
 background:none;border:0;align-items:flex-end;padding-bottom:14px
}
.stage.is-full .ca.ca-wing .stick-tips{display:none}
.stage.is-full .ca.ca-keyboard .touch{display:none}
.stage.is-full .ca.ca-keyboard .boost-label{display:block;font-size:.81rem}
.stage.is-full .ca.ca-keyboard{--hud:64px}
@media(max-height:500px) and (orientation:landscape){
 .stage.is-full .ca{--hud:46px;--dock:82px}
 .stage.is-full .ca .stick,.stage.is-full .ca .boost{height:72px;width:72px}
 .stage.is-full .ca .screen.start h2{font-size:clamp(40px,14dvh,62px)}
 .stage.is-full .ca .screen.start{background:linear-gradient(90deg,#18131bfa,#19111dd1 27%,#25172316 80%),url(/jeu/art/crash-wide.jpg) center/cover;align-content:center;padding:12px 5%}
 .stage.is-full .ca .screen.start p{font-size:15px}
}
.ca .ca-tag{display:flex;align-items:center;gap:8px;margin-bottom:16px;color:#ffe7b0;font-size:clamp(12px,1.22cqw,17px);font-weight:850;letter-spacing:.115em;text-transform:uppercase}
.ca .ca-tag:before{content:'';background:repeating-linear-gradient(90deg,#ffbf31 0 5px,transparent 5px 8px);width:23px;height:13px;transform:skewX(-19deg)}
.ca .pill{border-radius:6px;background:linear-gradient(105deg,#ffda55,#ffa710);box-shadow:0 3px #be4805,0 6px 18px #3f100844}
.ca .clock{font-variant-numeric:tabular-nums;background:#07101bd9;box-shadow:inset 0 -3px #ffb31e;color:#ffe5a7;border-radius:4px;padding:3px 14px}
.ca.ca-critical .hp{color:#ff7359}
.ca .meter{border:0;background:#ffffff28}
.ca .stats b{color:#ffda8b}
@media (max-height:520px){.ca .ca-tag{display:none}}
`
const cos=Math.cos,sin=Math.sin,PI=Math.PI,tau=PI*2,clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
const polar=a=>Math.atan2(sin(a),cos(a))
const paint=['#ff5222','#2286ff','#fbc523','#af63ff','#21cea5','#fd386b']
function rng(seed){let s=seed||Math.random()*1e9;return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
function block(c,x,y,w,h,r,col,stroke='',line=1){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();if(stroke){c.lineWidth=line;c.strokeStyle=stroke;c.stroke()}}
function disc(c,x,y,r,col){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()}
function poly(c,p,col,width){
 c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()
 if(width){c.strokeStyle=col;c.lineWidth=width;c.stroke()}else{c.fillStyle=col;c.fill()}
}
function txt(c,s,x,y,color,size,style='Race'){c.fillStyle=color;c.font=`${size}px ${style}, sans-serif`;c.textAlign='center';c.fillText(s,x,y)}
function glow(c,x,y,size,color){
 const g=c.createRadialGradient(x,y,0,x,y,size)
 g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
 c.fillStyle=g;c.fillRect(x-size,y-size,size*2,size*2)
}
function art(w,h,s){
 const bank=document.createElement('canvas'),r=rng(405711)
 bank.width=w*s;bank.height=h*s;const c=bank.getContext('2d');c.scale(s,s)
 const mat=c.createLinearGradient(0,0,w,h);mat.addColorStop(0,'#172a3d');mat.addColorStop(.3,'#415060');mat.addColorStop(.8,'#313b4b');mat.addColorStop(1,'#1a2030');c.fillStyle=mat;c.fillRect(0,0,w,h)
 // Bake the concrete joints and banks of light only when the arena changes size.
 for(let x=0;x<w;x+=120)for(let y=0;y<h;y+=120){
   c.fillStyle=r()<.5?'#ccdfff06':'#00061808';c.fillRect(x,y,120,120)
   c.strokeStyle='#0613203d';c.lineWidth=1.5;c.strokeRect(x,y,120,120)
   for(let i=0;i<4;i++){c.fillStyle='#06142370';c.fillRect(x+(i%2?7:-9),y+(i<2?7:-9),2.5,2.5)}
 }
 glow(c,w*.17,h*.21,390,'#ffb7805d')
 glow(c,w*.87,h*.74,458,'#62b9ff5d')
 for(let i=0;i<14000;i++){c.fillStyle=r()<.5?'#00000012':'#fff2dc12';c.fillRect(r()*w,r()*h,r()*4,r()*3)}
 for(let i=0;i<65;i++){const x=w*r(),y=h*r(),a=r()*tau,z=r()*130
 for(let j=0;j<2;j++){c.beginPath();c.arc(x,y,z+22*j,a,a+r()*1.3);c.lineWidth=7;c.strokeStyle='#17132126';c.stroke()}}
 c.save();c.translate(w/2,h/2)
 c.strokeStyle='#b9ccdb33';c.lineWidth=3
 c.beginPath();c.arc(0,0,152,0,tau);c.stroke()
 c.setLineDash([12,9]);c.beginPath();c.arc(0,0,163,0,tau);c.stroke();c.setLineDash([])
 for(const side of [-1,1]){
   c.save();c.scale(side,side)
   c.fillStyle='#c9dbe83b';c.fillRect(-2,153,4,h/2-221)
   for(let j=0;j<3;j++){
     const x=w/2-113-j*22
     poly(c,[[x,-28],[x-11,-28],[x-24,0],[x-11,28],[x,28],[x-13,0]],'#ffba3a80')
   }
   c.restore()
 }
 c.globalAlpha=.47;c.rotate(-.08)
 disc(c,0,0,109,'#2d2933');disc(c,0,0,104,'#efcb8b');disc(c,0,0,99,'#37323a')
 for(let j=-1;j<2;j+=2)for(let i=0;i<8;i++){c.save();c.translate(j*(85+10*i),-22);c.rotate(j*.1);c.fillStyle=i%2?'#f7b742':'#fff1c8';c.fillRect(-6,i*2,8,50-4*i);c.restore()}
 txt(c,'CRASH',0,-2,'#ffffea',52);txt(c,'ARENA',0,36,'#ffb03a',42)
 for(let j=-1;j<=1;j++)txt(c,'★',j*28,66,'#ffbf63',18,'sans-serif');c.restore()
 const edge=(x,y,n,a)=>{c.save();c.translate(x,y);c.rotate(a)
 const cast=c.createLinearGradient(0,46,0,91)
 cast.addColorStop(0,'#020416c9');cast.addColorStop(1,'#02041600')
 c.fillStyle=cast;c.fillRect(0,46,n,45)
 c.fillStyle='#111928';c.fillRect(0,0,n,46)
 for(let i=0;i<n;i+=10){c.fillStyle=['#273449','#503d43','#5a6278','#20283c'][Math.floor(r()*4)];c.fillRect(i,2,8,16)}
 c.fillStyle='#121321';c.fillRect(0,23,n,32)
 for(let i=-1;i<=n/40;i++){const x=i*40
 block(c,x,23,39,23,3,i%4<2?'#e65327':'#e7d6b3','#3c3332',2)
 c.fillStyle='#fff5';c.fillRect(x+3,25,32,4);c.fillStyle='#0004';c.fillRect(x+1,36,37,8)
 if(i%3===0){disc(c,x+11,21,6,'#ffac34');disc(c,x+11,21,3,'#fffada')}
 poly(c,[[x+3,49],[x+19,49],[x+25,55],[x+9,55]],'#ecad37')}
 c.strokeStyle='#f9ddad88';c.lineWidth=2;c.strokeRect(0,68,n,2)
 for(let x=105;x<n-75;x+=190){
   const cold=x>n*.54
   block(c,x-41,1,82,18,3,'#0c1118','#526276',1)
   for(let i=-4;i<=4;i++)block(c,x+i*8-3,5,6,9,1,cold?'#bae7ff':'#ffce99')
   glow(c,x,11,82,cold?'#76d4ff74':'#ff913686')
   glow(c,x,9,29,'#fffada8c')
 }
 c.restore()}
 edge(0,0,w,0);edge(w,h,w,PI);edge(0,h,h,-PI/2);edge(w,0,h,PI/2)
 for(let i=0;i<4;i++){const x=i%2?w-57:57,y=i<2?57:h-57;disc(c,x,y,32,'#252029');disc(c,x,y,25,'#4d4751');disc(c,x,y,19,'#211d26');disc(c,x,y,13,'#635661')}
 for(const x of [57,w-57])for(const y of [57,h-57]){
   disc(c,x,y,32,'#0e1221');disc(c,x,y,26,'#2f3648');disc(c,x,y,20,'#0b1421')
   for(let a=0;a<tau;a+=PI/4)disc(c,x+23*cos(a),y+23*sin(a),1.8,'#8994a1')
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)disc(c,x+9*i,y+9*j,3.8,'#fffae8')
   glow(c,x,y,96,'#abddff77');glow(c,x,y,39,'#fffde194')
 }
 return bank
}
function sprite(i){
 const b=document.createElement('canvas');b.width=220;b.height=156
 const c=b.getContext('2d');c.scale(2.5,2.5);c.translate(44,31)
 for(let x of [-21,20])for(let y of [-19,19])block(c,x-9,y-4,18,8,2,'#181725','#141420')
 const red=paint[i],m=c.createLinearGradient(0,-21,0,20);m.addColorStop(0,'#fff2b0');m.addColorStop(.12,red);m.addColorStop(.78,red);m.addColorStop(1,'#2b1d32')
 block(c,-35,-20,71,40,9,m,'#191725',2)
 block(c,31,-16,6,32,3,'#453a40','#211923',2);block(c,32,-13,4,26,1,'#a9b5b4')
 for(const d of [-1,1]){
 block(c,29,d*12-4,5,8,2,'#fffaaf','#57341c')
 block(c,-35,d*13-4,4,8,1,'#ff1b16','#681b1b')
 block(c,-24,d*17-2,49,4,1,d<0?'#fff5b565':'#2616284d')
 }
 block(c,-21,-15,36,30,7,'#162439','#2d2231',1.8)
 poly(c,[[5,-13],[11,-12],[14,-7],[14,9],[7,13]],'#5092b1')
 poly(c,[[5,-13],[12,-10],[14,-4],[7,8]],'#aedbea')
 block(c,-15,-12,21,24,4,red,'#231929',1)
 for(let x of [-32,-14,16]){const n=x===-32?10:x===-14?19:14;for(let y of [-5,1])block(c,x,y,n,4,1,'#fff3cd')}
 disc(c,-4,0,8,'#fff5db');txt(c,String(i+1),-4,4,'#191722',12)
 for(let j=0;j<3;j++){c.fillStyle='#332634';c.fillRect(17+j*3,-12,1.5,5);c.fillRect(17+j*3,7,1.5,5)}
 block(c,-31,-21,5,42,1,'#211f29');block(c,-30,-19,2,38,1,'#a4a6ad')
 // Extruded underbody and cockpit sit on separate planes. Rotate both
 // around the same axle. Height is projected upwards in camera space.
 const body=document.createElement('canvas'),roof=document.createElement('canvas')
 for(const layer of [body,roof]){layer.width=220;layer.height=156}
 const d=body.getContext('2d')
 d.scale(2.5,2.5);d.translate(44,31)
 for(const x of [-21,20])for(const y of [-18,18]){
   block(d,x-10,y-5,20,10,3,'#050813');block(d,x-8,y-4,16,8,2,'#192333')
   for(let j=-6;j<=6;j+=4)block(d,x+j,y-4,1,8,0,'#050813')
 }
 block(d,-36,-20,73,40,8,'#101927')
 block(d,-36,-17,73,34,6,red)
 block(d,31,-16,6,32,1,'#151c25')
 for(let j=-10;j<=10;j+=4)block(d,32,j,4,2,0,'#9195a0')
 block(d,-36,-15,3,30,1,'#293447')
 const top=roof.getContext('2d')
 top.scale(2.5,2.5);top.translate(44,31)
 block(top,-18,-13,26,26,5,red,'#92a3ae',.75)
 for(const y of [-5,1])block(top,-18,y,26,4,.5,'#fff5de')
 disc(top,-5,0,9,'#fffaf0');txt(top,String(i+1),-5,4,'#191722',13)
 poly(top,[[-16,-12],[4,-12],[6,-8],[-15,-10]],'#fffcd09e')
 for(const y of [-16,13])block(c,-13,y,17,3,1,'#71a1b5')
 for(const x of [22,25])for(const y of [-9,7])block(c,x,y,1,3,.6,'#261626')
 return {top:b,body,roof}
}
function headlight(){
 const out=document.createElement('canvas');out.width=180;out.height=124
 const c=out.getContext('2d')
 c.scale(1.5,1.5);c.translate(20,41)
 const g=c.createLinearGradient(0,0,100,0)
 g.addColorStop(0,'#fff3bb7a');g.addColorStop(.42,'#fff5b92d');g.addColorStop(1,'#fff3bb00')
 for(const y of [-12,12]){
   poly(c,[[0,y-3],[99,y-27],[99,y+27],[0,y+3]],g)
   glow(c,0,y,16,'#fff6cabf');glow(c,0,y,6,'#fffcebff')
 }
 return out
}
export function mount(root,api){
 const t=(fr,en)=>api.lang==='en'?en:fr
 const tip=t('Flèches ou ZQSD pour diriger · Espace pour le turbo · P pour la pause','Arrow keys or WASD to steer · Space to boost · P to pause')
 root.innerHTML=`<style>${css}</style><div class="ca"><canvas aria-label="Crash Arena"></canvas><div class="dash"><div><b class="hp"></b><div class="meter"><i></i></div><div class="boost-label"></div></div><div class="clock"></div><div class="stats"><b></b><button class="pause" aria-label="Pause">Ⅱ</button></div></div><div class="touch"><div class="stick"><i></i></div><span class="stick-tips">${t('Pilote avec le joystick','Steer with the joystick')}</span><button class="boost">TURBO</button></div><div class="screen start"></div></div><div class="ca-help">${t('Percute les flancs des voitures. Ramasse les caisses vertes pour te réparer.','Hit rivals from the side. Collect green crates to repair damage.')}<span class="ca-keyboard"><br>${tip}</span></div>`
 const $=q=>root.querySelector(q),canvas=$('canvas'),c=canvas.getContext('2d',{alpha:false}),screen=$('.screen'),pad=$('.stick')
 const sprites=paint.map((_,i)=>sprite(i)),held=new Set(),beams=headlight()
 const hp=$('.hp'),meter=$('.meter i'),clock=$('.clock'),score=$('.stats b'),boostLabel=$('.boost-label'),boostButton=$('.boost')
 const tracks=Array.from({length:152},()=>({until:0})),renderCars=[]
 let scale=1,trackIndex=0,previousHp=-1
 let w=1160,h=680,bg,portrait=false,lastImpact=-1,phase='start',time=0,frame,prev=0,acc=0,random,cars,power,dust,points,knock,shake,player,stickX=0,stickY=0,lastHeal=0,stickId=null,charge=false
 // One simulation for phones and laptops, including seeded challenges.
 // Rotate the arena and input coordinates together, keeping all labels upright.
 const container=$('.ca')
 function layout(){
   const full=root.classList.contains('is-full')
   const width=root.clientWidth, vh=full?root.clientHeight:window.innerHeight
   const touch=matchMedia('(any-pointer:coarse),(max-width:800px)').matches
   portrait=(full||width<620)&&vh>width
   const areaWidth=portrait?h:w,areaHeight=portrait?w:h
   if(full){
     // In landscape, leave each thumb its own strip outside the arena.
     const wings=touch&&!portrait&&width>=560&&width>=vh*1.72
     container.classList.toggle('ca-wing',wings)
     container.classList.toggle('ca-keyboard',!touch)
     container.style.width=''
     const css=getComputedStyle(container)
     const space=name=>parseFloat(css.getPropertyValue(name))
     const roomW=width-(wings?2*space('--wing'):0)
     const roomH=vh-space('--hud')-(touch&&!wings?space('--dock'):0)
     canvas.style.width=Math.max(1,Math.floor(Math.min(roomW,roomH*areaWidth/areaHeight)))+'px'
   }else{
     const dock=touch ? (vh<=500 && !portrait ? 109 : 129) : 0
     const chrome=vh<520 ? 0 : (api.seed?184:147)
     const available=(vh-chrome-dock)*areaWidth/areaHeight
     container.style.width=Math.max(1,Math.min(width,Math.max(portrait?268:400,available)))+'px'
     canvas.style.width=''
   }
   // The arena never needs a 1.8 MP backbuffer on a small phone.
   const resolution=clamp(Math.ceil(canvas.clientWidth*(devicePixelRatio||1)/areaWidth*4)/4,.75,1.5)
   if(!bg||canvas.width!==areaWidth*resolution||scale!==resolution){
     scale=resolution
     canvas.width=areaWidth*scale;canvas.height=areaHeight*scale
     canvas.style.aspectRatio=areaWidth+'/'+areaHeight
     bg=art(areaWidth,areaHeight,scale)
   }
   if(player)paintAll()
 }
 function start(){
  lastImpact=-1
  random=rng(api.seed);time=0;points=0;knock=0;shake=0;lastHeal=-4;power=[];dust=[]
  cars=paint.map((_,i)=>{const a=i*tau/paint.length+PI
  return {x:w/2+(w*.34)*cos(a),y:h/2+(h*.30)*sin(a),vx:0,vy:0,rot:a+PI,i,hp:i?76:120,cd:i?1+random()*3:0,turbo:0,inv:0,think:0,focus:null,respawn:0}})
  for(const trail of tracks)trail.until=0
  previousHp=-1;renderCars.length=0;renderCars.push(...cars.slice(1),cars[0])
  player=cars[0];prev=performance.now();acc=0;phase='play';screen.hidden=true;showUI();if(!root.classList.contains('is-full')&&container.getBoundingClientRect().bottom>innerHeight)container.scrollIntoView({block:'center'})
 }
 function showUI(){
 $('.dash').hidden=phase!=='play';$('.touch').hidden=phase!=='play'
 }
 function overlay(){
  resetKeys();showUI();screen.hidden=false;screen.className='screen '+phase
  let title=phase==='start'?'<span>Crash</span>Arena':phase==='pause'?'Pause':player.hp<=0?t('Hors course !','Wrecked!'):t('Temps écoulé !','Time’s up!')
  let desc=phase==='start'?t('Fonce dans le flanc des rivaux avec le turbo. Les caisses vertes réparent ta voiture orange.','Boost into rival cars from the side. Grab green crates to repair your orange car.'):phase==='pause'?t('Prêt à retourner dans l’arène ?','Ready to get back into the arena?'):`${points} pts · ${knock} KO · ${Math.floor(time)} s`
  screen.innerHTML=`${phase==='start'?'<div class="ca-tag">'+t('Survie · 90 s · 6 pilotes','Survival · 90 s · 6 drivers')+'</div>':''}<h2>${title}</h2><p>${desc}</p><button class="pill">${phase==='start'?t('Démarrer','Start'):phase==='pause'?t('Reprendre','Resume'):api.seed?t('Voir les défis','View challenges'):t('Rejouer','Play again')}</button>`
  screen.querySelector('button').onclick=()=>{api.sound('tap');if(phase==='pause'){phase='play';prev=performance.now();screen.hidden=true;showUI()}else if(phase==='end'&&api.seed)location.hash='matches';else start()}
 }
 function pause(){if(phase==='play'){phase='pause';overlay()}}
 function resetKeys(){held.clear();charge=false;stickId=null;stickX=stickY=0;pad.firstElementChild.style.transform=''}
 function down(e){
 if(e.defaultPrevented||e.key==='Escape'&&root.classList.contains('is-full')||document.querySelector('dialog[open]')||e.target.matches('input,select,textarea'))return
 let k=e.key.toLowerCase();if(k==='p'||k==='escape'){if(!e.repeat){if(phase==='play')pause();else if(phase==='pause')screen.querySelector('button').click()}return}
 if(phase!=='play')return
 if([' ','arrowleft','arrowup','arrowright','arrowdown','a','s','w','d','q','z'].includes(k)){
 e.preventDefault();held.add(k);if(k===' '&&!e.repeat)charge=true}
 }
 const up=e=>held.delete(e.key.toLowerCase())
 $('.pause').onclick=pause;$('.boost').onpointerdown=e=>{e.preventDefault();charge=true};$('.boost').onclick=e=>{if(!e.detail)charge=true}
 function move(e){if(e.pointerId!==stickId)return
 const b=pad.getBoundingClientRect();let x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,m=Math.max(b.width*.36,Math.hypot(x,y))
 stickX=x/m;stickY=y/m;pad.firstElementChild.style.transform=`translate(${stickX*b.width*.27}px,${stickY*b.width*.27}px)`}
 pad.onpointerdown=e=>{if(stickId!==null)return;pad.setPointerCapture(e.pointerId);stickId=e.pointerId;move(e)}
 pad.onpointermove=move;pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{if(e.pointerId===stickId){stickId=null;stickX=stickY=0;pad.firstElementChild.style.transform=''}}
 window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',pause)
 const visibility=()=>{if(document.hidden)pause()};document.addEventListener('visibilitychange',visibility)
 function emit(x,y,n,kind='spark'){
 for(let j=0;j<n;j++){
 const a=Math.random()*tau,s=kind==='smoke'?27:Math.random()*260
 dust.push({kind,x,y,vx:s*cos(a),vy:s*sin(a),life:.28+Math.random()*.38,color:kind==='smoke'?'#27232d':kind==='flame'?'#6df3ff':j%2?'#ff8b29':'#ffdf67',size:kind==='smoke'?12:3+Math.random()*3})}}
 function pop(v,label){dust.push({x:v.x,y:v.y-28,vx:0,vy:-66,life:1,text:label})}
 function boost(v){if(v.cd<=0){v.turbo=.53;v.cd=v.i?5:3.1;if(!v.i)api.sound('turbo')}}
 function drive(v,dt){
 if(v.hp<=0){if(v.i&&time>v.respawn){
 const sites=[[110,110],[110,h-110],[w-110,110],[w-110,h-110]].filter(([x,y])=>!cars.some(o=>o.hp>0&&Math.hypot(o.x-x,o.y-y)<80))
 if(!sites.length)return
 sites.sort(([x,y],[a,b])=>Math.hypot(a-player.x,b-player.y)-Math.hypot(x-player.x,y-player.y))
 ;[v.x,v.y]=sites[0];v.hp=76;v.vx=v.vy=0;v.inv=1;v.think=0;v.turbo=0;v.cd=2
 }return}
 v.cd-=dt;v.turbo-=dt;v.inv-=dt
 let x=0,y=0,throttle=1
 if(!v.i){
 const key=(...keys)=>keys.some(k=>held.has(k))?1:0
 x=stickX+key('arrowright','d')-key('arrowleft','a','q');y=stickY+key('arrowdown','s')-key('arrowup','w','z')
 if(portrait)[x,y]=[y,-x]
 throttle=Math.min(1,Math.hypot(x,y))
 if(charge){boost(v);charge=false}
 }else{
 v.think-=dt
 if(v.think<=0||!v.focus||v.focus.hp<=0){
 const targets=cars.filter(o=>o!==v&&o.hp>0)
 v.focus=random()<.36?player:targets[Math.floor(random()*targets.length)]||player
 v.think=1.4+random()*2.2;v.offset=(random()-.5)*95
 }
 x=v.focus.x+v.focus.vx*.12-v.x+v.offset;y=v.focus.y+v.focus.vy*.12-v.y-v.offset*.6
 if(Math.hypot(x,y)>200&&Math.abs(polar(Math.atan2(y,x)-v.rot))<.17&&time>4)boost(v)
 }
 const turbo=v.turbo>0,turn=(turbo?3.5:v.i?3.15:6.4)*dt
 if(x||y)v.rot+=clamp(polar(Math.atan2(y,x)-v.rot),-turn,turn)
 const speed=turbo?(v.i?470:615):(v.i?190+time*.8:310)*throttle
 const drag=1-Math.exp(-dt*(turbo?8:4.7))
 v.vx+=(cos(v.rot)*speed-v.vx)*drag;v.vy+=(sin(v.rot)*speed-v.vy)*drag
 v.x+=v.vx*dt;v.y+=v.vy*dt
 if(v.x<86||v.x>w-86){v.vx*=-.67;v.x=clamp(v.x,86,w-86);v.think=0;v.turbo=0}
 if(v.y<86||v.y>h-86){v.vy*=-.67;v.y=clamp(v.y,86,h-86);v.think=0;v.turbo=0}
 if(turbo||v.hp<26&&Math.random()<.25)emit(v.x-cos(v.rot)*36,v.y-sin(v.rot)*36,1,turbo?'flame':'smoke')
 }
 function damage(v,by,n){
 if(v.inv>0||v.hp<=0)return
 n=Math.min(v.hp,n);v.hp-=n;v.inv=v.i?.37:.64
 if(!by.i){const gain=n*3;points+=gain;pop(v,'+'+gain)}
 if(!v.i){shake=10;pop(v,'−'+n)}
 if(v.hp<=0){
 v.respawn=time+3.1;emit(v.x,v.y,45);emit(v.x,v.y,14,'smoke')
 if(!by.i){points+=320;knock++;pop(by,'KO +320');by.cd=0;shake=12;api.sound('good')}
 }
 }
 function hit(a,b){
 if(a.hp<=0||b.hp<=0)return
 let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.1
 if(d>69)return
 const nx=dx/d,ny=dy/d,fa=cos(a.rot)*nx+sin(a.rot)*ny,fb=-cos(b.rot)*nx-sin(b.rot)*ny
 const depth=43+(Math.abs(fa)+Math.abs(fb))*12-d
 if(depth<=0)return
 a.x-=nx*depth/2;a.y-=ny*depth/2;b.x+=nx*depth/2;b.y+=ny*depth/2
 const sa=a.vx*nx+a.vy*ny,sb=-b.vx*nx-b.vy*ny,impact=sa+sb
 if(impact<=0)return
 const impulse=impact*.82+24
 a.vx-=nx*impulse;a.vy-=ny*impulse;b.vx+=nx*impulse;b.vy+=ny*impulse
 if(impact<78)return
 const attack=(source,target,s,f,side)=>{
 if(s<46||f<.23)return
 const power=(s*.063+impact*.017)*(source.turbo>0?1.42:1)*(source.i?target.i?.72:.50:1.26)
 damage(target,source,Math.max(3,Math.round(power*(1.55-Math.abs(side)*.65))))}
 attack(a,b,sa,fa,fb);attack(b,a,sb,fb,fa)
 a.turbo=b.turbo=0;a.think=b.think=0
 const involved=!a.i||!b.i
 if(involved&&time-lastImpact>.16){lastImpact=time;shake=Math.max(5,shake);api.sound('hit')}
 emit((a.x+b.x)/2,(a.y+b.y)/2,involved?17:6)
 }
 function tick(dt){
 time=Math.min(90,time+dt);shake*=.9
 for(const v of cars){
   drive(v,dt)
   if(v.hp<=0 || time<(v.trailAt||0))continue
   const u=cos(v.rot),n=sin(v.rot)
   if(v.turbo>0||Math.abs(n*v.vx-u*v.vy)>73){
     const trail=tracks[trackIndex++%tracks.length]
     trail.x=v.x-u*22;trail.y=v.y-n*22;trail.rot=v.rot
     trail.until=time+2.6;trail.hot=v.turbo>0
     v.trailAt=time+.036
   }
 }
 for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++)hit(cars[i],cars[j])
 if(time-lastHeal>10&&power.length<2){lastHeal=time;power.push({x:130+random()*(w-260),y:130+random()*(h-260)})}
 power=power.filter(p=>{if(Math.hypot(player.x-p.x,player.y-p.y)<52&&player.hp>0&&player.hp<120){const n=Math.min(120-player.hp,38);player.hp+=n;pop(player,'+'+n);api.sound('good');return false}return true})
 let active=0
 for(const p of dust){
   p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt
   if(p.life>0)dust[active++]=p
 }
 dust.length=active
 if(time>=90-1e-8||player.hp<=0){if(time>=90-1e-8)time=90;phase='end';points=Math.min(30000,points+Math.floor(time)*2+Math.max(0,player.hp)*5);api.sound('win');api.score(points);overlay()}
 }
 function show(el,text){if(el.textContent!==text)el.textContent=text}
 function paintAll(){
 c.setTransform(1,0,0,1,0,0);c.drawImage(bg,0,0)
 c.setTransform(scale,0,0,scale,0,0)
 if(shake>.5&&!reduced.matches)c.translate(shake*(Math.random()-.5),shake*(Math.random()-.5))
 c.save()
 if(portrait){c.translate(h,0);c.rotate(PI/2)}
 for(const p of tracks){
   const life=p.until-time
   if(life<=0)continue
   c.save();c.translate(p.x,p.y);c.rotate(p.rot)
   c.globalAlpha=Math.min(1,life*.55)
   c.fillStyle=p.hot&&life>2.34?'#52ceffa3':'#00091759'
   c.fillRect(-10,-19,20,5);c.fillRect(-10,14,20,5);c.restore()
 }
 for(const v of cars){
   if(v.hp<=0)continue
   c.save();c.translate(v.x,v.y);c.rotate(v.rot)
   c.globalAlpha=v.i?.68:1
   c.drawImage(beams,13,-46,120,83)
   c.restore()
 }
 c.restore()
 for(const item of power){
 const p=portrait?{x:h-item.y,y:item.x}:item
 disc(c,p.x,p.y,25+sin(time*5)*3,'#72ff9466');block(c,p.x-16,p.y-16,32,32,6,'#16ae58','#c2ffd2',3)
 block(c,p.x-10,p.y-3,20,6,1,'white');block(c,p.x-3,p.y-10,6,20,1,'white')}
 // Keep the orange car and its locator visible through pile-ups.
 for(const v of renderCars){
 if(v.hp<=0)continue
 c.save();c.translate(portrait?h-v.y:v.x,portrait?v.x:v.y)
 if(!v.i){disc(c,0,0,44,'#ffd34d47');c.strokeStyle='#ffe67d';c.lineWidth=2.5;c.beginPath();c.arc(0,0,43,0,tau);c.stroke()
 poly(c,[[-10,-61],[10,-61],[0,-48]],'#ffdd5d')}
 else{block(c,-23,-42,46,6,2,'#141a26');block(c,-22,-41,44*v.hp/76,4,2,paint[v.i])}
 const rot=v.rot+(portrait?PI/2:0)
 c.save();c.translate(3,5);c.rotate(rot)
 block(c,-38,-23,76,46,10,'#050a1770');block(c,-35,-20,70,42,10,'#02061795')
 c.restore()
 c.rotate(rot)
 const riseX=sin(rot),riseY=cos(rot)
 if(v.turbo>0)for(const y of [-12,12]){
 const reach=75+Math.sin(time*40)*10
 poly(c,[[-25,y-7],[-reach,y],[-25,y+7]],'#20d3ff')
 poly(c,[[-29,y-4],[-reach+16,y],[-29,y+4]],'#effffe')
 }
 if(!v.i)poly(c,[[48,-11],[65,0],[48,11],[53,0]],'#ffdd5d')
 if(v.inv>.04&&!reduced.matches)c.globalAlpha=.83+.17*cos(time*22)
 const skin=sprites[v.i]
 c.drawImage(skin.body,-44,-31,88,62)
 c.translate(-5*riseX,-5*riseY);c.drawImage(skin.top,-44,-31,88,62)
 c.translate(-4*riseX,-4*riseY);c.drawImage(skin.roof,-44,-31,88,62)
 c.fillStyle='#ff3030';c.fillRect(-35,-16,3,6);c.fillRect(-35,10,3,6)
 if(v.turbo>0||v.inv>0){c.fillStyle=v.turbo>0?'#abf7ff':'#fff4cc';c.fillRect(-35,-15,3,4);c.fillRect(-35,11,3,4)}
 c.restore()}
 for(const p of dust){
   const x=portrait?h-p.y:p.x,y=portrait?p.x:p.y
   c.globalAlpha=Math.min(1,p.life*2)
   if(p.text){txt(c,p.text,x,y+2,'#091421',28);txt(c,p.text,x,y,'#ffed86',28)}
   else if(p.kind==='spark'){
     const span=.106*p.life
     c.strokeStyle=p.color;c.lineWidth=p.size*.48
     c.beginPath();c.moveTo(x,y);c.lineTo(x-(portrait?-p.vy:p.vx)*span,y-(portrait?p.vx:p.vy)*span);c.stroke()
     disc(c,x,y,1.65,'#fff9c1')
   }else disc(c,x,y,p.size*p.life*1.5,p.color)
 }
 c.globalAlpha=1
 if(previousHp!==player.hp){
   previousHp=player.hp
   meter.style.backgroundColor=player.hp>60?'#53efaa':player.hp>30?'#ffcd42':'#ff5337'
   hp.textContent=player.hp+' / 120';meter.style.width=player.hp/1.2+'%'
   container.classList.toggle('ca-critical',player.hp<=30)
 }
 show(clock,Math.ceil(Math.max(0,90-time))+' s');show(score,points+' pts')
 const wait=player.cd>0,delay=wait?player.cd.toFixed(1):''
 show(boostLabel,wait?'TURBO '+delay:'TURBO');show(boostButton,wait?delay:'TURBO')
 boostButton.classList.toggle('wait',wait)

 }
 function loop(ts){
 if(phase==='play'){
 if(document.querySelector('dialog[open]'))pause()
 acc+=Math.max(0,Math.min(.075,(ts-prev)/1000))
 while(acc>=1/90&&phase==='play'){tick(1/90);acc-=1/90}
 paintAll()}
 prev=ts;frame=requestAnimationFrame(loop)
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 layout()
 const resize=()=>{layout();if(phase==='play'&&!root.classList.contains('is-full')&&container.getBoundingClientRect().bottom>innerHeight)container.scrollIntoView({block:'center'})}
 const observer=new ResizeObserver(layout);observer.observe(root)
 window.addEventListener('resize',resize)
 overlay();frame=requestAnimationFrame(loop)
 return ()=>{window.removeEventListener('resize',resize);observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('blur',pause);window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);document.removeEventListener('visibilitychange',visibility)}
}
