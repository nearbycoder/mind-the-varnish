// The cover, 1600 x 900: a captured frame of the game with the name set on it.
import { chromium } from 'playwright'
import { readFileSync, readdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
const root = new URL('..', import.meta.url).pathname, OUT = process.env.FILM_OUT || root + 'studio/out'
// Film one frame of the duchess leaning out, with nothing over it.
execFileSync(process.execPath, [root + 'studio/film.mjs', 'page', 'cover', '--size', '1600x900'], { stdio: 'inherit', env: { ...process.env, FILM_OUT: OUT } })
const img = readFileSync(`${OUT}/cover/${readdirSync(OUT + '/cover')[0]}`).toString('base64'), font = readFileSync(root + 'docs/play/fonts/' + readdirSync(root + 'docs/play/fonts').find(f => /fell/i.test(f) && /roman|regular|\.woff2$/i.test(f) && !/ital/i.test(f))).toString('base64')
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1600, height: 900 } })
await p.setContent(`<style>@font-face{font-family:F;src:url(data:font/woff2;base64,${font})}body{margin:0;background:url(data:image/jpeg;base64,${img}) center/cover}div{position:absolute;inset:0;background:linear-gradient(90deg,#0d0508 0,#0d0508fa 24%,#0d050899 38%,#0d050800 56%);display:flex;align-items:center}h1{margin:0 0 0 70px;font:400 150px/.98 F,serif;color:#ffeabd;text-shadow:0 4px 6px #000,0 0 50px #000}</style><div><h1>Mind<br>the<br>Varnish</h1></div>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300)
await p.screenshot({ path: root + 'docs/media/cover.jpg', type: 'jpeg', quality: 90 }); await b.close()
