function ud(){let n=[],e=[],t=[],i=new Map,s="#070d1d",r="#e6f8ff",a="#ff4a08",o="#ffb016",c=1,l=0,h=!1;function u(F,A,V){F*=c;let P=F+","+A+","+V,z=i.get(P);return z||(z={x:F,y:A,z:V,u:0,v:0},n.push(z),i.set(P,z)),z}function d(F,A,...V){return{a:u(...F),b:u(...A),ink:V}}function f(F,A,...V){let P=V.map($=>{let te=[];for(let se=0;se<$.length;se+=3)te.push(u($[se],$[se+1],$[se+2]));return te});(l?t:e).push({ink:F,width:A,path:P,visible:l,detail:h})}let m=(F,...A)=>f(F,0,...A),x=(F,A,...V)=>f(F,A,...V);function g(F){for(let A of[-1,1])c=A,F(A);c=1}function p(F,A,V){let P=47-V,z=47,$=d([P,F,0],[z,F,1],"#080e19","#1d2634","#121928","#050a13");m("#030a1799",[P-2,F,0],[P-2,F-10,0,z+1,F-10,0,z+1,F,0],[z+1,F+10,0,P-2,F+10,0,P-2,F,0]),m($,[P,F,A*2],[z,F,A*2],[z,F-A,A*2,z,F-A,A],[z,F-A,0,z-3,F-6,0],[P+3,F-6,0],[P,F-A,0,P,F-A,A]);for(let Ae=1;Ae<4&&F<0;Ae++){let be=P+V*Ae/4;x("#050b16",.85,[be,F-A,A],[be,F-A,2,be,F-5,.3])}function te(Ae,be){let X=be*.5523;m(Ae,[z,F-be,A],[z,F-be,A+X,z,F-X,A+be,z,F,A+be],[z,F+X,A+be,z,F+be,A+X,z,F+be,A],[z,F+be,A-X,z,F+X,A-be,z,F,A-be],[z,F-X,A-be,z,F-be,A-X,z,F-be,A])}l=c,te("#090d16",A),h=!0;let se=d([z,F,A*.2],[z,F,A*1.8],"#36405a","#c3d6e6","#505b74","#f2feff");te(se,A*.77),te("#141c2b",A*.68),m("#ff4a17",[z,F-6,A-4],[z,F-9,A,z,F-6,A+4],[z,F-4,A+3],[z,F-4,A-3]);let Ee=(Ae,be)=>[z,F+Math.cos(Ae)*A*be,A+Math.sin(Ae)*A*be];for(let Ae=0;Ae<6;Ae++){let be=Ae*Math.PI/3;m(se,Ee(be,.15),Ee(be+.2,.72),Ee(be+.48,.72),Ee(be+.6,.15))}te(o,2.4),te(s,1.4),l=0,h=!1}g(()=>{p(36,13,13),p(-35,14,17)}),m(s,[-44,57,3],[44,57,3],[44,-47,3],[35,-55,4],[-35,-55,4],[-44,-47,3]),g(()=>{m(s,[47,50,5],[42,22,3],[47,-21,3],[46,-49,7],[44,-40,25],[44,37,23]),m(d([44,0,2],[44,0,26],"#50101a",a,"#ffb32a","#882013"),[45,52,5],[47,50,16,47,45,28,44,36,28],[45,26,28,44,18,18,42,18,7],[47,-13,5],[47,-25,17,47,-25,30,44,-36,30],[46,-46,30,46,-50,20,45,-49,9],[43,-53,7],[45,-50,14,47,-47,28,46,-34,28],[46,-20,28,46,-21,4,46,-20,4],[43,21,4],[45,28,33,45,48,33,45,49,6]),m("#0e1828",[43,14,13],[44,-23,25],[46,-13,7]),x(a,1.5,[43,21,4],[47,-18,4])}),e.push(...t);let v=[0,65,17],y=[0,-54,27],b=d([-46,0,22],[46,0,22],"#ad250d","#ffae14","#fe6708","#ff8d0b","#ffcc39","#ff7312","#e53c0a");m(b,v,[36,65,18,47,53,24,46,34,27],[45,13,28,37,7,18,42,-11,21],[47,-24,31,49,-43,32,42,-50,25],[34,-55,27,17,-54,27,...y],[-17,-54,27,-34,-55,27,-42,-50,25],[-49,-43,32,-47,-24,31,-42,-11,21],[-37,7,18,-45,13,28,-46,34,27],[-47,53,24,-36,65,18,...v]),g(F=>{m("#74160f",[43,17,25],[36,4,20,32,-19,21,43,-38,30],[31,-19,22,33,13,23,36,36,27]),m(s,[40,13,24],[34,-2,20,33,-11,19,40,-23,26],[31,-14,21,35,15,22,38,31,27]),m(d([29,19,27],[46,15,25],a,"#ff9b0a","#fff3ad","#e53d09"),[26,39,22],[40,68,24,51,43,32,43,16,25],[40,31,29,35,33,28,26,39,22]),x("#fffac2",1.25,[43,49,26],[47,38,29,44,21,27,41,13,23]),x(s,2.4,[26,18,28],[36,17,31]),m(s,[33,16,30],[32,20,37,45,20,35,43,17,32],[41,14,29,33,16,30]),x(F>0?"#ffe9b6":o,1.4,[34,18,33],[36,20,36,42,18,34])});let _=d([0,24,43],[0,-26,24],"#1b3853","#0f203d","#29486d","#071326","#0d1728");m(_,[0,35,27],[27,35,26,29,17,28,30,-32,23],[0,-40,28,-30,-32,23],[-29,17,28,-27,35,26,0,35,27]),g(()=>{m(s,[29,28,26],[26,18,45,21,21,45,16,8,46],[18,-17,40,28,-33,25],[31,-13,19,31,10,20,29,28,26]),m(d([23,0,43],[30,0,22],"#94dbf8","#193353","#071326","#3b6080"),[29,26,26],[27,21,38,22,11,45,19,8,44],[22,-7,42,28,-23,30],[31,-10,24,30,12,23,29,26,26]),x("#7eaecc",.7,[30,16,26],[31,8,24,30,-13,25,28,-23,30]),x("#0a1828",2,[24,-1,39],[30,-7,26])});let S=d([-22,5,45],[22,5,45],"#ae2209","#ff8409","#ffbc24","#ff8408","#ffeb86","#f75909");m(S,[-22,13,42],[-21,29,44,21,29,44,22,13,42],[20,-6,44],[14,-12,45,-14,-12,45,-20,-6,44]),x("#ffeda4",1.2,[-21,15,42],[-17,29,44,17,29,44,21,15,42]),m("#281923",[-7,24,44],[7,24,44],[7,-10,44],[-7,-10,44]),m("#fff8e4",[-4,24,44],[4,24,44],[4,-10,44],[-4,-10,44]),m(d([0,-6,45],[0,-35,26],"#041329","#276080","#16334e","#071529","#0b172b"),[-19,-5,44],[-13,-11,45,13,-11,45,19,-5,44],[23,-21,38,25,-35,27],[6,-38,27,-6,-38,27,-25,-35,27],[-23,-21,38,-19,-5,44]),m("#9ee7ff63",[-18,-6,44],[-16,-9,45,-7,-9,45],[-19,-22,35],[-22,-20,36]),m("#c5f8ff7a",[12,-9,45],[17,-8,44,18,-6,44],[6,-17,40],[1,-17,40]),x("#bdf4ff",.85,[-18,-6,44],[-12,-11,45,12,-11,45,18,-6,44]);for(let F=0;F<4;F++){let A=-21-F*4,V=36-F*2.35,P=20+F;x(s,2.7,[-P,A,V],[0,A-3,V-1,P,A,V]),x("#53728d",.7,[-P,A,V+.9],[0,A-3,V,P,A,V+.9])}g(()=>{m(d([19,-18,38],[42,-24,30],"#fc5509","#ffa518","#fff49a","#ee4707","#9c240c"),[20,15,43],[24,4,41,28,-26,34,39,-39,29],[23,-43,27],[24,-25,36,17,-9,46,20,15,43]),x("#ffed96",1.1,[20,9,44],[23,-5,43,25,-30,35,35,-39,29]),m(d([30,-30,26],[47,-33,27],"#db3608","#ff9e14","#ffdd58","#ff7412","#bc230d"),[31,-6,22],[47,-10,28,49,-37,37,44,-46,28],[40,-52,25,29,-54,27],[33,-31,30,36,-19,30,31,-6,22]),x("#fffcd1",1.6,[38,-15,28],[42,-25,33,43,-40,32,41,-47,28]);for(let F=0;F<3;F++){let A=-21-F*4;x("#84250b",1.6,[34,A,29],[38,A-2,31])}});let E=d([0,-54,27],[0,-56,5],"#ff8b16","#e43207","#9f1f0a","#ff6809","#681112");m(E,[-42,-50,25],[-34,-55,27,-17,-54,27,...y],[17,-54,27,34,-55,27,42,-50,25],[48,-47,18,45,-50,8,38,-52,7],[28,-56,4,-28,-56,4,-38,-52,7],[-45,-50,8,-48,-47,18,-42,-50,25]),m(d([0,-54,24],[0,-55,10],"#071020","#19293b","#030510"),[-44,-50,23],[-36,-55,25,36,-55,25,44,-50,23],[41,-54,13,34,-55,12],[0,-56,9,-34,-55,12],[-41,-54,13,-44,-50,23]),m(s,[-43,-52,6],[-36,-55,7,-24,-56,15,-18,-56,15],[18,-56,15],[24,-56,15,36,-55,7,43,-52,6],[38,-53,3],[0,-62,.3,-38,-53,3]),x("#5d7186",.8,[-29,-55,9],[-20,-56,14],[20,-56,14],[29,-55,9]);for(let F=-3;F<=3;F++){let A=F*6;m("#293848",[A-1,-57,8],[A+1,-57,8],[A+.6,-58,1],[A-.6,-58,1])}let k=d([0,-56,14],[0,-58,6],"#ecf6ff","#7890a3","#29334a","#b8c5ce"),T=[];g(()=>{m(k,[7,-56,13],[19,-56,13],[23,-56,7],[8,-58,7]),m("#010516",[8,-56,12],[18,-56,12],[21,-56,8],[9,-58,8]),T.push(u(14,-57,10)),x("#ff9b27",1.2,[26,-55,9],[39,-53,7,44,-50,11]);let F=[[4,-55,19],[15,-55,18,32,-54,21,41,-51,21],[37,-53,16,31,-55,16]];x("#881124",5.8,...F),x("#ff1532",3.3,...F),x("#ffbec6",1.25,...F),x("#ff435a",1,[19,-55,16],[29,-55,17]);for(let A=0;A<3;A++)x("#263446",.85,[5,-55,17-A*1.5],[16,-55,17-A*1.5])}),m(r,[-3,-55,21],[0,-55,21.5],[3,-55,21],[0,-55,17]),m(s,[-1.4,-55,20.5],[1.4,-55,20.5],[0,-55,18.7]),g(()=>{m(s,[17,-49,26],[16,-42,35],[20,-42,35],[22,-49,26]),x("#7c94a6",1,[20,-49,26],[18,-42,34])}),m("#030912",[-43,-45,34],[0,-52,33,43,-45,34],[43,-45,31],[0,-52,30,-43,-45,31]),m(d([0,-34,36],[0,-49,33],"#76879b","#26374c","#071225","#243347"),[-43,-33,35],[0,-46,34,43,-33,35],[43,-45,34],[0,-52,33,-43,-45,34]),x("#d5e5ee",.85,[-43,-33,35],[0,-46,34,43,-33,35]),x("#ffae22",.85,[-43,-45,32],[0,-52,31,-43,-45,32]),g(()=>{m(a,[41,-33,35],[44,-31,37],[44,-47,37],[41,-47,30]),x("#ffffc3",1.2,[43,-31,37],[43,-47,37]);for(let F=0;F<3;F++){let A=27+F*4;x(F?r:o,2,[A,-37+F,35],[A+3,-45,34])}});let w=e.length;g(()=>{let F=[[4,-55,19],[15,-55,18,32,-54,21,41,-51,21],[37,-53,16,31,-55,16]];x("#ff19343b",14,...F),x("#ff17378e",8,...F),x("#ff4c42",4,...F),x("#fff5cc",2.4,...F)}),x("#ff2929",2,[-8,-55,23],[8,-55,23]);let C=e.length;m("#56eaff",[-43,-48,5],[-49,-32,7,-46,-6,9,-45,10,9],[-46,35,24,-47,51,28,-19,32,28],[-22,11,45],[-20,29,44,20,29,44,22,11,45],[19,32,28],[47,51,28,46,35,24,45,10,9],[46,-6,9,49,-32,7,43,-48,5],[27,-61,2,-27,-61,2,-43,-48,5]),m("#56eaff",[-46,34,26],[0,71,16,46,34,26],[44,-44,27],[0,-56,26,-44,-44,27]),m("#56eaff",[-21,12,43],[0,32,45,21,12,43],[26,-34,28],[-26,-34,28]);let U=e.length;x("#e5ffff",2.4,[-42,-45,34],[0,-52,33,42,-45,34]),x("#096380",2.5,[-26,-35,27],[-19,-5,44],[0,-11,45,19,-5,44],[26,-35,27]),x("#efffff",3,[-38,-51,20],[0,-57,16,38,-51,20]);let D=[...new Set(e.slice(C).flatMap(F=>F.path.flat()))],O=0;return i.clear(),function(A,V,P,z,$,te,se,Ee){let Ae=Math.cos(V),be=Math.sin(V),X=Math.sin(P),ee=Math.cos(P);A.save(),A.scale(z/100,z/100),O++;for(let pe of Ee?D:n){let le=pe.y*Ae-pe.x*be,Ne=380/(380+le*ee);pe.u=(pe.x*Ae+pe.y*be)*Ne,pe.v=12-(le*X+pe.z*ee)*Ne}A.lineJoin=A.lineCap="round";let ge=Ee?e.length:$?C:w;Ee&&A.beginPath();for(let pe=Ee?C:0;pe<ge;pe++){let le=e[pe];if(le.visible&&le.visible*be<.125||z<85&&(le.detail||le.width>0&&le.width<1))continue;(!Ee||pe>=U)&&A.beginPath();let Ne=le.path;A.moveTo(Ne[0][0].u,Ne[0][0].v);for(let N=1;N<Ne.length;N++){let Ze=Ne[N],Fe=Ze[0],Pe=Ze[1],we=Ze[2];we?A.bezierCurveTo(Fe.u,Fe.v,Pe.u,Pe.v,we.u,we.v):Pe?A.quadraticCurveTo(Fe.u,Fe.v,Pe.u,Pe.v):A.lineTo(Fe.u,Fe.v)}if(le.width||A.closePath(),Ee&&pe<U){pe===U-1&&(A.fillStyle="#56eaff",A.fill());continue}let je=le.ink;if(je.a){let{a:N,b:Ze,ink:Fe}=je;if(je.frame!==O){je.frame=O;let Pe=A.createLinearGradient(N.u,N.v,Ze.u,Ze.v);for(let we=0;we<Fe.length;we++)Pe.addColorStop(we/(Fe.length-1),Fe[we]);je.gradient=Pe}je=je.gradient}le.width?(A.strokeStyle=je,A.lineWidth=le.width,A.stroke()):(A.fillStyle=je,A.fill())}if(te&&!Ee)for(let pe of T){let le=Math.sin(se*54+pe.x),Ne=32+6*le;A.save(),A.translate(pe.u,pe.v),A.rotate(V*1.25);let je=A.createLinearGradient(0,0,0,Ne);je.addColorStop(0,"#eaffff"),je.addColorStop(.24,"#25eaff"),je.addColorStop(1,"#365aff00"),A.fillStyle=je,A.beginPath(),A.moveTo(-7,-2),A.lineTo(7,-2),A.lineTo(0,Ne),A.fill(),A.fillStyle="#ffffff",A.beginPath(),A.moveTo(-4,-1),A.lineTo(4,-1),A.lineTo(0,13+3*le),A.fill(),A.restore()}A.restore()}}var Ma=`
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
`;function nm(n,e,t=!1){let i=t?Math.abs(n):Math.hypot(n,e),s=t?.135:.17;if(i<=s)return[0,0];let r=Math.min(1,(i-s)/(1-s))/i;return[n*r,t?0:e*r]}function Sa(n,{axis:e="xy",directions:t,label:i,enabled:s=()=>!0,onMove:r,secondary:a=[]}){let o=e==="x",c="M16 45 L11 50 L16 55 M84 45 L89 50 L84 55"+(o?"":" M45 84 L50 89 L55 84"+(t==="three"?"":" M45 16 L50 11 L55 16"));n.classList.add("jvp-stick"),n.setAttribute("role","group"),n.setAttribute("aria-label",i),n.innerHTML=`<svg class="jvp-ring" aria-hidden="true" viewBox="0 0 100 100"><path d="${c}"/></svg><span class="jvp-knob" aria-hidden="true"></span>`;let l=n.lastElementChild,h=new AbortController,u=(_,S,E)=>_.addEventListener(S,E,{signal:h.signal});for(let _ of a)u(_,"pointerdown",S=>{S.pointerType==="touch"&&!S.isPrimary&&s()&&(S.preventDefault(),_.click())});let d=null,f=0,m=0,x=1,g=0,p=0,v=0;function y(){if(d===null)return;let _=d;d=null,n.hasPointerCapture(_)&&n.releasePointerCapture(_),n.removeAttribute("data-active"),l.style.transform="",p=v=0,r(0,0)}function b(_){if(_.pointerId!==d)return;if(!s()){y();return}let[S,E]=nm((_.clientX-f)/x,(_.clientY-m)/x,o);S===p&&E===v||(p=S,v=E,l.style.transform=`translate3d(${S*g}px,${E*g}px,0)`,r(S,E))}u(n,"pointerdown",_=>{if(_.button!==0||d!==null||!s())return;let S=n.getBoundingClientRect(),E=Math.min(S.width,S.height);E&&(_.preventDefault(),n.setPointerCapture(_.pointerId),d=_.pointerId,f=S.left+S.width*.5,m=S.top+S.height*.5,x=E*.34,g=E*.26,n.setAttribute("data-active",""),b(_))}),u(n,"pointermove",b);for(let _ of["pointerup","pointercancel","lostpointercapture"])u(n,_,S=>{S.pointerId===d&&y()});u(n,"contextmenu",_=>_.preventDefault());for(let _ of["blur","pagehide","orientationchange","resize"])u(window,_,y);return u(document,"visibilitychange",y),u(document,"fullscreenchange",y),{reset:y,destroy(){h.abort(),y()}}}var{sin:qi,cos:Zc,abs:$n,min:Rn,max:nn,exp:im,round:On,floor:zn,PI:gd}=Math,Ta=gd*2,Yt=1/120,sm=12,xd=6,vd=3600,Nn=(n,e,t)=>Rn(t,nn(e,n)),ji=(n,e,t)=>n+(e-n)*t;function vi(n,e,t){let i=[],s=[],r=[],a=[],o=0;for(let[c,l=0,h,u,d]of t){i.push([c,l]),d&&s.push(o);let f=o+On(c*.44);u&&r.push([f,u]),h!=null&&a.push([u?f-44:o+On(c*.55),h]),o+=c}return{name:n,medals:e,road:i,checks:s,jumps:r,pads:a}}var bi=[{name:["Aube alpine","Alpine dawn"],medals:[22,27,37],road:[[122],[123,68],[226],[135,-72],[128,-58],[198],[121,54],[167]],checks:[242,714,1044],jumps:[[356,32],[822,36]],pads:[[62,0],[298,4],[508,-5],[768,-4],[985,4],[1110,-4]]},{name:["Ligne de crête","Ridgeline"],medals:[29,34,47],road:[[92],[108,-68],[104,60],[191],[132,85],[117,-88],[208],[135,-87],[103,66],[210],[110,56],[88]],checks:[307,742,1190],jumps:[[405,39],[858,41],[1298,43]],pads:[[52,-5],[250,4],[365,-5],[557,5],[818,4],[993,-6],[1140,5],[1253,-5],[1462,6]]},{name:["Zénith","Zenith"],medals:[37,44,56],road:[[106],[146,99],[117,-88],[209],[142,-105],[113,76],[203],[146,100],[147,-93],[185],[144,-98],[214],[119,84],[100]],checks:[373,834,1336,1663],jumps:[[480,46],[944,45],[1433,46],[1770,49]],pads:[[65,6],[181,4],[313,-5],[442,5],[657,-6],[783,6],[900,-6],[1119,5],[1260,-6],[1392,6],[1581,-6],[1726,6],[1961,-5]]},vi(["Mirage","Mirage"],[22,27,37],[[254,0,0,32],[130,-51,-4],[124,0,0],[174,94,4,0,!0],[206,0,2,38],[112,45],[116,-46,-4,0,!0],[112,0,0]]),vi(["Les Méandres","River bends"],[30,36,47],[[116,0,4],[150,92,5],[120,-64],[123,72,5],[213,0,-4,41,!0],[173,-107,-5],[115,62,4],[106,-51],[224,0,3,44,!0],[138,89,6],[132,-66,-5],[154,0,-3,0,!0]]),vi(["Mesa rouge","Red Mesa"],[37,44,55],[[128,0,-5],[207,-138,-6],[110,56,4],[222,0,6,46,!0],[134,85],[130,-84,-6],[181,125,6],[230,0,-5,50,!0],[168,-111,-6],[126,-75],[200,0,5,45,!0],[116,71,5],[158,0,-6]]),vi(["Baie électrique","Electric bay"],[25,30,39],[[130,0,-2],[172,-75,-4],[135,-55],[272,0,0,35,!0],[100,39,4],[135,56],[131,58,4,0,!0],[112,-44,-4],[202,0,-2,36]]),vi(["Orbital","Orbital"],[33,39,50],[[110,0,0],[182,110,5],[116,53],[228,0,5,42,!0],[141,82,6],[135,80],[233,0,-5,39,!0],[184,-116,-6],[112,56,4],[218,0,2,45,!0],[142,-68,-6],[106,0,0]]),vi(["Minuit zéro","Midnight zero"],[38,45,57],[[110,0,5],[105,60,5],[117,-74,-5],[112,65],[196,0,-6,48,!0],[110,-72,-6],[122,83,5],[119,-75,-5],[229,0,5,47,!0],[165,108,5],[116,-78,-6],[101,56],[214,0,6,50,!0],[116,69,6],[109,-64,-5],[142,0,0]]),vi(["Caldeira","Caldera"],[26,31,42],[[110,0,2],[156,64,4],[142,63],[222,0,3,36,!0],[164,75,4],[140,59],[202,0,-3,38,!0],[118,-47,-4],[210,0,0,34]]),vi(["Pluie de cendres","Ashfall"],[31,38,49],[[114,0,-3],[139,-80,-4],[118,71,5],[202,0,5,42,!0],[198,0,0,45],[165,-101,-5],[115,64],[122,-69,-6],[210,0,-4,40,!0],[201,0,4,46],[153,97,5,0,!0],[110,0,-3]]),vi(["Éruption","Eruption"],[44,52,68],[[220,0,4,39],[143,94,6],[112,-66,-5],[214,0,-6,49,!0],[170,-120,-5],[123,83,6],[195,0,5,45,!0],[206,0,-3,50],[144,97,5],[118,-79,-6],[117,74],[208,0,6,47,!0],[178,-125,-6],[124,77,5],[119,-75,-6],[232,0,0,51,!0]])];function Qc(n,e=1){let t=n%3,i=zn(n/3),s=bi[n],r=s.road.reduce((p,v)=>p+v[0],0),a=[],o=r+221,c=new Float64Array(o),l=new Float64Array(o),h=new Float64Array(o),u=new Float64Array(o),d=new Float64Array(o),f=0;for(let[p,v=0]of s.road){let b=v*e*gd/180/(p-25);v&&a.push({s:f,end:f+p,sign:Math.sign(b),tight:$n(b)>.013});for(let _=0;_<p;_++)c[f++]=b*Rn(1,_/25,(p-_)/25)}for(let p=1;p<o;p++){l[p]=l[p-1]+.5*(c[p-1]+c[p]);let v=.5*(l[p-1]+l[p]);h[p]=h[p-1]+qi(v),u[p]=u[p-1]+Zc(v),d[p]=3.4*qi(p*.019)+1.55*qi(p*.038)}let m=s.pads.map(([p,v])=>({pos:p,x:v*e})),x=s.jumps.map(([p,v])=>({pos:p,end:p+v})),g=[0,...s.checks,r];return{index:n,spec:s,total:r,curve:c,wx:h,wz:u,heading:l,elevation:d,bends:a,checks:g,jumps:x,pads:m,level:t,world:i}}function vn(n,e){let t=zn(e);return t<0?n[0]:ji(n[t],n[t+1],e-t)}function el(n){return{track:n,s:0,x:0,v:0,dx:0,turn:0,air:0,vy:0,boost:0,clock:0,ticks:0,done:!1,missed:0,falls:0,respawn:0,check:0,times:[0],pads:0,path:[],recordable:!0,score:0,medal:-1,prevS:0,prevX:0,prevAir:0}}function fd(n){if(n.recordable){if(n.path.length>=vd*3){n.recordable=!1,n.path.length=0;return}n.path.push(On(n.s*100),On(n.x*100),On(n.air*100))}}function nl(n){n.done||(n.s=n.prevS=n.track.checks[n.check],n.v=n.check?24:0,n.braking=!1,n.x=n.prevX=n.turn=n.air=n.prevAir=n.vy=n.dx=n.boost=n.respawn=0)}function pd(n,e,t){n.respawn=.95,n.falls++,n.boost=0,e(t)}function bd(n,e){return Nn(On(8e5+n.level*3e4+(n.spec.medals[0]-e)*12e3),1,999999)}function kr(n,e){return n.spec.medals.findIndex(t=>e<=t)}var rm=()=>{};function yd(n,e,t=rm){if(n.done)return;if(n.ticks%xd===0&&fd(n),n.clock=++n.ticks*Yt,n.prevS=n.s,n.prevX=n.x,n.prevAir=n.air,n.respawn>0){n.respawn=nn(0,n.respawn-Yt),n.respawn||nl(n);return}let i=n.track,s=Nn((e.steer||0)+ +!!e.right-+!!e.left,-1,1);n.turn=ji(n.turn,s,1-im(-Yt*16)),n.boost=nn(0,n.boost-Yt);let r=n.braking=e.brake&&!n.air,a=r?21:n.boost?74:54,o=r?43:n.air?1.5:n.boost?31:n.v>a?12:19;n.v+=Nn(a-n.v,-o*Yt,o*Yt);let c=vn(i.curve,n.s);if(n.air)n.dx+=(n.turn*9-.57*n.dx)*Yt,n.vy-=24*Yt,n.air=nn(0,n.air+n.vy*Yt);else{let u=n.turn*(r?37:30)*Rn(1,n.v/20)-c*n.v*n.v*(.41+i.level*.064);n.dx+=(u-n.dx*(r?2.54:1.88))*Yt}n.x+=n.dx*Yt;let l=n.s;if(n.s+=n.v*Yt*(1-34e-5*n.dx*n.dx)/(1-n.x*c),$n(n.x)>sm+.65&&!n.air){pd(n,t,"edge");return}for(let u of i.jumps)if(l<u.pos&&n.s>=u.pos&&(n.air=3.2,n.vy=9+.042*n.v,t("jump")),!n.air&&n.s>=u.pos&&n.s<u.end){pd(n,t,"gap");return}!n.air&&n.prevAir&&t("land");for(let u of i.pads)l<u.pos&&n.s>=u.pos&&$n(u.x-n.x)<3.65&&!n.air&&(n.boost=1.38,n.pads++,t("boost"));let h=i.checks[n.check+1];if(n.s>=h){let u=n.clock-Yt*(n.s-h)/(n.s-l);n.times.push(u),n.check++,n.s>=i.total?(n.clock=u,n.done=!0,n.s=i.total,n.score=bd(i,u),n.medal=kr(i,u),fd(n),t("finish")):t("check")}}function il(n,e,t){if(!n?.path?.length||e*Yt>n.best)return!1;let i=e/xd,s=zn(i)*3,r=Rn(s+3,n.path.length-3);return s>r?!1:(t.s=ji(n.path[s],n.path[r],i%1)*.01,t.x=ji(n.path[s+1],n.path[r+1],i%1)*.01,t.air=ji(n.path[s+2],n.path[r+2],i%1)*.01,!0)}function _d(n,e){return n&&Number.isFinite(n.best)&&n.best>0&&Array.isArray(n.times)&&n.times.length===e.checks.length&&n.times.every(Number.isFinite)&&Array.isArray(n.path)&&n.path.length<=vd*3&&n.path.length%3===0&&n.path.every((t,i)=>Number.isInteger(t)&&(i%3===0?t>=0&&t<=e.total*100:$n(t)<=4800))}var Wy={route:Qc,launch:el,step:yd,back:nl,score:bd,medal:kr,replay:il,valid:_d,count:bi.length};function sl(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Je(n,e,...t){n.beginPath(),n.moveTo(t[0],t[1]);for(let i=2;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fillStyle=e,n.fill()}function zt(n,e,t,i,s,r){n.fillStyle=r,n.beginPath(),n.ellipse(e,t,i,s,0,0,Ta),n.fill()}function bn(n,e,t,i,s,...r){let a=n.createLinearGradient(e,t,i,s);return r.forEach((o,c)=>a.addColorStop(c/(r.length-1),o)),a}var Ea=[{name:["Alpes","Alps"],glow:"#8fffee",curb:"#ff4126",edge:"#fffefa",asphalt:["#7d92ac","#536178","#364153","#242d3e"],light:["#8797ad","#59667c","#3d495b","#2d3546"]},{name:["Canyon","Canyon"],glow:"#ffd287",curb:"#ba3531",edge:"#ffcd72",asphalt:["#c79377","#806060","#61474c","#402c38"],light:["#cd9d88","#896665","#694f54","#4a3440"]},{name:["Néon","Neon"],glow:"#77fafa",curb:"#fc36b2",edge:"#45ecf8",asphalt:["#9254ad","#38316a","#211d49","#10122b"],light:["#9c62ba","#423e79","#262453","#191936"]},{name:["Volcan","Volcano"],glow:"#ffac88",curb:"#241e31",edge:"#ff5633",asphalt:["#765672","#493e57","#333046","#201f30"],light:["#886682","#504860","#3b394f","#29283d"]}];function tl(n,e,t,i,s){let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,s),r.addColorStop(1,s.slice(0,7)+"00"),n.fillStyle=r,n.fillRect(e-i,t-i,i*2,i*2)}function am(n,e){for(let t=0;t<3;t++){let i=385+t*115,s=["#be7276","#914e60","#723748"][t],r=["#f9b979","#f18c4f","#dd633e"][t];n.fillStyle=bn(n,0,i-35,0,i+112,r,"#ffb16e"),n.fillRect(0,i-35,2880,900-i+35);for(let a=-175;a<3e3;){let o=55+e()*138,c=i-76-e()*(t?251:158),l=a+o*.75;Je(n,s,a-90,i,a-12,c+62,a,c,a+o,c,a+o+12,i-112,a+o+113,i),Je(n,r,l,i,l-14,c+33,l,c,a+o,c,a+o+12,i-112,a+o+113,i),Je(n,"#ffe2a68a",a,c,a+o+3,c,a+o+4,c+12,a+16,c+7,a,c+21);for(let h=0;h<7;h++){let u=c+e()*(i-c);Je(n,h&1?"#6024434a":"#ffa26350",a,u,a+o,u-3,a+o+1,u+4,a-2,u+9)}Je(n,"#50234357",a-80,i,a+17,c+44,a+o*.29,i-87,a+o*.62,i),a+=o+55+e()*208}n.fillStyle=bn(n,0,i-112,0,i+14,"#ffc07500","#ffca84ba"),n.fillRect(0,i-112,2880,126)}Je(n,"#57b7bf",460,900,1443,740,1060,629,1128,629,1700,740,1250,900),Je(n,"#ffe9a8",460,900,1443,740,1060,629,1088,629,1484,740,608,900)}function om(n,e,t){let i=["#ffe9ad","#74fff5","#ff8bef"][t];for(let s=0;s<3;s++){let r=["#78519a","#382c73","#11183d"][s],a=["#d0a6de",i,"#6cf8ff"];for(let o=-25;o<2880;){let c=30+On(e()*68),l=122+s*94+e()*212;n.fillStyle=r,n.fillRect(o,l,c,493-l),n.fillStyle="#06133172",n.fillRect(o,l,c*.32,493-l),n.fillStyle=a[s],n.fillRect(o+c-4,l,3,493-l),e()>.57&&(n.fillStyle=r,n.fillRect(o+c*.43,l-49,4,50),n.fillRect(o+c*.22,l-13,c*.48,14),zt(n,o+c*.43,l-50,3,3,"#ff5788"));for(let h=l+8;h<494;h+=11)e()>.57||(n.fillStyle=e()>.57?"#fb75eb80":"#90edffb0",n.fillRect(o+c*.4,h,c*.45,3));o+=c+e()*42}}n.fillStyle=bn(n,0,492,0,900,"#4e3b87","#242855","#0a1533"),n.fillRect(0,492,2880,408);for(let s=0;s<145;s++){let r=e()*2880,a=54+e()*330,o=[i,"#735cff","#11eaff","#fc36a5"][s%4];for(let c=0;c<a;c+=6)n.fillStyle=o+(c<35?"db":c<120?"73":"2c"),n.fillRect(r+e()*c*.08,495+c,e()*42,3)}for(let s of[840,1820]){n.save(),n.translate(s,361),n.strokeStyle=i;for(let r=0;r<24;r++)n.rotate(Ta/24),n.fillStyle="#200e45",n.fillRect(0,-109,6,109),n.fillStyle=i,n.fillRect(0,-109,1.4,109),zt(n,0,-109,6,6,r%2?i:"#ff55c7");n.lineWidth=4,n.beginPath(),n.arc(0,0,108,0,Ta),n.stroke(),Je(n,"#11183d",-44,132,-7,-4,7,-4,44,132,27,132,0,36,-27,132),zt(n,0,0,11,11,i),n.restore()}}function cm(n,e){for(let t=0;t<3;t++){let i=[540,1700,2590][t],s=[214,160,197][t],r=585;tl(n,i,s,217,"#ff5b27ee");for(let a=0;a<48;a++){let o=e()*s;zt(n,i+(e()-.6)*o,s-o,o*.5,o*.22,"#441d4240")}Je(n,"#351f3c",i-740,r,i-232,s+177,i-91,s,i+94,s,i+275,s+231,i+730,r),Je(n,"#7c3344",i-740,r,i-232,s+177,i-91,s,i-17,s,i-67,s+156,i-230,r);for(let a=0;a<19;a++){let o=i+e()*154-77,c=a%4===0,l=c?"#ff8b38":a%2?"#160f2f77":"#d748355c";for(let h=s;h<r;h+=42){let u=o+(o-i)*.15+(e()-.5)*36;Je(n,l,o,h,o+(c?7:29),h,u+(c?7:39),h+42,u,h+42),o=u,c&&tl(n,o,h,38,"#ff3409bb")}}zt(n,i,s,92,8,"#ffb632"),zt(n,i,s-1,74,5,"#fff5b7");for(let a=0;a<69;a++)zt(n,i+e()*191-95,s-e()*108,1.4,2.4,"#ffbe40")}n.fillStyle=bn(n,0,496,0,900,"#fe6a2b00","#fb3f16","#ff9e26","#92273d"),n.fillRect(0,496,2880,404);for(let t=0;t<185;t++){let i=e()*2880,s=520+e()*392,r=12+e()*131;Je(n,"#221831",i-r,s,i-10,s-r*.28,i+r,s,i-r*.47,s+12),Je(n,"#832538",i-r,s,i-10,s-r*.28,i+r*.44,s-3,i+10,s-4)}}function lm(n,e){let t=zn(n/3),i=n%3,s=sl(2240,700),r=s.getContext("2d");r.scale(s.width/2880,s.height/900);let a=[["#1687bb","#ffdd8f","#ff9465"],["#374da2","#ffb981","#f86d3e"],["#4a1f68","#f86c60","#ffb159"],["#273385","#ff8cbe","#f5bd81"],["#0b194b","#1752b7","#6bfaf8"],["#080a2b","#6827a2","#ff36b7"],["#37305d","#f67257","#ffb576"],["#191e41","#784061","#ff4732"],["#170f30","#9f2343","#ff572c"]][n-3];if(r.fillStyle=bn(r,0,0,0,450,...a),r.fillRect(0,0,2880,900),t>1)for(let c=0;c<420;c++)zt(r,e()*2880,e()*270,1.3,1.3,"#ffffffaa");let o=t===3?1260:1640;if(tl(r,o,146,238,t===2?"#ff9cfbba":"#ffce57d9"),zt(r,o,146,73,73,t===2?"#fff5ff":"#fff5bc"),t===2){for(let c=0;c<6;c++)Je(r,a[1],o-74,142+c*12,o+74,142+c*12,o+74,143+c*13,o-74,143+c*13);om(r,e,i)}else{for(let c=0;c<52;c++)zt(r,e()*2880,e()*260,e()*215,e()*6,"#ffeac535");t===1?am(r,e):cm(r,e)}return s}function hm(n){let e=2980+n*159,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;if(n>=3)return lm(n,t);let i=sl(2880,900),s=i.getContext("2d"),r=[["#1465bb","#85cdf5","#ffeabb","#789ebb"],["#103274","#87bfd5","#dcf9ed","#5e91b2"],["#24265f","#e37882","#ffe49d","#394270"]][n];s.fillStyle=bn(s,0,0,0,900,...r),s.fillRect(0,0,2880,900);let a=s.createRadialGradient(1760,99,28,1760,99,246);a.addColorStop(0,"#fffbc8"),a.addColorStop(.28,"#fffeb962"),a.addColorStop(1,"#ffed9200"),s.fillStyle=a,s.fillRect(1500,0,510,370);for(let c=0;c<45;c++){let l=t()*2880,h=t()*190;for(let u=0;u<7;u++)zt(s,l+t()*120,h+t()*18,90*t(),3+t()*7,"#ffffff3c")}for(let c=0;c<5;c++){let l=285+c*124,h=["#c9e5f4","#a6c2dd","#769bbc","#628caa","#456986"][c],u=["#7698bf","#4c70a1","#254f7d","#183b64","#0e354e"][c],d=[],f=0;for(let x=-15;x<2920;x+=5){f=.81*f+t()*19-9.5;let g=c*591+x,p=l+f+Math.sin(g*.009)*74+Math.cos(g*.023)*21+Math.cos(g*.041)*9;d.push(p)}s.save(),s.beginPath(),s.moveTo(-20,900);for(let x=0;x<d.length;x++)s.lineTo(x*5-15,d[x]);s.lineTo(2910,900),s.closePath(),s.fillStyle=bn(s,0,l-90,0,l+150,u,h,u),s.fill(),s.clip();for(let x=0;x<d.length-1;x+=3){let g=x*5-15,p=d[x],v=d[Rn(x+3,d.length-1)],y=v-p,b=72+t()*138,_=b*(.73+t()*.45),S=y>0;if(Je(s,S?"#ffe9c57a":"#122a5745",g-7,p-12,g+16,v-10,g-b*.28,p+_*.46,g-b,p+_,g-b*.38,p+_*.39),c<3){let k=nn(3,(l+45-p)*.57+t()*14);Je(s,S?"#fff5e3":"#b8d7f0",g-11,p-20,g+19,v-14,g+11-k*.36,v+k*.44,g-1-k*.94,p+k,g-k*.53,p+k*.41,g-k*.8,p+k*.43)}}if(s.restore(),c>2)for(let x=0;x<d.length;x++){let g=x*5-15,p=d[x],v=4+t()*20;Je(s,u,g-5,p+7,g,p-v,g+5,p+7)}let m=bn(s,0,l-54,0,l+179,"#def6ff00","#bddffb38","#dfedf89c");s.fillStyle=m,s.fillRect(0,l-54,2880,900-l+54);for(let x=0;x<78;x++){let g=t()*3e3,p=l+50+t()*117;for(let v=0;v<7;v++)zt(s,g+t()*220-120,p+t()*32,50+t()*90,5+t()*18,"#f0fcff36")}}let o=s.createRadialGradient(1760,99,19,1760,99,500);return o.addColorStop(0,"#fffadaec"),o.addColorStop(.21,"#ffe09161"),o.addColorStop(1,"#ffb87700"),s.fillStyle=o,s.fillRect(1230,0,1060,620),n===2&&(s.fillStyle=bn(s,0,0,0,900,"#66206500","#ff894a44","#0b1c54a0"),s.fillRect(0,0,2880,900)),i}function dm(n,e){let t=n.getContext("2d",{alpha:!1}),i=ud(),s=sl(40,512),r=s.getContext("2d");Je(r,bn(r,0,0,0,512,"#426285","#426285","#42628500"),0,512,13,0,26,0,39,512),Je(r,bn(r,0,0,0,512,"#e5f6ff","#d7e8f2","#d7e8f200"),15,512,18,0,26,0,39,512);let a=matchMedia("(prefers-reduced-motion: reduce)"),o,c,l,h=-10,u=0,d=Array.from({length:228},()=>({})),f={},m={},x,g=-1,p=0,v=0,y=1;function b(){let D=Ea[zn(nn(0,g)/3)];o=bn(t,0,v*.22,0,v,...D.asphalt),c=bn(t,0,v*.2,0,v,...D.light)}let _=()=>Rn(window.devicePixelRatio||1,1.55,Math.sqrt(135e4/nn(1,p*v)));function S(){let D=n.getBoundingClientRect();p===D.width&&v===D.height&&y===_()||(p=nn(1,D.width),v=nn(1,D.height),y=_(),n.width=On(p*y),n.height=On(v*y),t.setTransform(y,0,0,y,0,0),b(),l=bn(t,0,0,p,0,"#02183638","#051b3200","#051b3200","#071a351f"))}function E(D,O,F,A,V,P=0){t.beginPath(),t.moveTo(D.x+F*D.sx,D.y+F*D.sy+P*D.k+.52),t.lineTo(D.x+A*D.sx,D.y+A*D.sy+P*D.k+.52),t.lineTo(O.x+A*O.sx,O.y+A*O.sy+P*O.k-.44),t.lineTo(O.x+F*O.sx,O.y+F*O.sy+P*O.k-.44),t.fillStyle=V,t.fill()}function k(D,O,F,A){if(!(D+12*F<0||D-12*F>p)){t.save(),t.translate(D,O),t.scale(F,F),t.drawImage(s,-1.2,0,2.4,48),t.rotate(A);for(let V=0;V<3;V++)Je(t,"#60809c",-.16,0,-.8,-3,.18,-11,.38,-3,.1,0),Je(t,"#fff9ec",-.16,0,-.62,-3,.18,-11,.38,-3,.1,0),Je(t,"#ec673e",-.12,-8,.14,-10,.21,-9.6,.27,-8),t.rotate(Ta/3);zt(t,0,0,.79,.79,"#406185"),zt(t,.13,-.1,.59,.59,"#eff7ff"),t.restore()}}function T(D,O,F,A,V){if(!D){k(O,F,A,V);return}if(!(O+12*A<0||O-12*A>p)){if(t.save(),t.translate(O,F),t.scale(A,A),D===1)t.translate(0,-4+qi(V)*2),Je(t,"#80402a",-1.6,2,1.6,2,1,7,-1,7),t.fillStyle="#522337",t.fillRect(-1.3,6,2.6,2),Je(t,"#da352b",-5.8,-5,5.8,-5,1.6,4,-1.6,4),zt(t,0,-6,5.9,5.8,"#da352b"),zt(t,0,-6,3.8,5.8,"#ffecaf"),zt(t,0,-6,1.7,5.8,"#f27425"),Je(t,"#ffecaf",-3.8,-5,3.8,-5,1,4,-1,4),Je(t,"#f27425",-1.7,-5,1.7,-5,.43,4,-.43,4);else if(D===2){t.drawImage(s,-1.2,0,2.4,48);for(let P=0;P<3;P++){let z=P*5-5;Je(t,"#201739",-4,z,-4,z-4,0,z-6,4,z-4,4,z,0,z-2),Je(t,P&1?"#52fff7":"#ff4cbd",-4,z-1,-4,z-3,0,z-5,4,z-3,4,z-1,0,z-3)}}else{for(let P of[-1,1])t.fillStyle="#792636",t.fillRect(P*6-1,-5,2,47),t.fillStyle="#ff6938",t.fillRect(P*6,-5,.5,39);t.fillStyle="#d5452b",t.fillRect(-9,0,18,1.4),t.fillRect(-1,-6,2,7),Je(t,"#ff5e29",-11,-9,0,-7,11,-9,10,-5,0,-4,-10,-5),Je(t,"#1b142c",-12,-11,0,-9,12,-11,11,-8,0,-6,-11,-8)}t.restore()}}function w(D,O,F){let A=D.k,V=D.x+D.sx*O,P=D.y+D.sy*O;t.fillStyle="#132237",t.fillRect(V-.17*A,P-5.3*A,.34*A,5.3*A),t.fillStyle="#ffce20",t.fillRect(V-2.6*A,P-7*A,5.2*A,4.2*A);let z=A*F;for(let $ of[-1,1]){let te=V+$*z;Je(t,"#14223d",te-z,P-6.7*A,te,P-6.7*A,te+1.23*z,P-4.9*A,te,P-3.1*A,te-z,P-3.1*A,te+.23*z,P-4.9*A)}}function C(D,O,F){let A=D.k,V=D.sx*13,P=D.sy*13,z=O?"#ff561c":"#08d1c5";for(let te=-1;te<2;te+=2){let se=D.x+te*V,Ee=D.y+te*P;t.fillStyle="#14223c",t.fillRect(se-.87*A,Ee-10*A,1.74*A,10.5*A),t.fillStyle=z,t.fillRect(se-.57*A,Ee-8*A,1.14*A,7.6*A),t.fillStyle="#fff",t.fillRect(se-.57*A,Ee-6*A,1.14*A,1.12*A)}t.save(),t.translate(D.x,D.y-A*10),t.rotate(Math.atan2(P,V));let $=Math.hypot(V,P);t.fillStyle="#172542",t.fillRect(-$-.85*A,-1.7*A,2*$+1.7*A,3.8*A),t.fillStyle=z,t.fillRect(-$-.85*A,1.1*A,2*$+1.7*A,A),t.fillStyle="white";for(let te of[-1,1])for(let se=0;se<6;se++)t.fillRect(te*($+(.25-se*.83)*A)-.39*A,(se%2-1.08)*A,.79*A,.79*A);A>2.7&&(t.font="italic 900 "+On(A*2.35)+"px system-ui",t.textAlign="center",t.textBaseline="middle",t.fillText(O?e:"CP 0"+F,0,-.17*A)),t.restore()}function U(D,O,F,A){p||S();let V=D.track,P=Ea[V.world];g!==V.index&&(g=V.index,x=hm(g),b());let z=ji(D.prevS,D.s,O),$=ji(D.prevX,D.x,O),te=ji(D.prevAir,D.air,O),se=vn(V.wx,z),Ee=vn(V.wz,z),Ae=vn(V.elevation,z)+te*.19,be=vn(V.heading,z+16),X=Zc(be),ee=qi(be),ge=qi(be*.65)*.37,pe=nn(3.2*v,p*1.38);te===0&&u>0&&!D.respawn&&(h=D.clock),(A||D.clock<h)&&(h=-10),u=te;let le=a.matches?0:Nn((D.v-30)/44,0,1),Ne=a.matches?0:Nn(1-(D.clock-h)*3.2,0,1),je=(A?1.13:1)*(1-le*.09),N=Rn(.92*v,1.19*p)*je,Ze=A&&(p>=745||p>v*1.52),Fe=p*(Ze?.725:.5),Pe=v*((A?Ze?.717:.775:.779)-le*.02+Ne*.014),we=$*.69+(a.matches?0:D.turn*.35);t.drawImage(x,(p-pe)*(.5+ge),0,pe,v);function st(M,I,G){let Y=nn(0,I),j=vn(V.wx,Y)-se,xe=vn(V.wz,Y)-Ee+Rn(0,I),Q=40+.74*(xe*X+j*ee),re=N/Q,me=vn(V.heading,Y)-be,ne=j*X-xe*ee-we,ce=vn(V.elevation,Y)+G-Ae,Me=(xe*X+j*ee)*v*.436;return M.d=I,M.k=re,M.x=Fe+ne*re,M.y=Pe-Me/Q-ce*re*.7,M.sx=(Zc(me)+ne*.74*qi(me)/Q)*re,M.sy=qi(me)*(v*.436*40-ce*N*.52)/(Q*Q),M}function Ce(M,I,G){let Y=M.k,j=M.x+M.sx*I.x,xe=M.y+M.sy*I.x,Q=!G&&D.respawn>0,re=Nn(Y*(A?11.2:8.2),20,Rn(v*.276,p*.29)),me=A?-.36:Nn(M.sy/Y*.45+(G?0:D.turn*.22+D.dx*.007),-.42,.42),ne=I.air*Y*.9;if(t.save(),t.translate(j,xe),!Q&&!V.jumps.some(Me=>M.d>Me.pos&&M.d<Me.end)){let Me=re*Nn(1-I.air*.08,.38,1);if(t.save(),t.rotate(me),zt(t,-re*.052+ne*.31,re*.068,Me*.61,Me*.4,"#06112358"),zt(t,0,re*.074,Me*.47,Me*.31,"#0309168c"),!G&&!I.air&&(D.braking||$n(D.dx)>6))for(let Ie of[-1,1]){let fe=re*.37*Ie;Je(t,"#07111d66",fe-re*.084,re*.28,fe+re*.084,re*.28,fe+re*.12-D.dx*2,re*1.35,fe-re*.13-D.dx*2,re*1.35)}t.restore()}Q&&(t.globalAlpha=D.respawn),G&&(t.globalAlpha=.38),t.translate(0,-ne+(Q?(1-D.respawn)**2*v*.84:0)),Q&&t.rotate((1-D.respawn)*3),!G&&!a.matches&&t.rotate(D.turn*.024);let ce=A?.45:.49+(I.air&&!G?Nn(D.vy*.012,-.12,.15):0);if(i(t,me,ce,re,!G&&D.braking,!G&&!Q&&D.boost>0,D.clock,G),!G&&Ne>0)for(let Me=0;Me<26;Me++){let Ie=Me%2?1:-1,fe=Ie*re*(.35+(1-Ne)*(.1+Me*.018)),Ge=re*(.28+(1-Ne)*(Me*7%13)*.053);Je(t,Me%3?"#ffce4d":"#fffca4",fe,Ge,fe+2,Ge,fe+Ie*7*Ne,Ge+14*Ne)}t.restore()}let We=zn(z)-18,yt=0;for(let M=0;M<213;M++){let I=We+M;if(I>V.total+60)break;let G=null,Y=!1,j=0;for(let Q of V.jumps)I>=Q.pos-20&&I<=Q.pos?(G=Q,j=(I-Q.pos+20)*.16):I>Q.pos&&I<Q.end&&(Y=!0);if(I%2&&!G&&!Y&&!V.checks.includes(I)&&!V.jumps.some(Q=>Q.end===I))continue;let xe=st(d[yt++],I,j);xe.gap=Y,xe.ramp=G}for(let M=yt-2;M>=0;M--){let I=d[M],G=I.d%144===0?1:-1;I.d%72===0&&I.d>=0&&I.d<z+168&&(t.globalAlpha=Nn((z+168-I.d)/36,0,.94),T(V.world,I.x+G*35*I.sx,I.y+I.sy*35*G-7*I.k,I.k*.89,I.d*.811+(a.matches?0:D.clock*.63)))}t.globalAlpha=1;let gt=il(F,D.ticks,f)&&f.s>=z-10&&f.s<z+172&&$n(f.s-z)+$n(f.x-$)>.92;for(let M=yt-2;M>=0;M--){let I=d[M],G=d[M+1],Y=I.d;if(I.gap||G.gap||I.y>v+110||I.x+16*I.k<0||I.x-16*I.k>p)continue;t.globalAlpha=Nn((z+191-Y)/50,0,1);let j=zn(Y*.25)&1;if(Y%72===0){let Q=I.k;t.fillStyle="#4b7295",t.fillRect(I.x-Q*3,I.y,Q*6,v),t.fillStyle="#9fbac6",t.fillRect(I.x-Q*3,I.y,Q*2,v)}E(I,G,-12.65,12.65,"#192a44",1.72),E(I,G,-12.65,12.65,j?"#527091":"#8198aa",.77),E(I,G,-12.65,12.65,j?P.edge:P.curb),E(I,G,-11.2,11.2,I.ramp?"#125678":zn(Y/12)&1?o:c),E(I,G,-11.25,-10.97,V.world?P.glow:"#ffffe8"),E(I,G,10.97,11.25,V.world?P.glow:"#ffffe8"),Y<z+86&&(E(I,G,-10.93,-10.06,"#03193250"),E(I,G,10.06,10.94,"#03193250"),Y%12===0&&(E(I,G,-10.88,-10.25,"#bdeeff"),E(I,G,10.25,10.88,"#bdeeff")));let xe=V.checks.indexOf(Y);if(xe===V.checks.length-1||Y===0)for(let Q=-10;Q<10;Q++)E(I,G,Q*1.1,(Q+1)*1.1,Q&1?"#fff":"#102035");else if(I.ramp){if((I.ramp.pos-Y)%5<2){let Q=G.y-1.33*G.k;Je(t,"#57f2f1",I.x-8*I.sx,I.y-8*I.sy,I.x,I.y-1.33*I.k,I.x+8*I.sx,I.y+8*I.sy,G.x+8*G.sx,G.y+8*G.sy,G.x,Q,G.x-8*G.sx,G.y-8*G.sy)}}else if(Y<z+123&&((zn(Y/7)&1)===1&&(E(I,G,-4.18,-4.04,"#c7d6de99"),E(I,G,4.04,4.18,"#c7d6de99")),$n(vn(V.curve,Y))>.005)){let Q=vn(V.curve,Y)*350;E(I,G,Q-1.62,Q-1.19,"#101d3829"),E(I,G,Q+1.19,Q+1.62,"#101d3829")}for(let Q of V.pads){if(Y<Q.pos-10||Y>=Q.pos)continue;let re=Q.x;if(E(I,G,re-4.1,re+4.1,"#ffb01a5c"),E(I,G,re-3.7,re+3.7,"#ff620f"),E(I,G,re-3.28,re+3.28,"#ffbf2f"),(Q.pos-Y)%4<2)continue;let me=I.x+re*I.sx,ne=G.x+re*G.sx,ce=I.y+re*I.sy,Me=G.y+re*G.sy;Je(t,"#fff",me-2.85*I.sx,ce-2.85*I.sy,me,ce-1.42*I.k,me+2.85*I.sx,ce+2.85*I.sy,ne+2.85*G.sx,Me+2.85*G.sy,ne,Me-1.42*G.k,ne-2.85*G.sx,Me-2.85*G.sy)}if(xe>0&&Y>z-3&&C(I,xe===V.checks.length-1,xe),Y%24===0){let Q=vn(V.curve,nn(0,Y+15));if($n(Q)>.006)w(I,Q>0?-13.7:13.7,Q>0?1:-1);else for(let re of[-1,1]){let me=I.x+re*12.3*I.sx,ne=I.y+re*12.3*I.sy;t.fillStyle="#24354c",t.fillRect(me-.14*I.k,ne-I.k*4.8,I.k*.28,I.k*4.8);let ce=re*I.k;Je(t,"#122c47",me,ne-ce*re*4.8,me+ce*1.13,ne-I.k*4.5,me+ce*1.13,ne-I.k*.78,me,ne-I.k*.25),Je(t,P.glow,me,ne-I.k*4.8,me+ce*1.13,ne-I.k*4.5,me+ce*1.13,ne-I.k*3.35,me,ne-I.k*2.9),Je(t,"#fff9e6",me,ne-I.k*2.53,me+ce*1.13,ne-I.k*2.98,me+ce*1.13,ne-I.k*2.6,me,ne-I.k*2.16)}}gt&&f.s>=Y&&f.s<G.d&&Ce(st(m,f.s,0),f,!0)}if(t.globalAlpha=1,t.fillStyle=l,t.fillRect(0,0,p,v),!a.matches&&(D.boost>0||le>.4)&&!A&&!D.respawn){let M=D.boost>0?Rn(1,D.boost*6,(1.38-D.boost)*7):le*.25;t.globalAlpha=M*.42,t.strokeStyle="#c2fbff",t.lineWidth=1.6,t.beginPath();for(let I=0;I<20;I++){let G=I%2?1:-1,Y=(I*.616+z*.045)%1,j=I*.472%1,xe=p*(.5+G*(.21+Y*.32)),Q=v*(.18+j*.7+Y*.175);t.moveTo(xe,Q),t.lineTo(xe+p*G*.042,Q+.061*v)}t.stroke(),t.globalAlpha=1}let L=0;for(let M of V.jumps)z>=M.pos-20&&z<M.pos&&(L=(z-M.pos+20)*.16);Ce(st(m,z,L),{x:$,air:te},!1)}return{resize:S,race:U}}var um=`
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
`;function md(n){return'<i class="cr-medal m'+n+'"></i>'}var fm=['<path fill="#7491d2" d="M0 29 21 9 29 14 42 2 72 28 81 15 100 29Z"/><path fill="#dff8ff" d="M11 19 21 9 28 13 22 12 20 17 18 15ZM26 17 42 2 64 21 47 12 45 16 42 11 33 19 35 13Z"/>','<circle cx="64" cy="12" r="10" fill="#ffe59e"/><path fill="#d66b41" d="M0 30 18 18 24 6H39L42 15 52 24 68 19 71 13H80L83 23 100 30Z"/><path fill="#ffb05a" d="M24 6H39L45 20 35 15 33 9H23ZM71 13H80L83 22 76 18 72 18Z"/>','<circle cx="42" cy="13" r="11" fill="#ff5dac"/><path fill="#37286b" d="M0 30V22H20V10H30V24H39V16H48V21H56V4H67V19H72V12H81V22H100V30Z"/><path stroke="#52f9fe" stroke-width="2" d="M20 24V10H29M39 22V16H47M56 23V4H65M72 22V12H80"/>','<path fill="#6a3147" d="M0 30 28 15 38 6H55L70 20 100 30Z"/><path fill="#ff5b26" d="M20 22 38 6H55L72 22 56 15 51 9 53 24 45 10 40 14 37 11Z"/><path stroke="#ffde7f" stroke-width="3" d="M38 6H55"/>'];function Ns(n){let e=zn(n*1e3);return String(zn(e/6e4)).padStart(2,"0")+":"+String(zn(e/1e3)%60).padStart(2,"0")+"."+String(e%1e3).padStart(3,"0")}function pm(n){let e=0,t=0,i=0,s=0;for(let l=0;l<n.total;l+=8)e=Rn(e,n.wx[l]),i=nn(i,n.wx[l]),t=Rn(t,n.wz[l]),s=nn(s,n.wz[l]);let r=Rn(120/nn(i-e,1),108/nn(s-t,1)),a=l=>[70+(vn(n.wx,l)-(e+i)/2)*r,64-(vn(n.wz,l)-(t+s)/2)*r],o="";for(let l=0;l<n.total;l+=15)o+=(l?"L":"M")+a(l).map(h=>h.toFixed(1)).join(" ");let c='<path d="'+o+'" stroke="#8ee5f8" stroke-width="4" fill="none" stroke-linecap="round"/>';for(let l of n.checks){let[h,u]=a(l);c+='<circle cx="'+h+'" cy="'+u+'" r="4" fill="white"/>'}return{point:a,svg:'<svg viewBox="0 0 140 128">'+c+'<circle class="cr-rival" visibility="hidden" r="5" stroke="#fff" stroke-width="2" fill="#9468ff"/><circle class="cr-dot" r="6" stroke="#fff" stroke-width="2" fill="#ff6108"/></svg>'}}function wd(n,e){let t=e.lang==="en",i=(ye,Le)=>t?Le:ye,s=e.seed>>>0,r=!s,a=e.load?.(),o=a?.v===1?a:null,c=bi.map((ye,Le)=>{let Qe=r&&o?.records?.[Le];return Qe&&_d(Qe,Qc(Le))?Qe:null}),l=s?s%3:Number.isInteger(o?.current)&&bi[o.current]?o.current:0,h=r&&o?.ghost!==!1,u=!1,d,f,m,x="menu",g=0,p=!1,v=!0,y=0,b=0,_="",S="",E=0,k=i("Pause","Pause"),T=i("Recommencer","Restart"),w=i("Dernière porte","Last gate"),C=i("Frein","Brake"),U=i("Départ","Start"),D=i("Parcours","Tracks"),O=[i("Or","Gold"),i("Argent","Silver"),i("Bronze","Bronze")],F=[i("Découverte","Easy"),i("Sport","Sport"),i("Expert","Expert")],A={left:!1,right:!1,brake:!1,steer:0},V=new Set,P=new Set,z=ye=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ye==="reset"?"M3 4v6h6M3 10a9 9 0 1 1 2 8":ye==="check"?"M5 21V4h14l-3 5 3 5H5":"M5 12h14M13 6l6 6-6 6"}"/></svg>`;n.innerHTML=`<style>${Ma}${um}</style>
 <section class="crush" aria-label="Chrono Rush">
   <div class="cr-scene">
    <canvas aria-label="${i("Course en altitude","Sky race")}"></canvas>
    <div class="cr-hud" hidden>
      <div class="cr-line"><i class="cr-fill"></i></div>
      <div class="cr-top">
        <div class="cr-stat cr-clock"><small class="cr-cp"></small><b class="cr-time"></b><span class="cr-pace"></span></div>
        <button data-act="pause" aria-label="${k}" title="${k}">Ⅱ</button>
      </div>
      <div class="cr-hint" role="status"></div>
      <div class="cr-base">
       <div class="cr-stat cr-speed"><b></b><small>km/h</small></div>
       <div class="cr-route"></div>
      </div>
    </div>
    <div class="cr-panel"></div>
   </div>
   <div class="cr-deck"><span><kbd>←</kbd><kbd>→</kbd> ${i("Diriger","Steer")}</span><span><kbd>↓</kbd> ${C}</span><span><kbd>C</kbd> ${w}</span><span><kbd>R</kbd> ${T}</span><span><kbd>P</kbd> ${k}</span></div>
   <div class="cr-touch" hidden>
     <div class="cr-stick"></div>
     <button data-act="check" title="${w}" aria-label="${w}">${z("check")}<span>${i("Porte","Gate")}</span></button>
     <button data-act="reset" title="${T}" aria-label="${T}">${z("reset")}<span>${i("Relancer","Restart")}</span></button>
     <button data-hold="brake">${C}</button>
   </div>
 </section>`;let $=ye=>n.querySelector(ye),te=$(".crush"),se=$(".cr-panel"),Ee=$(".cr-hud"),Ae=$(".cr-touch"),be=$("[data-hold=brake]"),X=Sa($(".cr-stick"),{secondary:[$("[data-act=pause]"),$("[data-act=check]"),$("[data-act=reset]")],axis:"x",label:i("Joystick de direction","Steering joystick"),enabled:()=>x==="race",onMove:ye=>{A.steer=ye}}),ee=$(".cr-time"),ge=$(".cr-speed"),pe=ge.querySelector("b"),le=$(".cr-hint"),Ne=$(".cr-cp"),je=$(".cr-pace"),N=$(".cr-fill"),Ze=dm($("canvas"),i("ARRIVÉE","FINISH")),Fe,Pe,we={},st=(ye,Le)=>{ye.textContent!==Le&&(ye.textContent=Le)};function Ce(){if(r)try{e.save({v:1,current:l,records:c,ghost:h})}catch{u=!0}}function We(ye){l=ye,d=Qc(l,s&&s>>>10&1?-1:1),f=el(d),m=pm(d),$(".cr-route").innerHTML=m.svg,Fe=$(".cr-dot"),Pe=$(".cr-rival"),te.style.setProperty("--light",Ea[d.world].glow);let Le=$(".cr-line");Le.querySelectorAll("em").forEach(Qe=>Qe.remove());for(let Qe of d.checks.slice(1,-1)){let ft=document.createElement("em");ft.style.left=Qe/d.total*100+"%",Le.append(ft)}v=!0}function yt(ye,Le,Qe=""){return`<div class="cr-buttons"><button data-act="${ye}" class="cr-primary">${Le} ${z("go")}</button>${Qe}</div>`}let gt=(ye,Le)=>`<button data-act="${ye}">${Le}</button>`,L=(ye="")=>`<div class="cr-marks">${d.spec.medals.map((Le,Qe)=>`<span title="${O[Qe]}"><span class="cr-medal m${Qe}" aria-label="${O[Qe]}"></span>${Le.toLocaleString(t?"en":"fr")} s</span>`).join("")}${ye}</div>`;function M(){let ye=Ea.map(({name:Qe},ft)=>`<button data-act="world" data-world="${ft}" aria-pressed="${d.world===ft}">
     <svg viewBox="0 0 100 30" aria-hidden="true">${fm[ft]}</svg>${Qe[+t]}</button>`),Le=F.map((Qe,ft)=>{let $t=d.world*3+ft,dn=bi[$t],tn=kr({spec:dn},c[$t]?.best);return`<button data-act="pick" data-level="${$t}" title="${dn.name[+t]}" aria-pressed="${l===$t}">${Qe}${tn<0?"":md(tn)}</button>`});return`<div class="cr-worlds" role="group" aria-label="${i("Univers","Regions")}">${ye.join("")}</div>
     <div class="cr-choices" role="group" aria-label="${D}">${Le.join("")}</div>`}function I(){if(se.hidden=x==="race",Ee.hidden=Ae.hidden=!se.hidden,se.classList.toggle("cr-center",x!=="menu"),se.hidden){se.innerHTML="",!n.classList.contains("is-full")&&Ae.offsetHeight&&te.getBoundingClientRect().bottom>innerHeight&&te.scrollIntoView({block:"end",behavior:"instant"});return}let ye=d.spec.name[+t],Le=c[l],Qe=Le?.best,ft=kr(d,Qe),$t=Le?.path?.length?`<button data-act="ghost" aria-pressed="${h}">${i("Fantôme","Ghost")} ${h?"✓":"–"}</button>`:"",dn="",tn="",qt="",Wi="";if(x==="menu"){let Xn=String(l+1).padStart(2,"0");dn=`${s?i("Défi","Challenge")+" · "+F[d.level]:Xn+"/"+bi.length} · ${d.total.toLocaleString(t?"en-US":"fr-FR")} m · ${d.bends.length} ${i("virages","turns")} · ${d.jumps.length} ${i("sauts","jumps")}`,tn=ye,r&&(Wi=M());let Fs=c.reduce(($c,Yc,Kc)=>$c+ +(kr({spec:bi[Kc]},Yc?.best)>=0),0),jc=r?`<span class="cr-details">${Fs}/${bi.length} ${i("médailles","medals")}</span>`:"",Xc=Qe?`<span class="cr-pb">${ft>=0?md(ft):""}${i("Record","Best")} ${Ns(Qe)}</span>`:"";qt=`<p><span class="cr-instruction">${i("Joystick à gauche, frein à droite. ","Steer on the left, brake on the right. ")}</span>${i("Vise les turbos orange et garde ta vitesse sur les rampes bleues.","Hit the orange boosts and keep your speed on blue ramps.")}</p>${L(Xc)}${yt("reset",U,$t+jc)}`}else if(x==="pause")dn=ye,tn=k,qt=`<p>${Ns(f.clock)} · ${f.check}/${d.checks.length-2} ${i("portes","gates")}</p>${yt("resume",i("Reprendre","Resume"),gt("reset",T)+$t+(r?gt("menu",D):""))}`;else{dn=f.medal>=0?O[f.medal]+" · "+ye:ye,tn=Ns(f.clock);let Xn=f.oldBest?f.clock-f.oldBest:0,Cr=r&&(!f.oldBest||Xn<0)?i("Nouveau record","New record"):i("Arrivée","Finish"),Fs=Xn?" · "+(Xn<0?"−":"+")+$n(Xn).toFixed(3)+" s":"";qt=`<span class="cr-details">${Cr}${Fs}</span><p><strong>${f.score.toLocaleString(t?"en-US":"fr-FR")} pts</strong> · ${f.pads} turbos · ${f.falls} ${i("chutes","falls")}</p>${L()}${u?`<p>${i("Sauvegarde locale indisponible.","Local storage unavailable.")}</p>`:""}${yt("reset",i("Rejouer","Retry"),r?gt("next",i("Suivant","Next"))+gt("menu",D):"")}`}se.innerHTML=`<div class="cr-copy">${Wi}<span class="cr-overline">${dn}</span><h2>${tn}</h2>${qt}</div>`}function G(){X.reset();for(let ye of V)be.hasPointerCapture(ye)&&be.releasePointerCapture(ye);V.clear(),j()}function Y(){P.clear(),G()}function j(){A.left=P.has("left"),A.right=P.has("right"),A.brake=P.has("brake")||V.size>0,be.classList.toggle("cr-pressed",A.brake)}function xe(ye,Le="",Qe=.83){_=ye,S=Le,E=f.clock+Qe}function Q(ye){switch(ye){case"land":e.sound("tap");break;case"boost":xe("Turbo !","hot",.55),e.sound("turbo");break;case"gap":xe(i("Trop lent pour le saut","Too slow to jump"),"bad",.95),e.sound("hit");break;case"edge":xe(i("Sortie de piste","Off track"),"bad",.95),e.sound("hit");break;case"jump":xe(i("En vol !","Airborne!"),"hot",.56);break;case"check":{let Le=f.times[f.check],Qe=c[l]?.times[f.check],ft=Qe?(Le<Qe?"−":"+")+$n(Le-Qe).toFixed(3)+" s":Ns(Le);xe("CP 0"+f.check+" · "+ft,"",.9),e.sound("good");break}case"finish":Y(),f.oldBest=c[l]?.best,r&&(!f.oldBest||f.clock<f.oldBest)&&(c[l]={best:f.clock,path:f.path,times:f.times},Ce()),x="done",I(),e.sound("win"),e.score(f.score);break}}function re(){st(ee,Ns(f.clock)),st(pe,String(On(f.v*3.6)));let ye=String(f.boost>0);ge.dataset.hot!==ye&&(ge.dataset.hot=ye),st(Ne,`${i("Portes","Gates")} ${f.check}/${d.checks.length-2}`);let Le=c[l];st(je,Le?i("Record","Best")+" "+Ns(Le.best):i("Or","Gold")+" · "+d.spec.medals[0]+" s"),N.style.transform="scaleX("+f.s/d.total+")";let Qe=m.point(f.s);if(Fe.setAttribute("cx",Qe[0]),Fe.setAttribute("cy",Qe[1]),h&&il(Le,f.ticks,we)){let[dn,tn]=m.point(we.s);Pe.setAttribute("cx",dn),Pe.setAttribute("cy",tn),Pe.setAttribute("visibility","visible")}else Pe.getAttribute("visibility")==="visible"&&Pe.setAttribute("visibility","hidden");let ft="",$t="";if(f.clock<E)ft=_,$t=S;else{let dn=d.jumps.find(qt=>qt.pos>f.s&&qt.pos<f.s+58),tn=d.bends.find(qt=>qt.s<f.s+40&&qt.end>f.s+18);if(dn)$t="hot",ft=i("Saut","Jump")+" · "+On(dn.pos-f.s)+" m";else if(tn){let qt=tn.sign>0?i("Droite  ››","Right  ››"):i("‹‹  Gauche","‹‹  Left"),Wi=tn.tight&&f.v>49;$t=Wi?"hot":"",ft=Wi?i("Freine","Brake")+" · "+qt:qt}else d.total-f.s<85&&(ft=i("Arrivée","Finish")+" · "+Math.ceil(d.total-f.s)+" m")}st(le,ft),le.dataset.kind!==$t&&(le.dataset.kind=$t)}function me(){Y(),f=el(d),x="race",b=0,y=performance.now(),xe(i("Partez !","Go!"),"hot",.56),I(),re(),e.sound("tap")}function ne(){x==="race"&&(Y(),x="pause",I())}function ce(){x==="pause"&&(x="race",y=performance.now(),I())}function Me(){x!=="race"||f.respawn||(nl(f),xe(i("Reprise","Recovered")),e.sound("tap"))}function Ie(ye){let Le=ye.target.closest("button[data-act]");if(Le)switch(Le.dataset.act){case"next":case"world":case"pick":{if(s)break;let Qe=Le.dataset.act==="next",ft=Qe?(l+1)%bi.length:Le.dataset.act==="world"?3*Number(Le.dataset.world)+d.level:Number(Le.dataset.level);x="menu",We(ft),Ce(),I(),e.sound("tap"),ye.detail||se.querySelector(Qe?".cr-primary":`[data-act="${Le.dataset.act}"][aria-pressed=true]`).focus({preventScroll:!0});break}case"menu":x="menu",We(l),I();break;case"reset":me();break;case"check":Me();break;case"pause":ne();break;case"resume":ce();break;case"ghost":h=!h,Ce(),I(),e.sound("tap");break}}let fe={ArrowLeft:"left",KeyQ:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowDown:"brake",KeyS:"brake",Space:"brake"};function Ge(ye){if(ye.defaultPrevented||ye.code==="Escape"&&n.classList.contains("is-full")||document.querySelector("dialog[open]")||ye.ctrlKey||ye.altKey||ye.metaKey||/INPUT|SELECT|TEXTAREA/.test(ye.target.tagName))return;let Le=ye.code;if(fe[Le]&&x==="race"){ye.preventDefault(),P.add(fe[Le]),j();return}ye.repeat||(Le==="KeyP"||Le==="Escape"?x==="race"?ne():ce():Le==="KeyC"?Me():(Le==="KeyR"||(Le==="Enter"||Le==="Space")&&x!=="race"&&ye.target.tagName!=="BUTTON")&&(ye.preventDefault(),x==="pause"&&Le!=="KeyR"?ce():me()))}function B(ye){fe[ye.code]&&(P.delete(fe[ye.code]),j())}function he(ye){x!=="race"||ye.button!==0||(ye.preventDefault(),V.add(ye.pointerId),be.setPointerCapture(ye.pointerId),j())}function ve(ye){V.delete(ye.pointerId)&&j()}let Re=!0;function oe(ye){if(!p){if(Re&&(Ze.resize(),Re=!1),x==="race"&&document.querySelector("dialog[open]")&&ne(),x==="race"){for(b+=Nn((ye-y)/1e3,0,.2);b>=Yt&&!f.done;)yd(f,A,Q),b-=Yt;f.done||re(),v=!0}v&&(Ze.race(f,x==="race"?b/Yt:1,h&&x==="race"?c[l]:null,x==="menu"),v=!1),y=ye,g=requestAnimationFrame(oe)}}let ie=new AbortController,Te={signal:ie.signal},qe=matchMedia("(any-pointer:coarse),(max-width:760px)"),ut=()=>te.classList.toggle("cr-hands",qe.matches||navigator.maxTouchPoints>0);qe.addEventListener("change",ut,Te),ut(),te.addEventListener("click",Ie,Te),be.addEventListener("pointerdown",he,Te);for(let ye of["pointerup","pointercancel","lostpointercapture"])be.addEventListener(ye,ve,Te);window.addEventListener("keydown",Ge,Te),window.addEventListener("keyup",B,Te),window.addEventListener("blur",ne,Te),window.addEventListener("resize",G,Te),document.addEventListener("fullscreenchange",G,Te),document.addEventListener("visibilitychange",()=>{document.hidden&&ne()},Te);let rt=new ResizeObserver(()=>{v=!0,Re=!0});return rt.observe($("canvas")),We(l),I(),oe(performance.now()),()=>{p=!0,cancelAnimationFrame(g),ie.abort(),rt.disconnect(),Y(),X.destroy()}}var{sin:rl,cos:mm,abs:fs,min:Dr,max:zs,exp:gm,round:Os,floor:cl,PI:Sd}=Math,jy=Sd*2,bt=1/120,xm=12,Td=6,Ed=3600,ol=(n,e,t)=>Dr(t,zs(e,n)),Ir=(n,e,t)=>n+(e-n)*t;function yi(n,e,t){let i=[],s=[],r=[],a=[],o=0;for(let[c,l=0,h,u,d]of t){i.push([c,l]),d&&s.push(o);let f=o+Os(c*.44);u&&r.push([f,u]),h!=null&&a.push([u?f-44:o+Os(c*.55),h]),o+=c}return{name:n,medals:e,road:i,checks:s,jumps:r,pads:a}}var Xi=[{name:["Aube alpine","Alpine dawn"],medals:[22,27,37],road:[[122],[123,68],[226],[135,-72],[128,-58],[198],[121,54],[167]],checks:[242,714,1044],jumps:[[356,32],[822,36]],pads:[[62,0],[298,4],[508,-5],[768,-4],[985,4],[1110,-4]]},{name:["Ligne de crête","Ridgeline"],medals:[29,34,47],road:[[92],[108,-68],[104,60],[191],[132,85],[117,-88],[208],[135,-87],[103,66],[210],[110,56],[88]],checks:[307,742,1190],jumps:[[405,39],[858,41],[1298,43]],pads:[[52,-5],[250,4],[365,-5],[557,5],[818,4],[993,-6],[1140,5],[1253,-5],[1462,6]]},{name:["Zénith","Zenith"],medals:[37,44,56],road:[[106],[146,99],[117,-88],[209],[142,-105],[113,76],[203],[146,100],[147,-93],[185],[144,-98],[214],[119,84],[100]],checks:[373,834,1336,1663],jumps:[[480,46],[944,45],[1433,46],[1770,49]],pads:[[65,6],[181,4],[313,-5],[442,5],[657,-6],[783,6],[900,-6],[1119,5],[1260,-6],[1392,6],[1581,-6],[1726,6],[1961,-5]]},yi(["Mirage","Mirage"],[22,27,37],[[254,0,0,32],[130,-51,-4],[124,0,0],[174,94,4,0,!0],[206,0,2,38],[112,45],[116,-46,-4,0,!0],[112,0,0]]),yi(["Les Méandres","River bends"],[30,36,47],[[116,0,4],[150,92,5],[120,-64],[123,72,5],[213,0,-4,41,!0],[173,-107,-5],[115,62,4],[106,-51],[224,0,3,44,!0],[138,89,6],[132,-66,-5],[154,0,-3,0,!0]]),yi(["Mesa rouge","Red Mesa"],[37,44,55],[[128,0,-5],[207,-138,-6],[110,56,4],[222,0,6,46,!0],[134,85],[130,-84,-6],[181,125,6],[230,0,-5,50,!0],[168,-111,-6],[126,-75],[200,0,5,45,!0],[116,71,5],[158,0,-6]]),yi(["Baie électrique","Electric bay"],[25,30,39],[[130,0,-2],[172,-75,-4],[135,-55],[272,0,0,35,!0],[100,39,4],[135,56],[131,58,4,0,!0],[112,-44,-4],[202,0,-2,36]]),yi(["Orbital","Orbital"],[33,39,50],[[110,0,0],[182,110,5],[116,53],[228,0,5,42,!0],[141,82,6],[135,80],[233,0,-5,39,!0],[184,-116,-6],[112,56,4],[218,0,2,45,!0],[142,-68,-6],[106,0,0]]),yi(["Minuit zéro","Midnight zero"],[38,45,57],[[110,0,5],[105,60,5],[117,-74,-5],[112,65],[196,0,-6,48,!0],[110,-72,-6],[122,83,5],[119,-75,-5],[229,0,5,47,!0],[165,108,5],[116,-78,-6],[101,56],[214,0,6,50,!0],[116,69,6],[109,-64,-5],[142,0,0]]),yi(["Caldeira","Caldera"],[26,31,42],[[110,0,2],[156,64,4],[142,63],[222,0,3,36,!0],[164,75,4],[140,59],[202,0,-3,38,!0],[118,-47,-4],[210,0,0,34]]),yi(["Pluie de cendres","Ashfall"],[31,38,49],[[114,0,-3],[139,-80,-4],[118,71,5],[202,0,5,42,!0],[198,0,0,45],[165,-101,-5],[115,64],[122,-69,-6],[210,0,-4,40,!0],[201,0,4,46],[153,97,5,0,!0],[110,0,-3]]),yi(["Éruption","Eruption"],[44,52,68],[[220,0,4,39],[143,94,6],[112,-66,-5],[214,0,-6,49,!0],[170,-120,-5],[123,83,6],[195,0,5,45,!0],[206,0,-3,50],[144,97,5],[118,-79,-6],[117,74],[208,0,6,47,!0],[178,-125,-6],[124,77,5],[119,-75,-6],[232,0,0,51,!0]])];function ps(n,e=1){let t=n%3,i=cl(n/3),s=Xi[n],r=s.road.reduce((p,v)=>p+v[0],0),a=[],o=r+221,c=new Float64Array(o),l=new Float64Array(o),h=new Float64Array(o),u=new Float64Array(o),d=new Float64Array(o),f=0;for(let[p,v=0]of s.road){let b=v*e*Sd/180/(p-25);v&&a.push({s:f,end:f+p,sign:Math.sign(b),tight:fs(b)>.013});for(let _=0;_<p;_++)c[f++]=b*Dr(1,_/25,(p-_)/25)}for(let p=1;p<o;p++){l[p]=l[p-1]+.5*(c[p-1]+c[p]);let v=.5*(l[p-1]+l[p]);h[p]=h[p-1]+rl(v),u[p]=u[p-1]+mm(v),d[p]=3.4*rl(p*.019)+1.55*rl(p*.038)}let m=s.pads.map(([p,v])=>({pos:p,x:v*e})),x=s.jumps.map(([p,v])=>({pos:p,end:p+v})),g=[0,...s.checks,r];return{index:n,spec:s,total:r,curve:c,wx:h,wz:u,heading:l,elevation:d,bends:a,checks:g,jumps:x,pads:m,level:t,world:i}}function Oe(n,e){let t=cl(e);return t<0?n[0]:Ir(n[t],n[t+1],e-t)}function ll(n){return{track:n,s:0,x:0,v:0,dx:0,turn:0,air:0,vy:0,boost:0,clock:0,ticks:0,done:!1,missed:0,falls:0,respawn:0,check:0,times:[0],pads:0,path:[],recordable:!0,score:0,medal:-1,prevS:0,prevX:0,prevAir:0}}function Md(n){if(n.recordable){if(n.path.length>=Ed*3){n.recordable=!1,n.path.length=0;return}n.path.push(Os(n.s*100),Os(n.x*100),Os(n.air*100))}}function Aa(n){n.done||(n.s=n.prevS=n.track.checks[n.check],n.v=n.check?24:0,n.braking=!1,n.x=n.prevX=n.turn=n.air=n.prevAir=n.vy=n.dx=n.boost=n.respawn=0)}function al(n,e,t){n.respawn=.95,n.missed=t,n.falls++,n.boost=0,e(t)}function Ad(n,e){return ol(Os(8e5+n.level*3e4+(n.spec.medals[0]-e)*12e3),1,999999)}function Rd(n,e){return n.spec.medals.findIndex(t=>e<=t)}var vm=()=>{};function hl(n,e,t=vm){if(n.done)return;if(n.ticks%Td===0&&Md(n),n.clock=++n.ticks*bt,n.prevS=n.s,n.prevX=n.x,n.prevAir=n.air,n.respawn>0){n.respawn=zs(0,n.respawn-bt),n.respawn||Aa(n);return}let i=n.track,s=ol((e.steer||0)+ +!!e.right-+!!e.left,-1,1);n.turn=Ir(n.turn,s,1-gm(-bt*16)),n.boost=zs(0,n.boost-bt);let r=n.braking=e.brake&&!n.air,a=n.race,o=a?r?0:Math.min(e.targetSpeed??99,(n.boost?a.nitro:a.top)+(n.tow||0)*4.7):r?21:n.boost?74:54,c=a?r?a.brake:n.air?1.5:e.coast?2.36+n.v*.052:n.v>o?13:n.boost?31:a.power:r?43:n.air?1.5:n.boost?31:n.v>o?12:19;n.v+=ol(o-n.v,-c*bt,c*bt),a&&!n.air&&(n.v=zs(0,n.v-Math.max(0,Math.abs(n.dx)-4.5)*.49*bt));let l=Oe(i.curve,n.s);if(n.air)n.dx+=(n.turn*9-.57*n.dx)*bt,n.vy-=24*bt,n.air=zs(0,n.air+n.vy*bt);else{let d=a?n.turn*a.grip*(r?1.2:1)*Dr(1,n.v/20)-l*n.v*n.v*(.412+i.level*.042):n.turn*(r?37:30)*Dr(1,n.v/20)-l*n.v*n.v*(.41+i.level*.064);n.dx+=(d-n.dx*(r?2.54:1.88))*bt}n.x+=n.dx*bt;let h=n.s;if(n.s+=n.v*bt*(1-34e-5*n.dx*n.dx)/(1-n.x*l),a&&fs(n.x)>10.94&&!n.air){let d=fs(n.dx);n.x=Math.sign(n.x)*10.92,n.dx=-Math.sign(n.x)*zs(1.33,d*.34),n.v*=d>4?.66:.855,n.ticks>=(n.wallUntil||0)&&(n.hits++,t("contact"),n.wallUntil=n.ticks+42),n.boost=0}else if(fs(n.x)>xm+.65&&!n.air){al(n,t,"edge");return}for(let d of i.jumps)if(h<d.pos&&n.s>=d.pos&&(n.air=3.2,n.vy=9+.042*n.v,t("jump")),!n.air&&n.s>=d.pos&&n.s<d.end){al(n,t,"gap");return}if(!n.air&&n.prevAir){if(a&&fs(n.x)>11.6){al(n,t,"edge");return}t("land")}for(let d of i.pads)h<d.pos&&n.s>=d.pos&&fs(d.x-n.x)<3.65&&!n.air&&(n.boost=1.38,n.pads++,t("boost"));let u=i.checks[n.check+1];if(n.s>=u){let d=n.clock-bt*(n.s-u)/(n.s-h);n.times.push(d),n.check++,n.s>=i.total?(n.clock=d,n.done=!0,n.s=i.total,n.score=Ad(i,d),n.medal=Rd(i,d),Md(n),t("finish")):t("check")}}function dl(n,e,t){if(!n?.path?.length||e*bt>n.best)return!1;let i=e/Td,s=cl(i)*3,r=Dr(s+3,n.path.length-3);return s>r?!1:(t.s=Ir(n.path[s],n.path[r],i%1)*.01,t.x=Ir(n.path[s+1],n.path[r+1],i%1)*.01,t.air=Ir(n.path[s+2],n.path[r+2],i%1)*.01,!0)}function ul(n,e){return n&&Number.isFinite(n.best)&&n.best>0&&Array.isArray(n.times)&&n.times.length===e.checks.length&&n.times.every(Number.isFinite)&&Array.isArray(n.path)&&n.path.length<=Ed*3&&n.path.length%3===0&&n.path.every((t,i)=>Number.isInteger(t)&&(i%3===0?t>=0&&t<=e.total*100:fs(t)<=4800))}var bm={route:ps,launch:ll,step:hl,back:Aa,score:Ad,medal:Rd,replay:dl,valid:ul,count:Xi.length};var{abs:tt,max:It,min:Kt,exp:ym,floor:_m,sqrt:Cd}=Math,sn=(n,e,t)=>Kt(t,It(e,n)),_i=(n,e,t)=>n+(e-n)*t,Ra=[{top:57.6,nitro:76,power:19.2,grip:31.6,brake:43.2,mass:1.04},{top:55.6,nitro:75,power:20.3,grip:34.1,brake:45.1,mass:.94},{top:59.4,nitro:78,power:18.3,grip:30.3,brake:43.3,mass:1.07},{top:58.3,nitro:77,power:21.1,grip:29.2,brake:39.7,mass:1.13},{top:56.15,nitro:75.5,power:19.7,grip:32.8,brake:45.6,mass:1.01}],Bs=["","Mika","Sol","Naya","Jules","Rin"],wm=[[1,.95,1,1],[.99,.74,-1,.91],[1,.93,1,.41],[.968,.59,-1,1.12],[1,.83,-1,.81],[.978,.64,1,.59]];function kd(n,e,t=4837){let[i,s,r,a]=wm[n],o=(t^(n+1)*7168641)>>>0,c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;return{difficulty:e,carry:e>0||s>.78,pace:i*[.925,.971,1][e],risk:s,side:r,line:a,rand:c,bias:c()*1.75-.875,get entropy(){return o},set entropy(l){o=l>>>0},next:0,target:0,cap:99,decision:"line",style:n,defendUntil:0,intent:0,until:0,cooldown:0,rival:-1,flank:0,lane:0,chosen:[],projections:[],skip:-1,maxBrake:0,turnError:0,think:[22,16,11][e],starts:[.094,.067,.042][e]*(.53+.67*c())}}function Mm(n,e,t){let i=Oe(n.curve,e),s=Oe(n.curve,e+38),r=Oe(n.curve,e+72);return sn((i*390+s*119-r*215)*t.line+t.bias,-6.8,6.8)}var fl=n=>n*n,Id=[18,21,24],Bn=.094;function Pd(n,e,t,i,s,r,a,o,c,l){let h=n.track,u=n.race,d=Id[e.difficulty],f=n.x,m=f,x=n.s,g=n.v,p=n.dx,v=n.air,y=n.vy,b=n.boost,_=n.turn,S=0,E=0,k=0,T=0,w=0,C=s.length,U=.412+.042*h.level;for(let D=0;D<d;D++){let O=(D+1)*Bn,F=Oe(h.curve,x),A=Oe(h.curve,x+5)*g*g*U,V=Kt(i+(b>0?15+e.difficulty*2:0),b>0?u.nitro:u.top+2),P=i>u.top*e.pace-2.27&&e.carry,z=!v&&g>V+(P?32:5.5),$=z?u.brake:v?1.5:g>V?13:b>0?31:u.power;g+=sn(V-g,-$*Bn,$*Bn),b-=Bn;let se=r&&x>r.pos&&e.difficulty!==0?_i(t,o,.76):t,Ee=sn((A+7.86*(se-m)-3.36*p)/(u.grip*(z?1.2:1)),-1,1),Ae=_i(_,Ee,.554);_=_i(_,Ee,.788),g=It(0,g-It(0,tt(p)-4.5)*.49*Bn),v>0?(p+=(Ae*9-.57*p)*Bn,y-=Bn*24,v=It(0,v+y*Bn)):p+=(Ae*u.grip*(z?1.2:1)*Kt(1,g/20)-F*g*g*U-p*(z?2.54:1.88))*Bn,m+=p*Bn;let be=x;x+=g*Bn*(1-34e-5*p*p)/(1-m*F);let X=tt(m);if(X>8.34){let ee=It(0,X-8.34);S+=ee*ee*(X>10.23?24:1.2)}if(E+=.006*p*p+.027*tt(Ae),a&&be<a.pos&&x>=a.pos){v=3.2,y=9+.042*g;let ee=a.end-a.pos,ge=ee/1.125+2.6;g<ge&&(S+=84+fl(g-ge)*3)}if(r&&be<r.pos&&x>=r.pos){let ee=tt(m-r.x);E+=Kt(ee,14)*.92*l,!v&&ee<3.42&&(b=1.38,E-=(e.difficulty===2?43:31)*l)}for(let ee=0;ee<C;ee++){let ge=s[ee],pe=ge.s[D]-x;if(tt(pe)>31)continue;let le=tt(ge.x[D]-m),je=2.28+(D*.023+.37*(1-e.risk));if(le<je+1.4&&tt(pe)<6.65){let N=It(0,je-le)*It(0,5.25-tt(pe));S+=N*15+(je+1.4-le)*(6.65-tt(pe))*.89}pe>0&&pe<16&&le<je&&(k+=.48*(16-pe)*(.92+e.risk)),pe>8&&pe<30&&le<1.53&&(w+=.24),pe<0&&pe>-6&&ge.ahead&&le>je&&(T+=e.risk*.46)}if(S>360)break}return E+=S*(1.84-e.risk)+k-T-w,E+=(e.intent===1?.4:e.intent===2?.32:.15)*fl(t-o)+.42*tt(t-f)+.41*tt(t-e.target),E+=.072*fl(t-e.target)*(S<10?1:0),E+=It(0,c-i)*1.9,E-=(x-n.s)*.43,E}function Sm(n,e,t){let i=0;for(let s of t){if(s===n||s.done||s.respawn||s.rejoin>0||s.s<n.s-35||s.s>n.s+83)continue;let r=e.projections[i];r||(r=e.projections[i]={s:new Float32Array(24),x:new Float32Array(24)}),r.ahead=s.s>n.s;for(let a=0;a<Id[e.difficulty];a++){let o=(a+1)*Bn,c=Kt(o,.57),l=s.braking?-s.race.brake:s.boost?31:s.race.power,h=s.braking?16:s.boost?s.race.nitro:s.race.top,u=sn(h-s.v,-tt(l)*c,tt(l)*c),d=s.dx*(1-ym(-1.95*o))/1.95,f=sn(s.x+d,-10.65,10.65),m=Oe(s.track.curve,s.s+s.v*o*.5);r.s[a]=s.s+(s.v*o+u*(o-c*.5))/(1-f*m),r.x[a]=f}i++}return e.projections.length=i,e.projections}function Tm(n,e,t,i,s,r){let a=n.ticks;if(!e.difficulty||a<300||n.v<25||n.air||n.respawn||n.rejoin||r&&r.pos-n.s<46)return e.intent=0,e.until=0,i;let o=t[e.rival];if(a<e.until&&o&&!o.respawn&&!o.rejoin&&!o.done){let f=o.s-n.s;if(e.intent===1&&f>-6.7&&f<24){let m=sn(o.x+e.flank*3.48,e.lane-1.6,e.lane+1.6);return _i(i,sn(m,-8.25,8.25),.8)}if(e.intent===2&&f<-6.4&&f>-26)return _i(i,e.lane,.75)}if(e.intent=0,e.until=0,s&&s.pos-n.s<36||a<e.cooldown)return i;let c,l,h=1.84,u=1.46,d=!1;for(let f of t){if(f===n||f.done||f.respawn||f.rejoin||f.air)continue;let m=f.s-n.s,x=n.v-f.v,g=tt(f.x-n.x);if(tt(m)<6.65&&g<4.2&&(d=!0),!(g>3.74)){if(m>5.2&&m<24&&x>1.3){let p=(m-4.8)/x;p<h&&(c=f,h=p)}if(m<-9.45&&m>-23&&x<-1.65){let p=(m+4.72)/x;p<u&&p>.64&&(l=f,u=p)}}}if(d)return i;if(c){let f=g=>{let p=c.x+g*3.44,v=tt(i-p)*.4+(g===e.side?0:.35);tt(p)>8.95&&(v+=100);let y=Kt(.78,h);for(let b of t){if(b===n||b===c||b.done||b.respawn||b.rejoin)continue;let _=tt(b.s-n.s+(b.v-n.v)*y),S=tt(p-b.x-b.dx*Kt(y,.32));v+=It(0,4.24-S)*It(0,10.45-_)}return v},m=f(-1),x=f(1);if(Kt(m,x)<8.7)return e.intent=1,e.rival=c.id,e.flank=m<x?-1:1,e.lane=sn(c.x+e.flank*3.44,-8.45,8.45),e.until=a+137,e.cooldown=a+170,_i(i,e.lane,.8)}else if(l&&!n.boost&&!r&&a>=e.defendUntil){let f=Oe(n.track.curve,n.s+56);if(tt(f)>.0038&&tt(Oe(n.track.curve,n.s+3))<.0034&&tt(n.x)<6.6){let m=Math.sign(f)*(3.48+e.risk);return e.lane=sn(m,n.x-2.8,n.x+2.8),e.intent=2,e.rival=l.id,e.until=a+90,e.cooldown=a+117,e.defendUntil=a+475,_i(i,e.lane,.75)}}return i}function Em(n,e,t){let i=n.track,s=n.s,r=e.difficulty,a=n.race,o=Mm(i,s+Kt(43,It(24,n.v*.61)),e),c=It(49,n.v*(1.45+r*.23)),l=i.pads.find(E=>E.pos>s&&E.pos-s<c),h=i.jumps.find(E=>E.pos>s&&E.pos-s<119);l&&e.lastPad!==l.pos&&(e.lastPad=l.pos,e.skip=e.rand()<[.47,.24,.012][r]?l.pos:-1);let u=l&&e.skip!==l.pos?1:0,d=Tm(n,e,t,o,u?l:null,h),f=Kt(a.top+3,a.top*e.pace+(n.tow||0)*4.7),m=f,x=0;for(let E=2;E<85;E+=8){let k=tt(Oe(i.curve,s+E));if(k>0){x=It(k,x);let T=Cd((.78+.24*e.risk)*a.grip/(k*(.412+.042*i.level)));m=Kt(m,Cd(T*T+It(E-16,0)*a.brake*1.35))}}h&&(m=It(m,(h.end-h.pos)*.91+3));let g=Sm(n,e,t),p=e.chosen;p.length=0;let v=E=>{E=sn(E,-8.8,8.8);for(let k of p)if(tt(k-E)<.42)return;p.push(E)};v(d),v(e.target),v(n.x),v(0),l&&u&&(v(l.x),v(l.x+2.12),v(l.x-2.12));for(let E=1;E<=3;E++)v(E*2.83*e.side),v(-E*2.83*e.side);let y=[.92,.52,.16][r],b=1/0,_=d,S=m;for(let E=0;E<p.length;E++){let k=p[E],T=Pd(n,e,k,m,g,l,h,d,m,u)+y*e.rand();T<b&&(b=T,_=k,S=m)}if((b>-12||x>.013||tt(n.x)>8)&&n.v>32&&!h&&!n.air){let E=It(29,Kt(m-6,n.v-6));for(let k=0;k<p.length;k+=2){let T=Pd(n,e,p[k],E,g,l,h,d,m,u);T<b&&(b=T,_=p[k],S=E)}}if(n.id===2&&n.ticks<302){let E=t[0],k=n.s-E.s,T=t.some(U=>U!==n&&U.s>n.s&&U.s-n.s<16&&tt(U.x-n.x)<5.4),w=k>0&&k<12.5&&E.x<0&&E.x>-5.3&&(T||E.v>n.v-.75),C=sn((n.ticks-(w?258:157))/44,0,1);_=_i(_i(-6.98,-6.18,sn((n.ticks-150)/52,0,1)),_,C)}e.cap=S,e.target=_,e.traffic=g.length,e.turnError=y*(e.rand()-.5)*.24,e.decision=S<f-4?"brake":e.intent===2?"defend":e.intent===1||g.some(E=>E.ahead&&E.s[1]<n.s+22&&tt(E.x[3]-_)>2.35)?"pass":u&&tt(_-l.x)<3.65?"boost":n.tow>.3?"tow":"line",e.next=n.ticks+e.think+_m(e.rand()*4)}function Am(n,e,t){let i=-9.44,s=9.44;for(let r of e){if(r===n||r.done||r.rejoin||r.respawn||tt(r.air-n.air)>1.65)continue;let a=r.s-n.s,o=r.v-n.v,c=n.ticks<295?6.75:5.62;if(tt(a)>c&&tt(a+o*.47)>c&&a*(a+o*.47)>0)continue;let l=r.x-n.x;if(tt(l)<1.02||tt(l)>9.7)continue;let h=sn(-a/(o||.001),.19,.47),u=r.x+r.dx*Kt(.3,h)*.7,d=(n.ticks<295?2.78:2.33)+.069*It(0,(n.dx-r.dx)*Math.sign(l));l>0?s=Kt(s,u-d):i=It(i,u+d)}return i>s?sn((i+s)*.5,-9.6,9.6):sn(t,i,s)}function Dd(n,e,t={}){let i=n.brain;if(n.clock<i.starts&&n.s<=21)return t.steer=0,t.targetSpeed=0,t.brake=!1,t;n.ticks>=i.next&&Em(n,i,e);let s=n.track,r=n.race,a=.412+.042*s.level,c=Oe(s.curve,n.s+4.82)*n.v*n.v*a,l=Am(n,e,i.target)-n.x,h=i.cap;n.boost&&(h=Kt(r.nitro,i.cap+15+i.difficulty*2));let u=tt(n.x)>.84*10.94&&n.x*n.dx>0&&tt(n.dx)>3.5,d=s.jumps.find(p=>p.pos>=n.s&&p.pos<n.s+80);d&&(h=It(h,(d.end-d.pos)*.93+4)),u&&!d&&(h=Kt(h,It(31,n.v-8)));let f=!1;for(let p of e){if(p===n||p.done||p.respawn>0||p.rejoin>0)continue;let v=p.s-n.s;if(v<0||v>14||tt(p.x-n.x)>2.2)continue;let y=n.v-p.v;v<5.68+It(0,y)*.28&&p.v<n.v+1&&!d&&(f=!0,h=Kt(h,It(12,p.v-2)))}let m=i.carry&&i.cap>r.top*i.pace-2.27,x=!n.air&&(h<n.v-(f?1.4:m?32:5.5)||u&&!d),g=(c+l*7.86-n.dx*3.36)/(r.grip*(x?1.2:1));return t.steer=sn(g+i.turnError,-1,1),t.targetSpeed=h,t.brake=x,t}var{cos:e_,sin:t_,abs:si,max:Yn,min:Lr,exp:n_,round:i_,floor:s_,sign:Ld,sqrt:r_}=Math,wi=(n,e,t)=>Lr(t,Yn(e,n)),Ca=(n,e,t)=>n+(e-n)*t,pl=[15,11,8,6,4,2],Rm=[[-3.65,0],[3.65,0],[-3.65,10],[3.65,10],[-3.65,20],[3.65,20]],Pa=(n,e)=>n.done&&e.done?n.clock-e.clock:n.done?-1:e.done?1:e.s-n.s||e.v-n.v||n.id-e.id,Cm=[1,2,4,3,5,7,6,0];function Fd(n,{mode:e="race",driver:t=0,color:i=0,tier:s=0,seed:r=82,assist:a=1,ghost:o=null}={}){let c=e!=="time",l=[],h=Cm.filter(d=>d!==i),u=[0,1,2,3,4].filter(d=>d!==t);u.push((t+1+n.index)%5);for(let d=0;d<(c?6:1);d++){let f=ll(n),m=d?u[d-1]:t;if(c){let[x,g]=Rm[d];f.x=f.prevX=x,f.s=f.prevS=g,f.race=Ra[m]}Object.assign(f,{id:d,color:d?h[d-1]:i,model:m,rejoin:0,spin:0,lean:0,dive:0,stroke:0,compress:0,hits:0,tow:0,shift:0,gear:1,rpm:1070,over:0,slowTime:0,decision:"",controller:{},recordable:!d,brain:d?kd(d,s,r+n.index*389):null}),l.push(f)}return{track:n,mode:e,assist:a,seed:r,tier:s,player:l[0],list:l,order:l.slice().sort(Pa),rank:c?5:1,race:c,seconds:0,clock:0,previousRank:5,ghost:!c&&o?{record:o,data:{s:0,x:0,air:0,dx:0,v:0,spin:0,lean:0}}:null}}function Pm(n,e){let t=0;if(!n.respawn&&!n.air&&n.v>21)for(let i of e){if(i===n||i.done||i.air||i.respawn)continue;let s=i.s-n.s;if(s<3||s>31)continue;let r=si(i.x-n.x);t=Yn(t,Lr(1,(31-s)/13)*wi(1.47-r*.56,0,1))}n.tow=Ca(n.tow,t,t>n.tow?.016:.024)}function km(n,e,t){let i=wi((e.steer||0)+ +!!e.right-+!!e.left,-1,1),s=n.controller;s.brake=!!e.brake,s.coast=!!e.coast,s.targetSpeed=e.coast?0:void 0;let r=n.race,a=i;if(t&&!n.air){let l=Oe(n.track.curve,n.s+3.9)*n.v*n.v*(.412+.042*n.track.level)/r.grip,h=Ld(n.x+n.dx*.41)*Yn(0,si(n.x+n.dx*.39)-8.28),u=t===2?.41:.014,d=l*(t===2?.85:.168)*(.99-.24*si(i)),f=i===0?n.dx*(t===2?.091:.009):0;a=i+d-h*u-f,t===2&&i===0&&(a-=n.x*.073);let m=si(n.x+n.dx*.55);!e.coast&&m>9.7&&n.v>30&&!e.throttle&&Math.sign(n.x)*i>=0&&(s.targetSpeed=28)}return s.steer=wi(a,-1,1),s}function Im(n,e,t){if(n.done||e.done||n.respawn||e.respawn||n.rejoin||e.rejoin||si(n.air-e.air)>.78)return;let i=n.s-e.s;if(si(i)>5.2)return;let s=n.x-e.x;if(si(s)>2.38)return;let r=i>0?n:e,a=i>0?e:n,o=2.042-si(s),c=4.57-si(i);if(o<=0||c<=0)return;let l=0;if(c<o*1.35&&si(i)>2.31){let h=Yn(0,a.v-r.v),u=r.race.mass+a.race.mass,d=h*.86+.42;a.v=Yn(0,a.v-d*r.race.mass/u),r.v=Lr(r.race.nitro,r.v+d*a.race.mass/u),a.v>r.v-.25&&(a.v=Yn(0,r.v-.25));let f=(a.x-r.x||n.id-e.id)>0?1:-1;c>.09&&(a.dx+=f*.41,r.dx-=f*.32),l=h}else{let h=Ld(s)||1,u=Lr(.58,o*.54);n.x=wi(n.x+u*h,-10.93,10.93),e.x=wi(e.x-u*h,-10.93,10.93);let d=Yn(0,(e.dx-n.dx)*h),f=(d*.58+1.23)*h;n.dx+=f/n.race.mass,e.dx-=f/e.race.mass;let m=Lr(2.07,.05*d+o*.84);n.v=Yn(0,n.v-m),e.v=Yn(0,e.v-m),l=d}l>1.3&&n.ticks>=(n.collisionUntil||0)&&e.ticks>=(e.collisionUntil||0)&&(n.collisionUntil=e.collisionUntil=n.ticks+42,n.hits++,e.hits++,(n.id===0||e.id===0)&&t("bump",n.id?e:n,l))}function Dm(n,e){let t=(n.v-e)*120,i=wi(t/33,-1,1)*.025,s=n.turn*.044;n.dive=Ca(n.dive,-i,.095),n.lean=Ca(n.lean,-s,.104),n.spin=(n.spin+n.v*bt/.345)%(Math.PI*2),n.compress+=(-215*n.stroke-17.8*n.compress)*bt,n.stroke=wi(n.stroke+n.compress*bt,-.081,.048),n.shift=Yn(0,n.shift-bt);let r=[682,295,205,158,130,109,91],a=(n.v+1.42)*r[n.gear-1];if(!n.shift){let o=n.gear;a>7380&&o<7?o++:a<3110&&o>1&&o--,o!==n.gear&&(n.gear=o,n.shift=.17)}n.rpm=Ca(n.rpm,wi((n.v+1.4)*r[n.gear-1],945,8100),.128)}function Ud(n){n.done||(Aa(n),n.rejoin=1.36,n.stroke=n.compress=n.tow=n.spin=0,n.brain&&(n.brain.next=0,n.brain.target=0))}var Lm=()=>{};function ml(n,e={},t=Lm){let{player:i,list:s,order:r}=n;if(n.clock+=bt,i.done||(n.seconds+=bt),n.race)for(let a of s)a.done||Pm(a,s);for(let a of s){if(a.done){a.over+=bt;continue}a.rejoin=Yn(0,a.rejoin-bt);let o=a.brain?Dd(a,s,a.controller):a.race?km(a,e,n.assist):e,c=a.v,l=a.respawn;hl(a,o,h=>{h==="land"&&(a.compress=-1.98),h==="contact"&&(a.compress=-.36),a.id||t(h,a)}),l&&!a.respawn&&(a.rejoin=1.26),Dm(a,c)}if(n.race){for(let o=0;o<s.length;o++)for(let c=o+1;c<s.length;c++)Im(s[o],s[c],t);r.sort(Pa);let a=r.indexOf(i)+1;a!==n.rank&&(n.previousRank=n.rank),n.rank=a}else if(n.ghost){let{record:a,data:o}=n.ghost,c=o.s,l=o.x,h=o.air;if(n.ghost.active=dl(a,i.ticks,o),o.air){let u=n.track.jumps.find(d=>o.s>d.pos-5&&o.s<d.pos+5);u&&(o.s<u.pos?o.air=0:o.air<3.2&&(o.air=3.2))}o.v=(o.s-c)*120,o.dx=(o.x-l)*120,o.vy=h?wi((o.air-h)*120,-28,15):o.air?11:0,o.spin=o.s/.345}}function Nd(n){let{list:e,order:t}=n,i=10080;for(;!e.every(s=>s.done)&&i-- >0;)ml(n);return t.map((s,r)=>({id:s.id,model:s.model,color:s.color,time:s.done?s.clock:null,score:s.score,pads:s.pads,falls:s.falls,hits:s.hits,pts:pl[r]}))}var{abs:gl,min:xl,max:ka,floor:bl,round:d_}=Math,yn=(n,e,t,i)=>Number.isInteger(n)&&n>=e&&n<=t?n:i,Od=n=>yn(n,1,6,0),ri=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t,Bd=["race","time","cup"],Fm=[0,1,2,3,4,5],Vd=n=>ri(n,.001,3600)?n:0;function Gd(n){let e=Fm.map(t=>({id:t,pts:0,time:0,firsts:0}));for(let t of n.rounds)for(let[i,s]of t.entries()){let r=e[s.id];r.pts+=pl[i],r.time+=s.time||178,i||r.firsts++}return e.sort((t,i)=>i.pts-t.pts||i.firsts-t.firsts||t.time-i.time||t.id-i.id)}function vl(n={}){return n=n||{},{driver:yn(n.driver,0,4,0),color:yn(n.color,0,7,0),stripe:yn(n.stripe,0,2,0),mode:Bd.includes(n.mode)?n.mode:"race",view:yn(n.view,0,3,0),quality:yn(n.quality,-1,3,-1),tier:yn(n.tier,0,2,0),assist:yn(n.assist,0,2,1),reduced:typeof n.reduced=="boolean"?n.reduced:!!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,labels:n.labels!==!1,guide:n.guide!==!1,auto:n.auto!==!1}}function Um(n){return n&&Array.isArray(n.rounds)&&n.rounds.length<=3&&n.rounds.every(e=>Array.isArray(e)&&e.length===6&&e.every(t=>yn(t?.id,0,5,-1)>=0&&(t.time===null||Vd(t.time)))&&new Set(e.map(t=>t.id)).size===6)}function Nm(n){return Xi.map((e,t)=>Array.from({length:3},(i,s)=>{let r=n?.[t]?.[s];return{place:Od(r?.place),time:Vd(r?.time)}}))}function zm(n){let e=Um(n)?n.rounds.map(i=>i.map(s=>({id:s.id,time:s.time}))):[],t={best:Od(n?.best),rounds:e};return t.board=Gd(t),t}var La=class{constructor(e){this.api=e,this.duel=e.seed>>>0;let t;try{t=e.load?.()}catch{this.failed=!0}let i=t?.v===1&&!this.duel?t:{},s=i.tour||{};this.opts=vl(s.options),this.attempt=yn(s.attempt,0,4294967295,0),this.duel&&(this.opts.mode="time"),this.current=this.duel?this.duel%3:yn(i.current,0,Xi.length-1,0),this.ghost=!this.duel&&i.ghost!==!1,this.records=Xi.map((r,a)=>ul(i.records?.[a],ps(a))?i.records[a]:null),this.ranks=Nm(s.ranks),this.cups=Array.from({length:4},(r,a)=>Array.from({length:3},(o,c)=>zm(s.cups?.[a]?.[c]))),this.slots=(Array.isArray(s.slots)?s.slots:[s.pending]).slice(-48).filter(zd).map(r=>({...r,options:vl(r.options)})),this.select(this.current)}get cup(){return this.cups[bl(this.current/3)][this.opts.tier]}get round(){return this.cup.rounds.length%3}slotAt(e,t=this.opts.mode,i=this.opts.tier){return this.slots.find(s=>s.index===e&&s.options.mode===t&&s.options.tier===i)}get checkpoint(){return this.slotAt(this.current)||null}set checkpoint(e){let t=this.checkpoint;this.slots=this.slots.filter(i=>i!==t),e&&this.slots.push(e)}get best(){return this.records[this.current]}get result(){return this.ranks[this.current][this.opts.tier]}get single(){return this.opts.mode==="time"}select(e){this.current=yn(e,0,11,0),this.opts.mode==="cup"&&(this.current=bl(e/3)*3+this.round);let t=this.duel&&this.duel>>>10&1?-1:1;this.t=ps(this.current,t)}setMode(e){this.duel||!Bd.includes(e)||(this.opts.mode=e,this.select(this.current))}write(){if(!this.duel)try{this.api.save({v:1,current:this.current,records:this.records,ghost:this.ghost,tour:{attempt:this.attempt,options:this.opts,ranks:this.ranks,cups:this.cups.map(e=>e.map(t=>({best:t.best,rounds:t.rounds}))),slots:this.slots,pending:null}}),this.failed=!!this.api.temporary}catch{this.failed=!0}}grid(e){if(this.single)return this.build();if(e!=null)return this.build(e);let t=31415+this.t.index*607+Math.imul(this.attempt,2654435769)>>>0;return this.attempt=this.attempt+1>>>0,this.build(t)}build(e){return Fd(this.t,{...this.opts,seed:e??31415+this.t.index*607,ghost:this.ghost?this.best:null})}store(e){!e||!e.race||e.player.done||e.player.clock<.3||this.duel||(this.checkpoint=Om(e,this.opts),this.write())}restore(){let e=this.checkpoint;if(!zd(e))return null;let t=vl(e.options);for(let s of["driver","mode","tier","assist","color","stripe","auto"])this.opts[s]=t[s];if(this.select(e.index),this.current!==e.index)return null;let i=this.build(e.seed);for(let s=0;s<6;s++)Bm(i.list[s],e.list[s]);return i.clock=i.seconds=i.player.clock,i.order.sort(Pa),i.rank=i.order.indexOf(i.player)+1,i}finish(e,t){let i=e.player,s={old:0,best:!1,results:t,place:e.rank,won:e.rank===1};if(!e.race)s.old=this.best?.best||0,s.best=(!s.old||i.clock<s.old)&&!this.duel,s.best&&(this.records[this.current]={best:i.clock,times:i.times.slice(),path:i.path.slice()}),this.api.score?.(i.score);else{let r=this.result;if(s.old=r.time,s.best=!r.time||i.clock<r.time,(!r.place||r.place>e.rank)&&(r.place=e.rank),s.best&&(r.time=i.clock),e.mode==="cup"){let a=this.cup;a.rounds.length===3&&(a.rounds=[]),a.rounds.push(t.map(({id:o,time:c})=>({id:o,time:c}))),a.board=Gd(a),s.board=a.board,s.stage=a.rounds.length,s.over=s.stage===3,s.cupPlace=a.board.findIndex(o=>o.id===0)+1,s.over&&(!a.best||s.cupPlace<a.best)&&(a.best=s.cupPlace)}this.checkpoint=null}return this.write(),s}},Hd=["x","s","v","air","vy","dx","turn","boost","clock","ticks","respawn","check","pads","falls","hits","spin","dive","lean","stroke","compress","rejoin","tow","gear","shift","rpm","over","score","medal","wallUntil","collisionUntil"],Wd=["next","target","cap","turnError","entropy","skip","lastPad","intent","defendUntil","until","cooldown","rival","flank","lane"];function Fa(n,e){let t={};for(let i of e)Number.isFinite(n[i])&&(t[i]=n[i]);return t}function Om(n,e){return{index:n.track.index,options:{...e},seed:n.seed,list:n.list.map(t=>({...Fa(t,Hd),times:t.times.slice(),done:t.done,braking:!!t.braking,missed:t.missed==="gap"?"gap":"edge",mind:t.brain?Fa(t.brain,Wd):null}))}}function zd(n){if(!n||yn(n.index,0,11,-1)<0||!["race","cup"].includes(n.options?.mode)||!Array.isArray(n.list)||n.list.length!==6||!Number.isInteger(n.seed))return!1;let e=ps(n.index);return n.list.every((t,i)=>!(!t||!ri(t.s,0,e.total+.04)||!ri(t.clock,0,86400)||!ri(t.x,-40,40)||!ri(t.v,0,101)||!ri(t.vy,-100,100)||!ri(t.dx,-53,53)||!ri(t.air,0,19)||!ri(t.respawn,0,1.1)||yn(t.check,0,e.checks.length-1,-1)<0||!Number.isInteger(t.ticks)||t.ticks<0||!ri(t.gear,1,7)||!Array.isArray(t.times)||t.times.length!==t.check+1||!t.times.every(Number.isFinite)||t.done&&(!i||t.check!==e.checks.length-1)||!t.done&&(t.check===e.checks.length-1||t.s<e.checks[t.check]-.1)))}function Bm(n,e){Object.assign(n,Fa(e,Hd)),n.times=e.times.slice(),n.braking=!!e.braking,n.done=!!e.done,n.missed=e.missed,n.prevX=n.x,n.prevS=n.s,n.prevAir=n.air,n.brain&&e.mind&&Object.assign(n.brain,Fa(e.mind,Wd))}var Da=["s","x","v","dx","turn","air","vy","boost","lean","dive","stroke","respawn","gear","rpm","tow","over","braking","done"],Ia=Da.length,Vs=4801,Ua=class{constructor(e){this.track=e.track,this.n=e.list.length,this.frames=new Float32Array(this.n*Vs*Ia),this.count=0,this.poses=e.list.map(t=>({id:t.id,model:t.model,color:t.color})),this.record(e)}get duration(){return(xl(Vs,this.count)-1)/24}record(e,t=!1){if(!t&&e.player.ticks%5!==0)return;let i=this.count++%Vs*this.n*Ia;for(let s of e.list)for(let r of Da)this.frames[i++]=+s[r]||0}seek(e){let t=xl(this.duration,ka(0,e))*24+ka(0,this.count-Vs),i=bl(t),s=xl(this.count-1,i+1);for(let r=0;r<this.n;r++){let a=(i%Vs*this.n+r)*Ia,o=(s%Vs*this.n+r)*Ia,c=this.poses[r],l=t-i,h=gl(this.frames[a]-this.frames[o])>6;for(let u=0;u<Da.length;u++){let d=this.frames[a+u],f=this.frames[o+u],m=h||u>=16||u===12||u===7&&gl(d-f)>1||u===5&&gl(d-f)>2?l<.5?0:1:l;c[Da[u]]=d+(f-d)*m}if(!h&&this.frames[a+5]===0&&this.frames[o+5]>=3.19){let u=this.track.jumps.find(d=>d.pos>this.frames[a]&&d.pos<=this.frames[o]);if(u){let d=ka(0,(c.s-u.pos)/ka(1e-4,this.frames[o]-u.pos));c.air=c.s<u.pos?0:3.2+d*(this.frames[o+5]-3.2),c.vy=c.s<u.pos?0:this.frames[o+6]}}c.spin=c.s/.345}return this.poses}};var pu=0,Jl=1,mu=2;var Zl=1,gu=2,li=3,Hn=0,Qt=1,Bt=2,Ii=0,ys=1,cs=2,Ql=3,eh=4,xu=5,ts=100,vu=101,bu=102,yu=103,_u=104,wu=200,Mu=201,Su=202,Tu=203,oo=204,co=205,Eu=206,Au=207,Ru=208,Cu=209,Pu=210,ku=211,Iu=212,Du=213,Lu=214,Io=0,Do=1,Lo=2,_s=3,Fo=4,Uo=5,No=6,zo=7,th=0,Fu=1,Uu=2,Di=0,Nu=1,zu=2,Ou=3,Bu=4,Vu=5,Gu=6,Hu=7;var nh=300,Ts=301,Es=302,Oo=303,Bo=304,ia=306,nr=1e3,ai=1001,lo=1002,Jt=1003,Wu=1004;var sa=1005;var wn=1006,Vo=1007;var hi=1008;var on=1009,ih=1010,sh=1011,fr=1012,Go=1013,ti=1014,di=1015,Wn=1016,Ho=1017,Wo=1018,pr=1020,rh=35902,ah=35899,oh=1021,ch=1022,qn=1023,ir=1026,mr=1027,lh=1028,qo=1029,hh=1030,jo=1031;var Xo=1033,ra=33776,aa=33777,oa=33778,ca=33779,$o=35840,Yo=35841,Ko=35842,Jo=35843,Zo=36196,Qo=37492,ec=37496,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,ac=37813,oc=37814,cc=37815,lc=37816,hc=37817,dc=37818,uc=37819,fc=37820,pc=37821,mc=36492,gc=36494,xc=36495,vc=36283,bc=36284,yc=36285,_c=36286;var Vr=2300,ho=2301,ro=2302,Wl=2400,ql=2401,jl=2402;var qu=3200,ju=3201;var Xu=0,$u=1,Li="",kn="srgb",ws="srgb-linear",Gr="linear",pt="srgb";var bs=7680;var Xl=519,Yu=512,Ku=513,Ju=514,gr=515,Zu=516,Qu=517,ef=518,tf=519,$l=35044,dh=35048;var uh="300 es",Qn=2e3,Hr=2001;var Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yl=Math.PI/180,uo=180/Math.PI;function la(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function Vm(n,e){return(n%e+e)%e}function _l(n,e,t){return(1-t)*n+t*e}function Fr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ot=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-o,p=c*d+l*f+h*m+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let _=Math.sqrt(y),S=Math.atan2(_,p*v);g=Math.sin(g*S)/_,o=Math.sin(o*S)/_}let b=o*v;if(c=c*g+d*b,l=l*g+f*b,h=h*g+m*b,u=u*g+x*b,g===1-o){let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wl=new q,qd=new ei,Ye=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],v=s[1],y=s[4],b=s[7],_=s[2],S=s[5],E=s[8];return r[0]=a*x+o*v+c*_,r[3]=a*g+o*y+c*S,r[6]=a*p+o*b+c*E,r[1]=l*x+h*v+u*_,r[4]=l*g+h*y+u*S,r[7]=l*p+h*b+u*E,r[2]=d*x+f*v+m*_,r[5]=d*g+f*y+m*S,r[8]=d*p+f*b+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new Ye;function fh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nf(){let n=sr("canvas");return n.style.display="block",n}var jd={};function rr(n){n in jd||(jd[n]=!0,console.warn(n))}function sf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Xd=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let n={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ws]:{primaries:e,whitePoint:i,transfer:Gr,toXYZ:Xd,fromXYZ:$d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:Xd,fromXYZ:$d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),n}var at=Gm();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gs,fo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gs===void 0&&(Gs=sr("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hm=0,ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=la(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,Tl=new q,fn=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ai,s=ai,r=wn,a=hi,o=qn,c=on,l=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=la(),this.name="",this.source=new ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=nh;fn.DEFAULT_ANISOTROPY=1;var mt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(f+1)/2,_=(p+1)/2,S=(h+d)/4,E=(u+x)/4,k=(m+g)/4;return y>b&&y>_?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=E/i):b>_?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=k/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=E/r,s=k/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new fn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends po{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wr=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Na.copy(i.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),za.subVectors(this.max,Ur),Hs.subVectors(e.a,Ur),Ws.subVectors(e.b,Ur),qs.subVectors(e.c,Ur),$i.subVectors(Ws,Hs),Yi.subVectors(qs,Ws),ms.subVectors(Hs,qs);let t=[0,-$i.z,$i.y,0,-Yi.z,Yi.y,0,-ms.z,ms.y,$i.z,0,-$i.x,Yi.z,0,-Yi.x,ms.z,0,-ms.x,-$i.y,$i.x,0,-Yi.y,Yi.x,0,-ms.y,ms.x,0];return!El(t,Hs,Ws,qs,za)||(t=[1,0,0,0,1,0,0,0,1],!El(t,Hs,Ws,qs,za))?!1:(Oa.crossVectors($i,Yi),t=[Oa.x,Oa.y,Oa.z],El(t,Hs,Ws,qs,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new q,new q,new q,new q,new q,new q,new q,new q],Kn=new q,Na=new oi,Hs=new q,Ws=new q,qs=new q,$i=new q,Yi=new q,ms=new q,Ur=new q,za=new q,Oa=new q,gs=new q;function El(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gs.fromArray(n,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),c=e.dot(gs),l=t.dot(gs),h=i.dot(gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var qm=new oi,Nr=new q,Al=new q,ns=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Nr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(Al)),this.expandByPoint(Nr.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Si=new q,Rl=new q,Ba=new q,Ki=new q,Cl=new q,Va=new q,Pl=new q,or=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Rl.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(Rl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ba),o=Ki.dot(this.direction),c=-Ki.dot(Ba),l=Ki.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rl).addScaledVector(Ba,d),f}intersectSphere(e,t){Si.subVectors(e.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,i,s,r){Cl.subVectors(t,e),Va.subVectors(i,e),Pl.crossVectors(Cl,Va);let a=this.direction.dot(Pl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ki.subVectors(this.origin,e);let c=o*this.direction.dot(Va.crossVectors(Ki,Va));if(c<0)return null;let l=o*this.direction.dot(Cl.cross(Ki));if(l<0||c+l>a)return null;let h=-o*Ki.dot(Pl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class n{constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,m,x,g)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),a=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jm,e,Xm)}lookAt(e,t,i){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ji.crossVectors(i,Cn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ji.crossVectors(i,Cn)),Ji.normalize(),Ga.crossVectors(Cn,Ji),s[0]=Ji.x,s[4]=Ga.x,s[8]=Cn.x,s[1]=Ji.y,s[5]=Ga.y,s[9]=Cn.y,s[2]=Ji.z,s[6]=Ga.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],y=i[7],b=i[11],_=i[15],S=s[0],E=s[4],k=s[8],T=s[12],w=s[1],C=s[5],U=s[9],D=s[13],O=s[2],F=s[6],A=s[10],V=s[14],P=s[3],z=s[7],$=s[11],te=s[15];return r[0]=a*S+o*w+c*O+l*P,r[4]=a*E+o*C+c*F+l*z,r[8]=a*k+o*U+c*A+l*$,r[12]=a*T+o*D+c*V+l*te,r[1]=h*S+u*w+d*O+f*P,r[5]=h*E+u*C+d*F+f*z,r[9]=h*k+u*U+d*A+f*$,r[13]=h*T+u*D+d*V+f*te,r[2]=m*S+x*w+g*O+p*P,r[6]=m*E+x*C+g*F+p*z,r[10]=m*k+x*U+g*A+p*$,r[14]=m*T+x*D+g*V+p*te,r[3]=v*S+y*w+b*O+_*P,r[7]=v*E+y*C+b*F+_*z,r[11]=v*k+y*U+b*A+_*$,r[15]=v*T+y*D+b*V+_*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*f-i*c*f)+x*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+g*(+t*l*u-t*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=u*g*l-x*d*l+x*c*f-o*g*f-u*c*p+o*d*p,y=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,b=h*x*l-m*u*l+m*o*f-a*x*f-h*o*p+a*u*p,_=m*u*c-h*x*c-m*o*d+a*x*d+h*o*g-a*u*g,S=t*v+i*y+s*b+r*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=v*E,e[1]=(x*d*r-u*g*r-x*s*f+i*g*f+u*s*p-i*d*p)*E,e[2]=(o*g*r-x*c*r+x*s*l-i*g*l-o*s*p+i*c*p)*E,e[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*f-i*c*f)*E,e[4]=y*E,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*E,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*E,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*E,e[8]=b*E,e[9]=(m*u*r-h*x*r-m*i*f+t*x*f+h*i*p-t*u*p)*E,e[10]=(a*x*r-m*o*r+m*i*l-t*x*l-a*i*p+t*o*p)*E,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*f-t*o*f)*E,e[12]=_*E,e[13]=(h*x*s-m*u*s+m*i*d-t*x*d-h*i*g+t*u*g)*E,e[14]=(m*o*s-a*x*s-m*i*c+t*x*c+a*i*g-t*o*g)*E,e[15]=(a*u*s-h*o*s+h*i*c-t*u*c-a*i*d+t*o*d)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,v=c*l,y=c*h,b=c*u,_=i.x,S=i.y,E=i.z;return s[0]=(1-(x+p))*_,s[1]=(f+b)*_,s[2]=(m-y)*_,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(d+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+y)*E,s[9]=(g-v)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=js.set(s[0],s[1],s[2]).length(),a=js.set(s[4],s[5],s[6]).length(),o=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let l=1/r,h=1/a,u=1/o;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Qn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Qn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Hr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Qn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Qn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Hr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},js=new q,Jn=new ht,jm=new q(0,0,0),Xm=new q(1,1,1),Ji=new q,Ga=new q,Cn=new q,Yd=new ht,Kd=new ei,ci=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$m=0,Jd=new q,Xs=new ei,Ti=new ht,Ha=new q,zr=new q,Ym=new q,Km=new ei,Zd=new q(1,0,0),Qd=new q(0,1,0),eu=new q(0,0,1),tu={type:"added"},Jm={type:"removed"},$s={type:"childadded",child:null},kl={type:"childremoved",child:null},Mn=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=la(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new ci,i=new ei,s=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ye}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Zd,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(eu,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zd,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ha.copy(e):Ha.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(zr,Ha,this.up):Ti.lookAt(Ha,zr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tu),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm),kl.child=e,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tu),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,Ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Mn.DEFAULT_UP=new q(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new q,Ei=new q,Il=new q,Ai=new q,Ys=new q,Ks=new q,nu=new q,Dl=new q,Ll=new q,Fl=new q,Ul=new mt,Nl=new mt,zl=new mt,es=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zn.subVectors(s,t),Ei.subVectors(i,t),Il.subVectors(e,t);let a=Zn.dot(Zn),o=Zn.dot(Ei),c=Zn.dot(Il),l=Ei.dot(Ei),h=Ei.dot(Il),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(a,Ai.y),c.addScaledVector(o,Ai.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ul.setScalar(0),Nl.setScalar(0),zl.setScalar(0),Ul.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,i),zl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Nl,r.y),a.addScaledVector(zl,r.z),a}static isFrontFacing(e,t,i,s){return Zn.subVectors(i,t),Ei.subVectors(e,t),Zn.cross(Ei).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Zn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,i),Ks.subVectors(r,i),Dl.subVectors(e,i);let c=Ys.dot(Dl),l=Ks.dot(Dl);if(c<=0&&l<=0)return t.copy(i);Ll.subVectors(e,s);let h=Ys.dot(Ll),u=Ks.dot(Ll);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Ys,a);Fl.subVectors(e,r);let f=Ys.dot(Fl),m=Ks.dot(Fl);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(Ks,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return nu.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(nu,o);let p=1/(g+x+d);return a=x*p,o=d*p,t.copy(i).addScaledVector(Ys,a).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function Ol(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=Vm(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ol(a,r,e+1/3),this.g=Ol(a,r,e),this.b=Ol(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=kn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){let i=rf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return at.workingToColorSpace(an.copy(this),e),Math.round(it(an.r*255,0,255))*65536+Math.round(it(an.g*255,0,255))*256+Math.round(it(an.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=kn){at.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(Wa);let i=_l(Zi.h,Wa.h,t),s=_l(Zi.s,Wa.s,t),r=_l(Zi.l,Wa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new nt;nt.NAMES=rf;var Zm=0,Pi=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=la(),this.name="",this.type="Material",this.blending=ys,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=co,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==Hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oo&&(i.blendSrc=this.blendSrc),this.blendDst!==co&&(i.blendDst=this.blendDst),this.blendEquation!==ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jr=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new q,qa=new ot,Qm=0,Ct=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$l,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_n(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fr(t,this.array)),t}setX(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fr(t,this.array)),t}setY(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fr(t,this.array)),t}setW(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array),s=_n(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$l&&(e.usage=this.usage),e}};var Xr=class extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $r=class extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var St=class extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}},eg=0,Vn=new ht,Bl=new Mn,Js=new q,Pn=new oi,Or=new oi,jt=new q,Tt=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=la(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fh(e)?$r:Xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(Pn.min,Or.min),Pn.expandByPoint(jt),jt.addVectors(Pn.max,Or.max),Pn.expandByPoint(jt)):(Pn.expandByPoint(Or.min),Pn.expandByPoint(Or.max))}Pn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)jt.fromBufferAttribute(o,l),c&&(Js.fromBufferAttribute(e,l),jt.add(Js)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let k=0;k<i.count;k++)o[k]=new q,c[k]=new q;let l=new q,h=new q,u=new q,d=new ot,f=new ot,m=new ot,x=new q,g=new q;function p(k,T,w){l.fromBufferAttribute(i,k),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,w),d.fromBufferAttribute(r,k),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),o[k].add(x),o[T].add(x),o[w].add(x),c[k].add(g),c[T].add(g),c[w].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let k=0,T=v.length;k<T;++k){let w=v[k],C=w.start,U=w.count;for(let D=C,O=C+U;D<O;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new q,b=new q,_=new q,S=new q;function E(k){_.fromBufferAttribute(s,k),S.copy(_);let T=o[k];y.copy(T),y.sub(_.multiplyScalar(_.dot(T))).normalize(),b.crossVectors(S,T);let C=b.dot(c[k])<0?-1:1;a.setXYZW(k,y.x,y.y,y.z,C)}for(let k=0,T=v.length;k<T;++k){let w=v[k],C=w.start,U=w.count;for(let D=C,O=C+U;D<O;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new q,r=new q,a=new q,o=new q,c=new q,l=new q,h=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},iu=new ht,xs=new or,ja=new ns,su=new q,Xa=new q,$a=new q,Ya=new q,Vl=new q,Ka=new q,ru=new q,Ja=new q,Ut=class extends Mn{constructor(e=new Tt,t=new jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Vl.fromBufferAttribute(u,e),a?Ka.addScaledVector(Vl,h):Ka.addScaledVector(Vl.sub(t),h))}t.add(Ka)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(ja.containsPoint(xs.origin)===!1&&(xs.intersectSphere(ja,su)===null||xs.origin.distanceToSquared(su)>(e.far-e.near)**2))&&(iu.copy(r).invert(),xs.copy(e.ray).applyMatrix4(iu),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=v,_=y;b<_;b+=3){let S=o.getX(b),E=o.getX(b+1),k=o.getX(b+2);s=Za(this,p,e,i,l,h,u,S,E,k),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);s=Za(this,a,e,i,l,h,u,v,y,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=v,_=y;b<_;b+=3){let S=b,E=b+1,k=b+2;s=Za(this,p,e,i,l,h,u,S,E,k),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=g,y=g+1,b=g+2;s=Za(this,a,e,i,l,h,u,v,y,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function tg(n,e,t,i,s,r,a,o){let c;if(e.side===Qt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Hn,o),c===null)return null;Ja.copy(o),Ja.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ja);return l<t.near||l>t.far?null:{distance:l,point:Ja.clone(),object:n}}function Za(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Xa),n.getVertexPosition(c,$a),n.getVertexPosition(l,Ya);let h=tg(n,e,t,i,Xa,$a,Ya,ru);if(h){let u=new q;es.getBarycoord(ru,Xa,$a,Ya,u),s&&(h.uv=es.getInterpolatedAttribute(s,o,c,l,u,new ot)),r&&(h.uv1=es.getInterpolatedAttribute(r,o,c,l,u,new ot)),a&&(h.normal=es.getInterpolatedAttribute(a,o,c,l,u,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new q,materialIndex:0};es.getNormal(Xa,$a,Ya,d.normal),h.face=d,h.barycoord=u}return h}var is=class n extends Tt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function m(x,g,p,v,y,b,_,S,E,k,T){let w=b/E,C=_/k,U=b/2,D=_/2,O=S/2,F=E+1,A=k+1,V=0,P=0,z=new q;for(let $=0;$<A;$++){let te=$*C-D;for(let se=0;se<F;se++){let Ee=se*w-U;z[x]=Ee*v,z[g]=te*y,z[p]=O,l.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[p]=S>0?1:-1,h.push(z.x,z.y,z.z),u.push(se/E),u.push(1-$/k),V+=1}}for(let $=0;$<k;$++)for(let te=0;te<E;te++){let se=d+te+F*$,Ee=d+te+F*($+1),Ae=d+(te+1)+F*($+1),be=d+(te+1)+F*$;c.push(se,Ee,be),c.push(Ee,Ae,be),P+=6}o.addGroup(f,P,T),f+=P,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function As(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=As(n[t]);for(let s in i)e[s]=i[s]}return e}function ng(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ph(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var af={clone:As,merge:cn},ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=ng(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Yr=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new q,au=new ot,ou=new ot,Ot=class extends Yr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,au,ou),t.subVectors(ou,au)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=-90,Qs=1,cr=class extends Mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(Zs,Qs,e,t);s.layers=this.layers,this.add(s);let r=new Ot(Zs,Qs,e,t);r.layers=this.layers,this.add(r);let a=new Ot(Zs,Qs,e,t);a.layers=this.layers,this.add(a);let o=new Ot(Zs,Qs,e,t);o.layers=this.layers,this.add(o);let c=new Ot(Zs,Qs,e,t);c.layers=this.layers,this.add(c);let l=new Ot(Zs,Qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Kr=class extends fn{constructor(e=[],t=Ts,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lr=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new is(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:Ii});r.uniforms.tEquirect.value=t;let a=new Ut(s,r),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=wn),new cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},In=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rg={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new In;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ms=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Gl=new q,ag=new q,og=new Ye,Gn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Gl.subVectors(i,t).cross(ag.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Gl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||og.getNormalMatrix(e),s=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new ns,cg=new ot(.5,.5),Qa=new q,Jr=class{constructor(e=new Gn,t=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],y=r[13],b=r[14],_=r[15];if(s[0].setComponents(l-a,f-h,p-m,_-v).normalize(),s[1].setComponents(l+a,f+h,p+m,_+v).normalize(),s[2].setComponents(l+o,f+u,p+x,_+y).normalize(),s[3].setComponents(l-o,f-u,p-x,_-y).normalize(),i)s[4].setComponents(c,d,g,b).normalize(),s[5].setComponents(l-c,f-d,p-g,_-b).normalize();else if(s[4].setComponents(l-c,f-d,p-g,_-b).normalize(),t===Qn)s[5].setComponents(l+c,f+d,p+g,_+b).normalize();else if(t===Hr)s[5].setComponents(c,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=cg.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var go=class extends Pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xo=new q,vo=new q,cu=new ht,Br=new or,eo=new ns,Hl=new q,lu=new q,bo=class extends Mn{constructor(e=new Tt,t=new go){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)xo.fromBufferAttribute(t,s-1),vo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=xo.distanceTo(vo);e.setAttribute("lineDistance",new St(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;cu.copy(s).invert(),Br.copy(e.ray).applyMatrix4(cu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),v=h.getX(x+1),y=to(this,e,Br,c,p,v,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=to(this,e,Br,c,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=to(this,e,Br,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=to(this,e,Br,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function to(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(xo.fromBufferAttribute(o,s),vo.fromBufferAttribute(o,r),t.distanceSqToSegment(xo,vo,Hl,lu)>i)return;Hl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Hl);if(!(l<e.near||l>e.far))return{distance:l,point:lu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var hu=new q,du=new q,Zr=class extends bo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)hu.fromBufferAttribute(t,s),du.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+hu.distanceTo(du);e.setAttribute("lineDistance",new St(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yo=class extends Pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uu=new ht,Yl=new or,no=new ns,io=new q,Qr=class extends Mn{constructor(e=new Tt,t=new yo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),no.copy(i.boundingSphere),no.applyMatrix4(s),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;uu.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(uu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);io.fromBufferAttribute(u,g),fu(io,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)io.fromBufferAttribute(u,m),fu(io,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fu(n,e,t,i,s,r,a){let o=Yl.distanceSqToPoint(n);if(o<t){let c=new q;Yl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ki=class extends fn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ss=class extends fn{constructor(e,t,i=ti,s,r,a,o=Jt,c=Jt,l,h=ir,u=1){if(h!==ir&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ea=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var pn=class n extends Tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*d-a;for(let y=0;y<l;y++){let b=y*u-r;m.push(b,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let y=v+l*p,b=v+l*(p+1),_=v+1+l*(p+1),S=v+1+l*p;f.push(y,b,S),f.push(b,_,S)}this.setIndex(f),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var dr=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function so(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function lg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ss=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wo=class extends Ss{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=e,o=2*t-i;break;case jl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ql:a=e,c=2*i-t;break;case jl:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,b=f*g-f*x;for(let _=0;_!==o;++_)r[_]=p*a[h+_]+v*a[l+_]+y*a[c+_]+b*a[u+_];return r}},Mo=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},So=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=so(t,this.TimeBufferType),this.values=so(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:so(e.times,Array),values:so(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case ho:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&lg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ro,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=ho;var rs=class extends Ln{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Vr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};To.prototype.ValueTypeName="color";var Eo=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Eo.prototype.ValueTypeName="number";var Ao=class extends Ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)ei.slerpFlat(r,0,a,l-o,a,l,c);return r}},ta=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Ln{constructor(e,t,i){super(e,t,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Vr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Ro.prototype.ValueTypeName="vector";var ao={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Co=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},of=new Co,ur=class{constructor(e){this.manager=e!==void 0?e:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=new WeakMap,Po=class extends ur{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ao.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=er.get(a);u===void 0&&(u=[],er.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=sr("img");function c(){h(),t&&t(this);let u=er.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}er.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ao.remove(`image:${e}`);let d=er.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ao.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var na=class extends ur{constructor(e){super(e)}load(e,t,i,s){let r=new fn,a=new Po(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var os=class extends Yr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ko=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var mh="\\[\\]\\.:\\/",hg=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",dg="[^"+mh.replace("\\.","")+"]",ug=/((?:WC+[\/:])*)/.source.replace("WC",gh),fg=/(WCOD+)?/.source.replace("WCOD",dg),pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),gg=new RegExp("^"+ug+fg+pg+mg+"$"),xg=["material","materials","bones","map"],Kl=class{constructor(e,t,i){let s=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hg,"")}static parseTrackName(e){let t=gg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);xg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Kl;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f_=new Float32Array(1);function xh(n,e,t,i){let s=vg(i);switch(t){case oh:return n*e;case lh:return n*e/s.components*s.byteLength;case qo:return n*e/s.components*s.byteLength;case hh:return n*e*2/s.components*s.byteLength;case jo:return n*e*2/s.components*s.byteLength;case ch:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case Xo:return n*e*4/s.components*s.byteLength;case ra:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oa:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yo:case Jo:return Math.max(n,16)*Math.max(e,8)/4;case $o:case Ko:return Math.max(n,8)*Math.max(e,8)/2;case Zo:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vc:case bc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vg(n){switch(n){case on:case ih:return{byteLength:1,components:1};case fr:case sh:case Wn:return{byteLength:2,components:1};case Ho:case Wo:return{byteLength:2,components:4};case ti:case Go:case di:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function kf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function yg(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var _g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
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
#endif`,Fg=`#ifdef USE_BUMPMAP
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,qg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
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
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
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
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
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
#endif`,b0=`struct PhysicalMaterial {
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
}`,y0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_x=`uniform sampler2D t2D;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`uniform float scale;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ux=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,Ox=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,qx=`#define STANDARD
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
}`,jx=`#define TOON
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
}`,Xx=`#define TOON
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
}`,$x=`uniform float size;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:_g,alphahash_pars_fragment:wg,alphamap_fragment:Mg,alphamap_pars_fragment:Sg,alphatest_fragment:Tg,alphatest_pars_fragment:Eg,aomap_fragment:Ag,aomap_pars_fragment:Rg,batching_pars_vertex:Cg,batching_vertex:Pg,begin_vertex:kg,beginnormal_vertex:Ig,bsdfs:Dg,iridescence_fragment:Lg,bumpmap_pars_fragment:Fg,clipping_planes_fragment:Ug,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:zg,clipping_planes_vertex:Og,color_fragment:Bg,color_pars_fragment:Vg,color_pars_vertex:Gg,color_vertex:Hg,common:Wg,cube_uv_reflection_fragment:qg,defaultnormal_vertex:jg,displacementmap_pars_vertex:Xg,displacementmap_vertex:$g,emissivemap_fragment:Yg,emissivemap_pars_fragment:Kg,colorspace_fragment:Jg,colorspace_pars_fragment:Zg,envmap_fragment:Qg,envmap_common_pars_fragment:e0,envmap_pars_fragment:t0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:f0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:a0,fog_pars_fragment:o0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:l0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:d0,lights_pars_begin:u0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:x0,lights_physical_fragment:v0,lights_physical_pars_fragment:b0,lights_fragment_begin:y0,lights_fragment_maps:_0,lights_fragment_end:w0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:E0,map_fragment:A0,map_pars_fragment:R0,map_particle_fragment:C0,map_particle_pars_fragment:P0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:I0,morphinstance_vertex:D0,morphcolor_vertex:L0,morphnormal_vertex:F0,morphtarget_pars_vertex:U0,morphtarget_vertex:N0,normal_fragment_begin:z0,normal_fragment_maps:O0,normal_pars_fragment:B0,normal_pars_vertex:V0,normal_vertex:G0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:X0,opaque_fragment:$0,packing:Y0,premultiplied_alpha_fragment:K0,project_vertex:J0,dithering_fragment:Z0,dithering_pars_fragment:Q0,roughnessmap_fragment:ex,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ax,skinning_pars_vertex:ox,skinning_vertex:cx,skinnormal_vertex:lx,specularmap_fragment:hx,specularmap_pars_fragment:dx,tonemapping_fragment:ux,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:vx,worldpos_vertex:bx,background_vert:yx,background_frag:_x,backgroundCube_vert:wx,backgroundCube_frag:Mx,cube_vert:Sx,cube_frag:Tx,depth_vert:Ex,depth_frag:Ax,distanceRGBA_vert:Rx,distanceRGBA_frag:Cx,equirect_vert:Px,equirect_frag:kx,linedashed_vert:Ix,linedashed_frag:Dx,meshbasic_vert:Lx,meshbasic_frag:Fx,meshlambert_vert:Ux,meshlambert_frag:Nx,meshmatcap_vert:zx,meshmatcap_frag:Ox,meshnormal_vert:Bx,meshnormal_frag:Vx,meshphong_vert:Gx,meshphong_frag:Hx,meshphysical_vert:Wx,meshphysical_frag:qx,meshtoon_vert:jx,meshtoon_frag:Xx,points_vert:$x,points_frag:Yx,shadow_vert:Kx,shadow_frag:Jx,sprite_vert:Zx,sprite_frag:Qx},_e={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ui={basic:{uniforms:cn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:cn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:cn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:cn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:cn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:cn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:cn([_e.points,_e.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:cn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:cn([_e.common,_e.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:cn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:cn([_e.sprite,_e.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:cn([_e.common,_e.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:cn([_e.lights,_e.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ui.physical={uniforms:cn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var wc={r:0,b:0,g:0},Rs=new ci,ev=new ht;function tv(n,e,t,i,s,r,a){let o=new nt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function x(y){let b=!1,_=m(y);_===null?p(o,c):_&&_.isColor&&(p(_,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,b){let _=m(b);_&&(_.isCubeTexture||_.mapping===ia)?(h===void 0&&(h=new Ut(new is(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:As(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(b.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ev.makeRotationFromEuler(Rs)),h.material.toneMapped=at.getTransfer(_.colorSpace)!==pt,(u!==_||d!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ut(new pn(2,2),new Dn({name:"BackgroundMaterial",uniforms:As(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=at.getTransfer(_.colorSpace)!==pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(wc,ph(n)),i.buffers.color.setClear(wc.r,wc.g,wc.b,b,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:x,addToRenderList:g,dispose:v}}function nv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(w,C,U,D,O){let F=!1,A=u(D,U,C);r!==A&&(r=A,l(r.object)),F=f(w,D,U,O),F&&m(w,D,U,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,b(w,C,U,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,C,U){let D=U.wireframe===!0,O=i[w.id];O===void 0&&(O={},i[w.id]=O);let F=O[C.id];F===void 0&&(F={},O[C.id]=F);let A=F[D];return A===void 0&&(A=d(c()),F[D]=A),A}function d(w){let C=[],U=[],D=[];for(let O=0;O<t;O++)C[O]=0,U[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:D,object:w,attributes:{},index:null}}function f(w,C,U,D){let O=r.attributes,F=C.attributes,A=0,V=U.getAttributes();for(let P in V)if(V[P].location>=0){let $=O[P],te=F[P];if(te===void 0&&(P==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),P==="instanceColor"&&w.instanceColor&&(te=w.instanceColor)),$===void 0||$.attribute!==te||te&&$.data!==te.data)return!0;A++}return r.attributesNum!==A||r.index!==D}function m(w,C,U,D){let O={},F=C.attributes,A=0,V=U.getAttributes();for(let P in V)if(V[P].location>=0){let $=F[P];$===void 0&&(P==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),P==="instanceColor"&&w.instanceColor&&($=w.instanceColor));let te={};te.attribute=$,$&&$.data&&(te.data=$.data),O[P]=te,A++}r.attributes=O,r.attributesNum=A,r.index=D}function x(){let w=r.newAttributes;for(let C=0,U=w.length;C<U;C++)w[C]=0}function g(w){p(w,0)}function p(w,C){let U=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;U[w]=1,D[w]===0&&(n.enableVertexAttribArray(w),D[w]=1),O[w]!==C&&(n.vertexAttribDivisor(w,C),O[w]=C)}function v(){let w=r.newAttributes,C=r.enabledAttributes;for(let U=0,D=C.length;U<D;U++)C[U]!==w[U]&&(n.disableVertexAttribArray(U),C[U]=0)}function y(w,C,U,D,O,F,A){A===!0?n.vertexAttribIPointer(w,C,U,O,F):n.vertexAttribPointer(w,C,U,D,O,F)}function b(w,C,U,D){x();let O=D.attributes,F=U.getAttributes(),A=C.defaultAttributeValues;for(let V in F){let P=F[V];if(P.location>=0){let z=O[V];if(z===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),z!==void 0){let $=z.normalized,te=z.itemSize,se=e.get(z);if(se===void 0)continue;let Ee=se.buffer,Ae=se.type,be=se.bytesPerElement,X=Ae===n.INT||Ae===n.UNSIGNED_INT||z.gpuType===Go;if(z.isInterleavedBufferAttribute){let ee=z.data,ge=ee.stride,pe=z.offset;if(ee.isInstancedInterleavedBuffer){for(let le=0;le<P.locationSize;le++)p(P.location+le,ee.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let le=0;le<P.locationSize;le++)g(P.location+le);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let le=0;le<P.locationSize;le++)y(P.location+le,te/P.locationSize,Ae,$,ge*be,(pe+te/P.locationSize*le)*be,X)}else{if(z.isInstancedBufferAttribute){for(let ee=0;ee<P.locationSize;ee++)p(P.location+ee,z.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ee=0;ee<P.locationSize;ee++)g(P.location+ee);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let ee=0;ee<P.locationSize;ee++)y(P.location+ee,te/P.locationSize,Ae,$,te*be,te/P.locationSize*ee*be,X)}}else if(A!==void 0){let $=A[V];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(P.location,$);break;case 3:n.vertexAttrib3fv(P.location,$);break;case 4:n.vertexAttrib4fv(P.location,$);break;default:n.vertexAttrib1fv(P.location,$)}}}}v()}function _(){k();for(let w in i){let C=i[w];for(let U in C){let D=C[U];for(let O in D)h(D[O].object),delete D[O];delete C[U]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let C=i[w.id];for(let U in C){let D=C[U];for(let O in D)h(D[O].object),delete D[O];delete C[U]}delete i[w.id]}function E(w){for(let C in i){let U=i[C];if(U[w.id]===void 0)continue;let D=U[w.id];for(let O in D)h(D[O].object),delete D[O];delete U[w.id]}}function k(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function iv(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function sv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==qn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let k=E===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==on&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==di&&!k)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:_,maxSamples:S}}function rv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Gn,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:i,y=v*4,b=p.clippingState||null;c.value=b,b=h(m,d,y,f);for(let _=0;_!==y;++_)b[_]=t[_];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,b=f;y!==x;++y,b+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function av(n){let e=new WeakMap;function t(a,o){return o===Oo?a.mapping=Ts:o===Bo&&(a.mapping=Es),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Oo||o===Bo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new lr(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var vr=4,cf=[.125,.215,.35,.446,.526,.582],ks=20,vh=new os,lf=new nt,bh=null,yh=0,_h=0,wh=!1,Ps=(1+Math.sqrt(5))/2,xr=1/Ps,hf=[new q(-Ps,xr,0),new q(Ps,xr,0),new q(-xr,0,Ps),new q(xr,0,Ps),new q(0,Ps,-xr),new q(0,Ps,xr),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],ov=new q,Tc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=ov}=r;bh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bh,yh,_h),this._renderer.xr.enabled=wh,e.scissorTest=!1,Mc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Wn,format:qn,colorSpace:ws,depthBuffer:!1},s=df(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cv(r)),this._blurMaterial=lv(r,e,t)}return s}_compileMaterial(e){let t=new Ut(this._lodPlanes[0],e);this._renderer.compile(t,vh)}_sceneToCubeUV(e,t,i,s,r){let c=new Ot(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(lf),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new jr({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),g=new Ut(new is,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(lf),p=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):b===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let _=this._cubeSize;Mc(s,b*_,y>2?_:0,_,_),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ts||e.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ut(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Mc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,vh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=hf[(s-r-1)%hf.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ut(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ks-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ks;g>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ks}`);let p=[],v=0;for(let E=0;E<ks;++E){let k=E/x,T=Math.exp(-k*k/2);p.push(T),E===0?v+=T:E<g&&(v+=2*T)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-i;let b=this._sizeLods[s],_=3*b*(s>y-vr?s-y+vr:0),S=4*(this._cubeSize-b);Mc(t,_,S,3*b,2*b),c.setRenderTarget(t),c.render(u,vh)}};function cv(n){let e=[],t=[],i=[],s=n,r=n-vr+1+cf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-vr?c=cf[a-n+vr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*f),y=new Float32Array(g*m*f),b=new Float32Array(p*m*f);for(let S=0;S<f;S++){let E=S%3*2/3-1,k=S>2?0:-1,T=[E,k,0,E+2/3,k,0,E+2/3,k+1,0,E,k,0,E+2/3,k+1,0,E,k+1,0];v.set(T,x*m*S),y.set(d,g*m*S);let w=[S,S,S,S,S,S];b.set(w,p*m*S)}let _=new Tt;_.setAttribute("position",new Ct(v,x)),_.setAttribute("uv",new Ct(y,g)),_.setAttribute("faceIndex",new Ct(b,p)),e.push(_),s>vr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function df(n,e,t){let i=new Zt(n,e,t);return i.texture.mapping=ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function lv(n,e,t){let i=new Float32Array(ks),s=new q(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function uf(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function ff(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ih(){return`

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
	`}function hv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Oo||c===Bo,h=c===Ts||c===Es;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Tc(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Tc(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function dv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function uv(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let y=0,b=v.length;y<b;y+=3){let _=v[y+0],S=v[y+1],E=v[y+2];d.push(_,S,S,E,E,_)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let _=y+0,S=y+1,E=y+2;d.push(_,S,S,E,E,_)}}else return;let g=new(fh(d)?$r:Xr)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function fv(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function l(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*a,m),t.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*x[v];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function mv(n,e,t){let i=new WeakMap,s=new mt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let T=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,_=1;b>e.maxTextureSize&&(_=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*_*4*u),E=new Wr(S,b,_,u);E.type=di,E.needsUpdate=!0;let k=y*4;for(let w=0;w<u;w++){let C=g[w],U=p[w],D=v[w],O=b*_*4*w;for(let F=0;F<C.count;F++){let A=F*k;f===!0&&(s.fromBufferAttribute(C,F),S[O+A+0]=s.x,S[O+A+1]=s.y,S[O+A+2]=s.z,S[O+A+3]=0),m===!0&&(s.fromBufferAttribute(U,F),S[O+A+4]=s.x,S[O+A+5]=s.y,S[O+A+6]=s.z,S[O+A+7]=0),x===!0&&(s.fromBufferAttribute(D,F),S[O+A+8]=s.x,S[O+A+9]=s.y,S[O+A+10]=s.z,S[O+A+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new ot(b,_)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function gv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var If=new fn,pf=new ss(1,1),Df=new Wr,Lf=new mo,Ff=new Kr,mf=[],gf=[],xf=new Float32Array(16),vf=new Float32Array(9),bf=new Float32Array(4);function yr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ac(n,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function _v(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;bf.set(i),n.uniformMatrix2fv(this.addr,!1,bf),Gt(t,i)}}function wv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;vf.set(i),n.uniformMatrix3fv(this.addr,!1,vf),Gt(t,i)}}function Mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;xf.set(i),n.uniformMatrix4fv(this.addr,!1,xf),Gt(t,i)}}function Sv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function Rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Iv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(pf.compareFunction=gr,r=pf):r=If,t.setTexture2D(e||r,s)}function Dv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Lf,s)}function Lv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ff,s)}function Fv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Df,s)}function Uv(n){switch(n){case 5126:return xv;case 35664:return vv;case 35665:return bv;case 35666:return yv;case 35674:return _v;case 35675:return wv;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return Tv;case 35668:case 35672:return Ev;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Fv}}function Nv(n,e){n.uniform1fv(this.addr,e)}function zv(n,e){let t=yr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ov(n,e){let t=yr(e,this.size,3);n.uniform3fv(this.addr,t)}function Bv(n,e){let t=yr(e,this.size,4);n.uniform4fv(this.addr,t)}function Vv(n,e){let t=yr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Gv(n,e){let t=yr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Hv(n,e){let t=yr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Wv(n,e){n.uniform1iv(this.addr,e)}function qv(n,e){n.uniform2iv(this.addr,e)}function jv(n,e){n.uniform3iv(this.addr,e)}function Xv(n,e){n.uniform4iv(this.addr,e)}function $v(n,e){n.uniform1uiv(this.addr,e)}function Yv(n,e){n.uniform2uiv(this.addr,e)}function Kv(n,e){n.uniform3uiv(this.addr,e)}function Jv(n,e){n.uniform4uiv(this.addr,e)}function Zv(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||If,r[a])}function Qv(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lf,r[a])}function e1(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ff,r[a])}function t1(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Df,r[a])}function n1(n){switch(n){case 5126:return Nv;case 35664:return zv;case 35665:return Ov;case 35666:return Bv;case 35674:return Vv;case 35675:return Gv;case 35676:return Hv;case 5124:case 35670:return Wv;case 35667:case 35671:return qv;case 35668:case 35672:return jv;case 35669:case 35673:return Xv;case 5125:return $v;case 36294:return Yv;case 36295:return Kv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}var Sh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Uv(t.type)}},Th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n1(t.type)}},Eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function yf(n,e){n.seq.push(e),n.map[e.id]=e}function i1(n,e,t){let i=n.name,s=i.length;for(Mh.lastIndex=0;;){let r=Mh.exec(i),a=Mh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){yf(t,l===void 0?new Sh(o,n,e):new Th(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Eh(o),yf(t,u)),t=u}}}var br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);i1(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function _f(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var s1=37297,r1=0;function a1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var wf=new Ye;function o1(n){at._getMatrix(wf,at.workingColorSpace,n);let e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Gr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+a1(n.getShaderSource(e),o)}else return r}function c1(n,e){let t=o1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function l1(n,e){let t;switch(e){case Nu:t="Linear";break;case zu:t="Reinhard";break;case Ou:t="Cineon";break;case Bu:t="ACESFilmic";break;case Gu:t="AgX";break;case Hu:t="Neutral";break;case Vu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sc=new q;function h1(){at.getLuminanceCoefficients(Sc);let n=Sc.x.toFixed(4),e=Sc.y.toFixed(4),t=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function u1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function f1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ha(n){return n!==""}function Sf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(n){return n.replace(p1,g1)}var m1=new Map;function g1(n,e){let t=Ke[e];if(t===void 0){let i=m1.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ah(t)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(n){return n.replace(x1,v1)}function v1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function b1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Zl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===gu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function y1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ts:case Es:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _1(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Es:e="ENVMAP_MODE_REFRACTION";break}return e}function w1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case th:e="ENVMAP_BLENDING_MULTIPLY";break;case Fu:e="ENVMAP_BLENDING_MIX";break;case Uu:e="ENVMAP_BLENDING_ADD";break}return e}function M1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function S1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=b1(t),l=y1(t),h=_1(t),u=w1(t),d=M1(t),f=d1(t),m=u1(r),x=s.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ha).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ha).join(`
`),p.length>0&&(p+=`
`)):(g=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),p=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Di?l1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,c1("linearToOutputTexel",t.outputColorSpace),h1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),a=Ah(a),a=Sf(a,t),a=Tf(a,t),o=Ah(o),o=Sf(o,t),o=Tf(o,t),a=Ef(a),o=Ef(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+g+a,b=v+p+o,_=_f(s,s.VERTEX_SHADER,y),S=_f(s,s.FRAGMENT_SHADER,b);s.attachShader(x,_),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(_)||"",O=s.getShaderInfoLog(S)||"",F=U.trim(),A=D.trim(),V=O.trim(),P=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,_,S);else{let $=Mf(s,_,"vertex"),te=Mf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+$+`
`+te)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(A===""||V==="")&&(z=!1);z&&(C.diagnostics={runnable:P,programLog:F,vertexShader:{log:A,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(_),s.deleteShader(S),k=new br(s,x),T=f1(s,x)}let k;this.getUniforms=function(){return k===void 0&&E(this),k};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,s1)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=S,this}var T1=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ch(e),t.set(e,i)),i}},Ch=class{constructor(e){this.id=T1++,this.code=e,this.usedTimes=0}};function E1(n,e,t,i,s,r,a){let o=new qr,c=new Rh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,w,C,U,D){let O=U.fog,F=D.geometry,A=T.isMeshStandardMaterial?U.environment:null,V=(T.isMeshStandardMaterial?t:e).get(T.envMap||A),P=V&&V.mapping===ia?V.image.height:null,z=m[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,te=$!==void 0?$.length:0,se=0;F.morphAttributes.position!==void 0&&(se=1),F.morphAttributes.normal!==void 0&&(se=2),F.morphAttributes.color!==void 0&&(se=3);let Ee,Ae,be,X;if(z){let rt=ui[z];Ee=rt.vertexShader,Ae=rt.fragmentShader}else Ee=T.vertexShader,Ae=T.fragmentShader,c.update(T),be=c.getVertexShaderID(T),X=c.getFragmentShaderID(T);let ee=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),pe=D.isInstancedMesh===!0,le=D.isBatchedMesh===!0,Ne=!!T.map,je=!!T.matcap,N=!!V,Ze=!!T.aoMap,Fe=!!T.lightMap,Pe=!!T.bumpMap,we=!!T.normalMap,st=!!T.displacementMap,Ce=!!T.emissiveMap,We=!!T.metalnessMap,yt=!!T.roughnessMap,gt=T.anisotropy>0,L=T.clearcoat>0,M=T.dispersion>0,I=T.iridescence>0,G=T.sheen>0,Y=T.transmission>0,j=gt&&!!T.anisotropyMap,xe=L&&!!T.clearcoatMap,Q=L&&!!T.clearcoatNormalMap,re=L&&!!T.clearcoatRoughnessMap,me=I&&!!T.iridescenceMap,ne=I&&!!T.iridescenceThicknessMap,ce=G&&!!T.sheenColorMap,Me=G&&!!T.sheenRoughnessMap,Ie=!!T.specularMap,fe=!!T.specularColorMap,Ge=!!T.specularIntensityMap,B=Y&&!!T.transmissionMap,he=Y&&!!T.thicknessMap,ve=!!T.gradientMap,Re=!!T.alphaMap,oe=T.alphaTest>0,ie=!!T.alphaHash,Te=!!T.extensions,qe=Di;T.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(qe=n.toneMapping);let ut={shaderID:z,shaderType:T.type,shaderName:T.name,vertexShader:Ee,fragmentShader:Ae,defines:T.defines,customVertexShaderID:be,customFragmentShaderID:X,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:le,batchingColor:le&&D._colorsTexture!==null,instancing:pe,instancingColor:pe&&D.instanceColor!==null,instancingMorph:pe&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ws,alphaToCoverage:!!T.alphaToCoverage,map:Ne,matcap:je,envMap:N,envMapMode:N&&V.mapping,envMapCubeUVHeight:P,aoMap:Ze,lightMap:Fe,bumpMap:Pe,normalMap:we,displacementMap:d&&st,emissiveMap:Ce,normalMapObjectSpace:we&&T.normalMapType===$u,normalMapTangentSpace:we&&T.normalMapType===Xu,metalnessMap:We,roughnessMap:yt,anisotropy:gt,anisotropyMap:j,clearcoat:L,clearcoatMap:xe,clearcoatNormalMap:Q,clearcoatRoughnessMap:re,dispersion:M,iridescence:I,iridescenceMap:me,iridescenceThicknessMap:ne,sheen:G,sheenColorMap:ce,sheenRoughnessMap:Me,specularMap:Ie,specularColorMap:fe,specularIntensityMap:Ge,transmission:Y,transmissionMap:B,thicknessMap:he,gradientMap:ve,opaque:T.transparent===!1&&T.blending===ys&&T.alphaToCoverage===!1,alphaMap:Re,alphaTest:oe,alphaHash:ie,combine:T.combine,mapUv:Ne&&x(T.map.channel),aoMapUv:Ze&&x(T.aoMap.channel),lightMapUv:Fe&&x(T.lightMap.channel),bumpMapUv:Pe&&x(T.bumpMap.channel),normalMapUv:we&&x(T.normalMap.channel),displacementMapUv:st&&x(T.displacementMap.channel),emissiveMapUv:Ce&&x(T.emissiveMap.channel),metalnessMapUv:We&&x(T.metalnessMap.channel),roughnessMapUv:yt&&x(T.roughnessMap.channel),anisotropyMapUv:j&&x(T.anisotropyMap.channel),clearcoatMapUv:xe&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Q&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Me&&x(T.sheenRoughnessMap.channel),specularMapUv:Ie&&x(T.specularMap.channel),specularColorMapUv:fe&&x(T.specularColorMap.channel),specularIntensityMapUv:Ge&&x(T.specularIntensityMap.channel),transmissionMapUv:B&&x(T.transmissionMap.channel),thicknessMapUv:he&&x(T.thicknessMap.channel),alphaMapUv:Re&&x(T.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(we||gt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Ne||Re),fog:!!O,useFog:T.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:Ne&&T.map.isVideoTexture===!0&&at.getTransfer(T.map.colorSpace)===pt,decodeVideoTextureEmissive:Ce&&T.emissiveMap.isVideoTexture===!0&&at.getTransfer(T.emissiveMap.colorSpace)===pt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Bt,flipSided:T.side===Qt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Te&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&T.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function p(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)w.push(C),w.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(v(w,T),y(w,T),w.push(n.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function v(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function y(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function b(T){let w=m[T.type],C;if(w){let U=ui[w];C=af.clone(U.uniforms)}else C=T.uniforms;return C}function _(T,w){let C;for(let U=0,D=h.length;U<D;U++){let O=h[U];if(O.cacheKey===w){C=O,++C.usedTimes;break}}return C===void 0&&(C=new S1(n,w,T,r),h.push(C)),C}function S(T){if(--T.usedTimes===0){let w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function E(T){c.remove(T)}function k(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:_,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:k}}function A1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function R1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Rf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Cf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,m,x,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function o(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||R1),i.length>1&&i.sort(d||Rf),s.length>1&&s.sort(d||Rf)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function C1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Cf,n.set(i,[a])):s>=r.length?(a=new Cf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function P1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new nt};break;case"SpotLight":t={position:new q,direction:new q,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function k1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var I1=0;function D1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function L1(n){let e=new P1,t=k1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let s=new q,r=new ht,a=new ht;function o(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,v=0,y=0,b=0,_=0,S=0,E=0;l.sort(D1);for(let T=0,w=l.length;T<w;T++){let C=l[T],U=C.color,D=C.intensity,O=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*D,u+=U.g*D,d+=U.b*D;else if(C.isLightProbe){for(let A=0;A<9;A++)i.probe[A].addScaledVector(C.sh.coefficients[A],D);E++}else if(C.isDirectionalLight){let A=e.get(C);if(A.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,P=t.get(C);P.shadowIntensity=V.intensity,P.shadowBias=V.bias,P.shadowNormalBias=V.normalBias,P.shadowRadius=V.radius,P.shadowMapSize=V.mapSize,i.directionalShadow[f]=P,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=C.shadow.matrix,v++}i.directional[f]=A,f++}else if(C.isSpotLight){let A=e.get(C);A.position.setFromMatrixPosition(C.matrixWorld),A.color.copy(U).multiplyScalar(D),A.distance=O,A.coneCos=Math.cos(C.angle),A.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),A.decay=C.decay,i.spot[x]=A;let V=C.shadow;if(C.map&&(i.spotLightMap[_]=C.map,_++,V.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[x]=V.matrix,C.castShadow){let P=t.get(C);P.shadowIntensity=V.intensity,P.shadowBias=V.bias,P.shadowNormalBias=V.normalBias,P.shadowRadius=V.radius,P.shadowMapSize=V.mapSize,i.spotShadow[x]=P,i.spotShadowMap[x]=F,b++}x++}else if(C.isRectAreaLight){let A=e.get(C);A.color.copy(U).multiplyScalar(D),A.halfWidth.set(C.width*.5,0,0),A.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=A,g++}else if(C.isPointLight){let A=e.get(C);if(A.color.copy(C.color).multiplyScalar(C.intensity),A.distance=C.distance,A.decay=C.decay,C.castShadow){let V=C.shadow,P=t.get(C);P.shadowIntensity=V.intensity,P.shadowBias=V.bias,P.shadowNormalBias=V.normalBias,P.shadowRadius=V.radius,P.shadowMapSize=V.mapSize,P.shadowCameraNear=V.camera.near,P.shadowCameraFar=V.camera.far,i.pointShadow[m]=P,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=C.shadow.matrix,y++}i.point[m]=A,m++}else if(C.isHemisphereLight){let A=e.get(C);A.skyColor.copy(C.color).multiplyScalar(D),A.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[p]=A,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let k=i.hash;(k.directionalLength!==f||k.pointLength!==m||k.spotLength!==x||k.rectAreaLength!==g||k.hemiLength!==p||k.numDirectionalShadows!==v||k.numPointShadows!==y||k.numSpotShadows!==b||k.numSpotMaps!==_||k.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=b+_-S,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,k.directionalLength=f,k.pointLength=m,k.spotLength=x,k.rectAreaLength=g,k.hemiLength=p,k.numDirectionalShadows=v,k.numPointShadows=y,k.numSpotShadows=b,k.numSpotMaps=_,k.numLightProbes=E,i.version=I1++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(y.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let b=i.rectArea[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:i}}function Pf(n){let e=new L1(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function F1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Pf(n),e.set(s,[o])):r>=a.length?(o=new Pf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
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
}`;function z1(n,e,t){let i=new Jr,s=new ot,r=new ot,a=new mt,o=new dr({depthPacking:ju}),c=new _o,l={},h=t.maxTextureSize,u={[Hn]:Qt,[Qt]:Hn,[Bt]:Bt},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:U1,fragmentShader:N1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Tt;m.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ut(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zl;let p=this.type;this.render=function(S,E,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let T=n.getRenderTarget(),w=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ii),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=p!==li&&this.type===li,O=p===li&&this.type!==li;for(let F=0,A=S.length;F<A;F++){let V=S[F],P=V.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let z=P.getFrameExtents();if(s.multiply(z),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,P.mapSize.y=r.y)),P.map===null||D===!0||O===!0){let te=this.type!==li?{minFilter:Jt,magFilter:Jt}:{};P.map!==null&&P.map.dispose(),P.map=new Zt(s.x,s.y,te),P.map.texture.name=V.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();let $=P.getViewportCount();for(let te=0;te<$;te++){let se=P.getViewport(te);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),U.viewport(a),P.updateMatrices(V,te),i=P.getFrustum(),b(E,k,P.camera,V,this.type)}P.isPointLightShadow!==!0&&this.type===li&&v(P,k),P.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(T,w,C)};function v(S,E){let k=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Zt(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,k,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,k,f,x,null)}function y(S,E,k,T){let w=null,C=k.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)w=C;else if(w=k.isPointLight===!0?c:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=w.uuid,D=E.uuid,O=l[U];O===void 0&&(O={},l[U]=O);let F=O[D];F===void 0&&(F=w.clone(),O[D]=F,E.addEventListener("dispose",_)),w=F}if(w.visible=E.visible,w.wireframe=E.wireframe,T===li?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=n.properties.get(w);U.light=k}return w}function b(S,E,k,T,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===li)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,S.matrixWorld);let D=e.update(S),O=S.material;if(Array.isArray(O)){let F=D.groups;for(let A=0,V=F.length;A<V;A++){let P=F[A],z=O[P.materialIndex];if(z&&z.visible){let $=y(S,z,T,w);S.onBeforeShadow(n,S,E,k,D,$,P),n.renderBufferDirect(k,null,D,$,S,P),S.onAfterShadow(n,S,E,k,D,$,P)}}}else if(O.visible){let F=y(S,O,T,w);S.onBeforeShadow(n,S,E,k,D,F,null),n.renderBufferDirect(k,null,D,F,S,null),S.onAfterShadow(n,S,E,k,D,F,null)}}let U=S.children;for(let D=0,O=U.length;D<O;D++)b(U[D],E,k,T,w)}function _(S){S.target.removeEventListener("dispose",_);for(let k in l){let T=l[k],w=S.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var O1={[Io]:Do,[Lo]:No,[Fo]:zo,[_s]:Uo,[Do]:Io,[No]:Lo,[zo]:Fo,[Uo]:_s};function B1(n,e){function t(){let B=!1,he=new mt,ve=null,Re=new mt(0,0,0,0);return{setMask:function(oe){ve!==oe&&!B&&(n.colorMask(oe,oe,oe,oe),ve=oe)},setLocked:function(oe){B=oe},setClear:function(oe,ie,Te,qe,ut){ut===!0&&(oe*=qe,ie*=qe,Te*=qe),he.set(oe,ie,Te,qe),Re.equals(he)===!1&&(n.clearColor(oe,ie,Te,qe),Re.copy(he))},reset:function(){B=!1,ve=null,Re.set(-1,0,0,0)}}}function i(){let B=!1,he=!1,ve=null,Re=null,oe=null;return{setReversed:function(ie){if(he!==ie){let Te=e.get("EXT_clip_control");ie?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),he=ie;let qe=oe;oe=null,this.setClear(qe)}},getReversed:function(){return he},setTest:function(ie){ie?ee(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(ie){ve!==ie&&!B&&(n.depthMask(ie),ve=ie)},setFunc:function(ie){if(he&&(ie=O1[ie]),Re!==ie){switch(ie){case Io:n.depthFunc(n.NEVER);break;case Do:n.depthFunc(n.ALWAYS);break;case Lo:n.depthFunc(n.LESS);break;case _s:n.depthFunc(n.LEQUAL);break;case Fo:n.depthFunc(n.EQUAL);break;case Uo:n.depthFunc(n.GEQUAL);break;case No:n.depthFunc(n.GREATER);break;case zo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=ie}},setLocked:function(ie){B=ie},setClear:function(ie){oe!==ie&&(he&&(ie=1-ie),n.clearDepth(ie),oe=ie)},reset:function(){B=!1,ve=null,Re=null,oe=null,he=!1}}}function s(){let B=!1,he=null,ve=null,Re=null,oe=null,ie=null,Te=null,qe=null,ut=null;return{setTest:function(rt){B||(rt?ee(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(rt){he!==rt&&!B&&(n.stencilMask(rt),he=rt)},setFunc:function(rt,ye,Le){(ve!==rt||Re!==ye||oe!==Le)&&(n.stencilFunc(rt,ye,Le),ve=rt,Re=ye,oe=Le)},setOp:function(rt,ye,Le){(ie!==rt||Te!==ye||qe!==Le)&&(n.stencilOp(rt,ye,Le),ie=rt,Te=ye,qe=Le)},setLocked:function(rt){B=rt},setClear:function(rt){ut!==rt&&(n.clearStencil(rt),ut=rt)},reset:function(){B=!1,he=null,ve=null,Re=null,oe=null,ie=null,Te=null,qe=null,ut=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,b=null,_=null,S=null,E=new nt(0,0,0),k=0,T=!1,w=null,C=null,U=null,D=null,O=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,V=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(P)[1]),A=V>=1):P.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),A=V>=2);let z=null,$={},te=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),Ee=new mt().fromArray(te),Ae=new mt().fromArray(se);function be(B,he,ve,Re){let oe=new Uint8Array(4),ie=n.createTexture();n.bindTexture(B,ie),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<ve;Te++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(he+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return ie}let X={};X[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(n.DEPTH_TEST),a.setFunc(_s),Pe(!1),we(Jl),ee(n.CULL_FACE),Ze(Ii);function ee(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function ge(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function pe(B,he){return u[B]!==he?(n.bindFramebuffer(B,he),u[B]=he,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=he),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=he),!0):!1}function le(B,he){let ve=f,Re=!1;if(B){ve=d.get(he),ve===void 0&&(ve=[],d.set(he,ve));let oe=B.textures;if(ve.length!==oe.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,Te=oe.length;ie<Te;ie++)ve[ie]=n.COLOR_ATTACHMENT0+ie;ve.length=oe.length,Re=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ve)}function Ne(B){return m!==B?(n.useProgram(B),m=B,!0):!1}let je={[ts]:n.FUNC_ADD,[vu]:n.FUNC_SUBTRACT,[bu]:n.FUNC_REVERSE_SUBTRACT};je[yu]=n.MIN,je[_u]=n.MAX;let N={[wu]:n.ZERO,[Mu]:n.ONE,[Su]:n.SRC_COLOR,[oo]:n.SRC_ALPHA,[Pu]:n.SRC_ALPHA_SATURATE,[Ru]:n.DST_COLOR,[Eu]:n.DST_ALPHA,[Tu]:n.ONE_MINUS_SRC_COLOR,[co]:n.ONE_MINUS_SRC_ALPHA,[Cu]:n.ONE_MINUS_DST_COLOR,[Au]:n.ONE_MINUS_DST_ALPHA,[ku]:n.CONSTANT_COLOR,[Iu]:n.ONE_MINUS_CONSTANT_COLOR,[Du]:n.CONSTANT_ALPHA,[Lu]:n.ONE_MINUS_CONSTANT_ALPHA};function Ze(B,he,ve,Re,oe,ie,Te,qe,ut,rt){if(B===Ii){x===!0&&(ge(n.BLEND),x=!1);return}if(x===!1&&(ee(n.BLEND),x=!0),B!==xu){if(B!==g||rt!==T){if((p!==ts||b!==ts)&&(n.blendEquation(n.FUNC_ADD),p=ts,b=ts),rt)switch(B){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cs:n.blendFunc(n.ONE,n.ONE);break;case Ql:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,_=null,S=null,E.set(0,0,0),k=0,g=B,T=rt}return}oe=oe||he,ie=ie||ve,Te=Te||Re,(he!==p||oe!==b)&&(n.blendEquationSeparate(je[he],je[oe]),p=he,b=oe),(ve!==v||Re!==y||ie!==_||Te!==S)&&(n.blendFuncSeparate(N[ve],N[Re],N[ie],N[Te]),v=ve,y=Re,_=ie,S=Te),(qe.equals(E)===!1||ut!==k)&&(n.blendColor(qe.r,qe.g,qe.b,ut),E.copy(qe),k=ut),g=B,T=!1}function Fe(B,he){B.side===Bt?ge(n.CULL_FACE):ee(n.CULL_FACE);let ve=B.side===Qt;he&&(ve=!ve),Pe(ve),B.blending===ys&&B.transparent===!1?Ze(Ii):Ze(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Re=B.stencilWrite;o.setTest(Re),Re&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ce(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(B){w!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),w=B)}function we(B){B!==pu?(ee(n.CULL_FACE),B!==C&&(B===Jl?n.cullFace(n.BACK):B===mu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),C=B}function st(B){B!==U&&(A&&n.lineWidth(B),U=B)}function Ce(B,he,ve){B?(ee(n.POLYGON_OFFSET_FILL),(D!==he||O!==ve)&&(n.polygonOffset(he,ve),D=he,O=ve)):ge(n.POLYGON_OFFSET_FILL)}function We(B){B?ee(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function yt(B){B===void 0&&(B=n.TEXTURE0+F-1),z!==B&&(n.activeTexture(B),z=B)}function gt(B,he,ve){ve===void 0&&(z===null?ve=n.TEXTURE0+F-1:ve=z);let Re=$[ve];Re===void 0&&(Re={type:void 0,texture:void 0},$[ve]=Re),(Re.type!==B||Re.texture!==he)&&(z!==ve&&(n.activeTexture(ve),z=ve),n.bindTexture(B,he||X[B]),Re.type=B,Re.texture=he)}function L(){let B=$[z];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(B){Ee.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Ee.copy(B))}function Me(B){Ae.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Ae.copy(B))}function Ie(B,he){let ve=l.get(he);ve===void 0&&(ve=new WeakMap,l.set(he,ve));let Re=ve.get(B);Re===void 0&&(Re=n.getUniformBlockIndex(he,B.name),ve.set(B,Re))}function fe(B,he){let Re=l.get(he).get(B);c.get(he)!==Re&&(n.uniformBlockBinding(he,Re,B.__bindingPointIndex),c.set(he,Re))}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,$={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,b=null,_=null,S=null,E=new nt(0,0,0),k=0,T=!1,w=null,C=null,U=null,D=null,O=null,Ee.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:ge,bindFramebuffer:pe,drawBuffers:le,useProgram:Ne,setBlending:Ze,setMaterial:Fe,setFlipSided:Pe,setCullFace:we,setLineWidth:st,setPolygonOffset:Ce,setScissorTest:We,activeTexture:yt,bindTexture:gt,unbindTexture:L,compressedTexImage2D:M,compressedTexImage3D:I,texImage2D:me,texImage3D:ne,updateUBOMapping:Ie,uniformBlockBinding:fe,texStorage2D:Q,texStorage3D:re,texSubImage2D:G,texSubImage3D:Y,compressedTexSubImage2D:j,compressedTexSubImage3D:xe,scissor:ce,viewport:Me,reset:Ge}}function V1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,M){return f?new OffscreenCanvas(L,M):sr("canvas")}function x(L,M,I){let G=1,Y=gt(L);if((Y.width>I||Y.height>I)&&(G=I/Math.max(Y.width,Y.height)),G<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let j=Math.floor(G*Y.width),xe=Math.floor(G*Y.height);u===void 0&&(u=m(j,xe));let Q=M?m(j,xe):u;return Q.width=j,Q.height=xe,Q.getContext("2d").drawImage(L,0,0,j,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+j+"x"+xe+")."),Q}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,M,I,G,Y=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let j=M;if(M===n.RED&&(I===n.FLOAT&&(j=n.R32F),I===n.HALF_FLOAT&&(j=n.R16F),I===n.UNSIGNED_BYTE&&(j=n.R8)),M===n.RED_INTEGER&&(I===n.UNSIGNED_BYTE&&(j=n.R8UI),I===n.UNSIGNED_SHORT&&(j=n.R16UI),I===n.UNSIGNED_INT&&(j=n.R32UI),I===n.BYTE&&(j=n.R8I),I===n.SHORT&&(j=n.R16I),I===n.INT&&(j=n.R32I)),M===n.RG&&(I===n.FLOAT&&(j=n.RG32F),I===n.HALF_FLOAT&&(j=n.RG16F),I===n.UNSIGNED_BYTE&&(j=n.RG8)),M===n.RG_INTEGER&&(I===n.UNSIGNED_BYTE&&(j=n.RG8UI),I===n.UNSIGNED_SHORT&&(j=n.RG16UI),I===n.UNSIGNED_INT&&(j=n.RG32UI),I===n.BYTE&&(j=n.RG8I),I===n.SHORT&&(j=n.RG16I),I===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(I===n.UNSIGNED_BYTE&&(j=n.RGB8UI),I===n.UNSIGNED_SHORT&&(j=n.RGB16UI),I===n.UNSIGNED_INT&&(j=n.RGB32UI),I===n.BYTE&&(j=n.RGB8I),I===n.SHORT&&(j=n.RGB16I),I===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(I===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),I===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),I===n.UNSIGNED_INT&&(j=n.RGBA32UI),I===n.BYTE&&(j=n.RGBA8I),I===n.SHORT&&(j=n.RGBA16I),I===n.INT&&(j=n.RGBA32I)),M===n.RGB&&(I===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),I===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),M===n.RGBA){let xe=Y?Gr:at.getTransfer(G);I===n.FLOAT&&(j=n.RGBA32F),I===n.HALF_FLOAT&&(j=n.RGBA16F),I===n.UNSIGNED_BYTE&&(j=xe===pt?n.SRGB8_ALPHA8:n.RGBA8),I===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),I===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function b(L,M){let I;return L?M===null||M===ti||M===pr?I=n.DEPTH24_STENCIL8:M===di?I=n.DEPTH32F_STENCIL8:M===fr&&(I=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ti||M===pr?I=n.DEPTH_COMPONENT24:M===di?I=n.DEPTH_COMPONENT32F:M===fr&&(I=n.DEPTH_COMPONENT16),I}function _(L,M){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Jt&&L.minFilter!==wn?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function S(L){let M=L.target;M.removeEventListener("dispose",S),k(M),M.isVideoTexture&&h.delete(M)}function E(L){let M=L.target;M.removeEventListener("dispose",E),w(M)}function k(L){let M=i.get(L);if(M.__webglInit===void 0)return;let I=L.source,G=d.get(I);if(G){let Y=G[M.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&T(L),Object.keys(G).length===0&&d.delete(I)}i.remove(L)}function T(L){let M=i.get(L);n.deleteTexture(M.__webglTexture);let I=L.source,G=d.get(I);delete G[M.__cacheKey],a.memory.textures--}function w(L){let M=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(M.__webglFramebuffer[G]))for(let Y=0;Y<M.__webglFramebuffer[G].length;Y++)n.deleteFramebuffer(M.__webglFramebuffer[G][Y]);else n.deleteFramebuffer(M.__webglFramebuffer[G]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[G])}else{if(Array.isArray(M.__webglFramebuffer))for(let G=0;G<M.__webglFramebuffer.length;G++)n.deleteFramebuffer(M.__webglFramebuffer[G]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let G=0;G<M.__webglColorRenderbuffer.length;G++)M.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[G]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let I=L.textures;for(let G=0,Y=I.length;G<Y;G++){let j=i.get(I[G]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(I[G])}i.remove(L)}let C=0;function U(){C=0}function D(){let L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function O(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function F(L,M){let I=i.get(L);if(L.isVideoTexture&&We(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&I.__version!==L.version){let G=L.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(I,L,M);return}}else L.isExternalTexture&&(I.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,I.__webglTexture,n.TEXTURE0+M)}function A(L,M){let I=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&I.__version!==L.version){X(I,L,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,I.__webglTexture,n.TEXTURE0+M)}function V(L,M){let I=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&I.__version!==L.version){X(I,L,M);return}t.bindTexture(n.TEXTURE_3D,I.__webglTexture,n.TEXTURE0+M)}function P(L,M){let I=i.get(L);if(L.version>0&&I.__version!==L.version){ee(I,L,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+M)}let z={[nr]:n.REPEAT,[ai]:n.CLAMP_TO_EDGE,[lo]:n.MIRRORED_REPEAT},$={[Jt]:n.NEAREST,[Wu]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[Vo]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},te={[Yu]:n.NEVER,[tf]:n.ALWAYS,[Ku]:n.LESS,[gr]:n.LEQUAL,[Ju]:n.EQUAL,[ef]:n.GEQUAL,[Zu]:n.GREATER,[Qu]:n.NOTEQUAL};function se(L,M){if(M.type===di&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===wn||M.magFilter===Vo||M.magFilter===sa||M.magFilter===hi||M.minFilter===wn||M.minFilter===Vo||M.minFilter===sa||M.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,z[M.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,z[M.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,z[M.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,$[M.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,$[M.minFilter]),M.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Jt||M.minFilter!==sa&&M.minFilter!==hi||M.type===di&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ee(L,M){let I=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",S));let G=M.source,Y=d.get(G);Y===void 0&&(Y={},d.set(G,Y));let j=O(M);if(j!==L.__cacheKey){Y[j]===void 0&&(Y[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,I=!0),Y[j].usedTimes++;let xe=Y[L.__cacheKey];xe!==void 0&&(Y[L.__cacheKey].usedTimes--,xe.usedTimes===0&&T(M)),L.__cacheKey=j,L.__webglTexture=Y[j].texture}return I}function Ae(L,M,I){return Math.floor(Math.floor(L/I)/M)}function be(L,M,I,G){let j=L.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,I,G,M.data);else{j.sort((ne,ce)=>ne.start-ce.start);let xe=0;for(let ne=1;ne<j.length;ne++){let ce=j[xe],Me=j[ne],Ie=ce.start+ce.count,fe=Ae(Me.start,M.width,4),Ge=Ae(ce.start,M.width,4);Me.start<=Ie+1&&fe===Ge&&Ae(Me.start+Me.count-1,M.width,4)===fe?ce.count=Math.max(ce.count,Me.start+Me.count-ce.start):(++xe,j[xe]=Me)}j.length=xe+1;let Q=n.getParameter(n.UNPACK_ROW_LENGTH),re=n.getParameter(n.UNPACK_SKIP_PIXELS),me=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ne=0,ce=j.length;ne<ce;ne++){let Me=j[ne],Ie=Math.floor(Me.start/4),fe=Math.ceil(Me.count/4),Ge=Ie%M.width,B=Math.floor(Ie/M.width),he=fe,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,Ge,B,he,ve,I,G,M.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Q),n.pixelStorei(n.UNPACK_SKIP_PIXELS,re),n.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function X(L,M,I){let G=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(G=n.TEXTURE_3D);let Y=Ee(L,M),j=M.source;t.bindTexture(G,L.__webglTexture,n.TEXTURE0+I);let xe=i.get(j);if(j.version!==xe.__version||Y===!0){t.activeTexture(n.TEXTURE0+I);let Q=at.getPrimaries(at.workingColorSpace),re=M.colorSpace===Li?null:at.getPrimaries(M.colorSpace),me=M.colorSpace===Li||Q===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ne=x(M.image,!1,s.maxTextureSize);ne=yt(M,ne);let ce=r.convert(M.format,M.colorSpace),Me=r.convert(M.type),Ie=y(M.internalFormat,ce,Me,M.colorSpace,M.isVideoTexture);se(G,M);let fe,Ge=M.mipmaps,B=M.isVideoTexture!==!0,he=xe.__version===void 0||Y===!0,ve=j.dataReady,Re=_(M,ne);if(M.isDepthTexture)Ie=b(M.format===mr,M.type),he&&(B?t.texStorage2D(n.TEXTURE_2D,1,Ie,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Ie,ne.width,ne.height,0,ce,Me,null));else if(M.isDataTexture)if(Ge.length>0){B&&he&&t.texStorage2D(n.TEXTURE_2D,Re,Ie,Ge[0].width,Ge[0].height);for(let oe=0,ie=Ge.length;oe<ie;oe++)fe=Ge[oe],B?ve&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,fe.width,fe.height,ce,Me,fe.data):t.texImage2D(n.TEXTURE_2D,oe,Ie,fe.width,fe.height,0,ce,Me,fe.data);M.generateMipmaps=!1}else B?(he&&t.texStorage2D(n.TEXTURE_2D,Re,Ie,ne.width,ne.height),ve&&be(M,ne,ce,Me)):t.texImage2D(n.TEXTURE_2D,0,Ie,ne.width,ne.height,0,ce,Me,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){B&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ie,Ge[0].width,Ge[0].height,ne.depth);for(let oe=0,ie=Ge.length;oe<ie;oe++)if(fe=Ge[oe],M.format!==qn)if(ce!==null)if(B){if(ve)if(M.layerUpdates.size>0){let Te=xh(fe.width,fe.height,M.format,M.type);for(let qe of M.layerUpdates){let ut=fe.data.subarray(qe*Te/fe.data.BYTES_PER_ELEMENT,(qe+1)*Te/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,qe,fe.width,fe.height,1,ce,ut)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,fe.width,fe.height,ne.depth,ce,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Ie,fe.width,fe.height,ne.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,fe.width,fe.height,ne.depth,ce,Me,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Ie,fe.width,fe.height,ne.depth,0,ce,Me,fe.data)}else{B&&he&&t.texStorage2D(n.TEXTURE_2D,Re,Ie,Ge[0].width,Ge[0].height);for(let oe=0,ie=Ge.length;oe<ie;oe++)fe=Ge[oe],M.format!==qn?ce!==null?B?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,fe.width,fe.height,ce,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Ie,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ve&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,fe.width,fe.height,ce,Me,fe.data):t.texImage2D(n.TEXTURE_2D,oe,Ie,fe.width,fe.height,0,ce,Me,fe.data)}else if(M.isDataArrayTexture)if(B){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Ie,ne.width,ne.height,ne.depth),ve)if(M.layerUpdates.size>0){let oe=xh(ne.width,ne.height,M.format,M.type);for(let ie of M.layerUpdates){let Te=ne.data.subarray(ie*oe/ne.data.BYTES_PER_ELEMENT,(ie+1)*oe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,ne.width,ne.height,1,ce,Me,Te)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ce,Me,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,ne.width,ne.height,ne.depth,0,ce,Me,ne.data);else if(M.isData3DTexture)B?(he&&t.texStorage3D(n.TEXTURE_3D,Re,Ie,ne.width,ne.height,ne.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ce,Me,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,ne.width,ne.height,ne.depth,0,ce,Me,ne.data);else if(M.isFramebufferTexture){if(he)if(B)t.texStorage2D(n.TEXTURE_2D,Re,Ie,ne.width,ne.height);else{let oe=ne.width,ie=ne.height;for(let Te=0;Te<Re;Te++)t.texImage2D(n.TEXTURE_2D,Te,Ie,oe,ie,0,ce,Me,null),oe>>=1,ie>>=1}}else if(Ge.length>0){if(B&&he){let oe=gt(Ge[0]);t.texStorage2D(n.TEXTURE_2D,Re,Ie,oe.width,oe.height)}for(let oe=0,ie=Ge.length;oe<ie;oe++)fe=Ge[oe],B?ve&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ce,Me,fe):t.texImage2D(n.TEXTURE_2D,oe,Ie,ce,Me,fe);M.generateMipmaps=!1}else if(B){if(he){let oe=gt(ne);t.texStorage2D(n.TEXTURE_2D,Re,Ie,oe.width,oe.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,Me,ne)}else t.texImage2D(n.TEXTURE_2D,0,Ie,ce,Me,ne);g(M)&&p(G),xe.__version=j.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ee(L,M,I){if(M.image.length!==6)return;let G=Ee(L,M),Y=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+I);let j=i.get(Y);if(Y.version!==j.__version||G===!0){t.activeTexture(n.TEXTURE0+I);let xe=at.getPrimaries(at.workingColorSpace),Q=M.colorSpace===Li?null:at.getPrimaries(M.colorSpace),re=M.colorSpace===Li||xe===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let me=M.isCompressedTexture||M.image[0].isCompressedTexture,ne=M.image[0]&&M.image[0].isDataTexture,ce=[];for(let ie=0;ie<6;ie++)!me&&!ne?ce[ie]=x(M.image[ie],!0,s.maxCubemapSize):ce[ie]=ne?M.image[ie].image:M.image[ie],ce[ie]=yt(M,ce[ie]);let Me=ce[0],Ie=r.convert(M.format,M.colorSpace),fe=r.convert(M.type),Ge=y(M.internalFormat,Ie,fe,M.colorSpace),B=M.isVideoTexture!==!0,he=j.__version===void 0||G===!0,ve=Y.dataReady,Re=_(M,Me);se(n.TEXTURE_CUBE_MAP,M);let oe;if(me){B&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Ge,Me.width,Me.height);for(let ie=0;ie<6;ie++){oe=ce[ie].mipmaps;for(let Te=0;Te<oe.length;Te++){let qe=oe[Te];M.format!==qn?Ie!==null?B?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,0,0,qe.width,qe.height,Ie,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,Ge,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,0,0,qe.width,qe.height,Ie,fe,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,Ge,qe.width,qe.height,0,Ie,fe,qe.data)}}}else{if(oe=M.mipmaps,B&&he){oe.length>0&&Re++;let ie=gt(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Ge,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ne){B?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ce[ie].width,ce[ie].height,Ie,fe,ce[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ge,ce[ie].width,ce[ie].height,0,Ie,fe,ce[ie].data);for(let Te=0;Te<oe.length;Te++){let ut=oe[Te].image[ie].image;B?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,0,0,ut.width,ut.height,Ie,fe,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,Ge,ut.width,ut.height,0,Ie,fe,ut.data)}}else{B?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ie,fe,ce[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ge,Ie,fe,ce[ie]);for(let Te=0;Te<oe.length;Te++){let qe=oe[Te];B?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,0,0,Ie,fe,qe.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,Ge,Ie,fe,qe.image[ie])}}}g(M)&&p(n.TEXTURE_CUBE_MAP),j.__version=Y.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ge(L,M,I,G,Y,j){let xe=r.convert(I.format,I.colorSpace),Q=r.convert(I.type),re=y(I.internalFormat,xe,Q,I.colorSpace),me=i.get(M),ne=i.get(I);if(ne.__renderTarget=M,!me.__hasExternalTextures){let ce=Math.max(1,M.width>>j),Me=Math.max(1,M.height>>j);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?t.texImage3D(Y,j,re,ce,Me,M.depth,0,xe,Q,null):t.texImage2D(Y,j,re,ce,Me,0,xe,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Ce(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,Y,ne.__webglTexture,0,st(M)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,Y,ne.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(L,M,I){if(n.bindRenderbuffer(n.RENDERBUFFER,L),M.depthBuffer){let G=M.depthTexture,Y=G&&G.isDepthTexture?G.type:null,j=b(M.stencilBuffer,Y),xe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=st(M);Ce(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,j,M.width,M.height):I?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,L)}else{let G=M.textures;for(let Y=0;Y<G.length;Y++){let j=G[Y],xe=r.convert(j.format,j.colorSpace),Q=r.convert(j.type),re=y(j.internalFormat,xe,Q,j.colorSpace),me=st(M);I&&Ce(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,re,M.width,M.height):Ce(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,re,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(L,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=i.get(M.depthTexture);G.__renderTarget=M,(!G.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),F(M.depthTexture,0);let Y=G.__webglTexture,j=st(M);if(M.depthTexture.format===ir)Ce(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Y,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Y,0);else if(M.depthTexture.format===mr)Ce(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Y,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Ne(L){let M=i.get(L),I=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let G=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),G){let Y=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,G.removeEventListener("dispose",Y)};G.addEventListener("dispose",Y),M.__depthDisposeCallback=Y}M.__boundDepthTexture=G}if(L.depthTexture&&!M.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");let G=L.texture.mipmaps;G&&G.length>0?le(M.__webglFramebuffer[0],L):le(M.__webglFramebuffer,L)}else if(I){M.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[G]),M.__webglDepthbuffer[G]===void 0)M.__webglDepthbuffer[G]=n.createRenderbuffer(),pe(M.__webglDepthbuffer[G],L,!1);else{let Y=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,j)}}else{let G=L.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),pe(M.__webglDepthbuffer,L,!1);else{let Y=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(L,M,I){let G=i.get(L);M!==void 0&&ge(G.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),I!==void 0&&Ne(L)}function N(L){let M=L.texture,I=i.get(L),G=i.get(M);L.addEventListener("dispose",E);let Y=L.textures,j=L.isWebGLCubeRenderTarget===!0,xe=Y.length>1;if(xe||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=M.version,a.memory.textures++),j){I.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps&&M.mipmaps.length>0){I.__webglFramebuffer[Q]=[];for(let re=0;re<M.mipmaps.length;re++)I.__webglFramebuffer[Q][re]=n.createFramebuffer()}else I.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){I.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)I.__webglFramebuffer[Q]=n.createFramebuffer()}else I.__webglFramebuffer=n.createFramebuffer();if(xe)for(let Q=0,re=Y.length;Q<re;Q++){let me=i.get(Y[Q]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Ce(L)===!1){I.__webglMultisampledFramebuffer=n.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let Q=0;Q<Y.length;Q++){let re=Y[Q];I.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,I.__webglColorRenderbuffer[Q]);let me=r.convert(re.format,re.colorSpace),ne=r.convert(re.type),ce=y(re.internalFormat,me,ne,re.colorSpace,L.isXRRenderTarget===!0),Me=st(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ce,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,I.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(I.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(I.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),se(n.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps&&M.mipmaps.length>0)for(let re=0;re<M.mipmaps.length;re++)ge(I.__webglFramebuffer[Q][re],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,re);else ge(I.__webglFramebuffer[Q],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(M)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let Q=0,re=Y.length;Q<re;Q++){let me=Y[Q],ne=i.get(me),ce=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,ne.__webglTexture),se(ce,me),ge(I.__webglFramebuffer,L,me,n.COLOR_ATTACHMENT0+Q,ce,0),g(me)&&p(ce)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,G.__webglTexture),se(Q,M),M.mipmaps&&M.mipmaps.length>0)for(let re=0;re<M.mipmaps.length;re++)ge(I.__webglFramebuffer[re],L,M,n.COLOR_ATTACHMENT0,Q,re);else ge(I.__webglFramebuffer,L,M,n.COLOR_ATTACHMENT0,Q,0);g(M)&&p(Q),t.unbindTexture()}L.depthBuffer&&Ne(L)}function Ze(L){let M=L.textures;for(let I=0,G=M.length;I<G;I++){let Y=M[I];if(g(Y)){let j=v(L),xe=i.get(Y).__webglTexture;t.bindTexture(j,xe),p(j),t.unbindTexture()}}}let Fe=[],Pe=[];function we(L){if(L.samples>0){if(Ce(L)===!1){let M=L.textures,I=L.width,G=L.height,Y=n.COLOR_BUFFER_BIT,j=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(L),Q=M.length>1;if(Q)for(let me=0;me<M.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let re=L.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<M.length;me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let ne=i.get(M[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,I,G,0,0,I,G,Y,n.NEAREST),c===!0&&(Fe.length=0,Pe.length=0,Fe.push(n.COLOR_ATTACHMENT0+me),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Fe.push(j),Pe.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let me=0;me<M.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let ne=i.get(M[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let M=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function st(L){return Math.min(s.maxSamples,L.samples)}function Ce(L){let M=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function We(L){let M=a.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())}function yt(L,M){let I=L.colorSpace,G=L.format,Y=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||I!==ws&&I!==Li&&(at.getTransfer(I)===pt?(G!==qn||Y!==on)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),M}function gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=A,this.setTexture3D=V,this.setTextureCube=P,this.rebindTextures=je,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ce}function G1(n,e){function t(i,s=Li){let r,a=at.getTransfer(s);if(i===on)return n.UNSIGNED_BYTE;if(i===Ho)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ih)return n.BYTE;if(i===sh)return n.SHORT;if(i===fr)return n.UNSIGNED_SHORT;if(i===Go)return n.INT;if(i===ti)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===oh)return n.ALPHA;if(i===ch)return n.RGB;if(i===qn)return n.RGBA;if(i===ir)return n.DEPTH_COMPONENT;if(i===mr)return n.DEPTH_STENCIL;if(i===lh)return n.RED;if(i===qo)return n.RED_INTEGER;if(i===hh)return n.RG;if(i===jo)return n.RG_INTEGER;if(i===Xo)return n.RGBA_INTEGER;if(i===ra||i===aa||i===oa||i===ca)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$o||i===Yo||i===Ko||i===Jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zo||i===Qo||i===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zo||i===Qo)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tc||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===cc||i===lc||i===hc||i===dc||i===uc||i===fc||i===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ac)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mc||i===gc||i===xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mc)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===bc||i===yc||i===_c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var H1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W1=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dn({vertexShader:H1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends Ci{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Ph,p={},v=t.getContextAttributes(),y=null,b=null,_=[],S=[],E=new ot,k=null,T=new Ot;T.viewport=new mt;let w=new Ot;w.viewport=new mt;let C=[T,w],U=new ko,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=_[X];return ee===void 0&&(ee=new hr,_[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=_[X];return ee===void 0&&(ee=new hr,_[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=_[X];return ee===void 0&&(ee=new hr,_[X]=ee),ee.getHandSpace()};function F(X){let ee=S.indexOf(X.inputSource);if(ee===-1)return;let ge=_[ee];ge!==void 0&&(ge.update(X.inputSource,X.frame,l||a),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function A(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",V);for(let X=0;X<_.length;X++){let ee=S[X];ee!==null&&(S[X]=null,_[X].disconnect(ee))}D=null,O=null,g.reset();for(let X in p)delete p[X];e.setRenderTarget(y),f=null,d=null,u=null,s=null,b=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(k),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",A),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,pe=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?mr:ir,pe=v.stencil?pr:ti);let Ne={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Zt(d.textureWidth,d.textureHeight,{format:qn,type:on,depthTexture:new ss(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Zt(f.framebufferWidth,f.framebufferHeight,{format:qn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(X){for(let ee=0;ee<X.removed.length;ee++){let ge=X.removed[ee],pe=S.indexOf(ge);pe>=0&&(S[pe]=null,_[pe].disconnect(ge))}for(let ee=0;ee<X.added.length;ee++){let ge=X.added[ee],pe=S.indexOf(ge);if(pe===-1){for(let Ne=0;Ne<_.length;Ne++)if(Ne>=S.length){S.push(ge),pe=Ne;break}else if(S[Ne]===null){S[Ne]=ge,pe=Ne;break}if(pe===-1)break}let le=_[pe];le&&le.connect(ge)}}let P=new q,z=new q;function $(X,ee,ge){P.setFromMatrixPosition(ee.matrixWorld),z.setFromMatrixPosition(ge.matrixWorld);let pe=P.distanceTo(z),le=ee.projectionMatrix.elements,Ne=ge.projectionMatrix.elements,je=le[14]/(le[10]-1),N=le[14]/(le[10]+1),Ze=(le[9]+1)/le[5],Fe=(le[9]-1)/le[5],Pe=(le[8]-1)/le[0],we=(Ne[8]+1)/Ne[0],st=je*Pe,Ce=je*we,We=pe/(-Pe+we),yt=We*-Pe;if(ee.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(yt),X.translateZ(We),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),le[10]===-1)X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let gt=je+We,L=N+We,M=st-yt,I=Ce+(pe-yt),G=Ze*N/L*gt,Y=Fe*N/L*gt;X.projectionMatrix.makePerspective(M,I,G,Y,gt,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function te(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ee=X.near,ge=X.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),U.near=w.near=T.near=ee,U.far=w.far=T.far=ge,(D!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,O=U.far),U.layers.mask=X.layers.mask|6,T.layers.mask=U.layers.mask&3,w.layers.mask=U.layers.mask&5;let pe=X.parent,le=U.cameras;te(U,pe);for(let Ne=0;Ne<le.length;Ne++)te(le[Ne],pe);le.length===2?$(U,T,w):U.projectionMatrix.copy(T.projectionMatrix),se(X,U,pe)};function se(X,ee,ge){ge===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=uo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(X){return p[X]};let Ee=null;function Ae(X,ee){if(h=ee.getViewerPose(l||a),m=ee,h!==null){let ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let pe=!1;ge.length!==U.cameras.length&&(U.cameras.length=0,pe=!0);for(let N=0;N<ge.length;N++){let Ze=ge[N],Fe=null;if(f!==null)Fe=f.getViewport(Ze);else{let we=u.getViewSubImage(d,Ze);Fe=we.viewport,N===0&&(e.setRenderTargetTextures(b,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(b))}let Pe=C[N];Pe===void 0&&(Pe=new Ot,Pe.layers.enable(N),Pe.viewport=new mt,C[N]=Pe),Pe.matrix.fromArray(Ze.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ze.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),N===0&&(U.matrix.copy(Pe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),pe===!0&&U.cameras.push(Pe)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let N=u.getDepthInformation(ge[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(le&&le.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let N=0;N<ge.length;N++){let Ze=ge[N].camera;if(Ze){let Fe=p[Ze];Fe||(Fe=new ea,p[Ze]=Fe);let Pe=u.getCameraImage(Ze);Fe.sourceTexture=Pe}}}}for(let ge=0;ge<_.length;ge++){let pe=S[ge],le=_[ge];pe!==null&&le!==void 0&&le.update(pe,ee,l||a)}Ee&&Ee(X,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),m=null}let be=new kf;be.setAnimationLoop(Ae),this.setAnimationLoop=function(X){Ee=X},this.dispose=function(){}}},Cs=new ci,q1=new ht;function j1(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,ph(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Qt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Qt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,b=v.envMapRotation;y&&(g.envMap.value=y,Cs.copy(b),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),g.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(Cs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X1(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let b=y.program;i.uniformBlockBinding(v,b)}function l(v,y){let b=s[v.id];b===void 0&&(m(v),b=h(v),s[v.id]=b,v.addEventListener("dispose",g));let _=y.program;i.updateUBOMapping(v,_);let S=e.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){let y=u();v.__bindingPointIndex=y;let b=n.createBuffer(),_=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,b),b}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],b=v.uniforms,_=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,E=b.length;S<E;S++){let k=Array.isArray(b[S])?b[S]:[b[S]];for(let T=0,w=k.length;T<w;T++){let C=k[T];if(f(C,S,T,_)===!0){let U=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],O=0;for(let F=0;F<D.length;F++){let A=D[F],V=x(A);typeof A=="number"||typeof A=="boolean"?(C.__data[0]=A,n.bufferSubData(n.UNIFORM_BUFFER,U+O,C.__data)):A.isMatrix3?(C.__data[0]=A.elements[0],C.__data[1]=A.elements[1],C.__data[2]=A.elements[2],C.__data[3]=0,C.__data[4]=A.elements[3],C.__data[5]=A.elements[4],C.__data[6]=A.elements[5],C.__data[7]=0,C.__data[8]=A.elements[6],C.__data[9]=A.elements[7],C.__data[10]=A.elements[8],C.__data[11]=0):(A.toArray(C.__data,O),O+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,y,b,_){let S=v.value,E=y+"_"+b;if(_[E]===void 0)return typeof S=="number"||typeof S=="boolean"?_[E]=S:_[E]=S.clone(),!0;{let k=_[E];if(typeof S=="number"||typeof S=="boolean"){if(k!==S)return _[E]=S,!0}else if(k.equals(S)===!1)return k.copy(S),!0}return!1}function m(v){let y=v.uniforms,b=0,_=16;for(let E=0,k=y.length;E<k;E++){let T=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,C=T.length;w<C;w++){let U=T[w],D=Array.isArray(U.value)?U.value:[U.value];for(let O=0,F=D.length;O<F;O++){let A=D[O],V=x(A),P=b%_,z=P%V.boundary,$=P+z;b+=z,$!==0&&_-$<V.storage&&(b+=_-$),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=V.storage}}}let S=b%_;return S>0&&(b+=_-S),v.__size=b,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ec=class{constructor(e={}){let{canvas:t=nf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,_=!1;this._outputColorSpace=kn;let S=0,E=0,k=null,T=-1,w=null,C=new mt,U=new mt,D=null,O=new nt(0),F=0,A=t.width,V=t.height,P=1,z=null,$=null,te=new mt(0,0,A,V),se=new mt(0,0,A,V),Ee=!1,Ae=new Jr,be=!1,X=!1,ee=new ht,ge=new q,pe=new mt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function je(){return k===null?P:1}let N=i;function Ze(R,H){return t.getContext(R,H)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",oe,!1),N===null){let H="webgl2";if(N=Ze(H,R),N===null)throw Ze(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Fe,Pe,we,st,Ce,We,yt,gt,L,M,I,G,Y,j,xe,Q,re,me,ne,ce,Me,Ie,fe,Ge;function B(){Fe=new dv(N),Fe.init(),Ie=new G1(N,Fe),Pe=new sv(N,Fe,e,Ie),we=new B1(N,Fe),Pe.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),st=new pv(N),Ce=new A1,We=new V1(N,Fe,we,Ce,Pe,Ie,st),yt=new av(b),gt=new hv(b),L=new yg(N),fe=new nv(N,L),M=new uv(N,L,st,fe),I=new gv(N,M,L,st),ne=new mv(N,Pe,We),Q=new rv(Ce),G=new E1(b,yt,gt,Fe,Pe,fe,Q),Y=new j1(b,Ce),j=new C1,xe=new F1(Fe),me=new tv(b,yt,gt,we,I,f,c),re=new z1(b,I,Pe),Ge=new X1(N,st,Pe,we),ce=new iv(N,Fe,st),Me=new fv(N,Fe,st),st.programs=G.programs,b.capabilities=Pe,b.extensions=Fe,b.properties=Ce,b.renderLists=j,b.shadowMap=re,b.state=we,b.info=st}B();let he=new kh(b,N);this.xr=he,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=Fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(R){R!==void 0&&(P=R,this.setSize(A,V,!1))},this.getSize=function(R){return R.set(A,V)},this.setSize=function(R,H,K=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=R,V=H,t.width=Math.floor(R*P),t.height=Math.floor(H*P),K===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(A*P,V*P).floor()},this.setDrawingBufferSize=function(R,H,K){A=R,V=H,P=K,t.width=Math.floor(R*K),t.height=Math.floor(H*K),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(te)},this.setViewport=function(R,H,K,J){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,H,K,J),we.viewport(C.copy(te).multiplyScalar(P).round())},this.getScissor=function(R){return R.copy(se)},this.setScissor=function(R,H,K,J){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,H,K,J),we.scissor(U.copy(se).multiplyScalar(P).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(R){we.setScissorTest(Ee=R)},this.setOpaqueSort=function(R){z=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,K=!0){let J=0;if(R){let W=!1;if(k!==null){let de=k.texture.format;W=de===Xo||de===jo||de===qo}if(W){let de=k.texture.type,Se=de===on||de===ti||de===fr||de===pr||de===Ho||de===Wo,De=me.getClearColor(),ke=me.getClearAlpha(),Ve=De.r,He=De.g,ze=De.b;Se?(m[0]=Ve,m[1]=He,m[2]=ze,m[3]=ke,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=Ve,x[1]=He,x[2]=ze,x[3]=ke,N.clearBufferiv(N.COLOR,0,x))}else J|=N.COLOR_BUFFER_BIT}H&&(J|=N.DEPTH_BUFFER_BIT),K&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),me.dispose(),j.dispose(),xe.dispose(),Ce.dispose(),yt.dispose(),gt.dispose(),I.dispose(),fe.dispose(),Ge.dispose(),G.dispose(),he.dispose(),he.removeEventListener("sessionstart",Le),he.removeEventListener("sessionend",Qe),ft.stop()};function ve(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let R=st.autoReset,H=re.enabled,K=re.autoUpdate,J=re.needsUpdate,W=re.type;B(),st.autoReset=R,re.enabled=H,re.autoUpdate=K,re.needsUpdate=J,re.type=W}function oe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){let H=R.target;H.removeEventListener("dispose",ie),Te(H)}function Te(R){qe(R),Ce.remove(R)}function qe(R){let H=Ce.get(R).programs;H!==void 0&&(H.forEach(function(K){G.releaseProgram(K)}),R.isShaderMaterial&&G.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,K,J,W,de){H===null&&(H=le);let Se=W.isMesh&&W.matrixWorld.determinant()<0,De=jc(R,H,K,J,W);we.setMaterial(J,Se);let ke=K.index,Ve=1;if(J.wireframe===!0){if(ke=M.getWireframeAttribute(K),ke===void 0)return;Ve=2}let He=K.drawRange,ze=K.attributes.position,et=He.start*Ve,xt=(He.start+He.count)*Ve;de!==null&&(et=Math.max(et,de.start*Ve),xt=Math.min(xt,(de.start+de.count)*Ve)),ke!==null?(et=Math.max(et,0),xt=Math.min(xt,ke.count)):ze!=null&&(et=Math.max(et,0),xt=Math.min(xt,ze.count));let kt=xt-et;if(kt<0||kt===1/0)return;fe.setup(W,J,De,K,ke);let wt,vt=ce;if(ke!==null&&(wt=L.get(ke),vt=Me,vt.setIndex(wt)),W.isMesh)J.wireframe===!0?(we.setLineWidth(J.wireframeLinewidth*je()),vt.setMode(N.LINES)):vt.setMode(N.TRIANGLES);else if(W.isLine){let Be=J.linewidth;Be===void 0&&(Be=1),we.setLineWidth(Be*je()),W.isLineSegments?vt.setMode(N.LINES):W.isLineLoop?vt.setMode(N.LINE_LOOP):vt.setMode(N.LINE_STRIP)}else W.isPoints?vt.setMode(N.POINTS):W.isSprite&&vt.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))vt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Be=W._multiDrawStarts,At=W._multiDrawCounts,ct=W._multiDrawCount,En=ke?L.get(ke).bytesPerElement:1,Us=Ce.get(J).currentProgram.getUniforms();for(let An=0;An<ct;An++)Us.setValue(N,"_gl_DrawID",An),vt.render(Be[An]/En,At[An])}else if(W.isInstancedMesh)vt.renderInstances(et,kt,W.count);else if(K.isInstancedBufferGeometry){let Be=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,At=Math.min(K.instanceCount,Be);vt.renderInstances(et,kt,At)}else vt.render(et,kt)};function ut(R,H,K){R.transparent===!0&&R.side===Bt&&R.forceSinglePass===!1?(R.side=Qt,R.needsUpdate=!0,Xn(R,H,K),R.side=Hn,R.needsUpdate=!0,Xn(R,H,K),R.side=Bt):Xn(R,H,K)}this.compile=function(R,H,K=null){K===null&&(K=R),p=xe.get(K),p.init(H),y.push(p),K.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==K&&R.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let J=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let de=W.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){let De=de[Se];ut(De,K,W),J.add(De)}else ut(de,K,W),J.add(de)}),p=y.pop(),J},this.compileAsync=function(R,H,K=null){let J=this.compile(R,H,K);return new Promise(W=>{function de(){if(J.forEach(function(Se){Ce.get(Se).currentProgram.isReady()&&J.delete(Se)}),J.size===0){W(R);return}setTimeout(de,10)}Fe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let rt=null;function ye(R){rt&&rt(R)}function Le(){ft.stop()}function Qe(){ft.start()}let ft=new kf;ft.setAnimationLoop(ye),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(R){rt=R,he.setAnimationLoop(R),R===null?ft.stop():ft.start()},he.addEventListener("sessionstart",Le),he.addEventListener("sessionend",Qe),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(H),H=he.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,H,k),p=xe.get(R,y.length),p.init(H),y.push(p),ee.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ae.setFromProjectionMatrix(ee,Qn,H.reversedDepth),X=this.localClippingEnabled,be=Q.init(this.clippingPlanes,X),g=j.get(R,v.length),g.init(),v.push(g),he.enabled===!0&&he.isPresenting===!0){let de=b.xr.getDepthSensingMesh();de!==null&&$t(de,H,-1/0,b.sortObjects)}$t(R,H,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(z,$),Ne=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ne&&me.addToRenderList(g,R),this.info.render.frame++,be===!0&&Q.beginShadows();let K=p.state.shadowsArray;re.render(K,R,H),be===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,W=g.transmissive;if(p.setupLights(),H.isArrayCamera){let de=H.cameras;if(W.length>0)for(let Se=0,De=de.length;Se<De;Se++){let ke=de[Se];tn(J,W,R,ke)}Ne&&me.render(R);for(let Se=0,De=de.length;Se<De;Se++){let ke=de[Se];dn(g,R,ke,ke.viewport)}}else W.length>0&&tn(J,W,R,H),Ne&&me.render(R),dn(g,R,H);k!==null&&E===0&&(We.updateMultisampleRenderTarget(k),We.updateRenderTargetMipmap(k)),R.isScene===!0&&R.onAfterRender(b,R,H),fe.resetDefaultState(),T=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],be===!0&&Q.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function $t(R,H,K,J){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ae.intersectsSprite(R)){J&&pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ee);let Se=I.update(R),De=R.material;De.visible&&g.push(R,Se,De,K,pe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ae.intersectsObject(R))){let Se=I.update(R),De=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pe.copy(R.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),pe.copy(Se.boundingSphere.center)),pe.applyMatrix4(R.matrixWorld).applyMatrix4(ee)),Array.isArray(De)){let ke=Se.groups;for(let Ve=0,He=ke.length;Ve<He;Ve++){let ze=ke[Ve],et=De[ze.materialIndex];et&&et.visible&&g.push(R,Se,et,K,pe.z,ze)}}else De.visible&&g.push(R,Se,De,K,pe.z,null)}}let de=R.children;for(let Se=0,De=de.length;Se<De;Se++)$t(de[Se],H,K,J)}function dn(R,H,K,J){let W=R.opaque,de=R.transmissive,Se=R.transparent;p.setupLightsView(K),be===!0&&Q.setGlobalState(b.clippingPlanes,K),J&&we.viewport(C.copy(J)),W.length>0&&qt(W,H,K),de.length>0&&qt(de,H,K),Se.length>0&&qt(Se,H,K),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function tn(R,H,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Zt(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Wn:on,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let de=p.state.transmissionRenderTarget[J.id],Se=J.viewport||C;de.setSize(Se.z*b.transmissionResolutionScale,Se.w*b.transmissionResolutionScale);let De=b.getRenderTarget(),ke=b.getActiveCubeFace(),Ve=b.getActiveMipmapLevel();b.setRenderTarget(de),b.getClearColor(O),F=b.getClearAlpha(),F<1&&b.setClearColor(16777215,.5),b.clear(),Ne&&me.render(K);let He=b.toneMapping;b.toneMapping=Di;let ze=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),be===!0&&Q.setGlobalState(b.clippingPlanes,J),qt(R,K,J),We.updateMultisampleRenderTarget(de),We.updateRenderTargetMipmap(de),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let xt=0,kt=H.length;xt<kt;xt++){let wt=H[xt],vt=wt.object,Be=wt.geometry,At=wt.material,ct=wt.group;if(At.side===Bt&&vt.layers.test(J.layers)){let En=At.side;At.side=Qt,At.needsUpdate=!0,Wi(vt,K,J,Be,At,ct),At.side=En,At.needsUpdate=!0,et=!0}}et===!0&&(We.updateMultisampleRenderTarget(de),We.updateRenderTargetMipmap(de))}b.setRenderTarget(De,ke,Ve),b.setClearColor(O,F),ze!==void 0&&(J.viewport=ze),b.toneMapping=He}function qt(R,H,K){let J=H.isScene===!0?H.overrideMaterial:null;for(let W=0,de=R.length;W<de;W++){let Se=R[W],De=Se.object,ke=Se.geometry,Ve=Se.group,He=Se.material;He.allowOverride===!0&&J!==null&&(He=J),De.layers.test(K.layers)&&Wi(De,H,K,ke,He,Ve)}}function Wi(R,H,K,J,W,de){R.onBeforeRender(b,H,K,J,W,de),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(b,H,K,J,R,de),W.transparent===!0&&W.side===Bt&&W.forceSinglePass===!1?(W.side=Qt,W.needsUpdate=!0,b.renderBufferDirect(K,H,J,W,R,de),W.side=Hn,W.needsUpdate=!0,b.renderBufferDirect(K,H,J,W,R,de),W.side=Bt):b.renderBufferDirect(K,H,J,W,R,de),R.onAfterRender(b,H,K,J,W,de)}function Xn(R,H,K){H.isScene!==!0&&(H=le);let J=Ce.get(R),W=p.state.lights,de=p.state.shadowsArray,Se=W.state.version,De=G.getParameters(R,W.state,de,H,K),ke=G.getProgramCacheKey(De),Ve=J.programs;J.environment=R.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(R.isMeshStandardMaterial?gt:yt).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Ve===void 0&&(R.addEventListener("dispose",ie),Ve=new Map,J.programs=Ve);let He=Ve.get(ke);if(He!==void 0){if(J.currentProgram===He&&J.lightsStateVersion===Se)return Fs(R,De),He}else De.uniforms=G.getUniforms(R),R.onBeforeCompile(De,b),He=G.acquireProgram(De,ke),Ve.set(ke,He),J.uniforms=De.uniforms;let ze=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=Q.uniform),Fs(R,De),J.needsLights=$c(R),J.lightsStateVersion=Se,J.needsLights&&(ze.ambientLightColor.value=W.state.ambient,ze.lightProbe.value=W.state.probe,ze.directionalLights.value=W.state.directional,ze.directionalLightShadows.value=W.state.directionalShadow,ze.spotLights.value=W.state.spot,ze.spotLightShadows.value=W.state.spotShadow,ze.rectAreaLights.value=W.state.rectArea,ze.ltc_1.value=W.state.rectAreaLTC1,ze.ltc_2.value=W.state.rectAreaLTC2,ze.pointLights.value=W.state.point,ze.pointLightShadows.value=W.state.pointShadow,ze.hemisphereLights.value=W.state.hemi,ze.directionalShadowMap.value=W.state.directionalShadowMap,ze.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ze.spotShadowMap.value=W.state.spotShadowMap,ze.spotLightMatrix.value=W.state.spotLightMatrix,ze.spotLightMap.value=W.state.spotLightMap,ze.pointShadowMap.value=W.state.pointShadowMap,ze.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=He,J.uniformsList=null,He}function Cr(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=br.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Fs(R,H){let K=Ce.get(R);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function jc(R,H,K,J,W){H.isScene!==!0&&(H=le),We.resetTextureUnits();let de=H.fog,Se=J.isMeshStandardMaterial?H.environment:null,De=k===null?b.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ws,ke=(J.isMeshStandardMaterial?gt:yt).get(J.envMap||Se),Ve=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,He=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ze=!!K.morphAttributes.position,et=!!K.morphAttributes.normal,xt=!!K.morphAttributes.color,kt=Di;J.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(kt=b.toneMapping);let wt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,vt=wt!==void 0?wt.length:0,Be=Ce.get(J),At=p.state.lights;if(be===!0&&(X===!0||R!==w)){let un=R===w&&J.id===T;Q.setState(J,R,un)}let ct=!1;J.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==At.state.version||Be.outputColorSpace!==De||W.isBatchedMesh&&Be.batching===!1||!W.isBatchedMesh&&Be.batching===!0||W.isBatchedMesh&&Be.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Be.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Be.instancing===!1||!W.isInstancedMesh&&Be.instancing===!0||W.isSkinnedMesh&&Be.skinning===!1||!W.isSkinnedMesh&&Be.skinning===!0||W.isInstancedMesh&&Be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Be.instancingMorph===!1&&W.morphTexture!==null||Be.envMap!==ke||J.fog===!0&&Be.fog!==de||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Q.numPlanes||Be.numIntersection!==Q.numIntersection)||Be.vertexAlphas!==Ve||Be.vertexTangents!==He||Be.morphTargets!==ze||Be.morphNormals!==et||Be.morphColors!==xt||Be.toneMapping!==kt||Be.morphTargetsCount!==vt)&&(ct=!0):(ct=!0,Be.__version=J.version);let En=Be.currentProgram;ct===!0&&(En=Xn(J,H,W));let Us=!1,An=!1,Pr=!1,Rt=En.getUniforms(),Fn=Be.uniforms;if(we.useProgram(En.program)&&(Us=!0,An=!0,Pr=!0),J.id!==T&&(T=J.id,An=!0),Us||w!==R){we.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Rt.setValue(N,"projectionMatrix",R.projectionMatrix),Rt.setValue(N,"viewMatrix",R.matrixWorldInverse);let xn=Rt.map.cameraPosition;xn!==void 0&&xn.setValue(N,ge.setFromMatrixPosition(R.matrixWorld)),Pe.logarithmicDepthBuffer&&Rt.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Rt.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,An=!0,Pr=!0)}if(W.isSkinnedMesh){Rt.setOptional(N,W,"bindMatrix"),Rt.setOptional(N,W,"bindMatrixInverse");let un=W.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Rt.setValue(N,"boneTexture",un.boneTexture,We))}W.isBatchedMesh&&(Rt.setOptional(N,W,"batchingTexture"),Rt.setValue(N,"batchingTexture",W._matricesTexture,We),Rt.setOptional(N,W,"batchingIdTexture"),Rt.setValue(N,"batchingIdTexture",W._indirectTexture,We),Rt.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&Rt.setValue(N,"batchingColorTexture",W._colorsTexture,We));let Un=K.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&ne.update(W,K,En),(An||Be.receiveShadow!==W.receiveShadow)&&(Be.receiveShadow=W.receiveShadow,Rt.setValue(N,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Fn.envMap.value=ke,Fn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(Fn.envMapIntensity.value=H.environmentIntensity),An&&(Rt.setValue(N,"toneMappingExposure",b.toneMappingExposure),Be.needsLights&&Xc(Fn,Pr),de&&J.fog===!0&&Y.refreshFogUniforms(Fn,de),Y.refreshMaterialUniforms(Fn,J,P,V,p.state.transmissionRenderTarget[R.id]),br.upload(N,Cr(Be),Fn,We)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(br.upload(N,Cr(Be),Fn,We),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Rt.setValue(N,"center",W.center),Rt.setValue(N,"modelViewMatrix",W.modelViewMatrix),Rt.setValue(N,"normalMatrix",W.normalMatrix),Rt.setValue(N,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let un=J.uniformsGroups;for(let xn=0,Jc=un.length;xn<Jc;xn++){let us=un[xn];Ge.update(us,En),Ge.bind(us,En)}}return En}function Xc(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function $c(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(R,H,K){let J=Ce.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ce.get(R.texture).__webglTexture=H,Ce.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let K=Ce.get(R);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};let Yc=N.createFramebuffer();this.setRenderTarget=function(R,H=0,K=0){k=R,S=H,E=K;let J=!0,W=null,de=!1,Se=!1;if(R){let ke=Ce.get(R);if(ke.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(ke.__webglFramebuffer===void 0)We.setupRenderTarget(R);else if(ke.__hasExternalTextures)We.rebindTextures(R,Ce.get(R.texture).__webglTexture,Ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ze=R.depthTexture;if(ke.__boundDepthTexture!==ze){if(ze!==null&&Ce.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(R)}}let Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Se=!0);let He=Ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(He[H])?W=He[H][K]:W=He[H],de=!0):R.samples>0&&We.useMultisampledRTT(R)===!1?W=Ce.get(R).__webglMultisampledFramebuffer:Array.isArray(He)?W=He[K]:W=He,C.copy(R.viewport),U.copy(R.scissor),D=R.scissorTest}else C.copy(te).multiplyScalar(P).floor(),U.copy(se).multiplyScalar(P).floor(),D=Ee;if(K!==0&&(W=Yc),we.bindFramebuffer(N.FRAMEBUFFER,W)&&J&&we.drawBuffers(R,W),we.viewport(C),we.scissor(U),we.setScissorTest(D),de){let ke=Ce.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,ke.__webglTexture,K)}else if(Se){let ke=H;for(let Ve=0;Ve<R.textures.length;Ve++){let He=Ce.get(R.textures[Ve]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ve,He.__webglTexture,K,ke)}}else if(R!==null&&K!==0){let ke=Ce.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ke.__webglTexture,K)}T=-1},this.readRenderTargetPixels=function(R,H,K,J,W,de,Se,De=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(ke=ke[Se]),ke){we.bindFramebuffer(N.FRAMEBUFFER,ke);try{let Ve=R.textures[De],He=Ve.format,ze=Ve.type;if(!Pe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-J&&K>=0&&K<=R.height-W&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+De),N.readPixels(H,K,J,W,Ie.convert(He),Ie.convert(ze),de))}finally{let Ve=k!==null?Ce.get(k).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(R,H,K,J,W,de,Se,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(ke=ke[Se]),ke)if(H>=0&&H<=R.width-J&&K>=0&&K<=R.height-W){we.bindFramebuffer(N.FRAMEBUFFER,ke);let Ve=R.textures[De],He=Ve.format,ze=Ve.type;if(!Pe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,et),N.bufferData(N.PIXEL_PACK_BUFFER,de.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+De),N.readPixels(H,K,J,W,Ie.convert(He),Ie.convert(ze),0);let xt=k!==null?Ce.get(k).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,xt);let kt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sf(N,kt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,de),N.deleteBuffer(et),N.deleteSync(kt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,K=0){let J=Math.pow(2,-K),W=Math.floor(R.image.width*J),de=Math.floor(R.image.height*J),Se=H!==null?H.x:0,De=H!==null?H.y:0;We.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,Se,De,W,de),we.unbindTexture()};let Kc=N.createFramebuffer(),tm=N.createFramebuffer();this.copyTextureToTexture=function(R,H,K=null,J=null,W=0,de=null){de===null&&(W!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=W,W=0):de=0);let Se,De,ke,Ve,He,ze,et,xt,kt,wt=R.isCompressedTexture?R.mipmaps[de]:R.image;if(K!==null)Se=K.max.x-K.min.x,De=K.max.y-K.min.y,ke=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,He=K.min.y,ze=K.isBox3?K.min.z:0;else{let Un=Math.pow(2,-W);Se=Math.floor(wt.width*Un),De=Math.floor(wt.height*Un),R.isDataArrayTexture?ke=wt.depth:R.isData3DTexture?ke=Math.floor(wt.depth*Un):ke=1,Ve=0,He=0,ze=0}J!==null?(et=J.x,xt=J.y,kt=J.z):(et=0,xt=0,kt=0);let vt=Ie.convert(H.format),Be=Ie.convert(H.type),At;H.isData3DTexture?(We.setTexture3D(H,0),At=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(We.setTexture2DArray(H,0),At=N.TEXTURE_2D_ARRAY):(We.setTexture2D(H,0),At=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);let ct=N.getParameter(N.UNPACK_ROW_LENGTH),En=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Us=N.getParameter(N.UNPACK_SKIP_PIXELS),An=N.getParameter(N.UNPACK_SKIP_ROWS),Pr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,wt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),N.pixelStorei(N.UNPACK_SKIP_ROWS,He),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ze);let Rt=R.isDataArrayTexture||R.isData3DTexture,Fn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let Un=Ce.get(R),un=Ce.get(H),xn=Ce.get(Un.__renderTarget),Jc=Ce.get(un.__renderTarget);we.bindFramebuffer(N.READ_FRAMEBUFFER,xn.__webglFramebuffer),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,Jc.__webglFramebuffer);for(let us=0;us<ke;us++)Rt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(R).__webglTexture,W,ze+us),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(H).__webglTexture,de,kt+us)),N.blitFramebuffer(Ve,He,Se,De,et,xt,Se,De,N.DEPTH_BUFFER_BIT,N.NEAREST);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||Ce.has(R)){let Un=Ce.get(R),un=Ce.get(H);we.bindFramebuffer(N.READ_FRAMEBUFFER,Kc),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,tm);for(let xn=0;xn<ke;xn++)Rt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Un.__webglTexture,W,ze+xn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Un.__webglTexture,W),Fn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,un.__webglTexture,de,kt+xn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,un.__webglTexture,de),W!==0?N.blitFramebuffer(Ve,He,Se,De,et,xt,Se,De,N.COLOR_BUFFER_BIT,N.NEAREST):Fn?N.copyTexSubImage3D(At,de,et,xt,kt+xn,Ve,He,Se,De):N.copyTexSubImage2D(At,de,et,xt,Ve,He,Se,De);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Fn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(At,de,et,xt,kt,Se,De,ke,vt,Be,wt.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(At,de,et,xt,kt,Se,De,ke,vt,wt.data):N.texSubImage3D(At,de,et,xt,kt,Se,De,ke,vt,Be,wt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,de,et,xt,Se,De,vt,Be,wt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,de,et,xt,wt.width,wt.height,vt,wt.data):N.texSubImage2D(N.TEXTURE_2D,de,et,xt,Se,De,vt,Be,wt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ct),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,En),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Us),N.pixelStorei(N.UNPACK_SKIP_ROWS,An),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Pr),de===0&&H.generateMipmaps&&N.generateMipmap(At),we.unbindTexture()},this.initRenderTarget=function(R){Ce.get(R).__webglFramebuffer===void 0&&We.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?We.setTextureCube(R,0):R.isData3DTexture?We.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?We.setTexture2DArray(R,0):We.setTexture2D(R,0),we.unbindTexture()},this.resetState=function(){S=0,E=0,k=null,we.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var ls=n=>new URL("./rush/"+n,import.meta.url).href,Xe=(n,e,t)=>Math.min(t,Math.max(n,e)),_t=(n,e,t)=>n+(e-n)*t,$e=(n,e,t)=>(t=Xe((t-n)/(e-n),0,1),t*t*(3-2*t));function mn(n=1067){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}var ue=(n=0,e=0,t=0)=>new q(n,e,t),ae=n=>({value:n}),$1=[{sun:[-.29,.245],warm:[3.15,2.08,1.28],fill:[.5,.65,.9],haze:[.64,.77,.94],density:.00156,uv:[.59937,.48145],exp:.95,wet:.28,night:0},{sun:[.59,.374],warm:[3.9,2.88,1.89],fill:[.57,.61,.77],haze:[.92,.58,.35],density:.00175,uv:[.59985,.46631],exp:.87,wet:.07,night:0},{sun:[-.76,.44],warm:[.28,.39,.66],fill:[.2,.26,.56],haze:[.066,.118,.24],density:.00183,uv:[.504,.44],exp:1.04,wet:.94,night:1},{sun:[.33,.195],warm:[3.16,1.13,.46],fill:[.59,.43,.65],haze:[.51,.227,.157],density:.00194,uv:[.631,.466],exp:.88,wet:.49,night:.24}];function Uf(){return{carsOnRoad:ae(Array.from({length:6},()=>new mt)),rearView:ae(null),rearReady:ae(0),reduced:ae(0),landMap:ae(null),landMatrix:ae(new ht),landStep:ae(0),showcase:ae(0),station:ae(0),across:ae(0),dashMap:ae(null),startLight:ae(0),skyTex:ae(null),shadeMap:ae(null),shadeMatrix:ae(new ht),invMap:ae(0),shadowAmount:ae(1),sun:ae(ue()),sunlight:ae(ue()),skylight:ae(ue()),haze:ae(ue()),density:ae(0),skyTurn:ae(0),skyTilt:ae(0),sunCenter:ae(0),region:ae(0),wet:ae(0),night:ae(0),lightClock:ae(0),localEnv:ae(null),isProbe:ae(0),haveEnv:ae(0),quality:ae(1),focusP:ae(ue()),focusF:ae(ue()),focusR:ae(ue()),focusH:ae(0),braking:ae(0),speed:ae(0)}}function Nf(n,e,t){let i=e.world,s=$1[i],r=s.sun[0]+[0,.62,-.48][e.level],a=s.sun[1]+[0,.08,-.027][e.level];return n.skyTex.value=t,n.sun.value.set(Math.sin(r)*Math.cos(a),Math.sin(a),-Math.cos(r)*Math.cos(a)),n.sunlight.value.fromArray(s.warm),n.skylight.value.fromArray(s.fill),n.haze.value.fromArray(s.haze),n.density.value=s.density,n.skyTurn.value=s.uv[0]-r/(2*Math.PI),n.skyTilt.value=i===2?-.004:s.uv[1]-.5+a/Math.PI,n.sunCenter.value=s.uv[0],n.region.value=i,n.night.value=s.night,n.wet.value=s.wet,s}function lt(n,e,t,i={},s={}){return new Dn({uniforms:{...n,...i},vertexShader:e,fragmentShader:t,side:Bt,...s})}function dt(n,e,t,i=!0,s=!0,r=0){let a=new Ut(e,t);return i&&a.layers.enable(1),s&&a.layers.enable(2),r&&a.layers.enable(r),n.add(a),a}var Lt=`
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
`,Y1=`varying vec3 dir;
 void main(){
  dir=position;
  vec4 c=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=c.xyww;
 }`,K1=Lt+`varying vec3 dir;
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
 }`;function zf(n,e){let t=lt(e,Y1,K1,{},{side:Qt,depthWrite:!1,depthTest:!0}),i=dt(n,new is(2,2,2),t,!1,!0);return i.frustumCulled=!1,i.renderOrder=8,i}function Of(n,e,t=!0){return new Promise((i,s)=>{let r=new na().load(ls(n),()=>{r.flipY=!1,t&&(r.wrapS=r.wrapT=nr),n.startsWith("sky")&&(r.wrapT=ai),r.anisotropy=n.startsWith("sky")?1:Math.min(8,e.capabilities.getMaxAnisotropy()),r.needsUpdate=!0,i(r)},void 0,()=>s(Error("Missing texture "+n)))})}function Bf(n,e=new Set){let t=new Set;n.traverse(i=>{for(let s of[i.geometry,...[i.material].flat()])s&&!e.has(s)&&!t.has(s)&&(s.dispose(),t.add(s))}),n.removeFromParent()}var{sin:fi,cos:da,abs:Vf,min:J1,max:Ww}=Math,Gf=new ht,Z1=ue(),Hf=ue(),Q1=ue(),Ue=ue(0,1,0),Rc=n=>n.total+111;function Dh(n,e){let t=n.world,i=e+95*n.level,s=fi(i*.013),r=fi(i*.024);if(t===2){let a=n.index===7?17*$e(857,1040,e)*(1-$e(1124,1310,e)):0;return 1.53*s+.63*r+2.23*fi(e*.006)+a}return t===1?4.65*s+1.4*r+6*da(e*.007)+fi(e*.019):t===3?5.42*s+1.61*r+6.6*fi(e*.009):4.8*fi(i*.011)+1.4*fi(i*.021-1)+2.42*da(i*.006)}function Wf(n,e){return-4.8*(Oe(n.curve,e-6)*.25+Oe(n.curve,e)*.5+Oe(n.curve,e+6)*.25)}function Fi(n,e){for(let{pos:t}of n.jumps){if(e<t-31)return 0;if(e<=t){let i=(e-t+31)/31;return 3.2*i*i*(1.28-.28*i)}}return 0}function Ui(n,e,t,i=!0){return Dh(n,e)+Wf(n,e)*t+(i?Fi(n,e):0)}function Sn(n,e,t=0,i=0,s=ue(),r=!0){let a=Oe(n.heading,e);return s.set(Oe(n.wx,e)+da(a)*t,Ui(n,e,t,r)+i,-Oe(n.wz,e)+fi(a)*t-J1(e,0))}function Nt(n,e,t=0,i=!0){let s=Oe(n.heading,e),r=da(s),a=fi(s),o=Wf(n,e),c=1-t*Oe(n.curve,e),l=(Ui(n,e+.55,t,!1)-Ui(n,e-.55,t,!1))/1.1;i&&Fi(n,e)>0&&(l+=(Fi(n,e)-Fi(n,e-.68))/.68);let h=ue(a,l/c,-r).normalize(),u=ue(r,o,a).normalize(),d=ue().crossVectors(u,h).normalize();return u.crossVectors(h,d),{p:Sn(n,e,t,0,ue(),i),f:h,u:d,right:u,h:s,grade:l}}function qf(n,e,t,i,s=0,r=0){let{p:a,f:o,u:c,right:l,grade:h}=Nt(n,t,i,s<=0);return e.container.position.copy(a),Gf.makeBasis(Hf.copy(l).negate(),c,o),e.container.quaternion.setFromRotationMatrix(Gf),e.root.position.copy(Q1.set(0,s,0).applyQuaternion(e.container.quaternion.clone().invert())),e.root.rotation.order="YXZ",e.root.rotation.x=-r,e.footprint.visible=!s&&!e.uniforms.ghost.value,{p:a.addScaledVector(Ue,s),f:o,u:c,right:l,grade:h}}var Z=(n,e,t,i,s,r,a)=>{let o=n.clone().addScaledVector(e,t);return i&&o.addScaledVector(i,s),r&&o.addScaledVector(r,a),o},Ht=class{constructor(){this.pos=[],this.nor=[],this.tex=[],this.tags=[],this.idx=[]}get n(){return this.pos.length/3}vertex(e,t,i,s,r=0,a=1,o=0,c=0){this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.tex.push(i,s),this.tags.push(r,a,o,c)}quad(e,t,i,s,r=0,a=null,o=1,c=0,l=0,h=1,u=1){let d=this.n;a=a||ue().crossVectors(Z1.subVectors(t,e),Hf.subVectors(s,e)).normalize(),this.vertex(e,a,0,0,r,o,c,l),this.vertex(t,a,h,0,r,o,c,l),this.vertex(i,a,h,u,r,o,c,l),this.vertex(s,a,0,u,r,o,c,l),this.idx.push(d,d+1,d+3,d+3,d+1,d+2)}tube(e,t,i,s=0,r=6,a=i,o=1,c=!0,l=0){let h=t.clone().sub(e).normalize(),u=ue().crossVectors(h,Vf(h.y)<.98?Ue:ue(0,0,-1)).normalize(),d=ue().crossVectors(h,u),f=this.n;for(let m=0;m<r;m++){let x=m*2*Math.PI/r,g=ue().copy(u).multiplyScalar(da(x)).addScaledVector(d,fi(x));this.vertex(Z(e,g,i),g,m/r,0,s,o*.84,l),this.vertex(Z(t,g,a),g,m/r,1,s,o,l);let p=f+2*m,v=f+(m+1)%r*2;this.idx.push(p,v,p+1,v,v+1,p+1),c&&m>=2&&this.idx.push(f+1,p+1,p-1,f,p-2,p)}}box(e,t,i,s,r,a,o,c=0,l=1,h=0){let u=r*.5,d=a*.5,f=o*.5,m=Z(e,t,-u,i,-d,s,-f),x=Z(e,t,u,i,-d,s,-f),g=Z(e,t,u,i,d,s,-f),p=Z(e,t,-u,i,d,s,-f),v=Z(e,t,-u,i,-d,s,f),y=Z(e,t,u,i,-d,s,f),b=Z(e,t,u,i,d,s,f),_=Z(e,t,-u,i,d,s,f);this.quad(m,x,g,p,c,s.clone().negate(),l,h),this.quad(y,v,_,b,c,s,l,h),this.quad(v,m,p,_,c,t.clone().negate(),l,h),this.quad(x,y,b,g,c,t,l,h),this.quad(p,g,b,_,c,i,l,h),this.quad(v,y,x,m,c,i.clone().negate(),l*.75,h)}beam(e,t,i,s,r=0,a=1,o=0){let c=t.clone().sub(e),l=c.length();c.normalize();let h=ue().crossVectors(c,Vf(c.y)>.995?ue(0,0,1):Ue).normalize(),u=ue().crossVectors(h,c);this.box(e.clone().lerp(t,.5),h,u,c,i,s,l,r,a,o)}geometry(){let e=new Tt;for(let[t,i,s]of[["position",this.pos,3],["normal",this.nor,3],["uv",this.tex,2],["tag",this.tags,4]])e.setAttribute(t,new St(i,s));return e.setIndex(this.idx),e.computeBoundingSphere(),e}};var{cos:jf,sin:Xf,PI:eb,min:Zw,max:Qw,exp:eM,abs:tM,floor:nM}=Math,$f=`
 uniform vec3 focusP,peak;
 vec3 landmark(vec3 pos){return peak+pos+focusP*vec3(.964,.25,.964);}
`,tb=$f+`
 varying vec3 p,n,local;
 varying vec2 detail;
 void main(){
  local=position;
  detail=uv;
  p=landmark(position);
  n=normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,nb=Lt+`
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
`,ib=$f+`
 varying vec2 tc;
 void main(){
  tc=uv;
  vec3 center=landmark(vec3(0.));
  vec3 across=normalize(cross(vec3(0.,1.,0.),cameraPosition-center));
  vec3 p=center+across*(uv.x-.5)*760.+vec3(0.,uv.y*486.-69.,0.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,sb=Lt+`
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
 }`;function Yf(n,e,t,i){let s=[-.224,.124,-.313][n.level],r=965,a=255,o=ue(Xf(s)*r,a,-jf(s)*r),c={peak:ae(o),basalt:ae(i.cliff)},l=[],h=[],u=[],d=259,f=42;for(let p=0;p<=f;p++)for(let v=0;v<=d;v++){let y=v/d,b=p/f,_=y*2*eb,S=jf(_),E=Xf(_),k=en(S*5.4,E*5.4),T=en(S*24+b*1.29,E*24-b*1.64),w=en(S*31+b*19,E*23-b*13),C=49+b*425+(T-.54)*33*b+b*76*(k-.49),U=-a*b**.829-126*b**3+(w-.5)*(6+b*15)+(T-.5)*(10+b*35)+(k-.5)*(6+b*29);if(l.push(E*C,U,S*C),h.push(y,b),v&&p){let D=p*(d+1)+v;u.push(D-d-2,D-d-1,D,D-d-2,D,D-1)}}let m=new Tt;m.setAttribute("position",new St(l,3)),m.setAttribute("uv",new St(h,2)),m.setIndex(u),m.computeVertexNormals();let x=dt(t,m,lt(e,tb,nb,c),!1,!0);x.frustumCulled=!1,x.renderOrder=2;let g=dt(t,new pn(1,1),lt(e,ib,sb,c,{transparent:!0,depthWrite:!1,forceSinglePass:!0}),!1,!0);g.renderOrder=-2,g.frustumCulled=!1}var{cos:gn,sin:hn,PI:Jf,min:rb,max:cM,abs:lM,exp:hM}=Math,Lh=2*Jf;function Kf(){let n=[],e=[],t=[];return{tube(i,s,r){let a=t.length;for(let o=0;o<=s;o++)for(let c=0;c<i;c++){let[l,h]=r(o/s,Lh*c/i,c,o);if(n.push(l.x,l.y,l.z),t.push(h),o){let u=a+(o-1)*i+c,d=a+(o-1)*i+(c+1)%i;e.push(u,u+i,d,d,u+i,d+i)}}},bake(){let i=new Tt;return i.setAttribute("position",new St(n,3)),i.setAttribute("occ",new St(t,1)),i.setIndex(e),i.computeVertexNormals(),i.computeBoundingSphere(),i}}}function ab(n,e,t,i){let{p:s,f:r,right:a}=Nt(n,e),o=26+t()*11,c=32+t()*9,l=(t()-.5)*8,h=8+t()*3;i.tube(31,83,(u,d)=>{let f=Jf*u,m=hn(f),g=-gn(f)*c-3*gn(f*3)*m,p=o*m**.78+l*gn(f),v=1-$e(.03,.29,u)+$e(.71,.97,u),y=p-61*v,b=en(g*.23+82,p*.21+gn(d))*.53+en(hn(d)*2+g*.294,y*.47)*.47,_=.88+.48*b+.64*v+.12*hn(g*.32),S=gn(d)*_*h,E=g-gn(f)*S,k=hn(d)*_*h+2*hn(f*5.2),T=Z(s,a,E,Ue,y+m*S,r,k);T.y+=.74*hn(T.y*1.52)+.77*hn(E*.59+d);let w=.56+.364*$e(-.82,.35,gn(d))+.13*b;return[T,w]})}function ob(n,e,t,i,s,r,a=!1){if(e>n.total+107)return;let o=t*((a?22:47)+i()*(a?17:74)),c=Sn(n,e,o),l=r.dist(c.x,c.z);if(l<20||l>151)return;let h=r.Y(c.x,c.z);if(h>54||!a&&h>35)return;let u=(.69+i()*.65)*(a?13:72),d=rb((l-16)*.59,(.57+i()*.75)*(a?4.7:16)),f=i()*7.14,m=a?9:23;s.tube(a?9:17,m,(x,g)=>{let p=$e(.942,1,x),v=en(x*19+.27*hn(g*2.7),f+gn(g)*.35),y=d*(.63+.59*(1-x)**1.89+.19*v+.064*hn(4*g+f)+.081*en(gn(g)*4.4+f,x*5))*(1-p);return[ue(c.x+gn(g)*y+.14*x*d,h-14+(u+14)*x+hn(g*3.1)*d*.08*(1-p),c.z+hn(g)*y*.83),.6+.31*x+.129*v]})}function Zf(n,e,t,i,s){let r=mn(3619+n.index),a=l=>{let h=l.bake();if(!h.index.count)return;dt(e,h,s,!0,!0).layers.enable(4)},o=[[206,n.jumps[1].end+25],[95,n.jumps[0].end+48,n.total-66],[n.jumps[0].end+64,n.jumps[1].end+46]][n.level],c=Kf();for(let l of o)ab(n,l,r,c);a(c);for(let l=74;l<n.total;l+=402){let h=Kf();for(let u=0;u<27;u++)ob(n,l+r()*392,r()>.5?1:-1,r,h,i,u%3!==0);a(h)}}var cb=`
 varying vec3 p,n; varying vec4 info; attribute vec4 tag;
 void main(){
  n=mat3(modelMatrix)*normal;
  p=(modelMatrix*vec4(position,1.)).xyz;
  info=tag;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,lb=Lt+`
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
 }`,Cc=ue(0,0,1);function hb(){let n=new Ht,e=ue();n.tube(ue(0,0,-1.7),e,1.42,0,12,1.48),n.tube(e,ue(0,0,2.38),1.48,0,12,.54);for(let t=0;t<3;t++){let i=Lh*t/3,s=ue(hn(i),gn(i),0),r=ue(gn(i),-hn(i),0);n.tube(Z(e,s,.63),Z(e,s,3),.767,0,7,.623);let a;for(let[o,c,l,h]of[[2.3,.73,.81,0],[4.4,1.25,.56,-.11],[8.1,1.93,.36,-.75],[18,1.36,.18,-.34],[29,.76,.127,.48],[31.6,.64,.084,.73],[34.6,.51,.041,.86],[37.4,.28,.018,1.23],[38.1,.035,.01,1.36]]){let u=Z(e,s,o,r,h,Cc,o*.015),d=Z(ue(),r,gn(l),Cc,hn(l)),f=Z(u,d,.77*c),m=Z(u,d,-1.07*c),x=Z(u,Cc,.244*c),g=Z(u,Cc,-.12*c),p=[f,x,m,g];if(a)for(let v=0;v<4;v++){let y=(v+1)%4;n.quad(a[v],p[v],p[y],a[y],o===31.6||o>35?1:0)}a=p}}return n.geometry()}function Qf(n,e,t,i){let s=mn(182+n.index),r=new Ht,a=[],o=lt(t,cb,lb),c=hb();for(let l=0,h=161;h<n.total+42;l++,h+=191+85*s()){let u=(s()>.5?1:-1)*(88+38*s()),{p:d}=Nt(n,h,u),f=i.dist(d.x,d.z);if(f<70||f>137||(d.y=i.Y(d.x,d.z),d.y>62))continue;let m=.29+s()*.45,x=ue(hn(m),0,gn(m)),g=ue(gn(m),0,-hn(m)),p=72+21*s(),v=Z(d,Ue,p),y=Z(d,Ue,-27);r.tube(y,v,3.54,0,12,1.46,.86),r.tube(y,Z(d,Ue,1.35),5.18,2,12,4.76,.81);for(let _ of[.63,.67])r.tube(Z(d,Ue,_*p),Z(d,Ue,_*p+2),2.29,1,12,2.26);r.box(v,g,Ue,x,3.04,3.39,9.52),r.box(Z(v,x,-4.78),g,Ue,x,2.55,2.71,.16,2),r.tube(Z(v,Ue,1.62),Z(v,Ue,2.41),.23,3,7,.21,1,!0,l);let b=dt(e,c,o,!0,!0);b.rotation.order="YXZ",b.rotation.y=m,b.position.copy(Z(v,x,5.63)),a.push({o:b,phase:Lh*s(),speed:1.04+.232*s()})}return r.n&&dt(e,r.geometry(),o,!0,!0),l=>{for(let h of a)h.o.rotation.z=h.phase+l*h.speed}}var{abs:ua,sin:pi,cos:_r,min:Ni,max:zi,sqrt:db,floor:wr,ceil:Fh,PI:ub,exp:_M}=Math,Mr=new Float32Array(65536),fb=mn(3403);for(let n=0;n<Mr.length;n++)Mr[n]=fb();function en(n,e){let t=wr(n),i=wr(e),s=n-t,r=e-i,a=(t&255)+(i&255)*256,o=(t+1&255)+(i&255)*256,c=s*s*(3-2*s);return _t(_t(Mr[a],Mr[o],c),_t(Mr[a+256&65535],Mr[o+256&65535],c),r*r*(3-2*r))}var hs=(n,e)=>1-ua(en(n,e)*2-1);function Uh(n,e=5,t=259){let i=Fh((Math.max(...n.wx)+t)/e),s=wr((Math.min(...n.wx)-t)/e),r=Fh((95-Math.min(...n.wz)+t)/e),a=wr((-Math.max(...n.wz)-t)/e),o=i-s+1,c=r-a+1,l=new Float32Array(o*c).fill(36864),h=new Float32Array(o*c),u=new Float32Array(o*c),d=new Int8Array(o*c),f=n.world,m=Fh(192/e);for(let g=-93;g<=Rc(n);g+=4){let p=Oe(n.wx,g),v=-Oe(n.wz,g)-Ni(0,g),y=Oe(n.heading,g),b=_r(y),_=pi(y),S=Math.round(p/e)-s,E=Math.round(v/e)-a;for(let k=E-m;k<=E+m;k++){let T=(a+k)*e-v,w=k*o+S-m;for(let C=S-m;C<=S+m;C++,w++){let U=(s+C)*e-p,D=U*U+T*T;D>=l[w]||(l[w]=D,u[w]=g,d[w]=Math.sign(U*b+T*_))}}}for(let g=0,p=0;g<c;g++){let v=(a+g)*e;for(let y=0;y<o;y++,p++){let b=(s+y)*e,_=l[p]=db(l[p]),S=u[p],E=d[p],k=Dh(n,S),T=$e(145,192,_),w=en(b*.006+5.73+n.index,v*.006-4.1),C=en(b*.012+n.index*12+111,v*.0114+82.6),U=hs(b*.016+8.9,v*.017+9.34),D=hs(b*.042,v*.047+6.46),O=hs(b*.113,v*.141),F=w*67+C*39+U*18+D*6+O*3-72,A=0;for(let z of n.jumps)if(S>z.pos-51&&S<z.end+52){A=$e(z.pos-51,z.pos-9,S)*(1-$e(z.end+9,z.end+52,S));break}let V=w*1.12+C*.51+U*.16+D*.082+O*.048,P=0;if(f===0){let z=S<94?E<0?.95:.13:.49+.46*pi(S*.015-1.6)*E,$=$e(14,86,_),te=_t(-34,4,$e(.17,.79,z)),se=_t(-48,52,$e(.48,1.31,V)),Ee=te+se*.91+C*19+U*14+D*4-12;P=_t(-39,k+Ee,$e(13,25,_))*.51+_t(-28,k+Ee,$)*.49,P+=$e(26,144,_)*(F*.63+11)+O*1.8,S<100&&E===-1&&(P=zi(P,-27+$e(14,56,_)*(45+U*10+12*C))),A&&(P-=45*A*(1-$e(26,100,_))),P=_t(P,-11+F,T),P=Ni(P,k-2+zi(0,_-17)*1.62);let Ae=(1-$e(112,188,_))*$e(12,65,_)*$e(.25,.68,C+.16*pi(v*.049));P-=Ae*(14+Math.max(P,0)*.43),P=_t(P,P*.53-11.2,$e(-26,18,P)),P+=zi(0,O-.34)*6.82*$e(20,33,_)}else if(f===1){let z=V+.11*pi(S*.016+1.93)*E*(1-T),$=$e(.738,1.095,z)*47+$e(.98,1.265,z)*29,te=$*.59+Math.floor($/13)*5.35;P=-46+O*3.1+D*7+C*16+te,P+=$e(62,147,_)*18,P=_t(k-37,P,$e(10,32,_)),A&&(P-=39*A*(1-$e(20,66,_))),P=Ni(P,k-2+zi(0,_-17)*2.12)}else{let z=zi(0,.5+.51*E*pi(S*.022-.053))*(1-T),$=(V-1.02)*129+z*42+O*4.86+D*8.15;P=_t(k-38,$,$e(12,40,_)),P+=$e(62,160,_)*9;let te=[-.224,.124,-.313][n.level],se=1-$e(.28,1.17,ua(Math.atan2(pi(Oe(n.heading,S)-te),_r(Oe(n.heading,S)-te))));P=_t(P,P*.48-24,$e(20,66,_)*se),P=Ni(P,66+U*15+O*3),A&&(P-=39*A*(1-$e(20,66,_))),P=Ni(P,k-1.85+zi(0,_-17)*1.65)}h[p]=Ni(P,_t(k-5,200,$e(16,28,_)))}}if(f!==2){let g=new Float32Array(h.length);for(let p=0;p<(f===0?1:3);p++){g.set(h);for(let v=1;v<c-1;v++)for(let y=1;y<o-1;y++){let b=v*o+y,_=g[b],S=l[b],E=(g[b-1]+g[b+1]+g[b-o]+g[b+o])*.25,k=ua(E-_),T=.32+.66*$e(2,10,k);h[b]=_t(_,E,T*(E<_?1:$e(20,35,S)))}}}function x(g,p,v){let y=p/e-s,b=v/e-a,_=wr(y),S=wr(b),E=S*o+_;return _<0||S<0||_>=o-1||S>=c-1?-100:_t(_t(g[E],g[E+1],y-_),_t(g[E+o],g[E+o+1],y-_),b-S)}return{nx:o,nz:c,x0:s,z0:a,step:e,D:l,station:u,heights:h,Y:(g,p)=>x(h,g,p),dist:(g,p)=>x(l,g,p)}}var pb=`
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
 }`,mb=Lt+`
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
 }`;function ep(n,e,t,i,s=1){let r=new Tt,a=[],o=n+1;for(let c=0;c<e;c++)for(let l=0;l<n;l++){let h=c*o+l,u=h+1,d=h+o,f=d+1;(l+c)%2?a.push(h,d,u,d,f,u):a.push(h,d,f,h,f,u)}return r.setAttribute("position",new Ct(t,3)),r.setAttribute("occ",new Ct(i,1)),r.setIndex(a),r.computeVertexNormals(),r}function gb(n,e,t,i,s){let{nx:r,nz:a,x0:o,z0:c,step:l,D:h,heights:u}=n,d=42;for(let f=0;f<a-1;f+=d)for(let m=0;m<r-1;m+=d){let x=Ni(r-m-1,d),g=Ni(a-f-1,d),p=200;for(let _=0;_<=g;_+=3)for(let S=0;S<=x;S+=3)p=Ni(p,h[(f+_)*r+m+S]);if(p>183)continue;let v=new Float32Array((x+1)*(g+1)*3),y=new Float32Array(v.length/3);for(let _=0,S=0;_<=g;_++)for(let E=0;E<=x;E++,S++){let k=(f+_)*r+m+E;v[S*3]=(m+E+o)*l,v[3*S+1]=u[k]-$e(153,190,h[k])*115,v[3*S+2]=(f+_+c)*l;let T=(u[k-1]+u[k+1]+u[k+r]+u[k-r])*.25-u[k]||0;y[S]=Xe(.88-T*.057,.37,1.05)}let b=dt(t,ep(x,g,v,y),i,p<87,!0);b.userData.terrain=!0,b.layers.enable(4)}}function xb(n,e,t,i){let s=t.quality.value<1?360:816,r=t.quality.value<1?22:47,a=new Float32Array((s+1)*(r+1)*3),o=new Float32Array(a.length/3),c=n.world,l=Math.atan2(t.sun.value.x,-t.sun.value.z);for(let d=0,f=0;d<=r;d++)for(let m=0;m<=s;m++,f++){let x=m/s*2*ub,g=d/r,p=331+1304*g,v=p*pi(x),y=-p*_r(x),b=n.index*1.32,_=hs(v*.002+b,y*.002-8.3),S=hs(v*.0041-36,y*.0058+b),E=hs(v*.019+5,y*.014),k=hs(v*.047,y*.041-7.5),T=zi(0,.57+.31*pi(x*4+1.79)+.18*_r(x*8+b)),w=1-zi(0,_r(x-l))**28,C=0;if(c===0)C=(.127+.19*T)*(.4+.65*w),C*=.14+.66*_*_+.21*S+.16*E+.054*k+.039*hs(v*.093,y*.091+7),C*=.46+.47*ua(pi(g*8))+.24*g;else if(c===1)C=(.024+.088*T+.085*_+.023*S)*(.41+.46*w),C=Math.round(C*37)/37+E*.017+k*.006;else{let U=[-.224,.124,-.313][n.level],D=zi(0,1-ua(Math.atan2(pi(x-U),_r(x-U)))*1.45);C=(.054+.11*T+.17*_+.067*S+.031*E+.015*k)*(.38+.45*w),C*=1-D*.79}a[3*f]=v,a[f*3+1]=_t(-116,p*C,$e(0,.183,g)),a[3*f+2]=y,o[f]=.65+.24*S+.15*E}let h=ep(s,r,a,o),u=dt(e,h,i,!1,!0);u.frustumCulled=!1,u.renderOrder=3}function tp(n,e,t,i){if(t.world===2)return null;let s=Uh(t,e.quality.value===0?7:4.65),r=o=>lt(e,pb,mb,{rocks:ae(t.world===1?i.sand:i.cliff),baseMap:ae(i.rock),infinite:ae(o)}),a=r(0);return gb(s,t.world,n,a,e.quality.value),t.world===1?(Zf(t,n,e,s,a),s.animate=Qf(t,n,e,s)):t.world===3&&Yf(t,e,n,i),xb(t,n,e,r(1)),s}var{abs:np,sin:Is,cos:fa,min:vb,max:bb,sqrt:yb,floor:Nh,ceil:PM,PI:zh,exp:kM}=Math;function _b(){let n=document.createElement("canvas"),e=320,t=768;n.width=e*4,n.height=t;let i=n.getContext("2d",{alpha:!0}),s=mn(6039);i.lineCap="round",i.lineJoin="round";function r(c,l,h,u,d,f){let m=Math.round(255*Xe(f,0,1));i.lineWidth=d,i.strokeStyle="rgb("+m+","+m+","+m+")",i.beginPath(),i.moveTo(c,l),i.lineTo(h,u),i.stroke()}function a(c,l,h,u,d,f,m){let x=.74+.25*s(),g=yb(u*u+h*h),p=c+h,v=l+u;if(r(c,l,p,v,d,f*x),!m||g<6)return;let y=m===2?10:4;for(let b=0;b<y;b++){let _=(b+s())/y,S=b%2?1:-1,E=c+h*_,k=l+u*_,T=(.37+s()*.81)*S,w=(.46+.47*s())*(.66-.16*_),C=(fa(T)*h+Is(T)*u)*w,U=(fa(T)*u-Is(T)*h)*w;m&&(m===2&&(U=U*.62+(1-_)*d*1.6),m===1&&(U=U*.48-3.1),a(E,k,C,U,bb(1.34,d*.61),f*(.86+.44*s()),m-1))}}for(let c=0;c<4;c++){let l=(c+.5)*e,h=143+119*s(),u=[.14,.176,.126,.118][c],d=l-7+14*s();i.save(),i.beginPath(),i.rect(c*e,0,e,t),i.clip(),r(l,t,d,46,9,.17+s()*.15),r(d,60,d,15,3,.28);for(let f=0;f<147;f++){let m=f/147,x=t-h-(t-h-15)*m,g=_t(l,d,m)+4*s(),p=f*2.39+(.44*s()-.22),v=t*u*(1.14*(1-m)**1.23+.022+s()*.074)*(1-.18*Is(f*.46)**2);c===2&&f%9<3&&(v*=.41);let y=v*fa(p),b=v*(.17+.12*s()-.24*m)+v*Is(p)*.12,_=(.5+m*.34)*(.68+.19*Is(p)+s()*.32);a(g,x,y,b,3.7-2.23*m,_,2)}i.restore()}let o=new ki(n);return o.anisotropy=2,o}var wb=`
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
 }`,Mb=Lt+`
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
 }`;function Sb(n,e,t,i,s,r){let a=Ue,o=i===0?3:2,c=s()*zh,l=Nh(4*s()),h=t*(.183+s()*.11),u=.07+s()*.47,d=.7+s()*.51;for(let f=0;f<o;f++){let m=c+f*zh/o,x=ue(fa(m),0,Is(m)),g=n.n,p=i===0?vb(.49,t*.023):0;for(let v=0;v<=2;v++){let y=Z(e,x,(v-1)*h,Ue,0),b=(l+.5*v)*.25,_=ue(Is(m)*p,.23,-fa(m)*p),S=ue().copy(x).multiplyScalar(v-1).add(_).normalize();n.vertex(y,S,b,0,l,1,u,d),n.vertex(Z(y,a,t),S.clone().addScaledVector(a,.29),b,1,l,1,u,d),v&&n.idx.push(g-2,g-1,g,g,g-1,g+1),g+=2}}if(r)for(let f=0;f<4;f++){let m=Z(e,a,t*(.18+.16*f)),x=Z(e,a,t*(.52+.16*f));r.tube(m,x,h*(.57-.082*f),0,5,.052,1,!1)}}function ip(n,e,t,i){let s=mn(9856+n.index),r=_b(),a=lt(t,wb,Mb,{trees:ae(r)},{depthWrite:!0}),o=t.quality.value<1,c=new Map,l=new Ht,h=0,{nx:u,nz:d,x0:f,z0:m,step:x}=i,g=o?9:6.37;for(let p=(m+1)*x;p<(m+d-1)*x;p+=g)for(let v=(f+1)*x;v<(f+u-1)*x;v+=g){let y=v+s()*g,b=p+s()*g,_=i.dist(y,b);if(_<19||_>157)continue;let S=en(.029*y+n.index*.17-.23,.036*b);if(S<.316||s()>(S-.19)*1.51)continue;let E=i.Y(y,b);if(E<-25||E>61)continue;let k=Math.max(np(E-i.Y(y+2,b)),np(E-i.Y(y,b+2)));if(k>3.32&&s()<.83)continue;let T=Nh(y/135)*1024+Nh(b/135);c.has(T)||c.set(T,new Ht);let w=(6+14*s())*(.52+S*.79)*(_>100?.79:1);Sb(c.get(T),ue(y,E-1.42-k*.52,b),w,_<58?0:1,s,_<54?l:null),h++}for(let[p,v]of c){let y=dt(e,v.geometry(),a,!1,!0);y.userData.forest=!0}return l.n&&dt(e,l.geometry(),a,!0,!1).layers.set(1),r}var Tb=`varying vec3 p;
 void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Eb=Lt+`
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
 }`;function sp(n,e,t,i){let s=new pn(4600,4600);s.rotateX(-zh*.5),s.translate(0,t.world===2?-15:t.world===3?-27:-28.2,-680),dt(n,s,lt(e,Tb,Eb,{grit:ae(i.rock)}),!1,!0)}var{abs:Ab,sin:rp,cos:ap,min:VM,max:GM,sqrt:HM,floor:WM,ceil:qM,PI:jM,exp:XM}=Math,Rb=`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 attribute vec4 tag;
 void main(){
  props=tag;
  p=position;n=normal;tc=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,Cb=Lt+`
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
 void main(){
  vec3 norm=normalize(n),v=cameraPosition-p;
  float d=length(v);v/=d;
  float id=props.x,seed=props.y;
  vec3 glow=accent(props.z),lit;
  if(id<1.){
   vec3 tint=mix(vec3(.026,.045,.089),vec3(.11,.16,.22),seed);
   float style=floor(seed*5.);
   vec2 dims=vec2(1.7+seed*1.1,3.8);
   vec2 grid=tc/dims;
   vec2 cell=floor(grid)+vec2(71.,88.)*seed;
   vec2 q=fract(grid);
   vec2 fw=max(vec2(.01),fwidth(grid)*.55);
   vec2 bars=smoothstep(vec2(.024,.146)-fw,vec2(.024,.146)+fw,.5-abs(q-.5));
   float pane=bars.x*bars.y;
   float on=rng(cell);
   float floors=rng(vec2(cell.y,seed));
   float offices=rng(floor(cell*vec2(.36,1.)));
   float nightShift=smoothstep(.22,.62,offices+floors*.17)*step(.18,on)*step(.17,floors);
   float ypix=.34+.66*smoothstep(.25,.97,q.y);
   vec3 lamp=mix(vec3(1.51,.83,.365),vec3(.344,.645,1.12),smoothstep(.17,.61,seed+on*.29));
   if(seed>.80)lamp=mix(lamp,glow,.48);
   float fres=pow5(1.-SAT(dot(v,norm)));
   vec3 reflection=skyLight(reflect(-v,norm),4.);
   lit=tint*(.31+.46*SAT(norm.y))*(.36+.84*pane);
   lit+=reflection*(.014+.14*fres)*pane;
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
 }`,Pb=ue(1,0,0),kb=ue(0,0,-1),Et=Ue;function Ib(n,e,t,i,s,r,a){let o=ue(ap(r),0,rp(r)),c=ue(rp(r),0,-ap(r)),l=a(),h=a();function u(m,x,g,p,v){let y=Z(m,Et,p),b=Z(y,Et,.27);for(let[_,S,E,k,T]of[[0,g/2,o,c,x],[0,-g/2,o,c.clone().negate(),x],[x/2,0,c,o,g],[-x/2,0,c,o.clone().negate(),g]]){let w=Z(m,o,_,c,S,E,-T/2),C=Z(w,E,T),U=Z(w,Et,p),D=Z(C,Et,p);n.quad(w,C,D,U,0,k,v,h,T,T,p),l>.26&&n.quad(U,D,Z(D,Et,.46),Z(U,Et,.46),1,k,l,h)}return n.box(b,o,Et,c,x,.52,g,2),y}let d=u(e,t,i,s,l),f=d;if((s>102||a()>.79)&&(f=u(Z(d,Et,.56),t*.73,i*.69,s*.112,(l+.03)%1),s>90)){let m=Z(f,Et,s*.147+2.7);n.tube(f,m,.33,2,6,.12),n.tube(m,Z(m,Et,.85),.41,3,6,.27,l)}if(l<.34){let m=Z(d,o,.17*t,Et,2);n.box(m,o,Et,c,t*.33,3.9,i*.44,2)}}function op(n,e,t){let i=mn(707+n.index),s=Uh(n,9,293),{nx:r,nz:a,x0:o,z0:c,step:l}=s,h=new Ht,u=new Ht,d=0;for(let m=o*l+22;m<(o+r)*l-12;m+=46)for(let x=c*l+18;x<(c+a)*l-13;x+=46){let g=m+i()*8,p=x+i()*8,v=s.dist(g,p);if(v<48||i()<.17||en(g*.006+5.61,p*.007+9.47)<.27)continue;let y=40+en(g*.014,p*.011)*164*i()**1.43;g<0&&Ab(p)<164&&(y*=.44),v<79&&(y*=.61),v>176&&(y+=59);let b=ue(g,-22,p);Ib(h,b,19+i()*16,18+i()*17,y,i()>.74?.176:0,i),h.box(Z(b,Et,5.25),Pb,Et,kb,41,12.34,41,2),d++}for(let m of[-36,140,n.total-117,n.total+34]){let x=m===140?1:-1,{p:g,f:p,right:v}=Nt(n,m),y=Z(g,v,x*46);if(s.dist(y.x,y.z)<33)continue;y.y=-18;let b=m===140?123:87,_=Z(y,Et,b);u.tube(y,_,3.46,2,14,2.56);for(let[S,E]of[[.62,10.48],[.75,8.94],[.89,6.12]]){let k=Z(y,Et,S*b);u.tube(k,Z(k,Et,4),E*.69,2,18,E),u.tube(Z(k,Et,4),Z(k,Et,4.76),E,1,18,E*.99),u.tube(Z(k,Et,4.84),Z(k,Et,7),E*.95,4,18,E*.83)}u.tube(_,Z(_,Et,31),1.6,2,7,.16),u.tube(Z(_,Et,30),Z(_,Et,31.9),.61,3,7,.5)}let f=lt(t,Rb,Cb);return dt(e,h.geometry(),f,!1,!0),dt(e,u.geometry(),f,!0,!0),s}var Db=`
 attribute vec4 tag;
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 void main(){
  p=position;n=normal;tc=uv;props=tag;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,Lb=Lt+`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 uniform sampler2D gravel;
 uniform float lengthM;
 uniform vec4 carsOnRoad[6];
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
  if(s<23.0&&s>-13.){
   vec2 grid=vec2(abs(x)-3.65,mod(s+5.,10.)-5.);
   float lines=max(band(.061,abs(grid.x)-1.51,aa)*band(1.25,grid.y-1.23,aaS),
     band(.097,grid.y-2.45,aaS)*band(1.57,grid.x,aa));
   white=max(white,lines);
  }
  float ds=min(abs(s-22.),abs(s-lengthM));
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
   uv+=bump.xz*.31+vec2(.002)*(patchy-.5);
   vec2 margin=min(uv,1.-uv);
   float amount=smoothstep(.002,.124,min(margin.x,margin.y))*mirrorOn*(1.-smoothstep(14.,42.,d));
   vec3 mirror=texture2D(mirrorMap,uv).rgb;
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
      float lane=abs(x-lamp.y-advance*lamp.z*.58)-.735;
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
  gl_FragColor=vec4(fogged(c,p),1.);
 }`;function Oh(n){let e=[],t=-93;for(let i of n.jumps)e.push([t,i.pos]),t=i.end;return e.push([t,Rc(n)]),e}function Fb(n,e){n.idx.push(e-2,e-1,e,e,e-1,e+1)}function cp(n,e,t,i,s){let r=lt(e,Db,Lb,{gravel:ae(i.asphalt),lengthM:ae(t.total),...s},{side:Bt}),a=new Ht,o=new Ht;for(let[h,u]of Oh(t))for(let d=h;d<=u;d++){let{p:f,f:m,u:x,right:g}=Nt(t,d),p=t.pads.find(_=>_.pos-d<21&&_.pos-d>-15),v=Xe(Oe(t.curve,d)*295,-5,5),y=[-Fi(t,d),v,p?.pos||0,p?.x||0],b=a.n;for(let _ of[-1,1]){let S=_*12.01;a.vertex(Sn(t,d,S),x,S,d,...y);let E=[[10.91,.001],[11.03,.095],[11.73,.113],[11.96,.002]];for(let k=0;k<E.length;k++){let[T,w]=E[k],C=o.n,U=x.clone().addScaledVector(g,_*[-.76,-.28,.05,.57][k]).normalize();o.vertex(Sn(t,d,_*T,w),U,_*T,d,1,0,0,0),k&&d!==h&&o.idx.push(C-9,C-8,C-1,C-1,C-8,C)}}d!==h&&Fb(a,b)}let c=dt(n,a.geometry(),r,!1,!0),l=dt(n,o.geometry(),r,!1,!1);return r}var{sin:hS,cos:dS,PI:uS,max:fS,min:pS,abs:Sr,round:mS}=Math,Pc=1,ma=2;var lp=5,Vh=6;var Gh=8;var kc=10;var Ub=`
 attribute vec4 tag;
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 void main(){
  p=position;n=normal;tc=uv;props=tag;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,Nb=Lt+`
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
 }`;function zb(n){let e=document.createElement("canvas"),t=e.width=1536,i=128;e.height=i*16;let s=e.getContext("2d"),r="#ffbc25",a="#f5fbff",o="#0a111d",c="#51ecff";function l(f,m,x,g,p=a,v="center",y="italic 1000"){s.font=y+" "+g+"px Arial,Helvetica,sans-serif",s.textAlign=v,s.textBaseline="middle",s.fillStyle=p,s.fillText(f,m,x)}function h(f,...m){s.fillStyle=f,s.beginPath();for(let x=0;x<m.length;x+=2)s.lineTo(m[x],m[x+1]);s.fill()}function u(f,m){s.save(),s.translate(f,m);for(let x=0;x<3;x++){let g=x*33-312;h([r,r,a][x],g,-34,g+25,-34,g-8,34,g-33,34)}l("CHRONO",-220,4,91,a,"left"),l("RUSH",181,4,91,r,"left"),s.restore()}for(let f=0;f<16;f++){if(s.save(),s.translate(0,f*i),s.beginPath(),s.rect(0,0,t,i),s.clip(),s.fillStyle=o,s.fillRect(0,0,t,i),f<4){let m=f===1?a:f===2?c:r;for(let x=0;x<13;x++){let g=x*40-42;for(let p of[-1,1])s.save(),p===-1&&(s.translate(t,0),s.scale(-1,1)),s.globalAlpha=Xe(1.13-x*.08,.05,1),h(m,g,0,g+23,0,g+81,i,g+58,i),s.restore()}if(f===3?u(t*.5,i*.5):l(f===0?n?"START":"DÉPART":f===1?n?"FINISH":"ARRIVÉE":"SECTOR",t/2,i/2+6,115,m),f===1)for(let x=0;x<8;x++)for(let g=0;g<4;g++)(g+x)%2===0&&(s.fillStyle=a,s.fillRect(326+x*19,28+g*18,19,18),s.fillRect(t-480+x*19,28+g*18,19,18))}else if(f===4){s.fillStyle=r,s.fillRect(0,0,t,i);for(let m=-1;m<12;m++){let x=m*150;h(o,x,0,x+71,0,x+7,i,x-64,i)}}else if(f===5)for(let m=0;m<2;m++)s.save(),s.translate(335+790*m,i*.5),s.scale(.88,.9),u(0,0),s.restore();else if(f===6||f===7){f===6&&(s.translate(t,0),s.scale(-1,1));for(let m=0;m<9;m++){let x=m*167+38;h(r,x,9,x+64,9,x+124,64,x+64,119,x,119,x+61,64)}}else if(f<=10)for(let m=0;m<12;m++)l(["150","100","50"][f-8],64+m*128,68,61,a,"center","900");else if(f===11)l("P  R  A  N  A  R  T  A      /      M  O  T  O  R  S  P  O  R  T",t*.5,66,59,a,"center","800");else if(f===12||f===13){s.fillStyle=f===12?r:c,s.fillRect(0,0,t,i);for(let m=0;m<3;m++)l(f===12?"BOOST":"LIFT",252+m*518,69,109,o)}else if(f===14)for(let m=0;m<3;m++)l("A L T A I R",253+m*514,68,83,a,"center","700");else{s.fillStyle=a,s.fillRect(0,0,t,i);for(let m=0;m<3;m++)l("V E S P E R",253+m*514,66,76,o,"center","800")}s.restore()}let d=new ki(e);return d.flipY=!1,d.anisotropy=4,d}function Hh(n,e,t,i,s,r,a,o=0,c=1){let l=n.n,h=r*.5,u=s*.5,d=ue().crossVectors(t,i).normalize();n.vertex(Z(e,t,-u,i,h),d,o,0,a),n.vertex(Z(e,t,u,i,h),d,c,0,a),n.vertex(Z(e,t,u,i,-h),d,c,1,a),n.vertex(Z(e,t,-u,i,-h),d,o,1,a),n.idx.push(l,l+1,l+3,l+3,l+1,l+2)}function Ob(n,e,t,i,s){for(let r of[-1,1]){let a=[[4,-1.69,9,.48],[11.41,-1.12,9,.62],[12.32,-.71,10,.63],[12.32,.19,9,.98],[11.96,.19,9,.89],[11.96,0,9,.55]];n.world===2?a.push([11.97,.23,10,.66],[12.18,.82,10,.92],[12.17,.98,r>0?13:6,1],[12.16,1.036,2,1],[12.4,1.036,0,1]):a.push([12.1,.22,0,1],[12.1,.34,2,.63],[12.006,.47,2,.83],[12.087,.58,2,.98],[12.006,.71,2,.76],[12.087,.82,2,.96],[12.184,.82,0,1]);let o=a.length-1,c=2*a.slice(0,-1).filter(h=>h[2]).length,l=Math.ceil((s-i)/2.25);for(let h=0;h<=l;h++){let u=i+(s-i)*h/l,{f:d}=Nt(n,u);for(let f=0;f<o;f++){let[m,x,g,p]=a[f],[v,y,,b]=a[f+1];if(!g)continue;let _=Sn(n,u,r*m,x),S=Sn(n,u,r*v,y),E=ue().subVectors(S,_).cross(d).normalize().multiplyScalar(r);f<3&&E.negate();let k=e.n;e.vertex(_,E,m,u,g,p),e.vertex(S,E,v,u,g,b),h&&e.idx.push(k-c,k-c+1,k,k,k-c+1,k+1)}}for(let h=Math.ceil(i/4)*4;h<=s;h+=4){let{p:u,f:d,right:f,u:m}=Nt(n,h,r*12.193);n.world!==2&&t.box(Z(u,m,.49),f,m,d,.135,.78,.13,ma,.74),h%12===0&&(t.box(Z(u,f,-r*.08,m,.92),f,m,d,.085,.204,.124,kc),t.box(Z(u,f,-r*.08,m,.942,d,-.068),f,m,d,.072,.077,.022,r<0?8:5))}}for(let r of[i,s]){let{p:a,f:o,u:c,right:l}=Nt(n,r);if(e.box(Z(a,c,-.74),l,Ue,o,23.99,1.44,.32,9),!(r<0||r>n.total)){for(let h of[-1,1]){let u=Sn(n,r,h*11.54);e.box(Z(u,Ue,1.68),l,Ue,o,.21,3.54,.35,1),e.box(Z(u,Ue,1.71,o,-.2),l,Ue,o,.17,3.1,.044,Vh)}e.box(Z(a,Ue,-.34,o,r===i?-.18:.18),l,Ue,o,23.99,.23,.09,Vh)}}for(let r=Math.ceil(i/37)*37;r<s-3;r+=37){if(n.index===7&&r>=1030&&r<=1130)continue;let{f:a,right:o,p:c}=Nt(n,r);e.box(Z(c,Ue,-1.68),o,Ue,a,21.5,1.7,3.82,9);for(let l of[-1,1]){let h=Z(c,o,l*7.12);e.tube(Z(h,Ue,-82),Z(h,Ue,-2.36),1.48,9,8,1.9,.86,!1)}}}function Bb(n,e,t,i){let s=i===n.checks.length-1,r=i&&!s,{f:a,p:o,right:c,u:l}=Nt(n,t),h=r?6.96:8.64,u=r?Vh:s?Gh:lp,d=Z(o,l,h);for(let f of[-1,1]){let m=Sn(n,t,f*12.69),x=Z(m,l,-1.62),g=Z(m,l,h+.87);e.box(Z(m,l,h*.42),c,l,a,1.22,h+2.32,1.96,kc),e.beam(Z(m,l,.31,a,-1.75),Z(g,a,-.44),.45,.49,Pc),e.beam(Z(m,l,.31,a,1.75),Z(g,a,.44),.45,.49,Pc),e.box(Z(m,l,h*.45,a,-1.04),c,l,a,.34,h-.14,.052,u),e.box(Z(m,l,h*.45,c,-f*.65),c,l,a,.135,h-.28,.81,u),e.beam(Z(m,l,h-3.68),Z(d,c,f*9.07),.51,.7,kc),e.beam(Z(m,l,h-3.8,a,-.316),Z(d,c,f*8.95,a,-.316),.065,.105,u),r||(e.box(Z(m,l,h+1.4),c,l,a,.69,.195,2.1,ma),e.box(Z(m,l,h+1.49,a,-1.03),c,l,a,1.95,.36,.19,Gh))}if(e.box(d,c,l,a,27.16,r?1.86:2.61,1.56,kc),e.box(Z(d,l,r?-.99:-1.35),c,l,a,25.39,.076,1.65,u),r||e.box(Z(d,l,1.35),c,l,a,27.12,.112,1.73,u),Hh(e,Z(d,a,-.8),c,l,r?18.39:25.04,r?1.64:2.32,r?18:s?17:16),Hh(e,Z(d,a,.81),c.clone().negate(),l,r?18.39:25.04,r?1.64:2.32,19),i===0){e.box(Z(d,l,-1.99),c,l,a,5.25,.99,.67,Pc);for(let f=-2;f<=2;f++){let m=Z(d,c,f*1.03,l,-1.99,a,-.4);e.tube(Z(m,a,-.17),m,.354,1,16,.39),e.tube(Z(m,a,-.19),Z(m,a,-.173),.275,32,14,.275,1,!0,f+2)}}}function pa(n,e,t,i,s=21,r=14,a=1.3,o=1.58){let{p:c,f:l,right:h,u}=Nt(n,t,i*12.83),d=Z(c,u,o),f=l.clone().multiplyScalar(-i);e.box(d,l,u,h,r+.23,a+.19,.16,Pc);let m=Z(d,h,-i*.098);Hh(e,m,f,u,r,a,s,0,s>=24&&s<=26?.08333:1),(s===22||s===23)&&e.box(Z(d,u,-a*.5-.09,h,-i*.05),l,u,h,r,.064,.13,lp);for(let x of[-.35,.35])e.box(Z(c,l,r*x,u,(o-.4)*.5),h,u,l,.15,o+.9,.19,ma)}function Vb(n,e,t,i){let{p:s,f:r,u:a,right:o}=Nt(n,t,i*12.87),c=Z(s,a,-.92),l=Z(s,Ue,9.34,o,-i*.85),h=Z(l,o,-i*3.58,Ue,.49);e.tube(c,l,.154,ma,7,.069),e.tube(l,h,.082,ma,6,.053),e.box(h,o,a,r,1.88,.161,.66,1),e.box(Z(h,a,-.103),o,a,r,1.65,.074,.57,Gh),n.world===2&&(e.box(Z(l,o,-i*1.25,a,.059),o,a,r,2.77,.093,.23,i>0?13:6),e.beam(Z(s,Ue,2.62,o,-i*.39),Z(s,Ue,7.44,o,-i*.81),.14,.11,i>0?13:6))}function Bh(n,e,t,i){let{p:s,f:r,right:a}=Nt(n,t),o=n.world,c=o===2,l=c?2:o===1?7:o===3?10:3,h=c?13:o===3?5:6;for(let u of[-1,1]){let d=Z(s,a,u*15.3),f=Z(d,Ue,i,a,-u*9.56),m=Z(d,Ue,-6);e.beam(m,f,2.66,3.8,l),e.tube(Z(d,Ue,-80),m,3.1,9,10,3.6),e.beam(Z(d,Ue,-3.69),Z(s,Ue,-3.69),2.64,6.11,9),e.beam(Z(m,r,-1.96),Z(f,r,-1.96),.38,.29,c?h:1),e.beam(Z(m,r,1.96),Z(f,r,1.96),.26,.2,h),e.box(Z(f,Ue,.34),a,Ue,r,2.88,.73,3.83,l),e.box(Z(f,Ue,.86),a,Ue,r,.56,.47,.77,5);for(let x of[-1,1])for(let g=0;g<12;g++){let p=t+x*(24+g*6.28);if(p>n.total+76||p<-86||n.jumps.some(_=>p>_.pos-5&&p<_.end+5))continue;let v=m.clone().lerp(f,.515+.042*g).addScaledVector(r,x*1.5),y=Sn(n,p,u*13.26,.37),b=Z(y,Ue,-.7);v.clone().sub(y).length()>102||(e.tube(v,y,.098,l===7?3:12,5,.068,1,!1),e.tube(b,Z(y,Ue,.29),.263,l,6,.18),e.box(Z(y,Ue,-.91,a,-u*.49),a,Ue,r,2.5,1.1,.83,9),c&&e.tube(v.clone().lerp(y,.82),y,.082,u>0?13:6,4,.081,1,!1))}}e.box(Z(s,Ue,i*.72),a,Ue,r,16.59,1.24,2.71,l),e.box(Z(s,Ue,i*.72-.63),a,Ue,r,16.52,.149,2.84,h)}function hp(n,e,t,i,s){let r=zb(s),a=lt(e,Ub,Nb,{signs:ae(r),pattern:ae(i.asphalt)}),o=new Ht,c=new Ht,l=new Ht,h=new Ht,u=Oh(t);for(let[d,f]of u){Ob(t,o,c,d,f);for(let m=Math.ceil(d/32)*32;m<f;m+=32)if(!t.checks.some(x=>Sr(x-m)<5)&&(t.world===2||m<61||m>t.total-66||m%128===0&&t.world!==3))for(let x of[-1,1])(t.world===2||m<69||x===(m%64?-1:1))&&Vb(t,c,m,x)}t.checks.forEach((d,f)=>Bb(t,l,d===0?22:d,f));for(let d of[-26,-7,11,33,t.total-16,t.total+16])for(let f of[-1,1])pa(t,h,d,f,d===-7||d===33?19:d===11?20:21,15.34,1.44,1.57);for(let d of t.bends){for(let f=d.s+14;f<d.end-7;f+=d.tight?30:42)t.checks.some(m=>Sr(m-f)<13)||pa(t,c,f,-d.sign,d.sign>0?23:22,12.6,1.68,1.97);for(let f of[50,100]){let m=d.s-f+12;m<44||t.jumps.some(x=>m>=x.pos-15&&m<=x.end+3)||t.checks.some(x=>Sr(x-m)<6)||Sr(Oe(t.curve,m))>.002||pa(t,c,m,d.sign,f===50?26:25,1.47,1.31,1.71)}}for(let d of t.jumps)for(let f of[-1,1])pa(t,c,d.pos-17,f,29,12,1.26,1.57);for(let d of t.pads){let f=d.pos-7;f<41||Sr(Oe(t.curve,f))>.003||t.checks.some(m=>Sr(m-f)<13)||pa(t,h,f,d.x<0?-1:1,28,10.67,1.19,1.57)}!t.world||t.world===2?(Bh(t,l,[87,74,78][t.level],t.world===2?71:52),Bh(t,l,t.total-58,44)):t.world===3&&Bh(t,l,t.total-58,62);for(let[d,f]of[[o,!0],[c,!1],[l,!0]])dt(n,d.geometry(),a,!0,f);return n.userData.boards=dt(n,h.geometry(),a,!0,!1),r}function dp(n,e,t,i=0){let s=new Ms,r=Nf(e,n,t["sky"+n.world]);s.userData.track=n,zf(s,e);let a={mirrorMap:ae(null),mirrorVP:ae(new ht),mirrorOn:ae(0)};s.userData.mirror=a;let o=cp(s,e,n,t,a),c=hp(s,e,n,t,i),l=n.world===2?op(n,s,e):tp(s,e,n,t);s.traverse(u=>{u.isMesh&&u.material!==o&&u.layers.isEnabled(0)&&u.layers.enable(3)}),sp(s,e,n,t);let h=n.world===0?ip(n,s,e,l):null;return e.haveEnv.value=0,{scene:s,t:n,mirror:a,env:r,terrain:l,dispose(){h?.dispose(),c.dispose(),Bf(s)}}}function Wh(n,e,t,i=null){let{s,x:r,air:a=0,v:o=0,dx:c=0,turn:l=0,spin:h=0,vy:u=0,lean:d=0,dive:f=0,stroke:m=0,braking:x=!1,pov:g=!1}=t,p=qf(e,n,s,r,a,a?Math.atan2(u,Math.max(28,o))*.65:0);n.root.rotation.y=-Math.atan2(c,Math.max(15,o))*.71-l*.064,n.tune({wheelAngle:l*.32,spin:h,lean:d,dive:f,stroke:m,brake:Number(x),air:a,pov:g});let{p:v,f:y,u:b,right:_}=p;return i&&(i.station.value=s,i.across.value=r,i.focusP.value.copy(v),i.focusR.value.copy(_),i.focusF.value.copy(y),i.focusH.value=a,i.speed.value=o,i.braking.value=Number(x)),p}function Ic(n,e,t,i,s,r=.635,a=0){let{p:o,f:c,right:l,u:h}=e;n.position.copy(o).addScaledVector(l,Math.sin(t)*s).addScaledVector(c,-Math.cos(t)*s).addScaledVector(h,i);let u=Z(o,h,r);a&&u.addScaledVector(l,Math.cos(t)*a).addScaledVector(c,Math.sin(t)*a),n.up.copy(Ue),n.lookAt(u),n.updateMatrixWorld()}var{abs:Ds,sin:Oi,cos:Dc,min:Ls,max:ni,PI:qh,exp:up,atan2:Gb}=Math;function ga(n,e){Ds(n.fov-e)>.007&&(n.fov=e,n.updateProjectionMatrix())}function fp(){return{yaw:0,velocity:0,turn:0,tilt:0,uphill:0,height:0,speed:0,bump:0,zoom:0,prev:-3e4,orbit:.63,sky:1.04,reach:6.16,bearing:0,mode:-1,fadeIn:0}}var Tr=[["Poursuite","Chase"],["Haute","High"],["Capot","Hood"],["Cockpit","Cockpit"]];function pp(n,e,t,i,s,r,a,o,c,l,h=!1){let{p:u,f:d,right:f,u:m}=s,x=n.aspect,g=i.s,p=i.x,v=Ds(e.prev-g)>12||e.mode!==a||e.reverse!==o||l<0;e.prev=g,e.mode=a,e.reverse=o;let y=(se,Ee,Ae)=>e[se]=v?Ee:_t(e[se],Ee,1-up(-Ls(.14,l)*Ae)),b=!!i.air,_=i.air||Fi(t,g),S=y("speed",i.v,6),E=a===1,k=a>1&&!o,T=Xe(1.43-x,0,1),w=y("zoom",i.boost>0?1:0,i.boost?.15*64:4),C=y("turn",Xe(Gb(i.dx,ni(18,S)),-.36,.36),5.2),U=Oe(t.heading,g+Ls(34,9+S*.39))-Oe(t.heading,g),D=y("yaw",U*(k?.16:.33)+C*(k?.66:.43),7.4),O=y("uphill",(Ui(t,g+12,p,!1)-Ui(t,g-4,p,!1))/16,8.5),F=y("height",_,b?13:18),A=h?0:1,V=Oi(c*67)*Oi(c*19.4)*.009*Ls(1,S/56)*A,P=Dc(c*86)*e.bump*.082*A;e.bump*=up(-ni(l,0)*12);let z=Oe(t.heading,g)+D,$=A*(Oi(c*43)*e.bump*.086+V),te=h?0:(S-46)*.087+w*3.35;if(o){ga(n,61+T*17),n.up.copy(Ue),n.position.copy(u).addScaledVector(f,-.15).addScaledVector(m,2.4).addScaledVector(d,5.75);let se=Z(u,m,.97,d,-7.2);n.lookAt(se)}else if(k){let se=a===3;ga(n,(se?78:65)+te+T*14);let Ee=se?r.spec.seat:[0,1.19,.51];r.body.updateWorldMatrix(!0,!1),n.position.fromArray(Ee),se&&(n.position.z-=[.048,.119,0,.077,.156][r.index]),n.position.applyMatrix4(r.body.matrixWorld),n.position.addScaledVector(Ue,V*.45+P*.54),n.up.copy(m).addScaledVector(f,i.lean*.38).normalize();let Ae=ue(Oi(z),O+(se?-.092:-.122)+i.vy*.007+i.dive*.2+P*.031,-Dc(z));b&&(Ae.y-=.03),n.lookAt(Ae.add(n.position))}else{let se=(E?8.26:6.54)+(E?1.39:1.83)*T+.15*w*A,Ee=(E?4.1:2.55)+T*.54+F*.46+V+P,Ae=Oe(t.heading,g)+C*.44+U*.09,X=Ui(t,g,p,!1)+Ee-O*se+ni(0,F-.1)*.39;X=ni(X,Ui(t,g-se,p,!0)+1.16);let ee=Xe(p+se*Oi(Oe(t.heading,g)-Ae),-10.08,10.08)-p;n.position.set(u.x-se*Oi(Ae),X,u.z+se*Dc(Ae)),n.position.addScaledVector(f,ee*.32+$);let ge=ue(Oi(z),O-(E?.175:.111)-F*.018+P*.22,-Dc(z));n.up.copy(Ue).addScaledVector(f,-f.y*.47+i.lean*.32*A).normalize(),n.lookAt(ge.add(n.position)),ga(n,(E?60:54.3)+T*17+te)}return n.updateMatrixWorld(),w}var jh=n=>Math.max(6.93,Math.min(26,8.34/n+.91));function mp(n,e,t,i="wide",s=!1,r=0,a=!1){let o=n.aspect,c=i==="portrait",l=i==="short",h=e.orbit+(a?0:r*.065),u=e.sky+(a?0:r*.07),d=Xe(1.74/o,.76,3.8),f=a?36:c?51:l?37:35.4,m=e.reach*(a?1:c?ni(1.07,1.66/o*.61):ni(1.08,d*1.04));if(ga(n,f),Ic(n,t,h,u,m,.674,0),a)return;let x=5,g=-5,p=5,v=-5;for(let E of[-.968,.968])for(let k of[-2.4,2.4])for(let T of[.11,1.31]){let w=Z(t.p,t.right,E,t.f,T>1?k*.66:k,t.u,T).project(n);x=Ls(x,w.x),g=ni(g,w.x),p=Ls(p,w.y),v=ni(v,w.y)}let y=g-x,_=Ls(1,(c?1.79:1.168)/y,(c?.43:1.09)/(v-p)),S=n.projectionMatrix;S.elements[0]*=_,S.elements[5]*=_,S.elements[8]=.5*(x+g)*_-(c?0:s?.376:.347),S.elements[9]=.5*(p+v)*_-(c?.366:l?.084:.11),n.projectionMatrixInverse.copy(S).invert(),n.userData.shifted=!0}function gp(n,e,t,i){let{s,x:r}=t,a=Xe(1.46-n.aspect,0,1),o=e.jumps.find(_=>s>=_.pos-29&&s<=_.end+68),c=139,l=Math.floor((s+22)/c),h=(s+22)/c%1,u=(l+e.level*2)%5,d=_=>Xe(_,-10.54,10.54),f=s,m=r,x=2.3,g=0,p=3.12,v=.74;if(o){let _=(s-o.pos+29)/(o.end-o.pos+97),S=Oe(e.curve,o.end+74)<0?1:-1,E=ni(4.5,8.5+1.6*Oi(_*qh));f=s+7.13-14.4*_,m=d(r+S*E),x=2.59+1.33*Oi(_*qh)+ni(0,6.6-Ds(m-r))*.67,g=(t.air||Fi(e,s))*.76,p=3.33}else if(u===0){let _=e.index%2?1:-1;f=s+8.94-3.01*h,m=d(r+_*(3.46+4*h)),x=2.46-.84*h,p=3.02}else u===1?(f=Ls(e.total+98,(l+.54)*c-22),m=Oe(e.curve,f)>=0?10.32:-10.32,x=3.87,p=3.27):u===2?(f=s-11.52+h*4.43,m=d(r-3.92+h*7.61),x=5.44-1.11*h,p=4.09,v=1.08):u===3?(f=s+10.06+h*8.01,m=d(r+7.23-12.65*h),x=4.61-h*2.17,p=3.98):(f=s-6.02-h*3.35,m=d(r+(l%2?-1:1)*6.07),x=1.54+h*.49,p=2.97);f=Xe(f,-35,e.total+108),Sn(e,f,m,x+g,n.position,!o);let y=Z(i.p,i.u,v);if(o)n.position.y=ni(n.position.y,Ui(e,f,m,!0)+1.88);else if(Ds(f-s)<5.4&&Ds(r-m)<3.45){let _=(1-$e(0,5.4,Ds(f-s)))*(1-$e(0,3.45,Ds(r-m)));n.position.y+=_*3.35}let b=y.distanceTo(n.position);n.up.copy(Ue),n.lookAt(y),ga(n,Xe(Math.atan2(p*(1+.84*a),b)*360/qh,11.8+5.9*a,63+a*21)),n.updateMatrixWorld()}var{sin:mi,cos:ii,abs:OS,min:Xh,max:$h,sqrt:Hb,PI:Yh}=Math,Wb=2*Yh,qb=`
 varying vec3 p,n,local;
 varying vec2 st;
 attribute vec2 trim;
 varying vec2 fabric;
 void main(){
  p=(modelMatrix*vec4(position,1.)).xyz;
  n=normalize(mat3(modelMatrix)*normal);
  local=position;st=uv;fabric=trim;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,jb=Lt+`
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
 }`,xa=class{constructor(){this.p=[],this.st=[],this.trim=[],this.idx=[]}surface(e,t,i,s){let r=this.p.length/3;for(let a=0;a<=e;a++)for(let o=0;o<=t;o++){let c=o/t,l=a/e,[h,u,d,f=1]=s(c*Wb,l,a,o);if(this.p.push(h,u,d),this.st.push(c,l),this.trim.push(i,f),a&&o){let m=r+a*(t+1)+o;this.idx.push(m-t-2,m-1,m,m-t-2,m,m-t-1)}}}rings(e,t,i=14){this.surface(e.length-1,i,t,(s,r,a)=>{let[o,c,l,h,u,d=1]=e[a];return[o+h*ii(s),c+u*mi(s),l,d]})}oval(e,t,i,s,r,a,o,c=14){this.surface(9,c,o,(l,h)=>{let u=(h-.5)*Yh;return[e+ii(u)*ii(l)*s,t+mi(u)*r,i+mi(l)*ii(u)*a,.76+h*.26]})}build(){let e=new Tt;return e.setAttribute("position",new St(this.p,3)),e.setAttribute("uv",new St(this.st,2)),e.setAttribute("trim",new St(this.trim,2)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function Xb(n){let e=new xa;for(let t of[-1,1]){let i=(s=0)=>(n+s)*t;e.rings([[i(.042),-.059,-.151,.029,.035,.68],[i(.036),-.055,-.146,.046,.054,.83],[i(.028),-.051,-.131,.046,.052],[i(.022),-.042,-.104,.043,.049],[i(.021),-.041,-.101,.043,.048],[i(.019),-.037,-.091,.039,.045],[i(.018),-.032,-.082,.04,.045],[i(.017),-.027,-.077,.036,.042]],1,20),e.rings([[i(.021),-.039,-.093,.037,.04,.76],[i(.018),-.022,-.076,.038,.045,.93],[i(.013),-.012,-.062,.04,.05],[i(.01),.003,-.048,.043,.053],[i(.012),.008,-.034,.046,.055],[i(.015),.012,-.024,.045,.051,.98],[i(.019),.012,-.012,.037,.049,.79],[i(.024),.014,-.002,.032,.043,.64]],0,24);for(let s=0;s<4;s++){let r=.051-.0232*s,a=.0125-68e-5*s;e.surface(16,12,2,(o,c)=>{let l=-.48+c*2.88,h=.0335-s*47e-5+a*ii(o)*1.13,u=1-.92*xp(c);return[i(h*ii(l)+.002),r-.006*c+a*mi(o)*u,-.01+h*mi(l)*u+.014*xp(c),.96-.45*c]}),e.oval(i(.021),r-.004,-.026,.018,a,.024,2,12),e.oval(i(.033),r-.004,-.025,.006,a*.76,.018,6,9)}e.rings([[i(-.022),.001,-.059,.012,.017,.84],[i(-.028),.019,-.044,.018,.02],[i(-.027),.036,-.024,.016,.018],[i(-.025),.045,-.012,.015,.017],[i(-.028),.052,-.001,.014,.013],[i(-.031),.054,.013,.009,.009],[i(-.031),.054,.019,.002,.001]],2,16)}return e.build()}function xp(n){return Xe((n-.85)/.15,0,1)}function $b(){let n=new xa;n.oval(0,-.409,-.048,.24,.276,.127,5,21),n.oval(0,-.19,-.034,.083,.125,.085,6),n.surface(32,42,7,(e,t)=>{let i=(t-.5)*Yh,s=$h(0,ii(i))**.61;return[mi(e)*.126*s,mi(i)*.143-.017,-.142*ii(e)*s-.012-.008*t,Xh(1,.54+.67*t)]});for(let e of[-1,1])n.oval(e*.188,-.246,-.015,.082,.08,.096,5),n.oval(e*.116,-.021,.001,.012,.029,.028,6),n.oval(e*.122,-.021,.001,.009,.014,.014,3),n.rings([[e*.152,-.211,.002,.039,.011],[e*.14,-.225,.067,.039,.014],[e*.094,-.368,.083,.039,.079],[e*.068,-.533,.066,.029,.052]],4);return n.build()}function vp(n){let e=new xa;return e.surface(27,16,5,(t,i)=>{let s=n?.076-.015*i:.063-.024*i,r=.003*(.63*mi(i*61+ii(t))+.46*ii(i*25+mi(t*2))),a=(s+r)*Xh(1,.34+i*7,.43+(1-i)*9);return[ii(t)*a,mi(t)*a,i,Xh(1,.63+i*2,1.21-.48*i)]}),e.build()}function bp(n,e,t,i,s,r){let a=ue(...t),o=lt(s,qb,jb,{paint:r}),c=(y,b)=>dt(y,b,o,!1,!1,3),l=[.167,.17,.171,.178,.177][i],h=c(n,$b()),u=c(e,Xb(l));h.position.copy(a).add(ue(0,0,-.076));let d=vp(!0),f=vp(!1),m=[-1,1].map(y=>({upper:c(n,d),lower:c(n,f),s:y,socket:a.clone().add(ue(y*.195,-.242,-.074)),offset:ue(y*(l+.022),-.039,-.085),wrist:ue(),elbow:ue()})),x=ue(0,0,1),g=ue(),p=ue();function v(y,b,_){g.subVectors(_,b),y.scale.z=g.length(),y.position.copy(b),y.quaternion.setFromUnitVectors(x,g.normalize())}return{update(y){h.visible=!y;for(let b of m){let{upper:_,lower:S,s:E,socket:k,offset:T,wrist:w,elbow:C}=b;w.copy(T).applyQuaternion(e.quaternion).add(e.position),g.subVectors(w,k);let U=$h(.001,g.length());g.normalize(),p.set(E*.41,-1,-.12),p.addScaledVector(g,-g.dot(p)).normalize();let D=Hb($h(.009,.289*.289-.25*U*U));C.lerpVectors(k,w,.48).addScaledVector(p,D*.8),v(_,k,C),v(S,C,w),_.visible=!y}},dispose(){for(let y of[h.geometry,u.geometry,d,f])y.dispose();o.dispose()}}}var Lc=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:W:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:S86qdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz1jjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz1jjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:jjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z1jjjb8AazazcjdfaAcufad2fadz1jjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;G9Mqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:SPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbdnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:oDllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgkpklbaiakpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),y=0;y<p.length;++y){var b=p.charCodeAt(y);v[y]=b>96?b-97:b>64?b-39:b+4}for(var _=0,y=0;y<p.length;++y)v[_++]=v[y]<60?i[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,_)}function c(p,v,y,b,_,S,E){var k=p.exports.sbrk,T=b+3&-4,w=k(T*_),C=k(S.length),U=new Uint8Array(p.exports.memory.buffer);U.set(S,C);var D=v(w,b,_,C,S.length);if(D==0&&E&&E(w,T,_),y.set(U.subarray(w,w+b*_)),k(w-k(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(y){var b=y.data;v.pending-=b.count,v.requests[b.id][b.action](b.value),delete v.requests[b.id]},v}function m(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([v],{type:"text/javascript"}),b=URL.createObjectURL(y),_=u.length;_<p;++_)u[_]=f(b);for(var _=p;_<u.length;++_)u[_].object.postMessage({});u.length=p,URL.revokeObjectURL(b)}function x(p,v,y,b,_){for(var S=u[0],E=1;E<u.length;++E)u[E].pending<S.pending&&(S=u[E]);return new Promise(function(k,T){var w=new Uint8Array(y),C=++d;S.pending+=p,S.requests[C]={resolve:k,reject:T},S.object.postMessage({id:C,count:p,size:v,source:w,mode:b,filter:_},[w.buffer])})}function g(p){var v=p.data;if(!v.id)return self.close();self.ready.then(function(y){try{var b=new Uint8Array(v.count*v.size);c(y,y.exports[v.mode],b,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:b},[b.buffer])}catch(_){self.postMessage({id:v.id,count:v.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,v,y,b,_){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,y,b,r.exports[l[_]])},decodeIndexBuffer:function(p,v,y,b){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,y,b)},decodeIndexSequence:function(p,v,y,b){c(r,r.exports.meshopt_decodeIndexSequence,p,v,y,b)},decodeGltfBuffer:function(p,v,y,b,_,S){c(r,r.exports[h[_]],p,v,y,b,r.exports[l[S]])},decodeGltfBufferAsync:function(p,v,y,b,_){return u.length>0?x(p,v,y,h[b],l[_]):a.then(function(){var S=new Uint8Array(p*v);return c(r,r.exports[h[b]],S,p,v,y,r.exports[l[_]]),S})}}})();var Bi=[{name:"Altair R",shape:["Supercar","Supercar"],color:16777215,seat:[.345,.954,-.011],length:4.45,axle:2.64,tyre:.34,pitch:1.04,cyl:10},{name:"Aster 6",shape:["Coupé sport","Sport coupe"],color:16777215,seat:[.34,1.04,-.14],length:4.36,axle:2.46,tyre:.344,pitch:.93,cyl:6},{name:"Vesper GT",shape:["Grand tourisme","Grand tourer"],color:16777215,seat:[.35,1.057,-.38],length:4.86,axle:2.8,tyre:.356,pitch:1.11,cyl:12},{name:"Tornado V8",shape:["Muscle car","Muscle coupe"],color:16777215,seat:[.33,1.118,-.18],length:4.88,axle:2.78,tyre:.346,pitch:.79,cyl:8},{name:"Orion S",shape:["Berline sport","Sport sedan"],color:16777215,seat:[.354,1.18,.023],length:4.82,axle:2.75,tyre:.342,pitch:.89,cyl:6}],Vi=[["#e94917","Cuivre solaire","Solar copper"],["#1268d2","Bleu royal","Royal blue"],["#e3e7e3","Blanc nacré","Pearl white"],["#a10828","Rubis","Ruby"],["#14ad97","Lagune","Lagoon"],["#f5b11c","Safran","Saffron"],["#252933","Graphite","Graphite"],["#955ed5","Améthyste","Amethyst"]],Yb=[[16777215,.17,.48],[594459,.068,.25],[9808845,.065,.1],[11338260,.095,.24],[9900044,.26,.1],[14613247,.19,.3],[1119516,.16,.28],[527379,.29,.12],[16118510,.11,1],[16777215,.028,.97],[11580342,.245,.88],[7961731,.29,.74],[2698546,.23,.69],[4802900,.34,.81],[16295959,.3,.28],[15080460,.32,.27],[10724772,.39,.87],[16777215,.38,.28],[16186111,.2,.08],[6317677,.35,.5],[11974847,.27,.68],[5462114,.255,.47],[2631466,.89,.02],[2632237,.81,.01],[2631473,.76,.02],[3224118,.57,.01],[2959400,.65,.025],[3683640,.6,0],[2829361,.82,0],[9576988,.62,.01],[11432519,.61,.006],[15255206,.51,.02],[7366239,.37,.88],[9440534,.27,.28],[3736075,.32,.18],[856343,.185,.3],[13686239,.12,.66],[16738588,.18,.21],[7356709,.2,.18],[1184795,.73,.01],[2500401,.64,.12],[526859,.85,.02],[1581098,.34,.42]],yp=`
 varying vec3 vP,vN,vLocal;varying vec4 fx;
 attribute vec4 finish;
 void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   vP=p.xyz;vLocal=position;vN=mat3(modelMatrix)*normal;
   fx=finish;
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,_p=Lt+`
 varying vec3 vP,vN,vLocal;varying vec4 fx;
 uniform sampler2D details,dashMap,rearView;
 uniform float reduced,rearReady;
 uniform samplerCube localEnv;
 uniform vec3 paint;
 uniform float stopLight,ghost,driver,modelIndex,low,livery;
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
 vec4 beads(vec2 metres,vec3 N,vec3 V){
   float t=lightClock*(1.-reduced);
   vec2 st=metres*51.;
   vec2 cell=floor(st);
   float a=rng(cell),b=rng(cell+37.);
   float age=fract(t*(.36+a*.19)+b);
   float r=(.029+.116*a*a)*smoothstep(0.,.21,age)*(1.-smoothstep(.77,1.,age));
   vec2 q=fract(st)-vec2(.2+.6*b,.29+.36*a);
   q.y+=(.27-speed*.0053)*age;
   q.x-=metres.x*speed*.002*age;
   q.y*=.82;
   float l=length(q);
   if(l>r+.025||r<.008||a<.32)return vec4(0.);
   float h=1.-smoothstep(r-.018,r+.025,l);
   vec3 tangent=normalize(cross(N,focusR));
   vec3 normal=normalize(N+(focusR*q.x+tangent*q.y)*(.81/max(.01,r)));
   vec3 env=textureLod(localEnv,reflect(-V,normal),2.05).rgb;
   float gleam=pow(SAT(dot(normal,normalize(-focusF+vec3(0.,.6,0.)+V))),36.);
   vec3 lit=env*.78+vec3(.58,.8,1.)*gleam*1.6;
   float edge=SAT(l/max(.01,r));
   return vec4(lit,h*(.12+edge*.49));
 }
 void main(){
   int i=int(floor(fx.z+.5));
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
     vec2 surface=vLocal.xy+vec2(.17,-.41)*vLocal.z;
     vec4 bead=beads(surface,N,V);
     if(bead.a<.01)discard;
     bead.a*=.54+.35*smoothstep(.04,.31,abs(surface.x-.42));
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
    lit+=inside*instrument*(vec3(.019,.084,.116)*(.046+.36*night)+skylight*albedo*.21)*(.56+.44*ao);
    lit+=inside*sunlight*.018*albedo*max(0.,dot(N,sun));
   }
   lit+=emission;
   if(ghost>.01){lit=mix(vec3(.03,.46,.58),vec3(.6,1.4,1.7),fres);alpha=.18+.39*fres;}
   gl_FragColor=vec4(fogged(lit,vP),alpha);
 }`;async function Sp(n,e=!1){let t=await fetch(ls("car"+n+(e?"-r":"")+".bin"));if(!t.ok||!t.body)throw Error("Missing model "+n);let[i]=await Promise.all([new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),Lc.ready]),s=new DataView(i).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,s))),a=4+s,o=r.submeshes.map(({g:c,i:l,v:h,vs:u,is:d})=>{let f=new Uint8Array(h*20),m=new Uint8Array(l*4);Lc.decodeVertexBuffer(f,h,20,new Uint8Array(i,a,u)),a+=u,Lc.decodeIndexBuffer(m,l,4,new Uint8Array(i,a,d)),a+=d;let x=new Float32Array(h*3),g=new Int16Array(h*3),p=new Float32Array(h*4),v=new Int16Array(f.buffer);for(let b=0;b<h;b++){for(let _=0;_<3;_++)x[b*3+_]=v[b*10+_]*1e-4,g[b*3+_]=v[b*10+3+_];p[b*4]=v[b*10+6]/512,p[b*4+1]=v[b*10+7]/512,p[b*4+2]=f[b*20+16],p[b*4+3]=f[b*20+17]/255}let y=new Tt;return y.setAttribute("position",new Ct(x,3)),y.setAttribute("normal",new Ct(g,3,!0)),y.setAttribute("finish",new Ct(p,4)),y.setIndex(new Ct(new Uint32Array(m.buffer),1)),y.computeBoundingSphere(),{geo:y,g:c}});return{meta:r,models:o,lite:e,dispose(){for(let c of o)c.geo.dispose()}}}var Kb=`varying vec2 v;
void main(){
 v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Jb=`varying vec2 v;uniform float height;
void main(){
 vec2 d=max(abs(v)-vec2(.195,.22),vec2(0.));
 float a=exp(-dot(d,d)*65.)*.85;
 gl_FragColor=vec4(.001,.002,.004,a*exp(-height*.64));
}`,Zb=[[.59,.712,-2.16],[.725,.758,-2.145],[.686,.782,-2.306],[.71,.872,-2.382],[.72,.88,-2.32]],Qb=[[.67,.556,1.792],[.616,.662,1.819],[.609,.647,2.155],[.594,.72,2.398],[.62,.655,2.156]],wp=`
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
`,Mp=`varying vec2 tc;varying float see;
 uniform float stopLight,night,front;
 void main(){
  float d=length(tc);
  float s=exp(-abs(tc.y)*60.-abs(tc.x)*9.);
  float a=pow(max(0.,1.-d*2.),3.)*.63+.75*s;
  vec3 color=vec3(2.,.044,.008)*a*(.21+stopLight*1.7+night*.4);
  if(front>.5)color=vec3(.69,.85,1.)*night*(.66*a+.46*s);
  gl_FragColor=vec4(see*color,1.);
 }`;function Fc(n,e,t,i,s=!1){let{meta:r,models:a,lite:o}=n,c=[],l=[];for(let[T,w,C]of Yb){let U=new nt(T);c.push(new mt(U.r,U.g,U.b,w)),l.push(C)}let h={details:ae(t.interior),paint:ae(new nt(i)),stopLight:ae(0),driver:ae(0),modelIndex:ae(r.model),low:ae(Number(o)),ghost:ae(Number(s)),swatches:ae(c),metallic:ae(l),livery:ae(0)},u=lt(e,yp,_p,h,{side:Bt,transparent:s,depthWrite:!s,forceSinglePass:!0}),d=lt(e,yp,_p,h,{side:Bt,transparent:!0,depthWrite:!1,forceSinglePass:!0}),f=new In,m=new In,x=[],g=[];f.add(m);let p;for(let T of r.nodes){let w=new In;w.position.fromArray(T.t),w.quaternion.fromArray(T.q);let C=w;T.n.startsWith("Wheel")?(g.push(w),C=new In,w.add(C),x.push(C),f.add(w)):(T.n==="Steering_Wheel"&&(p=w),m.add(w));for(let U of T.p){let{geo:D,g:O}=a[U],F=dt(C,D,O?d:u,!s&&!O,!1);s||F.layers.enable(3),F.renderOrder=O+1}}let v=lt({},Kb,Jb,{height:ae(0)},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),y=new Ut(new pn(3.55,7.3),v);y.rotation.x=-Math.PI*.5,y.visible=!s;let b=[];if(!s){let[T,w,C]=Zb[r.model],U=lt({},wp,Mp,{strength:ae(1),front:ae(0),stopLight:h.stopLight,night:e.night},{transparent:!0,blending:cs,depthWrite:!1,side:Hn});for(let D of[-1,1]){let O=new pn(1,1);O.getAttribute("position").array.fill(0);let F=dt(m,O,U,!1,!1);F.frustumCulled=!1,F.position.set(T*D,w,C-.03),F.renderOrder=5,b.push(F)}if(e.region.value===2){let D=lt({},wp,Mp,{strength:ae(1.57),front:ae(1),stopLight:h.stopLight,night:e.night},{transparent:!0,blending:cs,depthWrite:!1,side:Hn}),[O,F,A]=Qb[r.model];for(let V of[-1,1]){let P=new pn(1,1);P.getAttribute("position").array.fill(0);let z=dt(m,P,D,!1,!1);z.frustumCulled=!1,z.position.set(O*V,F,A),z.renderOrder=5,b.push(z)}}}let _=new In;_.add(f,y);let S=Bi[r.model],E=p?.quaternion.clone(),k=p&&!s?bp(m,p,S.seat,r.model,e,h.paint):null;return{root:f,body:m,container:_,footprint:y,uniforms:h,spec:S,index:r.model,tune({wheelAngle:T=0,spin:w=0,lean:C=0,dive:U=0,stroke:D=0,brake:O=0,air:F=0,pov:A=!1}={}){m.rotation.z=C,m.rotation.x=U,m.position.y=D,x.forEach((V,P)=>{V.rotation.x=w*(P%2?-1:1),g[P].rotation.set(0,(P%2?Math.PI:0)-(P<2?T:0),0)}),p&&p.quaternion.copy(E).multiply(new ei().setFromAxisAngle(ue(0,0,1),T*3.4)),k?.update(A),h.stopLight.value=O,h.driver.value=Number(A),v.uniforms.height.value=F,y.visible=!s&&F<3},dispose(){_.removeFromParent(),k?.dispose(),u.dispose(),d.dispose(),y.geometry.dispose(),v.dispose(),b.forEach(T=>T.geometry.dispose()),b[0]?.material.dispose(),b[2]?.material.dispose()}}}var{min:eT,max:tT,round:va,floor:ey,abs:ty}=Math,Tp={left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",start:"M4 12h16M13 5l7 7-7 7",race:"M5 22V3m0 1C10 0 15 7 21 3v11c-6 4-11-3-16 1m5-12v10m6-9v10m-11-5c5-4 10 3 16-1",time:"M11 1h3m-1.5 0v3M5 5L3 3m9 2a8.6 8.6 0 1 1-1 0zM12 14l4-5",cup:"M7 3h10v6a5 5 0 1 1-10 0zM7 5H3c0 3 0 6 4 6m10-6h4c0 3 0 6-4 6m-5 3v5m-5 2h10",car:"M3 16v4m18-4v4M2 16V11l3-6h14l3 6v5zM2 10h20M6 13h2m8 0h2",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",settings:"M3 6h4m4 0h10M3 18h10m4 0h4M7 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m6 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 12h11m4 0h3m-7 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0",camera:"M2 20V7h5l2-3h6l2 3h5v13zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",view:"M3 5h12v14H3zM15 10l6-3v10l-6-3",close:"M5 5l14 14m0-14L5 19",help:"M9 9a3 3 0 1 1 5 2.2l-2 2v1M12 17v.2M12 2a10 10 0 1 0 .1 0",info:"M12 12v5m0-10v.2M12 2a10 10 0 1 0 .1 0",download:"M4 16v5h16v-5M12 3v13m-5-5 5 5 5-5",reset:"M4 4v6h6M4 10a8.5 8.5 0 1 1 2 8",plus:"M4 12h16M12 4v16",minus:"M4 12h16",pause:"M8 5v14m8-14v14",play:"M6 3l14 9-14 9z",replay:"M3 8V3m0 5h5m-5 0a10 10 0 1 1 1 10m6-11 7 5-7 5z",ghost:"M4 20V10a8 8 0 1 1 16 0v10l-4-3-4 3-4-3zM9 9v1m6-1v1",gates:"M6 21V4h12v17M3 21h6m6 0h6M6 8h12",check:"M4 13l5 5L20 6",bend:"M5 21v-8a5 5 0 0 1 5-5h10M14 2l6 6-6 6",jump:"M2 19h20M3 17l8-6M6 12l6-4 5 2M17 5l3 5-5 3",route:"M4 20l5-16m11 16L15 4m-3 15v-4m0-4V9m0-4V4",pencil:"M4 16L17 3l4 4-13 13H4zM14 6l4 4",save:"M3 4h15l3 3v13H3zM7 4v6h9V4M7 20v-6h10v6",wheel:"M12 2a10 10 0 1 0 .1 0M3 10h18m-12 0 3 12 3-12",sound:"M4 9h4l5-5v16l-5-5H4zM17 8q4 4 0 8m2-11q7 7 0 14",mute:"M4 9h4l5-5v16l-5-5H4zM17 10l5 5m0-5-5 5",home:"M2 10l10-8 10 8M5 8v13h14V8m-9 13v-8h4v8",expand:"M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7"};function Pt(n){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n==="pause"?4:2}" stroke-linecap="round" stroke-linejoin="round"><path d="${Tp[n]||Tp.right}"/></svg>`}function Xt(n,e,t="",i=""){return`<button type="button" class="${t}" data-cr="${n}" ${i}>${e}</button>`}var Dt=(n,e,t,i="")=>Xt(n,Pt(e),"vx-circle "+i,`aria-label="${t}" title="${t}"`);function Tn(n,e=3){if(!Number.isFinite(n))return"—";let t=Math.round(n*10**e),i=Math.floor(t/10**e);return(i>=60?ey(i/60)+":":"")+String(i%60).padStart(2,"0")+"."+String(t%10**e).padStart(e,"0")}var _a=n=>String(n).padStart(2,"0"),Jh=[["Alpes","Alps"],["Canyon","Canyon"],["Baie","Bay"],["Volcan","Volcano"]],ba=[["Club","Club"],["Sport","Sport"],["Pro","Pro"]],ny=[["Alpes · Aurore","Alps · Dawn"],["Canyon · Soleil bas","Canyon · Low sun"],["Baie · Nuit de pluie","Bay · Rainy night"],["Volcan · Crépuscule","Volcano · Dusk"]],iy=[["Découverte","Easy"],["Technique","Technical"],["Expert","Expert"]],sy={race:["Course","Race"],cup:["Coupe","Cup"],time:["Chrono","Time trial"]},ry=[["Or","Gold"],["Argent","Silver"],["Bronze","Bronze"]];function ya(n,e){return n?e?n+(["","st","nd","rd"][n]||"th"):n+(n===1?"er":"e"):"—"}var Nc='<div class="vx-logo"><i></i><span>Chrono <b>Rush</b></span></div>',Uc=(n,e,t)=>Xt(n,e,"vx-tab"+(t?" is-on":""),`aria-pressed="${t}"`),jn=(n,e,t="start",i="")=>Xt(n,`<span>${e}</span>${Pt(t)}`,"vx-primary "+i),Gi=(n,e,t)=>Xt(n,(t?Pt(t):"")+e,"vx-outline"),ay=(n,e)=>'<i class="vx-difficulty">'+Array.from({length:3},(t,i)=>"<b"+(n>=i?' class="vx-lit"':"")+"></b>").join("")+"</i>";var Ep=(n,e)=>n.single?n.best?.best?Tn(n.best.best):"—":n.result.place?ya(n.result.place,e)+" · "+Tn(n.result.time):"—";var Ap=(n,e)=>e?n:n.replace(".",","),Rp=(n,e)=>Ap((n.total/1e3).toFixed(2),e)+" km",oy=(n,e)=>`<span>${Rp(n,e)}</span><i></i><span>${n.bends.length} ${e?"turns":"virages"}</span><i></i><span>${n.jumps.length} ${e?"jumps":"sauts"}</span>`;function cy(n,e,t){let[i,s,r]=Vi[n],a=e?r:s;return Xt("paint/"+n,"<i></i>","vx-color",`aria-label="${a}" title="${a}" style="--swatch:${i}" aria-pressed="${t===n}"`)}function Cp(n,e){return'<div class="vx-paints">'+Vi.map((t,i)=>cy(i,e,n.color)).join("")+"</div>"}function ly(n,e,t=!0){let i=Bi[n.driver];return`<div class="vx-cardata"><div class="vx-carhead">${Dt("car/-1","left",e?"Previous car":"Voiture précédente")}${Xt("custom",`<small>${i.shape[e]} · ${_a(n.driver+1)} / 05</small><strong>${i.name} ${Pt("pencil")}</strong>`,"vx-carname")}${Dt("car/1","right",e?"Next car":"Voiture suivante")}</div>
 ${t?Cp(n,e):""}</div>`}function hy(n,e){let t=Math.min(...n.wx.subarray(0,n.total)),i=Math.max(...n.wx.subarray(0,n.total)),s=Math.min(...n.wz.subarray(0,n.total)),r=Math.max(...n.wz.subarray(0,n.total)),a=Math.min(227/(i-t),110/(r-s)),o=f=>[125+(n.wx[f]-(t+i)/2)*a,64-(n.wz[f]-(s+r)/2)*a].map(m=>m.toFixed(2)),c="";for(let f=0;f<n.total;f+=6)c+=(f?"L":"M")+o(f).join(",");c+="L"+o(n.total).join(",");let[l,h]=o(0),[u,d]=o(n.total);return`<svg class="vx-plot" viewBox="0 0 250 128" aria-label="${e?"Circuit map":"Tracé du circuit"}"><path fill="none" d="${c}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>${n.pads.map(f=>{let[m,x]=o(f.pos);return`<circle cx="${m}" cy="${x}" r="2.64" fill="var(--sun)"/>`}).join("")}<circle cx="${l}" cy="${h}" r="5" fill="#121c2c" stroke="white" stroke-width="2"/><circle cx="${u}" cy="${d}" r="5" fill="var(--sun)"/></svg>`}function dy(n,e=!1){let{en:t}=n;return`<div class="vx-top">${e?Xt("back",Pt("left")+(t?"Back":"Retour"),"vx-outline"):Nc}
 <div class="vx-tools">${Dt("photo","camera",t?"Photo mode":"Mode photo")}${Dt("help","help",t?"Controls":"Commandes")}${Dt("options","settings",t?"Settings":"Réglages")}</div></div>`}function Pp(n){let{h:e,en:t}=n,{opts:i,t:s}=e,r=(v,y)=>t?y:v,a=i.mode==="cup",o=i.mode==="time",c=a?r("Coupe","Cup")+" · "+Jh[s.world][t]+" &nbsp; "+(e.round+1)+" / 3":ny[s.world][t],l=`<div class="vx-modes">${Object.entries(sy).map(([v,y])=>Uc("mode/"+v,Pt(v)+y[t],i.mode===v)).join("")}</div>`,h="";o?h=`<div class="vx-medals">${s.spec.medals.map((v,y)=>`<span><b data-medal="${y}"></b>${v} s</span>`).join("")}</div>`:h=`<div class="vx-rivals">${Pt(a?"cup":"race")}${r("5 adversaires","5 rivals")} <i></i>${Xt("level",ba[i.tier][t]+Pt("right"),"vx-level",`aria-label="${r("Niveau des pilotes","Rival level")} · ${ba[i.tier][t]}"`)}</div>`;let u=s.spec.name[t],d=e.duel?r("Lancer le défi","Race challenge"):a?e.round?r("Manche ","Round ")+(e.round+1):r("Lancer la coupe","Start cup"):r("Départ","Start"),f=e.checkpoint,m=f?Dt("start","reset",r("Nouvelle course","New race"),"vx-restart"):"",x=f?jn("continue",r("Reprendre","Continue"),"play","cr-primary"):jn("start",d,"start","cr-primary"),g=e.duel?"":Gi("routes",a?r("Coupes","Cups"):r("Circuits","Tracks"),"grid"),p=f?`<div class="vx-record">${Pt("save")} ${Bi[f.options.driver].name} · ${Tn(f.list[0].clock,1)} s</div>`:e.duel?"":o?`<div class="vx-record">${r("Record","Best")} &nbsp; ${Ep(e,t)} ${Xt("ghost",Pt("ghost")+(e.ghost?r("Actif","On"):r("Inactif","Off")),"vx-ghost",`aria-pressed="${e.ghost}"`)}</div>`:a&&e.cup.rounds.length?Xt("standings",Pt("cup")+r("Classement de la coupe","Cup standings"),"vx-tablelink"):e.result.place?`<div class="vx-record">${r("Meilleur résultat","Best result")} &nbsp; ${Ep(e,t)}</div>`:"";return`<div class="vx-lobby">${dy(n)}
 <div class="vx-launcher">
 ${e.duel?'<div class="vx-challenge">'+Pt("cup")+r("Défi entre amis","Friend challenge")+"</div>":l}
 <div class="vx-heading">
 <div class="vx-eyebrow">${c}${a?"":"<span> "+_a(s.index+1)+" / 12</span>"}</div>
 <h1 class="vx-trackname${u.length>13?" vx-long":""}">${u}</h1>
 <div class="vx-line">${oy(s,t)}</div>
 </div>
 ${h}
 <div class="vx-cta">${x}${g}${m}</div>${p}
 </div>
 <div class="vx-paintbar">${ly(i,t)}</div>
 <div class="vx-footer">${Xt("custom",Pt("car")+r("Garage","Garage"),"vx-footlink")}${Xt("credits",Pt("info")+r("Crédits","Credits"),"vx-footlink")}
 <span class="vx-hints">${i.auto||o?r("Accélération automatique","Auto acceleration"):r("Accélère avec ↑","Press ↑ to accelerate")}</span></div>
 </div>`}function Hi(n,e,t="",i="",s="back",r=0){return`<div class="vx-veil ${i}"><div class="vx-pane"><header class="vx-panehead"><h2>${n}</h2>${Dt(s,"close",r?"Close":"Fermer")}</header><div class="vx-flow">${e}</div>${t?"<footer>"+t+"</footer>":""}</div></div>`}function Er(n,e,t,i){return`<div class="vx-selectrow"><div>${n}</div><div class="vx-pills">${t.map((s,r)=>Uc(e+"/"+r,s,r===i)).join("")}</div></div>`}function kp(n){let{h:e,en:t}=n,i=e.opts,s=Bi[i.driver],r=Ra[i.driver],a=(l,h)=>t?h:l,o=(l,h,u)=>`<div class="vx-spec"><span>${l}</span><strong>${h}</strong><i><b style="width:${va(u*100)}%"></b></i></div>`,c=`<div class="vx-carhead">${Dt("car/-1","left",a("Précédente","Previous"))}<div class="vx-carname"><small>${s.shape[t]} · ${_a(i.driver+1)} / 05</small><strong>${s.name}</strong></div>${Dt("car/1","right",a("Suivante","Next"))}</div>
 <div class="vx-specs">
 ${o(a("Vitesse de pointe","Top speed"),va(r.top*3.6)+" km/h",(r.top-43)/17)}
 ${o(a("Avec turbo","With boost"),va(r.nitro*3.6)+" km/h",(r.nitro-63)/16)}
 ${o("0 – 100 km/h",Ap((27.78/r.power).toFixed(2),t)+" s",(r.power-14)/7.6)}
 ${o(a("Adhérence","Grip"),va(100*r.grip/35)+"/100",(r.grip-22)/12.6)}
 </div>
 <div class="vx-palette"><span>${Vi[i.color][1+t]}</span>${Cp(i,t)}</div>
 ${Er(a("Bande de course","Racing stripe"),"stripe",[a("Aucune","None"),a("Blanche","White"),a("Noire","Black")],i.stripe)}
 <p>${a("Fais glisser la voiture pour tourner autour. En chrono et en défi, toutes les voitures ont les mêmes performances.","Drag to orbit the car. All cars share the same performance in time trials and challenges.")}</p>`;return Hi("Garage",c,jn("back",a("Prêt","Ready"),"check"),"vx-side vx-garage","back",t)}function Ip(n){let{h:e,en:t}=n,{opts:i,t:s}=e,r=(u,d)=>t?d:u,a=i.mode==="cup",o=n.area??s.world,c=Jh.map(([u,d],f)=>Xt("region/"+f,`<img src="${ls("region"+f+".webp")}" alt=""><b>${t?d:u}</b>`,"vx-scape",`aria-pressed="${f===o}"`)).join(""),l=Array.from({length:3},(u,d)=>{let f=o*3+d,m=ps(f),x=e.records[f]?.best,g=e.ranks[f][i.tier],p=e.cups[o][i.tier].rounds,v=e.slotAt(f)?Pt("save"):a?p[d]?ya(p[d].findIndex(_=>_.id===0)+1,t):"—":e.single?x?Tn(x):"—":g.place?ya(g.place,t):"—",y=a?d===p.length%3:s.index===f,b=`<em>${_a(f+1)}</em><div><b>${m.spec.name[t]}</b><span>${ay(d)}${iy[d][t]} · ${Rp(m,t)}</span></div>${hy(m,t)}<strong>${v}</strong>${a?"":Pt("right")}`;return a?`<div class="vx-tr ${y?"is-on":""}">${b}</div>`:Xt("track/"+f,b,"vx-tr"+(y?" is-on":""),`aria-pressed="${y}"`)}).join(""),h="";if(a){let u=e.cups[o][i.tier],d=u.rounds.length>0&&u.rounds.length<3?r("Reprendre la coupe","Continue cup"):r("Choisir cette coupe","Select this cup");h=`<p>${r("Trois courses. Les six places rapportent 15, 11, 8, 6, 4 et 2 points.","Three races. Finish positions award 15, 11, 8, 6, 4 and 2 points.")}</p>${jn("track/"+o*3,d)}`}return Hi(a?r("Coupes","Cups"):r("Circuits","Tracks"),`<div class="vx-areas">${c}</div><div class="vx-tracks">${l}</div>`,h,"vx-catalog","back",t)}function Zh(n,e=!1){let{h:t,en:i}=n,s=t.opts,r=(h,u)=>i?u:h,a=Er(r("Niveau des adversaires","Rival level"),"tier",ba.map(h=>h[i]),s.tier),o=(h,u,d)=>Er(h,u,[r("Non","Off"),r("Oui","On")],+d),c=`<p>${r("Club laisse plus de marge dans les virages. En Sport, les pilotes défendent leur place et cherchent les turbos. En Pro, ils freinent plus tard et anticipent les ouvertures.","Club gives you more room through corners. Sport drivers hold their line and chase boosts. Pro drivers brake later and anticipate gaps.")}</p>`;if(e)return Hi(r("Adversaires","Rivals"),a+c,jn("back","OK","check"),"vx-side","back",i);let l=`${t.single||n.state!=="lobby"?"":a}
 ${t.single?"":Er(r("Aide à la direction","Steering assist"),"assist",[r("Libre","Off"),r("Légère","Light"),r("Forte","Strong")],s.assist)}
 ${t.single?"":o(r("Accélération automatique","Auto acceleration"),"auto",s.auto)}
 ${Er(r("Caméra","Camera"),"view",Tr.map(h=>h[i]),s.view)}
 ${o(r("Indications de virages","Turn guidance"),"guide",s.guide)}
 ${t.single?"":o(r("Noms des adversaires","Rival names"),"labels",s.labels)}
 ${Er(r("Graphismes","Graphics"),"quality",["Auto",r("Fluide","Fast"),r("Équilibré","Balanced"),r("Haute","High"),"Ultra"],s.quality+1)}
 ${o(r("Mouvements réduits","Reduced motion"),"reduced",s.reduced)}
 <div class="vx-res">${n.stage.canvas.width} × ${n.stage.canvas.height} &nbsp;·&nbsp; ${n.fps?va(n.fps)+" FPS":"WebGL 2"}</div>`;return Hi(r("Réglages","Settings"),l,jn("back",r("Valider","Done"),"check"),"vx-side vx-options","back",i)}function Dp(n){let{en:e,h:t}=n,i=(r,a)=>e?a:r,s=(r,a,o)=>`<div><kbd>${r}</kbd><span>${i(a,o)}</span></div>`;return Hi(i("Au volant","Controls"),`<div class="vx-help">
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
 <p>${i("Sur mobile, dirige avec le pouce gauche et freine à droite. Manette standard, stick gauche, LT pour freiner, RT pour accélérer, Y pour changer de vue et Start pour la pause.","On touchscreens, steer on the left and brake on the right. On a standard controller use the left stick, LT to brake, RT to accelerate, Y for camera and Start for pause.")}</p>
 <p>${i("Vise les chevrons jaunes pour le turbo. Garde ta vitesse sur les rampes bleues. Derrière une voiture, profite de son aspiration avant de déboîter.","Hit gold arrows to boost and take blue ramps at speed. Slipstream behind a car before you pull out to pass.")}</p>
 <p>${i("Le mode Chrono est celui des records du club et des défis. Les coupes et les courses gardent un classement local.","Time Trial counts towards club records and challenges. Cups and races keep local standings.")}</p></div>`,jn("back",i("Compris","Got it"),"check"),"vx-reference","back",e)}function Lp(n){let{en:e}=n,t=(s,r)=>e?r:s,i=(s,r)=>`<a href="${s}" target="_blank" rel="noopener noreferrer">${r} ↗</a>`;return Hi(t("Crédits","Credits"),`<div class="vx-help">${Nc}<p>${t("Simulation, tracés, décors et réalisation pour Pranarta.","Simulation, courses, scenery and direction for Pranarta.")}</p>
 <h3>${t("Voitures","Cars")}</h3>
 <p>${i("https://vinish.dev/free-3d-models/realistic-cars","Vinish.dev")} · ${i("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0")}<br>Mid-Engine Supercar, Rear-Engine Sports Coupe, Grand Tourer, Muscle Coupe, Sport Sedan.</p>
 <p>${t("Adaptations du maillage et des matériaux, occlusion ambiante, livrées, écrans et éclairage temps réel.","Adapted meshes and materials, baked ambient occlusion, liveries, displays and real-time lighting.")}</p>
 <h3>${t("Ciels et matières","Skies and materials")}</h3>
 <p>${i("https://polyhaven.com/license","Poly Haven")} · CC0</p>
 <h3>${t("Technologie","Technology")}</h3><p>Three.js · meshoptimizer · Web Audio</p>
 <p>${i(ls("credits.txt"),t("Sources et licences","Sources and licences"))}</p></div>`,jn("back",t("Retour","Back"),"left"),"vx-reference","back",e)}function Fp(n){let{h:e,en:t,pack:i}=n,s=(a,o)=>t?o:a,r=i.player;return Hi("Pause",`<p class="vx-eyebrow">${e.t.spec.name[t]} · ${Tn(r.clock)}</p>
 <div class="vx-paused">
 ${jn("resume",s("Reprendre","Resume"),"play")}
 ${Gi("photo",s("Mode photo","Photo mode"),"camera")}
 ${Gi("retry",s("Recommencer","Restart"),"reset")}
 ${Gi("recover",s("Dernière porte","Last checkpoint"),"gates")}
 ${Gi("options",s("Réglages","Settings"),"settings")}
 ${Gi("help",s("Commandes","Controls"),"help")}
 ${Gi("lobby",s("Retour au garage","Return to garage"),"home")}
 </div>
 ${i.race&&e.checkpoint?`<p>${n.h.failed||n.api.temporary?s("Sauvegarde temporaire.","Temporary save."):s("Course enregistrée sur cet appareil.","Race saved on this device.")}</p>`:""}`,"","vx-side vx-pause","resume",t)}function Kh(n,e,t=!1,i=!0){let s="";for(let[r,a]of n.entries()){let o=t?a.pts+" pts":a.time?Tn(a.time):"—",c=t?a.firsts?"× "+a.firsts+" "+Pt("cup"):"":i?Bi[a.model].name:"";s+=`<li class="${a.id===0?"is-you":""}"><b>${_a(r+1)}</b><span>${a.id?Bs[a.id]:e?"You":"Toi"}</span><small>${c}</small><strong>${o}</strong></li>`}return'<ol class="vx-results">'+s+"</ol>"}function Up(n){let{en:e,h:t}=n;return Hi(e?"Standings":"Classement",`<div class="vx-eyebrow">${Jh[t.t.world][e]} · ${ba[t.opts.tier][e]} · ${t.cup.rounds.length} / 3</div>${Kh(t.cup.board,e,!0)}`,jn("back",e?"Back":"Retour","left"),"vx-side","back",e)}function Np(n){let{en:e,pack:t,h:i,report:s}=n,r=(g,p)=>e?p:g,a=t.player,o=t.track,c=t.mode==="cup",l=s.old>0?a.clock-s.old:0,h=t.race?s.won?r("Victoire","Victory"):ya(s.place,e)+" "+r("place","place"):s.best?r("Record","New best"):r("Arrivée","Finish");c&&s.over&&(h=s.cupPlace===1?r("Coupe gagnée","Cup victory"):r("Coupe · ","Cup · ")+ya(s.cupPlace,e));let u=s.best&&!i.duel?r("Record personnel","Personal best"):l?(l<0?"−":"+")+ty(l).toFixed(3)+" s":"",d=t.race?Kh(s.results,e):`<p class="vx-eyebrow">${a.medal>=0?ry[a.medal][e]+" &nbsp; ":""}${a.score.toLocaleString(e?"en-US":"fr-FR")} pts</p>
 <div class="vx-stats"><span>${a.pads} turbos</span><span>${a.falls} ${r("sorties","falls")}</span></div>`;c&&(d=`<div class="vx-modes">${Uc("table/0",r("Manche","Round")+" "+s.stage,!n.league)}${Uc("table/1",r("Classement","Standings"),n.league)}</div>${n.league?Kh(s.board,e,!0):d}`);let f=i.duel?"retry":c&&s.over?"lobby":"next",m=i.duel?r("Rejouer","Retry"):c&&s.over?r("Garage","Garage"):c?r("Manche suivante","Next round"):r("Piste suivante","Next track"),x=`<div class="vx-cta">${jn(f,m)}${!c&&!i.duel?Dt("retry","reset",r("Rejouer","Retry")):""}${Dt("replay","replay",r("Revoir la course","Watch replay"))}${Dt("photo","camera",r("Photo","Photo"))}</div>`;return Hi(h,`<div class="vx-eyebrow">${o.spec.name[e]}${t.race?" · "+ba[t.tier][e]:""}</div><div class="vx-resulttime">${Tn(a.clock)}<small>${u}</small></div>${d}
 ${i.failed?`<p>${r("Enregistrement impossible sur cet appareil.","Local save unavailable.")}</p>`:""}
 ${Xt("lobby",Pt("home")+r("Retour au garage","Back to garage"),"vx-tablelink")}`,x,"vx-side vx-end","lobby",e)}function zp(n){let{en:e}=n,t=(i,s)=>e?s:i;return`<div class="vx-picture"><div class="vx-top">${Xt("back",Pt("left")+t("Retour","Back"),"vx-outline")}${jn("savePhoto",t("Enregistrer","Save photo"),"download")}</div>
 <div class="vx-photofoot"><div class="vx-tools">${Dt("zoom/-1","minus",t("Dézoomer","Zoom out"))}${Dt("zoom/1","plus",t("Zoomer","Zoom in"))}${Dt("angle","reset",t("Centrer","Recenter"))}</div>
 <span>${t("Glisse pour tourner · Pince pour zoomer","Drag to orbit · Pinch to zoom")}</span>
 ${n.photoPack?Gi("follow",n.follow?Bs[n.follow]:t("Ma voiture","My car"),"car"):""}</div></div>`}function Op(n){let{en:e,replay:t}=n,i=(s,r)=>e?r:s;return`<div class="vx-picture"><div class="vx-top">${Xt("back",Pt("left")+i("Résultats","Results"),"vx-outline")}<div class="vx-tools">${Dt("camera","view",i("Caméra","Camera"))}${Dt("photo","camera",i("Mode photo","Photo mode"))}</div></div>
 <div class="vx-scrub">${Dt("freeze",n.frozen?"play":"pause",n.frozen?i("Lecture","Play"):"Pause")}
 <span class="vx-playhead">${Tn(n.at,1)}</span><input type="range" min="0" max="${t.duration}" step="0.00833" value="${n.at}" data-scrub aria-label="${i("Position","Playback position")}">
 ${Xt("rate",n.rate+"×","vx-rate")}${n.pack.race?Gi("follow",n.follow?Bs[n.follow]:i("Toi","You"),"car"):""}</div></div>`}var{abs:Bp,min:wa,max:zc,sin:uy,cos:fy,PI:Vp,round:Qh,floor:uT}=Math;function ds(n,e){n.textContent!==String(e)&&(n.textContent=String(e))}function Ar(n,e){n.hidden!==!!e&&(n.hidden=!!e)}function Gp(n){let e=(t,i)=>n?i:t;return`<div class="vx-hud" hidden>
 <div class="vx-bar"><i></i></div>
 <div class="vx-navi"><div class="vx-position"><strong>5</strong><span> / 6</span></div>
 <div class="vx-times"><strong>00.000</strong><span></span></div></div>
 <div class="vx-switches">${Dt("camera","view",e("Caméra","Camera")+" · V")}${Dt("recover","gates",e("Dernière porte","Last checkpoint")+" · C")}${Dt("pause","pause","Pause · P")}</div>
 <canvas class="vx-map" width="370" height="254" aria-hidden="true"></canvas>
 <div class="vx-next"><span></span><b></b></div>
 <div class="vx-event" role="status" hidden></div>
 <div class="vx-startlights" hidden></div>
 <div class="vx-nametags" aria-hidden="true">${Bs.slice(1).map(t=>'<div class="vx-tag" hidden><b></b>'+t+"</div>").join("")}</div>
 <div class="vx-tach"><div class="vx-hot"></div><div class="vx-digit"><b>0</b><div><em>N</em><span>km/h</span></div></div>
 <div class="vx-revs"><i></i></div></div>
 <div class="vx-pc"><span>← →</span> ${e("Tourner","Steer")} <span>↓</span> ${e("Frein","Brake")} <span>V</span> ${e("Caméra","Camera")} <span>B</span> ${e("Rétro","Look back")} <span>R</span> ${e("Repartir","Restart")}</div>
 <div class="vx-joy"></div>
 <div class="vx-pedals">
 <button class="vx-brake" type="button" aria-label="${e("Freiner","Brake")}"><i></i><b>${e("Frein","Brake")}</b></button>
 <button class="vx-gas" type="button" aria-label="${e("Accélérer","Throttle")}"><i></i><b>${e("Gaz","Gas")}</b></button>
 </div>
 <button type="button" class="vx-glance" aria-label="${e("Rétroviseur","Look back")}">${Pt("view")}</button>
 </div>`}function py(n){let e=document.createElement("canvas"),t=e.width=370,i=e.height=254,s=e.getContext("2d"),r=wa(...n.wx.subarray(0,n.total)),a=zc(...n.wx.subarray(0,n.total)),o=wa(...n.wz.subarray(0,n.total)),c=zc(...n.wz.subarray(0,n.total)),l=wa((t-60)/(a-r+1),(i-45)/(c-o+1));function h(u,d=0){let f=Oe(n.heading,u);return[t/2+(Oe(n.wx,u)+fy(f)*d-(r+a)*.5)*l,i/2-(Oe(n.wz,u)-uy(f)*d-(o+c)*.5)*l]}s.lineJoin=s.lineCap="round";for(let[u,d]of[[15,"#000814bf"],[7,"#eaf6ff"]]){s.beginPath(),s.strokeStyle=d,s.lineWidth=u;for(let f=0;f<n.total;f+=6)s.lineTo(...h(f));s.stroke()}for(let u of n.checks){let[d,f]=h(u);s.fillStyle=u===n.total?"#ffbf2a":"#122636",s.beginPath(),s.arc(d,f,7,0,Vp*2),s.fill(),s.lineWidth=3,s.strokeStyle="#e3f2ff",s.stroke()}return{canvas:e,at2:h}}var Oc=class{constructor(e){this.g=e;let t=this.el=e.el.querySelector(".vx-hud"),i=s=>t.querySelector(s);this.next=i(".vx-next"),this.dir=i(".vx-next span"),this.meters=i(".vx-next b"),this.map=i(".vx-map").getContext("2d"),this.clock=i(".vx-times strong"),this.split=i(".vx-times span"),this.rank=i(".vx-position"),this.pos=i(".vx-position strong"),this.message=i(".vx-event"),this.lights=i(".vx-startlights"),this.tach=i(".vx-tach"),this.speed=i(".vx-digit b"),this.gear=i(".vx-digit em"),this.hot=i(".vx-hot"),this.rpm=i(".vx-revs i"),this.fill=i(".vx-bar i"),this.tags=[...t.querySelectorAll(".vx-tag")],this.p=ue(),this.brake=i(".vx-brake"),this.gas=i(".vx-gas"),this.glance=i(".vx-glance"),this.stick=Sa(i(".vx-joy"),{axis:"x",label:e.en?"Steer":"Direction",enabled:()=>!this.el.hidden,secondary:[...t.querySelectorAll(".vx-switches button")],onMove:s=>{e.input.stick=s}})}begin(){let{h:e,pack:t}=this.g;this.staticMap=py(t.track),this.rank.hidden=!t.race,this.eventTime=-1,this.message.hidden=!0,this.lights.hidden=!0,this.el.hidden=!1,this.gas.hidden=e.opts.auto||!t.race,this.tach.hidden=!1,this.tags.forEach(i=>i.hidden=!0),this.prevKey="",this.mapAt=-1,this.el.classList.toggle("vx-manual",!this.gas.hidden)}call(e,t=.92,i=""){this.message.hidden=!1,this.message.dataset.tone=i,this.message.textContent=e,this.eventTime=this.g.pack.clock+t}signal(e){this.lights.hidden=!e,this.lights.textContent=e,this.lights.classList.toggle("vx-go",e==="GO")}paintMap(){let e=this.map,{pack:t}=this.g;e.clearRect(0,0,370,254),e.drawImage(this.staticMap.canvas,0,0);for(let i=t.list.length-1;i>=0;i--){let s=t.list[i],[r,a]=this.staticMap.at2(s.s,s.x);e.beginPath(),e.arc(r,a,i?6.7:11.2,0,Vp*2),e.fillStyle=i?"#86defd":"#ffce3a",e.fill(),e.strokeStyle=i?"#042436":"#161414",e.lineWidth=i?3:4,e.stroke()}}guidance(){let{pack:e,h:t,en:i}=this.g,{track:s,player:r}=e,a=s.jumps.find(d=>d.pos>=r.s),o=s.bends.find(d=>d.s+14>=r.s),c=s.total-r.s,l=o?o.s-r.s:1e4,h=o&&o.sign>0?"right":"left";a&&a.pos-r.s<l&&(l=a.pos-r.s,h="jump"),c<l&&(l=c,h="race");let u=l<wa(147,42+r.v*1.63)&&r.v>5&&!r.respawn&&t.opts.guide;Ar(this.next,!u),u&&(h!==this.prevKey&&(this.dir.innerHTML=Pt(h==="left"||h==="right"?"bend":h),this.dir.style.transform=h==="left"?"scaleX(-1)":"",this.next.dataset.tip=h,this.prevKey=h),ds(this.meters,l>3?zc(5,Qh(l/5)*5)+" m":i?"Now":"Ici"))}labels(){let{stage:e,pack:t,h:i,axes:s}=this.g,{player:r,list:a}=t,o=t.race&&i.opts.labels&&this.g.state==="drive"&&e.width>534,c=[];if(o&&e.frames[0])for(let l=1;l<a.length;l++){let h=a[l],u=this.tags[l-1],d=(h.s-r.s)*(s.rear?-1:1);if(d<3.6||d>53||!e.frames[l]||h.respawn>0||h.done){Ar(u,!0);continue}let f=this.p.copy(e.frames[l].p);f.y+=1.95,f.project(e.camera);let m=(f.x+1)*.5,x=(1-f.y)*.5;if(f.z>1||f.z<0||x<.245||x>.68||m<.094||m>.93||c.some(([g,p])=>Bp(g-m)*e.width<91&&Bp(p-x)*e.height<28)){Ar(u,!0);continue}c.push([m,x]),Ar(u,!1),u.style.left=m*100+"%",u.style.top=x*100+"%",u.style.opacity=String(Xe((53-d)/22,.16,.9)),ds(u.firstChild,t.order.indexOf(h)+1)}else this.tags.forEach(l=>Ar(l,!0))}paint(){let{pack:e,h:t,en:i,state:s}=this.g,{player:r,track:a}=e;if(this.el.hidden)return;ds(this.pos,e.rank),ds(this.clock,Tn(r.clock));let o=Qh(a.total-r.s),c=zc(0,wa(r.check,a.checks.length-2)),l=t.best,h=l?Tn(l.best):a.spec.medals[0]+" s";ds(this.split,e.race?o+" m  ·  "+(i?"GATE ":"PORTE ")+c+" / "+(a.checks.length-2):(l?i?"BEST   ":"RECORD   ":i?"GOLD   ":"OR   ")+h),ds(this.speed,Qh(r.v*3.6)),ds(this.gear,r.v<1?"N":r.gear),this.rpm.style.transform="scaleX("+Xe(r.rpm/7840,0,1)+")",this.fill.style.transform="scaleX("+Xe(r.s/a.total,0,1)+")";let u=r.boost>0;ds(this.hot,r.air?i?"AIRBORNE":"EN VOL":u?"TURBO":r.tow>.29?i?"DRAFT":"ASPIRATION":""),this.tach.classList.toggle("is-turbo",u),e.clock>this.eventTime&&Ar(this.message,!0),this.guidance(),this.labels(),e.clock-this.mapAt>.056&&(this.paintMap(),this.mapAt=e.clock)}destroy(){this.stick.destroy()}};function Hp(n,e,t,i){let{L:s,r,quality:a}=n,o=e.userData.mirror;if(!o||(o.mirrorOn.value=0,a===0||!i&&s.region.value!==2||s.focusH.value>1))return;n.planeRT||(n.planeRT=new Zt(1,1,{depthBuffer:!0,type:n.float?Wn:on}),n.mirrorCam=new Ot,n.mirrorCam.layers.set(3));let c=n.mirrorCam,l=n.planeRT,h=i?.54:a===3?.5:.355,u=Math.min(i?1440:860,Math.ceil(n.hdr.width*h));l.setSize(u,Math.ceil(u*n.hdr.height/n.hdr.width));let d=ue().crossVectors(s.focusR.value,s.focusF.value).normalize(),f=s.focusP.value.clone();f.y-=s.focusH.value;let m=new Gn().setFromNormalAndCoplanarPoint(d,f),x=m.distanceToPoint(t.position);if(x<.19)return;let g=t.getWorldDirection(ue()).reflect(d);c.position.copy(t.position).addScaledVector(d,-2*x),c.up.set(0,1,0).applyQuaternion(t.quaternion).reflect(d).negate(),c.lookAt(g.add(c.position)),c.projectionMatrix.copy(t.projectionMatrix),c.updateMatrixWorld(),m.applyMatrix4(c.matrixWorldInverse);let p=new mt(m.normal.x,m.normal.y,m.normal.z,m.constant+.024),v=c.projectionMatrix,y=v.elements,b=new mt((Math.sign(p.x)+y[8])/y[0],(Math.sign(p.y)+y[9])/y[5],-1,(1+y[10])/y[14]),_=p.dot(b);_<1e-4||(p.multiplyScalar(2/_),y[2]=p.x,y[6]=p.y,y[10]=p.z+1,y[14]=p.w,o.mirrorVP.value.multiplyMatrices(v,c.matrixWorldInverse),r.setRenderTarget(l),s.isProbe.value=1,r.render(e,c),o.mirrorMap.value=l.texture,o.mirrorOn.value=s.region.value===2?1:s.wet.value*.81,s.isProbe.value=0)}function Wp(n,e,t){let{mirrorCar:i,quality:s,r,L:a}=n;if(a.rearReady.value=0,!i||s<1){n.lastRear=null;return}n.rearRT||(n.rearRT=new Zt(1,1,{depthBuffer:!0,type:n.float?Wn:on}),n.rearCam=new Ot(33,2.77,.18,3120));let o=n.rearCam,c=n.rearRT;if(i!==n.lastRear||Math.abs(t-n.rearTime)>[0,.072,.036,.016][s]||a.focusP.value.distanceTo(o.position)>8){n.lastRear=i,n.rearTime=t;let h=[0,224,416,640][s];c.setSize(h,Math.ceil(h/2.77));let u=a.focusF.value,d=a.focusP.value,f=ue().crossVectors(a.focusR.value,u).normalize();o.up.copy(f),o.position.copy(d).addScaledVector(u,-1.62).addScaledVector(f,1.26),o.lookAt(o.position.clone().addScaledVector(u,-22).addScaledVector(f,-2.14)),o.updateMatrixWorld();let m=i.container.visible;i.container.visible=!1,a.rearView.value=null,a.isProbe.value=1,r.setRenderTarget(c),r.render(e,o),a.isProbe.value=0,i.container.visible=m}a.rearView.value=c.texture,a.rearReady.value=1}var my="varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}",gy=`
 varying vec2 v;uniform sampler2D image;uniform vec2 pixel;
 vec3 gather(vec2 coord){vec3 a=texture2D(image,coord).rgb;float h=max(a.x,max(a.y,a.z));return a*smoothstep(.71,2.,h)/max(1.,h/6.);}
 void main(){vec2 p=pixel;
  vec3 c=gather(v)*.2;
  c+=.12*(gather(v+p)+gather(v-p)+gather(v+vec2(-p.x,p.y))+gather(v+vec2(p.x,-p.y)));
  c+=.08*(gather(v+vec2(p.x*2.,0.))+gather(v-vec2(p.x*2.,0.))+gather(v+vec2(0.,p.y*2.))+gather(v-vec2(0.,p.y*2.)));
  vec2 u=vec2(p.x,-p.y);
  float mask=1.-.2*(texture2D(image,v).a+texture2D(image,v+p).a+texture2D(image,v-p).a+texture2D(image,v+u).a+texture2D(image,v-u).a);
  gl_FragColor=vec4(c,clamp(mask,0.,1.));
 }`,xy=`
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
 }`,vy=`
 varying vec2 v;uniform sampler2D image;uniform vec2 pixel;
 void main(){
  vec4 c=texture2D(image,v)*.227;
  c+=(texture2D(image,v+pixel*1.3846)+texture2D(image,v-pixel*1.3846))*.3162;
  c+=(texture2D(image,v+pixel*3.2308)+texture2D(image,v-pixel*3.2308))*.07027;
  gl_FragColor=c;
 }`,by=`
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
 }`,Bc=class{constructor(e,t,i=!1){this.r=e,this.L=t,this.float=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float");let s=this.float?Wn:on,r=(o=!1)=>new Zt(1,1,{depthBuffer:o,type:s});this.hdr=r(!0),this.g1=r(),this.g2=r(),this.scratch=new Ms,this.flat=new os(-1,1,1,-1,.1,3),this.flat.position.z=1;let a=(o,c)=>lt({},my,o,c,{depthTest:!1,depthWrite:!1});this.down=a(gy,{image:ae(this.hdr.texture),pixel:ae(new ot)}),this.blur=a(vy,{image:ae(null),pixel:ae(new ot)}),this.grade=a(by,{rays:ae(this.g2.texture),sunlight:t.sunlight,image:ae(this.hdr.texture),glow:ae(this.g1.texture),aspect:ae(1),enableGlow:ae(1),exposure:ae(1),velocity:ae(0),pixel:ae(new ot),boost:ae(0),night:t.night,fade:ae(1),reduceMotion:ae(i?1:0),lightUV:ae(ue())}),this.rays=a(xy,{glow:ae(this.g1.texture),image:ae(this.hdr.texture),lightUV:this.grade.uniforms.lightUV,aspect:this.grade.uniforms.aspect}),this.plane=new Ut(new pn(2,2),this.grade),this.scratch.add(this.plane),this.depth=new dr({side:Bt}),this.sunCam=new os(-38,38,38,-38,.25,210),this.sunCam.layers.set(1),this.bias=new ht().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.lastProbe=ue(1e6,0,0),this.lastTime=-100,this.screenSun=ue(),this.quality=-1,this.glare=1}size(e,t,i){let s=this.r,r=this.L;if(i!==this.quality){this.quality=i,r.quality.value=i,this.shadow?.dispose(),this.probe?.dispose(),this.land?.dispose(),this.land=null,this.landScene=null;let a=[768,1280,2048,3072][i],o=new ss(a,a,ti);o.compareFunction=gr,o.minFilter=o.magFilter=wn,this.shadow=new Zt(a,a,{depthTexture:o,magFilter:Jt,minFilter:Jt}),r.shadeMap.value=this.shadow.depthTexture,r.invMap.value=1/a,this.probe=new lr([64,96,128,192][i],{type:this.float?Wn:on,generateMipmaps:!0,minFilter:hi}),this.ball=new cr(.32,2100,this.probe),this.ball.layers.set(2),this.ball.children.forEach(l=>l.layers.set(2)),this.lastProbe.set(1e6,0,0),r.localEnv.value=this.probe.texture,r.haveEnv.value=0,this.grade.uniforms.enableGlow.value=Number(i!==0&&this.float);let c=i<2?0:Math.min(4,s.capabilities.maxSamples);this.hdr.samples!==c&&(this.hdr.dispose(),this.hdr.samples=c)}e=Math.max(e|0,8),t=Math.max(t|0,8),s.setSize(e,t,!1),this.hdr.setSize(e,t),this.g1.setSize(Math.ceil(e/4),Math.ceil(t/4)),this.g2.setSize(this.g1.width,this.g1.height),this.grade.uniforms.pixel.value.set(1/e,1/t),this.grade.uniforms.aspect.value=e/t,this.down.uniforms.pixel.value.set(1.16/e,1.16/t)}terrainLight(e){if(this.landScene===e)return;let{quality:t,r:i,L:s}=this,r=e.userData.track;if(this.landScene=e,s.landMap.value=this.shadow.depthTexture,s.landStep.value=0,t===0||!r||r.world===2)return;let a=[0,1024,1792,2560][t];if(!this.land){let x=new ss(a,a,ti);x.compareFunction=gr,x.minFilter=x.magFilter=wn,this.land=new Zt(a,a,{depthTexture:x,magFilter:Jt,minFilter:Jt})}let o=s.sun.value,c=ue(o.z,0,-o.x).normalize(),l=ue().crossVectors(o,c),h=new oi;for(let x=0;x<r.total+125;x+=5){let g=ue(r.wx[x],0,-r.wz[x]);h.expandByPoint(ue(c.dot(g),l.dot(g),o.dot(g)))}let u=h.getSize(ue()).multiplyScalar(.5).addScalar(219),d=h.getCenter(ue()),f=c.multiplyScalar(d.x).addScaledVector(l,d.y).addScaledVector(o,d.z),m=new os(-u.x,u.x,u.y,-u.y,.1,u.z*2+260);m.layers.set(4),m.position.copy(f).addScaledVector(o,u.z+130),m.lookAt(f),m.updateMatrixWorld(),s.landMatrix.value.copy(this.bias).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse),e.overrideMaterial=this.depth,i.setRenderTarget(this.land),i.render(e,m),e.overrideMaterial=null,s.landMap.value=this.land.depthTexture,s.landStep.value=1/a}draw(e,t,i,s,r,a){let{r:o,L:c,sunCam:l,quality:h}=this,u=c.focusP.value,d=c.focusF.value,f=c.sun.value,m=a?14:h>1?41:34,x=u.clone().addScaledVector(d,a?0:12),g=ue(f.z,0,-f.x).normalize(),p=ue().crossVectors(f,g),v=m*2*this.L.invMap.value;for(let w of[g,p]){let C=x.dot(w);x.addScaledVector(w,Math.round(C/v)*v-C)}l.left=-m,l.right=m,l.top=m,l.bottom=-m,l.position.copy(x).addScaledVector(f,106),l.lookAt(x),l.updateProjectionMatrix(),l.updateMatrixWorld(),c.shadeMatrix.value.copy(this.bias).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),e.updateMatrixWorld(),this.terrainLight(e),e.overrideMaterial=this.depth,o.setRenderTarget(this.shadow),o.render(e,l),e.overrideMaterial=null;let y=u.distanceTo(this.lastProbe);(y>45||!a&&y>[34,22,10,6][h]&&s-this.lastTime>[.8,.34,.15,.095][h]||c.haveEnv.value===0)&&(c.isProbe.value=1,this.ball.position.copy(u),this.ball.position.y+=1.02,this.ball.update(o,e),c.isProbe.value=0,c.haveEnv.value=1,this.lastTime=s,this.lastProbe.copy(u)),Wp(this,e,s),Hp(this,e,t,a),o.setRenderTarget(this.hdr),o.render(e,t);let b=this.grade.uniforms,_=this.plane,S=b.enableGlow.value>.5,E=(w,C)=>{_.material=w,o.setRenderTarget(C),o.render(this.scratch,this.flat)};S&&(E(this.down,this.g1),this.blur.uniforms.pixel.value.set(1.38/this.g1.width,0),this.blur.uniforms.image.value=this.g1.texture,E(this.blur,this.g2),this.blur.uniforms.pixel.value.set(0,1.38/this.g1.height),this.blur.uniforms.image.value=this.g2.texture,E(this.blur,this.g1));let k=this.screenSun.copy(f).multiplyScalar(750).add(t.position).project(t),T=Xe((1.045-Math.max(Math.abs(k.x),Math.abs(k.y)))*6.8,0,1);b.lightUV.value.set(.5+.5*k.x,.5+.5*k.y,S&&k.z<1&&k.z>0&&c.region.value!==2?this.glare*T:0),b.lightUV.value.z>0&&E(this.rays,this.g2),b.velocity.value=Xe((c.speed.value-25)/52,0,1),b.boost.value=r,E(this.grade,null)}dispose(){for(let e of[this.planeRT,this.rearRT,this.land,this.hdr,this.g1,this.g2,this.down,this.rays,this.blur,this.grade,this.depth,this.plane.geometry,this.shadow,this.probe])e?.dispose()}};var{cos:ed,sin:td,PI:nd,round:id,max:sd,min:rd}=Math;function qp(){let n=document.createElement("canvas"),e=n.width=1024,t=n.height=256,i=n.getContext("2d",{alpha:!1}),s=new ki(n);s.flipY=!1,s.anisotropy=4,s.generateMipmaps=!0;let r="#080e14",a="#9bc1d0",o="#f4ffff",c="#ffbc27",l="#2bd6fc",h=-1,u=-1,d=-1;function f(p,v,y,b,_=o,S="800",E="center"){i.fillStyle=_,i.textAlign=E,i.textBaseline="middle",i.font=S+" "+b+"px Arial,Helvetica,sans-serif",i.fillText(String(y),p,v)}function m(p,v,y,b,_,S,E){i.lineWidth=S,i.strokeStyle=E,i.beginPath(),i.arc(p,v,y,b,_),i.stroke()}function x(p,v,y,b,_){let S=.77*nd,E=nd*1.46,k=S+E*y;m(p,v,b,S,S+E,12,"#23313e"),m(p,v,b,S,k,12,_),m(p,v,b+12,S+E*.895,S+E,6,"#eb4112");for(let T=0;T<41;T++){let w=S+T*E/40,C=T%5?2.36:5.9;m(p,v,b-6-C,w-.012,w+.012,C*1.8,a)}i.beginPath(),i.moveTo(p,v),i.lineTo(p+ed(k)*(b+3),v+td(k)*(b+3)),i.strokeStyle="#ff4026",i.lineWidth=6,i.stroke(),m(p,v,7,0,nd*2,12,o)}function g(p,v,y){if(y<h&&y>=u&&Math.abs(d-v.s)<6.4)return;d=v.s,u=y,h=y+.062;let b=id(v.v*3.6),_=v.rpm||0;i.fillStyle=r,i.fillRect(0,0,e,t),x(114,129,rd(1,b/290),92,l),x(398,129,rd(1,_/8200),92,_>6650?"#ff4924":c),f(252,94,b,74),f(252,141,"km/h",21,a),f(252,198,b===0?"N":v.gear,63,c),f(113,200,"CR",20,l),f(398,202,"RPM",18,a);for(let U=0;U<8;U++)i.fillStyle=_>U*980+940?U>=6?"#eb4024":U>=4?c:l:"#23313e",i.fillRect(162+U*24,16,19,10);i.save(),i.beginPath(),i.rect(514,0,510,256),i.clip(),i.fillStyle="#132738",i.fillRect(514,0,510,256),i.lineWidth=1.5,i.strokeStyle="#203647";for(let U=0;U<20;U++)i.beginPath(),i.moveTo(500+U*31,0),i.lineTo(500+U*31,t),i.moveTo(510,U*32),i.lineTo(1024,U*32),i.stroke();let S=v.s,E=Oe(p.heading,S),k=Oe(p.wx,S),T=Oe(p.wz,S),w=U=>{let D=Oe(p.wx,U)-k,O=Oe(p.wz,U)-T;return[762+(D*ed(E)-O*td(E))*1.41,176-(O*ed(E)+D*td(E))*1.41]};i.lineJoin="round",i.lineCap="round";for(let[U,D]of[[37,"#466079"],[28,"#0c1826"],[10,l]]){i.beginPath();for(let O=sd(0,S-63);O<=rd(p.total,S+235);O+=3)i.lineTo(...w(O));i.strokeStyle=D,i.lineWidth=U,i.stroke()}for(let U of p.pads){if(U.pos<S-30||U.pos>S+185)continue;let[D,O]=w(U.pos);i.fillStyle=c,i.fillRect(D-11+U.x,O-6,22,12)}let C=p.bends.find(U=>U.end>S);i.fillStyle="#02101c",i.fillRect(524,10,151,47),f(598,37,id(sd(0,p.total-S))+" m",32),C&&C.s-S<160&&(i.fillStyle="#02101c",i.fillRect(889,8,121,54),f(948,37,(C.sign===1?"↱ ":"↰ ")+id(sd(0,C.s-S)),31,c)),i.translate(762+v.x,176),i.beginPath(),i.moveTo(0,-29),i.lineTo(23,19),i.lineTo(0,9),i.lineTo(-23,19),i.closePath(),i.fillStyle=o,i.fill(),i.lineWidth=3.5,i.strokeStyle="#0a6175",i.stroke(),i.restore(),s.needsUpdate=!0}return{map:s,update:g,dispose:()=>s.dispose()}}var{abs:yy,min:RT,max:_y,cos:CT,sin:PT,PI:kT}=Math,wy=`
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
 }`,My=`
 varying vec3 tint;
 varying float kind,alpha;
 void main(){
  vec2 q=gl_PointCoord-.5;
  float fall=dot(q,q);
  float mask=pow(max(0.,1.-fall*4.),kind>1.5?1.32:2.41);
  if(kind==1.)mask*=.82+.18*sin(16.*q.x-4.*q.y)*cos(q.x*14.+q.y*8.);
  if(mask*alpha<.004)discard;
  gl_FragColor=vec4(tint,alpha*mask);
 }`,Sy=`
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
 }`,Ty=`
 uniform float night;
 varying float fade;
 void main(){
  if(night>.8)gl_FragColor=vec4(.57,.74,.98,fade*.24);
  else gl_FragColor=vec4(3.9,.61,.039,fade);
 }`,Ey=`
 attribute float fade;
 varying float alpha;
 void main(){
  alpha=fade;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,Ay=`varying float alpha;
 void main(){gl_FragColor=vec4(.012,.012,.014,alpha);}`;function ad(n,e){let t=new Tt;for(let[i,s]of Object.entries({position:3,...e}))t.setAttribute(i,new Ct(new Float32Array(s*n),s).setUsage(dh));return t}function jp(n,e,t,i=!1){let s=e.quality.value<1,r=mn(618+t.index),a=t.world===2,o=t.world===3,c=null;if(a||o){let w=a?s?750:2440:750,C=ad(w*2,{seed:4});for(let U=0;U<w;U++){let D=r()*74,O=r()*27,F=r()*70,A=r(),V=r();for(let P=0;P<2;P++)C.attributes.position.setXYZ(U*2+P,D,O,F),C.attributes.seed.setXYZW(U*2+P,A,P,V,r())}c=new Zr(C,lt(e,Sy,Ty,{},{transparent:!0,blending:cs,depthWrite:!1})),c.frustumCulled=!1,c.renderOrder=7,c.visible=!i,n.add(c)}let l=s?160:540,h=Array.from({length:l},()=>({p:ue(),v:ue(),life:0})),u=ad(l,{drift:3,spec:4}),d=lt({},wy,My,{height:ae(720)},{depthWrite:!1,transparent:!0}),f=new Qr(u,d);f.frustumCulled=!1,f.renderOrder=6,n.add(f);let m=352,x=ad(m*4,{fade:1}),g=[];for(let w=0;w<m;w++){let C=w*4;g.push(C,C+1,C+2,C+2,C+1,C+3)}x.setIndex(g);let p=new Ut(x,lt({},Ey,Ay,{},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));p.frustumCulled=!1,p.renderOrder=1,n.add(p);let v=0,y=0,b=0,_=new Map;function S(w,C,U,D,O,F,A=1){let V=h[v];V.p.copy(w),V.v.copy(C),V.life=D,V.max=D,V.size=U,V.opacity=F,V.k=A,u.attributes.drift.setXYZ(v,O[0],O[1],O[2]),v=(v+1)%l}function E(w,C=!1){let U=Nt(t,w.s,w.x);for(let D=0;D<(s?14:38);D++){let O=C?Math.sign(w.x):Math.sign(w.dx)||1,F=Z(U.p,U.right,O*.95,U.u,.28,U.f,2*r()-1),A=U.right.clone().multiplyScalar(-O*r()*4.63).addScaledVector(U.f,-8-r()*12);A.y+=r()*5-1,S(F,A,.047+r()*.081,.21+r()*.33,[5,.82,.04],1,2)}}function k(w,C,U){if(d.uniforms.height.value=U,w<=0)return;b+=w;let D=b>1/(s?29:51);D&&(b=0);for(let P of C){let z=P.v,$=P.s,te=_.get(P.id),se=yy(P.dx)>7.8||P.braking||P.stroke<-.046;if(!P.air&&!P.respawn&&z>9&&(se||a)&&Math.abs($-C[0].s)<69){let Ee=Nt(t,$-1.42,P.x),Ae=te?$-te.s:0;for(let X of[-1,1]){let ee=Z(Ee.p,Ee.right,X*.82,Ee.u,.036);if(D){let ge=Ee.f.clone().multiplyScalar(z*(.09+.18*r())).addScaledVector(Ee.right,r()*1.7-.85);ge.y+=(a?1.35:.54)+r()*1.04;let pe=a?[.27,.39,.61]:[.44,.44,.47];S(ee,ge,a?1.24:.94,.36+r()*.34,pe,a?.19:.25)}if(se&&te&&Ae>.1&&Ae<3.41&&te.on){let ge=y*4;for(let pe of[0,1])for(let le of[-1,1]){let Ne=pe?ee:te[X],je=ge+pe*2+(le>0?1:0),N=Z(Ne,Ee.right,le*.131);x.attributes.position.setXYZ(je,N.x,N.y,N.z),x.attributes.fade.setX(je,a?.22:.41)}x.attributes.position.needsUpdate=x.attributes.fade.needsUpdate=!0,y=(y+1)%m}_.has(P.id)||_.set(P.id,{}),_.get(P.id)[X]=ee}let be=_.get(P.id);be.s=$,be.on=se}else te&&(te.on=!1)}let O=!1,{position:F,drift:A,spec:V}=u.attributes;for(let P=0;P<l;P++){let z=h[P];if(z.life<=0)continue;O=!0,z.life=_y(0,z.life-w);let $=z.life/z.max;z.p.addScaledVector(z.v,w),z.k===2&&(z.v.y-=w*12),F.setXYZ(P,z.p.x,z.p.y,z.p.z),V.setXYZW(P,z.k===2?z.size:z.size*(1.71-$*1.29),z.opacity*$,z.k,$)}f.visible=O,O&&(F.needsUpdate=V.needsUpdate=A.needsUpdate=!0)}function T(){h.forEach(w=>w.life=0),u.attributes.spec.array.fill(0),u.attributes.spec.needsUpdate=!0,x.attributes.fade.array.fill(0),x.attributes.fade.needsUpdate=!0,_.clear(),y=v=b=0}return{update:k,clear:T,contact:E,fall:c}}var{abs:Vc,sin:Xp,cos:KT,min:od,max:gi,ceil:JT,round:Rr,exp:ZT,PI:QT}=Math;function Ry(){let n=new Map,e=new Set,t=!1;return{get:(s,r)=>(n.has(s)||n.set(s,r().catch(async a=>{if(t||location.protocol==="file:"||(await new Promise(o=>setTimeout(o,370)),t))throw a;return r()}).then(a=>(t?a.dispose():e.add(a),a)).catch(a=>{throw n.delete(s),a})),n.get(s)),resetGPU(){for(let s of e)s.dispose()},dispose(){t=!0;for(let s of e)s.dispose();e.clear(),n.clear()}}}function $p(n){if(n.done&&n.over>0){let e=Math.min(3.35,n.over),t=n.s+Math.min(96,n.v*(1-Math.exp(-e*.73))/.73);return{...n,s:t,v:n.v*Math.exp(-e*1.1),turn:n.turn*Math.exp(-e*6),dx:0,spin:n.spin+(t-n.s)/.345,braking:!0}}return n}function Cy(n){return{s:[34,34,41,43,38,34,48,42,40,67,45,43][n.index],x:1.75,air:0,v:0,dx:0}}var Gc=class{constructor(e,t,i){this.canvas=e,this.lang=t,this.opts=i,this.live=!0,this.token=0,this.supportsMotion=!i.reduced,this.r=new Ec({canvas:e,powerPreference:"high-performance",alpha:!1,antialias:!1,preserveDrawingBuffer:!1,stencil:!1}),this.r.info.autoReset=!1,this.L=Uf(),this.dash=qp(),this.L.dashMap.value=this.dash.map,this.optics=new Bc(this.r,this.L,i.reduced),this.assets=Ry(),this.camera=new Ot(54,16/9,.055,3500),this.rig=fp(),this.maps={},this.width=0,this.height=0,this.cars=[],this.close=[],this.frames=[],this.display=[],this.simClock=0,this.dpr=1,this.draws=0,this.mobile=matchMedia("(pointer:coarse)").matches,this.autoQuality=this.mobile?1:2,this.frameTime=16,this.good=0,this.slow=0,this.grace=81,this.quality=-1,this.r.debug.onShaderError=(s,r,a,o)=>{let c=[s.getProgramInfoLog(r),s.getShaderInfoLog(a),s.getShaderInfoLog(o)].filter(Boolean).join(`
`);this.shaderError=new Error(c||"WebGL program failure")}}resize(e,t,i=window.devicePixelRatio||1){e=gi(2,e),t=gi(2,t);let s=this.opts.quality<0?this.autoQuality:this.opts.quality,r=[747e3,156e4,3134e3,8294400][s],a=od([1,1.52,1.96,3][s],s===3?gi(i,1.58):i,Math.sqrt(r/(e*t)),this.r.capabilities.maxTextureSize/gi(e,t));e===this.width&&t===this.height&&a===this.scale&&s===this.quality||(this.width=e,this.height=t,this.dpr=i,this.quality=s,this.scale=a,this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.layout=e/t<1.08?"portrait":t<488||e<818?"short":"wide",this.optics.size(Rr(e*a),Rr(t*a),s),this.grace=gi(this.grace,42))}auto(e,t){if(!(this.opts.quality>=0||!t||e<.003)){if(this.grace>0){this.grace-=e>.069?4:1;return}this.frameTime=_t(this.frameTime,e*1e3,.034),this.slow=this.frameTime>29?this.slow+(this.frameTime>62?6:1):gi(0,this.slow-2),this.good=this.frameTime<17.5?this.good+1:0,this.slow>66&&this.autoQuality>0?(this.autoQuality--,this.slow=this.good=0,this.frameTime=17,this.resize(this.width,this.height,this.dpr)):this.good>400&&this.autoQuality<(this.mobile?1:2)&&(this.autoQuality++,this.slow=this.good=0,this.resize(this.width,this.height,this.dpr))}}async textures(e){let t=["interior","asphalt","rock","sky"+e.world];e.world!==2&&t.push(e.world===1?"sand":"cliff"),await Promise.all(t.map(async i=>{let s=await this.assets.get(i,()=>Of(i+".webp",this.r));this.live&&(this.maps[i]=s)}))}model(e,t=!1){return this.assets.get("car"+e+(t?"L":"F"),()=>Sp(e,t))}detach(){this.close.forEach(e=>e?.dispose()),this.close.length=0,this.cars.forEach(e=>e.dispose()),this.cars.length=0,this.ghost?.dispose(),this.ghost=null}async load(e,{grid:t=!0,force:i=!1}={}){let s=++this.token,r=e.track,a=t?e.list:[e.player],o=await Promise.all([this.textures(r),...a.map(l=>this.model(l.model,!!l.id)),t&&e.ghost?this.model(e.player.model,!0):null]);if(!this.live||s!==this.token)return!1;this.detach(),i||!this.world||this.world.t.index!==r.index||this.world.t.heading[170]!==r.heading[170]||this.world.t.pads[0].x!==r.pads[0].x?(this.world?.dispose(),this.world=dp(r,this.L,this.maps,this.lang),this.world.fx=jp(this.world.scene,this.L,r,this.opts.reduced),this.optics.grade.uniforms.exposure.value=this.world.env.exp):this.world.fx.clear();let{scene:c}=this.world;for(let[l,h]of a.entries()){let u=Fc(o[1+l],this.L,this.maps,Vi[h.color][0]);c.add(u.container),this.cars.push(u)}return t&&e.ghost&&(this.ghost=Fc(o.at(-1),this.L,this.maps,Vi[0][0],!0),c.add(this.ghost.container)),this.L.haveEnv.value=0,this.L.startLight.value=0,this.optics.grade.uniforms.fade.value=1,this.ride(e.player.color,this.opts.stripe),this.rig.prev=-3e3,this.grace=55,this.world.fx.clear(),this.pack=e,this.grid=t,t&&e.race&&this.quality>=2&&!navigator.connection?.saveData&&this.upgrade(),!0}async upgrade(e=0){let t=this.token;if(!this.pack?.race||!this.grid)return;let i=e?[e]:[2,1,3,4,5];for(let s of i){if(!this.live||this.token!==t)return;if(this.close[s])continue;let r=this.pack.list[s];try{let a=await this.model(r.model,!1);if(!this.live||this.token!==t||this.close[s])continue;let o=Fc(a,this.L,this.maps,Vi[r.color][0]);o.container.visible=!1,this.world.scene.add(o.container),this.close[s]=o,this.redraw=!0}catch{}}}ride(e,t){if(!this.cars[0])return;let i=this.cars[0].uniforms;i.paint.value.set(Vi[e][0]),i.livery.value=[0,.37,1][t]||0}releaseContext(){let e=new Set,t=i=>{!i||e.has(i)||(e.add(i),i.dispose())};this.optics.dispose(),this.optics.landScene=null,this.world?.scene.traverse(i=>{if(t(i.geometry),i.isInstancedMesh&&t(i),!!i.material){for(let s of[i.material].flat())if(!(!s||e.has(s))){for(let r of Object.values(s.uniforms||{})){let a=r.value;a?.isTexture&&!a.isRenderTargetTexture&&!a.isDepthTexture&&t(a)}t(s)}}}),this.assets.resetGPU(),this.dash.dispose()}snap(){let e=this.rig;e.prev=-3e4,e.bump=0,e.mode=-1,this.L.haveEnv.value=0}impulse(e=1){this.rig.bump=od(2,gi(e,this.rig.bump))}draw(e,t,i,s={}){if(!this.live||!this.world||!this.cars[0])return;let{camera:r,L:a,world:o,rig:c,cars:l,r:h,opts:u,pack:d}=this,{scene:f,t:m}=o;r.userData.shifted&&(r.updateProjectionMatrix(),r.userData.shifted=!1);let x=e==="garage",g=e==="photo",p=e==="finish",v=e==="count",y=s.mode??u.view,b=u.reduced,_=s.poses||d.list,S=s.follow||0,E=x||g&&s.garage,k=E?[Cy(m)]:_,T=y===3&&!x&&!p&&!g&&!s.rear,w=0,C;a.lightClock.value=b?0:t,o.fx.fall&&(o.fx.fall.visible=!b),o.terrain?.animate?.(a.lightClock.value),a.showcase.value=E||p?1:g?.56:0,f.userData.boards.visible=!E;for(let P of a.carsOnRoad.value)P.set(0,0,0,0);this.display.length=0;let U=g||this.quality>=2,D=0,O=18;if(U&&!g&&this.quality===2)for(let P=1;P<l.length;P++){let z=k[P];if(!z)continue;let $=Math.hypot(z.s-k[S].s,z.x-k[S].x);$<O&&(D=P,O=$)}let F=l[S];for(let P=0;P<l.length;P++){let z=k[P],$=this.close[P],te=l[P];if($&&($.container.visible=!1),te.container.visible=!1,!z||Vc(z.s-k[S].s)>355||P!==S&&z.respawn>.13)continue;$&&(P===S||U&&(P===D||(g||this.quality===3)&&Vc(z.s-k[S].s)<21))&&(te=$),P===S&&(F=te);let se=$p(z);te.container.visible=!0;let Ee=Wh(te,m,{...se,pov:T&&P===S},P===S?a:null);if(P===S&&(C=Ee),se.respawn){let Ae=.95-se.respawn;(se.missed==="gap"||Vc(se.x)>11.55)&&(te.root.position.y-=12*Ae*Ae,te.root.rotation.z+=Math.sign(se.x)*Ae*.42)}this.frames[P]=Ee,!se.air&&!se.respawn&&a.carsOnRoad.value[P].set(se.s,se.x,(se.dx||0)/gi(18,se.v||0),se.braking?2:1),this.display.push(se)}let A=$p(k[S]);if(this.optics.mirrorCar=T?F:null,a.reduced.value=Number(b),T&&this.dash.update(m,A,t),this.ghost){let P=!!d.ghost.active&&!g&&!p&&Vc(A.s-d.ghost.data.s)>.8;this.ghost.container.visible=P,P&&Wh(this.ghost,m,d.ghost.data)}if(E||g)mp(r,c,C,this.layout,s.drawer,u.reduced||s.freeze?0:Xp(t*.24),g),a.speed.value=0;else if(p){let P=.81+Xp(t*.61)*.206;Ic(r,C,P,1.42,7.27*(r.aspect<1?1.42:1),.48,r.aspect<1?0:-1.72),r.fov=r.aspect<1?51:39,r.updateProjectionMatrix(),a.speed.value=0}else if(e==="replay"&&y===4?gp(r,m,A,C):w=pp(r,c,m,A,C,F,y,s.rear,t,i,b),v&&!T&&y<2&&!b&&!s.rear){let P=$e(0,2.55,s.left),z=Xe(1.24-r.aspect,0,1),$=C.p.clone().addScaledVector(C.u,1.28).addScaledVector(C.f,-5.17-z*3.35).addScaledVector(C.right,-2.36+z*.87),te=r.quaternion.clone();r.position.lerp($,P);let se=C.p.clone().addScaledVector(C.u,.92);r.lookAt(se),r.quaternion.slerp(te,1-P),r.fov=_t(r.fov,42+Xe(1.38-r.aspect,0,1)*18,P),r.updateProjectionMatrix()}r.updateMatrixWorld();let V=A.respawn>0?Xe((A.respawn-.12)*2,0,1):1;if(this.optics.grade.uniforms.fade.value=V,this.optics.grade.uniforms.reduceMotion.value=Number(b),this.optics.glare=b?.26:1,!E&&!g&&!p&&o.fx.update(i,this.display,this.canvas.height),this.optics.r.info.reset(),this.optics.draw(f,r,i,t,w,x||g||p),this.shaderError)throw this.shaderError;this.draws++}async capture(e){let{optics:t,camera:i}=this,s=this.width,r=this.height,a=this.mobile?Math.max(3264e3,s*r*this.scale**2):8294400,o=od((this.mobile?2732:3840)/gi(s,r),Math.sqrt(a/(s*r)),this.r.capabilities.maxTextureSize/gi(s,r));try{return t.size(Rr(s*o),Rr(r*o),this.mobile?Math.max(1,this.quality):3),e(),await new Promise((c,l)=>this.canvas.toBlob(h=>h?c(h):l(Error("No pixels")),"image/jpeg",.965))}finally{t.size(Rr(s*this.scale),Rr(r*this.scale),this.quality),e()}}dispose(){this.live=!1,this.token++,this.detach(),this.world?.dispose(),this.optics.dispose(),this.assets.dispose(),this.dash.dispose(),this.r.dispose(),this.r.getContext().isContextLost()||this.r.forceContextLoss()}};var{abs:Yp,min:nE,max:Kp}=Math,Jp={arrowleft:"left",a:"left",q:"left",arrowright:"right",d:"right",arrowdown:"brake"," ":"brake",s:"brake",arrowup:"gas",w:"gas",z:"gas",b:"rear"},cd={r:"retry",p:"pause",c:"recover",v:"camera",f:"photo",escape:"back"},Py=n=>Yp(n)<.14?0:Math.sign(n)*Math.pow((Yp(n)-.14)/.86,1.3),Hc=class{constructor(e){this.g=e,this.held=new Set,this.stick=0,this.pointers=new Map,this.orbit=new Map,this.events=new AbortController,this.buttons=new Set;let t=(o,c,l,h={})=>o.addEventListener(c,l,{...h,signal:this.events.signal}),{hud:i,el:s}=e;for(let[o,c]of[[i.brake,"brake"],[i.gas,"gas"],[i.glance,"rear"]]){let l=h=>{this.pointers.delete(h.pointerId),[...this.pointers.values()].some(u=>u.b===o)||o.classList.remove("is-pressed")};t(o,"pointerdown",h=>{i.el.hidden||(h.preventDefault(),o.setPointerCapture(h.pointerId),o.classList.add("is-pressed"),this.pointers.set(h.pointerId,{b:o,key:c}))});for(let h of["pointercancel","lostpointercapture","pointerup"])t(o,h,l)}t(window,"keydown",o=>this.down(o)),t(window,"keyup",o=>this.held.delete(o.key.toLowerCase())),t(window,"blur",()=>this.idle()),t(window,"pagehide",()=>{this.idle(),e.persist()}),t(document,"visibilitychange",()=>{document.hidden&&this.idle()}),t(window,"orientationchange",()=>this.release()),t(s,"contextmenu",o=>{o.target.closest("a")||o.preventDefault()});let r=e.canvas,a=()=>e.state==="photo"||e.state==="lobby"&&(!e.panel||e.panel==="custom");t(r,"pointerdown",o=>{!a()||o.button!==0||(o.preventDefault(),r.setPointerCapture(o.pointerId),this.orbit.set(o.pointerId,[o.clientX,o.clientY]),e.heldOrbit=!0,this.lastPinch=0)}),t(r,"pointermove",o=>{let c=this.orbit.get(o.pointerId);if(!c||!a())return;let l=o.clientX,h=o.clientY;if(this.orbit.set(o.pointerId,[l,h]),this.orbit.size>1){let[[u,d],[f,m]]=this.orbit.values(),x=Math.hypot(u-f,d-m);this.lastPinch&&e.zoom((x-this.lastPinch)*.017),this.lastPinch=x}else{let u=e.stage.rig;u.orbit-=(l-c[0])*5.6/Kp(475,r.clientWidth),u.sky=Xe(u.sky+(h-c[1])*6.48/Kp(385,r.clientHeight),.32,e.state==="photo"?9.5:3.85)}e.dirty=!0});for(let o of["pointerup","pointercancel","lostpointercapture"])t(r,o,c=>{this.orbit.delete(c.pointerId),this.lastPinch=0});t(r,"wheel",o=>{e.state==="photo"&&(o.preventDefault(),e.zoom(-o.deltaY*.0067))},{passive:!1}),t(s,"click",o=>{let c=o.target.closest("[data-cr]");!c||c.disabled||!s.contains(c)||(o.detail>0&&c.blur(),e.action(c.dataset.cr))}),t(s,"input",o=>{o.target.matches("[data-scrub]")&&e.state==="replay"&&(e.at=+o.target.value,e.dirty=!0,e.stage.world.fx.clear(),e.stage.snap())})}idle(){this.release();let e=this.g;e.state==="drive"||e.state==="count"?e.action("pause"):e.state==="replay"&&!e.frozen&&e.action("freeze"),e.audio.silence()}release(){this.held.clear(),this.orbit.clear(),this.g.hud.stick.reset(),this.stick=0;for(let[e,t]of this.pointers)t.b.classList.remove("is-pressed"),t.b.hasPointerCapture(e)&&t.b.releasePointerCapture(e);this.pointers.clear()}down(e){let t=this.g;if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented||t.dead||t.busy||document.querySelector("dialog[open]"))return;let i=e.target,s=e.key.toLowerCase();if(i?.matches?.("input,textarea,select,[contenteditable=true]")&&s!=="escape"||(s===" "||s==="enter")&&i?.closest?.("button,a"))return;let r=t.state==="drive"||t.state==="count",a;if(r&&Jp[s]){e.preventDefault(),this.held.add(s);return}if(!e.repeat){if(s==="escape")a="back";else{if(t.panel)return;t.state==="lobby"?((s===" "||s==="enter")&&(a=t.h.checkpoint?"continue":"start"),(s==="arrowleft"||s==="arrowright")&&(a="car/"+(s==="arrowright"?1:-1)),s==="f"&&(a="photo")):t.state==="finish"?s==="enter"?a=t.report.over?"lobby":t.h.duel?"retry":"next":s==="r"&&t.pack.mode!=="cup"?a="retry":s==="f"&&(a="photo"):t.state==="pause"&&(s==="enter"||s==="p"||s===" ")?a="resume":t.state==="replay"&&s===" "?a="freeze":t.state==="photo"&&s==="f"?a="back":(r||t.state==="pause"&&["r","c","f"].includes(s)||t.state==="replay"&&["v","f"].includes(s))&&(a=cd[s])}a&&(e.preventDefault(),t.action(a))}}poll(){let e=this.g,t=null;try{t=Array.from(navigator.getGamepads?.()||[]).find(d=>d&&d.connected&&d.mapping==="standard")}catch{}let i=d=>t?.buttons[d]?.pressed,s=new Set;if(t&&document.hasFocus()&&!e.busy&&!document.querySelector("dialog[open]")){for(let f=0;f<t.buttons.length;f++)i(f)&&s.add(f);let d=f=>s.has(f)&&!this.buttons.has(f);d(1)&&e.state!=="drive"&&e.state!=="count"?e.action("back"):e.panel||(e.state==="lobby"?((d(0)||d(9))&&e.action(e.h.checkpoint?"continue":"start"),d(14)&&e.action("car/-1"),d(15)&&e.action("car/1")):e.state==="drive"||e.state==="count"?(d(9)&&e.action("pause"),d(3)&&e.action("camera"),d(2)&&e.action("recover")):e.state==="pause"&&(d(9)||d(0))?e.action("resume"):e.state==="finish"&&d(0)&&e.action(e.report.over?"lobby":e.h.duel?"retry":"next"))}this.buttons=s;let r=!!i(14),a=!!i(15),o=!!i(6)||!!i(1),c=!!i(4),l=!!i(7)||!!i(0);for(let d of this.held){let f=Jp[d];f==="left"&&(r=!0),f==="right"&&(a=!0),f==="brake"&&(o=!0),f==="rear"&&(c=!0),f==="gas"&&(l=!0)}for(let{key:d}of this.pointers.values())d==="brake"&&(o=!0),d==="rear"&&(c=!0),d==="gas"&&(l=!0);let h=e.pack?.race&&!e.h.opts.auto,u=Xe(this.stick+Py(t?.axes?.[0]||0),-1,1);return Object.assign(e.axes,{left:r,right:a,brake:o,steer:u,rear:c,throttle:l,coast:h&&!l}),e.axes}dispose(){this.events.abort(),this.release()}};var{abs:ky,min:aE,max:Wc,sin:ld,cos:Iy,PI:Dy,exp:oE,sqrt:Ly}=Math;function Zp(n,e,t,i){let r=new Float32Array(89),a=new Float32Array(89),o=mn(i);for(let c=0;c<e;c++){let l=e===8?[0,1,1,0,1,0,0,1][c]:c%2,h=(.79+o()*.29)*(l===t?1:.27),u=c/e+(.5-o())*.013;for(let d=1;d<89;d++){let f=d*2*Dy*u+.145*d,m=1/(1+(d*.047)**1.37);r[d]+=Iy(f)*h*m,a[d]+=ld(f)*h*m}}return n.createPeriodicWave(r,a)}function Wt(n,e,t,i=.033){Number.isFinite(e)&&n.setTargetAtTime(e,t,i)}var qc=class{constructor(e){this.api=e,this.armed=!1,this.running=!1,this.lastGear=1,this.fail=!1}arm(){if(!this.fail)try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e({latencyHint:"interactive"}),this.init()}this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.armed=!0}catch{this.fail=!0,this.dispose()}}init(){let e=this.ctx;this.mix=e.createGain(),this.mix.gain.value=0;let t=e.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=9,t.ratio.value=5,t.attack.value=.005,t.release.value=.15;let i=e.createGain();i.gain.value=.4,this.mix.connect(t),t.connect(i),i.connect(e.destination);let s=e.createDelay(.3),r=e.createBiquadFilter(),a=e.createGain();s.delayTime.value=.089,r.type="lowpass",r.frequency.value=1700,a.gain.value=.12,this.mix.connect(s),s.connect(r),r.connect(a),a.connect(t),this.send=a;let o=mn(417),c=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=c.getChannelData(0);for(let h=0;h<l.length;h++)l[h]=o()*2-1;this.noise=c,this.engine=[];for(let h=0;h<5;h++){let u=Bi[h].cyl;this.engine.push([Zp(e,u,0,923+h*15),Zp(e,u,1,445+h*17)])}this.voices=[0,1,2,3,4,5].map(h=>{let u=e.createGain(),d=e.createStereoPanner(),f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=970,f.Q.value=.71,u.gain.value=0,f.connect(u),u.connect(d),d.connect(this.mix);let m=[];for(let p=0;p<(h?1:2);p++){let v=e.createOscillator(),y=e.createGain(),b=e.createBiquadFilter();b.type="peaking",b.frequency.value=p?590:158,b.Q.value=1.6,b.gain.value=p?6:9.5,y.gain.value=p?.69:.96,v.setPeriodicWave(this.engine[0][p]),v.frequency.value=10,v.connect(b),b.connect(y),y.connect(f),v.start(),m.push(v)}let x=e.createOscillator(),g=e.createGain();return x.type="triangle",g.gain.value=h?.095:.21,x.frequency.value=70,x.connect(g),g.connect(f),x.start(),{volume:u,pan:d,banks:m,lp:f,sub:x,model:0}}),this.wind=this.bed(480,.45),this.tyres=this.bed(1080,1.3),this.motor=this.bed(280,1.91),this.whistle=this.bed(3310,9.3),this.rain=this.bed(3400,.64)}bed(e,t){let i=this.ctx,s=i.createBufferSource(),r=i.createBiquadFilter(),a=i.createGain();return a.gain.value=0,s.buffer=this.noise,s.loop=!0,r.type="bandpass",r.frequency.value=e,r.Q.value=t,s.connect(r),r.connect(a),a.connect(this.mix),s.start(0,e*.028%1.9),{freq:r.frequency,g:a.gain}}ping(e=520,t=.14,i=.12,s=e,r=0){if(!this.ctx||!this.armed||this.api.muted?.())return;let a=this.ctx,o=a.createOscillator(),c=a.createGain(),l=a.currentTime+r;o.frequency.setValueAtTime(e,l),o.frequency.exponentialRampToValueAtTime(s,l+i),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(t,l+.006),c.gain.exponentialRampToValueAtTime(1e-4,l+i),o.connect(c),c.connect(this.mix),o.start(l),o.stop(l+i+.01)}burst(e=450,t=.4,i=.19,s=110,r=1.18){if(!this.ctx||!this.armed||this.api.muted?.())return;let a=this.ctx,o=a.createBufferSource(),c=a.createBiquadFilter(),l=a.createGain(),h=a.currentTime;c.type="bandpass",c.Q.value=r,c.frequency.setValueAtTime(e,h),c.frequency.exponentialRampToValueAtTime(s,h+i*.81),l.gain.setValueAtTime(1e-4,h),l.gain.linearRampToValueAtTime(t,h+.011),l.gain.exponentialRampToValueAtTime(1e-4,h+i),o.buffer=this.noise,o.connect(c),c.connect(l),l.connect(this.mix),o.start(h),o.stop(h+i)}event(e){if(e==="count"&&this.ping(610,.32,.21),e==="go"&&(this.ping(1162,.36,.48),this.burst(260,.31,.38,1200)),e==="land"&&(this.burst(450,1.4,.29,72),this.ping(107,.33,.23,41)),e==="boost"&&(this.burst(416,1.08,.82,3720,.85),this.ping(166,.086,.37,430)),e==="check"&&(this.ping(950,.079,.12),this.ping(1290,.08,.19,1290,.065)),e==="finish")for(let[t,i]of[392,494,587,784].entries())this.ping(i,.24,.49,i,t*.084);["contact","gap","edge","bump"].includes(e)&&(this.ping(138,.4,.32,46),this.burst(1372,1.8,.34,138,.79))}silence(){this.ctx&&(Wt(this.mix.gain,0,this.ctx.currentTime,.018),this.running=!1)}play(e,t,i,s,r){if(!this.ctx||!this.armed)return;let a=this.ctx,o=a.currentTime;if(this.api.muted?.()){this.running&&this.silence();return}this.running||(Wt(this.mix.gain,.82,o),this.running=!0);let{player:c,list:l,track:h}=e,u=t==="count",d=t==="finish",f=u?0:c.v,m=Xe(f/74,0,1.2),x=Xe(Math.sqrt(s),.57,1.32),g=d?Wc(0,1-r*1.52):1,p=c.braking||c.air?.24:c.boost?1:.69;Wt(this.send.gain,(h.world===2?.18:.092)*(i?.57:1),o);for(let y=0;y<this.voices.length;y++){let b=this.voices[y],_=l[y],S=y!==0;if(!_||_.respawn||_.done&&S){Wt(b.volume.gain,0,o,.017);continue}let E=_.s-c.s,k=_.x-c.x,T=Ly(E*E+k*k);if(T>75){Wt(b.volume.gain,0,o);continue}_.model!==b.model&&(b.model=_.model,b.banks.forEach((V,P)=>V.setPeriodicWave(this.engine[_.model][P])));let w=Bi[b.model],C=u?1470+310*ld(r*7+y)+1580*Wc(0,ld(r*5.2+y))**2:_.rpm,U=S?Xe(332/(332+(_.v-c.v)*E/Wc(3,T)),.74,1.35):1,D=Wc(7,C/120*U*x);b.banks.forEach((V,P)=>Wt(V.frequency,D*(1+P*.0022),o,.019)),Wt(b.sub.frequency,D*w.cyl*.5,o,.02),Wt(b.pan.pan,S?Xe(k/(T*.52+1),-.94,.94):0,o);let O=S?1/(1+.0127*T*T):1,F=_.shift>.037?.49:1,A=S?.201:.39+p*.32;Wt(b.lp.frequency,(530+C*(i?.194:.294))*w.pitch*(S?.63:1),o),Wt(b.volume.gain,A*O*F*g,o,.025)}!d&&c.gear!==this.lastGear&&(this.burst(232,.46,.106,70),this.lastGear=c.gear),Wt(this.wind.g,m*m*(i?.134:.248)*g,o,.088),Wt(this.wind.freq,(328+m*652)*x,o);let v=Xe((ky(c.dx)-4.5)/9,0,1);Wt(this.tyres.g,c.air?0:g*(.031*m+(c.braking?.27:0)+v*.18),o,.047),Wt(this.tyres.freq,(1410+m*735+v*1740)*x,o),Wt(this.motor.g,(c.respawn?0:.39)*p*g,o),Wt(this.motor.freq,(185+c.rpm*.076)*x,o),Wt(this.whistle.g,(c.boost?.167:.052*m)*g,o),Wt(this.whistle.freq,(830+c.rpm*.39)*x,o),Wt(this.rain.g,h.world===2?.081*g:0,o)}dispose(){this.armed=!1,this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}};var Qp=`/* Chrono Rush runs in either a portal stage or the standalone player. */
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
.vx-loading>span{font-size:14px;color:#c8d6e5}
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
`;var{sin:TE,cos:EE,min:hd,max:Uy,round:AE,floor:RE,ceil:Ny,abs:zy}=Math,em={help:Dp,custom:kp,routes:Ip,standings:Up,level:n=>Zh(n,!0),options:Zh,credits:Lp},Oy={lobby:Pp,finish:Np,pause:Fp,photo:zp,replay:Op},xi=n=>n==="count"||n==="drive";function CE(n,e){let t=!0,i=null,s=null,r=a=>{if(!t||s)return;i?.dispose(),i=null;let o={...e,save:l=>{let h=e.load?.();e.save?.({...h,...l})}};s=wd(n,o);let c=document.createElement("div");c.className="vx-classic",c.style.cssText="padding:8px 12px;color:#e5e9f2;font:500 14px/1.4 system-ui;background:#182233;border-radius:10px;margin-bottom:8px",c.textContent=e.lang==="en"?"Classic mode · 3D could not start on this browser. Your time trials are available.":"Mode classique · La 3D n’a pas pu démarrer dans ce navigateur. Ton contre-la-montre reste disponible.",n.prepend(c)};try{i=new dd(n,e,r),i.enter()}catch(a){r(a)}return()=>{t=!1,i?.dispose(),s?.()}}var dd=class{constructor(e,t,i){this.root=e,this.api=t,this.fallback=i,this.en=+(t.lang==="en"),this.h=new La(t),this.T=(s,r)=>this.en?r:s,this.audio=new qc(t),this.state="init",this.activeTime=0,this.speed=1,this.panel="",this.dead=!1,this.busy=!1,this.dirty=!0,this.fps=0,this.carTime=0,this.events=new AbortController,this.axes={},this.accum=0,this.paintTime=0,e.innerHTML=`<style>${Ma}${Qp}</style><section class="vx crush" aria-label="Chrono Rush" data-mode="init">
  <canvas class="vx-scene" aria-label="${this.T("Circuit automobile en 3D","3D racing circuit")}"></canvas>
  ${Gp(this.en)}
  <div class="vx-layer"></div>
  <div class="vx-loading" role="status">${Nc}<span>${this.T("Préparation de la piste","Preparing track")}</span><i></i></div>
  <div class="vx-toast" role="status" hidden></div></section>`,this.el=e.querySelector(".vx"),this.canvas=this.el.querySelector(".vx-scene"),this.layer=this.el.querySelector(".vx-layer"),this.loader=this.el.querySelector(".vx-loading"),this.snack=this.el.querySelector(".vx-toast")}async enter(){try{if(typeof DecompressionStream>"u"||!window.WebGL2RenderingContext)throw Error("Compatibility");this.stage=new Gc(this.canvas,this.en,this.h.opts),this.hud=new Oc(this),this.input=new Hc(this),this.resize=()=>{this.dead||(this.stage.resize(this.el.clientWidth,this.el.clientHeight),this.el.dataset.layout=this.stage.layout,this.el.classList.toggle("vx-tactile",matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||this.el.clientWidth<630),this.dirty=!0)},this.observe=new ResizeObserver(this.resize),this.observe.observe(this.el),this.resize();let e={signal:this.events.signal};window.addEventListener("resize",this.resize,e),this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),!this.dead&&(this.input.idle(),this.h.write(),this.loader.hidden=!1,this.loader.querySelector("span").textContent=this.T("Rétablissement de la 3D…","Restoring 3D…"),this.gpuLost=!0,this.stage.releaseContext(),this.rescue=setTimeout(()=>{this.gpuLost&&!this.dead&&this.fallback(Error("GPU context lost"))},8500))},e),this.canvas.addEventListener("webglcontextrestored",()=>{this.dead||(clearTimeout(this.rescue),this.gpuLost=!1,this.stage.optics.landScene=null,this.stage.snap(),this.loader.hidden=!0,this.dirty=!0)},e),document.addEventListener("click",t=>{let i=t.target?.closest?.("[data-do]")?.dataset.do;i==="mute"&&!this.api.muted?.()&&this.audio.arm(),i&&/^(phone|rank|rules|account|lang)/.test(i)&&xi(this.state)&&this.input.idle()},e),this.tick=this.tick.bind(this),this.raf=requestAnimationFrame(this.tick),await this.prepare("lobby")}catch(e){this.dead||this.fallback(e)}}notify(e,t=1.6){this.snack.textContent=e,this.snack.hidden=!1,clearTimeout(this.flash),this.flash=setTimeout(()=>this.snack.hidden=!0,t*1e3)}persist(){!this.h||!this.pack||this.busy||!this.pack.race||(this.state==="drive"||this.state==="pause"||this.state==="photo"&&this.from==="pause")&&this.h.store(this.pack)}async prepare(e,t=null,i=null){if(this.busy||this.dead)return;let s=e!=="lobby",r=this.state==="init";this.busy=!0,this.layer.inert=!0,this.input.release(),this.hud.el.hidden=!0,this.audio.silence(),this.loader.style.backgroundImage=r?"":`linear-gradient(100deg,#080d16ef,#10121ad9),url("${ls("region"+this.h.t.world+".webp")}")`,this.loader.classList.toggle("vx-subload",!r);let a=setTimeout(()=>{this.busy&&(this.loader.hidden=!1)},170);try{let o=t||(s?this.h.grid(i):this.h.build());if(!await this.stage.load(o,{grid:s})||this.dead)return;if(this.pack=o,this.report=null,this.league=!1,this.replay=null,this.follow=0,s)this.panel="",this.stage.snap(),this.replay=new Ua(o),this.state="count",this.left=t?1.52:3.14,this.stage.L.startLight.value=0,this.lastNumber=-1,this.waiting=!0,this.countResume=!!t,this.hud.begin(),this.nextSave=o.clock+4.5,this.finishTime=0,this.accum=0;else{if(this.state="lobby",this.panel!=="custom"){let l=[.643,.78,-.662,.62,-.69,.815,.69,-.61,.77,.42,-.61,.72][o.track.index];Object.assign(this.stage.rig,{orbit:l,sky:1.08,reach:6.25}),this.panel="",this.heldOrbit=!1}this.carTime=0}this.stage.world.fx.clear(),this.snack.hidden=!0,this.render(),this.paint(0),this.last=performance.now(),this.refreshAt=this.last,this.h.write(),this.loader.hidden=!0}catch(o){this.dead||this.fallback(o)}finally{clearTimeout(a),this.busy=!1,this.layer.inert=!1}}render(){let e=em[this.panel]||Oy[this.state],t=this.layer.querySelector(".vx-flow")?.scrollTop||0,i=this.layer.contains(document.activeElement)?document.activeElement?.dataset.cr:"";this.el.dataset.mode=this.state,this.el.dataset.panel=this.panel,this.layer.innerHTML=e?e(this):"",this.hud.el.hidden=!xi(this.state),this.hud.gas.hidden=this.h.opts.auto||!this.pack.race,this.hud.el.classList.toggle("vx-manual",!this.hud.gas.hidden);let s=this.layer.querySelector(".vx-flow");s&&this.panel===this.wasPanel&&(s.scrollTop=t),i&&Array.from(this.layer.querySelectorAll("button")).find(a=>a.dataset.cr===i)?.focus({preventScroll:!0}),this.wasPanel=this.panel,this.dirty=!0}zoom(e){let t=this.stage.rig;t.reach=Xe(t.reach-e*Math.max(.77,t.reach*.118),3.51,30.5),this.dirty=!0}savePhoto(){if(this.shooting)return;this.shooting=!0;let e="Chrono-Rush-"+String(this.h.current+1).padStart(2,"0")+"-"+Date.now()+".jpg";this.stage.capture(()=>this.paint(0)).then(t=>{if(this.dead)return;let i=URL.createObjectURL(t),s=document.createElement("a");s.href=i,s.download=e,this.el.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),3e4),this.notify(this.T("Photo prête","Photo ready"))}).catch(()=>this.notify(this.T("Photo indisponible sur cet appareil","Photo unavailable on this device"))).finally(()=>{this.shooting=!1})}pause(){xi(this.state)&&(this.lastRun=this.state,this.input.release(),this.audio.silence(),this.state="pause",this.panel="",this.persist(),this.render())}resume(){this.state==="pause"&&(this.input.release(),this.state=this.lastRun||"drive",this.last=performance.now(),this.panel="",this.audio.arm(),this.render())}changeView(){let e=this.h.opts;if(this.state==="replay"){this.replayView=(this.replayView+1)%5,this.stage.snap(),this.dirty=!0,this.notify(this.replayView===4?this.T("Caméra TV","TV camera"):Tr[this.replayView][this.en],.82);return}e.view=(e.view+1)%Tr.length,this.stage.snap(),this.h.write(),this.dirty=!0,this.notify(Tr[e.view][this.en],.82)}back(){if(this.panel){this.panel="",this.render();return}switch(this.state){case"lobby":break;case"count":case"drive":this.pause();break;case"pause":this.resume();break;case"photo":{Object.assign(this.stage.rig,this.savedRig),this.state=this.from,this.follow=this.wasFollowing||0,this.panel=this.beforePanel,this.stage.snap(),this.render();break}case"replay":this.state="finish",this.follow=0,this.stage.snap(),this.render();break;case"finish":this.prepare("lobby");break}}photo(){this.state==="photo"||this.busy||(xi(this.state)&&this.pause(),this.from=this.state,this.beforePanel=this.panel,this.panel="",this.savedRig={...this.stage.rig},this.photoPack=this.state!=="lobby"&&this.pack.race,this.wasFollowing=this.follow,this.state!=="lobby"&&Object.assign(this.stage.rig,{orbit:.68,sky:1.18}),this.stage.rig.reach=jh(this.stage.camera.aspect),this.state="photo",this.audio.silence(),this.stage.snap(),this.render())}setting(e,t){let i=this.h.opts;if(e==="tier"){if(i.tier=t,this.h.select(this.h.current),this.panel=this.panel==="level"?"":this.panel,this.h.write(),this.h.t.index!==this.pack.track.index){this.prepare("lobby");return}}else e==="quality"?(i.quality=t-1,this.resize(),this.stage.quality>=2&&this.stage.upgrade()):["view","assist","stripe"].includes(e)?i[e]=t:["labels","auto","guide","reduced"].includes(e)&&(i[e]=!!t);["reduced","view"].includes(e)&&this.stage.snap(),e==="assist"&&(this.pack.assist=i.assist),e==="stripe"&&this.stage.ride(i.color,i.stripe),this.h.write(),this.render()}action(e){if(this.dead||this.busy||this.shooting||!e)return;let[t,i]=e.split("/"),s=Number(i),r=this.h,a=r.opts,o=this.pack,c=this.state==="lobby",l=xi(this.state);if(em[t]){this.panel=t,t==="routes"&&(this.area=r.t.world),this.render();return}switch(t){case"back":this.back();return;case"resume":this.resume();return;case"pause":this.pause();return;case"lobby":this.persist(),this.panel="",r.select(r.current),this.prepare("lobby");return;case"car":a.driver=(a.driver+s+5)%5,this.prepare("lobby");return;case"mode":if(r.setMode(i),r.t.index!==o.track.index){this.prepare("lobby");return}break;case"paint":a.color=s,this.stage.ride(s,a.stripe);break;case"ghost":r.ghost=!r.ghost;break;case"region":this.area=s,this.render();return;case"track":r.select(s),this.panel="",this.prepare("lobby");return;case"tier":case"quality":case"assist":case"guide":case"labels":case"view":case"stripe":case"reduced":case"auto":this.setting(t,s);return;case"start":case"retry":case"next":case"continue":{if(t==="start"&&!c||t==="next"&&this.state!=="finish"||t==="retry"&&this.state==="finish"&&o.mode==="cup")return;if(this.audio.arm(),t==="next"){if(this.h.duel)return;o.mode==="cup"?r.select(o.track.index):r.select((r.current+1)%Xi.length)}let h=t==="continue"?r.restore():null;if(t==="continue"&&!h){r.checkpoint=null,this.notify(this.T("Reprise indisponible","Cannot restore this run")),this.render();return}t!=="continue"&&!r.single&&(r.checkpoint=null),this.prepare("count",h,t==="retry"?o.seed:null);return}case"recover":if(o.player.done||c||this.state==="photo")return;Ud(o.player),this.stage.snap(),this.stage.world.fx.clear(),this.hud.call(this.T("Dernière porte","Last checkpoint")),this.state==="pause"&&this.resume();return;case"camera":(l||this.state==="replay")&&this.changeView();return;case"photo":this.photo();return;case"zoom":this.zoom(s);return;case"angle":Object.assign(this.stage.rig,{orbit:.68,sky:1.24,reach:jh(this.stage.camera.aspect)}),this.dirty=!0;return;case"savePhoto":this.savePhoto();return;case"table":this.league=!!s,this.render();return;case"replay":this.input.release(),this.audio.silence(),this.stage.snap(),this.stage.world.fx.clear(),this.replayView=a.reduced?a.view:4,this.state="replay",this.frozen=!1,this.at=0,this.follow=0,this.rate=1,this.audio.arm(),this.render();return;case"freeze":this.at>=this.replay.duration&&(this.at=0,this.stage.snap(),this.stage.world.fx.clear()),this.frozen=!this.frozen,this.render();return;case"follow":this.follow=(this.follow+1)%o.list.length,this.follow&&this.stage.upgrade(this.follow),this.stage.snap(),this.render();return;case"rate":this.rate={.25:.5,.5:1,1:1.5,1.5:.25}[this.rate],this.render();return;default:return}this.h.write(),this.render()}onEvent=(e,t,i)=>{let{hud:s,stage:r,h:a,pack:o,T:c}=this;switch(this.audio.event(e),e){case"bump":case"contact":r.impulse(e==="contact"?1.09:Xe(i*.066,.22,.93)),r.world.fx.contact(t,e==="contact");break;case"land":r.impulse(.89);break;case"gap":s.call(c("Prends plus de vitesse","Take the jump faster"),1.08,"bad");break;case"edge":s.call(c("Sortie de piste","Off track"),1.02,"bad");break;case"check":{let l=t.times[t.check],h=a.best?.times?.[t.check],u=l-h,d=h&&!o.race?(u<0?"−":"+")+zy(u).toFixed(3)+" s":Tn(l);s.call(c("Porte ","Gate ")+t.check+"  ·  "+d,1.28,h&&!o.race&&u<0?"good":""),this.nextSave=o.clock;break}}};finish(){let e=this.pack;this.input.release(),this.state="finish",e.player.ticks%5&&this.replay.record(e,!0),this.lastFrame=e.list.map(i=>({...i,over:0}));let t=Nd(e);this.report=this.h.finish(e,t),this.league=!!this.report.over,this.finishTime=0,this.stage.world.fx.clear(),this.stage.snap(),this.render()}advance(e){let{pack:t,stage:i,hud:s,audio:r}=this;if(this.state==="count"){this.waiting||(this.left=Uy(0,this.left-e)),this.waiting=!1;let a=hd(3,Ny(this.left));i.L.startLight.value=this.left>0?3.14-this.left:4,a!==this.lastNumber&&(s.signal(a?String(a):"GO"),r.event(a?"count":"go"),this.lastNumber=a),this.left||(this.state="drive",this.started=t.clock,this.accum=0,this.render())}if(this.state==="drive"){for(t.clock-this.started>.58&&(s.lights.hidden||s.signal(""),t.clock-this.started>1.45&&(i.L.startLight.value=0)),this.accum+=hd(e,.147);this.accum>=bt;)if(this.accum-=bt,ml(t,this.axes,this.onEvent),this.replay.record(t),t.player.done){this.finish();break}t.clock>=this.nextSave&&(this.persist(),this.nextSave=t.clock+5.25)}if(this.state==="replay"&&!this.frozen&&(this.at=hd(this.replay.duration,this.at+e*this.rate),this.at>=this.replay.duration&&(this.frozen=!0,this.render()),this.dirty=!0),this.state==="finish"&&(this.finishTime+=e),xi(this.state)||this.state==="finish"&&this.finishTime<1.67)r.play(t,this.state,this.h.opts.view===3,1,this.state==="finish"?this.finishTime:this.activeTime);else if(this.state==="replay"&&!this.frozen){let a=this.replay.seek(this.at),o=a[this.follow],c=this.follow?[o,...a.filter(l=>l!==o)]:a;r.play({list:c,player:o,track:t.track},"replay",this.replayView===3,this.rate,this.at)}else r.running&&r.silence()}paint(e){let{stage:t,pack:i,state:s,h:r}=this;if(!t||!i||!t.live)return;let a=s==="photo"?this.from:s,o=this.activeTime,c=s,l={mode:r.opts.view,left:this.left,rear:this.axes.rear,drawer:!!this.panel,freeze:this.heldOrbit};if(a==="lobby"&&(o=this.carTime,l.garage=!0,s==="lobby"&&(c="garage")),s==="pause"&&(c=this.lastRun||"drive"),a==="finish"&&(l.poses=this.lastFrame,o=r.opts.reduced?0:this.finishTime),a==="replay"&&(l.poses=this.replay.seek(this.at),l.mode=this.replayView,l.rear=!1,o=this.at,this.follow&&l.mode===3&&!t.close[this.follow]&&(l.mode=0),s==="replay")){let h=this.layer.querySelector("[data-scrub]");h&&(h.value=this.at);let u=this.layer.querySelector(".vx-playhead");u&&(u.textContent=Tn(this.at,1))}(a==="replay"||s==="photo")&&(l.follow=this.follow),t.draw(c,o,s==="replay"&&this.frozen?0:s==="replay"?e*this.rate:e,l),xi(s)&&this.hud.paint(),this.dirty=!1}tick(e){if(this.dead)return;this.raf=requestAnimationFrame(this.tick);let t=Xe((e-(this.last||e))/1e3,0,.2);if(this.last=e,!(this.busy||!this.pack||this.gpuLost||document.hidden||this.shooting)){t>.002&&t<.19&&(this.fps=this.fps?this.fps*.956+.044/t:1/t);try{if(document.querySelector("dialog[open]")&&xi(this.state)&&this.pause(),this.input.poll(),this.busy||this.dead)return;xi(this.state)&&(this.activeTime+=t),this.state==="lobby"&&(this.carTime+=t),this.stage.auto(t,this.state==="drive"),this.advance(t);let i=xi(this.state),s=this.state==="lobby"||this.state==="finish";(i||this.stage.redraw||this.dirty||s&&!this.h.opts.reduced&&e-this.paintTime>34)&&(this.paint(i||this.state==="replay"?t:0),this.paintTime=e,this.stage.redraw=!1)}catch(i){this.fallback(i)}}}dispose(){this.dead||(this.persist(),this.dead=!0,this.events.abort(),cancelAnimationFrame(this.raf),clearTimeout(this.flash),clearTimeout(this.rescue),this.observe?.disconnect(),this.input?.dispose(),this.hud?.destroy(),this.audio?.dispose(),this.stage?.dispose())}};export{CE as mount,bm as simulation};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
