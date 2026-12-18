// A phase is an absolute tick offset. Shortening a track changes its
// playback window, never the positions of the notes stored in that track.
export const PADS = 13, STEP = 4096, BAR = 8 * STEP, DRUMS = 2 * BAR;
export const LIMIT = 192, RATE = 44100;
const valid = (value, limit) => Number.isInteger(value) && value >= 0 && value < limit;
const tempo = bpm => Number.isInteger(bpm) ? Math.min(160, Math.max(50, bpm)) : 88;
const phaseOf = note => Math.floor(note / PADS);
const duration = bars => bars === 1 || bars === 4 || bars === 8 ? bars : 2;
const cell = (phase, steps) => Math.round(phase / STEP) % steps;
const ascending = (a, b) => a - b;

export function barsFor(song, i) {
  return valid(i, 4) && Array.isArray(song?.bars) ? duration(song.bars[i]) : 2;
}

export function loopBars(song) {
  return barsFor(song,0);
}

function cleanTrack(track, bars) {
  const notes = new Set();
  if (Array.isArray(track)) {
    for (const note of track) {
      if (valid(note, bars * BAR * PADS)) notes.add(note);
      if (notes.size === LIMIT) break;
    }
  }
  return [...notes].sort(ascending);
}

// Notes from the separate 9-pad studio use a different key map. The two
// studios intentionally do not share storage or interpret one another's files.
export function normalize(saved) {
  const size=duration(saved?.bars?.[0]);
  const tracks=Array.from({length:4},(_,i)=>cleanTrack(saved?.tracks?.[i],8));
  // Keep the compact timing format from the first studio. Velocity is
  // sparse so older takes and grid notes default to an unaccented hit.
  const levels=tracks.map((track,i)=>{
    const values={};
    for(const note of track){
      const value=saved?.levels?.[i]?.[note];
      if(Number.isFinite(value)&&value>=.18&&value<=1.2)values[note]=value;
    }
    return values;
  });
  return {
    bpm:tempo(saved?.bpm),
    beat:valid(saved?.beat,4)?saved.beat:0,
    bars:Array(4).fill(size),
    muted:Array.from({length:4},(_,i)=>saved?.muted?.[i]===true),
    tracks,levels
  };
}

// The grid is a view. Editing a cell leaves the timing of all other hits intact.
export function grid(track, bars = 2) {
  const steps = duration(bars) * 8, masks = Array(steps).fill(0);
  for (const note of track) {
    if (valid(note, steps * STEP * PADS)) masks[cell(phaseOf(note), steps)] |= 1 << (note % PADS);
  }
  return masks;
}

export function toggle(track, pos, key, bars = 2) {
  const steps = duration(bars) * 8;
  if (!valid(pos, steps) || !valid(key, PADS)) return track.slice();
  const rest = track.filter(note => note >= steps * STEP * PADS ||
    note % PADS !== key || cell(phaseOf(note), steps) !== pos);
  if (rest.length === track.length && rest.length < LIMIT) {
    rest.push(pos * STEP * PADS + key);
    rest.sort(ascending);
  }
  return rest;
}

export function hit(track, phase, key, quantized, bars = 2) {
  const cycle = duration(bars) * BAR;
  if (track.length >= LIMIT || !valid(key, PADS) ||
      !Number.isFinite(phase) || phase < 0 || phase >= cycle) return track.slice();
  const at = quantized ? cell(phase, cycle / STEP) * STEP : Math.round(phase) % cycle;
  // Keep the original debounce time (1/16 of a step) even on longer tracks.
  for (const note of track) {
    if (note >= cycle * PADS || note % PADS !== key) continue;
    const gap = Math.abs(at - phaseOf(note));
    if (Math.min(gap, cycle - gap) < STEP / 16) return track.slice();
  }
  return [...track, at * PADS + key].sort(ascending);
}

export function events(song, rhythm, muted = song.muted || []) {
  const list = [], total = loopBars(song, muted) * BAR;
  song.tracks.forEach((track, i) => {
    if (muted[i]) return;
    const cycle = barsFor(song, i) * BAR;
    for (const note of track) {
      if (!valid(note, cycle * PADS)) continue;
      for (let at = phaseOf(note); at < total; at += cycle) list.push([at, i, note % PADS, song.levels?.[i]?.[note]??1]);
    }
  });
  if (!muted[4] && song.beat) {
    for (const [phase, key, gain] of rhythm(song.beat)) {
      for (let at = phase; at < total; at += DRUMS) list.push([at, 4, key, gain]);
    }
  }
  return list.sort((a, b) => a[0] - b[0]);
}

// Ringing samples can be longer than a full cycle, so wrap as often as needed.
function add(left, right, at, l, r, gain, end = l.length) {
  const length = left.length;
  for (let i = 0; i < end; i++) {
    left[at] += l[i] * gain;
    right[at] += r[i] * gain;
    if (++at === length) at = 0;
  }
}

// For dense scores, mix notes that repeat together only once. Group by
// actual sample offsets because at some tempos a bar is a fractional number
// of frames. A single scratch pair suffices even for an eight-bar song.
function renderRepeats(left, right, notes) {
  const groups = new Map(), length = left.length;
  for (const note of notes.values()) {
    const key = note.offsets.join(',');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(note);
  }
  let l, r;
  for (const group of groups.values()) {
    const {offsets} = group[0];
    if (offsets.length === 1 || group.length < 8) {
      for (const n of group) {
        for (const offset of offsets) add(left, right, (n.at + offset) % length, n.l, n.r, n.gain);
      }
      continue;
    }
    l ??= new Float32Array(length);
    r ??= new Float32Array(length);
    let end = 0;
    for (const n of group) {
      add(l, r, n.at, n.l, n.r, n.gain);
      end = Math.min(length, Math.max(end, n.at + n.l.length));
    }
    for (const offset of offsets) add(left, right, offset, l, r, 1, end);
    l.fill(0, 0, end);
    r.fill(0, 0, end);
  }
}

export function mixdown(song, eventsList, sample) {
  const bars = loopBars(song, song.muted), total = bars * BAR;
  const length = Math.round(RATE * 240 * bars / tempo(song.bpm));
  const left = new Float32Array(length), right = new Float32Array(length);
  const repeats = song.bars && eventsList.length > 144 ? new Map() : null;
  for (const [phase, track, key, gain] of eventsList) {
    const [l, r] = sample(track, key);
    const at = Math.round(phase * length / total) % length;
    if (repeats && barsFor(song, track) < bars) {
      const local = phase % (barsFor(song, track) * BAR);
      const id = (local * 5 + track) * PADS + key;
      const n = repeats.get(id);
      if (!n) {
        repeats.set(id, {at, l, r, gain, offsets: [0]});
        continue;
      }
      if (n.l === l && n.r === r && n.gain === gain) {
        n.offsets.push((at - n.at + length) % length);
        continue;
      }
    }
    add(left, right, at, l, r, gain);
  }
  if (repeats) renderRepeats(left, right, repeats);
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
