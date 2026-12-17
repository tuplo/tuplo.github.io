// Shared chord data and helpers for the caller page (index.html)
// and the print page (print.html). Keep both pages on this one source
// so a printed card set and the on-screen caller can never drift apart.

const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const CHORD_INTERVALS = {
  major: [0, 4, 7],
  minor: [0, 3, 7],
  seven: [0, 4, 7, 10],
  sus4: [0, 5, 7]
};

function chord(name, root, quality) {
  const intervals = CHORD_INTERVALS[quality];
  const midis = intervals.map((step) => root + step);
  return { name, root, midis };
}

const FIRST_CHORDS = [
  chord('C', 60, 'major'),
  chord('F', 65, 'major'),
  chord('G', 67, 'major'),
  chord('D', 62, 'major'),
  chord('Am', 69, 'minor'),
  chord('Em', 64, 'minor'),
  chord('Dm', 62, 'minor'),
  chord('A', 69, 'major')
];
const WHITE_CHORDS = [
  chord('C', 60, 'major'),
  chord('Dm', 62, 'minor'),
  chord('Em', 64, 'minor'),
  chord('F', 65, 'major'),
  chord('G', 67, 'major'),
  chord('Am', 69, 'minor')
];
const ALL_CHORDS = [];
for (let offset = 0; offset < 12; offset++) {
  const rootName = SHARP_NAMES[offset];
  ALL_CHORDS.push(chord(rootName, 60 + offset, 'major'));
  ALL_CHORDS.push(chord(rootName + 'm', 60 + offset, 'minor'));
}
const SEVENTH_SUS4_CHORDS = [
  chord('C7', 60, 'seven'),
  chord('D7', 62, 'seven'),
  chord('E7', 64, 'seven'),
  chord('G7', 67, 'seven'),
  chord('Csus4', 60, 'sus4'),
  chord('Dsus4', 62, 'sus4'),
  chord('Gsus4', 67, 'sus4'),
  chord('Asus4', 69, 'sus4')
];
const MIXED_CHORDS = [...FIRST_CHORDS, ...SEVENTH_SUS4_CHORDS];
const CHORD_SETS = { first: FIRST_CHORDS, white: WHITE_CHORDS, mixed: MIXED_CHORDS, extra: SEVENTH_SUS4_CHORDS, all: ALL_CHORDS };

function buildPool({ setName, needed }) {
  const pool = [...CHORD_SETS[setName]];
  for (const chord of ALL_CHORDS) {
    if (pool.length >= needed) break;
    const alreadyIn = pool.some((entry) => entry.name === chord.name);
    if (!alreadyIn) pool.push(chord);
  }
  return pool;
}

function shuffle(input) {
  const result = [...input];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}

function nameLabel(chord) {
  const longClass = chord.name.length > 3 ? ' long' : '';
  return '<span class="chord-name' + longClass + '">' + chord.name + '</span>';
}

function tonesAttr(chord) {
  return chord.midis.join(',');
}
