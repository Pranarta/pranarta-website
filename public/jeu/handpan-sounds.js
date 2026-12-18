// Deterministic 44.1 kHz stereo one-shots. The player and WAV writer can
// share the exact same PCM, including room sound and swung percussion.
const rate=44100, turn=2*Math.PI, sample=t=>new Float32Array(Math.round(t*rate))

function noise(seed){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)/2147483648)
}

// Damped mode. The two-pole recurrence keeps the cost of each extra string
// low and lets the high partials die away before the fundamental.
function mode(out,hz,level,life,attack,phase=0,sr=rate){
  const step=turn*hz/sr,decay=Math.exp(-1/(life*sr))
  const a=2*decay*Math.cos(step),b=decay*decay,edge=Math.exp(-1/(attack*sr))
  const end=Math.min(out.length,Math.ceil(7*life*sr))
  let p=level*Math.sin(phase),q=level*Math.sin(phase-step)/decay,gate=1
  for(let i=0;i<end;i++){
    out[i]+=p*(1-gate)
    const v=a*p-b*q
    q=p;p=v;gate*=edge
  }
}

// Early reflections at different times in each ear. A pair of quiet,
// damped feedback paths sit behind a strong, mono-compatible direct signal.
function space(data,pan,wet){
  const length=data.length,fade=Math.min(1960,length>>3)
  return [-1,1].map(side=>{
    const out=new Float32Array(length),direct=.96+side*pan
    const a=659+side*107,b=1330-side*179,c=2239+side*263,d=3396-side*207
    let tail=0
    for(let i=0;i<length;i++){
      const reflected=(i>=a?data[i-a]*.17:0)-(i>=b?data[i-b]*.10:0)
      const late=(i>=c?out[i-c]*.22:0)+(i>=d?out[i-d]*.15:0)
      tail+=.46*(late-tail)
      out[i]=(direct*data[i]+wet*(reflected+tail))*Math.min(1,(length-i-1)/fade)
    }
    return out
  })
}

function piano(f,pad,rnd){
  // The highest partial is below 10 kHz for all keyboard scales. Work
  // at half rate for the strings, then restore full bandwidth for the felt.
  const out=sample(3.12),strings=new Float32Array(out.length/2),life=.81-pad*.03
  const string=(hz,gain,decay,rise,phase=0)=>mode(strings,hz,gain,decay,rise,phase,rate/2)
  // Stiff strings stretch upper partials. The hammer hits near one
  // seventh of the string, giving a characteristic dip at harmonic 7.
  const stiffness=.00013+f*.00000025
  const level=[.157,.102,.114,.063,.055,.024,.004,.024,.025,.02,.014,.007,.004,.002,.006,.006,.005,.004]
  for(let k=1;k<=level.length;k++){
    const hz=f*k*Math.sqrt(1+stiffness*(k*k-1)),gain=level[k-1]
    const decay=life/(1+.24*(k-1)+.07*(k-1)**2)
    const phase=rnd()*.42*k
    string(hz,gain,decay,.0022/k,phase)
    if(k<=4)string(hz*1.00185,.35*gain,decay*1.19,.004/k,phase+.24)
    if(k<=2)string(hz*.9982,.19*gain,decay*.88,.003/k,phase-.31)
  }
  string(106,.033,.074,.001)
  string(216,.019,.048,.001)
  // Brief bridge chirp and a low soundboard bloom at hammer contact.
  string(1.022*f,.029,.045,.0009)
  string(2.025*f,.041,.046,.0007)
  string(3.98*f,.031,.028,.0007)
  string(173,.022,.042,.0014)
  string(437,.021,.022,.0004)
  for(let i=0;i<strings.length;i++){
    const current=strings[i],next=strings[i+1]||0
    out[2*i]=current
    out[2*i+1]=(9*(current+next)-(strings[i-1]||0)-(strings[i+2]||0))/16
  }
  let hammer=0,felt=0
  for(let i=0;i<2700;i++){
    hammer+=.42*(rnd()-hammer);felt+=.14*(hammer-felt)
    out[i]+=(hammer-felt)*.25*Math.exp(-i/480)*Math.min(1,i/29)
    out[i]*=.91+.09*i/2700
  }
  return out
}

const size=2048,mask=size-1
const sine=Float32Array.from({length:size},(_,i)=>Math.sin(i*turn/size))
// A single phase drives all overtones through vibrato and the initial
// pitch approach. A second wavetable lets the high register swell later.
function sustained(f,bow,rnd,flute='classic'){
  const core=new Float32Array(size),air=new Float32Array(size)
  const out=sample(bow?1.64:1.42)
  const pipe=flute==='native'?[1,.18,.07,.043,.028,.019,.022]:
    flute==='bansuri'?[1,.26,.139,.068,.024,.021,.011]:[1,.316,.172,.051,.021,.014,.009]
  const formant=(x,center,width)=>1/(1+((x-center)/width)**2)
  let power=0
  for(let k=1;k<=(bow?38:pipe.length);k++){
    const hz=f*k
    if(hz>8800)break
    // Bow pressure, body modes and a broad bridge resonance. On lower
    // notes the body shifts weight to the second and third harmonics.
    const gain=bow?(.53+.45*formant(hz,282,76)+.66*formant(hz,504,105)
      +.65*formant(hz,1090,220)+1.68*formant(hz,2660,635)+.44*formant(hz,4150,320))
      *(1-.64*formant(hz,8*f,f*1.2))/(k**.82*(1+(hz/5800)**3)):pipe[k-1]
    const table=k<=(bow?3:1)?core:air
    const phase=Math.round(rnd()*(bow ? .5 : .127)*size)
    power+=gain*gain/2
    for(let i=0;i<size;i++)table[i]+=gain*sine[(i*k+phase)&mask]
  }
  const amplitude=(bow ? .142 : .152)/Math.sqrt(power),increment=f*size/rate
  const attack=Math.exp(-1/((bow ? .036 : .021)*rate)),release=Math.exp(-1/((bow ? .105 : .084)*rate))
  const hold=Math.round(rate*(bow ? .46 : .39))
  const lfoStep=turn*(bow?5.55:4.9)/rate,depth=bow ? .011 : .0045
  let a=1,r=1,phase=0,rough=0,breath=0,texture=0,edge=0
  for(let i=0;i<out.length;i++){
    const wave=Math.sin(i*lfoStep),vibrato=wave*Math.min(1,i/9200)
    rough+=.39*(rnd()-rough);breath+=.09*(rough-breath);texture+=.0013*(rough-texture)
    const at=phase|0,next=(at+1)&mask,frac=phase-at
    const low=core[at]+frac*(core[next]-core[at])
    const high=air[at]+frac*(air[next]-air[at])
    // Bow catches and releases, breath momentarily overblows on attack.
    edge+=.035*((rough-breath)-edge)
    const color=bow?(.92+.1*wave+.19*a+texture*2.7)*r:(.88+.12*wave+1.6*a)*r
    const noise=(rough-breath)*(bow ? .075+.35*a : .081+.48*a)+edge*(bow ? .08 : .36)
    const volume=(1-a)*r*(1+.062*vibrato+.57*texture)
    out[i]=volume*(amplitude*(low+color*high)+noise)
    const glide=flute==='bansuri'?.057*Math.exp(-i/2450):0
    phase+=increment*(1+depth*vibrato-(bow ? .022 : .032)*a+.045*texture-glide)
    if(phase>=size)phase-=size
    a*=attack
    if(i>hold)r*=release
  }
  return out
}

// One mono recording per instrument, with a quiet tail inside each slot.
// The banks are fetched only in the studio, not on the games homepage.
// Recording sources and adaptations are documented in audio/credits.txt.
const banks = {
  1:{file:'piano',seconds:3.2,roots:[46,48,50,52,54,56,58,60,62,64,66,68,70,72]},
  2:{file:'violin',seconds:1.8,roots:[55,57,60,64,67,69,72]},
  // Two consecutive banks, indexed by pad pitch. Bansuri sounds an octave higher.
  3:{file:'flutes',seconds:1.72,roots:[45,48,50,53,55,57,60,62,65,67,69,72],sets:2}
}
async function decode(bank){
  const controller=new AbortController()
  const timeout=setTimeout(()=>controller.abort(),9000)
  try{
    const url=new URL('./audio/'+bank.file+'.mp3?v=206',import.meta.url)
    const response=await fetch(url,{signal:controller.signal})
    if(!response.ok)return false
    const bytes=await response.arrayBuffer()
    // Keep WAV and speaker playback at the same pitch on 48 kHz devices.
    const Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext
    const pcm=await new Offline(1,1,rate).decodeAudioData(bytes)
    const expected=Math.round(bank.seconds*rate)*bank.roots.length*(bank.sets||1)
    if(pcm.sampleRate!==rate||pcm.length<expected-512||pcm.length>expected+4096)return false
    // Some decoders retain the MP3 encoder's leading delay.
    bank.data=pcm.getChannelData(0).subarray(pcm.length>=expected+1105?1105:0)
    return true
  }catch{
    // The local synth stays playable if offline or decoding is unavailable.
    return false
  }finally{clearTimeout(timeout)}
}
export function loadAcoustic(id){
  const bank=banks[id]
  if(!bank.loading)bank.loading=decode(bank).then(ok=>{
    if(!ok)bank.loading=null
    return ok
  })
  return bank.loading
}
function recorded(note,id,flute){
  const {data,seconds,roots}=banks[id]
  const root=roots.reduce((a,b)=>Math.abs(note-a)<=Math.abs(note-b)?a:b)
  const slot=roots.indexOf(root)+(id===3&&flute==='bansuri'?roots.length:0)
  const width=Math.round(rate*seconds),start=width*slot
  // Keep the original key, even for the low pads below the violin's open G.
  // The recorded middle C on the violin is about 16 cents sharp.
  const step=2**((note-root-(id===2&&root===60 ? .16 : 0))/12)
  const size=Math.min(width,data.length-start)-1
  const mono=new Float32Array(Math.ceil(size/step))
  for(let i=0;i<mono.length;i++){
    const pos=i*step,j=Math.floor(pos),x=data[start+j]
    mono[i]=x+(pos-j)*(data[start+j+1]-x)
  }
  return mono
}

// IDs 1 piano, 2 violin, 3 flute. Use the same left/right placement as
// the circular keyboard. Keep the centre note centred on every scale.
export function instrument(note,pad,id,flute='classic'){
  const pitch=id===3&&flute==='bansuri'?note+12:note
  const f=440*2**((pitch-69)/12),rnd=noise(3731+note*397+id*233)
  const acoustic=banks[id]?.data&&(id!==3||flute!=='classic')
  const data=acoustic ? recorded(note,id,flute) : id===1 ? piano(f,pad,rnd) : sustained(f,id===2,rnd,id===3?flute:'classic')
  const pan=pad?(pad%2?-1:1)*.12*Math.sin((Math.ceil(pad/2)-.5)*Math.PI/4):0
  return space(data,pan,acoustic ? .46 : id===1 ? .81 : .91)
}

const KICK=0,SNARE=1,HAT=2,OPEN=3,CLAP=4,RIM=5,SHAKER=6
const lengths=[.58,.44,.106,.315,.38,.245,.164]
export function drum(key){
  const out=sample(lengths[key]),rnd=noise(93617+key*2713)
  if(key===KICK){
    let phase=0,click=0,body=1,sweep=1,punch=1
    const life=Math.exp(-1/(.134*rate)),bend=Math.exp(-1/(.023*rate)),edge=Math.exp(-1/(.003*rate))
    for(let i=0;i<out.length;i++){
      const x=Math.sin(phase)
      click+=.51*(rnd()-click)
      out[i]=Math.min(1,i/18)*(.39*body*x*(1+.35*body*Math.cos(phase))+.102*click*punch)
      phase+=turn/rate*(51+83*sweep+173*punch)
      body*=life;sweep*=bend;punch*=edge
    }
    return space(out,0,0)
  }
  if(key===SNARE){
    mode(out,198,.23,.084,.0006)
    mode(out,324,.138,.047,.0005)
    mode(out,508,.061,.025,.0004)
  }else if(key===RIM){
    mode(out,438,.166,.043,.0003)
    mode(out,834,.152,.036,.0002)
    mode(out,1578,.08,.019,.0001)
  }else if(key===OPEN||key===HAT){
    for(const hz of [3287,4739,6323,7828,8977,10687])
      mode(out,hz,.016,key===OPEN ? .055 : .014,.00047,rnd()*Math.PI)
  }
  const hat=key===HAT||key===OPEN||key===SHAKER
  const life=[0,.071,.015,.059,.069,.009,.03][key]
  const volume=[0,.48,.33,.31,.77,.35,.37][key]
  const attack=key===SHAKER?290:key===OPEN?80:15
  const decay=Math.exp(-1/(life*rate)),fast=Math.exp(-1/(.0036*rate))
  let envelope=1,low=0,mid=0,grains=0
  for(let i=0;i<out.length;i++){
    const x=rnd()
    low+=(hat ? .55 : .12)*(x-low)
    mid+=(key===CLAP ? .3 : .64)*(x-mid)
    if(key===CLAP&&(i===411||i===943||i===1405))envelope=1
    if(key===SHAKER&&rnd()>.976)grains=.5+.4*rnd()
    const band=key===SHAKER?(x-low)*(.35+grains):hat?x-low:mid-low
    grains*=.965
    out[i]+=band*volume*envelope*Math.min(1,i/attack)
    envelope*=key===CLAP&&i<1405?fast:decay
  }
  const pan=[0,.012,-.09,-.09,.035,.125,.14][key]
  return space(out,pan,key===CLAP ? .71 : hat ? .12 : .35)
}

// Two bars, 32 sixteenths. Swing delays only the second half of an eighth;
// deliberate offsets are repeatable live, after a reload and in a WAV.
export function rhythm(beat){
  if(![1,2,3].includes(beat))return []
  const events=[],swing=[0,68,158,427][beat]
  function lane(key,hits,offset=0){
    for(const [step,gain] of hits){
      const phase=2048*step+(step%2?swing:0)+offset
      events.push([phase,key,gain])
    }
  }
  if(beat===1){
    lane(KICK,[[0,.95],[4,.88],[8,.94],[12,.87],[16,.95],[20,.87],[24,.94],[28,.88]])
    lane(CLAP,[[4,.72],[12,.78],[20,.72],[28,.82]],42)
    lane(OPEN,[[2,.68],[6,.63],[10,.72],[14,.61],[18,.7],[22,.64],[26,.74],[30,.66]])
    lane(HAT,[[1,.29],[5,.32],[9,.28],[11,.34],[15,.47],[17,.29],[21,.32],[25,.27],[29,.36],[31,.44]],-18)
    lane(RIM,[[7,.34],[13,.42],[23,.36],[27,.39]],16)
    lane(SHAKER,[[3,.31],[7,.41],[11,.34],[15,.48],[19,.35],[23,.39],[27,.36],[31,.54]],34)
  }else if(beat===2){
    lane(KICK,[[0,.98],[3,.68],[6,.83],[10,.94],[16,.98],[19,.71],[22,.84],[24,.76],[26,.91]])
    lane(SNARE,[[4,.84],[7,.24],[9,.31],[12,.89],[15,.25],[20,.87],[23,.27],[28,.91],[30,.43],[31,.28]],62)
    lane(CLAP,[[12,.36],[28,.47]],96)
    lane(HAT,[[0,.58],[2,.45],[4,.47],[5,.27],[6,.54],[8,.48],[10,.6],[12,.44],[13,.26],[16,.57],[18,.44],[20,.51],[21,.29],[24,.61],[26,.45],[27,.33],[28,.41],[30,.56]])
    lane(OPEN,[[14,.59],[22,.57]],-21)
    lane(RIM,[[11,.29],[17,.31],[25,.37]],28)
  }else{
    lane(KICK,[[0,.96],[7,.87],[10,.94],[16,.97],[19,.77],[23,.85],[26,.92]])
    lane(CLAP,[[4,.81],[12,.87],[20,.82],[28,.89]],32)
    lane(SNARE,[[4,.44],[9,.21],[12,.45],[20,.43],[25,.24],[28,.46],[31,.26]])
    lane(HAT,[[1,.55],[3,.37],[5,.49],[6,.39],[9,.61],[11,.33],[13,.53],[15,.38],[17,.57],[19,.32],[21,.49],[22,.42],[25,.58],[27,.34],[29,.51],[31,.37]],-26)
    lane(OPEN,[[2,.47],[14,.61],[18,.48],[30,.63]])
    lane(RIM,[[3,.44],[8,.48],[11,.38],[15,.46],[17,.29],[24,.49],[27,.42]],19)
    lane(SHAKER,[[5,.36],[7,.53],[11,.44],[13,.36],[21,.39],[23,.48],[29,.52]],47)
  }
  return events.sort((a,b)=>a[0]-b[0])
}
