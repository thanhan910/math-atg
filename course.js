import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export const root = fileURLToPath(new URL('.', import.meta.url))
export const read = path => readFileSync(root + path, 'utf8').replaceAll('\r\n', '\n')

// One stage per file. The first line is "# N. Stage title | goal".
// Lecture header: "## Title | id | Vietnamese title | Level".
function parse(path) {
  const [header, ...entries] = read(path).trim().split(/^## /m)
  const [part, goal = ''] = header.trim().replace(/^# /, '').split(' | ')
  return entries.map(text => {
    const [meta, ...lines] = text.trim().split('\n')
    const [title, id, alt, level = 'Established'] = meta.split(' | ').map(s => s.trim())
    return { title, id, alt, part, goal, level, body: lines.join('\n').trim() }
  })
}

// lectures/vi/ holds the Vietnamese edition: same file names and ids, header "## Vietnamese title | id | English title | Level".
export function lessons() {
  return readdirSync(root + 'lectures').filter(f => f.endsWith('.md')).sort().flatMap(file => {
    const vi = existsSync(root + 'lectures/vi/' + file) ? parse('lectures/vi/' + file) : []
    return parse('lectures/' + file).map(({ alt, ...l }) => {
      const v = vi.find(x => x.id === l.id)
      return { ...l, vi: alt, ...(v ? { tr: { vi: { title: v.title, part: v.part, goal: v.goal, body: v.body } } } : {}) }
    })
  })
}

// Browser bundles from node_modules. They are inlined so reader.html works offline as one file.
export const vendor = {
  katexCss: 'katex/dist/katex.min.css',
  katex: 'katex/dist/katex.min.js',
  markdownit: 'markdown-it/dist/markdown-it.min.js',
  mermaid: 'mermaid/dist/mermaid.min.js'
}
export const enhanced = Object.values(vendor).every(p => existsSync(root + 'node_modules/' + p))
const lib = p => readFileSync(root + 'node_modules/' + p, 'utf8')
const inlineScript = code => '<script>' + code.replace(/<\/script/gi, '<\\/script') + '</script>'

function katexCss() {
  // Keep only the woff2 fonts and embed them as data URLs.
  return lib(vendor.katexCss).replace(/src:url\(fonts\/([\w-]+)\.woff2\)[^;}]*/g, (_, name) =>
    'src:url(data:font/woff2;base64,' + readFileSync(root + 'node_modules/katex/dist/fonts/' + name + '.woff2').toString('base64') + ') format("woff2")')
}

// Licence notices for the bundled libraries, which their licences require us to pass on.
const licenceFile = dir => {
  const name = readdirSync(root + 'node_modules/' + dir).find(f => /^(licen[cs]e|copying)/i.test(f))
  return name ? read('node_modules/' + dir + '/' + name).trim() : ''
}
export function licences(all = false) {
  const names = all
    ? Object.keys(JSON.parse(read('package-lock.json')).packages).filter(k => k && existsSync(root + k)).map(k => k.replace(/^node_modules\//, ''))
    : ['katex', 'markdown-it', 'mermaid']
  return names.map(name => {
    const { version, license } = JSON.parse(read('node_modules/' + name + '/package.json'))
    return [name, version, license ? '(' + license + ')' : ''].join(' ').trim() + '\n\n' + (licenceFile(name) || 'No licence file in the package.')
  }).join('\n\n' + '='.repeat(72) + '\n\n') + '\n'
}

export function page(test = false, full = enhanced) {
  const data = JSON.stringify(lessons()).replaceAll('<', '\\u003c')
  const code = ['render', 'labs', 'reader'].map(name => read('src/' + name + '.js')).join('\n')
  const libs = full ? '<!--\nBundled libraries\n\n' + licences().replace(/--+/g, '-') + '-->\n<style>' + katexCss() + '</style>' +
    [vendor.katex, vendor.markdownit, vendor.mermaid].map(p => inlineScript(lib(p))).join('') : ''
  return read('index.html')
    .replace('<!-- styles -->', () => '<style>' + read('src/style.css') + '</style>')
    .replace('<!-- vendor -->', () => libs)
    .replace('<!-- reader -->', () => inlineScript('const course = ' + data + '\nconst smokeMode = ' + test + '\n' + code +
      (test ? '\n' + read('tests/browser.js') : '')))
}
