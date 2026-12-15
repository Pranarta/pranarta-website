const paths={
  book:'<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4 M17 3v4 M3 10h18 M9 15h1 M14 15h1"/>',
  settings:'<circle cx="8" cy="7" r="3"/><circle cx="16" cy="17" r="3"/><path d="M2 7h3 M11 7h11 M2 17h11 M19 17h3"/>',
  hint:'<path d="M9 16c0-2-4-4-4-7a7 7 0 1 1 14 0c0 3-4 5-4 7z M9 19h6 M11 22h2"/>',
  shuffle:'<path d="M3 6h2c7 0 7 12 14 12h2 M18 15l3 3-3 3 M3 18h2c2 0 4-2 5-4 M14 9c2-3 3-3 7-3 M18 3l3 3-3 3"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  pause:'<path d="M9 5v14 M15 5v14" stroke-width="4"/>',
  play:'<path d="M6 4v16l13-8Z" fill="currentColor"/>',
  close:'<path d="M5 5l14 14 M19 5 5 19"/>',
  heart:'<path d="M12 21 3 12C-1 5 6 1 12 7c6-6 13-2 9 5Z"/>',
  clock:'<circle cx="12" cy="13" r="9"/><path d="M12 8v5l3 2 M10 1h4"/>',
  erase:'<path d="M9 5h12v14H9l-7-7z M12 9l6 6 M12 15l6-6"/>',
  replay:'<path d="M4 10a8 8 0 1 1 1 7 M4 4v6h6"/>',
  leaf:'<path d="M20 3C18 6 10 3 6 8a7 7 0 0 0 10 10c6-4 5-12 4-15Z M3 21l11-11"/>'
}
export const icon=name=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>'
export const button=(key,title,mark='',cls='')=>'<button type="button" class="cb-button '+cls+'" data-act="'+key+'">'+(mark?icon(mark):'')+title+'</button>'
export const clock=sec=>Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
export const keyboard=(layout,deleteKey=false)=>{
  const rows=layout==='AZERTY'?['AZERTYUIOP','QSDFGHJKLM','WXCVBN']:['QWERTYUIOP','ASDFGHJKL','ZXCVBNM']
  return '<div class="cb-keys">'+rows.map((row,i)=>'<div>'+[...row].map(c=>'<button type="button" data-key="'+c+'">'+c+'</button>').join('')+(i===2&&deleteKey?'<button type="button" class="cb-erase" aria-label="'+deleteKey+'" data-act="erase">'+icon('erase')+'</button>':'')+'</div>').join('')+'</div>'
}
export const styles=`
.clairplay {--paper:#fffbee;--ink:#172e29;--accent:#0f5a46;--line:#d5d8cc;--tint:#e7f2e7;--shape:#f6cb74;--warn:#a03315;--wood:#8b4e23;--size:1rem;container:clairbox/inline-size;font-size:var(--size);font-family:inherit;line-height:1.35;color:var(--ink);max-width:970px;margin:6px auto 28px;text-align:left}
.clairplay.cb-sea{--ink:#163246;--paper:#f2fbff;--accent:#125778;--line:#b8d5e0;--tint:#dceef8}
.clairplay.cb-berry{--ink:#491832;--paper:#fff6fa;--accent:#862f4b;--line:#e6c6d2;--tint:#fae3ea}
.clairplay.cb-zoom{--size:1.22rem}
.clairplay button,.clairplay select,.clairplay input{font-size:inherit;font-family:inherit;line-height:1.18}
.clairplay button{cursor:pointer;touch-action:manipulation;user-select:none;transition:background .15s,box-shadow .16s}
.clairplay button:disabled{opacity:1;cursor:default}
.clairplay button:focus-visible,.clairplay input:focus-visible,.clairplay select:focus-visible,.clairplay summary:focus-visible{outline:3px solid #ec631d;outline-offset:3px;z-index:2;position:relative}
.clairplay svg{flex:none;vertical-align:middle}
.clairplay [hidden]{display:none!important}
.clairplay .cb-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}
.clairplay .cb-group{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.clairplay .cb-tag{display:inline-flex;align-items:center;gap:7px;line-height:1.25;color:var(--accent);font-weight:680}
.clairplay .cb-tag svg{width:1.28em;height:1.28em}
.clairplay .cb-button,.clairplay select{min-height:44px;background:white;color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:.65em 1em;display:inline-flex;justify-content:center;align-items:center;gap:8px;font-weight:625;box-shadow:0 2px 0 #121b1409}
.clairplay .cb-button svg{width:1.2em;height:1.2em}
.clairplay .cb-button.cb-go,.clairplay .cb-button[aria-pressed=true]{color:white;background:var(--accent);border-color:var(--accent)}
.clairplay .cb-button.cb-warm{background:#ffcf72;border-color:#e6ac48;color:#432a10}
.clairplay .cb-button.cb-plain{background:transparent;border-color:transparent;box-shadow:none;padding-inline:.5em;color:var(--accent)}
.clairplay .cb-button:disabled{background:#eeeee9;color:#646861;box-shadow:none;border-color:#dddfd7}
.clairplay select{appearance:none;display:inline-block;max-width:100%;padding-right:2.5em;background:white url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 24 24'%3E%3Cpath d='M6 9l6 6 6-6' fill='none' stroke='%23273731' stroke-width='2'/%3E%3C/svg%3E") right 10px center no-repeat}
.clairplay .cb-sheet{background:var(--paper);border:1px solid var(--line);box-shadow:0 3px 0 #414e3012;border-radius:22px;padding:clamp(14px,3.5cqw,35px)}
.clairplay .cb-sheet h2,.clairplay .cb-heading{font-size:1.6em;font-weight:750;line-height:1.15;letter-spacing:-.03em}
.clairplay .cb-screen{max-width:780px;margin:0 auto}
.clairplay .cb-track{height:9px;overflow:hidden;border-radius:9px;background:#1f463121}
.clairplay .cb-track i{height:100%;display:block;background:var(--accent);transition:width .2s ease-out;border-radius:inherit}
.clairplay .cb-keys{display:grid;gap:8px;margin:0 auto;max-width:760px}
.clairplay .cb-keys>div{display:flex;gap:7px;justify-content:center}
.clairplay .cb-keys button{width:calc((100% - 63px)/10);background:white;border:1px solid var(--line);box-shadow:0 3px 0 #d5dacd;min-height:clamp(46px,6.6cqw,61px);border-radius:13px;font-size:1.45em;font-weight:750;position:relative;display:grid;place-items:center}
.clairplay .cb-keys .cb-erase{width:12%;color:var(--accent);background:var(--tint)}
.clairplay .cb-keys button:active:not(:disabled){box-shadow:0 1px 0 var(--line);transform:translateY(2px)}
.clairplay .cb-keys button:disabled{background:#e8e9e2;color:#697166;box-shadow:none;border-color:transparent}
.clairplay .cb-keys button.cb-wrong{color:#8f3722;background:#fae4db;text-decoration:line-through}
.clairplay .cb-keys button.cb-accept{background:var(--tint);box-shadow:0 3px var(--accent)}
.clairplay .cb-center{justify-content:center;text-align:center}
@media (hover:hover) {
  .clairplay .cb-button:not(:disabled):hover,.clairplay .cb-keys button:not(:disabled):hover{box-shadow:0 0 0 2px var(--accent)}
}
@container clairbox (max-width:600px){
  .clairplay .cb-button,.clairplay select{border-radius:12px;padding:.55em .74em;font-size:max(1rem,.92em)}
  .clairplay select{padding-right:2.5em}
  .clairplay .cb-sheet{border-radius:16px}
  .clairplay .cb-row{gap:8px}
  .clairplay .cb-group{gap:6px}
  .clairplay .cb-keys>div{gap:4px}
  .clairplay .cb-keys button{width:calc((100% - 36px)/10);border-radius:9px;font-size:1.22em}
}
@container clairbox (max-width:435px){
  .clairplay .cb-keys{grid-template-columns:repeat(7,minmax(0,1fr));gap:7px 5px}
  .clairplay .cb-keys>div{display:contents}
  .clairplay .cb-keys button,.clairplay .cb-keys .cb-erase{width:100%;min-height:43px}
  .clairplay .cb-keys .cb-erase{grid-column:span 2}
  .clairplay .cb-sheet h2{font-size:1.35em}
}
.stage.is-full .clairplay{
  margin:auto;min-height:var(--game-h);width:100%;max-width:1100px;
  padding:clamp(7px,1.5vmin,20px);align-content:safe center
}
.stage.is-full .cb-keys button{min-height:clamp(45px,calc(var(--game-h)*.079),69px)}
@media(max-height:700px){
 .stage.is-full .cb-keys{gap:5px}
 .stage.is-full .cb-keys button{min-height:clamp(40px,calc(var(--game-h)*.071),46px)}
}
@media(orientation:landscape) and (max-height:640px){
 .stage.is-full .cb-keys{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}
 .stage.is-full .cb-keys>div{display:contents}
 .stage.is-full .cb-keys button,.stage.is-full .cb-keys .cb-erase{
    width:100%;min-height:clamp(36px,calc(var(--game-h)*.134),55px);font-size:1.2em;border-radius:10px
 }
 .stage.is-full .cb-keys .cb-erase{grid-column:span 2}
}
@media(prefers-reduced-motion:reduce){.clairplay *{animation:none!important;transition:none!important}}
`
