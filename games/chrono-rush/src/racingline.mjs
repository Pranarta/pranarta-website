// An optional overlay, fed only by the recorded frames of the selected car.
// Coordinates stay in the 3D world so the line respects hills and occlusion.
import * as T from 'three'
import {point} from './path.mjs'
import {mesh,shader,vec} from './lights.mjs'
const vs=`
 attribute vec4 info;
 varying vec4 track;
 void main(){
  track=info;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`
const fs=`
 varying vec4 track;
 uniform float isProbe;
 void main(){
  if(isProbe>.5)discard;
  float edge=abs(track.x);
  float aa=clamp(fwidth(edge)*.78,.01,.44);
  float fade=(1.-smoothstep(.93-aa,1.+aa,edge))*smoothstep(-.4,.74,track.w)*(1.-smoothstep(41.,58.,track.w));
  vec3 c=mix(vec3(.019,1.02,1.65),vec3(1.71,.73,.027),max(0.,track.z));
  c=mix(c,vec3(2.,.058,.026),max(0.,-track.z));
  float dashed=abs(fract((track.y+edge*.72)/8.)-.5);
  float arrow=1.-smoothstep(.052,.11,dashed);
  float rim=1.-smoothstep(.04,.099+aa,abs(edge-.806));
  gl_FragColor=vec4(c*(.55+.81*rim+arrow),fade*(.54+.35*rim+.26*arrow));
 }`
export function racingLine(world,L){
 const p=new T.BufferAttribute(new Float32Array(59*2*3),3).setUsage(T.DynamicDrawUsage)
 const data=new T.BufferAttribute(new Float32Array(59*2*4),4).setUsage(T.DynamicDrawUsage)
 const indices=[]
 for(let i=0;i<58;i++){
   const k=i*2
   indices.push(k,k+1,k+2,k+2,k+1,k+3)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',p);g.setAttribute('info',data)
 g.setIndex(indices)
 const layer=mesh(world.scene,g,shader(L,vs,fs,{},{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),false,false)
 layer.frustumCulled=false;layer.renderOrder=4;layer.visible=false
 const v=vec()
 let rows=0
 function add(i,s,x,h,brake,boost,tick){
   for(let j=0;j<2;j++){
    const side=j*2-1
    point(world.t,s,x+side*.395,h+.078,v,!h)
    p.setXYZ(i*2+j,v.x,v.y,v.z)
    data.setXYZW(i*2+j,side,s,brake?-1:boost>0?1:0,tick)
   }
   rows=i+1
 }
 return function update(replay,time,id){
  layer.visible=false
  if(!replay)return
  rows=0
  replay.trace(time,id,add)
  if(rows<2)return
  // Collapse the unused tail at the last pair of vertices. Even at a
  // restart there is no geometry that bridges two discontinuous points.
  if(rows<59)for(let k=rows*2;k<118;k++){
   p.setXYZ(k,v.x,v.y,v.z)
   data.setXYZW(k,1,0,0,59)
  }
  p.needsUpdate=data.needsUpdate=true
  layer.visible=true
 }
}
