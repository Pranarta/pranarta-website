import {speedCars} from './express.mjs'
import {arenas} from './impact.mjs'
import {milestones} from './history.mjs'
import {route,layouts,medal,hyperLayouts} from './course.mjs'
import {sample} from './lesson.mjs'
import {asset} from './lights.mjs'
import {cameraNames} from './camera.mjs'
import {vehicles,paints} from './motors.mjs'
import {performanceData,gridNames} from './drivers.mjs'
const {min,max,round,floor,abs}=Math
export const icons={
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 start:'M4 12h16M13 5l7 7-7 7',
 race:'M5 22V3m0 1C10 0 15 7 21 3v11c-6 4-11-3-16 1m5-12v10m6-9v10m-11-5c5-4 10 3 16-1',
 hyper:'M14 2 4 14h7l-1 8 10-12h-7z',
 impact:'M12 2l2.2 6.4 6.8-2.7-4.1 6.4 5.2 4.7-7.5-.8L12 22l-2.9-6-7.3.8 5-4.7-4-6.4 6.7 2.7z',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 star:'m12 2 3 6.5 7 .9-5.2 5 1.4 7.1L12 18l-6.2 3.5 1.4-7.1L2 9.4l7-.9z',
 time:'M11 1h3m-1.5 0v3M5 5L3 3m9 2a8.6 8.6 0 1 1-1 0zM12 14l4-5',
 cup:'M7 3h10v6a5 5 0 1 1-10 0zM7 5H3c0 3 0 6 4 6m10-6h4c0 3 0 6-4 6m-5 3v5m-5 2h10',
 car:'M3 16v4m18-4v4M2 16V11l3-6h14l3 6v5zM2 10h20M6 13h2m8 0h2',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 settings:'M3 6h4m4 0h10M3 18h10m4 0h4M7 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m6 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 12h11m4 0h3m-7 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 camera:'M2 20V7h5l2-3h6l2 3h5v13zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
 view:'M3 5h12v14H3zM15 10l6-3v10l-6-3',
 close:'M5 5l14 14m0-14L5 19', help:'M9 9a3 3 0 1 1 5 2.2l-2 2v1M12 17v.2M12 2a10 10 0 1 0 .1 0',
 info:'M12 12v5m0-10v.2M12 2a10 10 0 1 0 .1 0',
 download:'M4 16v5h16v-5M12 3v13m-5-5 5 5 5-5',
 reset:'M4 4v6h6M4 10a8.5 8.5 0 1 1 2 8',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 pause:'M8 5v14m8-14v14',play:'M6 3l14 9-14 9z',
 analyse:'M2 13h5l3-9 4 16 3-10 2 3h3',
 skip:'M5 5l11 7-11 7zM19 5v14',
 replay:'M3 8V3m0 5h5m-5 0a10 10 0 1 1 1 10m6-11 7 5-7 5z',
 ghost:'M4 20V10a8 8 0 1 1 16 0v10l-4-3-4 3-4-3zM9 9v1m6-1v1',
 gates:'M6 21V4h12v17M3 21h6m6 0h6M6 8h12',
 check:'M4 13l5 5L20 6',
 bend:'M5 21v-8a5 5 0 0 1 5-5h10M14 2l6 6-6 6',
 jump:'M2 19h20M3 17l8-6M6 12l6-4 5 2M17 5l3 5-5 3',
 route:'M4 20l5-16m11 16L15 4m-3 15v-4m0-4V9m0-4V4',pencil:'M4 16L17 3l4 4-13 13H4zM14 6l4 4',
 save:'M3 4h15l3 3v13H3zM7 4v6h9V4M7 20v-6h10v6',wheel:'M12 2a10 10 0 1 0 .1 0M3 10h18m-12 0 3 12 3-12',
 sound:'M4 9h4l5-5v16l-5-5H4zM17 8q4 4 0 8m2-11q7 7 0 14',
 mute:'M4 9h4l5-5v16l-5-5H4zM17 10l5 5m0-5-5 5',
 home:'M2 10l10-8 10 8M5 8v13h14V8m-9 13v-8h4v8',
 expand:'M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7'
}
export function icon(name){
 return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name==='pause'?4:2}" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]||icons.right}"/></svg>`
}
export function btn(action,content,cl='',attrs=''){
 return `<button type="button" class="${cl}" data-cr="${action}" ${attrs}>${content}</button>`
}
export const ib=(action,i,title,cl='')=>btn(action,icon(i),'vx-circle '+cl,`aria-label="${title}" title="${title}"`)
export function clock(t,digits=3){
 if(!Number.isFinite(t))return '—'
 let ms=Math.round(t*10**digits)
 let s=Math.floor(ms/(10**digits))
 return (s>=60?floor(s/60)+':':'')+String(s%60).padStart(2,'0')+'.'+String(ms%(10**digits)).padStart(digits,'0')
}
export const pad=x=>String(x).padStart(2,'0')
export const names=[['Alpes','Alps'],['Canyon','Canyon'],['Baie','Bay'],['Volcan','Volcano']]
export const classes=[['Club','Club'],['Sport','Sport'],['Pro','Pro']]
export const region=[['Alpes · Aurore','Alps · Dawn'],['Canyon · Soleil bas','Canyon · Low sun'],['Baie · Nuit de pluie','Bay · Rainy night'],['Volcan · Crépuscule','Volcano · Dusk']]
export const levels=[['Découverte','Easy'],['Technique','Technical'],['Expert','Expert']]
export const modes={race:['Course','Race'],cup:['Coupe','Cup'],time:['Chrono','Time trial'],hyper:['Hyper','Hyper'],impact:['Impact','Impact']}
export const medals=[['Or','Gold'],['Argent','Silver'],['Bronze','Bronze']]
export function place(n,en){return n?(en?n+(['','st','nd','rd'][n]||'th'):n+(n===1?'er':'e')):'—'}
export const logo=`<div class="vx-logo"><i></i><span>Chrono <b>Rush</b></span></div>`
const tab=(id,text,on)=>btn(id,text,'vx-tab'+(on?' is-on':''),`aria-pressed="${on}"`)
const primary=(id,label,ico='start',extra='')=>btn(id,`<span>${label}</span>${icon(ico)}`,'vx-primary '+extra)
const outline=(id,label,i)=>btn(id,(i?icon(i):'')+label,'vx-outline')
const dots=(v,n)=>'<i class="vx-difficulty">'+Array.from({length:3},(_,i)=>'<b'+(v>=i?' class="vx-lit"':'')+'></b>').join('')+'</i>'
const words=(en,a,b)=>en?b:a
const personal=(history,en)=>history.single?history.best?.best?clock(history.best.best):'—':history.result.place?place(history.result.place,en)+' · '+clock(history.result.time):'—'
export const tagline=(o,en)=>o.mode==='time'?(en?'Beat your ghost':'Bats ton fantôme'):(en?'5 rivals':'5 rivaux')+' · '+classes[o.tier][en]
const nr=(x,en)=>en?x:x.replace('.',',')
const length=(t,en)=>nr((t.total/1000).toFixed(2),en)+' km'
const line=(t,en)=>`<span>${length(t,en)}</span><i></i><span>${t.bends.length} ${en?'turns':'virages'}</span><i></i><span>${t.jumps.length} ${en?'jumps':'sauts'}</span>`
function swatch(index,en,sel){
 const [hex,fr,eng]=paints[index],label=en?eng:fr
 return btn('paint/'+index,'<i></i>','vx-color',`aria-label="${label}" title="${label}" style="--swatch:${hex}" aria-pressed="${sel===index}"`)
}
function finishes(o,en){
 return '<div class="vx-paints">'+paints.map((_,i)=>swatch(i,en,o.color)).join('')+'</div>'
}
function carBar(o,en,paint=true){
 let v=vehicles[o.driver]
 return `<div class="vx-cardata"><div class="vx-carhead">${ib('car/-1','left',en?'Previous car':'Voiture précédente')}${btn('custom',`<small>${v.shape[en]} · ${pad(o.driver+1)} / ${pad(vehicles.length)}</small><strong>${v.name} ${icon('pencil')}</strong>`,'vx-carname')}${ib('car/1','right',en?'Next car':'Voiture suivante')}</div>
 ${paint?finishes(o,en):''}</div>`
}
export function routePlot(t,en){
 const x0=Math.min(...t.wx.subarray(0,t.total)),x1=Math.max(...t.wx.subarray(0,t.total))
 const y0=Math.min(...t.wz.subarray(0,t.total)),y1=Math.max(...t.wz.subarray(0,t.total))
 const k=Math.min(227/(x1-x0),110/(y1-y0))
 const coord=s=>[125+(t.wx[s]-(x0+x1)/2)*k,64-(t.wz[s]-(y0+y1)/2)*k].map(n=>n.toFixed(2))
 let path=''
 for(let s=0;s<t.total;s+=6)path+=(s?'L':'M')+coord(s).join(',')
 path+='L'+coord(t.total).join(',')
 const [startX,startY]=coord(0),[x,y]=coord(t.total)
 return `<svg class="vx-plot" viewBox="0 0 250 128" aria-label="${en?'Circuit map':'Tracé du circuit'}"><path fill="none" d="${path}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>${t.pads.map(p=>{const [u,v]=coord(p.pos);return `<circle cx="${u}" cy="${v}" r="2.64" fill="var(--sun)"/>`}).join('')}<circle cx="${startX}" cy="${startY}" r="5" fill="#121c2c" stroke="white" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="var(--sun)"/></svg>`
}
export function topBar(game,back=false){
 const {en}=game
 return `<div class="vx-top">${back?btn('back',icon('left')+(en?'Back':'Retour'),'vx-outline'):logo}
 <div class="vx-tools">${ib('photo','camera',en?'Photo mode':'Mode photo')}${ib('help','help',en?'Controls':'Commandes')}${ib('options','settings',en?'Settings':'Réglages')}</div></div>`
}
function ghostRow(h,en){
 const T=(fr,english)=>en?english:fr
 const entry=h.clubEntry
 const who=entry?'Club':h.ghost?T('Perso','Mine'):T('Désactivé','Off')
 const mark=entry?.line?clock(entry.line.best):entry?.status==='offline'?T('hors ligne','offline'):entry?.status==='open'?T('place libre','open'):'…'
 const info=entry?T('Fantôme du club · le meilleur trajet est partagé sans nom. Toucher pour choisir le fantôme personnel.','Club ghost · the best line is shared anonymously. Tap for your personal ghost.'):h.ghost?T('Fantôme personnel. Toucher pour le masquer.','Personal ghost. Tap to hide.'):T('Fantôme désactivé. Toucher pour l’activer.','Ghost off. Tap to turn on.')
 return `<div class="vx-record vx-ghostline">${T('Record','Best')} ${personal(h,en)} ${btn('ghost',icon('ghost')+who+(entry?' · '+mark:''),'vx-ghost',`aria-label="${info}" title="${info}" aria-pressed="${h.ghost}"`)}</div>`
}
function clubResult(a,r,en){
 if(!a.club)return ''
 const T=(fr,english)=>en?english:fr
 const {time,state}=a.club
 const tag=state==='won'?T('Tu es le fantôme du club','You’re the new club ghost'):
 state==='ranked'?('Club · '+clock(time)+'  '+(Math.abs(r.clock-time)<.000001?T('ex æquo','tie'):'+'+Math.max(0,r.clock-time).toFixed(3)+' s')):
 state==='loading'?T('Vérification du chrono…','Checking your time…'):
 state==='long'?T('Course trop longue pour le club','Run too long to share'):T('Fantôme du club indisponible','Club ghost unavailable')
 return `<div class="vx-clubresult${state==='won'?' is-winner':''}" role="status">${icon('ghost')}<span>${tag}</span></div>`
}
export function lobby(g){
 const {h,en}=g,{opts:o,t}=h
 const T=(fr,english)=>en?english:fr,cup=o.mode==='cup',tt=o.mode==='time'
 const regionText=cup?T('Coupe','Cup')+' · '+names[t.world][en]+' &nbsp; '+(h.round+1)+' / 3':region[t.world][en]
 let modeTabs=`<div class="vx-modes">${Object.entries(modes).map(([m,name])=>tab('mode/'+m,icon(m)+name[en],o.mode===m)).join('')}</div>`
 let summary=''
 if(t.impact)summary=targets(t.spec,en)
 else if(tt)summary=`<div class="vx-medals">${t.spec.medals.map((v,i)=>`<span><b data-medal="${i}"></b>${v} s</span>`).join('')}</div>`
 else summary=`<div class="vx-rivals">${icon(cup?'cup':'race')}${h.learner?T('4 pilotes + Echo','4 rivals + Echo'):T('5 adversaires','5 rivals')} <i></i>${btn('level',classes[o.tier][en]+icon('right'),'vx-level',`aria-label="${T('Niveau des pilotes','Rival level')} · ${classes[o.tier][en]}"`)}</div>`
 const title=t.spec.name[en]
 const startText=h.duel?T('Lancer le défi','Race challenge'):cup?h.round?T('Manche ','Round ')+(h.round+1):T('Lancer la coupe','Start cup'):T('Départ','Start')
 const pending=h.checkpoint
 const resume=pending?ib('start','reset',T('Nouvelle course','New race'),'vx-restart'):''
 const mainAction=pending?primary('continue',T('Reprendre','Continue'),'play','cr-primary'):primary('start',startText,'start','cr-primary')
 const picker=h.duel?'':outline('routes',t.impact?T('Arènes','Arenas'):cup?T('Coupes','Cups'):T('Circuits','Tracks'),'grid')
 const record=pending?`<div class="vx-record">${icon('save')} ${vehicles[pending.options.driver].name} · ${clock(pending.list[0].clock,1)} s</div>`:h.duel?'':t.impact?`<div class="vx-record">${h.result.score?T('Record','Best')+' · '+points(h.result.score,en):T('Vise les blocs dorés pour gagner un rebond','Hit gold blocks to earn another rebound')}</div>`:tt?ghostRow(h,en):
 cup&&h.cup.rounds.length?btn('standings',icon('cup')+T('Classement de la coupe','Cup standings'),'vx-tablelink'):
 h.result.place?`<div class="vx-record">${T('Meilleur résultat','Best result')} &nbsp; ${personal(h,en)}</div>`:''
 return `<div class="vx-lobby">${topBar(g)}
 <div class="vx-launcher">
 ${h.duel?'<div class="vx-challenge">'+icon('cup')+T('Défi entre amis','Friend challenge')+'</div>':modeTabs}
 <div class="vx-heading">
 <div class="vx-eyebrow">${regionText}${t.impact?'<span> '+pad(t.world+1)+' / 04</span>':t.hyper?'<span> '+pad(t.index-11)+' / 04</span>':!cup?'<span> '+pad(t.index+1)+' / 12</span>':''}</div>
 <h1 class="vx-trackname${title.length>13?' vx-long':''}">${title}</h1>
 <div class="vx-line">${t.impact?impactInfo(t.spec,en):line(t,en)}${t.hyper?' <i></i><b>'+round(speedCars[o.driver].nitro*3.6)+' km/h</b>':''}</div>
 </div>
 ${summary}
 <div class="vx-cta">${mainAction}${picker}${resume}</div>${record}
 </div>
 <div class="vx-paintbar">${carBar(o,en)}</div>
 <div class="vx-footer">${btn('custom',icon('car')+T('Garage','Garage')+(!h.duel?`<span class="vx-badge">${icon('star')}${h.awards}</span>`:''),'vx-footlink')}${btn('credits',icon('info')+T('Crédits','Credits'),'vx-footlink')}
 <span class="vx-hints">${h.sharing?T('Meilleur trajet partagé sans nom','Best line shared anonymously'):o.auto||tt?T('Accélération automatique','Auto acceleration'):T('Accélère avec ↑','Press ↑ to accelerate')}</span></div>
 </div>`
}
function frame(title,body,more='',extra='',close='back',en=0){
 return `<div class="vx-veil ${extra}"><div class="vx-pane"><header class="vx-panehead"><h2>${title}</h2>${ib(close,'close',en?'Close':'Fermer')}</header><div class="vx-flow">${body}</div>${more?'<footer>'+more+'</footer>':''}</div></div>`
}
function selector(title,id,labels,sel){
 return `<div class="vx-selectrow"><div>${title}</div><div class="vx-pills">${labels.map((v,i)=>tab(id+'/'+i,v,i===sel)).join('')}</div></div>`
}
function garageAward(h,en){
 if(h.duel)return ''
 const T=(a,b)=>en?b:a
 const next=h.locked?h.opts.driver:h.nextCar
 const name=next<0?T('Toutes les voitures','Full collection'):vehicles[next].name
 const progress=next<0?'8 / 8':h.awards+' / '+milestones[next]
 const a=`<span>${icon(next<0?'check':h.locked?'lock':'star')} ${progress}</span> <b>${name}</b>`
 if(h.locked)return `<div class="vx-award vx-locked">${a}</div>`
 if(next<0)return `<div class="vx-award">${a}</div>`
 return btn('showCar/'+next,a+icon('right'),'vx-award',`aria-label="${T('Voir la prochaine voiture','Preview next car')} · ${name} · ${progress}"`)
}
export function customize(g){
 const {h,en}=g,o=h.opts,v=vehicles[o.driver],perf=(h.t.hyper?speedCars:performanceData)[o.driver]
 const T=(a,b)=>en?b:a
 const spec=(label,value,fraction)=>`<div class="vx-spec"><span>${label}</span><strong>${value}</strong><i><b style="width:${round(max(.05,min(1,fraction))*100)}%"></b></i></div>`
 const content=`<div class="vx-carhead">${ib('car/-1','left',T('Précédente','Previous'))}<div class="vx-carname"><small>${v.shape[en]} · ${pad(o.driver+1)} / ${pad(vehicles.length)}</small><strong>${v.name}</strong></div>${ib('car/1','right',T('Suivante','Next'))}</div>
 ${garageAward(h,en)}
 <div class="vx-specs">
 ${spec(T('Vitesse de pointe','Top speed'),round(perf.top*3.6)+' km/h',h.t.hyper?perf.top/110:(perf.top-29)/42)}
 ${spec(T('Avec turbo','With boost'),round(perf.nitro*3.6)+' km/h',h.t.hyper?perf.nitro/149:(perf.nitro-51)/39)}
 ${spec('0 – 100 km/h',nr((27.78/perf.power).toFixed(2),en)+' s',(perf.power-7)/22.3)}
 ${spec(T('Adhérence','Grip'),round(100*perf.grip/(h.t.hyper?46:37))+'/100',(perf.grip-15)/(h.t.hyper?31:22))}
 </div>
 <div class="vx-palette"><span>${paints[o.color][1+en]}</span>${finishes(o,en)}</div>
 ${selector(T('Bande de course','Racing stripe'),'stripe',[T('Aucune','None'),T('Blanche','White'),T('Noire','Black')],o.stripe)}
 <p>${h.locked?T('Sur chaque piste, gagne 1 étoile à l’arrivée, 2 sur le podium et 3 pour la victoire. Seul ton meilleur résultat compte. Les médailles en Chrono rapportent aussi des étoiles.','Earn one star for finishing, two for a podium and three for winning. Only your best result per track counts. Time trial medals count too.'):T('Fais glisser la voiture pour tourner autour. En chrono et en défi, toutes les voitures ont les mêmes performances.','Drag to orbit the car. All cars share the same performance in time trials and challenges.')}</p>`
 const motor=['V10','Flat-6','V12','V8','L6','L4','EV','V12 X'][o.driver]
 const listen=btn('rev',icon('sound')+`<span>${T('Écouter','Listen')} · ${motor}</span><b aria-hidden="true"></b>`,'vx-outline vx-listen',`aria-label="${T('Écouter le moteur','Listen to engine')} ${motor}" aria-pressed="false"`)
 return frame('Garage',content,listen+primary('back',h.locked?T('Retour','Back'):T('Prêt','Ready'),h.locked?'left':'check'),'vx-side vx-garage','back',en)
}
function laurels(h,i,en){
 const n=h.starsAt(i)
 if(!n)return ''
 return '<span class="vx-laurel" aria-label="'+n+(en?' of 3 stars':' étoiles sur 3')+'">'+'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i></span>'
}
export function trackSelect(g){
 const {h,en}=g,{opts:o,t}=h
 const T=(a,b)=>en?b:a,cup=o.mode==='cup'
 if(t.impact)return arenaList(g)
 if(t.hyper){
  const courses=hyperLayouts.map((spec,j)=>{
   const i=j+12,a=route(i),best=h.ranks[i][o.tier]
   const detail=h.slotAt(i)?icon('save'):best.time?clock(best.time,2):'—'
   const span=Math.max(...a.jumps.map(x=>x.end-x.pos))
   const record=best.peak&&best.longest?'<span>'+round(best.peak*3.6)+' km/h · '+T('Saut','Jump')+' '+round(best.longest)+' m</span>':''
   return btn('track/'+i,`<em>${pad(j+1)}</em><div><b>${spec.name[en]}</b><span>${length(a,en)} · ${a.jumps.length} ${T('sauts','jumps')} · ${span} m</span>${record}</div>${routePlot(a,en)}<strong>${detail}${laurels(h,i,en)}</strong>${icon('right')}`,'vx-tr'+(t.index===i?' is-on':''),`aria-pressed="${t.index===i}"`)
  }).join('')
  return frame('Hyper',`<p>${T('Vise le turbo avant le tremplin. Relâche la direction au décollage et corrige doucement en vol.','Hit the boost before the ramp. Ease off the steering on takeoff and correct gently in the air.')}</p><div class="vx-tracks">${courses}</div>`,'','vx-catalog','back',en)
 }
 const w=g.area??t.world
 const regions=names.map(([fr,eng],k)=>btn('region/'+k,`<img src="${asset('region'+k+'.webp')}" alt=""><b>${en?eng:fr}</b>`,'vx-scape',`aria-pressed="${k===w}"`)).join('')
 const list=Array.from({length:3},(_,j)=>{
   const i=w*3+j,routeT=route(i),best=h.records[i]?.best,rank=h.ranks[i][o.tier]
   const ended=h.cups[w][o.tier].rounds
   const info=h.slotAt(i)?icon('save'):cup?ended[j]?place(ended[j].findIndex(x=>x.id===0)+1,en):'—':h.single?best?clock(best):'—':rank.place?place(rank.place,en):'—'
   const active=cup?j===ended.length%3:t.index===i
   const content=`<em>${pad(i+1)}</em><div><b>${routeT.spec.name[en]}</b><span>${dots(j)}${levels[j][en]} · ${length(routeT,en)}</span></div>${routePlot(routeT,en)}<strong>${info}${laurels(h,i,en)}</strong>${cup?'':icon('right')}`
   return cup?`<div class="vx-tr ${active?'is-on':''}">${content}</div>`:btn('track/'+i,content,'vx-tr'+(active?' is-on':''),`aria-pressed="${active}"`)
 }).join('')
 let end=''
 if(cup){
   const stage=h.cups[w][o.tier]
   let label=stage.rounds.length>0&&stage.rounds.length<3?T('Reprendre la coupe','Continue cup'):T('Choisir cette coupe','Select this cup')
   end=`<p>${T('Trois courses. Les six places rapportent 15, 11, 8, 6, 4 et 2 points.','Three races. Finish positions award 15, 11, 8, 6, 4 and 2 points.')}</p>${primary('track/'+w*3,label)}`
 }
 return frame(cup?T('Coupes','Cups'):T('Circuits','Tracks'),`<div class="vx-areas">${regions}</div><div class="vx-tracks">${list}</div>`,end,'vx-catalog','back',en)
}

export function options(g,levelOnly=false){
 const {h,en}=g,o=h.opts
 const T=(fr,english)=>en?english:fr
 const tier=selector(T('Niveau des adversaires','Rival level'),'tier',classes.map(a=>a[en]),o.tier)
 const yn=(name,id,v)=>selector(name,id,[T('Non','Off'),T('Oui','On')],+v)
 const tutorial=`<p>${T('Club laisse plus de marge dans les virages. En Sport, les pilotes défendent leur place et cherchent les turbos. En Pro, ils freinent plus tard et anticipent les ouvertures.','Club gives you more room through corners. Sport drivers hold their line and chase boosts. Pro drivers brake later and anticipate gaps.')}</p>`
 const lessonLink=o.mode==='race'&&g.state==='lobby'?outline('school',T('Pilote Echo','Echo driver')+(h.learner?' · '+clock(h.tape.ms/1000):''),'analyse'):''
 if(levelOnly)return frame(T('Adversaires','Rivals'),tier+tutorial+lessonLink,primary('back','OK','check'),'vx-side','back',en)
 const driving=`${h.t.impact||h.single||g.state!=='lobby'?'':tier+lessonLink}
 ${h.single||h.t.impact?'':selector(T('Aide à la direction','Steering assist'),'assist',[T('Libre','Off'),T('Légère','Light'),T('Forte','Strong')],o.assist)}
 ${!h.single?yn(T('Accélération automatique','Auto acceleration'),'auto',o.auto):''}
 ${selector(T('Caméra','Camera'),'view',cameraNames.map(n=>n[en]),o.view)}
 ${h.t.impact?'':yn(T('Indications de virages','Turn guidance'),'guide',o.guide)}
 ${h.single||h.t.impact?'':yn(T('Noms des adversaires','Rival names'),'labels',o.labels)}
 ${selector(T('Graphismes','Graphics'),'quality',['Auto',T('Fluide','Fast'),T('Équilibré','Balanced'),T('Haute','High'),'Ultra'],o.quality+1)}
 ${yn(T('Mouvements réduits','Reduced motion'),'reduced',o.reduced)}
 <div class="vx-res">${g.stage.canvas.width} × ${g.stage.canvas.height} &nbsp;·&nbsp; ${g.fps?round(g.fps)+' FPS':'WebGL 2'}</div>`
 return frame(T('Réglages','Settings'),driving,primary('back',T('Valider','Done'),'check'),'vx-side vx-options','back',en)
}
export function controls(g){
 const {en,h}=g,T=(a,b)=>en?b:a
 const row=(keys,fr,b)=>`<div><kbd>${keys}</kbd><span>${T(fr,b)}</span></div>`
 if(h.t.impact)return frame(T('Commandes','Controls'),`<div class="vx-help"><p>${arenaTip(en)}</p>
 <div class="vx-keys">
 ${row('← →','Piloter puis viser','Steer, then aim')}
 ${h.opts.auto?'':row('↑','Accélérer · Z ou W','Accelerate · W or Z')}
 ${row(T('Espace','Space'),'Freiner puis rebondir','Brake, then rebound')}
 ${row('V','Changer de caméra','Change view')}
 ${row('R','Recommencer','Restart')}
 ${row('P','Pause · Échap','Pause · Esc')}
 ${row('F','Mode photo','Photo mode')}
 </div><p>${T('Sur mobile, vise à gauche et touche Rebond à droite. Avec une manette, utilise le stick gauche et la gâchette gauche.','On touchscreens aim on the left and tap Rebound on the right. With a controller use the left stick and left trigger.')}</p>
 <p>${T('Enchaîne les chocs en moins de 1,24 s pour multiplier les points. Les blocs dorés et chaque quatrième voiture touchée offrent un rebond. Tu peux en utiliser trois au total.','Keep impacts within 1.24 s to multiply your points. Gold blocks and every fourth car hit grant another rebound. You can use three in total.')}</p></div>`,primary('back',T('Compris','Got it'),'check'),'vx-reference','back',en)
 return frame(T('Au volant','Controls'),`<div class="vx-help">
 <p>${h.single||h.opts.auto?T('La voiture accélère toute seule. Tu gères la direction et le freinage.','The car accelerates automatically. You steer and brake.'):T('Accélération manuelle. Garde la pédale de droite enfoncée pour accélérer.','Manual throttle. Hold the right pedal to accelerate.')}</p>
 <div class="vx-keys">
 ${row('← →','Tourner · Q/D ou A/D','Steer · A/D or Q/D')}
 ${h.single||h.opts.auto?'':row('↑','Accélérer · Z ou W','Accelerate · W or Z')}
 ${row('↓','Freiner · Espace','Brake · Space')}
 ${row('V','Changer de caméra','Change view')}
 ${row('B','Regarder derrière','Look back')}
 ${row('C','Dernière porte','Last checkpoint')}
 ${row('R','Recommencer','Restart')}
 ${row('P','Pause · Échap','Pause · Esc')}
 ${row('F','Mode photo','Photo mode')}
 </div>
 <p>${T('Tu peux gagner 3 étoiles par piste. Une arrivée vaut 1 étoile, le podium 2 et la victoire 3. En Chrono, les médailles valent 1, 2 ou 3 étoiles. Seul le meilleur résultat de chaque piste compte. Débloque les modèles suivants avec 1, 6 et 14 étoiles.','Get up to three stars on each track. Finishing earns one, a podium earns two and a win earns three. Time trial medals also earn one to three. Only the best result per track counts. Unlock new cars at 1, 6 and 14 stars.')}</p>
 <p>${T('Sur mobile, dirige avec le pouce gauche et freine à droite. Manette standard, stick gauche, LT pour freiner, RT pour accélérer, Y pour changer de vue et Start pour la pause.','On touchscreens, steer on the left and brake on the right. On a standard controller use the left stick, LT to brake, RT to accelerate, Y for camera and Start for pause.')}</p>
 <p>${T('Vise les chevrons jaunes pour le turbo. Garde ta vitesse sur les rampes bleues. Derrière une voiture, profite de son aspiration avant de déboîter.','Hit gold arrows to boost and take blue ramps at speed. Slipstream behind a car before you pull out to pass.')}</p>
 <p>${T('Après la course, ouvre le ralenti et choisis Analyse. La ligne montre le trajet enregistré. Elle devient jaune pendant le turbo et rouge au freinage. Change de pilote en bas à droite pour suivre un adversaire.','After finishing, open the replay and choose Analysis. The recorded line turns gold during boosts and red under braking. Switch drivers at the bottom right to follow a rival.')}</p>
 <p>${T('En Chrono, touche le fantôme pour choisir Club, Perso ou Désactivé. En mode Club, le meilleur trajet vérifié de chaque piste est partagé sans nom. Les courses et les coupes gardent un classement local.','In Time Trial, tap the ghost to choose Club, Mine or Off. With Club on, the fastest verified line on each track is shared anonymously. Cups and races keep local standings.')}</p></div>`,
 primary('back',T('Compris','Got it'),'check'),'vx-reference','back',en)
}
export function credits(g){
 const {en}=g,T=(a,b)=>en?b:a
 const link=(u,t)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${t} ↗</a>`
 return frame(T('Crédits','Credits'),`<div class="vx-help">${logo}<p>${T('Simulation, tracés, décors et réalisation pour Pranarta.','Simulation, courses, scenery and direction for Pranarta.')}</p>
 <h3>${T('Voitures','Cars')}</h3>
 <p>${link('https://vinish.dev/free-3d-models/realistic-cars','Vinish.dev')} · ${link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}<br>Mid-Engine Supercar, Rear-Engine Sports Coupe, Grand Tourer, Muscle Coupe, Sport Sedan, Hot Hatchback, Electric Fastback.</p>
 <p>${T('Adaptations du maillage et des matériaux, occlusion ambiante, livrées, écrans et éclairage temps réel.','Adapted meshes and materials, baked ambient occlusion, liveries, displays and real-time lighting.')}</p>
 <h3>${T('Ciels et matières','Skies and materials')}</h3>
 <p>${link('https://polyhaven.com/license','Poly Haven')} · CC0</p>
 <h3>${T('Technologie','Technology')}</h3><p>Three.js · meshoptimizer · cannon-es · Web Audio</p>
 <p>${link(asset('credits.txt'),T('Sources et licences','Sources and licences'))}</p></div>`,primary('back',T('Retour','Back'),'left'),'vx-reference','back',en)
}
export function paused(g){
 const {h,en,pack}=g,T=(fr,uk)=>en?uk:fr
 const r=pack.player
 return frame('Pause',`<p class="vx-eyebrow">${h.t.spec.name[en]} · ${clock(r.clock)}</p>
 <div class="vx-paused">
 ${primary('resume',T('Reprendre','Resume'),'play')}
 ${outline('photo',T('Mode photo','Photo mode'),'camera')}
 ${outline('retry',T('Recommencer','Restart'),'reset')}
 ${h.t.impact?'':outline('recover',T('Dernière porte','Last checkpoint'),'gates')}
 ${outline('options',T('Réglages','Settings'),'settings')}
 ${outline('help',T('Commandes','Controls'),'help')}
 ${outline('lobby',T('Retour au garage','Return to garage'),'home')}
 </div>
 ${pack.race&&h.checkpoint?`<p>${g.h.failed||g.api.temporary?T('Sauvegarde temporaire.','Temporary save.'):T('Course enregistrée sur cet appareil.','Race saved on this device.')}</p>`:''}`,'','vx-side vx-pause','resume',en)
}
const pilot=(id,tape)=>id===1&&tape?'Echo':gridNames[id]
export function board(list,en,season=false,packed=true,tape=null){
 let html=''
 for(const [i,row] of list.entries()){
  const badge=season?row.pts+' pts':row.time?clock(row.time):'—'
  const tag=season?(row.firsts?'× '+row.firsts+' '+icon('cup'):''):packed?vehicles[row.model].name:''
  html+=`<li class="${row.id===0?'is-you':''}"><b>${pad(i+1)}</b><span>${row.id?pilot(row.id,tape):en?'You':'Toi'}</span><small>${tag}</small><strong>${badge}</strong></li>`
 }
 return '<ol class="vx-results">'+html+'</ol>'
}
export function standingsPane(g){
 const {en,h}=g
 return frame(en?'Standings':'Classement',`<div class="vx-eyebrow">${names[h.t.world][en]} · ${classes[h.opts.tier][en]} · ${h.cup.rounds.length} / 3</div>${board(h.cup.board,en,true)}`,primary('back',en?'Back':'Retour','left'),'vx-side','back',en)
}
function rewardRow({report:a,h,en,pack}){
 if(h.duel)return ''
 const T=(a,b)=>en?b:a
 const current=h.starsAt(pack.track.index)
 const total=`<span>${icon('star')} ${a.stars?'+'+a.stars:current+' / 3'}</span>`
 if(a.newCar>=0)return btn('showCar/'+a.newCar,total+'<b>'+vehicles[a.newCar].name+' · '+T('Débloquée','Unlocked')+'</b>'+icon('right'),'vx-award vx-unlock')
 const label=pack.track.hyper?round(pack.player.peak*3.6)+' km/h · '+T('Saut','Jump')+' '+round(pack.player.longest)+' m':h.nextCar<0?a.awards+' ★':vehicles[h.nextCar].name+' · '+a.awards+' / '+milestones[h.nextCar]
 return `<div class="vx-award">${total}<b>${label}</b></div>`
}
export function finished(g){
 if(g.pack.track.impact)return impactEnd(g)
 const {en,pack,h,report:a}=g,T=(a,b)=>en?b:a
 const r=pack.player,t=pack.track,series=pack.mode==='cup'
 const changed=a.old>0?(r.clock-a.old):0
 let title=pack.race?a.won?T('Victoire','Victory'):place(a.place,en)+' '+T('place','place'):a.best?T('Record','New best'):T('Arrivée','Finish')
 if(series&&a.over)title=a.cupPlace===1?T('Coupe gagnée','Cup victory'):T('Coupe · ','Cup · ')+place(a.cupPlace,en)
 const best=a.best&&!h.duel?T('Record personnel','Personal best'):changed?(changed<0?'−':'+')+abs(changed).toFixed(3)+' s':''
 let result=pack.race?board(a.results,en,false,true,pack.lesson):`<p class="vx-eyebrow">${r.medal>=0?medals[r.medal][en]+' &nbsp; ':''}${r.score.toLocaleString(en?'en-US':'fr-FR')} pts</p>
 <div class="vx-stats"><span>${r.pads} turbos</span><span>${r.falls} ${T('sorties','falls')}</span></div>${clubResult(a,r,en)}`
 if(series)result=`<div class="vx-modes">${tab('table/0',T('Manche','Round')+' '+a.stage,!g.league)}${tab('table/1',T('Classement','Standings'),g.league)}</div>${g.league?board(a.board,en,true):result}`
 const extra=t.hyper&&a.newCar>=0?'<div class="vx-stats"><span>'+round(r.peak*3.6)+' km/h</span><span>'+T('Saut','Jump')+' '+round(r.longest)+' m</span></div>':''
 const reward=rewardRow(g)+extra
 const action=h.duel?'retry':series&&a.over?'lobby':'next'
 const label=h.duel?T('Rejouer','Retry'):series&&a.over?T('Garage','Garage'):series?T('Manche suivante','Next round'):T('Piste suivante','Next track')
 const end=`<div class="vx-cta">${primary(action,label)}${!series&&!h.duel?ib('retry','reset',T('Rejouer','Retry')):''}${ib('replay','replay',T('Revoir la course','Watch replay'))}${ib('photo','camera',T('Photo','Photo'))}</div>`
 return frame(title,`<div class="vx-eyebrow">${t.spec.name[en]}${pack.race?' · '+classes[pack.tier][en]:''}</div><div class="vx-resulttime">${clock(r.clock)}<small>${best}</small></div>${reward}${result}
 ${h.failed?`<p>${T('Enregistrement impossible sur cet appareil.','Local save unavailable.')}</p>`:''}
 <div class="vx-endlinks">${a.lesson?btn('school',icon('analyse')+T('Mon double','My double'),'vx-tablelink'):''}${btn('lobby',icon('home')+T('Retour au garage','Back to garage'),'vx-tablelink')}</div>`,end,'vx-side vx-end','lobby',en)
}
export function photoTools(g){
 const {en}=g,T=(a,b)=>en?b:a
 return `<div class="vx-picture"><div class="vx-top">${btn('back',icon('left')+T('Retour','Back'),'vx-outline')}${primary('savePhoto',T('Enregistrer','Save photo'),'download')}</div>
 <div class="vx-photofoot"><div class="vx-tools">${ib('zoom/-1','minus',T('Dézoomer','Zoom out'))}${ib('zoom/1','plus',T('Zoomer','Zoom in'))}${ib('angle','reset',T('Centrer','Recenter'))}</div>
 <span>${T('Glisse pour tourner · Pince pour zoomer','Drag to orbit · Pinch to zoom')}</span>
 ${g.photoPack?outline('follow',g.follow?g.pack.track.impact?'Nº '+pad(g.follow):pilot(g.follow,g.pack.lesson):T('Ma voiture','My car'),'car'):''}</div></div>`
}
const intent=[
 ['Trajectoire','Racing line'],['Attaque','Passing'],['Défend l’intérieur','Defending inside'],
 ['Turbo','Boost'],['Freinage','Braking'],['Saut','Jump'],['Aspiration','Slipstream'],
 ['Vise le turbo','Aiming for boost'],['Cherche une ouverture','Looking for a gap'],
 ['Retour en piste','Rejoining'],['Arrivée','Finished'],['Accélération','Accelerating']
]
const text=(el,v)=>{if(el.textContent!==v)el.textContent=v}
export function analysisHUD(g,r){
 const el=g.layer.querySelector('.vx-analysis')
 if(!el)return
 const {en,T}=g,n=r.tactic,k=n===1&&r.rival>=0
 const opponent=k?(r.rival?pilot(r.rival,g.pack.lesson):T('toi','you')):''
 text(el.querySelector('strong'),round(r.v*3.6)+'')
 text(el.querySelector('em'),(g.pack.race?r.rank+' / 6':'TT'))
 text(el.querySelector('b'),k?T('Tente de doubler ','Trying to pass ')+opponent:intent[n][en])
 const line=r.braking?'#ff785f':r.boost>0?'#ffc547':'#50ddff'
 if(el.dataset.tone!==line){el.dataset.tone=line;el.style.setProperty('--line',line)}
}
export function replayTools(g){
 const {en,replay:r}=g,T=(a,b)=>en?b:a
 const on=!!g.analysis&&!g.pack.track.impact
 const tool=g.pack.track.impact?`<strong class="vx-impact-clip"></strong>`+ib('moment','skip',T('Choc suivant','Next impact')):btn('analysis',icon('analyse')+'<span>'+T('Analyse','Analysis')+'</span>','vx-outline vx-inspect',`aria-label="${T('Analyse de la trajectoire','Analyse driving line')}" aria-pressed="${on}"`)
 const name=g.follow?g.pack.track.impact?'Nº '+pad(g.follow):pilot(g.follow,g.pack.lesson):T('Toi','You')
 const info=on?`<section class="vx-analysis"><div>
 <span><em></em>${name}</span><small><strong></strong> km/h</small></div><b></b>
 ${r.moments(g.follow).length?btn('moment',icon('skip')+T('Temps fort suivant','Next highlight'),'vx-moment'):''}
 </section>`:''
 return `<div class="vx-picture"><div class="vx-top">${btn('back',icon('left')+T('Résultats','Results'),'vx-outline')}<div class="vx-tools">${tool}${ib('camera','view',T('Caméra','Camera'))}${ib('photo','camera',T('Mode photo','Photo mode'))}</div></div>${info}
 <div class="vx-scrub">${ib('freeze',g.frozen?'play':'pause',g.frozen?T('Lecture','Play'):'Pause')}
 <span class="vx-playhead">${clock(g.at,1)}</span><input type="range" min="0" max="${r.duration}" step="0.00833" value="${g.at}" data-scrub aria-label="${T('Position','Playback position')}">
 ${btn('rate',g.rate+'×','vx-rate')}${g.pack.race?outline('follow',g.follow?g.pack.track.impact?'Nº '+pad(g.follow):pilot(g.follow,g.pack.lesson):T('Toi','You'),'car'):''}</div></div>`
}

function charts(tape,en){
 const s=tape.samples,T=(fr,uk)=>en?uk:fr
 const lanes=[],speeds=[],brakes=[],air=[]
 let peak=0
 for(let i=0;i<s.length;i+=6){
  const q=sample(s,i*2/3)
  peak=max(peak,q.v)
  const x=round(i/(s.length-6)*400)
  const y=round(84-clampLane(q.x)*2.1)
  lanes.push(x+','+y)
  speeds.push(x+','+round(48-min(1,q.v/93)*45))
  if(q.brake)brakes.push('M'+x+' 51v5')
  if(q.air)air.push('M'+x+' 113v4')
 }
 return `<div class="vx-chart" role="img" aria-label="${T('Vitesse et trajectoire','Speed and racing line')}">
 <div>${T('Vitesse de pointe','Top speed')} <strong>${round(peak*3.6)} km/h</strong></div>
 <svg viewBox="0 0 400 120" preserveAspectRatio="none" fill="none" stroke-width="2.1" stroke-linejoin="round"><path d="M0 48h400 M0 84h400" stroke="#7195ac55" stroke-dasharray="4,4"/><polyline points="${speeds.join(' ')}" stroke="var(--mint)"/><polyline points="${lanes.join(' ')}" stroke="var(--sun)"/><path d="${brakes.join('')}" stroke="#ff766e"/><path d="${air.join('')}" stroke="#8dbdff"/></svg>
 <div><i>${T('Vitesse','Speed')}</i><i>${T('Frein','Brake')}</i><i>${T('Ligne','Line')}</i><i>${T('Saut','Jump')}</i></div></div>`
}
const clampLane=x=>max(-11,min(x,11))
export function school(g){
 const {h,en}=g,T=(fr,uk)=>en?uk:fr
 const end=g.state==='finish',s=end?g.report?.lesson:g.incoming||h.tape
 const same=!!s&&s.ms===h.tape?.ms&&s.samples===h.tape?.samples
 const header=`<div class="vx-eyebrow">${h.t.spec.name[en]} ${s?' · '+vehicles[s.car].name+' · '+clock(s.ms/1000):''}</div>`
 const expl=`<p>${T('En Course, Echo reprend ta ligne, tes freinages et tes sauts. Il adapte sa conduite au trafic. Une trajectoire par circuit, enregistrée sur cet appareil.','In Race, Echo uses your line, braking points and jumps, adjusting to traffic. One drive per track, saved on this device.')}</p>`
 const keep=s&&h.tape&&!same?`<p>${T('Remplacera la conduite de','Replaces the drive of')} ${clock(h.tape.ms/1000)}.</p>`:''
 const action=s&&!same?primary('teach',h.tape?T('Remplacer','Replace'):T('Créer mon double','Create my double'),'check'):
   h.learner||same&&h.opts.echo?primary('vsEcho',T('Défier Echo','Race Echo'),'start'):primary('back',T('Retour','Back'),'left')
 const toggles=h.tape&&same?selector(T('Echo en Course','Echo in Race'),'echo',[T('Non','Off'),T('Oui','On')],+h.opts.echo):''
 const file=s?outline('exportLine',T('Exporter','Export'),'download'):''
 const open=end?'':outline('importLine',T('Importer un fichier','Import file'),'plus')
 const note=s?T('Le fichier contient seulement les données de conduite.','The file contains driving data only.'):T('Termine une course et ouvre « Mon double » sur le podium.','Finish a race and open “My double” on the podium.')
 return frame(T('Pilote Echo','Echo driver'),header+(s?charts(s,en):'')+expl+keep+toggles+`<div class="vx-endlinks">${file}${open}</div><p>${note}</p>`,action,'vx-side vx-academy','back',en)
}

export function points(n,en){return n.toLocaleString(en?'en-US':'fr-FR')+' pts'}
function targets(spec,en){
 return '<div class="vx-medals vx-goals">'+spec.levels.map((v,j)=>`<span title="${medals[2-j][en]}"><b data-medal="${2-j}"></b>${v.toLocaleString(en?'en-US':'fr-FR')}</span>`).join('')+'</div>'
}
function carsOnDeck(spec){return spec.lanes.reduce((n,row)=>n+row[3],0)}
function impactInfo(spec,en){
 return `<span>${en?'Chain collisions':'Enchaîne les chocs'}</span><i></i><span>${carsOnDeck(spec)} ${en?'cars':'voitures'}</span>`
}
function arenaTip(en){
 return en?'Aim for the boost pad, then start a chain reaction. After the first hit, turn the arrow and press Space or tap Rebound. Aim for gold blocks to earn another rebound.':'Vise le turbo, puis déclenche une réaction en chaîne. Après le premier choc, oriente la flèche et appuie sur Espace ou touche Rebond. Vise les blocs dorés pour gagner un autre rebond.'
}
function arenaList(g){
 const {h,en}=g,T=(a,b)=>en?b:a
 const courses=arenas.map((spec,j)=>{
  const i=j+16
  const best=h.impactScores[j]
  const detail=h.slotAt(i)?icon('save'):best?points(best,en):'—'
  const blocks=spec.stacks.reduce((n,a)=>n+a[2]*(a[2]+1)/2,0)
  return btn('track/'+i,`<em>${pad(j+1)}</em><div><b>${spec.name[en]}</b><span>${carsOnDeck(spec)} ${T('voitures','cars')} · ${blocks} ${T('blocs','blocks')}</span></div><img class="vx-plot" src="${asset('region'+j+'.webp')}" alt=""><strong>${detail}${laurels(h,i,en)}</strong>${icon('right')}`,'vx-tr'+(h.current===i?' is-on':''),`aria-pressed="${h.current===i}"`)
 }).join('')
 return frame(T('Arènes','Arenas'),`<p>${arenaTip(en)}</p><div class="vx-tracks">${courses}</div>`,'','vx-catalog vx-arenas','back',en)
}
function impactEnd(g){
 const {en,pack:p,h,report:a}=g,T=(a,b)=>en?b:a
 const title=a.best?T('Nouveau record','New best'):a.medals===3?T('Médaille d’or','Gold medal'):'Impact'
 const label=a.best&&a.old?'+'+points(p.score-a.old,en):a.old?T('Record','Best')+' · '+points(a.old,en):''
 const medal=a.medals?' · '+medals[3-a.medals][en]:''
 const goal=p.track.spec.levels[a.medals]
 const stat=(name,value)=>`<div><span>${name}</span><b>${value}</b></div>`
 const end=`<div class="vx-cta">${primary('retry',T('Rejouer','Retry'),'reset')}${ib('next','right',T('Arène suivante','Next arena'))}${ib('replay','replay',T('Revoir les chocs','Watch replay'))}${ib('photo','camera',T('Photo','Photo'))}</div>`
 const stats=stat(T('Voitures touchées','Cars hit'),p.hits+' / '+(p.list.length-1))+stat(T('Blocs renversés','Blocks toppled'),(p.cells+p.cores)+' / '+p.boxes.length)+stat(T('Dont blocs dorés','Gold blocks'),p.cores+' / '+p.track.spec.stacks.length)+stat(T('Meilleur enchaînement','Longest chain'),p.streak)+stat(T('Bonus de chaîne','Chain bonus'),'+'+points(p.bonus,en))
 return frame(title,`<div class="vx-eyebrow">${p.track.spec.name[en]}${medal}</div>
 <div class="vx-resulttime">${points(p.score,en)}<small>${label}</small></div>
 ${rewardRow(g)}<div class="vx-impact-stats">${stats}</div>
 ${goal?`<p>${medals[2-a.medals][en]} · ${T('Il te manque ','Another ')}${points(goal-p.score,en)}${T('',' to go')}</p>`:''}
 ${h.failed?`<p>${T('Enregistrement impossible sur cet appareil.','Local save unavailable.')}</p>`:''}
 <div class="vx-endlinks">${btn('lobby',icon('home')+T('Retour au garage','Back to garage'),'vx-tablelink')}</div>`,end,'vx-side vx-end vx-impact-end','lobby',en)
}
