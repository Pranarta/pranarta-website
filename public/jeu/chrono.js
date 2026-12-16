function Zd(){let n=[],e=[],t=[],i=new Map,s="#070d1d",r="#e6f8ff",a="#ff4a08",o="#ffb016",c=1,l=0,d=!1;function h(U,A,z){U*=c;let L=U+","+A+","+z,D=i.get(L);return D||(D={x:U,y:A,z,u:0,v:0},n.push(D),i.set(L,D)),D}function u(U,A,...z){return{a:h(...U),b:h(...A),ink:z}}function f(U,A,...z){let L=z.map(H=>{let X=[];for(let te=0;te<H.length;te+=3)X.push(h(H[te],H[te+1],H[te+2]));return X});(l?t:e).push({ink:U,width:A,path:L,visible:l,detail:d})}let m=(U,...A)=>f(U,0,...A),x=(U,A,...z)=>f(U,A,...z);function g(U){for(let A of[-1,1])c=A,U(A);c=1}function p(U,A,z){let L=47-z,D=47,H=u([L,U,0],[D,U,1],"#080e19","#1d2634","#121928","#050a13");m("#030a1799",[L-2,U,0],[L-2,U-10,0,D+1,U-10,0,D+1,U,0],[D+1,U+10,0,L-2,U+10,0,L-2,U,0]),m(H,[L,U,A*2],[D,U,A*2],[D,U-A,A*2,D,U-A,A],[D,U-A,0,D-3,U-6,0],[L+3,U-6,0],[L,U-A,0,L,U-A,A]);for(let be=1;be<4&&U<0;be++){let se=L+z*be/4;x("#050b16",.85,[se,U-A,A],[se,U-A,2,se,U-5,.3])}function X(be,se){let j=se*.5523;m(be,[D,U-se,A],[D,U-se,A+j,D,U-j,A+se,D,U,A+se],[D,U+j,A+se,D,U+se,A+j,D,U+se,A],[D,U+se,A-j,D,U+j,A-se,D,U,A-se],[D,U-j,A-se,D,U-se,A-j,D,U-se,A])}l=c,X("#090d16",A),d=!0;let te=u([D,U,A*.2],[D,U,A*1.8],"#36405a","#c3d6e6","#505b74","#f2feff");X(te,A*.77),X("#141c2b",A*.68),m("#ff4a17",[D,U-6,A-4],[D,U-9,A,D,U-6,A+4],[D,U-4,A+3],[D,U-4,A-3]);let de=(be,se)=>[D,U+Math.cos(be)*A*se,A+Math.sin(be)*A*se];for(let be=0;be<6;be++){let se=be*Math.PI/3;m(te,de(se,.15),de(se+.2,.72),de(se+.48,.72),de(se+.6,.15))}X(o,2.4),X(s,1.4),l=0,d=!1}g(()=>{p(36,13,13),p(-35,14,17)}),m(s,[-44,57,3],[44,57,3],[44,-47,3],[35,-55,4],[-35,-55,4],[-44,-47,3]),g(()=>{m(s,[47,50,5],[42,22,3],[47,-21,3],[46,-49,7],[44,-40,25],[44,37,23]),m(u([44,0,2],[44,0,26],"#50101a",a,"#ffb32a","#882013"),[45,52,5],[47,50,16,47,45,28,44,36,28],[45,26,28,44,18,18,42,18,7],[47,-13,5],[47,-25,17,47,-25,30,44,-36,30],[46,-46,30,46,-50,20,45,-49,9],[43,-53,7],[45,-50,14,47,-47,28,46,-34,28],[46,-20,28,46,-21,4,46,-20,4],[43,21,4],[45,28,33,45,48,33,45,49,6]),m("#0e1828",[43,14,13],[44,-23,25],[46,-13,7]),x(a,1.5,[43,21,4],[47,-18,4])}),e.push(...t);let v=[0,65,17],y=[0,-54,27],b=u([-46,0,22],[46,0,22],"#ad250d","#ffae14","#fe6708","#ff8d0b","#ffcc39","#ff7312","#e53c0a");m(b,v,[36,65,18,47,53,24,46,34,27],[45,13,28,37,7,18,42,-11,21],[47,-24,31,49,-43,32,42,-50,25],[34,-55,27,17,-54,27,...y],[-17,-54,27,-34,-55,27,-42,-50,25],[-49,-43,32,-47,-24,31,-42,-11,21],[-37,7,18,-45,13,28,-46,34,27],[-47,53,24,-36,65,18,...v]),g(U=>{m("#74160f",[43,17,25],[36,4,20,32,-19,21,43,-38,30],[31,-19,22,33,13,23,36,36,27]),m(s,[40,13,24],[34,-2,20,33,-11,19,40,-23,26],[31,-14,21,35,15,22,38,31,27]),m(u([29,19,27],[46,15,25],a,"#ff9b0a","#fff3ad","#e53d09"),[26,39,22],[40,68,24,51,43,32,43,16,25],[40,31,29,35,33,28,26,39,22]),x("#fffac2",1.25,[43,49,26],[47,38,29,44,21,27,41,13,23]),x(s,2.4,[26,18,28],[36,17,31]),m(s,[33,16,30],[32,20,37,45,20,35,43,17,32],[41,14,29,33,16,30]),x(U>0?"#ffe9b6":o,1.4,[34,18,33],[36,20,36,42,18,34])});let _=u([0,24,43],[0,-26,24],"#1b3853","#0f203d","#29486d","#071326","#0d1728");m(_,[0,35,27],[27,35,26,29,17,28,30,-32,23],[0,-40,28,-30,-32,23],[-29,17,28,-27,35,26,0,35,27]),g(()=>{m(s,[29,28,26],[26,18,45,21,21,45,16,8,46],[18,-17,40,28,-33,25],[31,-13,19,31,10,20,29,28,26]),m(u([23,0,43],[30,0,22],"#94dbf8","#193353","#071326","#3b6080"),[29,26,26],[27,21,38,22,11,45,19,8,44],[22,-7,42,28,-23,30],[31,-10,24,30,12,23,29,26,26]),x("#7eaecc",.7,[30,16,26],[31,8,24,30,-13,25,28,-23,30]),x("#0a1828",2,[24,-1,39],[30,-7,26])});let w=u([-22,5,45],[22,5,45],"#ae2209","#ff8409","#ffbc24","#ff8408","#ffeb86","#f75909");m(w,[-22,13,42],[-21,29,44,21,29,44,22,13,42],[20,-6,44],[14,-12,45,-14,-12,45,-20,-6,44]),x("#ffeda4",1.2,[-21,15,42],[-17,29,44,17,29,44,21,15,42]),m("#281923",[-7,24,44],[7,24,44],[7,-10,44],[-7,-10,44]),m("#fff8e4",[-4,24,44],[4,24,44],[4,-10,44],[-4,-10,44]),m(u([0,-6,45],[0,-35,26],"#041329","#276080","#16334e","#071529","#0b172b"),[-19,-5,44],[-13,-11,45,13,-11,45,19,-5,44],[23,-21,38,25,-35,27],[6,-38,27,-6,-38,27,-25,-35,27],[-23,-21,38,-19,-5,44]),m("#9ee7ff63",[-18,-6,44],[-16,-9,45,-7,-9,45],[-19,-22,35],[-22,-20,36]),m("#c5f8ff7a",[12,-9,45],[17,-8,44,18,-6,44],[6,-17,40],[1,-17,40]),x("#bdf4ff",.85,[-18,-6,44],[-12,-11,45,12,-11,45,18,-6,44]);for(let U=0;U<4;U++){let A=-21-U*4,z=36-U*2.35,L=20+U;x(s,2.7,[-L,A,z],[0,A-3,z-1,L,A,z]),x("#53728d",.7,[-L,A,z+.9],[0,A-3,z,L,A,z+.9])}g(()=>{m(u([19,-18,38],[42,-24,30],"#fc5509","#ffa518","#fff49a","#ee4707","#9c240c"),[20,15,43],[24,4,41,28,-26,34,39,-39,29],[23,-43,27],[24,-25,36,17,-9,46,20,15,43]),x("#ffed96",1.1,[20,9,44],[23,-5,43,25,-30,35,35,-39,29]),m(u([30,-30,26],[47,-33,27],"#db3608","#ff9e14","#ffdd58","#ff7412","#bc230d"),[31,-6,22],[47,-10,28,49,-37,37,44,-46,28],[40,-52,25,29,-54,27],[33,-31,30,36,-19,30,31,-6,22]),x("#fffcd1",1.6,[38,-15,28],[42,-25,33,43,-40,32,41,-47,28]);for(let U=0;U<3;U++){let A=-21-U*4;x("#84250b",1.6,[34,A,29],[38,A-2,31])}});let C=u([0,-54,27],[0,-56,5],"#ff8b16","#e43207","#9f1f0a","#ff6809","#681112");m(C,[-42,-50,25],[-34,-55,27,-17,-54,27,...y],[17,-54,27,34,-55,27,42,-50,25],[48,-47,18,45,-50,8,38,-52,7],[28,-56,4,-28,-56,4,-38,-52,7],[-45,-50,8,-48,-47,18,-42,-50,25]),m(u([0,-54,24],[0,-55,10],"#071020","#19293b","#030510"),[-44,-50,23],[-36,-55,25,36,-55,25,44,-50,23],[41,-54,13,34,-55,12],[0,-56,9,-34,-55,12],[-41,-54,13,-44,-50,23]),m(s,[-43,-52,6],[-36,-55,7,-24,-56,15,-18,-56,15],[18,-56,15],[24,-56,15,36,-55,7,43,-52,6],[38,-53,3],[0,-62,.3,-38,-53,3]),x("#5d7186",.8,[-29,-55,9],[-20,-56,14],[20,-56,14],[29,-55,9]);for(let U=-3;U<=3;U++){let A=U*6;m("#293848",[A-1,-57,8],[A+1,-57,8],[A+.6,-58,1],[A-.6,-58,1])}let T=u([0,-56,14],[0,-58,6],"#ecf6ff","#7890a3","#29334a","#b8c5ce"),S=[];g(()=>{m(T,[7,-56,13],[19,-56,13],[23,-56,7],[8,-58,7]),m("#010516",[8,-56,12],[18,-56,12],[21,-56,8],[9,-58,8]),S.push(h(14,-57,10)),x("#ff9b27",1.2,[26,-55,9],[39,-53,7,44,-50,11]);let U=[[4,-55,19],[15,-55,18,32,-54,21,41,-51,21],[37,-53,16,31,-55,16]];x("#881124",5.8,...U),x("#ff1532",3.3,...U),x("#ffbec6",1.25,...U),x("#ff435a",1,[19,-55,16],[29,-55,17]);for(let A=0;A<3;A++)x("#263446",.85,[5,-55,17-A*1.5],[16,-55,17-A*1.5])}),m(r,[-3,-55,21],[0,-55,21.5],[3,-55,21],[0,-55,17]),m(s,[-1.4,-55,20.5],[1.4,-55,20.5],[0,-55,18.7]),g(()=>{m(s,[17,-49,26],[16,-42,35],[20,-42,35],[22,-49,26]),x("#7c94a6",1,[20,-49,26],[18,-42,34])}),m("#030912",[-43,-45,34],[0,-52,33,43,-45,34],[43,-45,31],[0,-52,30,-43,-45,31]),m(u([0,-34,36],[0,-49,33],"#76879b","#26374c","#071225","#243347"),[-43,-33,35],[0,-46,34,43,-33,35],[43,-45,34],[0,-52,33,-43,-45,34]),x("#d5e5ee",.85,[-43,-33,35],[0,-46,34,43,-33,35]),x("#ffae22",.85,[-43,-45,32],[0,-52,31,-43,-45,32]),g(()=>{m(a,[41,-33,35],[44,-31,37],[44,-47,37],[41,-47,30]),x("#ffffc3",1.2,[43,-31,37],[43,-47,37]);for(let U=0;U<3;U++){let A=27+U*4;x(U?r:o,2,[A,-37+U,35],[A+3,-45,34])}});let M=e.length;g(()=>{let U=[[4,-55,19],[15,-55,18,32,-54,21,41,-51,21],[37,-53,16,31,-55,16]];x("#ff19343b",14,...U),x("#ff17378e",8,...U),x("#ff4c42",4,...U),x("#fff5cc",2.4,...U)}),x("#ff2929",2,[-8,-55,23],[8,-55,23]);let k=e.length;m("#56eaff",[-43,-48,5],[-49,-32,7,-46,-6,9,-45,10,9],[-46,35,24,-47,51,28,-19,32,28],[-22,11,45],[-20,29,44,20,29,44,22,11,45],[19,32,28],[47,51,28,46,35,24,45,10,9],[46,-6,9,49,-32,7,43,-48,5],[27,-61,2,-27,-61,2,-43,-48,5]),m("#56eaff",[-46,34,26],[0,71,16,46,34,26],[44,-44,27],[0,-56,26,-44,-44,27]),m("#56eaff",[-21,12,43],[0,32,45,21,12,43],[26,-34,28],[-26,-34,28]);let B=e.length;x("#e5ffff",2.4,[-42,-45,34],[0,-52,33,42,-45,34]),x("#096380",2.5,[-26,-35,27],[-19,-5,44],[0,-11,45,19,-5,44],[26,-35,27]),x("#efffff",3,[-38,-51,20],[0,-57,16,38,-51,20]);let I=[...new Set(e.slice(k).flatMap(U=>U.path.flat()))],O=0;return i.clear(),function(A,z,L,D,H,X,te,de){let be=Math.cos(z),se=Math.sin(z),j=Math.sin(L),ie=Math.cos(L);A.save(),A.scale(D/100,D/100),O++;for(let ge of de?I:n){let ae=ge.y*be-ge.x*se,Ee=380/(380+ae*ie);ge.u=(ge.x*be+ge.y*se)*Ee,ge.v=12-(ae*j+ge.z*ie)*Ee}A.lineJoin=A.lineCap="round";let le=de?e.length:H?k:M;de&&A.beginPath();for(let ge=de?k:0;ge<le;ge++){let ae=e[ge];if(ae.visible&&ae.visible*se<.125||D<85&&(ae.detail||ae.width>0&&ae.width<1))continue;(!de||ge>=B)&&A.beginPath();let Ee=ae.path;A.moveTo(Ee[0][0].u,Ee[0][0].v);for(let N=1;N<Ee.length;N++){let Ke=Ee[N],De=Ke[0],Re=Ke[1],Me=Ke[2];Me?A.bezierCurveTo(De.u,De.v,Re.u,Re.v,Me.u,Me.v):Re?A.quadraticCurveTo(De.u,De.v,Re.u,Re.v):A.lineTo(De.u,De.v)}if(ae.width||A.closePath(),de&&ge<B){ge===B-1&&(A.fillStyle="#56eaff",A.fill());continue}let We=ae.ink;if(We.a){let{a:N,b:Ke,ink:De}=We;if(We.frame!==O){We.frame=O;let Re=A.createLinearGradient(N.u,N.v,Ke.u,Ke.v);for(let Me=0;Me<De.length;Me++)Re.addColorStop(Me/(De.length-1),De[Me]);We.gradient=Re}We=We.gradient}ae.width?(A.strokeStyle=We,A.lineWidth=ae.width,A.stroke()):(A.fillStyle=We,A.fill())}if(X&&!de)for(let ge of S){let ae=Math.sin(te*54+ge.x),Ee=32+6*ae;A.save(),A.translate(ge.u,ge.v),A.rotate(z*1.25);let We=A.createLinearGradient(0,0,0,Ee);We.addColorStop(0,"#eaffff"),We.addColorStop(.24,"#25eaff"),We.addColorStop(1,"#365aff00"),A.fillStyle=We,A.beginPath(),A.moveTo(-7,-2),A.lineTo(7,-2),A.lineTo(0,Ee),A.fill(),A.fillStyle="#ffffff",A.beginPath(),A.moveTo(-4,-1),A.lineTo(4,-1),A.lineTo(0,13+3*ae),A.fill(),A.restore()}A.restore()}}var Ja=`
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
`;function p0(n,e,t=!1){let i=t?Math.abs(n):Math.hypot(n,e),s=t?.135:.17;if(i<=s)return[0,0];let r=Math.min(1,(i-s)/(1-s))/i;return[n*r,t?0:e*r]}function $a(n,{axis:e="xy",directions:t,label:i,enabled:s=()=>!0,onMove:r,secondary:a=[]}){let o=e==="x",c="M16 45 L11 50 L16 55 M84 45 L89 50 L84 55"+(o?"":" M45 84 L50 89 L55 84"+(t==="three"?"":" M45 16 L50 11 L55 16"));n.classList.add("jvp-stick"),n.setAttribute("role","group"),n.setAttribute("aria-label",i),n.innerHTML=`<svg class="jvp-ring" aria-hidden="true" viewBox="0 0 100 100"><path d="${c}"/></svg><span class="jvp-knob" aria-hidden="true"></span>`;let l=n.lastElementChild,d=new AbortController,h=(_,w,C)=>_.addEventListener(w,C,{signal:d.signal});for(let _ of a)h(_,"pointerdown",w=>{w.pointerType==="touch"&&!w.isPrimary&&s()&&(w.preventDefault(),_.click())});let u=null,f=0,m=0,x=1,g=0,p=0,v=0;function y(){if(u===null)return;let _=u;u=null,n.hasPointerCapture(_)&&n.releasePointerCapture(_),n.removeAttribute("data-active"),l.style.transform="",p=v=0,r(0,0)}function b(_){if(_.pointerId!==u)return;if(!s()){y();return}let[w,C]=p0((_.clientX-f)/x,(_.clientY-m)/x,o);w===p&&C===v||(p=w,v=C,l.style.transform=`translate3d(${w*g}px,${C*g}px,0)`,r(w,C))}h(n,"pointerdown",_=>{if(_.button!==0||u!==null||!s())return;let w=n.getBoundingClientRect(),C=Math.min(w.width,w.height);C&&(_.preventDefault(),n.setPointerCapture(_.pointerId),u=_.pointerId,f=w.left+w.width*.5,m=w.top+w.height*.5,x=C*.34,g=C*.26,n.setAttribute("data-active",""),b(_))}),h(n,"pointermove",b);for(let _ of["pointerup","pointercancel","lostpointercapture"])h(n,_,w=>{w.pointerId===u&&y()});h(n,"contextmenu",_=>_.preventDefault());for(let _ of["blur","pagehide","orientationchange","resize"])h(window,_,y);return h(document,"visibilitychange",y),h(document,"fullscreenchange",y),{reset:y,destroy(){d.abort(),y()}}}var{sin:ts,cos:Pl,abs:ri,min:Dn,max:dn,exp:m0,round:Kn,floor:Xn,PI:nu}=Math,Ya=nu*2,nn=1/120,g0=12,iu=6,su=3600,jn=(n,e,t)=>Dn(t,dn(e,n)),ns=(n,e,t)=>n+(e-n)*t;function ki(n,e,t){let i=[],s=[],r=[],a=[],o=0;for(let[c,l=0,d,h,u]of t){i.push([c,l]),u&&s.push(o);let f=o+Kn(c*.44);h&&r.push([f,h]),d!=null&&a.push([h?f-44:o+Kn(c*.55),d]),o+=c}return{name:n,medals:e,road:i,checks:s,jumps:r,pads:a}}var Pi=[{name:["Aube alpine","Alpine dawn"],medals:[22,27,37],road:[[122],[123,68],[226],[135,-72],[128,-58],[198],[121,54],[167]],checks:[242,714,1044],jumps:[[356,32],[822,36]],pads:[[62,0],[298,4],[508,-5],[768,-4],[985,4],[1110,-4]]},{name:["Ligne de crête","Ridgeline"],medals:[29,34,47],road:[[92],[108,-68],[104,60],[191],[132,85],[117,-88],[208],[135,-87],[103,66],[210],[110,56],[88]],checks:[307,742,1190],jumps:[[405,39],[858,41],[1298,43]],pads:[[52,-5],[250,4],[365,-5],[557,5],[818,4],[993,-6],[1140,5],[1253,-5],[1462,6]]},{name:["Zénith","Zenith"],medals:[37,44,56],road:[[106],[146,99],[117,-88],[209],[142,-105],[113,76],[203],[146,100],[147,-93],[185],[144,-98],[214],[119,84],[100]],checks:[373,834,1336,1663],jumps:[[480,46],[944,45],[1433,46],[1770,49]],pads:[[65,6],[181,4],[313,-5],[442,5],[657,-6],[783,6],[900,-6],[1119,5],[1260,-6],[1392,6],[1581,-6],[1726,6],[1961,-5]]},ki(["Mirage","Mirage"],[22,27,37],[[254,0,0,32],[130,-51,-4],[124,0,0],[174,94,4,0,!0],[206,0,2,38],[112,45],[116,-46,-4,0,!0],[112,0,0]]),ki(["Les Méandres","River bends"],[30,36,47],[[116,0,4],[150,92,5],[120,-64],[123,72,5],[213,0,-4,41,!0],[173,-107,-5],[115,62,4],[106,-51],[224,0,3,44,!0],[138,89,6],[132,-66,-5],[154,0,-3,0,!0]]),ki(["Mesa rouge","Red Mesa"],[37,44,55],[[128,0,-5],[207,-138,-6],[110,56,4],[222,0,6,46,!0],[134,85],[130,-84,-6],[181,125,6],[230,0,-5,50,!0],[168,-111,-6],[126,-75],[200,0,5,45,!0],[116,71,5],[158,0,-6]]),ki(["Baie électrique","Electric bay"],[25,30,39],[[130,0,-2],[172,-75,-4],[135,-55],[272,0,0,35,!0],[100,39,4],[135,56],[131,58,4,0,!0],[112,-44,-4],[202,0,-2,36]]),ki(["Orbital","Orbital"],[33,39,50],[[110,0,0],[182,110,5],[116,53],[228,0,5,42,!0],[141,82,6],[135,80],[233,0,-5,39,!0],[184,-116,-6],[112,56,4],[218,0,2,45,!0],[142,-68,-6],[106,0,0]]),ki(["Minuit zéro","Midnight zero"],[38,45,57],[[110,0,5],[105,60,5],[117,-74,-5],[112,65],[196,0,-6,48,!0],[110,-72,-6],[122,83,5],[119,-75,-5],[229,0,5,47,!0],[165,108,5],[116,-78,-6],[101,56],[214,0,6,50,!0],[116,69,6],[109,-64,-5],[142,0,0]]),ki(["Caldeira","Caldera"],[26,31,42],[[110,0,2],[156,64,4],[142,63],[222,0,3,36,!0],[164,75,4],[140,59],[202,0,-3,38,!0],[118,-47,-4],[210,0,0,34]]),ki(["Pluie de cendres","Ashfall"],[31,38,49],[[114,0,-3],[139,-80,-4],[118,71,5],[202,0,5,42,!0],[198,0,0,45],[165,-101,-5],[115,64],[122,-69,-6],[210,0,-4,40,!0],[201,0,4,46],[153,97,5,0,!0],[110,0,-3]]),ki(["Éruption","Eruption"],[44,52,68],[[220,0,4,39],[143,94,6],[112,-66,-5],[214,0,-6,49,!0],[170,-120,-5],[123,83,6],[195,0,5,45,!0],[206,0,-3,50],[144,97,5],[118,-79,-6],[117,74],[208,0,6,47,!0],[178,-125,-6],[124,77,5],[119,-75,-6],[232,0,0,51,!0]])];function Il(n,e=1){let t=n%3,i=Xn(n/3),s=Pi[n],r=s.road.reduce((p,v)=>p+v[0],0),a=[],o=r+221,c=new Float64Array(o),l=new Float64Array(o),d=new Float64Array(o),h=new Float64Array(o),u=new Float64Array(o),f=0;for(let[p,v=0]of s.road){let b=v*e*nu/180/(p-25);v&&a.push({s:f,end:f+p,sign:Math.sign(b),tight:ri(b)>.013});for(let _=0;_<p;_++)c[f++]=b*Dn(1,_/25,(p-_)/25)}for(let p=1;p<o;p++){l[p]=l[p-1]+.5*(c[p-1]+c[p]);let v=.5*(l[p-1]+l[p]);d[p]=d[p-1]+ts(v),h[p]=h[p-1]+Pl(v),u[p]=3.4*ts(p*.019)+1.55*ts(p*.038)}let m=s.pads.map(([p,v])=>({pos:p,x:v*e})),x=s.jumps.map(([p,v])=>({pos:p,end:p+v})),g=[0,...s.checks,r];return{index:n,spec:s,total:r,curve:c,wx:d,wz:h,heading:l,elevation:u,bends:a,checks:g,jumps:x,pads:m,level:t,world:i}}function Tn(n,e){let t=Xn(e);return t<0?n[0]:ns(n[t],n[t+1],e-t)}function Dl(n){return{track:n,s:0,x:0,v:0,dx:0,turn:0,air:0,vy:0,boost:0,clock:0,ticks:0,done:!1,missed:0,falls:0,respawn:0,check:0,times:[0],pads:0,path:[],recordable:!0,score:0,medal:-1,prevS:0,prevX:0,prevAir:0}}function Qd(n){if(n.recordable){if(n.path.length>=su*3){n.recordable=!1,n.path.length=0;return}n.path.push(Kn(n.s*100),Kn(n.x*100),Kn(n.air*100))}}function Ul(n){n.done||(n.s=n.prevS=n.track.checks[n.check],n.v=n.check?24:0,n.braking=!1,n.x=n.prevX=n.turn=n.air=n.prevAir=n.vy=n.dx=n.boost=n.respawn=0)}function eu(n,e,t){n.respawn=.95,n.falls++,n.boost=0,e(t)}function ru(n,e){return jn(Kn(8e5+n.level*3e4+(n.spec.medals[0]-e)*12e3),1,999999)}function $r(n,e){return n.spec.medals.findIndex(t=>e<=t)}var x0=()=>{};function au(n,e,t=x0){if(n.done)return;if(n.ticks%iu===0&&Qd(n),n.clock=++n.ticks*nn,n.prevS=n.s,n.prevX=n.x,n.prevAir=n.air,n.respawn>0){n.respawn=dn(0,n.respawn-nn),n.respawn||Ul(n);return}let i=n.track,s=jn((e.steer||0)+ +!!e.right-+!!e.left,-1,1);n.turn=ns(n.turn,s,1-m0(-nn*16)),n.boost=dn(0,n.boost-nn);let r=n.braking=e.brake&&!n.air,a=r?21:n.boost?74:54,o=r?43:n.air?1.5:n.boost?31:n.v>a?12:19;n.v+=jn(a-n.v,-o*nn,o*nn);let c=Tn(i.curve,n.s);if(n.air)n.dx+=(n.turn*9-.57*n.dx)*nn,n.vy-=24*nn,n.air=dn(0,n.air+n.vy*nn);else{let h=n.turn*(r?37:30)*Dn(1,n.v/20)-c*n.v*n.v*(.41+i.level*.064);n.dx+=(h-n.dx*(r?2.54:1.88))*nn}n.x+=n.dx*nn;let l=n.s;if(n.s+=n.v*nn*(1-34e-5*n.dx*n.dx)/(1-n.x*c),ri(n.x)>g0+.65&&!n.air){eu(n,t,"edge");return}for(let h of i.jumps)if(l<h.pos&&n.s>=h.pos&&(n.air=3.2,n.vy=9+.042*n.v,t("jump")),!n.air&&n.s>=h.pos&&n.s<h.end){eu(n,t,"gap");return}!n.air&&n.prevAir&&t("land");for(let h of i.pads)l<h.pos&&n.s>=h.pos&&ri(h.x-n.x)<3.65&&!n.air&&(n.boost=1.38,n.pads++,t("boost"));let d=i.checks[n.check+1];if(n.s>=d){let h=n.clock-nn*(n.s-d)/(n.s-l);n.times.push(h),n.check++,n.s>=i.total?(n.clock=h,n.done=!0,n.s=i.total,n.score=ru(i,h),n.medal=$r(i,h),Qd(n),t("finish")):t("check")}}function Nl(n,e,t){if(!n?.path?.length||e*nn>n.best)return!1;let i=e/iu,s=Xn(i)*3,r=Dn(s+3,n.path.length-3);return s>r?!1:(t.s=ns(n.path[s],n.path[r],i%1)*.01,t.x=ns(n.path[s+1],n.path[r+1],i%1)*.01,t.air=ns(n.path[s+2],n.path[r+2],i%1)*.01,!0)}function ou(n,e){return n&&Number.isFinite(n.best)&&n.best>0&&Array.isArray(n.times)&&n.times.length===e.checks.length&&n.times.every(Number.isFinite)&&Array.isArray(n.path)&&n.path.length<=su*3&&n.path.length%3===0&&n.path.every((t,i)=>Number.isInteger(t)&&(i%3===0?t>=0&&t<=e.total*100:ri(t)<=4800))}var P_={route:Il,launch:Dl,step:au,back:Ul,score:ru,medal:$r,replay:Nl,valid:ou,count:Pi.length};function Bl(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Qe(n,e,...t){n.beginPath(),n.moveTo(t[0],t[1]);for(let i=2;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fillStyle=e,n.fill()}function Wt(n,e,t,i,s,r){n.fillStyle=r,n.beginPath(),n.ellipse(e,t,i,s,0,0,Ya),n.fill()}function An(n,e,t,i,s,...r){let a=n.createLinearGradient(e,t,i,s);return r.forEach((o,c)=>a.addColorStop(c/(r.length-1),o)),a}var Za=[{name:["Alpes","Alps"],glow:"#8fffee",curb:"#ff4126",edge:"#fffefa",asphalt:["#7d92ac","#536178","#364153","#242d3e"],light:["#8797ad","#59667c","#3d495b","#2d3546"]},{name:["Canyon","Canyon"],glow:"#ffd287",curb:"#ba3531",edge:"#ffcd72",asphalt:["#c79377","#806060","#61474c","#402c38"],light:["#cd9d88","#896665","#694f54","#4a3440"]},{name:["Néon","Neon"],glow:"#77fafa",curb:"#fc36b2",edge:"#45ecf8",asphalt:["#9254ad","#38316a","#211d49","#10122b"],light:["#9c62ba","#423e79","#262453","#191936"]},{name:["Volcan","Volcano"],glow:"#ffac88",curb:"#241e31",edge:"#ff5633",asphalt:["#765672","#493e57","#333046","#201f30"],light:["#886682","#504860","#3b394f","#29283d"]}];function Fl(n,e,t,i,s){let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,s),r.addColorStop(1,s.slice(0,7)+"00"),n.fillStyle=r,n.fillRect(e-i,t-i,i*2,i*2)}function v0(n,e){for(let t=0;t<3;t++){let i=385+t*115,s=["#be7276","#914e60","#723748"][t],r=["#f9b979","#f18c4f","#dd633e"][t];n.fillStyle=An(n,0,i-35,0,i+112,r,"#ffb16e"),n.fillRect(0,i-35,2880,900-i+35);for(let a=-175;a<3e3;){let o=55+e()*138,c=i-76-e()*(t?251:158),l=a+o*.75;Qe(n,s,a-90,i,a-12,c+62,a,c,a+o,c,a+o+12,i-112,a+o+113,i),Qe(n,r,l,i,l-14,c+33,l,c,a+o,c,a+o+12,i-112,a+o+113,i),Qe(n,"#ffe2a68a",a,c,a+o+3,c,a+o+4,c+12,a+16,c+7,a,c+21);for(let d=0;d<7;d++){let h=c+e()*(i-c);Qe(n,d&1?"#6024434a":"#ffa26350",a,h,a+o,h-3,a+o+1,h+4,a-2,h+9)}Qe(n,"#50234357",a-80,i,a+17,c+44,a+o*.29,i-87,a+o*.62,i),a+=o+55+e()*208}n.fillStyle=An(n,0,i-112,0,i+14,"#ffc07500","#ffca84ba"),n.fillRect(0,i-112,2880,126)}Qe(n,"#57b7bf",460,900,1443,740,1060,629,1128,629,1700,740,1250,900),Qe(n,"#ffe9a8",460,900,1443,740,1060,629,1088,629,1484,740,608,900)}function b0(n,e,t){let i=["#ffe9ad","#74fff5","#ff8bef"][t];for(let s=0;s<3;s++){let r=["#78519a","#382c73","#11183d"][s],a=["#d0a6de",i,"#6cf8ff"];for(let o=-25;o<2880;){let c=30+Kn(e()*68),l=122+s*94+e()*212;n.fillStyle=r,n.fillRect(o,l,c,493-l),n.fillStyle="#06133172",n.fillRect(o,l,c*.32,493-l),n.fillStyle=a[s],n.fillRect(o+c-4,l,3,493-l),e()>.57&&(n.fillStyle=r,n.fillRect(o+c*.43,l-49,4,50),n.fillRect(o+c*.22,l-13,c*.48,14),Wt(n,o+c*.43,l-50,3,3,"#ff5788"));for(let d=l+8;d<494;d+=11)e()>.57||(n.fillStyle=e()>.57?"#fb75eb80":"#90edffb0",n.fillRect(o+c*.4,d,c*.45,3));o+=c+e()*42}}n.fillStyle=An(n,0,492,0,900,"#4e3b87","#242855","#0a1533"),n.fillRect(0,492,2880,408);for(let s=0;s<145;s++){let r=e()*2880,a=54+e()*330,o=[i,"#735cff","#11eaff","#fc36a5"][s%4];for(let c=0;c<a;c+=6)n.fillStyle=o+(c<35?"db":c<120?"73":"2c"),n.fillRect(r+e()*c*.08,495+c,e()*42,3)}for(let s of[840,1820]){n.save(),n.translate(s,361),n.strokeStyle=i;for(let r=0;r<24;r++)n.rotate(Ya/24),n.fillStyle="#200e45",n.fillRect(0,-109,6,109),n.fillStyle=i,n.fillRect(0,-109,1.4,109),Wt(n,0,-109,6,6,r%2?i:"#ff55c7");n.lineWidth=4,n.beginPath(),n.arc(0,0,108,0,Ya),n.stroke(),Qe(n,"#11183d",-44,132,-7,-4,7,-4,44,132,27,132,0,36,-27,132),Wt(n,0,0,11,11,i),n.restore()}}function y0(n,e){for(let t=0;t<3;t++){let i=[540,1700,2590][t],s=[214,160,197][t],r=585;Fl(n,i,s,217,"#ff5b27ee");for(let a=0;a<48;a++){let o=e()*s;Wt(n,i+(e()-.6)*o,s-o,o*.5,o*.22,"#441d4240")}Qe(n,"#351f3c",i-740,r,i-232,s+177,i-91,s,i+94,s,i+275,s+231,i+730,r),Qe(n,"#7c3344",i-740,r,i-232,s+177,i-91,s,i-17,s,i-67,s+156,i-230,r);for(let a=0;a<19;a++){let o=i+e()*154-77,c=a%4===0,l=c?"#ff8b38":a%2?"#160f2f77":"#d748355c";for(let d=s;d<r;d+=42){let h=o+(o-i)*.15+(e()-.5)*36;Qe(n,l,o,d,o+(c?7:29),d,h+(c?7:39),d+42,h,d+42),o=h,c&&Fl(n,o,d,38,"#ff3409bb")}}Wt(n,i,s,92,8,"#ffb632"),Wt(n,i,s-1,74,5,"#fff5b7");for(let a=0;a<69;a++)Wt(n,i+e()*191-95,s-e()*108,1.4,2.4,"#ffbe40")}n.fillStyle=An(n,0,496,0,900,"#fe6a2b00","#fb3f16","#ff9e26","#92273d"),n.fillRect(0,496,2880,404);for(let t=0;t<185;t++){let i=e()*2880,s=520+e()*392,r=12+e()*131;Qe(n,"#221831",i-r,s,i-10,s-r*.28,i+r,s,i-r*.47,s+12),Qe(n,"#832538",i-r,s,i-10,s-r*.28,i+r*.44,s-3,i+10,s-4)}}function _0(n,e){let t=Xn(n/3),i=n%3,s=Bl(2240,700),r=s.getContext("2d");r.scale(s.width/2880,s.height/900);let a=[["#1687bb","#ffdd8f","#ff9465"],["#374da2","#ffb981","#f86d3e"],["#4a1f68","#f86c60","#ffb159"],["#273385","#ff8cbe","#f5bd81"],["#0b194b","#1752b7","#6bfaf8"],["#080a2b","#6827a2","#ff36b7"],["#37305d","#f67257","#ffb576"],["#191e41","#784061","#ff4732"],["#170f30","#9f2343","#ff572c"]][n-3];if(r.fillStyle=An(r,0,0,0,450,...a),r.fillRect(0,0,2880,900),t>1)for(let c=0;c<420;c++)Wt(r,e()*2880,e()*270,1.3,1.3,"#ffffffaa");let o=t===3?1260:1640;if(Fl(r,o,146,238,t===2?"#ff9cfbba":"#ffce57d9"),Wt(r,o,146,73,73,t===2?"#fff5ff":"#fff5bc"),t===2){for(let c=0;c<6;c++)Qe(r,a[1],o-74,142+c*12,o+74,142+c*12,o+74,143+c*13,o-74,143+c*13);b0(r,e,i)}else{for(let c=0;c<52;c++)Wt(r,e()*2880,e()*260,e()*215,e()*6,"#ffeac535");t===1?v0(r,e):y0(r,e)}return s}function w0(n){let e=2980+n*159,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;if(n>=3)return _0(n,t);let i=Bl(2880,900),s=i.getContext("2d"),r=[["#1465bb","#85cdf5","#ffeabb","#789ebb"],["#103274","#87bfd5","#dcf9ed","#5e91b2"],["#24265f","#e37882","#ffe49d","#394270"]][n];s.fillStyle=An(s,0,0,0,900,...r),s.fillRect(0,0,2880,900);let a=s.createRadialGradient(1760,99,28,1760,99,246);a.addColorStop(0,"#fffbc8"),a.addColorStop(.28,"#fffeb962"),a.addColorStop(1,"#ffed9200"),s.fillStyle=a,s.fillRect(1500,0,510,370);for(let c=0;c<45;c++){let l=t()*2880,d=t()*190;for(let h=0;h<7;h++)Wt(s,l+t()*120,d+t()*18,90*t(),3+t()*7,"#ffffff3c")}for(let c=0;c<5;c++){let l=285+c*124,d=["#c9e5f4","#a6c2dd","#769bbc","#628caa","#456986"][c],h=["#7698bf","#4c70a1","#254f7d","#183b64","#0e354e"][c],u=[],f=0;for(let x=-15;x<2920;x+=5){f=.81*f+t()*19-9.5;let g=c*591+x,p=l+f+Math.sin(g*.009)*74+Math.cos(g*.023)*21+Math.cos(g*.041)*9;u.push(p)}s.save(),s.beginPath(),s.moveTo(-20,900);for(let x=0;x<u.length;x++)s.lineTo(x*5-15,u[x]);s.lineTo(2910,900),s.closePath(),s.fillStyle=An(s,0,l-90,0,l+150,h,d,h),s.fill(),s.clip();for(let x=0;x<u.length-1;x+=3){let g=x*5-15,p=u[x],v=u[Dn(x+3,u.length-1)],y=v-p,b=72+t()*138,_=b*(.73+t()*.45),w=y>0;if(Qe(s,w?"#ffe9c57a":"#122a5745",g-7,p-12,g+16,v-10,g-b*.28,p+_*.46,g-b,p+_,g-b*.38,p+_*.39),c<3){let T=dn(3,(l+45-p)*.57+t()*14);Qe(s,w?"#fff5e3":"#b8d7f0",g-11,p-20,g+19,v-14,g+11-T*.36,v+T*.44,g-1-T*.94,p+T,g-T*.53,p+T*.41,g-T*.8,p+T*.43)}}if(s.restore(),c>2)for(let x=0;x<u.length;x++){let g=x*5-15,p=u[x],v=4+t()*20;Qe(s,h,g-5,p+7,g,p-v,g+5,p+7)}let m=An(s,0,l-54,0,l+179,"#def6ff00","#bddffb38","#dfedf89c");s.fillStyle=m,s.fillRect(0,l-54,2880,900-l+54);for(let x=0;x<78;x++){let g=t()*3e3,p=l+50+t()*117;for(let v=0;v<7;v++)Wt(s,g+t()*220-120,p+t()*32,50+t()*90,5+t()*18,"#f0fcff36")}}let o=s.createRadialGradient(1760,99,19,1760,99,500);return o.addColorStop(0,"#fffadaec"),o.addColorStop(.21,"#ffe09161"),o.addColorStop(1,"#ffb87700"),s.fillStyle=o,s.fillRect(1230,0,1060,620),n===2&&(s.fillStyle=An(s,0,0,0,900,"#66206500","#ff894a44","#0b1c54a0"),s.fillRect(0,0,2880,900)),i}function M0(n,e){let t=n.getContext("2d",{alpha:!1}),i=Zd(),s=Bl(40,512),r=s.getContext("2d");Qe(r,An(r,0,0,0,512,"#426285","#426285","#42628500"),0,512,13,0,26,0,39,512),Qe(r,An(r,0,0,0,512,"#e5f6ff","#d7e8f2","#d7e8f200"),15,512,18,0,26,0,39,512);let a=matchMedia("(prefers-reduced-motion: reduce)"),o,c,l,d=-10,h=0,u=Array.from({length:228},()=>({})),f={},m={},x,g=-1,p=0,v=0,y=1;function b(){let I=Za[Xn(dn(0,g)/3)];o=An(t,0,v*.22,0,v,...I.asphalt),c=An(t,0,v*.2,0,v,...I.light)}let _=()=>Dn(window.devicePixelRatio||1,1.55,Math.sqrt(135e4/dn(1,p*v)));function w(){let I=n.getBoundingClientRect();p===I.width&&v===I.height&&y===_()||(p=dn(1,I.width),v=dn(1,I.height),y=_(),n.width=Kn(p*y),n.height=Kn(v*y),t.setTransform(y,0,0,y,0,0),b(),l=An(t,0,0,p,0,"#02183638","#051b3200","#051b3200","#071a351f"))}function C(I,O,U,A,z,L=0){t.beginPath(),t.moveTo(I.x+U*I.sx,I.y+U*I.sy+L*I.k+.52),t.lineTo(I.x+A*I.sx,I.y+A*I.sy+L*I.k+.52),t.lineTo(O.x+A*O.sx,O.y+A*O.sy+L*O.k-.44),t.lineTo(O.x+U*O.sx,O.y+U*O.sy+L*O.k-.44),t.fillStyle=z,t.fill()}function T(I,O,U,A){if(!(I+12*U<0||I-12*U>p)){t.save(),t.translate(I,O),t.scale(U,U),t.drawImage(s,-1.2,0,2.4,48),t.rotate(A);for(let z=0;z<3;z++)Qe(t,"#60809c",-.16,0,-.8,-3,.18,-11,.38,-3,.1,0),Qe(t,"#fff9ec",-.16,0,-.62,-3,.18,-11,.38,-3,.1,0),Qe(t,"#ec673e",-.12,-8,.14,-10,.21,-9.6,.27,-8),t.rotate(Ya/3);Wt(t,0,0,.79,.79,"#406185"),Wt(t,.13,-.1,.59,.59,"#eff7ff"),t.restore()}}function S(I,O,U,A,z){if(!I){T(O,U,A,z);return}if(!(O+12*A<0||O-12*A>p)){if(t.save(),t.translate(O,U),t.scale(A,A),I===1)t.translate(0,-4+ts(z)*2),Qe(t,"#80402a",-1.6,2,1.6,2,1,7,-1,7),t.fillStyle="#522337",t.fillRect(-1.3,6,2.6,2),Qe(t,"#da352b",-5.8,-5,5.8,-5,1.6,4,-1.6,4),Wt(t,0,-6,5.9,5.8,"#da352b"),Wt(t,0,-6,3.8,5.8,"#ffecaf"),Wt(t,0,-6,1.7,5.8,"#f27425"),Qe(t,"#ffecaf",-3.8,-5,3.8,-5,1,4,-1,4),Qe(t,"#f27425",-1.7,-5,1.7,-5,.43,4,-.43,4);else if(I===2){t.drawImage(s,-1.2,0,2.4,48);for(let L=0;L<3;L++){let D=L*5-5;Qe(t,"#201739",-4,D,-4,D-4,0,D-6,4,D-4,4,D,0,D-2),Qe(t,L&1?"#52fff7":"#ff4cbd",-4,D-1,-4,D-3,0,D-5,4,D-3,4,D-1,0,D-3)}}else{for(let L of[-1,1])t.fillStyle="#792636",t.fillRect(L*6-1,-5,2,47),t.fillStyle="#ff6938",t.fillRect(L*6,-5,.5,39);t.fillStyle="#d5452b",t.fillRect(-9,0,18,1.4),t.fillRect(-1,-6,2,7),Qe(t,"#ff5e29",-11,-9,0,-7,11,-9,10,-5,0,-4,-10,-5),Qe(t,"#1b142c",-12,-11,0,-9,12,-11,11,-8,0,-6,-11,-8)}t.restore()}}function M(I,O,U){let A=I.k,z=I.x+I.sx*O,L=I.y+I.sy*O;t.fillStyle="#132237",t.fillRect(z-.17*A,L-5.3*A,.34*A,5.3*A),t.fillStyle="#ffce20",t.fillRect(z-2.6*A,L-7*A,5.2*A,4.2*A);let D=A*U;for(let H of[-1,1]){let X=z+H*D;Qe(t,"#14223d",X-D,L-6.7*A,X,L-6.7*A,X+1.23*D,L-4.9*A,X,L-3.1*A,X-D,L-3.1*A,X+.23*D,L-4.9*A)}}function k(I,O,U){let A=I.k,z=I.sx*13,L=I.sy*13,D=O?"#ff561c":"#08d1c5";for(let X=-1;X<2;X+=2){let te=I.x+X*z,de=I.y+X*L;t.fillStyle="#14223c",t.fillRect(te-.87*A,de-10*A,1.74*A,10.5*A),t.fillStyle=D,t.fillRect(te-.57*A,de-8*A,1.14*A,7.6*A),t.fillStyle="#fff",t.fillRect(te-.57*A,de-6*A,1.14*A,1.12*A)}t.save(),t.translate(I.x,I.y-A*10),t.rotate(Math.atan2(L,z));let H=Math.hypot(z,L);t.fillStyle="#172542",t.fillRect(-H-.85*A,-1.7*A,2*H+1.7*A,3.8*A),t.fillStyle=D,t.fillRect(-H-.85*A,1.1*A,2*H+1.7*A,A),t.fillStyle="white";for(let X of[-1,1])for(let te=0;te<6;te++)t.fillRect(X*(H+(.25-te*.83)*A)-.39*A,(te%2-1.08)*A,.79*A,.79*A);A>2.7&&(t.font="italic 900 "+Kn(A*2.35)+"px system-ui",t.textAlign="center",t.textBaseline="middle",t.fillText(O?e:"CP 0"+U,0,-.17*A)),t.restore()}function B(I,O,U,A){p||w();let z=I.track,L=Za[z.world];g!==z.index&&(g=z.index,x=w0(g),b());let D=ns(I.prevS,I.s,O),H=ns(I.prevX,I.x,O),X=ns(I.prevAir,I.air,O),te=Tn(z.wx,D),de=Tn(z.wz,D),be=Tn(z.elevation,D)+X*.19,se=Tn(z.heading,D+16),j=Pl(se),ie=ts(se),le=ts(se*.65)*.37,ge=dn(3.2*v,p*1.38);X===0&&h>0&&!I.respawn&&(d=I.clock),(A||I.clock<d)&&(d=-10),h=X;let ae=a.matches?0:jn((I.v-30)/44,0,1),Ee=a.matches?0:jn(1-(I.clock-d)*3.2,0,1),We=(A?1.13:1)*(1-ae*.09),N=Dn(.92*v,1.19*p)*We,Ke=A&&(p>=745||p>v*1.52),De=p*(Ke?.725:.5),Re=v*((A?Ke?.717:.775:.779)-ae*.02+Ee*.014),Me=H*.69+(a.matches?0:I.turn*.35);t.drawImage(x,(p-ge)*(.5+le),0,ge,v);function tt(E,P,V){let $=dn(0,P),J=Tn(z.wx,$)-te,ye=Tn(z.wz,$)-de+Dn(0,P),ee=40+.74*(ye*j+J*ie),he=N/ee,ve=Tn(z.heading,$)-se,re=J*j-ye*ie-Me,fe=Tn(z.elevation,$)+V-be,Te=(ye*j+J*ie)*v*.436;return E.d=P,E.k=he,E.x=De+re*he,E.y=Re-Te/ee-fe*he*.7,E.sx=(Pl(ve)+re*.74*ts(ve)/ee)*he,E.sy=ts(ve)*(v*.436*40-fe*N*.52)/(ee*ee),E}function ke(E,P,V){let $=E.k,J=E.x+E.sx*P.x,ye=E.y+E.sy*P.x,ee=!V&&I.respawn>0,he=jn($*(A?11.2:8.2),20,Dn(v*.276,p*.29)),ve=A?-.36:jn(E.sy/$*.45+(V?0:I.turn*.22+I.dx*.007),-.42,.42),re=P.air*$*.9;if(t.save(),t.translate(J,ye),!ee&&!z.jumps.some(Te=>E.d>Te.pos&&E.d<Te.end)){let Te=he*jn(1-P.air*.08,.38,1);if(t.save(),t.rotate(ve),Wt(t,-he*.052+re*.31,he*.068,Te*.61,Te*.4,"#06112358"),Wt(t,0,he*.074,Te*.47,Te*.31,"#0309168c"),!V&&!P.air&&(I.braking||ri(I.dx)>6))for(let Ie of[-1,1]){let xe=he*.37*Ie;Qe(t,"#07111d66",xe-he*.084,he*.28,xe+he*.084,he*.28,xe+he*.12-I.dx*2,he*1.35,xe-he*.13-I.dx*2,he*1.35)}t.restore()}ee&&(t.globalAlpha=I.respawn),V&&(t.globalAlpha=.38),t.translate(0,-re+(ee?(1-I.respawn)**2*v*.84:0)),ee&&t.rotate((1-I.respawn)*3),!V&&!a.matches&&t.rotate(I.turn*.024);let fe=A?.45:.49+(P.air&&!V?jn(I.vy*.012,-.12,.15):0);if(i(t,ve,fe,he,!V&&I.braking,!V&&!ee&&I.boost>0,I.clock,V),!V&&Ee>0)for(let Te=0;Te<26;Te++){let Ie=Te%2?1:-1,xe=Ie*he*(.35+(1-Ee)*(.1+Te*.018)),Ve=he*(.28+(1-Ee)*(Te*7%13)*.053);Qe(t,Te%3?"#ffce4d":"#fffca4",xe,Ve,xe+2,Ve,xe+Ie*7*Ee,Ve+14*Ee)}t.restore()}let je=Xn(D)-18,Mt=0;for(let E=0;E<213;E++){let P=je+E;if(P>z.total+60)break;let V=null,$=!1,J=0;for(let ee of z.jumps)P>=ee.pos-20&&P<=ee.pos?(V=ee,J=(P-ee.pos+20)*.16):P>ee.pos&&P<ee.end&&($=!0);if(P%2&&!V&&!$&&!z.checks.includes(P)&&!z.jumps.some(ee=>ee.end===P))continue;let ye=tt(u[Mt++],P,J);ye.gap=$,ye.ramp=V}for(let E=Mt-2;E>=0;E--){let P=u[E],V=P.d%144===0?1:-1;P.d%72===0&&P.d>=0&&P.d<D+168&&(t.globalAlpha=jn((D+168-P.d)/36,0,.94),S(z.world,P.x+V*35*P.sx,P.y+P.sy*35*V-7*P.k,P.k*.89,P.d*.811+(a.matches?0:I.clock*.63)))}t.globalAlpha=1;let bt=Nl(U,I.ticks,f)&&f.s>=D-10&&f.s<D+172&&ri(f.s-D)+ri(f.x-H)>.92;for(let E=Mt-2;E>=0;E--){let P=u[E],V=u[E+1],$=P.d;if(P.gap||V.gap||P.y>v+110||P.x+16*P.k<0||P.x-16*P.k>p)continue;t.globalAlpha=jn((D+191-$)/50,0,1);let J=Xn($*.25)&1;if($%72===0){let ee=P.k;t.fillStyle="#4b7295",t.fillRect(P.x-ee*3,P.y,ee*6,v),t.fillStyle="#9fbac6",t.fillRect(P.x-ee*3,P.y,ee*2,v)}C(P,V,-12.65,12.65,"#192a44",1.72),C(P,V,-12.65,12.65,J?"#527091":"#8198aa",.77),C(P,V,-12.65,12.65,J?L.edge:L.curb),C(P,V,-11.2,11.2,P.ramp?"#125678":Xn($/12)&1?o:c),C(P,V,-11.25,-10.97,z.world?L.glow:"#ffffe8"),C(P,V,10.97,11.25,z.world?L.glow:"#ffffe8"),$<D+86&&(C(P,V,-10.93,-10.06,"#03193250"),C(P,V,10.06,10.94,"#03193250"),$%12===0&&(C(P,V,-10.88,-10.25,"#bdeeff"),C(P,V,10.25,10.88,"#bdeeff")));let ye=z.checks.indexOf($);if(ye===z.checks.length-1||$===0)for(let ee=-10;ee<10;ee++)C(P,V,ee*1.1,(ee+1)*1.1,ee&1?"#fff":"#102035");else if(P.ramp){if((P.ramp.pos-$)%5<2){let ee=V.y-1.33*V.k;Qe(t,"#57f2f1",P.x-8*P.sx,P.y-8*P.sy,P.x,P.y-1.33*P.k,P.x+8*P.sx,P.y+8*P.sy,V.x+8*V.sx,V.y+8*V.sy,V.x,ee,V.x-8*V.sx,V.y-8*V.sy)}}else if($<D+123&&((Xn($/7)&1)===1&&(C(P,V,-4.18,-4.04,"#c7d6de99"),C(P,V,4.04,4.18,"#c7d6de99")),ri(Tn(z.curve,$))>.005)){let ee=Tn(z.curve,$)*350;C(P,V,ee-1.62,ee-1.19,"#101d3829"),C(P,V,ee+1.19,ee+1.62,"#101d3829")}for(let ee of z.pads){if($<ee.pos-10||$>=ee.pos)continue;let he=ee.x;if(C(P,V,he-4.1,he+4.1,"#ffb01a5c"),C(P,V,he-3.7,he+3.7,"#ff620f"),C(P,V,he-3.28,he+3.28,"#ffbf2f"),(ee.pos-$)%4<2)continue;let ve=P.x+he*P.sx,re=V.x+he*V.sx,fe=P.y+he*P.sy,Te=V.y+he*V.sy;Qe(t,"#fff",ve-2.85*P.sx,fe-2.85*P.sy,ve,fe-1.42*P.k,ve+2.85*P.sx,fe+2.85*P.sy,re+2.85*V.sx,Te+2.85*V.sy,re,Te-1.42*V.k,re-2.85*V.sx,Te-2.85*V.sy)}if(ye>0&&$>D-3&&k(P,ye===z.checks.length-1,ye),$%24===0){let ee=Tn(z.curve,dn(0,$+15));if(ri(ee)>.006)M(P,ee>0?-13.7:13.7,ee>0?1:-1);else for(let he of[-1,1]){let ve=P.x+he*12.3*P.sx,re=P.y+he*12.3*P.sy;t.fillStyle="#24354c",t.fillRect(ve-.14*P.k,re-P.k*4.8,P.k*.28,P.k*4.8);let fe=he*P.k;Qe(t,"#122c47",ve,re-fe*he*4.8,ve+fe*1.13,re-P.k*4.5,ve+fe*1.13,re-P.k*.78,ve,re-P.k*.25),Qe(t,L.glow,ve,re-P.k*4.8,ve+fe*1.13,re-P.k*4.5,ve+fe*1.13,re-P.k*3.35,ve,re-P.k*2.9),Qe(t,"#fff9e6",ve,re-P.k*2.53,ve+fe*1.13,re-P.k*2.98,ve+fe*1.13,re-P.k*2.6,ve,re-P.k*2.16)}}bt&&f.s>=$&&f.s<V.d&&ke(tt(m,f.s,0),f,!0)}if(t.globalAlpha=1,t.fillStyle=l,t.fillRect(0,0,p,v),!a.matches&&(I.boost>0||ae>.4)&&!A&&!I.respawn){let E=I.boost>0?Dn(1,I.boost*6,(1.38-I.boost)*7):ae*.25;t.globalAlpha=E*.42,t.strokeStyle="#c2fbff",t.lineWidth=1.6,t.beginPath();for(let P=0;P<20;P++){let V=P%2?1:-1,$=(P*.616+D*.045)%1,J=P*.472%1,ye=p*(.5+V*(.21+$*.32)),ee=v*(.18+J*.7+$*.175);t.moveTo(ye,ee),t.lineTo(ye+p*V*.042,ee+.061*v)}t.stroke(),t.globalAlpha=1}let F=0;for(let E of z.jumps)D>=E.pos-20&&D<E.pos&&(F=(D-E.pos+20)*.16);ke(tt(m,D,F),{x:H,air:X},!1)}return{resize:w,race:B}}var S0=`
.crush{--navy:#0a1a31;--amber:#ffbd20;--light:#7dfafa;width:100%;user-select:none;container-type:inline-size;font-size:16px;line-height:1.12;letter-spacing:-.01em;color:white;font-variant-numeric:tabular-nums;-webkit-tap-highlight-color:transparent}
.crush *{box-sizing:border-box}
.crush [hidden]{display:none!important}
.crush button{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:inherit;line-height:1;letter-spacing:inherit;background:#102441ee;color:white;border:1px solid #e8f3ff36;cursor:pointer;min-height:42px;border-radius:10px;padding:8px 14px;touch-action:manipulation;transition:filter .14s,transform .15s,background .15s}
.crush button:active,.crush .cr-pressed{transform:translateY(2px);filter:brightness(.85);background:#415f80}
.crush button:hover{filter:brightness(1.14)}
.crush button:focus-visible{outline:3px solid #ffbd20;outline-offset:3px}
.crush .cr-scene{position:relative;overflow:hidden;border-radius:19px;height:clamp(423px,min(62cqw,100dvh - 211px),790px);background:#267ed0}
.crush canvas{display:block;width:100%;height:100%}
.crush .cr-panel{position:absolute;inset:0;display:grid;align-items:safe center;overflow:auto;background:linear-gradient(90deg,#06162cea 0%,#091d35ba 30%,transparent 65%);padding:clamp(20px,4cqw,58px);overscroll-behavior:contain}
.crush .cr-copy{max-width:min(400px,44cqw);min-width:306px;display:grid;gap:clamp(11px,1.3cqw,21px)}
.crush .cr-overline{display:flex;align-items:center;gap:10px;text-transform:uppercase;letter-spacing:.13em;font-weight:800;font-size:.81rem;color:var(--light)}
.crush .cr-overline:before{content:'';display:block;width:24px;height:13px;transform:skewX(-19deg);background:repeating-linear-gradient(90deg,currentColor 0 5px,transparent 5px 8px)}
.crush .cr-copy h2{color:#fff;font-size:clamp(2rem,4.2cqw,4rem);font-weight:900;margin:0;letter-spacing:-.019em;line-height:1.04;font-style:italic;text-shadow:1px 3px #0e2345}
.crush .cr-copy p{font-size:clamp(.9rem,1.3cqw,1.09rem);color:#e7f2fe;margin:0;line-height:1.4;max-width:36ch}
.crush .cr-choices{display:flex;gap:7px}
.crush .cr-choices button{padding:9px 13px;font-size:.94rem;font-weight:780;gap:4px;flex:1;background:#0e2645c9}
.crush .cr-choices button[aria-pressed=true]{color:var(--navy);background:var(--light)}
.crush .cr-marks{display:flex;gap:16px;flex-wrap:wrap}
.crush .cr-marks span{display:inline-flex;align-items:center;gap:5px;font-weight:750;font-size:.98rem}
.crush .cr-medal{display:inline-block;width:14px;height:14px;border:2px solid #ffffff70;transform:rotate(45deg);border-radius:4px}
.crush .cr-medal.m0{background:#ffbf14}.crush .cr-medal.m1{background:#c8deed}.crush .cr-medal.m2{background:#c77443}
.crush .cr-buttons{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.crush .cr-primary{background:var(--amber);color:#1a2038;border:none;box-shadow:0 4px #d77911;font-weight:850;font-size:1.1rem;min-height:48px;padding:11px 22px}
.crush .cr-buttons svg{width:17px}
.crush .cr-details{font-size:.94rem;color:#c9e6ff;font-weight:650;display:flex;gap:9px;align-items:center}
.crush .cr-center{place-items:safe center;background:#05183574;backdrop-filter:blur(4px);padding:14px}
.crush .cr-center .cr-copy{max-width:min(440px,100%);min-width:0;background:#0a1c35f0;border:1px solid #b1dbff54;border-radius:20px;padding:clamp(21px,3cqw,38px)}
.crush .cr-center h2{color:var(--amber);font-size:clamp(2.4rem,4.4cqw,4.3rem)}
.crush .cr-top,.crush .cr-base{position:absolute;left:2%;right:2%;display:flex;align-items:center;justify-content:space-between;pointer-events:none}
.crush .cr-top{top:3%;align-items:flex-start}
.crush .cr-base{bottom:4%;gap:12px;align-items:flex-end}
.crush .cr-top button{pointer-events:auto;font-weight:700;width:44px;background:#0a1b36dd;font-size:1.22rem;padding:6px;min-height:44px}
.crush .cr-stat{background:#0b1c34e8;border:1px solid #bbdafe54;border-radius:13px;padding:10px 15px;display:grid;gap:5px;align-items:center;box-shadow:0 2px 6px #08193216}
.crush .cr-stat small{color:#b4d2ec;text-transform:uppercase;letter-spacing:.08em;font-size:.72rem;font-weight:760}
.crush .cr-stat b{font-size:clamp(1.4rem,3cqw,2.4rem);font-weight:850;line-height:1;font-style:italic;letter-spacing:0}
.crush .cr-clock{min-width:8.25em}
.crush .cr-speed b{font-size:clamp(1.7rem,4cqw,3rem)}
.crush .cr-speed[data-hot=true]{color:var(--amber)}
.crush .cr-line{position:absolute;top:0;left:0;right:0;height:6px;background:#0815287c}
.crush .cr-line .cr-fill{display:block;height:100%;background:#76f6ea;transform:scaleX(0);transform-origin:0}
.crush .cr-line em{position:absolute;width:3px;height:10px;top:0;background:#fff}
.crush .cr-route{background:#0a1b36cb;padding:7px;border-radius:13px}
.crush .cr-route svg{display:block;width:clamp(80px,11cqw,135px);height:auto}
.crush .cr-pace{font-size:.86rem;color:#96ffff;font-weight:700}
.crush .cr-hint{position:absolute;top:19%;left:50%;transform:translateX(-50%) skewX(-5deg);max-width:90%;font-size:clamp(1.05rem,2.3cqw,1.7rem);font-style:italic;font-weight:850;text-align:center;padding:9px 19px;background:#09172ee8;color:#fff;border-radius:9px;white-space:nowrap;pointer-events:none}
.crush .cr-hint[data-kind=bad]{background:#ba3118}
.crush .cr-hint[data-kind=hot]{color:var(--amber)}
.crush .cr-hint:empty{display:none}
.crush .cr-deck{color:#455467;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:16px;min-height:49px;font-size:.9rem}
.crush .cr-deck span{display:inline-flex;align-items:center;gap:6px}
.crush kbd{font:inherit;background:#f0f0ef;border:1px solid #aeb9c4;border-bottom-width:2px;border-radius:5px;padding:2px 6px;font-weight:750;color:#20283d}
.crush .cr-touch,.crush .cr-instruction{display:none}
.crush .cr-touch{--stick-size:clamp(104px,14cqw,140px);--stick-accent:#45f5e1;position:relative;align-items:center;
 grid-template-columns:1fr auto auto 1fr;gap:clamp(6px,1.3cqw,18px);padding:9px clamp(22px,6cqw,90px) max(10px,env(safe-area-inset-bottom,0px));
 background:linear-gradient(115deg,#102a42,#07162a 40%,#0a1c33 72%,#142a3e);border-top:1px solid #90def13b;
 border-radius:0 0 18px 18px;touch-action:none;-webkit-touch-callout:none}
.crush .cr-stick{justify-self:start}
.crush .cr-touch button{font-weight:750;min-width:44px;min-height:48px;padding:8px;touch-action:none}
.crush .cr-touch button[data-act]{display:grid;justify-items:center;gap:5px;width:clamp(80px,11cqw,126px);color:#eaf9ff;
 font-size:clamp(12px,1.45cqw,15px);background:#173049;border-color:#97cded55;box-shadow:0 3px #030e1e}
.crush .cr-touch button svg{width:24px;height:24px}
.crush .cr-touch button[data-hold=brake]{justify-self:end;width:clamp(110px,15cqw,152px);height:calc(var(--stick-size)*.66);
 border-radius:17px;border:none;flex-direction:column;letter-spacing:-.02em;color:#182135;font-size:clamp(18px,2.1cqw,24px);
 background:linear-gradient(145deg,#ffe184,#ffad16 78%);box-shadow:inset 0 2px #fff3bc,0 4px #b75a07,0 7px 12px #020e1f70}
.crush .cr-touch button[data-hold]::before,.crush .cr-touch button[data-hold]::after{content:'';height:3px;width:52%;border-radius:8px;background:#a8520e70;box-shadow:0 1px #fff5}
.crush .cr-touch button.cr-pressed{transform:translateY(3px);background:#fa7f26;box-shadow:inset 0 3px 4px #70221166,0 1px #b75a07}
.crush .cr-fail{position:absolute;bottom:16%;left:50%;transform:translateX(-50%);background:var(--navy);color:white;padding:8px 15px;border-radius:10px}
.crush svg{display:block}
.crush.cr-hands .cr-deck{display:none}
.crush.cr-hands .cr-instruction{display:inline}
.crush.cr-hands .cr-touch:not([hidden]){display:grid}
.crush.cr-hands:has(.cr-panel[hidden]) .cr-scene{border-bottom-left-radius:0;border-bottom-right-radius:0}
@container(max-width:540px){
 .crush .cr-touch{--stick-size:clamp(76px,26cqw,108px);padding:7px 3cqw max(9px,env(safe-area-inset-bottom,0px))}
 .crush .cr-touch button[data-act]{width:clamp(44px,13cqw,66px)}
 .crush .cr-touch button[data-act] span{display:none}
 .crush .cr-touch button[data-hold=brake]{width:clamp(73px,24cqw,106px);font-size:16px;gap:6px}
}
@container(max-width:740px){
 .crush .cr-scene{height:clamp(415px,100dvh - 209px,670px);border-radius:15px}
 .crush .cr-panel:not(.cr-center){align-items:start;padding:17px;background:linear-gradient(#041329ee 0%,#102240c4 35%,transparent 72%)}
 .crush .cr-copy{min-width:0;max-width:375px;width:100%;gap:12px}
 .crush .cr-choices button{padding:8px 4px;font-size:.86rem;min-height:38px}
 .crush .cr-copy h2{font-size:2.1rem}
 .crush .cr-copy p{font-size:.9rem}
 .crush .cr-details{font-size:.85rem}
 .crush .cr-stat{padding:8px 10px;gap:4px}
 .crush .cr-stat small{font-size:.66rem}
 .crush .cr-speed{min-width:58px}
 .crush .cr-speed b{font-size:1.5rem}
 .crush .cr-pace{font-size:.76rem}
 .crush .cr-top{top:13px}
 .crush .cr-hint{top:23%;font-size:1.04rem;padding:8px 12px}
 .crush .cr-primary{min-height:41px;font-size:1rem;padding:9px 16px}
 .crush .cr-marks{gap:12px}
 .crush .cr-marks span{font-size:.88rem}
}
@media (max-height:520px) and (orientation:landscape){
 .crush .cr-scene{height:calc(100dvh - 70px);min-height:247px}
 .crush .cr-panel:not(.cr-center){padding:12px 19px;background:linear-gradient(90deg,#07172ee8 0%,#122139ad 41%,transparent 71%)}
 .crush .cr-copy{gap:8px;max-width:min(50cqw,360px)}
 .crush .cr-copy h2{font-size:1.85rem}
 .crush .cr-choices button,.crush .cr-primary{padding:8px;font-size:.88rem;min-height:35px}
 .crush .cr-copy p{font-size:.84rem}
 .crush .cr-route{display:none}
 .crush .cr-stat{padding:7px}
 .crush .cr-hint{top:12%;font-size:1rem}
 .crush .cr-center .cr-copy{padding:14px}
}
.stage.is-full .crush{display:flex;flex-direction:column;height:var(--game-h);background:#07162a}
.stage.is-full .crush .cr-scene{height:auto;flex:1;min-height:0;border-radius:0}
.stage.is-full .crush .cr-deck{display:none}
.stage.is-full .crush .cr-touch{flex:none;border-radius:0}
.crush .cr-choices button,.crush .cr-buttons button{min-height:44px}
@media(max-height:520px) and (orientation:landscape){
 /* Let the stick rise into the left verge, keeping the driving view tall. */
 .crush .cr-touch{--stick-size:clamp(80px,24dvh,108px);height:clamp(62px,17dvh,78px);padding:0 5cqw}
 .crush .cr-stick{position:absolute;bottom:7px;left:5cqw}
 .crush .cr-touch button[data-act=check]{grid-column:2}
 .crush .cr-touch button[data-act] span{display:none}
 .crush .cr-touch button[data-hold=brake]{height:calc(100% - 16px);min-height:44px;gap:4px;font-size:16px}
 .crush .cr-base{bottom:calc(8dvh + 14px)}
 .crush .cr-stat.cr-speed{display:flex;gap:5px;align-items:baseline}
 .crush .cr-hint{top:7%;font-size:16px}
}
@media(max-height:360px) and (orientation:landscape){
 .crush .cr-panel .cr-copy p{font-size:14px}
 .crush .cr-panel .cr-buttons button{padding:7px 10px}
}
.crush .cr-choices button,.crush .cr-stat,.crush .cr-route,.crush .cr-primary{border-radius:5px}
.crush .cr-stat,.crush .cr-route{background:linear-gradient(120deg,#061321f7,#102743db);border:1px solid #cae9ff47;box-shadow:inset 3px 0 #23e6df,0 6px 16px #0b1d3233}
.crush .cr-speed[data-hot=true]{box-shadow:inset 3px 0 #ffb31e,0 0 16px #ff8c233d}
.crush .cr-primary{background:linear-gradient(105deg,#ffcc41,#ff9b0e);box-shadow:0 3px #bf5b13,0 8px 18px #41200440}
.crush .cr-overline{font-variant-numeric:tabular-nums}
.crush .cr-copy h2{letter-spacing:-.036em}
.crush .cr-copy p{text-shadow:0 1px 5px #03142b}
.crush .cr-choices button[aria-pressed=true]{background:var(--light);box-shadow:inset 0 -3px #001c3530}
.crush .cr-choices button{padding-inline:4px;min-width:0}
.crush .cr-choices .cr-medal{width:10px;height:10px;flex-shrink:0;border-color:#27326055}
.crush .cr-worlds{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
.crush .cr-worlds button{position:relative;overflow:hidden;border-radius:8px;display:grid;place-items:end center;
  min-width:0;min-height:60px;font-size:15px;font-weight:800;gap:0;padding:0 0 7px;background:linear-gradient(150deg,#2c5687,#061526 80%)}
.crush .cr-worlds button[data-world="1"]{background:linear-gradient(150deg,#954830,#24152a 80%)}
.crush .cr-worlds button[data-world="2"]{background:linear-gradient(150deg,#59228f,#130f34 80%)}
.crush .cr-worlds button[data-world="3"]{background:linear-gradient(150deg,#7c2840,#1d132b 80%)}
.crush .cr-worlds svg{width:100%;height:28px;align-self:center}
.crush .cr-worlds [aria-pressed=true]{border-color:var(--light);box-shadow:inset 0 -3px var(--light),0 0 12px #63d8ff25;color:var(--light)}
.crush .cr-panel:not(.cr-center) .cr-overline{font-size:clamp(11px,1.3cqw,14px);letter-spacing:.045em;gap:6px;line-height:1.28}
.crush .cr-panel:not(.cr-center) .cr-copy{max-width:min(47cqw,454px);gap:clamp(10px,1.2cqw,16px)}
.crush .cr-panel:not(.cr-center) h2{font-size:clamp(28px,4.2cqw,47px)}
.crush .cr-panel:not(.cr-center) p{max-width:100%}
.crush .cr-buttons .cr-details{font-size:14px;color:#eff8ff;text-shadow:0 1px 5px #03142b}
.crush .cr-marks .cr-pb{font-size:14px;color:var(--light);text-shadow:0 1px 5px #03142b}
.crush button[data-act=ghost][aria-pressed=true]{border-color:#bca2ff;background:#483479}
@container(max-width:744px){
 .crush .cr-panel:not(.cr-center){padding:clamp(12px,4cqw,21px);background:linear-gradient(#041329ef,#102240d0 43%,transparent 84%)}
 .crush .cr-panel:not(.cr-center) .cr-copy{max-width:398px;gap:10px}
 .crush .cr-worlds button{font-size:14px;min-height:52px}
 .crush .cr-panel:not(.cr-center) .cr-overline:before{display:none}
 .crush .cr-buttons{gap:7px}
 .crush .cr-panel:not(.cr-center) .cr-buttons .cr-details{font-size:12px;gap:4px}
 .crush .cr-marks .cr-pb{font-size:12px}
 .crush .cr-panel:not(.cr-center) .cr-buttons button[data-act=ghost]{padding:6px;font-size:13px}
}
@container(max-width:390px){
 .crush .cr-panel:not(.cr-center) .cr-copy{gap:8px}
 .crush .cr-panel:not(.cr-center) .cr-overline{letter-spacing:0}
 .crush .cr-panel:not(.cr-center) .cr-buttons button{padding:7px 10px}
 .crush .cr-marks{gap:9px}
 .crush .cr-marks .cr-pb .cr-medal{display:none}
 .crush .cr-buttons .cr-details{gap:3px}
 .crush .cr-panel:not(.cr-center) p,.crush .cr-buttons .cr-details{font-size:13px}
 .crush .cr-worlds,.crush .cr-choices{gap:4px}
 .crush .cr-choices button{font-size:13px;padding:4px 1px}
}
@media(max-height:520px) and (orientation:landscape){
 .crush .cr-panel:not(.cr-center){padding:9px 16px;align-items:safe center;background:linear-gradient(90deg,#061629f2,#061629ce 42%,transparent 73%)}
 .crush .cr-panel:not(.cr-center) .cr-copy{max-width:min(59cqw,396px);gap:6px}
 .crush .cr-worlds button{min-height:44px;font-size:14px;padding-bottom:5px}
 .crush .cr-worlds svg{height:21px}
 .crush .cr-panel:not(.cr-center) h2{font-size:26px}
 .crush .cr-panel:not(.cr-center) .cr-buttons button{padding:6px 9px}
 .crush .cr-buttons .cr-details,.crush .cr-panel:not(.cr-center) p{font-size:13px}
}
@media(max-height:360px) and (orientation:landscape){
 .crush .cr-panel:not(.cr-center){padding-block:6px}
 .crush .cr-panel:not(.cr-center) .cr-copy{gap:5px}
 .crush .cr-panel:not(.cr-center) .cr-instruction{display:none}
 .crush .cr-panel:not(.cr-center) p{font-size:12px}
}
@container(min-width:745px){.crush .cr-panel:not(.cr-center){background:linear-gradient(102deg,#061221fa,#0a1e35d9 26%,#0a1e35aa 39%,#0a1e3500 58%)}}
`;function tu(n){return'<i class="cr-medal m'+n+'"></i>'}var E0=['<path fill="#7491d2" d="M0 29 21 9 29 14 42 2 72 28 81 15 100 29Z"/><path fill="#dff8ff" d="M11 19 21 9 28 13 22 12 20 17 18 15ZM26 17 42 2 64 21 47 12 45 16 42 11 33 19 35 13Z"/>','<circle cx="64" cy="12" r="10" fill="#ffe59e"/><path fill="#d66b41" d="M0 30 18 18 24 6H39L42 15 52 24 68 19 71 13H80L83 23 100 30Z"/><path fill="#ffb05a" d="M24 6H39L45 20 35 15 33 9H23ZM71 13H80L83 22 76 18 72 18Z"/>','<circle cx="42" cy="13" r="11" fill="#ff5dac"/><path fill="#37286b" d="M0 30V22H20V10H30V24H39V16H48V21H56V4H67V19H72V12H81V22H100V30Z"/><path stroke="#52f9fe" stroke-width="2" d="M20 24V10H29M39 22V16H47M56 23V4H65M72 22V12H80"/>','<path fill="#6a3147" d="M0 30 28 15 38 6H55L70 20 100 30Z"/><path fill="#ff5b26" d="M20 22 38 6H55L72 22 56 15 51 9 53 24 45 10 40 14 37 11Z"/><path stroke="#ffde7f" stroke-width="3" d="M38 6H55"/>'];function Ys(n){let e=Xn(n*1e3);return String(Xn(e/6e4)).padStart(2,"0")+":"+String(Xn(e/1e3)%60).padStart(2,"0")+"."+String(e%1e3).padStart(3,"0")}function T0(n){let e=0,t=0,i=0,s=0;for(let l=0;l<n.total;l+=8)e=Dn(e,n.wx[l]),i=dn(i,n.wx[l]),t=Dn(t,n.wz[l]),s=dn(s,n.wz[l]);let r=Dn(120/dn(i-e,1),108/dn(s-t,1)),a=l=>[70+(Tn(n.wx,l)-(e+i)/2)*r,64-(Tn(n.wz,l)-(t+s)/2)*r],o="";for(let l=0;l<n.total;l+=15)o+=(l?"L":"M")+a(l).map(d=>d.toFixed(1)).join(" ");let c='<path d="'+o+'" stroke="#8ee5f8" stroke-width="4" fill="none" stroke-linecap="round"/>';for(let l of n.checks){let[d,h]=a(l);c+='<circle cx="'+d+'" cy="'+h+'" r="4" fill="white"/>'}return{point:a,svg:'<svg viewBox="0 0 140 128">'+c+'<circle class="cr-rival" visibility="hidden" r="5" stroke="#fff" stroke-width="2" fill="#9468ff"/><circle class="cr-dot" r="6" stroke="#fff" stroke-width="2" fill="#ff6108"/></svg>'}}function cu(n,e){let t=e.lang==="en",i=(we,Ue)=>t?Ue:we,s=e.seed>>>0,r=!s,a=e.load?.(),o=a?.v===1?a:null,c=Pi.map((we,Ue)=>{let nt=r&&o?.records?.[Ue];return nt&&ou(nt,Il(Ue))?nt:null}),l=s?s%3:Number.isInteger(o?.current)&&Pi[o.current]?o.current:0,d=r&&o?.ghost!==!1,h=!1,u,f,m,x="menu",g=0,p=!1,v=!0,y=0,b=0,_="",w="",C=0,T=i("Pause","Pause"),S=i("Recommencer","Restart"),M=i("Dernière porte","Last gate"),k=i("Frein","Brake"),B=i("Départ","Start"),I=i("Parcours","Tracks"),O=[i("Or","Gold"),i("Argent","Silver"),i("Bronze","Bronze")],U=[i("Découverte","Easy"),i("Sport","Sport"),i("Expert","Expert")],A={left:!1,right:!1,brake:!1,steer:0},z=new Set,L=new Set,D=we=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${we==="reset"?"M3 4v6h6M3 10a9 9 0 1 1 2 8":we==="check"?"M5 21V4h14l-3 5 3 5H5":"M5 12h14M13 6l6 6-6 6"}"/></svg>`;n.innerHTML=`<style>${Ja}${S0}</style>
 <section class="crush" aria-label="Chrono Rush">
   <div class="cr-scene">
    <canvas aria-label="${i("Course en altitude","Sky race")}"></canvas>
    <div class="cr-hud" hidden>
      <div class="cr-line"><i class="cr-fill"></i></div>
      <div class="cr-top">
        <div class="cr-stat cr-clock"><small class="cr-cp"></small><b class="cr-time"></b><span class="cr-pace"></span></div>
        <button data-act="pause" aria-label="${T}" title="${T}">Ⅱ</button>
      </div>
      <div class="cr-hint" role="status"></div>
      <div class="cr-base">
       <div class="cr-stat cr-speed"><b></b><small>km/h</small></div>
       <div class="cr-route"></div>
      </div>
    </div>
    <div class="cr-panel"></div>
   </div>
   <div class="cr-deck"><span><kbd>←</kbd><kbd>→</kbd> ${i("Diriger","Steer")}</span><span><kbd>↓</kbd> ${k}</span><span><kbd>C</kbd> ${M}</span><span><kbd>R</kbd> ${S}</span><span><kbd>P</kbd> ${T}</span></div>
   <div class="cr-touch" hidden>
     <div class="cr-stick"></div>
     <button data-act="check" title="${M}" aria-label="${M}">${D("check")}<span>${i("Porte","Gate")}</span></button>
     <button data-act="reset" title="${S}" aria-label="${S}">${D("reset")}<span>${i("Relancer","Restart")}</span></button>
     <button data-hold="brake">${k}</button>
   </div>
 </section>`;let H=we=>n.querySelector(we),X=H(".crush"),te=H(".cr-panel"),de=H(".cr-hud"),be=H(".cr-touch"),se=H("[data-hold=brake]"),j=$a(H(".cr-stick"),{secondary:[H("[data-act=pause]"),H("[data-act=check]"),H("[data-act=reset]")],axis:"x",label:i("Joystick de direction","Steering joystick"),enabled:()=>x==="race",onMove:we=>{A.steer=we}}),ie=H(".cr-time"),le=H(".cr-speed"),ge=le.querySelector("b"),ae=H(".cr-hint"),Ee=H(".cr-cp"),We=H(".cr-pace"),N=H(".cr-fill"),Ke=M0(H("canvas"),i("ARRIVÉE","FINISH")),De,Re,Me={},tt=(we,Ue)=>{we.textContent!==Ue&&(we.textContent=Ue)};function ke(){if(r)try{e.save({v:1,current:l,records:c,ghost:d})}catch{h=!0}}function je(we){l=we,u=Il(l,s&&s>>>10&1?-1:1),f=Dl(u),m=T0(u),H(".cr-route").innerHTML=m.svg,De=H(".cr-dot"),Re=H(".cr-rival"),X.style.setProperty("--light",Za[u.world].glow);let Ue=H(".cr-line");Ue.querySelectorAll("em").forEach(nt=>nt.remove());for(let nt of u.checks.slice(1,-1)){let xt=document.createElement("em");xt.style.left=nt/u.total*100+"%",Ue.append(xt)}v=!0}function Mt(we,Ue,nt=""){return`<div class="cr-buttons"><button data-act="${we}" class="cr-primary">${Ue} ${D("go")}</button>${nt}</div>`}let bt=(we,Ue)=>`<button data-act="${we}">${Ue}</button>`,F=(we="")=>`<div class="cr-marks">${u.spec.medals.map((Ue,nt)=>`<span title="${O[nt]}"><span class="cr-medal m${nt}" aria-label="${O[nt]}"></span>${Ue.toLocaleString(t?"en":"fr")} s</span>`).join("")}${we}</div>`;function E(){let we=Za.map(({name:nt},xt)=>`<button data-act="world" data-world="${xt}" aria-pressed="${u.world===xt}">
     <svg viewBox="0 0 100 30" aria-hidden="true">${E0[xt]}</svg>${nt[+t]}</button>`),Ue=U.map((nt,xt)=>{let tn=u.world*3+xt,bn=Pi[tn],hn=$r({spec:bn},c[tn]?.best);return`<button data-act="pick" data-level="${tn}" title="${bn.name[+t]}" aria-pressed="${l===tn}">${nt}${hn<0?"":tu(hn)}</button>`});return`<div class="cr-worlds" role="group" aria-label="${i("Univers","Regions")}">${we.join("")}</div>
     <div class="cr-choices" role="group" aria-label="${I}">${Ue.join("")}</div>`}function P(){if(te.hidden=x==="race",de.hidden=be.hidden=!te.hidden,te.classList.toggle("cr-center",x!=="menu"),te.hidden){te.innerHTML="",!n.classList.contains("is-full")&&be.offsetHeight&&X.getBoundingClientRect().bottom>innerHeight&&X.scrollIntoView({block:"end",behavior:"instant"});return}let we=u.spec.name[+t],Ue=c[l],nt=Ue?.best,xt=$r(u,nt),tn=Ue?.path?.length?`<button data-act="ghost" aria-pressed="${d}">${i("Fantôme","Ghost")} ${d?"✓":"–"}</button>`:"",bn="",hn="",Zt="",es="";if(x==="menu"){let si=String(l+1).padStart(2,"0");bn=`${s?i("Défi","Challenge")+" · "+U[u.level]:si+"/"+Pi.length} · ${u.total.toLocaleString(t?"en-US":"fr-FR")} m · ${u.bends.length} ${i("virages","turns")} · ${u.jumps.length} ${i("sauts","jumps")}`,hn=we,r&&(es=E());let Js=c.reduce((Cl,Rl,Ll)=>Cl+ +($r({spec:Pi[Ll]},Rl?.best)>=0),0),Tl=r?`<span class="cr-details">${Js}/${Pi.length} ${i("médailles","medals")}</span>`:"",Al=nt?`<span class="cr-pb">${xt>=0?tu(xt):""}${i("Record","Best")} ${Ys(nt)}</span>`:"";Zt=`<p><span class="cr-instruction">${i("Joystick à gauche, frein à droite. ","Steer on the left, brake on the right. ")}</span>${i("Vise les turbos orange et garde ta vitesse sur les rampes bleues.","Hit the orange boosts and keep your speed on blue ramps.")}</p>${F(Al)}${Mt("reset",B,tn+Tl)}`}else if(x==="pause")bn=we,hn=T,Zt=`<p>${Ys(f.clock)} · ${f.check}/${u.checks.length-2} ${i("portes","gates")}</p>${Mt("resume",i("Reprendre","Resume"),bt("reset",S)+tn+(r?bt("menu",I):""))}`;else{bn=f.medal>=0?O[f.medal]+" · "+we:we,hn=Ys(f.clock);let si=f.oldBest?f.clock-f.oldBest:0,Kr=r&&(!f.oldBest||si<0)?i("Nouveau record","New record"):i("Arrivée","Finish"),Js=si?" · "+(si<0?"−":"+")+ri(si).toFixed(3)+" s":"";Zt=`<span class="cr-details">${Kr}${Js}</span><p><strong>${f.score.toLocaleString(t?"en-US":"fr-FR")} pts</strong> · ${f.pads} turbos · ${f.falls} ${i("chutes","falls")}</p>${F()}${h?`<p>${i("Sauvegarde locale indisponible.","Local storage unavailable.")}</p>`:""}${Mt("reset",i("Rejouer","Retry"),r?bt("next",i("Suivant","Next"))+bt("menu",I):"")}`}te.innerHTML=`<div class="cr-copy">${es}<span class="cr-overline">${bn}</span><h2>${hn}</h2>${Zt}</div>`}function V(){j.reset();for(let we of z)se.hasPointerCapture(we)&&se.releasePointerCapture(we);z.clear(),J()}function $(){L.clear(),V()}function J(){A.left=L.has("left"),A.right=L.has("right"),A.brake=L.has("brake")||z.size>0,se.classList.toggle("cr-pressed",A.brake)}function ye(we,Ue="",nt=.83){_=we,w=Ue,C=f.clock+nt}function ee(we){switch(we){case"land":e.sound("tap");break;case"boost":ye("Turbo !","hot",.55),e.sound("turbo");break;case"gap":ye(i("Trop lent pour le saut","Too slow to jump"),"bad",.95),e.sound("hit");break;case"edge":ye(i("Sortie de piste","Off track"),"bad",.95),e.sound("hit");break;case"jump":ye(i("En vol !","Airborne!"),"hot",.56);break;case"check":{let Ue=f.times[f.check],nt=c[l]?.times[f.check],xt=nt?(Ue<nt?"−":"+")+ri(Ue-nt).toFixed(3)+" s":Ys(Ue);ye("CP 0"+f.check+" · "+xt,"",.9),e.sound("good");break}case"finish":$(),f.oldBest=c[l]?.best,r&&(!f.oldBest||f.clock<f.oldBest)&&(c[l]={best:f.clock,path:f.path,times:f.times},ke()),x="done",P(),e.sound("win"),e.score(f.score);break}}function he(){tt(ie,Ys(f.clock)),tt(ge,String(Kn(f.v*3.6)));let we=String(f.boost>0);le.dataset.hot!==we&&(le.dataset.hot=we),tt(Ee,`${i("Portes","Gates")} ${f.check}/${u.checks.length-2}`);let Ue=c[l];tt(We,Ue?i("Record","Best")+" "+Ys(Ue.best):i("Or","Gold")+" · "+u.spec.medals[0]+" s"),N.style.transform="scaleX("+f.s/u.total+")";let nt=m.point(f.s);if(De.setAttribute("cx",nt[0]),De.setAttribute("cy",nt[1]),d&&Nl(Ue,f.ticks,Me)){let[bn,hn]=m.point(Me.s);Re.setAttribute("cx",bn),Re.setAttribute("cy",hn),Re.setAttribute("visibility","visible")}else Re.getAttribute("visibility")==="visible"&&Re.setAttribute("visibility","hidden");let xt="",tn="";if(f.clock<C)xt=_,tn=w;else{let bn=u.jumps.find(Zt=>Zt.pos>f.s&&Zt.pos<f.s+58),hn=u.bends.find(Zt=>Zt.s<f.s+40&&Zt.end>f.s+18);if(bn)tn="hot",xt=i("Saut","Jump")+" · "+Kn(bn.pos-f.s)+" m";else if(hn){let Zt=hn.sign>0?i("Droite  ››","Right  ››"):i("‹‹  Gauche","‹‹  Left"),es=hn.tight&&f.v>49;tn=es?"hot":"",xt=es?i("Freine","Brake")+" · "+Zt:Zt}else u.total-f.s<85&&(xt=i("Arrivée","Finish")+" · "+Math.ceil(u.total-f.s)+" m")}tt(ae,xt),ae.dataset.kind!==tn&&(ae.dataset.kind=tn)}function ve(){$(),f=Dl(u),x="race",b=0,y=performance.now(),ye(i("Partez !","Go!"),"hot",.56),P(),he(),e.sound("tap")}function re(){x==="race"&&($(),x="pause",P())}function fe(){x==="pause"&&(x="race",y=performance.now(),P())}function Te(){x!=="race"||f.respawn||(Ul(f),ye(i("Reprise","Recovered")),e.sound("tap"))}function Ie(we){let Ue=we.target.closest("button[data-act]");if(Ue)switch(Ue.dataset.act){case"next":case"world":case"pick":{if(s)break;let nt=Ue.dataset.act==="next",xt=nt?(l+1)%Pi.length:Ue.dataset.act==="world"?3*Number(Ue.dataset.world)+u.level:Number(Ue.dataset.level);x="menu",je(xt),ke(),P(),e.sound("tap"),we.detail||te.querySelector(nt?".cr-primary":`[data-act="${Ue.dataset.act}"][aria-pressed=true]`).focus({preventScroll:!0});break}case"menu":x="menu",je(l),P();break;case"reset":ve();break;case"check":Te();break;case"pause":re();break;case"resume":fe();break;case"ghost":d=!d,ke(),P(),e.sound("tap");break}}let xe={ArrowLeft:"left",KeyQ:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowDown:"brake",KeyS:"brake",Space:"brake"};function Ve(we){if(we.defaultPrevented||we.code==="Escape"&&n.classList.contains("is-full")||document.querySelector("dialog[open]")||we.ctrlKey||we.altKey||we.metaKey||/INPUT|SELECT|TEXTAREA/.test(we.target.tagName))return;let Ue=we.code;if(xe[Ue]&&x==="race"){we.preventDefault(),L.add(xe[Ue]),J();return}we.repeat||(Ue==="KeyP"||Ue==="Escape"?x==="race"?re():fe():Ue==="KeyC"?Te():(Ue==="KeyR"||(Ue==="Enter"||Ue==="Space")&&x!=="race"&&we.target.tagName!=="BUTTON")&&(we.preventDefault(),x==="pause"&&Ue!=="KeyR"?fe():ve()))}function G(we){xe[we.code]&&(L.delete(xe[we.code]),J())}function pe(we){x!=="race"||we.button!==0||(we.preventDefault(),z.add(we.pointerId),se.setPointerCapture(we.pointerId),J())}function _e(we){z.delete(we.pointerId)&&J()}let Le=!0;function ue(we){if(!p){if(Le&&(Ke.resize(),Le=!1),x==="race"&&document.querySelector("dialog[open]")&&re(),x==="race"){for(b+=jn((we-y)/1e3,0,.2);b>=nn&&!f.done;)au(f,A,ee),b-=nn;f.done||he(),v=!0}v&&(Ke.race(f,x==="race"?b/nn:1,d&&x==="race"?c[l]:null,x==="menu"),v=!1),y=we,g=requestAnimationFrame(ue)}}let oe=new AbortController,Ce={signal:oe.signal},Xe=matchMedia("(any-pointer:coarse),(max-width:760px)"),gt=()=>X.classList.toggle("cr-hands",Xe.matches||navigator.maxTouchPoints>0);Xe.addEventListener("change",gt,Ce),gt(),X.addEventListener("click",Ie,Ce),se.addEventListener("pointerdown",pe,Ce);for(let we of["pointerup","pointercancel","lostpointercapture"])se.addEventListener(we,_e,Ce);window.addEventListener("keydown",Ve,Ce),window.addEventListener("keyup",G,Ce),window.addEventListener("blur",re,Ce),window.addEventListener("resize",V,Ce),document.addEventListener("fullscreenchange",V,Ce),document.addEventListener("visibilitychange",()=>{document.hidden&&re()},Ce);let lt=new ResizeObserver(()=>{v=!0,Le=!0});return lt.observe(H("canvas")),je(l),P(),ue(performance.now()),()=>{p=!0,cancelAnimationFrame(g),oe.abort(),lt.disconnect(),$(),j.destroy()}}var{sin:zl,cos:A0,abs:Ms,min:Zr,max:Zs,exp:C0,round:Qs,floor:Hl,PI:hu}=Math,D_=hu*2,wt=1/120,R0=12,du=6,uu=3600,Gl=(n,e,t)=>Zr(t,Zs(e,n)),Yr=(n,e,t)=>n+(e-n)*t;function Fn(n,e,t){let i=[],s=[],r=[],a=[],o=0;for(let[c,l=0,d,h,u]of t){i.push([c,l]),u&&s.push(o);let f=o+Qs(c*.44);h&&r.push([f,h]),d!=null&&a.push([h?f-44:o+Qs(c*.55),d]),o+=c}return{name:n,medals:e,road:i,checks:s,jumps:r,pads:a}}var ai=[{name:["Aube alpine","Alpine dawn"],medals:[22,27,37],road:[[122],[123,68],[226],[135,-72],[128,-58],[198],[121,54],[167]],checks:[242,714,1044],jumps:[[356,32],[822,36]],pads:[[62,0],[298,4],[508,-5],[768,-4],[985,4],[1110,-4]]},{name:["Ligne de crête","Ridgeline"],medals:[29,34,47],road:[[92],[108,-68],[104,60],[191],[132,85],[117,-88],[208],[135,-87],[103,66],[210],[110,56],[88]],checks:[307,742,1190],jumps:[[405,39],[858,41],[1298,43]],pads:[[52,-5],[250,4],[365,-5],[557,5],[818,4],[993,-6],[1140,5],[1253,-5],[1462,6]]},{name:["Zénith","Zenith"],medals:[37,44,56],road:[[106],[146,99],[117,-88],[209],[142,-105],[113,76],[203],[146,100],[147,-93],[185],[144,-98],[214],[119,84],[100]],checks:[373,834,1336,1663],jumps:[[480,46],[944,45],[1433,46],[1770,49]],pads:[[65,6],[181,4],[313,-5],[442,5],[657,-6],[783,6],[900,-6],[1119,5],[1260,-6],[1392,6],[1581,-6],[1726,6],[1961,-5]]},Fn(["Mirage","Mirage"],[22,27,37],[[254,0,0,32],[130,-51,-4],[124,0,0],[174,94,4,0,!0],[206,0,2,38],[112,45],[116,-46,-4,0,!0],[112,0,0]]),Fn(["Les Méandres","River bends"],[30,36,47],[[116,0,4],[150,92,5],[120,-64],[123,72,5],[213,0,-4,41,!0],[173,-107,-5],[115,62,4],[106,-51],[224,0,3,44,!0],[138,89,6],[132,-66,-5],[154,0,-3,0,!0]]),Fn(["Mesa rouge","Red Mesa"],[37,44,55],[[128,0,-5],[207,-138,-6],[110,56,4],[222,0,6,46,!0],[134,85],[130,-84,-6],[181,125,6],[230,0,-5,50,!0],[168,-111,-6],[126,-75],[200,0,5,45,!0],[116,71,5],[158,0,-6]]),Fn(["Baie électrique","Electric bay"],[25,30,39],[[130,0,-2],[172,-75,-4],[135,-55],[272,0,0,35,!0],[100,39,4],[135,56],[131,58,4,0,!0],[112,-44,-4],[202,0,-2,36]]),Fn(["Orbital","Orbital"],[33,39,50],[[110,0,0],[182,110,5],[116,53],[228,0,5,42,!0],[141,82,6],[135,80],[233,0,-5,39,!0],[184,-116,-6],[112,56,4],[218,0,2,45,!0],[142,-68,-6],[106,0,0]]),Fn(["Minuit zéro","Midnight zero"],[38,45,57],[[110,0,5],[105,60,5],[117,-74,-5],[112,65],[196,0,-6,48,!0],[110,-72,-6],[122,83,5],[119,-75,-5],[229,0,5,47,!0],[165,108,5],[116,-78,-6],[101,56],[214,0,6,50,!0],[116,69,6],[109,-64,-5],[142,0,0]]),Fn(["Caldeira","Caldera"],[26,31,42],[[110,0,2],[156,64,4],[142,63],[222,0,3,36,!0],[164,75,4],[140,59],[202,0,-3,38,!0],[118,-47,-4],[210,0,0,34]]),Fn(["Pluie de cendres","Ashfall"],[31,38,49],[[114,0,-3],[139,-80,-4],[118,71,5],[202,0,5,42,!0],[198,0,0,45],[165,-101,-5],[115,64],[122,-69,-6],[210,0,-4,40,!0],[201,0,4,46],[153,97,5,0,!0],[110,0,-3]]),Fn(["Éruption","Eruption"],[44,52,68],[[220,0,4,39],[143,94,6],[112,-66,-5],[214,0,-6,49,!0],[170,-120,-5],[123,83,6],[195,0,5,45,!0],[206,0,-3,50],[144,97,5],[118,-79,-6],[117,74],[208,0,6,47,!0],[178,-125,-6],[124,77,5],[119,-75,-6],[232,0,0,51,!0]])],Qr=[Fn(["Ligne de crête","Ridgeline"],[45,54,67],[[664,0,0,95],[304,49,4],[214,0,-1],[325,-63,-4],[712,0,-3,108,!0],[322,-54,-5],[212,0,2],[365,74,4],[772,0,3,121,!0],[268,0,-1]]),Fn(["Aiguille rouge","Red spire"],[49,58,74],[[212,0,3],[322,-66,-4],[728,0,-4,102,!0],[303,68,4],[233,33,1],[763,0,4,126,!0],[342,-89,-5],[241,0,-2],[298,-47,-3],[735,0,-5,119,!0],[363,92,4],[248,0,2]]),Fn(["Arc électrique","High voltage"],[55,65,84],[[715,0,-5,108],[283,63,4],[228,-38,-4],[804,0,3,121,!0],[332,-95,-4],[258,0,-3],[334,84,5],[736,0,-2,119,!0],[316,81,4],[302,-79,-4],[752,0,2,130,!0],[238,0,-3]]),Fn(["Au-delà du cratère","Escape velocity"],[62,73,91],[[228,0,4],[266,46,3],[734,0,4,114,!0],[315,-92,-5],[246,-49,-4],[814,0,-3,123,!0],[349,101,5],[766,0,3,134,!0],[293,78,4],[242,0,-1],[323,-97,-3],[862,0,-5,138,!0],[275,58,2],[263,0,-3]])];function xi(n,e=1){let t=n>=12,i=t?[0,1,1,2][n-12]:n%3,s=t?n-12:Hl(n/3),r=t?Qr[n-12]:ai[n],a=r.road.reduce((v,y)=>v+y[0],0),o=[],c=a+221,l=new Float64Array(c),d=new Float64Array(c),h=new Float64Array(c),u=new Float64Array(c),f=new Float64Array(c),m=0;for(let[v,y=0]of r.road){let b=t?53:25,_=y*e*hu/180/(v-b);y&&o.push({s:m,end:m+v,sign:Math.sign(_),tight:Ms(_)>.013});for(let w=0;w<v;w++)l[m++]=_*Zr(1,w/b,(v-w)/b)}for(let v=1;v<c;v++){d[v]=d[v-1]+.5*(l[v-1]+l[v]);let y=.5*(d[v-1]+d[v]);h[v]=h[v-1]+zl(y),u[v]=u[v-1]+A0(y),f[v]=3.4*zl(v*.019)+1.55*zl(v*.038)}let x=r.pads.map(([v,y])=>({pos:v,x:y*e})),g=r.jumps.map(([v,y])=>({pos:v,end:v+y})),p=[0,...r.checks,a];if(t)for(let v of g){let y=x.find(b=>b.pos===v.pos-44);y&&(y.pos=v.pos-134)}return{index:n,hyper:t,spec:r,total:a,curve:l,wx:h,wz:u,heading:d,elevation:f,bends:o,checks:p,jumps:g,pads:x,level:i,world:s}}function Ne(n,e){let t=Hl(e);return t<0?n[0]:Yr(n[t],n[t+1],e-t)}function Qa(n){return{track:n,s:0,x:0,v:0,dx:0,turn:0,air:0,vy:0,boost:0,clock:0,ticks:0,done:!1,missed:0,falls:0,respawn:0,check:0,times:[0],pads:0,path:[],recordable:!0,score:0,medal:-1,prevS:0,prevX:0,prevAir:0}}function lu(n){if(n.recordable){if(n.path.length>=uu*3){n.recordable=!1,n.path.length=0;return}n.path.push(Qs(n.s*100),Qs(n.x*100),Qs(n.air*100))}}function ea(n){n.done||(n.s=n.prevS=n.track.checks[n.check],n.v=n.check?24:0,n.braking=!1,n.x=n.prevX=n.turn=n.air=n.prevAir=n.vy=n.dx=n.boost=n.respawn=0)}function Ol(n,e,t){n.respawn=.95,n.missed=t,n.falls++,n.boost=0,e(t)}function fu(n,e){return Gl(Qs(8e5+n.level*3e4+(n.spec.medals[0]-e)*12e3),1,999999)}function eo(n,e){return n.spec.medals.findIndex(t=>e<=t)}var L0=()=>{};function to(n,e,t=L0){if(n.done)return;if(n.ticks%du===0&&lu(n),n.clock=++n.ticks*wt,n.prevS=n.s,n.prevX=n.x,n.prevAir=n.air,n.respawn>0){n.respawn=Zs(0,n.respawn-wt),n.respawn||ea(n);return}let i=n.track,s=Gl((e.steer||0)+ +!!e.right-+!!e.left,-1,1);n.turn=Yr(n.turn,s,1-C0(-wt*16)),n.boost=Zs(0,n.boost-wt);let r=n.braking=e.brake&&!n.air,a=n.race,o=a?r?0:Math.min(e.targetSpeed??(i.hyper?170:99),(n.boost?a.nitro:a.top)+(n.tow||0)*4.7):r?21:n.boost?74:54,c=a?r?a.brake:n.air?1.5:e.coast?2.36+n.v*.052:n.v>o?13:n.boost?i.hyper?39:31:a.power:r?43:n.air?1.5:n.boost?31:n.v>o?12:19;n.v+=Gl(o-n.v,-c*wt,c*wt),a&&!n.air&&(n.v=Zs(0,n.v-Math.max(0,Math.abs(n.dx)-4.5)*.49*wt));let l=Ne(i.curve,n.s);if(n.air)n.dx+=(i.hyper?n.turn*9.5-1.42*n.dx:n.turn*9-.57*n.dx)*wt,n.vy-=24*wt,n.air=Zs(0,n.air+n.vy*wt);else{let u=a?n.turn*a.grip*(r?1.2:1)*Zr(1,n.v/20)-l*n.v*n.v*(.412+i.level*.042):n.turn*(r?37:30)*Zr(1,n.v/20)-l*n.v*n.v*(.41+i.level*.064);n.dx+=(u-n.dx*(r?2.54:1.88))*wt}n.x+=n.dx*wt;let d=n.s;if(n.s+=n.v*wt*(1-34e-5*n.dx*n.dx)/(1-n.x*l),a&&Ms(n.x)>10.94&&!n.air){let u=Ms(n.dx);n.x=Math.sign(n.x)*10.92,n.dx=-Math.sign(n.x)*Zs(1.33,u*.34),n.v*=u>4?.66:.855,n.ticks>=(n.wallUntil||0)&&(n.hits++,t("contact"),n.wallUntil=n.ticks+42),n.boost=0}else if(Ms(n.x)>R0+.65&&!n.air){Ol(n,t,"edge");return}for(let u of i.jumps)if(d<u.pos&&n.s>=u.pos&&(n.air=i.hyper?7.8:3.2,n.vy=i.hyper?15.6+.067*n.v:9+.042*n.v,t("jump")),!n.air&&n.s>=u.pos&&n.s<u.end){Ol(n,t,"gap");return}if(!n.air&&n.prevAir){if(a&&Ms(n.x)>11.6){Ol(n,t,"edge");return}t("land")}for(let u of i.pads)d<u.pos&&n.s>=u.pos&&Ms(u.x-n.x)<3.65&&!n.air&&(n.boost=i.hyper?2.36:1.38,n.pads++,t("boost"));let h=i.checks[n.check+1];if(n.s>=h){let u=n.clock-wt*(n.s-h)/(n.s-d);n.times.push(u),n.check++,n.s>=i.total?(n.clock=u,n.done=!0,n.s=i.total,n.score=fu(i,u),n.medal=eo(i,u),lu(n),t("finish")):t("check")}}function Vl(n,e,t){if(!n?.path?.length||e*wt>n.best)return!1;let i=e/du,s=Hl(i)*3,r=Zr(s+3,n.path.length-3);return s>r?!1:(t.s=Yr(n.path[s],n.path[r],i%1)*.01,t.x=Yr(n.path[s+1],n.path[r+1],i%1)*.01,t.air=Yr(n.path[s+2],n.path[r+2],i%1)*.01,!0)}function er(n,e){return n&&Number.isFinite(n.best)&&n.best>0&&Array.isArray(n.times)&&n.times.length===e.checks.length&&n.times.every(Number.isFinite)&&Array.isArray(n.path)&&n.path.length<=uu*3&&n.path.length%3===0&&n.path.every((t,i)=>Number.isInteger(t)&&(i%3===0?t>=0&&t<=e.total*100:Ms(t)<=4800))}var k0={route:xi,launch:Qa,step:to,back:ea,score:fu,medal:eo,replay:Vl,valid:er,count:ai.length};var ta="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",{min:ql,max:mu,round:tr,floor:so,abs:U_,ceil:P0}=Math,Ss=(n,e,t)=>ql(t,mu(e,n)),nr=4;function pu(n){let e=Ss(tr(n),0,4095);return ta[e>>6]+ta[e&63]}var no=(n,e)=>ta.indexOf(n[e]),io=(n,e)=>no(n,e)*64+no(n,e+1);function gu(n){if(n.respawn)return;let e=so(n.s/nr)*6;if(e===n.log.length){let t=+!!n.braking+2*+(n.air>0)+4*+(n.boost>0)+8*+(n.tow>.35)+16*+(n.controller.coast===!0);n.log+=pu(2048+n.x*100)+pu(n.v*20)+ta[Ss(tr(31.5+31.5*n.turn),0,63)]+ta[t]}else e+6<n.log.length&&(n.log=n.log.slice(0,e))}function Wl(n,e,t=!1){return typeof n!="string"||n.length>6*(1+so(e.total/nr))||n.length%6||/[^A-Za-z0-9_-]/.test(n)||t&&n.length<6*P0(e.total/nr)?"":n}function Es(n,e){return!n||n.v!==1||n.course!==e.index||!Number.isInteger(n.car)||n.car<0||n.car>7||!Number.isInteger(n.ms)||n.ms<1e3||n.ms>36e5||!Wl(n.samples,e,!0)?null:{v:1,course:e.index,car:n.car,ms:n.ms,samples:n.samples}}function xu(n){let e=n.player;return e.done?Es({v:1,course:n.track.index,car:e.model,ms:tr(e.clock*1e3),samples:e.log},n.track):null}function na(n,e){let t=Ss(so(e/nr)*6,0,n.length-6),i=no(n,t+5);return{x:(io(n,t)-2048)*.01,v:io(n,t+2)*.05,turn:no(n,t+4)/31.5-1,brake:!!(i&1),air:!!(i&2),boost:!!(i&4),tow:!!(i&8),coast:!!(i&16)}}function I0(n,e){let t=Ss(e/nr,0,n.length/6-1),i=so(t)*6,s=io(n,i),r=io(n,ql(i+6,n.length-6));return(s+(r-s)*(t%1)-2048)*.01}function vu(n){let e=[];for(let t=0;t<n.samples.length;t+=6){let i=t/6*nr,s=na(n.samples,i);e.push([i,tr(s.x*100),tr(s.v*100),tr(s.turn*1e3),+s.brake,+s.air,+s.boost,+s.tow,+s.coast])}return{game:"Chrono Rush",...n,columns:["m","offset_cm","cm_per_s","steering_1000","brake","airborne","boost","draft","coast"],rows:e}}function bu(n,e){let t=e.tape.samples,i=na(t,n.s),s=na(t,n.s+mu(8,n.v*.24)),r=i.brake?ql(i.v,s.v):i.v;return e.taughtBrake=+(i.brake&&n.v>r-2&&!n.air),e.taughtSpeed=Ss(r+1.6,32,n.race.nitro),e.taughtTurn=i.turn,Ss(I0(t,n.s+n.v*.42)+.11*Ss((s.x-i.x)*3,-6,6),-8.74,8.74)}var{abs:Bt,min:Ts,max:Un,sqrt:D0}=Math,Cn=(n,e,t)=>Un(e,Ts(n,t)),ia=[[74,96.2,23.2,38.2,51,1.04],[72,96.85,24,40,52,.94],[75.8,95.54,22.7,37,51.3,1.07],[75,95.39,25.1,36.7,50,1.13],[73,96.6,23.8,39,51.7,1.01],[83,105,25.5,40.5,52.8,.9],[95,123,27.7,42,55,1.19],[110,149,29.3,46,57,1.06]].map(([n,e,t,i,s,r])=>({top:n,nitro:e,power:t,grip:i,brake:s,mass:r}));function yu(n,e,t,i){let s=n.brain,r=n.track,a=n.race,o=s.difficulty,c=n.id===4||n.id===5&&o>0||n.id===3&&o===2,l=c||o===2&&n.id===2,d=n.v,h=n.s,u=Ne(r.curve,h+Ts(11,d*.072)),f=.412+.042*r.level,m=r.jumps.find(T=>T.pos>=h&&T.pos-h<Un(144,d*2.7));if(n.ticks>=s.next){let T=Un(93,d*(1.34+.09*o)),S=r.pads.find(se=>se.pos>h&&se.pos-h<T);S&&S.pos!==s.lastPad&&(s.lastPad=S.pos,s.rand()<(c?[.08,.045,0]:[.25,.084,.003])[o]&&!m&&(s.skip=S.pos));let M=S&&s.skip!==S.pos,k=Ne(r.curve,h+d*.54),B=Ne(r.curve,Ts(r.total,h+d*1.5)),I=Cn((u*860+k*1040-B*365)*s.line+s.bias,-6.8,6.8),O=M?Ne(r.curve,S.pos+d*.49)*1380:0,U=Cn(k*1700,-7.35,7.35),A=M?Cn((O-S.x)*.46,-1,1)*[.76,1.31,1.94][o]:0,z=n.air?s.target*.77:M?S.x+A:m?s.bias*2.73:I;if(l){let se=M?Ne(r.curve,S.pos):0;M?z=Cn(Bt(se)>.001?se*1920:S.x*.71,S.x-2.33,S.x+2.33):n.air?z=Cn(Ne(r.curve,h+d*1.1)*1050,-4,4):m?z=Cn(n.x*.77,-4,4):z=Bt(k)>7e-4?U:Cn(n.x*.87+s.bias*.2,-6.5,6.5)}let L=o&&e.find(se=>se!==n&&!se.respawn&&!se.air&&!se.done&&se.s>h+6&&se.s<h+29&&se.v>d-5&&Bt(se.x-n.x)<5.3);L&&!m&&!n.air&&!M&&(!l||Bt(k)<.003)?z=Cn(L.x+L.dx*.28,-7,7):l&&M&&o===2&&!n.air&&e.find(j=>j!==n&&j.s<h-5&&j.s>h-19&&j.v>d-3&&Bt(j.x-n.x)<3.15)&&Bt(z-S.x)>.6&&(z=z*.46+S.x*.54);let D=1/0,H=z,X=M?"boost":"line",te=-1,de=e.filter(se=>se!==n&&!se.respawn&&!se.rejoin&&!se.done&&Bt(se.s-h)<82),be=[z,n.x,s.target,-7.55,-4.58,-1.7,1.7,4.58,7.55];M&&be.push(S.x-2.6,S.x+2.6);for(let se of be){let j=Cn(se,-8.32,8.32),ie=Bt(z-j)*(l?1.57:M?.67:1.04)+Bt(j-n.x)*.18+Bt(j-s.target)*.16;if(M){let ae=Bt(j-S.x);ae>3.18?ie+=c?26:9:ae<2.8&&(ie-=1.4)}let le=M?"boost":"line",ge=-1;for(let ae of de){let Ee=ae.s-h,We=ae.v-d,N=Cn(-Ee/(We||.001),.32,1.23),Ke=Bt(Ee+We*N);if(Ke>13)continue;let De=ae.x+Cn(ae.dx*N*.36,-3.3,3.3),Re=n.x+(j-n.x)*Ts(1,N*1.12),Me=Bt(Re-De),tt=o===2?2.9:3.04;Ke<9.5&&(ie+=Un(0,tt-Me)*(9.5-Ke)*1.48),Ee>5.6&&Ee<17&&We>-2.7&&We<5.7&&o===2&&Ke>7.5&&(ie-=Un(0,2.4-Me)*1.02),Ee>0&&We<-.53&&Bt(n.x-ae.x)<3.86&&!(o===2&&Ke>7.5)?(ie+=Un(0,3.13-Bt(j-De))*3.27,Bt(j-De)>2.12&&(le="pass",ge=ae.id)):Ee<0&&Ee>-12&&We>1.3&&o>0&&!M&&!n.air&&(ie+=Bt(j-I)*.36,Bt(j-I)<2.1&&(le="defend",ge=ae.id))}ie<D&&(D=ie,H=j,X=le,te=ge)}n.ticks<213&&(H=n.x),m&&m.pos-h<Un(41,d*.64)&&(H=Cn(H*.67,-4.2,4.2)),s.target=H,s.decision=X,s.rival=te,s.turnError=(s.rand()-.5)*[.089,.046,.017][o],s.next=n.ticks+s.think}let x=l?a.nitro>100?.218:n.id===5?.12:0:.33,g=o===2?1:o===1?1-(1-s.pace)*x:l?1:s.pace,p=(a.nitro+4.7*n.tow)*g;if(!n.air&&!m)for(let T=9;T<=Ts(r.total-h,Un(128,d*2.29));T+=12){let S=Bt(Ne(r.curve,h+T));if(S<8e-4)continue;let M=a.grip*(.843+s.risk*.125+o*.074),k=D0(M/(f*S)+Un(0,T-d*.126)*1.66*a.brake);p=Ts(p,k)}let v=i(n,e,s.target)-n.x,y=Bt(n.x+n.dx*.41)>9.86,b=m&&m.pos-h<Un(143,d*1.62);if(!m&&!n.air)for(let T of e){let S=T.s-h;T===n||S<=0||S>15||T.done||T.rejoin||T.respawn||Bt(T.x-n.x)>2.24||S<5.4+Un(0,d-T.v)*.32&&(p=Ts(p,Un(25,T.v-1.6)))}b&&(p=Un(p,75));let _=!n.air&&(d>p+4||y&&!b&&d>45),C=(u*d*d*f+Cn(v*(8.1+o),-31,31)-n.dx*(3.52+o*.23))/(a.grip*(_?1.2:1));return t.steer=Cn(n.air?(v*1.8-n.dx*1.4)/9.5:C+s.turnError,-1,1),t.targetSpeed=p,t.brake=_,s.cap=p,_&&(s.decision="brake"),n.tow>.44&&s.decision==="line"&&(s.decision="tow"),t}var jl=[["HIKLLLLKJIHGGFFDCBBBBBCDEFFGGIIHGFFFFFF","HIKLLLLKJIHGGFECBBBBBBCDEFFGHIIHGGEEEEE","IIKLLLLKJIHGGFFDDDCBBBCDEEGGHIIHHFEEEEE","HIKLLLLKJIHGGGEDDDCBBBCDEEGGHIIHHFEEEEE","HIKLLLLKJIHGGFECBBBBBBCDEFFFHIJIHFFFFFF"],["BBBBDEHHGFFFHHJJJIGCDDFGHHFFFDDDFHIIGFEGGHIIKLLLLL","BBBBDEHHGFFFHHJJKIHEEEEGHHGEEEDEGHIIGFEGGIIIKLLLLL","BBBCCFHJJJJKKLLLLLIEEEEHHHGEEEEEEIIIHFEGGHHJKLLLLL","CCCCEFIKKKLLLLLLLJHEEEEHHHGFFDDFFJKKKKKKKLLLLLLLLL","CBBBDEHHGFFFHHJJJJHDEEEGHHFFFDDDGHIIGFEGHHIIKLLLLL"],["LLLLLLLDCCCGIIGGEECCEHKKKKKKKKLLLLJIFEEEGHJHGFEDDEEHIJJKLLLLLLLLLL","LLLLLJHEDDDHIHGGFDCCEEIIIGFDFGHIJJIHFDDDGGIKHGGEDDFHIJKKLLLLLLLLLL","KKKMKKKDDDDHIHHFFDCCFILLLLKKKKLLLLKJFFFFHHJGGFDDDDDHIJJKKKLKBACBBB","KKKMMMMDCCCGIIGGEECCFHLLLLJJKKLLLLJJFEEEGHJGGEECCCCGIJJKKLLJDBCCCC","LLLLLLIEDDDHIHGGFDCCDFJJJJJJKKLLLLLJGFFFGHJHGFEDDDFGIJJKLLLLLLLLLL"],["GGFEEECBBCCEFGHIJKLLJJJJKKKKKIHFEEEFFFF","GFEDDCCBBCDEEGHIKKMLKJJJKKKKKIHFEEEFFFF","GFEDDCCBBCDEFGGJKLLLJJJJKKKKKIHFEEEFFFF","GFEDDCCBBCDEFGHIJJKKJJJKKKKKKIHFEEEFFFF","GFEDDCCBBCDDFGHIJKLLKJJKKLLLLJIGEEEFFFF"],["KKLLLLJIHHIJLLKIEDDDCBBBBCEGHHFEEFGHIJJKKLLLJHFEDDDDDDDD","KKLLLLKJHGIJLLLKKJIHGFDBBCEGHHFEDEFGHIJJLLLLJHFEDDDDDDDD","KKLLMMMJIIIKLLJIECDCBBBBBCDGHHFEEEGGHIIJKLLLJHFEEEEEEEEE","KKLLLLJIGGIJLLJIEDDDCABBBCDGHHFEEEFGHIIJKLLLJHFEEEEEEEEE","KKLLLLKJHHIJLLJIEEDDBBBBBCEGHHFEDEFGHIJJLLLLJHFEDDDDDDDD"],["CCCBABBCCFHIJJJKKKLLLLLJGEDFHIIIIHFEDCCCBBBBBBBBBCEIIJKLLLLLLLLLLL","CCBBBBACDFHIJJJKKKLLLLKIGEDFGIIIIIGEEDDBBBBBBBBBBDDJIJJKLLLLLLLLLL","BBBBAAACDGIJJJJKKKLLLLLIHEDGIKKKKKFEEDDBBBBBBBBACCEIIJKLLLLLLLLLLL","CCCBAAADDGIJJJKKKLLLLLLJGEDFHJJJJJFEDDCCBBBBBBBACCEIIJKLLLLLLLLLLL","BBBBBBBCDFHIJJJKKKLLLLLJHFDFHIIIIHGEEDCCBBBBBABBBCEHJJKLLLLLLLLLLL"],["DDCBBBCBBBBBBDDFFGHHIJKLLLLLLLLJIGFEEEEEEEEE","DDCBBBCBBBBBBDEFGHHIJJKLLLLLLLLJIGFEEEEEEEEE","DDCBBBCBBBBBBDEFGGHIIJKLLLLLLLLJIGEEEEEEEEEE","DDCBBBCBBBBBBDEFGGHIIJKLLLLLLLKJHGEEEEEEEEEE","DDCBBBCABBBBBDEFGGHHIJKLLLLLLLKJHGFEEEEEEEEE"],["HIKLLLLLLLLLLLLLLLLLLLLLLLLLKJIHGFEDBBBDEHHHGGFFEEEDBBBDEFFF","HIKLLLLLLLLLLLLLLLLLLLLLLLLLKJIHHFEDBBBDFGIIHGFFFEEDBBBDEFFF","HIKLLLMLLLLLLLLLLLLLLLLKMMMLKJIHGFEDBBCEEHHHGGFFEEDDBBBDEFFF","HIKLLLLLMLLLLLLLLLLLLLLKMMMLKJIHGFEDBBCEEHHHGGFEEEDDBBBDEFFF","HIKLLLLLLLLLLLLLLLLLLLLLLLLKJDBCCCBBBBBCEGHIHGGFFEEDBBBDEFFF"],["LLLKKIEEEILLLKJIHHFECEFHHHECCCEHLJKKLLLLLKIGGIKLLLLLLLLLLLJHEEEFFFFFF","KKKKIIFEEHKKKJIHGGFDCEFHHFECBCDILJLLLLLLLKIGGIKLLLLLLLLLLLJIFFFFFFFFF","LLLLJIEEEILLLIIHHGFECEFIIIECCDEIJJKKLLLLLKIGGGKLLLLLLLLLLLJHEEEFFFFFF","LLLLJIEEEJLLLJIHGGFECEFIIIECCDEIJJKKLLLLLKIGGGKLLLLLLLLLLLJHEEEFFFFFF","LLLLJJEEEILLLKJIHHFEDEFHHFECCDEHKJKKLLLLLJIGGIKLLLLLLLLLLLJIFFFFFFFFF"],["JJLLLKLLLLLLKJKKLLLLLKLLLLKJIGFEDDBBCBDEFFFFFF","JJLLLKMLLLLLKJKKLLLLLKLLLLLJIGFEDDBBCCEEFFFFFF","JJLLLKLLLLLLKJKKLLLLLKLLLLKJIGFEDDBBCCEEFFFFFF","JJLLLKLLLLLLKKKKLLLLLKMLLLKJIGFEDDBBCDEEFFFFFF","JJLLLKLLLLLLKJKKLLLLLKLLLLLJIGFEDDBBCCEEFFFFFF"],["DCBBBDEHHHHIIHHHGGFFEEEDBBBDEFFDDBBBCDDEFFGHIJJLLLLLLLLLLL","DCBBBDEHHIIIHHHGGGGFFEEDCBBDEFFEDBBBCDDEFFGHIJJKLLLLLLLLLL","DCBBBDEHIIIIIHHHHGGGFFFDBBBCDFFDCBBBCDDEFFGHIJJLLLLLLLLLLL","DCBBBDEHIIIIIHHHGGFFEEDDBBBCDFFECBBBCDEEGGGHIJJLLLLLKJGGGG","DCBBBDEHHIIIHHHHHGGFFEEECBBDEGGEDBBBCDDEFFGHIJJLLLLLLLLLLL"],["IIKKKLLLLJHEEEEDDCCBBBBBDEHIIIIIHHGGFGHHIIJLLJJGGGIKLLKJIHGGFEDCCDGIIGDCCCEFFFFFFF","KKKKLLLLLKHFEEDDCCBBBBBBCEHIIIIIHHGGFGHHIIJLLLJEDDHKKKKJIHGGFECCCEGHHIDCCCEFFFFFFF","JJLKLLLLLJHFFFEEDDCBBBBBDDIIIIIIHHHGFGHHIIJKKIIDEEJMMMKJIHGFFEEDEFHJHGDCCCEFFFFFFF","JLLLLLLLLJHFFFFEDDCBBBBBDDIIIIIIHHGGFGHHIIJLKJIDDDJMMMKJIHGFEEEDDFHJHGDCCCFFFFFFFF","JKKKLLLLLJHEEEDDCCBBBBBBCDIIIIIIHHHGFGHHIJJLLKJFGGIJLLLKJIHGFECCDEGIIGEDDDEFFFFFFF"]];var{abs:st,max:Ut,min:Qt,exp:U0,floor:Mu,sqrt:_u}=Math,sn=(n,e,t)=>Qt(t,Ut(e,n)),vi=(n,e,t)=>n+(e-n)*t,ao=[{top:57.6,nitro:76,power:19.2,grip:31.6,brake:43.2,mass:1.04},{top:55.6,nitro:75,power:20.3,grip:34.1,brake:45.1,mass:.94},{top:59.4,nitro:78,power:18.3,grip:30.3,brake:43.3,mass:1.07},{top:58.3,nitro:77,power:21.1,grip:29.2,brake:39.7,mass:1.13},{top:56.15,nitro:75.5,power:19.7,grip:32.8,brake:45.6,mass:1.01},{top:62.6,nitro:81,power:21.7,grip:34.6,brake:45.8,mass:.9},{top:66.75,nitro:85,power:24.3,grip:33.7,brake:47.2,mass:1.19},{top:70.5,nitro:90,power:26.7,grip:36.4,brake:48,mass:1.06}],sa=["","Mika","Sol","Naya","Jules","Rin"],N0=[[1,.95,1,1],[.99,.74,-1,.91],[1,.93,1,.41],[.968,.59,-1,1.12],[1,.83,-1,.81],[.978,.64,1,.59]];function Su(n,e,t=4837){let[i,s,r,a]=N0[n],o=(t^(n+1)*7168641)>>>0,c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;return{difficulty:e,carry:!0,pace:1-(1-i)*[1.07,.66,.06][e]-[.017,.009,0][e],risk:s,side:r,line:a,rand:c,bias:c()*1.75-.875,get entropy(){return o},set entropy(l){o=l>>>0},next:0,target:0,cap:99,decision:"line",style:n,defendUntil:0,intent:0,until:0,cooldown:0,rival:-1,flank:0,lane:0,chosen:[],projections:[],skip:-1,maxBrake:0,turnError:0,think:[18,13,10][e],starts:[.076,.042,.024][e]*(.53+.67*c())}}function Kl(n,e){return(n.notes.charCodeAt(sn(Mu(e/32),0,n.notes.length-1))-71)*1.5}function Eu(n){let e=n.brain;e&&(e.difficulty===2||e.difficulty===1&&n.id===5||e.difficulty===0&&n.id===4&&n.track.level===0)&&(e.notes=jl[n.track.index]?.[n.model]??jl[n.track.index]?.[[1,4,0][n.model-5]])}function B0(n,e,t){let i=Ne(n.curve,e),s=Ne(n.curve,e+38),r=Ne(n.curve,e+72);return sn((i*390+s*119-r*215)*t.line+t.bias,-6.8,6.8)}var Xl=n=>n*n,Tu=[18,21,24],Jn=.094;function ro(n,e,t,i,s,r,a,o,c,l,d=!1){let h=n.track,u=n.race,f=Tu[e.difficulty],m=n.x,x=m,g=n.s,p=n.v,v=n.dx,y=n.air,b=n.vy,_=n.boost,w=n.turn,C=0,T=0,S=0,M=0,k=0,B=s.length,I=.412+.042*h.level;for(let O=0;O<f;O++){let U=(O+1)*Jn,A=Ne(h.curve,g),z=Ne(h.curve,g+5)*p*p*I,L=Qt(i+(_>0?u.nitro-u.top:0),_>0?u.nitro:u.top+2),D=i>u.top*e.pace-2.27&&e.carry,H=!y&&p>L+(D?32:7.5),X=H?u.brake:y?1.5:p>L?13:_>0?31:u.power;p+=sn(L-p,-X*Jn,X*Jn),_-=Jn;let te=r&&g>r.pos&&e.difficulty!==0,de=d?Kl(e,g):te?vi(t,o,.76):t,be=sn((z+(8.7+e.difficulty)*(de-x)-(3.52+e.difficulty*.18)*v)/(u.grip*(H?1.2:1)),-1,1),se=vi(w,be,.554);w=vi(w,be,.788),p=Ut(0,p-Ut(0,st(v)-4.5)*.49*Jn),y>0?(v+=(se*9-.57*v)*Jn,b-=Jn*24,y=Ut(0,y+b*Jn)):v+=(se*u.grip*(H?1.2:1)*Qt(1,p/20)-A*p*p*I-v*(H?2.54:1.88))*Jn,x+=v*Jn;let j=g;g+=p*Jn*(1-34e-5*v*v)/(1-x*A);let ie=st(x);if(ie>8.34){let le=Ut(0,ie-8.34);C+=le*le*(ie>10.23?24:1.2)}if(T+=.006*v*v+.027*st(se),a&&j<a.pos&&g>=a.pos){y=3.2,b=9+.042*p;let le=a.end-a.pos,ge=le/1.125+2.6;p<ge&&(C+=84+Xl(p-ge)*3)}if(r&&j<r.pos&&g>=r.pos){let le=st(x-r.x);T+=Qt(le,14)*.72*l,!y&&le<3.42&&(_=1.38,T-=(e.difficulty===2?78:55)*l)}for(let le=0;le<B;le++){let ge=s[le],ae=ge.s[O]-g;if(st(ae)>31)continue;let Ee=st(ge.x[O]-x),N=2.28+(O*.023+.37*(1-e.risk));if(Ee<N+1.4&&st(ae)<6.65){let Ke=Ut(0,N-Ee)*Ut(0,5.25-st(ae));C+=Ke*15+(N+1.4-Ee)*(6.65-st(ae))*.89}ae>0&&ae<16&&Ee<N&&(S+=.48*(16-ae)*(.92+e.risk)),ae>8&&ae<30&&Ee<1.53&&(k+=.24),ae<0&&ae>-6&&ge.ahead&&Ee>N&&(M+=e.risk*.46)}if(C>360)break}return T+=C*(1.84-e.risk)+S-M-k,T+=(e.intent===1?.4:e.intent===2?.32:.15)*Xl(t-o)+.42*st(t-m)+.24*st(t-e.target),T+=.035*Xl(t-e.target)*(C<10?1:0),T+=Ut(0,c-i)*1.9,T-=(g-n.s)*(.62+e.difficulty*.154),T}function z0(n,e,t){let i=0;for(let s of t){if(s===n||s.done||s.respawn||s.rejoin>0||s.s<n.s-35||s.s>n.s+83)continue;let r=e.projections[i];r||(r=e.projections[i]={s:new Float32Array(24),x:new Float32Array(24)}),r.ahead=s.s>n.s;for(let a=0;a<Tu[e.difficulty];a++){let o=(a+1)*Jn,c=Qt(o,.57),l=s.braking?-s.race.brake:s.boost?31:s.race.power,d=s.braking?16:s.boost?s.race.nitro:s.race.top,h=sn(d-s.v,-st(l)*c,st(l)*c),u=s.dx*(1-U0(-1.95*o))/1.95,f=sn(s.x+u,-10.65,10.65),m=Ne(s.track.curve,s.s+s.v*o*.5);r.s[a]=s.s+(s.v*o+h*(o-c*.5))/(1-f*m),r.x[a]=f}i++}return e.projections.length=i,e.projections}function O0(n,e,t,i,s,r){let a=n.ticks;if(!e.difficulty||a<300||n.v<25||n.air||n.respawn||n.rejoin||r&&r.pos-n.s<46)return e.intent=0,e.until=0,i;let o=t[e.rival];if(a<e.until&&o&&!o.respawn&&!o.rejoin&&!o.done){let f=o.s-n.s;if(e.intent===1&&f>-6.7&&f<24){let m=sn(o.x+e.flank*3.48,e.lane-1.6,e.lane+1.6);return vi(i,sn(m,-8.25,8.25),.8)}if(e.intent===2&&f<-6.4&&f>-26)return vi(i,e.lane,.75)}if(e.intent=0,e.until=0,s&&s.pos-n.s<36||a<e.cooldown)return i;let c,l,d=1.84,h=1.46,u=!1;for(let f of t){if(f===n||f.done||f.respawn||f.rejoin||f.air)continue;let m=f.s-n.s,x=n.v-f.v,g=st(f.x-n.x);if(st(m)<6.65&&g<4.2&&(u=!0),!(g>3.74)){if(m>5.2&&m<24&&x>1.3){let p=(m-4.8)/x;p<d&&(c=f,d=p)}if(m<-9.45&&m>-23&&x<-1.65){let p=(m+4.72)/x;p<h&&p>.64&&(l=f,h=p)}}}if(u)return i;if(c){let f=g=>{let p=c.x+g*3.44,v=st(i-p)*.4+(g===e.side?0:.35);st(p)>8.95&&(v+=100);let y=Qt(.78,d);for(let b of t){if(b===n||b===c||b.done||b.respawn||b.rejoin)continue;let _=st(b.s-n.s+(b.v-n.v)*y),w=st(p-b.x-b.dx*Qt(y,.32));v+=Ut(0,4.24-w)*Ut(0,10.45-_)}return v},m=f(-1),x=f(1);if(Qt(m,x)<8.7)return e.intent=1,e.rival=c.id,e.flank=m<x?-1:1,e.lane=sn(c.x+e.flank*3.44,-8.45,8.45),e.until=a+137,e.cooldown=a+170,vi(i,e.lane,.8)}else if(l&&!n.boost&&!r&&a>=e.defendUntil){let f=Ne(n.track.curve,n.s+56);if(st(f)>.0038&&st(Ne(n.track.curve,n.s+3))<.0034&&st(n.x)<6.6){let m=Math.sign(f)*(3.48+e.risk);return e.lane=sn(m,n.x-2.8,n.x+2.8),e.intent=2,e.rival=l.id,e.until=a+90,e.cooldown=a+117,e.defendUntil=a+475,vi(i,e.lane,.75)}}return i}function G0(n,e,t){let i=n.track,s=n.s,r=e.difficulty,a=n.race,o=e.tape&&n.ticks>=295,c=o?bu(n,e):B0(i,s+Qt(43,Ut(24,n.v*.61)),e),l=Ut(56,n.v*(1.5+r*.22)),d=i.pads.find(T=>T.pos>s&&T.pos-s<l),h=i.jumps.find(T=>T.pos>s&&T.pos-s<119);d&&e.lastPad!==d.pos&&(e.lastPad=d.pos,e.skip=e.rand()<[.105,.052,0][r]?d.pos:-1);let u=d&&e.skip!==d.pos?1:0,f=O0(n,e,t,c,u?d:null,h),m=Qt(a.top+3,a.top*e.pace+(n.tow||0)*4.7),x=m,g=0;for(let T=2;T<85;T+=8){let S=st(Ne(i.curve,s+T));if(S>0){g=Ut(S,g);let M=_u((.845+.25*e.risk+.035*r)*a.grip/(S*(.412+.042*i.level)));x=Qt(x,_u(M*M+Ut(T-16,0)*a.brake*1.35))}}h&&(x=Ut(x,(h.end-h.pos)*.91+3));let p=z0(n,e,t),v=e.chosen;v.length=0;let y=T=>{T=sn(T,-8.8,8.8);for(let S of v)if(st(S-T)<.42)return;v.push(T)};y(f),y(e.target),y(n.x),y(0),d&&u&&(y(d.x),y(d.x+2.12),y(d.x-2.12));for(let T=1;T<=3;T++)y(T*2.83*e.side),y(-T*2.83*e.side);let b=[.63,.32,.11][r],_=1/0,w=f,C=x;for(let T=0;T<v.length;T++){let S=v[T],M=ro(n,e,S,x,p,d,h,f,x,u)+b*e.rand();M<_&&(_=M,w=S,C=x)}if((_>-13||g>.014||st(n.x)>8)&&n.v>32&&!h&&!n.air){let T=Ut(29,Qt(x-6,n.v-6));for(let S=0;S<v.length;S+=2){let M=ro(n,e,v[S],T,p,d,h,f,x,u);M<_&&(_=M,w=v[S],C=T)}}if(e.follow=0,e.notes&&(n.id!==2||n.ticks>=302)){let T=Kl(e,s),S=ro(n,e,T,m,p,d,h,T,m,u,!0),M=e.intent?3:r===2?22:r===1?10:4;S<_+M&&(w=T,C=m,e.follow=1)}if(e.imitate=0,o&&!e.intent&&ro(n,e,c,x,p,d,h,c,x,u)<_+32&&(w=c,C=x,e.imitate=1),n.id===2&&n.ticks<302){let T=t[0],S=n.s-T.s,M=t.some(I=>I!==n&&I.s>n.s&&I.s-n.s<16&&st(I.x-n.x)<5.4),k=S>0&&S<12.5&&T.x<0&&T.x>-5.3&&(M||T.v>n.v-.75),B=sn((n.ticks-(k?258:157))/44,0,1);w=vi(vi(-6.98,-6.18,sn((n.ticks-150)/52,0,1)),w,B)}e.cap=C,e.target=w,e.traffic=p.length,e.turnError=b*(e.rand()-.5)*.24,e.decision=C<m-4?"brake":e.intent===2?"defend":e.intent===1||p.some(T=>T.ahead&&T.s[1]<n.s+22&&st(T.x[3]-w)>2.35)?"pass":u&&st(w-d.x)<3.65?"boost":n.tow>.3?"tow":"line",e.next=n.ticks+e.think+Mu(e.rand()*4)}function wu(n,e,t){let i=-9.44,s=9.44;for(let r of e){if(r===n||r.done||r.rejoin||r.respawn||st(r.air-n.air)>1.65)continue;let a=r.s-n.s,o=r.v-n.v,c=n.ticks<295?6.75:5.62;if(st(a)>c&&st(a+o*.47)>c&&a*(a+o*.47)>0)continue;let l=r.x-n.x;if(st(l)<1.02||st(l)>9.7)continue;let d=sn(-a/(o||.001),.19,.47),h=r.x+r.dx*Qt(.3,d)*.7,u=(n.ticks<295?2.78:2.33)+.069*Ut(0,(n.dx-r.dx)*Math.sign(l));l>0?s=Qt(s,h-u):i=Ut(i,h+u)}return i>s?sn((i+s)*.5,-9.6,9.6):sn(t,i,s)}function Au(n,e,t={}){let i=n.brain;if(n.clock<i.starts&&n.s<=(n.track.hyper?40:21))return t.steer=0,t.targetSpeed=0,t.brake=!1,t;if(n.track.hyper)return yu(n,e,t,wu);n.ticks>=i.next&&G0(n,i,e);let s=n.track,r=n.race,a=.412+.042*s.level,c=Ne(s.curve,n.s+4.82)*n.v*n.v*a,l=wu(n,e,i.follow&&i.notes?Kl(i,n.s):i.target)-n.x,d=i.cap;n.boost&&(d=Qt(r.nitro,i.cap+r.nitro-r.top));let h=st(n.x)>.84*10.94&&n.x*n.dx>0&&st(n.dx)>3.5,u=s.jumps.find(v=>v.pos>=n.s&&v.pos<n.s+80);u&&(d=Ut(d,(u.end-u.pos)*.93+4)),i.imitate&&!u&&!n.air&&(d=Qt(d,i.taughtSpeed)),h&&!u&&(d=Qt(d,Ut(31,n.v-8)));let f=!1;for(let v of e){if(v===n||v.done||v.respawn>0||v.rejoin>0)continue;let y=v.s-n.s;if(y<0||y>14||st(v.x-n.x)>2.2)continue;let b=n.v-v.v;y<5.68+Ut(0,b)*.28&&v.v<n.v+1&&!u&&(f=!0,d=Qt(d,Ut(12,v.v-2)))}let m=i.carry&&i.cap>r.top*i.pace-2.27,x=!n.air&&(d<n.v-(f?1.4:m?32:5.5)||h&&!u||i.imitate&&i.taughtBrake&&!u),g=(c+l*(8.7+i.difficulty)-n.dx*(3.52+i.difficulty*.18))/(r.grip*(x?1.2:1)),p=i.imitate&&!f&&!h?vi(g,i.taughtTurn,.18):g;return t.steer=sn(p+i.turnError,-1,1),t.targetSpeed=d,t.brake=x,t}var Jl="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Cu=21588,H0=3850,V0=n=>({steer:(n%31-15)/15,brake:n>=31}),q0=Array.from({length:62},(n,e)=>V0(e));function Ru(n,e){let t=(e.steer||0)+ +!!e.right-+!!e.left,i=Math.max(0,Math.min(30,Math.round(15+t*15)))+(e.brake?31:0);return n.proof&&(n.ticks>=Cu?n.proof=null:(n.proof.reset&&(n.proof.frames.push(62),n.proof.reset=!1),n.proof.frames.push(i))),q0[i]}function Lu(n){let e=n.proof?.frames;if(!e?.length||!n.done||!n.recordable||n.ticks>Cu)return null;let t=!e.includes(62)&&e.every((r,a)=>!(a&1)||r===e[a-1]),i=t?2:1,s=t?e.length%2?"C":"B":"A";for(let r=0;r<e.length;){let a=e[r],o=1;for(;o<67&&e[r+o*i]===a;)o++;if(o>=4?s+="_"+Jl[a]+Jl[o-4]:s+=Jl[a].repeat(o),r+=o*i,s.length>H0)return null}return s}var{cos:t3,sin:n3,abs:oi,max:Nn,min:ir,exp:i3,round:s3,floor:r3,sign:$l,sqrt:a3}=Math,Ii=(n,e,t)=>ir(t,Nn(e,n)),oo=(n,e,t)=>n+(e-n)*t,Yl=[15,11,8,6,4,2],W0=[[-3.65,0],[3.65,0],[-3.65,10],[3.65,10],[-3.65,20],[3.65,20]],co=(n,e)=>n.done&&e.done?n.clock-e.clock:n.done?-1:e.done?1:e.s-n.s||e.v-n.v||n.id-e.id,j0=Array.from({length:6},(n,e)=>[e%2?4.5:-4.5,e*7.8]),X0=[1,2,4,3,5,7,6,0];function ku(n,{mode:e="race",driver:t=0,color:i=0,tier:s=0,seed:r=82,assist:a=1,ghost:o=null,roster:c=null,lesson:l=null,proveRun:d=!1}={}){let h=e!=="time",u=[],f=X0.filter(p=>p!==i),m=[0,1,2,3,4].filter(p=>p!==t);m.push((t+1+n.index)%5);let x=(r>>>5)%2;for(let p=0;p<2;p++){let v=3+(p^x),y=p===0?2:3,b=m.indexOf(y);b>=0&&([m[b],m[v]]=[m[v],m[b]])}if(n.hyper&&t<5){let p=s===2?[2,t]:x?[2,3]:[3,2];m.splice(0,m.length,1,4,0,...p)}if(t>=5){let p=t,v=t===5?2:t-1;m.splice(0,m.length,v,p,p,v,p),n.hyper?(m[0]=p,m[2]=s===2?p:v,m[3]=p):x&&([m[3],m[4]]=[m[4],m[3]])}for(let p=0;p<(h?6:1);p++){let v=Qa(n),y=p?c?.[p]??(l&&p===1?l.car:m[p-1]):t;if(h){let[b,_]=(n.hyper?j0:W0)[p];v.x=v.prevX=b,v.s=v.prevS=_,v.race=(n.hyper?ia:ao)[y]}Object.assign(v,{id:p,color:p?f[p-1]:i,model:y,rejoin:0,spin:0,lean:0,dive:0,stroke:0,compress:0,log:"",peak:0,longest:0,takeoff:0,hits:0,tow:0,shift:0,gear:1,rpm:1070,over:0,slowTime:0,decision:"",controller:{},recordable:!p,brain:p?Su(p,s,r+n.index*389):null}),!h&&d&&(v.proof={frames:[],reset:!1}),Eu(v),l&&p===1&&(v.brain.tape=l,v.brain.notes=null),u.push(v)}let g=h?n.hyper?6:5:1;return{track:n,mode:e,assist:a,seed:r,tier:s,lesson:l,player:u[0],list:u,order:u.slice().sort(co),rank:g,race:h,seconds:0,clock:0,previousRank:g,ghost:!h&&o?{record:o,data:{s:0,x:0,air:0,dx:0,v:0,spin:0,lean:0}}:null}}function K0(n,e){let t=0;if(!n.respawn&&!n.air&&n.v>21)for(let i of e){if(i===n||i.done||i.air||i.respawn)continue;let s=i.s-n.s;if(s<3||s>31)continue;let r=oi(i.x-n.x);t=Nn(t,ir(1,(31-s)/13)*Ii(1.47-r*.56,0,1))}n.tow=oo(n.tow,t,t>n.tow?.016:.024)}function J0(n,e,t){let i=Ii((e.steer||0)+ +!!e.right-+!!e.left,-1,1),s=n.controller;s.brake=!!e.brake,s.coast=!!e.coast,s.targetSpeed=e.coast?0:void 0;let r=n.race,a=i;if(n.track.hyper&&n.air){let o=n.x+n.dx*.57,c=Nn(0,oi(o)-6.65)*$l(o);a=i*.82-n.dx*(t===0?.054:t===1?.147:.24)-c*(t?.38:.12)}if(t&&!n.air){let l=Ne(n.track.curve,n.s+3.9)*n.v*n.v*(.412+.042*n.track.level)/r.grip,d=$l(n.x+n.dx*.41)*Nn(0,oi(n.x+n.dx*.39)-8.28),h=t===2?.41:.014,u=l*(t===2?.85:.168)*(.99-.24*oi(i)),f=i===0?n.dx*(t===2?.091:.009):0;a=i+u-d*h-f,t===2&&i===0&&(a-=n.x*.073);let m=oi(n.x+n.dx*.55);!e.coast&&m>9.7&&n.v>30&&!e.throttle&&Math.sign(n.x)*i>=0&&(s.targetSpeed=28)}return s.steer=Ii(a,-1,1),s}function $0(n,e,t){if(n.done||e.done||n.respawn||e.respawn||n.rejoin||e.rejoin||oi(n.air-e.air)>.78)return;let i=n.s-e.s;if(oi(i)>5.2)return;let s=n.x-e.x;if(oi(s)>2.38)return;let r=i>0?n:e,a=i>0?e:n,o=2.042-oi(s),c=4.57-oi(i);if(o<=0||c<=0)return;let l=0;if(c<o*1.35&&oi(i)>2.31){let d=Nn(0,a.v-r.v),h=r.race.mass+a.race.mass,u=d*.86+.42;a.v=Nn(0,a.v-u*r.race.mass/h),r.v=ir(r.race.nitro,r.v+u*a.race.mass/h),a.v>r.v-.25&&(a.v=Nn(0,r.v-.25));let f=(a.x-r.x||n.id-e.id)>0?1:-1;c>.09&&(a.dx+=f*.41,r.dx-=f*.32),l=d}else{let d=$l(s)||1,h=ir(.58,o*.54);n.x=Ii(n.x+h*d,-10.93,10.93),e.x=Ii(e.x-h*d,-10.93,10.93);let u=Nn(0,(e.dx-n.dx)*d),f=(u*.58+1.23)*d;n.dx+=f/n.race.mass,e.dx-=f/e.race.mass;let m=ir(2.07,.05*u+o*.84);n.v=Nn(0,n.v-m),e.v=Nn(0,e.v-m),l=u}l>1.3&&n.ticks>=(n.collisionUntil||0)&&e.ticks>=(e.collisionUntil||0)&&(n.collisionUntil=e.collisionUntil=n.ticks+42,n.hits++,e.hits++,(n.id===0||e.id===0)&&t("bump",n.id?e:n,l))}function Y0(n,e){let t=(n.v-e)*120,i=Ii(t/33,-1,1)*.025,s=n.turn*.044;if(n.dive=oo(n.dive,-i,.095),n.lean=oo(n.lean,-s,.104),n.spin=(n.spin+n.v*wt/.345)%(Math.PI*2),n.compress+=(-215*n.stroke-17.8*n.compress)*wt,n.stroke=Ii(n.stroke+n.compress*wt,-.081,.048),n.shift=Nn(0,n.shift-wt),n.model===6){n.rpm=ir(8300,837+n.v*57),n.gear=1;return}let r=n.track.hyper?[572,248,161,110,81,62,52]:[682,295,205,158,130,109,91],a=(n.v+1.42)*r[n.gear-1];if(!n.shift){let o=n.gear;a>7380&&o<7?o++:a<3110&&o>1&&o--,o!==n.gear&&(n.gear=o,n.shift=.17)}n.rpm=oo(n.rpm,Ii((n.v+1.4)*r[n.gear-1],945,8100),.128)}function Pu(n){n.done||(n.proof&&(n.proof.reset=!0),ea(n),n.rejoin=1.36,n.stroke=n.compress=n.tow=n.spin=0,n.brain&&(n.brain.next=0,n.brain.target=0))}var Z0=()=>{};function Zl(n,e={},t=Z0){let{player:i,list:s,order:r}=n;if(n.clock+=wt,i.done||(n.seconds+=wt),n.race)for(let a of s)a.done||K0(a,s);for(let a of s){if(a.done){a.over+=wt;continue}a.rejoin=Nn(0,a.rejoin-wt);let o=a.brain?Au(a,s,a.controller):a.race?J0(a,e,n.assist):n.player.proof?Ru(a,e):e,c=a.v,l=a.respawn;to(a,o,d=>{d==="jump"&&(a.takeoff=a.s),d==="land"&&(a.compress=-1.98,a.takeoff&&(a.longest=Nn(a.longest,a.s-a.takeoff))),d==="contact"&&(a.compress=-.36),a.id||t(d,a)}),a.v>a.peak&&(a.peak=a.v),l&&!a.respawn&&(a.rejoin=1.26),Y0(a,c),!a.id&&!a.track.hyper&&gu(a)}if(n.race){for(let o=0;o<s.length;o++)for(let c=o+1;c<s.length;c++)$0(s[o],s[c],t);r.sort(co);let a=r.indexOf(i)+1;a!==n.rank&&(n.previousRank=n.rank),n.rank=a}else if(n.ghost){let{record:a,data:o}=n.ghost,c=o.s,l=o.x,d=o.air;if(n.ghost.active=Vl(a,i.ticks,o),o.air){let h=n.track.jumps.find(u=>o.s>u.pos-5&&o.s<u.pos+5);h&&(o.s<h.pos?o.air=0:o.air<3.2&&(o.air=3.2))}o.v=(o.s-c)*120,o.dx=(o.x-l)*120,o.vy=d?Ii((o.air-d)*120,-28,15):o.air?11:0,o.spin=o.s/.345}}function Iu(n){let{list:e,order:t}=n,i=10080;for(;!e.every(s=>s.done)&&i-- >0;)Zl(n);return t.map((s,r)=>({id:s.id,model:s.model,color:s.color,time:s.done?s.clock:null,score:s.score,pads:s.pads,falls:s.falls,hits:s.hits,pts:Yl[r]}))}var lo=class{constructor(e){this.transport=e,this.entries=new Map}state(e){return this.entries.has(e)||this.entries.set(e,{stamp:0,line:null,status:"idle"}),this.entries.get(e)}accept(e,t){let i=t?.line,s=this.state(e.index);if(i!==null&&(!er(i,e)||!Number.isInteger(i.model)||i.model<0||i.model>7||!i.path.length||i.best>180||i.times[0]!==0||i.times.at(-1)!==i.best||!i.times.every((r,a)=>!a||r>i.times[a-1])))throw Error("Invalid lap");return i&&(!s.line||s.line.best>i.best)&&(s.line={...i,club:!0}),s.status=s.line?"ready":"open",s.stamp=Date.now(),s.line}refresh(e){let t=this.state(e.index);if(t.request)return t.request;if(Date.now()-t.stamp<12e3)return Promise.resolve(t.line);let i=t.stamp;return t.status="loading",t.request=Promise.resolve().then(()=>this.transport(e.index)).then(s=>this.accept(e,s)).catch(()=>(t.stamp===i&&(t.status="offline"),t.line)).finally(()=>{t.request=null}),t.request}async compete(e){let{track:t,player:i}=e,s=Lu(i);if(!s)return{state:"long"};try{let r=await this.transport(t.index,s,i.model);if(!r?.line||typeof r.won!="boolean")throw Error("Invalid record");let a=this.accept(t,r);return{state:r.won?"won":"ranked",time:a.best}}catch{return{state:"offline"}}}};var{abs:ho,min:ra,max:Di,floor:aa,round:g3}=Math,jt=(n,e,t,i)=>Number.isInteger(n)&&n>=e&&n<=t?n:i,Fu=n=>jt(n,1,6,0),$n=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t,Uu=["race","time","cup","hyper"],Nu=[...ai,...Qr],sr=[0,0,0,0,0,1,6,14],Q0=[0,1,2,3,4,5],Bu=n=>$n(n,.001,3600)?n:0;function zu(n){let e=Q0.map(t=>({id:t,pts:0,time:0,firsts:0}));for(let t of n.rounds)for(let[i,s]of t.entries()){let r=e[s.id];r.pts+=Yl[i],r.time+=s.time||178,i||r.firsts++}return e.sort((t,i)=>i.pts-t.pts||i.firsts-t.firsts||t.time-i.time||t.id-i.id)}function Ql(n={}){return n=n||{},{driver:jt(n.driver,0,7,0),color:jt(n.color,0,7,0),stripe:jt(n.stripe,0,2,0),mode:Uu.includes(n.mode)?n.mode:"race",view:jt(n.view,0,3,0),quality:jt(n.quality,-1,3,-1),tier:jt(n.tier,0,2,0),assist:jt(n.assist,0,2,1),reduced:typeof n.reduced=="boolean"?n.reduced:!!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,labels:n.labels!==!1,guide:n.guide!==!1,echo:n.echo!==!1,auto:n.auto!==!1}}function eg(n){return n&&Array.isArray(n.rounds)&&n.rounds.length<=3&&n.rounds.every(e=>Array.isArray(e)&&e.length===6&&e.every(t=>jt(t?.id,0,5,-1)>=0&&(t.time===null||Bu(t.time)))&&new Set(e.map(t=>t.id)).size===6)}function tg(n){return Nu.map((e,t)=>Array.from({length:3},(i,s)=>{let r=n?.[t]?.[s];return{place:Fu(r?.place),time:Bu(r?.time),peak:$n(r?.peak,0,160)?r.peak:0,longest:$n(r?.longest,0,420)?r.longest:0}}))}function ng(n){let e=eg(n)?n.rounds.map(i=>i.map(s=>({id:s.id,time:s.time}))):[],t={best:Fu(n?.best),rounds:e};return t.board=zu(t),t}var fo=class{constructor(e){this.api=e,this.duel=e.seed>>>0;let t;try{t=e.load?.()}catch{this.failed=!0}let i=t?.v===1&&!this.duel?t:{},s=i.tour||{};this.opts=Ql(s.options),this.attempt=jt(s.attempt,0,4294967295,0),this.duel&&(this.opts.mode="time"),this.current=this.duel?this.duel%3:jt(i.current,0,Nu.length-1,0),this.classic=jt(s.classic,0,11,0),this.ghost=!this.duel&&i.ghost!==!1,this.club=!this.duel&&typeof e.ghosts=="function"?new lo(e.ghosts):null,this.shared=s.shared!==!1,this.records=ai.map((r,a)=>er(i.records?.[a],xi(a))?i.records[a]:null),this.lessons=ai.map((r,a)=>Es(s.lessons?.[a],xi(a))),this.ranks=tg(s.ranks),this.awards=jt(s.awards,0,48,0),this.cups=Array.from({length:4},(r,a)=>Array.from({length:3},(o,c)=>ng(s.cups?.[a]?.[c]))),this.slots=(Array.isArray(s.slots)?s.slots:[s.pending]).slice(-48).filter(Du).map(r=>({...r,options:Ql(r.options)})),this.recount(),this.owns(this.opts.driver)||(this.opts.driver=0),this.lastOwned=this.opts.driver,this.select(this.current)}starsAt(e){let t=ra(...this.ranks[e].map(r=>r.place||7)),i=this.records[e]?.best,s=i?eo({spec:ai[e]},i):-1;return Di(t===1?3:t<=3?2:t<7?1:0,s<0?0:3-s)}recount(){this.awards=Di(this.awards,this.ranks.reduce((e,t,i)=>e+this.starsAt(i),0))}owns(e){return this.awards>=sr[e]}get locked(){return!this.owns(this.opts.driver)}get nextCar(){return sr.findIndex(e=>e>this.awards)}pick(e){this.opts.driver=jt(e,0,7,0),this.locked||(this.lastOwned=this.opts.driver)}get cup(){return this.cups[this.current>=12?this.current-12:aa(this.current/3)][this.opts.tier]}get round(){return this.cup.rounds.length%3}slotAt(e,t=this.opts.mode,i=this.opts.tier){return this.slots.find(s=>s.index===e&&s.options.mode===t&&s.options.tier===i)}get checkpoint(){return this.slotAt(this.current)||null}set checkpoint(e){let t=this.checkpoint;this.slots=this.slots.filter(i=>i!==t),e&&this.slots.push(e)}get sharing(){return!!this.club&&this.single&&this.shared&&this.ghost}get clubEntry(){return this.sharing?this.club.state(this.current):null}get target(){return this.ghost?this.clubEntry?.line||this.best:null}switchGhost(){this.ghost?this.sharing?this.shared=!1:this.ghost=!1:(this.ghost=!0,this.shared=!0)}get best(){return this.records[this.current]}get tape(){return this.lessons[this.current]}get learner(){return this.opts.mode==="race"&&this.opts.echo&&this.tape||null}get result(){return this.ranks[this.current][this.opts.tier]}get single(){return this.opts.mode==="time"}select(e){this.opts.mode==="hyper"?this.current=jt(e,12,15,12+aa(this.classic/3)):(this.current=jt(e,0,11,this.classic),this.opts.mode==="cup"&&(this.current=aa(this.current/3)*3+this.round),this.classic=this.current);let t=this.duel&&this.duel>>>10&1?-1:1;this.t=xi(this.current,t)}setMode(e){this.duel||!Uu.includes(e)||(this.opts.mode=e,this.select(this.current))}write(){if(!this.duel)try{this.api.save({v:1,current:this.current,records:this.records,ghost:this.ghost,tour:{classic:this.classic,awards:this.awards,shared:this.shared,lessons:this.lessons,attempt:this.attempt,options:this.locked?{...this.opts,driver:this.lastOwned}:this.opts,ranks:this.ranks,cups:this.cups.map(e=>e.map(t=>({best:t.best,rounds:t.rounds}))),slots:this.slots,pending:null}}),this.failed=!!this.api.temporary}catch{this.failed=!0}}grid(e){if(this.single)return this.build();if(e!=null)return this.build(e);let t=31415+this.t.index*607+Math.imul(this.attempt,2654435769)>>>0;return this.attempt=this.attempt+1>>>0,this.build(t)}build(e,t=null,i=this.learner){return ku(this.t,{...this.opts,roster:t,lesson:i,seed:e??31415+this.t.index*607,proveRun:this.sharing,ghost:this.target})}store(e){!e||!e.race||e.player.done||e.player.clock<.3||this.duel||(this.checkpoint=ig(e,this.opts),this.write())}restore(){let e=this.checkpoint;if(!Du(e))return null;let t=Ql(e.options);for(let r of["driver","mode","tier","assist","color","stripe","auto"])this.opts[r]=t[r];if(this.lastOwned=t.driver,this.select(e.index),this.current!==e.index)return null;let i=[0,1,2,3,4].filter(r=>r!==t.driver);i.push((t.driver+e.index+1)%5);let s=this.build(e.seed,e.list.map((r,a)=>jt(r.model,0,7,i[a-1])),Es(e.tape,this.t));s.player.log=Wl(e.log,this.t);for(let r=0;r<6;r++)sg(s.list[r],e.list[r]);return s.clock=s.seconds=s.player.clock,s.order.sort(co),s.rank=s.order.indexOf(s.player)+1,s}finish(e,t){let i=e.player,s={old:0,best:!1,results:t,place:e.rank,won:e.rank===1};if(!e.race)s.old=this.best?.best||0,s.best=(!s.old||i.clock<s.old)&&!this.duel,s.best&&(this.records[this.current]={best:i.clock,times:i.times.slice(),path:i.path.slice()}),this.api.score?.(i.score);else{let a=this.result;if(s.old=a.time,s.best=!a.time||i.clock<a.time,(!a.place||a.place>e.rank)&&(a.place=e.rank),s.best&&(a.time=i.clock),e.track.hyper&&(a.peak=Di(a.peak,i.peak),a.longest=Di(a.longest,i.longest)),e.mode==="cup"){let o=this.cup;o.rounds.length===3&&(o.rounds=[]),o.rounds.push(t.map(({id:c,time:l})=>({id:c,time:l}))),o.board=zu(o),s.board=o.board,s.stage=o.rounds.length,s.over=s.stage===3,s.cupPlace=o.board.findIndex(c=>c.id===0)+1,s.over&&(!o.best||s.cupPlace<o.best)&&(o.best=s.cupPlace)}this.checkpoint=null}let r=this.awards;return this.recount(),s.stars=this.awards-r,s.awards=this.awards,s.newCar=sr.findIndex(a=>a>r&&a<=this.awards),this.write(),s}},Ou=["x","s","v","air","vy","dx","turn","boost","clock","ticks","respawn","check","pads","falls","hits","spin","dive","lean","stroke","compress","rejoin","tow","gear","shift","rpm","over","score","medal","wallUntil","collisionUntil","peak","longest","takeoff"],Gu=["next","target","cap","turnError","entropy","skip","lastPad","intent","defendUntil","until","cooldown","rival","flank","lane","follow","imitate","taughtSpeed","taughtTurn","taughtBrake"];function po(n,e){let t={};for(let i of e)Number.isFinite(n[i])&&(t[i]=n[i]);return t}function ig(n,e){return{index:n.track.index,log:n.player.log,tape:n.lesson,options:{...e},seed:n.seed,list:n.list.map(t=>({...po(t,Ou),model:t.model,times:t.times.slice(),done:t.done,braking:!!t.braking,missed:t.missed==="gap"?"gap":"edge",mind:t.brain?po(t.brain,Gu):null}))}}function Du(n){if(!n||jt(n.index,0,15,-1)<0||!(n.index>=12?n.options?.mode==="hyper":["race","cup"].includes(n.options?.mode))||!Array.isArray(n.list)||n.list.length!==6||!Number.isInteger(n.seed))return!1;let e=xi(n.index);return n.list.every((t,i)=>!(!t||!$n(t.s,0,e.total+.04)||!$n(t.clock,0,86400)||!$n(t.x,-40,40)||!$n(t.v,0,e.hyper?160:101)||!$n(t.vy,-100,100)||!$n(t.dx,-53,53)||!$n(t.air,0,e.hyper?31:19)||!$n(t.respawn,0,1.1)||jt(t.check,0,e.checks.length-1,-1)<0||!Number.isInteger(t.ticks)||t.ticks<0||!$n(t.gear,1,7)||!Array.isArray(t.times)||t.times.length!==t.check+1||!t.times.every(Number.isFinite)||t.done&&(!i||t.check!==e.checks.length-1)||!t.done&&(t.check===e.checks.length-1||t.s<e.checks[t.check]-.1)))}function sg(n,e){Object.assign(n,po(e,Ou)),n.times=e.times.slice(),n.braking=!!e.braking,n.done=!!e.done,n.missed=e.missed,n.prevX=n.x,n.prevS=n.s,n.prevAir=n.air,n.brain&&e.mind&&Object.assign(n.brain,po(e.mind,Gu))}var uo=["s","x","v","dx","turn","air","vy","boost","lean","dive","stroke","respawn","gear","rpm","tow","over","braking","done"],As=uo.length,bi=4801;function rg(n){if(n.done)return 10;if(n.respawn||n.rejoin)return 9;if(n.air>0)return 5;let e=n.brain;return e&&e.intent&&e.until>n.ticks?e.intent===1?1:2:n.braking?4:n.boost>0?3:n.tow>.46?6:e?.decision==="boost"?7:e?.decision==="pass"?8:n.v<22?11:0}var mo=class{constructor(e){this.track=e.track,this.n=e.list.length,this.frames=new Float32Array(this.n*bi*As),this.count=0,this.intel=new Uint8Array(bi*this.n*3),this.poses=e.list.map(t=>({id:t.id,model:t.model,color:t.color})),this.record(e)}get duration(){return(ra(bi,this.count)-1)/24}record(e,t=!1){if(!t&&e.player.ticks%5!==0)return;let i=this.count++%bi*this.n*As,s=i/As*3;for(let r of e.list){for(let a of uo)this.frames[i++]=+r[a]||0;this.intel[s++]=e.order.indexOf(r)+1,this.intel[s++]=rg(r),this.intel[s++]=1+(r.brain?.rival??-1)}}offset(e){return ra(this.duration,Di(0,e))*24+Di(0,this.count-bi)}trace(e,t,i){let s=this.offset(e),r=0,a=null;for(let o=aa(s);o<this.count&&r<=58;o++){let c=(o%bi*this.n+t)*As,l=this.frames[c];if(this.frames[c+11]>0||a!=null&&ho(a-l)>6||(i(r,l,this.frames[c+1],this.frames[c+5],this.frames[c+16],this.frames[c+7],o-s),this.frames[c+17]))break;a=l,r++}}moments(e){let t=Di(0,this.count-bi),i=a=>(a%bi*this.n+e)*3,s=[];function r(a,o){let c=(a-t)/24,l=s.at(-1);if(l&&c-l.at<1.38){if(l.score>=o)return;s.pop()}s.push({at:c,score:o})}for(let a=t+20;a<this.count;a++){let o=i(a),c=this.intel[o+1],l=this.intel[i(a-1)+1],d=i(ra(this.count-1,a+7));c===9||c===10||(this.intel[o]<this.intel[i(a-1)]&&this.intel[d]<=this.intel[o]&&r(a,4),l!==c&&((c===1||c===2)&&r(a,3),c===5&&r(a,2),c===3&&r(a,1)))}return s}nextClip(e,t){let i=this.moments(t);return i.length?(i.find(s=>s.at>e+.42)||i[0]).at:0}seek(e){let t=this.offset(e),i=aa(t),s=ra(this.count-1,i+1);for(let r=0;r<this.n;r++){let a=(i%bi*this.n+r)*As,o=(s%bi*this.n+r)*As,c=this.poses[r],l=t-i,d=ho(this.frames[a]-this.frames[o])>(this.track.hyper?8:6);for(let u=0;u<uo.length;u++){let f=this.frames[a+u],m=this.frames[o+u],x=d||u>=16||u===12||u===7&&ho(f-m)>1||u===5&&ho(f-m)>2?l<.5?0:1:l;c[uo[u]]=f+(m-f)*x}if(!d&&this.frames[a+5]===0&&this.frames[o+5]>=3.19){let u=this.track.jumps.find(f=>f.pos>this.frames[a]&&f.pos<=this.frames[o]);if(u){let f=Di(0,(c.s-u.pos)/Di(1e-4,this.frames[o]-u.pos)),m=this.track.hyper?7.8:3.2;c.air=c.s<u.pos?0:m+f*(this.frames[o+5]-m),c.vy=c.s<u.pos?0:this.frames[o+6]}}let h=(d&&l>=.5?o:a)/As*3;c.rank=this.intel[h],c.tactic=this.intel[h+1],c.rival=this.intel[h+2]-1,c.spin=c.s/.345}return this.poses}};var uf=0,kh=1,ff=2;var Ph=1,pf=2,Mi=3,Qn=0,on=1,Kt=2,qi=0,Is=1,xs=2,Ih=3,Dh=4,mf=5,hs=100,gf=101,xf=102,vf=103,bf=104,yf=200,_f=201,wf=202,Mf=203,Oo=204,Go=205,Sf=206,Ef=207,Tf=208,Af=209,Cf=210,Rf=211,Lf=212,kf=213,Pf=214,hc=0,dc=1,uc=2,Ds=3,fc=4,pc=5,mc=6,gc=7,Fh=0,If=1,Df=2,Wi=0,Ff=1,Uf=2,Nf=3,Bf=4,zf=5,Of=6,Gf=7;var Uh=300,Bs=301,zs=302,xc=303,vc=304,Ra=306,br=1e3,yi=1001,Ho=1002,rn=1003,Hf=1004;var La=1005;var Ln=1006,bc=1007;var Si=1008;var pn=1009,Nh=1010,Bh=1011,Lr=1012,yc=1013,fi=1014,Ei=1015,ei=1016,_c=1017,wc=1018,kr=1020,zh=35902,Oh=35899,Gh=1021,Hh=1022,ti=1023,yr=1026,Pr=1027,Vh=1028,Mc=1029,qh=1030,Sc=1031;var Ec=1033,ka=33776,Pa=33777,Ia=33778,Da=33779,Tc=35840,Ac=35841,Cc=35842,Rc=35843,Lc=36196,kc=37492,Pc=37496,Ic=37808,Dc=37809,Fc=37810,Uc=37811,Nc=37812,Bc=37813,zc=37814,Oc=37815,Gc=37816,Hc=37817,Vc=37818,qc=37819,Wc=37820,jc=37821,Xc=36492,Kc=36494,Jc=36495,$c=36283,Yc=36284,Zc=36285,Qc=36286;var fa=2300,Vo=2301,Bo=2302,Sh=2400,Eh=2401,Th=2402;var Vf=3200,qf=3201;var Wf=0,jf=1,ji="",On="srgb",Fs="srgb-linear",pa="linear",vt="srgb";var Ps=7680;var Ah=519,Xf=512,Kf=513,Jf=514,Ir=515,$f=516,Yf=517,Zf=518,Qf=519,Ch=35044,Dr=35048;var Wh="300 es",di=2e3,ma=2001;var Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eh=Math.PI/180,qo=180/Math.PI;function Fa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function ag(n,e){return(n%e+e)%e}function th(n,e,t){return(1-t)*n+t*e}function oa(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Rn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var dt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],d=i[s+2],h=i[s+3],u=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==u||l!==f||d!==m){let g=1-o,p=c*u+l*f+d*m+h*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let _=Math.sqrt(y),w=Math.atan2(_,p*v);g=Math.sin(g*w)/_,o=Math.sin(o*w)/_}let b=o*v;if(c=c*g+u*b,l=l*g+f*b,d=d*g+m*b,h=h*g+x*b,g===1-o){let _=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=_,l*=_,d*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],d=i[s+3],h=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+d*h+c*f-l*u,e[t+1]=c*m+d*u+l*h-o*f,e[t+2]=l*m+d*f+o*u-c*h,e[t+3]=d*m-o*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(s/2),h=o(r/2),u=c(i/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"YZX":this._x=u*d*h+l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h-u*f*m;break;case"XZY":this._x=u*d*h-l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=i+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-i*l,this._z=r*d+a*l+i*c-s*o,this._w=a*d-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,o),h=Math.sin((1-t)*d)/l,u=Math.sin(t*d)/l;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),d=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*d,this.y=i+c*d+o*l-r*h,this.z=s+c*h+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new K,Hu=new ui,$e=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],h=i[7],u=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],v=s[1],y=s[4],b=s[7],_=s[2],w=s[5],C=s[8];return r[0]=a*x+o*v+c*_,r[3]=a*g+o*y+c*w,r[6]=a*p+o*b+c*C,r[1]=l*x+d*v+h*_,r[4]=l*g+d*y+h*w,r[7]=l*p+d*b+h*C,r[2]=u*x+f*v+m*_,r[5]=u*g+f*y+m*w,r[8]=u*p+f*b+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*r*d+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,u=o*c-d*r,f=l*r-a*c,m=t*h+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-d*i)*x,e[2]=(o*i-s*a)*x,e[3]=u*x,e[4]=(d*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ih.makeScale(e,t)),this}rotate(e){return this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ih=new $e;function jh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ep(){let n=_r("canvas");return n.style.display="block",n}var Vu={};function wr(n){n in Vu||(Vu[n]=!0,console.warn(n))}function tp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var qu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function og(){let n={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fs]:{primaries:e,whitePoint:i,transfer:pa,toXYZ:qu,fromXYZ:Wu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:qu,fromXYZ:Wu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),n}var ht=og();function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,Wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rr===void 0&&(rr=_r("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Oi(t[i]/255)*255):t[i]=Oi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cg=0,Mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Fa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sh(s[a].image)):r.push(sh(s[a]))}else r=sh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function sh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lg=0,rh=new K,_n=class n extends Gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=yi,s=yi,r=Ln,a=Si,o=ti,c=pn,l=n.DEFAULT_ANISOTROPY,d=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Fa(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case br:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case br:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Uh;_n.DEFAULT_ANISOTROPY=1;var ot=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(f+1)/2,_=(p+1)/2,w=(d+u)/4,C=(h+x)/4,T=(m+g)/4;return y>b&&y>_?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=C/i):b>_?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=T/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=C/r,s=T/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-x)/v,this.z=(u-d)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends Gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new _n(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends jo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ga=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),xo.subVectors(this.max,ca),ar.subVectors(e.a,ca),or.subVectors(e.b,ca),cr.subVectors(e.c,ca),is.subVectors(or,ar),ss.subVectors(cr,or),Cs.subVectors(ar,cr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Cs.z,Cs.y,is.z,0,-is.x,ss.z,0,-ss.x,Cs.z,0,-Cs.x,-is.y,is.x,0,-ss.y,ss.x,0,-Cs.y,Cs.x,0];return!ah(t,ar,or,cr,xo)||(t=[1,0,0,0,1,0,0,0,1],!ah(t,ar,or,cr,xo))?!1:(vo.crossVectors(is,ss),t=[vo.x,vo.y,vo.z],ah(t,ar,or,cr,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new K,new K,new K,new K,new K,new K,new K,new K],ci=new K,go=new _i,ar=new K,or=new K,cr=new K,is=new K,ss=new K,Cs=new K,ca=new K,xo=new K,vo=new K,Rs=new K;function ah(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Rs.fromArray(n,r);let o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),c=e.dot(Rs),l=t.dot(Rs),d=i.dot(Rs);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var hg=new _i,la=new K,oh=new K,ds=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(la,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(oh)),this.expandByPoint(la.copy(e.center).sub(oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ui=new K,ch=new K,bo=new K,rs=new K,lh=new K,yo=new K,hh=new K,Sr=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ch.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=rs.dot(this.direction),c=-rs.dot(bo),l=rs.lengthSq(),d=Math.abs(1-a*a),h,u,f,m;if(d>0)if(h=a*c-o,u=a*o-c,m=r*d,h>=0)if(u>=-m)if(u<=m){let x=1/d;h*=x,u*=x,f=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ch).addScaledVector(bo,u),f}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,s,r){lh.subVectors(t,e),yo.subVectors(i,e),hh.crossVectors(lh,yo);let a=this.direction.dot(hh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;rs.subVectors(this.origin,e);let c=o*this.direction.dot(yo.crossVectors(rs,yo));if(c<0)return null;let l=o*this.direction.dot(lh.cross(rs));if(l<0||c+l>a)return null;let d=-o*rs.dot(hh);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class n{constructor(e,t,i,s,r,a,o,c,l,d,h,u,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,d,h,u,f,m,x,g)}set(e,t,i,s,r,a,o,c,l,d,h,u,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*d,f=a*h,m=o*d,x=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=u-x*l,t[9]=-o*c,t[2]=x-u*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*d,f=c*h,m=l*d,x=l*h;t[0]=u+x*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-m,t[6]=x+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*d,f=c*h,m=l*d,x=l*h;t[0]=u-x*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*d,t[9]=x-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*d,f=a*h,m=o*d,x=o*h;t[0]=c*d,t[4]=m*l-f,t[8]=u*l+x,t[1]=c*h,t[5]=x*l+u,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*d,t[4]=x-u*h,t[8]=m*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*h+m,t[10]=u-x*h}else if(e.order==="XZY"){let u=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+x,t[5]=a*d,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*d,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dg,e,ug)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),as.crossVectors(i,Bn),as.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),as.crossVectors(i,Bn)),as.normalize(),_o.crossVectors(Bn,as),s[0]=as.x,s[4]=_o.x,s[8]=Bn.x,s[1]=as.y,s[5]=_o.y,s[9]=Bn.y,s[2]=as.z,s[6]=_o.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],h=i[5],u=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],y=i[7],b=i[11],_=i[15],w=s[0],C=s[4],T=s[8],S=s[12],M=s[1],k=s[5],B=s[9],I=s[13],O=s[2],U=s[6],A=s[10],z=s[14],L=s[3],D=s[7],H=s[11],X=s[15];return r[0]=a*w+o*M+c*O+l*L,r[4]=a*C+o*k+c*U+l*D,r[8]=a*T+o*B+c*A+l*H,r[12]=a*S+o*I+c*z+l*X,r[1]=d*w+h*M+u*O+f*L,r[5]=d*C+h*k+u*U+f*D,r[9]=d*T+h*B+u*A+f*H,r[13]=d*S+h*I+u*z+f*X,r[2]=m*w+x*M+g*O+p*L,r[6]=m*C+x*k+g*U+p*D,r[10]=m*T+x*B+g*A+p*H,r[14]=m*S+x*I+g*z+p*X,r[3]=v*w+y*M+b*O+_*L,r[7]=v*C+y*k+b*U+_*D,r[11]=v*T+y*B+b*A+_*H,r[15]=v*S+y*I+b*z+_*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*o*u+i*l*u+s*o*f-i*c*f)+x*(+t*c*f-t*l*u+r*a*u-s*a*f+s*l*d-r*c*d)+g*(+t*l*h-t*o*f-r*a*h+i*a*f+r*o*d-i*l*d)+p*(-s*o*d-t*c*h+t*o*u+s*a*h-i*a*u+i*c*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=h*g*l-x*u*l+x*c*f-o*g*f-h*c*p+o*u*p,y=m*u*l-d*g*l-m*c*f+a*g*f+d*c*p-a*u*p,b=d*x*l-m*h*l+m*o*f-a*x*f-d*o*p+a*h*p,_=m*h*c-d*x*c-m*o*u+a*x*u+d*o*g-a*h*g,w=t*v+i*y+s*b+r*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=v*C,e[1]=(x*u*r-h*g*r-x*s*f+i*g*f+h*s*p-i*u*p)*C,e[2]=(o*g*r-x*c*r+x*s*l-i*g*l-o*s*p+i*c*p)*C,e[3]=(h*c*r-o*u*r-h*s*l+i*u*l+o*s*f-i*c*f)*C,e[4]=y*C,e[5]=(d*g*r-m*u*r+m*s*f-t*g*f-d*s*p+t*u*p)*C,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*C,e[7]=(a*u*r-d*c*r+d*s*l-t*u*l-a*s*f+t*c*f)*C,e[8]=b*C,e[9]=(m*h*r-d*x*r-m*i*f+t*x*f+d*i*p-t*h*p)*C,e[10]=(a*x*r-m*o*r+m*i*l-t*x*l-a*i*p+t*o*p)*C,e[11]=(d*o*r-a*h*r-d*i*l+t*h*l+a*i*f-t*o*f)*C,e[12]=_*C,e[13]=(d*x*s-m*h*s+m*i*u-t*x*u-d*i*g+t*h*g)*C,e[14]=(m*o*s-a*x*s-m*i*c+t*x*c+a*i*g-t*o*g)*C,e[15]=(a*h*s-d*o*s+d*i*c-t*h*c-a*i*u+t*o*u)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+i,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,h=o+o,u=r*l,f=r*d,m=r*h,x=a*d,g=a*h,p=o*h,v=c*l,y=c*d,b=c*h,_=i.x,w=i.y,C=i.z;return s[0]=(1-(x+p))*_,s[1]=(f+b)*_,s[2]=(m-y)*_,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(u+p))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(m+y)*C,s[9]=(g-v)*C,s[10]=(1-(u+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),a=lr.set(s[4],s[5],s[6]).length(),o=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let l=1/r,d=1/a,h=1/o;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=d,li.elements[5]*=d,li.elements[6]*=d,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,t.setFromRotationMatrix(li),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=di,c=!1){let l=this.elements,d=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===di)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ma)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=di,c=!1){let l=this.elements,d=2/(t-e),h=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===di)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===ma)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},lr=new K,li=new pt,dg=new K(0,0,0),ug=new K(1,1,1),as=new K,_o=new K,Bn=new K,ju=new pt,Xu=new ui,wi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ju,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fg=0,Ku=new K,hr=new ui,Ni=new pt,wo=new K,ha=new K,pg=new K,mg=new ui,Ju=new K(1,0,0),$u=new K(0,1,0),Yu=new K(0,0,1),Zu={type:"added"},gg={type:"removed"},dr={type:"childadded",child:null},dh={type:"childremoved",child:null},kn=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new K,t=new wi,i=new ui,s=new K(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new $e}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis($u,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return Ku.copy(e).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis($u,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wo.copy(e):wo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ha,wo,this.up):Ni.lookAt(wo,ha,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ni),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zu),dr.child=e,this.dispatchEvent(dr),dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gg),dh.child=e,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zu),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,e,pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};kn.DEFAULT_UP=new K(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new K,Bi=new K,uh=new K,zi=new K,ur=new K,fr=new K,Qu=new K,fh=new K,ph=new K,mh=new K,gh=new ot,xh=new ot,vh=new ot,ls=class n{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hi.subVectors(s,t),Bi.subVectors(i,t),uh.subVectors(e,t);let a=hi.dot(hi),o=hi.dot(Bi),c=hi.dot(uh),l=Bi.dot(Bi),d=Bi.dot(uh),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-o*d)*u,m=(a*d-o*c)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(a,zi.y),c.addScaledVector(o,zi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return gh.setScalar(0),xh.setScalar(0),vh.setScalar(0),gh.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,i),vh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gh,r.x),a.addScaledVector(xh,r.y),a.addScaledVector(vh,r.z),a}static isFrontFacing(e,t,i,s){return hi.subVectors(i,t),Bi.subVectors(e,t),hi.cross(Bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),hi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ur.subVectors(s,i),fr.subVectors(r,i),fh.subVectors(e,i);let c=ur.dot(fh),l=fr.dot(fh);if(c<=0&&l<=0)return t.copy(i);ph.subVectors(e,s);let d=ur.dot(ph),h=fr.dot(ph);if(d>=0&&h<=d)return t.copy(s);let u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(ur,a);mh.subVectors(e,r);let f=ur.dot(mh),m=fr.dot(mh);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(fr,o);let g=d*m-f*h;if(g<=0&&h-d>=0&&f-m>=0)return Qu.subVectors(r,s),o=(h-d)/(h-d+(f-m)),t.copy(s).addScaledVector(Qu,o);let p=1/(g+x+u);return a=x*p,o=u*p,t.copy(i).addScaledVector(ur,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function bh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=ag(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=bh(a,r,e+1/3),this.g=bh(a,r,e),this.b=bh(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=On){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){let i=np[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return ht.workingToColorSpace(fn.copy(this),e),Math.round(at(fn.r*255,0,255))*65536+Math.round(at(fn.g*255,0,255))*256+Math.round(at(fn.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=On){ht.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==On?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(Mo);let i=th(os.h,Mo.h,t),s=th(os.s,Mo.s,t),r=th(os.l,Mo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new rt;rt.NAMES=np;var xg=0,Hi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Fa(),this.name="",this.type="Material",this.blending=Is,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oo,this.blendDst=Go,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==Qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oo&&(i.blendSrc=this.blendSrc),this.blendDst!==Go&&(i.blendDst=this.blendDst),this.blendEquation!==hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},va=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new K,So=new dt,vg=0,ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ch,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=oa(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oa(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oa(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oa(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),i=Rn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),i=Rn(i,this.array),s=Rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),i=Rn(i,this.array),s=Rn(s,this.array),r=Rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ch&&(e.usage=this.usage),e}};var ba=class extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ya=class extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var St=class extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},bg=0,Yn=new pt,yh=new kn,pr=new K,zn=new _i,da=new _i,en=new K,mt=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jh(e)?ya:ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];da.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(zn.min,da.min),zn.expandByPoint(en),en.addVectors(zn.max,da.max),zn.expandByPoint(en)):(zn.expandByPoint(da.min),zn.expandByPoint(da.max))}zn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)en.fromBufferAttribute(o,l),c&&(pr.fromBufferAttribute(e,l),en.add(pr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<i.count;T++)o[T]=new K,c[T]=new K;let l=new K,d=new K,h=new K,u=new dt,f=new dt,m=new dt,x=new K,g=new K;function p(T,S,M){l.fromBufferAttribute(i,T),d.fromBufferAttribute(i,S),h.fromBufferAttribute(i,M),u.fromBufferAttribute(r,T),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),d.sub(l),h.sub(l),f.sub(u),m.sub(u);let k=1/(f.x*m.y-m.x*f.y);isFinite(k)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(k),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(k),o[T].add(x),o[S].add(x),o[M].add(x),c[T].add(g),c[S].add(g),c[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let T=0,S=v.length;T<S;++T){let M=v[T],k=M.start,B=M.count;for(let I=k,O=k+B;I<O;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new K,b=new K,_=new K,w=new K;function C(T){_.fromBufferAttribute(s,T),w.copy(_);let S=o[T];y.copy(S),y.sub(_.multiplyScalar(_.dot(S))).normalize(),b.crossVectors(w,S);let k=b.dot(c[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,k)}for(let T=0,S=v.length;T<S;++T){let M=v[T],k=M.start,B=M.count;for(let I=k,O=k+B;I<O;I+=3)C(e.getX(I+0)),C(e.getX(I+1)),C(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new K,r=new K,a=new K,o=new K,c=new K,l=new K,d=new K,h=new K;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(d),c.add(d),l.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d),f=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*d;for(let p=0;p<d;p++)u[m++]=l[f++]}return new ft(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,h=l.length;d<h;d++){let u=l[d],f=e(u,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],h=r[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new pt,Ls=new Sr,Eo=new ds,tf=new K,To=new K,Ao=new K,Co=new K,_h=new K,Ro=new K,nf=new K,Lo=new K,Gt=class extends kn{constructor(e=new mt,t=new va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=o[c],h=r[c];d!==0&&(_h.fromBufferAttribute(h,e),a?Ro.addScaledVector(_h,d):Ro.addScaledVector(_h.sub(t),d))}t.add(Ro)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(Eo.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Eo,tf)===null||Ls.origin.distanceToSquared(tf)>(e.far-e.near)**2))&&(ef.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(ef),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=v,_=y;b<_;b+=3){let w=o.getX(b),C=o.getX(b+1),T=o.getX(b+2);s=ko(this,p,e,i,l,d,h,w,C,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);s=ko(this,a,e,i,l,d,h,v,y,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=v,_=y;b<_;b+=3){let w=b,C=b+1,T=b+2;s=ko(this,p,e,i,l,d,h,w,C,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=g,y=g+1,b=g+2;s=ko(this,a,e,i,l,d,h,v,y,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function yg(n,e,t,i,s,r,a,o){let c;if(e.side===on?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Qn,o),c===null)return null;Lo.copy(o),Lo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Lo);return l<t.near||l>t.far?null:{distance:l,point:Lo.clone(),object:n}}function ko(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,To),n.getVertexPosition(c,Ao),n.getVertexPosition(l,Co);let d=yg(n,e,t,i,To,Ao,Co,nf);if(d){let h=new K;ls.getBarycoord(nf,To,Ao,Co,h),s&&(d.uv=ls.getInterpolatedAttribute(s,o,c,l,h,new dt)),r&&(d.uv1=ls.getInterpolatedAttribute(r,o,c,l,h,new dt)),a&&(d.normal=ls.getInterpolatedAttribute(a,o,c,l,h,new K),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new K,materialIndex:0};ls.getNormal(To,Ao,Co,u.normal),d.face=u,d.barycoord=h}return d}var us=class n extends mt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],h=[],u=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(h,2));function m(x,g,p,v,y,b,_,w,C,T,S){let M=b/C,k=_/T,B=b/2,I=_/2,O=w/2,U=C+1,A=T+1,z=0,L=0,D=new K;for(let H=0;H<A;H++){let X=H*k-I;for(let te=0;te<U;te++){let de=te*M-B;D[x]=de*v,D[g]=X*y,D[p]=O,l.push(D.x,D.y,D.z),D[x]=0,D[g]=0,D[p]=w>0?1:-1,d.push(D.x,D.y,D.z),h.push(te/C),h.push(1-H/T),z+=1}}for(let H=0;H<T;H++)for(let X=0;X<C;X++){let te=u+X+U*H,de=u+X+U*(H+1),be=u+(X+1)+U*(H+1),se=u+(X+1)+U*H;c.push(te,de,se),c.push(de,be,se),L+=6}o.addGroup(f,L,S),f+=L,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function mn(n){let e={};for(let t=0;t<n.length;t++){let i=Os(n[t]);for(let s in i)e[s]=i[s]}return e}function _g(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var ip={clone:Os,merge:mn},wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wg,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=_g(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},_a=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new K,sf=new dt,rf=new dt,Xt=class extends _a{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,sf,rf),t.subVectors(rf,sf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,Er=class extends kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Xt(mr,gr,e,t);r.layers=this.layers,this.add(r);let a=new Xt(mr,gr,e,t);a.layers=this.layers,this.add(a);let o=new Xt(mr,gr,e,t);o.layers=this.layers,this.add(o);let c=new Xt(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new Xt(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},wa=class extends _n{constructor(e=[],t=Bs,i,s,r,a,o,c,l,d){super(e,t,i,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tr=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new wa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new us(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:qi});r.uniforms.tEquirect.value=t;let a=new Gt(s,r),o=t.minFilter;return t.minFilter===Si&&(t.minFilter=Ln),new Er(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Gn=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sg={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Us=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var wh=new K,Eg=new K,Tg=new $e,Zn=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wh.subVectors(i,t).cross(Eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Tg.getNormalMatrix(e),s=this.coplanarPoint(wh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new ds,Ag=new dt(.5,.5),Po=new K,Ma=class{constructor(e=new Zn,t=new Zn,i=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],h=r[5],u=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],y=r[13],b=r[14],_=r[15];if(s[0].setComponents(l-a,f-d,p-m,_-v).normalize(),s[1].setComponents(l+a,f+d,p+m,_+v).normalize(),s[2].setComponents(l+o,f+h,p+x,_+y).normalize(),s[3].setComponents(l-o,f-h,p-x,_-y).normalize(),i)s[4].setComponents(c,u,g,b).normalize(),s[5].setComponents(l-c,f-u,p-g,_-b).normalize();else if(s[4].setComponents(l-c,f-u,p-g,_-b).normalize(),t===di)s[5].setComponents(l+c,f+u,p+g,_+b).normalize();else if(t===ma)s[5].setComponents(c,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=Ag.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ko=class extends Hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jo=new K,$o=new K,af=new pt,ua=new Sr,Io=new ds,Mh=new K,of=new K,Yo=class extends kn{constructor(e=new mt,t=new Ko){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Jo.fromBufferAttribute(t,s-1),$o.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Jo.distanceTo($o);e.setAttribute("lineDistance",new St(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;af.copy(s).invert(),ua.copy(e.ray).applyMatrix4(af);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=d.getX(x),v=d.getX(x+1),y=Do(this,e,ua,c,p,v,x);y&&t.push(y)}if(this.isLineLoop){let x=d.getX(m-1),g=d.getX(f),p=Do(this,e,ua,c,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=Do(this,e,ua,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Do(this,e,ua,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Do(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Jo.fromBufferAttribute(o,s),$o.fromBufferAttribute(o,r),t.distanceSqToSegment(Jo,$o,Mh,of)>i)return;Mh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Mh);if(!(l<e.near||l>e.far))return{distance:l,point:of.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var cf=new K,lf=new K,Sa=class extends Yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)cf.fromBufferAttribute(t,s),lf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+cf.distanceTo(lf);e.setAttribute("lineDistance",new St(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zo=class extends Hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hf=new pt,Rh=new Sr,Fo=new ds,Uo=new K,Ea=class extends kn{constructor(e=new mt,t=new Zo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;hf.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(hf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=u,x=f;m<x;m++){let g=l.getX(m);Uo.fromBufferAttribute(h,g),df(Uo,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=u,x=f;m<x;m++)Uo.fromBufferAttribute(h,m),df(Uo,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function df(n,e,t,i,s,r,a){let o=Rh.distanceSqToPoint(n);if(o<t){let c=new K;Rh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Vi=class extends _n{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},fs=class extends _n{constructor(e,t,i=fi,s,r,a,o=rn,c=rn,l,d=yr,h=1){if(d!==yr&&d!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ta=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var wn=class n extends mt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,d=c+1,h=e/o,u=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<d;p++){let v=p*u-a;for(let y=0;y<l;y++){let b=y*h-r;m.push(b,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let y=v+l*p,b=v+l*(p+1),_=v+1+l*(p+1),w=v+1+l*p;f.push(y,b,w),f.push(b,_,w)}this.setIndex(f),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cr=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function No(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Cg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ns=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends Ns{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eh:r=e,o=2*t-i;break;case Th:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Eh:a=e,c=2*i-t;break;case Th:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,b=f*g-f*x;for(let _=0;_!==o;++_)r[_]=p*a[d+_]+v*a[l+_]+y*a[c+_]+b*a[h+_];return r}},tc=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(i-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*d;return r}},nc=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=No(t,this.TimeBufferType),this.values=No(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fa:t=this.InterpolantFactoryMethodDiscrete;break;case Vo:t=this.InterpolantFactoryMethodLinear;break;case Bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Cg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,u=h-i,f=h+i;for(let m=0;m!==i;++m){let x=t[h+m];if(x!==t[u+m]||x!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Vo;var ps=class extends Vn{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=fa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};ic.prototype.ValueTypeName="color";var sc=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};sc.prototype.ValueTypeName="number";var rc=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)ui.slerpFlat(r,0,a,l-o,a,l,c);return r}},Aa=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Vn{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=fa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};ac.prototype.ValueTypeName="vector";var zo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},oc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sp=new oc,Rr=class{constructor(e){this.manager=e!==void 0?e:sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=new WeakMap,cc=class extends Rr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=zo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=xr.get(a);h===void 0&&(h=[],xr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=_r("img");function c(){d(),t&&t(this);let h=xr.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onLoad&&f.onLoad(this)}xr.delete(this),r.manager.itemEnd(e)}function l(h){d(),s&&s(h),zo.remove(`image:${e}`);let u=xr.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(h)}xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zo.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Ca=class extends Rr{constructor(e){super(e)}load(e,t,i,s){let r=new _n,a=new cc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var gs=class extends _a{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var lc=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Kh="\\[\\]\\.:\\/",Rg=new RegExp("["+Kh+"]","g"),Jh="[^"+Kh+"]",Lg="[^"+Kh.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Jh),Pg=/(WCOD+)?/.source.replace("WCOD",Lg),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),Fg=new RegExp("^"+kg+Pg+Ig+Dg+"$"),Ug=["material","materials","bones","map"],Lh=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(e){let t=Fg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ug.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Lh;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v3=new Float32Array(1);function $h(n,e,t,i){let s=Ng(i);switch(t){case Gh:return n*e;case Vh:return n*e/s.components*s.byteLength;case Mc:return n*e/s.components*s.byteLength;case qh:return n*e*2/s.components*s.byteLength;case Sc:return n*e*2/s.components*s.byteLength;case Hh:return n*e*3/s.components*s.byteLength;case ti:return n*e*4/s.components*s.byteLength;case Ec:return n*e*4/s.components*s.byteLength;case ka:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Rc:return Math.max(n,16)*Math.max(e,8)/4;case Tc:case Cc:return Math.max(n,8)*Math.max(e,8)/2;case Lc:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xc:case Kc:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $c:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zc:case Qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ng(n){switch(n){case pn:case Nh:return{byteLength:1,components:1};case Lr:case Bh:case ei:return{byteLength:2,components:1};case _c:case wc:return{byteLength:2,components:4};case fi:case yc:case Ei:return{byteLength:4,components:1};case zh:case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cp(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function zg(n){let e=new WeakMap;function t(o,c){let l=o.array,d=o.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let d=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,d);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,h[u]=x)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];n.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ex=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,lx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,dx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,yx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ax=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Px=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Bx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,s1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,l1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,M1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,S1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,E1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,A1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,R1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,I1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,D1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,B1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,j1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,X1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,K1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Z1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Q1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ev=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,av=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ov=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,pv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:Og,alphahash_pars_fragment:Gg,alphamap_fragment:Hg,alphamap_pars_fragment:Vg,alphatest_fragment:qg,alphatest_pars_fragment:Wg,aomap_fragment:jg,aomap_pars_fragment:Xg,batching_pars_vertex:Kg,batching_vertex:Jg,begin_vertex:$g,beginnormal_vertex:Yg,bsdfs:Zg,iridescence_fragment:Qg,bumpmap_pars_fragment:ex,clipping_planes_fragment:tx,clipping_planes_pars_fragment:nx,clipping_planes_pars_vertex:ix,clipping_planes_vertex:sx,color_fragment:rx,color_pars_fragment:ax,color_pars_vertex:ox,color_vertex:cx,common:lx,cube_uv_reflection_fragment:hx,defaultnormal_vertex:dx,displacementmap_pars_vertex:ux,displacementmap_vertex:fx,emissivemap_fragment:px,emissivemap_pars_fragment:mx,colorspace_fragment:gx,colorspace_pars_fragment:xx,envmap_fragment:vx,envmap_common_pars_fragment:bx,envmap_pars_fragment:yx,envmap_pars_vertex:_x,envmap_physical_pars_fragment:Px,envmap_vertex:wx,fog_vertex:Mx,fog_pars_vertex:Sx,fog_fragment:Ex,fog_pars_fragment:Tx,gradientmap_pars_fragment:Ax,lightmap_pars_fragment:Cx,lights_lambert_fragment:Rx,lights_lambert_pars_fragment:Lx,lights_pars_begin:kx,lights_toon_fragment:Ix,lights_toon_pars_fragment:Dx,lights_phong_fragment:Fx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Nx,lights_physical_pars_fragment:Bx,lights_fragment_begin:zx,lights_fragment_maps:Ox,lights_fragment_end:Gx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Wx,map_fragment:jx,map_pars_fragment:Xx,map_particle_fragment:Kx,map_particle_pars_fragment:Jx,metalnessmap_fragment:$x,metalnessmap_pars_fragment:Yx,morphinstance_vertex:Zx,morphcolor_vertex:Qx,morphnormal_vertex:e1,morphtarget_pars_vertex:t1,morphtarget_vertex:n1,normal_fragment_begin:i1,normal_fragment_maps:s1,normal_pars_fragment:r1,normal_pars_vertex:a1,normal_vertex:o1,normalmap_pars_fragment:c1,clearcoat_normal_fragment_begin:l1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:u1,opaque_fragment:f1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:x1,dithering_pars_fragment:v1,roughnessmap_fragment:b1,roughnessmap_pars_fragment:y1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:w1,shadowmap_vertex:M1,shadowmask_pars_fragment:S1,skinbase_vertex:E1,skinning_pars_vertex:T1,skinning_vertex:A1,skinnormal_vertex:C1,specularmap_fragment:R1,specularmap_pars_fragment:L1,tonemapping_fragment:k1,tonemapping_pars_fragment:P1,transmission_fragment:I1,transmission_pars_fragment:D1,uv_pars_fragment:F1,uv_pars_vertex:U1,uv_vertex:N1,worldpos_vertex:B1,background_vert:z1,background_frag:O1,backgroundCube_vert:G1,backgroundCube_frag:H1,cube_vert:V1,cube_frag:q1,depth_vert:W1,depth_frag:j1,distanceRGBA_vert:X1,distanceRGBA_frag:K1,equirect_vert:J1,equirect_frag:$1,linedashed_vert:Y1,linedashed_frag:Z1,meshbasic_vert:Q1,meshbasic_frag:ev,meshlambert_vert:tv,meshlambert_frag:nv,meshmatcap_vert:iv,meshmatcap_frag:sv,meshnormal_vert:rv,meshnormal_frag:av,meshphong_vert:ov,meshphong_frag:cv,meshphysical_vert:lv,meshphysical_frag:hv,meshtoon_vert:dv,meshtoon_frag:uv,points_vert:fv,points_frag:pv,shadow_vert:mv,shadow_frag:gv,sprite_vert:xv,sprite_frag:vv},Se={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ti={basic:{uniforms:mn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:mn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new rt(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:mn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:mn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:mn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new rt(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:mn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:mn([Se.points,Se.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:mn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:mn([Se.common,Se.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:mn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:mn([Se.sprite,Se.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:mn([Se.common,Se.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:mn([Se.lights,Se.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Ti.physical={uniforms:mn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var el={r:0,b:0,g:0},Gs=new wi,bv=new pt;function yv(n,e,t,i,s,r,a){let o=new rt(0),c=r===!0?0:1,l,d,h=null,u=0,f=null;function m(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function x(y){let b=!1,_=m(y);_===null?p(o,c):_&&_.isColor&&(p(_,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,b){let _=m(b);_&&(_.isCubeTexture||_.mapping===Ra)?(d===void 0&&(d=new Gt(new us(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Os(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Gs.copy(b.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(Gs)),d.material.toneMapped=ht.getTransfer(_.colorSpace)!==vt,(h!==_||u!==_.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Gt(new wn(2,2),new Hn({name:"BackgroundMaterial",uniforms:Os(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ht.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(el,Xh(n)),i.buffers.color.setClear(el.r,el.g,el.b,b,a)}function v(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:x,addToRenderList:g,dispose:v}}function _v(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(M,k,B,I,O){let U=!1,A=h(I,B,k);r!==A&&(r=A,l(r.object)),U=f(M,I,B,O),U&&m(M,I,B,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(M,k,B,I),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function d(M){return n.deleteVertexArray(M)}function h(M,k,B){let I=B.wireframe===!0,O=i[M.id];O===void 0&&(O={},i[M.id]=O);let U=O[k.id];U===void 0&&(U={},O[k.id]=U);let A=U[I];return A===void 0&&(A=u(c()),U[I]=A),A}function u(M){let k=[],B=[],I=[];for(let O=0;O<t;O++)k[O]=0,B[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:I,object:M,attributes:{},index:null}}function f(M,k,B,I){let O=r.attributes,U=k.attributes,A=0,z=B.getAttributes();for(let L in z)if(z[L].location>=0){let H=O[L],X=U[L];if(X===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),H===void 0||H.attribute!==X||X&&H.data!==X.data)return!0;A++}return r.attributesNum!==A||r.index!==I}function m(M,k,B,I){let O={},U=k.attributes,A=0,z=B.getAttributes();for(let L in z)if(z[L].location>=0){let H=U[L];H===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(H=M.instanceColor));let X={};X.attribute=H,H&&H.data&&(X.data=H.data),O[L]=X,A++}r.attributes=O,r.attributesNum=A,r.index=I}function x(){let M=r.newAttributes;for(let k=0,B=M.length;k<B;k++)M[k]=0}function g(M){p(M,0)}function p(M,k){let B=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;B[M]=1,I[M]===0&&(n.enableVertexAttribArray(M),I[M]=1),O[M]!==k&&(n.vertexAttribDivisor(M,k),O[M]=k)}function v(){let M=r.newAttributes,k=r.enabledAttributes;for(let B=0,I=k.length;B<I;B++)k[B]!==M[B]&&(n.disableVertexAttribArray(B),k[B]=0)}function y(M,k,B,I,O,U,A){A===!0?n.vertexAttribIPointer(M,k,B,O,U):n.vertexAttribPointer(M,k,B,I,O,U)}function b(M,k,B,I){x();let O=I.attributes,U=B.getAttributes(),A=k.defaultAttributeValues;for(let z in U){let L=U[z];if(L.location>=0){let D=O[z];if(D===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(D=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(D=M.instanceColor)),D!==void 0){let H=D.normalized,X=D.itemSize,te=e.get(D);if(te===void 0)continue;let de=te.buffer,be=te.type,se=te.bytesPerElement,j=be===n.INT||be===n.UNSIGNED_INT||D.gpuType===yc;if(D.isInterleavedBufferAttribute){let ie=D.data,le=ie.stride,ge=D.offset;if(ie.isInstancedInterleavedBuffer){for(let ae=0;ae<L.locationSize;ae++)p(L.location+ae,ie.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ae=0;ae<L.locationSize;ae++)g(L.location+ae);n.bindBuffer(n.ARRAY_BUFFER,de);for(let ae=0;ae<L.locationSize;ae++)y(L.location+ae,X/L.locationSize,be,H,le*se,(ge+X/L.locationSize*ae)*se,j)}else{if(D.isInstancedBufferAttribute){for(let ie=0;ie<L.locationSize;ie++)p(L.location+ie,D.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let ie=0;ie<L.locationSize;ie++)g(L.location+ie);n.bindBuffer(n.ARRAY_BUFFER,de);for(let ie=0;ie<L.locationSize;ie++)y(L.location+ie,X/L.locationSize,be,H,X*se,X/L.locationSize*ie*se,j)}}else if(A!==void 0){let H=A[z];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(L.location,H);break;case 3:n.vertexAttrib3fv(L.location,H);break;case 4:n.vertexAttrib4fv(L.location,H);break;default:n.vertexAttrib1fv(L.location,H)}}}}v()}function _(){T();for(let M in i){let k=i[M];for(let B in k){let I=k[B];for(let O in I)d(I[O].object),delete I[O];delete k[B]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let k=i[M.id];for(let B in k){let I=k[B];for(let O in I)d(I[O].object),delete I[O];delete k[B]}delete i[M.id]}function C(M){for(let k in i){let B=i[k];if(B[M.id]===void 0)continue;let I=B[M.id];for(let O in I)d(I[O].object),delete I[O];delete B[M.id]}}function T(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:S,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function wv(n,e,t){let i;function s(l){i=l}function r(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function a(l,d,h){h!==0&&(n.drawArraysInstanced(i,l,d,h),t.update(d,i,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,h);let f=0;for(let m=0;m<h;m++)f+=d[m];t.update(f,i,1)}function c(l,d,h,u){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],d[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,d,0,u,0,h);let m=0;for(let x=0;x<h;x++)m+=d[x]*u[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Mv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==ti&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let T=C===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==pn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ei&&!T)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:_,maxSamples:w}}function Sv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Zn,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?d(null):l();else{let v=r?0:i,y=v*4,b=p.clippingState||null;c.value=b,b=d(m,u,y,f);for(let _=0;_!==y;++_)b[_]=t[_];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,b=f;y!==x;++y,b+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Ev(n){let e=new WeakMap;function t(a,o){return o===xc?a.mapping=Bs:o===vc&&(a.mapping=zs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===xc||o===vc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Tr(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ur=4,rp=[.125,.215,.35,.446,.526,.582],qs=20,Yh=new gs,ap=new rt,Zh=null,Qh=0,ed=0,td=!1,Vs=(1+Math.sqrt(5))/2,Fr=1/Vs,op=[new K(-Vs,Fr,0),new K(Vs,Fr,0),new K(-Fr,0,Vs),new K(Fr,0,Vs),new K(0,Vs,-Fr),new K(0,Vs,Fr),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],Tv=new K,il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Tv}=r;Zh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zh,Qh,ed),this._renderer.xr.enabled=td,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:ei,format:ti,colorSpace:Fs,depthBuffer:!1},s=cp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Av(r)),this._blurMaterial=Cv(r,e,t)}return s}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,Yh)}_sceneToCubeUV(e,t,i,s,r){let c=new Xt(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ap),h.toneMapping=Wi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new va({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new Gt(new us,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(ap),p=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[y],r.y,r.z)):b===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[y]));let _=this._cubeSize;tl(s,b*_,y>2?_:0,_,_),h.setRenderTarget(s),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Bs||e.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;tl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Yh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=op[(s-r-1)%op.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new Gt(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*qs-1),x=r/m,g=isFinite(r)?1+Math.floor(d*x):qs;g>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qs}`);let p=[],v=0;for(let C=0;C<qs;++C){let T=C/x,S=Math.exp(-T*T/2);p.push(S),C===0?v+=S:C<g&&(v+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;let b=this._sizeLods[s],_=3*b*(s>y-Ur?s-y+Ur:0),w=4*(this._cubeSize-b);tl(t,_,w,3*b,2*b),c.setRenderTarget(t),c.render(h,Yh)}};function Av(n){let e=[],t=[],i=[],s=n,r=n-Ur+1+rp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Ur?c=rp[a-n+Ur-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*f),y=new Float32Array(g*m*f),b=new Float32Array(p*m*f);for(let w=0;w<f;w++){let C=w%3*2/3-1,T=w>2?0:-1,S=[C,T,0,C+2/3,T,0,C+2/3,T+1,0,C,T,0,C+2/3,T+1,0,C,T+1,0];v.set(S,x*m*w),y.set(u,g*m*w);let M=[w,w,w,w,w,w];b.set(M,p*m*w)}let _=new mt;_.setAttribute("position",new ft(v,x)),_.setAttribute("uv",new ft(y,g)),_.setAttribute("faceIndex",new ft(b,p)),e.push(_),s>Ur&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function cp(n,e,t){let i=new an(n,e,t);return i.texture.mapping=Ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Cv(n,e,t){let i=new Float32Array(qs),s=new K(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function lp(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function hp(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function dd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Rv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===xc||c===vc,d=c===Bs||c===zs;if(l||d){let h=e.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new il(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return l&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new il(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Lv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&wr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function kv(n,e,t,i){let s={},r=new WeakMap;function a(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(h){let u=h.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function l(h){let u=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let y=0,b=v.length;y<b;y+=3){let _=v[y+0],w=v[y+1],C=v[y+2];u.push(_,w,w,C,C,_)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let _=y+0,w=y+1,C=y+2;u.push(_,w,w,C,C,_)}}else return;let g=new(jh(u)?ya:ba)(u,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function d(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function Pv(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function l(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,u*a,m),t.update(f,i,m))}function d(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function h(u,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*x[v];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Iv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Dv(n,e,t){let i=new WeakMap,s=new ot;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==h){let S=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,_=1;b>e.maxTextureSize&&(_=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*_*4*h),C=new ga(w,b,_,h);C.type=Ei,C.needsUpdate=!0;let T=y*4;for(let M=0;M<h;M++){let k=g[M],B=p[M],I=v[M],O=b*_*4*M;for(let U=0;U<k.count;U++){let A=U*T;f===!0&&(s.fromBufferAttribute(k,U),w[O+A+0]=s.x,w[O+A+1]=s.y,w[O+A+2]=s.z,w[O+A+3]=0),m===!0&&(s.fromBufferAttribute(B,U),w[O+A+4]=s.x,w[O+A+5]=s.y,w[O+A+6]=s.z,w[O+A+7]=0),x===!0&&(s.fromBufferAttribute(I,U),w[O+A+8]=s.x,w[O+A+9]=s.y,w[O+A+10]=s.z,w[O+A+11]=I.itemSize===4?s.w:1)}}u={count:h,texture:C,size:new dt(b,_)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Fv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Rp=new _n,dp=new fs(1,1),Lp=new ga,kp=new Xo,Pp=new wa,up=[],fp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function Br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=up[s];if(r===void 0&&(r=new Float32Array(s),up[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rl(n,e){let t=fp[e];t===void 0&&(t=new Int32Array(e),fp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Uv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function Ov(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;gp.set(i),n.uniformMatrix2fv(this.addr,!1,gp),$t(t,i)}}function Gv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;mp.set(i),n.uniformMatrix3fv(this.addr,!1,mp),$t(t,i)}}function Hv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;pp.set(i),n.uniformMatrix4fv(this.addr,!1,pp),$t(t,i)}}function Vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function Xv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function Yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(dp.compareFunction=Ir,r=dp):r=Rp,t.setTexture2D(e||r,s)}function Zv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||kp,s)}function Qv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Pp,s)}function eb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lp,s)}function tb(n){switch(n){case 5126:return Uv;case 35664:return Nv;case 35665:return Bv;case 35666:return zv;case 35674:return Ov;case 35675:return Gv;case 35676:return Hv;case 5124:case 35670:return Vv;case 35667:case 35671:return qv;case 35668:case 35672:return Wv;case 35669:case 35673:return jv;case 5125:return Xv;case 36294:return Kv;case 36295:return Jv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return eb}}function nb(n,e){n.uniform1fv(this.addr,e)}function ib(n,e){let t=Br(e,this.size,2);n.uniform2fv(this.addr,t)}function sb(n,e){let t=Br(e,this.size,3);n.uniform3fv(this.addr,t)}function rb(n,e){let t=Br(e,this.size,4);n.uniform4fv(this.addr,t)}function ab(n,e){let t=Br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ob(n,e){let t=Br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cb(n,e){let t=Br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lb(n,e){n.uniform1iv(this.addr,e)}function hb(n,e){n.uniform2iv(this.addr,e)}function db(n,e){n.uniform3iv(this.addr,e)}function ub(n,e){n.uniform4iv(this.addr,e)}function fb(n,e){n.uniform1uiv(this.addr,e)}function pb(n,e){n.uniform2uiv(this.addr,e)}function mb(n,e){n.uniform3uiv(this.addr,e)}function gb(n,e){n.uniform4uiv(this.addr,e)}function xb(n,e,t){let i=this.cache,s=e.length,r=rl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Rp,r[a])}function vb(n,e,t){let i=this.cache,s=e.length,r=rl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kp,r[a])}function bb(n,e,t){let i=this.cache,s=e.length,r=rl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Pp,r[a])}function yb(n,e,t){let i=this.cache,s=e.length,r=rl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lp,r[a])}function _b(n){switch(n){case 5126:return nb;case 35664:return ib;case 35665:return sb;case 35666:return rb;case 35674:return ab;case 35675:return ob;case 35676:return cb;case 5124:case 35670:return lb;case 35667:case 35671:return hb;case 35668:case 35672:return db;case 35669:case 35673:return ub;case 5125:return fb;case 36294:return pb;case 36295:return mb;case 36296:return gb;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return yb}}var id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tb(t.type)}},sd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_b(t.type)}},rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},nd=/(\w+)(\])?(\[|\.)?/g;function xp(n,e){n.seq.push(e),n.map[e.id]=e}function wb(n,e,t){let i=n.name,s=i.length;for(nd.lastIndex=0;;){let r=nd.exec(i),a=nd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){xp(t,l===void 0?new id(o,n,e):new sd(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new rd(o),xp(t,h)),t=h}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);wb(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function vp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Mb=37297,Sb=0;function Eb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var bp=new $e;function Tb(n){ht._getMatrix(bp,ht.workingColorSpace,n);let e=`mat3( ${bp.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case pa:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Eb(n.getShaderSource(e),o)}else return r}function Ab(n,e){let t=Tb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cb(n,e){let t;switch(e){case Ff:t="Linear";break;case Uf:t="Reinhard";break;case Nf:t="Cineon";break;case Bf:t="ACESFilmic";break;case Of:t="AgX";break;case Gf:t="Neutral";break;case zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new K;function Rb(){ht.getLuminanceCoefficients(nl);let n=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function kb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Pb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ua(n){return n!==""}function _p(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(n){return n.replace(Ib,Fb)}var Db=new Map;function Fb(n,e){let t=Ye[e];if(t===void 0){let i=Db.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ad(t)}var Ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(n){return n.replace(Ub,Nb)}function Nb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Bb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===pf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function zb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bs:case zs:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ob(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case zs:e="ENVMAP_MODE_REFRACTION";break}return e}function Gb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fh:e="ENVMAP_BLENDING_MULTIPLY";break;case If:e="ENVMAP_BLENDING_MIX";break;case Df:e="ENVMAP_BLENDING_ADD";break}return e}function Hb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Vb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Bb(t),l=zb(t),d=Ob(t),h=Gb(t),u=Hb(t),f=Lb(t),m=kb(r),x=s.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ua).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ua).join(`
`),p.length>0&&(p+=`
`)):(g=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),p=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Wi?Cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Ab("linearToOutputTexel",t.outputColorSpace),Rb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ua).join(`
`)),a=ad(a),a=_p(a,t),a=wp(a,t),o=ad(o),o=_p(o,t),o=wp(o,t),a=Mp(a),o=Mp(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+g+a,b=v+p+o,_=vp(s,s.VERTEX_SHADER,y),w=vp(s,s.FRAGMENT_SHADER,b);s.attachShader(x,_),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(k){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(_)||"",O=s.getShaderInfoLog(w)||"",U=B.trim(),A=I.trim(),z=O.trim(),L=!0,D=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,_,w);else{let H=yp(s,_,"vertex"),X=yp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+U+`
`+H+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(A===""||z==="")&&(D=!1);D&&(k.diagnostics={runnable:L,programLog:U,vertexShader:{log:A,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(_),s.deleteShader(w),T=new Nr(s,x),S=Pb(s,x)}let T;this.getUniforms=function(){return T===void 0&&C(this),T};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Mb)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=w,this}var qb=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cd(e),t.set(e,i)),i}},cd=class{constructor(e){this.id=qb++,this.code=e,this.usedTimes=0}};function Wb(n,e,t,i,s,r,a){let o=new xa,c=new od,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,k,B,I){let O=B.fog,U=I.geometry,A=S.isMeshStandardMaterial?B.environment:null,z=(S.isMeshStandardMaterial?t:e).get(S.envMap||A),L=z&&z.mapping===Ra?z.image.height:null,D=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let H=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,X=H!==void 0?H.length:0,te=0;U.morphAttributes.position!==void 0&&(te=1),U.morphAttributes.normal!==void 0&&(te=2),U.morphAttributes.color!==void 0&&(te=3);let de,be,se,j;if(D){let lt=Ti[D];de=lt.vertexShader,be=lt.fragmentShader}else de=S.vertexShader,be=S.fragmentShader,c.update(S),se=c.getVertexShaderID(S),j=c.getFragmentShaderID(S);let ie=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),ge=I.isInstancedMesh===!0,ae=I.isBatchedMesh===!0,Ee=!!S.map,We=!!S.matcap,N=!!z,Ke=!!S.aoMap,De=!!S.lightMap,Re=!!S.bumpMap,Me=!!S.normalMap,tt=!!S.displacementMap,ke=!!S.emissiveMap,je=!!S.metalnessMap,Mt=!!S.roughnessMap,bt=S.anisotropy>0,F=S.clearcoat>0,E=S.dispersion>0,P=S.iridescence>0,V=S.sheen>0,$=S.transmission>0,J=bt&&!!S.anisotropyMap,ye=F&&!!S.clearcoatMap,ee=F&&!!S.clearcoatNormalMap,he=F&&!!S.clearcoatRoughnessMap,ve=P&&!!S.iridescenceMap,re=P&&!!S.iridescenceThicknessMap,fe=V&&!!S.sheenColorMap,Te=V&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,xe=!!S.specularColorMap,Ve=!!S.specularIntensityMap,G=$&&!!S.transmissionMap,pe=$&&!!S.thicknessMap,_e=!!S.gradientMap,Le=!!S.alphaMap,ue=S.alphaTest>0,oe=!!S.alphaHash,Ce=!!S.extensions,Xe=Wi;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let gt={shaderID:D,shaderType:S.type,shaderName:S.name,vertexShader:de,fragmentShader:be,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ae,batchingColor:ae&&I._colorsTexture!==null,instancing:ge,instancingColor:ge&&I.instanceColor!==null,instancingMorph:ge&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Fs,alphaToCoverage:!!S.alphaToCoverage,map:Ee,matcap:We,envMap:N,envMapMode:N&&z.mapping,envMapCubeUVHeight:L,aoMap:Ke,lightMap:De,bumpMap:Re,normalMap:Me,displacementMap:u&&tt,emissiveMap:ke,normalMapObjectSpace:Me&&S.normalMapType===jf,normalMapTangentSpace:Me&&S.normalMapType===Wf,metalnessMap:je,roughnessMap:Mt,anisotropy:bt,anisotropyMap:J,clearcoat:F,clearcoatMap:ye,clearcoatNormalMap:ee,clearcoatRoughnessMap:he,dispersion:E,iridescence:P,iridescenceMap:ve,iridescenceThicknessMap:re,sheen:V,sheenColorMap:fe,sheenRoughnessMap:Te,specularMap:Ie,specularColorMap:xe,specularIntensityMap:Ve,transmission:$,transmissionMap:G,thicknessMap:pe,gradientMap:_e,opaque:S.transparent===!1&&S.blending===Is&&S.alphaToCoverage===!1,alphaMap:Le,alphaTest:ue,alphaHash:oe,combine:S.combine,mapUv:Ee&&x(S.map.channel),aoMapUv:Ke&&x(S.aoMap.channel),lightMapUv:De&&x(S.lightMap.channel),bumpMapUv:Re&&x(S.bumpMap.channel),normalMapUv:Me&&x(S.normalMap.channel),displacementMapUv:tt&&x(S.displacementMap.channel),emissiveMapUv:ke&&x(S.emissiveMap.channel),metalnessMapUv:je&&x(S.metalnessMap.channel),roughnessMapUv:Mt&&x(S.roughnessMap.channel),anisotropyMapUv:J&&x(S.anisotropyMap.channel),clearcoatMapUv:ye&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Te&&x(S.sheenRoughnessMap.channel),specularMapUv:Ie&&x(S.specularMap.channel),specularColorMapUv:xe&&x(S.specularColorMap.channel),specularIntensityMapUv:Ve&&x(S.specularIntensityMap.channel),transmissionMapUv:G&&x(S.transmissionMap.channel),thicknessMapUv:pe&&x(S.thicknessMap.channel),alphaMapUv:Le&&x(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Me||bt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Ee||Le),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Ee&&S.map.isVideoTexture===!0&&ht.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:ke&&S.emissiveMap.isVideoTexture===!0&&ht.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Kt,flipSided:S.side===on,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ce&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&S.extensions.multiDraw===!0||ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let k in S.defines)M.push(k),M.push(S.defines[k]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function b(S){let M=m[S.type],k;if(M){let B=Ti[M];k=ip.clone(B.uniforms)}else k=S.uniforms;return k}function _(S,M){let k;for(let B=0,I=d.length;B<I;B++){let O=d[B];if(O.cacheKey===M){k=O,++k.usedTimes;break}}return k===void 0&&(k=new Vb(n,M,S,r),d.push(k)),k}function w(S){if(--S.usedTimes===0){let M=d.indexOf(S);d[M]=d[d.length-1],d.pop(),S.destroy()}}function C(S){c.remove(S)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:_,releaseProgram:w,releaseShaderCache:C,programs:d,dispose:T}}function jb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Xb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ep(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Tp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,u,f,m,x,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function o(h,u,f,m,x,g){let p=a(h,u,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,u,f,m,x,g){let p=a(h,u,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,u){t.length>1&&t.sort(h||Xb),i.length>1&&i.sort(u||Ep),s.length>1&&s.sort(u||Ep)}function d(){for(let h=e,u=n.length;h<u;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:d,sort:l}}function Kb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Tp,n.set(i,[a])):s>=r.length?(a=new Tp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Jb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new rt};break;case"SpotLight":t={position:new K,direction:new K,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function $b(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Yb=0;function Zb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qb(n){let e=new Jb,t=$b(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new K);let s=new K,r=new pt,a=new pt;function o(l){let d=0,h=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,v=0,y=0,b=0,_=0,w=0,C=0;l.sort(Zb);for(let S=0,M=l.length;S<M;S++){let k=l[S],B=k.color,I=k.intensity,O=k.distance,U=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)d+=B.r*I,h+=B.g*I,u+=B.b*I;else if(k.isLightProbe){for(let A=0;A<9;A++)i.probe[A].addScaledVector(k.sh.coefficients[A],I);C++}else if(k.isDirectionalLight){let A=e.get(k);if(A.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let z=k.shadow,L=t.get(k);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,i.directionalShadow[f]=L,i.directionalShadowMap[f]=U,i.directionalShadowMatrix[f]=k.shadow.matrix,v++}i.directional[f]=A,f++}else if(k.isSpotLight){let A=e.get(k);A.position.setFromMatrixPosition(k.matrixWorld),A.color.copy(B).multiplyScalar(I),A.distance=O,A.coneCos=Math.cos(k.angle),A.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),A.decay=k.decay,i.spot[x]=A;let z=k.shadow;if(k.map&&(i.spotLightMap[_]=k.map,_++,z.updateMatrices(k),k.castShadow&&w++),i.spotLightMatrix[x]=z.matrix,k.castShadow){let L=t.get(k);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,i.spotShadow[x]=L,i.spotShadowMap[x]=U,b++}x++}else if(k.isRectAreaLight){let A=e.get(k);A.color.copy(B).multiplyScalar(I),A.halfWidth.set(k.width*.5,0,0),A.halfHeight.set(0,k.height*.5,0),i.rectArea[g]=A,g++}else if(k.isPointLight){let A=e.get(k);if(A.color.copy(k.color).multiplyScalar(k.intensity),A.distance=k.distance,A.decay=k.decay,k.castShadow){let z=k.shadow,L=t.get(k);L.shadowIntensity=z.intensity,L.shadowBias=z.bias,L.shadowNormalBias=z.normalBias,L.shadowRadius=z.radius,L.shadowMapSize=z.mapSize,L.shadowCameraNear=z.camera.near,L.shadowCameraFar=z.camera.far,i.pointShadow[m]=L,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=k.shadow.matrix,y++}i.point[m]=A,m++}else if(k.isHemisphereLight){let A=e.get(k);A.skyColor.copy(k.color).multiplyScalar(I),A.groundColor.copy(k.groundColor).multiplyScalar(I),i.hemi[p]=A,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;let T=i.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==v||T.numPointShadows!==y||T.numSpotShadows!==b||T.numSpotMaps!==_||T.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=b+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,T.directionalLength=f,T.pointLength=m,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=v,T.numPointShadows=y,T.numSpotShadows=b,T.numSpotMaps=_,T.numLightProbes=C,i.version=Yb++)}function c(l,d){let h=0,u=0,f=0,m=0,x=0,g=d.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),h++}else if(y.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let b=i.rectArea[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let b=i.point[u];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:i}}function Ap(n){let e=new Qb(n),t=[],i=[];function s(d){l.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function ey(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ap(n),e.set(s,[o])):r>=a.length?(o=new Ap(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ny=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function iy(n,e,t){let i=new Ma,s=new dt,r=new dt,a=new ot,o=new Cr({depthPacking:qf}),c=new Qo,l={},d=t.maxTextureSize,h={[Qn]:on,[on]:Qn,[Kt]:Kt},u=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:ty,fragmentShader:ny}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new mt;m.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Gt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let p=this.type;this.render=function(w,C,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),B=n.state;B.setBlending(qi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=p!==Mi&&this.type===Mi,O=p===Mi&&this.type!==Mi;for(let U=0,A=w.length;U<A;U++){let z=w[U],L=z.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let D=L.getFrameExtents();if(s.multiply(D),r.copy(L.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/D.x),s.x=r.x*D.x,L.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/D.y),s.y=r.y*D.y,L.mapSize.y=r.y)),L.map===null||I===!0||O===!0){let X=this.type!==Mi?{minFilter:rn,magFilter:rn}:{};L.map!==null&&L.map.dispose(),L.map=new an(s.x,s.y,X),L.map.texture.name=z.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let H=L.getViewportCount();for(let X=0;X<H;X++){let te=L.getViewport(X);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),B.viewport(a),L.updateMatrices(z,X),i=L.getFrustum(),b(C,T,L.camera,z,this.type)}L.isPointLightShadow!==!0&&this.type===Mi&&v(L,T),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,M,k)};function v(w,C){let T=e.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new an(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,T,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,T,f,x,null)}function y(w,C,T,S){let M=null,k=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)M=k;else if(M=T.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let B=M.uuid,I=C.uuid,O=l[B];O===void 0&&(O={},l[B]=O);let U=O[I];U===void 0&&(U=M.clone(),O[I]=U,C.addEventListener("dispose",_)),M=U}if(M.visible=C.visible,M.wireframe=C.wireframe,S===Mi?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:h[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=n.properties.get(M);B.light=T}return M}function b(w,C,T,S,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Mi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let I=e.update(w),O=w.material;if(Array.isArray(O)){let U=I.groups;for(let A=0,z=U.length;A<z;A++){let L=U[A],D=O[L.materialIndex];if(D&&D.visible){let H=y(w,D,S,M);w.onBeforeShadow(n,w,C,T,I,H,L),n.renderBufferDirect(T,null,I,H,w,L),w.onAfterShadow(n,w,C,T,I,H,L)}}}else if(O.visible){let U=y(w,O,S,M);w.onBeforeShadow(n,w,C,T,I,U,null),n.renderBufferDirect(T,null,I,U,w,null),w.onAfterShadow(n,w,C,T,I,U,null)}}let B=w.children;for(let I=0,O=B.length;I<O;I++)b(B[I],C,T,S,M)}function _(w){w.target.removeEventListener("dispose",_);for(let T in l){let S=l[T],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var sy={[hc]:dc,[uc]:mc,[fc]:gc,[Ds]:pc,[dc]:hc,[mc]:uc,[gc]:fc,[pc]:Ds};function ry(n,e){function t(){let G=!1,pe=new ot,_e=null,Le=new ot(0,0,0,0);return{setMask:function(ue){_e!==ue&&!G&&(n.colorMask(ue,ue,ue,ue),_e=ue)},setLocked:function(ue){G=ue},setClear:function(ue,oe,Ce,Xe,gt){gt===!0&&(ue*=Xe,oe*=Xe,Ce*=Xe),pe.set(ue,oe,Ce,Xe),Le.equals(pe)===!1&&(n.clearColor(ue,oe,Ce,Xe),Le.copy(pe))},reset:function(){G=!1,_e=null,Le.set(-1,0,0,0)}}}function i(){let G=!1,pe=!1,_e=null,Le=null,ue=null;return{setReversed:function(oe){if(pe!==oe){let Ce=e.get("EXT_clip_control");oe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),pe=oe;let Xe=ue;ue=null,this.setClear(Xe)}},getReversed:function(){return pe},setTest:function(oe){oe?ie(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(oe){_e!==oe&&!G&&(n.depthMask(oe),_e=oe)},setFunc:function(oe){if(pe&&(oe=sy[oe]),Le!==oe){switch(oe){case hc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case Ds:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=oe}},setLocked:function(oe){G=oe},setClear:function(oe){ue!==oe&&(pe&&(oe=1-oe),n.clearDepth(oe),ue=oe)},reset:function(){G=!1,_e=null,Le=null,ue=null,pe=!1}}}function s(){let G=!1,pe=null,_e=null,Le=null,ue=null,oe=null,Ce=null,Xe=null,gt=null;return{setTest:function(lt){G||(lt?ie(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(lt){pe!==lt&&!G&&(n.stencilMask(lt),pe=lt)},setFunc:function(lt,we,Ue){(_e!==lt||Le!==we||ue!==Ue)&&(n.stencilFunc(lt,we,Ue),_e=lt,Le=we,ue=Ue)},setOp:function(lt,we,Ue){(oe!==lt||Ce!==we||Xe!==Ue)&&(n.stencilOp(lt,we,Ue),oe=lt,Ce=we,Xe=Ue)},setLocked:function(lt){G=lt},setClear:function(lt){gt!==lt&&(n.clearStencil(lt),gt=lt)},reset:function(){G=!1,pe=null,_e=null,Le=null,ue=null,oe=null,Ce=null,Xe=null,gt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,d={},h={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,b=null,_=null,w=null,C=new rt(0,0,0),T=0,S=!1,M=null,k=null,B=null,I=null,O=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,z=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(L)[1]),A=z>=1):L.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),A=z>=2);let D=null,H={},X=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),de=new ot().fromArray(X),be=new ot().fromArray(te);function se(G,pe,_e,Le){let ue=new Uint8Array(4),oe=n.createTexture();n.bindTexture(G,oe),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<_e;Ce++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(pe+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return oe}let j={};j[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),a.setFunc(Ds),Re(!1),Me(kh),ie(n.CULL_FACE),Ke(qi);function ie(G){d[G]!==!0&&(n.enable(G),d[G]=!0)}function le(G){d[G]!==!1&&(n.disable(G),d[G]=!1)}function ge(G,pe){return h[G]!==pe?(n.bindFramebuffer(G,pe),h[G]=pe,G===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=pe),G===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function ae(G,pe){let _e=f,Le=!1;if(G){_e=u.get(pe),_e===void 0&&(_e=[],u.set(pe,_e));let ue=G.textures;if(_e.length!==ue.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Ce=ue.length;oe<Ce;oe++)_e[oe]=n.COLOR_ATTACHMENT0+oe;_e.length=ue.length,Le=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,Le=!0);Le&&n.drawBuffers(_e)}function Ee(G){return m!==G?(n.useProgram(G),m=G,!0):!1}let We={[hs]:n.FUNC_ADD,[gf]:n.FUNC_SUBTRACT,[xf]:n.FUNC_REVERSE_SUBTRACT};We[vf]=n.MIN,We[bf]=n.MAX;let N={[yf]:n.ZERO,[_f]:n.ONE,[wf]:n.SRC_COLOR,[Oo]:n.SRC_ALPHA,[Cf]:n.SRC_ALPHA_SATURATE,[Tf]:n.DST_COLOR,[Sf]:n.DST_ALPHA,[Mf]:n.ONE_MINUS_SRC_COLOR,[Go]:n.ONE_MINUS_SRC_ALPHA,[Af]:n.ONE_MINUS_DST_COLOR,[Ef]:n.ONE_MINUS_DST_ALPHA,[Rf]:n.CONSTANT_COLOR,[Lf]:n.ONE_MINUS_CONSTANT_COLOR,[kf]:n.CONSTANT_ALPHA,[Pf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ke(G,pe,_e,Le,ue,oe,Ce,Xe,gt,lt){if(G===qi){x===!0&&(le(n.BLEND),x=!1);return}if(x===!1&&(ie(n.BLEND),x=!0),G!==mf){if(G!==g||lt!==S){if((p!==hs||b!==hs)&&(n.blendEquation(n.FUNC_ADD),p=hs,b=hs),lt)switch(G){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xs:n.blendFunc(n.ONE,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ih:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,y=null,_=null,w=null,C.set(0,0,0),T=0,g=G,S=lt}return}ue=ue||pe,oe=oe||_e,Ce=Ce||Le,(pe!==p||ue!==b)&&(n.blendEquationSeparate(We[pe],We[ue]),p=pe,b=ue),(_e!==v||Le!==y||oe!==_||Ce!==w)&&(n.blendFuncSeparate(N[_e],N[Le],N[oe],N[Ce]),v=_e,y=Le,_=oe,w=Ce),(Xe.equals(C)===!1||gt!==T)&&(n.blendColor(Xe.r,Xe.g,Xe.b,gt),C.copy(Xe),T=gt),g=G,S=!1}function De(G,pe){G.side===Kt?le(n.CULL_FACE):ie(n.CULL_FACE);let _e=G.side===on;pe&&(_e=!_e),Re(_e),G.blending===Is&&G.transparent===!1?Ke(qi):Ke(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Le=G.stencilWrite;o.setTest(Le),Le&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ke(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(G){M!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),M=G)}function Me(G){G!==uf?(ie(n.CULL_FACE),G!==k&&(G===kh?n.cullFace(n.BACK):G===ff?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),k=G}function tt(G){G!==B&&(A&&n.lineWidth(G),B=G)}function ke(G,pe,_e){G?(ie(n.POLYGON_OFFSET_FILL),(I!==pe||O!==_e)&&(n.polygonOffset(pe,_e),I=pe,O=_e)):le(n.POLYGON_OFFSET_FILL)}function je(G){G?ie(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function Mt(G){G===void 0&&(G=n.TEXTURE0+U-1),D!==G&&(n.activeTexture(G),D=G)}function bt(G,pe,_e){_e===void 0&&(D===null?_e=n.TEXTURE0+U-1:_e=D);let Le=H[_e];Le===void 0&&(Le={type:void 0,texture:void 0},H[_e]=Le),(Le.type!==G||Le.texture!==pe)&&(D!==_e&&(n.activeTexture(_e),D=_e),n.bindTexture(G,pe||j[G]),Le.type=G,Le.texture=pe)}function F(){let G=H[D];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function P(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(G){de.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),de.copy(G))}function Te(G){be.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),be.copy(G))}function Ie(G,pe){let _e=l.get(pe);_e===void 0&&(_e=new WeakMap,l.set(pe,_e));let Le=_e.get(G);Le===void 0&&(Le=n.getUniformBlockIndex(pe,G.name),_e.set(G,Le))}function xe(G,pe){let Le=l.get(pe).get(G);c.get(pe)!==Le&&(n.uniformBlockBinding(pe,Le,G.__bindingPointIndex),c.set(pe,Le))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},D=null,H={},h={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,b=null,_=null,w=null,C=new rt(0,0,0),T=0,S=!1,M=null,k=null,B=null,I=null,O=null,de.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:le,bindFramebuffer:ge,drawBuffers:ae,useProgram:Ee,setBlending:Ke,setMaterial:De,setFlipSided:Re,setCullFace:Me,setLineWidth:tt,setPolygonOffset:ke,setScissorTest:je,activeTexture:Mt,bindTexture:bt,unbindTexture:F,compressedTexImage2D:E,compressedTexImage3D:P,texImage2D:ve,texImage3D:re,updateUBOMapping:Ie,uniformBlockBinding:xe,texStorage2D:ee,texStorage3D:he,texSubImage2D:V,texSubImage3D:$,compressedTexSubImage2D:J,compressedTexSubImage3D:ye,scissor:fe,viewport:Te,reset:Ve}}function ay(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,d=new WeakMap,h,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,E){return f?new OffscreenCanvas(F,E):_r("canvas")}function x(F,E,P){let V=1,$=bt(F);if(($.width>P||$.height>P)&&(V=P/Math.max($.width,$.height)),V<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let J=Math.floor(V*$.width),ye=Math.floor(V*$.height);h===void 0&&(h=m(J,ye));let ee=E?m(J,ye):h;return ee.width=J,ee.height=ye,ee.getContext("2d").drawImage(F,0,0,J,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+J+"x"+ye+")."),ee}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),F;return F}function g(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(F,E,P,V,$=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let J=E;if(E===n.RED&&(P===n.FLOAT&&(J=n.R32F),P===n.HALF_FLOAT&&(J=n.R16F),P===n.UNSIGNED_BYTE&&(J=n.R8)),E===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(J=n.R8UI),P===n.UNSIGNED_SHORT&&(J=n.R16UI),P===n.UNSIGNED_INT&&(J=n.R32UI),P===n.BYTE&&(J=n.R8I),P===n.SHORT&&(J=n.R16I),P===n.INT&&(J=n.R32I)),E===n.RG&&(P===n.FLOAT&&(J=n.RG32F),P===n.HALF_FLOAT&&(J=n.RG16F),P===n.UNSIGNED_BYTE&&(J=n.RG8)),E===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(J=n.RG8UI),P===n.UNSIGNED_SHORT&&(J=n.RG16UI),P===n.UNSIGNED_INT&&(J=n.RG32UI),P===n.BYTE&&(J=n.RG8I),P===n.SHORT&&(J=n.RG16I),P===n.INT&&(J=n.RG32I)),E===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(J=n.RGB8UI),P===n.UNSIGNED_SHORT&&(J=n.RGB16UI),P===n.UNSIGNED_INT&&(J=n.RGB32UI),P===n.BYTE&&(J=n.RGB8I),P===n.SHORT&&(J=n.RGB16I),P===n.INT&&(J=n.RGB32I)),E===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),P===n.UNSIGNED_INT&&(J=n.RGBA32UI),P===n.BYTE&&(J=n.RGBA8I),P===n.SHORT&&(J=n.RGBA16I),P===n.INT&&(J=n.RGBA32I)),E===n.RGB&&(P===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),P===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),E===n.RGBA){let ye=$?pa:ht.getTransfer(V);P===n.FLOAT&&(J=n.RGBA32F),P===n.HALF_FLOAT&&(J=n.RGBA16F),P===n.UNSIGNED_BYTE&&(J=ye===vt?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function b(F,E){let P;return F?E===null||E===fi||E===kr?P=n.DEPTH24_STENCIL8:E===Ei?P=n.DEPTH32F_STENCIL8:E===Lr&&(P=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===fi||E===kr?P=n.DEPTH_COMPONENT24:E===Ei?P=n.DEPTH_COMPONENT32F:E===Lr&&(P=n.DEPTH_COMPONENT16),P}function _(F,E){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==rn&&F.minFilter!==Ln?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function w(F){let E=F.target;E.removeEventListener("dispose",w),T(E),E.isVideoTexture&&d.delete(E)}function C(F){let E=F.target;E.removeEventListener("dispose",C),M(E)}function T(F){let E=i.get(F);if(E.__webglInit===void 0)return;let P=F.source,V=u.get(P);if(V){let $=V[E.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(F),Object.keys(V).length===0&&u.delete(P)}i.remove(F)}function S(F){let E=i.get(F);n.deleteTexture(E.__webglTexture);let P=F.source,V=u.get(P);delete V[E.__cacheKey],a.memory.textures--}function M(F){let E=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(E.__webglFramebuffer[V]))for(let $=0;$<E.__webglFramebuffer[V].length;$++)n.deleteFramebuffer(E.__webglFramebuffer[V][$]);else n.deleteFramebuffer(E.__webglFramebuffer[V]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[V])}else{if(Array.isArray(E.__webglFramebuffer))for(let V=0;V<E.__webglFramebuffer.length;V++)n.deleteFramebuffer(E.__webglFramebuffer[V]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let V=0;V<E.__webglColorRenderbuffer.length;V++)E.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[V]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let P=F.textures;for(let V=0,$=P.length;V<$;V++){let J=i.get(P[V]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(P[V])}i.remove(F)}let k=0;function B(){k=0}function I(){let F=k;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),k+=1,F}function O(F){let E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function U(F,E){let P=i.get(F);if(F.isVideoTexture&&je(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&P.__version!==F.version){let V=F.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(P,F,E);return}}else F.isExternalTexture&&(P.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+E)}function A(F,E){let P=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&P.__version!==F.version){j(P,F,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+E)}function z(F,E){let P=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&P.__version!==F.version){j(P,F,E);return}t.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+E)}function L(F,E){let P=i.get(F);if(F.version>0&&P.__version!==F.version){ie(P,F,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+E)}let D={[br]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[Ho]:n.MIRRORED_REPEAT},H={[rn]:n.NEAREST,[Hf]:n.NEAREST_MIPMAP_NEAREST,[La]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[bc]:n.LINEAR_MIPMAP_NEAREST,[Si]:n.LINEAR_MIPMAP_LINEAR},X={[Xf]:n.NEVER,[Qf]:n.ALWAYS,[Kf]:n.LESS,[Ir]:n.LEQUAL,[Jf]:n.EQUAL,[Zf]:n.GEQUAL,[$f]:n.GREATER,[Yf]:n.NOTEQUAL};function te(F,E){if(E.type===Ei&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ln||E.magFilter===bc||E.magFilter===La||E.magFilter===Si||E.minFilter===Ln||E.minFilter===bc||E.minFilter===La||E.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,D[E.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,D[E.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,D[E.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,H[E.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,H[E.minFilter]),E.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,X[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===rn||E.minFilter!==La&&E.minFilter!==Si||E.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function de(F,E){let P=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",w));let V=E.source,$=u.get(V);$===void 0&&($={},u.set(V,$));let J=O(E);if(J!==F.__cacheKey){$[J]===void 0&&($[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,P=!0),$[J].usedTimes++;let ye=$[F.__cacheKey];ye!==void 0&&($[F.__cacheKey].usedTimes--,ye.usedTimes===0&&S(E)),F.__cacheKey=J,F.__webglTexture=$[J].texture}return P}function be(F,E,P){return Math.floor(Math.floor(F/P)/E)}function se(F,E,P,V){let J=F.updateRanges;if(J.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,P,V,E.data);else{J.sort((re,fe)=>re.start-fe.start);let ye=0;for(let re=1;re<J.length;re++){let fe=J[ye],Te=J[re],Ie=fe.start+fe.count,xe=be(Te.start,E.width,4),Ve=be(fe.start,E.width,4);Te.start<=Ie+1&&xe===Ve&&be(Te.start+Te.count-1,E.width,4)===xe?fe.count=Math.max(fe.count,Te.start+Te.count-fe.start):(++ye,J[ye]=Te)}J.length=ye+1;let ee=n.getParameter(n.UNPACK_ROW_LENGTH),he=n.getParameter(n.UNPACK_SKIP_PIXELS),ve=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let re=0,fe=J.length;re<fe;re++){let Te=J[re],Ie=Math.floor(Te.start/4),xe=Math.ceil(Te.count/4),Ve=Ie%E.width,G=Math.floor(Ie/E.width),pe=xe,_e=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,Ve,G,pe,_e,P,V,E.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ee),n.pixelStorei(n.UNPACK_SKIP_PIXELS,he),n.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function j(F,E,P){let V=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(V=n.TEXTURE_3D);let $=de(F,E),J=E.source;t.bindTexture(V,F.__webglTexture,n.TEXTURE0+P);let ye=i.get(J);if(J.version!==ye.__version||$===!0){t.activeTexture(n.TEXTURE0+P);let ee=ht.getPrimaries(ht.workingColorSpace),he=E.colorSpace===ji?null:ht.getPrimaries(E.colorSpace),ve=E.colorSpace===ji||ee===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let re=x(E.image,!1,s.maxTextureSize);re=Mt(E,re);let fe=r.convert(E.format,E.colorSpace),Te=r.convert(E.type),Ie=y(E.internalFormat,fe,Te,E.colorSpace,E.isVideoTexture);te(V,E);let xe,Ve=E.mipmaps,G=E.isVideoTexture!==!0,pe=ye.__version===void 0||$===!0,_e=J.dataReady,Le=_(E,re);if(E.isDepthTexture)Ie=b(E.format===Pr,E.type),pe&&(G?t.texStorage2D(n.TEXTURE_2D,1,Ie,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Ie,re.width,re.height,0,fe,Te,null));else if(E.isDataTexture)if(Ve.length>0){G&&pe&&t.texStorage2D(n.TEXTURE_2D,Le,Ie,Ve[0].width,Ve[0].height);for(let ue=0,oe=Ve.length;ue<oe;ue++)xe=Ve[ue],G?_e&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,xe.width,xe.height,fe,Te,xe.data):t.texImage2D(n.TEXTURE_2D,ue,Ie,xe.width,xe.height,0,fe,Te,xe.data);E.generateMipmaps=!1}else G?(pe&&t.texStorage2D(n.TEXTURE_2D,Le,Ie,re.width,re.height),_e&&se(E,re,fe,Te)):t.texImage2D(n.TEXTURE_2D,0,Ie,re.width,re.height,0,fe,Te,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){G&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Ie,Ve[0].width,Ve[0].height,re.depth);for(let ue=0,oe=Ve.length;ue<oe;ue++)if(xe=Ve[ue],E.format!==ti)if(fe!==null)if(G){if(_e)if(E.layerUpdates.size>0){let Ce=$h(xe.width,xe.height,E.format,E.type);for(let Xe of E.layerUpdates){let gt=xe.data.subarray(Xe*Ce/xe.data.BYTES_PER_ELEMENT,(Xe+1)*Ce/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Xe,xe.width,xe.height,1,fe,gt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,xe.width,xe.height,re.depth,fe,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,Ie,xe.width,xe.height,re.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,xe.width,xe.height,re.depth,fe,Te,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,Ie,xe.width,xe.height,re.depth,0,fe,Te,xe.data)}else{G&&pe&&t.texStorage2D(n.TEXTURE_2D,Le,Ie,Ve[0].width,Ve[0].height);for(let ue=0,oe=Ve.length;ue<oe;ue++)xe=Ve[ue],E.format!==ti?fe!==null?G?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,xe.width,xe.height,fe,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,Ie,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?_e&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,xe.width,xe.height,fe,Te,xe.data):t.texImage2D(n.TEXTURE_2D,ue,Ie,xe.width,xe.height,0,fe,Te,xe.data)}else if(E.isDataArrayTexture)if(G){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Ie,re.width,re.height,re.depth),_e)if(E.layerUpdates.size>0){let ue=$h(re.width,re.height,E.format,E.type);for(let oe of E.layerUpdates){let Ce=re.data.subarray(oe*ue/re.data.BYTES_PER_ELEMENT,(oe+1)*ue/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,re.width,re.height,1,fe,Te,Ce)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,fe,Te,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,re.width,re.height,re.depth,0,fe,Te,re.data);else if(E.isData3DTexture)G?(pe&&t.texStorage3D(n.TEXTURE_3D,Le,Ie,re.width,re.height,re.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,fe,Te,re.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,re.width,re.height,re.depth,0,fe,Te,re.data);else if(E.isFramebufferTexture){if(pe)if(G)t.texStorage2D(n.TEXTURE_2D,Le,Ie,re.width,re.height);else{let ue=re.width,oe=re.height;for(let Ce=0;Ce<Le;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,Ie,ue,oe,0,fe,Te,null),ue>>=1,oe>>=1}}else if(Ve.length>0){if(G&&pe){let ue=bt(Ve[0]);t.texStorage2D(n.TEXTURE_2D,Le,Ie,ue.width,ue.height)}for(let ue=0,oe=Ve.length;ue<oe;ue++)xe=Ve[ue],G?_e&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,fe,Te,xe):t.texImage2D(n.TEXTURE_2D,ue,Ie,fe,Te,xe);E.generateMipmaps=!1}else if(G){if(pe){let ue=bt(re);t.texStorage2D(n.TEXTURE_2D,Le,Ie,ue.width,ue.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Te,re)}else t.texImage2D(n.TEXTURE_2D,0,Ie,fe,Te,re);g(E)&&p(V),ye.__version=J.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function ie(F,E,P){if(E.image.length!==6)return;let V=de(F,E),$=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+P);let J=i.get($);if($.version!==J.__version||V===!0){t.activeTexture(n.TEXTURE0+P);let ye=ht.getPrimaries(ht.workingColorSpace),ee=E.colorSpace===ji?null:ht.getPrimaries(E.colorSpace),he=E.colorSpace===ji||ye===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let ve=E.isCompressedTexture||E.image[0].isCompressedTexture,re=E.image[0]&&E.image[0].isDataTexture,fe=[];for(let oe=0;oe<6;oe++)!ve&&!re?fe[oe]=x(E.image[oe],!0,s.maxCubemapSize):fe[oe]=re?E.image[oe].image:E.image[oe],fe[oe]=Mt(E,fe[oe]);let Te=fe[0],Ie=r.convert(E.format,E.colorSpace),xe=r.convert(E.type),Ve=y(E.internalFormat,Ie,xe,E.colorSpace),G=E.isVideoTexture!==!0,pe=J.__version===void 0||V===!0,_e=$.dataReady,Le=_(E,Te);te(n.TEXTURE_CUBE_MAP,E);let ue;if(ve){G&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Ve,Te.width,Te.height);for(let oe=0;oe<6;oe++){ue=fe[oe].mipmaps;for(let Ce=0;Ce<ue.length;Ce++){let Xe=ue[Ce];E.format!==ti?Ie!==null?G?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,0,0,Xe.width,Xe.height,Ie,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,Ve,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,0,0,Xe.width,Xe.height,Ie,xe,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,Ve,Xe.width,Xe.height,0,Ie,xe,Xe.data)}}}else{if(ue=E.mipmaps,G&&pe){ue.length>0&&Le++;let oe=bt(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Ve,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(re){G?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,fe[oe].width,fe[oe].height,Ie,xe,fe[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ve,fe[oe].width,fe[oe].height,0,Ie,xe,fe[oe].data);for(let Ce=0;Ce<ue.length;Ce++){let gt=ue[Ce].image[oe].image;G?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,0,0,gt.width,gt.height,Ie,xe,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,Ve,gt.width,gt.height,0,Ie,xe,gt.data)}}else{G?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ie,xe,fe[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ve,Ie,xe,fe[oe]);for(let Ce=0;Ce<ue.length;Ce++){let Xe=ue[Ce];G?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,0,0,Ie,xe,Xe.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,Ve,Ie,xe,Xe.image[oe])}}}g(E)&&p(n.TEXTURE_CUBE_MAP),J.__version=$.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function le(F,E,P,V,$,J){let ye=r.convert(P.format,P.colorSpace),ee=r.convert(P.type),he=y(P.internalFormat,ye,ee,P.colorSpace),ve=i.get(E),re=i.get(P);if(re.__renderTarget=E,!ve.__hasExternalTextures){let fe=Math.max(1,E.width>>J),Te=Math.max(1,E.height>>J);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,J,he,fe,Te,E.depth,0,ye,ee,null):t.texImage2D($,J,he,fe,Te,0,ye,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),ke(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,$,re.__webglTexture,0,tt(E)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,$,re.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(F,E,P){if(n.bindRenderbuffer(n.RENDERBUFFER,F),E.depthBuffer){let V=E.depthTexture,$=V&&V.isDepthTexture?V.type:null,J=b(E.stencilBuffer,$),ye=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=tt(E);ke(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,J,E.width,E.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,J,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,J,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,F)}else{let V=E.textures;for(let $=0;$<V.length;$++){let J=V[$],ye=r.convert(J.format,J.colorSpace),ee=r.convert(J.type),he=y(J.internalFormat,ye,ee,J.colorSpace),ve=tt(E);P&&ke(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,he,E.width,E.height):ke(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,he,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,he,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ae(F,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=i.get(E.depthTexture);V.__renderTarget=E,(!V.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);let $=V.__webglTexture,J=tt(E);if(E.depthTexture.format===yr)ke(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(E.depthTexture.format===Pr)ke(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ee(F){let E=i.get(F),P=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){let V=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),V){let $=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,V.removeEventListener("dispose",$)};V.addEventListener("dispose",$),E.__depthDisposeCallback=$}E.__boundDepthTexture=V}if(F.depthTexture&&!E.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");let V=F.texture.mipmaps;V&&V.length>0?ae(E.__webglFramebuffer[0],F):ae(E.__webglFramebuffer,F)}else if(P){E.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[V]),E.__webglDepthbuffer[V]===void 0)E.__webglDepthbuffer[V]=n.createRenderbuffer(),ge(E.__webglDepthbuffer[V],F,!1);else{let $=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,J)}}else{let V=F.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ge(E.__webglDepthbuffer,F,!1);else{let $=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,J)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(F,E,P){let V=i.get(F);E!==void 0&&le(V.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&Ee(F)}function N(F){let E=F.texture,P=i.get(F),V=i.get(E);F.addEventListener("dispose",C);let $=F.textures,J=F.isWebGLCubeRenderTarget===!0,ye=$.length>1;if(ye||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=E.version,a.memory.textures++),J){P.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(E.mipmaps&&E.mipmaps.length>0){P.__webglFramebuffer[ee]=[];for(let he=0;he<E.mipmaps.length;he++)P.__webglFramebuffer[ee][he]=n.createFramebuffer()}else P.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){P.__webglFramebuffer=[];for(let ee=0;ee<E.mipmaps.length;ee++)P.__webglFramebuffer[ee]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(ye)for(let ee=0,he=$.length;ee<he;ee++){let ve=i.get($[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&ke(F)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let ee=0;ee<$.length;ee++){let he=$[ee];P.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[ee]);let ve=r.convert(he.format,he.colorSpace),re=r.convert(he.type),fe=y(he.internalFormat,ve,re,he.colorSpace,F.isXRRenderTarget===!0),Te=tt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,fe,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,P.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(P.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),te(n.TEXTURE_CUBE_MAP,E);for(let ee=0;ee<6;ee++)if(E.mipmaps&&E.mipmaps.length>0)for(let he=0;he<E.mipmaps.length;he++)le(P.__webglFramebuffer[ee][he],F,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,he);else le(P.__webglFramebuffer[ee],F,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);g(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ee=0,he=$.length;ee<he;ee++){let ve=$[ee],re=i.get(ve),fe=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(fe=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,re.__webglTexture),te(fe,ve),le(P.__webglFramebuffer,F,ve,n.COLOR_ATTACHMENT0+ee,fe,0),g(ve)&&p(fe)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ee=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,V.__webglTexture),te(ee,E),E.mipmaps&&E.mipmaps.length>0)for(let he=0;he<E.mipmaps.length;he++)le(P.__webglFramebuffer[he],F,E,n.COLOR_ATTACHMENT0,ee,he);else le(P.__webglFramebuffer,F,E,n.COLOR_ATTACHMENT0,ee,0);g(E)&&p(ee),t.unbindTexture()}F.depthBuffer&&Ee(F)}function Ke(F){let E=F.textures;for(let P=0,V=E.length;P<V;P++){let $=E[P];if(g($)){let J=v(F),ye=i.get($).__webglTexture;t.bindTexture(J,ye),p(J),t.unbindTexture()}}}let De=[],Re=[];function Me(F){if(F.samples>0){if(ke(F)===!1){let E=F.textures,P=F.width,V=F.height,$=n.COLOR_BUFFER_BIT,J=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(F),ee=E.length>1;if(ee)for(let ve=0;ve<E.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let he=F.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ve=0;ve<E.length;ve++){if(F.resolveDepthBuffer&&(F.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);let re=i.get(E[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,P,V,0,0,P,V,$,n.NEAREST),c===!0&&(De.length=0,Re.length=0,De.push(n.COLOR_ATTACHMENT0+ve),F.depthBuffer&&F.resolveDepthBuffer===!1&&(De.push(J),Re.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<E.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);let re=i.get(E[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let E=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function tt(F){return Math.min(s.maxSamples,F.samples)}function ke(F){let E=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function je(F){let E=a.render.frame;d.get(F)!==E&&(d.set(F,E),F.update())}function Mt(F,E){let P=F.colorSpace,V=F.format,$=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||P!==Fs&&P!==ji&&(ht.getTransfer(P)===vt?(V!==ti||$!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),E}function bt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=B,this.setTexture2D=U,this.setTexture2DArray=A,this.setTexture3D=z,this.setTextureCube=L,this.rebindTextures=We,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ke}function oy(n,e){function t(i,s=ji){let r,a=ht.getTransfer(s);if(i===pn)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nh)return n.BYTE;if(i===Bh)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===yc)return n.INT;if(i===fi)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===ei)return n.HALF_FLOAT;if(i===Gh)return n.ALPHA;if(i===Hh)return n.RGB;if(i===ti)return n.RGBA;if(i===yr)return n.DEPTH_COMPONENT;if(i===Pr)return n.DEPTH_STENCIL;if(i===Vh)return n.RED;if(i===Mc)return n.RED_INTEGER;if(i===qh)return n.RG;if(i===Sc)return n.RG_INTEGER;if(i===Ec)return n.RGBA_INTEGER;if(i===ka||i===Pa||i===Ia||i===Da)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tc||i===Ac||i===Cc||i===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lc||i===kc||i===Pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Lc||i===kc)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ic||i===Dc||i===Fc||i===Uc||i===Nc||i===Bc||i===zc||i===Oc||i===Gc||i===Hc||i===Vc||i===qc||i===Wc||i===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ic)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xc||i===Kc||i===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xc)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$c||i===Yc||i===Zc||i===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Hn({vertexShader:cy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hd=class extends Gi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new ld,p={},v=t.getContextAttributes(),y=null,b=null,_=[],w=[],C=new dt,T=null,S=new Xt;S.viewport=new ot;let M=new Xt;M.viewport=new ot;let k=[S,M],B=new lc,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=_[j];return ie===void 0&&(ie=new Ar,_[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=_[j];return ie===void 0&&(ie=new Ar,_[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=_[j];return ie===void 0&&(ie=new Ar,_[j]=ie),ie.getHandSpace()};function U(j){let ie=w.indexOf(j.inputSource);if(ie===-1)return;let le=_[ie];le!==void 0&&(le.update(j.inputSource,j.frame,l||a),le.dispatchEvent({type:j.type,data:j.inputSource}))}function A(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",z);for(let j=0;j<_.length;j++){let ie=w[j];ie!==null&&(w[j]=null,_[j].disconnect(ie))}I=null,O=null,g.reset();for(let j in p)delete p[j];e.setRenderTarget(y),f=null,u=null,h=null,s=null,b=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",A),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ge=null,ae=null;v.depth&&(ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?Pr:yr,ge=v.stencil?kr:fi);let Ee={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Ee),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new an(u.textureWidth,u.textureHeight,{format:ti,type:pn,depthTexture:new fs(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new an(f.framebufferWidth,f.framebufferHeight,{format:ti,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(j){for(let ie=0;ie<j.removed.length;ie++){let le=j.removed[ie],ge=w.indexOf(le);ge>=0&&(w[ge]=null,_[ge].disconnect(le))}for(let ie=0;ie<j.added.length;ie++){let le=j.added[ie],ge=w.indexOf(le);if(ge===-1){for(let Ee=0;Ee<_.length;Ee++)if(Ee>=w.length){w.push(le),ge=Ee;break}else if(w[Ee]===null){w[Ee]=le,ge=Ee;break}if(ge===-1)break}let ae=_[ge];ae&&ae.connect(le)}}let L=new K,D=new K;function H(j,ie,le){L.setFromMatrixPosition(ie.matrixWorld),D.setFromMatrixPosition(le.matrixWorld);let ge=L.distanceTo(D),ae=ie.projectionMatrix.elements,Ee=le.projectionMatrix.elements,We=ae[14]/(ae[10]-1),N=ae[14]/(ae[10]+1),Ke=(ae[9]+1)/ae[5],De=(ae[9]-1)/ae[5],Re=(ae[8]-1)/ae[0],Me=(Ee[8]+1)/Ee[0],tt=We*Re,ke=We*Me,je=ge/(-Re+Me),Mt=je*-Re;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Mt),j.translateZ(je),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ae[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let bt=We+je,F=N+je,E=tt-Mt,P=ke+(ge-Mt),V=Ke*N/F*bt,$=De*N/F*bt;j.projectionMatrix.makePerspective(E,P,V,$,bt,F),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function X(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ie=j.near,le=j.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(le=g.depthFar)),B.near=M.near=S.near=ie,B.far=M.far=S.far=le,(I!==B.near||O!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,O=B.far),B.layers.mask=j.layers.mask|6,S.layers.mask=B.layers.mask&3,M.layers.mask=B.layers.mask&5;let ge=j.parent,ae=B.cameras;X(B,ge);for(let Ee=0;Ee<ae.length;Ee++)X(ae[Ee],ge);ae.length===2?H(B,S,M):B.projectionMatrix.copy(S.projectionMatrix),te(j,B,ge)};function te(j,ie,le){le===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(le.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=qo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(j){return p[j]};let de=null;function be(j,ie){if(d=ie.getViewerPose(l||a),m=ie,d!==null){let le=d.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ge=!1;le.length!==B.cameras.length&&(B.cameras.length=0,ge=!0);for(let N=0;N<le.length;N++){let Ke=le[N],De=null;if(f!==null)De=f.getViewport(Ke);else{let Me=h.getViewSubImage(u,Ke);De=Me.viewport,N===0&&(e.setRenderTargetTextures(b,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(b))}let Re=k[N];Re===void 0&&(Re=new Xt,Re.layers.enable(N),Re.viewport=new ot,k[N]=Re),Re.matrix.fromArray(Ke.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ke.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(De.x,De.y,De.width,De.height),N===0&&(B.matrix.copy(Re.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ge===!0&&B.cameras.push(Re)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let N=h.getDepthInformation(le[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let N=0;N<le.length;N++){let Ke=le[N].camera;if(Ke){let De=p[Ke];De||(De=new Ta,p[Ke]=De);let Re=h.getCameraImage(Ke);De.sourceTexture=Re}}}}for(let le=0;le<_.length;le++){let ge=w[le],ae=_[le];ge!==null&&ae!==void 0&&ae.update(ge,ie,l||a)}de&&de(j,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),m=null}let se=new Cp;se.setAnimationLoop(be),this.setAnimationLoop=function(j){de=j},this.dispose=function(){}}},Hs=new wi,hy=new pt;function dy(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Xh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,b=v.envMapRotation;y&&(g.envMap.value=y,Hs.copy(b),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),g.envMapRotation.value.setFromMatrix4(hy.makeRotationFromEuler(Hs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uy(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let b=y.program;i.uniformBlockBinding(v,b)}function l(v,y){let b=s[v.id];b===void 0&&(m(v),b=d(v),s[v.id]=b,v.addEventListener("dispose",g));let _=y.program;i.updateUBOMapping(v,_);let w=e.render.frame;r[v.id]!==w&&(u(v),r[v.id]=w)}function d(v){let y=h();v.__bindingPointIndex=y;let b=n.createBuffer(),_=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,b),b}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=s[v.id],b=v.uniforms,_=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,C=b.length;w<C;w++){let T=Array.isArray(b[w])?b[w]:[b[w]];for(let S=0,M=T.length;S<M;S++){let k=T[S];if(f(k,w,S,_)===!0){let B=k.__offset,I=Array.isArray(k.value)?k.value:[k.value],O=0;for(let U=0;U<I.length;U++){let A=I[U],z=x(A);typeof A=="number"||typeof A=="boolean"?(k.__data[0]=A,n.bufferSubData(n.UNIFORM_BUFFER,B+O,k.__data)):A.isMatrix3?(k.__data[0]=A.elements[0],k.__data[1]=A.elements[1],k.__data[2]=A.elements[2],k.__data[3]=0,k.__data[4]=A.elements[3],k.__data[5]=A.elements[4],k.__data[6]=A.elements[5],k.__data[7]=0,k.__data[8]=A.elements[6],k.__data[9]=A.elements[7],k.__data[10]=A.elements[8],k.__data[11]=0):(A.toArray(k.__data,O),O+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,y,b,_){let w=v.value,C=y+"_"+b;if(_[C]===void 0)return typeof w=="number"||typeof w=="boolean"?_[C]=w:_[C]=w.clone(),!0;{let T=_[C];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return _[C]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function m(v){let y=v.uniforms,b=0,_=16;for(let C=0,T=y.length;C<T;C++){let S=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,k=S.length;M<k;M++){let B=S[M],I=Array.isArray(B.value)?B.value:[B.value];for(let O=0,U=I.length;O<U;O++){let A=I[O],z=x(A),L=b%_,D=L%z.boundary,H=L+D;b+=D,H!==0&&_-H<z.storage&&(b+=_-H),B.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=z.storage}}}let w=b%_;return w>0&&(b+=_-w),v.__size=b,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var sl=class{constructor(e={}){let{canvas:t=ep(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,_=!1;this._outputColorSpace=On;let w=0,C=0,T=null,S=-1,M=null,k=new ot,B=new ot,I=null,O=new rt(0),U=0,A=t.width,z=t.height,L=1,D=null,H=null,X=new ot(0,0,A,z),te=new ot(0,0,A,z),de=!1,be=new Ma,se=!1,j=!1,ie=new pt,le=new K,ge=new ot,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function We(){return T===null?L:1}let N=i;function Ke(R,q){return t.getContext(R,q)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ue,!1),N===null){let q="webgl2";if(N=Ke(q,R),N===null)throw Ke(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let De,Re,Me,tt,ke,je,Mt,bt,F,E,P,V,$,J,ye,ee,he,ve,re,fe,Te,Ie,xe,Ve;function G(){De=new Lv(N),De.init(),Ie=new oy(N,De),Re=new Mv(N,De,e,Ie),Me=new ry(N,De),Re.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),tt=new Iv(N),ke=new jb,je=new ay(N,De,Me,ke,Re,Ie,tt),Mt=new Ev(b),bt=new Rv(b),F=new zg(N),xe=new _v(N,F),E=new kv(N,F,tt,xe),P=new Fv(N,E,F,tt),re=new Dv(N,Re,je),ee=new Sv(ke),V=new Wb(b,Mt,bt,De,Re,xe,ee),$=new dy(b,ke),J=new Kb,ye=new ey(De),ve=new yv(b,Mt,bt,Me,P,f,c),he=new iy(b,P,Re),Ve=new uy(N,tt,Re,Me),fe=new wv(N,De,tt),Te=new Pv(N,De,tt),tt.programs=V.programs,b.capabilities=Re,b.extensions=De,b.properties=ke,b.renderLists=J,b.shadowMap=he,b.state=Me,b.info=tt}G();let pe=new hd(b,N);this.xr=pe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=De.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=De.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(R){R!==void 0&&(L=R,this.setSize(A,z,!1))},this.getSize=function(R){return R.set(A,z)},this.setSize=function(R,q,Y=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=R,z=q,t.width=Math.floor(R*L),t.height=Math.floor(q*L),Y===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(A*L,z*L).floor()},this.setDrawingBufferSize=function(R,q,Y){A=R,z=q,L=Y,t.width=Math.floor(R*Y),t.height=Math.floor(q*Y),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(k)},this.getViewport=function(R){return R.copy(X)},this.setViewport=function(R,q,Y,Z){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,q,Y,Z),Me.viewport(k.copy(X).multiplyScalar(L).round())},this.getScissor=function(R){return R.copy(te)},this.setScissor=function(R,q,Y,Z){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,q,Y,Z),Me.scissor(B.copy(te).multiplyScalar(L).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){Me.setScissorTest(de=R)},this.setOpaqueSort=function(R){D=R},this.setTransparentSort=function(R){H=R},this.getClearColor=function(R){return R.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,Y=!0){let Z=0;if(R){let W=!1;if(T!==null){let me=T.texture.format;W=me===Ec||me===Sc||me===Mc}if(W){let me=T.texture.type,Ae=me===pn||me===fi||me===Lr||me===kr||me===_c||me===wc,Fe=ve.getClearColor(),Pe=ve.getClearAlpha(),He=Fe.r,qe=Fe.g,ze=Fe.b;Ae?(m[0]=He,m[1]=qe,m[2]=ze,m[3]=Pe,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=He,x[1]=qe,x[2]=ze,x[3]=Pe,N.clearBufferiv(N.COLOR,0,x))}else Z|=N.COLOR_BUFFER_BIT}q&&(Z|=N.DEPTH_BUFFER_BIT),Y&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),ve.dispose(),J.dispose(),ye.dispose(),ke.dispose(),Mt.dispose(),bt.dispose(),P.dispose(),xe.dispose(),Ve.dispose(),V.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Ue),pe.removeEventListener("sessionend",nt),xt.stop()};function _e(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let R=tt.autoReset,q=he.enabled,Y=he.autoUpdate,Z=he.needsUpdate,W=he.type;G(),tt.autoReset=R,he.enabled=q,he.autoUpdate=Y,he.needsUpdate=Z,he.type=W}function ue(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let q=R.target;q.removeEventListener("dispose",oe),Ce(q)}function Ce(R){Xe(R),ke.remove(R)}function Xe(R){let q=ke.get(R).programs;q!==void 0&&(q.forEach(function(Y){V.releaseProgram(Y)}),R.isShaderMaterial&&V.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,Y,Z,W,me){q===null&&(q=ae);let Ae=W.isMesh&&W.matrixWorld.determinant()<0,Fe=Tl(R,q,Y,Z,W);Me.setMaterial(Z,Ae);let Pe=Y.index,He=1;if(Z.wireframe===!0){if(Pe=E.getWireframeAttribute(Y),Pe===void 0)return;He=2}let qe=Y.drawRange,ze=Y.attributes.position,it=qe.start*He,yt=(qe.start+qe.count)*He;me!==null&&(it=Math.max(it,me.start*He),yt=Math.min(yt,(me.start+me.count)*He)),Pe!==null?(it=Math.max(it,0),yt=Math.min(yt,Pe.count)):ze!=null&&(it=Math.max(it,0),yt=Math.min(yt,ze.count));let Ft=yt-it;if(Ft<0||Ft===1/0)return;xe.setup(W,Z,Fe,Y,Pe);let Tt,_t=fe;if(Pe!==null&&(Tt=F.get(Pe),_t=Te,_t.setIndex(Tt)),W.isMesh)Z.wireframe===!0?(Me.setLineWidth(Z.wireframeLinewidth*We()),_t.setMode(N.LINES)):_t.setMode(N.TRIANGLES);else if(W.isLine){let Ge=Z.linewidth;Ge===void 0&&(Ge=1),Me.setLineWidth(Ge*We()),W.isLineSegments?_t.setMode(N.LINES):W.isLineLoop?_t.setMode(N.LINE_LOOP):_t.setMode(N.LINE_STRIP)}else W.isPoints?_t.setMode(N.POINTS):W.isSprite&&_t.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))_t.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ge=W._multiDrawStarts,kt=W._multiDrawCounts,ut=W._multiDrawCount,Pn=Pe?F.get(Pe).bytesPerElement:1,$s=ke.get(Z).currentProgram.getUniforms();for(let In=0;In<ut;In++)$s.setValue(N,"_gl_DrawID",In),_t.render(Ge[In]/Pn,kt[In])}else if(W.isInstancedMesh)_t.renderInstances(it,Ft,W.count);else if(Y.isInstancedBufferGeometry){let Ge=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,kt=Math.min(Y.instanceCount,Ge);_t.renderInstances(it,Ft,kt)}else _t.render(it,Ft)};function gt(R,q,Y){R.transparent===!0&&R.side===Kt&&R.forceSinglePass===!1?(R.side=on,R.needsUpdate=!0,si(R,q,Y),R.side=Qn,R.needsUpdate=!0,si(R,q,Y),R.side=Kt):si(R,q,Y)}this.compile=function(R,q,Y=null){Y===null&&(Y=R),p=ye.get(Y),p.init(q),y.push(p),Y.traverseVisible(function(W){W.isLight&&W.layers.test(q.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==Y&&R.traverseVisible(function(W){W.isLight&&W.layers.test(q.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let Z=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){let Fe=me[Ae];gt(Fe,Y,W),Z.add(Fe)}else gt(me,Y,W),Z.add(me)}),p=y.pop(),Z},this.compileAsync=function(R,q,Y=null){let Z=this.compile(R,q,Y);return new Promise(W=>{function me(){if(Z.forEach(function(Ae){ke.get(Ae).currentProgram.isReady()&&Z.delete(Ae)}),Z.size===0){W(R);return}setTimeout(me,10)}De.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let lt=null;function we(R){lt&&lt(R)}function Ue(){xt.stop()}function nt(){xt.start()}let xt=new Cp;xt.setAnimationLoop(we),typeof self<"u"&&xt.setContext(self),this.setAnimationLoop=function(R){lt=R,pe.setAnimationLoop(R),R===null?xt.stop():xt.start()},pe.addEventListener("sessionstart",Ue),pe.addEventListener("sessionend",nt),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(q),q=pe.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,q,T),p=ye.get(R,y.length),p.init(q),y.push(p),ie.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),be.setFromProjectionMatrix(ie,di,q.reversedDepth),j=this.localClippingEnabled,se=ee.init(this.clippingPlanes,j),g=J.get(R,v.length),g.init(),v.push(g),pe.enabled===!0&&pe.isPresenting===!0){let me=b.xr.getDepthSensingMesh();me!==null&&tn(me,q,-1/0,b.sortObjects)}tn(R,q,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(D,H),Ee=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Ee&&ve.addToRenderList(g,R),this.info.render.frame++,se===!0&&ee.beginShadows();let Y=p.state.shadowsArray;he.render(Y,R,q),se===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,W=g.transmissive;if(p.setupLights(),q.isArrayCamera){let me=q.cameras;if(W.length>0)for(let Ae=0,Fe=me.length;Ae<Fe;Ae++){let Pe=me[Ae];hn(Z,W,R,Pe)}Ee&&ve.render(R);for(let Ae=0,Fe=me.length;Ae<Fe;Ae++){let Pe=me[Ae];bn(g,R,Pe,Pe.viewport)}}else W.length>0&&hn(Z,W,R,q),Ee&&ve.render(R),bn(g,R,q);T!==null&&C===0&&(je.updateMultisampleRenderTarget(T),je.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(b,R,q),xe.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],se===!0&&ee.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function tn(R,q,Y,Z){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||be.intersectsSprite(R)){Z&&ge.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ie);let Ae=P.update(R),Fe=R.material;Fe.visible&&g.push(R,Ae,Fe,Y,ge.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||be.intersectsObject(R))){let Ae=P.update(R),Fe=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ge.copy(R.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ge.copy(Ae.boundingSphere.center)),ge.applyMatrix4(R.matrixWorld).applyMatrix4(ie)),Array.isArray(Fe)){let Pe=Ae.groups;for(let He=0,qe=Pe.length;He<qe;He++){let ze=Pe[He],it=Fe[ze.materialIndex];it&&it.visible&&g.push(R,Ae,it,Y,ge.z,ze)}}else Fe.visible&&g.push(R,Ae,Fe,Y,ge.z,null)}}let me=R.children;for(let Ae=0,Fe=me.length;Ae<Fe;Ae++)tn(me[Ae],q,Y,Z)}function bn(R,q,Y,Z){let W=R.opaque,me=R.transmissive,Ae=R.transparent;p.setupLightsView(Y),se===!0&&ee.setGlobalState(b.clippingPlanes,Y),Z&&Me.viewport(k.copy(Z)),W.length>0&&Zt(W,q,Y),me.length>0&&Zt(me,q,Y),Ae.length>0&&Zt(Ae,q,Y),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function hn(R,q,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new an(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?ei:pn,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let me=p.state.transmissionRenderTarget[Z.id],Ae=Z.viewport||k;me.setSize(Ae.z*b.transmissionResolutionScale,Ae.w*b.transmissionResolutionScale);let Fe=b.getRenderTarget(),Pe=b.getActiveCubeFace(),He=b.getActiveMipmapLevel();b.setRenderTarget(me),b.getClearColor(O),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),Ee&&ve.render(Y);let qe=b.toneMapping;b.toneMapping=Wi;let ze=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),se===!0&&ee.setGlobalState(b.clippingPlanes,Z),Zt(R,Y,Z),je.updateMultisampleRenderTarget(me),je.updateRenderTargetMipmap(me),De.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let yt=0,Ft=q.length;yt<Ft;yt++){let Tt=q[yt],_t=Tt.object,Ge=Tt.geometry,kt=Tt.material,ut=Tt.group;if(kt.side===Kt&&_t.layers.test(Z.layers)){let Pn=kt.side;kt.side=on,kt.needsUpdate=!0,es(_t,Y,Z,Ge,kt,ut),kt.side=Pn,kt.needsUpdate=!0,it=!0}}it===!0&&(je.updateMultisampleRenderTarget(me),je.updateRenderTargetMipmap(me))}b.setRenderTarget(Fe,Pe,He),b.setClearColor(O,U),ze!==void 0&&(Z.viewport=ze),b.toneMapping=qe}function Zt(R,q,Y){let Z=q.isScene===!0?q.overrideMaterial:null;for(let W=0,me=R.length;W<me;W++){let Ae=R[W],Fe=Ae.object,Pe=Ae.geometry,He=Ae.group,qe=Ae.material;qe.allowOverride===!0&&Z!==null&&(qe=Z),Fe.layers.test(Y.layers)&&es(Fe,q,Y,Pe,qe,He)}}function es(R,q,Y,Z,W,me){R.onBeforeRender(b,q,Y,Z,W,me),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(b,q,Y,Z,R,me),W.transparent===!0&&W.side===Kt&&W.forceSinglePass===!1?(W.side=on,W.needsUpdate=!0,b.renderBufferDirect(Y,q,Z,W,R,me),W.side=Qn,W.needsUpdate=!0,b.renderBufferDirect(Y,q,Z,W,R,me),W.side=Kt):b.renderBufferDirect(Y,q,Z,W,R,me),R.onAfterRender(b,q,Y,Z,W,me)}function si(R,q,Y){q.isScene!==!0&&(q=ae);let Z=ke.get(R),W=p.state.lights,me=p.state.shadowsArray,Ae=W.state.version,Fe=V.getParameters(R,W.state,me,q,Y),Pe=V.getProgramCacheKey(Fe),He=Z.programs;Z.environment=R.isMeshStandardMaterial?q.environment:null,Z.fog=q.fog,Z.envMap=(R.isMeshStandardMaterial?bt:Mt).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,He===void 0&&(R.addEventListener("dispose",oe),He=new Map,Z.programs=He);let qe=He.get(Pe);if(qe!==void 0){if(Z.currentProgram===qe&&Z.lightsStateVersion===Ae)return Js(R,Fe),qe}else Fe.uniforms=V.getUniforms(R),R.onBeforeCompile(Fe,b),qe=V.acquireProgram(Fe,Pe),He.set(Pe,qe),Z.uniforms=Fe.uniforms;let ze=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=ee.uniform),Js(R,Fe),Z.needsLights=Cl(R),Z.lightsStateVersion=Ae,Z.needsLights&&(ze.ambientLightColor.value=W.state.ambient,ze.lightProbe.value=W.state.probe,ze.directionalLights.value=W.state.directional,ze.directionalLightShadows.value=W.state.directionalShadow,ze.spotLights.value=W.state.spot,ze.spotLightShadows.value=W.state.spotShadow,ze.rectAreaLights.value=W.state.rectArea,ze.ltc_1.value=W.state.rectAreaLTC1,ze.ltc_2.value=W.state.rectAreaLTC2,ze.pointLights.value=W.state.point,ze.pointLightShadows.value=W.state.pointShadow,ze.hemisphereLights.value=W.state.hemi,ze.directionalShadowMap.value=W.state.directionalShadowMap,ze.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ze.spotShadowMap.value=W.state.spotShadowMap,ze.spotLightMatrix.value=W.state.spotLightMatrix,ze.spotLightMap.value=W.state.spotLightMap,ze.pointShadowMap.value=W.state.pointShadowMap,ze.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=qe,Z.uniformsList=null,qe}function Kr(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=Nr.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Js(R,q){let Y=ke.get(R);Y.outputColorSpace=q.outputColorSpace,Y.batching=q.batching,Y.batchingColor=q.batchingColor,Y.instancing=q.instancing,Y.instancingColor=q.instancingColor,Y.instancingMorph=q.instancingMorph,Y.skinning=q.skinning,Y.morphTargets=q.morphTargets,Y.morphNormals=q.morphNormals,Y.morphColors=q.morphColors,Y.morphTargetsCount=q.morphTargetsCount,Y.numClippingPlanes=q.numClippingPlanes,Y.numIntersection=q.numClipIntersection,Y.vertexAlphas=q.vertexAlphas,Y.vertexTangents=q.vertexTangents,Y.toneMapping=q.toneMapping}function Tl(R,q,Y,Z,W){q.isScene!==!0&&(q=ae),je.resetTextureUnits();let me=q.fog,Ae=Z.isMeshStandardMaterial?q.environment:null,Fe=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Fs,Pe=(Z.isMeshStandardMaterial?bt:Mt).get(Z.envMap||Ae),He=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qe=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ze=!!Y.morphAttributes.position,it=!!Y.morphAttributes.normal,yt=!!Y.morphAttributes.color,Ft=Wi;Z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ft=b.toneMapping);let Tt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_t=Tt!==void 0?Tt.length:0,Ge=ke.get(Z),kt=p.state.lights;if(se===!0&&(j===!0||R!==M)){let yn=R===M&&Z.id===S;ee.setState(Z,R,yn)}let ut=!1;Z.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==kt.state.version||Ge.outputColorSpace!==Fe||W.isBatchedMesh&&Ge.batching===!1||!W.isBatchedMesh&&Ge.batching===!0||W.isBatchedMesh&&Ge.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ge.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ge.instancing===!1||!W.isInstancedMesh&&Ge.instancing===!0||W.isSkinnedMesh&&Ge.skinning===!1||!W.isSkinnedMesh&&Ge.skinning===!0||W.isInstancedMesh&&Ge.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ge.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ge.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ge.instancingMorph===!1&&W.morphTexture!==null||Ge.envMap!==Pe||Z.fog===!0&&Ge.fog!==me||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ee.numPlanes||Ge.numIntersection!==ee.numIntersection)||Ge.vertexAlphas!==He||Ge.vertexTangents!==qe||Ge.morphTargets!==ze||Ge.morphNormals!==it||Ge.morphColors!==yt||Ge.toneMapping!==Ft||Ge.morphTargetsCount!==_t)&&(ut=!0):(ut=!0,Ge.__version=Z.version);let Pn=Ge.currentProgram;ut===!0&&(Pn=si(Z,q,W));let $s=!1,In=!1,Jr=!1,Pt=Pn.getUniforms(),qn=Ge.uniforms;if(Me.useProgram(Pn.program)&&($s=!0,In=!0,Jr=!0),Z.id!==S&&(S=Z.id,In=!0),$s||M!==R){Me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pt.setValue(N,"projectionMatrix",R.projectionMatrix),Pt.setValue(N,"viewMatrix",R.matrixWorldInverse);let En=Pt.map.cameraPosition;En!==void 0&&En.setValue(N,le.setFromMatrixPosition(R.matrixWorld)),Re.logarithmicDepthBuffer&&Pt.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Pt.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,In=!0,Jr=!0)}if(W.isSkinnedMesh){Pt.setOptional(N,W,"bindMatrix"),Pt.setOptional(N,W,"bindMatrixInverse");let yn=W.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Pt.setValue(N,"boneTexture",yn.boneTexture,je))}W.isBatchedMesh&&(Pt.setOptional(N,W,"batchingTexture"),Pt.setValue(N,"batchingTexture",W._matricesTexture,je),Pt.setOptional(N,W,"batchingIdTexture"),Pt.setValue(N,"batchingIdTexture",W._indirectTexture,je),Pt.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&Pt.setValue(N,"batchingColorTexture",W._colorsTexture,je));let Wn=Y.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&re.update(W,Y,Pn),(In||Ge.receiveShadow!==W.receiveShadow)&&(Ge.receiveShadow=W.receiveShadow,Pt.setValue(N,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(qn.envMap.value=Pe,qn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&q.environment!==null&&(qn.envMapIntensity.value=q.environmentIntensity),In&&(Pt.setValue(N,"toneMappingExposure",b.toneMappingExposure),Ge.needsLights&&Al(qn,Jr),me&&Z.fog===!0&&$.refreshFogUniforms(qn,me),$.refreshMaterialUniforms(qn,Z,L,z,p.state.transmissionRenderTarget[R.id]),Nr.upload(N,Kr(Ge),qn,je)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Nr.upload(N,Kr(Ge),qn,je),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Pt.setValue(N,"center",W.center),Pt.setValue(N,"modelViewMatrix",W.modelViewMatrix),Pt.setValue(N,"normalMatrix",W.normalMatrix),Pt.setValue(N,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let yn=Z.uniformsGroups;for(let En=0,kl=yn.length;En<kl;En++){let ws=yn[En];Ve.update(ws,Pn),Ve.bind(ws,Pn)}}return Pn}function Al(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function Cl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,q,Y){let Z=ke.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ke.get(R.texture).__webglTexture=q,ke.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let Y=ke.get(R);Y.__webglFramebuffer=q,Y.__useDefaultFramebuffer=q===void 0};let Rl=N.createFramebuffer();this.setRenderTarget=function(R,q=0,Y=0){T=R,w=q,C=Y;let Z=!0,W=null,me=!1,Ae=!1;if(R){let Pe=ke.get(R);if(Pe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(N.FRAMEBUFFER,null),Z=!1;else if(Pe.__webglFramebuffer===void 0)je.setupRenderTarget(R);else if(Pe.__hasExternalTextures)je.rebindTextures(R,ke.get(R.texture).__webglTexture,ke.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ze=R.depthTexture;if(Pe.__boundDepthTexture!==ze){if(ze!==null&&ke.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(R)}}let He=R.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ae=!0);let qe=ke.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[q])?W=qe[q][Y]:W=qe[q],me=!0):R.samples>0&&je.useMultisampledRTT(R)===!1?W=ke.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?W=qe[Y]:W=qe,k.copy(R.viewport),B.copy(R.scissor),I=R.scissorTest}else k.copy(X).multiplyScalar(L).floor(),B.copy(te).multiplyScalar(L).floor(),I=de;if(Y!==0&&(W=Rl),Me.bindFramebuffer(N.FRAMEBUFFER,W)&&Z&&Me.drawBuffers(R,W),Me.viewport(k),Me.scissor(B),Me.setScissorTest(I),me){let Pe=ke.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,Pe.__webglTexture,Y)}else if(Ae){let Pe=q;for(let He=0;He<R.textures.length;He++){let qe=ke.get(R.textures[He]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+He,qe.__webglTexture,Y,Pe)}}else if(R!==null&&Y!==0){let Pe=ke.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pe.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(R,q,Y,Z,W,me,Ae,Fe=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Pe=Pe[Ae]),Pe){Me.bindFramebuffer(N.FRAMEBUFFER,Pe);try{let He=R.textures[Fe],qe=He.format,ze=He.type;if(!Re.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-Z&&Y>=0&&Y<=R.height-W&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe),N.readPixels(q,Y,Z,W,Ie.convert(qe),Ie.convert(ze),me))}finally{let He=T!==null?ke.get(T).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(R,q,Y,Z,W,me,Ae,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Pe=Pe[Ae]),Pe)if(q>=0&&q<=R.width-Z&&Y>=0&&Y<=R.height-W){Me.bindFramebuffer(N.FRAMEBUFFER,Pe);let He=R.textures[Fe],qe=He.format,ze=He.type;if(!Re.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,it),N.bufferData(N.PIXEL_PACK_BUFFER,me.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe),N.readPixels(q,Y,Z,W,Ie.convert(qe),Ie.convert(ze),0);let yt=T!==null?ke.get(T).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,yt);let Ft=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await tp(N,Ft,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,it),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,me),N.deleteBuffer(it),N.deleteSync(Ft),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,Y=0){let Z=Math.pow(2,-Y),W=Math.floor(R.image.width*Z),me=Math.floor(R.image.height*Z),Ae=q!==null?q.x:0,Fe=q!==null?q.y:0;je.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,Ae,Fe,W,me),Me.unbindTexture()};let Ll=N.createFramebuffer(),f0=N.createFramebuffer();this.copyTextureToTexture=function(R,q,Y=null,Z=null,W=0,me=null){me===null&&(W!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=W,W=0):me=0);let Ae,Fe,Pe,He,qe,ze,it,yt,Ft,Tt=R.isCompressedTexture?R.mipmaps[me]:R.image;if(Y!==null)Ae=Y.max.x-Y.min.x,Fe=Y.max.y-Y.min.y,Pe=Y.isBox3?Y.max.z-Y.min.z:1,He=Y.min.x,qe=Y.min.y,ze=Y.isBox3?Y.min.z:0;else{let Wn=Math.pow(2,-W);Ae=Math.floor(Tt.width*Wn),Fe=Math.floor(Tt.height*Wn),R.isDataArrayTexture?Pe=Tt.depth:R.isData3DTexture?Pe=Math.floor(Tt.depth*Wn):Pe=1,He=0,qe=0,ze=0}Z!==null?(it=Z.x,yt=Z.y,Ft=Z.z):(it=0,yt=0,Ft=0);let _t=Ie.convert(q.format),Ge=Ie.convert(q.type),kt;q.isData3DTexture?(je.setTexture3D(q,0),kt=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(je.setTexture2DArray(q,0),kt=N.TEXTURE_2D_ARRAY):(je.setTexture2D(q,0),kt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);let ut=N.getParameter(N.UNPACK_ROW_LENGTH),Pn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),$s=N.getParameter(N.UNPACK_SKIP_PIXELS),In=N.getParameter(N.UNPACK_SKIP_ROWS),Jr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Tt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,He),N.pixelStorei(N.UNPACK_SKIP_ROWS,qe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ze);let Pt=R.isDataArrayTexture||R.isData3DTexture,qn=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let Wn=ke.get(R),yn=ke.get(q),En=ke.get(Wn.__renderTarget),kl=ke.get(yn.__renderTarget);Me.bindFramebuffer(N.READ_FRAMEBUFFER,En.__webglFramebuffer),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,kl.__webglFramebuffer);for(let ws=0;ws<Pe;ws++)Pt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(R).__webglTexture,W,ze+ws),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(q).__webglTexture,me,Ft+ws)),N.blitFramebuffer(He,qe,Ae,Fe,it,yt,Ae,Fe,N.DEPTH_BUFFER_BIT,N.NEAREST);Me.bindFramebuffer(N.READ_FRAMEBUFFER,null),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||ke.has(R)){let Wn=ke.get(R),yn=ke.get(q);Me.bindFramebuffer(N.READ_FRAMEBUFFER,Ll),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,f0);for(let En=0;En<Pe;En++)Pt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wn.__webglTexture,W,ze+En):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Wn.__webglTexture,W),qn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yn.__webglTexture,me,Ft+En):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yn.__webglTexture,me),W!==0?N.blitFramebuffer(He,qe,Ae,Fe,it,yt,Ae,Fe,N.COLOR_BUFFER_BIT,N.NEAREST):qn?N.copyTexSubImage3D(kt,me,it,yt,Ft+En,He,qe,Ae,Fe):N.copyTexSubImage2D(kt,me,it,yt,He,qe,Ae,Fe);Me.bindFramebuffer(N.READ_FRAMEBUFFER,null),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else qn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(kt,me,it,yt,Ft,Ae,Fe,Pe,_t,Ge,Tt.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(kt,me,it,yt,Ft,Ae,Fe,Pe,_t,Tt.data):N.texSubImage3D(kt,me,it,yt,Ft,Ae,Fe,Pe,_t,Ge,Tt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,me,it,yt,Ae,Fe,_t,Ge,Tt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,me,it,yt,Tt.width,Tt.height,_t,Tt.data):N.texSubImage2D(N.TEXTURE_2D,me,it,yt,Ae,Fe,_t,Ge,Tt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ut),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,$s),N.pixelStorei(N.UNPACK_SKIP_ROWS,In),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Jr),me===0&&q.generateMipmaps&&N.generateMipmap(kt),Me.unbindTexture()},this.initRenderTarget=function(R){ke.get(R).__webglFramebuffer===void 0&&je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?je.setTextureCube(R,0):R.isData3DTexture?je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?je.setTexture2DArray(R,0):je.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){w=0,C=0,T=null,Me.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var vs=n=>new URL("./rush/"+n,import.meta.url).href,Oe=(n,e,t)=>Math.min(t,Math.max(n,e)),Et=(n,e,t)=>n+(e-n)*t,Je=(n,e,t)=>(t=Oe((t-n)/(e-n),0,1),t*t*(3-2*t));function gn(n=1067){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}var ne=(n=0,e=0,t=0)=>new K(n,e,t),ce=n=>({value:n}),fy=[{sun:[-.29,.245],warm:[3.15,2.08,1.28],fill:[.5,.65,.9],haze:[.64,.77,.94],density:.00156,uv:[.59937,.48145],exp:.95,wet:.28,night:0},{sun:[.59,.374],warm:[3.9,2.88,1.89],fill:[.57,.61,.77],haze:[.92,.58,.35],density:.00175,uv:[.59985,.46631],exp:.87,wet:.07,night:0},{sun:[-.76,.44],warm:[.28,.39,.66],fill:[.2,.26,.56],haze:[.066,.118,.24],density:.00183,uv:[.504,.44],exp:1.04,wet:.94,night:1},{sun:[.33,.195],warm:[3.16,1.13,.46],fill:[.59,.43,.65],haze:[.51,.227,.157],density:.00194,uv:[.631,.466],exp:.88,wet:.49,night:.24}];function Ip(){return{axles:ce(Array.from({length:6},()=>new ot)),carsOnRoad:ce(Array.from({length:6},()=>new ot)),rearView:ce(null),rearReady:ce(0),reduced:ce(0),landMap:ce(null),landMatrix:ce(new pt),landStep:ce(0),showcase:ce(0),station:ce(0),across:ce(0),dashMap:ce(null),startLight:ce(0),skyTex:ce(null),shadeMap:ce(null),shadeMatrix:ce(new pt),invMap:ce(0),shadowAmount:ce(1),sun:ce(ne()),sunlight:ce(ne()),skylight:ce(ne()),haze:ce(ne()),density:ce(0),skyTurn:ce(0),skyTilt:ce(0),sunCenter:ce(0),region:ce(0),wet:ce(0),night:ce(0),lightClock:ce(0),localEnv:ce(null),isProbe:ce(0),haveEnv:ce(0),quality:ce(1),focusP:ce(ne()),focusF:ce(ne()),focusR:ce(ne()),focusH:ce(0),braking:ce(0),speed:ce(0)}}function Dp(n,e,t){let i=e.world,s=fy[i],r=s.sun[0]+[0,.62,-.48][e.level],a=s.sun[1]+[0,.08,-.027][e.level];return n.skyTex.value=t,n.sun.value.set(Math.sin(r)*Math.cos(a),Math.sin(a),-Math.cos(r)*Math.cos(a)),n.sunlight.value.fromArray(s.warm),n.skylight.value.fromArray(s.fill),n.haze.value.fromArray(s.haze),n.density.value=s.density,n.skyTurn.value=s.uv[0]-r/(2*Math.PI),n.skyTilt.value=i===2?-.004:s.uv[1]-.5+a/Math.PI,n.sunCenter.value=s.uv[0],n.region.value=i,n.night.value=s.night,n.wet.value=s.wet,s}function et(n,e,t,i={},s={}){return new Hn({uniforms:{...n,...i},vertexShader:e,fragmentShader:t,side:Kt,...s})}function Ze(n,e,t,i=!0,s=!0,r=0){let a=new Gt(e,t);return i&&a.layers.enable(1),s&&a.layers.enable(2),r&&a.layers.enable(r),n.add(a),a}var It=`
#define SAT(x) clamp(x,0.,1.)
const float TAU=6.28318530718;
const float PI_=3.14159265359;
uniform sampler2D skyTex;
uniform highp sampler2DShadow shadeMap,landMap;
uniform mat4 shadeMatrix,landMatrix;
uniform float landStep;
uniform vec3 sunlight,skylight,sun,haze;
uniform float invMap,density,skyTurn,skyTilt,sunCenter,region,night,wet,shadowAmount,lightClock,isProbe,quality;
uniform vec3 focusP,focusF,focusR;
uniform float focusH,braking,speed,showcase,station,across;
float pow5(float t){float a=t*t;return a*a*t;}
float sq(float t){return t*t;}
float rng(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float valueNoise(vec2 p){
 vec2 a=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(rng(a),rng(a+vec2(1,0)),f.x),mix(rng(a+vec2(0,1)),rng(a+1.),f.x),f.y);
}
vec3 skyRadiance(vec3 d,float level){
 float y=asin(clamp(d.y,-.99999,.99999));
 vec2 tc=vec2(atan(d.x,-d.z)/TAU+skyTurn,.5-y/PI_);
 tc.y+=skyTilt*max(0.,1.-abs(y-.15)*.71);
 // Hide the photographic foreground. The ground, skyline and clouds near
 // the horizon are tied to the scene and have their own parallax.
 if(region!=2.)tc.y=min(tc.y,region==0.?.474:.477);
 if(region==0.)tc.y-=.088*smoothstep(.04,.51,d.y);
 vec3 c=textureLod(skyTex,tc,level).rgb;c*=c;
 c=c/max(vec3(.045),1.-c);
 if(region==0.){
  c*=mix(vec3(.86,.814,.76),vec3(.46,.79,1.12),smoothstep(.0,.39,d.y));
  c=mix(vec3(dot(c,vec3(.26,.64,.10))),c,1.33);
 }else if(region==2.){
  // Limit very distant point sources. The near buildings and road lights
  // have their own reflections and should dominate the blue hour.
  // Use the radiance and cloud detail of the panorama, leaving the
  // silhouette to the geometry. Its original skyline must not sit in the sky.
  vec3 horizon=mix(vec3(.094,.16,.315),vec3(.009,.017,.066),smoothstep(-.05,.51,d.y));
  float distant=dot(min(c,vec3(.48)),vec3(.235,.69,.075));
  float clouds=.77+.31*valueNoise(d.xz*4.2+d.y*8.)+.13*valueNoise(d.xz*18.6+d.y*17.);
  c=horizon*clouds+vec3(.031,.057,.118)*distant;
  if(d.y<.09)c+=min(vec3(.17,.142,.19),vec3(.065,.098,.19)*c)*(1.-smoothstep(.0,.09,d.y));
 }else if(region==3.){
  c*=vec3(1.11,.57,.45);
  c=mix(c,c*vec3(.44,.55,1.18),smoothstep(.19,.62,d.y));
 }
 c=mix(c,skylight*.19,smoothstep(.04,.48,-d.y));
 return max(vec3(0.),c);
}
vec3 skyLight(vec3 d,float lod){
 vec3 c=skyRadiance(d,lod);
 float h=SAT(dot(d,sun));
 float dist=1.-h;
 float glare=.0035/(.005+dist);
 if(region!=2.)c+=sunlight*glare*(.58+min(1.,1.-lod*.17));
 return c;
}
float skyline(vec3 p,vec3 n){
 if(landStep<=0.)return 1.;
 vec3 k=(landMatrix*vec4(p+n*.64,1.)).xyz;
 float cut=max(max(abs(.5-k.x),abs(.5-k.y)),abs(.5-k.z));
 if(cut>.5)return 1.;
 k.z-=.00058;
 float value=texture(landMap,k)*.36;
 float d=landStep*1.03;
 value+=.16*(texture(landMap,k+vec3(-d,d,0))+texture(landMap,k+vec3(d,-d,0))+
             texture(landMap,k+vec3(d,d,0))+texture(landMap,k+vec3(-d,-d,0)));
 return mix(1.,value,.925*(1.-smoothstep(.451,.499,cut)));
}
float shadow(vec3 p,vec3 n){
 if(invMap<=0.||shadowAmount==0.)return 1.;
 float facing=SAT(dot(n,sun));
 vec3 q=(shadeMatrix*vec4(p+n*(.011+(1.-facing)*.016),1.)).xyz;
 float cut=max(max(abs(.5-q.x),abs(.5-q.y)),abs(.5-q.z));
 float farShade=skyline(p,n);
 if(cut>.5)return farShade;
 q.z-=.00006+.000095*(1.-facing);
 float k=invMap*(quality<.5?.92:1.35);
 float value=texture(shadeMap,q)*.24;
 value+=.19*(texture(shadeMap,q+vec3(-.72*k,-.47*k,0))+
              texture(shadeMap,q+vec3(.69*k,.61*k,0))+
              texture(shadeMap,q+vec3(.58*k,-.74*k,0))+
              texture(shadeMap,q+vec3(-.58*k,.77*k,0)));
 return min(farShade,mix(1.,value,(1.-smoothstep(.386,.499,cut))*shadowAmount));
}
vec3 fogged(vec3 rgb,vec3 p){
 vec3 d=p-cameraPosition;
 float len=max(.001,length(d));
 float a=SAT(dot(d/len,sun));
 vec3 col=haze+sunlight*(pow(a,9.)*.125+pow(a,36.)*.21);
 float t=1.-exp(-density*max(0.,len-5.)*(.44+min(.75,len*.0016)));
 return mix(rgb,col,t);
}
vec3 diffuseLight(vec3 n,float sh){
 float up=.53+.42*n.y;
 float direct=max(0.,dot(n,sun));
 return skylight*up+sunlight*(direct*sh+.035*max(0.,-n.y));
}
vec3 headlights(vec3 p){
 vec3 v=p-focusP;
 float ahead=dot(v,focusF);
 float side=dot(v,focusR);
 float power=SAT((ahead-1.6)*2.1)*SAT(1.-ahead/48.);
 float dist=abs(side)-.79;
 return vec3(.73,.88,1.)*power*exp(-sq(dist/(.61+max(0.,ahead)*.19)))*night;
}
`,py=`varying vec3 dir;
 void main(){
  dir=position;
  vec4 c=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=c.xyww;
 }`,my=It+`varying vec3 dir;
 void main(){
  vec3 d=normalize(dir);vec3 c=skyLight(d,isProbe>.5?2.3:.58);
  float s=dot(d,sun);
  if(region!=2.){
    float size=region==3.?.017:.011;
    c+=sunlight*9.*(1.-smoothstep(.0,size*.14,abs(length(d-sun))-size));
  }
  if(region!=2.){
    float f=1.-smoothstep(-.037,.14,d.y);
    c=mix(c,haze+sunlight*pow(max(s,0.),17.)*.42,f*.64);
  }
  // Alpha zero marks unobstructed sky for the shafts pass in HDR.
  gl_FragColor=vec4(c,0.);
 }`;function Fp(n,e){let t=et(e,py,my,{},{side:on,depthWrite:!1,depthTest:!0}),i=Ze(n,new us(2,2,2),t,!1,!0);return i.frustumCulled=!1,i.renderOrder=8,i}function Up(n,e,t=!0){return new Promise((i,s)=>{let r=new Ca().load(vs(n),()=>{r.flipY=!1,t&&(r.wrapS=r.wrapT=br),n.startsWith("sky")&&(r.wrapT=yi),r.anisotropy=n.startsWith("sky")?1:Math.min(8,e.capabilities.getMaxAnisotropy()),r.needsUpdate=!0,i(r)},void 0,()=>s(Error("Missing texture "+n)))})}function Np(n,e=new Set){let t=new Set;n.traverse(i=>{for(let s of[i.geometry,...[i.material].flat()])s&&!e.has(s)&&!t.has(s)&&(s.dispose(),t.add(s))}),n.removeFromParent()}var{sin:ni,cos:zr,abs:Bp,min:gy,max:JS}=Math,zp=new pt,xy=ne(),Op=ne(),vy=ne(),Be=ne(0,1,0),al=n=>n.total+111;function ud(n,e){let t=n.world;if(n.hyper)return 6+8*ni(e*.0038)+2.4*ni(e*.009)+3*zr(e*.0013);let i=e+95*n.level,s=ni(i*.013),r=ni(i*.024);if(t===2){let a=n.index===7?17*Je(857,1040,e)*(1-Je(1124,1310,e)):0;return 1.53*s+.63*r+2.23*ni(e*.006)+a}return t===1?4.65*s+1.4*r+6*zr(e*.007)+ni(e*.019):t===3?5.42*s+1.61*r+6.6*ni(e*.009):4.8*ni(i*.011)+1.4*ni(i*.021-1)+2.42*zr(i*.006)}function Gp(n,e){return(n.hyper?-31:-4.8)*(Ne(n.curve,e-6)*.25+Ne(n.curve,e)*.5+Ne(n.curve,e+6)*.25)}function Xi(n,e){for(let{pos:t}of n.jumps){let i=n.hyper?58:31;if(e<t-i)return 0;if(e<=t){let s=(e-t+i)/i;return(n.hyper?7.8:3.2)*s*s*(1.28-.28*s)}}return 0}function bs(n,e,t,i=!0){return ud(n,e)+Gp(n,e)*t+(i?Xi(n,e):0)}function xn(n,e,t=0,i=0,s=ne(),r=!0){let a=Ne(n.heading,e);return s.set(Ne(n.wx,e)+zr(a)*t,bs(n,e,t,r)+i,-Ne(n.wz,e)+ni(a)*t-gy(e,0))}function Vt(n,e,t=0,i=!0){let s=Ne(n.heading,e),r=zr(s),a=ni(s),o=Gp(n,e),c=1-t*Ne(n.curve,e),l=(bs(n,e+.55,t,!1)-bs(n,e-.55,t,!1))/1.1;i&&Xi(n,e)>0&&(l+=(Xi(n,e)-Xi(n,e-.68))/.68);let d=ne(a,l/c,-r).normalize(),h=ne(r,o,a).normalize(),u=ne().crossVectors(h,d).normalize();return h.crossVectors(d,u),{p:xn(n,e,t,0,ne(),i),f:d,u,right:h,h:s,grade:l}}function Hp(n,e,t,i,s=0,r=0){let{p:a,f:o,u:c,right:l,grade:d}=Vt(n,t,i,s<=0);return e.container.position.copy(a),zp.makeBasis(Op.copy(l).negate(),c,o),e.container.quaternion.setFromRotationMatrix(zp),e.root.position.copy(vy.set(0,s,0).applyQuaternion(e.container.quaternion.clone().invert())),e.root.rotation.order="YXZ",e.root.rotation.x=-r,e.footprint.visible=!s&&!e.uniforms.ghost.value,{p:a.addScaledVector(Be,s),f:o,u:c,right:l,grade:d}}var Q=(n,e,t,i,s,r,a)=>{let o=n.clone().addScaledVector(e,t);return i&&o.addScaledVector(i,s),r&&o.addScaledVector(r,a),o},zt=class{constructor(){this.pos=[],this.nor=[],this.tex=[],this.tags=[],this.idx=[]}get n(){return this.pos.length/3}vertex(e,t,i,s,r=0,a=1,o=0,c=0){this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.tex.push(i,s),this.tags.push(r,a,o,c)}quad(e,t,i,s,r=0,a=null,o=1,c=0,l=0,d=1,h=1){let u=this.n;a=a||ne().crossVectors(xy.subVectors(t,e),Op.subVectors(s,e)).normalize(),this.vertex(e,a,0,0,r,o,c,l),this.vertex(t,a,d,0,r,o,c,l),this.vertex(i,a,d,h,r,o,c,l),this.vertex(s,a,0,h,r,o,c,l),this.idx.push(u,u+1,u+3,u+3,u+1,u+2)}tube(e,t,i,s=0,r=6,a=i,o=1,c=!0,l=0){let d=t.clone().sub(e).normalize(),h=ne().crossVectors(d,Bp(d.y)<.98?Be:ne(0,0,-1)).normalize(),u=ne().crossVectors(d,h),f=this.n;for(let m=0;m<r;m++){let x=m*2*Math.PI/r,g=ne().copy(h).multiplyScalar(zr(x)).addScaledVector(u,ni(x));this.vertex(Q(e,g,i),g,m/r,0,s,o*.84,l),this.vertex(Q(t,g,a),g,m/r,1,s,o,l);let p=f+2*m,v=f+(m+1)%r*2;this.idx.push(p,v,p+1,v,v+1,p+1),c&&m>=2&&this.idx.push(f+1,p+1,p-1,f,p-2,p)}}box(e,t,i,s,r,a,o,c=0,l=1,d=0){let h=r*.5,u=a*.5,f=o*.5,m=Q(e,t,-h,i,-u,s,-f),x=Q(e,t,h,i,-u,s,-f),g=Q(e,t,h,i,u,s,-f),p=Q(e,t,-h,i,u,s,-f),v=Q(e,t,-h,i,-u,s,f),y=Q(e,t,h,i,-u,s,f),b=Q(e,t,h,i,u,s,f),_=Q(e,t,-h,i,u,s,f);this.quad(m,x,g,p,c,s.clone().negate(),l,d),this.quad(y,v,_,b,c,s,l,d),this.quad(v,m,p,_,c,t.clone().negate(),l,d),this.quad(x,y,b,g,c,t,l,d),this.quad(p,g,b,_,c,i,l,d),this.quad(v,y,x,m,c,i.clone().negate(),l*.75,d)}beam(e,t,i,s,r=0,a=1,o=0){let c=t.clone().sub(e),l=c.length();c.normalize();let d=ne().crossVectors(c,Bp(c.y)>.995?ne(0,0,1):Be).normalize(),h=ne().crossVectors(d,c);this.box(e.clone().lerp(t,.5),d,h,c,i,s,l,r,a,o)}geometry(){let e=new mt;for(let[t,i,s]of[["position",this.pos,3],["normal",this.nor,3],["uv",this.tex,2],["tag",this.tags,4]])e.setAttribute(t,new St(i,s));return e.setIndex(this.idx),e.computeBoundingSphere(),e}};var{cos:Vp,sin:qp,PI:by,min:i4,max:s4,exp:r4,abs:a4,floor:o4}=Math,Wp=`
 uniform vec3 focusP,peak;
 vec3 landmark(vec3 pos){return peak+pos+focusP*vec3(.964,.25,.964);}
`,yy=Wp+`
 varying vec3 p,n,local;
 varying vec2 detail;
 void main(){
  local=position;
  detail=uv;
  p=landmark(position);
  n=normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,_y=It+`
 varying vec3 p,n,local;
 varying vec2 detail;
 uniform sampler2D basalt;
 void main(){
  vec3 norm=normalize(n);
  if(dot(cameraPosition-p,norm)<0.)norm=-norm;
  vec3 tex=texture2D(basalt,(local.xz*.87+local.y*.35)*.0196).rgb;
  vec2 q=vec2(detail.x*6.,1.-detail.y);
  float ribs=texture2D(basalt,q*vec2(4.,2.2)).r;
  norm=normalize(norm+vec3(tex.y-.5,ribs-.5,tex.z-.5)*.81);
  float soot=.039+.118*tex.r+.061*ribs;
  vec3 c=vec3(.59,.43,.48)*soot*diffuseLight(norm,1.);
  float t=lightClock*.065;
  float wander=valueNoise(vec2(q.x*31.,q.y*24.))-.5;
  float edge=valueNoise(vec2(q.x*9.,q.y*4.))-.5;
  float lane=q.x*2.7+edge*.17+wander*.049+.023*(ribs-.5);
  float delta=abs(fract(lane)-.5);
  float seed=rng(vec2(1.,floor(lane)));
  float threshold=seed*.61+.076+edge*.068;
  float run=smoothstep(threshold,threshold+.097,q.y);
  float inner=1.-smoothstep(.006,.041,delta);
  float halo=exp(-delta*9.3);
  float current=.47+.79*valueNoise(vec2(q.x*122.,q.y*43.+t*2.3));
  vec3 flow=vec3(3.21,.248,.013)*inner*current+vec3(.74,.079,.014)*halo;
  c+=run*flow;
  c+=vec3(4.29,.57,.047)*smoothstep(.958,.998,q.y+tex.r*.026)*current;
  float fog=.21+.44*(1.-smoothstep(.09,.83,q.y));
  c=mix(c,haze*vec3(.61,.7,.84),fog);
  c+=sunlight*pow(SAT(dot(normalize(p-cameraPosition),sun)),19.)*.056;
  gl_FragColor=vec4(c,1.);
 }
`,wy=Wp+`
 varying vec2 tc;
 void main(){
  tc=uv;
  vec3 center=landmark(vec3(0.));
  vec3 across=normalize(cross(vec3(0.,1.,0.),cameraPosition-center));
  vec3 p=center+across*(uv.x-.5)*760.+vec3(0.,uv.y*486.-69.,0.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,My=It+`
 varying vec2 tc;
 float turbulence(vec2 p){
  mat2 r=mat2(.93,.306,-.306,.93);
  float cloud=valueNoise(p)*.49;
  p=r*p*1.98;
  cloud+=valueNoise(p)*.27;
  p=r*p*2.08;
  cloud+=valueNoise(p)*.145;
  p=r*p*2.08;
  cloud+=valueNoise(p)*.083;
  cloud+=valueNoise(r*p*2.04)*.044;
  return cloud;
 }
 void main(){
  vec2 q=vec2((tc.x-.5)*1.56,tc.y-.142);
  float t=lightClock*.142;
  float x=q.x-.451*q.y*abs(q.y);
  vec2 p=vec2(x,q.y);
  float h=max(q.y,0.);
  float r=.095+h*.327;
  vec2 st=p*6.-vec2(0.,t);
  float wind=turbulence(st*.92+vec2(-.085*t,2.1));
  float v=turbulence(st*1.79+vec2(wind*.82,-.63*t));
  float mask=1.-abs(x+(.53-wind)*r*.77)/r;
  float fog=smoothstep(.0,.54,mask+(v-.536)*1.71+wind*.22);
  fog*=smoothstep(-.081,.015,q.y)*(1.-smoothstep(.42,.85,h));
  float glimmer=exp(-length(q*vec2(5.,6.1))*2.68);
  float rise=exp(-h*12.);
  vec3 smoke=mix(vec3(.091,.062,.086),vec3(.388,.243,.189),SAT(v+.16-x*.95));
  smoke*=.74+.68*wind;
  smoke+=vec3(.76,.083,.012)*rise*(.42+.7*v);
  smoke=mix(smoke,haze,.17+.29*h);
  float backlight=pow(SAT(dot(sun,normalize(vec3(-.2,.3,-1.)))),13.);
  smoke+=vec3(.223,.092,.031)*backlight*wind;
  float ash=fog*.91;
  float emit=glimmer*(.78+v*.49);
  float fade=(1.-smoothstep(.36,.5,abs(tc.x-.5)))*smoothstep(.0,.04,tc.y);
  vec3 lit=smoke*ash+vec3(2.07,.226,.018)*emit;
  gl_FragColor=vec4(lit/max(.001,ash+emit),min(1.,ash+emit)*fade);
 }`;function jp(n,e,t,i){let s=[-.224,.124,-.313][n.level],r=965,a=255,o=ne(qp(s)*r,a,-Vp(s)*r),c={peak:ce(o),basalt:ce(i.cliff)},l=[],d=[],h=[],u=259,f=42;for(let p=0;p<=f;p++)for(let v=0;v<=u;v++){let y=v/u,b=p/f,_=y*2*by,w=Vp(_),C=qp(_),T=cn(w*5.4,C*5.4),S=cn(w*24+b*1.29,C*24-b*1.64),M=cn(w*31+b*19,C*23-b*13),k=49+b*425+(S-.54)*33*b+b*76*(T-.49),B=-a*b**.829-126*b**3+(M-.5)*(6+b*15)+(S-.5)*(10+b*35)+(T-.5)*(6+b*29);if(l.push(C*k,B,w*k),d.push(y,b),v&&p){let I=p*(u+1)+v;h.push(I-u-2,I-u-1,I,I-u-2,I,I-1)}}let m=new mt;m.setAttribute("position",new St(l,3)),m.setAttribute("uv",new St(d,2)),m.setIndex(h),m.computeVertexNormals();let x=Ze(t,m,et(e,yy,_y,c),!1,!0);x.frustumCulled=!1,x.renderOrder=2;let g=Ze(t,new wn(1,1),et(e,wy,My,c,{transparent:!0,depthWrite:!1,forceSinglePass:!0}),!1,!0);g.renderOrder=-2,g.frustumCulled=!1}var{cos:Mn,sin:vn,PI:Kp,min:Sy,max:f4,abs:p4,exp:m4}=Math,fd=2*Kp;function Xp(){let n=[],e=[],t=[];return{tube(i,s,r){let a=t.length;for(let o=0;o<=s;o++)for(let c=0;c<i;c++){let[l,d]=r(o/s,fd*c/i,c,o);if(n.push(l.x,l.y,l.z),t.push(d),o){let h=a+(o-1)*i+c,u=a+(o-1)*i+(c+1)%i;e.push(h,h+i,u,u,h+i,u+i)}}},bake(){let i=new mt;return i.setAttribute("position",new St(n,3)),i.setAttribute("occ",new St(t,1)),i.setIndex(e),i.computeVertexNormals(),i.computeBoundingSphere(),i}}}function Ey(n,e,t,i){let{p:s,f:r,right:a}=Vt(n,e),o=(n.hyper?48:26)+t()*11,c=(n.hyper?44:32)+t()*9,l=(t()-.5)*8,d=8+t()*3;i.tube(31,83,(h,u)=>{let f=Kp*h,m=vn(f),g=-Mn(f)*c-3*Mn(f*3)*m,p=o*m**.78+l*Mn(f),v=1-Je(.03,.29,h)+Je(.71,.97,h),y=p-61*v,b=cn(g*.23+82,p*.21+Mn(u))*.53+cn(vn(u)*2+g*.294,y*.47)*.47,_=.88+.48*b+.64*v+.12*vn(g*.32),w=Mn(u)*_*d,C=g-Mn(f)*w,T=vn(u)*_*d+2*vn(f*5.2),S=Q(s,a,C,Be,y+m*w,r,T);S.y+=.74*vn(S.y*1.52)+.77*vn(C*.59+u);let M=.56+.364*Je(-.82,.35,Mn(u))+.13*b;return[S,M]})}function Ty(n,e,t,i,s,r,a=!1){if(e>n.total+107)return;let o=t*((a?22:47)+i()*(a?17:74)),c=xn(n,e,o),l=r.dist(c.x,c.z);if(l<20||l>151)return;let d=r.Y(c.x,c.z);if(d>54||!a&&d>35)return;let h=(.69+i()*.65)*(a?13:72),u=Sy((l-16)*.59,(.57+i()*.75)*(a?4.7:16)),f=i()*7.14,m=a?9:23;s.tube(a?9:17,m,(x,g)=>{let p=Je(.942,1,x),v=cn(x*19+.27*vn(g*2.7),f+Mn(g)*.35),y=u*(.63+.59*(1-x)**1.89+.19*v+.064*vn(4*g+f)+.081*cn(Mn(g)*4.4+f,x*5))*(1-p);return[ne(c.x+Mn(g)*y+.14*x*u,d-14+(h+14)*x+vn(g*3.1)*u*.08*(1-p),c.z+vn(g)*y*.83),.6+.31*x+.129*v]})}function Jp(n,e,t,i,s){let r=gn(3619+n.index),a=l=>{let d=l.bake();if(!d.index.count)return;Ze(e,d,s,!0,!0).layers.enable(4)},o=n.hyper?[165,...n.jumps.map(l=>l.pos+214),n.total-108]:[[206,n.jumps[1].end+25],[95,n.jumps[0].end+48,n.total-66],[n.jumps[0].end+64,n.jumps[1].end+46]][n.level],c=Xp();for(let l of o)Ey(n,l,r,c);a(c);for(let l=74;l<n.total;l+=402){let d=Xp();for(let h=0;h<27;h++)Ty(n,l+r()*392,r()>.5?1:-1,r,d,i,h%3!==0);a(d)}}var Ay=`
 varying vec3 p,n; varying vec4 info; attribute vec4 tag;
 void main(){
  n=mat3(modelMatrix)*normal;
  p=(modelMatrix*vec4(position,1.)).xyz;
  info=tag;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,Cy=It+`
 varying vec3 p,n;varying vec4 info;
 void main(){
  vec3 N=normalize(n);
  float sh=shadow(p,N);
  vec3 paint=mix(vec3(.738,.716,.689),vec3(.497,.039,.014),step(.5,info.x));
  if(info.x>1.5)paint=vec3(.089,.078,.073);
  vec3 color=paint*diffuseLight(N,sh)*info.y;
  vec3 v=normalize(cameraPosition-p);
  color+=sunlight*pow(SAT(dot(reflect(-v,N),sun)),47.)*.17*sh;
  if(info.x>2.5)color+=vec3(3.2,.048,.016)*smoothstep(.75,.83,sin(lightClock*3.35+info.z));
  gl_FragColor=vec4(fogged(color,p),1.);
 }`,ol=ne(0,0,1);function Ry(){let n=new zt,e=ne();n.tube(ne(0,0,-1.7),e,1.42,0,12,1.48),n.tube(e,ne(0,0,2.38),1.48,0,12,.54);for(let t=0;t<3;t++){let i=fd*t/3,s=ne(vn(i),Mn(i),0),r=ne(Mn(i),-vn(i),0);n.tube(Q(e,s,.63),Q(e,s,3),.767,0,7,.623);let a;for(let[o,c,l,d]of[[2.3,.73,.81,0],[4.4,1.25,.56,-.11],[8.1,1.93,.36,-.75],[18,1.36,.18,-.34],[29,.76,.127,.48],[31.6,.64,.084,.73],[34.6,.51,.041,.86],[37.4,.28,.018,1.23],[38.1,.035,.01,1.36]]){let h=Q(e,s,o,r,d,ol,o*.015),u=Q(ne(),r,Mn(l),ol,vn(l)),f=Q(h,u,.77*c),m=Q(h,u,-1.07*c),x=Q(h,ol,.244*c),g=Q(h,ol,-.12*c),p=[f,x,m,g];if(a)for(let v=0;v<4;v++){let y=(v+1)%4;n.quad(a[v],p[v],p[y],a[y],o===31.6||o>35?1:0)}a=p}}return n.geometry()}function $p(n,e,t,i){let s=gn(182+n.index),r=new zt,a=[],o=et(t,Ay,Cy),c=Ry();for(let l=0,d=161;d<n.total+42;l++,d+=191+85*s()){let h=(s()>.5?1:-1)*(88+38*s()),{p:u}=Vt(n,d,h),f=i.dist(u.x,u.z);if(f<70||f>137||(u.y=i.Y(u.x,u.z),u.y>62))continue;let m=.29+s()*.45,x=ne(vn(m),0,Mn(m)),g=ne(Mn(m),0,-vn(m)),p=72+21*s(),v=Q(u,Be,p),y=Q(u,Be,-27);r.tube(y,v,3.54,0,12,1.46,.86),r.tube(y,Q(u,Be,1.35),5.18,2,12,4.76,.81);for(let _ of[.63,.67])r.tube(Q(u,Be,_*p),Q(u,Be,_*p+2),2.29,1,12,2.26);r.box(v,g,Be,x,3.04,3.39,9.52),r.box(Q(v,x,-4.78),g,Be,x,2.55,2.71,.16,2),r.tube(Q(v,Be,1.62),Q(v,Be,2.41),.23,3,7,.21,1,!0,l);let b=Ze(e,c,o,!0,!0);b.rotation.order="YXZ",b.rotation.y=m,b.position.copy(Q(v,x,5.63)),a.push({o:b,phase:fd*s(),speed:1.04+.232*s()})}return r.n&&Ze(e,r.geometry(),o,!0,!0),l=>{for(let d of a)d.o.rotation.z=d.phase+l*d.speed}}var{abs:Na,sin:Ai,cos:Or,min:Ki,max:Ji,sqrt:Ly,floor:Gr,ceil:pd,PI:ky,exp:T4}=Math,Hr=new Float32Array(65536),Py=gn(3403);for(let n=0;n<Hr.length;n++)Hr[n]=Py();function cn(n,e){let t=Gr(n),i=Gr(e),s=n-t,r=e-i,a=(t&255)+(i&255)*256,o=(t+1&255)+(i&255)*256,c=s*s*(3-2*s);return Et(Et(Hr[a],Hr[o],c),Et(Hr[a+256&65535],Hr[o+256&65535],c),r*r*(3-2*r))}var ys=(n,e)=>1-Na(cn(n,e)*2-1);function md(n,e=5,t=259){let i=pd((Math.max(...n.wx)+t)/e),s=Gr((Math.min(...n.wx)-t)/e),r=pd((95-Math.min(...n.wz)+t)/e),a=Gr((-Math.max(...n.wz)-t)/e),o=i-s+1,c=r-a+1,l=new Float32Array(o*c).fill(36864),d=new Float32Array(o*c),h=new Float32Array(o*c),u=new Int8Array(o*c),f=n.world,m=pd(192/e);for(let g=-93;g<=al(n);g+=4){let p=Ne(n.wx,g),v=-Ne(n.wz,g)-Ki(0,g),y=Ne(n.heading,g),b=Or(y),_=Ai(y),w=Math.round(p/e)-s,C=Math.round(v/e)-a;for(let T=C-m;T<=C+m;T++){let S=(a+T)*e-v,M=T*o+w-m;for(let k=w-m;k<=w+m;k++,M++){let B=(s+k)*e-p,I=B*B+S*S;I>=l[M]||(l[M]=I,h[M]=g,u[M]=Math.sign(B*b+S*_))}}}for(let g=0,p=0;g<c;g++){let v=(a+g)*e;for(let y=0;y<o;y++,p++){let b=(s+y)*e,_=l[p]=Ly(l[p]),w=h[p],C=u[p],T=ud(n,w),S=Je(145,192,_),M=cn(b*.006+5.73+n.index,v*.006-4.1),k=cn(b*.012+n.index*12+111,v*.0114+82.6),B=ys(b*.016+8.9,v*.017+9.34),I=ys(b*.042,v*.047+6.46),O=ys(b*.113,v*.141),U=M*67+k*39+B*18+I*6+O*3-72,A=0;for(let D of n.jumps)if(w>D.pos-51&&w<D.end+52){A=Je(D.pos-51,D.pos-9,w)*(1-Je(D.end+9,D.end+52,w));break}let z=M*1.12+k*.51+B*.16+I*.082+O*.048,L=0;if(f===0){let D=w<94?C<0?.95:.13:.49+.46*Ai(w*.015-1.6)*C,H=Je(14,86,_),X=Et(-34,4,Je(.17,.79,D)),te=Et(-48,52,Je(.48,1.31,z)),de=X+te*.91+k*19+B*14+I*4-12;L=Et(-39,T+de,Je(13,25,_))*.51+Et(-28,T+de,H)*.49,L+=Je(26,144,_)*(U*.63+11)+O*1.8,w<100&&C===-1&&(L=Ji(L,-27+Je(14,56,_)*(45+B*10+12*k))),A&&(L-=45*A*(1-Je(26,100,_))),L=Et(L,-11+U,S),L=Ki(L,T-2+Ji(0,_-17)*1.62);let be=(1-Je(112,188,_))*Je(12,65,_)*Je(.25,.68,k+.16*Ai(v*.049));L-=be*(14+Math.max(L,0)*.43),L=Et(L,L*.53-11.2,Je(-26,18,L)),L+=Ji(0,O-.34)*6.82*Je(20,33,_)}else if(f===1){let D=z+.11*Ai(w*.016+1.93)*C*(1-S),H=Je(.738,1.095,D)*47+Je(.98,1.265,D)*29,X=H*.59+Math.floor(H/13)*5.35;L=-46+O*3.1+I*7+k*16+X,L+=Je(62,147,_)*18,L=Et(T-37,L,Je(10,32,_)),A&&(L-=39*A*(1-Je(20,66,_))),L=Ki(L,T-2+Ji(0,_-17)*2.12)}else{let D=Ji(0,.5+.51*C*Ai(w*.022-.053))*(1-S),H=(z-1.02)*129+D*42+O*4.86+I*8.15;L=Et(T-38,H,Je(12,40,_)),L+=Je(62,160,_)*9;let X=[-.224,.124,-.313][n.level],te=1-Je(.28,1.17,Na(Math.atan2(Ai(Ne(n.heading,w)-X),Or(Ne(n.heading,w)-X))));L=Et(L,L*.48-24,Je(20,66,_)*te),L=Ki(L,66+B*15+O*3),A&&(L-=39*A*(1-Je(20,66,_))),L=Ki(L,T-1.85+Ji(0,_-17)*1.65)}d[p]=Ki(L,Et(T-5,200,Je(16,28,_)))}}if(f!==2){let g=new Float32Array(d.length);for(let p=0;p<(f===0?1:3);p++){g.set(d);for(let v=1;v<c-1;v++)for(let y=1;y<o-1;y++){let b=v*o+y,_=g[b],w=l[b],C=(g[b-1]+g[b+1]+g[b-o]+g[b+o])*.25,T=Na(C-_),S=.32+.66*Je(2,10,T);d[b]=Et(_,C,S*(C<_?1:Je(20,35,w)))}}}function x(g,p,v){let y=p/e-s,b=v/e-a,_=Gr(y),w=Gr(b),C=w*o+_;return _<0||w<0||_>=o-1||w>=c-1?-100:Et(Et(g[C],g[C+1],y-_),Et(g[C+o],g[C+o+1],y-_),b-w)}return{nx:o,nz:c,x0:s,z0:a,step:e,D:l,station:h,heights:d,Y:(g,p)=>x(d,g,p),dist:(g,p)=>x(l,g,p)}}var Iy=`
 varying vec3 p,n,rel;
 varying float shade;
 attribute float occ;
 uniform float infinite;
 uniform vec3 focusP;
 void main(){
  rel=position;
  p=position+infinite*vec3(focusP.x*.964,focusP.y*.25,focusP.z*.964);
  n=normal;shade=occ;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,Dy=It+`
 varying vec3 p,n,rel;
 varying float shade;
 uniform sampler2D rocks,baseMap;
 uniform float infinite;
 void main(){
  vec3 norm=normalize(n);
  if(dot(norm,cameraPosition-p)<0.)norm=-norm;
  vec3 dir=p-cameraPosition;
  float d=length(dir);dir/=d;
  vec3 pp=rel;
  float steep=1.-norm.y;
  vec3 face=pow(abs(norm),vec3(3.));
  face/=dot(face,vec3(1.));
  float scale=mix(.064,.013,infinite);
  vec2 ux=pp.zy*vec2(scale,-scale),uz=pp.xy*vec2(scale,-scale),uy=pp.xz*scale;
  vec3 mx=texture2D(rocks,ux).rgb,my=texture2D(baseMap,uy).rgb,mz=texture2D(rocks,uz).rgb;
  vec3 tex=mx*face.x+my*face.y+mz*face.z;
  vec3 big=texture2D(rocks,(ux*.21+uz*.157)).rgb;
  vec3 detail=texture2D(baseMap,vec2(pp.x+pp.z*.34,pp.y-pp.z*.75)*scale*2.83).rgb;
  float rough=SAT(tex.x*.68+big.r*.46+detail.r*.29-.2);
  float mask=valueNoise(pp.xz*.023)*.65+valueNoise(pp.xz*.14)*.23+tex.x*.12;
  float flecks=1.-smoothstep(.2,.8,valueNoise((pp.xz+pp.y*.3)*.52));
  vec3 rockAlbedo=vec3(.163,.158,.15)*(.03+rough*2.15);
  vec3 albedo=rockAlbedo;
  float snow=0.;
  vec3 e=vec3(0.);
  if(region==0.){
   vec3 moss=mix(vec3(.051,.092,.032),vec3(.22,.228,.076),mask)*(.45+detail.x);
   float green=SAT((norm.y-.62)*2.84+.87*(mask-.6))*(1.-infinite*.78)*(1.-smoothstep(45.,108.,pp.y));
   albedo=mix(rockAlbedo,moss,green);
   float level=pp.y+norm.y*61.+(mask-.5)*68.+(rough-.5)*87.+flecks*6.;
   snow=smoothstep(128.,169.,level+infinite*22.);
   // Rock ribs break through the glacier on steep and wind-swept faces.
   float ridge=rough*.72+valueNoise(pp.zy*.021+pp.x*.017)*.34+flecks*.08;
   float bed=smoothstep(.22,.69,norm.y+.72*(ridge-.6));
   snow*=mix(.12,1.,bed);
   albedo=mix(albedo,vec3(.82,.87,.94)*(.6+rough*.8),snow);
   float trees=smoothstep(.22,.35,mask)*(1.-smoothstep(.48,.63,mask));
   albedo=mix(albedo,vec3(.022,.055,.029)*(.54+flecks*.78),trees*green*(1.-snow));
  }else if(region==1.){
   float strata=pp.y+.63*mask+4.*sin(pp.x*.025+pp.z*.006);
   float band=sin(strata*.55)*.34+.5+.12*sin(strata*2.3)+.085*sin(strata*6.);
   albedo=mix(vec3(.34,.075,.029),vec3(.51,.21,.091),band);
   albedo*=.35+rough*1.24;
   albedo=mix(albedo,vec3(.59,.329,.135)*(.68+mask*.5),smoothstep(.54,.91,norm.y));
  }else{
   albedo=vec3(.073,.067,.078)*(.15+rough*1.4);
   // Incandescent rivulets follow the slope down to the sea of lava.
   // Their hot cores narrow into irregular crusts on flatter shelves.
   vec3 rock=pp*mix(1.,.181,infinite);
   float course=dot(rock.xz,vec2(.027,.018));
   float s1=valueNoise(vec2(course*1.65,rock.y*.070+8.));
   float s2=valueNoise(vec2(course*4.8,rock.y*.199+19.));
   float s3=valueNoise(rock.xz*.31+rock.y*.42);
   float channel=course+.205*s1+.084*s2+.033*s3+.04*(tex.r-.52);
   float key=rng(vec2(floor(channel),32.));
   float cut=abs(fract(channel)-.5);
   float melt=smoothstep(.15,.55,key)*smoothstep(.17,.61,s1+.38*s2);
   melt*=1.-smoothstep(.46,.93,norm.y);
   float river=.52+.84*valueNoise(vec2(course*20.,rock.y*.53+lightClock*1.15));
   float width=.013+.034*s2;
   float core=1.-smoothstep(.002,width,cut);
   float rim=exp(-19.*cut);
   float incandescent=.43+1.31*river;
   e=melt*(vec3(3.43,.327,.019)*core*incandescent+vec3(.72,.048,.009)*rim);
   e+=vec3(.134,.014,.003)*exp(-25.*cut);
   e+=vec3(.68,.148,.014)*(1.-smoothstep(-29.,-14.,pp.y));
  }
  vec3 disturb=vec3(tex.y-.5,tex.z-.5,detail.y-.5);
  norm=normalize(norm+disturb*(1.31-snow*.87));
  float sh=infinite>.5?1.:d>101.?skyline(p,norm):shadow(p,norm);
  vec3 lit=albedo*(diffuseLight(norm,sh)+headlights(p))*shade+e;
  if(infinite<.5){

   lit=fogged(lit,p);
  }else{
   if(region==0.){
    float facing=SAT(.40+.55*dot(norm,sun));
    lit*=mix(vec3(.45,.55,.72),vec3(.98,.985,.99),facing);
    lit*=.76+.38*rough;
   }
   float k=SAT(dot(dir,sun));
   vec3 air=haze+sunlight*(pow(k,14.)*.154+pow(k,37.)*.211);
   float mist=clamp(.21+(d-610.)*.00031-.12*SAT(pp.y*.008),.139,.58);
   lit=mix(lit,air,mist);
   lit=mix(lit,air,(1.-smoothstep(.022,.20,dir.y))*.72);
  }
  gl_FragColor=vec4(lit,1.);
 }`;function Yp(n,e,t,i,s=1){let r=new mt,a=[],o=n+1;for(let c=0;c<e;c++)for(let l=0;l<n;l++){let d=c*o+l,h=d+1,u=d+o,f=u+1;(l+c)%2?a.push(d,u,h,u,f,h):a.push(d,u,f,d,f,h)}return r.setAttribute("position",new ft(t,3)),r.setAttribute("occ",new ft(i,1)),r.setIndex(a),r.computeVertexNormals(),r}function Fy(n,e,t,i,s){let{nx:r,nz:a,x0:o,z0:c,step:l,D:d,heights:h}=n,u=42;for(let f=0;f<a-1;f+=u)for(let m=0;m<r-1;m+=u){let x=Ki(r-m-1,u),g=Ki(a-f-1,u),p=200;for(let _=0;_<=g;_+=3)for(let w=0;w<=x;w+=3)p=Ki(p,d[(f+_)*r+m+w]);if(p>183)continue;let v=new Float32Array((x+1)*(g+1)*3),y=new Float32Array(v.length/3);for(let _=0,w=0;_<=g;_++)for(let C=0;C<=x;C++,w++){let T=(f+_)*r+m+C;v[w*3]=(m+C+o)*l,v[3*w+1]=h[T]-Je(153,190,d[T])*115,v[3*w+2]=(f+_+c)*l;let S=(h[T-1]+h[T+1]+h[T+r]+h[T-r])*.25-h[T]||0;y[w]=Oe(.88-S*.057,.37,1.05)}let b=Ze(t,Yp(x,g,v,y),i,p<87,!0);b.userData.terrain=!0,b.layers.enable(4)}}function Uy(n,e,t,i){let s=t.quality.value<1?360:816,r=t.quality.value<1?22:47,a=new Float32Array((s+1)*(r+1)*3),o=new Float32Array(a.length/3),c=n.world,l=Math.atan2(t.sun.value.x,-t.sun.value.z);for(let u=0,f=0;u<=r;u++)for(let m=0;m<=s;m++,f++){let x=m/s*2*ky,g=u/r,p=331+1304*g,v=p*Ai(x),y=-p*Or(x),b=n.index*1.32,_=ys(v*.002+b,y*.002-8.3),w=ys(v*.0041-36,y*.0058+b),C=ys(v*.019+5,y*.014),T=ys(v*.047,y*.041-7.5),S=Ji(0,.57+.31*Ai(x*4+1.79)+.18*Or(x*8+b)),M=1-Ji(0,Or(x-l))**28,k=0;if(c===0)k=(.127+.19*S)*(.4+.65*M),k*=.14+.66*_*_+.21*w+.16*C+.054*T+.039*ys(v*.093,y*.091+7),k*=.46+.47*Na(Ai(g*8))+.24*g;else if(c===1)k=(.024+.088*S+.085*_+.023*w)*(.41+.46*M),k=Math.round(k*37)/37+C*.017+T*.006;else{let B=[-.224,.124,-.313][n.level],I=Ji(0,1-Na(Math.atan2(Ai(x-B),Or(x-B)))*1.45);k=(.054+.11*S+.17*_+.067*w+.031*C+.015*T)*(.38+.45*M),k*=1-I*.79}a[3*f]=v,a[f*3+1]=Et(-116,p*k,Je(0,.183,g)),a[3*f+2]=y,o[f]=.65+.24*w+.15*C}let d=Yp(s,r,a,o),h=Ze(e,d,i,!1,!0);h.frustumCulled=!1,h.renderOrder=3}function Zp(n,e,t,i){if(t.world===2)return null;let s=md(t,e.quality.value===0?7:4.65),r=o=>et(e,Iy,Dy,{rocks:ce(t.world===1?i.sand:i.cliff),baseMap:ce(i.rock),infinite:ce(o)}),a=r(0);return Fy(s,t.world,n,a,e.quality.value),t.world===1?(Jp(t,n,e,s,a),s.animate=$p(t,n,e,s)):t.world===3&&jp(t,e,n,i),Uy(t,n,e,r(1)),s}var{abs:Qp,sin:Ws,cos:Ba,min:Ny,max:By,sqrt:zy,floor:gd,ceil:F4,PI:xd,exp:U4}=Math;function Oy(){let n=document.createElement("canvas"),e=320,t=768;n.width=e*4,n.height=t;let i=n.getContext("2d",{alpha:!0}),s=gn(6039);i.lineCap="round",i.lineJoin="round";function r(c,l,d,h,u,f){let m=Math.round(255*Oe(f,0,1));i.lineWidth=u,i.strokeStyle="rgb("+m+","+m+","+m+")",i.beginPath(),i.moveTo(c,l),i.lineTo(d,h),i.stroke()}function a(c,l,d,h,u,f,m){let x=.74+.25*s(),g=zy(h*h+d*d),p=c+d,v=l+h;if(r(c,l,p,v,u,f*x),!m||g<6)return;let y=m===2?10:4;for(let b=0;b<y;b++){let _=(b+s())/y,w=b%2?1:-1,C=c+d*_,T=l+h*_,S=(.37+s()*.81)*w,M=(.46+.47*s())*(.66-.16*_),k=(Ba(S)*d+Ws(S)*h)*M,B=(Ba(S)*h-Ws(S)*d)*M;m&&(m===2&&(B=B*.62+(1-_)*u*1.6),m===1&&(B=B*.48-3.1),a(C,T,k,B,By(1.34,u*.61),f*(.86+.44*s()),m-1))}}for(let c=0;c<4;c++){let l=(c+.5)*e,d=143+119*s(),h=[.14,.176,.126,.118][c],u=l-7+14*s();i.save(),i.beginPath(),i.rect(c*e,0,e,t),i.clip(),r(l,t,u,46,9,.17+s()*.15),r(u,60,u,15,3,.28);for(let f=0;f<147;f++){let m=f/147,x=t-d-(t-d-15)*m,g=Et(l,u,m)+4*s(),p=f*2.39+(.44*s()-.22),v=t*h*(1.14*(1-m)**1.23+.022+s()*.074)*(1-.18*Ws(f*.46)**2);c===2&&f%9<3&&(v*=.41);let y=v*Ba(p),b=v*(.17+.12*s()-.24*m)+v*Ws(p)*.12,_=(.5+m*.34)*(.68+.19*Ws(p)+s()*.32);a(g,x,y,b,3.7-2.23*m,_,2)}i.restore()}let o=new Vi(n);return o.anisotropy=2,o}var Gy=`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 attribute vec4 tag;
 uniform float lightClock;
 void main(){
  props=tag;
  p=position;
  p.x+=sin(lightClock*.97+p.x*.18+p.z*.056)*uv.y*uv.y*.19;
  n=normal;tc=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,Hy=It+`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 uniform sampler2D trees;
 void main(){
  vec4 leaf=texture2D(trees,tc,-.38);
  vec3 ray=p-cameraPosition;
  float d=length(ray);ray/=d;
  if(leaf.a<.42-.15*smoothstep(18.,120.,d))discard;
  vec3 N=normalize(n);
  float sh=1.;
  if(d<95.&&isProbe<.5)sh=shadow(p,N);
  vec3 col=mix(vec3(.016,.047,.03),vec3(.118,.146,.039),props.z);
  float sunlit=SAT(dot(N,sun)*.69+.38);
  vec3 lit=col*(skylight*(.31+.46*tc.y)+sh*sunlight*sunlit*.72+headlights(p));
  lit*=leaf.r*1.8*props.w*(.31+.83*smoothstep(.04,.84,tc.y));
  float rim=pow(SAT(dot(ray,sun)),6.);
  lit+=sunlight*sh*rim*vec3(.036,.054,.009)*leaf.r;
  gl_FragColor=vec4(fogged(lit,p),1.);
 }`;function Vy(n,e,t,i,s,r){let a=Be,o=i===0?3:2,c=s()*xd,l=gd(4*s()),d=t*(.183+s()*.11),h=.07+s()*.47,u=.7+s()*.51;for(let f=0;f<o;f++){let m=c+f*xd/o,x=ne(Ba(m),0,Ws(m)),g=n.n,p=i===0?Ny(.49,t*.023):0;for(let v=0;v<=2;v++){let y=Q(e,x,(v-1)*d,Be,0),b=(l+.5*v)*.25,_=ne(Ws(m)*p,.23,-Ba(m)*p),w=ne().copy(x).multiplyScalar(v-1).add(_).normalize();n.vertex(y,w,b,0,l,1,h,u),n.vertex(Q(y,a,t),w.clone().addScaledVector(a,.29),b,1,l,1,h,u),v&&n.idx.push(g-2,g-1,g,g,g-1,g+1),g+=2}}if(r)for(let f=0;f<4;f++){let m=Q(e,a,t*(.18+.16*f)),x=Q(e,a,t*(.52+.16*f));r.tube(m,x,d*(.57-.082*f),0,5,.052,1,!1)}}function em(n,e,t,i){let s=gn(9856+n.index),r=Oy(),a=et(t,Gy,Hy,{trees:ce(r)},{depthWrite:!0}),o=t.quality.value<1,c=new Map,l=new zt,d=0,{nx:h,nz:u,x0:f,z0:m,step:x}=i,g=o?9:6.37;for(let p=(m+1)*x;p<(m+u-1)*x;p+=g)for(let v=(f+1)*x;v<(f+h-1)*x;v+=g){let y=v+s()*g,b=p+s()*g,_=i.dist(y,b);if(_<19||_>157)continue;let w=cn(.029*y+n.index*.17-.23,.036*b);if(w<.316||s()>(w-.19)*1.51)continue;let C=i.Y(y,b);if(C<-25||C>61)continue;let T=Math.max(Qp(C-i.Y(y+2,b)),Qp(C-i.Y(y,b+2)));if(T>3.32&&s()<.83)continue;let S=gd(y/135)*1024+gd(b/135);c.has(S)||c.set(S,new zt);let M=(6+14*s())*(.52+w*.79)*(_>100?.79:1);Vy(c.get(S),ne(y,C-1.42-T*.52,b),M,_<58?0:1,s,_<54?l:null),d++}for(let[p,v]of c){let y=Ze(e,v.geometry(),a,!1,!0);y.userData.forest=!0}return l.n&&Ze(e,l.geometry(),a,!0,!1).layers.set(1),r}var qy=`varying vec3 p;
 void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Wy=It+`
 varying vec3 p;
 uniform sampler2D grit;
 void main(){
  vec3 v=cameraPosition-p;
  float d=length(v);v/=d;
  vec2 time=lightClock*vec2(.02,.015);
  vec2 coord=p.xz*vec2(.073,.158);
  vec2 n0=texture2D(grit,coord*.24+time).gb-.5;
  vec2 n1=texture2D(grit,coord*.81-time.yx).gb-.5;
  vec3 N=normalize(vec3((n0.x+n1.x)*.18,1.,(n0.y+n1.y)*.17));
  vec3 ray=reflect(-v,N);
  vec3 sheen=skyLight(ray,3.);
  vec3 col=vec3(.008,.181,.207);
  if(region==1.)col=vec3(.082,.107,.099);
  if(region==2.)col=vec3(.027,.051,.14);
  col=mix(col,sheen,.22+.39*pow5(1.-SAT(dot(N,v))));
  col+=sunlight*pow(SAT(dot(ray,sun)),658.)*3.;
  if(region==3.){
    float a=texture2D(grit,p.xz*.034+time).r+texture2D(grit,p.xz*.011-time*.29).r;
    float fire=smoothstep(.86,1.31,a);
    col=mix(vec3(.22,.017,.004),vec3(3.9,.46,.017),fire);
    col+=vec3(3.,.85,.019)*smoothstep(1.4,1.71,a);
  }
  gl_FragColor=vec4(fogged(col,p),1.);
 }`;function tm(n,e,t,i){let s=new wn(4600,4600);s.rotateX(-xd*.5),s.translate(0,t.world===2?-15:t.world===3?-27:-28.2,-680),Ze(n,s,et(e,qy,Wy,{grit:ce(i.rock)}),!1,!0)}var{abs:jy,sin:nm,cos:im,min:j4,max:X4,sqrt:K4,floor:J4,ceil:$4,PI:Y4,exp:Z4}=Math,Xy=`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 attribute vec4 tag;
 void main(){
  props=tag;
  p=position;n=normal;tc=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,Ky=It+`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 vec3 accent(float k){
  if(k<.20)return vec3(.092,1.56,2.9);
  if(k<.37)return vec3(.073,.37,2.96);
  if(k<.51)return vec3(2.4,.09,.69);
  if(k<.67)return vec3(.94,.38,2.6);
  if(k<.90)return vec3(1.,1.45,1.96);
  return vec3(2.4,.83,.14);
 }
 // Cast through the window into an office in local room coordinates.
 // Group two or three panes per room so partitions, the back wall and
 // ceiling fixtures move independently from the front mullions.
 float interior(vec3 eye,vec3 normal,float handed,vec2 size,float width,
       vec2 grid,float roomKey,float variant,float softness){
   vec3 tangent=vec3(-normal.z,0.,normal.x)*handed;
   vec2 glass=fract(grid/vec2(width,1.));
   vec3 size3=vec3(size.x*width,size.y,3.8+3.1*variant);
   vec3 ray=vec3(-dot(eye,tangent),-eye.y,max(.035,dot(eye,normal)))/size3;
   vec2 exitTime=abs(step(vec2(0.),ray.xy)-glass)/max(abs(ray.xy),vec2(.00003));
   float atZ=1./ray.z;
   float t=min(atZ,min(exitTime.x,exitTime.y));
   vec3 uvw=clamp(vec3(glass,0.)+ray*t,0.,1.);
   float side=1.-smoothstep(.0,.21,min(uvw.x,1.-uvw.x));
   float ceiling=smoothstep(.95,1.,uvw.y);
   float fixtures=1.-smoothstep(.038,.063+softness,abs(fract(uvw.z*2.)-.53));
   fixtures*=smoothstep(.08,.14+softness,min(uvw.x,1.-uvw.x));
   float back=smoothstep(.89,.99,uvw.z);
   float wall=.39+.46*uvw.y+.11*uvw.z;
   wall-=side*.17+.21*(1.-smoothstep(.14,.37,uvw.y));
   float door=(1.-smoothstep(.095,.12+softness,abs(uvw.x-.28-.42*roomKey)))*(1.-smoothstep(.54,.65,uvw.y));
   wall*=1.-door*back*.56;
   float light=wall+.15*ceiling+ceiling*fixtures*(1.9+1.6*variant);
   float blinds=1.-smoothstep(.35,.38+softness,glass.y-.56*roomKey);
   return mix(light*(.47+.53*blinds),.18+.28*light,step(.83,variant));
 }
 void main(){
  vec3 norm=normalize(n),v=cameraPosition-p;
  float d=length(v);v/=d;
  float id=props.x,seed=props.y;
  vec3 glow=accent(props.z),lit;
  if(id<1.){
   vec3 tint=mix(vec3(.026,.045,.089),vec3(.11,.16,.22),seed);
   float style=floor(seed*5.);
   vec2 dims=vec2(1.82+seed*1.1,3.56+.57*seed);
   vec2 grid=tc/dims;
   vec2 cell=floor(grid)+vec2(71.,88.)*seed;
   vec2 q=fract(grid);
   vec2 fw=max(vec2(.01),fwidth(grid)*.55);
   vec2 frame=vec2(style==3.?.05:.024,style==1.?.076:style==4.?.188:.134);
   vec2 bars=smoothstep(frame-fw,frame+fw,.5-abs(q-.5));
   float pane=bars.x*bars.y;
   float on=rng(cell);
   float floors=rng(vec2(cell.y,seed));
   float offices=rng(floor(cell*vec2(.36,1.)));
   float nightShift=smoothstep(.22,.62,offices+floors*.17)*step(.18,on)*step(.17,floors);
   float ypix=.34+.66*smoothstep(.25,.97,q.y);
   float detail=(1.-smoothstep(82.,163.,d))*(1.-smoothstep(.054,.138,max(fw.x,fw.y)));
   if(detail>.002&&quality>.5&&isProbe<.5){
     float width=style==3.?2.:3.;
     vec2 room=floor(grid/vec2(width,1.))+seed*134.;
     float key=rng(room),variable=rng(room+12.);
     float inRoom=interior(v,norm,id<.1?1.:-1.,dims,width,grid,key,variable,max(fw.x,fw.y));
     ypix=mix(ypix,inRoom,detail*.93);
     float shades=.32+.68*smoothstep(.22,.62,offices+floors*.17);
     float blinds=1.-smoothstep(.29+.57*on,.38+.57*on,q.y);
     float litRoom=step(.16,key)*step(.15,floors)*shades;
     nightShift=mix(nightShift,litRoom*(.39+.61*blinds),detail*.91);
     on=mix(on,.39*key+.47*variable+.14*on,.74*detail);
   }
   vec3 lamp=mix(vec3(1.51,.83,.365),vec3(.344,.645,1.12),smoothstep(.17,.61,seed+on*.29));
   if(seed>.80)lamp=mix(lamp,glow,.48);
   float fres=pow5(1.-SAT(dot(v,norm)));
   vec3 reflection=skyLight(reflect(-v,norm),4.);
   lit=tint*(.31+.46*SAT(norm.y))*(.36+.84*pane);
   lit+=reflection*(.014+.14*fres)*pane;
   float ledge=(1.-smoothstep(.015,.056+fw.y,abs(q.y-frame.y)))*detail;
   lit+=tint*(ledge*.36+smoothstep(.36,.99,fres)*.42)*vec3(.69,.81,1.);
   lit+=lamp*pane*nightShift*on*ypix*(.16+.86*floors);
   float edge=min(tc.x,props.w-tc.x);
   if(style==2.||style==4.)lit+=glow*(1.-smoothstep(.073,.28,edge))*.73;
   if(style==3.)lit+=glow*.52*(1.-smoothstep(.06,.27,abs(mod(tc.y,19.)-18.7)));
   if(style==1.&&on<.24)lit*=.67;
   lit+=glow*.021*(.37+.63*cos(tc.y*.059));
  }else if(id<2.)lit=glow*(.71+.1*sin(lightClock+seed));
  else if(id<3.)lit=vec3(.059,.087,.133)*(.46+.25*dot(norm,sun));
  else if(id<4.)lit=vec3(3.2,.048,.015)*smoothstep(.23,.71,sin(lightClock*3.1+seed*6.28));
  else lit=vec3(.21,.41,.83);
  lit*=.48+.52*smoothstep(-13.,7.,p.y);
  gl_FragColor=vec4(fogged(lit,p),1.);
 }`,Jy=ne(1,0,0),$y=ne(0,0,-1),Ct=Be;function Yy(n,e,t,i,s,r,a){let o=ne(im(r),0,nm(r)),c=ne(nm(r),0,-im(r)),l=a(),d=a();function h(m,x,g,p,v){let y=Q(m,Ct,p),b=Q(y,Ct,.27);for(let[_,w,C,T,S]of[[0,g/2,o,c,x],[0,-g/2,o,c.clone().negate(),x],[x/2,0,c,o,g],[-x/2,0,c,o.clone().negate(),g]]){let M=Q(m,o,_,c,w,C,-S/2),k=Q(M,C,S),B=Q(M,Ct,p),I=Q(k,Ct,p),O=T.clone().cross(Ct).dot(C)<0;n.quad(M,k,I,B,O?.25:0,T,v,d,S,S,p),l>.26&&n.quad(B,I,Q(I,Ct,.46),Q(B,Ct,.46),1,T,l,d)}return n.box(b,o,Ct,c,x,.52,g,2),y}let u=h(e,t,i,s,l),f=u;if((s>102||a()>.79)&&(f=h(Q(u,Ct,.56),t*.73,i*.69,s*.112,(l+.03)%1),s>90)){let m=Q(f,Ct,s*.147+2.7);n.tube(f,m,.33,2,6,.12),n.tube(m,Q(m,Ct,.85),.41,3,6,.27,l)}if(l<.34){let m=Q(u,o,.17*t,Ct,2);n.box(m,o,Ct,c,t*.33,3.9,i*.44,2)}}function sm(n,e,t){let i=gn(707+n.index),s=md(n,9,293),{nx:r,nz:a,x0:o,z0:c,step:l}=s,d=new zt,h=new zt,u=0;for(let m=o*l+22;m<(o+r)*l-12;m+=46)for(let x=c*l+18;x<(c+a)*l-13;x+=46){let g=m+i()*8,p=x+i()*8,v=s.dist(g,p);if(v<48||i()<.17||cn(g*.006+5.61,p*.007+9.47)<.27)continue;let y=40+cn(g*.014,p*.011)*164*i()**1.43;g<0&&jy(p)<164&&(y*=.44),v<79&&(y*=.61),v>176&&(y+=59);let b=ne(g,-22,p);Yy(d,b,19+i()*16,18+i()*17,y,i()>.74?.176:0,i),d.box(Q(b,Ct,5.25),Jy,Ct,$y,41,12.34,41,2),u++}for(let m of[-36,140,n.total-117,n.total+34]){let x=m===140?1:-1,{p:g,f:p,right:v}=Vt(n,m),y=Q(g,v,x*46);if(s.dist(y.x,y.z)<33)continue;y.y=-18;let b=m===140?123:87,_=Q(y,Ct,b);h.tube(y,_,3.46,2,14,2.56);for(let[w,C]of[[.62,10.48],[.75,8.94],[.89,6.12]]){let T=Q(y,Ct,w*b);h.tube(T,Q(T,Ct,4),C*.69,2,18,C),h.tube(Q(T,Ct,4),Q(T,Ct,4.76),C,1,18,C*.99),h.tube(Q(T,Ct,4.84),Q(T,Ct,7),C*.95,4,18,C*.83)}h.tube(_,Q(_,Ct,31),1.6,2,7,.16),h.tube(Q(_,Ct,30),Q(_,Ct,31.9),.61,3,7,.5)}let f=et(t,Xy,Ky);return Ze(e,d.geometry(),f,!1,!0),Ze(e,h.geometry(),f,!0,!0),s}var Zy=`
 attribute vec4 tag;
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 void main(){
  p=position;n=normal;tc=uv;props=tag;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,Qy=It+`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 uniform sampler2D gravel;
 uniform float lengthM,gridLayout;
 uniform vec4 carsOnRoad[6],axles[6];
 uniform mat4 mirrorVP;
 uniform sampler2D mirrorMap;
 uniform float mirrorOn;
 float band(float a,float x,float aa){return 1.-smoothstep(a-aa,a+aa,abs(x));}
 void main(){
  float x=tc.x,s=tc.y,ax=abs(x);
  vec3 norm=normalize(n),v=cameraPosition-p;
  float d=length(v);v/=d;
  float aa=clamp(.65*fwidth(x)+.006,.008,.075);
  float aaS=clamp(.72*fwidth(s)+.006,.007,.32);
  float close=1.-smoothstep(70.,170.,d);
  vec2 tex=p.xz*mat2(.215,-.048,.048,.215);
  vec3 a=texture2D(gravel,tex).rgb;
  float b=texture2D(gravel,tex*.32).r;
  float grains=(a.r-.5)*2.21+(b-.5)*1.12;
  float patchy=valueNoise(p.xz*.19)*.62+valueNoise(p.xz*.74)*.27+.11*a.r;
  float shoulder=smoothstep(9.85,11.27,ax);
  float curb=step(.5,props.x);
  float water=wet*mix(.36,1.,smoothstep(.31,.59,patchy))*(1.-curb*.52);
  vec3 bump=vec3(a.g-.5,0.,a.b-.5)*(.24-.19*water);
  norm=normalize(norm+bump*close);
  vec3 halfV=normalize(v+sun);
  float gloss=SAT(dot(norm,halfV));
  float sh=shadow(p,norm);
  vec3 light=diffuseLight(norm,sh)+headlights(p);
  float dust=clamp(.83+grains+.24*patchy,.35,1.56);
  vec3 alb=mix(vec3(.071,.077,.081),vec3(.113,.11,.099),shoulder)*dust*dust;
  if(region==1.)alb*=vec3(1.09,.96,.85);
  if(region==3.)alb*=vec3(.82,.78,.85);
  float lane=abs(fract((x+1.655)/3.31)*3.31-1.655);
  float rubber=1.-smoothstep(.0,.72,abs(lane-.86));
  float streaks=texture2D(gravel,vec2(x*.94,s*.044)).r;
  streaks+=(valueNoise(vec2(x*19.,s*.5))-.5)*.18;
  rubber*=clamp(.3+(streaks-.4)*2.+.39*valueNoise(vec2(x*.6,s*.037)),.05,1.);
  float blackLine=abs(x-props.y-1.24*sin(s*.041));
  rubber+=.74*(1.-smoothstep(.1,.37,abs(blackLine-.84)))*smoothstep(.58,.8,valueNoise(vec2(s*.021,17.)));
  alb*=1.-.39*rubber;
  // Continuous boundary lines, distance ticks, grid boxes and the timing mat.
  float white=band(.117,ax-10.53,aa);
  white=max(white,band(.037,ax-9.97,aa)*band(.68,mod(s+1.,4.)-2.,aaS));
  float marks=band(.052,ax-3.65,aa)*band(1.5,mod(s+3.,12.)-6.,aaS);
  white+=marks*.41*(1.-smoothstep(.2,1.7,abs(props.y)));
  vec3 ink=vec3(.77,.77,.715);
  float startLine=22.+20.*gridLayout;
  if(s<startLine+1.&&s>-3.){
   float pitch=mix(10.,15.6,gridLayout);
   vec2 grid=vec2(abs(x)-mix(3.65,4.5,gridLayout),mod(s+pitch*.5-step(0.,x)*7.8*gridLayout,pitch)-pitch*.5);
   float lines=max(band(.061,abs(grid.x)-1.51,aa)*band(1.25,grid.y-1.23,aaS),
     band(.097,grid.y-2.45,aaS)*band(1.57,grid.x,aa));
   white=max(white,lines);
  }
  float ds=min(abs(s-startLine),abs(s-lengthM));
  if(ds<2.1&&ax<10.51){
   float mask=band(1.09,ds,aaS);
   float square=step(0.,sin(x*4.32)*sin(s*4.32));
   ink=mix(ink,mix(vec3(.013),vec3(.81),square),mask);
   white=max(white,mask+band(.076,ds-1.35,aaS));
  }
  float chip=smoothstep(.15,.43,a.r);
  alb=mix(alb,ink*(.77+.21*dust),SAT(white)*(.52+.38*chip));
  // Turbo pad. Gold chevrons point down the lane. The charge is awarded at s=0 in local space.
  vec3 emission=vec3(0.);
  if(props.z>0.){
   float along=s-props.z, across=abs(x-props.w);
   float tilePower=band(6.6,along+3.45,aaS)*band(3.65,across,aa);
   if(tilePower>.001){
    float arrows=mod(along+across*.54+.24,3.06);
    float lit=band(.69,arrows-1.5,aaS)*band(2.84,across,aa)+band(.09,across-3.41,aa);
    lit=SAT(lit)*band(6.18,along+3.45,aaS);
    float detail=.82+.18*smoothstep(-.5,.1,sin(along*29.))*close;
    alb=mix(alb,mix(vec3(.039,.042,.044),vec3(1.,.50,.027),lit)*detail*(.90+.10*dust),tilePower);
    emission+=vec3(1.,.37,.016)*lit*(.73+.37*cos(along*1.6-lightClock*8.)+.7*night)*tilePower;
   }
  }
  if(props.x<-.01){
   float edge=band(.35,ax-9.,aa)+band(.35,ax-8.06,aa);
   float pulse=band(.68,mod(s+ax*.35,4.)-2.,aaS);
   float launch=SAT(-props.x*3.)*SAT(edge+pulse*.41)*chip;
   alb=mix(alb,vec3(.033,.32,.49),launch);
   emission+=vec3(.012,.68,1.32)*launch;
  }
  if(curb>.5){
   float stripes=smoothstep(-aaS,aaS,sin(s*1.29));
   vec3 tint=region==2.?vec3(.016,.117,.42):vec3(.64,.025,.014);
   alb=mix(tint,vec3(.72,.72,.69),stripes)*(.47+.5*dust);
   alb*=.6+.4*smoothstep(.008,.04,abs(sin(s*2.58)));
   alb*=.69+.31*SAT(norm.y);
   if(region==2.)emission+=tint*2.*(1.-stripes);
  }
  float ao=1.-.49*smoothstep(10.49,12.12,ax);
  ao*=1.-.21*band(.13,ax-10.89,aa);
  alb*=1.-water*.55;
  float fres=pow5(1.-SAT(dot(norm,v)));
  vec3 specEnv=skyLight(reflect(-v,norm),mix(6.,3.2,water));
  float glossiness=.013+water*.086+fres*(.077+.32*water);
  vec3 specular=specEnv*glossiness*(.22+.78*sh);
  if(mirrorOn>.0&&isProbe<.5){
   vec4 m=mirrorVP*vec4(p,1.);
   vec2 uv=.5+.5*m.xy/m.w;
   // In a puddle, hills in the surface normals stretch the image more
   // along the line of sight than across it. Keep wet patches sharper
   // than the rough tarmac between them.
   float clear=smoothstep(.22,.91,water);
   vec2 slope=vec2(dot(bump.xz,v.zx*vec2(-1.,1.)),dot(bump.xz,v.xz));
   vec2 warp=slope*mix(vec2(.068,.206),vec2(.037,.118),clear);
   uv+=warp+vec2(.0016)*(patchy-.5);
   vec2 margin=min(uv,1.-uv);
   float amount=smoothstep(.002,.124,min(margin.x,margin.y))*mirrorOn*(1.-smoothstep(14.,42.,d));
   vec3 mirror=texture2D(mirrorMap,uv).rgb;
   if(region==2.&&amount>.001){
     // Filter specular highlights over an elongated footprint, in HDR.
     float span=mix(.0058,.00178,clear)*(.86+.31*SAT(d*.047));
     vec2 e=vec2(.062,1.)*span;
     vec3 nearTap=texture2D(mirrorMap,uv+e).rgb+texture2D(mirrorMap,uv-e).rgb;
     if(quality>1.5){
       vec2 farOff=vec2(-.136,2.38)*span;
       vec3 farTap=texture2D(mirrorMap,uv+farOff).rgb+texture2D(mirrorMap,uv-farOff).rgb;
       mirror=mirror*.32+nearTap*.23+farTap*.11;
     }else mirror=mirror*.46+nearTap*.27;
   }
   specular=mix(specular,mirror*glossiness,amount);
  }
  specular+=sunlight*sh*(pow(gloss,108.)*.134+pow(gloss,510.+water*700.)*(.44+water*2.7))*(.34+.87*dust);
  vec3 c=(alb*light+specular)*ao+emission;
  if(region==2.){
    // Twin lamp pools follow each car, even when it is passing or braking.
    // Projection in longitudinal road coordinates respects the camber.
    if(d<95.&&quality>.5){
     for(int j=0;j<6;j++){
      vec4 lamp=carsOnRoad[j];
      float advance=s-lamp.x;
      if(lamp.w<.5||advance< -10.||advance>28.)continue;
      float lane=abs(x-lamp.y-advance*lamp.z*.85)-.735;
      float behind=-advance-2.12;
      float fade=1.-smoothstep(54.,95.,d);
      float stop=exp(-abs(behind)*.71-sq(lane/(.39+.047*abs(behind))));
      c+=vec3(.57,.011,.002)*(lamp.w-.75)*stop*(.38+water*.72)*dust*fade;
      float beam=smoothstep(1.94,3.8,advance)*(1.-smoothstep(6.,28.,advance));
      beam*=exp(-sq(lane/(.64+.132*abs(advance))));
      c+=vec3(.68,.82,1.)*beam*alb*(j==0?.79:1.72)*fade;
     }
    }
    float run=mod(s+16.,32.)-16.;
    float glow=1./(1.+.037*sq(run)+.12*sq(11.-ax));
    c+=vec3(.36,.52,.79)*glow*alb*4.;
    c+=mix(vec3(.04,.44,1.),vec3(.82,.066,.36),step(0.,x))*water*(.027+.48*sq(glow))*smoothstep(2.,11.,ax)*dust;
  }
  // Evaluate the underbody in the surface's coordinates. The shadow
  // follows the steering yaw, cambers and ramps, even on a bright boost pad.
  if(quality>.5&&d<84.){
    float occlusion=0.;
    for(int j=0;j<6;j++){
      vec4 pose=carsOnRoad[j];
      vec2 rel=tc-pose.yx;
      if(pose.w<.5||abs(rel.y)>3.74||abs(rel.x)>3.4)continue;
      float a=sin(pose.z),b=cos(pose.z);
      vec2 local=mat2(b,a,-a,b)*rel;
      vec4 wheels=axles[j];
      vec2 hub=local.y>0.?wheels.xy:wheels.zw;
      vec2 tyre=vec2(abs(local.x)-hub.x,local.y-hub.y);
      vec2 pad=max(abs(tyre)-vec2(.108,.065),0.)*vec2(8.9,6.65);
      vec2 hull=max(abs(local)-vec2(.634,.56+(wheels.y-wheels.w)*.46),0.)*vec2(2.94,1.98);
      float body=.886*exp(-dot(hull,hull));
      float contact=.96*exp(-dot(pad,pad));
      float penumbra=.62*exp(-dot(tyre,tyre)*7.8);
      float shade=1.-(1.-body)*(1.-contact)*(1.-penumbra);
      occlusion=max(occlusion,shade);
    }
    c*=1.-occlusion*(1.-smoothstep(54.,84.,d));
  }
  gl_FragColor=vec4(fogged(c,p),1.);
 }`;function vd(n){let e=[],t=-93;for(let i of n.jumps)e.push([t,i.pos]),t=i.end;return e.push([t,al(n)]),e}function e2(n,e){n.idx.push(e-2,e-1,e,e,e-1,e+1)}function rm(n,e,t,i,s){let r=et(e,Zy,Qy,{gravel:ce(i.asphalt),lengthM:ce(t.total),gridLayout:ce(t.hyper?1:0),...s},{side:Kt}),a=new zt,o=new zt;for(let[d,h]of vd(t))for(let u=d;u<=h;u++){let{p:f,f:m,u:x,right:g}=Vt(t,u),p=t.pads.find(_=>_.pos-u<21&&_.pos-u>-15),v=Oe(Ne(t.curve,u)*295,-5,5),y=[-Xi(t,u),v,p?.pos||0,p?.x||0],b=a.n;for(let _ of[-1,1]){let w=_*12.01;a.vertex(xn(t,u,w),x,w,u,...y);let C=[[10.91,.001],[11.03,.095],[11.73,.113],[11.96,.002]];for(let T=0;T<C.length;T++){let[S,M]=C[T],k=o.n,B=x.clone().addScaledVector(g,_*[-.76,-.28,.05,.57][T]).normalize();o.vertex(xn(t,u,_*S,M),B,_*S,u,1,0,0,0),T&&u!==d&&o.idx.push(k-9,k-8,k-1,k-1,k-8,k)}}u!==d&&e2(a,b)}let c=Ze(n,a.geometry(),r,!1,!0),l=Ze(n,o.geometry(),r,!1,!1);return r}var{sin:mE,cos:gE,PI:xE,max:vE,min:bE,abs:Vr,round:yE}=Math,cl=1,Oa=2;var am=5,yd=6;var _d=8;var ll=10;var t2=`
 attribute vec4 tag;
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 void main(){
  p=position;n=normal;tc=uv;props=tag;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,n2=It+`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 uniform sampler2D signs;
 uniform sampler2D pattern;
 uniform float startLight;
 void main(){
  vec3 norm=normalize(n),v=cameraPosition-p;
  float d=length(v);v/=d;
  float i=floor(props.x+.5),ao=props.y;
  vec3 albedo=vec3(.038,.044,.058),emission=vec3(0.);
  float metal=.0,sh=1.;
  vec3 t=texture2D(pattern,vec2(p.x+p.z,p.y)*.27).rgb;
  if(i==2.){albedo=vec3(.315,.359,.42);metal=.79;}
  if(i==3.){albedo=vec3(.69,.713,.71);metal=.12;}
  if(i==4.){albedo=vec3(.96,.41,.026);metal=.15;}
  if(i==5.){emission=vec3(2.94,1.05,.057);}
  if(i==6.){emission=vec3(.043,1.09,2.4);}
  if(i==7.){albedo=vec3(.69,.031,.011);metal=.12;}
  if(i==8.){emission=vec3(2.25,2.67,3.)*(1.+night*1.6);}
  if(i==9.){albedo=vec3(.41,.389,.348)*(.69+t.r*.62);ao*=.73+.27*smoothstep(.018,.083,abs(sin(p.y*1.8)));}
  if(i==10.){albedo=vec3(.013,.015,.022);metal=.55;}
  if(i==11.){albedo=vec3(.033,.073,.119);metal=.96;}
  if(i==12.){albedo=vec3(.58,.61,.64);metal=.29;}
  if(i==13.){emission=vec3(2.62,.043,.51);}
  if(i==32.){if(startLight>3.5)emission=vec3(.09,3.4,.43);else if(startLight>props.z*.57)emission=vec3(3.3,.018,.009);}
  if(i>=16.&&i<32.){
   vec3 col=texture2D(signs,vec2(tc.x,(i-16.+clamp(tc.y,.018,.982))*.0625)).rgb;
   albedo=col*col;
   emission+=albedo*(i==22.||i==23.?.46+night:.103+night*.53);
  }
  if(isProbe<.5&&d<140.)sh=shadow(p,norm);
  vec3 lit=albedo*(diffuseLight(norm,sh)+headlights(p));
  if(metal>.0){
   float fres=pow5(1.-SAT(dot(norm,v)));
   float shine=pow(SAT(dot(norm,normalize(sun+v))),86.);
   lit=lit*(1.-metal*.4)+metal*(.063+.45*fres)*skyLight(reflect(-v,norm),4.);
   lit+=sunlight*sh*shine*(.19+metal);
  }
  if(i==5.||i==6.||i==8.||i==13.)emission*=.91+.09*props.z;
  if(i<16.)lit*=mix(.9,1.1,t.r);
  gl_FragColor=vec4(fogged(lit*ao+emission,p),1.);
 }`;function i2(n){let e=document.createElement("canvas"),t=e.width=1536,i=128;e.height=i*16;let s=e.getContext("2d"),r="#ffbc25",a="#f5fbff",o="#0a111d",c="#51ecff";function l(f,m,x,g,p=a,v="center",y="italic 1000"){s.font=y+" "+g+"px Arial,Helvetica,sans-serif",s.textAlign=v,s.textBaseline="middle",s.fillStyle=p,s.fillText(f,m,x)}function d(f,...m){s.fillStyle=f,s.beginPath();for(let x=0;x<m.length;x+=2)s.lineTo(m[x],m[x+1]);s.fill()}function h(f,m){s.save(),s.translate(f,m);for(let x=0;x<3;x++){let g=x*33-312;d([r,r,a][x],g,-34,g+25,-34,g-8,34,g-33,34)}l("CHRONO",-220,4,91,a,"left"),l("RUSH",181,4,91,r,"left"),s.restore()}for(let f=0;f<16;f++){if(s.save(),s.translate(0,f*i),s.beginPath(),s.rect(0,0,t,i),s.clip(),s.fillStyle=o,s.fillRect(0,0,t,i),f<4){let m=f===1?a:f===2?c:r;for(let x=0;x<13;x++){let g=x*40-42;for(let p of[-1,1])s.save(),p===-1&&(s.translate(t,0),s.scale(-1,1)),s.globalAlpha=Oe(1.13-x*.08,.05,1),d(m,g,0,g+23,0,g+81,i,g+58,i),s.restore()}if(f===3?h(t*.5,i*.5):l(f===0?n?"START":"DÉPART":f===1?n?"FINISH":"ARRIVÉE":"SECTOR",t/2,i/2+6,115,m),f===1)for(let x=0;x<8;x++)for(let g=0;g<4;g++)(g+x)%2===0&&(s.fillStyle=a,s.fillRect(326+x*19,28+g*18,19,18),s.fillRect(t-480+x*19,28+g*18,19,18))}else if(f===4){s.fillStyle=r,s.fillRect(0,0,t,i);for(let m=-1;m<12;m++){let x=m*150;d(o,x,0,x+71,0,x+7,i,x-64,i)}}else if(f===5)for(let m=0;m<2;m++)s.save(),s.translate(335+790*m,i*.5),s.scale(.88,.9),h(0,0),s.restore();else if(f===6||f===7){f===6&&(s.translate(t,0),s.scale(-1,1));for(let m=0;m<9;m++){let x=m*167+38;d(r,x,9,x+64,9,x+124,64,x+64,119,x,119,x+61,64)}}else if(f<=10)for(let m=0;m<12;m++)l(["150","100","50"][f-8],64+m*128,68,61,a,"center","900");else if(f===11)l("P  R  A  N  A  R  T  A      /      M  O  T  O  R  S  P  O  R  T",t*.5,66,59,a,"center","800");else if(f===12||f===13){s.fillStyle=f===12?r:c,s.fillRect(0,0,t,i);for(let m=0;m<3;m++)l(f===12?"BOOST":"LIFT",252+m*518,69,109,o)}else if(f===14)for(let m=0;m<3;m++)l("A L T A I R",253+m*514,68,83,a,"center","700");else{s.fillStyle=a,s.fillRect(0,0,t,i);for(let m=0;m<3;m++)l("V E S P E R",253+m*514,66,76,o,"center","800")}s.restore()}let u=new Vi(e);return u.flipY=!1,u.anisotropy=4,u}function wd(n,e,t,i,s,r,a,o=0,c=1){let l=n.n,d=r*.5,h=s*.5,u=ne().crossVectors(t,i).normalize();n.vertex(Q(e,t,-h,i,d),u,o,0,a),n.vertex(Q(e,t,h,i,d),u,c,0,a),n.vertex(Q(e,t,h,i,-d),u,c,1,a),n.vertex(Q(e,t,-h,i,-d),u,o,1,a),n.idx.push(l,l+1,l+3,l+3,l+1,l+2)}function s2(n,e,t,i,s){for(let r of[-1,1]){let a=[[4,-1.69,9,.48],[11.41,-1.12,9,.62],[12.32,-.71,10,.63],[12.32,.19,9,.98],[11.96,.19,9,.89],[11.96,0,9,.55]];n.world===2?a.push([11.97,.23,10,.66],[12.18,.82,10,.92],[12.17,.98,r>0?13:6,1],[12.16,1.036,2,1],[12.4,1.036,0,1]):a.push([12.1,.22,0,1],[12.1,.34,2,.63],[12.006,.47,2,.83],[12.087,.58,2,.98],[12.006,.71,2,.76],[12.087,.82,2,.96],[12.184,.82,0,1]);let o=a.length-1,c=2*a.slice(0,-1).filter(d=>d[2]).length,l=Math.ceil((s-i)/2.25);for(let d=0;d<=l;d++){let h=i+(s-i)*d/l,{f:u}=Vt(n,h);for(let f=0;f<o;f++){let[m,x,g,p]=a[f],[v,y,,b]=a[f+1];if(!g)continue;let _=xn(n,h,r*m,x),w=xn(n,h,r*v,y),C=ne().subVectors(w,_).cross(u).normalize().multiplyScalar(r);f<3&&C.negate();let T=e.n;e.vertex(_,C,m,h,g,p),e.vertex(w,C,v,h,g,b),d&&e.idx.push(T-c,T-c+1,T,T,T-c+1,T+1)}}for(let d=Math.ceil(i/4)*4;d<=s;d+=4){let{p:h,f:u,right:f,u:m}=Vt(n,d,r*12.193);n.world!==2&&t.box(Q(h,m,.49),f,m,u,.135,.78,.13,Oa,.74),d%12===0&&(t.box(Q(h,f,-r*.08,m,.92),f,m,u,.085,.204,.124,ll),t.box(Q(h,f,-r*.08,m,.942,u,-.068),f,m,u,.072,.077,.022,r<0?8:5))}}for(let r of[i,s]){let{p:a,f:o,u:c,right:l}=Vt(n,r);if(e.box(Q(a,c,-.74),l,Be,o,23.99,1.44,.32,9),!(r<0||r>n.total)){for(let d of[-1,1]){let h=xn(n,r,d*11.54);e.box(Q(h,Be,1.68),l,Be,o,.21,3.54,.35,1),e.box(Q(h,Be,1.71,o,-.2),l,Be,o,.17,3.1,.044,yd)}e.box(Q(a,Be,-.34,o,r===i?-.18:.18),l,Be,o,23.99,.23,.09,yd)}}for(let r=Math.ceil(i/37)*37;r<s-3;r+=37){if(n.index===7&&r>=1030&&r<=1130)continue;let{f:a,right:o,p:c}=Vt(n,r);e.box(Q(c,Be,-1.68),o,Be,a,21.5,1.7,3.82,9);for(let l of[-1,1]){let d=Q(c,o,l*7.12);e.tube(Q(d,Be,-82),Q(d,Be,-2.36),1.48,9,8,1.9,.86,!1)}}}function r2(n,e,t,i){let s=i===n.checks.length-1,r=i&&!s,{f:a,p:o,right:c,u:l}=Vt(n,t),d=r?6.96:8.64,h=r?yd:s?_d:am,u=Q(o,l,d);for(let f of[-1,1]){let m=xn(n,t,f*12.69),x=Q(m,l,-1.62),g=Q(m,l,d+.87);e.box(Q(m,l,d*.42),c,l,a,1.22,d+2.32,1.96,ll),e.beam(Q(m,l,.31,a,-1.75),Q(g,a,-.44),.45,.49,cl),e.beam(Q(m,l,.31,a,1.75),Q(g,a,.44),.45,.49,cl),e.box(Q(m,l,d*.45,a,-1.04),c,l,a,.34,d-.14,.052,h),e.box(Q(m,l,d*.45,c,-f*.65),c,l,a,.135,d-.28,.81,h),e.beam(Q(m,l,d-3.68),Q(u,c,f*9.07),.51,.7,ll),e.beam(Q(m,l,d-3.8,a,-.316),Q(u,c,f*8.95,a,-.316),.065,.105,h),r||(e.box(Q(m,l,d+1.4),c,l,a,.69,.195,2.1,Oa),e.box(Q(m,l,d+1.49,a,-1.03),c,l,a,1.95,.36,.19,_d))}if(e.box(u,c,l,a,27.16,r?1.86:2.61,1.56,ll),e.box(Q(u,l,r?-.99:-1.35),c,l,a,25.39,.076,1.65,h),r||e.box(Q(u,l,1.35),c,l,a,27.12,.112,1.73,h),wd(e,Q(u,a,-.8),c,l,r?18.39:25.04,r?1.64:2.32,r?18:s?17:16),wd(e,Q(u,a,.81),c.clone().negate(),l,r?18.39:25.04,r?1.64:2.32,19),i===0){e.box(Q(u,l,-1.99),c,l,a,5.25,.99,.67,cl);for(let f=-2;f<=2;f++){let m=Q(u,c,f*1.03,l,-1.99,a,-.4);e.tube(Q(m,a,-.17),m,.354,1,16,.39),e.tube(Q(m,a,-.19),Q(m,a,-.173),.275,32,14,.275,1,!0,f+2)}}}function za(n,e,t,i,s=21,r=14,a=1.3,o=1.58){let{p:c,f:l,right:d,u:h}=Vt(n,t,i*12.83),u=Q(c,h,o),f=l.clone().multiplyScalar(-i);e.box(u,l,h,d,r+.23,a+.19,.16,cl);let m=Q(u,d,-i*.098);wd(e,m,f,h,r,a,s,0,s>=24&&s<=26?.08333:1),(s===22||s===23)&&e.box(Q(u,h,-a*.5-.09,d,-i*.05),l,h,d,r,.064,.13,am);for(let x of[-.35,.35])e.box(Q(c,l,r*x,h,(o-.4)*.5),d,h,l,.15,o+.9,.19,Oa)}function a2(n,e,t,i){let{p:s,f:r,u:a,right:o}=Vt(n,t,i*12.87),c=Q(s,a,-.92),l=Q(s,Be,9.34,o,-i*.85),d=Q(l,o,-i*3.58,Be,.49);e.tube(c,l,.154,Oa,7,.069),e.tube(l,d,.082,Oa,6,.053),e.box(d,o,a,r,1.88,.161,.66,1),e.box(Q(d,a,-.103),o,a,r,1.65,.074,.57,_d),n.world===2&&(e.box(Q(l,o,-i*1.25,a,.059),o,a,r,2.77,.093,.23,i>0?13:6),e.beam(Q(s,Be,2.62,o,-i*.39),Q(s,Be,7.44,o,-i*.81),.14,.11,i>0?13:6))}function bd(n,e,t,i){let{p:s,f:r,right:a}=Vt(n,t),o=n.world,c=o===2,l=c?2:o===1?7:o===3?10:3,d=c?13:o===3?5:6;for(let h of[-1,1]){let u=Q(s,a,h*15.3),f=Q(u,Be,i,a,-h*9.56),m=Q(u,Be,-6);e.beam(m,f,2.66,3.8,l),e.tube(Q(u,Be,-80),m,3.1,9,10,3.6),e.beam(Q(u,Be,-3.69),Q(s,Be,-3.69),2.64,6.11,9),e.beam(Q(m,r,-1.96),Q(f,r,-1.96),.38,.29,c?d:1),e.beam(Q(m,r,1.96),Q(f,r,1.96),.26,.2,d),e.box(Q(f,Be,.34),a,Be,r,2.88,.73,3.83,l),e.box(Q(f,Be,.86),a,Be,r,.56,.47,.77,5);for(let x of[-1,1])for(let g=0;g<12;g++){let p=t+x*(24+g*6.28);if(p>n.total+76||p<-86||n.jumps.some(w=>p>w.pos-5&&p<w.end+5))continue;let v=m.clone().lerp(f,.515+.042*g).addScaledVector(r,x*1.5),y=xn(n,p,h*13.26,.37),b=Q(y,Be,-.7);if(v.clone().sub(y).length()>102)continue;let _=c?v.clone().lerp(y,.82):y;e.tube(v,_,.098,l===7?3:12,6,c?.079:.068,1,!1),e.tube(b,Q(y,Be,.29),.263,l,6,.18),e.box(Q(y,Be,-.91,a,-h*.49),a,Be,r,2.5,1.1,.83,9),c&&e.tube(_,y,.079,h>0?13:6,6,.074,1,!1)}}e.box(Q(s,Be,i*.72),a,Be,r,16.59,1.24,2.71,l),e.box(Q(s,Be,i*.72-.63),a,Be,r,16.52,.149,2.84,d)}function om(n,e,t,i,s){let r=i2(s),a=et(e,t2,n2,{signs:ce(r),pattern:ce(i.asphalt)}),o=new zt,c=new zt,l=new zt,d=new zt,h=vd(t);for(let[u,f]of h){s2(t,o,c,u,f);for(let m=Math.ceil(u/32)*32;m<f;m+=32)if(!t.checks.some(x=>Vr(x-m)<5)&&(t.world===2||m<61||m>t.total-66||m%128===0&&t.world!==3))for(let x of[-1,1])(t.world===2||m<69||x===(m%64?-1:1))&&a2(t,c,m,x)}t.checks.forEach((u,f)=>r2(t,l,u===0?t.hyper?42:22:u,f));for(let u of[-26,-7,11,33,t.total-16,t.total+16])for(let f of[-1,1])za(t,d,u,f,u===-7||u===33?19:u===11?20:21,15.34,1.44,1.57);for(let u of t.bends){for(let f=u.s+14;f<u.end-7;f+=u.tight?30:42)t.checks.some(m=>Vr(m-f)<13)||za(t,c,f,-u.sign,u.sign>0?23:22,12.6,1.68,1.97);for(let f of[50,100]){let m=u.s-f+12;m<44||t.jumps.some(x=>m>=x.pos-15&&m<=x.end+3)||t.checks.some(x=>Vr(x-m)<6)||Vr(Ne(t.curve,m))>.002||za(t,c,m,u.sign,f===50?26:25,1.47,1.31,1.71)}}for(let u of t.jumps)for(let f of[-1,1])za(t,c,u.pos-17,f,29,12,1.26,1.57);for(let u of t.pads){let f=u.pos-7;f<41||Vr(Ne(t.curve,f))>.003||t.checks.some(m=>Vr(m-f)<13)||za(t,d,f,u.x<0?-1:1,28,10.67,1.19,1.57)}!t.world||t.world===2?(bd(t,l,[87,74,78][t.level],t.world===2?71:52),bd(t,l,t.total-58,44)):t.world===3&&bd(t,l,t.total-58,62);for(let[u,f]of[[o,!0],[c,!1],[l,!0]])Ze(n,u.geometry(),a,!0,f);return n.userData.boards=Ze(n,d.geometry(),a,!0,!1),r}function cm(n,e,t,i=0){let s=new Us,r=Dp(e,n,t["sky"+n.world]);s.userData.track=n,Fp(s,e);let a={mirrorMap:ce(null),mirrorVP:ce(new pt),mirrorOn:ce(0)};s.userData.mirror=a;let o=rm(s,e,n,t,a),c=om(s,e,n,t,i),l=n.world===2?sm(n,s,e):Zp(s,e,n,t);s.traverse(h=>{h.isMesh&&h.material!==o&&h.layers.isEnabled(0)&&h.layers.enable(3)}),tm(s,e,n,t);let d=n.world===0?em(n,s,e,l):null;return e.haveEnv.value=0,{scene:s,t:n,mirror:a,env:r,terrain:l,dispose(){d?.dispose(),c.dispose(),Np(s)}}}function Md(n,e,t,i=null){let{s,x:r,air:a=0,v:o=0,dx:c=0,turn:l=0,spin:d=0,vy:h=0,lean:u=0,dive:f=0,stroke:m=0,braking:x=!1,pov:g=!1}=t,p=Hp(e,n,s,r,a,a?Math.atan2(h,Math.max(28,o))*.65:0);n.root.rotation.y=-Math.atan2(c,Math.max(15,o))*.71-l*.064,n.tune({wheelAngle:l*.32,spin:d,lean:u,dive:f,stroke:m,brake:Number(x),air:a,pov:g,rpm:t.rpm,boost:t.boost});let{p:v,f:y,u:b,right:_}=p;return i&&(i.station.value=s,i.across.value=r,i.focusP.value.copy(v),i.focusR.value.copy(_),i.focusF.value.copy(y),i.focusH.value=a,i.speed.value=o,i.braking.value=Number(x)),p}function hl(n,e,t,i,s,r=.635,a=0){let{p:o,f:c,right:l,u:d}=e;n.position.copy(o).addScaledVector(l,Math.sin(t)*s).addScaledVector(c,-Math.cos(t)*s).addScaledVector(d,i);let h=Q(o,d,r);a&&h.addScaledVector(l,Math.cos(t)*a).addScaledVector(c,Math.sin(t)*a),n.up.copy(Be),n.lookAt(h),n.updateMatrixWorld()}var{abs:js,sin:$i,cos:dl,min:Xs,max:Ci,PI:Sd,exp:lm,atan2:o2}=Math;function Ga(n,e){js(n.fov-e)>.007&&(n.fov=e,n.updateProjectionMatrix())}function hm(){return{yaw:0,velocity:0,turn:0,tilt:0,uphill:0,height:0,speed:0,bump:0,zoom:0,prev:-3e4,orbit:.63,sky:1.04,reach:6.16,bearing:0,mode:-1,fadeIn:0}}var qr=[["Poursuite","Chase"],["Haute","High"],["Capot","Hood"],["Cockpit","Cockpit"]];function dm(n,e,t,i,s,r,a,o,c,l,d=!1){let{p:h,f:u,right:f,u:m}=s,x=n.aspect,g=i.s,p=i.x,v=js(e.prev-g)>12||e.mode!==a||e.reverse!==o||l<0;e.prev=g,e.mode=a,e.reverse=o;let y=(te,de,be)=>e[te]=v?de:Et(e[te],de,1-lm(-Xs(.14,l)*be)),b=!!i.air,_=i.air||Xi(t,g),w=y("speed",i.v,6),C=a===1,T=a>1&&!o,S=Oe(1.43-x,0,1),M=y("zoom",i.boost>0?1:0,i.boost?.15*64:4),k=y("turn",Oe(o2(i.dx,Ci(18,w)),-.36,.36),5.2),B=Ne(t.heading,g+Xs(34,9+w*.39))-Ne(t.heading,g),I=y("yaw",B*(T?.16:.33)+k*(T?.66:.43),7.4),O=y("uphill",(bs(t,g+12,p,!1)-bs(t,g-4,p,!1))/16,8.5),U=y("height",_,b?13:18),A=d?0:1,z=$i(c*67)*$i(c*19.4)*.009*Xs(1,w/56)*A,L=dl(c*86)*e.bump*.082*A;e.bump*=lm(-Ci(l,0)*12);let D=Ne(t.heading,g)+I,H=A*($i(c*43)*e.bump*.086+z),X=d?0:(w-46)*.087+M*3.35;if(o){Ga(n,61+S*17),n.up.copy(Be),n.position.copy(h).addScaledVector(f,-.15).addScaledVector(m,2.4).addScaledVector(u,5.75);let te=Q(h,m,.97,u,-7.2);n.lookAt(te)}else if(T){let te=a===3;Ga(n,(te?79.3:65)+X+S*14);let de=te?r.spec.seat:[0,1.19,.51];r.body.updateWorldMatrix(!0,!1),n.position.fromArray(de),te&&(n.position.z-=[.063,.151,0,.089,.161,.132,.154][r.index]),n.position.applyMatrix4(r.body.matrixWorld),n.position.addScaledVector(Be,z*.45+L*.54),n.up.copy(m).addScaledVector(f,i.lean*.38).normalize();let be=ne($i(D),O+(te?-[.109,.121,.092,.114,.11,.105,.116][r.index]:-.122)+i.vy*.007+i.dive*.2+L*.031,-dl(D));b&&(be.y-=.03),n.lookAt(be.add(n.position))}else{let te=Je(0,t.hyper?19:7,U),de=(C?8.26:6.54)+(C?1.39:1.83)*S+.15*M*A+te*(t.hyper?1.76:.64),be=(C?4.1:2.55)+S*.54+te*(t.hyper?1.78:.78)+z+L,se=Ne(t.heading,g)+k*.44+B*.09,j=h.y+be-O*de;j=Ci(j,bs(t,g-de,p,!0)+1.16);let ie=Oe(p+de*$i(Ne(t.heading,g)-se),-10.08,10.08)-p;n.position.set(h.x-de*$i(se),j,h.z+de*dl(se)),n.position.addScaledVector(f,ie*.32+H);let le=ne($i(D),O-(C?.175:.111)-te*(t.hyper?.144:.083)+L*.22,-dl(D));n.up.copy(Be).addScaledVector(f,-f.y*.47+i.lean*.32*A).normalize(),n.lookAt(le.add(n.position)),Ga(n,(C?60:54.3)+S*17+X)}return n.updateMatrixWorld(),M}var Ed=n=>Math.max(6.93,Math.min(26,8.34/n+.91));function um(n,e,t,i="wide",s=!1,r=0,a=!1){let o=n.aspect,c=i==="portrait",l=i==="short",d=e.orbit+(a?0:r*.065),h=e.sky+(a?0:r*.07),u=Oe(1.74/o,.76,3.8),f=a?36:c?51:l?37:35.4,m=e.reach*(a?1:c?Ci(1.07,1.66/o*.61):Ci(1.08,u*1.04));if(Ga(n,f),hl(n,t,d,h,m,.674,0),a)return;let x=5,g=-5,p=5,v=-5;for(let C of[-.968,.968])for(let T of[-2.4,2.4])for(let S of[.11,1.31]){let M=Q(t.p,t.right,C,t.f,S>1?T*.66:T,t.u,S).project(n);x=Xs(x,M.x),g=Ci(g,M.x),p=Xs(p,M.y),v=Ci(v,M.y)}let y=g-x,_=Xs(1,(c?1.79:1.168)/y,(c?.43:1.09)/(v-p)),w=n.projectionMatrix;w.elements[0]*=_,w.elements[5]*=_,w.elements[8]=.5*(x+g)*_-(c?0:s?.376:.347),w.elements[9]=.5*(p+v)*_-(c?.366:l?.084:.11),n.projectionMatrixInverse.copy(w).invert(),n.userData.shifted=!0}function fm(n,e,t,i){let{s,x:r}=t,a=Oe(1.46-n.aspect,0,1),o=e.hyper?395:0,c=e.jumps.find(w=>s>=w.pos-29&&s<=(e.hyper?w.pos+o:w.end+68)),l=139,d=Math.floor((s+22)/l),h=(s+22)/l%1,u=(d+e.level*2)%5,f=w=>Oe(w,-10.54,10.54),m=s,x=r,g=2.3,p=0,v=3.12,y=.74;if(c){let w=(s-c.pos+29)/(e.hyper?o+29:c.end-c.pos+97),C=Ne(e.curve,c.end+74)<0?1:-1,T=Ci(4.5,8.5+1.6*$i(w*Sd));m=s+7.13-14.4*w,x=f(r+C*T),g=2.59+1.33*$i(w*Sd)+Ci(0,6.6-js(x-r))*.67,p=(t.air||Xi(e,s))*(e.hyper?.89:.76),v=3.33}else if(u===0){let w=e.index%2?1:-1;m=s+8.94-3.01*h,x=f(r+w*(3.46+4*h)),g=2.46-.84*h,v=3.02}else u===1?(m=Xs(e.total+98,(d+.54)*l-22),x=Ne(e.curve,m)>=0?10.32:-10.32,g=3.87,v=3.27):u===2?(m=s-11.52+h*4.43,x=f(r-3.92+h*7.61),g=5.44-1.11*h,v=4.09,y=1.08):u===3?(m=s+10.06+h*8.01,x=f(r+7.23-12.65*h),g=4.61-h*2.17,v=3.98):(m=s-6.02-h*3.35,x=f(r+(d%2?-1:1)*6.07),g=1.54+h*.49,v=2.97);m=Oe(m,-35,e.total+108),xn(e,m,x,g+p,n.position,!c);let b=Q(i.p,i.u,y);if(c)n.position.y=Ci(n.position.y,bs(e,m,x,!0)+1.88);else if(js(m-s)<5.4&&js(r-x)<3.45){let w=(1-Je(0,5.4,js(m-s)))*(1-Je(0,3.45,js(r-x)));n.position.y+=w*3.35}let _=b.distanceTo(n.position);n.up.copy(Be),n.lookAt(b),Ga(n,Oe(Math.atan2(v*(1+.84*a),_)*360/Sd,11.8+5.9*a,63+a*21)),n.updateMatrixWorld()}var Td=42,pm=8,Ad=0;function c2(n){let e=ne(1,0,0),t=ne(0,1,0),i=ne(0,0,1);function s(o,c=Td,l=!0){let d=o[0].length;for(let h=1;h<o.length;h++){let u=o[h-1],f=o[h];for(let m=0;m<d;m++){let x=(m+1)%d;n.quad(u[m],f[m],f[x],u[x],c)}}if(l)for(let h of[o[0],o.at(-1)])for(let u=1;u+2<d;u++)n.quad(h[0],h[u],h[u+1],h[u+2],c),u++}function r(o,c,l,d,h){return[[.52,.02],[.45,.078],[.26,.152],[-.12,.146],[-.55,.09],[-.53,.042],[-.14,.017],[.29,-.042]].map(([u,f])=>ne(o,c+d*(f-h*u),l+u*d))}for(let[o,c,l,d]of[[1.229,-1.944,.293,.177],[1.317,-2.131,.091,.52]])s([-.973,-.879,-.65,-.34,0,.34,.65,.879,.973].map(h=>r(h,o+.033*h*h,c-.11*h*h,l*(1-.17*h*h),d)));for(let o of[-1,1]){let c=(u,f)=>f.map(([m,x])=>ne(o*u,m,x)),l=[[1.155,-1.88],[1.245,-1.848],[1.33,-1.96],[1.416,-2.281],[1.36,-2.313],[1.165,-2.184]];s([c(.968,l),c(.983,l)]),n.beam(ne(.986*o,1.202,-2.111),ne(.986*o,1.365,-2.249),.008,.036,Ad),n.beam(ne(.986*o,1.219,-2.049),ne(.986*o,1.375,-2.187),.008,.007,pm);let d=[[.773,-1.719],[.798,-1.53],[1.248,-1.714],[1.311,-1.816],[1.284,-2.03],[1.235,-1.99],[1.233,-1.826],[1.179,-1.8]];s([c(.431,d),c(.454,d)]),n.beam(ne(.443*o,1.29,-1.914),ne(.443*o,1.338,-2.151),.018,.036);for(let u of[-1.62,-1.74])n.tube(ne(.473*o,.864,u),ne(.473*o,.903,u),.015,pm,10);let h=(u,f,m,x)=>[ne(o*.76,f,m),ne(o*u,f,m),ne(o*u,f-x,m),ne(o*.76,f-x,m)];s([h(.955,.221,1.015,.084),h(.963,.159,.64,.036),h(.961,.152,-.23,.035),h(1.012,.179,-.97,.054)]),n.beam(ne(o*.965,.139,.652),ne(o*1.013,.152,-.944),.008,.015,Ad);for(let u=0;u<2;u++){let f=.326+u*.114;n.beam(ne(o*.721,f,2.067),ne(o*.933,f+.065,1.818),.084,.019)}for(let u=0;u<4;u++){let f=.127+u*.215,m=[[.212,-1.904],[.362,-2.253],[.124,-2.291],[.107,-1.938]];s([c(f,m),c(f+.016,m)])}}let a=(o,c,l,d)=>[ne(o,c,l),ne(o,c,l-d),ne(o,c-.04,l-d),ne(o,c-.04,l)];s([-.966,-.84,-.63,-.44,-.13,0,.13,.44,.63,.84,.966].map(o=>a(o,.154+.038*o*o,2.34-.18*o*o-.296*o**6,.25+.209*o*o)));for(let o of[-1,1])n.beam(ne(0,.141,2.343),ne(o*.445,.151,2.309),.008,.009,Ad);n.box(ne(0,.19,-2.06),e,t,i,1.671,.05,.402,Td),n.box(ne(0,.359,-2.245),e,t,i,.215,.056,.052,Td);for(let o=-3;o<=3;o++)n.box(ne(o*.027,.36,-2.272),e,t,i,.02,.026,.008,4)}function l2(n){n.box(ne(.368,1.008,.677),ne(1,0,0),ne(0,1,0),ne(0,0,1),.213,.103,.015,6),n.box(ne(.368,1.008-.059,.677+.022),ne(1,0,0),ne(0,1,0),ne(0,0,1),.176,.068,.071,6);let s=ne(0,0,-1),r=n.n;for(let[a,o]of[[1,1],[-1,1],[-1,-1],[1,-1]])n.vertex(ne(.368+a*.102,1.008+o*.047,.677-.008),s,a>0?.004:.493,o>0?.002:.248,18);n.idx.push(r,r+1,r+2,r,r+2,r+3)}function mm(n,e,t,i){if(e!==7&&e!==6)return null;let s=new zt;e===7&&c2(s),e===6&&l2(s);let r=s.geometry(),a=[];for(let c=0;c<s.n;c++)a.push(s.tex[c*2],s.tex[c*2+1],s.tags[c*4],s.tags[c*4+1]);r.setAttribute("finish",new St(a,4));let o=Ze(n,r,t,!i,!1);return i||o.layers.enable(3),o.renderOrder=1,{dispose:()=>r.dispose()}}var{sin:Ri,cos:pi,abs:XE,min:Cd,max:Rd,sqrt:h2,PI:Ld}=Math,d2=2*Ld,u2=`
 varying vec3 p,n,local;
 varying vec2 st;
 attribute vec2 trim;
 varying vec2 fabric;
 void main(){
  p=(modelMatrix*vec4(position,1.)).xyz;
  n=normalize(mat3(modelMatrix)*normal);
  local=position;st=uv;fabric=trim;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,f2=It+`
 varying vec3 p,n,local;
 varying vec2 st,fabric;
 uniform vec3 paint;
 uniform samplerCube localEnv;
 void main(){
  vec3 N=normalize(n),V=normalize(cameraPosition-p);
  if(dot(N,V)<0.)N=-N;
  float side=SAT(dot(N,focusR));
  float k=floor(fabric.x+.5),ao=fabric.y;
  vec3 albedo=vec3(.035,.044,.058);
  float rough=.64;
  float seam=0.;
  float stitch=fract(st.y*51.);
  float grain=rng(floor((local.xy+local.z*.561)*1493.));
  if(k==0.){
    float wing=local.x>0.?min(st.x,1.-st.x):abs(st.x-.5);
    float ly=st.y;
    float leather=1.-smoothstep(.124,.161,wing);
    albedo=mix(albedo,vec3(.075,.083,.101),leather);
    float border=1.-smoothstep(.004,.012,abs(wing-.141));
    albedo+=vec3(.14,.125,.11)*border*step(.29,fract(ly*34.));
    float tick=mod(wing+st.y*.035,.046);
    float logo=smoothstep(.001,.007,tick)*(1.-smoothstep(.027,.032,tick))*
      step(.037,wing)*step(wing,.152)*smoothstep(.26,.281,ly)*(1.-smoothstep(.54,.56,ly));
    albedo=mix(albedo,mix(vec3(.71,.767,.78),vec3(.96,.55,.09),step(.12,wing)),logo);
    float rib=smoothstep(.56,.64,ly)*step(ly,.84)*step(.09,wing)*step(wing,.22);
    albedo*=1.-rib*.5*step(.53,fract(ly*22.));
    rough=.59;
  }
  if(k==1.){
    // Woven cuff, with a thin strip of piping next to the closure.
    float ring=1.-smoothstep(.017,.029,abs(st.y-.272));
    albedo=mix(vec3(.016,.017,.024),vec3(.89,.865,.698),ring);
    if(st.y>.69&&st.y<.76)albedo=vec3(.208,.215,.247);
    rough=.83;
  }
  if(k==2.){
    albedo=vec3(.063,.074,.091);
    seam=1.-smoothstep(.015,.031,abs(st.x-.75));
    rough=.46;
  }
  if(k==3.){albedo=vec3(.82,.83,.764);rough=.43;}
  if(k==4.){albedo=vec3(.978,.482,.046);rough=.47;}
  if(k==5.){
    albedo=vec3(.018,.021,.033)*(.54+st.y*.51);
    float cuff=1.-smoothstep(.023,.026,abs(st.y-.78));
    albedo=mix(albedo,paint*.61,cuff);
    float tape=1.-smoothstep(.006,.014,abs(st.x-.76));
    albedo=mix(albedo,vec3(.384,.421,.46),tape);
    rough=.69;
  }
  if(k==6.){albedo=vec3(.018,.02,.026);rough=.6;}
  float nv=SAT(dot(N,V));
  float fres=pow5(1.-nv);
  vec3 R=reflect(-V,N);
  if(k==7.){
   // The visor is a small curved part of the continuous helmet shell.
   float h=st.y;
   float strip=abs(st.x-.5);
   vec3 shell=mix(vec3(.735,.785,.84),paint,step(.79,h)+step(h,.23));
   if(abs(h-.737)<.024||abs(h-.293)<.021)shell=vec3(.018,.019,.023);
   if(abs(h-.795)<.009)shell=vec3(.97,.51,.039);
   albedo=shell;rough=.14;
   if(h>.368&&h<.696&&strip<.211){
     vec3 reflectance=textureLod(localEnv,R,.86).rgb;
     float iridescence=smoothstep(.33,.9,nv);
     vec3 tint=mix(vec3(.39,.027,.014),vec3(.03,.175,.332),iridescence);
     if(h>.419&&h<.663&&strip<.20){
       gl_FragColor=vec4((.13+reflectance)*tint+vec3(.011,.026,.057),1.);
       return;
     }
     albedo=vec3(.013,.014,.017);rough=.42;
   }
  }
  albedo*=1.+grain*.16;
  albedo+=vec3(.049)*seam*step(.47,stitch);
  float lit=SAT(dot(N,sun));
  float diffuse=.57+.38*N.y;
  vec3 sky=skylight*diffuse;
  vec3 facing=mix(vec3(.38,.47,.68),vec3(.15,.43,.70),night);
  vec3 direct=sunlight*lit*shadow(p,N)*.43;
  vec3 ambient=sky+facing*(.18+.23*side)+vec3(.067,.041,.018);
  vec3 col=(ambient+direct)*albedo*ao;
  col+=facing*(.009+.067*fres)*ao;
  col+=textureLod(localEnv,R,rough*6.).rgb*(.021+.084*fres)*(1.-rough)*ao;
  float gloss=pow(SAT(dot(reflect(-V,N),sun)),49.);
  col+=direct*gloss*.081;
  gl_FragColor=vec4(col,1.);
 }`,Ha=class{constructor(){this.p=[],this.st=[],this.trim=[],this.idx=[]}surface(e,t,i,s){let r=this.p.length/3;for(let a=0;a<=e;a++)for(let o=0;o<=t;o++){let c=o/t,l=a/e,[d,h,u,f=1]=s(c*d2,l,a,o);if(this.p.push(d,h,u),this.st.push(c,l),this.trim.push(i,f),a&&o){let m=r+a*(t+1)+o;this.idx.push(m-t-2,m-1,m,m-t-2,m,m-t-1)}}}rings(e,t,i=14){this.surface(e.length-1,i,t,(s,r,a)=>{let[o,c,l,d,h,u=1]=e[a];return[o+d*pi(s),c+h*Ri(s),l,u]})}oval(e,t,i,s,r,a,o,c=14){this.surface(9,c,o,(l,d)=>{let h=(d-.5)*Ld;return[e+pi(h)*pi(l)*s,t+Ri(h)*r,i+Ri(l)*pi(h)*a,.76+d*.26]})}build(){let e=new mt;return e.setAttribute("position",new St(this.p,3)),e.setAttribute("uv",new St(this.st,2)),e.setAttribute("trim",new St(this.trim,2)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function p2(n){let e=new Ha;for(let t of[-1,1]){let i=(s=0)=>(n+s)*t;e.rings([[i(.042),-.059,-.151,.029,.035,.68],[i(.036),-.055,-.146,.046,.054,.83],[i(.028),-.051,-.131,.046,.052],[i(.022),-.042,-.104,.043,.049],[i(.021),-.041,-.101,.043,.048],[i(.019),-.037,-.091,.039,.045],[i(.018),-.032,-.082,.04,.045],[i(.017),-.027,-.077,.036,.042]],1,20),e.rings([[i(.021),-.039,-.093,.037,.04,.76],[i(.018),-.022,-.076,.038,.045,.93],[i(.013),-.012,-.062,.04,.05],[i(.01),.003,-.048,.043,.053],[i(.012),.008,-.034,.046,.055],[i(.015),.012,-.024,.045,.051,.98],[i(.019),.012,-.012,.037,.049,.79],[i(.024),.014,-.002,.032,.043,.64]],0,24);for(let s=0;s<4;s++){let r=.051-.0232*s,a=.0125-68e-5*s;e.surface(16,12,2,(o,c)=>{let l=-.48+c*2.88,d=.0335-s*47e-5+a*pi(o)*1.13,h=1-.92*gm(c);return[i(d*pi(l)+.002),r-.006*c+a*Ri(o)*h,-.01+d*Ri(l)*h+.014*gm(c),.96-.45*c]}),e.oval(i(.021),r-.004,-.026,.018,a,.024,2,12),e.oval(i(.033),r-.004,-.025,.006,a*.76,.018,6,9)}e.rings([[i(-.022),.001,-.059,.012,.017,.84],[i(-.028),.019,-.044,.018,.02],[i(-.027),.036,-.024,.016,.018],[i(-.025),.045,-.012,.015,.017],[i(-.028),.052,-.001,.014,.013],[i(-.031),.054,.013,.009,.009],[i(-.031),.054,.019,.002,.001]],2,16)}return e.build()}function gm(n){return Oe((n-.85)/.15,0,1)}function m2(){let n=new Ha;n.oval(0,-.409,-.048,.24,.276,.127,5,21),n.oval(0,-.19,-.034,.083,.125,.085,6),n.surface(32,42,7,(e,t)=>{let i=(t-.5)*Ld,s=Rd(0,pi(i))**.61;return[Ri(e)*.126*s,Ri(i)*.143-.017,-.142*pi(e)*s-.012-.008*t,Cd(1,.54+.67*t)]});for(let e of[-1,1])n.oval(e*.188,-.246,-.015,.082,.08,.096,5),n.oval(e*.116,-.021,.001,.012,.029,.028,6),n.oval(e*.122,-.021,.001,.009,.014,.014,3),n.rings([[e*.152,-.211,.002,.039,.011],[e*.14,-.225,.067,.039,.014],[e*.094,-.368,.083,.039,.079],[e*.068,-.533,.066,.029,.052]],4);return n.build()}function xm(n){let e=new Ha;return e.surface(27,16,5,(t,i)=>{let s=n?.076-.015*i:.063-.024*i,r=.003*(.63*Ri(i*61+pi(t))+.46*pi(i*25+Ri(t*2))),a=(s+r)*Cd(1,.34+i*7,.43+(1-i)*9);return[pi(t)*a,Ri(t)*a,i,Cd(1,.63+i*2,1.21-.48*i)]}),e.build()}function vm(n,e,t,i,s,r){let a=ne(...t),o=et(s,u2,f2,{paint:r}),c=(y,b)=>Ze(y,b,o,!1,!1,3),l=[.167,.17,.171,.178,.177,.177,.175][i],d=c(n,m2()),h=c(e,p2(l));d.position.copy(a).add(ne(0,0,-.076));let u=xm(!0),f=xm(!1),m=[-1,1].map(y=>({upper:c(n,u),lower:c(n,f),s:y,socket:a.clone().add(ne(y*.195,-.242,-.074)),offset:ne(y*(l+.022),-.039,-.085),wrist:ne(),elbow:ne()})),x=ne(0,0,1),g=ne(),p=ne();function v(y,b,_){g.subVectors(_,b),y.scale.z=g.length(),y.position.copy(b),y.quaternion.setFromUnitVectors(x,g.normalize())}return{update(y){d.visible=!y;for(let b of m){let{upper:_,lower:w,s:C,socket:T,offset:S,wrist:M,elbow:k}=b;M.copy(S).applyQuaternion(e.quaternion).add(e.position),g.subVectors(M,T);let B=Rd(.001,g.length());g.normalize(),p.set(C*.41,-1,-.12),p.addScaledVector(g,-g.dot(p)).normalize();let I=h2(Rd(.009,.289*.289-.25*B*B));k.lerpVectors(T,M,.48).addScaledVector(p,I*.8),v(_,T,k),v(w,k,M),_.visible=!y}},dispose(){for(let y of[d.geometry,h.geometry,u,f])y.dispose();o.dispose()}}}var{cos:ul,sin:Va,PI:fl,sqrt:g2}=Math,x2=`
 attribute vec2 finish;
 varying vec3 p,n,mm;
 varying vec2 trim;
 void main(){
  mm=position*1000.;
  p=(modelMatrix*vec4(position,1.)).xyz;
  n=mat3(modelMatrix)*normal;
  trim=finish;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,v2=It+`
 varying vec3 p,n,mm;
 varying vec2 trim;
 uniform vec3 paint;
 uniform float motor,charge;
 void main(){
  vec3 N=normalize(n),V=normalize(cameraPosition-p);
  if(dot(N,V)<0.)N=-N;
  float nv=SAT(dot(N,V));
  float k=trim.x,ao=trim.y,metal=.12;
  vec3 base=vec3(.014,.018,.023);
  vec3 color=vec3(0.);
  vec3 R=reflect(-V,N);
  float tooth=rng(floor((mm.xy+mm.z*.64)*.7));
  if(k==1.){
   base=vec3(.126,.143,.17);metal=.73;
  }else if(k==2.){
   base=vec3(.082,.092,.111);metal=.57;
   float t=(mm.x+mm.y*1.76)*.23;
   float a=sin(t*3.1416)*cos(fract((mm.y-mm.x*.33)*.27)*6.283);
   base*=1.+.26*a;
  }else if(k==3.){
   base=vec3(.76,.44,.037);
   color=vec3(.205,.092,.006);
  }else if(k==4.){
   base=vec3(.21,.26,.31);
   color=vec3(.34,.48,.59)*(.65+.13*night);
  }else if(k==5.){
   base=vec3(.006,.008,.01);metal=.05;
  }else if(k==6.){
   base=vec3(.014,.019,.024);
   color=vec3(.04,.31,.52)*(.64+.17*night);
  }else if(k==7.){
   base=vec3(.24,.024,.011);metal=.38;
   color=vec3(.62,.023,.009)*(.14+.94*braking);
  }else if(k==8.){
   base=vec3(.019,.046,.069);metal=.55;
   color=vec3(.013,.41,.8)*(.2+1.15*charge);
  }else if(k==9.){
   // The genuine centreline stripe is on the outside of the wheel rim.
   base=mix(paint,vec3(.76,.42,.065),.85);
   color=vec3(.02,.012,.0);
   metal=.06;
  }else if(k>=10.){
   float row=k-10.;
   float lit=smoothstep(row*620.+1400.,row*620.+1630.,motor);
   color=mix(vec3(.015,.47,.66),vec3(.9,.35,.024),step(6.,row));
   color=mix(color,vec3(1.,.049,.011),step(8.,row));
   color*=.018+lit*1.72;
   base=vec3(.008);metal=.28;
  }
  float key=SAT(N.y+.14);
  float light=SAT(dot(sun,N))*shadow(p,N);
  float strip=pow(SAT(dot(R,normalize(focusF*.72+vec3(0.,.61,0.)+focusR*.24))),7.);
  float phase=mod(station+16.,32.)-16.;
  float street=night*6./(6.+.15*phase*phase);
  float side=SAT(dot(R,focusR)*.5+.5);
  vec3 ambient=skylight*(.38+.51*key)+vec3(.23,.25,.3);
  ambient+=mix(vec3(.16,.19,.56),vec3(.61,.124,.23),side)*street;
  vec3 glint=mix(vec3(.76,.83,.94),vec3(.32,.68,.94),night);
  vec3 rim=glint*(.027+.15*metal)*pow5(1.-nv);
  rim+=glint*(.031+metal*.18)*strip;
  rim+=sunlight*light*pow(SAT(dot(R,sun)),41.)*(.06+.236*metal);
  base*=.87+.28*tooth;
  vec3 lit=base*(ambient+sunlight*light*.49)+rim;
  gl_FragColor=vec4((lit*ao+color),1.);
 }`,pl=class{constructor(){this.pos=[],this.finish=[],this.idx=[]}ring(e,t,i,s){let r=this.pos.length/3;for(let a=0;a<t;a++)for(let o=0;o<e;o++){let[c,l,d,h=1]=s(o,a);if(this.pos.push(c*.001,l*.001,d*.001),this.finish.push(i,h),!a)continue;let u=r+a*e+o,f=r+a*e+(o+1)%e;this.idx.push(u-e,u,f,f,f-e,u-e)}}pad(e,t,i,s,r,a,o,c,l=0,d=0){let h=Math.min(a*.34,o*.64,2),u=s*.5,f=r*.5,m=Math.min(o,u-.01,f-.01),x=[[h*1.11,0,1],[h*.33,h*.17,.95],[0,h,.79],[0,a,.29]],g=m>=4.5?6:3,p=g*4,v=this.pos.length/3;this.ring(p,4,c,(y,b)=>{let[_,w,C]=x[b],T=Math.floor(y/g),S=fl*.5*(T+y%g/(g-1)),M=(T<2?1:-1)*(f-m)+Va(S)*(m-_),k=(T===0||T===3?1:-1)*(u-m)+ul(S)*(m-_);return[e+k+l*M,t+M,i+w+d*M,C]});for(let y=1;y<p-1;y++)this.idx.push(v,v+y,v+y+1)}disc(e,t,i,s,r,a,o=!1){let c=o?88:s<3?10:32,l=Math.min(r*.33,s*.16,1.3),d=this.pos.length/3,h=[[s-l,0,1],[s-l*.32,l*.22,.95],[s,l,.82],[s,r,.33]];this.ring(c,4,a,(u,f)=>{let[m,x,g]=h[f],p=u*fl*2/c,v=o&&f>1?m-.45*(u%2):m;return[e+v*ul(p),t+v*Va(p),i+x,g]});for(let u=1;u<c-1;u++)this.idx.push(d,d+u,d+u+1)}finishMesh(){let e=new mt;return e.setAttribute("position",new ft(new Float32Array(this.pos),3)),e.setAttribute("finish",new ft(new Float32Array(this.finish),2)),e.setIndex(this.idx),e.computeVertexNormals(),e}};function b2(n){let e=new pl,t=[170,175,178,185,180,180,178][n],i=(s,r,a)=>e.ring(20,5,a,(o,c)=>{let l=o*fl/10,d=(s+(r-s)*c*.25)/t,h=17.33+.36*Va(c*fl*.25),u=t+h*ul(l);return[Va(d)*u,ul(d)*u,Va(l)*h,.95-.23*Math.abs(c*.5-1)]});i(-7.3,7.3,9);for(let s of[-1,1]){i(s*8.15,s*10.34,5),i(s*11.19,s*12.98,4);let r=s*(t-53);e.pad(r,42,38,28,125,7,9,1,-.078*s),e.pad(r-2.6*s,63,36,23,76,5,7,2,-.078*s),e.pad(r-3.63*s,83,34.8,13,2.4,1.6,1,4),s<0&&e.pad(r-3.63*s,83,34.7,2.4,13,1.6,1,4),e.pad(s*100,0,-10,72,48,33,12,5,.11*s),e.pad(s*101,0,-12.1,69,44,6,9,2,.11*s),e.pad(s*101,0,-13.7,65,41,5,8,5,.11*s),e.disc(s*112,0,-15,17,4,1),e.disc(s*112,0,-20.4,15.2,6,1,!0),e.disc(s*112,0,-21.5,13.3,3,s>0?7:8),e.disc(s*112,0,-22.3,11.3,2,5),e.pad(s*112,6.6,-22.9,1.6,6.2,1.1,.8,4),e.pad(s*85,8.5,-17,13,13,6,3,1),e.pad(s*85,-8.5,-17,13,13,6,3,1),e.pad(s*85,8.5,-17.35,7.2,1.35,1,.65,4),e.pad(s*85,8.5,-17.55,1.35,7.2,1,.65,4),e.pad(s*85,-8.5,-17.35,7.2,1.35,1,.65,4)}e.disc(0,0,-24.4,27.5,10,5),e.disc(0,0,-25.5,25,4,1),e.disc(0,0,-26.5,22.6,3,5),e.disc(0,0,-27,20.5,2,2);for(let s=-1;s<=1;s++)e.pad(s*8.4,0,-28.5,5,18.3,2.1,1,s<0?3:4,-.44);e.pad(0,44,-20.6,105,19,12,7,5),e.pad(0,44,-21.76,99,13.6,4,5,1),e.pad(0,44,-22.56,96,11,3,4,5);for(let s=0;s<11;s++)e.pad(41-s*8.2,44,-23.03,5.9,4.2,1.9,1.5,10+s);return e.finishMesh()}var y2=[[560,656.4,532.4],[560,761.4,250.4],[600,801.4,332.2],[610,861.2,279.9],[620,851.1,411.8],[610,856.2,401.7],[618,873.4,540.5]],_2=[[100,683.4,525],[145,785.2,244.3],[145,825.2,324.3],[145,885.2,274.3],[145,875.2,404.3],[145,880.2,394.3],[180,876.1,520.2]];function w2(n){let e=new pl,[t,i,s]=y2[n],r=n===1||n===3;for(let h of[-1,1]){if(n===6)continue;let u=h*t,f=r?3:2;r?e.disc(u,i,s-.2,36.8,4,5):e.pad(u,i,s-.1,112.6,42.4,5,4,5);for(let m=-f;m<=f;m++){let x=r?2*g2(1194.3936-(m*9.38)**2):110;e.pad(u,i+m*(r?9.38:7.6),s-1.6,x,2.7,6,1.22,2)}e.pad(u,i,s-3.7,23,6,5,2.4,1),e.pad(u,i,s-4.1,17,2,1.8,.88,6)}let[a,o,c]=_2[n],l=n===6?218:n?158.5:148.5,d=.141;for(let h of[-1,1]){e.pad(h*(a+1.6),o+l*.5,c+d*l*.5-1,2.8,l+3,4,1.2,1,0,d);let u=h<0;e.pad(0,o+(u?-1.4:l+1.4),c+d*(u?0:l)-1,a*2+2,2.85,4,1.2,1)}return e.pad(0,o-5,c-.5,a*.77,1.34,3,.6,6),e.finishMesh()}function bm(n,e,t,i,s){let r=ce(0),a=ce(0),o=et(i,x2,v2,{paint:s,motor:r,charge:a}),c=Ze(e,b2(t),o,!1,!1),l=Ze(n,w2(t),o,!1,!1);return c.renderOrder=l.renderOrder=2,{update(d,h,u){c.visible=l.visible=d,r.value=h,a.value=u>0?1:0},dispose(){c.geometry.dispose(),l.geometry.dispose(),o.dispose()}}}var ym=[[.742,1.155,.328,[-.00916,.03957,.04904,-.10703,-.04108,-.31959]],[.875,.747,.47,[-.0066,-.05011,.05978,-.09691,-.05609,-.1621]],[.912,.768,.431,[-.0055,-.04997,.05408,-.06269,-.0584,-.15139]],[.998,.68,.461,[-.00942,-.02367,.08301,-.08089,-.09995,-.18526]],[.964,.836,.463,[.00153,-.07519,.0086,-.03914,96e-5,-.08163]],[.962,.856,.49,[-.00348,-.07316,.09513,-.02473,-.09814,-.12643]],[.972,.97,.412,[-.00358,-.10509,.02703,.00786,-.02961,-.01828]]],M2=[[-52,740,858,463,843,1165],[-472,869,549,563,954,760],[-482,908,583,573,983,779],[-482,988,514,583,1068,695],[-502,972,639,588,1041,843],[-502,952,639,583,1060,872],[-522,955,773,603,1042,990]];function _m(n,e,t){let i=M2[n];for(let s=0;s<3;s++){let r=e[t+s]*.1;if(r<i[s]-.7||r>i[s+3]+.7)return!1}return!0}function wm(n){let[e,t,i]=ym[n],s=1/Math.hypot(1,i);return{pane:ce(new ot(e,t,s,i*s)),bladeA:ce(new ot),bladeB:ce(new ot),wiping:ce(0),phaseRain:ce(0)}}var Mm=`
 uniform vec4 pane,bladeA,bladeB;
 uniform float wiping,phaseRain;
 // acos inverts the crank phase. This gives the actual age of the
 // cleared area at any point, including when a replay is scrubbed.
 float lastSweep(vec2 uv,vec4 blade){
   vec2 r=uv-blade.xy;
   float d=length(r);
   if(d<.071||d>abs(blade.w))return 5.;
   float angle=atan(r.y,r.x);
   float u=(angle-blade.z)/(blade.w>0.?2.279:-1.553);
   if(u<=0.||u>=1.)return 5.;
   float pass=.576*acos(1.-u*2.)/PI_;
   float back=1.152-pass;
   if(phaseRain<pass)return phaseRain+2.896-back;
   return phaseRain-(phaseRain>=back?back:pass);
 }
 vec4 wetGlass(vec3 q,vec3 N,vec3 V){
   vec2 delta=q.yz-pane.xy;
   vec2 uv=vec2(q.x,dot(delta,vec2(pane.w,-pane.z)));
   if(abs(q.x)>.675||uv.y<0.||uv.y>1.084)return beads(q.xy+vec2(.31,-.63)*q.z,N,V,1.);
   float age=min(lastSweep(uv,bladeA),lastSweep(uv,bladeB));
   float keep=smoothstep(.15,2.13,age);
   vec4 layer=beads(uv,N,V,keep);
   // A narrow wet edge trails the rubber. Avoid full-pane discoloration.
   float line=exp(-196.*abs(age-.022));
   layer.rgb+=vec3(.17,.21,.23)*line;
   layer.a=max(layer.a,line*.12);
   return layer;
 }`,S2=`
 attribute vec2 part;
 varying vec3 n;
 varying float shade;
 uniform vec4 pane,bladeA,bladeB;
 uniform float bend[6],crank;
 void main(){
  vec4 mount=part.x<.5?bladeA:bladeB;
  float angle=mount.z+crank*(mount.w>0.?2.279:-1.553);
  float ca=cos(angle),sa=sin(angle);
  vec2 spot=mount.xy+mat2(ca,sa,-sa,ca)*position.xy;
  float u=spot.x*spot.x,v=spot.y;
  float offset=bend[0]+u*(bend[1]+bend[3]*v+bend[5]*u)+v*(bend[2]+bend[4]*v)+position.z;
  vec3 p=vec3(spot.x,pane.xy+vec2(pane.w,-pane.z)*v+pane.zw*offset);
  vec2 up=vec2(pane.w,-pane.z);
  n=mat3(modelMatrix)*vec3(-sa*normal.y,up*(ca*normal.y)+pane.zw*normal.z);
  shade=part.y;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,E2=`
 varying vec3 n;
 varying float shade;
 void main(){
  float a=abs(normalize(n).y);
  gl_FragColor=vec4((vec3(.003,.005,.008)+vec3(.023,.026,.031)*pow(a,9.))*shade,1.);
 }`;function T2(n){let e=[],t=[],i=[],s=[];function r(o,c,l,d){let h=e.length/3,u=8;for(let f=0;f<l.length;f++){let[m,x,g,p,v]=l[f];for(let y=0;y<u;y++){let b=y/u*Math.PI*2;if(e.push(c*m,p+x*.87*Math.cos(b),v+g*.89*Math.sin(b)),t.push(0,Math.cos(b),Math.sin(b)),i.push(o,d),f){let _=h+f*u+y,w=h+f*u+(y+1)%u;s.push(_-u,_,w,w,w-u,_-u)}}}}n.forEach((o,c)=>{let l=Math.abs(o.w),d=[];for(let h=0;h<=22;h++){let u=h/22;d.push([.134+u*.866,.0052,.0061,0,.0149])}r(c,l,d,.45),r(c,l,[[.139,.0015,.002,0,.017],[.23,.005,.004,0,.023],[.44,.006,.005,0,.029],[.573,.007,.006,0,.031],[.73,.005,.005,0,.028],[.91,.004,.004,0,.021],[.993,.001,.002,0,.017]],1),r(c,l,[[0,.013,.012,0,.026],[.08,.011,.008,.003,.029],[.45,.006,.006,.011,.037],[.56,.006,.005,0,.038]],.76),r(c,l,[[.5,.008,.008,0,.037],[.52,.012,.011,0,.037],[.582,.012,.011,0,.037],[.6,.005,.007,0,.037]],1.15)});let a=new mt;for(let[o,c,l]of[["position",e,3],["normal",t,3],["part",i,2]])a.setAttribute(o,new ft(new Float32Array(c),l));return a.setIndex(s),a}function Sm(n,e,t){let{pane:i,bladeA:s,bladeB:r,phaseRain:a,wiping:o}=t,c=s.value,l=r.value,d=ce(0);e===0?(c.set(.004,.033,.419,.642),l.set(0,0,0,0)):(c.set(.473,.045,2.982,-.594),l.set(-.022,.032,2.896,-.543));let h=et({},S2,E2,{pane:i,bladeA:s,bladeB:r,bend:ce(ym[e][3]),crank:d}),u=Ze(n,T2(e?[c,l]:[c]),h,!1,!1);return u.frustumCulled=!1,u.renderOrder=2,{update(f,m){if(u.visible=f,o.value=f?1:0,!f)return;let x=a.value=(m+1.548)%2.896;d.value=x>1.152?0:.5-.5*Math.cos(x*Math.PI/.576)},dispose(){u.geometry.dispose(),h.dispose()}}}var ml=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:W:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:S86qdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz1jjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz1jjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:jjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z1jjjb8AazazcjdfaAcufad2fadz1jjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;G9Mqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:SPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbdnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:oDllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgkpklbaiakpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),y=0;y<p.length;++y){var b=p.charCodeAt(y);v[y]=b>96?b-97:b>64?b-39:b+4}for(var _=0,y=0;y<p.length;++y)v[_++]=v[y]<60?i[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,_)}function c(p,v,y,b,_,w,C){var T=p.exports.sbrk,S=b+3&-4,M=T(S*_),k=T(w.length),B=new Uint8Array(p.exports.memory.buffer);B.set(w,k);var I=v(M,b,_,k,w.length);if(I==0&&C&&C(M,S,_),y.set(B.subarray(M,M+b*_)),T(M-T(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],u=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(y){var b=y.data;v.pending-=b.count,v.requests[b.id][b.action](b.value),delete v.requests[b.id]},v}function m(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([v],{type:"text/javascript"}),b=URL.createObjectURL(y),_=h.length;_<p;++_)h[_]=f(b);for(var _=p;_<h.length;++_)h[_].object.postMessage({});h.length=p,URL.revokeObjectURL(b)}function x(p,v,y,b,_){for(var w=h[0],C=1;C<h.length;++C)h[C].pending<w.pending&&(w=h[C]);return new Promise(function(T,S){var M=new Uint8Array(y),k=++u;w.pending+=p,w.requests[k]={resolve:T,reject:S},w.object.postMessage({id:k,count:p,size:v,source:M,mode:b,filter:_},[M.buffer])})}function g(p){var v=p.data;if(!v.id)return self.close();self.ready.then(function(y){try{var b=new Uint8Array(v.count*v.size);c(y,y.exports[v.mode],b,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:b},[b.buffer])}catch(_){self.postMessage({id:v.id,count:v.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,v,y,b,_){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,y,b,r.exports[l[_]])},decodeIndexBuffer:function(p,v,y,b){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,y,b)},decodeIndexSequence:function(p,v,y,b){c(r,r.exports.meshopt_decodeIndexSequence,p,v,y,b)},decodeGltfBuffer:function(p,v,y,b,_,w){c(r,r.exports[d[_]],p,v,y,b,r.exports[l[w]])},decodeGltfBufferAsync:function(p,v,y,b,_){return h.length>0?x(p,v,y,d[b],l[_]):a.then(function(){var w=new Uint8Array(p*v);return c(r,r.exports[d[b]],w,p,v,y,r.exports[l[_]]),w})}}})();var Dt=[{name:"Altair R",shape:["Supercar","Supercar"],color:16777215,seat:[.345,.954,-.011],length:4.45,axle:2.64,tyre:.34,pitch:1.04,cyl:10},{name:"Aster 6",shape:["Coupé sport","Sport coupe"],color:16777215,seat:[.34,1.04,-.14],length:4.36,axle:2.46,tyre:.344,pitch:.93,cyl:6},{name:"Vesper GT",shape:["Grand tourisme","Grand tourer"],color:16777215,seat:[.35,1.057,-.38],length:4.86,axle:2.8,tyre:.356,pitch:1.11,cyl:12},{name:"Tornado V8",shape:["Muscle car","Muscle coupe"],color:16777215,seat:[.33,1.118,-.18],length:4.88,axle:2.78,tyre:.346,pitch:.79,cyl:8},{name:"Orion S",shape:["Berline sport","Sport sedan"],color:16777215,seat:[.354,1.18,.023],length:4.82,axle:2.75,tyre:.342,pitch:.89,cyl:6},{name:"Brisa RS",shape:["Rallye","Hot hatch"],color:16777215,seat:[.361,1.187,.012],length:4.22,axle:2.6,tyre:.325,pitch:1.04,cyl:4},{name:"Volta 9",shape:["Électrique","Electric"],color:16777215,seat:[.37,1.166,.114],length:4.6,axle:2.92,tyre:.345,pitch:1.24,cyl:8,ev:!0},{name:"Helios X",shape:["Prototype","Prototype"],color:16777215,seat:[.345,.954,-.011],length:4.62,axle:2.64,tyre:.34,pitch:1.17,cyl:12}],Yi=[["#e94917","Cuivre solaire","Solar copper"],["#1268d2","Bleu royal","Royal blue"],["#e3e7e3","Blanc nacré","Pearl white"],["#a10828","Rubis","Ruby"],["#14ad97","Lagune","Lagoon"],["#f5b11c","Safran","Saffron"],["#252933","Graphite","Graphite"],["#955ed5","Améthyste","Amethyst"]],A2=[[16777215,.17,.48],[594459,.068,.25],[9808845,.065,.1],[11338260,.095,.24],[9900044,.26,.1],[14613247,.19,.3],[1119516,.16,.28],[527379,.29,.12],[16118510,.11,1],[16777215,.028,.97],[11580342,.245,.88],[7961731,.29,.74],[2698546,.23,.69],[4802900,.34,.81],[16295959,.3,.28],[15080460,.32,.27],[10724772,.39,.87],[16777215,.38,.28],[16186111,.2,.08],[6317677,.35,.5],[11974847,.27,.68],[5462114,.255,.47],[2631466,.89,.02],[2632237,.81,.01],[2631473,.76,.02],[3224118,.57,.01],[2959400,.65,.025],[3683640,.6,0],[2829361,.82,0],[9576988,.62,.01],[11432519,.61,.006],[15255206,.51,.02],[7366239,.37,.88],[9440534,.27,.28],[3736075,.32,.18],[856343,.185,.3],[13686239,.12,.66],[16738588,.18,.21],[7356709,.2,.18],[1184795,.73,.01],[2500401,.64,.12],[526859,.85,.02],[1581098,.34,.42]],Em=`
 varying vec3 vP,vN,vLocal;varying vec4 fx;
 attribute vec4 finish;
 void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   vP=p.xyz;vLocal=position;vN=mat3(modelMatrix)*normal;
   fx=finish;
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,Tm=It+`
 varying vec3 vP,vN,vLocal;varying vec4 fx;
 uniform sampler2D details,dashMap,rearView;
 uniform float reduced,rearReady;
 uniform samplerCube localEnv;
 uniform vec3 paint;
 uniform float stopLight,ghost,driver,modelIndex,low,livery,kit;
 uniform vec4 swatches[43];
 uniform float metallic[43];
 vec3 atlas(float cell){
   vec2 tc=(vec2(mod(cell,4.),floor(cell*.25))+.002+fract(fx.xy)*.996)*.25;
   return textureGrad(details,tc,dFdx(fx.xy)*.249,dFdy(fx.xy)*.249).rgb;
 }
 // Bounded GGX lobe; use an integrated highlight for very small emitters.
 float lobe(float rough,float nh,float nv,float nl){
   float a=rough*rough;
   float d=sq(nh)*((a*a)-1.)+1.;
   float k=.5*a;
   return (a*a)/(12.566*max(.0000006,d*d)*(nv*(1.-k)+k)*(nl*(1.-k)+k)+.0000003);
 }
 // Beads are evaluated on the actual curved windscreen surface. Their
 // tiny reflected highlights move with the glass rather than the viewport.
 vec4 beads(vec2 metres,vec3 N,vec3 V,float wetness){
   float t=lightClock*(1.-reduced);
   vec2 st=metres*38.;
   vec2 cell=floor(st);
   float a=rng(cell),b=rng(cell+37.);
   float age=fract(t*(.36+a*.19)+b);
   float r=(.026+.122*a*a)*smoothstep(0.,.16,age)*(1.-smoothstep(.77,1.,age))*smoothstep(.02+.46*b,.43+.55*b,wetness);
   vec2 q=fract(st)-vec2(.2+.6*b,.29+.36*a);
   q.y+=(.161-speed*.005)*age;
   q.x-=metres.x*speed*.0026*age;
   q.y*=.82;
   float l=length(q);
   if(l>r+.025||r<.008||a<.32)return vec4(0.);
   float h=1.-smoothstep(r-.018,r+.025,l);
   vec3 tangent=normalize(cross(N,focusR)+vec3(0.,.00001,0.));
   vec3 normal=normalize(N+(focusR*q.x+tangent*q.y)*(.81/max(.01,r)));
   vec3 env=textureLod(localEnv,reflect(-V,normal),2.05).rgb;
   float gleam=pow(SAT(dot(normal,normalize(-focusF+vec3(0.,.6,0.)+V))),36.);
   vec3 lit=env*.83+vec3(.58,.8,1.)*gleam*2.7;
   lit+=vec3(.33,.51,.66)*pow(SAT(dot(normal,V)),21.)*.46;
   float edge=SAT(l/max(.01,r));
   return vec4(lit,h*(.16+edge*.54));
 }
 ${Mm}
 void main(){
   int i=int(floor(fx.z+.5));
   if(i==43){if(wiping>.5)discard;i=39;}
   if(!gl_FrontFacing&&(i==1||i==2||i==3)&&driver<.5)discard;
   if(i==9){
    bool cabin=abs(vLocal.x)<.24;
    if(driver>.5&&rearReady>.5){
     vec2 st=fx.xy;
     vec2 q=abs(st-.5);
     float mask=cabin?1.-smoothstep(.425,.45,max(q.x,q.y*1.14)):1.;
     if(cabin&&vN.y>.54)mask=0.;
     st=cabin?vec2(.5)+(st-.5)*vec2(.95,.83):
       vec2(vLocal.x>0.?.435+.56*st.x:.565-.56*st.x,.48+(st.y-.5)*.8);
     vec3 rear=texture2D(rearView,st).rgb*vec3(.69,.75,.81)+vec3(.009);
     gl_FragColor=vec4(mix(vec3(.006,.009,.013),rear,mask),1.);
     return;
    }
    if(cabin){gl_FragColor=vec4(.008,.011,.014,1.);return;}
   }
   vec4 base=swatches[i];vec3 albedo=base.rgb;
   float rough=base.a,metal=metallic[i],coat=0.,ao=.11+.89*fx.a;
   vec3 N=normalize(vN),V=normalize(cameraPosition-vP);
   if(dot(N,V)<0.)N=-N;
   float alpha=1.;
   vec3 emission=vec3(0.);
   float shadowing=shadow(vP,N);
   if(i==0){
    albedo=paint;coat=1.;
    if(kit>6.5){
     float edge=abs(vLocal.x)-.29-.108*abs(vLocal.z-.14);
     float cut=smoothstep(.03,.05,edge)*(1.-smoothstep(.173,.183,edge));
     float upper=smoothstep(.57,.84,vLocal.y);
     float side=1.-smoothstep(.11,.119,abs(vLocal.y-.405+.218*(vLocal.z-.18)));
     float doors=1.-smoothstep(.84,1.,abs(vLocal.z));
     float trimLine=1.-smoothstep(.01,.014,abs(edge-.211));
     albedo=mix(albedo,vec3(.008,.015,.022),max(cut*upper,side*doors));
     albedo=mix(albedo,vec3(.814,.75,.559),trimLine*upper*.9);
    }
    if(livery>0.){
     float band=abs(vLocal.x+.28);
     float mask=1.-smoothstep(.059,.064,band);
     mask+=step(.076,band)*(1.-smoothstep(.083,.086,band));
     mask*=smoothstep(.25,.68,N.y);
     albedo=mix(albedo,livery>.5?vec3(.008,.009,.012):vec3(.76,.735,.61),mask*.9);
    }
    float flake=rng(floor(vLocal.xz*1630.+vLocal.y*1980.));
    albedo*=1.+(flake-.5)*.064;
    rough=.255;
   }else if(i==1){
    if(driver>.5){
     if(region!=2.||quality<.5||reduced>.5||gl_FrontFacing)discard;
     vec4 bead=wetGlass(vLocal,N,V);
     if(bead.a<.01)discard;
     bead.a*=.71+.27*smoothstep(.032,.39,abs(vLocal.x-.34));
     gl_FragColor=bead;
     return;
    }
    coat=.38;
    alpha=low>.5?1.:.54+.34*pow5(1.-SAT(dot(N,V)));
    albedo=vec3(.004,.012,.017);
   }else if(i==2){alpha=.19;coat=.43;}
   else if(i==3){alpha=.26;coat=.38;}
   else if(i==4)emission=vec3(2.38+night*1.1+stopLight*6.2,.018+stopLight*.08,.006);
   else if(i==5)emission=vec3(.81,.928,1.)*(2.5+night*4.);
   else if(i==6)coat=.49;
   else if(i==36)emission=vec3(.92,.958,1.)*(.25+night*8.6);
   else if(i==17||i==18){
     vec3 tex=atlas(i==17?0.:1.); albedo=tex*tex;
     if(i==18){if(driver>.5)albedo=pow(texture2D(dashMap,vec2(fx.x,fract(fx.y*4.))).rgb,vec3(2.));emission=albedo*(driver>.5?1.18:.87);}
   }
   else if(i>=19&&i<=31){
     vec3 tex=atlas(float(i-17));albedo=tex*tex;
     if(i==19)albedo*=.34;
     if(i==21)coat=.3;
     if(i>=22&&i<=24)albedo=max(vec3(.009,.010,.011),albedo*1.2);
   }else if(i==38)albedo=pow(atlas(15.),vec3(2.));
   if(kit>6.5){
     if(i>=10&&i<=12){albedo=vec3(.64,.365,.127);metal=.92;rough=.23;}
     if(i==42){
       float weave=mod(floor(330.*vLocal.x+vLocal.y*200.)+floor(270.*vLocal.z+vLocal.y*180.),2.);
       albedo=vec3(.013,.018,.023)*(.91+.24*weave);rough=.214;metal=.59;coat=.58;
     }
   }
   vec3 H=normalize(V+sun);
   float nv=max(.02,dot(V,N)),nl=SAT(dot(N,sun)),nh=SAT(dot(N,H)),vh=SAT(dot(V,H));
   vec3 R=reflect(-V,N);
   vec3 f0=mix(vec3(.04),albedo,metal);
   if(i==0)f0*=.72;
   vec3 schlick=f0+(1.-f0)*pow5(1.-nv);
   vec3 highlight=f0+(1.-f0)*pow5(1.-vh);
   vec3 ambient=skylight*(.37+.57*N.y+.18*abs(N.y));
   float fres=pow5(1.-nv);
   vec3 env=textureLod(localEnv,R,max(.18,rough*6.45-.42)).rgb;
   if(driver>.5&&metal>.5){
     float ambience=.018+.073*SAT(N.y)+.034*SAT(dot(N,focusR));
     env=mix(ambience*vec3(.69,.78,.91),min(env,vec3(.25)),.167);
   }
   vec3 reflections=env*schlick*(1.-.73*rough)*ao;
   vec3 spec=highlight*lobe(max(.14,rough),nh,nv,nl);
   float skyFill=smoothstep(-.18,.4,N.y);
   vec3 lit=(albedo*(1.-.74*metal))*(ambient*ao+sunlight*nl*shadowing*.64);
   lit*=mix(1.,.80+.20*skyFill,metal)*ao;
   lit+=reflections+sunlight*min(8.,nl*lobe(max(.14,rough),nh,nv,nl))*shadowing*highlight;
   if(coat>0.){
     float top=(.061+.87*fres)*coat;
     vec3 clear=textureLod(localEnv,R,.38).rgb;
     lit*=1.-top*.40;
     lit+=clear*top*ao;
     lit+=sunlight*shadowing*coat*min(.053*lobe(.127,nh,nv,nl)*nl,6.);
     lit+=albedo*pow(1.-nv,1.45)*skylight*.115;
   }
   if(i==0){
    lit+=albedo*night*vec3(.036,.16,.32)*(.64+.3*sin(vP.z*.16));
    lit+=albedo*sunlight*.028*(max(.0,dot(-N,sun)));
   }
   // Broad key and rim reflections for inspecting the paint. On track,
   // local lights stay locked to the actual position of the street lamps.
   if(showcase>.0&&driver<.5){
    vec3 fill=normalize(focusR*.67-focusF*.86+vec3(0.,.61,0.));
    float nd=SAT(dot(fill,N));
    vec3 tint=mix(vec3(.83,.88,1.),vec3(.48,.69,1.),night);
    lit+=albedo*tint*(nd*.29+.046)*ao*showcase*mix(.64,1.03,night);
    if(coat>.0||metal>.3){
      float z=dot(R,focusF);
      float soft=pow(SAT(dot(R,fill)),17.)*.35;
      float strip=(1.-smoothstep(.013,.072,abs(R.y-.36)))*smoothstep(.3,.57,abs(dot(R,focusR)));
      float gleam=(1.-smoothstep(.009,.051,abs(z+.39)))*smoothstep(.25,.57,R.y);
      lit+=tint*(soft+strip*.91+gleam*.64)*(.048+.21*fres)*ao*max(coat,metal)*showcase;
    }
   }
   if(driver<.5&&region==2.&&length(vP-focusP)<38.){
     vec3 toPoint=(vP-focusP);
     float phase=mod(station+dot(toPoint,focusF)+16.,32.)-16.;
     float ax=across+dot(toPoint,focusR);
     for(int j=0;j<2;j++){
      float side=float(j)*2.-1.;
      vec3 delta=(side*8.4-ax)*focusR+vec3(0.,9.2-toPoint.y,0.)-phase*focusF;
      float intensity=96./(45.+dot(delta,delta));
      vec3 direct=normalize(delta);
      vec3 hue=j==0?vec3(.53,.81,1.):vec3(.86,.61,.87);
      float h=SAT(dot(reflect(-V,N),direct));
      lit+=hue*intensity*ao*(albedo*SAT(dot(direct,N))*.53+pow(h,111.)*(.1+coat*.95));
     }
     if(coat>.0){
      float strip=(1.-smoothstep(.006,.038,abs(R.y-.035)))*smoothstep(.22,.85,abs(dot(R,focusR)));
      lit+=mix(vec3(.04,.31,1.44),vec3(1.,.04,.36),step(0.,dot(R,focusR)))*strip*coat*.19*ao;
     }
   }
   if(driver>.5&&i!=18&&i!=9){
    vec3 dp=vP-focusP;
    float inside=1.-smoothstep(.59,1.31,abs(dot(dp,focusF)));
    float instrument=exp(-2.9*abs(dp.y-.77)-1.63*abs(dot(dp,focusR)+.36));
    bool wheel=i==26&&abs(vLocal.z)<.049&&length(vLocal.xy)<.217;
    float phase=mod(station+16.,32.)-16.;
    float street=night*6./(6.+.15*phase*phase);
    vec3 sideLight=mix(vec3(.015,.083,.167),vec3(.17,.048,.083),SAT(dot(N,focusR)*.72+.5));
    float faceLight=SAT(dot(N,normalize(-focusF*.52+vec3(0.,.66,0.)-focusR*.49)));
    vec3 dashTint=vec3(.012,.056,.084);
    lit+=inside*instrument*(dashTint*(.046+.24*night)+skylight*albedo*.19)*(.56+.44*ao);
    lit+=inside*sunlight*.018*albedo*max(0.,dot(N,sun));
    if(i>=25&&i<=31){
      float pattern=rng(floor((vLocal.xy+vLocal.z*.47)*1004.));
      vec3 ambientBlue=vec3(.29,.48,.68);
      float corner=pow(SAT(dot(R,normalize(focusF*.72+vec3(0.,.81,0.)))),6.);
      float stripe=dot(R,focusR);
      float edge=pow(SAT(abs(stripe)*.75+.27),9.);
      vec3 key=ambientBlue*(.003+.013*faceLight+.014*corner)+sideLight*(.011+.33*edge)*street;
      lit+=key*ao*(wheel?1.54:.42);
      if(wheel){
       vec2 local=vLocal.xy;
       float h=length(local);
       float rad=modelIndex<.5?.17:modelIndex<1.5?.175:modelIndex<2.5?.178:modelIndex<3.5?.185:.18;
       float thread=0.;
       if(h>.119&&h<.212){
         float course=atan(local.x,local.y)*23.;
         float weave=abs(fract(course)-.5);
         float seam=h-rad+.0093;
         float mask=1.-smoothstep(.0006,.00127,abs(seam+.00044*sin(course*TAU)));
         thread=mask*(1.-smoothstep(.268,.41,weave));
         float groove=1.-smoothstep(.0012,.0033,abs(seam));
         lit*=.92-.43*groove;
         vec2 relief=vec2(course*1.72,(h-rad)*210.+.36*fract(floor(course*1.72)*.5));
         float holes=1.-smoothstep(.12,.28,length(fract(relief)-.5));
         lit*=1.-holes*.46*smoothstep(.082,.116,abs(local.x));
       }else{
         vec2 q=abs(local)-vec2(.047,.036);
         float rim=length(max(q,0.))+min(max(q.x,q.y),0.)-.023;
         float tick=step(.24,fract((abs(local.x)+abs(local.y))*147.));
         thread=(1.-smoothstep(.0001,.001,abs(rim)))*tick;
         lit*=.93-.29*(1.-smoothstep(.001,.0035,abs(rim)));
       }
       lit+=thread*vec3(.12,.113,.091)*(.55+.35*faceLight);
       lit+=sideLight*street*edge*.18;
      }
      lit*=.835+.33*pattern;
    }
   }
   lit+=emission;
   if(ghost>.01){lit=mix(vec3(.03,.46,.58),vec3(.6,1.4,1.7),fres);alpha=.18+.39*fres;}
   gl_FragColor=vec4(fogged(lit,vP),alpha);
 }`;async function Rm(n,e=!1){let t=await fetch(vs("car"+n+(e?"-r":"")+".bin"));if(!t.ok||!t.body)throw Error("Missing model "+n);let[i]=await Promise.all([new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),ml.ready]),s=new DataView(i).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),a=4+s,o=r.submeshes.map(({g:c,i:l,v:d,vs:h,is:u})=>{let f=new Uint8Array(d*20),m=new Uint8Array(l*4);ml.decodeVertexBuffer(f,d,20,new Uint8Array(i,a,h)),a+=h,ml.decodeIndexBuffer(m,l,4,new Uint8Array(i,a,u)),a+=u;let x=new Float32Array(d*3),g=new Int16Array(d*3),p=new Float32Array(d*4),v=new Int16Array(f.buffer);for(let b=0;b<d;b++){for(let _=0;_<3;_++)x[b*3+_]=v[b*10+_]*1e-4,g[b*3+_]=v[b*10+3+_];p[b*4]=v[b*10+6]/512,p[b*4+1]=v[b*10+7]/512,p[b*4+2]=f[b*20+16],p[b*4+3]=f[b*20+17]/255,!e&&p[b*4+2]===39&&_m(n,v,b*10)&&(p[b*4+2]=43)}let y=new mt;return y.setAttribute("position",new ft(x,3)),y.setAttribute("normal",new ft(g,3,!0)),y.setAttribute("finish",new ft(p,4)),y.setIndex(new ft(new Uint32Array(m.buffer),1)),y.computeBoundingSphere(),{geo:y,g:c}});return{meta:r,models:o,lite:e,dispose(){for(let c of o)c.variant?.dispose(),c.geo.dispose()}}}function C2(n){if(n.variant)return n.variant;let e=n.geo.clone(),t=e.index.array,i=e.getAttribute("position"),s=e.getAttribute("finish"),r=[];for(let a=0;a<t.length;a+=3){let o=t[a],c=s.getZ(o);(c===6||c===21)&&i.getZ(o)<-1.785&&Math.max(i.getY(o),i.getY(t[a+1]),i.getY(t[a+2]))>.877||r.push(o,t[a+1],t[a+2])}return e.setIndex(r),n.variant=e,e}var R2=`varying vec2 v;
void main(){
 v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,L2=`varying vec2 v;uniform float height;
void main(){
 vec2 d=max(abs(v)-vec2(.195,.22),vec2(0.));
 float a=exp(-dot(d,d)*65.)*.85;
 gl_FragColor=vec4(.001,.002,.004,a*exp(-height*.64));
}`,k2=[[.59,.712,-2.16],[.725,.758,-2.145],[.686,.782,-2.306],[.71,.872,-2.382],[.72,.88,-2.32],[.644,.858,-1.986],[.724,.865,-2.253]],P2=[[.67,.556,1.792],[.616,.662,1.819],[.609,.647,2.155],[.594,.72,2.398],[.62,.655,2.156],[.668,.657,1.886],[.659,.668,1.983]],Am=`
 varying vec2 tc;varying float see;
 uniform float strength,front;
 void main(){
  vec3 p=(modelMatrix*vec4(position,1.)).xyz;
  vec3 towards=normalize(cameraPosition-p);
  see=smoothstep(.04,.77,dot(towards,mat3(modelMatrix)*vec3(0.,0.,front*2.-1.)));
  vec4 v=viewMatrix*vec4(p,1.);
  tc=uv-.5;
  v.xy+=vec2(.95,.372)*tc*strength;
  v.z+=.13;
  gl_Position=projectionMatrix*v;
 }
`,Cm=`varying vec2 tc;varying float see;
 uniform float stopLight,night,front;
 void main(){
  float d=length(tc);
  float s=exp(-abs(tc.y)*60.-abs(tc.x)*9.);
  float a=pow(max(0.,1.-d*2.),3.)*.63+.75*s;
  vec3 color=vec3(2.,.044,.008)*a*(.21+stopLight*1.7+night*.4);
  if(front>.5)color=vec3(.69,.85,1.)*night*(.66*a+.46*s);
  gl_FragColor=vec4(see*color,1.);
 }`;function gl(n,e,t,i,s=!1,r=n.meta.model){let{meta:a,models:o,lite:c}=n,l=[],d=[];for(let[A,z,L]of A2){let D=new rt(A);l.push(new ot(D.r,D.g,D.b,z)),d.push(L)}let h={...wm(a.model),details:ce(t.interior),paint:ce(new rt(i)),stopLight:ce(0),driver:ce(0),modelIndex:ce(a.model),kit:ce(r),low:ce(Number(c)),ghost:ce(Number(s)),swatches:ce(l),metallic:ce(d),livery:ce(0)},u=et(e,Em,Tm,h,{side:Kt,transparent:s,depthWrite:!s,forceSinglePass:!0}),f=et(e,Em,Tm,h,{side:Kt,transparent:!0,depthWrite:!1,forceSinglePass:!0}),m=new Gn,x=new Gn,g=[],p=[];m.add(x);let v;for(let A of a.nodes){let z=new Gn;z.position.fromArray(A.t),z.quaternion.fromArray(A.q);let L=z;A.n.startsWith("Wheel")?(p.push(z),L=new Gn,z.add(L),g.push(L),m.add(z)):(A.n==="Steering_Wheel"&&(v=z),x.add(z));for(let D of A.p){let{geo:H,g:X}=o[D],te=r===7&&!X&&A.n==="Body"?C2(o[D]):H,de=Ze(L,te,X?f:u,!s&&!X,!1);s||de.layers.enable(3),de.renderOrder=X+1}}let y=et({},R2,L2,{height:ce(0)},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),b=new Gt(new wn(3.55,7.3),y);b.rotation.x=-Math.PI*.5,b.visible=!s;let _=[];if(!s){let[A,z,L]=k2[a.model],D=et({},Am,Cm,{strength:ce(1),front:ce(0),stopLight:h.stopLight,night:e.night},{transparent:!0,blending:xs,depthWrite:!1,side:Qn});for(let H of[-1,1]){let X=new wn(1,1);X.getAttribute("position").array.fill(0);let te=Ze(x,X,D,!1,!1);te.frustumCulled=!1,te.position.set(A*H,z,L-.03),te.renderOrder=5,_.push(te)}if(e.region.value===2){let H=et({},Am,Cm,{strength:ce(1.57),front:ce(1),stopLight:h.stopLight,night:e.night},{transparent:!0,blending:xs,depthWrite:!1,side:Qn}),[X,te,de]=P2[a.model];for(let be of[-1,1]){let se=new wn(1,1);se.getAttribute("position").array.fill(0);let j=Ze(x,se,H,!1,!1);j.frustumCulled=!1,j.position.set(X*be,te,de),j.renderOrder=5,_.push(j)}}}let w=new Gn;w.add(m,b);let C=Dt[r],T=mm(x,r,u,s),S=p[0].position,M=p[2].position,k=new ot(Math.abs(S.x),S.z,Math.abs(M.x),M.z),B=v?.quaternion.clone(),I,O,U=v&&!s?vm(x,v,C.seat,a.model,e,h.paint):null;return{root:m,body:x,container:w,footprint:b,axles:k,uniforms:h,spec:C,index:a.model,tune({wheelAngle:A=0,spin:z=0,lean:L=0,dive:D=0,stroke:H=0,brake:X=0,air:te=0,pov:de=!1,rpm:be=0,boost:se=0}={}){x.rotation.z=L,x.rotation.x=D,x.position.y=H,g.forEach((ie,le)=>{ie.rotation.x=z*(le%2?-1:1),p[le].rotation.set(0,(le%2?Math.PI:0)-(le<2?A:0),0)}),v&&v.quaternion.copy(B).multiply(new ui().setFromAxisAngle(ne(0,0,1),A*3.4)),de&&U&&!I&&(I=bm(x,v,a.model,e,h.paint)),I?.update(de,be,se);let j=de&&e.region.value===2&&e.quality.value>0&&e.reduced.value<.5;j&&!O&&(O=Sm(x,a.model,h)),O?.update(j,e.lightClock.value),U?.update(de),h.stopLight.value=X,h.driver.value=Number(de),y.uniforms.height.value=te,b.visible=!s&&te<3},dispose(){w.removeFromParent(),T?.dispose(),U?.dispose(),I?.dispose(),O?.dispose(),u.dispose(),f.dispose(),b.geometry.dispose(),y.dispose(),_.forEach(A=>A.geometry.dispose()),_[0]?.material.dispose(),_[2]?.material.dispose()}}}var{min:Dd,max:Fd,round:ln,floor:I2,abs:D2}=Math,Lm={left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",start:"M4 12h16M13 5l7 7-7 7",race:"M5 22V3m0 1C10 0 15 7 21 3v11c-6 4-11-3-16 1m5-12v10m6-9v10m-11-5c5-4 10 3 16-1",hyper:"M14 2 4 14h7l-1 8 10-12h-7z",lock:"M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3",star:"m12 2 3 6.5 7 .9-5.2 5 1.4 7.1L12 18l-6.2 3.5 1.4-7.1L2 9.4l7-.9z",time:"M11 1h3m-1.5 0v3M5 5L3 3m9 2a8.6 8.6 0 1 1-1 0zM12 14l4-5",cup:"M7 3h10v6a5 5 0 1 1-10 0zM7 5H3c0 3 0 6 4 6m10-6h4c0 3 0 6-4 6m-5 3v5m-5 2h10",car:"M3 16v4m18-4v4M2 16V11l3-6h14l3 6v5zM2 10h20M6 13h2m8 0h2",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",settings:"M3 6h4m4 0h10M3 18h10m4 0h4M7 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m6 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 12h11m4 0h3m-7 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0",camera:"M2 20V7h5l2-3h6l2 3h5v13zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",view:"M3 5h12v14H3zM15 10l6-3v10l-6-3",close:"M5 5l14 14m0-14L5 19",help:"M9 9a3 3 0 1 1 5 2.2l-2 2v1M12 17v.2M12 2a10 10 0 1 0 .1 0",info:"M12 12v5m0-10v.2M12 2a10 10 0 1 0 .1 0",download:"M4 16v5h16v-5M12 3v13m-5-5 5 5 5-5",reset:"M4 4v6h6M4 10a8.5 8.5 0 1 1 2 8",plus:"M4 12h16M12 4v16",minus:"M4 12h16",pause:"M8 5v14m8-14v14",play:"M6 3l14 9-14 9z",analyse:"M2 13h5l3-9 4 16 3-10 2 3h3",skip:"M5 5l11 7-11 7zM19 5v14",replay:"M3 8V3m0 5h5m-5 0a10 10 0 1 1 1 10m6-11 7 5-7 5z",ghost:"M4 20V10a8 8 0 1 1 16 0v10l-4-3-4 3-4-3zM9 9v1m6-1v1",gates:"M6 21V4h12v17M3 21h6m6 0h6M6 8h12",check:"M4 13l5 5L20 6",bend:"M5 21v-8a5 5 0 0 1 5-5h10M14 2l6 6-6 6",jump:"M2 19h20M3 17l8-6M6 12l6-4 5 2M17 5l3 5-5 3",route:"M4 20l5-16m11 16L15 4m-3 15v-4m0-4V9m0-4V4",pencil:"M4 16L17 3l4 4-13 13H4zM14 6l4 4",save:"M3 4h15l3 3v13H3zM7 4v6h9V4M7 20v-6h10v6",wheel:"M12 2a10 10 0 1 0 .1 0M3 10h18m-12 0 3 12 3-12",sound:"M4 9h4l5-5v16l-5-5H4zM17 8q4 4 0 8m2-11q7 7 0 14",mute:"M4 9h4l5-5v16l-5-5H4zM17 10l5 5m0-5-5 5",home:"M2 10l10-8 10 8M5 8v13h14V8m-9 13v-8h4v8",expand:"M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7"};function ct(n){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n==="pause"?4:2}" stroke-linecap="round" stroke-linejoin="round"><path d="${Lm[n]||Lm.right}"/></svg>`}function Rt(n,e,t="",i=""){return`<button type="button" class="${t}" data-cr="${n}" ${i}>${e}</button>`}var Nt=(n,e,t,i="")=>Rt(n,ct(e),"vx-circle "+i,`aria-label="${t}" title="${t}"`);function qt(n,e=3){if(!Number.isFinite(n))return"—";let t=Math.round(n*10**e),i=Math.floor(t/10**e);return(i>=60?I2(i/60)+":":"")+String(i%60).padStart(2,"0")+"."+String(t%10**e).padStart(e,"0")}var Zi=n=>String(n).padStart(2,"0"),Ud=[["Alpes","Alps"],["Canyon","Canyon"],["Baie","Bay"],["Volcan","Volcano"]],qa=[["Club","Club"],["Sport","Sport"],["Pro","Pro"]],F2=[["Alpes · Aurore","Alps · Dawn"],["Canyon · Soleil bas","Canyon · Low sun"],["Baie · Nuit de pluie","Bay · Rainy night"],["Volcan · Crépuscule","Volcano · Dusk"]],U2=[["Découverte","Easy"],["Technique","Technical"],["Expert","Expert"]],N2={race:["Course","Race"],cup:["Coupe","Cup"],time:["Chrono","Time trial"],hyper:["Hyper","Hyper"]},B2=[["Or","Gold"],["Argent","Silver"],["Bronze","Bronze"]];function Wa(n,e){return n?e?n+(["","st","nd","rd"][n]||"th"):n+(n===1?"er":"e"):"—"}var vl='<div class="vx-logo"><i></i><span>Chrono <b>Rush</b></span></div>',xl=(n,e,t)=>Rt(n,e,"vx-tab"+(t?" is-on":""),`aria-pressed="${t}"`),Sn=(n,e,t="start",i="")=>Rt(n,`<span>${e}</span>${ct(t)}`,"vx-primary "+i),ii=(n,e,t)=>Rt(n,(t?ct(t):"")+e,"vx-outline"),z2=(n,e)=>'<i class="vx-difficulty">'+Array.from({length:3},(t,i)=>"<b"+(n>=i?' class="vx-lit"':"")+"></b>").join("")+"</i>";var Im=(n,e)=>n.single?n.best?.best?qt(n.best.best):"—":n.result.place?Wa(n.result.place,e)+" · "+qt(n.result.time):"—";var Dm=(n,e)=>e?n:n.replace(".",","),Pd=(n,e)=>Dm((n.total/1e3).toFixed(2),e)+" km",O2=(n,e)=>`<span>${Pd(n,e)}</span><i></i><span>${n.bends.length} ${e?"turns":"virages"}</span><i></i><span>${n.jumps.length} ${e?"jumps":"sauts"}</span>`;function G2(n,e,t){let[i,s,r]=Yi[n],a=e?r:s;return Rt("paint/"+n,"<i></i>","vx-color",`aria-label="${a}" title="${a}" style="--swatch:${i}" aria-pressed="${t===n}"`)}function Fm(n,e){return'<div class="vx-paints">'+Yi.map((t,i)=>G2(i,e,n.color)).join("")+"</div>"}function H2(n,e,t=!0){let i=Dt[n.driver];return`<div class="vx-cardata"><div class="vx-carhead">${Nt("car/-1","left",e?"Previous car":"Voiture précédente")}${Rt("custom",`<small>${i.shape[e]} · ${Zi(n.driver+1)} / ${Zi(Dt.length)}</small><strong>${i.name} ${ct("pencil")}</strong>`,"vx-carname")}${Nt("car/1","right",e?"Next car":"Voiture suivante")}</div>
 ${t?Fm(n,e):""}</div>`}function km(n,e){let t=Math.min(...n.wx.subarray(0,n.total)),i=Math.max(...n.wx.subarray(0,n.total)),s=Math.min(...n.wz.subarray(0,n.total)),r=Math.max(...n.wz.subarray(0,n.total)),a=Math.min(227/(i-t),110/(r-s)),o=f=>[125+(n.wx[f]-(t+i)/2)*a,64-(n.wz[f]-(s+r)/2)*a].map(m=>m.toFixed(2)),c="";for(let f=0;f<n.total;f+=6)c+=(f?"L":"M")+o(f).join(",");c+="L"+o(n.total).join(",");let[l,d]=o(0),[h,u]=o(n.total);return`<svg class="vx-plot" viewBox="0 0 250 128" aria-label="${e?"Circuit map":"Tracé du circuit"}"><path fill="none" d="${c}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>${n.pads.map(f=>{let[m,x]=o(f.pos);return`<circle cx="${m}" cy="${x}" r="2.64" fill="var(--sun)"/>`}).join("")}<circle cx="${l}" cy="${d}" r="5" fill="#121c2c" stroke="white" stroke-width="2"/><circle cx="${h}" cy="${u}" r="5" fill="var(--sun)"/></svg>`}function V2(n,e=!1){let{en:t}=n;return`<div class="vx-top">${e?Rt("back",ct("left")+(t?"Back":"Retour"),"vx-outline"):vl}
 <div class="vx-tools">${Nt("photo","camera",t?"Photo mode":"Mode photo")}${Nt("help","help",t?"Controls":"Commandes")}${Nt("options","settings",t?"Settings":"Réglages")}</div></div>`}function q2(n,e){let t=(o,c)=>e?c:o,i=n.clubEntry,s=i?"Club":n.ghost?t("Perso","Mine"):t("Désactivé","Off"),r=i?.line?qt(i.line.best):i?.status==="offline"?t("hors ligne","offline"):i?.status==="open"?t("place libre","open"):"…",a=i?t("Fantôme du club · le meilleur trajet est partagé sans nom. Toucher pour choisir le fantôme personnel.","Club ghost · the best line is shared anonymously. Tap for your personal ghost."):n.ghost?t("Fantôme personnel. Toucher pour le masquer.","Personal ghost. Tap to hide."):t("Fantôme désactivé. Toucher pour l’activer.","Ghost off. Tap to turn on.");return`<div class="vx-record vx-ghostline">${t("Record","Best")} ${Im(n,e)} ${Rt("ghost",ct("ghost")+s+(i?" · "+r:""),"vx-ghost",`aria-label="${a}" title="${a}" aria-pressed="${n.ghost}"`)}</div>`}function W2(n,e,t){if(!n.club)return"";let i=(o,c)=>t?c:o,{time:s,state:r}=n.club,a=r==="won"?i("Tu es le fantôme du club","You’re the new club ghost"):r==="ranked"?"Club · "+qt(s)+"  "+(Math.abs(e.clock-s)<1e-6?i("ex æquo","tie"):"+"+Math.max(0,e.clock-s).toFixed(3)+" s"):r==="loading"?i("Vérification du chrono…","Checking your time…"):r==="long"?i("Course trop longue pour le club","Run too long to share"):i("Fantôme du club indisponible","Club ghost unavailable");return`<div class="vx-clubresult${r==="won"?" is-winner":""}" role="status">${ct("ghost")}<span>${a}</span></div>`}function Um(n){let{h:e,en:t}=n,{opts:i,t:s}=e,r=(v,y)=>t?y:v,a=i.mode==="cup",o=i.mode==="time",c=a?r("Coupe","Cup")+" · "+Ud[s.world][t]+" &nbsp; "+(e.round+1)+" / 3":F2[s.world][t],l=`<div class="vx-modes">${Object.entries(N2).map(([v,y])=>xl("mode/"+v,ct(v)+y[t],i.mode===v)).join("")}</div>`,d="";o?d=`<div class="vx-medals">${s.spec.medals.map((v,y)=>`<span><b data-medal="${y}"></b>${v} s</span>`).join("")}</div>`:d=`<div class="vx-rivals">${ct(a?"cup":"race")}${e.learner?r("4 pilotes + Echo","4 rivals + Echo"):r("5 adversaires","5 rivals")} <i></i>${Rt("level",qa[i.tier][t]+ct("right"),"vx-level",`aria-label="${r("Niveau des pilotes","Rival level")} · ${qa[i.tier][t]}"`)}</div>`;let h=s.spec.name[t],u=e.duel?r("Lancer le défi","Race challenge"):a?e.round?r("Manche ","Round ")+(e.round+1):r("Lancer la coupe","Start cup"):r("Départ","Start"),f=e.checkpoint,m=f?Nt("start","reset",r("Nouvelle course","New race"),"vx-restart"):"",x=f?Sn("continue",r("Reprendre","Continue"),"play","cr-primary"):Sn("start",u,"start","cr-primary"),g=e.duel?"":ii("routes",a?r("Coupes","Cups"):r("Circuits","Tracks"),"grid"),p=f?`<div class="vx-record">${ct("save")} ${Dt[f.options.driver].name} · ${qt(f.list[0].clock,1)} s</div>`:e.duel?"":o?q2(e,t):a&&e.cup.rounds.length?Rt("standings",ct("cup")+r("Classement de la coupe","Cup standings"),"vx-tablelink"):e.result.place?`<div class="vx-record">${r("Meilleur résultat","Best result")} &nbsp; ${Im(e,t)}</div>`:"";return`<div class="vx-lobby">${V2(n)}
 <div class="vx-launcher">
 ${e.duel?'<div class="vx-challenge">'+ct("cup")+r("Défi entre amis","Friend challenge")+"</div>":l}
 <div class="vx-heading">
 <div class="vx-eyebrow">${c}${s.hyper?"<span> "+Zi(s.index-11)+" / 04</span>":a?"":"<span> "+Zi(s.index+1)+" / 12</span>"}</div>
 <h1 class="vx-trackname${h.length>13?" vx-long":""}">${h}</h1>
 <div class="vx-line">${O2(s,t)}${s.hyper?" <i></i><b>"+ln(ia[i.driver].nitro*3.6)+" km/h</b>":""}</div>
 </div>
 ${d}
 <div class="vx-cta">${x}${g}${m}</div>${p}
 </div>
 <div class="vx-paintbar">${H2(i,t)}</div>
 <div class="vx-footer">${Rt("custom",ct("car")+r("Garage","Garage")+(e.duel?"":`<span class="vx-badge">${ct("star")}${e.awards}</span>`),"vx-footlink")}${Rt("credits",ct("info")+r("Crédits","Credits"),"vx-footlink")}
 <span class="vx-hints">${e.sharing?r("Meilleur trajet partagé sans nom","Best line shared anonymously"):i.auto||o?r("Accélération automatique","Auto acceleration"):r("Accélère avec ↑","Press ↑ to accelerate")}</span></div>
 </div>`}function mi(n,e,t="",i="",s="back",r=0){return`<div class="vx-veil ${i}"><div class="vx-pane"><header class="vx-panehead"><h2>${n}</h2>${Nt(s,"close",r?"Close":"Fermer")}</header><div class="vx-flow">${e}</div>${t?"<footer>"+t+"</footer>":""}</div></div>`}function Ks(n,e,t,i){return`<div class="vx-selectrow"><div>${n}</div><div class="vx-pills">${t.map((s,r)=>xl(e+"/"+r,s,r===i)).join("")}</div></div>`}function j2(n,e){if(n.duel)return"";let t=(o,c)=>e?c:o,i=n.locked?n.opts.driver:n.nextCar,s=i<0?t("Toutes les voitures","Full collection"):Dt[i].name,r=i<0?"8 / 8":n.awards+" / "+sr[i],a=`<span>${ct(i<0?"check":n.locked?"lock":"star")} ${r}</span> <b>${s}</b>`;return n.locked?`<div class="vx-award vx-locked">${a}</div>`:i<0?`<div class="vx-award">${a}</div>`:Rt("showCar/"+i,a+ct("right"),"vx-award",`aria-label="${t("Voir la prochaine voiture","Preview next car")} · ${s} · ${r}"`)}function Nm(n){let{h:e,en:t}=n,i=e.opts,s=Dt[i.driver],r=(e.t.hyper?ia:ao)[i.driver],a=(h,u)=>t?u:h,o=(h,u,f)=>`<div class="vx-spec"><span>${h}</span><strong>${u}</strong><i><b style="width:${ln(Fd(.05,Dd(1,f))*100)}%"></b></i></div>`,c=`<div class="vx-carhead">${Nt("car/-1","left",a("Précédente","Previous"))}<div class="vx-carname"><small>${s.shape[t]} · ${Zi(i.driver+1)} / ${Zi(Dt.length)}</small><strong>${s.name}</strong></div>${Nt("car/1","right",a("Suivante","Next"))}</div>
 ${j2(e,t)}
 <div class="vx-specs">
 ${o(a("Vitesse de pointe","Top speed"),ln(r.top*3.6)+" km/h",e.t.hyper?r.top/110:(r.top-29)/42)}
 ${o(a("Avec turbo","With boost"),ln(r.nitro*3.6)+" km/h",e.t.hyper?r.nitro/149:(r.nitro-51)/39)}
 ${o("0 – 100 km/h",Dm((27.78/r.power).toFixed(2),t)+" s",(r.power-7)/22.3)}
 ${o(a("Adhérence","Grip"),ln(100*r.grip/(e.t.hyper?46:37))+"/100",(r.grip-15)/(e.t.hyper?31:22))}
 </div>
 <div class="vx-palette"><span>${Yi[i.color][1+t]}</span>${Fm(i,t)}</div>
 ${Ks(a("Bande de course","Racing stripe"),"stripe",[a("Aucune","None"),a("Blanche","White"),a("Noire","Black")],i.stripe)}
 <p>${e.locked?a("Sur chaque piste, gagne 1 étoile à l’arrivée, 2 sur le podium et 3 pour la victoire. Seul ton meilleur résultat compte. Les médailles en Chrono rapportent aussi des étoiles.","Earn one star for finishing, two for a podium and three for winning. Only your best result per track counts. Time trial medals count too."):a("Fais glisser la voiture pour tourner autour. En chrono et en défi, toutes les voitures ont les mêmes performances.","Drag to orbit the car. All cars share the same performance in time trials and challenges.")}</p>`,l=["V10","Flat-6","V12","V8","L6","L4","EV","V12 X"][i.driver],d=Rt("rev",ct("sound")+`<span>${a("Écouter","Listen")} · ${l}</span><b aria-hidden="true"></b>`,"vx-outline vx-listen",`aria-label="${a("Écouter le moteur","Listen to engine")} ${l}" aria-pressed="false"`);return mi("Garage",c,d+Sn("back",e.locked?a("Retour","Back"):a("Prêt","Ready"),e.locked?"left":"check"),"vx-side vx-garage","back",t)}function Pm(n,e,t){let i=n.starsAt(e);return i?'<span class="vx-laurel" aria-label="'+i+(t?" of 3 stars":" étoiles sur 3")+'">'+"★".repeat(i)+"<i>"+"★".repeat(3-i)+"</i></span>":""}function Bm(n){let{h:e,en:t}=n,{opts:i,t:s}=e,r=(h,u)=>t?u:h,a=i.mode==="cup";if(s.hyper){let h=Qr.map((u,f)=>{let m=f+12,x=xi(m),g=e.ranks[m][i.tier],p=e.slotAt(m)?ct("save"):g.time?qt(g.time,2):"—",v=Math.max(...x.jumps.map(b=>b.end-b.pos)),y=g.peak&&g.longest?"<span>"+ln(g.peak*3.6)+" km/h · "+r("Saut","Jump")+" "+ln(g.longest)+" m</span>":"";return Rt("track/"+m,`<em>${Zi(f+1)}</em><div><b>${u.name[t]}</b><span>${Pd(x,t)} · ${x.jumps.length} ${r("sauts","jumps")} · ${v} m</span>${y}</div>${km(x,t)}<strong>${p}${Pm(e,m,t)}</strong>${ct("right")}`,"vx-tr"+(s.index===m?" is-on":""),`aria-pressed="${s.index===m}"`)}).join("");return mi("Hyper",`<p>${r("Vise le turbo avant le tremplin. Relâche la direction au décollage et corrige doucement en vol.","Hit the boost before the ramp. Ease off the steering on takeoff and correct gently in the air.")}</p><div class="vx-tracks">${h}</div>`,"","vx-catalog","back",t)}let o=n.area??s.world,c=Ud.map(([h,u],f)=>Rt("region/"+f,`<img src="${vs("region"+f+".webp")}" alt=""><b>${t?u:h}</b>`,"vx-scape",`aria-pressed="${f===o}"`)).join(""),l=Array.from({length:3},(h,u)=>{let f=o*3+u,m=xi(f),x=e.records[f]?.best,g=e.ranks[f][i.tier],p=e.cups[o][i.tier].rounds,v=e.slotAt(f)?ct("save"):a?p[u]?Wa(p[u].findIndex(_=>_.id===0)+1,t):"—":e.single?x?qt(x):"—":g.place?Wa(g.place,t):"—",y=a?u===p.length%3:s.index===f,b=`<em>${Zi(f+1)}</em><div><b>${m.spec.name[t]}</b><span>${z2(u)}${U2[u][t]} · ${Pd(m,t)}</span></div>${km(m,t)}<strong>${v}${Pm(e,f,t)}</strong>${a?"":ct("right")}`;return a?`<div class="vx-tr ${y?"is-on":""}">${b}</div>`:Rt("track/"+f,b,"vx-tr"+(y?" is-on":""),`aria-pressed="${y}"`)}).join(""),d="";if(a){let h=e.cups[o][i.tier],u=h.rounds.length>0&&h.rounds.length<3?r("Reprendre la coupe","Continue cup"):r("Choisir cette coupe","Select this cup");d=`<p>${r("Trois courses. Les six places rapportent 15, 11, 8, 6, 4 et 2 points.","Three races. Finish positions award 15, 11, 8, 6, 4 and 2 points.")}</p>${Sn("track/"+o*3,u)}`}return mi(a?r("Coupes","Cups"):r("Circuits","Tracks"),`<div class="vx-areas">${c}</div><div class="vx-tracks">${l}</div>`,d,"vx-catalog","back",t)}function Nd(n,e=!1){let{h:t,en:i}=n,s=t.opts,r=(h,u)=>i?u:h,a=Ks(r("Niveau des adversaires","Rival level"),"tier",qa.map(h=>h[i]),s.tier),o=(h,u,f)=>Ks(h,u,[r("Non","Off"),r("Oui","On")],+f),c=`<p>${r("Club laisse plus de marge dans les virages. En Sport, les pilotes défendent leur place et cherchent les turbos. En Pro, ils freinent plus tard et anticipent les ouvertures.","Club gives you more room through corners. Sport drivers hold their line and chase boosts. Pro drivers brake later and anticipate gaps.")}</p>`,l=s.mode==="race"&&n.state==="lobby"?ii("school",r("Pilote Echo","Echo driver")+(t.learner?" · "+qt(t.tape.ms/1e3):""),"analyse"):"";if(e)return mi(r("Adversaires","Rivals"),a+c+l,Sn("back","OK","check"),"vx-side","back",i);let d=`${t.single||n.state!=="lobby"?"":a+l}
 ${t.single?"":Ks(r("Aide à la direction","Steering assist"),"assist",[r("Libre","Off"),r("Légère","Light"),r("Forte","Strong")],s.assist)}
 ${t.single?"":o(r("Accélération automatique","Auto acceleration"),"auto",s.auto)}
 ${Ks(r("Caméra","Camera"),"view",qr.map(h=>h[i]),s.view)}
 ${o(r("Indications de virages","Turn guidance"),"guide",s.guide)}
 ${t.single?"":o(r("Noms des adversaires","Rival names"),"labels",s.labels)}
 ${Ks(r("Graphismes","Graphics"),"quality",["Auto",r("Fluide","Fast"),r("Équilibré","Balanced"),r("Haute","High"),"Ultra"],s.quality+1)}
 ${o(r("Mouvements réduits","Reduced motion"),"reduced",s.reduced)}
 <div class="vx-res">${n.stage.canvas.width} × ${n.stage.canvas.height} &nbsp;·&nbsp; ${n.fps?ln(n.fps)+" FPS":"WebGL 2"}</div>`;return mi(r("Réglages","Settings"),d,Sn("back",r("Valider","Done"),"check"),"vx-side vx-options","back",i)}function zm(n){let{en:e,h:t}=n,i=(r,a)=>e?a:r,s=(r,a,o)=>`<div><kbd>${r}</kbd><span>${i(a,o)}</span></div>`;return mi(i("Au volant","Controls"),`<div class="vx-help">
 <p>${t.single||t.opts.auto?i("La voiture accélère toute seule. Tu gères la direction et le freinage.","The car accelerates automatically. You steer and brake."):i("Accélération manuelle. Garde la pédale de droite enfoncée pour accélérer.","Manual throttle. Hold the right pedal to accelerate.")}</p>
 <div class="vx-keys">
 ${s("← →","Tourner · Q/D ou A/D","Steer · A/D or Q/D")}
 ${t.single||t.opts.auto?"":s("↑","Accélérer · Z ou W","Accelerate · W or Z")}
 ${s("↓","Freiner · Espace","Brake · Space")}
 ${s("V","Changer de caméra","Change view")}
 ${s("B","Regarder derrière","Look back")}
 ${s("C","Dernière porte","Last checkpoint")}
 ${s("R","Recommencer","Restart")}
 ${s("P","Pause · Échap","Pause · Esc")}
 ${s("F","Mode photo","Photo mode")}
 </div>
 <p>${i("Tu peux gagner 3 étoiles par piste. Une arrivée vaut 1 étoile, le podium 2 et la victoire 3. En Chrono, les médailles valent 1, 2 ou 3 étoiles. Seul le meilleur résultat de chaque piste compte. Débloque les modèles suivants avec 1, 6 et 14 étoiles.","Get up to three stars on each track. Finishing earns one, a podium earns two and a win earns three. Time trial medals also earn one to three. Only the best result per track counts. Unlock new cars at 1, 6 and 14 stars.")}</p>
 <p>${i("Sur mobile, dirige avec le pouce gauche et freine à droite. Manette standard, stick gauche, LT pour freiner, RT pour accélérer, Y pour changer de vue et Start pour la pause.","On touchscreens, steer on the left and brake on the right. On a standard controller use the left stick, LT to brake, RT to accelerate, Y for camera and Start for pause.")}</p>
 <p>${i("Vise les chevrons jaunes pour le turbo. Garde ta vitesse sur les rampes bleues. Derrière une voiture, profite de son aspiration avant de déboîter.","Hit gold arrows to boost and take blue ramps at speed. Slipstream behind a car before you pull out to pass.")}</p>
 <p>${i("Après la course, ouvre le ralenti et choisis Analyse. La ligne montre le trajet enregistré. Elle devient jaune pendant le turbo et rouge au freinage. Change de pilote en bas à droite pour suivre un adversaire.","After finishing, open the replay and choose Analysis. The recorded line turns gold during boosts and red under braking. Switch drivers at the bottom right to follow a rival.")}</p>
 <p>${i("En Chrono, touche le fantôme pour choisir Club, Perso ou Désactivé. En mode Club, le meilleur trajet vérifié de chaque piste est partagé sans nom. Les courses et les coupes gardent un classement local.","In Time Trial, tap the ghost to choose Club, Mine or Off. With Club on, the fastest verified line on each track is shared anonymously. Cups and races keep local standings.")}</p></div>`,Sn("back",i("Compris","Got it"),"check"),"vx-reference","back",e)}function Om(n){let{en:e}=n,t=(s,r)=>e?r:s,i=(s,r)=>`<a href="${s}" target="_blank" rel="noopener noreferrer">${r} ↗</a>`;return mi(t("Crédits","Credits"),`<div class="vx-help">${vl}<p>${t("Simulation, tracés, décors et réalisation pour Pranarta.","Simulation, courses, scenery and direction for Pranarta.")}</p>
 <h3>${t("Voitures","Cars")}</h3>
 <p>${i("https://vinish.dev/free-3d-models/realistic-cars","Vinish.dev")} · ${i("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0")}<br>Mid-Engine Supercar, Rear-Engine Sports Coupe, Grand Tourer, Muscle Coupe, Sport Sedan, Hot Hatchback, Electric Fastback.</p>
 <p>${t("Adaptations du maillage et des matériaux, occlusion ambiante, livrées, écrans et éclairage temps réel.","Adapted meshes and materials, baked ambient occlusion, liveries, displays and real-time lighting.")}</p>
 <h3>${t("Ciels et matières","Skies and materials")}</h3>
 <p>${i("https://polyhaven.com/license","Poly Haven")} · CC0</p>
 <h3>${t("Technologie","Technology")}</h3><p>Three.js · meshoptimizer · Web Audio</p>
 <p>${i(vs("credits.txt"),t("Sources et licences","Sources and licences"))}</p></div>`,Sn("back",t("Retour","Back"),"left"),"vx-reference","back",e)}function Gm(n){let{h:e,en:t,pack:i}=n,s=(a,o)=>t?o:a,r=i.player;return mi("Pause",`<p class="vx-eyebrow">${e.t.spec.name[t]} · ${qt(r.clock)}</p>
 <div class="vx-paused">
 ${Sn("resume",s("Reprendre","Resume"),"play")}
 ${ii("photo",s("Mode photo","Photo mode"),"camera")}
 ${ii("retry",s("Recommencer","Restart"),"reset")}
 ${ii("recover",s("Dernière porte","Last checkpoint"),"gates")}
 ${ii("options",s("Réglages","Settings"),"settings")}
 ${ii("help",s("Commandes","Controls"),"help")}
 ${ii("lobby",s("Retour au garage","Return to garage"),"home")}
 </div>
 ${i.race&&e.checkpoint?`<p>${n.h.failed||n.api.temporary?s("Sauvegarde temporaire.","Temporary save."):s("Course enregistrée sur cet appareil.","Race saved on this device.")}</p>`:""}`,"","vx-side vx-pause","resume",t)}var ja=(n,e)=>n===1&&e?"Echo":sa[n];function Id(n,e,t=!1,i=!0,s=null){let r="";for(let[a,o]of n.entries()){let c=t?o.pts+" pts":o.time?qt(o.time):"—",l=t?o.firsts?"× "+o.firsts+" "+ct("cup"):"":i?Dt[o.model].name:"";r+=`<li class="${o.id===0?"is-you":""}"><b>${Zi(a+1)}</b><span>${o.id?ja(o.id,s):e?"You":"Toi"}</span><small>${l}</small><strong>${c}</strong></li>`}return'<ol class="vx-results">'+r+"</ol>"}function Hm(n){let{en:e,h:t}=n;return mi(e?"Standings":"Classement",`<div class="vx-eyebrow">${Ud[t.t.world][e]} · ${qa[t.opts.tier][e]} · ${t.cup.rounds.length} / 3</div>${Id(t.cup.board,e,!0)}`,Sn("back",e?"Back":"Retour","left"),"vx-side","back",e)}function X2({report:n,h:e,en:t,pack:i}){if(e.duel)return"";let s=(c,l)=>t?l:c,r=e.starsAt(i.track.index),a=`<span>${ct("star")} ${n.stars?"+"+n.stars:r+" / 3"}</span>`;if(n.newCar>=0)return Rt("showCar/"+n.newCar,a+"<b>"+Dt[n.newCar].name+" · "+s("Débloquée","Unlocked")+"</b>"+ct("right"),"vx-award vx-unlock");let o=i.track.hyper?ln(i.player.peak*3.6)+" km/h · "+s("Saut","Jump")+" "+ln(i.player.longest)+" m":e.nextCar<0?n.awards+" ★":Dt[e.nextCar].name+" · "+n.awards+" / "+sr[e.nextCar];return`<div class="vx-award">${a}<b>${o}</b></div>`}function Vm(n){let{en:e,pack:t,h:i,report:s}=n,r=(v,y)=>e?y:v,a=t.player,o=t.track,c=t.mode==="cup",l=s.old>0?a.clock-s.old:0,d=t.race?s.won?r("Victoire","Victory"):Wa(s.place,e)+" "+r("place","place"):s.best?r("Record","New best"):r("Arrivée","Finish");c&&s.over&&(d=s.cupPlace===1?r("Coupe gagnée","Cup victory"):r("Coupe · ","Cup · ")+Wa(s.cupPlace,e));let h=s.best&&!i.duel?r("Record personnel","Personal best"):l?(l<0?"−":"+")+D2(l).toFixed(3)+" s":"",u=t.race?Id(s.results,e,!1,!0,t.lesson):`<p class="vx-eyebrow">${a.medal>=0?B2[a.medal][e]+" &nbsp; ":""}${a.score.toLocaleString(e?"en-US":"fr-FR")} pts</p>
 <div class="vx-stats"><span>${a.pads} turbos</span><span>${a.falls} ${r("sorties","falls")}</span></div>${W2(s,a,e)}`;c&&(u=`<div class="vx-modes">${xl("table/0",r("Manche","Round")+" "+s.stage,!n.league)}${xl("table/1",r("Classement","Standings"),n.league)}</div>${n.league?Id(s.board,e,!0):u}`);let f=o.hyper&&s.newCar>=0?'<div class="vx-stats"><span>'+ln(a.peak*3.6)+" km/h</span><span>"+r("Saut","Jump")+" "+ln(a.longest)+" m</span></div>":"",m=X2(n)+f,x=i.duel?"retry":c&&s.over?"lobby":"next",g=i.duel?r("Rejouer","Retry"):c&&s.over?r("Garage","Garage"):c?r("Manche suivante","Next round"):r("Piste suivante","Next track"),p=`<div class="vx-cta">${Sn(x,g)}${!c&&!i.duel?Nt("retry","reset",r("Rejouer","Retry")):""}${Nt("replay","replay",r("Revoir la course","Watch replay"))}${Nt("photo","camera",r("Photo","Photo"))}</div>`;return mi(d,`<div class="vx-eyebrow">${o.spec.name[e]}${t.race?" · "+qa[t.tier][e]:""}</div><div class="vx-resulttime">${qt(a.clock)}<small>${h}</small></div>${m}${u}
 ${i.failed?`<p>${r("Enregistrement impossible sur cet appareil.","Local save unavailable.")}</p>`:""}
 <div class="vx-endlinks">${s.lesson?Rt("school",ct("analyse")+r("Mon double","My double"),"vx-tablelink"):""}${Rt("lobby",ct("home")+r("Retour au garage","Back to garage"),"vx-tablelink")}</div>`,p,"vx-side vx-end","lobby",e)}function qm(n){let{en:e}=n,t=(i,s)=>e?s:i;return`<div class="vx-picture"><div class="vx-top">${Rt("back",ct("left")+t("Retour","Back"),"vx-outline")}${Sn("savePhoto",t("Enregistrer","Save photo"),"download")}</div>
 <div class="vx-photofoot"><div class="vx-tools">${Nt("zoom/-1","minus",t("Dézoomer","Zoom out"))}${Nt("zoom/1","plus",t("Zoomer","Zoom in"))}${Nt("angle","reset",t("Centrer","Recenter"))}</div>
 <span>${t("Glisse pour tourner · Pince pour zoomer","Drag to orbit · Pinch to zoom")}</span>
 ${n.photoPack?ii("follow",n.follow?ja(n.follow,n.pack.lesson):t("Ma voiture","My car"),"car"):""}</div></div>`}var K2=[["Trajectoire","Racing line"],["Attaque","Passing"],["Défend l’intérieur","Defending inside"],["Turbo","Boost"],["Freinage","Braking"],["Saut","Jump"],["Aspiration","Slipstream"],["Vise le turbo","Aiming for boost"],["Cherche une ouverture","Looking for a gap"],["Retour en piste","Rejoining"],["Arrivée","Finished"],["Accélération","Accelerating"]],kd=(n,e)=>{n.textContent!==e&&(n.textContent=e)};function Wm(n,e){let t=n.layer.querySelector(".vx-analysis");if(!t)return;let{en:i,T:s}=n,r=e.tactic,a=r===1&&e.rival>=0,o=a?e.rival?ja(e.rival,n.pack.lesson):s("toi","you"):"";kd(t.querySelector("strong"),ln(e.v*3.6)+""),kd(t.querySelector("em"),n.pack.race?e.rank+" / 6":"TT"),kd(t.querySelector("b"),a?s("Tente de doubler ","Trying to pass ")+o:K2[r][i]);let c=e.braking?"#ff785f":e.boost>0?"#ffc547":"#50ddff";t.dataset.tone!==c&&(t.dataset.tone=c,t.style.setProperty("--line",c))}function jm(n){let{en:e,replay:t}=n,i=(c,l)=>e?l:c,s=!!n.analysis,r=Rt("analysis",ct("analyse")+"<span>"+i("Analyse","Analysis")+"</span>","vx-outline vx-inspect",`aria-label="${i("Analyse de la trajectoire","Analyse driving line")}" aria-pressed="${s}"`),a=n.follow?ja(n.follow,n.pack.lesson):i("Toi","You"),o=s?`<section class="vx-analysis"><div>
 <span><em></em>${a}</span><small><strong></strong> km/h</small></div><b></b>
 ${t.moments(n.follow).length?Rt("moment",ct("skip")+i("Temps fort suivant","Next highlight"),"vx-moment"):""}
 </section>`:"";return`<div class="vx-picture"><div class="vx-top">${Rt("back",ct("left")+i("Résultats","Results"),"vx-outline")}<div class="vx-tools">${r}${Nt("camera","view",i("Caméra","Camera"))}${Nt("photo","camera",i("Mode photo","Photo mode"))}</div></div>${o}
 <div class="vx-scrub">${Nt("freeze",n.frozen?"play":"pause",n.frozen?i("Lecture","Play"):"Pause")}
 <span class="vx-playhead">${qt(n.at,1)}</span><input type="range" min="0" max="${t.duration}" step="0.00833" value="${n.at}" data-scrub aria-label="${i("Position","Playback position")}">
 ${Rt("rate",n.rate+"×","vx-rate")}${n.pack.race?ii("follow",n.follow?ja(n.follow,n.pack.lesson):i("Toi","You"),"car"):""}</div></div>`}function J2(n,e){let t=n.samples,i=(l,d)=>e?d:l,s=[],r=[],a=[],o=[],c=0;for(let l=0;l<t.length;l+=6){let d=na(t,l*2/3);c=Fd(c,d.v);let h=ln(l/(t.length-6)*400),u=ln(84-$2(d.x)*2.1);s.push(h+","+u),r.push(h+","+ln(48-Dd(1,d.v/93)*45)),d.brake&&a.push("M"+h+" 51v5"),d.air&&o.push("M"+h+" 113v4")}return`<div class="vx-chart" role="img" aria-label="${i("Vitesse et trajectoire","Speed and racing line")}">
 <div>${i("Vitesse de pointe","Top speed")} <strong>${ln(c*3.6)} km/h</strong></div>
 <svg viewBox="0 0 400 120" preserveAspectRatio="none" fill="none" stroke-width="2.1" stroke-linejoin="round"><path d="M0 48h400 M0 84h400" stroke="#7195ac55" stroke-dasharray="4,4"/><polyline points="${r.join(" ")}" stroke="var(--mint)"/><polyline points="${s.join(" ")}" stroke="var(--sun)"/><path d="${a.join("")}" stroke="#ff766e"/><path d="${o.join("")}" stroke="#8dbdff"/></svg>
 <div><i>${i("Vitesse","Speed")}</i><i>${i("Frein","Brake")}</i><i>${i("Ligne","Line")}</i><i>${i("Saut","Jump")}</i></div></div>`}var $2=n=>Fd(-11,Dd(n,11));function Xm(n){let{h:e,en:t}=n,i=(x,g)=>t?g:x,s=n.state==="finish",r=s?n.report?.lesson:n.incoming||e.tape,a=!!r&&r.ms===e.tape?.ms&&r.samples===e.tape?.samples,o=`<div class="vx-eyebrow">${e.t.spec.name[t]} ${r?" · "+Dt[r.car].name+" · "+qt(r.ms/1e3):""}</div>`,c=`<p>${i("En Course, Echo reprend ta ligne, tes freinages et tes sauts. Il adapte sa conduite au trafic. Une trajectoire par circuit, enregistrée sur cet appareil.","In Race, Echo uses your line, braking points and jumps, adjusting to traffic. One drive per track, saved on this device.")}</p>`,l=r&&e.tape&&!a?`<p>${i("Remplacera la conduite de","Replaces the drive of")} ${qt(e.tape.ms/1e3)}.</p>`:"",d=r&&!a?Sn("teach",e.tape?i("Remplacer","Replace"):i("Créer mon double","Create my double"),"check"):e.learner||a&&e.opts.echo?Sn("vsEcho",i("Défier Echo","Race Echo"),"start"):Sn("back",i("Retour","Back"),"left"),h=e.tape&&a?Ks(i("Echo en Course","Echo in Race"),"echo",[i("Non","Off"),i("Oui","On")],+e.opts.echo):"",u=r?ii("exportLine",i("Exporter","Export"),"download"):"",f=s?"":ii("importLine",i("Importer un fichier","Import file"),"plus"),m=r?i("Le fichier contient seulement les données de conduite.","The file contains driving data only."):i("Termine une course et ouvre « Mon double » sur le podium.","Finish a race and open “My double” on the podium.");return mi(i("Pilote Echo","Echo driver"),o+(r?J2(r,t):"")+c+l+h+`<div class="vx-endlinks">${u}${f}</div><p>${m}</p>`,d,"vx-side vx-academy","back",t)}var{abs:Km,min:Xa,max:bl,sin:Y2,cos:Z2,PI:Jm,round:Bd,floor:CT}=Math;function _s(n,e){n.textContent!==String(e)&&(n.textContent=String(e))}function Wr(n,e){n.hidden!==!!e&&(n.hidden=!!e)}function $m(n){let e=(t,i)=>n?i:t;return`<div class="vx-hud" hidden>
 <div class="vx-bar"><i></i></div>
 <div class="vx-navi"><div class="vx-position"><strong>5</strong><span> / 6</span></div>
 <div class="vx-times"><strong>00.000</strong><span></span></div></div>
 <div class="vx-switches">${Nt("camera","view",e("Caméra","Camera")+" · V")}${Nt("recover","gates",e("Dernière porte","Last checkpoint")+" · C")}${Nt("pause","pause","Pause · P")}</div>
 <canvas class="vx-map" width="370" height="254" aria-hidden="true"></canvas>
 <div class="vx-next"><span></span><b></b></div>
 <div class="vx-event" role="status" hidden></div>
 <div class="vx-startlights" hidden></div>
 <div class="vx-nametags" aria-hidden="true">${sa.slice(1).map(t=>'<div class="vx-tag" hidden><b></b>'+t+"</div>").join("")}</div>
 <div class="vx-tach"><div class="vx-hot"></div><div class="vx-digit"><b>0</b><div><em>N</em><span>km/h</span></div></div>
 <div class="vx-revs"><i></i></div></div>
 <div class="vx-pc"><span>← →</span> ${e("Tourner","Steer")} <span>↓</span> ${e("Frein","Brake")} <span>V</span> ${e("Caméra","Camera")} <span>B</span> ${e("Rétro","Look back")} <span>R</span> ${e("Repartir","Restart")}</div>
 <div class="vx-joy"></div>
 <div class="vx-pedals">
 <button class="vx-brake" type="button" aria-label="${e("Freiner","Brake")}"><i></i><b>${e("Frein","Brake")}</b></button>
 <button class="vx-gas" type="button" aria-label="${e("Accélérer","Throttle")}"><i></i><b>${e("Gaz","Gas")}</b></button>
 </div>
 <button type="button" class="vx-glance" aria-label="${e("Rétroviseur","Look back")}">${ct("view")}</button>
 </div>`}function Q2(n){let e=document.createElement("canvas"),t=e.width=370,i=e.height=254,s=e.getContext("2d"),r=Xa(...n.wx.subarray(0,n.total)),a=bl(...n.wx.subarray(0,n.total)),o=Xa(...n.wz.subarray(0,n.total)),c=bl(...n.wz.subarray(0,n.total)),l=Xa((t-60)/(a-r+1),(i-45)/(c-o+1));function d(h,u=0){let f=Ne(n.heading,h);return[t/2+(Ne(n.wx,h)+Z2(f)*u-(r+a)*.5)*l,i/2-(Ne(n.wz,h)-Y2(f)*u-(o+c)*.5)*l]}s.lineJoin=s.lineCap="round";for(let[h,u]of[[15,"#000814bf"],[7,"#eaf6ff"]]){s.beginPath(),s.strokeStyle=u,s.lineWidth=h;for(let f=0;f<n.total;f+=6)s.lineTo(...d(f));s.stroke()}for(let h of n.checks){let[u,f]=d(h);s.fillStyle=h===n.total?"#ffbf2a":"#122636",s.beginPath(),s.arc(u,f,7,0,Jm*2),s.fill(),s.lineWidth=3,s.strokeStyle="#e3f2ff",s.stroke()}return{canvas:e,at2:d}}var yl=class{constructor(e){this.g=e;let t=this.el=e.el.querySelector(".vx-hud"),i=s=>t.querySelector(s);this.next=i(".vx-next"),this.dir=i(".vx-next span"),this.meters=i(".vx-next b"),this.map=i(".vx-map").getContext("2d"),this.clock=i(".vx-times strong"),this.split=i(".vx-times span"),this.rank=i(".vx-position"),this.pos=i(".vx-position strong"),this.message=i(".vx-event"),this.lights=i(".vx-startlights"),this.tach=i(".vx-tach"),this.speed=i(".vx-digit b"),this.gear=i(".vx-digit em"),this.hot=i(".vx-hot"),this.rpm=i(".vx-revs i"),this.fill=i(".vx-bar i"),this.tags=[...t.querySelectorAll(".vx-tag")],this.p=ne(),this.brake=i(".vx-brake"),this.gas=i(".vx-gas"),this.glance=i(".vx-glance"),this.stick=$a(i(".vx-joy"),{axis:"x",label:e.en?"Steer":"Direction",enabled:()=>!this.el.hidden,secondary:[...t.querySelectorAll(".vx-switches button")],onMove:s=>{e.input.stick=s}})}begin(){let{h:e,pack:t}=this.g;this.staticMap=Q2(t.track),this.tags[0].lastChild.textContent=t.lesson?"Echo":sa[1],this.rank.hidden=!t.race,this.eventTime=-1,this.message.hidden=!0,this.lights.hidden=!0,this.el.hidden=!1,this.gas.hidden=e.opts.auto||!t.race,this.tach.hidden=!1,this.tags.forEach(i=>i.hidden=!0),this.prevKey="",this.mapAt=-1,this.el.classList.toggle("vx-manual",!this.gas.hidden)}call(e,t=.92,i=""){this.message.hidden=!1,this.message.dataset.tone=i,this.message.textContent=e,this.eventTime=this.g.pack.clock+t}signal(e){this.lights.hidden=!e,this.lights.textContent=e,this.lights.classList.toggle("vx-go",e==="GO")}paintMap(){let e=this.map,{pack:t}=this.g;e.clearRect(0,0,370,254),e.drawImage(this.staticMap.canvas,0,0);for(let i=t.list.length-1;i>=0;i--){let s=t.list[i],[r,a]=this.staticMap.at2(s.s,s.x);e.beginPath(),e.arc(r,a,i?6.7:11.2,0,Jm*2),e.fillStyle=i?"#86defd":"#ffce3a",e.fill(),e.strokeStyle=i?"#042436":"#161414",e.lineWidth=i?3:4,e.stroke()}}guidance(){let{pack:e,h:t,en:i}=this.g,{track:s,player:r}=e,a=s.jumps.find(u=>u.pos>=r.s),o=s.bends.find(u=>u.s+14>=r.s),c=s.total-r.s,l=o?o.s-r.s:1e4,d=o&&o.sign>0?"right":"left";a&&a.pos-r.s<l&&(l=a.pos-r.s,d="jump"),c<l&&(l=c,d="race");let h=l<Xa(147,42+r.v*1.63)&&r.v>5&&!r.respawn&&t.opts.guide;Wr(this.next,!h),h&&(d!==this.prevKey&&(this.dir.innerHTML=ct(d==="left"||d==="right"?"bend":d),this.dir.style.transform=d==="left"?"scaleX(-1)":"",this.next.dataset.tip=d,this.prevKey=d),_s(this.meters,l>3?bl(5,Bd(l/5)*5)+" m":i?"Now":"Ici"))}labels(){let{stage:e,pack:t,h:i,axes:s}=this.g,{player:r,list:a}=t,o=t.race&&i.opts.labels&&this.g.state==="drive"&&e.width>534,c=[];if(o&&e.frames[0])for(let l=1;l<a.length;l++){let d=a[l],h=this.tags[l-1],u=(d.s-r.s)*(s.rear?-1:1);if(u<3.6||u>53||!e.frames[l]||d.respawn>0||d.done){Wr(h,!0);continue}let f=this.p.copy(e.frames[l].p);f.y+=1.95,f.project(e.camera);let m=(f.x+1)*.5,x=(1-f.y)*.5;if(f.z>1||f.z<0||x<.245||x>.68||m<.094||m>.93||c.some(([g,p])=>Km(g-m)*e.width<91&&Km(p-x)*e.height<28)){Wr(h,!0);continue}c.push([m,x]),Wr(h,!1),h.style.left=m*100+"%",h.style.top=x*100+"%",h.style.opacity=String(Oe((53-u)/22,.16,.9)),_s(h.firstChild,t.order.indexOf(d)+1)}else this.tags.forEach(l=>Wr(l,!0))}paint(){let{pack:e,h:t,en:i,state:s}=this.g,{player:r,track:a}=e;if(this.el.hidden)return;_s(this.pos,e.rank),_s(this.clock,qt(r.clock));let o=Bd(a.total-r.s),c=bl(0,Xa(r.check,a.checks.length-2)),l=e.ghost?.record||t.best,d=l?qt(l.best):a.spec.medals[0]+" s";_s(this.split,e.race?o+" m  ·  "+(i?"GATE ":"PORTE ")+c+" / "+(a.checks.length-2):(l?.club?"CLUB   ":l?i?"BEST   ":"RECORD   ":i?"GOLD   ":"OR   ")+d),_s(this.speed,Bd(r.v*3.6)),_s(this.gear,r.v<1?"N":r.gear),this.rpm.style.transform="scaleX("+Oe(r.rpm/7840,0,1)+")",this.fill.style.transform="scaleX("+Oe(r.s/a.total,0,1)+")";let h=r.boost>0;_s(this.hot,r.air?i?"AIRBORNE":"EN VOL":h?"TURBO":r.tow>.29?i?"DRAFT":"ASPIRATION":""),this.tach.classList.toggle("is-turbo",h),e.clock>this.eventTime&&Wr(this.message,!0),this.guidance(),this.labels(),e.clock-this.mapAt>.056&&(this.paintMap(),this.mapAt=e.clock)}destroy(){this.stick.destroy()}};function Ym(n,e,t,i){let{L:s,r,quality:a}=n,o=e.userData.mirror;if(!o||(o.mirrorOn.value=0,a===0||!i&&s.region.value!==2||s.focusH.value>1))return;n.planeRT||(n.planeRT=new an(1,1,{depthBuffer:!0,type:n.float?ei:pn}),n.mirrorCam=new Xt,n.mirrorCam.layers.set(3));let c=n.mirrorCam,l=n.planeRT,d=a<2?0:Math.min(4,r.capabilities.maxSamples);l.samples!==d&&(l.dispose(),l.samples=d);let h=i?.59:a===3?.58:a===2?.49:.38,u=n.hdr.width/n.hdr.height,f=i?1520:[480,780,1136,1456][a],m=Math.max(8,Math.min(f,Math.round(f*Math.sqrt(u/1.49)),Math.ceil(n.hdr.width*h)));l.setSize(m,Math.max(8,Math.ceil(m/u)));let x=ne().crossVectors(s.focusR.value,s.focusF.value).normalize(),g=s.focusP.value.clone();g.y-=s.focusH.value;let p=new Zn().setFromNormalAndCoplanarPoint(x,g),v=p.distanceToPoint(t.position);if(v<.19)return;let y=t.getWorldDirection(ne()).reflect(x);c.position.copy(t.position).addScaledVector(x,-2*v),c.up.set(0,1,0).applyQuaternion(t.quaternion).reflect(x).negate(),c.lookAt(y.add(c.position)),c.projectionMatrix.copy(t.projectionMatrix),c.updateMatrixWorld(),p.applyMatrix4(c.matrixWorldInverse);let b=new ot(p.normal.x,p.normal.y,p.normal.z,p.constant+.024),_=c.projectionMatrix,w=_.elements,C=new ot((Math.sign(b.x)+w[8])/w[0],(Math.sign(b.y)+w[9])/w[5],-1,(1+w[10])/w[14]),T=b.dot(C);T<1e-4||(b.multiplyScalar(2/T),w[2]=b.x,w[6]=b.y,w[10]=b.z+1,w[14]=b.w,o.mirrorVP.value.multiplyMatrices(_,c.matrixWorldInverse),r.setRenderTarget(l),s.isProbe.value=1,r.render(e,c),o.mirrorMap.value=l.texture,o.mirrorOn.value=s.region.value===2?1:s.wet.value*.81,s.isProbe.value=0)}function Zm(n,e,t){let{mirrorCar:i,quality:s,r,L:a}=n;if(a.rearReady.value=0,!i||s<1){n.lastRear=null;return}n.rearRT||(n.rearRT=new an(1,1,{depthBuffer:!0,type:n.float?ei:pn}),n.rearCam=new Xt(33,2.77,.18,3120));let o=n.rearCam,c=n.rearRT;if(i!==n.lastRear||Math.abs(t-n.rearTime)>[0,.072,.036,.016][s]||a.focusP.value.distanceTo(o.position)>8){n.lastRear=i,n.rearTime=t;let d=[0,224,416,640][s];c.setSize(d,Math.ceil(d/2.77));let h=a.focusF.value,u=a.focusP.value,f=ne().crossVectors(a.focusR.value,h).normalize();o.up.copy(f),o.position.copy(u).addScaledVector(h,-1.62).addScaledVector(f,1.26),o.lookAt(o.position.clone().addScaledVector(h,-22).addScaledVector(f,-2.14)),o.updateMatrixWorld();let m=i.container.visible;i.container.visible=!1,a.rearView.value=null,a.isProbe.value=1,r.setRenderTarget(c),r.render(e,o),a.isProbe.value=0,i.container.visible=m}a.rearView.value=c.texture,a.rearReady.value=1}var e_="varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}",t_=`
 varying vec2 v;uniform sampler2D image;uniform vec2 pixel;
 vec3 gather(vec2 coord){vec3 a=texture2D(image,coord).rgb;float h=max(a.x,max(a.y,a.z));return a*smoothstep(.71,2.,h)/max(1.,h/6.);}
 void main(){vec2 p=pixel;
  vec3 c=gather(v)*.2;
  c+=.12*(gather(v+p)+gather(v-p)+gather(v+vec2(-p.x,p.y))+gather(v+vec2(p.x,-p.y)));
  c+=.08*(gather(v+vec2(p.x*2.,0.))+gather(v-vec2(p.x*2.,0.))+gather(v+vec2(0.,p.y*2.))+gather(v-vec2(0.,p.y*2.)));
  vec2 u=vec2(p.x,-p.y);
  float mask=1.-.2*(texture2D(image,v).a+texture2D(image,v+p).a+texture2D(image,v-p).a+texture2D(image,v+u).a+texture2D(image,v-u).a);
  gl_FragColor=vec4(c,clamp(mask,0.,1.));
 }`,n_=`
 varying vec2 v;uniform sampler2D glow,image;uniform vec3 lightUV;uniform float aspect;
 void main(){
  vec2 origin=lightUV.xy;
  vec2 dir=origin-v;
  vec2 off=vec2(.006/aspect,.006);
  float seen=texture2D(image,origin).a*.28;
  seen+=.18*(texture2D(image,origin+off).a+texture2D(image,origin-off).a+
               texture2D(image,origin+vec2(-off.x,off.y)).a+texture2D(image,origin+vec2(off.x,-off.y)).a);
  float center=1.-clamp(seen,0.,1.);
  float visibility=mix(center,texture2D(glow,origin).a,.26);
  float distanceToLight=length(dir*vec2(aspect,1.));
  float rays=0.;
  if(distanceToLight<.84){
   float scatter=0.;
   for(int i=0;i<24;i++){
    float t=(float(i)+.5)/24.;
    float through=texture2D(glow,v+dir*t).a;
    scatter+=through*(1.16-.32*t);
   }
   float fall=1.-smoothstep(.0,.84,distanceToLight);
   rays=pow(scatter*(1./24.),1.48)*fall*fall;
  }
  gl_FragColor=vec4(rays,visibility,0.,1.);
 }`,i_=`
 varying vec2 v;uniform sampler2D image;uniform vec2 pixel;
 void main(){
  vec4 c=texture2D(image,v)*.227;
  c+=(texture2D(image,v+pixel*1.3846)+texture2D(image,v-pixel*1.3846))*.3162;
  c+=(texture2D(image,v+pixel*3.2308)+texture2D(image,v-pixel*3.2308))*.07027;
  gl_FragColor=c;
 }`,s_=`
 varying vec2 v;uniform sampler2D image,glow,rays;uniform vec2 pixel;
 uniform vec3 sunlight;
 uniform float exposure,enableGlow,velocity,boost,night,fade,reduceMotion;
 uniform vec3 lightUV;uniform float aspect;
 vec3 film(vec3 x){
   x=max(x,0.);
   return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
 }
 vec3 read(vec2 tc){return texture2D(image,tc).rgb;}
 float hash(vec2 p){return fract(52.982*.889*fract(dot(p,vec2(.06711056,.00583715))));}
 void main(){
  vec2 p=v-vec2(.5,.53);float r=dot(p,p);
  vec3 a=read(v),col=a;
  float edge=smoothstep(.095,.38,r);
  float zoom=(velocity*.016+boost*.045)*edge*(1.-reduceMotion);
  if(zoom>.001){
   vec2 ofs=p*zoom;
   col=.40*a+.24*read(v-ofs*.22)+.18*read(v-ofs*.51)+.12*read(v-ofs*.8)+.06*read(v-ofs);
  }else{
   vec3 near4=(read(v+vec2(pixel.x,0.))+read(v-vec2(pixel.x,0.))+read(v+vec2(0.,pixel.y))+read(v-vec2(0.,pixel.y)))*.25;
   col+=clamp((a-near4)*.19,-.045,.055);
  }
  if(enableGlow>.5){
   vec3 h=texture2D(glow,v).rgb;
   vec2 g=pixel*16.;
   vec3 b=(texture2D(glow,v+g).rgb+texture2D(glow,v-g).rgb+texture2D(glow,v+g*vec2(-1,1)).rgb+texture2D(glow,v+g*vec2(1,-1)).rgb)*.25;
   col+=h*(.126+.24*night)+b*(.056+.1*night);
  }
  if(lightUV.z>.0){
    vec2 l=lightUV.xy-.5;vec2 d=(v-lightUV.xy)*vec2(aspect,1.);
    vec2 farD=(v-.5+l*.58)*vec2(aspect,1.);
    float streak=exp(-abs(d.y)*152.)*exp(-abs(d.x)*5.5);
    float ghosts=exp(-dot(farD,farD)*460.)*.013+.010*(1.-smoothstep(.062,.066,length(farD+l*.36)));
    vec2 air=texture2D(rays,v).rg;
    col+=sunlight*lightUV.z*air.x*.129;
    col+=lightUV.z*air.y*(vec3(.39,.21,.091)*streak+vec3(.29,.64,.85)*ghosts+vec3(.048,.019,.005)*exp(-length(d)*3.2));
  }
  if(boost>.02)col+=boost*edge*edge*vec3(.036,.122,.153);
  col*=max(.60,1.-.56*r);
  col=film(col*exposure);
  float y=dot(col,vec3(.235,.69,.075));
  col=mix(vec3(y),col,1.055);
  col+=vec3(.003,.008,.013)*(1.-y)*(1.-y);
  col=pow(max(col,vec3(0.)),vec3(.4545));
  col+=(hash(gl_FragCoord.xy)-.5)*.0042;
  gl_FragColor=vec4(col*fade,1.);
 }`,_l=class{constructor(e,t,i=!1){this.r=e,this.L=t,this.float=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float");let s=this.float?ei:pn,r=(o=!1)=>new an(1,1,{depthBuffer:o,type:s});this.hdr=r(!0),this.g1=r(),this.g2=r(),this.scratch=new Us,this.flat=new gs(-1,1,1,-1,.1,3),this.flat.position.z=1;let a=(o,c)=>et({},e_,o,c,{depthTest:!1,depthWrite:!1});this.down=a(t_,{image:ce(this.hdr.texture),pixel:ce(new dt)}),this.blur=a(i_,{image:ce(null),pixel:ce(new dt)}),this.grade=a(s_,{rays:ce(this.g2.texture),sunlight:t.sunlight,image:ce(this.hdr.texture),glow:ce(this.g1.texture),aspect:ce(1),enableGlow:ce(1),exposure:ce(1),velocity:ce(0),pixel:ce(new dt),boost:ce(0),night:t.night,fade:ce(1),reduceMotion:ce(i?1:0),lightUV:ce(ne())}),this.rays=a(n_,{glow:ce(this.g1.texture),image:ce(this.hdr.texture),lightUV:this.grade.uniforms.lightUV,aspect:this.grade.uniforms.aspect}),this.plane=new Gt(new wn(2,2),this.grade),this.scratch.add(this.plane),this.depth=new Cr({side:Kt}),this.sunCam=new gs(-38,38,38,-38,.25,210),this.sunCam.layers.set(1),this.bias=new pt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.lastProbe=ne(1e6,0,0),this.lastTime=-100,this.screenSun=ne(),this.quality=-1,this.glare=1}size(e,t,i){let s=this.r,r=this.L;if(i!==this.quality){this.quality=i,r.quality.value=i,this.shadow?.dispose(),this.probe?.dispose(),this.land?.dispose(),this.land=null,this.landScene=null;let a=[768,1280,2048,3072][i],o=new fs(a,a,fi);o.compareFunction=Ir,o.minFilter=o.magFilter=Ln,this.shadow=new an(a,a,{depthTexture:o,magFilter:rn,minFilter:rn}),r.shadeMap.value=this.shadow.depthTexture,r.invMap.value=1/a,this.probe=new Tr([64,96,128,192][i],{type:this.float?ei:pn,generateMipmaps:!0,minFilter:Si}),this.ball=new Er(.32,2100,this.probe),this.ball.layers.set(2),this.ball.children.forEach(l=>l.layers.set(2)),this.lastProbe.set(1e6,0,0),r.localEnv.value=this.probe.texture,r.haveEnv.value=0,this.grade.uniforms.enableGlow.value=Number(i!==0&&this.float);let c=i<2?0:Math.min(4,s.capabilities.maxSamples);this.hdr.samples!==c&&(this.hdr.dispose(),this.hdr.samples=c)}e=Math.max(e|0,8),t=Math.max(t|0,8),s.setSize(e,t,!1),this.hdr.setSize(e,t),this.g1.setSize(Math.ceil(e/4),Math.ceil(t/4)),this.g2.setSize(this.g1.width,this.g1.height),this.grade.uniforms.pixel.value.set(1/e,1/t),this.grade.uniforms.aspect.value=e/t,this.down.uniforms.pixel.value.set(1.16/e,1.16/t)}terrainLight(e){if(this.landScene===e)return;let{quality:t,r:i,L:s}=this,r=e.userData.track;if(this.landScene=e,s.landMap.value=this.shadow.depthTexture,s.landStep.value=0,t===0||!r||r.world===2)return;let a=[0,1024,1792,2560][t];if(!this.land){let x=new fs(a,a,fi);x.compareFunction=Ir,x.minFilter=x.magFilter=Ln,this.land=new an(a,a,{depthTexture:x,magFilter:rn,minFilter:rn})}let o=s.sun.value,c=ne(o.z,0,-o.x).normalize(),l=ne().crossVectors(o,c),d=new _i;for(let x=0;x<r.total+125;x+=5){let g=ne(r.wx[x],0,-r.wz[x]);d.expandByPoint(ne(c.dot(g),l.dot(g),o.dot(g)))}let h=d.getSize(ne()).multiplyScalar(.5).addScalar(219),u=d.getCenter(ne()),f=c.multiplyScalar(u.x).addScaledVector(l,u.y).addScaledVector(o,u.z),m=new gs(-h.x,h.x,h.y,-h.y,.1,h.z*2+260);m.layers.set(4),m.position.copy(f).addScaledVector(o,h.z+130),m.lookAt(f),m.updateMatrixWorld(),s.landMatrix.value.copy(this.bias).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse),e.overrideMaterial=this.depth,i.setRenderTarget(this.land),i.render(e,m),e.overrideMaterial=null,s.landMap.value=this.land.depthTexture,s.landStep.value=1/a}draw(e,t,i,s,r,a){let{r:o,L:c,sunCam:l,quality:d}=this,h=c.focusP.value,u=c.focusF.value,f=c.sun.value,m=a?14:d>1?41:34,x=h.clone().addScaledVector(u,a?0:12),g=ne(f.z,0,-f.x).normalize(),p=ne().crossVectors(f,g),v=m*2*this.L.invMap.value;for(let M of[g,p]){let k=x.dot(M);x.addScaledVector(M,Math.round(k/v)*v-k)}l.left=-m,l.right=m,l.top=m,l.bottom=-m,l.position.copy(x).addScaledVector(f,106),l.lookAt(x),l.updateProjectionMatrix(),l.updateMatrixWorld(),c.shadeMatrix.value.copy(this.bias).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),e.updateMatrixWorld(),this.terrainLight(e),e.overrideMaterial=this.depth,o.setRenderTarget(this.shadow),o.render(e,l),e.overrideMaterial=null;let y=h.distanceTo(this.lastProbe);(y>45||!a&&y>[34,22,10,6][d]&&s-this.lastTime>[.8,.34,.15,.095][d]||c.haveEnv.value===0)&&(c.isProbe.value=1,this.ball.position.copy(h),this.ball.position.y+=1.02,this.ball.update(o,e),c.isProbe.value=0,c.haveEnv.value=1,this.lastTime=s,this.lastProbe.copy(h)),Zm(this,e,s),Ym(this,e,t,a),o.setRenderTarget(this.hdr),o.render(e,t);let b=this.grade.uniforms,_=this.plane,w=b.enableGlow.value>.5,C=(M,k)=>{_.material=M,o.setRenderTarget(k),o.render(this.scratch,this.flat)};w&&(C(this.down,this.g1),this.blur.uniforms.pixel.value.set(1.38/this.g1.width,0),this.blur.uniforms.image.value=this.g1.texture,C(this.blur,this.g2),this.blur.uniforms.pixel.value.set(0,1.38/this.g1.height),this.blur.uniforms.image.value=this.g2.texture,C(this.blur,this.g1));let T=this.screenSun.copy(f).multiplyScalar(750).add(t.position).project(t),S=Oe((1.045-Math.max(Math.abs(T.x),Math.abs(T.y)))*6.8,0,1);b.lightUV.value.set(.5+.5*T.x,.5+.5*T.y,w&&T.z<1&&T.z>0&&c.region.value!==2?this.glare*S:0),b.lightUV.value.z>0&&C(this.rays,this.g2),b.velocity.value=Oe((c.speed.value-25)/52,0,1),b.boost.value=r,C(this.grade,null)}dispose(){for(let e of[this.planeRT,this.rearRT,this.land,this.hdr,this.g1,this.g2,this.down,this.rays,this.blur,this.grade,this.depth,this.plane.geometry,this.shadow,this.probe])e?.dispose()}};var{cos:zd,sin:Od,PI:Gd,round:Hd,max:Vd,min:qd}=Math;function Qm(){let n=document.createElement("canvas"),e=n.width=1024,t=n.height=256,i=n.getContext("2d",{alpha:!1}),s=new Vi(n);s.flipY=!1,s.anisotropy=4,s.generateMipmaps=!0;let r="#080e14",a="#9bc1d0",o="#f4ffff",c="#ffbc27",l="#2bd6fc",d=-1,h=-1,u=-1;function f(p,v,y,b,_=o,w="800",C="center"){i.fillStyle=_,i.textAlign=C,i.textBaseline="middle",i.font=w+" "+b+"px Arial,Helvetica,sans-serif",i.fillText(String(y),p,v)}function m(p,v,y,b,_,w,C){i.lineWidth=w,i.strokeStyle=C,i.beginPath(),i.arc(p,v,y,b,_),i.stroke()}function x(p,v,y,b,_){let w=.77*Gd,C=Gd*1.46,T=w+C*y;m(p,v,b,w,w+C,12,"#23313e"),m(p,v,b,w,T,12,_),m(p,v,b+12,w+C*.895,w+C,6,"#eb4112");for(let S=0;S<41;S++){let M=w+S*C/40,k=S%5?2.36:5.9;m(p,v,b-6-k,M-.012,M+.012,k*1.8,a)}i.beginPath(),i.moveTo(p,v),i.lineTo(p+zd(T)*(b+3),v+Od(T)*(b+3)),i.strokeStyle="#ff4026",i.lineWidth=6,i.stroke(),m(p,v,7,0,Gd*2,12,o)}function g(p,v,y){if(y<d&&y>=h&&Math.abs(u-v.s)<6.4)return;u=v.s,h=y,d=y+.062;let b=Hd(v.v*3.6),_=v.rpm||0;i.fillStyle=r,i.fillRect(0,0,e,t),x(114,129,qd(1,b/290),92,l),x(398,129,qd(1,_/8200),92,_>6650?"#ff4924":c),f(249,84,b,70),f(248,130,"km/h",20,a),i.fillStyle="#061320",i.fillRect(357,89,82,80),f(398,129,b<=3?"N":v.gear,62,c),f(113,200,"CR",20,l),f(398,202,"RPM",18,a);for(let B=0;B<8;B++)i.fillStyle=_>B*852+1390?B>=6?"#eb4024":B>=4?c:l:"#23313e",i.fillRect(162+B*24,16,19,10);i.save(),i.beginPath(),i.rect(514,0,510,256),i.clip(),i.fillStyle="#132738",i.fillRect(514,0,510,256),i.lineWidth=1.5,i.strokeStyle="#203647";for(let B=0;B<20;B++)i.beginPath(),i.moveTo(500+B*31,0),i.lineTo(500+B*31,t),i.moveTo(510,B*32),i.lineTo(1024,B*32),i.stroke();let w=v.s,C=Ne(p.heading,w),T=Ne(p.wx,w),S=Ne(p.wz,w),M=B=>{let I=Ne(p.wx,B)-T,O=Ne(p.wz,B)-S;return[762+(I*zd(C)-O*Od(C))*1.41,176-(O*zd(C)+I*Od(C))*1.41]};i.lineJoin="round",i.lineCap="round";for(let[B,I]of[[37,"#466079"],[28,"#0c1826"],[10,l]]){i.beginPath();for(let O=Vd(0,w-63);O<=qd(p.total,w+235);O+=3)i.lineTo(...M(O));i.strokeStyle=I,i.lineWidth=B,i.stroke()}for(let B of p.pads){if(B.pos<w-30||B.pos>w+185)continue;let[I,O]=M(B.pos);i.fillStyle=c,i.fillRect(I-11+B.x,O-6,22,12)}let k=p.bends.find(B=>B.end>w);i.fillStyle="#02101c",i.fillRect(524,10,151,47),f(598,37,Hd(Vd(0,p.total-w))+" m",32),k&&k.s-w<160&&(i.fillStyle="#02101c",i.fillRect(889,8,121,54),f(948,37,(k.sign===1?"↱ ":"↰ ")+Hd(Vd(0,k.s-w)),31,c)),i.translate(762+v.x,176),i.beginPath(),i.moveTo(0,-29),i.lineTo(23,19),i.lineTo(0,9),i.lineTo(-23,19),i.closePath(),i.fillStyle=o,i.fill(),i.lineWidth=3.5,i.strokeStyle="#0a6175",i.stroke(),i.restore(),s.needsUpdate=!0}return{map:s,update:g,dispose:()=>s.dispose()}}var{abs:r_,min:qT,max:a_,cos:WT,sin:jT,PI:XT}=Math,o_=`
 attribute vec4 spec;
 attribute vec3 drift;
 varying vec3 tint;
 varying float kind,alpha;
 uniform float height;
 void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  tint=drift;alpha=spec.y;kind=spec.z;
  gl_Position=projectionMatrix*p;
  gl_PointSize=clamp(height*spec.x*.5*projectionMatrix[1][1]/max(.1,-p.z),1.,96.);
  if(alpha<.005)gl_Position=vec4(3.,3.,3.,1.);
 }`,c_=`
 varying vec3 tint;
 varying float kind,alpha;
 void main(){
  vec2 q=gl_PointCoord-.5;
  float fall=dot(q,q);
  float mask=pow(max(0.,1.-fall*4.),kind>1.5?1.32:2.41);
  if(kind==1.)mask*=.82+.18*sin(16.*q.x-4.*q.y)*cos(q.x*14.+q.y*8.);
  if(mask*alpha<.004)discard;
  gl_FragColor=vec4(tint,alpha*mask);
 }`,l_=`
 attribute vec4 seed;
 varying float fade;
 uniform vec3 focusP,focusF;
 uniform float night,lightClock,speed;
 void main(){
  vec3 p=position;
  float t=lightClock;
  if(night>.8){
    p.y-=t*(22.+13.*seed.x);
    p.x+=t*1.35;
  }else{
    p.y+=t*(.68+seed.x*1.1);p.x+=sin(t+p.z)*2.;p.z+=t*1.76;
  }
  vec3 center=focusP+focusF*16.;
  p=center+mod(p-center+vec3(34.,14.,34.),vec3(68.,28.,68.))-vec3(34.,14.,34.);
  fade=clamp((length(p-cameraPosition)-.83)*.22,0.,1.)*(1.-smoothstep(24.,36.,length(p-cameraPosition)));
  if(night>.8)p+=seed.y*vec3(-.011,.23+seed.z*.09,.0)+seed.y*min(78.,speed)*.0046*focusF;
  else p+=seed.y*vec3(.029,-.051,.019);
  fade*=.32+seed.x*.68;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,h_=`
 uniform float night;
 varying float fade;
 void main(){
  if(night>.8)gl_FragColor=vec4(.57,.74,.98,fade*.24);
  else gl_FragColor=vec4(3.9,.61,.039,fade);
 }`,d_=`
 attribute float fade;
 varying float alpha;
 void main(){
  alpha=fade;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,u_=`varying float alpha;
 void main(){gl_FragColor=vec4(.012,.012,.014,alpha);}`;function Wd(n,e){let t=new mt;for(let[i,s]of Object.entries({position:3,...e}))t.setAttribute(i,new ft(new Float32Array(s*n),s).setUsage(Dr));return t}function e0(n,e,t,i=!1){let s=e.quality.value<1,r=gn(618+t.index),a=t.world===2,o=t.world===3,c=null;if(a||o){let M=a?s?750:2440:750,k=Wd(M*2,{seed:4});for(let B=0;B<M;B++){let I=r()*74,O=r()*27,U=r()*70,A=r(),z=r();for(let L=0;L<2;L++)k.attributes.position.setXYZ(B*2+L,I,O,U),k.attributes.seed.setXYZW(B*2+L,A,L,z,r())}c=new Sa(k,et(e,l_,h_,{},{transparent:!0,blending:xs,depthWrite:!1})),c.frustumCulled=!1,c.renderOrder=7,c.visible=!i,n.add(c)}let l=s?160:540,d=Array.from({length:l},()=>({p:ne(),v:ne(),life:0})),h=Wd(l,{drift:3,spec:4}),u=et({},o_,c_,{height:ce(720)},{depthWrite:!1,transparent:!0}),f=new Ea(h,u);f.frustumCulled=!1,f.renderOrder=6,n.add(f);let m=352,x=Wd(m*4,{fade:1}),g=[];for(let M=0;M<m;M++){let k=M*4;g.push(k,k+1,k+2,k+2,k+1,k+3)}x.setIndex(g);let p=new Gt(x,et({},d_,u_,{},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));p.frustumCulled=!1,p.renderOrder=1,n.add(p);let v=0,y=0,b=0,_=new Map;function w(M,k,B,I,O,U,A=1){let z=d[v];z.p.copy(M),z.v.copy(k),z.life=I,z.max=I,z.size=B,z.opacity=U,z.k=A,h.attributes.drift.setXYZ(v,O[0],O[1],O[2]),v=(v+1)%l}function C(M,k=!1){let B=Vt(t,M.s,M.x);for(let I=0;I<(s?14:38);I++){let O=k?Math.sign(M.x):Math.sign(M.dx)||1,U=Q(B.p,B.right,O*.95,B.u,.28,B.f,2*r()-1),A=B.right.clone().multiplyScalar(-O*r()*4.63).addScaledVector(B.f,-8-r()*12);A.y+=r()*5-1,w(U,A,.047+r()*.081,.21+r()*.33,[5,.82,.04],1,2)}}function T(M,k,B){if(u.uniforms.height.value=B,M<=0)return;b+=M;let I=b>1/(s?29:51);I&&(b=0);for(let L of k){let D=L.v,H=L.s,X=_.get(L.id),te=r_(L.dx)>7.8||L.braking||L.stroke<-.046;if(!L.air&&!L.respawn&&D>9&&(te||a)&&Math.abs(H-k[0].s)<69){let de=Vt(t,H-1.42,L.x),be=X?H-X.s:0;for(let j of[-1,1]){let ie=Q(de.p,de.right,j*.82,de.u,.036);if(I){let le=de.f.clone().multiplyScalar(D*(.09+.18*r())).addScaledVector(de.right,r()*1.7-.85);le.y+=(a?1.35:.54)+r()*1.04;let ge=a?[.27,.39,.61]:[.44,.44,.47];w(ie,le,a?1.24:.94,.36+r()*.34,ge,a?.19:.25)}if(te&&X&&be>.1&&be<3.41&&X.on){let le=y*4;for(let ge of[0,1])for(let ae of[-1,1]){let Ee=ge?ie:X[j],We=le+ge*2+(ae>0?1:0),N=Q(Ee,de.right,ae*.131);x.attributes.position.setXYZ(We,N.x,N.y,N.z),x.attributes.fade.setX(We,a?.22:.41)}x.attributes.position.needsUpdate=x.attributes.fade.needsUpdate=!0,y=(y+1)%m}_.has(L.id)||_.set(L.id,{}),_.get(L.id)[j]=ie}let se=_.get(L.id);se.s=H,se.on=te}else X&&(X.on=!1)}let O=!1,{position:U,drift:A,spec:z}=h.attributes;for(let L=0;L<l;L++){let D=d[L];if(D.life<=0)continue;O=!0,D.life=a_(0,D.life-M);let H=D.life/D.max;D.p.addScaledVector(D.v,M),D.k===2&&(D.v.y-=M*12),U.setXYZ(L,D.p.x,D.p.y,D.p.z),z.setXYZW(L,D.k===2?D.size:D.size*(1.71-H*1.29),D.opacity*H,D.k,H)}f.visible=O,O&&(U.needsUpdate=z.needsUpdate=A.needsUpdate=!0)}function S(){d.forEach(M=>M.life=0),h.attributes.spec.array.fill(0),h.attributes.spec.needsUpdate=!0,x.attributes.fade.array.fill(0),x.attributes.fade.needsUpdate=!0,_.clear(),y=v=b=0}return{update:T,clear:S,contact:C,fall:c}}var f_=`
 attribute vec4 info;
 varying vec4 track;
 void main(){
  track=info;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,p_=`
 varying vec4 track;
 uniform float isProbe;
 void main(){
  if(isProbe>.5)discard;
  float edge=abs(track.x);
  float aa=clamp(fwidth(edge)*.78,.01,.44);
  float fade=(1.-smoothstep(.93-aa,1.+aa,edge))*smoothstep(-.4,.74,track.w)*(1.-smoothstep(41.,58.,track.w));
  vec3 c=mix(vec3(.019,1.02,1.65),vec3(1.71,.73,.027),max(0.,track.z));
  c=mix(c,vec3(2.,.058,.026),max(0.,-track.z));
  float dashed=abs(fract((track.y+edge*.72)/8.)-.5);
  float arrow=1.-smoothstep(.052,.11,dashed);
  float rim=1.-smoothstep(.04,.099+aa,abs(edge-.806));
  gl_FragColor=vec4(c*(.55+.81*rim+arrow),fade*(.54+.35*rim+.26*arrow));
 }`;function t0(n,e){let t=new ft(new Float32Array(354),3).setUsage(Dr),i=new ft(new Float32Array(472),4).setUsage(Dr),s=[];for(let d=0;d<58;d++){let h=d*2;s.push(h,h+1,h+2,h+2,h+1,h+3)}let r=new mt;r.setAttribute("position",t),r.setAttribute("info",i),r.setIndex(s);let a=Ze(n.scene,r,et(e,f_,p_,{},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),!1,!1);a.frustumCulled=!1,a.renderOrder=4,a.visible=!1;let o=ne(),c=0;function l(d,h,u,f,m,x,g){for(let p=0;p<2;p++){let v=p*2-1;xn(n.t,h,u+v*.395,f+.078,o,!f),t.setXYZ(d*2+p,o.x,o.y,o.z),i.setXYZW(d*2+p,v,h,m?-1:x>0?1:0,g)}c=d+1}return function(h,u,f){if(a.visible=!1,!!h&&(c=0,h.trace(u,f,l),!(c<2))){if(c<59)for(let m=c*2;m<118;m++)t.setXYZ(m,o.x,o.y,o.z),i.setXYZW(m,1,0,0,59);t.needsUpdate=i.needsUpdate=!0,a.visible=!0}}}var{abs:wl,sin:n0,cos:mA,min:jd,max:Qi,ceil:gA,round:jr,exp:xA,PI:vA}=Math;function m_(){let n=new Map,e=new Set,t=!1;return{get:(s,r)=>(n.has(s)||n.set(s,r().catch(async a=>{if(t||location.protocol==="file:"||(await new Promise(o=>setTimeout(o,370)),t))throw a;return r()}).then(a=>(t?a.dispose():e.add(a),a)).catch(a=>{throw n.delete(s),a})),n.get(s)),resetGPU(){for(let s of e)s.dispose()},dispose(){t=!0;for(let s of e)s.dispose();e.clear(),n.clear()}}}function i0(n){if(n.done&&n.over>0){let e=Math.min(3.35,n.over),t=n.s+Math.min(96,n.v*(1-Math.exp(-e*.73))/.73);return{...n,s:t,v:n.v*Math.exp(-e*1.1),turn:n.turn*Math.exp(-e*6),dx:0,spin:n.spin+(t-n.s)/.345,braking:!0}}return n}function g_(n){return{s:[34,34,41,43,38,34,48,42,40,67,45,43,50,53,49,42][n.index],x:1.75,air:0,v:0,dx:0}}var Ml=class{constructor(e,t,i){this.canvas=e,this.lang=t,this.opts=i,this.live=!0,this.token=0,this.supportsMotion=!i.reduced,this.r=new sl({canvas:e,powerPreference:"high-performance",alpha:!1,antialias:!1,preserveDrawingBuffer:!1,stencil:!1}),this.r.info.autoReset=!1,this.L=Ip(),this.dash=Qm(),this.L.dashMap.value=this.dash.map,this.optics=new _l(this.r,this.L,i.reduced),this.assets=m_(),this.camera=new Xt(54,16/9,.055,3500),this.rig=hm(),this.maps={},this.width=0,this.height=0,this.cars=[],this.close=[],this.frames=[],this.display=[],this.simClock=0,this.dpr=1,this.draws=0,this.mobile=matchMedia("(pointer:coarse)").matches,this.autoQuality=this.mobile?1:2,this.frameTime=16,this.good=0,this.slow=0,this.grace=81,this.quality=-1,this.r.debug.onShaderError=(s,r,a,o)=>{let c=[s.getProgramInfoLog(r),s.getShaderInfoLog(a),s.getShaderInfoLog(o)].filter(Boolean).join(`
`);this.shaderError=new Error(c||"WebGL program failure")}}resize(e,t,i=window.devicePixelRatio||1){e=Qi(2,e),t=Qi(2,t);let s=this.opts.quality<0?this.autoQuality:this.opts.quality,r=[747e3,156e4,3134e3,8294400][s],a=jd([1,1.52,1.96,3][s],s===3?Qi(i,1.58):i,Math.sqrt(r/(e*t)),this.r.capabilities.maxTextureSize/Qi(e,t));e===this.width&&t===this.height&&a===this.scale&&s===this.quality||(this.width=e,this.height=t,this.dpr=i,this.quality=s,this.scale=a,this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.layout=e/t<1.08?"portrait":t<488||e<818?"short":"wide",this.optics.size(jr(e*a),jr(t*a),s),this.grace=Qi(this.grace,42))}auto(e,t){if(!(this.opts.quality>=0||!t||e<.003)){if(this.grace>0){this.grace-=e>.069?4:1;return}this.frameTime=Et(this.frameTime,e*1e3,.034),this.slow=this.frameTime>29?this.slow+(this.frameTime>62?6:1):Qi(0,this.slow-2),this.good=this.frameTime<17.5?this.good+1:0,this.slow>66&&this.autoQuality>0?(this.autoQuality--,this.slow=this.good=0,this.frameTime=17,this.resize(this.width,this.height,this.dpr)):this.good>400&&this.autoQuality<(this.mobile?1:2)&&(this.autoQuality++,this.slow=this.good=0,this.resize(this.width,this.height,this.dpr))}}async textures(e,t){let i=["interior","asphalt","rock","sky"+e.world];e.world!==2&&i.push(e.world===1?"sand":"cliff"),await Promise.all(i.map(async s=>{let r=await this.assets.get(s,()=>Up(s+".webp",this.r));this.live&&(this.maps[s]=r),t?.()}))}model(e,t=!1){return e===7&&(e=0),this.assets.get("car"+e+(t?"L":"F"),()=>Rm(e,t))}detach(){this.close.forEach(e=>e?.dispose()),this.close.length=0,this.cars.forEach(e=>e.dispose()),this.cars.length=0,this.ghost?.dispose(),this.ghost=null}async load(e,{grid:t=!0,force:i=!1,progress:s}={}){let r=++this.token,a=e.track,o=t?e.list:[e.player],c=o.length+(a.world===2?4:5)+(t&&e.ghost?1:0),l=0,d=()=>{this.live&&r===this.token&&s?.(++l,c)},h=async(m,x)=>{let g=await this.model(m,x);return d(),g};s?.(l,c);let u=await Promise.all([this.textures(a,d),...o.map(m=>h(m.model,!!m.id)),t&&e.ghost?h(Dt[e.ghost.record.model]?e.ghost.record.model:e.player.model,!0):null]);if(!this.live||r!==this.token)return!1;this.detach(),i||!this.world||this.world.t.index!==a.index||this.world.t.heading[170]!==a.heading[170]||this.world.t.pads[0].x!==a.pads[0].x?(this.world?.dispose(),this.world=cm(a,this.L,this.maps,this.lang),this.world.fx=e0(this.world.scene,this.L,a,this.opts.reduced),this.optics.grade.uniforms.exposure.value=this.world.env.exp):this.world.fx.clear();let{scene:f}=this.world;for(let[m,x]of o.entries()){let g=gl(u[1+m],this.L,this.maps,Yi[x.color][0],!1,x.model);f.add(g.container),this.cars.push(g)}return t&&e.ghost&&(this.ghost=gl(u.at(-1),this.L,this.maps,Yi[0][0],!0,Dt[e.ghost.record.model]?e.ghost.record.model:e.player.model),f.add(this.ghost.container)),this.L.haveEnv.value=0,this.L.startLight.value=0,this.optics.grade.uniforms.fade.value=1,this.ride(e.player.color,this.opts.stripe),this.rig.prev=-3e3,this.grace=55,this.world.fx.clear(),this.pack=e,this.grid=t,t&&e.race&&this.quality>=2&&!navigator.connection?.saveData&&this.upgrade(),!0}async upgrade(e=0){let t=this.token;if(!this.pack?.race||!this.grid)return;let i=e?[e]:[2,1,3,4,5];for(let s of i){if(!this.live||this.token!==t)return;if(this.close[s])continue;let r=this.pack.list[s];try{let a=await this.model(r.model,!1);if(!this.live||this.token!==t||this.close[s])continue;let o=gl(a,this.L,this.maps,Yi[r.color][0],!1,r.model);o.container.visible=!1,this.world.scene.add(o.container),this.close[s]=o,this.redraw=!0}catch{}}}ride(e,t){if(!this.cars[0])return;let i=this.cars[0].uniforms;i.paint.value.set(Yi[e][0]),i.livery.value=[0,.37,1][t]||0}releaseContext(){let e=new Set,t=i=>{!i||e.has(i)||(e.add(i),i.dispose())};this.optics.dispose(),this.optics.landScene=null,this.world?.scene.traverse(i=>{if(t(i.geometry),i.isInstancedMesh&&t(i),!!i.material){for(let s of[i.material].flat())if(!(!s||e.has(s))){for(let r of Object.values(s.uniforms||{})){let a=r.value;a?.isTexture&&!a.isRenderTargetTexture&&!a.isDepthTexture&&t(a)}t(s)}}}),this.assets.resetGPU(),this.dash.dispose()}snap(){let e=this.rig;e.prev=-3e4,e.bump=0,e.mode=-1,this.L.haveEnv.value=0}impulse(e=1){this.rig.bump=jd(2,Qi(e,this.rig.bump))}draw(e,t,i,s={}){if(!this.live||!this.world||!this.cars[0])return;let{camera:r,L:a,world:o,rig:c,cars:l,r:d,opts:h,pack:u}=this,{scene:f,t:m}=o;r.userData.shifted&&(r.updateProjectionMatrix(),r.userData.shifted=!1);let x=e==="garage",g=e==="photo",p=e==="finish",v=e==="count",y=s.mode??h.view,b=h.reduced,_=s.poses||u.list,w=s.follow||0,C=x||g&&s.garage,T=C?[{...g_(m),...s.rev}]:_,S=y===3&&!x&&!p&&!g&&!s.rear,M=0,k;a.reduced.value=Number(b),a.lightClock.value=b?0:t,o.fx.fall&&(o.fx.fall.visible=!b),o.terrain?.animate?.(a.lightClock.value),a.showcase.value=C||p?1:g?.56:0,f.userData.boards.visible=!C;for(let L of a.carsOnRoad.value)L.set(0,0,0,0);this.display.length=0;let B=g||this.quality>=2,I=0,O=18;if(B&&!g&&this.quality===2)for(let L=1;L<l.length;L++){let D=T[L];if(!D)continue;let H=Math.hypot(D.s-T[w].s,D.x-T[w].x);H<O&&(I=L,O=H)}let U=l[w];for(let L=0;L<l.length;L++){let D=T[L],H=this.close[L],X=l[L];if(H&&(H.container.visible=!1),X.container.visible=!1,!D||wl(D.s-T[w].s)>355||L!==w&&D.respawn>.13)continue;H&&(L===w||B&&(L===I||(g||this.quality===3)&&wl(D.s-T[w].s)<21))&&(X=H),L===w&&(U=X);let te=i0(D);X.container.visible=!0;let de=Md(X,m,{...te,pov:S&&L===w},L===w?a:null);if(L===w&&(k=de),te.respawn){let be=.95-te.respawn;(te.missed==="gap"||wl(te.x)>11.55)&&(X.root.position.y-=12*be*be,X.root.rotation.z+=Math.sign(te.x)*be*.42)}this.frames[L]=de,!te.air&&!te.respawn&&(a.carsOnRoad.value[L].set(te.s,te.x,-X.root.rotation.y,te.braking?2:1),a.axles.value[L].copy(X.axles),this.quality>0&&(X.footprint.visible=!1)),this.display.push(te)}let A=i0(T[w]);if(s.tape&&!o.line&&(o.line=t0(o,a)),o.line?.(s.tape,t,w),this.optics.mirrorCar=S?U:null,S&&this.dash.update(m,A,t),this.ghost){let L=!!u.ghost.active&&!g&&!p&&wl(A.s-u.ghost.data.s)>.8;this.ghost.container.visible=L,L&&Md(this.ghost,m,u.ghost.data)}if(C||g)um(r,c,k,this.layout,s.drawer,h.reduced||s.freeze?0:n0(t*.24),g),a.speed.value=0;else if(p){let L=.81+n0(t*.61)*.206;hl(r,k,L,1.42,7.27*(r.aspect<1?1.42:1),.48,r.aspect<1?0:-1.72),r.fov=r.aspect<1?51:39,r.updateProjectionMatrix(),a.speed.value=0}else if(e==="replay"&&y===4?fm(r,m,A,k):M=dm(r,c,m,A,k,U,y,s.rear,t,i,b),v&&!S&&y<2&&!b&&!s.rear){let L=Je(0,2.55,s.left),D=Oe(1.24-r.aspect,0,1),H=k.p.clone().addScaledVector(k.u,1.28).addScaledVector(k.f,-5.17-D*3.35).addScaledVector(k.right,-2.36+D*.87),X=r.quaternion.clone();r.position.lerp(H,L);let te=k.p.clone().addScaledVector(k.u,.92);r.lookAt(te),r.quaternion.slerp(X,1-L),r.fov=Et(r.fov,42+Oe(1.38-r.aspect,0,1)*18,L),r.updateProjectionMatrix()}r.updateMatrixWorld();let z=A.respawn>0?Oe((A.respawn-.12)*2,0,1):1;if(this.optics.grade.uniforms.fade.value=z,this.optics.grade.uniforms.reduceMotion.value=Number(b),this.optics.glare=b?.26:1,!C&&!g&&!p&&o.fx.update(i,this.display,this.canvas.height),this.optics.r.info.reset(),this.optics.draw(f,r,i,t,M,x||g||p),this.shaderError)throw this.shaderError;this.draws++}async capture(e){let{optics:t,camera:i}=this,s=this.width,r=this.height,a=this.mobile?Math.max(3264e3,s*r*this.scale**2):8294400,o=jd((this.mobile?2732:3840)/Qi(s,r),Math.sqrt(a/(s*r)),this.r.capabilities.maxTextureSize/Qi(s,r));try{return t.size(jr(s*o),jr(r*o),this.mobile?Math.max(1,this.quality):3),e(),await new Promise((c,l)=>this.canvas.toBlob(d=>d?c(d):l(Error("No pixels")),"image/jpeg",.965))}finally{t.size(jr(s*this.scale),jr(r*this.scale),this.quality),e()}}dispose(){this.live=!1,this.token++,this.detach(),this.world?.dispose(),this.optics.dispose(),this.assets.dispose(),this.dash.dispose(),this.r.dispose(),this.r.getContext().isContextLost()||this.r.forceContextLoss()}};var{abs:s0,min:_A,max:r0}=Math,a0={arrowleft:"left",a:"left",q:"left",arrowright:"right",d:"right",arrowdown:"brake"," ":"brake",s:"brake",arrowup:"gas",w:"gas",z:"gas",b:"rear"},Xd={r:"retry",p:"pause",c:"recover",v:"camera",f:"photo",escape:"back"},x_=n=>s0(n)<.14?0:Math.sign(n)*Math.pow((s0(n)-.14)/.86,1.3),Sl=class{constructor(e){this.g=e,this.held=new Set,this.stick=0,this.pointers=new Map,this.orbit=new Map,this.events=new AbortController,this.buttons=new Set;let t=(o,c,l,d={})=>o.addEventListener(c,l,{...d,signal:this.events.signal}),{hud:i,el:s}=e;for(let[o,c]of[[i.brake,"brake"],[i.gas,"gas"],[i.glance,"rear"]]){let l=d=>{this.pointers.delete(d.pointerId),[...this.pointers.values()].some(h=>h.b===o)||o.classList.remove("is-pressed")};t(o,"pointerdown",d=>{i.el.hidden||(d.preventDefault(),o.setPointerCapture(d.pointerId),o.classList.add("is-pressed"),this.pointers.set(d.pointerId,{b:o,key:c}))});for(let d of["pointercancel","lostpointercapture","pointerup"])t(o,d,l)}t(window,"keydown",o=>this.down(o)),t(window,"keyup",o=>this.held.delete(o.key.toLowerCase())),t(window,"blur",()=>this.idle()),t(window,"pagehide",()=>{this.idle(),e.persist()}),t(document,"visibilitychange",()=>{document.hidden&&this.idle()}),t(window,"orientationchange",()=>this.release()),t(s,"contextmenu",o=>{o.target.closest("a")||o.preventDefault()});let r=e.canvas,a=()=>e.state==="photo"||e.state==="lobby"&&(!e.panel||e.panel==="custom");t(r,"pointerdown",o=>{!a()||o.button!==0||(o.preventDefault(),r.setPointerCapture(o.pointerId),this.orbit.set(o.pointerId,[o.clientX,o.clientY]),e.heldOrbit=!0,this.lastPinch=0)}),t(r,"pointermove",o=>{let c=this.orbit.get(o.pointerId);if(!c||!a())return;let l=o.clientX,d=o.clientY;if(this.orbit.set(o.pointerId,[l,d]),this.orbit.size>1){let[[h,u],[f,m]]=this.orbit.values(),x=Math.hypot(h-f,u-m);this.lastPinch&&e.zoom((x-this.lastPinch)*.017),this.lastPinch=x}else{let h=e.stage.rig;h.orbit-=(l-c[0])*5.6/r0(475,r.clientWidth),h.sky=Oe(h.sky+(d-c[1])*6.48/r0(385,r.clientHeight),.32,e.state==="photo"?9.5:3.85)}e.dirty=!0});for(let o of["pointerup","pointercancel","lostpointercapture"])t(r,o,c=>{this.orbit.delete(c.pointerId),this.lastPinch=0});t(r,"wheel",o=>{e.state==="photo"&&(o.preventDefault(),e.zoom(-o.deltaY*.0067))},{passive:!1}),t(s,"click",o=>{let c=o.target.closest("[data-cr]");!c||c.disabled||!s.contains(c)||(o.detail>0&&c.blur(),e.action(c.dataset.cr))}),t(s,"input",o=>{o.target.matches("[data-scrub]")&&e.state==="replay"&&(e.at=+o.target.value,e.dirty=!0,e.stage.world.fx.clear(),e.stage.snap())})}idle(){this.release();let e=this.g;e.state==="drive"||e.state==="count"?e.action("pause"):e.state==="replay"&&!e.frozen&&e.action("freeze"),e.endPreview(),e.audio.silence()}release(){this.held.clear(),this.orbit.clear(),this.g.hud.stick.reset(),this.stick=0;for(let[e,t]of this.pointers)t.b.classList.remove("is-pressed"),t.b.hasPointerCapture(e)&&t.b.releasePointerCapture(e);this.pointers.clear()}down(e){let t=this.g;if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented||t.dead||t.busy||document.querySelector("dialog[open]"))return;let i=e.target,s=e.key.toLowerCase();if(i?.matches?.("input,textarea,select,[contenteditable=true]")&&s!=="escape"||(s===" "||s==="enter")&&i?.closest?.("button,a"))return;let r=t.state==="drive"||t.state==="count",a;if(r&&a0[s]){e.preventDefault(),this.held.add(s);return}if(!e.repeat){if(s==="escape")a="back";else{if(t.panel)return;t.state==="lobby"?((s===" "||s==="enter")&&(a=t.h.checkpoint?"continue":"start"),(s==="arrowleft"||s==="arrowright")&&(a="car/"+(s==="arrowright"?1:-1)),s==="f"&&(a="photo")):t.state==="finish"?s==="enter"?a=t.report.over?"lobby":t.h.duel?"retry":"next":s==="r"&&t.pack.mode!=="cup"?a="retry":s==="f"&&(a="photo"):t.state==="pause"&&(s==="enter"||s==="p"||s===" ")?a="resume":t.state==="replay"&&s===" "?a="freeze":t.state==="photo"&&s==="f"?a="back":(r||t.state==="pause"&&["r","c","f"].includes(s)||t.state==="replay"&&["v","f"].includes(s))&&(a=Xd[s])}a&&(e.preventDefault(),t.action(a))}}poll(){let e=this.g,t=null;try{t=Array.from(navigator.getGamepads?.()||[]).find(u=>u&&u.connected&&u.mapping==="standard")}catch{}let i=u=>t?.buttons[u]?.pressed,s=new Set;if(t&&document.hasFocus()&&!e.busy&&!document.querySelector("dialog[open]")){for(let f=0;f<t.buttons.length;f++)i(f)&&s.add(f);let u=f=>s.has(f)&&!this.buttons.has(f);u(1)&&e.state!=="drive"&&e.state!=="count"?e.action("back"):e.panel||(e.state==="lobby"?((u(0)||u(9))&&e.action(e.h.checkpoint?"continue":"start"),u(14)&&e.action("car/-1"),u(15)&&e.action("car/1")):e.state==="drive"||e.state==="count"?(u(9)&&e.action("pause"),u(3)&&e.action("camera"),u(2)&&e.action("recover")):e.state==="pause"&&(u(9)||u(0))?e.action("resume"):e.state==="finish"&&u(0)&&e.action(e.report.over?"lobby":e.h.duel?"retry":"next"))}this.buttons=s;let r=!!i(14),a=!!i(15),o=!!i(6)||!!i(1),c=!!i(4),l=!!i(7)||!!i(0);for(let u of this.held){let f=a0[u];f==="left"&&(r=!0),f==="right"&&(a=!0),f==="brake"&&(o=!0),f==="rear"&&(c=!0),f==="gas"&&(l=!0)}for(let{key:u}of this.pointers.values())u==="brake"&&(o=!0),u==="rear"&&(c=!0),u==="gas"&&(l=!0);let d=e.pack?.race&&!e.h.opts.auto,h=Oe(this.stick+x_(t?.axes?.[0]||0),-1,1);return Object.assign(e.axes,{left:r,right:a,brake:o,steer:h,rear:c,throttle:l,coast:d&&!l}),e.axes}dispose(){this.events.abort(),this.release()}};var{abs:o0,min:v_,max:Xr,sin:Yt,cos:Jd,PI:Ka,exp:l0,sqrt:Kd}=Math;function c0(n,e,t,i){let r=new Float32Array(89),a=new Float32Array(89),o=gn(i);for(let c=0;c<e;c++){let l=e===8?[0,1,1,0,1,0,0,1][c]:c%2,d=(.79+o()*.29)*(l===t?1:.27),h=c/e+(.5-o())*.013;for(let u=1;u<89;u++){let f=u*2*Ka*h+.145*u,m=1/(1+(u*.047)**1.37);r[u]+=Jd(f)*d*m,a[u]+=Yt(f)*d*m}}return n.createPeriodicWave(r,a)}var gi=[1480,3660,6710],b_=[[1.01,137,798,.53,.76],[1.13,112,564,.46,.91],[.89,155,933,.58,.67],[1.41,91,483,.26,1.14],[1.03,126,665,.56,.77],[.91,146,881,.81,.94],null,[.83,186,1012,.615,.54]];function y_(n,e){let s=n.createBuffer(1,36e3,24e3),r=s.getChannelData(0),a=2*Ka/36e3,o=Math.round(gi[e]/120*36e3/24e3);for(let c=0;c<36e3;c++){let l=c*a*o,d=Yt(c*a*5)*.084+Yt(l)*.063;r[c]=.123*Yt(l*6+d)+.089*Yt(l*12+Yt(l*3)*.07)+.053*Yt(l*19+d)+.022*Yt(l*31+.4*Yt(l*4))+.053*Yt(l*3)}return s}function __(n,e,t){if(Dt[e].ev)return y_(n,t);let i=gi[t],s=Dt[e].cyl,[r,a,o,c,l]=b_[e],d=t*.5,h=gn(14269+e*389+t*9167),u=24e3,f=Math.round(i/120*1.35),m=Math.round(u*f*120/i),x=m/(s*f),g=new Float32Array(m),p=new Float32Array(m),v=Array.from({length:s},(D,H)=>{let X=s===8?[0,1,1,0,1,0,0,1][H]:H%2;return(.77+.38*h())*(X===0?1:c)}),y=Array.from({length:s},()=>.131*(h()-.5)),b=(D,H)=>{let X=Math.floor(D),te=D-X;g[(X+m)%m]+=H*(1-te),g[(X+1+m)%m]+=H*te},_=f*s;for(let D=0;D<_;D++){let H=D%s,X=(.18-.078*d)*l,te=.113*Yt(2*Ka*D*5/_)+.09*Yt(2*Ka*D*9/_),de=(D+.45+te+y[H]+(h()-.5)*X)*x,be=v[H]*(.66+.6*h()),se=u*(.0028+73e-5*(H%3))*r;b(de,be),b(de+85e-5*u,-be*.41),b(de+se,be*.71),b(de+se*1.45,-be*.26),b(de+2.7*se,be*.33),p[Math.floor(de)%m]=be}let w=Float32Array.from(g,()=>h()*2-1),C=new Float32Array(m),T=0,S=0,M=0,k=0,B=0,I=l0(-1/(.61*x));for(let D=-Math.floor(m/3);D<m;D++){let H=(D+m)%m;k=k*I+p[H];let X=w[H]*l*(.059+.087*d)*(.11+k);T+=.35*(g[H]-T),B+=.69*(T-B),M+=.021*(B-M),S+=.66*(X-S),C[H]=B-M+S*.54+X*.34}let O=n.createBuffer(1,m,u),U=O.getChannelData(0);for(let[D,H,X]of[[a,1.15,1.4],[a*1.63,1.86,.89],[o*.55,2.4,.51],[o,2.7,.29+.26*d],[o*2.7,1.9,.13+.14*d],[3930,1.7,.075+.091*d]]){let te=2*Ka*D/u,de=Yt(te)/(2*H),be=1/(1+de),se=de*be,j=2*Jd(te)*be,ie=(de-1)*be,le=0,ge=0;for(let ae=-1200;ae<m;ae++){let Ee=se*(C[(ae+m)%m]-C[(ae+m-2)%m])+j*le+ie*ge;ge=le,le=Ee,ae>=0&&(U[ae]+=X*Ee)}}let A=0,z=0;for(let D=0;D<m;D++){let H=Math.tanh((U[D]+.066*C[D])*(5.6+2.5*d));U[D]=H,A+=H*H,z+=H}let L=.287/Xr(.1,Kd(A/m));for(let D=0;D<m;D++)U[D]=(U[D]-z/m)*L;return O}function w_(n,e,t){return e.map((i,s)=>{let r=n.createBufferSource(),a=n.createGain();return r.buffer=i,r.loop=!0,r.playbackRate.value=.9,a.gain.value=0,r.connect(a),a.connect(t),r.start(n.currentTime),{g:a.gain,loop:r}})}function Lt(n,e,t,i=.033){Number.isFinite(e)&&n.setTargetAtTime(e,t,i)}var El=class{constructor(e){this.api=e,this.armed=!1,this.running=!1,this.lastGear=1,this.fail=!1}arm(){if(!this.fail)try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e({latencyHint:"interactive"}),this.init()}this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.armed=!0}catch{this.fail=!0,this.dispose()}}init(){let e=this.ctx;this.mix=e.createGain(),this.mix.gain.value=0;let t=e.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=9,t.ratio.value=5,t.attack.value=.005,t.release.value=.15;let i=e.createGain();i.gain.value=.4,this.mix.connect(t),t.connect(i),i.connect(e.destination);let s=e.createDelay(.3),r=e.createBiquadFilter(),a=e.createGain();s.delayTime.value=.089,r.type="lowpass",r.frequency.value=1700,a.gain.value=.12,this.mix.connect(s),s.connect(r),r.connect(a),a.connect(t),this.send=a;let o=gn(417),c=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=c.getChannelData(0);for(let d=0;d<l.length;d++)l[d]=o()*2-1;this.noise=c,this.engine=[];for(let d=0;d<Dt.length;d++){let h=Dt[d].cyl;this.engine.push([c0(e,h,0,923+d*15),c0(e,h,1,445+d*17)])}this.layers=[],this.activeModel=-1,this.voices=[0,1,2,3,4,5].map(d=>{let h=e.createGain(),u=e.createStereoPanner(),f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=970,f.Q.value=.71,h.gain.value=0,f.connect(h),h.connect(u),u.connect(this.mix);let m=[];for(let p=0;p<(d?1:2);p++){let v=e.createOscillator(),y=e.createGain(),b=e.createBiquadFilter();b.type="peaking",b.frequency.value=p?590:158,b.Q.value=1.6,b.gain.value=p?3:4,y.gain.value=d?p?.69:.96:p?.135:.187,v.setPeriodicWave(this.engine[0][p]),v.frequency.value=10,v.connect(b),b.connect(y),y.connect(f),v.start(),m.push(v)}let x=e.createOscillator(),g=e.createGain();return x.type="triangle",g.gain.value=d?.069:.056,x.frequency.value=70,x.connect(g),g.connect(f),x.start(),{volume:h,pan:u,banks:m,lp:f,sub:x,model:0}}),this.wind=this.bed(480,.45),this.tyres=this.bed(1080,1.3),this.motor=this.bed(280,1.91),this.whistle=this.bed(3310,9.3),this.rain=this.bed(3400,.64),this.edges=[this.bed(614,.81,-.95),this.bed(916,.74,.95)]}bed(e,t,i=0){let s=this.ctx,r=s.createBufferSource(),a=s.createBiquadFilter(),o=s.createGain();if(o.gain.value=0,r.buffer=this.noise,r.loop=!0,a.type="bandpass",a.frequency.value=e,a.Q.value=t,r.connect(a),a.connect(o),i){let c=s.createStereoPanner();c.pan.value=i,o.connect(c),c.connect(this.mix)}else o.connect(this.mix);return r.start(0,e*.028%1.9),{freq:a.frequency,g:o.gain}}ping(e=520,t=.14,i=.12,s=e,r=0){if(!this.ctx||!this.armed||this.api.muted?.())return;let a=this.ctx,o=a.createOscillator(),c=a.createGain(),l=a.currentTime+r;o.frequency.setValueAtTime(e,l),o.frequency.exponentialRampToValueAtTime(s,l+i),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(t,l+.006),c.gain.exponentialRampToValueAtTime(1e-4,l+i),o.connect(c),c.connect(this.mix),o.start(l),o.stop(l+i+.01)}burst(e=450,t=.4,i=.19,s=110,r=1.18,a=0){if(!this.ctx||!this.armed||this.api.muted?.())return;let o=this.ctx,c=o.createBufferSource(),l=o.createBiquadFilter(),d=o.createGain(),h=o.currentTime+a;l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(e,h),l.frequency.exponentialRampToValueAtTime(s,h+i*.81),d.gain.setValueAtTime(1e-4,h),d.gain.linearRampToValueAtTime(t,h+.011),d.gain.exponentialRampToValueAtTime(1e-4,h+i),c.buffer=this.noise,c.connect(l),l.connect(d),d.connect(this.mix),c.start(h),c.stop(h+i)}event(e){if(e==="count"&&this.ping(610,.32,.21),e==="go"&&(this.ping(1162,.36,.48),this.burst(260,.31,.38,1200)),e==="land"&&(this.burst(450,1.4,.29,72),this.ping(107,.33,.23,41)),e==="boost"&&(this.burst(416,1.08,.82,3720,.85),this.ping(166,.086,.37,430)),e==="check"&&(this.ping(950,.079,.12),this.ping(1290,.08,.19,1290,.065)),e==="finish")for(let[t,i]of[392,494,587,784].entries())this.ping(i,.24,.49,i,t*.084);["contact","gap","edge","bump"].includes(e)&&(this.ping(138,.4,.32,46),this.burst(1372,1.8,.34,138,.79))}silence(){this.ctx&&(Lt(this.mix.gain,0,this.ctx.currentTime,.018),this.running=!1)}preview(e,t){let i=[7470,6890,7850,5950,6400,7610,7050,8090][e],s=[1020,790,880,698,850,1020,580,1050][e]+41*Yt(t*27.3),r=h=>(h=Oe(h,0,1),h*h*(3-2*h)),a=(h,u,f)=>r((t-h)/u)*l0(-Xr(0,t-h-u)*f),o=.53*a(.16,.42,3.65)+a(1.33,.68,2.45),c=Oe(.19+(.81*a(.16,.27,14)+.82*a(1.33,.54,12)),.18,1),l=Math.round(s+o*(i-s)),d={s:0,x:0,dx:0,v:0,model:e,rpm:l,gear:1,throttle:c};this.play({track:{world:0},player:d,list:[d]},"preview",!1,1,t),(this.previewClock>t||!this.previewClock)&&(this.previewClock=0);for(let h of[.645,2.06,2.166])if(t>=h&&this.previewClock<h&&!Dt[e].ev){let u=e===3?.85:e===2?.42:.57;this.burst(808,u,.132,119,.74),this.ping(116,.128,.09,48)}return this.previewClock=t,{rpm:l,lean:o*.009*Yt(t*27),stroke:o*.0021*Jd(t*37)}}play(e,t,i,s,r){if(!this.ctx||!this.armed)return;let a=this.ctx,o=a.currentTime;if(this.api.muted?.()){this.running&&this.silence();return}this.running||(Lt(this.mix.gain,.82,o),this.running=!0);let{player:c,list:l,track:d}=e,h=t==="count",u=t==="finish",f=h?0:c.v,m=Oe(f/74,0,1.2),x=Oe(Math.sqrt(s),.57,1.32),g=u?Xr(0,1-r*1.52):1,p=c.throttle??(c.braking||c.air?.22:c.boost?1:.69);if(this.activeModel!==c.model){let y=c.model;if(this.layers[y]||(this.layers[y]=gi.map((b,_)=>__(a,y,_))),this.exhaust)for(let b of this.exhaust)Lt(b.g,0,o,.01),b.loop.stop(o+.075);this.exhaust=w_(a,this.layers[y],this.voices[0].lp),this.activeModel=y,this.lastGear=c.gear}Lt(this.send.gain,(d.world===2?.18:.092)*(i?.57:1),o);for(let y=0;y<this.voices.length;y++){let b=this.voices[y],_=l[y],w=y!==0;if(!_||_.respawn||_.done&&w){Lt(b.volume.gain,0,o,.017);continue}let C=_.s-c.s,T=_.x-c.x,S=Kd(C*C+T*T);if(S>75){Lt(b.volume.gain,0,o);continue}_.model!==b.model&&(b.model=_.model,b.banks.forEach((D,H)=>D.setPeriodicWave(this.engine[_.model][H])));let M=Dt[b.model],k=M.ev&&t!=="preview"?v_(8270,837+_.v*57):h?1420+250*Yt(r*6.37+y)+1410*Xr(0,Yt(r*4.82+y))**2:_.rpm,B=w?Oe(332/(332+(_.v-c.v)*C/Xr(3,S)),.74,1.35):1,I=Xr(7,k/120*B*x);b.banks.forEach((D,H)=>Lt(D.frequency,I*(1+H*.0022),o,.019));let O=w?M.cyl*.5:[2.5,2.966,3,1.98,3.015,2.01,2.95,2.985][_.model];Lt(b.sub.frequency,I*O,o,.02),Lt(b.pan.pan,w?Oe(T/(S*.52+1),-.94,.94):0,o);let U=w?1/(1+.0127*S*S):1,A=!M.ev&&_.shift>.064?.36:1;if(!w){let D=k<gi[1]?Oe((k-gi[0])/(gi[1]-gi[0]),0,1):1+Oe((k-gi[1])/(gi[2]-gi[1]),0,1);for(let H=0;H<3;H++){let X=Math.max(0,1-Math.abs(H-D)),te=this.exhaust[H];Lt(te.g,Kd(X),o,.025),Lt(te.loop.playbackRate,Oe(I*120/gi[H],.48,1.92),o,.016)}}let z=t==="preview"?.88*Oe((3.57-r)*3.2,0,1):1,L=(w?.179:(.46+p*.64)*z)*(M.ev?.46+.31*Oe(k/3600,0,1):1);Lt(b.lp.frequency,(830+k*(i?.27:.49))*M.pitch*(w?.47:1)*(.78+.36*p),o),Lt(b.volume.gain,L*U*A*g,o,.025)}if(!u&&c.gear!==this.lastGear){let y=c.gear>this.lastGear;!h&&!Dt[c.model].ev&&o0(c.gear-this.lastGear)===1&&(this.burst(285,.81,.19,73,.7),this.burst(1850,.38,.073,790,1.1,.022),y&&(this.burst(695,.56,.095,210,.67,.064),this.ping(97,.082,.084,50,.066),this.activeModel===3&&this.burst(852,.53,.067,175,.83,.112))),this.lastGear=c.gear}for(let y=0;y<2;y++){let b=y?1:-1,_=Oe((c.x*b-5.3)/5.7,0,1),w=c.air?0:d.world===2?.073:.031,C=.81+.12*Yt(c.s*.102+1.6*b)+.04*Yt(c.s*.356),T=(.142*m*m*C+m*(w+_*_*.167))*(i?.64:1);Lt(this.edges[y].g,g*T,o,.066),Lt(this.edges[y].freq,(445+m*(850+330*b)+_*814)*x,o,.078)}Lt(this.wind.g,m*m*(i?.151:.208)*g,o,.088),Lt(this.wind.freq,(328+m*652)*x,o);let v=Oe((o0(c.dx)-4.5)/9,0,1);Lt(this.tyres.g,c.air?0:g*(.096*m+(c.braking?.32:0)+v*.28),o,.047),Lt(this.tyres.freq,(1410+m*735+v*1740)*x,o),Lt(this.motor.g,(c.respawn?0:.265)*p*g*(t==="preview"?Oe((3.57-r)*3.2,0,1):1),o),Lt(this.motor.freq,(185+c.rpm*.076)*x,o),Lt(this.whistle.g,(c.boost?.167:.052*m)*g,o),Lt(this.whistle.freq,(830+c.rpm*.39)*x,o),Lt(this.rain.g,d.world===2?.118*g:0,o)}dispose(){this.armed=!1,this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}};var h0=`/* Chrono Rush runs in either a portal stage or the standalone player. */
body.played:has(.vx){background:#080c12}
body.played:has(.vx) #top{--page:#0d131d;--rule:#28303b;--forest:#f3f5f9;--detail:#e3e7ed;--tonal:#2c3440;--accent:#edf1f7;--on-accent:#101921;--hover:#ffc832;--surface:#141b25;color:#fafbfc;background:#0d131d}
body.played:has(.vx) #top .head{height:56px;width:min(95%,1780px)}
body.played:has(.vx) #top .brand{font-size:21px}
body.played:has(.vx) #top .pill{min-height:36px;font-size:14px}
body.played:has(.vx) #top .brand img{filter:brightness(1.48)}
body.played:has(.vx) .toolbar{padding:9px 0}
body.played:has(.vx) .toolbar .ctitle{font:800 17px/1 Outfit,system-ui}
body.played:has(.vx) .toolbar .round{height:40px;min-height:38px;min-width:40px;background:#141d2a;border-color:#263141;color:#f5f7fb}
body.played:has(.vx) .toolbar .round:hover{background:#324056}
body.played:has(.vx) .toolbar [data-do=expand]{color:#111820;background:#ffca3b}
body.played:has(.vx) .toolbar [data-do=expand]:hover{background:#ffdf75}
html:not(.in-game) body.played:has(.vx) .playarea{width:min(95%,1780px)}
body.played:has(.vx) .stage.is-full{background:#070b11;overflow:hidden}
body.played:has(.vx) .focusbar{background:#080d15}
body.played:has(.vx) #top select option{background:#0d131d;color:white}
.vx{
 --base:#080e17;--panel:#0b131ff5;--sun:#ffca3b;--white:#f5f7fa;--mute:#c3d0db;--frost:#ffffff31;--mint:#61f3dd;--sep:#c7dcff24;
 width:100%;height:min(1050px,calc(100dvh - 131px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)));min-height:396px;
 min-width:0;position:relative;overflow:hidden;isolation:isolate;container:vx/size;
 background:#080d15;color:var(--white);border-radius:16px;
 font:500 16px/1.26 Outfit,'Helvetica Neue',Arial,sans-serif;letter-spacing:-.01em;
 font-variant-numeric:tabular-nums;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;
 -webkit-tap-highlight-color:transparent;text-align:left;overscroll-behavior:contain;color-scheme:dark
}
.playarea:has(.matchline) .stage:not(.is-full) .vx{height:calc(100dvh - 189px)}
.stage.is-full .vx,.vx-standalone .vx{width:100%;height:100%;min-height:0;border-radius:0}
.vx *,.vx *::before,.vx *::after{box-sizing:border-box}
.vx :is(h1,h2,h3,p,strong,ul,ol,li){margin:0;padding:0;letter-spacing:inherit;color:inherit;font-family:inherit}
.vx [hidden]{display:none!important}
.vx svg{width:20px;height:20px;vertical-align:middle;flex-shrink:0}
.vx button{
 font:inherit;font-weight:650;font-size:15px;line-height:1.04;letter-spacing:inherit;display:inline-flex;
 justify-content:center;align-items:center;gap:8px;cursor:pointer;touch-action:manipulation;white-space:nowrap;
 min-width:0;min-height:40px;color:inherit;border:0;border-radius:0;background:transparent;padding:0;
 transition:background .16s ease,color .16s ease,filter .16s ease,transform .16s ease,border-color .16s ease
}
.vx button:focus-visible,.vx input:focus-visible,.vx a:focus-visible{outline:3px solid var(--sun);outline-offset:3px}
.vx button:active{scale:1;transform:translateY(1.6px);filter:brightness(.9)}
.vx .vx-circle,.vx .vx-outline{
 min-width:43px;min-height:43px;border:1px solid var(--frost);background:#101820ad;
 color:var(--white);border-radius:50px;box-shadow:0 3px 14px #0001;backdrop-filter:blur(14px)
}
.vx .vx-outline{padding:0 19px;min-height:49px;gap:10px;font-size:15px;border-radius:10px}
.vx .vx-primary{
 height:clamp(54px,7.7cqh,70px);gap:clamp(15px,3cqw,42px);border-radius:10px;
 background:var(--sun);color:#111417;box-shadow:0 5px 25px #ffae001a;
 padding:0 clamp(20px,2.1cqw,31px);
 font-size:clamp(18px,1.66cqw,25px);font-weight:850;letter-spacing:-.035em
}
.vx .vx-primary svg{width:23px;height:23px}
.vx .vx-restart{border-radius:11px;width:clamp(43px,6cqh,61px);height:clamp(54px,7.7cqh,70px)}
.vx .vx-outline svg{width:18px;height:18px}
@media (hover:hover){
 .vx :is(.vx-circle,.vx-outline,.vx-tab,.vx-level,.vx-tr,.vx-continue):hover{background:#334254cc;color:white;border-color:#8094a6}
 .vx .vx-primary:hover{background:#ffdf80;box-shadow:0 5px 36px #ffc23628}
 .vx :is(.vx-footlink,.vx-tablelink,.vx-carname,.vx-ghost):hover{color:var(--sun)}
 .vx .vx-color:hover{transform:translateY(-3px)}
 .vx .vx-scape:hover{border-color:white}
}
.vx .vx-scene,.vx-layer,.vx-lobby,.vx-hud,.vx-loading,.vx-veil,.vx-picture{
 position:absolute;inset:0;width:100%;height:100%;display:block
}
.vx .vx-scene{touch-action:none;outline:0}
.vx[data-mode=lobby] .vx-scene,.vx[data-mode=photo] .vx-scene{cursor:grab}
.vx .vx-scene:active{cursor:grabbing}
.vx-layer,.vx-hud,.vx-lobby,.vx-picture{pointer-events:none}
.vx-layer :is(button,input,a),.vx-hud :is(button,.vx-joy),.vx-veil,.vx-pane{pointer-events:auto}
.vx-layer{z-index:3;--pad:clamp(18px,3.8cqw,76px)}
.vx-layer[inert]{pointer-events:none}
.vx-lobby{
 background:linear-gradient(90deg,rgba(4,10,20,.965),rgba(8,15,26,.834) 16%,rgba(9,15,25,.48) 33%,rgba(8,13,22,.04) 56%,transparent 73%),
 linear-gradient(0deg,#050b15e8,rgba(7,12,22,.59) 12%,transparent 34%),linear-gradient(180deg,#07112863,transparent 17%);
 animation:vx-in .32s ease
}
.vx-top,.vx-footer,.vx-photofoot{position:absolute;left:var(--pad);right:var(--pad);display:flex;align-items:center;justify-content:space-between;gap:20px}
.vx-top{top:clamp(16px,4.87cqh,44px)}
.vx-tools,.vx-cta,.vx-paints,.vx-modes,.vx-medals,.vx-rivals,.vx-line,.vx-carhead,.vx-eyebrow,.vx-record,.vx-challenge{display:flex;align-items:center}
.vx-tools{gap:9px}
.vx-logo{display:flex;gap:.45em;align-items:center;line-height:.96;font-size:clamp(21px,2.14cqw,36px);text-transform:uppercase;letter-spacing:-.055em;font-style:italic;font-weight:950;white-space:nowrap}
.vx-logo>span{transform:skewX(-6deg)}
.vx-logo i,.vx-difficulty{display:inline-flex;transform:skewX(-24deg);width:.97em;height:.69em;position:relative}
.vx-logo i:after,.vx-logo i:before,.vx-logo i{background:linear-gradient(to right,#ffe794 22%,transparent 22% 37%,#ffd550 37% 59%,transparent 59% 74%,var(--sun) 74%)}
.vx-logo b{color:var(--sun);font-weight:950}
.vx-launcher{
 position:absolute;left:var(--pad);top:50%;transform:translateY(-48%);
 display:flex;flex-direction:column;align-items:start;gap:clamp(14px,3.08cqh,36px);max-width:45cqw
}
.vx-modes{gap:clamp(14px,1.69cqw,34px);border-bottom:1px solid #ecf1ff38;align-self:start;max-width:100%}
.vx .vx-tab{padding:0 0 11px;gap:7px;min-height:42px;font-size:clamp(14px,1.24cqw,19px);font-weight:620;position:relative;color:#c5cfdb;border-radius:0}
.vx .vx-modes .vx-tab:hover{background:transparent;color:var(--white)}
.vx .vx-tab svg{width:18px;height:18px}
.vx .vx-modes .vx-tab.is-on{color:var(--sun);font-weight:790}
.vx .vx-modes .vx-tab.is-on:after{content:'';position:absolute;inset:auto 0 -1px;height:3px;background:var(--sun);border-radius:2px}
.vx-heading{display:grid;gap:clamp(8px,1.59cqh,16px)}
.vx-eyebrow,.vx-challenge{font-size:clamp(12px,1.02cqw,17px);color:var(--sun);letter-spacing:.134em;gap:13px;font-weight:730;text-transform:uppercase}
.vx-eyebrow>span{font-size:.89em;color:#e3eaf3;letter-spacing:.11em}
.vx .vx-trackname{font-size:clamp(33px,5.1cqw,89px);font-weight:870;line-height:.99;letter-spacing:-.044em;word-spacing:.065em;text-wrap:balance;font-style:italic;transform:skewX(-3deg);text-shadow:0 3px 16px #0e162123}
.vx .vx-trackname.vx-long{font-size:clamp(34px,4.47cqw,82px)}
.vx-line,.vx-record,.vx-rivals,.vx-medals{gap:12px;font-size:clamp(14px,1.25cqw,19px);font-weight:520;letter-spacing:.003em;color:#e4ebf3}
.vx-line i,.vx-rivals i{width:3px;height:3px;background:#cbd8e7;border-radius:10px}
.vx-rivals svg{width:18px;height:18px;color:var(--sun)}
.vx .vx-level{min-height:33px;padding:0 9px 0 12px;border:1px solid var(--frost);border-radius:7px;gap:4px;font-size:14px;color:#fff;background:#182331ad}
.vx .vx-level svg{width:14px;height:14px;color:var(--sun)}
.vx .vx-medals{font-weight:700;gap:17px}
.vx-medals span{display:inline-flex;align-items:center;gap:6px}
.vx [data-medal]{width:.74em;height:.74em;display:inline-block;background:var(--sun);transform:rotate(45deg);border-radius:2px;border:2px solid #fff3}
.vx [data-medal="1"]{background:#c9d4df}.vx [data-medal="2"]{background:#c67847}
.vx-cta{gap:11px;flex-wrap:wrap}
.vx-cta .vx-outline{height:clamp(54px,7.7cqh,70px);font-size:clamp(14px,1.19cqw,19px)}
.vx .vx-record,.vx .vx-tablelink{font-size:14px;color:var(--mute)}
.vx .vx-record,.vx-launcher>.vx-tablelink{margin-top:-10px}
.vx .vx-ghost,.vx .vx-footlink{font-size:14px;color:var(--mute)}
.vx .vx-ghost svg,.vx-tablelink svg,.vx .vx-footlink svg{width:16px;height:16px}
.vx .vx-ghost[aria-pressed=true]{color:var(--mint)}
.vx .vx-continue{min-height:42px;border-radius:8px;padding:0 14px;color:#f5fafd;border:1px solid var(--sep);background:#111c2cce;font-size:14px}
.vx .vx-continue svg{width:17px;height:17px;color:var(--mint)}
.vx-footer{bottom:clamp(11px,3.25cqh,37px);justify-content:flex-start;gap:clamp(15px,2cqw,35px)}
.vx-hints{color:#d1dce7;font-size:14px;opacity:.81}
.vx-paintbar{position:absolute;right:var(--pad);bottom:clamp(21px,4.68cqh,56px)}
.vx-cardata{display:grid;justify-items:end;gap:10px}
.vx-carhead{gap:21px;justify-content:space-between;width:100%}
.vx-carhead .vx-circle{min-width:39px;min-height:39px}
.vx .vx-carname{display:grid;gap:5px;line-height:1.05;justify-items:center;min-width:130px;text-align:center;flex:1}
.vx-carname small,.vx-spec span,.vx-palette>span{font-size:12px;color:#cfdae5;font-weight:620;letter-spacing:.105em;text-transform:uppercase}
.vx .vx-carname strong{font-size:clamp(22px,2.05cqw,36px);font-weight:820;letter-spacing:-.027em}
.vx .vx-carname svg{width:.58em;height:.58em;margin-left:.1em;opacity:.75}
.vx-paints{justify-content:space-between;gap:4px}
.vx .vx-color{position:relative;padding:0;min-width:32px;min-height:38px;width:clamp(32px,2.6cqw,44px)}
.vx .vx-color i{width:22px;height:22px;border-radius:50%;display:block;background:radial-gradient(ellipse at 38% 12%,#fffc,#fff3 26%,transparent 55%,#0007 92%),var(--swatch);border:1px solid #fff5}
.vx .vx-color[aria-pressed=true] i{box-shadow:0 0 0 3px #10141a,0 0 0 5px var(--white)}
.vx-loading{z-index:6;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:18px;background:radial-gradient(ellipse at 58% 29%,#1d3344,#0a1422 45%,#080d13 72%);background-size:cover;background-position:center}
.vx-loading>span{font-size:14px;color:#e4ecf8;font-variant-numeric:tabular-nums}
.vx-loading .vx-logo{font-size:clamp(28px,4cqw,63px)}
.vx-loading.vx-measured>i:after{animation:none;width:100%;transform-origin:0 50%;transform:scaleX(var(--ready,0));transition:transform .19s ease-out}
.vx-loading>i{width:min(300px,50%);height:3px;overflow:hidden;position:relative;background:var(--sep);border-radius:2px}
.vx-loading>i:after{content:'';height:100%;width:48%;background:var(--sun);position:absolute;animation:vx-line 1.14s ease-in-out infinite}
.vx-toast{position:absolute;left:50%;bottom:14%;transform:translateX(-50%);background:#060d19eb;color:white;font-size:15px;border:1px solid var(--frost);border-radius:10px;padding:10px 20px;z-index:6;pointer-events:none}
@keyframes vx-line{from{transform:translateX(-100%)}to{transform:translateX(215%)}}
@keyframes vx-in{from{opacity:0}to{opacity:1}}
/* Garages and event sheets stay scrollable at compact heights. */
.vx-veil{
 display:flex;align-items:center;justify-content:center;padding:clamp(12px,3cqh,44px);
 background:linear-gradient(125deg,#040915ba,#0513248c);backdrop-filter:blur(8px);animation:vx-in .22s ease
}
.vx-pane{
 width:min(600px,97%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;
 background:var(--panel);border:1px solid var(--sep);border-radius:20px;
 box-shadow:0 12px 52px #0004;--inner:clamp(17px,2.38cqw,38px)
}
.vx-panehead,.vx-pane footer{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-shrink:0;padding:clamp(13px,2.75cqh,26px) var(--inner)}
.vx-panehead{border-bottom:1px solid var(--sep)}
.vx-panehead .vx-circle{background:#ffffff09;min-width:40px;min-height:40px}
.vx .vx-panehead h2{font-size:clamp(25px,2.82cqw,48px);font-weight:850;font-style:italic;letter-spacing:-.043em;line-height:1.04}
.vx .vx-pane h3{font-size:19px;font-weight:720;letter-spacing:-.012em}
.vx .vx-pane p{color:#c7d4e0;font-size:15px;line-height:1.44}
.vx .vx-pane a{color:var(--sun);text-decoration:underline;text-underline-offset:3px}
.vx-flow{
 padding:clamp(15px,3.3cqh,32px) var(--inner);display:flex;flex-direction:column;gap:clamp(14px,2.57cqh,25px);
 overflow:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-color:#50687e transparent;scrollbar-width:thin
}
.vx-flow>*{flex-shrink:0;min-width:0}
.vx-pane footer{border-top:1px solid var(--sep)}
.vx-pane footer .vx-primary,.vx-paused .vx-primary{height:clamp(46px,6.8cqh,58px);font-size:18px;gap:14px}
.vx-side{justify-content:flex-start;background:linear-gradient(90deg,#05091054,transparent);backdrop-filter:none;padding:clamp(15px,3cqh,52px) var(--pad)}
.vx-side .vx-pane{width:clamp(344px,34cqw,536px);max-width:100%;backdrop-filter:blur(16px);background:#080f1cec;--inner:clamp(19px,2.12cqw,36px)}
.vx-garage{pointer-events:none}
.vx-garage .vx-pane{pointer-events:auto}
.vx-side .vx-pane footer>.vx-primary{flex:1}
.vx-side .vx-pane .vx-carhead{gap:7px}
.vx-pane .vx-paints{margin:8px 0 0;gap:1px}
.vx-pane .vx-color{min-width:22px;max-width:38px;flex:1}
.vx-pane .vx-color i{width:20px;height:20px}
.vx-specs,.vx-selectrow,.vx-help,.vx-keys,.vx-paused{display:grid;gap:12px}
.vx-spec{display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:5px}
.vx-spec strong{font-size:16px}
.vx-spec i{grid-column:span 2;background:#283343;height:4px;overflow:hidden;border-radius:4px}
.vx-spec b{height:100%;background:var(--sun);display:block}
.vx-selectrow{gap:8px;font-size:15px;font-weight:630}
.vx-pills{display:flex;gap:4px;max-width:100%;flex-wrap:wrap}
.vx .vx-pills .vx-tab{flex:1;min-height:38px;padding:4px 11px;font-size:14px;background:#1a2534;border:1px solid #ffffff0f;border-radius:8px}
.vx .vx-pills .vx-tab.is-on{color:#10161b;background:var(--sun);font-weight:720}
.vx .vx-pills .vx-tab:hover{border-color:var(--sun)}
.vx .vx-res{font-size:13px;color:var(--mute)}
.vx-options .vx-flow{gap:15px}
.vx-catalog .vx-pane{width:min(812px,96%)}
.vx-catalog .vx-flow{gap:14px}
.vx-areas{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.vx .vx-scape{height:clamp(68px,13.4cqh,142px);position:relative;overflow:hidden;border-radius:11px;align-items:end;justify-content:start;padding:12px;font-size:clamp(14px,1.53cqw,20px);font-weight:730;border:2px solid #aeb9cd30;isolation:isolate}
.vx-scape img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover}
.vx-scape:before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,#020812f2,#0911231f 85%)}
.vx .vx-scape[aria-pressed=true]{border-color:var(--sun);color:var(--sun)}
.vx-tracks{display:grid;gap:8px}
.vx .vx-tr{display:grid;grid-template-columns:32px 1.9fr .91fr .76fr 18px;gap:14px;padding:10px clamp(8px,1.3cqw,22px);width:100%;text-align:left;align-items:center;border:1px solid var(--sep);background:#ffffff06;border-radius:10px;justify-content:start;line-height:1.23}
.vx .vx-tr.is-on{background:#ffcf420f;border-color:#ffc43978}
.vx-tr em,.vx-tr strong{font-size:16px;font-weight:700;font-style:normal;text-align:right}
.vx-tr em{font-size:18px;opacity:.6;text-align:left}
.vx-tr.is-on em,.vx-tr.is-on strong{color:var(--sun);opacity:1}
.vx-tr b{font-size:clamp(16px,1.6cqw,23px);font-weight:750;white-space:normal}
.vx-tr span{font-size:13px;color:#c5d3e2;display:flex;align-items:center;gap:8px;font-weight:500;line-height:1.1;margin-top:5px}
.vx-difficulty{gap:3px;height:10px;width:19px}
.vx-difficulty b{background:#eef1f747;flex:1}
.vx-difficulty b.vx-lit{background:var(--sun)}
.vx .vx-plot{width:100%;height:clamp(41px,8cqh,76px);color:var(--mute)}
.vx-catalog .vx-pane footer p{font-size:14px;max-width:44ch}
.vx-keys{gap:5px;padding:11px 0;border-block:1px solid var(--sep)}
.vx-keys>div{display:flex;align-items:center;gap:16px;min-height:29px;font-size:15px}
.vx-keys kbd,.vx-pc span{display:inline-grid;place-items:center;min-width:46px;height:26px;border:1px solid var(--sep);background:#fff1;border-radius:6px;color:#ffeeaf;font:700 14px Outfit,system-ui}
.vx-help .vx-logo{margin-bottom:8px}
.vx-paused{gap:8px;grid-template-columns:1fr}
.vx-paused .vx-outline{min-height:42px}
.vx-paused .vx-outline svg{color:#dfebf7}
.vx-paused button{justify-content:space-between}
.vx .vx-end .vx-pane{width:clamp(370px,39cqw,592px)}
.vx-end .vx-flow{gap:clamp(10px,1.93cqh,24px)}
.vx-end .vx-cta{flex:1}
.vx-end .vx-cta .vx-primary{flex:1;padding:0 13px;gap:11px}
.vx-end .vx-tablelink{justify-content:flex-start}
.vx-results{list-style:none;display:grid;gap:2px}
.vx .vx-results li{border-radius:7px;padding:0 13px;min-height:clamp(32px,5cqh,48px);display:grid;align-items:center;grid-template-columns:29px 1fr 1.24fr auto;gap:10px;background:#f0f9ff08;font-weight:640;font-size:16px}
.vx .vx-results li.is-you{color:#0d141a;background:var(--sun)}
.vx-results li b,.vx-results li small{opacity:.79}
.vx-results li small svg{width:15px;height:15px}
.vx-results li small{font-size:13px}
.vx-resulttime{font-size:clamp(28px,3.3cqw,52px);font-weight:830;letter-spacing:-.039em;display:flex;align-items:center;gap:16px}
.vx-resulttime small{color:var(--mint);letter-spacing:0;font:650 13px/1.1 Outfit,sans-serif}
.vx-stats{display:flex;gap:21px;color:var(--mute)}
.vx-picture{background:linear-gradient(180deg,#0409135c,transparent 21%,transparent 79%,#04091483)}
.vx-picture .vx-primary{height:48px;gap:10px;font-size:16px}
.vx-photofoot,.vx-scrub{bottom:clamp(16px,4.87cqh,44px)}
.vx-photofoot>span{padding:9px 16px;border-radius:24px;background:#0d1523a6;font-size:14px}
.vx-scrub{position:absolute;display:flex;gap:12px;align-items:center;left:var(--pad);right:var(--pad);padding:11px 15px;border:1px solid var(--frost);border-radius:13px;backdrop-filter:blur(14px);background:#050e1acc;pointer-events:auto}
.vx-scrub input{flex:1;width:40px;accent-color:var(--sun);touch-action:none;height:34px}
.vx-scrub .vx-outline{min-height:40px}
.vx .vx-rate{width:58px;font-size:16px}
.vx-playhead{font-size:17px;font-weight:700}

/* Race instrumentation */
.vx-hud{--margin:clamp(13px,2.4cqw,42px);--stick-size:clamp(90px,18.3cqh,143px);--stick-accent:#ffcc47;background:linear-gradient(180deg,#07101e54,transparent 23%,transparent 73%,#090f1d66);touch-action:none}
.vx-navi,.vx-switches,.vx-map,.vx-next,.vx-event,.vx-startlights,.vx-tach,.vx-pc,.vx-joy,.vx-pedals,.vx-glance{position:absolute}
.vx-bar{height:4px;position:absolute;inset:0 0 auto;background:#050a1333}
.vx-bar i,.vx-revs i{height:100%;display:block;background:var(--sun);transform:scaleX(0);transform-origin:left center}
.vx-navi,.vx-switches{top:var(--margin);display:flex;align-items:stretch}
.vx-navi{left:var(--margin);background:#09111eda;backdrop-filter:blur(12px);border:1px solid #fff3;border-radius:12px;overflow:hidden}
.vx-switches{right:var(--margin);gap:8px}
.vx-switches .vx-circle{background:#071220c4;min-height:44px;min-width:44px}
.vx-position{background:var(--sun);color:#101825;padding:9px 16px 9px 14px;display:flex;align-items:baseline;gap:6px;align-self:stretch}
.vx .vx-position strong{font:900 italic 40px/1 Outfit,system-ui;letter-spacing:-.05em}
.vx .vx-position span{font-size:17px;font-weight:780;opacity:.73}
.vx-times{padding:9px 18px;display:flex;flex-direction:column;justify-content:center;gap:4px}
.vx .vx-times strong{font-size:clamp(20px,1.9cqw,29px);line-height:1;font-weight:790;letter-spacing:-.025em}
.vx-times span{font-weight:550;font-size:clamp(12px,.89cqw,15px);color:#e1e9f4;line-height:1.04;letter-spacing:.04em}
.vx-map{right:var(--margin);top:calc(var(--margin) + 60px);width:clamp(118px,15cqw,208px);height:auto;filter:drop-shadow(0 1px 5px #0007)}
.vx-next,.vx-event,.vx-startlights{left:50%;transform:translateX(-50%)}
.vx-next{top:var(--margin);display:flex;gap:9px;align-items:center;background:rgba(7,14,24,.81);padding:7px 16px 7px 11px;border:1px solid #fff3;border-radius:11px;backdrop-filter:blur(12px);font-size:19px}
.vx-next svg{color:var(--sun);width:29px;height:29px;stroke-width:3}
.vx-next[data-tip=jump] svg{color:#61e5ff}
.vx-event{top:calc(var(--margin) + 62px);padding:9px 20px;white-space:nowrap;font-size:clamp(15px,1.43cqw,24px);font-weight:780;background:#09101bd4;border-radius:8px;color:#eff8ff;animation:vx-in .11s ease}
.vx-event[data-tone=bad]{background:#9e371a}.vx-event[data-tone=good]{color:#70edda}
.vx-startlights{top:22%;font:920 italic clamp(68px,10.6cqw,166px)/.93 Outfit,system-ui;letter-spacing:-.07em;text-shadow:0 5px 24px #020e2e77;color:white;-webkit-text-stroke:1px #0002}
.vx-startlights.vx-go{color:var(--sun)}
.vx-tag{position:absolute;transform:translate(-50%,-100%);display:flex;align-items:center;color:#fff;background:#040d1bd9;font-size:13px;font-weight:700;gap:7px;padding:0 9px 0 0;border-radius:5px;border:1px solid #fff2}
.vx-tag b{background:#eef6ff;color:#0c1a28;padding:3px 6px;border-radius:4px}
.vx-tag:after{position:absolute;content:'';bottom:-4px;left:45%;border-top:4px solid #040d1bd9;border-inline:4px solid transparent}
.vx-tach{bottom:calc(var(--margin) + 3px);right:var(--margin);min-width:clamp(160px,14.4cqw,236px);display:grid;gap:5px;line-height:1;text-align:right;filter:drop-shadow(0 2px 6px #030a13ac)}
.vx-digit{display:flex;align-items:center;gap:12px;justify-content:flex-end}
.vx-digit b{font-size:clamp(54px,5.7cqw,92px);font-style:italic;letter-spacing:-.057em;font-weight:880}
.vx-digit div{display:grid;gap:3px;justify-items:center}
.vx-digit em{font-size:clamp(24px,2.1cqw,34px);font-weight:860;color:var(--sun)}
.vx-digit span,.vx-hot{font-weight:750;font-size:clamp(12px,.95cqw,15px)}
.vx-hot{letter-spacing:.125em;color:var(--sun);min-height:12px}
.vx-revs{height:7px;background:#0a101aba;transform:skewX(-20deg);mask-image:repeating-linear-gradient(90deg,black 0 6%,transparent 6% 7.3%)}
.vx-tach.is-turbo :is(.vx-hot,.vx-digit em){color:var(--mint)}
.vx-tach.is-turbo .vx-revs i{background:var(--mint)}
.vx-pc{display:flex;align-items:center;gap:8px;color:white;font-size:13px;font-weight:580;left:var(--margin);bottom:var(--margin);text-shadow:0 1px 5px #000}
.vx-pc span{height:23px;background:#0a1422c9;font-weight:730;font-size:13px;min-width:24px;padding:3px 5px;margin-left:4px}
.vx .vx-joy,.vx .vx-pedals,.vx .vx-glance{display:none}
.vx-tactile .vx-pc{display:none}
.vx-tactile .vx-joy,.vx-tactile .vx-pedals,.vx-tactile .vx-glance{display:flex;position:absolute;bottom:calc(var(--margin) + 5px);align-items:end;touch-action:none}
.vx-tactile .vx-joy{left:calc(var(--margin) + 6px);opacity:.83;background:radial-gradient(circle,#111b28ad 69%,#91adbe8c 70%);box-shadow:none;border:1px solid #ffffff96}
.vx-tactile .vx-joy .jvp-knob{background:linear-gradient(140deg,#fbd670,#ffbe21);border-color:#ffedae;box-shadow:0 3px 7px #0003}
.vx-tactile .vx-pedals{right:var(--margin);gap:11px}
.vx-tactile .vx-glance{display:grid;place-items:center;right:var(--margin);bottom:calc(var(--margin) + var(--stick-size) + 10px);min-height:40px;width:46px;color:white;border:1px solid #fff6;background:#0c1726a6;border-radius:24px}
.vx .vx-brake,.vx .vx-gas{display:grid;justify-items:center;align-content:center;gap:6px;width:calc(var(--stick-size)*.83);height:calc(var(--stick-size)*.84);border:1px solid #fff7;border-radius:27px;background:linear-gradient(#1a2338bd,#0a121ceb);box-shadow:inset 0 3px 8px #fff2,0 4px 8px #0409133b;text-transform:uppercase;touch-action:none;font-size:12px;font-weight:740;letter-spacing:.051em}
.vx-brake i,.vx-gas i{display:block;width:45%;height:26px;background:repeating-linear-gradient(0deg,#fd8765 0 3px,transparent 3px 7px);border-radius:4px}
.vx-gas i{background:repeating-linear-gradient(0deg,#58f9c2 0 3px,transparent 3px 7px)}
.vx .vx-brake.is-pressed{background:#ad381ded}.vx .vx-gas.is-pressed{background:#137852df}
.vx-tactile .vx-tach{right:auto;left:50%;transform:translateX(-50%);bottom:clamp(8px,2cqh,31px);min-width:125px;gap:2px}
.vx-tactile .vx-digit{gap:7px;justify-content:center}
.vx-tactile .vx-digit b{font-size:clamp(34px,6.6cqh,58px)}
.vx-tactile .vx-revs{height:5px}
.vx-tactile .vx-hot{text-align:center}
@media (max-width:760px),(max-height:590px) and (orientation:landscape){
 body.played:has(.vx) #top{display:none}
 html:not(.in-game) body.played:has(.vx) .playarea{width:100%}
 body.played:has(.vx) .toolbar{padding:5px 12px}
 body.played:has(.vx) .toolbar .round{min-width:37px;height:37px;min-height:37px}
 body.played:has(.vx) .toolbar .group{gap:6px}
 body.played:has(.vx) .toolbar .ctitle{font-size:16px;gap:7px}
 .vx{height:calc(100dvh - 48px - env(safe-area-inset-bottom,0px));min-height:0;border-radius:0}
 .playarea:has(.matchline) .stage:not(.is-full) .vx{height:calc(100dvh - 92px)}
}
@media (max-width:412px){
 body.played:has(.vx) .toolbar .group{gap:4px}
 body.played:has(.vx) .toolbar .share-game{display:none}
 body.played:has(.vx) .toolbar .ctitle{font-size:14px}
}
@container vx (width < 1080px){
 .vx-hints{display:none}
 .vx-launcher{max-width:49cqw}
 .vx-paints{gap:2px}
 .vx .vx-color{width:31px;min-width:30px}
 .vx-cardata .vx-carhead{gap:9px}
 .vx .vx-cta .vx-primary{padding:0 17px;gap:14px}
 .vx .vx-cta .vx-outline{padding:0 12px}
 .vx .vx-trackname{font-size:5.58cqw}
 .vx .vx-modes{gap:16px}
 .vx .vx-modes .vx-tab{font-size:15px}
 .vx .vx-circle{min-width:40px;min-height:40px}
 .vx .vx-rivals,.vx .vx-line{font-size:14px;gap:10px}
 .vx .vx-spec span{font-size:11px}
 .vx-results li small{font-size:12px}
}
@container vx (aspect-ratio < 1.08){
 .vx-layer{--pad:clamp(18px,5cqw,46px)}
 .vx-lobby{background:linear-gradient(180deg,#050c18aa 0%,transparent 15%,transparent 30%,#06101c52 40%,#070d17f2 58%,#070d13 93%)}
 .vx-top{top:clamp(12px,2.32cqh,26px)}
 .vx .vx-logo{font-size:clamp(17px,4.73cqw,30px)}
 .vx-top .vx-tools{gap:6px}
 .vx-top .vx-circle{min-width:38px;min-height:38px}
 .vx-top button svg{width:18px;height:18px}
 .vx-launcher{left:var(--pad);right:var(--pad);top:57%;bottom:1.5cqh;transform:none;max-width:none;gap:clamp(9px,1.8cqh,20px);justify-content:flex-start;overflow:auto;pointer-events:auto;scrollbar-width:none;touch-action:pan-y}
 .vx-launcher>*{flex-shrink:0}
 .vx-heading{gap:clamp(5px,1.04cqh,13px)}
 .vx .vx-trackname,.vx .vx-trackname.vx-long{font-size:clamp(30px,min(5.5cqh,8.95cqw),60px)}
 .vx .vx-eyebrow{font-size:clamp(11px,1.69cqh,15px);gap:10px}
 .vx .vx-eyebrow>span{font-size:11px}
 .vx-launcher .vx-modes{width:100%;justify-content:space-between;align-self:stretch;gap:6px}
 .vx-launcher .vx-modes .vx-tab{font-size:clamp(14px,3.8cqw,21px);gap:6px;min-height:36px;padding:0 0 7px}
 .vx-launcher .vx-modes svg{width:17px;height:17px}
 .vx-launcher .vx-cta{flex-wrap:nowrap;width:100%;gap:9px}
 .vx-launcher .vx-cta :is(.vx-outline,.vx-primary){height:clamp(45px,6.34cqh,67px);min-height:44px;padding:0 clamp(12px,4cqw,26px)}
 .vx-launcher .vx-cta .vx-primary{flex:1;justify-content:space-between;font-size:clamp(17px,4cqw,24px)}
 .vx-launcher .vx-cta .vx-outline{font-size:clamp(14px,3.4cqw,18px)}
 .vx-launcher .vx-record,.vx-launcher>.vx-tablelink{margin:0;min-height:20px;font-size:13px}
 .vx-launcher .vx-ghost{min-height:26px;font-size:13px}
 .vx .vx-continue{min-height:36px}
 .vx .vx-paintbar{left:var(--pad);right:var(--pad);bottom:46%}
 .vx-cardata{gap:6px}
 .vx-cardata .vx-paints{display:none}
 .vx-cardata .vx-carhead{gap:10px}
 .vx-cardata .vx-carname strong{font-size:clamp(20px,4.8cqw,32px)}
 .vx-cardata .vx-carname small{font-size:11px}
 .vx-footer{bottom:auto;top:calc(2.5cqh + 48px)}
 .vx-footer .vx-footlink{background:#071322af;border-radius:18px;color:white;min-height:32px;font-size:13px;padding:0 11px}
 .vx-footer .vx-footlink:nth-child(2){margin-left:auto}
 .vx-side{align-items:flex-end;justify-content:center;padding:clamp(10px,2.9cqw,23px)}
 .vx-side .vx-pane,.vx .vx-end .vx-pane,.vx-catalog .vx-pane,.vx-reference .vx-pane{width:100%;max-height:100%}
 .vx-garage .vx-pane{max-height:55%}
 .vx-pane .vx-carname{gap:3px}
 .vx-pane .vx-carname strong{font-size:22px}
 .vx-garage .vx-panehead{display:none}
 .vx-specs{grid-template-columns:repeat(2,1fr);gap:11px}
 .vx-spec span{font-size:10px}
 .vx-spec strong{font-size:12px}
 .vx-garage .vx-flow{gap:14px}
 .vx-garage .vx-paints{justify-content:space-between}
 .vx .vx-veil{padding:10px}
 .vx .vx-pane{--inner:17px;border-radius:14px}
 .vx .vx-pane :is(.vx-panehead,footer){padding:11px var(--inner)}
 .vx .vx-pane p{font-size:14px}
 .vx .vx-flow{padding-block:15px}
 .vx-areas{gap:6px}
 .vx .vx-scape{height:82px;padding:5px;font-size:14px}
 .vx .vx-tr{grid-template-columns:19px 1.6fr .67fr 10px;gap:8px;padding:15px 9px}
 .vx-tr .vx-plot{display:none}
 .vx-tr strong,.vx-tr em{font-size:14px}
 .vx-tr span{font-size:12px}
 .vx-tr svg{width:14px}
 .vx-catalog .vx-pane footer{flex-direction:column;align-items:stretch}
 .vx-end .vx-pane .vx-cta{gap:6px}
 .vx-end .vx-pane .vx-cta .vx-primary{font-size:16px;gap:4px;padding-inline:11px}
 .vx-end .vx-pane .vx-cta svg{width:18px;height:18px}
 .vx-photofoot>span{display:none}
 .vx .vx-scrub{gap:6px;padding:8px}
 .vx .vx-scrub .vx-outline{padding:0 9px;font-size:14px}
 .vx .vx-scrub .vx-outline svg{display:none}
 .vx .vx-rate,.vx-playhead{font-size:14px}
 .vx .vx-rate{width:38px}
 .vx .vx-picture .vx-primary,.vx .vx-picture .vx-outline{height:43px;min-height:43px;padding:0 15px}
 .vx .vx-position{padding:9px 10px}
 .vx .vx-position strong{font-size:29px}
 .vx .vx-position span{font-size:13px}
 .vx .vx-times{padding:7px 11px}
 .vx .vx-times strong{font-size:18px}
 .vx .vx-times span{font-size:10px}
 .vx .vx-next{top:calc(var(--margin) + 65px);font-size:15px}
 .vx .vx-event{top:26%;font-size:14px}
 .vx .vx-switches{gap:5px}
 .vx .vx-hud{--stick-size:clamp(88px,25.9cqw,140px)}
 .vx .vx-map{width:clamp(89px,22cqw,160px)}
 .vx .vx-tach{min-width:92px}
 .vx .vx-manual .vx-tach{bottom:calc(var(--margin) + var(--stick-size) + 16px)}
 .vx .vx-manual .vx-pedals button{width:calc(.72*var(--stick-size))}
 .vx .vx-manual .vx-glance{bottom:calc(var(--margin) + var(--stick-size) + 4px)}
}
@container vx (aspect-ratio >= 1.08) and (height < 531px){
 .vx-layer{--pad:clamp(14px,3cqw,38px)}
 .vx-top{top:12px}
 .vx-logo{font-size:clamp(16px,2.4cqw,24px)}
 .vx .vx-top .vx-circle{min-height:36px;min-width:36px}
 .vx .vx-circle svg{width:18px;height:18px}
 .vx-launcher{top:55px;bottom:40px;max-width:51cqw;gap:clamp(7px,2.7cqh,15px);transform:none;justify-content:safe center;overflow-y:auto;scrollbar-width:none;pointer-events:auto}
 .vx-launcher>*{flex-shrink:0}
 .vx-heading{gap:6px}
 .vx .vx-heading .vx-trackname{font-size:clamp(27px,min(5.46cqw,10cqh),49px)}
 .vx .vx-modes .vx-tab{min-height:31px;padding-bottom:7px;gap:5px;font-size:clamp(13px,1.82cqw,15px)}
 .vx .vx-modes svg{width:16px;height:16px}
 .vx .vx-line,.vx .vx-rivals,.vx .vx-medals{font-size:13px;gap:8px}
 .vx .vx-eyebrow{font-size:11px}
 .vx .vx-level{min-height:27px;font-size:13px}
 .vx .vx-footer{bottom:4px}
 .vx-footer .vx-footlink,.vx .vx-continue{min-height:34px;font-size:12px}
 .vx .vx-cta :is(.vx-primary,.vx-outline){min-height:42px;height:clamp(42px,11cqh,52px);padding:0 12px;gap:8px;font-size:15px}
 .vx .vx-cta .vx-primary{font-size:17px}
 .vx .vx-cta svg{width:18px;height:18px}
 .vx .vx-cardata .vx-paints{display:none}
 .vx .vx-cardata .vx-carname small{font-size:10px}
 .vx .vx-cardata .vx-carname strong{font-size:19px}
 .vx .vx-footer .vx-hints{display:none}
 .vx .vx-record,.vx-launcher>.vx-tablelink{min-height:19px;font-size:12px;margin:0}
 .vx .vx-paintbar{bottom:5cqh}
 .vx-veil{padding:9px}
 .vx .vx-pane{--inner:17px;border-radius:12px}
 .vx .vx-panehead h2{font-size:23px}
 .vx .vx-pane :is(.vx-panehead,footer){padding-block:7px}
 .vx .vx-pane .vx-flow{padding-block:11px;gap:10px}
 .vx-panehead .vx-circle{min-height:34px;min-width:34px}
 .vx .vx-side .vx-pane{width:clamp(315px,45cqw,458px)}
 .vx .vx-pane footer .vx-primary{height:39px;min-height:38px;font-size:16px}
 .vx .vx-scape{height:66px}
 .vx .vx-tr{padding-block:7px}
 .vx .vx-tr .vx-plot{height:38px}
 .vx .vx-pane p{font-size:13px}
 .vx .vx-end .vx-pane,.vx .vx-pause .vx-pane{width:min(77cqw,552px)}
 .vx .vx-paused{grid-template-columns:repeat(2,1fr)}
 .vx .vx-paused .vx-primary{grid-column:span 2;min-height:38px;height:40px}
 .vx .vx-paused .vx-outline{min-height:34px}
 .vx .vx-results li{font-size:14px;min-height:27px}
 .vx .vx-hud{--margin:10px;--stick-size:clamp(78px,25cqh,112px)}
 .vx .vx-times{padding:8px}
 .vx .vx-times strong{font-size:17px}
 .vx .vx-times span{font-size:10px}
 .vx .vx-position{padding:8px 11px;gap:3px}
 .vx .vx-position strong{font-size:28px}
 .vx .vx-position span{font-size:13px}
 .vx .vx-switches .vx-circle{min-height:36px;min-width:36px}
 .vx .vx-map{width:clamp(82px,25cqh,115px);top:54px}
 .vx .vx-next{font-size:15px;padding:5px 10px}
 .vx .vx-next svg{width:23px;height:23px}
 .vx .vx-event{top:57px}
 .vx .vx-glance{min-height:34px}
 .vx .vx-tag{font-size:10px}
 .vx .vx-tach{bottom:9px;min-width:83px}
 .vx .vx-digit b{font-size:32px}
 .vx .vx-digit em{font-size:15px}
 .vx .vx-digit span,.vx .vx-hot{font-size:10px}
 .vx .vx-pc{display:none}
 .vx .vx-tach .vx-digit{line-height:.96;gap:6px}
}
@container vx (width < 380px){
 .vx-cardata .vx-carname small{font-size:10px}
 .vx .vx-switches .vx-circle{min-height:36px;min-width:36px}
 .vx .vx-modes .vx-tab svg{display:none}
 .vx .vx-eyebrow{letter-spacing:.071em}
 .vx .vx-results li{font-size:14px;gap:5px;padding:0 7px}
 .vx .vx-results li small{font-size:11px}
 .vx .vx-cta .vx-primary{gap:6px}
 .vx .vx-cta .vx-primary svg{display:none}
 .vx .vx-scrub .vx-playhead{display:none}
}
@media (prefers-reduced-motion:reduce){.vx *{transition:none!important;animation:none!important}}
@container vx (aspect-ratio < 1.08){
 .vx .vx-cta .vx-restart{width:42px;height:clamp(45px,6.34cqh,67px);min-height:44px}
 .vx .vx-launcher:has(.vx-restart) .vx-cta .vx-primary{padding:0 12px;gap:6px}
 .vx .vx-launcher:has(.vx-restart) .vx-cta .vx-primary svg{display:none}
}
@container vx (aspect-ratio < 1.08) and (height < 720px){
 .vx .vx-launcher{top:55.5%;bottom:1%;gap:1.55cqh}
 .vx .vx-paintbar{bottom:46.5%}
 .vx .vx-heading .vx-trackname{font-size:clamp(25px,5.25cqh,40px)}
 .vx .vx-launcher .vx-rivals,.vx .vx-launcher .vx-line{font-size:13px}
 .vx .vx-launcher .vx-eyebrow{font-size:10px}
 .vx .vx-launcher .vx-level{min-height:25px}
 .vx .vx-launcher .vx-cta>*{height:42px;min-height:42px}
 .vx .vx-launcher .vx-record{font-size:12px;min-height:15px}
 .vx .vx-launcher .vx-record svg{width:14px;height:14px}
 .vx .vx-launcher .vx-modes .vx-tab{min-height:29px;font-size:14px}
}
@container vx (aspect-ratio >= 1.08) and (height < 531px){
 .vx .vx-launcher .vx-restart{min-width:40px;height:clamp(42px,11cqh,52px)}
 .vx-launcher:has(.vx-restart) .vx-cta{flex-wrap:nowrap;gap:6px}
 .vx-launcher:has(.vx-restart) .vx-cta button svg:not(.vx-restart svg){display:none}
}
@container vx (width < 392px){
 .vx .vx-launcher:has(.vx-restart) .vx-cta .vx-outline svg{display:none}
}

/* Keep the centreline clear for the view down the bonnet on landscape
   phones. Driver and distance labels stay readable during a pass. */
@container vx (aspect-ratio >= 1.08) and (height < 531px){
 .vx.vx-tactile .vx-tach{left:calc(var(--margin) + var(--stick-size) + 22px);transform:none;bottom:calc(var(--margin) + 8px);text-align:left}
 .vx.vx-tactile .vx-digit{justify-content:flex-start}
 .vx.vx-tactile .vx-hot{letter-spacing:.07em}
}


@container vx (width < 321px){
 .vx .vx-top{gap:4px;left:11px;right:11px}
 .vx .vx-logo{font-size:15px;gap:6px}
 .vx .vx-top .vx-circle{min-width:34px;min-height:34px}
 .vx .vx-top .vx-tools,.vx .vx-switches{gap:3px}
 .vx .vx-launcher .vx-cta>*{padding-inline:9px;font-size:14px}
 .vx .vx-launcher .vx-cta svg{display:none}
 .vx .vx-times{padding:9px 6px}
 .vx .vx-times strong{font-size:16px}
 .vx .vx-times span{font-size:9px}
 .vx .vx-position{padding:5px 7px}
}
@container vx (aspect-ratio >= 1.08) and (height < 313px){
 .vx .vx-launcher{top:48px;bottom:39px;gap:5px}
 .vx .vx-launcher .vx-modes .vx-tab{min-height:25px;padding-bottom:4px}
 .vx .vx-heading{gap:3px}
 .vx .vx-heading .vx-eyebrow{font-size:10px}
 .vx .vx-launcher .vx-heading .vx-trackname{font-size:24px}
 .vx .vx-launcher .vx-line{display:none}
 .vx .vx-launcher .vx-level{min-height:22px}
 .vx .vx-launcher .vx-cta>*{height:36px;min-height:36px;padding:0 10px}
 .vx .vx-launcher .vx-cta .vx-primary{font-size:16px}
 .vx .vx-launcher .vx-record{min-height:16px}
 .vx .vx-launcher .vx-ghost{min-height:20px}
 .vx .vx-tools{gap:5px}
}
@container vx (aspect-ratio < 1.08) and (height < 526px){
 .vx .vx-launcher .vx-heading .vx-line{display:none}
 .vx .vx-launcher .vx-heading{gap:3px}
 .vx .vx-launcher{gap:5px}
 .vx .vx-launcher .vx-modes .vx-tab{min-height:25px}
 .vx .vx-launcher .vx-record{min-height:15px}
 .vx .vx-launcher .vx-cta>*{height:37px;min-height:37px}
}

.vx .vx-garage footer{gap:9px}
.vx .vx-garage footer .vx-primary{padding-inline:7px;min-width:0;gap:7px}
.vx .vx-garage .vx-listen{height:auto;align-self:stretch;width:57%;font-size:clamp(13px,1.3cqw,16px);font-weight:650;gap:8px;position:relative;overflow:hidden;padding-inline:5px;line-height:1.04}
.vx .vx-listen svg{width:18px;height:18px;flex-shrink:0}
.vx .vx-listen b{font-variant-numeric:tabular-nums}
.vx .vx-listen[aria-pressed=false] b,.vx .vx-listen[aria-pressed=true] span{display:none}
.vx .vx-listen[aria-pressed=true]{color:var(--sun)}
.vx .vx-listen[aria-pressed=true]::after{content:'';position:absolute;bottom:0;left:0;background:var(--sun);height:3px;width:100%;transform-origin:left;transform:scaleX(var(--power,0))}
@container (max-width:350px){.vx .vx-garage .vx-listen{font-size:12px;gap:4px}.vx .vx-garage footer .vx-primary{font-size:14px}}

.vx .vx-inspect{min-height:43px;border-radius:26px;padding:0 16px}
.vx .vx-inspect[aria-pressed=true]{background:var(--sun);color:#0a1422;border-color:transparent}
.vx-analysis{
 position:absolute;top:calc(clamp(16px,4.87cqh,44px) + 60px);left:var(--pad);width:246px;
 padding:13px 15px 2px;background:#070e19d6;backdrop-filter:blur(14px);border:1px solid var(--frost);
 border-radius:14px;box-shadow:0 4px 20px #0001;letter-spacing:-.02em;color:white
}
.vx-analysis>div,.vx-analysis span,.vx-analysis small,.vx-analysis b{display:flex;align-items:center;gap:8px}
.vx-analysis>div{justify-content:space-between}
.vx-analysis span{font-size:17px;font-weight:780}
.vx-analysis em{font-size:13px;font-weight:850;font-style:normal;padding:5px 7px;background:var(--sun);border-radius:5px;color:#0c1320}
.vx-analysis small{gap:4px;align-items:baseline;color:#c0ccda;font-weight:570;font-size:12px}
.vx .vx-analysis strong{font-size:24px;color:white;font-style:italic;line-height:1.04;font-variant-numeric:tabular-nums}
.vx-analysis b{height:39px;font-size:14px;font-weight:570}
.vx-analysis b::before{content:'';width:16px;height:4px;border-radius:3px;background:var(--line);box-shadow:0 0 7px var(--line);flex:none}
.vx .vx-moment{font-size:14px;font-weight:670;color:var(--sun);border-top:1px solid var(--frost);width:100%;justify-content:start}
.vx .vx-moment svg{width:15px;height:15px}
.vx .vx-moment:hover{color:#fff}
@container (max-width:760px) or (max-height:490px){
 .vx-analysis{top:68px;width:210px;padding:10px 12px 1px;border-radius:11px}
 .vx-analysis span{font-size:15px}
 .vx .vx-analysis strong{font-size:19px}
 .vx .vx-moment,.vx-analysis b{font-size:13px}
 .vx-analysis b{height:31px}
 .vx-analysis b::before{width:11px}
 .vx .vx-inspect{padding:0 12px}
}
@container (max-width:375px){
 .vx .vx-picture .vx-inspect{border-radius:50%;width:41px;padding:0}
 .vx .vx-inspect span{display:none}
}
@container (max-height:430px){
 .vx-analysis{top:62px;padding:7px 10px 1px;width:197px}
 .vx-analysis b{height:28px;gap:5px;font-size:12px}
 .vx .vx-moment{min-height:33px}
}
@container (max-height:270px){
 .vx-analysis>div{display:none}
 .vx-analysis{padding-top:0}
}

.vx-endlinks{display:flex;align-items:center;gap:12px 19px;flex-wrap:wrap}
.vx-endlinks .vx-tablelink{min-height:33px;padding:0}
.vx-endlinks .vx-tablelink:first-child[data-cr=school]{color:var(--mint)}
.vx .vx-academy .vx-pane{width:clamp(395px,37cqw,578px)}
.vx-academy .vx-flow{gap:clamp(12px,2.1cqh,20px)}
.vx-chart{background:linear-gradient(180deg,#26394f85,#2332433d);border-radius:11px;padding:14px}
.vx-chart>svg{width:100%;height:clamp(76px,16cqh,146px);margin:7px 0}
.vx-chart>div{display:flex;justify-content:space-between;font-size:14px;color:var(--mute)}
.vx-chart strong{color:var(--mint)}
.vx-chart i{display:flex;align-items:center;gap:4px;font-size:13px;font-style:normal}
.vx-chart i:before{content:'';background:var(--mint);width:7px;height:7px;border-radius:50%}
.vx-chart i:nth-child(2):before{background:#ff766e}
.vx-chart i:nth-child(3):before{background:var(--sun)}
.vx-chart i:nth-child(4):before{background:#8dbdff}
.vx .vx-academy .vx-endlinks .vx-outline{padding:0 12px;font-size:14px;min-height:41px;gap:6px}

.vx .vx-ghostline{flex-wrap:wrap;gap:4px 12px;font-variant-numeric:tabular-nums}
.vx .vx-ghostline .vx-ghost{font-variant-numeric:tabular-nums;letter-spacing:0;border-bottom:1px dotted currentColor;border-radius:0}
.vx .vx-clubresult{display:flex;align-items:center;gap:9px;color:var(--mute);font-size:clamp(14px,1.55cqw,18px);font-weight:600;line-height:1.35;font-variant-numeric:tabular-nums}
.vx .vx-clubresult.is-winner{color:var(--mint)}
.vx .vx-clubresult svg{width:19px;height:19px;flex-shrink:0}

.vx .vx-badge,.vx .vx-award span{color:var(--sun);display:inline-flex;align-items:center;gap:4px;white-space:nowrap;font-variant-numeric:tabular-nums}
.vx .vx-badge{border-left:1px solid #ffffff30;padding-left:9px}
.vx .vx-badge svg,.vx .vx-award span svg{width:15px;height:15px;fill:currentColor}
.vx .vx-award{display:flex;align-items:center;width:100%;gap:10px;font-size:14px;min-height:37px;flex-shrink:0;padding:7px 12px;border:1px solid #ffc5382a;background:#fac3490d;border-radius:9px}
.vx .vx-award b{color:#f0f3f8;text-align:right;font-weight:650;flex:1}
.vx .vx-award>svg{height:17px;width:17px;color:var(--sun)}
.vx .vx-unlock{border-color:#57efcb54;background:#50f3c711}
.vx .vx-unlock b,.vx .vx-unlock>svg{color:var(--mint)}
.vx .vx-locked span svg{fill:none}
.vx .vx-line b{color:var(--sun)}
.vx .vx-garage .vx-flow{gap:clamp(10px,1.56cqh,20px)}
.vx .vx-garage .vx-specs{gap:9px}
@container(max-width:1020px){
 .vx .vx-launcher .vx-modes{gap:clamp(9px,1.5cqw,18px)}
 .vx .vx-launcher .vx-modes .vx-tab{font-size:clamp(13px,1.78cqw,15px);gap:5px}
 .vx .vx-launcher .vx-modes svg{width:16px;height:16px}
}
@container(max-width:805px){
 .vx .vx-launcher .vx-modes svg{display:none}
 .vx .vx-launcher .vx-modes{gap:clamp(11px,2.4cqw,21px)}
 .vx .vx-award{min-height:30px;font-size:13px;padding:5px 9px}
}
@container(max-width:580px){
 .vx .vx-launcher .vx-modes .vx-tab{font-size:clamp(13px,3.8cqw,19px)}
 .vx .vx-launcher .vx-modes{gap:6px}
 .vx .vx-line{font-size:clamp(12px,3.4cqw,17px);gap:clamp(6px,1.92cqw,9px)}
 .vx .vx-badge{padding-left:6px}
}
@container(max-height:460px){
 .vx .vx-launcher .vx-line{font-size:12px;gap:7px}
 .vx .vx-launcher .vx-modes{gap:10px}
 .vx .vx-launcher .vx-modes .vx-tab{font-size:13px}
}


.vx-tr strong .vx-laurel{color:var(--sun);display:block;text-align:right;font-size:13px;font-weight:600;letter-spacing:.07em;margin-top:3px;white-space:nowrap;line-height:1}
.vx .vx-laurel i{font-style:normal;color:#596272}
`;var{sin:VA,cos:qA,min:$d,max:S_,round:d0,floor:WA,ceil:E_,abs:T_}=Math,u0={school:Xm,help:zm,custom:Nm,routes:Bm,standings:Hm,level:n=>Nd(n,!0),options:Nd,credits:Om},A_={lobby:Um,finish:Vm,pause:Gm,photo:qm,replay:jm},Li=n=>n==="count"||n==="drive";function jA(n,e){let t=!0,i=null,s=null,r=a=>{if(!t||s)return;i?.dispose(),i=null;let o={...e,save:l=>{let d=e.load?.();e.save?.({...d,...l})}};s=cu(n,o);let c=document.createElement("div");c.className="vx-classic",c.style.cssText="padding:8px 12px;color:#e5e9f2;font:500 14px/1.4 system-ui;background:#182233;border-radius:10px;margin-bottom:8px",c.textContent=e.lang==="en"?"Classic mode · 3D could not start on this browser. Your time trials are available.":"Mode classique · La 3D n’a pas pu démarrer dans ce navigateur. Ton contre-la-montre reste disponible.",n.prepend(c)};try{i=new Yd(n,e,r),i.enter()}catch(a){r(a)}return()=>{t=!1,i?.dispose(),s?.()}}var Yd=class{constructor(e,t,i){this.root=e,this.api=t,this.fallback=i,this.en=+(t.lang==="en"),this.h=new fo(t),this.T=(s,r)=>this.en?r:s,this.audio=new El(t),this.state="init",this.activeTime=0,this.speed=1,this.panel="",this.dead=!1,this.busy=!1,this.dirty=!0,this.fps=0,this.carTime=0,this.events=new AbortController,this.axes={},this.accum=0,this.paintTime=0,e.innerHTML=`<style>${Ja}${h0}</style><section class="vx crush" aria-label="Chrono Rush" data-mode="init">
  <canvas class="vx-scene" aria-label="${this.T("Circuit automobile en 3D","3D racing circuit")}"></canvas>
  ${$m(this.en)}
  <div class="vx-layer"></div>
  <div class="vx-loading" role="status">${vl}<span class="vx-loadtext">${this.T("Préparation de la piste","Preparing track")}</span><i></i></div>
  <div class="vx-toast" role="status" hidden></div></section>`,this.el=e.querySelector(".vx"),this.canvas=this.el.querySelector(".vx-scene"),this.layer=this.el.querySelector(".vx-layer"),this.loader=this.el.querySelector(".vx-loading"),this.loadText=this.loader.querySelector(".vx-loadtext"),this.snack=this.el.querySelector(".vx-toast")}async enter(){try{if(typeof DecompressionStream>"u"||!window.WebGL2RenderingContext)throw Error("Compatibility");this.stage=new Ml(this.canvas,this.en,this.h.opts),this.hud=new yl(this),this.input=new Sl(this),this.resize=()=>{this.dead||(this.stage.resize(this.el.clientWidth,this.el.clientHeight),this.el.dataset.layout=this.stage.layout,this.el.classList.toggle("vx-tactile",matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||this.el.clientWidth<630),this.dirty=!0)},this.observe=new ResizeObserver(this.resize),this.observe.observe(this.el),this.resize();let e={signal:this.events.signal};window.addEventListener("resize",this.resize,e),this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),!this.dead&&(this.input.idle(),this.h.write(),this.loader.hidden=!1,this.loader.classList.remove("vx-measured"),this.loadText.textContent=this.T("Rétablissement de la 3D…","Restoring 3D…"),this.gpuLost=!0,this.stage.releaseContext(),this.rescue=setTimeout(()=>{this.gpuLost&&!this.dead&&this.fallback(Error("GPU context lost"))},8500))},e),this.canvas.addEventListener("webglcontextrestored",()=>{this.dead||(clearTimeout(this.rescue),this.gpuLost=!1,this.stage.optics.landScene=null,this.stage.snap(),this.loader.hidden=!0,this.dirty=!0)},e),document.addEventListener("click",t=>{let i=t.target?.closest?.("[data-do]")?.dataset.do;i==="mute"&&!this.api.muted?.()&&this.audio.arm(),i&&/^(phone|rank|rules|account|lang)/.test(i)&&Li(this.state)&&this.input.idle()},e),this.tick=this.tick.bind(this),this.raf=requestAnimationFrame(this.tick),await this.prepare("lobby")}catch(e){this.dead||this.fallback(e)}}notify(e,t=1.6){this.snack.textContent=e,this.snack.hidden=!1,clearTimeout(this.flash),this.flash=setTimeout(()=>this.snack.hidden=!0,t*1e3)}persist(){!this.h||!this.pack||this.busy||!this.pack.race||(this.state==="drive"||this.state==="pause"||this.state==="photo"&&this.from==="pause")&&this.h.store(this.pack)}refreshClub(){let{h:e}=this;if(!e.sharing)return;let t=e.t;return e.club.refresh(t).then(()=>{!this.dead&&!this.busy&&this.state==="lobby"&&!this.panel&&e.t===t&&e.sharing&&this.render()})}async prepare(e,t=null,i=null){if(this.busy||this.dead)return;let s=e!=="lobby",r=this.state==="init";this.busy=!0,this.layer.inert=!0,this.input.release(),this.hud.el.hidden=!0,this.endPreview(),this.audio.silence(),this.loader.classList.add("vx-measured"),this.loader.style.backgroundImage=`linear-gradient(100deg,#080d16ed,#10121ac9),url("${vs("region"+this.h.t.world+".webp")}")`,this.loader.classList.toggle("vx-subload",!r);let a=setTimeout(()=>{this.busy&&(this.loader.hidden=!1)},170);try{if(this.h.sharing&&s&&(this.loadText.textContent=this.T("Fantôme du club","Club ghost"),await Promise.race([this.h.club.refresh(this.h.t),new Promise(d=>setTimeout(d,1450))]),this.dead))return;let o=t||(s?this.h.grid(i):this.h.build()),c=(d,h)=>{this.gpuLost||this.dead||(this.loader.style.setProperty("--ready",d/h),this.loadText.textContent=d===h?this.T("Préparation de l’éclairage","Preparing lighting"):this.T("Chargement de la piste","Loading track")+"  ·  "+d+" / "+h)};if(!await this.stage.load(o,{grid:s,progress:c})||this.dead)return;if(this.pack=o,this.report=null,this.league=!1,this.replay=null,this.follow=0,s)this.panel="",this.stage.snap(),this.replay=new mo(o),this.state="count",this.left=t?1.52:3.14,this.stage.L.startLight.value=0,this.lastNumber=-1,this.waiting=!0,this.countResume=!!t,this.hud.begin(),this.nextSave=o.clock+4.5,this.finishTime=0,this.accum=0;else{if(this.state="lobby",this.refreshClub(),this.panel!=="custom"){let d=[.643,.78,-.662,.62,-.69,.815,.69,-.61,.77,.42,-.61,.72,.69,-.725,.758,.729][o.track.index];Object.assign(this.stage.rig,{orbit:d,sky:1.08,reach:6.25}),this.panel="",this.heldOrbit=!1}this.carTime=0}this.stage.world.fx.clear(),this.snack.hidden=!0,this.render(),this.paint(0),this.last=performance.now(),this.refreshAt=this.last,this.h.write(),this.loader.hidden=!0}catch(o){this.dead||this.fallback(o)}finally{clearTimeout(a),this.busy=!1,this.layer.inert=!1}}render(){let e=u0[this.panel]||A_[this.state],t=this.layer.querySelector(".vx-flow")?.scrollTop||0,i=this.layer.contains(document.activeElement)?document.activeElement?.dataset.cr:"";this.el.dataset.mode=this.state,this.el.dataset.panel=this.panel,this.layer.innerHTML=e?e(this):"",this.hud.el.hidden=!Li(this.state),this.hud.gas.hidden=this.h.opts.auto||!this.pack.race,this.hud.el.classList.toggle("vx-manual",!this.hud.gas.hidden);let s=this.layer.querySelector(".vx-flow");s&&this.panel===this.wasPanel&&(s.scrollTop=t),i&&Array.from(this.layer.querySelectorAll("button")).find(a=>a.dataset.cr===i)?.focus({preventScroll:!0}),this.wasPanel=this.panel,this.dirty=!0}zoom(e){let t=this.stage.rig;t.reach=Oe(t.reach-e*Math.max(.77,t.reach*.118),3.51,30.5),this.dirty=!0}exportLine(){let e=this.state==="finish"?this.report?.lesson:this.incoming||this.h.tape;if(!e)return;let t=new Blob([JSON.stringify(vu(e))],{type:"application/json"}),i=URL.createObjectURL(t),s=document.createElement("a");s.href=i,s.download="Chrono-Rush-Echo-"+String(e.course+1).padStart(2,"0")+"-"+e.ms+".json",this.el.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),3e4)}importLine(){let e=document.createElement("input");e.type="file",e.accept=".json,application/json";let t=this.h,i=t.current;e.onchange=async()=>{try{let s=e.files[0];if(!s)return;if(s.size>1e5)throw Error("size");let r=JSON.parse(await s.text());if(this.dead||this.panel!=="school"||i!==t.current)return;if(r?.game!=="Chrono Rush"||!Number.isInteger(r.course)||!ai[r.course])throw Error("format");if(r.course!==i){this.notify(this.T("Ouvre le circuit ","Open track ")+ai[r.course].name[this.en],4);return}let a=Es(r,t.t);if(!a)throw Error("line");this.incoming=a,this.render()}catch{this.notify(this.T("Fichier Echo invalide","Invalid Echo file"))}},e.click()}savePhoto(){if(this.shooting)return;this.shooting=!0;let e="Chrono-Rush-"+String(this.h.current+1).padStart(2,"0")+"-"+Date.now()+".jpg";this.stage.capture(()=>this.paint(0)).then(t=>{if(this.dead)return;let i=URL.createObjectURL(t),s=document.createElement("a");s.href=i,s.download=e,this.el.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),3e4),this.notify(this.T("Photo prête","Photo ready"))}).catch(()=>this.notify(this.T("Photo indisponible sur cet appareil","Photo unavailable on this device"))).finally(()=>{this.shooting=!1})}pause(){Li(this.state)&&(this.lastRun=this.state,this.input.release(),this.audio.silence(),this.state="pause",this.panel="",this.persist(),this.render())}resume(){this.state==="pause"&&(this.input.release(),this.state=this.lastRun||"drive",this.last=performance.now(),this.panel="",this.audio.arm(),this.render())}changeView(){let e=this.h.opts;if(this.state==="replay"){this.replayView=(this.replayView+1)%5,this.stage.snap(),this.dirty=!0,this.notify(this.replayView===4?this.T("Caméra TV","TV camera"):qr[this.replayView][this.en],.82);return}e.view=(e.view+1)%qr.length,this.stage.snap(),this.h.write(),this.dirty=!0,this.notify(qr[e.view][this.en],.82)}back(){if(this.panel){if(this.panel==="custom"&&this.h.locked){this.h.pick(this.h.lastOwned),this.panel="",this.prepare("lobby");return}this.panel="",this.render();return}switch(this.state){case"lobby":break;case"count":case"drive":this.pause();break;case"pause":this.resume();break;case"photo":{Object.assign(this.stage.rig,this.savedRig),this.state=this.from,this.follow=this.wasFollowing||0,this.panel=this.beforePanel,this.stage.snap(),this.render();break}case"replay":this.state="finish",this.follow=0,this.stage.snap(),this.render();break;case"finish":this.prepare("lobby");break}}photo(){this.state==="photo"||this.busy||(Li(this.state)&&this.pause(),this.from=this.state,this.beforePanel=this.panel,this.panel="",this.savedRig={...this.stage.rig},this.photoPack=this.state!=="lobby"&&this.pack.race,this.wasFollowing=this.follow,this.state!=="lobby"&&Object.assign(this.stage.rig,{orbit:.68,sky:1.18}),this.stage.rig.reach=Ed(this.stage.camera.aspect),this.state="photo",this.audio.silence(),this.stage.snap(),this.render())}setting(e,t){let i=this.h.opts;if(e==="tier"){if(i.tier=t,this.h.select(this.h.current),this.panel=this.panel==="level"?"":this.panel,this.h.write(),this.h.t.index!==this.pack.track.index){this.prepare("lobby");return}}else e==="quality"?(i.quality=t-1,this.resize(),this.stage.quality>=2&&this.stage.upgrade()):["view","assist","stripe"].includes(e)?i[e]=t:["labels","auto","guide","reduced"].includes(e)&&(i[e]=!!t);["reduced","view"].includes(e)&&this.stage.snap(),e==="assist"&&(this.pack.assist=i.assist),e==="stripe"&&this.stage.ride(i.color,i.stripe),this.h.write(),this.render()}endPreview(){this.sample&&(this.sample=null,this.revPose=null,this.layer.querySelector("[data-cr=rev]")?.setAttribute("aria-pressed","false"),this.audio.silence(),this.dirty=!0)}audition(){if(!(this.panel!=="custom"||this.state!=="lobby")){if(this.sample){this.endPreview();return}if(this.api.muted?.()){this.notify(this.T("Active le son pour écouter","Turn the sound on to listen"));return}if(this.audio.arm(),!this.audio.armed){this.notify(this.T("Audio indisponible","Audio unavailable"));return}this.sample={id:this.h.opts.driver,elapsed:0}}}previewEngine(e){let t=this.sample;if(this.panel!=="custom"||this.state!=="lobby"||t.elapsed>=3.65||this.api.muted?.()){this.endPreview();return}let i=this.revPose=this.audio.preview(t.id,t.elapsed);t.elapsed+=e;let s=this.layer.querySelector("[data-cr=rev]");s&&(s.setAttribute("aria-pressed","true"),s.style.setProperty("--power",Math.min(1,i.rpm/8e3)),s.querySelector("b").textContent=String(50*d0(i.rpm/50))+(this.en?" rpm":" tr/min"))}action(e){if(this.dead||this.busy||this.shooting||!e)return;let[t,i]=e.split("/"),s=Number(i),r=this.h,a=r.opts,o=this.pack,c=this.state==="lobby",l=Li(this.state);if(u0[t]){t==="school"&&(this.incoming=null),this.panel=t,t==="routes"&&(this.area=r.t.world),this.render();return}switch(t){case"exportLine":this.exportLine();return;case"importLine":this.importLine();return;case"echo":a.echo=!!s;break;case"teach":{let d=this.state==="finish"?this.report?.lesson:this.incoming,h=!r.duel&&Es(d,r.t);if(!h)return;r.lessons[r.current]=h,a.echo=!0,this.incoming=null,r.write(),this.notify(r.failed?this.T("En mémoire pour cette session","Saved for this session"):this.T("Echo a appris ta conduite","Echo learned your line")),this.render();return}case"vsEcho":if(!r.tape||r.duel)return;if(r.setMode("race"),a.echo=!0,r.write(),this.panel="",r.checkpoint){this.prepare("lobby"),this.notify(this.T("Nouveau départ pour défier Echo","Start a new race to challenge Echo"));return}this.audio.arm(),this.prepare("count");return;case"rev":this.audition();return;case"back":this.endPreview(),this.back();return;case"resume":this.resume();return;case"pause":this.pause();return;case"lobby":this.persist(),this.panel="",r.select(r.current),this.prepare("lobby");return;case"showCar":if(this.state==="finish"){if(this.panel="",r.select(r.current),!r.owns(s))return}else if(!c)return;this.endPreview(),r.pick(s),this.panel="custom",this.prepare("lobby");return;case"car":{let h=this.panel==="custom"||r.nextCar<0?8:r.nextCar;this.endPreview(),r.pick((a.driver+s+h)%h),this.prepare("lobby");return}case"mode":if(r.setMode(i),r.t.index!==o.track.index){this.prepare("lobby");return}this.refreshClub();break;case"paint":a.color=s,this.stage.ride(s,a.stripe);break;case"ghost":r.switchGhost(),this.refreshClub();break;case"region":this.area=s,this.render();return;case"track":r.select(s),this.panel="",this.prepare("lobby");return;case"tier":case"quality":case"assist":case"guide":case"labels":case"view":case"stripe":case"reduced":case"auto":this.setting(t,s);return;case"start":case"retry":case"next":case"continue":{if(this.h.locked||t==="start"&&!c||t==="next"&&this.state!=="finish"||t==="retry"&&this.state==="finish"&&o.mode==="cup")return;if(this.audio.arm(),t==="next"){if(this.h.duel)return;o.mode==="cup"?r.select(o.track.index):o.track.hyper?r.select(12+(r.current-11)%4):r.select((r.current+1)%ai.length)}let d=t==="continue"?r.restore():null;if(t==="continue"&&!d){r.checkpoint=null,this.notify(this.T("Reprise indisponible","Cannot restore this run")),this.render();return}t!=="continue"&&!r.single&&(r.checkpoint=null),this.prepare("count",d,t==="retry"?o.seed:null);return}case"recover":if(o.player.done||c||this.state==="photo")return;Pu(o.player),this.stage.snap(),this.stage.world.fx.clear(),this.hud.call(this.T("Dernière porte","Last checkpoint")),this.state==="pause"&&this.resume();return;case"camera":(l||this.state==="replay")&&this.changeView();return;case"photo":this.photo();return;case"zoom":this.zoom(s);return;case"angle":Object.assign(this.stage.rig,{orbit:.68,sky:1.24,reach:Ed(this.stage.camera.aspect)}),this.dirty=!0;return;case"savePhoto":this.savePhoto();return;case"table":this.league=!!s,this.render();return;case"replay":this.input.release(),this.audio.silence(),this.stage.snap(),this.stage.world.fx.clear(),this.replayView=a.reduced?a.view:4,this.analysis=!1,this.state="replay",this.frozen=!1,this.at=0,this.follow=0,this.rate=1,this.audio.arm(),this.render();return;case"analysis":this.state==="replay"&&(this.analysis=!this.analysis,this.render());return;case"moment":{if(this.state!=="replay"||!this.analysis)return;this.at=this.replay.nextClip(this.at,this.follow),this.stage.snap(),this.stage.world.fx.clear(),this.dirty=!0;return}case"freeze":this.at>=this.replay.duration&&(this.at=0,this.stage.snap(),this.stage.world.fx.clear()),this.frozen=!this.frozen,this.render();return;case"follow":this.follow=(this.follow+1)%o.list.length,this.follow&&this.stage.upgrade(this.follow),this.stage.snap(),this.render();return;case"rate":this.rate={.25:.5,.5:1,1:1.5,1.5:.25}[this.rate],this.render();return;default:return}this.h.write(),this.render()}onEvent=(e,t,i)=>{let{hud:s,stage:r,h:a,pack:o,T:c}=this;switch(this.audio.event(e),e){case"bump":case"contact":r.impulse(e==="contact"?1.09:Oe(i*.066,.22,.93)),r.world.fx.contact(t,e==="contact");break;case"land":r.impulse(.89),o.track.hyper&&t.takeoff&&s.call(c("Saut de ","Jump · ")+d0(t.s-t.takeoff)+" m",1.17,"good");break;case"gap":s.call(c("Prends plus de vitesse","Take the jump faster"),1.08,"bad");break;case"edge":s.call(c("Sortie de piste","Off track"),1.02,"bad");break;case"check":{let l=t.times[t.check],d=(o.ghost?.record||a.best)?.times?.[t.check],h=l-d,u=d&&!o.race?(h<0?"−":"+")+T_(h).toFixed(3)+" s":qt(l);s.call(c("Porte ","Gate ")+t.check+"  ·  "+u,1.28,d&&!o.race&&h<0?"good":""),this.nextSave=o.clock;break}}};finish(){let e=this.pack;this.input.release(),this.state="finish",e.player.ticks%5&&this.replay.record(e,!0),this.lastFrame=e.list.map(i=>({...i,over:0}));let t=Iu(e);if(this.report=this.h.finish(e,t),!this.h.duel&&!e.track.hyper&&(this.report.lesson=xu(e)),!e.race&&this.h.sharing){let i=this.report;i.club={state:"loading"},this.h.club.compete(e).then(s=>{i.club=s,!this.dead&&!this.busy&&this.state==="finish"&&!this.panel&&this.report===i&&this.render()})}this.league=!!this.report.over,this.finishTime=0,this.stage.world.fx.clear(),this.stage.snap(),this.render()}advance(e){let{pack:t,stage:i,hud:s,audio:r}=this;if(this.state==="count"){this.waiting||(this.left=S_(0,this.left-e)),this.waiting=!1;let a=$d(3,E_(this.left));i.L.startLight.value=this.left>0?3.14-this.left:4,a!==this.lastNumber&&(s.signal(a?String(a):"GO"),r.event(a?"count":"go"),this.lastNumber=a),this.left||(this.state="drive",this.started=t.clock,this.accum=0,this.render())}if(this.state==="drive"){for(t.clock-this.started>.58&&(s.lights.hidden||s.signal(""),t.clock-this.started>1.45&&(i.L.startLight.value=0)),this.accum+=$d(e,.147);this.accum>=wt;)if(this.accum-=wt,Zl(t,this.axes,this.onEvent),this.replay.record(t),t.player.done){this.finish();break}t.clock>=this.nextSave&&(this.persist(),this.nextSave=t.clock+5.25)}if(this.state==="replay"&&!this.frozen&&(this.at=$d(this.replay.duration,this.at+e*this.rate),this.at>=this.replay.duration&&(this.frozen=!0,this.render()),this.dirty=!0),this.state==="finish"&&(this.finishTime+=e),Li(this.state)||this.state==="finish"&&this.finishTime<1.67)r.play(t,this.state,this.h.opts.view===3,1,this.state==="finish"?this.finishTime:this.activeTime);else if(this.state==="replay"&&!this.frozen){let a=this.replay.seek(this.at),o=a[this.follow],c=this.follow?[o,...a.filter(l=>l!==o)]:a;r.play({list:c,player:o,track:t.track},"replay",this.replayView===3,this.rate,this.at)}else this.sample?this.previewEngine(e):r.running&&r.silence()}paint(e){let{stage:t,pack:i,state:s,h:r}=this;if(!t||!i||!t.live)return;let a=s==="photo"?this.from:s,o=this.activeTime,c=s,l={mode:r.opts.view,left:this.left,rear:this.axes.rear,drawer:!!this.panel,freeze:this.heldOrbit};if(a==="lobby"&&(o=this.carTime,l.garage=!0,this.revPose&&!r.opts.reduced&&(l.rev=this.revPose),s==="lobby"&&(c="garage")),s==="pause"&&(c=this.lastRun||"drive"),a==="finish"&&(l.poses=this.lastFrame,o=r.opts.reduced?0:this.finishTime),a==="replay"&&(l.poses=this.replay.seek(this.at),l.mode=this.replayView,l.rear=!1,o=this.at,this.follow&&l.mode===3&&!t.close[this.follow]&&(l.mode=0),s==="replay")){this.analysis&&(l.tape=this.replay,Wm(this,l.poses[this.follow]));let d=this.layer.querySelector("[data-scrub]");d&&(d.value=this.at);let h=this.layer.querySelector(".vx-playhead");h&&(h.textContent=qt(this.at,1))}(a==="replay"||s==="photo")&&(l.follow=this.follow),t.draw(c,o,s==="replay"&&this.frozen?0:s==="replay"?e*this.rate:e,l),Li(s)&&this.hud.paint(),this.dirty=!1}tick(e){if(this.dead)return;this.raf=requestAnimationFrame(this.tick);let t=Oe((e-(this.last||e))/1e3,0,.2);if(this.last=e,!(this.busy||!this.pack||this.gpuLost||document.hidden||this.shooting)){t>.002&&t<.19&&(this.fps=this.fps?this.fps*.956+.044/t:1/t);try{if(document.querySelector("dialog[open]")&&Li(this.state)&&this.pause(),this.input.poll(),this.busy||this.dead)return;Li(this.state)&&(this.activeTime+=t),this.state==="lobby"&&(this.carTime+=t),this.stage.auto(t,this.state==="drive"),this.advance(t);let i=Li(this.state),s=this.state==="lobby"||this.state==="finish";(i||this.stage.redraw||this.dirty||s&&!this.h.opts.reduced&&e-this.paintTime>34)&&(this.paint(i||this.state==="replay"?t:0),this.paintTime=e,this.stage.redraw=!1)}catch(i){this.fallback(i)}}}dispose(){this.dead||(this.persist(),this.dead=!0,this.events.abort(),cancelAnimationFrame(this.raf),clearTimeout(this.flash),clearTimeout(this.rescue),this.observe?.disconnect(),this.input?.dispose(),this.hud?.destroy(),this.audio?.dispose(),this.stage?.dispose())}};export{jA as mount,k0 as simulation};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
