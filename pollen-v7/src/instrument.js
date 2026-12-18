import * as T from 'three';
import {alloyTexture,material,forge,fields,identify} from './metal.js';

const lerp=(a,b,t)=>a+(b-a)*t;
// The playable handpan lives entirely inside the optional instrument and
// studio dialogs. Initialise the metal and the audio bank only on demand.
export function createInstrument(canvas) {
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
  const camera=new T.PerspectiveCamera(29,1,.04,80),world=new T.Scene();
  const metal=material(alloyTexture()),drum=new T.Mesh(forge(innerWidth<=760),metal),holder=new T.Group();
  world.add(holder);holder.add(drum);
  const ray=new T.Raycaster(),rayPoint=new T.Vector2(),local=new T.Vector3(),screen=new T.Vector3();
  let w=1,h=1,ar=1,spin=0,tilt=0,hover=-1,sx=.5,sy=.55,diam=1,beat=0,desiredSpin=0,desiredTilt=0,studio=false;
  function size(){
    if(!canvas.clientWidth||!canvas.clientHeight)return;
    w=canvas.clientWidth;h=canvas.clientHeight;ar=w/h;
    renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(2350000/(w*h))));
    renderer.setSize(w,h,false);
    camera.aspect=ar;camera.updateProjectionMatrix();
  }
  size();
  function render(s,t,dt,staticMode){
    const small=ar<=1.01;
    sx=studio||small?.5:.312;sy=studio||!small?.5:.324;
    diam=studio?.978:Math.min(ar*(small?.824:.485),small?.389:.79);
    camera.position.z=(1/Math.tan(T.MathUtils.degToRad(camera.fov/2)))/diam;
    camera.setViewOffset(w,h,(.5-sx)*w,(.5-sy)*h,w,h);camera.updateMatrixWorld();
    spin=lerp(spin,desiredSpin,staticMode?1:1-Math.exp(-dt*17));
    tilt=lerp(tilt,desiredTilt,staticMode?1:1-Math.exp(-dt*15));
    holder.rotation.x=studio?0:tilt-.092;drum.rotation.z=studio?0:spin;
    metal.uniforms.time.value=t;metal.uniforms.phase.value=1;
    for(let hit of metal.uniforms.hits.value)hit.z+=dt;
    const foc=metal.uniforms.focus.value;
    if(hover>=0){foc.x=fields[hover].x;foc.y=fields[hover].y}
    foc.z=lerp(foc.z,hover<0?0:1,1-Math.exp(-dt*14));
    renderer.render(world,camera);
    if(!canvas.classList.contains('loaded'))canvas.classList.add('loaded');
  }
  function project(i){
    const f=fields[i];screen.set(f.x,f.y,f.z+(i?-.085:.073));
    screen.applyMatrix4(drum.matrixWorld).project(camera);
    return [(screen.x+1)*w/2,(1-screen.y)*h/2];
  }
  function hitTest(x,y,onlyNotes=false){
    if(Math.hypot((x/w-sx)*ar,y/h-sy)>diam*.63)return -1;
    let nearest=-1,near=Math.max(16,diam*h*.068);
    for(let i=0;i<fields.length;i++){
      const [cx,cy]=project(i),dist=Math.hypot(cx-x,cy-y);
      if(dist<near){nearest=i;near=dist}
    }
    if(nearest>=0||onlyNotes)return nearest;
    rayPoint.set(2*x/w-1,1-2*y/h);ray.setFromCamera(rayPoint,camera);
    const hits=ray.intersectObject(drum,false);
    if(!hits.length)return -1;
    drum.worldToLocal(local.copy(hits[0].point));return identify(local.x,local.y);
  }
  return {size,render,project,hitTest,
    finish(index){metal.uniforms.finish.value=index},
    hover(i){hover=i},
    rotate(dx,dy){desiredSpin+=dx*4.5/Math.min(w,h);desiredTilt=Math.min(.48,Math.max(-.34,desiredTilt+dy*2/h))},
    rest(){desiredTilt=0},
    studio(on){studio=on;this.reset();hover=-1;size()},
    reset(){spin=desiredSpin=0;tilt=desiredTilt=0},
    diameter:()=>diam*h,
    hit(i,force=1){metal.uniforms.hits.value[beat++%4].set(fields[i].x,fields[i].y,0,force)}
  };
}
