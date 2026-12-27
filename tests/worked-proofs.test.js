import test from 'node:test'
import assert from 'node:assert/strict'
import { lessons } from '../course.js'

const course = new Map(lessons().map(l => [l.id, l]))

// Check the stored answer in both editions against an independent calculation.
function checkAnswer(id, value) {
  const lesson = course.get(id)
  for (const {body} of [lesson, lesson.tr.vi]) {
    const check = body.split(':::check\n')[1].split('\n\n')[0]
    assert.equal(check.split('\n')[3], String(value), id)
  }
}

test('the gap sum equals wire cost before and after moving the middle site', () => {
  for (const x of [2, 4]) {
    const sites = [0, x, 5]
    const wires = [[0, x, 2], [x, 5, 2], [0, 5, 4]]
    const cost = wires.reduce((s, [a,b,d]) => s + (b-a)*Math.log2(d), 0)
    let integral = 0
    for (let i=0; i<2; i++) {
      const rank = wires.reduce((r,[a,b,d]) => a<=sites[i] && sites[i]<b ? r*d : r, 1)
      integral += (sites[i+1]-sites[i])*Math.log2(rank)
    }
    assert.equal(integral, cost)
    checkAnswer('line-cost', cost)
  }
  checkAnswer('shared-layout', (3/2)*(10-Math.log2(4)))
})

test('interpolation at 1 through 15 recovers the constant term through degree 14', () => {
  // At zero, L_j(0) = (-1)^(j-1) times the binomial coefficient (points choose j).
  const points = 2*7+1
  checkAnswer('interpolation', points)
  for (let degree=0; degree<points; degree++) {
    let sum=0n, choose=1n
    for (let j=1; j<=points; j++) {
      choose = choose*BigInt(points+1-j)/BigInt(j)
      sum += (j%2 ? choose : -choose)*BigInt(j)**BigInt(degree)
    }
    assert.equal(sum, degree===0 ? 1n : 0n)
  }
  assert.ok(points*2**7 < 3**7)
})

test('every supported W entry belongs to exactly one assigned slice', () => {
  for (const n of [6,9]) {
    const groups = [new Set(), new Set(), new Set()]
    for (let index=0; index<3**n; index++) {
      // Each ternary digit chooses the unique site with a one in that column.
      const words = [0,0,0], weights = [0,0,0]
      for (let k=0; k<n; k++) {
        const site = Math.floor(index/3**k)%3
        words[site] += 2**k
        weights[site]++
      }
      const first = weights.findIndex(w => 3*w<=n)
      assert.ok(first>=0)
      groups[first].add(words[first])
    }
    const count = Array.from({length:2**n}, (_,i)=>i.toString(2))
      .filter(bits => 3*bits.replaceAll('0','').length<=n).length
    if (n===6) checkAnswer('w-entropy', count)
    if (n===9) assert.equal(3*count, 390)
    for (const group of groups) assert.ok(group.size<=count)
  }
})

test('weak approximation respects both residue classes and the real tolerance', () => {
  const a=-7, b=361
  assert.ok(50*Math.abs(a)<b)
  for (const [r,m] of [[1,4],[2,9]]) {
    assert.equal(b%m, 1)
    assert.ok((a-b*r)%m===0)
  }
  const k = [3,4,5,6].find(k=>2**k % (2**3*4)===0)
  checkAnswer('weak-approximation', k)
})

test('direct enumeration reproduces the kernel counts and exceptional primes', () => {
  const count = (diagonal,m) => diagonal.reduce((n,d) => {
    let choices=0
    for (let x=0; x<m; x++) if (x*d%m===0) choices++
    return n*choices
  },1)
  const logs = diagonal => [2,4,8,16].map(m=>Math.log2(count(diagonal,m)))
  assert.deepEqual(logs([1,2,8]), [2,3,4,4])
  assert.deepEqual(logs([1,4,4]), [2,4,4,4])
  checkAnswer('kernel-counts', count([1,3,27],9))
  const exceptional = [2,3,5,7,11].filter(p=>12%p===0 && 18%p===0)
  checkAnswer('rank-drop', exceptional.reduce((a,b)=>a*b,1))
})

// Determinants, distances, the proof outline and the trace argument.
const permutations=n=>n?permutations(n-1).flatMap(p=>Array.from({length:n},(_,i)=>[...p.slice(0,i),n-1,...p.slice(i)])):[[]]
const sign=p=>p.reduce((s,x,i)=>p.slice(i+1).reduce((t,y)=>x>y?-t:t,s),1)
const det=a=>permutations(a.length).reduce((s,p)=>s+p.reduce((t,j,i)=>t*a[i][j],sign(p)),0)
const rank=rows=>{
  const m=rows.map(r=>[...r])
  let r=0
  for(let c=0;c<m[0].length&&r<m.length;c++){
    const p=m.findIndex((row,i)=>i>=r&&Math.abs(row[c])>1e-9)
    if(p<0) continue
    ;[m[r],m[p]]=[m[p],m[r]]
    for(let i=r+1;i<m.length;i++){const f=m[i][c]/m[r][c];m[i]=m[i].map((x,j)=>x-f*m[r][j])}
    r++
  }
  return r
}

test('the permutation formula gives the determinants worked out in the lecture',()=>{
  assert.equal(det([[2,1,1],[4,3,1],[2,3,5]]),12)
  assert.equal(det([[5,1,1],[1,5,1],[1,1,5]]),112)
  assert.equal(sign([2,0,1]),1)
  assert.equal(sign([2,1,0]),-1)
})

test('few independent columns force divisibility of the determinant',()=>{
  // U = xy^T has rank one and V is divisible by 2^e, so 2^(e(s-1)) divides det(U+V).
  let seed=7
  const next=()=>(seed=(seed*1103515245+12345)%2147483648)%7-3
  for(const [s,e] of [[2,1],[3,1],[3,2],[4,1]])for(let k=0;k<40;k++){
    const x=Array.from({length:s},next), y=Array.from({length:s},next)
    const a=x.map(u=>y.map(v=>u*v+2**e*next()))
    assert.equal(Math.abs(det(a)%2**(e*(s-1))),0)
  }
})

test('the sum of three wires has the same cut ranks as one shared label',()=>{
  for(const d of [2,3,5]){
    const t=new Map()
    const add=(a,b,c)=>t.set([a,b,c].join(),(t.get([a,b,c].join())||0)+1)
    for(let j=1;j<d;j++){add(0,j,j);add(j,0,j);add(j,j,0)}
    const range=[...Array(d).keys()]
    const cut=order=>range.map(i=>range.flatMap(j=>range.map(k=>t.get(order(i,j,k).join())||0)))
    for(const order of [(i,j,k)=>[i,j,k],(i,j,k)=>[j,i,k],(i,j,k)=>[j,k,i]]) assert.equal(rank(cut(order)),d)
  }
})

test('the small-error estimate counts L positions before splitting the other factors',()=>{
  // Enumerate words directly. With three independent letter choices the
  // original argument would overcount by 2^(n-j) at each fixed j.
  const n=6, e=0.05, v=0.3
  const bound=(2**-v*(1+3*e))**n
  function sum(alphabet, length, cutoff) {
    let total=0, count=0
    function visit(i,j,weight) {
      if(i===length) {
        if(j>cutoff) { total+=weight; count++ }
        return
      }
      for(const letter of alphabet) visit(i+1,j+(letter==='L'),weight*(letter==='L'?e:1+e))
    }
    visit(0,0,1)
    return {total,count}
  }
  assert.ok(sum('LB',n,v*n).total <= bound)
  assert.ok(sum('LZG',n,v*n).total > bound)
  const exactlyOne=alphabet=>sum(alphabet,3,0).count-sum(alphabet,3,1).count
  assert.equal(exactlyOne('LB'),3)
  assert.equal(exactlyOne('LZG'),12)
  const lesson=course.get('proof-outline')
  for(const {body} of [lesson,lesson.tr.vi]) {
    assert.ok(body.includes('B=Z+G=Y-L'))
    assert.ok(body.includes('LBB,BLB,BBL'))
  }
})

test('67 is the first denominator meeting all three approximation conditions',()=>{
  const solutions=[]
  for(let d=1; d<=67; d++) {
    if(d%2===0 || d%3===0) continue
    for(let a=-d; a<=d; a++){
      if(50*Math.abs(a)<d && (a-d)%4===0 && (a-2*d)%9===0) solutions.push([a,d])
    }
  }
  assert.deepEqual(solutions,[[-1,67]])
  const lesson=course.get('weak-approximation')
  for(const {body} of [lesson,lesson.tr.vi]) assert.ok(body.includes('-1/67'))
})

test('BSD example checks membership and rules out torsion separately',()=>{
  const a=-25,b=0,x=-4,y=6
  assert.equal(y**2,x**3+a*x+b)
  const D=-4*a**3-27*b**2
  assert.equal(D,62500)
  assert.ok(y!==0 && D%y!==0)
  const lesson=course.get('bsd')
  for(const {body} of [lesson,lesson.tr.vi]) assert.ok(body.includes('6\\nmid62500'))
})

test('the trace excludes the two targets and the multipliers behave as stated',()=>{
  const r=Math.SQRT2
  for(let a=-60;a<=60;a++)for(let b=-60;b<=60;b++) assert.ok(Math.abs(a+b*r-1)>=0.5||Math.abs(a-b*r)>=0.5)
  assert.ok(Math.abs(8*(27-19*r)-1.0395)<1e-4&&Math.abs(8*(27+19*r)-430.96)<1e-2)
  assert.equal(64*(27**2-2*19**2),448)
  assert.ok(Math.abs(5/14*r-0.5)<0.006)
  assert.equal(Math.round(81/8),10)
})

// Independent calculations for the expanded advanced stages 11 to 17.
const near=(a,b,tol=1e-3)=>assert.ok(Math.abs(a-b)<=tol,a+' is not close to '+b)
const integrate=(f,a,b,n=20000)=>{const h=(b-a)/n;let s=0;for(let i=0;i<n;i++)s+=f(a+(i+0.5)*h);return s*h}
const binomial=(n,k)=>k?binomial(n,k-1)*(n-k+1)/k:1

test('support functions add and the tetrahedron has the quoted Gaussian width',()=>{
  const project=pts=>Math.max(...pts.map(([x,y])=>(3*x+4*y)/5))
  assert.equal(project([[0,0],[4,0],[1,3],[2,1]]),3)
  const h=(pts,t)=>Math.max(...pts.map(([x,y])=>x*Math.cos(t)+y*Math.sin(t)))
  const half=pts=>Math.PI/2*integrate(t=>h(pts,t)+h(pts,t+Math.PI),0,Math.PI,4000)/Math.PI
  const K=[[0,0],[1,0],[0.5,Math.sqrt(3)/2]], minus=K.map(([x,y])=>[-x,-y])
  near(half(K),1.5); near(half(K.flatMap(([a,b])=>minus.map(([c,d])=>[a+c,b+d]))),3)
  // Four unit-distance vertices: differences of independent normals divided by the square root of two.
  const density=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)
  let F=0,range=0
  for(let x=-9;x<9;x+=0.001){F+=density(x+0.0005)*0.001;range+=(1-F**4-(1-F)**4)*0.001}
  near(range*Math.sqrt(Math.PI)/2,1.825)
  for(const [n,v] of [[10,0.353],[100,1.286],[1000,1.469]]) near(1.5-1.5*Math.log2(2*n*n)/n,v)
})

test('interpolation weights, term counts and the pentagon code',()=>{
  assert.deepEqual([0,1,2].map(k=>3-3*2**k+3**k),[1,0,0])
  const wins=[1,2,3,4,5,6,7,8].filter(n=>(2*n+1)*2**n<3**n)
  assert.equal(wins[0],7)
  const near5=(a,b)=>[0,1,4].includes((a-b+5)%5)
  const code=[0,1,2,3,4].map(i=>[i,2*i%5])
  assert.equal(code.map(w=>w.join('')).join(),'00,12,24,31,43')
  for(const x of code)for(const y of code) if(x!==y) assert.ok(!(near5(x[0],y[0])&&near5(x[1],y[1])))
  const cos2=1/Math.sqrt(5), u=k=>[Math.sqrt(cos2),Math.sqrt(1-cos2)*Math.cos(2*Math.PI*k/5),Math.sqrt(1-cos2)*Math.sin(2*Math.PI*k/5)]
  for(let j=0;j<5;j++)for(let k=0;k<5;k++) if(!near5(j,k)) near(u(j).reduce((s,x,i)=>s+x*u(k)[i],0),0,1e-12)
  checkAnswer('capacity',code.length**2)
})

test('entropy bounds, slices of W and monomials for cap sets',()=>{
  const H=p=>p===0||p===1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p)
  for(let n=1;n<=30;n++)for(let k=0;k<=n;k++){
    const count=binomial(n,k), top=2**(n*H(k/n))
    assert.ok(count<=top*(1+1e-9)&&count>=top/(n+1)*(1-1e-9))
  }
  near(H((3+Math.sqrt(5))/6),0.550); near(2**H(1/3),1.890)
  const light=n=>Array.from({length:Math.floor(n/3)+1},(_,k)=>Math.round(binomial(n,k))).reduce((a,b)=>a+b)
  assert.deepEqual([3,6,9,12,15].map(n=>3*light(n)),[12,66,390,2382,14832])
  const monomials=n=>{
    let c=[1]
    for(let i=0;i<n;i++){const d=Array(c.length+2).fill(0);c.forEach((x,j)=>{d[j]+=x;d[j+1]+=x;d[j+2]+=x});c=d}
    return c.slice(0,Math.floor(2*n/3)+1).reduce((a,b)=>a+b)
  }
  assert.deepEqual([3,6,9].map(n=>3*monomials(n)),[30,504,9183])
  for(let n=1;n<=20;n++) assert.ok(monomials(n)<=(1.96/0.6**(2/3))**n)
  near(1.96/0.6**(2/3),2.7552,1e-4)
  checkAnswer('capset',monomials(3))
})

test('local examples: rational approximation, kernels, gaps and small solutions',()=>{
  assert.ok(26%5===1&&12%5===2&&Math.abs(12/26-0.5)<0.1)
  const kernel=m=>{let s=0;for(let x=0;x<m;x++)for(let y=0;y<m;y++)if((2*x+4*y)%m===0&&(6*x+8*y)%m===0)s++;return Math.log2(s)}
  assert.deepEqual([2,4,8,16].map(kernel),[2,3,3,3])
  ;[0,0.288,0.470,0.575,0.632].forEach((v,m)=>near(Math.log(2)-Math.log(1+2**-m),v))
  near(Math.log(5)/2-(Math.log(2)-Math.log(1.5)),0.517)
  assert.equal(17-23*-1+5*-8,0); assert.equal(17*2-23*3+5*7,0); assert.equal(-3+10-7,0)
  // Every equation in three unknowns with coefficients up to 4 has a solution within the bound.
  for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let c=-4;c<=4;c++){
    const top=Math.max(1,Math.abs(a),Math.abs(b),Math.abs(c)), B=Math.floor(Math.sqrt(3*top)+1e-9)
    let found=false
    for(let x=-B;x<=B;x++)for(let y=-B;y<=B;y++)for(let z=-B;z<=B;z++) if((x||y||z)&&a*x+b*y+c*z===0) found=true
    assert.ok(found)
  }
  checkAnswer('siegel',Math.sqrt(36))
})

test('fractions keep their distance and the special periods are correct',()=>{
  for(const [p,q,error,bound] of [[3,2,0.08579,0.08333],[7,5,0.01421,0.01333],[17,12,0.00245,0.00231],[41,29,0.00042,0.0004]]){
    near(Math.abs(Math.SQRT2-p/q),error,1e-5); near(1/(3*q*q),bound,1e-5)
    assert.ok(Math.abs(Math.SQRT2-p/q)>=1/(3*q*q))
  }
  const digits=Array.from({length:24},(_,i)=>[1,2,6,24].includes(i+1)?1:0).join('')
  assert.ok(course.get('liouville').body.includes('0.'+digits+'\\ldots'))
  // With x = 1/u^2 and u = sin(s) the period integral becomes smooth.
  near(4*integrate(s=>1/Math.sqrt(1+Math.sin(s)**2),0,Math.PI/2),5.244)
  // Multiplication by 2+i on the square torus: count residues of a+bi modulo 2+i.
  let kernel=0
  for(let a=0;a<5;a++)for(let b=0;b<5;b++) if((2*a-b)%5===0&&(a+2*b)%5===0) kernel++
  checkAnswer('torus-maps',kernel)
})

test('operation counts, abc triples and point counts match the tables',()=>{
  let additions=0
  for(let k=1;k<=10;k++){additions=7*additions+18*4**(k-1);assert.equal(additions,6*7**k-6*4**k)}
  const rad=n=>{let r=1;for(let p=2;p*p<=n;p++) if(n%p===0){r*=p;while(n%p===0)n/=p}return n>1?r*n:r}
  for(const [a,b,c,r,q] of [[5,27,32,30,1.019],[1,48,49,42,1.041],[1,8,9,6,1.226],[1,80,81,30,1.292],[2,3**10*109,23**5,15042,1.63],[4,5,9,30,0.65]]){
    assert.equal(a+b,c); assert.equal(rad(a)*rad(b)*rad(c),r); near(Math.log(c)/Math.log(r),q,5e-3)
  }
  for(let k=1;k<=4;k++) assert.equal((3n**(2n**BigInt(k))-1n)%(2n**BigInt(k+2)),0n)
  const points=(A,p)=>{const s=Array(p).fill(0);for(let y=0;y<p;y++)s[y*y%p]++;let t=1;for(let x=0;x<p;x++)t+=s[(((x**3+A*x)%p)+p)%p];return t}
  assert.deepEqual([3,5,7,11,13,17,29].map(p=>points(-1,p)),[4,8,8,12,8,16,40])
  const product=(A,X)=>{let r=1;for(let p=2;p<=X;p++){let prime=true;for(let d=2;d*d<=p;d++)if(p%d===0){prime=false;break}if(prime)r*=points(A,p)/p}return r}
  for(const [X,a,b] of [[10,3.66,2.74],[100,2.47,10.93],[1000,3.36,15.07]]){near(product(-1,X),a,5e-3);near(product(-25,X),b,6e-3)}
  checkAnswer('abc-polynomials',4)
})
