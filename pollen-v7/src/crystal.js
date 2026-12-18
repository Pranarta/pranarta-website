import * as T from 'three';
import {fields} from './metal.js';
import {studies} from './studies.js';

// Smooth continuous instrument. The visual shell and the instrument in
// the optional studio share the location of each of the 13 tone fields.
// The relief interpolates between two real, tangent-continuous shells.
// The ray target, back face, particles and camera use the same profile.
const depth=fusion=>.47*fusion;
export function crown(fusion){return .480-.063*depth(fusion)}
export function vessel(mobile,forTouch=false,relief=0){
  const count=forTouch?84:mobile?304:472,rows=forTouch?37:mobile?132:198;
  const vertices=[],quiet=[], features=[], index=[];
  const bell=x=>Math.exp(-x*x);
  function stripe(r,z,face){
    const base=vertices.length/3;
    for(let i=0;i<count;i++){
      const a=i/count*Math.PI*2,x=r*Math.cos(a),y=r*Math.sin(a);
      let h=z,low=z*(face===0?.92:face===1?1:.875),nearest=2.1,zone=-1;
      if(face===0){
        for(let j=0;j<fields.length;j++){
          const f=fields[j],dx=x-f.x,dy=y-f.y;
          if(Math.abs(dx)>.35||Math.abs(dy)>.35)continue;
          const d=Math.hypot((dx*f.u+dy*f.v)/f.rx,(dx*f.v-dy*f.u)/f.ry);
          if(d<nearest){nearest=d;zone=j}
          if(d>=1.48)continue;
          if(!j){
            // A broad lens, tangent at the apex, with a shallow trough.
            h+=.044*Math.exp(-Math.pow(d/.606,2.38))-.0057*bell((d-.819)*6.6);
            low+=.016*Math.exp(-Math.pow(d/.667,2.34))-.002*bell((d-.86)*6.1);
          }else{
            h-=.064*bell(d*1.65)*(j>9?.65:1)+.0035*bell((d-.847)*8.5)-.0018*bell((d-.99)*9.);
            if(j<10)low-=.027*bell(d*1.61)+.001*bell((d-.91)*7.5);
          }
        }
        // A little asymmetry keeps the glancing light alive.
        h+=Math.min(1,r*r*12)*(.0016*Math.cos(x*11.+y*4)*Math.sin(y*18.-x*7)+.0006*Math.sin(33*x+15*y));
      }
      vertices.push(x,y,forTouch?h+(low-h)*relief:h);
      if(!forTouch)quiet.push(x,y,low);
      features.push(nearest,zone,face);
      if(!base)continue;
      const A=base-count+i,B=base-count+(i+1)%count,C=base+i,D=base+(i+1)%count;
      index.push(A,C,B,B,C,D);
    }
  }
  for(let j=0;j<=rows;j++){
    const r=Math.max(.0001,.987*j/rows);stripe(r,.436*Math.pow(1.-r*r,.782),0);
  }
  // One rounded lip with no machined edge, studs or engraved markings.
  for(const [r,z] of [[.991,.019],[.997,.013],[1.002,.007],[1.005,0],[1.002,-.006],[.989,-.014],[.979,-.021]])stripe(r,z,1);
  const underside=forTouch?9:36;
  for(let j=0;j<=underside;j++){
    const r=.968*(1.-.999*j/underside);stripe(r,-.302*Math.pow(1.-r*r,.839),2);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('field',new T.Float32BufferAttribute(features,3));
  geo.setIndex(index);
  if(!forTouch){
    geo.setAttribute('position',new T.Float32BufferAttribute(quiet,3));
    geo.computeVertexNormals();
    geo.setAttribute('lowN',geo.getAttribute('normal'));
    geo.deleteAttribute('normal');
    const height=Float32Array.from({length:quiet.length/3},(_,i)=>quiet[i*3+2]);
    geo.setAttribute('lowZ',new T.BufferAttribute(height,1));
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  if(!forTouch)geo.computeVertexNormals();
  return geo;
}

const common=`
  uniform sampler2D silk;
  uniform float t,drift,progress,volume,spark,touch,hover,still,ratio,fusion,relief,pointGain,packing;
  uniform vec3 light;
  const vec3 honey=vec3(1.,.559,.195),amber=vec3(1.,.678,.311),cream=vec3(1.,.882,.617);
  const vec3 mineral=vec3(.061,.48,.399),seafoam=vec3(.42,.915,.773);
  float sat(float n){return clamp(n,0.,1.);}
  float bell(float v){return exp(-v*v);}
  float lamp(vec3 r,vec3 sun,float w){return exp(w*(dot(r,normalize(sun))-1.));}
  mat2 rotateZ(float v){float c=cos(v),s=sin(v);return mat2(c,s,-s,c);}
`;

const shape=`
  attribute float lowZ;
  attribute vec3 lowN;
  vec3 shell(){return vec3(position.xy,mix(position.z,lowZ,relief));}
  vec3 shellNormal(){return normalMatrix*normalize(mix(normal,lowN,relief));}
`;
// Back-face pass in view space, with depth relative to the moving camera.
function reverseSkin(uniforms){
  return new T.ShaderMaterial({uniforms,side:T.BackSide,
    vertexShader:common+shape+`
      varying vec3 N;
      varying float depth;
      uniform float distanceZ;
      void main(){
        vec4 mv=modelViewMatrix*vec4(shell(),1.);
        depth=(-mv.z-distanceZ)/2.25+.5;N=shellNormal();
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      varying vec3 N;
      varying float depth;
      void main(){gl_FragColor=vec4(normalize(N).xy*.5+.5,depth,1.);}`});
}
function skin(uniforms){
  return new T.ShaderMaterial({
    uniforms,
    // This pass stores premultiplied radiance and extinction. A soft
    // optical pass composites it over the water after the rim has diffused.
    vertexShader:common+shape+`
    varying vec3 vN,vV,vP,vF;
    attribute vec3 field;
    void main(){
      vec4 mv=modelViewMatrix*vec4(shell(),1.);
      vV=-mv.xyz;vP=shell();vN=shellNormal();vF=field;
      gl_Position=projectionMatrix*mv;
    }`,
    fragmentShader:common+`
    varying vec3 vN,vV,vP,vF;
    uniform sampler2D farSide,waterMap,shore;
    uniform vec2 screenSize,zoom,eye;
    uniform float distanceZ,evening,stage;
    const vec3 beryl=vec3(.008,.566,.393);
    const vec3 mint=vec3(.54,.984,.797);
    const vec3 porcelain=vec3(.989,1.,.959);
    const vec3 straw=vec3(1.,.795,.49);
    // Area reflections. The long source spreads across the shoulder,
    // a much fainter line picks out the lip of an individual tone.
    vec3 studioLight(vec3 dir,float rough) {
      float a=dir.y+dir.x*.257;
      float pitch=dir.y-.37*dir.x+.32*dir.z;
      float slot=bell((pitch+.066)*43.*rough);
      float cutting=bell((a-.08)*128.*rough)*smoothstep(.2,.82,dir.z);
      float left=1.-smoothstep(-.86,-.18,dir.x);
      float right=smoothstep(.15,.83,dir.x);
      float hi=lamp(dir,vec3(-.72,.47,.16),16.);
      float ribbon=bell((a-.417)*6.*rough)*left;
      float thread=bell((a-.35)*39.*rough)*left;
      float roof=bell((dir.y-.58+.41*dir.z)*8.*rough);
      float window=lamp(dir,vec3(.88,.16,-.51),14.);
      float stripe=bell((dir.y-.42*dir.x-.09)*28.*rough)*right;
      vec3 l=porcelain*(.13*roof+.31*hi+.23*ribbon+.86*thread+.64*cutting);
      l+=straw*(1.15*lamp(dir,vec3(-.86,.52,-.126),49.)+.42*thread);
      l+=mint*(.38*window+.91*stripe+.15*lamp(dir,vec3(.82,.72,.24),18.));
      l+=mix(mint,straw,left)*slot*(.24+.54*left);
      l+=porcelain*(3.74*lamp(dir,vec3(.23,-.81,.67),120.)+1.79*lamp(dir,vec3(-.76,.49,.42),145.));
      l+=straw*lamp(dir,vec3(-.74,-.08,-.68),83.)*1.87;
      return l;
    }
    vec3 transmission(vec2 uv) {
      float ar=zoom.x,wide=smoothstep(.6,1.45,ar);
      vec2 world=(uv-vec2(.5,.535-.056*wide))*vec2(.87+.115*wide,clamp(1.36/ar,1.02,2.38))/zoom.y;
      vec2 st=vec2(.5,.335)+world+eye*vec2(.011,-.008);
      vec3 v=texture2D(waterMap,clamp(st,0.,1.)).rgb;
      float k=evening*smoothstep(5.35,5.97,stage);
      if(k>.001){
        vec2 anchor=vec2(mix(.092,.469,wide),mix(.616,.298,wide));
        vec2 addr=vec2(.185,.356)+(uv-anchor)*vec2(mix(.816,1.421,wide),mix(1.34,1.04,wide));
        v=mix(v,texture2D(shore,addr).rgb,k);
      }
      return v;
    }
    void main(){
      vec2 p=vP.xy;
      float r=length(p),a=atan(p.y,p.x),h=vP.z,d=vF.x;
      float fore=smoothstep(-.01,.058,h);
      vec4 grain=texture2D(silk,p*.873+h*vec2(.31,-.42));
      vec4 salt=texture2D(silk,p*.35+h*.55+vec2(.16,.33));
      vec4 dust=texture2D(silk,p*2.15+h*.7);
      float rip=(grain.r-.5)*.81+(salt.r-.5)*1.13;
      vec3 V=normalize(vV);
      vec2 bump=.012*(grain.gb-.5)+.005*(dust.gb-.5);
      vec3 N=normalize(vN+vec3(bump,rip*.012));
      float facing=sat(dot(V,N)),fres=pow(1.-facing,3.);
      vec3 R=reflect(-V,N);
      // The reverse side supplies the distance the ray travels in the
      // material. Attenuation depends on path length, even when rotated.
      vec2 coord=gl_FragCoord.xy/screenSize;
      vec4 rev=texture2D(farSide,coord);
      float path=max(.0,distanceZ+(rev.b-.5)*2.25-vV.z)*rev.a;
      vec3 inside=refract(-V,N,.635);
      vec2 proj=vec2(1./zoom.x,1.)*1.933;
      vec2 bend=(inside.xy-inside.z*V.xy/max(.08,V.z))*proj*path/(vV.z-inside.z*path);
      vec4 back=texture2D(farSide,coord+bend*.84);
      vec2 nxy=back.rg*2.-1.;
      vec3 nback=normalize(vec3(nxy,-sqrt(max(.004,1.-dot(nxy,nxy)))));
      float bounce=sat(dot(nback,inside));
      float totalReflection=1.-smoothstep(.644,.878,bounce);
      vec3 secondary=reflect(inside,nback);
      vec2 exitUV=coord+.71*bend+.09*nback.xy*proj*path/vV.z;
      vec3 through=transmission(exitUV);
      vec3 absorption=exp(-vec3(2.53,.39,.976)*path);
      vec3 body=through*absorption*(1.15-.54*totalReflection);
      float glow=.101+.21*totalReflection+.3*lamp(secondary,vec3(.28,.65,.73),5.);
      body+=beryl*glow*(1.-exp(-path*1.46))*(.47+.31*rip);
      body+=studioLight(secondary,1.21)*absorption*(.29+.48*totalReflection);
      body+=studioLight(R,1.)*(.418+.498*fres);
      // Narrow overhead reflections travel across the cheeks of the dimples.
      vec3 key=normalize(vec3(-.46,.92,-.23+.094*sin(t*.4)));
      float top=lamp(R,key,41.);
      float ridge=R.z-.204*R.x+.342+.12*rip;
      float crest=bell(ridge*9.)*smoothstep(.68,.935,R.y);
      float foil=bell((ridge-.046)*34.)*smoothstep(.67,.972,R.y);
      float amberDot=lamp(R,vec3(-.36,.74,-.211),163.);
      float sunDot=lamp(R,vec3(-.164,.978,.136),140.);
      float duskDot=lamp(R,vec3(.497,.881,-.155),171.);
      float sky=bell((R.z+.294*R.x-.469)*6.)*smoothstep(.57,1.,R.y);
      float band=smoothstep(.35,.91,d);
      float slopeWet=.52+.48*sin(p.x*7.1+.91*sin(p.y*8.)+t*.13);
      body+=mix(porcelain,straw,.57)*(.4*top+1.41*amberDot+(.211*crest+.35*foil)*(.21+.83*slopeWet)*band);
      body+=porcelain*(.19*sunDot+.593*duskDot+.141*sky);
      body+=mint*(.156*lamp(R,vec3(.28,.679,.845),14.)+.335*lamp(R,vec3(.16,.76,.591),120.));
      // Refracted highlights carried by the curved band between notes.
      float caustic=bell((R.y+.28*R.x-.17+.122*rip)*15.);
      float caustic2=bell((secondary.y+.24*secondary.x+.238+.215*rip)*20.);
      body+=mix(beryl,mint,.32)*(.063*caustic+.41*caustic2*totalReflection);
      // Fine inclusions within the green volume.
      float vein=bell((.72*grain.r+.28*salt.r+.04*sin(a*8.+r*5.)-.62)*67.);
      body+=mint*vein*.054*sat(.28+rip*2.);
      float fracture=texture2D(silk,exitUV*vec2(4.,8.)+.16*inside.xy+.17*nback.xy).r;
      float fissure=bell((fracture-.575)*45.);
      float energy=max(.0,fracture-.38);
      float jardin=texture2D(silk,exitUV*vec2(4.,4.)+.24*inside.xy+.12*nback.xy).r;
      float silkline=bell((jardin-.539)*42.);
      body+=(beryl*(.127*fissure+.36*energy)+mint*silkline*.078)*(.47+1.2*rip)*(.39+.61*totalReflection);
      float flake=pow(sat(dust.a),11.)*(.3+.7*sat(.34+3.1*rip));
      body+=mint*flake*.13;
      float basin=1.-smoothstep(.52,.986,d);
      float spot=bell(length(vP-light)*5.);
      float ring=bell((d-.924+.008*rip)*38.);
      float stroke=bell((d-.884+.017*rip)*75.);
      float soft=bell((d-.918)*5.7);
      float slope=sin(p.x*10.1+p.y*6.86+1.25*rip+t*.36);
      float caress=pow(sat(.47+.56*slope),2.6);
      float highlight=.043+.64*caress+.27*lamp(R,vec3(-.8,.46,.24),7.);
      float breath=.87+.13*sin(t*.71+a*3.1)+volume*.64;
      vec3 edge=mix(mint,mix(porcelain,straw,.72),sat(.17+.85*caress+spot*.6-.21*R.x));
      body*=1.-basin*.19*fore;
      body+=fore*edge*breath*((.087*soft+.52*ring+.29*stroke)*highlight);
      body+=fore*straw*(.069*soft+.48*ring+.48*stroke)*spot*(.68+touch+.43*volume);
      float zenith=bell((r-.196)*28.)+.35*bell((r-.258)*46.);
      body+=fore*porcelain*zenith*(.047+.105*caress+.023*volume);
      float runner=sin(4.35*a-1.6*h+drift+salt.r*.9);
      float hem=bell((h+.003)*118.)+.27*bell((h-.022)*77.);
      body+=mix(mint,straw,sat(.5+runner*.57))*hem*sat(.45+runner*.61)*1.48;
      float distanceToFinger=length(vP-light);
      float pulse=(bell((distanceToFinger-.51*spark)*46.)+.45*bell((distanceToFinger-.51*spark+.036)*28.))*exp(-spark*2.64);
      float glint=bell(distanceToFinger*41.);
      float contact=glint*.67+bell(distanceToFinger*11.)*.42+spot*.14;
      body+=cream*(.58*pulse+contact*(.24*hover+1.23*touch*touch));
      body+=straw*(.14*spot+.19*bell((distanceToFinger-.085)*13.))*touch;
      // The form loses opacity at grazing angles. No opaque contour or
      // graphic outline. The shadowed lower shell is allowed to dissolve.
      float grazing=smoothstep(.014,.265,facing+.095*rip);
      float feather=1.-smoothstep(.80,1.063,r-.165*rip);
      float life=.34+.66*feather;
      float bottom=smoothstep(-.304,-.049,h+.126*rip);
      float extinction=grazing*life*(.27+.54*smoothstep(.01,.94,path))*(.24+.76*bottom);
      float moss=.46*texture2D(silk,vec2(p.x*.46,p.y*1.3)+t*.001).r+.36*salt.r+.18*dust.r;
      float erosion=.635-progress*1.893+.686*r+.77*(.5-moss);
      float fade=smoothstep(-.16,.19,erosion);
      float aura=(.33+.67*grazing)*(.38+.62*bottom)*(.39+.54*feather+.09*soft);
      vec3 outRGB=body*aura;
      ${studies}
      outRGB+=mix(mint,straw,.7)*.268*bell((erosion-.076)*16.);
      gl_FragColor=vec4((1.-exp(-outRGB*1.27))*fade,clamp(extinction*fade,0.,.94));
    }`});
}

function motes(geo,uniforms,mobile){
  const positions=geo.getAttribute('position'), field=geo.getAttribute('field');
  const positionsOut=[],randoms=[],low=[];
  let seed=76202;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<positions.count;i++){
    const z=field.getZ(i),d=field.getX(i);
    if(z>1.5&&rand()>.35)continue;
    if(z<.5&&Math.abs(d-.91)>.11&&rand()>.47)continue;
    const px=positions.getX(i),py=positions.getY(i),pz=positions.getZ(i);
    positionsOut.push(px,py,pz);low.push(geo.attributes.lowZ.getX(i));randoms.push(rand(),rand(),rand(),d);
  }
  // A loose cloud at the lip keeps a fading edge even on a still screen.
  for(let i=0;i<(mobile?6400:14200);i++){
    const a=rand()*6.283185307,r=.86+rand()*.16;
    positionsOut.push(r*Math.cos(a),r*Math.sin(a),(.51-rand())*.045);
    low.push(positionsOut[positionsOut.length-1]);randoms.push(rand(),rand(),rand(),-1.);
  }
  // Air above the crown, not a screen-space overlay. Most grains hug
  // the surface and a few slow ones drift beyond its silhouette.
  for(let i=0;i<(mobile?3400:7500);i++){
    const a=rand()*6.283185307,r=.86*Math.sqrt(rand()),rise=.013+.155*rand()**2.53;
    const z=.436*Math.pow(1.-r*r,.782);
    positionsOut.push(r*Math.cos(a),r*Math.sin(a),z+rise+.027*Math.exp(-32*r*r));
    low.push(.92*z+rise+.009*Math.exp(-32*r*r));randoms.push(rand(),rand(),rand(),-2.);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positionsOut,3));
  g.setAttribute('grain',new T.Float32BufferAttribute(randoms,4));
  g.setAttribute('lowZ',new T.Float32BufferAttribute(low,1));
  const mat=new T.ShaderMaterial({uniforms,transparent:true,premultipliedAlpha:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,
    vertexShader:common+`
      attribute vec4 grain;
      attribute float lowZ;
      varying vec4 pigment;
      void main(){
        float j=grain.x,k=grain.y,m=grain.z,code=grain.w;
        vec3 p=vec3(position.xy,mix(position.z,lowZ,relief));
        float a=atan(p.y,p.x),r=length(p.xy);
        float free=1.-step(0.,code);
        float tide=sin(3.*a+t*.38+r*4.)*.52+.48*sin(6.*a-t*.33);
        float bokeh=pow(m,9.);
        float cohere=1.-smoothstep(.38,1.15,progress);
        float haze=pow(k,4.)*(.09+.35*free);
        float air=1.-step(-1.5,code);
        float pollen=1.-pow(1.-fusion,2.43);
        haze*=(1.-pollen*.58)*(1.-air);
        float dissolve=smoothstep(.069,1.,progress+(k-.52)*.352);
        p.xy=rotateZ(.024*(m-.5)+.165*haze*sin(t*.37+k*2.)+dissolve*(.55+j*2.3))*p.xy;
        p.xy*=1.+haze*(.32+.51*j)+dissolve*(.37+1.54*k);
        p.z+=.013*(j-.5)+haze*(tide*.32+.46*k-.07);
        p.z+=dissolve*(.41+1.71*k)+.21*dissolve*sin(r*18.+t*.5+a);
        p.x+=dissolve*1.13*(m-.5)+haze*.18*sin(t*.52+k*6.);
        p.y+=dissolve*.71*(j-.5)+haze*.24*cos(t*.46+m*7.);
        p+=pollen*vec3((j-.5)*.009,(m-.5)*.009,.008*sin(t*.71+j*6.28));
        float finger=length(position-light);
        float ripple=bell((finger-.44*spark)*9.4)*exp(-2.39*spark);
        float lift=pollen*((.039*touch+.017*hover)*bell(finger*5.2)+.087*ripple);
        p.z+=lift*(.41+.84*j);
        if(air>.5){
          float drift=t*(.19+.23*m)+6.283*k;
          p.xy=rotateZ(.071*t*(.26+.73*k))*p.xy;
          p.xy+=.026*vec2(sin(drift*1.27),cos(1.09*drift));
          p.z+=.021*sin(drift+.46*a)+.026*sin(1.7*drift)*j+.038*volume*j;
        }
        float edge=bell((code-.91)*17.)*(1.-free);
        float strength=(.034+.136*edge+.055*free+.022*bell(p.z*16.));
        strength*=.41+.38*tide+.28*j;
        strength+=.14*bokeh;
        float shine=.25+.75*pow(sat(sin(t*(.67+k*.42)+j*188.)),3.);
        float shimmer=bell(length(position-light)*4.);
        strength*=.36+.6*shine+.46*shimmer;
        if(pollen>.0){
          float driftLight=sin(p.x*7.9+p.y*6.1+sin(p.y*8.+t*.34)+t*.29);
          float group=sat(.49+.43*driftLight+.37*tide+.37*shimmer);
          float basin=bell((code-.91)*7.)*(1.-free);
          float grains=(.139+.365*basin+.685*edge+.037*free+.56*bokeh+.25*shimmer)*(.31+.62*group+.51*shine);
          grains*=smoothstep(.0,.23,r)*(.41+.59*smoothstep(-.05,.14,p.z))*(.55+.45*smoothstep(.25,.62,r));
          strength=mix(strength,grains,pollen);
          strength+=pollen*1.13*ripple;
        }
        if(air>.5)strength=sqrt(pollen)*(.193+.56*shine+.246*bokeh)*(.29+.57*j+.20*tide+.38*ripple+.22*volume);
        strength+=(.12+.35*bokeh)*dissolve;
        strength*=cohere*(1.-.4*haze)*smoothstep(.004,.099,r);
        strength*=1.-.65*smoothstep(-.08,.3,-position.z);
        strength*=mix(packing,sqrt(packing),air);
        if(air>.5)strength*=pollen;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        float dof=smoothstep(.476,1.32,progress+free*haze);
        gl_PointSize=clamp(ratio*(.91+.58*k+1.14*bokeh+dof*6.*j)*2.7/max(1.,-mv.z),.94,ratio*13.);
        pigment=vec4(mix(mix(mineral,seafoam,k),mix(honey,cream,j),sat(.51-.42*tide+.18*j+shimmer*.71)),sat(strength));
        gl_PointSize*=1.+pollen*(.38+.51*bokeh+air*(.187+.21*j+.34*bokeh));
        gl_PointSize*=1.+pointGain*pollen*(.825+.15*edge+.23*air);
        vec3 sparks=mix(mix(mineral,seafoam,j),mix(honey,cream,m),sat(.38-.46*tide+.48*edge+.52*shimmer+.14*air));
        pigment.rgb=mix(pigment.rgb,sparks,pollen);
      }`,
    fragmentShader:`
      varying vec4 pigment;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float a=(1.-smoothstep(.04,.5,length(p)))*pigment.w;
        gl_FragColor=vec4(pigment.rgb*a,a);
      }`
  });
  const result=new T.Points(g,mat);result.frustumCulled=false;return result;
}
export function crystal(noise,mobile){
  const u={};
  u.pointGain={value:0};
  u.packing={value:1};
  for(const key of ['t','drift','progress','volume','spark','touch','hover','still','ratio','fusion','relief'])u[key]={value:0};
  u.silk={value:noise};u.light={value:new T.Vector3(-.43,-.65,.21)};
  u.distanceZ={value:0};
  const geometry=vessel(mobile),group=new T.Group();
  const front=skin(u),back=reverseSkin(u);
  const drum=new T.Mesh(geometry,front),dust=motes(geometry,u,mobile);
  // Same surface, fewer triangles for the pointer ray. This mesh is never drawn.
  const proxy=new T.Mesh(vessel(true,true),front);
  proxy.geometry.computeBoundingSphere();
  drum.renderOrder=1;dust.renderOrder=2;
  group.add(drum,dust);
  const heights=proxy.geometry.attributes.position;
  const base=heights.array.slice(),thin=vessel(true,true,depth(1)).attributes.position.array;
  function choose(f){
    if(u.fusion.value===f)return;
    u.fusion.value=f;u.relief.value=depth(f);
    // The pointer proxy follows the continuous slider without reallocating a mesh.
    for(let i=2;i<base.length;i+=3)heights.array[i]=base[i]+f*(thin[i]-base[i]);
  }
  return {group,drum,dust,u,front,back,proxy,choose};
}
