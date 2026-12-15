/* Moteur déterministe indépendant de l'interface. */
const Engine = (() => {
  const normalize = s => s.replace(/œ/g,'oe').replace(/Œ/g,'OE').replace(/æ/g,'ae').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
  const letters = s => [...new Set(normalize(s).replace(/[^A-Z]/g,''))];
  function random(seed) { let n = seed >>> 0; return () => { n += 0x6D2B79F5; let t=n; t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296; }; }
  function puzzle(text, seed, difficulty='normal') {
    const chars = letters(text), rng=random(seed), numbers=Array.from({length:26},(_,i)=>i+1);
    for(let i=25;i>0;i--){const j=Math.floor(rng()*(i+1));[numbers[i],numbers[j]]=[numbers[j],numbers[i]];}
    const code=Object.fromEntries(chars.map((c,i)=>[c,numbers[i]]));
    const ranked=chars.map(c=>({c, n:[...normalize(text)].filter(x=>x===c).length, r:rng()})).sort((a,b)=>b.n-a.n||a.r-b.r);
    const ratio = difficulty==='easy' ? .44 : difficulty==='hard' ? .12 : .27;
    const known=ranked.slice(0,Math.max(1,Math.min(chars.length-1,Math.floor(chars.length*ratio)))).map(x=>x.c);
    return {text, plain:normalize(text),chars,code,known};
  }
  function restore(p,saved){const known=new Set(p.known);if(saved&&Array.isArray(saved.known))for(const c of saved.known)if(p.chars.includes(c))known.add(c);return known;}
  function guess(p,known,selected,letter){if(!p.chars.includes(selected)||known.has(selected))return 'ignored';if(normalize(letter)!==selected)return 'wrong';known.add(selected);return known.size===p.chars.length?'complete':'correct';}
  function dayKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
  function daySeed(key){return [...key].reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,7);}
  function chooseUnseen(pool,visited,last,rng=Math.random){
    let candidates=pool.filter(i=>!visited.includes(i));
    if(candidates.length>1)candidates=candidates.filter(i=>i!==last);
    return candidates.length?candidates[Math.floor(rng()*candidates.length)]:null;
  }
  return {normalize,letters,random,puzzle,restore,guess,dayKey,daySeed,chooseUnseen};
})();
if(typeof module!=='undefined')module.exports=Engine;
export default Engine;
