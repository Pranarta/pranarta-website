// The same live stage is resized, never moved or remounted (including the Godot iframe).
const doc = document.documentElement
const nativeOwner = () => document.fullscreenElement || document.webkitFullscreenElement
let current = null

function resize() {
  const view = current
  if (!view) return
  const h = Math.round(window.visualViewport?.height || innerHeight)
  const viewport = window.visualViewport
  // Leave magnification to the browser. Account for the soft keyboard at normal zoom.
  if (!viewport || Math.abs(viewport.scale - 1) < .02) {
    view.area.style.setProperty('--viewport-h', h + 'px')
    view.area.style.setProperty('--viewport-y', Math.round(viewport?.offsetTop || 0) + 'px')
  }
  const height = view.stage.clientHeight
  if (height && height !== view.lastHeight) {
    view.lastHeight = height
    view.stage.style.setProperty('--game-h', height + 'px')
  }
}

function refocus(stage) {
  const frame = stage.querySelector('iframe')
  if (frame) frame.contentWindow.focus()
  else if (!stage.contains(document.activeElement)) stage.focus({preventScroll:true})
}

function changed() {
  if (!current) return
  if (nativeOwner() === doc) current.native = true
  else if (current.native) return closeView()
  resize()
}

function escape(event) {
  if (!current || event.key !== 'Escape' || document.querySelector('dialog[open]')) return
  event.preventDefault()
  event.stopImmediatePropagation()
  closeView()
}

function exitNative() {
  if (nativeOwner() !== doc) return
  const exit = document.exitFullscreen || document.webkitExitFullscreen
  if (exit) Promise.resolve(exit.call(document)).catch(()=>{})
}

export function closeView(navigate=false,keepNative=false) {
  if (!current) return
  const {stage,area,observer,events,scroll} = current
  current = null
  events.abort()
  observer.disconnect()
  doc.classList.remove('in-game')
  stage.classList.remove('is-full')
  stage.style.removeProperty('--game-h')
  area.style.removeProperty('--viewport-h')
  area.style.removeProperty('--viewport-y')
  if (!keepNative) exitNative()
  if (!navigate) {
    window.scrollTo(0,scroll)
    refocus(stage)
    window.dispatchEvent(new Event('resize'))
  }
}

export function toggleView() {
  if (current) return closeView()
  const stage = document.querySelector('.stage')
  if (!stage) return
  const area = stage.parentElement
  const observer = new ResizeObserver(resize)
  const events = new AbortController()
  const {signal} = events
  const view = current = {stage,area,events,observer,native:nativeOwner()===doc,scroll:window.scrollY}
  doc.classList.add('in-game')
  stage.classList.add('is-full')
  stage.scrollTop = 0
  resize()
  observer.observe(stage)
  for (const target of [window,window.visualViewport]) target?.addEventListener('resize',resize,{signal})
  window.visualViewport?.addEventListener('scroll',resize,{signal})
  document.addEventListener('fullscreenchange',changed,{signal})
  document.addEventListener('webkitfullscreenchange',changed,{signal})
  window.addEventListener('keydown',escape,{capture:true,signal})
  const frame = stage.querySelector('iframe')
  if(frame) {
    const bind = () => frame.contentWindow?.addEventListener('keydown',escape,{capture:true,signal})
    bind()
    frame.addEventListener('load',bind,{signal})
  }
  refocus(stage)
  window.dispatchEvent(new Event('resize'))
  // Browsers without element fullscreen still get an edge-to-edge view with an exit.
  const enter = doc.requestFullscreen || doc.webkitRequestFullscreen
  if (!enter || nativeOwner()) return
  try {
    Promise.resolve(enter.call(doc,{navigationUI:'hide'})).then(()=>{
      if (current === view) changed()
      else if (!current) exitNative()
    }).catch(()=>{})
  } catch { /* The full-window layout remains usable. */ }
}
