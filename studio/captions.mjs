// Writes the WebVTT captions and the transcript from the edit, and prints
// each shot's folder, first frame and frame count for finish.sh.
import { writeFileSync } from 'node:fs'
import { CUT, VOICES, LENGTH } from './cut.mjs'
const M = new URL('../docs/media/', import.meta.url), tc = s => `00:${String(Math.floor(s / 60)).padStart(2, '0')}:${(s % 60).toFixed(3).padStart(6, '0')}`
const LEN = { d_wake: 4.4, s_wake: 3.0, i_found: 1.6, k_quip1: .9 }, end = (v, i) => Math.min(VOICES[i + 1]?.at ?? LENGTH, v.at + (v.to ? v.to - (v.from ?? 0) : LEN[v.file.match(/(\w+)\.mp3/)[1]]) + .45)
writeFileSync(new URL('trailer.vtt', M), 'WEBVTT\n\n' + VOICES.map((v, i) => `${tc(v.at)} --> ${tc(end(v, i))}\n${v.who ? `<v ${v.who}>${v.who}: ` : ''}${v.text}\n`).join('\n'))
writeFileSync(new URL('transcript.txt', M), 'Mind the Varnish: trailer transcript\n\nEvery picture was captured from the game. The band plays throughout.\n\n' + VOICES.map(v => `${v.who ?? 'Narrator'}: ${v.text}`).join('\n') + '\n')
for (const c of CUT) console.log(c.shot, Math.round(c.from * 60), Math.round(c.sec * 60))
