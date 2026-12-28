// The night music. One theme in a major and a minor dress, 16 bars of three,
// written out here and played live from short instrument samples, so every
// portrait you wake can take a chair in the band.
const N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }
export const midi = s => { const m = /^([A-G])([#b]?)(\d)$/.exec(s); return 12 * (+m[3] + 1) + N[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) }
const line = t => { let at = 0; return t.split('|').flatMap((bar, i) => { at = i * 3; return bar.trim().split(/\s+/).filter(Boolean).map(x => { const [n, d] = x.split(':'), r = n === '-' ? null : [at, midi(n), +d]; at += +d; return r }).filter(Boolean) }) }
const chords = t => t.split('|').map(b => b.trim().split(' ').map(midi))
export const THEMES = {
  major: {
    home: 'G',
    // bass, then three or four upper notes
    chords: chords('G2 B3 D4 G4|F#2 A3 D4 F#4|E2 B3 E4 G4|D2 B3 D4 F#4|C2 C4 E4 G4|B2 B3 D4 G4|A2 C4 E4 G4|D2 A3 D4 F#4|G2 B3 D4 G4|F#2 A3 D4 F#4|E2 B3 E4 G4|D#2 A3 B3 F#4|C2 C4 E4 G4|D2 B3 D4 G4|D2 A3 C4 F#4|G2 B3 D4 G4'),
    tune: line('B4:2 D5:1|A4:2 D5:1|G4:1.5 A4:.5 B4:1|F#4:3|E4:1 G4:1 C5:1|B4:2 G4:1|A4:1 C5:1 E5:1|D5:3|B4:1 D5:1 G5:1|F#5:2 D5:1|E5:1.5 D5:.5 B4:1|D#5:2 F#5:1|E5:1 G5:1 E5:1|D5:1.5 C5:.5 B4:1|C5:1 A4:1 F#4:1|G4:3'),
    answer: line('D5:3|D5:1.5 C#5:.5 D5:1|B4:3|D5:2 B4:1|G4:3|D5:1 E5:1 D5:1|C5:3|A4:1 B4:1 C5:1|D5:3|A4:3|G4:1 B4:1 E5:1|B4:3|C5:3|B4:1 A4:1 G4:1|F#4:3|B4:3')
  },
  minor: {
    home: 'E',
    chords: chords('E2 B3 E4 G4|D#2 A3 B3 F#4|D2 B3 E4 G4|C#2 A3 C#4 E4|C2 C4 E4 G4|B2 B3 D4 G4|A2 C4 E4 A4|B2 A3 D#4 F#4|E2 B3 E4 G4|D2 A3 D4 F#4|C2 C4 E4 G4|B2 B3 D4 G4|A2 C4 E4 A4|G2 B3 E4 G4|B2 A3 D#4 F#4|E2 B3 E4 G4'),
    tune: line('E5:2 B4:1|A4:1 B4:1 F#4:1|G4:2 E4:1|E4:1 A4:1 C#5:1|C5:1.5 B4:.5 A4:1|B4:1 D5:1 G5:1|E5:1.5 D5:.5 C5:1|B4:3|G4:1 B4:1 E5:1|F#5:1.5 E5:.5 D5:1|E5:2 C5:1|D5:1 B4:1 G4:1|C5:1 E5:1 A4:1|B4:2 G4:1|A4:1 F#4:1 D#4:1|E4:3'),
    answer: line('G4:3|F#4:3|B4:1 G4:1 B4:1|A4:3|G4:3|G4:1 B4:1 D5:1|C5:3|D#5:2 B4:1|E5:3|D5:3|C5:1 B4:1 A4:1|G4:3|E4:3|G4:1 F#4:1 E4:1|D#4:3|B4:3')
  }
}
// How each room wants it: dress, transposition, speed in beats a minute.
export const ROOMS = [{ t: 'major', up: 0, bpm: 84 }, { t: 'minor', up: -2, bpm: 76 }, { t: 'minor', up: 0, bpm: 66 }, { t: 'major', up: 3, bpm: 88 }, { t: 'major', up: 5, bpm: 80 }]
// The band in order of portraits. role: what each chair plays.
export const BAND = ['cello', 'bassoon', 'flute', 'drum', 'pizz', 'celesta', 'clarinet', 'violin', 'oboe', 'horn']
