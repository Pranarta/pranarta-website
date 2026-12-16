// Chrono Rush GT. Project the control points of curved panels in 3D.
// X goes across the road, Y towards the nose, Z above the tyre contact patch.
// The chase camera only moves through ±.42 radians. Build the drawing order,
// paths and material anchors once, then reuse them for both car and replay.
export function prototype() {
 const points=[],parts=[],rims=[],cache=new Map()
 const dark='#070d1d',chrome='#e6f8ff',hot='#ff4a08',amber='#ffb016'
 let side=1,visible=0,detail=false
 function point(x,y,z){
   x*=side
   const key=x+','+y+','+z
   let p=cache.get(key)
   if(!p){p={x,y,z,u:0,v:0};points.push(p);cache.set(key,p)}
   return p
 }
 function finish(a,b,...ink){return {a:point(...a),b:point(...b),ink}}
 function surface(ink,width,...ops){
   const path=ops.map(op=>{
     const row=[]
     for(let i=0;i<op.length;i+=3)row.push(point(op[i],op[i+1],op[i+2]))
     return row
   })
   const layer=visible?rims:parts
   layer.push({ink,width,path,visible,detail})
 }
 const panel=(ink,...ops)=>surface(ink,0,...ops)
 const stripe=(ink,width,...ops)=>surface(ink,width,...ops)
 function pair(fn){for(const s of [-1,1]){side=s;fn(s)}side=1}

 // Four low-profile tyres with rounded shoulders and machined split spokes.
 function wheel(y,r,w){
   const inner=47-w,x=47
   const tyre=finish([inner,y,0],[x,y,1],'#080e19','#1d2634','#121928','#050a13')
   panel('#030a1799',[inner-2,y,0],[inner-2,y-10,0,x+1,y-10,0,x+1,y,0],
     [x+1,y+10,0,inner-2,y+10,0,inner-2,y,0])
   panel(tyre,[inner,y,r*2],[x,y,r*2],[x,y-r,r*2,x,y-r,r],[x,y-r,0,x-3,y-6,0],[inner+3,y-6,0],[inner,y-r,0,inner,y-r,r])
   for(let j=1;j<4&&y<0;j++){
     const a=inner+w*j/4
     stripe('#050b16',.85,[a,y-r,r],[a,y-r,2,a,y-5,.3])
   }
   function disc(ink,radius){
     const m=radius*.5523
     panel(ink,[x,y-radius,r],[x,y-radius,r+m,x,y-m,r+radius,x,y,r+radius],
       [x,y+m,r+radius,x,y+radius,r+m,x,y+radius,r],[x,y+radius,r-m,x,y+m,r-radius,x,y,r-radius],
       [x,y-m,r-radius,x,y-radius,r-m,x,y-radius,r])
   }
   visible=side
   disc('#090d16',r)
   detail=true
   const alloy=finish([x,y,r*.2],[x,y,r*1.8],'#36405a','#c3d6e6','#505b74','#f2feff')
   disc(alloy,r*.77);disc('#141c2b',r*.68)
   panel('#ff4a17',[x,y-6,r-4],[x,y-9,r,x,y-6,r+4],[x,y-4,r+3],[x,y-4,r-3])
   const rim=(a,d)=>[x,y+Math.cos(a)*r*d,r+Math.sin(a)*r*d]
   for(let i=0;i<6;i++){
     const a=i*Math.PI/3
     panel(alloy,rim(a,.15),rim(a+.2,.72),rim(a+.48,.72),rim(a+.6,.15))
   }
   disc(amber,2.4);disc(dark,1.4)
   visible=0;detail=false
 }
 pair(()=>{wheel(36,13,13);wheel(-35,14,17)})
 // Undertray and a tapered sill between the wheel arches.
 panel(dark,[-44,57,3],[44,57,3],[44,-47,3],[35,-55,4],[-35,-55,4],[-44,-47,3])
 pair(()=>{
   panel(dark,[47,50,5],[42,22,3],[47,-21,3],[46,-49,7],[44,-40,25],[44,37,23])
   panel(finish([44,0,2],[44,0,26],'#50101a',hot,'#ffb32a','#882013'),
     [45,52,5],[47,50,16,47,45,28,44,36,28],[45,26,28,44,18,18,42,18,7],
     [47,-13,5],[47,-25,17,47,-25,30,44,-36,30],[46,-46,30,46,-50,20,45,-49,9],
     [43,-53,7],[45,-50,14,47,-47,28,46,-34,28],[46,-20,28,46,-21,4,46,-20,4],
     [43,21,4],[45,28,33,45,48,33,45,49,6])
   panel('#0e1828',[43,14,13],[44,-23,25],[46,-13,7])
   stripe(hot,1.5,[43,21,4],[47,-18,4])
 })
 parts.push(...rims)
 // The deck and the rear fascia share the same curved top edge.
 const nose=[0,65,17],hips=[0,-54,27]
 const skin=finish([-46,0,22],[46,0,22],'#ad250d','#ffae14','#fe6708','#ff8d0b','#ffcc39','#ff7312','#e53c0a')
 panel(skin,nose,[36,65,18,47,53,24,46,34,27],[45,13,28,37,7,18,42,-11,21],
   [47,-24,31,49,-43,32,42,-50,25],[34,-55,27,17,-54,27,...hips],
   [-17,-54,27,-34,-55,27,-42,-50,25],[-49,-43,32,-47,-24,31,-42,-11,21],
   [-37,7,18,-45,13,28,-46,34,27],[-47,53,24,-36,65,18,...nose])
 pair(s=>{
   // Sculpted air inlets and sunlit creases over the front arches.
   panel('#74160f',[43,17,25],[36,4,20,32,-19,21,43,-38,30],[31,-19,22,33,13,23,36,36,27])
   panel(dark,[40,13,24],[34,-2,20,33,-11,19,40,-23,26],[31,-14,21,35,15,22,38,31,27])
   panel(finish([29,19,27],[46,15,25],hot,'#ff9b0a','#fff3ad','#e53d09'),
     [26,39,22],[40,68,24,51,43,32,43,16,25],[40,31,29,35,33,28,26,39,22])
   stripe('#fffac2',1.25,[43,49,26],[47,38,29,44,21,27,41,13,23])
   // Mirrors sit clear of the glass.
   stripe(dark,2.4,[26,18,28],[36,17,31])
   panel(dark,[33,16,30],[32,20,37,45,20,35,43,17,32],[41,14,29,33,16,30])
   stripe(s>0?'#ffe9b6':amber,1.4,[34,18,33],[36,20,36,42,18,34])
 })
 // Continuous curved glasshouse. Horizon reflections bend with the roof.
 const glass=finish([0,24,43],[0,-26,24],'#1b3853','#0f203d','#29486d','#071326','#0d1728')
 panel(glass,[0,35,27],[27,35,26,29,17,28,30,-32,23],[0,-40,28,-30,-32,23],
   [-29,17,28,-27,35,26,0,35,27])
 pair(()=>{
   panel(dark,[29,28,26],[26,18,45,21,21,45,16,8,46],[18,-17,40,28,-33,25],
     [31,-13,19,31,10,20,29,28,26])
   panel(finish([23,0,43],[30,0,22],'#94dbf8','#193353','#071326','#3b6080'),
     [29,26,26],[27,21,38,22,11,45,19,8,44],[22,-7,42,28,-23,30],
     [31,-10,24,30,12,23,29,26,26])
   stripe('#7eaecc',.7,[30,16,26],[31,8,24,30,-13,25,28,-23,30])
   stripe('#0a1828',2,[24,-1,39],[30,-7,26])
 })
 const roof=finish([-22,5,45],[22,5,45],'#ae2209','#ff8409','#ffbc24','#ff8408','#ffeb86','#f75909')
 panel(roof,[-22,13,42],[-21,29,44,21,29,44,22,13,42],[20,-6,44],[14,-12,45,-14,-12,45,-20,-6,44])
 stripe('#ffeda4',1.2,[-21,15,42],[-17,29,44,17,29,44,21,15,42])
 panel('#281923',[-7,24,44],[7,24,44],[7,-10,44],[-7,-10,44])
 panel('#fff8e4',[-4,24,44],[4,24,44],[4,-10,44],[-4,-10,44])
 // Rear glass and its reflected sky, cut by asymmetric highlights.
 panel(finish([0,-6,45],[0,-35,26],'#041329','#276080','#16334e','#071529','#0b172b'),
   [-19,-5,44],[-13,-11,45,13,-11,45,19,-5,44],[23,-21,38,25,-35,27],
   [6,-38,27,-6,-38,27,-25,-35,27],[-23,-21,38,-19,-5,44])
 panel('#9ee7ff63',[-18,-6,44],[-16,-9,45,-7,-9,45],[-19,-22,35],[-22,-20,36])
 panel('#c5f8ff7a',[12,-9,45],[17,-8,44,18,-6,44],[6,-17,40],[1,-17,40])
 stripe('#bdf4ff',.85,[-18,-6,44],[-12,-11,45,12,-11,45,18,-6,44])
 for(let i=0;i<4;i++){
   const y=-21-i*4,z=36-i*2.35,w=20+i
   stripe(dark,2.7,[-w,y,z],[0,y-3,z-1,w,y,z])
   stripe('#53728d',.7,[-w,y,z+.9],[0,y-3,z,w,y,z+.9])
 }
 pair(()=>{
   // Flying buttresses blend into the high rear haunches.
   panel(finish([19,-18,38],[42,-24,30],'#fc5509','#ffa518','#fff49a','#ee4707','#9c240c'),
     [20,15,43],[24,4,41,28,-26,34,39,-39,29],[23,-43,27],[24,-25,36,17,-9,46,20,15,43])
   stripe('#ffed96',1.1,[20,9,44],[23,-5,43,25,-30,35,35,-39,29])
   panel(finish([30,-30,26],[47,-33,27],'#db3608','#ff9e14','#ffdd58','#ff7412','#bc230d'),
     [31,-6,22],[47,-10,28,49,-37,37,44,-46,28],[40,-52,25,29,-54,27],[33,-31,30,36,-19,30,31,-6,22])
   stripe('#fffcd1',1.6,[38,-15,28],[42,-25,33,43,-40,32,41,-47,28])
   for(let j=0;j<3;j++){
     const a=-21-j*4
     stripe('#84250b',1.6,[34,a,29],[38,a-2,31])
   }
 })
 // Recessed rear grille, twin exhausts, split diffuser and wraparound lamps.
 const tail=finish([0,-54,27],[0,-56,5],'#ff8b16','#e43207','#9f1f0a','#ff6809','#681112')
 panel(tail,[-42,-50,25],[-34,-55,27,-17,-54,27,...hips],[17,-54,27,34,-55,27,42,-50,25],
   [48,-47,18,45,-50,8,38,-52,7],[28,-56,4,-28,-56,4,-38,-52,7],[-45,-50,8,-48,-47,18,-42,-50,25])
 panel(finish([0,-54,24],[0,-55,10],'#071020','#19293b','#030510'),[-44,-50,23],[-36,-55,25,36,-55,25,44,-50,23],
   [41,-54,13,34,-55,12],[0,-56,9,-34,-55,12],[-41,-54,13,-44,-50,23])
 panel(dark,[-43,-52,6],[-36,-55,7,-24,-56,15,-18,-56,15],[18,-56,15],
   [24,-56,15,36,-55,7,43,-52,6],[38,-53,3],[0,-62,.3,-38,-53,3])
 stripe('#5d7186',.8,[-29,-55,9],[-20,-56,14],[20,-56,14],[29,-55,9])
 for(let i=-3;i<=3;i++){
   const x=i*6
   panel('#293848',[x-1,-57,8],[x+1,-57,8],[x+.6,-58,1],[x-.6,-58,1])
 }
 const metal=finish([0,-56,14],[0,-58,6],'#ecf6ff','#7890a3','#29334a','#b8c5ce')
 const ports=[]
 pair(()=>{
   panel(metal,[7,-56,13],[19,-56,13],[23,-56,7],[8,-58,7])
   panel('#010516',[8,-56,12],[18,-56,12],[21,-56,8],[9,-58,8])
   ports.push(point(14,-57,10))
   stripe('#ff9b27',1.2,[26,-55,9],[39,-53,7,44,-50,11])
   const led=[[4,-55,19],[15,-55,18,32,-54,21,41,-51,21],[37,-53,16,31,-55,16]]
   stripe('#881124',5.8,...led)
   stripe('#ff1532',3.3,...led)
   stripe('#ffbec6',1.25,...led)
   stripe('#ff435a',1,[19,-55,16],[29,-55,17])
   for(let j=0;j<3;j++)stripe('#263446',.85,[5,-55,17-j*1.5],[16,-55,17-j*1.5])
 })
 panel(chrome,[-3,-55,21],[0,-55,21.5],[3,-55,21],[0,-55,17])
 panel(dark,[-1.4,-55,20.5],[1.4,-55,20.5],[0,-55,18.7])
 // Carbon aerofoil with a raised, swept leading edge and alloy end fences.
 pair(()=>{
   panel(dark,[17,-49,26],[16,-42,35],[20,-42,35],[22,-49,26])
   stripe('#7c94a6',1,[20,-49,26],[18,-42,34])
 })
 panel('#030912',[-43,-45,34],[0,-52,33,43,-45,34],[43,-45,31],[0,-52,30,-43,-45,31])
 panel(finish([0,-34,36],[0,-49,33],'#76879b','#26374c','#071225','#243347'),
   [-43,-33,35],[0,-46,34,43,-33,35],[43,-45,34],[0,-52,33,-43,-45,34])
 stripe('#d5e5ee',.85,[-43,-33,35],[0,-46,34,43,-33,35])
 stripe('#ffae22',.85,[-43,-45,32],[0,-52,31,-43,-45,32])
 pair(()=>{
   panel(hot,[41,-33,35],[44,-31,37],[44,-47,37],[41,-47,30])
   stripe('#ffffc3',1.2,[43,-31,37],[43,-47,37])
   for(let j=0;j<3;j++){
     const x=27+j*4
     stripe(j?chrome:amber,2,[x,-37+j,35],[x+3,-45,34])
   }
 })
 const lights=parts.length
 pair(()=>{
   const line=[[4,-55,19],[15,-55,18,32,-54,21,41,-51,21],[37,-53,16,31,-55,16]]
   stripe('#ff19343b',14,...line);stripe('#ff17378e',8,...line);stripe('#ff4c42',4,...line);stripe('#fff5cc',2.4,...line)
 })
 stripe('#ff2929',2,[-8,-55,23],[8,-55,23])
 // A solid silhouette avoids winding holes and doubled opacity
 // when the translucent replay overlaps the driver.
 const ghostStart=parts.length
 panel('#56eaff',[-43,-48,5],[-49,-32,7,-46,-6,9,-45,10,9],
   [-46,35,24,-47,51,28,-19,32,28],[-22,11,45],[-20,29,44,20,29,44,22,11,45],
   [19,32,28],[47,51,28,46,35,24,45,10,9],[46,-6,9,49,-32,7,43,-48,5],
   [27,-61,2,-27,-61,2,-43,-48,5])
 panel('#56eaff',[-46,34,26],[0,71,16,46,34,26],[44,-44,27],[0,-56,26,-44,-44,27])
 panel('#56eaff',[-21,12,43],[0,32,45,21,12,43],[26,-34,28],[-26,-34,28])
 const ghostLines=parts.length
 stripe('#e5ffff',2.4,[-42,-45,34],[0,-52,33,42,-45,34])
 stripe('#096380',2.5,[-26,-35,27],[-19,-5,44],[0,-11,45,19,-5,44],[26,-35,27])
 stripe('#efffff',3,[-38,-51,20],[0,-57,16,38,-51,20])
 const ghostPoints=[...new Set(parts.slice(ghostStart).flatMap(part=>part.path.flat()))]
 let frame=0
 cache.clear()

 return function draw(c,yaw,pitch,size,brake,boost,clock,ghost){
   const co=Math.cos(yaw),si=Math.sin(yaw),up=Math.sin(pitch),tilt=Math.cos(pitch)
   c.save()
   c.scale(size/100,size/100)
   frame++
   for(const p of ghost?ghostPoints:points){
     const depth=p.y*co-p.x*si,k=380/(380+depth*tilt)
     p.u=(p.x*co+p.y*si)*k
     p.v=12-(depth*up+p.z*tilt)*k
   }
   c.lineJoin=c.lineCap='round'
   const end=ghost?parts.length:brake?ghostStart:lights
   if(ghost)c.beginPath()
   for(let i=ghost?ghostStart:0;i<end;i++){
     const part=parts[i]
     if(part.visible&&part.visible*si<.125)continue
     if(size<85&&(part.detail||part.width>0&&part.width<1))continue
     if(!ghost||i>=ghostLines)c.beginPath()
     const path=part.path
     c.moveTo(path[0][0].u,path[0][0].v)
     for(let j=1;j<path.length;j++){
       const row=path[j],a=row[0],b=row[1],d=row[2]
       if(d)c.bezierCurveTo(a.u,a.v,b.u,b.v,d.u,d.v)
       else if(b)c.quadraticCurveTo(a.u,a.v,b.u,b.v)
       else c.lineTo(a.u,a.v)
     }
     if(!part.width)c.closePath()
     if(ghost&&i<ghostLines){
       if(i===ghostLines-1){c.fillStyle='#56eaff';c.fill()}
       continue
     }
     let color=part.ink
     if(color.a){
       const {a,b,ink}=color
       if(color.frame!==frame){
         color.frame=frame
         const g=c.createLinearGradient(a.u,a.v,b.u,b.v)
         for(let j=0;j<ink.length;j++)g.addColorStop(j/(ink.length-1),ink[j])
         color.gradient=g
       }
       color=color.gradient
     }
     if(part.width){c.strokeStyle=color;c.lineWidth=part.width;c.stroke()}
     else{c.fillStyle=color;c.fill()}
   }
   if(boost&&!ghost){
     for(const p of ports){
       const pulse=Math.sin(clock*54+p.x),length=32+6*pulse
       c.save();c.translate(p.u,p.v);c.rotate(yaw*1.25)
       const jet=c.createLinearGradient(0,0,0,length)
       jet.addColorStop(0,'#eaffff');jet.addColorStop(.24,'#25eaff');jet.addColorStop(1,'#365aff00')
       c.fillStyle=jet;c.beginPath();c.moveTo(-7,-2);c.lineTo(7,-2);c.lineTo(0,length);c.fill()
       c.fillStyle='#ffffff';c.beginPath();c.moveTo(-4,-1);c.lineTo(4,-1);c.lineTo(0,13+3*pulse);c.fill()
       c.restore()
     }
   }
   c.restore()
 }
}
