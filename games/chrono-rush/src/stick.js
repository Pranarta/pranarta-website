// Thumb control shared by the arcade games. Nothing runs at import time,
// so race simulations can still be imported without a browser.
export const stickStyles=`
.jvp-stick{
  --joy-color:var(--stick-accent,#5cead8);
  width:var(--stick-size,100px);height:var(--stick-size,100px);
  flex:none;box-sizing:border-box;position:relative;isolation:isolate;border-radius:50%;
  color:var(--joy-color);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;
  touch-action:none;cursor:grab;overscroll-behavior:contain;-webkit-tap-highlight-color:transparent;
  background:radial-gradient(circle at 50% 54%,#263d55 12%,#132740 44%,#08152a 62%,#091727 66%,transparent 67%),
    linear-gradient(#8093a7 0%,#394964 21%,#18253b 65%,#586980);
  box-shadow:inset 0 1px 1px #fff6,inset 0 -2px 2px #050e200a,0 3px 0 #040d1f,0 6px 12px #020d233d
}
.jvp-stick *,.jvp-stick:before,.jvp-stick:after{box-sizing:border-box;pointer-events:none}
.jvp-stick:before,.jvp-stick:after{content:"";position:absolute;inset:5.5%;border-radius:50%}
.jvp-stick:before{border:1px solid currentColor;opacity:.38}
.jvp-stick:after{inset:14%;border:1px solid #d5faff26}
.jvp-stick[data-active]{cursor:grabbing}
.jvp-stick[data-active]:before{opacity:1;box-shadow:0 0 8px currentColor,inset 0 0 8px #42eff62b}
.jvp-stick .jvp-ring{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.jvp-stick .jvp-knob{
  position:absolute;display:grid;place-items:center;inset:26%;z-index:1;border-radius:50%;will-change:transform;
  background:radial-gradient(ellipse at 50% 8%,#fcffff88,transparent 58%),linear-gradient(170deg,#fff 5%,var(--joy-color) 45%,var(--joy-color));
  box-shadow:inset 0 2px 1px #fffd,inset 0 -4px 2px #0e173847,inset 0 0 0 2px #faffff66,0 2px 0 2px #0d192ad9,0 5px 8px #040d20af
}
.jvp-stick .jvp-knob:before{content:"";position:absolute;inset:17%;border-radius:50%;background:linear-gradient(180deg,#0d23462e,#ffffff42);box-shadow:inset 0 1px 2px #03142b52,0 1px 1px #ffffff90}
.jvp-stick .jvp-knob:after{content:"";position:absolute;width:37%;height:28%;border-radius:4px;background:linear-gradient(90deg,transparent 5%,#14264258 5% 19%,transparent 19% 43%,#14264258 43% 57%,transparent 57% 81%,#14264258 81% 95%,transparent 95%)}
@media(prefers-reduced-motion:no-preference){.jvp-stick:not([data-active]) .jvp-knob{transition:transform 90ms ease-out}}
`

// A press on a rim works immediately. A small motion at the centre produces
// no steering. Vertical motion never steals steering authority on a race pad.
export function stickVector(x,y,horizontal=false) {
  const magnitude=horizontal?Math.abs(x):Math.hypot(x,y)
  const dead=horizontal?.135:.17
  if(magnitude<=dead)return [0,0]
  const scale=Math.min(1,(magnitude-dead)/(1-dead))/magnitude
  return [x*scale,horizontal?0:y*scale]
}

export function connectStick(element,{axis='xy',directions,label,enabled=()=>true,onMove,secondary=[]}){
  const oneAxis=axis==='x'
  const arrows='M16 45 L11 50 L16 55 M84 45 L89 50 L84 55'+
    (oneAxis?'':' M45 84 L50 89 L55 84'+(directions==='three'?'':' M45 16 L50 11 L55 16'))
  element.classList.add('jvp-stick')
  element.setAttribute('role','group')
  element.setAttribute('aria-label',label)
  element.innerHTML=`<svg class="jvp-ring" aria-hidden="true" viewBox="0 0 100 100"><path d="${arrows}"/></svg><span class="jvp-knob" aria-hidden="true"></span>`
  const knob=element.lastElementChild
  const abort=new AbortController()
  const listen=(el,name,fn)=>el.addEventListener(name,fn,{signal:abort.signal})
  // Standard buttons get no synthesized click for a second touch. Trigger
  // their existing click action once, without affecting primary taps or keys.
  for(const button of secondary)listen(button,'pointerdown',e=>{
    if(e.pointerType==='touch'&&!e.isPrimary&&enabled()){
      e.preventDefault();button.click()
    }
  })
  let id=null,cx=0,cy=0,span=1,travel=0,previousX=0,previousY=0
  function reset(){
    if(id===null)return
    const old=id
    id=null
    if(element.hasPointerCapture(old))element.releasePointerCapture(old)
    element.removeAttribute('data-active')
    knob.style.transform=''
    previousX=previousY=0
    onMove(0,0)
  }
  function move(e){
    if(e.pointerId!==id)return
    if(!enabled()){reset();return}
    const [x,y]=stickVector((e.clientX-cx)/span,(e.clientY-cy)/span,oneAxis)
    if(x===previousX&&y===previousY)return
    previousX=x;previousY=y
    knob.style.transform=`translate3d(${x*travel}px,${y*travel}px,0)`
    onMove(x,y)
  }
  listen(element,'pointerdown',e=>{
    if(e.button!==0||id!==null||!enabled())return
    const r=element.getBoundingClientRect()
    const size=Math.min(r.width,r.height)
    if(!size)return
    e.preventDefault()
    element.setPointerCapture(e.pointerId)
    id=e.pointerId
    cx=r.left+r.width*.5;cy=r.top+r.height*.5
    span=size*.34;travel=size*.26
    element.setAttribute('data-active','')
    move(e)
  })
  listen(element,'pointermove',move)
  for(const name of ['pointerup','pointercancel','lostpointercapture'])
    listen(element,name,e=>{if(e.pointerId===id)reset()})
  listen(element,'contextmenu',e=>e.preventDefault())
  for(const name of ['blur','pagehide','orientationchange','resize'])listen(window,name,reset)
  listen(document,'visibilitychange',reset)
  listen(document,'fullscreenchange',reset)
  return {reset,destroy(){abort.abort();reset()}}
}
