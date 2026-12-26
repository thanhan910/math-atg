// A small DOM test double exercises the reader controller without a browser package.
// This tests state transitions, not layout, browser parsing or typography.
import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { lessons, page } from '../course.js'

function start(saved = {}) {
  const nodes = new Map(), handlers={}, events={}
  function node(selector) {
    if(!nodes.has(selector)) nodes.set(selector,{
      dataset:{},style:{setProperty(){}},classList:{toggle(){},remove(){}},
      setAttribute(k,v){this[k]=v},close(){this.open=false},showModal(){this.open=true},
      focus(){},querySelector:node,offsetTop:0,offsetHeight:30,clientHeight:550,scrollTop:0
    })
    return nodes.get(selector)
  }
  const document={querySelector:node,querySelectorAll:()=>[],body:node('body'),
    documentElement:node('html'),addEventListener:(k,fn)=>handlers[k]=fn}
  const context=vm.createContext({
    document,location:{hash:''},history:{},window:{addEventListener:(k,fn)=>events[k]=fn},
    matchMedia:()=>({matches:false}),scrollTo(){},scrollY:0,clearTimeout(){},setTimeout(){},
    localStorage:{getItem:k=>saved[k]??null,setItem:(k,v)=>saved[k]=v}
  })
  vm.runInContext(page(false,false).match(/<script>([\s\S]*?)<\/script>/)[1],context)
  const click=action=>handlers.click({target:{closest:s=>s==='button'?{dataset:{action}}:null}})
  function submit(value,answer){
    const target={id:answer?'':'ask',querySelector:()=>({value}),dataset:{answer},nextElementSibling:{},reset(){}}
    handlers.submit({preventDefault(){},target})
    return target.nextElementSibling
  }
  return {node,context,events,submit,click}
}

test('render every route, check every answer, recover from unknown route',()=>{
  const {node,context,events,submit}=start()
  for(const l of lessons()){
    context.location.hash='#'+l.id
    events.hashchange()
    const title=node('main').innerHTML.match(/<h1>(.*?)<\/h1>/)[1]
    if(l.title.includes('$')){
      assert.match(title,/<math /,l.id)
      assert.doesNotMatch(title,/\$|unsupported/,l.id)
      assert.doesNotMatch(context.document.title,/\$|\\mathbb/,l.id)
    } else assert.equal(title,l.title.replaceAll('&','&amp;').replaceAll('<','&lt;'),l.id)
    const answer=node('main').innerHTML.match(/data-answer="([^"]+)"/)[1].replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&')
    for (const accepted of answer.split('|')) assert.equal(submit(accepted,answer).className,'correct',l.id+' '+accepted)
    assert.equal(submit('wrong',answer).className,'retry')
  }
  context.location.hash='#missing'
  events.hashchange()
  assert.match(node('main').innerHTML,/What is a matrix/)
})

test('bookmarks, completion, notes, and reading position survive a new session',async()=>{
  const stored={}
  const a=start(stored)
  a.context.location.hash='#rank'
  a.events.hashchange()
  await a.click('done')
  await a.click('bookmark')
  await a.click('note')
  a.node('textarea').value='Why does the kernel grow?'
  a.node('textarea').oninput()
  a.context.scrollY=240
  a.events.pagehide()
  const b=start(stored)
  assert.match(b.node('main').innerHTML,/Rank and kernel/)
  assert.equal(b.node('#count').textContent,1)
  assert.equal(b.node('#bar').value,1)
  assert.equal(JSON.parse(stored['atg-reader-1']).positions.rank,240)
  await b.click('note')
  assert.equal(b.node('textarea').value,'Why does the kernel grow?')
  await b.click('done')
  assert.equal(b.node('#bar').value,0)
})

test('light mode and font choice survive a new session',async()=>{
  const stored={}
  const a=start(stored)
  assert.equal(a.node('html').dataset.mode,'dark')
  assert.equal(a.node('html').dataset.font,'serif')
  await a.click('theme')
  assert.equal(JSON.parse(stored['atg-reader-1']).theme,'light')
  assert.equal(start(stored).node('html').dataset.mode,'light')
  const old=start({'atg-reader-1':JSON.stringify({theme:'dark',v2:true,v3:true,done:['rank']})})
  assert.equal(old.node('html').dataset.font,'serif')
  assert.equal(old.node('#bar').value,1)
})

test('study guide cites matching text and handles missing content',async()=>{
  const {node,submit,click}=start()
  submit('what is a kernel?')
  assert.match(node('#response').innerHTML,/href="#rank"/)
  submit('zzzzzz')
  assert.match(node('#response').innerHTML,/No matching/)
  await click('search')
  const field=node('dialog input')
  field.value='ma tran'
  field.oninput()
  assert.match(node('#matches').innerHTML,/href="#matrix"/)
})

test('the short route follows the course order and offers the next unread lecture',async()=>{
  const stored={}
  const {node,context,events,click}=start(stored)
  const ids=lessons().map(l=>l.id)
  const route=[...vm.runInContext('shortRoute',context)]
  assert.equal(new Set(route).size,route.length)
  const places=route.map(id=>ids.indexOf(id))
  assert.ok(places.every((n,i)=>n>(i?places[i-1]:-1)),'known ids in course order')
  assert.equal(node('nav').innerHTML.match(/class="short"/g).length,route.length)
  await click('map')
  assert.match(node('#modal').innerHTML,new RegExp('href="#'+route[0]+'">Start'))
  assert.match(node('main').innerHTML,new RegExp('Short route · 1/'+route.length))
  await click('done')
  await click('map')
  assert.match(node('#modal').innerHTML,new RegExp('href="#'+route[1]+'">Continue'))
  // Determinants is followed by rank-one matrices, which the short route skips.
  context.location.hash='#determinants'
  events.hashchange()
  assert.match(node('main').innerHTML,/class="hop"><a href="#orthogonal"/)
  context.location.hash='#rankone'
  events.hashchange()
  assert.doesNotMatch(node('main').innerHTML,/class="hop"|badge route/)
})

test('roadmap routes and dependency graph target existing stages and lectures',()=>{
  const {context}=start()
  const {nodes,edges,stages}=vm.runInContext('topicMap',context)
  const parts=lessons()
  const known=new Set(nodes.map(n=>n[1]))
  assert.equal(known.size,nodes.length)
  for(const [stage,,id] of nodes) assert.equal(parseInt(parts.find(l=>l.id===id)?.part),stage,id)
  for(const [x,y] of edges) assert.ok(known.has(x)&&known.has(y),x+' → '+y)
  assert.equal(new Set(stages.flat()).size,18)
  for(const lang of ['en','vi']){
    const map=vm.runInContext("state.lang='"+lang+"';appearance();roadmap()",context)
    // One bar for each stage and one for the short route.
    assert.equal(map.match(/<progress /g).length,18+1)
    for(const [,id] of map.matchAll(/href="#([^"]+)"/g))assert.ok(parts.some(l=>l.id===id),id)
  }
})
