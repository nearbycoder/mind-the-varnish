// Bundle the client with its one dependency, three.js, into a single file.
import { build } from 'esbuild'
const dev = process.argv.includes('--dev')
await build({ entryPoints: { game: 'client/main.js' }, bundle: true, minify: !dev, format: 'esm', target: 'es2022', outdir: 'docs/play/js', legalComments: 'linked', logLevel: 'warning', sourcemap: false })
console.log('client bundled')
