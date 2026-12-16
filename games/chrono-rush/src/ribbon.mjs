import * as T from 'three'
import {common,mesh,shader,U,vec,clamp,random} from './lights.mjs'
import {point,frame,ramp,roadLength,shift,Batch,vecUp} from './path.mjs'
import {at} from './course.mjs'

const surfaceVS=`
 attribute vec4 tag;
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 void main(){
  p=position;n=normal;tc=uv;props=tag;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`
const surfaceFS=common+`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 uniform sampler2D gravel;
 uniform float lengthM,gridLayout;
 uniform vec4 carsOnRoad[6],axles[6];
 uniform mat4 mirrorVP;
 uniform sampler2D mirrorMap;
 uniform float mirrorOn;
 float band(float a,float x,float aa){return 1.-smoothstep(a-aa,a+aa,abs(x));}
 void main(){
  float x=tc.x,s=tc.y,ax=abs(x);
  vec3 norm=normalize(n),v=cameraPosition-p;
  float d=length(v);v/=d;
  float aa=clamp(.65*fwidth(x)+.006,.008,.075);
  float aaS=clamp(.72*fwidth(s)+.006,.007,.32);
  float close=1.-smoothstep(70.,170.,d);
  vec2 tex=p.xz*mat2(.215,-.048,.048,.215);
  vec3 a=texture2D(gravel,tex).rgb;
  float b=texture2D(gravel,tex*.32).r;
  float grains=(a.r-.5)*2.21+(b-.5)*1.12;
  float patchy=valueNoise(p.xz*.19)*.62+valueNoise(p.xz*.74)*.27+.11*a.r;
  float shoulder=smoothstep(9.85,11.27,ax);
  float curb=step(.5,props.x);
  float water=wet*mix(.36,1.,smoothstep(.31,.59,patchy))*(1.-curb*.52);
  vec3 bump=vec3(a.g-.5,0.,a.b-.5)*(.24-.19*water);
  norm=normalize(norm+bump*close);
  vec3 halfV=normalize(v+sun);
  float gloss=SAT(dot(norm,halfV));
  float sh=shadow(p,norm);
  vec3 light=diffuseLight(norm,sh)+headlights(p);
  float dust=clamp(.83+grains+.24*patchy,.35,1.56);
  vec3 alb=mix(vec3(.071,.077,.081),vec3(.113,.11,.099),shoulder)*dust*dust;
  if(region==1.)alb*=vec3(1.09,.96,.85);
  if(region==3.)alb*=vec3(.82,.78,.85);
  float lane=abs(fract((x+1.655)/3.31)*3.31-1.655);
  float rubber=1.-smoothstep(.0,.72,abs(lane-.86));
  float streaks=texture2D(gravel,vec2(x*.94,s*.044)).r;
  streaks+=(valueNoise(vec2(x*19.,s*.5))-.5)*.18;
  rubber*=clamp(.3+(streaks-.4)*2.+.39*valueNoise(vec2(x*.6,s*.037)),.05,1.);
  float blackLine=abs(x-props.y-1.24*sin(s*.041));
  rubber+=.74*(1.-smoothstep(.1,.37,abs(blackLine-.84)))*smoothstep(.58,.8,valueNoise(vec2(s*.021,17.)));
  alb*=1.-.39*rubber;
  // Continuous boundary lines, distance ticks, grid boxes and the timing mat.
  float white=band(.117,ax-10.53,aa);
  white=max(white,band(.037,ax-9.97,aa)*band(.68,mod(s+1.,4.)-2.,aaS));
  float marks=band(.052,ax-3.65,aa)*band(1.5,mod(s+3.,12.)-6.,aaS);
  white+=marks*.41*(1.-smoothstep(.2,1.7,abs(props.y)));
  vec3 ink=vec3(.77,.77,.715);
  float startLine=22.+20.*gridLayout;
  if(s<startLine+1.&&s>-3.){
   float pitch=mix(10.,15.6,gridLayout);
   vec2 grid=vec2(abs(x)-mix(3.65,4.5,gridLayout),mod(s+pitch*.5-step(0.,x)*7.8*gridLayout,pitch)-pitch*.5);
   float lines=max(band(.061,abs(grid.x)-1.51,aa)*band(1.25,grid.y-1.23,aaS),
     band(.097,grid.y-2.45,aaS)*band(1.57,grid.x,aa));
   white=max(white,lines);
  }
  float ds=min(abs(s-startLine),abs(s-lengthM));
  if(ds<2.1&&ax<10.51){
   float mask=band(1.09,ds,aaS);
   float square=step(0.,sin(x*4.32)*sin(s*4.32));
   ink=mix(ink,mix(vec3(.013),vec3(.81),square),mask);
   white=max(white,mask+band(.076,ds-1.35,aaS));
  }
  float chip=smoothstep(.15,.43,a.r);
  alb=mix(alb,ink*(.77+.21*dust),SAT(white)*(.52+.38*chip));
  // Turbo pad. Gold chevrons point down the lane. The charge is awarded at s=0 in local space.
  vec3 emission=vec3(0.);
  if(props.z>0.){
   float along=s-props.z, across=abs(x-props.w);
   float tilePower=band(6.6,along+3.45,aaS)*band(3.65,across,aa);
   if(tilePower>.001){
    float arrows=mod(along+across*.54+.24,3.06);
    float lit=band(.69,arrows-1.5,aaS)*band(2.84,across,aa)+band(.09,across-3.41,aa);
    lit=SAT(lit)*band(6.18,along+3.45,aaS);
    float detail=.82+.18*smoothstep(-.5,.1,sin(along*29.))*close;
    alb=mix(alb,mix(vec3(.039,.042,.044),vec3(1.,.50,.027),lit)*detail*(.90+.10*dust),tilePower);
    emission+=vec3(1.,.37,.016)*lit*(.73+.37*cos(along*1.6-lightClock*8.)+.7*night)*tilePower;
   }
  }
  if(props.x<-.01){
   float edge=band(.35,ax-9.,aa)+band(.35,ax-8.06,aa);
   float pulse=band(.68,mod(s+ax*.35,4.)-2.,aaS);
   float launch=SAT(-props.x*3.)*SAT(edge+pulse*.41)*chip;
   alb=mix(alb,vec3(.033,.32,.49),launch);
   emission+=vec3(.012,.68,1.32)*launch;
  }
  if(curb>.5){
   float stripes=smoothstep(-aaS,aaS,sin(s*1.29));
   vec3 tint=region==2.?vec3(.016,.117,.42):vec3(.64,.025,.014);
   alb=mix(tint,vec3(.72,.72,.69),stripes)*(.47+.5*dust);
   alb*=.6+.4*smoothstep(.008,.04,abs(sin(s*2.58)));
   alb*=.69+.31*SAT(norm.y);
   if(region==2.)emission+=tint*2.*(1.-stripes);
  }
  float ao=1.-.49*smoothstep(10.49,12.12,ax);
  ao*=1.-.21*band(.13,ax-10.89,aa);
  alb*=1.-water*.55;
  float fres=pow5(1.-SAT(dot(norm,v)));
  vec3 specEnv=skyLight(reflect(-v,norm),mix(6.,3.2,water));
  float glossiness=.013+water*.086+fres*(.077+.32*water);
  vec3 specular=specEnv*glossiness*(.22+.78*sh);
  if(mirrorOn>.0&&isProbe<.5){
   vec4 m=mirrorVP*vec4(p,1.);
   vec2 uv=.5+.5*m.xy/m.w;
   // In a puddle, hills in the surface normals stretch the image more
   // along the line of sight than across it. Keep wet patches sharper
   // than the rough tarmac between them.
   float clear=smoothstep(.22,.91,water);
   vec2 slope=vec2(dot(bump.xz,v.zx*vec2(-1.,1.)),dot(bump.xz,v.xz));
   vec2 warp=slope*mix(vec2(.068,.206),vec2(.037,.118),clear);
   uv+=warp+vec2(.0016)*(patchy-.5);
   vec2 margin=min(uv,1.-uv);
   float amount=smoothstep(.002,.124,min(margin.x,margin.y))*mirrorOn*(1.-smoothstep(14.,42.,d));
   vec3 mirror=texture2D(mirrorMap,uv).rgb;
   if(region==2.&&amount>.001){
     // Filter specular highlights over an elongated footprint, in HDR.
     float span=mix(.0058,.00178,clear)*(.86+.31*SAT(d*.047));
     vec2 e=vec2(.062,1.)*span;
     vec3 nearTap=texture2D(mirrorMap,uv+e).rgb+texture2D(mirrorMap,uv-e).rgb;
     if(quality>1.5){
       vec2 farOff=vec2(-.136,2.38)*span;
       vec3 farTap=texture2D(mirrorMap,uv+farOff).rgb+texture2D(mirrorMap,uv-farOff).rgb;
       mirror=mirror*.32+nearTap*.23+farTap*.11;
     }else mirror=mirror*.46+nearTap*.27;
   }
   specular=mix(specular,mirror*glossiness,amount);
  }
  specular+=sunlight*sh*(pow(gloss,108.)*.134+pow(gloss,510.+water*700.)*(.44+water*2.7))*(.34+.87*dust);
  vec3 c=(alb*light+specular)*ao+emission;
  if(region==2.){
    // Twin lamp pools follow each car, even when it is passing or braking.
    // Projection in longitudinal road coordinates respects the camber.
    if(d<95.&&quality>.5){
     for(int j=0;j<6;j++){
      vec4 lamp=carsOnRoad[j];
      float advance=s-lamp.x;
      if(lamp.w<.5||advance< -10.||advance>28.)continue;
      float lane=abs(x-lamp.y-advance*lamp.z*.85)-.735;
      float behind=-advance-2.12;
      float fade=1.-smoothstep(54.,95.,d);
      float stop=exp(-abs(behind)*.71-sq(lane/(.39+.047*abs(behind))));
      c+=vec3(.57,.011,.002)*(lamp.w-.75)*stop*(.38+water*.72)*dust*fade;
      float beam=smoothstep(1.94,3.8,advance)*(1.-smoothstep(6.,28.,advance));
      beam*=exp(-sq(lane/(.64+.132*abs(advance))));
      c+=vec3(.68,.82,1.)*beam*alb*(j==0?.79:1.72)*fade;
     }
    }
    float run=mod(s+16.,32.)-16.;
    float glow=1./(1.+.037*sq(run)+.12*sq(11.-ax));
    c+=vec3(.36,.52,.79)*glow*alb*4.;
    c+=mix(vec3(.04,.44,1.),vec3(.82,.066,.36),step(0.,x))*water*(.027+.48*sq(glow))*smoothstep(2.,11.,ax)*dust;
  }
  // Evaluate the underbody in the surface's coordinates. The shadow
  // follows the steering yaw, cambers and ramps, even on a bright boost pad.
  if(quality>.5&&d<84.){
    float occlusion=0.;
    for(int j=0;j<6;j++){
      vec4 pose=carsOnRoad[j];
      vec2 rel=tc-pose.yx;
      if(pose.w<.5||abs(rel.y)>3.74||abs(rel.x)>3.4)continue;
      float a=sin(pose.z),b=cos(pose.z);
      vec2 local=mat2(b,a,-a,b)*rel;
      vec4 wheels=axles[j];
      vec2 hub=local.y>0.?wheels.xy:wheels.zw;
      vec2 tyre=vec2(abs(local.x)-hub.x,local.y-hub.y);
      vec2 pad=max(abs(tyre)-vec2(.108,.065),0.)*vec2(8.9,6.65);
      vec2 hull=max(abs(local)-vec2(.634,.56+(wheels.y-wheels.w)*.46),0.)*vec2(2.94,1.98);
      float body=.886*exp(-dot(hull,hull));
      float contact=.96*exp(-dot(pad,pad));
      float penumbra=.62*exp(-dot(tyre,tyre)*7.8);
      float shade=1.-(1.-body)*(1.-contact)*(1.-penumbra);
      occlusion=max(occlusion,shade);
    }
    c*=1.-occlusion*(1.-smoothstep(54.,84.,d));
  }
  gl_FragColor=vec4(fogged(c,p),1.);
 }`

export function segments(t){
 const list=[]
 let start=-93
 for(const jump of t.jumps){
  list.push([start,jump.pos]);start=jump.end
 }
 list.push([start,roadLength(t)])
 return list
}
function pair(b,k){
 b.idx.push(k-2,k-1,k,k,k-1,k+1)
}
export function addPavement(scene,L,t,maps,mirror){
 const mat=shader(L,surfaceVS,surfaceFS,{gravel:U(maps.asphalt),lengthM:U(t.total),gridLayout:U(t.hyper?1:0),...mirror},{side:T.DoubleSide})
 const main=new Batch(),curb=new Batch()
 for(const [a,b] of segments(t)){
  for(let s=a;s<=b;s++){
   const {p,f,u,right}=frame(t,s)
   const pad=t.pads.find(e=>e.pos-s<21&&e.pos-s>-15)
   const kink=clamp(at(t.curve,s)*295,-5,5)
   const uv=[-ramp(t,s),kink,pad?.pos||0,pad?.x||0]
   const i=main.n
   for(const side of [-1,1]){
    const x=side*12.01
    main.vertex(point(t,s,x),u,x,s,...uv)
    const v=[[10.91,.001],[11.03,.095],[11.73,.113],[11.96,.002]]
    for(let j=0;j<v.length;j++){
     const [d,y]=v[j],k=curb.n,nn=u.clone().addScaledVector(right,side*[-.76,-.28,.05,.57][j]).normalize()
     curb.vertex(point(t,s,side*d,y),nn,side*d,s,1,0,0,0)
     if(j&&s!==a)curb.idx.push(k-9,k-8,k-1,k-1,k-8,k)
    }
   }
   if(s!==a)pair(main,i)
  }
 }
 const o=mesh(scene,main.geometry(),mat,false,true)
 const kerbs=mesh(scene,curb.geometry(),mat,false,false)
 return mat
}
