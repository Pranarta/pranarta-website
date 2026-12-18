import {createJourney} from './scene.js';
import {createInstrument} from './instrument.js';
import {fields,notes,dynamics} from './metal.js';
import {strike,silence} from './voice.js';
import {words} from './words.js';
import {prepareStudio} from './studio.js';
import {preloadPan} from './ensemble.js';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const asset=s=>window.embedded?.[s]||'assets/'+s, stage=$('#stage'), canvas=$('#world');
const vista=$('#atmosphere'),solo=$('#instrument');
let visual=null,choice=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), chapters=$$('.chapter');
const clamp=x=>Math.max(0,Math.min(1,x)), smooth=(a,b,t)=>{let k=clamp((t-a)/(b-a));return k*k*(3-2*k)};
const count=x=>String(x+1).padStart(2,'0');
const label=(el,s)=>el.setAttribute('aria-label',s);
let lang='fr', dict=words[lang], s=0, aimed=0, index=-1, target=0, written=-1, snap, animating=false, held=false;
let scene=null, small=false, w=0,h=0, dirty=true, clock=0, noteId=-1, lastTone=-9, timer=[], showingNames=false, joined=false;
const thumbs=['gallery-2.jpg','head-massage.jpg','session.jpg','about-villa.jpg','gallery-4.jpg','live-show.jpg','hero-crowd.jpg'];
let imageId=0;
let directMassage=false;
const dialogOpen=()=>$$('dialog[open]').at(-1);
const closeDialog=()=>dialogOpen()?.close();
const step=()=>Math.max(1,(document.documentElement.scrollHeight-innerHeight)/6);
// Keep later photos out of the initial transfer for visitors who go
// directly to the interactive handpan. Start them ahead of each transition.
const deferred=new Set($$('img[data-photo]'));
function preparePictures(destination){
  for(const image of deferred){
    if(destination<Number(image.dataset.at))continue;
    image.src=asset(image.dataset.photo);deferred.delete(image)
  }
}
function go(i){
  closeDialog();hideLang();clearTimeout(snap);
  preparePictures(i);
  target=Math.min(6,Math.max(0,i));animating=true;
  directMassage=target===2&&s<.45;
  animationFrom=s;animationStart=performance.now();
  const travel=Math.abs(s-target);
  animationTime=travel<.35?260+travel*790:Math.min(2950,650+Math.sqrt(travel)*615+(target===2?180:0));
  if(directMassage)animationTime=1890;
  scrollStart=target;lastScroll=0;window.scrollTo(0,target*step());
  aimed=target;dirty=true;
}
let lastScroll=0,scrollStart=0,animationFrom=0,animationTime=0,animationStart=0;
function settle(){
  clearTimeout(snap);
  snap=setTimeout(()=>{
    if(held||dialogOpen()||animating)return;
    const dist=aimed-scrollStart;
    let n=Math.round(aimed);
    if(Math.abs(dist)>.064&&n===Math.round(scrollStart))n+=Math.sign(dist);
    if(Math.abs(n-aimed)>.001)go(n);
  },320)
}
addEventListener('scroll',()=>{
  // Mobile browsers can move the locked document by a few pixels when
  // rotating a dialog. Its internal scrolling must never select a scene.
  if(dialogOpen())return;
  let next=clamp(scrollY/(step()*6))*6;
  if(Math.abs(next-target)<.006 && (animating||Math.abs(s-target)<.004))return;
  animating=false;directMassage=false;
  if(performance.now()-lastScroll>370)scrollStart=aimed;
  lastScroll=performance.now();aimed=next;settle();dirty=true;
},{passive:true});
addEventListener('touchstart',()=>held=true,{passive:true});
addEventListener('touchend',()=>{held=false;if(Math.abs(aimed-Math.round(aimed))>.001)settle()},{passive:true});
addEventListener('touchcancel',()=>held=false);
$$('.social').forEach(el=>{
  for(const [name,url] of [['Instagram','https://www.instagram.com/pranarta7/'],['Spotify','https://open.spotify.com/artist/6UD6jt7FQrbZ8w7ZL6Pyjd'],['SoundCloud','https://soundcloud.com/pranarta']]){
    const a=document.createElement('a');a.textContent=name+' ↗';a.href=url;a.target='_blank';a.rel='noopener';el.append(a)
  }
});
function nav(){
  const nodes=chapters.map((_,i)=>'<button data-go="'+i+'"><span>'+dict.nav[i]+'</span></button>');
  $('#progress').innerHTML=nodes.join('');
  $('#menu nav').innerHTML=nodes.map((html,i)=>html.replace('<span>','<small>'+count(i)+'</small><span>')).join('');
  const panLink=document.createElement('a');
  panLink.className='quick-pan';
  panLink.innerHTML='<small aria-hidden="true">↳</small><span>'+dict.interactive+'</span>';
  panLink.href=(window.embedded?'Handpan.html':'/handpan')+'?lang='+lang;
  $('.play-pan em').textContent=({fr:'Jouer',es:'Tocar',en:'Play'})[lang];
  for(const link of $$('[data-player]')){
    link.href=panLink.href;
    link.onclick=e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey)music.pause()};
  }
  panLink.onclick=e=>{
    if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey){music.pause();closeDialog()}
  };
  $('#menu nav').append(panLink);
  const shortcut=document.createElement('button');
  shortcut.className='quick-studio';
  shortcut.innerHTML='<small aria-hidden="true">↳</small><span>'+dict.make+'</span>';
  shortcut.onclick=()=>{closeDialog();enterStudio()};
  shortcut.setAttribute('aria-haspopup','dialog');
  $('#menu nav').append(shortcut);
  const games=document.createElement('a');
  games.href=window.embedded?'https://www.pranarta.com/jeux':'/jeux';
  games.className='quick-pan more-games';
  games.innerHTML='<small aria-hidden="true">↳</small><span>'+({fr:'Jeux',es:'Juegos',en:'Games'})[lang]+'</span>';
  $('#menu nav').append(games);
  $$('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
  label($('#progress'),dict.chapters);label($('#menu nav'),dict.chapters);
  active(index);
}
function active(i){
  index=Math.max(0,i);
  for(const el of $$('#progress button,#menu nav button')) {
    if(+el.dataset.go===index)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')
  }
  chapters.forEach((node,j)=>{node.inert=index!==j;node.classList.toggle('current',j===index)});
  if(index!==0&&index!==6)stage.style.cursor='';
  $('#counter span').textContent=count(index);
  $('#scroll span').textContent=index===6?dict.up:dict.scroll;
  label($('#scroll'),index===6?dict.up:dict.next+' · '+dict.nav[index+1]);
  $('#scroll').classList.toggle('back',index===6);label($('#counter'),index===6?dict.up:dict.next);
  stage.dataset.chapter=chapters[index].id;
  $('.contact').dataset.book=({1:'live',2:'touch',5:'web'})[index]||'other';
  stage.style.setProperty('--brand',index?1:0);
}
$('#counter').onclick=$('#scroll').onclick=()=>go(index===6?0:index+1);
$('.menu').onclick=()=>{hideLang();$('#menu').showModal()};
$$('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>{
  d.addEventListener('click',e=>{if(e.target===d&&d!==solo)d.close()});
  d.onclose=()=>{dirty=true};
});
function hideLang(){$('#options').hidden=true;$('#lang').setAttribute('aria-expanded','false')}
$('#lang').onclick=()=>{let b=$('#options');b.hidden=!b.hidden;$('#lang').setAttribute('aria-expanded',!b.hidden)};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.language'))hideLang()});
function changeLang(code){
  lang=code;dict=words[lang];document.documentElement.lang=lang;
  document.title=dict.title;$('#lang').textContent=lang.toUpperCase();label($('#lang'),dict.language+' · '+lang.toUpperCase());
  $$('[data-i]').forEach(el=>el.innerHTML=dict[el.dataset.i]);
  $$('[data-label]').forEach(el=>label(el,dict[el.dataset.label]));
  $$('#options button').forEach(el=>el.hidden=el.lang===lang);
  if(standin)$('#pan p').textContent=flatHint();
  $('.menu span').textContent=dict.menu;
  nav();setChoice(choice);updateDemo();modelLabel();noteLabels();hideLang();
}
$$('#options button').forEach(btn=>btn.onclick=()=>{
  changeLang(btn.lang);
  if(location.protocol!=='file:'){
    const url=new URL(location.href);
    url.searchParams.set('lang',lang);
    history.replaceState(null,'',url);
  }
});
function gallery(i){
  imageId=(i+thumbs.length)%thumbs.length;
  const caption=dict.galleryNames[imageId], img=$('figure img');
  img.src=asset(thumbs[imageId]);img.alt=caption;
  $('figcaption span').textContent=count(imageId)+' / '+String(thumbs.length).padStart(2,'0')+'   ·   '+caption;
}
$('#galleryButton').onclick=()=>{gallery(0);$('#gallery').showModal()};
$('#forward').onclick=()=>gallery(imageId+1);$('#back').onclick=()=>gallery(imageId-1);
$('figure img').onclick=$('#forward').onclick;
let start;
$('#gallery').addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true});
$('#gallery').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>44)gallery(imageId-Math.sign(dx))},{passive:true});
const email='pranarta7@gmail.com',topic=$('#topic'),message=$('#message');
function links(){
  const body=encodeURIComponent(message.value),subject=encodeURIComponent('Pranarta · '+topic.selectedOptions[0].textContent);
  $('#wa').href='https://wa.me/34638454719?text='+body;$('#email').href='mailto:'+email+'?subject='+subject+'&body='+body;
}
const drafts={};
const draftKey=()=>lang+topic.value+(topic.value==='live'?choice:'');
message.oninput=()=>{drafts[draftKey()]=message.value;links()};
topic.onchange=()=>{
  const text=topic.value==='live'?dict.sets[choice].request:dict.prefill[topic.value];
  message.value=drafts[draftKey()]??text;links();
};
$('#body .session-open').onclick=()=>{const d=$('#session');d.showModal();d.scrollTop=0;};
$$('[data-book]').forEach(b=>b.onclick=()=>{closeDialog();topic.value=b.dataset.book;topic.onchange();$('#booking').showModal()});
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(email)}
  catch{let range=document.createRange();range.selectNodeContents($('.email span'));let selection=getSelection();selection.removeAllRanges();selection.addRange(range);if(!document.execCommand('copy'))return}
  $('#copy').textContent=dict.copied;setTimeout(()=>$('#copy').textContent=dict.copy,1800)
};
function modelLabel(){
  const text=joined?dict.separate:dict.layers;
  $('#model').setAttribute('aria-pressed',joined);$('.assemble').textContent=text;label($('#model'),text)
}

const model=$('#model');
let assembling;
model.onclick=e=>{if(assembling?.moved&&e.detail){assembling=null;return}joined=!joined;modelLabel()};
model.onpointerdown=e=>{
  if(e.button!==0||reduced.matches)return;
  assembling={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
  model.setPointerCapture(e.pointerId)
};
model.onpointermove=e=>{
  if(reduced.matches||(e.pointerType==='touch'&&!assembling))return;
  const box=model.getBoundingClientRect();
  const x=clamp((e.clientX-box.left)/box.width),y=clamp((e.clientY-box.top)/box.height);
  model.style.setProperty('--mx',(.5-y)*21+'deg');
  model.style.setProperty('--my',(x-.5)*29+'deg');
  if(assembling?.id===e.pointerId&&e.buttons){
    const shift=e.clientX-assembling.x;
    if(Math.abs(shift)>9)assembling.moved=true;
    if(assembling.moved){
      const amount=clamp((joined?0:1)-shift/(box.width*.356));
      assembling.spread=amount;model.style.setProperty('--split',amount);
      model.classList.add('sliding')
    }
  }
};
function releaseModel(e){
  if(e.pointerId!==assembling?.id)return;
  if(e.type==='pointerup'&&assembling.moved)joined=assembling.spread<.5;
  model.style.removeProperty('--split');model.classList.remove('sliding');modelLabel();
  for(const n of ['--mx','--my'])model.style.removeProperty(n);
  const old=assembling;setTimeout(()=>{if(old===assembling)assembling=null},160);
}
model.onpointerup=model.onpointercancel=releaseModel;
model.onpointerleave=()=>{for(const n of ['--mx','--my'])model.style.removeProperty(n)};
const lines=$('.layer.lines svg');
for(let i=0;i<15;i++){
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d','M-5 '+(92+i*3.6)+' C110 '+(72+i*3.5)+', 166 '+(292-i*4)+', 279 '+(185+i*2.7)+' S419 '+(105+i*2.3)+', 490 '+(68+i*4.9));
  path.style.opacity=.16+.72*Math.sin(i/15*Math.PI);lines.append(path)
}
function setChoice(i){
  choice=i;const info=dict.sets[choice];
  $('#concert h2').innerHTML=info.title;$('#concert p').textContent=info.copy;
  $$('#live img').forEach((el,k)=>el.classList.toggle('active',k===choice));
  $$('[data-set]').forEach((el,k)=>{el.setAttribute('aria-pressed',k===choice);el.textContent=dict.sets[k].name});
  updatePlayer()
}
$$('[data-set]').forEach(el=>el.onclick=()=>{
  const playing=!music.paused&&track===dict.sets[choice].track;
  if(choice===+el.dataset.set)return;
  setChoice(+el.dataset.set);
  if(playing)playTrack(dict.sets[choice].track)
});
$('.live-listen').onclick=()=>playTrack(dict.sets[choice].track);
$('#orb').onclick=()=>playTrack(Math.max(track,0));
const tracks=[['Saffron’s Wind','saffrons-wind','1:18'],['Before Visiting','before-visiting','1:10'],['Vacuum Master','vacuum-master','1:20']];
const music=new Audio();music.preload='none';music.volume=.68;
let track=-1, analyser, soundContext,spectrum;
const seek=document.createElement('input');seek.type='range';seek.min=0;seek.max=1000;seek.hidden=true;
function seekTo(v){
  seek.value=v;
  seek.style.setProperty('--played',(+seek.value/10)+'%');
  if(music.duration){
    const seconds=Math.round(music.duration*+seek.value/1000);
    seek.setAttribute('aria-valuetext',Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+' / '+tracks[Math.max(0,track)][2]);
  }
}
const trackBtns=tracks.map(([name,slug,duration],i)=>{
  let b=document.createElement('button');b.innerHTML='<svg viewBox="0 0 24 24"><use href="#play"/></svg>'+name+'<small>'+duration+'</small>';
  b.onclick=()=>playTrack(i);$('.tracks').append(b);return b
});
$('.tracks').append(seek);
[5,10,19,12,24,16,8,14,20,11,5].forEach((v,i)=>{const b=document.createElement('i');b.style.cssText='--bar:'+v+'px;--delay:-'+i*.27+'s';$('#meter').append(b)});
function playTrack(i){
  stopDemo();silence();
  if(!music.paused&&track===i){music.pause();return}
  if(!soundContext&&(location.protocol!=='file:'||window.embedded)&&(window.AudioContext||window.webkitAudioContext)){
    try{
      soundContext=new (window.AudioContext||window.webkitAudioContext)();
      const media=soundContext.createMediaElementSource(music);analyser=soundContext.createAnalyser();
      analyser.fftSize=256;spectrum=new Uint8Array(analyser.frequencyBinCount);media.connect(analyser);analyser.connect(soundContext.destination);
    }catch{analyser=null}
  }
  soundContext?.resume().catch(()=>{});
  if(track!==i){track=i;music.src=asset('audio/'+tracks[i][1]+'.mp3');seekTo(0)}
  music.play().catch(()=>{if(music.error){$('#listentext').textContent='SoundCloud ↗';$('#listen').onclick=()=>window.open('https://soundcloud.com/pranarta','_blank','noopener')}})
}
function updatePlayer(){
  const playing=!music.paused;
  $('#nextTrack').hidden=!playing;
  $('#listen').setAttribute('aria-pressed',playing);
  $('#listentext').textContent=playing?tracks[track][0]:dict.listen;
  label($('#listen'),(playing?dict.stop:dict.listen)+' · '+tracks[Math.max(0,track)][0]);
  trackBtns.forEach((b,i)=>{
    const on=track===i&&playing;b.classList.toggle('on',on);
    b.querySelector('use').setAttribute('href',on?'#pause':'#play');
    label(b,(on?dict.stop:dict.listen)+' · '+tracks[i][0])
  });
  const preview=$('.live-listen'),orb=$('#orb'),which=dict.sets[choice].track;
  const live=playing&&track===which;
  for(const [el,on,i] of [[preview,live,which],[orb,playing,Math.max(0,track)]]){
    el.querySelector('use').setAttribute('href',on?'#pause':'#play');
    el.setAttribute('aria-pressed',on);label(el,(on?dict.pause:dict.listen)+' · '+tracks[i][0])
  }
  preview.querySelector('span').textContent=live?dict.pause:dict.sample;
  seek.hidden=track<0;if(track>=0){trackBtns[track].after(seek);label(seek,tracks[track][0])}
  dirty=true
}
music.onpause=music.onplay=updatePlayer;
music.ontimeupdate=()=>{if(music.duration)seekTo(music.currentTime/music.duration*1000)};
seek.oninput=()=>{if(music.duration){music.currentTime=+seek.value*music.duration/1000;seekTo(seek.value)}};
music.onended=()=>{if(track<2)playTrack(track+1);else{track=-1;updatePlayer()}};
$('#listen').onclick=()=>playTrack(Math.max(0,track));$('#nextTrack').onclick=()=>playTrack((track+1)%3);
const pads=fields.map((f,i)=>{
  let b=document.createElement('button');$('#notes').append(b);b.onclick=e=>{if(e.detail===0)tone(i)};
  b.onpointerdown=e=>{if(e.button===0)startHit(e,i,true)};
  b.onpointermove=e=>moveHit(e);
  b.onpointerup=b.onpointercancel=e=>endHit(e);
  return b
});
function noteName(i,shift=0){
  let n=notes[i]+shift;
  return (lang==='en'?['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B']:['Do','Do♯','Ré','Ré♯','Mi','Fa','Fa♯','Sol','Sol♯','La','La♯','Si'])[n%12].replace(lang==='es'?'é':'~','e')+(Math.floor(n/12)-1)
}
function noteLabels(){
  pads.forEach((b,i)=>{b.textContent=noteName(i);label(b,noteName(i))});
  $('#names').setAttribute('aria-pressed',showingNames);$('#names').textContent=showingNames?dict.hide:dict.names;
  $('#notes').classList.toggle('sr-only',!showingNames)
}
$('#names').onclick=()=>{showingNames=!showingNames;noteLabels();dirty=true};
function tone(i,v=.83,auto=false){
  if(!auto&&timer.length)stopDemo();
  if(!music.paused)music.pause();
  strike(notes[i],v,fields[i].x);scene?.hit(i,v);noteId=i;lastTone=performance.now();
  $('#echo').textContent=noteName(i);
  pads[i].classList.add('playing');clearTimeout(pads[i].release);
  pads[i].release=setTimeout(()=>pads[i].classList.remove('playing'),360);
  dirty=true;
}
function updateDemo(){$('#demo span').textContent=timer.length?dict.enddemo:dict.demo;$('#demo use').setAttribute('href',timer.length?'#pause':'#play')}
function stopDemo(){timer.forEach(clearTimeout);timer=[];silence();updateDemo()}
$('#demo').onclick=()=>{
  if(timer.length)return stopDemo();
  music.pause();
  const phrase=[[0,0,.91],[2,6,.58],[3,7,.64],[4,3,.78],[6,8,.69],[7,2,.61],[8,1,.86],[11,8,.51],[12,0,.83],[14,6,.61],[15,7,.72],[16,8,.74],[18,10,.64],[19,1,.55],[20,12,.71],[22,11,.83],[24,3,.68],[24,0,.87]];
  tone(0,.91,true);
  timer=phrase.slice(1).map(([time,i,v])=>setTimeout(()=>tone(i,v,true),time*247));
  timer.push(setTimeout(()=>{timer=[];updateDemo()},8200));updateDemo()
};
const touches=new Map();
function forceAt(e,i,glide=false){
  const [x,y]=notePoint(i);
  return .93*dynamics(e,i,x,y,scene?scene.diameter():standin.offsetWidth,glide);
}
function startHit(e,i,glide){
  const instant=solo.open;
  if(instant)tone(i,forceAt(e,i));
  const x=e.clientX,y=e.clientY;
  touches.set(e.pointerId,{x,y,lastX:x,lastY:y,i,drag:false,glide,instant});
  e.currentTarget.setPointerCapture(e.pointerId)
}
canvas.onpointerdown=e=>{
  if(e.button!==0||!scene||dialogOpen()!==solo)return;let i=scene.hitTest(e.clientX,e.clientY);if(i<0)return;
  startHit(e,i,showingNames)
};
let hoverAt=0;
function moveHit(e){
  if(dialogOpen()!==solo)return;let {clientX:x,clientY:y}=e,press=touches.get(e.pointerId);
  if(press?.glide){
    let i=scene?scene.hitTest(x,y,true):pads.indexOf(document.elementFromPoint(x,y));
    if(i>=0&&i!==press.i){press.i=i;tone(i,forceAt(e,i,true))}
    return
  }
  if(!scene)return;

  if(press){
    if(Math.hypot(x-press.x,y-press.y)>7)press.drag=true;
    if(press.drag){
      scene.rotate(x-press.lastX,y-press.lastY);press.lastX=x;press.lastY=y;dirty=true;canvas.style.cursor='grabbing'
    }
  }else if(e.pointerType!=='touch'&&performance.now()-hoverAt>48){
    hoverAt=performance.now();const i=scene.hitTest(x,y);scene.hover(i);canvas.style.cursor=i<0?'default':'pointer';
  }
}
canvas.onpointermove=moveHit;
canvas.onpointerleave=()=>scene?.hover(-1);
function endHit(e){
  const p=touches.get(e.pointerId);if(!p)return;
  if(!p.instant&&!p.drag&&e.type!=='pointercancel')tone(p.i);
  if(p.drag)scene?.rest();
  touches.delete(e.pointerId);canvas.style.cursor='pointer'
};
canvas.onpointerup=canvas.onpointercancel=endHit;
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopDemo();music.pause()}else dirty=true});
addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.target.matches('input,textarea,select'))return;
  let k=e.key;
  if(solo.open&&!studio.active()&&!e.repeat){
    let idx=['Space','Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','Digit7','Digit8','Digit9','KeyQ','KeyW','KeyE'].indexOf(e.code);
    if(idx===0&&e.target.closest('button:not(.close),a'))return;
    if(idx>=0){e.preventDefault();tone(idx)}
    return;
  }
  if(dialogOpen()){
    if($('#gallery').open&&['ArrowLeft','ArrowRight'].includes(k))gallery(imageId+(k==='ArrowRight'?1:-1));return
  }
  if(k==='Escape'){hideLang();stopDemo();music.pause();return}
  if(['PageUp','PageDown','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(k)){
    e.preventDefault();if(e.repeat)return;
    go(k==='Home'?0:k==='End'?6:(animating?target:index)+(['PageDown','ArrowDown','ArrowRight'].includes(k)?1:-1))
  }
});
// An unvoiced gesture on the home sculpture steers a single pool of light.
// Vertical touch movement always stays with the browser's native scrolling.
let turning,lastHover=0;
const clearGesture=()=>{turning=null;visual?.rest();stage.style.cursor='';dirty=true};
stage.addEventListener('pointerdown',e=>{
  if(!visual||e.button||e.target.closest('button,a,input')||turning||![0,6].includes(index))return;
  if(!visual.hover(e.clientX,e.clientY,true))return;
  stage.setPointerCapture(e.pointerId);
  turning={id:e.pointerId,x:e.clientX,y:e.clientY};stage.style.cursor='grabbing';dirty=true
});
stage.addEventListener('pointermove',e=>{
  if(!visual)return;
  const x=e.clientX,y=e.clientY;
  if(!reduced.matches&&e.pointerType!=='touch')visual.point(x,y);
  if(turning?.id===e.pointerId){
    visual.rotate(x-turning.x,y-turning.y);turning.x=x;turning.y=y;dirty=true;
  }else if(!turning&&[0,6].includes(index)&&e.pointerType!=='touch'&&performance.now()-lastHover>50){
    lastHover=performance.now();
    stage.style.cursor=visual.hover(x,y)?'grab':'';
  }
});
for(const evt of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(evt,e=>{if(e.pointerId===turning?.id)clearGesture()});
stage.addEventListener('pointerleave',()=>{visual?.leave();stage.style.cursor=''});
const photos=$$('.picture'),fallback=$('#fallback'),echo=$('#echo');
let standin;
function flatHint(){return {fr:'Touchez les notes pour entendre le métal résonner. Composez une mélodie avec les treize notes du handpan.',en:'Tap a note to hear it ring. Play a melody across all thirteen tone fields.',es:'Toca una nota para escucharla. Crea una melodía con las trece notas del handpan.'}[lang]}
function flatInstrument(){
  scene=null;
  document.body.classList.add('flat-player');standin=$('#imprint');
  standin.onload=()=>{dirty=true};showingNames=true;noteLabels();dirty=true;$('#names').hidden=true;$('#pan p').textContent=flatHint();
  if(studio.active())studio.resize();
}
function createPlayer(){
  preloadPan();
  if(scene||standin)return;
  try{scene=createInstrument(canvas)}catch{flatInstrument()}
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();flatInstrument()});
function returnToPage(){
  if(!solo.open&&!studio.active()){
    if(location.hash==='#studio'||location.hash==='#solo'){
      try{history.replaceState(null,'',location.pathname+location.search+'#musique')}catch{}
    }
    scrollStart=s;lastScroll=0;
    window.scrollTo(0,s*step());
  }
  dirty=true;written=-1;layout()
}
const studio=prepareStudio({canvas,scene:()=>scene,noteName,onLeave:returnToPage});
function suspendVisit(){
  stopDemo();music.pause();hideLang();clearTimeout(snap);
  animating=directMassage=false;held=false;touches.clear();clearGesture();
  s=aimed=target=scrollStart=Math.round(s);
  ui(s);window.scrollTo(0,s*step());createPlayer()
}
function enterStudio(){
  if(studio.active())return;
  suspendVisit();studio.open(lang);
}
function enterSolo(){
  if(solo.open||studio.active())return;
  suspendVisit();solo.showModal();scene?.studio(false);dirty=true;layout();
}
solo.addEventListener('close',()=>{
  stopDemo();touches.clear();scene?.reset();noteId=-1;echo.style.opacity=0;
  returnToPage();
});

$$('#openStudio,[data-studio]').forEach(b=>b.onclick=enterStudio);
function layout(){
  w=stage.clientWidth;h=stage.clientHeight;small=w/h<=1.01;
  if(studio.active()){studio.resize();return}
  if(solo.open)scene?.size();
  else visual?.size();
  dirty=true;written=-1;
  if(!held&&!animating&&!dialogOpen()&&Math.abs(aimed-Math.round(aimed))<.007)
    window.scrollTo(0,Math.round(aimed)*step());
}
function notePoint(i){
  if(scene)return scene.project(i);
  const rect=standin.getBoundingClientRect(),f=fields[i];
  return [rect.x+rect.width*(.5+f.x*.48),rect.y+rect.height*(.5-f.y*.48)]
}
function ui(p){
  let k=Math.round(p);
  if(deferred.size&&p>.02)preparePictures(Math.ceil(p));
  if(k!==index)active(k);
  stage.style.setProperty('--fraction',(p+1)/7);
  const flat=reduced.matches||!visual;
  for(let i=0;i<7;i++){
    let node=chapters[i],delta=p-i,t=Math.abs(delta);
    let alpha=flat?+(k===i):1-smooth(i===0?.025:.135,i===0?.33:i===1?.362:.48,t);
    if(directMassage&&i===1)alpha=0;
    node.style.opacity=alpha;
    node.style.visibility=alpha>.001?'visible':'hidden';
    let a=delta*delta*92;
    node.style.transform=flat||alpha===0?'none':'perspective(1000px) translate3d(0,'+ (-delta*105)+'px,'+(i===0?delta*375:delta*a*8)+'px) rotateY('+(delta*a*.68)+'deg)';
  }
  const fade=(a,b,c,d)=>smooth(a,b,p)*(1-smooth(c,d,p));
  const live=directMassage?0:fade(.189,.546,1.34,1.72);
  const touch=fade(directMassage?.168:1.32,directMassage?.56:1.758,2.25,2.746);
  const about=fade(3.35,3.795,4.14,4.734);
  photos.forEach((photo,i)=>{
    const d=p-[1,2,4][i];
    const a=flat?+(k===[1,2,4][i]):[live,touch,about][i];
    photo.style.opacity=a;photo.style.visibility=a>.001?'visible':'hidden';
    if(a>.001){
      const offset=directMassage&&i===1?(p-2)*.34:d;
      photo.style.setProperty('--scale',flat?'1':1.002+Math.min(.69,Math.abs(offset))*.369);
      photo.style.setProperty('--translation',flat?'0%':offset*(i===0?-5:5)+'%');
    }
  });
  // A directly opened photo scene can precede the first transparent WebGL frame.
  vista.style.visibility=photos.some(photo=>photo.style.opacity==='1')?'hidden':'';
  const sound=flat?+(k===3):fade(2.23,2.74,3.31,3.91);
  $('#stageMusic').style.opacity=sound;
  $('#evening').style.opacity=!visual&&k===6?1:0;
  fallback.style.opacity=visual?1:+(k===0);
  $('#mistPoster').hidden=k!==0;
  const pr=clamp((p-4.52)*2.65);
  $('#model').style.transform=flat||pr>=1?'none':'scale('+(pr*.84+.16)+') rotateY('+((1-pr)*-55)+'deg) rotateZ('+((1-pr)*-13)+'deg)';
  written=p;
}
let lastFrame=performance.now(),level=0,previousFrame=0;
function frame(now){
  requestAnimationFrame(frame);
  if(document.hidden||studio.active())return;
  const delta=Math.abs(s-aimed);
  if(!dirty&&delta<.00001&&(noteId<0||now-lastTone>2300)){
    if(reduced.matches||dialogOpen()&&!solo.open)return;
    if(!solo.open&&(!visual||[1,2,4].includes(s)))return;
    if(now-previousFrame<1000/(small?30:60)-1)return
  }
  previousFrame=now;
  let dt=Math.min(.09,(now-lastFrame)*.001);lastFrame=now;
  if(solo.open){
    scene?.render(1,clock,dt,reduced.matches);
    pads.forEach((b,i)=>{const [x,y]=notePoint(i);b.style.left=x+'px';b.style.top=y+'px'});
    if(noteId>=0){
      const elapsed=(now-lastTone)*.001;
      const [x,y]=notePoint(noteId);
      echo.style.left=x+'px';echo.style.top=y-27-38*elapsed+'px';
      echo.style.opacity=showingNames?0:1-smooth(.09,.98,elapsed);
      if(elapsed>1){noteId=-1;echo.style.left=echo.style.top='0px'}
    }
    dirty=false;return;
  }
  let rate=8.5;
  if(!reduced.matches)clock+=dt;
  if(reduced.matches||!visual){s=aimed;animating=false;directMassage=false}
  else if(animating){
    const x=clamp((now-animationStart)/animationTime);
    s=animationFrom+(target-animationFrom)*x*x*(3-2*x);
    if(x>=1||Math.abs(target-s)<.00001){s=target;animating=false;directMassage=false}
  }else if(delta<.001){s=aimed}
  else {
    let move=(aimed-s)*(1-Math.exp(-rate*dt));
    s+=Math.sign(move)*Math.min(Math.abs(move),dt*4.25);
  }
  let p=reduced.matches||!visual?Math.round(s):s;
  if(written!==p||dirty)ui(p);
  if(analyser&&!music.paused){
    analyser.getByteFrequencyData(spectrum);
    let amp=0;for(let i=1;i<37;i++)amp+=spectrum[i];level+=(amp/(36*205)-level)*.22
  }else level*=.91;
  visual?.render(p,clock,dt,reduced.matches,level,track,!music.paused&&!reduced.matches?spectrum:null);
  dirty=false;
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
const requestedLanguage=new URL(location.href).searchParams.get('lang');
const browserLanguage=navigator.language.slice(0,2);
const preferred=['fr','es'].includes(browserLanguage)?browserLanguage:'en';
changeLang([requestedLanguage,location.pathname.slice(1),window.embedded?'fr':preferred].find(code=>['fr','en','es'].includes(code)));

function flatView(){
  visual=null;document.body.classList.add('no-gl');vista.classList.remove('loaded');
  dirty=true;written=-1
}
function startJourney(){
  try{
    visual=createJourney(vista,asset,()=>{dirty=true});
    visual.choose(1);
    document.body.classList.remove('no-gl')
  }catch(error){console.warn('2D',error.message);flatView()}
}
startJourney();
vista.addEventListener('webglcontextlost',e=>{e.preventDefault();flatView()});
vista.addEventListener('webglcontextrestored',()=>{startJourney();layout()});
layout();addEventListener('resize',layout);
function deepLink(){
  const hash=location.hash.toLowerCase();
  if(hash==='#handpan'){location.replace($('.play-pan').href);return}
  const to={'#concerts':1,'#massage':2,'#musique':3,'#music':3,'#studio':3,'#solo':3,'#tom':4,'#design':5,'#web':5,'#contact':6};
  if(!Object.hasOwn(to,hash))return;
  s=aimed=target=scrollStart=to[hash];animating=directMassage=false;dirty=true;
  window.scrollTo(0,s*step());ui(s);
  if(hash==='#solo')enterSolo();
  if(hash==='#studio')enterStudio()
}
deepLink();addEventListener('hashchange',deepLink);
reduced.addEventListener('change',()=>{dirty=true;written=-1});
requestAnimationFrame(frame);
