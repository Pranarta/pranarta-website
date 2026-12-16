import * as T from 'three'
import {Media,carFile} from './media.mjs'
import {clamp,mix,ease,vec,loadTexture,lightKit} from './lights.mjs'
import {Optics} from './optics.mjs'
import {vehicles,paints,carObject,vehicleData} from './motors.mjs'
import {route,at} from './course.mjs'
import {circuit,vehiclePose,still} from './world.mjs'
import {point,frame,ramp,ground} from './path.mjs'
import {driveCamera,galleryCamera,cameraRig,raceDirector} from './camera.mjs'
import {dashboard} from './dashboard.mjs'
import {effects} from './effects.mjs'
import {stuntCar,arenaCamera,arenaPieces} from './stunts.mjs'
import {racingLine} from './racingline.mjs'
const {abs,sin,cos,min,max,ceil,round,exp,PI}=Math

function content(){
 const data=new Map(),assets=new Set()
 let disposed=false
 const get=(id,fn)=>{
  // A transient connection drop on any one of the model or texture
  // requests should not send the whole race into the classic renderer.
  if(!data.has(id))data.set(id,fn().catch(async err=>{
    if(disposed||err?.mediaFailed||location.protocol==='file:')throw err
    await new Promise(resolve=>setTimeout(resolve,370))
    if(disposed)throw err
    return fn()
  }).then(obj=>{
    if(disposed)obj.dispose()
    else assets.add(obj)
    return obj
  }).catch(err=>{data.delete(id);throw err}))
  return data.get(id)
 }
 return {get,resetGPU(){for(const m of assets)m.dispose()},dispose(){disposed=true;for(const m of assets)m.dispose();assets.clear();data.clear()}}
}
function pose(r){
 if(r.done&&r.over>0){
   const t=Math.min(3.35,r.over),s=r.s+Math.min(96,r.v*(1-Math.exp(-t*.73))/.73)
   return {...r,s,v:r.v*Math.exp(-t*1.1),turn:r.turn*Math.exp(-t*6),dx:0,spin:r.spin+(s-r.s)/.345,braking:true}
 }
 return r
}
function garageSpot(t){
 const s=[34,34,41,43,38,34,48,42,40,67,45,43,50,53,49,42,37,43,41,38][t.index]
 return {s,x:1.75,air:0,v:0,dx:0}
}
export class Stage{
 constructor(canvas,language,options){
  this.canvas=canvas
  this.lang=language
  this.opts=options
  this.live=true;this.token=0
  this.supportsMotion=!options.reduced
  this.r=new T.WebGLRenderer({canvas,powerPreference:'high-performance',alpha:false,antialias:false,preserveDrawingBuffer:false,stencil:false})
  this.r.info.autoReset=false
  this.L=lightKit()
  this.dash=dashboard();this.L.dashMap.value=this.dash.map
  this.optics=new Optics(this.r,this.L,options.reduced)
  this.assets=content()
  this.media=new Media()
  this.camera=new T.PerspectiveCamera(54,16/9,.055,3500)
  this.rig=cameraRig()
  this.maps={}
  this.width=0;this.height=0
  this.cars=[];this.close=[];this.frames=[];this.display=[]
  this.simClock=0
  this.dpr=1
  this.draws=0
  this.mobile=matchMedia('(pointer:coarse)').matches
  this.autoQuality=this.mobile?1:2
  this.frameTime=16;this.good=0;this.slow=0;this.grace=81
  this.quality=-1
  this.r.debug.onShaderError=(gl,program,vertex,fragment)=>{
    const error=[gl.getProgramInfoLog(program),gl.getShaderInfoLog(vertex),gl.getShaderInfoLog(fragment)].filter(Boolean).join('\n')
    this.shaderError=new Error(error||'WebGL program failure')
  }
 }
 resize(w,h,dpr=window.devicePixelRatio||1){
  w=max(2,w);h=max(2,h)
  const q=this.opts.quality<0?this.autoQuality:this.opts.quality
  const pixels=[747000,1560000,3134000,8294400][q]
  const scale=min([1,1.52,1.96,3][q],q===3?max(dpr,1.58):dpr,Math.sqrt(pixels/(w*h)),this.r.capabilities.maxTextureSize/max(w,h))
  if(w===this.width&&h===this.height&&scale===this.scale&&q===this.quality)return
  this.width=w;this.height=h;this.dpr=dpr;this.quality=q;this.scale=scale
  this.camera.aspect=w/h;this.camera.updateProjectionMatrix()
  this.layout=w/h<1.08?'portrait':h<488||w<818?'short':'wide'
  this.optics.size(round(w*scale),round(h*scale),q)
  this.grace=max(this.grace,42)
 }
 auto(delta,racing){
  if(this.opts.quality>=0||!racing||delta<.003)return
  if(this.grace>0){this.grace-=delta>.069?4:1;return}
  this.frameTime=mix(this.frameTime,delta*1000,.034)
  this.slow=this.frameTime>29?this.slow+(this.frameTime>62?6:1):max(0,this.slow-2)
  this.good=this.frameTime<17.5?this.good+1:0
  if(this.slow>66&&this.autoQuality>0){
    this.autoQuality--;this.slow=this.good=0;this.frameTime=17
    this.resize(this.width,this.height,this.dpr)
  }else if(this.good>400&&this.autoQuality<(this.mobile?1:2)){
    this.autoQuality++;this.slow=this.good=0
    this.resize(this.width,this.height,this.dpr)
  }
 }
 async textures(files){
  await Promise.all(files.map(async k=>{
    const v=await this.assets.get(k,()=>loadTexture(k+'.webp',this.r,true,this.media))
    if(this.live)this.maps[k]=v
  }))
 }
 model(i,low=false){
  if(i===7)i=0
  return this.assets.get('car'+i+(low?'L':'F'),()=>vehicleData(i,low,this.media))
 }
 detach(){
  this.close.forEach(c=>c?.dispose());this.close.length=0
  this.cars.forEach(c=>c.dispose())
  this.cars.length=0
  this.ghost?.dispose();this.ghost=null
 }
 async load(pack,{grid=true,force=false,progress}={}){
  const id=++this.token,t=pack.track,entries=grid?pack.list:[pack.player]
  const files=['interior','asphalt','rock','sky'+t.world]
  if(t.world!==2)files.push(t.world===1?'sand':'cliff')
  const ghost=grid&&pack.ghost?(vehicles[pack.ghost.record.model]?pack.ghost.record.model:pack.player.model):null
  const names=[...entries.map(c=>carFile(c.model,!!c.id)),...files.map(f=>f+'.webp')]
  if(ghost!==null)names.push(carFile(ghost,true))
  this.media.watch(names,progress)
  const next=await Promise.all([this.textures(files),...entries.map(r=>this.model(r.model,!!r.id)),ghost!==null?this.model(ghost,true):null])
  if(!this.live||id!==this.token)return false
  this.media.watch([],null)
  progress?.(100,100,false)
  this.detach()
  if(force||!this.world||this.world.t.index!==t.index||this.world.t.heading[170]!==t.heading[170]||this.world.t.pads[0].x!==t.pads[0].x){
   this.world?.dispose()
   this.world=circuit(t,this.L,this.maps,this.lang)
   this.world.fx=effects(this.world.scene,this.L,t,this.opts.reduced)
   if(t.impact)this.world.arena=arenaPieces(this.world.scene,this.L,t)
   this.optics.grade.uniforms.exposure.value=this.world.env.exp
  }else this.world.fx.clear()
  const {scene}=this.world
  for(const [j,r] of entries.entries()){
   const c=carObject(next[1+j],this.L,this.maps,paints[r.color][0],false,r.model,t.impact)
   scene.add(c.container);this.cars.push(c)
  }
  if(grid&&pack.ghost){
   this.ghost=carObject(next.at(-1),this.L,this.maps,paints[0][0],true,vehicles[pack.ghost.record.model]?pack.ghost.record.model:pack.player.model)
   scene.add(this.ghost.container)
  }
  this.L.haveEnv.value=0
  this.L.startLight.value=0
  this.optics.grade.uniforms.fade.value=1
  this.ride(pack.player.color,this.opts.stripe)
  this.rig.prev=-3000
  this.grace=55
  this.world.fx.clear()
  this.pack=pack;this.grid=grid
  if(grid&&pack.race&&!t.impact&&this.quality>=2&&!navigator.connection?.saveData)this.upgrade()
  return true
 }
 async upgrade(forceIndex=0){
  const token=this.token
  if(!this.pack?.race||!this.grid||this.pack.track.impact&&!forceIndex)return
  const indices=forceIndex?[forceIndex]:[2,1,3,4,5]
  for(const i of indices){
   if(!this.live||this.token!==token)return
   if(this.close[i])continue
   const r=this.pack.list[i]
   try{
    const data=await this.model(r.model,false)
    if(!this.live||this.token!==token||this.close[i])continue
    const c=carObject(data,this.L,this.maps,paints[r.color][0],false,r.model,this.pack.track.impact)
    c.container.visible=false
    this.world.scene.add(c.container)
    this.close[i]=c
    this.redraw=true
   }catch{/* The lower-detail mesh is already playable. */}
  }
 }
 ride(color,stripe){
  if(!this.cars[0])return
  const u=this.cars[0].uniforms
  u.paint.value.set(paints[color][0]);u.livery.value=[0,.37,1][stripe]||0
 }
 // Detach GPU allocations while they still belong to the old context.
 // Keep the decoded images and vertex arrays in memory. Three will upload
 // those on the first frame after restoration, without another download.
 releaseContext(){
   const seen=new Set()
   const release=resource=>{
    if(!resource||seen.has(resource))return
    seen.add(resource)
    resource.dispose()
   }
   this.optics.dispose()
   this.optics.landScene=null
   this.world?.scene.traverse(node=>{
    release(node.geometry)
    if(node.isInstancedMesh)release(node)
    if(!node.material)return
    for(const mat of [node.material].flat()){
     if(!mat||seen.has(mat))continue
     for(const u of Object.values(mat.uniforms||{})){
      const tex=u.value
      if(tex?.isTexture&&!tex.isRenderTargetTexture&&!tex.isDepthTexture)release(tex)
     }
     release(mat)
    }
   })
   this.assets.resetGPU()
   this.dash.dispose()
 }
 snap(){
   const a=this.rig
   a.prev=-30000;a.bump=0;a.mode=-1
   this.L.haveEnv.value=0
 }
 impulse(n=1){this.rig.bump=min(2,max(n,this.rig.bump))}
 draw(kind,time,dt,props={}){
  if(!this.live||!this.world||!this.cars[0])return
  const {camera,L,world,rig,cars,r,opts,pack}=this
  const {scene,t}=world
  if(camera.userData.shifted){camera.updateProjectionMatrix();camera.userData.shifted=false}
  const garage=kind==='garage',photo=kind==='photo',finish=kind==='finish',start=kind==='count'
  const mode=props.mode??opts.view
  const reduced=opts.reduced
  const poses=props.poses||pack.list
  const main=props.follow||0
  const setup=garage||photo&&props.garage
  const data=setup?[{...garageSpot(t),...props.rev}]:poses
  const clock=props.impactClock??pack.clock
  const playing=!!t.impact&&!setup
  const crashed=playing&&pack.first>=0&&clock>=pack.first
  const pov=mode===3&&!garage&&!finish&&!photo&&!props.rear&&!crashed
  let boost=0,aim
  L.reduced.value=Number(reduced)
  L.lightClock.value=reduced?0:time
  if(world.fx.fall)world.fx.fall.visible=!reduced
  world.terrain?.animate?.(L.lightClock.value)
  L.showcase.value=setup||finish?1:photo?.56:0
  scene.userData.boards.visible=!setup
  if(t.impact)world.arena(pack,playing,props,clock,kind)
  for(const a of L.carsOnRoad.value)a.set(0,0,0,0)
  this.display.length=0
  const high=photo||this.quality>=2
  let nearest=0,minDistance=18
  if(high&&!photo&&this.quality===2){
   for(let j=1;j<cars.length;j++){
    const a=data[j]
    if(!a)continue
    let dist=Math.hypot(a.s-data[main].s,a.x-data[main].x)
    if(dist<minDistance){nearest=j;minDistance=dist}
   }
  }
  let mainCar=cars[main]
  for(let i=0;i<cars.length;i++){
    const state=data[i],alternate=this.close[i]
    let c=cars[i]
    if(alternate)alternate.container.visible=false
    c.container.visible=false
    if(!state||abs(state.s-data[main].s)>355||i!==main&&state.respawn>.13)continue
    if(alternate&&(i===main||high&&(i===nearest||(photo||this.quality===3)&&abs(state.s-data[main].s)<21)))c=alternate
    if(i===main)mainCar=c
    const a=pose(state)
    c.container.visible=true
    const cfg={...a,pov:pov&&i===main}
    const f=playing?stuntCar(c,cfg,i===main?L:null,pack,clock):vehiclePose(c,t,cfg,i===main?L:null)
    if(i===main)aim=f
    if(a.respawn){
     const u=.95-a.respawn
     if(a.missed==='gap'||abs(a.x)>11.55){
      c.root.position.y-=12*u*u
      c.root.rotation.z+=Math.sign(a.x)*u*.42
     }
    }
    this.frames[i]=f
    if(i<6&&!a.air&&!a.respawn&&(!playing||i===0&&!crashed)){
     L.carsOnRoad.value[i].set(a.s,a.x,-c.root.rotation.y,a.braking?2:1)
     L.axles.value[i].copy(c.axles)
     // The road shader computes tyre contact from the actual wheel mounts.
     // Keep the cheaper soft footprint for low quality and low-altitude jumps.
     if(this.quality>0)c.footprint.visible=false
    }
    this.display.push(a)
  }
  const player=pose(data[main])
  if(props.tape&&!world.line)world.line=racingLine(world,L)
  world.line?.(props.tape,time,main)
  this.optics.mirrorCar=pov?mainCar:null
  if(pov)this.dash.update(t,player,time)
  if(this.ghost){
    const show=!!pack.ghost.active&&!photo&&!finish&&abs(player.s-pack.ghost.data.s)>.8
    this.ghost.container.visible=show
    if(show)vehiclePose(this.ghost,t,pack.ghost.data)
  }
  if(setup||photo){
   galleryCamera(camera,rig,aim,this.layout,props.drawer,opts.reduced||props.freeze?0:sin(time*.24),photo)
   L.speed.value=0
  }else if(finish&&playing){
   arenaCamera(camera,rig,pack,aim,player,mode,clock,dt,kind,reduced)
   L.speed.value=0
  }else if(finish){
   const a=.81+sin(time*.61)*.206
   still(camera,aim,a,1.42,7.27*(camera.aspect<1?1.42:1),.48,camera.aspect<1?0:-1.72)
   camera.fov=camera.aspect<1?51:39;camera.updateProjectionMatrix()
   L.speed.value=0
  }else{
   if(playing&&(crashed||main||mode===4||mode<2&&!props.rear)){
    arenaCamera(camera,rig,pack,aim,player,mode,clock,dt,kind,reduced)
    boost=player.boost&&!crashed?1:0
    if(crashed)L.speed.value=0
   }else if(kind==='replay'&&mode===4)raceDirector(camera,t,player,aim)
   else boost=driveCamera(camera,rig,t,player,aim,mainCar,mode,props.rear,time,dt,reduced)
   if(start&&!pov&&mode<2&&!reduced&&!props.rear){
    const x=ease(.0,2.55,props.left)
    const narrow=clamp(1.24-camera.aspect,0,1)
    const p=aim.p.clone().addScaledVector(aim.u,1.28).addScaledVector(aim.f,-5.17-narrow*3.35).addScaledVector(aim.right,-2.36+narrow*.87)
    const q=camera.quaternion.clone()
    camera.position.lerp(p,x)
    const a=aim.p.clone().addScaledVector(aim.u,.92)
    camera.lookAt(a)
    camera.quaternion.slerp(q,1-x)
    camera.fov=mix(camera.fov,42+clamp(1.38-camera.aspect,0,1)*18,x);camera.updateProjectionMatrix()
   }
  }
  camera.updateMatrixWorld()
  const fade=player.respawn>0?clamp((player.respawn-.12)*2,0,1):1
  this.optics.grade.uniforms.fade.value=fade
  this.optics.grade.uniforms.reduceMotion.value=Number(reduced)
  this.optics.glare=reduced?.26:1
  if(!setup&&!photo&&!finish)world.fx.update(dt,playing?crashed?[]:[player]:this.display,this.canvas.height)
  this.optics.r.info.reset()
  this.optics.draw(scene,camera,dt,time,boost,garage||photo||finish)
  if(this.shaderError)throw this.shaderError
  this.draws++
 }
 async capture(draw){
  const {optics,camera}=this
  const w=this.width,h=this.height
  // Memory is shared by the browser and the GPU on handhelds. Never ask
  // a phone for the large desktop multisample and shadow attachments.
  const ceiling=this.mobile?Math.max(3264000,w*h*this.scale**2):8294400
  const extra=min((this.mobile?2732:3840)/max(w,h),Math.sqrt(ceiling/(w*h)),this.r.capabilities.maxTextureSize/max(w,h))
  try{
   optics.size(round(w*extra),round(h*extra),this.mobile?Math.max(1,this.quality):3)
   draw()
   return await new Promise((ok,fail)=>this.canvas.toBlob(blob=>blob?ok(blob):fail(Error('No pixels')),'image/jpeg',.965))
  }finally{
   optics.size(round(w*this.scale),round(h*this.scale),this.quality)
   draw()
  }
 }
 dispose(){
  this.live=false;this.token++;this.media.dispose()
  this.detach()
  this.world?.dispose()
  this.optics.dispose();this.assets.dispose();this.dash.dispose()
  this.r.dispose()
  if(!this.r.getContext().isContextLost())this.r.forceContextLoss()
 }
}
