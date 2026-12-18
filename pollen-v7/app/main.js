import {words,languages} from './words.js'
import {instruments} from './banks.js'
import {midiBytes,validTempo} from './midi.js'
import * as sound from './sound.js'
import * as stage from './stage.js'
const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q))
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const local=location.protocol==='file:'||!!window.files
const publicApp=location.protocol!=='file:'&&!!window.files
const root=local?'https://www.pranarta.com/':'/'
const order=[0,1,4,5,6,7,8,9,2,3]
const shortcuts=order.slice(0,6)
const shortName=['Hijaz','Kurd','Terra','Salina','Amara','Pygmy','Sabye','Aegean','Sirena','Annaziska']
const aliases={pollen:0,hijaz:0,kurd:1,'d-kurd':1,'d-amara':4,'celtic-minor':4,'low-pygmy':5,'f-low-pygmy':5,'d-sabye':6,'c-aegean':7,'la-sirena':8,annaziska:9}
const configName='pranarta.handpan.settings.1',takesName='pranarta.handpan.takes.1'
const query=new URL(location.href).searchParams
const presets=['soft','natural','crystal']
function read(key,fallback){
  try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}
}
function save(key,value){
  try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}
}
const prefs=read(configName,{})
const tempoName='pranarta.handpan.midi.tempo'
let tempo=read(tempoName,120)
if(!validTempo(tempo))tempo=120
const validBank=b=>Number.isInteger(b)&&b>=0&&b<instruments.length
const validTimbre=t=>[0,1,2].includes(t)
function validTake(t){
  return t&&validBank(t.bank)&&validTimbre(t.timbre)&&Number.isSafeInteger(t.when)&&
    t.when>=0&&t.when<=8640000000000000&&Array.isArray(t.events)&&t.events.length<=1600&&t.events.length&&
    t.events.every((e,i)=>Array.isArray(e)&&e.length===3&&Number.isFinite(e[0])&&e[0]>=0&&e[0]<=60&&
      (i===0||e[0]>=t.events[i-1][0])&&Number.isInteger(e[1])&&e[1]>=0&&e[1]<13&&Number.isFinite(e[2])&&e[2]>0&&e[2]<=1.25)
}
const stored=read(takesName,[])
let takes=Array.isArray(stored)?stored.filter(validTake).slice(0,12):[]
let lang=[query.get('lang'),prefs?.lang,navigator.language.slice(0,2),'fr'].find(l=>languages.includes(l))
let l=0,w=words[0],bank=validBank(prefs?.bank)?prefs.bank:0,timbre=validTimbre(prefs?.timbre)?prefs.timbre:1
const requested=query.get('pan')?.toLowerCase()
const sharedBank=Object.hasOwn(aliases,requested)?aliases[requested]:instruments.findIndex(b=>b.name.toLowerCase()===requested)
const sharedTone=presets.indexOf(query.get('tone')?.toLowerCase())
if(validBank(sharedBank))bank=sharedBank
if(validTimbre(sharedTone))timbre=sharedTone
let labels=prefs?.labels===true,rec=null,sequence=null,timer,toastTimer,dialogKind='',recordingTimer
let storedOK=true,offline=local?'offline':'pending',installed=!!navigator.standalone||matchMedia('(display-mode:standalone)').matches
const dialog=$('dialog'),content=$('#content'),fileRef=n=>window.files?.[n]||'/handpan/'+n
const toneLabel=t=>[w.velvet,w.natural,w.crystal][t]
function writeSettings(){
  save(configName,{lang,bank,timbre,labels})
  if(!local||publicApp){
    const u=new URL(location.href)
    u.searchParams.set('lang',lang)
    u.searchParams.set('pan',instruments[bank].name.toLowerCase())
    u.searchParams.set('tone',presets[timbre])
    history.replaceState(null,'',u.href)
  }
}
function notify(text){
  clearTimeout(toastTimer)
  $('#toast').textContent=text;$('#toast').hidden=false
  toastTimer=setTimeout(()=>$('#toast').hidden=true,3300)
}
function playbackState(){
  $('#listen use').setAttribute('href',sequence?'#square':'#go')
  $('#listen span').textContent=sequence?w.stop:w.demo
  const badge=$('#takes small')
  badge.hidden=takes.length===0;badge.textContent=takes.length
  $('#record time').hidden=!rec
  $('#record').classList.toggle('active',!!rec)
  $('#record use').setAttribute('href',rec?'#square':'#save')
  $('#record span').textContent=rec?w.stop:w.record
  $('#record').setAttribute('aria-pressed',String(!!rec))
  for(const btn of all('#listen,#takes,#banks button,#picker,#colors button,#previous,#next,#install,#help'))btn.disabled=!!rec
  const status=rec?(rec.events.length?w.max:w.start):''
  if($('#status').textContent!==status)$('#status').textContent=status
}
function display(){
  const label=bank>=4?instruments[bank].scale[l]:bank?instruments[bank].name:instruments[bank].scale[l]
  $('#name').textContent=label
  $('#scale').hidden=bank===0||bank>=4
  $('#scale').textContent=bank&&bank<4?instruments[bank].scale[l]:''
  document.title=label+' · Handpan · Pranarta'
  all('#banks button').forEach(el=>{
    const b=Number(el.dataset.bank)
    el.setAttribute('aria-pressed',String(b===bank))
    el.setAttribute('aria-label',instruments[b].scale[l]);el.title=instruments[b].scale[l]
  })
  $('#rank').textContent=String(order.indexOf(bank)+1).padStart(2,'0')+' / '+order.length
  $('#picker').setAttribute('aria-label',w.allScales+' · '+instruments[bank].scale[l])
  all('#colors button').forEach((el,t)=>el.setAttribute('aria-pressed',String(t===timbre)))
  $('#labels').setAttribute('aria-pressed',String(labels))
  $('#pads').classList.toggle('visible',labels)
  $('#home').href=root+'?lang='+lang
  stage.tune(bank,lang);playbackState()
}
function language(code){
  lang=code;l=languages.indexOf(lang);w=words[l];document.documentElement.lang=lang
  $('#flag').textContent=lang.toUpperCase();$('#lang').value=lang
  all('[data-i]').forEach(el=>el.textContent=w[el.dataset.i])
  all('[data-label]').forEach(el=>{el.setAttribute('aria-label',w[el.dataset.label]);el.title=w[el.dataset.label]})
  if(local||installed)$('#install').hidden=true
  display()
}
function change(b,t){
  if(rec)return
  const resume=sequence?.demo
  stop();sound.hush()
  bank=b;timbre=t;sound.warm(bank,timbre)
  display();writeSettings()
  if(resume)listen(instruments[bank].demo,true)
}
function activeAudio(){
  if(!sound.unlock()){notify(w.noSound);return false}
  return true
}
function play(i,v){
  if(!activeAudio())return
  const time=sound.now()
  if(rec){
    if(rec.events.length===0){rec.start=time;playbackState()}
    if(time-rec.start>=60||rec.events.length>=1600){finish();return}
    rec.events.push([Math.round((time-rec.start)*10000)/10000,i,v])
    if(rec.events.length===1)playbackState()
  }
  sound.strike(i,v);stage.light(i,v)
}
function stop(){
  clearInterval(timer);sequence=null;sound.hush('melody');playbackState()
}
function schedule(){
  if(!sequence)return
  const s=sequence,t=sound.now()-s.start
  while(s.play<s.events.length&&s.events[s.play][0]<t+.14){
    const [ts,pad,v]=s.events[s.play++]
    if(ts>t-.15)sound.strike(pad,v,ts+s.start,'melody')
  }
  while(s.light<s.events.length&&s.events[s.light][0]<=t+.012){
    const [ts,pad,v]=s.events[s.light++]
    if(ts>t-.11)stage.light(pad,v)
  }
  if(t>sound.duration(s.events)-.4)stop()
}
function listen(events,demo=false){
  if(rec||!activeAudio())return
  stop()
  sequence={events,play:0,light:0,start:sound.now()+.05,demo}
  timer=setInterval(schedule,19);schedule();playbackState()
}
function record(){
  if(rec){finish();return}
  if(takes.length>=12){show('takes');return}
  if(!activeAudio())return
  stop();sound.hush()
  rec={start:null,events:[]}
  $('#record time').textContent='0:00'
  playbackState()
  recordingTimer=setInterval(()=>{
    if(rec?.start==null)return
    const elapsed=sound.now()-rec.start
    if(elapsed>=60){finish();return}
    $('#record time').textContent=sound.timecode(elapsed)
  },100)
}
function storeTakes(){storedOK=save(takesName,takes)}
function finish(open=true){
  if(!rec)return
  clearInterval(recordingTimer)
  const {events}=rec;rec=null
  if(events.length){
    takes.unshift({bank,timbre,events,when:Date.now()});storeTakes()
  }
  playbackState()
  if(open&&events.length)show('takes')
}
function saveFile(blob,name){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob)
  a.download=name
  document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function fileName(t){
  return 'Pranarta-'+instruments[t.bank].name+'-'+['Soft','Natural','Crystal'][t.timbre]+'-'+new Date(t.when).toISOString().slice(0,19).replaceAll(':','-')
}
async function download(t,button){
  button.disabled=true
  const label=button.innerHTML;button.textContent='…'
  try{
    const audio=await sound.makeWave(t)
    saveFile(audio,fileName(t)+'.wav')
  }catch{const p=document.createElement('p');p.textContent=w.error;content.prepend(p)}
  finally{button.innerHTML=label;button.disabled=false}
}
function library(){
  $('#modalName').textContent=w.takes
  content.innerHTML=(takes.length===0?'<p>'+w.empty+'</p>':'')+(takes.length>=12?'<p>'+w.full+'</p>':'')
  if(takes.length){
    const box=document.createElement('div')
    box.className='midi-settings'
    box.innerHTML='<label for="tempo">'+w.tempo+'<span><input id="tempo" type="number" inputmode="numeric" min="20" max="300" step="1" required aria-describedby="tempo-note"> BPM</span></label><p class="minor" id="tempo-note" role="status"></p>'
    const input=box.querySelector('input'),help=box.querySelector('p')
    input.value=tempo
    help.textContent=w.midiHint
    input.oninput=()=>{
      const bpm=Number(input.value),ok=validTempo(bpm)
      input.setAttribute('aria-invalid',String(!ok))
      for(const button of all('.midi'))button.disabled=!ok
      help.textContent=ok?w.midiHint:w.bpmRange
      if(ok){tempo=bpm;save(tempoName,bpm)}
    }
    content.append(box)
  }
  for(const t of takes){
    const row=document.createElement('div')
    row.className='row'
    const track=(t.bank?instruments[t.bank].name:instruments[0].scale[l])+' · '+toneLabel(t.timbre)
    const date=new Date(t.when).toLocaleString(lang,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
    row.innerHTML='<button class="round replay">'+icon('go')+'</button><div><strong>'+track+'</strong><small>'+date+' · '+sound.timecode(sound.duration(t.events))+'</small></div><button class="remove">'+icon('trash')+'</button><div class="downloads"><button class="wav">'+icon('down')+'WAV</button><button class="midi">'+icon('down')+'MIDI</button></div>'
    const [replay,erase,wav,midi]=row.querySelectorAll('button')
    for(const [el,label] of [[replay,w.replay],[wav,w.export],[midi,w.midi],[erase,w.erase]])el.setAttribute('aria-label',label+' · '+track+' · '+date)
    replay.onclick=()=>{dialog.close();change(t.bank,t.timbre);listen(t.events)}
    wav.onclick=()=>download(t,wav)
    midi.onclick=()=>{
      const bpm=Number($('#tempo').value)
      if(!validTempo(bpm))return
      try{
        const data=midiBytes(t.events,instruments[t.bank],bpm)
        saveFile(new Blob([data],{type:'audio/midi'}),fileName(t)+'-'+bpm+'bpm.mid')
      }catch{const p=document.createElement('p');p.textContent=w.error;row.append(p)}
    }
    erase.onclick=()=>{
      const wasOpen=!!row.querySelector('.confirm')
      content.querySelector('.confirm')?.remove()
      if(wasOpen)return
      const ok=document.createElement('button')
      ok.className='confirm';ok.textContent=w.confirm
      ok.onclick=()=>{takes=takes.filter(other=>other!==t);storeTakes();playbackState();library()}
      row.append(ok);ok.focus()
    }
    content.append(row)
  }
  const note=document.createElement('p')
  note.className='minor';note.textContent=storedOK?w.privacy:w.volatile;content.append(note)
}
function offlineStatus(state){
  offline=state
  if($('#offline'))$('#offline').innerHTML=icon(offline==='offline'?'tick':'phone')+w[offline]
}
function installer(){
  $('#modalName').textContent=installed?w.installed:w.installTitle
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
  const how=ios?w.ios:/Android/i.test(navigator.userAgent)?w.android:w.desktop
  content.innerHTML='<p class="ready" id="offline"></p>'
    +(installed?'':window.offer?'<button class="gold offer" id="native">'+icon('phone')+w.get+'</button>':'<p>'+how+'</p>')
    +'<p>'+w.portable+'</p><a class="offer" href="/handpan/Pranarta-Handpan.html" download="Pranarta-Handpan.html">'+icon('down')+w.file+'</a>'
  offlineStatus(offline)
  // WebKit can bypass the service worker for an anchor download. An
  // ordinary fetch lets the worker assemble the app even in airplane mode.
  const file=content.querySelector('a[download]')
  file.onclick=async e=>{
    if(!navigator.serviceWorker?.controller)return
    e.preventDefault()
    if(file.getAttribute('aria-busy')==='true')return
    file.setAttribute('aria-busy','true');file.textContent='…'
    try{
      const app=await fetch(file.href)
      if(!app.ok)throw Error('offline')
      saveFile(await app.blob(),file.download)
    }catch{const p=document.createElement('p');p.textContent=w.error;content.append(p)}
    finally{file.removeAttribute('aria-busy');file.innerHTML=icon('down')+w.file}
  }
  if($('#native'))$('#native').onclick=async()=>{
    const offer=window.offer
    window.offer=null
    try{await offer.prompt();installed=(await offer.userChoice).outcome==='accepted'}catch{}
    if(installed)$('#install').hidden=true
    if(dialog.open&&dialogKind==='install')installer()
  }
}
function allTunings(){
  $('#modalName').textContent=w.allScales
  content.replaceChildren()
  const grid=document.createElement('div')
  grid.className='bank-menu'
  for(const i of order){
    const b=instruments[i],btn=document.createElement('button'),pic=new Image()
    pic.alt='';pic.src=fileRef('art/small'+i+'.webp')
    btn.dataset.bank=i
    btn.setAttribute('aria-pressed',String(bank===i))
    const text=document.createElement('span'),name=document.createElement('strong'),sub=document.createElement('small')
    name.textContent=b.scale[l];sub.textContent=b.tempo+' BPM'
    text.append(name,sub);btn.append(pic,text)
    if(i===bank)btn.insertAdjacentHTML('beforeend',icon('tick'))
    btn.onclick=()=>{dialog.close();if(i!==bank)change(i,timbre)}
    grid.append(btn)
  }
  content.append(grid)
}
function show(kind){
  dialogKind=kind
  dialog.classList.toggle('tunings',kind==='picker')
  if(kind==='picker')allTunings()
  else if(kind==='help'){
    $('#modalName').textContent=w.help
    content.innerHTML='<p>'+w.show+'</p><p>'+w.first+'</p><p>'+w.keys+'</p><p>'+w.detail+'</p>'
      +'<p class="minor">'+w.story+(local?'':' · <span id="offline"></span>')+'</p>'
    offlineStatus(offline)
  }else if(kind==='install')installer()
  else library()
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
}
async function offlineSetup(){
  if(local)return
  if(!('serviceWorker' in navigator)){offlineStatus('online');return}
  const timeout=setTimeout(()=>offlineStatus('online'),60000)
  try{
    await navigator.serviceWorker.register('/handpan/sw.js',{scope:'/handpan',updateViaCache:'none'})
    await navigator.serviceWorker.ready
    clearTimeout(timeout);offlineStatus('offline')
    if(!sampled)await prepareSamples()
  }catch{clearTimeout(timeout);offlineStatus('online')}
}
for(const i of shortcuts){
  const button=document.createElement('button')
  const pic=document.createElement('img');pic.alt='';pic.src=fileRef('art/small'+i+'.webp')
  button.dataset.bank=i;button.append(pic,shortName[i]);button.onclick=()=>change(i,timbre)
  $('#banks').append(button)
}
const scrollBank=d=>change(order[(order.indexOf(bank)+order.length+d)%order.length],timbre)
$('#previous').onclick=()=>scrollBank(-1)
$('#next').onclick=()=>scrollBank(1)
all('#colors button').forEach((btn,t)=>btn.onclick=()=>change(bank,t))
$('#listen').onclick=()=>sequence?stop():listen(instruments[bank].demo,true)
$('#labels').onclick=()=>{labels=!labels;display();writeSettings()}
$('#record').onclick=record
for(const button of ['install','help','takes','picker'])$('#'+button).onclick=()=>show(button)
$('#lang').onchange=e=>{
  language(e.target.value);writeSettings()
}
$('#home').onclick=e=>{
  if(!navigator.onLine&&!local){e.preventDefault();notify(w.noLink);return}
  finish(false);stop();sound.hush()
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
window.addEventListener('keydown',e=>{
  if(dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target.tagName==='SELECT')return
  if(e.code==='ArrowRight'||e.code==='ArrowLeft'){e.preventDefault();scrollBank(e.code==='ArrowRight'?1:-1);return}
  if(e.code==='Escape'){if(rec)finish();else stop();return}
  if(e.code==='Space'&&e.target.closest('button:focus-visible,a:focus-visible'))return
  let i=/^(Digit|Numpad)[0-9]$/.test(e.code)?+e.code.at(-1):({Space:0,KeyQ:10,KeyW:11,KeyE:12})[e.code]
  if(i===undefined)return
  e.preventDefault();play(i,e.shiftKey?.6:.91)
})
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){finish(false);stop();sound.hush()}
})
window.addEventListener('pagehide',()=>{finish(false);stop();sound.hush()})
window.addEventListener('appinstalled',()=>{installed=true;$('#install').hidden=true;if(dialogKind==='install'&&dialog.open)installer()})
window.addEventListener('beforeinstallprompt',()=>{if(dialogKind==='install'&&dialog.open)installer()})
window.addEventListener('storage',e=>{
  if(e.key===takesName&&!rec&&storedOK){
    const current=read(takesName,null)
    if(Array.isArray(current)){takes=current.filter(validTake).slice(0,12);playbackState();if(dialog.open&&dialogKind==='takes')library()}
  }
})
if(!local)window.embedded={'audio/metal.mp3':'/assets/audio/metal.mp3'}
language(lang)
stage.start(play)
sound.warm(bank,timbre)
let sampled=false
async function prepareSamples(){
  sampled=await sound.prime()
  if(!sampled)notify(w.synth)
}
prepareSamples().then(offlineSetup)
window.addEventListener('online',()=>{
  if(!sampled)prepareSamples()
  if(offline==='online')offlineSetup()
})
