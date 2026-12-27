// KaTeX, markdown-it and Mermaid are bundled into the build. The MathML path below is a fallback.
// Interface language. Lecture text comes from lectures/ (English) and lectures/vi/ (Vietnamese).
let uiLang = 'en'
const uiText = {vi:{
  'Width of a rectangle':'Độ rộng hình chữ nhật', 'Entropy of a binary label':'Entropy của chỉ số nhị phân',
  'Local comparison gap':'Độ hụt địa phương', 'Probability p':'Xác suất p', 'Valuation m':'Định giá m', 'Scale λ':'Hệ số λ',
  'Test a triple modulo 9':'Kiểm tra bộ ba theo modulo 9', 'Project the unit triangle':'Chiếu tam giác đều cạnh một', 'Angle (degrees)':'Góc (độ)',
  'Search lectures':'Tìm bài giảng', 'Course map':'Lộ trình khóa học', 'Saved lectures':'Bài đã lưu', 'Lectures':'Bài giảng',
  'Arithmetic tensor geometry':'Hình học tensor số học', 'completed':'đã hoàn thành', 'of':'trên', 'Lecture':'Bài',
  'Toggle sidebar':'Ẩn/hiện thanh bên', 'Save lecture':'Lưu bài', 'Lecture notes':'Ghi chú', 'Reading settings':'Cài đặt đọc',
  'Ask the study guide or find a concept':'Hỏi trợ lý học tập hoặc tìm một khái niệm', 'Study tools':'Công cụ học tập', 'Ask':'Hỏi',
  'Local study guide · Answers from these lectures':'Trợ lý học tập cục bộ · Trả lời từ chính các bài giảng',
  'Quick check':'Kiểm tra nhanh', 'Exercise':'Bài tập', 'Hint':'Gợi ý', 'Worked solution':'Lời giải chi tiết', 'Check':'Kiểm tra', 'Your answer':'Câu trả lời của bạn',
  'Correct. Can you explain why?':'Đúng. Bạn có giải thích được vì sao không?', 'Try again. Open the hint for one step.':'Thử lại. Mở gợi ý để xem một bước.',
  'Definition':'Định nghĩa', 'Theorem':'Định lý', 'Proof':'Chứng minh', 'Example':'Ví dụ', 'Note':'Ghi chú', 'Caution':'Lưu ý', 'Lemma':'Bổ đề', 'Remark':'Nhận xét',
  'Preprint claim · not verified here':'Khẳng định trong bản thảo · chưa được kiểm chứng ở đây',
  'Copy code':'Sao chép mã', 'Diagram source':'Mã nguồn sơ đồ', 'Copy LaTeX':'Sao chép LaTeX', 'Code copied':'Đã sao chép mã', 'LaTeX copied':'Đã sao chép LaTeX',
  'Interactive':'Tương tác', 'Reset':'Đặt lại', 'On this page':'Trong bài này', 'Mark as complete':'Đánh dấu đã học xong', '✓ Completed · Undo':'✓ Đã hoàn thành · Hoàn tác',
  '← Previous':'← Bài trước', 'Back to the beginning ↑':'Về bài đầu tiên ↑', 'No lectures found.':'Không tìm thấy bài giảng.',
  'Search titles and text…':'Tìm theo tiêu đề và nội dung…', 'Notes':'Ghi chú', 'Write a question or your own proof…':'Ghi câu hỏi hoặc chứng minh của bạn…',
  'Saved automatically in this browser.':'Tự động lưu trong trình duyệt này.', 'Theme':'Giao diện', 'System':'Theo hệ thống', 'Light':'Sáng', 'Dark':'Tối', 'Text size':'Cỡ chữ', 'Font':'Phông chữ', 'Book serif':'Có chân, như sách in', 'Chat sans':'Không chân, như khung chat',
  'Shown in Anthropic Serif or Anthropic Sans if they are installed on this device, otherwise in Source Serif 4 or Inter.':'Hiển thị bằng Anthropic Serif hoặc Anthropic Sans nếu máy này đã cài, nếu không thì bằng Source Serif 4 hoặc Inter.',
  'Switch to light mode':'Chuyển sang giao diện sáng', 'Switch to dark mode':'Chuyển sang giao diện tối', 'Language':'Ngôn ngữ',
  'Stage':'Chặng', 'Stages':'Các chặng', 'Topic map':'Bản đồ chủ đề', 'Arrows point from a topic to the topics that use it. Select a box to open its first lecture.':'Mũi tên đi từ một chủ đề đến các chủ đề dùng nó. Chọn một ô để mở bài đầu tiên của nó.', 'Show how individual topics depend on each other':'Xem từng chủ đề phụ thuộc vào nhau như thế nào', 'What it builds':'Nội dung xây dựng', 'Progress':'Tiến độ', 'lectures':'bài', 'Labels':'Nhãn',
  'Core course · 1–10':'Phần cốt lõi · 1–10', 'Geometry and complexity · 11–13':'Hình học và độ phức tạp · 11–13',
  'Arithmetic and periods · 14–16':'Số học và chu kỳ · 14–16', 'Applications · 17':'Ứng dụng · 17', 'Research · 18':'Nghiên cứu · 18',
  'Short route':'Lộ trình ngắn', 'Short route to arithmetic tensor geometry':'Lộ trình ngắn đến hình học tensor số học', 'Start':'Bắt đầu', 'Continue':'Học tiếp',
  'These lectures are enough to follow the statement of the main theorem and the outline of its proof. They carry a dot in the sidebar.':'Các bài này đủ để hiểu phát biểu của định lý chính và phác thảo chứng minh của nó. Chúng có một dấu chấm ở thanh bên.',
  'Show the lectures of the short route':'Xem các bài trong lộ trình ngắn',
  'Choose a route':'Chọn lộ trình', 'Start with the core or jump to an advanced topic. Your progress is shared across routes.':'Học từ phần cốt lõi hoặc chọn chủ đề nâng cao. Tiến độ được dùng chung giữa các lộ trình.',
  'Established':'Kiến thức chuẩn', 'Elementary proof':'Chứng minh sơ cấp', 'Model definitions':'Định nghĩa của mô hình', 'Preprint claim':'Khẳng định trong bản thảo', 'Research':'Nghiên cứu',
  'Worked examples':'Ví dụ chi tiết', 'Worked model':'Mô hình minh họa', 'Foundations & motivation':'Nền tảng và động cơ', 'Guided synthesis':'Tổng hợp có hướng dẫn',
  'Preprint definitions':'Định nghĩa trong bản thảo', 'Preprint claim · Dec 11, 2026':'Khẳng định trong bản thảo · 11/12/2026',
  'Stated in the preprint. Not proved or verified in this course.':'Được phát biểu trong bản thảo. Khóa học này không chứng minh hay kiểm chứng.',
  'Questions and directions, not results.':'Câu hỏi và hướng nghiên cứu, không phải kết quả.', 'Proved in full in this course with elementary tools.':'Được chứng minh đầy đủ trong khóa học bằng công cụ sơ cấp.',
  'Definitions from the arithmetic tensor geometry preprint.':'Định nghĩa lấy từ bản thảo hình học tensor số học.', 'Standard, reviewed mathematics.':'Toán học chuẩn, đã được thẩm định.',
  'This lecture is not translated yet. Showing the English version.':'Bài này chưa có bản tiếng Việt. Đang hiển thị bản tiếng Anh.',
  'Study this lecture':'Học bài này', 'Show a hint':'Xem gợi ý', 'What should I review?':'Tôi nên ôn lại gì?', 'Revisit these earlier lectures':'Xem lại các bài trước',
  'Review this lesson':'Ôn lại bài này', 'Dismiss':'Đóng', 'Close':'Đóng',
  'Find a passage by topic, such as “kernel” or “2-adic distance”. This guide uses local text matching.':'Tìm một đoạn theo chủ đề, ví dụ “hạt nhân” hoặc “khoảng cách 2-adic”. Trợ lý này so khớp văn bản ngay trên máy.',
  'No matching passage. Try “rank”, “tensor” or “wire”.':'Không có đoạn phù hợp. Thử “hạng”, “tensor” hoặc “dây nối”.',
  // Lab titles and controls
  'Read a matrix':'Đọc một ma trận', 'Mix two columns':'Trộn hai cột', 'When does the area vanish?':'Khi nào diện tích bằng 0?', 'See the last binary digits':'Xem các chữ số nhị phân cuối',
  'Two ways of being close':'Hai cách để gần nhau', 'Slice the equality tensor':'Cắt lát tensor bằng nhau', 'Move the third site':'Di chuyển vị trí thứ ba',
  'Test the denominator budget':'Kiểm tra ngân sách mẫu số', 'Evaluate the rank guarantee':'Đánh giá cận dưới của hạng', 'Combine two vectors':'Tổ hợp hai vectơ',
  'Best rank-k approximation':'Xấp xỉ hạng k tốt nhất', 'Run Euclid’s algorithm':'Chạy thuật toán Euclid', 'Glue residues mod 3 and mod 5':'Ghép thặng dư mod 3 và mod 5',
  'Expand a fraction p-adically':'Khai triển p-adic một phân số', 'Lift a square root':'Nâng một căn bậc hai',
  'Height t':'Chiều cao t', 'Precision q':'Độ chính xác q', 'Number x':'Số x', 'First integer':'Số nguyên thứ nhất', 'Second integer':'Số nguyên thứ hai', 'Fix k':'Cố định k',
  'Height':'Chiều cao', 'Shared bits':'Số bit chung', 'Budget b':'Ngân sách b', 'Dimension d':'Số chiều d', 'Known rank s of B':'Hạng đã biết s của B',
  'v first coordinate':'tọa độ thứ nhất của v', 'v second coordinate':'tọa độ thứ hai của v', 'Rank k':'Hạng k', 'Numerator':'Tử số', 'Denominator':'Mẫu số',
  'Prime (index: 2, 3, 5, 7)':'Số nguyên tố (chỉ số: 2, 3, 5, 7)', 'Square a':'Số chính phương a', 'Prime (index: 3, 5, 7, 11, 13)':'Số nguyên tố (chỉ số: 3, 5, 7, 11, 13)', 'Steps k':'Số bước k'
}}
const tr = s => (uiLang === 'vi' && uiText.vi[s]) || s
const esc = x => String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const symbols = {
  int:'∫', bigoplus:'⨁', cong:'≅', longrightarrow:'⟶', ell:'ℓ',
  times:'×', cdot:'·', otimes:'⊗', oplus:'⊕', ne:'≠', neq:'≠', le:'≤', ge:'≥', lesssim:'≲',
  in:'∈', notin:'∉', equiv:'≡', to:'→', mapsto:'↦', Rightarrow:'⇒', infinity:'∞', infty:'∞',
  sum:'∑', prod:'∏', mid:'∣', pm:'±', ldots:'…', cdots:'⋯', approx:'≈', perp:'⊥',
  subset:'⊂', cap:'∩', cup:'∪', Vert:'‖', lVert:'‖', rVert:'‖', prime:'′',
  dots:'…', langle:'⟨', rangle:'⟩', lvert:'|', rvert:'|', lfloor:'⌊', rfloor:'⌋',
  nmid:'∤', subseteq:'⊆', supseteq:'⊇', setminus:'∖', ni:'∋', preceq:'≼', circ:'∘', partial:'∂', bigotimes:'⨂',
  longmapsto:'⟼', Longrightarrow:'⟹', Longleftrightarrow:'⟺', leftrightarrow:'↔'
}
const greek = {theta:'θ',rho:'ρ',omega:'ω',Gamma:'Γ',Theta:'Θ',Omega:'Ω',Lambda:'Λ',Sigma:'Σ',tau:'τ',varphi:'φ',epsilon:'ε', delta:'δ', alpha:'α', beta:'β', Delta:'Δ', lambda:'λ', phi:'φ', sigma:'σ', pi:'π', eta:'η',gamma:'γ',xi:'ξ',varepsilon:'ε',mu:'μ',nu:'ν',iota:'ι'}
// The offline reader only needs the TeX subset used by the course. Keep the
// token stream shared across nested groups, including matrices inside alignments.
function mathRow(tex) {
  let pos = 0
  tex = tex.replace(/\\(mathbb|mathcal|mathfrak|mathrm)\s*([A-Za-z])(?![a-zA-Z])/g,'\\$1{$2}')
  const tokens = tex.match(/\\(?:begin|end|text|mathbb|mathcal|mathfrak|operatorname|mathrm)\{[^}]*\}|\\[a-zA-Z]+|\\.|[0-9]+(?:\.[0-9]+)?|[^\s]/gu) || []
  function table(env) {
    const fences = {bmatrix:'[]',pmatrix:'()',cases:'{',aligned:'',array:''}
    if (!Object.hasOwn(fences,env)) throw Error('Unsupported math environment')
    let spec=''
    if(env==='array') {
      if(tokens[pos++]!=='{') throw Error('Missing column specification')
      while(/^[clr|]$/.test(tokens[pos])) spec+=tokens[pos++]
      if(tokens[pos++]!=='}') throw Error('Invalid array columns')
    }
    const end='\\end{'+env+'}'
    let rows=''
    while(pos<tokens.length && tokens[pos]!==end) {
      let cells='',col=0
      do {
        if(col) pos++ // column separator
        if(spec[col]==='|') {
          cells+='<mtd><mo>∣</mo></mtd>'
          col++
        }
        const side=env==='aligned'?(col%2?'left':'right'):env==='cases'?'left':({l:'left',r:'right'}[spec[col]]||'center')
        cells+='<mtd style="text-align:'+side+'">'+row(['&','\\\\',end])+'</mtd>'
        col++
      } while(tokens[pos]==='&')
      rows+='<mtr>'+cells+'</mtr>'
      if(tokens[pos]==='\\\\') pos++
    }
    if(tokens[pos++]!==end) throw Error('Unclosed math environment')
    const [left,right]=fences[env]
    const fence=c=>c?'<mo>'+c+'</mo>':''
    return '<mrow>'+fence(left)+'<mtable>'+rows+'</mtable>'+fence(right)+'</mrow>'
  }
  function atom(argument=true) {
    const t = tokens[pos++]
    if (!t || t==='}') throw Error('Missing argument in ' + tex)
    if (t === '{') {
      const content=row(['}'])
      if(tokens[pos++]!=='}') throw Error('Unclosed group')
      return content
    }
    // An unbraced TeX argument takes one digit, even in \frac12 or x^23.
    if (/^\d/.test(t)) {
      if(argument && t.length>1) tokens[--pos]=t.slice(1)
      return '<mn>'+(argument?t[0]:t)+'</mn>'
    }
    if (t.startsWith('\\')) {
      const key = t.slice(1)
      const group = key.match(/^(\w+)\{(.*)\}$/)
      if (group) {
        const [,name,value]=group
        if(name==='begin') return table(value)
        if(name==='end') throw Error('Unexpected environment end')
        if(name==='mathcal') return '<mi mathvariant="script">'+esc(value)+'</mi>'
        if(name==='mathfrak') return '<mi mathvariant="fraktur">'+esc(value)+'</mi>'
        const v = name === 'mathbb' ? ({Q:'ℚ',Z:'ℤ',R:'ℝ',C:'ℂ',F:'𝔽',N:'ℕ',E:'𝔼',A:'𝔸',P:'ℙ'}[value] || value) : value
        return '<mtext>'+esc(v)+'</mtext>'
      }
      if (['frac','tfrac','dfrac'].includes(key)) return '<mfrac>'+atom()+atom()+'</mfrac>'
      if (key==='binom') return '<mrow><mo>(</mo><mfrac linethickness="0">'+atom()+atom()+'</mfrac><mo>)</mo></mrow>'
      if (key==='sqrt') {
        if(tokens[pos]!=='[') return '<msqrt>'+atom()+'</msqrt>'
        pos++
        const index=row([']'])
        if(tokens[pos++]!==']') throw Error('Missing root index')
        return '<mroot>'+atom()+index+'</mroot>'
      }
      if (key==='pmod') return '<mrow><mo>(</mo><mtext>mod </mtext>'+atom()+'<mo>)</mo></mrow>'
      if (key==='not') {
        const negated={'\\equiv':'≢','\\le':'≰'}[tokens[pos++]]
        if(!negated) throw Error('Unsupported negation')
        return '<mo>'+negated+'</mo>'
      }
      if (key==='xrightarrow') return '<mover><mo stretchy="true">⟶</mo>'+atom()+'</mover>'
      if (key==='phantom') return '<mphantom>'+atom()+'</mphantom>'
      if (key==='underline'||key==='underbrace') {
        const under='<munder>'+atom()+'<mo stretchy="true">'+(key==='underbrace'?'⏟':'_')+'</mo></munder>'
        if(key==='underbrace' && tokens[pos]==='_') {
          pos++
          return '<munder>'+under+atom()+'</munder>'
        }
        return under
      }
      const accents={bar:'¯',overline:'¯',widetilde:'~',tilde:'~',hat:'^'}
      if (Object.hasOwn(accents,key)) return '<mover accent="true">'+atom()+'<mo>'+accents[key]+'</mo></mover>'
      if (key==='qquad') return '<mspace width="2em"/>'
      if (Object.hasOwn(greek,key)) return '<mi>'+greek[key]+'</mi>'
      if (Object.hasOwn(symbols,key)) return '<mo>'+symbols[key]+'</mo>'
      if (key==='!') return '<mspace width="-0.16em"/>'
      if (['quad',',',';',' '].includes(key)) return '<mspace width="'+(key==='quad'?'1em':'0.25em')+'"/>'
      if (['left','right','big','bigl','bigr','Big','Bigl','Bigr'].includes(key)) return atom()
      if (key==='bmod') return '<mo>mod</mo>'
      if (/^(log|lim|det|deg|dim|ker|sin|cos|max|min|inf|sup|gcd|mod|ln|exp)$/.test(key)) return '<mi mathvariant="normal">'+key+'</mi>'
      if (key.length === 1) return '<mo>'+esc(key)+'</mo>'
      throw Error('Unsupported command ' + t)
    }
    return /^[a-zA-Z]$/.test(t) ? '<mi>'+t+'</mi>' : '<mo>'+esc(t==='-'?'−':t)+'</mo>'
  }
  function row(stops=[]) {
    let out = ''
    while (pos < tokens.length && !stops.includes(tokens[pos])) {
      const base = atom(false)
      let lo, hi
      while (tokens[pos]==='_' || tokens[pos]==='^') {
        if (tokens[pos++]==='_') lo = atom()
        else hi = atom()
      }
      out += lo && hi ? '<msubsup>'+base+lo+hi+'</msubsup>' :
        lo ? '<msub>'+base+lo+'</msub>' : hi ? '<msup>'+base+hi+'</msup>' : base
    }
    return '<mrow>'+out+'</mrow>'
  }
  return row()
}
function math(tex, display = false) {
  try {
    const html = window.katex ? katex.renderToString(tex,{displayMode:display, throwOnError:true, strict:'ignore', trust:false}) :
      '<math aria-label="'+esc(tex)+'" display="'+(display?'block':'inline')+'">'+mathRow(tex)+'</math>'
    return display ? '<div class="math-block"><div class="formula" tabindex="0">'+html+'</div><button class="copy-math" data-action="latex" data-tex="'+esc(tex)+'" title="'+tr('Copy LaTeX')+'">TeX</button></div>' : html
  } catch {
    return '<code class="unsupported">'+esc(tex)+'</code>'
  }
}

const md = window.markdownit?.({html:false, linkify:false, typographer:false})
// Inside a paragraph or callout, $...$ and a line made only of $...$ are shown as display math.
function prose(source, inline = false) {
  if (!inline) {
    const displays = []
    const marked = source.replace(/\$\$([\s\S]+?)\$\$([.,;:]?)/g, (_,tex,p) => '\n⟦'+(displays.push(tex.trim()+p)-1)+'⟧\n')
      .replace(/^[ \t]*\$([^$\n]+)\$([.,;:]?)[ \t]*$/gm, (_,tex,p) => '⟦'+(displays.push(tex.trim()+p)-1)+'⟧')
    if (displays.length) return marked.split(/^(⟦\d+⟧)$/m).filter(t=>t.trim()).map(t => {
      const m = t.match(/^⟦(\d+)⟧$/)
      return m ? math(displays[m[1]], true) : prose(t.trim())
    }).join('')
  }
  const fragments = []
  const plain = source.replace(/\$([^$\n]+)\$/g, (_,tex) => '⟪'+(fragments.push(math(tex))-1)+'⟫')
  let html
  if (md) html = inline ? md.renderInline(plain) : md.render(plain)
  else {
    html = esc(plain).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
      .replace(/(^|[\s(])\*([^*\n]+)\*/g,'$1<em>$2</em>')
      .replace(/`([^`]+)`/g,'<code>$1</code>')
      .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+|#[\w-]+)\)/g,'<a href="$2">$1</a>')
    if (!inline) {
      const lines = html.split('\n')
      if (lines.every(l => /^\s*[-*] /.test(l))) html = '<ul>'+lines.map(l => '<li>'+l.replace(/^\s*[-*] /,'')+'</li>').join('')+'</ul>'
      else if (lines.every(l => /^\s*\d+\. /.test(l))) html = '<ol>'+lines.map(l => '<li>'+l.replace(/^\s*\d+\. /,'')+'</li>').join('')+'</ol>'
      else if (lines.length > 1 && lines.every(l => /^\|.*\|$/.test(l.trim()))) {
        const cells = l => l.trim().slice(1,-1).split('|').map(c => c.trim())
        html = '<table><thead><tr>'+cells(lines[0]).map(c => '<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+
          lines.slice(2).map(l => '<tr>'+cells(l).map(c => '<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
      }
      else if (html.startsWith('&gt; ')) html = '<blockquote>'+html.replace(/^&gt; /gm,'')+'</blockquote>'
      else html = '<p>'+html+'</p>'
    }
  }
  html = html.replace(/<table>/g,'<div class="table"><table>').replace(/<\/table>/g,'</table></div>')
    .replace(/<a href="(https?:)/g,'<a target="_blank" rel="noopener" href="$1')
  return html.replace(/⟪(\d+)⟫/g, (_,i)=> fragments[i] ?? '')
}

// Portable Mermaid subset, used only when the Mermaid bundle is unavailable.
function flow(source) {
  const [, ...lines] = source.trim().split('\n')
  const nodes = new Map(), edges = []
  for (const line of lines) {
    const ends = line.split(/-->(?:\|[^|]*\|)?/).map(end => {
      const m = end.trim().match(/^(\w+)(?:\[["]?([^\]"]+)["]?\])?$/)
      if (!m) throw Error('Unsupported flowchart node')
      if (!nodes.has(m[1])) nodes.set(m[1], {text:m[2]||m[1], rank:0})
      else if (m[2]) nodes.get(m[1]).text = m[2]
      return nodes.get(m[1])
    })
    if (ends.length!==2) throw Error('Expected an edge')
    edges.push(ends)
  }
  for (let i=0;i<nodes.size;i++) for (const [a,b] of edges) b.rank=Math.max(b.rank,a.rank+1)
  const rows = []
  for (const n of nodes.values()) (rows[n.rank] ||= []).push(n)
  if (rows.length>nodes.size) throw Error('Cycle')
  const width = 220*Math.max(...rows.map(r=>r.length))
  rows.forEach((r,i)=>r.forEach((n,j)=>Object.assign(n,{x:width/2+(j-(r.length-1)/2)*220,y:25+85*i})))
  return '<svg role="img" aria-label="'+esc(source)+'" viewBox="0 0 '+width+' '+(rows.length*85-35)+'">'+edges.map(([a,b]) => {
    const x=b.x,y=b.y-21
    return '<path stroke="currentColor" fill="none" d="M'+a.x+' '+(a.y+20)+' Q'+a.x+' '+(a.y+42)+' '+x+' '+(y-10)+' V'+y+' m-4 -6 4 6 4 -6"/>'
  }).join('') + [...nodes.values()].map(n=>'<rect x="'+(n.x-103)+'" y="'+(n.y-20)+'" width="206" height="40" rx="10"/><text x="'+n.x+'" y="'+(n.y+5)+'" text-anchor="middle" fill="currentColor">'+esc(n.text)+'</text>').join('')+'</svg>'
}

// A small syntax highlighter for the languages used in the lectures.
const keywords = /^(def|return|for|in|if|else|elif|while|import|from|as|lambda|class|None|True|False|and|or|not|is|with|yield|break|continue|pass|assert|try|except|raise|global|const|let|var|function|new|of|null|undefined|true|false)$/
function highlight(code, lang) {
  if (!/^(python|py|js|javascript|ts)$/.test(lang)) return esc(code)
  const comment = lang.startsWith('p') ? '#[^\\n]*' : '\\/\\/[^\\n]*'
  const pattern = new RegExp('('+comment+')|("(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\')|(\\b\\d+(?:\\.\\d+)?\\b)|([A-Za-z_]\\w*)(?=\\s*\\()|([A-Za-z_]\\w*)','g')
  let out = '', last = 0
  for (const m of code.matchAll(pattern)) {
    out += esc(code.slice(last, m.index))
    const [t, c, s, n, f, w] = m
    out += c ? '<span class="tok-c">'+esc(t)+'</span>' : s ? '<span class="tok-s">'+esc(t)+'</span>' :
      n ? '<span class="tok-n">'+t+'</span>' : keywords.test(t) ? '<span class="tok-k">'+t+'</span>' :
      f ? '<span class="tok-f">'+t+'</span>' : esc(t)
    last = m.index + t.length
  }
  return out + esc(code.slice(last))
}

const calloutNames = {definition:'Definition', theorem:'Theorem', proof:'Proof', example:'Example', note:'Note', warning:'Caution', claim:'Preprint claim · not verified here', lemma:'Lemma', remark:'Remark'}
// Titles also appear inside links and buttons. Allow inline math, never nested links.
function titleHTML(source) {
  return source.split(/(\$[^$\n]+\$)/g).map((part,i)=>i%2?math(part.slice(1,-1)):esc(part)).join('')
}
function block(raw) {
  const text = raw.trim()
  if (text.startsWith('#### ')) return '<h3>'+prose(text.slice(5),true)+'</h3>'
  if (text.startsWith('### ')) {
    const title = text.slice(4).trim()
    return '<h2 data-section="'+esc(title)+'">'+titleHTML(title)+'</h2>'
  }
  if (/^:::(check|exercise)\s*\n/.test(text)) {
    const [kind,q,hint,solution,answer] = text.split('\n')
    return '<section class="practice"><h3>'+tr(kind.startsWith(':::check')?'Quick check':'Exercise')+'</h3>'+prose(q)+
      (answer ? '<form class="check" data-answer="'+esc(answer.trim())+'"><input required aria-label="'+tr('Your answer')+'" placeholder="'+tr('Your answer')+'"><button>'+tr('Check')+'</button></form><p role="status"></p>' : '')+
      '<details><summary>'+tr('Hint')+'</summary>'+prose(hint)+'</details><details><summary>'+tr('Worked solution')+'</summary>'+prose(solution)+'</details></section>'
  }
  const callout = text.match(/^:::(\w+)[ \t]*([^\n]*)\n?([\s\S]*)$/)
  if (callout && callout[1] in calloutNames) {
    const [, kind, title, body] = callout
    return '<aside class="callout '+kind+'"><div class="label">'+tr(calloutNames[kind])+(title?'<b>'+prose(title,true)+'</b>':'')+'</div>'+prose(body)+'</aside>'
  }
  if (text.startsWith('```')) {
    const lang=text.split('\n')[0].slice(3).trim()
    const body=text.slice(text.indexOf('\n')+1,-3).trimEnd()
    if(lang==='lab') return '<section class="lab" data-lab="'+esc(body.trim())+'"></section>'
    const code = '<div class="code"><div>'+esc(lang||'text')+'<button data-action="copy">'+tr('Copy code')+'</button></div><pre><code>'+highlight(body,lang)+'</code></pre></div>'
    if(lang==='mermaid') {
      let preview
      if (window.mermaid) preview='<div class="mermaid">'+esc(body)+'</div>'
      else { try { preview='<div class="flow">'+flow(body)+'</div>' } catch { preview='' } }
      return preview ? preview+'<details><summary>'+tr('Diagram source')+'</summary>'+code+'</details>' : code
    }
    return code
  }
  return prose(text)
}
function render(body) {
  return body.split(/(^```[^\n]*\n[\s\S]*?^```$)/gm)
    .flatMap((s,i)=> i%2 ? [s] : s.split(/\n\s*\n/)).filter(s=>s.trim()).map(block).join('\n')
}
