import * as T from 'three';
function sheet(mobile){
  const n=mobile?406:628, bands=mobile?100:156, total=n*bands;
  const seed=new Float32Array(total*3),scatter=new Float32Array(total*4);
  let x=0x5d5e22;
  const rnd=()=>((x=Math.imul(x,1664525)+1013904223>>>0)/4294967296);
  for(let j=0;j<bands;j++){
    const v=j/(bands-1),offset=rnd();
    for(let i=0;i<n;i++){
      const index=i+j*n,p=index*3,q=index*4,a=(i+offset+rnd()*.55)*Math.PI*2/n;
      seed[p]=a;seed[p+1]=v;seed[p+2]=rnd();
      for(let k=0;k<4;k++)scatter[q+k]=rnd();
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(seed,3));
  geo.setAttribute('fiber',new T.BufferAttribute(scatter,4));
  return geo;
}
const core=`
  uniform float t,ar,px,stage,aura,record,compact;
  uniform vec3 disc;
  uniform vec2 cursor;
  uniform vec4 eq;
  varying vec4 pigment;
  const float tau=6.28318530718;
  const vec3 bronze=vec3(.76,.284,.075),gold=vec3(1.,.673,.303),ivory=vec3(1.,.906,.686),jade=vec3(.085,.67,.595);
  mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
  float bell(float v){return exp(-v*v);}
  float stepS(float a,float b,float x){return smoothstep(a,b,x);}
  float sat(float x){return clamp(x,0.,1.);}
  void place(vec3 v,vec2 origin,float size){
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(v,1.);
    clip.xy+=(origin-.5)*vec2(2.,-2.)*clip.w;
    gl_Position=clip;
    gl_PointSize=clamp(size*px*2.9/max(.15,clip.w),.85,px*35.);
  }
`;
const vert=core+`
  attribute vec4 fiber;
  uniform sampler2D spectrum;
  void main(){
    float a=position.x, v=position.y, j=position.z, side=v*2.-1.;
    vec4 f=fiber;
    float s=stage;
    float mist=pow(f.y,8.);
    float spread=(f.x-.5)*(.005+mist*.155);
    vec3 tint=mix(gold,ivory,f.y);
    float strength=0.,size=.78+1.12*f.w;
    vec3 p=vec3(0.);
    vec2 org=vec2(.5);
    float flake=pow(f.z,5.);
    if(s<2.){
      // The gesture moves from the musician's hand to the massage.
      float q=(s-1.),e=smoothstep(.03,.97,q);
      float fold=sin(q*3.14159);
      float bend=sin(a+t*.17+v*.6);
      float rho=v*.35+.36+spread+.055*bend;
      p=vec3(cos(a)*rho,sin(a)*rho,side*.18+.11*sin(a*2.)+f.y*.04);
      p.xy=rot(side*.42+e*1.45)*p.xy;
      p.xz=rot(e*1.9-.94)*p.xz;
      p.yz=rot(.48-1.41*e)*p.yz;
      p.xy=rot(.63-e)*p.xy;
      p*=mix(.37,1.,fold);
      p.z+=1.46*fold+.16*mist;
      float curve=.29*sin(a*2.+t*.29+v*.7);
      p.y+=curve;
      org=mix(mix(vec2(.304,.51),vec2(.709,.57),e),mix(vec2(.50,.29),vec2(.51,.369),e),compact);
      strength=pow(max(0.,fold),3.)*(.018+.52*flake)*(.56+.36*sin(v*71.+a*4.+t*.34));
      tint=mix(mix(jade,ivory,v),gold,.47+.41*bend);
    }else if(s<4.){
      // Three sets of partials for the three recordings. Actual FFT bins
      // modulate radius, depth and the brightness of the suspended filaments.
      float gate=stepS(2.11,2.72,s)*(1.-stepS(3.21,3.91,s));
      float phase=t*.17;
      float idx=.5-.5*cos(a*2.+v*.98+phase);
      float partial=texture2D(spectrum,vec2(.012+.951*idx,.5)).r;
      float drift=.257*sin(a*3.+phase+v*2.92)+.14*cos(4.*a+t*.31-v*4.75);
      float harmonic=.43*sin(a*(3.+record)+v*3.54-t*.25)+.49*cos(a*2.+v*4.72+t*.36);
      float doublet=sin(v*4.1+phase*.85);
      float bend=sin(a*3.+t*.53+v*5.1+.44*cos(t*.27));
      float r=.644+.19*side+.151*harmonic+.041*bend+.036*doublet;
      r+=partial*(.101+.099*eq.x)+eq.y*.037;
      float phase2=sin(a*3.-t*.26+v*2.91+drift);
      float angle=a+.079*side+partial*.061;
      float z=drift+.31*phase2+.189*side+cos(a*4.-v*4.-t*.26)*.073;
      float smoke=spread*.83+mist*(j-.5)*.124;
      p=vec3(cos(angle)*r,sin(angle)*r,z)+vec3(smoke,smoke*.78,smoke*1.6);
      p.xy=rot(t*.049+record*.71+cursor.x*.25)*p.xy;
      p.yz=rot(-.18+cursor.y*.19+.16*cos(t*.23))*p.yz;
      p.xz=rot(.14*cos(t*.21)+cursor.x*.16)*p.xz;
      p.xy=rot(.48)*p.xy;
      float arriving=1.-gate;
      p*=disc.z;
      p.z+=arriving*(2.09+.78*f.z);
      p.xy=rot((s-3.)*arriving*(2.04+v*.3))*p.xy;
      p.xy+=arriving*vec2(f.xy-.5)*1.24;
      org=mix(vec2(.5),disc.xy,gate);
      float line=.53+.47*cos(v*74.+sin(a*3.1+t*.31)*1.13);
      float light=sat(.49+harmonic*.51+.14*sin(t*.43-a*2.)+.54*partial);
      tint=mix(vec3(.047,.395,.366),vec3(.46,.969,.833),sat(.33+drift));
      tint=mix(tint,mix(bronze,ivory,sat(.27+.6*light+.19*flake)),smoothstep(.24,.74,.5+.28*phase2-.31*side+.21*bend));
      float rim=bell((v-.995)*44.)+bell(v*47.);
      strength=(.071+.142*line+.091*light+.21*rim+.076*partial+.153*flake)*(.7+.41*gate)*gate;
      size=.8+.68*f.x+.78*flake+partial*.57;
    }else if(s<5.){
      float g=sin((s-4.)*3.141592);
      float x=(a/3.14159265-1.);
      float y=.11*side+.147*sin(x*3.81+v*1.7+t*.42)+.085*cos(x*8.46+t*.35+v*3.);
      p=vec3(x*1.83,y+spread,.2*sin(v*5.+x*3.)+f.x*.04);
      p.xy=rot((s-4.5)*.86-.18)*p.xy;
      p.yz=rot((s-4.5)*2.6)*p.yz;
      p.z+=.81*g;
      strength=pow(max(g,0.),3.)*(.021+.16*flake)*(.61+.39*cos(v*81.+x+t*.37));
      tint=mix(jade,ivory,sat(v*.64+.32*sin(x*5.+t*.3)+.21));
    }
    if(strength<.003||p.z>2.86){gl_Position=vec4(-5.,-5.,0.,1.);gl_PointSize=1.;pigment=vec4(0.);return;}
    float dof=smoothstep(1.34,2.56,p.z);
    float luma=strength*mix(1.,.51,dof)*aura;
    size+=dof*(1.+8.*flake);
    p.xy+=cursor*vec2(.027,-.022)*p.z;
    pigment=vec4(tint,luma);
    place(p,org,size);
  }`;
const frag=`
  varying vec4 pigment;
  void main(){
    vec2 uv=gl_PointCoord-.5;
    float r=dot(uv,uv);
    float a=clamp(pigment.a,0.,.95)*(.52*exp(-r*36.)+.48*(1.-smoothstep(.002,.25,r)));
    gl_FragColor=vec4(pigment.rgb*a,a);
  }`;

export function createResonance(mobile){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.02,16);
  camera.position.z=1/Math.tan(19*Math.PI/180);
  const bytes=new Uint8Array(64*4),map=new T.DataTexture(bytes,64,1,T.RGBAFormat);
  map.minFilter=map.magFilter=T.LinearFilter;map.needsUpdate=true;
  const u={spectrum:{value:map},eq:{value:new T.Vector4(0,0,0,0)},disc:{value:new T.Vector3()},cursor:{value:new T.Vector2()}};
  for(let key of ['t','ar','px','stage','aura','record','compact'])u[key]={value:0};
  const mat=new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,transparent:true,premultipliedAlpha:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,uniforms:u});
  const cloud=new T.Points(sheet(mobile),mat);cloud.frustumCulled=false;scene.add(cloud);
  function size(ar,ratio,small,height){
    camera.aspect=ar;camera.updateProjectionMatrix();
    u.ar.value=ar;u.px.value=ratio;u.compact.value=small?1:0;
    const short=small&&height<=690;
    const d=Math.min(ar*(small?.829:.494),short?.309:small?.385:.723);
    u.disc.value.set(small?.5:.31,short?.275:small?.29:.5,d);
  }
  function draw(renderer,s,t,cursor,level,track,bins){
    u.t.value=t;u.stage.value=s;u.cursor.value.copy(cursor);u.record.value=Math.max(0,track);
    u.aura.value=mobile?.99:1.04;
    const eq=u.eq.value;
    let bass=0,mid=0,air=0;
    for(let i=0;i<64;i++){
      const n=bins?bins[Math.min(bins.length-1,Math.floor(.65*i+.018*i*i))]:0;
      const val=Math.round(bytes[i*4]*.64+.36*n);
      bytes[i*4]=val;
      if(i<6)bass+=val;else if(i<29)mid+=val;else air+=val;
    }
    eq.set(bass/(6*255),mid/(23*255),air/(35*255),level);
    map.needsUpdate=true;
    renderer.autoClear=false;
    renderer.render(scene,camera);
    renderer.autoClear=true;
  }
  return {size,draw};
}
