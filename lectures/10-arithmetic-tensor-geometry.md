# 10. Arithmetic tensor geometry | The ATG model, an elementary two-site proof and the planar statement

## What arithmetic tensor geometry asks | atgintro | Hình học tensor số học đặt ra câu hỏi gì | Model definitions

This lecture is a map of stage 10. It states the model studied in the preprint *Arithmetic tensor geometry* ([source folder](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026)), names each ingredient, and says which earlier lecture prepared it. It also sorts every statement in the stage into three kinds: proved in this course, definitions taken from the preprint, and preprint claims not verified here. The arithmetic mechanism is the one from the [heights lecture](#heights): a nonzero integer divisible by $2^q$ has absolute value at least $2^q$.

### The target: shared labels at sites in the plane

:::definition Sites, shared labels and the target tensor
Fix a finite set $S$ of points (**sites**) in the plane. A **shared label** of size $d$ on a subset $I\subseteq S$ is the tensor $D_I(d)=\sum_{j=1}^d\bigotimes_{x\in I}e_j$: every site in $I$ carries the same index $j$. When $|I|=2$ it is a **wire**, and its coefficient array is the identity matrix $I_d$ ([wires lecture](#wires)). The **target** $Y$ is a tensor product of independent shared labels, grouped by site.

For two sites a unit apart, a single label of size $d$ is the identity matrix $I_d$. For three sites, a single label is the three-site equality tensor, whose entry at $(a,b,c)$ is 1 when $a=b=c$ and 0 otherwise.

### The approximation: $Y = Z + G + L$

The model asks how cheaply $Y^{\otimes n}$ ($n$ independent copies, [tensor product](#tensor)) can be approximated. An approximation is a decomposition

$$Y^{\otimes n}=Z_n+G_n+L_n$$

with three parts, each with its own job ([errors lecture](#errors)):

| Part | Requirement | Measured at |
|---|---|---|
| $Z_n$ | a sum of $m_n$ cheap terms; $2^{b_n}Z_n$ has integer entries | cost (geometry) |
| $G_n$ | integer entries, all divisible by $2^{q_n}$ | the place 2 |
| $L_n$ | small relative Frobenius norm $\lVert L_n\rVert_F/\lVert Y\rVert_F^n$ | the place $\infty$ |

Each term of $Z_n$ is a product of wires between pairs of sites, followed by a separate linear map at each site ([local maps](#wires)). The asymptotic conditions in the [planar lecture](#planar) are

$$\frac{b_n}{q_n}\to0,\qquad\frac{\lVert L_n\rVert_F}{\lVert Y\rVert_F^n}\to0,\qquad\frac{\log_2 m_n}{n}\to0.$$

The arithmetic error $G_n$ is small 2-adically and may be huge on the real line. The ordinary error $L_n$ is small on the real line and may be large 2-adically. This is the "small at some places, large at others" situation from the heights lecture.

### The cost: geometry

:::definition Cost of a term and weight of a label (from the preprint)
A wire of size $r$ between two sites at distance $\ell$ costs $\ell\log_2 r$. The cost of a product of wires is the sum of these costs; the cost $C_n$ of $Z_n$ is the **largest** cost among its $m_n$ terms. A shared label of size $d$ on $I$ has **weight** $w=\tfrac12\operatorname{perimeter}(\operatorname{hull}(I))\log_2 d$, and the weight $w(Y)$ of a product adds over its labels ([geometry lecture](#geometry)).

For a wire the half-perimeter of the segment is its length, so a wire's weight equals its cost. For three sites at the vertices of a unit equilateral triangle, a label of $2^n$ values has weight $\tfrac32n$, while the exact construction with [two wires](#wires) costs $2n$.

### What is proved and what is reported

:::claim Main theorem of the preprint
The preprint's abstract states that under the conditions above, some wire product in $Z_n$ costs at least $nw(Y)-o(n)$; for $n$ bits shared at the vertices of a unit equilateral triangle this gives at least $3n/2-o(n)$. The abstract also states that the bound is applied to simultaneous approximation at archimedean places and at places above a fixed prime ([paper.pdf](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf), abstract and Corollary 1.2). This course does not verify these statements.

:::claim Single-cut rank bound in the preprint
Section 2 of the paper states a rank bound for one flattening (Theorem 2.1) with the same structure as the course's three-step proof: a minor that is divisible by a power of 2 is bounded below, and the same minor is bounded above using the Frobenius norm. The course proves the two-site case directly in [loss](#loss), [lower](#lower) and [compare](#compare).

| Proved in this course | Definitions from the preprint | Preprint claims not verified here |
|---|---|---|
| Two-site rank bound: [loss](#loss), [lower](#lower), [compare](#compare) | Hull weight $\tfrac12\operatorname{perimeter}\cdot\log_2 d$ ([geometry](#geometry)) | Planar lower bound $nw(Y)-o(n)$ ([planar](#planar)) |
| The rank-one "almost cheat" and its denominator cost ([errors](#errors)) | Cost of a term: sum of length times $\log_2$ size; $C_n$ is the maximum over terms | The triangle bound $3n/2-o(n)$ |
| Cut ranks do not add over terms ([cuts](#cuts)) | The three asymptotic conditions on $b_n/q_n$, $L_n$, $m_n$ | Applications to approximation at several places |

```mermaid
flowchart LR
S1["Stages 1-2: rank, minors, norms"] --> P["Two-site proof"]
S3["Stages 3-4: tensors, flattening"] --> M["ATG model"]
S5["Stage 5: wires, local maps"] --> M
S6["Stage 6: divisibility"] --> P
S7["Stage 7: 2-adic size"] --> P
S8["Stage 8: places, heights"] --> M
P --> M
M --> C["Reported planar theorem"]
```

:::check
A 4-valued label is shared by two sites at distance 3. What is its weight?
For two sites the half-perimeter is the distance.
The weight is $3\cdot\log_2 4=3\cdot2=6$.
6

:::exercise
A target on a unit equilateral triangle with vertices A, B, C is the product of a binary wire between A and B and a 4-valued label shared by A, B and C. Compute $w(Y)$ and $w(Y^{\otimes n})$.
Weights add over independent labels; the triangle has perimeter 3.
The wire contributes $1\cdot\log_2 2=1$. The triangle label contributes $\tfrac32\cdot\log_2 4=3$. So $w(Y)=4$ and $w(Y^{\otimes n})=4n$.

:::exercise
Show that the course proves the planar statement in the two-site case: two sites a unit apart, $Y=I_2$, so $Y^{\otimes n}=I_{2^n}$ and $w(Y)=1$.
A product of wires of sizes $r_1,\dots,r_k$ between the two sites is an identity matrix of size $\prod r_i$, and local maps do not raise rank.
A term whose wires have sizes $r_1,\dots,r_k$ costs $\sum\log_2r_i$, and its rank is at most $\prod r_i=2^{\text{cost}}\le2^{C_n}$. Rank is subadditive, so $\operatorname{rank}Z_n\le m_n2^{C_n}$. The [compare lecture](#compare) shows $\operatorname{rank}Z_n/2^n\to1$ under the stated conditions, so $\log_2\operatorname{rank}Z_n=n+o(1)$ for large $n$. Hence $C_n\ge n+o(1)-\log_2m_n=n-o(n)=nw(Y)-o(n)$.

### Summary

- The target $Y$ is a product of shared labels at sites in the plane; we study $n$ copies $Y^{\otimes n}$.
- An approximation $Y^{\otimes n}=Z_n+G_n+L_n$ has a cheap part, an error divisible by $2^{q_n}$, and an error small in Frobenius norm.
- Cost is geometric: length times $\log_2$ size per wire, maximized over terms; weight uses half the perimeter of a convex hull.
- The two-site case is proved in this course; the planar theorem and its applications are preprint claims.

The next lecture starts the two-site proof with the decomposition $I=Z+G+L$ for a single matrix.

## Two errors, one identity | errors | Hai loại sai số, một ma trận đơn vị | Worked model

Suppose we want to reproduce a shared label using a matrix of small rank. If we tolerate ordinary measurement noise and also ignore multiples of a large power of two, can we get away with rank one?

### Assign a job to each letter

$$I_d=Z+G+L.$$

Our candidate is $Z$. We require $2^b Z$ to have integer entries. Such entries of $Z$ are **dyadic rationals**, fractions with power-of-two denominators. The nonnegative integer $b$ limits the number of binary fractional places.

The arithmetic error $G$ has integer entries divisible by $2^q$, with integer $q\ge1$. Each has 2-adic absolute value at most $2^{-q}$. It may be huge on a ruler. The ordinary error $L$ should have small relative size $\epsilon=\Vert L\Vert_F/\sqrt d$. It can be large in the 2-adic metric.

### A construction that almost cheats

Set $M=2^q$. Check each of the four entries in the following identity separately.

$$\begin{bmatrix}1&1/M\\M&1\end{bmatrix}+\begin{bmatrix}0&0\\-M&0\end{bmatrix}+\begin{bmatrix}0&-1/M\\0&0\end{bmatrix}=I_2.$$

The first matrix has rank one because the first column is $M$ times the second. The lower left is cancelled by an allowed arithmetic error. The upper right is cancelled by an ordinary error of norm $1/M$. That looks promising until we ask how precisely the first matrix must be written.

```lab
errors
```

### Why control denominators?

Clearing the entry $1/M$ requires $b\ge q$. Making the ordinary error smaller in this family demands more fractional bits. The regime we will prove a bound in requires $b/q\to0$. This example violates that precise assumption.

:::check
For $M=128$, what is the smallest possible $b$?
Write 128 as a power of two.
Since $128=2^7$, clearing the upper right requires seven fractional places.
7

:::exercise
Can we make this a growing-dimensional counterexample if the budget restriction is removed?
Put identical copies along the diagonal and zero elsewhere.
With $k$ blocks, $d=2k$ and rank is $k$. The squared norm of $L$ is $k/M^2$, so the relative error is still $1/(M\sqrt2)$. Let both $k$ and $q$ increase. The rank fraction stays one half.

## Step 1 · Count lost directions | loss | Bước 1 · Đếm số chiều bị mất | Elementary proof

Our goal is to show that the rank $R$ of $Z$ is nearly $d$ when the relative error and the fractional budget ratio are small. We begin by putting the arithmetic error back into the candidate.

### Regroup before estimating

$$B=I_d-L=Z+G,\quad s=\operatorname{rank} B.$$

For the moment ignore the right side. Set $\epsilon=\Vert L\Vert_F/\sqrt d<1$. We want a lower bound on $s$. Each vector $v$ in the kernel of $B$ obeys $v-Lv=0$, so $Lv=v$. Every direction the new matrix loses must be fully reproduced by the error.

### Pay one unit per direction

By [rank–nullity](#rank), the kernel has dimension $d-s$. Choose perpendicular unit vectors spanning it and extend to an orthonormal basis of the whole space. This is possible by successively subtracting projections onto previous vectors and normalizing the nonzero remainders.

For the first $d-s$ basis vectors the squared output length under $L$ is one. The others contribute nonnegative amounts. By the [basis formula for the Frobenius norm](#norms),

$$d-s\le\sum_{j=1}^d\Vert Lu_j\Vert^2=\Vert L\Vert_F^2=\epsilon^2d.$$

Rearrange to obtain $s\ge(1-\epsilon^2)d$. In particular $s>0$. We may select a nonzero square minor of size $s$. Call its matrix $B_*$ and its determinant $D$.

### Pause at the gap

If $d=100$ and $\epsilon=0.2$, then at least 96 dimensions survive in $B$. It remains possible at this stage that $G$ supplied most of that rank. We need another argument to transfer information to $Z$.

:::check
At $d=400$ and $\epsilon=0.1$, what is the guaranteed minimum rank of $B$?
Square the relative error before multiplying by the dimension.
At most $400\cdot0.01=4$ directions are lost. At least 396 survive.
396

:::exercise
Show the estimate can be sharp when $d-s$ is a chosen integer less than $d$.
Try a diagonal error with entries zero or one.
Put ones on the first $d-s$ diagonal entries of $L$ and zeros elsewhere. Then $B$ has rank $s$ and the squared error norm equals $d-s$. Every inequality in the count is an equality.

## Step 2 · Divisibility forces size | lower | Bước 2 · Tính chia hết cho cận dưới | Elementary proof

A nonzero integer multiple of eight has ordinary magnitude at least eight. We will apply this small observation to a determinant. The difficult part is counting how many powers of two divide it.

### Clear denominators first

Use the same selected rows and columns on both sides of $B=Z+G$. Write $U=2^b Z_*$ and $V=2^b G_*$. Both are integral. Every entry of $V$ is divisible by $2^{b+q}$. Scaling all $s$ columns multiplies the determinant by $2^{bs}$.

$$2^{bs}D=\det(U+V).$$

### Count the compulsory columns

Assume first $R=\operatorname{rank} Z\le s$. Expand using multilinearity in each column. When $s=3$ and $R=1$, the choices UUU, UUV, UVU and VUU vanish because two columns of $U$ must be dependent. The remaining four choices all contain at least two columns of $V$.

In general any more than $R$ columns of $U$ are dependent, because taking a submatrix cannot increase rank. Every surviving term therefore contains at least $s-R$ columns of $V$. Factor $2^{b+q}$ from each of those columns. The remaining determinant is integral.

### Cancellation cannot destroy divisibility

The terms may cancel in part. But a sum of multiples of the same integer is still a multiple of that integer. We already chose $D\ne0$. Taking absolute values therefore gives

$$2^{bs}|D|\ge 2^{(b+q)(s-R)}.$$

Subtract $bs$ from the exponent on the right to obtain $|D|\ge2^{qs-(b+q)R}$. For small $R$ this is a large lower bound. In the next step the same determinant will be constrained from above.

:::check
With $s=4$, $R=2$, $b=1$ and $q=5$, what is the exponent in the lower bound for $|D|$ after clearing and then undoing the scaling?
Use $qs-(b+q)R$.
Compute $5\cdot4-(1+5)2=8$. Hence $|D|\ge256$.
8

:::exercise
Suppose $G$ is divisible by two, $b=0$, $L=0$ and $Z$ is integral. Give a second proof of full rank using reduction modulo two.
Reduce $I_d=Z+G$ entry by entry.
Modulo two, $Z$ is the identity. Its integer determinant is odd because the determinant polynomial reduces to one. An odd integer is nonzero, so $Z$ has full rational rank.

## Step 3 · Compare the bounds | compare | Bước 3 · So sánh hai cận | Elementary proof

We have a nonzero volume $|D|$ that must be large if the candidate rank is small. The same volume comes from an almost-identity matrix. How much room does that leave?

### Bound the selected error

The selected part of the identity has at most $s$ ones. The chosen row and column sets can differ, so it need not itself be an identity. Selecting entries cannot increase the Frobenius norm. The triangle inequality gives

$$\Vert B_*\Vert_F\le\sqrt{s}+\Vert L\Vert_F=\sqrt{s}+\epsilon\sqrt{d}.$$

Apply the volume estimate from [Measuring an error](#norms). Divide the last expression by $\sqrt s$ before raising it to the power $s$.

$$|D|\le\left(1+\epsilon\sqrt{d/s}\right)^s.$$

### Take the same logarithm on both sides

Combining the lower and upper bounds and taking base-two logarithms yields

$$qs-(b+q)R\le s\log_2(1+\epsilon\sqrt{d/s}).$$

Move the rank term to the right, move the logarithm to the left, and divide by the positive quantity $q+b$.

$$R\ge s\frac{q-\log_2(1+\epsilon\sqrt{d/s})}{q+b}.$$

If $R>s$ the last inequality holds automatically because its right side is at most $s$. This covers the case we left aside.

```lab
bound
```

### Pass to a sequence

Divide the result by $d$ and divide the numerator and denominator of the fraction by $q$. As $\epsilon\to0$, Step 1 squeezes $s/d$ between $1-\epsilon^2$ and one. Thus $d/s\to1$ and the logarithm tends to zero. Since $q\ge1$, dividing the logarithm by $q$ preserves that limit. With $b/q\to0$ the fraction tends to one. The upper bound $R/d\le1$ finishes the squeeze.

For $d=2^n$, eventually $R>0$ and $\log_2 R=n+\log_2(R/d)=n+o(1)$. This is a proof for two sites using ordinary linear algebra and integer divisibility.

:::check
With $d=s=32$, $\epsilon=0$, $q=3$ and $b=1$, what lower bound does this formula give for $R$?
The logarithm of one is zero.
The formula gives $32\cdot3/4=24$. This is a guarantee, not a construction attaining 24.
24

:::exercise
Suppose $Z$ is a sum of $m$ matrices each of rank at most $r$. Deduce a lower bound on $r$ and interpret it for subexponential $m$.
The image of the sum lies in the sum of the images.
We have $R\le mr$, so $r\ge R/m$. When $d=2^n$ in the limit above, $\log_2 r\ge n+o(1)-\log_2 m$. If $\log_2 m=o(n)$, this forces at least $n-o(n)$ bits in the largest rank budget.

## A price for a shared label | geometry | Trọng số của một chỉ số chung | Preprint definitions

We can now combine three ideas. A tensor records which labels agree. Arithmetic specifies which errors are allowed. Geometry assigns a weight to the sites that share each label.

### Convex hulls

:::definition Convex set and convex hull
A set in the plane is **convex** if it contains the whole segment joining any two of its points. The **convex hull** of finitely many points is the smallest convex set containing them. For three points not on a line it is the filled triangle.

Place finitely many sites in the plane. For each label, take the convex hull of the sites that share that label.

The [December 11 preprint](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026) assigns a label with $r$ choices the weight

$$w=\frac{1}{2}\operatorname{perimeter}(\operatorname{hull})\log_2 r.$$

For two sites the perimeter convention counts the segment out and back. The half-perimeter is the distance. One site alone has weight zero. A site inside the hull adds no perimeter. This is a definition specific to the model.

### Watch the triangle flatten

Fix A and B a unit apart. Put C at height $h$ above their midpoint. Each sloping side has length $\sqrt{1/4+h^2}$ by Pythagoras. For $b$ shared bits the weight is $b(1/2+\sqrt{1/4+h^2})$.

```lab
triangle
```

At height zero the third site adds no weight. At $h=\sqrt3/2$ both sloping sides are one. The weight is then $3b/2$. The lab starts with a rounded approximation to this height.

### Which costs add?

Two independent labels give a tensor product. Their weights add, even if they use some of the same sites. By contrast, adding two tensors entry by entry is a different operation. The theorem will bound the largest cost among the summands. Adding the costs of all summands would answer a different question.

:::check
An eight-valued label is shared at all vertices of a triangle with sides 3, 4 and 5. What is its weight?
Multiply the half-perimeter by the bit count.
The perimeter is 12, half is 6, and $\log_2 8=3$. The weight is 18.
18

:::exercise
Move the third site onto the longest side of that triangle, keeping its endpoints fixed. How much weight disappears?
The new hull is a segment.
The new weight is $5\cdot3=15$. Three units disappear even though the same three sites still share the same eight-valued label.

## Reading the planar theorem | planar | Đọc định lý trong mặt phẳng | Preprint claim · Dec 11, 2026

This lecture unpacks the [authors' statement](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026). We use it as a reported result. The elementary argument in steps 1–3 of this stage proves a two-site case. The general result needs additional mathematics.

### Fix the target first

Choose fixed sites in the plane. Build $Y$ from independent shared labels and add their weights to get $w(Y)$. The tensor power $Y^{\otimes n}$ means $n$ independent copies with slots regrouped at each site. Its weight is $nw(Y)$. Its Frobenius norm is $\Vert Y\Vert_F^n$ since sums of squares multiply under independent products.

### Describe a proposed approximation

For each positive integer $n$, write

$$Y^{\otimes n}=Z_n+G_n+L_n.$$

Build $Z_n$ as a sum of $m_n\ge1$ terms. Each term starts with a product of two-site wires. Apply a separate linear map at each site to its local factors. The maps can differ among summands. For a term, add each wire's length times its binary log of label count. Let $C_n$ be the **maximum** such sum over terms.

Require nonnegative integers $b_n$ and positive integers $q_n$ with $2^{b_n}Z_n$ integral and every entry of $G_n$ an integer multiple of $2^{q_n}$. The remaining restrictions are limits.

$$\frac{b_n}{q_n}\to0,\quad\frac{\Vert L_n\Vert_F}{\Vert Y\Vert_F^n}\to0,\quad\frac{\log_2 m_n}{n}\to0.$$

### Read the conclusion one quantifier at a time

The preprint states that for every $\eta>0$, eventually at least one term at each $n$ must cost at least $n(w(Y)-\eta)$. Equivalently,

$$\operatorname{lim inf}_{n\to\infty}\frac{C_n}{n}\ge w(Y).$$

The symbol on the left is the lower limit, the limiting value of the infimum over successively later tails of the sequence. A few cheap early examples cannot refute the claim. The expensive summand may change with $n$.

:::check
For a unit equilateral triangle sharing one eight-valued label, what is the reported lower bound on the limiting cost per copy?
Use three bits and half the perimeter.
The weight is $1.5\cdot3=4.5$. This bounds the lower limit of the maximum cost per copy.
4.5

:::exercise
Check $q_n=n$, $b_n=1$, $m_n=n^2$ and relative error $1/\sqrt n$. Are these asymptotic conditions enough on their own?
Separate the three limits from the algebraic requirements.
The ratios are $1/n$, $2\log_2(n)/n$ and $1/\sqrt n$, all tending to zero. One still needs an actual decomposition with the stated integrality, divisibility and local wire structure.

## Why one cut falls short | cuts | Vì sao một lát cắt chưa đủ | Worked examples

A tempting idea is to flatten a tensor across many cuts and add the logarithms of the ranks. Each individual cut behaves well under local maps. Summing over cuts introduces a difficulty when a tensor is a sum of terms.

### Let different terms win

Place A, B and C at positions 0, 1 and 2 on a line. In the first term only AB shares a label of size $d$. C carries a fixed nonzero vector. In the second term only BC shares a label of size $d$. A carries a fixed nonzero vector.

Across the first gap, A versus BC, the ranks are $d$ and one. Across the second gap, AB versus C, the ranks are one and $d$. Thus the sum of log ranks for each individual term is $\log_2 d$.

### Add using disjoint blocks

Reserve separate coordinate blocks for each term at every site. This is called a direct sum. Across either gap the resulting matrix is block diagonal after rearranging its rows and columns, with extra zero rows or columns allowed. Its rank is the sum of the two ranks because the two images occupy disjoint coordinate blocks.

The sum of log ranks is now $2\log_2(d+1)$. The gap above $\log_2 d$ grows without bound, although there are only two terms. A single term need not account for all the large cuts. This defeats this particular attempt to prove the general cost bound.

### Return to the triangle

For an exact unit equilateral triangle sharing $n$ bits, the [construction with two wires](#wires) costs $2n$. The [reported lower bound](#planar) is $3n/2-o(n)$ for the specified approximation model. These two statements alone leave a gap. They do not establish that either endpoint is the exact optimal rate.

:::check
When $d=7$, what is the sum of the two log ranks after taking the direct sum?
Both new ranks equal eight.
We obtain $2\log_2(8)=6$.
6

:::exercise
Why is the restriction on the number of summands important? Expand the $n$-bit equality tensor in basis triples.
Each basis triple is a product of three local vectors.
There are $2^n$ possible bit strings. Sum one matching basis triple for each. Each triple can be prepared without wires, but the number of terms is exponential. Removing the count restriction would allow zero cost per summand.
