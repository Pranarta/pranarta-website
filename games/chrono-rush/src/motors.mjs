import * as T from 'three'
import {equipment} from './aero.mjs'
import {driver} from './pilot.mjs'
import {instruments} from './cabin.mjs'
import {parkedBlade,paneUniforms,onGlass,wipers} from './weather.mjs'
import {MeshoptDecoder} from 'meshoptimizer/meshopt_decoder.module.js'
import {U,shader,mesh,vec,asset,clamp,common} from './lights.mjs'

export const vehicles=[
 {name:'Altair R',shape:['Supercar','Supercar'],color:0xffffff,seat:[.345,.954,-.011],length:4.45,axle:2.64,tyre:.34,pitch:1.04,cyl:10},
 {name:'Aster 6',shape:['Coupé sport','Sport coupe'],color:0xffffff,seat:[.34,1.04,-.14],length:4.36,axle:2.46,tyre:.344,pitch:.93,cyl:6},
 {name:'Vesper GT',shape:['Grand tourisme','Grand tourer'],color:0xffffff,seat:[.35,1.057,-.38],length:4.86,axle:2.80,tyre:.356,pitch:1.11,cyl:12},
 {name:'Tornado V8',shape:['Muscle car','Muscle coupe'],color:0xffffff,seat:[.33,1.118,-.18],length:4.88,axle:2.78,tyre:.346,pitch:.79,cyl:8},
 {name:'Orion S',shape:['Berline sport','Sport sedan'],color:0xffffff,seat:[.354,1.18,.023],length:4.82,axle:2.75,tyre:.342,pitch:.89,cyl:6},
 {name:'Brisa RS',shape:['Rallye','Hot hatch'],color:0xffffff,seat:[.361,1.187,.012],length:4.22,axle:2.6,tyre:.325,pitch:1.04,cyl:4},
 {name:'Volta 9',shape:['Électrique','Electric'],color:0xffffff,seat:[.37,1.166,.114],length:4.6,axle:2.92,tyre:.345,pitch:1.24,cyl:8,ev:true},
 {name:'Helios X',shape:['Prototype','Prototype'],color:0xffffff,seat:[.345,.954,-.011],length:4.62,axle:2.64,tyre:.34,pitch:1.17,cyl:12}
]
export const paints=[
 ['#e94917','Cuivre solaire','Solar copper'],['#1268d2','Bleu royal','Royal blue'],['#e3e7e3','Blanc nacré','Pearl white'],
 ['#a10828','Rubis','Ruby'],['#14ad97','Lagune','Lagoon'],['#f5b11c','Safran','Saffron'],['#252933','Graphite','Graphite'],['#955ed5','Améthyste','Amethyst']
]
const materialTable=[
 // reflection and roughness for each trim part. Colour in sRGB.
 [0xffffff,.17,.48],[0x09121b,.068,.25],[0x95abcd,.065,.1],[0xad0214,.095,.24],[0x97100c,.26,.1],[0xdefaff,.19,.3],
 [0x11151c,.16,.28],[0x080c13,.29,.12],[0xf5f2ee,.11,1],[0xffffff,.028,.97],[0xb0b3b6,.245,.88],[0x797c83,.29,.74],[0x292d32,.23,.69],[0x494954,.34,.81],
 [0xf8a817,.3,.28],[0xe61c0c,.32,.27],[0xa3a5a4,.39,.87],[0xffffff,.38,.28],[0xf6faff,.2,.08],[0x60666d,.35,.5],[0xb6b8bf,.27,.68],
 [0x535862,.255,.47],[0x28272a,.89,.02],[0x282a2d,.81,.01],[0x282731,.76,.02],[0x313236,.57,.01],[0x2d2828,.65,.025],[0x383538,.6,0],[0x2b2c31,.82,0],
 [0x92221c,.62,.01],[0xae7247,.61,.006],[0xe8c6a6,.51,.02],[0x70665f,.37,.88],[0x900d16,.27,.28],[0x39020b,.32,.18],[0x0d1117,.185,.3],[0xd0d5df,.12,.66],[0xff691c,.18,.21],[0x704125,.2,.18],
 [0x12141b,.73,.01],[0x262731,.64,.12],[0x080a0b,.85,.02],[0x18202a,.34,.42]
]
const carVS=`
 varying vec3 vP,vN,vLocal;varying vec4 fx;
 attribute vec4 finish;
 #ifdef STUNT
 uniform vec4 dents[3];
 uniform vec3 hub;
 varying float wear;
 #endif
 void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   vP=p.xyz;vLocal=position;vN=mat3(modelMatrix)*normal;
   fx=finish;
   #ifdef STUNT
   wear=0.;
   vec3 drift=vec3(0.);
   for(int a=0;a<3;a++){
     vec4 dent=dents[a];
     if(dent.w<=0.)continue;
     vec3 dir=hub-dent.xyz;
     float d=distance(p.xyz,dent.xyz);
     float k=dent.w*(1.-smoothstep(.0,.79+dent.w*.64,d));
     float fold=sin(dot(position,vec3(16.,21.,9.)))+.44*sin(dot(position,vec3(28.,-13.,26.)));
     drift+=dir/max(length(dir),.12)*k*(.61+.083*fold)+vN*fold*(.073*k);
     wear=max(wear,k*(1.+.11*fold));
   }
   p.xyz+=drift*min(1.,.87/max(.04,length(drift)));
   vP=p.xyz;
   #endif
   gl_Position=projectionMatrix*viewMatrix*p;
 }`
const carFS=common+`
 varying vec3 vP,vN,vLocal;varying vec4 fx;
 uniform sampler2D details,dashMap,rearView;
 #ifdef STUNT
 varying float wear;
 #endif
 uniform float reduced,rearReady;
 uniform samplerCube localEnv;
 uniform vec3 paint;
 uniform float stopLight,ghost,driver,modelIndex,low,livery,kit;
 uniform vec4 swatches[43];
 uniform float metallic[43];
 vec3 atlas(float cell){
   vec2 tc=(vec2(mod(cell,4.),floor(cell*.25))+.002+fract(fx.xy)*.996)*.25;
   return textureGrad(details,tc,dFdx(fx.xy)*.249,dFdy(fx.xy)*.249).rgb;
 }
 // Bounded GGX lobe; use an integrated highlight for very small emitters.
 float lobe(float rough,float nh,float nv,float nl){
   float a=rough*rough;
   float d=sq(nh)*((a*a)-1.)+1.;
   float k=.5*a;
   return (a*a)/(12.566*max(.0000006,d*d)*(nv*(1.-k)+k)*(nl*(1.-k)+k)+.0000003);
 }
 // Beads are evaluated on the actual curved windscreen surface. Their
 // tiny reflected highlights move with the glass rather than the viewport.
 vec4 beads(vec2 metres,vec3 N,vec3 V,float wetness){
   float t=lightClock*(1.-reduced);
   vec2 st=metres*38.;
   vec2 cell=floor(st);
   float a=rng(cell),b=rng(cell+37.);
   float age=fract(t*(.36+a*.19)+b);
   float r=(.026+.122*a*a)*smoothstep(0.,.16,age)*(1.-smoothstep(.77,1.,age))*smoothstep(.02+.46*b,.43+.55*b,wetness);
   vec2 q=fract(st)-vec2(.2+.6*b,.29+.36*a);
   q.y+=(.161-speed*.005)*age;
   q.x-=metres.x*speed*.0026*age;
   q.y*=.82;
   float l=length(q);
   if(l>r+.025||r<.008||a<.32)return vec4(0.);
   float h=1.-smoothstep(r-.018,r+.025,l);
   vec3 tangent=normalize(cross(N,focusR)+vec3(0.,.00001,0.));
   vec3 normal=normalize(N+(focusR*q.x+tangent*q.y)*(.81/max(.01,r)));
   vec3 env=textureLod(localEnv,reflect(-V,normal),2.05).rgb;
   float gleam=pow(SAT(dot(normal,normalize(-focusF+vec3(0.,.6,0.)+V))),36.);
   vec3 lit=env*.83+vec3(.58,.8,1.)*gleam*2.7;
   lit+=vec3(.33,.51,.66)*pow(SAT(dot(normal,V)),21.)*.46;
   float edge=SAT(l/max(.01,r));
   return vec4(lit,h*(.16+edge*.54));
 }
 ${onGlass}
 void main(){
   int i=int(floor(fx.z+.5));
   if(i==43){if(wiping>.5)discard;i=39;}
   if(!gl_FrontFacing&&(i==1||i==2||i==3)&&driver<.5)discard;
   if(i==9){
    bool cabin=abs(vLocal.x)<.24;
    if(driver>.5&&rearReady>.5){
     vec2 st=fx.xy;
     vec2 q=abs(st-.5);
     float mask=cabin?1.-smoothstep(.425,.45,max(q.x,q.y*1.14)):1.;
     if(cabin&&vN.y>.54)mask=0.;
     st=cabin?vec2(.5)+(st-.5)*vec2(.95,.83):
       vec2(vLocal.x>0.?.435+.56*st.x:.565-.56*st.x,.48+(st.y-.5)*.8);
     vec3 rear=texture2D(rearView,st).rgb*vec3(.69,.75,.81)+vec3(.009);
     gl_FragColor=vec4(mix(vec3(.006,.009,.013),rear,mask),1.);
     return;
    }
    if(cabin){gl_FragColor=vec4(.008,.011,.014,1.);return;}
   }
   vec4 base=swatches[i];vec3 albedo=base.rgb;
   float rough=base.a,metal=metallic[i],coat=0.,ao=.11+.89*fx.a;
   vec3 N=normalize(vN),V=normalize(cameraPosition-vP);
   if(dot(N,V)<0.)N=-N;
   float alpha=1.;
   vec3 emission=vec3(0.);
   float shadowing=shadow(vP,N);
   if(i==0){
    albedo=paint;coat=1.;
    if(kit>6.5){
     float edge=abs(vLocal.x)-.29-.108*abs(vLocal.z-.14);
     float cut=smoothstep(.03,.05,edge)*(1.-smoothstep(.173,.183,edge));
     float upper=smoothstep(.57,.84,vLocal.y);
     float side=1.-smoothstep(.11,.119,abs(vLocal.y-.405+.218*(vLocal.z-.18)));
     float doors=1.-smoothstep(.84,1.,abs(vLocal.z));
     float trimLine=1.-smoothstep(.01,.014,abs(edge-.211));
     albedo=mix(albedo,vec3(.008,.015,.022),max(cut*upper,side*doors));
     albedo=mix(albedo,vec3(.814,.75,.559),trimLine*upper*.9);
    }
    if(livery>0.){
     float band=abs(vLocal.x+.28);
     float mask=1.-smoothstep(.059,.064,band);
     mask+=step(.076,band)*(1.-smoothstep(.083,.086,band));
     mask*=smoothstep(.25,.68,N.y);
     albedo=mix(albedo,livery>.5?vec3(.008,.009,.012):vec3(.76,.735,.61),mask*.9);
    }
    float flake=rng(floor(vLocal.xz*1630.+vLocal.y*1980.));
    albedo*=1.+(flake-.5)*.064;
    rough=.255;
   }else if(i==1){
    if(driver>.5){
     if(region!=2.||quality<.5||reduced>.5||gl_FrontFacing)discard;
     vec4 bead=wetGlass(vLocal,N,V);
     if(bead.a<.01)discard;
     bead.a*=.71+.27*smoothstep(.032,.39,abs(vLocal.x-.34));
     gl_FragColor=bead;
     return;
    }
    coat=.38;
    alpha=low>.5?1.:.54+.34*pow5(1.-SAT(dot(N,V)));
    albedo=vec3(.004,.012,.017);
   }else if(i==2){alpha=.19;coat=.43;}
   else if(i==3){alpha=.26;coat=.38;}
   else if(i==4)emission=vec3(2.38+night*1.1+stopLight*6.2,.018+stopLight*.08,.006);
   else if(i==5)emission=vec3(.81,.928,1.)*(2.5+night*4.);
   else if(i==6)coat=.49;
   else if(i==36)emission=vec3(.92,.958,1.)*(.25+night*8.6);
   else if(i==17||i==18){
     vec3 tex=atlas(i==17?0.:1.); albedo=tex*tex;
     if(i==18){if(driver>.5)albedo=pow(texture2D(dashMap,vec2(fx.x,fract(fx.y*4.))).rgb,vec3(2.));emission=albedo*(driver>.5?1.18:.87);}
   }
   else if(i>=19&&i<=31){
     vec3 tex=atlas(float(i-17));albedo=tex*tex;
     if(i==19)albedo*=.34;
     if(i==21)coat=.3;
     if(i>=22&&i<=24)albedo=max(vec3(.009,.010,.011),albedo*1.2);
   }else if(i==38)albedo=pow(atlas(15.),vec3(2.));
   if(kit>6.5){
     if(i>=10&&i<=12){albedo=vec3(.64,.365,.127);metal=.92;rough=.23;}
     if(i==42){
       float weave=mod(floor(330.*vLocal.x+vLocal.y*200.)+floor(270.*vLocal.z+vLocal.y*180.),2.);
       albedo=vec3(.013,.018,.023)*(.91+.24*weave);rough=.214;metal=.59;coat=.58;
     }
   }
   #ifdef STUNT
   vec3 bent=normalize(cross(dFdx(vP),dFdy(vP)));
   if(wear>.042){
    float w=smoothstep(.04,.69,wear);
    vec3 loc=vLocal;
    N=normalize(mix(N,bent,w*.88));
    float chip=valueNoise(vec2(loc.x+loc.z*.33,loc.y+loc.z*.11)*90.);
    float streak=valueNoise(vec2(loc.z+loc.x*.19,loc.y+.16*loc.z)*vec2(12.,278.));
    float bare=smoothstep(.53,.72,streak*.56+chip*.46)*w;
    if(i==1||i==2||i==3){
     vec2 q=vec2(loc.x+loc.z,loc.y)*18.;
     float lines=abs(sin(q.x+sin(q.y*3.1))*.6+sin(q.y*1.41+q.x*.64));
     float cracks=(1.-smoothstep(.002,.063,lines))*w;
     albedo+=vec3(.52,.63,.76)*cracks;
     alpha=mix(alpha,.88,w);
    }
    albedo=mix(albedo*(1.-.52*w),vec3(.31,.28,.267),bare);
    coat*=1.-.85*w;metal=mix(metal,.9,bare);rough=mix(rough,.57,w);
    ao*=1.-.25*w;emission*=1.-smoothstep(.12,.42,wear);
   }
   #endif
   vec3 H=normalize(V+sun);
   float nv=max(.02,dot(V,N)),nl=SAT(dot(N,sun)),nh=SAT(dot(N,H)),vh=SAT(dot(V,H));
   vec3 R=reflect(-V,N);
   vec3 f0=mix(vec3(.04),albedo,metal);
   if(i==0)f0*=.72;
   vec3 schlick=f0+(1.-f0)*pow5(1.-nv);
   vec3 highlight=f0+(1.-f0)*pow5(1.-vh);
   vec3 ambient=skylight*(.37+.57*N.y+.18*abs(N.y));
   float fres=pow5(1.-nv);
   vec3 env=textureLod(localEnv,R,max(.18,rough*6.45-.42)).rgb;
   if(driver>.5&&metal>.5){
     float ambience=.018+.073*SAT(N.y)+.034*SAT(dot(N,focusR));
     env=mix(ambience*vec3(.69,.78,.91),min(env,vec3(.25)),.167);
   }
   vec3 reflections=env*schlick*(1.-.73*rough)*ao;
   vec3 spec=highlight*lobe(max(.14,rough),nh,nv,nl);
   float skyFill=smoothstep(-.18,.4,N.y);
   vec3 lit=(albedo*(1.-.74*metal))*(ambient*ao+sunlight*nl*shadowing*.64);
   lit*=mix(1.,.80+.20*skyFill,metal)*ao;
   lit+=reflections+sunlight*min(8.,nl*lobe(max(.14,rough),nh,nv,nl))*shadowing*highlight;
   if(coat>0.){
     float top=(.061+.87*fres)*coat;
     vec3 clear=textureLod(localEnv,R,.38).rgb;
     lit*=1.-top*.40;
     lit+=clear*top*ao;
     lit+=sunlight*shadowing*coat*min(.053*lobe(.127,nh,nv,nl)*nl,6.);
     lit+=albedo*pow(1.-nv,1.45)*skylight*.115;
   }
   if(i==0){
    lit+=albedo*night*vec3(.036,.16,.32)*(.64+.3*sin(vP.z*.16));
    lit+=albedo*sunlight*.028*(max(.0,dot(-N,sun)));
   }
   // Broad key and rim reflections for inspecting the paint. On track,
   // local lights stay locked to the actual position of the street lamps.
   if(showcase>.0&&driver<.5){
    vec3 fill=normalize(focusR*.67-focusF*.86+vec3(0.,.61,0.));
    float nd=SAT(dot(fill,N));
    vec3 tint=mix(vec3(.83,.88,1.),vec3(.48,.69,1.),night);
    lit+=albedo*tint*(nd*.29+.046)*ao*showcase*mix(.64,1.03,night);
    if(coat>.0||metal>.3){
      float z=dot(R,focusF);
      float soft=pow(SAT(dot(R,fill)),17.)*.35;
      float strip=(1.-smoothstep(.013,.072,abs(R.y-.36)))*smoothstep(.3,.57,abs(dot(R,focusR)));
      float gleam=(1.-smoothstep(.009,.051,abs(z+.39)))*smoothstep(.25,.57,R.y);
      lit+=tint*(soft+strip*.91+gleam*.64)*(.048+.21*fres)*ao*max(coat,metal)*showcase;
    }
   }
   if(driver<.5&&region==2.&&length(vP-focusP)<38.){
     vec3 toPoint=(vP-focusP);
     float phase=mod(station+dot(toPoint,focusF)+16.,32.)-16.;
     float ax=across+dot(toPoint,focusR);
     for(int j=0;j<2;j++){
      float side=float(j)*2.-1.;
      vec3 delta=(side*8.4-ax)*focusR+vec3(0.,9.2-toPoint.y,0.)-phase*focusF;
      float intensity=96./(45.+dot(delta,delta));
      vec3 direct=normalize(delta);
      vec3 hue=j==0?vec3(.53,.81,1.):vec3(.86,.61,.87);
      float h=SAT(dot(reflect(-V,N),direct));
      lit+=hue*intensity*ao*(albedo*SAT(dot(direct,N))*.53+pow(h,111.)*(.1+coat*.95));
     }
     if(coat>.0){
      float strip=(1.-smoothstep(.006,.038,abs(R.y-.035)))*smoothstep(.22,.85,abs(dot(R,focusR)));
      lit+=mix(vec3(.04,.31,1.44),vec3(1.,.04,.36),step(0.,dot(R,focusR)))*strip*coat*.19*ao;
     }
   }
   if(driver>.5&&i!=18&&i!=9){
    vec3 dp=vP-focusP;
    float inside=1.-smoothstep(.59,1.31,abs(dot(dp,focusF)));
    float instrument=exp(-2.9*abs(dp.y-.77)-1.63*abs(dot(dp,focusR)+.36));
    bool wheel=i==26&&abs(vLocal.z)<.049&&length(vLocal.xy)<.217;
    float phase=mod(station+16.,32.)-16.;
    float street=night*6./(6.+.15*phase*phase);
    vec3 sideLight=mix(vec3(.015,.083,.167),vec3(.17,.048,.083),SAT(dot(N,focusR)*.72+.5));
    float faceLight=SAT(dot(N,normalize(-focusF*.52+vec3(0.,.66,0.)-focusR*.49)));
    vec3 dashTint=vec3(.012,.056,.084);
    lit+=inside*instrument*(dashTint*(.046+.24*night)+skylight*albedo*.19)*(.56+.44*ao);
    lit+=inside*sunlight*.018*albedo*max(0.,dot(N,sun));
    if(i>=25&&i<=31){
      float pattern=rng(floor((vLocal.xy+vLocal.z*.47)*1004.));
      vec3 ambientBlue=vec3(.29,.48,.68);
      float corner=pow(SAT(dot(R,normalize(focusF*.72+vec3(0.,.81,0.)))),6.);
      float stripe=dot(R,focusR);
      float edge=pow(SAT(abs(stripe)*.75+.27),9.);
      vec3 key=ambientBlue*(.003+.013*faceLight+.014*corner)+sideLight*(.011+.33*edge)*street;
      lit+=key*ao*(wheel?1.54:.42);
      if(wheel){
       vec2 local=vLocal.xy;
       float h=length(local);
       float rad=modelIndex<.5?.17:modelIndex<1.5?.175:modelIndex<2.5?.178:modelIndex<3.5?.185:.18;
       float thread=0.;
       if(h>.119&&h<.212){
         float course=atan(local.x,local.y)*23.;
         float weave=abs(fract(course)-.5);
         float seam=h-rad+.0093;
         float mask=1.-smoothstep(.0006,.00127,abs(seam+.00044*sin(course*TAU)));
         thread=mask*(1.-smoothstep(.268,.41,weave));
         float groove=1.-smoothstep(.0012,.0033,abs(seam));
         lit*=.92-.43*groove;
         vec2 relief=vec2(course*1.72,(h-rad)*210.+.36*fract(floor(course*1.72)*.5));
         float holes=1.-smoothstep(.12,.28,length(fract(relief)-.5));
         lit*=1.-holes*.46*smoothstep(.082,.116,abs(local.x));
       }else{
         vec2 q=abs(local)-vec2(.047,.036);
         float rim=length(max(q,0.))+min(max(q.x,q.y),0.)-.023;
         float tick=step(.24,fract((abs(local.x)+abs(local.y))*147.));
         thread=(1.-smoothstep(.0001,.001,abs(rim)))*tick;
         lit*=.93-.29*(1.-smoothstep(.001,.0035,abs(rim)));
       }
       lit+=thread*vec3(.12,.113,.091)*(.55+.35*faceLight);
       lit+=sideLight*street*edge*.18;
      }
      lit*=.835+.33*pattern;
    }
   }
   lit+=emission;
   if(ghost>.01){lit=mix(vec3(.03,.46,.58),vec3(.6,1.4,1.7),fres);alpha=.18+.39*fres;}
   gl_FragColor=vec4(fogged(lit,vP),alpha);
 }`
export async function vehicleData(id,lite=false,source){
 const file='car'+id+(lite?'-r':'')+'.bin'
 const r=await (source?source.read(file,asset(file)):fetch(asset(file)))
 if(!r.ok||!r.body)throw Error('Missing model '+id)
 const [ab]=await Promise.all([new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), MeshoptDecoder.ready])
 const len=new DataView(ab).getUint32(0,true)
 const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(ab,4,len)))
 let start=4+len
 const models=meta.submeshes.map(({g,i,v,vs,is})=>{
  const vertices=new Uint8Array(v*20),indices=new Uint8Array(i*4)
  MeshoptDecoder.decodeVertexBuffer(vertices,v,20,new Uint8Array(ab,start,vs))
  start+=vs
  MeshoptDecoder.decodeIndexBuffer(indices,i,4,new Uint8Array(ab,start,is))
  start+=is
  const p=new Float32Array(v*3),n=new Int16Array(v*3),f=new Float32Array(v*4)
  const shorts=new Int16Array(vertices.buffer)
  for(let k=0;k<v;k++){
   for(let j=0;j<3;j++){p[k*3+j]=shorts[k*10+j]*.0001;n[k*3+j]=shorts[k*10+3+j]}
   f[k*4]=shorts[k*10+6]/512;f[k*4+1]=shorts[k*10+7]/512
   f[k*4+2]=vertices[k*20+16];f[k*4+3]=vertices[k*20+17]/255
   if(!lite&&f[k*4+2]===39&&parkedBlade(id,shorts,k*10))f[k*4+2]=43
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(p,3))
  geo.setAttribute('normal',new T.BufferAttribute(n,3,true))
  geo.setAttribute('finish',new T.BufferAttribute(f,4))
  geo.setIndex(new T.BufferAttribute(new Uint32Array(indices.buffer),1))
  geo.computeBoundingSphere()
  return {geo,g}
 })
 return {meta,models,lite,dispose(){for(const m of models){m.variant?.dispose();m.geo.dispose()}}}
}
// The racing prototype replaces the stock wing. Remove the original wing
// faces from the shared model in one derived geometry, including the shadow pass.
function racingBody(part){
 if(part.variant)return part.variant
 const g=part.geo.clone(),ix=g.index.array,xyz=g.getAttribute('position'),finish=g.getAttribute('finish'),indices=[]
 for(let i=0;i<ix.length;i+=3){
  const n=ix[i],code=finish.getZ(n)
  if((code===6||code===21)&&xyz.getZ(n)<-1.785&&Math.max(xyz.getY(n),xyz.getY(ix[i+1]),xyz.getY(ix[i+2]))>.877)continue
  indices.push(n,ix[i+1],ix[i+2])
 }
 g.setIndex(indices)
 part.variant=g
 return g
}
const underVS=`varying vec2 v;
void main(){
 v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const underFS=`varying vec2 v;uniform float height;
void main(){
 vec2 d=max(abs(v)-vec2(.195,.22),vec2(0.));
 float a=exp(-dot(d,d)*65.)*.85;
 gl_FragColor=vec4(.001,.002,.004,a*exp(-height*.64));
}`
const rearPoints=[[.59,.712,-2.16],[.725,.758,-2.145],[.686,.782,-2.306],[.71,.872,-2.382],[.72,.88,-2.32],[.644,.858,-1.986],[.724,.865,-2.253]]
const headPoints=[[.67,.556,1.792],[.616,.662,1.819],[.609,.647,2.155],[.594,.72,2.398],[.62,.655,2.156],[.668,.657,1.886],[.659,.668,1.983]]
const lampVS=`
 varying vec2 tc;varying float see;
 uniform float strength,front;
 void main(){
  vec3 p=(modelMatrix*vec4(position,1.)).xyz;
  vec3 towards=normalize(cameraPosition-p);
  see=smoothstep(.04,.77,dot(towards,mat3(modelMatrix)*vec3(0.,0.,front*2.-1.)));
  vec4 v=viewMatrix*vec4(p,1.);
  tc=uv-.5;
  v.xy+=vec2(.95,.372)*tc*strength;
  v.z+=.13;
  gl_Position=projectionMatrix*v;
 }
`
const lampFS=`varying vec2 tc;varying float see;
 uniform float stopLight,night,front;
 void main(){
  float d=length(tc);
  float s=exp(-abs(tc.y)*60.-abs(tc.x)*9.);
  float a=pow(max(0.,1.-d*2.),3.)*.63+.75*s;
  vec3 color=vec3(2.,.044,.008)*a*(.21+stopLight*1.7+night*.4);
  if(front>.5)color=vec3(.69,.85,1.)*night*(.66*a+.46*s);
  gl_FragColor=vec4(see*color,1.);
 }`
export function carObject(data,L,maps,paintColor,ghost=false,edition=data.meta.model,stunt=false){
 const {meta,models,lite}=data
 const swatches=[],metallic=[]
 for(const [hex,r,m] of materialTable){
  const c=new T.Color(hex);swatches.push(new T.Vector4(c.r,c.g,c.b,r));metallic.push(m)
 }
 const uniforms={...paneUniforms(meta.model),details:U(maps.interior),paint:U(new T.Color(paintColor)),stopLight:U(0),driver:U(0),modelIndex:U(meta.model),kit:U(edition),
   low:U(Number(lite)),ghost:U(Number(ghost)),swatches:U(swatches),metallic:U(metallic),livery:U(0)}
 const preamble=stunt?'#define STUNT\n':''
 if(stunt){uniforms.dents=U(Array.from({length:3},()=>new T.Vector4(0,0,0,0)));uniforms.hub=U(vec())}
 const shell=shader(L,preamble+carVS,preamble+carFS,uniforms,{side:T.DoubleSide,transparent:ghost,depthWrite:!ghost,forceSinglePass:true})
 const glass=shader(L,preamble+carVS,preamble+carFS,uniforms,{side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true})
 const root=new T.Group(),body=new T.Group(),wheels=[],wheelMounts=[]
 root.add(body)
 let steering
 for(const n of meta.nodes){
   const group=new T.Group();group.position.fromArray(n.t);group.quaternion.fromArray(n.q)
   let dest=group
   if(n.n.startsWith('Wheel')){
     wheelMounts.push(group)
     dest=new T.Group()
     group.add(dest);wheels.push(dest)
     root.add(group)
   }else{
    if(n.n==='Steering_Wheel')steering=group
    body.add(group)
   }
   for(const id of n.p){
     const {geo,g}=models[id]
     const shape=edition===7&&!g&&n.n==='Body'?racingBody(models[id]):geo
     const part=mesh(dest,shape,g?glass:shell,!ghost&&!g,false)
     if(!ghost)part.layers.enable(3)
     part.renderOrder=g+1
   }
 }
 const shade=shader({},underVS,underFS,{height:U(0)},{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 const footprint=new T.Mesh(new T.PlaneGeometry(3.55,7.3),shade)
 footprint.rotation.x=-Math.PI*.5;footprint.visible=!ghost
 const strips=[]
 if(!ghost){
  const [x,y,z]=rearPoints[meta.model]
  const strip=shader({},lampVS,lampFS,{strength:U(1),front:U(0),stopLight:uniforms.stopLight,night:L.night},{transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.FrontSide})
  for(const s of [-1,1]){
    const g=new T.PlaneGeometry(1,1)
    g.getAttribute('position').array.fill(0)
    const lamp=mesh(body,g,strip,false,false)
    lamp.frustumCulled=false;lamp.position.set(x*s,y,z-.03);lamp.renderOrder=5
    strips.push(lamp)
  }
  if(L.region.value===2){
    const lamps=shader({},lampVS,lampFS,{strength:U(1.57),front:U(1),stopLight:uniforms.stopLight,night:L.night},{transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.FrontSide})
    const [hx,hy,hz]=headPoints[meta.model]
    for(const s of [-1,1]){
     const g=new T.PlaneGeometry(1,1);g.getAttribute('position').array.fill(0)
     const lamp=mesh(body,g,lamps,false,false)
     lamp.frustumCulled=false;lamp.position.set(hx*s,hy,hz);lamp.renderOrder=5
     strips.push(lamp)
    }
  }
 }
 const container=new T.Group();container.add(root,footprint)
 const spec=vehicles[edition],kit=equipment(body,edition,shell,ghost)
 const front=wheelMounts[0].position,back=wheelMounts[2].position
 const axles=new T.Vector4(Math.abs(front.x),front.z,Math.abs(back.x),back.z)
 const swq=steering?.quaternion.clone()
 let controls,sweep
 const rider=steering&&!ghost?driver(body,steering,spec.seat,meta.model,L,uniforms.paint):null
 return {root,body,container,footprint,axles,uniforms,spec,index:meta.model,
  tune({wheelAngle=0,spin=0,lean=0,dive=0,stroke=0,brake=0,air=0,pov=false,rpm=0,boost=0}={}){
   body.rotation.z=lean;body.rotation.x=dive;body.position.y=stroke
   wheels.forEach((g,i)=>{g.rotation.x=spin*(i%2?-1:1);wheelMounts[i].rotation.set(0,(i%2?Math.PI:0)-(i<2?wheelAngle:0),0)})
   if(steering)steering.quaternion.copy(swq).multiply(new T.Quaternion().setFromAxisAngle(vec(0,0,1),wheelAngle*3.4))
   if(pov&&rider&&!controls)controls=instruments(body,steering,meta.model,L,uniforms.paint)
   controls?.update(pov,rpm,boost)
   const wipe=pov&&L.region.value===2&&L.quality.value>0&&L.reduced.value<.5
   if(wipe&&!sweep)sweep=wipers(body,meta.model,uniforms)
   sweep?.update(wipe,L.lightClock.value)
   rider?.update(pov)
   uniforms.stopLight.value=brake;uniforms.driver.value=Number(pov)
   if(stunt)for(const lamp of strips)lamp.visible=!uniforms.dents.value.some(a=>a.w>.47)
   shade.uniforms.height.value=air
   footprint.visible=!ghost&&air<3
  },
  dispose(){
    container.removeFromParent();kit?.dispose();rider?.dispose();controls?.dispose();sweep?.dispose()
    shell.dispose();glass.dispose();footprint.geometry.dispose();shade.dispose()
    strips.forEach(m=>m.geometry.dispose());strips[0]?.material.dispose();strips[2]?.material.dispose()
  }}
}
