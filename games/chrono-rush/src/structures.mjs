import * as T from 'three'
import {common,mesh,shader,U,vec,clamp,random} from './lights.mjs'
import {frame,point,ramp,roadLength,shift,Batch,vecUp} from './path.mjs'
import {segments} from './ribbon.mjs'
import {at} from './course.mjs'

const {sin,cos,PI,max,min,abs,round}=Math
const black=1,steel=2,white=3,gold=4,amber=5,ice=6,red=7,light=8,concrete=9,carbon=10,glass=11,wire=12,magenta=13
const mvs=`
 attribute vec4 tag;
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 void main(){
  p=position;n=normal;tc=uv;props=tag;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`
const mfs=common+`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 uniform sampler2D signs;
 uniform sampler2D pattern;
 uniform float startLight;
 void main(){
  vec3 norm=normalize(n),v=cameraPosition-p;
  float d=length(v);v/=d;
  float i=floor(props.x+.5),ao=props.y;
  vec3 albedo=vec3(.038,.044,.058),emission=vec3(0.);
  float metal=.0,sh=1.;
  vec3 t=texture2D(pattern,vec2(p.x+p.z,p.y)*.27).rgb;
  if(i==2.){albedo=vec3(.315,.359,.42);metal=.79;}
  if(i==3.){albedo=vec3(.69,.713,.71);metal=.12;}
  if(i==4.){albedo=vec3(.96,.41,.026);metal=.15;}
  if(i==5.){emission=vec3(2.94,1.05,.057);}
  if(i==6.){emission=vec3(.043,1.09,2.4);}
  if(i==7.){albedo=vec3(.69,.031,.011);metal=.12;}
  if(i==8.){emission=vec3(2.25,2.67,3.)*(1.+night*1.6);}
  if(i==9.){albedo=vec3(.41,.389,.348)*(.69+t.r*.62);ao*=.73+.27*smoothstep(.018,.083,abs(sin(p.y*1.8)));}
  if(i==10.){albedo=vec3(.013,.015,.022);metal=.55;}
  if(i==11.){albedo=vec3(.033,.073,.119);metal=.96;}
  if(i==12.){albedo=vec3(.58,.61,.64);metal=.29;}
  if(i==13.){emission=vec3(2.62,.043,.51);}
  if(i==32.){if(startLight>3.5)emission=vec3(.09,3.4,.43);else if(startLight>props.z*.57)emission=vec3(3.3,.018,.009);}
  if(i>=16.&&i<32.){
   vec3 col=texture2D(signs,vec2(tc.x,(i-16.+clamp(tc.y,.018,.982))*.0625)).rgb;
   albedo=col*col;
   emission+=albedo*(i==22.||i==23.?.46+night:.103+night*.53);
  }
  if(isProbe<.5&&d<140.)sh=shadow(p,norm);
  vec3 lit=albedo*(diffuseLight(norm,sh)+headlights(p));
  if(metal>.0){
   float fres=pow5(1.-SAT(dot(norm,v)));
   float shine=pow(SAT(dot(norm,normalize(sun+v))),86.);
   lit=lit*(1.-metal*.4)+metal*(.063+.45*fres)*skyLight(reflect(-v,norm),4.);
   lit+=sunlight*sh*shine*(.19+metal);
  }
  if(i==5.||i==6.||i==8.||i==13.)emission*=.91+.09*props.z;
  if(i<16.)lit*=mix(.9,1.1,t.r);
  gl_FragColor=vec4(fogged(lit*ao+emission,p),1.);
 }`

function graphics(lang,impact=false){
 const canvas=document.createElement('canvas'),W=canvas.width=1536,H=128
 canvas.height=H*16
 const c=canvas.getContext('2d')
 const amber='#ffbc25',snow='#f5fbff',dark='#0a111d',cyan='#51ecff'
 function text(str,x,y,size,c1=snow,align='center',style='italic 1000'){
  c.font=style+' '+size+'px Arial,Helvetica,sans-serif';c.textAlign=align;c.textBaseline='middle'
  c.fillStyle=c1;c.fillText(str,x,y)
 }
 function poly(color,...xy){
  c.fillStyle=color;c.beginPath();for(let i=0;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);c.fill()
 }
 function logo(x,y){
  c.save();c.translate(x,y)
  for(let i=0;i<3;i++){let x=i*33-312;poly([amber,amber,snow][i],x,-34,x+25,-34,x-8,34,x-33,34)}
  text('CHRONO',-220,4,91,snow,'left');text('RUSH',181,4,91,amber,'left')
  c.restore()
 }
 for(let i=0;i<16;i++){
  c.save();c.translate(0,i*H)
  c.beginPath();c.rect(0,0,W,H);c.clip();c.fillStyle=dark;c.fillRect(0,0,W,H)
  if(i<4){
   const f=i===1?snow:i===2?cyan:amber
   for(let j=0;j<13;j++){
    const x=j*40-42
    for(const a of [-1,1]){
     c.save();if(a===-1){c.translate(W,0);c.scale(-1,1)}
     c.globalAlpha=clamp(1.13-j*.08,.05,1)
     poly(f,x,0,x+23,0,x+81,H,x+58,H)
     c.restore()
    }
   }
   if(i===3)logo(W*.5,H*.5)
   else if(impact&&i===1){
    text('I M P A C T',W*.5,H*.5+7,111,amber)
   }
   else text(i===0?(lang?'START':'DÉPART'):i===1?(lang?'FINISH':'ARRIVÉE'):'SECTOR',W/2,H/2+6,115,f)
   if(i===1&&!impact){
    for(let j=0;j<8;j++)for(let q=0;q<4;q++)if((q+j)%2===0){c.fillStyle=snow;c.fillRect(326+j*19,28+q*18,19,18);c.fillRect(W-480+j*19,28+q*18,19,18)}
   }
  }else if(i===4){
   c.fillStyle=amber;c.fillRect(0,0,W,H)
   for(let j=-1;j<12;j++){let v=j*150;poly(dark,v,0,v+71,0,v+7,H,v-64,H)}
  }else if(i===5){
   for(let j=0;j<2;j++){c.save();c.translate(335+790*j,H*.5);c.scale(.88,.9);logo(0,0);c.restore()}
  }else if(i===6||i===7){
   if(i===6){c.translate(W,0);c.scale(-1,1)}
   for(let j=0;j<9;j++){
    const x=j*167+38
    poly(amber,x,9,x+64,9,x+124,64,x+64,119,x,119,x+61,64)
   }
  }else if(i<=10){
   for(let j=0;j<12;j++)text(['150','100','50'][i-8],64+j*128,68,61,snow,'center','900')
  }else if(i===11){
   text('P  R  A  N  A  R  T  A      /      M  O  T  O  R  S  P  O  R  T',W*.5,66,59,snow,'center','800')
  }else if(i===12||i===13){
   c.fillStyle=i===12?amber:cyan;c.fillRect(0,0,W,H)
   for(let j=0;j<3;j++)text(i===12?'BOOST':'LIFT',252+j*518,69,109,dark)
  }else if(i===14){
   for(let j=0;j<3;j++)text('A L T A I R',253+j*514,68,83,snow,'center','700')
  }else{
   c.fillStyle=snow;c.fillRect(0,0,W,H)
   for(let j=0;j<3;j++)text('V E S P E R',253+j*514,66,76,dark,'center','800')
  }
  c.restore()
 }
 const tex=new T.CanvasTexture(canvas);tex.flipY=false;tex.anisotropy=4
 return tex
}

function face(b,p,R,U,W,H,id,a=0,m=1){
 const k=b.n,h=H*.5,w=W*.5,n=vec().crossVectors(R,U).normalize()
 b.vertex(shift(p,R,-w,U,h),n,a,0,id)
 b.vertex(shift(p,R,w,U,h),n,m,0,id)
 b.vertex(shift(p,R,w,U,-h),n,m,1,id)
 b.vertex(shift(p,R,-w,U,-h),n,a,1,id)
 b.idx.push(k,k+1,k+3,k+3,k+1,k+2)
}
function rails(t,b,props,start,end){
 for(const side of [-1,1]){
  const attributes=[
   [4,-1.69,9,.48],[11.41,-1.12,9,.62],[12.32,-.71,10,.63],[12.32,.19,9,.98],
   [11.96,.19,9,.89],[11.96,0,9,.55]
  ]
  if(t.world===2){
   attributes.push([11.97,.23,10,.66],[12.18,.82,10,.92],[12.17,.98,side>0?13:6,1],[12.16,1.036,2,1],[12.4,1.036,0,1])
  }else{
   attributes.push([12.1,.22,0,1],[12.1,.34,2,.63],[12.006,.47,2,.83],[12.087,.58,2,.98],
     [12.006,.71,2,.76],[12.087,.82,2,.96],[12.184,.82,0,1])
  }
  const len=attributes.length-1,count=2*attributes.slice(0,-1).filter(a=>a[2]).length
  const loop=Math.ceil((end-start)/2.25)
  for(let j=0;j<=loop;j++){
   const s=start+(end-start)*j/loop,{f}=frame(t,s)
   for(let z=0;z<len;z++){
    const [x,y,mat,ao]=attributes[z],[x1,y1,,ao1]=attributes[z+1]
    if(!mat)continue
    let pp=point(t,s,side*x,y),qq=point(t,s,side*x1,y1)
    let n=vec().subVectors(qq,pp).cross(f).normalize().multiplyScalar(side)
    if(z<3)n.negate()
    const k=b.n
    b.vertex(pp,n,x,s,mat,ao);b.vertex(qq,n,x1,s,mat,ao1)
    if(j)b.idx.push(k-count,k-count+1,k,k,k-count+1,k+1)
   }
  }
  for(let s=Math.ceil(start/4)*4;s<=end;s+=4){
   const {p,f,right,u}=frame(t,s,side*12.193)
   if(t.world!==2)props.box(shift(p,u,.49),right,u,f,.135,.78,.13,steel,.74)
   if(s%12===0){
    props.box(shift(p,right,-side*.08,u,.92),right,u,f,.085,.204,.124,carbon)
    props.box(shift(p,right,-side*.08,u,.942,f,-.068),right,u,f,.072,.077,.022,side<0?8:5)
   }
  }
 }
 for(const s of [start,end]){
  const {p,f,u,right}=frame(t,s)
  b.box(shift(p,u,-.74),right,vecUp,f,23.99,1.44,.32,9)
  if(s<0||s>t.total)continue
  for(const side of [-1,1]){
   const h=point(t,s,side*11.54)
   b.box(shift(h,vecUp,1.68),right,vecUp,f,.21,3.54,.35,1)
   b.box(shift(h,vecUp,1.71,f,-.2),right,vecUp,f,.17,3.1,.044,ice)
  }
  b.box(shift(p,vecUp,-.34,f,s===start?-.18:.18),right,vecUp,f,23.99,.23,.09,ice)
 }
 for(let s=Math.ceil(start/37)*37;s<end-3;s+=37){
  if(t.index===7&&s>=1030&&s<=1130)continue
  const {f,right,p}=frame(t,s)
  b.box(shift(p,vecUp,-1.68),right,vecUp,f,21.5,1.7,3.82,9)
  for(const side of [-1,1]){
   const hh=shift(p,right,side*7.12)
   b.tube(shift(hh,vecUp,-82),shift(hh,vecUp,-2.36),1.48,9,8,1.9,.86,false)
  }
 }
}

function gate(t,b,s,j){
 const end=j===t.checks.length-1,cp=j&&!end
 const {f,p,right,u}=frame(t,s)
 const top=cp?6.96:8.64
 const tint=cp?ice:end?light:amber
 const anchor=shift(p,u,top)
 for(const dir of [-1,1]){
  const h=point(t,s,dir*12.69)
  const low=shift(h,u,-1.62),high=shift(h,u,top+.87)
  b.box(shift(h,u,top*.42),right,u,f,1.22,top+2.32,1.96,carbon)
  b.beam(shift(h,u,.31,f,-1.75),shift(high,f,-.44),.45,.49,black)
  b.beam(shift(h,u,.31,f,1.75),shift(high,f,.44),.45,.49,black)
  b.box(shift(h,u,top*.45,f,-1.04),right,u,f,.34,top-.14,.052,tint)
  b.box(shift(h,u,top*.45,right,-dir*.65),right,u,f,.135,top-.28,.81,tint)
  b.beam(shift(h,u,top-3.68),shift(anchor,right,dir*9.07),.51,.7,carbon)
  b.beam(shift(h,u,top-3.8,f,-.316),shift(anchor,right,dir*8.95,f,-.316),.065,.105,tint)
  if(!cp){
   b.box(shift(h,u,top+1.4),right,u,f,.69,.195,2.1,steel)
   b.box(shift(h,u,top+1.49,f,-1.03),right,u,f,1.95,.36,.19,light)
  }
 }
 b.box(anchor,right,u,f,27.16,cp?1.86:2.61,1.56,carbon)
 b.box(shift(anchor,u,cp?-.99:-1.35),right,u,f,25.39,.076,1.65,tint)
 if(!cp)b.box(shift(anchor,u,1.35),right,u,f,27.12,.112,1.73,tint)
 face(b,shift(anchor,f,-.8),right,u,cp?18.39:25.04,cp?1.64:2.32,cp?18:end?17:16)
 face(b,shift(anchor,f,.81),right.clone().negate(),u,cp?18.39:25.04,cp?1.64:2.32,19)
 if(j===0){
  // Five signals, synchronised with the HUD by the controller.
  b.box(shift(anchor,u,-1.99),right,u,f,5.25,.99,.67,black)
  for(let i=-2;i<=2;i++){
   const h=shift(anchor,right,i*1.03,u,-1.99,f,-.4)
   b.tube(shift(h,f,-.17),h,.354,1,16,.39)
   b.tube(shift(h,f,-.19),shift(h,f,-.173),.275,32,14,.275,1,true,i+2)
  }
 }
}
function banner(t,b,s,side,id=21,W=14,H=1.3,dy=1.58){
 const {p,f,right,u}=frame(t,s,side*12.83)
 const h=shift(p,u,dy),R=f.clone().multiplyScalar(-side)
 b.box(h,f,u,right,W+.23,H+.19,.16,black)
 const panel=shift(h,right,-side*.098)
 face(b,panel,R,u,W,H,id,0,id>=24&&id<=26?.08333:1)
 if(id===22||id===23)b.box(shift(h,u,-H*.5-.09,right,-side*.05),f,u,right,W,.064,.13,amber)
 for(const d of [-.35,.35])b.box(shift(p,f,W*d,u,(dy-.4)*.5),right,u,f,.15,dy+.9,.19,steel)
}
function lightPost(t,b,s,side){
 const {p,f,u,right}=frame(t,s,side*12.87)
 const foot=shift(p,u,-.92)
 const tip=shift(p,vecUp,9.34,right,-side*.85),lamp=shift(tip,right,-side*3.58,vecUp,.49)
 b.tube(foot,tip,.154,steel,7,.069)
 b.tube(tip,lamp,.082,steel,6,.053)
 b.box(lamp,right,u,f,1.88,.161,.66,1)
 b.box(shift(lamp,u,-.103),right,u,f,1.65,.074,.57,light)
 if(t.world===2){
  b.box(shift(tip,right,-side*1.25,u,.059),right,u,f,2.77,.093,.23,side>0?13:6)
  b.beam(shift(p,vecUp,2.62,right,-side*.39),shift(p,vecUp,7.44,right,-side*.81),.14,.11,side>0?13:6)
 }
}
function cableBridge(t,b,s,size){
 const {p,f,right}=frame(t,s)
 const w=t.world,night=w===2,col=night?2:w===1?7:w===3?10:3,col2=night?13:w===3?5:6
 // A splayed A-frame over the deck. Each stay joins the moving centreline
 // of the deck at a separate bearing, even on a curved approach.
 for(const side of [-1,1]){
  const base=shift(p,right,side*15.3)
  const top=shift(base,vecUp,size,right,-side*9.56),foot=shift(base,vecUp,-6)
  b.beam(foot,top,2.66,3.8,col)
  b.tube(shift(base,vecUp,-80),foot,3.1,9,10,3.6)
  b.beam(shift(base,vecUp,-3.69),shift(p,vecUp,-3.69),2.64,6.11,9)
  b.beam(shift(foot,f,-1.96),shift(top,f,-1.96),.38,.29,night?col2:1)
  b.beam(shift(foot,f,1.96),shift(top,f,1.96),.26,.2,col2)
  b.box(shift(top,vecUp,.34),right,vecUp,f,2.88,.73,3.83,col)
  b.box(shift(top,vecUp,.86),right,vecUp,f,.56,.47,.77,5)
  for(const z of [-1,1]){
   for(let j=0;j<12;j++){
    const ss=s+z*(24+j*6.28)
    if(ss>t.total+76||ss<-86||t.impact&&ss>t.open-3)continue
    if(t.jumps.some(r=>ss>r.pos-5&&ss<r.end+5))continue
    const a=foot.clone().lerp(top,.515+.042*j).addScaledVector(f,z*1.5)
    const target=point(t,ss,side*13.26,.37)
    const footWay=shift(target,vecUp,-.7)
    if(a.clone().sub(target).length()>102)continue
    const joint=night?a.clone().lerp(target,.82):target
    b.tube(a,joint,.098,col===7?3:12,6,night?.079:.068,1,false)
    b.tube(footWay,shift(target,vecUp,.29),.263,col,6,.18)
    b.box(shift(target,vecUp,-.91,right,-side*.49),right,vecUp,f,2.5,1.1,.83,9)
    if(night)b.tube(joint,target,.079,side>0?13:6,6,.074,1,false)
   }
  }
 }
 b.box(shift(p,vecUp,size*.72),right,vecUp,f,16.59,1.24,2.71,col)
 b.box(shift(p,vecUp,size*.72-.63),right,vecUp,f,16.52,.149,2.84,col2)
}
export function addStructures(scene,L,t,maps,lang){
 const signs=graphics(lang,t.impact)
 const mat=shader(L,mvs,mfs,{signs:U(signs),pattern:U(maps.asphalt)})
 const bodies=new Batch(),details=new Batch(),hero=new Batch(),placards=new Batch()
 let spans=t.impact?[[-93,t.open]]:segments(t)
 for(const [a,end] of spans){
  rails(t,bodies,details,a,end)
  for(let s=Math.ceil(a/32)*32;s<end;s+=32){
   if(t.checks.some(c=>abs(c-s)<5))continue
   if(t.world===2||s<61||s>t.total-66||(s%128===0&&t.world!==3)){
    for(const d of [-1,1])if(t.world===2||s<69||d===(s%64?-1:1))lightPost(t,details,s,d)
   }
  }
 }
 if(t.impact){gate(t,hero,22,0);backlot(t,hero,details)}
 else t.checks.forEach((s,j)=>gate(t,hero,s===0?(t.hyper?42:22):s,j))
 for(const s of t.impact?[-26,-7,11,33]:[-26,-7,11,33,t.total-16,t.total+16]){
  for(const side of [-1,1])banner(t,placards,s,side,s===-7||s===33?19:s===11?20:21,15.34,1.44,1.57)
 }
 for(const e of t.bends){
  for(let s=e.s+14;s<e.end-7;s+=e.tight?30:42){
   if(t.checks.some(c=>abs(c-s)<13))continue
   banner(t,details,s,-e.sign,e.sign>0?23:22,12.6,1.68,1.97)
  }
  for(const n of [50,100]){
   const s=e.s-n+12
   if(s<44||t.jumps.some(j=>s>=j.pos-15&&s<=j.end+3)||t.checks.some(c=>abs(c-s)<6)||abs(at(t.curve,s))>.002)continue
   banner(t,details,s,e.sign,n===50?26:25,1.47,1.31,1.71)
  }
 }
 for(const j of t.jumps){
  for(const d of [-1,1])banner(t,details,j.pos-17,d,29,12,1.26,1.57)
 }
 for(const j of t.pads){
  let s=j.pos-7
  if(s<41||abs(at(t.curve,s))>.003||t.checks.some(c=>abs(c-s)<13))continue
  banner(t,placards,s,j.x<0?-1:1,28,10.67,1.19,1.57)
 }
 if(t.impact){
  if(!t.world||t.world===2)cableBridge(t,hero,68,34)
 }else if(!t.world||t.world===2){
  cableBridge(t,hero,[87,74,78][t.level],t.world===2?71:52)
  cableBridge(t,hero,t.total-58,44)
 }else if(t.world===3)cableBridge(t,hero,t.total-58,62)
 for(const [batch,probe] of [[bodies,true],[details,false],[hero,true]]){
  mesh(scene,batch.geometry(),mat,true,probe)
 }
 scene.userData.boards=mesh(scene,placards.geometry(),mat,true,false)
 return signs
}

// The transverse lanes enter through covered bays. Their piers stay
// outside the car paths and the two long rails leave the runway clear.
function backlot(t,b,d){
 const X=vec(1,0,0),Y=vecUp,Z=vec(0,0,1)
 const p=(x,s,y)=>vec(x,t.deck+y,-s)
 const box=(a,x,s,y,w,depth,h,mat,ao=1)=>a.box(p(x,s,y),X,Y,Z,w,h,depth,mat,ao)
 const bright=t.world===2?magenta:amber,cold=t.world===3?amber:ice
 const left=t.open,right=t.total,length=right-left,middle=.5*(left+right),reach=t.width+5
 box(b,0,middle,-1.23,reach*2,length,2.4,concrete)
 for(const side of [-1,1]){
  const far=side>0
  const stop=far?right:left-1
  const sgn=far?1:-1
  const R=X.clone().multiplyScalar(sgn)
  const sections=far?[[0,reach*2]]:[[-(reach+12)*.5,reach-12],[(reach+12)*.5,reach-12]]
  for(const [x,w] of sections){
   box(b,x,stop,.18,w,2,2.4,concrete)
   box(b,x,stop,1.43,w+.1,2.14,.29,carbon)
   box(d,x,stop,1.65,w,2.18,.086,bright)
   const m=round(w/14)
   for(let j=0;j<m;j++){
    const u=x-w/2+w*(j+.5)/m
    face(d,p(u,stop-1.024*sgn,.72),R,Y,w/m-.072,.97,j%3===0?21:20)
    box(d,u-w/m*.5,stop,2.39,.14,.21,2.37,steel)
   }
   for(const y of [2.28,3.39])box(d,x,stop,y,w,.08,.08,steel)
  }
  const edge=side*(reach-6.7),B=Z.clone().multiplyScalar(side)
  box(b,edge+side*7.1,middle,2.56,2,length+1,8.3,carbon)
  box(b,edge+side*1.6,middle,6.42,14,length+1,1.12,steel)
  box(b,edge+side*1.6,middle,7.2,15,length+1,.51,carbon)
  box(b,edge+side*1.6,middle,8.35,12.4,length+1,2.43,glass)
  box(b,edge+side*1.6,middle,9.79,15.2,length+1,.44,white)
  box(d,edge-side*5.45,middle,5.91,.121,length,.182,cold)
  for(let j=0;j<7;j++){
    const s=left+length*(j+.5)/7
    face(d,p(edge-side*5.51,s,6.6),B,Y,length/7-.08,1.07,j%2?19:side<0?22:23)
    for(let k=0;k<4;k++)box(d,edge-side*4.74,s-length*(.5-k/4)/7,8.4,.15,.166,2.24,steel)
  }
  for(const s of [left+1,left+17,...t.spec.lanes.map(a=>a[0]+t.run+4.4),right-1]){
   box(b,edge,s,3.06,2.8,1.1,6.12,concrete)
   box(d,edge-side*1.48,s,2.82,.14,.51,5.6,bright)
  }
  for(let j=0;j<7;j++){
   const x=side*(14.2+j*8.15)
   box(b,x,right+5.9,3.05,7.95,8.15,5.86,glass)
   box(b,x,right+5.9,6.05,8.22,8.43,.34,steel)
   box(b,x,right+5.9,1.91,8.1,8.32,3.63,carbon)
   box(d,x,right+1.6,4.14,8.0,.172,.12,cold)
   for(const dx of [-3.88,-1.9,0,1.9])box(d,x+dx,right+1.78,4.71,.122,.23,2.33,steel)
  }
  for(const [x,s,h] of [[15.8,right+1.4,13],[37.6,right+4,18],[45,left+2,17],[16.4,left-1.6,9.4]]){
   const u=side*x
   d.tube(p(u,s,0),p(u,s,h),.285,steel,8,.139)
   box(d,u,s,h,5.14,1.27,1.75,black)
   for(const orient of [-1,1])for(let i=0;i<8;i++){
    box(d,u+((i%4)-1.5)*1.21,s+.655*orient,h+(i<4?-.36:.36),.94,.09,.55,light)
   }
  }
 }
 for(const x of [-10.93,10.93]){
  box(b,x,right+3.1,4.81,1.45,3.52,10.1,black)
  box(d,x,right+1.3,4.52,.46,.24,7.19,bright)
 }
 box(b,0,right+2.7,9.32,30.34,2.81,3.82,carbon)
 box(d,0,right+2.7,11.31,30.53,2.93,.137,bright)
 box(d,0,right+2.7,7.42,30.53,2.93,.104,bright)
 face(b,p(0,right+1.274,9.3),X,Y,29.3,2.92,17)
 face(b,p(0,right+1.274,5.77),X,Y,20.72,1.74,19)
}
