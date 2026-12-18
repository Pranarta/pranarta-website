import {barsFor,loopBars} from './handpan-loops.js?v=207'
// Modal stays under the game root when the stage enters fullscreen.
const style = `
dialog.hp-gallery {
  --ink:#202726;--sea:#126962;--dim:#595f5a;--line:#deded4;
  color:var(--ink);background:#faf9f4;border:1px solid #fff9;border-radius:26px;
  padding:0;width:min(696px,96vw);max-width:calc(100vw - 12px);
  max-height:min(810px,94dvh);margin:auto;box-shadow:0 24px 96px #021d3370;
  text-align:left;font:inherit;line-height:1.35;overflow:hidden;
}
dialog.hp-gallery[open]{display:flex;flex-direction:column}
dialog.hp-gallery::backdrop{background:#071720a6;backdrop-filter:blur(6px)}
.hp-gallery *{box-sizing:border-box;min-width:0}
.hp-gallery [hidden]{display:none!important}
.hp-gallery :is(p,h2,h3){margin:0;line-height:1.35;overflow-wrap:anywhere}
.hp-gallery .hg-head,.hp-gallery .hg-nav,.hp-gallery .hg-foot,.hp-gallery .hg-line,.hp-gallery .hg-actions{
  display:flex;align-items:center;gap:10px
}
.hp-gallery .hg-head,.hp-gallery .hg-foot{flex:none;padding:17px 22px}
.hp-gallery .hg-head{gap:14px;padding-bottom:10px}
.hp-gallery h2{flex:1;font-size:clamp(20px,4vw,27px);line-height:1.1;letter-spacing:-.03em}
.hp-gallery .hg-disc{flex:none;width:43px;aspect-ratio:1;border-radius:50%;
  background:radial-gradient(circle,#fff6da 5%,#ea6d44 6% 23%,transparent 24%),
  repeating-radial-gradient(circle,#082d3526 0 1px,transparent 1px 3px),
  conic-gradient(#103344,#87dbba,#1c6863,#06263a,#4c918d,#103344);box-shadow:0 3px 4px #0829381c}
.hp-gallery svg{display:block;flex:none}
.hp-gallery button{
  display:inline-flex;align-items:center;justify-content:center;flex:none;gap:7px;
  margin:0;padding:10px 17px;min-height:44px;border:0;border-radius:30px;cursor:pointer;
  font:inherit;font-weight:690;font-size:.95rem;line-height:1.2;color:var(--ink);
  background:#eaeae3;touch-action:manipulation;user-select:none;transition:background .16s,box-shadow .16s
}
.hp-gallery button.hg-icon{height:44px;width:44px;padding:0;color:var(--dim);background:transparent}
.hp-gallery button.hg-icon.hg-close{background:#eeeee7;color:var(--ink)}
.hp-gallery button.hg-main{background:var(--sea);color:white}
.hp-gallery button.hg-danger{background:#ab301d;color:white}
.hp-gallery button.hg-play{background:#daeee6;color:#10534e;height:48px;width:48px}
.hp-gallery button.hg-play[aria-pressed=true]{color:white;background:var(--sea)}
.hp-gallery button.hg-remove{color:#a6442e}
.hp-gallery button:disabled{opacity:.55;cursor:default}
.hp-gallery :focus-visible{outline:3px solid #007b9f;outline-offset:2px}
@media(hover:hover){
  .hp-gallery button:not(:disabled):hover{box-shadow:inset 0 0 0 2px #15756866}
  .hp-gallery button.hg-icon:not(.hg-play):hover{background:#f1f0e9}
  .hp-gallery .hg-main:hover{background:#124d49}
}
.hp-gallery .hg-nav{padding:0 20px 10px;gap:4px;flex:none;border-bottom:1px solid var(--line)}
.hp-gallery .hg-nav button:not(.hg-icon){font-size:.92rem;padding:8px 16px;color:var(--dim);background:transparent}
.hp-gallery .hg-nav button[aria-pressed=true]{background:var(--ink);color:white}
.hp-gallery .hg-nav .hg-icon{margin-left:auto}
.hp-gallery .hg-nav strong{padding-left:6px;color:var(--dim);font-size:.95rem}
.hp-gallery .hg-body{padding:0 18px;min-height:0;overflow:auto;overscroll-behavior:contain}
.hp-gallery .hg-note{display:flex;gap:10px;align-items:center;justify-content:space-between;
  padding:12px 14px;margin:12px 0 4px;border-radius:14px;background:#d9efe8;color:#115349;font-size:.95rem}
.hp-gallery .hg-note:empty{display:none}
.hp-gallery .hg-note.hg-err{background:#ffe5d9;color:#882b13}
.hp-gallery .hg-entry{display:grid;grid-template-columns:auto minmax(0,1fr) 135px 88px;
  align-items:center;gap:15px;margin-block:7px;padding:14px 10px;border:1px solid transparent;
  border-radius:17px;background:#fff;box-shadow:0 2px 3px #25342b08;scroll-margin:10px}
.hp-gallery .hg-entry.hg-focus{border-color:#86c0ae}
.hp-gallery .hg-list .hg-entry.hg-demo{grid-template-columns:auto minmax(0,1fr) 28%;background:linear-gradient(105deg,#fff,#eaf5f2)}
.hp-gallery .hg-list .hg-demo.hg-playing{background:#d7f4e8}
.hp-gallery .hg-list .hg-demo .hg-score{grid-area:auto;max-width:none}
.hp-gallery .hg-list .hg-samples{padding:10px 6px 2px;color:var(--dim);font-size:.96rem}
.hp-gallery .hg-entry.hg-playing{background:#edf9f3;border-color:var(--sea)}
.hp-gallery .hg-line{flex-wrap:wrap;gap:4px 10px}
.hp-gallery .hg-line bdi{font-size:1.08rem;font-weight:750;line-height:1.15;overflow-wrap:anywhere}
.hp-gallery .hg-bpm{font-variant-numeric:tabular-nums;font-weight:650;font-size:.81rem;color:var(--sea)}
.hp-gallery .hg-instruments{margin-top:5px;font-size:.91rem;color:var(--dim)}
.hp-gallery .hg-actions{gap:0}
.hp-gallery .hg-confirm .hg-actions{justify-content:flex-end}
.hp-gallery .hg-score{position:relative;overflow:hidden;border-radius:6px}
.hp-gallery .hg-score svg{width:100%;height:auto}
.hp-gallery .hg-playing .hg-score::after{content:'';position:absolute;inset:0;
  border-left:2px solid #083731;background:linear-gradient(90deg,#15776c23,transparent 18%);
  animation:hg-playhead var(--hg-loop) linear infinite}
@keyframes hg-playhead{to{transform:translateX(100%)}}
@media(prefers-reduced-motion:reduce){.hp-gallery .hg-playing .hg-score::after{display:none}}
.hp-gallery .hg-empty{padding:32px 12px 40px;text-align:center;display:grid;justify-items:center;gap:7px}
.hp-gallery .hg-empty svg{width:38px;height:38px;color:var(--sea);margin-bottom:4px}
.hp-gallery .hg-empty p,.hp-gallery .hg-foot p{color:var(--dim);font-size:.93rem}
.hp-gallery .hg-foot{justify-content:space-between;border-top:1px solid var(--line);gap:12px;background:#f2f1e9}
.hp-gallery .hg-confirm{padding:14px 8px 24px}
.hp-gallery .hg-confirm h3,.hp-gallery .hg-empty h3{font-size:1.18rem;letter-spacing:-.02em}
.hp-gallery .hg-confirm .hg-explain{margin:14px 0;color:#3b4241}
.hp-gallery .hg-confirm .hg-actions{gap:10px;flex-wrap:wrap}
.hp-gallery .hg-confirm .hg-entry{grid-template-columns:1fr 160px;padding:16px;margin-block:15px}
.hp-gallery .hg-confirm .hg-audition{grid-template-columns:auto minmax(0,1fr) 30%}
@media(max-width:600px){
  dialog.hp-gallery{border-radius:20px;max-height:calc(100dvh - 16px)}
  .hp-gallery .hg-head,.hp-gallery .hg-foot{padding:12px 14px;gap:9px}
  .hp-gallery .hg-head{padding-bottom:7px}
  .hp-gallery .hg-nav{padding:0 10px 7px;gap:3px}
  .hp-gallery .hg-nav button:not(.hg-icon){font-size:14px;padding-inline:12px}
  .hp-gallery .hg-body{padding:0 9px}
  .hp-gallery .hg-entry{grid-template-columns:auto minmax(0,1fr) auto;gap:6px 10px;padding:11px 8px 10px}
  .hp-gallery .hg-entry .hg-score{grid-row:2;grid-column:2 / -1;max-width:166px}
  .hp-gallery .hg-entry button.hg-play{width:44px;height:44px}
  .hp-gallery .hg-entry .hg-actions{align-self:start}
  .hp-gallery .hg-confirm .hg-entry{grid-template-columns:1fr;gap:10px}
  .hp-gallery .hg-confirm .hg-score{grid-column:1}
  .hp-gallery .hg-confirm .hg-audition{grid-template-columns:auto minmax(0,1fr);padding:12px}
  .hp-gallery .hg-confirm .hg-audition .hg-score{grid-column:2;max-width:none}
  .hp-gallery .hg-line bdi{font-size:1rem}
  .hp-gallery .hg-instruments{font-size:.85rem}
  .hp-gallery .hg-foot{flex-wrap:wrap}
  .hp-gallery .hg-foot p{font-size:.9rem;flex:1 1 152px}
  .hp-gallery .hg-note{flex-wrap:wrap;justify-content:flex-start}
  .hp-gallery .hg-note button{flex:0 1 auto}
}
@media(max-width:389px){
  .hp-gallery .hg-foot button{width:100%}
  .hp-gallery .hg-entry{column-gap:6px}
  .hp-gallery .hg-disc{width:32px}
  .hp-gallery .hg-confirm{padding-inline:3px}
}
@media(max-height:460px){
  dialog.hp-gallery{max-height:calc(100dvh - 10px)}
  .hp-gallery .hg-head,.hp-gallery .hg-nav,.hp-gallery .hg-foot{padding-block:5px}
  .hp-gallery .hg-head h2{font-size:20px}
  .hp-gallery .hg-disc{width:32px}
  .hp-gallery .hg-confirm{padding-block:5px 12px}
  .hp-gallery .hg-confirm .hg-entry{grid-template-columns:1fr 132px;padding:8px 12px;margin-block:8px}
  .hp-gallery .hg-confirm .hg-score{grid-area:auto}
  .hp-gallery .hg-confirm .hg-explain{margin:8px 0 12px;font-size:15px}
  .hp-gallery .hg-list .hg-entry{grid-template-columns:44px minmax(0,1fr) 108px 88px;gap:8px;padding:9px}
  .hp-gallery .hg-list .hg-entry .hg-score{grid-area:auto}
  .hp-gallery .hg-list button.hg-play{width:44px;height:44px}
  .hp-gallery .hg-note{margin-top:7px;padding-block:6px}
}
@media(max-height:460px) and (max-width:530px){
  .hp-gallery .hg-entry .hg-score{display:none}
  .hp-gallery .hg-list .hg-entry{grid-template-columns:44px minmax(0,1fr) 88px}
  .hp-gallery .hg-confirm .hg-entry{grid-template-columns:1fr}
}
`

const paths = {
  close:'M5 5l14 14M19 5 5 19',
  refresh:'M20 5v6h-6M20 11a8 8 0 1 0-1.6 6',
  share:'M8 9.5 16 5m-8 9.5 8 4.5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  remove:'M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7',
  play:'M7 4.5 19 12 7 19.5Z',
  stop:'M5 5H19V19H5Z',
  publish:'M12 16V3M7 8l5-5 5 5M4 14v6h16v-6',
  music:'M9 16V6l12-3v11M9 10l12-3M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M21 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0'
}
function el(tag,cls='',text=''){
  const node=document.createElement(tag)
  if(cls)node.className='hg-'+cls
  if(text)node.textContent=text
  return node
}
function svg(tag,attrs){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag)
  for(const [name,value] of Object.entries(attrs))node.setAttribute(name,value)
  return node
}
function icon(name){
  const node=svg('svg',{viewBox:'0 0 24 24',width:20,height:20,'aria-hidden':true})
  node.append(svg('path',{d:paths[name],fill:name==='play'||name==='stop'?'currentColor':'none',
    stroke:'currentColor','stroke-width':1.9,'stroke-linecap':'round','stroke-linejoin':'round'}))
  return node
}
function button(label,action,cls='',symbol='',iconOnly=false){
  const b=el('button',cls)
  b.type='button'
  if(symbol)b.append(icon(symbol))
  if(iconOnly){
    b.classList.add('hg-icon')
    b.title=label
    b.setAttribute('aria-label',label)
  }else b.append(label)
  b.addEventListener('click',action)
  return b
}

// Keep just the musical events, never the editor state or any other metadata.
function composition(value){
  if(!value)return null
  const {bpm,scale,beat,tracks,bars}=value
  if(bars!==undefined&&(!Array.isArray(bars)||bars.length!==4||!bars.every(n=>[1,2,4,8].includes(n))))return null
  if(!Number.isInteger(bpm)||bpm<50||bpm>160||!Number.isInteger(scale)||scale<0||scale>4||
     !Number.isInteger(beat)||beat<0||beat>3||
     !Array.isArray(tracks)||tracks.length!==4||!tracks.every((track,i)=>Array.isArray(track)&&track.length<=144&&
       track.every(note=>Number.isInteger(note)&&note>=0&&note<barsFor(value,i)*32768*9)))return null
  if(!beat&&!tracks.some(track=>track.length))return null
  const flute=tracks[3].length&&['native','bansuri'].includes(value.flute)?value.flute:null
  return {bpm,scale,beat,tracks:tracks.map(track=>track.slice()),...(bars?{bars:bars.slice()}:{}),...(flute?{flute}:{})}
}

// Each note in the two-bar loop has a 16-bit phase and one of nine pitches.
// Use one SVG path per instrument, even for a dense arrangement.
function score(song){
  const bars=loopBars(song)
  const box=el('div','score')
  const roll=svg('svg',{viewBox:'0 0 160 36','aria-hidden':true})
  for(let i=0;i<8;i++)roll.append(svg('rect',{x:i*20,width:19,height:36,rx:2,fill:i%2?'#f4f3ef':'#eaece5'}))
  song.tracks.forEach((track,i)=>{
    if(!track.length)return
    const length=barsFor(song,i)
    let d=''
    for(let b=0;b<bars;b+=length){
      for(const note of track)d+='M'+Math.round((b+Math.floor(note/9)/32768)*155/bars)+' '+(26-(note%9)*3)+'h4'
    }
    roll.append(svg('path',{d,stroke:['#116b64','#d95931','#7b5298','#347bad'][i],'stroke-width':3,'stroke-linecap':'round'}))
  })
  if(song.beat)for(let i=0;i<8;i++)roll.append(svg('rect',{x:20*i+2,y:31,width:15,height:3,rx:1,fill:'#b66b23'}))
  box.style.setProperty('--hg-loop',(240*bars/song.bpm)+'s')
  box.append(roll)
  return box
}

export function gallery(root,{en,request,author,preview,stop,song,share,login}){
  const t=(fr,english)=>en?english:fr
  const voices=['Handpan','Piano',t('Violon','Violin'),t('Flûte','Flute')]
  const beats=['','House','Breakbeat','Garage']
  // Original two-bar sketches. Offsets are in sixteenths including small
  // delays. These never enter the feed, the user's tracks or their quota.
  const samplesTitle=t('Démos du studio','Studio demos')
  const demo=(title,bpm,scale,beat,parts)=>({
    demo:true,author:title,song:{bpm,scale,beat,tracks:parts.map(notes=>
      notes.map(([step,key])=>Math.round(step*2048)*9+key))}
  })
  const samples=[
    demo(t('Soleil levant','Daybreak'),118,3,1,[
      [[0,0],[3.1,3],[6,5],[9.1,4],[12,3],[14,2],[16,1],[19.1,3],[22,4],[26,6],[28,5],[30.1,3]],
      [[2,2],[2,5],[6,3],[10,2],[10,5],[14,3],[18,1],[18,4],[22,3],[26,1],[26,4],[30,3]],
      [],[[4.15,7],[8.1,5],[17.1,4],[23.15,6],[27,5]]
    ]),
    demo(t('Pluie de verre','Glass rain'),94,0,2,[
      [[0,0],[3.2,1],[6.1,4],[10,6],[11.3,5],[14,4],[16,2],[19.2,3],[22,4],[26,1],[29.2,3],[30.8,1]],
      [[0,0],[0,6],[7,1],[12,4],[16,2],[16,4],[23.15,6],[28,3]],
      [[1,4],[8.1,6],[17,8],[23,7],[27.2,6]], []
    ]),
    demo(t('Dernier métro','Last train'),130,2,3,[
      [[0,0],[3.22,1],[6,3],[9.2,4],[14,1],[16,0],[18,3],[21.21,6],[24,4],[27.2,3],[30,2]],
      [[0,0],[2,4],[2,7],[7.2,3],[10,4],[10,7],[16,2],[19.2,4],[19.2,7],[23.2,1],[26,3],[26,5],[30,1]],
      [[4,7],[13.2,6],[20,5],[28.2,4]],[[6,8],[9.23,7],[14,4],[24,7],[29.2,5]]
    ])
  ]
  const errors={
    offline:t('Galerie hors ligne. Vérifie ta connexion.','Gallery offline. Check your connection.'),
    login:t('Connecte-toi pour gérer tes mix.','Sign in to manage your mixes.'),
    full:t('Tu as déjà six mix publics. Retire un mix pour en publier un autre.','You have six public mixes. Remove one to publish another.'),
    unavailable:t('Ce mix n’est plus disponible.','This mix is no longer available.'),
    rate:t('Trop de demandes. Réessaie dans un instant.','Too many requests. Try again in a moment.'),
    audio:t('Impossible de lancer le son. Réessaie dans un instant.','Audio could not start. Try again in a moment.')
  }
  const title=t('Galerie des mix','Mix gallery')
  const dialog=el('dialog')
  dialog.className='hp-gallery'
  dialog.setAttribute('aria-label',title)
  const head=el('div','head'),nav=el('div','nav'),body=el('div','body'),foot=el('div','foot')
  const note=el('div','note'),list=el('div','list')
  note.setAttribute('role','status')
  const exit=button(t('Fermer','Close'),close,'close','close',true)
  head.append(el('span','disc'),el('h2','',title),exit)
  body.append(note,list)
  dialog.append(el('style','',style),head,nav,body,foot)
  root.append(dialog)

  let items=[],draft=null,playing=null,mine=false,selected='',generation=0,confirming=false,disposed=false
  const own=entry=>Boolean(author)&&entry.mine===true
  const count=()=>items.filter(own).length
  const loginButton=(direct=false)=>button(t('Connexion','Sign in'),()=>{close();login(draft,direct)},'main')
  const shareButton=(entry,compact=false)=>button(t('Partager le lien','Share link'),()=>{
    close();share(entry.id,entry.song.flute)
  },compact?'':'main','share',compact)
  function notify(message='',action=null,error=false){
    note.replaceChildren()
    note.classList.toggle('hg-err',error)
    if(message)note.append(el('span','',message))
    if(action)note.append(action)
  }
  function stopPreview(){
    if(!playing)return
    const {row,play,label}=playing
    playing=null
    row.classList.remove('hg-playing')
    play.replaceChildren(icon('play'))
    play.title=label;play.setAttribute('aria-label',label);play.setAttribute('aria-pressed','false')
    stop()
  }
  function listen(entry,row,play,label){
    const same=playing?.row===row
    stopPreview()
    notify()
    if(!same){
      try{
        if(preview(composition(entry.song))===false)throw Error('audio')
        playing={row,play,label,artist:entry.author}
        row.classList.add('hg-playing')
        play.replaceChildren(icon('stop'))
        play.title=t('Arrêter','Stop')
        play.setAttribute('aria-label',play.title);play.setAttribute('aria-pressed','true')
      }catch{
        notify(errors.audio,null,true)
        body.scrollTop=0
      }
    }
    footer()
  }
  function footer(){
    if(confirming)return
    foot.replaceChildren()
    if(playing){
      const name=el('p','',t('En boucle · ','Playing · '))
      name.append(el('bdi','',playing.artist))
      foot.append(name,button(t('Arrêter','Stop'),()=>{
        const {play}=playing
        stopPreview();footer();play.focus()
      },'main','stop'))
    }else if(!author){
      foot.append(el('p','',t('Connecte-toi pour publier ton mix.','Sign in to publish your mix.')),loginButton())
    }else if(count()>=6){
      foot.append(el('p','',errors.full),button(t('Mes mix','My mixes'),()=>filter(true),'main'))
    }else if(!draft){
      foot.append(el('p','',t('Ajoute des notes ou un rythme pour publier.','Add notes or a beat to publish.')),
        button(t('Composer','Compose'),close,'main','music'))
    }else{
      const by=el('p','',t('Ton pseudo public · ','Your public name · '))
      by.append(el('bdi','',author))
      foot.append(by,button(t('Publier mon mix','Publish my mix'),e=>confirmMix(null,e.currentTarget),'main','publish'))
    }
  }
  function info(entry){
    const details=el('div'),line=el('div','line')
    line.append(el('bdi','',entry.author),el('span','bpm',entry.song.bpm+' BPM'))
    const names=voices.slice()
    if(entry.song.flute==='native')names[3]=t('Flûte amérindienne','Native American flute')
    if(entry.song.flute==='bansuri')names[3]='Bansuri'
    const parts=names.flatMap((voice,i)=>entry.song.tracks[i].length?[voice+(entry.song.bars?' ×'+entry.song.bars[i]:'')]:[])
    if(entry.song.beat)parts.push(beats[entry.song.beat])
    details.append(line,el('p','instruments',parts.join('\u00a0· ')))
    return details
  }
  function row(entry){
    const item=el('article','entry')
    if(entry.id===selected)item.classList.add('hg-focus')
    const label=(entry.demo?t('Écouter ','Play '):t('Écouter le mix de ','Play mix by '))+entry.author
    const play=button(label,()=>listen(entry,item,play,label),'play','play',true)
    play.setAttribute('aria-pressed','false')
    if(entry.demo){
      item.classList.add('hg-demo')
      item.append(play,info(entry),score(entry.song))
      return item
    }
    const actions=el('div','actions')
    actions.append(shareButton(entry,true))
    if(own(entry))actions.append(button(t('Retirer mon mix','Remove my mix'),e=>confirmMix(entry,e.currentTarget),'remove','remove',true))
    item.append(play,info(entry),score(entry.song),actions)
    return item
  }
  function filter(next){
    mine=next
    selected=''
    browse()
    nav.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
  }
  function browse(){
    stopPreview()
    confirming=false
    nav.hidden=foot.hidden=false
    nav.replaceChildren()
    if(author){
      for(const value of [false,true]){
        const label=value?t('Mes mix','My mixes')+' · '+count()+'/6':t('Récents','Recent')
        const tab=button(label,()=>filter(value))
        tab.setAttribute('aria-pressed',String(mine===value))
        nav.append(tab)
      }
    }else nav.append(el('strong','',items.length?t('Mix récents','Recent mixes'):samplesTitle))
    nav.append(button(t('Actualiser','Refresh'),()=>send('songs'),'','refresh',true))
    notify()
    list.replaceChildren()
    for(const entry of items)if(!mine||own(entry))list.append(row(entry))
    if(!mine){
      if(author||items.length)list.append(el('h3','samples',samplesTitle))
      for(const entry of samples)list.append(row(entry))
    }else if(!list.children.length){
      const empty=el('div','empty')
      empty.append(icon('music'),el('h3','',t('Aucun mix publié','No published mixes yet')),
        el('p','',t('Compose une boucle dans le studio et publie-la ici.','Create a loop in the studio and publish it here.')))
      list.append(empty)
    }
    footer()
    body.scrollTop=0
  }
  function confirmMix(entry,trigger){
    const remove=Boolean(entry)
    if(remove?!own(entry):!draft)return
    const snapshot=entry||{author:author||t('Mon mix','My mix'),song:composition(draft)}
    const position=body.scrollTop
    stopPreview()
    confirming=true
    const box=el('div','confirm'),summary=el('article','entry')
    const heading=el('h3','',remove?t('Retirer ce mix ?','Remove this mix from the gallery?'):
      t('Publier dans la galerie ?','Publish to the gallery?'))
    let explain=remove?t('Son lien ne fonctionnera plus. Ta composition dans le studio restera intacte.',
      'Its link will stop working. Your studio composition will stay intact.'):author?
      t('Tout le monde pourra écouter et partager ce mix sous ton pseudo. Seules les pistes audibles seront publiées. Tu pourras retirer le mix à tout moment.',
        'Anyone can listen to and share this mix under your public name. Only audible tracks are published. You can remove the mix at any time.'):
      t('Connecte-toi ou crée un compte pour publier sous ton pseudo. Ton mix reste privé jusqu’à ta confirmation.',
        'Sign in or create an account to post under your nickname. Your mix stays private until you confirm.')
    if(!remove){
      if(snapshot.song.flute)explain+=t(
        ' Le lien de partage et le WAV gardent le timbre choisi. Sur un autre appareil, la galerie seule utilise la flûte originale.',
        ' The share link and WAV keep your flute tone. On another device, the gallery alone uses the original flute.')
      summary.classList.add('hg-audition')
      const label=t('Écouter mon mix','Preview my mix')
      const play=button(label,()=>listen(snapshot,summary,play,label),'play','play',true)
      play.setAttribute('aria-pressed','false')
      summary.append(play)
    }
    summary.append(info(snapshot),score(snapshot.song))
    const actions=el('div','actions')
    const cancel=button(t('Annuler','Cancel'),()=>{
      stopPreview()
      confirming=false
      box.remove();nav.hidden=list.hidden=foot.hidden=false
      if(!trigger){close();return}
      // Rebuild a playing footer if the user was listening before removal.
      if(remove)footer()
      body.scrollTop=position
      trigger.focus({preventScroll:true})
    },'cancel')
    actions.append(cancel,remove?
      button(t('Retirer','Remove'),()=>send('removeSong',{id:entry.id}),'danger'):!author?loginButton(true):
      button(t('Publier','Publish'),()=>send('publishSong',{song:snapshot.song}),'main','publish'))
    box.append(heading,summary,el('p','explain',explain),actions)
    notify()
    nav.hidden=list.hidden=foot.hidden=true
    body.append(box)
    body.scrollTop=0
    cancel.focus({preventScroll:true})
  }
  async function send(op,fields={}){
    const version=++generation
    const read=op==='songs'
    stopPreview()
    confirming=false
    body.querySelector('.hg-confirm')?.remove()
    nav.hidden=foot.hidden=true
    list.hidden=false
    list.replaceChildren()
    notify(read?t('Chargement des mix…','Loading mixes…'):op==='publishSong'?t('Publication…','Publishing…'):t('Retrait…','Removing…'))
    body.scrollTop=0
    try{
      const result=await request(op,fields)
      if(version!==generation||!dialog.open)return
      if(!Array.isArray(result?.items))throw Error('offline')
      items=[]
      for(const entry of result.items){
        if(!entry||typeof entry.id!=='string'||!entry.id||typeof entry.author!=='string')continue
        const safe=composition(entry.song)
        if(safe)items.push({id:entry.id,author:entry.author,mine:entry.mine===true,song:safe})
      }
      selected=(read?fields.id:result.id)||''
      if(op==='publishSong')mine=false
      const focus=selected&&items.find(item=>item.id===selected)
      if(focus)items.unshift(items.splice(items.indexOf(focus),1)[0])
      browse()
      if(op==='publishSong')notify(t('Ton mix est public.','Your mix is public.'),focus?shareButton(focus):null)
      else if(op==='removeSong')notify(t('Mix retiré de la galerie.','Mix removed from the gallery.'))
      else if(selected&&!focus)notify(errors.unavailable,null,true)
      if(focus)list.querySelector('.hg-play')?.focus({preventScroll:true})
      else exit.focus({preventScroll:true})
    }catch(error){
      if(version!==generation||!dialog.open)return
      const code=Object.hasOwn(errors,error?.message)?error.message:'offline'
      // Recovery only refreshes the list. Never repeat a publication/deletion.
      const next=code==='login'?loginButton():button(t('Actualiser','Refresh'),()=>send('songs',read&&code!=='unavailable'?fields:{}),'main','refresh')
      if(!read)browse()
      notify(errors[code],next,true)
      next.focus({preventScroll:true})
    }
  }
  function open(id='',direct=false){
    if(disposed)return
    mine=false;selected='';items=[]
    draft=composition(song())
    if(!dialog.open)dialog.showModal()
    // Audition the exact draft before any network operation or sign-in.
    if(direct&&draft)return confirmMix(null)
    return send('songs',id?{id}:{})
  }
  function close(){
    generation++
    stopPreview()
    confirming=false
    body.querySelector('.hg-confirm')?.remove()
    if(dialog.open)dialog.close()
  }
  dialog.addEventListener('cancel',e=>{
    e.preventDefault()
    if(confirming)body.querySelector('.hg-cancel').click()
    else close()
  })
  dialog.addEventListener('close',()=>{if(!dialog.open)close()})
  function visibility(){
    if(document.hidden&&playing){stopPreview();footer()}
  }
  document.addEventListener('visibilitychange',visibility)
  function destroy(){
    disposed=true
    close()
    document.removeEventListener('visibilitychange',visibility)
    dialog.remove()
  }
  return {open,destroy}
}
