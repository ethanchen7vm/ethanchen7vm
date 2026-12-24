import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve, extname, sep } from 'node:path'
import { prefix } from './view.mjs'
const dir = fileURLToPath(new URL('../dist/', import.meta.url))
const mime = {
  '.html': 'text/html',
  '.xml': 'application/xml',
  '.mjs': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.css': 'text/css',
}
const port = Number(process.env.PORT || 7120)
createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname)
    if (pathname === '/' || pathname === prefix.slice(0, -1)) {
      res.writeHead(302, { Location: prefix })
      res.end()
      return
    }
    if (!pathname.startsWith(prefix)) throw Error()
    const target = resolve(
      dir,
      pathname.slice(prefix.length) + (pathname.endsWith('/') ? 'index.html' : ''),
    )
    const type = mime[extname(target)]
    if (!target.startsWith(resolve(dir) + sep) || !type || !['GET', 'HEAD'].includes(req.method))
      throw Error()
    const buffer = await readFile(target)
    res.writeHead(200, {
      'Content-Type': type + (type.startsWith('text/') ? '; charset=utf-8' : ''),
      'X-Content-Type-Options': 'nosniff',
    })
    res.end(req.method === 'HEAD' ? undefined : buffer)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}${prefix}`))
