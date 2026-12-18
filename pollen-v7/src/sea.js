import * as T from 'three';
export function sea(tex,target,noise,glaze){
  const u={land:{value:tex},pan:{value:target.texture},grit:{value:noise},scale:{value:new T.Vector2()},t:{value:0},cursor:{value:new T.Vector2()},stage:{value:0},last:{value:9},alpha:{value:1},opacity:{value:1},origin:{value:new T.Vector2()},water:{value:.2},radius:{value:.4},env:{value:1}};
  u.coast={value:null};u.dusk={value:0};u.glaze={value:glaze.texture};
  u.glass={value:0};u.size={value:new T.Vector2()};
  u.drop={value:new T.Vector2(.573,.548)};u.volume={value:0};
  let mat=new T.ShaderMaterial({uniforms:u,transparent:true,depthTest:false,depthWrite:false,
    vertexShader:`
    varying vec2 coord;
    void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
    varying vec2 coord;
    uniform sampler2D land,pan,grit,coast,glaze;
    uniform float dusk,glass,volume,fusion;
    uniform vec2 scale,cursor,origin,size,drop;
    uniform float t,stage,last,alpha,opacity,water,radius,env;
    float bell(float x){return exp(-x*x);}
    void main(){
      vec2 uv=coord, centered=uv-.5;
      vec4 drum=vec4(0.);
      if(opacity>.001){
        vec4 raw=texture2D(pan,uv);
        vec2 shift=size*1.5;
        vec4 bloom=.28*texture2D(glaze,uv);
        bloom+=.18*(texture2D(glaze,uv-shift)+texture2D(glaze,uv+shift)
        +texture2D(glaze,uv+vec2(shift.x,-shift.y))+texture2D(glaze,uv+vec2(-shift.x,shift.y)));
        float fringe=1.-smoothstep(.039,.35,raw.a);
        drum=mix(raw,bloom,.112+.624*fringe);
        drum.rgb+=bloom.rgb*.166;
        float grains=1.-pow(1.-fusion,3.);
        drum=mix(drum,mix(raw,bloom,.069+.123*fringe)+vec4(bloom.rgb*.327,0.),grains);
        if(glass>.5){
          float coverage=max(drum.a,max(max(drum.r,drum.g),drum.b));
          gl_FragColor=vec4(drum.rgb/max(.001,coverage),coverage);
          return;
        }
      }
      float luminous=max(max(drum.r,drum.g),drum.b);
      drum.a=max(drum.a,luminous*(1.-alpha));
      if(alpha<.001){
        gl_FragColor=vec4(drum.rgb/max(.001,drum.a),drum.a*opacity);return;
      }
      float ar=scale.x, zoom=scale.y;
      float wide=smoothstep(.6,1.45,ar);
      float height=clamp(1.36/ar,1.02,2.38);
      vec2 world=(uv-vec2(.5,.535-.056*wide))*vec2(.87+.115*wide,height)/zoom;
      vec2 uv0=vec2(.5,.335)+world+cursor*vec2(.011,-.008);
      float framing=smoothstep(-.05,.14,uv0.y)*(1.-smoothstep(.88,1.14,uv0.y));
      vec2 plane=(uv-origin)*vec2(ar,1.);
      float field=length(plane);
      float abyss=smoothstep(.47,.80,length(centered));
      float side=smoothstep(.0,.38,abs(centered.x));
      vec3 mineral=texture2D(grit,vec2(uv.x*1.12-.015*t,uv.y*.73+.005*t)).rgb;
      float dust=texture2D(grit,vec2(uv.x*1.37+.003*t,uv.y*1.1-.01*t)).w;
      vec3 sky=mix(vec3(.006,.036,.038),texture2D(land,uv0).rgb,framing);
      vec3 gold=vec3(1.,.725,.36), jade=vec3(.12,.37,.325);
      float crest=length(sky*vec3(.9,.6,.35));
      float ts=.32*t;
      float gleam=bell(3.2*sin(uv.x*6.3-uv.y*2.6-ts+mineral.x));
      float light=.48+.65*gleam+.14*cos(ts+uv.x*7.+uv.y*3.);
      sky*=.76+.182*light;
      sky+=sky*sky*light*.23;
      sky+=vec3(.008,.028,.026)*bell(field*1.45);
      float az=atan(plane.y,plane.x);
      float halo=field/max(radius,.01);
      float haze=bell((halo-.89)*2.87);
      float moon=bell((az-.9)*1.3);
      sky+=haze*(vec3(.047,.122,.115)*(.21+.50*mineral.x)+moon*gold*.09)*env;
      sky+=gold*pow(max(0.,dust),12.)*crest*gleam*.83;
      float distanceToTap=length((uv-drop)*vec2(ar,1.52));
      float pulse=(bell((distanceToTap-last*.36)*107.)+.37*bell((distanceToTap-last*.36+.029)*115.))*exp(-last*2.62);
      sky+=vec3(.31,.28,.14)*pulse;
      sky*=1.-.44*abyss;
      sky*=.776+.196*bell(field*1.52);
      sky*=1.-smoothstep(.72,.975,uv.y)*.86;
      sky*=.27+.73*smoothstep(.255,.46,uv.y);
      sky=mix(vec3(.006,.036,.046)+vec3(.027,.073,.064)*bell(length(centered)*1.65),sky,env);
      sky+=vec3(.08,.27,.25)*bell(halo*1.57)*(1.-env)*.65;
      float evening=dusk*smoothstep(5.35,5.97,stage);
      if(evening>.0){
        // The coastal strip opens to the right of the copy on wide screens.
        // On mobile it runs behind the instrument, above the contact text.
        float horizon=mix(.616,.298,wide);
        float anchor=mix(.092,.469,wide);
        vec2 coastUV=vec2(.185,.356)+(uv-vec2(anchor,horizon))*vec2(mix(.816,1.421,wide),mix(1.34,1.04,wide));
        coastUV+=vec2(.004,.003)*cursor;
        float sea=smoothstep(.0,.088,.356-coastUV.y);
        float fine=texture2D(grit,vec2(uv.x*2.7+t*.043,uv.y*13.+t*.043)).r;
        float swell=texture2D(grit,vec2(uv.x*.38-t*.043,uv.y*3.+t*.043)).r;
        float ripple=(fine*.72+swell*.28-.5)*sea;
        coastUV+=vec2(.009,.015)*ripple;
        vec3 view=texture2D(coast,coastUV).rgb*vec3(1.,.959,.954);
        view+=bell((coastUV.x-.185)*19.)*max(0.,ripple)*.48*vec3(1.,.79,.49);
        // The last tone settles on the water. As the shell fades, its
        // reflection spreads in perspective from a point on the surface.
        float horizonDist=horizon-uv.y;
        vec2 landfall=mix(vec2(.484,.53),vec2(.714,.168),wide);
        float r=length((uv-landfall)*vec2(ar,4.24))+ripple*.068;
        float spread=fract(.113*t+.23);
        float outgoing=bell((r-spread*.626)*57.)+.38*bell((r-spread*.626+.037)*71.);
        float wave=sin(spread*3.141592)*outgoing*.17;
        float hand=length((uv-drop)*vec2(ar,4.85))+ripple*.031;
        float touch=(bell((hand-last*.481)*74.)+.61*bell((hand-last*.481+.053)*89.))*exp(-last*1.57);
        float wakeLight=bell((r-.266)*6.)*pow(max(0.,fine),6.)*(.44+volume);
        view+=vec3(.95,.738,.423)*(wave+.76*touch+wakeLight)*sea*(.36+.84*fine);
        view+=vec3(.017,.107,.079)*bell(r*2.88)*sea;
        view+=vec3(1.,.817,.586)*pow(max(0.,dust),32.)*.055*bell((horizonDist+.16)*3.);
        if(opacity>.002){
          float level=water-uv.y;
          vec2 mirrored=vec2(uv.x+ripple*.078,water+.014+level*1.1+ripple*.213);
          vec4 reflection=texture2D(glaze,mirrored);
          float mask=sea*smoothstep(-.018,.028,level)*smoothstep(-.06,.12,uv.y)*opacity;
          view=view*(1.-reflection.a*mask*.43)+reflection.rgb*vec3(.66,.79,.64)*mask*.62;
        }
        float surround=mix(smoothstep(.437,.604,uv.y),smoothstep(.313,.5,uv.x),wide);
        surround*=.49+.51*smoothstep(.0,.157,uv.y);
        surround*=1.-.52*smoothstep(.8,1.,uv.y);
        view=mix(vec3(.009,.054,.062)+sky*.112,view,surround);
        sky=mix(sky,view,evening);
      }
      vec4 base=vec4(sky*alpha,alpha);
      float a=drum.a*opacity+base.a*(1.-drum.a*opacity);
      vec3 col=drum.rgb*opacity+base.rgb*(1.-drum.a*opacity);
      gl_FragColor=vec4(col/max(.001,a),a);
    }`});
  let mesh=new T.Mesh(new T.PlaneGeometry(2,2),mat);mesh.frustumCulled=false;
  return {mesh,u};
}
