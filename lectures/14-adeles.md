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

:::check
What is $\exp(h((9,12)))$?
Remove the common factor.
The primitive vector is $(3,4)$ and its length is $5$.
5

:::exercise
Prove $h(T\otimes U)=h(T)+h(U)$ for nonzero rational arrays.
The entries are all products $t_i u_j$.
The maximum absolute value factors at finite places because a maximizing pair exists. At infinity the sum of squares factors into two sums. Take logs and add.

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

:::check
Suppose $\lambda h(T)=6$. What is the largest total weight of places with $\Gamma_v\ge2$ allowed by this bound?
Drop all other nonnegative terms.
If the weight is $w$, then $2w\le6$, hence $w\le3$.
3

:::exercise
For a scalar $c\ne0$ use $H(c)=0$ and $P_v(c)=\lambda\ln|c|_v$. Compute every gap and the height.
A single coefficient has norm $|c|_v$.
Each local difference is zero. The product formula gives $h(c)=0$, so equality holds. Keep the differences grouped when summing over infinitely many places.
