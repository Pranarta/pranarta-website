// Distances in metres, positive X to the driver's left. Fit a surface to
// each curved windscreen in (horizontal, uphill) glass coordinates. The
// blade and the water on the glass use the same local sweep geometry.
import * as T from 'three'
import {U,shader,mesh} from './lights.mjs'
const panes=[
 [.742,1.155,.328,[-.00916,.03957,.04904,-.10703,-.04108,-.31959]],
 [.875,.747,.47,[-.0066,-.05011,.05978,-.09691,-.05609,-.1621]],
 [.912,.768,.431,[-.0055,-.04997,.05408,-.06269,-.0584,-.15139]],
 [.998,.68,.461,[-.00942,-.02367,.08301,-.08089,-.09995,-.18526]],
 [.964,.836,.463,[.00153,-.07519,.0086,-.03914,.00096,-.08163]],
 [.962,.856,.49,[-.00348,-.07316,.09513,-.02473,-.09814,-.12643]],
 [.972,.970,.412,[-.00358,-.10509,.02703,.00786,-.02961,-.01828]]
]
// Only the parked wipers in the full model are substituted. The seal,
// wheel arches and door mouldings use the same dark rubber material.
const bounds=[
 [-52,740,858,463,843,1165],[-472,869,549,563,954,760],[-482,908,583,573,983,779],
 [-482,988,514,583,1068,695],[-502,972,639,588,1041,843],
 [-502,952,639,583,1060,872],[-522,955,773,603,1042,990]
]
export function parkedBlade(model,xyz,offset){
 const b=bounds[model]
 for(let i=0;i<3;i++){
   const k=xyz[offset+i]*.1
   if(k<b[i]-.7||k>b[i+3]+.7)return false
 }
 return true
}
export function paneUniforms(id){
 const [y,z,k]=panes[id],c=1/Math.hypot(1,k)
 return {pane:U(new T.Vector4(y,z,c,k*c)),bladeA:U(new T.Vector4()),bladeB:U(new T.Vector4()),
  wiping:U(0),phaseRain:U(0)}
}
export const onGlass=`
 uniform vec4 pane,bladeA,bladeB;
 uniform float wiping,phaseRain;
 // acos inverts the crank phase. This gives the actual age of the
 // cleared area at any point, including when a replay is scrubbed.
 float lastSweep(vec2 uv,vec4 blade){
   vec2 r=uv-blade.xy;
   float d=length(r);
   if(d<.071||d>abs(blade.w))return 5.;
   float angle=atan(r.y,r.x);
   float u=(angle-blade.z)/(blade.w>0.?2.279:-1.553);
   if(u<=0.||u>=1.)return 5.;
   float pass=.576*acos(1.-u*2.)/PI_;
   float back=1.152-pass;
   if(phaseRain<pass)return phaseRain+2.896-back;
   return phaseRain-(phaseRain>=back?back:pass);
 }
 vec4 wetGlass(vec3 q,vec3 N,vec3 V){
   vec2 delta=q.yz-pane.xy;
   vec2 uv=vec2(q.x,dot(delta,vec2(pane.w,-pane.z)));
   if(abs(q.x)>.675||uv.y<0.||uv.y>1.084)return beads(q.xy+vec2(.31,-.63)*q.z,N,V,1.);
   float age=min(lastSweep(uv,bladeA),lastSweep(uv,bladeB));
   float keep=smoothstep(.15,2.13,age);
   vec4 layer=beads(uv,N,V,keep);
   // A narrow wet edge trails the rubber. Avoid full-pane discoloration.
   float line=exp(-196.*abs(age-.022));
   layer.rgb+=vec3(.17,.21,.23)*line;
   layer.a=max(layer.a,line*.12);
   return layer;
 }`
const sweepVS=`
 attribute vec2 part;
 varying vec3 n;
 varying float shade;
 uniform vec4 pane,bladeA,bladeB;
 uniform float bend[6],crank;
 void main(){
  vec4 mount=part.x<.5?bladeA:bladeB;
  float angle=mount.z+crank*(mount.w>0.?2.279:-1.553);
  float ca=cos(angle),sa=sin(angle);
  vec2 spot=mount.xy+mat2(ca,sa,-sa,ca)*position.xy;
  float u=spot.x*spot.x,v=spot.y;
  float offset=bend[0]+u*(bend[1]+bend[3]*v+bend[5]*u)+v*(bend[2]+bend[4]*v)+position.z;
  vec3 p=vec3(spot.x,pane.xy+vec2(pane.w,-pane.z)*v+pane.zw*offset);
  vec2 up=vec2(pane.w,-pane.z);
  n=mat3(modelMatrix)*vec3(-sa*normal.y,up*(ca*normal.y)+pane.zw*normal.z);
  shade=part.y;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`
const sweepFS=`
 varying vec3 n;
 varying float shade;
 void main(){
  float a=abs(normalize(n).y);
  gl_FragColor=vec4((vec3(.003,.005,.008)+vec3(.023,.026,.031)*pow(a,9.))*shade,1.);
 }`
function mechanism(axes){
 const xyz=[],norm=[],part=[],indices=[]
 function strut(idx,length,rings,factor){
   const start=xyz.length/3,steps=8
   for(let j=0;j<rings.length;j++){
    const [u,w,h,offset,z]=rings[j]
    for(let i=0;i<steps;i++){
     const a=i/steps*Math.PI*2
     xyz.push(length*u,offset+w*.87*Math.cos(a),z+h*.89*Math.sin(a))
     norm.push(0,Math.cos(a),Math.sin(a))
     part.push(idx,factor)
     if(j){
      const k=start+j*steps+i,l=start+j*steps+(i+1)%steps
      indices.push(k-steps,k,l,l,l-steps,k-steps)
     }
    }
   }
 }
 axes.forEach((pivot,i)=>{
  const length=Math.abs(pivot.w)
  const blade=[]
  for(let j=0;j<=22;j++){
   const t=j/22
   blade.push([.134+t*.866,.0052,.0061,0,.0149])
  }
  strut(i,length,blade,.45)
  strut(i,length,[[.139,.0015,.002,0,.017],[.23,.005,.004,0,.023],[.44,.006,.005,0,.029],[.573,.007,.006,0,.031],[.73,.005,.005,0,.028],[.91,.004,.004,0,.021],[.993,.001,.002,0,.017]],1.)
  strut(i,length,[[0,.013,.012,0,.026],[.08,.011,.008,.003,.029],[.45,.006,.006,.011,.037],[.56,.006,.005,0,.038]],.76)
  strut(i,length,[[.5,.008,.008,0,.037],[.52,.012,.011,0,.037],[.582,.012,.011,0,.037],[.6,.005,.007,0,.037]],1.15)
 })
 const g=new T.BufferGeometry()
 for(const [name,list,width] of [['position',xyz,3],['normal',norm,3],['part',part,2]])g.setAttribute(name,new T.BufferAttribute(new Float32Array(list),width))
 g.setIndex(indices)
 return g
}
export function wipers(body,index,uniforms){
 const {pane,bladeA,bladeB,phaseRain,wiping}=uniforms
 const a=bladeA.value,b=bladeB.value,crank=U(0)
 if(index===0){a.set(.004,.033,.419,.642);b.set(0,0,0,0)}
 else{a.set(.473,.045,2.982,-.594);b.set(-.022,.032,2.896,-.543)}
 const mat=shader({},sweepVS,sweepFS,{pane,bladeA,bladeB,bend:U(panes[index][3]),crank})
 const blade=mesh(body,mechanism(index?[a,b]:[a]),mat,false,false)
 blade.frustumCulled=false;blade.renderOrder=2
 return {
  update(on,time){
   blade.visible=on
   wiping.value=on?1:0
   if(!on)return
   const cycle=phaseRain.value=(time+1.548)%2.896
   crank.value=cycle>1.152?0:.5-.5*Math.cos(cycle*Math.PI/.576)
  },
  dispose(){blade.geometry.dispose();mat.dispose()}
 }
}
