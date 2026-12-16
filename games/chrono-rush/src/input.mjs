import {clamp} from './lights.mjs'
const {abs,min,max}=Math
const bindings={
 arrowleft:'left',a:'left',q:'left',arrowright:'right',d:'right',arrowdown:'brake',' ':'brake',s:'brake',arrowup:'gas',w:'gas',z:'gas',b:'rear'
}
const actions={r:'retry',p:'pause',c:'recover',v:'camera',f:'photo',escape:'back'}
const dead=x=>abs(x)<.14?0:Math.sign(x)*Math.pow((abs(x)-.14)/.86,1.3)
export class Input{
 constructor(g){
  this.g=g;this.held=new Set();this.stick=0;this.pointers=new Map();this.orbit=new Map()
  this.events=new AbortController()
  this.buttons=new Set()
  const on=(obj,name,f,opts={})=>obj.addEventListener(name,f,{...opts,signal:this.events.signal})
  const {hud,el}=g
  for(const [b,key] of [[hud.brake,'brake'],[hud.gas,'gas'],[hud.glance,'rear']]){
   const release=e=>{
    this.pointers.delete(e.pointerId)
    if(![...this.pointers.values()].some(p=>p.b===b))b.classList.remove('is-pressed')
   }
   on(b,'pointerdown',e=>{
    if(hud.el.hidden)return
    if(key==='brake')this.pressBrake()
    e.preventDefault();b.setPointerCapture(e.pointerId)
    b.classList.add('is-pressed');this.pointers.set(e.pointerId,{b,key})
   })
   for(const name of ['pointercancel','lostpointercapture','pointerup'])on(b,name,release)
  }
  on(window,'keydown',e=>this.down(e))
  on(window,'keyup',e=>this.held.delete(e.key.toLowerCase()))
  on(window,'blur',()=>this.idle())
  on(window,'pagehide',()=>{this.idle();g.persist()})
  on(document,'visibilitychange',()=>{if(document.hidden)this.idle()})
  on(window,'orientationchange',()=>this.release())
  on(el,'contextmenu',e=>{if(!e.target.closest('a'))e.preventDefault()})
  const canvas=g.canvas
  const rotate=()=>g.state==='photo'||g.state==='lobby'&&(!g.panel||g.panel==='custom')
  on(canvas,'pointerdown',e=>{
   if(!rotate()||e.button!==0)return
   e.preventDefault();canvas.setPointerCapture(e.pointerId)
   this.orbit.set(e.pointerId,[e.clientX,e.clientY]);g.heldOrbit=true
   this.lastPinch=0
  })
  on(canvas,'pointermove',e=>{
   const prev=this.orbit.get(e.pointerId)
   if(!prev||!rotate())return
   const x=e.clientX,y=e.clientY
   this.orbit.set(e.pointerId,[x,y])
   if(this.orbit.size>1){
    const [[a,b],[c,d]]=this.orbit.values(),len=Math.hypot(a-c,b-d)
    if(this.lastPinch)g.zoom((len-this.lastPinch)*.017)
    this.lastPinch=len
   }else{
    const rig=g.stage.rig
    rig.orbit-=(x-prev[0])*5.6/max(475,canvas.clientWidth)
    rig.sky=clamp(rig.sky+(y-prev[1])*6.48/max(385,canvas.clientHeight),.32,g.state==='photo'?9.5:3.85)
   }
   g.dirty=true
  })
  for(const k of ['pointerup','pointercancel','lostpointercapture'])on(canvas,k,e=>{
   this.orbit.delete(e.pointerId);this.lastPinch=0
  })
  on(canvas,'wheel',e=>{
   if(g.state!=='photo')return
   e.preventDefault();g.zoom(-e.deltaY*.0067)
  },{passive:false})
  on(el,'click',e=>{
   const cmd=e.target.closest('[data-cr]')
   if(!cmd||cmd.disabled||!el.contains(cmd))return
   if(e.detail>0)cmd.blur()
   g.action(cmd.dataset.cr)
  })
  on(el,'input',e=>{
   if(e.target.matches('[data-scrub]')&&g.state==='replay'){
    g.at=+e.target.value;g.dirty=true;g.stage.world.fx.clear();g.stage.snap()
   }
  })
 }
 idle(){
  this.release()
  const g=this.g
  if(g.state==='drive'||g.state==='count')g.action('pause')
  else if(g.state==='replay'&&!g.frozen)g.action('freeze')
  g.endPreview();g.audio.silence()
 }
 pressBrake(){
  // Retain a tap that starts and ends between two slow-motion frames.
  const g=this.g
  if(g.state==='drive'&&g.pack.track.impact&&g.pack.first>=0)this.queuedBrake=true
 }
 release(){
  this.queuedBrake=false
  this.held.clear();this.orbit.clear()
  this.g.hud.stick.reset();this.stick=0
  for(const [id,p] of this.pointers){
   p.b.classList.remove('is-pressed')
   if(p.b.hasPointerCapture(id))p.b.releasePointerCapture(id)
  }
  this.pointers.clear()
 }
 down(e){
  const g=this.g
  if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented||g.dead||g.busy||document.querySelector('dialog[open]'))return
  const target=e.target,key=e.key.toLowerCase()
  if(target?.matches?.('input,textarea,select,[contenteditable=true]')&&key!=='escape')return
  if((key===' '||key==='enter')&&target?.closest?.('button,a'))return
  const running=g.state==='drive'||g.state==='count'
  let cmd
  if(running&&bindings[key]){
   if(bindings[key]==='brake'&&!e.repeat)this.pressBrake()
   e.preventDefault();this.held.add(key);return
  }
  if(e.repeat)return
  if(key==='escape')cmd='back'
  else if(g.panel)return
  else if(g.state==='lobby'){
   if(key===' '||key==='enter')cmd=g.h.checkpoint?'continue':'start'
   if(key==='arrowleft'||key==='arrowright')cmd='car/'+(key==='arrowright'?1:-1)
   if(key==='f')cmd='photo'
  }else if(g.state==='finish'){
   if(key==='enter')cmd=g.report.over?'lobby':g.h.duel?'retry':'next'
   else if(key==='r'&&g.pack.mode!=='cup')cmd='retry'
   else if(key==='f')cmd='photo'
  }else if(g.state==='pause'&&(key==='enter'||key==='p'||key===' '))cmd='resume'
  else if(g.state==='replay'&&key===' ')cmd='freeze'
  else if(g.state==='photo'&&key==='f')cmd='back'
  else if(running)cmd=actions[key]
  else if(g.state==='pause'&&['r','c','f'].includes(key))cmd=actions[key]
  else if(g.state==='replay'&&['v','f'].includes(key))cmd=actions[key]
  if(cmd){e.preventDefault();g.action(cmd)}
 }
 poll(){
  const g=this.g
  let pad=null
  try{pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p&&p.connected&&p.mapping==='standard')}catch{}
  const clicked=idx=>pad?.buttons[idx]?.pressed
  const pressed=new Set()
  if(pad&&document.hasFocus()&&!g.busy&&!document.querySelector('dialog[open]')){
   for(let i=0;i<pad.buttons.length;i++)if(clicked(i))pressed.add(i)
   const edge=i=>pressed.has(i)&&!this.buttons.has(i)
   if(edge(1)&&g.state!=='drive'&&g.state!=='count')g.action('back')
   else if(!g.panel){
    if(g.state==='lobby'){
     if(edge(0)||edge(9))g.action(g.h.checkpoint?'continue':'start')
     if(edge(14))g.action('car/-1')
     if(edge(15))g.action('car/1')
    }else if(g.state==='drive'||g.state==='count'){
     if(edge(9))g.action('pause')
     if(edge(3))g.action('camera')
     if(edge(2))g.action('recover')
     if(edge(6)||edge(1))this.pressBrake()
    }else if(g.state==='pause'&&(edge(9)||edge(0)))g.action('resume')
    else if(g.state==='finish'&&edge(0))g.action(g.report.over?'lobby':g.h.duel?'retry':'next')
   }
  }
  this.buttons=pressed
  let left=!!clicked(14),right=!!clicked(15),brake=!!this.queuedBrake||!!clicked(6)||!!clicked(1),rear=!!clicked(4),gas=!!clicked(7)||!!clicked(0)
  for(const key of this.held){
   const b=bindings[key];if(b==='left')left=true;if(b==='right')right=true
   if(b==='brake')brake=true;if(b==='rear')rear=true;if(b==='gas')gas=true
  }
  for(const {key} of this.pointers.values()){
   if(key==='brake')brake=true;if(key==='rear')rear=true;if(key==='gas')gas=true
  }
  const manual=g.pack?.race&&!g.h.opts.auto
  const steer=clamp(this.stick+dead(pad?.axes?.[0]||0),-1,1)
  Object.assign(g.axes,{left,right,brake,steer,rear,throttle:gas,coast:manual&&!gas})
  return g.axes
 }
 dispose(){this.events.abort();this.release()}
}
