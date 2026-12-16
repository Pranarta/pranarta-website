import * as T from 'three'
import {vec,clamp,mix,ease} from './lights.mjs'
import {ground,point,frame,ramp,shift,vecUp} from './path.mjs'
import {at} from './course.mjs'
import {still} from './world.mjs'
const {abs,sin,cos,min,max,PI,exp,atan2}=Math
function lens(camera,fov){
 if(abs(camera.fov-fov)>.007){
  camera.fov=fov;camera.updateProjectionMatrix()
 }
}
export function cameraRig(){
 return {yaw:0,velocity:0,turn:0,tilt:0,uphill:0,height:0,speed:0,bump:0,zoom:0,prev:-30000,
  orbit:.63,sky:1.04,reach:6.16,bearing:0,mode:-1,fadeIn:0}
}
export const cameraNames=[['Poursuite','Chase'],['Haute','High'],['Capot','Hood'],['Cockpit','Cockpit']]
export function driveCamera(camera,rig,t,r,ref,car,mode,rear,time,dt,reduce=false){
 const {p,f,right,u}=ref
 const w=camera.aspect,s=r.s,x=r.x
 const snap=abs(rig.prev-s)>12||rig.mode!==mode||rig.reverse!==rear||dt<0
 rig.prev=s;rig.mode=mode;rig.reverse=rear
 const filter=(key,want,k)=>rig[key]=snap?want:mix(rig[key],want,1-exp(-min(.14,dt)*k))
 const airborne=!!r.air
 const jump=r.air||ramp(t,s)
 const v=filter('speed',r.v,6)
 const high=mode===1
 const near=mode>1&&!rear
 const narrow=clamp(1.43-w,0,1)
 const boost=filter('zoom',r.boost>0?1:0,r.boost?.15*64:4)
 const lateral=filter('turn',clamp(atan2(r.dx,max(18,v)),-.36,.36),5.2)
 const corner=at(t.heading,s+min(34,9+v*.39))-at(t.heading,s)
 const bend=filter('yaw',corner*(near?.16:.33)+lateral*(near?.66:.43),7.4)
 const pitch=filter('uphill',(ground(t,s+12,x,false)-ground(t,s-4,x,false))/16,8.5)
 const air=filter('height',jump,airborne?13:18)
 const sway=reduce?0:1
 const tiny=sin(time*67)*sin(time*19.4)*.009*min(1,v/56)*sway
 const shock=cos(time*86)*rig.bump*.082*sway
 rig.bump*=exp(-max(dt,0)*12)
 let direction=at(t.heading,s)+bend
 let shake=sway*(sin(time*43)*rig.bump*.086+tiny)
 const speedZoom=reduce?0:(v-46)*.087+boost*3.35
 if(rear){
  lens(camera,61+narrow*17)
  camera.up.copy(vecUp)
  camera.position.copy(p).addScaledVector(right,-.15).addScaledVector(u,2.4).addScaledVector(f,5.75)
  const dest=shift(p,u,.97,f,-7.2)
  camera.lookAt(dest)
 }else if(near){
  const cockpit=mode===3
  lens(camera,(cockpit?79.3:65)+speedZoom+narrow*14)
  const seat=cockpit?car.spec.seat:[0,1.19,.51]
  car.body.updateWorldMatrix(true,false)
  camera.position.fromArray(seat)
  if(cockpit)camera.position.z-=[.063,.151,.0,.089,.161,.132,.154][car.index]
  camera.position.applyMatrix4(car.body.matrixWorld)
  camera.position.addScaledVector(vecUp,tiny*.45+shock*.54)
  camera.up.copy(u).addScaledVector(right,r.lean*.38).normalize()
  const z=vec(sin(direction),pitch+(cockpit?-[.109,.121,.092,.114,.11,.105,.116][car.index]:-.122)+r.vy*.007+r.dive*.2+shock*.031,-cos(direction))
  if(airborne)z.y-=.03
  camera.lookAt(z.add(camera.position))
 }else{
  // Follow the physical centre of the car through take-off and landing.
  // Ease only the framing, so a rapid ascent never outruns the chase rig.
  const liftRatio=ease(0,t.hyper?19:7,air)
  const dist=(high?8.26:6.54)+(high?1.39:1.83)*narrow+.15*boost*sway+liftRatio*(t.hyper?1.76:.64)
  const lift=(high?4.1:2.55)+narrow*.54+liftRatio*(t.hyper?1.78:.78)+tiny+shock
  const yaw=at(t.heading,s)+lateral*.44+corner*.09
  let h=p.y+lift-pitch*dist
  h=max(h,ground(t,s-dist,x,true)+1.16)
  const offset=clamp(x+dist*sin(at(t.heading,s)-yaw),-10.08,10.08)-x
  camera.position.set(p.x-dist*sin(yaw),h,p.z+dist*cos(yaw))
  camera.position.addScaledVector(right,offset*.32+shake)
  const aim=vec(sin(direction),pitch-(high?.175:.111)-liftRatio*(t.hyper?.144:.083)+(shock*.22),-cos(direction))
  // A subtle roll follows the banking, with no free yaw oscillation.
  camera.up.copy(vecUp).addScaledVector(right,-right.y*.47+r.lean*.32*sway).normalize()
  camera.lookAt(aim.add(camera.position))
  lens(camera,(high?60:54.3)+narrow*17+speedZoom)
 }
 camera.updateMatrixWorld()
 return boost
}
export const photoDistance=aspect=>Math.max(6.93,Math.min(26,8.34/aspect+.91))
export function galleryCamera(camera,rig,ref,layout='wide',drawer=false,motion=0,photo=false){
 const w=camera.aspect
 const portrait=layout==='portrait',short=layout==='short'
 const angle=rig.orbit+(photo?0:motion*.065)
 const y=rig.sky+(photo?0:motion*.07)
 let aspect=clamp(1.74/w,.76,3.8)
 const lensAngle=photo?36:portrait?51:short?37:35.4
 const dist=rig.reach*(photo?1:portrait?max(1.07,1.66/w*.61):max(1.08,aspect*1.04))
 lens(camera,lensAngle)
 // Adjust the lens shift instead of pointing past the subject. Changing
 // sides on a long car should not put its rear bumper outside the frame.
 still(camera,ref,angle,y,dist,.674,0)
 if(photo)return
 let x1=5,x2=-5,y1=5,y2=-5
 for(const x of [-.968,.968])for(const d of [-2.4,2.4])for(const h of [.11,1.31]){
  const p=shift(ref.p,ref.right,x,ref.f,h>1?d*.66:d,ref.u,h).project(camera)
  x1=min(x1,p.x);x2=max(x2,p.x);y1=min(y1,p.y);y2=max(y2,p.y)
 }
 const extent=x2-x1,maxWidth=portrait?1.79:1.168
 const scale=min(1,maxWidth/extent,(portrait?.43:1.09)/(y2-y1))
 const matrix=camera.projectionMatrix
 matrix.elements[0]*=scale;matrix.elements[5]*=scale
 matrix.elements[8]=.5*(x1+x2)*scale-(portrait?0:drawer?.376:.347)
 matrix.elements[9]=.5*(y1+y2)*scale-(portrait?.366:short?.084:.11)
 camera.projectionMatrixInverse.copy(matrix).invert()
 camera.userData.shifted=true
}

// Race director. All cuts use track distance, so they are exactly repeatable
// after a seek or a speed change. A camera never advances the race physics.
export function raceDirector(camera,t,r,ref){
 const {s,x}=r,narrow=clamp(1.46-camera.aspect,0,1)
 const follow=t.hyper?395:0
 const jump=t.jumps.find(q=>s>=q.pos-29&&s<=(t.hyper?q.pos+follow:q.end+68))
 const len=139,shot=Math.floor((s+22)/len)
 const progress=((s+22)/len)%1
 const mode=(shot+t.level*2)%5
 const offset=(v)=>clamp(v,-10.54,10.54)
 let station=s,lat=x,height=2.3,lift=0,scale=3.12,offsetY=.74
 if(jump){
  const u=(s-jump.pos+29)/(t.hyper?follow+29:jump.end-jump.pos+97)
  // Choose from the approach line instead of flipping as the car passes centre.
  const side=at(t.curve,jump.end+74)<0?1:-1
  const gap=max(4.5,8.5+1.6*sin(u*PI))
  station=s+7.13-14.4*u
  lat=offset(x+side*gap)
  // Follow the takeoff slope continuously. A straight cut to airborne
  // height on the lip used to move the replay camera by over two metres.
  height=2.59+1.33*sin(u*PI)+max(0,6.6-abs(lat-x))*.67
  lift=(r.air||ramp(t,s))*(t.hyper?.89:.76)
  scale=3.33
 }else if(mode===0){
  // Low tracking rig sweeping out from the front quarter.
  const side=t.index%2?1:-1
  station=s+8.94-3.01*progress
  lat=offset(x+side*(3.46+4*progress))
  height=2.46-.84*progress
  scale=3.02
 }else if(mode===1){
  // A low camera fixed to the inside of a corner, panning with the car.
  station=min(t.total+98,(shot+.54)*len-22)
  lat=at(t.curve,station)>=0?10.32:-10.32
  height=3.87
  scale=3.27
 }else if(mode===2){
  // Floating chase, looking down the entry line.
  station=s-11.52+progress*4.43
  lat=offset(x-3.92+progress*7.61)
  height=5.44-1.11*progress
  scale=4.09;offsetY=1.08
 }else if(mode===3){
  station=s+10.06+progress*8.01
  lat=offset(x+7.23-12.65*progress)
  height=4.61-progress*2.17
  scale=3.98
 }else{
  station=s-6.02-progress*3.35
  lat=offset(x+(shot%2?-1:1)*6.07)
  height=1.54+progress*.49
  scale=2.97
 }
 station=clamp(station,-35,t.total+108)
 point(t,station,lat,height+lift,camera.position,!!jump?false:true)
 const to=shift(ref.p,ref.u,offsetY)
 // Keep cameras just inside the Armco and clear of all other cars.
 if(jump){
  camera.position.y=max(camera.position.y,ground(t,station,lat,true)+1.88)
 }else if(abs(station-s)<5.4&&abs(x-lat)<3.45){
  const clearance=(1-ease(0,5.4,abs(station-s)))*(1-ease(0,3.45,abs(x-lat)))
  camera.position.y+=clearance*3.35
 }
 const d=to.distanceTo(camera.position)
 camera.up.copy(vecUp)
 camera.lookAt(to)
 lens(camera,clamp(Math.atan2(scale*(1+.84*narrow),d)*360/PI,11.8+5.9*narrow,63+narrow*21))
 camera.updateMatrixWorld()
}
