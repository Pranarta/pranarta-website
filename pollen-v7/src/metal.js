import * as T from 'three';
const pi=Math.PI, TAU=pi*2, sin=Math.sin, cos=Math.cos, sq=x=>x*x;
const blend=(a,b,t)=>a+(b-a)*t;
const ease=(a,b,n)=>{let x=Math.max(0,Math.min(1,(n-a)/(b-a)));return x*x*(3-2*x)};
export const notes=[52,71,67,64,60,57,59,63,66,69,72,76,75];
// The centre of each tone field speaks clearly. Its outer edge and a
// glancing swipe play more quietly. Mouse pressure is usually a fixed 0.5.
export function dynamics(e,key,x,y,diameter,glide=false){
  const radius=Math.max(22,diameter*(key===0?.146:.102));
  const edge=ease(.06,1,Math.hypot(e.clientX-x,e.clientY-y)/radius);
  const pressure=e.pointerType==='pen'&&e.pressure>0?.51+.61*Math.sqrt(e.pressure):1;
  return Math.round(100*(1-.41*edge)*pressure*(glide?.82:1))/100;
}
const ring=notes.slice(1,10).map((m,i)=>{
  const a=pi*.5-TAU*i/9, size=(71-m)/14, r=.747-.035*size;
  return {x:r*cos(a),y:r*sin(a),rx:.158+.048*size,ry:.174+.062*size,a};
});
export const fields=[{x:0,y:0,a:0,rx:.296,ry:.296},...ring,
  ...[2.83,pi*.5,.31].map(a=>({x:.423*cos(a),y:.423*sin(a),rx:.119,ry:.135,a}))];
const surface=r=>.501*Math.pow(Math.max(.0001,1-r*r),.79);
for(const f of fields){
  let r=Math.hypot(f.x,f.y);
  f.z=surface(r); f.slope=(surface(r+.001)-surface(r-.001))*500;
  f.u=cos(f.a);f.v=sin(f.a);
}
export function identify(x,y){
  let best=2,idx=0;
  fields.forEach(({x:X,y:Y,rx,ry,u,v},i)=>{
    let d=sq(((x-X)*u+(y-Y)*v)/rx)+sq(((y-Y)*u-(x-X)*v)/ry);
    if(d<best){idx=i;best=d;}
  });return idx;
}
export function forge(small){
  // The tone fields are formed directly in the same curved sheet as the dome.
  const sides=small?336:512, rows=small?155:224, vert=[], data=[], indices=[];
  function row(r,h,part){
    const first=vert.length/3, base=surface(r);
    for(let i=0;i<sides;i++){
      const a=i/sides*TAU,x=cos(a)*r,y=sin(a)*r;
      let z=h, zone=-1,d=2.2;
      if(part===0){
        z=base;
        for(let j=0;j<fields.length;j++){
          const f=fields[j], dx=x-f.x,dy=y-f.y;
          if(Math.abs(dx)>.355||Math.abs(dy)>.355) continue;
          let u=dx*f.u+dy*f.v, v=dy*f.u-dx*f.v, dist=sq(u/f.rx)+sq(v/f.ry);
          if(dist>=d*d)continue;
          d=Math.sqrt(dist);zone=j;
          const k=j===0?1:j<10?f.rx/.193:.62;
          // flatten a shallow annulus, stamp the well and its sharply rolled lip
          const shelf=f.z+u*f.slope-(j?.043*k:.035)+.009*k*d*d;
          z=blend(base,shelf,1-ease(.75,1.12,d));
          z+=k*(.0038*Math.exp(-sq((d-1.026)*18))-.0025*Math.exp(-sq((d-.93)*18)));
          if(!j) z+=.083*Math.pow(Math.max(0,1-sq(d/.49)),1.07)-.009*Math.exp(-sq((d-.54)*24));
          else z+=k*(-.058*Math.pow(Math.max(0,1-sq(d/.498)),1.54)+.004*Math.exp(-sq((d-.48)*28)));
        }
        z+=.00067*sin(x*40+y*15)*sin(y*35-5*x)+.00043*cos(x*74-y*31)*sin(x*15+y*51);
      }
      vert.push(x,y,z);data.push(d,zone,part);
      if(first){
        let A=first-sides+i,B=first-sides+((i+1)%sides),C=first+i,D=first+(i+1)%sides;
        indices.push(A,C,B,B,C,D);
      }
    }
  }
  for(let i=0;i<=rows;i++)row(Math.max(.0003,i/rows*.98),0,0);
  // Double rolled brass edge and a thin dark gasket.
  for(let [r,h,p] of [[.984,.034,1],[.99,.031,1],[1,.03,1],[1.013,.028,1],[1.018,.024,1],[1.02,.019,1],[1.018,.012,1],[1.013,.009,1],[1.006,.008,2],[1.006,-.008,2],[1.013,-.009,1],[1.018,-.012,1],[1.02,-.018,1],[1.019,-.023,1],[1.015,-.026,1],[1,-.027,1],[.983,-.03,1],[.975,-.043,3]])row(r,h,p);
  for(let i=0;i<=48;i++){
    let r=.969-.76*i/48;row(r,-surface(r)*.88+.028,3);
  }
  for(let [r,h] of [[.198,-.41],[.19,-.415],[.18,-.411],[.172,-.397],[.172,-.333],[.17,-.321],[.16,-.317],[.153,-.33],[.15,-.38],[.13,-.34],[.001,-.33]])row(r,h,4);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vert,3));
  g.setAttribute('field',new T.Float32BufferAttribute(data,3));
  g.setIndex(indices);g.computeVertexNormals();
  return g;
}
export function alloyTexture(){
  let seed=1277;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const size=512, pixels=new Uint8Array(size*size*4), value=new Float32Array(size*size);
  for(let k=0;k<8;k++){
    let len=4<<k, grid=Float32Array.from({length:len*len},rand), mask=len-1;
    for(let i=0;i<size*size;i++){
      let x=(i%size)*len/size,y=(i>>9)*len/size;
      let a=x|0,b=y|0,c=(a+1)&mask,d=(b+1)&mask;
      let tx=ease(0,1,x-a),ty=ease(0,1,y-b);
      let h=blend(blend(grid[b*len+a],grid[b*len+c],tx),blend(grid[d*len+a],grid[d*len+c],tx),ty)-.5;
      value[i]+=h*([.33,.24,.21,.159,.112,.08,.048,.03][k]);
    }
  }
  for(let i=0;i<size*size;i++){
    let l=i&511; const val=x=>Math.min(255,Math.max(0,Math.round(128+x*255)));
    pixels[4*i]=val(value[i]);
    pixels[4*i+1]=val((value[i+(l===511?-511:1)]-value[i+(l===0?511:-1)])*4.5);
    pixels[4*i+2]=val((value[(i+512)&262143]-value[(i-512)&262143])*4.5);
    pixels[4*i+3]=255*rand();
  }
  let t=new T.DataTexture(pixels,size,size);
  t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;
  return t;
}
export function material(tex){
  return new T.ShaderMaterial({
    uniforms:{finish:{value:0},opening:{value:-.31},alloy:{value:tex},hits:{value:Array.from({length:4},()=>new T.Vector4(0,0,9,1))},focus:{value:new T.Vector3(0,0,0)},phase:{value:0}, time:{value:0}},
    vertexShader:`
    attribute vec3 field;
    varying vec3 vN,vV,vP,vF;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      vV=-mv.xyz;vP=position;vN=normalMatrix*normal;vF=field;
      gl_Position=projectionMatrix*mv;
    }`,
    fragmentShader:`
    uniform sampler2D alloy;
    uniform vec4 hits[4];
    uniform vec3 focus;
    uniform float phase, time, opening, finish;
    varying vec3 vN,vV,vP,vF;
    float bell(float x){return exp(-x*x);}
    float spec(vec3 R,vec3 L,float width){return exp((dot(R,normalize(L))-1.)*width);}
    float ridge(float x,float w){
      float aa=max(.00001,fwidth(x));
      return (1.-smoothstep(max(0.,w-aa*.52),w+aa*.65,abs(x)))*min(1.,w*1.95/aa);
    }
    void main(){
      vec2 p=vP.xy;
      float r=length(p),a=atan(p.y,p.x),d=vF.x;
      vec4 grain=texture2D(alloy,p*.97);
      vec4 patina=texture2D(alloy,p*.43+.23);
      vec4 tiny=texture2D(alloy,p*3.1);
      float noise=(grain.x-.5)*.8+(patina.x-.5)*1.3+(tiny.x-.5)*.56;
      float seam=r-opening+noise*.155+(.5-grain.w)*.128;
      if(seam<0.)discard;
      float micro=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;
      float facet=smoothstep(.03,.38,d)*(1.-smoothstep(.85,1.04,d));
      float boss=1.-smoothstep(.4,.51,d);
      float edge=step(.49,vF.z)*(1.-step(1.48,vF.z));
      float brass=clamp(boss*.64+edge+bell((d-.96)*18.)*.23+smoothstep(.967,.98,r)*.54,0.,1.);
      float hand=1.-.6*brass;
      vec3 V=normalize(vV);
      vec2 bump=(grain.yz-.5)*.067+(tiny.yz-.5)*.036+(patina.yz-.5)*.067;
      vec3 N=normalize(vN+hand*vec3(bump,noise*.031));
      vec3 R=reflect(-V,N);
      float facing=max(0.,dot(N,V)),fres=pow(1.-facing,3.);
      vec3 honey=vec3(1.,.62,.286),sky=vec3(.52,.93,.91),sun=vec3(1.,.786,.5);
      vec3 steel=mix(vec3(.142,.217,.227),vec3(.255,.38,.37),smoothstep(-.25,.25,noise));
      steel=mix(steel,vec3(.74,.50,.241),brass*.97);
      // Separate alloys for the playable instruments. Retain the
      // real reflections, rolled edge and patina on all finishes.
      float blue=1.-step(.5,abs(finish-1.));
      float clay=1.-step(.5,abs(finish-2.));
      float salt=1.-step(.5,abs(finish-3.));
      float iris=1.-step(.5,abs(finish-4.));
      float jade=1.-step(.5,abs(finish-5.));
      float amber=1.-step(.5,abs(finish-6.));
      float surf=1.-step(.5,abs(finish-7.));
      float rose=1.-step(.5,abs(finish-8.));
      float ink=1.-step(.5,abs(finish-9.));
      steel=mix(steel,mix(vec3(.083,.203,.39),vec3(.45,.65,.79),brass),blue);
      steel=mix(steel,mix(vec3(.675,.211,.094),vec3(.93,.543,.26),brass),clay);
      steel=mix(steel,mix(vec3(.71,.64,.53),vec3(.94,.82,.59),brass),salt);
      honey=mix(honey,vec3(.64,.85,1.),blue);
      sun=mix(sun,vec3(.71,.9,1.),blue);
      sky=mix(sky,vec3(.97,.64,.42),clay);
      steel=mix(steel,mix(vec3(.33,.19,.55),vec3(.75,.53,.85),brass),iris);
      steel=mix(steel,mix(vec3(.068,.34,.19),vec3(.83,.69,.32),brass),jade);
      steel=mix(steel,mix(vec3(.78,.45,.079),vec3(1.,.79,.29),brass),amber);
      steel=mix(steel,mix(vec3(.043,.49,.59),vec3(.43,.88,.94),brass),surf);
      steel=mix(steel,mix(vec3(.61,.154,.246),vec3(.97,.54,.42),brass),rose);
      steel=mix(steel,mix(vec3(.065,.067,.129),vec3(.6,.615,.79),brass),ink);
      sky=mix(sky,vec3(.77,.57,1.),iris);
      sky=mix(sky,vec3(.41,.94,.56),jade);
      sky=mix(sky,vec3(1.,.76,.29),amber);
      sky=mix(sky,vec3(.52,.96,1.),surf);
      sky=mix(sky,vec3(1.,.39,.58),rose);
      sky=mix(sky,vec3(.64,.74,1.),ink);
      honey=mix(honey,sky,.71*(iris+surf+ink+rose));
      sun=mix(sun,vec3(.75,.81,1.),iris+ink+surf);
      float hor=R.y, L=R.x;
      // Reflections of the warm horizon, sea, and cool soft sky above the metal.
      vec3 env=mix(vec3(.045,.065,.075),vec3(.137,.192,.204),smoothstep(-.8,.85,hor));
      env+=vec3(.54,.28,.138)*bell((hor-.04)*3.95)*(.48-.33*L);
      env+=vec3(.72,.33,.09)*bell((hor+.022)*18.)*(.46-.31*L);
      env+=vec3(.35,.68,.69)*spec(R,vec3(.15,1.,-.12),4.6);
      env+=sun*.75*spec(R,vec3(-.84,.5,-.35),5.);
      vec3 color=steel*env*(.77+noise*.49);
      color*=1.-.16*facet;
      float rough=clamp(.65-noise*.52-brass*.28,.2,1.);
      // Long strip lights, separated from the soft arcing highlights.
      float key=spec(R,vec3(-.83,.45,-.29),23.);
      float core=spec(R,vec3(-.83,.45,-.29),90./rough);
      float soft=spec(R,vec3(-.5,.75,.35),9.);
      color+=honey*(.54*key+1.98*core+.06*soft);
      color+=sun*(.31*spec(R,vec3(-.92,.17,.42),38.)+1.49*spec(R,vec3(-.92,.17,.42),167.));
      color+=sky*(.29*spec(R,vec3(.68,.77,-.32),16.)+.525*spec(R,vec3(.68,.77,-.32),95.));
      color+=sun*(.28*spec(R,vec3(.97,.24,.14),19.)+.64*spec(R,vec3(.97,.24,.14),124.));
      color+=vec3(.42,.55,.57)*spec(R,vec3(-.064,.95,-.61),30.)*.17;
      color+=vec3(.27,.123,.064)*bell((hor+.25)*5.)*spec(R,vec3(-.3,-.25,1.),3.);
      color+=vec3(.115,.071,.028)*spec(R,vec3(.1,-.91,-.6),7.);
      color+=vec3(.072,.138,.132)*spec(R,vec3(.35,-.84,-.27),6.);
      color+=vec3(.36,.23,.102)*spec(R,vec3(.67,-.71,-.25),74.);
      float window=bell((R.x-.36*R.y+.12)*38.);
      color+=sky*.145*window*smoothstep(.35,.96,R.y);
      color+=sun*(.14+.59*brass)*bell((R.y+.023+.32*R.x)*44.)*smoothstep(.64,.99,-R.x);
      color+=steel*(.079+.05*N.y)+sun*.08*pow(max(0.,dot(N,normalize(vec3(-.65,.91,.2)))),4.);
      color+=fres*mix(vec3(.18,.22,.25),sun*.84,clamp(-N.x+.3,0.,1.))*(.36+smoothstep(-.5,.4,N.y));
      color*=1.-boss*.12;
      color*=1.-.34*bell((d-.51)*21.);
      color*=mix(.68,1.,smoothstep(-.09,.08,vP.z));
      if(vF.z>1.5 && vF.z<2.5)color*=.18;
      if(vF.z>3.5)color*=smoothstep(.13,.21,r);
      color+=honey*edge*(.08+.39*bell((vP.z-.026)*460.));
      // Hammer marks and concentric, fine lathe grooves.
      color*=1.+(.062+rough*.25)*(grain.w-.5)+.039*micro;
      color+=vec3(.013,.009,.006)*sin(1320.*r+noise*5.)*(1.-smoothstep(.002,.006,fwidth(r)));
      // Hand-engraved brass inlay. All dimensions live on the shell.
      float grooved=ridge(r-.958,.0029)+ridge(r-.967,.0012)+ridge(r-.926,.0014);
      float ray=pow(max(0.,cos(144.*a)),6.)*smoothstep(.934,.938,r)*(1.-smoothstep(.944,.949,r));
      float line=ridge(d-.926,.0065)*.59+ridge(d-.574,.0063)*.52+ridge(d-.54,.003)*.31;
      float ga=(a-1.5707963)*9./6.283185307;
      float gap=(fract(ga)-.5)*.69813;
      vec2 petal=vec2(abs(r*sin(gap)),r*cos(gap));
      float v=clamp((petal.y-.49)/.411,0.,1.);
      float amp=sin(3.14159265*v);
      float fil=ridge(petal.x-.029*amp*(.76+cos(6.283185*v)*.4),.0017)*smoothstep(.01,.13,amp);
      fil+=ridge(petal.x-.115*pow(abs(v-.52)*2.,2.15)-.031,.0014)*smoothstep(.06,.38,amp);
      fil+=ridge(petal.x+abs(petal.y-.827)*.48,.013);
      fil+=ridge(length(petal-vec2(0.,.688)),.008)+ridge(length(petal-vec2(0.,.586)),.0045);
      float dial=ridge(r-.182,.0016)+ridge(r-.213,.0023)+ridge(r-.266,.0018)+ridge(r-.27,.001);
      dial+=smoothstep(.94,1.,cos(112.*a))*(1.-smoothstep(.01,.014,abs(r-.196)));
      dial+=ridge(r-.238-.016*sin(16.*a),.0011)+ridge(r-.238+.016*sin(16.*a),.0011);
      float flake=pow(max(0.,tiny.w),8.)*smoothstep(.04,.31,noise);
      vec3 gilt=mix(vec3(.82,.48,.187),vec3(1.,.875,.56),clamp(.42-R.x*.27+R.y*.35+noise,0.,1.));
      color=mix(color,color.bgr*vec3(.53,.87,1.3)+steel*(.06+.18*patina.x),blue*.76);
      color=mix(color,color*vec3(1.22,.74,.56)+steel*(.06+.11*patina.x),clay*.91);
      color=mix(color,color*vec3(.85,.96,1.04)+steel*(.138+.07*noise),salt);
      gilt=mix(gilt,vec3(.55,.79,.96),blue);
      gilt=mix(gilt,vec3(.92,.9,.71),salt);
      color=mix(color,color*vec3(.94,.77,1.42)+steel*(.11+.10*patina.x),iris);
      color=mix(color,color*vec3(.56,1.19,.79)+steel*(.105+.14*patina.x),jade);
      color=mix(color,color*vec3(1.34,.99,.6)+steel*(.14+.09*noise),amber);
      color=mix(color,color*vec3(.49,1.12,1.41)+steel*(.12+.09*noise),surf);
      color=mix(color,color*vec3(1.33,.68,.94)+steel*(.128+.13*noise),rose);
      color=mix(color,color*vec3(.6,.63,.94)+steel*(.045+.085*noise),ink);
      gilt=mix(gilt,vec3(.91,.73,1.),iris);
      gilt=mix(gilt,vec3(.58,.93,1.),surf);
      gilt=mix(gilt,vec3(1.,.72,.76),rose);
      gilt=mix(gilt,vec3(.76,.81,1.),ink);
      float catchLight=.73+.21*sin(5.*a+noise+.32*sin(time*.27))+.55*brass;
      float inlay=.7*grooved+.42*ray+.79*line+.63*fil*smoothstep(.91,1.08,d)+.84*dial;
      if(vP.z>.03) color+=gilt*(min(1.,inlay)*catchLight+.32*flake);
      // Local travelling waves originate at the point actually touched.
      float strikeWave=0.;
      for(int j=0;j<4;j++){
        vec4 hit=hits[j];
        if(hit.z<2.1){
          float dist=distance(hit.xy,p);
          float wave=bell((dist-hit.z*.92)*32.)*.48+bell((dist-hit.z*.75)*55.)*.23;
          strikeWave+=(.8*bell(dist*6.)+wave)*exp(-2.95*hit.z)*hit.w;
        }
      }
      float hover=focus.z*bell(distance(focus.xy,p)*7.5);
      if(vP.z>.02)color+=sun*(strikeWave+hover*.27+phase*line*.45);
      color=1.11*color/(.96+color*.44);
      color+=vec3(.82,.5,.18)*bell(seam*23.);
      gl_FragColor=vec4(color,1.);
    }`
  });
}
