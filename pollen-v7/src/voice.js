// Layer a short recorded strike with the steel modes and a synthetic stereo room.
import {captured} from './timbres.js'
const originalHits=new Map()
let ac, touch, room, master, plate
const notes = new Map()

export function audioDevice() {
  if ((!ac || ac.state === 'closed') && !prepare()) return null
  if (ac.state !== 'running') ac.resume().catch(() => {})
  return ac
}

function prepare() {
  const Audio = window.AudioContext || window.webkitAudioContext
  if (!Audio) return false
  try {
    ac = new Audio({ latencyHint: 'interactive' })
  } catch {
    return false // A browser may disable access to audio devices.
  }
  notes.clear()
  plate = null
  const rate = ac.sampleRate

  // Soft fingertip contact and the short hollow sound of the vessel.
  touch = ac.createBuffer(1, Math.ceil(rate * .115), rate)
  const data = touch.getChannelData(0)
  const edge = 1 - Math.exp(-16500 / rate), body = 1 - Math.exp(-3700 / rate)
  let skin = 0, palm = 0
  for (let i = 0; i < data.length; i++) {
    const t = i / rate
    skin += (Math.random() * 2 - 1 - skin) * edge
    palm += (skin - palm) * body
    data[i] = Math.min(1, t * 1700) * (
      1.2 * (skin + 1.1 * palm) * Math.exp(-t * 108) +
      .65 * Math.sin(2 * Math.PI * 92 * t + 1.8 * (1 - Math.exp(-t * 440))) * Math.exp(-t * 65) +
      .36 * Math.sin(2 * Math.PI * 395 * t) * Math.exp(-t * 92)
    )
  }

  // A brief gap before the first reflections preserves the direct attack.
  room = ac.createBuffer(2, Math.ceil(rate * 1.2), rate)
  const damping = 1 - Math.exp(-14000 / rate)
  for (let channel = 0; channel < 2; channel++) {
    const ir = room.getChannelData(channel)
    let low = 0
    for (let i = Math.floor(rate * .016); i < ir.length; i++) {
      const t = i / rate - .016
      low += (Math.random() * 2 - 1 - low) * damping
      ir[i] = low * Math.min(1, t * 55) * Math.exp(-6 * t)
    }
  }

  // Zero lookahead for responsive playing, with headroom for chords.
  master = ac.createWaveShaper()
  master.curve = Float32Array.from({ length: 2049 }, (_, i) =>
    .94 * Math.tanh(1.3 * (i / 1024 - 1)))
  master.connect(ac.destination)
  return true
}

function createPlate() {
  const input = ac.createGain(), wet = ac.createGain(), output = ac.createGain()
  const convolver = ac.createConvolver()
  convolver.buffer = room
  wet.gain.value = .36
  input.connect(output).connect(master)
  input.connect(convolver).connect(wet).connect(output)
  return { input, output }
}

// Touching a ringing field again damps that field, leaving the others free.
function damp(key) {
  const voice = notes.get(key)
  if (!voice) return
  const t = ac.currentTime
  voice.gain.setTargetAtTime(0, t, .006)
  for (const node of voice.nodes) node.stop(t + .04)
  notes.delete(key)
}

export function silence() {
  if (!plate) return
  for (const key of notes.keys()) damp(key)
  const old = plate
  plate = null
  old.output.gain.setTargetAtTime(0, ac.currentTime, .005)
  setTimeout(() => { old.input.disconnect(); old.output.disconnect() }, 65)
}

export function strike(midi, velocity = .8, pan = 0) {
  if (!Number.isFinite(midi) || midi < 0 || midi > 127 || !(velocity > 0)) return
  if ((!ac || ac.state === 'closed') && !prepare()) return
  if (ac.state !== 'running') ac.resume().catch(() => {})
  if (!plate) plate = createPlate()
  damp(midi)
  if (notes.size >= 12) damp(notes.keys().next().value)

  const v = Math.min(velocity, 1)
  const hz = 440 * 2 ** ((midi - 69) / 12)
  const t = ac.currentTime + .003
  const length = (260 / hz) ** .25
  const brightness = (.42 + .65 * v) * (.86 + Math.random() * .28)
  const mix = ac.createGain(), stereo = ac.createStereoPanner()
  stereo.pan.value = .52 * Math.max(-1, Math.min(1, pan || 0))
  mix.gain.value = .30 * v * length ** .45
  mix.connect(stereo).connect(plate.input)
  const nodes = new Set()
  notes.set(midi, { gain: mix.gain, nodes })
  const recorded=captured(midi)
  const model=recorded?.19:1

  function sound(source, level, attack, duration) {
    const env = ac.createGain()
    env.gain.setValueAtTime(0, t)
      .linearRampToValueAtTime(level, t + attack)
      .exponentialRampToValueAtTime(level * .0003, t + duration)
    source.connect(env).connect(mix)
    nodes.add(source)
    source.onended = () => {
      nodes.delete(source)
      if (!nodes.size) {
        stereo.disconnect()
        if (notes.get(midi)?.nodes === nodes) notes.delete(midi)
      }
    }
    source.start(t)
    source.stop(t + duration + .002)
  }

  const hit = ac.createBufferSource()
  hit.buffer = touch
  hit.playbackRate.value = .95 + Math.random() * .1
  sound(hit, 1.25 * brightness * model, .0003, .48)
  if(recorded){
    if(!originalHits.has(midi)){
      const sample=ac.createBuffer(1,recorded.length,44100)
      sample.getChannelData(0).set(recorded)
      originalHits.set(midi,sample)
    }
    const source=ac.createBufferSource(), gain=ac.createGain()
    source.buffer=originalHits.get(midi)
    gain.gain.value=2.28
    source.connect(gain).connect(mix)
    nodes.add(source)
    source.onended=()=>{nodes.delete(source);gain.disconnect()}
    source.start(t)
  }

  function mode(frequency, level, attack, decay, bend = 1) {
    if (frequency > ac.sampleRate * .45) return
    const osc = ac.createOscillator()
    osc.frequency.setValueAtTime(frequency * (1 + bend * v * .016), t)
      .setTargetAtTime(frequency, t, .011)
    sound(osc, level * model, attack, decay * length)
  }

  // Tuned steel modes, split pairs and the faster dying inharmonic rim.
  mode(hz, 1, .009, 4.65)
  mode(hz + 1.56, .26, .029, 3.6, -.4)
  mode(hz * 2.001, .52 * brightness, .003, 3.1)
  mode(hz * 2.001 - 2.75, .21 * brightness, .016, 2.42, -.2)
  mode(hz * 2.998, .35 * brightness, .002, 1.94)
  mode(hz * 1.57, .23 * brightness, .0019, .16, 5)
  mode(329.63, .112 * brightness, .016, 1.28, 0) // The E3 dome's sympathetic octave.
  mode(hz * 4.12, .25 * brightness, .0011, .59, .4)
  mode(hz * 5.79, .14 * brightness, .001, .4, .3)
  mode(hz * 7.24, .09 * brightness, .001, .25, .3)
}
