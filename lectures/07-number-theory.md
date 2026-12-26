# 7. Number theory | Divisibility, primes, modular arithmetic and quadratic reciprocity

## What is arithmetic? | arithmetic | Số học là gì?

The equation $2x=3$ has the solution $x=3/2$ in the rationals and no solution in the integers. Which equations have solutions depends on which numbers are allowed. This lecture names the number systems used in the rest of the course.

### From operations to structure

**Arithmetic** begins with calculations such as addition, subtraction, multiplication and division. In higher mathematics, an arithmetic question often concerns integer or rational solutions, divisibility, or behaviour at a prime. We have to say which numbers and operations are allowed.

The integers $\mathbb{Z}$ include zero and negative whole numbers. Sums, differences and products of integers remain integers. This is an example of a **ring** ([rings](#rings)). In the commutative rings we use, addition and multiplication obey their usual associative, commutative and distributive laws, with zero, one and additive inverses.

A **field** also permits division by every nonzero element. The rationals $\mathbb{Q}$ are fractions of integers with nonzero denominator. They form a field, as do the reals $\mathbb{R}$. You can solve $2x=3$ in either field. You cannot solve it in $\mathbb{Z}$.

### Bring a matrix back

Consider the one-entry matrix $[2]$. As a map on real numbers it reaches every real number. As a map from integers to integers it reaches just the even numbers. It has exactly the same entries in both descriptions.

Over a field we can divide a nonzero pivot during elimination. Over the integers, dividing by two can introduce fractions. If denominators matter, recording rank alone discards useful information.

:::check
How many integers $x$ satisfy $3x=8$?
Look at the multiples of three on either side of eight.
They are six and nine, so there are zero integer solutions. There is one rational solution $8/3$.
0

:::exercise
Describe exactly which integer pairs the diagonal matrix with entries 2 and 3 can reach from integer inputs.
Write its output as $(2x,3y)$.
The first coordinate must be even and the second a multiple of three. Conversely any such pair $(a,b)$ is reached by $(a/2,b/3)$, which is integral by assumption.

## Divisibility, gcd and Euclid's algorithm | euclid | Tính chia hết, ước chung lớn nhất và thuật toán Euclid | Established

This lecture defines divisibility, proves the division-with-remainder theorem, and computes greatest common divisors with Euclid's algorithm. It builds on the integers $\mathbb{Z}$ as a ring, introduced in [What is arithmetic?](#arithmetic). The main output is the Bézout identity, which later gives modular inverses, unique factorization and the Chinese remainder theorem.

### Divisibility

:::definition Divisibility
Let $a,b\in\mathbb{Z}$. We say $b$ **divides** $a$, written $b\mid a$, if there is an integer $k$ with $a=bk$. We then call $b$ a **divisor** of $a$ and $a$ a **multiple** of $b$.

For example $6\mid 42$ because $42=6\cdot7$, and $6\nmid 40$ because $40/6$ is not an integer. Every integer divides $0$, since $0=b\cdot 0$. The only integer divisible by $0$ is $0$ itself.

Three rules follow directly from the definition. They are used constantly below.

| Rule | Reason |
|---|---|
| If $d\mid a$ and $d\mid b$, then $d\mid ax+by$ for all integers $x,y$ | $a=dk$, $b=dl$ give $ax+by=d(kx+ly)$ |
| If $d\mid a$ and $a\mid c$, then $d\mid c$ | $a=dk$, $c=al$ give $c=d(kl)$ |
| If $d\mid a$ and $a\neq0$, then $\lvert d\rvert\le\lvert a\rvert$ | $a=dk$ with $k\neq0$, so $\lvert k\rvert\ge1$ |

### Division with remainder

:::theorem Division with remainder
Let $a\in\mathbb{Z}$ and let $b$ be a positive integer. There are unique integers $q$ and $r$ with $a=bq+r$ and $0\le r<b$. We call $q$ the **quotient** and $r$ the **remainder**.

:::proof
*Existence.* Let $S=\{a-bq : q\in\mathbb{Z},\ a-bq\ge0\}$. The set $S$ is nonempty: taking $q=-\lvert a\rvert$ gives $a+b\lvert a\rvert\ge a+\lvert a\rvert\ge0$. A nonempty set of nonnegative integers has a least element; call it $r=a-bq$. If $r\ge b$, then $r-b=a-b(q+1)$ also lies in $S$ and is smaller than $r$, a contradiction. Hence $0\le r<b$.
*Uniqueness.* Suppose $a=bq+r=bq'+r'$ with $0\le r,r'<b$. Then $b(q-q')=r'-r$, so $b\mid r'-r$. But $-b<r'-r<b$, and the only multiple of $b$ strictly between $-b$ and $b$ is $0$. So $r=r'$ and then $q=q'$.

Two examples, with every step shown:

$$252=1\cdot198+54,\qquad -17=4\cdot(-5)+3.$$

In the second case $q=-5$ and $r=3$, because the remainder must be nonnegative. The [residues](#residues) lecture uses the same theorem to define the residue of $a$ modulo $b$.

### Greatest common divisor and Euclid's algorithm

:::definition Greatest common divisor
Let $a,b$ be integers, not both zero. Their **greatest common divisor** $\gcd(a,b)$ is the largest positive integer dividing both $a$ and $b$. We set $\gcd(0,0)=0$. If $\gcd(a,b)=1$ we call $a$ and $b$ **coprime**.

The algorithm rests on one lemma.

:::theorem Key lemma
If $a=bq+r$, then the common divisors of $a$ and $b$ are exactly the common divisors of $b$ and $r$. In particular $\gcd(a,b)=\gcd(b,r)$.

:::proof
If $d\mid a$ and $d\mid b$, then $d\mid a-qb=r$. Conversely, if $d\mid b$ and $d\mid r$, then $d\mid bq+r=a$. Both sets of common divisors coincide, so they have the same largest element.

**Euclid's algorithm.** Divide $a$ by $b$, then divide $b$ by the remainder, and repeat. The remainders strictly decrease and stay nonnegative, so a remainder $0$ appears after finitely many steps. The last nonzero remainder is the gcd, by repeated use of the key lemma.

:::example Euclid's algorithm on (252, 198)
Each line divides the previous divisor by the previous remainder.

$$\begin{aligned}252&=1\cdot198+54\\198&=3\cdot54+36\\54&=1\cdot36+18\\36&=2\cdot18+0\end{aligned}$$

The last nonzero remainder is $18$. By the key lemma,

$$\gcd(252,198)=\gcd(198,54)=\gcd(54,36)=\gcd(36,18)=\gcd(18,0)=18.$$

Check: $252=18\cdot14$ and $198=18\cdot11$, and $14$, $11$ have no common factor larger than one.

### The Bézout identity

:::theorem Bézout identity
For all integers $a,b$ there are integers $x,y$ with $ax+by=\gcd(a,b)$.

:::proof
Run Euclid's algorithm. Every remainder is an integer combination of $a$ and $b$: the first is $r_1=a-q_1b$, the second is $r_2=b-q_2r_1$, and each later remainder is the previous-but-one minus a multiple of the previous one. Combinations of combinations are combinations. The last nonzero remainder is the gcd, so it too is a combination $ax+by$.

To find $x$ and $y$ by hand, solve each line of the algorithm for its remainder and substitute backwards, starting from the line that produced the gcd.

:::example Back-substitution for (252, 198)
From the table above, $54=252-198$, $36=198-3\cdot54$ and $18=54-36$.

$$\begin{aligned}18&=54-36\\&=54-(198-3\cdot54)=4\cdot54-198\\&=4\cdot(252-198)-198\\&=4\cdot252-5\cdot198.\end{aligned}$$

Check: $4\cdot252=1008$ and $5\cdot198=990$, and $1008-990=18$. So $x=4$, $y=-5$.

The pair $(x,y)$ is not unique. Adding $198/18=11$ to $x$ and subtracting $252/18=14$ from $y$ gives another solution: $15\cdot252-19\cdot198=3780-3762=18$.

The **extended Euclidean algorithm** keeps track of the coefficients while dividing, so no back-substitution is needed. At every step the current pair $(a,b)$ satisfies $a=a_0x_0+b_0y_0$ and $b=a_0x_1+b_0y_1$ for the original inputs $a_0,b_0$.

```python
def ext_gcd(a, b):
    # returns (g, x, y) with a*x + b*y == g == gcd(a, b)
    x0, y0, x1, y1 = 1, 0, 0, 1
    while b != 0:
        q = a // b
        a, b = b, a - q * b
        x0, x1 = x1, x0 - q * x1
        y0, y1 = y1, y0 - q * y1
    return a, x0, y0

g, x, y = ext_gcd(252, 198)
print(g, x, y)              # 18 4 -5
print(252 * x + 198 * y)    # 18
```

The lab below runs the same algorithm. Move the sliders for $a$ and $b$ and read off each division step and the Bézout coefficients.

```lab
euclid
```

:::check
What is $\gcd(84,36)$?
Divide 84 by 36, then 36 by the remainder.
$84=2\cdot36+12$ and $36=3\cdot12+0$, so the gcd is 12.
12

:::exercise
Find $\gcd(161,46)$ and integers $x,y$ with $161x+46y=\gcd(161,46)$.
Run Euclid's algorithm and substitute backwards.
$161=3\cdot46+23$ and $46=2\cdot23+0$, so $\gcd=23$. From the first line $23=161-3\cdot46$, so $x=1$, $y=-3$. Check: $161-138=23$.

:::exercise
Prove that $a$ and $b$ are coprime if and only if there are integers $x,y$ with $ax+by=1$.
One direction is Bézout. For the other, use the first divisibility rule.
If $\gcd(a,b)=1$, Bézout gives $x,y$ with $ax+by=1$. Conversely, if $ax+by=1$ and $d$ is a positive common divisor of $a$ and $b$, then $d\mid ax+by=1$, so $d=1$. Hence the greatest common divisor is $1$.

### Summary

- $b\mid a$ means $a=bk$ for an integer $k$; divisors of $a$ and $b$ divide every combination $ax+by$.
- Division with remainder: for $b>0$ there are unique $q,r$ with $a=bq+r$ and $0\le r<b$.
- Euclid's algorithm replaces $(a,b)$ by $(b,r)$ until the remainder is $0$; the last nonzero remainder is $\gcd(a,b)$.
- Bézout: $\gcd(a,b)=ax+by$ for some integers $x,y$, found by back-substitution or the extended algorithm.

The next lecture uses the Bézout identity to prove Euclid's lemma and the uniqueness of prime factorization.

## Primes and unique factorization | primes | Số nguyên tố và phân tích duy nhất | Established

This lecture defines prime numbers and proves the fundamental theorem of arithmetic: every integer greater than one is a product of primes in exactly one way. The uniqueness half rests on Euclid's lemma, which we prove with the Bézout identity from [Euclid's algorithm](#euclid). We end by recording, for each prime $p$, the exponent of $p$ in a number; this exponent becomes the valuation of the [p-adic stage](#valuation).

### Prime numbers

:::definition Prime and composite
An integer $p>1$ is **prime** if its only positive divisors are $1$ and $p$. An integer $n>1$ that is not prime is **composite**: it can be written $n=ab$ with $1<a,b<n$. The integer $1$ is neither prime nor composite.

The primes below $30$ are

$$2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29.$$

For example $91$ is composite because $91=7\cdot13$, and $97$ is prime: it is not divisible by $2,3,5$ or $7$, and if $97=ab$ with $1<a\le b$ then $a^2\le97$, so $a\le9$.

:::theorem Every integer greater than one has a prime divisor
If $n>1$, the smallest divisor $d>1$ of $n$ is prime.

:::proof
If $d$ were composite, $d=ab$ with $1<a<d$. Then $a\mid d$ and $d\mid n$, so $a\mid n$, contradicting the minimality of $d$.

### Euclid's lemma

:::theorem Euclid's lemma
Let $p$ be prime and $a,b\in\mathbb{Z}$. If $p\mid ab$, then $p\mid a$ or $p\mid b$.

:::proof
Suppose $p\mid ab$ and $p\nmid a$. The only positive divisors of $p$ are $1$ and $p$, and $p$ does not divide $a$, so $\gcd(p,a)=1$. By Bézout there are integers $x,y$ with $px+ay=1$. Multiply by $b$: $b=pbx+aby$. The first term is a multiple of $p$, and the second is a multiple of $ab$, hence of $p$. So $p\mid b$.

By induction on the number of factors, if $p\mid a_1a_2\cdots a_k$ then $p$ divides some $a_i$.

:::warning Primality is needed
The lemma fails for composite numbers. For example $6\mid 4\cdot9=36$, but $6\nmid4$ and $6\nmid9$.

### The fundamental theorem of arithmetic

:::theorem Fundamental theorem of arithmetic
Every integer $n>1$ can be written as a product of primes $n=p_1p_2\cdots p_k$. This product is unique up to the order of the factors.

:::proof
*Existence.* Suppose some integer greater than one is not a product of primes, and let $n$ be the smallest one. Then $n$ is not prime, so $n=ab$ with $1<a,b<n$. By minimality, $a$ and $b$ are products of primes, so $n=ab$ is too. This contradiction proves existence.
*Uniqueness.* Suppose $p_1\cdots p_k=q_1\cdots q_l$ with all $p_i,q_j$ prime. Then $p_1$ divides $q_1\cdots q_l$, so by Euclid's lemma $p_1\mid q_j$ for some $j$. Since $q_j$ is prime and $p_1>1$, $p_1=q_j$. Cancel this factor from both sides and repeat. The process ends with $1=1$, which shows the two lists contain the same primes with the same multiplicities.

Grouping equal primes gives the **canonical form** $n=p_1^{e_1}p_2^{e_2}\cdots p_r^{e_r}$ with $p_1<p_2<\dots<p_r$ and exponents $e_i\ge1$.

:::example Factoring by repeated division
Divide by the smallest prime that works, then repeat on the quotient.

$$360=2\cdot180=2^2\cdot90=2^3\cdot45=2^3\cdot3\cdot15=2^3\cdot3^2\cdot5.$$

$$252=2\cdot126=2^2\cdot63=2^2\cdot3\cdot21=2^2\cdot3^2\cdot7.$$

$$198=2\cdot99=2\cdot3\cdot33=2\cdot3^2\cdot11.$$

### Infinitely many primes

:::theorem Euclid's theorem
There are infinitely many primes.

:::proof
Let $p_1,\dots,p_k$ be any finite list of primes. Set $N=p_1p_2\cdots p_k+1$. Then $N>1$, so $N$ has a prime divisor $q$. If $q$ were some $p_i$, then $q$ would divide both $N$ and $p_1\cdots p_k$, hence their difference $1$, which is impossible. So $q$ is a prime not on the list. No finite list contains all primes.

The number $N$ need not itself be prime. With the first six primes,

$$N=2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30030+1=30031=59\cdot509.$$

Both $59$ and $509$ are primes missing from the list, as the proof predicts.

### The exponent of a prime in a number

For a prime $p$ and a nonzero integer $n$, write $v_p(n)$ for the exponent of $p$ in the canonical form of $\lvert n\rvert$, with $v_p(n)=0$ if $p$ does not appear. Equivalently, $v_p(n)$ is the largest $k$ with $p^k\mid n$. Unique factorization makes this number well defined. This is a preview: the [valuation](#valuation) lecture defines $v_p$ formally, extends it to fractions, and turns it into a distance.

| $n$ | factorization | $v_2$ | $v_3$ | $v_5$ | $v_7$ | $v_{11}$ |
|---|---|---|---|---|---|---|
| $360$ | $2^3\cdot3^2\cdot5$ | 3 | 2 | 1 | 0 | 0 |
| $252$ | $2^2\cdot3^2\cdot7$ | 2 | 2 | 0 | 1 | 0 |
| $198$ | $2\cdot3^2\cdot11$ | 1 | 2 | 0 | 0 | 1 |
| $18$ | $2\cdot3^2$ | 1 | 2 | 0 | 0 | 0 |

Two rules follow from unique factorization. First, exponents add under multiplication:

$$v_p(mn)=v_p(m)+v_p(n).$$

Second, $d\mid n$ (for positive $d,n$) exactly when $v_p(d)\le v_p(n)$ for every prime $p$. Hence the gcd takes the smaller exponent at each prime:

$$v_p(\gcd(m,n))=\min(v_p(m),v_p(n)).$$

Compare the rows for $252$ and $198$: the minima are $1,2,0,0,0$, which is the row for $18$. This agrees with $\gcd(252,198)=18$ computed by Euclid's algorithm.

```python
def factor(n):
    # trial division; returns {prime: exponent}
    out, p = {}, 2
    while p * p <= n:
        while n % p == 0:
            out[p] = out.get(p, 0) + 1
            n //= p
        p += 1
    if n > 1:
        out[n] = out.get(n, 0) + 1
    return out

print(factor(360))    # {2: 3, 3: 2, 5: 1}
print(factor(30031))  # {59: 1, 509: 1}
```

:::check
What is $v_3(162)$?
Divide by 3 until the quotient is no longer a multiple of 3.
$162=2\cdot81=2\cdot3^4$, so $v_3(162)=4$.
4

:::exercise
Factor $1001$ and $1716$ into primes, and use the factorizations to find $\gcd(1001,1716)$.
Try the small primes 2, 3, 7, 11 and 13.
$1001=7\cdot11\cdot13$ and $1716=2^2\cdot3\cdot11\cdot13$. Taking the smaller exponent at each prime gives $\gcd=11\cdot13=143$. Check: $1001=143\cdot7$ and $1716=143\cdot12$.

:::exercise
Prove that $\sqrt2$ is irrational using $v_2$.
Suppose $\sqrt2=a/b$ with positive integers $a,b$, square both sides, and compare the exponent of 2 on each side.
From $a^2=2b^2$ we get $v_2(a^2)=v_2(2b^2)$. The left side is $2v_2(a)$, an even number. The right side is $1+2v_2(b)$, an odd number. An integer cannot be both even and odd, so no such $a,b$ exist.

### Summary

- A prime is an integer $p>1$ whose only positive divisors are $1$ and $p$.
- Euclid's lemma: if a prime divides $ab$, it divides $a$ or $b$; the proof uses Bézout.
- Every integer $n>1$ factors into primes, uniquely up to order.
- There are infinitely many primes.
- $v_p(n)$, the exponent of $p$ in $n$, is additive under multiplication and gives gcds by taking minima.

The next lectures use coprimality and Euclid's lemma to invert residues and to combine congruences with the Chinese remainder theorem.

## Divisibility and remainders | residues | Tính chia hết và đồng dư

A clock displays the same hour after a whole number of turns. Modular arithmetic keeps just the position within one turn. We will use clocks with 2, 4, 8 and 16 positions.

### Translate the notation

For integers, $m\mid a$ means $a=mk$ for some integer $k$. Fix $m>0$. The division algorithm writes each integer uniquely as $a=mk+r$ with $0\le r<m$. We call $r$ the residue here.

We write $a\equiv b\ (\mod m)$ when $m$ divides $a-b$. For example $13$ and $5$ agree modulo eight because their difference is eight. Also $-1$ and $7$ agree modulo eight.

```lab
residue
```

### Why do the final digits matter?

In binary each place is worth a power of two. All places starting at $2^q$ are multiples of $2^q$. The lowest $q$ digits therefore determine the remainder modulo $2^q$. For example $13=8+4+1$ has binary digits 1101. Its final three digits 101 represent five.

### Calculate using residues

If $a-b$ and $c-d$ are multiples of $m$, so is their sum. The product difference $ac-bd=(a-b)c+b(c-d)$ also contains a factor of $m$ in each term. This explains why we can add and multiply using any representatives.

Division needs care. Modulo eight, multiplying by three has an inverse because $3\cdot3$ leaves remainder one. Multiplication by two sends both zero and four to zero. There is no unique way back.

:::check
What is the least nonnegative residue of $-3$ modulo 16?
Add one full turn.
We have $-3=(-1)16+13$, so the residue is 13.
13

:::exercise
Compare the rank of the matrix with columns $(1,1)$ and $(1,-1)$ over the rationals and over the field with two elements.
Modulo two, $-1$ and $1$ coincide.
Over the rationals the determinant is $-2$, giving rank two. Modulo two both nonzero columns coincide, giving rank one. Specifying the field matters.

## Modular inverses and the Chinese remainder theorem | crt | Nghịch đảo modulo và định lý số dư Trung Hoa | Established

This lecture answers two questions about congruences. When can we divide by $a$ modulo $m$? When can several congruences with different moduli be solved at once? Both answers come from the Bézout identity of [Euclid's algorithm](#euclid) together with the arithmetic of residues from [Divisibility and remainders](#residues).

### Modular inverses

Fix an integer $m\ge2$. Write $\mathbb{Z}/m\mathbb{Z}$ for the set of residues $\{0,1,\dots,m-1\}$ with addition and multiplication taken modulo $m$. The [residues](#residues) lecture showed these operations do not depend on the chosen representatives.

:::definition Inverse modulo m
An integer $b$ is an **inverse of $a$ modulo $m$** if $ab\equiv1\pmod m$. If an inverse exists, $a$ is called a **unit** modulo $m$, and we write $a^{-1}\bmod m$ for the inverse residue.

For example $3\cdot3=9\equiv1\pmod 8$, so $3$ is its own inverse modulo $8$. On the other hand $2$ has no inverse modulo $8$: every product $2b$ is even, and every number congruent to $1$ modulo $8$ is odd.

:::theorem Existence of inverses
An integer $a$ has an inverse modulo $m$ if and only if $\gcd(a,m)=1$. The inverse is unique modulo $m$.

:::proof
If $\gcd(a,m)=1$, Bézout gives $ax+my=1$, so $ax\equiv1\pmod m$ and $x$ is an inverse. Conversely, if $ab\equiv1\pmod m$ then $ab-1=mk$ for some $k$, so $ab-mk=1$, and every common divisor of $a$ and $m$ divides $1$. For uniqueness, if $ab\equiv ab'\equiv1$, multiply $ab\equiv ab'$ by $b$ and use $ba\equiv1$ to get $b\equiv b'$.

:::example Inverse of 7 modulo 26
Run Euclid's algorithm on $(26,7)$ and substitute backwards.

$$\begin{aligned}26&=3\cdot7+5\\7&=1\cdot5+2\\5&=2\cdot2+1\end{aligned}$$

$$\begin{aligned}1&=5-2\cdot2\\&=5-2\cdot(7-5)=3\cdot5-2\cdot7\\&=3\cdot(26-3\cdot7)-2\cdot7=3\cdot26-11\cdot7.\end{aligned}$$

So $7\cdot(-11)\equiv1\pmod{26}$. The least nonnegative representative is $-11+26=15$. Check: $7\cdot15=105=4\cdot26+1$.

In Python 3.8 and later, `pow(a, -1, m)` returns the inverse and raises `ValueError` when $\gcd(a,m)\neq1$.

```python
print(pow(7, -1, 26))   # 15
print(pow(3, -1, 8))    # 3
```

When $m=p$ is prime, every $a$ with $p\nmid a$ is coprime to $p$. So every nonzero residue modulo $p$ is a unit, and $\mathbb{Z}/p\mathbb{Z}$ is a field. It is often written $\mathbb{F}_p$.

### The Chinese remainder theorem

:::theorem Chinese remainder theorem
Let $m_1,\dots,m_k$ be positive integers that are pairwise coprime, and let $M=m_1m_2\cdots m_k$. For any integers $a_1,\dots,a_k$ the system
$x\equiv a_1\pmod{m_1},\ \dots,\ x\equiv a_k\pmod{m_k}$
has a solution, and any two solutions are congruent modulo $M$.

:::proof
*Construction.* Set $M_i=M/m_i$, the product of the other moduli. Each $m_j$ with $j\neq i$ is coprime to $m_i$, so $M_i$ is coprime to $m_i$ (a prime dividing $m_i$ and $M_i$ would divide some $m_j$, by Euclid's lemma). Let $y_i$ be an inverse of $M_i$ modulo $m_i$. Put $x=\sum_i a_iM_iy_i$. For $j\neq i$, $m_i\mid M_j$, so modulo $m_i$ only the $i$-th term survives: $x\equiv a_iM_iy_i\equiv a_i\pmod{m_i}$.
*Uniqueness.* If $x$ and $x'$ are solutions, each $m_i$ divides $x-x'$. Pairwise coprime numbers that each divide $n$ have product dividing $n$ (by unique factorization, the primes of different $m_i$ are disjoint). So $M\mid x-x'$.

:::example x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7)
Here $M=105$, $M_1=35$, $M_2=21$, $M_3=15$. Find each inverse:

$$\begin{aligned}M_1=35&\equiv2\pmod3, & 2\cdot2&=4\equiv1, & y_1&=2,\\M_2=21&\equiv1\pmod5, & & & y_2&=1,\\M_3=15&\equiv1\pmod7, & & & y_3&=1.\end{aligned}$$

$$x=2\cdot35\cdot2+3\cdot21\cdot1+2\cdot15\cdot1=140+63+30=233.$$

Reduce modulo $105$: $233-2\cdot105=23$. Check: $23=7\cdot3+2$, $23=4\cdot5+3$, $23=3\cdot7+2$. The solutions are exactly $x\equiv23\pmod{105}$.

The coprimality hypothesis matters. The system $x\equiv0\pmod2$, $x\equiv1\pmod4$ has no solution, because the second congruence forces $x$ to be odd.

### Z/15 as a product

:::note Notation
$A\times B$ is the set of pairs $(a,b)$ with $a\in A$ and $b\in B$. For residues, pairs are added and multiplied entry by entry.

The theorem says more than "a solution exists". Reducing modulo $3$ and modulo $5$ defines a map

$$\varphi:\mathbb{Z}/15\mathbb{Z}\to\mathbb{Z}/3\mathbb{Z}\times\mathbb{Z}/5\mathbb{Z},\qquad x\mapsto(x\bmod3,\ x\bmod5).$$

The Chinese remainder theorem says $\varphi$ is a bijection. It respects addition and multiplication coordinate by coordinate, because reducing modulo $3$ or modulo $5$ respects them. A bijection that respects both operations is a **ring isomorphism**, written $\mathbb{Z}/15\mathbb{Z}\cong\mathbb{Z}/3\mathbb{Z}\times\mathbb{Z}/5\mathbb{Z}$.

The table lists, for each pair $(r,s)$, the unique $x$ between $0$ and $14$ with $x\equiv r\pmod3$ and $x\equiv s\pmod5$.

| rows $x\bmod3$, columns $x\bmod5$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 0 | 0 | 6 | 12 | 3 | 9 |
| 1 | 10 | 1 | 7 | 13 | 4 |
| 2 | 5 | 11 | 2 | 8 | 14 |

Each of the fifteen residues appears exactly once. Multiplication can be done in either picture. For example $7\cdot8=56=3\cdot15+11$, so $7\cdot8\equiv11\pmod{15}$. In pairs, $\varphi(7)=(1,2)$ and $\varphi(8)=(2,3)$, and

$$(1,2)\cdot(2,3)=(1\cdot2\bmod3,\ 2\cdot3\bmod5)=(2,1)=\varphi(11).$$

A residue is a unit modulo $15$ exactly when both coordinates are units, that is, $r\neq0$ and $s\neq0$. That gives $2\cdot4=8$ units modulo $15$.

Use the lab to pick a residue modulo $3$ and a residue modulo $5$. The grid highlights the unique residue modulo $15$ that matches both.

```lab
crt
```

:::check
Which $x$ with $0\le x<15$ satisfies $x\equiv2\pmod3$ and $x\equiv4\pmod5$?
Read row 2, column 4 of the table, or list the numbers congruent to 4 mod 5.
Among $4,9,14$, only $14=4\cdot3+2$ leaves remainder $2$ on division by $3$.
14

:::exercise
Find the inverse of $11$ modulo $40$ by the extended Euclidean algorithm.
Divide 40 by 11, then 11 by the remainder, and continue.
$40=3\cdot11+7$, $11=1\cdot7+4$, $7=1\cdot4+3$, $4=1\cdot3+1$. Back-substitute: $1=4-3=4-(7-4)=2\cdot4-7=2(11-7)-7=2\cdot11-3\cdot7=2\cdot11-3(40-3\cdot11)=11\cdot11-3\cdot40$. So $11^{-1}\equiv11\pmod{40}$. Check: $121=3\cdot40+1$.

:::exercise
Solve $x\equiv1\pmod4$ and $x\equiv3\pmod9$.
Use the constructive proof with $M=36$, $M_1=9$, $M_2=4$.
$9\equiv1\pmod4$, so $y_1=1$. $4\cdot7=28\equiv1\pmod9$, so $y_2=7$. Then $x=1\cdot9\cdot1+3\cdot4\cdot7=9+84=93\equiv93-72=21\pmod{36}$. Check: $21=5\cdot4+1$ and $21=2\cdot9+3$.

### Summary

- $a$ is invertible modulo $m$ exactly when $\gcd(a,m)=1$; the extended Euclidean algorithm computes the inverse.
- Modulo a prime $p$, every nonzero residue is invertible, so $\mathbb{Z}/p\mathbb{Z}=\mathbb{F}_p$ is a field.
- For pairwise coprime moduli, a system of congruences has a solution, unique modulo the product, given by $x=\sum a_iM_iy_i$.
- Reduction gives a ring isomorphism $\mathbb{Z}/15\mathbb{Z}\cong\mathbb{Z}/3\mathbb{Z}\times\mathbb{Z}/5\mathbb{Z}$, and in general $\mathbb{Z}/M\cong\prod\mathbb{Z}/m_i$.

The next lecture uses the units modulo $m$, and the fact that multiplying by a unit permutes them, to prove Fermat's and Euler's theorems.

## Fermat's little theorem and Euler's theorem | fermat | Định lý nhỏ Fermat và định lý Euler | Established

This lecture proves that $a^{p-1}\equiv1\pmod p$ for a prime $p$ not dividing $a$, and extends the statement to every modulus with Euler's function $\varphi$. Both proofs use only one fact from [the Chinese remainder lecture](#crt): multiplying by a unit modulo $m$ permutes the units modulo $m$. We also show how to compute large powers modulo $m$ quickly, and how a failed Fermat test proves that a number is composite.

### Multiplying by a unit permutes residues

:::theorem Permutation lemma
Let $m\ge2$ and let $a$ be coprime to $m$. If $r_1,\dots,r_n$ are the residues in $\{1,\dots,m-1\}$ coprime to $m$, then $ar_1,\dots,ar_n$, reduced modulo $m$, are the same residues in some order.

:::proof
Each $ar_i$ is coprime to $m$, because a prime dividing $m$ and $ar_i$ would divide $a$ or $r_i$ by Euclid's lemma. If $ar_i\equiv ar_j\pmod m$, multiply by $a^{-1}\bmod m$ to get $r_i\equiv r_j$, so $i=j$. Thus multiplication by $a$ sends the $n$ residues to $n$ distinct residues of the same set. A one-to-one map from a finite set to itself is a permutation.

:::example Multiplying by 3 modulo 7
The nonzero residues modulo $7$ are $1,2,3,4,5,6$. Multiply each by $3$ and reduce:

$$3,\ 6,\ 9\equiv2,\ 12\equiv5,\ 15\equiv1,\ 18\equiv4.$$

The list $3,6,2,5,1,4$ contains each of $1,\dots,6$ exactly once.

### Fermat's little theorem

:::theorem Fermat's little theorem
Let $p$ be prime and $a$ an integer with $p\nmid a$. Then $a^{p-1}\equiv1\pmod p$. For every integer $a$, $a^p\equiv a\pmod p$.

:::note Notation
$n!$, read "$n$ factorial", is the product $1\cdot2\cdots n$. So $4!=24$, and $(p-1)!=1\cdot2\cdots(p-1)$. By convention $0!=1$.

:::proof
By the permutation lemma, $a\cdot1,a\cdot2,\dots,a\cdot(p-1)$ are $1,2,\dots,p-1$ in some order modulo $p$. Multiply all of them: $a^{p-1}\cdot(p-1)!\equiv(p-1)!\pmod p$. Each factor of $(p-1)!$ is coprime to $p$, so $(p-1)!$ is invertible modulo $p$. Cancel it to get $a^{p-1}\equiv1$. Multiplying by $a$ gives $a^p\equiv a$; when $p\mid a$ both sides are $0$ modulo $p$.

:::example Checking p = 5 and p = 7
For $p=5$ and $a=1,2,3,4$:

$$1^4=1,\quad 2^4=16=3\cdot5+1,\quad 3^4=81=16\cdot5+1,\quad 4^4=256=51\cdot5+1.$$

For $p=7$, $a=3$: $3^2=9\equiv2$, $3^3\equiv2\cdot3=6$, $3^6=(3^3)^2\equiv36=5\cdot7+1\equiv1$.

A consequence: to reduce $a^e$ modulo $p$, first reduce the exponent modulo $p-1$. For example $100=16\cdot6+4$, so

$$3^{100}=(3^6)^{16}\cdot3^4\equiv1^{16}\cdot81\equiv81-77=4\pmod7.$$

### Euler's function and Euler's theorem

:::definition Euler's function
For $m\ge1$, $\varphi(m)$ is the number of integers $k$ with $1\le k\le m$ and $\gcd(k,m)=1$. Equivalently, $\varphi(m)$ is the number of units modulo $m$.

Small values: $\varphi(1)=1$, and for a prime $p$, $\varphi(p)=p-1$. For $m=12$ the integers coprime to $12$ in $1,\dots,12$ are $1,5,7,11$, so $\varphi(12)=4$. For $m=15$ the [CRT table](#crt) showed $\varphi(15)=2\cdot4=8$. In general, for coprime $m,n$ the Chinese remainder theorem gives $\varphi(mn)=\varphi(m)\varphi(n)$, and for a prime power $\varphi(p^k)=p^k-p^{k-1}$, since the non-units among $1,\dots,p^k$ are the $p^{k-1}$ multiples of $p$.

| $m$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 12 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $\varphi(m)$ | 1 | 2 | 2 | 4 | 2 | 6 | 4 | 6 | 4 | 4 | 8 |

:::theorem Euler's theorem
If $\gcd(a,m)=1$, then $a^{\varphi(m)}\equiv1\pmod m$.

:::proof
Let $r_1,\dots,r_n$ with $n=\varphi(m)$ be the units modulo $m$. By the permutation lemma, $ar_1,\dots,ar_n$ are the same residues in another order. Multiplying gives $a^n\,r_1\cdots r_n\equiv r_1\cdots r_n\pmod m$. The product $r_1\cdots r_n$ is a unit, so cancel it.

For $m=p$ prime this is Fermat's theorem. For $m=8$, $\varphi(8)=4$, and indeed $3^4=81=10\cdot8+1$, $5^4=625=78\cdot8+1$, $7^4=2401=300\cdot8+1$.

### Fast modular exponentiation

Computing $a^e$ and then reducing is wasteful: $a^e$ has about $e\log_{10}a$ decimal digits. Instead, write $e$ in binary, square repeatedly, and reduce after every multiplication. The numbers involved then never exceed $m^2$, and the number of multiplications is at most about $2\log_2 e$. Logarithms were introduced in [Bits, growth and limits](#growth).

:::example 3 to the 13th power modulo 7
Since $13=8+4+1$, square three times:

$$3^1\equiv3,\quad 3^2=9\equiv2,\quad 3^4\equiv2^2=4,\quad 3^8\equiv4^2=16\equiv2\pmod7.$$

$$3^{13}=3^8\cdot3^4\cdot3^1\equiv2\cdot4\cdot3=24\equiv3\pmod7.$$

Fermat agrees: $3^{13}=3^{12}\cdot3=(3^6)^2\cdot3\equiv3$.

Python's built-in `pow(a, e, m)` uses this method.

```python
def power_mod(a, e, m):
    # square-and-multiply: returns a**e % m
    result, base = 1, a % m
    while e > 0:
        if e & 1:
            result = result * base % m
        base = base * base % m
        e >>= 1
    return result

print(power_mod(3, 13, 7), pow(3, 13, 7))   # 3 3
print(pow(2, 14, 15))                        # 4
```

### A test that proves compositeness

Fermat's theorem says: if $n$ is prime and $n\nmid a$, then $a^{n-1}\equiv1\pmod n$. Read in the contrapositive, if $a^{n-1}\not\equiv1\pmod n$ for some $a$ with $n\nmid a$, then $n$ is **not** prime. This proves $n$ composite without finding a factor.

:::example 15 is composite
Take $n=15$, $a=2$. Since $2^4=16\equiv1\pmod{15}$,

$$2^{14}=(2^4)^3\cdot2^2\equiv1\cdot4=4\pmod{15}.$$

As $4\neq1$, $15$ is composite.

:::warning The converse is false
Passing the test does not prove primality. For $n=341=11\cdot31$ one has $2^{340}\equiv1\pmod{341}$, yet $341$ is composite. Trying another base exposes it: $3^{340}\equiv56\pmod{341}$. Practical primality tests use stronger variants of this idea.

:::check
What is $2^{10}$ modulo $11$?
Use Fermat's theorem with $p=11$.
$11$ is prime and does not divide $2$, so $2^{10}\equiv1$. Directly, $1024=93\cdot11+1$.
1

:::exercise
Compute $5^{117}\bmod 13$ by hand.
Reduce the exponent modulo $12$.
$13$ is prime, so $5^{12}\equiv1$. Since $117=9\cdot12+9$, $5^{117}\equiv5^9$. Now $5^2=25\equiv12\equiv-1$, so $5^4\equiv1$ and $5^8\equiv1$, hence $5^9\equiv5$. The answer is $5$.

:::exercise
Show that $21$ is composite with a Fermat test using base $2$, without factoring.
Compute $2^{20}\bmod 21$ using $2^6=64$.
$64=3\cdot21+1$, so $2^6\equiv1\pmod{21}$. Then $2^{20}=(2^6)^3\cdot2^2\equiv4$. Since $4\not\equiv1\pmod{21}$, Fermat's theorem shows $21$ is not prime.

### Summary

- Multiplying by a unit modulo $m$ permutes the units modulo $m$.
- Fermat: $a^{p-1}\equiv1\pmod p$ when $p$ is prime and $p\nmid a$.
- Euler: $a^{\varphi(m)}\equiv1\pmod m$ when $\gcd(a,m)=1$, where $\varphi(m)$ counts units modulo $m$.
- Square-and-multiply computes $a^e\bmod m$ with about $2\log_2e$ multiplications; `pow(a, e, m)` does this.
- A base $a$ with $a^{n-1}\not\equiv1\pmod n$ proves $n$ composite; the converse fails.

The next lecture uses Fermat's theorem to decide which residues are squares; the lecture on growth and logarithms later reuses the binary expansions that drive square-and-multiply.

## Quadratic residues and the Legendre symbol | quadres | Thặng dư bậc hai và ký hiệu Legendre | Established

This lecture asks which residues modulo a prime $p$ are squares. It defines quadratic residues and the Legendre symbol, and proves Euler's criterion, which decides squareness with one power computation. The proof combines [Fermat's little theorem](#fermat) with the fact from [polynomials](#polynomials) that a polynomial of degree $d$ over a field has at most $d$ roots.

### Squares modulo a prime

Throughout, $p$ is an odd prime and $\mathbb{F}_p=\mathbb{Z}/p\mathbb{Z}$ is the field of residues modulo $p$.

:::definition Quadratic residue
Let $a$ be an integer with $p\nmid a$. Then $a$ is a **quadratic residue** modulo $p$ if $x^2\equiv a\pmod p$ has a solution $x$. Otherwise $a$ is a **quadratic non-residue** modulo $p$. The residue $0$ is counted as neither.

To find the quadratic residues, square every nonzero residue and reduce. For $p=5$:

$$1^2=1,\quad 2^2=4,\quad 3^2=9\equiv4,\quad 4^2=16\equiv1.$$

For $p=7$:

$$1^2=1,\quad 2^2=4,\quad 3^2=9\equiv2,\quad 4^2=16\equiv2,\quad 5^2=25\equiv4,\quad 6^2=36\equiv1.$$

For $p=11$ the squares of $1,\dots,10$ reduce to $1,4,9,5,3,3,5,9,4,1$, since $16=11+5$, $25=22+3$, $36=33+3$, $49=44+5$, $64=55+9$, $81=77+4$ and $100=99+1$. For $p=13$ the squares of $1,\dots,12$ reduce to $1,4,9,3,12,10,10,12,3,9,4,1$.

| $p$ | quadratic residues | non-residues |
|---|---|---|
| $5$ | $1,4$ | $2,3$ |
| $7$ | $1,2,4$ | $3,5,6$ |
| $11$ | $1,3,4,5,9$ | $2,6,7,8,10$ |
| $13$ | $1,3,4,9,10,12$ | $2,5,6,7,8,11$ |

In every row the two lists have the same length. The next theorem explains this.

:::theorem Half of the nonzero residues are squares
Modulo an odd prime $p$ there are exactly $(p-1)/2$ quadratic residues and $(p-1)/2$ non-residues.

:::proof
Consider the map $x\mapsto x^2$ on the $p-1$ nonzero residues. Suppose $x^2\equiv y^2\pmod p$. Then $p\mid(x-y)(x+y)$, and since $p$ is prime, $p\mid x-y$ or $p\mid x+y$. So $y\equiv x$ or $y\equiv-x$. The residues $x$ and $-x$ are different, because $x\equiv-x$ would give $p\mid 2x$, which is impossible for odd $p$ and $p\nmid x$. Hence every square has exactly two square roots, the map is two-to-one, and its image has $(p-1)/2$ elements. The remaining $(p-1)/2$ nonzero residues are non-residues.

The proof also shows that the squares of $1,2,\dots,(p-1)/2$ already list every quadratic residue once. For $p=13$ these are $1,4,9,3,12,10$.

### The Legendre symbol and Euler's criterion

:::definition Legendre symbol
For an odd prime $p$ and an integer $a$, the **Legendre symbol** is
$$\left(\frac ap\right)=\begin{cases}1&\text{if }p\nmid a\text{ and }a\text{ is a quadratic residue mod }p,\\-1&\text{if }a\text{ is a non-residue mod }p,\\0&\text{if }p\mid a.\end{cases}$$

The symbol depends only on $a$ modulo $p$. From the table, $\left(\frac{2}{7}\right)=1$ and $\left(\frac{2}{11}\right)=-1$.

:::theorem Euler's criterion
Let $p$ be an odd prime and $a$ an integer. Then
$$a^{(p-1)/2}\equiv\left(\frac ap\right)\pmod p.$$

:::proof
If $p\mid a$ both sides are $0$. Assume $p\nmid a$ and put $t=a^{(p-1)/2}$. By Fermat's little theorem $t^2=a^{p-1}\equiv1$, so $p\mid(t-1)(t+1)$ and $t\equiv1$ or $t\equiv-1$. If $a\equiv b^2$ is a residue, then $t\equiv b^{p-1}\equiv1$ by Fermat again. So all $(p-1)/2$ quadratic residues are roots of the polynomial $x^{(p-1)/2}-1$ over the field $\mathbb{F}_p$. This polynomial has degree $(p-1)/2$, so it has at most $(p-1)/2$ roots, and therefore no other roots. A non-residue $a$ is not a root, so $t\not\equiv1$, which leaves $t\equiv-1$.

:::example Euler's criterion modulo 11
For $a=3$: $3^5=243=22\cdot11+1$, so $3^5\equiv1$ and $\left(\frac{3}{11}\right)=1$. Indeed $5^2=25\equiv3$.
For $a=2$: $2^5=32=3\cdot11-1$, so $2^5\equiv-1$ and $\left(\frac{2}{11}\right)=-1$, matching the table.

For large $p$, listing squares takes about $p/2$ multiplications, while [square-and-multiply](#fermat) computes $a^{(p-1)/2}$ with about $2\log_2p$ of them.

### Multiplicativity

:::theorem The symbol is multiplicative
For every odd prime $p$ and integers $a,b$,
$$\left(\frac{ab}{p}\right)=\left(\frac ap\right)\left(\frac bp\right).$$

:::proof
By Euler's criterion, $\left(\frac{ab}{p}\right)\equiv(ab)^{(p-1)/2}=a^{(p-1)/2}\,b^{(p-1)/2}\equiv\left(\frac ap\right)\left(\frac bp\right)\pmod p$. Both sides lie in $\{-1,0,1\}$, and two of these numbers that are congruent modulo $p\ge3$ are equal.

In words: residue times residue is a residue, residue times non-residue is a non-residue, and non-residue times non-residue is a residue.

:::example A product of two non-residues modulo 13
$2^6=64=5\cdot13-1$, so $\left(\frac{2}{13}\right)=-1$. Next $5^2=25\equiv-1$, so $5^6=(5^2)^3\equiv(-1)^3=-1$ and $\left(\frac{5}{13}\right)=-1$. Multiplicativity gives
$$\left(\frac{10}{13}\right)=(-1)(-1)=1,$$
and indeed $10$ appears in the table: $6^2=36=2\cdot13+10$.

So to evaluate $\left(\frac ap\right)$ it is enough to factor $a$ and know the symbol at $-1$ and at each prime factor. The [next lecture](#reciprocity) gives a rule for each prime factor.

### When is $-1$ a square?

Euler's criterion with $a=-1$ gives $\left(\frac{-1}{p}\right)\equiv(-1)^{(p-1)/2}$. Both sides are $\pm1$, so they are equal:

$$\left(\frac{-1}{p}\right)=(-1)^{(p-1)/2}=\begin{cases}1&\text{if }p\equiv1\pmod4,\\-1&\text{if }p\equiv3\pmod4.\end{cases}$$

The table agrees: $-1\equiv4$ is a square modulo $5$ and $-1\equiv12$ is a square modulo $13$, while $-1\equiv6$ modulo $7$ and $-1\equiv10$ modulo $11$ are not.

This decides which primes are sums of two squares. Suppose an odd prime satisfies $p=x^2+y^2$ with integers $x,y$. Then $p\nmid y$, since otherwise $p$ divides $x$ too and $p^2\mid p$. Let $y^{-1}$ be an inverse of $y$ modulo $p$. Multiplying $x^2\equiv-y^2$ by $(y^{-1})^2$ gives $(xy^{-1})^2\equiv-1$. So $-1$ is a square and $p\equiv1\pmod4$. The converse is also true.

:::theorem Fermat's two-squares theorem
An odd prime $p$ is a sum of two integer squares if and only if $p\equiv1\pmod4$.

The direction "sum of two squares implies $p\equiv1\pmod4$" is the argument above. We state the other direction without proof; see Dummit–Foote, *Abstract Algebra*, Section 8.3, where it is proved with the Gaussian integers. Examples: $5=1^2+2^2$, $13=2^2+3^2$, $17=1^2+4^2$, while $3,7,11,19$ are not sums of two squares.

The same question returns in [counting points](#finitepoints), where $\left(\frac{-1}{p}\right)$ decides how many points the circle $x^2+y^2=1$ has over $\mathbb{F}_p$, and in [rings of integers](#integers), where it decides how $p$ factors in $\mathbb{Z}[i]$.

```python
def legendre(a, p):
    # Euler's criterion: returns 1, -1 or 0
    t = pow(a, (p - 1) // 2, p)
    return -1 if t == p - 1 else t

p = 13
print(sorted({x * x % p for x in range(1, p)}))   # [1, 3, 4, 9, 10, 12]
print([legendre(a, p) for a in range(1, p)])      # [1, -1, 1, 1, -1, -1, -1, -1, 1, 1, -1, 1]
print([q for q in [5, 7, 11, 13, 17, 19] if legendre(-1, q) == 1])   # [5, 13, 17]
```

:::check
What is $\left(\frac{6}{13}\right)$?
Use $6=2\cdot3$ and the values $\left(\frac{2}{13}\right)=-1$, $\left(\frac{3}{13}\right)=1$.
By multiplicativity $\left(\frac{6}{13}\right)=(-1)\cdot1=-1$. The table confirms that $6$ is not among $1,3,4,9,10,12$.
-1

:::exercise
Use Euler's criterion to decide whether $3$ is a quadratic residue modulo $17$, and confirm by listing the squares modulo $17$.
Compute $3^8\bmod17$ by repeated squaring.
$3^2=9$, $3^4=81=4\cdot17+13\equiv-4$, $3^8\equiv16\equiv-1$. So $\left(\frac{3}{17}\right)=-1$ and $3$ is a non-residue. The squares of $1,\dots,8$ modulo $17$ are $1,4,9,16,8,2,15,13$, and $3$ is not among them.

:::exercise
List the primes $p<30$ with $\left(\frac{-1}{p}\right)=1$ and write each as a sum of two squares.
These are the primes $p\equiv1\pmod4$.
The primes below $30$ that are $1$ modulo $4$ are $5,13,17,29$. Then $5=1^2+2^2$, $13=2^2+3^2$, $17=1^2+4^2$ and $29=2^2+5^2$.

### Summary

- Modulo an odd prime $p$, exactly $(p-1)/2$ nonzero residues are squares, because $x\mapsto x^2$ is two-to-one.
- The Legendre symbol $\left(\frac ap\right)$ is $1$, $-1$ or $0$ according as $a$ is a residue, a non-residue or divisible by $p$.
- Euler's criterion: $a^{(p-1)/2}\equiv\left(\frac ap\right)\pmod p$; the proof uses Fermat's theorem and the root bound for polynomials.
- The symbol is multiplicative, and $\left(\frac{-1}{p}\right)=1$ exactly when $p\equiv1\pmod4$, the primes that are sums of two squares.

The next lecture uses multiplicativity and $\left(\frac{-1}{p}\right)$ to evaluate $\left(\frac ap\right)$ quickly through quadratic reciprocity.

## Quadratic reciprocity | reciprocity | Luật thuận nghịch bậc hai | Established

The [previous lecture](#quadres) defined the Legendre symbol $\left(\frac ap\right)$, proved Euler's criterion and showed that the symbol is multiplicative. This lecture states the law of quadratic reciprocity, which relates $\left(\frac pq\right)$ to $\left(\frac qp\right)$ for two odd primes, together with its two supplements for $-1$ and $2$. With these three rules any Legendre symbol can be computed by repeated reduction, much like [Euclid's algorithm](#euclid).

### The statement

:::theorem Quadratic reciprocity
Let $p$ and $q$ be distinct odd primes. Then
$$\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}.$$
**First supplement:** $\left(\frac{-1}{p}\right)=(-1)^{(p-1)/2}$.
**Second supplement:** $\left(\frac{2}{p}\right)=(-1)^{(p^2-1)/8}$.

The exponent $\frac{p-1}{2}\cdot\frac{q-1}{2}$ is odd exactly when both $\frac{p-1}{2}$ and $\frac{q-1}{2}$ are odd, that is, when $p\equiv q\equiv3\pmod4$. So the main law says:

$$\left(\frac pq\right)=\begin{cases}-\left(\frac qp\right)&\text{if }p\equiv q\equiv3\pmod4,\\\phantom{-}\left(\frac qp\right)&\text{otherwise.}\end{cases}$$

The first supplement was proved in the previous lecture. For the second, $(p^2-1)/8$ is even when $p\equiv\pm1\pmod8$ and odd when $p\equiv\pm3\pmod8$. For example $p=7$: $(49-1)/8=6$, so $\left(\frac27\right)=1$, and indeed $3^2=9\equiv2\pmod7$. For $p=5$: $(25-1)/8=3$, so $\left(\frac25\right)=-1$.

| $p\bmod 8$ | $1$ | $3$ | $5$ | $7$ |
|---|---|---|---|---|
| $\left(\frac{-1}{p}\right)$ | $1$ | $-1$ | $1$ | $-1$ |
| $\left(\frac{2}{p}\right)$ | $1$ | $-1$ | $-1$ | $1$ |

### Computing with reciprocity

The method: reduce the top number modulo the bottom prime, factor it, split the symbol by multiplicativity, apply the supplements to $-1$ and $2$, and flip each odd prime with reciprocity. Each flip makes the numbers smaller.

:::example The symbol (3/7)
Both $3$ and $7$ are $3$ modulo $4$, so the sign flips:
$$\left(\frac37\right)=-\left(\frac73\right)=-\left(\frac13\right)=-1,$$
using $7\equiv1\pmod3$. Check by Euler's criterion: $3^3=27=4\cdot7-1\equiv-1\pmod7$. Check by squaring: the squares modulo $7$ are $1,2,4$, and $3$ is not one of them.

:::example The symbol (5/11)
Here $5\equiv1\pmod4$, so there is no sign change:
$$\left(\frac5{11}\right)=\left(\frac{11}5\right)=\left(\frac15\right)=1,$$
using $11\equiv1\pmod5$. Check by Euler's criterion: $5^2=25\equiv3$, $5^4\equiv9$, $5^5\equiv45=4\cdot11+1\equiv1\pmod{11}$. Check by squaring: $4^2=16\equiv5\pmod{11}$.

:::example The symbol (30/67)
The modulus $67$ is prime. Factor $30=2\cdot3\cdot5$ and use multiplicativity:
$$\left(\frac{30}{67}\right)=\left(\frac{2}{67}\right)\left(\frac{3}{67}\right)\left(\frac{5}{67}\right).$$
Since $67=8\cdot8+3$, the second supplement gives $\left(\frac{2}{67}\right)=-1$.
Both $3$ and $67$ are $3$ modulo $4$, so $\left(\frac{3}{67}\right)=-\left(\frac{67}{3}\right)=-\left(\frac13\right)=-1$, using $67=22\cdot3+1$.
Since $5\equiv1\pmod4$, $\left(\frac{5}{67}\right)=\left(\frac{67}{5}\right)=\left(\frac25\right)=-1$, using $67=13\cdot5+2$.
The product is $(-1)(-1)(-1)=-1$, so $30$ is not a square modulo $67$.

The last answer can be checked with Euler's criterion. We need $30^{33}\bmod 67$, and $33=32+1$. Square repeatedly, reducing each time:

$$30^2=900=13\cdot67+29,\quad 29^2=841=12\cdot67+37,\quad 37^2=1369=20\cdot67+29.$$

So $30^2\equiv29$, $30^4\equiv37$, $30^8\equiv29$, $30^{16}\equiv37$ and $30^{32}\equiv29$. Then

$$30^{33}\equiv29\cdot30=870=13\cdot67-1\equiv-1\pmod{67},$$

in agreement with the reciprocity computation.

### Why it is true: Gauss's lemma

We state the main law without proof. Ireland–Rosen, *A Classical Introduction to Modern Number Theory*, Chapter 5, gives a complete proof. One classical route goes through the following lemma, which we also state without proof.

:::theorem Gauss's lemma
Let $p$ be an odd prime and $p\nmid a$. Reduce each of $a,2a,3a,\dots,\frac{p-1}{2}a$ to its residue in $\{1,\dots,p-1\}$, and let $\mu$ be the number of these residues that are greater than $p/2$. Then $\left(\frac ap\right)=(-1)^\mu$.

:::example Gauss's lemma for a = 2, p = 7
The multiples are $2,4,6$. Two of them, $4$ and $6$, exceed $7/2$. So $\mu=2$ and $\left(\frac27\right)=(-1)^2=1$, as found above.

:::note Notation
$\lfloor x\rfloor$, the **floor** of $x$, is the largest integer that is at most $x$. So $\lfloor7/4\rfloor=1$ and $\lfloor3\rfloor=3$.

Gauss's lemma proves the second supplement. For $a=2$ the multiples $2,4,\dots,p-1$ are already reduced. They number $\frac{p-1}{2}$, and those at most $p/2$ number $\lfloor p/4\rfloor$. So $\mu=\frac{p-1}{2}-\lfloor p/4\rfloor$. Writing $p=8k+r$:

| $p$ | $\frac{p-1}{2}$ | $\lfloor p/4\rfloor$ | $\mu$ | $\left(\frac2p\right)$ |
|---|---|---|---|---|
| $8k+1$ | $4k$ | $2k$ | $2k$ | $1$ |
| $8k+3$ | $4k+1$ | $2k$ | $2k+1$ | $-1$ |
| $8k+5$ | $4k+2$ | $2k+1$ | $2k+1$ | $-1$ |
| $8k+7$ | $4k+3$ | $2k+1$ | $2k+2$ | $1$ |

This is the second row of the table in the first section. The main law follows from Gauss's lemma by a lattice-point count; see the reference above.

### The Jacobi symbol

Reciprocity as stated needs the bottom number to be prime, so each step requires factoring. The Jacobi symbol removes this requirement.

:::definition Jacobi symbol
Let $n$ be an odd positive integer with prime factorization $n=p_1p_2\cdots p_k$ (primes repeated as needed). For an integer $a$, the **Jacobi symbol** is
$$\left(\frac an\right)=\left(\frac a{p_1}\right)\left(\frac a{p_2}\right)\cdots\left(\frac a{p_k}\right).$$

The Jacobi symbol is multiplicative in $a$ and obeys the same reciprocity law and supplements for odd positive $m,n$ that are coprime (Ireland–Rosen, Chapter 5). So it can be computed by reduction and flipping without factoring the bottom number.

:::warning A Jacobi symbol 1 does not mean a square
If $\left(\frac an\right)=-1$, then $a$ is not a square modulo $n$, because it is not a square modulo some $p_i$. The converse fails. For $n=15$: $\left(\frac2{15}\right)=\left(\frac23\right)\left(\frac25\right)=(-1)(-1)=1$, but the squares modulo $15$ are $0,1,4,6,9,10$, and $2$ is not among them.

### Application: which square roots exist

Reciprocity decides whether $x^2\equiv a\pmod p$ is solvable without searching for $x$. For example $x^2\equiv30\pmod{67}$ has no solution by the computation above. In the other direction, $x^2\equiv10\pmod{89}$ is solvable: $89=11\cdot8+1$ gives $\left(\frac2{89}\right)=1$, and $\left(\frac5{89}\right)=\left(\frac{89}5\right)=\left(\frac45\right)=1$. A search finds $30^2=900=10\cdot89+10$.

This is the local information used in [the local–global lecture](#localglobal). Let $p$ be an odd prime and consider the quadratic form $x^2+y^2-pz^2$, which is the homogenized [conic](#conics) $x^2+y^2=p$.

- If $\left(\frac{-1}{p}\right)=-1$, the argument used there for $p=3$ applies word for word: a primitive zero in $\mathbb{Z}_p$ forces $x\equiv y\equiv0$, then $p\mid z$, a contradiction. So there is no zero in $\mathbb{Q}_p$ and no rational point. This covers $p=3,7,11,19$.
- If $\left(\frac{-1}{p}\right)=1$, take $c$ with $c^2\equiv-1\pmod p$. [Hensel's lemma](#hensel) applied to $x^2+1$ at $c$ (the derivative $2c$ is not divisible by $p$) gives $x\in\mathbb{Z}_p$ with $x^2+1=0$, so $(x,1,0)$ is a zero in $\mathbb{Q}_p$. In fact this conic has a rational point, since $p$ is a sum of two squares by [Fermat's theorem](#quadres): $(1,2)$ for $p=5$ and $(2,3)$ for $p=13$.

So the local condition at $p$ for this family is exactly the value of one Legendre symbol, and reciprocity computes it.

```python
def legendre(a, p):
    # Euler's criterion
    t = pow(a, (p - 1) // 2, p)
    return -1 if t == p - 1 else t

odd_primes = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31]
ok = all(legendre(p, q) * legendre(q, p) == (-1) ** ((p - 1) // 2 * ((q - 1) // 2))
         for p in odd_primes for q in odd_primes if p != q)
print(ok)                                     # True
print(legendre(30, 67), pow(30, 33, 67))      # -1 66
```

:::check
What is $\left(\frac{7}{19}\right)$?
Both primes are $3$ modulo $4$; flip, reduce $19$ modulo $7$, then flip again.
$\left(\frac7{19}\right)=-\left(\frac{19}7\right)=-\left(\frac57\right)=-\left(\frac75\right)=-\left(\frac25\right)=-(-1)=1$. Indeed $8^2=64=3\cdot19+7$.
1

:::exercise
Show that for a prime $p>3$, $\left(\frac{-3}{p}\right)=1$ exactly when $p\equiv1\pmod3$.
Write $\left(\frac{-3}p\right)=\left(\frac{-1}p\right)\left(\frac3p\right)$ and apply reciprocity to $\left(\frac3p\right)$.
Since $\frac{3-1}{2}=1$, reciprocity gives $\left(\frac3p\right)=(-1)^{(p-1)/2}\left(\frac p3\right)$. The first supplement gives $\left(\frac{-1}p\right)=(-1)^{(p-1)/2}$. Multiplying, $\left(\frac{-3}p\right)=(-1)^{p-1}\left(\frac p3\right)=\left(\frac p3\right)$, which is $1$ if $p\equiv1\pmod3$ and $\left(\frac23\right)=-1$ if $p\equiv2\pmod3$. Example: $p=7$, $2^2=4\equiv-3\pmod7$.

:::exercise
Decide whether $x^2\equiv21\pmod{53}$ has a solution, and confirm by finding one or by Euler's criterion.
$53$ is prime and $53\equiv1\pmod4$, so no sign changes occur.
$\left(\frac{21}{53}\right)=\left(\frac3{53}\right)\left(\frac7{53}\right)=\left(\frac{53}3\right)\left(\frac{53}7\right)=\left(\frac23\right)\left(\frac47\right)=(-1)(1)=-1$, using $53=17\cdot3+2$ and $53=7\cdot7+4$. So there is no solution. Euler's criterion agrees: $21^{26}\equiv-1\pmod{53}$.

### Summary

- Reciprocity: for distinct odd primes, $\left(\frac pq\right)=\left(\frac qp\right)$ unless $p\equiv q\equiv3\pmod4$, when $\left(\frac pq\right)=-\left(\frac qp\right)$.
- Supplements: $\left(\frac{-1}p\right)=(-1)^{(p-1)/2}$ and $\left(\frac2p\right)=1$ exactly when $p\equiv\pm1\pmod8$.
- Factoring, reducing and flipping computes any Legendre symbol, such as $\left(\frac{30}{67}\right)=-1$; Euler's criterion confirms it.
- Gauss's lemma proves the second supplement; the Jacobi symbol extends the rules to odd composite bottoms but $1$ no longer guarantees a square.
- The solvability of $x^2+y^2=pz^2$ in $\mathbb{Q}_p$ is decided by $\left(\frac{-1}{p}\right)$.

The next lecture, on bits and growth, measures numbers by their length in bits, the scale on which the cost of computations like these is judged.

## Bits, growth and limits | growth | Bit, tốc độ tăng và giới hạn

Two choices need one bit. Four choices need two bits. Sharing several independent labels multiplies the number of possibilities, so we need a way to turn products into sums.

### Read a logarithm backwards

The statement $\log_2 r=b$ means $2^b=r$. For example, eight labels need three bits, and four labels need two. A pair chosen independently has $8\cdot4=32$ possibilities and logarithm five. This follows from $2^{a+b}=2^a2^b$.

For three labels $\log_2 3$ is about 1.585. One fixed-length binary message would require two whole bits. The mathematical cost uses the real logarithm. Encoding $n$ independent choices together takes the next whole number above or equal to $n\log_2 3$, so the rounding overhead per choice tends to zero.

### Small compared with what?

Write $a_n=o(n)$ if $a_n/n\to0$ as $n$ grows. The numerator can grow. For example $\sqrt{n}/n=1/\sqrt{n}$ tends to zero. A loss of $0.01n$ fails the definition because its ratio stays at 0.01.

:::note Notation
$o(1)$ stands for a term that tends to $0$. $a_n=O(b_n)$ means that $|a_n|\le c\,b_n$ for some constant $c$ and all large enough $n$. So $0.01n$ is $O(n)$ but not $o(n)$.

A positive integer count $m_n$ is **subexponential** here when $\log_2(m_n)/n\to0$. Examples include $n^3$ and $2^{\sqrt n}$. The sequence $2^{0.01n}$ fails even though its initial growth looks slow.

### Read an eventual lower bound

Saying $C_n\ge nw-o(n)$ means that for every fixed tolerance $\eta>0$, all sufficiently late ratios $C_n/n$ are at least $w-\eta$. There is no claim that $C_n$ ever equals $nw$. The threshold can depend on the tolerance.

:::check
What is $\log_2(8\cdot16)$?
Add the bit counts.
Three plus four gives seven. Indeed $2^7=128$.
7

:::exercise
If $q_n=n^2$ and $b_n=n$, is $b_n=o(q_n)$? What if $q_n$ stays equal to five and $b_n$ is a nonnegative integer?
Inspect the ratio. A positive integer cannot be smaller than one.
In the first case the ratio is $1/n$, hence tends to zero. In the second case each positive $b_n$ gives ratio at least $1/5$, so the condition requires eventual zero.
