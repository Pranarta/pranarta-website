import {strict as assert} from 'node:assert'
import fs from 'node:fs'
import {midiBytes} from './app/midi.js'
import {instruments} from './app/banks.js'

// A reader separate from the exporter. It rejects unmatched releases,
// overlapping repeated notes, incomplete tracks and timing drift.
function check(buf, events, bank, bpm) {
  const b=Buffer.from(buf)
  assert.equal(b.toString('ascii',0,4),'MThd')
  assert.equal(b.readUInt32BE(4),6)
  assert.equal(b.readUInt16BE(8),0)
  assert.equal(b.readUInt16BE(10),1)
  const ppq=b.readUInt16BE(12)
  assert.equal(ppq,960)
  assert.equal(b.toString('ascii',14,18),'MTrk')
  assert.equal(b.readUInt32BE(18),b.length-22)
  let pos=22, tick=0, quarter=0, count=0, finished=false
  const playing=new Map()
  function readVL(){
    let n=0,c
    do {assert.ok(pos<b.length); c=b[pos++]; n=n*128+(c%128)} while(c>=128)
    return n
  }
  while(pos<b.length){
    tick+=readVL()
    const status=b[pos++]
    if(status===255){
      const kind=b[pos++],size=readVL()
      if(kind===3)assert.equal(b.toString('ascii',pos,pos+size),'Pranarta - '+bank.name)
      else if(kind===81){
        assert.equal(size,3)
        quarter=b.readUIntBE(pos,3)
        assert.ok(Math.abs(60000000/quarter-bpm)<.001)
      } else {
        assert.equal(kind,47)
        assert.equal(size,0)
        assert.equal(pos,b.length)
        finished=true
      }
      pos+=size
    }else{
      const pitch=b[pos++],velocity=b[pos++]
      if(status===144){
        const [seconds,pad,energy]=events[count++]
        assert.ok(quarter>0)
        assert.equal(pitch,bank.notes[pad])
        assert.equal(playing.has(pitch),false)
        assert.ok(velocity>0&&velocity<=127)
        assert.ok(Math.abs(velocity/113-energy)<.005)
        const sameTick=count>1 && events[count-2][0]===seconds && events[count-2][1]===pad
        const expected=Math.round(seconds*1e6*ppq/quarter)
        assert.equal(tick,expected+Number(sameTick))
        playing.set(pitch,tick)
      }else{
        assert.equal(status,128)
        assert.equal(velocity,0)
        assert.ok(playing.get(pitch)<tick)
        playing.delete(pitch)
      }
    }
  }
  assert.ok(finished)
  assert.equal(playing.size,0)
  assert.equal(count,events.length)
}
const dense=Array.from({length:1600},(_,i)=>[60*i/1599,i%13,.9])
const chord=[[0,0,1],[0,2,.8],[0,5,.88],[.1,0,.98],[.1,0,.6],[60,8,.95]]
for(const bank of instruments){
  for(const bpm of [20,86,120,300]){
    for (const events of [dense,chord,bank.demo]) check(midiBytes(events,bank,bpm),events,bank,bpm)
  }
  const bytes=midiBytes(bank.demo,bank,bank.tempo)
  check(bytes,bank.demo,bank,bank.tempo)
  if(process.argv.includes('--demos'))fs.writeFileSync('MIDI/'+bank.name+'-'+bank.tempo+'bpm.mid',bytes)
}
console.log(instruments.length * 13 + ' MIDI files verified')
for(const base of process.argv.slice(2).filter(s=>!s.startsWith('--'))){
  const take=JSON.parse(fs.readFileSync(base+'.json','utf8'))
  check(fs.readFileSync(base+'.mid'),take.events,instruments[take.bank],86)
  console.log('Verified',base, take.events.length, 'notes')
}
