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
