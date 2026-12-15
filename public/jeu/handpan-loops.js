// One cycle is two bars of 4/4. Keep time independent of both tempo and
// playback sample rate. Each event packs its phase and pad into one integer.
const CYCLE = 65536, PADS = 9, STEPS = 16, STEP = CYCLE / STEPS;
const LIMIT = STEPS * PADS, RATE = 44100;
const valid = (value, limit) => Number.isInteger(value) && value >= 0 && value < limit;
const tempo = bpm => Number.isInteger(bpm) ? Math.min(160, Math.max(50, bpm)) : 88;
const phaseOf = note => Math.floor(note / PADS);
const cell = phase => Math.round(phase / STEP) % STEPS;
const ascending = (a, b) => a - b;

function cleanTrack(track) {
  const notes = new Set();
  if (Array.isArray(track)) {
    for (const note of track) {
      if (valid(note, CYCLE * PADS)) notes.add(note);
      if (notes.size === LIMIT) break;
    }
  }
  return [...notes].sort(ascending);
}

export function normalize(saved) {
  const source = Array.isArray(saved?.tracks) ? saved.tracks : null;
  const tracks = Array.from({length: 4}, (_, i) => cleanTrack(source?.[i]));
  const legacy = saved?.pattern;
  if (!source && Array.isArray(legacy) &&
      legacy.length === STEPS && legacy.every(mask => valid(mask, 1 << PADS))) {
    legacy.forEach((mask, step) => {
      for (let key = 0; key < PADS; key++) {
        if (mask & (1 << key)) tracks[0].push(step * STEP * PADS + key);
      }
    });
  }
  return {
    bpm: tempo(saved?.bpm),
    scale: valid(saved?.scale, 5) ? saved.scale : 0,
    beat: valid(saved?.beat, 4) ? saved.beat : 0,
    tracks
  };
}

// The grid is a view. Editing a cell leaves the timing of all other hits intact.
export function grid(track) {
  const masks = Array(STEPS).fill(0);
  for (const note of track) masks[cell(phaseOf(note))] |= 1 << (note % PADS);
  return masks;
}

export function toggle(track, pos, key) {
  if (!valid(pos, STEPS) || !valid(key, PADS)) return track.slice();
  const rest = track.filter(note => note % PADS !== key || cell(phaseOf(note)) !== pos);
  if (rest.length === track.length && rest.length < LIMIT) {
    rest.push(pos * STEP * PADS + key);
    rest.sort(ascending);
  }
  return rest;
}

export function hit(track, phase, key, quantized) {
  if (track.length >= LIMIT || !valid(key, PADS) ||
      !Number.isFinite(phase) || phase < 0 || phase >= CYCLE) return track.slice();
  const at = quantized ? cell(phase) * STEP : Math.round(phase) % CYCLE;
  // Ignore a second contact on the same pad within 1/256 of a loop, even
  // across the seam. Distinct pads form a chord and never suppress each other.
  for (const note of track) {
    if (note % PADS !== key) continue;
    const gap = Math.abs(at - phaseOf(note));
    if (Math.min(gap, CYCLE - gap) < CYCLE / 256) return track.slice();
  }
  return [...track, at * PADS + key].sort(ascending);
}

export function events(song, rhythm, muted = []) {
  const list = [];
  song.tracks.forEach((track, i) => {
    if (muted[i]) return;
    for (const note of track) list.push([phaseOf(note), i, note % PADS, 1]);
  });
  if (!muted[4]) {
    for (const [phase, key, gain] of rhythm(song.beat)) list.push([phase, 4, key, gain]);
  }
  return list.sort((a, b) => a[0] - b[0]);
}

// Render the same timeline as the live transport. Ringing samples may be
// longer than the entire loop at high tempos, so wrap as often as needed.
export function mixdown(song, eventsList, sample) {
  const length = Math.round(RATE * 480 / tempo(song.bpm));
  const left = new Float32Array(length), right = new Float32Array(length);
  for (const [phase, track, key, gain] of eventsList) {
    const [l, r] = sample(track, key);
    let at = Math.round(phase * length / CYCLE) % length;
    for (let i = 0; i < l.length; i++) {
      left[at] += l[i] * gain;
      right[at] += r[i] * gain;
      if (++at === length) at = 0;
    }
  }
  let peak = 0;
  for (let i = 0; i < length; i++) peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
  return {left, right, peak};
}

export function wave(song, eventsList, sample) {
  const {left,right,peak} = mixdown(song,eventsList,sample);
  const length = left.length;
  const scale = peak ? 30000 / peak : 0;
  const data = new DataView(new ArrayBuffer(44 + 4 * length));
  const text = (offset, str) => {
    for (let i = 0; i < str.length; i++) data.setUint8(offset + i, str.charCodeAt(i));
  };
  const u32 = (offset, value) => data.setUint32(offset, value, true);
  const u16 = (offset, value) => data.setUint16(offset, value, true);
  text(0, 'RIFF'); u32(4, data.byteLength - 8); text(8, 'WAVEfmt '); u32(16, 16);
  u16(20, 1); u16(22, 2); u32(24, RATE); u32(28, 4 * RATE);
  u16(32, 4); u16(34, 16); text(36, 'data'); u32(40, 4 * length);
  for (let i = 0; i < length; i++) {
    data.setInt16(44 + 4 * i, Math.round(left[i] * scale), true);
    data.setInt16(46 + 4 * i, Math.round(right[i] * scale), true);
  }
  return new Blob([data.buffer], {type: 'audio/wav'});
}
