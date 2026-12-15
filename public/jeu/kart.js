import {stickStyles,connectStick} from './stick.js?v=202'
import {advanceRivals} from './driving/pack.js?v=201'
import {circuitMap} from './driving/riviera.js?v=201'

// Turbo Kart · Côte d'Azur
// The simulation runs at a fixed 120 Hz. Scenery and effects have separate RNGs.
const LAP=920, LENGTH=LAP*3, DT=1/120, HALF=6.4, PI=Math.PI, TAU=PI*2
const {sin,cos,min,max,abs,round,floor,exp}=Math
const clamp=(x,a,b)=>min(b,max(a,x))
const mod=(n,d)=>(n%d+d)%d
const lerp=(a,b,t)=>a+(b-a)*t
const nearby=(a,b)=>mod(a-b+LAP/2,LAP)-LAP/2
const lanes=[-.59,0,.59]
const rivals=['Pico','Tess','Nori','Sky','Lulu']
const colors=[
  ['#ffd31f','#ed8310','#e2252b','#930c20'],
  ['#53d6ff','#077fda','#2571dc','#0b3175'],
  ['#ff8368','#bc1a40','#f64187','#811556'],
  ['#6bffa7','#0b9a75','#0ca48a','#065b57'],
  ['#e5adff','#7539bd','#9840dc','#4c1b86'],
  ['#fff8d7','#dd8c34','#ff9838','#ac2f16']
]
function random(seed) {
 let n=seed>>>0
 return ()=>{
   n=(n+0x6d2b79f5)>>>0
   let z=Math.imul(n^(n>>>15),n|1)
   z^=z+Math.imul(z^(z>>>7),z|61)
   return ((z^(z>>>14))>>>0)/4294967296
 }
}

const bends=[
 [64,185,.86],[210,277,-.82],[295,379,-1],
 [422,538,.92],[552,627,-.71],[648,732,.98],[766,867,-.82]
]
function bend(distance) {
 const d=mod(distance,LAP)
 for (let i=0;i<bends.length;i++) {
   const section=bends[i]
   if (d>=section[0] && d<=section[1]) return section[2]*min(1,(d-section[0])/19,(section[1]-d)/19)
 }
 return 0
}
function altitude(d) {
 return 2.85*sin(d*.0136591)+1.4*cos(d*.03414774)+.68*sin(d*.0546364)
}
// Integrate curvature once in fixed world coordinates. Camera position and
// heading agree at both ends of each two-metre interval. Restarting the
// integration at the next visible segment makes bends judder even at 60 fps.
const profile=(()=>{
 const length=(LENGTH+240)/2
 const x=new Float64Array(length),heading=new Float64Array(length)
 const curvature=new Float64Array(length),height=new Float64Array(length)
 for(let i=0;i<length;i++) {
   const k=bend(i*2+1)*.0077
   curvature[i]=k
   height[i]=altitude(i*2)
   if(i+1<length) {
     x[i+1]=x[i]+2*(heading[i]+k)
     heading[i+1]=heading[i]+2*k
   }
 }
 return {x,heading,curvature,height}
})()
const levels=[
 {speed:35,peak:49,rival:37.9,gap:1.1,assist:.32,grip:.65,turnLoss:3.1,bonus:.80,par:118,accel:8.7},
 {speed:40,peak:54,rival:48.5,gap:.95,assist:0,grip:1,turnLoss:2.4,bonus:1,par:108,accel:10.3},
 {speed:46,peak:61,rival:54.8,gap:.68,assist:0,grip:1.16,turnLoss:1.15,bonus:1.12,par:95,accel:12.3}
]
const supplies=['nitro','gust','shield','slick','gust','nitro','shield']
function newRace(seed=0,difficulty=1) {
 const rng=random(seed||0x6136ae4)
 const level=levels[difficulty]
 const pickups=[]
 for (let lap=0;lap<3;lap++) {
   let prev=-1
   for (let i=0;i<8;i++) {
     const x=lanes[floor(rng()*3)]
     pickups.push({s:lap*LAP+76+i*111,x,kind:'gold',taken:false})
   }
   for (let i=0;i<7;i++) {
     const id=i===0?1:(prev+1+floor(rng()*2))%3
     prev=id
     const item=supplies[(i+2*lap)%7]
     const other=supplies[(i+2*lap+2)%7]
     const s=lap*LAP+30+i*125
     pickups.push({s,x:lanes[id],kind:item,taken:false})
     pickups.push({s,x:lanes[(id+1+floor(rng()*2))%3],kind:other===item?'gust':other,taken:false,adaptive:true})
   }
 }
 const cars=rivals.map((name,i)=>({
   id:i+1,name,s:22-4.6*i, lane:(i%2 ? 1 : -1)*(.35+rng()*.16),
   x:(i%2 ? 1 : -1)*.39, v:0, speed:level.rival-i*level.gap+(rng()-.5)*1.1,
   phase:rng()*TAU, delay:rng()*(.65-.15*difficulty), time:0, bump:0, spin:0, boost:0,
   recovery:0, nextBoost:112+rng()*188, nextTrap:260+rng()*200+i*98, lateral:0
 }))
 return {s:0,x:0,v:0,steer:0,lateral:0,slip:0,clock:0,lap:0,lapTimes:[],
   boost:0,bonus:'',reserve:'',charge:0,drift:0,drifts:0,coins:0,bump:0,
   level,difficulty,finishLine:LENGTH,warning:null,shield:0, comet:0, spin:0, gust:null, traps:[], nextTrap:6,
   hits:0, block:0, recovery:0,rank:6,cars,pickups,done:false,score:0,braking:false,shoulder:false}
}

// 500 to finish, 500 per rival beaten, 50 per coin, 100 per charged drift
// (first twelve), and up to 4,600 for time. Faster classes have shorter par times.
function points(r) {
 const level=r.level||levels[1]
 const base=500+500*(6-r.rank)+50*r.coins+100*min(12,r.drifts)+clamp(round((level.par-r.clock)*90),0,4600)
 return min(10000,round(base*level.bonus))
}

function pickKind(r,p) {
 if (p.adaptive && p.s-r.s<=100 && !p.fixed) {
   p.fixed=r.rank>=4 && r.clock>4 ? 'comet' : p.kind
 }
 return p.fixed||p.kind
}
function spill(r,source,owner) {
 r.traps.push({s:source.s-2.35,x:source.x,owner,lifetime:12,age:0})
}
function spin(car) {
 car.spin=.92
 car.boost=0
 car.v*=.37
 car.recovery=2.2
}
function useBonus(r,emit) {
 const item=r.bonus
 if (!item) return
 if (item==='gust' && r.gust) return
 r.bonus=r.reserve
 r.reserve=''
 switch(item) {
   case 'comet':
     r.shield=max(r.shield,3.8)
     r.comet=3.8
     r.spin=0
     r.boost=3.8
     break
   case 'shield':
     r.shield=5.5
     r.boost=max(r.boost,.58)
     r.spin=0
     break
   case 'gust': {
     let front=null,back=null
     for(const a of r.cars) {
       if (a.time || a.recovery>0) continue
       if (a.s>=r.s && (!front || a.s<front.s)) front=a
       else if (a.s<r.s && (!back || a.s>back.s))back=a
     }
     // A tornado sent during a warning interrupts the rival winding up.
     const target=r.warning?.source||front||back
     if (target) {
       r.gust={s:r.s,x:r.x,t:0,start:r.s,origin:r.x,target,duration:r.warning ? .42 : clamp(abs(target.s-r.s)/86,.34,1.3)}
       emit('cast',target.name)
       return
     }
     r.boost=max(r.boost,1.55)
     emit('boost')
     return
   }
   case 'slick': spill(r,r,0);break
   case 'nitro': r.boost=min(4,r.boost+2.35);break
 }
 emit(item==='nitro'?'boost':item)
}
function hazards(r,emit) {
 const dt=DT
 const g=r.gust
 if(g) {
   g.t+=dt
   const aim=clamp(g.t/g.duration,0,1)
   g.s=lerp(g.start,g.target.s,aim)
   g.x=lerp(g.origin,g.target.x,aim)
   if (aim>=1) {
     if (!g.target.time) {
       spin(g.target)
       r.hits++
       emit('hit',g.target.name)
     }
     r.gust=null
   }
 }
 for(let i=r.traps.length-1;i>=0;i--) {
   const trap=r.traps[i]
   trap.age+=dt
   let remove=trap.age>trap.lifetime
   const width=trap.owner===0 ? .43:.26
   if (trap.owner!==0 && abs(trap.s-r.s)<1.35 && abs(trap.x-r.x)<width) {
     if (r.shield>0) {
       emit('block')
     } else if (r.recovery<=0 && r.block===0) {
       spin(r)
       r.drift=r.charge=0
       r.block=4.4
       emit('skid')
     }
     remove=true
   }
   for(const a of r.cars) {
     if (remove || a.time || a.id===trap.owner || a.recovery>0) continue
     if (abs(trap.s-a.s)<1.45 && abs(trap.x-a.x)<width) {
        spin(a)
        if (!trap.owner) {
          r.hits++
          emit('hit',a.name)
        }
        remove=true
     }
   }
   if (remove) r.traps.splice(i,1)
 }
}

function tick(r,k,emit=()=>{}) {
 if (r.done) return
 r.lastS=r.s
 r.lastX=r.x
 const dt=DT,level=r.level,mode=r.difficulty
 r.clock+=dt
 const curve=bend(r.s)
 // Keyboard inputs retain their original full lock. The thumb can feather a bend.
 const steer=Number(!!k.right)-Number(!!k.left)||clamp(k.steer||0,-1,1)
 const intensity=clamp(r.v/level.speed,0,1.15)
 r.steer=lerp(r.steer,steer,1-exp(-dt*12))
 r.braking=!!k.brake
 r.bump=max(0,r.bump-dt)
 r.boost=max(0,r.boost-dt)
 r.recovery=max(0,r.recovery-dt)
 r.shield=max(0,r.shield-dt)
 r.comet=max(0,r.comet-dt)
 r.spin=max(0,r.spin-dt)
 r.block=max(0,r.block-dt)
 if (k.use) {
   k.use=false
   useBonus(r,emit)
 }
 if (k.drift && !r.drift && !r.spin && r.v>=22 && abs(r.x)<.99 && steer && steer*curve>.18) {
   r.drift=Math.sign(steer)
   emit('slide')
 }
 if (r.drift && (!k.drift || r.v<17 || abs(r.x)>.995)) {
   if (!k.drift && r.charge>=1 && abs(r.x)<=.995) {
     r.boost=min(4,r.boost+1.05)
     r.drifts++
     emit('drift')
   }
   r.drift=r.charge=0
 }
 if (r.drift && curve*r.drift>.15 && !r.braking) {
   const before=r.charge
   r.charge=min(1,r.charge+dt/(mode===0?.55:.74))
   if (before<1 && r.charge===1) emit('charged')
 }
 // Steering has inertia. A slide locks some inward steering, allowing a
 // countersteer to widen the line. Centrifugal pull rises with speed.
 const force=curve*1.10*intensity*intensity*level.grip
 const grip=r.drift ? 8.5 : 14
 let demand=(r.steer*(r.drift?1.13:1.55)+r.drift*.73)*min(1,intensity*1.9)-force
 if (level.assist && !steer) demand-=r.x*level.assist
 if (r.comet>0) demand=steer*.72-r.x*1.65
 if (r.spin>0) demand=r.steer*.24
 r.lateral=lerp(r.lateral,demand,1-exp(-dt*grip))
 r.slip=lerp(r.slip,r.drift*.78+r.steer*.27-r.lateral*.065,1-exp(-dt*9))
 r.x+=r.lateral*dt
 if (abs(r.x)>1.04) {
   r.x=Math.sign(r.x)*1.04
   r.lateral*=-.33
   if (!r.bump && !r.shield) {
      r.bump=.76
      r.v*=.74
      emit('bump')
   }
 }
 r.shoulder=abs(r.x)>.93 && !r.shield
 const limit=r.spin ? 12 : r.braking ? 8 : r.shoulder ? 22 : r.comet ? level.peak+6 : r.boost ? level.peak : level.speed-(r.drift?1.4:0)
 const accel=r.braking ? 34 : r.shoulder ? 22 : r.boost ? 27 : r.v>limit ? 13 : 10.8
 r.v+=clamp(limit-r.v,-dt*accel,dt*accel)
 const before=r.s
 r.s+=dt*r.v*(1-abs(r.lateral)*.016)
 for (const p of r.pickups) {
   if (p.taken || p.s<before || p.s-r.s>100) continue
   const kind=pickKind(r,p)
   if (p.s>before && p.s<=r.s && (abs(p.x-r.x)<(kind==='gold'?.245:.29) || kind==='gold' && r.comet>0)) {
     if (kind==='gold') {
       r.coins++
       emit('gold')
     } else if (!r.bonus || !r.reserve) {
       if (!r.bonus) r.bonus=kind
       else r.reserve=kind
       emit('pickup',kind)
     }
     p.taken=true
   }
 }
 for (const a of r.cars) {
   a.lastS=a.s
   a.lastX=a.x
   if (a.time || r.clock<a.delay) continue
   a.bump=max(0,a.bump-dt)
   a.recovery=max(0,a.recovery-dt)
   a.boost=max(0,a.boost-dt)
   a.spin=max(0,a.spin-dt)
   const arc=bend(a.s)
   const phase=sin(a.s*.028+a.phase)
   const line=a.lane*(.64-mode*.15)+phase*(.42-mode*.1)+bend(a.s+14)*(.13+.14*mode)
   let target=line, maxV=a.speed-abs(arc)*level.turnLoss+1.6*sin(a.s*.023+a.phase)
   const delta=nearby(a.s,r.s)
   if (mode && !a.spin && a.s>=a.nextBoost && (abs(arc)<.5 || delta<0)) {
     a.boost=mode===2?1.8:1.06
     a.nextBoost=a.s+550-mode*122+a.id*17
   }
   if (mode && !r.warning && !a.spin && a.s>=a.nextTrap && a.s-r.s>25 && a.s-r.s<85 && r.clock>r.nextTrap) {
     spill(r,a,a.id)
     r.nextTrap=r.clock+(mode===2?4.7:8)
     a.nextTrap=a.s+740+a.id*56
   }
   // Draft on the player's line, then commit to the open side for the pass.
   // Use race distance so lapped cars don't receive a free catch-up boost.
   const behind=r.s-a.s
   if(mode && !a.spin && behind>6 && behind<32 && r.v>24){
     if(behind>13)target=lerp(target,r.x,mode===2?.75:.52)
     if(abs(a.x-r.x)<.36)maxV+=mode===2?2.65:1.9
   }
   if (delta<-.6 && delta>-(mode?13:9) && abs(a.x-r.x)<.38) {
     const pass=r.x>.45?-1:r.x<-.45?1:a.x>r.x?1:-1
     target=mode ? r.x+pass*.49 : target+pass*.37
     if(mode===2) maxV+=1.3
   }
   for (const other of r.cars) if (other!==a && !other.time) {
     const gap=nearby(other.s,a.s)
     if (gap>0 && gap<7+3*mode && abs(a.x-other.x)<.32) {
       target+=(a.x>other.x?.43:-.43)
       if (gap<3.1) maxV=min(maxV,other.v-.15)
     }
   }
   for(const trap of r.traps) {
     if (trap.owner!==a.id && trap.s>a.s && trap.s-a.s<mode*8 && abs(trap.x-a.x)<.34) {
       target+=a.x>trap.x?.6:-.6
     }
   }
   if (a.boost) maxV+=mode===2?7:4
   if (a.spin) maxV=11
   a.x=lerp(a.x,clamp(target,-.78,.78),1-exp(-dt*(2.25+mode*.78)))
   a.x=clamp(a.x+a.lateral*dt,-.94,.94)
   a.lateral*=.945
   a.v+=clamp(maxV-a.v,-dt*7,dt*level.accel)
   a.s+=a.v*dt
   if (a.s>=LENGTH) a.time=r.clock
   if (abs(delta)<1.9 && abs(a.x-r.x)<.285 && !r.recovery && !a.bump && !a.time && !a.spin) {
     const dir=r.x>a.x?1:-1
     a.lateral=-dir*1.62
     a.bump=.85
     if (r.boost || r.shield) {
       a.v*=.70
       if (r.shield)emit('block')
     } else {
       r.lateral+=dir*.85
       if (delta>0) r.v*=.87
       a.v*=.91
       r.recovery=.60
       emit('contact')
     }
   }
 }
 hazards(r,emit)
 r.rank=1
 for(const a of r.cars)if(a.time || a.s>r.s)r.rank++
 advanceRivals(r,dt,emit)
 if (floor(r.s/LAP)>r.lap) {
   r.lap++
   r.lapTimes.push(r.clock-r.lapTimes.reduce((a,t)=>a+t,0))
   if (r.lap>=3) {
     r.done=true
     r.score=points(r)
     emit('finish')
   } else emit('lap')
 }
}
export const simulation={LAP,LENGTH,bends,bend,newRace,tick,points,DT,levels}
// Prepainted vector scenery. Rendering a frame only needs quads and cached sprites.
function surface(w,h,paint,scale=1) {
 const canvas=document.createElement('canvas')
 canvas.width=round(w*scale)
 canvas.height=round(h*scale)
 const c=canvas.getContext('2d')
 c.scale(scale,scale)
 c.lineJoin='round'
 c.lineCap='round'
 paint(c)
 return canvas
}
function gradient(c,x,y,u,v,...colors) {
 const g=c.createLinearGradient(x,y,u,v)
 colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s))
 return g
}
function rect(c,x,y,w,h,fill) {
 c.fillStyle=fill
 c.fillRect(x,y,w,h)
}
function shape(c,fill,path,stroke,width=1) {
 const p=new Path2D(path)
 if(fill) { c.fillStyle=fill; c.fill(p) }
 if(stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke(p) }
}
function oval(c,x,y,a,b,fill,angle=0) {
 c.fillStyle=fill
 c.beginPath()
 c.ellipse(x,y,a,b,angle,0,TAU)
 c.fill()
}
function box(c,x,y,w,h,r,fill) {
 c.fillStyle=fill
 c.beginPath()
 c.roundRect(x,y,w,h,r)
 c.fill()
}
function polygon(c,fill,...coords) {
 c.fillStyle=fill
 c.beginPath()
 c.moveTo(coords[0],coords[1])
 for(let i=2;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1])
 c.closePath()
 c.fill()
}
const dark='#18253e'
function driver(id) {
 const [sun,base,helmet,shade]=colors[id]
 const fur=['#f4781b','#8e9ba8','#edbada','#957047','#e7c395','#fbcea0'][id]
 const chassis=surface(270,218,c=>{
   oval(c,135,202,134,14,'#14223b65')
   oval(c,135,198,122,13,'#0e1028bd')
   // Hand-brushed metallic hubs and rubber slicks.
   for(const edge of [8,204]) {
     const x=edge
     box(c,x+3,126,56,81,18,'#11152b')
     box(c,x,125,57,79,16,gradient(c,x,125,x,194,'#26304a','#546179','#28324a','#10182c','#0c1222'))
     for (let i=0;i<5;i++) {
       const offset=x+8+i*10
       rect(c,offset,130,2.4,68,'#131825aa')
       rect(c,offset+2,130,1.3,44,'#adb9cd42')
     }
     box(c,x+6,133,44,3,2,'#d7e8ff40')
     box(c,x+5,137,47,2,1,'#ffffff28')
   }
   box(c,49,164,170,28,8,dark)
   for(let i=0;i<4;i++) rect(c,106+i*16,170,5,21,'#49566e')
   shape(c,gradient(c,0,108,0,169,sun,'#fff2ad',sun,base),'M33 140 Q29 117 72 112 L198 112 Q241 116 238 140 L213 163 L57 163 Z',dark,4)
   box(c,50,123,170,42,19,dark)
   box(c,78,97,114,50,22,'#662e24')
   box(c,84,100,102,48,20,gradient(c,0,100,0,148,helmet,shade))
   for(const x of [70,200]) {
      oval(c,x,116,14,16,dark)
      oval(c,x,114,11,13,'#fff5ce')
      rect(c,x-11,117,22,6,'#cb7450')
   }
   // Animal ears, race helmet, padded goggle strap and bright scarf.
 },1.45)
 const head=surface(270,218,c=>{
   for (const flip of [-1,1]) {
     c.save()
     c.translate(135,0)
     c.scale(flip,1)
     if(id===1||id===4){
       oval(c,43,33,23,23,dark)
       oval(c,43,33,19,19,fur)
       oval(c,43,34,11,11,'#823938')
     } else if (id===2) {
       oval(c,36,35,13,34,dark,.24)
       oval(c,36,36,10,31,fur,.24)
     } else {
       shape(c,dark,'M19 30 Q44 8 65 4 Q67 35 48 59Z')
       shape(c,fur,'M24 33 Q44 20 57 16 Q55 37 44 49Z')
       shape(c,'#ffe5b9','M36 29L55 18L42 34Z')
     }
     c.restore()
   }
   shape(c,fur,'M81 79 Q71 91 61 85 L68 95 L57 96 Q69 109 96 114 H174 Q200 109 213 96 L202 95 L209 85 Q194 91 189 79 Z',dark,3)
   shape(c,'#ffe0ab','M62 97 Q78 100 93 86 L100 112 Q73 110 62 97 M208 97 Q192 100 177 86 L170 112 Q197 110 208 97')
   shape(c,gradient(c,0,90,0,122,helmet,shade),'M82 95 L188 95 L179 117 Q135 133 91 117Z',dark,3)
   shape(c,gradient(c,83,19,134,118,'#fff9e2',helmet,helmet,shade,shade),'M74 67 Q74 15 135 14 Q196 15 196 67 Q194 110 135 110 Q76 110 74 67 Z',dark,4)
   shape(c,'#fffae8','M127 16 L143 16 Q146 59 143 94 L127 94 Q125 59 127 16')
   shape(c,'#fffae8','M119 18 L122 17 Q118 51 121 66 L117 65 Q114 45 119 18 M151 18 L148 17 Q152 51 149 66 L153 65 Q155 45 151 18')
   shape(c,'#fff6','M84 55 Q91 24 122 22 Q108 30 100 46Z')
   oval(c,95,36,8,3,'#fff',-.65)
   shape(c,'#181a2c','M75 53 Q135 70 195 53 L196 71 Q133 88 74 71Z')
   shape(c,'#81402d','M75 57 Q135 72 195 57 L195 67 Q135 81 75 67Z')
   box(c,122,59,26,19,5,'#fcc04d')
   box(c,126,63,18,11,2,'#5a2926')
   rect(c,135,62,3,14,'#ffe28e')
   shape(c,dark,'M82 86 Q134 116 188 86 L183 98 Q134 126 86 98Z')
   shape(c,'#ffc752','M83 90 Q134 118 186 90 Q134 124 83 90')
   const shine=c.createRadialGradient(103,28,2,114,52,68)
   shine.addColorStop(0,'#fff0c04d')
   shine.addColorStop(.52,'#ffffff00')
   shine.addColorStop(1,'#0413366e')
   c.globalCompositeOperation='source-atop'
   rect(c,42,0,187,115,shine)
 },1.45)
 const shell=surface(270,218,c=>{
   // Tail and bumper.
   if (!id || id===1 || id===3) {
     shape(c,fur,'M121 135 Q98 142 78 122 Q61 102 29 109 Q42 113 32 125 Q55 167 119 151 Z',dark,3)
     shape(c,'#fff4cf','M35 111 Q61 108 74 124 L64 122 L72 136 L60 131 L60 142 Q41 133 35 124 Q43 118 35 111')
   }
   shape(c,gradient(c,0,132,0,190,'#fff7ca',sun,sun,base,base),'M48 143 Q57 132 75 134 L193 134 Q215 132 222 143 L211 176 L183 184 H87 L59 176 Z',dark,4)
   shape(c,helmet,'M116 134 L153 134 L158 181 L111 181 Z')
   shape(c,'#fff7cd','M111 134 H115 L110 181 H104 Z M155 134 H159 L166 181 H159 Z')
   for(const x of [61,170]) {
     box(c,x-3,141,45,21,10,'#773922')
     box(c,x,143,39,16,8,gradient(c,0,143,0,159,'#fff','#ff6246','#dd0527','#720d2a'))
     box(c,x+5,145,27,3,1.5,'#fff6ba')
   }
   box(c,105,143,60,28,5,dark)
   box(c,108,146,54,22,4,'#fff1c8')
   c.fillStyle=dark
   c.font='900 italic 18px sans-serif'
   c.textAlign='center'
   c.fillText(id ? 'T–0'+id : 'FOX',135,164)
   box(c,50,178,170,14,7,dark)
   box(c,54,179,162,10,5,gradient(c,0,179,0,189,'#fff4c4','#9cacbe','#344454','#8193ae'))
   for (const x of [82,188]) {
     oval(c,x,185,17,15,dark)
     oval(c,x,184,15,13,gradient(c,0,170,0,198,'#ffecb6','#b67532','#5f4338','#ffd27e'))
     oval(c,x,184,11,9,'#17101c')
     oval(c,x,186,7,5,'#703733')
   }
   for(const side of [-1,1]){
     const x=135+side*76
     box(c,x-13,143,33,3,1.5,'#fffdeb')
     for(let j=0;j<4;j++)rect(c,135+side*(45+5*j),164,3,9,'#792817a0')
   }
 },1.45)
 // Other drivers need only a single sprite at long distance.
 const complete=surface(270,218,c=>{
   for(const layer of [chassis,head,shell])c.drawImage(layer,0,0,270,218)
 },1.45)
 return id?complete:{chassis,head,shell}
}

function palm(lean) {
 return surface(256,364,c=>{
   oval(c,135,355,105,9,'#172a352e')
   const dx=lean?38:-8
   shape(c,gradient(c,100,0,190,0,'#5f4223','#a66733','#eb9d55'),'M109 352 Q156 217 '+(114+dx)+' 89 L'+(130+dx)+' 81 Q177 216 150 354 Z')
   for(let i=0;i<15;i++) {
     const y=341-i*17,t=i/15,x=132+sin(t*PI)*17+t*(dx-9)
     polygon(c,'#69411e77',x-17+t*10,y,x+13-t*5,y+5,x-16+t*9,y+8)
   }
   c.translate(122+dx,88)
   for(let i=0;i<9;i++){
     c.save()
     c.rotate((i%2?-1:1)*(.18+floor(i*.5)*.51))
     c.scale(i%2?-1:1,1)
     const green=['#0f7650','#248443','#3aab32','#49b933','#9fd738'][floor(i/2)]
     const l=lean ? .78 : .98
     c.scale(l,l)
     shape(c,'#095c4e','M-4 5 Q42 -98 113 -22 L90 -27 L95 -17 L68 -26 L75 -13 L44 -21 L48 -7 L21 -8 Z')
     shape(c,green,'M-4 5 Q42 -98 113 -22 Q68 -65 -4 5')
     shape(c,'#bad93c','M0 0 Q64 -81 110 -26 Q66 -69 0 0')
     c.restore()
   }
   for (let i=0;i<3;i++) oval(c,i*13-14,4+i%2*8,9,10,'#814226')
 })
}

function town(i) {
 return surface(260,300,c=>{
   const paint=['#ffe9b7','#ffc8a3','#fff1cf'][i%3]
   const y=58+i*18
   rect(c,80,y+8,137,286-y,paint)
   rect(c,213,y+9,37,278-y,'#c6846a')
   polygon(c,'#b64430',64,y+20,91,y-7,214,y-7,228,y+20)
   polygon(c,'#f4773b',64,y+14,91,y-12,214,y-12,228,y+14)
   polygon(c,'#803735',228,y+20,214,y-12,254,y+5,254,y+20)
   for(let j=0;j<3;j++) {
     rect(c,78,y+24+52*j,140,4,'#e4ad85')
     for(let k=0;k<3;k++){
       const x=89+k*42,yy=y+32+52*j
       rect(c,x,yy,28,31,'#af674c')
       rect(c,x+2,yy+2,24,29,'#315678')
       rect(c,x-3,yy,8,32,'#267474')
       rect(c,x+23,yy,8,32,'#297776')
       rect(c,x-4,yy+31,35,4,'#fff5df')
     }
   }
   for(let j=0;j<3;j++) {
     const x=23+j*43
     oval(c,x,193+j*15,21,86,'#125058')
     oval(c,x-6,184+j*15,14,76,'#21854f')
     oval(c,x-8,157+j*15,10,48,'#45ab41')
   }
   const rng=random(7864+i)
   for(let j=0;j<95;j++) {
     const x=rng()*240,y=245+rng()*28
     oval(c,x+8,y,16,16,j<52?'#1e7750':'#439d37')
     if (j>54) {
       for(let k=0;k<4;k++) oval(c,x+12*rng(),y-16*rng(),3.2,3.8,k%2?'#ffced5':'#e92861')
     }
   }
 })
}


function panorama() {
 return surface(2400,1000,c=>{
   const rng=random(0xcc53)
   const r=(a,b)=>a+(b-a)*rng()
   rect(c,0,0,2400,360,gradient(c,0,0,0,360,'#0061d7','#249ff1','#74dcff','#ffe8cb'))
   const bloom=c.createRadialGradient(790,154,10,790,154,265)
   bloom.addColorStop(0,'#fff6b8bf')
   bloom.addColorStop(1,'#ffefe500')
   rect(c,510,0,540,370,bloom)
   oval(c,790,154,54,54,'#fffadc')
   function cloud(x,y,size) {
     c.save()
     c.translate(x,y)
     c.scale(size,size)
     for (let i=0;i<14;i++) {
       const dx=r(-150,150),radius=r(12,65)*(1-abs(dx)/270)
       oval(c,dx,-radius*.8,radius*1.35,radius,'#daefff')
       oval(c,dx-3,-radius*.9-5,radius*1.29,radius*.91,'#fffdf3')
     }
     oval(c,-12,2,188,11,'#ebf3ff')
     oval(c,20,-7,163,10,'#fffdf4')
     oval(c,191,8,66,2,'#fff')
     c.restore()
   }
   for (let i=0;i<16;i++) cloud(i*158,r(234,323),r(.09,.47))
   ;[[122,200,.96],[522,154,1.08],[847,207,.32],[1326,204,.62],[1513,182,.82],[1842,130,1.38],[2177,240,.72]].forEach(v=>cloud(...v))
   for(let i=0;i<28;i++) {
     const x=r(0,2400),height=r(24,105)
     polygon(c,'#799fcdac',x-210,355,x-45,355-height*.66,x,355-height,x+18,359-height,x+78,355-height*.6,x+198,355)
     polygon(c,'#669bcfb0',x-120,354,x-6,355-height*.8,x+36,355-height*.48,x+120,354)
   }
   rect(c,0,348,2400,652,gradient(c,0,348,0,920,'#236fd5','#12bbef','#24ddd4','#96faca'))
   for(let i=0;i<2000;i++){
     const x=r(0,2400),y=348+610*rng()**2
     rect(c,x,y,2+rng()*36,.45+(y-348)*.007,i%3 ? '#ffffff34':'#0266b636')
   }
   for(let i=0;i<230;i++){
     const y=350+rng()**2*550
     rect(c,790+sin(y/7)*26+r(-1,1)*(.35*y-58),y,3+rng()*20,1+rng()*2,'#fffad4c0')
   }
   function sail(x,y,size) {
     c.save()
     c.translate(x,y)
     c.scale(size,size)
     oval(c,0,3,44,2,'#fff')
     polygon(c,'#2965a8',-21,-9,24,-9,14,0,-13,0)
     polygon(c,'#fff9e6',-18,-12,2,-55,2,-12)
     polygon(c,'#ff7641',5,-12,5,-45,21,-12)
     c.restore()
   }
   ;[[695,390,.53],[568,481,1.2],[829,588,.8],[1008,425,.78],[1314,462,1.16],[1725,511,.92],[1901,399,.58]].forEach(v=>sail(...v))
   const bush=(x,y,n)=>{
     for(let i=0;i<n;i++) {
       const a=x+r(-20,20),b=y+r(-13,10),s=r(6,20)
       oval(c,a,b,s,s,'#176366')
       oval(c,a-3,b-4,s*.92,s*.88,i%2?'#308f54':'#68a541')
     }
   }
   function isle(x,y,s,light=false) {
     c.save()
     c.translate(x,y)
     c.scale(s,s)
     oval(c,10,0,238,11,'#c4f9ff')
     oval(c,0,6,202,9,'#65bac8')
     polygon(c,'#447798',-217,0,-164,-68,-130,-72,-66,-128,-11,-122,43,-180,94,-155,168,-92,220,0)
     for(let i=0;i<24;i++) {
       const u=i/24,xx=-172+347*u,yy=-51-sin(PI*u)*86+r(-10,10)
       polygon(c,i%3===0?'#976d6a':'#d99b6d',xx-27,-4,xx,yy,xx+22,yy-5,xx+32,1)
       polygon(c,i%3===0?'#efd398':'#ffdda0',xx-30,-6,xx,yy,xx+17,yy-4,xx-3,yy*.4,xx-12,yy*.36)
       bush(xx,yy-9,3)
     }
     for (let i=0;i<24;i++) {
       const xx=r(-144,124),yy=-32-sin(PI*((xx+166)/340))*76-rng()*39
       const w=r(16,45),h=r(21,46)
       rect(c,xx,yy-h,w,h,i%2?'#ffebc4':'#ffc28c')
       rect(c,xx+w*.73,yy-h,w*.27,h,'#ca7260')
       polygon(c,'#d94e30',xx-2,yy-h,xx+6,yy-h-7,xx+w*.73,yy-h-9,xx+w+3,yy-h)
       for(let j=0;j<3;j++) rect(c,xx+4+j*w*.2,yy-h+6,2.4,6,'#39616c')
       bush(xx,yy+8,2)
     }
     if (light) {
       shape(c,'#fffbdd','M-39 -144L-25 -248H-6L7 -144Z')
       polygon(c,'#c8382a',-32,-192,-28,-221,-2,-221,2,-192)
       rect(c,-35,-253,38,7,'#723e3b')
       rect(c,-28,-272,25,19,'#274c66')
       rect(c,-23,-269,8,12,'#ffc554')
       polygon(c,'#f1432b',-35,-269,-16,-290,5,-269)
       bush(-3,-149,6)
     }
     for(let i=0;i<24;i++)oval(c,r(-210,201),r(-1,5),r(5,22),1.2,'#fffde9')
     c.restore()
   }
   isle(187,487,1.54,true)
   isle(966,378,.54,true)
   isle(1549,410,.84,true)
   isle(1960,451,1.38)
   isle(2330,535,1.8,true)
   for(let i=0;i<16;i++) {
     const x=r(508,1945), y=r(146,254), a=r(2,7)
     c.save()
     c.translate(x,y)
     c.scale(a,a)
     shape(c,null,'M-1 0 Q-.4 -.32 0 .2 Q.54 -.35 1 -.05','#256499',.15)
     c.restore()
   }
 })
}

const badges={
 shield:['#70ffa9','#008c65','M60 19 Q76 31 92 31 Q92 76 60 97 Q28 76 28 31 Q44 31 60 19 Z'],
 gust:['#f5b0ff','#8042dd','M24 35 Q59 18 98 32 Q80 39 42 39 Q75 42 86 43 Q74 56 33 51 L50 59 L75 56 Q68 66 44 66 L56 75 L68 69 Q65 83 52 96 L50 82 Q28 71 42 61 Q23 58 31 44 Q18 42 24 35 Z'],
 slick:['#ffac69','#dc3f1e','M60 17 C47 39 30 55 30 67 A30 30 0 0 0 90 67 C90 55 74 39 60 17 Z'],
 comet:['#fff672','#ef8205','M55 22 L68 43 L99 42 L79 63 L91 87 L65 78 L45 99 L43 73 L19 62 L42 50 Z']
}
function badge(kind){
 const [light,deep,glyph]=badges[kind]
 return surface(120,120,c=>{
   const outline='M49 10 Q60 3 71 10 L109 49 Q117 60 109 71 L70 109 Q60 118 50 109 L11 71 Q2 60 11 49Z'
   shape(c,gradient(c,0,10,0,98,light,deep),outline,'#101d39',8)
   shape(c,null,outline,'#fff9ce',3)
   shape(c,kind==='slick'?'#272045':'#fffce9',glyph,'#183351',3)
   if(kind==='shield') shape(c,'#08c988','M60 32 L82 39 Q80 65 60 82 Z')
   if(kind==='slick')oval(c,45,58,4,9,'#fff',.48)
   if(kind==='comet')oval(c,63,59,12,12,'#ffc822')
 })
}
function art() {
 const coin = surface(110,110,c=>{
   oval(c,55,55,50,50,'#b55a10')
   oval(c,55,52,49,49,gradient(c,0,4,0,100,'#ffffb9','#ffe644','#ffa500'))
   oval(c,55,53,40,40,'#cd6700')
   oval(c,55,55,39,39,gradient(c,0,19,0,93,'#ffa400','#ffda1d'))
   shape(c,'#fff98e','M55 21 L64 44 L89 45 L69 61 L76 86 L55 72 L34 86 L41 61 L21 45 L46 44 Z','#e79003',3)
   oval(c,34,15,12,4,'#fff',-.42)
 })
 const bolt = surface(120,120,c=>{
   shape(c,gradient(c,0,8,0,104,'#7cffff','#09afe8','#1360d6'),'M49 10 Q60 3 71 10 L109 49 Q117 60 109 71 L70 109 Q60 118 50 109 L11 71 Q2 60 11 49Z','#083761',6)
   shape(c,null,'M49 12 Q60 5 71 12 L107 49 Q114 60 107 71 L70 107 Q60 116 50 107 L13 71 Q6 60 13 49 Z','#c3fff9',4)
   shape(c,'#fff34e','M71 20 L35 64 L56 64 L47 98 L87 51 L65 51 Z','#0d3a68',5)
 })
 const arch = surface(1040,380,c=>{
   for (const x of [0,977]) {
     box(c,x,0,63,380,7,dark)
     rect(c,x+7,2,47,368,'#426282')
     for(let i=0;i<9;i++) polygon(c,'#233c60',x+6,43*i,x+57,43*i+32,x+57,43*i+40,x+6,43*i+9)
     box(c,x+12,27,37,240,8,'#ff5531')
   }
   box(c,4,0,1032,92,16,'#101d39')
   box(c,13,9,1014,74,9,'#18325b')
   for(let i=0;i<4;i++) for(let j=0;j<13;j++){
     for(const x of [20,808]) rect(c,x+j*16.1,14+i*16.1,16.3,16.3,(j+i)%2?'#fff5d8':'#15223a')
   }
   c.textAlign='center'
   c.font='italic 900 61px sans-serif'
   c.fillStyle='#ffcb07'
   c.fillText('TURBO',393,68)
   c.fillStyle='#fff9e7'
   c.fillText('KART',620,68)
 })
 const signs = [-1,1].map(side=>surface(176,160,c=>{
   for(const x of [21,139]) rect(c,x,67,13,94,dark)
   box(c,2,0,172,99,10,'#f5ecd4')
   box(c,5,4,166,91,8,dark)
   if (side<0) { c.translate(176,0); c.scale(-1,1) }
   for(let i=0;i<3;i++) {
     c.save();c.translate(i*49,0)
     shape(c,'#ffcd17','M13 16 H35 L61 49 L35 83 H13 L37 49 Z')
     c.restore()
   }
 }))
 const flag=surface(180,282,c=>{
   rect(c,9,10,6,272,'#243146')
   oval(c,12,9,7,7,'#ffd716')
   for(let i=0;i<5;i++) for(let j=0;j<8;j++){
     const x=j*20,y=18+i*19,a=8*sin(j*.8),b=8*sin((j+1)*.8)
     polygon(c,(i+j)%2?'#fffde9':dark,x+12,y+a,x+33,y+b,x+33,y+b+20,x+12,y+a+20)
   }
 })
 const brush=surface(240,78,c=>{
   const rng=random(3219)
   oval(c,122,66,114,11,'#15353155')
   for(let i=0;i<49;i++) {
     const x=22+195*rng(),y=35+22*rng()
     oval(c,x,y,20,19,['#0f7d61','#459f2d','#87bd2a'][i%3])
     for(let j=0;j<4;j++) oval(c,x+rng()*13,y-rng()*22,3,3,['#ffafcc','#ef3286','#ffe675'][j%3])
   }
 })
 // A timber grandstand and an illuminated hanging race gantry.
 const stand=surface(512,275,c=>{
   const rng=random(2499)
   polygon(c,'#172844',12,45,499,47,496,274,11,274)
   for(let j=0;j<6;j++){
     rect(c,14,72+j*23,480,22,j%2?'#3e5b7c':'#2c415f')
     for(let x=22;x<495;x+=13){
       const y=77+j*23+rng()*6
       const color=['#f85744','#77dcfd','#fff6bd','#ebebef','#ffc436'][floor(rng()*5)]
       box(c,x-5,y+5,10,12,4,color)
       oval(c,x,y,4.7,5,rng()>.3?'#ffc18a':'#955334')
       if(rng()<.5)rect(c,x-5,y-5,11,3,color)
     }
   }
   for(let x=17;x<514;x+=79)rect(c,x,28,5,199,'#273b50')
   polygon(c,'#7d2537',0,25,512,25,499,65,13,65)
   polygon(c,'#ff5532',0,25,48,3,461,3,512,25)
   rect(c,0,25,512,9,'#fff9d8')
   for(let x=28;x<500;x+=48)box(c,x,46,22,6,2,'#fff3cb')
   rect(c,8,212,496,61,'#183456')
   rect(c,8,212,496,6,'#ffe962')
   c.textAlign='center';c.font='italic 900 42px sans-serif';c.fillStyle='#fffbec'
   c.fillText('R I V I E R A',256,262)
   for(const side of [-1,1])for(let i=0;i<3;i++){
     const x=256+side*(156+20*i)
     polygon(c,'#ffca28',x,228,x+14,228,x+2,261,x-12,261)
   }
 })
 const gantry=surface(1040,380,c=>{
   for(const x of [0,977]){
     rect(c,x,31,63,349,dark);rect(c,x+8,31,47,349,'#40618b')
     for(let j=0;j<8;j++)polygon(c,'#0c2543',x+8,40+j*42,x+55,70+j*42,x+55,83+j*42,x+8,53+j*42)
     box(c,x+19,58,24,237,6,'#22cbd2')
     box(c,x+24,60,8,233,4,'#cfffff')
   }
   box(c,0,0,1040,89,13,dark)
   rect(c,8,5,1024,7,'#5da6bd')
   rect(c,12,79,1016,8,'#ffcf31')
   c.font='900 italic 53px sans-serif';c.textAlign='center';c.fillStyle='#f7f9ff'
   c.fillText('R I V I E R A',520,65)
   for(let i=0;i<7;i++)for(const side of [-1,1]){
     const x=520+side*(213+i*42)
     polygon(c,'#ffce17',x-11,20,x+9,20,x+23*side+9,44,x+9,68,x-11,68,x+23*side-11,44)
   }
 })
 const light=surface(128,128,c=>{
   const halo=c.createRadialGradient(64,64,0,64,64,63)
   halo.addColorStop(0,'#fffbea');halo.addColorStop(.22,'#ff972eb0');halo.addColorStop(1,'#ff511900')
   rect(c,0,0,128,128,halo)
 })
 const items={nitro:bolt,gold:coin}
 for(const name in badges) items[name]=badge(name)
 const oil=surface(180,92,c=>{
   shape(c,'#13162f','M20 33 Q30 18 53 24 Q74 2 110 20 Q129 13 145 32 Q185 40 158 64 Q147 83 100 76 Q64 91 23 71 Q-4 60 20 33Z','#ff7840',6)
   oval(c,99,42,38,19,'#55258e')
   oval(c,88,41,28,12,'#64d6fd')
   oval(c,96,44,26,13,'#140c2c')
   oval(c,49,32,14,4,'#aea8ff')
 })
 return {bg:panorama(),stand,gantry,light,cars:colors.map((_,i)=>driver(i)),palms:[palm(0),palm(1)],towns:[town(0),town(1),town(2)],items,arch,flag,signs,brush,oil}
}

function decorate(a) {
 const pieces=[]
 const rng=random(13224)
 function fixed(d,x,height,img) { pieces.push({d,x,height,img}) }
 for(let d=0;d<LAP;d+=8) {
   const i=d/8
   if(d<80||d>LAP-64) {
     if(d%16===0)fixed(d,14,6.6,a.stand)
   }else if (i%2===0) fixed(d,13+7*rng(),8+3*rng(),a.towns[i%3])
   if (i%3===0 && d>78 && d<LAP-60) fixed(d+.6,10.4,7+2*rng(),a.palms[i%2])
   if (i%3!==0) fixed(d+4,10.2,1.55,a.brush)
   if (i%9===1) fixed(d,-9.6,6+3*rng(),a.palms[1])
   if (i%9===6) fixed(d,-9.3,1.36,a.brush)
   for(const side of [-1,1]) {
     if ((d<42 || d>LAP-32) && i%2===1) fixed(d,side*8.15,4,a.flag)
   }
 }
 for(const [start,end,curve] of bends) {
   for(let d=start-7;d<end;d+=19) {
     fixed(d,-Math.sign(curve)*8.42,1.7,a.signs[Number(curve>0)])
   }
 }
 fixed(0,0,5.75,a.arch)
 for(const d of [52,392,638])fixed(d,0,5.75,a.gantry)
 return pieces
}


function renderer(canvas) {
 const c=canvas.getContext('2d',{alpha:false})
 const assets=art(), fixed=decorate(assets)
 const slices=Array.from({length:88},()=>({x:0,y:0,k:0,d:0}))
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let w,h,scale,travel=0,previous=0,asphalt,alternateRoad,shade,sunGlow
 let lastCoins=0,lastSupply=0,rewardTime=-1,rewardGold=false
 const projection={x:0,y:0,k:0}
 const effects=Array.from({length:64},()=>({life:0,x:0,y:0,size:0,dx:0,dy:0,hue:''}))
 let particle=0
 const pool=Array.from({length:150},()=>({d:0,p:null,token:null,a:null,trap:null}))
 const visible=[]
 function queue(d,p=null,token=null,a=null,trap=null) {
   const item=pool[visible.length]
   if (!item) return
   item.d=d
   item.p=p
   item.token=token
   item.a=a
   item.trap=trap
   visible.push(item)
 }
 const farther=(a,b)=>b.d-a.d
 function resize() {
   const bounds=canvas.getBoundingClientRect()
   w=max(1,bounds.width)
   h=max(1,bounds.height)
   const nextScale=min(devicePixelRatio||1,1.6,Math.sqrt(1320000/(w*h)))
   if(scale===nextScale&&canvas.width===round(w*scale)&&canvas.height===round(h*scale))return
   scale=nextScale
   canvas.width=round(w*scale)
   canvas.height=round(h*scale)
   c.setTransform(scale,0,0,scale,0,0)
   asphalt=gradient(c,0,h*.36,0,h,'#8a96aa','#505a70','#3a435b','#293246')
   alternateRoad=gradient(c,0,h*.36,0,h,'#8993a5','#4e586c','#393f56','#282e43')
   shade=gradient(c,0,0,0,h,'#04265314','#ffffff00','#ffffff00','#050e2936')
   sunGlow=c.createRadialGradient(w*.21,h*.14,0,w*.21,h*.14,w*.29)
   sunGlow.addColorStop(0,'#ffecb63f');sunGlow.addColorStop(1,'#ffeb8a00')
 }
 function strip(a,b,left,right,tint) {
   c.beginPath()
   c.moveTo(a.x+left*a.k,a.y+.6)
   c.lineTo(a.x+right*a.k,a.y+.6)
   c.lineTo(b.x+right*b.k,b.y-.65)
   c.lineTo(b.x+left*b.k,b.y-.65)
   c.fillStyle=tint
   c.fill()
 }
 function frame(r,t,dt,paused=false) {
   if (!w || !h) resize()
   const pace=reduced.matches?0:clamp((r.v-20)/35,0,1)
   const lens=min(1.035*h,.97*w)*(1-.054*pace)
   const horizon=h*.373
   const cam=9.2+clamp((r.v-40)*.028,0,.4)
   const ground=h*(w<h ? .807 : .84)
   const eye=(ground-horizon)*cam/lens
   const mix=r.mix??1
   const s=lerp(r.lastS??r.s,r.s,mix)
   const racerX=lerp(r.lastX??r.x,r.x,mix)
   const level=altitude(s)
   const pitch=(altitude(s+9)-altitude(s-9))/18
   const shift=racerX*5.25
   const fov=w/h
   if (s<previous || s===0) {
     travel=0
     lastCoins=0;lastSupply=0;rewardTime=-1
     for(const p of effects)p.life=0
   }
   travel+=(s-previous)*bend(s)*.003
   previous=s
   // The distant island panorama moves less than objects at the kerb.
   const bgW=max(2.94*h,w*1.35)
   const bgH=1.22*h
   let x=w/2-bgW/2-sin(travel)*bgW*.115
   c.drawImage(assets.bg,x,horizon-bgH*.348,bgW,bgH)
   const indexAt=floor(s*.5), offset=s-indexAt*2
   const look=reduced.matches?0:r.steer*pace*.017*w
   const curve=profile.curvature[indexAt]
   const yaw=profile.heading[indexAt]+curve*offset
   const origin=profile.x[indexAt]+(profile.heading[indexAt]+curve*offset*.5)*offset
   for(let j=0;j<slices.length;j++){
     const d=2*j-6-offset
     const z=d+cam
     const ix=indexAt+j-3
     const center=ix>=0 ? profile.x[ix]-origin-yaw*d : 0
     const q=slices[j]
     q.k=lens/z
     q.x=w*.5+(center-shift)*q.k-look*clamp(d/39,0,1)
     q.y=horizon+(eye+level-(ix>=0 ? profile.height[ix] : altitude(s+d))+pitch*d)*q.k
     q.d=d
   }
   function project(d,side) {
     const f=(d+6+offset)*.5
     const i=clamp(floor(f),0,slices.length-2)
     // Perspective-correct interpolation prevents the kart's silhouette
     // from pulsing as the camera crosses a sampled segment.
     const a=slices[i],b=slices[i+1],fraction=(f-i)*(b.d+cam)/(d+cam)
     const k=lens/(d+cam)
     projection.x=lerp(a.x,b.x,fraction)+k*side
     projection.y=lerp(a.y,b.y,fraction)
     projection.k=k
     return projection
   }
   for(let j=slices.length-2;j>=0;j--) {
     const a=slices[j], b=slices[j+1]
     if (b.y>h+3 || a.y<b.y) continue
     const index=mod(indexAt+j-3,LAP/2)
     const alternate = index%6<3
     const curb = index%2===0
     const grass = alternate ? '#6cb728' : '#74bd2b'
     // Narrow bluff at the sea edge and sunlit verge uphill.
     polygon(c,grass,a.x-10*a.k,a.y+1,w,a.y+1,w,b.y-.3,b.x-10*b.k,b.y-.3)
     strip(a,b,-10.65,-9.6,'#ffd899')
     strip(a,b,7,9.3,'#f8cb8f')
     strip(a,b,-7.2,-6.29,curb?'#ff5332':'#fff7dd')
     strip(a,b,6.29,7.2,curb?'#ff5332':'#fff7dd')
     strip(a,b,-6.49,6.49,alternate?alternateRoad:asphalt)
     if(j<37){
       strip(a,b,-6.48,-5.75,'#13284433')
       strip(a,b,5.75,6.48,'#13284433')
       if(index%9===1){
         strip(a,b,-6.46,-6.25,'#ffc635')
         strip(a,b,6.25,6.46,'#ffc635')
       }
     }
     if(index===0||index===26||index===196||index===319){
       strip(a,b,-7.7,7.7,'#0e22434f')
     }
     if(index>44&&index<406&&index%12===3){
       polygon(c,'#13254b42',a.x+7.5*a.k,a.y,b.x+7.5*b.k,b.y,b.x+1.6*b.k,b.y,a.x+.12*a.k,a.y)
     }
     if (j<53) {
       strip(a,b,-6.21,-6.05,'#fffce7')
       strip(a,b,6.05,6.21,'#fffce7')
       strip(a,b,-5.7,-5.64,'#777588')
       strip(a,b,5.64,5.7,'#777588')
       if (index%5<2) {
         strip(a,b,-2.14,-2.04,'#f8f2e3bf')
         strip(a,b,2.04,2.14,'#f8f2e3bf')
       }
       if(index===0){
         const mid={x:(a.x+b.x)*.5,y:(a.y+b.y)*.5,k:(a.k+b.k)*.5}
         for(let m=-11;m<11;m++) {
           strip(a,mid,m*.555,(m+1)*.555,m%2?'#142239':'#fff')
           strip(mid,b,m*.555,(m+1)*.555,m%2?'#fff':'#142239')
         }
       }
       // Dark tyre marks from earlier racers along the racing line.
       if (abs(bend(a.d+s))>.27) {
         const line=bend(a.d+s)*1.76
         strip(a,b,line-1.6,line-1.39,'#20294031')
         strip(a,b,line+.2,line+.37,'#20294031')
       }
     }
   }
   if(r.warning){
     const warn=r.warning,u=clamp(warn.age/warn.duration,0,1)
     const left=max(-1,warn.x-warn.width)*HALF,right=min(1,warn.x+warn.width)*HALF
     const edge=r.shield?'#76fff5':'#ffd492'
     // The highlighted strip is locked to the road, not the camera. Its
     // boundaries use the exact same lateral coordinates as the hit test.
     for(let j=17;j>=0;j--){
       const a=slices[j],b=slices[j+1]
       if(a.y<b.y||b.y>h+3)continue
       c.globalAlpha=clamp((28-b.d)/16,.08,.95)
       strip(a,b,left,right,r.shield?'#27c5de85':u>.72?'#ff3036b5':'#ff2b518c')
       strip(a,b,left,left+.10,edge)
       strip(a,b,right-.10,right,edge)
       if(indexAt%2===j%2)strip(a,b,left+.10,right-.10,'#ffecdb24')
     }
     c.globalAlpha=1
   }
   rect(c,0,0,w,h,shade)
   visible.length=0
   for(const p of fixed) {
     const d=nearby(p.d,s)
     if(d>=-4.1 && d<154 && (p.x!==0 || d>.14)) {
       queue(d,p)
     }
   }
   for(const p of r.pickups) {
     const d=p.s-s
     if (!p.taken && d>=-.8 && d<100) queue(d,null,p)
   }
   for(const a of r.cars) {
     const d=nearby(lerp(a.lastS??a.s,a.s,mix),s)
     if (d<116 && d>-3.2 && !a.time) queue(d,null,null,a)
   }
   for(const trap of r.traps) {
     const d=trap.s-s
     if (d<100 && d>-2) queue(d,null,null,null,trap)
   }
   visible.sort(farther)
   for(const obj of visible) {
     const {d,p,token,a,trap}=obj
     if (p) {
       const q=project(d,p.x)
       const width=p.height*q.k*p.img.width/p.img.height
       // High portrait cameras need headroom between the beam and distant track.
       const height=p.height*q.k*(p.x===0?clamp(eye/3.6,1,1.56):1)
       if (q.x-width*.5>w || q.x+width*.5<0 || height<2) continue
       if (d>105) c.globalAlpha=clamp((155-d)/50,0,1)
       if(!p.x&&d<2)c.globalAlpha=clamp((d-.14)/1.86,0,1)
       c.drawImage(p.img,q.x-width/2,q.y-height,width,height)
       c.globalAlpha=1
     } else if(trap) {
       const q=project(d,trap.x*HALF)
       const size=q.k*(trap.owner?3.15:4.7)
       c.drawImage(assets.oil,q.x-size*.5,q.y-size*.125,size,size*.25)
       if (d>4 && trap.owner) {
         const gate=min(size*.42,40)
         polygon(c,'#ff5532',q.x-gate*.4,q.y-size*.16-gate*.6,q.x+gate*.4,q.y-size*.16-gate*.6,q.x,q.y-size*.16)
       }
     } else if (token) {
       const q=project(d,token.x*HALF)
       const gold=token.kind==='gold'
       const size=q.k*(gold?1.12:1.55)
       const y=q.y-size*(.82+.095*sin(t*4.4+token.s))
       const width=gold ? size*(.32+.68*abs(sin(t*4+token.s))) : size
       oval(c,q.x,q.y,size*.42,size*.098,'#12254350')
       if(d<45){
         oval(c,q.x,q.y,size*.45,size*.105,gold?'#ffcd394f':'#26d6fa5f')
         c.strokeStyle=gold?'#ffe593':'#aaf4ff';c.lineWidth=clamp(size*.025,.65,2.4);c.stroke()
       }
       c.drawImage(assets.items[token.fixed||token.kind],q.x-width*.5,y-size*.5,width,size)
       if (d<41 && sin(t*5+token.s)>.68) {
         rect(c,q.x+width*.24,y-size*.47,size*.033,size*.26,'#fff')
         rect(c,q.x+width*.13,y-size*.36,size*.26,size*.032,'#fff')
       }
     } else {
       const q=project(d,lerp(a.lastX??a.x,a.x,mix)*HALF)
       const size=q.k*2.06,cy=q.y
       if (q.x+size/2<0 || q.x-size/2>w) continue
       c.globalAlpha=d<0 ? clamp(1+d*.3,0,1) : 1
       oval(c,q.x+size*.095,cy-size*.03,size*.53,size*.087,'#07193376')
       if(a.boost) {
          polygon(c,'#89f4ff',q.x-size*.27,cy-size*.16,q.x,cy+size*.25,q.x+size*.27,cy-size*.16)
       }
       if(a.spin) {
         c.save()
         c.translate(q.x,cy-size*.4)
         c.rotate(a.spin*TAU/.92)
         c.drawImage(assets.cars[a.id],-size*.5,-size*.403,size,size*.807)
         c.restore()
       } else c.drawImage(assets.cars[a.id],q.x-size/2,cy-size*.807,size,size*.807)
       if(d>3 && d<12 && fov>1.18 && r.clock>.8) {
         const textSize=clamp(15-d*.16,10,14)
         c.font='700 '+textSize+'px Outfit, sans-serif'
         c.textAlign='center'
         const width=c.measureText(a.name).width+14
         box(c,q.x-width*.5,cy-size*.82-28,width,21,6,r.warning?.source===a?'#c42042':'#091b36db')
         c.fillStyle='#fff'
         c.fillText(a.name,q.x,cy-size*.82-13)
         polygon(c,colors[a.id][0],q.x-4,cy-size*.82-6,q.x+4,cy-size*.82-6,q.x,cy-size*.82-1)
       }
       c.globalAlpha=1
     }
   }
   // Crash barriers cast a navy shadow. The top strip is angled toward the viewer.
   for(let j=slices.length-2;j>=0;j--) {
     const a=slices[j], b=slices[j+1]
     const index=indexAt+j-3
     if (b.y>h*1.4 || a.y<b.y) continue
     for(const side of [-1,1]){
       const y1=a.y-.60*a.k, y2=b.y-.60*b.k
       const x1=a.x+side*7.75*a.k,x2=b.x+side*7.75*b.k
       if((x1<0&&x2<0)||(x1>w&&x2>w)) continue
       polygon(c,index%2?'#bf2a31':'#d6d4da',x1,a.y+1,x2,b.y+.3,x2,y2-.6,x1,y1-.7)
       polygon(c,index%2?'#ff5632':'#fff8dd',x1,y1+1,x2,y2,x2+.37*b.k*side,y2-.07*b.k-1,x1+.37*a.k*side,y1-.07*a.k)
       strip(a,b,side*7.26,side*7.75,'#20233e44')
     }
   }
   if(r.gust) {
     const orb=r.gust
     const d=orb.s-s
     const q=project(max(-3.3,d),orb.x*HALF)
     const size=2*q.k
     c.save()
     c.translate(q.x,q.y-size)
     c.rotate(t*12)
     oval(c,0,0,size*.51,size*.51,'#ee91ff7f')
     c.drawImage(assets.items.gust,-size*.5,-size*.5,size,size)
     c.restore()
   }
   if(r.warning){
     const warn=r.warning,u=clamp(warn.age/warn.duration,0,1)
     const q=project(26*(1-u),warn.x*HALF)
     const diameter=q.k*HALF*warn.width*1.72
     // A small travelling vortex reaches the locked stripe at impact.
     c.save()
     c.translate(q.x,q.y)
     oval(c,0,0,diameter*.62,diameter*.14,'#5e043e7c')
     c.translate(0,-diameter*.59)
     c.lineWidth=max(1,diameter*.035)
     c.lineCap='round'
     c.strokeStyle=r.shield?'#66fff0':'#ffdad0'
     for(let k=0;k<3;k++){
       const angle=k*2.08+(reduced.matches?0:u*8)
       c.beginPath()
       c.ellipse(0,0,diameter*.60,diameter*.38,-.3,angle,angle+1.66)
       c.stroke()
     }
     c.drawImage(assets.items.gust,-diameter*.5,-diameter*.5,diameter,diameter)
     c.restore()
   }
   rect(c,0,0,w*.50,h,sunGlow)
   const centerP=project(0,racerX*HALF)
   const px=centerP.x,py=ground
   const size=centerP.k*2.42
   const vertical=reduced.matches?0:.007*size*sin(t*27)*min(1,r.v/38)
   const zoom=r.boost>0
   // Only the visual counters observe inventory changes. Never consume a
   // racing random number when emitting sparks or animating the wheels.
   const supply=Number(!!r.bonus)+Number(!!r.reserve)
   if(r.coins>lastCoins||supply>lastSupply){rewardTime=t;rewardGold=r.coins>lastCoins}
   lastCoins=r.coins;lastSupply=supply
   oval(c,px+size*.105,py-size*.034,size*.57,size*.097,'#0f193470')
   if(r.drift||r.braking)for(const side of [-1,1]){
     const x=px+side*size*.36
     polygon(c,'#08142b60',x-size*.083,py-size*.04,x+size*.083,py-size*.04,x+size*(.15-r.slip*.94),py+size*.81,x-size*(.15+r.slip*.94),py+size*.81)
   }
   // Local smoke and sparks are transient and never feed into the simulation.
   if(!paused && !reduced.matches && r.v>12 && (r.shoulder||r.drift||r.braking||zoom)) {
     for(let i=0;i<2;i++){
       const hue=r.shoulder?'#ffc766':r.charge>=1?'#32faff':r.drift?'#fff7db':zoom?'#69f4ff':'#eee7dd'
       const p=effects[particle++%effects.length]
       p.x=px+size*(i?.38:-.38)
       p.y=py-size*.08
       p.life=1
       p.dx=(Math.random()-.5-r.slip*.33)*size*1.35
       p.dy=(Math.random()-.08)*size*.85
       p.size=size*(.012+Math.random()*.038)
       p.hue=hue
     }
   }
   if (!paused) for(const p of effects) if(p.life>0) {
     p.x+=p.dx*dt
     p.y+=p.dy*dt
     p.life-=dt*2.8
   }
   for(const p of effects){
     if(p.life<=0)continue
     c.globalAlpha=p.life*.78
     oval(c,p.x,p.y,p.size*(2.5-p.life*1.5),p.size,p.hue)
   }
   c.globalAlpha=1
   if(r.shield>0) {
     const radius=size*(.62+.015*sin(t*9))
     oval(c,px,py-size*.35,radius,radius*.89,r.comet?'#ffde404f':'#26ffe933')
     c.strokeStyle=r.comet?'#fff38b':'#70fff4'
     c.lineWidth=3
     c.stroke()
     c.beginPath()
     c.arc(px,py-size*.35,radius*.8,t*4,t*4+PI*.38)
     c.strokeStyle='#fffd'
     c.stroke()
   }
   c.save()
   c.translate(px,py+vertical)
   if(r.spin>0){
     c.translate(0,-size*.38)
     c.rotate(r.spin*TAU/.92)
     c.translate(0,size*.38)
   }
   c.rotate(.05*r.slip)
   c.transform(1,0,-r.slip*.18,1,0,0)
   c.scale(size/270,size/270)
   const air=r.v*.9
   // Red silk scarf streaming from the driver's right shoulder.
   const flap=sin(t*16)*min(1,r.v/18)*6
   if (r.v>5) shape(c,'#ee233c',`M19 -118 Q48 ${-124+flap} 53 -103 T${73+air} ${-106+flap} L${63+air} ${-94+flap} Q63 -64 41 -94 L23 -102Z`,'#9b162a',3)
   const vehicle=assets.cars[0]
   c.drawImage(vehicle.chassis,-135,-218,270,218)
   const lean=clamp(r.steer*.46+r.slip*.64,-1,1)
   // Steering loads the outer wheel. The driver leans into the corner
   // independently of the suspension and tail, giving readable drift cues.
   for(const side of [-1,1]){
     const x=side*98
     for(let i=0;i<3;i++){
       const y=mod((reduced.matches?0:s*45)+i*21,63)
       rect(c,x-20,-84+y,40,1.7,'#8999bd46')
     }
     if(lean*side>.12){
       oval(c,side*125,-52,10*abs(lean),35,'#0b1325')
       oval(c,side*125,-52,7*abs(lean),24,'#75859b')
       oval(c,side*125,-52,5*abs(lean),18,'#243349')
     }
   }
   c.save()
   c.translate(lean*8,-106+(reduced.matches?0:vertical*1.1))
   c.rotate(lean*.094)
   c.drawImage(vehicle.head,-135,-112,270,218)
   c.restore()
   c.drawImage(vehicle.shell,-135-lean*4,-218,270,218)
   if(!reduced.matches&&t>=rewardTime&&t-rewardTime<.46){
     const u=(t-rewardTime)/.46
     c.globalAlpha=1-u
     for(let j=0;j<13;j++){
       const a=j*TAU/13,span=104+u*100
       const x=cos(a)*span,y=sin(a)*span-99
       polygon(c,rewardGold?'#ffe239':'#8afaff',x-5,y,x,y-13,x+5,y,x,y+13)
     }
     c.globalAlpha=1
   }
   for(const n of [-1,1]) {
     if (zoom) {
       const x=53*n,l=47+sin(t*47+n)*13
       polygon(c,'#19bdffcc',x-11,-34,x-15,0,x,3+l,x+15,0,x+11,-34)
       polygon(c,'#80fcff',x-10,-35,x,l*.79,x+10,-35)
       polygon(c,'#fff',x-7,-34,x,l*.3,x+7,-34)
     }
     if (r.braking) {
       c.drawImage(assets.light,74*n-48,-115,96,96)
       oval(c,74*n,-67,14,6,'#ffde9b')
     }
   }
   c.restore()
   if (!reduced.matches && (zoom || pace>.49)) {
     c.globalAlpha=zoom?.86:pace*.28
     for(let i=0;i<22;i++) {
       const a=TAU*(i/22),factor=.37+mod(t*1.8+i*.3819,.36)
       const x=cos(a)*w,y=sin(a)*h
       polygon(c,'#dbffff88',w*.5+x*factor,h*.5+y*factor,w*.5+x*(factor+.16)-1,h*.5+y*(factor+.16),w*.5+x*(factor+.18)+2,h*.5+y*(factor+.18))
     }
   }
   c.globalAlpha=1
   if(r.bump>.53 || r.shoulder) {
     const left=r.x<0
     const g=gradient(c,left?0:w,0,left?w*.19:w*.81,0,'#ff6c2366','#ff441900')
     rect(c,0,0,w,h,g)
   }
 }
 return {resize,frame,items:assets.items}
}


const css=stickStyles+`
.tkart{--tone:#ffd82f;--tink:#081c38;--glass:#0b2142e6;--skew:skew(-6deg);font-family:Outfit,system-ui,sans-serif;position:relative;max-width:1360px;margin:auto;color:white;line-height:1.15;isolation:isolate;container-type:inline-size}
.tkart :is(button,span,i,b,div){box-sizing:border-box}
.tkart [hidden]{display:none!important}
.tkart button{display:inline-flex;align-items:center;justify-content:center;min-height:0;font:inherit;line-height:1;cursor:pointer;gap:.45em;background:none;padding:0;color:inherit;border:0;touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent}
.tkart button:focus-visible{outline:3px solid #fff;outline-offset:3px}
.tkart button:active,.tkart button.tk-held{filter:brightness(.85);transform:scale(.97)}
.tkart .tk-view{position:relative;user-select:none;border-radius:20px;overflow:hidden;background:#63bdef;height:min(62cqw,calc(100dvh - 211px),790px);min-height:360px;touch-action:none}
.tkart canvas{width:100%;height:100%;display:block}
.tkart .tk-tools{position:absolute;display:flex;gap:8px;top:17px;right:17px;align-items:center}
.tkart .tk-circle{border-radius:50%;width:43px;height:43px;background:var(--glass);box-shadow:0 2px 6px #08214244;border:1px solid #ffffff3d}
.tkart svg{width:1.4em;height:1.4em;display:block;flex-shrink:0}
.tkart .tk-title,.tkart .tk-num,.tkart .tk-clock,.tkart .tk-call,.tkart .tk-name{font-family:Race,Impact,system-ui,sans-serif;font-style:normal;font-weight:400}
.tkart .tk-clock{font-size:clamp(1.05rem,2cqw,1.58rem);background:var(--glass);padding:9px 14px;border-radius:10px;font-variant-numeric:tabular-nums;letter-spacing:.015em}
.tkart .tk-hud{position:absolute;inset:0;pointer-events:none}
.tkart .tk-hud button{pointer-events:auto}
.tkart .tk-pos{display:flex;gap:9px;position:absolute;left:2.1%;top:15px;align-items:center}
.tkart .tk-rank{min-width:92px;background:var(--glass);border-radius:12px;padding:4px 14px 6px 12px;transform:var(--skew);display:flex;align-items:baseline;line-height:.98;box-shadow:0 3px 0 #07192bcc}
.tkart .tk-rank .tk-num{font-size:clamp(2rem,4.7cqw,4rem);color:var(--tone);text-shadow:1px 3px 0 #a65518}
.tkart .tk-rank span{font-size:1.32rem;font-weight:800;opacity:.82}
.tkart .tk-stack{display:grid;gap:5px}
.tkart .tk-stack>div{background:var(--glass);display:flex;align-items:center;gap:6px;border-radius:8px;font-size:clamp(.85rem,1.3cqw,1rem);font-weight:750;padding:5px 12px;transform:var(--skew)}
.tkart .tk-coin{font-size:.77rem;color:#ffe02d;background:#eb910d;border:2px solid #ffe76b;border-radius:50%;padding:0 2px;box-shadow:0 1px 0 #be5200}
.tkart .tk-meter{position:absolute;left:2.4%;bottom:23px;background:var(--glass);padding:5px 18px 10px;transform:var(--skew);border-radius:13px;width:144px}
.tkart .tk-speed{display:flex;align-items:baseline;justify-content:center;gap:6px}
.tkart .tk-speed b{font-size:2.45rem;color:var(--tone);line-height:1}
.tkart .tk-speed small{font-weight:700;font-size:.81rem}
.tkart .tk-cap{background:#ffffff33;border-radius:6px;height:7px;overflow:hidden;margin-top:3px}
.tkart .tk-cap i{display:block;height:100%;width:100%;transform-origin:0 50%;background:#ff6836;border-radius:6px}
.tkart .tk-cap i.tk-charged{background:#38f3ff}
.tkart .tk-boost{position:absolute;right:2.1%;bottom:22px;gap:2px;display:grid;justify-items:center;border:2px solid #fff6;background:var(--glass);width:84px;height:84px;border-radius:100%;color:#acc2d8;padding:11px 6px}
.tkart .tk-boost svg{width:36px;height:36px}
.tkart .tk-boost span{font-size:.79rem;letter-spacing:.03em;font-weight:750;text-transform:uppercase}
.tkart .tk-boost.tk-ready,.tkart .tk-touch button.tk-ready{background:#05b8ea;color:#fff4af;border-color:#fff;box-shadow:0 0 0 4px #0e437e,0 0 25px 6px #00efff;animation:tk-pulse .62s infinite alternate ease-in-out}
.tkart .tk-progress{position:absolute;width:43%;left:28.5%;bottom:23px;border:3px solid #112440;background:#172b45aa;height:11px;border-radius:8px;margin:auto;box-shadow:0 1px 3px #001c3444}
.tkart .tk-progress::after{content:'';position:absolute;right:-6px;top:-7px;width:11px;height:19px;border:1px solid var(--tink);background:repeating-conic-gradient(#10172b 0 25%,#fff 0 50%) 0 0/8px 8px}
.tkart .tk-progress b{display:block;width:100%;transform-origin:0 50%;height:100%;background:#ffdc2f;border-radius:5px}
.tkart .tk-progress i{position:absolute;top:50%;width:13px;height:13px;border-radius:50%;border:2px solid #09152d;transform:translate(-50%,-50%)}
.tkart .tk-progress i:last-child{width:19px;height:19px;border:3px solid white;box-shadow:0 0 0 2px var(--tink);z-index:1}
.tkart .tk-call{position:absolute;top:13%;font-size:clamp(1.6rem,4cqw,3rem);transform:rotate(-3deg);text-align:center;left:0;right:0;color:var(--tone);text-shadow:0 3px #092347,0 4px 8px #081635af;pointer-events:none;-webkit-text-stroke:.05em #082142;paint-order:stroke fill}
.tkart .tk-call.tk-big{font-size:clamp(5rem,12cqw,9.5rem);top:22%;text-shadow:0 7px #092347}
.tkart .tk-slide{position:absolute;bottom:max(8%,35px);text-align:center;left:50%;transform:translateX(-50%);width:135px;font-size:.9rem;font-weight:800;color:#fff;text-shadow:0 1px 3px #03142b}
.tkart .tk-slide .tk-cap{background:#0b2142b8;border:2px solid #fff;height:12px;box-shadow:0 2px 3px #0006}
.tkart .tk-slide b{display:inline-block;background:var(--glass);padding:4px 10px;border-radius:12px;white-space:nowrap}
.tkart .tk-screen{position:absolute;inset:0;display:grid;align-items:center;padding:clamp(13px,3.8cqw,52px);background:linear-gradient(90deg,rgba(8,22,47,.88),rgba(8,22,47,.38) 31%,transparent 53%)}
.tkart .tk-info{width:34%;min-width:240px;text-align:left}
.tkart .tk-label{display:inline-flex;align-items:center;gap:8px;font-size:.8rem;letter-spacing:.085em;text-transform:uppercase;font-weight:800}
.tkart .tk-checker{display:inline-block;width:33px;height:20px;transform:skew(-12deg);background:repeating-conic-gradient(#121a2f 0 25%,white 0 50%) 0 0/10px 10px}
.tkart .tk-title{font-size:clamp(3.35rem,7.3cqw,6.6rem);line-height:.83;letter-spacing:-.045em;margin:10px 0 14px;transform:rotate(-3deg);text-shadow:0 .045em 0 #091e44,0 .085em 0 #091e44}
.tkart .tk-title em{display:block;color:var(--tone);font-style:normal}
.tkart .tk-help{font-size:clamp(.95rem,1.48cqw,1.25rem);max-width:320px;line-height:1.35;margin:20px 0;font-weight:550;text-shadow:0 1px 3px #112346}
.tkart .tk-primary,.tkart .tk-alt{background:var(--tone);color:var(--tink);font-weight:800;min-height:50px;border-radius:14px;padding:0 25px;box-shadow:0 4px #d5820b,0 6px 16px #041e4c4a;font-size:1.06rem}
.tkart .tk-primary:hover{background:#ffe771}
.tkart .tk-alt{color:white;background:#ffffff1a;box-shadow:none;border:1px solid #fff4}
.tkart .tk-hide{display:none!important}
.tkart .tk-center{place-items:center;padding:14px;background:#08214266;backdrop-filter:blur(4px)}
.tkart .tk-center .tk-info{width:min(430px,100%);background:var(--glass);text-align:center;padding:clamp(18px,3cqw,32px);border:1px solid #ffffff42;box-shadow:0 9px 32px #05193942;border-radius:24px}
.tkart .tk-center .tk-title{font-size:clamp(2rem,4cqw,3.3rem);color:var(--tone);margin:14px 0 22px}
.tkart .tk-center .tk-help{margin:12px auto;font-size:1rem}
.tkart .tk-choice{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.tkart .tk-choice button{font-size:.96rem;padding:0 18px}
.tkart .tk-result{display:flex;justify-content:center;gap:10px;align-items:center;border-top:1px solid #fff4;font-size:1rem;padding:10px 0;flex-wrap:wrap;font-weight:700}
.tkart .tk-result b{font-size:1.25rem;color:var(--tone)}
.tkart .tk-wrap{display:flex;justify-content:center;gap:clamp(10px,2.4cqw,34px);align-items:center;flex-wrap:wrap;color:#464856;font-size:.9rem;padding:13px 0;font-weight:550}
.night-game .tkart .tk-wrap{color:#c3d3ec}.night-game .tkart kbd{color:#d6e5fa;background:#172b44;border-color:#385070}
.tkart .tk-wrap>span{display:flex;align-items:center;gap:5px}
.tkart kbd{font:inherit;font-weight:650;font-size:.86rem;border-radius:6px;background:#fff;border:1px solid #d5d9e3;border-bottom-width:3px;display:inline-flex;padding:4px 7px;align-items:center;justify-content:center}
.tkart .tk-touch{display:none}
.stage.is-full .tkart{display:flex;flex-direction:column;height:var(--game-h);width:100%;margin:0;background:#0a1a33;max-width:none;justify-content:center}
.stage.is-full .tkart .tk-view{height:auto;min-height:0;flex:1;border-radius:0}
.stage.is-full .tkart .tk-wrap{display:none}
@keyframes tk-pulse{to{filter:brightness(1.16)}}
@media (any-pointer:coarse),(max-width:780px){
 .tkart .tk-wrap{display:none}
 .tkart .tk-boost{bottom:12px;width:62px;height:62px;padding:6px}
 .tkart .tk-boost svg{width:25px;height:25px}
 .tkart .tk-boost span{font-size:.68rem}
}
@container(max-width:900px){
 .tkart .tk-pos{top:12px;left:13px}
 .tkart .tk-tools{top:12px;right:13px;gap:5px}
 .tkart .tk-boost{bottom:15px;width:68px;height:68px;padding:6px}
 .tkart .tk-meter{bottom:15px;width:113px;padding:7px 10px 10px}
 .tkart .tk-speed b{font-size:1.85rem}
 .tkart .tk-screen:not(.tk-center) .tk-info{min-width:197px}
 .tkart .tk-label{font-size:.76rem}
 .tkart .tk-help{font-size:.92rem;margin:14px 0}
 .tkart .tk-view{border-radius:16px}
}
@container(max-width:610px){
 .tkart .tk-view{height:min(68dvh,570px);min-height:355px}
 .tkart .tk-tools{right:10px;top:10px;gap:4px}
 .tkart .tk-tools .tk-circle{width:35px;height:35px;font-size:.86rem}
 .tkart .tk-clock{padding:7px 8px;font-size:1rem}
 .tkart .tk-pos{gap:4px;top:10px;left:10px}
 .tkart .tk-stack{gap:3px}
 .tkart .tk-stack>div{font-size:.76rem;padding:4px 6px;gap:3px}
 .tkart .tk-rank{padding:6px 8px;min-width:0}
 .tkart .tk-rank span{font-size:1rem}
 .tkart .tk-meter{width:95px;left:14px;bottom:19px;padding:6px 8px 9px}
 .tkart .tk-speed b{font-size:1.5rem}
 .tkart .tk-speed small{font-size:.74rem}
 .tkart .tk-progress{width:39%;left:35%;bottom:22px}
 .tkart .tk-progress i{width:9px;height:9px}
 .tkart .tk-progress i:last-child{width:14px;height:14px;border-width:2px}
 .tkart .tk-boost{width:57px;height:57px;right:10px;bottom:15px;padding:5px}
 .tkart .tk-boost svg{height:23px}
 .tkart .tk-boost span{font-size:.65rem}
 .tkart .tk-screen:not(.tk-center){align-items:start;justify-items:start;background:linear-gradient(#041d42bb,#07204c55 35%,transparent 66%);padding:21px}
 .tkart .tk-screen:not(.tk-center) .tk-info{width:100%}
 .tkart .tk-screen:not(.tk-center) .tk-help{font-size:.94rem;max-width:75%}
 .tkart .tk-screen:not(.tk-center) .tk-title{font-size:clamp(2.4rem,11cqw,4rem);margin:10px 0}
 .tkart .tk-screen:not(.tk-center) .tk-title em{display:inline}
 .tkart .tk-primary,.tkart .tk-alt{min-height:43px;padding:0 14px}
 .tkart .tk-call{top:19%}
 .tkart .tk-touch{gap:5px}
 .tkart .tk-touch button{min-height:53px;font-size:.8rem;border-radius:11px}
 .tkart .tk-slide{bottom:max(10%,36px);width:95px}
}
@media(max-height:520px) and (orientation:landscape){
 .tkart .tk-view{height:calc(100dvh - 78px);min-height:257px}
 .tkart .tk-screen:not(.tk-center){padding:21px}
 .tkart .tk-screen:not(.tk-center) .tk-title{font-size:2.46rem}
 .tkart .tk-center .tk-info{padding:11px 16px}
 .tkart .tk-center .tk-title{font-size:2rem;margin:7px 0 10px}
 .tkart .tk-center button{min-height:38px}
 .tkart .tk-center .tk-result{padding:5px 0}
 .tkart .tk-center .tk-help{font-size:.87rem;margin:7px auto}
}
@media(prefers-reduced-motion:reduce){
 .tkart *{animation:none!important}
}
.tkart .tk-screen:not(.tk-center){padding:max(16px,3cqw);background:linear-gradient(90deg,#06162deb,#06142baf 25%,#06142b00 52%)}
.tkart .tk-screen:not(.tk-center) .tk-info{width:37%;min-width:290px;max-width:435px}
.tkart .tk-screen:not(.tk-center) .tk-title{font-size:clamp(2.85rem,min(6cqw,10vh),5.2rem);line-height:.9;white-space:nowrap;margin:11px 0 25px}
.tkart .tk-screen:not(.tk-center) .tk-title em{display:block}
.tkart .tk-level{display:flex;width:min(100%,328px);padding:4px;gap:4px;background:#061931db;border:1px solid #ecf7ff47;border-radius:16px}
.tkart .tk-level button{flex:1;display:grid;place-items:center;font-size:.95rem;font-weight:750;line-height:1.04;border-radius:11px;gap:5px;padding:10px 6px}
.tkart .tk-level button:hover{background:#ffffff1a}
.tkart .tk-level button[aria-pressed=true]{color:var(--tink);background:#fffaf0;box-shadow:0 2px 6px #03142f77}
.tkart .tk-level small{font-weight:600;font-size:.8rem;opacity:.82}
.tkart .tk-screen:not(.tk-center) .tk-help{font-size:1rem;margin:10px 0 16px;min-height:2.65em;line-height:1.3}
.tkart .tk-start{display:flex;align-items:center;gap:10px}
.tkart .tk-start button{min-height:47px;font-size:1.01rem;padding:0 19px}
.tkart .tk-start .tk-alt{background:#091e42cc;box-shadow:0 3px 0 #031531}
.tkart .tk-note{font-size:.875rem;display:block;font-weight:600;margin:0 auto 15px;color:#cddced}
.tkart .tk-note.tk-duel{display:inline-block;background:var(--glass);padding:10px 15px;border-radius:9px;color:white}
.tkart .tk-stash{display:grid;gap:5px;margin:12px auto 16px}
.tkart .tk-stash>div{display:grid;grid-template-columns:42px minmax(0,1fr);gap:10px;align-items:center;text-align:left}
.tkart .tk-stash img{width:42px;height:42px}
.tkart .tk-stash span{font-size:.89rem;line-height:1.18}
.tkart .tk-stash strong{color:var(--tone);font-weight:800;display:block;font-size:.95rem}
.tkart .tk-screen.tk-center{overflow:auto;align-items:safe center;touch-action:pan-y;overscroll-behavior:contain}
.tkart .tk-view:has(.tk-center:not([hidden])){touch-action:pan-y}
.tkart .tk-screen.tk-center .tk-info.tk-book{padding:18px 22px}
.tkart .tk-book .tk-note{margin-top:7px;margin-bottom:8px}
.tkart .tk-pockets{display:flex;align-items:flex-end;position:absolute;right:2%;bottom:17px;gap:9px;font-size:.78rem}
.tkart .tk-pockets .tk-boost,.tkart .tk-reserve{position:relative;display:grid;justify-items:center;align-content:center;bottom:auto;right:auto;gap:0;min-width:74px;width:auto;height:auto;min-height:69px;line-height:1;border-radius:15px;padding:6px 10px 8px;pointer-events:auto;background:var(--glass);border:1px solid #e6effc77;color:white}
.tkart .tk-pockets .tk-ready{border:2px solid #ffdc41;background:#0b2142f0;box-shadow:0 2px 9px #111c4180;animation:none}
.tkart .tk-pockets .tk-boost span{font-size:.78rem;line-height:1;text-transform:none;letter-spacing:0;font-weight:700}
.tkart .tk-boost img{width:46px;height:46px}
.tkart .tk-pockets .tk-boost small{font-size:.74rem;line-height:1;color:var(--tone);margin-top:4px;font-weight:800}
.tkart .tk-reserve img{width:35px;height:35px}
.tkart .tk-reserve{min-height:58px;min-width:49px;gap:4px;color:#fff;font-weight:650;font-size:.77rem}
.tkart .tk-ttl{font-weight:750;background:var(--glass);padding:6px 12px;border-radius:9px;margin:8px 0;color:#91ffdf;font-size:.86rem}
.tkart .tk-status{position:absolute;left:2.1%;top:92px}
.tkart .tk-touch button[data-key=use] img{width:41px;height:41px;pointer-events:none}
.tkart .tk-touch button.tk-ready[data-key=use]{background:var(--glass);border:2px solid #ffb82b}
.tkart .tk-media{display:grid;place-items:center}
@container(max-width:900px){
 .tkart .tk-status{top:72px}
 .tkart .tk-screen:not(.tk-center) .tk-info{min-width:253px}
 .tkart .tk-level button{font-size:.87rem;padding:8px 3px}
 .tkart .tk-screen:not(.tk-center) .tk-help{font-size:.875rem;margin:7px 0 10px}
 .tkart .tk-start button{padding:0 13px;min-height:42px}
 .tkart .tk-screen:not(.tk-center) .tk-title{margin:8px 0 19px}
 .tkart .tk-center .tk-info.tk-book{padding:12px 16px}
 .tkart .tk-pockets {gap:5px;bottom:15px}
 .tkart .tk-pockets .tk-boost{min-width:64px;min-height:54px;padding:5px}
 .tkart .tk-boost img{width:35px;height:35px}
}
@container(max-width:610px){
 .tkart .tk-screen:not(.tk-center){background:linear-gradient(#041d42e0,#07204ca6 32%,transparent 67%);padding:16px}
 .tkart .tk-screen:not(.tk-center) .tk-info{width:100%;min-width:0}
 .tkart .tk-screen:not(.tk-center) .tk-help{max-width:95%;min-height:2.45em}
 .tkart .tk-screen:not(.tk-center) .tk-title{font-size:clamp(1.95rem,10cqw,3rem);margin:7px 0 17px}
 .tkart .tk-screen:not(.tk-center) .tk-title em{display:inline}
 .tkart .tk-level button{gap:4px}
 .tkart .tk-screen.tk-center .tk-info.tk-book{padding:15px}
 .tkart .tk-status{top:58px;left:8px}
 .tkart .tk-ttl{font-size:.77rem;margin-top:3px}
 .tkart .tk-pockets{right:11px;flex-direction:column-reverse;align-items:center;bottom:12px}
 .tkart .tk-pockets .tk-boost span{font-size:.74rem}
 .tkart .tk-pockets .tk-reserve{min-height:0;display:flex;gap:3px;font-size:.72rem;padding:2px 6px;border-radius:9px}
 .tkart .tk-reserve img{width:28px;height:28px}
 .tkart .tk-stash{gap:7px}
 .tkart .tk-progress{width:35%}
 .tkart .tk-call:not(.tk-big){font-size:clamp(1.23rem,5.1cqw,1.58rem);top:22%}
 .tkart .tk-pockets .tk-boost small{display:none}
 .tkart .tk-start{gap:7px}
}
@media(max-height:510px) and (orientation:landscape){
 .tkart .tk-screen:not(.tk-center) .tk-title{font-size:2rem;margin:5px 0 12px}
 .tkart .tk-screen:not(.tk-center){padding:12px 18px}
 .tkart .tk-screen:not(.tk-center) .tk-title em{display:inline}
 .tkart .tk-level button{font-size:.84rem;padding:6px 4px;gap:2px}
 .tkart .tk-stash{grid-template-columns:1fr 1fr}
 .tkart .tk-stash>div{grid-template-columns:32px 1fr}
 .tkart .tk-stash img{width:32px;height:32px}
 .tkart .tk-center .tk-info.tk-book{width:min(97%,628px)}
 .tkart .tk-start button,.tkart .tk-level button{min-height:44px}
 .tkart .tk-center .tk-stash{margin:5px 0}
 .tkart .tk-center .tk-stash span,.tkart .tk-center .tk-note{font-size:clamp(12px,.83rem,14px)}
 .tkart .tk-center .tk-stash strong{font-size:14px}
 .tkart .tk-screen.tk-center{padding:5px}
 .tkart .tk-screen.tk-center .tk-info.tk-book{padding:8px 14px}
 .tkart .tk-book .tk-label{display:none}
 .tkart .tk-touch button{min-height:46px}
 .tkart .tk-touch button[data-key=use] img{width:36px;height:36px}
 .tkart .tk-call:not(.tk-big){font-size:clamp(16px,3cqw,22px);top:9%}
 .tkart .tk-call.tk-big{font-size:min(17dvh,75px)}
 .tkart .tk-meter,.tkart .tk-pockets{bottom:8px}
 .tkart .tk-progress{bottom:15px}
 .tkart .tk-pos,.tkart .tk-tools{top:7px}
}
.stage.is-full .tkart .tk-touch{flex:none}
.tkart .tk-tools .tk-circle{min-width:44px;min-height:44px}
.tkart .tk-touch{touch-action:none;user-select:none;-webkit-touch-callout:none}
@media(any-pointer:coarse){
 .tkart .tk-pockets .tk-reserve{min-height:44px}
 .tkart .tk-touch button[data-key=drift]{font-size:clamp(12px,3.35cqw,15px)}
}
@media(max-height:360px) and (orientation:landscape){
 .tkart .tk-screen:not(.tk-center) .tk-info{width:70%;max-width:415px}
 .tkart .tk-screen:not(.tk-center) .tk-title{font-size:29px}
 .tkart .tk-screen:not(.tk-center) .tk-help{font-size:14px}
 .tkart .tk-screen:not(.tk-center){background:linear-gradient(90deg,#082142fc,#0821429e 55%,transparent)}
}
.tkart .tk-rank,.tkart .tk-meter,.tkart .tk-stack>div,.tkart .tk-clock,.tkart .tk-level,.tkart .tk-level button,.tkart .tk-start button{border-radius:6px}
.tkart .tk-meter,.tkart .tk-rank{background:linear-gradient(112deg,#06162cf7,#143058f0);box-shadow:inset 3px 0 #ffce35,0 6px 16px #0b1d3233}
.tkart .tk-level button[aria-pressed=true]{background:linear-gradient(120deg,#ffec88,#ffce32);box-shadow:inset 0 -3px #f69717}
.tkart .tk-primary{background:linear-gradient(105deg,#ffdc55,#ffac16);box-shadow:0 3px #b9500a,0 6px 18px #30100040}
.tkart .tk-label{color:#fff3bd;letter-spacing:.11em}
.tkart .tk-screen:not(.tk-center) .tk-help{color:#fffcf2;text-shadow:0 2px 6px #041226}

/* The HUD measures its own available height, including native fullscreen. */
.tkart .tk-hud{container-type:size}
.tkart canvas.tk-map{
 position:absolute;right:17px;top:72px;width:clamp(112px,min(18cqw,42cqh),230px);height:auto;aspect-ratio:1.55;
 background:linear-gradient(147deg,#06162cec,#102648ce);border-radius:15px;
 box-shadow:inset 0 0 0 1px #daecff52,0 5px 16px #01143635
}
.tkart .tk-threat{position:absolute;top:5%;left:50%;transform:translateX(-50%);overflow:hidden;
 white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:10px;padding:8px 17px 11px 11px;
 border:1px solid #ffbdac;border-radius:13px;
 background:linear-gradient(120deg,#a5143b,#440e2dfa 65%);color:white;box-shadow:0 4px 14px #23032355}
.tkart .tk-threat img{width:39px;height:39px;filter:drop-shadow(0 3px 4px #38022277)}
.tkart .tk-threat div{display:grid;line-height:1.14;gap:2px}
.tkart .tk-threat span{font-size:clamp(13px,1.3cqw,17px);font-weight:550}
.tkart .tk-threat b{font-size:clamp(16px,1.6cqw,23px);font-weight:800}
.tkart .tk-threat i{height:5px;width:100%;position:absolute;bottom:0;left:0;transform-origin:left center;background:#ffb331}
.tkart .tk-threat.tk-safe{border-color:#affff5;background:linear-gradient(120deg,#03485c,#042038f7 65%)}
.tkart .tk-threat.tk-safe i{background:#45ffde}
.tkart .tk-threat.tk-safe b{color:#67ffeb}
.tkart .tk-pilot-key{display:flex;gap:5px 11px;margin:12px auto;justify-content:center;flex-wrap:wrap;font-size:.81rem;line-height:1.3}
.tkart .tk-pilot-key span{display:inline-flex;align-items:center;gap:4px}
.tkart .tk-pilot-key i{width:10px;height:10px;border-radius:50%}
.tkart .tk-pilot-key span:first-child i{border-radius:0;clip-path:polygon(0 0,100% 50%,0 100%,23% 50%)}
.tkart .tk-center .tk-info .tk-rule{margin:8px auto 15px;line-height:1.28;color:#f1f8ff;text-wrap:pretty;font-size:.93rem}
@container(max-width:900px){
 .tkart canvas.tk-map{right:12px;top:64px}
 .tkart .tk-threat{top:10px;padding:6px 13px 10px 8px;gap:6px}
 .tkart .tk-threat img{width:30px;height:30px}
}
@container(max-width:610px){
 .tkart canvas.tk-map{right:9px;top:61px;width:clamp(100px,30cqw,148px);border-radius:10px}
 .tkart .tk-threat{top:64px;left:5%;transform:none}
 .tkart .tk-threat div{min-width:100px}
 .tkart .tk-hud:has(.tk-threat:not([hidden])) .tk-status{display:none}
 .tkart .tk-call,.tkart .tk-call:not(.tk-big){width:64%;top:26%;font-size:clamp(17px,5.1cqw,24px)}
 .tkart .tk-call.tk-big{font-size:clamp(46px,12cqw,69px);top:22%;left:4%}
 .tkart .tk-hud .tk-status{top:60px}
}
@container(max-height:350px){
 .tkart canvas.tk-map{top:57px;right:11px;width:clamp(97px,39cqh,141px)}
 .tkart .tk-hud .tk-status{top:60px}
 .tkart .tk-hud .tk-threat{left:50%;top:6px;transform:translateX(-50%);padding:4px 10px 8px 6px}
 .tkart .tk-hud .tk-threat img{width:25px;height:25px}
 .tkart .tk-hud .tk-threat b{font-size:15px}
 .tkart .tk-hud .tk-threat span{font-size:12px}
 .tkart .tk-hud .tk-call{width:55%;left:22%;top:10%}
 .tkart .tk-hud .tk-call.tk-big{top:24%;font-size:44px}
}
@container(min-width:455px) and (max-width:610px) and (max-height:270px){
 /* Keep the spare item clear of the map on short landscape screens. */
 .tkart .tk-hud .tk-pockets{flex-direction:row;align-items:flex-end}
 .tkart .tk-pockets .tk-reserve{display:grid;min-width:44px;padding:3px}
}
@container(max-width:500px) and (max-height:350px){
 .tkart .tk-hud .tk-threat{left:10px;top:59px;transform:none}
 .tkart .tk-hud .tk-call{top:29%;font-size:16px;left:3%;width:61%}
 .tkart .tk-hud .tk-call.tk-big{font-size:36px}
}
@media(max-height:510px) and (orientation:landscape){
 .tkart .tk-center .tk-info:has(.tk-pilot-key){width:min(96%,540px);padding:9px 14px}
 .tkart .tk-center .tk-info .tk-rule{font-size:.83rem;margin:5px 0 9px}
 .tkart .tk-center .tk-pilot-key{margin:4px 0}
 .tkart .tk-center .tk-info:has(.tk-pilot-key) .tk-title{font-size:1.65rem;margin:6px}
}
@container(min-width:745px){.tkart .tk-screen:not(.tk-center){background:linear-gradient(102deg,#061221fa,#0a1e35d9 26%,#0a1e35aa 39%,#0a1e3500 58%)}}
/* Keep both hands off the race view. Size the controls to the stage rather
   than the device model, including split-screen and short landscape views. */
.tkart.tk-mobile .tk-wrap{display:none}
.tkart.tk-mobile:has(.tk-hud:not([hidden])) .tk-touch{
 --stick-accent:#ffcf32;--stick-size:clamp(92px,min(16cqw,17dvh),134px);
 display:flex;align-items:center;justify-content:space-between;gap:6px;
 padding:8px clamp(8px,4cqw,55px) max(10px,env(safe-area-inset-bottom,0px));
 background:linear-gradient(105deg,#193557,#0b203b 30%,#061328 75%,#142f50);
 border-top:1px solid #6f96be75
}
.stage:not(.is-full) .tk-mobile .tk-touch{margin-top:5px;border-radius:16px}
.tkart .tk-pedals{display:flex;align-items:center;gap:clamp(6px,1.35cqw,16px)}
.tkart .tk-pedals button{
 height:clamp(56px,calc(var(--stick-size)*.6),79px);min-height:44px;
 width:clamp(58px,10cqw,90px);border:1px solid #ffffff47;border-radius:18px;
 display:flex;flex-direction:column;justify-content:center;gap:3px;
 font-size:clamp(12px,2.4cqw,16px);font-weight:770;
 box-shadow:inset 0 2px 0 #ffffff66,inset 0 -4px 0 #0002,0 4px 0 #041226;
 touch-action:none;transition:transform 55ms
}
.tkart .tk-pedals button svg{height:1.55em;width:1.55em}
.tkart .tk-pedals [data-key=brake]{background:linear-gradient(#fff,#bcd0df);color:#182b45}
.tkart .tk-pedals [data-key=drift]{width:clamp(75px,13cqw,118px);background:linear-gradient(#ff9756,#ff5e3b);color:#26132a}
.tkart .tk-pedals [data-key=use]{
 width:clamp(56px,calc(var(--stick-size)*.67),90px);height:clamp(56px,calc(var(--stick-size)*.67),90px);
 border-radius:50%;border:2px solid #546c92;color:#93afd3;background:#132b4e;animation:none
}
.tkart .tk-pedals button.tk-ready[data-key=use]{
 background:radial-gradient(#294774,#081b35);border:3px solid #ffd044;box-shadow:0 0 0 3px #714311,0 0 13px #ffce3b55
}
.tkart .tk-pedals button[data-key=use] img{width:80%;height:80%}
.tkart .tk-pedals button.tk-held{transform:translateY(3px);box-shadow:inset 0 0 0 3px #fff9;filter:brightness(1.13)}
@container(max-width:410px){
 .tkart.tk-mobile:has(.tk-hud:not([hidden])) .tk-touch{padding-inline:2.6cqw;--stick-size:clamp(76px,26cqw,100px)}
 .tkart .tk-pedals{gap:1.7cqw}
 .tkart .tk-pedals button{border-radius:13px;width:16cqw;font-size:clamp(11px,3.55cqw,14px)}
 .tkart .tk-pedals button[data-key=drift]{width:23cqw;font-size:clamp(11px,3.55cqw,14px)}
 .tkart .tk-pedals [data-key=use]{width:17cqw;height:17cqw}
}
@media(max-height:520px) and (orientation:landscape){
 .tkart.tk-mobile:has(.tk-hud:not([hidden])) .tk-touch{
   --stick-size:clamp(64px,19dvh,92px);padding-block:4px max(6px,env(safe-area-inset-bottom,0px))
 }
 .stage:not(.is-full) .tk-mobile:has(.tk-hud:not([hidden])) .tk-view{height:calc(100dvh - clamp(64px,19dvh,92px) - 22px);min-height:190px}
}

`
const icons={
 pause:'<rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/>',
 full:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',
 bolt:'<path d="M14 1 4 14h7L9 23l11-14h-7z"/>',
 play:'<path d="M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z"/>',
 brake:'<path d="M5 5Q0 12 5 19M19 5Q24 12 19 19M12 9V12M12 15v.1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="12" r="7" stroke-width="2" stroke="currentColor" fill="none"/>',
 drift:'<path d="M4 21c-3-7 15-6 10-13M11 22c-2-5 13-6 9-14M10 6l4-4 7 3" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
}
const icon=k=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${icons[k]}</svg>`
function elapsed(t) {
 const cs=floor(t*100)
 return floor(cs/6000)+':'+String(floor(cs/100)%60).padStart(2,'0')+'.'+String(cs%100).padStart(2,'0')
}


export function mount(root,api) {
 const en=api.lang==='en'
 const t=(fr,us)=>en?us:fr
 const view=document.createElement('section')
 view.className='tkart'
 const driftLabel=t('Dérapage','Drift'), brakeLabel=t('Frein','Brake')
 const active=t('Espace','Space'), restart=t('Recommencer','Restart')
 const touch=matchMedia('(any-pointer:coarse),(max-width:780px)')
 const usesTouch=()=>touch.matches||navigator.maxTouchPoints>0
 view.classList.toggle('tk-mobile',usesTouch())
 const lapLabel=t('Tour','Lap')
 const pauseLabel=t('Pause','Pause')
 const inventory=t('Bonus','Items')
 const names=[t('Balade','Cruise'),'Sport','Expert']
 const descriptions=[
   t('Direction assistée. Une rafale à esquiver si tu joues la tête.','Steering assist. Dodge one gust if you race up front.'),
   t('Les rivaux attaquent. Sors de la bande rouge ou active le bouclier.','Rivals attack. Steer out of the red stripe or use a shield.'),
   t('Rivaux très rapides. Une seconde pour esquiver les rafales.','Fast rivals. Just one second to dodge each gust.')
 ]
 const itemLabels={
   nitro:['Turbo',t('Accélère pendant 2,35 s.','Boost for 2.35 seconds.')],
   shield:[t('Bouclier','Shield'),t('Bloque les rafales, l’huile et les chocs pendant 5,5 s.','Block gusts, oil and collisions for 5.5 seconds.')],
   gust:[t('Tornade','Tornado'),t('Vise le rival devant toi ou ton poursuivant si tu mènes. Interrompt aussi une attaque en cours.','Spin the rival ahead, or the one behind if you lead. Also interrupts a rival’s attack.')],
   slick:[t('Huile','Oil'),t('Laisse une flaque glissante derrière toi.','Drop a slippery puddle behind you.')],
   comet:[t('Comète','Comet'),t('Dès la 4ᵉ place, rattrape le groupe sous protection et attire les pièces.','In fourth or lower, speed up with protection and attract coins.')]
 }
 const scoreFactor=i=>'×'+String(levels[i].bonus).replace('.',en?'.':',')
 view.innerHTML=`<style>${css}</style>
 <div class="tk-view">
   <canvas role="img" aria-label="${t('Turbo Kart · course sur la Riviera','Turbo Kart · Riviera race')}"></canvas>
   <div class="tk-hud" hidden>
     <div class="tk-pos"><div class="tk-rank"><b class="tk-num">6</b><span>/6</span></div>
       <div class="tk-stack"><div>${lapLabel} <b class="tk-lap">1/3</b></div><div><i class="tk-coin">★</i><b class="tk-gold">0</b></div></div>
     </div>
     <div class="tk-tools"><div class="tk-clock">0:00.00</div>
       <button class="tk-circle" type="button" data-action="pause" aria-label="${pauseLabel}">${icon('pause')}</button>
     </div>
     <canvas class="tk-map" role="img" aria-label="${t('Mini-carte · flèche jaune pour toi, points de couleur pour les rivaux','Minimap · yellow arrow for you, colored dots for rivals')}"></canvas>
     <div class="tk-threat" role="status" hidden><div><span></span><b></b></div><i></i></div>
     <div class="tk-meter">
       <div class="tk-speed"><b class="tk-num">0</b><small>km/h</small></div>
       <div class="tk-cap"><i></i></div>
     </div>
     <div class="tk-progress"><b></b>${[1,2,3,4,5,0].map(i=>`<i style="background:${colors[i][0]}"></i>`).join('')}</div>
     <div class="tk-pockets">
       <button class="tk-reserve" data-action="swap" type="button" hidden></button>
       <button class="tk-boost" data-action="boost" type="button" aria-label="${inventory}"></button>
     </div>
     <div class="tk-status"><div class="tk-ttl" hidden></div></div>
     <div class="tk-slide" hidden><b></b><div class="tk-cap"><i></i></div></div>
     <div class="tk-call" role="status" aria-live="polite"></div>
   </div>
   <div class="tk-screen"></div>
 </div>
 <div class="tk-wrap">
   <span><kbd>←</kbd><kbd>→</kbd> ${t('Piloter','Steer')}</span>
   <span><kbd>↓</kbd> ${brakeLabel}</span><span><kbd>${t('Maj','Shift')}</kbd> ${driftLabel}</span>
   <span><kbd>${active}</kbd> ${inventory}</span><span><kbd>E</kbd> ${t('Échanger','Swap')}</span><span><kbd>P</kbd> ${pauseLabel}</span>
 </div>
 <div class="tk-touch">
 <div class="tk-stick"></div>
 <div class="tk-pedals">${[
   ['brake',brakeLabel,icon('brake')+brakeLabel],['drift',driftLabel,icon('drift')+driftLabel],['use',inventory,icon('bolt')]
 ].map(([k,label,content])=>`<button type="button" aria-label="${label}" data-key="${k}">${content}</button>`).join('')}</div></div>`
 root.replaceChildren(view)
 const $=sel=>view.querySelector(sel)
 const hud=$('.tk-hud'), menu=$('.tk-screen'), canvas=$('canvas')
 const rank=$('.tk-rank b'),clock=$('.tk-clock'),lap=$('.tk-lap'),coins=$('.tk-gold')
 const speed=$('.tk-speed b'),bar=$('.tk-meter i'),call=$('.tk-call')
 const slider=$('.tk-slide'),charge=$('.tk-slide i'),hint=$('.tk-slide b')
 const progress=$('.tk-progress b'),dots=[...view.querySelectorAll('.tk-progress i')]
 const boost=$('.tk-boost'),pocket=$('[data-key=use]')
 const graphics=renderer(canvas)
 const map=circuitMap($('.tk-map'),LAP,bends,bend,colors)
 const threat=$('.tk-threat'),attacker=$('.tk-threat span'),cue=$('.tk-threat b'),fuse=$('.tk-threat i')
 const seed=api.seed>>>0
 const preferred=api.load?.()?.difficulty
 let difficulty=!seed && [0,1,2].includes(preferred)?preferred:1
 let r=newRace(seed,difficulty)
 let guide=false,slotKey='',lastHUD=-1
 const reserve=$('.tk-reserve'),ttl=$('.tk-ttl')
 const itemIcon={}
 for(const name in itemLabels)itemIcon[name]=`<img draggable="false" alt="" src="${graphics.items[name].toDataURL()}">`
 threat.insertAdjacentHTML('afterbegin',itemIcon.gust)
 let side=0,interrupted=false
 let mode='ready',beforePause='race',countdown=0,time=0,left=0,message='',messageUntil=0,stamp=0,raf=0
 let sound=null,engine=null,volume=null,stopped=false,dirty=true
 const key={},pointers=new Map()
 const stick=connectStick($('.tk-stick'),{
   secondary:[$('[data-action=pause]'),$('.tk-reserve'),$('.tk-boost')],
   axis:'x',label:t('Joystick de direction','Steering joystick'),
   enabled:()=>mode==='race'||mode==='count',
   onMove:x=>{key.steer=x}
 })
 const keys={
   ArrowLeft:'left',KeyQ:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowDown:'brake',KeyS:'brake',
   ShiftLeft:'drift',ShiftRight:'drift',KeyX:'drift',Space:'use'
 }
 function initSound() {
   if (api.muted?.()) return
   try {
     if (!sound) {
       sound = new AudioContext()
       engine=sound.createOscillator()
       volume=sound.createGain()
       engine.type='triangle'
       volume.gain.value=0
       engine.connect(volume).connect(sound.destination)
       engine.start()
     }
     if (sound.state==='suspended') sound.resume().catch(()=>{})
   } catch {}
 }
 function audio() {
   if (!volume) return
   const target=mode==='race' && !api.muted?.() ? .025+r.v*.00038 : 0
   volume.gain.setTargetAtTime(target,sound.currentTime,.065)
   engine.frequency.setTargetAtTime(54+r.v*1.41+mod(r.v*.078,1)*18+sin(time*36)*1.5,sound.currentTime,.07)
 }
 function say(str,seconds=1.05) {
   message=str
   messageUntil=r.clock+seconds
 }
 const set=(el,text)=>{if(el.textContent!==String(text)) el.textContent=text}
 function swap() {
   if(mode!=='race' || !r.reserve)return
   const tmp=r.bonus
   r.bonus=r.reserve
   r.reserve=tmp
   api.sound('tap')
   say(itemLabels[r.bonus][0],.65)
   paintInventory()
 }
 function paintInventory(){
   const stamp=r.bonus+'/'+r.reserve+'/'+Number(usesTouch())
   if(stamp===slotKey)return
   slotKey=stamp
   const item=r.bonus
   const name=item?itemLabels[item][0]:inventory
   boost.classList.toggle('tk-ready',!!item)
   pocket.classList.toggle('tk-ready',!!item)
   boost.setAttribute('aria-disabled',String(!item))
   boost.setAttribute('aria-label',name)
   pocket.setAttribute('aria-label',name)
   boost.title=item?itemLabels[item][1]:inventory
   boost.innerHTML=`${item?itemIcon[item]:icon('bolt')}<span>${name}</span>${usesTouch()?'':`<small>${active}</small>`}`
   pocket.innerHTML=item?itemIcon[item]:icon('bolt')
   reserve.hidden=!r.reserve
   if(r.reserve) {
     reserve.title=t('Échanger avec ','Swap with ')+itemLabels[r.reserve][0]
     reserve.setAttribute('aria-label',reserve.title)
     reserve.innerHTML=`${itemIcon[r.reserve]}<span>${usesTouch()?'⇄':'E · ⇄'}</span>`
   }
 }
 function paintUI() {
   map.paint(r)
   const warning=r.warning
   threat.hidden=!warning
   call.hidden=!!warning
   if(warning){
     const outside=abs(r.x-warning.x)>=warning.width
     const protectedNow=r.shield>0
     threat.classList.toggle('tk-safe',outside||protectedNow)
     set(attacker,warning.source.name+t(' attaque',' attacks'))
     set(cue,protectedNow?t('Bouclier actif','Shielded'):outside?t('Hors de portée','In the clear'):
       side>0?t('À droite ! →','Right! →'):t('← À gauche !','← Left!'))
     fuse.style.transform=`scaleX(${max(0,1-warning.age/warning.duration)})`
   }
   set(rank,r.rank)
   set(clock,elapsed(r.clock))
   set(lap,(min(2,r.lap)+1)+'/3')
   set(coins,r.coins)
   set(speed,round(r.v*3.6))
   bar.style.transform=`scaleX(${min(1,r.v/r.level.peak)})`
   bar.classList.toggle('tk-charged',r.boost>0)
   paintInventory()
   if(abs(r.clock-lastHUD)>.065){
     progress.style.transform=`scaleX(${r.s/LENGTH})`
     for (let i=0;i<6;i++) dots[i].style.left=clamp((i===5?r.s:r.cars[i].s)/LENGTH*100,0,100)+'%'
     const effect=r.comet?'comet':r.shield?'shield':r.boost?'nitro':null
     ttl.hidden=!effect
     if(effect)set(ttl,itemLabels[effect][0]+' · '+(r.comet||r.shield||r.boost).toFixed(1)+' s')
     lastHUD=r.clock
   }
   slider.hidden=!r.drift
   if (r.drift) {
     set(hint,r.charge>=1?t('Relâche !','Release!'):driftLabel)
     charge.style.transform=`scaleX(${r.charge})`
     charge.classList.toggle('tk-charged',r.charge>=1)
   }
   const big=mode==='count' || r.clock<.60
   call.classList.toggle('tk-big',big)
   set(call, mode==='count'?Math.ceil(countdown/.82) :
      r.clock<.60?t('Partez !','Go!'):r.clock<messageUntil?message:
      r.shoulder?t('Hors piste','Off track'):
      abs(bend(r.s+25))>.22 && !r.drift && !r.drifts ? t('Dérape en virage','Drift on turns'):'')
 }
 function screen() {
   const idle=mode==='ready',paused=mode==='pause',done=mode==='done'
   menu.hidden=!(idle||paused||done)
   hud.hidden=!menu.hidden
   menu.classList.toggle('tk-center',!idle)
   if (menu.hidden) { menu.innerHTML='';map.resize();paintUI();return }
   const primary=(action,str)=>`<button type="button" data-action="${action}" class="tk-primary">${icon('play')}${str}</button>`
   const title=(label,heading,body)=>`<div class="tk-info"><div class="tk-label"><i class="tk-checker"></i>${label}</div><h2 class="tk-title">${heading}</h2>${body}</div>`
   if(guide) {
     menu.classList.add('tk-center')
     menu.innerHTML=`<div class="tk-info tk-book"><div class="tk-label"><i class="tk-checker"></i>${inventory}</div>
       <div class="tk-stash">${Object.keys(itemLabels).map(item=>`<div>${itemIcon[item]}<span><strong>${itemLabels[item][0]}</strong>${itemLabels[item][1]}</span></div>`).join('')}</div>
       <p class="tk-note">${usesTouch()?t('Incline le joystick pour doser tes virages. Touche le petit bonus pour échanger les deux.','Tilt the joystick to steer. Tap the smaller item to swap them.'):t('Espace active le premier bonus. E échange les deux.','Space activates the first item. E swaps the two.')}</p>
       <button class="tk-alt" data-action="guide">${t('Retour','Back')}</button></div>`
     return
   }
   if (idle) {
     const selector=seed?`<span class="tk-note tk-duel">${t('Défi · Sport · Même tirage','Challenge · Sport · Same draw')}</span>`:
       `<div class="tk-level" role="group" aria-label="${t('Difficulté','Difficulty')}">${names.map((name,i)=>`<button data-action="level" data-level="${i}" aria-pressed="${difficulty===i}">${name}<small>${scoreFactor(i)}</small></button>`).join('')}</div>`
     menu.innerHTML=title(t('3 tours · 6 pilotes','3 laps · 6 racers'),`Grand Prix <em>Riviera</em>`,
       `${selector}<p class="tk-help" aria-live="polite">${descriptions[difficulty]}</p><div class="tk-start">${primary('start',t('Départ','Start race'))}<button type="button" class="tk-alt" data-action="guide">${inventory}</button></div>`)
   } else if (paused) {
     menu.innerHTML=title('Riviera · '+names[r.difficulty],pauseLabel,
       `<p class="tk-help">${lapLabel} ${r.lap+1}/3 · ${elapsed(r.clock)}</p>
         <div class="tk-pilot-key">${[t('Toi','You'),...rivals].map((n,i)=>`<span><i style="background:${colors[i][0]}"></i>${n}</span>`).join('')}</div>
         <p class="tk-rule">${t('Le rival qui attaque est cerclé de rouge sur la carte. Quitte la bande rouge, active un bouclier ou riposte avec une tornade.','A red ring marks the attacker on your map. Leave the red stripe, use a shield or counter with a tornado.')}</p>
         <div class="tk-choice">${primary('resume',t('Reprendre','Resume'))}<button type="button" data-action="guide" class="tk-alt">${inventory}</button><button type="button" data-action="menu" class="tk-alt">${restart}</button></div>`)
   } else {
     const place=en ? ['1st','2nd','3rd','4th','5th','6th'][r.rank-1] : r.rank===1?'1re':r.rank+'e'
     menu.innerHTML=title(place+' place · '+elapsed(r.clock),r.score.toLocaleString(en?'en-US':'fr-FR')+' pts',
       `<div class="tk-result"><span>${t('Pièces','Coins')} <b>${r.coins}</b></span><span>${t('Dérapages','Drifts')} <b>${r.drifts}</b></span></div>
         <div class="tk-result"><span>${t('Meilleur tour','Best lap')}</span> <b>${elapsed(min(...r.lapTimes))}</b></div>
         <span class="tk-note">${names[r.difficulty]} · ${scoreFactor(r.difficulty)} · ${r.hits} ${t('impacts','hits')}${r.attacks?` · ${t('Rafales évitées','Gusts avoided')} ${r.guards+r.evades}/${r.attacks}`:''}</span>
         <div class="tk-choice">${primary('start',t('Rejouer','Race again'))}${seed?'':`<button type="button" data-action="menu" class="tk-alt">${t('Difficulté','Difficulty')}</button>`}</div>`)
   }
 }
 function events(name,detail) {
   switch (name) {
     case 'threat':{
       // Commit to one direction, preferring clear space away from the kerb.
       const lane=r.warning.x
       side=abs(lane)>.24 ? -Math.sign(lane) : Math.sign(r.lateral)||Math.sign(bend(r.s+22))||1
       interrupted=false
       api.sound('bad')
       break
     }
     case 'dodged':say(interrupted?t('Contre réussi !','Countered!'):t('Esquivé !','Dodged!'),.82);api.sound('good');break
     case 'guarded':say(t('Rafale bloquée !','Gust blocked!'),.85);api.sound('good');break
     case 'blown':say(detail+t(' te ralentit !',' slows you!'),1);api.sound('hit');break
     case 'gold': api.sound('tap');break
     case 'charged': api.sound('tap');break
     case 'boost': say('Turbo !');api.sound('good');break
     case 'drift': say(t('Mini-turbo !','Mini turbo!'));api.sound('good');break
     case 'pickup':
       say(itemLabels[detail][0]+(r.reserve?t(' en réserve',' in reserve'):usesTouch()?' !':' · '+active))
       api.sound('good')
       break
     case 'shield':say(t('Bouclier actif','Shield up'));api.sound('turbo');break
     case 'comet':say(t('Comète !','Comet!'));api.sound('turbo');break
     case 'slick':say(t('Huile déposée','Oil dropped'));api.sound('tap');break
     case 'cast':say(t('Tornade · ','Tornado · ')+detail,.7);api.sound('turbo');break
     case 'hit':interrupted=detail===r.warning?.source.name;say(detail+t(' dérape !',' spins out!'));api.sound('good');break
     case 'block':say(t('Protégé !','Blocked!'),.64);api.sound('tap');break
     case 'skid':say(t('Flaque d’huile !','Oil spill!'));api.sound('hit');break
     case 'lap': say(r.lap===2?t('Dernier tour !','Final lap!'):t('Tour 2','Lap 2'),1.8);api.sound('good');break
     case 'finish':
       mode='done'
       clearKeys()
       screen()
       audio()
       api.sound('win')
       api.score(r.score)
       break
   }
 }
 function clearKeys() {
   stick.reset()
   pointers.clear()
   for (const k in key) key[k]=false
   for(const button of view.querySelectorAll('.tk-held'))button.classList.remove('tk-held')
 }
 function begin() {
   initSound()
   clearKeys()
   r=newRace(seed,difficulty)
   lastHUD=-1
   guide=false
   countdown=2.46
   mode='count'
   left=messageUntil=0
   api.sound('tap')
   stamp=performance.now()
   screen()
   if (!root.classList.contains('is-full') && view.getBoundingClientRect().bottom>innerHeight)
     view.scrollIntoView({block:'center',behavior:'instant'})
 }
 function pause(force=false) {
   if (mode==='count'||mode==='race') {
     clearKeys()
     beforePause=mode
     mode='pause'
     screen()
     audio()
   } else if (!force && mode==='pause') {
     initSound()
     mode=beforePause
     stamp=performance.now()
     screen()
   }
 }
 function frame(now) {
   if (stopped) return
   const dt=stamp?clamp((now-stamp)/1000,0,.2):0
   stamp=now
   if ((mode==='race'||mode==='count') && document.querySelector('dialog[open]'))pause(true)
   if (mode==='race'||mode==='count') {
     time+=dt
     if (mode==='count') {
       const before=Math.ceil(countdown/.82)
       countdown-=dt
       if(countdown<=0) {mode='race';api.sound('good')}
       else if (Math.ceil(countdown/.82)!==before) api.sound('tap')
     } else {
       left+=dt
       while (left>=DT && !r.done) {
         tick(r,key,events)
         left-=DT
       }
     }
     r.mix=left/DT
     graphics.frame(r,time,dt)
     paintUI()
     audio()
     dirty=false
   } else if (dirty) {
     graphics.frame(r,time,0,true)
     dirty=false
   }
   raf=requestAnimationFrame(frame)
 }
 function controls(e) {
   const btn=e.target.closest('button')
   if (!btn) return
   switch(btn.dataset.action) {
     case 'level':
       if(!seed && mode==='ready'){
         difficulty=Number(btn.dataset.level)
         api.save?.({difficulty})
         api.sound('tap')
         for(const button of menu.querySelectorAll('[data-level]'))button.setAttribute('aria-pressed',String(button===btn))
         set(menu.querySelector('.tk-help'),descriptions[difficulty])
       }
       break
     case 'guide':guide=!guide;screen();break
     case 'menu':mode='ready';guide=false;r=newRace(seed,difficulty);dirty=true;screen();break
     case 'swap':swap();break
     case 'start':begin();break
     case 'resume':
     case 'pause':pause();break
     case 'boost':if(mode==='race') key.use=true;break
   }
 }
 function down(e) {
   const btn=e.target.closest('[data-key]')
   if (!btn || mode!=='race'&&mode!=='count')return
   e.preventDefault()
   btn.setPointerCapture(e.pointerId)
   pointers.set(e.pointerId,btn.dataset.key)
   key[btn.dataset.key]=true
   btn.classList.add('tk-held')
 }
 function up(e) {
   const k=pointers.get(e.pointerId)
   if(!k)return
   pointers.delete(e.pointerId)
   if ([...pointers.values()].includes(k))return
   if (k!=='use') key[k]=false
   $('[data-key='+k+']').classList.remove('tk-held')
 }
 function onKey(e) {
   if (e.defaultPrevented||e.code==='Escape'&&root.classList.contains('is-full')||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]')||e.target.matches?.('input,textarea,select'))return
   const pressed=e.type==='keydown'
   if(guide){
     if(pressed && e.code==='Escape'){guide=false;screen()}
     return
   }
   if(e.code==='KeyE' && pressed && !e.repeat){swap();return}
   if (e.code==='KeyP' || e.code==='Escape') {
     if (pressed&&!e.repeat)pause()
     return
   }
   if(mode==='ready' || mode==='done') {
     if(pressed&&!e.repeat&&e.code==='Enter' && !e.target.closest?.('button,a'))begin()
     return
   }
   if(mode!=='race'&&mode!=='count')return
   const k=keys[e.code]
   if(!k)return
   e.preventDefault()
   if(k==='use'){ if(pressed && !e.repeat)key.use=true }
   else key[k]=pressed
 }
 const syncTouch=()=>{
   view.classList.toggle('tk-mobile',usesTouch())
   clearKeys()
   paintInventory()
 }
 const blur=()=>pause(true)
 const resize=()=>{graphics.resize();if(!hud.hidden){map.resize();map.paint(r,true)}dirty=true}
 const observer=new ResizeObserver(resize)
 observer.observe(canvas)
 const listeners=[
   [touch,'change',syncTouch],[window,'orientationchange',clearKeys],[window,'resize',clearKeys],[document,'fullscreenchange',clearKeys],
   [view,'click',controls],[view,'pointerdown',down],[view,'lostpointercapture',up],
   [view,'pointerup',up],[view,'pointercancel',up],[window,'blur',blur],
   [window,'keydown',onKey],[window,'keyup',onKey],[document,'visibilitychange',blur]
 ]
 for (const [el,type,fn] of listeners)el.addEventListener(type,fn)
 resize()
 screen()
 frame(performance.now())
 return ()=>{
   stopped=true
   stick.destroy()
   cancelAnimationFrame(raf)
   observer.disconnect()
   for(const [el,type,fn] of listeners)el.removeEventListener(type,fn)
   if(engine)engine.stop()
   if(sound)sound.close().catch(()=>{})
   view.remove()
 }
}

