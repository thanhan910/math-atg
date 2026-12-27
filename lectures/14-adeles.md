# 14. Adeles and comparison | Combine local norms into a global height and interpret local losses

## Completions and the adele ring | adeles | Trường đầy đủ hóa và vành ađen | Established

When [completing the rationals](#qp) we chose a prime first. What if we want to store an approximation at every prime and at infinity at the same time?

:::definition Completion at a place
A completion $K_v$ contains an isometric dense copy of $K$ and every Cauchy sequence there converges. For $K=\mathbb Q$ we obtain $\mathbb R$ at infinity and $\mathbb Q_p$ at $p$. At a finite place its ring of integers is $\mathcal O_v=\{x:|x|_v\le1\}$.

### Why restrict the product $\prod_p\mathbb Q_p$?

:::note Notation
$\prod_p\mathbb Q_p$ is a product of sets, not of numbers. Its elements are the lists $(x_2,x_3,x_5,\ldots)$ with one component $x_p\in\mathbb Q_p$ for each prime $p$.

:::definition Rational adele
An adele is a tuple $(x_\infty,x_2,x_3,\ldots)$ with one component per place and $x_p\in\mathbb Z_p$ for all but finitely many primes. This restricted product is denoted by $\mathbb A_\mathbb Q$. Its basic open sets specify open conditions at finitely many places including infinity and require integrality elsewhere.

Addition and multiplication act componentwise. Outside the union of two finite exceptional sets both inputs are integral, so their sum and product are integral. This proves closure. For the topology see [MIT 18.785, Lecture 25](https://math.mit.edu/classes/18.785/2025/LectureNotes25.pdf).

:::example The diagonal embedding
The same rational $7/12$ at every place fails integrality only at $2,3$. The tuple whose component at each prime is $1/p$ fails everywhere finite. The tuple with real component one and all finite components zero is an adele, but no rational has these images.

### Every finite adele is a rational plus an integral part

:::theorem
Let $x=(x_2,x_3,x_5,\ldots)$ be the finite components of a rational adele. There is a rational number $r$ with $x_p-r\in\mathbb Z_p$ for every prime $p$.

:::proof
Only finitely many components fail to be integral. For such a prime $p$ keep the digits of $x_p$ in front of the point. They form a fraction $r_p$ whose denominator is a power of $p$, and $x_p-r_p\in\mathbb Z_p$. Let $r$ be the sum of these fractions. At a fixed prime $p$ all other fractions $r_q$ are integral, because $p$ does not divide their denominators. Hence $x_p-r$ is integral at every $p$.

:::example Two bad primes
Take $x_2=\frac{1}{2}$, $x_3=\frac{1}{3}$ and $x_p=0$ at all other primes. Then $r=\frac{1}{2}+\frac{1}{3}=\frac{5}{6}$. At $2$ the difference is $\frac{1}{2}-\frac{5}{6}=-\frac{1}{3}$, which has an odd denominator. At $3$ it is $\frac{1}{3}-\frac{5}{6}=-\frac{1}{2}$, whose denominator is not divisible by $3$. At every other prime it is $-\frac{5}{6}$, which is integral there.

### The picture of a lattice

After subtracting $r$ we may still subtract an integer without spoiling integrality at any prime. Choose it so that the real component lands in the interval from $0$ to $1$. So every adele is a rational number plus an element of $[0,1)\times\prod_p\mathbb Z_p$, and this can be done in only one way.

| | Discrete subgroup | Ambient group | Bounded set of representatives |
|---|---|---|---|
| Classical | $\mathbb Z$ | $\mathbb R$ | $[0,1)$ |
| Adelic | $\mathbb Q$ | $\mathbb A_\mathbb Q$ | $[0,1)\times\prod_p\mathbb Z_p$ |

The rationals sit in the adeles as the integers sit in the real line. This is the main reason for the definition. Statements about integers and real numbers become statements about rationals and adeles, with all primes treated on the same footing as the real place.

:::check
How many finite components of the diagonal adele $18/70$ are nonintegral?
Reduce the fraction.
The denominator of $9/35$ has distinct prime divisors $5,7$, so there are two.
2

:::exercise
Show that the diagonal copy of $\mathbb Q$ is discrete.
Require integrality at every prime and real size below one.
A reduced denominator has no prime divisor, so the rational is an integer. The only integer in $(-1,1)$ is zero. Translate this open neighborhood to isolate each rational.

## One rational number at several places | weak-approximation | Một số hữu tỉ tại nhiều chỗ | Elementary proof

Can a rational number be within $1/50$ of zero on the real line, agree with $1$ modulo $4$, and agree with $2$ modulo $9$? An integer cannot. A denominator that is a unit at both primes gives us room to move.

### Build the example

The [Chinese remainder theorem](#crt) gives the class $-7$ modulo $36$. Divide by $361=1+10\cdot36$. The fraction $-7/361$ still has both residues because the denominator reduces to one. Its real absolute value is small enough since $350<361$. At the unmentioned prime $19$, however, its absolute value is $19^2$.

:::theorem Weak approximation over the rationals
Choose a real target $t$, a tolerance $\epsilon>0$, and finitely many primes $p$ with targets $a_p\in\mathbb Q_p$ and positive integer precisions $k_p$. Some $x\in\mathbb Q$ satisfies all the following conditions at once.

$$|x-t|<\epsilon,\qquad |x-a_p|_p\le p^{-k_p}.$$

:::proof
First suppose every target at a finite place lies in $\mathbb Z_p$. Take its residue modulo $p^{k_p}$ and combine all residues into one integer $r$ modulo $M=\prod_p p^{k_p}$. For any positive integer $j$ set $N=1+jM$. Then every fraction $(r+mM)/N$ with integer $m$ has the right residues. On the real line these fractions are spaced $M/N$ apart. Take $j$ so large that $M/(2N)<\epsilon$ and pick the nearest fraction to $t$.

In general choose a positive integer $D$ making every $Da_p$ integral at its prime. Apply the first case to $Dt$ with tolerance $D\epsilon$ and finite targets $Da_p$ at precisions $k_p+v_p(D)$. Dividing the resulting rational by $D$ loses exactly those extra digits.

The diagonal rationals are dense in any such finite product, yet discrete in the [adele ring](#adeles). An adelic neighborhood can require integrality at every other prime. Our free choice of denominator would then disappear. Compare [MIT 18.785, Problem 3](https://math.mit.edu/classes/18.785/2016fa/ProblemSet4.pdf#page=3).

### Run the construction on another example

Find a rational number within $\frac1{10}$ of $\frac{1}{2}$ on the real line that agrees with $2$ modulo $5$.

1. The residue is $r=2$ and the modulus is $M=5$.
2. The spacing condition is $\frac{M}{2N}<\frac1{10}$, so we need $N>25$. Take $j=5$ and $N=1+5\cdot5=26$.
3. The candidates are $\frac{2+5m}{26}$. The one nearest to $\frac{1}{2}=\frac{13}{26}$ is $\frac{12}{26}=\frac6{13}$.

The real error is $\frac1{26}<\frac1{10}$. Modulo $5$ the denominator $26$ is $1$ and the numerator $12$ is $2$, so the residue is right.

### The price is paid in the denominator

The construction used $361$ to keep the denominator congruent to one modulo $36$. The original conditions allow more choices. In fact the smallest possible positive denominator is $67$.

:::proof Finding the minimum
Write $x=a/N$ in lowest terms. The two congruences force $N$ to be coprime to $36$. Clearing the denominator gives $a\equiv N\pmod4$ and $a\equiv2N\pmod9$. Together they say $a\equiv-7N\pmod{36}$. Multiplying by $5$ gives $N\equiv5a\pmod{36}$.

For $N\le67$, the real bound gives $0<|a|<N/50<2$. If $a=1$ the first allowed denominator above $50$ is $77$. If $a=-1$ it is $67$. Indeed $-1/67$ has absolute value below $1/50$, and $-1-67=-68$ is divisible by four while $-1-2\cdot67=-135$ is divisible by nine.

:::proof A lower bound for the cost
Let $x=\frac uN$ be nonzero, in lowest terms, with $N$ prime to $M$ and $x\equiv0$ modulo $M$. Then $M$ divides $u$, so $|u|\ge M$. If also $|x|<\epsilon$, then $N>M/\epsilon$. Being small at several places at the same time forces a large denominator at some other place.

This is the [product formula](#heights) in action. A nonzero rational number cannot be small everywhere. The [main bound](#lower) of arithmetic tensor geometry uses the same tension between divisibility and real size, with matrices in place of single numbers.

:::check
How many digits of precision do we request before dividing by $D=12$ if we need three digits at $2$ afterwards?
Add the valuation of the divisor.
Since $v_2(12)=2$, we need $3+2=5$.
5

:::exercise
Can the opening problem also require integrality at every prime other than two and three?
Check what the given congruences imply at two and three.
They force integrality at those two primes as well. A rational integral everywhere finite is an integer. Only zero meets the real bound and it fails both congruences.

## Heights of coefficient arrays | tensor-height | Độ cao của mảng hệ số | Established

A tensor can have a huge real norm simply because we multiplied every coefficient by the same integer. A projective height should ignore this choice. We now use natural logarithms.

:::definition Euclidean height over the rationals
For a nonzero array $T=(t_i)$ of rational coefficients define
$$F_\infty(T)=\sqrt{\sum_i |t_i|^2},\qquad F_p(T)=\max_i |t_i|_p,$$
$$h(T)=\ln F_\infty(T)+\sum_p\ln F_p(T).$$
Only finitely many primes occur in the numerators or denominators of nonzero entries. Elsewhere the maximum is one.

:::note Notation
$F_p(T)$ and $F_\infty(T)$ are numbers: the size of $T$ measured at the prime $p$ and at infinity. They are unrelated to the finite field $\mathbb F_p$.

### Why $h(cT)=h(T)$

At each place scaling by $c\ne0$ adds $\ln|c|_v$. These additions sum to zero by the [product formula](#heights). The use of the Euclidean norm at infinity changes the numerical height compared with using the maximum there. Both choices have the same scaling property.

:::example Compute $h((6,8))$
The real norm is $10$. At two, the maximum of $1/2,1/8$ is $1/2$. All other finite norms equal one. Thus $h=\ln 10-\ln 2=\ln 5$, the log length of the primitive vector $(3,4)$.

For a number field $K$ normalize absolute values to extend those of $\mathbb Q$. Weight each log by $n_v=[K_v:\mathbb Q_w]/[K:\mathbb Q]$, with $w$ the place below $v$. For $K=\mathbb Q(i)$ the unique complex place has weight $2/2=1$. At a split rational prime each of the two places has weight $1/2$.

### A tensor with fractions

Let $T$ be the diagonal $2$ by $2$ array with entries $\frac{1}{2},\frac{1}{3}$. The local sizes are as follows.

| Place | Norm of $T$ |
|---|---|
| Real | $\sqrt{\frac{1}{4}+\frac{1}{9}}=\frac{\sqrt{13}}6$ |
| $2$ | $\max(2,1)=2$ |
| $3$ | $\max(1,3)=3$ |
| Other primes | $1$ |

Their product is $\sqrt{13}$, so $h(T)=\frac{1}{2}\ln13$. Clearing denominators gives the primitive array with entries $3,2$, whose length is $\sqrt{13}$ as well. The denominators that made the real norm small are repaid at $2$ and $3$.

### Finitely many arrays below a bound

:::theorem
$h(T)\ge0$ for every nonzero rational array. For a fixed shape and a fixed number $B$ there are, up to scaling, only finitely many arrays with $h(T)\le B$.

:::proof
Scale $T$ to a primitive integer array. Every finite norm becomes $1$, so $h(T)=\ln F_\infty(T)$. A nonzero integer array has length at least $1$, hence the height is nonnegative. If $h(T)\le B$, then every entry is an integer of size at most $e^B$, which leaves finitely many choices.

### Changing the basis

Let $g$ be an integer matrix with determinant $\pm1$, acting at one site. Then $F_p(gT)=F_p(T)$ for every prime. The [strong triangle inequality](#absvalue) shows that $g$ cannot increase the maximum, and $g^{-1}$ is an integer matrix too, so it cannot decrease either. The real norm does change in general. The height therefore depends on the choice of real coordinates, but at each prime it sees only the lattice of integral arrays and not the basis chosen for it.

:::check
What is $\exp(h((9,12)))$?
Remove the common factor.
The primitive vector is $(3,4)$ and its length is $5$.
5

:::exercise
Prove $h(T\otimes U)=h(T)+h(U)$ for nonzero rational arrays.
The entries are all products $t_i u_j$.
The maximum absolute value factors at finite places because a maximizing pair exists. At infinity the sum of squares factors into two sums. Take logs and add.

## Small integer solutions | siegel | Nghiệm nguyên nhỏ | Elementary proof

A system of linear equations with more unknowns than equations has nonzero rational solutions. How large must an integer solution be? The answer uses the pigeonhole principle and gives a solution of controlled [height](#tensor-height).

### One equation first

Consider $17x-23y=0$. Every integer solution is a multiple of $(23,17)$, so the smallest one is about as large as the coefficients. Now add a third unknown and consider $17x-23y+5z=0$. The vector $(1,-1,-8)$ solves it, since $17+23-40=0$. The vector $(2,3,7)$ is even smaller, since $34-69+35=0$. With more unknowns there is more room, and smaller solutions appear.

### The theorem

:::theorem Siegel's lemma
Let $A$ be an integer matrix with $M$ rows and $N>M$ columns, and let every entry have absolute value at most $a$, where $a\ge1$ is an integer. There is a nonzero integer vector $x$ with $Ax=0$ and
$$\max_i|x_i|\le(Na)^{M/(N-M)}.$$

:::proof
Let $B$ be the largest integer that is at most the right side. Consider all vectors with entries from $0$ to $B$. There are $(B+1)^N$ of them.

Look at one row. If the sum of its positive entries is $s$ and the sum of the absolute values of its negative entries is $t$, then the value of the row on such a vector lies between $-tB$ and $sB$. Since $s+t\le Na$, there are at most $NaB+1$ possible values. For the whole matrix there are at most $(NaB+1)^M$ possible values of $Ax$.

By the choice of $B$ we have $(B+1)^{N-M}>(Na)^M$. Multiply by $(B+1)^M$ and use $Na(B+1)\ge NaB+1$:

$$(B+1)^N>(Na)^M(B+1)^M\ge(NaB+1)^M.$$

There are more vectors than values. Two different vectors therefore have the same image. Their difference is a nonzero integer solution, and its entries have absolute value at most $B$.

### How the exponent behaves

| Equations $M$ | Unknowns $N$ | Exponent | Bound for $a=10$ |
|---|---|---|---|
| $1$ | $2$ | $1$ | $20$ |
| $1$ | $3$ | $1/2$ | $\sqrt{30}\approx5.5$ |
| $1$ | $5$ | $1/4$ | $50^{1/4}\approx2.7$ |
| $5$ | $6$ | $5$ | $60^5$ |

What counts is the ratio of equations to free unknowns. With twice as many unknowns as equations the exponent is $1$, and the solution is no larger than about the size of the coefficients times $N$.

### Why this belongs here

- **Auxiliary polynomials.** Proofs of transcendence often need a nonzero integer polynomial that vanishes to high order at given points. The vanishing conditions are linear equations in the coefficients. Siegel's lemma gives a polynomial with small coefficients. An arithmetic lower bound, as in the [next stage](#liouville), then produces a contradiction.
- **Pigeonhole is not constructive.** The proof shows that a small solution exists without finding it. Algorithms such as lattice reduction find reasonably small ones.
- **Heights measure cost.** The theorem bounds the height of a solution by the height of the equations. In arithmetic tensor geometry, too, the question is how small the data of a decomposition can be.

:::check
One equation in three unknowns has coefficients of absolute value at most $12$. What is the largest absolute value of an entry that the lemma allows?
Compute $(3\cdot12)^{1/2}$.
The bound is $\sqrt{36}=6$.
6

:::exercise
Find a nonzero integer solution of $3x+5y-7z=0$ and compare it with the bound.
Try small values of $z$.
The vector $(-1,2,1)$ works because $-3+10-7=0$. Here $N=3$, $M=1$ and $a=7$, so the bound is $\sqrt{21}\approx4.6$. The largest entry of our solution is $2$.

:::exercise
Why does the proof need $N>M$? Give a matrix with $N=M$ for which the conclusion fails.
Count vectors against values.
For $N=M$ there may be as many values as vectors, so no collision is forced. The identity matrix has only the zero solution.

## Counting kernels at increasing precision | kernel-counts | Đếm phần tử của hạt nhân khi tăng độ chính xác | Elementary proof

Consider $A=\operatorname{diag}(1,2,8)$ and $B=\operatorname{diag}(1,4,4)$. Both have determinant $16$ and rank one modulo two. Even these two measurements together miss how the factors of two are distributed. Can counting solutions separate them?

### One coordinate first

For a prime $p$ and an integer $a\ge0$, the equation $p^a x=0$ in $\mathbb Z/p^k\mathbb Z$ has $p^{\min(a,k)}$ solutions. If $a\ge k$ every residue works. Otherwise the solutions are the multiples of $p^{k-a}$.

:::definition Logarithmic kernel size
For a square integer matrix $M$ with nonzero determinant, put $c_0=0$. For $k\ge1$ let $c_k$ be the logarithm to base $p$ of the number of solutions to $Mx=0$ modulo $p^k$.

:::theorem Recovering the Smith exponents
If $a_i=v_p(d_i)$ for the [Smith factors](#padicmatrix) of the matrix, then

$$c_k=\sum_i\min(a_i,k),\qquad c_k-c_{k-1}=|\{i:a_i\ge k\}|.$$

:::proof
The integer row and column operations in Smith reduction remain invertible at every precision. They change the equations by an invertible combination and the unknowns by a bijection. Remove unit factors from each diagonal entry and multiply the one-coordinate counts. Taking logarithms gives the first identity. Each summand grows by one precisely until its exponent is reached.

### Distinguish the two matrices

| Precision $k$ | $c_k(A)$ | $c_k(B)$ |
|---|---|---|
| 1 | 2 | 2 |
| 2 | 3 | 4 |
| 3 | 4 | 4 |
| 4 | 4 | 4 |

Modulo four the kernels have sizes $8,16$. At all precisions from three onward both log counts equal $v_2(16)=4$. A single late measurement misses the difference again. In the [comparison example](#adelic-gap), the same counts for a diagonal with exponents $0,m$ grow by one per step until precision $m$.

### A matrix that is not diagonal

Take
$$M=\begin{bmatrix}2&4\\6&8\end{bmatrix},\qquad\det M=-8.$$

The greatest common divisor of the entries is $2$, so the first Smith factor is $2$. The product of the two factors is $8$, so the second is $4$. The exponents at $2$ are $1,2$, and the theorem predicts $c_1=2$, $c_2=3$, $c_3=3$.

A direct count agrees. Modulo $2$ the matrix is zero, so all $4$ vectors are solutions. Modulo $4$ the equations are $2x=0$ and $2x=0$, since $4y$ and $8y$ vanish and $6x=2x$. There are $2$ choices for $x$ and $4$ for $y$, which gives $8=2^3$.

### Count with a computer

For small moduli the definition can be run directly.

```python
from itertools import product
from math import log2

def c(M, k, p=2):
    m = p**k
    solutions = 0
    for x in product(range(m), repeat=len(M)):
        if all(sum(a*b for a, b in zip(row, x)) % m == 0 for row in M):
            solutions += 1
    return log2(solutions) / log2(p)

M = [[2, 4], [6, 8]]
print([c(M, k) for k in (1, 2, 3, 4)])  # [2.0, 3.0, 3.0, 3.0]
```

The last values stop growing at $v_2(\det M)=3$. This holds in general: once $k$ is at least the largest exponent, $c_k$ is the sum of all exponents, which is the valuation of the determinant.

### Three measurements of the same matrix

- The rank modulo $p$ counts the exponents equal to $0$. It is the number of rows minus $c_1$.
- The valuation of the determinant is the total of all exponents.
- The full list $c_1,c_2,\ldots$ determines every exponent, so it contains both of the others.

:::check
At $p=3$ how many solutions does $\operatorname{diag}(1,3,27)x=0$ have modulo $9$?
Truncate the exponents at two.
The count is $3^{0+1+2}=27$.
27

:::exercise
A four by four integer matrix has $c_1,c_2,c_3,c_4$ equal to $3,5,6,6$. Recover all four exponents.
Subtract consecutive values, starting with zero.
The differences $3,2,1,0$ count exponents reaching each threshold. One exponent misses the first threshold and one ends at each of the next three levels. The sorted list is $0,1,2,3$.

## Which primes lower a flattening rank? | rank-drop | Số nguyên tố nào làm giảm hạng khi trải phẳng? | Elementary proof

Choose a cut of a nonzero rational tensor. Clear denominators in its coefficient array, then divide by the greatest common divisor of the entries. This gives a primitive integer array, unique up to sign. Flatten it into a matrix $M$ of rational rank $r$.

### A single minor can mislead

$$M=\begin{bmatrix}1&0&0\\0&6&10\end{bmatrix}.$$

The first two columns become dependent modulo $3$, yet the last column rescues rank two. Modulo $2$ the whole second row disappears. The three maximal minors are $6,10,0$. Their common divisor contains the information we need.

:::theorem Rank loss criterion
Let $g$ be the positive gcd of all $r$ by $r$ minors. The rank drops modulo $p$ exactly when $p$ divides $g$.

:::proof
Larger minors already vanish over the integers and remain zero after reduction. By the [minor criterion](#minors) rank falls below $r$ precisely when every minor of that size reduces to zero. At least one such integer minor is nonzero, so only finitely many primes qualify.

### How much can all those primes cost?

Let $E$ be the set of primes causing a drop. Choose a nonzero maximal minor $D$. The product of the distinct primes in $E$ divides $|D|$. The [volume bound](#norms) and the [Euclidean tensor height](#tensor-height) now give

$$\sum_{p\in E}\ln p\le\ln|D|\le r\ln\frac{\Vert M\Vert_F}{\sqrt r}=r h(M)-\frac r2\ln r.$$

Indeed the selected square block has norm at most the full norm. Primitivity makes every finite coefficient norm one. For the displayed example the product of exceptional primes is $2$, while the upper bound after exponentiation is $137/2$. This is a coarse estimate for a chosen cut. It measures neither the depth of the loss nor the tensor rank.

### Read the gcd as a depth

The number $g$ knows more than the list of exceptional primes. In [Smith form](#modules) with factors $d_1,\ldots,d_r$, the greatest common divisor of the $r$ by $r$ minors is $g=d_1d_2\cdots d_r$. Row and column operations do not change it, and for the diagonal form it is the only nonzero minor of that size up to sign. So $v_p(g)$ is the sum of the exponents at $p$, the final value of the [kernel counts](#kernel-counts).

| Matrix | $g$ | Exceptional primes | Rank modulo them |
|---|---|---|---|
| $\operatorname{diag}(1,6)$ | $6$ | $2,3$ | $1,1$ |
| $\operatorname{diag}(1,8)$ | $8$ | $2$ | $1$ |
| $\operatorname{diag}(2,4)$ | $8$ | $2$ | $0$ |

The last two rows have the same $g$ and lose different amounts of rank. The rank modulo $p$ sees how many factors are divisible by $p$. The number $g$ sees how often $p$ divides them in total. The last matrix is not primitive. For a primitive array the first factor is always $1$.

### Different cuts, different primes

A tensor on three sites has several flattenings, and each has its own exceptional set. Take
$$T=e_0\otimes e_0\otimes e_0+2\,e_1\otimes e_1\otimes e_0.$$

Separating site $1$ gives a matrix of rank $2$ whose nonzero part is $\operatorname{diag}(1,2)$, so the rank drops at $2$. Separating site $3$ gives a single nonzero row with entries $1$ and $2$. Its rank is $1$ modulo every prime, since the entry $1$ never vanishes. A prime can be harmless for one cut and exceptional for another. A bound for a geometric cost has to add up the losses over all cuts.

:::check
Replace $6,10$ by $12,18$ in the example. What is the product of the distinct exceptional primes?
Compute the gcd first.
The gcd is $6$ and its prime divisors are $2,3$. Their product is $6$.
6

:::exercise
Why normalize before reducing a rational tensor? Compare $I_2$ with $5I_2$.
Reduce both arrays modulo five.
The first has rank two and the second becomes zero. They represent the same projective point. Primitive representatives differ only by a sign and therefore have identical ranks at every prime.

## Reading the adelic comparison inequality | adelic-gap | Đọc bất đẳng thức so sánh ađen | Preprint claim

The [two-error problem](#errors) compares two sizes of one matrix. A separate manuscript asks how far local tensor measurements can fall below a common comparison value across all places. This lesson reads a consequence of its statement.

:::claim Adelic comparison, selected consequences
In [Adelic comparison for tensors and Hodge filtrations](https://github.com/openai/math/tree/main/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026), take a totally imaginary number field $K$ (no real embeddings), a nonzero tensor $T$ on planar sites and $\lambda>0$. The authors report a geometric value $H$ and distributions of local functionals $P_v$ with
$$\Gamma_v=H(T)+\lambda\ln F_v(T)-\mathbb E[P_v(T)]\ge0,\qquad\sum_v n_v\Gamma_v\le\lambda h(T).$$
The expectation averages the local measurements at one place. The weights and norms are those in [tensor height](#tensor-height). Here $H$ is a geometric functional, distinct from Shannon entropy.

### What reduction modulo $p$ forgets

Use $T_m=\operatorname{diag}(1,p^m)$ with $m\ge1$ and unit distance. Its rank modulo $p$ is always one. Yet the determinant has valuation $m$. At a place above $p$ the coefficient maximum is one. The manuscript's two-site formula gives

$$\Gamma_v=\ln 2-\ln(1+p^{-m\lambda}).$$

```lab
gap
```

For $p=2,\lambda=1$, the gap grows from $\ln(4/3)$ at $m=1$ toward $\ln2$. This calculation checks the behavior of the formula. Constructing the functionals simultaneously is the difficult assertion.

### The gap in numbers

Fix $p=2$ and $\lambda=1$ in the two-site formula.

| $m$ | $T_m$ | $\Gamma_v$ |
|---|---|---|
| $0$ | $\operatorname{diag}(1,1)$ | $0$ |
| $1$ | $\operatorname{diag}(1,2)$ | $0.288$ |
| $2$ | $\operatorname{diag}(1,4)$ | $0.470$ |
| $3$ | $\operatorname{diag}(1,8)$ | $0.575$ |
| $4$ | $\operatorname{diag}(1,16)$ | $0.632$ |

The rank modulo $2$ jumps from $2$ to $1$ at $m=1$ and then stays there. The gap moves gradually and approaches $\ln2\approx0.693$, the logarithm of the full loss of one of two directions. A larger $\lambda$ makes the approach faster.

### Check the total against the height

For $T_1=\operatorname{diag}(1,2)$ the array is primitive, so $h(T_1)=\ln\sqrt5\approx0.805$. With $\lambda=1$ the inequality allows a total gap of at most $0.805$ over all places. The places above $2$ have total weight $1$ and use $0.288$ of it. At the other primes both entries are units and the same formula gives $0$. This leaves at most $0.517$ for the infinite places. The numbers are consistent with the claim. One consistent example is not evidence for the general statement.

### Why such an inequality would be useful

Each $\Gamma_v$ is nonnegative, so the sum bounds every term. A tensor of small height cannot have a large gap at many places, and at most places the local value must be close to the common number $H(T)$. This turns information about a height, which is one global number, into control at individual primes. The bound of the [previous lecture](#rank-drop) does the same for one flattening. The preprint claims it for a geometric functional that involves all cuts at once.

:::check
Suppose $\lambda h(T)=6$. What is the largest total weight of places with $\Gamma_v\ge2$ allowed by this bound?
Drop all other nonnegative terms.
If the weight is $w$, then $2w\le6$, hence $w\le3$.
3

:::exercise
For a scalar $c\ne0$ use $H(c)=0$ and $P_v(c)=\lambda\ln|c|_v$. Compute every gap and the height.
A single coefficient has norm $|c|_v$.
Each local difference is zero. The product formula gives $h(c)=0$, so equality holds. Keep the differences grouped when summing over infinitely many places.
