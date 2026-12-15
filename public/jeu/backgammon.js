/*
 * A single traditional game, without the doubling cube.
 * Coordinates are from Ivory's seat. Ivory descends from 24 to 1.
 * Point 0 denotes the bar, 25 the bear-off tray, for either side.
 */
const BAR = 0, OFF = 25
const sign = side => side ? -1 : 1
const pointOf = (side, pips) => side ? 25 - pips : pips
const count = (b, side, p) => Math.max(0, sign(side) * b.points[p])
const occupied = (b, side, distance) => count(b, side, pointOf(side, distance))

function start(mode = 'cpu') {
  const b = { v: 1, mode, points: Array(25).fill(0), off: [0,0], bar: [0,0],
    side: -1, dice: [], played: [], turns: [0,0] }
  for (const [p,n] of [[24,2],[13,5],[8,3],[6,5]]) {
    b.points[p] = n
    b.points[25-p] = -n
  }
  return b
}

function roll(b, first, second) {
  const opening = b.side < 0
  if (b.dice.length || b.off.includes(15) || (opening && first === second)) return b
  const side = opening ? Number(first < second) : b.side
  const turns = b.turns.slice()
  turns[side]++
  return {...b, side, turns, dice: first === second ? Array(4).fill(first) : [first, second], played: []}
}

// Each challenge uses the same deterministic stream for both participants.
// The roll number is already saved with the board, so reloading never rerolls.
function nextRoll(b,seed) {
  let state = (seed + Math.imul(b.turns[0]+b.turns[1],0x9e3779b9))>>>0
  const die = ()=>{
    if (!seed) return 1+Math.floor(Math.random()*6)
    state = (state+0x6d2b79f5)>>>0
    let z = Math.imul(state^(state>>>15),state|1)
    z ^= z+Math.imul(z^(z>>>7),z|61)
    return 1+Math.floor(((z^(z>>>14))>>>0)*6/4294967296)
  }
  const a=die()
  let c=die()
  if (b.side<0 && a===c) {
    let attempts=0
    while (c===a && attempts++<30) c=die()
    if (c===a) c=c%6+1
  }
  return roll(b,a,c)
}

function remaining(b) {
  const dice = b.dice.slice()
  for (const m of b.played) dice.splice(dice.indexOf(m.die),1)
  return dice
}

function movesFor(b, die) {
  const side = b.side
  const list = []
  const enter = (from, to) => {
    const n = count(b, 1-side, to)
    if (n <= 1) list.push({from, to, die, hit: n === 1})
  }
  if (b.bar[side]) {
    enter(BAR, pointOf(side, 25-die))
    return list
  }
  let farthest = 0
  for (let d=24; d>0; d--) {
    if (!occupied(b, side, d)) continue
    farthest ||= d
    const from = pointOf(side, d)
    if (d > die) enter(from, pointOf(side,d-die))
    else if (farthest <= 6 && (d === die || d === farthest)) {
      list.push({from, to:OFF, die, hit:false})
    }
  }
  return list
}

function move(b, m, undo = false) {
  const {side} = b
  const steps = undo ? -1 : 1
  const points = b.points.slice(), bar = b.bar.slice(), off = b.off.slice()
  if (m.from === BAR) bar[side] -= steps
  else points[m.from] -= sign(side)*steps
  if (m.to === OFF) off[side] += steps
  else {
    if (m.hit) bar[1-side] += steps
    points[m.to] += sign(side)*steps*(m.hit ? 2 : 1)
  }
  return {...b, points, bar, off, played: undo ? b.played.slice(0,-1) : b.played.concat(m)}
}

// Keep only turns which spend as many dice as possible. If just one die
// fits, the higher one is mandatory whenever it can be played.
function routes(b) {
  const leaves = []
  let longest = 0
  const initial = b.played.length
  function visit(pos, dice) {
    let found = false
    for (let i=0; i<dice.length; i++) {
      if (i && dice[i] === dice[i-1]) continue
      const next = dice.slice()
      next.splice(i,1)
      for (const m of movesFor(pos, dice[i])) {
        found = true
        visit(move(pos,m), next)
      }
    }
    if (!found && pos.played.length > initial) {
      if (pos.played.length > longest) {
        leaves.length = 0
        longest = pos.played.length
      }
      if (longest === pos.played.length) leaves.push(pos)
    }
  }
  visit(b, remaining(b))
  if (longest === initial+1) {
    const high = Math.max(...leaves.map(end=>end.played[initial].die))
    return leaves.filter(end=>end.played[initial].die === high)
  }
  return leaves
}

function legal(b) {
  const index = b.played.length
  const first = new Map()
  for (const result of routes(b)) {
    const m = result.played[index]
    const key = m.from*26+m.to
    // Identical bear-offs with two playable dice consume the exact die first.
    if (!first.has(key) || m.die < first.get(key).die) first.set(key,m)
  }
  return [...first.values()]
}

function finishTurn(b) {
  if (!b.dice.length || b.off.includes(15) || legal(b).length) return b
  return {...b, side: 1-b.side, dice: [], played: []}
}

function pips(b,side) {
  let total = 25*b.bar[side]
  for (let d=1; d<=24; d++) total += d*occupied(b, side,d)
  return total
}

function outcome(b) {
  const side = b.off.indexOf(15)
  if (side < 0) return null
  const other = 1-side
  let trapped = b.bar[other] > 0
  for (let d=19; d<=24; d++) if (occupied(b,other,d)) trapped = true
  const factor = b.off[other] ? 1 : trapped ? 3 : 2
  const bonus = Math.max(0,500-10*b.turns[side])
  const score = b.mode === 'cpu' && side === 0 ? 1000*factor + bonus : 0
  return {side, factor, bonus, score}
}

// Evaluate full turns rather than taking the first legal move. Hold primes
// in contact positions, race for the exit once the two armies have crossed.
function value(b) {
  const side = b.side
  if (b.off[side] === 15) return 100000
  let last = b.bar[1-side] ? 0 : 25
  for (let i=1; i<=24 && last===25; i++) {
    if (occupied(b,1-side,25-i)) last = i
  }
  let result = pips(b,1-side)-pips(b,side)+9*b.bar[1-side]
  let prime = 0
  for (let i=1; i<=24; i++) {
    const n = occupied(b,side,i)
    if (n >= 2 && i > last) {
      result += 4 + (i<=6 ? 2 : 0) + 2.4*prime - Math.max(0,n-3)*1.8
      prime++
    } else {
      prime = 0
      if (n===1 && i>last) {
        let risk = 0
        for(let d=1; d<=6 && d<=i; d++) {
          if (d===i ? b.bar[1-side] : occupied(b,1-side,25-i+d)) risk++
        }
        result -= (risk ? 4+2*risk : 1.4) * (1.3-i/32)
      }
    }
    result -= n*i*i/290
  }
  return result + 6*b.off[side]
}

function best(b) {
  const index = b.played.length
  let move, top = -Infinity
  for (const end of routes(b)) {
    const score = value(end)
    if (score > top) {
      top = score
      move = end.played[index]
    }
  }
  return move
}

function restore(b) {
  if (b?.v !== 1 || !['cpu','local'].includes(b.mode) || ![-1,0,1].includes(b.side)) return start()
  const array = (a,size,limit) => Array.isArray(a) && size.includes(a.length) &&
    a.every(n=>Number.isInteger(n) && Math.abs(n)<=limit)
  if (!array(b.points,[25],15) || b.points[0] || !array(b.off,[2],15) || !array(b.bar,[2],15)
    || !array(b.turns,[2],1e6) || !array(b.dice,[0,2,4],6) || b.dice.some(d=>d<1)
    || !Array.isArray(b.played) || b.played.length>b.dice.length
    || (b.side===-1 && b.dice.length)) return start()
  for (const side of [0,1]) {
    const total = b.points.reduce((n,_,i)=>n+count(b,side,i),0)
    if (b.off[side]<0 || b.bar[side]<0 || b.turns[side]<0 || total + b.bar[side] + b.off[side] !== 15) return start()
  }
  const dice = b.dice.slice()
  for (const m of b.played) {
    if (!m || !Number.isInteger(m.from) || !Number.isInteger(m.to) ||
      m.from<0 || m.from>24 || m.to<1 || m.to>25 || !dice.includes(m.die) ||
      typeof m.hit !== 'boolean') return start()
    dice.splice(dice.indexOf(m.die),1)
  }
  return b
}

export const rules = {start, roll, nextRoll, movesFor, move, remaining, legal, finishTurn, pips, outcome, best, restore}

const css = `
.bgm{--ink:#202126;--navy:#17243b;--red:#ff5632;--line:#e4e0d9;--cream:#fffdf9;font:inherit;color:var(--ink);max-width:1120px;margin:0 auto;container-type:inline-size}
.bgm *,.bgm *::before,.bgm *::after{box-sizing:border-box}
.bgm button{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-width:0;min-height:0;padding:0;margin:0;border:0;background:transparent;color:inherit;box-shadow:none;text-transform:none;font:inherit;font-weight:700;letter-spacing:inherit;line-height:1.15;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-tap-highlight-color:transparent}
.bgm button:disabled{opacity:1;cursor:default}
.bgm button:focus-visible{outline:3px solid #1477e9;outline-offset:3px;z-index:5}
.bgm svg{display:block;flex-shrink:0;width:1.15em;height:1.15em}
.bgm-body{display:grid;grid-template-columns:minmax(0,1fr) clamp(242px,24.5%,276px);gap:clamp(16px,2.2vw,28px);align-items:center}
.bgm-board{container-type:inline-size}
.bgm-frame{position:relative;margin:0;isolation:isolate;font-size:1cqw;aspect-ratio:1.42;display:flex;padding:3.85em 2em;user-select:none;border-radius:2.1em;background:
linear-gradient(112deg,transparent 8%,#ffd59835 17%,transparent 31% 68%,#ffc5861d 78%,transparent 89%),
repeating-radial-gradient(ellipse 42em 1.05em at 71% 64%,#e8904b17,#28060421 .16em,transparent .26em .42em),
repeating-linear-gradient(179deg,#ffb57217 0 .14em,#49180524 .34em .54em,transparent .57em 1.06em),
linear-gradient(115deg,#492317,#93512b 26%,#4c1d10 51%,#7c3c1f 79%,#3e1b14);
box-shadow:inset 0 0 0 .18em #34190e,inset 0 .5em .22em #ffcd8ba8,inset 0 -.52em .38em #38110ddd,inset 0 0 1.8em #361700aa,0 .56em 0 #321812,0 2em 3em -.8em #49220852,0 .8em .65em #32170030}
.bgm-frame::after{content:'';position:absolute;inset:.63em;pointer-events:none;border:.1em solid #e6b37399;border-radius:1.6em;box-shadow:0 .13em #361a1099,inset 0 .14em #320d0899}
.bgm-frame::before{content:'';position:absolute;inset:1.65em .96em;z-index:-1;background:radial-gradient(circle,#fff6c1 0 .13em,#ebbd72 .23em,#81511b .37em,#472513 .48em,transparent .5em) left top/1em 1em no-repeat,radial-gradient(circle,#ffebba 0 .13em,#ebbd72 .23em,#81511b .37em,#472513 .48em,transparent .5em) right top/1em 1em no-repeat,radial-gradient(circle,#fff5c3 0 .13em,#ebbd72 .23em,#81511b .37em,#472513 .48em,transparent .5em) left bottom/1em 1em no-repeat,radial-gradient(circle,#fff5c3 0 .13em,#ebbd72 .23em,#81511b .37em,#472513 .48em,transparent .5em) right bottom/1em 1em no-repeat}
.bgm-field{display:grid;position:relative;grid-template-columns:repeat(6,1fr) .94fr repeat(6,1fr) 1.14fr;grid-template-rows:1fr 1fr;width:100%;border-radius:.5em;box-shadow:0 0 0 .25em #562916,0 .38em .22em #ebac76}
.bgm-felt{position:absolute;inset:0 8.03% 0 0;z-index:-1;background:repeating-linear-gradient(48deg,#9c641209 0 .12em,transparent .16em .37em),repeating-linear-gradient(-48deg,#9c641209 0 .12em,transparent .16em .37em),radial-gradient(ellipse at 50% 45%,#fff7dd,#f3d9aa 78%,#c99764);box-shadow:inset 0 0 2em #5727004d,inset 0 .2em .5em #50200d77}
.bgm-felt .bgm-rose{position:absolute;top:50%;left:23.18%;width:9em;height:9em;transform:translate(-50%,-50%);color:#ab763f;opacity:.5}
.bgm-felt .bgm-rose + .bgm-rose{left:76.82%}
.bgm-field::after{content:'';position:absolute;inset:0 8.03% 0 0;box-shadow:inset .3em .65em 1.2em #39100850,inset 0 -.25em .55em #51200936;pointer-events:none}
.bgm .bgm-point{position:relative;display:block;width:100%;height:100%;font-size:inherit;border-radius:0;transition:none;transform:none;outline-offset:-2px;touch-action:manipulation}
.bgm .bgm-point[data-origin]{touch-action:none}
.bgm .bgm-point:focus-visible{outline-offset:-3px}
.bgm-wedge{position:absolute;display:block;inset:0 1.2% 16%;background:linear-gradient(90deg,#0d1828,#244568 48%,#112a48 51%,#0b172a);clip-path:polygon(0 0,100% 0,50% 100%);pointer-events:none}
.bgm-red .bgm-wedge{background:linear-gradient(90deg,#ab331d,#e76339 48%,#c64220 51%,#a82c16)}
.bgm-wedge::after{content:'';position:absolute;inset:0 8% 12%;background:linear-gradient(#fff0ccaa,#ffd79673);clip-path:polygon(0 0,50% 100%,100% 0,50% 90%)}
.bgm-wedge::before{content:'';position:absolute;inset:6% 34% auto;height:14%;background:#ffdea6b8;clip-path:polygon(50% 0,100% 35%,50% 100%,0 35%,50% 0,50% 14%,17% 36%,50% 81%,83% 36%,50% 14%)}
.bgm-south .bgm-wedge{transform:rotate(180deg);inset:16% 1.2% 0}
.bgm-num{display:flex;align-items:center;justify-content:center;position:absolute;bottom:100%;height:3.85cqw;width:100%;font-size:clamp(.65rem,1.87cqw,.95rem);font-weight:750;color:#ffe9ca;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #4e291d}
.bgm-south .bgm-num{top:100%;bottom:auto}
.bgm-point[data-origin] .bgm-num{color:white}
.bgm-point[data-origin] .bgm-num::after{content:'';position:absolute;bottom:.22cqw;height:.41cqw;min-height:2px;background:#ffe993;width:65%;border-radius:1em}
.bgm-south[data-origin] .bgm-num::after{bottom:auto;top:.22cqw}
.bgm .bgm-bar{background:repeating-linear-gradient(93deg,#70381860 0 .24em,transparent .25em .87em),linear-gradient(90deg,#532611,#ab663b 7%,#844321 88%,#50230f);box-shadow:-.12em 0 .24em #3315055c,.13em 0 .24em #3315055c}
.bgm-strap{position:absolute;inset:3% 6% auto;height:9%;border-radius:.31em;background:repeating-linear-gradient(90deg,transparent 0 14%,#80461366 16% 18%,transparent 19% 34%),linear-gradient(180deg,#925f24,#ffeeb9 18%,#c99752 68%,#af7737 85%,#80541e);box-shadow:0 .14em .22em #40170686}
.bgm-south .bgm-strap{top:auto;bottom:3%}
.bgm .bgm-tray{background:repeating-linear-gradient(89deg,transparent 0 .81em,#a4533022 .86em 1.32em),linear-gradient(100deg,#6e3c28,#4e2a1c);box-shadow:inset .52em .3em .76em #201207aa,inset -.08em -.14em #dea374;border:.55em solid #935331;border-right:0}
.bgm .bgm-tray.bgm-south{border-bottom:0}
.bgm .bgm-tray:not(.bgm-south){border-top:0}
.bgm-out{position:absolute;left:8%;width:84%;height:5.7%;border-radius:1em;border:1px solid #20150f80;background:linear-gradient(#fffdf3,#e5ceae)}
.bgm-out.bgm-blue{background:linear-gradient(#556486,#0f192f)}
.bgm-tray svg{color:#f4c18b88;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:3.75em;height:3.75em}
.bgm-puck{display:block;width:91%;aspect-ratio:1;position:absolute;left:4.5%;pointer-events:none;background:radial-gradient(circle at 41% 32%,#fffef9,#ffefd1 67%,#d1ac7b 74%,#fdfada);border-radius:100%;box-shadow:inset 0 .15cqw .13cqw white,inset 0 -.17cqw .15cqw #a77a534d,0 .44cqw #bc8557,0 0 0 .1cqw #754f2c99,0 .56cqw 0 .08cqw #6741259e,0 .84cqw .64cqw #552e1277}
.bgm-puck::before{content:'';position:absolute;inset:13%;border-radius:100%;box-shadow:inset 0 .2cqw .19cqw #ab794257,0 .21cqw .14cqw #ffffffcc,0 0 0 .1cqw #c8a47a94}
.bgm-puck.bgm-blue{background:radial-gradient(circle at 41% 30%,#435b80,#233858 58%,#15243e 71%,#263d5f);box-shadow:inset 0 .16cqw .13cqw #70809b,inset 0 -.22cqw .15cqw #081022,0 .41cqw #101b2c,0 0 0 .08cqw #0008,0 .52cqw 0 .08cqw #160f0c99,0 .81cqw .69cqw #16121b80}
.bgm-blue.bgm-puck::before{box-shadow:inset 0 .16cqw .2cqw #0008,0 .17cqw .14cqw #7897beaa,0 0 0 .08cqw #0d1d39}
.bgm-puck::before{background:radial-gradient(ellipse at 66% 94%,#fff5c28a,transparent 60%),linear-gradient(146deg,#c29f6a63,transparent 44% 64%,#fff8dc94)}
.bgm-puck.bgm-blue::before{background:radial-gradient(ellipse at 62% 110%,#598ed1,transparent 65%),linear-gradient(146deg,#06162e,#153354 58%,#18304c)}
.bgm-puck::after{content:'';position:absolute;inset:1%;border-radius:50%;background:
 radial-gradient(ellipse 37% 15% at 50% 9%,#fff9,transparent),
 radial-gradient(ellipse 41% 20% at 50% 29%,#fff7,#fff1 88%,transparent 93%),
 radial-gradient(ellipse 19% 23% at 55% 97%,#ffedbd91,transparent);
 transform:rotate(-34deg)}
.bgm-puck b{position:absolute;inset:0;display:grid;place-items:center;font-size:clamp(.7rem,2.42cqw,1.5rem);color:#4b331f;z-index:1}
.bgm-blue.bgm-puck b{color:#fff}
.bgm-point[data-origin] .bgm-puck:last-child{outline:.29em solid #ffdc61;outline-offset:.14em}
.bgm .bgm-point.bgm-selected .bgm-puck:last-child{outline:.54em solid #00ddbd;outline-offset:.06em;transform:translateY(-.44em)}
@media(hover:hover){
  .bgm .bgm-point[data-origin]:hover .bgm-puck:last-child{transform:translateY(-.44em)}
  .bgm .bgm-point:not(:disabled):hover{background-color:#fffffc42}
  .bgm button.bgm-cta:hover{filter:brightness(1.09)}
  .bgm .bgm-sub button:enabled:hover,.bgm button.bgm-reset:hover{background:#e8e4de}
}
.bgm-target{display:grid;place-items:center;position:absolute;left:7%;width:86%;aspect-ratio:1;background:#087d6a;color:white;border-radius:50%;box-shadow:0 0 0 .34em white,0 .7em 1em #002e2b50;z-index:2;animation:bgm-pop .18s ease-out}
.bgm-target.bgm-suggest{background:#05544f;box-shadow:0 0 0 .33em #fff,0 0 0 .73em #10e7aa}
.bgm-target b{font-size:clamp(.78rem,2.6cqw,1.4rem);font-weight:800}
.bgm-dices{display:flex;align-items:center;gap:1.23em;position:absolute;pointer-events:none;left:21.3%;top:50%;transform:translate(-50%,-50%);z-index:3}
.bgm-dices.bgm-east{left:70%}
.bgm-die{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);place-items:center;background:linear-gradient(145deg,#fff,#fff9e3);width:7.15em;aspect-ratio:1;padding:.9em;border-radius:1.35em;box-shadow:0 .5em 0 #ba8f60,0 .68em 0 #80522d,0 .94em 1.2em #4f261b66,0 0 0 .13em #8b5b2833;color:#202b42;transform:rotate(-7deg);position:relative}
.bgm-die:nth-child(even){transform:rotate(7deg)}
.bgm-die.bgm-blue{background:linear-gradient(125deg,#334b70,#1a2c46);box-shadow:0 .5em 0 #0b1c34,0 .69em 0 #051026,0 .98em 1em #110d1577;color:white}
.bgm-die::before{content:'';position:absolute;inset:.1em;pointer-events:none;border-radius:inherit;box-shadow:inset .14em .22em .2em #ffffff69,inset -.2em -.27em .26em #090a202b;background:linear-gradient(157deg,#fff3,transparent 49%)}
.bgm-die i{position:relative;width:78%;aspect-ratio:1;background:currentColor;border-radius:50%;box-shadow:inset .08em .15em .16em #0006,0 .1em .07em #fff7}
.bgm-die.bgm-spent{opacity:.42}
.bgm-die.bgm-rolling{animation:bgm-roll .48s cubic-bezier(.18,.75,.23,1)}
.bgm-board .bgm-ghost{z-index:10;pointer-events:none;position:absolute}
.bgm-panel{display:flex;flex-direction:column;gap:17px}
.bgm-controls,.bgm-sub,.bgm-tabs{display:flex;gap:6px;align-items:center}
.bgm .bgm-reset{display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;width:42px;height:42px;font-size:1.04rem;flex-shrink:0}
.bgm .bgm-tabs{background:#eae7e0;border-radius:25px;padding:4px;gap:2px;width:100%;font-size:.875rem}
.bgm .bgm-tabs button{border-radius:22px;min-height:36px;color:#625f59;flex:1}
.bgm .bgm-tabs button[aria-pressed=true]{color:var(--ink);background:#fff;box-shadow:0 1px 3px #31230626}
.bgm-players{display:grid;gap:9px}
.bgm-player{display:grid;grid-template-columns:36px 1fr auto;align-items:center;gap:9px;padding:14px 12px;border:1px solid var(--line);background:var(--cream);border-radius:16px}
.bgm-player,.bgm-turn{background:linear-gradient(155deg,#fffffd,#faf5e9);box-shadow:inset 0 1px white,0 2px 1px #58300510,0 5px 12px -8px #2b130733}
.bgm-player.bgm-active{border-color:#122139;color:#fff8e9;background:linear-gradient(135deg,#324b68,#192d48 65%,#102139);box-shadow:inset 0 1px #ffffff38,inset 0 -2px #07122b66,0 3px 8px #101f3826}
.bgm-player.bgm-active :is(small,.bgm-total span){color:#ffe0a6}
.bgm-player .bgm-puck{position:relative;left:0;width:34px;container-type:inline-size;outline:1px solid #3c230836;box-shadow:inset 0 1px 1px #fff6,0 2px 0 #855e3f,0 4px 5px #34231633}
.bgm-player .bgm-puck.bgm-blue{box-shadow:inset 0 1px 1px #fff5,0 2px 0 #12213b,0 4px 5px #34231633}
.bgm-player .bgm-puck::before{box-shadow:inset 0 1px 2px #492e1244,0 1px 1px #fff6,0 0 0 1px #432b1433}
.bgm-player strong{display:block;font-size:1rem;font-weight:800}
.bgm-player small,.bgm-turn small{display:block;font-size:.81rem;font-weight:550;color:#706b63;line-height:1.38}
.bgm-player .bgm-total{text-align:right;font-variant-numeric:tabular-nums}
.bgm-total b{font-size:1.2rem}
.bgm-total span{color:#6b665f;font-size:.875rem}
.bgm-turn{padding:18px;border:1px solid var(--line);border-radius:18px;text-align:left}
.bgm-turn .bgm-lead,.bgm-dialog .bgm-lead{font-size:1.25rem;font-weight:800;letter-spacing:-.03em;line-height:1.25;margin:0}
.bgm-turn p,.bgm-dialog p{color:#565550;font-weight:500;line-height:1.42;font-size:.95rem;margin:6px 0 16px}
.bgm-turn p{min-height:4.3em}
.bgm .bgm-cta,.bgm-dialog .bgm-cta{width:100%;background:var(--red);color:#26180e;border-radius:13px;font-weight:800;font-size:1rem;min-height:47px;box-shadow:inset 0 -3px #77200f24;padding:8px;transition:filter .13s,transform .13s}
.bgm .bgm-cta:active:enabled{transform:translateY(2px)}
.bgm .bgm-cta:enabled{background:linear-gradient(#ff9663,#ff7043 49%,#ff6238);box-shadow:inset 0 1px #ffc39c,inset 0 -2px #e54b21,0 2px #aa3414,0 5px 8px -3px #94331e52}
.bgm .bgm-tabs{box-shadow:inset 0 2px 4px #39150920}
.bgm .bgm-reset{background:linear-gradient(#fff,#f8f3ea);box-shadow:0 2px 0 #e2dbce}
.bgm .bgm-cta:disabled{background:#f2eee7;color:#5d5a56;box-shadow:none}
.bgm-remaining{display:flex;align-items:center;justify-content:center;gap:6px}
.bgm-remaining > i{display:grid;place-items:center;border-radius:6px;font-size:.95rem;font-style:normal;color:var(--cream);background:var(--navy);height:26px;width:26px}
.bgm-sub{margin-top:7px}
.bgm .bgm-sub button{font-size:.89rem;min-height:38px;flex:1;border-radius:9px}
.bgm .bgm-sub button:disabled{color:#938e86}
.bgm .bgm-dialog{color:inherit;position:fixed;inset:0;margin:auto;max-width:min(360px,92vw);width:100%;background:var(--cream);border-radius:22px;padding:24px;border:1px solid var(--line);box-shadow:0 24px 80px #23160b2e}
.bgm-dialog::backdrop{background:#17151066;backdrop-filter:blur(3px)}
.bgm-dialog button.bgm-cancel{min-height:44px;width:100%;margin-top:4px}
@keyframes bgm-pop{from{transform:scale(.62);opacity:.2}}
@keyframes bgm-roll{
 from{transform:perspective(28em) translateY(-2em) rotateZ(-195deg) rotateX(68deg) scale(1.23)}
 45%{transform:perspective(28em) translateY(.22em) rotateZ(-53deg) rotateY(-27deg) scale(.93)}
 69%{transform:perspective(28em) translateY(-.46em) rotateZ(-16deg) rotateX(17deg)}
 88%{transform:translateY(.08em) rotateZ(9deg)}
}
@container(max-width:825px){
  .bgm-body{grid-template-columns:1fr;gap:20px;max-width:680px;margin:auto}
  .bgm-panel{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .bgm-players{grid-area:1/1}
  .bgm-controls{grid-area:2/1}
  .bgm-turn{grid-area:1/2/3/3;padding:14px}
  .bgm-turn p{margin-bottom:10px}
}
@container(max-width:535px){
  .bgm-frame{aspect-ratio:1.16;padding:5.2em 1.1em}
  .bgm-board .bgm-num{height:5.2cqw}
  .bgm-panel{display:flex;gap:11px}
  .bgm-players{display:flex;order:-2;gap:6px}
  .bgm-player{flex:1;grid-template-columns:22px 1fr auto;gap:5px;padding:8px;border-radius:12px}
  .bgm-player .bgm-puck{width:21px}
  .bgm-player strong,.bgm-total b{font-size:.92rem}
  .bgm-player small,.bgm-total span{font-size:.76rem}
  .bgm-turn{order:-1;padding:13px}
  .bgm-turn .bgm-lead{font-size:1.13rem}
  .bgm-turn p{min-height:auto;font-size:.93rem;margin:4px 0 10px}
  .bgm-turn .bgm-cta{min-height:42px}
  .bgm-sub{margin-top:4px}
  .bgm-turn .bgm-sub button{min-height:35px}
  .bgm-board .bgm-puck{width:97%;left:1.5%}
  .bgm-board .bgm-die{width:7.9em}
}
@container(max-width:335px){
  .bgm-player{grid-template-columns:1fr auto}
  .bgm-player .bgm-puck{display:none}
}
.stage.is-full .bgm{
  min-height:var(--game-h);max-width:1510px;width:100%;padding:clamp(7px,1.3vmin,16px);
  align-content:safe center
}
.stage.is-full .bgm-board{width:min(100%,calc((var(--game-h) - 36px)*1.42));margin:auto}
@media(orientation:portrait){
  .stage.is-full .bgm{max-width:842px}
  .stage.is-full .bgm-body{max-width:none;gap:clamp(11px,2vh,22px)}
  .stage.is-full .bgm-board{width:min(100%,max(300px,calc((var(--game-h) - 316px)*1.16)))}
  .stage.is-full .bgm-frame{aspect-ratio:1.16}
  .stage.is-full .bgm-panel{gap:8px}
  .stage.is-full .bgm-turn{padding:10px}
  .stage.is-full .bgm-turn p{margin:4px 0 7px}
}
@media(orientation:portrait) and (max-height:640px){
  .stage.is-full .bgm-panel{gap:5px}
  .stage.is-full .bgm-frame{aspect-ratio:1.28}
  .stage.is-full .bgm-player,.stage.is-full .bgm-turn{padding:6px}
  .stage.is-full .bgm-turn p{font-size:.84rem;line-height:1.25}
}
@media(orientation:landscape) and (max-width:860px),(orientation:landscape) and (max-height:616px){
  .stage.is-full .bgm-body{
    max-width:none;grid-template-columns:minmax(0,1fr) clamp(207px,34cqw,310px);
    gap:clamp(9px,2cqw,22px);margin:auto;width:min(100%,calc(var(--game-h)*1.42 + 304px))
  }
  .stage.is-full .bgm-board{width:min(100%,calc((var(--game-h) - 21px)*1.42))}
  .stage.is-full .bgm-frame{aspect-ratio:1.42;padding:3.85em 2em}
  .stage.is-full .bgm-board .bgm-num{height:3.85cqw}
  .stage.is-full .bgm-panel{display:flex;gap:8px}
  .stage.is-full .bgm-controls{order:2}
  .stage.is-full .bgm-players{grid-template-columns:1fr 1fr;gap:5px}
  .stage.is-full .bgm-player{display:grid;grid-template-columns:16px 1fr;gap:1px 5px;padding:7px;border-radius:10px}
  .stage.is-full .bgm-player .bgm-puck{width:16px;display:block}
  .stage.is-full .bgm-player>div:not(.bgm-total){display:contents}
  .stage.is-full .bgm-player strong{font-size:clamp(12px,1.91cqw,16px)}
  .stage.is-full .bgm-player small{grid-column:1/3;grid-row:2;font-size:12px}
  .stage.is-full .bgm-total{grid-area:2/2;align-self:center}
  .stage.is-full .bgm-total small{display:none}
  .stage.is-full .bgm-total b,.stage.is-full .bgm-total span{font-size:13px}
  .stage.is-full .bgm-turn{padding:9px}
  .stage.is-full .bgm-turn .bgm-lead{font-size:1.05rem}
  .stage.is-full .bgm-turn p{font-size:.875rem;line-height:1.25;margin:3px 0 7px;min-height:2.5em}
  .stage.is-full .bgm-turn .bgm-cta{min-height:40px;padding:5px}
  .stage.is-full .bgm-sub{margin-top:4px;gap:0}
  .stage.is-full .bgm-sub button{min-height:36px;font-size:.81rem;gap:4px}
  .stage.is-full .bgm-tabs{font-size:.81rem}
}
@media(orientation:landscape) and (max-height:360px){
  .stage.is-full .bgm-panel{gap:4px}
  .stage.is-full .bgm-turn{padding:6px}
  .stage.is-full .bgm-player{padding:4px 6px}
  .stage.is-full .bgm-turn p{font-size:13px;margin:2px 0 5px}
}
@media(prefers-reduced-motion:reduce){
  .bgm *{transition:none!important;animation:none!important}
}
`

const icons = {
  reset:'<path d="M3 11a9 9 0 1 1 2.4 7.1M3 4v7h7"/>',
  undo:'<path d="M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2"/>',
  hint:'<path d="M9 17c0-4-4-3-4-8a7 7 0 0 1 14 0c0 5-4 4-4 8zm1 4h4"/>',
  die:'<rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3.3" d="M8 8h.1M16 8h.1M8 16h.1M16 16h.1M12 12h.1"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  tray:'<path d="M6 4v16m0-15h12l-2 5 2 5H6"/>'
}
const svg = key => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`
const color = side => side===1 ? ' bgm-blue' : ''
const spots = [[],[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]]
const arrayOf = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')

const compass = '<svg aria-hidden="true" class="bgm-rose" viewBox="-50 -50 100 100" fill="none" stroke="currentColor">'+
  '<circle r="33" stroke-width="1.5"/><circle r="37" stroke-dasharray="1.6 2.03"/>'+
  Array.from({length:8},(_,i)=>'<path transform="rotate('+45*i+') scale('+(i%2 ? .66 : 1)+')" fill="currentColor" d="M0 -49 6 -6 0 -13 -6 -6Z M0 -13 0 -49 -6 -6Z" fill-rule="evenodd"/>').join('')+
  '<circle r="5" fill="currentColor"/></svg>'

export function mount(root,api) {
  const localize = (fr,en) => api.lang==='en' ? en : fr
  const shade = side => side ? localize('Marine','Navy') : localize('Ivoire','Ivory')
  const title = localize('Nouvelle partie','New game')
  const barLabel = localize('Barre','Bar')
  const offLabel = localize('Sortie','Bear off')
  const modes = {cpu:localize('Solo','Solo'),local:localize('À deux','Two players')}
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const seed = api.seed>>>0
  if (seed) {
    delete modes.local
    modes.cpu = localize('Défi contre l’IA','AI challenge')
  }
  let b = restore(api.load())
  if ((b.seed||0)!==seed || (seed && b.mode!=='cpu')) b=start()
  b.seed = seed
  let selected = null, hint = null, pending = null, timer = null, rolling = false
  let drag = null, choices = [], active = true
  const holder = document.createElement('div')
  holder.className='bgm'
  holder.lang=api.lang==='en'?'en':'fr'
  holder.innerHTML = `<style>${css}</style><div class="bgm-stage"></div>
  <dialog class="bgm-dialog" aria-label="${title}">
    <h3 class="bgm-lead">${title} ?</h3>
    <p>${localize('La partie en cours sera remplacée.','This will replace the game in progress.')}</p>
    <button class="bgm-cta" data-go="accept">${localize('Commencer','Start a new game')}</button>
    <button class="bgm-cancel" data-go="cancel" autofocus>${localize('Continuer la partie','Keep playing')}</button>
  </dialog>`
  root.replaceChildren(holder)
  const stage = holder.querySelector('.bgm-stage')
  const dialog = holder.querySelector('dialog')
  const solo = ()=>b.mode==='cpu'
  const robot = ()=>solo() && b.side===1
  const name = side => solo() ? (side ? localize('Ordinateur','Computer') : localize('Vous','You')) : shade(side)
  const first = ()=>b.turns[0]+b.turns[1]===1 && b.dice.length > 0
  const loc = p=>p===BAR?barLabel:p===OFF?offLabel:localize('Flèche ','Point ')+p
  const moveText = m => localize('Dé '+m.die+' · ','Die '+m.die+' · ')+loc(m.from)+' → '+loc(m.to)
  const face = (n,side,spent) => `<div class="bgm-die${color(side)}${spent?' bgm-spent':''}${rolling?' bgm-rolling':''}">${spots[n].map(i=>`<i style="grid-area:${Math.ceil(i/3)} / ${1+(i-1)%3}"></i>`).join('')}</div>`

  function dice() {
    if (!b.dice.length) return ''
    const used = b.played.map(m=>m.die)
    const east = b.side===0
    return `<div class="bgm-dices${east?' bgm-east':''}" role="img" aria-label="${localize('Dés','Dice')} · ${b.dice.join(', ')}">${arrayOf(b.dice.length,i=>{
      const n = b.dice[i]
      const spent = used.includes(n)
      if (spent) used.splice(used.indexOf(n),1)
      return face(n,first()?i:b.side,spent)
    })}</div>`
  }

  function cell(p,south=false) {
    const tray = p===OFF, bar = p===BAR
    const side = tray||bar ? Number(!south) : Number(b.points[p]<0)
    const n = tray?b.off[side]:bar?b.bar[side]:Math.abs(b.points[p])
    const canUse = (!bar&&!tray) || side===b.side
    const origin = canUse && choices.some(m=>m.from===p)
    const target = canUse && choices.find(m=>m.from===selected && m.to===p)
    const id = (tray||bar) ? p+'-'+side : String(p)
    const sideStyle = south?'bottom':'top'
    const hintHere = target && hint && hint.to===p
    const asTarget = target ? moveText(target)+(target.hit?localize(' · prise',' · hit'):'') : ''
    const label = loc(p) + ((tray||bar||n) ? ' · '+shade(side)+' · '+n : '') + (asTarget?' · '+asTarget:'')
    const data = (origin||target) ? `data-point="${p}"` : 'disabled'
    const selectedClass = origin&&selected===p?' bgm-selected':''
    let base = ''
    const step = bar?16:16.55
    const initial = bar?14:1
    if (tray) {
      base= n ? arrayOf(n,i=>`<span class="bgm-out${color(side)}" style="${sideStyle}:${1+i*6.38}%"></span>`) : svg('tray')
    } else {
      base= bar ? '<span class="bgm-strap"></span>' : `<span class="bgm-wedge"></span><span class="bgm-num">${p}</span>`
      base+=arrayOf(Math.min(n,5),i=>`<span class="bgm-puck${color(side)}" style="${sideStyle}:${initial+i*step}%">${n>5&&i===4?`<b>${n}</b>`:''}</span>`)
    }
    const position = tray?41:(side!==b.side || n===0 ? 1 : Math.min(n,4)*step+1)
    if (target) base+=`<span class="bgm-target${hintHere?' bgm-suggest':''}" style="${sideStyle}:${position}%"><b>${target.die}</b></span>`
    return `<button type="button" class="bgm-point${south?' bgm-south':''}${bar?' bgm-bar':tray?' bgm-tray':p%2?' bgm-red':''}${selectedClass}" aria-label="${label}" data-cell="${id}" ${data} ${origin?`data-origin aria-pressed="${selected===p}"`:''}>${base}</button>`
  }

  function row(south) {
    const item = index=>cell(south ? 12-index : 13+index,south)
    return arrayOf(6,item)+cell(BAR,south)+arrayOf(6,i=>item(i+6))+cell(OFF,south)
  }

  function player(side) {
    const distance = pips(b,side)
    const label = localize('Pas restants','Pips left')
    const active = b.side===side || b.side===-1
    return `<div class="bgm-player${active && b.side>=0?' bgm-active':''}">
        <span class="bgm-puck${color(side)}" aria-label="${shade(side)}"></span>
        <div><strong>${name(side)}</strong>
        <small title="${label}">${distance} ${localize('pas','pips')}</small></div>
        <div class="bgm-total"><b>${b.off[side]}</b><span>/15</span><small>${localize('Sortis','Off')}</small></div>
      </div>`
  }

  function status() {
    const win = outcome(b)
    if (win) {
      const type = [null,localize('Victoire simple','Single game'),'Gammon','Backgammon'][win.factor]
      const lead = solo() ? (win.side===0?localize('Victoire !','You win!'):localize('Défaite','You lost')) :
        localize(name(win.side)+' gagne !',name(win.side)+' wins!')
      const details = win.score ? localize(`${win.score} pts, dont ${win.bonus} de bonus.`,`${win.score} pts, including a ${win.bonus}-point bonus.`) :
        localize('Les 15 pions sont sortis.','All 15 checkers are off.')
      return [lead,type+' · '+details,'restart',title,'reset']
    }
    const launch = localize('Lancer les dés','Roll dice')
    if (b.side===-1) return [
      localize('Premier lancer','Opening roll'),
      localize('Un dé chacun. Le plus fort commence et joue les deux dés.','One die each. The higher roll goes first and plays both dice.'),
      'roll',launch,'die'
    ]
    const lead = solo() ? (robot()?localize('Tour adverse','Computer’s turn'):localize('À vous de jouer','Your turn')) : localize('Tour de ','Turn · ')+name(b.side)
    if (rolling) return [lead,localize('Les dés roulent…','Rolling…')]
    if (robot()) {
      const m = b.played.at(-1)
      const msg = m ? moveText(m) : first()?localize('Le dé marine est le plus fort.','Navy rolled higher.'):localize('L’ordinateur choisit son coup.','Choosing a move.')
      return [lead,msg]
    }
    if (!b.dice.length) return [lead, (b.side===0 ?
      localize('Avancez de 24 vers 1, puis sortez vos pions à droite.','Move from 24 to 1, then bear off on the right.') :
      localize('Avancez de 1 vers 24, puis sortez vos pions à droite.','Move from 1 to 24, then bear off on the right.')),'roll',launch,'die']
    if (!choices.length) {
      const blocked = remaining(b).length>0
      const message = blocked ?
        localize('Aucun déplacement possible avec les dés restants.','No legal moves left for these dice.') :
        localize('Tous les dés sont joués. Vous pouvez encore annuler.','All dice played. You can still undo a move.')
      return [lead,message,'finish',blocked&&!b.played.length?localize('Passer','Pass'):localize('Terminer le tour','End turn'),'check']
    }
    const word = hint ? moveText(hint) : selected!==null ?
      localize('Choisissez une destination verte. Le chiffre indique le dé.','Pick a green destination. The number shows the die.') :
      b.bar[b.side] ? localize('Revenez d’abord en jeu depuis la barre centrale.','Re-enter from the center bar first.') :
      choices.some(m=>m.to===OFF) ? localize('Choisissez un pion, puis la sortie à droite ou une flèche.','Pick a checker, then the tray on the right or a point.') :
      localize('Sélectionnez un pion doré, puis sa destination.','Choose a gold-ringed checker, then a destination.')
    return [lead,word]
  }

  function panel() {
    const [lead,help,cmd,label,icon] = status()
    const left = remaining(b)
    const rest = left.length ?
      `<span class="bgm-remaining">${localize('À jouer','To play')} ${left.map(x=>`<i>${x}</i>`).join('')}</span>` :
      localize('Un instant…','One moment…')
    const tools = b.side>=0 && !robot() && b.dice.length && !outcome(b) && !rolling
    return `<div class="bgm-panel">
      <div class="bgm-controls">
        <div class="bgm-tabs" role="group" aria-label="Mode">${Object.keys(modes).map(k=>
          `<button aria-pressed="${b.mode===k}" data-go="${k}">${modes[k]}</button>`).join('')}</div>
        <button data-go="restart" class="bgm-reset" aria-label="${title}" title="${title}">${svg('reset')}</button>
      </div>
      <div class="bgm-players">${player(0)}${player(1)}</div>
      <div class="bgm-turn">
        <div role="status" aria-live="polite"><h3 class="bgm-lead">${lead}</h3><p>${help}</p></div>
        <button class="bgm-cta" ${cmd ? `data-go="${cmd}"`:'disabled'}>${cmd ? svg(icon)+label : rest}</button>
        ${tools ? `<div class="bgm-sub">
          <button data-go="undo" ${!b.played.length?'disabled':''}>${svg('undo')}${localize('Annuler','Undo')}</button>
          <button data-go="hint" ${!choices.length?'disabled':''}>${svg('hint')}${localize('Indice','Hint')}</button></div>`:''}
      </div>
    </div>`
  }


  function draw(focus) {
    if (!active) return
    choices = (b.side<0 || robot() || rolling || outcome(b)) ? [] : legal(b)
    stage.innerHTML = `<div class="bgm-body">
      <section class="bgm-board" aria-label="${localize('Plateau de backgammon','Backgammon board')}">
        <div class="bgm-frame"><div class="bgm-field">
          <div class="bgm-felt">${compass}${compass}</div>${row(false)}${row(true)}${dice()}
        </div></div>
      </section>${panel()}</div>`
    if (focus) {
      const field = stage.querySelector('.bgm-point:enabled .bgm-target')?.parentElement ||
        stage.querySelector('.bgm-point:enabled,.bgm-cta:enabled')
      field?.focus({preventScroll:true})
    }
  }

  function topPiece(p, side) {
    const id = (p===BAR || p===OFF)?p+'-'+side:String(p)
    const cell = stage.querySelector(`[data-cell="${id}"]`)
    const pile = cell.querySelectorAll('.bgm-puck,.bgm-out')
    return pile[pile.length-1]||cell
  }
  const cellRect = (p, side) => topPiece(p,side).getBoundingClientRect()

  function ghost(side,rect) {
    const frame = stage.querySelector('.bgm-frame')
    const bounds = frame.getBoundingClientRect()
    const el = document.createElement('span')
    el.className='bgm-puck bgm-ghost'+color(side)
    const size = rect.width
    el.style.cssText = `width:${size}px;left:${rect.left-bounds.left}px;top:${rect.top-bounds.top+(rect.height-size)/2}px`
    frame.appendChild(el)
    return el
  }

  function fly(side, from, destination) {
    if (reduced.matches || !Element.prototype.animate) return
    const piece = topPiece(destination,side)
    const to = piece.getBoundingClientRect()
    const el = ghost(side, from)
    const x = to.left-from.left + (to.width-from.width)/2
    const y = to.top-from.top + (to.height-from.height)/2
    const duration = 225
    // The logical move is already applied. Reveal its last checker only at landing.
    if (!piece.matches('button')) piece.animate([{opacity:0},{opacity:0,offset:.87},{opacity:1}],duration)
    const anim = el.animate([
      {transform:'translate(0,0)'},
      {transform:`translate(${x*.53}px,${y*.53-11}px) scale(1.13)`,offset:.49},
      {transform:`translate(${x}px,${y}px) scale(.96)`}
    ],{duration,easing:'ease-in-out'})
    anim.onfinish = ()=>el.remove()
  }

  function persist() {
    api.save(b)
  }

  function resetPick() {
    selected = null
    hint = null
  }

  function execute(m, keyboard=false, dragEnd=false) {
    const side = b.side
    const origin = cellRect(m.from,side)
    const hit = m.hit && cellRect(m.to,1-side)
    b = move(b,m)
    resetPick()
    const win = outcome(b)
    persist()
    draw(keyboard)
    if (!dragEnd) fly(side,origin,m.to)
    if (hit) fly(1-side,hit,BAR)
    api.sound(win && !robot() ? 'win' : m.hit||m.to===OFF ? 'good' : 'tap')
    if (win && (win.score || seed)) api.score(win.score)
    next()
  }

  function next() {
    clearTimeout(timer)
    if (!active || dialog.open || outcome(b)) return
    if (rolling) {
      timer = setTimeout(()=>{
        rolling = false
        draw(returnFocus && !robot())
        next()
      },reduced.matches?90:480)
    } else if (robot()) {
      timer = setTimeout(()=>{
        if (!b.dice.length) {
          launch()
        } else {
          const m = best(b)
          if (m) execute(m)
          else endTurn(returnFocus)
        }
      },b.played.length ? 565 : 760)
    }
  }

  function launch() {
    b = nextRoll(b,seed)
    rolling = true
    resetPick()
    api.sound('tap')
    persist()
    draw()
    next()
  }

  function endTurn(keyboard) {
    b = finishTurn(b)
    resetPick()
    persist()
    draw(keyboard && !robot())
    next()
  }

  function newGame(mode) {
    clearTimeout(timer)
    b = {...start(seed?'cpu':mode),seed}
    rolling = false
    resetPick()
    persist()
    draw()
  }

  function confirmNew(mode) {
    if (b.side<0 || outcome(b)) {
      newGame(mode)
      return
    }
    clearTimeout(timer)
    pending = mode
    dialog.showModal()
  }

  function choose(p, keyboard=false) {
    const target = choices.find(m=>m.from===selected && m.to===p)
    if (target) {
      execute(target,keyboard)
    } else if (choices.some(m=>m.from===p)) {
      selected = selected===p ? null : p
      hint = null
      api.sound('tap')
      draw(keyboard)
    }
  }

  let returnFocus=false, swallow=false
  function click(e) {
    const button = e.target.closest('button')
    if (!button || button.disabled || !holder.contains(button)) return
    if (swallow && e.detail) return
    const keyboard=e.detail===0
    returnFocus=keyboard
    if (button.hasAttribute('data-point')) {
      choose(Number(button.dataset.point),keyboard)
      return
    }
    const cmd=button.dataset.go
    switch(cmd) {
      case 'accept': dialog.close('reset'); newGame(pending); break
      case 'cancel': dialog.close('cancel'); break
      case 'cpu':
      case 'local': if (b.mode!==cmd) confirmNew(cmd); break
      case 'restart': confirmNew(b.mode); break
      case 'roll': if (!rolling && !robot() && !b.dice.length) launch(); break
      case 'finish': endTurn(keyboard); break
      case 'undo': {
        if (!b.played.length || outcome(b)) return
        b = move(b,b.played.at(-1),true)
        resetPick()
        api.sound('tap')
        persist()
        draw(keyboard)
        break
      }
      case 'hint': {
        hint = best(b)
        selected = hint?.from
        draw(keyboard)
        break
      }
    }
  }

  function down(e) {
    if (e.button!==0 || !e.isPrimary || dialog.open) return
    swallow=false
    const origin = e.target.closest('button[data-origin]')
    if (origin && !origin.querySelector('.bgm-target')) {
      drag={p:Number(origin.dataset.point),x:e.clientX,y:e.clientY,id:e.pointerId}
    }
  }
  function dragMove(e) {
    if (!drag || drag.id!==e.pointerId) return
    if (!drag.el) {
      if (Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6) return
      selected=drag.p
      hint=null
      holder.setPointerCapture(e.pointerId)
      draw()
      const rect=cellRect(drag.p,b.side)
      drag.origin=rect
      drag.el=ghost(b.side,rect)
      drag.el.style.opacity='.94'
    }
    const rect=drag.origin
    drag.el.style.transform=`translate(${e.clientX-rect.left-rect.width/2}px,${e.clientY-rect.top-rect.height/2}px) scale(1.09)`
  }
  function up(e) {
    if (!drag || drag.id!==e.pointerId) return
    const d=drag
    drag=null
    if (!d.el) return
    d.el.remove()
    swallow=true
    if(holder.hasPointerCapture(e.pointerId)) holder.releasePointerCapture(e.pointerId)
    if (e.type==='pointercancel') return
    const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('button[data-point]')
    if (!target || !holder.contains(target)) return
    const m=choices.find(m=>m.from===d.p && m.to===Number(target.dataset.point))
    if(m) execute(m,false,true)
  }
  function onKey(e) {
    if (e.key==='Escape' && selected!==null && !dialog.open && !root.classList.contains('is-full')) {
      e.stopPropagation()
      resetPick()
      draw(true)
    }
  }
  const events = {click,pointerdown:down,pointermove:dragMove,pointerup:up,pointercancel:up,keydown:onKey}
  for (const [type,fn] of Object.entries(events)) holder.addEventListener(type,fn)
  dialog.addEventListener('close',next)
  draw()
  next()
  return ()=>{
    active=false
    clearTimeout(timer)
    for (const [type,fn] of Object.entries(events)) holder.removeEventListener(type,fn)
    dialog.removeEventListener('close',next)
    if (dialog.open) dialog.close()
    holder.remove()
  }
}

