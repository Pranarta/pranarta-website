import * as T from 'three';
import {alloyTexture,fields} from './metal.js';
import {crystal,crown} from './crystal.js';
import {createResonance} from './resonance.js';
import {sea} from './sea.js';
const clamp=x=>Math.max(0,Math.min(1,x)), lerp=(a,b,t)=>a+(b-a)*t;
const ease=(a,b,n)=>{let x=clamp((n-a)/(b-a));return x*x*(3-2*x)};
const path=(s,keys)=>{let j=keys.findIndex(x=>x[0]>=s); if(j<=0)return keys[j<0?keys.length-1:0].slice(1);const p=keys[j-1],q=keys[j];return p.slice(1).map((v,i)=>lerp(v,q[i+1],ease(p[0],q[0],s)))};

function makeDiffusion(target){
  const scene=new T.Scene(),u={lightField:{value:target.texture},stepSize:{value:new T.Vector2()}};
  const mat=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`varying vec2 v;uniform vec2 stepSize;uniform sampler2D lightField;
      void main(){
        vec2 st=stepSize,sc=vec2(st.x,-st.y),xx=vec2(st.x,0.)*1.48,yy=vec2(0.,st.y)*1.48;
        vec4 blur=texture2D(lightField,v)*.2;
        blur+=.112*(texture2D(lightField,v-st)+texture2D(lightField,v+st)+texture2D(lightField,v-sc)+texture2D(lightField,v+sc));
        blur+=.088*(texture2D(lightField,v-xx)+texture2D(lightField,v+xx)+texture2D(lightField,v-yy)+texture2D(lightField,v+yy));
        gl_FragColor=blur;
      }`});
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat);quad.frustumCulled=false;scene.add(quad);
  return {scene,stepSize:u.stepSize};
}
export function createJourney(canvas,asset,invalidate){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'high-performance'});
  const camera=new T.PerspectiveCamera(29,1,.04,80),flatCam=new T.OrthographicCamera(-1,1,1,-1,0,2);
  const objectScene=new T.Scene(),background=new T.Scene(),holder=new T.Group();
  let small=innerWidth<760;
  const target=new T.WebGLRenderTarget(1,1,{samples:0});
  const reverse=new T.WebGLRenderTarget(1,1,{samples:0});
  const glaze=new T.WebGLRenderTarget(1,1,{depthBuffer:false});
  const diffuse=makeDiffusion(target);
  const lean=small,noise=alloyTexture(),form=crystal(noise,lean),cu=form.u;
  objectScene.add(holder);holder.add(form.group);
  const loader=new T.TextureLoader().setCrossOrigin(undefined);
  const ready=()=>{invalidate();canvas.classList.add('loaded')};
  const photo=loader.load(asset('lame.jpg'),ready,undefined,ready);
  const {mesh,u}=sea(photo,target,noise,glaze);background.add(mesh);
  u.fusion=cu.fusion;
  Object.assign(cu,{farSide:{value:reverse.texture},waterMap:u.land,shore:u.coast,evening:u.dusk,
    stage:u.stage,zoom:u.scale,eye:u.cursor,screenSize:{value:new T.Vector2()}});
  const resonance=createResonance(small);
  const pointer=new T.Vector2(),cursor=new T.Vector2(),at=new T.Vector2();
  const ray=new T.Raycaster(),local=new T.Vector3(),glint=new T.Vector3();
  let pose='page',detail=0,profile=0;
  let w,h,ar,ratio,age=10,spin=0,tilt=0,stage=0,coastline,sx=.5,sy=.55,diam=1,desiredSpin=0,desiredTilt=0,here=false;
  function size(){
    w=canvas.clientWidth;h=canvas.clientHeight;if(!w||!h)return;
    ar=w/h;small=ar<=1.01;
    ratio=Math.min(devicePixelRatio,small?2:1.75,Math.sqrt(2950000/(w*h)));
    renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);
    target.setSize(Math.floor(w*ratio),Math.floor(h*ratio));
    reverse.setSize(Math.ceil(w*ratio*.73),Math.ceil(h*ratio*.73));cu.screenSize.value.set(target.width,target.height);
    glaze.setSize(Math.ceil(w*ratio/3),Math.ceil(h*ratio/3));
    const blur=Math.max(1.1,Math.min(w,h)*.00265);
    diffuse.stepSize.value.set(blur/w,blur/h);u.size.value.copy(diffuse.stepSize.value);
    camera.aspect=ar;camera.updateProjectionMatrix();u.scale.value.set(ar,1);
    resonance.size(ar,ratio,small,h);cu.ratio.value=ratio;
    cu.pointGain.value=(lean?.262:0)+.129*(ratio-1);
  }
  size();
  function render(s,t,dt,staticMode,level=0,track=0,spectrum=null,poster=false){
    stage=s;
    if(s>2.1&&!coastline){
      coastline=loader.load(asset('ibiza.jpg'),map=>{u.coast.value=map;u.dusk.value=1;invalidate()});
    }
    const fade=ease(.01,.85,s),end=ease(5.21,6,s),out=ease(1.36,1.77,s),wave=staticMode?0:Math.sin(t*.84);
    cursor.lerp(pointer,staticMode?1:1-Math.exp(-dt*5.5));
    const narrow=small&&(ar<=.76||w<621);
    const hd=Math.min(ar*(small?.875:.51),narrow?.51:small?.604:.68);
    const introY=narrow?.443:small?.494:h<626?.487:.5;
    const finalD=Math.min(ar*(small?.835:.437),small?.485:.648);
    const route=[
      [0,.5,introY,hd,-1.186,-.154,-.148],
      [.63,small?.50:.31,small?.31:.476,4.14,-.037,.186,1.359],
      [.86,small?.5:.31,small?.31:.476,4.14,0,.24,1.51],
      [5,small?.5:.31,small?.29:.5,.15,-.214,.168,-1.87],
      [5.36,small?.5:.51,.48,small?1.29:1.692,-.674,-.235,-.868],
      [5.72,small?.5:.71,small?.386:.661,finalD,-1.37,.094,.04],
      [6,small?.5:.71,small?.467:.802,finalD*.58,-1.54,.035,.16]];
    let [x,y,d,rx,roll,rz]=path(s,route);
    if(s>0&&s<.63){
      // Move the eye to the centre of the dome. Project that point each
      // frame so it stays in front of the musician as the shell opens.
      const travel=ease(0,.63,s);
      d=hd*Math.pow(4.14/hd,travel);
      const lentil=crown(cu.fusion.value);
      const lift=-lentil*Math.sin(rx)*d/(2.-lentil*Math.cos(rx)*d*.517);
      const follow=ease(.08,.365,s);
      y=lerp(introY,small?.295:.432,follow)+Math.cos(roll)*lift*follow;
      x=lerp(.5,small?.5:.329,follow)+Math.sin(roll)*lift*follow/ar;
    }
    if(pose!=='page'||detail>.0001||profile>.0001){
      // The study changes the lens in the same scene. Keep the model's
      // orientation and the light source consistent on each material swap.
      const step=staticMode?1:1-Math.exp(-dt*7.8);
      detail=lerp(detail,+(pose==='detail'),step);profile=lerp(profile,+(pose==='profile'),step);
      if(Math.abs(detail-+(pose==='detail'))<.0005)detail=+(pose==='detail');
      if(Math.abs(profile-+(pose==='profile'))<.0005)profile=+(pose==='profile');
      const close=Math.min(ar*(small?1.32:.79),narrow?.718:small?.786:h<590?.973:.916);
      const edge=Math.min(ar*.91,1.204);
      d=hd+(close-hd)*detail+(edge-hd)*profile;
      y=lerp(y,(narrow?.396:small?.405:.414)+profile*.016,detail+profile);
      rx+=.161*detail+(-1.532-rx)*profile;
      roll*=1.-profile;
    }
    if(poster){x=y=.5;d=ar*.836}
    const drift=(staticMode?0:1)*(1-fade+end);
    sx=x;sy=y+drift*(wave*.0052+cursor.y*.008);diam=d;
    // At small projected sizes many motes land on the very same pixel.
    // Reduce their energy to preserve the tone rings on small screens.
    cu.packing.value=Math.max(.185,clamp(Math.pow(d*h*ratio/(lean?572:610),1.39)));
    camera.position.z=(1/Math.tan(T.MathUtils.degToRad(camera.fov/2)))/d;
    camera.setViewOffset(w,h,(.5-sx)*w,(.5-sy)*h,w,h);camera.updateMatrixWorld();
    const allow=1-ease(.06,.41,s)+ease(5.72,6,s);
    spin=lerp(spin,desiredSpin,staticMode?1:1-Math.exp(-dt*13));
    tilt=lerp(tilt,desiredTilt,staticMode?1:1-Math.exp(-dt*12));
    holder.rotation.set(rx+allow*tilt+drift*(.026*Math.cos(t*.43)-cursor.y*.089)*(1-profile),drift*cursor.x*.108,roll+.018*wave*drift*(1-profile),'ZXY');
    form.group.rotation.z=rz+allow*spin+drift*(.79*Math.sin(t*.053)+cursor.x*.135);
    u.scale.value.set(ar,1.019+fade*.29+out*.24-end*.38);
    u.cursor.value.copy(cursor);u.t.value=t;u.stage.value=s;
    u.origin.value.set(sx,1-sy);u.water.value=1-sy-d*.405;
    u.radius.value=d*.56;
    u.env.value=(1-fade*.82)*(1-end)+.43*end;
    u.alpha.value=1-ease(.304,.509,s)+ease(4.05,4.74,s);
    u.opacity.value=1-ease(.54,.853,s)+ease(5.12,5.417,s)*(1-ease(5.456,5.943,s));
    u.glass.value=poster?1:0;
    age+=dt;u.last.value=age;u.volume.value=level;
    cu.t.value=t;cu.drift.value=.32*t;cu.still.value=+staticMode;cu.spark.value=age;cu.volume.value=level;
    cu.progress.value=ease(.222,.793,s)*1.13*(1-ease(5.063,5.451,s)+ease(5.446,5.911,s));
    if(!here&&age>1.82){
      const f=fields[6];
      glint.set(f.x+.18*Math.sin(t*.33),f.y,.238);
    }
    cu.light.value.lerp(glint,staticMode?1:1-Math.exp(-dt*12));
    cu.touch.value=Math.max(0,1-age*.66);
    cu.hover.value=lerp(cu.hover.value,here?1:0,1-Math.exp(-dt*11));
    if(u.opacity.value>.001){
      cu.distanceZ.value=camera.position.z;
      form.drum.material=form.back;form.dust.visible=false;
      renderer.setRenderTarget(reverse);renderer.render(objectScene,camera);
      form.drum.material=form.front;form.dust.visible=true;
      renderer.setRenderTarget(target);renderer.render(objectScene,camera);
      renderer.setRenderTarget(glaze);renderer.render(diffuse.scene,flatCam);
      renderer.setRenderTarget(null);
    }
    if(u.alpha.value>.001||u.opacity.value>.001)renderer.render(background,flatCam);
    else renderer.clear();
    if(s>1.02&&s<4.98&&Math.abs(s-2)>.036&&Math.abs(s-4)>.03)
      resonance.draw(renderer,s,t,cursor,level,track,spectrum);
  }
  function hover(x,y,press=false){
    if(stage>5.84){
      const wide=ease(.6,1.45,ar),horizon=lerp(.616,.298,wide);
      if(!press)return false;
      u.drop.value.set(x/w,Math.min(horizon-.049,Math.max(horizon-.187,1-y/h)));
      age=0;return false;
    }
    if((stage>.28&&stage<5.72)||Math.hypot((x/w-sx)*ar,y/h-sy)>diam*.607)return here=false;
    at.set(2*x/w-1,1-2*y/h);ray.setFromCamera(at,camera);
    form.proxy.matrixWorld.copy(form.drum.matrixWorld);
    const hits=ray.intersectObject(form.proxy,false);
    if(!hits.length)return here=false;
    form.drum.worldToLocal(local.copy(hits[0].point));glint.copy(local);here=true;
    if(press){age=0;cu.light.value.copy(glint);u.drop.value.set(x/w,1.-y/h)}
    return true;
  }
  return {size,render,hover,choose:form.choose,point(x,y){pointer.set(2*x/w-1,2*y/h-1)},
    view(name){pose=name;desiredTilt=0;pointer.set(0,0)},
    moving:()=>detail!==+(pose==='detail')||profile!==+(pose==='profile')||Math.abs(tilt-desiredTilt)>.0001||Math.abs(spin-desiredSpin)>.0001,
    rotate(dx,dy){desiredSpin+=dx*4.5/Math.min(w,h);desiredTilt=Math.min(.48,Math.max(-.25,desiredTilt+dy*1.88/h))},
    rest(keep){if(!keep)desiredTilt=0;here=false},
    leave(){pointer.set(0,0);here=false}
  };
}
