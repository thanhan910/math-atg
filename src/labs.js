// Each experiment owns its inputs. Reopening the lesson resets them.
function twoOrder(n) {
  if (!n) return Infinity
  let v=0
  while (n%2===0) { n/=2; v++ }
  return v
}
function weight(height,bits) {
  return (0.5+Math.hypot(0.5,height))*bits
}
function grid(values,cols,selected=-1,clickable=false) {
  const tag=clickable?'button':'span'
  return '<div class="matrix" style="--cols:'+cols+'">'+values.map((v,i) => {
    const r=Math.floor(i/cols),c=i%cols
    const active=i===selected
    const near=selected>=0 && (c===selected%cols || r===Math.floor(selected/cols))
    return '<'+tag+' class="'+(active?'active':near?'near':'')+'" '+
      (clickable?'data-cell="'+i+'" aria-label="Row '+(r+1)+', column '+(c+1)+', value '+v+'" aria-pressed="'+active+'"':'')+'>'+v+'</'+tag+'>'
  }).join('')+'</div>'
}
// Helpers for the number theory and decomposition labs.
const mod=(a,m)=>((a%m)+m)%m
function egcd(a,b){
  // Returns rows [a, b, q, r] and Bezout coefficients x, y with ax+by=g.
  const rows=[]
  let [r0,r1,x0,x1,y0,y1]=[a,b,1,0,0,1]
  while(r1){
    const q=Math.floor(r0/r1)
    rows.push([r0,r1,q,r0-q*r1]);
    [r0,r1]=[r1,r0-q*r1];[x0,x1]=[x1,x0-q*x1];[y0,y1]=[y1,y0-q*y1]
  }
  return {g:r0,x:x0,y:y0,rows}
}
function inverseMod(a,m){
  const {g,x}=egcd(mod(a,m),m)
  return g===1?mod(x,m):null
}
function padicDigits(num,den,p,count=12){
  // Expansion of num/den in Q_p: returns valuation v and the first digits of the unit part, lowest first.
  if(num===0) return {v:Infinity,digits:[]}
  let v=0
  while(num%p===0){num/=p;v++}
  while(den%p===0){den/=p;v--}
  const inv=inverseMod(den,p), digits=[]
  for(let i=0;i<count;i++){
    const d=mod(num*inv,p)
    digits.push(d)
    num=(num-d*den)/p
  }
  return {v,digits}
}
function bigInverse(a,m){
  let [r0,r1,x0,x1]=[((a%m)+m)%m,m,1n,0n]
  while(r1){const q=r0/r1;[r0,r1]=[r1,r0-q*r1];[x0,x1]=[x1,x0-q*x1]}
  return r0===1n?((x0%m)+m)%m:null
}
function henselLifts(p,a,steps){
  // Square roots of a modulo p, p^2, ..., p^steps by Newton's method.
  if(a%p===0) return {error:p+' divides '+a+'. Hensel’s lemma for simple roots needs a root that is nonzero mod '+p+'.'}
  let x=[...Array(p).keys()].find(t=>(t*t-a)%p===0)
  if(x===undefined) return {error:a+' is not a square modulo '+p+', so there is nothing to lift.'}
  const P=BigInt(p),A=BigInt(a),rows=[]
  let X=BigInt(x),m=P
  rows.push([1,m,X])
  for(let k=2;k<=steps;k++){
    m*=P
    X=((X-(X*X-A)*bigInverse(2n*X,m))%m+m)%m
    rows.push([k,m,X])
  }
  return {rows}
}
function jacobiEigen(S){
  // Eigenvalues and eigenvectors of a small symmetric matrix by cyclic Jacobi rotations.
  const n=S.length, a=S.map(r=>[...r]), V=a.map((_,i)=>a.map((_,j)=>+(i===j)))
  for(let sweep=0;sweep<60;sweep++){
    let off=0
    for(let i=0;i<n;i++) for(let j=i+1;j<n;j++) off+=a[i][j]**2
    if(off<1e-22) break
    for(let p=0;p<n;p++) for(let q=p+1;q<n;q++){
      if(Math.abs(a[p][q])<1e-15) continue
      const th=(a[q][q]-a[p][p])/(2*a[p][q])
      const t=Math.sign(th||1)/(Math.abs(th)+Math.sqrt(th*th+1)), c=1/Math.sqrt(t*t+1), s=t*c
      for(let k=0;k<n;k++){const x=a[k][p],y=a[k][q];a[k][p]=c*x-s*y;a[k][q]=s*x+c*y}
      for(let k=0;k<n;k++){const x=a[p][k],y=a[q][k];a[p][k]=c*x-s*y;a[q][k]=s*x+c*y}
      for(let k=0;k<n;k++){const x=V[k][p],y=V[k][q];V[k][p]=c*x-s*y;V[k][q]=s*x+c*y}
    }
  }
  return a.map((r,i)=>({value:r[i],vector:V.map(row=>row[i])})).sort((x,y)=>y.value-x.value)
}
function lowRank(A,k){
  // Best rank-k approximation from the singular value decomposition (Eckart–Young).
  const n=A[0].length, AtA=A[0].map((_,i)=>A[0].map((_,j)=>A.reduce((s,row)=>s+row[i]*row[j],0)))
  const pairs=jacobiEigen(AtA), sigma=pairs.map(e=>Math.sqrt(Math.max(0,e.value)))
  const B=A.map(row=>row.map(()=>0))
  pairs.slice(0,k).forEach(({vector:v},t)=>{
    if(sigma[t]<1e-9) return
    const u=A.map(row=>row.reduce((s,x,j)=>s+x*v[j],0)/sigma[t])
    for(let i=0;i<A.length;i++) for(let j=0;j<n;j++) B[i][j]+=sigma[t]*u[i]*v[j]
  })
  return {B,sigma}
}
const picture=[[1,1,1,1,1,1],[1,0,0,0,0,1],[1,0,1,1,0,1],[1,0,1,1,0,1],[1,0,0,0,0,1],[1,1,1,1,1,1]]
const heat=(M,label)=>'<div class="figure"><div class="heat" style="--cols:'+M[0].length+'">'+M.flat().map(x=>
  '<span title="'+x.toFixed(3)+'" style="background:color-mix(in srgb,var(--blue) '+Math.round(100*Math.min(1,Math.max(0,x)))+'%,var(--raised))"></span>').join('')+'</div>'+label+'</div>'
// Lab messages are assembled from fixed English phrases; in Vietnamese mode each phrase is swapped.
const labPhrases=[[" (mod 3) and x ≡ "," (mod 3) và x ≡ "],[". Hensel’s lemma for simple roots needs a root that is nonzero mod ",". Bổ đề Hensel cho nghiệm đơn cần một nghiệm khác 0 mod "],[" divides "," chia hết "],[" is not a square modulo "," không phải số chính phương modulo "],[", so there is nothing to lift.",", nên không có gì để nâng."],["The vectors are independent and span the plane. Dots show c·u + d·v for small integers c, d.","Hai vectơ độc lập tuyến tính và sinh ra cả mặt phẳng. Các chấm là c·u + d·v với c, d nguyên nhỏ."],["v is a multiple of u. Every combination lies on one line.","v là bội của u. Mọi tổ hợp nằm trên một đường thẳng."],["v = 0. Every combination is a multiple of u, so the span is a line.","v = 0. Mọi tổ hợp là bội của u, nên không gian sinh là một đường thẳng."],["Singular values: ","Giá trị kỳ dị: "],[". Relative Frobenius error ",". Sai số Frobenius tương đối "],[". Exact: k has reached the rank.",". Chính xác: k đã đạt tới hạng."],["Original A (rank 3)","A ban đầu (hạng 3)"],["rows: x mod 3 · columns: x mod 5","hàng: x mod 3 · cột: x mod 5"],["The unique x in 0…14 with x ≡ ","Số x duy nhất trong 0…14 với x ≡ "],[". Every cell holds a different number, so the map x ↦ (x mod 3, x mod 5) is a bijection.",". Mỗi ô chứa một số khác nhau, nên ánh xạ x ↦ (x mod 3, x mod 5) là song ánh."],["Zero has valuation ∞ and every digit 0.","Số 0 có định giá ∞ và mọi chữ số bằng 0."],[" × (unit). Valuation "," × (khả nghịch). Định giá "],[". Digits are listed right to left, lowest power on the right.",". Các chữ số viết từ phải sang trái, lũy thừa thấp nhất ở bên phải."],["Each row agrees with the previous one modulo the previous modulus. The last column is ","Mỗi hàng khớp với hàng trước theo modulo của hàng trước. Cột cuối luôn bằng "],[" every time.","."],["Row 1 gives ","Hàng 1 cho "],[". Row 2 keeps y.",". Hàng 2 giữ nguyên y."],["   ·   area ","   ·   diện tích "],["   ·   rank ","   ·   hạng "],["   ·   kernel dimension ","   ·   số chiều hạt nhân "],[". The residue is ",". Thặng dư là "],["Ordinary","Thông thường"],["The difference contains exactly ","Hiệu chứa đúng "],[" factors of 2."," thừa số 2."],["Identical points have distance zero in both metrics.","Hai điểm trùng nhau có khoảng cách 0 theo cả hai metric."],["Using 0, 1, 2 as labels, only (","Với nhãn 0, 1, 2, chỉ có ("],[") survives this slice.",") còn lại trong lát cắt này."],["AB alone costs ","Riêng AB tốn "],[". All three weigh ",". Cả ba nặng "],[". Extra weight ",". Trọng số thêm "],["Relative error ","Sai số tương đối "],["Allowed now, but b/q ≥ 1.","Được chấp nhận, nhưng b/q ≥ 1."],["Rejected. The top right needs ","Bị loại. Ô trên bên phải cần "],[" fractional bits."," bit phần thập phân."],["Choose s ≤ d.","Chọn s ≤ d."],["A matrix cannot have more independent columns than columns.","Một ma trận không thể có số cột độc lập nhiều hơn số cột."],["Using ε","Dùng ε"],[" (the minimum possible). Raw bound ≈ "," (nhỏ nhất có thể). Cận thô ≈ "],[". Round up since rank is integral.",". Làm tròn lên vì hạng là số nguyên."],["Select any entry. The highlighted row and column meet at ","Chọn một phần tử bất kỳ. Hàng và cột được tô sáng gặp nhau tại "],["Row <b>","Hàng <b>"],["Column <b>","Cột <b>"],[" approximation",""],["Rank ","Xấp xỉ hạng "],[" is "," là "],[" (base "," (cơ số "],[", so ",", nên "],["modulus","modulo"]]
const trLab=s=>uiLang==='vi'?labPhrases.reduce((t,[a,b])=>t.split(a).join(b),s):s
// Basis-vector images for the three local maps, with arithmetic in Z/9Z.
function wireOutputs(i,j,k) {
  const mod=x=>(x%9+9)%9
  const steps=[0,1,3,4]
  const a=mod(j-i), b=mod(k-j), c=steps.find(d=>2*d===mod(k-i))
  return [steps.includes(a)?[i,a]:null, steps.includes(b)?[mod(j-b),b]:null, c===undefined?null:[i,c]]
}
function projectedTriangle(degrees) {
  const t=degrees*Math.PI/180
  return [0,Math.cos(t),Math.cos(t-Math.PI/3)]
}
// Average width of a 3 x 4 rectangle, binary entropy and a two-site comparison.
const rectangleWidth = angle => {
  const t=angle*Math.PI/180
  return 3*Math.abs(Math.cos(t))+4*Math.abs(Math.sin(t))
}
const binaryEntropy = p => p===0||p===1 ? 0 : -p*Math.log2(p)-(1-p)*Math.log2(1-p)
const localGap = (p,m,scale) => Math.LN2-Math.log1p(p**(-m*scale))

// Domain endpoints, the selected input and its rounded value are also given in text.
function graphLab(label,f,x,lo,hi,top,unit='') {
  const X=v=>22+278*(v-lo)/(hi-lo), Y=v=>143-116*v/top
  const points=Array.from({length:181},(_,i)=>{
    const v=lo+(hi-lo)*i/180
    return X(v)+','+Y(f(v))
  }).join(' ')
  const dotX=X(x), dotY=Y(f(x))
  return '<svg viewBox="0 0 320 174" role="img" aria-label="'+esc(label)+'">'+
    '<path d="M22 27H300 M22 85H300" stroke="currentColor" stroke-opacity=".2" stroke-dasharray="3 4"/>'+
    '<path d="M22 22V143H300" stroke="currentColor" opacity=".4" fill="none"/>'+
    '<polyline points="'+points+'" fill="none" stroke="var(--blue)" stroke-width="2"/>'+
    '<path d="M'+dotX+' 143V'+dotY+'" stroke="var(--orange)" stroke-dasharray="4 3"/>'+
    '<circle cx="'+dotX+'" cy="'+dotY+'" r="4" fill="var(--orange)"/>'+
    '<g fill="currentColor" font-size="12"><text x="22" y="164">'+lo+unit+'</text>'+
    '<text x="300" y="164" text-anchor="end">'+hi+unit+'</text>'+
    '<text x="'+(dotX>230?dotX-7:dotX+7)+'" text-anchor="'+(dotX>230?'end':'start')+'" y="'+(dotY-9)+'">'+f(x).toFixed(3)+'</text></g></svg>'
}
const labs = {
  width: ['Width of a rectangle',[['Angle (degrees)',0,180,53]],a=>{
    const value=rectangleWidth(a).toFixed(3)
    const message=uiLang==='vi'?'Độ rộng = '+value+' · Trung bình ≈ 4.456 · Sau chuẩn hóa = 7':
      'Width = '+value+' · Mean ≈ 4.456 · Normalized mean = 7'
    return [graphLab(message,rectangleWidth,a,0,180,5,'°'),message]
  }],
  entropy: ['Entropy of a binary label',[['Probability p',0,1,0.25,0.01]],p=>{
    const bits=binaryEntropy(p)
    const message='H = '+bits.toFixed(3)+(uiLang==='vi'?' bit · 2ᴴ = ':' bits · 2ᴴ = ')+(2**bits).toFixed(3)
    return [graphLab(message,binaryEntropy,p,0,1,1),message]
  }],
  gap: ['Local comparison gap',[['Prime (index: 2, 3, 5, 7)',1,4,1],['Valuation m',1,12,2],['Scale λ',0.1,2,1,0.1]],(index,m,scale)=>{
    const p=[2,3,5,7][index-1], gap=v=>localGap(p,v,scale)
    const message='p = '+p+(uiLang==='vi'?' · Hạng modulo p = 1':' · Rank modulo p = 1')+' · Γᵥ = '+gap(m).toFixed(4)+' · ln 2 ≈ 0.6931'
    return [graphLab(message,gap,m,1,12,Math.LN2),message]
  }],
  wiretest: ['Test a triple modulo 9', [['i',0,8,7],['j',0,8,2],['k',0,8,6]],(i,j,k)=>{
    const out=wireOutputs(i,j,k)
    const cells=out.map((pair,s)=>'<div>'+['A','B','C'][s]+' ('+[[i,j],[j,k],[k,i]][s]+')<b>'+(pair?'('+pair+')':'0')+'</b></div>')
    return ['<div class="compare">'+cells.join('')+'</div>',out.every(Boolean)
      ? (uiLang==='vi'?'Cả ba vị trí cùng xuất ra ':'All three sites output ')+'('+out[0]+').'
      : (uiLang==='vi'?'Có vectơ bằng không nên tích tensor bằng không.':'A zero vector makes the tensor product zero.')]
  }],
  projection: ['Project the unit triangle', [['Angle (degrees)',0,180,30]],degrees=>{
    const [a,b,c]=projectedTriangle(degrees)
    const xs=[a,b,c], lo=Math.min(...xs), hi=Math.max(...xs)
    const X=x=>160+135*x, t=degrees*Math.PI/180
    const points=[[a,0],[b,-Math.sin(t)],[c,-Math.sin(t-Math.PI/3)]]
    const poly=points.map(([x,y])=>X(x)+','+(155+135*y)).join(' ')
    const legend=xs.map((x,s)=>'ABC'[s]+' = '+x.toFixed(3)).join(' · ')
    return ['<svg viewBox="0 0 320 308" role="img" aria-label="'+legend+'"><path d="M12 155H308" stroke="currentColor" opacity=".25"/>'+
      '<polygon points="'+poly+'" fill="var(--tint)" stroke="var(--accent)" stroke-width="2"/>'+
      points.map(([x,y],s)=>'<path d="M'+X(x)+' '+(155+135*y)+'V155" stroke="currentColor" stroke-dasharray="3 4"/>'+
        '<text fill="currentColor" text-anchor="middle" x="'+X(x)+'" y="'+(155+135*y+(y>0.001?18:-7))+'">'+'ABC'[s]+'</text>').join('')+
      '<path d="M'+X(lo)+' 155H'+X(hi)+'" stroke="var(--blue)" stroke-width="5" stroke-linecap="round"/></svg>',
      legend+(uiLang==='vi'?' · Độ rộng = ':' · Width = ')+(hi-lo).toFixed(3)]
  }],

  span: ['Combine two vectors', [['v first coordinate',-3,3,1],['v second coordinate',-3,3,2]],(a,b)=>{
    const X=x=>160+x*20, Y=y=>110-y*20, det=2*b-a
    let dots=''
    for(let c=-4;c<=4;c++) for(let d=-4;d<=4;d++){
      const x=2*c+a*d, y=c+b*d
      if(Math.abs(x)<=7&&Math.abs(y)<=5) dots+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="2.3" fill="currentColor" opacity=".45"/>'
    }
    const arrow=(x,y,color)=>'<path d="M'+X(0)+' '+Y(0)+'L'+X(x)+' '+Y(y)+'" stroke="'+color+'" stroke-width="3"/><circle cx="'+X(x)+'" cy="'+Y(y)+'" r="4" fill="'+color+'"/>'
    return ['<svg viewBox="0 0 320 220" role="img" aria-label="Integer combinations of u=(2,1) and v=('+a+','+b+')"><path d="M10 110H310M160 8V212" stroke="currentColor" opacity=".2"/>'+dots+arrow(2,1,'var(--blue)')+arrow(a,b,'var(--orange)')+'</svg>',
      'u = (2, 1), v = ('+a+', '+b+'). det[u v] = 2·'+b+' − '+a+' = '+det+'. '+(det?'The vectors are independent and span the plane. Dots show c·u + d·v for small integers c, d.':(a||b?'v is a multiple of u. Every combination lies on one line.':'v = 0. Every combination is a multiple of u, so the span is a line.'))]
  }],
  lowrank: ['Best rank-k approximation', [['Rank k',0,6,1]],k=>{
    const {B,sigma}=lowRank(picture,k)
    const err=Math.sqrt(picture.flat().reduce((s,x,i)=>s+(x-B.flat()[i])**2,0)), norm=Math.sqrt(picture.flat().reduce((s,x)=>s+x*x,0))
    return [heat(picture,'Original A (rank 3)')+heat(B,'Rank '+k+' approximation'),
      'Singular values: '+sigma.map(s=>s.toFixed(3)).join(', ')+'. Relative Frobenius error ‖A − A_k‖/‖A‖ = '+(err/norm).toFixed(4)+(err<1e-9?'. Exact: k has reached the rank.':'.')]
  }],
  euclid: ['Run Euclid’s algorithm', [['a',1,300,252],['b',1,300,198]],(a,b)=>{
    const {g,x,y,rows}=egcd(a,b)
    return ['<table class="steps"><thead><tr><th>a</th><th>b</th><th>q</th><th>r</th></tr></thead><tbody>'+rows.map(([r0,r1,q,r])=>'<tr><td>'+r0+'</td><td>'+r1+'</td><td>'+q+'</td><td>'+r+'</td></tr>').join('')+'</tbody></table>',
      'gcd('+a+', '+b+') = '+g+'. Bézout: '+a+'·('+x+') + '+b+'·('+y+') = '+(a*x+b*y)+'.']
  }],
  crt: ['Glue residues mod 3 and mod 5', [['x mod 3',0,2,2],['x mod 5',0,4,3]],(r,s)=>{
    const x=[...Array(15).keys()].find(n=>n%3===r&&n%5===s)
    let cells=''
    for(let i=0;i<3;i++) for(let j=0;j<5;j++){
      const n=[...Array(15).keys()].find(t=>t%3===i&&t%5===j)
      cells+='<span class="'+(n===x?'active':i===r||j===s?'near':'')+'">'+n+'</span>'
    }
    return ['<div class="readout">rows: x mod 3 · columns: x mod 5</div><div class="matrix" style="--cols:5">'+cells+'</div>',
      'The unique x in 0…14 with x ≡ '+r+' (mod 3) and x ≡ '+s+' (mod 5) is '+x+'. Every cell holds a different number, so the map x ↦ (x mod 3, x mod 5) is a bijection.']
  }],
  padic: ['Expand a fraction p-adically', [['Numerator',-20,20,1],['Denominator',1,20,3],['Prime (index: 2, 3, 5, 7)',0,3,0]],(a,b,i)=>{
    const p=[2,3,5,7][i], {v,digits}=padicDigits(a,b,p)
    if(v===Infinity) return ['<strong class="digits">0</strong>','Zero has valuation ∞ and every digit 0.']
    const shown=digits.slice().reverse()
    let text
    if(v>=0) text='…'+shown.join(' ')+(v?' '+'0 '.repeat(v).trim():'')
    else text='…'+shown.slice(0,shown.length+v).join(' ')+' . '+shown.slice(shown.length+v).join(' ')
    return ['<strong class="digits">'+text+'<small> (base '+p+')</small></strong>',
      a+'/'+b+' = '+p+'^'+v+' × (unit). Valuation v_'+p+' = '+v+', so |'+a+'/'+b+'|_'+p+' = '+p+'^'+(-v)+'. Digits are listed right to left, lowest power on the right.']
  }],
  hensel: ['Lift a square root', [['Square a',1,12,2],['Prime (index: 3, 5, 7, 11, 13)',0,4,2],['Steps k',1,6,4]],(a,i,k)=>{
    const p=[3,5,7,11,13][i], out=henselLifts(p,a,k)
    if(out.error) return ['<div class="readout">x² ≡ '+a+' (mod '+p+')</div>',out.error]
    return ['<table class="steps"><thead><tr><th>k</th><th>modulus</th><th>x</th><th>x² mod pᵏ</th></tr></thead><tbody>'+out.rows.map(([j,m,X])=>'<tr><td>'+j+'</td><td>'+m+'</td><td>'+X+'</td><td>'+(X*X%m)+'</td></tr>').join('')+'</tbody></table>',
      'Each row agrees with the previous one modulo the previous modulus. The last column is '+a+' mod pᵏ every time.']
  }],

  entries: ['Read a matrix', [], ()=>''],
  apply: ['Mix two columns', [['x',-3,3,2],['y',-3,3,1]], (x,y) =>
    [grid([2,1,0,1],2)+grid([x,y],1)+' = '+grid([2*x+y,y],1),
      'Row 1 gives 2 × ('+x+') + ('+y+') = '+(2*x+y)+'. Row 2 keeps y.']],
  rank: ['When does the area vanish?', [['Height t',-2,2,1,0.25]], t=>{
    const y=102-t*40
    return ['<svg viewBox="0 0 330 204" role="img" aria-label="Parallelogram on columns (2,0) and (1,t)"><path d="M12 102H319M40 5V199" stroke="currentColor" opacity=".24"/>'+
      '<polygon points="40,102 200,102 280,'+y+' 120,'+y+'" fill="var(--tint)" stroke="var(--accent)" stroke-dasharray="4 4"/>'+
      '<path d="M40 102H200" stroke="var(--accent)" stroke-width="4"/><path d="M40 102L120 '+y+'" stroke="var(--second)" stroke-width="4"/><circle cx="120" cy="'+y+'" r="4" fill="var(--second)"/></svg>',
      'det = '+(2*t)+'   ·   area = '+Math.abs(2*t)+'   ·   rank = '+(t===0?1:2)+'   ·   kernel dimension = '+(t===0?1:0)]
  }],
  residue: ['See the last binary digits', [['Precision q',1,9,3],['Number x',-10,35,13]],(q,x)=>{
    const m=2**q, r=(x%m+m)%m
    return ['<strong class="digits">'+r.toString(2).padStart(q,'0')+'</strong>',
      x+' = ('+Math.floor(x/m)+') × '+m+' + '+r+'. The residue is '+r+'.']
  }],
  distance: ['Two ways of being close', [['First integer',0,64,3],['Second integer',0,64,35]],(x,y)=>{
    const d=Math.abs(x-y),v=twoOrder(d)
    return ['<div class="compare"><div>Ordinary<b>'+d+'</b></div><div>2-adic<b>'+(d?'1 / '+2**v:'0')+'</b></div></div>',
      d?'The difference contains exactly '+v+' factors of 2.':'Identical points have distance zero in both metrics.']
  }],
  slices: ['Slice the equality tensor', [['Fix k',0,2,0]],k=>[
    grid(Array.from({length:9},(_,i)=>+(i===4*k)),3,4*k),
    'Using 0, 1, 2 as labels, only ('+k+', '+k+', '+k+') survives this slice.']],
  triangle: ['Move the third site', [['Height',0,1.5,0.866,0.001],['Shared bits',1,10,3]],(h,b)=>{
    const y=190-110*h
    return ['<svg viewBox="0 0 320 220" role="img" aria-label="Triangle of base one and height '+h+'"><path d="M105 190 L160 '+y+' L215 190Z" stroke="var(--accent)" stroke-width="2.5" fill="var(--tint)"/><g fill="currentColor" text-anchor="middle"><text x="105" y="211">A</text><text x="215" y="211">B</text><text x="160" y="'+(y-9)+'">C</text></g></svg>',
      'AB alone costs '+b+'. All three weigh '+weight(h,b).toFixed(3)+'. Extra weight = '+(weight(h,b)-b).toFixed(3)+'.']
  }],
  errors: ['Test the denominator budget', [['Precision q',1,12,4],['Budget b',0,12,1]],(q,b)=>{
    const m=2**q
    return ['Z = '+grid([1,'1/'+m,m,1],2),
      'Relative error = '+(1/(m*Math.SQRT2)).toFixed(6)+' · b/q = '+(b/q).toFixed(2)+'. '+(b>=q?'Allowed now, but b/q ≥ 1.':'Rejected. The top right needs '+q+' fractional bits.')]
  }],
  bound: ['Evaluate the rank guarantee', [['Dimension d',2,100,32],['Known rank s of B',1,100,31],['Precision q',1,20,8],['Budget b',0,20,1]],(d,s,q,b)=>{
    if(s>d) return ['Choose s ≤ d.','A matrix cannot have more independent columns than columns.']
    const e=Math.sqrt(1-s/d), value=s*(q-Math.log2(1+e*Math.sqrt(d/s)))/(q+b)
    return ['<strong class="digits">R ≥ '+Math.max(0,Math.ceil(value-1e-10))+'</strong>',
      'Using ε = √(1 − s/d) ≈ '+e.toFixed(3)+' (the minimum possible). Raw bound ≈ '+value.toFixed(4)+'. Round up since rank is integral.']
  }]
}
function mountLab(el) {
  const [title,parameters,draw] = labs[el.dataset.lab]
  el.innerHTML='<header><strong data-kind="'+tr('Interactive')+'">'+tr(title)+'</strong><button>'+tr('Reset')+'</button></header><div class="stage"></div><div class="controls"></div><div class="result" aria-live="polite"></div>'
  const stage=el.querySelector('.stage'), result=el.querySelector('.result')
  if(el.dataset.lab==='entries') {
    const values=[2,5,1,4,0,7]
    const select=i=>{
      const r=Math.floor(i/3)+1, c=i%3+1
      stage.innerHTML=grid(values,3,i,true)+'<div class="readout">'+trLab('Row <b>')+r+'</b> &nbsp; '+trLab('Column <b>')+c+'</b>'+math('a_{'+r+c+'}='+values[i],true)+'</div>'
      result.textContent=trLab('Select any entry. The highlighted row and column meet at ')+values[i]+'.'
    }
    stage.onclick=e=>{
      if(!e.target.matches('button'))return
      const i=Number(e.target.dataset.cell)
      select(i)
      stage.querySelectorAll('button')[i].focus({preventScroll:true})
    }
    el.querySelector('header button').onclick=()=>select(4)
    select(4)
    return
  }
  el.querySelector('.controls').innerHTML=parameters.map(([name,min,max,value,step=1])=>
    '<label>'+tr(name)+'<input type="range" min="'+min+'" max="'+max+'" value="'+value+'" step="'+step+'"><output></output></label>').join('')
  const inputs=[...el.querySelectorAll('input')]
  const update=()=>{
    const [visual,message]=draw(...inputs.map(input=>{
      input.nextElementSibling.textContent=input.value
      return Number(input.value)
    }))
    stage.innerHTML=trLab(visual)
    result.textContent=trLab(message)
  }
  el.oninput=update
  el.querySelector('header button').onclick=()=>{ inputs.forEach(i=>i.value=i.defaultValue); update() }
  update()
}
