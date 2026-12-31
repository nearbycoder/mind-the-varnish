# Mind the Varnish

They've been waiting two hundred years for a wipe.

You work nights at the Halloway Collection, where every painting has gone brown. You have one cotton swab. Draw it across the dirt, along the brushwork, and roll it to a clean side with a flick. Clean a portrait and it climbs out to help. Clean a landscape and you have a window.

**[Play it](https://nearbycoder.github.io/mind-the-varnish/play/)** · [Trailer and more](https://nearbycoder.github.io/mind-the-varnish/) · [Buy Me a Coffee](https://buymeacoffee.com/nearbycoder)

![The Dowager Duchess climbing out of her picture](docs/media/shot-2.jpg)

It's a single-player incremental game with a beginning, a middle, a finale you play with your own hands, and an ending. It runs in the browser on WebGL 2, with nothing to install and no sign-in. It doesn't track you. Your progress is saved in your browser, and you can export it from the menu.

## Controls

| | Wipe | Roll the swab | Trolley |
|---|---|---|---|
| Mouse | hold and draw | flick, right click or wheel | button at the bottom |
| Touch | draw with a finger | flick, or tap with a second finger | button at the bottom |
| Keyboard | Space, with arrows or WASD | R | T |
| Gamepad | A, with the left stick | X | Y |

Each of these plays the whole game on its own. The menu has the rest of the keys, and settings for toggled wiping, automatic rolling, films that never tear, less motion, no flashes, text size and separate volumes.

## How it works

`src/` is the game itself, written in [Blood](https://blood-lang.org) and compiled to WebAssembly. Every picture is a grid of up to 512 × 512 cells, and each cell remembers how much soot, nicotine, varnish and overpaint is on it. All the cleaning, chemistry, household work, prices, unlocks and saves are decided there.

| File | What it holds |
|---|---|
| `src/surface.blood` | the layers on a canvas, and what lifts them |
| `src/swab.blood` | the hand: strokes, loading, rolling, tricks |
| `src/peel.blood` | hidden films, their edges, the long pull |
| `src/household.blood` | everyone you've woken and how each one works |
| `src/upgrades.blood` | the upgrades, what they cost, what they rule out |
| `src/canvases.blood` | the pictures and how tough each one is |
| `src/night.blood` | the campaign, midnight, the finale, commissions |
| `src/save.blood` | saving, loading and distrusting saves |

`client/` draws it with Three.js, plays the band, and passes your hand to the simulation. It contains no rules. `client/score.js` is the music, written out as notes. Each portrait you wake takes a chair in the band.

## Building it

The built game is in `docs/play/`, so a clone can be served straight away:

```sh
npm ci
npm run serve        # http://127.0.0.1:4381/
```

To rebuild it you need [Blood 0.0.28](https://blood-lang.org), clang with a wasm target, and Node 22 or later.

```sh
npm run build        # Blood to wasm, then the client bundle
npm run check        # Blood tests, check and lint, then the Node tests
node tests/campaigns.mjs           # six players, start to ending (slow)
npx playwright install             # once, for the next one
node tests/browser.mjs firefox keys   # play the first picture in a real browser
node tests/evening.mjs --speed=4      # an empty save to the credits, with a real mouse
```

`tests/rules.test.mjs` buys every upgrade and proves it does what its description says. `tests/campaigns.mjs` plays the campaign from an empty trolley to the ending with four strategies, one clumsy player and one forgetful one, on the shipped rules. `tests/builds.test.mjs` then checks that their setups differ, that your own hand still matters, and that nobody waits more than two minutes for the first one percent or more than eighteen for a picture. `tests/evening.mjs` plays the whole game in a real page and prints how long each picture took. Point it anywhere with `--url`, and see the top of the file for the browser, size, speed and player. `tests/shaders.test.mjs` reads every shader for maths that GLSL leaves undefined, which some graphics drivers turn into black holes.

The trailer is cut from the real game, stepped one frame at a time. Its shots, edit and sound are in `studio/`, and `studio/README.md` says how to film it again.

## Licence

The code is [MIT](LICENSE). The pictures, voices, sound and music are [CC BY 4.0](LICENSE-MEDIA.md). [CREDITS.md](CREDITS.md) lists the fonts, libraries and soundfont, and says plainly which parts were made with AI.
