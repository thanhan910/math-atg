import { createServer } from 'node:http'
import { mkdirSync, writeFileSync } from 'node:fs'
import { root, enhanced, page, licences } from './course.js'

if (!enhanced) console.warn('KaTeX, markdown-it or Mermaid not found in node_modules. Using the portable fallback renderer. Run npm install for full rendering.')
if (process.argv.includes('--smoke')) {
  writeFileSync(root + 'test-reader.html', page(true))
  console.log('Open test-reader.html to run browser checks with isolated, temporary state.')
} else if (process.argv.includes('--build')) {
  writeFileSync(root + 'reader.html', page())
  console.log('Open reader.html in your browser.')
} else if (process.argv.includes('--site')) {
  // Files for GitHub Pages. Never publish the portable fallback by accident.
  if (!enhanced) process.exit(1)
  mkdirSync(root + 'site', { recursive: true })
  writeFileSync(root + 'site/index.html', page())
  writeFileSync(root + 'site/third-party-licenses.txt', licences(true))
  console.log('Wrote site/.')
} else {
  const port = Number(process.env.PORT || 4173)
  createServer((req, res) => {
    const path = req.url.split('?')[0].slice(1)
    res.setHeader('Cache-Control', 'no-store')
    try {
      if (!path || path === 'index.html') {
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        return res.end(page())
      }
      if (path === 'test') {
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        return res.end(page(true))
      }
      res.writeHead(404).end()
    } catch (e) {
      console.error(e)
      res.writeHead(500).end('Unable to load reader')
    }
  }).listen(port, '127.0.0.1', () => console.log('Open http://127.0.0.1:' + port))
}
