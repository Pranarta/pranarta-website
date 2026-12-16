import {mount as classic} from './legacy.js'
import {simulation,layouts,STEP} from './course.mjs'
import {lesson,recorded,readout} from './lesson.mjs'
import {advance,recover,classify} from './pack.mjs'
import {stepImpact,slowdown,ImpactReplay} from './impact.mjs'
import {Replay,History} from './history.mjs'
import {HUD,padTemplate} from './hud.mjs'
import {Stage} from './engine.mjs'
import {Input} from './input.mjs'
import {cameraNames,photoDistance} from './camera.mjs'
import {SoundStage} from './audio.mjs'
import {stickStyles} from './stick.js'
import {logo,school,lobby,paused,finished,customize,options,trackSelect,standingsPane,credits,controls,photoTools,replayTools,analysisHUD,clock,place,icon} from './menu.mjs'
import {asset,clamp} from './lights.mjs'
import css from './ui.css'
export {simulation}
const {sin,cos,min,max,round,floor,ceil,abs}=Math
const choices={
 school,help:controls,custom:customize,routes:trackSelect,standings:standingsPane,level:g=>options(g,true),options,credits
}
const panels={lobby,finish:finished,pause:paused,photo:photoTools,replay:replayTools}
const racing=s=>s==='count'||s==='drive'
const frames=s=>new Promise(r=>requestAnimationFrame(r))
export function mount(root,api){
 let active=true,controller=null,clean=null
 const fallback=err=>{
  if(!active||clean)return
  if(__DEV__&&err)console.warn('3D unavailable',err)
  controller?.dispose();controller=null
  const wrapper={...api,save:value=>{
   const user=api.load?.()
   api.save?.({...user,...value})
  }}
  clean=classic(root,wrapper)
  const notice=document.createElement('div')
  notice.className='vx-classic';notice.style.cssText='padding:8px 12px;color:#e5e9f2;font:500 14px/1.4 system-ui;background:#182233;border-radius:10px;margin-bottom:8px'
  notice.textContent=api.lang==='en'?'Classic mode · 3D could not start on this browser. Your time trials are available.':'Mode classique · La 3D n’a pas pu démarrer dans ce navigateur. Ton contre-la-montre reste disponible.'
  root.prepend(notice)
 }
 try{
  controller=new Controller(root,api,fallback)
  controller.enter()
 }catch(err){fallback(err)}
 return ()=>{active=false;controller?.dispose();clean?.()}
}
class Controller{
 constructor(root,api,fallback){
  this.root=root;this.api=api;this.fallback=fallback
  this.en=Number(api.lang==='en');this.h=new History(api)
  this.T=(a,b)=>this.en?b:a
  this.audio=new SoundStage(api)
  this.state='init';this.activeTime=0;this.speed=1;this.panel=''
  this.dead=false;this.busy=false;this.dirty=true;this.fps=0;this.carTime=0
  this.events=new AbortController()
  this.axes={};this.accum=0;this.paintTime=0
  root.innerHTML=`<style>${stickStyles}${css}</style><section class="vx crush" aria-label="Chrono Rush" data-mode="init">
  <canvas class="vx-scene" aria-label="${this.T('Circuit automobile en 3D','3D racing circuit')}"></canvas>
  ${padTemplate(this.en)}
  <div class="vx-layer"></div>
  <div class="vx-loading" role="status">${logo}<span class="vx-loadtext">${this.T('Préparation de la piste','Preparing track')}</span><i></i></div>
  <div class="vx-toast" role="status" hidden></div></section>`
  this.el=root.querySelector('.vx');this.canvas=this.el.querySelector('.vx-scene')
  this.layer=this.el.querySelector('.vx-layer');this.loader=this.el.querySelector('.vx-loading')
  this.loadText=this.loader.querySelector('.vx-loadtext')
  this.snack=this.el.querySelector('.vx-toast')
  if(__DEV__)this.el.testController=this
 }
 async enter(){
  try{
   if(typeof DecompressionStream==='undefined'||!window.WebGL2RenderingContext)throw Error('Compatibility')
   this.stage=new Stage(this.canvas,this.en,this.h.opts)
   this.hud=new HUD(this)
   this.input=new Input(this)
   this.resize=()=>{
    if(!this.dead){
     this.stage.resize(this.el.clientWidth,this.el.clientHeight)
     this.el.dataset.layout=this.stage.layout
     this.el.classList.toggle('vx-tactile',matchMedia('(any-pointer:coarse)').matches||navigator.maxTouchPoints>0||this.el.clientWidth<630)
     this.dirty=true
    }
   }
   this.observe=new ResizeObserver(this.resize);this.observe.observe(this.el);this.resize()
   const opt={signal:this.events.signal}
   window.addEventListener('resize',this.resize,opt)
   this.canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault()
    if(this.dead)return
    this.input.idle()
    this.h.write()
    this.loader.hidden=false
    this.loader.classList.remove('vx-measured')
    this.loadText.textContent=this.T('Rétablissement de la 3D…','Restoring 3D…')
    this.gpuLost=true
    this.stage.releaseContext()
    this.rescue=setTimeout(()=>{if(this.gpuLost&&!this.dead)this.fallback(Error('GPU context lost'))},8500)
   },opt)
   this.canvas.addEventListener('webglcontextrestored',()=>{
    if(this.dead)return
    clearTimeout(this.rescue);this.gpuLost=false
    this.stage.optics.landScene=null;this.stage.snap();this.loader.hidden=true;this.dirty=true
   },opt)
   document.addEventListener('click',e=>{
    const cmd=e.target?.closest?.('[data-do]')?.dataset.do
    if(cmd==='mute'&&!this.api.muted?.())this.audio.arm()
    if(cmd&&/^(phone|rank|rules|account|lang)/.test(cmd)&&racing(this.state))this.input.idle()
   },opt)
   this.tick=this.tick.bind(this)
   this.raf=requestAnimationFrame(this.tick)
   await this.prepare('lobby')
  }catch(e){if(!this.dead)this.fallback(e)}
 }
 notify(text,secs=1.6){
  this.snack.textContent=text;this.snack.hidden=false
  clearTimeout(this.flash)
  this.flash=setTimeout(()=>this.snack.hidden=true,secs*1000)
 }
 persist(){
  if(!this.h||!this.pack||this.busy||!this.pack.race)return
  if(this.state==='drive'||this.state==='pause'||this.state==='photo'&&this.from==='pause')this.h.store(this.pack)
 }
 refreshClub(){
  const {h}=this
  if(!h.sharing)return
  const t=h.t
  return h.club.refresh(t).then(()=>{
   if(!this.dead&&!this.busy&&this.state==='lobby'&&!this.panel&&h.t===t&&h.sharing)this.render()
  })
 }
 retryPanel(){
  this.loader.hidden=false
  this.loadText.textContent=this.T('Chargement interrompu. Les fichiers reçus sont conservés en mémoire.','Loading interrupted. Received files are still in memory.')
  const panel=document.createElement('div')
  panel.className='vx-reconnect'
  const again=document.createElement('button'),basic=document.createElement('button')
  again.type=basic.type='button'
  again.className='vx-primary'
  basic.className='vx-outline'
  again.textContent=this.T('Reprendre le chargement','Resume loading')
  basic.textContent=this.T('Jouer en 2D','Play in 2D')
  panel.append(again,basic);this.loader.append(panel)
  again.focus({preventScroll:true})
  const signal=this.events.signal
  return new Promise(resolve=>{
    const finish=v=>{
     signal.removeEventListener('abort',cancel)
     panel.remove()
     resolve(v)
    }
    const cancel=()=>finish(false)
    again.onclick=()=>finish(true)
    basic.onclick=cancel
    signal.addEventListener('abort',cancel,{once:true})
  })
 }
 async prepare(target,restored=null,previousSeed=null){
  if(this.busy||this.dead)return
  const racing=target!=='lobby',initial=this.state==='init'
  this.busy=true;this.layer.inert=true
  this.input.release();this.hud.el.hidden=true
  this.endPreview();this.audio.silence()
  this.loader.classList.add('vx-measured')
  this.loader.style.backgroundImage=`linear-gradient(100deg,#080d16ed,#10121ac9),url("${asset('region'+this.h.t.world+'.webp')}")`
  this.loader.classList.toggle('vx-subload',!initial)
  const blocker=setTimeout(()=>{if(this.busy)this.loader.hidden=false},170)
  try{
   if(this.h.sharing&&racing){
    this.loadText.textContent=this.T('Fantôme du club','Club ghost')
    await Promise.race([this.h.club.refresh(this.h.t),new Promise(resolve=>setTimeout(resolve,1450))])
    if(this.dead)return
   }
   const pack=restored||(racing?this.h.grid(previousSeed):this.h.build())
   const progress=(completed,total,retrying)=>{
    if(this.gpuLost||this.dead)return
    this.loader.style.setProperty('--ready',completed/total)
    this.loadText.textContent=completed===total?this.T('Préparation de l’éclairage','Preparing lighting'):
      (retrying?this.T('Reconnexion','Reconnecting'):this.T('Chargement de la piste','Loading track'))+'  ·  '+completed+' %'
   }
   for(;;){
    try{
     const ok=await this.stage.load(pack,{grid:racing,progress})
     if(!ok||this.dead)return
     break
    }catch(error){
     if(!error?.mediaFailed||this.dead||!await this.retryPanel())throw error
    }
   }
   this.pack=pack
   this.report=null;this.league=false
   this.replay=null;this.follow=0
   if(!racing){
    this.state='lobby'
    this.refreshClub()
    if(this.panel!=='custom'){
     const angle=[.643,.78,-.662,.62,-.69,.815,.69,-.61,.77,.42,-.61,.72,.69,-.725,.758,.729,.77,-.724,.69,-.74][pack.track.index]
     Object.assign(this.stage.rig,{orbit:angle,sky:1.08,reach:6.25})
     this.panel='';this.heldOrbit=false
    }
    this.carTime=0
   }else{
    this.panel=''
    this.stage.snap()
    this.replay=pack.track.impact?(pack.movie||new ImpactReplay(pack)):new Replay(pack)
    if(pack.movie)delete pack.movie
    this.state='count';this.left=restored?1.52:3.14;this.stage.L.startLight.value=0
    this.lastNumber=-1;this.waiting=true;this.countResume=!!restored
    this.hud.begin()
    this.nextSave=pack.clock+(pack.track.impact?1.68:4.5)
    this.finishTime=0
    this.accum=0
   }
   this.stage.world.fx.clear()
   this.snack.hidden=true
   this.render()
   this.paint(0)
   this.last=performance.now()
   this.refreshAt=this.last
   this.h.write()
   this.loader.hidden=true
  }catch(err){
    if(!this.dead)this.fallback(err)
  }finally{clearTimeout(blocker);this.busy=false;this.layer.inert=false}
 }
 render(){
  const view=choices[this.panel]||panels[this.state]
  const last=this.layer.querySelector('.vx-flow')?.scrollTop||0
  const focus=this.layer.contains(document.activeElement)?document.activeElement?.dataset.cr:''
  this.el.dataset.mode=this.state
  this.el.dataset.panel=this.panel
  this.el.classList.toggle('vx-impact',!!this.pack?.track.impact)
  this.layer.innerHTML=view?view(this):''
  this.hud.el.hidden=!racing(this.state)
  this.hud.gas.hidden=this.h.opts.auto||!this.pack.race||this.pack.track.impact&&this.pack.first>=0
  this.hud.el.classList.toggle('vx-manual',!this.hud.gas.hidden)
  const scroll=this.layer.querySelector('.vx-flow')
  if(scroll&&this.panel===this.wasPanel)scroll.scrollTop=last
  if(focus){
   const el=Array.from(this.layer.querySelectorAll('button')).find(b=>b.dataset.cr===focus)
   el?.focus({preventScroll:true})
  }
  this.wasPanel=this.panel
  this.dirty=true
 }
 zoom(n){
  let rig=this.stage.rig
  rig.reach=clamp(rig.reach-n*Math.max(.77,rig.reach*.118),3.51,30.5)
  this.dirty=true
 }
 exportLine(){
  const s=this.state==='finish'?this.report?.lesson:this.incoming||this.h.tape
  if(!s)return
  const blob=new Blob([JSON.stringify(readout(s))],{type:'application/json'})
  const url=URL.createObjectURL(blob),a=document.createElement('a')
  a.href=url
  a.download='Chrono-Rush-Echo-'+String(s.course+1).padStart(2,'0')+'-'+s.ms+'.json'
  this.el.appendChild(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),30000)
 }
 importLine(){
  const input=document.createElement('input')
  input.type='file';input.accept='.json,application/json'
  const h=this.h,index=h.current
  input.onchange=async()=>{
   try{
    const f=input.files[0]
    if(!f)return
    if(f.size>100000)throw Error('size')
    const data=JSON.parse(await f.text())
    if(this.dead||this.panel!=='school'||index!==h.current)return
    if(data?.game!=='Chrono Rush'||!Number.isInteger(data.course)||!layouts[data.course])throw Error('format')
    if(data.course!==index){this.notify(this.T('Ouvre le circuit ','Open track ')+layouts[data.course].name[this.en],4);return}
    const s=lesson(data,h.t)
    if(!s)throw Error('line')
    this.incoming=s;this.render()
   }catch{this.notify(this.T('Fichier Echo invalide','Invalid Echo file'))}
  }
  input.click()
 }
 savePhoto(){
  if(this.shooting)return
  this.shooting=true
  const title='Chrono-Rush-'+String(this.h.current+1).padStart(2,'0')+'-'+Date.now()+'.jpg'
  this.stage.capture(()=>this.paint(0)).then(blob=>{
   if(this.dead)return
   const url=URL.createObjectURL(blob)
   const a=document.createElement('a')
   a.href=url;a.download=title;this.el.appendChild(a);a.click();a.remove()
   setTimeout(()=>URL.revokeObjectURL(url),30000)
   this.notify(this.T('Photo prête','Photo ready'))
  }).catch(()=>this.notify(this.T('Photo indisponible sur cet appareil','Photo unavailable on this device'))).finally(()=>{this.shooting=false})
 }
 pause(){
  if(!racing(this.state))return
  this.lastRun=this.state
  this.input.release();this.audio.silence()
  this.state='pause';this.panel=''
  this.persist();this.render()
 }
 resume(){
  if(this.state!=='pause')return
  this.input.release()
  this.state=this.lastRun||'drive';this.last=performance.now()
  this.panel='';this.audio.arm();this.render()
 }
 changeView(){
  const o=this.h.opts
  if(this.state==='replay'){
   this.replayView=this.pack.track.impact?(this.replayView===4?0:this.replayView===1?4:1):(this.replayView+1)%5;this.stage.snap();this.dirty=true
   this.notify(this.replayView===4?this.T('Caméra TV','TV camera'):cameraNames[this.replayView][this.en],.82)
   return
  }
  o.view=this.pack.track.impact&&this.pack.first>=0?o.view===1?0:1:(o.view+1)%cameraNames.length
  this.stage.snap();this.h.write()
  this.dirty=true
  this.notify(cameraNames[o.view][this.en],.82)
 }
 back(){
  if(this.panel){
   if(this.panel==='custom'&&this.h.locked){this.h.pick(this.h.lastOwned);this.panel='';this.prepare('lobby');return}
   this.panel='';this.render();return
  }
  switch(this.state){
   case 'lobby':break
   case 'count':case 'drive':this.pause();break
   case 'pause':this.resume();break
   case 'photo':{
    Object.assign(this.stage.rig,this.savedRig)
    this.state=this.from;this.follow=this.wasFollowing||0;this.panel=this.beforePanel
    this.stage.snap();this.render()
    break
   }
   case 'replay':
    this.state='finish';this.follow=0;this.stage.snap();this.render();break
   case 'finish':this.prepare('lobby');break
  }
 }
 photo(){
  if(this.state==='photo'||this.busy)return
  if(racing(this.state))this.pause()
  this.from=this.state;this.beforePanel=this.panel;this.panel=''
  this.savedRig={...this.stage.rig}
  this.photoPack=this.state!=='lobby'&&this.pack.race
  this.wasFollowing=this.follow
  if(this.state!=='lobby')Object.assign(this.stage.rig,{orbit:.68,sky:1.18})
  this.stage.rig.reach=photoDistance(this.stage.camera.aspect)
  this.state='photo';this.audio.silence();this.stage.snap();this.render()
 }
 setting(cmd,value){
  const o=this.h.opts
  if(cmd==='tier'){
   o.tier=value
   this.h.select(this.h.current)
   this.panel=this.panel==='level'?'':this.panel
   this.h.write()
   if(this.h.t.index!==this.pack.track.index){this.prepare('lobby');return}
  }else if(cmd==='quality'){o.quality=value-1;this.resize();if(this.stage.quality>=2)this.stage.upgrade()}
  else if(['view','assist','stripe'].includes(cmd))o[cmd]=value
  else if(['labels','auto','guide','reduced'].includes(cmd))o[cmd]=!!value
  if(['reduced','view'].includes(cmd))this.stage.snap()
  if(cmd==='assist')this.pack.assist=o.assist
  if(cmd==='stripe')this.stage.ride(o.color,o.stripe)
  this.h.write();this.render()
 }
 endPreview(){
  if(!this.sample)return
  this.sample=null;this.revPose=null
  this.layer.querySelector('[data-cr=rev]')?.setAttribute('aria-pressed','false')
  this.audio.silence()
  this.dirty=true
 }
 audition(){
  if(this.panel!=='custom'||this.state!=='lobby')return
  if(this.sample){this.endPreview();return}
  if(this.api.muted?.()){this.notify(this.T('Active le son pour écouter','Turn the sound on to listen'));return}
  this.audio.arm()
  if(!this.audio.armed){this.notify(this.T('Audio indisponible','Audio unavailable'));return}
  this.sample={id:this.h.opts.driver,elapsed:0}
 }
 previewEngine(dt){
  const cue=this.sample
  if(this.panel!=='custom'||this.state!=='lobby'||cue.elapsed>=3.65||this.api.muted?.()){
    this.endPreview()
    return
  }
  const motion=this.revPose=this.audio.preview(cue.id,cue.elapsed)
  cue.elapsed+=dt
  const b=this.layer.querySelector('[data-cr=rev]')
  if(b){
   b.setAttribute('aria-pressed','true')
   b.style.setProperty('--power',Math.min(1,motion.rpm/8000))
   b.querySelector('b').textContent=String(50*round(motion.rpm/50))+(this.en?' rpm':' tr/min')
  }
 }
 action(token){
  if(this.dead||this.busy||this.shooting||!token)return
  const [cmd,arg]=token.split('/'),v=Number(arg),h=this.h,o=h.opts,pack=this.pack
  const atMenu=this.state==='lobby',race=racing(this.state)
  if(choices[cmd]){
   if(cmd==='school')this.incoming=null
   this.panel=cmd;if(cmd==='routes')this.area=h.t.world
   this.render();return
  }
  switch(cmd){
   case 'exportLine':this.exportLine();return
   case 'importLine':this.importLine();return
   case 'echo':o.echo=!!v;break
   case 'teach':{
    const s=this.state==='finish'?this.report?.lesson:this.incoming
    const safe=!h.duel&&lesson(s,h.t)
    if(!safe)return
    h.lessons[h.current]=safe;o.echo=true;this.incoming=null;h.write()
    this.notify(h.failed?this.T('En mémoire pour cette session','Saved for this session'):this.T('Echo a appris ta conduite','Echo learned your line'))
    this.render();return
   }
   case 'vsEcho':
    if(!h.tape||h.duel)return
    h.setMode('race');o.echo=true;h.write();this.panel=''
    if(h.checkpoint){this.prepare('lobby');this.notify(this.T('Nouveau départ pour défier Echo','Start a new race to challenge Echo'));return}
    this.audio.arm();this.prepare('count');return
   case 'rev':this.audition();return
   case 'back':this.endPreview();this.back();return
   case 'resume':this.resume();return
   case 'pause':this.pause();return
   case 'lobby':this.persist();this.panel='';h.select(h.current);this.prepare('lobby');return
   case 'showCar':
    if(this.state==='finish'){
     this.panel='';h.select(h.current)
     if(!h.owns(v))return
    }else if(!atMenu)return
    this.endPreview();h.pick(v);this.panel='custom';this.prepare('lobby');return
   case 'car':{
    const preview=this.panel==='custom'
    const n=preview?8:h.nextCar<0?8:h.nextCar
    this.endPreview();h.pick((o.driver+v+n)%n);this.prepare('lobby');return
   }
   case 'mode':h.setMode(arg);if(h.t.index!==pack.track.index){this.prepare('lobby');return}this.refreshClub();break
   case 'paint':o.color=v;this.stage.ride(v,o.stripe);break
   case 'ghost':h.switchGhost();this.refreshClub();break
   case 'region':this.area=v;this.render();return
   case 'track':h.select(v);this.panel='';this.prepare('lobby');return
   case 'tier':case 'quality':case 'assist':case 'guide':case 'labels':case 'view':case 'stripe':case 'reduced':case 'auto':this.setting(cmd,v);return
   case 'start':case 'retry':case 'next':case 'continue':{
    if(this.h.locked)return
    if(cmd==='start'&&!atMenu||cmd==='next'&&this.state!=='finish'||cmd==='retry'&&this.state==='finish'&&pack.mode==='cup')return
    this.audio.arm()
    if(cmd==='next'){
      if(this.h.duel)return
      if(pack.mode==='cup')h.select(pack.track.index)
      else if(pack.track.impact)h.select(16+(h.current-15)%4)
      else if(pack.track.hyper)h.select(12+(h.current-11)%4)
      else h.select((h.current+1)%layouts.length)
    }
    const restored=cmd==='continue'?h.restore():null
    if(cmd==='continue'&&!restored){h.checkpoint=null;this.notify(this.T('Reprise indisponible','Cannot restore this run'));this.render();return}
    if(cmd!=='continue'&&!h.single)h.checkpoint=null
    this.prepare('count',restored,cmd==='retry'?pack.seed:null)
    return
   }
   case 'recover':
    if(pack.track.impact)return
    if(pack.player.done||atMenu||this.state==='photo')return
    recover(pack.player);this.stage.snap();this.stage.world.fx.clear()
    this.hud.call(this.T('Dernière porte','Last checkpoint'))
    if(this.state==='pause')this.resume()
    return
   case 'camera':if(race||this.state==='replay')this.changeView();return
   case 'photo':this.photo();return
   case 'zoom':this.zoom(v);return
   case 'angle':Object.assign(this.stage.rig,{orbit:.68,sky:1.24,reach:photoDistance(this.stage.camera.aspect)});this.dirty=true;return
   case 'savePhoto':this.savePhoto();return
   case 'table':this.league=!!v;this.render();return
   case 'replay':
    this.input.release();this.audio.silence();this.stage.snap();this.stage.world.fx.clear()
    this.replayView=o.reduced?o.view:4
    this.analysis=false;this.state='replay';this.frozen=false;this.at=0;this.follow=0;this.rate=1;this.audio.arm();this.render();return
   case 'analysis':
    if(this.state==='replay'&&!pack.track.impact){this.analysis=!this.analysis;this.render()}
    return
   case 'moment':{
    if(this.state!=='replay'||!this.analysis&&!pack.track.impact)return
    this.at=this.replay.nextClip(this.at,this.follow)
    this.stage.snap();this.stage.world.fx.clear();this.dirty=true
    return
   }
   case 'freeze':
    if(this.at>=this.replay.duration){this.at=0;this.stage.snap();this.stage.world.fx.clear()}
    this.frozen=!this.frozen;this.render();return
   case 'follow':{
    if(pack.track.impact){
     const path=[0,...pack.list.filter(c=>c.id&&c.active).sort((a,b)=>a.released-b.released).map(c=>c.id)]
     if(path.length===1){this.notify(this.T('Aucune autre voiture touchée','No other car hit'));return}
     this.follow=path[(path.indexOf(this.follow)+1)%path.length]
    }else this.follow=(this.follow+1)%pack.list.length
    if(this.follow)this.stage.upgrade(this.follow)
    this.stage.snap();this.render();return
   }
   case 'rate':this.rate=({.25:.5,.5:1,1:1.5,1.5:.25})[this.rate];this.render();return
   default:return
  }
  this.h.write();this.render()
 }


 onEvent=(name,r,power)=>{
  const {hud,stage,h,pack,T}=this
  this.audio.event(name,power)
  switch(name){
   case 'crash':stage.impulse(clamp(power*.029,.21,1.4));break
   case 'pulse':stage.impulse(.89);break
   case 'chain':{
    const tag=pack.chain>1?'  ·  ×'+min(3,1+.25*(pack.chain-1)).toLocaleString(this.en?'en-US':'fr-FR'):''
    hud.call('+'+power.toLocaleString(this.en?'en-US':'fr-FR')+tag,.68,'good')
    break
   }
   case 'bump':case 'contact':
    stage.impulse(name==='contact'?1.09:clamp(power*.066,.22,.93));stage.world.fx.contact(r,name==='contact');break
   case 'land':
    stage.impulse(.89)
    if(pack.track.hyper&&r.takeoff)hud.call(T('Saut de ','Jump · ')+round(r.s-r.takeoff)+' m',1.17,'good')
    break
   case 'gap':hud.call(T('Prends plus de vitesse','Take the jump faster'),1.08,'bad');break
   case 'edge':hud.call(T('Sortie de piste','Off track'),1.02,'bad');break
   case 'check':{
    const time=r.times[r.check],best=(pack.ghost?.record||h.best)?.times?.[r.check]
    const diff=time-best
    const text=best&&!pack.race?(diff<0?'−':'+')+abs(diff).toFixed(3)+' s':clock(time)
    hud.call(T('Porte ','Gate ')+r.check+'  ·  '+text,1.28,best&&!pack.race&&diff<0?'good':'')
    this.nextSave=pack.clock
    break
   }
  }
 }
 finish(){
  const p=this.pack
  this.input.release();this.state='finish'
  if(p.track.impact||p.player.ticks%5)this.replay.record(p,true)
  this.lastFrame=p.list.map(o=>({...o,over:0}))
  const results=p.track.impact?[]:classify(p)
  this.report=this.h.finish(p,results)
  if(!this.h.duel&&!p.track.hyper&&!p.track.impact)this.report.lesson=recorded(p)
  if(!p.race&&this.h.sharing){
   const report=this.report
   report.club={state:'loading'}
   this.h.club.compete(p).then(result=>{
    report.club=result
    if(!this.dead&&!this.busy&&this.state==='finish'&&!this.panel&&this.report===report)this.render()
   })
  }
  this.league=!!this.report.over
  this.finishTime=0;this.stage.world.fx.clear();this.stage.snap();this.render()
 }
 advance(dt){
  const {pack:p,stage:s,hud,audio}=this
  if(this.state==='count'){
   if(!this.waiting)this.left=max(0,this.left-dt)
   this.waiting=false
   const n=min(3,ceil(this.left))
   s.L.startLight.value=this.left>0?3.14-this.left:4
   if(n!==this.lastNumber){
    hud.signal(n?String(n):'GO')
    audio.event(n?'count':'go')
    this.lastNumber=n
   }
   if(!this.left){
    this.state='drive';this.started=p.clock;this.accum=0
    this.render()
   }
  }
  if(this.state==='drive'){
   if(p.clock-this.started>.58){
    if(!hud.lights.hidden)hud.signal('')
    if(p.clock-this.started>1.45)s.L.startLight.value=0
   }
   this.accum+=min(dt,.147)*(p.track.impact?slowdown(p,this.h.opts.reduced):1)
   while(this.accum>=STEP){
    this.accum-=STEP
    if(p.track.impact){
     stepImpact(p,this.axes,this.onEvent)
     this.input.queuedBrake=false
    }
    else advance(p,this.axes,this.onEvent)
    this.replay.record(p)
    if(p.player.done){this.finish();break}
   }
   if(p.clock>=this.nextSave){
    this.persist();this.nextSave=p.clock+(p.track.impact?1.72:5.25)
   }
  }
  if(this.state==='replay'&&!this.frozen){
    const was=this.at
    this.at=min(this.replay.duration,this.at+dt*this.rate)
    if(p.track.impact){
     const hit=p.breaks.find(e=>e.at>was&&e.at<=this.at&&(e.kind===1||e.power>9))
     if(hit)audio.event(hit.kind===1?'pulse':'crash',hit.power)
    }
    if(this.at>=this.replay.duration){this.frozen=true;this.render()}
    this.dirty=true
  }
  if(this.state==='finish')this.finishTime+=dt
  if(racing(this.state)||this.state==='finish'&&this.finishTime<1.67){
    const slow=p.track.impact?slowdown(p,this.h.opts.reduced):1
    audio.play(p,this.state,this.h.opts.view===3&&!(p.first>=0),slow,this.state==='finish'?this.finishTime:this.activeTime)
  }else if(this.state==='replay'&&!this.frozen){
    const cars=this.replay.seek(this.at),focus=cars[this.follow]
    const list=this.follow?[focus,...cars.filter(c=>c!==focus)]:cars
    audio.play({list,player:focus,track:p.track},'replay',this.replayView===3,this.rate,this.at)
  }else if(this.sample)this.previewEngine(dt)
  else if(audio.running)audio.silence()
 }
 paint(dt){
  const {stage:s,pack:p,state,h}=this
  if(!s||!p||!s.live)return
  const scene=state==='photo'?this.from:state
  let time=this.activeTime,kind=state
  let props={mode:h.opts.view,left:this.left,rear:this.axes.rear,drawer:!!this.panel,freeze:this.heldOrbit}
  if(scene==='lobby'){
    time=this.carTime
    props.garage=true
    if(this.revPose&&!h.opts.reduced)props.rev=this.revPose
    if(state==='lobby')kind='garage'
  }
  if(state==='pause')kind=this.lastRun||'drive'
  if(scene==='finish'){
    props.poses=this.lastFrame;time=h.opts.reduced?0:this.finishTime
  }
  if(scene==='replay'){
    props.poses=this.replay.seek(this.at)
    if(p.track.impact){props.cargo=this.replay.cargo;props.impactClock=this.at}
    props.mode=this.replayView
    props.rear=false
    time=this.at
    if(this.follow&&props.mode===3&&!s.close[this.follow])props.mode=0
    if(state==='replay'){
      if(this.analysis&&!p.track.impact){props.tape=this.replay;analysisHUD(this,props.poses[this.follow])}
      if(p.track.impact){
       const box=this.layer.querySelector('.vx-impact-clip')
       const hit=p.breaks.findLast(e=>e.at<=this.at)
       if(box)box.textContent=(hit?.total||0).toLocaleString(this.en?'en-US':'fr-FR')+' pts'
      }
      const input=this.layer.querySelector('[data-scrub]')
      if(input)input.value=this.at
      const stamp=this.layer.querySelector('.vx-playhead')
      if(stamp)stamp.textContent=clock(this.at,1)
    }
  }
  if(scene==='replay'||state==='photo')props.follow=this.follow
  s.draw(kind,time,state==='replay'&&this.frozen?0:state==='replay'?dt*this.rate:dt,props)
  if(racing(state))this.hud.paint()
  this.dirty=false
 }
 tick(stamp){
  if(this.dead)return
  this.raf=requestAnimationFrame(this.tick)
  const dt=clamp((stamp-(this.last||stamp))/1000,0,.2)
  this.last=stamp
  if(this.busy||!this.pack||this.gpuLost||document.hidden||this.shooting)return
  if(dt>.002&&dt<.19)this.fps=this.fps?this.fps*.956+.044/dt:1/dt
  try{
   if(document.querySelector('dialog[open]')&&racing(this.state))this.pause()
   this.input.poll()
   if(this.busy||this.dead)return
   if(racing(this.state))this.activeTime+=dt
   if(this.state==='lobby')this.carTime+=dt
   this.stage.auto(dt,this.state==='drive')
   this.advance(dt)
   const driving=racing(this.state)
   const idle=this.state==='lobby'||this.state==='finish'
   const redraw=driving||this.stage.redraw||this.dirty||idle&&!this.h.opts.reduced&&stamp-this.paintTime>34
   if(redraw){
    this.paint(driving||this.state==='replay'?dt:0)
    this.paintTime=stamp;this.stage.redraw=false
   }
  }catch(e){this.fallback(e)}
 }
 dispose(){
  if(this.dead)return
  this.persist()
  this.dead=true;this.events.abort()
  cancelAnimationFrame(this.raf);clearTimeout(this.flash);clearTimeout(this.rescue)
  this.observe?.disconnect()
  this.input?.dispose();this.hud?.destroy()
  this.audio?.dispose();this.stage?.dispose()
  if(__DEV__)delete this.el.testController
 }
}
