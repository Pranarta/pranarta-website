// Deterministic ridged terrain. A distance field carved around the road keeps
// the whole ribbon, including the recovery lanes, clear of the cliff faces.
import * as T from 'three'
import {caldera} from './caldera.mjs'
import {carvedStone,windFarm} from './mesa.mjs'
import {vec,random,clamp,ease,mix,shader,mesh,U,common} from './lights.mjs'
import {elevation,point,frame,ground,roadLength} from './path.mjs'
import {at} from './course.mjs'
const {abs,sin,cos,min,max,sqrt,floor,ceil,PI,exp}=Math
const n2=new Float32Array(65536)
const rd=random(3403)
for(let i=0;i<n2.length;i++)n2[i]=rd()
export function noise(x,z){
 const a=floor(x),b=floor(z),u=x-a,v=z-b,i=(a&255)+(b&255)*256
 const l=((a+1)&255)+(b&255)*256
 const k=u*u*(3-2*u)
 return mix(mix(n2[i],n2[l],k),mix(n2[(i+256)&65535],n2[(l+256)&65535],k),v*v*(3-2*v))
}
const ridge=(x,z)=>1-abs(noise(x,z)*2-1)
export function field(t,step=5,margin=259){
 const width=ceil((Math.max(...t.wx)+margin)/step),x0=floor((Math.min(...t.wx)-margin)/step)
 const depth=ceil((95-Math.min(...t.wz)+margin)/step),z0=floor((-Math.max(...t.wz)-margin)/step)
 const nx=width-x0+1,nz=depth-z0+1
 const D=new Float32Array(nx*nz).fill(192*192)
 const heights=new Float32Array(nx*nz)
 const station=new Float32Array(nx*nz),side=new Int8Array(nx*nz)
 const w=t.world
 const radius=ceil(192/step)
 for(let s=-93;s<=roadLength(t);s+=4){
  const px=at(t.wx,s),pz=-at(t.wz,s)-min(0,s),h=at(t.heading,s),c=cos(h),sn=sin(h)
  const rx=Math.round(px/step)-x0,rz=Math.round(pz/step)-z0
  for(let j=rz-radius;j<=rz+radius;j++){
   const dz=(z0+j)*step-pz
   let id=j*nx+rx-radius
   for(let i=rx-radius;i<=rx+radius;i++,id++){
    const dx=(x0+i)*step-px
    const axis=t.impact&&s>=t.open-3&&s<=t.total+4?max(0,abs(dx)-t.width):dx
    const dist=axis*axis+dz*dz
    if(dist>=D[id])continue
    D[id]=dist;station[id]=s;side[id]=Math.sign(dx*c+dz*sn)
   }
  }
 }
 for(let j=0,k=0;j<nz;j++){
  const z=(z0+j)*step
  for(let i=0;i<nx;i++,k++){
   const x=(x0+i)*step,d=D[k]=sqrt(D[k])
   const s=station[k],dir=side[k],grade=elevation(t,s),zone=ease(145,192,d)
   const big=noise(x*.006+5.73+t.index,z*.006-4.1)
   const valley=noise(x*.012+t.index*12+111,z*.0114+82.6)
   const v1=ridge(x*.016+8.9,z*.017+9.34),v2=ridge(x*.042,z*.047+6.46),v3=ridge(x*.113,z*.141)
   const h1=big*67+valley*39+v1*18+v2*6+v3*3-72
   let gap=0
   for(const a of t.jumps)if(s>a.pos-51&&s<a.end+52){
    gap=ease(a.pos-51,a.pos-9,s)*(1-ease(a.end+9,a.end+52,s))
    break
   }
   let mass=big*1.12+valley*.51+v1*.16+v2*.082+v3*.048
   let y=0
   if(w===0){
    // Ledges alternate with ravines. Put the bridge on its own exposed spur.
    const sector=s<94?(dir<0?.95:.13):.49+.46*sin(s*.015-1.6)*dir
    const close=ease(14,86,d)
    const hill=mix(-34,4,ease(.17,.79,sector))
    const rockMass=mix(-48,52,ease(.48,1.31,mass))
    const glen=hill+rockMass*.91+valley*19+v1*14+v2*4-12
    y=mix(-39,grade+glen,ease(13,25,d))*.51+mix(-28,grade+glen,close)*.49
    y+=ease(26,144,d)*(h1*.63+11)+v3*1.8
    if(s<100&&dir===-1)y=max(y,-27+ease(14,56,d)*(45+v1*10+12*valley))
    if(gap)y-=45*gap*(1-ease(26,100,d))
    y=mix(y,-11+h1,zone)
    y=min(y,grade-2+max(0,d-17)*1.62)
    const hollow=(1-ease(112,188,d))*ease(12,65,d)*ease(.25,.68,valley+.16*sin(z*.049))
    y-=hollow*(14.+Math.max(y,0)*.43)
    y=mix(y,y*.53-11.2,ease(-26,18,y))
    y+=max(0,v3-.34)*6.82*ease(20,33,d)
   }else if(w===1){
    const base=mass+.11*sin(s*.016+1.93)*dir*(1-zone)
    const dome=ease(.738,1.095,base)*47+ease(.98,1.265,base)*29
    const mesa=dome*.59+Math.floor(dome/13)*5.35
    y=-46+v3*3.1+v2*7+valley*16+mesa
    y+=ease(62,147,d)*18
    y=mix(grade-37,y,ease(10,32,d))
    if(gap)y-=39*gap*(1-ease(20,66,d))
    y=min(y,grade-2+max(0,d-17)*2.12)
   }else{
    const out=max(0,.5+.51*dir*sin(s*.022-.053))*(1-zone)
    let top=(mass-1.02)*129+out*42+v3*4.86+v2*8.15
    y=mix(grade-38,top,ease(12,40,d))
    y+=ease(62,160,d)*9
    const cone=[-.224,.124,-.313][t.level]
    const open=1-ease(.28,1.17,abs(Math.atan2(sin(at(t.heading,s)-cone),cos(at(t.heading,s)-cone))))
    y=mix(y,y*.48-24,ease(20,66,d)*open)
    y=min(y,66+v1*15+v3*3)
    if(gap)y-=39*gap*(1-ease(20,66,d))
    y=min(y,grade-1.85+max(0,d-17)*1.65)
   }
   heights[k]=min(y,mix(grade-5,200,ease(16,28,d)))
  }
 }
 // Suppress isolated needles where two sections are equidistant from
 // the same piece of ground. Keep the carved road channel untouched.
 if(w!==2){
  const copy=new Float32Array(heights.length)
  for(let pass=0;pass<(w===0?1:3);pass++){
   copy.set(heights)
   for(let j=1;j<nz-1;j++)for(let i=1;i<nx-1;i++){
    const k=j*nx+i,h=copy[k],d=D[k]
    const mean=(copy[k-1]+copy[k+1]+copy[k-nx]+copy[k+nx])*.25
    const a=abs(mean-h)
    const smoothing=.32+.66*ease(2,10,a)
    heights[k]=mix(h,mean,smoothing*(mean<h?1:ease(20,35,d)))
   }
  }
 }
 function lookup(arr,x,z){
  const i=x/step-x0,j=z/step-z0,a=floor(i),b=floor(j),k=b*nx+a
  if(a<0||b<0||a>=nx-1||b>=nz-1)return -100
  return mix(mix(arr[k],arr[k+1],i-a),mix(arr[k+nx],arr[k+nx+1],i-a),j-b)
 }
 return {nx,nz,x0,z0,step,D,station,heights,Y:(x,z)=>lookup(heights,x,z),dist:(x,z)=>lookup(D,x,z)}
}

const mountainVS=`
 varying vec3 p,n,rel;
 varying float shade;
 attribute float occ;
 uniform float infinite;
 uniform vec3 focusP;
 void main(){
  rel=position;
  p=position+infinite*vec3(focusP.x*.964,focusP.y*.25,focusP.z*.964);
  n=normal;shade=occ;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`
const mountainFS=common+`
 varying vec3 p,n,rel;
 varying float shade;
 uniform sampler2D rocks,baseMap;
 uniform float infinite;
 void main(){
  vec3 norm=normalize(n);
  if(dot(norm,cameraPosition-p)<0.)norm=-norm;
  vec3 dir=p-cameraPosition;
  float d=length(dir);dir/=d;
  vec3 pp=rel;
  float steep=1.-norm.y;
  vec3 face=pow(abs(norm),vec3(3.));
  face/=dot(face,vec3(1.));
  float scale=mix(.064,.013,infinite);
  vec2 ux=pp.zy*vec2(scale,-scale),uz=pp.xy*vec2(scale,-scale),uy=pp.xz*scale;
  vec3 mx=texture2D(rocks,ux).rgb,my=texture2D(baseMap,uy).rgb,mz=texture2D(rocks,uz).rgb;
  vec3 tex=mx*face.x+my*face.y+mz*face.z;
  vec3 big=texture2D(rocks,(ux*.21+uz*.157)).rgb;
  vec3 detail=texture2D(baseMap,vec2(pp.x+pp.z*.34,pp.y-pp.z*.75)*scale*2.83).rgb;
  float rough=SAT(tex.x*.68+big.r*.46+detail.r*.29-.2);
  float mask=valueNoise(pp.xz*.023)*.65+valueNoise(pp.xz*.14)*.23+tex.x*.12;
  float flecks=1.-smoothstep(.2,.8,valueNoise((pp.xz+pp.y*.3)*.52));
  vec3 rockAlbedo=vec3(.163,.158,.15)*(.03+rough*2.15);
  vec3 albedo=rockAlbedo;
  float snow=0.;
  vec3 e=vec3(0.);
  if(region==0.){
   vec3 moss=mix(vec3(.051,.092,.032),vec3(.22,.228,.076),mask)*(.45+detail.x);
   float green=SAT((norm.y-.62)*2.84+.87*(mask-.6))*(1.-infinite*.78)*(1.-smoothstep(45.,108.,pp.y));
   albedo=mix(rockAlbedo,moss,green);
   float level=pp.y+norm.y*61.+(mask-.5)*68.+(rough-.5)*87.+flecks*6.;
   snow=smoothstep(128.,169.,level+infinite*22.);
   // Rock ribs break through the glacier on steep and wind-swept faces.
   float ridge=rough*.72+valueNoise(pp.zy*.021+pp.x*.017)*.34+flecks*.08;
   float bed=smoothstep(.22,.69,norm.y+.72*(ridge-.6));
   snow*=mix(.12,1.,bed);
   albedo=mix(albedo,vec3(.82,.87,.94)*(.6+rough*.8),snow);
   float trees=smoothstep(.22,.35,mask)*(1.-smoothstep(.48,.63,mask));
   albedo=mix(albedo,vec3(.022,.055,.029)*(.54+flecks*.78),trees*green*(1.-snow));
  }else if(region==1.){
   float strata=pp.y+.63*mask+4.*sin(pp.x*.025+pp.z*.006);
   float band=sin(strata*.55)*.34+.5+.12*sin(strata*2.3)+.085*sin(strata*6.);
   albedo=mix(vec3(.34,.075,.029),vec3(.51,.21,.091),band);
   albedo*=.35+rough*1.24;
   albedo=mix(albedo,vec3(.59,.329,.135)*(.68+mask*.5),smoothstep(.54,.91,norm.y));
  }else{
   albedo=vec3(.073,.067,.078)*(.15+rough*1.4);
   // Incandescent rivulets follow the slope down to the sea of lava.
   // Their hot cores narrow into irregular crusts on flatter shelves.
   vec3 rock=pp*mix(1.,.181,infinite);
   float course=dot(rock.xz,vec2(.027,.018));
   float s1=valueNoise(vec2(course*1.65,rock.y*.070+8.));
   float s2=valueNoise(vec2(course*4.8,rock.y*.199+19.));
   float s3=valueNoise(rock.xz*.31+rock.y*.42);
   float channel=course+.205*s1+.084*s2+.033*s3+.04*(tex.r-.52);
   float key=rng(vec2(floor(channel),32.));
   float cut=abs(fract(channel)-.5);
   float melt=smoothstep(.15,.55,key)*smoothstep(.17,.61,s1+.38*s2);
   melt*=1.-smoothstep(.46,.93,norm.y);
   float river=.52+.84*valueNoise(vec2(course*20.,rock.y*.53+lightClock*1.15));
   float width=.013+.034*s2;
   float core=1.-smoothstep(.002,width,cut);
   float rim=exp(-19.*cut);
   float incandescent=.43+1.31*river;
   e=melt*(vec3(3.43,.327,.019)*core*incandescent+vec3(.72,.048,.009)*rim);
   e+=vec3(.134,.014,.003)*exp(-25.*cut);
   e+=vec3(.68,.148,.014)*(1.-smoothstep(-29.,-14.,pp.y));
  }
  vec3 disturb=vec3(tex.y-.5,tex.z-.5,detail.y-.5);
  norm=normalize(norm+disturb*(1.31-snow*.87));
  float sh=infinite>.5?1.:d>101.?skyline(p,norm):shadow(p,norm);
  vec3 lit=albedo*(diffuseLight(norm,sh)+headlights(p))*shade+e;
  if(infinite<.5){

   lit=fogged(lit,p);
  }else{
   if(region==0.){
    float facing=SAT(.40+.55*dot(norm,sun));
    lit*=mix(vec3(.45,.55,.72),vec3(.98,.985,.99),facing);
    lit*=.76+.38*rough;
   }
   float k=SAT(dot(dir,sun));
   vec3 air=haze+sunlight*(pow(k,14.)*.154+pow(k,37.)*.211);
   float mist=clamp(.21+(d-610.)*.00031-.12*SAT(pp.y*.008),.139,.58);
   lit=mix(lit,air,mist);
   lit=mix(lit,air,(1.-smoothstep(.022,.20,dir.y))*.72);
  }
  gl_FragColor=vec4(lit,1.);
 }`
function gridGeometry(W,H,positions,shade,step=1){
 const g=new T.BufferGeometry(),idx=[]
 const width=W+1
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const a=j*width+i,b=a+1,c=a+width,d=c+1
  if((i+j)%2)idx.push(a,c,b,c,d,b)
  else idx.push(a,c,d,a,d,b)
 }
 g.setAttribute('position',new T.BufferAttribute(positions,3))
 g.setAttribute('occ',new T.BufferAttribute(shade,1))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}
function nearLand(geo,w,scene,mat,quality){
 const {nx,nz,x0,z0,step,D,heights}=geo
 const chunk=42
 for(let j=0;j<nz-1;j+=chunk)for(let i=0;i<nx-1;i+=chunk){
  const W=min(nx-i-1,chunk),H=min(nz-j-1,chunk)
  let closest=200
  for(let b=0;b<=H;b+=3)for(let a=0;a<=W;a+=3)closest=min(closest,D[(j+b)*nx+i+a])
  if(closest>183)continue
  const p=new Float32Array((W+1)*(H+1)*3),occ=new Float32Array(p.length/3)
  for(let b=0,k=0;b<=H;b++)for(let a=0;a<=W;a++,k++){
   const cell=(j+b)*nx+i+a
   p[k*3]=(i+a+x0)*step
   p[3*k+1]=heights[cell]-ease(153,190,D[cell])*115
   p[3*k+2]=(j+b+z0)*step
   const near=((heights[cell-1]+heights[cell+1]+heights[cell+nx]+heights[cell-nx])*.25-heights[cell])||0
   occ[k]=clamp(.88-near*.057,.37,1.05)
  }
  const o=mesh(scene,gridGeometry(W,H,p,occ),mat,closest<87,true)
  o.userData.terrain=true;o.layers.enable(4)
 }
}
// Distant ridgelines travel only a few percent of the distance of the car,
// so they keep their scale but the foreground still has clear parallax.
function farLand(t,scene,L,mat){
 const W=L.quality.value<1?360:816,H=L.quality.value<1?22:47
 const p=new Float32Array((W+1)*(H+1)*3),occ=new Float32Array(p.length/3)
 const w=t.world,startAngle=Math.atan2(L.sun.value.x,-L.sun.value.z)
 for(let j=0,k=0;j<=H;j++)for(let i=0;i<=W;i++,k++){
  const angle=i/W*2*PI,s=j/H,d=331+1304*s
  const x=d*sin(angle),z=-d*cos(angle)
  const shift=t.index*1.32
  const a=ridge(x*.002+shift,z*.002-8.3),b=ridge(x*.0041-36,z*.0058+shift)
  const c=ridge(x*.019+5,z*.014),e=ridge(x*.047,z*.041-7.5)
  let silhouette=max(0,.57+.31*sin(angle*4+1.79)+.18*cos(angle*8+shift))
  const light=1-max(0,cos(angle-startAngle))**28
  let peak=0
  if(w===0){
   peak=(.127+.19*silhouette)*(.40+.65*light)
   peak*=.14+.66*a*a+.21*b+.16*c+.054*e+.039*ridge(x*.093,z*.091+7)
   peak*=.46+.47*abs(sin(s*8))+.24*s
  }else if(w===1){
   peak=(.024+.088*silhouette+.085*a+.023*b)*(.41+.46*light)
   peak=Math.round(peak*37)/37+c*.017+e*.006
  }else{
   const axis=[-.224,.124,-.313][t.level]
   const cone=max(0,1-abs(Math.atan2(sin(angle-axis),cos(angle-axis)))*1.45)
   peak=(.054+.11*silhouette+.17*a+.067*b+.031*c+.015*e)*(.38+.45*light)
   peak*=1.-cone*.79
  }
  p[3*k]=x;p[k*3+1]=mix(-116,d*peak,ease(0,.183,s));p[3*k+2]=z
  occ[k]=.65+.24*b+.15*c
 }
 const g=gridGeometry(W,H,p,occ)
 const obj=mesh(scene,g,mat,false,true);obj.frustumCulled=false;obj.renderOrder=3
}
export function addTerrain(scene,L,t,maps){
 if(t.world===2)return null
 const data=field(t,L.quality.value===0?7:4.65)
 const mat=infinite=>shader(L,mountainVS,mountainFS,{rocks:U(t.world===1?maps.sand:maps.cliff),baseMap:U(maps.rock),infinite:U(infinite)})
 const shared=mat(0)
 nearLand(data,t.world,scene,shared,L.quality.value)
 if(t.world===1){
  carvedStone(t,scene,L,data,shared)
  data.animate=windFarm(t,scene,L,data)
 }else if(t.world===3)caldera(t,L,scene,maps)
 farLand(t,scene,L,mat(1))
 return data
}
