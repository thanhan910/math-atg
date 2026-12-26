# 15. Adeles and comparison | Combine local norms into a global height and interpret local losses

## Completions and the adele ring | adeles | Trường đầy đủ hóa và vành ađen | Established

When [completing the rationals](#qp) we chose a prime first. What if we want to store an approximation at every prime and at infinity at the same time?

:::definition Completion at a place
A completion $K_v$ contains an isometric dense copy of $K$ and every Cauchy sequence there converges. For $K=\mathbb Q$ we obtain $\mathbb R$ at infinity and $\mathbb Q_p$ at $p$. At a finite place its ring of integers is $\mathcal O_v=\{x:|x|_v\le1\}$.

### Why restrict the product $\prod_p\mathbb Q_p$?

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

## Heights of coefficient arrays | tensor-height | Độ cao của mảng hệ số | Established

A tensor can have a huge real norm simply because we multiplied every coefficient by the same integer. A projective height should ignore this choice. We now use natural logarithms.

:::definition Euclidean height over the rationals
For a nonzero array $T=(t_i)$ of rational coefficients define
$$F_\infty(T)=\sqrt{\sum_i |t_i|^2},\qquad F_p(T)=\max_i |t_i|_p,$$
$$h(T)=\ln F_\infty(T)+\sum_p\ln F_p(T).$$
Only finitely many primes occur in the numerators or denominators of nonzero entries. Elsewhere the maximum is one.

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
