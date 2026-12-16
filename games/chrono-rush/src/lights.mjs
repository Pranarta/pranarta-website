// Distances are in metres. All surface shading and the reflection buffers stay
// in linear space until the final exposure, glare and display transform.
import * as T from 'three'
export const asset=(file)=>new URL('./rush/'+file,import.meta.url).href
export const clamp=(a,b,c)=>Math.min(c,Math.max(a,b))
export const mix=(a,b,t)=>a+(b-a)*t
export const ease=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)}
export function random(seed=1067){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296}}
export const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const U=value=>({value})
export const weather=[
 // morning on the pass, late afternoon in the canyon, blue hour, caldera at dusk
 {sun:[-.29,.245],warm:[3.15,2.08,1.28],fill:[.50,.65,.90],haze:[.64,.77,.94],density:.00156,uv:[.59937,.48145],exp:.95,wet:.28,night:0},
 {sun:[.59,.374],warm:[3.9,2.88,1.89],fill:[.57,.61,.77],haze:[.92,.58,.35],density:.00175,uv:[.59985,.46631],exp:.87,wet:.07,night:0},
 {sun:[-.76,.44],warm:[.28,.39,.66],fill:[.20,.26,.56],haze:[.066,.118,.24],density:.00183,uv:[.504,.44],exp:1.04,wet:.94,night:1},
 {sun:[.33,.195],warm:[3.16,1.13,.46],fill:[.59,.43,.65],haze:[.51,.227,.157],density:.00194,uv:[.631,.466],exp:.88,wet:.49,night:.24}
]
export function lightKit(){
 return {axles:U(Array.from({length:6},()=>new T.Vector4())),carsOnRoad:U(Array.from({length:6},()=>new T.Vector4())),rearView:U(null),rearReady:U(0),reduced:U(0),landMap:U(null),landMatrix:U(new T.Matrix4()),landStep:U(0),showcase:U(0),station:U(0),across:U(0),dashMap:U(null),startLight:U(0),skyTex:U(null),shadeMap:U(null),shadeMatrix:U(new T.Matrix4()),invMap:U(0),shadowAmount:U(1),
   sun:U(vec()),sunlight:U(vec()),skylight:U(vec()),haze:U(vec()),density:U(0),
   skyTurn:U(0),skyTilt:U(0),sunCenter:U(0),region:U(0),wet:U(0),night:U(0),lightClock:U(0),
   localEnv:U(null),isProbe:U(0),haveEnv:U(0),quality:U(1),
   focusP:U(vec()),focusF:U(vec()),focusR:U(vec()),focusH:U(0),braking:U(0),speed:U(0)}
}
export function configure(L,track,texture){
 const w=track.world, env=weather[w]
 const angle=env.sun[0]+[0,.62,-.48][track.level],el=env.sun[1]+[0,.08,-.027][track.level]
 L.skyTex.value=texture
 L.sun.value.set(Math.sin(angle)*Math.cos(el),Math.sin(el),-Math.cos(angle)*Math.cos(el))
 L.sunlight.value.fromArray(env.warm)
 L.skylight.value.fromArray(env.fill)
 L.haze.value.fromArray(env.haze)
 L.density.value=env.density
 L.skyTurn.value=env.uv[0]-angle/(2*Math.PI)
 L.skyTilt.value=w===2?-.004:env.uv[1]-.5+el/Math.PI
 L.sunCenter.value=env.uv[0]
 L.region.value=w
 L.night.value=env.night
 L.wet.value=env.wet
 return env
}
export function shader(L,vertexShader,fragmentShader,uniforms={},settings={}){
 return new T.ShaderMaterial({uniforms:{...L,...uniforms},vertexShader,fragmentShader,side:T.DoubleSide,...settings})
}
export function mesh(target,geo,mat,shadow=true,probe=true,layer=0){
 const obj=new T.Mesh(geo,mat)
 if(shadow)obj.layers.enable(1)
 if(probe)obj.layers.enable(2)
 if(layer)obj.layers.enable(layer)
 target.add(obj);return obj
}
export const common=`
#define SAT(x) clamp(x,0.,1.)
const float TAU=6.28318530718;
const float PI_=3.14159265359;
uniform sampler2D skyTex;
uniform highp sampler2DShadow shadeMap,landMap;
uniform mat4 shadeMatrix,landMatrix;
uniform float landStep;
uniform vec3 sunlight,skylight,sun,haze;
uniform float invMap,density,skyTurn,skyTilt,sunCenter,region,night,wet,shadowAmount,lightClock,isProbe,quality;
uniform vec3 focusP,focusF,focusR;
uniform float focusH,braking,speed,showcase,station,across;
float pow5(float t){float a=t*t;return a*a*t;}
float sq(float t){return t*t;}
float rng(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float valueNoise(vec2 p){
 vec2 a=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(rng(a),rng(a+vec2(1,0)),f.x),mix(rng(a+vec2(0,1)),rng(a+1.),f.x),f.y);
}
vec3 skyRadiance(vec3 d,float level){
 float y=asin(clamp(d.y,-.99999,.99999));
 vec2 tc=vec2(atan(d.x,-d.z)/TAU+skyTurn,.5-y/PI_);
 tc.y+=skyTilt*max(0.,1.-abs(y-.15)*.71);
 // Hide the photographic foreground. The ground, skyline and clouds near
 // the horizon are tied to the scene and have their own parallax.
 if(region!=2.)tc.y=min(tc.y,region==0.?.474:.477);
 if(region==0.)tc.y-=.088*smoothstep(.04,.51,d.y);
 vec3 c=textureLod(skyTex,tc,level).rgb;c*=c;
 c=c/max(vec3(.045),1.-c);
 if(region==0.){
  c*=mix(vec3(.86,.814,.76),vec3(.46,.79,1.12),smoothstep(.0,.39,d.y));
  c=mix(vec3(dot(c,vec3(.26,.64,.10))),c,1.33);
 }else if(region==2.){
  // Limit very distant point sources. The near buildings and road lights
  // have their own reflections and should dominate the blue hour.
  // Use the radiance and cloud detail of the panorama, leaving the
  // silhouette to the geometry. Its original skyline must not sit in the sky.
  vec3 horizon=mix(vec3(.094,.16,.315),vec3(.009,.017,.066),smoothstep(-.05,.51,d.y));
  float distant=dot(min(c,vec3(.48)),vec3(.235,.69,.075));
  float clouds=.77+.31*valueNoise(d.xz*4.2+d.y*8.)+.13*valueNoise(d.xz*18.6+d.y*17.);
  c=horizon*clouds+vec3(.031,.057,.118)*distant;
  if(d.y<.09)c+=min(vec3(.17,.142,.19),vec3(.065,.098,.19)*c)*(1.-smoothstep(.0,.09,d.y));
 }else if(region==3.){
  c*=vec3(1.11,.57,.45);
  c=mix(c,c*vec3(.44,.55,1.18),smoothstep(.19,.62,d.y));
 }
 c=mix(c,skylight*.19,smoothstep(.04,.48,-d.y));
 return max(vec3(0.),c);
}
vec3 skyLight(vec3 d,float lod){
 vec3 c=skyRadiance(d,lod);
 float h=SAT(dot(d,sun));
 float dist=1.-h;
 float glare=.0035/(.005+dist);
 if(region!=2.)c+=sunlight*glare*(.58+min(1.,1.-lod*.17));
 return c;
}
float skyline(vec3 p,vec3 n){
 if(landStep<=0.)return 1.;
 vec3 k=(landMatrix*vec4(p+n*.64,1.)).xyz;
 float cut=max(max(abs(.5-k.x),abs(.5-k.y)),abs(.5-k.z));
 if(cut>.5)return 1.;
 k.z-=.00058;
 float value=texture(landMap,k)*.36;
 float d=landStep*1.03;
 value+=.16*(texture(landMap,k+vec3(-d,d,0))+texture(landMap,k+vec3(d,-d,0))+
             texture(landMap,k+vec3(d,d,0))+texture(landMap,k+vec3(-d,-d,0)));
 return mix(1.,value,.925*(1.-smoothstep(.451,.499,cut)));
}
float shadow(vec3 p,vec3 n){
 if(invMap<=0.||shadowAmount==0.)return 1.;
 float facing=SAT(dot(n,sun));
 vec3 q=(shadeMatrix*vec4(p+n*(.011+(1.-facing)*.016),1.)).xyz;
 float cut=max(max(abs(.5-q.x),abs(.5-q.y)),abs(.5-q.z));
 float farShade=skyline(p,n);
 if(cut>.5)return farShade;
 q.z-=.00006+.000095*(1.-facing);
 float k=invMap*(quality<.5?.92:1.35);
 float value=texture(shadeMap,q)*.24;
 value+=.19*(texture(shadeMap,q+vec3(-.72*k,-.47*k,0))+
              texture(shadeMap,q+vec3(.69*k,.61*k,0))+
              texture(shadeMap,q+vec3(.58*k,-.74*k,0))+
              texture(shadeMap,q+vec3(-.58*k,.77*k,0)));
 return min(farShade,mix(1.,value,(1.-smoothstep(.386,.499,cut))*shadowAmount));
}
vec3 fogged(vec3 rgb,vec3 p){
 vec3 d=p-cameraPosition;
 float len=max(.001,length(d));
 float a=SAT(dot(d/len,sun));
 vec3 col=haze+sunlight*(pow(a,9.)*.125+pow(a,36.)*.21);
 float t=1.-exp(-density*max(0.,len-5.)*(.44+min(.75,len*.0016)));
 return mix(rgb,col,t);
}
vec3 diffuseLight(vec3 n,float sh){
 float up=.53+.42*n.y;
 float direct=max(0.,dot(n,sun));
 return skylight*up+sunlight*(direct*sh+.035*max(0.,-n.y));
}
vec3 headlights(vec3 p){
 vec3 v=p-focusP;
 float ahead=dot(v,focusF);
 float side=dot(v,focusR);
 float power=SAT((ahead-1.6)*2.1)*SAT(1.-ahead/48.);
 float dist=abs(side)-.79;
 return vec3(.73,.88,1.)*power*exp(-sq(dist/(.61+max(0.,ahead)*.19)))*night;
}
`
const skyVS=`varying vec3 dir;
 void main(){
  dir=position;
  vec4 c=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=c.xyww;
 }`
const skyFS=common+`varying vec3 dir;
 void main(){
  vec3 d=normalize(dir);vec3 c=skyLight(d,isProbe>.5?2.3:.58);
  float s=dot(d,sun);
  if(region!=2.){
    float size=region==3.?.017:.011;
    c+=sunlight*9.*(1.-smoothstep(.0,size*.14,abs(length(d-sun))-size));
  }
  if(region!=2.){
    float f=1.-smoothstep(-.037,.14,d.y);
    c=mix(c,haze+sunlight*pow(max(s,0.),17.)*.42,f*.64);
  }
  // Alpha zero marks unobstructed sky for the shafts pass in HDR.
  gl_FragColor=vec4(c,0.);
 }`
export function addSky(scene,L){
 const mat=shader(L,skyVS,skyFS,{},{side:T.BackSide,depthWrite:false,depthTest:true})
 const cube=mesh(scene,new T.BoxGeometry(2,2,2),mat,false,true)
 cube.frustumCulled=false;cube.renderOrder=8
 return cube
}
export async function loadTexture(file,renderer,wrap=true,source){
 const original=asset(file)
 const local=source&&!original.startsWith('blob:')?URL.createObjectURL(await (await source.read(file,original)).blob()):null
 return new Promise((resolve,reject)=>{
  const t=new T.TextureLoader().load(local||original,()=>{
   t.flipY=false
   if(wrap){t.wrapS=t.wrapT=T.RepeatWrapping}
   if(file.startsWith('sky'))t.wrapT=T.ClampToEdgeWrapping
   t.anisotropy=file.startsWith('sky')?1:Math.min(8,renderer.capabilities.getMaxAnisotropy())
   t.needsUpdate=true
   resolve(t)
  },undefined,()=>reject(Error('Missing texture '+file)))
 }).finally(()=>{if(local)URL.revokeObjectURL(local)})
}
export function discard(group,retain=new Set()){
 const freed=new Set()
 group.traverse(o=>{
  for(const a of [o.geometry,...([o.material].flat())]){
   if(a&&!retain.has(a)&&!freed.has(a)){a.dispose();freed.add(a)}
  }
 })
 group.removeFromParent()
}
