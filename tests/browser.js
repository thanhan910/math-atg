// Appended only in test-reader.html. The reader does not read or write saved progress here.
async function smokeTest() {
  const verify=(condition,label)=>{if(!condition) throw Error(label)}
  const settle=()=>new Promise(r=>setTimeout(r,0))
  const report=[]
  for(const lang of ['en','vi']) {
  state.lang=lang
  appearance()
  for(const l of course) {
    history.replaceState(null,'','#'+l.id)
    openLecture()
    const want=lang==='vi'&&l.tr?.vi?l.tr.vi.title:l.title
    verify(want.includes('$') ? $('h1 math') && !$('h1').textContent.includes('$') :
      $('h1').textContent===want,'Title '+lang+' '+l.id)
    verify(document.documentElement.lang===lang,'Page language '+l.id)
    verify(!$('main .unsupported, main .katex-error'),'Math '+l.id)
    verify($('main .katex, main math')?.getBoundingClientRect().height>0,'Math layout '+l.id)
    const headings=all('main h2'), buttons=all('#margin button')
    verify(headings.length===buttons.length,'Section list '+l.id)
    headings.forEach((h,i)=>{
      if(!h.dataset.section.includes('$'))return
      for(const node of [h,buttons[i]]) {
        verify(node.querySelector('math,.katex') && !node.textContent.includes('$'),'Heading math '+l.id)
      }
    })
    const form=$('.check')
    form.querySelector('input').value=form.dataset.answer.split('|')[0]
    form.requestSubmit()
    verify($('.correct'),'Answer '+l.id)
    for(const slider of all('.lab input')) {
      for (const v of [slider.min, slider.max]) {
        slider.value=v
        slider.dispatchEvent(new Event('input',{bubbles:true}))
        verify(slider.nextElementSibling.textContent===slider.value,'Slider '+l.id)
        if(lang==='vi') verify(!/\b(The|Every|Each|Using)\b/.test(slider.closest('.lab').querySelector('.result').textContent),'Lab text untranslated '+l.id)
        verify(!/NaN|undefined/.test(slider.closest('.lab').textContent),'Lab output '+l.id)
      }
    }
    if(window.mermaid && $('.mermaid')) {
      await mermaid.run({nodes:all('.mermaid')})
      for (const d of all('.mermaid')) verify(d.querySelector('svg') && !/Syntax error/i.test(d.textContent),'Diagram '+l.id)
    }
    await settle()
    verify(document.documentElement.scrollWidth<=innerWidth+1,'Page overflow '+l.id)
    if(l.id==='matrix'&&lang==='en'){
      $('[data-cell="5"]').click()
      verify($('.result').textContent.includes('at 7'),'Matrix click')
    }
    report.push(l.id)
  }
  }
  // The top-bar switch flips language and keeps the lecture.
  state.lang='en'; appearance()
  history.replaceState(null,'','#padics'); openLecture()
  $('[data-action="lang"]').click()
  verify(state.lang==='vi' && location.hash==='#padics','Language switch')
  verify($('[data-t="Course map"]').textContent==='Lộ trình khóa học','Interface translated')
  verify(!course.find(l=>l.id==='padics').tr || $('h1').textContent===course.find(l=>l.id==='padics').tr.vi.title,'Lecture translated')
  $('[data-action="lang"]').click()
  verify(state.lang==='en' && $('[data-t="Course map"]').textContent==='Course map','Language switch back')
  // Theme and font apply to the page, its controls and redrawn diagrams.
  const color=(el,k)=>getComputedStyle(el)[k]
  const dark=color(document.body,'backgroundColor')
  $('[data-action="theme"]').click()
  verify(state.theme==='light' && color(document.body,'backgroundColor')==='rgb(255, 255, 255)','Light mode')
  verify(!/^Switch to light/.test($('[data-action="theme"]').title),'Theme button label')
  $('[data-action="theme"]').click()
  verify(state.theme==='dark' && color(document.body,'backgroundColor')===dark,'Dark mode')
  for(const [font,family] of [['sans','Inter'],['serif','Source Serif 4']]) {
    state.font=font; appearance(); await fontReady()
    verify([...document.fonts].some(f=>f.family.replaceAll('"','')===family && f.status==='loaded'),'Font file '+family)
    for(const el of ['h1','h2','main p','nav a i','#ask input','#top .lang','#margin button'].map($)) verify(color(el,'fontFamily').includes(family),'Font '+family)
  }
  $('[data-action="bookmark"]').click()
  verify($('#count').textContent==='1','Bookmark')
  $('[data-action="done"]').click()
  verify($('#bar').value===1,'Progress')
  for(const lang of ['en','vi']) {
  state.lang=lang;appearance();openLecture()
  $('[data-action="map"]').click()
  verify(all('.roadmap tbody tr').length===stageStarts().length,'Course map')
  for(const id of topicMap.nodes.map(n=>n[2])) verify(course.some(l=>l.id===id),'Topic link '+id)
  if(window.mermaid){
    const drawn=async(box,count)=>{
      for(let i=0;i<100&&!$(box+' g.node[tabindex]');i++) await new Promise(r=>setTimeout(r,50))
      const svg=$(box+' svg')
      verify(svg && !/Syntax error/i.test(svg.textContent),'Map '+box)
      verify(all(box+' g.node[tabindex]').length===count,'Map links '+box)
      // Size on screen, after any SVG scaling.
      const scale=svg.getBoundingClientRect().width/svg.viewBox.baseVal.width
      verify(scale*parseFloat(getComputedStyle($(box+' .nodeLabel')).fontSize)>=12,'Map text size '+box)
    }
    await drawn('#stagemap',stageStarts().length)
    $('#alltopics').open=true
    await drawn('#topicmap',topicMap.nodes.length)
  }
  $('dialog').close()
  }
  state.lang='en';appearance();openLecture()
  $('#ask input').value='kernel'
  $('#ask').requestSubmit()
  verify($('#response a.citation'),'Study guide')
  document.title='PASS'
  $('body').textContent='Passed browser checks for '+course.length+' lectures in English and Vietnamese at '+innerWidth+'px.'
}
smokeTest().catch(e=>{document.title='FAIL';document.body.textContent='Failed browser check — '+e.message; console.error(e)})
