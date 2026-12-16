import * as T from 'three'
import {Batch} from './path.mjs'
import {vec,mesh} from './lights.mjs'
// All aero parts are modelled in body space. The profile of the wing and
// diffuser follows the shell, so the cast shadow and reflections agree.
const carbon=42,trim=8,accent=0
function prototype(b){
 const across=vec(1,0,0),up=vec(0,1,0),fw=vec(0,0,1)
 // Sweep a closed section between consecutive ribs.
 function sweep(sections,tag=carbon,seal=true){
  const n=sections[0].length
  for(let i=1;i<sections.length;i++){
   const a=sections[i-1],d=sections[i]
   for(let j=0;j<n;j++){
    const k=(j+1)%n
    b.quad(a[j],d[j],d[k],a[k],tag)
   }
  }
  if(seal)for(const edge of [sections[0],sections.at(-1)])for(let k=1;k+2<n;k++){
   b.quad(edge[0],edge[k],edge[k+1],edge[k+2],tag)
   k++
  }
 }
 function profile(x,y,z,depth,twist){
  return [[.52,.02],[.45,.078],[.26,.152],[-.12,.146],[-.55,.09],[-.53,.042],[-.14,.017],[.29,-.042]].map(([u,v])=>vec(x,y+depth*(v-twist*u),z+u*depth))
 }
 // Twin airfoil with a swept centre and swan-neck aluminium pylons.
 for(const [h,z,d,inc] of [[1.229,-1.944,.293,.177],[1.317,-2.131,.091,.52]]){
  sweep([-.973,-.879,-.65,-.34,0,.34,.65,.879,.973].map(x=>profile(x,h+.033*x*x,z-.11*x*x,d*(1-.17*x*x),inc)))
 }
 for(const s of [-1,1]){
  const side=(x,p)=>p.map(([y,z])=>vec(s*x,y,z))
  const plate=[[1.155,-1.88],[1.245,-1.848],[1.33,-1.96],[1.416,-2.281],[1.36,-2.313],[1.165,-2.184]]
  sweep([side(.968,plate),side(.983,plate)])
  b.beam(vec(.986*s,1.202,-2.111),vec(.986*s,1.365,-2.249),.008,.036,accent)
  b.beam(vec(.986*s,1.219,-2.049),vec(.986*s,1.375,-2.187),.008,.007,trim)
  const arm=[[.773,-1.719],[.798,-1.53],[1.248,-1.714],[1.311,-1.816],[1.284,-2.03],[1.235,-1.99],[1.233,-1.826],[1.179,-1.8]]
  sweep([side(.431,arm),side(.454,arm)])
  b.beam(vec(.443*s,1.29,-1.914),vec(.443*s,1.338,-2.151),.018,.036)
  for(const z of [-1.62,-1.74])b.tube(vec(.473*s,.864,z),vec(.473*s,.903,z),.015,trim,10)
  const skid=(x,y,z,deep)=>[vec(s*.76,y,z),vec(s*x,y,z),vec(s*x,y-deep,z),vec(s*.76,y-deep,z)]
  sweep([skid(.955,.221,1.015,.084),skid(.963,.159,.64,.036),skid(.961,.152,-.23,.035),skid(1.012,.179,-.97,.054)])
  b.beam(vec(s*.965,.139,.652),vec(s*1.013,.152,-.944),.008,.015,accent)
  for(let m=0;m<2;m++){
   const y=.326+m*.114
   b.beam(vec(s*.721,y,2.067),vec(s*.933,y+.065,1.818),.084,.019)
  }
  for(let k=0;k<4;k++){
   const x=.127+k*.215
   const fins=[[.212,-1.904],[.362,-2.253],[.124,-2.291],[.107,-1.938]]
   sweep([side(x,fins),side(x+.016,fins)])
  }
 }
 const splitter=(x,y,z,w)=>[vec(x,y,z),vec(x,y,z-w),vec(x,y-.04,z-w),vec(x,y-.04,z)]
 sweep([-.966,-.84,-.63,-.44,-.13,0,.13,.44,.63,.84,.966].map(x=>splitter(x,.154+.038*x*x,2.34-.18*x*x-.296*x**6,.25+.209*x*x)))
 for(const s of [-1,1])b.beam(vec(0,.141,2.343),vec(s*.445,.151,2.309),.008,.009,accent)
 b.box(vec(0,.19,-2.06),across,up,fw,1.671,.05,.402,carbon)
 b.box(vec(0,.359,-2.245),across,up,fw,.215,.056,.052,carbon)
 for(let i=-3;i<=3;i++)b.box(vec(i*.027,.36,-2.272),across,up,fw,.02,.026,.008,4)
}
function driverScreen(b){
 // The electric car has a single centre touchscreen. Add a dedicated
 // instrument binnacle attached to the top of the steering column.
 const z=.677,x=.368,y=1.008
 b.box(vec(x,y,z),vec(1,0,0),vec(0,1,0),vec(0,0,1),.213,.103,.015,6)
 b.box(vec(x,y-.059,z+.022),vec(1,0,0),vec(0,1,0),vec(0,0,1),.176,.068,.071,6)
 const n=vec(0,0,-1),k=b.n
 for(const [sx,sy] of [[1,1],[-1,1],[-1,-1],[1,-1]])b.vertex(vec(x+sx*.102,y+sy*.047,z-.008),n,sx>0?.004:.493,sy>0?.002:.248,18)
 b.idx.push(k,k+1,k+2,k,k+2,k+3)
}
export function equipment(body,kind,mat,ghost){
 if(kind!==7&&kind!==6)return null
 const b=new Batch()
 if(kind===7)prototype(b)
 if(kind===6)driverScreen(b)
 const g=b.geometry(),fx=[]
 for(let i=0;i<b.n;i++)fx.push(b.tex[i*2],b.tex[i*2+1],b.tags[i*4],b.tags[i*4+1])
 g.setAttribute('finish',new T.Float32BufferAttribute(fx,4))
 const part=mesh(body,g,mat,!ghost,false)
 if(!ghost)part.layers.enable(3)
 part.renderOrder=1
 return {dispose:()=>g.dispose()}
}
