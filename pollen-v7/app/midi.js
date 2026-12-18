// Standard MIDI file, format 0. No program change: the receiving instrument
// supplies the sound. Base tick positions on the *encoded* tempo to avoid drift.
const division = 960
export const validTempo = bpm => Number.isInteger(bpm) && bpm >= 20 && bpm <= 300

function delta(n) {
  const bytes = [n & 127]
  while (n >>= 7) bytes.unshift((n & 127) | 128)
  return bytes
}

export function midiBytes(events, instrument, bpm) {
  if (!validTempo(bpm)) throw new RangeError('BPM')
  const quarter = Math.round(60000000 / bpm)
  const ticks = seconds => Math.round(seconds * division * 1000000 / quarter)
  const title = Array.from('Pranarta - ' + instrument.name, ch => ch.charCodeAt(0))
  const track = [
    0, 0xff, 3, ...delta(title.length), ...title,
    0, 0xff, 81, 3, quarter >> 16, (quarter >> 8) & 255, quarter & 255
  ]
  const last = new Map(), messages = []
  for (const [seconds, pad, energy] of events) {
    const pitch = instrument.notes[pad]
    const prior = last.get(pitch)
    // Chords keep their timing. Leave a one-tick gate even for a repeated
    // strike on the same pad within the same audio frame.
    const at = Math.max(ticks(seconds), prior ? prior.start + 1 : 0)
    if (prior) prior.at = Math.min(prior.at, at)
    const velocity = Math.max(1, Math.min(127, Math.round(energy * 113)))
    const release = {at: at + ticks(.18), start: at, pitch, velocity: 0}
    last.set(pitch, release)
    messages.push({at, pitch, velocity}, release)
  }
  messages.sort((a, b) => a.at - b.at || Number(!!a.velocity) - Number(!!b.velocity))
  let position = 0
  for (const {at, pitch, velocity} of messages) {
    track.push(...delta(at - position), velocity ? 0x90 : 0x80, pitch, velocity)
    position = at
  }
  track.push(0, 0xff, 47, 0)
  const size = track.length
  return new Uint8Array([
    77, 84, 104, 100, 0, 0, 0, 6, 0, 0, 0, 1, division >> 8, division & 255,
    77, 84, 114, 107, size >>> 24, size >>> 16, size >>> 8, size,
    ...track
  ])
}
