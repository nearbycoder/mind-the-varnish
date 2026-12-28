# Filming the trailer

The trailer is the real game, stepped one sixtieth of a second at a time while Playwright takes a picture of each step. Its sound comes from the game too: the filming run writes down every wipe, roll and peel, and the game's own `Audio` class plays them back on an offline audio context, with the band playing the score live.

| File | |
|---|---|
| `shots.mjs` | what the hand and camera do in each shot |
| `film.mjs` | films shots into `out/<shot>/0000.jpg…` and a sound log |
| `cut.mjs` | the edit, the voice cues and what the band plays when |
| `sound.mjs` | renders `out/mix.wav` |
| `finish.sh` | joins it all, sets the loudness, writes captions and transcript |
| `voice/` | the narrator's takes |
| `saves/` | nights reached by the simulated players, used as starting points |

```sh
node studio/film.mjs all           # about ten minutes with a real GPU
node studio/film.mjs peel --stills --size 960x540   # five quick stills
node studio/sound.mjs
bash studio/finish.sh              # needs ffmpeg
```

Off camera, `film.mjs` cleans part of a picture with ordinary strokes so a shot can start half way through. It doesn't change any rules.
