// Lights are evaluated in linear space. A facade has stable per-room colours,
// recessed glass, occasional dark floors and a limited lit perimeter.
import * as T from 'three'
import {vec,random,clamp,ease,mix,shader,mesh,U,common} from './lights.mjs'
import {frame,shift,Batch,vecUp,roadLength} from './path.mjs'
import {field,noise} from './heights.mjs'
const {abs,sin,cos,min,max,sqrt,floor,ceil,PI,exp}=Math
const cityVS=`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 attribute vec4 tag;
 void main(){
  props=tag;
  p=position;n=normal;tc=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`
const cityFS=common+`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 vec3 accent(float k){
  if(k<.20)return vec3(.092,1.56,2.9);
  if(k<.37)return vec3(.073,.37,2.96);
  if(k<.51)return vec3(2.4,.09,.69);
  if(k<.67)return vec3(.94,.38,2.6);
  if(k<.90)return vec3(1.,1.45,1.96);
  return vec3(2.4,.83,.14);
 }
 // Cast through the window into an office in local room coordinates.
 // Group two or three panes per room so partitions, the back wall and
 // ceiling fixtures move independently from the front mullions.
 float interior(vec3 eye,vec3 normal,float handed,vec2 size,float width,
       vec2 grid,float roomKey,float variant,float softness){
   vec3 tangent=vec3(-normal.z,0.,normal.x)*handed;
   vec2 glass=fract(grid/vec2(width,1.));
   vec3 size3=vec3(size.x*width,size.y,3.8+3.1*variant);
   vec3 ray=vec3(-dot(eye,tangent),-eye.y,max(.035,dot(eye,normal)))/size3;
   vec2 exitTime=abs(step(vec2(0.),ray.xy)-glass)/max(abs(ray.xy),vec2(.00003));
   float atZ=1./ray.z;
   float t=min(atZ,min(exitTime.x,exitTime.y));
   vec3 uvw=clamp(vec3(glass,0.)+ray*t,0.,1.);
   float side=1.-smoothstep(.0,.21,min(uvw.x,1.-uvw.x));
   float ceiling=smoothstep(.95,1.,uvw.y);
   float fixtures=1.-smoothstep(.038,.063+softness,abs(fract(uvw.z*2.)-.53));
   fixtures*=smoothstep(.08,.14+softness,min(uvw.x,1.-uvw.x));
   float back=smoothstep(.89,.99,uvw.z);
   float wall=.39+.46*uvw.y+.11*uvw.z;
   wall-=side*.17+.21*(1.-smoothstep(.14,.37,uvw.y));
   float door=(1.-smoothstep(.095,.12+softness,abs(uvw.x-.28-.42*roomKey)))*(1.-smoothstep(.54,.65,uvw.y));
   wall*=1.-door*back*.56;
   float light=wall+.15*ceiling+ceiling*fixtures*(1.9+1.6*variant);
   float blinds=1.-smoothstep(.35,.38+softness,glass.y-.56*roomKey);
   return mix(light*(.47+.53*blinds),.18+.28*light,step(.83,variant));
 }
 void main(){
  vec3 norm=normalize(n),v=cameraPosition-p;
  float d=length(v);v/=d;
  float id=props.x,seed=props.y;
  vec3 glow=accent(props.z),lit;
  if(id<1.){
   vec3 tint=mix(vec3(.026,.045,.089),vec3(.11,.16,.22),seed);
   float style=floor(seed*5.);
   vec2 dims=vec2(1.82+seed*1.1,3.56+.57*seed);
   vec2 grid=tc/dims;
   vec2 cell=floor(grid)+vec2(71.,88.)*seed;
   vec2 q=fract(grid);
   vec2 fw=max(vec2(.01),fwidth(grid)*.55);
   vec2 frame=vec2(style==3.?.05:.024,style==1.?.076:style==4.?.188:.134);
   vec2 bars=smoothstep(frame-fw,frame+fw,.5-abs(q-.5));
   float pane=bars.x*bars.y;
   float on=rng(cell);
   float floors=rng(vec2(cell.y,seed));
   float offices=rng(floor(cell*vec2(.36,1.)));
   float nightShift=smoothstep(.22,.62,offices+floors*.17)*step(.18,on)*step(.17,floors);
   float ypix=.34+.66*smoothstep(.25,.97,q.y);
   float detail=(1.-smoothstep(82.,163.,d))*(1.-smoothstep(.054,.138,max(fw.x,fw.y)));
   if(detail>.002&&quality>.5&&isProbe<.5){
     float width=style==3.?2.:3.;
     vec2 room=floor(grid/vec2(width,1.))+seed*134.;
     float key=rng(room),variable=rng(room+12.);
     float inRoom=interior(v,norm,id<.1?1.:-1.,dims,width,grid,key,variable,max(fw.x,fw.y));
     ypix=mix(ypix,inRoom,detail*.93);
     float shades=.32+.68*smoothstep(.22,.62,offices+floors*.17);
     float blinds=1.-smoothstep(.29+.57*on,.38+.57*on,q.y);
     float litRoom=step(.16,key)*step(.15,floors)*shades;
     nightShift=mix(nightShift,litRoom*(.39+.61*blinds),detail*.91);
     on=mix(on,.39*key+.47*variable+.14*on,.74*detail);
   }
   vec3 lamp=mix(vec3(1.51,.83,.365),vec3(.344,.645,1.12),smoothstep(.17,.61,seed+on*.29));
   if(seed>.80)lamp=mix(lamp,glow,.48);
   float fres=pow5(1.-SAT(dot(v,norm)));
   vec3 reflection=skyLight(reflect(-v,norm),4.);
   lit=tint*(.31+.46*SAT(norm.y))*(.36+.84*pane);
   lit+=reflection*(.014+.14*fres)*pane;
   float ledge=(1.-smoothstep(.015,.056+fw.y,abs(q.y-frame.y)))*detail;
   lit+=tint*(ledge*.36+smoothstep(.36,.99,fres)*.42)*vec3(.69,.81,1.);
   lit+=lamp*pane*nightShift*on*ypix*(.16+.86*floors);
   float edge=min(tc.x,props.w-tc.x);
   if(style==2.||style==4.)lit+=glow*(1.-smoothstep(.073,.28,edge))*.73;
   if(style==3.)lit+=glow*.52*(1.-smoothstep(.06,.27,abs(mod(tc.y,19.)-18.7)));
   if(style==1.&&on<.24)lit*=.67;
   lit+=glow*.021*(.37+.63*cos(tc.y*.059));
  }else if(id<2.)lit=glow*(.71+.1*sin(lightClock+seed));
  else if(id<3.)lit=vec3(.059,.087,.133)*(.46+.25*dot(norm,sun));
  else if(id<4.)lit=vec3(3.2,.048,.015)*smoothstep(.23,.71,sin(lightClock*3.1+seed*6.28));
  else lit=vec3(.21,.41,.83);
  lit*=.48+.52*smoothstep(-13.,7.,p.y);
  gl_FragColor=vec4(fogged(lit,p),1.);
 }`
const A=vec(1,0,0),B=vec(0,0,-1),Y=vecUp
function office(b,p,w,d,h,angle,rnd){
 const right=vec(cos(angle),0,sin(angle)),f=vec(sin(angle),0,-cos(angle))
 const seed=rnd(),hue=rnd()
 function block(foot,w,d,h,style){
  const pos=shift(foot,Y,h),loft=shift(pos,Y,.27)
  for(const [x,z,r,q,W] of [[0,d/2,right,f,w],[0,-d/2,right,f.clone().negate(),w],[w/2,0,f,right,d],[-w/2,0,f,right.clone().negate(),d]]){
   const a=shift(foot,right,x,f,z,r,-W/2),c=shift(a,r,W),u=shift(a,Y,h),v=shift(c,Y,h)
   const reversed=q.clone().cross(Y).dot(r)<0
   b.quad(a,c,v,u,reversed?.25:0,q,style,hue,W,W,h)
   if(seed>.26)b.quad(u,v,shift(v,Y,.46),shift(u,Y,.46),1,q,seed,hue)
  }
  b.box(loft,right,Y,f,w,.52,d,2)
  return pos
 }
 const s=block(p,w,d,h,seed)
 let roof=s
 if(h>102||rnd()>.79){
  roof=block(shift(s,Y,.56),w*.73,d*.69,h*.112,(seed+.03)%1)
  if(h>90){
   const top=shift(roof,Y,h*.147+2.7)
   b.tube(roof,top,.33,2,6,.12)
   b.tube(top,shift(top,Y,.85),.41,3,6,.27,seed)
  }
 }
 if(seed<.34){
  const pos=shift(s,right,.17*w,Y,2)
  b.box(pos,right,Y,f,w*.33,3.9,d*.44,2)
 }
}
export function buildCity(t,scene,L){
 const rnd=random(707+t.index),data=field(t,9,293),{nx,nz,x0,z0,step}=data
 const b=new Batch(),monuments=new Batch()
 let k=0
 for(let x=x0*step+22;x<(x0+nx)*step-12;x+=46){
  for(let z=z0*step+18;z<(z0+nz)*step-13;z+=46){
    const X=x+rnd()*8,Z=z+rnd()*8,d=data.dist(X,Z)
    if(d<48||rnd()<.17||noise(X*.006+5.61,Z*.007+9.47)<.27)continue
    let h=40+noise(X*.014,Z*.011)*164*rnd()**1.43
    if(X<0&&abs(Z)<164)h*=.44
    if(d<79)h*=.61
    if(d>176)h+=59
    const base=vec(X,-22,Z)
    office(b,base,19+rnd()*16,18+rnd()*17,h,rnd()>.74?.176:0,rnd)
    b.box(shift(base,Y,5.25),A,Y,B,41,12.34,41,2)
    k++
  }
 }
 for(const s of [-36,140,t.total-117,t.total+34]){
  const side=s===140?1:-1
  const {p,f,right}=frame(t,s)
  const base=shift(p,right,side*46)
  if(data.dist(base.x,base.z)<33)continue
  base.y=-18
  // Harbour control spire with three illuminated observation decks.
  const height=s===140?123:87
  const cap=shift(base,Y,height)
  monuments.tube(base,cap,3.46,2,14,2.56)
  for(const [h,r] of [[.62,10.48],[.75,8.94],[.89,6.12]]){
    const q=shift(base,Y,h*height)
    monuments.tube(q,shift(q,Y,4),r*.69,2,18,r)
    monuments.tube(shift(q,Y,4),shift(q,Y,4.76),r,1,18,r*.99)
    monuments.tube(shift(q,Y,4.84),shift(q,Y,7),r*.95,4,18,r*.83)
  }
  monuments.tube(cap,shift(cap,Y,31),1.6,2,7,.16)
  monuments.tube(shift(cap,Y,30),shift(cap,Y,31.9),.61,3,7,.5)
 }
 const mat=shader(L,cityVS,cityFS)
 mesh(scene,b.geometry(),mat,false,true)
 mesh(scene,monuments.geometry(),mat,true,true)
 return data
}
