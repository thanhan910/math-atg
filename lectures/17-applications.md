# 17. Reading applications | Audit claims about matrix multiplication, Schanuel, abc and BSD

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

### Count every operation of the recursion

Strassen's formulas use $7$ multiplications and $18$ additions of blocks. Let $n=2^k$. At the top level the additions act on blocks of size $n/2$, so they cost $18\cdot4^{k-1}$ scalar additions. The total number $S(k)$ of scalar additions satisfies

$$S(k)=7S(k-1)+18\cdot4^{k-1},\qquad S(0)=0,\qquad S(k)=6\cdot7^k-6\cdot4^k.$$

You can verify the closed form by inserting it: $7(6\cdot7^{k-1}-6\cdot4^{k-1})+18\cdot4^{k-1}=6\cdot7^k-24\cdot4^{k-1}$. The total cost is $7^k+S(k)=7\cdot7^k-6\cdot4^k$.

| Size $n=2^k$ | Multiplications, ordinary | Multiplications, Strassen |
|---|---|---|
| $2$ | $8$ | $7$ |
| $32$ | $32768$ | $16807$ |
| $1024$ | $1073741824$ | $282475249$ |

The additions change the constant and not the exponent. This is why the exponent depends only on the rank of the tensor.

### How to read a claim about $\omega$

- An **upper** bound $\omega\le\beta$ needs constructions: proofs that tensor powers of $\mathrm{MM}_2$ are restrictions of small diagonals.
- A **lower** bound $\omega\ge\beta$ is a statement about all circuits. One construction can never prove it.
- The trivial bounds are $2\le\omega\le3$. Any algorithm must at least read the $n^2$ entries.
- In 2024 the published upper bound was [$\omega<2.3714$](https://arxiv.org/abs/2404.16349), and small improvements have followed.

A claim $\omega=\frac{9}{4}$ therefore contains two separate results. Its upper half would improve the published bound from about $2.371$ to $2.25$. Its lower half would exclude $\omega=2$, which many researchers have thought possible. A careful reader checks the two halves independently.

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

### Other substitutions

Each row applies the conjecture to a list of numbers. The second column is the hypothesis that must be checked first.

| Input | Why it is linearly independent over $\mathbb Q$ | Consequence |
|---|---|---|
| $1$ | it is not zero | $e$ is transcendental, known |
| $\ln2$ | it is not zero | $\ln2$ is transcendental, known |
| $\ln2,\ln3$ | $2^a3^b=1$ only for $a=b=0$ | $\ln2,\ln3$ are algebraically independent, not covered by known theorems |
| $1,e$ | $e$ is irrational | $e,e^e$ are algebraically independent, not covered by known theorems |

In the third row the exponentials are $2$ and $3$, which are rational. All of the transcendence degree $2$ must come from the two logarithms. In the fourth row the field is generated by $1,e,e,e^e$, so only two different transcendental candidates remain.

The hypothesis in the third row uses [unique factorization](#primes). A relation $a\ln2+b\ln3=0$ with integers $a,b$ gives $2^a3^b=1$, and this forces both exponents to be zero.

### Where the proven theorems stop

:::theorem Lindemann and Weierstrass, quoted
If $z_1,\ldots,z_n$ are **algebraic** numbers that are linearly independent over $\mathbb Q$, then $e^{z_1},\ldots,e^{z_n}$ are algebraically independent over $\mathbb Q$.

This is Schanuel's inequality in the case of algebraic inputs. The pair $1,i\pi$ falls outside it, because $i\pi$ is transcendental. Proofs of such theorems follow the pattern of the lecture on [Liouville's number](#liouville): a nonzero integer on one side and a very small analytic quantity on the other. The conjecture asks for the same conclusion when the inputs themselves carry no algebraic information.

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

### A small table of triples

| $a+b=c$ | $\operatorname{rad}(abc)$ | Quality |
|---|---|---|
| $5+27=32$ | $30$ | $1.019$ |
| $1+48=49$ | $42$ | $1.041$ |
| $1+8=9$ | $6$ | $1.226$ |
| $1+80=81$ | $30$ | $1.292$ |
| $2+3^{10}\cdot109=23^5$ | $15042$ | $1.630$ |

Most triples have quality below $1$. For $4+5=9$ the radical is $30$ and the quality is about $0.65$. The last row was found by Reyssat and has the largest quality known.

### The exponent $1+\epsilon$ cannot be replaced by $1$

:::theorem
There is no constant $K$ with $c\le K\operatorname{rad}(abc)$ for all coprime triples.

:::proof
Put $c=3^{2^k}$, $a=1$ and $b=c-1$ for $k\ge1$. We first show that $2^{k+2}$ divides $b$. For $k=1$ we have $b=8=2^3$. The step from $k$ to $k+1$ uses
$$3^{2^{k+1}}-1=\left(3^{2^k}-1\right)\left(3^{2^k}+1\right),$$
where the second factor is even and contributes one more $2$.

The radical counts the prime $2$ once, so $\operatorname{rad}(b)\le2\cdot\frac b{2^{k+2}}$. Together with the prime $3$ from $c$ we get
$$\operatorname{rad}(abc)\le3\cdot2\cdot\frac b{2^{k+2}}<\frac{3c}{2^{k+1}}.$$
Hence $c>\frac{2^{k+1}}3\operatorname{rad}(abc)$, and the factor grows without bound.

For $k=2$ this is the triple $1+80=81$ of the table. The proof only guarantees that $c/\operatorname{rad}(abc)$ exceeds a multiple of $\ln c$, which is far smaller than any power of $c$. So the family does not contradict the conjecture. It shows that a positive $\epsilon$ is needed, however small.

:::check
Compute the radical for $5+27=32$.
Factor all three numbers.
$2\cdot3\cdot5=30$.
30

:::exercise
Why does dropping coprimality break the assertion?
Multiply $1+1=2$ throughout by $2^k$.
The radical stays $2$ while $c=2^{k+1}$ grows without bound. No fixed constant works.

## The abc theorem for polynomials | abc-polynomials | Định lý abc cho đa thức | Elementary proof

For integers the abc inequality is a deep question. For polynomials the same statement is a theorem with a one-page proof. Comparing the two shows exactly which tool is missing for integers.

### Translate the words

| Integers | Polynomials with complex coefficients |
|---|---|
| Prime number $p$ | Factor $t-r$, one for each root $r$ |
| Size $\ln c$ | Degree of $c$ |
| $\ln\operatorname{rad}(m)$ | Number of distinct roots |
| Common divisor | Common root |

:::note Notation
$N_0(f)$ is the number of **distinct** complex roots of a nonzero polynomial $f$. For $f=t^3(t-1)$ the degree is $4$ and $N_0(f)=2$. The derivative of $f$ is $f'$.

:::theorem Mason and Stothers
Let $a,b,c$ be polynomials with complex coefficients, $a+b=c$, without a common root and not all constant. Then
$$\max(\deg a,\deg b,\deg c)\le N_0(abc)-1.$$

### The tool: a derivative

If $f$ has a root of multiplicity $m$, then $f'$ has the same root with multiplicity $m-1$. So the greatest common divisor of $f$ and $f'$ has degree $\deg f-N_0(f)$. Derivatives measure exactly what the radical forgets.

:::proof
Consider $D=ab'-a'b$. Insert $b=c-a$ to get $D=ac'-a'c$, and in the same way $D=cb'-c'b$. So all three polynomials play the same role.

First, $D\ne0$. If $D=0$ then $ab'=a'b$. The polynomials $a$ and $b$ have no common root, since such a root would also be a root of $c$. So $a$ divides $a'$, which has smaller degree, and hence $a'=0$. In the same way $b'=0$. Then $a,b,c$ are all constant, which we excluded.

The polynomial $D$ is divisible by the greatest common divisors of $a,a'$, of $b,b'$ and of $c,c'$. These three have no common roots, so their product divides $D$:

$$\deg a+\deg b+\deg c-N_0(abc)\le\deg D\le\deg a+\deg b-1.$$

This gives $\deg c\le N_0(abc)-1$. The other two expressions for $D$ give the same bound for $\deg a$ and $\deg b$.

### Test the theorem

The identity $(1-t^2)^2+(2t)^2=(1+t^2)^2$ has degree $4$. The distinct roots are $1,-1$ from the first term, $0$ from the second and $i,-i$ from the third. That makes $5$, and $4\le5-1$ holds with equality. There is no constant $K_\epsilon$ and no $\epsilon$ in the polynomial theorem.

### What integers lack

The proof differentiates. An integer such as $72=2^3\cdot3^2$ has no derivative that turns it into something divisible by $2^2\cdot3$ and still respects addition. The product rule alone can be imitated for integers, but then the rule $(a+b)'=a'+b'$ fails, and the proof uses it in the first line. The [abc conjecture](#abc) asks for the conclusion without this tool.

:::check
Let $a=t^3$, $b=1$ and $c=t^3+1$. How many distinct roots does $abc$ have?
The roots of $c$ are three different numbers.
There is one root from $a$, none from $b$ and three from $c$, which gives $4$. The theorem says $3\le4-1$, again with equality.
4

:::exercise
Prove that $x^n+y^n=z^n$ has no solution in polynomials without a common root, not all constant, for $n\ge3$.
Apply the theorem to $a=x^n$, $b=y^n$, $c=z^n$.
Let $d$ be the largest degree among $x,y,z$. Then the largest degree among $a,b,c$ is $nd$. The number of distinct roots of $x^ny^nz^n$ is at most $3d$. The theorem gives $nd\le3d-1$, so $n<3$.

:::exercise
Over the field $\mathbb F_p$ the triple $t^p+1=(t+1)^p$ seems to contradict the theorem. Which step of the proof fails?
Compute the derivatives.
The degree is $p$ and there are only two distinct roots, $0$ and $-1$. All derivatives vanish in characteristic $p$, so $D=0$ although the polynomials are not constant. The step from $a'=0$ to "constant" needs characteristic zero.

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

### More point counts for one curve

For $y^2=x^3-x$ the numbers of points modulo small primes, with the point at infinity, are as follows.

| $p$ | $3$ | $5$ | $7$ | $11$ | $13$ | $17$ | $29$ |
|---|---|---|---|---|---|---|---|
| Points | $4$ | $8$ | $8$ | $12$ | $8$ | $16$ | $40$ |
| $a_p$ | $0$ | $-2$ | $0$ | $0$ | $6$ | $2$ | $-10$ |

For the primes $3,7,11$, which leave remainder $3$ modulo $4$, the table shows $a_p=0$. This holds for every such prime and reflects the extra symmetry $(x,y)\mapsto(-x,iy)$ from the lecture on [maps of a torus](#torus-maps).

### The experiment behind the conjecture

If a curve has many rational points, they should also produce more points modulo primes. Birch and Swinnerton-Dyer multiplied the ratios $\frac{N_p}p$, where $N_p$ is the number of points modulo $p$ including infinity. Here is the same computation for two curves.

| Product over primes up to | $y^2=x^3-x$ | $y^2=x^3-25x$ |
|---|---|---|
| $10$ | $3.66$ | $2.74$ |
| $100$ | $2.47$ | $10.93$ |
| $1000$ | $3.36$ | $15.07$ |

The first curve has rank $0$. Its only rational points are the three with $y=0$ and the point at infinity. For the second curve, $-64+100=36$ shows that $P=(-4,6)$ lies on the curve. How do we know its order?

:::proof Infinite order
For $y^2=x^3+ax+b$ use the [Nagell–Lutz criterion](#mordell) with $D=-4a^3-27b^2$. Here $a=-25$, $b=0$, so $D=62500$. A rational torsion point with nonzero second coordinate must have $y\mid D$. But $6\nmid62500$. Thus $P$ has infinite order and the rank is at least one.

The matching upper bound needs a separate argument. [Silverberg's example, p. 22](https://cacr.uwaterloo.ca/conferences/2001/ecc/silverberg.pdf#page=22) reports that a descent gives $P$ and the points of order two as generators. This gives rank $1$. In the table the first product fluctuates while the second increases. The original conjecture predicts growth like a constant times $(\ln X)^r$ for primes up to $X$.

```python
def points(A, p):                      # y^2 = x^3 + A x modulo p
    roots = [0]*p
    for y in range(p):
        roots[y*y % p] += 1
    return 1 + sum(roots[(x**3 + A*x) % p] for x in range(p))

product = 1
for p in range(2, 101):
    if all(p % d for d in range(2, p)):
        product *= points(-25, p) / p
print(round(product, 2))               # 10.93
```

The growth is slow and irregular, so a table is a hint and never a proof. The definition through $L(E,s)$ replaces the unstable product by the order of vanishing at $s=1$. At primes of bad reduction the table uses the plain count of the equation, which only changes the constant.

:::check
If $L(E,1)=L'(E,1)=0$ but $L''(E,1)\ne0$, what is the analytic rank?
Find the first nonzero Taylor term.
The first nonzero term has degree $2$.
2

:::exercise
Suppose one rational point has infinite order and the analytic rank is one. What does that point prove without assuming BSD?
Separate a lower bound from an upper bound.
It proves $r\ge1$. Showing $r=1$ still needs an upper bound, for instance from descent. For a manuscript audit, record separately where each inequality is justified and which earlier theorem it invokes.
