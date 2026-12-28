// Pictures arrive as they are needed; the first canvas is all that blocks play.
import * as THREE from 'three'
const base = new URL('../art/', import.meta.url)
const cache = new Map()
export let ART = null
export async function loadIndex() { ART = await (await fetch(new URL('art.json', base))).json(); return ART }
export function image(name) {
  if (!cache.has(name)) cache.set(name, (async () => {
    for (let k = 0; ; k++) { try { const r = await fetch(new URL(name, base)); if (!r.ok) throw Error(name + ' ' + r.status); return await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }) } catch (e) { if (k > 2) { cache.delete(name); throw e } await new Promise(r => setTimeout(r, 400 << k)) } }
  })())
  return cache.get(name)
}
let aniso = 8; export const setAniso = n => { aniso = n }
export function texture(img, o = {}) {
  const c = document.createElement('canvas'); let src = img
  // Bitmaps are y-down; draw once so every texture is y-up without flags.
  c.width = o.w ?? img.width; c.height = o.h ?? img.height
  const g = c.getContext('2d'); g.drawImage(src, 0, 0, c.width, c.height)
  const t = new THREE.Texture(c); t.colorSpace = o.data ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = aniso; t.wrapS = t.wrapT = o.wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t
}
export async function guidePixels(id, w, h) {
  const img = await image(id + '-guide.png'), c = document.createElement('canvas'); c.width = w; c.height = h
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, w, h).data, o = new Uint8Array(512 * 512 * 4)
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const a = (y * w + i) * 4, b = (y * 512 + i) * 4; o[b] = d[a]; o[b + 1] = d[a + 1]; o[b + 2] = d[a + 2] & 15; o[b + 3] = d[a + 2] & 128 ? 255 : 0 }
  cache.delete(id + '-guide.png'); return o
}
