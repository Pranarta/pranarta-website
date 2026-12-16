// An engine cycle spans two crankshaft revolutions. Its combustion pulses
// feed separate intake and exhaust resonances, so both revs and load change
// the timbre. No streamed sound, microphone or network dependency.
import {vehicles} from './motors.mjs'
import {clamp,random} from './lights.mjs'
const {abs,min,max,sin,cos,PI,exp,sqrt}=Math
function pulses(c,cyl,bank,seed){
 const n=89,real=new Float32Array(n),imag=new Float32Array(n),rnd=random(seed)
 for(let j=0;j<cyl;j++){
  const side=cyl===8?[0,1,1,0,1,0,0,1][j]:j%2
  const strength=(.79+rnd()*.29)*(side===bank?1:.27)
  const offset=j/cyl+(.5-rnd())*.013
  for(let i=1;i<n;i++){
   const k=i*2*PI*offset+.145*i,env=1/(1+(i*.047)**1.37)
   real[i]+=cos(k)*strength*env
   imag[i]+=sin(k)*strength*env
  }
 }
 return c.createPeriodicWave(real,imag)
}
// An engine does not repeat one perfect combustion cycle. Build a short
// bank at three speeds, with independent cylinder pressure, exhaust pulses,
// manifold delay and broadband turbulence. Sources loop at an integral
// number of cycles so there is no seam. Only the player's bank is needed.
const refs=[1480,3660,6710]
const tuning=[
 // pipe length factor, low body resonance, intake peak, bank balance, roughness
 [1.01,137,798,.53,.76],
 [1.13,112,564,.46,.91],
 [.89,155,933,.58,.67],
 [1.41,91,483,.26,1.14],
 [1.03,126,665,.56,.77],
 [.91,146,881,.81,.94],null,[.83,186,1012,.615,.54]
]
// The electric drivetrain follows road speed continuously. Its three inverter
// tones stay phase-continuous over one complete, integer-length buffer.
function inverter(c,anchor){
 const sr=24000,n=36000,buf=c.createBuffer(1,n,sr),ch=buf.getChannelData(0)
 const w=2*PI/n,f=Math.round(refs[anchor]/120*n/sr)
 for(let j=0;j<n;j++){
  const p=j*w*f
  const side=sin(j*w*5)*.084+sin(p)*.063
  ch[j]=.123*sin(p*6+side)+.089*sin(p*12+sin(p*3)*.07)+.053*sin(p*19+side)+.022*sin(p*31+.4*sin(p*4))+.053*sin(p*3)
 }
 return buf
}
function exhaust(c,model,anchor){
 if(vehicles[model].ev)return inverter(c,anchor)
 const rpm=refs[anchor],cyl=vehicles[model].cyl
 const [length,boom,intake,balance,texture]=tuning[model]
 const air=anchor*.5,rnd=random(14269+model*389+anchor*9167)
 const sr=24000,count=Math.round(rpm/120*1.35)
 const n=Math.round(sr*count*120/rpm),period=n/(cyl*count)
 const impulse=new Float32Array(n),swell=new Float32Array(n)
 const weights=Array.from({length:cyl},(_,j)=>{
  const side=cyl===8?[0,1,1,0,1,0,0,1][j]:j%2
  return (.77+.38*rnd())*(side===0?1:balance)
 })
 const order=Array.from({length:cyl},()=>.131*(rnd()-.5))
 const hit=(sample,amplitude)=>{
   const j=Math.floor(sample),a=sample-j
   impulse[(j+n)%n]+=amplitude*(1-a)
   impulse[(j+1+n)%n]+=amplitude*a
 }
 const shots=count*cyl
 for(let i=0;i<shots;i++){
  const index=i%cyl
  const spread=(.18-.078*air)*texture
  const wobble=.113*sin(2*PI*i*5/shots)+.09*sin(2*PI*i*9/shots)
  const base=(i+.45+wobble+order[index]+(rnd()-.5)*spread)*period
  const power=weights[index]*(.66+.6*rnd())
  const delay=sr*(.0028+.00073*(index%3))*length
  hit(base,power)
  hit(base+.00085*sr,-power*.41)
  hit(base+delay,power*.71)
  hit(base+delay*1.45,-power*.26)
  hit(base+2.7*delay,power*.33)
  swell[Math.floor(base)%n]=power
 }
 // Cycle the filters once around the buffer before capturing their output.
 // This preserves the decay through the join, including at a rough idle.
 const grain=Float32Array.from(impulse,()=>rnd()*2-1)
 const out=new Float32Array(n)
 let pressure=0,rough=0,slow=0,breath=0,valve=0
 const tail=exp(-1/(.61*period))
 for(let i=-Math.floor(n/3);i<n;i++){
   const j=(i+n)%n
   breath=breath*tail+swell[j]
   const dirt=grain[j]*texture*(.059+.087*air)*(.11+breath)
   pressure+=.35*(impulse[j]-pressure)
   valve+=.69*(pressure-valve)
   slow+=.021*(valve-slow)
   rough+=.66*(dirt-rough)
   out[j]=valve-slow+rough*.54+dirt*.34
 }
 const buf=c.createBuffer(1,n,sr)
 const samples=buf.getChannelData(0)
 // Fixed exhaust and intake resonances, independent of the firing rate.
 for(const [hz,q,gain] of [[boom,1.15,1.4],[boom*1.63,1.86,.89],[intake*.55,2.4,.51],[intake,2.7,.29+.26*air],[intake*2.7,1.9,.13+.14*air],[3930,1.7,.075+.091*air]]){
  const w=2*PI*hz/sr,damp=sin(w)/(2*q)
  const k=1/(1+damp),b0=damp*k,a1=2*cos(w)*k,a2=(damp-1)*k
  let a=0,b=0
  for(let i=-1200;i<n;i++){
   const y=b0*(out[(i+n)%n]-out[(i+n-2)%n])+a1*a+a2*b
   b=a;a=y
   if(i>=0)samples[i]+=gain*y
  }
 }
 let rms=0,mean=0
 for(let j=0;j<n;j++){
  const s=Math.tanh((samples[j]+.066*out[j])*(5.6+2.5*air))
  samples[j]=s;rms+=s*s;mean+=s
 }
 const norm=.287/max(.1,sqrt(rms/n))
 for(let j=0;j<n;j++)samples[j]=(samples[j]-mean/n)*norm
 return buf
}
function exhaustVoice(c,layers,to){
 return layers.map((buffer,i)=>{
   const loop=c.createBufferSource(),g=c.createGain()
   loop.buffer=buffer;loop.loop=true;loop.playbackRate.value=.9;g.gain.value=0
   loop.connect(g);g.connect(to);loop.start(c.currentTime)
   return {g:g.gain,loop}
 })
}
function target(param,value,t,scale=.033){
 if(Number.isFinite(value))param.setTargetAtTime(value,t,scale)
}
export class SoundStage{
 constructor(api){
  this.api=api;this.armed=false;this.running=false;this.lastGear=1;this.fail=false
 }
 arm(){
  if(this.fail)return
  try{
   if(!this.ctx){
    const Context=window.AudioContext||window.webkitAudioContext
    if(!Context)return
    this.ctx=new Context({latencyHint:'interactive'})
    this.init()
   }
   if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{})
   this.armed=true
  }catch{this.fail=true;this.dispose()}
 }
 init(){
  const c=this.ctx
  this.mix=c.createGain();this.mix.gain.value=0
  const limiter=c.createDynamicsCompressor()
  limiter.threshold.value=-16;limiter.knee.value=9;limiter.ratio.value=5;limiter.attack.value=.005;limiter.release.value=.15
  const master=c.createGain()
  master.gain.value=.4
  this.mix.connect(limiter);limiter.connect(master);master.connect(c.destination)
  const delay=c.createDelay(.3),wall=c.createBiquadFilter(),send=c.createGain()
  delay.delayTime.value=.089;wall.type='lowpass';wall.frequency.value=1700
  send.gain.value=.12
  this.mix.connect(delay);delay.connect(wall);wall.connect(send);send.connect(limiter)
  this.send=send
  const rnd=random(417),buffer=c.createBuffer(1,c.sampleRate*2,c.sampleRate)
  const data=buffer.getChannelData(0)
  for(let j=0;j<data.length;j++)data[j]=rnd()*2-1
  this.noise=buffer
  this.engine=[]
  for(let i=0;i<vehicles.length;i++){
    const cyl=vehicles[i].cyl
    this.engine.push([pulses(c,cyl,0,923+i*15),pulses(c,cyl,1,445+i*17)])
  }
  this.layers=[];this.activeModel=-1
  this.voices=[0,1,2,3,4,5].map(i=>{
    const volume=c.createGain(),pan=c.createStereoPanner(),lp=c.createBiquadFilter()
    lp.type='lowpass';lp.frequency.value=970;lp.Q.value=.71
    volume.gain.value=0
    lp.connect(volume);volume.connect(pan);pan.connect(this.mix)
    const banks=[]
    for(let j=0;j<(i?1:2);j++){
     const osc=c.createOscillator(),gain=c.createGain(),filter=c.createBiquadFilter()
     filter.type='peaking';filter.frequency.value=j?590:158;filter.Q.value=1.6;filter.gain.value=j?3:4
     gain.gain.value=i?(j?.69:.96):j?.135:.187
     osc.setPeriodicWave(this.engine[0][j]);osc.frequency.value=10
     osc.connect(filter);filter.connect(gain);gain.connect(lp);osc.start()
     banks.push(osc)
    }
    const sub=c.createOscillator(),body=c.createGain()
    sub.type='triangle';body.gain.value=i?.069:.056;sub.frequency.value=70
    sub.connect(body);body.connect(lp);sub.start()
    return {volume,pan,banks,lp,sub,model:0}
  })
  this.wind=this.bed(480,.45)
  this.tyres=this.bed(1080,1.3)
  this.motor=this.bed(280,1.91)
  this.whistle=this.bed(3310,9.3)
  this.rain=this.bed(3400,.64)
  this.edges=[this.bed(614,.81,-.95),this.bed(916,.74,.95)]
 }
 bed(freq,q,pan=0){
  const c=this.ctx,source=c.createBufferSource(),tone=c.createBiquadFilter(),g=c.createGain()
  g.gain.value=0;source.buffer=this.noise;source.loop=true
  tone.type='bandpass';tone.frequency.value=freq;tone.Q.value=q
  source.connect(tone);tone.connect(g)
  if(pan){const channel=c.createStereoPanner();channel.pan.value=pan;g.connect(channel);channel.connect(this.mix)}
  else g.connect(this.mix)
  source.start(0,(freq*.028)%1.9)
  return {freq:tone.frequency,g:g.gain}
 }
 ping(hz=520,vol=.14,len=.12,end=hz,delay=0){
  if(!this.ctx||!this.armed||this.api.muted?.())return
  const c=this.ctx,osc=c.createOscillator(),g=c.createGain(),t=c.currentTime+delay
  osc.frequency.setValueAtTime(hz,t);osc.frequency.exponentialRampToValueAtTime(end,t+len)
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006)
  g.gain.exponentialRampToValueAtTime(.0001,t+len)
  osc.connect(g);g.connect(this.mix);osc.start(t);osc.stop(t+len+.01)
 }
 burst(hz=450,vol=.4,len=.19,end=110,q=1.18,wait=0){
  if(!this.ctx||!this.armed||this.api.muted?.())return
  const c=this.ctx,source=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+wait
  f.type='bandpass';f.Q.value=q
  f.frequency.setValueAtTime(hz,t);f.frequency.exponentialRampToValueAtTime(end,t+len*.81)
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.011);g.gain.exponentialRampToValueAtTime(.0001,t+len)
  source.buffer=this.noise;source.connect(f);f.connect(g);g.connect(this.mix);source.start(t);source.stop(t+len)
 }
 event(name,power=0){
  if(name==='crash'){
   const k=clamp(power*.024,.16,1.16)
   this.burst(970,k*1.56,.225,146,.49)
   this.burst(4890,k*.73,.143,2130,1.42,.022)
   this.ping(94,k*.53,.36,31)
   for(let j=0;j<3;j++){
    const f=1371+j*332+power*7.4
    this.ping(f,k*.068,.12+j*.027,f*(.93-j*.047),.03+j*.044)
   }
  }
  if(name==='pulse'){
   this.burst(93,1.12,.34,1413,.8)
   this.ping(103,.35,.37,329)
   this.ping(550,.137,.29,1250,.06)
  }
  if(name==='count')this.ping(610,.32,.21)
  if(name==='go'){this.ping(1162,.36,.48);this.burst(260,.31,.38,1200)}
  if(name==='land'){this.burst(450,1.4,.29,72);this.ping(107,.33,.23,41)}
  if(name==='boost'){this.burst(416,1.08,.82,3720,.85);this.ping(166,.086,.37,430)}
  if(name==='check'){this.ping(950,.079,.12);this.ping(1290,.08,.19,1290,.065)}
  if(name==='finish'){for(const [i,n] of [392,494,587,784].entries())this.ping(n,.24,.49,n,i*.084)}
  if(['contact','gap','edge','bump'].includes(name)){this.ping(138,.4,.32,46);this.burst(1372,1.8,.34,138,.79)}
 }
 silence(){
  if(!this.ctx)return
  target(this.mix.gain,0,this.ctx.currentTime,.018)
  this.running=false
 }
 // A short, optional throttle test. The needle and sound follow one
 // crankshaft speed. No course state is advanced while in the garage.
 preview(id,time){
   const high=[7470,6890,7850,5950,6400,7610,7050,8090][id]
   const idle=[1020,790,880,698,850,1020,580,1050][id]+41*sin(time*27.3)
   const ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)}
   const blip=(start,dur,decay)=>ease((time-start)/dur)*exp(-max(0,time-start-dur)*decay)
   const power=.53*blip(.16,.42,3.65)+blip(1.33,.68,2.45)
   const gas=clamp(.19+(.81*blip(.16,.27,14)+.82*blip(1.33,.54,12)),.18,1)
   const rpm=Math.round(idle+power*(high-idle))
   const player={s:0,x:0,dx:0,v:0,model:id,rpm,gear:1,throttle:gas}
   this.play({track:{world:0},player,list:[player]},'preview',false,1,time)
   if(this.previewClock>time||!this.previewClock)this.previewClock=0
   for(const at of [.645,2.06,2.166]){
    if(time>=at&&this.previewClock<at&&!vehicles[id].ev){
     const depth=id===3?.85:id===2?.42:.57
     this.burst(808,depth,.132,119,.74)
     this.ping(116,.128,.09,48)
    }
   }
   this.previewClock=time
   return {rpm,lean:power*.009*sin(time*27),stroke:power*.0021*cos(time*37)}
 }
 play(pack,kind,cockpit,speed,now){
  if(!this.ctx||!this.armed)return
  const c=this.ctx,t=c.currentTime
  if(this.api.muted?.()){if(this.running)this.silence();return}
  if(!this.running){target(this.mix.gain,.82,t);this.running=true}
  const {player,list,track}=pack
  const count=kind==='count',finish=kind==='finish',base=count?0:player.v
  const v=clamp(base/74,0,1.2),rate=clamp(Math.sqrt(speed),.57,1.32)
  const low=finish?max(0,1-now*1.52):1
  const gas=player.throttle??(player.braking||player.air?.22:player.boost?1:.69)
  if(this.activeModel!==player.model){
    const id=player.model
    if(!this.layers[id])this.layers[id]=refs.map((_,i)=>exhaust(c,id,i))
    if(this.exhaust)for(const e of this.exhaust){
      target(e.g,0,t,.01)
      e.loop.stop(t+.075)
    }
    this.exhaust=exhaustVoice(c,this.layers[id],this.voices[0].lp)
    this.activeModel=id
    this.lastGear=player.gear
  }
  target(this.send.gain,(track.world===2?.18:.092)*(cockpit?.57:1),t)
  for(let j=0;j<this.voices.length;j++){
    const a=this.voices[j],o=list[j],other=j!==0
    if(!o||o.respawn||o.done&&other){target(a.volume.gain,0,t,.017);continue}
    const ds=o.s-player.s,dx=o.x-player.x,d=sqrt(ds*ds+dx*dx)
    if(d>75){target(a.volume.gain,0,t);continue}
    if(o.model!==a.model){
      a.model=o.model;a.banks.forEach((v,k)=>v.setPeriodicWave(this.engine[o.model][k]))
    }
    const info=vehicles[a.model]
    const rpm=info.ev&&kind!=='preview'?min(8270,837+o.v*57):count?1420+250*sin(now*6.37+j)+1410*max(0,sin(now*4.82+j))**2:o.rpm
    const doppler=other?clamp(332/(332+(o.v-player.v)*ds/max(3,d)),.74,1.35):1
    const frequency=max(7,rpm/120*doppler*rate)
    a.banks.forEach((x,i)=>target(x.frequency,frequency*(1+i*.0022),t,.019))
    const bass=other?info.cyl*.5:([2.5,2.966,3.,1.98,3.015,2.01,2.95,2.985][o.model])
    target(a.sub.frequency,frequency*bass,t,.02)
    target(a.pan.pan,other?clamp(dx/(d*.52+1),-.94,.94):0,t)
    const distance=other?1/(1+.0127*d*d):1
    const shift=!info.ev&&o.shift>.064?.36:1
    if(!other){
      const cross=rpm<refs[1]?clamp((rpm-refs[0])/(refs[1]-refs[0]),0,1):1+clamp((rpm-refs[1])/(refs[2]-refs[1]),0,1)
      for(let j=0;j<3;j++){
       const level=Math.max(0,1-Math.abs(j-cross))
       const source=this.exhaust[j]
       target(source.g,sqrt(level),t,.025)
       target(source.loop.playbackRate,clamp(frequency*120/refs[j],.48,1.92),t,.016)
      }
    }
    const preview=kind==='preview'?.88*clamp((3.57-now)*3.2,0,1):1
    const pressure=(other?.179:(.46+gas*.64)*preview)*(info.ev?.46+.31*clamp(rpm/3600,0,1):1)
    target(a.lp.frequency,(830+rpm*(cockpit?.27:.49))*info.pitch*(other?.47:1)*(.78+.36*gas),t)
    target(a.volume.gain,pressure*distance*shift*low,t,.025)
  }
  if(!finish&&player.gear!==this.lastGear){
    const up=player.gear>this.lastGear
    if(!count&&!vehicles[player.model].ev&&abs(player.gear-this.lastGear)===1){
      this.burst(285,.81,.19,73,.7)
      this.burst(1850,.38,.073,790,1.1,.022)
      if(up){
       this.burst(695,.56,.095,210,.67,.064)
       this.ping(97,.082,.084,50,.066)
       if(this.activeModel===3)this.burst(852,.53,.067,175,.83,.112)
      }
    }
    this.lastGear=player.gear
  }
  // Decorrelated left and right wind, stronger and brighter when a
  // nearby barrier reflects it. Open-air and cockpit mixes differ.
  for(let j=0;j<2;j++){
    const side=j?1:-1
    const close=clamp((player.x*side-5.3)/5.7,0,1)
    const road=player.air?0:track.world===2?.073:.031
    const arc=.81+.12*sin(player.s*.102+1.6*side)+.04*sin(player.s*.356)
    const level=(.142*v*v*arc+v*(road+close*close*.167))*(cockpit?.64:1)
    target(this.edges[j].g,low*level,t,.066)
    target(this.edges[j].freq,(445+v*(850+330*side)+close*814)*rate,t,.078)
  }
  target(this.wind.g,v*v*(cockpit?.151:.208)*low,t,.088)
  target(this.wind.freq,(328+v*652)*rate,t)
  const slip=clamp((abs(player.dx)-4.5)/9,0,1)
  target(this.tyres.g,player.air?0:low*(.096*v+(player.braking?.32:0)+slip*.28),t,.047)
  target(this.tyres.freq,(1410+v*735+slip*1740)*rate,t)
  target(this.motor.g,(player.respawn?0:.265)*gas*low*(kind==='preview'?clamp((3.57-now)*3.2,0,1):1),t)
  target(this.motor.freq,(185+player.rpm*.076)*rate,t)
  target(this.whistle.g,(player.boost?.167:.052*v)*low,t)
  target(this.whistle.freq,(830+player.rpm*.39)*rate,t)
  target(this.rain.g,track.world===2?.118*low:0,t)
 }
 dispose(){
  this.armed=false
  if(this.ctx){this.ctx.close().catch(()=>{});this.ctx=null}
 }
}
