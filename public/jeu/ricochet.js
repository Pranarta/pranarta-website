import {stickStyles,connectStick} from './stick.js?v=202';
// Ricochet — game coordinates stay identical in a narrow portrait view and in fullscreen.
const W=648,H=674,Y=596,R=12,BW=62,BH=28,STEP=1/120;
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const TAU=Math.PI*2;
const plans=[
  ['.00...00.','011000110','122111221','233222332','.3443443.','..45554..','...555...'],
  ['...444...','..45554..','.4555554.','455...554','33.030.33','2.00100.2','.0111110.','011...110'],
  ['...303...','..31013..','.3210123.','432101234','.4321234.','..43234..','...434...','....4....'],
  ['1...1...1','01.101.10','001000100','.2211122.','.3222223.','.3333333.','.45.5.54.','..45554..'],
  ['..40004..','.4200024.','421111124','32.222.23','322222223','.3244423.','..33333..','...454...'],
];
const powers=['wide','triple','shield','blaze'];
const powerColors={wide:'#63edda',triple:'#ffa5f6',shield:'#73cbff',blaze:'#ffca54'};
const elements={fire:'#ff973e',storm:'#46e9ff'};
function generator(seed){
  let a=seed>>>0;
  return ()=>{
    a=(a+0x6d2b79f5)>>>0;
    let n=Math.imul(a^(a>>>15),1|a);
    n^=n+Math.imul(n^(n>>>7),61|n);
    return ((n^(n>>>14))>>>0)/4294967296;
  };
}

function play(seed,notify){
  const state={seed,phase:'ready',stage:0,points:0,lives:3,bricks:[],balls:[],drops:[],element:'fire',
    x:W/2,target:W/2,width:136,vel:0,combo:0,shield:0,wide:0,blaze:0,time:0,serve:0};
  const s=state;
  const ball=(x,y,angle)=>({x,y,vx:Math.sin(angle),vy:-Math.cos(angle),tail:[]});
  function reset(){
    s.x=s.target=W/2;s.width=136;
    s.balls=[];s.drops=[];s.shield=s.wide=s.blaze=s.combo=s.vel=0;
    const random=generator(s.seed+s.stage*3119+s.lives*151);
    s.serve=(.17+random()*.2)*(random()<.5?1:-1);
    s.phase='ready';
  }
  function stage(){
    reset();
    const rnd=generator(s.seed^(s.stage+12)*1777);
    const flip=rnd()<.5;
    s.bricks=[];
    plans[s.stage].forEach((line,j)=>[...line].forEach((d,i)=>{
      if(d!=='.')s.bricks.push({x:21+68*(flip?8-i:i),y:29+j*34,tint:Number(d),special:''});
    }));
    // Both elements are reachable from the bottom. Keep the same eight bonuses
    // and mirrored layout for both players in a seeded challenge.
    const group=powers.slice();
    for(let i=3;i>0;i--){
      const k=Math.floor(rnd()*(i+1));
      [group[k],group[i]]=[group[i],group[k]];
    }
    for(let i=0;i<8;i++){
      const start=Math.floor(i*s.bricks.length/8),end=Math.floor((i+1)*s.bricks.length/8);
      const target=start+Math.floor(rnd()*(end-start));
      s.bricks[target].special=group[i%4];
      if(i>=2-s.stage)s.bricks[target].rune=i%2?'fire':'storm';
    }
  }
  function charge(element){
    if((s.phase==='playing'||s.phase==='ready')&&Object.hasOwn(elements,element)&&element!==s.element){
      s.element=element;notify('charge',s.x,Y,element);
    }
  }
  function launch(){
    if(s.phase==='cleared'){s.stage++;stage()}
    if(s.phase!=='ready')return;
    s.balls=[ball(s.x,Y-R-2,s.serve)];
    s.phase='playing';notify('serve');
  }
  function add(points){s.points=Math.min(999999,s.points+points)}
  function rebound(b,nx,ny){
    const dot=b.vx*nx+b.vy*ny;
    if(dot>=0)return;
    b.vx-=2*dot*nx;
    b.vy-=2*dot*ny;
    if(Math.abs(b.vy)<.28){
      b.vy=b.vy<0?-.28:.28;
      b.vx=Math.sign(b.vx)*.96;
    }
  }
  function power(kind){
    if(kind==='wide')s.wide=15;
    if(kind==='shield')s.shield=1;
    if(kind==='blaze')s.blaze=6;
    if(kind==='triple'){
      for(const a of [-.54,.54])if(s.balls.length<5)s.balls.push(ball(s.x,Y-R-2,a));
    }
    add(50);notify('bonus',s.x,Y-26,kind);
  }
  function shatter(brick){
    s.bricks.splice(s.bricks.indexOf(brick),1);
    const x=brick.x+BW/2,y=brick.y+BH/2;
    const multiplier=s.combo=Math.min(5,s.combo+1);
    add(100*multiplier);notify('brick',x,y,brick.tint,multiplier);
    if(brick.special)s.drops.push({x,y,kind:brick.special});
  }
  function discharge(brick){
    const fire=brick.rune==='fire';
    const distance=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
    const targets=s.bricks.filter(tile=>!tile.rune);
    let from=brick;
    // Fire explodes locally. Electricity can jump across gaps, up to three times.
    notify('pulse',brick.x+BW/2,brick.y+BH/2,brick.rune);
    if(fire){
      for(const tile of targets){
        if(Math.abs(tile.x-brick.x)<=68&&Math.abs(tile.y-brick.y)<=34)shatter(tile);
      }
    }else{
      for(let i=0;i<3&&targets.length;i++){
        let closest=0;
        for(let j=1;j<targets.length;j++)if(distance(from,targets[j])<distance(from,targets[closest]))closest=j;
        const [to]=targets.splice(closest,1);
        if(distance(from,to)>210**2)break;
        notify('arc',from.x+BW/2,from.y+BH/2,to.x+BW/2,to.y+BH/2);
        shatter(to);from=to;
      }
    }
  }
  function brickHit(b){
    if(b.y>316)return;
    for(let i=s.bricks.length-1;i>=0;i--){
      const brick=s.bricks[i],x=brick.x,y=brick.y;
      if(b.x<x-R||b.x>x+BW+R||b.y<y-R||b.y>y+BH+R)continue;
      const dx=b.x-clamp(b.x,x,x+BW),dy=b.y-clamp(b.y,y,y+BH);
      const distance2=dx*dx+dy*dy;
      if(distance2>R*R)continue;
      if(!s.blaze){
        const dist=Math.sqrt(distance2);
        const nx=dist?dx/dist:0,ny=dist?dy/dist:(b.vy>0?-1:1);
        b.x+=nx*(R-dist+.05);b.y+=ny*(R-dist+.05);
        rebound(b,nx,ny);
      }
      if(brick.rune&&brick.rune!==s.element&&!brick.cracked&&!s.blaze){
        brick.cracked=true;
        notify('crack',x+BW/2,y+BH/2,brick.rune);
        return;
      }
      shatter(brick);
      if(brick.rune===s.element){
        discharge(brick);
        // The blast may also have removed lower indices during a piercing shot.
        return;
      }
      if(!s.blaze)return;
    }
  }
  function bounce(b){
    const edge=clamp((b.x-s.x)/(s.width/2),-1,1);
    let angle=clamp(edge*1.11+s.vel*.00012,-1.15,1.15);
    if(Math.abs(angle)<.065)angle=b.vx<0?-.065:.065;
    // The last few blocks are easier to aim for. Never reverse a player's shot.
    if(s.bricks.length<=3){
      let closest=.34;
      const original=angle;
      for(const brick of s.bricks){
        const aim=Math.atan2(brick.x+BW/2-b.x,b.y-brick.y-BH/2);
        const diff=Math.abs(aim-original);
        if(diff<closest&&Math.abs(aim)<1.12&&aim*original>=0){closest=diff;angle=aim}
      }
    }
    b.vx=Math.sin(angle);b.vy=-Math.cos(angle);b.y=Y-R-.01;
    s.combo=0;notify('bounce',b.x,Y);
  }
  function moveBall(b,speed,dt){
    const prev=b.y;
    b.x+=b.vx*speed*dt;
    b.y+=b.vy*speed*dt;
    if(b.x<R||b.x>W-R){
      b.x=clamp(b.x,R,W-R);b.vx=b.x===R?Math.abs(b.vx):-Math.abs(b.vx);
    }
    if(b.y<R){b.y=R;b.vy=Math.abs(b.vy)}
    brickHit(b);
    if(b.vy>0&&prev<=Y-R&&b.y>=Y-R&&Math.abs(b.x-s.x)<=s.width/2+R*.74)bounce(b);
    if(b.vy>0&&b.y>=H-31&&s.shield){
      s.shield=0;b.y=H-31;b.vy*=-1;notify('bounce',b.x,H-18);
    }
    b.tail.push([b.x,b.y]);if(b.tail.length>14)b.tail.shift();
  }
  function step(direction=0){
    if(s.phase!=='ready'&&s.phase!=='playing')return;
    const dt=STEP;
    s.width+=(s.wide>0?199-s.width:136-s.width)*.13;
    if(direction)s.target=s.x+direction*dt*670;
    const prev=s.x;
    s.target=clamp(s.target,s.width/2+2,W-s.width/2-2);
    s.x=clamp(s.target,prev-1900*dt,prev+1900*dt);
    s.vel=(s.x-prev)/dt;
    if(s.phase!=='playing')return;
    s.time+=dt;
    s.wide=Math.max(0,s.wide-dt);s.blaze=Math.max(0,s.blaze-dt);
    for(let i=s.drops.length-1;i>=0;i--){
      const p=s.drops[i];p.y+=182*dt;
      if(p.y>H+20)s.drops.splice(i,1);
      else if(p.y>=Y-16&&p.y<=Y+21&&Math.abs(p.x-s.x)<s.width/2+13){
        s.drops.splice(i,1);power(p.kind);
      }
    }
    const speed=402+42*s.stage+Math.min(s.combo*14,56);
    for(const b of s.balls)moveBall(b,speed,dt);
    s.balls=s.balls.filter(b=>b.y<H+R);
    if(!s.bricks.length){
      add(1000);
      if(s.stage===plans.length-1){
        add(s.lives*500);
        s.phase='won';
      }else s.phase='cleared';
      notify('clear');
    }else if(!s.balls.length){
      s.lives--;
      reset();
      if(!s.lives)s.phase='lost';
      notify('miss');
    }
  }
  stage();
  return {state,launch,step,charge};
}


// Scenic layers are painted once per size and chapter. The game loop only draws
// moving objects, a handful of glints and a premultiplied board of intact bricks.
const palettes=[
  ['#141948','#39338b','#9e5eaf','#ff947e','#ffdaab','#53448c','#302e72','#171e50','#0e133b'],
  ['#092244','#15567f','#1ea3af','#6ae1c2','#fff1ac','#215f80','#174269','#10305a','#0d193a'],
  ['#2f0f56','#763878','#df606e','#ffa24f','#ffe185','#994670','#612f61','#3c2053','#201337'],
  ['#100e36','#1f3687','#6a76c7','#ea91b5','#ffe6c4','#465495','#253570','#14285c','#0c1233'],
  ['#240d48','#6c2f90','#dc509f','#ff8675','#fff4aa','#813a90','#4c2775','#281554','#171035'],
];
const faces=['#ff526c','#ff9045','#ffcf41','#36e0b0','#45caff','#b093ff'];
const borders=['#bd294f','#c25834','#da8926','#159d93','#277ed5','#7746ce'];
const names=[['Lac de lune','Moon Lake'],['Aurore boréale','Northern Lights'],['Soleil d’ambre','Amber Sun'],['Nuit de givre','Frostfall'],['Couronne céleste','Star Crown']];
function shape(c,col,points){
  c.beginPath();c.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  c.closePath();c.fillStyle=col;c.fill();
}
function circle(c,x,y,r,col){
  c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
}
function box(c,x,y,w,h,r,col){
  c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
}
function line(c,x,y,a,b,w,col){
  c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();
}
function glint(c,x,y,r,col){
  shape(c,col,[x,y-r,x+r*.23,y-r*.21,x+r*.83,y,x+r*.23,y+r*.16,x,y+r,x-r*.19,y+r*.15,x-r*.8,y,x-r*.2,y-r*.18]);
}
function shade(c,y,h,colors){
  const g=c.createLinearGradient(0,y,0,y+h);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  return g;
}
function aura(c,x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  circle(c,x,y,r,g);
}
function pine(c,x,y,h,col){
  const w=h*.187;
  const pts=[x-w*.1,y,x-w*.1,y-.14*h,x-w,y-.1*h,x-.5*w,y-.33*h,
    x-.82*w,y-.28*h,x-.36*w,y-.51*h,x-.63*w,y-.47*h,x-w*.17,y-.7*h,x-w*.36,y-.67*h,x,y-h];
  const half=pts.slice();
  for(let i=half.length-4;i>=0;i-=2)pts.push(2*x-half[i],half[i+1]);
  shape(c,col,pts);
}
function landscape(c,side,stage){
  const rng=generator(750123+stage*193),p=palettes[stage],left=-side,right=W+side,total=W+side*2;
  c.fillStyle=shade(c,0,500,p.slice(0,5));c.fillRect(left,0,total,H);
  aura(c,530,301,228,'#ffd7aa63');
  // Arcs of light fade into the sky behind the glass. Part of the static cache.
  for(let n=0;n<3;n++){
    const y=n*82;
    c.beginPath();c.moveTo(left,y+90);
    c.bezierCurveTo(W*.24,y+280,W*.77,y-100,right,y+24);
    c.bezierCurveTo(W*.42,y-10,W*.26,y+246,left,y+130);
    c.fillStyle=shade(c,y,198,['#75c6ff08',n===1?'#87ffd634':'#9ae6ff25','#e4caff00']);
    c.fill();
  }
  for(let i=0;i<230;i++){
    const x=rng()*total+left,y=rng()*366,r=rng()*1.7+.3;
    c.globalAlpha=.22+rng()*.75;
    if(i%11===0)glint(c,x,y,r*3.4,'#faf1ff');
    else circle(c,x,y,r,'#faf1ff');
  }
  c.globalAlpha=1;
  const mx=stage%2?108:539,my=306;
  aura(c,mx,my,126,'#ffecb3ac');
  circle(c,mx,my,57,'#fff0c172');
  circle(c,mx,my,50,shade(c,my-50,100,['#fffce2',p[4],'#ffb585']));
  c.save();c.translate(mx,my);c.rotate(-.27);
  c.beginPath();c.ellipse(0,0,82,13,0,-.55,Math.PI+.55);
  c.lineWidth=4;c.strokeStyle='#ffedb69c';c.stroke();
  c.beginPath();c.ellipse(0,0,90,16,0,-.68,Math.PI+.68);
  c.lineWidth=1;c.strokeStyle='#fff7e2bb';c.stroke();c.restore();
  for(let i=0;i<9;i++){
    const a=TAU*rng(),r=rng()*39;
    circle(c,mx+Math.cos(a)*r,my+Math.sin(a)*r,2+rng()*7,'#ffbe781f');
  }
  for(let i=0;i<37;i++){
    const x=left+rng()*total,y=217+rng()*199,f=40+rng()*200;
    shape(c,i%2?'#ffe9ec26':'#ffcff121',[x,y,x+f*.23,y-2,x+f*.45,y-3-rng()*12,
      x+f*.58,y-2,x+f*.78,y-2,x+f,y,x+f*.53,y+4]);
  }
  // Faceted mountains with snow lit from the direction of the moon.
  for(let j=0;j<2;j++){
    const col=p[5+j];
    for(let i=-5;i<10;i++){
      const x=i*168+j*71+rng()*83,peak=314+75*rng()+j*42,w=170+120*rng();
      const direction=x<mx?1:-1;
      const edge=peak+(498-peak)*.3;
      shape(c,col,[x-w,507,x-w*.53,edge+52,x-w*.34,edge,x-w*.26,edge+7,x,peak,x+w*.17,edge-8,x+w*.24,edge-12,x+w*.67,edge+68,x+w,507]);
      shape(c,'#fff4fa21',[x,peak,x+direction*w*.21,edge+1,x+direction*w*.35,edge+15,
        x+direction*w*.69,edge+78,x+direction*63,498,x,peak+34,x+direction*19,peak+48]);
      shape(c,j?'#d6b7ef45':'#ffe6e482',[x,peak,x+w*.17,edge-8,x+w*.24,edge-12,x+w*.32,edge+2,x+w*.16,edge-1,x+w*.11,edge+12,x+w*.04,edge-4,x,edge+3,x-w*.07,edge-7,x-w*.18,edge-1]);
    }
  }
  for(let i=left;i<right;i+=7+rng()*7)pine(c,i,506,17+rng()*37+Math.abs(i-W/2)*.08,p[6]);
  c.fillStyle=shade(c,488,186,[p[5],p[6],p[8]]);c.fillRect(left,488,total,186);
  for(let i=0;i<200;i++){
    const x=left+total*rng(),y=490+rng()*145;
    line(c,x,y,x+6+rng()*53,y,1+rng()*2,rng()<.5?'#facef31c':'#10043533');
  }
  for(let i=0;i<20;i++){
    const y=489+i*4,x=mx+(rng()-.5)*(72-i*2),width=10+rng()*38;
    line(c,x-width*.5,y,x+width*.5,y,1+rng()*2,'#ffd3c760');
  }
  for(const direction of [-1,1]){
    const anchor=direction===1?W:0, edge=direction===1?right:left;
    const inset=anchor-direction*128;
    shape(c,p[7],[edge,511,edge,340,anchor,457,inset,494,inset-direction*55,504]);
    for(let i=0;i<45;i++){
      const x=anchor+direction*((side+127)*rng()-127);
      const slope=Math.max(0,(x-inset)*direction);
      pine(c,x,502-slope*.22,(.45+rng()*.86)*(24+slope*.54),p[7]);
    }
    for(let i=0;i<28;i++){
      const x=anchor+direction*((side+117)*rng()-117);
      const slope=Math.max(0,(x-inset)*direction);
      pine(c,x,656-slope*.19,(.52+rng()*.78)*(48+slope*.73),p[8]);
    }
    shape(c,p[8],[edge,H,edge,425,anchor,620,inset,648,inset-direction*95,H]);
    for(let i=0;i<Math.min(100,(side+65)*.3);i++){
      const x=anchor+direction*(rng()*(side+65)-65),y=440+rng()*207;
      if(i%6===0)aura(c,x,y,9,'#ffb77476');
      circle(c,x,y,.5+rng()*1.7,'#ffe49aa3');
    }
  }
  c.fillStyle=shade(c,0,H,['#0f10333d','#21195315','#110f3951','#11133185']);c.fillRect(0,0,W,H);
  if(side>1)for(const x of [0,W]){
    line(c,x,0,x,H,8,'#0b113489');line(c,x,0,x,H,2,'#eee8ffd9');
    for(let j=1;j<=6;j++){
      const y=j*H/7;
      box(c,x-4,y-15,8,30,4,'#e0c3ff');
      box(c,x-2,y-13,4,26,2,'#fff');
    }
  }
}
function rune(c,key,x,y,r){
  c.save();c.translate(x,y);c.scale(r/12,r/12);
  if(key==='fire'){
    c.beginPath();c.moveTo(-2,-12);c.bezierCurveTo(8,-6,3,-2,8,-5);
    c.bezierCurveTo(16,12,-2,15,-8,8);c.quadraticCurveTo(-13,3,-6,-5);
    c.lineTo(-5,0);c.quadraticCurveTo(0,-4,-2,-12);c.fillStyle='#ff8535';c.fill();
    shape(c,'#fff6ab',[-4,7,0,-1,5,7,1,11,-2,10]);
  }else{
    shape(c,'#84ffff',[1,-12,10,-12,3,-3,10,-3,-5,12,-2,2,-10,2]);
    shape(c,'#fff',[1,-12,5,-12,-4,0,-9,0]);
  }
  c.restore();
}
function tile(c,brick,stage){
  const {x,y,tint,special}=brick;
  const i=(tint+stage*2)%6;
  const tone=elements[brick.rune]||faces[i],edge=brick.rune?(brick.rune==='fire'?'#d3442e':'#2360a4'):borders[i];
  c.save();c.translate(x,y);
  box(c,-1,3,BW+2,BH+3,9,'#0c0e446e');
  box(c,-.8,-1,BW+1.6,BH+3,9,'#0c103789');
  box(c,0,0,BW,BH+1,8,shade(c,0,29,['#fff9ec',tone,edge,'#240e58']));
  box(c,.7,.5,BW-1.4,BH-2,7.5,shade(c,0,26,['#fff9df',tone,edge,tone]));
  shape(c,'#f8f6ff42',[2,7,8,2,54,2,60,7,53,9,9,9]);
  shape(c,'#f1ffff55',[2,7,8,10,8,18,3,23,2,20]);
  shape(c,'#2d124856',[60,7,54,10,54,18,59,23,60,20]);
  box(c,6,5,BW-12,16,4,shade(c,5,16,[tone,edge,tone]));
  c.beginPath();c.roundRect(2,1,BW-4,BH-4,6);c.clip();
  shape(c,'#fff9ef3a',[-2,1,65,1,65,8,-2,15]);
  shape(c,'#ffffff20',[12,0,27,0,11,26,-4,26]);
  line(c,7,2,54,2,1.8,'#fff9dfdb');
  line(c,10,23,48,23,1.1,'#ffedab9c');
  line(c,6,6,11,6,2.4,'#fffffff2');
  if(brick.rune){
    box(c,4,3,BW-8,21,5,shade(c,3,21,['#1c112c',edge,'#131729']));
    for(const dir of [-1,1]){
      const start=31+dir*22;
      line(c,start,9,start-dir*4,13,2,tone);line(c,start,17,start-dir*4,13,2,tone);
    }
    circle(c,31,13,13,tone);circle(c,31,13,11.8,'#101739');
    rune(c,brick.rune,31,13,10);
    if(brick.cracked){
      for(const x of [13,49]){
        shape(c,'#100d29',[x-6,0,x+1,0,x+4,10,x-2,14,x+5,28,x-1,28,x-6,14,x,9]);
        line(c,x+3,10,x-2,14,1.8,'#fff');
      }
    }
  }else if(special){
    shape(c,edge,[31,1,45,14,31,26,17,14]);
    shape(c,'#251844bd',[31,2,43,13,31,24,19,13]);
    glint(c,31,13,9.5,'#fffce7');
  }
  c.restore();
}
function racket(c,s,time,reduced){
  const x=s.x-s.width/2,w=s.width;
  const light=s.wide?'#42e6bc':elements[s.element];
  box(c,x,Y+7,w,22,12,'#0c093f70');
  box(c,x-1,Y-1,w+2,26,13,'#0c153c');
  box(c,x,Y,w,22,11,shade(c,Y,22,['#fff',light,'#3274cc','#273678']));
  box(c,x+13,Y,w-26,21,6,shade(c,Y,21,['#fffeff','#bae1ff','#7780cc','#daeaff','#596da3']));
  box(c,x+15,Y+1,w-30,3.2,2,'#ffffff');
  box(c,s.x-21,Y+6,42,10,5,'#182551');
  for(let i=-1;i<=1;i++)circle(c,s.x+i*10,Y+11,2.4,light);
  for(const a of [-1,1]){
    const end=s.x+a*(w*.5-17);
    line(c,end,Y+2,end,Y+18,3,'#33407e');
    line(c,end+a*7,Y+6,end+a*7,Y+14,3,'#ffffffb5');
  }
  if(!reduced)for(const a of [-1,1]){
    const x=s.x+a*(w*.5-10);
    line(c,x,Y+25,x,Y+27+4*Math.sin(time*8),4,'#a4f6ff');
    aura(c,x,Y+27,15,'#58edff96');
  }
}
function orb(c,x,y,element,blaze,trail=[],aspect=1){
  const tint=elements[element];
  for(let i=0;i<trail.length;i++){
    const [tx,ty]=trail[i];c.globalAlpha=.36*(i+1)/trail.length;
    circle(c,tx,ty,R*(.19+.81*i/trail.length),tint);
  }
  c.globalAlpha=1;
  c.save();c.translate(x,y);c.scale(1/Math.sqrt(aspect),Math.sqrt(aspect));c.translate(-x,-y);
  if(blaze)circle(c,x,y,R+5,'#ffec74');
  aura(c,x,y,R*2.8,tint+'b3');
  circle(c,x,y,R+1.9,'#121b57');circle(c,x,y,R,tint);
  const glass=c.createRadialGradient(x-4,y-5,.4,x,y,12);
  glass.addColorStop(0,'#fff');glass.addColorStop(.51,blaze?'#fff39c':'#f3ffff');
  glass.addColorStop(.83,tint);glass.addColorStop(1,'#fff');
  circle(c,x,y,R,glass);
  circle(c,x-4,y-5,3.6,'#fff');
  circle(c,x+3.5,y+6,1.9,'#ffffffbf');
  c.restore();
}
function prize(c,x,y,kind){
  const col=powerColors[kind];
  aura(c,x,y,31,col+'70');circle(c,x,y,20,'#0b1745');circle(c,x,y,18,shade(c,y-18,36,['#fff',col,'#49507d',col]));
  circle(c,x,y,14,shade(c,y-14,28,['#0d0f36','#313168']));
  line(c,x-4,y-16,x+4,y-16,1.8,'#fff');
  if(kind==='triple'){
    for(const [a,b] of [[-5,4],[5,4],[0,-5]])circle(c,x+a,y+b,3.8,col);
  }else if(kind==='shield')shape(c,col,[x-9,y-7,x,y-10,x+9,y-7,x+7,y+4,x,y+11,x-7,y+4]);
  else if(kind==='blaze')shape(c,col,[x+1,y-11,x-8,y+1,x-1,y+1,x-2,y+12,x+8,y-2,x+1,y-2,x+7,y-11]);
  else{
    line(c,x-9,y,x+9,y,3,col);
    for(const a of [-1,1])for(const b of [-1,1])line(c,x+a*9,y,x+a*4,y+b*5,2.5,col);
  }
}


const symbols={
  fire:'<path d="M10 0c8 4 5 10 10 6 6 13-4 22-14 16C-1 18 2 12 6 6l1 6c3-4 6-7 3-12Z"/><path fill="#fff5aa" d="M12 12c-1 4-5 5-4 9 2 5 9 3 9-1 0-3-4-4-5-8"/>',
  storm:'<path d="M13 0h9l-7 9h7L7 24l3-10H2z"/>',
  play:'<path d="M5 5a2 2 0 0 1 3-2l13 7a2 2 0 0 1 0 4L8 21a2 2 0 0 1-3-2Z"/>',
  pause:'<rect x="5" y="3" width="5" height="18" rx="2"/><rect x="14" y="3" width="5" height="18" rx="2"/>',
  heart:'<path d="M12 22S1 15 1 8C1 .4 9 0 12 5c3-5 11-4.6 11 3 0 7-11 14-11 14Z"/>',
  star:'<path d="m12 1 3 7 8 1-6 5 1.5 8-6.5-4-7 4 2-8-6-5 8-1z"/>',
  triple:'<circle cx="7" cy="16" r="4.3"/><circle cx="17" cy="16" r="4.3"/><circle cx="12" cy="7" r="4.3"/>',
  shield:'<path d="m3 5 9-3 9 3-1 10-8 7-8-7Z"/>',
  blaze:'<path d="M14 1 3 13h8l-1 10L21 9h-8l5-8z"/>',
  wide:'<path d="M0 12 8 4v6h8V4l8 8-8 8v-6H8v6Z"/>',
};
const icon=k=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${symbols[k]}</svg>`;
const CSS=stickStyles+`
.ricochet{width:min(100%,1150px);margin:0 auto 12px;border-radius:22px;overflow:hidden;
 color:#f8f6ff;background:#151739;line-height:1.2;font-family:inherit;isolation:isolate;
 box-shadow:0 6px 0 #11142913}
.ricochet svg{display:inline-block;width:1em;height:1em;flex-shrink:0}
.ricochet [hidden]{display:none!important}
.ricochet .rc-top,.ricochet .rc-right,.ricochet .rc-score,.ricochet .rc-lives,.ricochet .rc-chapter,.ricochet .rc-legend,.ricochet .rc-legend span,.ricochet button{display:flex;align-items:center}
.ricochet .rc-top{position:relative;justify-content:space-between;padding:9px clamp(10px,2.4vw,25px);gap:10px;border-bottom:1px solid #474572}
.ricochet .rc-score{font-size:clamp(1.25rem,3vw,1.64rem);font-weight:770;gap:8px;font-variant-numeric:tabular-nums;letter-spacing:.01em}
.ricochet .rc-score svg{color:#ffd558;filter:drop-shadow(0 2px #bc6e35)}
.ricochet .rc-score small{background:#ffdf75;font-size:.67em;border-radius:9px;padding:2px 6px;color:#332246}
.ricochet .rc-right{gap:clamp(9px,1.8vw,22px)}
.ricochet .rc-lives{gap:5px;font-size:clamp(1.04rem,2.7vw,1.5rem);color:#ff5e7d}
.ricochet .rc-lives svg.off{color:#434361}
.ricochet .rc-chapter{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;gap:10px;font-weight:600;font-size:1.08rem}
.ricochet .rc-chapter b{color:#c3b6ff;font-size:.86em;padding:5px 10px;background:#302a5c;border-radius:9px}
.ricochet button{margin:0;cursor:pointer;justify-content:center;touch-action:manipulation;border:0;color:#fff;line-height:1.1;font-family:inherit;transition:filter .15s,scale .1s}
.ricochet .rc-pause{background:#34355c;border-radius:13px;font-size:18px;width:42px;height:42px;padding:0}
.ricochet button:focus-visible{outline:3px solid white;outline-offset:3px}
.ricochet button:active{scale:.97}
.ricochet button:hover{filter:brightness(1.1)}
.ricochet button:disabled{opacity:.52;cursor:default}
.ricochet .rc-scene{position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
.ricochet canvas{display:block;width:100%;height:100%;cursor:crosshair;outline:none}
.ricochet .rc-prompt{position:absolute;left:0;top:61.5%;transform:translateY(-50%);width:100%;pointer-events:none;display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px}
.ricochet .rc-prompt.rc-card{top:0;transform:none;height:100%;justify-content:center;background:#10142dbd;backdrop-filter:blur(4px)}
.ricochet h2.rc-heading{font-size:clamp(1.7rem,5vw,3.8rem);line-height:1;font-family:Lilita,inherit;font-weight:850;margin:0;color:white;letter-spacing:-.03em;text-shadow:0 4px #191638}
.ricochet .rc-go{gap:12px;min-height:53px;padding:13px 28px;border-radius:19px;border:2px solid #ffefba;box-shadow:0 5px #c4742d,0 8px 0 2px #20154f59;color:#302040;background:linear-gradient(#ffe785,#ffc549);font-size:1.17rem;font-weight:770;pointer-events:auto}
.ricochet .rc-go:active{transform:translateY(3px);box-shadow:0 2px #c4742d}
.ricochet .rc-info{padding:7px 15px;border-radius:15px;background:#141438cf;text-align:center;color:#fff;font-size:.98rem;font-weight:520;max-width:95%}
.ricochet .rc-card .rc-info{background:none;font-size:1.1rem}
.ricochet .rc-legend{justify-content:center;gap:clamp(14px,4.6vw,65px);padding:13px;color:#ebeafa;font-size:.96rem;font-weight:540;border-top:1px solid #373959}
.ricochet .rc-legend span{gap:7px;white-space:nowrap}
.ricochet .rc-legend svg{color:var(--power);font-size:1.28em}
.ricochet .rc-legend .rc-on{color:var(--power);text-shadow:0 0 15px var(--power)}
.ricochet .rc-event{position:absolute;pointer-events:none;top:52%;left:50%;padding:5px 13px;border-radius:10px;text-align:center;transform:translate(-50%,-50%);font-size:1rem;background:#111438db;font-weight:700;color:white}
.ricochet .rc-pad{display:none}
.stage.is-full .ricochet{display:flex;flex-direction:column;justify-content:center;height:var(--game-h);width:100%;margin:0;border-radius:0;box-shadow:none}
.stage.is-full .ricochet>*{flex:none}
.stage.is-full .ricochet .rc-pause{width:44px;height:44px}
.stage.is-full .ricochet .rc-pad{
 display:grid;place-items:center;touch-action:none;user-select:none;-webkit-touch-callout:none;
 background:repeating-linear-gradient(112deg,#302e5d 0 3px,#2a2850 3px 14px);border-block:1px solid #67629a
}
.ricochet .rc-pad span{font-size:clamp(14px,3.8vw,18px);color:#e2dfff;background:#1a1b3d;padding:8px 18px;border-radius:25px}
.ricochet .rc-pad:active span{color:#fff3ac}

@media(max-width:750px){
 .ricochet .rc-chapter span{display:none}
 .ricochet .rc-chapter b{font-size:.9rem}
 .ricochet .rc-legend{justify-content:space-evenly;gap:6px;padding:13px 2px}
 .ricochet .rc-legend span{flex-direction:column;gap:4px;font-size:.88rem}
 .ricochet .rc-top{padding:7px 11px}
}
@media(max-width:500px){
 .ricochet{border-radius:16px}
 .ricochet .rc-score{font-size:1.1rem;gap:5px}
 .ricochet .rc-lives{gap:3px;font-size:.95rem}
 .ricochet .rc-go{padding:10px 24px;min-height:42px;font-size:1rem;border-radius:14px}
 .ricochet .rc-info{font-size:.86rem;padding:5px 10px}
 .ricochet .rc-prompt{gap:10px}
 .ricochet .rc-chapter{left:49%}
}
@media(max-width:390px){
 .ricochet .rc-legend span{font-size:.76rem}
 .ricochet .rc-score small{display:none}
 .ricochet .rc-score{font-size:1.02rem;gap:3px}
 .ricochet .rc-chapter b{padding:4px 7px;font-size:.76rem}
 .ricochet .rc-lives{font-size:.84rem;gap:2px}
}
@media(max-height:500px) and (orientation:landscape){
 .ricochet .rc-legend{display:none}
 .ricochet .rc-top{padding-block:3px}
 .ricochet .rc-go{padding:7px 21px;min-height:37px;font-size:.93rem}
 .ricochet .rc-info{font-size:.8rem}
}
.ricochet{background:radial-gradient(ellipse at 42% 0%,#393659,#131632 68%)}
.ricochet .rc-top{background:linear-gradient(180deg,#38395c88,#151732);box-shadow:inset 0 1px #fffaef29}
.ricochet .rc-chapter b,.ricochet .rc-pause{background:linear-gradient(#47476e,#28274c);box-shadow:inset 0 1px #f4edff55,0 2px #10102b}
.ricochet .rc-lives svg:not(.off){filter:drop-shadow(0 2px #a43262)}
.ricochet .rc-legend{background:linear-gradient(#252545,#151731)}
.ricochet .rc-legend svg{filter:drop-shadow(0 1.5px #0f1030)}
.ricochet .rc-legend .rc-on svg{filter:drop-shadow(0 0 5px var(--power))}
.ricochet .rc-go{background:linear-gradient(#fff4a8,#ffce59 54%,#ffb347);border-color:#fff2b7;border-radius:32px;box-shadow:inset 0 2px #fffbd9,0 4px #b76329,0 6px #643046,0 10px 20px #23193d66}
.ricochet h2.rc-heading{font-family:Lilita,Outfit,sans-serif;font-weight:400;text-shadow:0 3px #8e6e90,0 6px #21153f}
.ricochet .rc-card .rc-info{color:#ffebbe;font-weight:650}
.ricochet .rc-info{background:#171637e6}
.stage.is-full .ricochet .rc-pad{position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 5%,#44416b,#1d1c3e 74%);border-block:1px solid #8784aa5c}
.ricochet .rc-pad:before{content:'';position:absolute;inset:12% 5%;border-radius:26px;box-shadow:inset 0 2px 6px #0808288a,0 1px #a9badc52;background:repeating-linear-gradient(90deg,transparent 0 9px,#efeaff24 9px 11px) center/100% 20px no-repeat,#13142c80}
.ricochet .rc-pad span{position:relative;background:#201f41;color:#ece8fd;font-size:clamp(14px,3.8vw,16px)}
.ricochet .rc-pad i{position:absolute;top:3%;left:0;width:19%;height:4px;border-radius:3px;background:linear-gradient(90deg,#69b6ec,#fff,#69b6ec);box-shadow:0 1px 9px #67dbfc80;transform:translateX(213%)}
@media(max-width:750px){
 .stage.is-full .ricochet .rc-chapter{flex-direction:column;gap:3px;line-height:1}
 .stage.is-full .ricochet .rc-chapter span{display:block;color:#ffedc5;font-size:clamp(12px,3.45vw,15px)}
 .stage.is-full .ricochet .rc-chapter b{padding:3px 7px;font-size:12px}
}
@media(max-width:359px),(max-height:500px) and (orientation:landscape){
 .stage.is-full .ricochet .rc-chapter span{display:none}
}
@media(prefers-reduced-motion:no-preference){
 .ricochet .rc-score small:not([hidden]),.ricochet .rc-event:not([hidden]){animation:rc-reveal .2s ease-out}
 @keyframes rc-reveal{from{opacity:0;scale:.84}to{opacity:1;scale:1}}
}

.ricochet .rc-play{position:relative;isolation:isolate}
.ricochet .rc-controls{display:flex;align-items:center;justify-content:space-between;gap:8px;
 height:var(--dock);position:relative;isolation:isolate;touch-action:none;user-select:none;-webkit-user-select:none;
 background:radial-gradient(ellipse at 50% 0%,#3e3962,#171936 83%);box-shadow:inset 0 1px #b4bedc30;
 padding:0 var(--inset);--fire:#ff973e;--storm:#46e9ff}
.ricochet .rc-stick{--stick-accent:#d1bbff;--stick-size:var(--joy)}
.ricochet .rc-spells{display:flex;align-items:center;justify-content:center;gap:clamp(8px,1.3vw,16px);flex:none}
.ricochet .rc-spell{--glow:var(--fire);display:flex;flex-direction:column;justify-content:center;align-items:center;
 gap:3px;position:relative;touch-action:none;font-size:clamp(12px,1.5vw,15px);font-weight:730;
 border-radius:35%;border:1.5px solid #8082a0;background:linear-gradient(155deg,#424671,#121838 68%);
 box-shadow:inset 0 2px #ffffff26,0 4px #0f1126,0 6px 12px #08061f6b;color:#f5f4ff;
 width:var(--spell);height:var(--spell);padding:0;-webkit-tap-highlight-color:transparent}
.ricochet .rc-spell[data-element="storm"]{--glow:var(--storm)}
.ricochet .rc-spell svg{color:var(--glow);font-size:calc(var(--spell) * .42);filter:drop-shadow(0 2px 1px #0b1033)}
.ricochet .rc-spell[aria-pressed=true]{border:2px solid var(--glow);
 background:radial-gradient(ellipse at 50% 100%,color-mix(in srgb,var(--glow) 45%,#15152b),#231b38 80%);
 box-shadow:inset 0 1px 5px #fff3,0 3px #0f1126,0 0 14px color-mix(in srgb,var(--glow) 42%,transparent)}
.ricochet .rc-spell[aria-pressed=true]:after{content:'';position:absolute;top:-5px;width:17px;height:5px;border-radius:4px;background:var(--glow);box-shadow:0 0 7px var(--glow)}
.ricochet .rc-spell kbd{position:absolute;background:#11132e;font-size:12px;font-weight:700;line-height:20px;width:22px;border-radius:7px;top:-6px;right:-6px;border:1px solid #8685ad}
.ricochet .rc-pad{flex:1;min-width:0;height:68%;border-radius:16px;cursor:ew-resize}
.ricochet .rc-pad span{font-size:14px;padding:4px 8px;white-space:nowrap;pointer-events:none}
.ricochet .rc-wings .rc-controls{position:absolute;inset:auto 0 0;height:auto;pointer-events:none;
 background:none;box-shadow:none;padding-block:12px clamp(14px,4vh,38px);align-items:flex-end}
.ricochet .rc-wings .rc-controls>*{pointer-events:auto}
.ricochet .rc-wings .rc-spells{flex-direction:column-reverse;width:var(--joy);pointer-events:none}
.ricochet .rc-wings .rc-spell{pointer-events:auto}
.ricochet .rc-desktop .rc-controls{justify-content:center}
.ricochet .rc-desktop .rc-spell{gap:9px;flex-direction:row;width:124px;border-radius:18px}
.ricochet .rc-desktop.rc-wings .rc-controls{justify-content:flex-end}
.ricochet .rc-desktop.rc-wings .rc-spell{width:var(--spell);border-radius:35%;flex-direction:column;gap:3px}
.ricochet .rc-short .rc-spell{font-size:11px}
.ricochet .rc-go,.ricochet .rc-pause{touch-action:none;min-height:44px;min-width:44px}
.ricochet .rc-hint{display:block;color:#ffdd97;font-weight:650;margin-top:3px}
.ricochet .rc-play .rc-info{max-width:min(96%,var(--arena));text-wrap:balance}
.ricochet .rc-play .rc-prompt{gap:8px}
.ricochet .rc-prompt:not(.rc-card){top:62%}
.ricochet .rc-pad i{pointer-events:none}
.ricochet .rc-play .rc-pad:not([hidden]){position:relative;display:grid;place-items:center;overflow:hidden;background:#10102980}
.ricochet .rc-play .rc-pad:before{inset:23% 4%}
@media(orientation:landscape) and (max-height:500px){
 .ricochet .rc-play .rc-prompt{gap:5px}
 .ricochet .rc-play .rc-prompt .rc-info{font-size:12px;padding:4px 8px}
 .ricochet .rc-play .rc-hint{margin-top:0}
 .ricochet .rc-play .rc-go{padding:7px 15px;font-size:14px}
}

`;

export function mount(root,api){
  const en=api.lang==='en',tr=(fr,english)=>en?english:fr;
  const labels={wide:tr('Raquette +','Wider'),triple:tr('Balles ×3','Triple'),shield:tr('Bouclier','Shield'),blaze:tr('Percée','Pierce')};
  const spells={fire:tr('Feu','Fire'),storm:tr('Foudre','Bolt')};
  const hints={fire:tr('Feu · Explosion autour de la pierre','Fire · Blast nearby bricks'),
    storm:tr('Foudre · Jusqu’à trois éclairs','Bolt · Chain up to three hits')};
  const duel=api.seed>>>0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const guard=new AbortController(), {signal}=guard;
  const listen=(el,name,fn)=>el.addEventListener(name,fn,{signal});
  root.innerHTML=`<div class="ricochet">
    <style>${CSS}</style>
    <div class="rc-top">
      <div class="rc-score" aria-label="Score">${icon('star')}<span>0</span><small hidden></small></div>
      <div class="rc-chapter"><b></b><span></span></div>
      <div class="rc-right"><div class="rc-lives" role="img">${icon('heart').repeat(3)}</div>
        <button type="button" class="rc-pause" aria-label="Pause">${icon('pause')}</button>
      </div>
    </div>
    <div class="rc-play">
    <div class="rc-scene">
      <canvas tabindex="0" aria-label="${tr('Déplace la raquette avec les flèches. Espace pour jouer. P pour la pause.','Move with the arrow keys. Space to play. P to pause.')}"></canvas>
      <div class="rc-event" aria-live="polite" hidden></div>
      <div class="rc-prompt">
        <h2 class="rc-heading" aria-live="polite" hidden></h2>
        <button type="button" class="rc-go">${icon('play')}<span></span></button>
        <span class="rc-info"></span>
      </div>
    </div>
    <div class="rc-controls">
      <div class="rc-stick"></div>
      <div class="rc-pad" hidden><i aria-hidden="true"></i><span>↔ ${tr('Glisse','Slide')}</span></div>
      <div class="rc-spells" role="group" aria-label="${tr('Élément de la balle','Ball element')}">
        ${Object.keys(elements).map(k=>`<button type="button" class="rc-spell" data-element="${k}" aria-pressed="false" title="${hints[k]}" aria-label="${hints[k]}" aria-keyshortcuts="${k==='fire'?'F':'E'}">${icon(k)}${spells[k]}<kbd>${k==='fire'?'F':'E'}</kbd></button>`).join('')}
      </div>
    </div>
    </div>
    <div class="rc-legend">${powers.map(k=>`<span data-power="${k}" style="--power:${powerColors[k]}">${icon(k)}${labels[k]}</span>`).join('')}</div>
  </div>`;
  const q=selector=>root.querySelector(selector);
  const scene=q('.rc-scene'),canvas=q('canvas'),ctx=canvas.getContext('2d',{alpha:false});
  const sky=document.createElement('canvas'),bricks=document.createElement('canvas');
  const prompt=q('.rc-prompt'),go=q('.rc-go'),title=q('.rc-heading'),info=q('.rc-info'),pause=q('.rc-pause');
  const level=q('.rc-chapter b'),name=q('.rc-chapter span'),points=q('.rc-score span'),chain=q('.rc-score small'),flash=q('.rc-event');
  const hearts=[...root.querySelectorAll('.rc-lives svg')],buffs=[...root.querySelectorAll('[data-power]')];
  const held=new Set(),particles=[],rnd=generator(5741);
  let game,s,side=0,factor=1,raf=0,previous=0,accumulator=0,time=0;
  let backdrop=true,tiles=true,hud=true,paused=false,submitted=false,contact=null;
  let flashUntil=0,lastSound=-5,lastHUD='';
  const pad=q('.rc-pad'),marker=q('.rc-pad i'),touch=matchMedia('(any-pointer:coarse)');
  const field=q('.rc-play'),stick=q('.rc-stick'),buttons=[...root.querySelectorAll('.rc-spell')];
  const tactile=()=>touch.matches||navigator.maxTouchPoints>0;
  let markerX=-1,steering=0,grab=0,aspect=1,scaleX=1,owner=null;
  const controller=connectStick(stick,{axis:'x',label:tr('Piloter la raquette','Steer paddle'),
    enabled:()=>!paused&&contact===null&&['ready','playing'].includes(s.phase),
    onMove:x=>{steering=x}});
  function release(){
    controller.reset();held.clear();
    if(contact!==null&&owner?.hasPointerCapture(contact))owner.releasePointerCapture(contact);
    owner=null;contact=null;grab=0;
    if(s)s.target=s.x;
  }
  function setSize(){
    const panel=q('.ricochet'),width=panel.clientWidth;
    const full=root.classList.contains('is-full'),mobile=tactile();
    const space=full?root.clientHeight:window.innerHeight-Math.min(154,Math.max(0,panel.getBoundingClientRect().top))-9;
    const available=Math.floor(space-q('.rc-top').offsetHeight-q('.rc-legend').offsetHeight);
    const room=full?available:clamp(available,innerHeight<501?228:360,920);
    if(!width||room<1)return;
    const wings=width-room*W/H>=204&&room>=155;
    const joy=Math.round(Math.min(wings?(width-room*W/H)/2-18:width*.3,clamp(width*.18,84,132),room*.4));
    const spell=Math.round(Math.min(mobile?clamp(width*.16,53,84):65,wings?(room-44)/2:82,joy));
    const dock=wings?0:mobile?joy+21:64;
    const height=Math.max(1,Math.floor(Math.min(width*H/W*1.36,room-dock)));
    // Leave side controls outside the walls. Resizing changes the projection,
    // never the simulation, the aim or the score of a shared challenge.
    const inset=Math.round(wings?clamp(((width-height*W/H)*.5-joy)/2,8,Math.min(width*.043,64)):clamp(width*.043,9,38));
    const arena=Math.min(width-(wings?2*(inset+joy+8):0),height*W/H*1.31);
    field.classList.toggle('rc-wings',wings);
    field.classList.toggle('rc-desktop',!mobile);
    field.classList.toggle('rc-short',spell<63);
    for(const [key,value] of Object.entries({joy,dock,inset,arena,spell:!wings&&!mobile?46:spell}))
      field.style.setProperty('--'+key,value+'px');
    stick.hidden=!mobile;
    for(const el of field.querySelectorAll('kbd'))el.hidden=mobile;
    pad.hidden=wings||!mobile||width<358;
    if(!pad.hidden)q('.rc-pad span').hidden=width-inset*2-joy-2*spell<125;
    const ratio=Math.min(2.5,devicePixelRatio||1,2400/width);
    scene.style.height=height+'px';
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    factor=canvas.height/H;
    scaleX=arena/width*canvas.width/W;
    aspect=scaleX/factor;
    side=Math.max(0,(canvas.width/scaleX-W)/2);
    ctx.setTransform(scaleX,0,0,factor,side*scaleX,0);
    backdrop=tiles=true;paint();
  }
  function cache(){
    if(backdrop){
      sky.width=canvas.width;sky.height=canvas.height;
      const base=sky.getContext('2d',{alpha:false});base.setTransform(scaleX,0,0,factor,side*scaleX,0);
      landscape(base,side,s.stage);backdrop=false;
    }
    if(tiles){
      const bw=Math.ceil(W*scaleX),bh=Math.ceil(315*factor);
      if(bricks.width!==bw||bricks.height!==bh){bricks.width=bw;bricks.height=bh}
      const surface=bricks.getContext('2d');
      surface.setTransform(scaleX,0,0,factor,0,0);
      surface.clearRect(0,0,W+4,319);
      for(const b of s.bricks)tile(surface,b,s.stage);
      tiles=false;
    }
  }


  function paint(){
    if(!canvas.width||!canvas.height)return;
    cache();
    ctx.save();ctx.resetTransform();
    ctx.drawImage(sky,0,0);
    ctx.drawImage(bricks,Math.round(side*scaleX),0);
    ctx.restore();
    if(!reduced){
      for(let i=0;i<9;i++){
        const x=(s.stage%2?108:539)+32*Math.sin(i*18+time*.72),y=492+i*8;
        const w=8+6*Math.cos(i*13+time);
        line(ctx,x-w,y,x+w,y,1.7,'#ffded463');
      }
      for(const b of s.bricks){
        const twinkle=Math.cos(time*2.7+.006*b.x+.013*b.y);
        if(b.special&&twinkle>.8)glint(ctx,b.x+9,b.y+4,33*(twinkle-.8),'#fff9cb');
      }
      for(let i=0;i<27;i++){
        const x=(W+side*2)*(i*.618%1)-side,y=10+(i*183)%525;
        const brightness=Math.sin(i*7+time*1.35);
        if(brightness>.52){
          ctx.globalAlpha=(brightness-.52)*1.8;
          glint(ctx,x,y,brightness*5,'#fffada');
        }
      }
      ctx.globalAlpha=1;
    }
    if(s.shield){
      const alpha=.72+Math.sin(time*6)*.18;
      ctx.globalAlpha=alpha;
      line(ctx,2,H-19,W-2,H-19,13,'#6bcaff68');
      line(ctx,2,H-19,W-2,H-19,5,'#a2f9ff');
      ctx.globalAlpha=1;
    }
    for(const p of s.drops){
      ctx.save();ctx.translate(p.x,p.y);ctx.scale(1/Math.sqrt(aspect),Math.sqrt(aspect));
      prize(ctx,0,0,p.kind);ctx.restore();
    }
    for(const part of particles){
      ctx.globalAlpha=Math.min(1,part.life*4);
      if(part.arc){
        const {x,y,tx,ty}=part;
        const mx=(tx+x)/2+(y-ty)*.14,my=(ty+y)/2+(tx-x)*.14;
        for(const [w,color] of [[11,'#3271ff99'],[6,elements.storm],[2,'#fff']]){
          line(ctx,x,y,mx,my,w,color);line(ctx,mx,my,tx,ty,w,color);
        }
      }else if(part.pulse){
        ctx.strokeStyle=part.color;ctx.lineWidth=5;
        ctx.beginPath();ctx.arc(part.x,part.y,12+(.34-part.life)*202,0,TAU);ctx.stroke();
      }else if(part.label){
        ctx.font='800 24px Outfit, sans-serif';ctx.textAlign='center';
        ctx.lineWidth=4;ctx.strokeStyle='#281945';ctx.strokeText(part.label,part.x,part.y);
        ctx.fillStyle=part.color;ctx.fillText(part.label,part.x,part.y);
      }else{
        const r=part.size,x=part.x,y=part.y;
        shape(ctx,part.color,[x-r,y-r,x+r*1.35,y-r*.6,x+r*.55,y+r*1.6,x-r*.8,y+r*.5]);
        shape(ctx,'#fff9',[x-r,y-r,x+r*1.35,y-r*.6,x+r*.55,y+r*1.6]);
      }
    }
    ctx.globalAlpha=1;
    racket(ctx,s,time,reduced);
    if(!pad.hidden&&markerX!==s.x){
      markerX=s.x;
      marker.style.transform='translateX('+((s.x/W-.095)*100/.19)+'%)';
    }
    if(s.wide||s.blaze){
      const progress=s.blaze?s.blaze/6:s.wide/15;
      const col=s.blaze?powerColors.blaze:powerColors.wide;
      line(ctx,s.x-s.width*.4,Y+37,s.x+s.width*.4,Y+37,6,'#160d38bc');
      line(ctx,s.x-s.width*.4,Y+37,s.x+s.width*(.8*progress-.4),Y+37,4,col);
    }
    if(s.phase==='ready'){
      for(let i=0;i<6;i++){
        const d=26+i*13;
        const x=s.x+Math.sin(s.serve)*d;
        if(x<R||x>W-R)break;
        circle(ctx,x,Y-R-2-Math.cos(s.serve)*d,3,'#ffffffe6');
      }
      orb(ctx,s.x,Y-R-2,s.element,false,[],aspect);
    }else{
      for(const b of s.balls)orb(ctx,b.x,b.y,s.element,s.blaze,reduced?[]:b.tail,aspect);
    }
  }
  function display(){
    const phase=s.phase,live=phase==='playing',ready=phase==='ready',next=phase==='cleared',won=phase==='won';
    const finished=won||phase==='lost';
    points.textContent=s.points.toLocaleString(api.lang||'fr');
    chain.hidden=s.combo<2;
    chain.textContent='×'+s.combo;
    level.textContent=`${s.stage+1} / ${plans.length}`;
    name.textContent=names[s.stage][en?1:0];
    hearts.forEach((heart,i)=>heart.classList.toggle('off',i>=s.lives));
    q('.rc-lives').setAttribute('aria-label',tr(`Vies restantes ${s.lives}`,`Lives remaining ${s.lives}`));
    prompt.hidden=live&&!paused;
    prompt.classList.toggle('rc-card',!ready);
    for(const el of buttons){
      el.setAttribute('aria-pressed',String(el.dataset.element===s.element));
      el.disabled=paused||(!live&&!ready);
    }
    pause.disabled=!live;
    pause.innerHTML=icon(paused?'play':'pause');
    pause.setAttribute('aria-label',paused?tr('Reprendre','Resume'):'Pause');
    title.hidden=ready;
    go.hidden=finished&&!!duel;
    if(!prompt.hidden){
      title.textContent=paused?'Pause':next?tr('Niveau réussi !','Level clear!'):won?tr('Bravo !','You won!'):tr('Fin de partie','Game over');
      q('.rc-go span').textContent=paused?tr('Reprendre','Resume'):next?tr('Niveau suivant','Next level'):
        ready?(s.lives===3?tr('Lancer la balle','Launch ball'):tr('Relancer','Launch again')):tr('Rejouer','Play again');
      info.textContent=ready?(tactile()?tr('Glisse la raquette ou utilise le joystick','Drag the paddle or use the joystick'):
        tr('Souris ou flèches · Espace pour jouer','Mouse or arrows · Space to launch')):
        paused?(tactile()?tr('Touche Reprendre pour continuer','Tap Resume to continue'):tr('P pour reprendre','Press P to resume')):
        next?tr('Bonus de niveau +1 000 pts','Level bonus +1,000 pts'):
        `${points.textContent} pts · ${tr('Niveau','Level')} ${s.stage+1} / ${plans.length}`;
      if(ready||paused){
        const tip=document.createElement('span');tip.className='rc-hint';
        tip.textContent=ready?tr('Associe les symboles pour frapper en zone','Match symbols for a chain reaction'):
          tr('Feu · explosion  /  Foudre · 3 éclairs','Fire · blast  /  Bolt · 3 jumps');
        info.append(tip);
      }
    }
    flash.hidden=paused||!live||time>=flashUntil;
    hud=false;
  }
  function sound(kind){
    if(kind==='tap'&&time-lastSound<.055)return;
    api.sound?.(kind);lastSound=time;
  }
  function burst(x,y,color,n=8){
    if(reduced)return;
    for(let i=0;i<n&&particles.length<135;i++){
      const a=rnd()*TAU,v=45+rnd()*143;
      particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-51,life:.22+rnd()*.23,size:1.75+rnd()*3,color});
    }
  }
  function notify(event,x,y,kind,multiplier){
    hud=true;
    switch(event){
      case 'charge':
        burst(x,y,elements[kind],7);sound('tap');break;
      case 'arc':
        if(!reduced)particles.push({arc:true,x,y,tx:kind,ty:multiplier,life:.32});
        break;
      case 'pulse':
        if(!reduced)particles.push({pulse:true,x,y,color:elements[kind],life:.34});
        flash.textContent=kind==='fire'?tr('Explosion !','Blast!'):tr('Foudre !','Lightning!');
        flash.style.color=elements[kind];flashUntil=time+.85;sound('turbo');break;
      case 'crack':
        tiles=true;burst(x,y,elements[kind],6);sound('hit');
        flash.textContent=tr('Essaie ','Try ')+spells[kind];flash.style.color=elements[kind];flashUntil=time+1.1;break;
      case 'brick':
        tiles=true;burst(x,y,faces[(kind+s.stage*2)%6]);
        if(!reduced)particles.push({x,y,vx:0,vy:-130,label:'+'+(100*multiplier),color:multiplier>=3?'#ffe383':'#fff',life:.45});
        sound(multiplier===5?'good':'tap');break;
      case 'bonus':
        flash.textContent=labels[kind];flash.style.color=powerColors[kind];
        flashUntil=time+1.25;burst(x,y,powerColors[kind],13);sound('turbo');break;
      case 'bounce':
        burst(x,y,'#b8ffff',5);sound('tap');break;
      case 'clear':
        release();sound('win');break;
      case 'miss':
        release();sound('bad');break;
      case 'serve':
        sound('tap');break;
    }
    if(!submitted&&(s.phase==='won'||s.phase==='lost')){
      submitted=true;api.score(s.points);
    }
  }
  function restart(){
    release();
    game=play(duel||1+Math.floor(Math.random()*4294967294),notify);
    s=game.state;
    paused=submitted=false;
    particles.length=0;flashUntil=0;held.clear();
    backdrop=tiles=hud=true;
    display();
  }
  function toggle(){
    if(s.phase!=='playing')return;
    paused=!paused;
    release();accumulator=0;
    previous=0;
    display();
  }
  function freeze(){
    if(s.phase==='playing'&&!paused)toggle();
    release();
  }
  function activate(){
    if(document.querySelector('dialog[open]'))return;
    if(paused){toggle();return}
    if(s.phase==='playing')return;
    if(s.phase==='won'||s.phase==='lost'){
      if(duel)return;
      restart();
    }
    if(s.phase==='cleared'){
      particles.length=0;flashUntil=0;backdrop=tiles=true;
    }
    game.launch();
    display();
    canvas.focus({preventScroll:true});
  }
  function pointerX(e){
    const rect=(owner||canvas).getBoundingClientRect();
    const margin=owner===pad?0:side;
    return (e.clientX-rect.left)/rect.width*(W+2*margin)-margin;
  }
  function position(e){
    if(paused||!['ready','playing'].includes(s.phase))return;
    s.target=clamp(pointerX(e)-grab,0,W);
  }
  function frame(now){
    if(signal.aborted)return;
    const dt=previous?Math.min((now-previous)/1000,.065):0;
    previous=now;
    if(!paused&&(s.phase==='playing'||s.phase==='ready')){
      time+=dt;accumulator+=dt;
      const direction=Number(held.has('ArrowRight')||held.has('d'))-Number(held.has('ArrowLeft')||held.has('a')||held.has('q'))||steering;
      while(accumulator>=STEP){game.step(direction);accumulator-=STEP}
      for(let i=particles.length-1;i>=0;i--){
        const p=particles[i];p.life-=dt;
        if(p.life<=0){particles.splice(i,1);continue}
        if(!p.arc&&!p.pulse){p.x+=dt*p.vx;p.y+=dt*p.vy;p.vy+=dt*350;}
      }
      if(time>=flashUntil&&!flash.hidden)flash.hidden=true;
      const active=Number(!!s.wide)+2*Number(s.balls.length>1)+4*Number(!!s.shield)+8*Number(!!s.blaze);
      if(lastHUD!==active){
        buffs.forEach((el,i)=>el.classList.toggle('rc-on',!!(active&(1<<i))));
        lastHUD=active;
      }
      if(hud)display();
      paint();
    }
    raf=requestAnimationFrame(frame);
  }
  for(const surface of [canvas,pad]){
  listen(surface,'pointerdown',e=>{
    if(e.button!==0||contact!==null||paused||!['ready','playing'].includes(s.phase))return;
    e.preventDefault();controller.reset();contact=e.pointerId;owner=surface;
    const rect=canvas.getBoundingClientRect();
    const paddle=surface===canvas&&Math.abs((e.clientY-rect.top)/rect.height*H-Y-11)<55&&Math.abs(pointerX(e)-s.x)<s.width/2+12;
    grab=paddle?pointerX(e)-s.x:0;
    surface.setPointerCapture(e.pointerId);
    canvas.focus({preventScroll:true});
    position(e);
    if(s.phase==='ready'&&!paddle){
      s.x=clamp(s.target,s.width/2+2,W-s.width/2-2);
      activate();
    }
  });
  listen(surface,'pointermove',e=>{
    if(contact===e.pointerId||surface===canvas&&e.pointerType==='mouse'&&contact===null&&!steering&&s.phase==='playing')position(e);
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])listen(surface,type,e=>{if(contact===e.pointerId){contact=null;owner=null;grab=0}});
  }
  // A second finger does not generate a click on every touchscreen.
  function press(el,action){
    let lastTouch=-Infinity;
    listen(el,'pointerdown',e=>{
      if(e.button||e.pointerType==='mouse'||el.disabled)return;
      e.preventDefault();lastTouch=performance.now();action();
    });
    listen(el,'click',e=>{
      if(!e.detail||e.pointerType==='mouse'||performance.now()-lastTouch>700)action();
    });
  }
  press(go,activate);
  press(pause,()=>{toggle();canvas.focus({preventScroll:true})});
  for(const el of buttons)press(el,()=>{
    if(!paused){game.charge(el.dataset.element);display();canvas.focus({preventScroll:true})}
  });
  function key(e){return e.key.length===1?e.key.toLowerCase():e.key}
  listen(document,'keydown',e=>{
    if(e.metaKey||e.altKey||e.ctrlKey||e.defaultPrevented||e.target.closest?.('input,textarea,select,[contenteditable]')||
       document.querySelector('dialog[open]'))return;
    const k=key(e);
    if(k===' '||k==='Enter'){
      if(e.target.closest?.('button,a'))return;
      if(!e.repeat)activate();
    }else if(k==='f'||k==='e'){
      if(!paused&&!e.repeat)game.charge(k==='f'?'fire':'storm');
    }else if(k==='p'||k==='Escape'&&!root.classList.contains('is-full')){
      if(!e.repeat)toggle();
    }else if(['ArrowRight','ArrowLeft','a','q','d'].includes(k)){
      if(!paused)held.add(k);
    }else return;
    e.preventDefault();
  });
  listen(document,'keyup',e=>held.delete(key(e)));
  listen(window,'blur',freeze);
  listen(document,'visibilitychange',()=>{if(document.hidden)freeze()});
  listen(window,'resize',()=>{release();setSize()});
  listen(document,'fullscreenchange',release);
  listen(window,'pagehide',freeze);
  listen(touch,'change',setSize);
  const dialogs=new MutationObserver(()=>{if(document.querySelector('dialog[open]'))freeze()});
  dialogs.observe(document.body,{attributes:true,attributeFilter:['open'],subtree:true});
  const measures=new ResizeObserver(setSize);
  measures.observe(q('.ricochet'));measures.observe(q('.rc-top'));measures.observe(q('.rc-legend'));
  restart();setSize();
  raf=requestAnimationFrame(frame);
  return ()=>{
    controller.destroy();guard.abort();cancelAnimationFrame(raf);dialogs.disconnect();measures.disconnect();
    sky.width=bricks.width=canvas.width=1;
  };
}
