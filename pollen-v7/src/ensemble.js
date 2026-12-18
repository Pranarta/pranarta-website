import {audioDevice} from './voice.js';
import {instrument,loadAcoustic,hammer,drum,rhythm} from './timbres.js';
import {BAR,RATE,events,loopBars,wave} from './loops.js';
import {notes,fields} from './metal.js';

export const order=notes.map((_,i)=>i).sort((a,b)=>notes[a]-notes[b]);
const soundBank=new Map();
const buffers=new WeakMap();

// Instrument samples are created only when needed. The same PCM is used for
// the instrument, the sequencer and the downloadable stereo file.
export function sample(track,key){
  const id=track*16+key;
  if(!soundBank.has(id)){
    let pair;
    if(track===0)pair=hammer(notes[key],key,fields[key].x);
    else if(track===4)pair=drum(key);
    else pair=instrument(notes[key]+(track===3?12:0),key,track);
    const gain=[1.04,.49,.39,.39,.43][track];
    for(const a of pair)for(let i=0;i<a.length;i++)a[i]*=gain;
    soundBank.set(id,pair);
  }
  return soundBank.get(id);
}
let loaded,firstNote;
export function preloadPan(){
  if(!firstNote)firstNote=loadAcoustic(0).then(ok=>{
    if(ok)notes.forEach((v,key)=>soundBank.delete(key));
    else firstNote=null;
  });
  return firstNote;
}
export function preloadStudio(){
  if(!loaded)loaded=Promise.all([preloadPan(),...[1,2,3].map(async id=>{
    if(await loadAcoustic(id)){
      notes.forEach((v,key)=>soundBank.delete(id*16+key));
    }
  })]);
  return loaded;
}

export const phrase=song=>events(song,rhythm,song.muted);
export const renderWav=song=>wave(song,phrase(song),sample);
const wrap=(x,len)=>((x%len)+len)%len;
export function createPlayer(visual){
  let ac,bus,timer,frame,song,queue=[],period,ticks,start=0;
  let playing=false,scheduled=0,stoppedAt=0,pending=[],nextPulse=-1;
  const running=new Set();
  const suppress=new Map();
  function unlock(){
    const a=audioDevice();
    if(!a)return false;
    if(ac!==a){
      ac=a;
      bus=ac.createWaveShaper();
      bus.curve=Float32Array.from({length:4097},(_,i)=>.94*Math.tanh((i/2048-1)*1.22));
      bus.connect(ac.destination);
    }
    return true;
  }
  function sound(track,key,gain,t){
    const pair=sample(track,key);
    if(!buffers.has(pair)){
      const buffer=ac.createBuffer(2,pair[0].length,RATE);
      pair.forEach((a,i)=>buffer.getChannelData(i).set(a));
      buffers.set(pair,buffer);
    }
    const src=ac.createBufferSource(),amp=ac.createGain();
    src.buffer=buffers.get(pair);
    amp.gain.value=.84*gain;
    src.connect(amp).connect(bus);
    const voice={src,amp,t,track,key};
    running.add(voice);
    src.onended=()=>{running.delete(voice);src.disconnect();amp.disconnect()};
    src.start(t);
  }
  function stopSources(condition=()=>true){
    if(!ac)return;
    const time=ac.currentTime;
    for(const voice of running)if(condition(voice)){
      voice.amp.gain.setTargetAtTime(0,time,.009);
      voice.src.stop(time+(voice.t>time?0:.05));
      running.delete(voice);
    }
  }
  function playSingle(track,key,volume=1){
    if(!unlock())return false;
    sound(track,key,volume,ac.currentTime+.002);
    return true;
  }
  function current(){return playing?Math.max(0,(ac.currentTime-start)/period):stoppedAt}
  function schedule(){
    if(!playing)return;
    const now=ac.currentTime,until=now+.145;
    // Windows are disjoint, even on tempo changes and at loop boundaries.
    const from=Math.max(scheduled,now-.015);
    for(let n=Math.max(0,Math.floor((from-start)/period));n<=Math.floor((until-start)/period);n++){
      for(const [tick,track,key,v] of queue){
        const t=start+period*(n+tick/ticks);
        if(t<from-.0000001||t>=until-.0000001)continue;
        if((suppress.get(tick*100+track*16+key)||0)>t)continue;
        sound(track,key,v,t);
        pending.push({t,track,key,v});
      }
    }
    scheduled=until;
  }
  function draw(){
    if(!playing)return;
    const time=ac.currentTime,phase=wrap(current(),1);
    const beats=[];
    while(pending.length&&pending[0].t<=time+.006)beats.push(pending.shift());
    const pulse=Math.floor(phase*ticks/(BAR/8));
    visual(phase,beats,pulse!==nextPulse);
    nextPulse=pulse;
    frame=requestAnimationFrame(draw);
  }
  function configure(data){
    song=data;ticks=BAR*loopBars(song);period=240*loopBars(song)/song.bpm;
    queue=phrase(song);
  }
  function startPlaying(data,resume=false){
    if(!unlock())return false;
    clearInterval(timer);cancelAnimationFrame(frame);pending=[];nextPulse=-1;
    suppress.clear();
    configure(data);
    playing=true;
    const offset=resume?wrap(stoppedAt,1):0;
    start=ac.currentTime+.022-period*offset;
    scheduled=ac.currentTime+.022;
    schedule();timer=setInterval(schedule,35);draw();
    return true;
  }
  function update(data){
    if(!playing){configure(data);return}
    const elapsed=current(),now=ac.currentTime;
    const keep=start;
    const samePeriod=data.bpm===song.bpm && loopBars(data)===loopBars(song) && period===240*loopBars(data)/data.bpm;
    configure(data);
    stopSources(v=>v.t>=now+.002||song.muted[v.track]);
    pending=pending.filter(e=>e.t<now+.002);
    start=samePeriod?keep:now-elapsed*period;
    scheduled=now+.002;
    schedule();
  }
  function record(data,track,note){
    // The player has already heard this hit live. A forward quantization
    // must not produce an extra echo inside the same eighth note.
    const tick=Math.floor(note/13),key=note%13;
    suppress.set(tick*100+track*16+key,ac.currentTime+.55*period/(loopBars(data)*8));
    configure(data);
  }
  function stop(reset=true){
    if(!reset)stoppedAt=wrap(current(),1);else stoppedAt=0;
    playing=false;
    clearInterval(timer);cancelAnimationFrame(frame);pending=[];
    stopSources();
    visual(stoppedAt,[],true);
  }
  return {unlock,playSingle,start:startPlaying,stop,update,record,
    // The musical clock, rather than frame timing, controls all recorded notes.
    nextTurn:()=>Math.floor(current())+1,elapsed:()=>current(),
    phase:()=>wrap(current(),1),playing:()=>playing,
    silenceTrack:id=>stopSources(v=>v.track===id)};
}
