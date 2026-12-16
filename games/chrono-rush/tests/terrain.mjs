import * as T from 'three'
import {route,at} from '../src/course.mjs'
import {point,ground} from '../src/path.mjs'
import {vec,lightKit} from '../src/lights.mjs'
import {addTerrain} from '../src/heights.mjs'
import {buildCity} from '../src/city.mjs'
import assert from 'node:assert/strict'
globalThis.__DEV__=true
let frames=0,worst=100
for(const q of [0,2])for(let i=0;i<12;i++){
 const scene=new T.Scene(),L=lightKit(),t=route(i)
 L.quality.value=q
 const land=t.world===2?buildCity(t,scene,L):addTerrain(scene,L,t,{})
 const a=t.total+111
 let bad=0,under=0
 for(const o of scene.children){
  const g=o.geometry,pts=g.getAttribute('position')
  g.computeBoundingSphere()
  assert(Number.isFinite(g.boundingSphere.radius))
  for(let k=0;k<pts.count;k++){
   const h=pts.getY(k)
   if(h< -19||h>29||o.frustumCulled===false||o.position.y)continue
   const x=pts.getX(k),z=pts.getZ(k)
   const d=land.dist(x,z)
   if(d<14){
    for(let s=-48;s<=a;s+=2){
     const dist=Math.hypot(x-at(t.wx,s),z+at(t.wz,s)+Math.min(s,0))
     if(dist>13.4)continue
     const limit=ground(t,s,0,false)
     const delta=h-limit
     if(delta>=-1.6){
      worst=Math.min(worst,delta)
      if(delta<12.5&&++bad<3)console.log({q,i,k,s,delta,x,z})
     }else under++
    }
   }
   frames++
  }
 }
 if(bad)console.log('intersections',i,q,bad)
 assert.equal(bad,0)
}
console.log('checked',frames,'points across all 12 stages at two detail levels. Minimum overhead clearance',worst.toFixed(2))
