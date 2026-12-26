# 11. Research | Testing claims, open questions and reading the manuscript

## Capstone · Audit a claim | capstone | Bài tổng kết · Kiểm tra một lập luận | Guided synthesis

Someone proposes the following shortcut. “I can share eight labels across a 3–4–5 triangle for 15 units per copy. I only need a wire along the longest side. I can make the remaining vertex agree by local processing.” How would you examine that claim?

### Inspect one copy first

Call the third vertex C. A wire between A and B, with C fixed, has flattening rank one across C versus AB. Local maps preserve the upper bound of one across this cut. The desired three-way equality tensor has eight independent rows in that flattening. This rules out the proposed single-term exact construction immediately.

### Then test a stronger version

Suppose there are $n^3$ locally processed summands for $n$ copies. Each costs at most $15n$. Allow integral $Z_n$, take $q_n=n$, and allow $G_n$ divisible by $2^n$ and $L_n$ of relative norm at most $1/n$. Assume all target and decomposition conditions from [the planar theorem](#planar).

The summand count passes because $3\log_2(n)/n\to0$. We may take $b_n=0$. The geometric weight is 18. Choosing $\eta=1$, the stated theorem would eventually require some cost at least $17n$. That contradicts the proposed ceiling. This second conclusion is conditional on the preprint result.

```mermaid
flowchart TD
A[Read the proposed claim] --> B[One exact wire]
A --> C[Many approximate terms]
B --> D[Compare cut ranks]
C --> E[Check all hypotheses]
E --> F[Apply reported bound]
```

:::check
Keep a cost ceiling of 15 per copy. What is the difference between the required 17 and the proposed ceiling per copy?
Subtract the rates, without multiplying by the number of copies.
The gap is two per copy, or $2n$ in total.
2

:::exercise
Build a valid exact construction for the same triangle and compare its cost with 18. Then explain the effect of allowing $8^n$ summands.
Use the two shorter sides and the equality test at their common vertex.
Two wires cost $3(3+4)=21$ per copy. The [three-wire method](#triangle-rate) shares $3n$ bits with $3n/2+o(n)$ bits on each edge. Its total cost is $(3+4+5)(3n/2+o(n))=18n+o(n)$. With $8^n$ terms the basis expansion uses no wires, but $\log_2(8^n)/n=3$ violates the count condition.

### How to continue reading

For linear algebra, revisit [MIT's Linear Algebra course](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) alongside stages 1 and 2. For arithmetic, see [MIT's Introduction to Arithmetic Geometry](https://ocw.mit.edu/courses/18-782-introduction-to-arithmetic-geometry-fall-2013/) after working through stages 6–9.

Read the [December 11 edition](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026) with three columns of notes. Record definitions, statements you can now prove, and results you are taking from the authors. Try rebuilding the three-step proof of stage 10 without looking. When you reach the planar argument, identify precisely which step requires more than a single matrix minor. This course stops at the statement and its consequences. It does not certify the full preprint proof.

## Open questions and extensions | open | Câu hỏi mở và hướng mở rộng | Research

These are investigations for the reader. Check the literature before calling any of them an open research problem. We work out the two-site extension to any prime $p$ below.

### Question 1 · How much do five bits cost?

For a single exact term the [triangle lesson](#triangle-rate) gives a limiting rate of $3/2$. At five bits the three cut inequalities require cost at least $7.5$, and the nine-valued construction costs about $9.51$. How close can you bring these two finite bounds?

:::note A finite experiment
Search for smaller wire dimensions $u,v,w$ satisfying $uv,uw,vw\ge32$ and $uvw<729$. A candidate such as $(6,6,6)$ passes these necessary tests. To prove feasibility, exhibit three local maps and check every output coefficient.

### Question 2: other primes in place of 2

The model uses errors divisible by $2^q$ and denominators $2^b$. Nothing in the [two-site proof](#compare) depends on the prime being 2. We now verify this step by step.

:::theorem Two-site bound for a prime $p$
Let $p$ be a prime. Suppose $I_d=Z+G+L$ where $p^bZ$ has integer entries, $G$ has integer entries divisible by $p^q$ ($q\ge1$), and $\epsilon=\lVert L\rVert_F/\sqrt d<1$. Let $B=Z+G$, $s=\operatorname{rank}B$ and $R=\operatorname{rank}Z$. Then
$$R\ge s\,\frac{q-\log_p\!\left(1+\epsilon\sqrt{d/s}\right)}{q+b},\qquad s\ge(1-\epsilon^2)d.$$

:::proof Following the three steps with $p$ in place of 2
**Step 1** ([loss](#loss)) does not mention the prime: every kernel vector of $B=I_d-L$ satisfies $Lv=v$, so $d-s\le\lVert L\rVert_F^2=\epsilon^2d$.
**Step 2** ([lower](#lower)): choose a nonzero $s\times s$ minor $D$ of $B$ and write $U=p^bZ_*$, $V=p^bG_*$ on the same rows and columns. Both are integral, and every entry of $V$ is divisible by $p^{b+q}$. Scaling the $s$ columns gives $p^{bs}D=\det(U+V)$. If $R\le s$, every term of the column expansion that survives has at least $s-R$ columns from $V$, so $\det(U+V)$ is a nonzero integer divisible by $p^{(b+q)(s-R)}$. Hence $p^{bs}|D|\ge p^{(b+q)(s-R)}$, that is, $|D|\ge p^{qs-(b+q)R}$.
**Step 3** ([compare](#compare)) does not mention the prime: $|D|\le(1+\epsilon\sqrt{d/s})^s$. Taking $\log_p$ of both bounds gives $qs-(b+q)R\le s\log_p(1+\epsilon\sqrt{d/s})$, which rearranges to the stated inequality. If $R>s$, the inequality holds because its right side is at most $s$.

The only change is the base of the logarithm. The [almost-cheat example](#errors) also transfers: with $M=p^q$,

$$\begin{bmatrix}1&1/M\\M&1\end{bmatrix}+\begin{bmatrix}0&0\\-M&0\end{bmatrix}+\begin{bmatrix}0&-1/M\\0&0\end{bmatrix}=I_2,$$

and clearing $1/M$ needs $b\ge q$.

:::note This is a question, not a result
The two-site case transfers. Does the planar statement transfer to $p$-adic errors, and does the cost then involve $\log_p$ or still $\log_2$ of label sizes? The preprint uses powers of two in its model; the course has not checked how its planar argument depends on the prime.

### Question 3: sites in higher dimensions

The weight uses half the perimeter of a convex hull in the plane. Section 2 of the preprint expresses this half-perimeter as a Gaussian average over cuts of the plane by lines; that average is defined for points in any dimension.

:::note This is a question, not a result
For sites in $\mathbb{R}^3$, what is the right weight for a label shared by four or more sites, and does a lower bound of the planar type hold with it? The second exercise shows that for two or three sites nothing new happens, since such sites lie on a line or in a plane.

### Question 4: other norms, and exact versus border approximation

The error $L_n$ is measured in the Frobenius norm. The course uses the Frobenius norm because of the volume estimate in [Measuring an error](#norms).

:::note These are questions, not results
(a) What happens to the two-site proof if $L$ is small in the operator norm or in the maximum-entry norm instead? Step 1 used the identity $\sum_j\lVert Lu_j\rVert^2=\lVert L\rVert_F^2$; another norm needs another way to bound the dimension of the kernel. (b) [Border rank](#border) allows a family $Z(\varepsilon)\to Y$ with $\varepsilon\to0$ and no control on the size of the coefficients. In the ATG model the denominator budget $b_n/q_n\to0$ is exactly what rules out the [almost cheat](#errors). How do border-type constructions interact with the denominator budget?

### Question 5: computational experiments

Small cases can be computed exactly with fractions.

- For $d=2,3,4$, search over integer matrices $Z$ with small entries and rank $R<d$ such that $I_d-Z$ is divisible by $2$ apart from a small error; compare the best $\epsilon$ found with the bound of Question 2.
- Compute the flattening ranks of locally processed wire products on three sites and test the [cut bound](#cutbound) on random examples.
- Repeat both experiments with $p=3$.

:::check
In the theorem for a prime $p$, take $p=3$, $d=s=9$, $\epsilon=0$, $q=2$ and $b=1$. What lower bound does it give for $R$?
The logarithm of one is zero in any base.
$R\ge9\cdot2/(2+1)=6$.
6

:::exercise
Carry out the $p=3$ almost cheat with $q=2$. Write out the three matrices, check the sum, and give the smallest $b$ and the relative error $\epsilon$.
Set $M=9$.
$Z=\begin{bmatrix}1&1/9\\9&1\end{bmatrix}$ has rank one (its first column is 9 times its second), $G=\begin{bmatrix}0&0\\-9&0\end{bmatrix}$ is divisible by $3^2$, and $L=\begin{bmatrix}0&-1/9\\0&0\end{bmatrix}$. Entry by entry the sum is $I_2$. Clearing $1/9$ requires $3^bZ$ integral, so $b\ge2=q$. Then $\lVert L\rVert_F=1/9$ and $\epsilon=1/(9\sqrt2)$.

:::note Notation
$\mathbb{E}X$ is the **expected value** of a random quantity $X$, its average weighted by probability. The lecture on [Gaussian projections](#gaussian) uses it in detail.

:::exercise
Show that for three points $x,y,z$ in $\mathbb{R}^3$, a Gaussian average normalized so that two points get their distance as weight gives half the perimeter of the triangle $xyz$.
For real numbers $\alpha\le\beta\le\gamma$, the range $\gamma-\alpha$ equals half of $|\alpha-\beta|+|\beta-\gamma|+|\alpha-\gamma|$. Apply this to the projections $g\cdot x$, $g\cdot y$, $g\cdot z$.
For any vector $g$, the range of the three projections equals $\tfrac12(|g\cdot(x-y)|+|g\cdot(y-z)|+|g\cdot(x-z)|)$, since $(\beta-\alpha)+(\gamma-\beta)+(\gamma-\alpha)=2(\gamma-\alpha)$. For a standard Gaussian $g$ in $\mathbb{R}^3$, $g\cdot u$ is a normal variable with standard deviation $\lVert u\rVert$, so $\mathbb{E}|g\cdot u|=c\lVert u\rVert$ for one constant $c$ independent of dimension. With the normalization that two points get weight equal to their distance (average range divided by $c$), three points get $\tfrac12(\lVert x-y\rVert+\lVert y-z\rVert+\lVert x-z\rVert)$, half the perimeter.

### Summary

- The exact single-term triangle rate is $3/2$. The general lower bound for sums with errors is reported in the preprint.
- The two-site proof works verbatim for any prime $p$, with $\log_p$ in place of $\log_2$; this is verified above.
- Higher-dimensional sites, other error norms and border-type approximations are questions, not results.
- Exact computations with fractions are a practical way to test small cases.

The next lecture turns these questions into a plan for reading the preprint itself.

## How to read the manuscript | reading | Cách đọc bản thảo | Research

This lecture is a reading plan for the preprint *Arithmetic tensor geometry* ([source folder](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026), [paper.pdf](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)). It gives a note-taking method, a checklist that maps each ingredient of the paper to the lecture that prepares it, a procedure for testing a claim with small cases and code, and a list of textbooks. It continues the [open questions](#open) and the advice at the end of the [capstone](#capstone).

### Know what you are reading

:::note The document
The PDF's title page reads "Arithmetic tensor geometry", lists the author as OpenAI, and is dated December 9, 2026; the folder name says December 11, 2026. It is a preprint: it has not been peer reviewed. The introduction's outline divides the paper into Section 2 (a rank bound for a single flattening), Part I (spectral functionals that add correctly over sums), Part II (the comparison with both errors, Sections 6–8), Part III (a construction by induction on dimension, Sections 9–15) and Part IV (field traces and applications, Sections 16–17), followed by appendices.

:::claim What the paper says it proves
The abstract states a lower bound $nw(Y)-o(n)$ on the largest cost of a summand, the triangle bound $3n/2-o(n)$, and applications to simultaneous approximation at archimedean places and at places above a fixed prime.

Use the [Wikipedia overview](https://en.wikipedia.org/wiki/Arithmetic_tensor_geometry) to locate vocabulary and related work. For a claim about an application, identify the specific manuscript, version, theorem and hypotheses. A result about shared labels alone does not settle those applications.

### Three-column notes

:::definition Three-column notes
For each section, keep one page with three columns: **Definitions** (every new term and symbol, written in your own words with one small example), **Statements you can prove** (with the course lecture that prepares the proof), and **Statements taken on trust** (with the reason: a citation, a long proof you have not finished, or a step you do not yet understand).

A worked row for Section 2 of the paper:

| Definitions | Statements you can prove | Statements taken on trust |
|---|---|---|
| Cut, flattening, rank $r$ of a product of shared indices across a cut | Theorem 2.1 via [block selection](#onecut) | Theorem 1.1 for compatible planar systems |
| Normalized mean width | The [projection argument](#geometry) for convex polygons | Existence of spectral systems realizing this geometry |

Move a statement from the third column to the second only when you have written a proof yourself.

### Checklist: ingredients and the lectures that prepare them

| Ingredient in the paper | Prepared by |
|---|---|
| Matrices, rank, kernel, minors | [rank](#rank), [minors](#minors) |
| Frobenius norm and the volume (Hadamard-type) bound | [norms](#norms) |
| Tensor products, flattening, cut rank | [tensor](#tensor), [flatten](#flatten), [cutbound](#cutbound) |
| Local maps (tensor restriction) | [wires](#wires), [restriction](#restriction) |
| Shared indices, wires, weighted wire length, half-perimeter weight | [wires](#wires), [geometry](#geometry) |
| Dyadic denominators and errors divisible by $2^q$ | [valuation](#valuation), [padics](#padics), [errors](#errors) |
| Rank bound with two errors (Theorem 2.1) | [loss](#loss), [lower](#lower), [compare](#compare), [fixed cut](#onecut) |
| Why different cuts can have different dominant terms | [cuts](#cuts) |
| The reported planar bound (Corollary 1.2) | [planar](#planar) |
| Field traces, embeddings, places | [trace](#trace), [places](#places), [heights](#heights) |
| Border-type limits versus bounded denominators | [border](#border), [errors](#errors) |
| Spectral points and the sum rule | [spectral points](#spectral). The full construction and stability proof remain beyond this course. |

### Verify a claim: small cases and code

A claim about all $n$ can be tested at $n=1,2,3$. A procedure:

1. Write the claim with every quantifier explicit.
2. Choose the smallest case that is not trivial.
3. Compute it exactly with fractions, never with floating point when divisibility matters.
4. If the case agrees, try to break the claim by changing one hypothesis at a time.

The following program checks two statements from the course. It needs only the Python standard library.

```python
# Exact checks with fractions (standard library only).
from fractions import Fraction as F
from itertools import product

def rank(rows):
    """Rank of a matrix given as a list of rows, by exact Gaussian elimination."""
    m = [[F(x) for x in row] for row in rows]
    r = 0
    for c in range(len(m[0]) if m else 0):
        p = next((i for i in range(r, len(m)) if m[i][c] != 0), None)
        if p is None:
            continue
        m[r], m[p] = m[p], m[r]
        for i in range(len(m)):
            if i != r and m[i][c] != 0:
                f = m[i][c] / m[r][c]
                m[i] = [a - f * b for a, b in zip(m[i], m[r])]
        r += 1
    return r

# 1. The 2x2 "almost cheat" Z + G + L = I_2 with M = 2^q.
# Prints True for q = 1..6, with ||L||_F = 1/2, 1/4, ..., 1/64.
for q in range(1, 7):
    M = 2 ** q
    Z = [[F(1), F(1, M)], [F(M), F(1)]]
    G = [[0, 0], [-M, 0]]
    L = [[0, F(-1, M)], [0, 0]]
    S = [[Z[i][j] + G[i][j] + L[i][j] for j in range(2)] for i in range(2)]
    ok = S == [[1, 0], [0, 1]] and rank(Z) == 1 and all(g % M == 0 for row in G for g in row)
    print(f"q={q}: identity holds and rank(Z)=1: {ok}; ||L||_F = 1/{M}")

# 2. Flattening ranks of the three-site equality tensor T[a][b][c] = 1 iff a = b = c.
# Prints d d d for d = 2, 3, 4.
for d in (2, 3, 4):
    T = {(a, b, c): int(a == b == c) for a, b, c in product(range(d), repeat=3)}
    A_BC = [[T[a, b, c] for b in range(d) for c in range(d)] for a in range(d)]
    B_AC = [[T[a, b, c] for a in range(d) for c in range(d)] for b in range(d)]
    C_AB = [[T[a, b, c] for a in range(d) for b in range(d)] for c in range(d)]
    print(f"d={d}: ranks across A|BC, B|AC, C|AB =", rank(A_BC), rank(B_AC), rank(C_AB))
```

The first part confirms the [errors](#errors) identity and that $Z$ has rank one. The second confirms that every cut of the three-site equality tensor of size $d$ has rank $d$, the same as a single wire of size $d$. Cut ranks alone cannot see the extra half-perimeter, which is why the [cuts lecture](#cuts) and the paper need more than flattenings.

### Textbooks

- Gilbert Strang, *Introduction to Linear Algebra*: stages 1–2, computational view.
- Sheldon Axler, *Linear Algebra Done Right*: stages 1–2, proofs without determinants first.
- J. M. Landsberg, *Tensors: Geometry and Applications*: stages 3–4, tensor rank, border rank, flattenings.
- Peter Bürgisser, Michael Clausen and M. Amin Shokrollahi, *Algebraic Complexity Theory*: tensor rank and matrix multiplication.
- David S. Dummit and Richard M. Foote, *Abstract Algebra*: groups, rings, fields and modules (stage 6).
- Kenneth Ireland and Michael Rosen, *A Classical Introduction to Modern Number Theory*: stage 7.
- Fernando Q. Gouvêa, *p-adic Numbers: An Introduction*: stage 8.
- Jean-Pierre Serre, *A Course in Arithmetic*: $p$-adic fields and the Hasse–Minkowski theorem (stage 9).
- Joseph H. Silverman and John Tate, *Rational Points on Elliptic Curves*: rational points and heights (stage 9 and beyond).
- David Cox, John Little and Donal O'Shea, *Ideals, Varieties, and Algorithms*: affine and projective varieties (stage 9).
- Jürgen Neukirch, *Algebraic Number Theory*: number fields, places and completions.

:::check
In the program's output, what is the rank of the flattening A|BC of the three-site equality tensor with $d=3$?
Each row $a$ has a single 1, in column $(a,a)$.
The three rows are nonzero with disjoint supports, so the rank is 3.
3

:::exercise
Place the statement "for the unit equilateral triangle, $n$ shared bits need cost at least $3n/2-o(n)$ in some summand" in your three-column notes, and give the course lectures relevant to it.
Ask whether the course proves it or reports it.
The general two-error claim belongs in the third column. See [geometry](#geometry) for the weight $3n/2$ and [spectral points](#spectral) for the deduction from Theorem 1.1. The [single-term exact result](#triangle-rate) belongs in the second column.

:::exercise
The paper's introduction describes a tensor on three sites, $U=\sum_{j=2}^{d}(e_1\otimes e_j\otimes e_j+e_j\otimes e_1\otimes e_j+e_j\otimes e_j\otimes e_1)$, and states that it has rank $d$ across every cut. Adapt the program to check this for $d=3$ and $d=4$ (indices $0,\dots,d-1$ in code).
Build `T` as a dictionary of zeros and add 1 at $(0,j,j)$, $(j,0,j)$ and $(j,j,0)$ for $j=1,\dots,d-1$.
Replace the definition of `T` by `T = {k: 0 for k in product(range(d), repeat=3)}` followed by a loop over `j in range(1, d)` adding 1 to `T[0, j, j]`, `T[j, 0, j]` and `T[j, j, 0]`, and loop over `d in (3, 4)`. The program prints ranks 3 3 3 and 4 4 4. By hand for A|BC: row 0 has ones at columns $(j,j)$, and row $j\ge1$ has ones at $(0,j)$ and $(j,0)$; these supports are disjoint and nonempty, so the rank is $d$. The statement checks out for these cases.

### Summary

- The preprint is unreviewed; read it with three columns: definitions, statements you can prove, statements taken on trust.
- Distinguish the elementary sum rule from the construction and stability of the planar systems.
- Test claims on the smallest nontrivial cases with exact arithmetic before trusting or extending them.
- The program verifies the almost-cheat identity and that every cut of the three-site equality tensor has rank $d$.
### Choose an advanced branch

For geometry and complexity, begin with [support functions](#support) and [tensor semirings](#semiring). For arithmetic, start with [adeles](#adeles) and [transcendence degree](#trdeg). The [applications](#omega) revisit the three-column method on four separate manuscripts.
