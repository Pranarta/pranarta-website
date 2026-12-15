// Orthographic racing prototype. Geometry is expressed in axle coordinates:
// X across the track, Y towards the nose, Z above the road. Only the camera,
// wheel angle and lighting change. One set of points serves car and replay.
export function prototype() {
 const points=[], faces=[]
 const vertex=(x,y,z)=>{const v={x,y,z,u:0,v:0};points.push(v);return v}
 const panel=(ink,...verts)=>faces.push({ink,verts})
 function quad(ink,...v){panel(ink,...v.map(p=>vertex(...p)))}
 const carbon='#101b2c',shadow='#070d18',white='#fffcf0',gold='#ffc029',orange='#fa560f'
 function box(x,y,z,w,l,h,top,face=carbon,side='#364762') {
   const row=(dy,dz)=>[-1,1].map(s=>vertex(x+s*w/2,y+dy*l/2,z+dz*h))
   const a=row(-1,0),b=row(1,0),d=row(-1,1),e=row(1,1)
   for(let j=0;j<2;j++)panel(side,a[j],b[j],e[j],d[j])
   panel(face,a[0],a[1],d[1],d[0])
   panel(top,d[0],d[1],e[1],e[0])
 }
 // Varying cross-section lofts avoid flat, top-down body panels.
 function shell(rows,inks){
   let last
   for(const [y,w,z,h,b] of rows){
     const current=[[-w,b],[-w,h],[-w*.67,z],[-w*.12,z+.35],[w*.12,z+.35],[w*.67,z],[w,h],[w,b]].map(([x,a])=>vertex(x,y,a))
     if(last)for(let i=0;i<7;i++)panel(inks[i],last[i],last[i+1],current[i+1],current[i])
     last=current
   }
   panel(carbon,...last)
 }
 const rubber=['#151b26','#253142','#384660','#485168','#2a3545','#192232','#151a23','#101521','#101521','#090d15']
 function wheel(x,y,w,r){
   const ring=[]
   for(let j=0;j<=10;j++){
     const a=j*Math.PI/10
     const edge=[-1,1].map(s=>vertex(x+s*w*.5,y+r*Math.cos(a),r+r*Math.sin(a)))
     if(j)panel(rubber[j-1],...ring[j-1],edge[1],edge[0])
     ring.push(edge)
   }
   for(let i=0;i<2;i++){
     panel('#0c111b',...ring.map(row=>row[i]))
     faces[faces.length-1].side=i?1:-1
   }
   for(const s of [-1,1]){
     const u=x+s*(w*.5-2)
     for(let i=3;i<9;i++){
       const a=ring[i][0],b=ring[i+1][0]
       quad(i===3?'#ffc63d':'#111923',[u,a.y,a.z],[u+1,a.y,a.z],[u+1,b.y,b.z],[u,b.y,b.z])
     }
   }
 }
 for(const s of [-1,1]){
   box(19*s,49,6,47,5,4,'#74879a')
   box(19*s,33,7,44,4,3,'#74879a')
   wheel(37*s,46,16,13)
   box(29*s,65,3,33,13,3,white)
   box(45*s,65,3,3,17,8,gold,orange)
 }
 const paint=['#77230f','#f06413','#ffbd27',white,'#ff9420','#c5350b','#522012']
 shell([[79,6,10,8,4],[32,11,18,14,7],[13,17,21,15,4],[-28,17,20,14,4]],paint)
 shell([[20,22,12,10,4],[9,32,14,9,3],[-13,31,16,10,3],[-34,21,14,9,3]],['#401a1b','#ff681a',white,carbon,white,'#f14610','#481918'])
 shell([[23,9,20,17,13],[15,11,26,23,13],[3,12,33,28,15],[-11,11,32,26,15],[-25,8,22,18,12]],['#162133','#3b6386','#90d9f9','#cfedfc','#254e71','#071827','#061322'])
 shell([[-10,7,34,32,17],[-17,10,36,31,17],[-30,10,30,26,12],[-57,14,19,15,9]],paint)
 box(0,-44,1,51,33,3,'#324463',shadow)
 for(const s of [-1,1]){
   box(23*s,-29,7,20,5,4,'#70859d')
   wheel(38*s,-39,21,16)
   box(17*s,-49,5,5,12,23,'#8195ae',carbon)
   box(20*s,-59,6,10,3,4,'#ff7b32','#e22814')
   box(18*s,-61,7,6,1,1.3,'#fff','#ffefae')
   for(let i=1;i<=3;i++)box(4*i*s,-58,0,1.3,14,6,'#647486','#344254')
 }
 box(0,-58,5,28,7,10,'#445069',shadow)
 box(0,-62,9,7,1,3,'#ff7635','#fb2517')
 box(0,-51,28,90,17,4,orange,'#8a2413')
 box(0,-56,31,90,8,3,white,white)
 for(const s of [-1,1]){
   box(s*44,-51,25,3,24,13,gold,orange)
   for(let i=0;i<3;i++)quad(carbon,[s*(25+5*i),-60,34],[s*(28+5*i),-60,34],[s*(31+5*i),-52,34],[s*(28+5*i),-52,34])
 }
 return function draw(c,yaw,pitch,size,brake,boost,clock,ghost){
   const co=Math.cos(yaw),si=Math.sin(yaw),up=Math.sin(pitch),tilt=Math.cos(pitch)
   c.save()
   c.scale(size/100,size/100)
   for(const p of points){
     const depth=p.y*co-p.x*si,k=380/(380+depth*tilt)
     p.u=(p.x*co+p.y*si)*k
     p.v=12-(depth*up+p.z*tilt)*k
   }
   c.lineWidth=.55;c.lineJoin='round'
   if(ghost){
     c.fillStyle='#3bdcff'
     c.beginPath()
     for(const face of faces){
       const v=face.verts
       c.moveTo(v[0].u,v[0].v)
       for(let j=1;j<v.length;j++)c.lineTo(v[j].u,v[j].v)
       c.closePath()
     }
     c.fill();c.restore();return
   }
   for(const face of faces){
     if(face.side && face.side*si<=0)continue
     const verts=face.verts
     c.beginPath()
     for(let i=0;i<verts.length;i++){const p=verts[i];if(i)c.lineTo(p.u,p.v);else c.moveTo(p.u,p.v)}
     c.closePath()
     c.strokeStyle=c.fillStyle=face.ink;c.fill();c.stroke()
   }
   if(!ghost){
     // Light strips, tail lamps and jets anchored to the rear diffuser.
     for(const side of [-1,1]){
       const u=(side*17*co-61*si)*1.16
       const v=12+((61*co+side*17*si)*up-8*tilt)*1.16
       if(boost){
         const length=24+5*Math.sin(clock*54+side)
         c.fillStyle='#23cfffce'
         c.beginPath();c.moveTo(u-5,v);c.lineTo(u+5,v);c.lineTo(u-si*length,v+length);c.fill()
         c.fillStyle='#e7ffff';c.beginPath();c.moveTo(u-3,v);c.lineTo(u+3,v);c.lineTo(u-si*9,v+12);c.fill()
       }
       if(brake||boost){
         c.fillStyle=brake?'#ff3e1a60':'#39eaff77'
         c.beginPath();c.ellipse(u,v,13,6,0,0,2*Math.PI);c.fill()
         c.fillStyle=brake?'#ff3510':'#baffff';c.fillRect(u-6,v-1.6,12,3.2)
       }
     }
   }
   c.restore()
 }
}
