import {dynamics} from '../src/metal.js'
import points from './positions.json'
import {instruments,pitchName,keys} from './banks.js'

const $=q=>document.querySelector(q),motion=matchMedia('(prefers-reduced-motion: reduce)')
const disc=$('#disc'),canvas=$('#metal'),pads=$('#pads'),meter=$('.meter')
let model,bank=0,frame=0,last=0,until=0,resizeJob=0,play
const timers=[],fingers=new Map()
const input=points.map(([x,y],i)=>{
  const button=document.createElement('button')
  button.style.left=x*100+'%';button.style.top=y*100+'%'
  button.append(document.createElement('span'));pads.append(button)
  button.onclick=e=>{if(e.detail===0)play(i,.92)}
  return button
})
const bars=Array.from({length:23},(_,i)=>{
  const line=document.createElement('i');meter.append(line)
  line.style.height=2+15*(.5+.5*Math.cos(i*1.72))*Math.sin(i/22*Math.PI)+'px'
  return line
})
function tick(t){
  if(!model){frame=0;return}
  model.render(1,t/1000,Math.min(.1,(t-last)/1000),motion.matches)
  last=t
  frame=t<until&&!motion.matches?requestAnimationFrame(tick):0
}
function animate(delay){
  until=performance.now()+delay
  if(!frame)frame=requestAnimationFrame(tick)
}
let step=0
export function light(i,velocity){
  model?.hit(i,velocity);animate(1450)
  clearTimeout(timers[i])
  const pad=input[i]
  pad.classList.remove('lit')
  void pad.offsetWidth
  pad.classList.add('lit')
  timers[i]=setTimeout(()=>pad.classList.remove('lit'),435)
  if(!motion.matches){
    bars.forEach((bar,j)=>{
      const height=(.22+Math.abs(Math.cos(i*j+.7))*.78)*Math.sin(j/22*Math.PI)
      bar.style.height=2+(17+velocity*13)*height+'px'
    })
    clearTimeout(step)
    step=setTimeout(()=>bars.forEach((bar,j)=>bar.style.height=2+14*(.5+.5*Math.cos(j*1.72))*Math.sin(j/22*Math.PI)+'px'),230)
  }else if(model){
    // Leave the canvas at rest. The button fill alone marks the note.
    model.render(1,0,3,true)
  }
}
function drawPollen(){
  const c=$('#pollen'),g=c.getContext('2d')
  if(!g)return
  const w=c.clientWidth,h=c.clientHeight,ratio=Math.min(2,devicePixelRatio,Math.sqrt(4e6/(w*h)))
  c.width=w*ratio;c.height=h*ratio
  g.setTransform(ratio,0,0,ratio,0,0)
  const rect=disc.getBoundingClientRect(),box=c.getBoundingClientRect()
  const d=rect.width,cx=rect.left-box.left+d/2,cy=rect.top-box.top+d/2
  g.translate(cx,cy);g.scale(d,d)
  const gold=getComputedStyle(document.body).getPropertyValue('--light').trim().replace(/ +/g,',')
  const cast=getComputedStyle(document.body).getPropertyValue('--cast').trim()
  let seed=444
  function rnd(){return (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296}
  // Ribbons of individual flecks illuminated at two tangents to the rim.
  g.globalCompositeOperation='lighter'
  for(let layer=0;layer<3;layer++){
    g.fillStyle=g.strokeStyle=layer===1?'rgb('+gold+')':cast
    const path=(x,s)=>.28*Math.cos(4*x-1.1+layer*.49)+.13*Math.sin(7*x+1.6)+.035*Math.sin(18*x+1.7*layer)+s*(.14+.09*Math.sin(x*11+layer))
    for(let i=0;i<80;i++){
      const s=(rnd()-.5)*.8
      g.globalAlpha=rnd()*.035
      g.beginPath();g.lineWidth=.0006
      for(let j=0;j<=198;j++){
        const x=-1.38+j*.012
        g.lineTo(x,path(x,s))
      }
      g.stroke()
    }
    for(let i=0;i<29000;i++){
      const x=rnd()*2.2-1.22,y=path(x,(rnd()+rnd()-1)**3*1.85)
      const r=Math.hypot(x,y)
      if(r<.495)continue
      const k=rnd()**6
      const dist=Math.max(0,1-(r-.48)*1.48)
      g.globalAlpha=(.15+.68*k)*dist**3
      const size=.00069+k*.0023
      g.fillRect(x,y,size,size)
    }
    for(let i=0;i<930;i++){
      const a=rnd()*6.283,r=.511+rnd()**1.95*.345
      g.globalAlpha=(.2+rnd()*.7)*(1-r)*1.4
      g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r,.00053+rnd()**5*.00165,0,Math.PI*2);g.fill()
    }
  }
}
function fit(){
  model?.size();animate(0)
  cancelAnimationFrame(resizeJob)
  resizeJob=requestAnimationFrame(drawPollen)
}
function load(){
  try{
    if(!canvas.getContext('webgl2',{alpha:true,antialias:true}))return
    model=window.createPan(canvas)
    model.studio(true);model.finish(bank);model.render(1,0,.1,true)
    disc.classList.add('rendering')
  }catch{fallback()}
}
function fallback(){
  model=null;canvas.classList.remove('loaded');disc.classList.remove('rendering')
}
function closest(e,move=false){
  const r=disc.getBoundingClientRect(),d=r.width
  const x=(e.clientX-r.left)/d,y=(e.clientY-r.top)/d
  if(Math.hypot(x-.5,y-.5)>.505)return [-1,0]
  let best=-1,dist=2
  points.forEach(([px,py],i)=>{
    const dd=Math.hypot(px-x,py-y)/(i===0?1.32:i>=10?.85:1)
    if(dd<dist){best=i;dist=dd}
  })
  if(move&&dist>.115)return [-1,0]
  const [px,py]=points[best]
  return [best,dynamics(e,best,r.left+px*d,r.top+py*d,d,move)]
}
function end(e){fingers.delete(e.pointerId)}
export function start(action){
  play=action
  disc.oncontextmenu=e=>e.preventDefault()
  disc.onpointerdown=e=>{
    if(e.button!==0)return
    e.preventDefault()
    const [i,v]=closest(e)
    disc.setPointerCapture(e.pointerId)
    fingers.set(e.pointerId,i)
    if(i>=0)play(i,v)
  }
  disc.onpointermove=e=>{
    const [i,v]=closest(e,true)
    if(!fingers.has(e.pointerId)){
      if(e.pointerType==='mouse'&&model&&!motion.matches){model.hover(i);animate(330)}
      return
    }
    if(i>=0&&i!==fingers.get(e.pointerId)){play(i,v);fingers.set(e.pointerId,i)}
  }
  disc.onpointerleave=()=>{model?.hover(-1);animate(320)}
  disc.onpointerup=disc.onpointercancel=disc.onlostpointercapture=end
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()})
  canvas.addEventListener('webglcontextrestored',load)
  const ro=new ResizeObserver(fit);ro.observe(disc);ro.observe(document.body)
  document.fonts.ready.then(fit)
  const upgrade=()=>requestAnimationFrame(()=>{load();fit()})
  if(window.createPan)upgrade()
  else window.addEventListener('pranarta-ready',upgrade,{once:true})
}
export function tune(b,lang){
  if(bank!==b){
    bank=b
    $('#fallback').src=window.files?.['art/pan'+b+'.webp']||'/handpan/art/pan'+b+'.webp'
    document.body.dataset.pan=bank
    model?.finish(b);animate(50)
    if(!motion.matches)disc.animate([{opacity:.63,transform:'scale(.98)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'ease-out'})
    fit()
  }
  input.forEach((btn,i)=>{
    const m=instruments[bank].notes[i],name=pitchName(m,lang,bank,true)
    btn.firstChild.textContent=pitchName(m,lang,bank)
    btn.setAttribute('aria-label',name)
    btn.setAttribute('aria-keyshortcuts',i===0?'Space 0':keys[i])
    btn.title=name+' · '+(lang==='fr'&&i>=10?'AZE'[i-10]:keys[i])
  })
}
