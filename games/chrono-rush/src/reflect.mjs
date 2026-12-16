import * as T from 'three'
import {vec} from './lights.mjs'
// Project the reflected camera exactly onto the tangent plane of the road.
// The final pass fades it gently where the bank changes or the road dips.
export function reflectRoad(optics,scene,camera,showroom){
 const {L,r,quality:q}=optics
 const u=scene.userData.mirror
 if(!u)return
 u.mirrorOn.value=0
 if(q===0||(!showroom&&L.region.value!==2)||L.focusH.value>1)return
 if(!optics.planeRT){
  optics.planeRT=new T.WebGLRenderTarget(1,1,{depthBuffer:true,type:optics.float?T.HalfFloatType:T.UnsignedByteType})
  optics.mirrorCam=new T.PerspectiveCamera()
  optics.mirrorCam.layers.set(3)
 }
 const mirror=optics.mirrorCam,probe=optics.planeRT
 const scale=showroom?.54:q===3?.5:.355
 const w=Math.min(showroom?1440:860,Math.ceil(optics.hdr.width*scale))
 probe.setSize(w,Math.ceil(w*optics.hdr.height/optics.hdr.width))
 const dir=vec().crossVectors(L.focusR.value,L.focusF.value).normalize()
 const ref=L.focusP.value.clone()
 ref.y-=L.focusH.value
 const plane=new T.Plane().setFromNormalAndCoplanarPoint(dir,ref)
 const distance=plane.distanceToPoint(camera.position)
 if(distance<.19)return
 const dest=camera.getWorldDirection(vec()).reflect(dir)
 mirror.position.copy(camera.position).addScaledVector(dir,-2*distance)
 mirror.up.set(0,1,0).applyQuaternion(camera.quaternion).reflect(dir).negate()
 mirror.lookAt(dest.add(mirror.position))
 mirror.projectionMatrix.copy(camera.projectionMatrix)
 mirror.updateMatrixWorld()
 // Replace the near plane with the road itself to clip the underpass.
 plane.applyMatrix4(mirror.matrixWorldInverse)
 const clip=new T.Vector4(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant+.024)
 const mat=mirror.projectionMatrix,el=mat.elements
 const edge=new T.Vector4((Math.sign(clip.x)+el[8])/el[0],(Math.sign(clip.y)+el[9])/el[5],-1,(1+el[10])/el[14])
 const dot=clip.dot(edge)
 if(dot<.0001)return
 clip.multiplyScalar(2/dot)
 el[2]=clip.x;el[6]=clip.y;el[10]=clip.z+1;el[14]=clip.w
 u.mirrorVP.value.multiplyMatrices(mat,mirror.matrixWorldInverse)
 r.setRenderTarget(probe);L.isProbe.value=1
 r.render(scene,mirror)
 u.mirrorMap.value=probe.texture
 u.mirrorOn.value=L.region.value===2?1:L.wet.value*.81
 L.isProbe.value=0
}

// A single wide camera provides a continuous field of view to all three
// mirrors. Each wing mirror samples its own side of this image. The car
// carrying the camera is omitted to avoid drawing its reflections recursively.
export function renderRear(optics,scene,time){
 const {mirrorCar:car,quality:q,r,L}=optics
 L.rearReady.value=0
 if(!car||q<1){optics.lastRear=null;return}
 if(!optics.rearRT){
  optics.rearRT=new T.WebGLRenderTarget(1,1,{depthBuffer:true,type:optics.float?T.HalfFloatType:T.UnsignedByteType})
  optics.rearCam=new T.PerspectiveCamera(33,2.77,.18,3120)
 }
 const cam=optics.rearCam,rt=optics.rearRT
 const next=car!==optics.lastRear||Math.abs(time-optics.rearTime)>[0,.072,.036,.016][q]||L.focusP.value.distanceTo(cam.position)>8
 if(next){
  optics.lastRear=car;optics.rearTime=time
  const w=[0,224,416,640][q]
  rt.setSize(w,Math.ceil(w/2.77))
  const f=L.focusF.value,p=L.focusP.value,u=vec().crossVectors(L.focusR.value,f).normalize()
  cam.up.copy(u)
  cam.position.copy(p).addScaledVector(f,-1.62).addScaledVector(u,1.26)
  cam.lookAt(cam.position.clone().addScaledVector(f,-22).addScaledVector(u,-2.14));cam.updateMatrixWorld()
  const save=car.container.visible
  car.container.visible=false
  L.rearView.value=null;L.isProbe.value=1
  r.setRenderTarget(rt);r.render(scene,cam)
  L.isProbe.value=0;car.container.visible=save
 }
 L.rearView.value=rt.texture
 L.rearReady.value=1
}
