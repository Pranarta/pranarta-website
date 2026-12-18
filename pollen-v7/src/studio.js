import {normalize,hit,toggle,grid,STEP,BAR,PADS,LIMIT,loopBars} from './loops.js';
import {preloadStudio,phrase,order,renderWav,createPlayer} from './ensemble.js';
import {studioWords} from './studio-words.js';
import {notes,fields,dynamics} from './metal.js';

const keyStore='pranarta.studio.v4.13';
const shortcuts=['Space','Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','Digit7','Digit8','Digit9','KeyQ','KeyW','KeyE'];
const $=q=>document.querySelector(q);
const aria=(el,name)=>{el.setAttribute('aria-label',name);el.title=name};
const button=cls=>{const el=document.createElement('button');el.className=cls;return el};
const press=(b,active)=>b.setAttribute('aria-pressed',String(!!active));
const copy=x=>JSON.parse(JSON.stringify(x));
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const fmt=x=>String(x).padStart(2,'0');
const normalizeBeat=n=>Math.round(1000*n)/1000;

export function demoSong(){
  const s=normalize({bpm:86,bars:[4]});
  // A four-bar answer between hammered metal and felt. Interval placements
  // are in eighth notes. Small offsets soften the unison attacks.
  const part=(n,hits)=>{for(const [at,key] of hits){
    const id=Math.round(at*STEP)*PADS+key;
    s.tracks[n].push(id);
    const strong=at%4<.29;
    s.levels[n][id]=[strong?1.06:at%1>.23?.73:.89,strong?.71:.6,strong?.8:.71,strong?.79:.74][n];
  }};
  part(0,[[0,0],[1.04,6],[1.98,3],[3.5,8],[4,2],[5.49,3],[7,6],[8,5],[9.52,4],[10,3],[11,2],[12.52,9],[14.08,2],[15.48,3],
    [16,0],[17.04,6],[19.02,3],[20,1],[21.5,8],[22,2],[23.53,3],[24,6],[25,8],[26.5,1],[28,7],[29.5,6],[31,8]]);
  part(1,[[4.04,0],[4.12,6],[6,3],[8.02,5],[8.11,3],[10.49,10],[14.5,9],[16.02,4],[16.12,2],[20.03,3],[22.5,1],[24.05,6],[24.14,8],[27.52,7]]);
  part(2,[[8.18,3],[12.08,4],[16.12,4],[20.04,2],[24.17,8],[28.13,7]]);
  part(3,[[12.32,5],[13.46,6],[14.44,4],[18.54,2],[19.65,8],[20.6,3],[26,6],[28.56,7]]);
  return normalize(s);
}

export function prepareStudio({canvas,scene,noteName,onLeave}){
  const root=$('#studio'),wheel=$('#wheel'),keys=$('#keys'),editor=$('#editor'),deck=$('#deck');
  const player=createPlayer(onClock);
  let dict=studioWords.fr,part=0,measure=0,recording=false,armed=false,snap=true,editing=false;
  let song=normalize(),noteTimer=0,takeStart=0,lastPosition=0,retire=0,raf=0,stamp=0,upload=false;
  const history=[],fingers=new Map(),home=canvas.parentElement,after=canvas.nextSibling;
  const counter=$('#hintStudio');
  try{
    let saved=JSON.parse(localStorage.getItem(keyStore));
    if(saved?.format===1){song=normalize(saved.song);snap=saved.snap!==false}
  }catch{}
  const bars=()=>loopBars(song);
  const localSave=()=>{
    try{localStorage.setItem(keyStore,JSON.stringify({format:1,song,snap}))}catch{}
  };
  const blank=()=>!song.beat&&!song.tracks.some(a=>a.length);
  const status=()=> armed?dict.armed:recording?dict.rolling:editing?dict.edit:blank()?dict.ready:
    !phrase(song).length?(song.muted.some((m,i)=>m&&song.tracks[i].length)?dict.unheard:dict.beyond):
    song.tracks.every(a=>a.length)?dict.all:dict.more;
  function notify(message){
    clearTimeout(noteTimer);counter.textContent=message||status();
    if(message)noteTimer=setTimeout(()=>{counter.textContent=status()},3100);
  }
  function remember(){
    history.push(copy(song));if(history.length>60)history.shift();
  }
  function change(action,{back=true,reset=false}={}){
    endTake();
    if(back)remember();
    if(reset)player.stop();
    action();
    if(blank())player.stop();
    player.update(song);
    refresh();
  }
  const names=i=>noteName(i,part===3?12:0);
  const rowViews=[0,1,2,3].map(id=>{
    const row=document.createElement('div'),select=button('instrument'),mute=button('mute');
    row.className='track-row';row.dataset.voice=id;
    select.innerHTML='<span class="album"></span><span class="instrument-name"></span><span class="score" aria-hidden="true"><i></i></span>';
    mute.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9h3l5-4v14l-5-4H4z"/><path class="audible" d="M15.5 9c2.2 1.65 2.2 4.35 0 6M18 5.5c4.8 3.4 4.8 9.6 0 13"/><path class="quiet" d="M16 9l5 6m-5 0 5-6"/></svg>';
    select.onclick=()=>{
      if(part!==id){
        endTake();fingers.clear();part=id;wheel.dataset.instrument=id;
        plateLayout();refresh();
      }
    };
    mute.onclick=()=>change(()=>{song.muted[id]=!song.muted[id];if(song.muted[id])player.silenceTrack(id)});
    row.append(select,mute);$('#parts').append(row);
    return {row,select,mute,name:select.querySelector('.instrument-name'),score:select.querySelector('.score i')};
  });
  const pads=notes.map((n,i)=>{
    const el=button('disc-key');
    el.dataset.key=i;
    el.innerHTML='<span></span>';
    el.onclick=e=>{if(e.detail===0)play(i)};
    keys.append(el);
    return el;
  });
  const groups=[];
  for(let n=0;n<12;n++){
    const trace=document.createElement('i');
    trace.style.setProperty('--deg',n*30+'deg');$('.traces').append(trace);groups.push(trace);
  }
  function renderMetal(force){
    if(!root.open||part!==0||editing||!scene())return;
    if(force)scene().studio(true);
    const t=performance.now();
    const dt=clamp((t-stamp)/1000,.002,.07);stamp=t;
    scene().render(1,t/1000,dt,true,0);
    if(force)pads.forEach((pad,i)=>{
      const [x,y]=scene().project(i);
      pad.style.left=x/canvas.clientWidth*100+'%';pad.style.top=y/canvas.clientHeight*100+'%';
    });
    if(retire>t&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>renderMetal(false));
    }
  }
  const hold=new Map();
  function light(index,key,v=1){
    const row=rowViews[index];
    if(!row)return;
    const run=el=>{
      el.classList.add('sounding');clearTimeout(hold.get(el));
      hold.set(el,setTimeout(()=>el.classList.remove('sounding'),index<2?370:590));
    };
    run(row.row);
    if(index!==part)return;
    run(pads[key]);
    if(part===0&&scene()&&!editing&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      scene().hit(key,v);retire=performance.now()+1150;
      cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>renderMetal(false));
    }
    else if(part&&key)run(groups[order.indexOf(key)-1]);
  }
  function plateLayout(){
    wheel.dataset.instrument=part;
    wheel.classList.toggle('still',!scene());
    pads.forEach((pad,i)=>{
      let x=.5,y=.5;
      if(part&&i){
        const angle=(order.indexOf(i)-1)*Math.PI/6;
        x+=Math.sin(angle)*.378;y-=Math.cos(angle)*.378;
      }else if(!part){
        const f=fields[i];x+=f.x*.502;y-=f.y*.502;
      }
      pad.style.left=x*100+'%';pad.style.top=y*100+'%';
      pad.querySelector('span').textContent=names(i);
      aria(pad,dict.tap+' · '+names(i));
      pad.classList.toggle('accidental',names(i).includes('♯'));
    });
    renderMetal(true);
  }
  function over(e,press=false){
    const rect=wheel.getBoundingClientRect();
    let x=e.clientX-rect.x,y=e.clientY-rect.y;
    if(Math.hypot(x-rect.width*.5,y-rect.height*.5)>rect.width*.501)return -1;
    if(!part&&scene())return scene().hitTest(x,y,!press);
    if(part&&Math.hypot(x-rect.width*.5,y-rect.height*.5)<rect.width*.236)return 0;
    let best=press?Infinity:rect.width*.11,index=-1;
    pads.forEach((b,k)=>{
      const dist=Math.hypot(x-parseFloat(b.style.left)*rect.width/100,y-parseFloat(b.style.top)*rect.height/100);
      if(dist<best){best=dist;index=k}
    });
    return index;
  }
  function strikePad(e,key,glide=false){
    const pad=pads[key].getBoundingClientRect();
    play(key,dynamics(e,key,pad.x+pad.width*.5,pad.y+pad.height*.5,wheel.clientWidth,glide));
  }
  wheel.onpointerdown=e=>{
    if(e.button!==0)return;
    const btn=e.target.closest('button');
    const k=btn?Number(btn.dataset.key):over(e,true);
    if(k<0)return;
    wheel.setPointerCapture(e.pointerId);fingers.set(e.pointerId,k);strikePad(e,k);
  };
  wheel.onpointermove=e=>{
    if(!fingers.has(e.pointerId))return;
    const k=over(e);
    if(k>=0&&fingers.get(e.pointerId)!==k){fingers.set(e.pointerId,k);strikePad(e,k,true)}
  };
  wheel.onpointerup=wheel.onpointercancel=wheel.onlostpointercapture=e=>fingers.delete(e.pointerId);
  wheel.oncontextmenu=e=>e.preventDefault();

  function play(key,v=1){
    if(!player.playSingle(part,key,v))return notify(dict.noAudio);
    light(part,key,v);
    if(!recording)return;
    const first=armed;
    if(armed){
      armed=false;
      player.start(song);takeStart=0;
    }
    const previous=song.tracks[part];
    if(previous.length===LIMIT){endTake();notify(dict.full);return}
    const now=first?0:player.phase()*BAR*bars();
    const next=hit(previous,now,key,snap,bars());
    if(next.length===previous.length)return;
    if(!took){
      remember();took=true;
      if(song.muted[part])song.muted[part]=false;
    }
    song.tracks[part]=next;
    const event=next.find(v=>!previous.includes(v));
    song.levels[part][event]=v;
    player.record(song,part,event);
    refresh();
  }
  let took=false;
  function endTake(){
    if(!recording)return;
    armed=recording=false;localSave();refresh();
  }
  function record(){
    if(recording){endTake();return}
    if(!player.unlock()){notify(dict.noAudio);return}
    if(editing)editMode(false);
    armed=!player.playing();recording=true;took=false;
    if(!armed)takeStart=player.elapsed();
    if(armed&&!blank()){
      armed=false;takeStart=0;
      player.start(song);
    }
    refresh()
  }
  function onClock(phase,beats,step){
    lastPosition=phase;
    deck.style.setProperty('--position',(phase*100)+'%');
    for(const {track,key,v} of beats)light(track,key,v);
    if(step&&editing){
      const column=Math.floor(phase*8*bars())-measure*8;
      for(let j=0;j<8;j++){
        const match=column===j&&player.playing();
        if(columns[j]?.classList.contains('playing')!==match)columns[j]?.classList.toggle('playing',match);
      }
    }
    if(recording&&!armed&&player.elapsed()-takeStart>=1)endTake();
  }
  function transport(){
    if(player.playing()||armed){
      endTake();player.stop(false);refresh();return;
    }
    if(!player.unlock())return notify(dict.noAudio);
    if(blank()){
      remember();song=demoSong();measure=0;lastPosition=0;
    }
    if(!phrase(song).length){notify();return}
    player.start(song,lastPosition!==0);
    refresh();
  }
  function renderRows(){
    rowViews.forEach(({row,select,name,mute,score},id)=>{
      press(select,id===part);press(mute,song.muted[id]);
      name.textContent=dict.names[id];
      aria(mute,(song.muted[id]?dict.unmute:dict.mute)+' · '+dict.names[id]);
      row.classList.toggle('selected',part===id);
      row.classList.toggle('muted',song.muted[id]);
      score.replaceChildren();
      for(const note of song.tracks[id]){
        if(note>=PADS*bars()*BAR)continue;
        const mark=document.createElement('b');
        mark.style.opacity=.32+.68*(song.levels[id][note]??1);
        mark.style.setProperty('--n',Math.floor(note/PADS)*100/(BAR*bars())+'%');
        mark.style.top=(10+(12-order.indexOf(note%PADS))*6.5)+'%';
        score.append(mark);
      }
    });
    deck.style.setProperty('--divisions',bars()*4);
  }
  const columns=[];
  function makeGrid(){
    const roll=$('#roll');
    const labels=document.createElement('div');labels.className='names column';
    labels.innerHTML='<small></small>'+order.map(()=>'<span></span>').join('');
    roll.append(labels);
    for(let j=0;j<8;j++){
      const column=document.createElement('div');
      column.className='column column-btn';column.innerHTML='<small>'+(j%2?'·':1+j/2)+'</small>';
      columns.push(column);
      [...order].reverse().forEach(k=>{
        const el=button('cell');el.dataset.pitch=k;
        el.onclick=()=>{
          const step=j+8*measure;
          const before=song.tracks[part],after=toggle(before,step,k,bars());
          if(after.length===before.length){notify(dict.full);return}
          change(()=>{
            for(const hit of before)if(!after.includes(hit))delete song.levels[part][hit];
            song.tracks[part]=after;song.muted[part]=false;
          });
          if(after.length>before.length){player.playSingle(part,k);light(part,k)}
        };
        column.append(el);
      });
      roll.append(column);
    }
  }
  function renderGrid(){
    measure=Math.min(bars()-1,measure);
    const masks=grid(song.tracks[part],bars());
    $('#whichBar').textContent=dict.bar+' '+fmt(measure+1)+' / '+fmt(bars());
    $('#prevBar').disabled=$('#nextBar').disabled=bars()===1;
    const labels=$('#roll .names').children;
    for(let j=0;j<8;j++){
      const col=columns[j];const n=j+8*measure;
      [...order].reverse().forEach((key,i)=>{
        const el=col.children[i+1];
        if(!j)labels[i+1].textContent=names(key);
        press(el,!!(masks[n]&(1<<key)));
        aria(el,names(key)+' · '+dict.beatWord+' '+normalizeBeat(1+j/2));
      });
    }
  }
  function editMode(on){
    endTake();editing=on;
    editor.hidden=!on;$('#playArea').hidden=on;press($('#editMode'),on);
    $('#editMode span').textContent=on?dict.keys:dict.grid;
    if(on){measure=Math.floor(lastPosition*bars());renderGrid()}else plateLayout();
    notify()
  }
  function refresh(){
    const playing=player.playing(),exists=!blank(),canHear=phrase(song).length>0;
    $('#partName').textContent=dict.names[part];
    $('#run span').textContent=playing||armed?dict.pause:exists?dict.play:dict.demo;
    $('#run use').setAttribute('href',playing||armed?'#pause':'#play');
    press($('#run'),playing||armed);press($('#record'),recording);
    $('#record span').textContent=recording?dict.end:dict.record;
    $('#undo').disabled=!history.length;
    $('#saveWav').disabled=!canHear||recording||upload;
    $('#erase').disabled=!exists;
    $('#clearTrack').disabled=!song.tracks[part].length;
    press($('#snap'),snap);
    root.classList.toggle('is-playing',playing);
    root.classList.toggle('is-recording',recording);
    if(document.activeElement!==$('#tempo'))$('#tempo').value=song.bpm;
    $('#duration').value=bars();$('#beat').value=song.beat;
    renderRows();if(editing)renderGrid();
    notify();localSave();
  }
  function changeBpm(n){
    const val=clamp(Math.round(Number(n)||song.bpm),50,160);
    if(val!==song.bpm)change(()=>{song.bpm=val},{back:true});
    $('#tempo').value=val;
  }
  $('#record').onclick=record;
  $('#run').onclick=transport;
  $('#undo').onclick=()=>{if(history.length)change(()=>{song=history.pop()},{back:false,reset:true})};
  $('#clearTrack').onclick=()=>change(()=>{song.tracks[part]=[];song.levels[part]={};player.silenceTrack(part)});
  $('#erase').onclick=()=>change(()=>{song=normalize({bpm:song.bpm,bars:song.bars});measure=0},{reset:true});
  $('#tempoUp').onclick=()=>changeBpm(song.bpm+1);
  $('#tempoDown').onclick=()=>changeBpm(song.bpm-1);
  $('#tempo').onchange=e=>changeBpm(e.target.value);
  $('#tempo').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
  $('#duration').onchange=e=>change(()=>{song.bars.fill(+e.target.value);measure=0});
  $('#beat').onchange=e=>change(()=>{song.beat=+e.target.value});
  $('#snap').onclick=()=>{snap=!snap;press($('#snap'),snap);localSave()};
  $('#editMode').onclick=()=>editMode(!editing);
  $('#prevBar').onclick=()=>{measure=(measure+bars()-1)%bars();renderGrid()};
  $('#nextBar').onclick=()=>{measure=(measure+1)%bars();renderGrid()};
  $('#saveWav').onclick=async()=>{
    if(!phrase(song).length||upload)return;
    const mix=copy(song);
    upload=true;$('#saveWav').disabled=true;
    try{
      await preloadStudio();
      const out=renderWav(mix);
      const a=document.createElement('a');
      a.href=URL.createObjectURL(out);a.download='Pranarta-'+mix.bpm+'bpm.wav';
      root.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),60000);notify(dict.saved);
    }catch{notify(dict.failed)}
    finally{upload=false;$('#saveWav').disabled=!phrase(song).length||recording}
  };
  root.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,select')||e.repeat)return;
    const k=shortcuts.indexOf(e.code);
    if(k<0)return;
    if(k===0&&e.target.matches('button:focus-visible') && !e.target.matches('.close'))return;
    e.preventDefault();play(k);
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&root.open){endTake();player.stop(false);refresh()}
  });
  function populate(){
    for(const node of root.querySelectorAll('[data-s]'))node.textContent=dict[node.dataset.s];
    for(const node of root.querySelectorAll('[data-title]'))aria(node,dict[node.dataset.title]);
    $('#keyboardHint').textContent=dict.keyHint;
    $('#duration').replaceChildren(...[1,2,4,8].map(n=>new Option(n+' '+(n===1?dict.bar:dict.bars).toLowerCase(),String(n))));
    $('#beat').replaceChildren(...dict.beat.map((s,i)=>new Option(s,String(i))));
  }
  makeGrid();
  root.addEventListener('close',()=>{
    endTake();player.stop();fingers.clear();cancelAnimationFrame(raf);
    home.insertBefore(canvas,after);scene()?.studio(false);onLeave();localSave();
  });
  function open(lang){
    if(root.open)return;
    dict=studioWords[lang]||studioWords.fr;
    root.showModal();root.scrollTop=0;$('#studioPan').append(canvas);
    populate();editMode(false);refresh();
    preloadStudio();
    requestAnimationFrame(()=>{if(root.open){plateLayout();root.focus({preventScroll:true})}});
  }
  return {open,active:()=>root.open,resize:()=>{if(root.open)requestAnimationFrame(plateLayout)}};
}
