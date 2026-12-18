import {normalize,grid as patternGrid,hit,toggle,events,mixdown,wave,loopBars} from './handpan-loops.js?v=207';
import {instrument as voiceSample,drum,rhythm,loadAcoustic} from './handpan-sounds.js?v=229';
import {gallery} from './handpan-gallery.js?v=229';

const KEYS = 'ASDFGHJKL';
const SCALES = [
  [50, 57, 58, 60, 62, 64, 65, 67, 69],
  [50, 57, 59, 61, 62, 64, 66, 69, 71],
  [45, 52, 55, 57, 59, 60, 62, 64, 67],
  [53, 55, 57, 60, 62, 65, 67, 69, 72],
  [48, 55, 56, 59, 60, 62, 63, 65, 67]
];
const SPELLING = ['Do','Do♯','Ré','Mi♭','Mi','Fa','Fa♯','Sol','La♭','La','Si♭','Si'];
const PADS = Array.from(KEYS, (_, i) => {
  const angle = (i%2 ? -1 : 1) * (Math.ceil(i/2) - .5) * Math.PI / 4;
  return i ? [Math.sin(angle)*.672, Math.cos(angle)*.672, -angle] : [0,0,0];
});
const EMPTY = () => Array(16).fill(0);
const LENGTHS=[1,2,4,8], BAR=32768, STEPS_PER_BAR=8;
const SAMPLE_RATE = 44100;
const TAU = Math.PI*2;
const clamp = (x, a, b) => Math.min(b,Math.max(a,x));
function randomStream(seed) {
  return () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
}

function synthesize(note, pad) {
  const sr = SAMPLE_RATE, n = sr*4;
  const f = 440 * 2 ** ((note-69)/12);
  const rnd = randomStream(8321 + note);
  const body = new Float32Array(n);
  // Damped modal pairs. Small splits in the tuning produce the shimmer of
  // the steel shell. The octave and twelfth sing for less time than the bass.
  function ring(freq, gain, decay, rise) {
    const radius = Math.exp(-1/(sr*decay)), omega = TAU*freq/sr;
    const c1 = 2*radius*Math.cos(omega), c2 = radius*radius;
    const attack = Math.exp(-1/(sr*rise));
    let a = 0, b = -gain*Math.sin(omega)/radius, edge = 1;
    const end = Math.min(n,Math.ceil(8*sr*decay));
    for (let k=0;k<end;k++) {
      body[k] += a*(1-edge);
      const next = a*c1-b*c2;
      b=a; a=next; edge*=attack;
    }
  }
  const life = .74 - .22*(pad/8);
  ring(f, .237, life, .003);
  ring(f + .69, .044, life*.88, .014);
  ring(2.001*f, .089, life*.64, .0018);
  ring(2*f - 1.94, .031, life*.8, .009);
  ring(3.003*f, .070, life*.43, .0012);
  ring(2.996*f, .017, life*.49, .006);
  ring(4.21*f, .029, .079, .0005);
  ring(5.43*f, .024, .044, .0006);
  ring(7.12*f, .018, .031, .00045);
  ring(99, pad ? .035 : .083, .105, .001); // cavity response
  ring(f*1.013, .065, .038, .001);
  let noise = 0;
  for (let i=0;i<1800;i++) {
    noise = .74*noise + .26*(rnd()-.5);
    body[i] += noise*.27*Math.exp(-i/280)*Math.min(i/15,1);
  }
  // Early reflections and a diffuse stereo tail. The tap location gently
  // shifts the direct sound across the stereo field.
  return [-1,1].map(side => {
    const channel = new Float32Array(n);
    const direct = .90 + side*PADS[pad][0]*.23;
    const d1 = 1059 + side*137, d2 = 1758 - side*281, d3 = 3443 + side*184;
    for (let i=0;i<n;i++) {
      const room = (i>=d1 ? body[i-d1]*.135 : 0) - (i>=d2 ? body[i-d2]*.078 : 0)
        + (i>=d3 ? .156*channel[i-d3] : 0);
      channel[i] = (direct*body[i] + room)*Math.min(1,(n-i)/2250);
    }
    return channel;
  });
}

// Render the metal only once. The hit targets, labels and ripples are live DOM.
function drawPan(canvas) {
  const ctx=canvas.getContext('2d');
  if (!ctx) return;
  const size=canvas.width=canvas.height=1080;
  const rand = randomStream(35755);
  const radial=(r,stops,x=0,y=0)=>paint(ctx.createRadialGradient(x,y,0,0,0,r),stops);
  const linear=(stops,x=-1,y=-1)=>paint(ctx.createLinearGradient(x,y,-x,-y),stops);
  const paint=(value,stops)=>{
    for (const [at,color] of stops) value.addColorStop(at,color);
    return value;
  };
  const oval=(r,fill,yScale=1,stroke=0)=>{
    ctx.beginPath();ctx.ellipse(0,0,r,r*yScale,0,0,TAU);
    if(stroke){ctx.strokeStyle=fill;ctx.lineWidth=stroke;ctx.stroke()}
    else {ctx.fillStyle=fill;ctx.fill()}
  };
  ctx.translate(size*.5,size*.5);ctx.scale(size*.497,size*.497);
  const copper=linear([[0,'#1c1f24'],[.11,'#664c3d'],[.22,'#daa76d'],[.34,'#fce2ac'],[.43,'#a1724b'],
    [.55,'#694735'],[.62,'#cb9863'],[.78,'#f4cb92'],[.93,'#84634c'],[1,'#392c25']]);
  oval(1,'#181e22');oval(.992,copper);oval(.982,'#3b2e2c');oval(.978,'#14191f');
  oval(.962,linear([[.05,'#152126'],[.31,'#c4c6bf'],[.48,'#32383a'],[.6,'#909b99'],[.78,'#14191b']]));
  oval(.957,'#131d21');
  oval(.949,radial(.949,[[0,'#d7f0e2'],[.15,'#7eb4bb'],[.4,'#346378'],[.69,'#173648'],[.9,'#0a1a28'],[.98,'#101722'],[1,'#080e10']],-.54,-.58));
  oval(.944,radial(.944,[[0,'#ffb76573'],[.19,'#dc814930'],[.43,'#c1644700']],.64,.52));
  // Anisotropic reflections on brushed blue steel.
  if (ctx.createConicGradient) {
    const sheen=ctx.createConicGradient(-.52,0,0);
    for (const [angle,opacity] of [[0,.01],[.06,.22],[.12,.02],[.2,.09],[.32,.01],[.38,.22],[.41,.03],[.5,.15],[.59,.01],[.64,.07],[.72,.23],[.81,.06],[.92,.17],[1,.01]]) {
      sheen.addColorStop(angle,'rgba(182,212,214,'+opacity+')');
    }
    oval(.943,sheen);
  }
  for(let i=.18;i<.944;i+=.0032){
    oval(i,rand()<.52?'#d1e6e90a':'#050c1014',1,.0013);
  }
  for(let i=0;i<5100;i++){
    const r=Math.sqrt(rand())*.936, angle=rand()*TAU;
    ctx.beginPath();ctx.arc(r*Math.cos(angle),r*Math.sin(angle),.002+rand()*.015,0,TAU);
    ctx.strokeStyle=rand()<.5?'#bce3f712':'#07091010';ctx.lineWidth=.0018;ctx.stroke();
  }
  // Brass rim and engraved leaves between the eight outer notes.
  oval(.937,copper,1,.012);
  oval(.942,'#ffeeb795',1,.003);
  oval(.971,copper,1,.005);
  for(let i=0;i<8;i++){
    ctx.save();ctx.rotate(i*Math.PI/4);
    ctx.strokeStyle=copper;
    for (const sign of [-1,1]){
      ctx.save();ctx.scale(sign,1);
      ctx.beginPath();ctx.moveTo(0,-.389);
      ctx.bezierCurveTo(.12,-.556,-.005,-.646,0,-.798);
      ctx.bezierCurveTo(.018,-.647,.163,-.522,0,-.389);
      ctx.lineWidth=.004;ctx.stroke();
      ctx.beginPath();ctx.moveTo(.01,-.678);
      ctx.quadraticCurveTo(.015,-.802,.126,-.86);
      ctx.quadraticCurveTo(.055,-.85,.022,-.767);
      ctx.lineWidth=.003;ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();ctx.moveTo(0,-.398);ctx.lineTo(0,-.633);
    ctx.strokeStyle='#ffdc9b95';ctx.lineWidth=.003;ctx.stroke();
    for(let n=0;n<3;n++){
      ctx.beginPath();ctx.arc(0,-.461-n*.047,.013-n*.003,0,TAU);
      ctx.fillStyle='#ffdf9bd1';ctx.fill();
    }
    ctx.restore();
  }
  // Inlaid arcs, pairs of hairlines and tiny lozenges.
  oval(.926,'#dfbe884a',1,.002);
  oval(.92,'#dfbe8880',1,.002);
  oval(.355,'#0210158c',1,.006);
  oval(.352,'#e1bd878c',1,.0025);
  oval(.367,'#e1bd8752',1,.002);
  for (let i=0;i<8;i++) {
    ctx.save();ctx.rotate(i*Math.PI/4);
    for (let d=0;d<3;d++) {
      ctx.save();ctx.translate(0,-.897+.03*d);ctx.scale(.013-d*.003,.019-d*.005);
      ctx.rotate(Math.PI/4);ctx.fillStyle='#ddbf8cbb';ctx.fillRect(-.65,-.65,1.3,1.3);ctx.restore();
    }
    ctx.restore();
  }
  PADS.forEach(([x,y,a],i)=>{
    ctx.save();ctx.translate(x,y);ctx.rotate(a);
    const r=i ? .23 - (i-1)*.003 : .325;
    ctx.scale(r,r*(i?1.09:1));
    // Keep a single light direction across the rotated ovals.
    const u=.58*Math.cos(a)+.72*Math.sin(a),v=.72*Math.cos(a)-.58*Math.sin(a);
    oval(1.11,radial(1.11,[[0,'#00000000'],[.73,'#00000000'],[.84,'#12233366'],[.91,'#03091266'],[1,'#00000000']]));
    oval(1.005,linear([[0,'#0e1114'],[.34,'#1d3039'],[.57,'#375059'],[1,'#c2d3d5']],-u,-v));
    oval(.979,linear([[0,'#091625'],[.24,'#132d42'],[.46,'#527c8e'],[.75,'#679ca7'],[.9,'#dcceaf'],[1,'#ffe1a3']],-u,-v));
    oval(.978,radial(.98,[[0,'#071c29d1'],[.55,'#081621a3'],[.8,'#22374245'],[1,'#1e2d3300']],-.25*u,-.25*v));
    oval(.84,'#081e2640',1,.012);
    oval(.81,'#dee8dc35',1,.006);
    oval(.665,linear([[0,'#161d22'],[.38,'#384a53'],[.73,'#83979a'],[1,'#e8ddbe']],-u,-v));
    oval(.645,linear([[0,'#e2d4b8'],[.18,'#8ba2aa'],[.57,'#354950'],[.84,'#142025'],[1,'#212b31']],-u,-v));
    oval(.61,radial(.61,[[0,'#305063'],[.6,'#113046'],[.84,'#0f2736'],[1,'#081827']],-.23*u,-.23*v));
    oval(.605,radial(.605,[[0,'#dbf2ed1c'],[.71,'#ffffff00'],[1,'#010b11a0']],-.37*u,-.37*v));
    const gold=linear([[0,'#a85b25'],[.15,'#f9d991'],[.37,'#a87245'],[.51,'#764724'],[.74,'#fac482'],[.93,'#fff3b9'],[1,'#89512c']],-u,-v);
    oval(.977,gold,1,.012);
    oval(.657,gold,1,i ? .018 : .043);
    oval(.689,'#0a171e9c',1,.013);
    oval(.534,'#ecc18145',1,.006);
    if(!i){
      oval(.947,'#f7d599c9',1,.022);oval(.90,'#fff5b694',1,.005);
      oval(.73,'#ddb982bd',1,.012);
      ctx.setLineDash([.009,.045]);
      oval(.821,gold,1,.102);ctx.setLineDash([]);
    }
    ctx.restore();
  });
  const image=ctx.getImageData(0,0,size,size);
  const data=image.data;
  for (let i=0;i<data.length;i+=4) if (data[i+3]) {
    const v=(rand()+rand()-1)*13;
    data[i]+=v;data[i+1]+=v;data[i+2]+=v;
  }
  ctx.putImageData(image,0,0);
}

const ICONS={
  drums:'<ellipse cx="12" cy="11" rx="9" ry="3.5"/><path d="M3 11v6c0 2 4 3.5 9 3.5s9-1.5 9-3.5v-6M7 14v5m10-5v5M3 3l7 7M21 3l-7 7"/>',
  steps:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
  loop:'<path d="M4 10V8c0-2 2-4 4-4h11m-3-3 3 3-3 3M20 14v2c0 2-2 4-4 4H5m3 3-3-3 3-3"/><path d="M8 11v2m4-4v6m4-4v2"/>',
  challenge:'<path d="M8 6.3a3 3 0 0 1 4-3 3 3 0 0 1 4 3A4 4 0 0 1 19 13a4.5 4.5 0 0 1-3 7 3 3 0 0 1-4 .2A3 3 0 0 1 8 20a4.5 4.5 0 0 1-3-7 4 4 0 0 1 3-6.7ZM12 3.3v17M8 6a5 5 0 0 0 1 3m7-3a5 5 0 0 1-1 3M5 13h2m12 0h-2M9 17a3 3 0 0 0 3-3 3 3 0 0 0 3 3"/>',
  volume:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  mute:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m-6 0 6-6"/>',
  play:'<path fill="currentColor" d="M6 4l13 8-13 8Z"/>',
  stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
  rec:'<circle cx="12" cy="12" r="7" stroke="none" fill="currentColor"/>',
  undo:'<path d="m8 5-5 5 5 5M3 10h12c7 0 7 10 0 10h-3"/>',
  clear:'<path d="M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  demo:'<path d="M9 16V6l11-3v11M9 10l11-3"/><ellipse cx="6" cy="17" rx="3" ry="3"/><ellipse cx="17" cy="15" rx="3" ry="3"/>',
  publish:'<path d="M12 16V3M7 8l5-5 5 5M4 14v6h16v-6"/>',
  check:'<path d="M5 12l4 4 10-10"/>'
};
function icon(name){
  return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+ICONS[name]+'</svg>';
}
const STYLE=`
.panmusic {
 --ink:#202021; --coral:#ff5632; --sea:#156d68; --sand:#eeece5; --mute:#625f59;
 max-width:1100px;width:100%;margin:0 auto;padding:10px 0 22px; color:var(--ink);
 display:grid;grid-template-columns: minmax(0,1.08fr) minmax(414px,1fr);
 grid-template-areas:'drum modes' 'drum editor';gap:18px clamp(22px,3vw,54px);
 align-items:center;justify-content:center;align-content:center;
 grid-template-rows:auto 1fr; text-align:left; font-size:1rem; line-height:1.35;
}
.panmusic * {box-sizing:border-box}
.panmusic [hidden]{display:none!important}
.panmusic :is(select,button,input){font:inherit;color:inherit;margin:0;cursor:pointer;line-height:1.2;letter-spacing:inherit;min-width:0;}
.panmusic button {background:none;border:0;padding:0;box-shadow:none;font-weight:700;touch-action:manipulation;user-select:none;-webkit-tap-highlight-color:transparent;transition:opacity .15s,background-color .15s,transform .15s}
.panmusic button:not(:disabled):active {transform:scale(.97)}
.panmusic button:disabled {opacity:.41;cursor:default}
.panmusic :focus-visible {outline:3px solid #007b9f;outline-offset:3px}
.panmusic svg {flex:none;display:block}
.panmusic .pm-row {display:flex;align-items:center;gap:8px;justify-content:space-between}
.panmusic .pm-row > * {min-width:0}
.panmusic .pm-tabs {display:flex;grid-area:modes;gap:4px;padding:4px;border-radius:33px;background:#e9e7df}
.panmusic :is(.pm-tabs,.pm-pages) button {display:flex;flex:1;align-items:center;justify-content:center;gap:8px;padding:10px 0;border-radius:28px;font-size:.95rem;white-space:nowrap;transition:transform .15s}
.panmusic :is(.pm-tabs,.pm-pages) button[aria-pressed=true]{color:white;background:var(--ink)}
.panmusic .pm-left {grid-area:drum;width:100%;align-self:center;display:grid;gap:18px}
.panmusic .pm-steel {
 width:min(100%,57vh,535px); min-width:min(100%,350px); margin:auto; aspect-ratio:1;
 border-radius:50%; position:relative; isolation:isolate; container-type:inline-size;
 box-shadow:0 12px 12px -8px #11252c60,0 30px 32px -21px #3a434c50; background:#253e4a;
 touch-action:none; -webkit-touch-callout:none;user-select:none;
}
.panmusic canvas {width:100%;height:100%;position:absolute;inset:0;display:block;pointer-events:none}
.panmusic .pm-pad {
 position:absolute;display:flex;flex-direction:column;justify-content:center;align-items:center;
 color:#fff9eb;width:23.5%;height:23.5%;border-radius:50%;text-shadow:0 2px 3px #0e202d;
 font-size:clamp(.93rem,4cqw,1.45rem);line-height:1.06;font-weight:760;
 transform:translate(-50%,-50%)!important;gap:.68cqw;touch-action:none;
}
.panmusic .pm-pad[data-pad="0"]{width:41%;height:41%;font-size:clamp(16px,4.6cqw,26px);
 background:radial-gradient(closest-side,#0c191ddd 41%,#0b1417d9 44%,#eac492aa 45%,transparent 46%)}
.panmusic .pm-pad :is(span,kbd){pointer-events:none;position:relative}
.panmusic .pm-pad kbd {font:inherit;color:#ffe0a6;font-size:clamp(.75rem,2.95cqw,1.08rem);font-weight:600;}
.panmusic .pm-pad:focus-visible {outline-color:#fff8df}
.panmusic .pm-pad:before,.panmusic .pm-pad:after{content:'';position:absolute;inset:3%;border-radius:inherit;opacity:0;pointer-events:none}
.panmusic .pm-pad:before{background:radial-gradient(#48332622,#ce78144d 39%,#ffbf638c 56%,#ffe4a8cc 63%,#ffb04250 71%,transparent);box-shadow:0 0 14px 5px #ffcf8347,inset 0 0 5px #ffe0ac}
.panmusic .pm-pad:after{border:3px solid #fff4c6}
.panmusic .pm-pad.pm-lit:before{animation:pmBell .55s both}
.panmusic .pm-pad.pm-lit:after{animation:pmWave .6s both}
.panmusic .pm-pad.pm-lit.pm-wrong:before{background:#d3341fb0}
.panmusic .pm-pad.pm-lit.pm-wrong:after{border-color:#ff8d8d}
.panmusic .pm-pad[aria-disabled=true] {cursor:default}
@keyframes pmBell{0%,30%{opacity:1}100%{opacity:0}}
@keyframes pmWave{from{transform:scale(.6);opacity:1}to{transform:scale(1.28);opacity:0}}
.panmusic .pm-controls{max-width:455px;width:100%;margin:0 auto;gap:26px}
.panmusic .pm-controls select{
 border:1px solid #d5d2c8;border-radius:24px;padding:10px 35px 10px 15px;max-width:62%;
 appearance:none;background:#fffdf9 url("data:image/svg+xml,%3Csvg viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4 7l6 6 6-6' fill='none' stroke='%23202021' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") right 12px center/15px no-repeat;font-size:.93rem;font-weight:650;
}
.panmusic .pm-controls select:disabled{opacity:.64;cursor:default}
.panmusic .pm-controls > div {max-width:165px;flex:1}
.panmusic input[type=range]{accent-color:var(--ink);height:32px;min-width:60px;width:100%;padding:0;flex:1}
.panmusic .pm-volume {padding:8px 4px;display:grid;place-items:center}
.panmusic .pm-edit {grid-area:editor;align-self:start;min-width:0}
.panmusic .pm-title {font:inherit;font-weight:800;font-size:clamp(1.25rem,2.1vw,1.65rem);letter-spacing:-.03em;line-height:1.15;margin:0}
.panmusic .pm-mini{font-size:.875rem;display:inline-flex;gap:5px;align-items:center;padding:8px;border-radius:12px;color:var(--ink);white-space:nowrap}
.panmusic .pm-mini svg {height:17px;width:17px}
.panmusic .pm-actions{margin-left:auto;display:flex;align-items:center;gap:5px}
.panmusic .pm-mini[data-cmd=demo]{color:var(--sea)}
.panmusic .pm-board {padding:12px 14px 14px 9px;border-radius:20px;background:#ffffffab;border:1px solid #e4e0d7;margin:12px 0;box-shadow:0 3px 0 #28261607}
.panmusic .pm-notes {display:grid;gap:4px;grid-template-columns:34px repeat(16,minmax(0,1fr));align-items:stretch}
.panmusic .pm-note,.panmusic .pm-count{display:flex;align-items:center;justify-content:center;color:#64605a;font-size:.8rem;font-weight:650;font-variant-numeric:tabular-nums}
.panmusic .pm-note{font-size:.855rem;color:#364348}
.panmusic .pm-note sup{font-size:.69rem;line-height:0;position:relative;top:-.19em}
.panmusic button.pm-step {background:#f1f0eb;border-radius:5px;height:clamp(20px,2.95vh,28px);position:relative;transition:background .12s}
.panmusic button.pm-step:nth-child(17n + 2),.panmusic button.pm-step:nth-child(17n + 6),.panmusic button.pm-step:nth-child(17n + 10),.panmusic button.pm-step:nth-child(17n + 14){background:#e2e5e0}
.panmusic .pm-count.pm-on{font-weight:900;color:#b53215}
.panmusic button.pm-step.pm-on{background:#ffd4af}
.panmusic button.pm-step[aria-pressed=true] {background:var(--sea);box-shadow:inset 0 -2px 0 #0001}
.panmusic button.pm-step[aria-pressed=true]:after {content:"";position:absolute;width:6px;aspect-ratio:1;border-radius:50%;background:#fffc;top:50%;left:50%;transform:translate(-50%,-50%)}
.panmusic button.pm-step.pm-on[aria-pressed=true] {background:#e3411d}
.panmusic .pm-grid-head {display:none;margin-bottom:8px}
.panmusic .pm-pages {padding:3px;display:flex;gap:4px;background:var(--sand);border-radius:22px}
.panmusic .pm-pages button{padding:7px 12px;font-size:.875rem}
.panmusic .pm-tempo {gap:14px;font-size:.95rem;font-weight:700;font-variant-numeric:tabular-nums}
.panmusic .pm-tempo output{min-width:4.7em;text-align:right}
.panmusic .pm-transport {margin:14px 0 8px;gap:8px}
.panmusic .pm-btn {background:var(--ink);color:#fff;border-radius:50px;display:flex;align-items:center;justify-content:center;gap:7px;font-size:.965rem;min-height:46px;padding:11px 16px;flex:1}
.panmusic .pm-btn.pm-rec {background:#ffe5dc;color:#a52e11;flex:1.2}
.panmusic .pm-btn.pm-rec[aria-pressed=true]{background:#cf3213;color:white}
.panmusic .pm-action {padding:11px;border-radius:50%;background:var(--sand);display:flex;justify-content:center;align-items:center}
.panmusic .pm-hint {margin:8px 0 0;font-size:.92rem;color:var(--mute);min-height:2.5em}
.panmusic .pm-error {color:#b8280b;font-size:.94rem}
.panmusic .pm-game {grid-area:editor;align-self:stretch;display:flex;flex-direction:column;background:#fffdf9;border:1px solid #e3dfd8;border-radius:24px;min-width:0;overflow:hidden;padding:clamp(20px,2.6vw,32px);gap:22px}
.panmusic .pm-points {font-weight:800;background:#cce9df;color:#16514b;border-radius:20px;padding:7px 14px;white-space:nowrap;font-variant-numeric:tabular-nums}
.panmusic .pm-game-body {display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1;gap:16px;text-align:center}
.panmusic .pm-game-body h3 {font-size:1.5rem;font-weight:800;letter-spacing:-.03em;margin:0;line-height:1.17}
.panmusic .pm-game-body p {margin:0;color:var(--mute);max-width:32ch}
.panmusic .pm-game-body>.pm-emblem {background:#fee4cc;color:#a33716;border-radius:50%;width:70px;aspect-ratio:1;display:grid;place-items:center}
.panmusic .pm-emblem svg{width:36px;height:36px}
.panmusic .pm-game .pm-btn {flex:0;max-width:320px;width:100%;margin:0 auto}
.panmusic .pm-game .pm-btn.pm-active{color:var(--ink);background:var(--sand)}
.panmusic .pm-seq{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}
.panmusic .pm-seq:empty{display:none}
.panmusic .pm-seq span{width:34px;height:38px;display:grid;place-items:center;border-radius:10px;background:#efede7;font-weight:800;box-shadow:0 2px #d9d4c7}
.panmusic .pm-seq span.pm-filled{background:#cce9df;color:#16514b;box-shadow:0 2px #94cfc0}
.panmusic .pm-seq span.pm-next{outline:2px solid #202021}
.panmusic .pm-seq span.pm-fail{background:#ffdfd2;color:#8f260b;box-shadow:0 2px #efb397}
.panmusic .pm-steel{box-shadow:0 5px 3px -1px #0e141b,0 13px 15px -6px #0d202f61,0 28px 42px -18px #12273266}
.panmusic .pm-tabs,.panmusic .pm-pages{box-shadow:inset 0 1px 3px #43331f3d;background:#ede9df}
.panmusic :is(.pm-tabs,.pm-pages) button[aria-pressed=true],.panmusic .pm-btn:not(.pm-rec,.pm-active){
 background:linear-gradient(167deg,#335567,#163548 58%,#102839);
 box-shadow:inset 0 1px 1px #ffffff57,0 2px #091c25,0 3px 7px #1c23283d;
}
.panmusic input[type=range]{accent-color:#165769}
.panmusic .pm-title{color:#193747}
.panmusic .pm-board,.panmusic .pm-game{background:linear-gradient(150deg,#fffefa,#f8f6f0);box-shadow:inset 0 1px white,0 2px #d9d4c8,0 7px 13px -7px #31261736}
.panmusic button.pm-step{box-shadow:inset 0 1px 2px #0e212c32,0 1px #fff}
.panmusic button.pm-step[aria-pressed=true]{background:linear-gradient(#269786,#0c655c);box-shadow:inset 0 1px #b4fffba1,0 2px #0b403f}
.panmusic button.pm-step.pm-on[aria-pressed=true]{background:linear-gradient(#ffab52,#df4918);box-shadow:0 1px #882f0b,0 0 7px #ffa34c91}
.panmusic .pm-btn.pm-rec:not([aria-pressed=true]){background:linear-gradient(#ffeede,#ffd4b9);box-shadow:0 2px #dda888;color:#902c0e}
@media (hover:hover) {
 .panmusic .pm-pad:not([aria-disabled=true]):hover:before{opacity:.3}
 .panmusic button.pm-step:hover{outline:2px solid #156d68;outline-offset:-2px}
 .panmusic .pm-mini:not(:disabled):hover{background:#1423120d}
 .panmusic :is(.pm-btn,.pm-action,.pm-volume):not(:disabled):hover{filter:brightness(.93);transform:translateY(-1px)}
}
@media (max-width:860px) {
 .panmusic{grid-template-columns:minmax(0,1fr);grid-template-areas:'modes' 'drum' 'editor';grid-template-rows:auto auto auto;gap:16px;max-width:570px}
 .panmusic .pm-steel{width:min(88%,44vh,445px);min-width:min(88%,268px)}
 .panmusic .pm-left {gap:12px}
 .panmusic .pm-controls {gap:12px}
 .panmusic .pm-transport {margin:8px 0 0}
 .panmusic .pm-edit{display:flex;flex-direction:column}
 .panmusic .pm-transport{order:-2;margin-top:0}
 .panmusic .pm-hint{order:-1;min-height:0;margin:6px 0 12px}
 .panmusic .pm-game{gap:14px}
 .panmusic .pm-game-body{gap:10px}
 .panmusic .pm-game-body>.pm-emblem{display:none}
 .panmusic .pm-game-body h3 {font-size:1.27rem}
}
@media (max-width:540px) {
 .panmusic .pm-grid-head{display:block}
 .panmusic .pm-notes{grid-template-columns:32px repeat(8,1fr);gap:5px}
 .panmusic .pm-step.pm-step{height:30px}
 .panmusic :is(.pm-tabs button,.pm-btn){font-size:.88rem;gap:4px}
 .panmusic .pm-btn{padding:10px 8px}
 .panmusic .pm-action{padding:10px}
 .panmusic .pm-transport{gap:6px}
 .panmusic .pm-controls select{font-size:.87rem;max-width:61%;padding-left:12px}
 .panmusic .pm-mini{font-size:.85rem;padding:8px 5px}
 .panmusic .pm-game{padding:16px 14px}
}
@media (max-width:360px) {
 .panmusic .pm-transport{gap:4px}
 .panmusic .pm-action{padding:8px}
 .panmusic .pm-btn svg {width:16px;height:16px}
 .panmusic .pm-btn {padding:10px 6px}
 .panmusic .pm-title{font-size:1.15rem}
 .panmusic .pm-mini{padding:6px}
}
/* On small screens the loop and the instrument get their own touch surfaces.
   The transport stays shared, so the sound keeps playing between views. */
.stage.is-full .panmusic{
  min-height:var(--game-h);padding:12px clamp(10px,2.1vw,36px);
  max-width:1420px;grid-template-rows:auto auto;
}
.stage.is-full .panmusic .pm-steel{width:min(100%,calc(var(--game-h) - 110px),690px);min-width:0}
.stage.is-full .panmusic .pm-mini{min-height:40px}
.stage.is-full .panmusic .pm-board{margin:8px 0}
.stage.is-full .panmusic .pm-step{height:clamp(22px,calc((var(--game-h) - 437px)/9),36px)}
.stage.is-full .panmusic .pm-controls select{font-size:16px}
.stage.is-full .panmusic .pm-notes.pm-paged{grid-template-columns:34px repeat(8,minmax(0,1fr))}
.stage.is-full .panmusic .pm-board:has(.pm-paged) .pm-grid-head{display:block}
.stage.is-full .panmusic.pm-portable{
  grid-template-areas:'modes' 'drum' 'editor';grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;
  height:var(--game-h);gap:clamp(8px,2dvh,20px);max-width:640px;padding:8px 12px;
}
.panmusic.pm-portable .pm-tabs button{font-size:min(.94rem,16px);min-height:38px;gap:6px}
.panmusic.pm-portable .pm-transport{margin:5px 0 0;order:0}
.panmusic.pm-portable .pm-edit{display:flex;flex-direction:column}
.panmusic.pm-portable .pm-edit>.pm-row:first-child{order:-2}
.panmusic.pm-portable .pm-hint{margin:8px 0 0;min-height:2.7em;order:1;font-size:min(.92rem,16px);text-wrap:balance}
.panmusic.pm-portable .pm-left{gap:10px;grid-template-columns:minmax(0,1fr)}
.stage.is-full .panmusic.pm-portable:not(.pm-pattern) .pm-left{
  min-height:0;align-self:stretch;container-type:size;display:flex;flex-direction:column;justify-content:center
}
.stage.is-full .panmusic.pm-portable .pm-steel{width:min(99%,calc(100cqh - 56px),600px);flex:none;margin:0 auto}
.stage.is-full .panmusic.pm-portable .pm-controls{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(92px,1fr)}
.stage.is-full .panmusic.pm-portable .pm-controls select{max-width:100%;width:100%}
.stage.is-full .panmusic.pm-portable .pm-controls>div{max-width:none}
.panmusic.pm-portable:not(.pm-pattern) .pm-board,.panmusic.pm-pattern :is(.pm-steel,.pm-hint){display:none}
.panmusic.pm-portable .pm-game{padding:15px;gap:12px}
.panmusic.pm-portable .pm-game-body{gap:8px}
.panmusic.pm-portable .pm-game-body>.pm-emblem{display:none}
.panmusic.pm-portable .pm-game-body h3{font-size:min(1.3rem,22px)}
.panmusic.pm-portable .pm-game-body:has(.pm-emblem:not([hidden])) h3{display:none}
.panmusic.pm-portable .pm-seq{gap:4px}
.panmusic.pm-portable .pm-seq span{width:clamp(18px,5.6vw,32px);height:32px}
.panmusic.pm-portable .pm-game-body p{font-size:min(1rem,16px);text-wrap:balance}
.panmusic.pm-portable .pm-controls{gap:8px}
.panmusic.pm-portable .pm-controls>div{gap:4px}
.panmusic.pm-portable .pm-controls select{padding-inline:10px 29px}
.stage.is-full .panmusic.pm-pattern{grid-template-rows:auto auto minmax(0,1fr)}
.stage.is-full .panmusic.pm-pattern .pm-edit{min-height:0;align-self:stretch;justify-content:center}
.stage.is-full .panmusic.pm-pattern .pm-step{height:auto}
.stage.is-full .panmusic.pm-pattern .pm-notes{grid-template-rows:18px repeat(9,minmax(0,1fr));min-height:0}
.stage.is-full .panmusic.pm-pattern .pm-board{
 display:grid;grid-template-rows:auto minmax(0,1fr);flex:1;min-height:0;max-height:558px
}
.stage.is-full .panmusic.pm-pattern .pm-board{padding:8px 10px 10px 4px;margin:6px 0}
.stage.is-full .panmusic.pm-pattern .pm-notes{gap:4px}
@media(max-width:540px){
 .panmusic.pm-portable .pm-tabs button{font-size:min(.9rem,15px)}
 .panmusic.pm-portable .pm-game{padding:10px 12px;gap:8px}
 .panmusic.pm-portable .pm-game-body p{font-size:min(.95rem,15px)}
 .panmusic.pm-portable .pm-btn{font-size:min(.9rem,15px)}
 .panmusic.pm-portable .pm-transport{gap:5px}
 .panmusic.pm-portable .pm-title{font-size:min(1.3rem,22px)}
}
@media (max-width:390px){
 .panmusic .pm-controls{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(92px,1fr);gap:8px}
 .panmusic .pm-controls select{width:100%;max-width:100%;min-width:0;font-size:16px}
 .panmusic .pm-controls>div{min-width:0;gap:4px}
 .panmusic .pm-controls .pm-level{min-width:0}
 .panmusic.pm-portable .pm-tabs svg{display:none}
 .panmusic.pm-portable .pm-tabs [data-cmd=game]{flex:1.4}
 .panmusic.pm-portable .pm-title{font-size:18px}
 .panmusic.pm-portable .pm-mini{font-size:14px;padding:6px}
 .panmusic.pm-portable .pm-transport button{padding-inline:8px;white-space:nowrap}
 .panmusic.pm-portable .pm-transport .pm-rec svg{display:none}
 .panmusic.pm-portable .pm-transport .pm-btn{font-size:14px}
 .panmusic.pm-portable .pm-seq span{width:16px;height:24px}
}
@media (max-height:620px) and (max-width:555px){
 .stage.is-full .panmusic.pm-portable{gap:6px;padding:5px 8px}

 .stage.is-full .panmusic.pm-pattern .pm-notes{gap:3px}
 .stage.is-full .panmusic.pm-portable .pm-hint{font-size:14px}
 .stage.is-full .panmusic.pm-portable .pm-game-body p{font-size:14px}
}
@media (orientation:landscape) and (min-width:556px){
 .stage.is-full .panmusic.pm-portable{
   max-width:1130px;grid-template-areas:'drum modes' 'drum editor';
   grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);grid-template-rows:auto auto;
   gap:12px clamp(10px,2vw,24px);padding:6px 12px
 }
 .stage.is-full .panmusic.pm-portable:not(.pm-pattern) .pm-left{height:calc(var(--game-h) - 12px);align-self:center}
 .stage.is-full .panmusic.pm-portable .pm-steel{width:min(100%,calc(var(--game-h) - 70px))}
 .stage.is-full .panmusic.pm-portable .pm-tabs{align-self:end}
 .stage.is-full .panmusic.pm-portable:not(.pm-pattern) .pm-edit{align-self:start}
 .stage.is-full .panmusic.pm-portable .pm-tabs button{font-size:14px}
 .stage.is-full .panmusic.pm-portable .pm-tabs [data-cmd=game]{flex:1.5}
 .panmusic.pm-portable .pm-game .pm-row{gap:4px}
 .panmusic.pm-portable .pm-game{gap:9px;padding:10px}
 .panmusic.pm-portable .pm-game .pm-title{font-size:18px}
 .panmusic.pm-portable .pm-game-body p{font-size:15px}
 .panmusic.pm-portable .pm-seq span{width:min(3vw,26px);height:26px}
 .panmusic.pm-portable .pm-transport{gap:6px}
 .panmusic.pm-portable .pm-transport button{padding-inline:8px;white-space:nowrap}
 .panmusic.pm-portable .pm-transport .pm-btn{font-size:15px}
 .stage.is-full .panmusic.pm-pattern{grid-template-areas:'board modes' 'board drum' 'board title' 'board tempo' 'board transport';grid-template-rows:repeat(5,auto);gap:8px 14px}
 .panmusic.pm-pattern .pm-edit{display:contents}
 .panmusic.pm-pattern .pm-board{grid-area:board;align-self:center}
 .panmusic.pm-pattern .pm-actions{margin-left:auto}
 .panmusic.pm-pattern .pm-edit>.pm-row:first-child{grid-area:title}
 .panmusic.pm-pattern .pm-tempo{grid-area:tempo}
 .panmusic.pm-pattern .pm-transport{grid-area:transport}
 .stage.is-full .panmusic.pm-pattern .pm-board{height:calc(var(--game-h) - 24px)}
 .stage.is-full .panmusic.pm-pattern .pm-notes{gap:3px}
}
@media (orientation:landscape) and (max-width:755px){
 .panmusic.pm-portable .pm-tabs svg,.panmusic.pm-portable .pm-transport .pm-rec svg{display:none}
 .panmusic.pm-portable .pm-title{font-size:18px}
 .panmusic.pm-portable .pm-mini{font-size:14px;padding:6px}
 .panmusic.pm-portable .pm-transport .pm-btn{font-size:14px;padding:6px}
 .panmusic.pm-portable .pm-game-body p,.panmusic.pm-portable .pm-hint{font-size:14px}
 .panmusic.pm-portable .pm-controls select{padding-inline:7px 21px;background-position:right 5px center}
 .panmusic.pm-portable .pm-game-body h3{font-size:18px}
 .panmusic.pm-portable .pm-seq span{width:15px;height:23px}
}
@media (orientation:landscape) and (max-height:355px){
 .stage.is-full .panmusic.pm-portable{gap:6px 12px;padding:4px 8px}
 .stage.is-full .panmusic.pm-pattern .pm-board{height:calc(var(--game-h) - 8px)}
 .stage.is-full .panmusic.pm-pattern .pm-board{padding-block:3px;margin:0}
 .stage.is-full .panmusic.pm-pattern .pm-grid-head{margin-bottom:2px}
 .panmusic.pm-portable .pm-game{gap:6px;padding:5px 8px}
 .panmusic.pm-portable .pm-game-body{gap:5px}
 .panmusic.pm-portable .pm-note{font-size:13px}
}
@media(prefers-reduced-motion:reduce){
 .panmusic button{transition:none}
 .panmusic .pm-pad.pm-lit:before{animation-duration:.35s}
 .panmusic .pm-pad.pm-lit:after{animation:none}
}

.panmusic .pm-mixer{display:grid;gap:8px;margin:6px 0 8px;min-width:0}
.panmusic .pm-layers{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
.panmusic .pm-flutes{display:flex;align-items:stretch;gap:3px;padding:3px;border-radius:22px;background:#dfeeed}
.panmusic .pm-flutes button{flex:1;min-height:33px;padding:4px 3px;border-radius:20px;
 display:flex;gap:6px;align-items:center;justify-content:center;white-space:nowrap;color:#184441;font-size:14px}
.panmusic .pm-flutes button:first-child{flex:1.35}
.panmusic .pm-flutes button[aria-pressed=true]{color:#fff;background:#11595a;box-shadow:0 2px 3px #09282b26}
.panmusic .pm-flutes svg{width:15px;height:15px;display:none}
.panmusic .pm-flutes [aria-pressed=true] svg{display:block;color:#a6f6e1}
@container (max-width:380px){
 .panmusic .pm-flutes button{font-size:13px}
 .panmusic .pm-flutes [aria-pressed=true] svg{display:none}
 .panmusic .pm-flutes button:first-child{flex:1.52}
}
.stage.is-full .panmusic:has(.pm-flutes:not([hidden])) .pm-hint{display:none}
@media(max-height:740px){
 .stage.is-full .panmusic .pm-flutes button{min-height:28px;font-size:13px}
}
@container (max-width:210px){
 .panmusic .pm-steel .pm-pad kbd{display:none}
 .panmusic .pm-steel .pm-pad{font-size:13px}
}
.panmusic .pm-layer{background:#102329;position:relative;overflow:hidden;isolation:isolate;
 color:#fffcf6;border-radius:13px;font-size:clamp(13px,1.6vw,15px);height:clamp(82px,10.5vh,102px);
 display:grid;align-content:end;gap:4px;padding-bottom:7px}
.panmusic .pm-layer[aria-pressed=true]{background:#103937;box-shadow:inset 0 0 0 2px var(--lit),0 0 0 1px #0f2929}
.panmusic .pm-layer b{font-weight:680;line-height:1.15;text-shadow:0 1px 4px #000}
.panmusic .pm-layer .pm-strip{height:13px;position:relative;margin:0 9px;
 background:repeating-linear-gradient(90deg,currentColor 0 1px,transparent 1px 12.5%) center/100% 2px no-repeat}
.panmusic .pm-layer i{display:block;position:absolute;border-radius:2px;min-width:3px;height:7px;background:var(--lit)}
.panmusic .pm-layer[aria-pressed=true]:before{content:'';position:absolute;right:7px;top:7px;
 width:8px;height:8px;background:var(--lit);border-radius:50%;box-shadow:0 0 0 2px #122321cc}
.panmusic .pm-layer.silent b{text-decoration:line-through;opacity:.72}
.panmusic .pm-layer.silent .pm-strip{opacity:.35}
.panmusic .pm-layer:after{content:'';position:absolute;bottom:5px;height:23px;width:2px;background:currentColor;left:var(--now,-5%);opacity:.65}
.panmusic .pm-stripRow{display:grid;gap:7px;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) 40px}
.panmusic .pm-snap{background:#e8e7df;border-radius:30px;padding:3px;display:flex}
.panmusic .pm-snap button{font-size:14px;min-height:33px;flex:1;border-radius:22px}
.panmusic .pm-snap [aria-pressed=true]{background:white;box-shadow:0 2px 4px #0e333022;color:#125953}
.panmusic select.pm-beat{font-size:14px;font-weight:650;color:#253b42;border:1px solid #d8d8d0;
 border-radius:22px;width:100%;padding:0 19px 0 11px;appearance:none;background:#fffdf9 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='%231c3d44' stroke-width='2' d='m3 6 5 5 5-5'/%3E%3C/svg%3E") right 8px center/14px no-repeat}
.panmusic .pm-silence{display:grid;place-items:center;padding:0;background:#e8e7df;border-radius:50%}
.panmusic .pm-silence[aria-pressed=true]{color:white;background:#9f351c}
.panmusic .pm-gallery,.panmusic .pm-publish{padding:7px 13px;color:white;background:#10645e;font-size:14px;border-radius:20px;min-height:38px}
.panmusic .pm-mini.pm-gallery{background:#dcefeb;color:#10534e}
.panmusic .pm-mini.pm-gallery:not(:disabled):hover{background:#cde5df}
.panmusic .pm-mini.pm-publish:not(:disabled):hover{background:#0b4d48}
.panmusic .pm-publish:disabled{opacity:.68}
.panmusic .pm-gallery svg{width:18px;height:18px}
.panmusic .pm-head{flex-wrap:nowrap}
.panmusic .pm-head .pm-title{font-size:18px}
.panmusic .pm-board{margin-block:8px}
/* The same Pranarta studio artwork identifies the track and its playable centre. */
.panmusic :is([data-track="0"],[data-voice="0"]){--portrait:url('/jeu/art/studio/handpan-touch.webp') center / cover}
.panmusic :is([data-track="2"],[data-voice="2"]){--crop:50%}
.panmusic :is([data-track="3"],[data-voice="3"]){--crop:99%}
.panmusic .pm-portrait{position:absolute;pointer-events:none;
 background:var(--portrait,url('/jeu/art/studio/ensemble.webp') var(--crop,1%) center / 306% auto) no-repeat}
.panmusic .pm-layer .pm-portrait{z-index:-1;inset:0 0 13px;border-radius:inherit;opacity:.83;
 mask-image:linear-gradient(black 32%,#000b 57%,transparent 94%)}
.panmusic .pm-layer[aria-pressed=true] .pm-portrait{inset:2px 2px 13px;opacity:1;border-radius:11px}
.panmusic .pm-layer.silent .pm-portrait{filter:grayscale(1);opacity:.5}
.panmusic .pm-steel>.pm-portrait{inset:29.5%;border-radius:50%;
 box-shadow:inset 0 0 2cqw #0009,0 0 0 .28cqw #dfb875,0 0 0 1cqw #0e171c,0 0 0 1.2cqw #ba9455}
.panmusic .pm-steel:not([data-voice="0"]) canvas{display:none}
.panmusic .pm-steel:not([data-voice="0"]){
 background:radial-gradient(closest-side,transparent 95%,#c8a572 95.3% 95.7%,#111b1b 96% 98%,#dfbd83 98.3% 98.9%,#0e1718 99.3%),
 repeating-radial-gradient(circle,#fff1 0 .5px,transparent 1px 4px),var(--body,#10191a)}
.panmusic .pm-steel[data-voice="2"]{--body:conic-gradient(#4c1f0e,#a54f1f,#5b200b,#ba622e,#4c1f0e)}
.panmusic .pm-steel[data-voice="3"]{--body:conic-gradient(#0b2225,#256061,#071719,#1f5350,#0b2225)}
.panmusic .pm-face{position:absolute;pointer-events:none;transform:rotate(var(--angle));z-index:-1}
.panmusic [data-voice="1"] .pm-face{width:135%;height:88%;border-radius:10%;pointer-events:auto;
 clip-path:polygon(22% 0,78% 0,100% 100%,0 100%);box-shadow:inset 0 .6cqw 1cqw #76431d88;
 background:linear-gradient(#b79165,#f4dbae 9%,#fff6df 85%,#d1ac76 96%,#634321)}
.panmusic [data-voice="1"] .pm-accidental .pm-face{background:linear-gradient(#0b0908,#312924 12%,#100e0e 84%,#514b43 94%,#0e0b0a)}
.panmusic [data-voice="1"] .pm-pad:not([data-pad="0"],.pm-accidental){color:#241b13;text-shadow:none}
.panmusic [data-voice="1"] .pm-pad:not([data-pad="0"],.pm-accidental) kbd{color:#734914}
.panmusic [data-voice="2"] .pm-face{inset:0;
 background:radial-gradient(closest-side,#432813,#231209 65%,#f2c080 67%,#391a0b 70%,transparent 72%),
 repeating-linear-gradient(90deg,transparent 0 12%,#361608 13% 17%,#fdd698 18% 21%,transparent 22% 25%) center/33% 98% no-repeat}
.panmusic [data-voice="3"] .pm-face{width:83%;height:83%;border-radius:50%;
 background:radial-gradient(closest-side,#0b2528 65%,#f8eaca 68%,#70634e 73%,transparent 75%),conic-gradient(#948066,#fff6d8,#72604a,#fffff1,#948066);
 box-shadow:0 .6cqw 1.3cqw #061012}
.panmusic .pm-board .pm-step[aria-pressed=true]:after{left:var(--offset,50%)}
.stage.is-full .panmusic:not(.pm-portable){gap:8px 26px;padding-block:7px}
.stage.is-full .panmusic:not(.pm-portable) .pm-step{height:clamp(17px,calc((var(--game-h) - 516px)/9),34px)}
.stage.is-full .panmusic:not(.pm-portable) .pm-hint{min-height:1.4em;font-size:14px}
.stage.is-full .panmusic:not(.pm-portable) .pm-transport{margin:6px 0}
.panmusic.pm-portable .pm-mixer{margin:4px 0;gap:6px}
.panmusic.pm-portable .pm-tabs button{font-size:14px}
@media(max-width:860px){
  .panmusic:not(.pm-portable) .pm-mixer{order:-3}
  .panmusic:not(.pm-portable) .pm-head{order:-5}
  .panmusic:not(.pm-portable) .pm-tempo{order:-1}
}
@media(max-width:460px),(max-height:490px) and (orientation:landscape){
 .panmusic .pm-layer{font-size:13px;height:72px;gap:3px;border-radius:10px}
 .panmusic .pm-layer .pm-strip{margin:0 6px;height:11px}
 .panmusic .pm-stripRow{gap:4px;grid-template-columns:minmax(0,1.13fr) minmax(0,1fr) 38px}
 .panmusic .pm-head{gap:0}
 .panmusic .pm-mini.pm-gallery,.panmusic .pm-mini.pm-publish{padding:6px 9px}
 .panmusic .pm-head .pm-actions{gap:2px}
 .panmusic .pm-head [data-cmd=demo] svg,.panmusic .pm-head [data-cmd=export] svg{display:none}
 .panmusic .pm-head .pm-title{display:none}
 .panmusic .pm-head .pm-mini{font-size:13px}
 .panmusic .pm-beat.pm-beat{padding-left:8px;background-position:right 5px center}
 .panmusic .pm-beat.pm-beat,.panmusic .pm-snap button{font-size:13px}
}
@media(max-width:365px),(orientation:landscape) and (max-width:660px){
 .panmusic .pm-head .pm-mini{padding-inline:6px}
 .panmusic .pm-head .pm-mini svg{display:none}
}
@media(max-height:760px) and (orientation:portrait){
 .panmusic.pm-portable:not(.pm-pattern) .pm-hint{display:none}
 .panmusic.pm-portable .pm-left{gap:5px}
 .stage.is-full .panmusic.pm-portable:not(.pm-pattern) .pm-steel{width:min(99%,calc(100cqh - 48px))}
 .stage.is-full .panmusic.pm-portable .pm-head .pm-mini{min-height:34px}
}
@media(orientation:landscape) and (min-width:556px){
 .stage.is-full .panmusic.pm-pattern{grid-template-areas:'board modes' 'board drum' 'board title' 'board mix' 'board tempo' 'board transport';grid-template-rows:repeat(6,auto)}
 .stage.is-full .panmusic.pm-pattern .pm-mixer{grid-area:mix}
}
@media(orientation:landscape) and (max-height:470px){
 .stage.is-full .panmusic.pm-portable .pm-hint{display:none}
 .stage.is-full .panmusic.pm-portable .pm-head .pm-mini{min-height:34px}
 .stage.is-full .panmusic.pm-portable .pm-head .pm-mini svg{display:none}
 .stage.is-full .panmusic.pm-portable:not(.pm-pattern) .pm-edit{gap:0}
 .stage.is-full .panmusic.pm-portable .pm-transport{margin:1px 0;gap:4px}
 .stage.is-full .panmusic.pm-portable .pm-transport button{padding:6px;font-size:13px;min-height:36px}
 .stage.is-full .panmusic.pm-portable .pm-transport .pm-play svg{display:none}
 .stage.is-full .panmusic.pm-portable{gap:3px 12px}
 .stage.is-full .panmusic.pm-portable .pm-tabs button{min-height:32px;padding:5px 0}
 .stage.is-full .panmusic.pm-portable .pm-snap button{min-height:30px}
 .stage.is-full .panmusic.pm-portable .pm-mixer{margin:2px 0;gap:3px}
 .stage.is-full .panmusic.pm-portable .pm-tempo{font-size:13px}
 .stage.is-full .panmusic.pm-portable .pm-controls select{font-size:14px;padding-block:6px}
}
@media(orientation:landscape) and (max-height:365px),(orientation:portrait) and (max-height:670px){
 .stage.is-full .panmusic.pm-pattern .pm-head{display:none}
}
@media(orientation:landscape) and (max-height:300px),(orientation:portrait) and (max-height:670px){
 .stage.is-full .panmusic.pm-pattern .pm-stripRow{display:none}
}
.panmusic .pm-mixer .pm-stripRow{container-type:normal;grid-template-columns:1.04fr 1fr 1fr 40px;gap:6px}
.panmusic .pm-size{position:relative;background:#e1f1ec;color:#10534e;border-radius:22px;
 display:flex;align-items:center;justify-content:center;gap:5px;font-size:14px;font-weight:700;white-space:nowrap;min-width:0}
.panmusic .pm-size svg{width:16px;height:16px}
.panmusic .pm-size:after{content:'';height:5px;width:5px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(-2px) rotate(45deg);margin:0 2px}
.panmusic .pm-size:focus-within{outline:3px solid #007b9f;outline-offset:2px}
.panmusic .pm-length{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px}
.panmusic .pm-size .pm-brief{display:none}
.panmusic .pm-layer small{display:inline-grid;place-items:center;margin-left:4px;
 font-size:12px;line-height:1;width:16px;height:16px;vertical-align:1px;
 border-radius:50%;background:#dfebe6;color:#124c45;font-variant-numeric:tabular-nums}
.panmusic .pm-layer[aria-pressed=true] small{background:var(--lit);color:#082c2b}
.panmusic .pm-layer .pm-strip{overflow:hidden}
.panmusic .pm-mixer{container-type:inline-size}
.panmusic .pm-drums{display:flex;align-items:center;position:relative;min-width:0}
.panmusic .pm-drums svg{position:absolute;left:9px;color:#186961;pointer-events:none;width:18px}
.panmusic .pm-drums select{height:100%;padding-left:32px}
.stage.is-full .panmusic .pm-layer{height:clamp(57px,calc(var(--game-h) - 685px),86px)}
@media(max-height:650px){
 .stage.is-full .panmusic .pm-layer{height:45px;padding-bottom:4px}
 .stage.is-full .panmusic .pm-layer .pm-portrait{inset:0;mask-image:linear-gradient(#000a,transparent 93%)}
}
@container (max-width:486px){
 .panmusic .pm-size .pm-brief{display:block}
 .panmusic .pm-size .pm-long{display:none}
 .panmusic .pm-mixer .pm-stripRow{grid-template-columns:minmax(0,1.02fr) minmax(0,.92fr) minmax(0,1.06fr) 36px;gap:4px}
 .panmusic .pm-drums svg{left:6px;width:15px}
 .panmusic .pm-mixer .pm-beat{font-size:13px;padding:0 16px 0 24px;background-position:right 3px center}
 .panmusic .pm-mixer .pm-snap button{font-size:13px}
 .panmusic .pm-mixer .pm-size{font-size:13px;gap:3px}
}
@container (max-width:355px){
 .panmusic .pm-drums svg{display:none}
 .panmusic .pm-mixer .pm-beat{padding-left:7px}
}
@container (max-width:339px){
 .panmusic .pm-size svg{display:none}
 .panmusic .pm-mixer .pm-stripRow{grid-template-columns:minmax(0,1.04fr) minmax(0,.80fr) minmax(0,1fr) 32px;gap:3px}
 .panmusic .pm-mixer .pm-silence{width:32px}
 .panmusic .pm-layer small{display:none}
 .panmusic .pm-mixer .pm-beat{padding-left:4px}
}
.panmusic .pm-notes.pm-single{grid-template-columns:32px repeat(8,minmax(0,1fr))}
.panmusic .pm-grid-head,.stage.is-full .panmusic .pm-board:has(.pm-paged) .pm-grid-head{display:block;margin-bottom:6px}
.panmusic .pm-pages{padding:3px;gap:3px}
.panmusic .pm-pages button{padding:6px 1px;flex:1;min-width:0;font-size:14px;border-radius:20px;position:relative}
.panmusic .pm-pages button.pm-live:before{content:'';display:block;position:absolute;bottom:2px;
 left:30%;right:30%;height:3px;border-radius:3px;background:#ff9859}
.panmusic .pm-pages button.pm-written:not([aria-pressed=true]){background:#c9e6da;color:#1c5144}
.stage.is-full .panmusic.pm-pattern .pm-board:has(.pm-grid-head[hidden]){grid-template-rows:minmax(0,1fr)}
.stage.is-full .panmusic:not(.pm-portable) .pm-board:has(.pm-grid-head:not([hidden])) .pm-step{height:clamp(15px,calc((var(--game-h) - 558px)/9),34px)}
@media(orientation:portrait) and (max-height:610px){
 .stage.is-full .panmusic.pm-pattern .pm-controls{display:none}
 .stage.is-full .panmusic.pm-pattern .pm-board{padding-block:3px;margin:2px 0}
 .stage.is-full .panmusic.pm-pattern .pm-grid-head{margin-bottom:2px}
}
@media(orientation:landscape) and (max-height:355px){
 .stage.is-full .panmusic.pm-pattern:has(.pm-flutes:not([hidden])){row-gap:2px}
}

`;

export function mount(root,api) {
  const en=api.lang==='en', t=(fr,english)=>en?english:fr;
  const personal=api.load();
  // Keep the guest composition editable after creating an account. A returning
  // player's saved studio always wins, even if it is an older grid.
  const saved=personal??api.music?.carry;
  if(!personal&&saved)api.save(saved);
  const state={...normalize(saved),volume:Number.isInteger(saved?.volume)?clamp(saved.volume,0,100):76,
    snap:saved?.snap??Boolean(saved?.pattern),muted:[0,1,2,3].map(i=>!!saved?.muted?.[i])};
  state.bars??=[2,2,2,2];
  // An existing melody must keep its original sound on the first visit after the update.
  state.flute=['native','bansuri','classic'].includes(saved?.flute)?saved.flute:
    state.tracks[3].length?'classic':'native';
  const barName=n=>n+t(n===1?' mesure':' mesures',n===1?' bar':' bars');
  let part=[0,1,2,3].includes(saved?.part)?saved.part:0;
  const labels=['Handpan','Piano',t('Violon','Violin'),t('Flûte','Flute')];
  const flutes={native:t('Amérindienne','Native American'),bansuri:'Bansuri',classic:t('Originale','Original')};
  const lit=['#79fcdf','#d4b8ff','#ffc67e','#84e0ff'];
  const scaleNames=en ? ['D minor · Kurd','D major','A minor · Amara','F pentatonic','C harmonic minor']
    : ['Ré mineur · Kurd','Ré majeur','La mineur · Amara','Fa pentatonique','Do mineur harmonique'];
  const names=en?'C C♯ D E♭ E F F♯ G A♭ A B♭ B'.split(' '):SPELLING;
  const midi=k=>SCALES[state.scale][k];
  const note=k=>names[midi(k)%12];
  const octave=k=>Math.floor(midi(k)/12)-1+(mode==='studio'&&part===3&&state.flute==='bansuri'?1:0);
  const sayNote=k=>note(k)+octave(k);
  const title=str=>`title="${str}" aria-label="${str}"`;
  const btn=(name,text,svg,style='',label='')=>`<button type="button" class="${style}" data-cmd="${name}" ${label?title(label):''}>${svg?icon(svg):''}${text}</button>`;
  const tabs=`<div class="pm-tabs" role="group" aria-label="Mode">${btn('studio','Studio','loop')}${btn('pattern',t('Grille','Grid'),'steps')}${btn('game',t('Défi mémoire','Memory game'),'challenge')}</div>`;
  const mountNode=document.createElement('section');
  mountNode.className='panmusic';
  mountNode.setAttribute('aria-label','Handpan');
  mountNode.innerHTML=`<style>${STYLE}</style>${tabs}
    <div class="pm-left">
      <div class="pm-steel" role="group">
        <canvas aria-hidden="true"></canvas>
        <div class="pm-portrait" aria-hidden="true"></div>
        ${PADS.map(([x,y,angle],i)=>`<button type="button" class="pm-pad" data-pad="${i}" aria-keyshortcuts="${KEYS[i]}" style="left:${50+50*x}%;top:${50+50*y}%;--angle:${angle}rad">${i?'<i class="pm-face" aria-hidden="true"></i>':''}<span></span><kbd>${KEYS[i]}</kbd></button>`).join('')}
      </div>
      <div class="pm-row pm-controls">
        <select aria-label="${t('Gamme','Scale')}">${scaleNames.map((name,i)=>`<option value="${i}">${name}</option>`).join('')}</select>
        <div class="pm-row">
          ${btn('volume','','volume','pm-volume','Volume')}
          <input type="range" min="0" max="100" step="1" value="${state.volume}" aria-label="Volume" class="pm-level">
        </div>
      </div>
      <p class="pm-error" hidden role="alert"></p>
    </div>
    <div class="pm-edit">
      <div class="pm-row pm-head">
        ${api.music?btn('gallery',t('Galerie','Gallery'),'demo','pm-mini pm-gallery'):'<h2 class="pm-title">'+t('Mes pistes','My tracks')+'</h2>'}
        <div class="pm-actions">
          ${btn('demo',t('Exemple','Demo'),'demo','pm-mini',t('Essayer un motif','Try a pattern'))}
          ${btn('export','WAV','download','pm-mini',t('Télécharger la boucle en WAV','Download loop as WAV'))}
          ${api.music?btn('publish',t('Publier','Publish'),'publish','pm-mini pm-publish'):''}
        </div>
      </div>
      <div class="pm-mixer">
        <div class="pm-layers" role="group" aria-label="${t('Pistes','Tracks')}">
          ${labels.map((v,i)=>`<button type="button" class="pm-layer" style="--lit:${lit[i]}" data-track="${i}"><span class="pm-portrait" aria-hidden="true"></span><b>${v}<small></small></b><span aria-hidden="true" class="pm-strip"></span></button>`).join('')}
        </div>
        <div class="pm-flutes" role="group" aria-label="${t('Timbre de la flûte','Flute tone')}" hidden>
          ${Object.entries(flutes).map(([id,label])=>`<button type="button" data-flute="${id}">${icon('volume')}${label}</button>`).join('')}
        </div>
        <div class="pm-stripRow">
          <div class="pm-snap" role="group" aria-label="${t('Quantification','Quantization')}">
            ${btn('free',t('Libre','Free'),'', '',t('Garder le rythme joué','Keep your timing'))}
            ${btn('snap',t('Calé','Snap'),'', '',t('Caler les nouvelles notes sur la grille','Snap new notes to grid'))}
          </div>
          <label class="pm-size">
            ${icon('loop')}<span class="pm-long" aria-hidden="true"></span><span class="pm-brief" aria-hidden="true"></span>
            <select class="pm-length">${LENGTHS.map(n=>`<option value="${n}">${barName(n)}</option>`).join('')}</select>
          </label>
          <label class="pm-drums">${icon('drums')}
            <select class="pm-beat" aria-label="${t('Rythme de batterie','Drum beat')}">
              ${[t('Sans beat','No beat'),'House','Breakbeat','Garage'].map((v,i)=>`<option value="${i}">${v}</option>`).join('')}
            </select>
          </label>
          ${btn('silence','','volume','pm-silence')}
        </div>
      </div>
      <div class="pm-board">
        <div class="pm-grid-head"><div class="pm-pages" role="group" aria-label="${t('Mesures','Bars')}">${Array.from({length:8},(_,n)=>btn('page'+(n+1),n+1,'','',t('Mesure ','Bar ')+(n+1))).join('')}</div></div>
        <div class="pm-notes" role="group">
          <span></span>
          ${EMPTY().map((_,step)=>`<span class="pm-count" data-measure="${step>>3}">${step%2?'·':1+step/2}</span>`).join('')}
          ${Array.from(KEYS,(_,i)=>`<span class="pm-note"></span>${EMPTY().map((_,pos)=>`<button type="button" class="pm-step" data-measure="${pos>>3}" data-key="${8-i}" data-pos="${pos}" tabindex="-1"></button>`).join('')}`).join('')}
        </div>
      </div>
      <label class="pm-row pm-tempo"><span>Tempo</span><input type="range" min="50" max="160" value="${state.bpm}" aria-label="Tempo"/><output></output></label>
      <div class="pm-row pm-transport">
        ${btn('play','','play','pm-btn pm-play')}
        ${btn('rec','','rec','pm-btn pm-rec')}
        ${btn('undo','','undo','pm-action',t('Annuler','Undo'))}
        ${btn('clear','','clear','pm-action',t('Effacer cette piste','Clear track'))}
      </div>
      <p class="pm-hint" role="status"></p>
    </div>
    <div class="pm-game" hidden>
      <div class="pm-row"><h2 class="pm-title"></h2><span class="pm-points"></span></div>
      <div class="pm-game-body" aria-live="polite">
        <div class="pm-emblem">${icon('challenge')}</div>
        <h3></h3>
        <div class="pm-seq" aria-hidden="true"></div>
        <p></p>
      </div>
      ${btn('start','','play','pm-btn')}
    </div>`;
  root.replaceChildren(mountNode);
  const $=selector=>mountNode.querySelector(selector);
  const array=selector=>Array.from(mountNode.querySelectorAll(selector));
  const buttons=Object.fromEntries(array('[data-cmd]').map(el=>[el.dataset.cmd,el]));
  const pads=array('.pm-pad'), grid=$('.pm-notes'), columns=array('.pm-count');
  const layers=array('.pm-layer'),pages=array('.pm-pages button'),lengthControl=$('.pm-length');
  const fluteBar=$('.pm-flutes'),fluteChoices=array('[data-flute]');
  const cells=array('.pm-step'); const steps=EMPTY().map(()=>Array(9));
  cells.forEach(el=>steps[el.dataset.pos][el.dataset.key]=el);
  const instrument=$('.pm-steel'), tempo=$('.pm-tempo input'), volume=$('.pm-level'), scale=$('select');
  const controller=new AbortController();
  const on=(el,event,handler,options={})=>el.addEventListener(event,handler,{...options,signal:controller.signal});
  const pressed=(el,val)=>el.setAttribute('aria-pressed',String(val));
  const report=msg=>{$('.pm-error').hidden=!msg;$('.pm-error').textContent=msg};
  const save=()=>api.save({...state,part,tracks:state.tracks.map(row=>row.slice()),bars:state.bars.slice(),muted:state.muted.slice()});
  const occupied=()=>state.beat||state.tracks.some(row=>row.length);
  const activeTrack=i=>state.tracks[i].filter(n=>n<state.bars[i]*BAR*9);
  const hasAudio=()=>timeline.length>0;
  const history=[];
  let disposed=false, mode='studio', previousVolume=state.volume||76, page=0;
  let playing=false, recording=false, frame=0, interval=0;
  let anchor=0,barTime=0,until=0,currentStep=-1,timeline=[],totalBars=2;
  const lastPage=[0,0,0,0];
  let context=null, master=null, clickSound=null;
  const cache=new Map(), voices=new Set(), scheduled=[];
  const loading=new Map();
  for(const track of [1,2,3]){
    loading.set(track,loadAcoustic(track).then(ready=>{
      loading.delete(track);
      if(disposed)return;
      // Discard any temporary synthesized notes without cutting a ringing note.
      if(ready)for(const id of cache.keys())if(id.startsWith(track+'-'))cache.delete(id);
      renderStudio();
    }));
  }
  const game={sequence:[],phase:'idle',index:0,points:0,timer:0,random:Math.random};
  const compact=window.matchMedia('(max-width:540px)');
  let editing=false, portable=false;
  function layout(){
    const full=root.classList.contains('is-full');
    portable=full&&(root.clientWidth<900||root.clientHeight<665);
    if(!portable)editing=false;
    buttons.pattern.hidden=!portable;
    mountNode.classList.toggle('pm-portable',portable);
    mountNode.classList.toggle('pm-pattern',editing);
    pressed(buttons.studio,mode==='studio'&&!editing);
    pressed(buttons.pattern,editing);
    // Keep eight steps within thumb reach on narrow touch displays.
    const paged=full&&(portable||window.matchMedia('(pointer:coarse)').matches&&root.clientWidth<1230);
    if(grid.classList.contains('pm-paged')!==paged){
      grid.classList.toggle('pm-paged',paged);setPage(page);
    }
  }
  const paged=()=>compact.matches||grid.classList.contains('pm-paged');
  const activeChallenge=()=>['listen','answer','success'].includes(game.phase);


  function audio(){
    try {
      if(!context) {
        const Audio=window.AudioContext||window.webkitAudioContext;
        context=new Audio({latencyHint:'interactive'});
        master=context.createGain();
        master.gain.value=state.volume/100;
        // A soft ceiling keeps fast chords and repeated strikes under control.
        const limiter=context.createDynamicsCompressor();
        limiter.threshold.value=-9; limiter.ratio.value=8; limiter.knee.value=6;
        limiter.attack.value=.002;limiter.release.value=.14;
        master.connect(limiter);limiter.connect(context.destination);
      }
      if(context.state!=='running')context.resume().catch(()=>{if(!disposed)showAudioError()});
      return true;
    } catch {showAudioError(); return false}
  }
  function showAudioError(){
    report(t('Audio indisponible. Autorisez le son dans votre navigateur.','Audio unavailable. Please allow audio in your browser.'));
  }
  function sample(key,track,scaleIndex=state.scale,flute=state.flute){
    const pitch=SCALES[scaleIndex][key],id=track+'-'+(track===4?'':pitch)+'-'+key+(track===3?'-'+flute:'');
    if(!cache.has(id)){
      const data=track===4?drum(key):track?voiceSample(pitch,key,track,flute):synthesize(pitch,key);
      if(cache.size>=48)cache.delete(cache.keys().next().value);
      cache.set(id,{data});
    }
    return cache.get(id);
  }
  function noteBuffer(key,track,scaleIndex){
    const s=sample(key,track,scaleIndex);
    if (!s.buffer){
      const b=context.createBuffer(2,s.data[0].length,SAMPLE_RATE);
      b.getChannelData(0).set(s.data[0]); b.getChannelData(1).set(s.data[1]);
      s.buffer=b;
    }
    return s.buffer;
  }
  function trigger(buffer, when=0, gain=1, category='music'){
    const source=context.createBufferSource(), level=context.createGain();
    level.gain.value=gain;source.buffer=buffer;source.connect(level);level.connect(master);
    if(voices.size>=45){
      const oldest=voices.values().next().value;
      fade(oldest);
    }
    const voice={source,level,category,when};
    voices.add(voice);
    source.onended=()=>{voices.delete(voice);source.disconnect();level.disconnect()};
    source.start(when);
  }
  function fade(v){
    const now=context.currentTime;
    v.level.gain.setTargetAtTime(0,now,.008);
    v.source.stop(now+.04);voices.delete(v);
  }
  function tone(key,when=0,category='music',gain=1,track=mode==='game'?0:part) {
    if(context)trigger(noteBuffer(key,track),when,gain,track===3&&category==='music'?'flute':category);
  }
  function tick(when,accent){
    if(!clickSound) {
      clickSound=context.createBuffer(1,1600,SAMPLE_RATE);
      const data=clickSound.getChannelData(0);
      for(let i=0;i<data.length;i++) data[i]=.11*Math.sin(TAU*1250*i/SAMPLE_RATE)*Math.exp(-i/210);
    }
    trigger(clickSound,when,accent ? .82 : .48,'tick');
  }
  function light(key,wrong=false){
    const pad=pads[key];
    pad.classList.remove('pm-lit');
    pad.classList.toggle('pm-wrong',wrong);
    void pad.offsetWidth;
    pad.classList.add('pm-lit');
  }
  function reflectVolume() {
    volume.value=state.volume;
    buttons.volume.innerHTML=icon(state.volume?'volume':'mute');
    const label=state.volume ? t('Couper le son','Mute') : t('Réactiver le son','Unmute');
    buttons.volume.title=label;buttons.volume.setAttribute('aria-label',label);
    if(master) master.gain.setTargetAtTime(state.volume/100,context.currentTime,.01);
    if(state.volume)previousVolume=state.volume;
  }
  function labelNotes(){
    pads.forEach((pad,key)=>{
      pad.classList.toggle('pm-accidental',[1,3,6,8,10].includes(midi(key)%12));
      pad.querySelector('span').textContent=note(key);
      pad.setAttribute('aria-label',sayNote(key)+' · '+KEYS[key]);
    });
    array('.pm-note').forEach((el,i)=>el.innerHTML=note(8-i)+'<sup>'+octave(8-i)+'</sup>');
  }
  function updateNotes(){
    scale.value=state.scale;
    cache.clear();
    labelNotes();
    paintGrid();
  }
  function setPage(n){
    const bars=state.bars[part], span=paged()||bars===1 ? 1 : 2;
    page=Math.floor(clamp(n,0,bars-1)/span)*span;
    lastPage[part]=page;
    grid.dataset.page=page;
    grid.classList.toggle('pm-single',span===1);
    grid.setAttribute('aria-label',labels[part]+' · '+barName(bars));
    $('.pm-grid-head').hidden=bars<=span;
    pages.forEach((b,i)=>{
      b.hidden=i>=bars;
      b.textContent=(bars<=2?t('Mesure ','Bar '):'')+(i+1);
      pressed(b,i>=page&&i<page+span);
    });
    steps.forEach((col,i)=>{
      const pos=page*8+i,hidden=i>=8*span;
      columns[i].hidden=hidden;
      columns[i].dataset.measure=pos>>3;
      columns[i].textContent=pos%2?'·':1+pos%8/2;
      col.forEach((el,k)=>{
        el.hidden=hidden;el.tabIndex=-1;
        el.dataset.pos=pos;
        el.dataset.measure=pos>>3;
        el.setAttribute('aria-label',sayNote(k)+t(', mesure ',', bar ')+(1+(pos>>3))+t(', pas ',', step ')+(1+pos%8));
      });
    });
    steps[0][8].tabIndex=0;
    paintGrid();
    showCursor(currentStep);
  }
  function paintGrid(){
    const bars=state.bars[part],row=activeTrack(part),masks=patternGrid(row,bars);
    const first=page*8;
    pages.forEach((b,i)=>b.classList.toggle('pm-written',masks.slice(i*8,i*8+8).some(Boolean)));
    steps.forEach((col,i)=>col.forEach((el,k)=>{
      pressed(el,Boolean(masks[first+i] & (1<<k)));
      el.style.removeProperty('--offset');
    }));
    for(const n of row){
      const offset=Math.floor(n/9)/4096;
      const col=steps[Math.round(offset)%masks.length-first];
      if(col)col[n%9].style.setProperty('--offset',(50+68*(offset-Math.round(offset)))+'%');
    }
  }
  function showCursor(step){
    pages.forEach((b,i)=>b.classList.toggle('pm-live',step>=0&&i===(step>>3)));
    columns.forEach((el,i)=>{
      const on=step===page*8+i;
      if(on===el.classList.contains('pm-on'))return;
      el.classList.toggle('pm-on',on);
      steps[i].forEach(cell=>cell.classList.toggle('pm-on',on));
    });
  }
  function setPosition(step){
    if(step===currentStep)return;
    currentStep=step;
    if(recording&&step>=0&&(step<page*8||step>=(page+(paged()?1:2))*8))setPage(step>>3);
    else showCursor(step);
  }
  function renderStudio(){
    const any=occupied(), audible=hasAudio(), layer=state.tracks[part];
    const parked=layer.length-activeTrack(part).length;
    buttons.play.disabled=!audible&&!playing;
    buttons.play.innerHTML=playing ? icon('stop')+'Stop' : icon('play')+t('Lecture','Play');
    buttons.rec.innerHTML=recording ? icon('stop')+t('Terminer','Done') : icon('rec')+t('Enregistrer','Record');
    pressed(buttons.play,playing);pressed(buttons.rec,recording);
    buttons.undo.disabled=history.length===0;
    buttons.clear.disabled=!layer.length;
    buttons.export.disabled=!audible||timeline.some(([,track])=>loading.has(track));
    if(buttons.publish)buttons.publish.disabled=!audible;
    buttons.silence.innerHTML=icon(state.muted[part]?'mute':'volume');
    buttons.silence.setAttribute('aria-label',(state.muted[part]?t('Réactiver ','Unmute '):t('Couper ','Mute '))+labels[part]);
    buttons.silence.title=buttons.silence.getAttribute('aria-label');
    pressed(buttons.silence,state.muted[part]);
    pressed(buttons.free,!state.snap);pressed(buttons.snap,state.snap);
    $('.pm-beat').value=state.beat;
    $('.pm-tempo output').textContent=state.bpm+' BPM';
    $('.pm-hint').textContent=recording ? playing ?
      (layer.length>=144?t('Piste pleine. Change d’instrument.','Track full. Choose another instrument.'):
      state.snap?t('Tes nouvelles notes se calent sur la grille.','New notes snap to the grid.'):t('Libre · Tes frappes gardent leur rythme.','Free · Keep the exact timing of your taps.')) :
      t('Joue une première note pour lancer la boucle.','Play the first note to start the loop.') :
      parked?t('Notes hors boucle · '+parked+'. Allonge la boucle pour les retrouver.',parked+' notes outside the loop. Extend it to hear them again.'):
      state.muted[part]?t('Piste muette. Touche son haut-parleur pour la réactiver.','Track muted. Tap its speaker to unmute.') :
      playing?t('Change d’instrument et enregistre par-dessus.','Pick another instrument and record over the loop.') :
      any&&api.music?t('Touche Publier pour réécouter ton mix avant de le partager.','Tap Publish to review your mix before sharing.'):
      any?t('Ajoute une piste ou enregistre ton mix en WAV.','Layer another track or save your mix as WAV.'):
      t('Choisis la durée de la boucle, puis touche Enregistrer.','Choose the loop length, then tap Record.');
  }
  function showInstrument(){
    const voice=mode==='game'?0:part;
    const flute=voice===3?state.flute:'';
    if(instrument.dataset.voice===String(voice)&&instrument.dataset.fluteVoice===flute)return;
    instrument.dataset.voice=voice;
    instrument.dataset.fluteVoice=flute;
    fluteBar.hidden=!flute;
    for(const choice of fluteChoices)pressed(choice,choice.dataset.flute===state.flute);
    instrument.setAttribute('aria-label',labels[voice]+(flute?' · '+flutes[flute]:'')+' · Notes');
    labelNotes();
  }
  function drawPattern(){
    showInstrument();
    const bars=state.bars[part];
    lengthControl.value=bars;
    lengthControl.setAttribute('aria-label',t('Longueur de boucle','Loop length')+' · '+labels[part]);
    $('.pm-size').title=labels[part]+' · '+barName(bars);
    $('.pm-long').textContent=barName(bars);
    $('.pm-brief').textContent=en?barName(bars):bars+' mes.';
    layers.forEach((el,i)=>{
      const length=state.bars[i],notes=activeTrack(i);
      el.querySelector('small').textContent=length;
      el.querySelector('small').hidden=state.bars.every(n=>n===2);
      const row=state.tracks[i];
      pressed(el,i===part);
      el.classList.toggle('silent',state.muted[i]);
      el.setAttribute('aria-label',labels[i]+' · '+barName(length)+' · '+notes.length+' notes'+(state.muted[i]?t(' · muette',' · muted'):''));
      if(el.track===row&&el.bars===length)return;
      el.bars=length;
      el.track=row;
      const strip=el.querySelector('.pm-strip');
      strip.replaceChildren();
      for(const n of notes){
        const dot=document.createElement('i');
        dot.style.left=(Math.floor(n/9)/(BAR*length)*97)+'%';
        dot.style.bottom=((n%9)*.75)+'px';
        strip.append(dot);
      }
    });
    paintGrid();
    totalBars=loopBars(state,state.muted);
    timeline=events(state,rhythm,state.muted);renderStudio();
  }
  function commit(row,undo=false){
    if(!undo){
      history.push([part,state.tracks[part],state.bars[part],page]);
      if(history.length>128)history.shift();
    }
    state.tracks[part]=row;drawPattern();save();
  }
  function edit(pos,key){
    const row=toggle(state.tracks[part],pos,key,state.bars[part]);
    if(row.length>state.tracks[part].length){light(key);if(audio())tone(key)}
    commit(row);
  }
  function mix(){
    if(!hasAudio())return null;
    const out=normalize(state);
    out.tracks=out.tracks.map((_,i)=>state.muted[i]?[]:activeTrack(i));
    if(out.tracks[3].length&&state.flute!=='classic')out.flute=state.flute;
    if(out.bars.every(n=>n===2))delete out.bars;
    return out;
  }
  const clockBars=time=>Math.max(0,(time-anchor)/barTime);
  function updateCursor(){
    if(!playing)return;
    const now=context.currentTime, bars=clockBars(now);
    setPosition(Math.floor((bars%state.bars[part])*8));
    layers.forEach((el,i)=>el.style.setProperty('--now',(bars/state.bars[i]%1)*100+'%'));
    while(scheduled.length&&scheduled[0].time<=now+.006){
      const {time,key,track}=scheduled.shift();
      if(track===part&&now-time<.15)light(key);
    }
    frame=requestAnimationFrame(updateCursor);
  }
  // Each tick fills a disjoint window on the audio clock. A free event need
  // not be close to a grid line. A new strike is monitored immediately.
  function schedule(){
    if(!playing)return;
    const period=totalBars*barTime,now=context.currentTime,start=Math.max(until,now-.03),end=now+.085;
    if(end<=start)return;
    for(let i=Math.max(0,Math.floor((start-anchor)/period));anchor+i*period<end;i++){
      const origin=anchor+i*period;
      for(const [phase,track,key,gain] of timeline){
        const time=origin+phase/BAR*barTime;
        if(time<start||time>=end)continue;
        tone(key,time,'loop'+track,gain,track);
        if(track!==4)scheduled.push({time,key,track});
      }
      if(recording&&state.snap)for(let beat=0;beat<totalBars*4;beat++){
        const at=origin+beat/4*barTime;
        if(at>=start&&at<end)tick(at,beat%4===0);
      }
    }
    until=end;
  }
  function prepare(list,scaleIndex){
    for(const [,track,key] of list)noteBuffer(key,track,scaleIndex);
  }
  function begin(){
    if(playing||!audio())return;
    prepare(timeline,state.scale);
    barTime=240/state.bpm;
    playing=true;anchor=until=context.currentTime+.012;
    schedule();updateCursor();interval=setInterval(schedule,22);
    renderStudio();
  }
  function stop(){
    playing=recording=false;
    cancelAnimationFrame(frame);clearInterval(interval);
    scheduled.length=0;setPosition(-1);layers.forEach(el=>el.style.removeProperty('--now'));
    for(const v of voices)if(v.category!=='music')fade(v);
    renderStudio();
  }
  function strike(key){
    if(mode==='game'&&game.phase!=='answer')return;
    const wrong=mode==='game'&&key!==game.sequence[game.index];
    if(audio()){
      if(recording&&!playing)begin();
      const phase=recording?(clockBars(context.currentTime)%state.bars[part])*BAR:0;
      tone(key);
      if(recording){
        const prev=state.tracks[part],row=hit(prev,phase,key,state.snap,state.bars[part]);
        if(row.length!==prev.length){state.muted[part]=false;commit(row)}
      }
    }
    light(key,wrong);
    if(mode==='game')answer(wrong);
  }
  function exportFile(){
    const blob=wave(state,timeline,(track,key)=>sample(key,track).data);
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='handpan-'+state.bpm+'bpm.wav';
    mountNode.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  let audition=null,previewVersion=0;
  function stopPreview(){
    previewVersion++;
    if(audition){audition.stop();audition.disconnect();audition=null}
  }
  function preview(song){
    if(!audio())return false;
    stopPreview();
    const clean=normalize(song), line=events(clean,rhythm);
    clean.flute=Object.hasOwn(flutes,song.flute)?song.flute:'classic';
    const pending=[...loading].filter(([track])=>clean.tracks[track].length);
    if(pending.length){
      const version=previewVersion;
      Promise.all(pending.map(([,promise])=>promise)).then(()=>{
        if(!disposed&&version===previewVersion)playPreview(clean,line);
      });
    }else playPreview(clean,line);
    return true;
  }
  function playPreview(clean,line){
    // Fold tails exactly as for WAV, then let Web Audio loop seamlessly.
    const {left,right,peak}=mixdown(clean,line,(track,key)=>sample(key,track,clean.scale,clean.flute).data);
    const data=context.createBuffer(2,left.length,SAMPLE_RATE);
    if(peak>1){
      for(let i=0;i<left.length;i++){left[i]/=peak;right[i]/=peak}
    }
    data.copyToChannel(left,0);data.copyToChannel(right,1);
    audition=context.createBufferSource();audition.buffer=data;audition.loop=true;
    audition.connect(master);audition.start();
  }


  function gameLabels(title,detail,action,svg){
    $('.pm-game-body h3').textContent=title;
    $('.pm-game-body p').textContent=detail;
    buttons.start.innerHTML=icon(svg)+action;
  }
  function gameProgress(){
    const {sequence,phase,index,points}=game;
    $('.pm-points').textContent=points+' / 75';
    $('.pm-seq').innerHTML=sequence.map((key,i)=>{
      const filled=i<index && phase!=='listen';
      const failed=phase==='lost' && i===index;
      const next=i===index&&phase==='answer';
      const style=filled?'pm-filled':failed?'pm-fail':next?'pm-next':'';
      const text=filled||phase==='lost'?KEYS[key]:'·';
      return `<span class="${style}">${text}</span>`;
    }).join('');
  }
  function showGame(){
    const {sequence,phase,index}=game;
    const active=activeChallenge();
    scale.disabled=active;
    pads.forEach(el=>el.setAttribute('aria-disabled',String(phase!=='answer')));
    $('.pm-game .pm-title').textContent=phase==='idle' ? t('Défi mémoire','Memory game') :
      t('Manche ','Round ')+(sequence.length-2)+' / 10';
    $('.pm-emblem').hidden=phase!=='idle';
    buttons.start.classList.toggle('pm-active',active);
    const replay=t('Rejouer','Play again'), end=t('Terminer le défi','End game');
    if(phase==='idle') {
      gameLabels(t('Retenez la mélodie','Remember the melody'),
        t('Rejouez les notes dans l’ordre. Une note s’ajoute à chaque manche. Gagnez un point par note juste.',
          'Repeat the notes in order. Each round adds one note. Earn a point for every correct note.'),t('Commencer','Start'),'play');
    } else if(phase==='listen') {
      gameLabels(t('Écoutez…','Listen…'),t('Observez les notes qui s’allument.','Watch the notes light up.'),end,'stop');
    } else if(phase==='answer'){
      gameLabels(t('À vous de jouer','Your turn'),t('Rejouez la mélodie à votre rythme.','Repeat the melody at your own pace.'),end,'stop');
    } else if(phase==='success') {
      gameLabels(t('Bien joué !','Well played!'),t('Une note de plus…','One more note…'),end,'stop');
    } else if(phase==='lost'){
      const hint=sayNote(sequence[index])+' ('+KEYS[sequence[index]]+')';
      gameLabels(t('Fin de partie','Game over'),t('La note attendue était ','The next note was ')+hint+'.',replay,'play');
    } else if(phase==='won'){
      gameLabels(t('Sans faute !','Perfect!'),t('Les dix mélodies sont justes.','All ten melodies were correct.'),replay,'play');
    } else {
      gameLabels(t('Défi terminé','Game ended'),t('Vous pouvez retenter votre chance.','Give it another try.'),replay,'play');
    }
    gameProgress();
  }
  function finish(phase) {
    if(!activeChallenge())return;
    clearTimeout(game.timer);
    for(const v of voices)if(v.category==='cue')fade(v);
    game.phase=phase;showGame();
    if(game.points || phase==='lost')api.score(game.points);
  }
  function addNote(){
    const last=game.sequence.at(-1);
    let note;
    do {note=Math.floor(game.random()*9)}while(note===last);
    game.sequence.push(note);
  }
  function round(){
    addNote();game.phase='listen';game.index=0;
    showGame();
    let position=0;
    const listen=()=>{
      if(game.phase!=='listen'||disposed)return;
      if(document.hidden||document.querySelector('dialog[open]')){
        game.timer=setTimeout(listen,250);return;
      }
      if(position===game.sequence.length){
        game.phase='answer';showGame();return;
      }
      const key=game.sequence[position++];
      light(key);tone(key,0,'cue');
      game.timer=setTimeout(listen,position===game.sequence.length?740:735-24*game.sequence.length);
    };
    game.timer=setTimeout(listen,540);
  }
  function answer(wrong){
    if(wrong){finish('lost');return}
    game.points++;game.index++;
    if (game.index<game.sequence.length){gameProgress();return}
    if (game.sequence.length===12){finish('won');return}
    game.phase='success';showGame();
    game.timer=setTimeout(round,950);
  }
  function switchMode(next){
    editing=next==='pattern';
    if(editing)next='studio';
    if(mode==='game'&&next==='studio')finish('stopped');
    if(mode!==next)stop();
    mode=next;
    showInstrument();
    const studio=mode==='studio';
    pressed(buttons.game,!studio);layout();
    $('.pm-edit').hidden=!studio;$('.pm-game').hidden=studio;
    if(studio){
      scale.disabled=false;
      pads.forEach(el=>el.removeAttribute('aria-disabled'));
    } else showGame();
  }
  const remote=api.music;
  let carry=remote?.carry;
  const wall=remote?gallery(root,{...remote,en,preview,stop:stopPreview,
    song:()=>carry||mix(),login:(draft,direct)=>remote.login(draft,direct)}):null;
  function openWall(id='',direct=false){
    if(!wall)return;
    stop();
    for(const v of voices)fade(v);
    wall.open(id,direct);
    carry=null;
  }
  function select(index){
    part=index;setPage(lastPage[part]);drawPattern();save();
  }
  function chooseFlute(name){
    if(part!==3||mode!=='studio'||!Object.hasOwn(flutes,name))return;
    state.flute=name;
    showInstrument();setPage(page);save();
    // Keep the transport running. Let the next note use the chosen voice.
    for(const v of voices)if(v.category==='flute')fade(v);
    if(playing)reschedule();
    if(!playing&&audio()){tone(4);light(4)}
  }
  function command(name){
    if(name.startsWith('page')){setPage(Number(name.slice(4))-1);return}
    switch(name){
      case 'studio':case 'game':case 'pattern':switchMode(name);break;
      case 'volume':
        state.volume=state.volume?0:previousVolume;
        reflectVolume();save();break;
      case 'gallery':openWall();break;
      case 'publish':if(hasAudio())openWall('',true);break;
      case 'snap':case 'free':
        state.snap=name==='snap';save();renderStudio();break;
      case 'silence':
        state.muted[part]=!state.muted[part];
        if(state.muted[part])for(const v of voices)if(v.category==='loop'+part)fade(v);
        drawPattern();save();if(!hasAudio()&&!recording)stop();break;
      case 'demo':
        stop();state.muted[part]=false;
        commit(normalize({pattern:[17,0,2,16,128,64,16,0,9,0,2,8,64,16,8,2]}).tracks[0]);begin();break;
      case 'undo':if(history.length){
        const [index,row,bars,prevPage]=history.pop();
        part=index;state.bars[index]=bars;setPage(prevPage);commit(row,true);
        if(!hasAudio())stop();else reschedule();
      }break;
      case 'clear':
        for(const v of voices)if(v.category==='loop'+part)fade(v);
        commit([]);if(!hasAudio())stop();break;
      case 'export':exportFile();break;
      case 'play':if(playing)stop();else if(hasAudio())begin();break;
      case 'rec':
        if(!recording&&!audio())return;
        if(!recording&&editing)switchMode('studio');
        recording=!recording;
        if(!recording&&!hasAudio())stop();
        if(recording&&!playing&&hasAudio())begin();
        renderStudio();break;
      case 'start':
        if(activeChallenge()){finish('stopped');return}
        audio();game.sequence=[];game.points=0;
        game.random=api.seed?randomStream(api.seed):Math.random;
        addNote();addNote();round();break;
    }
  }

  const fingers=new Map();
  on(instrument,'pointerdown',e=>{
    if(e.button!==0)return;
    const target=e.target.closest('[data-pad]');
    if(!target)return;
    e.preventDefault();
    instrument.setPointerCapture?.(e.pointerId);
    const key=+target.dataset.pad;
    fingers.set(e.pointerId,key);strike(key);
  });
  on(instrument,'pointermove',e=>{
    if(!fingers.has(e.pointerId))return;
    const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-pad]');
    if(!target||!instrument.contains(target))return;
    const key=+target.dataset.pad;
    if(fingers.get(e.pointerId)===key)return;
    fingers.set(e.pointerId,key);strike(key);
  });
  for (const event of ['pointerup','pointercancel','lostpointercapture']) {
    on(instrument,event,e=>{fingers.delete(e.pointerId)});
  }
  on(mountNode,'click',e=>{
    const button=e.target.closest('button');
    if(!button || button.disabled)return;
    if(button.dataset.flute)chooseFlute(button.dataset.flute);
    else if(button.dataset.track!=null)select(+button.dataset.track);
    else if(button.dataset.cmd)command(button.dataset.cmd);
    else if(button.dataset.pos!=null) {
      edit(+button.dataset.pos,+button.dataset.key);
      if(!hasAudio()&&!recording)stop();
    } else if(button.dataset.pad!=null&&e.detail===0)strike(+button.dataset.pad);
  });
  on(scale,'change',()=>{
    stop();state.scale=+scale.value;updateNotes();save();
    if(mode==='game'){
      game.phase='idle';game.sequence=[];game.points=0;showGame();
    }
    if(audio()){tone(0);light(0)}
  });
  on($('.pm-beat'),'change',e=>{
    state.beat=+e.target.value;
    for(const v of voices)if(v.category==='loop4')fade(v);
    drawPattern();save();
    if(state.beat&&!playing)begin();
    if(!hasAudio()&&!recording)stop();
  });
  function reschedule(){
    if(!playing)return;
    const now=context.currentTime;
    for(const v of voices)if(v.when>now)fade(v);
    scheduled.length=0;until=now+.001;schedule();
  }
  on(lengthControl,'change',()=>{
    const bars=Number(lengthControl.value);
    if(!LENGTHS.includes(bars)||bars===state.bars[part])return;
    history.push([part,state.tracks[part],state.bars[part],page]);
    if(history.length>128)history.shift();
    state.bars[part]=bars;
    setPage(page);drawPattern();save();
    if(!hasAudio()&&!recording)stop();else reschedule();
  });
  on(tempo,'input',()=>{
    state.bpm=+tempo.value;
    if(playing){
      const now=context.currentTime,bars=clockBars(now);
      barTime=240/state.bpm;
      anchor=now-bars*barTime;reschedule();
    }
    $('.pm-tempo output').textContent=state.bpm+' BPM';
  });
  on(tempo,'change',save);
  on(volume,'input',()=>{
    state.volume=+volume.value; reflectVolume();
  });
  on(volume,'change',save);
  on(grid,'focusin',e=>{
    if(e.target.dataset.pos==null)return;
    const prev=grid.querySelector('[tabindex="0"]');
    if(prev)prev.tabIndex=-1;
    e.target.tabIndex=0;
  });
  on(grid,'keydown',e=>{
    if(e.target.dataset.pos==null || !['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();
    const k=clamp(+e.target.dataset.key+(e.key==='ArrowUp')-(e.key==='ArrowDown'),0,8);
    const pos=clamp(+e.target.dataset.pos+(e.key==='ArrowRight')-(e.key==='ArrowLeft'),0,state.bars[part]*STEPS_PER_BAR-1);
    if(pos<page*8||pos>=page*8+(paged()?8:16))setPage(pos>>3);
    steps[pos-page*8][k].focus();
  });
  on(window,'keydown',e=>{
    if(e.isComposing||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||!mountNode.isConnected)return;
    if(e.target.isContentEditable||e.target.matches?.('input:not([type=range]), textarea, select'))return;
    if(document.querySelector('dialog[open], [aria-modal="true"]:not([hidden])'))return;
    const key=KEYS.indexOf(e.key.toUpperCase());
    if(key>=0){
      e.preventDefault();if(!e.repeat)strike(key);
    }else if(e.code==='Space'&&mode==='studio'&&!e.target.closest?.('button,input,[role=button],a')){
      e.preventDefault();if(!e.repeat)command('play');
    }
  });
  on(compact,'change',()=>setPage(0));
  on(document,'visibilitychange',()=>{
    if(document.hidden&&playing)stop();
  });
  drawPan($('canvas'));updateNotes();reflectVolume();setPage(0);drawPattern();
  switchMode(api.seed?'game':'studio');
  if(remote?.open)openWall(remote.focus,remote.direct);
  const observer=new ResizeObserver(layout);
  observer.observe(root);
  const fullscreen=new MutationObserver(layout);
  fullscreen.observe(root,{attributes:true,attributeFilter:['class']});
  return ()=>{
    observer.disconnect();fullscreen.disconnect();
    wall?.destroy();stopPreview();
    disposed=true;controller.abort();clearTimeout(game.timer);
    clearInterval(interval);cancelAnimationFrame(frame);
    for (const v of voices)v.source.stop();
    if(context)context.close().catch(()=>{});
    cache.clear();mountNode.remove();
  };
}
