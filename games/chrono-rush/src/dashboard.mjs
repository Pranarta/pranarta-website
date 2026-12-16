import * as T from 'three'
import {at} from './course.mjs'
import {clamp} from './lights.mjs'
const {cos,sin,PI,round,max,min}=Math
export function dashboard(){
 const canvas=document.createElement('canvas'),W=canvas.width=1024,H=canvas.height=256
 const g=canvas.getContext('2d',{alpha:false})
 const map=new T.CanvasTexture(canvas)
 map.flipY=false;map.anisotropy=4;map.generateMipmaps=true
 const dark='#080e14',pale='#9bc1d0',snow='#f4ffff',gold='#ffbc27',cyan='#2bd6fc'
 let next=-1,last=-1,old=-1
 function label(x,y,t,z,color=snow,weight='800',align='center'){
  g.fillStyle=color;g.textAlign=align;g.textBaseline='middle'
  g.font=weight+' '+z+'px Arial,Helvetica,sans-serif'
  g.fillText(String(t),x,y)
 }
 function arc(x,y,r,a,b,width,color){
  g.lineWidth=width;g.strokeStyle=color;g.beginPath();g.arc(x,y,r,a,b);g.stroke()
 }
 function gauge(x,y,value,size,c){
  const A=.77*PI,D=PI*1.46,b=A+D*value
  arc(x,y,size,A,A+D,12,'#23313e')
  arc(x,y,size,A,b,12,c)
  arc(x,y,size+12,A+D*.895,A+D,6,'#eb4112')
  for(let i=0;i<41;i++){
   const h=A+i*D/40,L=i%5?2.36:5.9
   arc(x,y,size-6-L,h-.012,h+.012,L*1.8,pale)
  }
  g.beginPath();g.moveTo(x,y);g.lineTo(x+cos(b)*(size+3),y+sin(b)*(size+3));g.strokeStyle='#ff4026';g.lineWidth=6;g.stroke()
  arc(x,y,7,0,PI*2,12,snow)
 }
 function update(t,r,time){
  if(time<next&&time>=last&&Math.abs(old-r.s)<6.4)return
  old=r.s;last=time;next=time+.062
  let v=round(r.v*3.6),rpm=r.rpm||0
  g.fillStyle=dark;g.fillRect(0,0,W,H)
  gauge(114,129,min(1,v/290),92,cyan)
  gauge(398,129,min(1,rpm/8200),92,rpm>6650?'#ff4924':gold)
  label(249,84,v,70)
  label(248,130,'km/h',20,pale)
  g.fillStyle='#061320';g.fillRect(357,89,82,80)
  label(398,129,v<=3?'N':r.gear,62,gold)
  label(113,200,'CR',20,cyan)
  label(398,202,'RPM',18,pale)
  for(let i=0;i<8;i++){
   g.fillStyle=rpm>i*852+1390?i>=6?'#eb4024':i>=4?gold:cyan:'#23313e'
   g.fillRect(162+i*24,16,19,10)
  }
  g.save();g.beginPath();g.rect(514,0,510,256);g.clip()
  g.fillStyle='#132738';g.fillRect(514,0,510,256)
  g.lineWidth=1.5;g.strokeStyle='#203647'
  for(let i=0;i<20;i++){
   g.beginPath();g.moveTo(500+i*31,0);g.lineTo(500+i*31,H);g.moveTo(510,i*32);g.lineTo(1024,i*32);g.stroke()
  }
  const s=r.s,a=at(t.heading,s),x=at(t.wx,s),z=at(t.wz,s)
  const project=u=>{
   const dx=at(t.wx,u)-x,dz=at(t.wz,u)-z
   return [762+(dx*cos(a)-dz*sin(a))*1.41,176-(dz*cos(a)+dx*sin(a))*1.41]
  }
  g.lineJoin='round';g.lineCap='round'
  for(const [width,color] of [[37,'#466079'],[28,'#0c1826'],[10,cyan]]){
   g.beginPath()
   for(let i=max(0,s-63);i<=min(t.total,s+235);i+=3)g.lineTo(...project(i))
   g.strokeStyle=color;g.lineWidth=width;g.stroke()
  }
  for(const pad of t.pads){
   if(pad.pos<s-30||pad.pos>s+185)continue
   const [u,v]=project(pad.pos)
   g.fillStyle=gold;g.fillRect(u-11+pad.x,v-6,22,12)
  }
  const nextBend=t.bends.find(b=>b.end>s)
  g.fillStyle='#02101c';g.fillRect(524,10,151,47)
  label(598,37,round(max(0,t.total-s))+' m',32)
  if(nextBend&&nextBend.s-s<160){
   g.fillStyle='#02101c';g.fillRect(889,8,121,54)
   label(948,37,(nextBend.sign===1?'↱ ':'↰ ')+round(max(0,nextBend.s-s)),31,gold)
  }
  g.translate(762+r.x,176)
  g.beginPath();g.moveTo(0,-29);g.lineTo(23,19);g.lineTo(0,9);g.lineTo(-23,19);g.closePath()
  g.fillStyle=snow;g.fill();g.lineWidth=3.5;g.strokeStyle='#0a6175';g.stroke()
  g.restore()
  map.needsUpdate=true
 }
 return {map,update,dispose:()=>map.dispose()}
}
