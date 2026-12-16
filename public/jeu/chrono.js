function _d(){let i=[],e=[],t=[],n=new Map,s="#070d1d",r="#e6f8ff",a="#ff4a08",o="#ffb016",c=1,l=0,h=!1;function u(L,A,B){L*=c;let P=L+","+A+","+B,F=n.get(P);return F||(F={x:L,y:A,z:B,u:0,v:0},i.push(F),n.set(P,F)),F}function d(L,A,...B){return{a:u(...L),b:u(...A),ink:B}}function f(L,A,...B){let P=B.map(H=>{let $=[];for(let ie=0;ie<H.length;ie+=3)$.push(u(H[ie],H[ie+1],H[ie+2]));return $});(l?t:e).push({ink:L,width:A,path:P,visible:l,detail:h})}let m=(L,...A)=>f(L,0,...A),x=(L,A,...B)=>f(L,A,...B);function g(L){for(let A of[-1,1])c=A,L(A);c=1}function p(L,A,B){let P=47-B,F=47,H=d([P,L,0],[F,L,1],"#080e19","#1d2634","#121928","#050a13");m("#030a1799",[P-2,L,0],[P-2,L-10,0,F+1,L-10,0,F+1,L,0],[F+1,L+10,0,P-2,L+10,0,P-2,L,0]),m(H,[P,L,A*2],[F,L,A*2],[F,L-A,A*2,F,L-A,A],[F,L-A,0,F-3,L-6,0],[P+3,L-6,0],[P,L-A,0,P,L-A,A]);for(let ve=1;ve<4&&L<0;ve++){let pe=P+B*ve/4;x("#050b16",.85,[pe,L-A,A],[pe,L-A,2,pe,L-5,.3])}function $(ve,pe){let X=pe*.5523;m(ve,[F,L-pe,A],[F,L-pe,A+X,F,L-X,A+pe,F,L,A+pe],[F,L+X,A+pe,F,L+pe,A+X,F,L+pe,A],[F,L+pe,A-X,F,L+X,A-pe,F,L,A-pe],[F,L-X,A-pe,F,L-pe,A-X,F,L-pe,A])}l=c,$("#090d16",A),h=!0;let ie=d([F,L,A*.2],[F,L,A*1.8],"#36405a","#c3d6e6","#505b74","#f2feff");$(ie,A*.77),$("#141c2b",A*.68),m("#ff4a17",[F,L-6,A-4],[F,L-9,A,F,L-6,A+4],[F,L-4,A+3],[F,L-4,A-3]);let xe=(ve,pe)=>[F,L+Math.cos(ve)*A*pe,A+Math.sin(ve)*A*pe];for(let ve=0;ve<6;ve++){let pe=ve*Math.PI/3;m(ie,xe(pe,.15),xe(pe+.2,.72),xe(pe+.48,.72),xe(pe+.6,.15))}$(o,2.4),$(s,1.4),l=0,h=!1}g(()=>{p(36,13,13),p(-35,14,17)}),m(s,[-44,57,3],[44,57,3],[44,-47,3],[35,-55,4],[-35,-55,4],[-44,-47,3]),g(()=>{m(s,[47,50,5],[42,22,3],[47,-21,3],[46,-49,7],[44,-40,25],[44,37,23]),m(d([44,0,2],[44,0,26],"#50101a",a,"#ffb32a","#882013"),[45,52,5],[47,50,16,47,45,28,44,36,28],[45,26,28,44,18,18,42,18,7],[47,-13,5],[47,-25,17,47,-25,30,44,-36,30],[46,-46,30,46,-50,20,45,-49,9],[43,-53,7],[45,-50,14,47,-47,28,46,-34,28],[46,-20,28,46,-21,4,46,-20,4],[43,21,4],[45,28,33,45,48,33,45,49,6]),m("#0e1828",[43,14,13],[44,-23,25],[46,-13,7]),x(a,1.5,[43,21,4],[47,-18,4])}),e.push(...t);let b=[0,65,17],y=[0,-54,27],v=d([-46,0,22],[46,0,22],"#ad250d","#ffae14","#fe6708","#ff8d0b","#ffcc39","#ff7312","#e53c0a");m(v,b,[36,65,18,47,53,24,46,34,27],[45,13,28,37,7,18,42,-11,21],[47,-24,31,49,-43,32,42,-50,25],[34,-55,27,17,-54,27,...y],[-17,-54,27,-34,-55,27,-42,-50,25],[-49,-43,32,-47,-24,31,-42,-11,21],[-37,7,18,-45,13,28,-46,34,27],[-47,53,24,-36,65,18,...b]),g(L=>{m("#74160f",[43,17,25],[36,4,20,32,-19,21,43,-38,30],[31,-19,22,33,13,23,36,36,27]),m(s,[40,13,24],[34,-2,20,33,-11,19,40,-23,26],[31,-14,21,35,15,22,38,31,27]),m(d([29,19,27],[46,15,25],a,"#ff9b0a","#fff3ad","#e53d09"),[26,39,22],[40,68,24,51,43,32,43,16,25],[40,31,29,35,33,28,26,39,22]),x("#fffac2",1.25,[43,49,26],[47,38,29,44,21,27,41,13,23]),x(s,2.4,[26,18,28],[36,17,31]),m(s,[33,16,30],[32,20,37,45,20,35,43,17,32],[41,14,29,33,16,30]),x(L>0?"#ffe9b6":o,1.4,[34,18,33],[36,20,36,42,18,34])});let _=d([0,24,43],[0,-26,24],"#1b3853","#0f203d","#29486d","#071326","#0d1728");m(_,[0,35,27],[27,35,26,29,17,28,30,-32,23],[0,-40,28,-30,-32,23],[-29,17,28,-27,35,26,0,35,27]),g(()=>{m(s,[29,28,26],[26,18,45,21,21,45,16,8,46],[18,-17,40,28,-33,25],[31,-13,19,31,10,20,29,28,26]),m(d([23,0,43],[30,0,22],"#94dbf8","#193353","#071326","#3b6080"),[29,26,26],[27,21,38,22,11,45,19,8,44],[22,-7,42,28,-23,30],[31,-10,24,30,12,23,29,26,26]),x("#7eaecc",.7,[30,16,26],[31,8,24,30,-13,25,28,-23,30]),x("#0a1828",2,[24,-1,39],[30,-7,26])});let w=d([-22,5,45],[22,5,45],"#ae2209","#ff8409","#ffbc24","#ff8408","#ffeb86","#f75909");m(w,[-22,13,42],[-21,29,44,21,29,44,22,13,42],[20,-6,44],[14,-12,45,-14,-12,45,-20,-6,44]),x("#ffeda4",1.2,[-21,15,42],[-17,29,44,17,29,44,21,15,42]),m("#281923",[-7,24,44],[7,24,44],[7,-10,44],[-7,-10,44]),m("#fff8e4",[-4,24,44],[4,24,44],[4,-10,44],[-4,-10,44]),m(d([0,-6,45],[0,-35,26],"#041329","#276080","#16334e","#071529","#0b172b"),[-19,-5,44],[-13,-11,45,13,-11,45,19,-5,44],[23,-21,38,25,-35,27],[6,-38,27,-6,-38,27,-25,-35,27],[-23,-21,38,-19,-5,44]),m("#9ee7ff63",[-18,-6,44],[-16,-9,45,-7,-9,45],[-19,-22,35],[-22,-20,36]),m("#c5f8ff7a",[12,-9,45],[17,-8,44,18,-6,44],[6,-17,40],[1,-17,40]),x("#bdf4ff",.85,[-18,-6,44],[-12,-11,45,12,-11,45,18,-6,44]);for(let L=0;L<4;L++){let A=-21-L*4,B=36-L*2.35,P=20+L;x(s,2.7,[-P,A,B],[0,A-3,B-1,P,A,B]),x("#53728d",.7,[-P,A,B+.9],[0,A-3,B,P,A,B+.9])}g(()=>{m(d([19,-18,38],[42,-24,30],"#fc5509","#ffa518","#fff49a","#ee4707","#9c240c"),[20,15,43],[24,4,41,28,-26,34,39,-39,29],[23,-43,27],[24,-25,36,17,-9,46,20,15,43]),x("#ffed96",1.1,[20,9,44],[23,-5,43,25,-30,35,35,-39,29]),m(d([30,-30,26],[47,-33,27],"#db3608","#ff9e14","#ffdd58","#ff7412","#bc230d"),[31,-6,22],[47,-10,28,49,-37,37,44,-46,28],[40,-52,25,29,-54,27],[33,-31,30,36,-19,30,31,-6,22]),x("#fffcd1",1.6,[38,-15,28],[42,-25,33,43,-40,32,41,-47,28]);for(let L=0;L<3;L++){let A=-21-L*4;x("#84250b",1.6,[34,A,29],[38,A-2,31])}});let S=d([0,-54,27],[0,-56,5],"#ff8b16","#e43207","#9f1f0a","#ff6809","#681112");m(S,[-42,-50,25],[-34,-55,27,-17,-54,27,...y],[17,-54,27,34,-55,27,42,-50,25],[48,-47,18,45,-50,8,38,-52,7],[28,-56,4,-28,-56,4,-38,-52,7],[-45,-50,8,-48,-47,18,-42,-50,25]),m(d([0,-54,24],[0,-55,10],"#071020","#19293b","#030510"),[-44,-50,23],[-36,-55,25,36,-55,25,44,-50,23],[41,-54,13,34,-55,12],[0,-56,9,-34,-55,12],[-41,-54,13,-44,-50,23]),m(s,[-43,-52,6],[-36,-55,7,-24,-56,15,-18,-56,15],[18,-56,15],[24,-56,15,36,-55,7,43,-52,6],[38,-53,3],[0,-62,.3,-38,-53,3]),x("#5d7186",.8,[-29,-55,9],[-20,-56,14],[20,-56,14],[29,-55,9]);for(let L=-3;L<=3;L++){let A=L*6;m("#293848",[A-1,-57,8],[A+1,-57,8],[A+.6,-58,1],[A-.6,-58,1])}let C=d([0,-56,14],[0,-58,6],"#ecf6ff","#7890a3","#29334a","#b8c5ce"),E=[];g(()=>{m(C,[7,-56,13],[19,-56,13],[23,-56,7],[8,-58,7]),m("#010516",[8,-56,12],[18,-56,12],[21,-56,8],[9,-58,8]),E.push(u(14,-57,10)),x("#ff9b27",1.2,[26,-55,9],[39,-53,7,44,-50,11]);let L=[[4,-55,19],[15,-55,18,32,-54,21,41,-51,21],[37,-53,16,31,-55,16]];x("#881124",5.8,...L),x("#ff1532",3.3,...L),x("#ffbec6",1.25,...L),x("#ff435a",1,[19,-55,16],[29,-55,17]);for(let A=0;A<3;A++)x("#263446",.85,[5,-55,17-A*1.5],[16,-55,17-A*1.5])}),m(r,[-3,-55,21],[0,-55,21.5],[3,-55,21],[0,-55,17]),m(s,[-1.4,-55,20.5],[1.4,-55,20.5],[0,-55,18.7]),g(()=>{m(s,[17,-49,26],[16,-42,35],[20,-42,35],[22,-49,26]),x("#7c94a6",1,[20,-49,26],[18,-42,34])}),m("#030912",[-43,-45,34],[0,-52,33,43,-45,34],[43,-45,31],[0,-52,30,-43,-45,31]),m(d([0,-34,36],[0,-49,33],"#76879b","#26374c","#071225","#243347"),[-43,-33,35],[0,-46,34,43,-33,35],[43,-45,34],[0,-52,33,-43,-45,34]),x("#d5e5ee",.85,[-43,-33,35],[0,-46,34,43,-33,35]),x("#ffae22",.85,[-43,-45,32],[0,-52,31,-43,-45,32]),g(()=>{m(a,[41,-33,35],[44,-31,37],[44,-47,37],[41,-47,30]),x("#ffffc3",1.2,[43,-31,37],[43,-47,37]);for(let L=0;L<3;L++){let A=27+L*4;x(L?r:o,2,[A,-37+L,35],[A+3,-45,34])}});let M=e.length;g(()=>{let L=[[4,-55,19],[15,-55,18,32,-54,21,41,-51,21],[37,-53,16,31,-55,16]];x("#ff19343b",14,...L),x("#ff17378e",8,...L),x("#ff4c42",4,...L),x("#fff5cc",2.4,...L)}),x("#ff2929",2,[-8,-55,23],[8,-55,23]);let k=e.length;m("#56eaff",[-43,-48,5],[-49,-32,7,-46,-6,9,-45,10,9],[-46,35,24,-47,51,28,-19,32,28],[-22,11,45],[-20,29,44,20,29,44,22,11,45],[19,32,28],[47,51,28,46,35,24,45,10,9],[46,-6,9,49,-32,7,43,-48,5],[27,-61,2,-27,-61,2,-43,-48,5]),m("#56eaff",[-46,34,26],[0,71,16,46,34,26],[44,-44,27],[0,-56,26,-44,-44,27]),m("#56eaff",[-21,12,43],[0,32,45,21,12,43],[26,-34,28],[-26,-34,28]);let N=e.length;x("#e5ffff",2.4,[-42,-45,34],[0,-52,33,42,-45,34]),x("#096380",2.5,[-26,-35,27],[-19,-5,44],[0,-11,45,19,-5,44],[26,-35,27]),x("#efffff",3,[-38,-51,20],[0,-57,16,38,-51,20]);let D=[...new Set(e.slice(k).flatMap(L=>L.path.flat()))],O=0;return n.clear(),function(A,B,P,F,H,$,ie,xe){let ve=Math.cos(B),pe=Math.sin(B),X=Math.sin(P),te=Math.cos(P);A.save(),A.scale(F/100,F/100),O++;for(let fe of xe?D:i){let oe=fe.y*ve-fe.x*pe,Le=380/(380+oe*te);fe.u=(fe.x*ve+fe.y*pe)*Le,fe.v=12-(oe*X+fe.z*te)*Le}A.lineJoin=A.lineCap="round";let me=xe?e.length:H?k:M;xe&&A.beginPath();for(let fe=xe?k:0;fe<me;fe++){let oe=e[fe];if(oe.visible&&oe.visible*pe<.125||F<85&&(oe.detail||oe.width>0&&oe.width<1))continue;(!xe||fe>=N)&&A.beginPath();let Le=oe.path;A.moveTo(Le[0][0].u,Le[0][0].v);for(let z=1;z<Le.length;z++){let Ze=Le[z],Ue=Ze[0],ke=Ze[1],Se=Ze[2];Se?A.bezierCurveTo(Ue.u,Ue.v,ke.u,ke.v,Se.u,Se.v):ke?A.quadraticCurveTo(Ue.u,Ue.v,ke.u,ke.v):A.lineTo(Ue.u,Ue.v)}if(oe.width||A.closePath(),xe&&fe<N){fe===N-1&&(A.fillStyle="#56eaff",A.fill());continue}let Xe=oe.ink;if(Xe.a){let{a:z,b:Ze,ink:Ue}=Xe;if(Xe.frame!==O){Xe.frame=O;let ke=A.createLinearGradient(z.u,z.v,Ze.u,Ze.v);for(let Se=0;Se<Ue.length;Se++)ke.addColorStop(Se/(Ue.length-1),Ue[Se]);Xe.gradient=ke}Xe=Xe.gradient}oe.width?(A.strokeStyle=Xe,A.lineWidth=oe.width,A.stroke()):(A.fillStyle=Xe,A.fill())}if($&&!xe)for(let fe of E){let oe=Math.sin(ie*54+fe.x),Le=32+6*oe;A.save(),A.translate(fe.u,fe.v),A.rotate(B*1.25);let Xe=A.createLinearGradient(0,0,0,Le);Xe.addColorStop(0,"#eaffff"),Xe.addColorStop(.24,"#25eaff"),Xe.addColorStop(1,"#365aff00"),A.fillStyle=Xe,A.beginPath(),A.moveTo(-7,-2),A.lineTo(7,-2),A.lineTo(0,Le),A.fill(),A.fillStyle="#ffffff",A.beginPath(),A.moveTo(-4,-1),A.lineTo(4,-1),A.lineTo(0,13+3*oe),A.fill(),A.restore()}A.restore()}}var ka=`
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
`;function _m(i,e,t=!1){let n=t?Math.abs(i):Math.hypot(i,e),s=t?.135:.17;if(n<=s)return[0,0];let r=Math.min(1,(n-s)/(1-s))/n;return[i*r,t?0:e*r]}function Pa(i,{axis:e="xy",directions:t,label:n,enabled:s=()=>!0,onMove:r,secondary:a=[]}){let o=e==="x",c="M16 45 L11 50 L16 55 M84 45 L89 50 L84 55"+(o?"":" M45 84 L50 89 L55 84"+(t==="three"?"":" M45 16 L50 11 L55 16"));i.classList.add("jvp-stick"),i.setAttribute("role","group"),i.setAttribute("aria-label",n),i.innerHTML=`<svg class="jvp-ring" aria-hidden="true" viewBox="0 0 100 100"><path d="${c}"/></svg><span class="jvp-knob" aria-hidden="true"></span>`;let l=i.lastElementChild,h=new AbortController,u=(_,w,S)=>_.addEventListener(w,S,{signal:h.signal});for(let _ of a)u(_,"pointerdown",w=>{w.pointerType==="touch"&&!w.isPrimary&&s()&&(w.preventDefault(),_.click())});let d=null,f=0,m=0,x=1,g=0,p=0,b=0;function y(){if(d===null)return;let _=d;d=null,i.hasPointerCapture(_)&&i.releasePointerCapture(_),i.removeAttribute("data-active"),l.style.transform="",p=b=0,r(0,0)}function v(_){if(_.pointerId!==d)return;if(!s()){y();return}let[w,S]=_m((_.clientX-f)/x,(_.clientY-m)/x,o);w===p&&S===b||(p=w,b=S,l.style.transform=`translate3d(${w*g}px,${S*g}px,0)`,r(w,S))}u(i,"pointerdown",_=>{if(_.button!==0||d!==null||!s())return;let w=i.getBoundingClientRect(),S=Math.min(w.width,w.height);S&&(_.preventDefault(),i.setPointerCapture(_.pointerId),d=_.pointerId,f=w.left+w.width*.5,m=w.top+w.height*.5,x=S*.34,g=S*.26,i.setAttribute("data-active",""),v(_))}),u(i,"pointermove",v);for(let _ of["pointerup","pointercancel","lostpointercapture"])u(i,_,w=>{w.pointerId===d&&y()});u(i,"contextmenu",_=>_.preventDefault());for(let _ of["blur","pagehide","orientationchange","resize"])u(window,_,y);return u(document,"visibilitychange",y),u(document,"fullscreenchange",y),{reset:y,destroy(){h.abort(),y()}}}var{sin:$n,cos:ll,abs:Xi,min:Ai,max:ni,exp:wm,round:zi,floor:Ni,PI:Td}=Math,Ia=Td*2,Kt=1/120,Mm=12,Ed=6,Ad=3600,Ui=(i,e,t)=>Ai(t,ni(e,i)),Yn=(i,e,t)=>i+(e-i)*t;function _n(i,e,t){let n=[],s=[],r=[],a=[],o=0;for(let[c,l=0,h,u,d]of t){n.push([c,l]),d&&s.push(o);let f=o+zi(c*.44);u&&r.push([f,u]),h!=null&&a.push([u?f-44:o+zi(c*.55),h]),o+=c}return{name:i,medals:e,road:n,checks:s,jumps:r,pads:a}}var wn=[{name:["Aube alpine","Alpine dawn"],medals:[22,27,37],road:[[122],[123,68],[226],[135,-72],[128,-58],[198],[121,54],[167]],checks:[242,714,1044],jumps:[[356,32],[822,36]],pads:[[62,0],[298,4],[508,-5],[768,-4],[985,4],[1110,-4]]},{name:["Ligne de crête","Ridgeline"],medals:[29,34,47],road:[[92],[108,-68],[104,60],[191],[132,85],[117,-88],[208],[135,-87],[103,66],[210],[110,56],[88]],checks:[307,742,1190],jumps:[[405,39],[858,41],[1298,43]],pads:[[52,-5],[250,4],[365,-5],[557,5],[818,4],[993,-6],[1140,5],[1253,-5],[1462,6]]},{name:["Zénith","Zenith"],medals:[37,44,56],road:[[106],[146,99],[117,-88],[209],[142,-105],[113,76],[203],[146,100],[147,-93],[185],[144,-98],[214],[119,84],[100]],checks:[373,834,1336,1663],jumps:[[480,46],[944,45],[1433,46],[1770,49]],pads:[[65,6],[181,4],[313,-5],[442,5],[657,-6],[783,6],[900,-6],[1119,5],[1260,-6],[1392,6],[1581,-6],[1726,6],[1961,-5]]},_n(["Mirage","Mirage"],[22,27,37],[[254,0,0,32],[130,-51,-4],[124,0,0],[174,94,4,0,!0],[206,0,2,38],[112,45],[116,-46,-4,0,!0],[112,0,0]]),_n(["Les Méandres","River bends"],[30,36,47],[[116,0,4],[150,92,5],[120,-64],[123,72,5],[213,0,-4,41,!0],[173,-107,-5],[115,62,4],[106,-51],[224,0,3,44,!0],[138,89,6],[132,-66,-5],[154,0,-3,0,!0]]),_n(["Mesa rouge","Red Mesa"],[37,44,55],[[128,0,-5],[207,-138,-6],[110,56,4],[222,0,6,46,!0],[134,85],[130,-84,-6],[181,125,6],[230,0,-5,50,!0],[168,-111,-6],[126,-75],[200,0,5,45,!0],[116,71,5],[158,0,-6]]),_n(["Baie électrique","Electric bay"],[25,30,39],[[130,0,-2],[172,-75,-4],[135,-55],[272,0,0,35,!0],[100,39,4],[135,56],[131,58,4,0,!0],[112,-44,-4],[202,0,-2,36]]),_n(["Orbital","Orbital"],[33,39,50],[[110,0,0],[182,110,5],[116,53],[228,0,5,42,!0],[141,82,6],[135,80],[233,0,-5,39,!0],[184,-116,-6],[112,56,4],[218,0,2,45,!0],[142,-68,-6],[106,0,0]]),_n(["Minuit zéro","Midnight zero"],[38,45,57],[[110,0,5],[105,60,5],[117,-74,-5],[112,65],[196,0,-6,48,!0],[110,-72,-6],[122,83,5],[119,-75,-5],[229,0,5,47,!0],[165,108,5],[116,-78,-6],[101,56],[214,0,6,50,!0],[116,69,6],[109,-64,-5],[142,0,0]]),_n(["Caldeira","Caldera"],[26,31,42],[[110,0,2],[156,64,4],[142,63],[222,0,3,36,!0],[164,75,4],[140,59],[202,0,-3,38,!0],[118,-47,-4],[210,0,0,34]]),_n(["Pluie de cendres","Ashfall"],[31,38,49],[[114,0,-3],[139,-80,-4],[118,71,5],[202,0,5,42,!0],[198,0,0,45],[165,-101,-5],[115,64],[122,-69,-6],[210,0,-4,40,!0],[201,0,4,46],[153,97,5,0,!0],[110,0,-3]]),_n(["Éruption","Eruption"],[44,52,68],[[220,0,4,39],[143,94,6],[112,-66,-5],[214,0,-6,49,!0],[170,-120,-5],[123,83,6],[195,0,5,45,!0],[206,0,-3,50],[144,97,5],[118,-79,-6],[117,74],[208,0,6,47,!0],[178,-125,-6],[124,77,5],[119,-75,-6],[232,0,0,51,!0]])];function hl(i,e=1){let t=i%3,n=Ni(i/3),s=wn[i],r=s.road.reduce((p,b)=>p+b[0],0),a=[],o=r+221,c=new Float64Array(o),l=new Float64Array(o),h=new Float64Array(o),u=new Float64Array(o),d=new Float64Array(o),f=0;for(let[p,b=0]of s.road){let v=b*e*Td/180/(p-25);b&&a.push({s:f,end:f+p,sign:Math.sign(v),tight:Xi(v)>.013});for(let _=0;_<p;_++)c[f++]=v*Ai(1,_/25,(p-_)/25)}for(let p=1;p<o;p++){l[p]=l[p-1]+.5*(c[p-1]+c[p]);let b=.5*(l[p-1]+l[p]);h[p]=h[p-1]+$n(b),u[p]=u[p-1]+ll(b),d[p]=3.4*$n(p*.019)+1.55*$n(p*.038)}let m=s.pads.map(([p,b])=>({pos:p,x:b*e})),x=s.jumps.map(([p,b])=>({pos:p,end:p+b})),g=[0,...s.checks,r];return{index:i,spec:s,total:r,curve:c,wx:h,wz:u,heading:l,elevation:d,bends:a,checks:g,jumps:x,pads:m,level:t,world:n}}function vi(i,e){let t=Ni(e);return t<0?i[0]:Yn(i[t],i[t+1],e-t)}function dl(i){return{track:i,s:0,x:0,v:0,dx:0,turn:0,air:0,vy:0,boost:0,clock:0,ticks:0,done:!1,missed:0,falls:0,respawn:0,check:0,times:[0],pads:0,path:[],recordable:!0,score:0,medal:-1,prevS:0,prevX:0,prevAir:0}}function wd(i){if(i.recordable){if(i.path.length>=Ad*3){i.recordable=!1,i.path.length=0;return}i.path.push(zi(i.s*100),zi(i.x*100),zi(i.air*100))}}function fl(i){i.done||(i.s=i.prevS=i.track.checks[i.check],i.v=i.check?24:0,i.braking=!1,i.x=i.prevX=i.turn=i.air=i.prevAir=i.vy=i.dx=i.boost=i.respawn=0)}function Md(i,e,t){i.respawn=.95,i.falls++,i.boost=0,e(t)}function Rd(i,e){return Ui(zi(8e5+i.level*3e4+(i.spec.medals[0]-e)*12e3),1,999999)}function Nr(i,e){return i.spec.medals.findIndex(t=>e<=t)}var Sm=()=>{};function Cd(i,e,t=Sm){if(i.done)return;if(i.ticks%Ed===0&&wd(i),i.clock=++i.ticks*Kt,i.prevS=i.s,i.prevX=i.x,i.prevAir=i.air,i.respawn>0){i.respawn=ni(0,i.respawn-Kt),i.respawn||fl(i);return}let n=i.track,s=Ui((e.steer||0)+ +!!e.right-+!!e.left,-1,1);i.turn=Yn(i.turn,s,1-wm(-Kt*16)),i.boost=ni(0,i.boost-Kt);let r=i.braking=e.brake&&!i.air,a=r?21:i.boost?74:54,o=r?43:i.air?1.5:i.boost?31:i.v>a?12:19;i.v+=Ui(a-i.v,-o*Kt,o*Kt);let c=vi(n.curve,i.s);if(i.air)i.dx+=(i.turn*9-.57*i.dx)*Kt,i.vy-=24*Kt,i.air=ni(0,i.air+i.vy*Kt);else{let u=i.turn*(r?37:30)*Ai(1,i.v/20)-c*i.v*i.v*(.41+n.level*.064);i.dx+=(u-i.dx*(r?2.54:1.88))*Kt}i.x+=i.dx*Kt;let l=i.s;if(i.s+=i.v*Kt*(1-34e-5*i.dx*i.dx)/(1-i.x*c),Xi(i.x)>Mm+.65&&!i.air){Md(i,t,"edge");return}for(let u of n.jumps)if(l<u.pos&&i.s>=u.pos&&(i.air=3.2,i.vy=9+.042*i.v,t("jump")),!i.air&&i.s>=u.pos&&i.s<u.end){Md(i,t,"gap");return}!i.air&&i.prevAir&&t("land");for(let u of n.pads)l<u.pos&&i.s>=u.pos&&Xi(u.x-i.x)<3.65&&!i.air&&(i.boost=1.38,i.pads++,t("boost"));let h=n.checks[i.check+1];if(i.s>=h){let u=i.clock-Kt*(i.s-h)/(i.s-l);i.times.push(u),i.check++,i.s>=n.total?(i.clock=u,i.done=!0,i.s=n.total,i.score=Rd(n,u),i.medal=Nr(n,u),wd(i),t("finish")):t("check")}}function pl(i,e,t){if(!i?.path?.length||e*Kt>i.best)return!1;let n=e/Ed,s=Ni(n)*3,r=Ai(s+3,i.path.length-3);return s>r?!1:(t.s=Yn(i.path[s],i.path[r],n%1)*.01,t.x=Yn(i.path[s+1],i.path[r+1],n%1)*.01,t.air=Yn(i.path[s+2],i.path[r+2],n%1)*.01,!0)}function kd(i,e){return i&&Number.isFinite(i.best)&&i.best>0&&Array.isArray(i.times)&&i.times.length===e.checks.length&&i.times.every(Number.isFinite)&&Array.isArray(i.path)&&i.path.length<=Ad*3&&i.path.length%3===0&&i.path.every((t,n)=>Number.isInteger(t)&&(n%3===0?t>=0&&t<=e.total*100:Xi(t)<=4800))}var S2={route:hl,launch:dl,step:Cd,back:fl,score:Rd,medal:Nr,replay:pl,valid:kd,count:wn.length};function ml(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Je(i,e,...t){i.beginPath(),i.moveTo(t[0],t[1]);for(let n=2;n<t.length;n+=2)i.lineTo(t[n],t[n+1]);i.closePath(),i.fillStyle=e,i.fill()}function Bt(i,e,t,n,s,r){i.fillStyle=r,i.beginPath(),i.ellipse(e,t,n,s,0,0,Ia),i.fill()}function bi(i,e,t,n,s,...r){let a=i.createLinearGradient(e,t,n,s);return r.forEach((o,c)=>a.addColorStop(c/(r.length-1),o)),a}var Da=[{name:["Alpes","Alps"],glow:"#8fffee",curb:"#ff4126",edge:"#fffefa",asphalt:["#7d92ac","#536178","#364153","#242d3e"],light:["#8797ad","#59667c","#3d495b","#2d3546"]},{name:["Canyon","Canyon"],glow:"#ffd287",curb:"#ba3531",edge:"#ffcd72",asphalt:["#c79377","#806060","#61474c","#402c38"],light:["#cd9d88","#896665","#694f54","#4a3440"]},{name:["Néon","Neon"],glow:"#77fafa",curb:"#fc36b2",edge:"#45ecf8",asphalt:["#9254ad","#38316a","#211d49","#10122b"],light:["#9c62ba","#423e79","#262453","#191936"]},{name:["Volcan","Volcano"],glow:"#ffac88",curb:"#241e31",edge:"#ff5633",asphalt:["#765672","#493e57","#333046","#201f30"],light:["#886682","#504860","#3b394f","#29283d"]}];function ul(i,e,t,n,s){let r=i.createRadialGradient(e,t,0,e,t,n);r.addColorStop(0,s),r.addColorStop(1,s.slice(0,7)+"00"),i.fillStyle=r,i.fillRect(e-n,t-n,n*2,n*2)}function Tm(i,e){for(let t=0;t<3;t++){let n=385+t*115,s=["#be7276","#914e60","#723748"][t],r=["#f9b979","#f18c4f","#dd633e"][t];i.fillStyle=bi(i,0,n-35,0,n+112,r,"#ffb16e"),i.fillRect(0,n-35,2880,900-n+35);for(let a=-175;a<3e3;){let o=55+e()*138,c=n-76-e()*(t?251:158),l=a+o*.75;Je(i,s,a-90,n,a-12,c+62,a,c,a+o,c,a+o+12,n-112,a+o+113,n),Je(i,r,l,n,l-14,c+33,l,c,a+o,c,a+o+12,n-112,a+o+113,n),Je(i,"#ffe2a68a",a,c,a+o+3,c,a+o+4,c+12,a+16,c+7,a,c+21);for(let h=0;h<7;h++){let u=c+e()*(n-c);Je(i,h&1?"#6024434a":"#ffa26350",a,u,a+o,u-3,a+o+1,u+4,a-2,u+9)}Je(i,"#50234357",a-80,n,a+17,c+44,a+o*.29,n-87,a+o*.62,n),a+=o+55+e()*208}i.fillStyle=bi(i,0,n-112,0,n+14,"#ffc07500","#ffca84ba"),i.fillRect(0,n-112,2880,126)}Je(i,"#57b7bf",460,900,1443,740,1060,629,1128,629,1700,740,1250,900),Je(i,"#ffe9a8",460,900,1443,740,1060,629,1088,629,1484,740,608,900)}function Em(i,e,t){let n=["#ffe9ad","#74fff5","#ff8bef"][t];for(let s=0;s<3;s++){let r=["#78519a","#382c73","#11183d"][s],a=["#d0a6de",n,"#6cf8ff"];for(let o=-25;o<2880;){let c=30+zi(e()*68),l=122+s*94+e()*212;i.fillStyle=r,i.fillRect(o,l,c,493-l),i.fillStyle="#06133172",i.fillRect(o,l,c*.32,493-l),i.fillStyle=a[s],i.fillRect(o+c-4,l,3,493-l),e()>.57&&(i.fillStyle=r,i.fillRect(o+c*.43,l-49,4,50),i.fillRect(o+c*.22,l-13,c*.48,14),Bt(i,o+c*.43,l-50,3,3,"#ff5788"));for(let h=l+8;h<494;h+=11)e()>.57||(i.fillStyle=e()>.57?"#fb75eb80":"#90edffb0",i.fillRect(o+c*.4,h,c*.45,3));o+=c+e()*42}}i.fillStyle=bi(i,0,492,0,900,"#4e3b87","#242855","#0a1533"),i.fillRect(0,492,2880,408);for(let s=0;s<145;s++){let r=e()*2880,a=54+e()*330,o=[n,"#735cff","#11eaff","#fc36a5"][s%4];for(let c=0;c<a;c+=6)i.fillStyle=o+(c<35?"db":c<120?"73":"2c"),i.fillRect(r+e()*c*.08,495+c,e()*42,3)}for(let s of[840,1820]){i.save(),i.translate(s,361),i.strokeStyle=n;for(let r=0;r<24;r++)i.rotate(Ia/24),i.fillStyle="#200e45",i.fillRect(0,-109,6,109),i.fillStyle=n,i.fillRect(0,-109,1.4,109),Bt(i,0,-109,6,6,r%2?n:"#ff55c7");i.lineWidth=4,i.beginPath(),i.arc(0,0,108,0,Ia),i.stroke(),Je(i,"#11183d",-44,132,-7,-4,7,-4,44,132,27,132,0,36,-27,132),Bt(i,0,0,11,11,n),i.restore()}}function Am(i,e){for(let t=0;t<3;t++){let n=[540,1700,2590][t],s=[214,160,197][t],r=585;ul(i,n,s,217,"#ff5b27ee");for(let a=0;a<48;a++){let o=e()*s;Bt(i,n+(e()-.6)*o,s-o,o*.5,o*.22,"#441d4240")}Je(i,"#351f3c",n-740,r,n-232,s+177,n-91,s,n+94,s,n+275,s+231,n+730,r),Je(i,"#7c3344",n-740,r,n-232,s+177,n-91,s,n-17,s,n-67,s+156,n-230,r);for(let a=0;a<19;a++){let o=n+e()*154-77,c=a%4===0,l=c?"#ff8b38":a%2?"#160f2f77":"#d748355c";for(let h=s;h<r;h+=42){let u=o+(o-n)*.15+(e()-.5)*36;Je(i,l,o,h,o+(c?7:29),h,u+(c?7:39),h+42,u,h+42),o=u,c&&ul(i,o,h,38,"#ff3409bb")}}Bt(i,n,s,92,8,"#ffb632"),Bt(i,n,s-1,74,5,"#fff5b7");for(let a=0;a<69;a++)Bt(i,n+e()*191-95,s-e()*108,1.4,2.4,"#ffbe40")}i.fillStyle=bi(i,0,496,0,900,"#fe6a2b00","#fb3f16","#ff9e26","#92273d"),i.fillRect(0,496,2880,404);for(let t=0;t<185;t++){let n=e()*2880,s=520+e()*392,r=12+e()*131;Je(i,"#221831",n-r,s,n-10,s-r*.28,n+r,s,n-r*.47,s+12),Je(i,"#832538",n-r,s,n-10,s-r*.28,n+r*.44,s-3,n+10,s-4)}}function Rm(i,e){let t=Ni(i/3),n=i%3,s=ml(2240,700),r=s.getContext("2d");r.scale(s.width/2880,s.height/900);let a=[["#1687bb","#ffdd8f","#ff9465"],["#374da2","#ffb981","#f86d3e"],["#4a1f68","#f86c60","#ffb159"],["#273385","#ff8cbe","#f5bd81"],["#0b194b","#1752b7","#6bfaf8"],["#080a2b","#6827a2","#ff36b7"],["#37305d","#f67257","#ffb576"],["#191e41","#784061","#ff4732"],["#170f30","#9f2343","#ff572c"]][i-3];if(r.fillStyle=bi(r,0,0,0,450,...a),r.fillRect(0,0,2880,900),t>1)for(let c=0;c<420;c++)Bt(r,e()*2880,e()*270,1.3,1.3,"#ffffffaa");let o=t===3?1260:1640;if(ul(r,o,146,238,t===2?"#ff9cfbba":"#ffce57d9"),Bt(r,o,146,73,73,t===2?"#fff5ff":"#fff5bc"),t===2){for(let c=0;c<6;c++)Je(r,a[1],o-74,142+c*12,o+74,142+c*12,o+74,143+c*13,o-74,143+c*13);Em(r,e,n)}else{for(let c=0;c<52;c++)Bt(r,e()*2880,e()*260,e()*215,e()*6,"#ffeac535");t===1?Tm(r,e):Am(r,e)}return s}function Cm(i){let e=2980+i*159,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;if(i>=3)return Rm(i,t);let n=ml(2880,900),s=n.getContext("2d"),r=[["#1465bb","#85cdf5","#ffeabb","#789ebb"],["#103274","#87bfd5","#dcf9ed","#5e91b2"],["#24265f","#e37882","#ffe49d","#394270"]][i];s.fillStyle=bi(s,0,0,0,900,...r),s.fillRect(0,0,2880,900);let a=s.createRadialGradient(1760,99,28,1760,99,246);a.addColorStop(0,"#fffbc8"),a.addColorStop(.28,"#fffeb962"),a.addColorStop(1,"#ffed9200"),s.fillStyle=a,s.fillRect(1500,0,510,370);for(let c=0;c<45;c++){let l=t()*2880,h=t()*190;for(let u=0;u<7;u++)Bt(s,l+t()*120,h+t()*18,90*t(),3+t()*7,"#ffffff3c")}for(let c=0;c<5;c++){let l=285+c*124,h=["#c9e5f4","#a6c2dd","#769bbc","#628caa","#456986"][c],u=["#7698bf","#4c70a1","#254f7d","#183b64","#0e354e"][c],d=[],f=0;for(let x=-15;x<2920;x+=5){f=.81*f+t()*19-9.5;let g=c*591+x,p=l+f+Math.sin(g*.009)*74+Math.cos(g*.023)*21+Math.cos(g*.041)*9;d.push(p)}s.save(),s.beginPath(),s.moveTo(-20,900);for(let x=0;x<d.length;x++)s.lineTo(x*5-15,d[x]);s.lineTo(2910,900),s.closePath(),s.fillStyle=bi(s,0,l-90,0,l+150,u,h,u),s.fill(),s.clip();for(let x=0;x<d.length-1;x+=3){let g=x*5-15,p=d[x],b=d[Ai(x+3,d.length-1)],y=b-p,v=72+t()*138,_=v*(.73+t()*.45),w=y>0;if(Je(s,w?"#ffe9c57a":"#122a5745",g-7,p-12,g+16,b-10,g-v*.28,p+_*.46,g-v,p+_,g-v*.38,p+_*.39),c<3){let C=ni(3,(l+45-p)*.57+t()*14);Je(s,w?"#fff5e3":"#b8d7f0",g-11,p-20,g+19,b-14,g+11-C*.36,b+C*.44,g-1-C*.94,p+C,g-C*.53,p+C*.41,g-C*.8,p+C*.43)}}if(s.restore(),c>2)for(let x=0;x<d.length;x++){let g=x*5-15,p=d[x],b=4+t()*20;Je(s,u,g-5,p+7,g,p-b,g+5,p+7)}let m=bi(s,0,l-54,0,l+179,"#def6ff00","#bddffb38","#dfedf89c");s.fillStyle=m,s.fillRect(0,l-54,2880,900-l+54);for(let x=0;x<78;x++){let g=t()*3e3,p=l+50+t()*117;for(let b=0;b<7;b++)Bt(s,g+t()*220-120,p+t()*32,50+t()*90,5+t()*18,"#f0fcff36")}}let o=s.createRadialGradient(1760,99,19,1760,99,500);return o.addColorStop(0,"#fffadaec"),o.addColorStop(.21,"#ffe09161"),o.addColorStop(1,"#ffb87700"),s.fillStyle=o,s.fillRect(1230,0,1060,620),i===2&&(s.fillStyle=bi(s,0,0,0,900,"#66206500","#ff894a44","#0b1c54a0"),s.fillRect(0,0,2880,900)),n}function km(i,e){let t=i.getContext("2d",{alpha:!1}),n=_d(),s=ml(40,512),r=s.getContext("2d");Je(r,bi(r,0,0,0,512,"#426285","#426285","#42628500"),0,512,13,0,26,0,39,512),Je(r,bi(r,0,0,0,512,"#e5f6ff","#d7e8f2","#d7e8f200"),15,512,18,0,26,0,39,512);let a=matchMedia("(prefers-reduced-motion: reduce)"),o,c,l,h=-10,u=0,d=Array.from({length:228},()=>({})),f={},m={},x,g=-1,p=0,b=0,y=1;function v(){let D=Da[Ni(ni(0,g)/3)];o=bi(t,0,b*.22,0,b,...D.asphalt),c=bi(t,0,b*.2,0,b,...D.light)}let _=()=>Ai(window.devicePixelRatio||1,1.55,Math.sqrt(135e4/ni(1,p*b)));function w(){let D=i.getBoundingClientRect();p===D.width&&b===D.height&&y===_()||(p=ni(1,D.width),b=ni(1,D.height),y=_(),i.width=zi(p*y),i.height=zi(b*y),t.setTransform(y,0,0,y,0,0),v(),l=bi(t,0,0,p,0,"#02183638","#051b3200","#051b3200","#071a351f"))}function S(D,O,L,A,B,P=0){t.beginPath(),t.moveTo(D.x+L*D.sx,D.y+L*D.sy+P*D.k+.52),t.lineTo(D.x+A*D.sx,D.y+A*D.sy+P*D.k+.52),t.lineTo(O.x+A*O.sx,O.y+A*O.sy+P*O.k-.44),t.lineTo(O.x+L*O.sx,O.y+L*O.sy+P*O.k-.44),t.fillStyle=B,t.fill()}function C(D,O,L,A){if(!(D+12*L<0||D-12*L>p)){t.save(),t.translate(D,O),t.scale(L,L),t.drawImage(s,-1.2,0,2.4,48),t.rotate(A);for(let B=0;B<3;B++)Je(t,"#60809c",-.16,0,-.8,-3,.18,-11,.38,-3,.1,0),Je(t,"#fff9ec",-.16,0,-.62,-3,.18,-11,.38,-3,.1,0),Je(t,"#ec673e",-.12,-8,.14,-10,.21,-9.6,.27,-8),t.rotate(Ia/3);Bt(t,0,0,.79,.79,"#406185"),Bt(t,.13,-.1,.59,.59,"#eff7ff"),t.restore()}}function E(D,O,L,A,B){if(!D){C(O,L,A,B);return}if(!(O+12*A<0||O-12*A>p)){if(t.save(),t.translate(O,L),t.scale(A,A),D===1)t.translate(0,-4+$n(B)*2),Je(t,"#80402a",-1.6,2,1.6,2,1,7,-1,7),t.fillStyle="#522337",t.fillRect(-1.3,6,2.6,2),Je(t,"#da352b",-5.8,-5,5.8,-5,1.6,4,-1.6,4),Bt(t,0,-6,5.9,5.8,"#da352b"),Bt(t,0,-6,3.8,5.8,"#ffecaf"),Bt(t,0,-6,1.7,5.8,"#f27425"),Je(t,"#ffecaf",-3.8,-5,3.8,-5,1,4,-1,4),Je(t,"#f27425",-1.7,-5,1.7,-5,.43,4,-.43,4);else if(D===2){t.drawImage(s,-1.2,0,2.4,48);for(let P=0;P<3;P++){let F=P*5-5;Je(t,"#201739",-4,F,-4,F-4,0,F-6,4,F-4,4,F,0,F-2),Je(t,P&1?"#52fff7":"#ff4cbd",-4,F-1,-4,F-3,0,F-5,4,F-3,4,F-1,0,F-3)}}else{for(let P of[-1,1])t.fillStyle="#792636",t.fillRect(P*6-1,-5,2,47),t.fillStyle="#ff6938",t.fillRect(P*6,-5,.5,39);t.fillStyle="#d5452b",t.fillRect(-9,0,18,1.4),t.fillRect(-1,-6,2,7),Je(t,"#ff5e29",-11,-9,0,-7,11,-9,10,-5,0,-4,-10,-5),Je(t,"#1b142c",-12,-11,0,-9,12,-11,11,-8,0,-6,-11,-8)}t.restore()}}function M(D,O,L){let A=D.k,B=D.x+D.sx*O,P=D.y+D.sy*O;t.fillStyle="#132237",t.fillRect(B-.17*A,P-5.3*A,.34*A,5.3*A),t.fillStyle="#ffce20",t.fillRect(B-2.6*A,P-7*A,5.2*A,4.2*A);let F=A*L;for(let H of[-1,1]){let $=B+H*F;Je(t,"#14223d",$-F,P-6.7*A,$,P-6.7*A,$+1.23*F,P-4.9*A,$,P-3.1*A,$-F,P-3.1*A,$+.23*F,P-4.9*A)}}function k(D,O,L){let A=D.k,B=D.sx*13,P=D.sy*13,F=O?"#ff561c":"#08d1c5";for(let $=-1;$<2;$+=2){let ie=D.x+$*B,xe=D.y+$*P;t.fillStyle="#14223c",t.fillRect(ie-.87*A,xe-10*A,1.74*A,10.5*A),t.fillStyle=F,t.fillRect(ie-.57*A,xe-8*A,1.14*A,7.6*A),t.fillStyle="#fff",t.fillRect(ie-.57*A,xe-6*A,1.14*A,1.12*A)}t.save(),t.translate(D.x,D.y-A*10),t.rotate(Math.atan2(P,B));let H=Math.hypot(B,P);t.fillStyle="#172542",t.fillRect(-H-.85*A,-1.7*A,2*H+1.7*A,3.8*A),t.fillStyle=F,t.fillRect(-H-.85*A,1.1*A,2*H+1.7*A,A),t.fillStyle="white";for(let $ of[-1,1])for(let ie=0;ie<6;ie++)t.fillRect($*(H+(.25-ie*.83)*A)-.39*A,(ie%2-1.08)*A,.79*A,.79*A);A>2.7&&(t.font="italic 900 "+zi(A*2.35)+"px system-ui",t.textAlign="center",t.textBaseline="middle",t.fillText(O?e:"CP 0"+L,0,-.17*A)),t.restore()}function N(D,O,L,A){p||w();let B=D.track,P=Da[B.world];g!==B.index&&(g=B.index,x=Cm(g),v());let F=Yn(D.prevS,D.s,O),H=Yn(D.prevX,D.x,O),$=Yn(D.prevAir,D.air,O),ie=vi(B.wx,F),xe=vi(B.wz,F),ve=vi(B.elevation,F)+$*.19,pe=vi(B.heading,F+16),X=ll(pe),te=$n(pe),me=$n(pe*.65)*.37,fe=ni(3.2*b,p*1.38);$===0&&u>0&&!D.respawn&&(h=D.clock),(A||D.clock<h)&&(h=-10),u=$;let oe=a.matches?0:Ui((D.v-30)/44,0,1),Le=a.matches?0:Ui(1-(D.clock-h)*3.2,0,1),Xe=(A?1.13:1)*(1-oe*.09),z=Ai(.92*b,1.19*p)*Xe,Ze=A&&(p>=745||p>b*1.52),Ue=p*(Ze?.725:.5),ke=b*((A?Ze?.717:.775:.779)-oe*.02+Le*.014),Se=H*.69+(a.matches?0:D.turn*.35);t.drawImage(x,(p-fe)*(.5+me),0,fe,b);function ot(T,I,G){let K=ni(0,I),Y=vi(B.wx,K)-ie,ye=vi(B.wz,K)-xe+Ai(0,I),ee=40+.74*(ye*X+Y*te),ae=z/ee,be=vi(B.heading,K)-pe,ne=Y*X-ye*te-Se,le=vi(B.elevation,K)+G-ve,Te=(ye*X+Y*te)*b*.436;return T.d=I,T.k=ae,T.x=Ue+ne*ae,T.y=ke-Te/ee-le*ae*.7,T.sx=(ll(be)+ne*.74*$n(be)/ee)*ae,T.sy=$n(be)*(b*.436*40-le*z*.52)/(ee*ee),T}function Ce(T,I,G){let K=T.k,Y=T.x+T.sx*I.x,ye=T.y+T.sy*I.x,ee=!G&&D.respawn>0,ae=Ui(K*(A?11.2:8.2),20,Ai(b*.276,p*.29)),be=A?-.36:Ui(T.sy/K*.45+(G?0:D.turn*.22+D.dx*.007),-.42,.42),ne=I.air*K*.9;if(t.save(),t.translate(Y,ye),!ee&&!B.jumps.some(Te=>T.d>Te.pos&&T.d<Te.end)){let Te=ae*Ui(1-I.air*.08,.38,1);if(t.save(),t.rotate(be),Bt(t,-ae*.052+ne*.31,ae*.068,Te*.61,Te*.4,"#06112358"),Bt(t,0,ae*.074,Te*.47,Te*.31,"#0309168c"),!G&&!I.air&&(D.braking||Xi(D.dx)>6))for(let Ie of[-1,1]){let ge=ae*.37*Ie;Je(t,"#07111d66",ge-ae*.084,ae*.28,ge+ae*.084,ae*.28,ge+ae*.12-D.dx*2,ae*1.35,ge-ae*.13-D.dx*2,ae*1.35)}t.restore()}ee&&(t.globalAlpha=D.respawn),G&&(t.globalAlpha=.38),t.translate(0,-ne+(ee?(1-D.respawn)**2*b*.84:0)),ee&&t.rotate((1-D.respawn)*3),!G&&!a.matches&&t.rotate(D.turn*.024);let le=A?.45:.49+(I.air&&!G?Ui(D.vy*.012,-.12,.15):0);if(n(t,be,le,ae,!G&&D.braking,!G&&!ee&&D.boost>0,D.clock,G),!G&&Le>0)for(let Te=0;Te<26;Te++){let Ie=Te%2?1:-1,ge=Ie*ae*(.35+(1-Le)*(.1+Te*.018)),He=ae*(.28+(1-Le)*(Te*7%13)*.053);Je(t,Te%3?"#ffce4d":"#fffca4",ge,He,ge+2,He,ge+Ie*7*Le,He+14*Le)}t.restore()}let qe=Ni(F)-18,wt=0;for(let T=0;T<213;T++){let I=qe+T;if(I>B.total+60)break;let G=null,K=!1,Y=0;for(let ee of B.jumps)I>=ee.pos-20&&I<=ee.pos?(G=ee,Y=(I-ee.pos+20)*.16):I>ee.pos&&I<ee.end&&(K=!0);if(I%2&&!G&&!K&&!B.checks.includes(I)&&!B.jumps.some(ee=>ee.end===I))continue;let ye=ot(d[wt++],I,Y);ye.gap=K,ye.ramp=G}for(let T=wt-2;T>=0;T--){let I=d[T],G=I.d%144===0?1:-1;I.d%72===0&&I.d>=0&&I.d<F+168&&(t.globalAlpha=Ui((F+168-I.d)/36,0,.94),E(B.world,I.x+G*35*I.sx,I.y+I.sy*35*G-7*I.k,I.k*.89,I.d*.811+(a.matches?0:D.clock*.63)))}t.globalAlpha=1;let vt=pl(L,D.ticks,f)&&f.s>=F-10&&f.s<F+172&&Xi(f.s-F)+Xi(f.x-H)>.92;for(let T=wt-2;T>=0;T--){let I=d[T],G=d[T+1],K=I.d;if(I.gap||G.gap||I.y>b+110||I.x+16*I.k<0||I.x-16*I.k>p)continue;t.globalAlpha=Ui((F+191-K)/50,0,1);let Y=Ni(K*.25)&1;if(K%72===0){let ee=I.k;t.fillStyle="#4b7295",t.fillRect(I.x-ee*3,I.y,ee*6,b),t.fillStyle="#9fbac6",t.fillRect(I.x-ee*3,I.y,ee*2,b)}S(I,G,-12.65,12.65,"#192a44",1.72),S(I,G,-12.65,12.65,Y?"#527091":"#8198aa",.77),S(I,G,-12.65,12.65,Y?P.edge:P.curb),S(I,G,-11.2,11.2,I.ramp?"#125678":Ni(K/12)&1?o:c),S(I,G,-11.25,-10.97,B.world?P.glow:"#ffffe8"),S(I,G,10.97,11.25,B.world?P.glow:"#ffffe8"),K<F+86&&(S(I,G,-10.93,-10.06,"#03193250"),S(I,G,10.06,10.94,"#03193250"),K%12===0&&(S(I,G,-10.88,-10.25,"#bdeeff"),S(I,G,10.25,10.88,"#bdeeff")));let ye=B.checks.indexOf(K);if(ye===B.checks.length-1||K===0)for(let ee=-10;ee<10;ee++)S(I,G,ee*1.1,(ee+1)*1.1,ee&1?"#fff":"#102035");else if(I.ramp){if((I.ramp.pos-K)%5<2){let ee=G.y-1.33*G.k;Je(t,"#57f2f1",I.x-8*I.sx,I.y-8*I.sy,I.x,I.y-1.33*I.k,I.x+8*I.sx,I.y+8*I.sy,G.x+8*G.sx,G.y+8*G.sy,G.x,ee,G.x-8*G.sx,G.y-8*G.sy)}}else if(K<F+123&&((Ni(K/7)&1)===1&&(S(I,G,-4.18,-4.04,"#c7d6de99"),S(I,G,4.04,4.18,"#c7d6de99")),Xi(vi(B.curve,K))>.005)){let ee=vi(B.curve,K)*350;S(I,G,ee-1.62,ee-1.19,"#101d3829"),S(I,G,ee+1.19,ee+1.62,"#101d3829")}for(let ee of B.pads){if(K<ee.pos-10||K>=ee.pos)continue;let ae=ee.x;if(S(I,G,ae-4.1,ae+4.1,"#ffb01a5c"),S(I,G,ae-3.7,ae+3.7,"#ff620f"),S(I,G,ae-3.28,ae+3.28,"#ffbf2f"),(ee.pos-K)%4<2)continue;let be=I.x+ae*I.sx,ne=G.x+ae*G.sx,le=I.y+ae*I.sy,Te=G.y+ae*G.sy;Je(t,"#fff",be-2.85*I.sx,le-2.85*I.sy,be,le-1.42*I.k,be+2.85*I.sx,le+2.85*I.sy,ne+2.85*G.sx,Te+2.85*G.sy,ne,Te-1.42*G.k,ne-2.85*G.sx,Te-2.85*G.sy)}if(ye>0&&K>F-3&&k(I,ye===B.checks.length-1,ye),K%24===0){let ee=vi(B.curve,ni(0,K+15));if(Xi(ee)>.006)M(I,ee>0?-13.7:13.7,ee>0?1:-1);else for(let ae of[-1,1]){let be=I.x+ae*12.3*I.sx,ne=I.y+ae*12.3*I.sy;t.fillStyle="#24354c",t.fillRect(be-.14*I.k,ne-I.k*4.8,I.k*.28,I.k*4.8);let le=ae*I.k;Je(t,"#122c47",be,ne-le*ae*4.8,be+le*1.13,ne-I.k*4.5,be+le*1.13,ne-I.k*.78,be,ne-I.k*.25),Je(t,P.glow,be,ne-I.k*4.8,be+le*1.13,ne-I.k*4.5,be+le*1.13,ne-I.k*3.35,be,ne-I.k*2.9),Je(t,"#fff9e6",be,ne-I.k*2.53,be+le*1.13,ne-I.k*2.98,be+le*1.13,ne-I.k*2.6,be,ne-I.k*2.16)}}vt&&f.s>=K&&f.s<G.d&&Ce(ot(m,f.s,0),f,!0)}if(t.globalAlpha=1,t.fillStyle=l,t.fillRect(0,0,p,b),!a.matches&&(D.boost>0||oe>.4)&&!A&&!D.respawn){let T=D.boost>0?Ai(1,D.boost*6,(1.38-D.boost)*7):oe*.25;t.globalAlpha=T*.42,t.strokeStyle="#c2fbff",t.lineWidth=1.6,t.beginPath();for(let I=0;I<20;I++){let G=I%2?1:-1,K=(I*.616+F*.045)%1,Y=I*.472%1,ye=p*(.5+G*(.21+K*.32)),ee=b*(.18+Y*.7+K*.175);t.moveTo(ye,ee),t.lineTo(ye+p*G*.042,ee+.061*b)}t.stroke(),t.globalAlpha=1}let U=0;for(let T of B.jumps)F>=T.pos-20&&F<T.pos&&(U=(F-T.pos+20)*.16);Ce(ot(m,F,U),{x:H,air:$},!1)}return{resize:w,race:N}}var Pm=`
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
`;function Sd(i){return'<i class="cr-medal m'+i+'"></i>'}var Im=['<path fill="#7491d2" d="M0 29 21 9 29 14 42 2 72 28 81 15 100 29Z"/><path fill="#dff8ff" d="M11 19 21 9 28 13 22 12 20 17 18 15ZM26 17 42 2 64 21 47 12 45 16 42 11 33 19 35 13Z"/>','<circle cx="64" cy="12" r="10" fill="#ffe59e"/><path fill="#d66b41" d="M0 30 18 18 24 6H39L42 15 52 24 68 19 71 13H80L83 23 100 30Z"/><path fill="#ffb05a" d="M24 6H39L45 20 35 15 33 9H23ZM71 13H80L83 22 76 18 72 18Z"/>','<circle cx="42" cy="13" r="11" fill="#ff5dac"/><path fill="#37286b" d="M0 30V22H20V10H30V24H39V16H48V21H56V4H67V19H72V12H81V22H100V30Z"/><path stroke="#52f9fe" stroke-width="2" d="M20 24V10H29M39 22V16H47M56 23V4H65M72 22V12H80"/>','<path fill="#6a3147" d="M0 30 28 15 38 6H55L70 20 100 30Z"/><path fill="#ff5b26" d="M20 22 38 6H55L72 22 56 15 51 9 53 24 45 10 40 14 37 11Z"/><path stroke="#ffde7f" stroke-width="3" d="M38 6H55"/>'];function Gs(i){let e=Ni(i*1e3);return String(Ni(e/6e4)).padStart(2,"0")+":"+String(Ni(e/1e3)%60).padStart(2,"0")+"."+String(e%1e3).padStart(3,"0")}function Dm(i){let e=0,t=0,n=0,s=0;for(let l=0;l<i.total;l+=8)e=Ai(e,i.wx[l]),n=ni(n,i.wx[l]),t=Ai(t,i.wz[l]),s=ni(s,i.wz[l]);let r=Ai(120/ni(n-e,1),108/ni(s-t,1)),a=l=>[70+(vi(i.wx,l)-(e+n)/2)*r,64-(vi(i.wz,l)-(t+s)/2)*r],o="";for(let l=0;l<i.total;l+=15)o+=(l?"L":"M")+a(l).map(h=>h.toFixed(1)).join(" ");let c='<path d="'+o+'" stroke="#8ee5f8" stroke-width="4" fill="none" stroke-linecap="round"/>';for(let l of i.checks){let[h,u]=a(l);c+='<circle cx="'+h+'" cy="'+u+'" r="4" fill="white"/>'}return{point:a,svg:'<svg viewBox="0 0 140 128">'+c+'<circle class="cr-rival" visibility="hidden" r="5" stroke="#fff" stroke-width="2" fill="#9468ff"/><circle class="cr-dot" r="6" stroke="#fff" stroke-width="2" fill="#ff6108"/></svg>'}}function Pd(i,e){let t=e.lang==="en",n=(we,Fe)=>t?Fe:we,s=e.seed>>>0,r=!s,a=e.load?.(),o=a?.v===1?a:null,c=wn.map((we,Fe)=>{let tt=r&&o?.records?.[Fe];return tt&&kd(tt,hl(Fe))?tt:null}),l=s?s%3:Number.isInteger(o?.current)&&wn[o.current]?o.current:0,h=r&&o?.ghost!==!1,u=!1,d,f,m,x="menu",g=0,p=!1,b=!0,y=0,v=0,_="",w="",S=0,C=n("Pause","Pause"),E=n("Recommencer","Restart"),M=n("Dernière porte","Last gate"),k=n("Frein","Brake"),N=n("Départ","Start"),D=n("Parcours","Tracks"),O=[n("Or","Gold"),n("Argent","Silver"),n("Bronze","Bronze")],L=[n("Découverte","Easy"),n("Sport","Sport"),n("Expert","Expert")],A={left:!1,right:!1,brake:!1,steer:0},B=new Set,P=new Set,F=we=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${we==="reset"?"M3 4v6h6M3 10a9 9 0 1 1 2 8":we==="check"?"M5 21V4h14l-3 5 3 5H5":"M5 12h14M13 6l6 6-6 6"}"/></svg>`;i.innerHTML=`<style>${ka}${Pm}</style>
 <section class="crush" aria-label="Chrono Rush">
   <div class="cr-scene">
    <canvas aria-label="${n("Course en altitude","Sky race")}"></canvas>
    <div class="cr-hud" hidden>
      <div class="cr-line"><i class="cr-fill"></i></div>
      <div class="cr-top">
        <div class="cr-stat cr-clock"><small class="cr-cp"></small><b class="cr-time"></b><span class="cr-pace"></span></div>
        <button data-act="pause" aria-label="${C}" title="${C}">Ⅱ</button>
      </div>
      <div class="cr-hint" role="status"></div>
      <div class="cr-base">
       <div class="cr-stat cr-speed"><b></b><small>km/h</small></div>
       <div class="cr-route"></div>
      </div>
    </div>
    <div class="cr-panel"></div>
   </div>
   <div class="cr-deck"><span><kbd>←</kbd><kbd>→</kbd> ${n("Diriger","Steer")}</span><span><kbd>↓</kbd> ${k}</span><span><kbd>C</kbd> ${M}</span><span><kbd>R</kbd> ${E}</span><span><kbd>P</kbd> ${C}</span></div>
   <div class="cr-touch" hidden>
     <div class="cr-stick"></div>
     <button data-act="check" title="${M}" aria-label="${M}">${F("check")}<span>${n("Porte","Gate")}</span></button>
     <button data-act="reset" title="${E}" aria-label="${E}">${F("reset")}<span>${n("Relancer","Restart")}</span></button>
     <button data-hold="brake">${k}</button>
   </div>
 </section>`;let H=we=>i.querySelector(we),$=H(".crush"),ie=H(".cr-panel"),xe=H(".cr-hud"),ve=H(".cr-touch"),pe=H("[data-hold=brake]"),X=Pa(H(".cr-stick"),{secondary:[H("[data-act=pause]"),H("[data-act=check]"),H("[data-act=reset]")],axis:"x",label:n("Joystick de direction","Steering joystick"),enabled:()=>x==="race",onMove:we=>{A.steer=we}}),te=H(".cr-time"),me=H(".cr-speed"),fe=me.querySelector("b"),oe=H(".cr-hint"),Le=H(".cr-cp"),Xe=H(".cr-pace"),z=H(".cr-fill"),Ze=km(H("canvas"),n("ARRIVÉE","FINISH")),Ue,ke,Se={},ot=(we,Fe)=>{we.textContent!==Fe&&(we.textContent=Fe)};function Ce(){if(r)try{e.save({v:1,current:l,records:c,ghost:h})}catch{u=!0}}function qe(we){l=we,d=hl(l,s&&s>>>10&1?-1:1),f=dl(d),m=Dm(d),H(".cr-route").innerHTML=m.svg,Ue=H(".cr-dot"),ke=H(".cr-rival"),$.style.setProperty("--light",Da[d.world].glow);let Fe=H(".cr-line");Fe.querySelectorAll("em").forEach(tt=>tt.remove());for(let tt of d.checks.slice(1,-1)){let gt=document.createElement("em");gt.style.left=tt/d.total*100+"%",Fe.append(gt)}b=!0}function wt(we,Fe,tt=""){return`<div class="cr-buttons"><button data-act="${we}" class="cr-primary">${Fe} ${F("go")}</button>${tt}</div>`}let vt=(we,Fe)=>`<button data-act="${we}">${Fe}</button>`,U=(we="")=>`<div class="cr-marks">${d.spec.medals.map((Fe,tt)=>`<span title="${O[tt]}"><span class="cr-medal m${tt}" aria-label="${O[tt]}"></span>${Fe.toLocaleString(t?"en":"fr")} s</span>`).join("")}${we}</div>`;function T(){let we=Da.map(({name:tt},gt)=>`<button data-act="world" data-world="${gt}" aria-pressed="${d.world===gt}">
     <svg viewBox="0 0 100 30" aria-hidden="true">${Im[gt]}</svg>${tt[+t]}</button>`),Fe=L.map((tt,gt)=>{let Yt=d.world*3+gt,ui=wn[Yt],ii=Nr({spec:ui},c[Yt]?.best);return`<button data-act="pick" data-level="${Yt}" title="${ui.name[+t]}" aria-pressed="${l===Yt}">${tt}${ii<0?"":Sd(ii)}</button>`});return`<div class="cr-worlds" role="group" aria-label="${n("Univers","Regions")}">${we.join("")}</div>
     <div class="cr-choices" role="group" aria-label="${D}">${Fe.join("")}</div>`}function I(){if(ie.hidden=x==="race",xe.hidden=ve.hidden=!ie.hidden,ie.classList.toggle("cr-center",x!=="menu"),ie.hidden){ie.innerHTML="",!i.classList.contains("is-full")&&ve.offsetHeight&&$.getBoundingClientRect().bottom>innerHeight&&$.scrollIntoView({block:"end",behavior:"instant"});return}let we=d.spec.name[+t],Fe=c[l],tt=Fe?.best,gt=Nr(d,tt),Yt=Fe?.path?.length?`<button data-act="ghost" aria-pressed="${h}">${n("Fantôme","Ghost")} ${h?"✓":"–"}</button>`:"",ui="",ii="",Xt="",Xn="";if(x==="menu"){let ji=String(l+1).padStart(2,"0");ui=`${s?n("Défi","Challenge")+" · "+L[d.level]:ji+"/"+wn.length} · ${d.total.toLocaleString(t?"en-US":"fr-FR")} m · ${d.bends.length} ${n("virages","turns")} · ${d.jumps.length} ${n("sauts","jumps")}`,ii=we,r&&(Xn=T());let Bs=c.reduce((rl,al,ol)=>rl+ +(Nr({spec:wn[ol]},al?.best)>=0),0),nl=r?`<span class="cr-details">${Bs}/${wn.length} ${n("médailles","medals")}</span>`:"",sl=tt?`<span class="cr-pb">${gt>=0?Sd(gt):""}${n("Record","Best")} ${Gs(tt)}</span>`:"";Xt=`<p><span class="cr-instruction">${n("Joystick à gauche, frein à droite. ","Steer on the left, brake on the right. ")}</span>${n("Vise les turbos orange et garde ta vitesse sur les rampes bleues.","Hit the orange boosts and keep your speed on blue ramps.")}</p>${U(sl)}${wt("reset",N,Yt+nl)}`}else if(x==="pause")ui=we,ii=C,Xt=`<p>${Gs(f.clock)} · ${f.check}/${d.checks.length-2} ${n("portes","gates")}</p>${wt("resume",n("Reprendre","Resume"),vt("reset",E)+Yt+(r?vt("menu",D):""))}`;else{ui=f.medal>=0?O[f.medal]+" · "+we:we,ii=Gs(f.clock);let ji=f.oldBest?f.clock-f.oldBest:0,Fr=r&&(!f.oldBest||ji<0)?n("Nouveau record","New record"):n("Arrivée","Finish"),Bs=ji?" · "+(ji<0?"−":"+")+Xi(ji).toFixed(3)+" s":"";Xt=`<span class="cr-details">${Fr}${Bs}</span><p><strong>${f.score.toLocaleString(t?"en-US":"fr-FR")} pts</strong> · ${f.pads} turbos · ${f.falls} ${n("chutes","falls")}</p>${U()}${u?`<p>${n("Sauvegarde locale indisponible.","Local storage unavailable.")}</p>`:""}${wt("reset",n("Rejouer","Retry"),r?vt("next",n("Suivant","Next"))+vt("menu",D):"")}`}ie.innerHTML=`<div class="cr-copy">${Xn}<span class="cr-overline">${ui}</span><h2>${ii}</h2>${Xt}</div>`}function G(){X.reset();for(let we of B)pe.hasPointerCapture(we)&&pe.releasePointerCapture(we);B.clear(),Y()}function K(){P.clear(),G()}function Y(){A.left=P.has("left"),A.right=P.has("right"),A.brake=P.has("brake")||B.size>0,pe.classList.toggle("cr-pressed",A.brake)}function ye(we,Fe="",tt=.83){_=we,w=Fe,S=f.clock+tt}function ee(we){switch(we){case"land":e.sound("tap");break;case"boost":ye("Turbo !","hot",.55),e.sound("turbo");break;case"gap":ye(n("Trop lent pour le saut","Too slow to jump"),"bad",.95),e.sound("hit");break;case"edge":ye(n("Sortie de piste","Off track"),"bad",.95),e.sound("hit");break;case"jump":ye(n("En vol !","Airborne!"),"hot",.56);break;case"check":{let Fe=f.times[f.check],tt=c[l]?.times[f.check],gt=tt?(Fe<tt?"−":"+")+Xi(Fe-tt).toFixed(3)+" s":Gs(Fe);ye("CP 0"+f.check+" · "+gt,"",.9),e.sound("good");break}case"finish":K(),f.oldBest=c[l]?.best,r&&(!f.oldBest||f.clock<f.oldBest)&&(c[l]={best:f.clock,path:f.path,times:f.times},Ce()),x="done",I(),e.sound("win"),e.score(f.score);break}}function ae(){ot(te,Gs(f.clock)),ot(fe,String(zi(f.v*3.6)));let we=String(f.boost>0);me.dataset.hot!==we&&(me.dataset.hot=we),ot(Le,`${n("Portes","Gates")} ${f.check}/${d.checks.length-2}`);let Fe=c[l];ot(Xe,Fe?n("Record","Best")+" "+Gs(Fe.best):n("Or","Gold")+" · "+d.spec.medals[0]+" s"),z.style.transform="scaleX("+f.s/d.total+")";let tt=m.point(f.s);if(Ue.setAttribute("cx",tt[0]),Ue.setAttribute("cy",tt[1]),h&&pl(Fe,f.ticks,Se)){let[ui,ii]=m.point(Se.s);ke.setAttribute("cx",ui),ke.setAttribute("cy",ii),ke.setAttribute("visibility","visible")}else ke.getAttribute("visibility")==="visible"&&ke.setAttribute("visibility","hidden");let gt="",Yt="";if(f.clock<S)gt=_,Yt=w;else{let ui=d.jumps.find(Xt=>Xt.pos>f.s&&Xt.pos<f.s+58),ii=d.bends.find(Xt=>Xt.s<f.s+40&&Xt.end>f.s+18);if(ui)Yt="hot",gt=n("Saut","Jump")+" · "+zi(ui.pos-f.s)+" m";else if(ii){let Xt=ii.sign>0?n("Droite  ››","Right  ››"):n("‹‹  Gauche","‹‹  Left"),Xn=ii.tight&&f.v>49;Yt=Xn?"hot":"",gt=Xn?n("Freine","Brake")+" · "+Xt:Xt}else d.total-f.s<85&&(gt=n("Arrivée","Finish")+" · "+Math.ceil(d.total-f.s)+" m")}ot(oe,gt),oe.dataset.kind!==Yt&&(oe.dataset.kind=Yt)}function be(){K(),f=dl(d),x="race",v=0,y=performance.now(),ye(n("Partez !","Go!"),"hot",.56),I(),ae(),e.sound("tap")}function ne(){x==="race"&&(K(),x="pause",I())}function le(){x==="pause"&&(x="race",y=performance.now(),I())}function Te(){x!=="race"||f.respawn||(fl(f),ye(n("Reprise","Recovered")),e.sound("tap"))}function Ie(we){let Fe=we.target.closest("button[data-act]");if(Fe)switch(Fe.dataset.act){case"next":case"world":case"pick":{if(s)break;let tt=Fe.dataset.act==="next",gt=tt?(l+1)%wn.length:Fe.dataset.act==="world"?3*Number(Fe.dataset.world)+d.level:Number(Fe.dataset.level);x="menu",qe(gt),Ce(),I(),e.sound("tap"),we.detail||ie.querySelector(tt?".cr-primary":`[data-act="${Fe.dataset.act}"][aria-pressed=true]`).focus({preventScroll:!0});break}case"menu":x="menu",qe(l),I();break;case"reset":be();break;case"check":Te();break;case"pause":ne();break;case"resume":le();break;case"ghost":h=!h,Ce(),I(),e.sound("tap");break}}let ge={ArrowLeft:"left",KeyQ:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowDown:"brake",KeyS:"brake",Space:"brake"};function He(we){if(we.defaultPrevented||we.code==="Escape"&&i.classList.contains("is-full")||document.querySelector("dialog[open]")||we.ctrlKey||we.altKey||we.metaKey||/INPUT|SELECT|TEXTAREA/.test(we.target.tagName))return;let Fe=we.code;if(ge[Fe]&&x==="race"){we.preventDefault(),P.add(ge[Fe]),Y();return}we.repeat||(Fe==="KeyP"||Fe==="Escape"?x==="race"?ne():le():Fe==="KeyC"?Te():(Fe==="KeyR"||(Fe==="Enter"||Fe==="Space")&&x!=="race"&&we.target.tagName!=="BUTTON")&&(we.preventDefault(),x==="pause"&&Fe!=="KeyR"?le():be()))}function V(we){ge[we.code]&&(P.delete(ge[we.code]),Y())}function he(we){x!=="race"||we.button!==0||(we.preventDefault(),B.add(we.pointerId),pe.setPointerCapture(we.pointerId),Y())}function _e(we){B.delete(we.pointerId)&&Y()}let Re=!0;function ce(we){if(!p){if(Re&&(Ze.resize(),Re=!1),x==="race"&&document.querySelector("dialog[open]")&&ne(),x==="race"){for(v+=Ui((we-y)/1e3,0,.2);v>=Kt&&!f.done;)Cd(f,A,ee),v-=Kt;f.done||ae(),b=!0}b&&(Ze.race(f,x==="race"?v/Kt:1,h&&x==="race"?c[l]:null,x==="menu"),b=!1),y=we,g=requestAnimationFrame(ce)}}let se=new AbortController,Ae={signal:se.signal},je=matchMedia("(any-pointer:coarse),(max-width:760px)"),mt=()=>$.classList.toggle("cr-hands",je.matches||navigator.maxTouchPoints>0);je.addEventListener("change",mt,Ae),mt(),$.addEventListener("click",Ie,Ae),pe.addEventListener("pointerdown",he,Ae);for(let we of["pointerup","pointercancel","lostpointercapture"])pe.addEventListener(we,_e,Ae);window.addEventListener("keydown",He,Ae),window.addEventListener("keyup",V,Ae),window.addEventListener("blur",ne,Ae),window.addEventListener("resize",G,Ae),document.addEventListener("fullscreenchange",G,Ae),document.addEventListener("visibilitychange",()=>{document.hidden&&ne()},Ae);let ct=new ResizeObserver(()=>{b=!0,Re=!0});return ct.observe(H("canvas")),qe(l),I(),ce(performance.now()),()=>{p=!0,cancelAnimationFrame(g),se.abort(),ct.disconnect(),K(),X.destroy()}}var{sin:gl,cos:Lm,abs:xs,min:Or,max:Hs,exp:Fm,round:Ws,floor:bl,PI:Dd}=Math,E2=Dd*2,_t=1/120,Um=12,Ld=6,Fd=3600,vl=(i,e,t)=>Or(t,Hs(e,i)),zr=(i,e,t)=>i+(e-i)*t;function Mn(i,e,t){let n=[],s=[],r=[],a=[],o=0;for(let[c,l=0,h,u,d]of t){n.push([c,l]),d&&s.push(o);let f=o+Ws(c*.44);u&&r.push([f,u]),h!=null&&a.push([u?f-44:o+Ws(c*.55),h]),o+=c}return{name:i,medals:e,road:n,checks:s,jumps:r,pads:a}}var Kn=[{name:["Aube alpine","Alpine dawn"],medals:[22,27,37],road:[[122],[123,68],[226],[135,-72],[128,-58],[198],[121,54],[167]],checks:[242,714,1044],jumps:[[356,32],[822,36]],pads:[[62,0],[298,4],[508,-5],[768,-4],[985,4],[1110,-4]]},{name:["Ligne de crête","Ridgeline"],medals:[29,34,47],road:[[92],[108,-68],[104,60],[191],[132,85],[117,-88],[208],[135,-87],[103,66],[210],[110,56],[88]],checks:[307,742,1190],jumps:[[405,39],[858,41],[1298,43]],pads:[[52,-5],[250,4],[365,-5],[557,5],[818,4],[993,-6],[1140,5],[1253,-5],[1462,6]]},{name:["Zénith","Zenith"],medals:[37,44,56],road:[[106],[146,99],[117,-88],[209],[142,-105],[113,76],[203],[146,100],[147,-93],[185],[144,-98],[214],[119,84],[100]],checks:[373,834,1336,1663],jumps:[[480,46],[944,45],[1433,46],[1770,49]],pads:[[65,6],[181,4],[313,-5],[442,5],[657,-6],[783,6],[900,-6],[1119,5],[1260,-6],[1392,6],[1581,-6],[1726,6],[1961,-5]]},Mn(["Mirage","Mirage"],[22,27,37],[[254,0,0,32],[130,-51,-4],[124,0,0],[174,94,4,0,!0],[206,0,2,38],[112,45],[116,-46,-4,0,!0],[112,0,0]]),Mn(["Les Méandres","River bends"],[30,36,47],[[116,0,4],[150,92,5],[120,-64],[123,72,5],[213,0,-4,41,!0],[173,-107,-5],[115,62,4],[106,-51],[224,0,3,44,!0],[138,89,6],[132,-66,-5],[154,0,-3,0,!0]]),Mn(["Mesa rouge","Red Mesa"],[37,44,55],[[128,0,-5],[207,-138,-6],[110,56,4],[222,0,6,46,!0],[134,85],[130,-84,-6],[181,125,6],[230,0,-5,50,!0],[168,-111,-6],[126,-75],[200,0,5,45,!0],[116,71,5],[158,0,-6]]),Mn(["Baie électrique","Electric bay"],[25,30,39],[[130,0,-2],[172,-75,-4],[135,-55],[272,0,0,35,!0],[100,39,4],[135,56],[131,58,4,0,!0],[112,-44,-4],[202,0,-2,36]]),Mn(["Orbital","Orbital"],[33,39,50],[[110,0,0],[182,110,5],[116,53],[228,0,5,42,!0],[141,82,6],[135,80],[233,0,-5,39,!0],[184,-116,-6],[112,56,4],[218,0,2,45,!0],[142,-68,-6],[106,0,0]]),Mn(["Minuit zéro","Midnight zero"],[38,45,57],[[110,0,5],[105,60,5],[117,-74,-5],[112,65],[196,0,-6,48,!0],[110,-72,-6],[122,83,5],[119,-75,-5],[229,0,5,47,!0],[165,108,5],[116,-78,-6],[101,56],[214,0,6,50,!0],[116,69,6],[109,-64,-5],[142,0,0]]),Mn(["Caldeira","Caldera"],[26,31,42],[[110,0,2],[156,64,4],[142,63],[222,0,3,36,!0],[164,75,4],[140,59],[202,0,-3,38,!0],[118,-47,-4],[210,0,0,34]]),Mn(["Pluie de cendres","Ashfall"],[31,38,49],[[114,0,-3],[139,-80,-4],[118,71,5],[202,0,5,42,!0],[198,0,0,45],[165,-101,-5],[115,64],[122,-69,-6],[210,0,-4,40,!0],[201,0,4,46],[153,97,5,0,!0],[110,0,-3]]),Mn(["Éruption","Eruption"],[44,52,68],[[220,0,4,39],[143,94,6],[112,-66,-5],[214,0,-6,49,!0],[170,-120,-5],[123,83,6],[195,0,5,45,!0],[206,0,-3,50],[144,97,5],[118,-79,-6],[117,74],[208,0,6,47,!0],[178,-125,-6],[124,77,5],[119,-75,-6],[232,0,0,51,!0]])];function vs(i,e=1){let t=i%3,n=bl(i/3),s=Kn[i],r=s.road.reduce((p,b)=>p+b[0],0),a=[],o=r+221,c=new Float64Array(o),l=new Float64Array(o),h=new Float64Array(o),u=new Float64Array(o),d=new Float64Array(o),f=0;for(let[p,b=0]of s.road){let v=b*e*Dd/180/(p-25);b&&a.push({s:f,end:f+p,sign:Math.sign(v),tight:xs(v)>.013});for(let _=0;_<p;_++)c[f++]=v*Or(1,_/25,(p-_)/25)}for(let p=1;p<o;p++){l[p]=l[p-1]+.5*(c[p-1]+c[p]);let b=.5*(l[p-1]+l[p]);h[p]=h[p-1]+gl(b),u[p]=u[p-1]+Lm(b),d[p]=3.4*gl(p*.019)+1.55*gl(p*.038)}let m=s.pads.map(([p,b])=>({pos:p,x:b*e})),x=s.jumps.map(([p,b])=>({pos:p,end:p+b})),g=[0,...s.checks,r];return{index:i,spec:s,total:r,curve:c,wx:h,wz:u,heading:l,elevation:d,bends:a,checks:g,jumps:x,pads:m,level:t,world:n}}function Oe(i,e){let t=bl(e);return t<0?i[0]:zr(i[t],i[t+1],e-t)}function yl(i){return{track:i,s:0,x:0,v:0,dx:0,turn:0,air:0,vy:0,boost:0,clock:0,ticks:0,done:!1,missed:0,falls:0,respawn:0,check:0,times:[0],pads:0,path:[],recordable:!0,score:0,medal:-1,prevS:0,prevX:0,prevAir:0}}function Id(i){if(i.recordable){if(i.path.length>=Fd*3){i.recordable=!1,i.path.length=0;return}i.path.push(Ws(i.s*100),Ws(i.x*100),Ws(i.air*100))}}function La(i){i.done||(i.s=i.prevS=i.track.checks[i.check],i.v=i.check?24:0,i.braking=!1,i.x=i.prevX=i.turn=i.air=i.prevAir=i.vy=i.dx=i.boost=i.respawn=0)}function xl(i,e,t){i.respawn=.95,i.missed=t,i.falls++,i.boost=0,e(t)}function Ud(i,e){return vl(Ws(8e5+i.level*3e4+(i.spec.medals[0]-e)*12e3),1,999999)}function Nd(i,e){return i.spec.medals.findIndex(t=>e<=t)}var Nm=()=>{};function _l(i,e,t=Nm){if(i.done)return;if(i.ticks%Ld===0&&Id(i),i.clock=++i.ticks*_t,i.prevS=i.s,i.prevX=i.x,i.prevAir=i.air,i.respawn>0){i.respawn=Hs(0,i.respawn-_t),i.respawn||La(i);return}let n=i.track,s=vl((e.steer||0)+ +!!e.right-+!!e.left,-1,1);i.turn=zr(i.turn,s,1-Fm(-_t*16)),i.boost=Hs(0,i.boost-_t);let r=i.braking=e.brake&&!i.air,a=i.race,o=a?r?0:Math.min(e.targetSpeed??99,(i.boost?a.nitro:a.top)+(i.tow||0)*4.7):r?21:i.boost?74:54,c=a?r?a.brake:i.air?1.5:e.coast?2.36+i.v*.052:i.v>o?13:i.boost?31:a.power:r?43:i.air?1.5:i.boost?31:i.v>o?12:19;i.v+=vl(o-i.v,-c*_t,c*_t),a&&!i.air&&(i.v=Hs(0,i.v-Math.max(0,Math.abs(i.dx)-4.5)*.49*_t));let l=Oe(n.curve,i.s);if(i.air)i.dx+=(i.turn*9-.57*i.dx)*_t,i.vy-=24*_t,i.air=Hs(0,i.air+i.vy*_t);else{let d=a?i.turn*a.grip*(r?1.2:1)*Or(1,i.v/20)-l*i.v*i.v*(.412+n.level*.042):i.turn*(r?37:30)*Or(1,i.v/20)-l*i.v*i.v*(.41+n.level*.064);i.dx+=(d-i.dx*(r?2.54:1.88))*_t}i.x+=i.dx*_t;let h=i.s;if(i.s+=i.v*_t*(1-34e-5*i.dx*i.dx)/(1-i.x*l),a&&xs(i.x)>10.94&&!i.air){let d=xs(i.dx);i.x=Math.sign(i.x)*10.92,i.dx=-Math.sign(i.x)*Hs(1.33,d*.34),i.v*=d>4?.66:.855,i.ticks>=(i.wallUntil||0)&&(i.hits++,t("contact"),i.wallUntil=i.ticks+42),i.boost=0}else if(xs(i.x)>Um+.65&&!i.air){xl(i,t,"edge");return}for(let d of n.jumps)if(h<d.pos&&i.s>=d.pos&&(i.air=3.2,i.vy=9+.042*i.v,t("jump")),!i.air&&i.s>=d.pos&&i.s<d.end){xl(i,t,"gap");return}if(!i.air&&i.prevAir){if(a&&xs(i.x)>11.6){xl(i,t,"edge");return}t("land")}for(let d of n.pads)h<d.pos&&i.s>=d.pos&&xs(d.x-i.x)<3.65&&!i.air&&(i.boost=1.38,i.pads++,t("boost"));let u=n.checks[i.check+1];if(i.s>=u){let d=i.clock-_t*(i.s-u)/(i.s-h);i.times.push(d),i.check++,i.s>=n.total?(i.clock=d,i.done=!0,i.s=n.total,i.score=Ud(n,d),i.medal=Nd(n,d),Id(i),t("finish")):t("check")}}function wl(i,e,t){if(!i?.path?.length||e*_t>i.best)return!1;let n=e/Ld,s=bl(n)*3,r=Or(s+3,i.path.length-3);return s>r?!1:(t.s=zr(i.path[s],i.path[r],n%1)*.01,t.x=zr(i.path[s+1],i.path[r+1],n%1)*.01,t.air=zr(i.path[s+2],i.path[r+2],n%1)*.01,!0)}function Ml(i,e){return i&&Number.isFinite(i.best)&&i.best>0&&Array.isArray(i.times)&&i.times.length===e.checks.length&&i.times.every(Number.isFinite)&&Array.isArray(i.path)&&i.path.length<=Fd*3&&i.path.length%3===0&&i.path.every((t,n)=>Number.isInteger(t)&&(n%3===0?t>=0&&t<=e.total*100:xs(t)<=4800))}var zm={route:vs,launch:yl,step:_l,back:La,score:Ud,medal:Nd,replay:wl,valid:Ml,count:Kn.length};var{abs:nt,max:Lt,min:Jt,exp:Om,floor:Bm,sqrt:zd}=Math,si=(i,e,t)=>Jt(t,Lt(e,i)),Sn=(i,e,t)=>i+(e-i)*t,Fa=[{top:57.6,nitro:76,power:19.2,grip:31.6,brake:43.2,mass:1.04},{top:55.6,nitro:75,power:20.3,grip:34.1,brake:45.1,mass:.94},{top:59.4,nitro:78,power:18.3,grip:30.3,brake:43.3,mass:1.07},{top:58.3,nitro:77,power:21.1,grip:29.2,brake:39.7,mass:1.13},{top:56.15,nitro:75.5,power:19.7,grip:32.8,brake:45.6,mass:1.01}],Jn=["","Mika","Sol","Naya","Jules","Rin"],Vm=[[1,.95,1,1],[.99,.74,-1,.91],[1,.93,1,.41],[.968,.59,-1,1.12],[1,.83,-1,.81],[.978,.64,1,.59]];function Bd(i,e,t=4837){let[n,s,r,a]=Vm[i],o=(t^(i+1)*7168641)>>>0,c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;return{difficulty:e,carry:e>0||s>.78,pace:n*[.925,.971,1][e],risk:s,side:r,line:a,rand:c,bias:c()*1.75-.875,get entropy(){return o},set entropy(l){o=l>>>0},next:0,target:0,cap:99,decision:"line",style:i,defendUntil:0,intent:0,until:0,cooldown:0,rival:-1,flank:0,lane:0,chosen:[],projections:[],skip:-1,maxBrake:0,turnError:0,think:[22,16,11][e],starts:[.094,.067,.042][e]*(.53+.67*c())}}function Gm(i,e,t){let n=Oe(i.curve,e),s=Oe(i.curve,e+38),r=Oe(i.curve,e+72);return si((n*390+s*119-r*215)*t.line+t.bias,-6.8,6.8)}var Sl=i=>i*i,Vd=[18,21,24],Oi=.094;function Od(i,e,t,n,s,r,a,o,c,l){let h=i.track,u=i.race,d=Vd[e.difficulty],f=i.x,m=f,x=i.s,g=i.v,p=i.dx,b=i.air,y=i.vy,v=i.boost,_=i.turn,w=0,S=0,C=0,E=0,M=0,k=s.length,N=.412+.042*h.level;for(let D=0;D<d;D++){let O=(D+1)*Oi,L=Oe(h.curve,x),A=Oe(h.curve,x+5)*g*g*N,B=Jt(n+(v>0?15+e.difficulty*2:0),v>0?u.nitro:u.top+2),P=n>u.top*e.pace-2.27&&e.carry,F=!b&&g>B+(P?32:5.5),H=F?u.brake:b?1.5:g>B?13:v>0?31:u.power;g+=si(B-g,-H*Oi,H*Oi),v-=Oi;let ie=r&&x>r.pos&&e.difficulty!==0?Sn(t,o,.76):t,xe=si((A+7.86*(ie-m)-3.36*p)/(u.grip*(F?1.2:1)),-1,1),ve=Sn(_,xe,.554);_=Sn(_,xe,.788),g=Lt(0,g-Lt(0,nt(p)-4.5)*.49*Oi),b>0?(p+=(ve*9-.57*p)*Oi,y-=Oi*24,b=Lt(0,b+y*Oi)):p+=(ve*u.grip*(F?1.2:1)*Jt(1,g/20)-L*g*g*N-p*(F?2.54:1.88))*Oi,m+=p*Oi;let pe=x;x+=g*Oi*(1-34e-5*p*p)/(1-m*L);let X=nt(m);if(X>8.34){let te=Lt(0,X-8.34);w+=te*te*(X>10.23?24:1.2)}if(S+=.006*p*p+.027*nt(ve),a&&pe<a.pos&&x>=a.pos){b=3.2,y=9+.042*g;let te=a.end-a.pos,me=te/1.125+2.6;g<me&&(w+=84+Sl(g-me)*3)}if(r&&pe<r.pos&&x>=r.pos){let te=nt(m-r.x);S+=Jt(te,14)*.92*l,!b&&te<3.42&&(v=1.38,S-=(e.difficulty===2?43:31)*l)}for(let te=0;te<k;te++){let me=s[te],fe=me.s[D]-x;if(nt(fe)>31)continue;let oe=nt(me.x[D]-m),Xe=2.28+(D*.023+.37*(1-e.risk));if(oe<Xe+1.4&&nt(fe)<6.65){let z=Lt(0,Xe-oe)*Lt(0,5.25-nt(fe));w+=z*15+(Xe+1.4-oe)*(6.65-nt(fe))*.89}fe>0&&fe<16&&oe<Xe&&(C+=.48*(16-fe)*(.92+e.risk)),fe>8&&fe<30&&oe<1.53&&(M+=.24),fe<0&&fe>-6&&me.ahead&&oe>Xe&&(E+=e.risk*.46)}if(w>360)break}return S+=w*(1.84-e.risk)+C-E-M,S+=(e.intent===1?.4:e.intent===2?.32:.15)*Sl(t-o)+.42*nt(t-f)+.41*nt(t-e.target),S+=.072*Sl(t-e.target)*(w<10?1:0),S+=Lt(0,c-n)*1.9,S-=(x-i.s)*.43,S}function Hm(i,e,t){let n=0;for(let s of t){if(s===i||s.done||s.respawn||s.rejoin>0||s.s<i.s-35||s.s>i.s+83)continue;let r=e.projections[n];r||(r=e.projections[n]={s:new Float32Array(24),x:new Float32Array(24)}),r.ahead=s.s>i.s;for(let a=0;a<Vd[e.difficulty];a++){let o=(a+1)*Oi,c=Jt(o,.57),l=s.braking?-s.race.brake:s.boost?31:s.race.power,h=s.braking?16:s.boost?s.race.nitro:s.race.top,u=si(h-s.v,-nt(l)*c,nt(l)*c),d=s.dx*(1-Om(-1.95*o))/1.95,f=si(s.x+d,-10.65,10.65),m=Oe(s.track.curve,s.s+s.v*o*.5);r.s[a]=s.s+(s.v*o+u*(o-c*.5))/(1-f*m),r.x[a]=f}n++}return e.projections.length=n,e.projections}function Wm(i,e,t,n,s,r){let a=i.ticks;if(!e.difficulty||a<300||i.v<25||i.air||i.respawn||i.rejoin||r&&r.pos-i.s<46)return e.intent=0,e.until=0,n;let o=t[e.rival];if(a<e.until&&o&&!o.respawn&&!o.rejoin&&!o.done){let f=o.s-i.s;if(e.intent===1&&f>-6.7&&f<24){let m=si(o.x+e.flank*3.48,e.lane-1.6,e.lane+1.6);return Sn(n,si(m,-8.25,8.25),.8)}if(e.intent===2&&f<-6.4&&f>-26)return Sn(n,e.lane,.75)}if(e.intent=0,e.until=0,s&&s.pos-i.s<36||a<e.cooldown)return n;let c,l,h=1.84,u=1.46,d=!1;for(let f of t){if(f===i||f.done||f.respawn||f.rejoin||f.air)continue;let m=f.s-i.s,x=i.v-f.v,g=nt(f.x-i.x);if(nt(m)<6.65&&g<4.2&&(d=!0),!(g>3.74)){if(m>5.2&&m<24&&x>1.3){let p=(m-4.8)/x;p<h&&(c=f,h=p)}if(m<-9.45&&m>-23&&x<-1.65){let p=(m+4.72)/x;p<u&&p>.64&&(l=f,u=p)}}}if(d)return n;if(c){let f=g=>{let p=c.x+g*3.44,b=nt(n-p)*.4+(g===e.side?0:.35);nt(p)>8.95&&(b+=100);let y=Jt(.78,h);for(let v of t){if(v===i||v===c||v.done||v.respawn||v.rejoin)continue;let _=nt(v.s-i.s+(v.v-i.v)*y),w=nt(p-v.x-v.dx*Jt(y,.32));b+=Lt(0,4.24-w)*Lt(0,10.45-_)}return b},m=f(-1),x=f(1);if(Jt(m,x)<8.7)return e.intent=1,e.rival=c.id,e.flank=m<x?-1:1,e.lane=si(c.x+e.flank*3.44,-8.45,8.45),e.until=a+137,e.cooldown=a+170,Sn(n,e.lane,.8)}else if(l&&!i.boost&&!r&&a>=e.defendUntil){let f=Oe(i.track.curve,i.s+56);if(nt(f)>.0038&&nt(Oe(i.track.curve,i.s+3))<.0034&&nt(i.x)<6.6){let m=Math.sign(f)*(3.48+e.risk);return e.lane=si(m,i.x-2.8,i.x+2.8),e.intent=2,e.rival=l.id,e.until=a+90,e.cooldown=a+117,e.defendUntil=a+475,Sn(n,e.lane,.75)}}return n}function qm(i,e,t){let n=i.track,s=i.s,r=e.difficulty,a=i.race,o=Gm(n,s+Jt(43,Lt(24,i.v*.61)),e),c=Lt(49,i.v*(1.45+r*.23)),l=n.pads.find(S=>S.pos>s&&S.pos-s<c),h=n.jumps.find(S=>S.pos>s&&S.pos-s<119);l&&e.lastPad!==l.pos&&(e.lastPad=l.pos,e.skip=e.rand()<[.47,.24,.012][r]?l.pos:-1);let u=l&&e.skip!==l.pos?1:0,d=Wm(i,e,t,o,u?l:null,h),f=Jt(a.top+3,a.top*e.pace+(i.tow||0)*4.7),m=f,x=0;for(let S=2;S<85;S+=8){let C=nt(Oe(n.curve,s+S));if(C>0){x=Lt(C,x);let E=zd((.78+.24*e.risk)*a.grip/(C*(.412+.042*n.level)));m=Jt(m,zd(E*E+Lt(S-16,0)*a.brake*1.35))}}h&&(m=Lt(m,(h.end-h.pos)*.91+3));let g=Hm(i,e,t),p=e.chosen;p.length=0;let b=S=>{S=si(S,-8.8,8.8);for(let C of p)if(nt(C-S)<.42)return;p.push(S)};b(d),b(e.target),b(i.x),b(0),l&&u&&(b(l.x),b(l.x+2.12),b(l.x-2.12));for(let S=1;S<=3;S++)b(S*2.83*e.side),b(-S*2.83*e.side);let y=[.92,.52,.16][r],v=1/0,_=d,w=m;for(let S=0;S<p.length;S++){let C=p[S],E=Od(i,e,C,m,g,l,h,d,m,u)+y*e.rand();E<v&&(v=E,_=C,w=m)}if((v>-12||x>.013||nt(i.x)>8)&&i.v>32&&!h&&!i.air){let S=Lt(29,Jt(m-6,i.v-6));for(let C=0;C<p.length;C+=2){let E=Od(i,e,p[C],S,g,l,h,d,m,u);E<v&&(v=E,_=p[C],w=S)}}if(i.id===2&&i.ticks<302){let S=t[0],C=i.s-S.s,E=t.some(N=>N!==i&&N.s>i.s&&N.s-i.s<16&&nt(N.x-i.x)<5.4),M=C>0&&C<12.5&&S.x<0&&S.x>-5.3&&(E||S.v>i.v-.75),k=si((i.ticks-(M?258:157))/44,0,1);_=Sn(Sn(-6.98,-6.18,si((i.ticks-150)/52,0,1)),_,k)}e.cap=w,e.target=_,e.traffic=g.length,e.turnError=y*(e.rand()-.5)*.24,e.decision=w<f-4?"brake":e.intent===2?"defend":e.intent===1||g.some(S=>S.ahead&&S.s[1]<i.s+22&&nt(S.x[3]-_)>2.35)?"pass":u&&nt(_-l.x)<3.65?"boost":i.tow>.3?"tow":"line",e.next=i.ticks+e.think+Bm(e.rand()*4)}function jm(i,e,t){let n=-9.44,s=9.44;for(let r of e){if(r===i||r.done||r.rejoin||r.respawn||nt(r.air-i.air)>1.65)continue;let a=r.s-i.s,o=r.v-i.v,c=i.ticks<295?6.75:5.62;if(nt(a)>c&&nt(a+o*.47)>c&&a*(a+o*.47)>0)continue;let l=r.x-i.x;if(nt(l)<1.02||nt(l)>9.7)continue;let h=si(-a/(o||.001),.19,.47),u=r.x+r.dx*Jt(.3,h)*.7,d=(i.ticks<295?2.78:2.33)+.069*Lt(0,(i.dx-r.dx)*Math.sign(l));l>0?s=Jt(s,u-d):n=Lt(n,u+d)}return n>s?si((n+s)*.5,-9.6,9.6):si(t,n,s)}function Gd(i,e,t={}){let n=i.brain;if(i.clock<n.starts&&i.s<=21)return t.steer=0,t.targetSpeed=0,t.brake=!1,t;i.ticks>=n.next&&qm(i,n,e);let s=i.track,r=i.race,a=.412+.042*s.level,c=Oe(s.curve,i.s+4.82)*i.v*i.v*a,l=jm(i,e,n.target)-i.x,h=n.cap;i.boost&&(h=Jt(r.nitro,n.cap+15+n.difficulty*2));let u=nt(i.x)>.84*10.94&&i.x*i.dx>0&&nt(i.dx)>3.5,d=s.jumps.find(p=>p.pos>=i.s&&p.pos<i.s+80);d&&(h=Lt(h,(d.end-d.pos)*.93+4)),u&&!d&&(h=Jt(h,Lt(31,i.v-8)));let f=!1;for(let p of e){if(p===i||p.done||p.respawn>0||p.rejoin>0)continue;let b=p.s-i.s;if(b<0||b>14||nt(p.x-i.x)>2.2)continue;let y=i.v-p.v;b<5.68+Lt(0,y)*.28&&p.v<i.v+1&&!d&&(f=!0,h=Jt(h,Lt(12,p.v-2)))}let m=n.carry&&n.cap>r.top*n.pace-2.27,x=!i.air&&(h<i.v-(f?1.4:m?32:5.5)||u&&!d),g=(c+l*7.86-i.dx*3.36)/(r.grip*(x?1.2:1));return t.steer=si(g+n.turnError,-1,1),t.targetSpeed=h,t.brake=x,t}var{cos:L2,sin:F2,abs:sn,max:$i,min:Br,exp:U2,round:N2,floor:z2,sign:Hd,sqrt:O2}=Math,Tn=(i,e,t)=>Br(t,$i(e,i)),Ua=(i,e,t)=>i+(e-i)*t,Tl=[15,11,8,6,4,2],Xm=[[-3.65,0],[3.65,0],[-3.65,10],[3.65,10],[-3.65,20],[3.65,20]],Na=(i,e)=>i.done&&e.done?i.clock-e.clock:i.done?-1:e.done?1:e.s-i.s||e.v-i.v||i.id-e.id,$m=[1,2,4,3,5,7,6,0];function Wd(i,{mode:e="race",driver:t=0,color:n=0,tier:s=0,seed:r=82,assist:a=1,ghost:o=null}={}){let c=e!=="time",l=[],h=$m.filter(d=>d!==n),u=[0,1,2,3,4].filter(d=>d!==t);u.push((t+1+i.index)%5);for(let d=0;d<(c?6:1);d++){let f=yl(i),m=d?u[d-1]:t;if(c){let[x,g]=Xm[d];f.x=f.prevX=x,f.s=f.prevS=g,f.race=Fa[m]}Object.assign(f,{id:d,color:d?h[d-1]:n,model:m,rejoin:0,spin:0,lean:0,dive:0,stroke:0,compress:0,hits:0,tow:0,shift:0,gear:1,rpm:1070,over:0,slowTime:0,decision:"",controller:{},recordable:!d,brain:d?Bd(d,s,r+i.index*389):null}),l.push(f)}return{track:i,mode:e,assist:a,seed:r,tier:s,player:l[0],list:l,order:l.slice().sort(Na),rank:c?5:1,race:c,seconds:0,clock:0,previousRank:5,ghost:!c&&o?{record:o,data:{s:0,x:0,air:0,dx:0,v:0,spin:0,lean:0}}:null}}function Ym(i,e){let t=0;if(!i.respawn&&!i.air&&i.v>21)for(let n of e){if(n===i||n.done||n.air||n.respawn)continue;let s=n.s-i.s;if(s<3||s>31)continue;let r=sn(n.x-i.x);t=$i(t,Br(1,(31-s)/13)*Tn(1.47-r*.56,0,1))}i.tow=Ua(i.tow,t,t>i.tow?.016:.024)}function Km(i,e,t){let n=Tn((e.steer||0)+ +!!e.right-+!!e.left,-1,1),s=i.controller;s.brake=!!e.brake,s.coast=!!e.coast,s.targetSpeed=e.coast?0:void 0;let r=i.race,a=n;if(t&&!i.air){let l=Oe(i.track.curve,i.s+3.9)*i.v*i.v*(.412+.042*i.track.level)/r.grip,h=Hd(i.x+i.dx*.41)*$i(0,sn(i.x+i.dx*.39)-8.28),u=t===2?.41:.014,d=l*(t===2?.85:.168)*(.99-.24*sn(n)),f=n===0?i.dx*(t===2?.091:.009):0;a=n+d-h*u-f,t===2&&n===0&&(a-=i.x*.073);let m=sn(i.x+i.dx*.55);!e.coast&&m>9.7&&i.v>30&&!e.throttle&&Math.sign(i.x)*n>=0&&(s.targetSpeed=28)}return s.steer=Tn(a,-1,1),s}function Jm(i,e,t){if(i.done||e.done||i.respawn||e.respawn||i.rejoin||e.rejoin||sn(i.air-e.air)>.78)return;let n=i.s-e.s;if(sn(n)>5.2)return;let s=i.x-e.x;if(sn(s)>2.38)return;let r=n>0?i:e,a=n>0?e:i,o=2.042-sn(s),c=4.57-sn(n);if(o<=0||c<=0)return;let l=0;if(c<o*1.35&&sn(n)>2.31){let h=$i(0,a.v-r.v),u=r.race.mass+a.race.mass,d=h*.86+.42;a.v=$i(0,a.v-d*r.race.mass/u),r.v=Br(r.race.nitro,r.v+d*a.race.mass/u),a.v>r.v-.25&&(a.v=$i(0,r.v-.25));let f=(a.x-r.x||i.id-e.id)>0?1:-1;c>.09&&(a.dx+=f*.41,r.dx-=f*.32),l=h}else{let h=Hd(s)||1,u=Br(.58,o*.54);i.x=Tn(i.x+u*h,-10.93,10.93),e.x=Tn(e.x-u*h,-10.93,10.93);let d=$i(0,(e.dx-i.dx)*h),f=(d*.58+1.23)*h;i.dx+=f/i.race.mass,e.dx-=f/e.race.mass;let m=Br(2.07,.05*d+o*.84);i.v=$i(0,i.v-m),e.v=$i(0,e.v-m),l=d}l>1.3&&i.ticks>=(i.collisionUntil||0)&&e.ticks>=(e.collisionUntil||0)&&(i.collisionUntil=e.collisionUntil=i.ticks+42,i.hits++,e.hits++,(i.id===0||e.id===0)&&t("bump",i.id?e:i,l))}function Zm(i,e){let t=(i.v-e)*120,n=Tn(t/33,-1,1)*.025,s=i.turn*.044;i.dive=Ua(i.dive,-n,.095),i.lean=Ua(i.lean,-s,.104),i.spin=(i.spin+i.v*_t/.345)%(Math.PI*2),i.compress+=(-215*i.stroke-17.8*i.compress)*_t,i.stroke=Tn(i.stroke+i.compress*_t,-.081,.048),i.shift=$i(0,i.shift-_t);let r=[682,295,205,158,130,109,91],a=(i.v+1.42)*r[i.gear-1];if(!i.shift){let o=i.gear;a>7380&&o<7?o++:a<3110&&o>1&&o--,o!==i.gear&&(i.gear=o,i.shift=.17)}i.rpm=Ua(i.rpm,Tn((i.v+1.4)*r[i.gear-1],945,8100),.128)}function qd(i){i.done||(La(i),i.rejoin=1.36,i.stroke=i.compress=i.tow=i.spin=0,i.brain&&(i.brain.next=0,i.brain.target=0))}var Qm=()=>{};function El(i,e={},t=Qm){let{player:n,list:s,order:r}=i;if(i.clock+=_t,n.done||(i.seconds+=_t),i.race)for(let a of s)a.done||Ym(a,s);for(let a of s){if(a.done){a.over+=_t;continue}a.rejoin=$i(0,a.rejoin-_t);let o=a.brain?Gd(a,s,a.controller):a.race?Km(a,e,i.assist):e,c=a.v,l=a.respawn;_l(a,o,h=>{h==="land"&&(a.compress=-1.98),h==="contact"&&(a.compress=-.36),a.id||t(h,a)}),l&&!a.respawn&&(a.rejoin=1.26),Zm(a,c)}if(i.race){for(let o=0;o<s.length;o++)for(let c=o+1;c<s.length;c++)Jm(s[o],s[c],t);r.sort(Na);let a=r.indexOf(n)+1;a!==i.rank&&(i.previousRank=i.rank),i.rank=a}else if(i.ghost){let{record:a,data:o}=i.ghost,c=o.s,l=o.x,h=o.air;if(i.ghost.active=wl(a,n.ticks,o),o.air){let u=i.track.jumps.find(d=>o.s>d.pos-5&&o.s<d.pos+5);u&&(o.s<u.pos?o.air=0:o.air<3.2&&(o.air=3.2))}o.v=(o.s-c)*120,o.dx=(o.x-l)*120,o.vy=h?Tn((o.air-h)*120,-28,15):o.air?11:0,o.spin=o.s/.345}}function jd(i){let{list:e,order:t}=i,n=10080;for(;!e.every(s=>s.done)&&n-- >0;)El(i);return t.map((s,r)=>({id:s.id,model:s.model,color:s.color,time:s.done?s.clock:null,score:s.score,pads:s.pads,falls:s.falls,hits:s.hits,pts:Tl[r]}))}var{abs:za,min:Oa,max:Vr,floor:Va,round:q2}=Math,yi=(i,e,t,n)=>Number.isInteger(i)&&i>=e&&i<=t?i:n,$d=i=>yi(i,1,6,0),an=(i,e,t)=>Number.isFinite(i)&&i>=e&&i<=t,Yd=["race","time","cup"],eg=[0,1,2,3,4,5],Kd=i=>an(i,.001,3600)?i:0;function Jd(i){let e=eg.map(t=>({id:t,pts:0,time:0,firsts:0}));for(let t of i.rounds)for(let[n,s]of t.entries()){let r=e[s.id];r.pts+=Tl[n],r.time+=s.time||178,n||r.firsts++}return e.sort((t,n)=>n.pts-t.pts||n.firsts-t.firsts||t.time-n.time||t.id-n.id)}function Al(i={}){return i=i||{},{driver:yi(i.driver,0,4,0),color:yi(i.color,0,7,0),stripe:yi(i.stripe,0,2,0),mode:Yd.includes(i.mode)?i.mode:"race",view:yi(i.view,0,3,0),quality:yi(i.quality,-1,3,-1),tier:yi(i.tier,0,2,0),assist:yi(i.assist,0,2,1),reduced:typeof i.reduced=="boolean"?i.reduced:!!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,labels:i.labels!==!1,guide:i.guide!==!1,auto:i.auto!==!1}}function tg(i){return i&&Array.isArray(i.rounds)&&i.rounds.length<=3&&i.rounds.every(e=>Array.isArray(e)&&e.length===6&&e.every(t=>yi(t?.id,0,5,-1)>=0&&(t.time===null||Kd(t.time)))&&new Set(e.map(t=>t.id)).size===6)}function ig(i){return Kn.map((e,t)=>Array.from({length:3},(n,s)=>{let r=i?.[t]?.[s];return{place:$d(r?.place),time:Kd(r?.time)}}))}function ng(i){let e=tg(i)?i.rounds.map(n=>n.map(s=>({id:s.id,time:s.time}))):[],t={best:$d(i?.best),rounds:e};return t.board=Jd(t),t}var Ga=class{constructor(e){this.api=e,this.duel=e.seed>>>0;let t;try{t=e.load?.()}catch{this.failed=!0}let n=t?.v===1&&!this.duel?t:{},s=n.tour||{};this.opts=Al(s.options),this.attempt=yi(s.attempt,0,4294967295,0),this.duel&&(this.opts.mode="time"),this.current=this.duel?this.duel%3:yi(n.current,0,Kn.length-1,0),this.ghost=!this.duel&&n.ghost!==!1,this.records=Kn.map((r,a)=>Ml(n.records?.[a],vs(a))?n.records[a]:null),this.ranks=ig(s.ranks),this.cups=Array.from({length:4},(r,a)=>Array.from({length:3},(o,c)=>ng(s.cups?.[a]?.[c]))),this.slots=(Array.isArray(s.slots)?s.slots:[s.pending]).slice(-48).filter(Xd).map(r=>({...r,options:Al(r.options)})),this.select(this.current)}get cup(){return this.cups[Va(this.current/3)][this.opts.tier]}get round(){return this.cup.rounds.length%3}slotAt(e,t=this.opts.mode,n=this.opts.tier){return this.slots.find(s=>s.index===e&&s.options.mode===t&&s.options.tier===n)}get checkpoint(){return this.slotAt(this.current)||null}set checkpoint(e){let t=this.checkpoint;this.slots=this.slots.filter(n=>n!==t),e&&this.slots.push(e)}get best(){return this.records[this.current]}get result(){return this.ranks[this.current][this.opts.tier]}get single(){return this.opts.mode==="time"}select(e){this.current=yi(e,0,11,0),this.opts.mode==="cup"&&(this.current=Va(e/3)*3+this.round);let t=this.duel&&this.duel>>>10&1?-1:1;this.t=vs(this.current,t)}setMode(e){this.duel||!Yd.includes(e)||(this.opts.mode=e,this.select(this.current))}write(){if(!this.duel)try{this.api.save({v:1,current:this.current,records:this.records,ghost:this.ghost,tour:{attempt:this.attempt,options:this.opts,ranks:this.ranks,cups:this.cups.map(e=>e.map(t=>({best:t.best,rounds:t.rounds}))),slots:this.slots,pending:null}}),this.failed=!!this.api.temporary}catch{this.failed=!0}}grid(e){if(this.single)return this.build();if(e!=null)return this.build(e);let t=31415+this.t.index*607+Math.imul(this.attempt,2654435769)>>>0;return this.attempt=this.attempt+1>>>0,this.build(t)}build(e){return Wd(this.t,{...this.opts,seed:e??31415+this.t.index*607,ghost:this.ghost?this.best:null})}store(e){!e||!e.race||e.player.done||e.player.clock<.3||this.duel||(this.checkpoint=sg(e,this.opts),this.write())}restore(){let e=this.checkpoint;if(!Xd(e))return null;let t=Al(e.options);for(let s of["driver","mode","tier","assist","color","stripe","auto"])this.opts[s]=t[s];if(this.select(e.index),this.current!==e.index)return null;let n=this.build(e.seed);for(let s=0;s<6;s++)rg(n.list[s],e.list[s]);return n.clock=n.seconds=n.player.clock,n.order.sort(Na),n.rank=n.order.indexOf(n.player)+1,n}finish(e,t){let n=e.player,s={old:0,best:!1,results:t,place:e.rank,won:e.rank===1};if(!e.race)s.old=this.best?.best||0,s.best=(!s.old||n.clock<s.old)&&!this.duel,s.best&&(this.records[this.current]={best:n.clock,times:n.times.slice(),path:n.path.slice()}),this.api.score?.(n.score);else{let r=this.result;if(s.old=r.time,s.best=!r.time||n.clock<r.time,(!r.place||r.place>e.rank)&&(r.place=e.rank),s.best&&(r.time=n.clock),e.mode==="cup"){let a=this.cup;a.rounds.length===3&&(a.rounds=[]),a.rounds.push(t.map(({id:o,time:c})=>({id:o,time:c}))),a.board=Jd(a),s.board=a.board,s.stage=a.rounds.length,s.over=s.stage===3,s.cupPlace=a.board.findIndex(o=>o.id===0)+1,s.over&&(!a.best||s.cupPlace<a.best)&&(a.best=s.cupPlace)}this.checkpoint=null}return this.write(),s}},Zd=["x","s","v","air","vy","dx","turn","boost","clock","ticks","respawn","check","pads","falls","hits","spin","dive","lean","stroke","compress","rejoin","tow","gear","shift","rpm","over","score","medal","wallUntil","collisionUntil"],Qd=["next","target","cap","turnError","entropy","skip","lastPad","intent","defendUntil","until","cooldown","rival","flank","lane"];function Ha(i,e){let t={};for(let n of e)Number.isFinite(i[n])&&(t[n]=i[n]);return t}function sg(i,e){return{index:i.track.index,options:{...e},seed:i.seed,list:i.list.map(t=>({...Ha(t,Zd),times:t.times.slice(),done:t.done,braking:!!t.braking,missed:t.missed==="gap"?"gap":"edge",mind:t.brain?Ha(t.brain,Qd):null}))}}function Xd(i){if(!i||yi(i.index,0,11,-1)<0||!["race","cup"].includes(i.options?.mode)||!Array.isArray(i.list)||i.list.length!==6||!Number.isInteger(i.seed))return!1;let e=vs(i.index);return i.list.every((t,n)=>!(!t||!an(t.s,0,e.total+.04)||!an(t.clock,0,86400)||!an(t.x,-40,40)||!an(t.v,0,101)||!an(t.vy,-100,100)||!an(t.dx,-53,53)||!an(t.air,0,19)||!an(t.respawn,0,1.1)||yi(t.check,0,e.checks.length-1,-1)<0||!Number.isInteger(t.ticks)||t.ticks<0||!an(t.gear,1,7)||!Array.isArray(t.times)||t.times.length!==t.check+1||!t.times.every(Number.isFinite)||t.done&&(!n||t.check!==e.checks.length-1)||!t.done&&(t.check===e.checks.length-1||t.s<e.checks[t.check]-.1)))}function rg(i,e){Object.assign(i,Ha(e,Zd)),i.times=e.times.slice(),i.braking=!!e.braking,i.done=!!e.done,i.missed=e.missed,i.prevX=i.x,i.prevS=i.s,i.prevAir=i.air,i.brain&&e.mind&&Object.assign(i.brain,Ha(e.mind,Qd))}var Ba=["s","x","v","dx","turn","air","vy","boost","lean","dive","stroke","respawn","gear","rpm","tow","over","braking","done"],bs=Ba.length,rn=4801;function ag(i){if(i.done)return 10;if(i.respawn||i.rejoin)return 9;if(i.air>0)return 5;let e=i.brain;return e&&e.intent&&e.until>i.ticks?e.intent===1?1:2:i.braking?4:i.boost>0?3:i.tow>.46?6:e?.decision==="boost"?7:e?.decision==="pass"?8:i.v<22?11:0}var Wa=class{constructor(e){this.track=e.track,this.n=e.list.length,this.frames=new Float32Array(this.n*rn*bs),this.count=0,this.intel=new Uint8Array(rn*this.n*3),this.poses=e.list.map(t=>({id:t.id,model:t.model,color:t.color})),this.record(e)}get duration(){return(Oa(rn,this.count)-1)/24}record(e,t=!1){if(!t&&e.player.ticks%5!==0)return;let n=this.count++%rn*this.n*bs,s=n/bs*3;for(let r of e.list){for(let a of Ba)this.frames[n++]=+r[a]||0;this.intel[s++]=e.order.indexOf(r)+1,this.intel[s++]=ag(r),this.intel[s++]=1+(r.brain?.rival??-1)}}offset(e){return Oa(this.duration,Vr(0,e))*24+Vr(0,this.count-rn)}trace(e,t,n){let s=this.offset(e),r=0,a=null;for(let o=Va(s);o<this.count&&r<=58;o++){let c=(o%rn*this.n+t)*bs,l=this.frames[c];if(this.frames[c+11]>0||a!=null&&za(a-l)>6||(n(r,l,this.frames[c+1],this.frames[c+5],this.frames[c+16],this.frames[c+7],o-s),this.frames[c+17]))break;a=l,r++}}moments(e){let t=Vr(0,this.count-rn),n=a=>(a%rn*this.n+e)*3,s=[];function r(a,o){let c=(a-t)/24,l=s.at(-1);if(l&&c-l.at<1.38){if(l.score>=o)return;s.pop()}s.push({at:c,score:o})}for(let a=t+20;a<this.count;a++){let o=n(a),c=this.intel[o+1],l=this.intel[n(a-1)+1],h=n(Oa(this.count-1,a+7));c===9||c===10||(this.intel[o]<this.intel[n(a-1)]&&this.intel[h]<=this.intel[o]&&r(a,4),l!==c&&((c===1||c===2)&&r(a,3),c===5&&r(a,2),c===3&&r(a,1)))}return s}nextClip(e,t){let n=this.moments(t);return n.length?(n.find(s=>s.at>e+.42)||n[0]).at:0}seek(e){let t=this.offset(e),n=Va(t),s=Oa(this.count-1,n+1);for(let r=0;r<this.n;r++){let a=(n%rn*this.n+r)*bs,o=(s%rn*this.n+r)*bs,c=this.poses[r],l=t-n,h=za(this.frames[a]-this.frames[o])>6;for(let d=0;d<Ba.length;d++){let f=this.frames[a+d],m=this.frames[o+d],x=h||d>=16||d===12||d===7&&za(f-m)>1||d===5&&za(f-m)>2?l<.5?0:1:l;c[Ba[d]]=f+(m-f)*x}if(!h&&this.frames[a+5]===0&&this.frames[o+5]>=3.19){let d=this.track.jumps.find(f=>f.pos>this.frames[a]&&f.pos<=this.frames[o]);if(d){let f=Vr(0,(c.s-d.pos)/Vr(1e-4,this.frames[o]-d.pos));c.air=c.s<d.pos?0:3.2+f*(this.frames[o+5]-3.2),c.vy=c.s<d.pos?0:this.frames[o+6]}}let u=(h&&l>=.5?o:a)/bs*3;c.rank=this.intel[u],c.tactic=this.intel[u+1],c.rival=this.intel[u+2]-1,c.spin=c.s/.345}return this.poses}};var Mu=0,rh=1,Su=2;var ah=1,Tu=2,hn=3,Gi=0,ei=1,Gt=2,Fn=0,Ts=1,us=2,oh=3,ch=4,Eu=5,rs=100,Au=101,Ru=102,Cu=103,ku=104,Pu=200,Iu=201,Du=202,Lu=203,go=204,xo=205,Fu=206,Uu=207,Nu=208,zu=209,Ou=210,Bu=211,Vu=212,Gu=213,Hu=214,Bo=0,Vo=1,Go=2,Es=3,Ho=4,Wo=5,qo=6,jo=7,lh=0,Wu=1,qu=2,Un=0,ju=1,Xu=2,$u=3,Yu=4,Ku=5,Ju=6,Zu=7;var hh=300,ks=301,Ps=302,Xo=303,$o=304,ha=306,rr=1e3,on=1001,vo=1002,Zt=1003,Qu=1004;var da=1005;var wi=1006,Yo=1007;var dn=1008;var oi=1009,dh=1010,uh=1011,gr=1012,Ko=1013,en=1014,un=1015,Hi=1016,Jo=1017,Zo=1018,xr=1020,fh=35902,ph=35899,mh=1021,gh=1022,Wi=1023,ar=1026,vr=1027,xh=1028,Qo=1029,vh=1030,ec=1031;var tc=1033,ua=33776,fa=33777,pa=33778,ma=33779,ic=35840,nc=35841,sc=35842,rc=35843,ac=36196,oc=37492,cc=37496,lc=37808,hc=37809,dc=37810,uc=37811,fc=37812,pc=37813,mc=37814,gc=37815,xc=37816,vc=37817,bc=37818,yc=37819,_c=37820,wc=37821,Mc=36492,Sc=36494,Tc=36495,Ec=36283,Ac=36284,Rc=36285,Cc=36286;var $r=2300,bo=2301,po=2302,Zl=2400,Ql=2401,eh=2402;var ef=3200,tf=3201;var nf=0,sf=1,Nn="",ki="srgb",As="srgb-linear",Yr="linear",xt="srgb";var Ss=7680;var th=519,rf=512,af=513,of=514,br=515,cf=516,lf=517,hf=518,df=519,ih=35044,yr=35048;var bh="300 es",Zi=2e3,Kr=2001;var In=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rl=Math.PI/180,yo=180/Math.PI;function ga(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]+"-"+ri[e&255]+ri[e>>8&255]+"-"+ri[e>>16&15|64]+ri[e>>24&255]+"-"+ri[t&63|128]+ri[t>>8&255]+"-"+ri[t>>16&255]+ri[t>>24&255]+ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function og(i,e){return(i%e+e)%e}function Cl(i,e,t){return(1-t)*i+t*e}function Gr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ht=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-o,p=c*d+l*f+h*m+u*x,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let _=Math.sqrt(y),w=Math.atan2(_,p*b);g=Math.sin(g*w)/_,o=Math.sin(o*w)/_}let v=o*b;if(c=c*g+d*v,l=l*g+f*v,h=h*g+m*v,u=u*g+x*v,g===1-o){let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new j,eu=new Qi,Ye=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],y=s[4],v=s[7],_=s[2],w=s[5],S=s[8];return r[0]=a*x+o*b+c*_,r[3]=a*g+o*y+c*w,r[6]=a*p+o*v+c*S,r[1]=l*x+h*b+u*_,r[4]=l*g+h*y+u*w,r[7]=l*p+h*v+u*S,r[2]=d*x+f*b+m*_,r[5]=d*g+f*y+m*w,r[8]=d*p+f*v+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new Ye;function yh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uf(){let i=or("canvas");return i.style.display="block",i}var tu={};function cr(i){i in tu||(tu[i]=!0,console.warn(i))}function ff(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var iu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cg(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:Yr,toXYZ:iu,fromXYZ:nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ki},outputColorSpaceConfig:{drawingBufferColorSpace:ki}},[ki]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:iu,fromXYZ:nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ki}}}),i}var lt=cg();function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,_o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qs===void 0&&(qs=or("canvas")),qs.width=e.width,qs.height=e.height;let s=qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pn(t[n]/255)*255):t[n]=Pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lg=0,lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=ga(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Il(s[a].image)):r.push(Il(s[a]))}else r=Il(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hg=0,Dl=new j,pi=class i extends In{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=on,s=on,r=wi,a=dn,o=Wi,c=oi,l=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=ga(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x=e.x-Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y=e.y-Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=hh;pi.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,_=(p+1)/2,w=(h+d)/4,S=(u+x)/4,C=(m+g)/4;return y>v&&y>_?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=S/n):v>_?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=C/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=S/r,s=C/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends In{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new pi(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jr=class extends pi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends pi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),ja.subVectors(this.max,Hr),js.subVectors(e.a,Hr),Xs.subVectors(e.b,Hr),$s.subVectors(e.c,Hr),Zn.subVectors(Xs,js),Qn.subVectors($s,Xs),ys.subVectors(js,$s);let t=[0,-Zn.z,Zn.y,0,-Qn.z,Qn.y,0,-ys.z,ys.y,Zn.z,0,-Zn.x,Qn.z,0,-Qn.x,ys.z,0,-ys.x,-Zn.y,Zn.x,0,-Qn.y,Qn.x,0,-ys.y,ys.x,0];return!Ll(t,js,Xs,$s,ja)||(t=[1,0,0,0,1,0,0,0,1],!Ll(t,js,Xs,$s,ja))?!1:(Xa.crossVectors(Zn,Qn),t=[Xa.x,Xa.y,Xa.z],Ll(t,js,Xs,$s,ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},En=[new j,new j,new j,new j,new j,new j,new j,new j],Yi=new j,qa=new cn,js=new j,Xs=new j,$s=new j,Zn=new j,Qn=new j,ys=new j,Hr=new j,ja=new j,Xa=new j,_s=new j;function Ll(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),c=e.dot(_s),l=t.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var dg=new cn,Wr=new j,Fl=new j,as=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(Fl)),this.expandByPoint(Wr.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},An=new j,Ul=new j,$a=new j,es=new j,Nl=new j,Ya=new j,zl=new j,hr=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ul.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),es.copy(this.origin).sub(Ul);let r=e.distanceTo(t)*.5,a=-this.direction.dot($a),o=es.dot(this.direction),c=-es.dot($a),l=es.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ul).addScaledVector($a,d),f}intersectSphere(e,t){An.subVectors(e.center,this.origin);let n=An.dot(this.direction),s=An.dot(An)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,n,s,r){Nl.subVectors(t,e),Ya.subVectors(n,e),zl.crossVectors(Nl,Ya);let a=this.direction.dot(zl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;es.subVectors(this.origin,e);let c=o*this.direction.dot(Ya.crossVectors(es,Ya));if(c<0)return null;let l=o*this.direction.dot(Nl.cross(es));if(l<0||c+l>a)return null;let h=-o*es.dot(zl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,x,g)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ug,e,fg)}lookAt(e,t,n){let s=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),ts.crossVectors(n,Ri),ts.lengthSq()===0&&(Math.abs(n.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),ts.crossVectors(n,Ri)),ts.normalize(),Ka.crossVectors(Ri,ts),s[0]=ts.x,s[4]=Ka.x,s[8]=Ri.x,s[1]=ts.y,s[5]=Ka.y,s[9]=Ri.y,s[2]=ts.z,s[6]=Ka.z,s[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],y=n[7],v=n[11],_=n[15],w=s[0],S=s[4],C=s[8],E=s[12],M=s[1],k=s[5],N=s[9],D=s[13],O=s[2],L=s[6],A=s[10],B=s[14],P=s[3],F=s[7],H=s[11],$=s[15];return r[0]=a*w+o*M+c*O+l*P,r[4]=a*S+o*k+c*L+l*F,r[8]=a*C+o*N+c*A+l*H,r[12]=a*E+o*D+c*B+l*$,r[1]=h*w+u*M+d*O+f*P,r[5]=h*S+u*k+d*L+f*F,r[9]=h*C+u*N+d*A+f*H,r[13]=h*E+u*D+d*B+f*$,r[2]=m*w+x*M+g*O+p*P,r[6]=m*S+x*k+g*L+p*F,r[10]=m*C+x*N+g*A+p*H,r[14]=m*E+x*D+g*B+p*$,r[3]=b*w+y*M+v*O+_*P,r[7]=b*S+y*k+v*L+_*F,r[11]=b*C+y*N+v*A+_*H,r[15]=b*E+y*D+v*B+_*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+x*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+g*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=u*g*l-x*d*l+x*c*f-o*g*f-u*c*p+o*d*p,y=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,v=h*x*l-m*u*l+m*o*f-a*x*f-h*o*p+a*u*p,_=m*u*c-h*x*c-m*o*d+a*x*d+h*o*g-a*u*g,w=t*b+n*y+s*v+r*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return e[0]=b*S,e[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*S,e[2]=(o*g*r-x*c*r+x*s*l-n*g*l-o*s*p+n*c*p)*S,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*S,e[4]=y*S,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*S,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*S,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*S,e[8]=v*S,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*S,e[10]=(a*x*r-m*o*r+m*n*l-t*x*l-a*n*p+t*o*p)*S,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*S,e[12]=_*S,e[13]=(h*x*s-m*u*s+m*n*d-t*x*d-h*n*g+t*u*g)*S,e[14]=(m*o*s-a*x*s-m*n*c+t*x*c+a*n*g-t*o*g)*S,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,b=c*l,y=c*h,v=c*u,_=n.x,w=n.y,S=n.z;return s[0]=(1-(x+p))*_,s[1]=(f+v)*_,s[2]=(m-y)*_,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+p))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(m+y)*S,s[9]=(g-b)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ys.set(s[0],s[1],s[2]).length(),a=Ys.set(s[4],s[5],s[6]).length(),o=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ki.copy(this);let l=1/r,h=1/a,u=1/o;return Ki.elements[0]*=l,Ki.elements[1]*=l,Ki.elements[2]*=l,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=u,Ki.elements[9]*=u,Ki.elements[10]*=u,t.setFromRotationMatrix(Ki),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Zi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Zi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Kr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Zi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Kr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new j,Ki=new ft,ug=new j(0,0,0),fg=new j(1,1,1),ts=new j,Ka=new j,Ri=new j,su=new ft,ru=new Qi,ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ru.setFromEuler(this),this.setFromQuaternion(ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pg=0,au=new j,Ks=new Qi,Rn=new ft,Ja=new j,qr=new j,mg=new j,gg=new Qi,ou=new j(1,0,0),cu=new j(0,1,0),lu=new j(0,0,1),hu={type:"added"},xg={type:"removed"},Js={type:"childadded",child:null},Ol={type:"childremoved",child:null},Mi=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new ln,n=new Qi,s=new j(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ye}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(ou,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(lu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ou,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(qr,Ja,this.up):Rn.lookAt(Ja,qr,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Rn),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hu),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xg),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hu),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Mi.DEFAULT_UP=new j(0,1,0);Mi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ji=new j,Cn=new j,Bl=new j,kn=new j,Zs=new j,Qs=new j,du=new j,Vl=new j,Gl=new j,Hl=new j,Wl=new at,ql=new at,jl=new at,ss=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ji.subVectors(e,t),s.cross(Ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ji.subVectors(s,t),Cn.subVectors(n,t),Bl.subVectors(e,t);let a=Ji.dot(Ji),o=Ji.dot(Cn),c=Ji.dot(Bl),l=Cn.dot(Cn),h=Cn.dot(Bl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(a,kn.y),c.addScaledVector(o,kn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wl.setScalar(0),ql.setScalar(0),jl.setScalar(0),Wl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,n),jl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wl,r.x),a.addScaledVector(ql,r.y),a.addScaledVector(jl,r.z),a}static isFrontFacing(e,t,n,s){return Ji.subVectors(n,t),Cn.subVectors(e,t),Ji.cross(Cn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),Ji.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,n),Qs.subVectors(r,n),Vl.subVectors(e,n);let c=Zs.dot(Vl),l=Qs.dot(Vl);if(c<=0&&l<=0)return t.copy(n);Gl.subVectors(e,s);let h=Zs.dot(Gl),u=Qs.dot(Gl);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Zs,a);Hl.subVectors(e,r);let f=Zs.dot(Hl),m=Qs.dot(Hl);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Qs,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return du.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(du,o);let p=1/(g+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(Zs,a).addScaledVector(Qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Za={h:0,s:0,l:0};function Xl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ki){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=og(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xl(a,r,e+1/3),this.g=Xl(a,r,e),this.b=Xl(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=ki){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ki){let n=pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ki){return lt.workingToColorSpace(ai.copy(this),e),Math.round(rt(ai.r*255,0,255))*65536+Math.round(rt(ai.g*255,0,255))*256+Math.round(rt(ai.b*255,0,255))}getHexString(e=ki){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(ai.copy(this),t);let n=ai.r,s=ai.g,r=ai.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=ki){lt.workingToColorSpace(ai.copy(this),e);let t=ai.r,n=ai.g,s=ai.b;return e!==ki?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Za);let n=Cl(is.h,Za.h,t),s=Cl(is.s,Za.s,t),r=Cl(is.l,Za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new st;st.NAMES=pf;var vg=0,Dn=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=ga(),this.name="",this.type="Material",this.blending=Ts,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=xo,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qr=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new j,Qa=new ht,bg=0,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ih,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_i(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=_i(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=_i(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_i(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=_i(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_i(t,this.array),n=_i(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_i(t,this.array),n=_i(n,this.array),s=_i(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_i(t,this.array),n=_i(n,this.array),s=_i(s,this.array),r=_i(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ih&&(e.usage=this.usage),e}};var ea=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ta=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},yg=0,Bi=new ft,$l=new Mi,er=new j,Ci=new cn,jr=new cn,$t=new j,pt=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yh(e)?ta:ea)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,t,n){return Bi.makeTranslation(e,t,n),this.applyMatrix4(Bi),this}scale(e,t,n){return Bi.makeScale(e,t,n),this.applyMatrix4(Bi),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(Ci.min,jr.min),Ci.expandByPoint($t),$t.addVectors(Ci.max,jr.max),Ci.expandByPoint($t)):(Ci.expandByPoint(jr.min),Ci.expandByPoint(jr.max))}Ci.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)$t.fromBufferAttribute(o,l),c&&(er.fromBufferAttribute(e,l),$t.add(er)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new j,c[C]=new j;let l=new j,h=new j,u=new j,d=new ht,f=new ht,m=new ht,x=new j,g=new j;function p(C,E,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let k=1/(f.x*m.y-m.x*f.y);isFinite(k)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(k),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(k),o[C].add(x),o[E].add(x),o[M].add(x),c[C].add(g),c[E].add(g),c[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,E=b.length;C<E;++C){let M=b[C],k=M.start,N=M.count;for(let D=k,O=k+N;D<O;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new j,v=new j,_=new j,w=new j;function S(C){_.fromBufferAttribute(s,C),w.copy(_);let E=o[C];y.copy(E),y.sub(_.multiplyScalar(_.dot(E))).normalize(),v.crossVectors(w,E);let k=v.dot(c[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,k)}for(let C=0,E=b.length;C<E;++C){let M=b[C],k=M.start,N=M.count;for(let D=k,O=k+N;D<O;D+=3)S(e.getX(D+0)),S(e.getX(D+1)),S(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new j,r=new j,a=new j,o=new j,c=new j,l=new j,h=new j,u=new j;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new ut(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uu=new ft,ws=new hr,eo=new as,fu=new j,to=new j,io=new j,no=new j,Yl=new j,so=new j,pu=new j,ro=new j,zt=class extends Mi{constructor(e=new pt,t=new Qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){so.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Yl.fromBufferAttribute(u,e),a?so.addScaledVector(Yl,h):so.addScaledVector(Yl.sub(t),h))}t.add(so)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(eo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(eo,fu)===null||ws.origin.distanceToSquared(fu)>(e.far-e.near)**2))&&(uu.copy(r).invert(),ws.copy(e.ray).applyMatrix4(uu),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,_=y;v<_;v+=3){let w=o.getX(v),S=o.getX(v+1),C=o.getX(v+2);s=ao(this,p,e,n,l,h,u,w,S,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);s=ao(this,a,e,n,l,h,u,b,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,_=y;v<_;v+=3){let w=v,S=v+1,C=v+2;s=ao(this,p,e,n,l,h,u,w,S,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=g,y=g+1,v=g+2;s=ao(this,a,e,n,l,h,u,b,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function _g(i,e,t,n,s,r,a,o){let c;if(e.side===ei?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Gi,o),c===null)return null;ro.copy(o),ro.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ro);return l<t.near||l>t.far?null:{distance:l,point:ro.clone(),object:i}}function ao(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,to),i.getVertexPosition(c,io),i.getVertexPosition(l,no);let h=_g(i,e,t,n,to,io,no,pu);if(h){let u=new j;ss.getBarycoord(pu,to,io,no,u),s&&(h.uv=ss.getInterpolatedAttribute(s,o,c,l,u,new ht)),r&&(h.uv1=ss.getInterpolatedAttribute(r,o,c,l,u,new ht)),a&&(h.normal=ss.getInterpolatedAttribute(a,o,c,l,u,new j),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new j,materialIndex:0};ss.getNormal(to,io,no,d.normal),h.face=d,h.barycoord=u}return h}var os=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function m(x,g,p,b,y,v,_,w,S,C,E){let M=v/S,k=_/C,N=v/2,D=_/2,O=w/2,L=S+1,A=C+1,B=0,P=0,F=new j;for(let H=0;H<A;H++){let $=H*k-D;for(let ie=0;ie<L;ie++){let xe=ie*M-N;F[x]=xe*b,F[g]=$*y,F[p]=O,l.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[p]=w>0?1:-1,h.push(F.x,F.y,F.z),u.push(ie/S),u.push(1-H/C),B+=1}}for(let H=0;H<C;H++)for(let $=0;$<S;$++){let ie=d+$+L*H,xe=d+$+L*(H+1),ve=d+($+1)+L*(H+1),pe=d+($+1)+L*H;c.push(ie,xe,pe),c.push(xe,ve,pe),P+=6}o.addGroup(f,P,E),f+=P,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ci(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function wg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _h(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var mf={clone:Is,merge:ci},Mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mg,this.fragmentShader=Sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ia=class extends Mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new j,mu=new ht,gu=new ht,Vt=class extends ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(Rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,mu,gu),t.subVectors(gu,mu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tr=-90,ir=1,dr=class extends Mi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(tr,ir,e,t);s.layers=this.layers,this.add(s);let r=new Vt(tr,ir,e,t);r.layers=this.layers,this.add(r);let a=new Vt(tr,ir,e,t);a.layers=this.layers,this.add(a);let o=new Vt(tr,ir,e,t);o.layers=this.layers,this.add(o);let c=new Vt(tr,ir,e,t);c.layers=this.layers,this.add(c);let l=new Vt(tr,ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},na=class extends pi{constructor(e=[],t=ks,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ur=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ei,blending:Fn});r.uniforms.tEquirect.value=t;let a=new zt(s,r),o=t.minFilter;return t.minFilter===dn&&(t.minFilter=wi),new dr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Pi=class extends Mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tg={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Rs=class extends Mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Kl=new j,Eg=new j,Ag=new Ye,Vi=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kl.subVectors(n,t).cross(Eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Kl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ag.getNormalMatrix(e),s=this.coplanarPoint(Kl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ms=new as,Rg=new ht(.5,.5),oo=new j,sa=class{constructor(e=new Vi,t=new Vi,n=new Vi,s=new Vi,r=new Vi,a=new Vi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],y=r[13],v=r[14],_=r[15];if(s[0].setComponents(l-a,f-h,p-m,_-b).normalize(),s[1].setComponents(l+a,f+h,p+m,_+b).normalize(),s[2].setComponents(l+o,f+u,p+x,_+y).normalize(),s[3].setComponents(l-o,f-u,p-x,_-y).normalize(),n)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,f-d,p-g,_-v).normalize();else if(s[4].setComponents(l-c,f-d,p-g,_-v).normalize(),t===Zi)s[5].setComponents(l+c,f+d,p+g,_+v).normalize();else if(t===Kr)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=Rg.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oo.x=s.normal.x>0?e.max.x:e.min.x,oo.y=s.normal.y>0?e.max.y:e.min.y,oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var So=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},To=new j,Eo=new j,xu=new ft,Xr=new hr,co=new as,Jl=new j,vu=new j,Ao=class extends Mi{constructor(e=new pt,t=new So){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)To.fromBufferAttribute(t,s-1),Eo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=To.distanceTo(Eo);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,e.ray.intersectsSphere(co)===!1)return;xu.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(xu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),b=h.getX(x+1),y=lo(this,e,Xr,c,p,b,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=lo(this,e,Xr,c,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=lo(this,e,Xr,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=lo(this,e,Xr,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(To.fromBufferAttribute(o,s),Eo.fromBufferAttribute(o,r),t.distanceSqToSegment(To,Eo,Jl,vu)>n)return;Jl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Jl);if(!(l<e.near||l>e.far))return{distance:l,point:vu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var bu=new j,yu=new j,ra=class extends Ao{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bu.fromBufferAttribute(t,s),yu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bu.distanceTo(yu);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ro=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_u=new ft,nh=new hr,ho=new as,uo=new j,aa=class extends Mi{constructor(e=new pt,t=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,e.ray.intersectsSphere(ho)===!1)return;_u.copy(s).invert(),nh.copy(e.ray).applyMatrix4(_u);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);uo.fromBufferAttribute(u,g),wu(uo,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)uo.fromBufferAttribute(u,m),wu(uo,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wu(i,e,t,n,s,r,a){let o=nh.distanceSqToPoint(i);if(o<t){let c=new j;nh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ln=class extends pi{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cs=class extends pi{constructor(e,t,n=en,s,r,a,o=Zt,c=Zt,l,h=ar,u=1){if(h!==ar&&h!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},oa=class extends pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var mi=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*d-a;for(let y=0;y<l;y++){let v=y*u-r;m.push(v,-b,0),x.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let y=b+l*p,v=b+l*(p+1),_=b+1+l*(p+1),w=b+1+l*p;f.push(y,v,w),f.push(v,_,w)}this.setIndex(f),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var pr=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Co=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break i}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ko=class extends Cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ql:r=e,o=2*t-n;break;case eh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ql:a=e,c=2*n-t;break;case eh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let _=0;_!==o;++_)r[_]=p*a[h+_]+b*a[l+_]+y*a[c+_]+v*a[u+_];return r}},Po=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Io=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Di=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fo(t,this.TimeBufferType),this.values=fo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fo(e.times,Array),values:fo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return po}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Cg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=bo;var ls=class extends Di{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=$r;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}};Do.prototype.ValueTypeName="color";var Lo=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}};Lo.prototype.ValueTypeName="number";var Fo=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Qi.slerpFlat(r,0,a,l-o,a,l,c);return r}},ca=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Di{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=$r;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}};Uo.prototype.ValueTypeName="vector";var mo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},No=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gf=new No,mr=class{constructor(e){this.manager=e!==void 0?e:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=new WeakMap,zo=class extends mr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=mo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=nr.get(a);u===void 0&&(u=[],nr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=or("img");function c(){h(),t&&t(this);let u=nr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}nr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),mo.remove(`image:${e}`);let d=nr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),mo.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var la=class extends mr{constructor(e){super(e)}load(e,t,n,s){let r=new pi,a=new zo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ds=class extends ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Oo=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wh="\\[\\]\\.:\\/",kg=new RegExp("["+wh+"]","g"),Mh="[^"+wh+"]",Pg="[^"+wh.replace("\\.","")+"]",Ig=/((?:WC+[\/:])*)/.source.replace("WC",Mh),Dg=/(WCOD+)?/.source.replace("WCOD",Pg),Lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),Ug=new RegExp("^"+Ig+Dg+Lg+Fg+"$"),Ng=["material","materials","bones","map"],sh=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(e){let t=Ug.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=sh;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X2=new Float32Array(1);function Sh(i,e,t,n){let s=zg(n);switch(t){case mh:return i*e;case xh:return i*e/s.components*s.byteLength;case Qo:return i*e/s.components*s.byteLength;case vh:return i*e*2/s.components*s.byteLength;case ec:return i*e*2/s.components*s.byteLength;case gh:return i*e*3/s.components*s.byteLength;case Wi:return i*e*4/s.components*s.byteLength;case tc:return i*e*4/s.components*s.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case rc:return Math.max(i,16)*Math.max(e,8)/4;case ic:case sc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mc:case Sc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ec:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zg(i){switch(i){case oi:case dh:return{byteLength:1,components:1};case gr:case uh:case Hi:return{byteLength:2,components:1};case Jo:case Zo:return{byteLength:2,components:4};case en:case Ko:case un:return{byteLength:4,components:1};case fh:case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bg(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yg=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h0=`#define PI 3.141592653589793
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
} // validated`,d0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I0=`uniform bool receiveShadow;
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
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,O0=`struct PhysicalMaterial {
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
}`,B0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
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
#endif`,nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,$x=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,av=`#define NORMAL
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
}`,ov=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,lv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,dv=`#define STANDARD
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
}`,uv=`#define TOON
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
}`,fv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,xv=`uniform vec3 color;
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
}`,vv=`uniform float rotation;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Vg,alphahash_pars_fragment:Gg,alphamap_fragment:Hg,alphamap_pars_fragment:Wg,alphatest_fragment:qg,alphatest_pars_fragment:jg,aomap_fragment:Xg,aomap_pars_fragment:$g,batching_pars_vertex:Yg,batching_vertex:Kg,begin_vertex:Jg,beginnormal_vertex:Zg,bsdfs:Qg,iridescence_fragment:e0,bumpmap_pars_fragment:t0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:a0,color_pars_fragment:o0,color_pars_vertex:c0,color_vertex:l0,common:h0,cube_uv_reflection_fragment:d0,defaultnormal_vertex:u0,displacementmap_pars_vertex:f0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:x0,colorspace_pars_fragment:v0,envmap_fragment:b0,envmap_common_pars_fragment:y0,envmap_pars_fragment:_0,envmap_pars_vertex:w0,envmap_physical_pars_fragment:D0,envmap_vertex:M0,fog_vertex:S0,fog_pars_vertex:T0,fog_fragment:E0,fog_pars_fragment:A0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:C0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:P0,lights_pars_begin:I0,lights_toon_fragment:L0,lights_toon_pars_fragment:F0,lights_phong_fragment:U0,lights_phong_pars_fragment:N0,lights_physical_fragment:z0,lights_physical_pars_fragment:O0,lights_fragment_begin:B0,lights_fragment_maps:V0,lights_fragment_end:G0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:j0,map_fragment:X0,map_pars_fragment:$0,map_particle_fragment:Y0,map_particle_pars_fragment:K0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:Q0,morphcolor_vertex:ex,morphnormal_vertex:tx,morphtarget_pars_vertex:ix,morphtarget_vertex:nx,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ax,normal_pars_vertex:ox,normal_vertex:cx,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:ux,iridescence_pars_fragment:fx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:vx,dithering_pars_fragment:bx,roughnessmap_fragment:yx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:wx,shadowmap_pars_vertex:Mx,shadowmap_vertex:Sx,shadowmask_pars_fragment:Tx,skinbase_vertex:Ex,skinning_pars_vertex:Ax,skinning_vertex:Rx,skinnormal_vertex:Cx,specularmap_fragment:kx,specularmap_pars_fragment:Px,tonemapping_fragment:Ix,tonemapping_pars_fragment:Dx,transmission_fragment:Lx,transmission_pars_fragment:Fx,uv_pars_fragment:Ux,uv_pars_vertex:Nx,uv_vertex:zx,worldpos_vertex:Ox,background_vert:Bx,background_frag:Vx,backgroundCube_vert:Gx,backgroundCube_frag:Hx,cube_vert:Wx,cube_frag:qx,depth_vert:jx,depth_frag:Xx,distanceRGBA_vert:$x,distanceRGBA_frag:Yx,equirect_vert:Kx,equirect_frag:Jx,linedashed_vert:Zx,linedashed_frag:Qx,meshbasic_vert:ev,meshbasic_frag:tv,meshlambert_vert:iv,meshlambert_frag:nv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:av,meshnormal_frag:ov,meshphong_vert:cv,meshphong_frag:lv,meshphysical_vert:hv,meshphysical_frag:dv,meshtoon_vert:uv,meshtoon_frag:fv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:xv,sprite_vert:vv,sprite_frag:bv},Me={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},fn={basic:{uniforms:ci([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:ci([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new st(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:ci([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:ci([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:ci([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new st(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:ci([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:ci([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:ci([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:ci([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:ci([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:ci([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:ci([Me.common,Me.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:ci([Me.lights,Me.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};fn.physical={uniforms:ci([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var kc={r:0,b:0,g:0},Ds=new ln,yv=new ft;function _v(i,e,t,n,s,r,a){let o=new st(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,_=m(y);_===null?p(o,c):_&&_.isColor&&(p(_,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===ha)?(h===void 0&&(h=new zt(new os(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Is(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ds.copy(v.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(Ds)),h.material.toneMapped=lt.getTransfer(_.colorSpace)!==xt,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new zt(new mi(2,2),new Ii({name:"BackgroundMaterial",uniforms:Is(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=lt.getTransfer(_.colorSpace)!==xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(kc,_h(i)),n.buffers.color.setClear(kc.r,kc.g,kc.b,v,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:x,addToRenderList:g,dispose:b}}function wv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,k,N,D,O){let L=!1,A=u(D,N,k);r!==A&&(r=A,l(r.object)),L=f(M,D,N,O),L&&m(M,D,N,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,v(M,k,N,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,k,N){let D=N.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let L=O[k.id];L===void 0&&(L={},O[k.id]=L);let A=L[D];return A===void 0&&(A=d(c()),L[D]=A),A}function d(M){let k=[],N=[],D=[];for(let O=0;O<t;O++)k[O]=0,N[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:D,object:M,attributes:{},index:null}}function f(M,k,N,D){let O=r.attributes,L=k.attributes,A=0,B=N.getAttributes();for(let P in B)if(B[P].location>=0){let H=O[P],$=L[P];if($===void 0&&(P==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),P==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),H===void 0||H.attribute!==$||$&&H.data!==$.data)return!0;A++}return r.attributesNum!==A||r.index!==D}function m(M,k,N,D){let O={},L=k.attributes,A=0,B=N.getAttributes();for(let P in B)if(B[P].location>=0){let H=L[P];H===void 0&&(P==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),P==="instanceColor"&&M.instanceColor&&(H=M.instanceColor));let $={};$.attribute=H,H&&H.data&&($.data=H.data),O[P]=$,A++}r.attributes=O,r.attributesNum=A,r.index=D}function x(){let M=r.newAttributes;for(let k=0,N=M.length;k<N;k++)M[k]=0}function g(M){p(M,0)}function p(M,k){let N=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;N[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),O[M]!==k&&(i.vertexAttribDivisor(M,k),O[M]=k)}function b(){let M=r.newAttributes,k=r.enabledAttributes;for(let N=0,D=k.length;N<D;N++)k[N]!==M[N]&&(i.disableVertexAttribArray(N),k[N]=0)}function y(M,k,N,D,O,L,A){A===!0?i.vertexAttribIPointer(M,k,N,O,L):i.vertexAttribPointer(M,k,N,D,O,L)}function v(M,k,N,D){x();let O=D.attributes,L=N.getAttributes(),A=k.defaultAttributeValues;for(let B in L){let P=L[B];if(P.location>=0){let F=O[B];if(F===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),F!==void 0){let H=F.normalized,$=F.itemSize,ie=e.get(F);if(ie===void 0)continue;let xe=ie.buffer,ve=ie.type,pe=ie.bytesPerElement,X=ve===i.INT||ve===i.UNSIGNED_INT||F.gpuType===Ko;if(F.isInterleavedBufferAttribute){let te=F.data,me=te.stride,fe=F.offset;if(te.isInstancedInterleavedBuffer){for(let oe=0;oe<P.locationSize;oe++)p(P.location+oe,te.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let oe=0;oe<P.locationSize;oe++)g(P.location+oe);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let oe=0;oe<P.locationSize;oe++)y(P.location+oe,$/P.locationSize,ve,H,me*pe,(fe+$/P.locationSize*oe)*pe,X)}else{if(F.isInstancedBufferAttribute){for(let te=0;te<P.locationSize;te++)p(P.location+te,F.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let te=0;te<P.locationSize;te++)g(P.location+te);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let te=0;te<P.locationSize;te++)y(P.location+te,$/P.locationSize,ve,H,$*pe,$/P.locationSize*te*pe,X)}}else if(A!==void 0){let H=A[B];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(P.location,H);break;case 3:i.vertexAttrib3fv(P.location,H);break;case 4:i.vertexAttrib4fv(P.location,H);break;default:i.vertexAttrib1fv(P.location,H)}}}}b()}function _(){C();for(let M in n){let k=n[M];for(let N in k){let D=k[N];for(let O in D)h(D[O].object),delete D[O];delete k[N]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let k=n[M.id];for(let N in k){let D=k[N];for(let O in D)h(D[O].object),delete D[O];delete k[N]}delete n[M.id]}function S(M){for(let k in n){let N=n[k];if(N[M.id]===void 0)continue;let D=N[M.id];for(let O in D)h(D[O].object),delete D[O];delete N[M.id]}}function C(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Mv(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Sv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Wi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let C=S===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==oi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==un&&!C)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:_,maxSamples:w}}function Tv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vi,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,y=b*4,v=p.clippingState||null;c.value=v,v=h(m,d,y,f);for(let _=0;_!==y;++_)v[_]=t[_];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Ev(i){let e=new WeakMap;function t(a,o){return o===Xo?a.mapping=ks:o===$o&&(a.mapping=Ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Xo||o===$o)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ur(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var wr=4,xf=[.125,.215,.35,.446,.526,.582],Us=20,Th=new ds,vf=new st,Eh=null,Ah=0,Rh=0,Ch=!1,Fs=(1+Math.sqrt(5))/2,_r=1/Fs,bf=[new j(-Fs,_r,0),new j(Fs,_r,0),new j(-_r,0,Fs),new j(_r,0,Fs),new j(0,Fs,-_r),new j(0,Fs,_r),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],Av=new j,Dc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Av}=r;Eh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eh,Ah,Rh),this._renderer.xr.enabled=Ch,e.scissorTest=!1,Pc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:Hi,format:Wi,colorSpace:As,depthBuffer:!1},s=yf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rv(r)),this._blurMaterial=Cv(r,e,t)}return s}_compileMaterial(e){let t=new zt(this._lodPlanes[0],e);this._renderer.compile(t,Th)}_sceneToCubeUV(e,t,n,s,r){let c=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(vf),u.toneMapping=Un,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Qr({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),g=new zt(new os,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(vf),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let _=this._cubeSize;Pc(s,v*_,y>2?_:0,_,_),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ks||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_f());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Pc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Th)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bf[(s-r-1)%bf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new zt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Us-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Us;g>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Us}`);let p=[],b=0;for(let S=0;S<Us;++S){let C=S/x,E=Math.exp(-C*C/2);p.push(E),S===0?b+=E:S<g&&(b+=2*E)}for(let S=0;S<p.length;S++)p[S]=p[S]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let v=this._sizeLods[s],_=3*v*(s>y-wr?s-y+wr:0),w=4*(this._cubeSize-v);Pc(t,_,w,3*v,2*v),c.setRenderTarget(t),c.render(u,Th)}};function Rv(i){let e=[],t=[],n=[],s=i,r=i-wr+1+xf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-wr?c=xf[a-i+wr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let w=0;w<f;w++){let S=w%3*2/3-1,C=w>2?0:-1,E=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];b.set(E,x*m*w),y.set(d,g*m*w);let M=[w,w,w,w,w,w];v.set(M,p*m*w)}let _=new pt;_.setAttribute("position",new ut(b,x)),_.setAttribute("uv",new ut(y,g)),_.setAttribute("faceIndex",new ut(v,p)),e.push(_),s>wr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yf(i,e,t){let n=new Qt(i,e,t);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cv(i,e,t){let n=new Float32Array(Us),s=new j(0,1,0);return new Ii({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function _f(){return new Ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oh(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function wf(){return new Ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Oh(){return`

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
	`}function kv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Xo||c===$o,h=c===ks||c===Ps;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Dc(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Dc(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Pv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Iv(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let y=0,v=b.length;y<v;y+=3){let _=b[y+0],w=b[y+1],S=b[y+2];d.push(_,w,w,S,S,_)}}else if(m!==void 0){let b=m.array;x=m.version;for(let y=0,v=b.length/3-1;y<v;y+=3){let _=y+0,w=y+1,S=y+2;d.push(_,w,w,S,S,_)}}else return;let g=new(yh(d)?ta:ea)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Dv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*x[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Lv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fv(i,e,t){let n=new WeakMap,s=new at;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let E=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*_*4*u),S=new Jr(w,v,_,u);S.type=un,S.needsUpdate=!0;let C=y*4;for(let M=0;M<u;M++){let k=g[M],N=p[M],D=b[M],O=v*_*4*M;for(let L=0;L<k.count;L++){let A=L*C;f===!0&&(s.fromBufferAttribute(k,L),w[O+A+0]=s.x,w[O+A+1]=s.y,w[O+A+2]=s.z,w[O+A+3]=0),m===!0&&(s.fromBufferAttribute(N,L),w[O+A+4]=s.x,w[O+A+5]=s.y,w[O+A+6]=s.z,w[O+A+7]=0),x===!0&&(s.fromBufferAttribute(D,L),w[O+A+8]=s.x,w[O+A+9]=s.y,w[O+A+10]=s.z,w[O+A+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new ht(v,_)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Uv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Vf=new pi,Mf=new cs(1,1),Gf=new Jr,Hf=new Mo,Wf=new na,Sf=[],Tf=[],Ef=new Float32Array(16),Af=new Float32Array(9),Rf=new Float32Array(4);function Sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=Tf[e];t===void 0&&(t=new Int32Array(e),Tf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),Wt(t,n)}}function Gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Af.set(n),i.uniformMatrix3fv(this.addr,!1,Af),Wt(t,n)}}function Hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Ef.set(n),i.uniformMatrix4fv(this.addr,!1,Ef),Wt(t,n)}}function Wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mf.compareFunction=br,r=Mf):r=Vf,t.setTexture2D(e||r,s)}function Qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hf,s)}function e1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Wf,s)}function t1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gf,s)}function i1(i){switch(i){case 5126:return Nv;case 35664:return zv;case 35665:return Ov;case 35666:return Bv;case 35674:return Vv;case 35675:return Gv;case 35676:return Hv;case 5124:case 35670:return Wv;case 35667:case 35671:return qv;case 35668:case 35672:return jv;case 35669:case 35673:return Xv;case 5125:return $v;case 36294:return Yv;case 36295:return Kv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}function n1(i,e){i.uniform1fv(this.addr,e)}function s1(i,e){let t=Sr(e,this.size,2);i.uniform2fv(this.addr,t)}function r1(i,e){let t=Sr(e,this.size,3);i.uniform3fv(this.addr,t)}function a1(i,e){let t=Sr(e,this.size,4);i.uniform4fv(this.addr,t)}function o1(i,e){let t=Sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function c1(i,e){let t=Sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function l1(i,e){let t=Sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function h1(i,e){i.uniform1iv(this.addr,e)}function d1(i,e){i.uniform2iv(this.addr,e)}function u1(i,e){i.uniform3iv(this.addr,e)}function f1(i,e){i.uniform4iv(this.addr,e)}function p1(i,e){i.uniform1uiv(this.addr,e)}function m1(i,e){i.uniform2uiv(this.addr,e)}function g1(i,e){i.uniform3uiv(this.addr,e)}function x1(i,e){i.uniform4uiv(this.addr,e)}function v1(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Vf,r[a])}function b1(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Hf,r[a])}function y1(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Wf,r[a])}function _1(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gf,r[a])}function w1(i){switch(i){case 5126:return n1;case 35664:return s1;case 35665:return r1;case 35666:return a1;case 35674:return o1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return h1;case 35667:case 35671:return d1;case 35668:case 35672:return u1;case 35669:case 35673:return f1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return _1}}var Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i1(t.type)}},Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w1(t.type)}},Dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function Cf(i,e){i.seq.push(e),i.map[e.id]=e}function M1(i,e,t){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),a=kh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Cf(t,l===void 0?new Ph(o,i,e):new Ih(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Dh(o),Cf(t,u)),t=u}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);M1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function kf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var S1=37297,T1=0;function E1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Pf=new Ye;function A1(i){lt._getMatrix(Pf,lt.workingColorSpace,i);let e=`mat3( ${Pf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Yr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function If(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+E1(i.getShaderSource(e),o)}else return r}function R1(i,e){let t=A1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C1(i,e){let t;switch(e){case ju:t="Linear";break;case Xu:t="Reinhard";break;case $u:t="Cineon";break;case Yu:t="ACESFilmic";break;case Ju:t="AgX";break;case Zu:t="Neutral";break;case Ku:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new j;function k1(){lt.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function I1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xa(i){return i!==""}function Df(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(L1,U1)}var F1=new Map;function U1(i,e){let t=Ke[e];if(t===void 0){let n=F1.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lh(t)}var N1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(N1,z1)}function z1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function O1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ah?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hn&&(e="SHADOWMAP_TYPE_VSM"),e}function B1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Ps:e="ENVMAP_TYPE_CUBE";break;case ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function V1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ps:e="ENVMAP_MODE_REFRACTION";break}return e}function G1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lh:e="ENVMAP_BLENDING_MULTIPLY";break;case Wu:e="ENVMAP_BLENDING_MIX";break;case qu:e="ENVMAP_BLENDING_ADD";break}return e}function H1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function W1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=O1(t),l=B1(t),h=V1(t),u=G1(t),d=H1(t),f=P1(t),m=I1(r),x=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(g=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Un?C1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,R1("linearToOutputTexel",t.outputColorSpace),k1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=Lh(a),a=Df(a,t),a=Lf(a,t),o=Lh(o),o=Df(o,t),o=Lf(o,t),a=Ff(a),o=Ff(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=b+g+a,v=b+p+o,_=kf(s,s.VERTEX_SHADER,y),w=kf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,_),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(k){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(_)||"",O=s.getShaderInfoLog(w)||"",L=N.trim(),A=D.trim(),B=O.trim(),P=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,w);else{let H=If(s,_,"vertex"),$=If(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+L+`
`+H+`
`+$)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(A===""||B==="")&&(F=!1);F&&(k.diagnostics={runnable:P,programLog:L,vertexShader:{log:A,prefix:g},fragmentShader:{log:B,prefix:p}})}s.deleteShader(_),s.deleteShader(w),C=new Mr(s,x),E=D1(s,x)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,S1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=w,this}var q1=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uh(e),t.set(e,n)),n}},Uh=class{constructor(e){this.id=q1++,this.code=e,this.usedTimes=0}};function j1(i,e,t,n,s,r,a){let o=new Zr,c=new Fh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,M,k,N,D){let O=N.fog,L=D.geometry,A=E.isMeshStandardMaterial?N.environment:null,B=(E.isMeshStandardMaterial?t:e).get(E.envMap||A),P=B&&B.mapping===ha?B.image.height:null,F=m[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let H=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=H!==void 0?H.length:0,ie=0;L.morphAttributes.position!==void 0&&(ie=1),L.morphAttributes.normal!==void 0&&(ie=2),L.morphAttributes.color!==void 0&&(ie=3);let xe,ve,pe,X;if(F){let ct=fn[F];xe=ct.vertexShader,ve=ct.fragmentShader}else xe=E.vertexShader,ve=E.fragmentShader,c.update(E),pe=c.getVertexShaderID(E),X=c.getFragmentShaderID(E);let te=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),fe=D.isInstancedMesh===!0,oe=D.isBatchedMesh===!0,Le=!!E.map,Xe=!!E.matcap,z=!!B,Ze=!!E.aoMap,Ue=!!E.lightMap,ke=!!E.bumpMap,Se=!!E.normalMap,ot=!!E.displacementMap,Ce=!!E.emissiveMap,qe=!!E.metalnessMap,wt=!!E.roughnessMap,vt=E.anisotropy>0,U=E.clearcoat>0,T=E.dispersion>0,I=E.iridescence>0,G=E.sheen>0,K=E.transmission>0,Y=vt&&!!E.anisotropyMap,ye=U&&!!E.clearcoatMap,ee=U&&!!E.clearcoatNormalMap,ae=U&&!!E.clearcoatRoughnessMap,be=I&&!!E.iridescenceMap,ne=I&&!!E.iridescenceThicknessMap,le=G&&!!E.sheenColorMap,Te=G&&!!E.sheenRoughnessMap,Ie=!!E.specularMap,ge=!!E.specularColorMap,He=!!E.specularIntensityMap,V=K&&!!E.transmissionMap,he=K&&!!E.thicknessMap,_e=!!E.gradientMap,Re=!!E.alphaMap,ce=E.alphaTest>0,se=!!E.alphaHash,Ae=!!E.extensions,je=Un;E.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(je=i.toneMapping);let mt={shaderID:F,shaderType:E.type,shaderName:E.name,vertexShader:xe,fragmentShader:ve,defines:E.defines,customVertexShaderID:pe,customFragmentShaderID:X,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:oe,batchingColor:oe&&D._colorsTexture!==null,instancing:fe,instancingColor:fe&&D.instanceColor!==null,instancingMorph:fe&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:As,alphaToCoverage:!!E.alphaToCoverage,map:Le,matcap:Xe,envMap:z,envMapMode:z&&B.mapping,envMapCubeUVHeight:P,aoMap:Ze,lightMap:Ue,bumpMap:ke,normalMap:Se,displacementMap:d&&ot,emissiveMap:Ce,normalMapObjectSpace:Se&&E.normalMapType===sf,normalMapTangentSpace:Se&&E.normalMapType===nf,metalnessMap:qe,roughnessMap:wt,anisotropy:vt,anisotropyMap:Y,clearcoat:U,clearcoatMap:ye,clearcoatNormalMap:ee,clearcoatRoughnessMap:ae,dispersion:T,iridescence:I,iridescenceMap:be,iridescenceThicknessMap:ne,sheen:G,sheenColorMap:le,sheenRoughnessMap:Te,specularMap:Ie,specularColorMap:ge,specularIntensityMap:He,transmission:K,transmissionMap:V,thicknessMap:he,gradientMap:_e,opaque:E.transparent===!1&&E.blending===Ts&&E.alphaToCoverage===!1,alphaMap:Re,alphaTest:ce,alphaHash:se,combine:E.combine,mapUv:Le&&x(E.map.channel),aoMapUv:Ze&&x(E.aoMap.channel),lightMapUv:Ue&&x(E.lightMap.channel),bumpMapUv:ke&&x(E.bumpMap.channel),normalMapUv:Se&&x(E.normalMap.channel),displacementMapUv:ot&&x(E.displacementMap.channel),emissiveMapUv:Ce&&x(E.emissiveMap.channel),metalnessMapUv:qe&&x(E.metalnessMap.channel),roughnessMapUv:wt&&x(E.roughnessMap.channel),anisotropyMapUv:Y&&x(E.anisotropyMap.channel),clearcoatMapUv:ye&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:le&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Te&&x(E.sheenRoughnessMap.channel),specularMapUv:Ie&&x(E.specularMap.channel),specularColorMapUv:ge&&x(E.specularColorMap.channel),specularIntensityMapUv:He&&x(E.specularIntensityMap.channel),transmissionMapUv:V&&x(E.transmissionMap.channel),thicknessMapUv:he&&x(E.thicknessMap.channel),alphaMapUv:Re&&x(E.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Se||vt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Le||Re),fog:!!O,useFog:E.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:D.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:Le&&E.map.isVideoTexture===!0&&lt.getTransfer(E.map.colorSpace)===xt,decodeVideoTextureEmissive:Ce&&E.emissiveMap.isVideoTexture===!0&&lt.getTransfer(E.emissiveMap.colorSpace)===xt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Gt,flipSided:E.side===ei,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ae&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&E.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function p(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let k in E.defines)M.push(k),M.push(E.defines[k]);return E.isRawShaderMaterial===!1&&(b(M,E),y(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function b(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function y(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){let M=m[E.type],k;if(M){let N=fn[M];k=mf.clone(N.uniforms)}else k=E.uniforms;return k}function _(E,M){let k;for(let N=0,D=h.length;N<D;N++){let O=h[N];if(O.cacheKey===M){k=O,++k.usedTimes;break}}return k===void 0&&(k=new W1(i,M,E,r),h.push(k)),k}function w(E){if(--E.usedTimes===0){let M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function S(E){c.remove(E)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:_,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:C}}function X1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Nf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function o(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||$1),n.length>1&&n.sort(d||Nf),s.length>1&&s.sort(d||Nf)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Y1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new zf,i.set(n,[a])):s>=r.length?(a=new zf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function K1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new st};break;case"SpotLight":t={position:new j,direction:new j,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function J1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z1=0;function Q1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function eb(i){let e=new K1,t=J1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);let s=new j,r=new ft,a=new ft;function o(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,b=0,y=0,v=0,_=0,w=0,S=0;l.sort(Q1);for(let E=0,M=l.length;E<M;E++){let k=l[E],N=k.color,D=k.intensity,O=k.distance,L=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=N.r*D,u+=N.g*D,d+=N.b*D;else if(k.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(k.sh.coefficients[A],D);S++}else if(k.isDirectionalLight){let A=e.get(k);if(A.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let B=k.shadow,P=t.get(k);P.shadowIntensity=B.intensity,P.shadowBias=B.bias,P.shadowNormalBias=B.normalBias,P.shadowRadius=B.radius,P.shadowMapSize=B.mapSize,n.directionalShadow[f]=P,n.directionalShadowMap[f]=L,n.directionalShadowMatrix[f]=k.shadow.matrix,b++}n.directional[f]=A,f++}else if(k.isSpotLight){let A=e.get(k);A.position.setFromMatrixPosition(k.matrixWorld),A.color.copy(N).multiplyScalar(D),A.distance=O,A.coneCos=Math.cos(k.angle),A.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),A.decay=k.decay,n.spot[x]=A;let B=k.shadow;if(k.map&&(n.spotLightMap[_]=k.map,_++,B.updateMatrices(k),k.castShadow&&w++),n.spotLightMatrix[x]=B.matrix,k.castShadow){let P=t.get(k);P.shadowIntensity=B.intensity,P.shadowBias=B.bias,P.shadowNormalBias=B.normalBias,P.shadowRadius=B.radius,P.shadowMapSize=B.mapSize,n.spotShadow[x]=P,n.spotShadowMap[x]=L,v++}x++}else if(k.isRectAreaLight){let A=e.get(k);A.color.copy(N).multiplyScalar(D),A.halfWidth.set(k.width*.5,0,0),A.halfHeight.set(0,k.height*.5,0),n.rectArea[g]=A,g++}else if(k.isPointLight){let A=e.get(k);if(A.color.copy(k.color).multiplyScalar(k.intensity),A.distance=k.distance,A.decay=k.decay,k.castShadow){let B=k.shadow,P=t.get(k);P.shadowIntensity=B.intensity,P.shadowBias=B.bias,P.shadowNormalBias=B.normalBias,P.shadowRadius=B.radius,P.shadowMapSize=B.mapSize,P.shadowCameraNear=B.camera.near,P.shadowCameraFar=B.camera.far,n.pointShadow[m]=P,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=k.shadow.matrix,y++}n.point[m]=A,m++}else if(k.isHemisphereLight){let A=e.get(k);A.skyColor.copy(k.color).multiplyScalar(D),A.groundColor.copy(k.groundColor).multiplyScalar(D),n.hemi[p]=A,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==_||C.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+_-w,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,C.directionalLength=f,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=_,C.numLightProbes=S,n.version=Z1++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let y=l[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Of(i){let e=new eb(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function tb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Of(i),e.set(s,[o])):r>=a.length?(o=new Of(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ib=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nb=`uniform sampler2D shadow_pass;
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
}`;function sb(i,e,t){let n=new sa,s=new ht,r=new ht,a=new at,o=new pr({depthPacking:tf}),c=new Co,l={},h=t.maxTextureSize,u={[Gi]:ei,[ei]:Gi,[Gt]:Gt},d=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:ib,fragmentShader:nb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new pt;m.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let p=this.type;this.render=function(w,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let E=i.getRenderTarget(),M=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Fn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=p!==hn&&this.type===hn,O=p===hn&&this.type!==hn;for(let L=0,A=w.length;L<A;L++){let B=w[L],P=B.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let F=P.getFrameExtents();if(s.multiply(F),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,P.mapSize.y=r.y)),P.map===null||D===!0||O===!0){let $=this.type!==hn?{minFilter:Zt,magFilter:Zt}:{};P.map!==null&&P.map.dispose(),P.map=new Qt(s.x,s.y,$),P.map.texture.name=B.name+".shadowMap",P.camera.updateProjectionMatrix()}i.setRenderTarget(P.map),i.clear();let H=P.getViewportCount();for(let $=0;$<H;$++){let ie=P.getViewport($);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),N.viewport(a),P.updateMatrices(B,$),n=P.getFrustum(),v(S,C,P.camera,B,this.type)}P.isPointLightShadow!==!0&&this.type===hn&&b(P,C),P.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,M,k)};function b(w,S){let C=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Qt(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(S,null,C,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(S,null,C,f,x,null)}function y(w,S,C,E){let M=null,k=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)M=k;else if(M=C.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let N=M.uuid,D=S.uuid,O=l[N];O===void 0&&(O={},l[N]=O);let L=O[D];L===void 0&&(L=M.clone(),O[D]=L,S.addEventListener("dispose",_)),M=L}if(M.visible=S.visible,M.wireframe=S.wireframe,E===hn?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=C}return M}function v(w,S,C,E,M){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===hn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let D=e.update(w),O=w.material;if(Array.isArray(O)){let L=D.groups;for(let A=0,B=L.length;A<B;A++){let P=L[A],F=O[P.materialIndex];if(F&&F.visible){let H=y(w,F,E,M);w.onBeforeShadow(i,w,S,C,D,H,P),i.renderBufferDirect(C,null,D,H,w,P),w.onAfterShadow(i,w,S,C,D,H,P)}}}else if(O.visible){let L=y(w,O,E,M);w.onBeforeShadow(i,w,S,C,D,L,null),i.renderBufferDirect(C,null,D,L,w,null),w.onAfterShadow(i,w,S,C,D,L,null)}}let N=w.children;for(let D=0,O=N.length;D<O;D++)v(N[D],S,C,E,M)}function _(w){w.target.removeEventListener("dispose",_);for(let C in l){let E=l[C],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var rb={[Bo]:Vo,[Go]:qo,[Ho]:jo,[Es]:Wo,[Vo]:Bo,[qo]:Go,[jo]:Ho,[Wo]:Es};function ab(i,e){function t(){let V=!1,he=new at,_e=null,Re=new at(0,0,0,0);return{setMask:function(ce){_e!==ce&&!V&&(i.colorMask(ce,ce,ce,ce),_e=ce)},setLocked:function(ce){V=ce},setClear:function(ce,se,Ae,je,mt){mt===!0&&(ce*=je,se*=je,Ae*=je),he.set(ce,se,Ae,je),Re.equals(he)===!1&&(i.clearColor(ce,se,Ae,je),Re.copy(he))},reset:function(){V=!1,_e=null,Re.set(-1,0,0,0)}}}function n(){let V=!1,he=!1,_e=null,Re=null,ce=null;return{setReversed:function(se){if(he!==se){let Ae=e.get("EXT_clip_control");se?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),he=se;let je=ce;ce=null,this.setClear(je)}},getReversed:function(){return he},setTest:function(se){se?te(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(se){_e!==se&&!V&&(i.depthMask(se),_e=se)},setFunc:function(se){if(he&&(se=rb[se]),Re!==se){switch(se){case Bo:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Go:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=se}},setLocked:function(se){V=se},setClear:function(se){ce!==se&&(he&&(se=1-se),i.clearDepth(se),ce=se)},reset:function(){V=!1,_e=null,Re=null,ce=null,he=!1}}}function s(){let V=!1,he=null,_e=null,Re=null,ce=null,se=null,Ae=null,je=null,mt=null;return{setTest:function(ct){V||(ct?te(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(ct){he!==ct&&!V&&(i.stencilMask(ct),he=ct)},setFunc:function(ct,we,Fe){(_e!==ct||Re!==we||ce!==Fe)&&(i.stencilFunc(ct,we,Fe),_e=ct,Re=we,ce=Fe)},setOp:function(ct,we,Fe){(se!==ct||Ae!==we||je!==Fe)&&(i.stencilOp(ct,we,Fe),se=ct,Ae=we,je=Fe)},setLocked:function(ct){V=ct},setClear:function(ct){mt!==ct&&(i.clearStencil(ct),mt=ct)},reset:function(){V=!1,he=null,_e=null,Re=null,ce=null,se=null,Ae=null,je=null,mt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,y=null,v=null,_=null,w=null,S=new st(0,0,0),C=0,E=!1,M=null,k=null,N=null,D=null,O=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,B=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(P)[1]),A=B>=1):P.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),A=B>=2);let F=null,H={},$=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),xe=new at().fromArray($),ve=new at().fromArray(ie);function pe(V,he,_e,Re){let ce=new Uint8Array(4),se=i.createTexture();i.bindTexture(V,se),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<_e;Ae++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(he+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return se}let X={};X[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(Es),ke(!1),Se(rh),te(i.CULL_FACE),Ze(Fn);function te(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function me(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function fe(V,he){return u[V]!==he?(i.bindFramebuffer(V,he),u[V]=he,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=he),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=he),!0):!1}function oe(V,he){let _e=f,Re=!1;if(V){_e=d.get(he),_e===void 0&&(_e=[],d.set(he,_e));let ce=V.textures;if(_e.length!==ce.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Ae=ce.length;se<Ae;se++)_e[se]=i.COLOR_ATTACHMENT0+se;_e.length=ce.length,Re=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Re=!0);Re&&i.drawBuffers(_e)}function Le(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let Xe={[rs]:i.FUNC_ADD,[Au]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};Xe[Cu]=i.MIN,Xe[ku]=i.MAX;let z={[Pu]:i.ZERO,[Iu]:i.ONE,[Du]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[Ou]:i.SRC_ALPHA_SATURATE,[Nu]:i.DST_COLOR,[Fu]:i.DST_ALPHA,[Lu]:i.ONE_MINUS_SRC_COLOR,[xo]:i.ONE_MINUS_SRC_ALPHA,[zu]:i.ONE_MINUS_DST_COLOR,[Uu]:i.ONE_MINUS_DST_ALPHA,[Bu]:i.CONSTANT_COLOR,[Vu]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[Hu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(V,he,_e,Re,ce,se,Ae,je,mt,ct){if(V===Fn){x===!0&&(me(i.BLEND),x=!1);return}if(x===!1&&(te(i.BLEND),x=!0),V!==Eu){if(V!==g||ct!==E){if((p!==rs||v!==rs)&&(i.blendEquation(i.FUNC_ADD),p=rs,v=rs),ct)switch(V){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,y=null,_=null,w=null,S.set(0,0,0),C=0,g=V,E=ct}return}ce=ce||he,se=se||_e,Ae=Ae||Re,(he!==p||ce!==v)&&(i.blendEquationSeparate(Xe[he],Xe[ce]),p=he,v=ce),(_e!==b||Re!==y||se!==_||Ae!==w)&&(i.blendFuncSeparate(z[_e],z[Re],z[se],z[Ae]),b=_e,y=Re,_=se,w=Ae),(je.equals(S)===!1||mt!==C)&&(i.blendColor(je.r,je.g,je.b,mt),S.copy(je),C=mt),g=V,E=!1}function Ue(V,he){V.side===Gt?me(i.CULL_FACE):te(i.CULL_FACE);let _e=V.side===ei;he&&(_e=!_e),ke(_e),V.blending===Ts&&V.transparent===!1?Ze(Fn):Ze(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Re=V.stencilWrite;o.setTest(Re),Re&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ce(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(V){M!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),M=V)}function Se(V){V!==Mu?(te(i.CULL_FACE),V!==k&&(V===rh?i.cullFace(i.BACK):V===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),k=V}function ot(V){V!==N&&(A&&i.lineWidth(V),N=V)}function Ce(V,he,_e){V?(te(i.POLYGON_OFFSET_FILL),(D!==he||O!==_e)&&(i.polygonOffset(he,_e),D=he,O=_e)):me(i.POLYGON_OFFSET_FILL)}function qe(V){V?te(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function wt(V){V===void 0&&(V=i.TEXTURE0+L-1),F!==V&&(i.activeTexture(V),F=V)}function vt(V,he,_e){_e===void 0&&(F===null?_e=i.TEXTURE0+L-1:_e=F);let Re=H[_e];Re===void 0&&(Re={type:void 0,texture:void 0},H[_e]=Re),(Re.type!==V||Re.texture!==he)&&(F!==_e&&(i.activeTexture(_e),F=_e),i.bindTexture(V,he||X[V]),Re.type=V,Re.texture=he)}function U(){let V=H[F];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function be(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(V){xe.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),xe.copy(V))}function Te(V){ve.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ve.copy(V))}function Ie(V,he){let _e=l.get(he);_e===void 0&&(_e=new WeakMap,l.set(he,_e));let Re=_e.get(V);Re===void 0&&(Re=i.getUniformBlockIndex(he,V.name),_e.set(V,Re))}function ge(V,he){let Re=l.get(he).get(V);c.get(he)!==Re&&(i.uniformBlockBinding(he,Re,V.__bindingPointIndex),c.set(he,Re))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},F=null,H={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,y=null,v=null,_=null,w=null,S=new st(0,0,0),C=0,E=!1,M=null,k=null,N=null,D=null,O=null,xe.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:me,bindFramebuffer:fe,drawBuffers:oe,useProgram:Le,setBlending:Ze,setMaterial:Ue,setFlipSided:ke,setCullFace:Se,setLineWidth:ot,setPolygonOffset:Ce,setScissorTest:qe,activeTexture:wt,bindTexture:vt,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:I,texImage2D:be,texImage3D:ne,updateUBOMapping:Ie,uniformBlockBinding:ge,texStorage2D:ee,texStorage3D:ae,texSubImage2D:G,texSubImage3D:K,compressedTexSubImage2D:Y,compressedTexSubImage3D:ye,scissor:le,viewport:Te,reset:He}}function ob(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,T){return f?new OffscreenCanvas(U,T):or("canvas")}function x(U,T,I){let G=1,K=vt(U);if((K.width>I||K.height>I)&&(G=I/Math.max(K.width,K.height)),G<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Y=Math.floor(G*K.width),ye=Math.floor(G*K.height);u===void 0&&(u=m(Y,ye));let ee=T?m(Y,ye):u;return ee.width=Y,ee.height=ye,ee.getContext("2d").drawImage(U,0,0,Y,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+ye+")."),ee}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(U,T,I,G,K=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Y=T;if(T===i.RED&&(I===i.FLOAT&&(Y=i.R32F),I===i.HALF_FLOAT&&(Y=i.R16F),I===i.UNSIGNED_BYTE&&(Y=i.R8)),T===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(Y=i.R8UI),I===i.UNSIGNED_SHORT&&(Y=i.R16UI),I===i.UNSIGNED_INT&&(Y=i.R32UI),I===i.BYTE&&(Y=i.R8I),I===i.SHORT&&(Y=i.R16I),I===i.INT&&(Y=i.R32I)),T===i.RG&&(I===i.FLOAT&&(Y=i.RG32F),I===i.HALF_FLOAT&&(Y=i.RG16F),I===i.UNSIGNED_BYTE&&(Y=i.RG8)),T===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(Y=i.RG8UI),I===i.UNSIGNED_SHORT&&(Y=i.RG16UI),I===i.UNSIGNED_INT&&(Y=i.RG32UI),I===i.BYTE&&(Y=i.RG8I),I===i.SHORT&&(Y=i.RG16I),I===i.INT&&(Y=i.RG32I)),T===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),I===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),I===i.UNSIGNED_INT&&(Y=i.RGB32UI),I===i.BYTE&&(Y=i.RGB8I),I===i.SHORT&&(Y=i.RGB16I),I===i.INT&&(Y=i.RGB32I)),T===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),I===i.UNSIGNED_INT&&(Y=i.RGBA32UI),I===i.BYTE&&(Y=i.RGBA8I),I===i.SHORT&&(Y=i.RGBA16I),I===i.INT&&(Y=i.RGBA32I)),T===i.RGB&&(I===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),T===i.RGBA){let ye=K?Yr:lt.getTransfer(G);I===i.FLOAT&&(Y=i.RGBA32F),I===i.HALF_FLOAT&&(Y=i.RGBA16F),I===i.UNSIGNED_BYTE&&(Y=ye===xt?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(U,T){let I;return U?T===null||T===en||T===xr?I=i.DEPTH24_STENCIL8:T===un?I=i.DEPTH32F_STENCIL8:T===gr&&(I=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===en||T===xr?I=i.DEPTH_COMPONENT24:T===un?I=i.DEPTH_COMPONENT32F:T===gr&&(I=i.DEPTH_COMPONENT16),I}function _(U,T){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==Zt&&U.minFilter!==wi?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function w(U){let T=U.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&h.delete(T)}function S(U){let T=U.target;T.removeEventListener("dispose",S),M(T)}function C(U){let T=n.get(U);if(T.__webglInit===void 0)return;let I=U.source,G=d.get(I);if(G){let K=G[T.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(U),Object.keys(G).length===0&&d.delete(I)}n.remove(U)}function E(U){let T=n.get(U);i.deleteTexture(T.__webglTexture);let I=U.source,G=d.get(I);delete G[T.__cacheKey],a.memory.textures--}function M(U){let T=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(T.__webglFramebuffer[G]))for(let K=0;K<T.__webglFramebuffer[G].length;K++)i.deleteFramebuffer(T.__webglFramebuffer[G][K]);else i.deleteFramebuffer(T.__webglFramebuffer[G]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[G])}else{if(Array.isArray(T.__webglFramebuffer))for(let G=0;G<T.__webglFramebuffer.length;G++)i.deleteFramebuffer(T.__webglFramebuffer[G]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let G=0;G<T.__webglColorRenderbuffer.length;G++)T.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[G]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let I=U.textures;for(let G=0,K=I.length;G<K;G++){let Y=n.get(I[G]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(I[G])}n.remove(U)}let k=0;function N(){k=0}function D(){let U=k;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),k+=1,U}function O(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function L(U,T){let I=n.get(U);if(U.isVideoTexture&&qe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&I.__version!==U.version){let G=U.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(I,U,T);return}}else U.isExternalTexture&&(I.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+T)}function A(U,T){let I=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&I.__version!==U.version){X(I,U,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+T)}function B(U,T){let I=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&I.__version!==U.version){X(I,U,T);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+T)}function P(U,T){let I=n.get(U);if(U.version>0&&I.__version!==U.version){te(I,U,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+T)}let F={[rr]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},H={[Zt]:i.NEAREST,[Qu]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[wi]:i.LINEAR,[Yo]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},$={[rf]:i.NEVER,[df]:i.ALWAYS,[af]:i.LESS,[br]:i.LEQUAL,[of]:i.EQUAL,[hf]:i.GEQUAL,[cf]:i.GREATER,[lf]:i.NOTEQUAL};function ie(U,T){if(T.type===un&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===wi||T.magFilter===Yo||T.magFilter===da||T.magFilter===dn||T.minFilter===wi||T.minFilter===Yo||T.minFilter===da||T.minFilter===dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,F[T.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,F[T.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,F[T.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,H[T.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Zt||T.minFilter!==da&&T.minFilter!==dn||T.type===un&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xe(U,T){let I=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",w));let G=T.source,K=d.get(G);K===void 0&&(K={},d.set(G,K));let Y=O(T);if(Y!==U.__cacheKey){K[Y]===void 0&&(K[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),K[Y].usedTimes++;let ye=K[U.__cacheKey];ye!==void 0&&(K[U.__cacheKey].usedTimes--,ye.usedTimes===0&&E(T)),U.__cacheKey=Y,U.__webglTexture=K[Y].texture}return I}function ve(U,T,I){return Math.floor(Math.floor(U/I)/T)}function pe(U,T,I,G){let Y=U.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,I,G,T.data);else{Y.sort((ne,le)=>ne.start-le.start);let ye=0;for(let ne=1;ne<Y.length;ne++){let le=Y[ye],Te=Y[ne],Ie=le.start+le.count,ge=ve(Te.start,T.width,4),He=ve(le.start,T.width,4);Te.start<=Ie+1&&ge===He&&ve(Te.start+Te.count-1,T.width,4)===ge?le.count=Math.max(le.count,Te.start+Te.count-le.start):(++ye,Y[ye]=Te)}Y.length=ye+1;let ee=i.getParameter(i.UNPACK_ROW_LENGTH),ae=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ne=0,le=Y.length;ne<le;ne++){let Te=Y[ne],Ie=Math.floor(Te.start/4),ge=Math.ceil(Te.count/4),He=Ie%T.width,V=Math.floor(Ie/T.width),he=ge,_e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,He,V,he,_e,I,G,T.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ee),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function X(U,T,I){let G=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(G=i.TEXTURE_3D);let K=xe(U,T),Y=T.source;t.bindTexture(G,U.__webglTexture,i.TEXTURE0+I);let ye=n.get(Y);if(Y.version!==ye.__version||K===!0){t.activeTexture(i.TEXTURE0+I);let ee=lt.getPrimaries(lt.workingColorSpace),ae=T.colorSpace===Nn?null:lt.getPrimaries(T.colorSpace),be=T.colorSpace===Nn||ee===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ne=x(T.image,!1,s.maxTextureSize);ne=wt(T,ne);let le=r.convert(T.format,T.colorSpace),Te=r.convert(T.type),Ie=y(T.internalFormat,le,Te,T.colorSpace,T.isVideoTexture);ie(G,T);let ge,He=T.mipmaps,V=T.isVideoTexture!==!0,he=ye.__version===void 0||K===!0,_e=Y.dataReady,Re=_(T,ne);if(T.isDepthTexture)Ie=v(T.format===vr,T.type),he&&(V?t.texStorage2D(i.TEXTURE_2D,1,Ie,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Ie,ne.width,ne.height,0,le,Te,null));else if(T.isDataTexture)if(He.length>0){V&&he&&t.texStorage2D(i.TEXTURE_2D,Re,Ie,He[0].width,He[0].height);for(let ce=0,se=He.length;ce<se;ce++)ge=He[ce],V?_e&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ge.width,ge.height,le,Te,ge.data):t.texImage2D(i.TEXTURE_2D,ce,Ie,ge.width,ge.height,0,le,Te,ge.data);T.generateMipmaps=!1}else V?(he&&t.texStorage2D(i.TEXTURE_2D,Re,Ie,ne.width,ne.height),_e&&pe(T,ne,le,Te)):t.texImage2D(i.TEXTURE_2D,0,Ie,ne.width,ne.height,0,le,Te,ne.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){V&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ie,He[0].width,He[0].height,ne.depth);for(let ce=0,se=He.length;ce<se;ce++)if(ge=He[ce],T.format!==Wi)if(le!==null)if(V){if(_e)if(T.layerUpdates.size>0){let Ae=Sh(ge.width,ge.height,T.format,T.type);for(let je of T.layerUpdates){let mt=ge.data.subarray(je*Ae/ge.data.BYTES_PER_ELEMENT,(je+1)*Ae/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,je,ge.width,ge.height,1,le,mt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ge.width,ge.height,ne.depth,le,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Ie,ge.width,ge.height,ne.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ge.width,ge.height,ne.depth,le,Te,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Ie,ge.width,ge.height,ne.depth,0,le,Te,ge.data)}else{V&&he&&t.texStorage2D(i.TEXTURE_2D,Re,Ie,He[0].width,He[0].height);for(let ce=0,se=He.length;ce<se;ce++)ge=He[ce],T.format!==Wi?le!==null?V?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,ge.width,ge.height,le,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Ie,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?_e&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ge.width,ge.height,le,Te,ge.data):t.texImage2D(i.TEXTURE_2D,ce,Ie,ge.width,ge.height,0,le,Te,ge.data)}else if(T.isDataArrayTexture)if(V){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ie,ne.width,ne.height,ne.depth),_e)if(T.layerUpdates.size>0){let ce=Sh(ne.width,ne.height,T.format,T.type);for(let se of T.layerUpdates){let Ae=ne.data.subarray(se*ce/ne.data.BYTES_PER_ELEMENT,(se+1)*ce/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ne.width,ne.height,1,le,Te,Ae)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,le,Te,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,ne.width,ne.height,ne.depth,0,le,Te,ne.data);else if(T.isData3DTexture)V?(he&&t.texStorage3D(i.TEXTURE_3D,Re,Ie,ne.width,ne.height,ne.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,le,Te,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,ne.width,ne.height,ne.depth,0,le,Te,ne.data);else if(T.isFramebufferTexture){if(he)if(V)t.texStorage2D(i.TEXTURE_2D,Re,Ie,ne.width,ne.height);else{let ce=ne.width,se=ne.height;for(let Ae=0;Ae<Re;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Ie,ce,se,0,le,Te,null),ce>>=1,se>>=1}}else if(He.length>0){if(V&&he){let ce=vt(He[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ie,ce.width,ce.height)}for(let ce=0,se=He.length;ce<se;ce++)ge=He[ce],V?_e&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,le,Te,ge):t.texImage2D(i.TEXTURE_2D,ce,Ie,le,Te,ge);T.generateMipmaps=!1}else if(V){if(he){let ce=vt(ne);t.texStorage2D(i.TEXTURE_2D,Re,Ie,ce.width,ce.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Te,ne)}else t.texImage2D(i.TEXTURE_2D,0,Ie,le,Te,ne);g(T)&&p(G),ye.__version=Y.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function te(U,T,I){if(T.image.length!==6)return;let G=xe(U,T),K=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+I);let Y=n.get(K);if(K.version!==Y.__version||G===!0){t.activeTexture(i.TEXTURE0+I);let ye=lt.getPrimaries(lt.workingColorSpace),ee=T.colorSpace===Nn?null:lt.getPrimaries(T.colorSpace),ae=T.colorSpace===Nn||ye===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let be=T.isCompressedTexture||T.image[0].isCompressedTexture,ne=T.image[0]&&T.image[0].isDataTexture,le=[];for(let se=0;se<6;se++)!be&&!ne?le[se]=x(T.image[se],!0,s.maxCubemapSize):le[se]=ne?T.image[se].image:T.image[se],le[se]=wt(T,le[se]);let Te=le[0],Ie=r.convert(T.format,T.colorSpace),ge=r.convert(T.type),He=y(T.internalFormat,Ie,ge,T.colorSpace),V=T.isVideoTexture!==!0,he=Y.__version===void 0||G===!0,_e=K.dataReady,Re=_(T,Te);ie(i.TEXTURE_CUBE_MAP,T);let ce;if(be){V&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,He,Te.width,Te.height);for(let se=0;se<6;se++){ce=le[se].mipmaps;for(let Ae=0;Ae<ce.length;Ae++){let je=ce[Ae];T.format!==Wi?Ie!==null?V?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,0,0,je.width,je.height,Ie,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,He,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,0,0,je.width,je.height,Ie,ge,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae,He,je.width,je.height,0,Ie,ge,je.data)}}}else{if(ce=T.mipmaps,V&&he){ce.length>0&&Re++;let se=vt(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,He,se.width,se.height)}for(let se=0;se<6;se++)if(ne){V?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,le[se].width,le[se].height,Ie,ge,le[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,He,le[se].width,le[se].height,0,Ie,ge,le[se].data);for(let Ae=0;Ae<ce.length;Ae++){let mt=ce[Ae].image[se].image;V?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,0,0,mt.width,mt.height,Ie,ge,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,He,mt.width,mt.height,0,Ie,ge,mt.data)}}else{V?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ie,ge,le[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,He,Ie,ge,le[se]);for(let Ae=0;Ae<ce.length;Ae++){let je=ce[Ae];V?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,0,0,Ie,ge,je.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ae+1,He,Ie,ge,je.image[se])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),Y.__version=K.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function me(U,T,I,G,K,Y){let ye=r.convert(I.format,I.colorSpace),ee=r.convert(I.type),ae=y(I.internalFormat,ye,ee,I.colorSpace),be=n.get(T),ne=n.get(I);if(ne.__renderTarget=T,!be.__hasExternalTextures){let le=Math.max(1,T.width>>Y),Te=Math.max(1,T.height>>Y);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,Y,ae,le,Te,T.depth,0,ye,ee,null):t.texImage2D(K,Y,ae,le,Te,0,ye,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Ce(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,K,ne.__webglTexture,0,ot(T)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,K,ne.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(U,T,I){if(i.bindRenderbuffer(i.RENDERBUFFER,U),T.depthBuffer){let G=T.depthTexture,K=G&&G.isDepthTexture?G.type:null,Y=v(T.stencilBuffer,K),ye=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=ot(T);Ce(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Y,T.width,T.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Y,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Y,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,U)}else{let G=T.textures;for(let K=0;K<G.length;K++){let Y=G[K],ye=r.convert(Y.format,Y.colorSpace),ee=r.convert(Y.type),ae=y(Y.internalFormat,ye,ee,Y.colorSpace),be=ot(T);I&&Ce(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ae,T.width,T.height):Ce(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ae,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(T.depthTexture);G.__renderTarget=T,(!G.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),L(T.depthTexture,0);let K=G.__webglTexture,Y=ot(T);if(T.depthTexture.format===ar)Ce(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(T.depthTexture.format===vr)Ce(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Le(U){let T=n.get(U),I=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let G=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),G){let K=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,G.removeEventListener("dispose",K)};G.addEventListener("dispose",K),T.__depthDisposeCallback=K}T.__boundDepthTexture=G}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");let G=U.texture.mipmaps;G&&G.length>0?oe(T.__webglFramebuffer[0],U):oe(T.__webglFramebuffer,U)}else if(I){T.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[G]),T.__webglDepthbuffer[G]===void 0)T.__webglDepthbuffer[G]=i.createRenderbuffer(),fe(T.__webglDepthbuffer[G],U,!1);else{let K=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}else{let G=U.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),fe(T.__webglDepthbuffer,U,!1);else{let K=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(U,T,I){let G=n.get(U);T!==void 0&&me(G.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Le(U)}function z(U){let T=U.texture,I=n.get(U),G=n.get(T);U.addEventListener("dispose",S);let K=U.textures,Y=U.isWebGLCubeRenderTarget===!0,ye=K.length>1;if(ye||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=T.version,a.memory.textures++),Y){I.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps&&T.mipmaps.length>0){I.__webglFramebuffer[ee]=[];for(let ae=0;ae<T.mipmaps.length;ae++)I.__webglFramebuffer[ee][ae]=i.createFramebuffer()}else I.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){I.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)I.__webglFramebuffer[ee]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(ye)for(let ee=0,ae=K.length;ee<ae;ee++){let be=n.get(K[ee]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&Ce(U)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let ee=0;ee<K.length;ee++){let ae=K[ee];I.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[ee]);let be=r.convert(ae.format,ae.colorSpace),ne=r.convert(ae.type),le=y(ae.internalFormat,be,ne,ae.colorSpace,U.isXRRenderTarget===!0),Te=ot(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,le,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,I.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(I.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),ie(i.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps&&T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)me(I.__webglFramebuffer[ee][ae],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ae);else me(I.__webglFramebuffer[ee],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ee=0,ae=K.length;ee<ae;ee++){let be=K[ee],ne=n.get(be),le=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(le=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,ne.__webglTexture),ie(le,be),me(I.__webglFramebuffer,U,be,i.COLOR_ATTACHMENT0+ee,le,0),g(be)&&p(le)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ee=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,G.__webglTexture),ie(ee,T),T.mipmaps&&T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)me(I.__webglFramebuffer[ae],U,T,i.COLOR_ATTACHMENT0,ee,ae);else me(I.__webglFramebuffer,U,T,i.COLOR_ATTACHMENT0,ee,0);g(T)&&p(ee),t.unbindTexture()}U.depthBuffer&&Le(U)}function Ze(U){let T=U.textures;for(let I=0,G=T.length;I<G;I++){let K=T[I];if(g(K)){let Y=b(U),ye=n.get(K).__webglTexture;t.bindTexture(Y,ye),p(Y),t.unbindTexture()}}}let Ue=[],ke=[];function Se(U){if(U.samples>0){if(Ce(U)===!1){let T=U.textures,I=U.width,G=U.height,K=i.COLOR_BUFFER_BIT,Y=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(U),ee=T.length>1;if(ee)for(let be=0;be<T.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let ae=U.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let be=0;be<T.length;be++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[be]);let ne=n.get(T[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,I,G,0,0,I,G,K,i.NEAREST),c===!0&&(Ue.length=0,ke.length=0,Ue.push(i.COLOR_ATTACHMENT0+be),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ue.push(Y),ke.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ke)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let be=0;be<T.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ye.__webglColorRenderbuffer[be]);let ne=n.get(T[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let T=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ot(U){return Math.min(s.maxSamples,U.samples)}function Ce(U){let T=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qe(U){let T=a.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function wt(U,T){let I=U.colorSpace,G=U.format,K=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||I!==As&&I!==Nn&&(lt.getTransfer(I)===xt?(G!==Wi||K!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),T}function vt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=L,this.setTexture2DArray=A,this.setTexture3D=B,this.setTextureCube=P,this.rebindTextures=Xe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ce}function cb(i,e){function t(n,s=Nn){let r,a=lt.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===uh)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===en)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===Wi)return i.RGBA;if(n===ar)return i.DEPTH_COMPONENT;if(n===vr)return i.DEPTH_STENCIL;if(n===xh)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===vh)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===ua||n===fa||n===pa||n===ma)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===nc||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===oc||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===oc)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===hc||n===dc||n===uc||n===fc||n===pc||n===mc||n===gc||n===xc||n===vc||n===bc||n===yc||n===_c||n===wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_c)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===Tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Ac||n===Rc||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var lb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hb=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ii({vertexShader:lb,fragmentShader:hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends In{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Nh,p={},b=t.getContextAttributes(),y=null,v=null,_=[],w=[],S=new ht,C=null,E=new Vt;E.viewport=new at;let M=new Vt;M.viewport=new at;let k=[E,M],N=new Oo,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=_[X];return te===void 0&&(te=new fr,_[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=_[X];return te===void 0&&(te=new fr,_[X]=te),te.getGripSpace()},this.getHand=function(X){let te=_[X];return te===void 0&&(te=new fr,_[X]=te),te.getHandSpace()};function L(X){let te=w.indexOf(X.inputSource);if(te===-1)return;let me=_[te];me!==void 0&&(me.update(X.inputSource,X.frame,l||a),me.dispatchEvent({type:X.type,data:X.inputSource}))}function A(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",B);for(let X=0;X<_.length;X++){let te=w[X];te!==null&&(w[X]=null,_[X].disconnect(te))}D=null,O=null,g.reset();for(let X in p)delete p[X];e.setRenderTarget(y),f=null,d=null,u=null,s=null,v=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",A),s.addEventListener("inputsourceschange",B),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,fe=null,oe=null;b.depth&&(oe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=b.stencil?vr:ar,fe=b.stencil?xr:en);let Le={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Qt(d.textureWidth,d.textureHeight,{format:Wi,type:oi,depthTexture:new cs(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Qt(f.framebufferWidth,f.framebufferHeight,{format:Wi,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(X){for(let te=0;te<X.removed.length;te++){let me=X.removed[te],fe=w.indexOf(me);fe>=0&&(w[fe]=null,_[fe].disconnect(me))}for(let te=0;te<X.added.length;te++){let me=X.added[te],fe=w.indexOf(me);if(fe===-1){for(let Le=0;Le<_.length;Le++)if(Le>=w.length){w.push(me),fe=Le;break}else if(w[Le]===null){w[Le]=me,fe=Le;break}if(fe===-1)break}let oe=_[fe];oe&&oe.connect(me)}}let P=new j,F=new j;function H(X,te,me){P.setFromMatrixPosition(te.matrixWorld),F.setFromMatrixPosition(me.matrixWorld);let fe=P.distanceTo(F),oe=te.projectionMatrix.elements,Le=me.projectionMatrix.elements,Xe=oe[14]/(oe[10]-1),z=oe[14]/(oe[10]+1),Ze=(oe[9]+1)/oe[5],Ue=(oe[9]-1)/oe[5],ke=(oe[8]-1)/oe[0],Se=(Le[8]+1)/Le[0],ot=Xe*ke,Ce=Xe*Se,qe=fe/(-ke+Se),wt=qe*-ke;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(wt),X.translateZ(qe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),oe[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let vt=Xe+qe,U=z+qe,T=ot-wt,I=Ce+(fe-wt),G=Ze*z/U*vt,K=Ue*z/U*vt;X.projectionMatrix.makePerspective(T,I,G,K,vt,U),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function $(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let te=X.near,me=X.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(me=g.depthFar)),N.near=M.near=E.near=te,N.far=M.far=E.far=me,(D!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,O=N.far),N.layers.mask=X.layers.mask|6,E.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let fe=X.parent,oe=N.cameras;$(N,fe);for(let Le=0;Le<oe.length;Le++)$(oe[Le],fe);oe.length===2?H(N,E,M):N.projectionMatrix.copy(E.projectionMatrix),ie(X,N,fe)};function ie(X,te,me){me===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(me.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=yo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(X){return p[X]};let xe=null;function ve(X,te){if(h=te.getViewerPose(l||a),m=te,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let fe=!1;me.length!==N.cameras.length&&(N.cameras.length=0,fe=!0);for(let z=0;z<me.length;z++){let Ze=me[z],Ue=null;if(f!==null)Ue=f.getViewport(Ze);else{let Se=u.getViewSubImage(d,Ze);Ue=Se.viewport,z===0&&(e.setRenderTargetTextures(v,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(v))}let ke=k[z];ke===void 0&&(ke=new Vt,ke.layers.enable(z),ke.viewport=new at,k[z]=ke),ke.matrix.fromArray(Ze.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ze.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),z===0&&(N.matrix.copy(ke.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),fe===!0&&N.cameras.push(ke)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let z=u.getDepthInformation(me[0]);z&&z.isValid&&z.texture&&g.init(z,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let z=0;z<me.length;z++){let Ze=me[z].camera;if(Ze){let Ue=p[Ze];Ue||(Ue=new oa,p[Ze]=Ue);let ke=u.getCameraImage(Ze);Ue.sourceTexture=ke}}}}for(let me=0;me<_.length;me++){let fe=w[me],oe=_[me];fe!==null&&oe!==void 0&&oe.update(fe,te,l||a)}xe&&xe(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}let pe=new Bf;pe.setAnimationLoop(ve),this.setAnimationLoop=function(X){xe=X},this.dispose=function(){}}},Ls=new ln,db=new ft;function ub(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,_h(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,b,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ei&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ei&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),y=b.envMap,v=b.envMapRotation;y&&(g.envMap.value=y,Ls.copy(v),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),g.envMapRotation.value.setFromMatrix4(db.makeRotationFromEuler(Ls)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ei&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let v=y.program;n.uniformBlockBinding(b,v)}function l(b,y){let v=s[b.id];v===void 0&&(m(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));let _=y.program;n.updateUBOMapping(b,_);let w=e.render.frame;r[b.id]!==w&&(d(b),r[b.id]=w)}function h(b){let y=u();b.__bindingPointIndex=y;let v=i.createBuffer(),_=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let y=s[b.id],v=b.uniforms,_=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,S=v.length;w<S;w++){let C=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,M=C.length;E<M;E++){let k=C[E];if(f(k,w,E,_)===!0){let N=k.__offset,D=Array.isArray(k.value)?k.value:[k.value],O=0;for(let L=0;L<D.length;L++){let A=D[L],B=x(A);typeof A=="number"||typeof A=="boolean"?(k.__data[0]=A,i.bufferSubData(i.UNIFORM_BUFFER,N+O,k.__data)):A.isMatrix3?(k.__data[0]=A.elements[0],k.__data[1]=A.elements[1],k.__data[2]=A.elements[2],k.__data[3]=0,k.__data[4]=A.elements[3],k.__data[5]=A.elements[4],k.__data[6]=A.elements[5],k.__data[7]=0,k.__data[8]=A.elements[6],k.__data[9]=A.elements[7],k.__data[10]=A.elements[8],k.__data[11]=0):(A.toArray(k.__data,O),O+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,y,v,_){let w=b.value,S=y+"_"+v;if(_[S]===void 0)return typeof w=="number"||typeof w=="boolean"?_[S]=w:_[S]=w.clone(),!0;{let C=_[S];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return _[S]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function m(b){let y=b.uniforms,v=0,_=16;for(let S=0,C=y.length;S<C;S++){let E=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,k=E.length;M<k;M++){let N=E[M],D=Array.isArray(N.value)?N.value:[N.value];for(let O=0,L=D.length;O<L;O++){let A=D[O],B=x(A),P=v%_,F=P%B.boundary,H=P+F;v+=F,H!==0&&_-H<B.storage&&(v+=_-H),N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=B.storage}}}let w=v%_;return w>0&&(v+=_-w),b.__size=v,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){let y=b.target;y.removeEventListener("dispose",g);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Lc=class{constructor(e={}){let{canvas:t=uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,_=!1;this._outputColorSpace=ki;let w=0,S=0,C=null,E=-1,M=null,k=new at,N=new at,D=null,O=new st(0),L=0,A=t.width,B=t.height,P=1,F=null,H=null,$=new at(0,0,A,B),ie=new at(0,0,A,B),xe=!1,ve=new sa,pe=!1,X=!1,te=new ft,me=new j,fe=new at,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Xe(){return C===null?P:1}let z=n;function Ze(R,W){return t.getContext(R,W)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ce,!1),z===null){let W="webgl2";if(z=Ze(W,R),z===null)throw Ze(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ue,ke,Se,ot,Ce,qe,wt,vt,U,T,I,G,K,Y,ye,ee,ae,be,ne,le,Te,Ie,ge,He;function V(){Ue=new Pv(z),Ue.init(),Ie=new cb(z,Ue),ke=new Sv(z,Ue,e,Ie),Se=new ab(z,Ue),ke.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),ot=new Lv(z),Ce=new X1,qe=new ob(z,Ue,Se,Ce,ke,Ie,ot),wt=new Ev(v),vt=new kv(v),U=new Bg(z),ge=new wv(z,U),T=new Iv(z,U,ot,ge),I=new Uv(z,T,U,ot),ne=new Fv(z,ke,qe),ee=new Tv(Ce),G=new j1(v,wt,vt,Ue,ke,ge,ee),K=new ub(v,Ce),Y=new Y1,ye=new tb(Ue),be=new _v(v,wt,vt,Se,I,f,c),ae=new sb(v,I,ke),He=new fb(z,ot,ke,Se),le=new Mv(z,Ue,ot),Te=new Dv(z,Ue,ot),ot.programs=G.programs,v.capabilities=ke,v.extensions=Ue,v.properties=Ce,v.renderLists=Y,v.shadowMap=ae,v.state=Se,v.info=ot}V();let he=new zh(v,z);this.xr=he,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=Ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(R){R!==void 0&&(P=R,this.setSize(A,B,!1))},this.getSize=function(R){return R.set(A,B)},this.setSize=function(R,W,J=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=R,B=W,t.width=Math.floor(R*P),t.height=Math.floor(W*P),J===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(A*P,B*P).floor()},this.setDrawingBufferSize=function(R,W,J){A=R,B=W,P=J,t.width=Math.floor(R*J),t.height=Math.floor(W*J),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(k)},this.getViewport=function(R){return R.copy($)},this.setViewport=function(R,W,J,Z){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,W,J,Z),Se.viewport(k.copy($).multiplyScalar(P).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,W,J,Z){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,W,J,Z),Se.scissor(N.copy(ie).multiplyScalar(P).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(R){Se.setScissorTest(xe=R)},this.setOpaqueSort=function(R){F=R},this.setTransparentSort=function(R){H=R},this.getClearColor=function(R){return R.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,J=!0){let Z=0;if(R){let q=!1;if(C!==null){let de=C.texture.format;q=de===tc||de===ec||de===Qo}if(q){let de=C.texture.type,Ee=de===oi||de===en||de===gr||de===xr||de===Jo||de===Zo,De=be.getClearColor(),Pe=be.getClearAlpha(),Ge=De.r,We=De.g,ze=De.b;Ee?(m[0]=Ge,m[1]=We,m[2]=ze,m[3]=Pe,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=Ge,x[1]=We,x[2]=ze,x[3]=Pe,z.clearBufferiv(z.COLOR,0,x))}else Z|=z.COLOR_BUFFER_BIT}W&&(Z|=z.DEPTH_BUFFER_BIT),J&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),be.dispose(),Y.dispose(),ye.dispose(),Ce.dispose(),wt.dispose(),vt.dispose(),I.dispose(),ge.dispose(),He.dispose(),G.dispose(),he.dispose(),he.removeEventListener("sessionstart",Fe),he.removeEventListener("sessionend",tt),gt.stop()};function _e(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let R=ot.autoReset,W=ae.enabled,J=ae.autoUpdate,Z=ae.needsUpdate,q=ae.type;V(),ot.autoReset=R,ae.enabled=W,ae.autoUpdate=J,ae.needsUpdate=Z,ae.type=q}function ce(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function se(R){let W=R.target;W.removeEventListener("dispose",se),Ae(W)}function Ae(R){je(R),Ce.remove(R)}function je(R){let W=Ce.get(R).programs;W!==void 0&&(W.forEach(function(J){G.releaseProgram(J)}),R.isShaderMaterial&&G.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,J,Z,q,de){W===null&&(W=oe);let Ee=q.isMesh&&q.matrixWorld.determinant()<0,De=nl(R,W,J,Z,q);Se.setMaterial(Z,Ee);let Pe=J.index,Ge=1;if(Z.wireframe===!0){if(Pe=T.getWireframeAttribute(J),Pe===void 0)return;Ge=2}let We=J.drawRange,ze=J.attributes.position,it=We.start*Ge,bt=(We.start+We.count)*Ge;de!==null&&(it=Math.max(it,de.start*Ge),bt=Math.min(bt,(de.start+de.count)*Ge)),Pe!==null?(it=Math.max(it,0),bt=Math.min(bt,Pe.count)):ze!=null&&(it=Math.max(it,0),bt=Math.min(bt,ze.count));let Dt=bt-it;if(Dt<0||Dt===1/0)return;ge.setup(q,Z,De,J,Pe);let Tt,yt=le;if(Pe!==null&&(Tt=U.get(Pe),yt=Te,yt.setIndex(Tt)),q.isMesh)Z.wireframe===!0?(Se.setLineWidth(Z.wireframeLinewidth*Xe()),yt.setMode(z.LINES)):yt.setMode(z.TRIANGLES);else if(q.isLine){let Ve=Z.linewidth;Ve===void 0&&(Ve=1),Se.setLineWidth(Ve*Xe()),q.isLineSegments?yt.setMode(z.LINES):q.isLineLoop?yt.setMode(z.LINE_LOOP):yt.setMode(z.LINE_STRIP)}else q.isPoints?yt.setMode(z.POINTS):q.isSprite&&yt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))yt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ve=q._multiDrawStarts,kt=q._multiDrawCounts,dt=q._multiDrawCount,Ti=Pe?U.get(Pe).bytesPerElement:1,Vs=Ce.get(Z).currentProgram.getUniforms();for(let Ei=0;Ei<dt;Ei++)Vs.setValue(z,"_gl_DrawID",Ei),yt.render(Ve[Ei]/Ti,kt[Ei])}else if(q.isInstancedMesh)yt.renderInstances(it,Dt,q.count);else if(J.isInstancedBufferGeometry){let Ve=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,kt=Math.min(J.instanceCount,Ve);yt.renderInstances(it,Dt,kt)}else yt.render(it,Dt)};function mt(R,W,J){R.transparent===!0&&R.side===Gt&&R.forceSinglePass===!1?(R.side=ei,R.needsUpdate=!0,ji(R,W,J),R.side=Gi,R.needsUpdate=!0,ji(R,W,J),R.side=Gt):ji(R,W,J)}this.compile=function(R,W,J=null){J===null&&(J=R),p=ye.get(J),p.init(W),y.push(p),J.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),R!==J&&R.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let Z=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let de=q.material;if(de)if(Array.isArray(de))for(let Ee=0;Ee<de.length;Ee++){let De=de[Ee];mt(De,J,q),Z.add(De)}else mt(de,J,q),Z.add(de)}),p=y.pop(),Z},this.compileAsync=function(R,W,J=null){let Z=this.compile(R,W,J);return new Promise(q=>{function de(){if(Z.forEach(function(Ee){Ce.get(Ee).currentProgram.isReady()&&Z.delete(Ee)}),Z.size===0){q(R);return}setTimeout(de,10)}Ue.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let ct=null;function we(R){ct&&ct(R)}function Fe(){gt.stop()}function tt(){gt.start()}let gt=new Bf;gt.setAnimationLoop(we),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(R){ct=R,he.setAnimationLoop(R),R===null?gt.stop():gt.start()},he.addEventListener("sessionstart",Fe),he.addEventListener("sessionend",tt),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(W),W=he.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,W,C),p=ye.get(R,y.length),p.init(W),y.push(p),te.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ve.setFromProjectionMatrix(te,Zi,W.reversedDepth),X=this.localClippingEnabled,pe=ee.init(this.clippingPlanes,X),g=Y.get(R,b.length),g.init(),b.push(g),he.enabled===!0&&he.isPresenting===!0){let de=v.xr.getDepthSensingMesh();de!==null&&Yt(de,W,-1/0,v.sortObjects)}Yt(R,W,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(F,H),Le=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Le&&be.addToRenderList(g,R),this.info.render.frame++,pe===!0&&ee.beginShadows();let J=p.state.shadowsArray;ae.render(J,R,W),pe===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,q=g.transmissive;if(p.setupLights(),W.isArrayCamera){let de=W.cameras;if(q.length>0)for(let Ee=0,De=de.length;Ee<De;Ee++){let Pe=de[Ee];ii(Z,q,R,Pe)}Le&&be.render(R);for(let Ee=0,De=de.length;Ee<De;Ee++){let Pe=de[Ee];ui(g,R,Pe,Pe.viewport)}}else q.length>0&&ii(Z,q,R,W),Le&&be.render(R),ui(g,R,W);C!==null&&S===0&&(qe.updateMultisampleRenderTarget(C),qe.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(v,R,W),ge.resetDefaultState(),E=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],pe===!0&&ee.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Yt(R,W,J,Z){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ve.intersectsSprite(R)){Z&&fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(te);let Ee=I.update(R),De=R.material;De.visible&&g.push(R,Ee,De,J,fe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ve.intersectsObject(R))){let Ee=I.update(R),De=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),fe.copy(R.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),fe.copy(Ee.boundingSphere.center)),fe.applyMatrix4(R.matrixWorld).applyMatrix4(te)),Array.isArray(De)){let Pe=Ee.groups;for(let Ge=0,We=Pe.length;Ge<We;Ge++){let ze=Pe[Ge],it=De[ze.materialIndex];it&&it.visible&&g.push(R,Ee,it,J,fe.z,ze)}}else De.visible&&g.push(R,Ee,De,J,fe.z,null)}}let de=R.children;for(let Ee=0,De=de.length;Ee<De;Ee++)Yt(de[Ee],W,J,Z)}function ui(R,W,J,Z){let q=R.opaque,de=R.transmissive,Ee=R.transparent;p.setupLightsView(J),pe===!0&&ee.setGlobalState(v.clippingPlanes,J),Z&&Se.viewport(k.copy(Z)),q.length>0&&Xt(q,W,J),de.length>0&&Xt(de,W,J),Ee.length>0&&Xt(Ee,W,J),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ii(R,W,J,Z){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Qt(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Hi:oi,minFilter:dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let de=p.state.transmissionRenderTarget[Z.id],Ee=Z.viewport||k;de.setSize(Ee.z*v.transmissionResolutionScale,Ee.w*v.transmissionResolutionScale);let De=v.getRenderTarget(),Pe=v.getActiveCubeFace(),Ge=v.getActiveMipmapLevel();v.setRenderTarget(de),v.getClearColor(O),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),Le&&be.render(J);let We=v.toneMapping;v.toneMapping=Un;let ze=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),pe===!0&&ee.setGlobalState(v.clippingPlanes,Z),Xt(R,J,Z),qe.updateMultisampleRenderTarget(de),qe.updateRenderTargetMipmap(de),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let bt=0,Dt=W.length;bt<Dt;bt++){let Tt=W[bt],yt=Tt.object,Ve=Tt.geometry,kt=Tt.material,dt=Tt.group;if(kt.side===Gt&&yt.layers.test(Z.layers)){let Ti=kt.side;kt.side=ei,kt.needsUpdate=!0,Xn(yt,J,Z,Ve,kt,dt),kt.side=Ti,kt.needsUpdate=!0,it=!0}}it===!0&&(qe.updateMultisampleRenderTarget(de),qe.updateRenderTargetMipmap(de))}v.setRenderTarget(De,Pe,Ge),v.setClearColor(O,L),ze!==void 0&&(Z.viewport=ze),v.toneMapping=We}function Xt(R,W,J){let Z=W.isScene===!0?W.overrideMaterial:null;for(let q=0,de=R.length;q<de;q++){let Ee=R[q],De=Ee.object,Pe=Ee.geometry,Ge=Ee.group,We=Ee.material;We.allowOverride===!0&&Z!==null&&(We=Z),De.layers.test(J.layers)&&Xn(De,W,J,Pe,We,Ge)}}function Xn(R,W,J,Z,q,de){R.onBeforeRender(v,W,J,Z,q,de),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(v,W,J,Z,R,de),q.transparent===!0&&q.side===Gt&&q.forceSinglePass===!1?(q.side=ei,q.needsUpdate=!0,v.renderBufferDirect(J,W,Z,q,R,de),q.side=Gi,q.needsUpdate=!0,v.renderBufferDirect(J,W,Z,q,R,de),q.side=Gt):v.renderBufferDirect(J,W,Z,q,R,de),R.onAfterRender(v,W,J,Z,q,de)}function ji(R,W,J){W.isScene!==!0&&(W=oe);let Z=Ce.get(R),q=p.state.lights,de=p.state.shadowsArray,Ee=q.state.version,De=G.getParameters(R,q.state,de,W,J),Pe=G.getProgramCacheKey(De),Ge=Z.programs;Z.environment=R.isMeshStandardMaterial?W.environment:null,Z.fog=W.fog,Z.envMap=(R.isMeshStandardMaterial?vt:wt).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",se),Ge=new Map,Z.programs=Ge);let We=Ge.get(Pe);if(We!==void 0){if(Z.currentProgram===We&&Z.lightsStateVersion===Ee)return Bs(R,De),We}else De.uniforms=G.getUniforms(R),R.onBeforeCompile(De,v),We=G.acquireProgram(De,Pe),Ge.set(Pe,We),Z.uniforms=De.uniforms;let ze=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=ee.uniform),Bs(R,De),Z.needsLights=rl(R),Z.lightsStateVersion=Ee,Z.needsLights&&(ze.ambientLightColor.value=q.state.ambient,ze.lightProbe.value=q.state.probe,ze.directionalLights.value=q.state.directional,ze.directionalLightShadows.value=q.state.directionalShadow,ze.spotLights.value=q.state.spot,ze.spotLightShadows.value=q.state.spotShadow,ze.rectAreaLights.value=q.state.rectArea,ze.ltc_1.value=q.state.rectAreaLTC1,ze.ltc_2.value=q.state.rectAreaLTC2,ze.pointLights.value=q.state.point,ze.pointLightShadows.value=q.state.pointShadow,ze.hemisphereLights.value=q.state.hemi,ze.directionalShadowMap.value=q.state.directionalShadowMap,ze.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ze.spotShadowMap.value=q.state.spotShadowMap,ze.spotLightMatrix.value=q.state.spotLightMatrix,ze.spotLightMap.value=q.state.spotLightMap,ze.pointShadowMap.value=q.state.pointShadowMap,ze.pointShadowMatrix.value=q.state.pointShadowMatrix),Z.currentProgram=We,Z.uniformsList=null,We}function Fr(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Mr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Bs(R,W){let J=Ce.get(R);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function nl(R,W,J,Z,q){W.isScene!==!0&&(W=oe),qe.resetTextureUnits();let de=W.fog,Ee=Z.isMeshStandardMaterial?W.environment:null,De=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:As,Pe=(Z.isMeshStandardMaterial?vt:wt).get(Z.envMap||Ee),Ge=Z.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,We=!!J.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ze=!!J.morphAttributes.position,it=!!J.morphAttributes.normal,bt=!!J.morphAttributes.color,Dt=Un;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Dt=v.toneMapping);let Tt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,yt=Tt!==void 0?Tt.length:0,Ve=Ce.get(Z),kt=p.state.lights;if(pe===!0&&(X===!0||R!==M)){let fi=R===M&&Z.id===E;ee.setState(Z,R,fi)}let dt=!1;Z.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==kt.state.version||Ve.outputColorSpace!==De||q.isBatchedMesh&&Ve.batching===!1||!q.isBatchedMesh&&Ve.batching===!0||q.isBatchedMesh&&Ve.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ve.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ve.instancing===!1||!q.isInstancedMesh&&Ve.instancing===!0||q.isSkinnedMesh&&Ve.skinning===!1||!q.isSkinnedMesh&&Ve.skinning===!0||q.isInstancedMesh&&Ve.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ve.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ve.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ve.instancingMorph===!1&&q.morphTexture!==null||Ve.envMap!==Pe||Z.fog===!0&&Ve.fog!==de||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ee.numPlanes||Ve.numIntersection!==ee.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==We||Ve.morphTargets!==ze||Ve.morphNormals!==it||Ve.morphColors!==bt||Ve.toneMapping!==Dt||Ve.morphTargetsCount!==yt)&&(dt=!0):(dt=!0,Ve.__version=Z.version);let Ti=Ve.currentProgram;dt===!0&&(Ti=ji(Z,W,q));let Vs=!1,Ei=!1,Ur=!1,Pt=Ti.getUniforms(),Li=Ve.uniforms;if(Se.useProgram(Ti.program)&&(Vs=!0,Ei=!0,Ur=!0),Z.id!==E&&(E=Z.id,Ei=!0),Vs||M!==R){Se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pt.setValue(z,"projectionMatrix",R.projectionMatrix),Pt.setValue(z,"viewMatrix",R.matrixWorldInverse);let xi=Pt.map.cameraPosition;xi!==void 0&&xi.setValue(z,me.setFromMatrixPosition(R.matrixWorld)),ke.logarithmicDepthBuffer&&Pt.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Pt.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Ei=!0,Ur=!0)}if(q.isSkinnedMesh){Pt.setOptional(z,q,"bindMatrix"),Pt.setOptional(z,q,"bindMatrixInverse");let fi=q.skeleton;fi&&(fi.boneTexture===null&&fi.computeBoneTexture(),Pt.setValue(z,"boneTexture",fi.boneTexture,qe))}q.isBatchedMesh&&(Pt.setOptional(z,q,"batchingTexture"),Pt.setValue(z,"batchingTexture",q._matricesTexture,qe),Pt.setOptional(z,q,"batchingIdTexture"),Pt.setValue(z,"batchingIdTexture",q._indirectTexture,qe),Pt.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&Pt.setValue(z,"batchingColorTexture",q._colorsTexture,qe));let Fi=J.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&ne.update(q,J,Ti),(Ei||Ve.receiveShadow!==q.receiveShadow)&&(Ve.receiveShadow=q.receiveShadow,Pt.setValue(z,"receiveShadow",q.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Li.envMap.value=Pe,Li.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&W.environment!==null&&(Li.envMapIntensity.value=W.environmentIntensity),Ei&&(Pt.setValue(z,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&sl(Li,Ur),de&&Z.fog===!0&&K.refreshFogUniforms(Li,de),K.refreshMaterialUniforms(Li,Z,P,B,p.state.transmissionRenderTarget[R.id]),Mr.upload(z,Fr(Ve),Li,qe)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Mr.upload(z,Fr(Ve),Li,qe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Pt.setValue(z,"center",q.center),Pt.setValue(z,"modelViewMatrix",q.modelViewMatrix),Pt.setValue(z,"normalMatrix",q.normalMatrix),Pt.setValue(z,"modelMatrix",q.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let fi=Z.uniformsGroups;for(let xi=0,cl=fi.length;xi<cl;xi++){let gs=fi[xi];He.update(gs,Ti),He.bind(gs,Ti)}}return Ti}function sl(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function rl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,W,J){let Z=Ce.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ce.get(R.texture).__webglTexture=W,Ce.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:J,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let J=Ce.get(R);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};let al=z.createFramebuffer();this.setRenderTarget=function(R,W=0,J=0){C=R,w=W,S=J;let Z=!0,q=null,de=!1,Ee=!1;if(R){let Pe=Ce.get(R);if(Pe.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(z.FRAMEBUFFER,null),Z=!1;else if(Pe.__webglFramebuffer===void 0)qe.setupRenderTarget(R);else if(Pe.__hasExternalTextures)qe.rebindTextures(R,Ce.get(R.texture).__webglTexture,Ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ze=R.depthTexture;if(Pe.__boundDepthTexture!==ze){if(ze!==null&&Ce.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(R)}}let Ge=R.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ee=!0);let We=Ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(We[W])?q=We[W][J]:q=We[W],de=!0):R.samples>0&&qe.useMultisampledRTT(R)===!1?q=Ce.get(R).__webglMultisampledFramebuffer:Array.isArray(We)?q=We[J]:q=We,k.copy(R.viewport),N.copy(R.scissor),D=R.scissorTest}else k.copy($).multiplyScalar(P).floor(),N.copy(ie).multiplyScalar(P).floor(),D=xe;if(J!==0&&(q=al),Se.bindFramebuffer(z.FRAMEBUFFER,q)&&Z&&Se.drawBuffers(R,q),Se.viewport(k),Se.scissor(N),Se.setScissorTest(D),de){let Pe=Ce.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pe.__webglTexture,J)}else if(Ee){let Pe=W;for(let Ge=0;Ge<R.textures.length;Ge++){let We=Ce.get(R.textures[Ge]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ge,We.__webglTexture,J,Pe)}}else if(R!==null&&J!==0){let Pe=Ce.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pe.__webglTexture,J)}E=-1},this.readRenderTargetPixels=function(R,W,J,Z,q,de,Ee,De=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe){Se.bindFramebuffer(z.FRAMEBUFFER,Pe);try{let Ge=R.textures[De],We=Ge.format,ze=Ge.type;if(!ke.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-Z&&J>=0&&J<=R.height-q&&(R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(W,J,Z,q,Ie.convert(We),Ie.convert(ze),de))}finally{let Ge=C!==null?Ce.get(C).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,W,J,Z,q,de,Ee,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe)if(W>=0&&W<=R.width-Z&&J>=0&&J<=R.height-q){Se.bindFramebuffer(z.FRAMEBUFFER,Pe);let Ge=R.textures[De],We=Ge.format,ze=Ge.type;if(!ke.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,it),z.bufferData(z.PIXEL_PACK_BUFFER,de.byteLength,z.STREAM_READ),R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(W,J,Z,q,Ie.convert(We),Ie.convert(ze),0);let bt=C!==null?Ce.get(C).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,bt);let Dt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ff(z,Dt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,it),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,de),z.deleteBuffer(it),z.deleteSync(Dt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,J=0){let Z=Math.pow(2,-J),q=Math.floor(R.image.width*Z),de=Math.floor(R.image.height*Z),Ee=W!==null?W.x:0,De=W!==null?W.y:0;qe.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ee,De,q,de),Se.unbindTexture()};let ol=z.createFramebuffer(),ym=z.createFramebuffer();this.copyTextureToTexture=function(R,W,J=null,Z=null,q=0,de=null){de===null&&(q!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=q,q=0):de=0);let Ee,De,Pe,Ge,We,ze,it,bt,Dt,Tt=R.isCompressedTexture?R.mipmaps[de]:R.image;if(J!==null)Ee=J.max.x-J.min.x,De=J.max.y-J.min.y,Pe=J.isBox3?J.max.z-J.min.z:1,Ge=J.min.x,We=J.min.y,ze=J.isBox3?J.min.z:0;else{let Fi=Math.pow(2,-q);Ee=Math.floor(Tt.width*Fi),De=Math.floor(Tt.height*Fi),R.isDataArrayTexture?Pe=Tt.depth:R.isData3DTexture?Pe=Math.floor(Tt.depth*Fi):Pe=1,Ge=0,We=0,ze=0}Z!==null?(it=Z.x,bt=Z.y,Dt=Z.z):(it=0,bt=0,Dt=0);let yt=Ie.convert(W.format),Ve=Ie.convert(W.type),kt;W.isData3DTexture?(qe.setTexture3D(W,0),kt=z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(qe.setTexture2DArray(W,0),kt=z.TEXTURE_2D_ARRAY):(qe.setTexture2D(W,0),kt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);let dt=z.getParameter(z.UNPACK_ROW_LENGTH),Ti=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Vs=z.getParameter(z.UNPACK_SKIP_PIXELS),Ei=z.getParameter(z.UNPACK_SKIP_ROWS),Ur=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Tt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Tt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ge),z.pixelStorei(z.UNPACK_SKIP_ROWS,We),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ze);let Pt=R.isDataArrayTexture||R.isData3DTexture,Li=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Fi=Ce.get(R),fi=Ce.get(W),xi=Ce.get(Fi.__renderTarget),cl=Ce.get(fi.__renderTarget);Se.bindFramebuffer(z.READ_FRAMEBUFFER,xi.__webglFramebuffer),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,cl.__webglFramebuffer);for(let gs=0;gs<Pe;gs++)Pt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.get(R).__webglTexture,q,ze+gs),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ce.get(W).__webglTexture,de,Dt+gs)),z.blitFramebuffer(Ge,We,Ee,De,it,bt,Ee,De,z.DEPTH_BUFFER_BIT,z.NEAREST);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Ce.has(R)){let Fi=Ce.get(R),fi=Ce.get(W);Se.bindFramebuffer(z.READ_FRAMEBUFFER,ol),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,ym);for(let xi=0;xi<Pe;xi++)Pt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fi.__webglTexture,q,ze+xi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Fi.__webglTexture,q),Li?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fi.__webglTexture,de,Dt+xi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fi.__webglTexture,de),q!==0?z.blitFramebuffer(Ge,We,Ee,De,it,bt,Ee,De,z.COLOR_BUFFER_BIT,z.NEAREST):Li?z.copyTexSubImage3D(kt,de,it,bt,Dt+xi,Ge,We,Ee,De):z.copyTexSubImage2D(kt,de,it,bt,Ge,We,Ee,De);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Li?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(kt,de,it,bt,Dt,Ee,De,Pe,yt,Ve,Tt.data):W.isCompressedArrayTexture?z.compressedTexSubImage3D(kt,de,it,bt,Dt,Ee,De,Pe,yt,Tt.data):z.texSubImage3D(kt,de,it,bt,Dt,Ee,De,Pe,yt,Ve,Tt):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,de,it,bt,Ee,De,yt,Ve,Tt.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,de,it,bt,Tt.width,Tt.height,yt,Tt.data):z.texSubImage2D(z.TEXTURE_2D,de,it,bt,Ee,De,yt,Ve,Tt);z.pixelStorei(z.UNPACK_ROW_LENGTH,dt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ti),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Vs),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ei),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ur),de===0&&W.generateMipmaps&&z.generateMipmap(kt),Se.unbindTexture()},this.initRenderTarget=function(R){Ce.get(R).__webglFramebuffer===void 0&&qe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qe.setTextureCube(R,0):R.isData3DTexture?qe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qe.setTexture2DArray(R,0):qe.setTexture2D(R,0),Se.unbindTexture()},this.resetState=function(){w=0,S=0,C=null,Se.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var fs=i=>new URL("./rush/"+i,import.meta.url).href,Be=(i,e,t)=>Math.min(t,Math.max(i,e)),Mt=(i,e,t)=>i+(e-i)*t,$e=(i,e,t)=>(t=Be((t-i)/(e-i),0,1),t*t*(3-2*t));function li(i=1067){return()=>(i=Math.imul(i,1664525)+1013904223|0,(i>>>0)/4294967296)}var ue=(i=0,e=0,t=0)=>new j(i,e,t),re=i=>({value:i}),pb=[{sun:[-.29,.245],warm:[3.15,2.08,1.28],fill:[.5,.65,.9],haze:[.64,.77,.94],density:.00156,uv:[.59937,.48145],exp:.95,wet:.28,night:0},{sun:[.59,.374],warm:[3.9,2.88,1.89],fill:[.57,.61,.77],haze:[.92,.58,.35],density:.00175,uv:[.59985,.46631],exp:.87,wet:.07,night:0},{sun:[-.76,.44],warm:[.28,.39,.66],fill:[.2,.26,.56],haze:[.066,.118,.24],density:.00183,uv:[.504,.44],exp:1.04,wet:.94,night:1},{sun:[.33,.195],warm:[3.16,1.13,.46],fill:[.59,.43,.65],haze:[.51,.227,.157],density:.00194,uv:[.631,.466],exp:.88,wet:.49,night:.24}];function qf(){return{axles:re(Array.from({length:6},()=>new at)),carsOnRoad:re(Array.from({length:6},()=>new at)),rearView:re(null),rearReady:re(0),reduced:re(0),landMap:re(null),landMatrix:re(new ft),landStep:re(0),showcase:re(0),station:re(0),across:re(0),dashMap:re(null),startLight:re(0),skyTex:re(null),shadeMap:re(null),shadeMatrix:re(new ft),invMap:re(0),shadowAmount:re(1),sun:re(ue()),sunlight:re(ue()),skylight:re(ue()),haze:re(ue()),density:re(0),skyTurn:re(0),skyTilt:re(0),sunCenter:re(0),region:re(0),wet:re(0),night:re(0),lightClock:re(0),localEnv:re(null),isProbe:re(0),haveEnv:re(0),quality:re(1),focusP:re(ue()),focusF:re(ue()),focusR:re(ue()),focusH:re(0),braking:re(0),speed:re(0)}}function jf(i,e,t){let n=e.world,s=pb[n],r=s.sun[0]+[0,.62,-.48][e.level],a=s.sun[1]+[0,.08,-.027][e.level];return i.skyTex.value=t,i.sun.value.set(Math.sin(r)*Math.cos(a),Math.sin(a),-Math.cos(r)*Math.cos(a)),i.sunlight.value.fromArray(s.warm),i.skylight.value.fromArray(s.fill),i.haze.value.fromArray(s.haze),i.density.value=s.density,i.skyTurn.value=s.uv[0]-r/(2*Math.PI),i.skyTilt.value=n===2?-.004:s.uv[1]-.5+a/Math.PI,i.sunCenter.value=s.uv[0],i.region.value=n,i.night.value=s.night,i.wet.value=s.wet,s}function Qe(i,e,t,n={},s={}){return new Ii({uniforms:{...i,...n},vertexShader:e,fragmentShader:t,side:Gt,...s})}function et(i,e,t,n=!0,s=!0,r=0){let a=new zt(e,t);return n&&a.layers.enable(1),s&&a.layers.enable(2),r&&a.layers.enable(r),i.add(a),a}var It=`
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
`,mb=`varying vec3 dir;
 void main(){
  dir=position;
  vec4 c=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=c.xyww;
 }`,gb=It+`varying vec3 dir;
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
 }`;function Xf(i,e){let t=Qe(e,mb,gb,{},{side:ei,depthWrite:!1,depthTest:!0}),n=et(i,new os(2,2,2),t,!1,!0);return n.frustumCulled=!1,n.renderOrder=8,n}function $f(i,e,t=!0){return new Promise((n,s)=>{let r=new la().load(fs(i),()=>{r.flipY=!1,t&&(r.wrapS=r.wrapT=rr),i.startsWith("sky")&&(r.wrapT=on),r.anisotropy=i.startsWith("sky")?1:Math.min(8,e.capabilities.getMaxAnisotropy()),r.needsUpdate=!0,n(r)},void 0,()=>s(Error("Missing texture "+i)))})}function Yf(i,e=new Set){let t=new Set;i.traverse(n=>{for(let s of[n.geometry,...[n.material].flat()])s&&!e.has(s)&&!t.has(s)&&(s.dispose(),t.add(s))}),i.removeFromParent()}var{sin:pn,cos:va,abs:Kf,min:xb,max:SM}=Math,Jf=new ft,vb=ue(),Zf=ue(),bb=ue(),Ne=ue(0,1,0),Uc=i=>i.total+111;function Bh(i,e){let t=i.world,n=e+95*i.level,s=pn(n*.013),r=pn(n*.024);if(t===2){let a=i.index===7?17*$e(857,1040,e)*(1-$e(1124,1310,e)):0;return 1.53*s+.63*r+2.23*pn(e*.006)+a}return t===1?4.65*s+1.4*r+6*va(e*.007)+pn(e*.019):t===3?5.42*s+1.61*r+6.6*pn(e*.009):4.8*pn(n*.011)+1.4*pn(n*.021-1)+2.42*va(n*.006)}function Qf(i,e){return-4.8*(Oe(i.curve,e-6)*.25+Oe(i.curve,e)*.5+Oe(i.curve,e+6)*.25)}function zn(i,e){for(let{pos:t}of i.jumps){if(e<t-31)return 0;if(e<=t){let n=(e-t+31)/31;return 3.2*n*n*(1.28-.28*n)}}return 0}function On(i,e,t,n=!0){return Bh(i,e)+Qf(i,e)*t+(n?zn(i,e):0)}function hi(i,e,t=0,n=0,s=ue(),r=!0){let a=Oe(i.heading,e);return s.set(Oe(i.wx,e)+va(a)*t,On(i,e,t,r)+n,-Oe(i.wz,e)+pn(a)*t-xb(e,0))}function Ot(i,e,t=0,n=!0){let s=Oe(i.heading,e),r=va(s),a=pn(s),o=Qf(i,e),c=1-t*Oe(i.curve,e),l=(On(i,e+.55,t,!1)-On(i,e-.55,t,!1))/1.1;n&&zn(i,e)>0&&(l+=(zn(i,e)-zn(i,e-.68))/.68);let h=ue(a,l/c,-r).normalize(),u=ue(r,o,a).normalize(),d=ue().crossVectors(u,h).normalize();return u.crossVectors(h,d),{p:hi(i,e,t,0,ue(),n),f:h,u:d,right:u,h:s,grade:l}}function ep(i,e,t,n,s=0,r=0){let{p:a,f:o,u:c,right:l,grade:h}=Ot(i,t,n,s<=0);return e.container.position.copy(a),Jf.makeBasis(Zf.copy(l).negate(),c,o),e.container.quaternion.setFromRotationMatrix(Jf),e.root.position.copy(bb.set(0,s,0).applyQuaternion(e.container.quaternion.clone().invert())),e.root.rotation.order="YXZ",e.root.rotation.x=-r,e.footprint.visible=!s&&!e.uniforms.ghost.value,{p:a.addScaledVector(Ne,s),f:o,u:c,right:l,grade:h}}var Q=(i,e,t,n,s,r,a)=>{let o=i.clone().addScaledVector(e,t);return n&&o.addScaledVector(n,s),r&&o.addScaledVector(r,a),o},jt=class{constructor(){this.pos=[],this.nor=[],this.tex=[],this.tags=[],this.idx=[]}get n(){return this.pos.length/3}vertex(e,t,n,s,r=0,a=1,o=0,c=0){this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.tex.push(n,s),this.tags.push(r,a,o,c)}quad(e,t,n,s,r=0,a=null,o=1,c=0,l=0,h=1,u=1){let d=this.n;a=a||ue().crossVectors(vb.subVectors(t,e),Zf.subVectors(s,e)).normalize(),this.vertex(e,a,0,0,r,o,c,l),this.vertex(t,a,h,0,r,o,c,l),this.vertex(n,a,h,u,r,o,c,l),this.vertex(s,a,0,u,r,o,c,l),this.idx.push(d,d+1,d+3,d+3,d+1,d+2)}tube(e,t,n,s=0,r=6,a=n,o=1,c=!0,l=0){let h=t.clone().sub(e).normalize(),u=ue().crossVectors(h,Kf(h.y)<.98?Ne:ue(0,0,-1)).normalize(),d=ue().crossVectors(h,u),f=this.n;for(let m=0;m<r;m++){let x=m*2*Math.PI/r,g=ue().copy(u).multiplyScalar(va(x)).addScaledVector(d,pn(x));this.vertex(Q(e,g,n),g,m/r,0,s,o*.84,l),this.vertex(Q(t,g,a),g,m/r,1,s,o,l);let p=f+2*m,b=f+(m+1)%r*2;this.idx.push(p,b,p+1,b,b+1,p+1),c&&m>=2&&this.idx.push(f+1,p+1,p-1,f,p-2,p)}}box(e,t,n,s,r,a,o,c=0,l=1,h=0){let u=r*.5,d=a*.5,f=o*.5,m=Q(e,t,-u,n,-d,s,-f),x=Q(e,t,u,n,-d,s,-f),g=Q(e,t,u,n,d,s,-f),p=Q(e,t,-u,n,d,s,-f),b=Q(e,t,-u,n,-d,s,f),y=Q(e,t,u,n,-d,s,f),v=Q(e,t,u,n,d,s,f),_=Q(e,t,-u,n,d,s,f);this.quad(m,x,g,p,c,s.clone().negate(),l,h),this.quad(y,b,_,v,c,s,l,h),this.quad(b,m,p,_,c,t.clone().negate(),l,h),this.quad(x,y,v,g,c,t,l,h),this.quad(p,g,v,_,c,n,l,h),this.quad(b,y,x,m,c,n.clone().negate(),l*.75,h)}beam(e,t,n,s,r=0,a=1,o=0){let c=t.clone().sub(e),l=c.length();c.normalize();let h=ue().crossVectors(c,Kf(c.y)>.995?ue(0,0,1):Ne).normalize(),u=ue().crossVectors(h,c);this.box(e.clone().lerp(t,.5),h,u,c,n,s,l,r,a,o)}geometry(){let e=new pt;for(let[t,n,s]of[["position",this.pos,3],["normal",this.nor,3],["uv",this.tex,2],["tag",this.tags,4]])e.setAttribute(t,new Rt(n,s));return e.setIndex(this.idx),e.computeBoundingSphere(),e}};var{cos:tp,sin:ip,PI:yb,min:IM,max:DM,exp:LM,abs:FM,floor:UM}=Math,np=`
 uniform vec3 focusP,peak;
 vec3 landmark(vec3 pos){return peak+pos+focusP*vec3(.964,.25,.964);}
`,_b=np+`
 varying vec3 p,n,local;
 varying vec2 detail;
 void main(){
  local=position;
  detail=uv;
  p=landmark(position);
  n=normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,wb=It+`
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
`,Mb=np+`
 varying vec2 tc;
 void main(){
  tc=uv;
  vec3 center=landmark(vec3(0.));
  vec3 across=normalize(cross(vec3(0.,1.,0.),cameraPosition-center));
  vec3 p=center+across*(uv.x-.5)*760.+vec3(0.,uv.y*486.-69.,0.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,Sb=It+`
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
 }`;function sp(i,e,t,n){let s=[-.224,.124,-.313][i.level],r=965,a=255,o=ue(ip(s)*r,a,-tp(s)*r),c={peak:re(o),basalt:re(n.cliff)},l=[],h=[],u=[],d=259,f=42;for(let p=0;p<=f;p++)for(let b=0;b<=d;b++){let y=b/d,v=p/f,_=y*2*yb,w=tp(_),S=ip(_),C=ti(w*5.4,S*5.4),E=ti(w*24+v*1.29,S*24-v*1.64),M=ti(w*31+v*19,S*23-v*13),k=49+v*425+(E-.54)*33*v+v*76*(C-.49),N=-a*v**.829-126*v**3+(M-.5)*(6+v*15)+(E-.5)*(10+v*35)+(C-.5)*(6+v*29);if(l.push(S*k,N,w*k),h.push(y,v),b&&p){let D=p*(d+1)+b;u.push(D-d-2,D-d-1,D,D-d-2,D,D-1)}}let m=new pt;m.setAttribute("position",new Rt(l,3)),m.setAttribute("uv",new Rt(h,2)),m.setIndex(u),m.computeVertexNormals();let x=et(t,m,Qe(e,_b,wb,c),!1,!0);x.frustumCulled=!1,x.renderOrder=2;let g=et(t,new mi(1,1),Qe(e,Mb,Sb,c,{transparent:!0,depthWrite:!1,forceSinglePass:!0}),!1,!0);g.renderOrder=-2,g.frustumCulled=!1}var{cos:gi,sin:di,PI:ap,min:Tb,max:GM,abs:HM,exp:WM}=Math,Vh=2*ap;function rp(){let i=[],e=[],t=[];return{tube(n,s,r){let a=t.length;for(let o=0;o<=s;o++)for(let c=0;c<n;c++){let[l,h]=r(o/s,Vh*c/n,c,o);if(i.push(l.x,l.y,l.z),t.push(h),o){let u=a+(o-1)*n+c,d=a+(o-1)*n+(c+1)%n;e.push(u,u+n,d,d,u+n,d+n)}}},bake(){let n=new pt;return n.setAttribute("position",new Rt(i,3)),n.setAttribute("occ",new Rt(t,1)),n.setIndex(e),n.computeVertexNormals(),n.computeBoundingSphere(),n}}}function Eb(i,e,t,n){let{p:s,f:r,right:a}=Ot(i,e),o=26+t()*11,c=32+t()*9,l=(t()-.5)*8,h=8+t()*3;n.tube(31,83,(u,d)=>{let f=ap*u,m=di(f),g=-gi(f)*c-3*gi(f*3)*m,p=o*m**.78+l*gi(f),b=1-$e(.03,.29,u)+$e(.71,.97,u),y=p-61*b,v=ti(g*.23+82,p*.21+gi(d))*.53+ti(di(d)*2+g*.294,y*.47)*.47,_=.88+.48*v+.64*b+.12*di(g*.32),w=gi(d)*_*h,S=g-gi(f)*w,C=di(d)*_*h+2*di(f*5.2),E=Q(s,a,S,Ne,y+m*w,r,C);E.y+=.74*di(E.y*1.52)+.77*di(S*.59+d);let M=.56+.364*$e(-.82,.35,gi(d))+.13*v;return[E,M]})}function Ab(i,e,t,n,s,r,a=!1){if(e>i.total+107)return;let o=t*((a?22:47)+n()*(a?17:74)),c=hi(i,e,o),l=r.dist(c.x,c.z);if(l<20||l>151)return;let h=r.Y(c.x,c.z);if(h>54||!a&&h>35)return;let u=(.69+n()*.65)*(a?13:72),d=Tb((l-16)*.59,(.57+n()*.75)*(a?4.7:16)),f=n()*7.14,m=a?9:23;s.tube(a?9:17,m,(x,g)=>{let p=$e(.942,1,x),b=ti(x*19+.27*di(g*2.7),f+gi(g)*.35),y=d*(.63+.59*(1-x)**1.89+.19*b+.064*di(4*g+f)+.081*ti(gi(g)*4.4+f,x*5))*(1-p);return[ue(c.x+gi(g)*y+.14*x*d,h-14+(u+14)*x+di(g*3.1)*d*.08*(1-p),c.z+di(g)*y*.83),.6+.31*x+.129*b]})}function op(i,e,t,n,s){let r=li(3619+i.index),a=l=>{let h=l.bake();if(!h.index.count)return;et(e,h,s,!0,!0).layers.enable(4)},o=[[206,i.jumps[1].end+25],[95,i.jumps[0].end+48,i.total-66],[i.jumps[0].end+64,i.jumps[1].end+46]][i.level],c=rp();for(let l of o)Eb(i,l,r,c);a(c);for(let l=74;l<i.total;l+=402){let h=rp();for(let u=0;u<27;u++)Ab(i,l+r()*392,r()>.5?1:-1,r,h,n,u%3!==0);a(h)}}var Rb=`
 varying vec3 p,n; varying vec4 info; attribute vec4 tag;
 void main(){
  n=mat3(modelMatrix)*normal;
  p=(modelMatrix*vec4(position,1.)).xyz;
  info=tag;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,Cb=It+`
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
 }`,Nc=ue(0,0,1);function kb(){let i=new jt,e=ue();i.tube(ue(0,0,-1.7),e,1.42,0,12,1.48),i.tube(e,ue(0,0,2.38),1.48,0,12,.54);for(let t=0;t<3;t++){let n=Vh*t/3,s=ue(di(n),gi(n),0),r=ue(gi(n),-di(n),0);i.tube(Q(e,s,.63),Q(e,s,3),.767,0,7,.623);let a;for(let[o,c,l,h]of[[2.3,.73,.81,0],[4.4,1.25,.56,-.11],[8.1,1.93,.36,-.75],[18,1.36,.18,-.34],[29,.76,.127,.48],[31.6,.64,.084,.73],[34.6,.51,.041,.86],[37.4,.28,.018,1.23],[38.1,.035,.01,1.36]]){let u=Q(e,s,o,r,h,Nc,o*.015),d=Q(ue(),r,gi(l),Nc,di(l)),f=Q(u,d,.77*c),m=Q(u,d,-1.07*c),x=Q(u,Nc,.244*c),g=Q(u,Nc,-.12*c),p=[f,x,m,g];if(a)for(let b=0;b<4;b++){let y=(b+1)%4;i.quad(a[b],p[b],p[y],a[y],o===31.6||o>35?1:0)}a=p}}return i.geometry()}function cp(i,e,t,n){let s=li(182+i.index),r=new jt,a=[],o=Qe(t,Rb,Cb),c=kb();for(let l=0,h=161;h<i.total+42;l++,h+=191+85*s()){let u=(s()>.5?1:-1)*(88+38*s()),{p:d}=Ot(i,h,u),f=n.dist(d.x,d.z);if(f<70||f>137||(d.y=n.Y(d.x,d.z),d.y>62))continue;let m=.29+s()*.45,x=ue(di(m),0,gi(m)),g=ue(gi(m),0,-di(m)),p=72+21*s(),b=Q(d,Ne,p),y=Q(d,Ne,-27);r.tube(y,b,3.54,0,12,1.46,.86),r.tube(y,Q(d,Ne,1.35),5.18,2,12,4.76,.81);for(let _ of[.63,.67])r.tube(Q(d,Ne,_*p),Q(d,Ne,_*p+2),2.29,1,12,2.26);r.box(b,g,Ne,x,3.04,3.39,9.52),r.box(Q(b,x,-4.78),g,Ne,x,2.55,2.71,.16,2),r.tube(Q(b,Ne,1.62),Q(b,Ne,2.41),.23,3,7,.21,1,!0,l);let v=et(e,c,o,!0,!0);v.rotation.order="YXZ",v.rotation.y=m,v.position.copy(Q(b,x,5.63)),a.push({o:v,phase:Vh*s(),speed:1.04+.232*s()})}return r.n&&et(e,r.geometry(),o,!0,!0),l=>{for(let h of a)h.o.rotation.z=h.phase+l*h.speed}}var{abs:ba,sin:mn,cos:Tr,min:Bn,max:Vn,sqrt:Pb,floor:Er,ceil:Gh,PI:Ib,exp:tS}=Math,Ar=new Float32Array(65536),Db=li(3403);for(let i=0;i<Ar.length;i++)Ar[i]=Db();function ti(i,e){let t=Er(i),n=Er(e),s=i-t,r=e-n,a=(t&255)+(n&255)*256,o=(t+1&255)+(n&255)*256,c=s*s*(3-2*s);return Mt(Mt(Ar[a],Ar[o],c),Mt(Ar[a+256&65535],Ar[o+256&65535],c),r*r*(3-2*r))}var ps=(i,e)=>1-ba(ti(i,e)*2-1);function Hh(i,e=5,t=259){let n=Gh((Math.max(...i.wx)+t)/e),s=Er((Math.min(...i.wx)-t)/e),r=Gh((95-Math.min(...i.wz)+t)/e),a=Er((-Math.max(...i.wz)-t)/e),o=n-s+1,c=r-a+1,l=new Float32Array(o*c).fill(36864),h=new Float32Array(o*c),u=new Float32Array(o*c),d=new Int8Array(o*c),f=i.world,m=Gh(192/e);for(let g=-93;g<=Uc(i);g+=4){let p=Oe(i.wx,g),b=-Oe(i.wz,g)-Bn(0,g),y=Oe(i.heading,g),v=Tr(y),_=mn(y),w=Math.round(p/e)-s,S=Math.round(b/e)-a;for(let C=S-m;C<=S+m;C++){let E=(a+C)*e-b,M=C*o+w-m;for(let k=w-m;k<=w+m;k++,M++){let N=(s+k)*e-p,D=N*N+E*E;D>=l[M]||(l[M]=D,u[M]=g,d[M]=Math.sign(N*v+E*_))}}}for(let g=0,p=0;g<c;g++){let b=(a+g)*e;for(let y=0;y<o;y++,p++){let v=(s+y)*e,_=l[p]=Pb(l[p]),w=u[p],S=d[p],C=Bh(i,w),E=$e(145,192,_),M=ti(v*.006+5.73+i.index,b*.006-4.1),k=ti(v*.012+i.index*12+111,b*.0114+82.6),N=ps(v*.016+8.9,b*.017+9.34),D=ps(v*.042,b*.047+6.46),O=ps(v*.113,b*.141),L=M*67+k*39+N*18+D*6+O*3-72,A=0;for(let F of i.jumps)if(w>F.pos-51&&w<F.end+52){A=$e(F.pos-51,F.pos-9,w)*(1-$e(F.end+9,F.end+52,w));break}let B=M*1.12+k*.51+N*.16+D*.082+O*.048,P=0;if(f===0){let F=w<94?S<0?.95:.13:.49+.46*mn(w*.015-1.6)*S,H=$e(14,86,_),$=Mt(-34,4,$e(.17,.79,F)),ie=Mt(-48,52,$e(.48,1.31,B)),xe=$+ie*.91+k*19+N*14+D*4-12;P=Mt(-39,C+xe,$e(13,25,_))*.51+Mt(-28,C+xe,H)*.49,P+=$e(26,144,_)*(L*.63+11)+O*1.8,w<100&&S===-1&&(P=Vn(P,-27+$e(14,56,_)*(45+N*10+12*k))),A&&(P-=45*A*(1-$e(26,100,_))),P=Mt(P,-11+L,E),P=Bn(P,C-2+Vn(0,_-17)*1.62);let ve=(1-$e(112,188,_))*$e(12,65,_)*$e(.25,.68,k+.16*mn(b*.049));P-=ve*(14+Math.max(P,0)*.43),P=Mt(P,P*.53-11.2,$e(-26,18,P)),P+=Vn(0,O-.34)*6.82*$e(20,33,_)}else if(f===1){let F=B+.11*mn(w*.016+1.93)*S*(1-E),H=$e(.738,1.095,F)*47+$e(.98,1.265,F)*29,$=H*.59+Math.floor(H/13)*5.35;P=-46+O*3.1+D*7+k*16+$,P+=$e(62,147,_)*18,P=Mt(C-37,P,$e(10,32,_)),A&&(P-=39*A*(1-$e(20,66,_))),P=Bn(P,C-2+Vn(0,_-17)*2.12)}else{let F=Vn(0,.5+.51*S*mn(w*.022-.053))*(1-E),H=(B-1.02)*129+F*42+O*4.86+D*8.15;P=Mt(C-38,H,$e(12,40,_)),P+=$e(62,160,_)*9;let $=[-.224,.124,-.313][i.level],ie=1-$e(.28,1.17,ba(Math.atan2(mn(Oe(i.heading,w)-$),Tr(Oe(i.heading,w)-$))));P=Mt(P,P*.48-24,$e(20,66,_)*ie),P=Bn(P,66+N*15+O*3),A&&(P-=39*A*(1-$e(20,66,_))),P=Bn(P,C-1.85+Vn(0,_-17)*1.65)}h[p]=Bn(P,Mt(C-5,200,$e(16,28,_)))}}if(f!==2){let g=new Float32Array(h.length);for(let p=0;p<(f===0?1:3);p++){g.set(h);for(let b=1;b<c-1;b++)for(let y=1;y<o-1;y++){let v=b*o+y,_=g[v],w=l[v],S=(g[v-1]+g[v+1]+g[v-o]+g[v+o])*.25,C=ba(S-_),E=.32+.66*$e(2,10,C);h[v]=Mt(_,S,E*(S<_?1:$e(20,35,w)))}}}function x(g,p,b){let y=p/e-s,v=b/e-a,_=Er(y),w=Er(v),S=w*o+_;return _<0||w<0||_>=o-1||w>=c-1?-100:Mt(Mt(g[S],g[S+1],y-_),Mt(g[S+o],g[S+o+1],y-_),v-w)}return{nx:o,nz:c,x0:s,z0:a,step:e,D:l,station:u,heights:h,Y:(g,p)=>x(h,g,p),dist:(g,p)=>x(l,g,p)}}var Lb=`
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
 }`,Fb=It+`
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
 }`;function lp(i,e,t,n,s=1){let r=new pt,a=[],o=i+1;for(let c=0;c<e;c++)for(let l=0;l<i;l++){let h=c*o+l,u=h+1,d=h+o,f=d+1;(l+c)%2?a.push(h,d,u,d,f,u):a.push(h,d,f,h,f,u)}return r.setAttribute("position",new ut(t,3)),r.setAttribute("occ",new ut(n,1)),r.setIndex(a),r.computeVertexNormals(),r}function Ub(i,e,t,n,s){let{nx:r,nz:a,x0:o,z0:c,step:l,D:h,heights:u}=i,d=42;for(let f=0;f<a-1;f+=d)for(let m=0;m<r-1;m+=d){let x=Bn(r-m-1,d),g=Bn(a-f-1,d),p=200;for(let _=0;_<=g;_+=3)for(let w=0;w<=x;w+=3)p=Bn(p,h[(f+_)*r+m+w]);if(p>183)continue;let b=new Float32Array((x+1)*(g+1)*3),y=new Float32Array(b.length/3);for(let _=0,w=0;_<=g;_++)for(let S=0;S<=x;S++,w++){let C=(f+_)*r+m+S;b[w*3]=(m+S+o)*l,b[3*w+1]=u[C]-$e(153,190,h[C])*115,b[3*w+2]=(f+_+c)*l;let E=(u[C-1]+u[C+1]+u[C+r]+u[C-r])*.25-u[C]||0;y[w]=Be(.88-E*.057,.37,1.05)}let v=et(t,lp(x,g,b,y),n,p<87,!0);v.userData.terrain=!0,v.layers.enable(4)}}function Nb(i,e,t,n){let s=t.quality.value<1?360:816,r=t.quality.value<1?22:47,a=new Float32Array((s+1)*(r+1)*3),o=new Float32Array(a.length/3),c=i.world,l=Math.atan2(t.sun.value.x,-t.sun.value.z);for(let d=0,f=0;d<=r;d++)for(let m=0;m<=s;m++,f++){let x=m/s*2*Ib,g=d/r,p=331+1304*g,b=p*mn(x),y=-p*Tr(x),v=i.index*1.32,_=ps(b*.002+v,y*.002-8.3),w=ps(b*.0041-36,y*.0058+v),S=ps(b*.019+5,y*.014),C=ps(b*.047,y*.041-7.5),E=Vn(0,.57+.31*mn(x*4+1.79)+.18*Tr(x*8+v)),M=1-Vn(0,Tr(x-l))**28,k=0;if(c===0)k=(.127+.19*E)*(.4+.65*M),k*=.14+.66*_*_+.21*w+.16*S+.054*C+.039*ps(b*.093,y*.091+7),k*=.46+.47*ba(mn(g*8))+.24*g;else if(c===1)k=(.024+.088*E+.085*_+.023*w)*(.41+.46*M),k=Math.round(k*37)/37+S*.017+C*.006;else{let N=[-.224,.124,-.313][i.level],D=Vn(0,1-ba(Math.atan2(mn(x-N),Tr(x-N)))*1.45);k=(.054+.11*E+.17*_+.067*w+.031*S+.015*C)*(.38+.45*M),k*=1-D*.79}a[3*f]=b,a[f*3+1]=Mt(-116,p*k,$e(0,.183,g)),a[3*f+2]=y,o[f]=.65+.24*w+.15*S}let h=lp(s,r,a,o),u=et(e,h,n,!1,!0);u.frustumCulled=!1,u.renderOrder=3}function hp(i,e,t,n){if(t.world===2)return null;let s=Hh(t,e.quality.value===0?7:4.65),r=o=>Qe(e,Lb,Fb,{rocks:re(t.world===1?n.sand:n.cliff),baseMap:re(n.rock),infinite:re(o)}),a=r(0);return Ub(s,t.world,i,a,e.quality.value),t.world===1?(op(t,i,e,s,a),s.animate=cp(t,i,e,s)):t.world===3&&sp(t,e,i,n),Nb(t,i,e,r(1)),s}var{abs:dp,sin:Ns,cos:ya,min:zb,max:Ob,sqrt:Bb,floor:Wh,ceil:hS,PI:qh,exp:dS}=Math;function Vb(){let i=document.createElement("canvas"),e=320,t=768;i.width=e*4,i.height=t;let n=i.getContext("2d",{alpha:!0}),s=li(6039);n.lineCap="round",n.lineJoin="round";function r(c,l,h,u,d,f){let m=Math.round(255*Be(f,0,1));n.lineWidth=d,n.strokeStyle="rgb("+m+","+m+","+m+")",n.beginPath(),n.moveTo(c,l),n.lineTo(h,u),n.stroke()}function a(c,l,h,u,d,f,m){let x=.74+.25*s(),g=Bb(u*u+h*h),p=c+h,b=l+u;if(r(c,l,p,b,d,f*x),!m||g<6)return;let y=m===2?10:4;for(let v=0;v<y;v++){let _=(v+s())/y,w=v%2?1:-1,S=c+h*_,C=l+u*_,E=(.37+s()*.81)*w,M=(.46+.47*s())*(.66-.16*_),k=(ya(E)*h+Ns(E)*u)*M,N=(ya(E)*u-Ns(E)*h)*M;m&&(m===2&&(N=N*.62+(1-_)*d*1.6),m===1&&(N=N*.48-3.1),a(S,C,k,N,Ob(1.34,d*.61),f*(.86+.44*s()),m-1))}}for(let c=0;c<4;c++){let l=(c+.5)*e,h=143+119*s(),u=[.14,.176,.126,.118][c],d=l-7+14*s();n.save(),n.beginPath(),n.rect(c*e,0,e,t),n.clip(),r(l,t,d,46,9,.17+s()*.15),r(d,60,d,15,3,.28);for(let f=0;f<147;f++){let m=f/147,x=t-h-(t-h-15)*m,g=Mt(l,d,m)+4*s(),p=f*2.39+(.44*s()-.22),b=t*u*(1.14*(1-m)**1.23+.022+s()*.074)*(1-.18*Ns(f*.46)**2);c===2&&f%9<3&&(b*=.41);let y=b*ya(p),v=b*(.17+.12*s()-.24*m)+b*Ns(p)*.12,_=(.5+m*.34)*(.68+.19*Ns(p)+s()*.32);a(g,x,y,v,3.7-2.23*m,_,2)}n.restore()}let o=new Ln(i);return o.anisotropy=2,o}var Gb=`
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
 }`,Hb=It+`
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
 }`;function Wb(i,e,t,n,s,r){let a=Ne,o=n===0?3:2,c=s()*qh,l=Wh(4*s()),h=t*(.183+s()*.11),u=.07+s()*.47,d=.7+s()*.51;for(let f=0;f<o;f++){let m=c+f*qh/o,x=ue(ya(m),0,Ns(m)),g=i.n,p=n===0?zb(.49,t*.023):0;for(let b=0;b<=2;b++){let y=Q(e,x,(b-1)*h,Ne,0),v=(l+.5*b)*.25,_=ue(Ns(m)*p,.23,-ya(m)*p),w=ue().copy(x).multiplyScalar(b-1).add(_).normalize();i.vertex(y,w,v,0,l,1,u,d),i.vertex(Q(y,a,t),w.clone().addScaledVector(a,.29),v,1,l,1,u,d),b&&i.idx.push(g-2,g-1,g,g,g-1,g+1),g+=2}}if(r)for(let f=0;f<4;f++){let m=Q(e,a,t*(.18+.16*f)),x=Q(e,a,t*(.52+.16*f));r.tube(m,x,h*(.57-.082*f),0,5,.052,1,!1)}}function up(i,e,t,n){let s=li(9856+i.index),r=Vb(),a=Qe(t,Gb,Hb,{trees:re(r)},{depthWrite:!0}),o=t.quality.value<1,c=new Map,l=new jt,h=0,{nx:u,nz:d,x0:f,z0:m,step:x}=n,g=o?9:6.37;for(let p=(m+1)*x;p<(m+d-1)*x;p+=g)for(let b=(f+1)*x;b<(f+u-1)*x;b+=g){let y=b+s()*g,v=p+s()*g,_=n.dist(y,v);if(_<19||_>157)continue;let w=ti(.029*y+i.index*.17-.23,.036*v);if(w<.316||s()>(w-.19)*1.51)continue;let S=n.Y(y,v);if(S<-25||S>61)continue;let C=Math.max(dp(S-n.Y(y+2,v)),dp(S-n.Y(y,v+2)));if(C>3.32&&s()<.83)continue;let E=Wh(y/135)*1024+Wh(v/135);c.has(E)||c.set(E,new jt);let M=(6+14*s())*(.52+w*.79)*(_>100?.79:1);Wb(c.get(E),ue(y,S-1.42-C*.52,v),M,_<58?0:1,s,_<54?l:null),h++}for(let[p,b]of c){let y=et(e,b.geometry(),a,!1,!0);y.userData.forest=!0}return l.n&&et(e,l.geometry(),a,!0,!1).layers.set(1),r}var qb=`varying vec3 p;
 void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,jb=It+`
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
 }`;function fp(i,e,t,n){let s=new mi(4600,4600);s.rotateX(-qh*.5),s.translate(0,t.world===2?-15:t.world===3?-27:-28.2,-680),et(i,s,Qe(e,qb,jb,{grit:re(n.rock)}),!1,!0)}var{abs:Xb,sin:pp,cos:mp,min:_S,max:wS,sqrt:MS,floor:SS,ceil:TS,PI:ES,exp:AS}=Math,$b=`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 attribute vec4 tag;
 void main(){
  props=tag;
  p=position;n=normal;tc=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,Yb=It+`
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
 }`,Kb=ue(1,0,0),Jb=ue(0,0,-1),At=Ne;function Zb(i,e,t,n,s,r,a){let o=ue(mp(r),0,pp(r)),c=ue(pp(r),0,-mp(r)),l=a(),h=a();function u(m,x,g,p,b){let y=Q(m,At,p),v=Q(y,At,.27);for(let[_,w,S,C,E]of[[0,g/2,o,c,x],[0,-g/2,o,c.clone().negate(),x],[x/2,0,c,o,g],[-x/2,0,c,o.clone().negate(),g]]){let M=Q(m,o,_,c,w,S,-E/2),k=Q(M,S,E),N=Q(M,At,p),D=Q(k,At,p),O=C.clone().cross(At).dot(S)<0;i.quad(M,k,D,N,O?.25:0,C,b,h,E,E,p),l>.26&&i.quad(N,D,Q(D,At,.46),Q(N,At,.46),1,C,l,h)}return i.box(v,o,At,c,x,.52,g,2),y}let d=u(e,t,n,s,l),f=d;if((s>102||a()>.79)&&(f=u(Q(d,At,.56),t*.73,n*.69,s*.112,(l+.03)%1),s>90)){let m=Q(f,At,s*.147+2.7);i.tube(f,m,.33,2,6,.12),i.tube(m,Q(m,At,.85),.41,3,6,.27,l)}if(l<.34){let m=Q(d,o,.17*t,At,2);i.box(m,o,At,c,t*.33,3.9,n*.44,2)}}function gp(i,e,t){let n=li(707+i.index),s=Hh(i,9,293),{nx:r,nz:a,x0:o,z0:c,step:l}=s,h=new jt,u=new jt,d=0;for(let m=o*l+22;m<(o+r)*l-12;m+=46)for(let x=c*l+18;x<(c+a)*l-13;x+=46){let g=m+n()*8,p=x+n()*8,b=s.dist(g,p);if(b<48||n()<.17||ti(g*.006+5.61,p*.007+9.47)<.27)continue;let y=40+ti(g*.014,p*.011)*164*n()**1.43;g<0&&Xb(p)<164&&(y*=.44),b<79&&(y*=.61),b>176&&(y+=59);let v=ue(g,-22,p);Zb(h,v,19+n()*16,18+n()*17,y,n()>.74?.176:0,n),h.box(Q(v,At,5.25),Kb,At,Jb,41,12.34,41,2),d++}for(let m of[-36,140,i.total-117,i.total+34]){let x=m===140?1:-1,{p:g,f:p,right:b}=Ot(i,m),y=Q(g,b,x*46);if(s.dist(y.x,y.z)<33)continue;y.y=-18;let v=m===140?123:87,_=Q(y,At,v);u.tube(y,_,3.46,2,14,2.56);for(let[w,S]of[[.62,10.48],[.75,8.94],[.89,6.12]]){let C=Q(y,At,w*v);u.tube(C,Q(C,At,4),S*.69,2,18,S),u.tube(Q(C,At,4),Q(C,At,4.76),S,1,18,S*.99),u.tube(Q(C,At,4.84),Q(C,At,7),S*.95,4,18,S*.83)}u.tube(_,Q(_,At,31),1.6,2,7,.16),u.tube(Q(_,At,30),Q(_,At,31.9),.61,3,7,.5)}let f=Qe(t,$b,Yb);return et(e,h.geometry(),f,!1,!0),et(e,u.geometry(),f,!0,!0),s}var Qb=`
 attribute vec4 tag;
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 void main(){
  p=position;n=normal;tc=uv;props=tag;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,ey=It+`
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 uniform sampler2D gravel;
 uniform float lengthM;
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
 }`;function jh(i){let e=[],t=-93;for(let n of i.jumps)e.push([t,n.pos]),t=n.end;return e.push([t,Uc(i)]),e}function ty(i,e){i.idx.push(e-2,e-1,e,e,e-1,e+1)}function xp(i,e,t,n,s){let r=Qe(e,Qb,ey,{gravel:re(n.asphalt),lengthM:re(t.total),...s},{side:Gt}),a=new jt,o=new jt;for(let[h,u]of jh(t))for(let d=h;d<=u;d++){let{p:f,f:m,u:x,right:g}=Ot(t,d),p=t.pads.find(_=>_.pos-d<21&&_.pos-d>-15),b=Be(Oe(t.curve,d)*295,-5,5),y=[-zn(t,d),b,p?.pos||0,p?.x||0],v=a.n;for(let _ of[-1,1]){let w=_*12.01;a.vertex(hi(t,d,w),x,w,d,...y);let S=[[10.91,.001],[11.03,.095],[11.73,.113],[11.96,.002]];for(let C=0;C<S.length;C++){let[E,M]=S[C],k=o.n,N=x.clone().addScaledVector(g,_*[-.76,-.28,.05,.57][C]).normalize();o.vertex(hi(t,d,_*E,M),N,_*E,d,1,0,0,0),C&&d!==h&&o.idx.push(k-9,k-8,k-1,k-1,k-8,k)}}d!==h&&ty(a,v)}let c=et(i,a.geometry(),r,!1,!0),l=et(i,o.geometry(),r,!1,!1);return r}var{sin:WS,cos:qS,PI:jS,max:XS,min:$S,abs:Rr,round:YS}=Math,zc=1,wa=2;var vp=5,$h=6;var Yh=8;var Oc=10;var iy=`
 attribute vec4 tag;
 varying vec3 p,n;
 varying vec2 tc;
 varying vec4 props;
 void main(){
  p=position;n=normal;tc=uv;props=tag;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,ny=It+`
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
 }`;function sy(i){let e=document.createElement("canvas"),t=e.width=1536,n=128;e.height=n*16;let s=e.getContext("2d"),r="#ffbc25",a="#f5fbff",o="#0a111d",c="#51ecff";function l(f,m,x,g,p=a,b="center",y="italic 1000"){s.font=y+" "+g+"px Arial,Helvetica,sans-serif",s.textAlign=b,s.textBaseline="middle",s.fillStyle=p,s.fillText(f,m,x)}function h(f,...m){s.fillStyle=f,s.beginPath();for(let x=0;x<m.length;x+=2)s.lineTo(m[x],m[x+1]);s.fill()}function u(f,m){s.save(),s.translate(f,m);for(let x=0;x<3;x++){let g=x*33-312;h([r,r,a][x],g,-34,g+25,-34,g-8,34,g-33,34)}l("CHRONO",-220,4,91,a,"left"),l("RUSH",181,4,91,r,"left"),s.restore()}for(let f=0;f<16;f++){if(s.save(),s.translate(0,f*n),s.beginPath(),s.rect(0,0,t,n),s.clip(),s.fillStyle=o,s.fillRect(0,0,t,n),f<4){let m=f===1?a:f===2?c:r;for(let x=0;x<13;x++){let g=x*40-42;for(let p of[-1,1])s.save(),p===-1&&(s.translate(t,0),s.scale(-1,1)),s.globalAlpha=Be(1.13-x*.08,.05,1),h(m,g,0,g+23,0,g+81,n,g+58,n),s.restore()}if(f===3?u(t*.5,n*.5):l(f===0?i?"START":"DÉPART":f===1?i?"FINISH":"ARRIVÉE":"SECTOR",t/2,n/2+6,115,m),f===1)for(let x=0;x<8;x++)for(let g=0;g<4;g++)(g+x)%2===0&&(s.fillStyle=a,s.fillRect(326+x*19,28+g*18,19,18),s.fillRect(t-480+x*19,28+g*18,19,18))}else if(f===4){s.fillStyle=r,s.fillRect(0,0,t,n);for(let m=-1;m<12;m++){let x=m*150;h(o,x,0,x+71,0,x+7,n,x-64,n)}}else if(f===5)for(let m=0;m<2;m++)s.save(),s.translate(335+790*m,n*.5),s.scale(.88,.9),u(0,0),s.restore();else if(f===6||f===7){f===6&&(s.translate(t,0),s.scale(-1,1));for(let m=0;m<9;m++){let x=m*167+38;h(r,x,9,x+64,9,x+124,64,x+64,119,x,119,x+61,64)}}else if(f<=10)for(let m=0;m<12;m++)l(["150","100","50"][f-8],64+m*128,68,61,a,"center","900");else if(f===11)l("P  R  A  N  A  R  T  A      /      M  O  T  O  R  S  P  O  R  T",t*.5,66,59,a,"center","800");else if(f===12||f===13){s.fillStyle=f===12?r:c,s.fillRect(0,0,t,n);for(let m=0;m<3;m++)l(f===12?"BOOST":"LIFT",252+m*518,69,109,o)}else if(f===14)for(let m=0;m<3;m++)l("A L T A I R",253+m*514,68,83,a,"center","700");else{s.fillStyle=a,s.fillRect(0,0,t,n);for(let m=0;m<3;m++)l("V E S P E R",253+m*514,66,76,o,"center","800")}s.restore()}let d=new Ln(e);return d.flipY=!1,d.anisotropy=4,d}function Kh(i,e,t,n,s,r,a,o=0,c=1){let l=i.n,h=r*.5,u=s*.5,d=ue().crossVectors(t,n).normalize();i.vertex(Q(e,t,-u,n,h),d,o,0,a),i.vertex(Q(e,t,u,n,h),d,c,0,a),i.vertex(Q(e,t,u,n,-h),d,c,1,a),i.vertex(Q(e,t,-u,n,-h),d,o,1,a),i.idx.push(l,l+1,l+3,l+3,l+1,l+2)}function ry(i,e,t,n,s){for(let r of[-1,1]){let a=[[4,-1.69,9,.48],[11.41,-1.12,9,.62],[12.32,-.71,10,.63],[12.32,.19,9,.98],[11.96,.19,9,.89],[11.96,0,9,.55]];i.world===2?a.push([11.97,.23,10,.66],[12.18,.82,10,.92],[12.17,.98,r>0?13:6,1],[12.16,1.036,2,1],[12.4,1.036,0,1]):a.push([12.1,.22,0,1],[12.1,.34,2,.63],[12.006,.47,2,.83],[12.087,.58,2,.98],[12.006,.71,2,.76],[12.087,.82,2,.96],[12.184,.82,0,1]);let o=a.length-1,c=2*a.slice(0,-1).filter(h=>h[2]).length,l=Math.ceil((s-n)/2.25);for(let h=0;h<=l;h++){let u=n+(s-n)*h/l,{f:d}=Ot(i,u);for(let f=0;f<o;f++){let[m,x,g,p]=a[f],[b,y,,v]=a[f+1];if(!g)continue;let _=hi(i,u,r*m,x),w=hi(i,u,r*b,y),S=ue().subVectors(w,_).cross(d).normalize().multiplyScalar(r);f<3&&S.negate();let C=e.n;e.vertex(_,S,m,u,g,p),e.vertex(w,S,b,u,g,v),h&&e.idx.push(C-c,C-c+1,C,C,C-c+1,C+1)}}for(let h=Math.ceil(n/4)*4;h<=s;h+=4){let{p:u,f:d,right:f,u:m}=Ot(i,h,r*12.193);i.world!==2&&t.box(Q(u,m,.49),f,m,d,.135,.78,.13,wa,.74),h%12===0&&(t.box(Q(u,f,-r*.08,m,.92),f,m,d,.085,.204,.124,Oc),t.box(Q(u,f,-r*.08,m,.942,d,-.068),f,m,d,.072,.077,.022,r<0?8:5))}}for(let r of[n,s]){let{p:a,f:o,u:c,right:l}=Ot(i,r);if(e.box(Q(a,c,-.74),l,Ne,o,23.99,1.44,.32,9),!(r<0||r>i.total)){for(let h of[-1,1]){let u=hi(i,r,h*11.54);e.box(Q(u,Ne,1.68),l,Ne,o,.21,3.54,.35,1),e.box(Q(u,Ne,1.71,o,-.2),l,Ne,o,.17,3.1,.044,$h)}e.box(Q(a,Ne,-.34,o,r===n?-.18:.18),l,Ne,o,23.99,.23,.09,$h)}}for(let r=Math.ceil(n/37)*37;r<s-3;r+=37){if(i.index===7&&r>=1030&&r<=1130)continue;let{f:a,right:o,p:c}=Ot(i,r);e.box(Q(c,Ne,-1.68),o,Ne,a,21.5,1.7,3.82,9);for(let l of[-1,1]){let h=Q(c,o,l*7.12);e.tube(Q(h,Ne,-82),Q(h,Ne,-2.36),1.48,9,8,1.9,.86,!1)}}}function ay(i,e,t,n){let s=n===i.checks.length-1,r=n&&!s,{f:a,p:o,right:c,u:l}=Ot(i,t),h=r?6.96:8.64,u=r?$h:s?Yh:vp,d=Q(o,l,h);for(let f of[-1,1]){let m=hi(i,t,f*12.69),x=Q(m,l,-1.62),g=Q(m,l,h+.87);e.box(Q(m,l,h*.42),c,l,a,1.22,h+2.32,1.96,Oc),e.beam(Q(m,l,.31,a,-1.75),Q(g,a,-.44),.45,.49,zc),e.beam(Q(m,l,.31,a,1.75),Q(g,a,.44),.45,.49,zc),e.box(Q(m,l,h*.45,a,-1.04),c,l,a,.34,h-.14,.052,u),e.box(Q(m,l,h*.45,c,-f*.65),c,l,a,.135,h-.28,.81,u),e.beam(Q(m,l,h-3.68),Q(d,c,f*9.07),.51,.7,Oc),e.beam(Q(m,l,h-3.8,a,-.316),Q(d,c,f*8.95,a,-.316),.065,.105,u),r||(e.box(Q(m,l,h+1.4),c,l,a,.69,.195,2.1,wa),e.box(Q(m,l,h+1.49,a,-1.03),c,l,a,1.95,.36,.19,Yh))}if(e.box(d,c,l,a,27.16,r?1.86:2.61,1.56,Oc),e.box(Q(d,l,r?-.99:-1.35),c,l,a,25.39,.076,1.65,u),r||e.box(Q(d,l,1.35),c,l,a,27.12,.112,1.73,u),Kh(e,Q(d,a,-.8),c,l,r?18.39:25.04,r?1.64:2.32,r?18:s?17:16),Kh(e,Q(d,a,.81),c.clone().negate(),l,r?18.39:25.04,r?1.64:2.32,19),n===0){e.box(Q(d,l,-1.99),c,l,a,5.25,.99,.67,zc);for(let f=-2;f<=2;f++){let m=Q(d,c,f*1.03,l,-1.99,a,-.4);e.tube(Q(m,a,-.17),m,.354,1,16,.39),e.tube(Q(m,a,-.19),Q(m,a,-.173),.275,32,14,.275,1,!0,f+2)}}}function _a(i,e,t,n,s=21,r=14,a=1.3,o=1.58){let{p:c,f:l,right:h,u}=Ot(i,t,n*12.83),d=Q(c,u,o),f=l.clone().multiplyScalar(-n);e.box(d,l,u,h,r+.23,a+.19,.16,zc);let m=Q(d,h,-n*.098);Kh(e,m,f,u,r,a,s,0,s>=24&&s<=26?.08333:1),(s===22||s===23)&&e.box(Q(d,u,-a*.5-.09,h,-n*.05),l,u,h,r,.064,.13,vp);for(let x of[-.35,.35])e.box(Q(c,l,r*x,u,(o-.4)*.5),h,u,l,.15,o+.9,.19,wa)}function oy(i,e,t,n){let{p:s,f:r,u:a,right:o}=Ot(i,t,n*12.87),c=Q(s,a,-.92),l=Q(s,Ne,9.34,o,-n*.85),h=Q(l,o,-n*3.58,Ne,.49);e.tube(c,l,.154,wa,7,.069),e.tube(l,h,.082,wa,6,.053),e.box(h,o,a,r,1.88,.161,.66,1),e.box(Q(h,a,-.103),o,a,r,1.65,.074,.57,Yh),i.world===2&&(e.box(Q(l,o,-n*1.25,a,.059),o,a,r,2.77,.093,.23,n>0?13:6),e.beam(Q(s,Ne,2.62,o,-n*.39),Q(s,Ne,7.44,o,-n*.81),.14,.11,n>0?13:6))}function Xh(i,e,t,n){let{p:s,f:r,right:a}=Ot(i,t),o=i.world,c=o===2,l=c?2:o===1?7:o===3?10:3,h=c?13:o===3?5:6;for(let u of[-1,1]){let d=Q(s,a,u*15.3),f=Q(d,Ne,n,a,-u*9.56),m=Q(d,Ne,-6);e.beam(m,f,2.66,3.8,l),e.tube(Q(d,Ne,-80),m,3.1,9,10,3.6),e.beam(Q(d,Ne,-3.69),Q(s,Ne,-3.69),2.64,6.11,9),e.beam(Q(m,r,-1.96),Q(f,r,-1.96),.38,.29,c?h:1),e.beam(Q(m,r,1.96),Q(f,r,1.96),.26,.2,h),e.box(Q(f,Ne,.34),a,Ne,r,2.88,.73,3.83,l),e.box(Q(f,Ne,.86),a,Ne,r,.56,.47,.77,5);for(let x of[-1,1])for(let g=0;g<12;g++){let p=t+x*(24+g*6.28);if(p>i.total+76||p<-86||i.jumps.some(w=>p>w.pos-5&&p<w.end+5))continue;let b=m.clone().lerp(f,.515+.042*g).addScaledVector(r,x*1.5),y=hi(i,p,u*13.26,.37),v=Q(y,Ne,-.7);if(b.clone().sub(y).length()>102)continue;let _=c?b.clone().lerp(y,.82):y;e.tube(b,_,.098,l===7?3:12,6,c?.079:.068,1,!1),e.tube(v,Q(y,Ne,.29),.263,l,6,.18),e.box(Q(y,Ne,-.91,a,-u*.49),a,Ne,r,2.5,1.1,.83,9),c&&e.tube(_,y,.079,u>0?13:6,6,.074,1,!1)}}e.box(Q(s,Ne,n*.72),a,Ne,r,16.59,1.24,2.71,l),e.box(Q(s,Ne,n*.72-.63),a,Ne,r,16.52,.149,2.84,h)}function bp(i,e,t,n,s){let r=sy(s),a=Qe(e,iy,ny,{signs:re(r),pattern:re(n.asphalt)}),o=new jt,c=new jt,l=new jt,h=new jt,u=jh(t);for(let[d,f]of u){ry(t,o,c,d,f);for(let m=Math.ceil(d/32)*32;m<f;m+=32)if(!t.checks.some(x=>Rr(x-m)<5)&&(t.world===2||m<61||m>t.total-66||m%128===0&&t.world!==3))for(let x of[-1,1])(t.world===2||m<69||x===(m%64?-1:1))&&oy(t,c,m,x)}t.checks.forEach((d,f)=>ay(t,l,d===0?22:d,f));for(let d of[-26,-7,11,33,t.total-16,t.total+16])for(let f of[-1,1])_a(t,h,d,f,d===-7||d===33?19:d===11?20:21,15.34,1.44,1.57);for(let d of t.bends){for(let f=d.s+14;f<d.end-7;f+=d.tight?30:42)t.checks.some(m=>Rr(m-f)<13)||_a(t,c,f,-d.sign,d.sign>0?23:22,12.6,1.68,1.97);for(let f of[50,100]){let m=d.s-f+12;m<44||t.jumps.some(x=>m>=x.pos-15&&m<=x.end+3)||t.checks.some(x=>Rr(x-m)<6)||Rr(Oe(t.curve,m))>.002||_a(t,c,m,d.sign,f===50?26:25,1.47,1.31,1.71)}}for(let d of t.jumps)for(let f of[-1,1])_a(t,c,d.pos-17,f,29,12,1.26,1.57);for(let d of t.pads){let f=d.pos-7;f<41||Rr(Oe(t.curve,f))>.003||t.checks.some(m=>Rr(m-f)<13)||_a(t,h,f,d.x<0?-1:1,28,10.67,1.19,1.57)}!t.world||t.world===2?(Xh(t,l,[87,74,78][t.level],t.world===2?71:52),Xh(t,l,t.total-58,44)):t.world===3&&Xh(t,l,t.total-58,62);for(let[d,f]of[[o,!0],[c,!1],[l,!0]])et(i,d.geometry(),a,!0,f);return i.userData.boards=et(i,h.geometry(),a,!0,!1),r}function yp(i,e,t,n=0){let s=new Rs,r=jf(e,i,t["sky"+i.world]);s.userData.track=i,Xf(s,e);let a={mirrorMap:re(null),mirrorVP:re(new ft),mirrorOn:re(0)};s.userData.mirror=a;let o=xp(s,e,i,t,a),c=bp(s,e,i,t,n),l=i.world===2?gp(i,s,e):hp(s,e,i,t);s.traverse(u=>{u.isMesh&&u.material!==o&&u.layers.isEnabled(0)&&u.layers.enable(3)}),fp(s,e,i,t);let h=i.world===0?up(i,s,e,l):null;return e.haveEnv.value=0,{scene:s,t:i,mirror:a,env:r,terrain:l,dispose(){h?.dispose(),c.dispose(),Yf(s)}}}function Jh(i,e,t,n=null){let{s,x:r,air:a=0,v:o=0,dx:c=0,turn:l=0,spin:h=0,vy:u=0,lean:d=0,dive:f=0,stroke:m=0,braking:x=!1,pov:g=!1}=t,p=ep(e,i,s,r,a,a?Math.atan2(u,Math.max(28,o))*.65:0);i.root.rotation.y=-Math.atan2(c,Math.max(15,o))*.71-l*.064,i.tune({wheelAngle:l*.32,spin:h,lean:d,dive:f,stroke:m,brake:Number(x),air:a,pov:g,rpm:t.rpm,boost:t.boost});let{p:b,f:y,u:v,right:_}=p;return n&&(n.station.value=s,n.across.value=r,n.focusP.value.copy(b),n.focusR.value.copy(_),n.focusF.value.copy(y),n.focusH.value=a,n.speed.value=o,n.braking.value=Number(x)),p}function Bc(i,e,t,n,s,r=.635,a=0){let{p:o,f:c,right:l,u:h}=e;i.position.copy(o).addScaledVector(l,Math.sin(t)*s).addScaledVector(c,-Math.cos(t)*s).addScaledVector(h,n);let u=Q(o,h,r);a&&u.addScaledVector(l,Math.cos(t)*a).addScaledVector(c,Math.sin(t)*a),i.up.copy(Ne),i.lookAt(u),i.updateMatrixWorld()}var{abs:zs,sin:Gn,cos:Vc,min:Os,max:tn,PI:Zh,exp:_p,atan2:cy}=Math;function Ma(i,e){zs(i.fov-e)>.007&&(i.fov=e,i.updateProjectionMatrix())}function wp(){return{yaw:0,velocity:0,turn:0,tilt:0,uphill:0,height:0,speed:0,bump:0,zoom:0,prev:-3e4,orbit:.63,sky:1.04,reach:6.16,bearing:0,mode:-1,fadeIn:0}}var Cr=[["Poursuite","Chase"],["Haute","High"],["Capot","Hood"],["Cockpit","Cockpit"]];function Mp(i,e,t,n,s,r,a,o,c,l,h=!1){let{p:u,f:d,right:f,u:m}=s,x=i.aspect,g=n.s,p=n.x,b=zs(e.prev-g)>12||e.mode!==a||e.reverse!==o||l<0;e.prev=g,e.mode=a,e.reverse=o;let y=(ie,xe,ve)=>e[ie]=b?xe:Mt(e[ie],xe,1-_p(-Os(.14,l)*ve)),v=!!n.air,_=n.air||zn(t,g),w=y("speed",n.v,6),S=a===1,C=a>1&&!o,E=Be(1.43-x,0,1),M=y("zoom",n.boost>0?1:0,n.boost?.15*64:4),k=y("turn",Be(cy(n.dx,tn(18,w)),-.36,.36),5.2),N=Oe(t.heading,g+Os(34,9+w*.39))-Oe(t.heading,g),D=y("yaw",N*(C?.16:.33)+k*(C?.66:.43),7.4),O=y("uphill",(On(t,g+12,p,!1)-On(t,g-4,p,!1))/16,8.5),L=y("height",_,v?13:18),A=h?0:1,B=Gn(c*67)*Gn(c*19.4)*.009*Os(1,w/56)*A,P=Vc(c*86)*e.bump*.082*A;e.bump*=_p(-tn(l,0)*12);let F=Oe(t.heading,g)+D,H=A*(Gn(c*43)*e.bump*.086+B),$=h?0:(w-46)*.087+M*3.35;if(o){Ma(i,61+E*17),i.up.copy(Ne),i.position.copy(u).addScaledVector(f,-.15).addScaledVector(m,2.4).addScaledVector(d,5.75);let ie=Q(u,m,.97,d,-7.2);i.lookAt(ie)}else if(C){let ie=a===3;Ma(i,(ie?79.3:65)+$+E*14);let xe=ie?r.spec.seat:[0,1.19,.51];r.body.updateWorldMatrix(!0,!1),i.position.fromArray(xe),ie&&(i.position.z-=[.063,.151,0,.089,.161][r.index]),i.position.applyMatrix4(r.body.matrixWorld),i.position.addScaledVector(Ne,B*.45+P*.54),i.up.copy(m).addScaledVector(f,n.lean*.38).normalize();let ve=ue(Gn(F),O+(ie?-[.109,.121,.092,.114,.11][r.index]:-.122)+n.vy*.007+n.dive*.2+P*.031,-Vc(F));v&&(ve.y-=.03),i.lookAt(ve.add(i.position))}else{let ie=(S?8.26:6.54)+(S?1.39:1.83)*E+.15*M*A,xe=(S?4.1:2.55)+E*.54+L*.46+B+P,ve=Oe(t.heading,g)+k*.44+N*.09,X=On(t,g,p,!1)+xe-O*ie+tn(0,L-.1)*.39;X=tn(X,On(t,g-ie,p,!0)+1.16);let te=Be(p+ie*Gn(Oe(t.heading,g)-ve),-10.08,10.08)-p;i.position.set(u.x-ie*Gn(ve),X,u.z+ie*Vc(ve)),i.position.addScaledVector(f,te*.32+H);let me=ue(Gn(F),O-(S?.175:.111)-L*.018+P*.22,-Vc(F));i.up.copy(Ne).addScaledVector(f,-f.y*.47+n.lean*.32*A).normalize(),i.lookAt(me.add(i.position)),Ma(i,(S?60:54.3)+E*17+$)}return i.updateMatrixWorld(),M}var Qh=i=>Math.max(6.93,Math.min(26,8.34/i+.91));function Sp(i,e,t,n="wide",s=!1,r=0,a=!1){let o=i.aspect,c=n==="portrait",l=n==="short",h=e.orbit+(a?0:r*.065),u=e.sky+(a?0:r*.07),d=Be(1.74/o,.76,3.8),f=a?36:c?51:l?37:35.4,m=e.reach*(a?1:c?tn(1.07,1.66/o*.61):tn(1.08,d*1.04));if(Ma(i,f),Bc(i,t,h,u,m,.674,0),a)return;let x=5,g=-5,p=5,b=-5;for(let S of[-.968,.968])for(let C of[-2.4,2.4])for(let E of[.11,1.31]){let M=Q(t.p,t.right,S,t.f,E>1?C*.66:C,t.u,E).project(i);x=Os(x,M.x),g=tn(g,M.x),p=Os(p,M.y),b=tn(b,M.y)}let y=g-x,_=Os(1,(c?1.79:1.168)/y,(c?.43:1.09)/(b-p)),w=i.projectionMatrix;w.elements[0]*=_,w.elements[5]*=_,w.elements[8]=.5*(x+g)*_-(c?0:s?.376:.347),w.elements[9]=.5*(p+b)*_-(c?.366:l?.084:.11),i.projectionMatrixInverse.copy(w).invert(),i.userData.shifted=!0}function Tp(i,e,t,n){let{s,x:r}=t,a=Be(1.46-i.aspect,0,1),o=e.jumps.find(_=>s>=_.pos-29&&s<=_.end+68),c=139,l=Math.floor((s+22)/c),h=(s+22)/c%1,u=(l+e.level*2)%5,d=_=>Be(_,-10.54,10.54),f=s,m=r,x=2.3,g=0,p=3.12,b=.74;if(o){let _=(s-o.pos+29)/(o.end-o.pos+97),w=Oe(e.curve,o.end+74)<0?1:-1,S=tn(4.5,8.5+1.6*Gn(_*Zh));f=s+7.13-14.4*_,m=d(r+w*S),x=2.59+1.33*Gn(_*Zh)+tn(0,6.6-zs(m-r))*.67,g=(t.air||zn(e,s))*.76,p=3.33}else if(u===0){let _=e.index%2?1:-1;f=s+8.94-3.01*h,m=d(r+_*(3.46+4*h)),x=2.46-.84*h,p=3.02}else u===1?(f=Os(e.total+98,(l+.54)*c-22),m=Oe(e.curve,f)>=0?10.32:-10.32,x=3.87,p=3.27):u===2?(f=s-11.52+h*4.43,m=d(r-3.92+h*7.61),x=5.44-1.11*h,p=4.09,b=1.08):u===3?(f=s+10.06+h*8.01,m=d(r+7.23-12.65*h),x=4.61-h*2.17,p=3.98):(f=s-6.02-h*3.35,m=d(r+(l%2?-1:1)*6.07),x=1.54+h*.49,p=2.97);f=Be(f,-35,e.total+108),hi(e,f,m,x+g,i.position,!o);let y=Q(n.p,n.u,b);if(o)i.position.y=tn(i.position.y,On(e,f,m,!0)+1.88);else if(zs(f-s)<5.4&&zs(r-m)<3.45){let _=(1-$e(0,5.4,zs(f-s)))*(1-$e(0,3.45,zs(r-m)));i.position.y+=_*3.35}let v=y.distanceTo(i.position);i.up.copy(Ne),i.lookAt(y),Ma(i,Be(Math.atan2(p*(1+.84*a),v)*360/Zh,11.8+5.9*a,63+a*21)),i.updateMatrixWorld()}var{sin:gn,cos:nn,abs:b4,min:ed,max:td,sqrt:ly,PI:id}=Math,hy=2*id,dy=`
 varying vec3 p,n,local;
 varying vec2 st;
 attribute vec2 trim;
 varying vec2 fabric;
 void main(){
  p=(modelMatrix*vec4(position,1.)).xyz;
  n=normalize(mat3(modelMatrix)*normal);
  local=position;st=uv;fabric=trim;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,uy=It+`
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
 }`,Sa=class{constructor(){this.p=[],this.st=[],this.trim=[],this.idx=[]}surface(e,t,n,s){let r=this.p.length/3;for(let a=0;a<=e;a++)for(let o=0;o<=t;o++){let c=o/t,l=a/e,[h,u,d,f=1]=s(c*hy,l,a,o);if(this.p.push(h,u,d),this.st.push(c,l),this.trim.push(n,f),a&&o){let m=r+a*(t+1)+o;this.idx.push(m-t-2,m-1,m,m-t-2,m,m-t-1)}}}rings(e,t,n=14){this.surface(e.length-1,n,t,(s,r,a)=>{let[o,c,l,h,u,d=1]=e[a];return[o+h*nn(s),c+u*gn(s),l,d]})}oval(e,t,n,s,r,a,o,c=14){this.surface(9,c,o,(l,h)=>{let u=(h-.5)*id;return[e+nn(u)*nn(l)*s,t+gn(u)*r,n+gn(l)*nn(u)*a,.76+h*.26]})}build(){let e=new pt;return e.setAttribute("position",new Rt(this.p,3)),e.setAttribute("uv",new Rt(this.st,2)),e.setAttribute("trim",new Rt(this.trim,2)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function fy(i){let e=new Sa;for(let t of[-1,1]){let n=(s=0)=>(i+s)*t;e.rings([[n(.042),-.059,-.151,.029,.035,.68],[n(.036),-.055,-.146,.046,.054,.83],[n(.028),-.051,-.131,.046,.052],[n(.022),-.042,-.104,.043,.049],[n(.021),-.041,-.101,.043,.048],[n(.019),-.037,-.091,.039,.045],[n(.018),-.032,-.082,.04,.045],[n(.017),-.027,-.077,.036,.042]],1,20),e.rings([[n(.021),-.039,-.093,.037,.04,.76],[n(.018),-.022,-.076,.038,.045,.93],[n(.013),-.012,-.062,.04,.05],[n(.01),.003,-.048,.043,.053],[n(.012),.008,-.034,.046,.055],[n(.015),.012,-.024,.045,.051,.98],[n(.019),.012,-.012,.037,.049,.79],[n(.024),.014,-.002,.032,.043,.64]],0,24);for(let s=0;s<4;s++){let r=.051-.0232*s,a=.0125-68e-5*s;e.surface(16,12,2,(o,c)=>{let l=-.48+c*2.88,h=.0335-s*47e-5+a*nn(o)*1.13,u=1-.92*Ep(c);return[n(h*nn(l)+.002),r-.006*c+a*gn(o)*u,-.01+h*gn(l)*u+.014*Ep(c),.96-.45*c]}),e.oval(n(.021),r-.004,-.026,.018,a,.024,2,12),e.oval(n(.033),r-.004,-.025,.006,a*.76,.018,6,9)}e.rings([[n(-.022),.001,-.059,.012,.017,.84],[n(-.028),.019,-.044,.018,.02],[n(-.027),.036,-.024,.016,.018],[n(-.025),.045,-.012,.015,.017],[n(-.028),.052,-.001,.014,.013],[n(-.031),.054,.013,.009,.009],[n(-.031),.054,.019,.002,.001]],2,16)}return e.build()}function Ep(i){return Be((i-.85)/.15,0,1)}function py(){let i=new Sa;i.oval(0,-.409,-.048,.24,.276,.127,5,21),i.oval(0,-.19,-.034,.083,.125,.085,6),i.surface(32,42,7,(e,t)=>{let n=(t-.5)*id,s=td(0,nn(n))**.61;return[gn(e)*.126*s,gn(n)*.143-.017,-.142*nn(e)*s-.012-.008*t,ed(1,.54+.67*t)]});for(let e of[-1,1])i.oval(e*.188,-.246,-.015,.082,.08,.096,5),i.oval(e*.116,-.021,.001,.012,.029,.028,6),i.oval(e*.122,-.021,.001,.009,.014,.014,3),i.rings([[e*.152,-.211,.002,.039,.011],[e*.14,-.225,.067,.039,.014],[e*.094,-.368,.083,.039,.079],[e*.068,-.533,.066,.029,.052]],4);return i.build()}function Ap(i){let e=new Sa;return e.surface(27,16,5,(t,n)=>{let s=i?.076-.015*n:.063-.024*n,r=.003*(.63*gn(n*61+nn(t))+.46*nn(n*25+gn(t*2))),a=(s+r)*ed(1,.34+n*7,.43+(1-n)*9);return[nn(t)*a,gn(t)*a,n,ed(1,.63+n*2,1.21-.48*n)]}),e.build()}function Rp(i,e,t,n,s,r){let a=ue(...t),o=Qe(s,dy,uy,{paint:r}),c=(y,v)=>et(y,v,o,!1,!1,3),l=[.167,.17,.171,.178,.177][n],h=c(i,py()),u=c(e,fy(l));h.position.copy(a).add(ue(0,0,-.076));let d=Ap(!0),f=Ap(!1),m=[-1,1].map(y=>({upper:c(i,d),lower:c(i,f),s:y,socket:a.clone().add(ue(y*.195,-.242,-.074)),offset:ue(y*(l+.022),-.039,-.085),wrist:ue(),elbow:ue()})),x=ue(0,0,1),g=ue(),p=ue();function b(y,v,_){g.subVectors(_,v),y.scale.z=g.length(),y.position.copy(v),y.quaternion.setFromUnitVectors(x,g.normalize())}return{update(y){h.visible=!y;for(let v of m){let{upper:_,lower:w,s:S,socket:C,offset:E,wrist:M,elbow:k}=v;M.copy(E).applyQuaternion(e.quaternion).add(e.position),g.subVectors(M,C);let N=td(.001,g.length());g.normalize(),p.set(S*.41,-1,-.12),p.addScaledVector(g,-g.dot(p)).normalize();let D=ly(td(.009,.289*.289-.25*N*N));k.lerpVectors(C,M,.48).addScaledVector(p,D*.8),b(_,C,k),b(w,k,M),_.visible=!y}},dispose(){for(let y of[h.geometry,u.geometry,d,f])y.dispose();o.dispose()}}}var{cos:Gc,sin:Ta,PI:Hc,sqrt:my}=Math,gy=`
 attribute vec2 finish;
 varying vec3 p,n,mm;
 varying vec2 trim;
 void main(){
  mm=position*1000.;
  p=(modelMatrix*vec4(position,1.)).xyz;
  n=mat3(modelMatrix)*normal;
  trim=finish;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,xy=It+`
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
 }`,Wc=class{constructor(){this.pos=[],this.finish=[],this.idx=[]}ring(e,t,n,s){let r=this.pos.length/3;for(let a=0;a<t;a++)for(let o=0;o<e;o++){let[c,l,h,u=1]=s(o,a);if(this.pos.push(c*.001,l*.001,h*.001),this.finish.push(n,u),!a)continue;let d=r+a*e+o,f=r+a*e+(o+1)%e;this.idx.push(d-e,d,f,f,f-e,d-e)}}pad(e,t,n,s,r,a,o,c,l=0,h=0){let u=Math.min(a*.34,o*.64,2),d=s*.5,f=r*.5,m=Math.min(o,d-.01,f-.01),x=[[u*1.11,0,1],[u*.33,u*.17,.95],[0,u,.79],[0,a,.29]],g=m>=4.5?6:3,p=g*4,b=this.pos.length/3;this.ring(p,4,c,(y,v)=>{let[_,w,S]=x[v],C=Math.floor(y/g),E=Hc*.5*(C+y%g/(g-1)),M=(C<2?1:-1)*(f-m)+Ta(E)*(m-_),k=(C===0||C===3?1:-1)*(d-m)+Gc(E)*(m-_);return[e+k+l*M,t+M,n+w+h*M,S]});for(let y=1;y<p-1;y++)this.idx.push(b,b+y,b+y+1)}disc(e,t,n,s,r,a,o=!1){let c=o?88:s<3?10:32,l=Math.min(r*.33,s*.16,1.3),h=this.pos.length/3,u=[[s-l,0,1],[s-l*.32,l*.22,.95],[s,l,.82],[s,r,.33]];this.ring(c,4,a,(d,f)=>{let[m,x,g]=u[f],p=d*Hc*2/c,b=o&&f>1?m-.45*(d%2):m;return[e+b*Gc(p),t+b*Ta(p),n+x,g]});for(let d=1;d<c-1;d++)this.idx.push(h,h+d,h+d+1)}finishMesh(){let e=new pt;return e.setAttribute("position",new ut(new Float32Array(this.pos),3)),e.setAttribute("finish",new ut(new Float32Array(this.finish),2)),e.setIndex(this.idx),e.computeVertexNormals(),e}};function vy(i){let e=new Wc,t=[170,175,178,185,180][i],n=(s,r,a)=>e.ring(20,5,a,(o,c)=>{let l=o*Hc/10,h=(s+(r-s)*c*.25)/t,u=17.33+.36*Ta(c*Hc*.25),d=t+u*Gc(l);return[Ta(h)*d,Gc(h)*d,Ta(l)*u,.95-.23*Math.abs(c*.5-1)]});n(-7.3,7.3,9);for(let s of[-1,1]){n(s*8.15,s*10.34,5),n(s*11.19,s*12.98,4);let r=s*(t-53);e.pad(r,42,38,28,125,7,9,1,-.078*s),e.pad(r-2.6*s,63,36,23,76,5,7,2,-.078*s),e.pad(r-3.63*s,83,34.8,13,2.4,1.6,1,4),s<0&&e.pad(r-3.63*s,83,34.7,2.4,13,1.6,1,4),e.pad(s*100,0,-10,72,48,33,12,5,.11*s),e.pad(s*101,0,-12.1,69,44,6,9,2,.11*s),e.pad(s*101,0,-13.7,65,41,5,8,5,.11*s),e.disc(s*112,0,-15,17,4,1),e.disc(s*112,0,-20.4,15.2,6,1,!0),e.disc(s*112,0,-21.5,13.3,3,s>0?7:8),e.disc(s*112,0,-22.3,11.3,2,5),e.pad(s*112,6.6,-22.9,1.6,6.2,1.1,.8,4),e.pad(s*85,8.5,-17,13,13,6,3,1),e.pad(s*85,-8.5,-17,13,13,6,3,1),e.pad(s*85,8.5,-17.35,7.2,1.35,1,.65,4),e.pad(s*85,8.5,-17.55,1.35,7.2,1,.65,4),e.pad(s*85,-8.5,-17.35,7.2,1.35,1,.65,4)}e.disc(0,0,-24.4,27.5,10,5),e.disc(0,0,-25.5,25,4,1),e.disc(0,0,-26.5,22.6,3,5),e.disc(0,0,-27,20.5,2,2);for(let s=-1;s<=1;s++)e.pad(s*8.4,0,-28.5,5,18.3,2.1,1,s<0?3:4,-.44);e.pad(0,44,-20.6,105,19,12,7,5),e.pad(0,44,-21.76,99,13.6,4,5,1),e.pad(0,44,-22.56,96,11,3,4,5);for(let s=0;s<11;s++)e.pad(41-s*8.2,44,-23.03,5.9,4.2,1.9,1.5,10+s);return e.finishMesh()}var by=[[560,656.4,532.4],[560,761.4,250.4],[600,801.4,332.2],[610,861.2,279.9],[620,851.1,411.8]],yy=[[100,683.4,525],[145,785.2,244.3],[145,825.2,324.3],[145,885.2,274.3],[145,875.2,404.3]];function _y(i){let e=new Wc,[t,n,s]=by[i],r=i===1||i===3;for(let u of[-1,1]){let d=u*t,f=r?3:2;r?e.disc(d,n,s-.2,36.8,4,5):e.pad(d,n,s-.1,112.6,42.4,5,4,5);for(let m=-f;m<=f;m++){let x=r?2*my(1194.3936-(m*9.38)**2):110;e.pad(d,n+m*(r?9.38:7.6),s-1.6,x,2.7,6,1.22,2)}e.pad(d,n,s-3.7,23,6,5,2.4,1),e.pad(d,n,s-4.1,17,2,1.8,.88,6)}let[a,o,c]=yy[i],l=i?158.5:148.5,h=.141;for(let u of[-1,1]){e.pad(u*(a+1.6),o+l*.5,c+h*l*.5-1,2.8,l+3,4,1.2,1,0,h);let d=u<0;e.pad(0,o+(d?-1.4:l+1.4),c+h*(d?0:l)-1,a*2+2,2.85,4,1.2,1)}return e.pad(0,o-5,c-.5,a*.77,1.34,3,.6,6),e.finishMesh()}function Cp(i,e,t,n,s){let r=re(0),a=re(0),o=Qe(n,gy,xy,{paint:s,motor:r,charge:a}),c=et(e,vy(t),o,!1,!1),l=et(i,_y(t),o,!1,!1);return c.renderOrder=l.renderOrder=2,{update(h,u,d){c.visible=l.visible=h,r.value=u,a.value=d>0?1:0},dispose(){c.geometry.dispose(),l.geometry.dispose(),o.dispose()}}}var kp=[[.742,1.155,.328,[-.00916,.03957,.04904,-.10703,-.04108,-.31959]],[.875,.747,.47,[-.0066,-.05011,.05978,-.09691,-.05609,-.1621]],[.912,.768,.431,[-.0055,-.04997,.05408,-.06269,-.0584,-.15139]],[.998,.68,.461,[-.00942,-.02367,.08301,-.08089,-.09995,-.18526]],[.964,.836,.463,[.00153,-.07519,.0086,-.03914,96e-5,-.08163]]],wy=[[-52,740,858,463,843,1165],[-472,869,549,563,954,760],[-482,908,583,573,983,779],[-482,988,514,583,1068,695],[-502,972,639,588,1041,843]];function Pp(i,e,t){let n=wy[i];for(let s=0;s<3;s++){let r=e[t+s]*.1;if(r<n[s]-.7||r>n[s+3]+.7)return!1}return!0}function Ip(i){let[e,t,n]=kp[i],s=1/Math.hypot(1,n);return{pane:re(new at(e,t,s,n*s)),bladeA:re(new at),bladeB:re(new at),wiping:re(0),phaseRain:re(0)}}var Dp=`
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
 }`,My=`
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
 }`,Sy=`
 varying vec3 n;
 varying float shade;
 void main(){
  float a=abs(normalize(n).y);
  gl_FragColor=vec4((vec3(.003,.005,.008)+vec3(.023,.026,.031)*pow(a,9.))*shade,1.);
 }`;function Ty(i){let e=[],t=[],n=[],s=[];function r(o,c,l,h){let u=e.length/3,d=8;for(let f=0;f<l.length;f++){let[m,x,g,p,b]=l[f];for(let y=0;y<d;y++){let v=y/d*Math.PI*2;if(e.push(c*m,p+x*.87*Math.cos(v),b+g*.89*Math.sin(v)),t.push(0,Math.cos(v),Math.sin(v)),n.push(o,h),f){let _=u+f*d+y,w=u+f*d+(y+1)%d;s.push(_-d,_,w,w,w-d,_-d)}}}}i.forEach((o,c)=>{let l=Math.abs(o.w),h=[];for(let u=0;u<=22;u++){let d=u/22;h.push([.134+d*.866,.0052,.0061,0,.0149])}r(c,l,h,.45),r(c,l,[[.139,.0015,.002,0,.017],[.23,.005,.004,0,.023],[.44,.006,.005,0,.029],[.573,.007,.006,0,.031],[.73,.005,.005,0,.028],[.91,.004,.004,0,.021],[.993,.001,.002,0,.017]],1),r(c,l,[[0,.013,.012,0,.026],[.08,.011,.008,.003,.029],[.45,.006,.006,.011,.037],[.56,.006,.005,0,.038]],.76),r(c,l,[[.5,.008,.008,0,.037],[.52,.012,.011,0,.037],[.582,.012,.011,0,.037],[.6,.005,.007,0,.037]],1.15)});let a=new pt;for(let[o,c,l]of[["position",e,3],["normal",t,3],["part",n,2]])a.setAttribute(o,new ut(new Float32Array(c),l));return a.setIndex(s),a}function Lp(i,e,t){let{pane:n,bladeA:s,bladeB:r,phaseRain:a,wiping:o}=t,c=s.value,l=r.value,h=re(0);e===0?(c.set(.004,.033,.419,.642),l.set(0,0,0,0)):(c.set(.473,.045,2.982,-.594),l.set(-.022,.032,2.896,-.543));let u=Qe({},My,Sy,{pane:n,bladeA:s,bladeB:r,bend:re(kp[e][3]),crank:h}),d=et(i,Ty(e?[c,l]:[c]),u,!1,!1);return d.frustumCulled=!1,d.renderOrder=2,{update(f,m){if(d.visible=f,o.value=f?1:0,!f)return;let x=a.value=(m+1.548)%2.896;h.value=x>1.152?0:.5-.5*Math.cos(x*Math.PI/.576)},dispose(){d.geometry.dispose(),u.dispose()}}}var qc=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:W:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:S86qdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz1jjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz1jjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:jjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z1jjjb8AazazcjdfaAcufad2fadz1jjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;G9Mqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:SPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbdnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:oDllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgkpklbaiakpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),y=0;y<p.length;++y){var v=p.charCodeAt(y);b[y]=v>96?v-97:v>64?v-39:v+4}for(var _=0,y=0;y<p.length;++y)b[_++]=b[y]<60?n[b[y]]:(b[y]-60)*64+b[++y];return b.buffer.slice(0,_)}function c(p,b,y,v,_,w,S){var C=p.exports.sbrk,E=v+3&-4,M=C(E*_),k=C(w.length),N=new Uint8Array(p.exports.memory.buffer);N.set(w,k);var D=b(M,v,_,k,w.length);if(D==0&&S&&S(M,E,_),y.set(N.subarray(M,M+v*_)),C(M-C(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(y){var v=y.data;b.pending-=v.count,b.requests[v.id][v.action](v.value),delete b.requests[v.id]},b}function m(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([b],{type:"text/javascript"}),v=URL.createObjectURL(y),_=u.length;_<p;++_)u[_]=f(v);for(var _=p;_<u.length;++_)u[_].object.postMessage({});u.length=p,URL.revokeObjectURL(v)}function x(p,b,y,v,_){for(var w=u[0],S=1;S<u.length;++S)u[S].pending<w.pending&&(w=u[S]);return new Promise(function(C,E){var M=new Uint8Array(y),k=++d;w.pending+=p,w.requests[k]={resolve:C,reject:E},w.object.postMessage({id:k,count:p,size:b,source:M,mode:v,filter:_},[M.buffer])})}function g(p){var b=p.data;if(!b.id)return self.close();self.ready.then(function(y){try{var v=new Uint8Array(b.count*b.size);c(y,y.exports[b.mode],v,b.count,b.size,b.source,y.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:v},[v.buffer])}catch(_){self.postMessage({id:b.id,count:b.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,b,y,v,_){c(r,r.exports.meshopt_decodeVertexBuffer,p,b,y,v,r.exports[l[_]])},decodeIndexBuffer:function(p,b,y,v){c(r,r.exports.meshopt_decodeIndexBuffer,p,b,y,v)},decodeIndexSequence:function(p,b,y,v){c(r,r.exports.meshopt_decodeIndexSequence,p,b,y,v)},decodeGltfBuffer:function(p,b,y,v,_,w){c(r,r.exports[h[_]],p,b,y,v,r.exports[l[w]])},decodeGltfBufferAsync:function(p,b,y,v,_){return u.length>0?x(p,b,y,h[v],l[_]):a.then(function(){var w=new Uint8Array(p*b);return c(r,r.exports[h[v]],w,p,b,y,r.exports[l[_]]),w})}}})();var xn=[{name:"Altair R",shape:["Supercar","Supercar"],color:16777215,seat:[.345,.954,-.011],length:4.45,axle:2.64,tyre:.34,pitch:1.04,cyl:10},{name:"Aster 6",shape:["Coupé sport","Sport coupe"],color:16777215,seat:[.34,1.04,-.14],length:4.36,axle:2.46,tyre:.344,pitch:.93,cyl:6},{name:"Vesper GT",shape:["Grand tourisme","Grand tourer"],color:16777215,seat:[.35,1.057,-.38],length:4.86,axle:2.8,tyre:.356,pitch:1.11,cyl:12},{name:"Tornado V8",shape:["Muscle car","Muscle coupe"],color:16777215,seat:[.33,1.118,-.18],length:4.88,axle:2.78,tyre:.346,pitch:.79,cyl:8},{name:"Orion S",shape:["Berline sport","Sport sedan"],color:16777215,seat:[.354,1.18,.023],length:4.82,axle:2.75,tyre:.342,pitch:.89,cyl:6}],Hn=[["#e94917","Cuivre solaire","Solar copper"],["#1268d2","Bleu royal","Royal blue"],["#e3e7e3","Blanc nacré","Pearl white"],["#a10828","Rubis","Ruby"],["#14ad97","Lagune","Lagoon"],["#f5b11c","Safran","Saffron"],["#252933","Graphite","Graphite"],["#955ed5","Améthyste","Amethyst"]],Ey=[[16777215,.17,.48],[594459,.068,.25],[9808845,.065,.1],[11338260,.095,.24],[9900044,.26,.1],[14613247,.19,.3],[1119516,.16,.28],[527379,.29,.12],[16118510,.11,1],[16777215,.028,.97],[11580342,.245,.88],[7961731,.29,.74],[2698546,.23,.69],[4802900,.34,.81],[16295959,.3,.28],[15080460,.32,.27],[10724772,.39,.87],[16777215,.38,.28],[16186111,.2,.08],[6317677,.35,.5],[11974847,.27,.68],[5462114,.255,.47],[2631466,.89,.02],[2632237,.81,.01],[2631473,.76,.02],[3224118,.57,.01],[2959400,.65,.025],[3683640,.6,0],[2829361,.82,0],[9576988,.62,.01],[11432519,.61,.006],[15255206,.51,.02],[7366239,.37,.88],[9440534,.27,.28],[3736075,.32,.18],[856343,.185,.3],[13686239,.12,.66],[16738588,.18,.21],[7356709,.2,.18],[1184795,.73,.01],[2500401,.64,.12],[526859,.85,.02],[1581098,.34,.42]],Fp=`
 varying vec3 vP,vN,vLocal;varying vec4 fx;
 attribute vec4 finish;
 void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   vP=p.xyz;vLocal=position;vN=mat3(modelMatrix)*normal;
   fx=finish;
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,Up=It+`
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
 ${Dp}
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
 }`;async function Op(i,e=!1){let t=await fetch(fs("car"+i+(e?"-r":"")+".bin"));if(!t.ok||!t.body)throw Error("Missing model "+i);let[n]=await Promise.all([new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),qc.ready]),s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),a=4+s,o=r.submeshes.map(({g:c,i:l,v:h,vs:u,is:d})=>{let f=new Uint8Array(h*20),m=new Uint8Array(l*4);qc.decodeVertexBuffer(f,h,20,new Uint8Array(n,a,u)),a+=u,qc.decodeIndexBuffer(m,l,4,new Uint8Array(n,a,d)),a+=d;let x=new Float32Array(h*3),g=new Int16Array(h*3),p=new Float32Array(h*4),b=new Int16Array(f.buffer);for(let v=0;v<h;v++){for(let _=0;_<3;_++)x[v*3+_]=b[v*10+_]*1e-4,g[v*3+_]=b[v*10+3+_];p[v*4]=b[v*10+6]/512,p[v*4+1]=b[v*10+7]/512,p[v*4+2]=f[v*20+16],p[v*4+3]=f[v*20+17]/255,!e&&p[v*4+2]===39&&Pp(i,b,v*10)&&(p[v*4+2]=43)}let y=new pt;return y.setAttribute("position",new ut(x,3)),y.setAttribute("normal",new ut(g,3,!0)),y.setAttribute("finish",new ut(p,4)),y.setIndex(new ut(new Uint32Array(m.buffer),1)),y.computeBoundingSphere(),{geo:y,g:c}});return{meta:r,models:o,lite:e,dispose(){for(let c of o)c.geo.dispose()}}}var Ay=`varying vec2 v;
void main(){
 v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Ry=`varying vec2 v;uniform float height;
void main(){
 vec2 d=max(abs(v)-vec2(.195,.22),vec2(0.));
 float a=exp(-dot(d,d)*65.)*.85;
 gl_FragColor=vec4(.001,.002,.004,a*exp(-height*.64));
}`,Cy=[[.59,.712,-2.16],[.725,.758,-2.145],[.686,.782,-2.306],[.71,.872,-2.382],[.72,.88,-2.32]],ky=[[.67,.556,1.792],[.616,.662,1.819],[.609,.647,2.155],[.594,.72,2.398],[.62,.655,2.156]],Np=`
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
`,zp=`varying vec2 tc;varying float see;
 uniform float stopLight,night,front;
 void main(){
  float d=length(tc);
  float s=exp(-abs(tc.y)*60.-abs(tc.x)*9.);
  float a=pow(max(0.,1.-d*2.),3.)*.63+.75*s;
  vec3 color=vec3(2.,.044,.008)*a*(.21+stopLight*1.7+night*.4);
  if(front>.5)color=vec3(.69,.85,1.)*night*(.66*a+.46*s);
  gl_FragColor=vec4(see*color,1.);
 }`;function jc(i,e,t,n,s=!1){let{meta:r,models:a,lite:o}=i,c=[],l=[];for(let[O,L,A]of Ey){let B=new st(O);c.push(new at(B.r,B.g,B.b,L)),l.push(A)}let h={...Ip(r.model),details:re(t.interior),paint:re(new st(n)),stopLight:re(0),driver:re(0),modelIndex:re(r.model),low:re(Number(o)),ghost:re(Number(s)),swatches:re(c),metallic:re(l),livery:re(0)},u=Qe(e,Fp,Up,h,{side:Gt,transparent:s,depthWrite:!s,forceSinglePass:!0}),d=Qe(e,Fp,Up,h,{side:Gt,transparent:!0,depthWrite:!1,forceSinglePass:!0}),f=new Pi,m=new Pi,x=[],g=[];f.add(m);let p;for(let O of r.nodes){let L=new Pi;L.position.fromArray(O.t),L.quaternion.fromArray(O.q);let A=L;O.n.startsWith("Wheel")?(g.push(L),A=new Pi,L.add(A),x.push(A),f.add(L)):(O.n==="Steering_Wheel"&&(p=L),m.add(L));for(let B of O.p){let{geo:P,g:F}=a[B],H=et(A,P,F?d:u,!s&&!F,!1);s||H.layers.enable(3),H.renderOrder=F+1}}let b=Qe({},Ay,Ry,{height:re(0)},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),y=new zt(new mi(3.55,7.3),b);y.rotation.x=-Math.PI*.5,y.visible=!s;let v=[];if(!s){let[O,L,A]=Cy[r.model],B=Qe({},Np,zp,{strength:re(1),front:re(0),stopLight:h.stopLight,night:e.night},{transparent:!0,blending:us,depthWrite:!1,side:Gi});for(let P of[-1,1]){let F=new mi(1,1);F.getAttribute("position").array.fill(0);let H=et(m,F,B,!1,!1);H.frustumCulled=!1,H.position.set(O*P,L,A-.03),H.renderOrder=5,v.push(H)}if(e.region.value===2){let P=Qe({},Np,zp,{strength:re(1.57),front:re(1),stopLight:h.stopLight,night:e.night},{transparent:!0,blending:us,depthWrite:!1,side:Gi}),[F,H,$]=ky[r.model];for(let ie of[-1,1]){let xe=new mi(1,1);xe.getAttribute("position").array.fill(0);let ve=et(m,xe,P,!1,!1);ve.frustumCulled=!1,ve.position.set(F*ie,H,$),ve.renderOrder=5,v.push(ve)}}}let _=new Pi;_.add(f,y);let w=xn[r.model],S=g[0].position,C=g[2].position,E=new at(Math.abs(S.x),S.z,Math.abs(C.x),C.z),M=p?.quaternion.clone(),k,N,D=p&&!s?Rp(m,p,w.seat,r.model,e,h.paint):null;return{root:f,body:m,container:_,footprint:y,axles:E,uniforms:h,spec:w,index:r.model,tune({wheelAngle:O=0,spin:L=0,lean:A=0,dive:B=0,stroke:P=0,brake:F=0,air:H=0,pov:$=!1,rpm:ie=0,boost:xe=0}={}){m.rotation.z=A,m.rotation.x=B,m.position.y=P,x.forEach((pe,X)=>{pe.rotation.x=L*(X%2?-1:1),g[X].rotation.set(0,(X%2?Math.PI:0)-(X<2?O:0),0)}),p&&p.quaternion.copy(M).multiply(new Qi().setFromAxisAngle(ue(0,0,1),O*3.4)),$&&D&&!k&&(k=Cp(m,p,r.model,e,h.paint)),k?.update($,ie,xe);let ve=$&&e.region.value===2&&e.quality.value>0&&e.reduced.value<.5;ve&&!N&&(N=Lp(m,r.model,h)),N?.update(ve,e.lightClock.value),D?.update($),h.stopLight.value=F,h.driver.value=Number($),b.uniforms.height.value=H,y.visible=!s&&H<3},dispose(){_.removeFromParent(),D?.dispose(),k?.dispose(),N?.dispose(),u.dispose(),d.dispose(),y.geometry.dispose(),b.dispose(),v.forEach(O=>O.geometry.dispose()),v[0]?.material.dispose(),v[2]?.material.dispose()}}}var{min:B4,max:V4,round:Pr,floor:Py,abs:Iy}=Math,Bp={left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",start:"M4 12h16M13 5l7 7-7 7",race:"M5 22V3m0 1C10 0 15 7 21 3v11c-6 4-11-3-16 1m5-12v10m6-9v10m-11-5c5-4 10 3 16-1",time:"M11 1h3m-1.5 0v3M5 5L3 3m9 2a8.6 8.6 0 1 1-1 0zM12 14l4-5",cup:"M7 3h10v6a5 5 0 1 1-10 0zM7 5H3c0 3 0 6 4 6m10-6h4c0 3 0 6-4 6m-5 3v5m-5 2h10",car:"M3 16v4m18-4v4M2 16V11l3-6h14l3 6v5zM2 10h20M6 13h2m8 0h2",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",settings:"M3 6h4m4 0h10M3 18h10m4 0h4M7 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m6 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 12h11m4 0h3m-7 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0",camera:"M2 20V7h5l2-3h6l2 3h5v13zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",view:"M3 5h12v14H3zM15 10l6-3v10l-6-3",close:"M5 5l14 14m0-14L5 19",help:"M9 9a3 3 0 1 1 5 2.2l-2 2v1M12 17v.2M12 2a10 10 0 1 0 .1 0",info:"M12 12v5m0-10v.2M12 2a10 10 0 1 0 .1 0",download:"M4 16v5h16v-5M12 3v13m-5-5 5 5 5-5",reset:"M4 4v6h6M4 10a8.5 8.5 0 1 1 2 8",plus:"M4 12h16M12 4v16",minus:"M4 12h16",pause:"M8 5v14m8-14v14",play:"M6 3l14 9-14 9z",analyse:"M2 13h5l3-9 4 16 3-10 2 3h3",skip:"M5 5l11 7-11 7zM19 5v14",replay:"M3 8V3m0 5h5m-5 0a10 10 0 1 1 1 10m6-11 7 5-7 5z",ghost:"M4 20V10a8 8 0 1 1 16 0v10l-4-3-4 3-4-3zM9 9v1m6-1v1",gates:"M6 21V4h12v17M3 21h6m6 0h6M6 8h12",check:"M4 13l5 5L20 6",bend:"M5 21v-8a5 5 0 0 1 5-5h10M14 2l6 6-6 6",jump:"M2 19h20M3 17l8-6M6 12l6-4 5 2M17 5l3 5-5 3",route:"M4 20l5-16m11 16L15 4m-3 15v-4m0-4V9m0-4V4",pencil:"M4 16L17 3l4 4-13 13H4zM14 6l4 4",save:"M3 4h15l3 3v13H3zM7 4v6h9V4M7 20v-6h10v6",wheel:"M12 2a10 10 0 1 0 .1 0M3 10h18m-12 0 3 12 3-12",sound:"M4 9h4l5-5v16l-5-5H4zM17 8q4 4 0 8m2-11q7 7 0 14",mute:"M4 9h4l5-5v16l-5-5H4zM17 10l5 5m0-5-5 5",home:"M2 10l10-8 10 8M5 8v13h14V8m-9 13v-8h4v8",expand:"M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7"};function St(i){return`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${i==="pause"?4:2}" stroke-linecap="round" stroke-linejoin="round"><path d="${Bp[i]||Bp.right}"/></svg>`}function Ut(i,e,t="",n=""){return`<button type="button" class="${t}" data-cr="${i}" ${n}>${e}</button>`}var Ft=(i,e,t,n="")=>Ut(i,St(e),"vx-circle "+n,`aria-label="${t}" title="${t}"`);function Si(i,e=3){if(!Number.isFinite(i))return"—";let t=Math.round(i*10**e),n=Math.floor(t/10**e);return(n>=60?Py(n/60)+":":"")+String(n%60).padStart(2,"0")+"."+String(t%10**e).padStart(e,"0")}var Ra=i=>String(i).padStart(2,"0"),rd=[["Alpes","Alps"],["Canyon","Canyon"],["Baie","Bay"],["Volcan","Volcano"]],Ea=[["Club","Club"],["Sport","Sport"],["Pro","Pro"]],Dy=[["Alpes · Aurore","Alps · Dawn"],["Canyon · Soleil bas","Canyon · Low sun"],["Baie · Nuit de pluie","Bay · Rainy night"],["Volcan · Crépuscule","Volcano · Dusk"]],Ly=[["Découverte","Easy"],["Technique","Technical"],["Expert","Expert"]],Fy={race:["Course","Race"],cup:["Coupe","Cup"],time:["Chrono","Time trial"]},Uy=[["Or","Gold"],["Argent","Silver"],["Bronze","Bronze"]];function Aa(i,e){return i?e?i+(["","st","nd","rd"][i]||"th"):i+(i===1?"er":"e"):"—"}var $c='<div class="vx-logo"><i></i><span>Chrono <b>Rush</b></span></div>',Xc=(i,e,t)=>Ut(i,e,"vx-tab"+(t?" is-on":""),`aria-pressed="${t}"`),qi=(i,e,t="start",n="")=>Ut(i,`<span>${e}</span>${St(t)}`,"vx-primary "+n),Wn=(i,e,t)=>Ut(i,(t?St(t):"")+e,"vx-outline"),Ny=(i,e)=>'<i class="vx-difficulty">'+Array.from({length:3},(t,n)=>"<b"+(i>=n?' class="vx-lit"':"")+"></b>").join("")+"</i>";var Vp=(i,e)=>i.single?i.best?.best?Si(i.best.best):"—":i.result.place?Aa(i.result.place,e)+" · "+Si(i.result.time):"—";var Gp=(i,e)=>e?i:i.replace(".",","),Hp=(i,e)=>Gp((i.total/1e3).toFixed(2),e)+" km",zy=(i,e)=>`<span>${Hp(i,e)}</span><i></i><span>${i.bends.length} ${e?"turns":"virages"}</span><i></i><span>${i.jumps.length} ${e?"jumps":"sauts"}</span>`;function Oy(i,e,t){let[n,s,r]=Hn[i],a=e?r:s;return Ut("paint/"+i,"<i></i>","vx-color",`aria-label="${a}" title="${a}" style="--swatch:${n}" aria-pressed="${t===i}"`)}function Wp(i,e){return'<div class="vx-paints">'+Hn.map((t,n)=>Oy(n,e,i.color)).join("")+"</div>"}function By(i,e,t=!0){let n=xn[i.driver];return`<div class="vx-cardata"><div class="vx-carhead">${Ft("car/-1","left",e?"Previous car":"Voiture précédente")}${Ut("custom",`<small>${n.shape[e]} · ${Ra(i.driver+1)} / 05</small><strong>${n.name} ${St("pencil")}</strong>`,"vx-carname")}${Ft("car/1","right",e?"Next car":"Voiture suivante")}</div>
 ${t?Wp(i,e):""}</div>`}function Vy(i,e){let t=Math.min(...i.wx.subarray(0,i.total)),n=Math.max(...i.wx.subarray(0,i.total)),s=Math.min(...i.wz.subarray(0,i.total)),r=Math.max(...i.wz.subarray(0,i.total)),a=Math.min(227/(n-t),110/(r-s)),o=f=>[125+(i.wx[f]-(t+n)/2)*a,64-(i.wz[f]-(s+r)/2)*a].map(m=>m.toFixed(2)),c="";for(let f=0;f<i.total;f+=6)c+=(f?"L":"M")+o(f).join(",");c+="L"+o(i.total).join(",");let[l,h]=o(0),[u,d]=o(i.total);return`<svg class="vx-plot" viewBox="0 0 250 128" aria-label="${e?"Circuit map":"Tracé du circuit"}"><path fill="none" d="${c}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>${i.pads.map(f=>{let[m,x]=o(f.pos);return`<circle cx="${m}" cy="${x}" r="2.64" fill="var(--sun)"/>`}).join("")}<circle cx="${l}" cy="${h}" r="5" fill="#121c2c" stroke="white" stroke-width="2"/><circle cx="${u}" cy="${d}" r="5" fill="var(--sun)"/></svg>`}function Gy(i,e=!1){let{en:t}=i;return`<div class="vx-top">${e?Ut("back",St("left")+(t?"Back":"Retour"),"vx-outline"):$c}
 <div class="vx-tools">${Ft("photo","camera",t?"Photo mode":"Mode photo")}${Ft("help","help",t?"Controls":"Commandes")}${Ft("options","settings",t?"Settings":"Réglages")}</div></div>`}function qp(i){let{h:e,en:t}=i,{opts:n,t:s}=e,r=(b,y)=>t?y:b,a=n.mode==="cup",o=n.mode==="time",c=a?r("Coupe","Cup")+" · "+rd[s.world][t]+" &nbsp; "+(e.round+1)+" / 3":Dy[s.world][t],l=`<div class="vx-modes">${Object.entries(Fy).map(([b,y])=>Xc("mode/"+b,St(b)+y[t],n.mode===b)).join("")}</div>`,h="";o?h=`<div class="vx-medals">${s.spec.medals.map((b,y)=>`<span><b data-medal="${y}"></b>${b} s</span>`).join("")}</div>`:h=`<div class="vx-rivals">${St(a?"cup":"race")}${r("5 adversaires","5 rivals")} <i></i>${Ut("level",Ea[n.tier][t]+St("right"),"vx-level",`aria-label="${r("Niveau des pilotes","Rival level")} · ${Ea[n.tier][t]}"`)}</div>`;let u=s.spec.name[t],d=e.duel?r("Lancer le défi","Race challenge"):a?e.round?r("Manche ","Round ")+(e.round+1):r("Lancer la coupe","Start cup"):r("Départ","Start"),f=e.checkpoint,m=f?Ft("start","reset",r("Nouvelle course","New race"),"vx-restart"):"",x=f?qi("continue",r("Reprendre","Continue"),"play","cr-primary"):qi("start",d,"start","cr-primary"),g=e.duel?"":Wn("routes",a?r("Coupes","Cups"):r("Circuits","Tracks"),"grid"),p=f?`<div class="vx-record">${St("save")} ${xn[f.options.driver].name} · ${Si(f.list[0].clock,1)} s</div>`:e.duel?"":o?`<div class="vx-record">${r("Record","Best")} &nbsp; ${Vp(e,t)} ${Ut("ghost",St("ghost")+(e.ghost?r("Actif","On"):r("Inactif","Off")),"vx-ghost",`aria-pressed="${e.ghost}"`)}</div>`:a&&e.cup.rounds.length?Ut("standings",St("cup")+r("Classement de la coupe","Cup standings"),"vx-tablelink"):e.result.place?`<div class="vx-record">${r("Meilleur résultat","Best result")} &nbsp; ${Vp(e,t)}</div>`:"";return`<div class="vx-lobby">${Gy(i)}
 <div class="vx-launcher">
 ${e.duel?'<div class="vx-challenge">'+St("cup")+r("Défi entre amis","Friend challenge")+"</div>":l}
 <div class="vx-heading">
 <div class="vx-eyebrow">${c}${a?"":"<span> "+Ra(s.index+1)+" / 12</span>"}</div>
 <h1 class="vx-trackname${u.length>13?" vx-long":""}">${u}</h1>
 <div class="vx-line">${zy(s,t)}</div>
 </div>
 ${h}
 <div class="vx-cta">${x}${g}${m}</div>${p}
 </div>
 <div class="vx-paintbar">${By(n,t)}</div>
 <div class="vx-footer">${Ut("custom",St("car")+r("Garage","Garage"),"vx-footlink")}${Ut("credits",St("info")+r("Crédits","Credits"),"vx-footlink")}
 <span class="vx-hints">${n.auto||o?r("Accélération automatique","Auto acceleration"):r("Accélère avec ↑","Press ↑ to accelerate")}</span></div>
 </div>`}function qn(i,e,t="",n="",s="back",r=0){return`<div class="vx-veil ${n}"><div class="vx-pane"><header class="vx-panehead"><h2>${i}</h2>${Ft(s,"close",r?"Close":"Fermer")}</header><div class="vx-flow">${e}</div>${t?"<footer>"+t+"</footer>":""}</div></div>`}function kr(i,e,t,n){return`<div class="vx-selectrow"><div>${i}</div><div class="vx-pills">${t.map((s,r)=>Xc(e+"/"+r,s,r===n)).join("")}</div></div>`}function jp(i){let{h:e,en:t}=i,n=e.opts,s=xn[n.driver],r=Fa[n.driver],a=(u,d)=>t?d:u,o=(u,d,f)=>`<div class="vx-spec"><span>${u}</span><strong>${d}</strong><i><b style="width:${Pr(f*100)}%"></b></i></div>`,c=`<div class="vx-carhead">${Ft("car/-1","left",a("Précédente","Previous"))}<div class="vx-carname"><small>${s.shape[t]} · ${Ra(n.driver+1)} / 05</small><strong>${s.name}</strong></div>${Ft("car/1","right",a("Suivante","Next"))}</div>
 <div class="vx-specs">
 ${o(a("Vitesse de pointe","Top speed"),Pr(r.top*3.6)+" km/h",(r.top-43)/17)}
 ${o(a("Avec turbo","With boost"),Pr(r.nitro*3.6)+" km/h",(r.nitro-63)/16)}
 ${o("0 – 100 km/h",Gp((27.78/r.power).toFixed(2),t)+" s",(r.power-14)/7.6)}
 ${o(a("Adhérence","Grip"),Pr(100*r.grip/35)+"/100",(r.grip-22)/12.6)}
 </div>
 <div class="vx-palette"><span>${Hn[n.color][1+t]}</span>${Wp(n,t)}</div>
 ${kr(a("Bande de course","Racing stripe"),"stripe",[a("Aucune","None"),a("Blanche","White"),a("Noire","Black")],n.stripe)}
 <p>${a("Fais glisser la voiture pour tourner autour. En chrono et en défi, toutes les voitures ont les mêmes performances.","Drag to orbit the car. All cars share the same performance in time trials and challenges.")}</p>`,l=["V10","Flat-6","V12","V8","L6"][n.driver],h=Ut("rev",St("sound")+`<span>${a("Écouter","Listen")} · ${l}</span><b aria-hidden="true"></b>`,"vx-outline vx-listen",`aria-label="${a("Écouter le moteur","Listen to engine")} ${l}" aria-pressed="false"`);return qn("Garage",c,h+qi("back",a("Prêt","Ready"),"check"),"vx-side vx-garage","back",t)}function Xp(i){let{h:e,en:t}=i,{opts:n,t:s}=e,r=(u,d)=>t?d:u,a=n.mode==="cup",o=i.area??s.world,c=rd.map(([u,d],f)=>Ut("region/"+f,`<img src="${fs("region"+f+".webp")}" alt=""><b>${t?d:u}</b>`,"vx-scape",`aria-pressed="${f===o}"`)).join(""),l=Array.from({length:3},(u,d)=>{let f=o*3+d,m=vs(f),x=e.records[f]?.best,g=e.ranks[f][n.tier],p=e.cups[o][n.tier].rounds,b=e.slotAt(f)?St("save"):a?p[d]?Aa(p[d].findIndex(_=>_.id===0)+1,t):"—":e.single?x?Si(x):"—":g.place?Aa(g.place,t):"—",y=a?d===p.length%3:s.index===f,v=`<em>${Ra(f+1)}</em><div><b>${m.spec.name[t]}</b><span>${Ny(d)}${Ly[d][t]} · ${Hp(m,t)}</span></div>${Vy(m,t)}<strong>${b}</strong>${a?"":St("right")}`;return a?`<div class="vx-tr ${y?"is-on":""}">${v}</div>`:Ut("track/"+f,v,"vx-tr"+(y?" is-on":""),`aria-pressed="${y}"`)}).join(""),h="";if(a){let u=e.cups[o][n.tier],d=u.rounds.length>0&&u.rounds.length<3?r("Reprendre la coupe","Continue cup"):r("Choisir cette coupe","Select this cup");h=`<p>${r("Trois courses. Les six places rapportent 15, 11, 8, 6, 4 et 2 points.","Three races. Finish positions award 15, 11, 8, 6, 4 and 2 points.")}</p>${qi("track/"+o*3,d)}`}return qn(a?r("Coupes","Cups"):r("Circuits","Tracks"),`<div class="vx-areas">${c}</div><div class="vx-tracks">${l}</div>`,h,"vx-catalog","back",t)}function ad(i,e=!1){let{h:t,en:n}=i,s=t.opts,r=(h,u)=>n?u:h,a=kr(r("Niveau des adversaires","Rival level"),"tier",Ea.map(h=>h[n]),s.tier),o=(h,u,d)=>kr(h,u,[r("Non","Off"),r("Oui","On")],+d),c=`<p>${r("Club laisse plus de marge dans les virages. En Sport, les pilotes défendent leur place et cherchent les turbos. En Pro, ils freinent plus tard et anticipent les ouvertures.","Club gives you more room through corners. Sport drivers hold their line and chase boosts. Pro drivers brake later and anticipate gaps.")}</p>`;if(e)return qn(r("Adversaires","Rivals"),a+c,qi("back","OK","check"),"vx-side","back",n);let l=`${t.single||i.state!=="lobby"?"":a}
 ${t.single?"":kr(r("Aide à la direction","Steering assist"),"assist",[r("Libre","Off"),r("Légère","Light"),r("Forte","Strong")],s.assist)}
 ${t.single?"":o(r("Accélération automatique","Auto acceleration"),"auto",s.auto)}
 ${kr(r("Caméra","Camera"),"view",Cr.map(h=>h[n]),s.view)}
 ${o(r("Indications de virages","Turn guidance"),"guide",s.guide)}
 ${t.single?"":o(r("Noms des adversaires","Rival names"),"labels",s.labels)}
 ${kr(r("Graphismes","Graphics"),"quality",["Auto",r("Fluide","Fast"),r("Équilibré","Balanced"),r("Haute","High"),"Ultra"],s.quality+1)}
 ${o(r("Mouvements réduits","Reduced motion"),"reduced",s.reduced)}
 <div class="vx-res">${i.stage.canvas.width} × ${i.stage.canvas.height} &nbsp;·&nbsp; ${i.fps?Pr(i.fps)+" FPS":"WebGL 2"}</div>`;return qn(r("Réglages","Settings"),l,qi("back",r("Valider","Done"),"check"),"vx-side vx-options","back",n)}function $p(i){let{en:e,h:t}=i,n=(r,a)=>e?a:r,s=(r,a,o)=>`<div><kbd>${r}</kbd><span>${n(a,o)}</span></div>`;return qn(n("Au volant","Controls"),`<div class="vx-help">
 <p>${t.single||t.opts.auto?n("La voiture accélère toute seule. Tu gères la direction et le freinage.","The car accelerates automatically. You steer and brake."):n("Accélération manuelle. Garde la pédale de droite enfoncée pour accélérer.","Manual throttle. Hold the right pedal to accelerate.")}</p>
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
 <p>${n("Sur mobile, dirige avec le pouce gauche et freine à droite. Manette standard, stick gauche, LT pour freiner, RT pour accélérer, Y pour changer de vue et Start pour la pause.","On touchscreens, steer on the left and brake on the right. On a standard controller use the left stick, LT to brake, RT to accelerate, Y for camera and Start for pause.")}</p>
 <p>${n("Vise les chevrons jaunes pour le turbo. Garde ta vitesse sur les rampes bleues. Derrière une voiture, profite de son aspiration avant de déboîter.","Hit gold arrows to boost and take blue ramps at speed. Slipstream behind a car before you pull out to pass.")}</p>
 <p>${n("Après la course, ouvre le ralenti et choisis Analyse. La ligne montre le trajet enregistré. Elle devient jaune pendant le turbo et rouge au freinage. Change de pilote en bas à droite pour suivre un adversaire.","After finishing, open the replay and choose Analysis. The recorded line turns gold during boosts and red under braking. Switch drivers at the bottom right to follow a rival.")}</p>
 <p>${n("Le mode Chrono est celui des records du club et des défis. Les coupes et les courses gardent un classement local.","Time Trial counts towards club records and challenges. Cups and races keep local standings.")}</p></div>`,qi("back",n("Compris","Got it"),"check"),"vx-reference","back",e)}function Yp(i){let{en:e}=i,t=(s,r)=>e?r:s,n=(s,r)=>`<a href="${s}" target="_blank" rel="noopener noreferrer">${r} ↗</a>`;return qn(t("Crédits","Credits"),`<div class="vx-help">${$c}<p>${t("Simulation, tracés, décors et réalisation pour Pranarta.","Simulation, courses, scenery and direction for Pranarta.")}</p>
 <h3>${t("Voitures","Cars")}</h3>
 <p>${n("https://vinish.dev/free-3d-models/realistic-cars","Vinish.dev")} · ${n("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0")}<br>Mid-Engine Supercar, Rear-Engine Sports Coupe, Grand Tourer, Muscle Coupe, Sport Sedan.</p>
 <p>${t("Adaptations du maillage et des matériaux, occlusion ambiante, livrées, écrans et éclairage temps réel.","Adapted meshes and materials, baked ambient occlusion, liveries, displays and real-time lighting.")}</p>
 <h3>${t("Ciels et matières","Skies and materials")}</h3>
 <p>${n("https://polyhaven.com/license","Poly Haven")} · CC0</p>
 <h3>${t("Technologie","Technology")}</h3><p>Three.js · meshoptimizer · Web Audio</p>
 <p>${n(fs("credits.txt"),t("Sources et licences","Sources and licences"))}</p></div>`,qi("back",t("Retour","Back"),"left"),"vx-reference","back",e)}function Kp(i){let{h:e,en:t,pack:n}=i,s=(a,o)=>t?o:a,r=n.player;return qn("Pause",`<p class="vx-eyebrow">${e.t.spec.name[t]} · ${Si(r.clock)}</p>
 <div class="vx-paused">
 ${qi("resume",s("Reprendre","Resume"),"play")}
 ${Wn("photo",s("Mode photo","Photo mode"),"camera")}
 ${Wn("retry",s("Recommencer","Restart"),"reset")}
 ${Wn("recover",s("Dernière porte","Last checkpoint"),"gates")}
 ${Wn("options",s("Réglages","Settings"),"settings")}
 ${Wn("help",s("Commandes","Controls"),"help")}
 ${Wn("lobby",s("Retour au garage","Return to garage"),"home")}
 </div>
 ${n.race&&e.checkpoint?`<p>${i.h.failed||i.api.temporary?s("Sauvegarde temporaire.","Temporary save."):s("Course enregistrée sur cet appareil.","Race saved on this device.")}</p>`:""}`,"","vx-side vx-pause","resume",t)}function sd(i,e,t=!1,n=!0){let s="";for(let[r,a]of i.entries()){let o=t?a.pts+" pts":a.time?Si(a.time):"—",c=t?a.firsts?"× "+a.firsts+" "+St("cup"):"":n?xn[a.model].name:"";s+=`<li class="${a.id===0?"is-you":""}"><b>${Ra(r+1)}</b><span>${a.id?Jn[a.id]:e?"You":"Toi"}</span><small>${c}</small><strong>${o}</strong></li>`}return'<ol class="vx-results">'+s+"</ol>"}function Jp(i){let{en:e,h:t}=i;return qn(e?"Standings":"Classement",`<div class="vx-eyebrow">${rd[t.t.world][e]} · ${Ea[t.opts.tier][e]} · ${t.cup.rounds.length} / 3</div>${sd(t.cup.board,e,!0)}`,qi("back",e?"Back":"Retour","left"),"vx-side","back",e)}function Zp(i){let{en:e,pack:t,h:n,report:s}=i,r=(g,p)=>e?p:g,a=t.player,o=t.track,c=t.mode==="cup",l=s.old>0?a.clock-s.old:0,h=t.race?s.won?r("Victoire","Victory"):Aa(s.place,e)+" "+r("place","place"):s.best?r("Record","New best"):r("Arrivée","Finish");c&&s.over&&(h=s.cupPlace===1?r("Coupe gagnée","Cup victory"):r("Coupe · ","Cup · ")+Aa(s.cupPlace,e));let u=s.best&&!n.duel?r("Record personnel","Personal best"):l?(l<0?"−":"+")+Iy(l).toFixed(3)+" s":"",d=t.race?sd(s.results,e):`<p class="vx-eyebrow">${a.medal>=0?Uy[a.medal][e]+" &nbsp; ":""}${a.score.toLocaleString(e?"en-US":"fr-FR")} pts</p>
 <div class="vx-stats"><span>${a.pads} turbos</span><span>${a.falls} ${r("sorties","falls")}</span></div>`;c&&(d=`<div class="vx-modes">${Xc("table/0",r("Manche","Round")+" "+s.stage,!i.league)}${Xc("table/1",r("Classement","Standings"),i.league)}</div>${i.league?sd(s.board,e,!0):d}`);let f=n.duel?"retry":c&&s.over?"lobby":"next",m=n.duel?r("Rejouer","Retry"):c&&s.over?r("Garage","Garage"):c?r("Manche suivante","Next round"):r("Piste suivante","Next track"),x=`<div class="vx-cta">${qi(f,m)}${!c&&!n.duel?Ft("retry","reset",r("Rejouer","Retry")):""}${Ft("replay","replay",r("Revoir la course","Watch replay"))}${Ft("photo","camera",r("Photo","Photo"))}</div>`;return qn(h,`<div class="vx-eyebrow">${o.spec.name[e]}${t.race?" · "+Ea[t.tier][e]:""}</div><div class="vx-resulttime">${Si(a.clock)}<small>${u}</small></div>${d}
 ${n.failed?`<p>${r("Enregistrement impossible sur cet appareil.","Local save unavailable.")}</p>`:""}
 ${Ut("lobby",St("home")+r("Retour au garage","Back to garage"),"vx-tablelink")}`,x,"vx-side vx-end","lobby",e)}function Qp(i){let{en:e}=i,t=(n,s)=>e?s:n;return`<div class="vx-picture"><div class="vx-top">${Ut("back",St("left")+t("Retour","Back"),"vx-outline")}${qi("savePhoto",t("Enregistrer","Save photo"),"download")}</div>
 <div class="vx-photofoot"><div class="vx-tools">${Ft("zoom/-1","minus",t("Dézoomer","Zoom out"))}${Ft("zoom/1","plus",t("Zoomer","Zoom in"))}${Ft("angle","reset",t("Centrer","Recenter"))}</div>
 <span>${t("Glisse pour tourner · Pince pour zoomer","Drag to orbit · Pinch to zoom")}</span>
 ${i.photoPack?Wn("follow",i.follow?Jn[i.follow]:t("Ma voiture","My car"),"car"):""}</div></div>`}var Hy=[["Trajectoire","Racing line"],["Attaque","Passing"],["Défend l’intérieur","Defending inside"],["Turbo","Boost"],["Freinage","Braking"],["Saut","Jump"],["Aspiration","Slipstream"],["Vise le turbo","Aiming for boost"],["Cherche une ouverture","Looking for a gap"],["Retour en piste","Rejoining"],["Arrivée","Finished"],["Accélération","Accelerating"]],nd=(i,e)=>{i.textContent!==e&&(i.textContent=e)};function em(i,e){let t=i.layer.querySelector(".vx-analysis");if(!t)return;let{en:n,T:s}=i,r=e.tactic,a=r===1&&e.rival>=0,o=a?e.rival?Jn[e.rival]:s("toi","you"):"";nd(t.querySelector("strong"),Pr(e.v*3.6)+""),nd(t.querySelector("em"),i.pack.race?e.rank+" / 6":"TT"),nd(t.querySelector("b"),a?s("Tente de doubler ","Trying to pass ")+o:Hy[r][n]);let c=e.braking?"#ff785f":e.boost>0?"#ffc547":"#50ddff";t.dataset.tone!==c&&(t.dataset.tone=c,t.style.setProperty("--line",c))}function tm(i){let{en:e,replay:t}=i,n=(c,l)=>e?l:c,s=!!i.analysis,r=Ut("analysis",St("analyse")+"<span>"+n("Analyse","Analysis")+"</span>","vx-outline vx-inspect",`aria-label="${n("Analyse de la trajectoire","Analyse driving line")}" aria-pressed="${s}"`),a=i.follow?Jn[i.follow]:n("Toi","You"),o=s?`<section class="vx-analysis"><div>
 <span><em></em>${a}</span><small><strong></strong> km/h</small></div><b></b>
 ${t.moments(i.follow).length?Ut("moment",St("skip")+n("Temps fort suivant","Next highlight"),"vx-moment"):""}
 </section>`:"";return`<div class="vx-picture"><div class="vx-top">${Ut("back",St("left")+n("Résultats","Results"),"vx-outline")}<div class="vx-tools">${r}${Ft("camera","view",n("Caméra","Camera"))}${Ft("photo","camera",n("Mode photo","Photo mode"))}</div></div>${o}
 <div class="vx-scrub">${Ft("freeze",i.frozen?"play":"pause",i.frozen?n("Lecture","Play"):"Pause")}
 <span class="vx-playhead">${Si(i.at,1)}</span><input type="range" min="0" max="${t.duration}" step="0.00833" value="${i.at}" data-scrub aria-label="${n("Position","Playback position")}">
 ${Ut("rate",i.rate+"×","vx-rate")}${i.pack.race?Wn("follow",i.follow?Jn[i.follow]:n("Toi","You"),"car"):""}</div></div>`}var{abs:im,min:Ca,max:Yc,sin:Wy,cos:qy,PI:nm,round:od,floor:Z4}=Math;function ms(i,e){i.textContent!==String(e)&&(i.textContent=String(e))}function Ir(i,e){i.hidden!==!!e&&(i.hidden=!!e)}function sm(i){let e=(t,n)=>i?n:t;return`<div class="vx-hud" hidden>
 <div class="vx-bar"><i></i></div>
 <div class="vx-navi"><div class="vx-position"><strong>5</strong><span> / 6</span></div>
 <div class="vx-times"><strong>00.000</strong><span></span></div></div>
 <div class="vx-switches">${Ft("camera","view",e("Caméra","Camera")+" · V")}${Ft("recover","gates",e("Dernière porte","Last checkpoint")+" · C")}${Ft("pause","pause","Pause · P")}</div>
 <canvas class="vx-map" width="370" height="254" aria-hidden="true"></canvas>
 <div class="vx-next"><span></span><b></b></div>
 <div class="vx-event" role="status" hidden></div>
 <div class="vx-startlights" hidden></div>
 <div class="vx-nametags" aria-hidden="true">${Jn.slice(1).map(t=>'<div class="vx-tag" hidden><b></b>'+t+"</div>").join("")}</div>
 <div class="vx-tach"><div class="vx-hot"></div><div class="vx-digit"><b>0</b><div><em>N</em><span>km/h</span></div></div>
 <div class="vx-revs"><i></i></div></div>
 <div class="vx-pc"><span>← →</span> ${e("Tourner","Steer")} <span>↓</span> ${e("Frein","Brake")} <span>V</span> ${e("Caméra","Camera")} <span>B</span> ${e("Rétro","Look back")} <span>R</span> ${e("Repartir","Restart")}</div>
 <div class="vx-joy"></div>
 <div class="vx-pedals">
 <button class="vx-brake" type="button" aria-label="${e("Freiner","Brake")}"><i></i><b>${e("Frein","Brake")}</b></button>
 <button class="vx-gas" type="button" aria-label="${e("Accélérer","Throttle")}"><i></i><b>${e("Gaz","Gas")}</b></button>
 </div>
 <button type="button" class="vx-glance" aria-label="${e("Rétroviseur","Look back")}">${St("view")}</button>
 </div>`}function jy(i){let e=document.createElement("canvas"),t=e.width=370,n=e.height=254,s=e.getContext("2d"),r=Ca(...i.wx.subarray(0,i.total)),a=Yc(...i.wx.subarray(0,i.total)),o=Ca(...i.wz.subarray(0,i.total)),c=Yc(...i.wz.subarray(0,i.total)),l=Ca((t-60)/(a-r+1),(n-45)/(c-o+1));function h(u,d=0){let f=Oe(i.heading,u);return[t/2+(Oe(i.wx,u)+qy(f)*d-(r+a)*.5)*l,n/2-(Oe(i.wz,u)-Wy(f)*d-(o+c)*.5)*l]}s.lineJoin=s.lineCap="round";for(let[u,d]of[[15,"#000814bf"],[7,"#eaf6ff"]]){s.beginPath(),s.strokeStyle=d,s.lineWidth=u;for(let f=0;f<i.total;f+=6)s.lineTo(...h(f));s.stroke()}for(let u of i.checks){let[d,f]=h(u);s.fillStyle=u===i.total?"#ffbf2a":"#122636",s.beginPath(),s.arc(d,f,7,0,nm*2),s.fill(),s.lineWidth=3,s.strokeStyle="#e3f2ff",s.stroke()}return{canvas:e,at2:h}}var Kc=class{constructor(e){this.g=e;let t=this.el=e.el.querySelector(".vx-hud"),n=s=>t.querySelector(s);this.next=n(".vx-next"),this.dir=n(".vx-next span"),this.meters=n(".vx-next b"),this.map=n(".vx-map").getContext("2d"),this.clock=n(".vx-times strong"),this.split=n(".vx-times span"),this.rank=n(".vx-position"),this.pos=n(".vx-position strong"),this.message=n(".vx-event"),this.lights=n(".vx-startlights"),this.tach=n(".vx-tach"),this.speed=n(".vx-digit b"),this.gear=n(".vx-digit em"),this.hot=n(".vx-hot"),this.rpm=n(".vx-revs i"),this.fill=n(".vx-bar i"),this.tags=[...t.querySelectorAll(".vx-tag")],this.p=ue(),this.brake=n(".vx-brake"),this.gas=n(".vx-gas"),this.glance=n(".vx-glance"),this.stick=Pa(n(".vx-joy"),{axis:"x",label:e.en?"Steer":"Direction",enabled:()=>!this.el.hidden,secondary:[...t.querySelectorAll(".vx-switches button")],onMove:s=>{e.input.stick=s}})}begin(){let{h:e,pack:t}=this.g;this.staticMap=jy(t.track),this.rank.hidden=!t.race,this.eventTime=-1,this.message.hidden=!0,this.lights.hidden=!0,this.el.hidden=!1,this.gas.hidden=e.opts.auto||!t.race,this.tach.hidden=!1,this.tags.forEach(n=>n.hidden=!0),this.prevKey="",this.mapAt=-1,this.el.classList.toggle("vx-manual",!this.gas.hidden)}call(e,t=.92,n=""){this.message.hidden=!1,this.message.dataset.tone=n,this.message.textContent=e,this.eventTime=this.g.pack.clock+t}signal(e){this.lights.hidden=!e,this.lights.textContent=e,this.lights.classList.toggle("vx-go",e==="GO")}paintMap(){let e=this.map,{pack:t}=this.g;e.clearRect(0,0,370,254),e.drawImage(this.staticMap.canvas,0,0);for(let n=t.list.length-1;n>=0;n--){let s=t.list[n],[r,a]=this.staticMap.at2(s.s,s.x);e.beginPath(),e.arc(r,a,n?6.7:11.2,0,nm*2),e.fillStyle=n?"#86defd":"#ffce3a",e.fill(),e.strokeStyle=n?"#042436":"#161414",e.lineWidth=n?3:4,e.stroke()}}guidance(){let{pack:e,h:t,en:n}=this.g,{track:s,player:r}=e,a=s.jumps.find(d=>d.pos>=r.s),o=s.bends.find(d=>d.s+14>=r.s),c=s.total-r.s,l=o?o.s-r.s:1e4,h=o&&o.sign>0?"right":"left";a&&a.pos-r.s<l&&(l=a.pos-r.s,h="jump"),c<l&&(l=c,h="race");let u=l<Ca(147,42+r.v*1.63)&&r.v>5&&!r.respawn&&t.opts.guide;Ir(this.next,!u),u&&(h!==this.prevKey&&(this.dir.innerHTML=St(h==="left"||h==="right"?"bend":h),this.dir.style.transform=h==="left"?"scaleX(-1)":"",this.next.dataset.tip=h,this.prevKey=h),ms(this.meters,l>3?Yc(5,od(l/5)*5)+" m":n?"Now":"Ici"))}labels(){let{stage:e,pack:t,h:n,axes:s}=this.g,{player:r,list:a}=t,o=t.race&&n.opts.labels&&this.g.state==="drive"&&e.width>534,c=[];if(o&&e.frames[0])for(let l=1;l<a.length;l++){let h=a[l],u=this.tags[l-1],d=(h.s-r.s)*(s.rear?-1:1);if(d<3.6||d>53||!e.frames[l]||h.respawn>0||h.done){Ir(u,!0);continue}let f=this.p.copy(e.frames[l].p);f.y+=1.95,f.project(e.camera);let m=(f.x+1)*.5,x=(1-f.y)*.5;if(f.z>1||f.z<0||x<.245||x>.68||m<.094||m>.93||c.some(([g,p])=>im(g-m)*e.width<91&&im(p-x)*e.height<28)){Ir(u,!0);continue}c.push([m,x]),Ir(u,!1),u.style.left=m*100+"%",u.style.top=x*100+"%",u.style.opacity=String(Be((53-d)/22,.16,.9)),ms(u.firstChild,t.order.indexOf(h)+1)}else this.tags.forEach(l=>Ir(l,!0))}paint(){let{pack:e,h:t,en:n,state:s}=this.g,{player:r,track:a}=e;if(this.el.hidden)return;ms(this.pos,e.rank),ms(this.clock,Si(r.clock));let o=od(a.total-r.s),c=Yc(0,Ca(r.check,a.checks.length-2)),l=t.best,h=l?Si(l.best):a.spec.medals[0]+" s";ms(this.split,e.race?o+" m  ·  "+(n?"GATE ":"PORTE ")+c+" / "+(a.checks.length-2):(l?n?"BEST   ":"RECORD   ":n?"GOLD   ":"OR   ")+h),ms(this.speed,od(r.v*3.6)),ms(this.gear,r.v<1?"N":r.gear),this.rpm.style.transform="scaleX("+Be(r.rpm/7840,0,1)+")",this.fill.style.transform="scaleX("+Be(r.s/a.total,0,1)+")";let u=r.boost>0;ms(this.hot,r.air?n?"AIRBORNE":"EN VOL":u?"TURBO":r.tow>.29?n?"DRAFT":"ASPIRATION":""),this.tach.classList.toggle("is-turbo",u),e.clock>this.eventTime&&Ir(this.message,!0),this.guidance(),this.labels(),e.clock-this.mapAt>.056&&(this.paintMap(),this.mapAt=e.clock)}destroy(){this.stick.destroy()}};function rm(i,e,t,n){let{L:s,r,quality:a}=i,o=e.userData.mirror;if(!o||(o.mirrorOn.value=0,a===0||!n&&s.region.value!==2||s.focusH.value>1))return;i.planeRT||(i.planeRT=new Qt(1,1,{depthBuffer:!0,type:i.float?Hi:oi}),i.mirrorCam=new Vt,i.mirrorCam.layers.set(3));let c=i.mirrorCam,l=i.planeRT,h=a<2?0:Math.min(4,r.capabilities.maxSamples);l.samples!==h&&(l.dispose(),l.samples=h);let u=n?.59:a===3?.58:a===2?.49:.38,d=i.hdr.width/i.hdr.height,f=n?1520:[480,780,1136,1456][a],m=Math.max(8,Math.min(f,Math.round(f*Math.sqrt(d/1.49)),Math.ceil(i.hdr.width*u)));l.setSize(m,Math.max(8,Math.ceil(m/d)));let x=ue().crossVectors(s.focusR.value,s.focusF.value).normalize(),g=s.focusP.value.clone();g.y-=s.focusH.value;let p=new Vi().setFromNormalAndCoplanarPoint(x,g),b=p.distanceToPoint(t.position);if(b<.19)return;let y=t.getWorldDirection(ue()).reflect(x);c.position.copy(t.position).addScaledVector(x,-2*b),c.up.set(0,1,0).applyQuaternion(t.quaternion).reflect(x).negate(),c.lookAt(y.add(c.position)),c.projectionMatrix.copy(t.projectionMatrix),c.updateMatrixWorld(),p.applyMatrix4(c.matrixWorldInverse);let v=new at(p.normal.x,p.normal.y,p.normal.z,p.constant+.024),_=c.projectionMatrix,w=_.elements,S=new at((Math.sign(v.x)+w[8])/w[0],(Math.sign(v.y)+w[9])/w[5],-1,(1+w[10])/w[14]),C=v.dot(S);C<1e-4||(v.multiplyScalar(2/C),w[2]=v.x,w[6]=v.y,w[10]=v.z+1,w[14]=v.w,o.mirrorVP.value.multiplyMatrices(_,c.matrixWorldInverse),r.setRenderTarget(l),s.isProbe.value=1,r.render(e,c),o.mirrorMap.value=l.texture,o.mirrorOn.value=s.region.value===2?1:s.wet.value*.81,s.isProbe.value=0)}function am(i,e,t){let{mirrorCar:n,quality:s,r,L:a}=i;if(a.rearReady.value=0,!n||s<1){i.lastRear=null;return}i.rearRT||(i.rearRT=new Qt(1,1,{depthBuffer:!0,type:i.float?Hi:oi}),i.rearCam=new Vt(33,2.77,.18,3120));let o=i.rearCam,c=i.rearRT;if(n!==i.lastRear||Math.abs(t-i.rearTime)>[0,.072,.036,.016][s]||a.focusP.value.distanceTo(o.position)>8){i.lastRear=n,i.rearTime=t;let h=[0,224,416,640][s];c.setSize(h,Math.ceil(h/2.77));let u=a.focusF.value,d=a.focusP.value,f=ue().crossVectors(a.focusR.value,u).normalize();o.up.copy(f),o.position.copy(d).addScaledVector(u,-1.62).addScaledVector(f,1.26),o.lookAt(o.position.clone().addScaledVector(u,-22).addScaledVector(f,-2.14)),o.updateMatrixWorld();let m=n.container.visible;n.container.visible=!1,a.rearView.value=null,a.isProbe.value=1,r.setRenderTarget(c),r.render(e,o),a.isProbe.value=0,n.container.visible=m}a.rearView.value=c.texture,a.rearReady.value=1}var Xy="varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}",$y=`
 varying vec2 v;uniform sampler2D image;uniform vec2 pixel;
 vec3 gather(vec2 coord){vec3 a=texture2D(image,coord).rgb;float h=max(a.x,max(a.y,a.z));return a*smoothstep(.71,2.,h)/max(1.,h/6.);}
 void main(){vec2 p=pixel;
  vec3 c=gather(v)*.2;
  c+=.12*(gather(v+p)+gather(v-p)+gather(v+vec2(-p.x,p.y))+gather(v+vec2(p.x,-p.y)));
  c+=.08*(gather(v+vec2(p.x*2.,0.))+gather(v-vec2(p.x*2.,0.))+gather(v+vec2(0.,p.y*2.))+gather(v-vec2(0.,p.y*2.)));
  vec2 u=vec2(p.x,-p.y);
  float mask=1.-.2*(texture2D(image,v).a+texture2D(image,v+p).a+texture2D(image,v-p).a+texture2D(image,v+u).a+texture2D(image,v-u).a);
  gl_FragColor=vec4(c,clamp(mask,0.,1.));
 }`,Yy=`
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
 }`,Ky=`
 varying vec2 v;uniform sampler2D image;uniform vec2 pixel;
 void main(){
  vec4 c=texture2D(image,v)*.227;
  c+=(texture2D(image,v+pixel*1.3846)+texture2D(image,v-pixel*1.3846))*.3162;
  c+=(texture2D(image,v+pixel*3.2308)+texture2D(image,v-pixel*3.2308))*.07027;
  gl_FragColor=c;
 }`,Jy=`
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
 }`,Jc=class{constructor(e,t,n=!1){this.r=e,this.L=t,this.float=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float");let s=this.float?Hi:oi,r=(o=!1)=>new Qt(1,1,{depthBuffer:o,type:s});this.hdr=r(!0),this.g1=r(),this.g2=r(),this.scratch=new Rs,this.flat=new ds(-1,1,1,-1,.1,3),this.flat.position.z=1;let a=(o,c)=>Qe({},Xy,o,c,{depthTest:!1,depthWrite:!1});this.down=a($y,{image:re(this.hdr.texture),pixel:re(new ht)}),this.blur=a(Ky,{image:re(null),pixel:re(new ht)}),this.grade=a(Jy,{rays:re(this.g2.texture),sunlight:t.sunlight,image:re(this.hdr.texture),glow:re(this.g1.texture),aspect:re(1),enableGlow:re(1),exposure:re(1),velocity:re(0),pixel:re(new ht),boost:re(0),night:t.night,fade:re(1),reduceMotion:re(n?1:0),lightUV:re(ue())}),this.rays=a(Yy,{glow:re(this.g1.texture),image:re(this.hdr.texture),lightUV:this.grade.uniforms.lightUV,aspect:this.grade.uniforms.aspect}),this.plane=new zt(new mi(2,2),this.grade),this.scratch.add(this.plane),this.depth=new pr({side:Gt}),this.sunCam=new ds(-38,38,38,-38,.25,210),this.sunCam.layers.set(1),this.bias=new ft().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.lastProbe=ue(1e6,0,0),this.lastTime=-100,this.screenSun=ue(),this.quality=-1,this.glare=1}size(e,t,n){let s=this.r,r=this.L;if(n!==this.quality){this.quality=n,r.quality.value=n,this.shadow?.dispose(),this.probe?.dispose(),this.land?.dispose(),this.land=null,this.landScene=null;let a=[768,1280,2048,3072][n],o=new cs(a,a,en);o.compareFunction=br,o.minFilter=o.magFilter=wi,this.shadow=new Qt(a,a,{depthTexture:o,magFilter:Zt,minFilter:Zt}),r.shadeMap.value=this.shadow.depthTexture,r.invMap.value=1/a,this.probe=new ur([64,96,128,192][n],{type:this.float?Hi:oi,generateMipmaps:!0,minFilter:dn}),this.ball=new dr(.32,2100,this.probe),this.ball.layers.set(2),this.ball.children.forEach(l=>l.layers.set(2)),this.lastProbe.set(1e6,0,0),r.localEnv.value=this.probe.texture,r.haveEnv.value=0,this.grade.uniforms.enableGlow.value=Number(n!==0&&this.float);let c=n<2?0:Math.min(4,s.capabilities.maxSamples);this.hdr.samples!==c&&(this.hdr.dispose(),this.hdr.samples=c)}e=Math.max(e|0,8),t=Math.max(t|0,8),s.setSize(e,t,!1),this.hdr.setSize(e,t),this.g1.setSize(Math.ceil(e/4),Math.ceil(t/4)),this.g2.setSize(this.g1.width,this.g1.height),this.grade.uniforms.pixel.value.set(1/e,1/t),this.grade.uniforms.aspect.value=e/t,this.down.uniforms.pixel.value.set(1.16/e,1.16/t)}terrainLight(e){if(this.landScene===e)return;let{quality:t,r:n,L:s}=this,r=e.userData.track;if(this.landScene=e,s.landMap.value=this.shadow.depthTexture,s.landStep.value=0,t===0||!r||r.world===2)return;let a=[0,1024,1792,2560][t];if(!this.land){let x=new cs(a,a,en);x.compareFunction=br,x.minFilter=x.magFilter=wi,this.land=new Qt(a,a,{depthTexture:x,magFilter:Zt,minFilter:Zt})}let o=s.sun.value,c=ue(o.z,0,-o.x).normalize(),l=ue().crossVectors(o,c),h=new cn;for(let x=0;x<r.total+125;x+=5){let g=ue(r.wx[x],0,-r.wz[x]);h.expandByPoint(ue(c.dot(g),l.dot(g),o.dot(g)))}let u=h.getSize(ue()).multiplyScalar(.5).addScalar(219),d=h.getCenter(ue()),f=c.multiplyScalar(d.x).addScaledVector(l,d.y).addScaledVector(o,d.z),m=new ds(-u.x,u.x,u.y,-u.y,.1,u.z*2+260);m.layers.set(4),m.position.copy(f).addScaledVector(o,u.z+130),m.lookAt(f),m.updateMatrixWorld(),s.landMatrix.value.copy(this.bias).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse),e.overrideMaterial=this.depth,n.setRenderTarget(this.land),n.render(e,m),e.overrideMaterial=null,s.landMap.value=this.land.depthTexture,s.landStep.value=1/a}draw(e,t,n,s,r,a){let{r:o,L:c,sunCam:l,quality:h}=this,u=c.focusP.value,d=c.focusF.value,f=c.sun.value,m=a?14:h>1?41:34,x=u.clone().addScaledVector(d,a?0:12),g=ue(f.z,0,-f.x).normalize(),p=ue().crossVectors(f,g),b=m*2*this.L.invMap.value;for(let M of[g,p]){let k=x.dot(M);x.addScaledVector(M,Math.round(k/b)*b-k)}l.left=-m,l.right=m,l.top=m,l.bottom=-m,l.position.copy(x).addScaledVector(f,106),l.lookAt(x),l.updateProjectionMatrix(),l.updateMatrixWorld(),c.shadeMatrix.value.copy(this.bias).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),e.updateMatrixWorld(),this.terrainLight(e),e.overrideMaterial=this.depth,o.setRenderTarget(this.shadow),o.render(e,l),e.overrideMaterial=null;let y=u.distanceTo(this.lastProbe);(y>45||!a&&y>[34,22,10,6][h]&&s-this.lastTime>[.8,.34,.15,.095][h]||c.haveEnv.value===0)&&(c.isProbe.value=1,this.ball.position.copy(u),this.ball.position.y+=1.02,this.ball.update(o,e),c.isProbe.value=0,c.haveEnv.value=1,this.lastTime=s,this.lastProbe.copy(u)),am(this,e,s),rm(this,e,t,a),o.setRenderTarget(this.hdr),o.render(e,t);let v=this.grade.uniforms,_=this.plane,w=v.enableGlow.value>.5,S=(M,k)=>{_.material=M,o.setRenderTarget(k),o.render(this.scratch,this.flat)};w&&(S(this.down,this.g1),this.blur.uniforms.pixel.value.set(1.38/this.g1.width,0),this.blur.uniforms.image.value=this.g1.texture,S(this.blur,this.g2),this.blur.uniforms.pixel.value.set(0,1.38/this.g1.height),this.blur.uniforms.image.value=this.g2.texture,S(this.blur,this.g1));let C=this.screenSun.copy(f).multiplyScalar(750).add(t.position).project(t),E=Be((1.045-Math.max(Math.abs(C.x),Math.abs(C.y)))*6.8,0,1);v.lightUV.value.set(.5+.5*C.x,.5+.5*C.y,w&&C.z<1&&C.z>0&&c.region.value!==2?this.glare*E:0),v.lightUV.value.z>0&&S(this.rays,this.g2),v.velocity.value=Be((c.speed.value-25)/52,0,1),v.boost.value=r,S(this.grade,null)}dispose(){for(let e of[this.planeRT,this.rearRT,this.land,this.hdr,this.g1,this.g2,this.down,this.rays,this.blur,this.grade,this.depth,this.plane.geometry,this.shadow,this.probe])e?.dispose()}};var{cos:cd,sin:ld,PI:hd,round:dd,max:ud,min:fd}=Math;function om(){let i=document.createElement("canvas"),e=i.width=1024,t=i.height=256,n=i.getContext("2d",{alpha:!1}),s=new Ln(i);s.flipY=!1,s.anisotropy=4,s.generateMipmaps=!0;let r="#080e14",a="#9bc1d0",o="#f4ffff",c="#ffbc27",l="#2bd6fc",h=-1,u=-1,d=-1;function f(p,b,y,v,_=o,w="800",S="center"){n.fillStyle=_,n.textAlign=S,n.textBaseline="middle",n.font=w+" "+v+"px Arial,Helvetica,sans-serif",n.fillText(String(y),p,b)}function m(p,b,y,v,_,w,S){n.lineWidth=w,n.strokeStyle=S,n.beginPath(),n.arc(p,b,y,v,_),n.stroke()}function x(p,b,y,v,_){let w=.77*hd,S=hd*1.46,C=w+S*y;m(p,b,v,w,w+S,12,"#23313e"),m(p,b,v,w,C,12,_),m(p,b,v+12,w+S*.895,w+S,6,"#eb4112");for(let E=0;E<41;E++){let M=w+E*S/40,k=E%5?2.36:5.9;m(p,b,v-6-k,M-.012,M+.012,k*1.8,a)}n.beginPath(),n.moveTo(p,b),n.lineTo(p+cd(C)*(v+3),b+ld(C)*(v+3)),n.strokeStyle="#ff4026",n.lineWidth=6,n.stroke(),m(p,b,7,0,hd*2,12,o)}function g(p,b,y){if(y<h&&y>=u&&Math.abs(d-b.s)<6.4)return;d=b.s,u=y,h=y+.062;let v=dd(b.v*3.6),_=b.rpm||0;n.fillStyle=r,n.fillRect(0,0,e,t),x(114,129,fd(1,v/290),92,l),x(398,129,fd(1,_/8200),92,_>6650?"#ff4924":c),f(249,84,v,70),f(248,130,"km/h",20,a),n.fillStyle="#061320",n.fillRect(357,89,82,80),f(398,129,v<=3?"N":b.gear,62,c),f(113,200,"CR",20,l),f(398,202,"RPM",18,a);for(let N=0;N<8;N++)n.fillStyle=_>N*852+1390?N>=6?"#eb4024":N>=4?c:l:"#23313e",n.fillRect(162+N*24,16,19,10);n.save(),n.beginPath(),n.rect(514,0,510,256),n.clip(),n.fillStyle="#132738",n.fillRect(514,0,510,256),n.lineWidth=1.5,n.strokeStyle="#203647";for(let N=0;N<20;N++)n.beginPath(),n.moveTo(500+N*31,0),n.lineTo(500+N*31,t),n.moveTo(510,N*32),n.lineTo(1024,N*32),n.stroke();let w=b.s,S=Oe(p.heading,w),C=Oe(p.wx,w),E=Oe(p.wz,w),M=N=>{let D=Oe(p.wx,N)-C,O=Oe(p.wz,N)-E;return[762+(D*cd(S)-O*ld(S))*1.41,176-(O*cd(S)+D*ld(S))*1.41]};n.lineJoin="round",n.lineCap="round";for(let[N,D]of[[37,"#466079"],[28,"#0c1826"],[10,l]]){n.beginPath();for(let O=ud(0,w-63);O<=fd(p.total,w+235);O+=3)n.lineTo(...M(O));n.strokeStyle=D,n.lineWidth=N,n.stroke()}for(let N of p.pads){if(N.pos<w-30||N.pos>w+185)continue;let[D,O]=M(N.pos);n.fillStyle=c,n.fillRect(D-11+N.x,O-6,22,12)}let k=p.bends.find(N=>N.end>w);n.fillStyle="#02101c",n.fillRect(524,10,151,47),f(598,37,dd(ud(0,p.total-w))+" m",32),k&&k.s-w<160&&(n.fillStyle="#02101c",n.fillRect(889,8,121,54),f(948,37,(k.sign===1?"↱ ":"↰ ")+dd(ud(0,k.s-w)),31,c)),n.translate(762+b.x,176),n.beginPath(),n.moveTo(0,-29),n.lineTo(23,19),n.lineTo(0,9),n.lineTo(-23,19),n.closePath(),n.fillStyle=o,n.fill(),n.lineWidth=3.5,n.strokeStyle="#0a6175",n.stroke(),n.restore(),s.needsUpdate=!0}return{map:s,update:g,dispose:()=>s.dispose()}}var{abs:Zy,min:pT,max:Qy,cos:mT,sin:gT,PI:xT}=Math,e2=`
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
 }`,t2=`
 varying vec3 tint;
 varying float kind,alpha;
 void main(){
  vec2 q=gl_PointCoord-.5;
  float fall=dot(q,q);
  float mask=pow(max(0.,1.-fall*4.),kind>1.5?1.32:2.41);
  if(kind==1.)mask*=.82+.18*sin(16.*q.x-4.*q.y)*cos(q.x*14.+q.y*8.);
  if(mask*alpha<.004)discard;
  gl_FragColor=vec4(tint,alpha*mask);
 }`,i2=`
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
 }`,n2=`
 uniform float night;
 varying float fade;
 void main(){
  if(night>.8)gl_FragColor=vec4(.57,.74,.98,fade*.24);
  else gl_FragColor=vec4(3.9,.61,.039,fade);
 }`,s2=`
 attribute float fade;
 varying float alpha;
 void main(){
  alpha=fade;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,r2=`varying float alpha;
 void main(){gl_FragColor=vec4(.012,.012,.014,alpha);}`;function pd(i,e){let t=new pt;for(let[n,s]of Object.entries({position:3,...e}))t.setAttribute(n,new ut(new Float32Array(s*i),s).setUsage(yr));return t}function cm(i,e,t,n=!1){let s=e.quality.value<1,r=li(618+t.index),a=t.world===2,o=t.world===3,c=null;if(a||o){let M=a?s?750:2440:750,k=pd(M*2,{seed:4});for(let N=0;N<M;N++){let D=r()*74,O=r()*27,L=r()*70,A=r(),B=r();for(let P=0;P<2;P++)k.attributes.position.setXYZ(N*2+P,D,O,L),k.attributes.seed.setXYZW(N*2+P,A,P,B,r())}c=new ra(k,Qe(e,i2,n2,{},{transparent:!0,blending:us,depthWrite:!1})),c.frustumCulled=!1,c.renderOrder=7,c.visible=!n,i.add(c)}let l=s?160:540,h=Array.from({length:l},()=>({p:ue(),v:ue(),life:0})),u=pd(l,{drift:3,spec:4}),d=Qe({},e2,t2,{height:re(720)},{depthWrite:!1,transparent:!0}),f=new aa(u,d);f.frustumCulled=!1,f.renderOrder=6,i.add(f);let m=352,x=pd(m*4,{fade:1}),g=[];for(let M=0;M<m;M++){let k=M*4;g.push(k,k+1,k+2,k+2,k+1,k+3)}x.setIndex(g);let p=new zt(x,Qe({},s2,r2,{},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));p.frustumCulled=!1,p.renderOrder=1,i.add(p);let b=0,y=0,v=0,_=new Map;function w(M,k,N,D,O,L,A=1){let B=h[b];B.p.copy(M),B.v.copy(k),B.life=D,B.max=D,B.size=N,B.opacity=L,B.k=A,u.attributes.drift.setXYZ(b,O[0],O[1],O[2]),b=(b+1)%l}function S(M,k=!1){let N=Ot(t,M.s,M.x);for(let D=0;D<(s?14:38);D++){let O=k?Math.sign(M.x):Math.sign(M.dx)||1,L=Q(N.p,N.right,O*.95,N.u,.28,N.f,2*r()-1),A=N.right.clone().multiplyScalar(-O*r()*4.63).addScaledVector(N.f,-8-r()*12);A.y+=r()*5-1,w(L,A,.047+r()*.081,.21+r()*.33,[5,.82,.04],1,2)}}function C(M,k,N){if(d.uniforms.height.value=N,M<=0)return;v+=M;let D=v>1/(s?29:51);D&&(v=0);for(let P of k){let F=P.v,H=P.s,$=_.get(P.id),ie=Zy(P.dx)>7.8||P.braking||P.stroke<-.046;if(!P.air&&!P.respawn&&F>9&&(ie||a)&&Math.abs(H-k[0].s)<69){let xe=Ot(t,H-1.42,P.x),ve=$?H-$.s:0;for(let X of[-1,1]){let te=Q(xe.p,xe.right,X*.82,xe.u,.036);if(D){let me=xe.f.clone().multiplyScalar(F*(.09+.18*r())).addScaledVector(xe.right,r()*1.7-.85);me.y+=(a?1.35:.54)+r()*1.04;let fe=a?[.27,.39,.61]:[.44,.44,.47];w(te,me,a?1.24:.94,.36+r()*.34,fe,a?.19:.25)}if(ie&&$&&ve>.1&&ve<3.41&&$.on){let me=y*4;for(let fe of[0,1])for(let oe of[-1,1]){let Le=fe?te:$[X],Xe=me+fe*2+(oe>0?1:0),z=Q(Le,xe.right,oe*.131);x.attributes.position.setXYZ(Xe,z.x,z.y,z.z),x.attributes.fade.setX(Xe,a?.22:.41)}x.attributes.position.needsUpdate=x.attributes.fade.needsUpdate=!0,y=(y+1)%m}_.has(P.id)||_.set(P.id,{}),_.get(P.id)[X]=te}let pe=_.get(P.id);pe.s=H,pe.on=ie}else $&&($.on=!1)}let O=!1,{position:L,drift:A,spec:B}=u.attributes;for(let P=0;P<l;P++){let F=h[P];if(F.life<=0)continue;O=!0,F.life=Qy(0,F.life-M);let H=F.life/F.max;F.p.addScaledVector(F.v,M),F.k===2&&(F.v.y-=M*12),L.setXYZ(P,F.p.x,F.p.y,F.p.z),B.setXYZW(P,F.k===2?F.size:F.size*(1.71-H*1.29),F.opacity*H,F.k,H)}f.visible=O,O&&(L.needsUpdate=B.needsUpdate=A.needsUpdate=!0)}function E(){h.forEach(M=>M.life=0),u.attributes.spec.array.fill(0),u.attributes.spec.needsUpdate=!0,x.attributes.fade.array.fill(0),x.attributes.fade.needsUpdate=!0,_.clear(),y=b=v=0}return{update:C,clear:E,contact:S,fall:c}}var a2=`
 attribute vec4 info;
 varying vec4 track;
 void main(){
  track=info;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,o2=`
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
 }`;function lm(i,e){let t=new ut(new Float32Array(354),3).setUsage(yr),n=new ut(new Float32Array(472),4).setUsage(yr),s=[];for(let h=0;h<58;h++){let u=h*2;s.push(u,u+1,u+2,u+2,u+1,u+3)}let r=new pt;r.setAttribute("position",t),r.setAttribute("info",n),r.setIndex(s);let a=et(i.scene,r,Qe(e,a2,o2,{},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),!1,!1);a.frustumCulled=!1,a.renderOrder=4,a.visible=!1;let o=ue(),c=0;function l(h,u,d,f,m,x,g){for(let p=0;p<2;p++){let b=p*2-1;hi(i.t,u,d+b*.395,f+.078,o,!f),t.setXYZ(h*2+p,o.x,o.y,o.z),n.setXYZW(h*2+p,b,u,m?-1:x>0?1:0,g)}c=h+1}return function(u,d,f){if(a.visible=!1,!!u&&(c=0,u.trace(d,f,l),!(c<2))){if(c<59)for(let m=c*2;m<118;m++)t.setXYZ(m,o.x,o.y,o.z),n.setXYZW(m,1,0,0,59);t.needsUpdate=n.needsUpdate=!0,a.visible=!0}}}var{abs:Zc,sin:hm,cos:BT,min:md,max:jn,ceil:VT,round:Dr,exp:GT,PI:HT}=Math;function c2(){let i=new Map,e=new Set,t=!1;return{get:(s,r)=>(i.has(s)||i.set(s,r().catch(async a=>{if(t||location.protocol==="file:"||(await new Promise(o=>setTimeout(o,370)),t))throw a;return r()}).then(a=>(t?a.dispose():e.add(a),a)).catch(a=>{throw i.delete(s),a})),i.get(s)),resetGPU(){for(let s of e)s.dispose()},dispose(){t=!0;for(let s of e)s.dispose();e.clear(),i.clear()}}}function dm(i){if(i.done&&i.over>0){let e=Math.min(3.35,i.over),t=i.s+Math.min(96,i.v*(1-Math.exp(-e*.73))/.73);return{...i,s:t,v:i.v*Math.exp(-e*1.1),turn:i.turn*Math.exp(-e*6),dx:0,spin:i.spin+(t-i.s)/.345,braking:!0}}return i}function l2(i){return{s:[34,34,41,43,38,34,48,42,40,67,45,43][i.index],x:1.75,air:0,v:0,dx:0}}var Qc=class{constructor(e,t,n){this.canvas=e,this.lang=t,this.opts=n,this.live=!0,this.token=0,this.supportsMotion=!n.reduced,this.r=new Lc({canvas:e,powerPreference:"high-performance",alpha:!1,antialias:!1,preserveDrawingBuffer:!1,stencil:!1}),this.r.info.autoReset=!1,this.L=qf(),this.dash=om(),this.L.dashMap.value=this.dash.map,this.optics=new Jc(this.r,this.L,n.reduced),this.assets=c2(),this.camera=new Vt(54,16/9,.055,3500),this.rig=wp(),this.maps={},this.width=0,this.height=0,this.cars=[],this.close=[],this.frames=[],this.display=[],this.simClock=0,this.dpr=1,this.draws=0,this.mobile=matchMedia("(pointer:coarse)").matches,this.autoQuality=this.mobile?1:2,this.frameTime=16,this.good=0,this.slow=0,this.grace=81,this.quality=-1,this.r.debug.onShaderError=(s,r,a,o)=>{let c=[s.getProgramInfoLog(r),s.getShaderInfoLog(a),s.getShaderInfoLog(o)].filter(Boolean).join(`
`);this.shaderError=new Error(c||"WebGL program failure")}}resize(e,t,n=window.devicePixelRatio||1){e=jn(2,e),t=jn(2,t);let s=this.opts.quality<0?this.autoQuality:this.opts.quality,r=[747e3,156e4,3134e3,8294400][s],a=md([1,1.52,1.96,3][s],s===3?jn(n,1.58):n,Math.sqrt(r/(e*t)),this.r.capabilities.maxTextureSize/jn(e,t));e===this.width&&t===this.height&&a===this.scale&&s===this.quality||(this.width=e,this.height=t,this.dpr=n,this.quality=s,this.scale=a,this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.layout=e/t<1.08?"portrait":t<488||e<818?"short":"wide",this.optics.size(Dr(e*a),Dr(t*a),s),this.grace=jn(this.grace,42))}auto(e,t){if(!(this.opts.quality>=0||!t||e<.003)){if(this.grace>0){this.grace-=e>.069?4:1;return}this.frameTime=Mt(this.frameTime,e*1e3,.034),this.slow=this.frameTime>29?this.slow+(this.frameTime>62?6:1):jn(0,this.slow-2),this.good=this.frameTime<17.5?this.good+1:0,this.slow>66&&this.autoQuality>0?(this.autoQuality--,this.slow=this.good=0,this.frameTime=17,this.resize(this.width,this.height,this.dpr)):this.good>400&&this.autoQuality<(this.mobile?1:2)&&(this.autoQuality++,this.slow=this.good=0,this.resize(this.width,this.height,this.dpr))}}async textures(e,t){let n=["interior","asphalt","rock","sky"+e.world];e.world!==2&&n.push(e.world===1?"sand":"cliff"),await Promise.all(n.map(async s=>{let r=await this.assets.get(s,()=>$f(s+".webp",this.r));this.live&&(this.maps[s]=r),t?.()}))}model(e,t=!1){return this.assets.get("car"+e+(t?"L":"F"),()=>Op(e,t))}detach(){this.close.forEach(e=>e?.dispose()),this.close.length=0,this.cars.forEach(e=>e.dispose()),this.cars.length=0,this.ghost?.dispose(),this.ghost=null}async load(e,{grid:t=!0,force:n=!1,progress:s}={}){let r=++this.token,a=e.track,o=t?e.list:[e.player],c=o.length+(a.world===2?4:5)+(t&&e.ghost?1:0),l=0,h=()=>{this.live&&r===this.token&&s?.(++l,c)},u=async(m,x)=>{let g=await this.model(m,x);return h(),g};s?.(l,c);let d=await Promise.all([this.textures(a,h),...o.map(m=>u(m.model,!!m.id)),t&&e.ghost?u(e.player.model,!0):null]);if(!this.live||r!==this.token)return!1;this.detach(),n||!this.world||this.world.t.index!==a.index||this.world.t.heading[170]!==a.heading[170]||this.world.t.pads[0].x!==a.pads[0].x?(this.world?.dispose(),this.world=yp(a,this.L,this.maps,this.lang),this.world.fx=cm(this.world.scene,this.L,a,this.opts.reduced),this.optics.grade.uniforms.exposure.value=this.world.env.exp):this.world.fx.clear();let{scene:f}=this.world;for(let[m,x]of o.entries()){let g=jc(d[1+m],this.L,this.maps,Hn[x.color][0]);f.add(g.container),this.cars.push(g)}return t&&e.ghost&&(this.ghost=jc(d.at(-1),this.L,this.maps,Hn[0][0],!0),f.add(this.ghost.container)),this.L.haveEnv.value=0,this.L.startLight.value=0,this.optics.grade.uniforms.fade.value=1,this.ride(e.player.color,this.opts.stripe),this.rig.prev=-3e3,this.grace=55,this.world.fx.clear(),this.pack=e,this.grid=t,t&&e.race&&this.quality>=2&&!navigator.connection?.saveData&&this.upgrade(),!0}async upgrade(e=0){let t=this.token;if(!this.pack?.race||!this.grid)return;let n=e?[e]:[2,1,3,4,5];for(let s of n){if(!this.live||this.token!==t)return;if(this.close[s])continue;let r=this.pack.list[s];try{let a=await this.model(r.model,!1);if(!this.live||this.token!==t||this.close[s])continue;let o=jc(a,this.L,this.maps,Hn[r.color][0]);o.container.visible=!1,this.world.scene.add(o.container),this.close[s]=o,this.redraw=!0}catch{}}}ride(e,t){if(!this.cars[0])return;let n=this.cars[0].uniforms;n.paint.value.set(Hn[e][0]),n.livery.value=[0,.37,1][t]||0}releaseContext(){let e=new Set,t=n=>{!n||e.has(n)||(e.add(n),n.dispose())};this.optics.dispose(),this.optics.landScene=null,this.world?.scene.traverse(n=>{if(t(n.geometry),n.isInstancedMesh&&t(n),!!n.material){for(let s of[n.material].flat())if(!(!s||e.has(s))){for(let r of Object.values(s.uniforms||{})){let a=r.value;a?.isTexture&&!a.isRenderTargetTexture&&!a.isDepthTexture&&t(a)}t(s)}}}),this.assets.resetGPU(),this.dash.dispose()}snap(){let e=this.rig;e.prev=-3e4,e.bump=0,e.mode=-1,this.L.haveEnv.value=0}impulse(e=1){this.rig.bump=md(2,jn(e,this.rig.bump))}draw(e,t,n,s={}){if(!this.live||!this.world||!this.cars[0])return;let{camera:r,L:a,world:o,rig:c,cars:l,r:h,opts:u,pack:d}=this,{scene:f,t:m}=o;r.userData.shifted&&(r.updateProjectionMatrix(),r.userData.shifted=!1);let x=e==="garage",g=e==="photo",p=e==="finish",b=e==="count",y=s.mode??u.view,v=u.reduced,_=s.poses||d.list,w=s.follow||0,S=x||g&&s.garage,C=S?[{...l2(m),...s.rev}]:_,E=y===3&&!x&&!p&&!g&&!s.rear,M=0,k;a.reduced.value=Number(v),a.lightClock.value=v?0:t,o.fx.fall&&(o.fx.fall.visible=!v),o.terrain?.animate?.(a.lightClock.value),a.showcase.value=S||p?1:g?.56:0,f.userData.boards.visible=!S;for(let P of a.carsOnRoad.value)P.set(0,0,0,0);this.display.length=0;let N=g||this.quality>=2,D=0,O=18;if(N&&!g&&this.quality===2)for(let P=1;P<l.length;P++){let F=C[P];if(!F)continue;let H=Math.hypot(F.s-C[w].s,F.x-C[w].x);H<O&&(D=P,O=H)}let L=l[w];for(let P=0;P<l.length;P++){let F=C[P],H=this.close[P],$=l[P];if(H&&(H.container.visible=!1),$.container.visible=!1,!F||Zc(F.s-C[w].s)>355||P!==w&&F.respawn>.13)continue;H&&(P===w||N&&(P===D||(g||this.quality===3)&&Zc(F.s-C[w].s)<21))&&($=H),P===w&&(L=$);let ie=dm(F);$.container.visible=!0;let xe=Jh($,m,{...ie,pov:E&&P===w},P===w?a:null);if(P===w&&(k=xe),ie.respawn){let ve=.95-ie.respawn;(ie.missed==="gap"||Zc(ie.x)>11.55)&&($.root.position.y-=12*ve*ve,$.root.rotation.z+=Math.sign(ie.x)*ve*.42)}this.frames[P]=xe,!ie.air&&!ie.respawn&&(a.carsOnRoad.value[P].set(ie.s,ie.x,-$.root.rotation.y,ie.braking?2:1),a.axles.value[P].copy($.axles),this.quality>0&&($.footprint.visible=!1)),this.display.push(ie)}let A=dm(C[w]);if(s.tape&&!o.line&&(o.line=lm(o,a)),o.line?.(s.tape,t,w),this.optics.mirrorCar=E?L:null,E&&this.dash.update(m,A,t),this.ghost){let P=!!d.ghost.active&&!g&&!p&&Zc(A.s-d.ghost.data.s)>.8;this.ghost.container.visible=P,P&&Jh(this.ghost,m,d.ghost.data)}if(S||g)Sp(r,c,k,this.layout,s.drawer,u.reduced||s.freeze?0:hm(t*.24),g),a.speed.value=0;else if(p){let P=.81+hm(t*.61)*.206;Bc(r,k,P,1.42,7.27*(r.aspect<1?1.42:1),.48,r.aspect<1?0:-1.72),r.fov=r.aspect<1?51:39,r.updateProjectionMatrix(),a.speed.value=0}else if(e==="replay"&&y===4?Tp(r,m,A,k):M=Mp(r,c,m,A,k,L,y,s.rear,t,n,v),b&&!E&&y<2&&!v&&!s.rear){let P=$e(0,2.55,s.left),F=Be(1.24-r.aspect,0,1),H=k.p.clone().addScaledVector(k.u,1.28).addScaledVector(k.f,-5.17-F*3.35).addScaledVector(k.right,-2.36+F*.87),$=r.quaternion.clone();r.position.lerp(H,P);let ie=k.p.clone().addScaledVector(k.u,.92);r.lookAt(ie),r.quaternion.slerp($,1-P),r.fov=Mt(r.fov,42+Be(1.38-r.aspect,0,1)*18,P),r.updateProjectionMatrix()}r.updateMatrixWorld();let B=A.respawn>0?Be((A.respawn-.12)*2,0,1):1;if(this.optics.grade.uniforms.fade.value=B,this.optics.grade.uniforms.reduceMotion.value=Number(v),this.optics.glare=v?.26:1,!S&&!g&&!p&&o.fx.update(n,this.display,this.canvas.height),this.optics.r.info.reset(),this.optics.draw(f,r,n,t,M,x||g||p),this.shaderError)throw this.shaderError;this.draws++}async capture(e){let{optics:t,camera:n}=this,s=this.width,r=this.height,a=this.mobile?Math.max(3264e3,s*r*this.scale**2):8294400,o=md((this.mobile?2732:3840)/jn(s,r),Math.sqrt(a/(s*r)),this.r.capabilities.maxTextureSize/jn(s,r));try{return t.size(Dr(s*o),Dr(r*o),this.mobile?Math.max(1,this.quality):3),e(),await new Promise((c,l)=>this.canvas.toBlob(h=>h?c(h):l(Error("No pixels")),"image/jpeg",.965))}finally{t.size(Dr(s*this.scale),Dr(r*this.scale),this.quality),e()}}dispose(){this.live=!1,this.token++,this.detach(),this.world?.dispose(),this.optics.dispose(),this.assets.dispose(),this.dash.dispose(),this.r.dispose(),this.r.getContext().isContextLost()||this.r.forceContextLoss()}};var{abs:um,min:jT,max:fm}=Math,pm={arrowleft:"left",a:"left",q:"left",arrowright:"right",d:"right",arrowdown:"brake"," ":"brake",s:"brake",arrowup:"gas",w:"gas",z:"gas",b:"rear"},gd={r:"retry",p:"pause",c:"recover",v:"camera",f:"photo",escape:"back"},h2=i=>um(i)<.14?0:Math.sign(i)*Math.pow((um(i)-.14)/.86,1.3),el=class{constructor(e){this.g=e,this.held=new Set,this.stick=0,this.pointers=new Map,this.orbit=new Map,this.events=new AbortController,this.buttons=new Set;let t=(o,c,l,h={})=>o.addEventListener(c,l,{...h,signal:this.events.signal}),{hud:n,el:s}=e;for(let[o,c]of[[n.brake,"brake"],[n.gas,"gas"],[n.glance,"rear"]]){let l=h=>{this.pointers.delete(h.pointerId),[...this.pointers.values()].some(u=>u.b===o)||o.classList.remove("is-pressed")};t(o,"pointerdown",h=>{n.el.hidden||(h.preventDefault(),o.setPointerCapture(h.pointerId),o.classList.add("is-pressed"),this.pointers.set(h.pointerId,{b:o,key:c}))});for(let h of["pointercancel","lostpointercapture","pointerup"])t(o,h,l)}t(window,"keydown",o=>this.down(o)),t(window,"keyup",o=>this.held.delete(o.key.toLowerCase())),t(window,"blur",()=>this.idle()),t(window,"pagehide",()=>{this.idle(),e.persist()}),t(document,"visibilitychange",()=>{document.hidden&&this.idle()}),t(window,"orientationchange",()=>this.release()),t(s,"contextmenu",o=>{o.target.closest("a")||o.preventDefault()});let r=e.canvas,a=()=>e.state==="photo"||e.state==="lobby"&&(!e.panel||e.panel==="custom");t(r,"pointerdown",o=>{!a()||o.button!==0||(o.preventDefault(),r.setPointerCapture(o.pointerId),this.orbit.set(o.pointerId,[o.clientX,o.clientY]),e.heldOrbit=!0,this.lastPinch=0)}),t(r,"pointermove",o=>{let c=this.orbit.get(o.pointerId);if(!c||!a())return;let l=o.clientX,h=o.clientY;if(this.orbit.set(o.pointerId,[l,h]),this.orbit.size>1){let[[u,d],[f,m]]=this.orbit.values(),x=Math.hypot(u-f,d-m);this.lastPinch&&e.zoom((x-this.lastPinch)*.017),this.lastPinch=x}else{let u=e.stage.rig;u.orbit-=(l-c[0])*5.6/fm(475,r.clientWidth),u.sky=Be(u.sky+(h-c[1])*6.48/fm(385,r.clientHeight),.32,e.state==="photo"?9.5:3.85)}e.dirty=!0});for(let o of["pointerup","pointercancel","lostpointercapture"])t(r,o,c=>{this.orbit.delete(c.pointerId),this.lastPinch=0});t(r,"wheel",o=>{e.state==="photo"&&(o.preventDefault(),e.zoom(-o.deltaY*.0067))},{passive:!1}),t(s,"click",o=>{let c=o.target.closest("[data-cr]");!c||c.disabled||!s.contains(c)||(o.detail>0&&c.blur(),e.action(c.dataset.cr))}),t(s,"input",o=>{o.target.matches("[data-scrub]")&&e.state==="replay"&&(e.at=+o.target.value,e.dirty=!0,e.stage.world.fx.clear(),e.stage.snap())})}idle(){this.release();let e=this.g;e.state==="drive"||e.state==="count"?e.action("pause"):e.state==="replay"&&!e.frozen&&e.action("freeze"),e.endPreview(),e.audio.silence()}release(){this.held.clear(),this.orbit.clear(),this.g.hud.stick.reset(),this.stick=0;for(let[e,t]of this.pointers)t.b.classList.remove("is-pressed"),t.b.hasPointerCapture(e)&&t.b.releasePointerCapture(e);this.pointers.clear()}down(e){let t=this.g;if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented||t.dead||t.busy||document.querySelector("dialog[open]"))return;let n=e.target,s=e.key.toLowerCase();if(n?.matches?.("input,textarea,select,[contenteditable=true]")&&s!=="escape"||(s===" "||s==="enter")&&n?.closest?.("button,a"))return;let r=t.state==="drive"||t.state==="count",a;if(r&&pm[s]){e.preventDefault(),this.held.add(s);return}if(!e.repeat){if(s==="escape")a="back";else{if(t.panel)return;t.state==="lobby"?((s===" "||s==="enter")&&(a=t.h.checkpoint?"continue":"start"),(s==="arrowleft"||s==="arrowright")&&(a="car/"+(s==="arrowright"?1:-1)),s==="f"&&(a="photo")):t.state==="finish"?s==="enter"?a=t.report.over?"lobby":t.h.duel?"retry":"next":s==="r"&&t.pack.mode!=="cup"?a="retry":s==="f"&&(a="photo"):t.state==="pause"&&(s==="enter"||s==="p"||s===" ")?a="resume":t.state==="replay"&&s===" "?a="freeze":t.state==="photo"&&s==="f"?a="back":(r||t.state==="pause"&&["r","c","f"].includes(s)||t.state==="replay"&&["v","f"].includes(s))&&(a=gd[s])}a&&(e.preventDefault(),t.action(a))}}poll(){let e=this.g,t=null;try{t=Array.from(navigator.getGamepads?.()||[]).find(d=>d&&d.connected&&d.mapping==="standard")}catch{}let n=d=>t?.buttons[d]?.pressed,s=new Set;if(t&&document.hasFocus()&&!e.busy&&!document.querySelector("dialog[open]")){for(let f=0;f<t.buttons.length;f++)n(f)&&s.add(f);let d=f=>s.has(f)&&!this.buttons.has(f);d(1)&&e.state!=="drive"&&e.state!=="count"?e.action("back"):e.panel||(e.state==="lobby"?((d(0)||d(9))&&e.action(e.h.checkpoint?"continue":"start"),d(14)&&e.action("car/-1"),d(15)&&e.action("car/1")):e.state==="drive"||e.state==="count"?(d(9)&&e.action("pause"),d(3)&&e.action("camera"),d(2)&&e.action("recover")):e.state==="pause"&&(d(9)||d(0))?e.action("resume"):e.state==="finish"&&d(0)&&e.action(e.report.over?"lobby":e.h.duel?"retry":"next"))}this.buttons=s;let r=!!n(14),a=!!n(15),o=!!n(6)||!!n(1),c=!!n(4),l=!!n(7)||!!n(0);for(let d of this.held){let f=pm[d];f==="left"&&(r=!0),f==="right"&&(a=!0),f==="brake"&&(o=!0),f==="rear"&&(c=!0),f==="gas"&&(l=!0)}for(let{key:d}of this.pointers.values())d==="brake"&&(o=!0),d==="rear"&&(c=!0),d==="gas"&&(l=!0);let h=e.pack?.race&&!e.h.opts.auto,u=Be(this.stick+h2(t?.axes?.[0]||0),-1,1);return Object.assign(e.axes,{left:r,right:a,brake:o,steer:u,rear:c,throttle:l,coast:h&&!l}),e.axes}dispose(){this.events.abort(),this.release()}};var{abs:mm,min:KT,max:Lr,sin:bn,cos:vd,PI:tl,exp:xm,sqrt:xd}=Math;function gm(i,e,t,n){let r=new Float32Array(89),a=new Float32Array(89),o=li(n);for(let c=0;c<e;c++){let l=e===8?[0,1,1,0,1,0,0,1][c]:c%2,h=(.79+o()*.29)*(l===t?1:.27),u=c/e+(.5-o())*.013;for(let d=1;d<89;d++){let f=d*2*tl*u+.145*d,m=1/(1+(d*.047)**1.37);r[d]+=vd(f)*h*m,a[d]+=bn(f)*h*m}}return i.createPeriodicWave(r,a)}var vn=[1480,3660,6710],d2=[[1.01,137,798,.53,.76],[1.13,112,564,.46,.91],[.89,155,933,.58,.67],[1.41,91,483,.26,1.14],[1.03,126,665,.56,.77]];function u2(i,e,t){let n=vn[t],s=xn[e].cyl,[r,a,o,c,l]=d2[e],h=t*.5,u=li(14269+e*389+t*9167),d=24e3,f=Math.round(n/120*1.35),m=Math.round(d*f*120/n),x=m/(s*f),g=new Float32Array(m),p=new Float32Array(m),b=Array.from({length:s},(F,H)=>{let $=s===8?[0,1,1,0,1,0,0,1][H]:H%2;return(.77+.38*u())*($===0?1:c)}),y=Array.from({length:s},()=>.131*(u()-.5)),v=(F,H)=>{let $=Math.floor(F),ie=F-$;g[($+m)%m]+=H*(1-ie),g[($+1+m)%m]+=H*ie},_=f*s;for(let F=0;F<_;F++){let H=F%s,$=(.18-.078*h)*l,ie=.113*bn(2*tl*F*5/_)+.09*bn(2*tl*F*9/_),xe=(F+.45+ie+y[H]+(u()-.5)*$)*x,ve=b[H]*(.66+.6*u()),pe=d*(.0028+73e-5*(H%3))*r;v(xe,ve),v(xe+85e-5*d,-ve*.41),v(xe+pe,ve*.71),v(xe+pe*1.45,-ve*.26),v(xe+2.7*pe,ve*.33),p[Math.floor(xe)%m]=ve}let w=Float32Array.from(g,()=>u()*2-1),S=new Float32Array(m),C=0,E=0,M=0,k=0,N=0,D=xm(-1/(.61*x));for(let F=-Math.floor(m/3);F<m;F++){let H=(F+m)%m;k=k*D+p[H];let $=w[H]*l*(.059+.087*h)*(.11+k);C+=.35*(g[H]-C),N+=.69*(C-N),M+=.021*(N-M),E+=.66*($-E),S[H]=N-M+E*.54+$*.34}let O=i.createBuffer(1,m,d),L=O.getChannelData(0);for(let[F,H,$]of[[a,1.15,1.4],[a*1.63,1.86,.89],[o*.55,2.4,.51],[o,2.7,.29+.26*h],[o*2.7,1.9,.13+.14*h],[3930,1.7,.075+.091*h]]){let ie=2*tl*F/d,xe=bn(ie)/(2*H),ve=1/(1+xe),pe=xe*ve,X=2*vd(ie)*ve,te=(xe-1)*ve,me=0,fe=0;for(let oe=-1200;oe<m;oe++){let Le=pe*(S[(oe+m)%m]-S[(oe+m-2)%m])+X*me+te*fe;fe=me,me=Le,oe>=0&&(L[oe]+=$*Le)}}let A=0,B=0;for(let F=0;F<m;F++){let H=Math.tanh((L[F]+.066*S[F])*(5.6+2.5*h));L[F]=H,A+=H*H,B+=H}let P=.287/Lr(.1,xd(A/m));for(let F=0;F<m;F++)L[F]=(L[F]-B/m)*P;return O}function f2(i,e,t){return e.map((n,s)=>{let r=i.createBufferSource(),a=i.createGain();return r.buffer=n,r.loop=!0,r.playbackRate.value=.9,a.gain.value=0,r.connect(a),a.connect(t),r.start(i.currentTime),{g:a.gain,loop:r}})}function Ct(i,e,t,n=.033){Number.isFinite(e)&&i.setTargetAtTime(e,t,n)}var il=class{constructor(e){this.api=e,this.armed=!1,this.running=!1,this.lastGear=1,this.fail=!1}arm(){if(!this.fail)try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e({latencyHint:"interactive"}),this.init()}this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.armed=!0}catch{this.fail=!0,this.dispose()}}init(){let e=this.ctx;this.mix=e.createGain(),this.mix.gain.value=0;let t=e.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=9,t.ratio.value=5,t.attack.value=.005,t.release.value=.15;let n=e.createGain();n.gain.value=.4,this.mix.connect(t),t.connect(n),n.connect(e.destination);let s=e.createDelay(.3),r=e.createBiquadFilter(),a=e.createGain();s.delayTime.value=.089,r.type="lowpass",r.frequency.value=1700,a.gain.value=.12,this.mix.connect(s),s.connect(r),r.connect(a),a.connect(t),this.send=a;let o=li(417),c=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=c.getChannelData(0);for(let h=0;h<l.length;h++)l[h]=o()*2-1;this.noise=c,this.engine=[];for(let h=0;h<5;h++){let u=xn[h].cyl;this.engine.push([gm(e,u,0,923+h*15),gm(e,u,1,445+h*17)])}this.layers=[],this.activeModel=-1,this.voices=[0,1,2,3,4,5].map(h=>{let u=e.createGain(),d=e.createStereoPanner(),f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=970,f.Q.value=.71,u.gain.value=0,f.connect(u),u.connect(d),d.connect(this.mix);let m=[];for(let p=0;p<(h?1:2);p++){let b=e.createOscillator(),y=e.createGain(),v=e.createBiquadFilter();v.type="peaking",v.frequency.value=p?590:158,v.Q.value=1.6,v.gain.value=p?3:4,y.gain.value=h?p?.69:.96:p?.135:.187,b.setPeriodicWave(this.engine[0][p]),b.frequency.value=10,b.connect(v),v.connect(y),y.connect(f),b.start(),m.push(b)}let x=e.createOscillator(),g=e.createGain();return x.type="triangle",g.gain.value=h?.069:.056,x.frequency.value=70,x.connect(g),g.connect(f),x.start(),{volume:u,pan:d,banks:m,lp:f,sub:x,model:0}}),this.wind=this.bed(480,.45),this.tyres=this.bed(1080,1.3),this.motor=this.bed(280,1.91),this.whistle=this.bed(3310,9.3),this.rain=this.bed(3400,.64),this.edges=[this.bed(614,.81,-.95),this.bed(916,.74,.95)]}bed(e,t,n=0){let s=this.ctx,r=s.createBufferSource(),a=s.createBiquadFilter(),o=s.createGain();if(o.gain.value=0,r.buffer=this.noise,r.loop=!0,a.type="bandpass",a.frequency.value=e,a.Q.value=t,r.connect(a),a.connect(o),n){let c=s.createStereoPanner();c.pan.value=n,o.connect(c),c.connect(this.mix)}else o.connect(this.mix);return r.start(0,e*.028%1.9),{freq:a.frequency,g:o.gain}}ping(e=520,t=.14,n=.12,s=e,r=0){if(!this.ctx||!this.armed||this.api.muted?.())return;let a=this.ctx,o=a.createOscillator(),c=a.createGain(),l=a.currentTime+r;o.frequency.setValueAtTime(e,l),o.frequency.exponentialRampToValueAtTime(s,l+n),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(t,l+.006),c.gain.exponentialRampToValueAtTime(1e-4,l+n),o.connect(c),c.connect(this.mix),o.start(l),o.stop(l+n+.01)}burst(e=450,t=.4,n=.19,s=110,r=1.18,a=0){if(!this.ctx||!this.armed||this.api.muted?.())return;let o=this.ctx,c=o.createBufferSource(),l=o.createBiquadFilter(),h=o.createGain(),u=o.currentTime+a;l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(e,u),l.frequency.exponentialRampToValueAtTime(s,u+n*.81),h.gain.setValueAtTime(1e-4,u),h.gain.linearRampToValueAtTime(t,u+.011),h.gain.exponentialRampToValueAtTime(1e-4,u+n),c.buffer=this.noise,c.connect(l),l.connect(h),h.connect(this.mix),c.start(u),c.stop(u+n)}event(e){if(e==="count"&&this.ping(610,.32,.21),e==="go"&&(this.ping(1162,.36,.48),this.burst(260,.31,.38,1200)),e==="land"&&(this.burst(450,1.4,.29,72),this.ping(107,.33,.23,41)),e==="boost"&&(this.burst(416,1.08,.82,3720,.85),this.ping(166,.086,.37,430)),e==="check"&&(this.ping(950,.079,.12),this.ping(1290,.08,.19,1290,.065)),e==="finish")for(let[t,n]of[392,494,587,784].entries())this.ping(n,.24,.49,n,t*.084);["contact","gap","edge","bump"].includes(e)&&(this.ping(138,.4,.32,46),this.burst(1372,1.8,.34,138,.79))}silence(){this.ctx&&(Ct(this.mix.gain,0,this.ctx.currentTime,.018),this.running=!1)}preview(e,t){let n=[7470,6890,7850,5950,6400][e],s=[1020,790,880,698,850][e]+41*bn(t*27.3),r=u=>(u=Be(u,0,1),u*u*(3-2*u)),a=(u,d,f)=>r((t-u)/d)*xm(-Lr(0,t-u-d)*f),o=.53*a(.16,.42,3.65)+a(1.33,.68,2.45),c=Be(.19+(.81*a(.16,.27,14)+.82*a(1.33,.54,12)),.18,1),l=Math.round(s+o*(n-s)),h={s:0,x:0,dx:0,v:0,model:e,rpm:l,gear:1,throttle:c};this.play({track:{world:0},player:h,list:[h]},"preview",!1,1,t),(this.previewClock>t||!this.previewClock)&&(this.previewClock=0);for(let u of[.645,2.06,2.166])if(t>=u&&this.previewClock<u){let d=e===3?.85:e===2?.42:.57;this.burst(808,d,.132,119,.74),this.ping(116,.128,.09,48)}return this.previewClock=t,{rpm:l,lean:o*.009*bn(t*27),stroke:o*.0021*vd(t*37)}}play(e,t,n,s,r){if(!this.ctx||!this.armed)return;let a=this.ctx,o=a.currentTime;if(this.api.muted?.()){this.running&&this.silence();return}this.running||(Ct(this.mix.gain,.82,o),this.running=!0);let{player:c,list:l,track:h}=e,u=t==="count",d=t==="finish",f=u?0:c.v,m=Be(f/74,0,1.2),x=Be(Math.sqrt(s),.57,1.32),g=d?Lr(0,1-r*1.52):1,p=c.throttle??(c.braking||c.air?.22:c.boost?1:.69);if(this.activeModel!==c.model){let y=c.model;if(this.layers[y]||(this.layers[y]=vn.map((v,_)=>u2(a,y,_))),this.exhaust)for(let v of this.exhaust)Ct(v.g,0,o,.01),v.loop.stop(o+.075);this.exhaust=f2(a,this.layers[y],this.voices[0].lp),this.activeModel=y,this.lastGear=c.gear}Ct(this.send.gain,(h.world===2?.18:.092)*(n?.57:1),o);for(let y=0;y<this.voices.length;y++){let v=this.voices[y],_=l[y],w=y!==0;if(!_||_.respawn||_.done&&w){Ct(v.volume.gain,0,o,.017);continue}let S=_.s-c.s,C=_.x-c.x,E=xd(S*S+C*C);if(E>75){Ct(v.volume.gain,0,o);continue}_.model!==v.model&&(v.model=_.model,v.banks.forEach((F,H)=>F.setPeriodicWave(this.engine[_.model][H])));let M=xn[v.model],k=u?1420+250*bn(r*6.37+y)+1410*Lr(0,bn(r*4.82+y))**2:_.rpm,N=w?Be(332/(332+(_.v-c.v)*S/Lr(3,E)),.74,1.35):1,D=Lr(7,k/120*N*x);v.banks.forEach((F,H)=>Ct(F.frequency,D*(1+H*.0022),o,.019));let O=w?M.cyl*.5:[2.5,2.966,3,1.98,3.015][_.model];Ct(v.sub.frequency,D*O,o,.02),Ct(v.pan.pan,w?Be(C/(E*.52+1),-.94,.94):0,o);let L=w?1/(1+.0127*E*E):1,A=_.shift>.064?.36:1;if(!w){let F=k<vn[1]?Be((k-vn[0])/(vn[1]-vn[0]),0,1):1+Be((k-vn[1])/(vn[2]-vn[1]),0,1);for(let H=0;H<3;H++){let $=Math.max(0,1-Math.abs(H-F)),ie=this.exhaust[H];Ct(ie.g,xd($),o,.025),Ct(ie.loop.playbackRate,Be(D*120/vn[H],.48,1.92),o,.016)}}let B=t==="preview"?.88*Be((3.57-r)*3.2,0,1):1,P=w?.179:(.46+p*.64)*B;Ct(v.lp.frequency,(830+k*(n?.27:.49))*M.pitch*(w?.47:1)*(.78+.36*p),o),Ct(v.volume.gain,P*L*A*g,o,.025)}if(!d&&c.gear!==this.lastGear){let y=c.gear>this.lastGear;!u&&mm(c.gear-this.lastGear)===1&&(this.burst(285,.81,.19,73,.7),this.burst(1850,.38,.073,790,1.1,.022),y&&(this.burst(695,.56,.095,210,.67,.064),this.ping(97,.082,.084,50,.066),this.activeModel===3&&this.burst(852,.53,.067,175,.83,.112))),this.lastGear=c.gear}for(let y=0;y<2;y++){let v=y?1:-1,_=Be((c.x*v-5.3)/5.7,0,1),w=c.air?0:h.world===2?.073:.031,S=.81+.12*bn(c.s*.102+1.6*v)+.04*bn(c.s*.356),C=(.142*m*m*S+m*(w+_*_*.167))*(n?.64:1);Ct(this.edges[y].g,g*C,o,.066),Ct(this.edges[y].freq,(445+m*(850+330*v)+_*814)*x,o,.078)}Ct(this.wind.g,m*m*(n?.151:.208)*g,o,.088),Ct(this.wind.freq,(328+m*652)*x,o);let b=Be((mm(c.dx)-4.5)/9,0,1);Ct(this.tyres.g,c.air?0:g*(.096*m+(c.braking?.32:0)+b*.28),o,.047),Ct(this.tyres.freq,(1410+m*735+b*1740)*x,o),Ct(this.motor.g,(c.respawn?0:.265)*p*g*(t==="preview"?Be((3.57-r)*3.2,0,1):1),o),Ct(this.motor.freq,(185+c.rpm*.076)*x,o),Ct(this.whistle.g,(c.boost?.167:.052*m)*g,o),Ct(this.whistle.freq,(830+c.rpm*.39)*x,o),Ct(this.rain.g,h.world===2?.118*g:0,o)}dispose(){this.armed=!1,this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null)}};var vm=`/* Chrono Rush runs in either a portal stage or the standalone player. */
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
`;var{sin:pE,cos:mE,min:bd,max:m2,round:g2,floor:gE,ceil:x2,abs:v2}=Math,bm={help:$p,custom:jp,routes:Xp,standings:Jp,level:i=>ad(i,!0),options:ad,credits:Yp},b2={lobby:qp,finish:Zp,pause:Kp,photo:Qp,replay:tm},yn=i=>i==="count"||i==="drive";function xE(i,e){let t=!0,n=null,s=null,r=a=>{if(!t||s)return;n?.dispose(),n=null;let o={...e,save:l=>{let h=e.load?.();e.save?.({...h,...l})}};s=Pd(i,o);let c=document.createElement("div");c.className="vx-classic",c.style.cssText="padding:8px 12px;color:#e5e9f2;font:500 14px/1.4 system-ui;background:#182233;border-radius:10px;margin-bottom:8px",c.textContent=e.lang==="en"?"Classic mode · 3D could not start on this browser. Your time trials are available.":"Mode classique · La 3D n’a pas pu démarrer dans ce navigateur. Ton contre-la-montre reste disponible.",i.prepend(c)};try{n=new yd(i,e,r),n.enter()}catch(a){r(a)}return()=>{t=!1,n?.dispose(),s?.()}}var yd=class{constructor(e,t,n){this.root=e,this.api=t,this.fallback=n,this.en=+(t.lang==="en"),this.h=new Ga(t),this.T=(s,r)=>this.en?r:s,this.audio=new il(t),this.state="init",this.activeTime=0,this.speed=1,this.panel="",this.dead=!1,this.busy=!1,this.dirty=!0,this.fps=0,this.carTime=0,this.events=new AbortController,this.axes={},this.accum=0,this.paintTime=0,e.innerHTML=`<style>${ka}${vm}</style><section class="vx crush" aria-label="Chrono Rush" data-mode="init">
  <canvas class="vx-scene" aria-label="${this.T("Circuit automobile en 3D","3D racing circuit")}"></canvas>
  ${sm(this.en)}
  <div class="vx-layer"></div>
  <div class="vx-loading" role="status">${$c}<span class="vx-loadtext">${this.T("Préparation de la piste","Preparing track")}</span><i></i></div>
  <div class="vx-toast" role="status" hidden></div></section>`,this.el=e.querySelector(".vx"),this.canvas=this.el.querySelector(".vx-scene"),this.layer=this.el.querySelector(".vx-layer"),this.loader=this.el.querySelector(".vx-loading"),this.loadText=this.loader.querySelector(".vx-loadtext"),this.snack=this.el.querySelector(".vx-toast")}async enter(){try{if(typeof DecompressionStream>"u"||!window.WebGL2RenderingContext)throw Error("Compatibility");this.stage=new Qc(this.canvas,this.en,this.h.opts),this.hud=new Kc(this),this.input=new el(this),this.resize=()=>{this.dead||(this.stage.resize(this.el.clientWidth,this.el.clientHeight),this.el.dataset.layout=this.stage.layout,this.el.classList.toggle("vx-tactile",matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0||this.el.clientWidth<630),this.dirty=!0)},this.observe=new ResizeObserver(this.resize),this.observe.observe(this.el),this.resize();let e={signal:this.events.signal};window.addEventListener("resize",this.resize,e),this.canvas.addEventListener("webglcontextlost",t=>{t.preventDefault(),!this.dead&&(this.input.idle(),this.h.write(),this.loader.hidden=!1,this.loader.classList.remove("vx-measured"),this.loadText.textContent=this.T("Rétablissement de la 3D…","Restoring 3D…"),this.gpuLost=!0,this.stage.releaseContext(),this.rescue=setTimeout(()=>{this.gpuLost&&!this.dead&&this.fallback(Error("GPU context lost"))},8500))},e),this.canvas.addEventListener("webglcontextrestored",()=>{this.dead||(clearTimeout(this.rescue),this.gpuLost=!1,this.stage.optics.landScene=null,this.stage.snap(),this.loader.hidden=!0,this.dirty=!0)},e),document.addEventListener("click",t=>{let n=t.target?.closest?.("[data-do]")?.dataset.do;n==="mute"&&!this.api.muted?.()&&this.audio.arm(),n&&/^(phone|rank|rules|account|lang)/.test(n)&&yn(this.state)&&this.input.idle()},e),this.tick=this.tick.bind(this),this.raf=requestAnimationFrame(this.tick),await this.prepare("lobby")}catch(e){this.dead||this.fallback(e)}}notify(e,t=1.6){this.snack.textContent=e,this.snack.hidden=!1,clearTimeout(this.flash),this.flash=setTimeout(()=>this.snack.hidden=!0,t*1e3)}persist(){!this.h||!this.pack||this.busy||!this.pack.race||(this.state==="drive"||this.state==="pause"||this.state==="photo"&&this.from==="pause")&&this.h.store(this.pack)}async prepare(e,t=null,n=null){if(this.busy||this.dead)return;let s=e!=="lobby",r=this.state==="init";this.busy=!0,this.layer.inert=!0,this.input.release(),this.hud.el.hidden=!0,this.endPreview(),this.audio.silence(),this.loader.classList.add("vx-measured"),this.loader.style.backgroundImage=`linear-gradient(100deg,#080d16ed,#10121ac9),url("${fs("region"+this.h.t.world+".webp")}")`,this.loader.classList.toggle("vx-subload",!r);let a=setTimeout(()=>{this.busy&&(this.loader.hidden=!1)},170);try{let o=t||(s?this.h.grid(n):this.h.build()),c=(h,u)=>{this.gpuLost||this.dead||(this.loader.style.setProperty("--ready",h/u),this.loadText.textContent=h===u?this.T("Préparation de l’éclairage","Preparing lighting"):this.T("Chargement de la piste","Loading track")+"  ·  "+h+" / "+u)};if(!await this.stage.load(o,{grid:s,progress:c})||this.dead)return;if(this.pack=o,this.report=null,this.league=!1,this.replay=null,this.follow=0,s)this.panel="",this.stage.snap(),this.replay=new Wa(o),this.state="count",this.left=t?1.52:3.14,this.stage.L.startLight.value=0,this.lastNumber=-1,this.waiting=!0,this.countResume=!!t,this.hud.begin(),this.nextSave=o.clock+4.5,this.finishTime=0,this.accum=0;else{if(this.state="lobby",this.panel!=="custom"){let h=[.643,.78,-.662,.62,-.69,.815,.69,-.61,.77,.42,-.61,.72][o.track.index];Object.assign(this.stage.rig,{orbit:h,sky:1.08,reach:6.25}),this.panel="",this.heldOrbit=!1}this.carTime=0}this.stage.world.fx.clear(),this.snack.hidden=!0,this.render(),this.paint(0),this.last=performance.now(),this.refreshAt=this.last,this.h.write(),this.loader.hidden=!0}catch(o){this.dead||this.fallback(o)}finally{clearTimeout(a),this.busy=!1,this.layer.inert=!1}}render(){let e=bm[this.panel]||b2[this.state],t=this.layer.querySelector(".vx-flow")?.scrollTop||0,n=this.layer.contains(document.activeElement)?document.activeElement?.dataset.cr:"";this.el.dataset.mode=this.state,this.el.dataset.panel=this.panel,this.layer.innerHTML=e?e(this):"",this.hud.el.hidden=!yn(this.state),this.hud.gas.hidden=this.h.opts.auto||!this.pack.race,this.hud.el.classList.toggle("vx-manual",!this.hud.gas.hidden);let s=this.layer.querySelector(".vx-flow");s&&this.panel===this.wasPanel&&(s.scrollTop=t),n&&Array.from(this.layer.querySelectorAll("button")).find(a=>a.dataset.cr===n)?.focus({preventScroll:!0}),this.wasPanel=this.panel,this.dirty=!0}zoom(e){let t=this.stage.rig;t.reach=Be(t.reach-e*Math.max(.77,t.reach*.118),3.51,30.5),this.dirty=!0}savePhoto(){if(this.shooting)return;this.shooting=!0;let e="Chrono-Rush-"+String(this.h.current+1).padStart(2,"0")+"-"+Date.now()+".jpg";this.stage.capture(()=>this.paint(0)).then(t=>{if(this.dead)return;let n=URL.createObjectURL(t),s=document.createElement("a");s.href=n,s.download=e,this.el.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4),this.notify(this.T("Photo prête","Photo ready"))}).catch(()=>this.notify(this.T("Photo indisponible sur cet appareil","Photo unavailable on this device"))).finally(()=>{this.shooting=!1})}pause(){yn(this.state)&&(this.lastRun=this.state,this.input.release(),this.audio.silence(),this.state="pause",this.panel="",this.persist(),this.render())}resume(){this.state==="pause"&&(this.input.release(),this.state=this.lastRun||"drive",this.last=performance.now(),this.panel="",this.audio.arm(),this.render())}changeView(){let e=this.h.opts;if(this.state==="replay"){this.replayView=(this.replayView+1)%5,this.stage.snap(),this.dirty=!0,this.notify(this.replayView===4?this.T("Caméra TV","TV camera"):Cr[this.replayView][this.en],.82);return}e.view=(e.view+1)%Cr.length,this.stage.snap(),this.h.write(),this.dirty=!0,this.notify(Cr[e.view][this.en],.82)}back(){if(this.panel){this.panel="",this.render();return}switch(this.state){case"lobby":break;case"count":case"drive":this.pause();break;case"pause":this.resume();break;case"photo":{Object.assign(this.stage.rig,this.savedRig),this.state=this.from,this.follow=this.wasFollowing||0,this.panel=this.beforePanel,this.stage.snap(),this.render();break}case"replay":this.state="finish",this.follow=0,this.stage.snap(),this.render();break;case"finish":this.prepare("lobby");break}}photo(){this.state==="photo"||this.busy||(yn(this.state)&&this.pause(),this.from=this.state,this.beforePanel=this.panel,this.panel="",this.savedRig={...this.stage.rig},this.photoPack=this.state!=="lobby"&&this.pack.race,this.wasFollowing=this.follow,this.state!=="lobby"&&Object.assign(this.stage.rig,{orbit:.68,sky:1.18}),this.stage.rig.reach=Qh(this.stage.camera.aspect),this.state="photo",this.audio.silence(),this.stage.snap(),this.render())}setting(e,t){let n=this.h.opts;if(e==="tier"){if(n.tier=t,this.h.select(this.h.current),this.panel=this.panel==="level"?"":this.panel,this.h.write(),this.h.t.index!==this.pack.track.index){this.prepare("lobby");return}}else e==="quality"?(n.quality=t-1,this.resize(),this.stage.quality>=2&&this.stage.upgrade()):["view","assist","stripe"].includes(e)?n[e]=t:["labels","auto","guide","reduced"].includes(e)&&(n[e]=!!t);["reduced","view"].includes(e)&&this.stage.snap(),e==="assist"&&(this.pack.assist=n.assist),e==="stripe"&&this.stage.ride(n.color,n.stripe),this.h.write(),this.render()}endPreview(){this.sample&&(this.sample=null,this.revPose=null,this.layer.querySelector("[data-cr=rev]")?.setAttribute("aria-pressed","false"),this.audio.silence(),this.dirty=!0)}audition(){if(!(this.panel!=="custom"||this.state!=="lobby")){if(this.sample){this.endPreview();return}if(this.api.muted?.()){this.notify(this.T("Active le son pour écouter","Turn the sound on to listen"));return}if(this.audio.arm(),!this.audio.armed){this.notify(this.T("Audio indisponible","Audio unavailable"));return}this.sample={id:this.h.opts.driver,elapsed:0}}}previewEngine(e){let t=this.sample;if(this.panel!=="custom"||this.state!=="lobby"||t.elapsed>=3.65||this.api.muted?.()){this.endPreview();return}let n=this.revPose=this.audio.preview(t.id,t.elapsed);t.elapsed+=e;let s=this.layer.querySelector("[data-cr=rev]");s&&(s.setAttribute("aria-pressed","true"),s.style.setProperty("--power",Math.min(1,n.rpm/8e3)),s.querySelector("b").textContent=String(50*g2(n.rpm/50))+(this.en?" rpm":" tr/min"))}action(e){if(this.dead||this.busy||this.shooting||!e)return;let[t,n]=e.split("/"),s=Number(n),r=this.h,a=r.opts,o=this.pack,c=this.state==="lobby",l=yn(this.state);if(bm[t]){this.panel=t,t==="routes"&&(this.area=r.t.world),this.render();return}switch(t){case"rev":this.audition();return;case"back":this.endPreview(),this.back();return;case"resume":this.resume();return;case"pause":this.pause();return;case"lobby":this.persist(),this.panel="",r.select(r.current),this.prepare("lobby");return;case"car":a.driver=(a.driver+s+5)%5,this.prepare("lobby");return;case"mode":if(r.setMode(n),r.t.index!==o.track.index){this.prepare("lobby");return}break;case"paint":a.color=s,this.stage.ride(s,a.stripe);break;case"ghost":r.ghost=!r.ghost;break;case"region":this.area=s,this.render();return;case"track":r.select(s),this.panel="",this.prepare("lobby");return;case"tier":case"quality":case"assist":case"guide":case"labels":case"view":case"stripe":case"reduced":case"auto":this.setting(t,s);return;case"start":case"retry":case"next":case"continue":{if(t==="start"&&!c||t==="next"&&this.state!=="finish"||t==="retry"&&this.state==="finish"&&o.mode==="cup")return;if(this.audio.arm(),t==="next"){if(this.h.duel)return;o.mode==="cup"?r.select(o.track.index):r.select((r.current+1)%Kn.length)}let h=t==="continue"?r.restore():null;if(t==="continue"&&!h){r.checkpoint=null,this.notify(this.T("Reprise indisponible","Cannot restore this run")),this.render();return}t!=="continue"&&!r.single&&(r.checkpoint=null),this.prepare("count",h,t==="retry"?o.seed:null);return}case"recover":if(o.player.done||c||this.state==="photo")return;qd(o.player),this.stage.snap(),this.stage.world.fx.clear(),this.hud.call(this.T("Dernière porte","Last checkpoint")),this.state==="pause"&&this.resume();return;case"camera":(l||this.state==="replay")&&this.changeView();return;case"photo":this.photo();return;case"zoom":this.zoom(s);return;case"angle":Object.assign(this.stage.rig,{orbit:.68,sky:1.24,reach:Qh(this.stage.camera.aspect)}),this.dirty=!0;return;case"savePhoto":this.savePhoto();return;case"table":this.league=!!s,this.render();return;case"replay":this.input.release(),this.audio.silence(),this.stage.snap(),this.stage.world.fx.clear(),this.replayView=a.reduced?a.view:4,this.analysis=!1,this.state="replay",this.frozen=!1,this.at=0,this.follow=0,this.rate=1,this.audio.arm(),this.render();return;case"analysis":this.state==="replay"&&(this.analysis=!this.analysis,this.render());return;case"moment":{if(this.state!=="replay"||!this.analysis)return;this.at=this.replay.nextClip(this.at,this.follow),this.stage.snap(),this.stage.world.fx.clear(),this.dirty=!0;return}case"freeze":this.at>=this.replay.duration&&(this.at=0,this.stage.snap(),this.stage.world.fx.clear()),this.frozen=!this.frozen,this.render();return;case"follow":this.follow=(this.follow+1)%o.list.length,this.follow&&this.stage.upgrade(this.follow),this.stage.snap(),this.render();return;case"rate":this.rate={.25:.5,.5:1,1:1.5,1.5:.25}[this.rate],this.render();return;default:return}this.h.write(),this.render()}onEvent=(e,t,n)=>{let{hud:s,stage:r,h:a,pack:o,T:c}=this;switch(this.audio.event(e),e){case"bump":case"contact":r.impulse(e==="contact"?1.09:Be(n*.066,.22,.93)),r.world.fx.contact(t,e==="contact");break;case"land":r.impulse(.89);break;case"gap":s.call(c("Prends plus de vitesse","Take the jump faster"),1.08,"bad");break;case"edge":s.call(c("Sortie de piste","Off track"),1.02,"bad");break;case"check":{let l=t.times[t.check],h=a.best?.times?.[t.check],u=l-h,d=h&&!o.race?(u<0?"−":"+")+v2(u).toFixed(3)+" s":Si(l);s.call(c("Porte ","Gate ")+t.check+"  ·  "+d,1.28,h&&!o.race&&u<0?"good":""),this.nextSave=o.clock;break}}};finish(){let e=this.pack;this.input.release(),this.state="finish",e.player.ticks%5&&this.replay.record(e,!0),this.lastFrame=e.list.map(n=>({...n,over:0}));let t=jd(e);this.report=this.h.finish(e,t),this.league=!!this.report.over,this.finishTime=0,this.stage.world.fx.clear(),this.stage.snap(),this.render()}advance(e){let{pack:t,stage:n,hud:s,audio:r}=this;if(this.state==="count"){this.waiting||(this.left=m2(0,this.left-e)),this.waiting=!1;let a=bd(3,x2(this.left));n.L.startLight.value=this.left>0?3.14-this.left:4,a!==this.lastNumber&&(s.signal(a?String(a):"GO"),r.event(a?"count":"go"),this.lastNumber=a),this.left||(this.state="drive",this.started=t.clock,this.accum=0,this.render())}if(this.state==="drive"){for(t.clock-this.started>.58&&(s.lights.hidden||s.signal(""),t.clock-this.started>1.45&&(n.L.startLight.value=0)),this.accum+=bd(e,.147);this.accum>=_t;)if(this.accum-=_t,El(t,this.axes,this.onEvent),this.replay.record(t),t.player.done){this.finish();break}t.clock>=this.nextSave&&(this.persist(),this.nextSave=t.clock+5.25)}if(this.state==="replay"&&!this.frozen&&(this.at=bd(this.replay.duration,this.at+e*this.rate),this.at>=this.replay.duration&&(this.frozen=!0,this.render()),this.dirty=!0),this.state==="finish"&&(this.finishTime+=e),yn(this.state)||this.state==="finish"&&this.finishTime<1.67)r.play(t,this.state,this.h.opts.view===3,1,this.state==="finish"?this.finishTime:this.activeTime);else if(this.state==="replay"&&!this.frozen){let a=this.replay.seek(this.at),o=a[this.follow],c=this.follow?[o,...a.filter(l=>l!==o)]:a;r.play({list:c,player:o,track:t.track},"replay",this.replayView===3,this.rate,this.at)}else this.sample?this.previewEngine(e):r.running&&r.silence()}paint(e){let{stage:t,pack:n,state:s,h:r}=this;if(!t||!n||!t.live)return;let a=s==="photo"?this.from:s,o=this.activeTime,c=s,l={mode:r.opts.view,left:this.left,rear:this.axes.rear,drawer:!!this.panel,freeze:this.heldOrbit};if(a==="lobby"&&(o=this.carTime,l.garage=!0,this.revPose&&!r.opts.reduced&&(l.rev=this.revPose),s==="lobby"&&(c="garage")),s==="pause"&&(c=this.lastRun||"drive"),a==="finish"&&(l.poses=this.lastFrame,o=r.opts.reduced?0:this.finishTime),a==="replay"&&(l.poses=this.replay.seek(this.at),l.mode=this.replayView,l.rear=!1,o=this.at,this.follow&&l.mode===3&&!t.close[this.follow]&&(l.mode=0),s==="replay")){this.analysis&&(l.tape=this.replay,em(this,l.poses[this.follow]));let h=this.layer.querySelector("[data-scrub]");h&&(h.value=this.at);let u=this.layer.querySelector(".vx-playhead");u&&(u.textContent=Si(this.at,1))}(a==="replay"||s==="photo")&&(l.follow=this.follow),t.draw(c,o,s==="replay"&&this.frozen?0:s==="replay"?e*this.rate:e,l),yn(s)&&this.hud.paint(),this.dirty=!1}tick(e){if(this.dead)return;this.raf=requestAnimationFrame(this.tick);let t=Be((e-(this.last||e))/1e3,0,.2);if(this.last=e,!(this.busy||!this.pack||this.gpuLost||document.hidden||this.shooting)){t>.002&&t<.19&&(this.fps=this.fps?this.fps*.956+.044/t:1/t);try{if(document.querySelector("dialog[open]")&&yn(this.state)&&this.pause(),this.input.poll(),this.busy||this.dead)return;yn(this.state)&&(this.activeTime+=t),this.state==="lobby"&&(this.carTime+=t),this.stage.auto(t,this.state==="drive"),this.advance(t);let n=yn(this.state),s=this.state==="lobby"||this.state==="finish";(n||this.stage.redraw||this.dirty||s&&!this.h.opts.reduced&&e-this.paintTime>34)&&(this.paint(n||this.state==="replay"?t:0),this.paintTime=e,this.stage.redraw=!1)}catch(n){this.fallback(n)}}}dispose(){this.dead||(this.persist(),this.dead=!0,this.events.abort(),cancelAnimationFrame(this.raf),clearTimeout(this.flash),clearTimeout(this.rescue),this.observe?.disconnect(),this.input?.dispose(),this.hud?.destroy(),this.audio?.dispose(),this.stage?.dispose())}};export{xE as mount,zm as simulation};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
