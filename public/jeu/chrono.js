import { prototype as raceCar } from './driving/apex.js?v=202'
import { stickStyles, connectStick } from './stick.js?v=202'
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
function route(index,mirror=1) {
 const level=index%3,world=floor(index/3)
 const spec=layouts[index], total=spec.road.reduce((s,p)=>s+p[0],0)
 const bends=[],length=total+221
 const curve=new Float64Array(length),heading=new Float64Array(length)
 const wx=new Float64Array(length),wz=new Float64Array(length),elevation=new Float64Array(length)
 let s=0
 for(const [distance,angle=0] of spec.road){
   const ramp=25,k=angle*mirror*PI/180/(distance-ramp)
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
 return {index,spec,total,curve,wx,wz,heading,elevation,bends,checks,jumps,pads,level,world}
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
 const vmax=braking?21:r.boost?74:54
 const accel=braking?43:r.air?1.5:r.boost?31:r.v>vmax?12:19
 r.v+=clamp(vmax-r.v,-accel*STEP,accel*STEP)
 const curve=at(track.curve,r.s)
 if(!r.air){
   // Carry momentum on corner entry. A light brake makes the car turn in.
   const accel=r.turn*(braking?37:30)*min(1,r.v/20)-curve*r.v*r.v*(.41+track.level*.064)
   r.dx+=(accel-r.dx*(braking?2.54:1.88))*STEP
 } else {
   r.dx+=(r.turn*9-.57*r.dx)*STEP
   r.vy-=24*STEP
   r.air=max(0,r.air+r.vy*STEP)
 }
 r.x+=r.dx*STEP
 const before=r.s
 r.s+=r.v*STEP*(1-.00034*r.dx*r.dx)/(1-r.x*curve)
 if(abs(r.x)>HALF+.65 && !r.air){fall(r,emit,'edge');return}
 for(const ramp of track.jumps){
   if(before<ramp.pos && r.s>=ramp.pos) {
     r.air=3.2
     r.vy=9+.042*r.v
     emit('jump')
   }
   if(!r.air && r.s>=ramp.pos && r.s<ramp.end){fall(r,emit,'gap');return}
 }
 if(!r.air && r.prevAir)emit('land')
 for(const pad of track.pads) {
   if(before<pad.pos && r.s>=pad.pos && abs(pad.x-r.x)<3.65 && !r.air) {
     r.boost=1.38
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

function surface(w,h){
 const result=document.createElement('canvas')
 result.width=w;result.height=h
 return result
}
function fill(c,color,...points){
 c.beginPath()
 c.moveTo(points[0],points[1])
 for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
 c.closePath()
 c.fillStyle=color
 c.fill()
}
function oval(c,x,y,rx,ry,col){
 c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill()
}
function gradient(c,x1,y1,x2,y2,...colors){
 const grad=c.createLinearGradient(x1,y1,x2,y2)
 colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v))
 return grad
}
const regions=[
 {name:['Alpes','Alps'],glow:'#8fffee',curb:'#ff4126',edge:'#fffefa',
  asphalt:['#7d92ac','#536178','#364153','#242d3e'],light:['#8797ad','#59667c','#3d495b','#2d3546']},
 {name:['Canyon','Canyon'],glow:'#ffd287',curb:'#ba3531',edge:'#ffcd72',
  asphalt:['#c79377','#806060','#61474c','#402c38'],light:['#cd9d88','#896665','#694f54','#4a3440']},
 {name:['Néon','Neon'],glow:'#77fafa',curb:'#fc36b2',edge:'#45ecf8',
  asphalt:['#9254ad','#38316a','#211d49','#10122b'],light:['#9c62ba','#423e79','#262453','#191936']},
 {name:['Volcan','Volcano'],glow:'#ffac88',curb:'#241e31',edge:'#ff5633',
  asphalt:['#765672','#493e57','#333046','#201f30'],light:['#886682','#504860','#3b394f','#29283d']}
]
// The landscape, its lighting and reflections are baked once on a course
// change. Only roadside objects and the camera pan move during a run.
function halo(c,x,y,size,color){
 const glow=c.createRadialGradient(x,y,0,x,y,size)
 glow.addColorStop(0,color);glow.addColorStop(1,color.slice(0,7)+'00')
 c.fillStyle=glow;c.fillRect(x-size,y-size,size*2,size*2)
}
function canyon(c,rand){
 // Flat sandstone escarpments, lit from one side, with a river at their feet.
 for(let layer=0;layer<3;layer++){
   const base=385+layer*115
   const shade=['#be7276','#914e60','#723748'][layer],sun=['#f9b979','#f18c4f','#dd633e'][layer]
   c.fillStyle=gradient(c,0,base-35,0,base+112,sun,'#ffb16e')
   c.fillRect(0,base-35,2880,900-base+35)
   for(let x=-175;x<3000;){
     const w=55+rand()*138,y=base-76-rand()*(layer?251:158),z=x+w*.75
     fill(c,shade,x-90,base,x-12,y+62,x,y,x+w,y,x+w+12,base-112,x+w+113,base)
     fill(c,sun,z,base,z-14,y+33,z,y,x+w,y,x+w+12,base-112,x+w+113,base)
     fill(c,'#ffe2a68a',x,y,x+w+3,y,x+w+4,y+12,x+16,y+7,x,y+21)
     for(let i=0;i<7;i++){
       const yy=y+rand()*(base-y)
       fill(c,i&1?'#6024434a':'#ffa26350',x,yy,x+w,yy-3,x+w+1,yy+4,x-2,yy+9)
     }
     fill(c,'#50234357',x-80,base,x+17,y+44,x+w*.29,base-87,x+w*.62,base)
     x+=w+55+rand()*208
   }
   c.fillStyle=gradient(c,0,base-112,0,base+14,'#ffc07500','#ffca84ba');c.fillRect(0,base-112,2880,126)
 }
 fill(c,'#57b7bf',460,900,1443,740,1060,629,1128,629,1700,740,1250,900)
 fill(c,'#ffe9a8',460,900,1443,740,1060,629,1088,629,1484,740,608,900)
}
function harbor(c,rand,level){
 const light=['#ffe9ad','#74fff5','#ff8bef'][level]
 for(let layer=0;layer<3;layer++){
   const wall=['#78519a','#382c73','#11183d'][layer]
   const leds=['#d0a6de',light,'#6cf8ff']
   for(let x=-25;x<2880;){
     const width=30+round(rand()*68),y=122+layer*94+rand()*212
     c.fillStyle=wall;c.fillRect(x,y,width,493-y)
     c.fillStyle='#06133172';c.fillRect(x,y,width*.32,493-y)
     c.fillStyle=leds[layer];c.fillRect(x+width-4,y,3,493-y)
     if(rand()>.57){
       c.fillStyle=wall;c.fillRect(x+width*.43,y-49,4,50);c.fillRect(x+width*.22,y-13,width*.48,14)
       oval(c,x+width*.43,y-50,3,3,'#ff5788')
     }
     for(let j=y+8;j<494;j+=11){
       if(rand()>.57)continue
       c.fillStyle=rand()>.57?'#fb75eb80':'#90edffb0'
       c.fillRect(x+width*.4,j,width*.45,3)
     }
     x+=width+rand()*42
   }
 }
 c.fillStyle=gradient(c,0,492,0,900,'#4e3b87','#242855','#0a1533');c.fillRect(0,492,2880,408)
 for(let i=0;i<145;i++){
   const x=rand()*2880,l=54+rand()*330
   const color=[light,'#735cff','#11eaff','#fc36a5'][i%4]
   for(let y=0;y<l;y+=6){
     c.fillStyle=color+(y<35?'db':y<120?'73':'2c')
     c.fillRect(x+rand()*y*.08,495+y,rand()*42,3)
   }
 }
 // Two illuminated wheels on the pier.
 for(const x of [840,1820]){
   c.save();c.translate(x,361);c.strokeStyle=light
   for(let i=0;i<24;i++){
     c.rotate(TAU/24)
     c.fillStyle='#200e45';c.fillRect(0,-109,6,109)
     c.fillStyle=light;c.fillRect(0,-109,1.4,109)
     oval(c,0,-109,6,6,i%2?light:'#ff55c7')
   }
   c.lineWidth=4;c.beginPath();c.arc(0,0,108,0,TAU);c.stroke()
   fill(c,'#11183d',-44,132,-7,-4,7,-4,44,132,27,132,0,36,-27,132)
   oval(c,0,0,11,11,light);c.restore()
 }
}
function volcano(c,rand){
 for(let i=0;i<3;i++){
   const x=[540,1700,2590][i],y=[214,160,197][i],base=585
   halo(c,x,y,217,'#ff5b27ee')
   for(let j=0;j<48;j++){
     const h=rand()*y
     oval(c,x+(rand()-.6)*h,y-h,h*.5,h*.22,'#441d4240')
   }
   fill(c,'#351f3c',x-740,base,x-232,y+177,x-91,y,x+94,y,x+275,y+231,x+730,base)
   fill(c,'#7c3344',x-740,base,x-232,y+177,x-91,y,x-17,y,x-67,y+156,x-230,base)
   for(let j=0;j<19;j++){
     let u=x+rand()*154-77
     const lava=j%4===0
     const color=lava?'#ff8b38':j%2?'#160f2f77':'#d748355c'
     for(let v=y;v<base;v+=42){
       const next=u+(u-x)*.15+(rand()-.5)*36
       fill(c,color,u,v,u+(lava?7:29),v,next+(lava?7:39),v+42,next,v+42)
       u=next
       if(lava)halo(c,u,v,38,'#ff3409bb')
     }
   }
   oval(c,x,y,92,8,'#ffb632');oval(c,x,y-1,74,5,'#fff5b7')
   for(let j=0;j<69;j++)oval(c,x+rand()*191-95,y-rand()*108,1.4,2.4,'#ffbe40')
 }
 c.fillStyle=gradient(c,0,496,0,900,'#fe6a2b00','#fb3f16','#ff9e26','#92273d');c.fillRect(0,496,2880,404)
 for(let i=0;i<185;i++){
   const x=rand()*2880,y=520+rand()*392,w=12+rand()*131
   fill(c,'#221831',x-w,y,x-10,y-w*.28,x+w,y,x-w*.47,y+12)
   fill(c,'#832538',x-w,y,x-10,y-w*.28,x+w*.44,y-3,x+10,y-4)
 }
}
function panorama(index,rand){
 const world=floor(index/3),level=index%3
 const bg=surface(2240,700),c=bg.getContext('2d')
 c.scale(bg.width/2880,bg.height/900)
 const sky=[
   ['#1687bb','#ffdd8f','#ff9465'],['#374da2','#ffb981','#f86d3e'],['#4a1f68','#f86c60','#ffb159'],
   ['#273385','#ff8cbe','#f5bd81'],['#0b194b','#1752b7','#6bfaf8'],['#080a2b','#6827a2','#ff36b7'],
   ['#37305d','#f67257','#ffb576'],['#191e41','#784061','#ff4732'],['#170f30','#9f2343','#ff572c']
 ][index-3]
 c.fillStyle=gradient(c,0,0,0,450,...sky);c.fillRect(0,0,2880,900)
 if(world>1)for(let i=0;i<420;i++)oval(c,rand()*2880,rand()*270,1.3,1.3,'#ffffffaa')
 const x=world===3?1260:1640
 halo(c,x,146,238,world===2?'#ff9cfbba':'#ffce57d9')
 oval(c,x,146,73,73,world===2?'#fff5ff':'#fff5bc')
 if(world===2){
   for(let i=0;i<6;i++)fill(c,sky[1],x-74,142+i*12,x+74,142+i*12,x+74,143+i*13,x-74,143+i*13)
   harbor(c,rand,level)
 }else{
   for(let j=0;j<52;j++)oval(c,rand()*2880,rand()*260,rand()*215,rand()*6,'#ffeac535')
   if(world===1)canyon(c,rand)
   else volcano(c,rand)
 }
 return bg
}
function skybox(index){
 let seed=2980+index*159
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 if(index>=3)return panorama(index,rand)
 const bg=surface(2880,900),c=bg.getContext('2d')
 const palettes=[
   ['#1465bb','#85cdf5','#ffeabb','#789ebb'],
   ['#103274','#87bfd5','#dcf9ed','#5e91b2'],
   ['#24265f','#e37882','#ffe49d','#394270']
 ][index]
 c.fillStyle=gradient(c,0,0,0,900,...palettes);c.fillRect(0,0,2880,900)
 const light=c.createRadialGradient(1760,99,28,1760,99,246)
 light.addColorStop(0,'#fffbc8');light.addColorStop(.28,'#fffeb962');light.addColorStop(1,'#ffed9200')
 c.fillStyle=light;c.fillRect(1500,0,510,370)
 for(let i=0;i<45;i++){
   const x=rand()*2880,y=rand()*190
   for(let j=0;j<7;j++)oval(c,x+rand()*120,y+rand()*18,90*rand(),3+rand()*7,'#ffffff3c')
 }
 // The ridges use a common fractal profile for snow and exposed rock.
 for(let layer=0;layer<5;layer++){
   const base=285+layer*124
   const mist=['#c9e5f4','#a6c2dd','#769bbc','#628caa','#456986'][layer]
   const ink=['#7698bf','#4c70a1','#254f7d','#183b64','#0e354e'][layer]
   const samples=[]
   let noise=0
   for(let x=-15;x<2920;x+=5){
     noise=.81*noise+rand()*19-9.5
     const offset=layer*591+x
     const y=base+noise+Math.sin(offset*.009)*74+Math.cos(offset*.023)*21+Math.cos(offset*.041)*9
     samples.push(y)
   }
   c.save()
   c.beginPath();c.moveTo(-20,900)
   for(let i=0;i<samples.length;i++)c.lineTo(i*5-15,samples[i])
   c.lineTo(2910,900);c.closePath()
   c.fillStyle=gradient(c,0,base-90,0,base+150,ink,mist,ink);c.fill();c.clip()
   // Triangular strata descend in the direction of the glacier.
   for(let i=0;i<samples.length-1;i+=3){
     const x=i*5-15,y=samples[i],next=samples[min(i+3,samples.length-1)]
     const slope=next-y
     const run=72+rand()*138,depth=run*(.73+rand()*.45)
     const sun=slope>0
     const tone=sun?'#ffe9c57a':'#122a5745'
     fill(c,tone,x-7,y-12,x+16,next-10,x-run*.28,y+depth*.46,x-run,y+depth,x-run*.38,y+depth*.39)
     if(layer<3){
       const snow=max(3,(base+45-y)*.57+rand()*14)
       fill(c,sun?'#fff5e3':'#b8d7f0',x-11,y-20,x+19,next-14,x+11-snow*.36,next+snow*.44,x-1-snow*.94,y+snow,x-snow*.53,y+snow*.41,x-snow*.8,y+snow*.43)
     }
   }
   c.restore()
   if(layer>2)for(let i=0;i<samples.length;i++){
     const x=i*5-15,y=samples[i],z=4+rand()*20
     fill(c,ink,x-5,y+7,x,y-z,x+5,y+7)
   }
   const fog=gradient(c,0,base-54,0,base+179,'#def6ff00','#bddffb38','#dfedf89c')
   c.fillStyle=fog;c.fillRect(0,base-54,2880,900-base+54)
   for(let i=0;i<78;i++){
     const x=rand()*3000,y=base+50+rand()*117
     for(let j=0;j<7;j++)oval(c,x+rand()*220-120,y+rand()*32,50+rand()*90,5+rand()*18,'#f0fcff36')
   }
 }
 const glow=c.createRadialGradient(1760,99,19,1760,99,500)
 glow.addColorStop(0,'#fffadaec');glow.addColorStop(.21,'#ffe09161');glow.addColorStop(1,'#ffb87700')
 c.fillStyle=glow;c.fillRect(1230,0,1060,620)
 if(index===2){c.fillStyle=gradient(c,0,0,0,900,'#66206500','#ff894a44','#0b1c54a0');c.fillRect(0,0,2880,900)}
 return bg
}

function renderer(canvas,finishText) {
 const c=canvas.getContext('2d',{alpha:false})
 const model=raceCar()
 const mast=surface(40,512)
 const tower=mast.getContext('2d')
 fill(tower,gradient(tower,0,0,0,512,'#426285','#426285','#42628500'),0,512,13,0,26,0,39,512)
 fill(tower,gradient(tower,0,0,0,512,'#e5f6ff','#d7e8f2','#d7e8f200'),15,512,18,0,26,0,39,512)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let asphalt,roadLight,shade,landAt=-10,lastAir=0
 const rows=Array.from({length:228},()=>({})),shadow={},live={}
 let sky,theme=-1,w=0,h=0,ratio=1
 function roadColors(){
   const region=regions[floor(max(0,theme)/3)]
   asphalt=gradient(c,0,h*.22,0,h,...region.asphalt)
   roadLight=gradient(c,0,h*.2,0,h,...region.light)
 }
 const clampDPR=()=>min(window.devicePixelRatio||1,1.55,Math.sqrt(1350000/max(1,w*h)))
 function resize(){
   const rect=canvas.getBoundingClientRect()
   if(w===rect.width&&h===rect.height&&ratio===clampDPR())return
   w=max(1,rect.width);h=max(1,rect.height)
   ratio=clampDPR()
   canvas.width=round(w*ratio)
   canvas.height=round(h*ratio)
   c.setTransform(ratio,0,0,ratio,0,0)
   roadColors()
   shade=gradient(c,0,0,w,0,'#02183638','#051b3200','#051b3200','#071a351f')
 }
 function strip(a,b,L,R,tint,depth=0){
   c.beginPath()
   c.moveTo(a.x+L*a.sx,a.y+L*a.sy+depth*a.k+.52)
   c.lineTo(a.x+R*a.sx,a.y+R*a.sy+depth*a.k+.52)
   c.lineTo(b.x+R*b.sx,b.y+R*b.sy+depth*b.k-.44)
   c.lineTo(b.x+L*b.sx,b.y+L*b.sy+depth*b.k-.44)
   c.fillStyle=tint;c.fill()
 }
 // Far-side pylons on the outskirts of the circuit, behind the road.
 function turbine(x,y,k,phase){
   if(x+12*k<0||x-12*k>w)return
   c.save();c.translate(x,y);c.scale(k,k)
   c.drawImage(mast,-1.2,0,2.4,48)
   c.rotate(phase)
   for(let j=0;j<3;j++){
     fill(c,'#60809c',-.16,0,-.8,-3,.18,-11,.38,-3,.1,0)
     fill(c,'#fff9ec',-.16,0,-.62,-3,.18,-11,.38,-3,.1,0)
     fill(c,'#ec673e',-.12,-8,.14,-10,.21,-9.6,.27,-8)
     c.rotate(TAU/3)
   }
   oval(c,0,0,.79,.79,'#406185');oval(c,.13,-.1,.59,.59,'#eff7ff');c.restore()
 }
 function scenery(world,x,y,k,phase){
   if(!world){turbine(x,y,k,phase);return}
   if(x+12*k<0||x-12*k>w)return
   c.save();c.translate(x,y);c.scale(k,k)
   if(world===1){
     // Striped balloons, hanging well beyond the runway.
     c.translate(0,-4+sin(phase)*2)
     fill(c,'#80402a',-1.6,2,1.6,2,1,7,-1,7)
     c.fillStyle='#522337';c.fillRect(-1.3,6,2.6,2)
     fill(c,'#da352b',-5.8,-5,5.8,-5,1.6,4,-1.6,4)
     oval(c,0,-6,5.9,5.8,'#da352b')
     oval(c,0,-6,3.8,5.8,'#ffecaf');oval(c,0,-6,1.7,5.8,'#f27425')
     fill(c,'#ffecaf',-3.8,-5,3.8,-5,1,4,-1,4)
     fill(c,'#f27425',-1.7,-5,1.7,-5,.43,4,-.43,4)
   }else if(world===2){
     c.drawImage(mast,-1.2,0,2.4,48)
     for(let i=0;i<3;i++){
       const y=i*5-5
       fill(c,'#201739',-4,y,-4,y-4,0,y-6,4,y-4,4,y,0,y-2)
       fill(c,i&1?'#52fff7':'#ff4cbd',-4,y-1,-4,y-3,0,y-5,4,y-3,4,y-1,0,y-3)
     }
   }else{
     for(const side of [-1,1]){
       c.fillStyle='#792636';c.fillRect(side*6-1,-5,2,47)
       c.fillStyle='#ff6938';c.fillRect(side*6,-5,.5,39)
     }
     c.fillStyle='#d5452b';c.fillRect(-9,0,18,1.4);c.fillRect(-1,-6,2,7)
     fill(c,'#ff5e29',-11,-9,0,-7,11,-9,10,-5,0,-4,-10,-5)
     fill(c,'#1b142c',-12,-11,0,-9,12,-11,11,-8,0,-6,-11,-8)
   }
   c.restore()
 }
 function sign(row,side,dir){
   const H=row.k
   const x=row.x+row.sx*side,y=row.y+row.sy*side
   c.fillStyle='#132237';c.fillRect(x-.17*H,y-5.3*H,.34*H,5.3*H)
   c.fillStyle='#ffce20';c.fillRect(x-2.6*H,y-7*H,5.2*H,4.2*H)
   const m=H*dir
   for(const a of [-1,1]) {
     const u=x+a*m
     fill(c,'#14223d',u-m,y-6.7*H,u,y-6.7*H,u+1.23*m,y-4.9*H,u,y-3.1*H,u-m,y-3.1*H,u+.23*m,y-4.9*H)
   }
 }
 function arch(row,end,number){
   const k=row.k,L=row.sx*13,R=row.sy*13
   const col=end?'#ff561c':'#08d1c5'
   for(let v=-1;v<2;v+=2){
     const x=row.x+v*L,y=row.y+v*R
     c.fillStyle='#14223c';c.fillRect(x-.87*k,y-10*k,1.74*k,10.5*k)
     c.fillStyle=col;c.fillRect(x-.57*k,y-8*k,1.14*k,7.6*k)
     c.fillStyle='#fff';c.fillRect(x-.57*k,y-6*k,1.14*k,1.12*k)
   }
   c.save()
   c.translate(row.x,row.y-k*10)
   c.rotate(Math.atan2(R,L))
   const length=Math.hypot(L,R)
   c.fillStyle='#172542';c.fillRect(-length-.85*k,-1.7*k,2*length+1.7*k,3.8*k)
   c.fillStyle=col;c.fillRect(-length-.85*k,1.1*k,2*length+1.7*k,k)
   c.fillStyle='white'
   for(const side of [-1,1]){
     for(let i=0;i<6;i++)c.fillRect(side*(length+(.25-i*.83)*k)-.39*k,(i%2-1.08)*k,.79*k,.79*k)
   }
   if(k>2.7){
     c.font='italic 900 '+round(k*2.35)+'px system-ui'
     c.textAlign='center';c.textBaseline='middle'
     c.fillText(end?finishText:'CP 0'+number,0,-.17*k)
   }
   c.restore()
 }
 function race(r,alpha,record,waiting){
   if(!w)resize()
   const t=r.track,region=regions[t.world]
   if(theme!==t.index) {
     theme=t.index
     sky=skybox(theme)
     roadColors()
   }
   const s=mix(r.prevS,r.s,alpha),x=mix(r.prevX,r.x,alpha)
   const z=mix(r.prevAir,r.air,alpha)
   const x0=at(t.wx,s),z0=at(t.wz,s),e0=at(t.elevation,s)+z*.19
   const direction=at(t.heading,s+16)
   const cy=cos(direction),sy=sin(direction)
   const pan=sin(direction*.65)*.37
   const backgroundWidth=max(3.2*h,w*1.38)
   if(z===0&&lastAir>0&&!r.respawn)landAt=r.clock
   if(waiting||r.clock<landAt)landAt=-10
   lastAir=z
   const force=reduced.matches?0:clamp((r.v-30)/44,0,1)
   const settle=reduced.matches?0:clamp(1-(r.clock-landAt)*3.2,0,1)
   const field=(waiting?1.13:1)*(1-force*.09)
   const f=min(.92*h,1.19*w)*field
   const wideMenu=waiting&&(w>=745||w>h*1.52)
   const cx=w*(wideMenu?.725:.5),cy0=h*((waiting?wideMenu?.717:.775:.779)-force*.02+settle*.014)
   const aim=x*.69+(reduced.matches?0:r.turn*.35)
   c.drawImage(sky,(w-backgroundWidth)*(.5+pan),0,backgroundWidth,h)
   // Perspective projection around a tangent sampled ahead of the driver.
   function row(out,d,raise){
     const n=max(0,d),dx=at(t.wx,n)-x0,dz=at(t.wz,n)-z0+min(0,d)
     const depth=40+.74*(dz*cy+dx*sy),k=f/depth
     const H=at(t.heading,n)-direction
     const L=dx*cy-dz*sy-aim
     const altitude=at(t.elevation,n)+raise-e0
     const D=(dz*cy+dx*sy)*h*.436
     out.d=d;out.k=k
     out.x=cx+L*k
     out.y=cy0-D/depth-altitude*k*.7
     out.sx=(cos(H)+L*.74*sin(H)/depth)*k
     out.sy=sin(H)*(h*.436*40-altitude*f*.52)/(depth*depth)
     return out
   }
   function carAt(q,p,ghost){
     const k=q.k
     const X=q.x+q.sx*p.x,Y=q.y+q.sy*p.x
     const dropping=!ghost && r.respawn>0
     const size=clamp(k*(waiting?11.2:8.2),20,min(h*.276,w*.29))
     const yaw=waiting?-.36:clamp(q.sy/k*.45+(ghost?0:r.turn*.22+r.dx*.007),-.42,.42)
     const height=p.air*k*.9
     c.save()
     c.translate(X,Y)
     if(!dropping && !t.jumps.some(a=>q.d>a.pos && q.d<a.end)){
       const shadowScale=size*clamp(1-p.air*.08,.38,1)
       c.save();c.rotate(yaw)
       oval(c,-size*.052+height*.31,size*.068,shadowScale*.61,shadowScale*.4,'#06112358')
       oval(c,0,size*.074,shadowScale*.47,shadowScale*.31,'#0309168c')
       if(!ghost && !p.air && (r.braking||abs(r.dx)>6)){
         for(const side of [-1,1]){
           const start=size*.37*side
           fill(c,'#07111d66',start-size*.084,size*.28,start+size*.084,size*.28,start+size*.12-r.dx*2,size*1.35,start-size*.13-r.dx*2,size*1.35)
         }
       }
       c.restore()
     }
     if(dropping)c.globalAlpha=r.respawn
     if(ghost)c.globalAlpha=.38
     c.translate(0,-height+(dropping?(1-r.respawn)**2*h*.84:0))
     if(dropping)c.rotate((1-r.respawn)*3)
     if(!ghost&&!reduced.matches)c.rotate(r.turn*.024)
     const pitch=waiting?.45:.49+(p.air&& !ghost?clamp(r.vy*.012,-.12,.15):0)
     model(c,yaw,pitch,size,!ghost&&r.braking,!ghost&&!dropping&&r.boost>0,r.clock,ghost)
     if(!ghost && settle>0){
       for(let j=0;j<26;j++){
         const side=(j%2?1:-1),x=side*size*(.35+(1-settle)*(.1+j*.018))
         const y=size*(.28+(1-settle)*((j*7)%13)*.053)
         fill(c,j%3?'#ffce4d':'#fffca4',x,y,x+2,y,x+side*7*settle,y+14*settle)
       }
     }
     c.restore()
   }
   const first=floor(s)-18
   let count=0
   for(let i=0;i<213;i++){
     const d=first+i
     if(d>t.total+60)break
     let ramp=null,gap=false,raise=0
     for(const a of t.jumps){
       if(d>=a.pos-20 && d<=a.pos){ramp=a;raise=(d-a.pos+20)*.16}
       else if(d>a.pos && d<a.end)gap=true
     }
     if(d%2 && !ramp && !gap && !t.checks.includes(d) && !t.jumps.some(a=>a.end===d))continue
     const q=row(rows[count++],d,raise)
     q.gap=gap;q.ramp=ramp
   }
   for(let i=count-2;i>=0;i--){
     const a=rows[i]
     const side=a.d%144===0?1:-1
     if(a.d%72===0 && a.d>=0 && a.d<s+168){
       c.globalAlpha=clamp((s+168-a.d)/36,0,.94)
       scenery(t.world,a.x+side*35*a.sx,a.y+a.sy*35*side-7*a.k,a.k*.89,a.d*.811+(reduced.matches?0:r.clock*.63))
     }
   }
   c.globalAlpha=1
   const show=replay(record,r.ticks,shadow) && shadow.s>=s-10 && shadow.s<s+172 && abs(shadow.s-s)+abs(shadow.x-x)>.92
   for(let i=count-2;i>=0;i--){
     const a=rows[i],b=rows[i+1],d=a.d
     if(a.gap||b.gap||a.y>h+110)continue
     if(a.x+16*a.k<0 || a.x-16*a.k>w)continue
     c.globalAlpha=clamp((s+191-d)/50,0,1)
     const stripe=floor(d*.25)&1
     if(d%72===0){
       const k=a.k
       c.fillStyle='#4b7295';c.fillRect(a.x-k*3,a.y,k*6,h)
       c.fillStyle='#9fbac6';c.fillRect(a.x-k*3,a.y,k*2,h)
     }
     strip(a,b,-12.65,12.65,'#192a44',1.72)
     strip(a,b,-12.65,12.65,stripe?'#527091':'#8198aa',.77)
     strip(a,b,-12.65,12.65,stripe?region.edge:region.curb)
     strip(a,b,-11.2,11.2,a.ramp?'#125678':(floor(d/12)&1)?asphalt:roadLight)
     strip(a,b,-11.25,-10.97,t.world?region.glow:'#ffffe8')
     strip(a,b,10.97,11.25,t.world?region.glow:'#ffffe8')
     if(d<s+86){
       strip(a,b,-10.93,-10.06,'#03193250')
       strip(a,b,10.06,10.94,'#03193250')
       if(d%12===0){
         strip(a,b,-10.88,-10.25,'#bdeeff')
         strip(a,b,10.25,10.88,'#bdeeff')
       }
     }
     const cp=t.checks.indexOf(d)
     if(cp===t.checks.length-1||d===0){
       for(let j=-10;j<10;j++)strip(a,b,j*1.1,(j+1)*1.1,(j&1)?'#fff':'#102035')
     } else if(a.ramp){
       if((a.ramp.pos-d)%5<2){
         const y=b.y-1.33*b.k
         fill(c,'#57f2f1',a.x-8*a.sx,a.y-8*a.sy,a.x,a.y-1.33*a.k,a.x+8*a.sx,a.y+8*a.sy,b.x+8*b.sx,b.y+8*b.sy,b.x,y,b.x-8*b.sx,b.y-8*b.sy)
       }
     } else if(d<s+123){
       if((floor(d/7)&1)===1){
         strip(a,b,-4.18,-4.04,'#c7d6de99')
         strip(a,b,4.04,4.18,'#c7d6de99')
       }
       if(abs(at(t.curve,d))>.005){
         const line=at(t.curve,d)*350
         strip(a,b,line-1.62,line-1.19,'#101d3829')
         strip(a,b,line+1.19,line+1.62,'#101d3829')
       }
     }
     for(const pad of t.pads){
       if(d<pad.pos-10||d>=pad.pos)continue
       const x=pad.x
       strip(a,b,x-4.1,x+4.1,'#ffb01a5c')
       strip(a,b,x-3.7,x+3.7,'#ff620f')
       strip(a,b,x-3.28,x+3.28,'#ffbf2f')
       if((pad.pos-d)%4<2)continue
       const u=a.x+x*a.sx,U=b.x+x*b.sx,v=a.y+x*a.sy,V=b.y+x*b.sy
       fill(c,'#fff',u-2.85*a.sx,v-2.85*a.sy,u,v-1.42*a.k,u+2.85*a.sx,v+2.85*a.sy,U+2.85*b.sx,V+2.85*b.sy,U,V-1.42*b.k,U-2.85*b.sx,V-2.85*b.sy)
     }
     if(cp>0&&d>s-3)arch(a,cp===t.checks.length-1,cp)
     if(d%24===0){
       const turn=at(t.curve,max(0,d+15))
       if(abs(turn)>.006)sign(a,turn>0?-13.7:13.7,turn>0?1:-1)
       else for(const side of [-1,1]){
         const x=a.x+side*12.3*a.sx,y=a.y+side*12.3*a.sy
         c.fillStyle='#24354c';c.fillRect(x-.14*a.k,y-a.k*4.8,a.k*.28,a.k*4.8)
         const u=side*a.k
         fill(c,'#122c47',x,y-u*side*4.8,x+u*1.13,y-a.k*4.5,x+u*1.13,y-a.k*.78,x,y-a.k*.25)
         fill(c,region.glow,x,y-a.k*4.8,x+u*1.13,y-a.k*4.5,x+u*1.13,y-a.k*3.35,x,y-a.k*2.9)
         fill(c,'#fff9e6',x,y-a.k*2.53,x+u*1.13,y-a.k*2.98,x+u*1.13,y-a.k*2.6,x,y-a.k*2.16)
       }
     }
     if(show && shadow.s>=d && shadow.s<b.d)carAt(row(live,shadow.s,0),shadow,true)
   }
   c.globalAlpha=1
   c.fillStyle=shade;c.fillRect(0,0,w,h)
   if(!reduced.matches && (r.boost>0 || force>.4) && !waiting && !r.respawn){
     const glow=r.boost>0?min(1,r.boost*6,(1.38-r.boost)*7):force*.25
     c.globalAlpha=glow*.42;c.strokeStyle='#c2fbff';c.lineWidth=1.6
     c.beginPath()
     for(let j=0;j<20;j++){
       const side=j%2?1:-1
       const rate=(j*.616+s*.045)%1
       const st=(j*.472)%1
       const x=w*(.5+side*(.21+rate*.32)),y=h*(.18+st*.7+rate*.175)
       c.moveTo(x,y);c.lineTo(x+w*side*.042,y+.061*h)
     }
     c.stroke();c.globalAlpha=1
   }
   let climb=0
   for(const a of t.jumps)if(s>=a.pos-20 && s<a.pos)climb=(s-a.pos+20)*.16
   carAt(row(live,s,climb),{x,air:z},false)
 }
 return {resize,race}
}
const styles=`
.crush{--navy:#0a1a31;--amber:#ffbd20;--light:#7dfafa;width:100%;user-select:none;container-type:inline-size;font-size:16px;line-height:1.12;letter-spacing:-.01em;color:white;font-variant-numeric:tabular-nums;-webkit-tap-highlight-color:transparent}
.crush *{box-sizing:border-box}
.crush [hidden]{display:none!important}
.crush button{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:inherit;line-height:1;letter-spacing:inherit;background:#102441ee;color:white;border:1px solid #e8f3ff36;cursor:pointer;min-height:42px;border-radius:10px;padding:8px 14px;touch-action:manipulation;transition:filter .14s,transform .15s,background .15s}
.crush button:active,.crush .cr-pressed{transform:translateY(2px);filter:brightness(.85);background:#415f80}
.crush button:hover{filter:brightness(1.14)}
.crush button:focus-visible{outline:3px solid #ffbd20;outline-offset:3px}
.crush .cr-scene{position:relative;overflow:hidden;border-radius:19px;height:clamp(423px,min(62cqw,100dvh - 211px),790px);background:#267ed0}
.crush canvas{display:block;width:100%;height:100%}
.crush .cr-panel{position:absolute;inset:0;display:grid;align-items:safe center;overflow:auto;background:linear-gradient(90deg,#06162cea 0%,#091d35ba 30%,transparent 65%);padding:clamp(20px,4cqw,58px);overscroll-behavior:contain}
.crush .cr-copy{max-width:min(400px,44cqw);min-width:306px;display:grid;gap:clamp(11px,1.3cqw,21px)}
.crush .cr-overline{display:flex;align-items:center;gap:10px;text-transform:uppercase;letter-spacing:.13em;font-weight:800;font-size:.81rem;color:var(--light)}
.crush .cr-overline:before{content:'';display:block;width:24px;height:13px;transform:skewX(-19deg);background:repeating-linear-gradient(90deg,currentColor 0 5px,transparent 5px 8px)}
.crush .cr-copy h2{color:#fff;font-size:clamp(2rem,4.2cqw,4rem);font-weight:900;margin:0;letter-spacing:-.019em;line-height:1.04;font-style:italic;text-shadow:1px 3px #0e2345}
.crush .cr-copy p{font-size:clamp(.9rem,1.3cqw,1.09rem);color:#e7f2fe;margin:0;line-height:1.4;max-width:36ch}
.crush .cr-choices{display:flex;gap:7px}
.crush .cr-choices button{padding:9px 13px;font-size:.94rem;font-weight:780;gap:4px;flex:1;background:#0e2645c9}
.crush .cr-choices button[aria-pressed=true]{color:var(--navy);background:var(--light)}
.crush .cr-marks{display:flex;gap:16px;flex-wrap:wrap}
.crush .cr-marks span{display:inline-flex;align-items:center;gap:5px;font-weight:750;font-size:.98rem}
.crush .cr-medal{display:inline-block;width:14px;height:14px;border:2px solid #ffffff70;transform:rotate(45deg);border-radius:4px}
.crush .cr-medal.m0{background:#ffbf14}.crush .cr-medal.m1{background:#c8deed}.crush .cr-medal.m2{background:#c77443}
.crush .cr-buttons{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.crush .cr-primary{background:var(--amber);color:#1a2038;border:none;box-shadow:0 4px #d77911;font-weight:850;font-size:1.1rem;min-height:48px;padding:11px 22px}
.crush .cr-buttons svg{width:17px}
.crush .cr-details{font-size:.94rem;color:#c9e6ff;font-weight:650;display:flex;gap:9px;align-items:center}
.crush .cr-center{place-items:safe center;background:#05183574;backdrop-filter:blur(4px);padding:14px}
.crush .cr-center .cr-copy{max-width:min(440px,100%);min-width:0;background:#0a1c35f0;border:1px solid #b1dbff54;border-radius:20px;padding:clamp(21px,3cqw,38px)}
.crush .cr-center h2{color:var(--amber);font-size:clamp(2.4rem,4.4cqw,4.3rem)}
.crush .cr-top,.crush .cr-base{position:absolute;left:2%;right:2%;display:flex;align-items:center;justify-content:space-between;pointer-events:none}
.crush .cr-top{top:3%;align-items:flex-start}
.crush .cr-base{bottom:4%;gap:12px;align-items:flex-end}
.crush .cr-top button{pointer-events:auto;font-weight:700;width:44px;background:#0a1b36dd;font-size:1.22rem;padding:6px;min-height:44px}
.crush .cr-stat{background:#0b1c34e8;border:1px solid #bbdafe54;border-radius:13px;padding:10px 15px;display:grid;gap:5px;align-items:center;box-shadow:0 2px 6px #08193216}
.crush .cr-stat small{color:#b4d2ec;text-transform:uppercase;letter-spacing:.08em;font-size:.72rem;font-weight:760}
.crush .cr-stat b{font-size:clamp(1.4rem,3cqw,2.4rem);font-weight:850;line-height:1;font-style:italic;letter-spacing:0}
.crush .cr-clock{min-width:8.25em}
.crush .cr-speed b{font-size:clamp(1.7rem,4cqw,3rem)}
.crush .cr-speed[data-hot=true]{color:var(--amber)}
.crush .cr-line{position:absolute;top:0;left:0;right:0;height:6px;background:#0815287c}
.crush .cr-line .cr-fill{display:block;height:100%;background:#76f6ea;transform:scaleX(0);transform-origin:0}
.crush .cr-line em{position:absolute;width:3px;height:10px;top:0;background:#fff}
.crush .cr-route{background:#0a1b36cb;padding:7px;border-radius:13px}
.crush .cr-route svg{display:block;width:clamp(80px,11cqw,135px);height:auto}
.crush .cr-pace{font-size:.86rem;color:#96ffff;font-weight:700}
.crush .cr-hint{position:absolute;top:19%;left:50%;transform:translateX(-50%) skewX(-5deg);max-width:90%;font-size:clamp(1.05rem,2.3cqw,1.7rem);font-style:italic;font-weight:850;text-align:center;padding:9px 19px;background:#09172ee8;color:#fff;border-radius:9px;white-space:nowrap;pointer-events:none}
.crush .cr-hint[data-kind=bad]{background:#ba3118}
.crush .cr-hint[data-kind=hot]{color:var(--amber)}
.crush .cr-hint:empty{display:none}
.crush .cr-deck{color:#455467;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:16px;min-height:49px;font-size:.9rem}
.crush .cr-deck span{display:inline-flex;align-items:center;gap:6px}
.crush kbd{font:inherit;background:#f0f0ef;border:1px solid #aeb9c4;border-bottom-width:2px;border-radius:5px;padding:2px 6px;font-weight:750;color:#20283d}
.crush .cr-touch,.crush .cr-instruction{display:none}
.crush .cr-touch{--stick-size:clamp(104px,14cqw,140px);--stick-accent:#45f5e1;position:relative;align-items:center;
 grid-template-columns:1fr auto auto 1fr;gap:clamp(6px,1.3cqw,18px);padding:9px clamp(22px,6cqw,90px) max(10px,env(safe-area-inset-bottom,0px));
 background:linear-gradient(115deg,#102a42,#07162a 40%,#0a1c33 72%,#142a3e);border-top:1px solid #90def13b;
 border-radius:0 0 18px 18px;touch-action:none;-webkit-touch-callout:none}
.crush .cr-stick{justify-self:start}
.crush .cr-touch button{font-weight:750;min-width:44px;min-height:48px;padding:8px;touch-action:none}
.crush .cr-touch button[data-act]{display:grid;justify-items:center;gap:5px;width:clamp(80px,11cqw,126px);color:#eaf9ff;
 font-size:clamp(12px,1.45cqw,15px);background:#173049;border-color:#97cded55;box-shadow:0 3px #030e1e}
.crush .cr-touch button svg{width:24px;height:24px}
.crush .cr-touch button[data-hold=brake]{justify-self:end;width:clamp(110px,15cqw,152px);height:calc(var(--stick-size)*.66);
 border-radius:17px;border:none;flex-direction:column;letter-spacing:-.02em;color:#182135;font-size:clamp(18px,2.1cqw,24px);
 background:linear-gradient(145deg,#ffe184,#ffad16 78%);box-shadow:inset 0 2px #fff3bc,0 4px #b75a07,0 7px 12px #020e1f70}
.crush .cr-touch button[data-hold]::before,.crush .cr-touch button[data-hold]::after{content:'';height:3px;width:52%;border-radius:8px;background:#a8520e70;box-shadow:0 1px #fff5}
.crush .cr-touch button.cr-pressed{transform:translateY(3px);background:#fa7f26;box-shadow:inset 0 3px 4px #70221166,0 1px #b75a07}
.crush .cr-fail{position:absolute;bottom:16%;left:50%;transform:translateX(-50%);background:var(--navy);color:white;padding:8px 15px;border-radius:10px}
.crush svg{display:block}
.crush.cr-hands .cr-deck{display:none}
.crush.cr-hands .cr-instruction{display:inline}
.crush.cr-hands .cr-touch:not([hidden]){display:grid}
.crush.cr-hands:has(.cr-panel[hidden]) .cr-scene{border-bottom-left-radius:0;border-bottom-right-radius:0}
@container(max-width:540px){
 .crush .cr-touch{--stick-size:clamp(76px,26cqw,108px);padding:7px 3cqw max(9px,env(safe-area-inset-bottom,0px))}
 .crush .cr-touch button[data-act]{width:clamp(44px,13cqw,66px)}
 .crush .cr-touch button[data-act] span{display:none}
 .crush .cr-touch button[data-hold=brake]{width:clamp(73px,24cqw,106px);font-size:16px;gap:6px}
}
@container(max-width:740px){
 .crush .cr-scene{height:clamp(415px,100dvh - 209px,670px);border-radius:15px}
 .crush .cr-panel:not(.cr-center){align-items:start;padding:17px;background:linear-gradient(#041329ee 0%,#102240c4 35%,transparent 72%)}
 .crush .cr-copy{min-width:0;max-width:375px;width:100%;gap:12px}
 .crush .cr-choices button{padding:8px 4px;font-size:.86rem;min-height:38px}
 .crush .cr-copy h2{font-size:2.1rem}
 .crush .cr-copy p{font-size:.9rem}
 .crush .cr-details{font-size:.85rem}
 .crush .cr-stat{padding:8px 10px;gap:4px}
 .crush .cr-stat small{font-size:.66rem}
 .crush .cr-speed{min-width:58px}
 .crush .cr-speed b{font-size:1.5rem}
 .crush .cr-pace{font-size:.76rem}
 .crush .cr-top{top:13px}
 .crush .cr-hint{top:23%;font-size:1.04rem;padding:8px 12px}
 .crush .cr-primary{min-height:41px;font-size:1rem;padding:9px 16px}
 .crush .cr-marks{gap:12px}
 .crush .cr-marks span{font-size:.88rem}
}
@media (max-height:520px) and (orientation:landscape){
 .crush .cr-scene{height:calc(100dvh - 70px);min-height:247px}
 .crush .cr-panel:not(.cr-center){padding:12px 19px;background:linear-gradient(90deg,#07172ee8 0%,#122139ad 41%,transparent 71%)}
 .crush .cr-copy{gap:8px;max-width:min(50cqw,360px)}
 .crush .cr-copy h2{font-size:1.85rem}
 .crush .cr-choices button,.crush .cr-primary{padding:8px;font-size:.88rem;min-height:35px}
 .crush .cr-copy p{font-size:.84rem}
 .crush .cr-route{display:none}
 .crush .cr-stat{padding:7px}
 .crush .cr-hint{top:12%;font-size:1rem}
 .crush .cr-center .cr-copy{padding:14px}
}
.stage.is-full .crush{display:flex;flex-direction:column;height:var(--game-h);background:#07162a}
.stage.is-full .crush .cr-scene{height:auto;flex:1;min-height:0;border-radius:0}
.stage.is-full .crush .cr-deck{display:none}
.stage.is-full .crush .cr-touch{flex:none;border-radius:0}
.crush .cr-choices button,.crush .cr-buttons button{min-height:44px}
@media(max-height:520px) and (orientation:landscape){
 /* Let the stick rise into the left verge, keeping the driving view tall. */
 .crush .cr-touch{--stick-size:clamp(80px,24dvh,108px);height:clamp(62px,17dvh,78px);padding:0 5cqw}
 .crush .cr-stick{position:absolute;bottom:7px;left:5cqw}
 .crush .cr-touch button[data-act=check]{grid-column:2}
 .crush .cr-touch button[data-act] span{display:none}
 .crush .cr-touch button[data-hold=brake]{height:calc(100% - 16px);min-height:44px;gap:4px;font-size:16px}
 .crush .cr-base{bottom:calc(8dvh + 14px)}
 .crush .cr-stat.cr-speed{display:flex;gap:5px;align-items:baseline}
 .crush .cr-hint{top:7%;font-size:16px}
}
@media(max-height:360px) and (orientation:landscape){
 .crush .cr-panel .cr-copy p{font-size:14px}
 .crush .cr-panel .cr-buttons button{padding:7px 10px}
}
.crush .cr-choices button,.crush .cr-stat,.crush .cr-route,.crush .cr-primary{border-radius:5px}
.crush .cr-stat,.crush .cr-route{background:linear-gradient(120deg,#061321f7,#102743db);border:1px solid #cae9ff47;box-shadow:inset 3px 0 #23e6df,0 6px 16px #0b1d3233}
.crush .cr-speed[data-hot=true]{box-shadow:inset 3px 0 #ffb31e,0 0 16px #ff8c233d}
.crush .cr-primary{background:linear-gradient(105deg,#ffcc41,#ff9b0e);box-shadow:0 3px #bf5b13,0 8px 18px #41200440}
.crush .cr-overline{font-variant-numeric:tabular-nums}
.crush .cr-copy h2{letter-spacing:-.036em}
.crush .cr-copy p{text-shadow:0 1px 5px #03142b}
.crush .cr-choices button[aria-pressed=true]{background:var(--light);box-shadow:inset 0 -3px #001c3530}
.crush .cr-choices button{padding-inline:4px;min-width:0}
.crush .cr-choices .cr-medal{width:10px;height:10px;flex-shrink:0;border-color:#27326055}
.crush .cr-worlds{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
.crush .cr-worlds button{position:relative;overflow:hidden;border-radius:8px;display:grid;place-items:end center;
  min-width:0;min-height:60px;font-size:15px;font-weight:800;gap:0;padding:0 0 7px;background:linear-gradient(150deg,#2c5687,#061526 80%)}
.crush .cr-worlds button[data-world="1"]{background:linear-gradient(150deg,#954830,#24152a 80%)}
.crush .cr-worlds button[data-world="2"]{background:linear-gradient(150deg,#59228f,#130f34 80%)}
.crush .cr-worlds button[data-world="3"]{background:linear-gradient(150deg,#7c2840,#1d132b 80%)}
.crush .cr-worlds svg{width:100%;height:28px;align-self:center}
.crush .cr-worlds [aria-pressed=true]{border-color:var(--light);box-shadow:inset 0 -3px var(--light),0 0 12px #63d8ff25;color:var(--light)}
.crush .cr-panel:not(.cr-center) .cr-overline{font-size:clamp(11px,1.3cqw,14px);letter-spacing:.045em;gap:6px;line-height:1.28}
.crush .cr-panel:not(.cr-center) .cr-copy{max-width:min(47cqw,454px);gap:clamp(10px,1.2cqw,16px)}
.crush .cr-panel:not(.cr-center) h2{font-size:clamp(28px,4.2cqw,47px)}
.crush .cr-panel:not(.cr-center) p{max-width:100%}
.crush .cr-buttons .cr-details{font-size:14px;color:#eff8ff;text-shadow:0 1px 5px #03142b}
.crush .cr-marks .cr-pb{font-size:14px;color:var(--light);text-shadow:0 1px 5px #03142b}
.crush button[data-act=ghost][aria-pressed=true]{border-color:#bca2ff;background:#483479}
@container(max-width:744px){
 .crush .cr-panel:not(.cr-center){padding:clamp(12px,4cqw,21px);background:linear-gradient(#041329ef,#102240d0 43%,transparent 84%)}
 .crush .cr-panel:not(.cr-center) .cr-copy{max-width:398px;gap:10px}
 .crush .cr-worlds button{font-size:14px;min-height:52px}
 .crush .cr-panel:not(.cr-center) .cr-overline:before{display:none}
 .crush .cr-buttons{gap:7px}
 .crush .cr-panel:not(.cr-center) .cr-buttons .cr-details{font-size:12px;gap:4px}
 .crush .cr-marks .cr-pb{font-size:12px}
 .crush .cr-panel:not(.cr-center) .cr-buttons button[data-act=ghost]{padding:6px;font-size:13px}
}
@container(max-width:390px){
 .crush .cr-panel:not(.cr-center) .cr-copy{gap:8px}
 .crush .cr-panel:not(.cr-center) .cr-overline{letter-spacing:0}
 .crush .cr-panel:not(.cr-center) .cr-buttons button{padding:7px 10px}
 .crush .cr-marks{gap:9px}
 .crush .cr-marks .cr-pb .cr-medal{display:none}
 .crush .cr-buttons .cr-details{gap:3px}
 .crush .cr-panel:not(.cr-center) p,.crush .cr-buttons .cr-details{font-size:13px}
 .crush .cr-worlds,.crush .cr-choices{gap:4px}
 .crush .cr-choices button{font-size:13px;padding:4px 1px}
}
@media(max-height:520px) and (orientation:landscape){
 .crush .cr-panel:not(.cr-center){padding:9px 16px;align-items:safe center;background:linear-gradient(90deg,#061629f2,#061629ce 42%,transparent 73%)}
 .crush .cr-panel:not(.cr-center) .cr-copy{max-width:min(59cqw,396px);gap:6px}
 .crush .cr-worlds button{min-height:44px;font-size:14px;padding-bottom:5px}
 .crush .cr-worlds svg{height:21px}
 .crush .cr-panel:not(.cr-center) h2{font-size:26px}
 .crush .cr-panel:not(.cr-center) .cr-buttons button{padding:6px 9px}
 .crush .cr-buttons .cr-details,.crush .cr-panel:not(.cr-center) p{font-size:13px}
}
@media(max-height:360px) and (orientation:landscape){
 .crush .cr-panel:not(.cr-center){padding-block:6px}
 .crush .cr-panel:not(.cr-center) .cr-copy{gap:5px}
 .crush .cr-panel:not(.cr-center) .cr-instruction{display:none}
 .crush .cr-panel:not(.cr-center) p{font-size:12px}
}
@container(min-width:745px){.crush .cr-panel:not(.cr-center){background:linear-gradient(102deg,#061221fa,#0a1e35d9 26%,#0a1e35aa 39%,#0a1e3500 58%)}}
`
function mark(index){return '<i class="cr-medal m'+index+'"></i>'}
// Small landmarks make each region recognisable before switching the backdrop.
const landmarks=[
  '<path fill="#7491d2" d="M0 29 21 9 29 14 42 2 72 28 81 15 100 29Z"/><path fill="#dff8ff" d="M11 19 21 9 28 13 22 12 20 17 18 15ZM26 17 42 2 64 21 47 12 45 16 42 11 33 19 35 13Z"/>',
  '<circle cx="64" cy="12" r="10" fill="#ffe59e"/><path fill="#d66b41" d="M0 30 18 18 24 6H39L42 15 52 24 68 19 71 13H80L83 23 100 30Z"/><path fill="#ffb05a" d="M24 6H39L45 20 35 15 33 9H23ZM71 13H80L83 22 76 18 72 18Z"/>',
  '<circle cx="42" cy="13" r="11" fill="#ff5dac"/><path fill="#37286b" d="M0 30V22H20V10H30V24H39V16H48V21H56V4H67V19H72V12H81V22H100V30Z"/><path stroke="#52f9fe" stroke-width="2" d="M20 24V10H29M39 22V16H47M56 23V4H65M72 22V12H80"/>',
  '<path fill="#6a3147" d="M0 30 28 15 38 6H55L70 20 100 30Z"/><path fill="#ff5b26" d="M20 22 38 6H55L72 22 56 15 51 9 53 24 45 10 40 14 37 11Z"/><path stroke="#ffde7f" stroke-width="3" d="M38 6H55"/>'
]
function clock(sec){
 const n=floor(sec*1000)
 return String(floor(n/60000)).padStart(2,'0')+':'+String(floor(n/1000)%60).padStart(2,'0')+'.'+String(n%1000).padStart(3,'0')
}
function mapView(t){
 let x0=0,z0=0,x1=0,z1=0
 for(let i=0;i<t.total;i+=8){
   x0=min(x0,t.wx[i]);x1=max(x1,t.wx[i]);z0=min(z0,t.wz[i]);z1=max(z1,t.wz[i])
 }
 const k=min(120/max(x1-x0,1),108/max(z1-z0,1))
 const point=s=>[70+(at(t.wx,s)-(x0+x1)/2)*k,64-(at(t.wz,s)-(z0+z1)/2)*k]
 let path=''
 for(let i=0;i<t.total;i+=15)path+=(i?'L':'M')+point(i).map(n=>n.toFixed(1)).join(' ')
 let shape='<path d="'+path+'" stroke="#8ee5f8" stroke-width="4" fill="none" stroke-linecap="round"/>'
 for(const s of t.checks){
   const [x,y]=point(s)
   shape+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="white"/>'
 }
 return {point,svg:'<svg viewBox="0 0 140 128">'+shape+'<circle class="cr-rival" visibility="hidden" r="5" stroke="#fff" stroke-width="2" fill="#9468ff"/><circle class="cr-dot" r="6" stroke="#fff" stroke-width="2" fill="#ff6108"/></svg>'}
}

export function mount(root,api){
 const en=api.lang==='en',t=(fr,english)=>en?english:fr
 const seed=api.seed>>>0,solo=!seed
 const saved=api.load?.()
 const remembered=saved?.v===1?saved:null
 const records=layouts.map((_,i)=>{
   const record=solo&&remembered?.records?.[i]
   return record&&valid(record,route(i))?record:null
 })
 // Existing duel IDs have no version marker. Keep both players on the same
 // original course and orientation even if the invitation predates the tour.
 let current=seed?seed%3:Number.isInteger(remembered?.current)&&layouts[remembered.current]?remembered.current:0
 let ghost=solo&&remembered?.ghost!==false,failed=false
 let track,game,map,mode='menu',raf=0,stopped=false,dirty=true,time=0,left=0,message='',flavor='',until=0
 const pause=t('Pause','Pause'),retry=t('Recommencer','Restart'),gate=t('Dernière porte','Last gate')
 const brake=t('Frein','Brake'),first=t('Départ','Start'),tracks=t('Parcours','Tracks')
 const medals=[t('Or','Gold'),t('Argent','Silver'),t('Bronze','Bronze')]
 const short=[t('Découverte','Easy'),t('Sport','Sport'),t('Expert','Expert')]
 const key={left:false,right:false,brake:false,steer:0}
 const brakes=new Set(),held=new Set()
 const icon=(name)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${name==='reset'?'M3 4v6h6M3 10a9 9 0 1 1 2 8':name==='check'?'M5 21V4h14l-3 5 3 5H5':'M5 12h14M13 6l6 6-6 6'}"/></svg>`
 root.innerHTML=`<style>${stickStyles}${styles}</style>
 <section class="crush" aria-label="Chrono Rush">
   <div class="cr-scene">
    <canvas aria-label="${t('Course en altitude','Sky race')}"></canvas>
    <div class="cr-hud" hidden>
      <div class="cr-line"><i class="cr-fill"></i></div>
      <div class="cr-top">
        <div class="cr-stat cr-clock"><small class="cr-cp"></small><b class="cr-time"></b><span class="cr-pace"></span></div>
        <button data-act="pause" aria-label="${pause}" title="${pause}">Ⅱ</button>
      </div>
      <div class="cr-hint" role="status"></div>
      <div class="cr-base">
       <div class="cr-stat cr-speed"><b></b><small>km/h</small></div>
       <div class="cr-route"></div>
      </div>
    </div>
    <div class="cr-panel"></div>
   </div>
   <div class="cr-deck"><span><kbd>←</kbd><kbd>→</kbd> ${t('Diriger','Steer')}</span><span><kbd>↓</kbd> ${brake}</span><span><kbd>C</kbd> ${gate}</span><span><kbd>R</kbd> ${retry}</span><span><kbd>P</kbd> ${pause}</span></div>
   <div class="cr-touch" hidden>
     <div class="cr-stick"></div>
     <button data-act="check" title="${gate}" aria-label="${gate}">${icon('check')}<span>${t('Porte','Gate')}</span></button>
     <button data-act="reset" title="${retry}" aria-label="${retry}">${icon('reset')}<span>${t('Relancer','Restart')}</span></button>
     <button data-hold="brake">${brake}</button>
   </div>
 </section>`
 const $=s=>root.querySelector(s), view=$('.crush'),panel=$('.cr-panel'),hud=$('.cr-hud')
 const dock=$('.cr-touch'),pedal=$('[data-hold=brake]')
 const steering=connectStick($('.cr-stick'),{
   secondary:[$('[data-act=pause]'),$('[data-act=check]'),$('[data-act=reset]')],
   axis:'x',label:t('Joystick de direction','Steering joystick'),
   enabled:()=>mode==='race',onMove:x=>{key.steer=x}
 })
 const timeLabel=$('.cr-time'),speed=$('.cr-speed'),digits=speed.querySelector('b'),notice=$('.cr-hint')
 const cp=$('.cr-cp'),pace=$('.cr-pace'), progress=$('.cr-fill'),gfx=renderer($('canvas'),t('ARRIVÉE','FINISH'))
 let dot,rival
 const rivalPose={}
 const set=(el,text)=>{if(el.textContent!==text)el.textContent=text}
 function save(){
   if(!solo)return
   try{api.save({v:1,current,records,ghost})}catch{failed=true}
 }
 function choose(index){
   current=index
   track=route(current,seed&&((seed>>>10)&1)?-1:1)
   game=launch(track)
   map=mapView(track)
   $('.cr-route').innerHTML=map.svg
   dot=$('.cr-dot')
   rival=$('.cr-rival')
   view.style.setProperty('--light',regions[track.world].glow)
   const line=$('.cr-line')
   line.querySelectorAll('em').forEach(el=>el.remove())
   for(const s of track.checks.slice(1,-1)){
     const tick=document.createElement('em')
     tick.style.left=s/track.total*100+'%'
     line.append(tick)
   }
   dirty=true
 }
 function buttons(action,text,secondary=''){
   return `<div class="cr-buttons"><button data-act="${action}" class="cr-primary">${text} ${icon('go')}</button>${secondary}</div>`
 }
 const op=(action,text)=>`<button data-act="${action}">${text}</button>`
 const places=(best='')=>`<div class="cr-marks">${track.spec.medals.map((v,i)=>`<span title="${medals[i]}"><span class="cr-medal m${i}" aria-label="${medals[i]}"></span>${v.toLocaleString(en?'en':'fr')} s</span>`).join('')}${best}</div>`
 function selector(){
   const hubs=regions.map(({name},i)=>`<button data-act="world" data-world="${i}" aria-pressed="${track.world===i}">
     <svg viewBox="0 0 100 30" aria-hidden="true">${landmarks[i]}</svg>${name[+en]}</button>`)
   const levels=short.map((text,level)=>{
     const i=track.world*3+level,spec=layouts[i],m=medal({spec},records[i]?.best)
     return `<button data-act="pick" data-level="${i}" title="${spec.name[+en]}" aria-pressed="${current===i}">${text}${m<0?'':mark(m)}</button>`
   })
   return `<div class="cr-worlds" role="group" aria-label="${t('Univers','Regions')}">${hubs.join('')}</div>
     <div class="cr-choices" role="group" aria-label="${tracks}">${levels.join('')}</div>`
 }
 function screen(){
   panel.hidden=mode==='race';hud.hidden=dock.hidden=!panel.hidden
   panel.classList.toggle('cr-center',mode!=='menu')
   if(panel.hidden){
     panel.innerHTML=''
     // Keep both thumbs on screen, including after a pause outside fullscreen.
     if(!root.classList.contains('is-full')&&dock.offsetHeight&&view.getBoundingClientRect().bottom>innerHeight)
       view.scrollIntoView({block:'end',behavior:'instant'})
     return
   }
   const name=track.spec.name[+en]
   const record=records[current],timeBest=record?.best,rank=medal(track,timeBest)
   const toggle=record?.path?.length?`<button data-act="ghost" aria-pressed="${ghost}">${t('Fantôme','Ghost')} ${ghost?'✓':'–'}</button>`:''
   let label='',title='',body='',picker=''
   if(mode==='menu'){
     const num=String(current+1).padStart(2,'0')
     const code=seed?t('Défi','Challenge')+' · '+short[track.level]:num+'/'+layouts.length
     label=`${code} · ${track.total.toLocaleString(en?'en-US':'fr-FR')} m · ${track.bends.length} ${t('virages','turns')} · ${track.jumps.length} ${t('sauts','jumps')}`
     title=name
     if(solo)picker=selector()
     const won=records.reduce((n,record,i)=>n+Number(medal({spec:layouts[i]},record?.best)>=0),0)
     const progress=solo?`<span class="cr-details">${won}/${layouts.length} ${t('médailles','medals')}</span>`:''
     const best=timeBest?`<span class="cr-pb">${rank>=0?mark(rank):''}${t('Record','Best')} ${clock(timeBest)}</span>`:''
     body=`<p><span class="cr-instruction">${t('Joystick à gauche, frein à droite. ','Steer on the left, brake on the right. ')}</span>${t('Vise les turbos orange et garde ta vitesse sur les rampes bleues.','Hit the orange boosts and keep your speed on blue ramps.')}</p>${places(best)}${buttons('reset',first,toggle+progress)}`
   }else if(mode==='pause'){
     label=name
     title=pause
     body=`<p>${clock(game.clock)} · ${game.check}/${track.checks.length-2} ${t('portes','gates')}</p>${buttons('resume',t('Reprendre','Resume'),op('reset',retry)+toggle+(solo?op('menu',tracks):''))}`
   }else{
     label=game.medal>=0?medals[game.medal]+' · '+name:name
     title=clock(game.clock)
     const delta=game.oldBest?game.clock-game.oldBest:0
     const banner=solo&&(!game.oldBest||delta<0)?t('Nouveau record','New record'):t('Arrivée','Finish')
     const diff=delta?' · '+(delta<0?'−':'+')+abs(delta).toFixed(3)+' s':''
     body=`<span class="cr-details">${banner}${diff}</span><p><strong>${game.score.toLocaleString(en?'en-US':'fr-FR')} pts</strong> · ${game.pads} turbos · ${game.falls} ${t('chutes','falls')}</p>${places()}${failed?`<p>${t('Sauvegarde locale indisponible.','Local storage unavailable.')}</p>`:''}${buttons('reset',t('Rejouer','Retry'),solo?op('next',t('Suivant','Next'))+op('menu',tracks):'')}`
   }
   panel.innerHTML=`<div class="cr-copy">${picker}<span class="cr-overline">${label}</span><h2>${title}</h2>${body}</div>`
 }
 function releaseTouch(){
   steering.reset()
   for(const id of brakes)if(pedal.hasPointerCapture(id))pedal.releasePointerCapture(id)
   brakes.clear()
   update()
 }
 function release(){held.clear();releaseTouch()}
 function update(){
   key.left=held.has('left')
   key.right=held.has('right')
   key.brake=held.has('brake')||brakes.size>0
   pedal.classList.toggle('cr-pressed',key.brake)
 }
 function show(msg,kind='',forSec=.83){
   message=msg;flavor=kind;until=game.clock+forSec
 }
 function event(e){
   switch(e){
     case 'land':api.sound('tap');break
     case 'boost':show('Turbo !','hot',.55);api.sound('turbo');break
     case 'gap':show(t('Trop lent pour le saut','Too slow to jump'),'bad',.95);api.sound('hit');break
     case 'edge':show(t('Sortie de piste','Off track'),'bad',.95);api.sound('hit');break
     case 'jump':show(t('En vol !','Airborne!'),'hot',.56);break
     case 'check':{
       const split=game.times[game.check]
       const pb=records[current]?.times[game.check]
       const text=pb?(split<pb?'−':'+')+abs(split-pb).toFixed(3)+' s':clock(split)
       show('CP 0'+game.check+' · '+text,'',.9)
       api.sound('good')
       break
     }
     case 'finish':
       release()
       game.oldBest=records[current]?.best
       if(solo && (!game.oldBest || game.clock<game.oldBest)){
         records[current]={best:game.clock,path:game.path,times:game.times}
         save()
       }
       mode='done'
       screen()
       api.sound('win')
       api.score(game.score)
       break
   }
 }
 function paint(){
   set(timeLabel,clock(game.clock))
   set(digits,String(round(game.v*3.6)))
   const hot=String(game.boost>0)
   if(speed.dataset.hot!==hot)speed.dataset.hot=hot
   set(cp,`${t('Portes','Gates')} ${game.check}/${track.checks.length-2}`)
   const record=records[current]
   set(pace,record?t('Record','Best')+' '+clock(record.best):t('Or','Gold')+' · '+track.spec.medals[0]+' s')
   progress.style.transform='scaleX('+game.s/track.total+')'
   const point=map.point(game.s)
   dot.setAttribute('cx',point[0]);dot.setAttribute('cy',point[1])
   if(ghost&&replay(record,game.ticks,rivalPose)){
     const [x,y]=map.point(rivalPose.s)
     rival.setAttribute('cx',x);rival.setAttribute('cy',y)
     rival.setAttribute('visibility','visible')
   }else if(rival.getAttribute('visibility')==='visible')rival.setAttribute('visibility','hidden')
   let text='',kind=''
   if(game.clock<until){text=message;kind=flavor}
   else {
     const next=track.jumps.find(q=>q.pos>game.s && q.pos<game.s+58)
     const corner=track.bends.find(q=>q.s<game.s+40 && q.end>game.s+18)
     if(next){
       kind='hot'
       text=t('Saut','Jump')+' · '+round(next.pos-game.s)+' m'
     }else if(corner){
       const dir=corner.sign>0?t('Droite  ››','Right  ››'):t('‹‹  Gauche','‹‹  Left')
       const slow=corner.tight && game.v>49
       kind=slow?'hot':''
       text=slow?t('Freine','Brake')+' · '+dir:dir
     }else if(track.total-game.s<85)text=t('Arrivée','Finish')+' · '+Math.ceil(track.total-game.s)+' m'
   }
   set(notice,text)
   if(notice.dataset.kind!==kind)notice.dataset.kind=kind
 }
 function begin(){
   release();game=launch(track);mode='race'
   left=0;time=performance.now()
   show(t('Partez !','Go!'),'hot',.56)
   screen();paint()
   api.sound('tap')
 }
 function hold(){
   if(mode!=='race')return
   release();mode='pause';screen()
 }
 function resume(){
   if(mode!=='pause')return
   mode='race';time=performance.now();screen()
 }
 function checkpoint(){
   if(mode!=='race' || game.respawn)return
   back(game);show(t('Reprise','Recovered'));api.sound('tap')
 }
 function action(e){
   const b=e.target.closest('button[data-act]')
   if(!b)return
   switch(b.dataset.act){
     case 'next':
     case 'world':
     case 'pick':{
       if(seed)break
       const next=b.dataset.act==='next'
       const index=next?(current+1)%layouts.length:b.dataset.act==='world'?3*Number(b.dataset.world)+track.level:Number(b.dataset.level)
       mode='menu';choose(index);save();screen();api.sound('tap')
       if(!e.detail)panel.querySelector(next?'.cr-primary':`[data-act="${b.dataset.act}"][aria-pressed=true]`).focus({preventScroll:true})
       break
     }
     case 'menu':mode='menu';choose(current);screen();break
     case 'reset':begin();break
     case 'check':checkpoint();break
     case 'pause':hold();break
     case 'resume':resume();break
     case 'ghost':ghost=!ghost;save();screen();api.sound('tap');break
   }
 }
 const keys={ArrowLeft:'left',KeyQ:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowDown:'brake',KeyS:'brake',Space:'brake'}
 function down(e){
   if(e.defaultPrevented||e.code==='Escape'&&root.classList.contains('is-full')||document.querySelector('dialog[open]') || e.ctrlKey||e.altKey||e.metaKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return
   const code=e.code
   if(keys[code] && mode==='race'){
     e.preventDefault();held.add(keys[code]);update();return
   }
   if(e.repeat)return
   if(code==='KeyP'||code==='Escape')mode==='race'?hold():resume()
   else if(code==='KeyC')checkpoint()
   else if(code==='KeyR'||(code==='Enter'||code==='Space')&&mode!=='race'&&e.target.tagName!=='BUTTON'){
     e.preventDefault()
     mode==='pause'&&code!=='KeyR'?resume():begin()
   }
 }
 function up(e){if(keys[e.code]){held.delete(keys[e.code]);update()}}
 function press(e){
   if(mode!=='race'||e.button!==0)return
   e.preventDefault();brakes.add(e.pointerId)
   pedal.setPointerCapture(e.pointerId);update()
 }
 function lift(e){if(brakes.delete(e.pointerId))update()}
 let resizing=true
 function frame(now){
   if(stopped)return
   if(resizing){gfx.resize();resizing=false}
   if(mode==='race' && document.querySelector('dialog[open]'))hold()
   if(mode==='race'){
     left+=clamp((now-time)/1000,0,.2)
     while(left>=STEP && !game.done){
       step(game,key,event)
       left-=STEP
     }
     if(!game.done)paint()
     dirty=true
   }
   if(dirty){
     gfx.race(game,mode==='race'?left/STEP:1,ghost&&mode==='race'?records[current]:null,mode==='menu')
     dirty=false
   }
   time=now
   raf=requestAnimationFrame(frame)
 }
 const controller=new AbortController(),opt={signal:controller.signal}
 const touch=matchMedia('(any-pointer:coarse),(max-width:760px)')
 const controls=()=>view.classList.toggle('cr-hands',touch.matches||navigator.maxTouchPoints>0)
 touch.addEventListener('change',controls,opt)
 controls()
 view.addEventListener('click',action,opt)
 pedal.addEventListener('pointerdown',press,opt)
 for(const name of ['pointerup','pointercancel','lostpointercapture'])pedal.addEventListener(name,lift,opt)
 window.addEventListener('keydown',down,opt)
 window.addEventListener('keyup',up,opt)
 window.addEventListener('blur',hold,opt)
 window.addEventListener('resize',releaseTouch,opt)
 document.addEventListener('fullscreenchange',releaseTouch,opt)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hold()},opt)
 const observer=new ResizeObserver(()=>{dirty=true;resizing=true})
 observer.observe($('canvas'))
 choose(current)
 screen()
 frame(performance.now())
 return ()=>{stopped=true;cancelAnimationFrame(raf);controller.abort();observer.disconnect();release();steering.destroy()}
}

