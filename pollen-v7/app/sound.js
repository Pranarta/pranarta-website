import {hammer,loadAcoustic} from '../src/timbres.js'
import {fields} from '../src/metal.js'
import {instruments,voicing,order} from './banks.js'

const rate=44100
let ctx,master,bank=0,timbre=1,ticket=0,acoustic=false
const cache=new Map(),voices=new Set()
export function prime(){
  // Decoding is independent of audio output. There is no autoplay.
  return loadAcoustic(0,45000).then(ok=>{
    acoustic=ok
    warm(bank,timbre)
    return ok
  })
}
export function unlock(){
  if(!ctx||ctx.state==='closed'){
    const Audio=window.AudioContext||window.webkitAudioContext
    if(!Audio)return false
    try{
      ctx=new Audio({latencyHint:'interactive'})
      master=ctx.createWaveShaper()
      master.curve=Float32Array.from({length:8193},(_,i)=>limit(i/4096-1))
      master.connect(ctx.destination)
      // Enable media playback on touch devices without requesting the mic.
      if(navigator.audioSession)try{navigator.audioSession.type='playback'}catch{}
    }catch{ctx=null;return false}
  }
  if(ctx.state!=='running')ctx.resume().catch(()=>{})
  return true
}
export function now(){return ctx?.currentTime||0}
const limit=x=>.954*Math.tanh(1.34*x)
function voice(pad,b,t){
  const key=[b,t,pad,+acoustic].join('.')
  let buffer=cache.get(key)
  if(!buffer){
    const tones=hammer(instruments[b].notes[pad],pad,fields[pad].x,voicing(b,t))
    // AudioBuffer can be prepared before the first gesture. Only cache
    // audio for the most recent instrument, even on an extended session.
    buffer=new AudioBuffer({numberOfChannels:2,length:tones[0].length,sampleRate:rate})
    for(let i=0;i<2;i++)buffer.copyToChannel(tones[i],i)
    if(cache.size>=16)cache.delete(cache.keys().next().value)
  }else cache.delete(key)
  cache.set(key,buffer)
  return buffer
}
export function warm(b,t){
  bank=b;timbre=t
  const serial=++ticket
  let i=0
  function next(){
    if(serial!==ticket)return
    voice(order[i++],b,t)
    if(i<order.length)setTimeout(next,12)
  }
  setTimeout(next,0)
}
export function hush(kind){
  if(!ctx)return
  const time=now()
  for(const entry of voices){
    if(kind&&entry.kind!==kind)continue
    entry.gain.gain.setTargetAtTime(0,time,.011)
    entry.source.stop(time+.065)
    voices.delete(entry)
  }
}
export function strike(pad,energy,at=0,kind='live'){
  const source=ctx.createBufferSource(),gain=ctx.createGain()
  source.buffer=voice(pad,bank,timbre)
  gain.gain.value=energy
  source.connect(gain);gain.connect(master)
  const entry={source,gain,kind}
  if(voices.size>=36){
    const oldest=voices.values().next().value
    oldest.gain.gain.setTargetAtTime(0,now(),.01)
    oldest.source.stop(now()+.055);voices.delete(oldest)
  }
  voices.add(entry)
  source.onended=()=>{voices.delete(entry);gain.disconnect();source.disconnect()}
  source.start(at)
}
export function duration(events){
  return events.length?events[events.length-1][0]+4:0
}
export function timecode(s){
  const sec=Math.max(0,Math.floor(s))
  return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
}
// Stereo PCM16. Mix a half-second at a time to keep memory independent
// of take length apart from the final WAV. Reuse playback's exact buffers.
export async function makeWave(take){
  const {events,bank:b,timbre:t}=take
  const frames=Math.ceil(duration(events)*rate)
  const out=new ArrayBuffer(44+frames*4),io=new DataView(out)
  const str=(i,s)=>[...s].forEach((ch,j)=>io.setUint8(i+j,ch.charCodeAt(0)))
  const u32=(i,n)=>io.setUint32(i,n,true),u16=(i,n)=>io.setUint16(i,n,true)
  str(0,'RIFF');u32(4,36+frames*4);str(8,'WAVE');str(12,'fmt ');u32(16,16)
  u16(20,1);u16(22,2);u32(24,rate);u32(28,rate*4);u16(32,4);u16(34,16)
  str(36,'data');u32(40,frames*4)
  const buffers=new Map()
  for(const [,pad] of events)if(!buffers.has(pad)){
    buffers.set(pad,voice(pad,b,t))
    await new Promise(resolve=>setTimeout(resolve,0))
  }
  const timed=events.map(([ts,pad,energy])=>({pos:Math.round(ts*rate),buffer:buffers.get(pad),energy}))
  const span=rate/2,block=new Float32Array(span*2)
  let start=0
  for(let n=0;n<frames;n+=span){
    block.fill(0)
    const length=Math.min(frames-n,span)
    while(start<timed.length&&timed[start].pos+rate*4<=n)start++
    for(let i=start;i<timed.length&&timed[i].pos<n+length;i++){
      const {pos,buffer,energy}=timed[i]
      const l=buffer.getChannelData(0),r=buffer.getChannelData(1)
      const end=Math.min(length,pos+buffer.length-n)
      for(let j=Math.max(0,pos-n);j<end;j++){
        const k=n+j-pos
        block[j*2]+=l[k]*energy;block[j*2+1]+=r[k]*energy
      }
    }
    for(let j=0;j<length*2;j++){
      io.setInt16(44+n*4+j*2,Math.round(limit(Math.min(1,Math.max(-1,block[j])))*32767),true)
    }
    if(n%(span*10)===0)await new Promise(resolve=>setTimeout(resolve,0))
  }
  return new Blob([out],{type:'audio/wav'})
}
