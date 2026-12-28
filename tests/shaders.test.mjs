// GLSL leaves some maths undefined, and drivers differ: OpenGL often hides
// what Vulkan turns into NaN. This reads every shader in the client and the
// landing page and refuses anything that could go there.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const root = new URL('../', import.meta.url), files = [...readdirSync(new URL('client/', root)).filter(f => f.endsWith('.js')).map(f => 'client/' + f), 'docs/site.js']
// Every call of a GLSL function, with its arguments split at the top level.
// Math.pow and friends are JavaScript and are skipped.
export function calls(src, name) {
  const out = []
  for (const m of src.matchAll(new RegExp(`(?<![\\w.])${name}\\(`, 'g'))) {
    let d = 1, i = m.index + m[0].length, from = i; const args = []
    for (; d && i < src.length; i++) { const c = src[i]; if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) { if (!--d) args.push(src.slice(from, i).trim()) } else if (c === ',' && d === 1) { args.push(src.slice(from, i).trim()); from = i + 1 } }
    out.push({ args, line: src.slice(0, m.index).split('\n').length })
  }
  return out
}
const number = s => { const v = s.replace(/\b[a-z_]\w*\b(\.[xyzwrgba]+\b)?(?!\()/gi, m => /^(max|min|abs)$/.test(m) ? m : '5').replace(/\b(max|min|abs)\(/g, 'Math.$1('); try { return Function(`return ${v}`)() } catch { return NaN } }
const each = (name, bad) => { const found = []; for (const f of files) for (const c of calls(readFileSync(new URL(f, root), 'utf8'), name)) if (bad(c.args)) found.push(`${f}:${c.line} ${name}(${c.args.join(', ')})`); return found }

test('pow never gets a base that could be negative', () => assert.deepEqual(each('pow', a => !/^(max|abs|clamp|exp)\(/.test(a[0])), []))
test('sqrt and log never get a negative', () => { for (const n of ['sqrt', 'log', 'log2']) assert.deepEqual(each(n, a => !/^(max|abs|clamp|dot)\(/.test(a[0])), []) })
test('acos and asin stay inside -1 to 1', () => { for (const n of ['acos', 'asin']) assert.deepEqual(each(n, a => !/^clamp\(/.test(a[0])), []) })
test('smoothstep has its lower edge first', () => assert.deepEqual(each('smoothstep', a => !(number(a[0]) < number(a[1]))), []))
test('nothing that could be zero is normalized: use unit()', () => assert.deepEqual(each('normalize', a => !/,1\.\)$|^l(\+|$)/.test(a[0])), []))
// With multisampling, a value handed over by the vertex shader can run a little
// past its edge, so 1.-d*d dips below zero there and draws black.
const falls = src => [...src.matchAll(/1\.0?\s*-\s*(?:([a-zA-Z_][\w.]*)\s*\*\s*\1\b|(?:length|dot|abs|distance)\()/g)].filter(m => !/(max|clamp)\(\s*$/.test(src.slice(0, m.index)) && !/max\(0?\.0?,\s*$/.test(src.slice(0, m.index)))
test('a falloff like 1.-d*d is held at zero', () => {
  const found = []; for (const f of files) { const src = readFileSync(new URL(f, root), 'utf8'); for (const m of falls(src)) { const line = src.slice(m.index, m.index + 24); if (line.startsWith('1.-dot(a,a)*.75;')) continue; found.push(`${f}:${src.slice(0, m.index).split('\n').length} ${line}`) } }
  assert.deepEqual(found, []) // the one let through is the vignette, a full-screen pass where dot(a,a) stops at .5
  assert.equal(falls('float a=1.-d*d;').length, 1); assert.equal(falls('float a=max(0.,1.-d*d);').length, 0); assert.equal(falls('float a=1.-length(p);').length, 1)
})
test('the scan does find these', () => {
  assert.equal(calls('float a=pow(1.-dot(n,v),3.);', 'pow')[0].args[0], '1.-dot(n,v)'); assert.equal(calls('Math.pow(a, 2)', 'pow').length, 0)
  assert.ok(!(number('uLens.z') < number('uLens.z-2.'))); assert.ok(number('uLens.z-3.') < number('uLens.z'))
})
// GLSL ES reads sampler2D at low precision unless told otherwise, which shows
// as stripes when it is a depth or half-float texture. three.js says highp for
// ShaderMaterial and the built-in materials, but not for raw shaders.
test('every raw shader that samples a texture asks for highp samplers', () => {
  let raw = 0
  for (const f of files) {
    const src = readFileSync(new URL(f, root), 'utf8'); assert.ok(f === 'docs/site.js' || !/RawShaderMaterial|createShader\(|#version/.test(src), `${f} has a raw shader`)
    for (const [text] of src.matchAll(/`#version[^`]*`/g)) if (/uniform\s+sampler2D/.test(text)) { raw++; assert.ok(text.indexOf('precision highp sampler2D;') > 0 && text.indexOf('precision highp sampler2D;') < text.search(/uniform\s+sampler2D/), f) }
  }
  assert.equal(raw, 1)
  assert.match(readFileSync(new URL('node_modules/three/build/three.module.js', root), 'utf8'), /precision \$\{\s*parameters\.precision\s*\} sampler2D;/)
})
