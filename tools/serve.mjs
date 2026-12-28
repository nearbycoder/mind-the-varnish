// A tiny static server for docs/, with range requests for the trailer.
import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'
const root = new URL('../docs/', import.meta.url).pathname, port = Number(process.argv[2] || 4381)
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.txt': 'text/plain' }
createServer((q, s) => {
  let p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (p.endsWith('/')) p += 'index.html'
  try { const f = join(root, p), n = statSync(f).size, r = /bytes=(\d*)-(\d*)/.exec(q.headers.range || ''); const h = { 'content-type': T[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store', 'accept-ranges': 'bytes' }
    if (r) { const a = r[1] ? +r[1] : n - +r[2], b = r[1] && r[2] ? +r[2] : n - 1; s.writeHead(206, { ...h, 'content-range': `bytes ${a}-${b}/${n}`, 'content-length': b - a + 1 }); createReadStream(f, { start: a, end: b }).pipe(s) }
    else { s.writeHead(200, { ...h, 'content-length': n }); createReadStream(f).pipe(s) }
  } catch { s.writeHead(404); s.end('not found') }
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port + '/'))
