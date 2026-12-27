const $ = s=>document.querySelector(s)
const all = s=>[...document.querySelectorAll(s)]
const icons={
  panel:'M4 3H20Q22 3 22 5V19Q22 21 20 21H4Q2 21 2 19V5Q2 3 4 3ZM9 3V21',
  search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22',
  bookmark:'M5 21V5Q5 3 7 3H17Q19 3 19 5V21L12 16Z',
  note:'M12 3H5Q3 3 3 5V19Q3 21 5 21H19Q21 21 21 19V12M9 15L10 11L19 2L22 5L13 14Z',
  up:'M5 11L12 4L19 11M12 4V21', map:'M9 4L3 6V20L9 18L15 20L21 18V4L15 6L9 4ZM9 4V18M15 6V20', plus:'M12 4V20M4 12H20',close:'M5 5L19 19M5 19L19 5',
  sun:'M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6.4 6.4M17.6 17.6L19 19M19 5L17.6 6.4M6.4 17.6L5 19',
  moon:'M20 14A8.5 8.5 0 1 1 10 4A7 7 0 0 0 20 14Z'
}
const iconSvg=name=>'<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+icons[name]+'"/></svg>'
all('[data-icon]').forEach(el=>{
  el.innerHTML=iconSvg(el.dataset.icon)
  if(el.title) el.setAttribute('aria-label',el.title)
})
all('[title]').forEach(el=>el.dataset.titleEn=el.title)
let state={done:[],saved:[],notes:{},positions:{},theme:'dark',font:'serif',size:14,lang:'en'}
try {if(!smokeMode) Object.assign(state,JSON.parse(localStorage.getItem('atg-reader-1')))} catch {}
// Version 2 of the reader starts in charcoal at 16 px. Older saved sizes were 18 px or more.
if(!state.v2){state.v2=true;if(state.theme==='auto')state.theme='dark';if(state.size>=18)state.size=16}
if(!['en','vi'].includes(state.lang)) state.lang='en'
if(!['light','dark','auto'].includes(state.theme)) state.theme='dark'
if(!['serif','sans'].includes(state.font)) state.font='serif'
// Version 3 reads at 14 px by default. Larger saved sizes move down once; the slider still sets any size.
if(!state.v3){state.v3=true;if(state.size>14)state.size=14}
// The lecture as shown in the chosen language. Untranslated lectures fall back to English.
const L=l=>state.lang==='vi'&&l.tr?.vi?{...l,...l.tr.vi,shown:'vi'}:{...l,shown:'en'}
let current,idx,timeout,scrollTimer
const number = n=>String(n+1).padStart(2,'0')
function notify(msg) {
  $('#toast').textContent=msg
  clearTimeout(timeout)
  timeout=setTimeout(()=>$('#toast').textContent='',2400)
}
function save() {
  if(smokeMode) return
  try {localStorage.setItem('atg-reader-1', JSON.stringify(state))}
  catch {notify('Storage unavailable. Changes last for this session only.')}
}
const systemLight=matchMedia('(prefers-color-scheme: light)')
const isDark=()=>state.theme==='dark'||(state.theme==='auto'&&!systemLight.matches)
// Mermaid measures its labels, so the reading font has to be loaded before a diagram is drawn.
const fontReady=()=>Promise.all(['400','600'].map(w=>document.fonts?.load(w+' 14px '+getComputedStyle(document.body).fontFamily,'aạ→'))).catch(()=>{})
function appearance() {
  document.documentElement.dataset.mode=state.theme
  document.documentElement.dataset.font=state.font
  const themeButton=$('[data-action="theme"]')
  themeButton.innerHTML=iconSvg(isDark()?'sun':'moon')
  themeButton.dataset.titleEn=isDark()?'Switch to light mode':'Switch to dark mode'
  window.mermaid?.initialize({startOnLoad:false,securityLevel:'strict',theme:isDark()?'dark':'neutral',fontFamily:getComputedStyle(document.body).fontFamily,themeVariables:{fontSize:'15px'},flowchart:{nodeSpacing:40,rankSpacing:70,padding:10,curve:'basis'}})
  document.documentElement.style.setProperty('--size',state.size+'px')
  uiLang=state.lang
  document.documentElement.lang=state.lang
  all('[data-t]').forEach(el=>el.textContent=tr(el.dataset.t))
  all('[data-t-placeholder]').forEach(el=>el.placeholder=tr(el.dataset.tPlaceholder))
  all('[data-title-en]').forEach(el=>{el.title=tr(el.dataset.titleEn);if(el.hasAttribute('aria-label'))el.setAttribute('aria-label',el.title)})
}
const small=matchMedia('(max-width: 850px)')
// Browser titles and plain-text dialogs have no math rendering surface.
const plainTitle = title=>title.replace(/\\mathbb\{([FQZ])\}_p/g,(_,k)=>({F:'𝔽',Q:'ℚ',Z:'ℤ'}[k]+'ₚ')).replaceAll('$','')
function sidebar() {
  const opened=all('nav details[open]').map(d=>d.dataset.part)
  const parts=[...new Set(course.map(l=>l.part))]
  $('nav').innerHTML=parts.map((part,i)=>'<details data-part="'+i+'" '+(current.part===part||opened.includes(String(i))?'open':'')+'><summary title="'+esc(L(course.find(l=>l.part===part)).goal)+'">'+esc(L(course.find(l=>l.part===part)).part)+'</summary>'+
    course.map((l,n)=>l.part===part?'<a href="#'+l.id+'" '+(onRoute(l)?'class="short" ':'')+(l===current?'aria-current="page"':'')+'><span>'+number(n)+'</span><i>'+titleHTML(L(l).title)+'</i>'+(state.done.includes(l.id)?'<b>✓</b>':'')+'</a>':'').join('')+'</details>').join('')
  $('#progress').textContent=state.done.length+' '+tr('of')+' '+course.length+' '+tr('completed')
  $('#bar').max=course.length
  $('#bar').value=state.done.length
  $('#count').textContent=state.saved.length
  $('[data-action="bookmark"]').setAttribute('aria-pressed',state.saved.includes(current.id))
  $('[data-action="note"]').setAttribute('aria-pressed',!!state.notes[current.id])
  const link=$('nav [aria-current]')
  const nav=$('nav')
  if(link.offsetTop<nav.scrollTop || link.offsetTop+link.offsetHeight>nav.scrollTop+nav.clientHeight)
    nav.scrollTop=link.offsetTop-nav.clientHeight/2
}
function updatePosition() {
  let index=0
  all('main h2').forEach((el,i)=>{if(el.getBoundingClientRect().top<155) index=i})
  all('#margin button').forEach((el,i)=>el.classList.toggle('here',i===index))
}
function openLecture() {
  clearTimeout(scrollTimer)
  $('dialog').close()
  $('#response').hidden=true
  document.body.classList.remove('menu')
  current=course.find(l=>l.id===(location.hash.slice(1)||state.last))||course[0]
  idx=course.indexOf(current)
  state.last=current.id
  save()
  const c=L(current)
  document.title=plainTitle(c.title)+' · '+tr('Lectures')
  $('#crumb').innerHTML='<span>'+esc(c.part)+'</span> <i> / </i> '+tr('Lecture')+' '+number(idx)
  const next=course[idx+1],prev=course[idx-1]
  // On the short route, offer a second link when the next lecture of the route is not simply the next lecture.
  const hop=onRoute(current)&&course.slice(idx+1).find(onRoute)
  $('main').lang=c.shown
  $('main').innerHTML='<div class="stagebar"><span>'+esc(c.part)+'</span><span class="badge '+levelClass(current.level)+'" title="'+esc(tr(levelNote(current.level)))+'">'+esc(tr(current.level))+'</span>'+
    (onRoute(current)?'<span class="badge route">'+tr('Short route')+' · '+(shortRoute.indexOf(current.id)+1)+'/'+shortRoute.length+'</span>':'')+'</div><h1>'+titleHTML(c.title)+'</h1>'+
    (c.shown!==state.lang?'<p class="fallback">'+tr('This lecture is not translated yet. Showing the English version.')+'</p>':'')+
    render(c.body)+'<footer><button data-action="done"></button><div>'+
    (prev?'<a href="#'+prev.id+'">'+tr('← Previous')+'</a>':'<span></span>')+
    (next?'<a href="#'+next.id+'">'+titleHTML(L(next).title)+' →</a>':'<a href="#'+course[0].id+'">'+tr('Back to the beginning ↑')+'</a>')+'</div>'+
    (hop&&hop!==next?'<div class="hop"><a href="#'+hop.id+'">'+tr('Short route')+': '+titleHTML(L(hop).title)+' →</a></div>':'')+'</footer>'
  all('.lab').forEach(mountLab)
  if(window.mermaid) drawDiagrams()
  $('#margin').innerHTML='<strong>'+tr('On this page')+'</strong>'+all('main h2').map((h,i)=>'<button data-heading="'+i+'">'+h.innerHTML+'</button>').join('')
  refresh()
  scrollTo(0,state.positions[current.id]||0)
  updatePosition()
}
// Status labels keep established mathematics apart from definitions and claims taken from the preprint.
function levelClass(level){
  const l=level.toLowerCase()
  return /claim/.test(l)?'claim':/research|open/.test(l)?'research':/proof|proved/.test(l)?'proof':/model|preprint/.test(l)?'model':'established'
}
function levelNote(level){
  return {claim:'Stated in the preprint. Not proved or verified in this course.',research:'Questions and directions, not results.',
    proof:'Proved in full in this course with elementary tools.',model:'Definitions from the arithmetic tensor geometry preprint.',
    established:'Standard, reviewed mathematics.'}[levelClass(level)]
}
// Short route: the lectures needed to follow the preprint's statement and the outline of its proof, in course order.
const shortRoute=('matrix vectors lincomb independence basis maps product elimination rank minors determinants '+
  'orthogonal norms complex arrays tensor contraction mmtensor growth flatten cprank restriction subrank diagrams wires bonds cutbound '+
  'arithmetic residues valuation absvalue trace places heights '+
  'atgintro errors loss lower compare onecut geometry triangle-rate planar cuts spectral site-distance proof-outline trace-bound capstone reading').split(' ')
const onRoute=l=>shortRoute.includes(l.id)
function routeSection(){
  const ls=course.filter(onRoute), done=ls.filter(l=>state.done.includes(l.id)).length
  const next=ls.find(l=>!state.done.includes(l.id))||ls[0]
  return '<h3>'+tr('Short route to arithmetic tensor geometry')+'</h3><p>'+tr('These lectures are enough to follow the statement of the main theorem and the outline of its proof. They carry a dot in the sidebar.')+'</p>'+
    '<div class="routes"><a href="#'+next.id+'">'+tr(done?'Continue':'Start')+': '+titleHTML(L(next).title)+' →</a><span><progress max="'+ls.length+'" value="'+done+'"></progress> <small>'+done+'/'+ls.length+'</small></span></div>'+
    '<details class="routelist"><summary>'+tr('Show the lectures of the short route')+'</summary>'+list(ls)+'</details>'
}
// Topic map: each node is a group of lectures (its first lecture is the link target); arrows mean "is used by".
const topicMap={
  nodes:[
    [1,'LA1','vectors','Vectors, span and basis','Vectơ, không gian sinh và cơ sở'],
    [1,'LA2','maps','Matrices as maps, elimination','Ma trận như ánh xạ, phép khử'],
    [1,'LA3','rank','Rank, kernel, determinants','Hạng, hạt nhân, định thức'],
    [2,'D1','rankone','Rank-one pieces, A = CR','Mảnh hạng một, A = CR'],
    [2,'D2','orthogonal','Orthogonality and norms','Trực giao và chuẩn'],
    [2,'D4','complex','Complex numbers','Số phức'],
    [2,'D3','eigen','Eigenvalues, SVD, low rank','Giá trị riêng, SVD, hạng thấp'],
    [3,'T1','tensor','Tensor product, contraction','Tích tensor, phép co'],
    [3,'T2','mmtensor','Matrix multiplication tensor','Tensor nhân ma trận'],
    [4,'R0','growth','Bits and growth rates','Bit và tốc độ tăng'],
    [4,'R1','flatten','Flattening and tensor rank','Trải phẳng và hạng tensor'],
    [4,'R2','border','Border rank, Strassen, restrictions','Hạng biên, Strassen, phép hạn chế'],
    [4,'R3','subrank','Subrank and tensor powers','Hạng dưới và lũy thừa tensor'],
    [5,'N1','diagrams','Diagrams, wires, bonds, MPS','Sơ đồ, dây nối, liên kết, MPS'],
    [5,'N2','cutbound','The cut bound','Cận lát cắt'],
    [6,'NT1','euclid','Divisibility, primes, Euclid','Chia hết, số nguyên tố, Euclid'],
    [6,'NT2','residues','Congruences, CRT, Fermat','Đồng dư, CRT, Fermat'],
    [7,'A1','groups','Groups and Lagrange','Nhóm và định lý Lagrange'],
    [7,'A2','rings','Rings, ideals, fields','Vành, iđêan, trường'],
    [7,'A3','polynomials','Polynomials and extensions','Đa thức và mở rộng trường'],
    [7,'A4','modules','Modules, Smith form','Môđun, dạng chuẩn Smith'],
    [7,'NT3','quadres','Quadratic reciprocity','Luật thuận nghịch bậc hai'],
    [8,'P1','valuation','Valuations, absolute values','Định giá, giá trị tuyệt đối'],
    [8,'P2','padics','ℤₚ, ℚₚ, Hensel','ℤₚ, ℚₚ, Hensel'],
    [8,'P3','padicmatrix','Matrices over ℤₚ','Ma trận trên ℤₚ'],
    [9,'G4','trace','Number fields, places, heights','Trường số, chỗ, độ cao'],
    [9,'G1','conics','Conics, projective space, varieties','Conic, không gian xạ ảnh, đa tạp'],
    [9,'G2','localglobal','Local–global, points mod p','Địa phương–toàn cục, điểm mod p'],
    [9,'G3','elliptic','Elliptic curves, Mordell–Weil','Đường cong elliptic, Mordell–Weil'],
    [10,'X1','atgintro','The model, two errors','Mô hình, hai loại sai số'],
    [10,'X2','loss','Two-site proof','Chứng minh hai vị trí'],
    [10,'XC','onecut','Rank on a fixed cut','Hạng qua một lát cắt'],
    [10,'X3','geometry','Hull weight and planar theorem','Trọng số bao lồi và định lý phẳng'],
    [10,'X5','triangle-rate','Exact triangle construction','Phép dựng trên tam giác'],
    [10,'X4','spectral','Cuts, spectral points and sums','Lát cắt, điểm phổ và tổng'],
    [10,'X6','site-distance','Distance between sites','Khoảng cách giữa các vị trí'],
    [10,'X7','proof-outline','Outline of the main proof','Phác thảo chứng minh chính'],
    [10,'X8','trace-bound','From the bound to number theory','Từ cận dưới đến lý thuyết số'],
    [11,'C1','support','Support functions, Gaussian cuts','Hàm tựa, lát cắt Gauss'],
    [12,'S1','semiring','Semirings, duality','Nửa vành, đối ngẫu'],
    [12,'S2','capacity','Shannon capacity of graphs','Dung lượng Shannon của đồ thị'],
    [13,'E1','entropy','Entropy and reduced states','Entropy và trạng thái rút gọn'],
    [13,'E2','quantum','Quantum functionals','Phiếm hàm lượng tử'],
    [13,'E3','slice-rank','Slice rank, cap sets','Hạng lát cắt, tập cap'],
    [14,'V1','adeles','Completions, adeles, heights','Đầy đủ hóa, ađen, độ cao'],
    [14,'V3','siegel','Small integer solutions','Nghiệm nguyên nhỏ'],
    [14,'V2','adelic-gap','Local comparison','So sánh địa phương'],
    [15,'F1','alg-independence','Independence, transcendence degree','Độc lập, bậc siêu việt'],
    [15,'F2','liouville','Explicit transcendental number','Số siêu việt cụ thể'],
    [16,'H1','periods','Periods and Hodge filtrations','Chu kỳ và lọc Hodge'],
    [16,'H2','torus-maps','Maps of a torus','Ánh xạ của xuyến'],
    [17,'Z1','omega','Matrix multiplication exponent','Số mũ nhân ma trận'],
    [17,'Z2','schanuel','Schanuel','Schanuel'],
    [17,'Z3','abc','abc','abc'],
    [17,'Z5','abc-polynomials','abc for polynomials','abc cho đa thức'],
    [17,'Z4','bsd','BSD','BSD'],
    [18,'Y1','open','Open questions, reading','Câu hỏi mở, đọc bản thảo'],
  ],
  // Stage overview: the tensor branch (2-5) and the arithmetic branch (6-9) meet in stage 10.
  stages:[[1,2],[2,3],[3,4],[4,5],[1,6],[6,7],[7,8],[8,9],[5,10],[9,10],[10,11],[10,12],[11,13],[12,13],[9,14],[7,15],[14,16],[15,16],[12,17],[16,17],[10,18],[17,18]],
  edges:'LA1-LA2 LA2-LA3 LA3-D1 D1-D2 D2-D4 D4-D3 D1-T1 T1-T2 T1-R1 R0-R1 LA3-R1 R1-R2 T2-R2 R2-R3 T1-N1 R1-N1 N1-N2 LA3-NT1 NT1-NT2 NT2-A1 A1-A2 A2-A3 A2-A4 LA3-A4 NT2-NT3 A3-NT3 NT1-P1 P1-P2 NT2-P2 P2-P3 A4-P3 LA3-P3 A3-G4 P1-G4 D4-G4 A3-G1 G4-G1 G1-G2 NT3-G2 P2-G2 G1-G3 G2-G3 N1-X1 P1-X1 G4-X1 X1-X2 D2-X2 LA3-X2 P3-X2 X2-XC N2-XC XC-X3 R3-X5 T2-X5 X3-X5 X3-X4 R3-X4 X5-X6 X4-X6 X6-X7 XC-X7 X7-X8 G4-X8 X3-C1 X4-S1 R3-S1 D3-E1 E1-E2 S1-E2 C1-E2 G4-V1 V1-V2 X4-V2 A3-F1 V2-H1 F1-H1 S1-Z1 X5-Z1 F1-Z2 H1-Z2 X8-Z2 G4-Z3 G3-Z4 X7-Y1 X8-Y1 S1-S2 D2-S2 R3-E3 E1-E3 G4-V3 V3-F2 F1-F2 X8-F2 H1-H2 Z3-Z5 A3-Z5'.split(' ').map(e=>e.split('-'))
}
const topicLabel=n=>state.lang==='vi'?n[4]:n[3]
const stageStarts=()=>[...new Set(course.map(l=>l.part))].map(part=>course.find(l=>l.part===part))
const quoted=t=>'"'+t.replace(/"/g,"'")+'"'
function stageSource(){
  return '%%{init:{"flowchart":{"wrappingWidth":270,"nodeSpacing":36,"rankSpacing":34}}}%%\nflowchart TD\n'+stageStarts().map((l,i)=>
    '  S'+(i+1)+'['+quoted(L(l).part+'<br/>'+topicMap.nodes.filter(n=>n[0]===i+1).map(topicLabel).join(' · '))+']').join('\n')+'\n'+
    topicMap.stages.map(([x,y])=>'  S'+x+' --> S'+y).join('\n')
}
function topicSource(){
  // The number in front of each topic is its stage.
  return '%%{init:{"flowchart":{"wrappingWidth":130,"nodeSpacing":16,"rankSpacing":36}}}%%\nflowchart TD\n'+topicMap.nodes.map(n=>'  '+n[1]+'['+quoted(n[0]+' · '+topicLabel(n))+']').join('\n')+'\n'+
    topicMap.edges.map(([x,y])=>'  '+x+' --> '+y).join('\n')
}
// Draws a map at its natural size (the box scrolls), then links each node to a lecture.
async function drawMap(box,source,links){
  if(!box||!window.mermaid||box.querySelector('svg')) return
  await fontReady()
  if(box.querySelector('svg')) return
  box.textContent=source
  try {await mermaid.run({nodes:[box]})} catch {box.textContent='';return}
  const svg=box.querySelector('svg')
  svg.style.maxWidth='none'
  svg.style.width=svg.viewBox.baseVal.width+'px'
  svg.style.height=svg.viewBox.baseVal.height+'px'
  for(const [id,lecture] of links){
    const g=box.querySelector('g.node[id*="-'+id+'-"]')
    if(!g) continue
    const open=()=>{$('dialog').close();location.hash=lecture}
    g.setAttribute('role','link')
    g.setAttribute('tabindex','0')
    g.onclick=open
    g.onkeydown=e=>{if(e.key==='Enter')open()}
  }
}
function drawMaps(){
  const details=$('#alltopics')
  if(!details) return
  details.ontoggle=()=>{if(details.open)drawMap($('#topicmap'),topicSource(),topicMap.nodes.map(n=>[n[1],n[2]]))}
  return drawMap($('#stagemap'),stageSource(),stageStarts().map((l,i)=>['S'+(i+1),l.id]))
}
function roadmap(){
  const parts=[...new Set(course.map(l=>l.part))]
  const routes=[['matrix','Core course · 1–10'],['support','Geometry and complexity · 11–13'],
    ['adeles','Arithmetic and periods · 14–16'],['omega','Applications · 17'],['open','Research · 18']]
  return '<h3>'+tr('Choose a route')+'</h3><p>'+tr('Start with the core or jump to an advanced topic. Your progress is shared across routes.')+'</p>'+
    '<div class="routes">'+routes.map(([id,title])=>'<a href="#'+id+'">'+tr(title)+'</a>').join('')+'</div>'+routeSection()+(window.mermaid?'<h3>'+tr('Topic map')+'</h3><p><small>'+tr('Arrows point from a topic to the topics that use it. Select a box to open its first lecture.')+'</small></p><div class="topicmap" id="stagemap"></div><details id="alltopics"><summary>'+tr('Show how individual topics depend on each other')+'</summary><div class="topicmap" id="topicmap"></div></details><h3>'+tr('Stages')+'</h3>':'')+'<div class="table"><table class="roadmap"><thead><tr><th></th><th>'+tr('Stage')+'</th><th>'+tr('What it builds')+'</th><th>'+tr('Progress')+'</th></tr></thead><tbody>'+
    parts.map(part=>{
      const ls=course.filter(l=>l.part===part), done=ls.filter(l=>state.done.includes(l.id)).length
      const first=L(ls[0]), [n,...name]=first.part.split('. ')
      return '<tr><td>'+esc(n)+'</td><td><a href="#'+ls[0].id+'">'+esc(name.join('. '))+'</a><small> · '+ls.length+' '+tr('lectures')+'</small></td><td>'+esc(first.goal)+'</td><td><progress max="'+ls.length+'" value="'+done+'"></progress> <small>'+done+'/'+ls.length+'</small></td></tr>'
    }).join('')+'</tbody></table></div><p><small>'+tr('Labels')+': '+[['established','Established'],['proof','Elementary proof'],['model','Model definitions'],['claim','Preprint claim'],['research','Research']].map(([k,t])=>'<span class="badge '+k+'">'+tr(t)+'</span>').join(' ')+'</small></p>'
}
function refresh(){
  sidebar()
  $('[data-action="done"]').textContent=tr(state.done.includes(current.id)?'✓ Completed · Undo':'Mark as complete')
}
window.addEventListener('scroll',()=>{
  updatePosition()
  clearTimeout(scrollTimer)
  scrollTimer=setTimeout(record,180)
})
function record(){state.positions[current.id]=scrollY;save()}
window.addEventListener('pagehide',record)
history.scrollRestoration='manual'
window.addEventListener('hashchange', openLecture)
function modal(title,html,wide=false) {
  $('dialog').classList?.toggle('wide',wide)
  $('dialog strong').textContent=tr(title)
  $('#modal').innerHTML=html
  $('dialog').showModal()
}
function list(items){
  return items.map(l=>'<a class="match" href="#'+l.id+'"><small>'+esc(L(l).part)+' · '+number(course.indexOf(l))+'</small>'+titleHTML(L(l).title)+'</a>').join('')||'<p>'+tr('No lectures found.')+'</p>'
}
function normal(s) {
  return s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d').replace(/[^a-z0-9]+/g,' ').trim()
}
function terms(query) {
  const stop=new Set('what when is how why do a an the about does for me to of this are please i explain can you in la gi'.split(' '))
  return [...new Set(normal(query).split(' ').filter(s=>s&&!stop.has(s)))]
}
function search(q) {
  const words=terms(q)
  const result=course.map(l=>{
    const title=normal((l.title+' '+(l.tr?.vi.title||l.vi)).replace(/\\mathbb\{(\w)\}/g,'$1'))
    const body=normal(l.body+' '+(l.tr?.vi.body||''))
    const score=words.reduce((n,w)=>n+(title.includes(w)?4:body.includes(w)?1:0),0)
    return {l,score}
  }).filter(x=>!words.length||x.score).sort((a,b)=>b.score-a.score).map(x=>x.l)
  $('#matches').innerHTML=list(result)
}
function respond(html) {
  const box=$('#response')
  box.innerHTML='<button class="dismiss" data-action="dismiss" title="'+tr('Dismiss')+'">×</button>'+html
  box.hidden=false
  box.scrollTop=0
}
function study(query){
  const words=terms(query)
  const tool=normal(query)
  if(!words.length || tool==='help') return respond('<strong>'+tr('Study this lecture')+'</strong><p>'+tr('Find a passage by topic, such as “kernel” or “2-adic distance”. This guide uses local text matching.')+'</p><button data-action="hint">'+tr('Show a hint')+'</button><button data-action="review">'+tr('What should I review?')+'</button>')
  if(tool==='hint') {
    const checks=all('.practice')
    const check=checks.find(s=>s.getBoundingClientRect().bottom>80)||checks.at(-1)
    return respond('<strong>'+check.querySelector('p').innerHTML+'</strong><p>'+check.querySelector('details p').innerHTML+'</p>')
  }
  if(tool==='review') {
    const earlier=course.slice(0,idx).filter(l=>!state.done.includes(l.id))
    return respond('<strong>'+tr(earlier.length?'Revisit these earlier lectures':'Review this lesson')+'</strong>'+list(earlier.length?earlier.slice(-3):[current]))
  }
  const candidates=[]
  for(const l of course) {
    let heading=''
    for(const s of L(l).body.split('\n\n')) {
      if(s.startsWith('### ')) {heading=s.slice(4).trim(); continue}
      if(!/^[\p{L}*>]/u.test(s)) continue
      const text=normal(s).split(' ')
      const score=words.filter(w=>text.includes(w)||text.includes(w+'s')).length
      const definition=words.some(w=>normal(s).includes(w+' is ')||normal(s).includes(w+' of '))?2:0
      if(score) candidates.push({s,l,heading,score:score*10+definition+(l===current?1:0)+words.filter(w=>normal(l.title).includes(w)).length})
    }
  }
  candidates.sort((a,b)=>b.score-a.score)
  const hits=candidates.filter((x,i)=>candidates.findIndex(y=>y.l===x.l)===i).slice(0,3)
  respond(hits.map(({s,l,heading})=>'<a class="citation" href="#'+l.id+'" data-section="'+esc(heading)+'">'+number(course.indexOf(l))+' · '+titleHTML(L(l).title)+'</a>'+prose(s)).join('')||'<p>'+tr('No matching passage. Try “rank”, “tensor” or “wire”.')+'</p>')
}
function jump(h) { h?.scrollIntoView({block:'start'}) }
document.addEventListener('click',async e=>{
  const anchor=e.target.closest('a[href^="#"]')
  if(anchor) {
    $('dialog').close()
    $('#response').hidden=true
    document.body.classList.remove('menu')
    if(anchor.hash==='#'+current.id) {e.preventDefault();scrollTo(0,0)}
    else record()
    const section=anchor.dataset.section
    if(section!==undefined) {
      const go=()=>section?jump(all('main h2').find(h=>h.dataset.section===section)):scrollTo(0,0)
      if(anchor.hash==='#'+current.id) go()
      else window.addEventListener('hashchange',go,{once:true})
    }
    return
  }
  if(e.target===$('#shade')) document.body.classList.remove('menu')
  const btn=e.target.closest('button')
  if(!btn) return
  if(btn.dataset.heading!==undefined) jump(all('main h2')[btn.dataset.heading])
  const action=btn.dataset.action
  if(['bookmark','done'].includes(action)){
    const k=action==='bookmark'?'saved':'done'
    state[k]=state[k].includes(current.id)?state[k].filter(x=>x!==current.id):[...state[k],current.id]
    save(); refresh()
  }
  if(action==='toggle') document.body.classList.toggle(small.matches?'menu':'collapsed')
  if(action==='close') $('dialog').close()
  if(action==='dismiss') $('#response').hidden=true
  if(action==='search') {
    modal('Search lectures','<input type="search" placeholder="'+tr('Search titles and text…')+'" aria-label="'+tr('Search lectures')+'"><div id="matches"></div>')
    const field=$('dialog input')
    field.oninput=()=>search(field.value)
    field.focus();search('')
  }
  if(action==='map') {modal('Course map',roadmap(),true);drawMaps()}
  if(action==='saved') modal('Saved lectures',list(course.filter(l=>state.saved.includes(l.id))))
  if(action==='note') {
    modal(tr('Notes')+' · '+plainTitle(L(current).title),'<textarea rows="10" aria-label="'+tr('Notes')+'" placeholder="'+tr('Write a question or your own proof…')+'"></textarea><small>'+tr('Saved automatically in this browser.')+'</small>')
    const field=$('textarea')
    field.value=state.notes[current.id]||''
    field.oninput=()=>{state.notes[current.id]=field.value;save();sidebar()}
    field.focus()
  }
  if(action==='settings') {
    modal('Reading settings','<label>'+tr('Language')+'<select><option value="en">English</option><option value="vi">Tiếng Việt</option></select></label><label>'+tr('Theme')+'<select><option value="auto">'+tr('System')+'</option><option value="light">'+tr('Light')+'</option><option value="dark">'+tr('Dark')+'</option></select></label><label>'+tr('Font')+'<select><option value="serif">'+tr('Book serif')+'</option><option value="sans">'+tr('Chat sans')+'</option></select></label><label>'+tr('Text size')+'<input type="range" min="11" max="20"></label><small>'+tr('Shown in Anthropic Serif or Anthropic Sans if they are installed on this device, otherwise in Source Serif 4 or Inter.')+'</small><br><small>'+(md?'KaTeX, markdown-it and Mermaid':'Portable rendering · MathML and SVG')+'</small>')
    const [lang,theme,font,size]=all('dialog select,dialog input')
    lang.value=state.lang;theme.value=state.theme;font.value=state.font;size.value=state.size
    for(const el of [theme,font,size]) el.oninput=()=>{const redraw=el!==size;Object.assign(state,{theme:theme.value,font:font.value,size:size.value}); save(); appearance(); if(redraw) rerenderDiagrams()}
    lang.oninput=()=>{setLanguage(lang.value);$('dialog').close()}
  }
  if(action==='theme') {state.theme=isDark()?'light':'dark';save();appearance();rerenderDiagrams()}
  if(action==='lang') setLanguage(state.lang==='vi'?'en':'vi')
  if(['help','review','hint'].includes(action)) study(action)
  if(action==='latex') {
    try {await navigator.clipboard.writeText(btn.dataset.tex);notify(tr('LaTeX copied'))}
    catch {modal('LaTeX source','<textarea readonly rows="4" aria-label="LaTeX source"></textarea>');$('textarea').value=btn.dataset.tex;$('textarea').select()}
  }
  if(action==='copy') {
    const code=btn.closest('.code').querySelector('code')
    try {await navigator.clipboard.writeText(code.textContent); notify(tr('Code copied'))}
    catch {window.getSelection().selectAllChildren(code);notify('Code selected. Use Ctrl+C or ⌘C to copy.')}
  }
})
document.addEventListener('submit',e=>{
  e.preventDefault()
  const form=e.target
  const value=form.querySelector('input').value.trim()
  if(form.id==='ask') {study(value);form.reset();return}
  // Numbers match to three significant decimals, so 2.2361 is accepted for 2.236.
  const close=(x,y)=>Math.abs(x-y)<=1e-3*Math.max(1,Math.abs(y))
  const ok=form.dataset.answer.split('|').some(a=>value.toLowerCase()===a.trim().toLowerCase() || (value!=='' && Number.isFinite(Number(a)) && Number.isFinite(Number(value)) && close(Number(value),Number(a))))
  form.nextElementSibling.textContent=tr(ok?'Correct. Can you explain why?':'Try again. Open the hint for one step.')
  form.nextElementSibling.className=ok?'correct':'retry'
})
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('.find').click()}
  if(e.key==='Escape'&&!$('dialog').open){$('#response').hidden=true;document.body.classList.remove('menu')}
})
function setLanguage(lang){
  record()
  state.lang=lang
  save()
  appearance()
  openLecture()
}
function drawDiagrams(){
  return fontReady().then(()=>mermaid.run({nodes:all('.mermaid')})).catch(()=>notify('Check diagram syntax'))
}
// Diagrams carry their colours and font, so a new theme or font redraws them from their source.
function rerenderDiagrams(){
  if(!window.mermaid) return
  all('.mermaid').forEach(el=>{el.removeAttribute('data-processed');el.innerHTML=esc(el.nextElementSibling?.querySelector('code')?.textContent||'')})
  return drawDiagrams()
}
systemLight.onchange=()=>{if(state.theme==='auto'){appearance();rerenderDiagrams()}}
appearance()
openLecture()
