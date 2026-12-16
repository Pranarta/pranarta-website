import * as T from 'three'
import {growForest,addWater} from './forest.mjs'
import {buildCity} from './city.mjs'
import {addTerrain} from './heights.mjs'
import {addSky,configure,discard,U,vec,mesh,shader,common} from './lights.mjs'
import {addStructures} from './structures.mjs'
import {addPavement} from './ribbon.mjs'
import {frame,transform,point,shift,vecUp} from './path.mjs'
export function circuit(t,L,maps,lang=0){
 const scene=new T.Scene()
 const env=configure(L,t,maps['sky'+t.world])
 scene.userData.track=t
 addSky(scene,L)
 const mirror={mirrorMap:U(null),mirrorVP:U(new T.Matrix4()),mirrorOn:U(0)}
 scene.userData.mirror=mirror
 const pavement=addPavement(scene,L,t,maps,mirror)
 const signs=addStructures(scene,L,t,maps,lang)
 const terrain=t.world===2?buildCity(t,scene,L):addTerrain(scene,L,t,maps)
 scene.traverse(o=>{if(o.isMesh&&o.material!==pavement&&o.layers.isEnabled(0))o.layers.enable(3)})
 addWater(scene,L,t,maps)
 const trees=t.world===0?growForest(t,scene,L,terrain):null
 L.haveEnv.value=0
 return {scene,t,mirror,env,terrain,dispose(){trees?.dispose();signs.dispose();discard(scene)}}
}
export function vehiclePose(o,t,state,L=null){
 const {s,x,air=0,v=0,dx=0,turn=0,spin=0,vy=0,lean=0,dive=0,stroke=0,braking=false,pov=false}=state
 const frame3=transform(t,o,s,x,air,air?Math.atan2(vy,Math.max(28,v))*.65:0)
 o.root.rotation.y=-Math.atan2(dx,Math.max(15,v))*.71-turn*.064
 o.tune({wheelAngle:turn*.32,spin,lean,dive,stroke,brake:Number(braking),air,pov,rpm:state.rpm,boost:state.boost})
 const {p,f,u,right}=frame3
 if(L){
   L.station.value=s;L.across.value=x
   L.focusP.value.copy(p);L.focusR.value.copy(right);L.focusF.value.copy(f)
   L.focusH.value=air;L.speed.value=v;L.braking.value=Number(braking)
 }
 return frame3
}
export function still(camera,F,angle,height,distance,focus=.635,offset=0){
 const {p,f,right,u}=F
 camera.position.copy(p).addScaledVector(right,Math.sin(angle)*distance).addScaledVector(f,-Math.cos(angle)*distance).addScaledVector(u,height)
 const target=shift(p,u,focus)
 if(offset)target.addScaledVector(right,Math.cos(angle)*offset).addScaledVector(f,Math.sin(angle)*offset)
 camera.up.copy(vecUp)
 camera.lookAt(target)
 camera.updateMatrixWorld()
}
