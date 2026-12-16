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
  for(let i=0;i<5;i++){
    const cyl=vehicles[i].cyl
    this.engine.push([pulses(c,cyl,0,923+i*15),pulses(c,cyl,1,445+i*17)])
  }
  this.voices=[0,1,2,3,4,5].map(i=>{
    const volume=c.createGain(),pan=c.createStereoPanner(),lp=c.createBiquadFilter()
    lp.type='lowpass';lp.frequency.value=970;lp.Q.value=.71
    volume.gain.value=0
    lp.connect(volume);volume.connect(pan);pan.connect(this.mix)
    const banks=[]
    for(let j=0;j<(i?1:2);j++){
     const osc=c.createOscillator(),gain=c.createGain(),filter=c.createBiquadFilter()
     filter.type='peaking';filter.frequency.value=j?590:158;filter.Q.value=1.6;filter.gain.value=j?6:9.5
     gain.gain.value=j?.69:.96
     osc.setPeriodicWave(this.engine[0][j]);osc.frequency.value=10
     osc.connect(filter);filter.connect(gain);gain.connect(lp);osc.start()
     banks.push(osc)
    }
    const sub=c.createOscillator(),body=c.createGain()
    sub.type='triangle';body.gain.value=i?.095:.21;sub.frequency.value=70
    sub.connect(body);body.connect(lp);sub.start()
    return {volume,pan,banks,lp,sub,model:0}
  })
  this.wind=this.bed(480,.45)
  this.tyres=this.bed(1080,1.3)
  this.motor=this.bed(280,1.91)
  this.whistle=this.bed(3310,9.3)
  this.rain=this.bed(3400,.64)
 }
 bed(freq,q){
  const c=this.ctx,source=c.createBufferSource(),tone=c.createBiquadFilter(),g=c.createGain()
  g.gain.value=0;source.buffer=this.noise;source.loop=true
  tone.type='bandpass';tone.frequency.value=freq;tone.Q.value=q
  source.connect(tone);tone.connect(g);g.connect(this.mix);source.start(0,(freq*.028)%1.9)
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
 burst(hz=450,vol=.4,len=.19,end=110,q=1.18){
  if(!this.ctx||!this.armed||this.api.muted?.())return
  const c=this.ctx,source=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime
  f.type='bandpass';f.Q.value=q
  f.frequency.setValueAtTime(hz,t);f.frequency.exponentialRampToValueAtTime(end,t+len*.81)
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.011);g.gain.exponentialRampToValueAtTime(.0001,t+len)
  source.buffer=this.noise;source.connect(f);f.connect(g);g.connect(this.mix);source.start(t);source.stop(t+len)
 }
 event(name){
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
 play(pack,kind,cockpit,speed,now){
  if(!this.ctx||!this.armed)return
  const c=this.ctx,t=c.currentTime
  if(this.api.muted?.()){if(this.running)this.silence();return}
  if(!this.running){target(this.mix.gain,.82,t);this.running=true}
  const {player,list,track}=pack
  const count=kind==='count',finish=kind==='finish',base=count?0:player.v
  const v=clamp(base/74,0,1.2),rate=clamp(Math.sqrt(speed),.57,1.32)
  const low=finish?max(0,1-now*1.52):1
  const gas=player.braking||player.air?.24:player.boost?1:.69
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
    const rpm=count?1470+310*sin(now*7+j)+1580*max(0,sin(now*5.2+j))**2:o.rpm
    const doppler=other?clamp(332/(332+(o.v-player.v)*ds/max(3,d)),.74,1.35):1
    const frequency=max(7,rpm/120*doppler*rate)
    a.banks.forEach((x,i)=>target(x.frequency,frequency*(1+i*.0022),t,.019))
    target(a.sub.frequency,frequency*info.cyl*.5,t,.02)
    target(a.pan.pan,other?clamp(dx/(d*.52+1),-.94,.94):0,t)
    const distance=other?1/(1+.0127*d*d):1
    const shift=o.shift>.037?.49:1
    const pressure=other?.201:.39+gas*.32
    target(a.lp.frequency,(530+rpm*(cockpit?.194:.294))*info.pitch*(other?.63:1),t)
    target(a.volume.gain,pressure*distance*shift*low,t,.025)
  }
  if(!finish&&player.gear!==this.lastGear){this.burst(232,.46,.106,70);this.lastGear=player.gear}
  target(this.wind.g,v*v*(cockpit?.134:.248)*low,t,.088)
  target(this.wind.freq,(328+v*652)*rate,t)
  const slip=clamp((abs(player.dx)-4.5)/9,0,1)
  target(this.tyres.g,player.air?0:low*(.031*v+(player.braking?.27:0)+slip*.18),t,.047)
  target(this.tyres.freq,(1410+v*735+slip*1740)*rate,t)
  target(this.motor.g,(player.respawn?0:.39)*gas*low,t)
  target(this.motor.freq,(185+player.rpm*.076)*rate,t)
  target(this.whistle.g,(player.boost?.167:.052*v)*low,t)
  target(this.whistle.freq,(830+player.rpm*.39)*rate,t)
  target(this.rain.g,track.world===2?.081*low:0,t)
 }
 dispose(){
  this.armed=false
  if(this.ctx){this.ctx.close().catch(()=>{});this.ctx=null}
 }
}
