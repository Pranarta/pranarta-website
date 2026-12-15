// Orthographic studio. All dimensions below use the outer radius of one ring.
const palette=['#ff3253','#00e6ff','#ffb611','#b366ff','#69ed39','#4278ff']
const paint=(key)=>palette[key]||({post:'#b9cff6',base:'#34476d',edge:'#5ffbe0',rim:'#708cbd',guide:'#ffdc77'})[key]
const vertex=`
attribute vec3 aPos,aNormal;
uniform vec2 viewport;
uniform vec4 center;

varying vec3 normal,local;
void main(){
 vec3 p=aPos;
 vec2 screen=center.xy+vec2(p.x, .36*p.z-.933*p.y)*center.z;
 gl_Position=vec4(screen/viewport*vec2(2.,-2.)+vec2(-1.,1.),center.w-.08*(.36*p.y+.933*p.z),1.);
 normal=normalize(aNormal);local=p;
}`
const fragment=`
precision highp float;
varying vec3 normal,local;
uniform vec3 enamel;
uniform float chrome,stand,load;
float shine(float x,float width){return 1.-smoothstep(.0,width,abs(x));}
void main(){
 vec3 n=normalize(normal),v=normalize(vec3(.0,.36,.933));
 vec3 r=reflect(-v,n);
 float edge=pow(1.-clamp(dot(n,v),0.,1.),2.);
 float key=clamp(dot(n,normalize(vec3(-.6,.8,.42))),0.,1.);
 float sky=smoothstep(-.4,.75,r.y);
 float bounce=shine(r.y+.65,.32);
 vec3 c=enamel*(.31+.51*key+.38*sky+.51*bounce+.24*edge);
 c+=vec3(.27,.57,1.)*edge*.68;
 c+=vec3(.12,.06,.22)*bounce;
 c+=vec3(.45,.72,.92)*shine(r.y-.11,.037)*(.09+chrome*.44);
 // Long vertical softboxes and an overhead diffuser reflected in the enamel.
 float left=shine(r.x+.73,.14)*smoothstep(-.08,.44,r.z);
 float right=shine(r.x-.9,.10)*smoothstep(-.08,.32,r.z);
 float top=shine(r.y-.85,.135)*smoothstep(-.75,.3,r.z);
 c+=vec3(.84,.94,1.)*(left*(.19+key*.55+chrome*.38)+right*.62+top*.55);
 c+=vec3(1.,.96,.79)*pow(max(dot(r,normalize(vec3(-.55,.65,.55))),0.),60.)*1.1;
 c+=vec3(.58,.8,1.)*pow(max(dot(r,normalize(vec3(.56,.61,-.58))),0.),38.)*.84;
 if(stand>.5){
   float radius=length(local.xz);
   float shadow=mix(.18,.92,load);
   if(radius<.98)c=mix(vec3(.026,.06,.15),c,smoothstep(.04,shadow+.22,radius)*.67);
   c+=vec3(.11,.18,.22)*shine(radius-.92,.018);
 }else if(chrome<.5){
   c*=.77+.23*smoothstep(-.16,.22,local.y);
   c+=vec3(.08,.05,.01)*shine(local.y+.17,.041);
 }
 gl_FragColor=vec4(c,1.);
}`

// Revolve a rounded cross-section, retaining its true surface normals.
function lathe(profile){
 const vertices=[],segments=64
 function emit(i,j){
  const [radius,y,nr,ny]=profile[i],a=j*Math.PI*2/segments,s=Math.sin(a),c=Math.cos(a)
  vertices.push(radius*s,y,radius*c,nr*s,ny,nr*c)
 }
 for(let i=1;i<profile.length;i++)for(let j=0;j<segments;j++){
  emit(i-1,j);emit(i-1,j+1);emit(i,j)
  emit(i,j);emit(i-1,j+1);emit(i,j+1)
 }
 return new Float32Array(vertices)
}
function arc(radius,y,rx,ry,from,to,steps=6){
 return Array.from({length:steps+1},(_,i)=>{
  const t=(from+(to-from)*i/steps)*Math.PI/180
  return [radius+rx*Math.cos(t),y+ry*Math.sin(t),Math.cos(t)/rx,Math.sin(t)/ry]
 })
}
function webgl(canvas){
 const gl=canvas.getContext('webgl',{antialias:true,alpha:true,depth:true,preserveDrawingBuffer:false})
 if(!gl)return
 const p=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,src);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(p,shader);gl.deleteShader(shader)
 }
 gl.linkProgram(p)
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
 gl.useProgram(p);gl.enable(gl.DEPTH_TEST)
 const uniform=name=>gl.getUniformLocation(p,name)
 const center=uniform('center'),viewport=uniform('viewport'),color=uniform('enamel'),chrome=uniform('chrome'),stand=uniform('stand'),load=uniform('load')
 const mesh={}
 function make(key,profile){
  const vertices=lathe(profile),buffer=gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
  gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW)
  mesh[key]={buffer,count:vertices.length/6}
 }
 make('ring',[...arc(.71,0,.29,.269,-90,90,16),...arc(.49,0,.22,.269,90,270,13),[.71,-.269,0,-1]])
 make('post',[[.156,0,1,0],...arc(.035,2.38,.121,.121,0,90),[0,2.501,0,1]])
 make('base',[[0,-.21,0,-1],...arc(.98,-.126,.083,.086,-90,0),...arc(.98,-.08,.083,.08,0,90),[0,0,0,1]])
 make('rim',arc(1.054,-.114,.029,.026,-90,270,10))
 const pos=gl.getAttribLocation(p,'aPos'),nor=gl.getAttribLocation(p,'aNormal')
 gl.enableVertexAttribArray(pos);gl.enableVertexAttribArray(nor)
 return {
  begin(w,h){gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(viewport,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)},
  draw(what,x,y,size,key,layer=0,loaded=false){
   const {buffer,count}=mesh[what],rgb=parseInt(paint(key).slice(1),16)
   gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
   gl.vertexAttribPointer(pos,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(nor,3,gl.FLOAT,false,24,12)
   gl.uniform3f(color,(rgb>>16)/255,((rgb>>8)&255)/255,(rgb&255)/255)
   gl.uniform4f(center,x,y,size,-.08*layer)
   gl.uniform1f(chrome,what==='ring'?0:1)
   gl.uniform1f(stand,what==='base'?1:0);gl.uniform1f(load,loaded?1:0)
   gl.drawArrays(gl.TRIANGLES,0,count)
  },
  release(){for(const o of Object.values(mesh))gl.deleteBuffer(o.buffer);gl.deleteProgram(p);gl.getExtension('WEBGL_lose_context')?.loseContext()}
 }
}

// Also usable on devices with hardware acceleration disabled.
function soft(canvas){
 const c=canvas.getContext('2d')
 function oval(x,y,rx,ry,style){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2)
  c.fillStyle=style;c.fill()
 }
 return {
  begin(w,h){c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);c.clearRect(0,0,w,h)},
  draw(what,x,y,r,key,layer=0){
   const base=paint(key)
   c.save();c.translate(x,y);c.scale(r,r)
   if(what==='base'){
    oval(0,.14,1.07,.38,'#101d33');oval(0,0,1.07,.38,'#3f547c')
   }else if(what==='rim'){
    c.beginPath();c.ellipse(0,.08,1.05,.385,0,0,Math.PI*2);c.strokeStyle=base;c.lineWidth=.035;c.stroke()
   }else if(what==='post'){
    const steel=c.createLinearGradient(-.154,0,.154,0)
    ;['#263455','#fff','#8eb7e2','#263147','#8597d3'].forEach((a,i)=>steel.addColorStop(i/4,a))
    c.fillStyle=steel;c.beginPath();c.roundRect(-.154,-2.33,.308,2.37,.1);c.fill()
   }else{
    const g=c.createLinearGradient(-1,0,1,0)
    ;['#132750',base,'white',base,base,'#151337',base].forEach((a,i)=>g.addColorStop([0,.12,.17,.27,.68,.94,1][i],a))
    oval(0,.02,1,.50,g);oval(0,-.14,.957,.347,base)
    oval(0,-.13,.91,.32,'#ffffff27');oval(0,-.17,.41,.13,'#141934ae')
    if(layer<1.15){
     c.fillStyle='#7792bb';c.fillRect(-.147,-.37,.294,.306)
     c.fillStyle='#e7fcff';c.fillRect(-.1,-.37,.06,.296)
    }
    oval(-.45,-.35,.17,.05,'#ffffffae')
   }
   c.restore()
  },release(){}
 }
}
export function scene(host){
 let canvas,renderer,disposed=false,last
 function setup(force2d){
  canvas=document.createElement('canvas')
  canvas.setAttribute('aria-hidden','true')
  if(!force2d)try{renderer=webgl(canvas)}catch{renderer=null;canvas=document.createElement('canvas')}
  if(renderer)canvas.addEventListener('webglcontextlost',()=>{
   if(disposed)return
   renderer=null;setup(true)
   if(last)render(...last)
  },{once:true})
  host.dataset.render=renderer?'webgl':'canvas'
  renderer??=soft(canvas)
  host.querySelector('canvas')?.remove()
  host.prepend(canvas)
 }
 setup(false)
 function render(w,h,r,columns,flying){
  last=[w,h,r,columns,flying]
  const scale=Math.min(2,devicePixelRatio||1,Math.sqrt(3000000/(w*h)))
  if(canvas.width!==Math.round(w*scale))canvas.width=Math.round(w*scale)
  if(canvas.height!==Math.round(h*scale))canvas.height=Math.round(h*scale)
  renderer.begin(w,h)
  for(const {x,y,rings,rim,lift} of columns){
   renderer.draw('base',x,y,r,'base',0,rings.length>0)
   renderer.draw('rim',x,y,r,rim)
   renderer.draw('post',x,y,r,'post')
   rings.forEach((v,i)=>{
    const step=i===rings.length-1&&lift?lift:i
    renderer.draw('ring',x,y-r*(.27+.516*step),r,v,.29+.2*step)
   })
  }
  if(flying)renderer.draw('ring',flying.x,flying.y,r,flying.color,6)
 }
 return {render,dispose(){disposed=true;renderer.release();last=null}}
}
