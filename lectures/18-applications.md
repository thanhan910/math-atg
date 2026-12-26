# 18. Reading applications | Audit claims about matrix multiplication, Schanuel, abc and BSD

## The matrix multiplication exponent | omega | Số mũ nhân ma trận | Guided synthesis

The [triangle construction](#triangle-rate) extracts a diagonal from three wires. Computing matrix multiplication by simple tensors runs the restriction in the opposite direction. Confusing the two directions changes the problem.

:::note Notation
- $\inf S$, the **infimum** of a set of numbers $S$, is the largest number that is at most every element of $S$. It need not belong to $S$.
- $\mathrm{MM}_n$ is short for the [matrix multiplication tensor](#mmtensor) of $n\times n$ matrices.

:::definition Exponent over a fixed field
Write $C(n)$ for the smallest arithmetic operation count for multiplying two $n$ by $n$ matrices over the chosen field in the arithmetic circuit model. Define
$$\omega=\inf\{\alpha:C(n)=O(n^\alpha)\}.$$
An infimum does not require a bound at the endpoint itself. For example, $n^2\log n$ is bounded by a constant times $n^{2+\epsilon}$ for every fixed $\epsilon>0$.

### Two directions for $\mathrm{MM}_2$

Write $M=\mathrm{MM}_2$. Grouping binary indices gives $M^{\otimes k}\cong\mathrm{MM}_{2^k}$. [Strassen's seven products](#strassen) give $M\le D_7$. Recursion costs $O(7^k)$ operations because additions at each level form a geometric series. This proves $\omega\le\log_2 7$.

Conversely a diagonal extracted from $M^{\otimes k}$ has size at most $4^k$ by a cut. The triangle method approaches this base. [Duality](#duality) identifies asymptotic subrank with the minimum spectral value. A claim about the maximum needs a separate argument.

:::claim A separate complexity manuscript
The [November manuscript](https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026) reports $\omega=9/4$ over every field. Its circuit lower bound requires arguments beyond the planar shared-label calculation. We have not verified those arguments.

:::check
After three levels of the seven-product recursion, how many scalar multiplications remain?
Each level multiplies the count by seven.
$7^3=343$.
343

:::exercise
Would $D_{16}\le M^{\otimes 2}$ by itself establish a sixteen-product multiplication algorithm?
Identify the input of the restriction.
No. Even if this restriction were given, the algorithm would require $M^{\otimes 2}\le D_{16}$.

## Schanuel and a conditional deduction | schanuel | Schanuel và một suy luận có điều kiện | Guided synthesis

What would it take to show that $\pi+e$ is transcendental? Knowing that each summand is transcendental leaves open the possibility of cancellation. The pair $t,-t$ already illustrates the problem.

:::definition Schanuel's conjecture
If complex numbers $z_1,\ldots,z_n$ are linearly independent over $\mathbb Q$, the proposed inequality is
$$\operatorname{trdeg}_{\mathbb Q}\mathbb Q(z_1,\ldots,z_n,e^{z_1},\ldots,e^{z_n})\ge n.$$
Review the distinction between [polynomial independence](#alg-independence) and [transcendence degree](#trdeg). For polynomial functions, the [Jacobian test](#jacobian) gives a useful comparison. Its proof also explains why evaluating a function at one point changes the question.

### Substitute $1$ and $i\pi$

:::proof Conditional on the conjecture
A rational relation $a+b i\pi=0$ forces $a=b=0$ by taking real and imaginary parts. The exponential values are $e$ and $-1$. The conjecture therefore gives
$$\operatorname{trdeg}_{\mathbb Q}\mathbb Q(i\pi,e)\ge2.$$
Adjoining $i$ is algebraic and the resulting field is $\mathbb Q(i,\pi,e)$. Removing the algebraic generator leaves the same transcendence degree. Thus $\pi,e$ would be algebraically independent.

If $\pi+e$ were algebraic, some nonzero $P\in\mathbb Q[X]$ would give $P(\pi+e)=0$. Then $P(X+Y)$ would be a nonzero relation, since setting $Y=0$ recovers $P(X)$. This contradicts the conditional conclusion.

:::claim What remains to check
The [Schanuel manuscript](https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026) reports a proof via estimates for periods. The [period calculation](#periods) gives an integral representation. The required independence estimate is a separate input.

:::check
How many of the two exponential outputs in this example are rational?
Use Euler's identity and the irrationality of $e$.
Only $-1$ is rational.
1

:::exercise
Why would the same two-variable argument fail for $z_1=i\pi,z_2=2i\pi$?
Check the input hypothesis first.
The rational relation $2z_1-z_2=0$ prevents using the bound with $n=2$.

## The abc inequality and its quantifiers | abc | Bất đẳng thức abc và các lượng từ | Guided synthesis

The sum $1+8=9$ uses high powers of only two primes. The abc question asks how large such a sum can be compared with the product of its distinct primes.

:::definition Radical and quality
For a positive integer $m$, put $\operatorname{rad}(m)=\prod_{p\mid m}p$, with each prime counted once. For coprime positive $a,b$ with $a+b=c$, define
$$q(a,b,c)=\frac{\ln c}{\ln\operatorname{rad}(abc)}.$$
Our example has radical $6$ and quality $\ln 9/\ln 6\approx1.226$.

### Why one example cannot settle the claim

The abc conjecture asks that for every $\epsilon>0$ there exist a finite $K_\epsilon>0$ such that **all** these triples satisfy

$$c\le K_\epsilon\operatorname{rad}(abc)^{1+\epsilon}.$$

With $\epsilon=0.1$, the triple only forces $K_\epsilon\ge9/6^{1.1}$. To disprove the assertion one would need unbounded ratios at one fixed positive $\epsilon$.

:::proof Equivalent finiteness formulation
Assume the constant form for $\epsilon/2$. A triple with $c>\operatorname{rad}(abc)^{1+\epsilon}$ then satisfies $\operatorname{rad}(abc)^{\epsilon/2}<K_{\epsilon/2}$. Thus the radical is bounded, and the original constant form bounds $c$ as well. There are finitely many choices. Conversely, finitely many exceptions for each $\epsilon$ can be absorbed by taking the maximum of one and their ratios.

:::claim Source boundary
The [abc manuscript](https://github.com/openai/math/tree/main/preprints/The-abc-conjecture-December-11-2026) reports an explicit upper bound. The equivalence just proved supplies no such constant. Compare [heights](#heights) with the radical, which forgets multiplicities.

:::check
Compute the radical for $5+27=32$.
Factor all three numbers.
$2\cdot3\cdot5=30$.
30

:::exercise
Why does dropping coprimality break the assertion?
Multiply $1+1=2$ throughout by $2^k$.
The radical stays $2$ while $c=2^{k+1}$ grows without bound. No fixed constant works.

## BSD and two meanings of rank | bsd | BSD và hai khái niệm hạng | Guided synthesis

For an [elliptic curve](#elliptic) over $\mathbb Q$, one integer comes from a group and a second comes from a function. What would equality actually say?

:::note Notation
$A\otimes_{\mathbb Z}\mathbb Q$ is the tensor product over $\mathbb Z$: integer factors may move across the sign, so $mP\otimes x=P\otimes mx$. It turns the abelian group $A$ into a vector space over $\mathbb Q$.

:::definition Algebraic rank
By [Mordell–Weil](#mordell), $E(\mathbb Q)\cong\mathbb Z^r\oplus T$ with $T$ finite. The integer $r$ counts independent infinite-order generators modulo torsion. Equivalently it is $\dim_{\mathbb Q}(E(\mathbb Q)\otimes_{\mathbb Z}\mathbb Q)$. Tensoring kills torsion since $mP=0$ implies $P\otimes1=mP\otimes(1/m)=0$.

### From point counts to $L(E,s)$

At a prime of good reduction, set $a_p=p+1-\#E(\mathbb F_p)$, counting the point at infinity. The corresponding Euler factor is

$$\left(1-a_pp^{-s}+p^{1-2s}\right)^{-1}.$$

For $y^2=x^3-x$ modulo $5$, the right sides at $x=0,1,2,3,4$ are $0,0,1,4,0$. They give $1+1+2+2+1$ affine points. Adding infinity gives eight, so $a_5=-2$. Other primes contribute their own factors, with modified rules at bad primes.

:::definition The L-function
$L(E,s)$ is the product of the Euler factors over all primes $p$, including the modified ones at bad primes. Here $s$ is a complex variable. The product converges when the real part of $s$ is larger than $3/2$, so $s=1$ is reached only by extending the function.

:::definition Analytic rank
Use the analytic continuation of the Euler product near $s=1$. If $L(E,s)=c_m(s-1)^m+\cdots$ with first nonzero coefficient $c_m$, the analytic rank is $m$. Substituting one into a finite list of Euler factors cannot determine that order of vanishing.

:::claim Rank versus leading coefficient
The [December rank manuscript](https://github.com/openai/math/tree/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026) claims $r=m$ over the rationals. The stronger BSD formula also predicts the value of $c_m$ using arithmetic invariants. Equality of the ranks alone gives no numerical value for it. See the [Clay problem description](https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/).

:::check
If $L(E,1)=L'(E,1)=0$ but $L''(E,1)\ne0$, what is the analytic rank?
Find the first nonzero Taylor term.
The first nonzero term has degree $2$.
2

:::exercise
Suppose one rational point has infinite order and the analytic rank is one. What does that point prove without assuming BSD?
Separate a lower bound from an upper bound.
It proves $r\ge1$. Showing $r=1$ still needs an upper bound, for instance from descent. For a manuscript audit, record separately where each inequality is justified and which earlier theorem it invokes.
