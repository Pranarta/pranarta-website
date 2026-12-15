// Pluie de code. The atlas is painted once; each luminous column is then
// projected from its own depth, with a damped displacement for each character.
const body = document.body
const canvas = document.createElement('canvas')
canvas.id = 'rain3d'
canvas.setAttribute('aria-hidden', 'true')
canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;display:none'
body.prepend(canvas)
const ctx = canvas.getContext('2d')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const chars = Array.from('0123456789ABCDEFKLMNPQSTUVWXYZ$<>+=:*;#[]/アウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワンツリシイカメ')
const unit = 56, row = 16, lines = Math.ceil(chars.length / row)
const pitch = 18
let atlas, halo, streams = [], w = 0, h = 0, ratio = 0
let t = 0, frame = 0, last = 0, enabled = false, inPage = true
let camX = 0, camY = 0
const pointer = { x: 0, y: 0, on: false }
const waves = []

function sprites() {
  atlas = document.createElement('canvas')
  atlas.width = unit * row
  atlas.height = unit * lines * 3
  const p = atlas.getContext('2d')
  p.textAlign = 'center'
  p.textBaseline = 'middle'
  p.shadowColor = '#03f97b'
  ;['#14ed80', '#54ffa3', '#ecfff0'].forEach((color, band) => {
    p.fillStyle = color
    p.shadowBlur = [2, 4, 7][band]
    chars.forEach((g, i) => {
      p.font = g.charCodeAt(0) > 255
        ? '600 37px "Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP",sans-serif'
        : 'bold 43px Menlo,Consolas,monospace'
      p.fillText(g, (i % row + .5) * unit, ((i / row | 0) + band * lines + .53) * unit, unit * .75)
    })
  })
  halo = document.createElement('canvas')
  halo.width = halo.height = 96
  const g = halo.getContext('2d')
  const glow = g.createRadialGradient(48,48,0,48,48,48)
  glow.addColorStop(0, '#9fffc5ef')
  glow.addColorStop(.14, '#33ff91a4')
  glow.addColorStop(.38, '#0bff7145')
  glow.addColorStop(1, '#05ee8400')
  g.fillStyle = glow
  g.fillRect(0,0,96,96)
}

function resize() {
  const width = canvas.clientWidth, height = canvas.clientHeight
  const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2700000 / Math.max(1,width*height)))
  if (!width || !height || (width === w && height === h && dpr === ratio)) return
  const rebuild = w !== width || Math.abs(height - h) > 130
  w = width; h = height; ratio = dpr
  canvas.width = Math.round(w * dpr)
  canvas.height = Math.round(h * dpr)
  ctx.setTransform(dpr,0,0,dpr,0,0)
  ctx.globalCompositeOperation = 'lighter'
  if (!rebuild) return
  streams = []
  let seed = 37521
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  // Distances are relative to the focal length. The three overlapping
  // depth intervals have different spacing, speed, contrast and focus.
  for (const [far, near, spacing, light] of [[3.3,1.76,16,.22],[1.76,1,25,.5],[1,.59,49,.78]]) {
    const gap = spacing * (w < 620 ? .91 : Math.max(1,w / 1920))
    for (let x = -110; x < w + 110; x += gap) {
      const z = near + random() * (far - near)
      const n = Math.floor(13 + random() * 22 + z * 4)
      const symbols = new Float32Array(6 * n)
      for (let i=0; i<n; i++) {
        const a = i * 6
        symbols[a] = random() * 880
        symbols[a+1] = (.47 + .53 * random()) * (1 - i/n) ** 1.55
        symbols[a+2] = i === 0 ? 9 : .2 + random() * 1.1
      }
      const loop = (h + 330) * z + n * pitch
      streams.push({
        x:(x - w/2 + random() * gap * .67) * z, z, n, symbols, loop,
        origin: random() * loop, speed: (3 + random()*5) * pitch,
        brightness: light * (.59 + random() * .41)
      })
    }
  }
  streams.sort((a,b) => b.z - a.z)
}

function paint(dt) {
  ctx.clearRect(0,0,w,h)
  const follow = 1 - Math.exp(-dt * 3.2)
  camX += ((pointer.on ? (pointer.x/w - .5) * 38 : 0) - camX) * follow
  camY += ((pointer.on ? (pointer.y/h - .5) * 21 : 0) - camY) * follow
  const eyeX = camX + 6 * Math.sin(.29*t), eyeY = camY + 3 * Math.cos(.27*t)
  const eyeZ = .043 * Math.sin(t * .23)
  const radius = Math.max(93,Math.min(165,w * .14))
  const approach = 1 - Math.exp(-dt * 19), settle = 1 - Math.exp(-dt * 4)
  while (waves.length && t - waves[0].at > 1.12) waves.shift()
  for (const s of streams) {
    const zoom = 1 / (s.z - eyeZ)
    const x = w * .5 + (s.x - eyeX) * zoom
    if (x < -114 || x > w + 114) continue
    const front = (s.origin + t * s.speed) % s.loop
    const y0 = h * .5 + (front - (h * .5 + 165) * s.z - eyeY) * zoom
    const stride = pitch * zoom, size = stride * 1.075
    const dx = x - pointer.x
    const focus = pointer.on && Math.abs(dx) < radius
    // Keep the text column and controls calmer, but allow a bright trail
    // to show through the clear areas of the arcade.
    const edge = Math.min(1,Math.abs((x/w)-.5) * 2.2)
    const light = s.brightness * (.69 + .31*edge)
    const st = s.symbols
    for (let i=0; i<s.n; i++) {
      const y = y0 - stride * i
      if (y < -100) break
      if (y > h + 100) continue
      const a = i * 6
      let tx = 0, ty = 0, hit = 0
      if (focus) {
        const dy = y - pointer.y
        const d2 = (dx*dx + dy*dy) / (radius*radius)
        if (d2 < 1) {
          hit = (1 - d2) ** 2
          tx = hit * (dx < 0 ? -1 : 1) * (37 + 25 * zoom)
          ty = hit * dy * .48
        }
      }
      for (const ring of waves) {
        const age = t - ring.at
        const rx = x - ring.x, ry = y - ring.y
        const d = Math.sqrt(rx*rx + ry*ry) + .1
        const delta = Math.abs(d - age * (386 + zoom * 92))
        if (delta < 74) {
          const impulse = (1 - delta / 74) ** 2 * (1 - age / 1.12)
          const strength = impulse * 74 * zoom / d
          tx += rx * strength; ty += ry * strength
          hit += impulse * 1.4
        }
      }
      const lag = hit > .03 ? approach : settle
      st[a+3] += (tx - st[a+3]) * lag
      st[a+4] += (ty - st[a+4]) * lag
      st[a+5] += (hit - st[a+5]) * lag
      const energy = st[a+5]
      const opacity = Math.min(1, (i===0 ? light*1.52 : light*st[a+1]) + energy * .58)
      if (opacity < .014) continue
      const qx = x + st[a+3], qy = y + st[a+4]
      const token = Math.floor(st[a] + t * st[a+2])
      const glyph = ((token * 1337 + (st[a]*991|0)) >>> 0) % chars.length
      const band = i === 0 || energy>.81 ? 2 : i < 4 || energy>.33 ? 1 : 0
      if (i===0 || energy>.48) {
        const r = i===0 ? size * 1.7 : size * 1.25
        ctx.globalAlpha = opacity * (i===0 ? .67 : .32)
        ctx.drawImage(halo, qx-r,qy-r,2*r,2*r)
      }
      ctx.globalAlpha = opacity
      ctx.drawImage(atlas, glyph % row * unit, ((glyph/row|0) + band*lines) * unit, unit,unit,
        qx - size*.5, qy - size*.5, size,size)
    }
  }
}

function tick(now) {
  if (!enabled || reduced.matches || body.classList.contains("frozen")) return
  frame = requestAnimationFrame(tick)
  const elapsed = now - last
  if (elapsed < (w < 760 || !pointer.on ? 31 : 15)) return
  last = now
  const dt = Math.min(.055, elapsed / 1000)
  t += dt
  paint(dt)
}

function sync() {
  cancelAnimationFrame(frame)
  enabled = !!ctx && inPage && !document.hidden && body.classList.contains('code-rain') && !body.classList.contains('played')
  canvas.style.display = enabled ? 'block' : 'none'
  if (!enabled) {
    pointer.on = false
    waves.length = 0
    return
  }
  if (!atlas) sprites()
  resize()
  paint(0)
  if (!reduced.matches && !body.classList.contains("frozen")) {
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }
}

function locate(e) {
  if (!enabled || reduced.matches || !e.isPrimary) return
  pointer.on = true
  pointer.x = e.clientX; pointer.y = e.clientY
}
const passive = {passive:true}
window.addEventListener('pointermove',locate,passive)
window.addEventListener('pointerdown', e => {
  if (!enabled || reduced.matches || !e.isPrimary || e.button !== 0) return
  locate(e)
  waves.push({x:pointer.x,y:pointer.y,at:t})
  if (waves.length > 3) waves.shift()
},passive)
window.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')pointer.on=false},passive)
window.addEventListener('pointercancel',()=>pointer.on=false,passive)
document.documentElement.addEventListener('pointerleave',()=>pointer.on=false,passive)
window.addEventListener('blur',()=>pointer.on=false)
window.addEventListener('pagehide',()=>{inPage=false;sync()})
window.addEventListener('pageshow',()=>{inPage=true;sync()})
window.addEventListener('resize',()=>{if(enabled)sync()},passive)
document.addEventListener('visibilitychange',sync)
reduced.addEventListener('change',sync)
new MutationObserver(sync).observe(body,{attributes:true,attributeFilter:['class']})
sync()
