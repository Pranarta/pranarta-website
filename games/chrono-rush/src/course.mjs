// Chrono Rush · Skyways. Authoring units are metres, seconds and degrees.
// Each bend has smooth transitions. The ribbon's tangent drives both physics
// and projection. The projected camera never feeds back into the clock.
const {sin,cos,abs,min,max,exp,round,floor,PI}=Math
const TAU=PI*2, STEP=1/120, HALF=12, REPLAY=6, LIMIT=3600
const clamp=(x,a,b)=>min(b,max(a,x))
const mix=(a,b,t)=>a+(b-a)*t
// Three difficulty levels per region. A section is [metres, bend in degrees,
// optional boost lane, gap length, gate at entry]. Keep enough straight after
// each jump to land even at 74 m/s. The first three routes retain v1 geometry.
function course(name,medals,sections){
 const road=[],checks=[],jumps=[],pads=[]
 let s=0
 for(const [length,angle=0,lane,gap,gate] of sections){
   road.push([length,angle])
   if(gate)checks.push(s)
   const lip=s+round(length*.44)
   if(gap)jumps.push([lip,gap])
   if(lane!=null)pads.push([gap?lip-44:s+round(length*.55),lane])
   s+=length
 }
 return {name,medals,road,checks,jumps,pads}
}
const layouts=[
 {name:['Aube alpine','Alpine dawn'],medals:[22,27,37],
  road:[[122],[123,68],[226],[135,-72],[128,-58],[198],[121,54],[167]],
  checks:[242,714,1044], jumps:[[356,32],[822,36]],
  pads:[[62,0],[298,4],[508,-5],[768,-4],[985,4],[1110,-4]]},
 {name:['Ligne de crête','Ridgeline'],medals:[29,34,47],
  road:[[92],[108,-68],[104,60],[191],[132,85],[117,-88],[208],[135,-87],[103,66],[210],[110,56],[88]],
  checks:[307,742,1190], jumps:[[405,39],[858,41],[1298,43]],
  pads:[[52,-5],[250,4],[365,-5],[557,5],[818,4],[993,-6],[1140,5],[1253,-5],[1462,6]]},
 {name:['Zénith','Zenith'],medals:[37,44,56],
  road:[[106],[146,99],[117,-88],[209],[142,-105],[113,76],[203],[146,100],[147,-93],[185],[144,-98],[214],[119,84],[100]],
  checks:[373,834,1336,1663], jumps:[[480,46],[944,45],[1433,46],[1770,49]],
  pads:[[65,6],[181,4],[313,-5],[442,5],[657,-6],[783,6],[900,-6],[1119,5],[1260,-6],[1392,6],[1581,-6],[1726,6],[1961,-5]]},
 // Sandstone • downhill runway, river switchbacks, long hairpins.
 course(['Mirage','Mirage'],[22,27,37],[
   [254,0,0,32],[130,-51,-4],[124,0,0],[174,94,4,0,true],[206,0,2,38],
   [112,45],[116,-46,-4,0,true],[112,0,0]]),
 course(['Les Méandres','River bends'],[30,36,47],[
   [116,0,4],[150,92,5],[120,-64],[123,72,5],[213,0,-4,41,true],[173,-107,-5],
   [115,62,4],[106,-51],[224,0,3,44,true],[138,89,6],[132,-66,-5],[154,0,-3,0,true]]),
 course(['Mesa rouge','Red Mesa'],[37,44,55],[
   [128,0,-5],[207,-138,-6],[110,56,4],[222,0,6,46,true],[134,85],[130,-84,-6],
   [181,125,6],[230,0,-5,50,true],[168,-111,-6],[126,-75],[200,0,5,45,true],
   [116,71,5],[158,0,-6]]),
 // Neon • a coastal boulevard, a ring road and a succession of quick esses.
 course(['Baie électrique','Electric bay'],[25,30,39],[
   [130,0,-2],[172,-75,-4],[135,-55],[272,0,0,35,true],[100,39,4],[135,56],
   [131,58,4,0,true],[112,-44,-4],[202,0,-2,36]]),
 course(['Orbital','Orbital'],[33,39,50],[
   [110,0,0],[182,110,5],[116,53],[228,0,5,42,true],[141,82,6],[135,80],
   [233,0,-5,39,true],[184,-116,-6],[112,56,4],[218,0,2,45,true],[142,-68,-6],[106,0,0]]),
 course(['Minuit zéro','Midnight zero'],[38,45,57],[
   [110,0,5],[105,60,5],[117,-74,-5],[112,65],[196,0,-6,48,true],[110,-72,-6],
   [122,83,5],[119,-75,-5],[229,0,5,47,true],[165,108,5],[116,-78,-6],
   [101,56],[214,0,6,50,true],[116,69,6],[109,-64,-5],[142,0,0]]),
 // Volcano • crater rim, twin launches and a six-jump summit run.
 course(['Caldeira','Caldera'],[26,31,42],[
   [110,0,2],[156,64,4],[142,63],[222,0,3,36,true],[164,75,4],[140,59],
   [202,0,-3,38,true],[118,-47,-4],[210,0,0,34]]),
 course(['Pluie de cendres','Ashfall'],[31,38,49],[
   [114,0,-3],[139,-80,-4],[118,71,5],[202,0,5,42,true],[198,0,0,45],
   [165,-101,-5],[115,64],[122,-69,-6],[210,0,-4,40,true],[201,0,4,46],
   [153,97,5,0,true],[110,0,-3]]),
 course(['Éruption','Eruption'],[44,52,68],[
   [220,0,4,39],[143,94,6],[112,-66,-5],[214,0,-6,49,true],[170,-120,-5],
   [123,83,6],[195,0,5,45,true],[206,0,-3,50],[144,97,5],[118,-79,-6],
   [117,74],[208,0,6,47,true],[178,-125,-6],[124,77,5],[119,-75,-6],
   [232,0,0,51,true]])
]
// Hyper routes are separate so a time trial or seeded duel always uses
// the original twelve layouts and regulated performance. Distances include
// a full run-up and landing zone at the maximum possible launch velocity.
const hyperLayouts=[
 course(['Ligne de crête','Ridgeline'],[45,54,67],[
  [664,0,0,95],[304,49,4],[214,0,-1],[325,-63,-4],[712,0,-3,108,true],
  [322,-54,-5],[212,0,2],[365,74,4],[772,0,3,121,true],[268,0,-1]]),
 course(['Aiguille rouge','Red spire'],[49,58,74],[
  [212,0,3],[322,-66,-4],[728,0,-4,102,true],[303,68,4],
  [233,33,1],[763,0,4,126,true],[342,-89,-5],[241,0,-2],[298,-47,-3],
  [735,0,-5,119,true],[363,92,4],[248,0,2]]),
 course(['Arc électrique','High voltage'],[55,65,84],[
  [715,0,-5,108],[283,63,4],[228,-38,-4],[804,0,3,121,true],[332,-95,-4],
  [258,0,-3],[334,84,5],[736,0,-2,119,true],[316,81,4],[302,-79,-4],
  [752,0,2,130,true],[238,0,-3]]),
 course(['Au-delà du cratère','Escape velocity'],[62,73,91],[
  [228,0,4],[266,46,3],[734,0,4,114,true],[315,-92,-5],[246,-49,-4],
  [814,0,-3,123,true],[349,101,5],[766,0,3,134,true],[293,78,4],
  [242,0,-1],[323,-97,-3],[862,0,-5,138,true],[275,58,2],[263,0,-3]])
]
export {hyperLayouts}
function route(index,mirror=1) {
 const hyper=index>=12,level=hyper?[0,1,1,2][index-12]:index%3,world=hyper?index-12:floor(index/3)
 const spec=hyper?hyperLayouts[index-12]:layouts[index], total=spec.road.reduce((s,p)=>s+p[0],0)
 const bends=[],length=total+221
 const curve=new Float64Array(length),heading=new Float64Array(length)
 const wx=new Float64Array(length),wz=new Float64Array(length),elevation=new Float64Array(length)
 let s=0
 for(const [distance,angle=0] of spec.road){
   const ramp=hyper?53:25,k=angle*mirror*PI/180/(distance-ramp)
   if(angle)bends.push({s,end:s+distance,sign:Math.sign(k),tight:abs(k)>.013})
   for(let j=0;j<distance;j++)curve[s++]=k*min(1,j/ramp,(distance-j)/ramp)
 }
 for(let i=1;i<length;i++){
   heading[i]=heading[i-1]+.5*(curve[i-1]+curve[i])
   const a=.5*(heading[i-1]+heading[i])
   wx[i]=wx[i-1]+sin(a)
   wz[i]=wz[i-1]+cos(a)
   elevation[i]=3.4*sin(i*.019)+1.55*sin(i*.038)
 }
 const pads=spec.pads.map(([pos,x])=>({pos,x:x*mirror}))
 const jumps=spec.jumps.map(([pos,gap])=>({pos,end:pos+gap}))
 const checks=[0,...spec.checks,total]
 if(hyper)for(const jump of jumps){
  const pad=pads.find(v=>v.pos===jump.pos-44)
  if(pad)pad.pos=jump.pos-134
 }
 return {index,hyper,spec,total,curve,wx,wz,heading,elevation,bends,checks,jumps,pads,level,world}
}
function at(values,s) {
 const i=floor(s)
 return i<0?values[0]:mix(values[i],values[i+1],s-i)
}
function launch(track) {
 return {track,s:0,x:0,v:0,dx:0,turn:0,air:0,vy:0,boost:0,clock:0,ticks:0,done:false,
  missed:0,falls:0,respawn:0,check:0,times:[0],pads:0,path:[],recordable:true,score:0,medal:-1,
  prevS:0,prevX:0,prevAir:0}
}
function saveFrame(r){
 if(!r.recordable)return
 if(r.path.length>=LIMIT*3){r.recordable=false;r.path.length=0;return}
 r.path.push(round(r.s*100),round(r.x*100),round(r.air*100))
}
function back(r){
 if(r.done)return
 r.s=r.prevS=r.track.checks[r.check]
 r.v=r.check?24:0
 r.braking=false
 r.x=r.prevX=r.turn=r.air=r.prevAir=r.vy=r.dx=r.boost=r.respawn=0
}
function fall(r,emit,why){
 r.respawn=.95
 r.missed=why
 r.falls++
 r.boost=0
 emit(why)
}
function score(track,time) {
 return clamp(round(800000+track.level*30000+(track.spec.medals[0]-time)*12000),1,999999)
}
function medal(track,time){return track.spec.medals.findIndex(n=>time<=n)}
const noop=()=>{}
function step(r,input,emit=noop) {
 if(r.done)return
 if(r.ticks%REPLAY===0)saveFrame(r)
 r.clock=(++r.ticks)*STEP
 r.prevS=r.s;r.prevX=r.x;r.prevAir=r.air
 if(r.respawn>0){
   r.respawn=max(0,r.respawn-STEP)
   if(!r.respawn)back(r)
   return
 }
 const track=r.track
 const steer=clamp((input.steer||0)+Number(!!input.right)-Number(!!input.left),-1,1)
 r.turn=mix(r.turn,steer,1-exp(-STEP*16))
 r.boost=max(0,r.boost-STEP)
 const braking=r.braking=input.brake && !r.air
 const car=r.race
 const vmax=car?(braking?0:Math.min(input.targetSpeed??(track.hyper?170:99),(r.boost?car.nitro:car.top)+(r.tow||0)*4.7)):braking?21:r.boost?74:54
 const accel=car?(braking?car.brake:r.air?1.5:input.coast?2.36+r.v*.052:r.v>vmax?13:r.boost?(track.hyper?39:31):car.power):braking?43:r.air?1.5:r.boost?31:r.v>vmax?12:19
 r.v+=clamp(vmax-r.v,-accel*STEP,accel*STEP)
 if(car&&!r.air)r.v=max(0,r.v-Math.max(0,Math.abs(r.dx)-4.5)*.49*STEP)
 const curve=at(track.curve,r.s)
 if(!r.air){
   // Carry momentum on corner entry. A light brake makes the car turn in.
   const accel=car?r.turn*car.grip*(braking?1.2:1)*min(1,r.v/20)-curve*r.v*r.v*(.412+track.level*.042):r.turn*(braking?37:30)*min(1,r.v/20)-curve*r.v*r.v*(.41+track.level*.064)
   r.dx+=(accel-r.dx*(braking?2.54:1.88))*STEP
 } else {
   r.dx+=(track.hyper?r.turn*9.5-1.42*r.dx:r.turn*9-.57*r.dx)*STEP
   r.vy-=24*STEP
   r.air=max(0,r.air+r.vy*STEP)
 }
 r.x+=r.dx*STEP
 const before=r.s
 r.s+=r.v*STEP*(1-.00034*r.dx*r.dx)/(1-r.x*curve)
 if(car&&abs(r.x)>10.94&&!r.air){
   const force=abs(r.dx)
   r.x=Math.sign(r.x)*10.92
   r.dx=-Math.sign(r.x)*max(1.33,force*.34)
   r.v*=force>4?.66:.855
   if(r.ticks>=(r.wallUntil||0)){r.hits++;emit('contact');r.wallUntil=r.ticks+42}
   r.boost=0
 }else if(abs(r.x)>HALF+.65 && !r.air){fall(r,emit,'edge');return}
 for(const ramp of track.jumps){
   if(before<ramp.pos && r.s>=ramp.pos) {
     r.air=track.hyper?7.8:3.2
     r.vy=track.hyper?15.6+.067*r.v:9+.042*r.v
     emit('jump')
   }
   if(!r.air && r.s>=ramp.pos && r.s<ramp.end){fall(r,emit,'gap');return}
 }
 if(!r.air && r.prevAir){
  if(car&&abs(r.x)>11.6){fall(r,emit,'edge');return}
  emit('land')
 }
 for(const pad of track.pads) {
   if(before<pad.pos && r.s>=pad.pos && abs(pad.x-r.x)<3.65 && !r.air) {
     r.boost=track.hyper?2.36:1.38
     r.pads++
     emit('boost')
   }
 }
 const next=track.checks[r.check+1]
 if(r.s>=next){
   const sec=r.clock-STEP*(r.s-next)/(r.s-before)
   r.times.push(sec)
   r.check++
   if(r.s>=track.total){
     r.clock=sec
     r.done=true
     r.s=track.total
     r.score=score(track,sec)
     r.medal=medal(track,sec)
     saveFrame(r)
     emit('finish')
   } else emit('check')
 }
}
function replay(raw,tick,out) {
 if(!raw?.path?.length || tick*STEP>raw.best)return false
 const offset=tick/REPLAY,i=floor(offset)*3,j=min(i+3,raw.path.length-3)
 if(i>j)return false
 out.s=mix(raw.path[i],raw.path[j],offset%1)*.01
 out.x=mix(raw.path[i+1],raw.path[j+1],offset%1)*.01
 out.air=mix(raw.path[i+2],raw.path[j+2],offset%1)*.01
 return true
}
function valid(saved,track){
 return saved && Number.isFinite(saved.best) && saved.best>0 &&
   Array.isArray(saved.times) && saved.times.length===track.checks.length && saved.times.every(Number.isFinite) &&
   Array.isArray(saved.path) && saved.path.length<=LIMIT*3 && saved.path.length%3===0 &&
   saved.path.every((v,i)=>Number.isInteger(v) && (i%3===0?v>=0 && v<=track.total*100:abs(v)<=4800))
}
export const simulation={route,launch,step,back,score,medal,replay,valid,count:layouts.length}


export {route,layouts,at,launch,step,back,score,medal,replay,valid,STEP,HALF,REPLAY}
