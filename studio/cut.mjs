// The edit: which part of which shot, when the voices speak, and what the
// band does. All times are seconds from the start of the trailer.
export const CUT = [
  { shot: 'eyes', from: 0, sec: 6.8 }, { shot: 'brown', from: 0, sec: 7.4 }, { shot: 'gold', from: 0, sec: 6.8 }, { shot: 'wake', from: 0, sec: 10 }, { shot: 'march', from: 0, sec: 4.2 }, { shot: 'window', from: 0, sec: 4.4 },
  { shot: 'mix', from: 0, sec: 3.6 }, { shot: 'peel', from: 0, sec: 6.6 }, { shot: 'lens', from: 0, sec: 5.6 }, { shot: 'her', from: 0, sec: 8.6 }, { shot: 'late', from: 0, sec: 3.2 }, { shot: 'end', from: 0, sec: 6.8 }
]
let at = 0; for (const c of CUT) { c.at = +at.toFixed(3); at += c.sec }
export const LENGTH = +at.toFixed(3)
const N1 = '/takes/narrator-1.wav', N2 = '/takes/narrator-2.wav', V = id => `/audio/voice/${id}.mp3`
export const VOICES = [
  { at: .7, file: N1, gain: 3.1, from: .22, to: 2.55, text: 'This is the Dowager Duchess.' },
  { at: 3.5, file: N1, gain: 3.1, from: 3.3, to: 6.5, text: 'She has been waiting two hundred years for a wipe.' },
  { at: 7.0, file: N1, gain: 3.1, from: 7.9, to: 10.85, text: 'You are the conservator. You work nights.' },
  { at: 10.1, file: N1, gain: 3.1, from: 11.6, to: 15.75, text: 'You have one cotton swab, and an awful lot of brown.' },
  { at: 14.5, file: N1, gain: 3.1, from: 17.0, to: 20.75, text: 'Go with the brushwork. Flick the swab when it’s full.' },
  { at: 18.45, file: N1, gain: 3.1, from: 21.65, to: 24.35, text: 'And do keep hold of what shines.' },
  { at: 22.6, file: V('d_wake'), to: 4.4, how: 'hall', who: 'The Dowager Duchess', text: 'At last. Two hundred years behind other people’s cigars.' },
  { at: 27.3, file: N1, gain: 3.1, from: 25.8, to: 29.4, text: 'Clean a portrait, and it climbs down to help.' },
  { at: 31.3, file: V('s_wake'), from: 2.6, how: 'hall', who: 'The Pasture Regiment', text: 'By the left, and mind the paint, advance!' },
  { at: 35.6, file: N1, gain: 3.1, from: 31.0, to: 34.45, text: 'Clean a landscape, and you have a window.' },
  { at: 40.0, file: N2, from: 1.8, to: 4.15, gain: 4.6, text: 'Mix the bottles you were told not to mix.' },
  { at: 43.7, file: N2, from: 5.55, to: 6.3, gain: 4.6, text: 'Lower the lamp.' },
  { at: 44.7, file: N2, from: 7.05, to: 7.95, gain: 4.6, text: 'Find an edge.' },
  { at: 45.7, file: N2, from: 8.95, to: 9.6, gain: 4.6, text: 'And pull.' },
  { at: 50.1, file: N2, from: 10.9, to: 11.7, gain: 4.6, text: 'Look underneath.' },
  { at: 51.3, file: N2, from: 12.95, to: 14.25, gain: 4.6, text: 'There are two pictures here,' },
  { at: 53.0, file: N2, from: 14.95, to: 16.6, gain: 4.6, text: 'and you may only keep one.' },
  { at: 55.9, file: N2, from: 18.0, to: 21.95, gain: 4.6, text: 'But somebody has been painted out of every picture in this house.' },
  { at: 60.1, file: N2, from: 23.05, to: 25.3, gain: 4.6, text: 'And she would like a word.' },
  { at: 62.5, file: V('i_found'), who: 'Ines Marrow', text: 'There you are.' },
  { at: 68.0, file: N2, from: 26.7, to: 27.65, gain: 4.6, text: 'Mind the Varnish.' },
  { at: 69.2, file: N2, from: 28.1, to: 30.5, gain: 4.6, text: 'Free, in your browser, tonight.' },
  { at: 72.4, file: V('k_quip1'), how: 'hall', who: 'The Cat', text: 'No.' }
]
// act picks the room's dress and speed, awake is who is in the band.
export const CUES = [
  { t: .1, act: 0, awake: [], beat: 0 }, { t: 6.8, energy: .5 }, { t: 14.2, energy: .7 }, { t: 21.6, awake: [0], energy: .3 }, { t: 31.0, awake: [0, 1, 2, 3], energy: .9 }, { t: 35.2, awake: [0, 2, 7], run: [8, 'celesta', .5], energy: .4 },
  { t: 39.6, act: 1, beat: 0, awake: [1, 3, 4, 6], energy: .9 }, { t: 49.8, act: 2, beat: 24, awake: [5, 6], energy: .2 }, { t: 55.4, beat: 0, awake: [7, 9], energy: .2 }, { t: 64.0, act: 3, beat: 24, awake: [0, 1, 2, 3, 4, 7, 8, 9], energy: 1 }, { t: 71.9, hush: true }, { t: 71.95, final: true }
]
