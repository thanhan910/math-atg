import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
import { lessons, page, read, root, enhanced } from '../course.js'

const course = lessons()
// Load the same KaTeX and markdown-it bundles the reader inlines.
function renderer(withLibs) {
  const context = vm.createContext({})
  context.window = context
  if (withLibs) for (const lib of ['katex/dist/katex.min.js','markdown-it/dist/markdown-it.min.js'])
    vm.runInContext(readFileSync(root+'node_modules/'+lib,'utf8'), context)
  return vm.runInContext(read('src/render.js')+'\n'+read('src/labs.js')+
    '\n;({render, titleHTML, math, flow, prose, twoOrder, weight, labs, mountLab, egcd, inverseMod, padicDigits, henselLifts, lowRank, picture, wireOutputs, projectedTriangle, rectangleWidth, binaryEntropy, localGap})', context)
}
const api = renderer(enhanced)
const portable = renderer(false)

test('all lectures are addressable, internally linked and complete',()=>{
  const ids = new Set(course.map(l=>l.id))
  assert.equal(ids.size,course.length)
  assert.ok(course.length>=100, 'expected at least 100 lectures, got '+course.length)
  assert.equal(new Set(course.map(l=>l.part)).size,18)
  for (const l of course) assert.ok(l.goal, 'stage goal for '+l.part)
  const experiments = new Set()
  let diagrams=0
  for(const lesson of course) {
    const {id,title,vi,body}=lesson
    assert.match(id,/^[a-z-]+$/)
    assert.ok(title && vi && body.length>1200,id)
    assert.doesNotMatch(body,/<!--|\bImagine\b|\bPicture (two|a|an|the)\b/,id)
    const html=api.render(body)
    assert.doesNotMatch(html,/unsupported|katex-error|undefined|:::|```|\$\$/,id)
    assert.ok((html.match(/class="practice"/g)?.length||0)>=2,id+' needs exercises')
    assert.equal(html.match(/Worked solution/g)?.length,html.match(/class="practice"/g)?.length,id)
    assert.ok((html.match(/data-answer=/g)?.length||0)>=1,id+' needs a quick check')
    assert.ok(html.includes(enhanced?'class="katex"':'<math '),id)
    assert.doesNotMatch(portable.render(body),/:::|```lab/,id)
    for(const [,ref] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(ref),ref)
    for(const [,name] of html.matchAll(/data-lab="([^"]+)"/g)) experiments.add(name)
    diagrams += html.match(/class="(flow|mermaid)"/g)?.length || 0
  }
  assert.deepEqual([...experiments].sort(),Object.keys(api.labs).sort())
  assert.ok(diagrams>=5,'diagrams '+diagrams)
})

test('the built page is self-contained and its scripts compile',()=>{
  for (const full of [false, ...(enhanced?[true]:[])]) {
    const html=page(false, full)
    assert.doesNotMatch(html,/<(?:script|link)[^>]+(?:src|href)="(?!data:)/)
    for (const [,css] of html.matchAll(/<style>([\s\S]*?)<\/style>/g)) assert.doesNotMatch(css,/url\((?!data:)/)
    const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    assert.equal(scripts.length, full?4:1)
    for (const [,code] of scripts) new vm.Script(code)
  }
})

test('math, diagrams and fenced code are encoded',()=>{
  assert.match(portable.math('\\frac{1}{2}'),/<mfrac>/)
  assert.match(portable.math('\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}'),/<mtable>/)
  assert.match(portable.math('\\unknown'),/unsupported/)
  assert.match(api.math('\\unknowncommand{'),/unsupported/)
  assert.match(api.render(':::definition Rank\nThe **rank** is $r$.'),/class="callout definition".*Rank.*<strong>rank<\/strong>/s)
  assert.match(api.render('| a | b |\n|---|---|\n| 1 | $x$ |'),/<table>.*<td>/s)
  assert.match(api.render('- one\n- two'),/<li>one<\/li>/)
  assert.match(portable.render('- one\n- two'),/<li>one<\/li>/)
  assert.match(api.render('```python\nprint(1)  # one\n```'),/tok-f.*tok-n.*tok-c/s)
  assert.match(api.render('[x](https://example.org)'),/target="_blank" rel="noopener"/)
  assert.match(api.flow('flowchart TD\nA[Left] --> B[Right]'),/<svg/)
  assert.doesNotMatch(api.render('```html\n<script>bad()</script>\n```'),/<script>/)
  assert.doesNotMatch(api.render('<img src=x>'),/<img/)
})

test('interactive computations and boundary conditions',()=>{
  const {labs, weight, twoOrder}=api
  assert.equal(twoOrder(0),Infinity)
  assert.equal(twoOrder(-40),3)
  assert.equal(weight(0,5),5)
  assert.ok(Math.abs(weight(Math.sqrt(3)/2,3)-4.5)<1e-10)
  assert.match(labs.rank[2](0)[1],/rank = 1/)
  assert.match(labs.rank[2](-2)[1],/area = 4.*rank = 2/)
  assert.match(labs.residue[2](4,-3)[1],/residue is 13/)
  assert.match(labs.distance[2](3,35)[0],/1 \/ 32/)
  assert.match(labs.distance[2](4,4)[1],/zero/)
  assert.match(labs.errors[2](7,6)[1],/Rejected/)
  assert.match(labs.errors[2](7,7)[1],/Allowed/)
  assert.match(labs.bound[2](32,32,3,1)[0],/≥ 24/)
  assert.match(labs.bound[2](10,11,3,1)[0],/Choose/)
  const {egcd, inverseMod, padicDigits, henselLifts, lowRank, picture}=api
  assert.deepEqual([egcd(252,198).g, 252*egcd(252,198).x+198*egcd(252,198).y],[18,18])
  assert.equal(inverseMod(3,7),5)
  assert.equal(inverseMod(2,4),null)
  assert.equal(padicDigits(1,3,2).digits.slice(0,8).join(''),'11010101')
  assert.equal(padicDigits(-1,1,5).digits.join(''),'444444444444')
  assert.equal(padicDigits(1,5,5).v,-1)
  for (const [k,m,x] of henselLifts(7,2,5).rows) assert.equal(x*x%m,2n,'lift '+k)
  assert.match(henselLifts(5,2,3).error,/not a square/)
  assert.match(labs.crt[2](2,3)[1],/is 8\./)
  assert.match(labs.span[2](4,2)[1],/one line/)
  const {sigma}=lowRank(picture,3)
  assert.ok(sigma[3]<1e-6 && sigma[2]>0.1,'picture has rank 3')
  assert.match(labs.lowrank[2](3)[1],/Exact/)
  for(const [id,[,params,draw]] of Object.entries(labs)){
    if(id==='entries') continue
    for(const i of [1,2,3]) assert.doesNotMatch(draw(...params.map(p=>p[i])).join(' '),/NaN|undefined|Infinity/,id)
  }
})

test('matrix selection and reset update the displayed address',()=>{
  const stage={querySelectorAll:()=>Array(6).fill({focus(){}})}, result={}, reset={}
  api.mountLab({dataset:{lab:'entries'},querySelector:key=>({'.stage':stage,'.result':result,'header button':reset})[key]})
  assert.match(result.textContent,/meet at 0/)
  stage.onclick({target:{matches:()=>true,dataset:{cell:'5'}}})
  assert.match(result.textContent,/meet at 7/)
  assert.match(stage.innerHTML,/a_\{23\}=7/)
  reset.onclick()
  assert.match(result.textContent,/meet at 0/)
})

test('the examples satisfy the stated matrix identities',()=>{
  for(let q=1;q<=12;q++){
    const m=2**q, z=[1,1/m,m,1], g=[0,0,-m,0], l=[0,-1/m,0,0]
    assert.equal(z[0]*z[3]-z[1]*z[2],0)
    assert.deepEqual(z.map((x,i)=>x+g[i]+l[i]),[1,0,0,1])
    assert.ok(g.every(x=>x%m===0))
  }
})

// The Vietnamese edition must mirror the English one: same math, same practice blocks, same labs and links.
test('every lecture has a matching Vietnamese version',()=>{
  const ids = new Set(course.map(l=>l.id))
  const shape = body => {
    const html = api.render(body)
    return {
      math: (body.match(/\$\$[\s\S]+?\$\$|\$[^$\n]+\$/g)||[]).length,
      practice: html.match(/class="practice"/g)?.length||0,
      checks: html.match(/data-answer=/g)?.length||0,
      labs: [...body.matchAll(/```lab\n(\w+)/g)].map(m=>m[1]).join(),
      diagrams: (body.match(/```mermaid/g)||[]).length,
      callouts: (body.match(/^:::\w+/gm)||[]).length,
    }
  }
  const missing = course.filter(l=>!l.tr?.vi).map(l=>l.id)
  if(!process.env.PARTIAL) assert.deepEqual(missing,[],'untranslated lectures')
  for (const l of course.filter(l=>l.tr?.vi)) {
    const v = l.tr.vi
    assert.ok(v.title && v.part && v.goal, l.id)
    assert.deepEqual(shape(v.body), shape(l.body), l.id)
    const html = api.render(v.body)
    assert.doesNotMatch(html,/unsupported|katex-error|undefined|:::|```|\$\$/,l.id)
    for (const [,ref] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(ref), l.id+' → '+ref)
    // English answers stay accepted in Vietnamese mode.
    const en = [...api.render(l.body).matchAll(/data-answer="([^"]*)"/g)].map(m=>m[1].split('|')[0])
    const vi = [...html.matchAll(/data-answer="([^"]*)"/g)].map(m=>m[1].split('|'))
    en.forEach((a,i)=>assert.ok(vi[i].includes(a), l.id+' answer '+a))
  }
})

test('nine-valued wires give each diagonal label once and no mixed labels',()=>{
  const labels=new Set()
  for(let i=0;i<9;i++) for(let j=0;j<9;j++) for(let k=0;k<9;k++){
    const out=api.wireOutputs(i,j,k)
    if(out.includes(null)) continue
    const [a,b,c]=out
    assert.deepEqual(a,b)
    assert.deepEqual(a,c)
    assert.equal(a[0],i)
    assert.equal(a[1],(j-i+9)%9)
    assert.ok([0,1,3,4].includes(a[1]))
    assert.equal((i+2*a[1])%9,k)
    assert.ok(!labels.has(a.join()))
    labels.add(a.join())
  }
  assert.equal(labels.size,36)
  assert.match(api.labs.wiretest[2](7,2,6)[1],/\(7,4\)/)
  assert.match(api.labs.wiretest[2](7,2,5)[1],/zero/)
})

test('projected triangle widths match the edge formula and the normalized mean',()=>{
  let widths=0, unit=0
  for(let angle=0;angle<180;angle++){
    const [a,b,c]=api.projectedTriangle(angle)
    const width=Math.max(a,b,c)-Math.min(a,b,c)
    assert.ok(Math.abs(width*2-Math.abs(a-b)-Math.abs(b-c)-Math.abs(c-a))<1e-12)
    assert.ok(width>=Math.sqrt(3)/2-1e-12 && width<=1+1e-12)
    widths+=width
    unit+=Math.abs(a-b)
  }
  assert.ok(Math.abs(widths/unit-1.5)<1e-12)
})

test('section headings typeset inline math and retain the original study-guide target',()=>{
  for(const engine of [api,portable]){
    const html=engine.render('### Roots in $\\mathbb{Q}_3$ and $x^2=2$ <tag>')
    assert.match(html,/data-section="Roots in \$\\mathbb\{Q\}_3\$ and \$x\^2=2\$ &lt;tag&gt;"/)
    assert.doesNotMatch(html,/<tag>|unsupported/)
    assert.equal((html.match(/<math\b/g)||[]).length,2)
    assert.doesNotMatch(html.split('">Roots in ').at(-1),/\$/)
  }
})

test('all section formulas render with both engines in both languages',()=>{
  for(const l of course) for(const source of [l.body,l.tr.vi.body]){
    for(const line of source.split('\n').filter(x=>x.startsWith('### ') && x.includes('$'))){
      for(const engine of [api,portable]){
        const html=engine.render(line)
        assert.match(html,/<math\b/,line)
        assert.doesNotMatch(html,/unsupported|katex-error/,line)
      }
    }
  }
})

test('advanced lectures keep matching formulas, links and lab order',()=>{
  // A translator can put the linked noun before its formula.
  const extract=s=>({
    math:s.match(/\$\$[\s\S]+?\$\$|\$[^$\n]+\$/g),
    links:s.match(/\]\([^)]+\)/g),
    labs:s.match(/\x60{3}lab\n\w+/g)
  })
  for(const l of course.filter(l=>parseInt(l.part)>=11&&parseInt(l.part)<=17)){
    assert.deepEqual(extract(l.body),extract(l.tr.vi.body),l.id)
  }
})

test('advanced experiments have the expected normalization and limits',()=>{
  const {rectangleWidth,binaryEntropy,localGap}=api
  assert.equal(rectangleWidth(0),3)
  assert.equal(rectangleWidth(90),4)
  assert.ok(Math.abs(rectangleWidth(Math.atan2(4,3)*180/Math.PI)-5)<1e-12)
  assert.equal(binaryEntropy(0),0)
  assert.equal(binaryEntropy(1),0)
  assert.equal(binaryEntropy(0.5),1)
  assert.equal(binaryEntropy(0.25),binaryEntropy(0.75))
  assert.ok(Math.abs(localGap(2,1,1)-Math.log(4/3))<1e-12)
  for(const p of [2,3,5,7])for(let m=1;m<12;m++){
    assert.ok(localGap(p,m,1)<localGap(p,m+1,1))
    assert.ok(localGap(p,m,1)<Math.LN2)
  }
})

test('portable math covers titles and complete lessons in both languages',()=>{
  for(const l of course) for(const {title,body} of [l,l.tr.vi]){
    const html=portable.titleHTML(title)+portable.render(body)
    const unsupported=html.match(/<code class="unsupported">([^<]*)/)
    assert.ok(!unsupported,l.id+' unsupported formula: '+unsupported?.[1])
    assert.doesNotMatch(html,/NaN|undefined/,l.id)
  }
})

test('portable math respects single-token arguments and nested structures',()=>{
  const m=portable.math
  assert.match(m('\\tfrac12+123'),/<mfrac><mn>1<\/mn><mn>2<\/mn><\/mfrac><mo>\+<\/mo><mn>123<\/mn>/)
  assert.match(m('\\sqrt[3]2'),/<mroot><mn>2<\/mn><mrow><mn>3<\/mn><\/mrow><\/mroot>/)
  assert.match(m('x\\not\\equiv0\\pmod{p^2}'),/≢.*mod .*<msup><mi>p<\/mi><mn>2/)
  assert.match(m('6\\nmid62500'),/∤.*<mn>62500/)
  assert.match(m('\\binom42'),/<mfrac linethickness="0"><mn>4<\/mn><mn>2/)
  const nested=m('\\begin{aligned}A&=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}\\\\B&=0\\end{aligned}')
  assert.equal(nested.match(/<mtable>/g).length,2)
  assert.equal(nested.match(/<mtr>/g).length,4)
  assert.equal(nested.match(/<mtd\b/g).length,8)
  assert.match(m('\\begin{cases}1&x>0\\\\0&x=0\\end{cases}'),/<mo>\{<\/mo><mtable>/)
  assert.match(m('\\begin{array}{cc|c}1&0&2\\end{array}'),/<mo>∣<\/mo>/)
  for(const bad of ['\\frac1','\\sqrt[3','\\begin{cases}1','\\begin{bmatrix}1\\end{array}','\\unknown{<b>}']){
    const html=m(bad)
    assert.match(html,/class="unsupported"/)
    assert.doesNotMatch(html,/<b>/)
  }
})
