// Driver rig. Geometry is modelled in metres in the chassis coordinate
// system. Gloves live on the steering hub, sleeves follow a two-link arm.
import * as T from 'three'
import {vec,clamp,U,common,mesh,shader} from './lights.mjs'
const {sin,cos,abs,min,max,sqrt,PI}=Math
const TAU=2*PI
const cutVS=`
 varying vec3 p,n,local;
 varying vec2 st;
 attribute vec2 trim;
 varying vec2 fabric;
 void main(){
  p=(modelMatrix*vec4(position,1.)).xyz;
  n=normalize(mat3(modelMatrix)*normal);
  local=position;st=uv;fabric=trim;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`
const cutFS=common+`
 varying vec3 p,n,local;
 varying vec2 st,fabric;
 uniform vec3 paint;
 uniform samplerCube localEnv;
 void main(){
  vec3 N=normalize(n),V=normalize(cameraPosition-p);
  if(dot(N,V)<0.)N=-N;
  float side=SAT(dot(N,focusR));
  float k=floor(fabric.x+.5),ao=fabric.y;
  vec3 albedo=vec3(.035,.044,.058);
  float rough=.64;
  float seam=0.;
  float stitch=fract(st.y*51.);
  float grain=rng(floor((local.xy+local.z*.561)*1493.));
  if(k==0.){
    float wing=local.x>0.?min(st.x,1.-st.x):abs(st.x-.5);
    float ly=st.y;
    float leather=1.-smoothstep(.124,.161,wing);
    albedo=mix(albedo,vec3(.075,.083,.101),leather);
    float border=1.-smoothstep(.004,.012,abs(wing-.141));
    albedo+=vec3(.14,.125,.11)*border*step(.29,fract(ly*34.));
    float tick=mod(wing+st.y*.035,.046);
    float logo=smoothstep(.001,.007,tick)*(1.-smoothstep(.027,.032,tick))*
      step(.037,wing)*step(wing,.152)*smoothstep(.26,.281,ly)*(1.-smoothstep(.54,.56,ly));
    albedo=mix(albedo,mix(vec3(.71,.767,.78),vec3(.96,.55,.09),step(.12,wing)),logo);
    float rib=smoothstep(.56,.64,ly)*step(ly,.84)*step(.09,wing)*step(wing,.22);
    albedo*=1.-rib*.5*step(.53,fract(ly*22.));
    rough=.59;
  }
  if(k==1.){
    // Woven cuff, with a thin strip of piping next to the closure.
    float ring=1.-smoothstep(.017,.029,abs(st.y-.272));
    albedo=mix(vec3(.016,.017,.024),vec3(.89,.865,.698),ring);
    if(st.y>.69&&st.y<.76)albedo=vec3(.208,.215,.247);
    rough=.83;
  }
  if(k==2.){
    albedo=vec3(.063,.074,.091);
    seam=1.-smoothstep(.015,.031,abs(st.x-.75));
    rough=.46;
  }
  if(k==3.){albedo=vec3(.82,.83,.764);rough=.43;}
  if(k==4.){albedo=vec3(.978,.482,.046);rough=.47;}
  if(k==5.){
    albedo=vec3(.018,.021,.033)*(.54+st.y*.51);
    float cuff=1.-smoothstep(.023,.026,abs(st.y-.78));
    albedo=mix(albedo,paint*.61,cuff);
    float tape=1.-smoothstep(.006,.014,abs(st.x-.76));
    albedo=mix(albedo,vec3(.384,.421,.46),tape);
    rough=.69;
  }
  if(k==6.){albedo=vec3(.018,.02,.026);rough=.6;}
  float nv=SAT(dot(N,V));
  float fres=pow5(1.-nv);
  vec3 R=reflect(-V,N);
  if(k==7.){
   // The visor is a small curved part of the continuous helmet shell.
   float h=st.y;
   float strip=abs(st.x-.5);
   vec3 shell=mix(vec3(.735,.785,.84),paint,step(.79,h)+step(h,.23));
   if(abs(h-.737)<.024||abs(h-.293)<.021)shell=vec3(.018,.019,.023);
   if(abs(h-.795)<.009)shell=vec3(.97,.51,.039);
   albedo=shell;rough=.14;
   if(h>.368&&h<.696&&strip<.211){
     vec3 reflectance=textureLod(localEnv,R,.86).rgb;
     float iridescence=smoothstep(.33,.9,nv);
     vec3 tint=mix(vec3(.39,.027,.014),vec3(.03,.175,.332),iridescence);
     if(h>.419&&h<.663&&strip<.20){
       gl_FragColor=vec4((.13+reflectance)*tint+vec3(.011,.026,.057),1.);
       return;
     }
     albedo=vec3(.013,.014,.017);rough=.42;
   }
  }
  albedo*=1.+grain*.16;
  albedo+=vec3(.049)*seam*step(.47,stitch);
  float lit=SAT(dot(N,sun));
  float diffuse=.57+.38*N.y;
  vec3 sky=skylight*diffuse;
  vec3 facing=mix(vec3(.38,.47,.68),vec3(.15,.43,.70),night);
  vec3 direct=sunlight*lit*shadow(p,N)*.43;
  vec3 ambient=sky+facing*(.18+.23*side)+vec3(.067,.041,.018);
  vec3 col=(ambient+direct)*albedo*ao;
  col+=facing*(.009+.067*fres)*ao;
  col+=textureLod(localEnv,R,rough*6.).rgb*(.021+.084*fres)*(1.-rough)*ao;
  float gloss=pow(SAT(dot(reflect(-V,N),sun)),49.);
  col+=direct*gloss*.081;
  gl_FragColor=vec4(col,1.);
 }`
class Stitch{
 constructor(){this.p=[];this.st=[];this.trim=[];this.idx=[]}
 surface(along,around,key,fn){
  const first=this.p.length/3
  for(let i=0;i<=along;i++)for(let j=0;j<=around;j++){
    const u=j/around,v=i/along
    const [x,y,z,ambient=1]=fn(u*TAU,v,i,j)
    this.p.push(x,y,z);this.st.push(u,v);this.trim.push(key,ambient)
    if(i&&j){
      const k=first+i*(around+1)+j
      this.idx.push(k-around-2,k-1,k,k-around-2,k,k-around-1)
    }
  }
 }
 rings(rows,key,n=14){
  this.surface(rows.length-1,n,key,(a,v,i)=>{
   const [x,y,z,r,h,ao=1]=rows[i]
   return [x+r*cos(a),y+h*sin(a),z,ao]
  })
 }
 oval(x,y,z,w,h,d,key,n=14){
   this.surface(9,n,key,(a,v)=>{
    const b=(v-.5)*PI
    return [x+cos(b)*cos(a)*w,y+sin(b)*h,z+sin(a)*cos(b)*d,.76+v*.26]
   })
 }
 build(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(this.st,2))
  g.setAttribute('trim',new T.Float32BufferAttribute(this.trim,2))
  g.setIndex(this.idx);g.computeVertexNormals();g.computeBoundingSphere()
  return g
 }
}
function gloves(w){
 const b=new Stitch()
 for(const s of [-1,1]){
  const X=(x=0)=>(w+x)*s
  // Cuff and palm. Width and depth taper into the knuckles.
  b.rings([
   [X(.042),-.059,-.151,.029,.035,.68],[X(.036),-.055,-.146,.046,.054,.83],
   [X(.028),-.051,-.131,.046,.052],[X(.022),-.042,-.104,.043,.049],
   [X(.021),-.041,-.101,.043,.048],[X(.019),-.037,-.091,.039,.045],
   [X(.018),-.032,-.082,.04,.045],[X(.017),-.027,-.077,.036,.042]
  ],1,20)
  b.rings([
   [X(.021),-.039,-.093,.037,.04,.76],[X(.018),-.022,-.076,.038,.045,.93],
   [X(.013),-.012,-.062,.04,.05],[X(.01),.003,-.048,.043,.053],
   [X(.012),.008,-.034,.046,.055],[X(.015),.012,-.024,.045,.051,.98],
   [X(.019),.012,-.012,.037,.049,.79],[X(.024),.014,-.002,.032,.043,.64]
  ],0,24)
  // Individual fingers curl around the padded rim from the outside.
  for(let j=0;j<4;j++){
    const y=.051-.0232*j,r=.0125-.00068*j
    b.surface(16,12,2,(a,v)=>{
     const bend=-.48+v*2.88
     const width=(.0335-j*.00047)+r*cos(a)*1.13
     const taper=1-.92*easeTail(v)
     return [X(width*cos(bend)+.002),y-.006*v+r*sin(a)*taper,-.01+width*sin(bend)*taper+.014*easeTail(v),.96-.45*v]
    })
    b.oval(X(.021),y-.004,-.026,.018,r,.024,2,12)
    b.oval(X(.033),y-.004,-.025,.006,r*.76,.018,6,9)
  }
  // Opposing thumb resting inside the rim.
  b.rings([
   [X(-.022),.001,-.059,.012,.017,.84],[X(-.028),.019,-.044,.018,.02],
   [X(-.027),.036,-.024,.016,.018],[X(-.025),.045,-.012,.015,.017],
   [X(-.028),.052,-.001,.014,.013],[X(-.031),.054,.013,.009,.009],
   [X(-.031),.054,.019,.002,.001]
  ],2,16)
 }
 return b.build()
}
function easeTail(v){return clamp((v-.85)/.15,0,1)}
function torso(){
 const b=new Stitch()
 b.oval(0,-.409,-.048,.24,.276,.127,5,21)
 b.oval(0,-.19,-.034,.083,.125,.085,6)
 b.surface(32,42,7,(a,v)=>{
   const phi=(v-.5)*PI,k=max(0,cos(phi))**.61
   return [sin(a)*.126*k,sin(phi)*.143-.017,-.142*cos(a)*k-.012-.008*v,min(1,.54+.67*v)]
 })
 for(const x of [-1,1]){
  b.oval(x*.188,-.246,-.015,.082,.08,.096,5)
  b.oval(x*.116,-.021,.001,.012,.029,.028,6)
  b.oval(x*.122,-.021,.001,.009,.014,.014,3)
  b.rings([[x*.152,-.211,.002,.039,.011],[x*.140,-.225,.067,.039,.014],[x*.094,-.368,.083,.039,.079],[x*.068,-.533,.066,.029,.052]],4)
 }
 return b.build()
}
function sleeve(upper){
 const b=new Stitch()
 b.surface(27,16,5,(a,v)=>{
  const radius=upper?.076-.015*v:.063-.024*v
  const waves=.003*(.63*sin(v*61+cos(a))+.46*cos(v*25+sin(a*2)))
  const w=(radius+waves)*min(1,.34+v*7,.43+(1-v)*9)
  return [cos(a)*w,sin(a)*w,v,min(1,.63+v*2,1.21-.48*v)]
 })
 return b.build()
}
export function driver(body,hub,seat,index,L,paint){
 const face=vec(...seat)
 const m=shader(L,cutVS,cutFS,{paint})
 const use=(parent,g)=>mesh(parent,g,m,false,false,3)
 const w=[.167,.17,.171,.178,.177,.177,.175][index]
 const suit=use(body,torso()),hands=use(hub,gloves(w))
 suit.position.copy(face).add(vec(0,0,-.076))
 const up=sleeve(true),lo=sleeve(false)
 const arms=[-1,1].map(s=>({
   upper:use(body,up),lower:use(body,lo),s,
   socket:face.clone().add(vec(s*.195,-.242,-.074)),
   offset:vec(s*(w+.022),-.039,-.085),
   wrist:vec(),elbow:vec()
 }))
 const z=vec(0,0,1),v=vec(),bend=vec()
 function segment(o,a,b){
   v.subVectors(b,a)
   o.scale.z=v.length()
   o.position.copy(a)
   o.quaternion.setFromUnitVectors(z,v.normalize())
 }
 return {
  update(inside){
   suit.visible=!inside
   for(const a of arms){
    const {upper,lower,s,socket,offset,wrist,elbow}=a
    wrist.copy(offset).applyQuaternion(hub.quaternion).add(hub.position)
    v.subVectors(wrist,socket)
    const len=max(.001,v.length())
    v.normalize()
    bend.set(s*.41,-1,-.12)
    bend.addScaledVector(v,-v.dot(bend)).normalize()
    const drop=sqrt(max(.009,.289*.289-.25*len*len))
    elbow.lerpVectors(socket,wrist,.48).addScaledVector(bend,drop*.8)
    segment(upper,socket,elbow)
    segment(lower,elbow,wrist)
    upper.visible=!inside
   }
  },
  dispose(){
   for(const g of [suit.geometry,hands.geometry,up,lo])g.dispose()
   m.dispose()
  }
 }
}
