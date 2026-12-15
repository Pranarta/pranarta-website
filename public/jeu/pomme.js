import {stickStyles,connectStick} from './stick.js?v=202'

// Croque-Pomme • one orchard per seed. The illustration uses a separate random stream.
const W=17,H=13,goldLife=32
const vectors=[[1,0],[0,1],[-1,0],[0,-1]]
const cell=(x,y)=>x+y*W
const center=i=>[i%W+.5,Math.floor(i/W)+.5]
function random(seed){
  let x=seed>>>0
  return ()=>{
    x=(x+0x6d2b79f5)>>>0
    let a=Math.imul(x^x>>>15,x|1)
    a^=a+Math.imul(a^a>>>7,a|61)
    return ((a^a>>>14)>>>0)/4294967296
  }
}
// Solo offers any terrain at any pace. Index 1 on each axis preserves the
// original scoring, random stream and timings used by shared challenges.
const rockCells=[
  [3,2],[4,2],[3,3], [12,2],[13,2],[13,3],
  [8,3],[8,4], [1,6],[15,6], [8,8],[8,9],
  [3,9],[3,10],[4,10], [13,9],[12,10],[13,10]
].map(([x,y])=>cell(x,y))
const tempos=[[320,160],[212,83],[158,70],[114,56]]
function create(seed,difficulty=1,pace=1){
  return {
    difficulty,pace,rocks:new Set(difficulty===2?rockCells:[]),
    value:100+[-25,0,50][difficulty]+[-25,0,25,50][pace],
    body:[cell(6,6),cell(5,6),cell(4,6),cell(3,6),cell(3,7),cell(3,8)],
    dir:0,turns:[],apple:cell(11,6),gold:0,score:0,count:0,over:'',random:random(seed)
  }
}
function queue(s,dir){
  if(s.over||s.turns.length===2||dir%2===(s.turns.at(-1)??s.dir)%2)return false
  s.turns.push(dir)
  return true
}
function speed(s){
  const [start,limit]=tempos[s.pace]
  const ramp=Math.min(1,(4*Math.min(22,s.count)+1.5*Math.max(0,s.count-22))/129)
  return start-(start-limit)*ramp
}
function next(s){
  const [x,y]=center(s.body[0]),[dx,dy]=vectors[s.dir]
  if(s.difficulty===0)return cell((Math.floor(x)+dx+W)%W,(Math.floor(y)+dy+H)%H)
  return x+dx<0||y+dy<0||x+dx>=W||y+dy>=H?-1:s.body[0]+dx+dy*W
}
function advance(s){
  if(s.over)return 0
  const head=next(s)
  if(head===-1){s.over='fence';return 0}
  if(s.rocks.has(head)){s.over='rock';return 0}
  const index=s.body.indexOf(head)
  // Moving into the vacated tip of the tail is legal.
  if(index>=0&&index<s.body.length-1){s.over='tail';return 0}
  s.body.unshift(head)
  if(s.turns.length)s.dir=s.turns.shift()
  if(head!==s.apple){
    s.body.pop()
    if(s.gold)s.gold--
    return 0
  }
  const points=s.value*(s.gold?5:1)
  s.score+=points
  s.count++
  s.gold=0
  if(s.body.length+s.rocks.size===W*H){s.over='full';s.apple=-1;return points}
  // One draw per apple. Occupied cells do not change any future draws.
  const occupied=new Set(s.body)
  s.apple=Math.floor(s.random()*W*H)
  while(occupied.has(s.apple)||s.rocks.has(s.apple))s.apple=(s.apple+1)%(W*H)
  if(s.count%5===4)s.gold=goldLife
  return points
}

const TAU=Math.PI*2
function oval(c,x,y,rx,ry,color,angle=0){
  c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=color;c.fill()
}
function path(c,d,color,stroke,width=1){
  const p=new Path2D(d)
  if(color){c.fillStyle=color;c.fill(p)}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
}
function line(c,x,y,X,Y,w,color){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=color;c.stroke()
}
function grad(c,x,y,X,Y,colors){
  const g=c.createLinearGradient(x,y,X,Y)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
}
function box(c,x,y,w,h,r,color){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()
}
function leaf(c,x,y,size,angle,color='#338440'){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size)
  path(c,'M0 0Q.28 -.62 1 -.08Q.52 .49 0 0',color)
  path(c,'M0 0Q.28 -.62 1 -.08Q.54 -.19 0 0','#e4fa7050')
  c.restore()
}
function apple(c,x,y,r,gold=false,small=false){
  c.save();c.translate(x,y);c.scale(r,r)
  c.lineCap='round'
  const glaze=c.createRadialGradient(-.36,-.26,.04,0,0,.92)
  const tones=gold?['#fffccd','#ffdb36','#ffad0a','#ea6507','#ffc52a']:['#ffb48c','#ff4934','#ec1929','#a6082e','#ff7759']
  tones.forEach((v,i)=>glaze.addColorStop([0,.44,.68,.9,1][i],v))
  path(c,'M0 -.48 Q-.56 -.83 -.83 -.33 C-1 .02 -.6 .91 -.24 .86 Q0 .8 .22 .86 C.56 .93 1.03 .02 .81 -.36 Q.53 -.82 0 -.48Z',
       glaze,small?null:gold?'#9d450c':'#872434',.088)
  if(!small){
    path(c,'M-.72 .11Q-.16 .84 .71 .21Q.43 .88 .18 .81Q0 .76 -.22 .81Q-.48 .9 -.72 .11','#98101739')
    oval(c,-.43,-.25,.13,.22,'#fff7cc',.56)
    oval(c,-.58,.04,.055,.055,'#fff6b8')
    path(c,'M.21 -.5Q.65 -.63 .71 -.28Q.54 -.42 .21 -.5','#fff5b890')
    path(c,'M.66 .36Q.54 .69 .25 .72Q.48 .59 .66 .36','#ffc48680')
    path(c,'M-.17 -.43Q0 -.33 .18 -.45',null,'#70271477',.065)
  }
  path(c,'M0 -.43Q.02 -.96 -.24 -1.02',null,'#60391b',.12)
  leaf(c,.02,-.68,.78,-.44,small?'#a1cf53':'#257335')
  c.restore()
}
function star(c,x,y,r,color){
  c.save();c.translate(x,y);c.scale(r,r)
  path(c,'M0 -1Q.1 -.1 .78 0Q.1 .12 0 1Q-.1 .1 -.78 0Q-.1 -.12 0 -1',color)
  c.restore()
}
function blossom(c,x,y,r,color){
  oval(c,x+.07*r,y+.22*r,r,r*.92,'#143c3638')
  for(let i=0;i<5;i++)oval(c,x+Math.cos(i*TAU/5)*r*.58,y+Math.sin(i*TAU/5)*r*.58,r*.44,r*.44,color)
  oval(c,x,y,r*.4,r*.4,'#ffb631')
  oval(c,x-.08*r,y-.12*r,r*.23,r*.18,'#ffef7e')
}
function mountainOrchard(c,w,h,u,rnd){
  // Rounded, receding tree tops leave the entire playable area free.
  for(let row=0;row<2;row++){
    const n=Math.ceil(w/(u*1.6))
    for(let i=0;i<=n;i++){
      const x=w*i/n,y=h*(.41+row*.12)+u*.8*Math.sin(i*.65+row)
      const r=u*(1.3+rnd()*.66)
      oval(c,x,y,r*1.2,r,grad(c,0,y-r,0,y+r,row?['#aedc46','#72b542','#37873e']:['#c4e979','#7aba6b','#5ea56f']))
      for(let j=0;j<12;j++){
        const a=rnd()*Math.PI
        oval(c,x+r*.93*Math.cos(a),y-r*.85*Math.sin(a),.28*r,.22*r,j%2?'#e7ff823b':'#44783714')
      }
    }
  }
}
function butterfly(c,x,y,r,t,blue){
  c.save();c.translate(x,y);c.rotate(-.25+Math.sin(t*2)*.34)
  c.scale(r,r)
  for(const d of [-1,1]){
    c.save();c.scale(d*(.66+.32*Math.sin(t*9)),1)
    oval(c,.54,.24,.41,.42,'#51313e',.38)
    oval(c,.54,.24,.34,.33,blue?'#59a7ea':'#ff9643',.38)
    oval(c,.63,-.43,.52,.78,'#472e47',.8)
    oval(c,.63,-.43,.46,.66,blue?'#74e3f2':'#ffcd51',.8)
    oval(c,.92,-.61,.12,.17,'#fffbe6',.81)
    c.restore()
  }
  oval(c,0,0,.14,.56,'#49394a')
  c.restore()
}
function orchardTree(c,x,y,s,rnd){
  c.save();c.translate(x,y);c.scale(s,s)
  oval(c,0,.03,2.1,.37,'#165d4660')
  path(c,'M-.67 0Q-.13 -.7 -.53 -2.54L-1.6 -3.64L-.48 -3.02L-.05 -4L.33 -2.57L1.66 -3.3Q.1 -1.96 .45 -.44L.78 0Z',
    grad(c,-.54,0,.5,0,['#734328','#b57737','#663e2b']))
  path(c,'M-.37 -.34Q-.09 -.91 -.25 -2.46',null,'#e3a34b',.076)
  for(const [x,y,r] of [[-.7,-3.6,1.58],[.87,-3.6,1.53],[-1.4,-4.58,1.35],[1.29,-4.82,1.29],[0,-5.8,1.73],[.04,-4.51,1.6]]){
    oval(c,x,y,r*1.12,r,grad(c,x,y-r,x,y+r,['#bbdc42','#62b637','#217d44']))
    for(let i=0;i<7;i++){
      const a=i/7*TAU
      oval(c,x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.88,r*.36,r*.29,Math.sin(a)>0?'#2a8b3c':'#9ccb39')
    }
    for(let i=0;i<9;i++)leaf(c,x+(rnd()-.55)*r*1.6,y+(rnd()-.5)*r*1.3,.22+rnd()*.16,rnd()*2-1,i%2?'#368f35':'#c6e747')
  }
  for(const [dx,dy] of [[-1.9,-4.46],[-1.21,-3.14],[-.63,-5.48],[.35,-4.07],[1.5,-4.92],[1.22,-2.87],[.65,-6.58]])apple(c,dx,dy,.31)
  c.restore()
}
// Painted once per resize, with a transparent second canvas for all arcade motion.
function rock(c,x,y){
  c.save();c.translate(x,y)
  oval(c,.02,.28,.54,.27,'#38572b80')
  path(c,'M-.46 .25L-.45 -.13L-.2 -.42L.19 -.45L.44 -.19L.48 .22L.27 .41L-.24 .4Z',
       grad(c,0,-.4,0,.4,['#afb2c6','#777491','#48435b']),'#433c52',.067)
  path(c,'M-.43 -.11L-.18 -.41L.17 -.42L.29 -.24L.06 -.05L-.28 -.03Z','#d4d1de')
  path(c,'M.06 -.05L.29 -.24L.43 -.17L.44 .19L.2 .29Z','#585671')
  path(c,'M-.41 -.07L-.3 .01L-.31 .23L-.4 .2Z','#adabc4')
  path(c,'M-.21 -.31L.01 -.36L-.08 -.26Z','#fff8e4')
  leaf(c,.16,.37,.31,-.82,'#395f29')
  leaf(c,.16,.37,.21,-.37,'#a1c03a')
  c.restore()
}
function landscape(c,w,h,ox,oy,u,state){
  const rnd=random(8411)
  c.lineCap='round'
  c.fillStyle=grad(c,0,0,0,h*.53,['#4fb8e5','#ace4ef','#ffefaa']);c.fillRect(0,0,w,h)
  const sunX=w*.85,sunY=h*.19
  const rays=c.createRadialGradient(sunX,sunY,u,sunX,sunY,7*u)
  rays.addColorStop(0,'#fff5b095');rays.addColorStop(1,'#ffed9200')
  oval(c,sunX,sunY,u*7,u*7,rays)
  c.save();c.translate(sunX,sunY)
  for(let i=0;i<15;i++){
    c.rotate(TAU/15)
    c.fillStyle=grad(c,0,0,0,8*u,['#ffffd86e','#fff4c100'])
    c.beginPath();c.moveTo(0,0);c.lineTo(u*.91,u*8);c.lineTo(-u*.76,u*8);c.closePath();c.fill()
  }
  c.restore()
  oval(c,sunX,sunY,u*1.62,u*1.62,'#fff9c13d')
  oval(c,sunX,sunY,u*1.35,u*1.35,grad(c,0,sunY-1.3*u,0,sunY+1.3*u,['#fffef0','#ffe787']))
  for(let i=0;i<8;i++){
    const x=(i+rnd()*.6)*w/8,y=(.04+rnd()*.26)*h,s=u*(.4+rnd()*.82)
    for(const [dx,dy,r] of [[0,0,1.62],[-.8,-.25,.6],[.1,-.38,.86],[.8,-.2,.6]])oval(c,x+dx*s,y+dy*s,s*r,s*(dy?.65:.28),'#fffde5db')
  }
  for(let i=0;i<3;i++){
    const mid=h*(.41+i*.09)
    c.fillStyle=['#86c6a9','#64b294','#98c955'][i]
    c.beginPath();c.moveTo(0,h)
    for(let x=0;x<w+10;x+=8)c.lineTo(x,mid+Math.cos(x/u*.34+i*2.7)*u*.82)
    c.lineTo(w,h);c.fill()
  }
  mountainOrchard(c,w,h,u,rnd)
  c.fillStyle=grad(c,0,h*.61,0,h,['#ceeb5e','#88c73a','#40924a']);c.fillRect(0,h*.61,w,h*.4)
  for(let i=1;i<=13;i++){
    const y=h*(.61+.39*(i/13)**1.43)
    c.fillStyle='#386a3045';c.fillRect(0,y,w,Math.max(1,u*.04))
    c.fillStyle='#e2f45c30';c.fillRect(0,y+1,w,u*.07)
  }
  for(let i=0;i<95;i++){
    const x=rnd()*w,y=(.63+rnd()*.36)*h
    oval(c,x,y,(rnd()+.35)*u*.7,u*.058,'#ffff982e')
  }
  for(const side of [0,1]){
    c.save()
    if(side){c.translate(w,0);c.scale(-1,1)}
    for(let i=0;i<3;i++)orchardTree(c,(4.2-i*1.7)*u,h*(.615+.068*i),u*(.49+i*.28),rnd)
    for(let i=0;i<17;i++){
      const x=rnd()*Math.max(ox,u*3),y=h-(rnd()*.85+(1-x/w)*.66)*u
      oval(c,x,y,u*1.27,u*1.03,grad(c,x,y-u,x,y+u,['#6cb639','#147b41','#15533b']))
      for(let j=0;j<7;j++)leaf(c,x+(rnd()-.5)*u*1.8,y+(rnd()-.74)*u,.29*u,rnd()*2-1,'#93ce46')
      if(i%2===0)blossom(c,x,y-.5*u,.21*u,'#fff7d9')
    }
    for(let i=0;i<30;i++){
      const x=rnd()*w*.49,y=h*(.71+.28*rnd())
      const size=u*(.06+rnd()*.16)
      line(c,x,y,x-.5*size,y-size*1.4,size*.31,'#598c2d')
      leaf(c,x,y,size*1.2,-.58,'#519f32')
      if(i%3===0)blossom(c,x-.5*size,y-size*1.4,size,i%2?'#fffbd9':'#ffe05c')
    }
    // Broad leaves in the upper corners frame the sky on tall displays.
    for(let i=0;i<10;i++){
      const x=u*(i*.41-.5),y=u*(1.15-.17*i)
      oval(c,x,y,u*.79,u*.81,'#268849')
      oval(c,x,y-u*.14,u*.82,u*.7,grad(c,0,y-u,0,y+u,['#abc83b','#4eb53b','#0e8d55']))
      if(i%3===0)leaf(c,x,y+u*.44,.65*u,.54,'#b3d848')
    }
    c.restore()
  }
  c.save();c.translate(ox,oy);c.scale(u,u)
  for(let i=0;i<7;i++)box(c,-.54-i*.035,-.33,W+1.08+i*.07,H+1.16+i*.06,.56,'#133e2621')
  box(c,-.45,-.44,W+.9,H+1.04,.42,'#663b24')
  for(let side=0;side<2;side++) {
    for(let x=0;x<W;x+=2) {
      const y=side?H-.02:-.38, width=Math.min(W-x,2)-.024
      box(c,x,y,width,.38,.07,grad(c,0,y,0,y+.38,['#ffe0a2','#df964d','#b56532']))
      oval(c,x+.18,y+.2,.046,.048,'#925335')
      line(c,x+.35,y+.18,x+width-.14,y+.18,.034,'#ffda82')
    }
    for(let y=0;y<H;y+=2) {
      const x=side?W-.01:-.38,height=Math.min(H-y,2)-.028
      box(c,x,y,.39,height,.075,grad(c,x,0,x+.39,0,['#fee4a1','#d99042','#b46331']))
      line(c,x+.16,y+.14,x+.16,y+height-.2,.034,'#ffdc90')
    }
  }
  for(const x of [-.21,W+.21])for(const y of [-.19,H+.19]){
    box(c,x-.29,y-.28,.58,.64,.105,'#764124')
    box(c,x-.28,y-.29,.56,.52,.11,'#ffd484')
    oval(c,x,y-.03,.15,.13,'#eba457')
    oval(c,x,y-.03,.08,.07,'#af6437')
  }
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const dark=(x+y)%2
    c.fillStyle=dark?'#83b645':'#95bf50';c.fillRect(x,y,1.026,1.026)
    box(c,x+.012,y+.01,.982,.965,.078,grad(c,x,y,x+.45,y+1,dark?['#bde56a','#a7d65c','#9ac854']:['#cef07c','#bde671','#b3dc61']))
    line(c,x+.09,y+.027,x+.89,y+.027,.02,'#ffffbd4a')
    if(rnd()<.22){
      const bx=x+.25+rnd()*.5,by=y+.22+rnd()*.6
      for(let j=-1;j<2;j++)line(c,bx+j*.046,by,bx+j*.112,by-.082-rnd()*.065,.035,'#639f3e51')
    }
  }
  const vignette=c.createRadialGradient(8,5,3,W*.5,H*.5,11)
  vignette.addColorStop(0,'#ffe77d00');vignette.addColorStop(.6,'#58812f08');vignette.addColorStop(1,'#20553137')
  c.fillStyle=vignette;c.fillRect(0,0,W,H)
  for(const [x,y,a] of [[0,0,0],[W,H,Math.PI],[W,0,Math.PI/2],[0,H,-Math.PI/2]]){
    c.save();c.translate(x,y);c.rotate(a)
    c.fillStyle=grad(c,0,0,0,.39,['#27502344','#23512300']);c.fillRect(0,0,a%Math.PI?H:W,.39)
    c.restore()
  }
  c.strokeStyle='#694324';c.lineWidth=.065;c.strokeRect(0,0,W,H)
  for(const [x,y] of [[.28,-.35],[W-.4,-.23],[-.32,H-1],[W-1.3,H+.27]]){
    for(let i=0;i<8;i++)leaf(c,x+(rnd()-.5)*.49,y,.23+rnd()*.28,rnd()*TAU,'#4c9939')
    blossom(c,x,y,.27,'#fffbea');blossom(c,x+.38,y+.05,.14,'#fff8dd')
  }
  if(state.difficulty===0){
    // Paired luminous rails show where the head will reappear.
    for(let edge=0;edge<4;edge++){
      c.save();c.translate(W/2,H/2);c.rotate(edge*Math.PI/2)
      const length=edge%2?H:W
      c.translate(-length/2,-(edge%2?W:H)/2)
      box(c,0,-.43,length,.44,.08,grad(c,0,-.43,0,0,['#055969','#35ebdf','#057484']))
      for(let x=.5;x<length;x+=2){
        line(c,x-.16,-.11,x,-.3,.07,'#eaffff')
        line(c,x+.16,-.11,x,-.3,.07,'#eaffff')
      }
      c.restore()
    }
  }
  for(const id of state.rocks)rock(c,...center(id))
  c.restore()
}
function serpent(c,s,t,time){
  const [dx,dy]=vectors[s.dir]
  const pts=s.body.map(center)
  const [cx,cy]=pts[0]
  const x=cx+t*dx,y=cy+t*dy
  // Unroll the chain before interpolation so crossing an edge never draws
  // a diagonal across the orchard. Clip copies to the tiles it intersects.
  const tiles=[[0,0]]
  if(s.difficulty===0){
    const visit=(a,b)=>{
      if(!tiles.some(([u,v])=>a===u&&b===v))tiles.push([a,b])
    }
    visit(Math.floor((cx+dx)/W),Math.floor((cy+dy)/H))
    for(let i=1;i<pts.length;i++){
      const u=Math.round((pts[i-1][0]-pts[i][0])/W)
      const v=Math.round((pts[i-1][1]-pts[i][1])/H)
      pts[i][0]+=u*W;pts[i][1]+=v*H
      if(u||v)visit(u,v)
    }
    c.save();c.beginPath();c.rect(0,0,W,H);c.clip()
  }
  if(next(s)!==s.apple){
    const tip=pts.at(-1),near=pts.at(-2)
    tip[0]+=t*(near[0]-tip[0])
    tip[1]+=t*(near[1]-tip[1])
  }
  pts.unshift([x,y])
  for(const [a,b] of tiles){
    c.save();c.translate(-a*W,-b*H)
    drawSerpent(c,s,t,time,pts,x,y)
    c.restore()
  }
  if(s.difficulty===0)c.restore()
}
function drawSerpent(c,s,t,time,pts,x,y){
  const curve=new Path2D()
  curve.moveTo(x,y)
  for(let i=1;i<pts.length-1;i++){
    const [a,b]=pts[i],[A,B]=pts[i+1]
    curve.quadraticCurveTo(a,b,(a+A)*.5,(b+B)*.5)
  }
  curve.lineTo(...pts.at(-1))
  c.lineCap=c.lineJoin='round'
  for(const [w,offset,color] of [[1.05,.17,'#274e2241'],[.97,.115,'#335d266a'],[.93,0,'#12304a'],[.82,0,'#085d89'],[.73,-.032,'#048597'],[.62,-.062,'#04adb1'],[.49,-.104,'#0fcabe'],[.33,-.141,'#3fddc5'],[.11,-.205,'#81f1cc']]){
    c.save();c.translate(offset*.69,offset);c.lineWidth=w;c.strokeStyle=color;c.stroke(curve);c.restore()
  }
  for(let i=2;i<pts.length-1;i++){
    const [a,b]=pts[i],[A,B]=pts[i-1]
    const ox=a+t*(A-a),oy=b+t*(B-b)
    oval(c,ox,oy,.125,.11,'#09628595')
    oval(c,ox,oy-.042,.104,.104,i%2?'#e1ffb0':'#72f3ce')
    oval(c,ox+.105,oy-.204,.052,.051,'#ebffe3')
  }
  c.save();c.translate(x,y);c.rotate(s.dir*Math.PI/2)
  const blink=time%4.5>4.34||!!s.over&&s.over!=='full'
  const bite=next(s)===s.apple
  if(!blink&&(bite||time%2.6<.43)){
    const tongue=.76+Math.sin(time*28)*.07
    line(c,.4,0,tongue,0,.085,'#da264c')
    for(const dy of [-1,1])line(c,tongue,0,tongue+.13,dy*.087,.056,'#da264c')
  }
  oval(c,-.43,0,.158,.481,'#613c12')
  oval(c,-.43,0,.121,.446,grad(c,0,-.46,0,.46,['#ffef9d','#ffbf1b','#d6691c']))
  oval(c,-.435,-.149,.068,.207,'#ffec70')
  oval(c,.032,0,.587,.56,'#10344a')
  const enamel=c.createRadialGradient(-.2,-.25,.04,0,0,.55)
  enamel.addColorStop(0,'#a8ffe1');enamel.addColorStop(.7,'#0bc2ba');enamel.addColorStop(1,'#026c9b')
  oval(c,.024,0,.534,.514,enamel)
  oval(c,.351,0,.219,.276,'#8de6ca')
  oval(c,-.244,-.253,.103,.058,'#e1ffdf95',-.36)
  for(const sign of [-1,1]){
    c.save();c.translate(.047,.285*sign)
    oval(c,-.215,.066*sign,.093,.069,'#ff8681')
    if(!blink){
      oval(c,0,0,.244,.243,'#143c50')
      oval(c,.012,0,.211,.208,'#fffef2')
      oval(c,.087,-.008*sign,.131,.142,'#173044')
      oval(c,.125,-.073,.045,.045,'#fff')
      oval(c,.045,.032,.024,.024,'#b1ebff')
    } else {
      path(c,'M-.06 -.147L.04 0L-.06 .147',null,'#153248',.069)
    }
    oval(c,.395,-.186*sign,.046,.033,'#286171')
    c.restore()
  }
  c.restore()
}
const styles=[stickStyles,
'.croque{--ink:#163949;--cream:#fff8df;position:relative;isolation:isolate;width:100%;height:clamp(420px,calc(100dvh - 163px),820px);margin:0 auto 10px;overflow:hidden;border-radius:22px;color:var(--ink);background:#b4dd68;user-select:none;-webkit-user-select:none;container-type:inline-size}',
'.matchline+.stage .croque{height:clamp(415px,calc(100dvh - 214px),810px)}',
'.croque *{box-sizing:border-box}.croque canvas{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none}',
'.croque .cp-play{touch-action:none;position:absolute;inset:0;outline:none}',
'.croque .cp-play:focus-visible{outline:3px solid #ffffff99;outline-offset:-3px}',
'.croque [hidden]{display:none!important}.croque button{font:inherit;color:inherit;transition:scale .13s;cursor:pointer;touch-action:manipulation;user-select:none;border:0;display:grid;place-items:center}',
'.croque button:focus-visible{outline:3px solid #fff;outline-offset:3px}.croque button svg{display:block;width:1.55em;height:1.55em}',
'.croque .cp-info{position:absolute;top:11px;width:calc(100% - 24px);max-width:620px;left:50%;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;gap:8px;line-height:1}',
'.croque .cp-stat,.croque .cp-pause{background:var(--cream);height:54px;border-radius:16px;box-shadow:0 3px #8e632c41,0 1px 5px #25491617;display:flex;align-items:center;justify-content:center;gap:9px;padding:0 15px}',
'.croque .cp-stat{flex:1;min-width:0}.croque .cp-stat svg{width:30px;flex-shrink:0}.croque .cp-stat>div{display:grid;gap:2px;min-width:0}',
'.croque .cp-stat small{font-weight:680;white-space:nowrap;font-size:.81rem;color:#406153}.croque .cp-stat b{font-variant-numeric:tabular-nums;font-size:1.26rem;font-weight:840}',
'.croque .cp-pause{width:54px;flex-shrink:0;padding:0;color:white;background:#143f40;box-shadow:0 4px #0f292ecc}.croque .cp-pause:disabled{opacity:.68}',
'.croque .cp-gold{background:#ffdf72}.croque .cp-active{background:#ffd032}.croque .cp-gold .cp-track{height:17px;display:flex;gap:3px;align-items:center}',
'.croque .cp-track i{height:9px;min-width:9px;flex:1;background:#d1a739;border-radius:7px}.croque .cp-track i.cp-filled{background:#d54b26}',
'.croque .cp-gold .cp-steps{font-size:1rem;font-weight:840}',
'.croque .cp-foot{position:absolute;bottom:15px;left:50%;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;gap:16px;width:96%}',
'.croque .cp-dpad{display:flex;gap:7px}.croque .cp-dpad button{width:57px;height:48px;color:var(--cream);background:#185744;box-shadow:inset 0 1px 0 #ffffff46,0 5px #103933,0 8px 10px #12382c35;border-radius:14px;touch-action:none}',
'.croque .cp-dpad button svg{width:28px;height:28px}.croque .cp-dpad button:active,.croque .cp-dpad button.cp-held,.croque .cp-pause:active{translate:0 3px;box-shadow:0 2px #0f3f37;background:#20745c}',
'.croque .cp-hint{background:#0e4339d9;color:#fff9e6;font-size:.91rem;line-height:1.2;padding:10px 15px;font-weight:600;border-radius:14px}',
'.croque .cp-cover{position:absolute;left:50%;transform:translateX(-50%);width:var(--bw);top:var(--by);height:var(--bh);pointer-events:none;text-align:center;display:flex;align-items:center;justify-content:center;flex-direction:column;container-type:size}',
'.croque .cp-cover.cp-intro{top:calc(var(--by) - var(--air));height:calc(var(--bh) + var(--air)*2)}',
'.croque .cp-welcome{position:absolute;top:2.5%;width:100%;display:grid;justify-items:center;gap:min(2cqw,15px)}',
'.croque .cp-title{font:400 min(8.7cqw,4rem)/1.07 Lilita,Outfit,sans-serif;letter-spacing:-.04em;color:#ed4026;-webkit-text-stroke:min(1.35cqw,10px) #fff7dd;paint-order:stroke fill;text-shadow:0 min(1.35cqw,8px) #794323;transform:rotate(-3deg)}',
'.croque .cp-options{width:min(92%,435px);padding:clamp(4px,1.3cqw,8px);border-radius:clamp(11px,3.8cqw,19px);color:#144238;background:linear-gradient(165deg,#fffef0,#fff3cb);box-shadow:inset 0 2px #ffffee,0 3px #ab7136,0 6px 12px #20392636;font-size:clamp(11px,3.85cqw,17px);line-height:1.04}',
'.croque .cp-tempo,.croque .cp-note{position:absolute;bottom:min(18.5%,86px)}.croque .cp-note,.croque .cp-locked{padding:.35em .8em;border-radius:20px;background:#fffbd4;box-shadow:0 2px #69863645;font-size:clamp(11px,4cqw,18px);font-weight:750;color:#164135}',
'.croque .cp-cover:not(.cp-intro)>.cp-tempo,.croque .cp-cover:not(.cp-intro)>.cp-note{display:none}',
'.croque .cp-label{display:flex;align-items:center;justify-content:space-between;font-weight:840;gap:3px;padding:0 .45em .28em;min-height:1.5em}',
'.croque .cp-rule{font-size:.92em;color:#4f6238;font-weight:620}.croque .cp-values{display:flex;gap:.22em;align-items:center;font-variant-numeric:tabular-nums}.croque .cp-values svg{width:1.3em;height:1.3em}.croque .cp-values b+svg{margin-left:.5em}',
'body:has(.croque[data-mode=run]) .toast[data-kind=score]{display:none}',
'.croque .cp-choices{display:flex;pointer-events:auto;background:#ede2bb;border-radius:.85em;box-shadow:inset 0 2px 3px #72532333}',
'.croque .cp-choices button{font-weight:750;flex:1;min-width:0;padding:0;height:clamp(33px,10.8cqw,46px);border-radius:.76em;background:transparent;color:#38513f;line-height:1.1}',
'@media(hover:hover){.croque .cp-choices button:hover{background:#fffae5}}.croque .cp-choices button[aria-pressed=true]{color:white;background:linear-gradient(170deg,#248460,#105545);box-shadow:inset 0 1px 2px #89e8ac,0 2px #0c403c,0 3px 4px #1c4d3245}',
'.croque .cp-choices button:focus-visible,.croque .cp-other:focus-visible{outline:3px solid #163949;outline-offset:1px}',
'.croque .cp-action{pointer-events:auto;font-weight:800;font-size:min(6cqw,1.45rem);line-height:1.16;padding:.65em 1.55em;border-radius:99px;color:#fff;background:linear-gradient(#ff6036,#e3371c);box-shadow:0 5px #992e1c,0 7px 10px #5a351d44,inset 0 2px #ff9163;display:flex;gap:.36em}',
'.croque .cp-action:hover{filter:brightness(1.07)}.croque .cp-action svg{width:1em;height:1em}.croque .cp-cover.cp-intro .cp-action{position:absolute;bottom:2.5%;font-size:clamp(15px,5.2cqw,23px);padding:.46em 1.8em}',
'.croque .cp-overlay{background:var(--cream);width:min(90%,375px);padding:clamp(14px,4cqw,27px);border-radius:24px;box-shadow:0 6px #9e6b36,0 16px 55px #18382666;display:grid;gap:clamp(6px,1.9cqw,14px);justify-items:center}',
'.croque .cp-cover:not(.cp-intro):before{content:"";position:absolute;inset:0;background:#0d41274d;z-index:-1}',
'.croque .cp-overlay h2{color:#174636;font:400 clamp(1.5rem,7.6cqw,2.4rem)/1.07 Lilita,Outfit,sans-serif}.croque .cp-overlay p{font-size:min(4.5cqw,1.03rem);font-weight:620}.croque .cp-overlay .cp-result{font-size:min(6.5cqw,1.55rem);font-weight:850;color:#c03218}',
'@container(max-width:720px){.croque .cp-stat{padding:0 8px;gap:5px}.croque .cp-stat svg{width:24px}.croque .cp-stat small{font-size:.77rem}}',
'@container(max-width:600px){.croque .cp-info{width:calc(100% - 16px);gap:5px}.croque .cp-stat{padding:0 5px;gap:4px}.croque .cp-stat svg{width:20px}.croque .cp-stat small{font-size:.72rem}.croque .cp-stat b{font-size:1.08rem}.croque .cp-pause{width:46px}.croque .cp-hint{display:none}.croque .cp-gold .cp-steps{font-size:.84rem}.croque .cp-dpad button{height:55px;width:clamp(54px,19cqw,74px)}}',
'@container(max-width:485px){.croque .cp-stat svg{display:none}.croque .cp-stat small{font-size:min(3.47cqw,.81rem)}.croque .cp-stat b{font-size:min(5.3cqw,1.15rem)}.croque .cp-pause{width:42px}.croque .cp-stat,.croque .cp-pause{height:48px;border-radius:12px}.croque .cp-track i{min-width:7px}.croque .cp-gold .cp-steps{font-size:min(.88rem,4cqw)}}',
'@media(max-width:660px){.croque,.matchline+.stage .croque{height:calc(72vw + 187px);min-height:375px;max-height:calc(100dvh - 136px);border-radius:17px}}',
'@media(max-height:520px) and (orientation:landscape){.croque,.matchline+.stage .croque{height:100dvh;min-height:300px;max-height:none}.croque .cp-hint{display:none}.croque .cp-info{top:5px;max-width:530px}.croque .cp-stat,.croque .cp-pause{height:41px;padding:0 6px;gap:6px;border-radius:10px}.croque .cp-stat svg{width:22px}.croque .cp-pause{width:42px}.croque .cp-foot{bottom:9px}.croque .cp-dpad button{height:41px}.croque .cp-stat b{font-size:1rem}.croque .cp-stat small{font-size:.68rem}}',
'.stage.is-full .croque{height:var(--game-h);min-height:0;max-height:none;border-radius:0;margin:0}',
'.stage.is-full .croque .cp-pause{min-height:44px;min-width:44px}',
'.croque .cp-dpad{-webkit-touch-callout:none;touch-action:none}',
'@media(max-width:660px) and (orientation:portrait){.stage:not(.is-full) .croque.cp-touch{height:calc(72vw + 240px)}}',
'@media(max-height:520px) and (orientation:landscape) and (min-width:560px){',
' .stage.is-full .croque .cp-foot{width:100%;height:0;bottom:16px;pointer-events:none}',
' .stage.is-full .croque:not(.cp-touch) .cp-dpad{position:absolute;inset:auto 2.5% 0;display:grid;grid-template-columns:auto auto 1fr auto;align-items:end}',
' .stage.is-full .croque .cp-dpad button{width:clamp(48px,8cqw,78px);height:clamp(48px,16dvh,72px);pointer-events:auto}',
' .stage.is-full .croque [data-dir="2"]{grid-area:2/1}.stage.is-full .croque [data-dir="0"]{grid-area:2/2}',
' .stage.is-full .croque [data-dir="3"]{grid-area:1/4}.stage.is-full .croque [data-dir="1"]{grid-area:2/4}',
' .stage.is-full .croque .cp-stat small{font-size:13px}.stage.is-full .croque .cp-stat b{font-size:16px}',
'}',
'.croque:not(.cp-touch) .cp-stick,.croque.cp-touch .cp-dpad,.croque.cp-touch .cp-hint{display:none}',
'.croque.cp-touch .cp-foot,.stage.is-full .croque.cp-touch .cp-foot{display:block;width:var(--stick-size);height:auto;left:clamp(16px,3cqw,46px);bottom:clamp(11px,3%,30px);transform:none;pointer-events:auto}',
'.croque.cp-touch .cp-stick{--stick-accent:#7bffd1}',
'.croque.cp-touch:is([data-mode=pause],[data-mode=end]) .cp-foot{opacity:.42;pointer-events:none}',
'.croque .cp-stat,.croque .cp-overlay{background:linear-gradient(165deg,#fffef0,#fff2d6 68%,#fce5b0);box-shadow:inset 0 2px #ffffee,inset 0 -2px #f2bf75,0 3px #ad723a,0 7px 10px #18352e35}',
'.croque .cp-gold{background:linear-gradient(#fff6b0,#ffde65 68%,#ffb733);box-shadow:inset 0 2px #ffffd2,inset 0 -2px #f6a235,0 3px #ad6634,0 7px 10px #18352e35}',
'.croque .cp-active{background:linear-gradient(#ffeb82,#ffb535)}',
'.croque .cp-track i{height:10px;background:#d3a431;box-shadow:inset 0 1px 3px #92551b99,0 1px #fff3a2}',
'.croque .cp-track i.cp-filled{background:linear-gradient(#fe7450,#e03027);box-shadow:inset 0 1px #ffa566,0 1px #963715}',
'.croque .cp-dpad button,.croque .cp-pause{background:linear-gradient(166deg,#31886a,#185744 65%,#0d4d46);box-shadow:inset 0 2px #ffffff57,inset 0 0 0 1px #bde9894d,0 5px #0e3932,0 8px 11px #173a2661}',
'.croque .cp-action{background:linear-gradient(#ff9663,#ff532e 42%,#e82f1e);box-shadow:inset 0 2px #ffe4a8,inset 0 -1px #ad2913,0 4px #a33616,0 6px #722c19,0 11px 15px #53281561;text-shadow:0 2px #b63819}',
'.croque .cp-actions{display:flex;align-items:center;justify-content:center;gap:clamp(6px,3cqw,18px);width:100%;pointer-events:auto}.croque .cp-other{font-size:min(4.7cqw,17px);font-weight:800;min-height:44px;background:transparent;border-radius:10px;padding:0 .5em;text-decoration:underline;text-underline-offset:.2em;color:#185744}',
'.croque .cp-overlay{width:min(96%,410px);padding:clamp(8px,3cqw,25px);gap:min(1.7cqw,13px)}.croque .cp-overlay .cp-action{font-size:min(5.4cqw,21px);padding:.6em 1em}.croque .cp-overlay .cp-mode{font-weight:790;color:#175444}',
'@container(max-width:310px){.croque .cp-title{display:none}.croque .cp-welcome{top:5%}.croque .cp-tempo{bottom:18.8%}.croque .cp-options{width:96%;font-size:clamp(10.5px,4.35cqw,13px);padding:3px}.croque .cp-choices button{height:12cqw}.croque .cp-cover.cp-intro .cp-action{font-size:5.3cqw;padding:.43em 1.5em}.croque .cp-overlay h2{font-size:7.5cqw}}',
'@container(max-width:310px) and (min-height:312px){.croque .cp-title{display:block}.croque .cp-choices button{height:42px}}',
'.croque .cp-intro .cp-action{overflow:hidden}.croque .cp-intro .cp-action:after{content:"";position:absolute;inset:-10% 110% -10% auto;width:30%;pointer-events:none;background:linear-gradient(90deg,#ffffff00,#ffffff46,#ffffff00);transform:skewX(-24deg)}',
'@media(prefers-reduced-motion:no-preference){.croque .cp-intro .cp-action:after{animation:cp-ready 5s ease-in-out infinite}.croque .cp-active{animation:cp-ripe 1.5s ease-in-out infinite}@keyframes cp-ready{70%{transform:translateX(0) skewX(-24deg)}100%{transform:translateX(530%) skewX(-24deg)}}@keyframes cp-ripe{50%{filter:brightness(1.13)}}}'
].join('\n')
const svg=inner=>'<svg aria-hidden="true" viewBox="0 0 32 32" fill="currentColor">'+inner+'</svg>'
const fruitIcon=gold=>svg('<path fill="'+(gold?'#b46115':'#852833')+'" d="M16 10C-2 2 0 28 13 31Q16 30 19 31C32 29 34 3 16 10"/><path fill="'+(gold?'#ffac00':'#f94836')+'" d="M16 12C-1 4 5 30 14 29Q16 28 18 29C28 30 33 4 16 12"/><path d="M16 11Q16 5 12 3" fill="none" stroke="#60391b" stroke-linecap="round" stroke-width="2.5"/><path d="M17 8Q18 0 28 2Q25 10 17 8" fill="#41853f"/><ellipse fill="#ffffcd" cx="10" cy="16" rx="1.7" ry="3" transform="rotate(22 10 16)"/>')
const crown=svg('<path fill="#d18319" d="M3 9L10 15L16 5L22 15L29 9L26 27H6Z"/><path fill="#ffbe30" d="M3 9L10 15L16 5L22 15L29 9L26 23H6Z"/><circle cx="3" cy="9" r="2.5" fill="#f3941f"/><circle cx="29" cy="9" r="2.5" fill="#f3941f"/><circle cx="16" cy="5" r="3" fill="#f3941f"/><path d="M16 13L19 17L16 21L13 17Z" fill="#fff7c0"/>')
const arrow=dir=>svg('<path d="M5 16H27M17 6L27 16L17 26" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.3" transform="rotate('+dir*90+' 16 16)"/>')
const playIcon=svg('<path d="M7 5Q7 2 10 4L27 14Q30 16 27 18L10 28Q7 30 7 27Z"/>')
const pauseIcon=svg('<rect x="7" y="5" width="6" height="22" rx="2"/><rect x="19" y="5" width="6" height="22" rx="2"/>')

export function mount(root,api){
  const en=api.lang==='en',t=(fr,english)=>en?english:fr
  const duel=api.seed>>>0
  const saved=api.load?.()
  const difficulties=t(['Facile','Classique','Expert'],['Easy','Classic','Expert'])
  const paces=t(['Lente','Normale','Rapide','Turbo'],['Slow','Normal','Fast','Turbo'])
  const rules=t(['Traverse les bords','Évite la clôture','Évite aussi les rochers'],['Cross the edges','Avoid the fence','Watch for rocks too'])
  const difficultyLabel=t('Difficulté','Difficulty'),paceLabel=t('Vitesse','Speed')
  let difficulty=!duel&&Number.isInteger(saved?.difficulty)&&difficulties[saved.difficulty]?saved.difficulty:1
  let pace=!duel&&Number.isInteger(saved?.pace)&&paces[saved.pace]?saved.pace:1
  let best=Number.isInteger(saved?.best)&&saved.best>=0&&saved.best<=999999?saved.best:0
  let submitted=!!duel&&saved?.submitted===duel
  const save=()=>api.save?.({best,difficulty,pace,submitted:submitted?duel:0})
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const directions=t(['Droite','Bas','Gauche','Haut'],['Right','Down','Left','Up'])
  const start=t('Jouer','Play'),resume=t('Reprendre','Resume')
  const coarse=matchMedia('(any-pointer:coarse)')
  const useStick=()=>coarse.matches||navigator.maxTouchPoints>0
  const boardLabel=t('Verger. Tourne avec le joystick, les flèches ou en glissant.','Orchard. Use the joystick, arrow keys or a swipe to turn.')
  const choices=(key,label,options)=>'<div class="cp-choices" role="group" aria-label="'+label+'">'+
    options.map((name,i)=>'<button type="button" data-'+key+'="'+i+'">'+name+'</button>').join('')+'</div>'
  const values='<span class="cp-values">'+fruitIcon(false)+'<b class="cp-value"></b>'+fruitIcon(true)+'<b class="cp-jackpot"></b></span>'
  const settings=duel?'<div class="cp-locked">'+t('Défi · Classique · Normale','Challenge · Classic · Normal')+'</div>':
    '<div class="cp-options"><div class="cp-label">'+difficultyLabel+'<span class="cp-rule" aria-live="polite"></span></div>'+
    choices('difficulty',difficultyLabel,difficulties)+'</div>'
  const rhythm=duel?'<div class="cp-note">'+values+'</div>':
    '<div class="cp-options cp-tempo"><div class="cp-label">'+paceLabel+values+'</div>'+choices('pace',paceLabel,paces)+'</div>'
  const panel=document.createElement('section')
  panel.className='croque'
  panel.classList.toggle('cp-touch',useStick())
  panel.innerHTML='<style>'+styles+'</style>'+
    '<canvas aria-hidden="true"></canvas><canvas aria-hidden="true"></canvas>'+
    '<div class="cp-play" tabindex="0" role="application" aria-label="'+boardLabel+'"></div>'+
    '<div class="cp-info"><div class="cp-stat">'+fruitIcon(false)+'<div><small>Score</small><b class="cp-score">0</b></div></div>'+
    '<div class="cp-stat cp-gold">'+fruitIcon(true)+'<div><small>'+t('Pomme d’or','Golden apple')+'</small><div class="cp-track"><i></i><i></i><i></i><i></i></div><b class="cp-steps" hidden></b></div></div>'+
    '<div class="cp-stat">'+crown+'<div><small>'+t('Record','Best')+'</small><b class="cp-best">0</b></div></div>'+
    '<button class="cp-pause" type="button" aria-label="Pause">'+pauseIcon+'</button></div>'+
    '<div class="cp-foot"><div class="cp-hint">'+t('Flèches · Espace pour la pause','Arrows · Space to pause')+'</div>'+
    '<div class="cp-stick"></div>'+
    '<div class="cp-dpad">'+[2,3,1,0].map(d=>'<button type="button" data-dir="'+d+'" aria-label="'+directions[d]+'">'+arrow(d)+'</button>').join('')+'</div></div>'+
    '<div class="cp-cover cp-intro"><div class="cp-welcome"><h2 class="cp-title">'+t('Croque-Pomme','Apple Dash')+'</h2>'+
    settings+'</div>'+rhythm+
    '<div class="cp-overlay" hidden><h2></h2><p class="cp-result"></p><p class="cp-mode"></p><p class="cp-message"></p>'+
    '<div class="cp-actions"><button type="button" class="cp-other"></button></div></div>'+
    '<button class="cp-action" type="button"></button></div>'
  root.replaceChildren(panel)
  const $=q=>panel.querySelector(q)
  const [back,front]=panel.querySelectorAll('canvas')
  const bg=back.getContext('2d',{alpha:false}),c=front.getContext('2d')
  const field=$('.cp-play'),score=$('.cp-score'),high=$('.cp-best'),gold=$('.cp-gold')
  const track=$('.cp-track'),steps=$('.cp-steps'),dots=[...track.children]
  const cover=$('.cp-cover'),action=$('.cp-action'),pauseBtn=$('.cp-pause'),overlay=$('.cp-overlay')
  const buttons=directions.map((_,d)=>$('[data-dir="'+d+'"]'))
  const other=$('.cp-other')
  const selectors=Array.from(panel.querySelectorAll('[data-difficulty],[data-pace]'))
  let state=create(duel||1,difficulty,pace),mode='ready',fraction=0,last=0,clock=0,raf=0,pop=null,pointer=null,ox,oy,u,dpr,w,h,dead=false
  const on=(target,type,fn)=>target.addEventListener(type,fn,{signal:abort.signal})
  const abort=new AbortController()
  const tone=key=>api.sound?.(key)
  function resize(){
    panel.classList.toggle('cp-touch',useStick())
    if(w!==panel.clientWidth||h!==panel.clientHeight)stick.reset()
    w=panel.clientWidth;h=panel.clientHeight
    if(!w||!h||dead)return
    dpr=Math.min(devicePixelRatio||1,2.25)
    for(const canvas of [back,front]){
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
    }
    const header=$('.cp-info'),footer=$('.cp-foot')
    const top=header.offsetTop+header.offsetHeight+6
    if(useStick())panel.style.setProperty('--stick-size',Math.max(84,Math.min(144,Math.round(w*.31),Math.round(h*.23)))+'px')
    let bottom=footer.offsetTop-7,room=footer.offsetHeight===0?w*.59:w-6
    if(useStick()){
      // Use the side margin when it leaves a larger orchard than a bottom dock.
      const sideRoom=w-2*(footer.offsetLeft+footer.offsetWidth+10)
      if(sideRoom/(W+1.12)>(bottom-top)/(H+1.21)){
        room=sideRoom;bottom=h-12
      }
    }
    u=Math.min(room/(W+1.12),(bottom-top)/(H+1.21))
    ox=(w-W*u)/2;oy=top+(bottom-top-H*u)/2
    const air=Math.max(0,Math.min(96,oy-top-5))
    panel.style.setProperty('--air',air+'px')
    panel.style.setProperty('--bw',W*u+'px')
    panel.style.setProperty('--bh',H*u+'px')
    panel.style.setProperty('--by',oy+'px')
    bg.setTransform(dpr,0,0,dpr,0,0)
    landscape(bg,w,h,ox,oy,u,state)
    paint()
  }
  function hud(){
    score.textContent=state.score
    high.textContent=Math.max(best,state.score)
    const active=state.gold>0
    gold.classList.toggle('cp-active',active)
    dots.forEach((dot,i)=>dot.classList.toggle('cp-filled',i<state.count%5))
    track.hidden=active
    steps.hidden=!active
    steps.textContent=state.gold+t(' pas',' steps')
    track.setAttribute('aria-label',(state.count%5)+t(' sur 4',' of 4'))
  }
  function view(){
    const intro=mode==='ready',running=mode==='run',paused=mode==='pause'
    hud()
    panel.dataset.mode=mode
    cover.hidden=running
    pauseBtn.disabled=intro||mode==='end'
    pauseBtn.setAttribute('aria-label',paused?resume:'Pause')
    pauseBtn.innerHTML=paused?playIcon:pauseIcon
    buttons.forEach(b=>b.disabled=paused||mode==='end')
    if(paused||mode==='end')stick.reset()
    if(running)return
    cover.classList.toggle('cp-intro',intro)
    $('.cp-welcome').hidden=!intro
    overlay.hidden=intro
    const practice=t('Entraînement','Practice')
    let label=start
    if(intro){
      cover.append(action)
      for(const b of selectors){
        const selected=b.hasAttribute('data-pace')?Number(b.dataset.pace)===pace:Number(b.dataset.difficulty)===difficulty
        b.setAttribute('aria-pressed',String(selected))
      }
      if(!duel)$('.cp-rule').textContent=rules[difficulty]
      $('.cp-value').textContent='+'+state.value
      $('.cp-jackpot').textContent='+'+state.value*5
      if(submitted)label=practice
    }else{
      const full=state.over==='full'
      const outcomes={tail:t('Aïe, la queue !','Oops, your tail!'),rock:t('Aïe, un rocher !','Ouch, a rock!'),fence:t('Oups, la clôture !','Oops, the fence!'),stop:t('Partie terminée','Game over')}
      $('.cp-overlay h2').textContent=paused?'Pause':full?t('Verger conquis !','Orchard cleared!'):outcomes[state.over]
      $('.cp-result').textContent=state.score+' pts · '+state.count+' '+(state.count===1?t('pomme','apple'):t('pommes','apples'))
      $('.cp-mode').textContent=difficulties[difficulty]+' · '+paces[pace]
      $('.cp-message').textContent=paused?t('Une pomme d’or tous les 5 fruits. Tu as 32 pas pour la croquer.','Every fifth apple is golden. Eat it within 32 steps.'):duel?t('Seul le premier score compte pour le défi.','Only the first score counts for this challenge.'):t('Record','Best')+' · '+best
      label=paused?resume:duel?practice:t('Rejouer','Play again')
      other.hidden=!!duel
      other.textContent=paused?t('Terminer','End run'):t('Réglages','Settings')
      $('.cp-actions').prepend(action)
    }
    action.innerHTML=playIcon+label
  }
  function paint(){
    if(!u||dead)return
    c.setTransform(dpr,0,0,dpr,0,0)
    c.clearRect(0,0,w,h)
    const beat=reduced?0:clock/1000
    // Keep motion outside the fence so nothing can be mistaken for a fruit.
    if(oy>140){
      for(let i=0;i<3;i++){
        const x=w*(.16+.31*i+.078*Math.sin(beat*.58+i))
        const y=86+(oy-114)*(.52+.3*Math.cos(beat*.76+3*i))
        butterfly(c,x,y,Math.min(u*.37,12),beat+i*3,i===1)
      }
    }else if(ox>u*2.7){
      for(const side of [0,1]){
        const x=ox*(.46+.22*Math.sin(beat*.76+side))
        butterfly(c,side?w-x:x,h*(.42+.057*Math.cos(beat*1.1+side)),u*.31,beat+side,side===0)
      }
    }
    c.translate(ox,oy);c.scale(u,u)
    if(state.apple>=0){
      const [x,y]=center(state.apple),g=state.gold>0
      const lift=.055*Math.sin(beat*4.4)
      oval(c,x+.07,y+.36,.48,.176,'#37642342')
      oval(c,x+.03,y+.32,.37,.136,'#2f612e61')
      if(g){
        oval(c,x,y,.69,.69,'#fff6b8bf')
        c.lineWidth=.09;c.lineCap='round';c.strokeStyle=state.gold>8?'#fb8d09':'#e43c17'
        c.beginPath();c.arc(x,y,.668,-Math.PI/2,TAU*state.gold/goldLife-Math.PI/2);c.stroke()
      }
      apple(c,x,y-.03+lift,.485+lift*.11,g)
      for(let i=0;i<(g?5:2);i++){
        const a=i*2.35-.76
        star(c,x+Math.cos(a)*(g?.8:.59),y+Math.sin(a)*(g?.8:.59),.105+.065*Math.sin(beat*5+i*3),'#fffdf1')
      }
    }
    serpent(c,state,fraction,beat)
    if(pop){
      const age=(clock-pop.time)/640
      if(age>=1){pop=null;return}
      c.save();c.globalAlpha=Math.min(1,(1-age)*2.1)
      if(!reduced)for(let i=0;i<11;i++){
        const a=i*TAU/11,r=.35+age*1.23
        oval(c,pop.x+Math.cos(a)*r,pop.y+Math.sin(a)*r+.7*age*age,.09*(1-age),.15*(1-age),i%2?'#ffcf29':'#fff7ca',a)
      }
      c.font='900 .7px Outfit, sans-serif';c.textAlign='center';c.lineJoin='round'
      const x=Math.min(W-1.1,Math.max(1.1,pop.x)),y=Math.max(.7,pop.y-.48-(reduced?0:age*.98))
      c.strokeStyle='#54421e';c.lineWidth=.135;c.strokeText('+'+pop.points,x,y)
      c.fillStyle='#fffcc3';c.fillText('+'+pop.points,x,y);c.restore()
    }
  }
  function schedule(){if(!dead&&!raf&&(mode==='run'||mode==='ready'&&!reduced))raf=requestAnimationFrame(frame)}
  function frame(now){
    raf=0
    if(dead)return
    const dt=last?Math.max(0,now-last):0
    if(mode==='ready'&&dt<33){schedule();return}
    if(mode==='run'&&(document.hidden||document.querySelector('dialog[open]')||dt>900)){pause();return}
    last=now;clock+=dt
    if(mode==='run'){
      let remain=fraction*speed(state)+Math.min(dt,250)
      while(remain>=speed(state)){
        remain-=speed(state)
        const points=advance(state)
        if(points){
          const [x,y]=center(state.body[0])
          pop={x,y,points,time:clock}
          tone(points===state.value*5?'win':'good')
        }
        hud()
        if(state.over){finish();return}
      }
      fraction=remain/speed(state)
    }
    paint();schedule()
  }
  function finish(){
    fraction=0;mode='end';pointer=null
    best=Math.max(best,state.score)
    const send=!submitted
    if(duel)submitted=true
    save()
    view();paint()
    if(send)api.score(Math.min(999999,state.score))
    tone(state.over==='full'?'win':'tap')
  }
  function begin(dir=0){
    if(mode==='run'||dead)return
    if(mode!=='pause'){
      state=create(duel||crypto.getRandomValues(new Uint32Array(1))[0],difficulty,pace)
      if(dir!==2)state.dir=dir
      fraction=0;pop=null
    }
    last=0;mode='run';view();tone('tap')
    field.focus({preventScroll:true})
    if(!root.classList.contains('is-full')&&panel.getBoundingClientRect().bottom>innerHeight+2)panel.scrollIntoView({block:'nearest',behavior:'instant'})
    paint();schedule()
  }
  function pause(){
    if(mode!=='run')return
    if(raf)cancelAnimationFrame(raf)
    raf=0;mode='pause';pointer=null;last=0;view()
  }
  function turn(d){
    if(mode==='ready'){begin(d);return}
    if(mode==='run'&&queue(state,d))tone('tap')
  }
  // Hold the last direction across diagonals. Only a clear change of axis
  // queues a corner, so thumb tremor cannot insert a second turn.
  let stickDir=null
  const stick=connectStick($('.cp-stick'),{
    secondary:[pauseBtn],
    axis:'xy',label:t('Joystick pour diriger le serpent','Joystick to steer the snake'),
    enabled:()=>useStick()&&(mode==='ready'||mode==='run')&&!document.querySelector('dialog[open]'),
    onMove(x,y){
      const ax=Math.abs(x),ay=Math.abs(y)
      if(Math.max(ax,ay)<.12){stickDir=null;return}
      if(ax<ay*1.28&&ay<ax*1.28)return
      const dir=ax>ay?(x>0?0:2):(y>0?1:3)
      if(dir===stickDir)return
      stickDir=dir
      if(mode!=='ready'||dir!==2)turn(dir)
    }
  })
  function preview(){
    mode='ready';state=create(1,difficulty,pace)
    fraction=0;last=0;pop=null
    view();resize();schedule()
  }
  for(const b of selectors)on(b,'click',()=>{
    if(mode!=='ready'||duel)return
    if(b.hasAttribute('data-pace'))pace=Number(b.dataset.pace)
    else difficulty=Number(b.dataset.difficulty)
    save();preview();tone('tap')
  })
  on(other,'click',()=>{
    if(duel)return
    if(mode==='pause'){state.over='stop';finish()}
    else if(mode==='end'){preview();$('.cp-choices [aria-pressed=true]').focus({preventScroll:true})}
  })
  on(action,'click',()=>begin())
  on(pauseBtn,'click',()=>mode==='run'?pause():begin())
  buttons.forEach((button,d)=>{
    on(button,'pointerdown',e=>{
      if(e.button!==0)return
      e.preventDefault();turn(d)
    })
    on(button,'click',e=>{if(e.detail===0)turn(d)})
  })
  const keys={ArrowUp:3,ArrowDown:1,ArrowLeft:2,ArrowRight:0,w:3,z:3,a:2,q:2,s:1,d:0}
  on(window,'keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented||e.key==='Escape'&&root.classList.contains('is-full')||!panel.isConnected||document.querySelector('dialog[open]')||
       e.target?.closest?.('input,textarea,select,[contenteditable="true"]'))return
    const key=e.key.length===1?e.key.toLowerCase():e.key
    if(Object.hasOwn(keys,key)){
      e.preventDefault()
      if(!e.repeat)turn(keys[key])
    }else if(key===' '||key==='p'||key==='Escape'){
      if((key===' '&&e.target?.closest?.('a,button'))||(key==='Escape'&&mode!=='run'))return
      e.preventDefault()
      if(!e.repeat){if(mode==='run')pause();else if(mode!=='end'||key===' ')begin()}
    }
  })
  on(field,'pointerdown',e=>{
    if(e.button!==0||pointer||mode==='pause'||mode==='end')return
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY}
    field.setPointerCapture(e.pointerId)
  })
  on(field,'pointermove',e=>{
    if(pointer?.id!==e.pointerId)return
    const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y
    if(Math.max(Math.abs(dx),Math.abs(dy))<Math.max(12,Math.min(23,u*.58)))return
    pointer.x=e.clientX;pointer.y=e.clientY
    turn(Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy>0?1:3))
  })
  for(const name of ['pointerup','pointercancel','lostpointercapture'])on(field,name,e=>{if(pointer?.id===e.pointerId)pointer=null})
  on(document,'visibilitychange',()=>{if(document.hidden)pause()})
  on(window,'blur',pause)
  on(coarse,'change',resize)
  const ro=new ResizeObserver(resize)
  view();resize();ro.observe(panel);schedule()
  return ()=>{
    dead=true;stick.destroy();abort.abort();ro.disconnect()
    if(raf)cancelAnimationFrame(raf)
    panel.remove()
  }
}
