import * as T from 'three'
import {icon,ib,clock,pad,place,points} from './menu.mjs'
import {gridNames} from './drivers.mjs'
import {connectStick} from './stick.js'
import {clamp,vec} from './lights.mjs'
import {point} from './path.mjs'
import {at} from './course.mjs'
const {abs,min,max,sin,cos,PI,round,floor}=Math
function set(el,v){if(el.textContent!==String(v))el.textContent=String(v)}
function hide(el,b){if(el.hidden!==!!b)el.hidden=!!b}

export function padTemplate(en){
 const T=(a,b)=>en?b:a
 return `<div class="vx-hud" hidden>
 <div class="vx-bar"><i></i></div>
 <div class="vx-navi"><div class="vx-position"><strong>5</strong><span> / 6</span></div>
 <div class="vx-times"><strong>00.000</strong><span></span></div></div>
 <div class="vx-switches">${ib('camera','view',T('Caméra','Camera')+' · V')}${ib('recover','gates',T('Dernière porte','Last checkpoint')+' · C')}${ib('pause','pause','Pause · P')}</div>
 <canvas class="vx-map" width="370" height="254" aria-hidden="true"></canvas>
 <div class="vx-next"><span></span><b></b></div>
 <div class="vx-event" role="status" hidden></div>
 <div class="vx-startlights" hidden></div>
 <div class="vx-nametags" aria-hidden="true">${gridNames.slice(1).map(name=>'<div class="vx-tag" hidden><b></b>'+name+'</div>').join('')}</div>
 <div class="vx-tach"><div class="vx-hot"></div><div class="vx-digit"><b>0</b><div><em>N</em><span>km/h</span></div></div>
 <div class="vx-revs"><i></i></div></div>
 <div class="vx-pc"><span>← →</span> ${T('Tourner','Steer')} <span>↓</span> ${T('Frein','Brake')} <span>V</span> ${T('Caméra','Camera')} <span>B</span> ${T('Rétro','Look back')} <span>R</span> ${T('Repartir','Restart')}</div>
 <div class="vx-aim" hidden><span></span><b></b></div>
 <div class="vx-joy"></div>
 <div class="vx-pedals">
 <button class="vx-brake" type="button" aria-label="${T('Freiner','Brake')}"><i></i><b>${T('Frein','Brake')}</b></button>
 <button class="vx-gas" type="button" aria-label="${T('Accélérer','Throttle')}"><i></i><b>${T('Gaz','Gas')}</b></button>
 </div>
 <button type="button" class="vx-glance" aria-label="${T('Rétroviseur','Look back')}">${icon('view')}</button>
 </div>`
}
function mapBase(t){
 const canvas=document.createElement('canvas'),W=canvas.width=370,H=canvas.height=254
 const ctx=canvas.getContext('2d')
 const minX=min(...t.wx.subarray(0,t.total)),maxX=max(...t.wx.subarray(0,t.total))
 const minY=min(...t.wz.subarray(0,t.total)),maxY=max(...t.wz.subarray(0,t.total))
 const k=min((W-60)/(maxX-minX+1),(H-45)/(maxY-minY+1))
 function at2(s,x=0){
  const h=at(t.heading,s)
  return [W/2+(at(t.wx,s)+cos(h)*x-(minX+maxX)*.5)*k,H/2-(at(t.wz,s)-sin(h)*x-(minY+maxY)*.5)*k]
 }
 ctx.lineJoin=ctx.lineCap='round'
 for(const [w,color] of [[15,'#000814bf'],[7,'#eaf6ff']]){
  ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=w
  for(let i=0;i<t.total;i+=6)ctx.lineTo(...at2(i))
  ctx.stroke()
 }
 for(let s of t.checks){
  const [x,y]=at2(s);ctx.fillStyle=s===t.total?'#ffbf2a':'#122636';ctx.beginPath();ctx.arc(x,y,7,0,PI*2);ctx.fill()
  ctx.lineWidth=3;ctx.strokeStyle='#e3f2ff';ctx.stroke()
 }
 return {canvas,at2}
}
export class HUD{
 constructor(g){
  this.g=g
  const root=this.el=g.el.querySelector('.vx-hud'),f=sel=>root.querySelector(sel)
  this.next=f('.vx-next');this.dir=f('.vx-next span');this.meters=f('.vx-next b')
  this.map=f('.vx-map').getContext('2d')
  this.clock=f('.vx-times strong');this.split=f('.vx-times span')
  this.rank=f('.vx-position');this.pos=f('.vx-position strong')
  this.message=f('.vx-event');this.lights=f('.vx-startlights')
  this.tach=f('.vx-tach');this.speed=f('.vx-digit b');this.gear=f('.vx-digit em');this.hot=f('.vx-hot');this.rpm=f('.vx-revs i');this.fill=f('.vx-bar i')
  this.aim=f('.vx-aim');this.aimNote=f('.vx-aim span');this.reserve=f('.vx-aim b')
  this.tags=[...root.querySelectorAll('.vx-tag')]
  this.p=vec()
  this.brake=f('.vx-brake');this.gas=f('.vx-gas');this.glance=f('.vx-glance')
  this.stick=connectStick(f('.vx-joy'),{axis:'x',label:g.en?'Steer':'Direction',enabled:()=>!this.el.hidden,
    secondary:[...root.querySelectorAll('.vx-switches button')],onMove:x=>{g.input.stick=x}})
 }
 begin(){
  const {h,pack}=this.g
  this.staticMap=pack.track.impact?null:mapBase(pack.track)
  this.aim.hidden=true
  this.el.classList.remove('vx-fired','vx-out')
  this.brake.classList.remove('is-waiting')
  this.setBrake(false)
  this.lastCharge=-1
  this.tags[0].lastChild.textContent=pack.lesson?'Echo':gridNames[1]
  this.rank.hidden=!pack.race||pack.track.impact
  this.next.hidden=true
  this.eventTime=-1;this.message.hidden=true;this.lights.hidden=true;this.el.hidden=false
  this.gas.hidden=h.opts.auto||!pack.race
  this.tach.hidden=false;this.tags.forEach(a=>a.hidden=true)
  this.prevKey='';this.mapAt=-1
  this.el.classList.toggle('vx-manual',!this.gas.hidden)
 }
 setBrake(armed){
  const en=this.g.en
  const label=armed?(en?'Rebound':'Rebond'):(en?'Brake':'Frein')
  set(this.brake.querySelector('b'),label)
  this.brake.setAttribute('aria-label',armed||en?label:'Freiner')
 }
 call(text,seconds=.92,style=''){
  this.message.hidden=false
  this.message.dataset.tone=style
  this.message.textContent=text;this.eventTime=this.g.pack.clock+seconds
 }
 signal(val){
  this.lights.hidden=!val
  this.lights.textContent=val
  this.lights.classList.toggle('vx-go',val==='GO')
 }
 paintMap(){
  const m=this.map,{pack}=this.g
  m.clearRect(0,0,370,254);m.drawImage(this.staticMap.canvas,0,0)
  for(let i=pack.list.length-1;i>=0;i--){
   const r=pack.list[i]
   const [x,y]=this.staticMap.at2(r.s,r.x)
   m.beginPath();m.arc(x,y,i?6.7:11.2,0,PI*2)
   m.fillStyle=i?'#86defd':'#ffce3a';m.fill()
   m.strokeStyle=i?'#042436':'#161414';m.lineWidth=i?3:4;m.stroke()
  }
 }
 guidance(){
  const {pack,h,en}=this.g,{track:t,player:r}=pack
  const jump=t.jumps.find(q=>q.pos>=r.s)
  const corner=t.bends.find(b=>b.s+14>=r.s)
  const finish=t.total-r.s
  let d=corner?corner.s-r.s:1e4,key=corner&&corner.sign>0?'right':'left'
  if(jump&&jump.pos-r.s<d){d=jump.pos-r.s;key='jump'}
  if(finish<d){d=finish;key='race'}
  const visible=d<min(147,42+r.v*1.63)&&r.v>5&&!r.respawn&&h.opts.guide
  hide(this.next,!visible)
  if(visible){
   if(key!==this.prevKey){
    this.dir.innerHTML=icon(key==='left'||key==='right'?'bend':key)
    this.dir.style.transform=key==='left'?'scaleX(-1)':''
    this.next.dataset.tip=key
    this.prevKey=key
   }
   set(this.meters,d>3?max(5,round(d/5)*5)+' m':en?'Now':'Ici')
  }
 }
 labels(){
  const {stage,pack,h,axes}=this.g
  const {player:r,list}=pack
  const show=pack.race&&h.opts.labels&&this.g.state==='drive'&&stage.width>534
  const seen=[]
  if(show&&stage.frames[0]){
   for(let j=1;j<list.length;j++){
    const a=list[j]
    const b=this.tags[j-1],s=(a.s-r.s)*(axes.rear?-1:1)
    if(s<3.6||s>53||!stage.frames[j]||a.respawn>0||a.done){
     hide(b,true);continue
    }
    const p=this.p.copy(stage.frames[j].p)
    p.y+=1.95
    p.project(stage.camera)
    const x=(p.x+1)*.5,y=(1-p.y)*.5
    if(p.z>1||p.z<0||y<.245||y>.68||x<.094||x>.93||seen.some(([u,v])=>abs(u-x)*stage.width<91&&abs(v-y)*stage.height<28)){hide(b,true);continue}
    seen.push([x,y])
    hide(b,false)
    b.style.left=x*100+'%';b.style.top=y*100+'%'
    b.style.opacity=String(clamp((53-s)/22,.16,.9))
    set(b.firstChild,pack.order.indexOf(a)+1)
   }
  }else this.tags.forEach(t=>hide(t,true))
 }
 paintImpact(pack,r,en){
  const after=pack.first>=0,t=pack.track
  const pct=after?(pack.end-pack.clock)/(pack.end-pack.first):r.s/t.run
  const remains=after?max(0,pack.end-pack.clock):max(0,t.run-r.s)
  const multi=pack.clock-pack.last<1.24?min(3,1+max(0,pack.chain-1)*.25):1
  const charge=after&&pack.charges>0
  set(this.clock,points(pack.score,en))
  set(this.split,after?pack.hits+' / '+(pack.list.length-1)+(en?' CARS':' VOITURES')+'  ·  '+(en?remains.toFixed(1):remains.toFixed(1).replace('.',','))+' s':'IMPACT  ·  '+round(remains)+' m')
  set(this.speed,round(r.v*3.6))
  set(this.gear,after?'×'+multi.toLocaleString(en?'en-US':'fr-FR'):r.v<1?'N':r.gear)
  set(this.hot,after?en?'CHAIN':'CHAÎNE':r.boost>0?'TURBO':'')
  this.tach.classList.toggle('is-turbo',after?multi>1:r.boost>0)
  const bar=after?(pack.clock-pack.last)/1.24:1-r.rpm/7840
  this.rpm.style.transform='scaleX('+clamp(1-bar,0,1)+')'
  this.fill.style.transform='scaleX('+clamp(pct,0,1)+')'
  if(pack.clock>this.eventTime)hide(this.message,true)
  if(after&&!this.el.classList.contains('vx-fired')){
    this.el.classList.add('vx-fired');this.el.classList.remove('vx-manual')
    this.gas.hidden=true;this.setBrake(true)
  }
  hide(this.aim,!charge||this.g.state==='count')
  if(!after)return
  this.brake.classList.toggle('is-waiting',pack.clock<pack.blockUntil||!charge)
  this.el.classList.toggle('vx-out',!charge)
  if(this.lastCharge!==pack.charges){
    this.lastCharge=pack.charges
    const touch=this.g.el.classList.contains('vx-tactile')
    set(this.aimNote,touch?(en?'Aim with the stick':'Vise au joystick'):(en?'← → Aim   ·   Space':'← → Viser   ·   Espace'))
    set(this.reserve,(en?'Rebound':'Rebond')+' ×'+pack.charges)
    if(!charge)set(this.brake.querySelector('b'),'—')
    else this.setBrake(true)
  }
 }
 paint(){
  const {pack,h,en,state}=this.g,{player:r,track:t}=pack
  if(this.el.hidden)return
  if(t.impact)return this.paintImpact(pack,r,en)
  set(this.pos,pack.rank)
  set(this.clock,clock(r.clock))
  const distance=round(t.total-r.s)
  const cp=max(0,min(r.check,t.checks.length-2))
  const best=pack.ghost?.record||h.best
  const target=best?clock(best.best):t.spec.medals[0]+' s'
  set(this.split,pack.race?distance+' m  ·  '+(en?'GATE ':'PORTE ')+cp+' / '+(t.checks.length-2):(best?.club?'CLUB   ':best?(en?'BEST   ':'RECORD   '):(en?'GOLD   ':'OR   '))+target)
  set(this.speed,round(r.v*3.6));set(this.gear,r.v<1?'N':r.gear)
  this.rpm.style.transform='scaleX('+clamp(r.rpm/7840,0,1)+')'
  this.fill.style.transform='scaleX('+clamp(r.s/t.total,0,1)+')'
  const hot=r.boost>0
  set(this.hot,r.air?(en?'AIRBORNE':'EN VOL'):hot?'TURBO':r.tow>.29?(en?'DRAFT':'ASPIRATION'):'')
  this.tach.classList.toggle('is-turbo',hot)
  if(pack.clock>this.eventTime)hide(this.message,true)
  this.guidance();this.labels()
  if(pack.clock-this.mapAt>.056){this.paintMap();this.mapAt=pack.clock}
 }
 destroy(){this.stick.destroy()}
}
