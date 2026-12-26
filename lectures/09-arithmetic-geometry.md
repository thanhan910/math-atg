# 9. Arithmetic geometry | Number fields, places and heights, then conics, varieties and elliptic curves

## Polynomial equations over different number systems | equations | Phương trình đa thức trên các hệ số khác nhau | Established

This lecture opens the arithmetic geometry stage. We take one polynomial equation and ask for its solutions in several number systems: the integers, the rationals, the reals, the complex numbers, the residues modulo a prime, and the $p$-adic numbers from [the previous stage](#padics). The answers differ, and comparing them is the first tool of arithmetic geometry.

### Solution sets depend on the number system

:::note Notation
- $K^n$ is the set of lists of $n$ elements of $K$.
- $\mathbb{Z}/m$ is short for $\mathbb{Z}/m\mathbb{Z}$, the residues modulo $m$.
- $A\subset B$ says that every element of $A$ is also in $B$.

:::definition Solution set
Let $f_1,\dots,f_k$ be polynomials in $x_1,\dots,x_n$ with rational coefficients. For a number system $K$ that contains $\mathbb{Q}$ (such as $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$ or $\mathbb{Q}_p$), the **solution set over $K$** is $X(K)=\{(a_1,\dots,a_n)\in K^n : f_1(a)=\dots=f_k(a)=0\}$. When the coefficients are integers, the same definition makes sense over $\mathbb{Z}$, over $\mathbb{Z}_p$ and over the residues $\mathbb{Z}/m$.

Informally, an **affine variety** is such a solution set, regarded as one geometric object that can be evaluated in many number systems. The notation $X(\mathbb{Q})$ means the **rational points** of $X$, and $X(\mathbb{R})$ its real points.

:::note What "informally" hides
Textbook definitions of a variety add conditions (for example irreducibility) and treat $X$ as an object in its own right, not only a set. This course needs only the solution sets $X(K)$.

The inclusions $\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}\subset\mathbb{C}$ and $\mathbb{Z}\subset\mathbb{Z}_p\subset\mathbb{Q}_p$ give inclusions of solution sets. A rational solution is also a real solution and a $p$-adic solution. Read in reverse, this gives a test: if there is no real solution, or no $p$-adic solution for one prime $p$, there is no rational solution.

### Worked example: $x^2=2$

Over $\mathbb{R}$ there are two solutions, $\pm\sqrt2$. Over $\mathbb{C}$ there are the same two.

Over $\mathbb{Q}$ there are none. Suppose $x=a/b$ with integers $a,b$ and $b\neq0$. Then $a^2=2b^2$. Compare the [2-adic valuation](#valuation) of both sides:

$$v_2(a^2)=2v_2(a),\qquad v_2(2b^2)=1+2v_2(b).$$

The left side is even and the right side is odd, so they cannot be equal. Hence $X(\mathbb{Q})$ is empty for $X:\ x^2=2$.

Modulo 7 there are two solutions. The squares modulo 7 are

$$0^2=0,\ 1^2=1,\ 2^2=4,\ 3^2=9\equiv2,\ 4^2=16\equiv2,\ 5^2=25\equiv4,\ 6^2=36\equiv1.$$

So $x\equiv3$ and $x\equiv4\pmod 7$.

Each of these lifts to a solution in $\mathbb{Z}_7$ by [Hensel's lemma](#hensel): the derivative $2x$ is $6\not\equiv0$ at $x=3$. We can carry out the first lift by hand. Write $x=3+7t$. Then

$$x^2-2=9+42t+49t^2-2\equiv7+42t\pmod{49}.$$

We need $7+42t\equiv0\pmod{49}$. Divide by 7: $1+6t\equiv0\pmod 7$, so $6t\equiv6$ and $t\equiv1$. Thus $x\equiv10\pmod{49}$. Check: $10^2-2=98=2\cdot49$. Repeating the step gives $x\equiv108\pmod{343}$, and indeed $108^2-2=11662=34\cdot343$. These compatible residues $3,10,108,\dots$ define one element of $\mathbb{Z}_7$ whose square is 2. The other root starts $4,39,235,\dots$.

Modulo 3 there are no solutions, since the squares modulo 3 are only 0 and 1. Therefore $x^2=2$ has no solution in $\mathbb{Z}_3$. It has none in $\mathbb{Q}_3$ either: a solution would have $2v_3(x)=v_3(2)=0$, so $x\in\mathbb{Z}_3$.

| System | Solutions of $x^2=2$ |
|---|---|
| $\mathbb{Z}$, $\mathbb{Q}$ | none |
| $\mathbb{R}$, $\mathbb{C}$ | $\pm\sqrt2$ |
| $\mathbb{Z}/7$ | $3,4$ |
| $\mathbb{Z}_7$, $\mathbb{Q}_7$ | two, starting $3,10,108$ and $4,39,235$ |
| $\mathbb{Z}/3$, $\mathbb{Z}_3$, $\mathbb{Q}_3$ | none |

### Worked example: $x^2+y^2=3$ has no rational points

The real solutions form a circle of radius $\sqrt3$, for example $(\sqrt3,0)$. We show that $X(\mathbb{Q})$ is empty.

:::theorem No rational points
There are no rational numbers $x,y$ with $x^2+y^2=3$.

:::proof Reduction modulo 3
Suppose $x,y$ are rational solutions. Write them over a common positive denominator: $x=a/c$, $y=b/c$ with integers $a,b$ and $c\ge1$. Divide $a,b,c$ by their greatest common divisor, so that $\gcd(a,b,c)=1$. Multiplying the equation by $c^2$ gives
$a^2+b^2=3c^2$.
The right side is divisible by 3. The squares modulo 3 are 0 (for multiples of 3) and 1 (otherwise). A sum of two of them is $0$ only as $0+0$; the other sums are $1$ and $2$. Hence $3\mid a$ and $3\mid b$. Then $9\mid a^2+b^2=3c^2$, so $3\mid c^2$, and since 3 is prime, $3\mid c$. Now 3 divides $a$, $b$ and $c$, contradicting $\gcd(a,b,c)=1$.

The proof used only residues modulo 3. In the [local–global lecture](#localglobal) we will see that it really proves something stronger: there are no solutions in $\mathbb{Q}_3$. A rational solution was impossible because a 3-adic solution was impossible.

The first exercise gives a second proof using residues modulo 4.

### Why compare number systems?

Each number system gives partial information:

- $\mathbb{R}$ detects sign and size obstructions. For example $x^2+y^2=-1$ has no real solutions, hence no rational ones.
- $\mathbb{Z}/p$ and $\mathbb{Z}_p$ detect divisibility obstructions, as in both examples above.
- $\mathbb{Q}$ is the system we care about, and it is the hardest to decide directly.

Later in the course the same pattern returns. In the [two-site proof](#lower), one integer is controlled at the prime 2 (it is divisible by a power of 2) and at the real place (it is bounded by a norm). The contradiction comes from comparing the two.

:::check
Which residue modulo 49, other than 10, has square congruent to 2?
Use the symmetry $x\mapsto-x$.
Since $(-10)^2=100$, the residue $49-10=39$ works: $39^2-2=1519=31\cdot49$.
39

:::exercise
Give a second proof that $x^2+y^2=3$ has no rational solutions, using residues modulo 4.
Start from $a^2+b^2=3c^2$ with $\gcd(a,b,c)=1$ and list the squares modulo 4.
Squares modulo 4 are 0 (even numbers) and 1 (odd numbers), so $a^2+b^2\bmod 4$ is 0, 1 or 2. If $c$ is odd, $3c^2\equiv3\pmod 4$, which is impossible. If $c$ is even, $3c^2\equiv0\pmod4$, which forces $a^2+b^2\equiv0$, so $a$ and $b$ are both even. Then 2 divides $a$, $b$ and $c$, contradicting $\gcd(a,b,c)=1$.

:::exercise
Find all solutions of $x^2=-1$ in $\mathbb{R}$, $\mathbb{C}$, $\mathbb{Z}/5$ and $\mathbb{Z}/3$. What do you conclude about $\mathbb{Q}_5$ and $\mathbb{Q}_3$?
Square every residue. For $\mathbb{Q}_5$ use Hensel's lemma.
There are no real solutions; over $\mathbb{C}$ the solutions are $\pm i$. Modulo 5 the squares are $0,1,4,4,1$, and $-1\equiv4$, so $x\equiv2,3$. The derivative $2x$ is nonzero modulo 5 at both, so each lifts to $\mathbb{Z}_5\subset\mathbb{Q}_5$. Modulo 3 the squares are $0,1,1$ and $-1\equiv2$ is not among them, so there is no solution in $\mathbb{Z}_3$; a solution in $\mathbb{Q}_3$ would satisfy $2v_3(x)=0$ and lie in $\mathbb{Z}_3$, so there is none in $\mathbb{Q}_3$ either.

### Summary

- The same polynomial equation has a solution set $X(K)$ in each number system $K$.
- A rational solution is also a real and a $p$-adic solution, so a missing real or $p$-adic solution rules out rational ones.
- $x^2=2$ has no rational solution (valuation parity), two real ones, two modulo 7 that lift to $\mathbb{Z}_7$, and none modulo 3.
- $x^2+y^2=3$ has no rational points, proved by clearing denominators and reducing modulo 3 or 4.

The next lectures enlarge $\mathbb{Q}$ to number fields and study their places and heights. The [conics lecture](#conics) then uses the notation $X(\mathbb{Q})$ to describe all rational points of a circle.

## A bridge to number fields | trace | Vết và trường số | Foundations & motivation

Why might a result about shared labels say something about numbers? Arithmetic can supply a sum with strong divisibility, while geometry limits how simply the other terms of that sum can be described.

### Two views of one number

A **number field** is a field extension of the rationals of finite dimension as a rational vector space. For example $\mathbb{Q}(\sqrt2)$ consists of numbers $a+b\sqrt2$ with rational $a,b$. Multiplication stays in this form because $(\sqrt2)^2=2$. To divide by a nonzero element, multiply numerator and denominator by its conjugate $a-b\sqrt2$.

An embedding into the [complex numbers](#complex) preserves addition, multiplication and one. It fixes the rationals and must send $\sqrt2$ to a root of $x^2=2$. The two choices give two views of the same field element. Adding those values gives its **field trace** in this example.

$$(a+b\sqrt2)+(a-b\sqrt2)=2a.$$

For integral $a,b$ this trace is even. It need not be divisible by four. For example $1+\sqrt2$ has trace two.

### Apply the calculation entry by entry

Suppose the two embedded arrays sum to a divisible array $G$. Their sum might be written $Y+A+E$ if one contribution is near $Y$ and the others admit a simple approximation $A$, with combined error $E$. Rearranging gives

$$Y=(-A)+G+(-E).$$

This has the form of the model studied in stage 10, with $Z=-A$ and $L=-E$. The lecture [from the bound to number theory](#trace-bound) works it out. To use the theorem, one must still verify the precision, denominator, error, wire complexity and term count requirements for a sequence. A formal rearrangement proves none of those estimates.

### Where the research starts

The preprint describes applications to simultaneous approximation at different places. A place refers here to a way to measure size, such as an ordinary embedding or a prime-adic absolute value. The quadratic trace calculation illustrates a mechanism. It does not establish a new transcendence result. See the [preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) for the quantitative hypotheses.

:::check
What is the trace of $7-3\sqrt2$ in this field?
Add the version with the opposite sign on the irrational part.
The irrational parts cancel and the trace is fourteen.
14

:::exercise
Explain why $1/2+\sqrt2$ makes the statement “every trace in this field is even” false.
Try the same calculation with a rational coefficient.
Its trace is one. The earlier evenness argument required the rational coefficient $a$ to be integral. This is a miniature example of why denominators deserve attention.

## Rings of integers and how primes factor | integers | Vành số nguyên và cách các số nguyên tố phân tích | Established

A [number field](#extensions) $K$ is a finite extension of $\mathbb{Q}$. Inside it sits a ring that plays the role of $\mathbb{Z}$ inside $\mathbb{Q}$: the ring of integers $\mathcal{O}_K$. This lecture defines it, shows that unique factorization into irreducible elements can fail there, and explains how ideals repair it. The last section describes how an ordinary prime $p$ factors in a quadratic field, using the Legendre symbol from [quadres](#quadres).

### Algebraic integers

:::definition Algebraic integer; ring of integers
A complex number $\alpha$ is an **algebraic integer** if it is a root of a **monic** polynomial with integer coefficients, that is $\alpha^n+c_{n-1}\alpha^{n-1}+\dots+c_0=0$ with all $c_i\in\mathbb{Z}$. For a number field $K$, the **ring of integers** $\mathcal{O}_K$ is the set of algebraic integers in $K$.

Examples:
- $\sqrt2$ is a root of $x^2-2$, and $i$ is a root of $x^2+1$.
- $(1+\sqrt5)/2$ is a root of $x^2-x-1$: its square is $(6+2\sqrt5)/4=(3+\sqrt5)/2$, and $(3+\sqrt5)/2-(1+\sqrt5)/2-1=0$.
- $1/2$ is not an algebraic integer. If $r=u/v$ in lowest terms is a root of a monic integer polynomial, the rational root test ([polynomials](#polynomials)) says $v$ divides the leading coefficient 1. So the rational algebraic integers are exactly the integers: $\mathcal{O}_{\mathbb{Q}}=\mathbb{Z}$.

We state without proof that $\mathcal{O}_K$ is a ring (sums and products of algebraic integers are algebraic integers) and describe it for quadratic fields (Marcus, *Number Fields*, Chapter 2). Let $d\neq0,1$ be a squarefree integer and $K=\mathbb{Q}(\sqrt d)$. Then

$$\mathcal{O}_K=\begin{cases}\mathbb{Z}[\sqrt d]=\{a+b\sqrt d: a,b\in\mathbb{Z}\} & \text{if } d\equiv2,3\pmod4,\\ \mathbb{Z}\left[\tfrac{1+\sqrt d}{2}\right] & \text{if } d\equiv1\pmod4.\end{cases}$$

So $\mathcal{O}_{\mathbb{Q}(i)}=\mathbb{Z}[i]$ (here $d=-1\equiv3$), $\mathcal{O}_{\mathbb{Q}(\sqrt2)}=\mathbb{Z}[\sqrt2]$ and $\mathcal{O}_{\mathbb{Q}(\sqrt{-5})}=\mathbb{Z}[\sqrt{-5}]$ (here $-5\equiv3\pmod4$).

### The norm

:::definition Norm in a quadratic ring
For $\alpha=a+b\sqrt d$ with $a,b\in\mathbb{Z}$ put $\bar\alpha=a-b\sqrt d$ and
$$N(\alpha)=\alpha\bar\alpha=a^2-db^2.$$
This is the determinant of multiplication by $\alpha$ on the basis $1,\sqrt d$ ([extensions](#extensions)).

The norm is an integer and it is multiplicative: $N(\alpha\beta)=N(\alpha)N(\beta)$, because conjugation preserves products. An element $u$ is a **unit** (has an inverse in the ring) exactly when $N(u)=\pm1$: if $uv=1$ then $N(u)N(v)=1$, and if $N(u)=\pm1$ then $\pm\bar u$ is the inverse. A nonzero non-unit $\alpha$ is **irreducible** if every factorization $\alpha=\beta\gamma$ has $\beta$ or $\gamma$ a unit.

The norm turns questions about factoring in the ring into questions about factoring integers. If $\alpha=\beta\gamma$ with neither factor a unit, then $N(\alpha)=N(\beta)N(\gamma)$ with $|N(\beta)|,|N(\gamma)|>1$.

| ring | norm of $a+b\sqrt d$ | units |
|---|---|---|
| $\mathbb{Z}[i]$ | $a^2+b^2$ | $\pm1,\pm i$ |
| $\mathbb{Z}[\sqrt{-5}]$ | $a^2+5b^2$ | $\pm1$ |
| $\mathbb{Z}[\sqrt2]$ | $a^2-2b^2$ | infinitely many, e.g. $1+\sqrt2$ |

### Unique factorization fails in $\mathbb{Z}[\sqrt{-5}]$

In $\mathbb{Z}[\sqrt{-5}]$ the number 6 has two factorizations:

$$6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5}).$$

Check the second: $(1+\sqrt{-5})(1-\sqrt{-5})=1-(-5)=6$. The norms are

$$N(2)=4,\qquad N(3)=9,\qquad N(1+\sqrt{-5})=N(1-\sqrt{-5})=1+5=6.$$

The values of $a^2+5b^2$ are $0,1,4,5,6,9,\dots$: with $b=0$ we get squares, and with $|b|\ge1$ we get at least 5. In particular, **no element has norm 2 or 3**.

- $2$ is irreducible: a factorization into non-units would need two factors of norm 2.
- $3$ is irreducible: it would need two factors of norm 3.
- $1\pm\sqrt{-5}$ is irreducible: it would need factors of norms 2 and 3.

The only units are $\pm1$, since $a^2+5b^2=1$ forces $b=0$, $a=\pm1$. So neither $2$ nor $3$ is a unit multiple of $1+\sqrt{-5}$ or $1-\sqrt{-5}$: unit multiples have equal norms, and the norms 4 and 9 differ from 6. The two factorizations of 6 are genuinely different.

:::theorem Ideals factor uniquely
In the ring of integers $\mathcal{O}_K$ of any number field, every nonzero ideal other than $\mathcal{O}_K$ is a product of prime ideals, uniquely up to order. Rings with this property (and a few equivalent ones) are called **Dedekind domains**. We state this without proof (Marcus, *Number Fields*, Chapter 3; Neukirch, *Algebraic Number Theory*, Chapter I).

:::note Notation
- $\mathfrak p$ and $\mathfrak q$ are the letters p and q in Fraktur type. They name ideals.
- $(a,b)$ is here the ideal generated by $a$ and $b$, the set of all $ra+sb$ with $r,s$ in the ring. It is not a point.
- The product $\mathfrak p\mathfrak q$ is the ideal generated by all products $xy$ with $x\in\mathfrak p$ and $y\in\mathfrak q$.

In $\mathbb{Z}[\sqrt{-5}]$ put $\mathfrak p=(2,1+\sqrt{-5})$, $\mathfrak q=(3,1+\sqrt{-5})$ and $\mathfrak q'=(3,1-\sqrt{-5})$. Then $(2)=\mathfrak p^2$, $(3)=\mathfrak q\mathfrak q'$, $(1+\sqrt{-5})=\mathfrak p\mathfrak q$ and $(1-\sqrt{-5})=\mathfrak p\mathfrak q'$, so both factorizations of 6 refine to $(6)=\mathfrak p^2\mathfrak q\mathfrak q'$. We check the first equality. The ideal $\mathfrak p^2$ is generated by the products $4$, $2+2\sqrt{-5}$ and $(1+\sqrt{-5})^2=-4+2\sqrt{-5}$. All three are multiples of 2, so $\mathfrak p^2\subseteq(2)$. Conversely $(2+2\sqrt{-5})-(-4+2\sqrt{-5})=6$ lies in $\mathfrak p^2$, and so does $6-4=2$. So $\mathfrak p^2=(2)$.

### How primes factor in $\mathbb{Z}[i]$

The ring $\mathbb{Z}[i]$ of Gaussian integers has unique factorization into irreducibles up to units; we state this without proof (Ireland–Rosen, Chapter 1). A rational prime $p$ either stays irreducible in $\mathbb{Z}[i]$, or $p=\pi\bar\pi$ with $N(\pi)=p$. The second case happens exactly when $p=a^2+b^2$ for integers $a,b$.

:::example Three behaviours
- **Split:** $5=(2+i)(2-i)$, since $4+1=5$. Both factors have norm 5, a prime, so they are irreducible. They are not unit multiples of each other: $i(2-i)=1+2i$, $-(2-i)=-2+i$ and $-i(2-i)=-1-2i$ all differ from $2+i$. Likewise $13=(3+2i)(3-2i)$, since $9+4=13$.
- **Inert:** $3$ stays irreducible. A factorization into non-units would need an element of norm 3, that is $a^2+b^2=3$. The squares are $0,1,4,\dots$, and no two of them add to 3.
- **Ramified:** $2=-i(1+i)^2$, since $(1+i)^2=2i$ and $-i\cdot2i=2$. The prime 2 becomes a unit times the square of the irreducible $1+i$ (norm 2).

Modulo $2+i$ we have $i\equiv-2\equiv3$, and $3^2=9\equiv-1\pmod5$. So splitting of 5 corresponds to a square root of $-1$ modulo 5. This is the general rule: an odd prime $p$ splits in $\mathbb{Z}[i]$ exactly when $x^2\equiv-1\pmod p$ has a solution, that is when $\left(\frac{-1}{p}\right)=1$, which by [quadres](#quadres) means $p\equiv1\pmod4$.

| $p$ | $p\bmod4$ | $\left(\frac{-1}{p}\right)$ | in $\mathbb{Z}[i]$ |
|---|---|---|---|
| 2 | — | — | ramified: $-i(1+i)^2$ |
| 3 | 3 | $-1$ | inert |
| 5 | 1 | $1$ | split: $(2+i)(2-i)$ |
| 7 | 3 | $-1$ | inert |
| 13 | 1 | $1$ | split: $(3+2i)(3-2i)$ |

:::theorem Primes in quadratic fields
Let $d\neq0,1$ be squarefree, $K=\mathbb{Q}(\sqrt d)$, and $p$ an odd prime. If $p\nmid d$, then the ideal $p\mathcal{O}_K$ is a product of two distinct prime ideals when $\left(\frac dp\right)=1$ (**split**), and is itself prime when $\left(\frac dp\right)=-1$ (**inert**). If $p\mid d$, then $p\mathcal{O}_K=\mathfrak p^2$ for one prime ideal (**ramified**). We state this without proof (Marcus, Chapter 3).

For $d=2$ this explains the table in [places](#places): $\left(\frac27\right)=1$ since $3^2=9\equiv2\pmod7$, so 7 splits; $\left(\frac23\right)=-1$, so 3 is inert. For $d=-5$ and $p=3$: $-5\equiv1\pmod3$ is a square, so 3 splits, matching $(3)=\mathfrak q\mathfrak q'$ above, even though no element of norm 3 exists. The places above $p$ in [places](#places) are exactly the prime ideals in this factorization, and the two embeddings behind the [trace](#trace) are the archimedean counterpart.

:::check
What is the norm of $3+2\sqrt{-5}$ in $\mathbb{Z}[\sqrt{-5}]$?
Use $N(a+b\sqrt{-5})=a^2+5b^2$.
$N=3^2+5\cdot2^2=9+20=29$.
29

:::exercise
Factor 29 in $\mathbb{Z}[i]$, and show that 7 is inert in $\mathbb{Z}[i]$.
Write 29 as a sum of two squares; for 7, list the sums $a^2+b^2$ up to 8.
$29=25+4$, so $29=(5+2i)(5-2i)$, each factor of prime norm 29 and hence irreducible. For 7: the sums of two squares from $0,1,4$ are $0,1,2,4,5,8$, and 7 is not among them, so no element has norm 7 and 7 is irreducible. This matches $29\equiv1$ and $7\equiv3\pmod4$.

:::exercise
Show that $3$ is irreducible but not prime in $\mathbb{Z}[\sqrt{-5}]$: it divides the product $(1+\sqrt{-5})(1-\sqrt{-5})$ but neither factor.
An element $a+b\sqrt{-5}$ is divisible by 3 in the ring exactly when $3\mid a$ and $3\mid b$.
Irreducibility was shown with norms: no element has norm 3. The product is $6=3\cdot2$, so 3 divides it. But $(1\pm\sqrt{-5})/3=\tfrac13\pm\tfrac13\sqrt{-5}$ does not have integer coefficients, so 3 divides neither factor. An element that divides a product without dividing a factor is not prime. In $\mathbb{Z}$ irreducible and prime agree; here they do not.

### Summary

- An algebraic integer is a root of a monic integer polynomial; $\mathcal{O}_K$ is the ring of them in $K$, for example $\mathbb{Z}[i]$, $\mathbb{Z}[\sqrt2]$, $\mathbb{Z}[\sqrt{-5}]$.
- The norm $N(a+b\sqrt d)=a^2-db^2$ is multiplicative and detects units and irreducibles.
- In $\mathbb{Z}[\sqrt{-5}]$, $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$ with all four factors irreducible; prime ideals restore uniqueness.
- In $\mathbb{Z}[i]$ an odd prime splits if $p\equiv1\pmod4$ and is inert if $p\equiv3\pmod4$; $2$ ramifies. In $\mathbb{Q}(\sqrt d)$ the Legendre symbol $\left(\frac dp\right)$ decides.

The next lecture uses these prime factors as the finite places of a number field.

## Places of a number field | places | Các vị trí (place) của một trường số | Established

A **place** is a way of measuring the size of numbers in a field, up to equivalence. For $\mathbb{Q}$ the places are listed by [Ostrowski's theorem](#ostrowski). This lecture lists them, then describes the places of the field $\mathbb{Q}(\sqrt2)$ from the [trace lecture](#trace), and ends with simultaneous approximation at several places.

### Places of $\mathbb{Q}$

:::definition Equivalent absolute values; place
Two absolute values $|\cdot|_1$ and $|\cdot|_2$ on a field are **equivalent** if there is a constant $c>0$ with $|x|_2=|x|_1^{\,c}$ for all $x$. A **place** of the field is an equivalence class of nontrivial absolute values. (The trivial absolute value gives every nonzero element size 1.)

:::theorem Ostrowski
Every nontrivial absolute value on $\mathbb{Q}$ is equivalent to exactly one of: the ordinary absolute value $|\cdot|_\infty$, or the $p$-adic absolute value $|\cdot|_p$ for one prime $p$.

This was the content of the [Ostrowski lecture](#ostrowski). So the places of $\mathbb{Q}$ are

$$\infty,\ 2,\ 3,\ 5,\ 7,\ 11,\ \dots$$

The place $\infty$ is called **archimedean**; the places $p$ are called **finite** or **non-archimedean**. Each place has a completion: $\mathbb{R}$ for $\infty$ and $\mathbb{Q}_p$ for $p$. These are exactly the local fields that the [local–global lecture](#localglobal) will use.

### The two archimedean places of $\mathbb{Q}(\sqrt2)$

Recall from the trace lecture that $K=\mathbb{Q}(\sqrt2)=\{a+b\sqrt2: a,b\in\mathbb{Q}\}$ has two embeddings into $\mathbb{C}$:

$$\sigma_1(a+b\sqrt2)=a+b\sqrt2,\qquad \sigma_2(a+b\sqrt2)=a-b\sqrt2,$$

where $\sqrt2$ on the right means the positive real number $1.41421\ldots$. Both images are real, so both embeddings are **real embeddings**.

:::definition Archimedean absolute values from embeddings
For an embedding $\sigma:K\to\mathbb{R}$ define $|\alpha|_\sigma=|\sigma(\alpha)|$, the ordinary absolute value of the real number $\sigma(\alpha)$.

The two embeddings give two different places. Take $\alpha=\sqrt2-1$:

$$|\alpha|_{\sigma_1}=|1.41421\ldots-1|=0.41421\ldots<1,\qquad |\alpha|_{\sigma_2}=|-1.41421\ldots-1|=2.41421\ldots>1.$$

If the two absolute values were equivalent, $|\alpha|_{\sigma_2}=|\alpha|_{\sigma_1}^{\,c}$ with $c>0$ would also be less than 1. It is not, so they are inequivalent. Hence $\mathbb{Q}(\sqrt2)$ has **two archimedean places**, both real. Both restrict to the ordinary absolute value on $\mathbb{Q}$, so we say both lie **above** $\infty$.

The **norm** $N(\alpha)=\sigma_1(\alpha)\sigma_2(\alpha)=a^2-2b^2$ combines the two places by multiplication, as the trace $\sigma_1(\alpha)+\sigma_2(\alpha)=2a$ combines them by addition. The norm is multiplicative: $N(\alpha\beta)=N(\alpha)N(\beta)$, because each $\sigma_i$ preserves products.

### Finite places: how primes factor in $\mathbb{Z}[\sqrt2]$

:::note Notation
In this section $\pi$ names a prime element of the ring $\mathbb{Z}[\sqrt2]$. It is not the number $3.14159\dots$

The ring $\mathbb{Z}[\sqrt2]=\{a+b\sqrt2: a,b\in\mathbb{Z}\}$ plays the role of the integers inside $K$. We state without proof that it has unique factorization into primes, up to units (elements of norm $\pm1$, such as $1+\sqrt2$, whose norm is $1-2=-1$). For each prime element $\pi$ there is a valuation $v_\pi(\alpha)$, the exponent of $\pi$ in $\alpha$, and a finite place measuring divisibility by $\pi$. The places above a rational prime $p$ come from the prime elements dividing $p$. We check three primes.

:::example The prime 7 splits into two
$$(3+\sqrt2)(3-\sqrt2)=9-2=7.$$
Each factor has norm $9-2=7$, a prime integer. If $3+\sqrt2=\beta\gamma$, then $N(\beta)N(\gamma)=7$, so one factor has norm $\pm1$ and is a unit. So $3+\sqrt2$ is irreducible, and likewise $3-\sqrt2$. They are not unit multiples of each other: $(3+\sqrt2)/(3-\sqrt2)=(3+\sqrt2)^2/7=(11+6\sqrt2)/7$, which is not in $\mathbb{Z}[\sqrt2]$. So there are **two places above 7**. Modulo $3+\sqrt2$ we have $\sqrt2\equiv-3\equiv4$; modulo $3-\sqrt2$ we have $\sqrt2\equiv3$. These are the two square roots of 2 modulo 7 found in the [equations lecture](#equations).

:::example The prime 2 ramifies
$$2=(\sqrt2)^2.$$
The element $\sqrt2$ has norm $0-2\cdot1=-2$, a prime up to sign, so it is irreducible. The prime 2 becomes the square of one prime. There is **one place above 2**, and $v_{\sqrt2}(2)=2$.

:::example The prime 3 stays prime
Reducing modulo 3 gives $\mathbb{Z}[\sqrt2]/(3)\cong(\mathbb{Z}/3)[x]/(x^2-2)$. The squares modulo 3 are 0 and 1, so $x^2-2$ has no root modulo 3 and, having degree 2, is irreducible. The quotient is therefore a field with 9 elements, which means 3 is a prime element of $\mathbb{Z}[\sqrt2]$. There is **one place above 3**.

| $p$ | roots of $x^2\equiv2\pmod p$ | factorization in $\mathbb{Z}[\sqrt2]$ | places above $p$ |
|---|---|---|---|
| 2 | $x\equiv0$ (double) | $(\sqrt2)^2$ | 1 |
| 3 | none | $3$ | 1 |
| 7 | $3,4$ | $(3+\sqrt2)(3-\sqrt2)$ | 2 |

The table illustrates a general theorem (Dedekind's factorization criterion) relating the factorization of $p$ to the factorization of $x^2-2$ modulo $p$. We use only the three verified cases.

### Simultaneous approximation at several places

:::definition Simultaneous approximation
Given several places $v_1,\dots,v_k$ of a field and target values $t_1,\dots,t_k$ (in the corresponding completions), **simultaneous approximation** asks for one element $\alpha$ of the field with $|\alpha-t_i|_{v_i}$ small for every $i$ at the same time.

For $\mathbb{Q}(\sqrt2)$ and its two real places this is concrete. We want $\alpha=a+b\sqrt2$ with $\sigma_1(\alpha)\approx u$ and $\sigma_2(\alpha)\approx w$ for given reals $u,w$. Solving $a+b\sqrt2=u$, $a-b\sqrt2=w$ exactly gives $a=(u+w)/2$ and $b=(u-w)/(2\sqrt2)$. These are real; replacing them by nearby rationals gives an $\alpha\in K$ close to both targets.

:::example One place near 1, the other near 0
Take $u=1$, $w=0$. Then $a=1/2$ and $b=1/(2\sqrt2)$. Replace $\sqrt2$ in $b$ by the rational approximation $7/5$, so $b=5/14$ and $\alpha=\tfrac12+\tfrac{5}{14}\sqrt2$. Now
$$\sigma_1(\alpha)=0.5+\tfrac{5}{14}(1.41421\ldots)=1.00508\ldots,\qquad \sigma_2(\alpha)=0.5-0.50508\ldots=-0.00508\ldots$$
Better rational approximations of $\sqrt2$ make both errors smaller.

The trace of this $\alpha$ is $2a=1$: almost all of it comes from the first place, and the second place contributes almost nothing. The trace lecture used exactly this kind of control, a sum over embeddings in which chosen places dominate. As the trace lecture notes, the ATG preprint describes applications to simultaneous approximation at different places; those are preprint claims and are not used here.

:::check
How many places of $\mathbb{Q}(\sqrt2)$ lie above the prime 7?
Count the non-associate prime factors of 7 in $\mathbb{Z}[\sqrt2]$.
$7=(3+\sqrt2)(3-\sqrt2)$ with two non-associate prime factors, so two places.
2

:::exercise
Show that 5 stays prime in $\mathbb{Z}[\sqrt2]$.
Follow the argument for 3.
The squares modulo 5 are $0,1,4,4,1$, so $x^2\equiv2\pmod5$ has no solution and $x^2-2$ is irreducible over $\mathbb{Z}/5$. Hence $\mathbb{Z}[\sqrt2]/(5)\cong(\mathbb{Z}/5)[x]/(x^2-2)$ is a field with 25 elements, and 5 is prime. There is one place above 5.

:::exercise
Find $\alpha\in\mathbb{Q}(\sqrt2)$ with $|\sigma_1(\alpha)|<0.01$ and $|\sigma_2(\alpha)-1|<0.01$.
Swap the roles of $u$ and $w$ in the worked example.
With $u=0$, $w=1$ we get $a=1/2$, $b=-1/(2\sqrt2)$. Using $7/5$ for $\sqrt2$ gives $\alpha=\tfrac12-\tfrac5{14}\sqrt2$. Then $\sigma_1(\alpha)=0.5-0.50508\ldots=-0.00508\ldots$ and $\sigma_2(\alpha)=0.5+0.50508\ldots=1.00508\ldots$, both within 0.01 of the targets.

### Summary

- A place is an equivalence class of nontrivial absolute values; the places of $\mathbb{Q}$ are $\infty$ and the primes.
- Each real embedding of a number field gives an archimedean place; $\mathbb{Q}(\sqrt2)$ has two, both above $\infty$.
- Finite places of $\mathbb{Q}(\sqrt2)$ come from prime factors in $\mathbb{Z}[\sqrt2]$: 7 splits, 2 ramifies, 3 stays prime.
- Simultaneous approximation asks for one field element close to given targets at several places; for the two real places of $\mathbb{Q}(\sqrt2)$ it reduces to approximating $a$ and $b$ by rationals.

The next lecture multiplies the absolute values over all places to define heights and the product formula.

## Heights and the product formula | heights | Độ cao và công thức tích | Established

The **height** of a rational number measures how much information is needed to write it down. This lecture defines the naive height, shows that only finitely many rationals have bounded height, and rewrites the height as a product over all [places](#places). The same product over places, the [product formula](#absvalue), explains the basic mechanism of many arithmetic proofs, including the [two-site proof](#lower) of stage 10.

### The naive height

:::definition Naive height
Write a nonzero rational number as $x=a/b$ in lowest terms, with integers $a,b$, $b\ge1$ and $\gcd(a,b)=1$. Its **height** is $H(x)=\max(|a|,|b|)$. Set $H(0)=1$ (from $0=0/1$).

Examples:

$$H(3)=\max(3,1)=3,\qquad H\!\left(-\tfrac{6}{4}\right)=H\!\left(-\tfrac32\right)=3,\qquad H\!\left(\tfrac{12}{35}\right)=35.$$

The fraction must be reduced first: $-6/4$ and $-3/2$ are the same number, and the height uses the reduced form.

Height is not size. The numbers $1/1000$ and $1000$ are far apart on the real line but both have height 1000. The numbers $1/2$ and $500/1001$ are close on the real line, but their heights are 2 and 1001.

### Finitely many rationals of bounded height

:::theorem Finiteness
For every $N\ge1$, the set of rationals $x$ with $H(x)\le N$ is finite. It has at most $(2N+1)N$ elements.

:::proof Count numerators and denominators
If $H(a/b)\le N$ in lowest terms, then $|a|\le N$ and $1\le b\le N$. There are $2N+1$ choices for $a$ and $N$ for $b$, so at most $(2N+1)N$ pairs.

The exact counts are smaller, because reduced pairs are needed. For heights exactly $k\ge2$, the reduced fractions are $a/b$ with $|a|=k$ and $b<k$ coprime to $k$, or $b=k$ and $|a|<k$ coprime to $k$. Writing $\varphi(k)$ for the number of integers in $1,\dots,k$ coprime to $k$, that is $4\varphi(k)$ numbers. Height 1 gives $0,1,-1$.

| $N$ | new rationals of height exactly $N$ | total with $H\le N$ |
|---|---|---|
| 1 | $0,\ \pm1$ | 3 |
| 2 | $\pm2,\ \pm\tfrac12$ | 7 |
| 3 | $\pm3,\ \pm\tfrac13,\ \pm\tfrac23,\ \pm\tfrac32$ | 15 |

This finiteness is why heights are useful: a statement about "all rational points of height at most $N$" is a statement about a finite, computable list.

### The product formula and the height via places

Recall the [product formula](#absvalue): for every nonzero rational $x$,

$$|x|_\infty\prod_p|x|_p=1,$$

where only finitely many factors differ from 1.

:::example Product formula for $x=12/35$
Factor: $12=2^2\cdot3$ and $35=5\cdot7$. The nontrivial factors are
$$|x|_\infty=\tfrac{12}{35},\quad |x|_2=2^{-2}=\tfrac14,\quad |x|_3=3^{-1}=\tfrac13,\quad |x|_5=5^{1}=5,\quad |x|_7=7^{1}=7.$$
Every other prime gives 1. The product is $\tfrac{12}{35}\cdot\tfrac14\cdot\tfrac13\cdot5\cdot7=\tfrac{12}{35}\cdot\tfrac{35}{12}=1$.

The height can be written as a product over places of the same kind.

:::theorem Height as a product over places
For every nonzero rational $x$,
$$H(x)=\prod_{v}\max(1,|x|_v),$$
where $v$ runs over $\infty$ and all primes.

:::proof
Write $x=a/b$ in lowest terms with $b\ge1$. For a prime $p$ dividing $b$, $p$ does not divide $a$, so $|x|_p=p^{v_p(b)}>1$. For a prime not dividing $b$, $|x|_p\le1$ and the factor is 1. Hence $\prod_p\max(1,|x|_p)=\prod_{p\mid b}p^{v_p(b)}=b$. The archimedean factor is $\max(1,|a|/b)$. Multiplying, $b\cdot\max(1,|a|/b)=\max(b,|a|)=H(x)$.

Check on $x=12/35$: the factors are $\max(1,12/35)=1$ at $\infty$, $\max(1,1/4)=1$ at 2, $\max(1,1/3)=1$ at 3, $\max(1,5)=5$ at 5 and $\max(1,7)=7$ at 7. The product is $35=\max(12,35)$, as it should be.

This form of the definition extends to number fields, using their places, and is the starting point of the theory of heights in arithmetic geometry.

### Small at some places, large at others

The product formula has a direct consequence for integers. If $N$ is a nonzero integer, then $|N|_p\le1$ for every prime $p$, so

$$|N|_\infty=\frac{1}{\prod_p|N|_p}\ge1.$$

If moreover $2^k$ divides $N$, then $|N|_2\le2^{-k}$, and the same computation gives $|N|_\infty\ge2^k$. This is the statement used in [Step 2 of the two-site proof](#lower): a nonzero integer multiple of $2^k$ has absolute value at least $2^k$.

Many arithmetic proofs follow one pattern:

1. Construct a number $N$ that is a nonzero integer (or a nonzero algebraic integer).
2. Show that $N$ is small at some places, using analysis (estimates, norms, approximations).
3. Show that $N$ is small $p$-adically, that is divisible, at other places, using arithmetic.
4. The product formula forbids $N$ from being small at every place at once, giving a contradiction or an inequality.

:::example An integer that cannot be small: approximating $\sqrt2$
Let $a,b$ be integers with $b\ge1$. Then $a^2-2b^2=(a+b\sqrt2)(a-b\sqrt2)$ is an integer, the norm from the [places lecture](#places). It is nonzero because $\sqrt2$ is irrational ([equations lecture](#equations)). So $|a^2-2b^2|\ge1$. Dividing by $b^2$:
$$\left|\frac ab-\sqrt2\right|\cdot\left|\frac ab+\sqrt2\right|\ge\frac1{b^2}.$$
If $|a/b-\sqrt2|\le1$, then $0<a/b+\sqrt2\le2\sqrt2+1<4$, so $|a/b-\sqrt2|>1/(4b^2)$. Rationals of small height cannot be extremely close to $\sqrt2$.

In the two-site proof the roles are the same. The integer is a determinant. Divisibility by a power of 2 (the place 2) makes it large on the real line; the Frobenius norm estimate (the place $\infty$) makes it small. The two bounds together limit the rank.

:::check
What is the height of $-6/4$?
Reduce the fraction first.
$-6/4=-3/2$ in lowest terms, so $H=\max(3,2)=3$.
3

:::exercise
List the rationals of height exactly 4 and give the number of rationals with $H(x)\le4$.
Use $|a|=4$ with $b\in\{1,3\}$, and $b=4$ with $|a|\in\{1,3\}$.
Height exactly 4: $\pm4$, $\pm\tfrac43$, $\pm\tfrac14$, $\pm\tfrac34$, which is $8=4\varphi(4)$ numbers. Adding the 15 of height at most 3 gives 23.

:::exercise
Use the product-over-places formula to prove $H(1/x)=H(x)$ for nonzero rational $x$.
Show that $\max(1,|1/x|_v)=\max(1,|x|_v)/|x|_v$ at each place.
At each place, $\max(1,1/t)=\max(t,1)/t$ for $t=|x|_v>0$. Taking the product over all places, $H(1/x)=\prod_v\max(1,|x|_v)\big/\prod_v|x|_v=H(x)/1$ by the product formula. (Directly: $a/b$ and $b/a$ have the same two numbers $|a|,|b|$.)

### Summary

- The naive height of $a/b$ in lowest terms is $\max(|a|,|b|)$; it measures complexity, not size.
- Only finitely many rationals have height at most $N$: 3, 7, 15, 23 for $N=1,2,3,4$.
- The product formula gives $H(x)=\prod_v\max(1,|x|_v)$, checked on $12/35$ where both sides equal 35.
- A nonzero integer has $|N|_\infty\ge1$, and $|N|_\infty\ge2^k$ if $2^k\mid N$: small at one place forces large at another.

This "divisible but bounded" mechanism returns in stage 10, where [arithmetic tensor geometry](#atgintro) applies it to approximations of tensors. The next lecture returns to equations and finds every rational point of a circle.

## Rational points on conics | conics | Điểm hữu tỉ trên đường conic | Established

The [equations lecture](#equations) showed that $x^2+y^2=3$ has no rational points. This lecture shows the opposite behaviour for $x^2+y^2=1$: it has infinitely many rational points, and we can list all of them with one formula. The method uses lines with rational slope and the fact that a quadratic with one rational root has a second rational root.

### Conics and rational lines

:::definition Conic
A **conic** over $\mathbb{Q}$ is the solution set of one equation $f(x,y)=0$, where $f$ is a polynomial of degree 2 with rational coefficients. We assume $f$ does not factor into two linear polynomials, even over $\mathbb{C}$. Its rational points are $X(\mathbb{Q})=\{(x,y)\in\mathbb{Q}^2: f(x,y)=0\}$.

A line through a point $P=(x_0,y_0)$ with slope $t$ is the set of points $(x,\,y_0+t(x-x_0))$. If $P$ has rational coordinates and $t$ is rational, every rational $x$ gives a rational point on the line.

The key fact is about quadratics.

:::theorem Second root of a quadratic
Let $\alpha u^2+\beta u+\gamma=0$ with rational $\alpha\neq0,\beta,\gamma$. If one root $u_1$ is rational, the other root $u_2$ is rational.

:::proof Sum of roots
Expanding $\alpha(u-u_1)(u-u_2)$ and comparing coefficients gives $u_1+u_2=-\beta/\alpha$. Hence $u_2=-\beta/\alpha-u_1$ is a difference of rationals.

### Worked example: the unit circle

Let $X$ be the circle $x^2+y^2=1$ and take the rational point $P=(-1,0)$. The line through $P$ with slope $t$ is $y=t(x+1)$. Substitute into the circle:

$$x^2+t^2(x+1)^2=1.$$

Expand and collect powers of $x$:

$$(1+t^2)x^2+2t^2x+(t^2-1)=0.$$

One root is $x=-1$, because $P$ lies on both the line and the circle. Check: $(1+t^2)-2t^2+t^2-1=0$. The product of the two roots is $(t^2-1)/(1+t^2)$. Dividing by the known root $-1$ gives the second root

$$x=\frac{1-t^2}{1+t^2},\qquad y=t(x+1)=t\cdot\frac{2}{1+t^2}=\frac{2t}{1+t^2}.$$

Verify directly that this point lies on the circle:

$$\left(\frac{1-t^2}{1+t^2}\right)^2+\left(\frac{2t}{1+t^2}\right)^2=\frac{1-2t^2+t^4+4t^2}{(1+t^2)^2}=\frac{(1+t^2)^2}{(1+t^2)^2}=1.$$

In reverse, a rational point $(x,y)\neq(-1,0)$ on the circle determines the rational slope $t=y/(x+1)$ of the line joining it to $P$. (If $x=-1$ then $y^2=0$, so the point is $P$ itself.) The point $P$ corresponds to the vertical line through $P$, which has no slope. So

$$X(\mathbb{Q})=\left\{\left(\tfrac{1-t^2}{1+t^2},\tfrac{2t}{1+t^2}\right): t\in\mathbb{Q}\right\}\cup\{(-1,0)\}.$$

```mermaid
flowchart TD
A["Find one rational point P"] --> B["Line through P with rational slope t"]
B --> C["Substitute: quadratic in x"]
C --> D["Known root at P"]
D --> E["Second root is rational"]
E --> F["New rational point"]
F --> G["Inverse: slope from P to point"]
```

### Pythagorean triples

Write $t=m/n$ with integers $m,n$, $n\ge1$. Multiplying numerator and denominator by $n^2$:

$$x=\frac{n^2-m^2}{n^2+m^2},\qquad y=\frac{2mn}{n^2+m^2}.$$

Clearing the common denominator in $x^2+y^2=1$ gives the integer identity

$$(n^2-m^2)^2+(2mn)^2=(n^2+m^2)^2.$$

Take $t=1/2$, so $m=1,n=2$: $n^2-m^2=3$, $2mn=4$, $n^2+m^2=5$. This gives $(3,4,5)$ and the point $(3/5,4/5)$.

Take $t=2/3$, so $m=2,n=3$: $n^2-m^2=5$, $2mn=12$, $n^2+m^2=13$. This gives $(5,12,13)$ and the point $(5/13,12/13)$.

:::warning Common factors
When $m$ and $n$ are both odd, all three numbers are even. For $t=1/3$ the formula gives $(8,6,10)$, which is twice $(4,3,5)$. The point on the circle, $(4/5,3/5)$, is the same either way.

### One rational point gives infinitely many

:::theorem Conics with a rational point
If a conic over $\mathbb{Q}$ has one rational point $P$, it has infinitely many rational points.

:::proof Sketch
Substitute the line through $P$ with rational slope $t$ into $f(x,y)=0$. The result is a polynomial in $x$ of degree at most 2 with rational coefficients, and $x_0$ is a root. For all but finitely many $t$ the coefficient of $x^2$ is nonzero (it is a nonzero polynomial in $t$ of degree at most 2, because $f$ has degree 2 and does not factor). For those $t$ the second root is rational by the theorem above, giving a rational point $Q_t$ (possibly $Q_t=P$ when the line is tangent, which happens for at most one slope). Different slopes give different points $Q_t\neq P$, since $Q_t$ and $P$ determine the line. Infinitely many rational slopes remain, so there are infinitely many rational points.

The theorem says nothing about conics with no rational point. For $x^2+y^2=3$ there is no starting point, and the method cannot begin. Deciding whether a starting point exists is the subject of the [local–global lecture](#localglobal).

:::check
For $t=1/4$, what is the largest number in the integer triple $(n^2-m^2,\,2mn,\,n^2+m^2)$?
Here $m=1$ and $n=4$.
The triple is $(15,8,17)$ and $15^2+8^2=225+64=289=17^2$.
17

:::exercise
Which rational slope $t$ through $(-1,0)$ produces the point $(8/17,15/17)$? Check your answer with the formulas.
Use the inverse map $t=y/(x+1)$.
$t=(15/17)/(25/17)=15/25=3/5$. Then $1+t^2=34/25$, $x=(1-9/25)/(34/25)=16/34=8/17$ and $y=(6/5)/(34/25)=30/34=15/17$.

:::exercise
The conic $x^2+y^2=2$ contains $P=(1,1)$. Use the line $y-1=t(x-1)$ to find the second intersection point as a function of $t$, and evaluate it at $t=2$.
Put $u=x-1$; the quadratic in $u$ has the root $u=0$.
Substituting $x=1+u$, $y=1+tu$ gives $(1+u)^2+(1+tu)^2=2$, which expands to $(1+t^2)u^2+(2+2t)u=0$. The second root is $u=-2(1+t)/(1+t^2)$. At $t=2$, $u=-6/5$, so $x=-1/5$ and $y=1+2(-6/5)=-7/5$. Check: $1/25+49/25=2$.

### Summary

- A conic is the zero set of an irreducible degree-2 polynomial; its rational points form $X(\mathbb{Q})$.
- A quadratic with rational coefficients and one rational root has a second rational root.
- Lines through $(-1,0)$ with rational slope $t$ give all rational points $\left(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\right)$ of the unit circle, apart from $(-1,0)$ itself.
- Writing $t=m/n$ produces Pythagorean triples such as $(3,4,5)$ and $(5,12,13)$.
- One rational point on a conic gives infinitely many; with none, the method cannot start.

The next lecture adds the points at infinity, which turns the parametrization into a bijection with the projective line. Later lectures ask how to decide whether a conic has a first rational point, using the real and $p$-adic solution sets.

## Projective space and projective conics | projective | Không gian xạ ảnh và đường conic xạ ảnh | Established

In the [conics lecture](#conics) every rational point of the circle $x^2+y^2=1$ came from a slope $t$, except the starting point $(-1,0)$, which needed the vertical line with no slope. This lecture introduces projective space, in which the missing slope becomes a genuine point and any two distinct lines meet. It also explains why later lectures, starting with the [local–global lecture](#localglobal), replace an equation such as $x^2+y^2=3$ by a homogeneous one such as $x^2+y^2-3z^2$.

### Points as lines through the origin

Let $F$ be a field, for example $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$ or $\mathbb{F}_p=\mathbb{Z}/p\mathbb{Z}$.

:::definition Projective space
The **projective space** $\mathbb{P}^n(F)$ is the set of lines through the origin in $F^{n+1}$. A nonzero vector $(x_0,\dots,x_n)$ spans one such line, and two nonzero vectors span the same line exactly when one is a nonzero scalar multiple of the other. We write $[x_0:\dots:x_n]$ for the line spanned by $(x_0,\dots,x_n)$ and call $x_0,\dots,x_n$ its **homogeneous coordinates**. So $[x_0:\dots:x_n]=[\lambda x_0:\dots:\lambda x_n]$ for every $\lambda\neq0$, and $[0:\dots:0]$ is not a point.

For example, in $\mathbb{P}^2(\mathbb{Q})$ we have $[1:2:3]=[2:4:6]=[-\tfrac13:-\tfrac23:-1]$. In $\mathbb{P}^2(\mathbb{F}_5)$, multiplying by $2$ gives $[1:2:3]=[2:4:6]=[2:4:1]$, since $6\equiv1\pmod 5$.

The **projective line** $\mathbb{P}^1(F)$ has points $[x:y]$. If $y\neq0$, divide by $y$: $[x:y]=[t:1]$ with $t=x/y$, and different $t$ give different points. If $y=0$, then $x\neq0$ and $[x:0]=[1:0]$. Hence

$$\mathbb{P}^1(F)=\{[t:1]: t\in F\}\cup\{[1:0]\}.$$

The point $[1:0]$ is written $\infty$. Read as a slope $x/y$, it is the slope of a vertical line, the point the conics lecture lacked.

### The affine chart and the points at infinity

The **projective plane** $\mathbb{P}^2(F)$ has points $[x:y:z]$. Split them by whether $z=0$.

- If $z\neq0$, then $[x:y:z]=[x/z:y/z:1]$. The map $(a,b)\mapsto[a:b:1]$ is a bijection from $F^2$ onto these points. This copy of $F^2$ is the **affine chart** $z\neq0$.
- If $z=0$, the points $[x:y:0]$ form a copy of $\mathbb{P}^1(F)$. They are the **points at infinity**, and together they form the **line at infinity** $z=0$.

A polynomial $f(x,y)$ of degree $d$ is turned into a projective equation by **homogenizing**: set $G(X,Y,Z)=Z^d f(X/Z,Y/Z)$. Every monomial of $G$ then has degree exactly $d$, so $G(\lambda X,\lambda Y,\lambda Z)=\lambda^d G(X,Y,Z)$. Whether $G$ vanishes at a point therefore does not depend on the chosen homogeneous coordinates, and the zero set of $G$ in $\mathbb{P}^2(F)$ is well defined.

:::example The circle at infinity
Homogenizing $x^2+y^2-1$ (degree $d=2$) gives $Z^2\left((X/Z)^2+(Y/Z)^2-1\right)=X^2+Y^2-Z^2$, so the projective circle is $X^2+Y^2=Z^2$. In the chart $Z=1$ it is the old circle. Its points at infinity satisfy $Z=0$ and $X^2+Y^2=0$. Over $\mathbb{Q}$ or $\mathbb{R}$ this forces $X=Y=0$, which is not a point, so the circle has no real points at infinity. Over $\mathbb{C}$, put $X=1$: $Y^2=-1$ gives the two points $[1:i:0]$ and $[1:-i:0]$.

### Two distinct lines meet in exactly one point

:::definition Line in the projective plane
A **line** in $\mathbb{P}^2(F)$ is the set of points $[X:Y:Z]$ with $aX+bY+cZ=0$, where $(a,b,c)\in F^3$ is nonzero. The vectors $(a,b,c)$ and $\lambda(a,b,c)$ with $\lambda\neq0$ give the same line.

The affine line $ax+by+c=0$ homogenizes to $aX+bY+cZ=0$. The line at infinity is $Z=0$, with $(a,b,c)=(0,0,1)$.

:::theorem Two lines meet once
Two distinct lines in $\mathbb{P}^2(F)$ meet in exactly one point.

:::proof Rank–nullity
Let the lines have coefficient vectors $u=(a,b,c)$ and $u'=(a',b',c')$. A point $[X:Y:Z]$ lies on both exactly when $(X,Y,Z)$ is a nonzero solution of $M(X,Y,Z)^T=0$, where $M$ is the $2\times3$ matrix with rows $u$ and $u'$. The lines are distinct, so $u'$ is not a multiple of $u$, and both are nonzero. Hence the rows are linearly independent and $\operatorname{rank}M=2$. By [rank–nullity](#rank), $\dim\ker M=3-2=1$. The kernel is one line through the origin in $F^3$, which is exactly one point of $\mathbb{P}^2(F)$.

To find the point, use the cross product. For $u=(a,b,c)$ and $u'=(a',b',c')$,

$$u\times u'=(bc'-cb',\ ca'-ac',\ ab'-ba').$$

A direct expansion shows $u\cdot(u\times u')=0$ and $u'\cdot(u\times u')=0$. The three entries of $u\times u'$ are, up to sign, the $2\times2$ [minors](#minors) of $M$, and at least one minor is nonzero when $\operatorname{rank}M=2$. So $u\times u'$ is a nonzero vector in the kernel, and it gives the intersection point.

:::example Parallel lines meet at infinity
The affine lines $y=2x$ and $y=2x+1$ are parallel and do not meet in $F^2$. Homogenized, they are $2X-Y=0$ and $2X-Y+Z=0$, with $u=(2,-1,0)$ and $u'=(2,-1,1)$. Then
$$u\times u'=\big((-1)(1)-(0)(-1),\ (0)(2)-(2)(1),\ (2)(-1)-(-1)(2)\big)=(-1,-2,0).$$
The intersection point is $[-1:-2:0]=[1:2:0]$. It lies on the line at infinity, and it is the common direction $(1,2)$ of the two lines, which have slope $2$.

For two lines that do meet in the affine chart, take $x+y=1$ and $x-y=0$. Their vectors are $(1,1,-1)$ and $(1,-1,0)$, and

$$(1,1,-1)\times(1,-1,0)=\big((1)(0)-(-1)(-1),\ (-1)(1)-(1)(0),\ (1)(-1)-(1)(1)\big)=(-1,-1,-2).$$

So the point is $[1:1:2]=[\tfrac12:\tfrac12:1]$, the affine point $(\tfrac12,\tfrac12)$. Check: $\tfrac12+\tfrac12=1$ and $\tfrac12-\tfrac12=0$.

### A conic with a rational point is a projective line

Let $C$ be the projective circle $X^2+Y^2=Z^2$ over $\mathbb{Q}$. Define a map from $\mathbb{P}^1(\mathbb{Q})$ to $C$ by

$$[m:n]\longmapsto[\,n^2-m^2:\ 2mn:\ n^2+m^2\,].$$

The three entries are homogeneous of degree 2 in $(m,n)$, so scaling $(m,n)$ by $\lambda$ scales all three by $\lambda^2$, and the image point does not depend on the representative. The entries are never all zero, since $n^2+m^2=0$ forces $m=n=0$ over $\mathbb{Q}$. The image lies on $C$ by the identity $(n^2-m^2)^2+(2mn)^2=(n^2+m^2)^2$ from the conics lecture.

For $n\neq0$ we have $[m:n]=[t:1]$ with $t=m/n$, and the image is $\left[\frac{1-t^2}{1+t^2}:\frac{2t}{1+t^2}:1\right]$, which is the slope parametrization from the conics lecture. The new point is $\infty=[1:0]$:

$$[1:0]\longmapsto[\,0-1:\ 0:\ 0+1\,]=[-1:0:1],$$

which is the affine point $(-1,0)$. The point that had no slope now has the slope $\infty$.

The inverse map sends a point $[X:Y:Z]$ of $C$ to its slope seen from $(-1,0)$, which is $y/(x+1)=Y/(X+Z)$. Because $Y^2=Z^2-X^2=(Z-X)(Z+X)$ on $C$, the same slope can be written $(Z-X)/Y$. So

$$[X:Y:Z]\longmapsto[\,Y:\ X+Z\,]=[\,Z-X:\ Y\,].$$

The two expressions agree wherever both are defined, and they never fail together: if $Y=0$, $X+Z=0$ and $Z-X=0$, then $X=Y=Z=0$. At $[-1:0:1]$ the first fails and the second gives $[2:0]=[1:0]$. Composing with the forward map, $X+Z=2n^2$ and $Y=2mn$ give $[2mn:2n^2]=[m:n]$ when $n\neq0$, and $Z-X=2m^2$ gives $[2m^2:2mn]=[m:n]$ when $m\neq0$. So the two maps are inverse bijections between $\mathbb{P}^1(\mathbb{Q})$ and $C(\mathbb{Q})$.

:::theorem Conics with a point
Let $F$ be a field in which $2\neq0$, and let $C$ be a conic over $F$ whose equation does not factor into linear polynomials over any larger field (such a conic is called **smooth**; the [varieties lecture](#varieties) explains the word). If $C$ has a point $P$ with coordinates in $F$, then projecting from $P$ gives a bijection between $\mathbb{P}^1(F)$ and the projective points of $C$ over $F$. Both the map and its inverse are given by homogeneous polynomials, so $C$ is **isomorphic** to $\mathbb{P}^1$.

The proof is the line argument of the [conics lecture](#conics), carried out in $\mathbb{P}^2$: each line through $P$ meets $C$ in one further point, the tangent line at $P$ corresponds to $P$ itself, and in projective coordinates no slope is missing. We state the general case without proof; see Silverman–Tate, *Rational Points on Elliptic Curves*, Chapter I. A consequence over a finite field: a smooth conic with an $\mathbb{F}_p$-point has exactly as many projective points as $\mathbb{P}^1(\mathbb{F}_p)$, which the next section counts.

### Counting points over a finite field

:::theorem Size of the projective plane
For a prime $p$, $\mathbb{P}^1(\mathbb{F}_p)$ has $p+1$ points and $\mathbb{P}^2(\mathbb{F}_p)$ has $p^2+p+1$ points.

:::proof Count vectors, then divide
There are $p^3-1$ nonzero vectors in $\mathbb{F}_p^3$. Each point of $\mathbb{P}^2(\mathbb{F}_p)$ is the set of nonzero multiples $\lambda v$ of one nonzero $v$. There are $p-1$ choices of $\lambda\neq0$, and they give different vectors, since $\lambda v=\mu v$ with $v\neq0$ forces $\lambda=\mu$. So every point contains exactly $p-1$ nonzero vectors, and the number of points is
$$\frac{p^3-1}{p-1}=p^2+p+1.$$
The same argument in $\mathbb{F}_p^2$ gives $(p^2-1)/(p-1)=p+1$ points of $\mathbb{P}^1(\mathbb{F}_p)$.

The affine chart gives the same total: $p^2$ points with $z\neq0$, plus the line at infinity, a copy of $\mathbb{P}^1(\mathbb{F}_p)$ with $p+1$ points.

For $p=2$ the only nonzero scalar is $1$, so each point is one nonzero vector of $\mathbb{F}_2^3$, and there are $2^3-1=7$ points. Each line $aX+bY+cZ=0$ is also given by one nonzero vector $(a,b,c)$, so there are 7 lines, and each line has $2+1=3$ points. This configuration is called the **Fano plane**.

:::note Notation
$\#S$ is the number of elements of the finite set $S$. It means the same as $|S|$.

| $p$ | $\#\mathbb{P}^1(\mathbb{F}_p)$ | $\#\mathbb{P}^2(\mathbb{F}_p)$ |
|---|---|---|
| 2 | 3 | 7 |
| 3 | 4 | 13 |
| 5 | 6 | 31 |
| 7 | 8 | 57 |

:::check
How many points does the projective plane $\mathbb{P}^2(\mathbb{F}_3)$ have?
Count nonzero vectors in $\mathbb{F}_3^3$ and divide by the number of nonzero scalars.
There are $3^3-1=26$ nonzero vectors and $2$ nonzero scalars, so $26/2=13=9+3+1$.
13

:::exercise
Find the intersection point in $\mathbb{P}^2(\mathbb{Q})$ of the affine lines $x+2y=3$ and $2x+4y=1$, and explain the answer.
Homogenize both equations and take the cross product of their coefficient vectors.
The lines are $X+2Y-3Z=0$ and $2X+4Y-Z=0$, with vectors $(1,2,-3)$ and $(2,4,-1)$. The cross product is $\big((2)(-1)-(-3)(4),\ (-3)(2)-(1)(-1),\ (1)(4)-(2)(2)\big)=(10,-5,0)$, so the point is $[10:-5:0]=[2:-1:0]$. Check: $2+2(-1)-0=0$ and $2\cdot2+4(-1)-0=0$. The point lies on the line at infinity because both affine lines have slope $-\tfrac12$ and are parallel; $(2,-1)$ is their common direction.

:::exercise
Over $\mathbb{F}_5$, compute the image of each of the six points of $\mathbb{P}^1(\mathbb{F}_5)$ under $[m:n]\mapsto[n^2-m^2:2mn:n^2+m^2]$, and check that you obtain six different points of $X^2+Y^2=Z^2$.
Use the points $[1:0]$ and $[m:1]$ for $m=0,1,2,3,4$, reduce modulo 5, and scale so that the last nonzero coordinate is simple.
$[1:0]\mapsto[-1:0:1]=[4:0:1]$. $[0:1]\mapsto[1:0:1]$. $[1:1]\mapsto[0:2:2]=[0:1:1]$. $[2:1]\mapsto[1-4:4:5]=[2:4:0]=[1:2:0]$. $[3:1]\mapsto[1-9:6:10]=[2:1:0]=[1:3:0]$ (multiply by 3). $[4:1]\mapsto[1-16:8:17]=[0:3:2]=[0:4:1]$ (multiply by 3). The six points are different. The four affine ones are $(4,0),(1,0),(0,1),(0,4)$, the solutions of $x^2+y^2=1$ in $\mathbb{F}_5$; the two at infinity are $[1:2:0]$ and $[1:3:0]$, where $X^2+Y^2=0$ because $2^2=4\equiv-1$ and $3^2=9\equiv-1$. This matches the count $5+1=6$ from the theorem on conics with a point.

### Summary

- $\mathbb{P}^n(F)$ is the set of lines through the origin in $F^{n+1}$, written in homogeneous coordinates $[x_0:\dots:x_n]$ up to a nonzero scalar.
- $\mathbb{P}^2(F)$ is the affine plane $z\neq0$ together with the line at infinity $z=0$; homogenizing $x^2+y^2=1$ gives $X^2+Y^2=Z^2$.
- Two distinct lines meet in exactly one point, by rank–nullity; the cross product finds it, and parallel lines meet at infinity.
- A smooth conic with a point is isomorphic to $\mathbb{P}^1$; for the circle, $[1:0]$ maps to the point $(-1,0)$ that had no slope.
- $\mathbb{P}^2(\mathbb{F}_p)$ has $p^2+p+1$ points and $\mathbb{P}^1(\mathbb{F}_p)$ has $p+1$.

The next lecture, on [varieties](#varieties), uses homogeneous polynomials and points at infinity to define projective varieties.

## Affine and projective varieties | varieties | Đa tạp affine và đa tạp xạ ảnh | Established

The [equations lecture](#equations) wrote $X(K)$ for the solutions of a system of polynomial equations in a number system $K$, and called such a solution set informally an affine variety. This lecture makes that definition precise, adds its projective version using the homogeneous coordinates of [projective space](#projective), and introduces two tools used for the rest of the stage: smooth and singular points, and Bézout's count of intersection points.

### Affine varieties

Let $F$ be a field and let $F[x_1,\dots,x_n]$ be the ring of polynomials in $n$ variables with coefficients in $F$.

:::definition Affine variety
For polynomials $f_1,\dots,f_m\in F[x_1,\dots,x_n]$, the **affine variety** they define is
$$V(f_1,\dots,f_m)=\{a\in F^n : f_1(a)=\dots=f_m(a)=0\}\subseteq F^n.$$
It is the set of common zeros of the $f_i$.

Examples in the plane $F^2$, with variables $x,y$:

- $V(y-2x-1)$ is a line.
- $V(x^2+y^2-1)$ is the circle from the [conics lecture](#conics).
- $V(x,y)=\{(0,0)\}$ is a single point.
- $V(xy)$ is the union of the two coordinate axes. In a field, $ab=0$ forces $a=0$ or $b=0$, so $xy=0$ exactly when $x=0$ or $y=0$. Hence $V(xy)=V(x)\cup V(y)$.

The last example is a case of two general rules. For polynomials $f$ and $g$,

$$V(f)\cap V(g)=V(f,g),\qquad V(f)\cup V(g)=V(fg).$$

The first holds by definition; the second because $f(a)g(a)=0$ exactly when $f(a)=0$ or $g(a)=0$.

:::example The twisted cubic
In $F^3$ with variables $x,y,z$, let $W=V(y-x^2,\ z-x^3)$. If $(a,b,c)\in W$, then $b=a^2$ and $c=a^3$, so the point is $(t,t^2,t^3)$ with $t=a$. Conversely every $(t,t^2,t^3)$ satisfies both equations. So
$$W=\{(t,t^2,t^3): t\in F\}.$$
It is a curve in space, cut out by two equations. It is called the **twisted cubic**.

### The ideal of a set of points

The reverse question asks which polynomials vanish on a given set of points.

:::definition Ideal of a set
For a subset $S\subseteq F^n$, the **ideal of $S$** is
$$I(S)=\{f\in F[x_1,\dots,x_n]: f(a)=0\text{ for every }a\in S\}.$$

$I(S)$ is an [ideal](#rings) of the polynomial ring: if $f$ and $g$ vanish on $S$, so does $f+g$, and so does $hf$ for any polynomial $h$.

:::example The $x$-axis over $\mathbb{Q}$
Let $S=V(y)\subseteq\mathbb{Q}^2$, the $x$-axis. Write a polynomial as $f(x,y)=f(x,0)+y\,g(x,y)$ (collect the terms not containing $y$; every other term has a factor $y$). If $f$ vanishes on $S$, then $f(a,0)=0$ for every $a\in\mathbb{Q}$. The one-variable polynomial $f(x,0)$ then has infinitely many roots. A nonzero polynomial of degree $d$ has at most $d$ roots ([polynomials](#polynomials)), so $f(x,0)$ is the zero polynomial and $f=y\,g$. Hence $I(S)=(y)$, the multiples of $y$.

Over a finite field the same set can carry more vanishing polynomials. In $\mathbb{F}_3$ we have $0^3-0=0$, $1^3-1=0$ and $2^3-2=6\equiv0$. So $x^3-x$ vanishes at every point of $\mathbb{F}_3^2$, although it is not the zero polynomial. As sets, $V(x^3-x)=V(0)=\mathbb{F}_3^2$.

Over $\mathbb{R}$, the sets $V(x^2+y^2+1)$ and $V(1)$ are both empty. Over $\mathbb{C}$, the first contains $(i,0)$ and the second is still empty. A set of points over one field can lose information that the equations keep. This is why arithmetic geometry works with the equations and evaluates them over many fields.

:::note Hilbert's Nullstellensatz
Over an algebraically closed field such as $\mathbb{C}$, equations and point sets match well: $V(f_1,\dots,f_m)$ is empty exactly when $1=h_1f_1+\dots+h_mf_m$ for some polynomials $h_i$. We state this without proof; see Cox–Little–O'Shea, *Ideals, Varieties, and Algorithms*, Chapter 4.

### Projective varieties and dimension

A polynomial is **homogeneous of degree $d$** if every monomial in it has total degree $d$. For such $G$, $G(\lambda x_0,\dots,\lambda x_n)=\lambda^dG(x_0,\dots,x_n)$, so whether $G$ vanishes at a point of $\mathbb{P}^n(F)$ does not depend on the homogeneous coordinates chosen.

:::definition Projective variety
For homogeneous polynomials $G_1,\dots,G_m\in F[x_0,\dots,x_n]$, the **projective variety** they define is the set of points $[a_0:\dots:a_n]\in\mathbb{P}^n(F)$ with $G_1(a)=\dots=G_m(a)=0$.

Homogenizing an affine equation, as in the [projective lecture](#projective), gives a projective variety whose points in the chart $Z\neq0$ are the affine points, together with some points at infinity.

:::example A cubic curve at infinity
The affine curve $y^2=x^3-x$ has degree 3. Homogenizing $y^2-x^3+x$ gives $Y^2Z-X^3+XZ^2$, so the projective curve is $Y^2Z=X^3-XZ^2$. At $Z=0$ the equation becomes $0=X^3$, so $X=0$. Then $Y\neq0$, and the only point at infinity is $[0:1:0]$. This single point at infinity becomes the identity of the group law in the [elliptic curves lecture](#elliptic).

**Dimension**, informally, counts the number of independent directions in which one can move inside the variety. A point has dimension 0. A line, a conic, $V(xy)$ and the twisted cubic are curves, of dimension 1. A plane $V(z)$ or a sphere $V(x^2+y^2+z^2-1)$ in $F^3$ is a surface, of dimension 2. Here each equation lowers the dimension by one, but this is a guide, not a rule: over $\mathbb{R}$ the single equation $x^2+y^2=0$ in the plane defines only the point $(0,0)$. A precise theory of dimension is in Cox–Little–O'Shea, Chapter 9.

### One variety, many fields of points

Let the $f_i$ have integer coefficients. Then $V$ can be evaluated over every field: over $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$, and, after reducing the coefficients modulo $p$, over $\mathbb{F}_p$. We write $V(K)$ for the points with coordinates in $K$. Since $\mathbb{Q}\subseteq\mathbb{R}\subseteq\mathbb{C}$,

$$V(\mathbb{Q})\subseteq V(\mathbb{R})\subseteq V(\mathbb{C}).$$

Comparing the point sets of one system of equations over all these fields is the central idea of arithmetic geometry. The table compares two circles. The finite-field counts are made by squaring every residue: the squares are $\{0,1\}$ modulo 3 and $\{0,1,4\}$ modulo 5.

| | $x^2+y^2=1$ | $x^2+y^2=3$ |
|---|---|---|
| $V(\mathbb{Q})$ | infinite | empty |
| $V(\mathbb{R})$ | circle of radius $1$ | circle of radius $\sqrt3$ |
| $V(\mathbb{F}_3)$ | $(0,\pm1),(\pm1,0)$: 4 points | $(0,0)$: 1 point |
| $V(\mathbb{F}_5)$ | $(0,\pm1),(\pm1,0)$: 4 points | $(\pm2,\pm2)$: 4 points |

For $x^2+y^2=3$ over $\mathbb{F}_5$, the only way to write $3$ as a sum of two squares from $\{0,1,4\}$ is $4+4=8\equiv3$, so $x,y\in\{2,3\}=\{\pm2\}$. Over $\mathbb{F}_3$ the equation becomes $x^2+y^2=0$, and since $-1\equiv2$ is not a square modulo 3, only $(0,0)$ remains. The reduction modulo 3 is no longer a circle: the prime 3 divides the coefficient $3$. The [local–global lecture](#localglobal) explains the empty set $V(\mathbb{Q})$ for this curve using $\mathbb{Q}_3$, and [counting points over finite fields](#finitepoints) studies $\#V(\mathbb{F}_p)$ systematically.

### Singular points and Bézout's theorem

:::note Notation
$\frac{\partial f}{\partial x}$ is the **partial derivative**: differentiate $f$ in $x$ and treat $y$ as a constant. For $f=x^2y+y^3$ we get $\frac{\partial f}{\partial x}=2xy$ and $\frac{\partial f}{\partial y}=x^2+3y^2$. Writing $(P)$ after it means evaluating at the point $P$.

:::definition Singular point
Let $f(x,y)$ be a nonconstant polynomial and $C=V(f)$ the plane curve it defines. A point $P$ of $C$ is **singular** if
$$\frac{\partial f}{\partial x}(P)=\frac{\partial f}{\partial y}(P)=0.$$
Otherwise $P$ is **smooth**, and $C$ has the tangent line $\frac{\partial f}{\partial x}(P)(x-a)+\frac{\partial f}{\partial y}(P)(y-b)=0$ at $P=(a,b)$. The curve is **smooth** if it has no singular point with coordinates in $\mathbb{C}$ (or, for a curve over $\mathbb{F}_p$, in any field containing $\mathbb{F}_p$).

:::example A cusp and a smooth cubic
For $f=y^2-x^3$: $\partial f/\partial x=-3x^2$ and $\partial f/\partial y=2y$. Both vanish only at $x=0,y=0$, and $(0,0)$ lies on the curve, since $0^2=0^3$. So $y^2=x^3$ has exactly one singular point, the origin, where the curve has a sharp point called a **cusp**.
For $f=y^2-x^3+x$: $\partial f/\partial x=-3x^2+1$ and $\partial f/\partial y=2y$. A singular point needs $y=0$, then $x^3-x=0$ to lie on the curve, so $x\in\{0,1,-1\}$. At these, $-3x^2+1$ equals $1$, $-2$, $-2$, which are nonzero. So $y^2=x^3-x$ is smooth over $\mathbb{C}$, and over every $\mathbb{F}_p$ with $p\neq2$.

Two more cases: the circle $x^2+y^2-1$ has partial derivatives $2x$ and $2y$, which vanish together only at $(0,0)$, not on the circle, so the circle is smooth. The axes $xy$ have partial derivatives $y$ and $x$, so the crossing point $(0,0)$ is singular.

:::theorem Bézout's theorem
Let $C$ and $D$ be projective plane curves of degrees $d$ and $e$ over an algebraically closed field such as $\mathbb{C}$, with no common component. Then $C$ and $D$ meet in exactly $de$ points, counted with multiplicity.

We state this without proof; see Cox–Little–O'Shea, Chapter 8. All three conditions matter, as a line ($d=1$) meeting the circle $x^2+y^2=1$ ($e=2$) shows:

- The line $y=x+1$ gives $x^2+(x+1)^2=1$, so $2x^2+2x=0$ and $x\in\{0,-1\}$. The two points are $(0,1)$ and $(-1,0)$, and $1\cdot2=2$.
- The line $y=1$ gives $x^2=0$, a double root. The tangent point $(0,1)$ counts with **multiplicity** 2.
- The line $y=2$ gives $x^2=-3$. There is no real point, but over $\mathbb{C}$ there are two: $(\pm i\sqrt3,2)$. Algebraic closure is needed.
- The line at infinity $Z=0$ misses the affine plane entirely, yet meets $X^2+Y^2=Z^2$ at $[1:i:0]$ and $[1:-i:0]$. Projective space is needed.

:::check
How many singular points does the curve $y^2=x^2(x+1)$ have over $\mathbb{C}$?
Set $f=y^2-x^3-x^2$ and solve $\partial f/\partial x=\partial f/\partial y=0$, then test which solutions lie on the curve.
$\partial f/\partial y=2y=0$ gives $y=0$, and $\partial f/\partial x=-3x^2-2x=-x(3x+2)=0$ gives $x=0$ or $x=-2/3$. The point $(0,0)$ is on the curve; at $x=-2/3$ we would need $0=\tfrac49\cdot\tfrac13=\tfrac4{27}$, which is false. So there is exactly one singular point, the origin.
1

:::exercise
Find all intersection points of $x^2+y^2=1$ and $x^2-y^2=0$ over $\mathbb{Q}$ and over $\mathbb{R}$, and compare with Bézout's theorem.
Add the two equations to find $x^2$, then use $y=\pm x$.
Adding gives $2x^2=1$, so $x=\pm\tfrac{1}{\sqrt2}$, and $x^2-y^2=0$ gives $y=\pm x$. Over $\mathbb{R}$ there are four points $(\pm\tfrac1{\sqrt2},\pm\tfrac1{\sqrt2})$ with all four sign choices; each is a simple intersection, and $2\cdot2=4$ agrees with Bézout. Over $\mathbb{Q}$ there are none, because $x^2=\tfrac12$ has no rational solution ($\sqrt2$ is irrational). The same pair of varieties has 4 real points and 0 rational points.

:::exercise
Find all singular points of the curve $x^3+y^3=3xy$ over $\mathbb{C}$.
Set $f=x^3+y^3-3xy$. The partial derivatives give $y=x^2$ and $x=y^2$.
$\partial f/\partial x=3x^2-3y$ and $\partial f/\partial y=3y^2-3x$, so $y=x^2$ and $x=y^2=x^4$. Hence $x=0$ or $x^3=1$. If $x=0$ then $y=0$, and $(0,0)$ is on the curve, so it is singular. If $x^3=1$ then $y=x^2$ satisfies $y^3=x^6=1$ and $xy=x^3=1$, so $f=1+1-3=-1\neq0$ and these points are not on the curve. The only singular point is $(0,0)$.

### Summary

- An affine variety $V(f_1,\dots,f_m)\subseteq F^n$ is the set of common zeros of polynomials; $V(f)\cup V(g)=V(fg)$ and $V(f)\cap V(g)=V(f,g)$.
- The ideal $I(S)$ collects the polynomials vanishing on $S$; over a finite field, such as $x^3-x$ on $\mathbb{F}_3$, a point set can hide nonzero equations.
- Homogeneous polynomials define projective varieties; $y^2=x^3-x$ has the single point at infinity $[0:1:0]$.
- One system of equations has points $V(\mathbb{Q})\subseteq V(\mathbb{R})\subseteq V(\mathbb{C})$ and $V(\mathbb{F}_p)$; comparing them is the core of arithmetic geometry.
- Singular points are where all partial derivatives vanish; Bézout counts $de$ intersection points over an algebraically closed field, in projective space, with multiplicity.

The next lecture, on the [local–global principle](#localglobal), compares $V(\mathbb{Q})$ with the points over $\mathbb{R}$ and every $\mathbb{Q}_p$.

## Local–global principle | localglobal | Nguyên lý địa phương–toàn cục | Established

The [conics lecture](#conics) showed that a conic with one rational point has infinitely many. This lecture asks how to decide whether a first rational point exists. The answer for quadratic equations is the Hasse–Minkowski theorem: a rational solution exists exactly when real and $p$-adic solutions exist. It builds on the [completions](#qp) $\mathbb{R}$ and $\mathbb{Q}_p$ of $\mathbb{Q}$.

### Local solvability

By [Ostrowski's theorem](#ostrowski), every nontrivial absolute value on $\mathbb{Q}$ is equivalent to the ordinary one or to a $p$-adic one. Completing $\mathbb{Q}$ for each of them gives $\mathbb{R}$ and the fields $\mathbb{Q}_2,\mathbb{Q}_3,\mathbb{Q}_5,\dots$. These are called the **local fields** of $\mathbb{Q}$, and $\mathbb{Q}$ itself is called **global**.

:::definition Local solvability
A system of polynomial equations with rational coefficients is **locally solvable** if it has a solution in $\mathbb{R}$ and a solution in $\mathbb{Q}_p$ for every prime $p$. For a homogeneous equation, "solution" means a solution other than all zeros.

:::note Notation
$P\Longrightarrow Q$ says that if $P$ holds, then $Q$ holds. It makes no claim in the other direction. The short arrow $P\Rightarrow Q$ means the same.

Since $\mathbb{Q}\subset\mathbb{R}$ and $\mathbb{Q}\subset\mathbb{Q}_p$, every rational solution is a local solution at every place. So:

$$\text{solvable over }\mathbb{Q}\ \Longrightarrow\ \text{locally solvable}.$$

The **local–global principle** for a family of equations is the reverse implication. It holds for some families and fails for others.

### Homogenize first

For a conic it is convenient to work with a homogeneous equation. The affine equation $x^2+y^2=3$ becomes the quadratic form

$$Q(x,y,z)=x^2+y^2-3z^2.$$

A rational solution $(x,y)$ of the affine equation gives the zero $(x,y,1)$ of $Q$. Conversely, a rational zero $(x,y,z)$ of $Q$ with $z\neq0$ gives the solution $(x/z,y/z)$. A zero with $z=0$ would satisfy $x^2+y^2=0$, which over $\mathbb{Q}$ forces $x=y=0$. So the affine equation has a rational point exactly when $Q$ has a nonzero rational zero.

A homogeneous equation can be scaled. If $(x,y,z)$ is a nonzero zero in $\mathbb{Q}_p$, multiply it by a power of $p$ so that all coordinates lie in $\mathbb{Z}_p$ and at least one is not divisible by $p$. Call such a zero **primitive**.

### Worked example: $x^2+y^2-3z^2$ has no zero in $\mathbb{Q}_3$

:::example No 3-adic zero
Suppose $(x,y,z)$ is a primitive zero in $\mathbb{Z}_3$. Reduce $x^2+y^2=3z^2$ modulo 3. The right side is $0$. The squares modulo 3 are $0$ and $1$, and $0+0$ is the only sum of two of them that is $0$. So $x\equiv y\equiv0\pmod 3$. Then $x^2+y^2$ is divisible by 9, so $3z^2$ is divisible by 9 and $z^2$ by 3. Hence $z\equiv0\pmod3$. All three coordinates are divisible by 3, contradicting primitivity.

This is the same computation as in the [equations lecture](#equations), now carried out in $\mathbb{Z}_3$ instead of $\mathbb{Z}$. It shows that the obstruction to rational points on $x^2+y^2=3$ is local: it is already visible at the place $3$. The real place gives no obstruction, since $(\sqrt3,0,1)$ is a real zero.

### The Hasse–Minkowski theorem

:::theorem Hasse–Minkowski
Let $Q(x_1,\dots,x_n)=\sum_{i,j}a_{ij}x_ix_j$ be a quadratic form with rational coefficients and nonzero determinant. Then $Q$ has a nonzero zero in $\mathbb{Q}^n$ if and only if it has a nonzero zero in $\mathbb{R}^n$ and in $\mathbb{Q}_p^n$ for every prime $p$.

We state this without proof. A complete proof is in J.-P. Serre, *A Course in Arithmetic*, Chapter IV. The direction "rational implies local" is the inclusion argument above. The other direction is the substance of the theorem.

The theorem asks for infinitely many checks, one for each prime. For a diagonal ternary form only finitely many primes matter.

:::note Only finitely many primes need checking
Let $Q=ax^2+by^2+cz^2$ with nonzero integers $a,b,c$, and let $p$ be an odd prime dividing none of them. A form in three variables over $\mathbb{Z}/p$ has a nonzero zero (Chevalley–Warning theorem; see Serre, Chapter I). At that zero some coordinate, say $x$, is nonzero modulo $p$, so the partial derivative $2ax$ is nonzero modulo $p$. [Hensel's lemma](#hensel), applied to $x$ with $y,z$ fixed, lifts the zero to $\mathbb{Z}_p$. So only $p=2$ and the primes dividing $abc$ need to be examined, together with $\mathbb{R}$.

For $x^2+y^2-3z^2$ this list is $\mathbb{R}$, $\mathbb{Q}_2$ and $\mathbb{Q}_3$. The example above already fails at $\mathbb{Q}_3$, so by either direction of the theorem there is no rational point.

### A cubic counterexample

The local–global principle is a property of quadratic forms. It does not extend to all equations.

:::theorem Selmer's cubic (cited)
The equation
$$3x^3+4y^3+5z^3=0$$
has nonzero solutions in $\mathbb{R}$ and in $\mathbb{Q}_p$ for every prime $p$, but no nonzero rational solution.

We state this as a cited fact. It was proved by E. S. Selmer (1951). The rational part requires methods well beyond this course; it is discussed in texts on elliptic curves and Diophantine equations.

The real solutions are easy to find: every real number has a real cube root, so for $y=1,z=0$ we can take $x=-(4/3)^{1/3}$. The second exercise finds a 7-adic solution. Showing local solvability at every prime and the absence of rational solutions takes much more work, and we do not attempt it.

| Equation | Local solutions | Rational solutions | Principle |
|---|---|---|---|
| $x^2+y^2-3z^2$ | none in $\mathbb{Q}_3$ | none | consistent |
| $x^2+y^2-z^2$ | everywhere | $(3,4,5)$ | consistent |
| $3x^3+4y^3+5z^3$ | everywhere (cited) | none (cited) | fails |

:::check
Does the form $x^2+y^2-7z^2$ have a nonzero zero in $\mathbb{Q}_7$? Answer yes or no.
Repeat the 3-adic argument with the squares modulo 7, which are $0,1,2,4$.
Since $-1\equiv6$ is not a square modulo 7, $x^2+y^2\equiv0$ forces $x\equiv y\equiv0$. Then $49\mid7z^2$, so $7\mid z$, contradicting primitivity. So there is no zero.
no

:::exercise
Show that $x^2+y^2-3z^2$ also has no nonzero zero in $\mathbb{Q}_2$.
Take a primitive zero in $\mathbb{Z}_2$ and use the squares modulo 4. An element of $\mathbb{Z}_2$ is odd if it is not divisible by 2, and then its square is $1$ modulo 4.
Squares in $\mathbb{Z}_2$ are $0$ or $1$ modulo 4, so $x^2+y^2$ is $0$, $1$ or $2$ modulo 4. If $z$ is odd, $3z^2\equiv3\pmod 4$, which is impossible. If $z$ is even, $3z^2\equiv0\pmod4$, forcing $x$ and $y$ both even, so all three are even, contradicting primitivity. (This is the modulo 4 proof from the equations lecture, carried out in $\mathbb{Z}_2$.)

:::exercise
Find a nonzero solution of $3x^3+4y^3+5z^3\equiv0\pmod 7$ and explain why it lifts to a solution in $\mathbb{Z}_7$.
Try $z=0$ and $x=y=1$. Then fix $y$ and $z$ and apply Hensel's lemma to $x$.
At $(1,1,0)$ the value is $3+4=7\equiv0\pmod7$. Fix $y=1,z=0$ and set $g(x)=3x^3+4$. Then $g(1)\equiv0$ and $g'(1)=9\equiv2\not\equiv0\pmod 7$, so Hensel's lemma gives $x\in\mathbb{Z}_7$ with $x\equiv1$ and $g(x)=0$. Thus $(x,1,0)$ is a nonzero solution in $\mathbb{Z}_7$.

### Summary

- A rational solution is a solution in $\mathbb{R}$ and in every $\mathbb{Q}_p$; the local–global principle is the converse.
- For homogeneous equations, scale a $p$-adic zero to a primitive zero before reducing modulo $p$.
- $x^2+y^2-3z^2$ has no zero in $\mathbb{Q}_3$ (or $\mathbb{Q}_2$), which explains why $x^2+y^2=3$ has no rational points.
- Hasse–Minkowski: for quadratic forms, local solvability implies rational solvability (Serre, *A Course in Arithmetic*, Chapter IV).
- Selmer's cubic $3x^3+4y^3+5z^3=0$ is locally solvable but has no rational solution, so the principle fails for cubics.

The completions $\mathbb{R},\mathbb{Q}_2,\mathbb{Q}_3,\dots$ are those at the [places](#places) of $\mathbb{Q}$. The same local–global question can be asked over a [number field](#trace) such as $\mathbb{Q}(\sqrt2)$, using all of its places. For quadratic equations the answer is the same as over $\mathbb{Q}$ (Hasse). The next lecture counts points over finite fields.

## Counting points over finite fields | finitepoints | Đếm điểm trên trường hữu hạn | Established

The [varieties lecture](#varieties) looked at the points of one system of equations over different fields. This lecture counts the points over the finite field $\mathbb{F}_p$, where the count is a finite number. We count the circle $x^2+y^2=1$ exactly with the [Legendre symbol](#quadres), count a cubic curve by a table, state Hasse's bound, and explain how a count of zero proves that there are no rational points, which complements the [local–global principle](#localglobal).

### Points over a finite field

:::definition Points over F_p
Let $f(x,y)$ be a polynomial with integer coefficients and $p$ a prime. The **$\mathbb{F}_p$-points** of the affine curve $f=0$ are the pairs $(x,y)\in\mathbb{F}_p^2$ with $f(x,y)\equiv0\pmod p$. For a homogeneous $F(X,Y,Z)$, the $\mathbb{F}_p$-points of the projective curve $F=0$ are the points $[X:Y:Z]$ of $\mathbb{P}^2(\mathbb{F}_p)$ with $F(X,Y,Z)=0$. We write $N_p$ for the number of affine points.

Since $\mathbb{F}_p^2$ has $p^2$ elements, $N_p$ can be found by checking every pair. For $x^2+y^2=1$ over $\mathbb{F}_5$, the squares are $0^2=0$, $1^2=4^2=1$ and $2^2=3^2=4$. The table lists $1-x^2$ for each $x$ and the values of $y$ with $y^2=1-x^2$.

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $1-x^2$ | $1$ | $0$ | $2$ | $2$ | $0$ |
| $y$ | $1,4$ | $0$ | none | none | $0$ |

So $N_5=4$: the points are $(0,1),(0,4),(1,0),(4,0)$. The value $2$ is not a square modulo $5$, so $x=2,3$ give nothing.

For $p=3$ the same method gives the four points $(0,\pm1),(\pm1,0)$, so $N_3=4$. For $p=7$ the squares are $0,1,2,4$, and $1-x^2$ takes the values $1,0,4,6,6,4,0$ at $x=0,\dots,6$. The value $1$ gives $2$ points, each $0$ gives $1$, each $4$ gives $2$, each $6$ gives none: $N_7=2+1+2+0+0+2+1=8$.

### The circle: an exact formula

The counts $N_3=4$, $N_5=4$, $N_7=8$ follow one rule.

:::theorem Points on the circle
For an odd prime $p$, the number of solutions of $x^2+y^2=1$ in $\mathbb{F}_p^2$ is
$$N_p=p-\left(\frac{-1}{p}\right).$$

:::proof
We repeat the [line construction for conics](#conics) over $\mathbb{F}_p$. Let $P=(-1,0)$. For each $t\in\mathbb{F}_p$, the line $y=t(x+1)$ meets the circle where
$$(1+t^2)x^2+2t^2x+(t^2-1)=0.$$
**Case $1+t^2\neq0$.** The roots of this quadratic are $x=-1$ and $x=\frac{1-t^2}{1+t^2}$, by the same computation as over $\mathbb{Q}$. This gives the point $Q_t=\left(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\right)$. It differs from $P$: $\frac{1-t^2}{1+t^2}=-1$ would mean $1-t^2=-1-t^2$, that is $2=0$, false for odd $p$.
**Case $1+t^2=0$.** The quadratic becomes $2t^2x+t^2-1=-2x-2=0$, so $x=-1$ and the line meets the circle only at $P$.
**Every other point is reached once.** A point $(x,y)\neq P$ on the circle has $x\neq-1$, because $x=-1$ forces $y^2=0$. It lies on exactly one line through $P$ with a slope, namely $t=y/(x+1)$, and that slope has $1+t^2\neq0$ by the second case. So the points other than $P$ correspond one-to-one to the slopes $t$ with $1+t^2\neq0$.
The equation $t^2=-1$ has $1+\left(\frac{-1}{p}\right)$ solutions in $\mathbb{F}_p$: two if $-1$ is a square, none if not. Counting $P$ as well,
$$N_p=\left(p-1-\left(\tfrac{-1}{p}\right)\right)+1=p-\left(\tfrac{-1}{p}\right).$$

| $p$ | $3$ | $5$ | $7$ | $11$ | $13$ |
|---|---|---|---|---|---|
| $\left(\frac{-1}{p}\right)$ | $-1$ | $1$ | $-1$ | $-1$ | $1$ |
| $N_p$ | $4$ | $4$ | $8$ | $12$ | $12$ |

The entries for $p=3,5,7$ match the tables above. For $p=13$, the formula predicts $12$; the slopes $t=5$ and $t=8$ are excluded, since $5^2+1=26\equiv0$ and $8^2+1=65\equiv0\pmod{13}$.

### Projective count: p + 1

Homogenizing gives the [projective conic](#projective) $X^2+Y^2=Z^2$. Its points with $Z\neq0$ are the $N_p$ affine points. Its points at infinity have $Z=0$ and $X^2+Y^2=0$. Here $Y\neq0$ (otherwise $X=0$ too), so scale to $Y=1$: the points are $[X:1:0]$ with $X^2=-1$, and there are $1+\left(\frac{-1}{p}\right)$ of them. The total is

$$\left(p-\left(\tfrac{-1}{p}\right)\right)+\left(1+\left(\tfrac{-1}{p}\right)\right)=p+1.$$

The symbol cancels. This is no accident. A smooth projective conic with one point is isomorphic to the projective line $\mathbb{P}^1$ by the [projective lecture](#projective), and $\mathbb{P}^1(\mathbb{F}_p)$ has $p+1$ points: the $p$ points $[t:1]$ and the point $[1:0]$. The affine count $p-\left(\frac{-1}{p}\right)$ differs from $p+1$ only through the choice of which line is at infinity.

:::note Conics over finite fields always have points
By the Chevalley–Warning theorem quoted in [the local–global lecture](#localglobal), every quadratic form in three variables over $\mathbb{F}_p$ has a nonzero zero. So every smooth projective conic over $\mathbb{F}_p$ has exactly $p+1$ points.

### A cubic curve and Hasse's bound

Now take the cubic $y^2=x^3-x$. For odd $p$ it is smooth, by the partial-derivative test of [the varieties lecture](#varieties); such curves are the [elliptic curves](#elliptic) of the next lecture. The projective curve $Y^2Z=X^3-XZ^2$ has exactly one point at infinity: $Z=0$ forces $X^3=0$, leaving $[0:1:0]$. Call it $O$. So the projective count is $N_p+1$.

Over $\mathbb{F}_5$ the squares are $0,1,4$. The value $x^3-x$ and the solutions $y$:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $x^3-x$ | $0$ | $0$ | $6\equiv1$ | $24\equiv4$ | $60\equiv0$ |
| $y$ | $0$ | $0$ | $1,4$ | $2,3$ | $0$ |

So $N_5=1+1+2+2+1=7$, and with $O$ the curve has $8$ points over $\mathbb{F}_5$.

Over $\mathbb{F}_7$ the squares are $0,1,2,4$:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|---|
| $x^3-x$ | $0$ | $0$ | $6$ | $24\equiv3$ | $60\equiv4$ | $120\equiv1$ | $210\equiv0$ |
| $y$ | $0$ | $0$ | none | none | $2,5$ | $1,6$ | $0$ |

So $N_7=1+1+0+0+2+2+1=7$, and with $O$ the curve has $8$ points over $\mathbb{F}_7$.

For conics the projective count is always $p+1$. For cubics it varies with $p$, but it stays close to $p+1$.

:::theorem Hasse's bound
Let $E$ be a smooth projective cubic curve over $\mathbb{F}_p$ with a point $O$, and let $\#E(\mathbb{F}_p)$ be its number of projective points. Then
$$\left|\#E(\mathbb{F}_p)-(p+1)\right|\le2\sqrt p.$$

We state this without proof; see Silverman–Tate, *Rational Points on Elliptic Curves*, the chapter on cubic curves over finite fields. For $y^2=x^3-x$: over $\mathbb{F}_5$, $|8-6|=2\le2\sqrt5\approx4.47$; over $\mathbb{F}_7$, $|8-8|=0$.

```python
def count_affine(f, p):
    # number of (x, y) in F_p x F_p with f(x, y) = 0 mod p
    return sum(1 for x in range(p) for y in range(p) if f(x, y) % p == 0)

circle = lambda x, y: x * x + y * y - 1
cubic = lambda x, y: y * y - (x ** 3 - x)
print([count_affine(circle, p) for p in [3, 5, 7, 11, 13]])   # [4, 4, 8, 12, 12]
print([count_affine(cubic, p) + 1 for p in [5, 7, 11, 13]])   # [8, 8, 12, 8]
```

The last count is within Hasse's range too: $|8-14|=6\le2\sqrt{13}\approx7.21$.

### Reduction modulo p: no points mod p, no rational points

Let $F(X,Y,Z)$ be homogeneous with integer coefficients, and let $[X:Y:Z]$ be a rational point of $F=0$. Multiply the coordinates by a common denominator and divide by their gcd. This gives integers $X,Y,Z$ with $\gcd(X,Y,Z)=1$ and $F(X,Y,Z)=0$. Reducing modulo $p$ gives $F(\bar X,\bar Y,\bar Z)=0$ in $\mathbb{F}_p$, and $(\bar X,\bar Y,\bar Z)\neq(0,0,0)$ because $p$ does not divide all three. So:

$$\text{a rational point}\ \Longrightarrow\ \text{an }\mathbb{F}_p\text{-point for every }p.$$

In the contrapositive, one prime with no $\mathbb{F}_p$-points proves that there are no rational points.

:::example A cubic with no points over F_2
Let $F=X^3+Y^3+Z^3+X^2Y+Y^2Z+Z^2X+XYZ$. The plane $\mathbb{P}^2(\mathbb{F}_2)$ has seven points. At $[1:0:0]$, $[0:1:0]$, $[0:0:1]$ only one cube survives, so $F=1$. At $[1:1:0]$: $1+1+1=3\equiv1$. At $[0:1:1]$: $1+1+1\equiv1$. At $[1:0:1]$: $1+1+1\equiv1$. At $[1:1:1]$: $3+3+1=7\equiv1$. So $F=0$ has no $\mathbb{F}_2$-points, and therefore no rational points. It does have real points: for fixed $Y=1$, $Z=0$, the cubic $X^3+X^2+1$ in $X$ has a real root.

This test sees only reductions modulo $p$. For conics it never succeeds, since every quadratic form in three variables over $\mathbb{F}_p$ has a nonzero zero. The conic $X^2+Y^2=3Z^2$ has the $\mathbb{F}_3$-point $[0:0:1]$, where the reduced curve is singular; the proof in [the local–global lecture](#localglobal) that it has no rational point needed divisibility by $9$, that is, information modulo $p^2$ carried by $\mathbb{Z}_3$.

:::check
How many solutions does $x^2+y^2=1$ have in $\mathbb{F}_{11}^2$?
Use $N_p=p-\left(\frac{-1}{p}\right)$ and $11\equiv3\pmod4$.
$\left(\frac{-1}{11}\right)=-1$, so $N_{11}=11+1=12$.
12

:::exercise
Count the projective points of $y^2=x^3+1$ over $\mathbb{F}_5$, and check Hasse's bound.
Tabulate $x^3+1$ for $x=0,\dots,4$; the squares modulo $5$ are $0,1,4$. Add the point at infinity.
The values are $1,2,9\equiv4,28\equiv3,65\equiv0$. They give $2,0,2,0,1$ values of $y$, so $N_5=5$: the points $(0,1),(0,4),(2,2),(2,3),(4,0)$. With $O$ there are $6=p+1$ points, and $|6-6|=0\le2\sqrt5$.

:::exercise
For $p=13$, which values of $\#E(\mathbb{F}_{13})$ does Hasse's bound allow? Is the count $8$ for $y^2=x^3-x$ from the Python output allowed?
Compute $2\sqrt{13}$ and use that the count is an integer.
$2\sqrt{13}\approx7.21$, so $|\#E-14|\le7$ for an integer count, which allows $7,8,\dots,21$. The count $8$ lies in this range, since $|8-14|=6$.

### Summary

- Over $\mathbb{F}_p$ a curve has finitely many points, which can be counted by a table of squares.
- The circle $x^2+y^2=1$ has $p-\left(\frac{-1}{p}\right)$ affine points, proved by the line construction through $(-1,0)$.
- Its projective closure has $p+1$ points; every smooth projective conic over $\mathbb{F}_p$ does.
- The cubic $y^2=x^3-x$ has $8$ points over $\mathbb{F}_5$ and over $\mathbb{F}_7$; Hasse's bound $|\#E(\mathbb{F}_p)-(p+1)|\le2\sqrt p$ holds for every smooth cubic.
- A rational point reduces to an $\mathbb{F}_p$-point, so a prime with no $\mathbb{F}_p$-points rules out rational points.

The next lecture puts a group law on the points of a smooth cubic such as $y^2=x^3-x$, including the point $O$ counted here.

## Elliptic curves and the group law | elliptic | Đường cong elliptic và luật nhóm | Established

A conic with one rational point has infinitely many, all given by one formula ([conics](#conics)). Cubic curves behave differently: their rational points carry the structure of an abelian group. This lecture defines elliptic curves, adds the point at infinity from [projective space](#projective), and derives explicit formulas for adding two points. The same formulas work over the finite fields of [finitepoints](#finitepoints).

### Weierstrass equations

:::definition Elliptic curve
Let $F$ be a field in which $2\neq0$ and $3\neq0$. An **elliptic curve** over $F$ is given by a **Weierstrass equation**
$$E:\ y^2=x^3+ax+b,\qquad a,b\in F,$$
whose **discriminant** $\Delta=-16(4a^3+27b^2)$ is nonzero. Its set of $F$-points is $E(F)=\{(x,y)\in F^2: y^2=x^3+ax+b\}\cup\{O\}$, where $O$ is one extra point, the point at infinity.

The condition $\Delta\neq0$ says that the cubic $x^3+ax+b$ has three distinct roots (over an algebraically closed field containing $F$). We state this without proof; it is the standard discriminant of a cubic with no $x^2$ term. It is exactly the condition that the curve has no singular point ([varieties](#varieties)): at a singular point both partial derivatives $2y$ and $3x^2+a$ vanish, so $y=0$ and $x$ is a repeated root of $x^3+ax+b$.

:::example A smooth curve and two singular ones
For $y^2=x^3+17$ we have $a=0$, $b=17$ and $\Delta=-16\cdot27\cdot289=-124848\neq0$. For $y^2=x^3$ we have $a=b=0$, so $\Delta=0$; the curve has a cusp at the origin. For $y^2=x^3-3x+2=(x-1)^2(x+2)$ we get $4a^3+27b^2=4(-27)+27\cdot4=0$; the curve crosses itself at $(1,0)$.

### The point at infinity

Homogenize the equation with $x=X/Z$, $y=Y/Z$ and multiply by $Z^3$:

$$Y^2Z=X^3+aXZ^2+bZ^3.$$

A point $[X:Y:Z]$ with $Z\neq0$ is the affine point $(X/Z,Y/Z)$. Points with $Z=0$ satisfy $0=X^3$, so $X=0$, and then $Y\neq0$. All such points equal $[0:1:0]$. So the projective curve has exactly one point at infinity, and we call it $O=[0:1:0]$.

A vertical line $x=c$ homogenizes to $X=cZ$, which contains $[0:1:0]$. So every vertical line passes through $O$. A non-vertical line $y=\lambda x+\nu$ homogenizes to $Y=\lambda X+\nu Z$; at $Z=0$ it forces $Y=\lambda X$, and $[0:1:0]$ does not satisfy this. So non-vertical lines miss $O$.

### Chord and tangent

A line meets the cubic curve in three points, counted with multiplicity (a case of Bézout's theorem from [varieties](#varieties)). For a non-vertical line $y=\lambda x+\nu$ we can see this directly. Substituting gives

$$(\lambda x+\nu)^2=x^3+ax+b\quad\Longleftrightarrow\quad x^3-\lambda^2x^2+(a-2\lambda\nu)x+(b-\nu^2)=0.$$

This monic cubic has roots $x_1,x_2,x_3$ with $x_1+x_2+x_3=\lambda^2$, by comparing the $x^2$ coefficients. If two roots lie in $F$, the third root $\lambda^2-x_1-x_2$ lies in $F$ too.

:::definition The group law
Let $P,Q\in E(F)$. Draw the line through $P$ and $Q$ (the tangent line at $P$ if $P=Q$). It meets $E$ in a third point $R$. Define $P+Q$ to be the reflection of $R$ in the $x$-axis: if $R=(x,y)$ then $P+Q=(x,-y)$. The point $O$ is the identity, and $-(x,y)=(x,-y)$.

Write $P=(x_1,y_1)$ and $Q=(x_2,y_2)$. The rules become formulas:

- If $x_1\neq x_2$: put $\lambda=\dfrac{y_2-y_1}{x_2-x_1}$.
- If $P=Q$ and $y_1\neq0$: put $\lambda=\dfrac{3x_1^2+a}{2y_1}$, the slope of the tangent (from differentiating $y^2=x^3+ax+b$).
- If $x_1=x_2$ and $y_1=-y_2$ (this includes $P=Q$ with $y_1=0$): the line is vertical, its third point is $O$, and $P+Q=O$.

In the first two cases

$$x_3=\lambda^2-x_1-x_2,\qquad y_3=\lambda(x_1-x_3)-y_1,\qquad P+Q=(x_3,y_3).$$

The third intersection point is $(x_3,\lambda(x_3-x_1)+y_1)$ on the line, and $y_3$ is its negative.

:::theorem Group axioms
With this addition, $E(F)$ is an abelian group with identity $O$. The identity, inverse and commutativity laws follow from the construction: the line through $P$ and $Q$ does not depend on their order. Associativity is true but harder; we state it without proof (Silverman–Tate, *Rational Points on Elliptic Curves*, Chapter I).

Every formula uses only addition, subtraction, multiplication and division in $F$. So if $P,Q$ have coordinates in $F$, then $P+Q$ does too. For $F=\mathbb{Q}$ this means the rational points form a subgroup of the real points.

### Worked example over the rationals

Take $E:y^2=x^3+17$, $P=(-2,3)$ and $Q=(-1,4)$. Check: $(-2)^3+17=9=3^2$ and $(-1)^3+17=16=4^2$.

**The sum $P+Q$.** The slope is $\lambda=(4-3)/(-1-(-2))=1$, so the line is $y=x+5$. Then

$$x_3=1^2-(-2)-(-1)=4,\qquad y_3=1\cdot(-2-4)-3=-9.$$

So $P+Q=(4,-9)$. Check: $4^3+17=81=(-9)^2$. As a second check, substituting $y=x+5$ gives $x^3-x^2-10x-8=0$, and $(x+2)(x+1)(x-4)=x^3-x^2-10x-8$. The third point of the line is $(4,9)$, and its reflection is $(4,-9)$.

**The double $2P$.** The tangent slope is $\lambda=\dfrac{3\cdot(-2)^2+0}{2\cdot3}=\dfrac{12}{6}=2$. Then

$$x_3=2^2-2\cdot(-2)=8,\qquad y_3=2\cdot(-2-8)-3=-23.$$

So $2P=(8,-23)$. Check: $8^3+17=512+17=529=23^2$.

### The same law over $\mathbb{F}_5$

Reduce the same equation modulo 5: $17\equiv2$, so $E:y^2=x^3+2$ over $\mathbb{F}_5$. The discriminant $-124848=-2^4\cdot3^3\cdot17^2$ is not divisible by 5, so the reduced curve is still an elliptic curve. The squares in $\mathbb{F}_5$ are $0,1,4$ ($1^2=1$, $2^2=4$, $3^2=4$, $4^2=1$).

| $x$ | $x^3$ | $x^3+2$ | $y$ |
|---|---|---|---|
| 0 | 0 | 2 | none |
| 1 | 1 | 3 | none |
| 2 | 3 | 0 | 0 |
| 3 | 2 | 4 | 2, 3 |
| 4 | 4 | 1 | 1, 4 |

So $E(\mathbb{F}_5)=\{O,(2,0),(3,2),(3,3),(4,1),(4,4)\}$ has 6 elements. Take $T=(4,1)$ and compute its multiples with the formulas, all arithmetic mod 5 (note $2^{-1}=3$).

- $2T$: $\lambda=(3\cdot16)\cdot2^{-1}=48\cdot3\equiv3\cdot3=9\equiv4$; $x_3=16-8=8\equiv3$; $y_3=4(4-3)-1=3$. So $2T=(3,3)$.
- $3T=2T+T$: $\lambda=(1-3)/(4-3)=-2\equiv3$; $x_3=9-3-4=2$; $y_3=3(3-2)-3=0$. So $3T=(2,0)$.
- $4T=3T+T$: $\lambda=(1-0)/(4-2)=2^{-1}=3$; $x_3=9-2-4=3$; $y_3=3(2-3)-0=-3\equiv2$. So $4T=(3,2)$.
- $5T=4T+T$: $\lambda=(1-2)/(4-3)=-1\equiv4$; $x_3=16-3-4=9\equiv4$; $y_3=4(3-4)-2=-6\equiv4$. So $5T=(4,4)=-T$.
- $6T=5T+T=(4,4)+(4,1)=O$, since the two points are reflections of each other.

So $T$ generates the whole group, and $E(\mathbb{F}_5)\cong\mathbb{Z}/6\mathbb{Z}$ with $kT+lT=(k+l)T$, indices mod 6. Reduction respects the law: $P=(-2,3)\equiv(3,3)=2T$, $Q=(-1,4)\equiv(4,4)=5T$, and indeed $P+Q=(4,-9)\equiv(4,1)=T=7T$ and $2P=(8,-23)\equiv(3,2)=4T$.

:::check
How many points, including $O$, does $y^2=x^3+3$ have over $\mathbb{F}_7$?
The cubes mod 7 are $0,1,1,6,1,6,6$ for $x=0,\dots,6$, and the nonzero squares mod 7 are $1,2,4$.
The values $x^3+3$ are $3,4,4,2,4,2,2$. The value 3 is not a square; 4 and 2 are, each with two square roots. So the six values $x=1,\dots,6$ give two points each, and $12+1=13$.
13

:::exercise
On $y^2=x^3+17$ compute $2Q$ for $Q=(-1,4)$ and verify that it lies on the curve.
Use the tangent slope $\lambda=(3x_1^2+a)/(2y_1)$.
$\lambda=3/8$. Then $x_3=9/64-2(-1)=137/64$ and $y_3=\tfrac38(-1-\tfrac{137}{64})-4=-\tfrac{603}{512}-\tfrac{2048}{512}=-\tfrac{2651}{512}$. Check: $137^3=2571353$ and $17\cdot64^3=4456448$, so $x_3^3+17=7027801/262144$; and $2651^2=7027801$, $512^2=262144$. So $2Q=(137/64,-2651/512)$ lies on the curve.

:::exercise
On $y^2=x^3+2$ over $\mathbb{F}_5$ compute $(3,3)+(2,0)$ with the formulas and compare with the table of multiples of $T$.
The points are $2T$ and $3T$.
$\lambda=(0-3)/(2-3)=3$, $x_3=9-3-2=4$, $y_3=3(3-4)-3=-6\equiv4$. The sum is $(4,4)=5T$, matching $2T+3T=5T$.

### Summary

- An elliptic curve is $y^2=x^3+ax+b$ with $\Delta=-16(4a^3+27b^2)\neq0$, plus one point at infinity $O=[0:1:0]$.
- A line meets the curve in three points; $P+Q$ is the reflection of the third point, with $O$ as identity.
- Explicit formulas: $\lambda$ is the chord or tangent slope, $x_3=\lambda^2-x_1-x_2$, $y_3=\lambda(x_1-x_3)-y_1$.
- On $y^2=x^3+17$: $(-2,3)+(-1,4)=(4,-9)$ and $2(-2,3)=(8,-23)$; over $\mathbb{F}_5$ the curve $y^2=x^3+2$ has the cyclic group $\mathbb{Z}/6\mathbb{Z}$ of points.
- The formulas use only field operations, so $E(\mathbb{Q})$ is a group and reduction mod a good prime respects addition.

The next lecture studies the structure of the group $E(\mathbb{Q})$ of rational points: its rank and its torsion.

## Rational points on elliptic curves | mordell | Điểm hữu tỉ trên đường cong elliptic | Established

The [previous lecture](#elliptic) showed that the rational points of an elliptic curve form an abelian group $E(\mathbb{Q})$. This lecture describes the shape of that group. It is finitely generated, so it splits into a free part of some rank $r$ and a finite torsion part, as in the classification of [modules](#modules) over $\mathbb{Z}$. The torsion part can be computed with small integer checks; the rank is much harder.

Throughout, $E:y^2=x^3+ax+b$ with integers $a,b$ and $4a^3+27b^2\neq0$.

### The Mordell–Weil theorem

:::note Notation
$nP$ is $P+P+\dots+P$ with $n$ terms, using the addition of points on the curve. It does not multiply the coordinates by $n$. The point $O$ at infinity is the identity, so $0P=O$ and $(-n)P=-(nP)$.

:::definition Torsion point; torsion subgroup
A point $P\in E(\mathbb{Q})$ has **finite order** $n$ if $n$ is the least positive integer with $nP=O$. Points of finite order are **torsion points**. They form a subgroup $E(\mathbb{Q})_{\mathrm{tors}}$, because $mP=O$ and $nQ=O$ give $mn(P+Q)=O$ in an abelian group.

:::theorem Mordell–Weil
The group $E(\mathbb{Q})$ is finitely generated. Hence
$$E(\mathbb{Q})\cong\mathbb{Z}^r\oplus T,$$
where $r\ge0$ is an integer, the **rank**, and $T\cong E(\mathbb{Q})_{\mathrm{tors}}$ is a finite abelian group. We state this without proof (Silverman–Tate, *Rational Points on Elliptic Curves*, Chapter III; Mordell proved it in 1922).

The step from "finitely generated" to $\mathbb{Z}^r\oplus T$ is the structure theorem for finitely generated abelian groups. It is the cokernel statement of the Smith normal form from [modules](#modules): a finitely generated abelian group is $\mathbb{Z}^n$ modulo the image of an integer matrix, which is $\bigoplus\mathbb{Z}/d_i\oplus\mathbb{Z}^{r}$.

So two numbers describe $E(\mathbb{Q})$ up to isomorphism: the rank $r$, and the finite group $T$. The rank is $0$ exactly when $E(\mathbb{Q})$ is finite.

### Finding torsion: the Nagell–Lutz theorem

:::theorem Nagell–Lutz
Let $D=-4a^3-27b^2$. If $P=(x,y)\in E(\mathbb{Q})$ is a torsion point, then $x$ and $y$ are integers, and either $y=0$ or $y$ divides $D$. We state this without proof (Silverman–Tate, Chapter II).

The theorem turns the search for torsion into a finite check. The converse is false in general: a point that passes the test still has to be checked with the group law.

:::example The curve $y^2=x^3+1$
Here $a=0$, $b=1$ and $D=-27$. A torsion point has $y=0$ or $y\in\{\pm1,\pm3,\pm9,\pm27\}$.
- $y=0$: $x^3=-1$, so $x=-1$.
- $y=\pm1$: $x^3=0$, so $x=0$.
- $y=\pm3$: $x^3=8$, so $x=2$.
- $y=\pm9$: $x^3=80$, not a cube ($4^3=64$, $5^3=125$).
- $y=\pm27$: $x^3=728$, not a cube ($9^3=729$).

So the candidates are $O$, $(-1,0)$, $(0,\pm1)$, $(2,\pm3)$. Now check them with the group law. Let $P=(2,3)$ and recall $\lambda=(3x_1^2+a)/(2y_1)$ for doubling.

- $2P$: $\lambda=12/6=2$, $x_3=4-4=0$, $y_3=2(2-0)-3=1$. So $2P=(0,1)$.
- $3P=2P+P$: $\lambda=(3-1)/(2-0)=1$, $x_3=1-0-2=-1$, $y_3=1\cdot(0-(-1))-1=0$. So $3P=(-1,0)$.
- $4P=3P+P$: $\lambda=(3-0)/(2-(-1))=1$, $x_3=1+1-2=0$, $y_3=1\cdot(-1-0)-0=-1$. So $4P=(0,-1)$.
- $5P=4P+P$: $\lambda=(3-(-1))/(2-0)=2$, $x_3=4-0-2=2$, $y_3=2(0-2)-(-1)=-3$. So $5P=(2,-3)=-P$.
- $6P=5P+P=O$, since $(2,-3)$ and $(2,3)$ lie on a vertical line.

All six candidates are multiples of $P$, and $P$ has order 6. So $E(\mathbb{Q})_{\mathrm{tors}}=\{O,(2,\pm3),(0,\pm1),(-1,0)\}\cong\mathbb{Z}/6\mathbb{Z}$. It is also known that this curve has rank 0, so these six points are all of $E(\mathbb{Q})$ (a classical result going back to Euler).

:::example A point of infinite order
On $y^2=x^3+17$ from the previous lecture, $P=(-2,3)$ and $2P=(8,-23)$. Here $D=-27\cdot289=-7803=-3^3\cdot17^2$. The point $2P$ has integer coordinates, but $y=-23\neq0$ and $23$ does not divide $7803$. By Nagell–Lutz, $2P$ is not a torsion point. If $P$ had finite order $n$, then $n(2P)=2(nP)=O$, so $2P$ would be torsion. Hence $P$ has infinite order, and the rank of this curve is at least 1.

### Mazur's theorem and reduction mod $p$

:::theorem Mazur
The torsion subgroup of an elliptic curve over $\mathbb{Q}$ is isomorphic to one of the following 15 groups:
$$\mathbb{Z}/n\mathbb{Z}\ \ (1\le n\le10\ \text{or}\ n=12),\qquad \mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/2m\mathbb{Z}\ \ (1\le m\le4).$$
Each of them occurs. We state this without proof (Mazur, 1977; the statement is discussed in Silverman–Tate).

A second tool bounds the torsion from above. Call an odd prime $p$ **good** for $E$ if $p\nmid D$. Then the reduced equation over $\mathbb{F}_p$ is again an elliptic curve, and the group law commutes with reduction, as checked for $p=5$ in the previous lecture.

:::theorem Reduction injects torsion
If $p$ is an odd prime with $p\nmid D$, then reduction mod $p$ maps $E(\mathbb{Q})_{\mathrm{tors}}$ injectively into $E(\mathbb{F}_p)$. In particular $\#E(\mathbb{Q})_{\mathrm{tors}}$ divides $\#E(\mathbb{F}_p)$, by Lagrange's theorem ([cyclic](#cyclic)). We state this without proof (Silverman–Tate, Chapter IV).

:::example Two counts pin down the torsion of $y^2=x^3+1$
$D=-27$, so $p=5$ and $p=7$ are good. Mod 5 the squares are $0,1,4$ and $x^3+1$ takes the values $1,2,4,3,0$ for $x=0,\dots,4$. This gives $(0,1),(0,4),(2,2),(2,3),(4,0)$, so $\#E(\mathbb{F}_5)=5+1=6$. Mod 7 the squares are $0,1,2,4$ and $x^3+1$ takes the values $1,2,2,0,2,0,0$ for $x=0,\dots,6$. This gives $2$ points at $x=0$, $2$ points at each of $x=1,2,4$, and $1$ point at each of $x=3,5,6$, so $\#E(\mathbb{F}_7)=2+6+3+1=12$. Hence $\#E(\mathbb{Q})_{\mathrm{tors}}$ divides $\gcd(6,12)=6$, which agrees with the six torsion points found above.

The same method applied to $y^2=x^3+17$ gives $\#E(\mathbb{F}_5)=6$ (previous lecture) and $\#E(\mathbb{F}_7)=13$. Since $\gcd(6,13)=1$, the torsion subgroup is trivial. This confirms again that $P=(-2,3)$ has infinite order.

### The rank is hard

The finite torsion subgroup can be computed as above. Finding independent points gives a lower bound for the rank over $\mathbb{Q}$. Descent can provide an upper bound. These bounds need not agree in a given calculation.

:::note The Birch–Swinnerton-Dyer conjecture
The rank conjecture predicts that $r$ equals the order of vanishing of $L(E,s)$ at $s=1$. See [BSD and two meanings of rank](#bsd) for a point count, the precise claim in the December manuscript and the distinction from the leading coefficient formula.

Heights explain why points of infinite order are hard to find. For $P=(-2,3)$ on $y^2=x^3+17$ the $x$-coordinates of $P$, $2P$, $4P$ are

$$-2,\qquad 8,\qquad \frac{752}{529}.$$

The numerators and denominators grow quickly. In the long run the logarithm of the larger of numerator and denominator roughly quadruples each time the multiple doubles. The [heights lecture](#heights) measures this size; on an elliptic curve a refined version, the canonical height $\hat h$, satisfies $\hat h(nP)=n^2\hat h(P)$.

:::check
How many points, including $O$, does $y^2=x^3+1$ have over $\mathbb{F}_{11}$?
Since $3\cdot7=21\equiv1\pmod{10}$, Fermat gives $(x^3)^7=x$, so cubing is a bijection of $\mathbb{F}_{11}$ and $x^3+1$ takes each value exactly once.
Among the 11 values, the 5 nonzero squares give 2 points each, the value 0 gives 1 point, and the 5 non-squares give none. That is $10+1=11$ affine points plus $O$; and $6$ divides $12$, as the reduction theorem requires.
12

:::exercise
Use the group law to show that $(-1,0)$ has order 2 on $y^2=x^3+1$ and that $(0,1)$ has order 3.
For $(0,1)$, compute $2(0,1)$ with the tangent slope.
The point $(-1,0)$ has $y=0$, so its tangent is vertical and $2(-1,0)=O$; it is not $O$, so its order is 2. For $(0,1)$: $\lambda=(3\cdot0+0)/(2\cdot1)=0$, $x_3=0-0=0$, $y_3=0\cdot(0-0)-1=-1$, so $2(0,1)=(0,-1)=-(0,1)$. Then $3(0,1)=O$, and $(0,1)\neq O$, $2(0,1)\neq O$, so the order is 3. This matches $2P=(0,1)$ and $3P=(-1,0)$ for $P=(2,3)$ of order 6.

:::exercise
On $y^2=x^3+17$, the point $P+Q=(4,-9)$ from the previous lecture has integer coordinates and $9$ divides $7803$. Explain why Nagell–Lutz alone does not decide whether it is torsion, and decide it another way.
Nagell–Lutz gives a necessary condition only. Use the torsion count from reduction.
$7803=9\cdot867$, so $(4,-9)$ passes the Nagell–Lutz test, which proves nothing. But $\#E(\mathbb{F}_5)=6$ and $\#E(\mathbb{F}_7)=13$ with $5,7\nmid7803$, so the torsion subgroup has order dividing $\gcd(6,13)=1$. The only torsion point is $O$, so $(4,-9)$ has infinite order.

### Summary

- Mordell–Weil: $E(\mathbb{Q})\cong\mathbb{Z}^r\oplus T$ with rank $r$ and finite torsion $T$.
- Nagell–Lutz: torsion points have integer coordinates with $y=0$ or $y\mid D$; on $y^2=x^3+1$ this finds $T\cong\mathbb{Z}/6\mathbb{Z}$ generated by $(2,3)$.
- Mazur: only 15 torsion groups occur over $\mathbb{Q}$.
- Reduction mod a good odd prime injects torsion, so $\#T$ divides each $\#E(\mathbb{F}_p)$; for $y^2=x^3+17$ this shows $T$ is trivial.
- The BSD rank conjecture relates the free rank to the order of vanishing of an $L$-function.

Stage 10 returns to tensors. It combines divisibility and size from this stage with the cut bounds of stage 5, starting with [the question arithmetic tensor geometry asks](#atgintro).
