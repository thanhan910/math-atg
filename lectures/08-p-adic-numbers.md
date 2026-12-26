# 8. p-adic numbers | Measuring size by divisibility: valuations, Z_p and Q_p

## A prime changes distance | valuation | Khoảng cách p-adic

Which is closer to three, four or thirty-five? On a ruler the answer is four. If we care about agreement in low binary digits, thirty-five wins. We can turn that idea into a genuine distance.

### Count factors

A prime $p$ is an integer greater than one with only one and itself as positive divisors. For nonzero integer $a$, the **valuation** $v_p(a)$ is the largest exponent $k$ for which $p^k$ divides $a$. Set $v_p(0)=+\infty$.

Since $40=2^3\cdot5$, we get $v_2(40)=3$ and $v_5(40)=1$. On nonzero rationals define $v_p(a/b)=v_p(a)-v_p(b)$. Cancelling a common factor changes both counts equally.

### Turn agreement into smallness

$$|x|_p=p^{-v_p(x)}\quad(x\ne0),\quad |0|_p=0,\quad d_p(x,y)=|x-y|_p.$$

The distance from 3 to 35 is $2^{-5}=1/32$ in this metric. Changing a number by a multiple of $2^q$ changes it by at most $2^{-q}$ in 2-adic distance. Move either slider by one and watch what happens.

```lab
distance
```

### Why this obeys a triangle law

If two integer differences are both divisible by $p^k$, their sum is too. For rationals, clear a common denominator and subtract its valuation afterwards. Thus $v_p(x+y)$ is at least the smaller valuation. The negative exponent reverses the comparison.

$$|x+y|_p\le\max(|x|_p,|y|_p).$$

This **ultrametric inequality** is stronger than the ordinary triangle inequality. Two short steps cannot combine into a longer step than the longer of the two.

:::check
What is $v_2(3/16)$?
Subtract the denominator's count from the numerator's.
The numerator is odd and $16=2^4$, giving $0-4=-4$. Its 2-adic absolute value is 16.
-4

:::exercise
Find a sequence becoming very large on a ruler and very small at the prime two. Reverse the behaviour.
Use positive and negative powers of two.
The numbers $2^n$ have ordinary size $2^n$ and 2-adic size $2^{-n}$. The reciprocals exchange the sizes. This opposition will let two different errors cancel.

## Absolute values on the rationals | absvalue | Giá trị tuyệt đối trên tập số hữu tỉ | Established

The [valuation lecture](#valuation) defined $v_p$, the $p$-adic size $|x|_p=p^{-v_p(x)}$, and the 2-adic distance. This lecture states the axioms that every "size function" on $\mathbb{Q}$ must satisfy, checks them for $|\cdot|_p$ at every prime $p$, and draws the unusual geometric consequences of the strong triangle inequality. It ends with the product formula, which ties all the absolute values of $\mathbb{Q}$ together.

:::note Notation
$|\cdot|$ names the function itself, and the dot marks where the input goes. So $|\cdot|_p$ is the function that sends $x$ to $|x|_p$.

### The axioms of an absolute value

:::definition Absolute value
An **absolute value** on $\mathbb{Q}$ is a function $|\cdot|:\mathbb{Q}\to\mathbb{R}$ such that for all $x,y\in\mathbb{Q}$: (1) $|x|\ge0$, and $|x|=0$ exactly when $x=0$; (2) $|xy|=|x|\,|y|$; (3) $|x+y|\le|x|+|y|$, the **triangle inequality**.
An absolute value is **non-archimedean** if it satisfies the stronger inequality $|x+y|\le\max(|x|,|y|)$. Otherwise it is **archimedean**.

Every absolute value defines a distance $d(x,y)=|x-y|$. Three standard examples:

| Name | Formula | Type |
|---|---|---|
| usual absolute value $|\cdot|_\infty$ | $|x|_\infty=x$ if $x\ge0$, $-x$ if $x<0$ | archimedean |
| trivial absolute value | $|0|=0$, $|x|=1$ for $x\neq0$ | non-archimedean |
| $p$-adic absolute value $|\cdot|_p$ | $|x|_p=p^{-v_p(x)}$, $|0|_p=0$ | non-archimedean |

The usual absolute value is archimedean because $|1+1|_\infty=2>\max(1,1)$. The subscript $\infty$ is the standard name; the reason appears in [Ostrowski's theorem](#ostrowski).

Two facts follow from axiom 2 alone. Since $|1|=|1\cdot1|=|1|^2$ and $|1|\neq0$, we get $|1|=1$. Since $|-1|^2=|(-1)^2|=1$ and $|-1|>0$, we get $|-1|=1$, so $|-x|=|x|$.

### The p-adic absolute value at any prime

Recall that for a nonzero rational $x=a/b$, $v_p(x)=v_p(a)-v_p(b)$. A large power of $p$ in the numerator makes $|x|_p$ small; a power of $p$ in the denominator makes it large.

:::example Values for p = 3 and p = 5
Each line first finds $v_p$, then applies $|x|_p=p^{-v_p(x)}$.

$$|18|_3:\ 18=2\cdot3^2,\ v_3=2,\ |18|_3=3^{-2}=\tfrac19.$$

$$\left|\tfrac{5}{9}\right|_3:\ v_3=0-2=-2,\ \left|\tfrac59\right|_3=3^{2}=9.$$

$$|7|_3:\ v_3(7)=0,\ |7|_3=1.$$

$$|50|_5:\ 50=2\cdot5^2,\ v_5=2,\ |50|_5=\tfrac1{25}.$$

$$\left|\tfrac{3}{25}\right|_5:\ v_5=0-2=-2,\ \left|\tfrac{3}{25}\right|_5=25.$$

Every integer $n$ has $|n|_p\le1$, with equality exactly when $p\nmid n$.

Axiom 1 holds by definition. Axiom 2 holds because $v_p(xy)=v_p(x)+v_p(y)$: write $x=p^{v}a/b$ and $y=p^{w}c/d$ with $a,b,c,d$ not divisible by $p$; then $xy=p^{v+w}(ac)/(bd)$, and $p\nmid ac$, $p\nmid bd$ by Euclid's lemma. The triangle inequality follows from the strong one below.

### The strong triangle inequality

:::theorem Valuation of a sum
For nonzero $x,y\in\mathbb{Q}$ with $x+y\neq0$, $v_p(x+y)\ge\min(v_p(x),v_p(y))$.

:::proof
Write $x=p^{v}a/b$ and $y=p^{w}c/d$ with $p\nmid abcd$, and assume $v\le w$. Then $x+y=p^{v}\,\dfrac{ad+p^{w-v}cb}{bd}$. The numerator $ad+p^{w-v}cb$ is an integer, so its valuation is at least $0$, and $v_p(bd)=0$. Hence $v_p(x+y)\ge v=\min(v,w)$.

Applying the decreasing function $t\mapsto p^{-t}$ reverses the inequality:

$$|x+y|_p=p^{-v_p(x+y)}\le p^{-\min(v_p(x),v_p(y))}=\max(|x|_p,|y|_p).$$

This also covers $x=0$, $y=0$ or $x+y=0$ directly. So $|\cdot|_p$ is a non-archimedean absolute value, and since $\max(s,t)\le s+t$ for nonnegative $s,t$, it satisfies axiom 3.

:::theorem Strict case
If $|x|_p\neq|y|_p$, then $|x+y|_p=\max(|x|_p,|y|_p)$.

:::proof
Assume $|x|_p<|y|_p$. Then $|x+y|_p\le|y|_p$. Also $y=(x+y)+(-x)$, so $|y|_p\le\max(|x+y|_p,|x|_p)$. The maximum cannot be $|x|_p$, which is smaller than $|y|_p$, so $|y|_p\le|x+y|_p$. Both inequalities give equality.

For example $|9+3|_3=|12|_3=\tfrac13=\max(\tfrac19,\tfrac13)$. When the sizes are equal, the sum can be smaller: $|3+6|_3=|9|_3=\tfrac19$, while $|3|_3=|6|_3=\tfrac13$.

### Ultrametric geometry

A distance satisfying $d(x,z)\le\max(d(x,y),d(y,z))$ is called an **ultrametric**. The strict case has two consequences that have no analogue for the usual distance.

:::theorem Every triangle is isosceles
For any three points $x,y,z$, the two largest of the distances $d(x,y),d(y,z),d(x,z)$ are equal.

:::proof
Write $x-z=(x-y)+(y-z)$. If $d(x,y)\neq d(y,z)$, the strict case gives $d(x,z)=\max(d(x,y),d(y,z))$, so the largest value occurs twice. If $d(x,y)=d(y,z)$, these two are equal and $d(x,z)$ is at most their common value.

:::example A 3-adic triangle
Take $x=0$, $y=3$, $z=9$ with the 3-adic distance.

$$d(0,3)=|3|_3=\tfrac13,\qquad d(3,9)=|6|_3=\tfrac13,\qquad d(0,9)=|9|_3=\tfrac19.$$

The two longest sides have length $\tfrac13$; the third side is shorter. With the usual distance the three sides are $3$, $6$ and $9$, all different.

:::definition Closed ball
For $a\in\mathbb{Q}$ and $r>0$, the **closed ball** of radius $r$ about $a$ is $B(a,r)=\{x\in\mathbb{Q}:|x-a|_p\le r\}$.

:::theorem Every point of a ball is a centre
If $b\in B(a,r)$, then $B(b,r)=B(a,r)$.

:::proof
Let $x\in B(a,r)$. Then $|x-b|_p\le\max(|x-a|_p,|a-b|_p)\le\max(r,r)=r$, so $x\in B(b,r)$. Exchanging the roles of $a$ and $b$ gives the reverse inclusion.

For $p=3$, the integers in $B(0,\tfrac19)$ are the multiples of $9$. The integers in $B(9,\tfrac19)$ are the integers $x$ with $9\mid x-9$, which are again the multiples of $9$. Two balls of the same radius are either equal or disjoint.

### The product formula

:::theorem Product formula
For every nonzero $x\in\mathbb{Q}$,
$|x|_\infty\cdot\prod_{p\ \text{prime}}|x|_p=1.$
Only finitely many factors differ from $1$.

:::proof
By unique factorization, $x=\pm\prod_p p^{e_p}$ with integers $e_p=v_p(x)$, only finitely many nonzero. Then $|x|_\infty=\prod_p p^{e_p}$ and $|x|_p=p^{-e_p}$, so the product is $\prod_p p^{e_p}p^{-e_p}=1$.

:::example x = 12/35
Factor: $12/35=2^2\cdot3\cdot5^{-1}\cdot7^{-1}$.

| place | value |
|---|---|
| $\infty$ | $12/35$ |
| $2$ | $2^{-2}=1/4$ |
| $3$ | $3^{-1}=1/3$ |
| $5$ | $5^{1}=5$ |
| $7$ | $7^{1}=7$ |
| any other $p$ | $1$ |

$$\frac{12}{35}\cdot\frac14\cdot\frac13\cdot5\cdot7=\frac{12}{35}\cdot\frac{35}{12}=1.$$

The product formula says the sizes of a rational number at all its places balance exactly. A number cannot be small at every place at once. [Stage 10](#errors) uses the same opposition between ordinary size and 2-adic size.

:::check
What is $|{-}\tfrac{45}{2}|_3$?
Find $v_3$ of numerator and denominator.
$45=3^2\cdot5$ and $v_3(2)=0$, so $v_3=2$ and the absolute value is $3^{-2}$.
1/9

:::exercise
Verify the product formula for $x=-\tfrac{8}{75}$.
Factor $75=3\cdot5^2$.
$|x|_\infty=8/75$, $|x|_2=2^{-3}=1/8$, $|x|_3=3$, $|x|_5=25$, and all other factors are $1$. The product is $\tfrac{8}{75}\cdot\tfrac18\cdot3\cdot25=\tfrac{75}{75}=1$.

:::exercise
In the 5-adic distance, compute $d(1,6)$, $d(6,26)$ and $d(1,26)$, and confirm that the two largest are equal.
Compute the differences $5$, $20$ and $25$ and their valuations.
$d(1,6)=|5|_5=1/5$, $d(6,26)=|20|_5=1/5$ since $20=4\cdot5$, and $d(1,26)=|25|_5=1/25$. The two largest are both $1/5$.

### Summary

- An absolute value is nonnegative, zero only at $0$, multiplicative, and satisfies the triangle inequality; it is non-archimedean if $|x+y|\le\max(|x|,|y|)$.
- For every prime $p$, $|x|_p=p^{-v_p(x)}$ is a non-archimedean absolute value, from $v_p(x+y)\ge\min(v_p(x),v_p(y))$.
- If $|x|_p\neq|y|_p$ then $|x+y|_p=\max(|x|_p,|y|_p)$; hence every triangle is isosceles and every point of a ball is a centre.
- Product formula: $|x|_\infty\prod_p|x|_p=1$ for nonzero rational $x$.

The next lecture uses the $p$-adic distance to define convergent sequences and series.

## Convergence in the p-adic metric | pconverge | Sự hội tụ theo metric p-adic | Established

This lecture defines convergent sequences, Cauchy sequences and convergent series for the $p$-adic distance $d_p(x,y)=|x-y|_p$ from [Absolute values on the rationals](#absvalue). The definitions are word for word those of real analysis, with $|\cdot|_\infty$ replaced by $|\cdot|_p$. The outcomes are different: powers of $p$ tend to $0$, and a series converges as soon as its terms tend to $0$. We end by showing that $\mathbb{Q}$ has "holes" in the $p$-adic distance, which motivates [p-adic numbers](#padics).

### Convergent sequences

Throughout, $p$ is a fixed prime and $(a_n)_{n\ge1}$ is a sequence of rational numbers.

:::definition Convergence
The sequence $(a_n)$ **converges** to $a\in\mathbb{Q}$ in the $p$-adic distance, written $a_n\to a$, if for every real $\varepsilon>0$ there is an $N$ such that $|a_n-a|_p<\varepsilon$ for all $n\ge N$. Equivalently, the real numbers $|a_n-a|_p$ tend to $0$.

Since $|x|_p$ only takes the values $0$ and $p^{k}$ for integers $k$, it is enough to use $\varepsilon=p^{-k}$. So $a_n\to a$ means: for every $k$, eventually $v_p(a_n-a)\ge k$. In words, $a_n-a$ is eventually divisible by every fixed power of $p$.

:::example Powers of p tend to 0
For $a_n=p^n$, $|p^n-0|_p=p^{-n}$, and $p^{-n}\to0$. So $p^n\to0$ in the $p$-adic distance, while $p^n\to\infty$ in the usual distance. For $p=3$: $|3|_3=\tfrac13$, $|9|_3=\tfrac19$, $|27|_3=\tfrac1{27}$, and so on.

:::example A sequence that does not converge
For $a_n=n$, consecutive terms satisfy $|a_{n+1}-a_n|_p=|1|_p=1$. If $a_n\to a$, then for large $n$ both $|a_n-a|_p<1$ and $|a_{n+1}-a|_p<1$, so $|1|_p\le\max(|a_{n+1}-a|_p,|a_n-a|_p)<1$, which is false. So $(n)$ does not converge $p$-adically.

Limits are unique: if $a_n\to a$ and $a_n\to b$, then $|a-b|_p\le\max(|a-a_n|_p,|a_n-b|_p)\to0$, so $a=b$. Limits also respect sums and products, by the same proofs as in real analysis.

### Cauchy sequences

:::definition Cauchy sequence
The sequence $(a_n)$ is **Cauchy** for $|\cdot|_p$ if for every $\varepsilon>0$ there is an $N$ with $|a_m-a_n|_p<\varepsilon$ for all $m,n\ge N$.

Every convergent sequence is Cauchy: $|a_m-a_n|_p\le\max(|a_m-a|_p,|a-a_n|_p)$. The ultrametric inequality gives an easier test than in the real case.

:::theorem Consecutive differences suffice
$(a_n)$ is Cauchy for $|\cdot|_p$ if and only if $|a_{n+1}-a_n|_p\to0$.

:::proof
If the sequence is Cauchy, take $m=n+1$. Conversely, for $m>n$ write $a_m-a_n=(a_m-a_{m-1})+\dots+(a_{n+1}-a_n)$. The strong triangle inequality, applied repeatedly, gives $|a_m-a_n|_p\le\max_{n\le k<m}|a_{k+1}-a_k|_p$. If consecutive differences are eventually below $\varepsilon$, so is every $|a_m-a_n|_p$ with $m>n\ge N$.

:::warning The real case is different
For the usual distance this test fails. The partial sums $s_n=1+\tfrac12+\dots+\tfrac1n$ have $|s_{n+1}-s_n|_\infty=\tfrac1{n+1}\to0$, yet $s_n\to\infty$.

### Series

A series $\sum_{k\ge0}c_k$ **converges** to $s$ if its partial sums $s_n=c_0+c_1+\dots+c_n$ converge to $s$.

:::example 1 + p + p² + ... = 1/(1 − p)
The partial sums are geometric sums:

$$s_n=1+p+\dots+p^{n}=\frac{p^{n+1}-1}{p-1}.$$

Subtract the claimed limit $\frac1{1-p}=-\frac1{p-1}$:

$$s_n-\frac1{1-p}=\frac{p^{n+1}-1}{p-1}+\frac1{p-1}=\frac{p^{n+1}}{p-1}.$$

The integer $p-1$ is not divisible by $p$, so $|p-1|_p=1$ and

$$\left|s_n-\frac1{1-p}\right|_p=\frac{|p^{n+1}|_p}{|p-1|_p}=p^{-(n+1)}\to0.$$

For $p=2$ this says $1+2+4+8+\dots=-1$, the string of binary ones met in the [padics](#padics) lecture. For $p=3$ the limit is $-\tfrac12$: the partial sums $1,4,13,40$ satisfy $1+\tfrac12=\tfrac32$, $4+\tfrac12=\tfrac92$, $13+\tfrac12=\tfrac{27}2$, $40+\tfrac12=\tfrac{81}2$, with 3-adic sizes $\tfrac13,\tfrac19,\tfrac1{27},\tfrac1{81}$.

```python
from fractions import Fraction

def v(x, p):
    # p-adic valuation of a nonzero Fraction
    x, k = Fraction(x), 0
    while x.numerator % p == 0:
        x, k = x / p, k + 1
    while x.denominator % p == 0:
        x, k = x * p, k - 1
    return k

p, s, limit = 3, Fraction(0), Fraction(1, 1 - 3)
for n in range(5):
    s += p**n
    print(n, s, v(s - limit, p))   # valuations 1, 2, 3, 4, 5
```

:::theorem Ultrametric series criterion
The partial sums of $\sum c_k$ form a Cauchy sequence for $|\cdot|_p$ if and only if $|c_k|_p\to0$. If $\sum c_k$ converges, then $|c_k|_p\to0$.

:::proof
The consecutive differences of the partial sums are $s_k-s_{k-1}=c_k$. Apply the previous theorem. If the series converges to $s$, then $|c_k|_p=|s_k-s_{k-1}|_p\le\max(|s_k-s|_p,|s-s_{k-1}|_p)\to0$.

In a space where every Cauchy sequence converges, the criterion becomes: **a series converges if and only if its terms tend to $0$**. The field $\mathbb{Q}_p$, built in [padics](#padics) and [qp](#qp), is such a space. Over $\mathbb{Q}$ itself, Cauchy partial sums need not have a limit, as the next section shows.

### The rationals are not complete for the p-adic distance

:::definition Complete
A field with an absolute value is **complete** if every Cauchy sequence in it converges to an element of the field.

$\mathbb{Q}$ is not complete for $|\cdot|_\infty$: the decimal truncations $1,\ 1.4,\ 1.41,\ 1.414,\dots$ of $\sqrt2$ are Cauchy with no rational limit. The same happens for $|\cdot|_p$. We show it for $p=7$.

:::example A 7-adic Cauchy sequence with no rational limit
We look for integers $a_n$ with $a_n^2\equiv2\pmod{7^n}$ and $a_{n+1}\equiv a_n\pmod{7^n}$. The first three:

$$a_1=3:\ 3^2=9=7+2.$$

$$a_2=10:\ 10^2=100=2\cdot49+2.$$

$$a_3=108:\ 108^2=11664=34\cdot343+2.$$

Also $a_2-a_1=7$ and $a_3-a_2=98=2\cdot49$. [Hensel's lemma](#hensel) proves that such $a_n$ exist for every $n$, and shows how to find them.

:::theorem 7-adic incompleteness of Q
The sequence $(a_n)$ above is Cauchy for $|\cdot|_7$ and has no limit in $\mathbb{Q}$.

:::proof
Since $7^n\mid a_{n+1}-a_n$, $|a_{n+1}-a_n|_7\le7^{-n}\to0$, so the sequence is Cauchy. Suppose $a_n\to r$ with $r\in\mathbb{Q}$. Each $a_n$ is an integer, so $|a_n|_7\le1$, and $|r+a_n|_7\le\max(|r-a_n|_7,|2a_n|_7)\le1$ for large $n$. Then $|r^2-a_n^2|_7=|r-a_n|_7\,|r+a_n|_7\to0$, and $|a_n^2-2|_7\le7^{-n}\to0$. Hence $|r^2-2|_7\le\max(|r^2-a_n^2|_7,|a_n^2-2|_7)\to0$, so $r^2=2$. But $\sqrt2$ is irrational (see the exercise in [primes](#primes)). This contradiction shows there is no rational limit.

Filling these holes, by adjoining a limit for every Cauchy sequence, produces $\mathbb{Q}_p$. That construction is the subject of the [next lecture](#padics).

:::check
What is $v_5\!\left(s_3-\tfrac{1}{1-5}\right)$, where $s_3=1+5+25+125$?
Use the formula $s_n-\frac1{1-p}=\frac{p^{n+1}}{p-1}$ with $n=3$.
$s_3+\tfrac14=156+\tfrac14=\tfrac{625}{4}$, and $625=5^4$, so the valuation is $4$.
4

:::exercise
Decide whether $\sum_{k\ge1}k\,2^k$ has Cauchy partial sums for $|\cdot|_2$, and whether $\sum_{k\ge1}2^{-k}$ does.
Compute $|k2^k|_2$ and $|2^{-k}|_2$.
$|k2^k|_2=|k|_2\,2^{-k}\le2^{-k}\to0$, so the first partial sums are Cauchy. $|2^{-k}|_2=2^k\to\infty$, so the terms do not tend to $0$ and the second partial sums are not Cauchy. (In the usual distance the behaviours are reversed.)

:::exercise
Show that $a_n=1+3+3^2+\dots+3^{n-1}$ satisfies $2a_n+1=3^n$, and deduce the 3-adic limit of $a_n$.
Multiply the geometric sum by $3-1=2$.
$2a_n=(3-1)(1+3+\dots+3^{n-1})=3^n-1$, so $2a_n+1=3^n$. Then $|a_n-(-\tfrac12)|_3=|\tfrac{2a_n+1}{2}|_3=|3^n|_3/|2|_3=3^{-n}\to0$. The limit is $-\tfrac12$.

### Summary

- $a_n\to a$ $p$-adically means $a_n-a$ is eventually divisible by every fixed power of $p$; for example $p^n\to0$.
- A sequence is Cauchy for $|\cdot|_p$ exactly when consecutive differences tend to $0$.
- $1+p+p^2+\dots=\frac1{1-p}$ in the $p$-adic distance, since the error is $\frac{p^{n+1}}{p-1}$.
- Partial sums of $\sum c_k$ are Cauchy exactly when $|c_k|_p\to0$; in a complete field this is equivalent to convergence.
- $\mathbb{Q}$ is not complete for $|\cdot|_7$: integers approximating $\sqrt2$ form a Cauchy sequence with no rational limit.

The next lecture fills these holes, building $\mathbb{Z}_p$ from compatible residues.

## From residues to p-adic numbers | padics | Từ đồng dư đến số p-adic

The 2-adic absolute value is a measuring rule. A 2-adic number is an object we can measure with that rule. To see the distinction, build a number one binary digit at a time.

### Approximation through agreement

Start with $1,3,7,15,31$. The $n$th number is $2^n-1$. Each step preserves all previously chosen low digits. In the ordinary metric the sequence grows without bound. In the 2-adic metric,

$$|(2^n-1)-(-1)|_2=2^{-n}\to0.$$

Thus the infinite string of ones extending to the left represents $-1$. Its meaning is the limit of finite truncations in this particular metric. There is no assertion that the ordinary infinite sum converges.

### What counts as a number?

A **Cauchy sequence** is a sequence whose sufficiently late terms become arbitrarily close to one another. Completing the rationals means providing a limit for each such sequence, treating two sequences as equivalent if the distance between their corresponding terms tends to zero. Using the usual metric gives the reals. Using $d_p$ gives $\mathbb{Q}_p$.

Inside it the **p-adic integers** $\mathbb{Z}_p$ have absolute value at most one. Equivalently, you can specify one residue at each precision, requiring each higher residue to reduce to the previous one. To see why, choose ordinary representatives. Agreement through precision $q$ makes the tail distances at most $p^{-q}$.

:::note Notation
$\mathbb{Z}_p$ and $\mathbb{Z}/p\mathbb{Z}$ are different. $\mathbb{Z}/p\mathbb{Z}$ has $p$ elements. $\mathbb{Z}_p$ is infinite and contains every ordinary integer. Some books write $\mathbb{Z}_p$ for the residues. This course never does.

### Build one third

Solve $3r\equiv1$ successively modulo 2, 4, 8 and 16. Choose $1,3,3,11$. At each step try the previous answer first, then add the old modulus if needed. An odd multiplier switches the new bit when you make that addition. The same rule continues forever.

:::check
Which residue between 0 and 31 represents one third modulo 32?
Check the previous answer 11 before adding 16.
The product $3\cdot11=33$ already differs from one by 32. The answer stays 11.
11

:::exercise
Can an element of $\mathbb{Z}_2$ solve $2x=1$? Is there a solution in $\mathbb{Q}_2$?
Try reducing the proposed equation modulo two.
Every 2-adic integer gives zero on the left modulo two. The right side gives one. In the larger field $1/2$ works, with 2-adic absolute value two.

## The field of p-adic numbers $\mathbb{Q}_p$ | qp | Trường số p-adic $\mathbb{Q}_p$ | Established

The [padics](#padics) lecture built the $p$-adic integers $\mathbb{Z}_p$ from compatible residues and showed that $1/3$ lies in $\mathbb{Z}_2$. This lecture enlarges $\mathbb{Z}_p$ to a field $\mathbb{Q}_p$ by allowing division by $p$, writes every element as a power of $p$ times a unit, and describes elements by digit expansions. It uses the convergence of series from [Convergence in the p-adic metric](#pconverge) and the inverses modulo $p^n$ from [the Chinese remainder lecture](#crt).

### Digit expansions of p-adic integers

Recall that an element $x\in\mathbb{Z}_p$ is a sequence of residues $x_n\in\{0,1,\dots,p^n-1\}$, one for each $n\ge1$, with $x_{n+1}\equiv x_n\pmod{p^n}$.

Write $x_n$ in base $p$. Since $x_{n+1}$ reduces to $x_n$ modulo $p^n$, the lowest $n$ base-$p$ digits of $x_{n+1}$ are exactly the digits of $x_n$. Each step adds one new digit and never changes the old ones. So $x$ determines a single infinite digit sequence $a_0,a_1,a_2,\dots$ with $a_n\in\{0,\dots,p-1\}$ and

$$x_n=a_0+a_1p+\dots+a_{n-1}p^{n-1}.$$

:::definition p-adic expansion
The **$p$-adic expansion** of $x\in\mathbb{Z}_p$ is $x=\sum_{n\ge0}a_np^n$ with digits $a_n\in\{0,1,\dots,p-1\}$. The series converges in $|\cdot|_p$ because its terms have size at most $p^{-n}$. We write the digits from right to left: $x=\dots a_3a_2a_1a_0$.

Different digit sequences give different elements, because they differ in some residue $x_n$. So every element of $\mathbb{Z}_p$ has exactly one expansion.

:::note Notation
A small number after a string of digits is the base: $44_5=4\cdot5+4=24$. Dots on the left, as in $\dots4444_5$, mean that the digits continue to the left forever.

:::example −1 in Z_5
The residues of $-1$ are $x_n=5^n-1$: $4,\ 24,\ 124,\ 624,\dots$. In base $5$ these are $4,\ 44,\ 444,\ 4444$. So

$$-1=\dots4444_5=\sum_{n\ge0}4\cdot5^n.$$

Check with the geometric series from [pconverge](#pconverge): $\sum_{n\ge0}4\cdot5^n=4\cdot\frac1{1-5}=4\cdot\left(-\frac14\right)=-1.$

Adding $1$ to $\dots4444_5$ carries forever and leaves $\dots0000_5=0$, as it should.

### Units of $\mathbb{Z}_p$

:::definition Unit
An element $u\in\mathbb{Z}_p$ is a **unit** if there is $w\in\mathbb{Z}_p$ with $uw=1$. The set of units is written $\mathbb{Z}_p^\times$.

:::theorem Units are the elements with nonzero last digit
For $x\in\mathbb{Z}_p$ with last digit $a_0$, the following are equivalent: (1) $x$ is a unit; (2) $a_0\neq0$, that is, $p\nmid x_1$; (3) $|x|_p=1$.

:::proof
(1)⇒(2): if $xw=1$, reduce modulo $p$: $a_0w_1\equiv1\pmod p$, so $a_0\neq0$.
(2)⇒(1): if $p\nmid a_0$, then each residue $x_n$ is coprime to $p^n$, so it has an inverse $w_n$ modulo $p^n$ (see [crt](#crt)). Reducing $w_{n+1}$ modulo $p^n$ gives an inverse of $x_{n+1}\equiv x_n$, and inverses are unique, so $w_{n+1}\equiv w_n\pmod{p^n}$. The compatible residues $w_n$ define $w\in\mathbb{Z}_p$ with $xw=1$.
(2)⇔(3): $|x|_p=1$ means $v_p(x)=0$, which means $x$ is not divisible by $p$, which means $a_0\neq0$.

For example, in $\mathbb{Z}_5$ the element $2$ is a unit. The theorem's proof computes $1/2$ residue by residue: $2\cdot3=6\equiv1\pmod5$, $2\cdot13=26\equiv1\pmod{25}$, $2\cdot63=126\equiv1\pmod{125}$. In base $5$, $3=3_5$, $13=23_5$, $63=223_5$, so $\frac12=\dots2223_5$. Check: $3+\sum_{n\ge1}2\cdot5^n=3+2\cdot\frac{5}{1-5}=3-\frac52=\frac12$.

:::theorem Factoring out powers of p
Every nonzero $x\in\mathbb{Z}_p$ can be written uniquely as $x=p^vu$ with an integer $v\ge0$ and a unit $u$. Here $v=v_p(x)$ is the position of the first nonzero digit.

:::proof
If $a_0=\dots=a_{v-1}=0$ and $a_v\neq0$, then $x=p^v(a_v+a_{v+1}p+\dots)$ and the bracket has nonzero last digit, so it is a unit. Uniqueness: $p^vu=p^{v'}u'$ with $v<v'$ would give $u=p^{v'-v}u'$, whose last digit is $0$.

### The field $\mathbb{Q}_p$

:::definition The p-adic numbers
$\mathbb{Q}_p$ is the set of expressions $p^{-k}x$ with $k\ge0$ and $x\in\mathbb{Z}_p$, where $p^{-k}x=p^{-l}y$ means $p^lx=p^ky$ in $\mathbb{Z}_p$. Addition and multiplication follow the rules for fractions. The absolute value extends by $|p^{-k}x|_p=p^{k}|x|_p$.

We state without proof that this field coincides with the completion of $\mathbb{Q}$ for $|\cdot|_p$ described in [padics](#padics), and that it is complete; see F. Q. Gouvêa, *p-adic Numbers: An Introduction*, Chapter 3. It contains $\mathbb{Q}$: a rational $a/b$ with $b=p^kb'$ and $p\nmid b'$ equals $p^{-k}\cdot(a/b')$, and $a/b'\in\mathbb{Z}_p$ because $b'$ is a unit.

$\mathbb{Q}_p$ is a field. A nonzero element is $p^{-k}p^vu=p^{v-k}u$ with $u$ a unit, and its inverse is $p^{k-v}u^{-1}$.

:::theorem Structure of Q_p
Every nonzero $x\in\mathbb{Q}_p$ is uniquely $x=p^vu$ with $v\in\mathbb{Z}$ and $u\in\mathbb{Z}_p^\times$. Then $v_p(x)=v$, $|x|_p=p^{-v}$, and $x$ has a unique expansion with finitely many negative powers:

$$x=\sum_{n\ge v}a_np^n,\qquad a_n\in\{0,\dots,p-1\},\ a_v\neq0.$$

We write the digits with negative index after a point, as in base $p$ notation: $\dots a_2a_1a_0.a_{-1}a_{-2}\dots a_v$.

:::example 1/5 and 1/10 in Q_5
$\frac15=5^{-1}\cdot1$, so $v_5=-1$, $|\tfrac15|_5=5$, and the expansion is $0.1_5$: one digit after the point and zeros to the left.

$\frac1{10}=5^{-1}\cdot\frac12$. Using $\frac12=\dots2223_5$,

$$\frac1{10}=\frac{3}{5}+2+2\cdot5+2\cdot5^2+\dots=\dots222.3_5.$$

Check: $\frac35+2\cdot\frac1{1-5}=\frac35-\frac12=\frac1{10}$. Here $v_5(\tfrac1{10})=-1$ and $|\tfrac1{10}|_5=5$.

### $\mathbb{Z}_p$ as the closed unit ball

Combining the structure theorem with $|x|_p=p^{-v_p(x)}$:

| set | description by size | description by digits |
|---|---|---|
| $\mathbb{Z}_p$ | $|x|_p\le1$ | no digits after the point |
| $\mathbb{Z}_p^\times$ | $|x|_p=1$ | no digits after the point, $a_0\neq0$ |
| $p\mathbb{Z}_p$ | $|x|_p\le p^{-1}$ | $a_0=0$ |
| $p^{-1}\mathbb{Z}_p$ | $|x|_p\le p$ | at most one digit after the point |

So $\mathbb{Z}_p$ is the closed unit ball $B(0,1)$ in $\mathbb{Q}_p$, and the units form the unit sphere. By the ultrametric property from [absvalue](#absvalue), $\mathbb{Z}_p$ is closed under addition: $|x+y|_p\le\max(|x|_p,|y|_p)\le1$. It is closed under multiplication because $|xy|_p=|x|_p|y|_p$.

```python
from fractions import Fraction

def padic_digits(x, p, count=8):
    # returns (v, digits) with x = p**v * (d0 + d1*p + d2*p**2 + ...)
    x, v = Fraction(x), 0
    while x.numerator % p == 0:
        x, v = x / p, v + 1
    while x.denominator % p == 0:
        x, v = x * p, v - 1
    a, b, digits = x.numerator, x.denominator, []
    for _ in range(count):
        d = a * pow(b, -1, p) % p
        digits.append(d)
        a = (a - d * b) // p
    return v, digits

print(padic_digits(-1, 5))               # (0, [4, 4, 4, 4, 4, 4, 4, 4])
print(padic_digits(Fraction(1, 10), 5))  # (-1, [3, 2, 2, 2, 2, 2, 2, 2])
print(padic_digits(Fraction(1, 3), 2))   # (0, [1, 1, 0, 1, 0, 1, 0, 1])
```

The last line lists the digits of $\frac13$ in $\mathbb{Z}_2$, lowest first. Its residues $1,3,3,11$ match the [padics](#padics) lecture. The lab computes the same expansion for any rational and prime.

```lab
padic
```

:::check
What is the last digit $a_0$ of $\frac12$ in $\mathbb{Z}_7$?
Solve $2a_0\equiv1\pmod7$.
$2\cdot4=8\equiv1\pmod7$, so $a_0=4$.
4

:::exercise
Find the first four digits of $\frac14$ in $\mathbb{Z}_5$ and verify the result with a geometric series.
Solve $4x\equiv1$ modulo $5$, $25$, $125$, $625$, or use $-\frac14=1+5+25+\dots$.
The inverses of $4$ are $4$ mod $5$ ($16=3\cdot5+1$), $19$ mod $25$ ($76=3\cdot25+1$), $94$ mod $125$ ($376=3\cdot125+1$) and $469$ mod $625$ ($1876=3\cdot625+1$). In base $5$ these are $4$, $34$, $334$, $3334$, so $\frac14=\dots3334_5$. Check: $4+\sum_{n\ge1}3\cdot5^n=4+3\cdot\frac{5}{1-5}=4-\frac{15}4=\frac14$.

:::exercise
Write $\frac{3}{50}$ as $5^vu$ with $u\in\mathbb{Z}_5^\times$, give $|\frac{3}{50}|_5$, and give its 5-adic expansion.
$50=2\cdot5^2$, and $\frac32$ is a unit in $\mathbb{Z}_5$.
$\frac3{50}=5^{-2}\cdot\frac32$, so $v=-2$ and $|\frac3{50}|_5=25$. From $3\cdot3\equiv4\pmod5$ we get $\frac32\equiv4\pmod5$, and $\frac32=4+\sum_{n\ge1}2\cdot5^n$ since $4+2\cdot\frac5{1-5}=4-\frac52=\frac32$. So $\frac3{50}=4\cdot5^{-2}+2\cdot5^{-1}+2+2\cdot5+\dots=\dots222.24_5$.

### Summary

- Each $x\in\mathbb{Z}_p$ has a unique expansion $\sum_{n\ge0}a_np^n$; the residue $x_n$ is given by the first $n$ digits.
- $x\in\mathbb{Z}_p$ is a unit exactly when its last digit is nonzero, exactly when $|x|_p=1$.
- $\mathbb{Q}_p=\{p^{-k}x: x\in\mathbb{Z}_p\}$ is a field containing $\mathbb{Q}$; every nonzero element is $p^vu$ with $v\in\mathbb{Z}$, $u$ a unit.
- Elements of $\mathbb{Q}_p$ have expansions with finitely many digits after the point; $\mathbb{Z}_p$ is the closed unit ball.

The next lecture, Hensel's lemma, constructs elements of $\mathbb{Z}_p$ as roots of polynomials by choosing one digit at a time.

## Hensel's lemma | hensel | Bổ đề Hensel | Established

This lecture proves Hensel's lemma: a root of a polynomial modulo $p$ that is not a double root extends, one $p$-adic digit at a time, to a unique root in $\mathbb{Z}_p$. It uses the description of $\mathbb{Z}_p$ by compatible residues from [padics](#padics) and the digit expansions of [qp](#qp). As an application we construct $\sqrt2$ in $\mathbb{Z}_7$, which completes the incompleteness argument of [pconverge](#pconverge), and $\sqrt{-1}$ in $\mathbb{Z}_5$.

### The problem: from mod $p$ to mod $p^n$

Let $f(x)=c_dx^d+\dots+c_1x+c_0$ be a polynomial with integer coefficients, and let $f'(x)=dc_dx^{d-1}+\dots+c_1$ be its formal derivative.

:::definition Root modulo p^n, and lift
An integer $a$ is a **root of $f$ modulo $p^n$** if $f(a)\equiv0\pmod{p^n}$. A root $b$ modulo $p^{n+1}$ is a **lift** of a root $a$ modulo $p^n$ if $b\equiv a\pmod{p^n}$.

A root of $f$ in $\mathbb{Z}_p$ is the same as a compatible sequence of roots: residues $a_n$ modulo $p^n$, each a lift of the previous one. The question is when a root modulo $p$ can be lifted at every step.

### Taylor expansion with integer coefficients

:::theorem Integer Taylor expansion
For integers $a$ and $h$, $f(a+h)=f(a)+f'(a)h+h^2g$ for some integer $g$.

:::note Notation
$\binom kj=\frac{k!}{j!\,(k-j)!}$ is the number of ways to choose $j$ objects from $k$. It is the coefficient of $a^{k-j}h^j$ in $(a+h)^k$. For example $\binom42=6$.

:::proof
It suffices to check one power $x^k$, since both sides are additive in $f$. By the binomial theorem, $(a+h)^k=a^k+ka^{k-1}h+\sum_{j\ge2}\binom kj a^{k-j}h^j$. The binomial coefficients are integers, and every term of the last sum contains $h^2$.

We apply this with $h=tp^n$. Then $h^2=t^2p^{2n}$ is divisible by $p^{n+1}$ because $2n\ge n+1$ for $n\ge1$. So

$$f(a+tp^n)\equiv f(a)+tp^nf'(a)\pmod{p^{n+1}}.$$

### Hensel's lemma and its proof

:::theorem Hensel's lemma (simple roots)
Let $f$ have integer coefficients, $p$ a prime, and $a$ an integer with $f(a)\equiv0\pmod p$ and $f'(a)\not\equiv0\pmod p$. Then there is exactly one $\alpha\in\mathbb{Z}_p$ with $f(\alpha)=0$ and $\alpha\equiv a\pmod p$.

:::proof
Set $a_1=a$. Suppose $a_n$ is a root modulo $p^n$ with $a_n\equiv a\pmod p$. Every lift has the form $a_n+tp^n$ with $t\in\{0,\dots,p-1\}$. Write $f(a_n)=p^nc$ with $c$ an integer. By the Taylor congruence, $f(a_n+tp^n)\equiv p^n\bigl(c+tf'(a_n)\bigr)\pmod{p^{n+1}}$. This is $0$ modulo $p^{n+1}$ exactly when $c+tf'(a_n)\equiv0\pmod p$. Since $a_n\equiv a$, $f'(a_n)\equiv f'(a)\not\equiv0\pmod p$, so $f'(a_n)$ is invertible modulo $p$ and there is exactly one solution $t\equiv-c\cdot f'(a_n)^{-1}\pmod p$. Thus each root has exactly one lift. The resulting compatible sequence $(a_n)$ defines $\alpha\in\mathbb{Z}_p$ with $f(\alpha)\equiv0\pmod{p^n}$ for all $n$, so $|f(\alpha)|_p\le p^{-n}$ for all $n$ and $f(\alpha)=0$. Any other root congruent to $a$ modulo $p$ gives a compatible sequence of lifts, which must agree with $(a_n)$ at every step.

The lifting rule is a **Newton step**. With $c=f(a_n)/p^n$,

$$a_{n+1}=a_n+tp^n,\qquad t\equiv-\frac{f(a_n)}{p^n}\cdot f'(a_n)^{-1}\pmod p,$$

which is the $p$-adic form of Newton's method $x\mapsto x-f(x)/f'(x)$.

```mermaid
flowchart LR
  A["root a mod p"] --> B["f'(a) nonzero mod p?"]
  B --> C["solve for t mod p"]
  C --> D["lift a + t p^n"]
  D --> E["root mod p^(n+1)"]
```

### Worked example: the square root of 2 in $\mathbb{Z}_7$

Take $f(x)=x^2-2$, $f'(x)=2x$, $p=7$. Since $3^2=9=7+2$, $a_1=3$ is a root modulo $7$, and $f'(3)=6\not\equiv0\pmod7$. The inverse of $6$ modulo $7$ is $6$, because $36=5\cdot7+1$.

:::example Lift to mod 49
$f(3)=7$, so $c=7/7=1$. Then $t\equiv-1\cdot6=-6\equiv1\pmod7$.

$$a_2=3+1\cdot7=10,\qquad 10^2-2=98=2\cdot49.$$

:::example Lift to mod 343
$f(10)=98$, so $c=98/49=2$. Now $f'(10)=20\equiv6\pmod7$, with inverse $6$. Then $t\equiv-2\cdot6=-12\equiv2\pmod7$.

$$a_3=10+2\cdot49=108,\qquad 108^2-2=11664-2=11662=34\cdot343.$$

One more step gives $a_4=2166$, and $2166^2-2=4691554=1954\cdot2401$. The digits so far: $3=3_7$, $10=13_7$, $108=213_7$, $2166=6213_7$. So

$$\sqrt2=\dots6213_7\in\mathbb{Z}_7.$$

Starting from the other root $a_1=4\equiv-3$ gives $-\sqrt2$. These are the integers used in [pconverge](#pconverge), so the Cauchy sequence there exists for every $n$.

### Worked example: the square root of −1 in $\mathbb{Z}_5$

Take $f(x)=x^2+1$, $p=5$. Since $2^2+1=5$, $a_1=2$ is a root modulo $5$, and $f'(2)=4\not\equiv0$. The inverse of $4$ modulo $5$ is $4$.

$$\begin{aligned}a_2:&\ c=f(2)/5=1,\ t\equiv-1\cdot4\equiv1,\ a_2=2+5=7,\ 7^2+1=50=2\cdot25.\\a_3:&\ c=f(7)/25=2,\ f'(7)=14\equiv4,\ t\equiv-2\cdot4=-8\equiv2,\ a_3=7+2\cdot25=57,\\&\ 57^2+1=3250=26\cdot125.\end{aligned}$$

So $\mathbb{Z}_5$ contains a square root of $-1$, with digits $\dots212_5$ (since $57=2\cdot25+1\cdot5+2$). In particular $\mathbb{Q}_5$ is not an ordered field: no ordering can have $x^2=-1<0$ for a square.

```python
def hensel_lift(f, df, a, p, steps):
    # lifts a root a of f mod p to roots mod p**2, ..., p**(steps+1)
    roots, k = [a], 1
    for _ in range(steps):
        pk = p**k
        t = (-(f(a) // pk) * pow(df(a), -1, p)) % p
        a = a + t * pk
        k += 1
        roots.append(a)
    return roots

print(hensel_lift(lambda x: x*x - 2, lambda x: 2*x, 3, 7, 3))  # [3, 10, 108, 2166]
print(hensel_lift(lambda x: x*x + 1, lambda x: 2*x, 2, 5, 3))  # [2, 7, 57, 182]
```

The lab shows the successive lifts of a square root modulo $p^k$ and the digit added at each step.

```lab
hensel
```

:::warning The derivative condition matters
The congruence $x^2\equiv5\pmod2$ has the root $1$, but $f'(1)=2\equiv0\pmod2$. The root does not lift far: every odd square is $\equiv1\pmod8$ (check $1,9,25,49$), and $5\not\equiv1\pmod8$. So $5$ has no square root in $\mathbb{Z}_2$. When $f'(a)\equiv0\pmod p$, a root may lift to many roots or to none.

:::check
Lifting the root $3$ of $x^2+1$ modulo $5$, what is the root modulo $25$?
Compute $c=f(3)/5$ and $t\equiv-c\cdot f'(3)^{-1}\pmod5$.
$f(3)=10$, $c=2$, $f'(3)=6\equiv1$, so $t\equiv-2\equiv3$ and $a_2=3+15=18$. Check: $18^2+1=325=13\cdot25$.
18

:::exercise
Lift the root $18$ of $x^2+1$ from modulo $25$ to modulo $125$, and compare with the root $57$ found above.
$f(18)=325$, so $c=13$; $f'(18)=36\equiv1\pmod5$.
$t\equiv-13\equiv2\pmod5$, so $a_3=18+2\cdot25=68$. Check: $68^2+1=4625=37\cdot125$. Also $57+68=125$, so $68\equiv-57\pmod{125}$: the two roots are negatives of each other, as $\pm\sqrt{-1}$ should be.

:::exercise
Show that $x^3\equiv2\pmod5$ has the root $3$, check the derivative condition, and lift the root to modulo $125$.
$f(x)=x^3-2$, $f'(x)=3x^2$.
$3^3-2=25\equiv0\pmod5$ and $f'(3)=27\equiv2\not\equiv0$. Modulo $25$: $c=25/5=5\equiv0$, so $t=0$ and $a_2=3$ (indeed $25\equiv0\pmod{25}$). Modulo $125$: $c=25/25=1$, the inverse of $2$ mod $5$ is $3$, so $t\equiv-3\equiv2$ and $a_3=3+2\cdot25=53$. Check: $53^3-2=148877-2=148875=1191\cdot125$.

### Summary

- A root of $f$ in $\mathbb{Z}_p$ is a compatible sequence of roots modulo $p^n$.
- Integer Taylor expansion gives $f(a+tp^n)\equiv f(a)+tp^nf'(a)\pmod{p^{n+1}}$.
- Hensel: if $f(a)\equiv0$ and $f'(a)\not\equiv0\pmod p$, there is exactly one root $\alpha\in\mathbb{Z}_p$ with $\alpha\equiv a\pmod p$, found by $p$-adic Newton steps.
- $\sqrt2\in\mathbb{Z}_7$ has residues $3,10,108,2166$; $\sqrt{-1}\in\mathbb{Z}_5$ has residues $2,7,57,182$.
- Without the derivative condition lifting can fail, as for $x^2=5$ in $\mathbb{Z}_2$.

The next lecture, Ostrowski's theorem, shows that the absolute values $|\cdot|_p$ and $|\cdot|_\infty$ are essentially the only ones on $\mathbb{Q}$.

## Ostrowski's theorem | ostrowski | Định lý Ostrowski | Established

[Absolute values on the rationals](#absvalue) gave a list of absolute values on $\mathbb{Q}$: the usual one $|\cdot|_\infty$, one $|\cdot|_p$ for each prime $p$, and the trivial one. Ostrowski's theorem says this list is complete, once we identify absolute values that define the same notion of convergence. This lecture defines that identification, proves the non-archimedean half of the theorem, states the archimedean half with a reference, and introduces the word *place*.

### Equivalent absolute values

:::definition Equivalent absolute values
Two absolute values $|\cdot|_1$ and $|\cdot|_2$ on $\mathbb{Q}$ are **equivalent** if there is a real number $s>0$ with $|x|_2=|x|_1^{\,s}$ for all $x\in\mathbb{Q}$.

Equivalent absolute values have the same convergent sequences, since $|a_n-a|_1\to0$ exactly when $|a_n-a|_1^{\,s}\to0$. They also have the same Cauchy sequences, so they have the same completion.

:::example A rescaled 2-adic absolute value
Define $\|x\|=4^{-v_2(x)}$ for $x\neq0$ and $\|0\|=0$. Then $\|x\|=(2^{-v_2(x)})^2=|x|_2^{\,2}$, so $\|\cdot\|$ is equivalent to $|\cdot|_2$ with $s=2$. For instance $\|12\|=4^{-2}=\tfrac1{16}$ and $|12|_2^{\,2}=(\tfrac14)^2=\tfrac1{16}$.

:::warning Not every power is an absolute value
For a non-archimedean $|\cdot|$, every power $|\cdot|^s$ with $s>0$ is again a non-archimedean absolute value, because $t\mapsto t^s$ is increasing. For $|\cdot|_\infty$ this fails when $s>1$: with $s=2$, $|1+1|_\infty^{\,2}=4>|1|_\infty^{\,2}+|1|_\infty^{\,2}=2$. The powers $|\cdot|_\infty^{\,s}$ with $0<s\le1$ are absolute values.

### The theorem

:::theorem Ostrowski's theorem
Every nontrivial absolute value on $\mathbb{Q}$ is equivalent to exactly one of $|\cdot|_\infty$ or $|\cdot|_p$ for a prime $p$.

The word "exactly" holds because no two absolute values on the list are equivalent. For two primes $p\neq q$: $|p|_p=p^{-1}<1$ but $|p|_q=1$, and $1^s=1$ for every $s$. Also $|2|_\infty=2>1$, while $|2|_p\le1$ for every prime.

The proof splits by the size of integers. First we show that "non-archimedean" can be tested on integers alone.

:::theorem Integer test for the strong triangle inequality
An absolute value $|\cdot|$ on $\mathbb{Q}$ is non-archimedean if and only if $|n|\le1$ for every integer $n$.

:::proof
If $|\cdot|$ is non-archimedean, then $|n|=|1+\dots+1|\le|1|=1$ for $n>0$, and $|-n|=|n|$. Conversely, assume $|n|\le1$ for all integers $n$, and let $x,y\in\mathbb{Q}$ with $M=\max(|x|,|y|)$. For every $N\ge1$, by the binomial theorem and the triangle inequality, $|x+y|^N=\bigl|\sum_{k=0}^N\binom Nk x^ky^{N-k}\bigr|\le\sum_{k=0}^N\bigl|\binom Nk\bigr|\,|x|^k|y|^{N-k}\le(N+1)M^N$. Taking $N$-th roots, $|x+y|\le(N+1)^{1/N}M$. As $N\to\infty$, $(N+1)^{1/N}\to1$, so $|x+y|\le M$.

So the archimedean absolute values are exactly those with some integer $n$ satisfying $|n|>1$.

### Proof of the non-archimedean case

Let $|\cdot|$ be a nontrivial non-archimedean absolute value on $\mathbb{Q}$. By the integer test, $|n|\le1$ for all $n\in\mathbb{Z}$.

**Step 1: some integer has $|n|<1$.** If $|n|=1$ for every nonzero integer, then $|a/b|=|a|/|b|=1$ for every nonzero rational, and $|\cdot|$ would be trivial.

**Step 2: the set $I=\{n\in\mathbb{Z}:|n|<1\}$ is a prime ideal.**

:::proof
*Ideal.* If $m,n\in I$, then $|m+n|\le\max(|m|,|n|)<1$, so $m+n\in I$. If $n\in I$ and $k\in\mathbb{Z}$, then $|kn|=|k|\,|n|\le|n|<1$, so $kn\in I$. Also $0\in I$.
*Proper.* $|1|=1$, so $1\notin I$.
*Prime.* If $ab\in I$ then $|a|\,|b|<1$. Both factors are at most $1$, so at least one is less than $1$, that is, $a\in I$ or $b\in I$.

**Step 3: $I=p\mathbb{Z}$ for a prime $p$.** Let $p$ be the smallest positive element of $I$; it exists by Step 1. Divide any $n\in I$ by $p$: $n=pq+r$ with $0\le r<p$. Then $r=n-pq\in I$, and minimality forces $r=0$. So $I=p\mathbb{Z}$. If $p=ab$ with $1<a,b<p$, primality of $I$ puts $a$ or $b$ in $I$, contradicting minimality. So $p$ is prime.

:::note Notation
$\log_pc$ is the real number with $p^{\log_pc}=c$. It is the ordinary logarithm in base $p$. Nothing in it is $p$-adic.

**Step 4: identify the absolute value.** Set $c=|p|$, so $0<c<1$, and write $c=p^{-s}$ with $s=-\log_p c>0$. For a nonzero integer $n=p^vm$ with $p\nmid m$, we have $m\notin I$, so $|m|=1$ and

$$|n|=|p|^v|m|=c^{v}=p^{-sv}=\bigl(p^{-v_p(n)}\bigr)^s=|n|_p^{\,s}.$$

For a rational $a/b$, divide: $|a/b|=|a|_p^{\,s}/|b|_p^{\,s}=|a/b|_p^{\,s}$. So $|\cdot|$ is equivalent to $|\cdot|_p$.

:::example Recovering p and s
Suppose an absolute value $|\cdot|$ on $\mathbb{Q}$ satisfies $|n|\le1$ for all integers, $|3|=\tfrac19$, and $|m|=1$ for every integer $m$ not divisible by $3$. Then $I=3\mathbb{Z}$, $c=\tfrac19=3^{-2}$, so $s=2$ and $|x|=|x|_3^{\,2}$. For example $|18|=|2|\cdot|3|^2=1\cdot\tfrac1{81}$, and $|18|_3^{\,2}=(\tfrac19)^2=\tfrac1{81}$.

### The archimedean case

:::theorem Archimedean case
If $|\cdot|$ is an absolute value on $\mathbb{Q}$ with $|n|>1$ for some integer $n$, then there is $s$ with $0<s\le1$ and $|x|=|x|_\infty^{\,s}$ for all $x\in\mathbb{Q}$.

We state this without proof. The standard argument compares the base-$m$ and base-$n$ expansions of large powers $n^k$ and shows that $|n|^{1/\log n}$ does not depend on $n\ge2$. A complete proof is in F. Q. Gouvêa, *p-adic Numbers: An Introduction* (Springer, Universitext), Chapter 3, and in N. Koblitz, *p-adic Numbers, p-adic Analysis, and Zeta-Functions*, Chapter I.

### Places

:::definition Place
A **place** of $\mathbb{Q}$ is an equivalence class of nontrivial absolute values on $\mathbb{Q}$. By Ostrowski's theorem the places are $\infty$ and the primes $2,3,5,7,\dots$. The place $\infty$ is called **archimedean** or **infinite**; the primes are the **finite** places.

Each place $v$ gives a completion of $\mathbb{Q}$, written $\mathbb{Q}_v$.

```mermaid
flowchart TD
  Q["rationals Q"] --> R["place ∞: completion R"]
  Q --> Q2["place 2: completion Q_2"]
  Q --> Q3["place 3: completion Q_3"]
  Q --> Q5["place 5: completion Q_5"]
```

With this vocabulary, the [product formula](#absvalue) reads: for nonzero $x\in\mathbb{Q}$, using the normalized representatives $|\cdot|_\infty$ and $|\cdot|_p$, the product of $|x|_v$ over all places $v$ is $1$. The product formula singles out these normalizations: replacing $|\cdot|_3$ by $|\cdot|_3^{\,2}$ would break it, as $x=3$ shows ($3\cdot\tfrac19\neq1$). The [places](#places) lecture in Stage 9 extends the notion of place to number fields.

:::check
If $|\cdot|$ is equivalent to $|\cdot|_5$ and $|5|=\tfrac1{25}$, what is the exponent $s$ with $|x|=|x|_5^{\,s}$?
Compare $|5|$ with $|5|_5=\tfrac15$.
$\tfrac1{25}=(\tfrac15)^s$ gives $s=2$.
2

:::exercise
Let $|\cdot|$ be a non-archimedean absolute value on $\mathbb{Q}$ with $|2|=\tfrac12$. Find $|12|$, $|7|$ and $|\tfrac3{8}|$.
Find the prime $p$ from Step 3 and the exponent $s$ from Step 4.
$|2|<1$ puts $2$ in $I$, and $2$ is the smallest positive element of $I$ since $1\notin I$, so $I=2\mathbb{Z}$ and $|\cdot|=|\cdot|_2^{\,s}$ with $2^{-s}=\tfrac12$, so $s=1$. Then $|12|=\tfrac14$, $|7|=1$, $|\tfrac38|=8$.

:::exercise
Show that no absolute value on $\mathbb{Q}$ satisfies both $|2|<1$ and $|3|<1$.
Use the integer test and Step 2.
If $|2|<1$ then $|\cdot|$ is non-archimedean by the integer test, since an archimedean one is equivalent to $|\cdot|_\infty^{\,s}$ and has $|2|=2^s>1$. Then $I$ contains $2$ and $3$, hence $3-2=1$, which contradicts $|1|=1$.

### Summary

- Absolute values $|\cdot|_1,|\cdot|_2$ are equivalent if $|\cdot|_2=|\cdot|_1^{\,s}$ for some $s>0$; equivalent absolute values have the same convergent sequences.
- An absolute value on $\mathbb{Q}$ is non-archimedean exactly when $|n|\le1$ for all integers $n$.
- Ostrowski: every nontrivial absolute value on $\mathbb{Q}$ is equivalent to $|\cdot|_\infty$ or to exactly one $|\cdot|_p$.
- In the non-archimedean case, $\{n:|n|<1\}$ is a prime ideal $p\mathbb{Z}$, and $|\cdot|=|\cdot|_p^{\,s}$ with $|p|=p^{-s}$.
- A place of $\mathbb{Q}$ is an equivalence class: $\infty,2,3,5,\dots$; each place has a completion $\mathbb{R}$ or $\mathbb{Q}_p$.

The next lecture works over the completions $\mathbb{Z}_p$ and asks when a matrix with $p$-adic integer entries is invertible.

## Matrices over $\mathbb{Z}_p$ and divisibility of determinants | padicmatrix | Ma trận trên $\mathbb{Z}_p$ và tính chia hết của định thức | Established

This lecture returns to matrices, now with entries in $\mathbb{Z}$ or in the $p$-adic integers $\mathbb{Z}_p$ from [qp](#qp). It proves that a matrix over $\mathbb{Z}_p$ is invertible exactly when its determinant is a unit, exactly when its reduction modulo $p$ is invertible. It then uses the Smith normal form to measure, prime by prime, how far an integer matrix is from being invertible. The determinant and minors come from [Determinants and minors](#minors).

### Matrices over $\mathbb{Z}_p$ and reduction modulo $p$

:::definition Matrices over a ring
For a commutative ring $R$ (such as $\mathbb{Z}$, $\mathbb{Z}_p$, $\mathbb{Q}_p$ or $\mathbb{F}_p=\mathbb{Z}/p\mathbb{Z}$), $M_n(R)$ is the set of $n\times n$ matrices with entries in $R$. A matrix $A\in M_n(R)$ is **invertible over $R$** if there is $B\in M_n(R)$ with $AB=BA=I_n$.

The word "over" matters. The matrix $[2]$ is invertible over $\mathbb{Q}$, with inverse $[\tfrac12]$, but not over $\mathbb{Z}$, as in [What is arithmetic?](#arithmetic).

:::definition Reduction modulo p
For $A\in M_n(\mathbb{Z}_p)$, the **reduction** $\bar A\in M_n(\mathbb{F}_p)$ replaces each entry by its last $p$-adic digit, that is, its residue modulo $p$.

:::note Notation
- A **permutation** $\sigma$ of $\{1,\dots,n\}$ is a reordering, and $\sigma(i)$ is the number in place $i$. Its **sign** $\operatorname{sgn}(\sigma)$ is $1$ if an even number of swaps produces it and $-1$ if an odd number does.
- $\overline a$ is the residue of the number $a$ modulo $p$, in the same way as $\bar A$ for matrices.

The determinant is a polynomial in the entries with integer coefficients. For $2\times2$ matrices it is $ad-bc$; for $n\times n$ it is the [permutation formula](#determinants), also called the Leibniz sum, $\sum_\sigma\operatorname{sgn}(\sigma)a_{1\sigma(1)}\cdots a_{n\sigma(n)}$ over permutations $\sigma$. Reduction modulo $p$ respects sums and products, so

$$\det(\bar A)=\overline{\det A}\quad\text{in }\mathbb{F}_p.$$

:::example Reducing a 2×2 matrix
Let

$$A=\begin{bmatrix}1&2\\3&4\end{bmatrix},\qquad\det A=1\cdot4-2\cdot3=-2.$$

Modulo $3$: $\bar A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$ and $\det\bar A=1$. Also $-2\equiv1\pmod3$. Modulo $2$: $\bar A=\begin{bmatrix}1&0\\1&0\end{bmatrix}$ and $\det\bar A=0$. Also $-2\equiv0\pmod2$.

### When is a matrix over $\mathbb{Z}_p$ invertible?

For a $2\times2$ matrix, the **adjugate** is

$$\operatorname{adj}\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}d&-b\\-c&a\end{bmatrix},\qquad A\cdot\operatorname{adj}A=\operatorname{adj}A\cdot A=(\det A)I_2.$$

For $n\times n$ matrices the adjugate has as its $(i,j)$ entry the signed $(n-1)\times(n-1)$ minor $(-1)^{i+j}\det A_{(j,i)}$, where $A_{(j,i)}$ deletes row $j$ and column $i$. The identity $A\operatorname{adj}A=\operatorname{adj}A\,A=(\det A)I_n$ holds over every commutative ring; we use it without proof. The entries of $\operatorname{adj}A$ are polynomials in the entries of $A$ with integer coefficients, so $\operatorname{adj}A\in M_n(\mathbb{Z}_p)$ whenever $A\in M_n(\mathbb{Z}_p)$.

:::theorem Invertibility over Z_p
For $A\in M_n(\mathbb{Z}_p)$ the following are equivalent: (1) $A$ is invertible over $\mathbb{Z}_p$; (2) $\det A$ is a unit of $\mathbb{Z}_p$, that is, $|\det A|_p=1$; (3) $\bar A$ is invertible over $\mathbb{F}_p$.

:::proof
(1)⇒(2): $AB=I_n$ gives $\det A\cdot\det B=1$ with $\det B\in\mathbb{Z}_p$, so $\det A$ is a unit.
(2)⇒(1): $B=(\det A)^{-1}\operatorname{adj}A$ has entries in $\mathbb{Z}_p$ and $AB=BA=I_n$.
(2)⇔(3): by [qp](#qp), $\det A$ is a unit exactly when its last digit is nonzero, that is, $\overline{\det A}\neq0$. Since $\det\bar A=\overline{\det A}$ and $\mathbb{F}_p$ is a field, this holds exactly when $\bar A$ is invertible over $\mathbb{F}_p$.

:::example The same matrix at two primes
For $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$, the inverse over $\mathbb{Q}$ is

$$A^{-1}=\frac{1}{-2}\begin{bmatrix}4&-2\\-3&1\end{bmatrix}=\begin{bmatrix}-2&1\\ \tfrac32&-\tfrac12\end{bmatrix}.$$

At $p=3$: $|-2|_3=1$, and the entries $\tfrac32$, $-\tfrac12$ have denominator $2$, a unit in $\mathbb{Z}_3$. So $A$ is invertible over $\mathbb{Z}_3$. At $p=2$: $|-2|_2=\tfrac12<1$, and $|\tfrac32|_2=2>1$, so $A^{-1}\notin M_2(\mathbb{Z}_2)$. Both agree with the reductions computed above.

Over $\mathbb{Z}$ itself the same proof shows: $A\in M_n(\mathbb{Z})$ is invertible over $\mathbb{Z}$ exactly when $\det A=\pm1$, the units of $\mathbb{Z}$. An integer matrix is invertible over $\mathbb{Z}_p$ exactly when $p\nmid\det A$, so it is invertible over every $\mathbb{Z}_p$ exactly when $\det A=\pm1$.

### The 2-adic size of a determinant

For $A\in M_n(\mathbb{Z})$ with $\det A\neq0$, the number $v_2(\det A)$ counts the factors of $2$ in the determinant. It is $0$ exactly when $A$ is invertible over $\mathbb{Z}_2$.

:::theorem Matrices congruent to the identity modulo 2
If $A\in M_n(\mathbb{Z})$ and every entry of $A-I_n$ is even, then $\det A$ is odd. In particular $\det A\neq0$, so $A$ has full rank over $\mathbb{Q}$, and $A$ is invertible over $\mathbb{Z}_2$.

:::proof
Here $\bar A=I_n$ in $M_n(\mathbb{F}_2)$, so $\overline{\det A}=\det\bar A=\det I_n=1$. Thus $\det A\equiv1\pmod2$, so it is odd and in particular nonzero. Apply the invertibility theorem with $p=2$.

:::example Two matrices congruent to I modulo 2
Both matrices below have odd diagonal entries and even off-diagonal entries.

$$\det\begin{bmatrix}3&2\\4&5\end{bmatrix}=15-8=7,\qquad\det\begin{bmatrix}1&2\\2&1\end{bmatrix}=1-4=-3.$$

Both determinants are odd. The second matrix is invertible over $\mathbb{Z}_2$ but not over $\mathbb{Z}$, since $-3\neq\pm1$; its inverse $\tfrac1{-3}\begin{bmatrix}1&-2\\-2&1\end{bmatrix}$ has denominators $3$, which are units in $\mathbb{Z}_2$.

This is the argument used in [Step 2 of the elementary proof](#lower): a matrix that equals the identity modulo $2$ has odd, hence nonzero, determinant.

### Smith normal form

:::theorem Smith normal form
For every $A\in M_n(\mathbb{Z})$ there are $U,V\in M_n(\mathbb{Z})$ with $\det U,\det V=\pm1$ such that $UAV=\operatorname{diag}(d_1,\dots,d_n)$ with integers $d_i\ge0$ and $d_1\mid d_2\mid\dots\mid d_n$. The $d_i$, called the **invariant factors**, are uniquely determined by $A$. For each $k$, $d_1d_2\cdots d_k$ equals the gcd of all $k\times k$ minors of $A$.

We state this without proof; see any text on modules over principal ideal domains, for example D. S. Dummit and R. M. Foote, *Abstract Algebra*, Chapter 12. Multiplying by $U$ and $V$ corresponds to integer row and column operations: swapping two rows, adding an integer multiple of one row to another, multiplying a row by $-1$, and the same for columns.

:::example Smith normal form of a 2×2 matrix
Let $A=\begin{bmatrix}2&4\\6&8\end{bmatrix}$, with $\det A=16-24=-8$.

$$\begin{bmatrix}2&4\\6&8\end{bmatrix}\xrightarrow{R_2-3R_1}\begin{bmatrix}2&4\\0&-4\end{bmatrix}\xrightarrow{C_2-2C_1}\begin{bmatrix}2&0\\0&-4\end{bmatrix}\xrightarrow{-R_2}\begin{bmatrix}2&0\\0&4\end{bmatrix}.$$

So $d_1=2$, $d_2=4$, and $2\mid4$. Minor check: the gcd of the entries $2,4,6,8$ is $2=d_1$, and the only $2\times2$ minor is $-8$, so $d_1d_2=8$.

Since $U$ and $V$ are invertible over every $\mathbb{Z}_p$, the invariant factors give the structure of $A$ at each prime. In $\mathbb{Z}_p$ write $d_i=p^{a_i}u_i$ with $u_i$ a unit; the units can be absorbed into $U$. Then:

- $v_p(\det A)=a_1+a_2+\dots+a_n$;
- the rank of $\bar A$ over $\mathbb{F}_p$ equals the number of $i$ with $a_i=0$;
- $A$ is invertible over $\mathbb{Z}_p$ exactly when all $a_i=0$.

| matrix | invariant factors | $v_2$ of $d_i$ | $v_3$ of $d_i$ | rank mod 2 | rank mod 3 |
|---|---|---|---|---|---|
| $\begin{bmatrix}2&4\\6&8\end{bmatrix}$ | $2,4$ | $1,2$ | $0,0$ | $0$ | $2$ |
| $\begin{bmatrix}1&2\\3&4\end{bmatrix}$ | $1,2$ | $0,1$ | $0,0$ | $1$ | $2$ |

The list $(a_1,\dots,a_n)$ is finer than $v_p(\det A)$. The matrices $\operatorname{diag}(1,4)$ and $\operatorname{diag}(2,2)$ both have determinant $4$, but at $p=2$ the first has exponents $(0,2)$ and rank $1$ modulo $2$, while the second has $(1,1)$ and rank $0$ modulo $2$. The exponents record how singular the matrix is "at $p$".

```python
from math import gcd

def snf_2x2(a, b, c, d):
    # invariant factors (d1, d2) of [[a, b], [c, d]], using the minor formula
    d1 = gcd(gcd(a, b), gcd(c, d))
    det = abs(a * d - b * c)
    return (d1, det // d1) if d1 else (0, 0)

print(snf_2x2(2, 4, 6, 8))   # (2, 4)
print(snf_2x2(1, 2, 3, 4))   # (1, 2)
print(snf_2x2(4, 6, 2, 8))   # (2, 10)
```

:::check
What is $v_2$ of the determinant of $\begin{bmatrix}6&2\\2&4\end{bmatrix}$?
Compute $ad-bc$ and factor out powers of 2.
$\det=24-4=20=2^2\cdot5$, so $v_2=2$.
2

:::exercise
Find the Smith normal form of $\begin{bmatrix}4&6\\2&8\end{bmatrix}$ by row and column operations, and give the exponents $a_i$ at $p=2$ and at $p=5$.
Swap the rows first so that the entry $2$ is in the top left corner.
Swap rows: $\begin{bmatrix}2&8\\4&6\end{bmatrix}$. $R_2-2R_1$: $\begin{bmatrix}2&8\\0&-10\end{bmatrix}$. $C_2-4C_1$: $\begin{bmatrix}2&0\\0&-10\end{bmatrix}$. $-R_2$: $\operatorname{diag}(2,10)$. Check: gcd of entries is $2$ and $\lvert\det\rvert=\lvert32-12\rvert=20=2\cdot10$. At $p=2$ the exponents are $(1,1)$; at $p=5$ they are $(0,1)$, so the reduction modulo $5$ has rank $1$.

:::exercise
Let $A\in M_n(\mathbb{Z})$ with all entries of $A-I_n$ divisible by $4$. Show that $\det A\equiv1\pmod4$ and that $v_2(\det A)=0$.
Reduce modulo 4 and use that the determinant is an integer polynomial in the entries.
Reduction modulo $4$ respects sums and products, and $A\equiv I_n$ entrywise modulo $4$, so $\det A\equiv\det I_n=1\pmod4$. Then $\det A$ is odd, so $v_2(\det A)=0$ and $A$ is invertible over $\mathbb{Z}_2$.

### Summary

- Reduction modulo $p$ commutes with the determinant: $\det\bar A=\overline{\det A}$.
- $A\in M_n(\mathbb{Z}_p)$ is invertible over $\mathbb{Z}_p$ iff $|\det A|_p=1$ iff $\bar A$ is invertible over $\mathbb{F}_p$; the inverse is $(\det A)^{-1}\operatorname{adj}A$.
- A matrix congruent to $I_n$ modulo $2$ has odd determinant, hence full rank.
- Smith normal form $UAV=\operatorname{diag}(d_1,\dots,d_n)$ with $d_1\mid\dots\mid d_n$; the exponents $v_p(d_i)$ measure how singular $A$ is at $p$ and add up to $v_p(\det A)$.

Stage 9 begins with equations over $\mathbb{Z}$ and $\mathbb{Q}$, and uses reduction modulo $p$ and $p$-adic solvability from this stage as local tests.
