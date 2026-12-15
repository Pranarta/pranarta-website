// The forward-facing renderer uses an unrolled track. On the overhead map,
// integrate the same bends with schematic turn angles that close the loop.
// Entry, exit and travel distance correspond to the same metre in both views.
const turns=[55.23148406,-114.12445136,-104.90426535,66.41145823,-141.14166828,49.44574044,-170.91829775]
const tau=Math.PI*2
export function route(lap,bends,bend) {
 const x=new Float64Array(lap+1),y=new Float64Array(lap+1)
 let heading=-19*Math.PI/180
 for(let d=0;d<lap;d++){
   const j=bends.findIndex(([a,b])=>d>=a&&d<b)
   let k=0
   if(j>=0){
     const [a,b,v]=bends[j]
     // The 19 m easing at each end removes 19 m of full-strength turn.
     k=turns[j]*Math.PI/180*bend(d+.5)/(v*(b-a-19))
   }
   x[d+1]=x[d]+Math.cos(heading+k*.5)
   y[d+1]=y[d]+Math.sin(heading+k*.5)
   heading+=k
 }
 const left=Math.min(...x),top=Math.min(...y)
 return {x,y,left,top,width:Math.max(...x)-left,height:Math.max(...y)-top}
}

export function circuitMap(canvas,lap,bends,bend,colors) {
 const c=canvas.getContext('2d')
 const track=route(lap,bends,bend)
 const base=document.createElement('canvas'),b=base.getContext('2d')
 const players=colors.map(([color])=>({color,x:0,y:0,u:0,v:0,finished:false}))
 const px=[],py=[]
 let w=0,h=0,unit=1,scale=1,last=-1
 function resize(){
   const rect=canvas.getBoundingClientRect()
   if(!rect.width||!rect.height)return
   w=rect.width;h=rect.height
   scale=Math.min(2,window.devicePixelRatio||1)
   base.width=canvas.width=Math.round(w*scale)
   base.height=canvas.height=Math.round(h*scale)
   c.setTransform(scale,0,0,scale,0,0)
   b.setTransform(scale,0,0,scale,0,0)
   unit=Math.max(.74,Math.min(1.48,w/145))
   const ratio=Math.min((w-35*unit)/track.width,(h-33*unit)/track.height)
   for(let i=0;i<=lap;i++){
     px[i]=w/2+(track.x[i]-track.left-track.width/2)*ratio
     py[i]=h/2+(track.y[i]-track.top-track.height/2)*ratio
   }
   // The road, its border and the chequered line don't need repainting.
   b.lineJoin=b.lineCap='round'
   b.beginPath()
   for(let i=0;i<lap;i+=4)b.lineTo(px[i],py[i])
   b.closePath()
   for(const [color,weight] of [['#061327',9],['#bfd8f4',6.3],['#38577a',3.3]]){
     b.strokeStyle=color;b.lineWidth=weight*unit;b.stroke()
   }
   b.save()
   b.translate(px[0],py[0]);b.rotate(-19*Math.PI/180);b.scale(unit,unit)
   b.fillStyle='#061327';b.fillRect(-4,-9,8,18)
   for(let i=0;i<6;i++)for(let j=0;j<2;j++) {
     b.fillStyle=(i+j)%2?'white':'#101d35'
     b.fillRect(j*3-3,i*2.7-8.1,3,2.7)
   }
   b.restore()
   last=-1
 }
 function locate(p,car,player) {
   const d=car.s%lap,i=Math.floor(d),t=d-i
   p.finished=!!car.time
   const x=px[i],y=py[i],dx=px[i+1]-x,dy=py[i+1]-y
   const tangent=Math.atan2(dy,dx)
   const shift=player?0:car.x*unit*3.6
   p.u=x+t*dx;p.v=y+t*dy
   p.x=p.u-Math.sin(tangent)*shift
   p.y=p.v+Math.cos(tangent)*shift
   p.angle=tangent
 }
 function separate(attacker) {
   // Leave the player's arrow fixed. Spread close rivals just enough to
   // distinguish them, with a short line back to their actual position.
   for(let pass=0;pass<9;pass++){
     for(let i=1;i<6;i++){
       const p=players[i]
       if(p.finished)continue
       for(let j=0;j<i;j++){
         const q=players[j]
         if(q.finished)continue
         // Reserve room for the attacker's red ring even in a tight pack.
         const ring=i===attacker||j===attacker
         const dx=p.x-q.x,dy=p.y-q.y,gap=unit*((j===0?12.4:9.6)+(ring?3:0))
         if(dx*dx+dy*dy>=gap*gap)continue
         const distance=Math.hypot(dx,dy)
         const delta=(gap-distance)*(j===0?1:.5)
         const sx=distance>.001?dx/distance:Math.cos(i)
         const sy=distance>.001?dy/distance:Math.sin(i)
         p.x+=delta*sx;p.y+=delta*sy
         if(j){q.x-=delta*sx;q.y-=delta*sy}
       }
     }
     for(let i=1;i<6;i++){
       const pad=(i===attacker?8:5.5)*unit
       const p=players[i]
       p.x=Math.min(w-pad,Math.max(pad,p.x))
       p.y=Math.min(h-pad,Math.max(pad,p.y))
     }
   }
 }
 function paint(r,force=false) {
   if(!w)resize()
   if(!w||(!force&&last<=r.clock&&r.clock-last<1/24))return
   last=r.clock
   locate(players[0],r,true)
   for(const a of r.cars)locate(players[a.id],a,false)
   separate(r.warning?.source.id)
   c.clearRect(0,0,w,h)
   c.drawImage(base,0,0,w,h)
   c.lineWidth=2.65*unit;c.strokeStyle='#48ebdb';c.lineJoin='round'
   c.beginPath()
   for(let i=0;i<r.s%lap;i+=5)c.lineTo(px[i],py[i])
   c.lineTo(players[0].x,players[0].y);c.stroke()
   for(let i=1;i<6;i++){
     const p=players[i]
     if(p.finished)continue
     c.strokeStyle='#d8f6ffda';c.lineWidth=unit
     c.beginPath();c.moveTo(p.u,p.v);c.lineTo(p.x,p.y);c.stroke()
   }
   for(let i=1;i<6;i++){
     const p=players[i]
     if(p.finished)continue
     const attacking=r.warning?.source.id===i
     if(attacking) {
       c.beginPath();c.arc(p.x,p.y,6.9*unit,0,tau)
       c.lineWidth=2*unit;c.strokeStyle='#ff4b57';c.stroke()
     }
     c.beginPath();c.arc(p.x,p.y,4.2*unit,0,tau)
     c.lineWidth=1.6*unit;c.strokeStyle='#061025';c.fillStyle=p.color
     c.fill();c.stroke()
   }
   const me=players[0]
   c.save()
   c.translate(me.x,me.y);c.rotate(me.angle);c.scale(unit,unit)
   c.beginPath();c.moveTo(8,0);c.lineTo(-5.4,5.4);c.lineTo(-3,0);c.lineTo(-5.4,-5.4);c.closePath()
   c.strokeStyle='#061027';c.lineWidth=4;c.stroke()
   c.fillStyle='#ffce13';c.fill()
   c.strokeStyle='white';c.lineWidth=1.35;c.stroke()
   c.restore()
 }
 return {resize,paint}
}
