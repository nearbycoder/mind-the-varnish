// Read the Blood sources and write docs/play/js/layout.js: field offsets,
// constants and every name the client shows. The client never infers rules.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'

const read = f => readFileSync('src/' + f, 'utf8')
const all = readdirSync('src').filter(f => f.endsWith('.blood') && !f.includes('_tests')).map(read).join('\n')
const abi = {}, sizes = { f64: 1 }
for (const [, name, fields] of read('state.blood').matchAll(/@repr\(C\).*?\npub struct (\w+) \{([^]*?)\n\}/g)) {
  const rows = {}
  let size = 0
  for (let line of fields.trim().split('\n')) {
    line = line.split('//')[0].trim()
    if (!line) continue
    const [, field, type, count] = line.match(/^(\w+): \[?(\w+)(?:; (\d+)\])? = /) ?? []
    assert(field && sizes[type], 'Unrecognized field ' + line)
    rows[field] = [size, Number(count || 1), sizes[type]]
    size += sizes[type] * Number(count || 1)
  }
  abi[name] = rows
  sizes[name] = size
}
const module = await WebAssembly.compile(readFileSync(process.argv[2]))
assert.deepEqual(WebAssembly.Module.imports(module), [], 'The game must be freestanding')
const named = (file, n = 2) => [...read(file).matchAll(/^\/\/\/ (.+)\npub const (\w+): \w+ = ([\d.]+)$/gm)]
  .map(([, text, key, id]) => [key, Number(id), ...text.split(' | ')])
const list = (file, name) => JSON.parse(read(file).match(new RegExp('const ' + name + ': [^=]+= (\\[[^\\]]+\\])'))[1])
const [BOARD, ACT, DEEP, GROWTH, MOST, RIVAL, NEEDS] = ['BOARD', 'ACT', 'DEEP', 'GROWTH', 'MOST', 'RIVAL', 'NEEDS'].map(n => list('upgrades.blood', n))
const upgrades = named('upgrades.blood').map(([key, id, name, text], n) => {
  assert.equal(id, n)
  return { id, key, name, text, board: BOARD[n], act: ACT[n], deep: DEEP[n], max: MOST[n], rival: RIVAL[n], needs: NEEDS[n] }
})
assert.equal(new Set(upgrades.map(u => u.name)).size, upgrades.length)
const [W, H, SIT] = ['WIDTHS', 'HEIGHTS', 'SITTERS'].map(n => list('canvases.blood', n))
const canvases = named('canvases.blood').map(([key, id, title, art], n) => ({ id, title, art, w: W[n], h: H[n], sitter: SIT[n] }))
const portraits = named('household.blood').map(([key, id, name, art, text]) => ({ id, name, art, text }))
const HANG = list('night.blood', 'RULE_CANVAS'), rules = named('night.blood').map(([key, id, name, text]) => ({ id, name, text, canvas: HANG[id] }))
const K = Object.fromEntries([...all.matchAll(/^pub const (\w+): (?:u64|f64) = ([0-9.]+)$/gm)].map(([, k, v]) => [k, Number(v)]))
const out = { abi, SIZE: sizes.Game, K, upgrades, canvases, portraits, rules }
writeFileSync('docs/play/js/layout.js', '// Generated from Blood by tools/bindings.mjs. Do not edit.\n' +
  Object.entries(out).map(([k, v]) => `export const ${k} = ${JSON.stringify(v, null, k === 'upgrades' ? 1 : 0)}`).join('\n') + '\n')
writeFileSync('docs/upgrades.json', JSON.stringify({ title: 'Mind the Varnish', upgrades: upgrades.map(({ key, name, text, board }) => ({ id: key.toLowerCase(), board, name, text })) }) + '\n')
console.log(`layout: ${sizes.Game * 8} bytes, ${upgrades.length} upgrades, ${canvases.length} canvases, no imports`)
