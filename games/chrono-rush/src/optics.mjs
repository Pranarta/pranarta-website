import {reflectRoad,renderRear} from './reflect.mjs'
import * as T from 'three'
import {U,vec,shader,clamp} from './lights.mjs'
const plain=`varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}`
const down=`
 varying vec2 v;uniform sampler2D image;uniform vec2 pixel;
 vec3 gather(vec2 coord){vec3 a=texture2D(image,coord).rgb;float h=max(a.x,max(a.y,a.z));return a*smoothstep(.71,2.,h)/max(1.,h/6.);}
 void main(){vec2 p=pixel;
  vec3 c=gather(v)*.2;
  c+=.12*(gather(v+p)+gather(v-p)+gather(v+vec2(-p.x,p.y))+gather(v+vec2(p.x,-p.y)));
  c+=.08*(gather(v+vec2(p.x*2.,0.))+gather(v-vec2(p.x*2.,0.))+gather(v+vec2(0.,p.y*2.))+gather(v-vec2(0.,p.y*2.)));
  vec2 u=vec2(p.x,-p.y);
  float mask=1.-.2*(texture2D(image,v).a+texture2D(image,v+p).a+texture2D(image,v-p).a+texture2D(image,v+u).a+texture2D(image,v-u).a);
  gl_FragColor=vec4(c,clamp(mask,0.,1.));
 }`
// Integrate forward scattering along projected light rays at 1/4 scale.
// The source mask comes from the actual scene. Gantries, the cockpit, trees
// and ridges all eclipse the sun without a CPU readback from the GPU.
const scatter=`
 varying vec2 v;uniform sampler2D glow,image;uniform vec3 lightUV;uniform float aspect;
 void main(){
  vec2 origin=lightUV.xy;
  vec2 dir=origin-v;
  vec2 off=vec2(.006/aspect,.006);
  float seen=texture2D(image,origin).a*.28;
  seen+=.18*(texture2D(image,origin+off).a+texture2D(image,origin-off).a+
               texture2D(image,origin+vec2(-off.x,off.y)).a+texture2D(image,origin+vec2(off.x,-off.y)).a);
  float center=1.-clamp(seen,0.,1.);
  float visibility=mix(center,texture2D(glow,origin).a,.26);
  float distanceToLight=length(dir*vec2(aspect,1.));
  float rays=0.;
  if(distanceToLight<.84){
   float scatter=0.;
   for(int i=0;i<24;i++){
    float t=(float(i)+.5)/24.;
    float through=texture2D(glow,v+dir*t).a;
    scatter+=through*(1.16-.32*t);
   }
   float fall=1.-smoothstep(.0,.84,distanceToLight);
   rays=pow(scatter*(1./24.),1.48)*fall*fall;
  }
  gl_FragColor=vec4(rays,visibility,0.,1.);
 }`
const blur=`
 varying vec2 v;uniform sampler2D image;uniform vec2 pixel;
 void main(){
  vec4 c=texture2D(image,v)*.227;
  c+=(texture2D(image,v+pixel*1.3846)+texture2D(image,v-pixel*1.3846))*.3162;
  c+=(texture2D(image,v+pixel*3.2308)+texture2D(image,v-pixel*3.2308))*.07027;
  gl_FragColor=c;
 }`
const grade=`
 varying vec2 v;uniform sampler2D image,glow,rays;uniform vec2 pixel;
 uniform vec3 sunlight;
 uniform float exposure,enableGlow,velocity,boost,night,fade,reduceMotion;
 uniform vec3 lightUV;uniform float aspect;
 vec3 film(vec3 x){
   x=max(x,0.);
   return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
 }
 vec3 read(vec2 tc){return texture2D(image,tc).rgb;}
 float hash(vec2 p){return fract(52.982*.889*fract(dot(p,vec2(.06711056,.00583715))));}
 void main(){
  vec2 p=v-vec2(.5,.53);float r=dot(p,p);
  vec3 a=read(v),col=a;
  float edge=smoothstep(.095,.38,r);
  float zoom=(velocity*.016+boost*.045)*edge*(1.-reduceMotion);
  if(zoom>.001){
   vec2 ofs=p*zoom;
   col=.40*a+.24*read(v-ofs*.22)+.18*read(v-ofs*.51)+.12*read(v-ofs*.8)+.06*read(v-ofs);
  }else{
   vec3 near4=(read(v+vec2(pixel.x,0.))+read(v-vec2(pixel.x,0.))+read(v+vec2(0.,pixel.y))+read(v-vec2(0.,pixel.y)))*.25;
   col+=clamp((a-near4)*.19,-.045,.055);
  }
  if(enableGlow>.5){
   vec3 h=texture2D(glow,v).rgb;
   vec2 g=pixel*16.;
   vec3 b=(texture2D(glow,v+g).rgb+texture2D(glow,v-g).rgb+texture2D(glow,v+g*vec2(-1,1)).rgb+texture2D(glow,v+g*vec2(1,-1)).rgb)*.25;
   col+=h*(.126+.24*night)+b*(.056+.1*night);
  }
  if(lightUV.z>.0){
    vec2 l=lightUV.xy-.5;vec2 d=(v-lightUV.xy)*vec2(aspect,1.);
    vec2 farD=(v-.5+l*.58)*vec2(aspect,1.);
    float streak=exp(-abs(d.y)*152.)*exp(-abs(d.x)*5.5);
    float ghosts=exp(-dot(farD,farD)*460.)*.013+.010*(1.-smoothstep(.062,.066,length(farD+l*.36)));
    vec2 air=texture2D(rays,v).rg;
    col+=sunlight*lightUV.z*air.x*.129;
    col+=lightUV.z*air.y*(vec3(.39,.21,.091)*streak+vec3(.29,.64,.85)*ghosts+vec3(.048,.019,.005)*exp(-length(d)*3.2));
  }
  if(boost>.02)col+=boost*edge*edge*vec3(.036,.122,.153);
  col*=max(.60,1.-.56*r);
  col=film(col*exposure);
  float y=dot(col,vec3(.235,.69,.075));
  col=mix(vec3(y),col,1.055);
  col+=vec3(.003,.008,.013)*(1.-y)*(1.-y);
  col=pow(max(col,vec3(0.)),vec3(.4545));
  col+=(hash(gl_FragCoord.xy)-.5)*.0042;
  gl_FragColor=vec4(col*fade,1.);
 }`
export class Optics{
 constructor(renderer,L,reduced=false){
  this.r=renderer;this.L=L
  this.float=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float')
  const type=this.float?T.HalfFloatType:T.UnsignedByteType
  const rt=(depth=false)=>new T.WebGLRenderTarget(1,1,{depthBuffer:depth,type})
  this.hdr=rt(true);this.g1=rt();this.g2=rt()
  this.scratch=new T.Scene();this.flat=new T.OrthographicCamera(-1,1,1,-1,.1,3)
  this.flat.position.z=1
  const pass=(fs,uniforms)=>shader({},plain,fs,uniforms,{depthTest:false,depthWrite:false})
  this.down=pass(down,{image:U(this.hdr.texture),pixel:U(new T.Vector2())})
  this.blur=pass(blur,{image:U(null),pixel:U(new T.Vector2())})
  this.grade=pass(grade,{rays:U(this.g2.texture),sunlight:L.sunlight,image:U(this.hdr.texture),glow:U(this.g1.texture),aspect:U(1),enableGlow:U(1),exposure:U(1),velocity:U(0),pixel:U(new T.Vector2()),boost:U(0),night:L.night,fade:U(1),reduceMotion:U(reduced?1:0),lightUV:U(vec())})
  this.rays=pass(scatter,{glow:U(this.g1.texture),image:U(this.hdr.texture),lightUV:this.grade.uniforms.lightUV,aspect:this.grade.uniforms.aspect})
  this.plane=new T.Mesh(new T.PlaneGeometry(2,2),this.grade)
  this.scratch.add(this.plane)
  this.depth=new T.MeshDepthMaterial({side:T.DoubleSide})
  this.sunCam=new T.OrthographicCamera(-38,38,38,-38,.25,210)
  this.sunCam.layers.set(1)
  this.bias=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)
  this.lastProbe=vec(1e6,0,0)
  this.lastTime=-100
  this.screenSun=vec()
  this.quality=-1
  this.glare=1
 }
 size(w,h,q){
  const r=this.r,L=this.L
  if(q!==this.quality){
   this.quality=q;L.quality.value=q
   this.shadow?.dispose();this.probe?.dispose()
   this.land?.dispose();this.land=null;this.landScene=null
   const size=[768,1280,2048,3072][q]
   const depth=new T.DepthTexture(size,size,T.UnsignedIntType)
   depth.compareFunction=T.LessEqualCompare
   depth.minFilter=depth.magFilter=T.LinearFilter
   this.shadow=new T.WebGLRenderTarget(size,size,{depthTexture:depth,magFilter:T.NearestFilter,minFilter:T.NearestFilter})
   L.shadeMap.value=this.shadow.depthTexture;L.invMap.value=1/size
   this.probe=new T.WebGLCubeRenderTarget([64,96,128,192][q],{
    type:this.float?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
   })
   this.ball=new T.CubeCamera(.32,2100,this.probe)
   this.ball.layers.set(2);this.ball.children.forEach(c=>c.layers.set(2))
   this.lastProbe.set(1e6,0,0)
   L.localEnv.value=this.probe.texture
   L.haveEnv.value=0
   this.grade.uniforms.enableGlow.value=Number(q!==0&&this.float)
   let samples=q<2?0:Math.min(4,r.capabilities.maxSamples)
   if(this.hdr.samples!==samples){this.hdr.dispose();this.hdr.samples=samples}
  }
  w=Math.max(w|0,8);h=Math.max(h|0,8)
  r.setSize(w,h,false);this.hdr.setSize(w,h)
  this.g1.setSize(Math.ceil(w/4),Math.ceil(h/4));this.g2.setSize(this.g1.width,this.g1.height)
  this.grade.uniforms.pixel.value.set(1/w,1/h)
  this.grade.uniforms.aspect.value=w/h
  this.down.uniforms.pixel.value.set(1.16/w,1.16/h)
 }
 // The moving shadow map only covers the next corner. Bake the entire
 // static valley once from the same sun so cliffs can eclipse the distant
 // road without enlarging the texels underneath the wheels.
 terrainLight(scene){
  if(this.landScene===scene)return
  const {quality:q,r,L}=this,t=scene.userData.track
  this.landScene=scene
  L.landMap.value=this.shadow.depthTexture;L.landStep.value=0
  if(q===0||!t||t.world===2)return
  const dim=[0,1024,1792,2560][q]
  if(!this.land){
   const depth=new T.DepthTexture(dim,dim,T.UnsignedIntType)
   depth.compareFunction=T.LessEqualCompare
   depth.minFilter=depth.magFilter=T.LinearFilter
   this.land=new T.WebGLRenderTarget(dim,dim,{depthTexture:depth,magFilter:T.NearestFilter,minFilter:T.NearestFilter})
  }
  const up=L.sun.value,x=vec(up.z,0,-up.x).normalize(),y=vec().crossVectors(up,x)
  const bounds=new T.Box3()
  for(let i=0;i<t.total+125;i+=5){
   const p=vec(t.wx[i],0,-t.wz[i])
   bounds.expandByPoint(vec(x.dot(p),y.dot(p),up.dot(p)))
  }
  const size=bounds.getSize(vec()).multiplyScalar(.5).addScalar(219),center=bounds.getCenter(vec())
  const target=x.multiplyScalar(center.x).addScaledVector(y,center.y).addScaledVector(up,center.z)
  const cam=new T.OrthographicCamera(-size.x,size.x,size.y,-size.y,.1,size.z*2+260)
  cam.layers.set(4);cam.position.copy(target).addScaledVector(up,size.z+130)
  cam.lookAt(target);cam.updateMatrixWorld()
  L.landMatrix.value.copy(this.bias).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse)
  scene.overrideMaterial=this.depth;r.setRenderTarget(this.land);r.render(scene,cam);scene.overrideMaterial=null
  L.landMap.value=this.land.depthTexture;L.landStep.value=1/dim
 }
 draw(scene,camera,dt,time,boost,showroom){
  const {r,L,sunCam,quality:q}=this
  const pos=L.focusP.value,dir=L.focusF.value
  const up=L.sun.value
  const span=showroom?14:(q>1?41:34)
  const target=pos.clone().addScaledVector(dir,showroom?0:12)
  // Snap in light space to a shadow texel to avoid crawling road shadows.
  const right=vec(up.z,0,-up.x).normalize(),top=vec().crossVectors(up,right)
  const snap=span*2*this.L.invMap.value
  for(const a of [right,top]){
   let val=target.dot(a);target.addScaledVector(a,Math.round(val/snap)*snap-val)
  }
  sunCam.left=-span;sunCam.right=span;sunCam.top=span;sunCam.bottom=-span
  sunCam.position.copy(target).addScaledVector(up,106)
  sunCam.lookAt(target);sunCam.updateProjectionMatrix();sunCam.updateMatrixWorld()
  L.shadeMatrix.value.copy(this.bias).multiply(sunCam.projectionMatrix).multiply(sunCam.matrixWorldInverse)
  scene.updateMatrixWorld()
  this.terrainLight(scene)
  scene.overrideMaterial=this.depth;r.setRenderTarget(this.shadow);r.render(scene,sunCam);scene.overrideMaterial=null
  const df=pos.distanceTo(this.lastProbe)
  if(df>45||(!showroom&&df>[34,22,10,6][q]&&time-this.lastTime>[.8,.34,.15,.095][q])||L.haveEnv.value===0){
   // Capture nearby railings, trees, the road and the real skyline, excluding the car.
   L.isProbe.value=1
   this.ball.position.copy(pos);this.ball.position.y+=1.02
   this.ball.update(r,scene)
   L.isProbe.value=0;L.haveEnv.value=1
   this.lastTime=time;this.lastProbe.copy(pos)
  }
  renderRear(this,scene,time)
  reflectRoad(this,scene,camera,showroom)
  r.setRenderTarget(this.hdr)
  r.render(scene,camera)
  const u=this.grade.uniforms,plane=this.plane
  const glow=u.enableGlow.value>.5
  const pass=(mat,dest)=>{plane.material=mat;r.setRenderTarget(dest);r.render(this.scratch,this.flat)}
  if(glow){
   pass(this.down,this.g1)
   this.blur.uniforms.pixel.value.set(1.38/this.g1.width,0)
   this.blur.uniforms.image.value=this.g1.texture
   pass(this.blur,this.g2)
   this.blur.uniforms.pixel.value.set(0,1.38/this.g1.height)
   this.blur.uniforms.image.value=this.g2.texture
   pass(this.blur,this.g1)
  }
  const pt=this.screenSun.copy(up).multiplyScalar(750).add(camera.position).project(camera)
  const edge=clamp((1.045-Math.max(Math.abs(pt.x),Math.abs(pt.y)))*6.8,0,1)
  u.lightUV.value.set(.5+.5*pt.x,.5+.5*pt.y,glow&&pt.z<1&&pt.z>0&&L.region.value!==2?this.glare*edge:0)
  if(u.lightUV.value.z>0)pass(this.rays,this.g2)
  u.velocity.value=clamp((L.speed.value-25)/52,0,1)
  u.boost.value=boost
  pass(this.grade,null)
 }
 dispose(){
  for(const mat of [this.planeRT,this.rearRT,this.land,this.hdr,this.g1,this.g2,this.down,this.rays,this.blur,this.grade,this.depth,this.plane.geometry,this.shadow,this.probe])mat?.dispose()
 }
}
