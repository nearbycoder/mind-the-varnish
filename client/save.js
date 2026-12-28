// Saves live in this browser. Two slots, so a bad write never costs a night.
const KEY = 'mind-the-varnish', OLD = KEY + '-before', SET = KEY + '-settings'
const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode(...u8.subarray(i, i + 32768)); return btoa(s) }
const un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0))
const sum = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36) }
// Grime is flat, so runs squeeze it well enough without waiting for anything.
const squeeze = a => { const o = []; for (let i = 0; i < a.length;) { let n = 1; while (n < 255 && a[i + n * 4] === a[i] && i + n * 4 < a.length) n++; o.push(n, a[i]); i += n * 4 } return o }
export function packCells(c) { const o = []; for (let p = 0; p < 4; p++) o.push(squeeze(c.subarray(p))); const n = o.reduce((a, b) => a + b.length + 4, 0), u = new Uint8Array(n); let at = 0; for (const x of o) { new DataView(u.buffer).setUint32(at, x.length); u.set(x, at + 4); at += x.length + 4 } return b64(u) }
export function openCells(t, size) { const u = un64(t), c = new Uint8Array(size), v = new DataView(u.buffer); let at = 0; for (let p = 0; p < 4; p++) { const n = v.getUint32(at); at += 4; if (at + n > u.length) throw Error('short'); let w = p; for (let i = 0; i < n; i += 2) for (let k = 0; k < u[at + i] && w < size; k++, w += 4) c[w] = u[at + i + 1]; at += n } return c }
export function record(sim, extra) { const { fields, cells } = sim.exportState(); return { v: 1, t: Date.now(), f: fields.map(x => Number.isFinite(x) ? +x.toPrecision(12) : 0), c: packCells(cells), x: extra } }
export function store(rec) { try { const body = JSON.stringify(rec), was = localStorage.getItem(KEY); if (was) localStorage.setItem(OLD, was); localStorage.setItem(KEY, sum(body) + '.' + body); return true } catch { return false } }
const read = t => { if (!t) return null; const i = t.indexOf('.'), body = t.slice(i + 1); if (i < 0 || sum(body) !== t.slice(0, i)) return null; try { const r = JSON.parse(body); return r?.v === 1 && Array.isArray(r.f) && typeof r.c === 'string' ? r : null } catch { return null } }
export function fetchSave() { try { for (const k of [KEY, OLD]) { const r = read(localStorage.getItem(k)); if (r) return r } } catch {} return null }
export function hadSave() { try { return !!localStorage.getItem(KEY) } catch { return false } }
export function wipe() { try { localStorage.removeItem(KEY); localStorage.removeItem(OLD) } catch {} }
export const toCode = rec => { const b = JSON.stringify(rec); return 'VARNISH1.' + sum(b) + '.' + b64(new TextEncoder().encode(b)) }
export function fromCode(t) { const m = /^VARNISH1\.(\w+)\.([A-Za-z0-9+/=]+)$/.exec(t.replace(/\s+/g, '')); if (!m) return null; try { return read(m[1] + '.' + new TextDecoder().decode(un64(m[2]))) } catch { return null } }
export const DEFAULTS = { music: .7, fx: .85, voice: 1, mute: false, captions: true, quality: 'auto', hold: 'hold', autoroll: false, notear: false, ghost: false, above: false, calm: false, flash: true, buzz: true, text: 1 }
export function settings() { let s = {}; try { s = JSON.parse(localStorage.getItem(SET) || '{}') } catch {} const o = { ...DEFAULTS, calm: matchMedia('(prefers-reduced-motion:reduce)').matches }; for (const k in o) if (typeof s?.[k] === typeof o[k]) o[k] = s[k]; return o }
export function keepSettings(s) { try { localStorage.setItem(SET, JSON.stringify(s)) } catch {} }
