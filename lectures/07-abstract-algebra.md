# 7. Abstract algebra | Groups, rings, fields, polynomials, modules and quadratic reciprocity

## Groups and homomorphisms | groups | Nhóm và đồng cấu | Established

A group is a set with one operation that can always be undone. This lecture states the group axioms, gives the four examples used for the rest of the course, and defines maps between groups. The key example of such a map is the determinant from [Determinants and minors](#minors), which turns matrix multiplication into multiplication of numbers.

### The group axioms

:::definition Group
A **group** is a set $G$ with an operation that assigns to each pair $a,b\in G$ an element $ab\in G$, such that:
1. (associativity) $(ab)c=a(bc)$ for all $a,b,c\in G$;
2. (identity) there is an element $e\in G$ with $ea=ae=a$ for all $a\in G$;
3. (inverses) for each $a\in G$ there is an element $a^{-1}\in G$ with $aa^{-1}=a^{-1}a=e$.

The identity is unique. If $e$ and $e'$ both satisfy axiom 2, then $e=ee'=e'$. Each inverse is also unique. If $ab=e$ and $ac=e$, multiply on the left by $a^{-1}$ and use associativity: $b=(a^{-1}a)b=a^{-1}(ab)=a^{-1}(ac)=c$.

When the operation is addition, we write $a+b$, the identity $0$ and the inverse $-a$. The first two examples are additive.

:::note Notation
- $\mathbb{Z}$ is the set of integers $\dots,-2,-1,0,1,2,\dots$ and $\mathbb{R}_{>0}$ is the set of positive real numbers.
- $H\subseteq G$ says that every element of $H$ is also in $G$.
- A function $f:X\to Y$ is **injective** if different inputs give different outputs. It is **surjective**, or onto, if every element of $Y$ is an output. It is **bijective** if both hold, and then it has an inverse function.
- $e_G$ and $e_H$ are the identity elements of the groups $G$ and $H$.

:::example The integers and the residues mod n
$(\mathbb{Z},+)$ is a group. The identity is $0$ and the inverse of $a$ is $-a$. The natural numbers $\{0,1,2,\dots\}$ under addition are not a group: $3$ has no inverse among them.
Fix an integer $n\ge2$. Division with remainder writes each integer uniquely as $a=qn+r$ with $0\le r<n$. Write $\mathbb{Z}/n\mathbb{Z}$ for the set $\{0,1,\dots,n-1\}$ of remainders, with addition followed by taking the remainder. In $\mathbb{Z}/4\mathbb{Z}$ we have $3+3=6=1\cdot4+2$, so $3+3=2$. The identity is $0$, and the inverse of $3$ is $1$ because $3+1=4$ leaves remainder $0$. These are the residues of [Divisibility and remainders](#residues), now viewed as a group.

The next two examples are multiplicative. For an integer $n\ge1$, $GL_n(\mathbb{R})$ is the set of invertible $n\times n$ real matrices, with matrix multiplication. Matrix multiplication is associative, the identity matrix $I$ is the identity, and $A^{-1}$ is the inverse. A product of invertible matrices is invertible, because $(AB)^{-1}=B^{-1}A^{-1}$. So the operation stays inside $GL_n(\mathbb{R})$.

The symmetric group $S_3$ is the set of bijections $\sigma:\{1,2,3\}\to\{1,2,3\}$. Write $\sigma$ as the list $\sigma(1)\sigma(2)\sigma(3)$; for example $213$ swaps $1$ and $2$ and fixes $3$. There are $3\cdot2\cdot1=6$ such lists: $123,132,213,231,312,321$. The operation is composition: $\sigma\tau$ means "apply $\tau$ first, then $\sigma$". The identity is $e=123$.

### Abelian and non-abelian groups

:::definition Abelian group
A group is **abelian** if $ab=ba$ for all $a,b\in G$.

$(\mathbb{Z},+)$ and $\mathbb{Z}/n\mathbb{Z}$ are abelian, because addition of integers is commutative. The groups $GL_2(\mathbb{R})$ and $S_3$ are not.

:::example Two matrices that do not commute
Take

$$A=\begin{bmatrix}1&1\\0&1\end{bmatrix},\qquad B=\begin{bmatrix}1&0\\1&1\end{bmatrix}.$$

Both have determinant $1$, so both lie in $GL_2(\mathbb{R})$. Then

$$AB=\begin{bmatrix}1\cdot1+1\cdot1&1\cdot0+1\cdot1\\0\cdot1+1\cdot1&0\cdot0+1\cdot1\end{bmatrix}=\begin{bmatrix}2&1\\1&1\end{bmatrix},\qquad BA=\begin{bmatrix}1&1\\1&2\end{bmatrix}.$$

So $AB\neq BA$.

:::example Two permutations that do not commute
Let $\sigma=213$ and $\tau=132$. Compute $\sigma\tau$ by applying $\tau$ and then $\sigma$: $1\mapsto1\mapsto2$, $2\mapsto3\mapsto3$, $3\mapsto2\mapsto1$. So $\sigma\tau=231$. Compute $\tau\sigma$ by applying $\sigma$ and then $\tau$: $1\mapsto2\mapsto3$, $2\mapsto1\mapsto1$, $3\mapsto3\mapsto2$. So $\tau\sigma=312$. The two products differ.

In a non-abelian group the order of factors matters. This is why the inverse of a product reverses the order: $(ab)(b^{-1}a^{-1})=a(bb^{-1})a^{-1}=aa^{-1}=e$.

### Subgroups

:::definition Subgroup
A subset $H\subseteq G$ is a **subgroup** if it contains $e$, and $a,b\in H$ implies $ab\in H$ and $a^{-1}\in H$. A subgroup is a group with the same operation.

Examples:
- The even integers $2\mathbb{Z}=\{\dots,-2,0,2,4,\dots\}$ form a subgroup of $(\mathbb{Z},+)$. The odd integers do not: $1+1=2$ is even, and $0$ is not odd.
- $\{0,2\}$ is a subgroup of $\mathbb{Z}/4\mathbb{Z}$, since $2+2=0$.
- The matrices of determinant $1$ form a subgroup $SL_n(\mathbb{R})$ of $GL_n(\mathbb{R})$, because $\det(AB)=\det A\det B=1$ and $\det(A^{-1})=1/\det A=1$.
- $\{123,213\}$ is a subgroup of $S_3$, because $213$ composed with itself is $123$.

### Homomorphisms, kernel and image

:::definition Homomorphism
Let $G$ and $H$ be groups. A map $\varphi:G\to H$ is a **homomorphism** if $\varphi(ab)=\varphi(a)\varphi(b)$ for all $a,b\in G$. Its **kernel** is $\ker\varphi=\{a\in G:\varphi(a)=e_H\}$ and its **image** is $\operatorname{im}\varphi=\{\varphi(a):a\in G\}$.

Two facts follow from the definition. First, $\varphi(e_G)=\varphi(e_Ge_G)=\varphi(e_G)\varphi(e_G)$, and multiplying by $\varphi(e_G)^{-1}$ gives $\varphi(e_G)=e_H$. Second, $\varphi(a)\varphi(a^{-1})=\varphi(e_G)=e_H$, so $\varphi(a^{-1})=\varphi(a)^{-1}$. From these, the kernel is a subgroup of $G$ and the image is a subgroup of $H$.

:::example The determinant
Write $\mathbb{R}^\times$ for the nonzero real numbers under multiplication; this is a group. The product rule $\det(AB)=\det A\cdot\det B$ from [Determinants and minors](#minors) says exactly that

$$\det:GL_n(\mathbb{R})\to\mathbb{R}^\times$$

is a homomorphism. Its kernel is $SL_n(\mathbb{R})$. Its image is all of $\mathbb{R}^\times$: for $t\neq0$, the diagonal matrix with entries $t,1,\dots,1$ has determinant $t$.

:::example Reduction mod n
The map $\mathbb{Z}\to\mathbb{Z}/n\mathbb{Z}$ sending $a$ to its remainder is a homomorphism for addition: the remainder of $a+b$ is the remainder of (remainder of $a$) + (remainder of $b$). Its kernel is the set of multiples of $n$, written $n\mathbb{Z}$. Its image is all of $\mathbb{Z}/n\mathbb{Z}$.

:::theorem Trivial kernel means injective
A homomorphism $\varphi$ is injective if and only if $\ker\varphi=\{e\}$.

:::proof
If $\varphi$ is injective, only $e$ maps to $e_H$. Conversely, suppose $\ker\varphi=\{e\}$ and $\varphi(a)=\varphi(b)$. Then $\varphi(ab^{-1})=\varphi(a)\varphi(b)^{-1}=e_H$, so $ab^{-1}=e$ and $a=b$.

The determinant on $GL_2(\mathbb{R})$ is not injective: its kernel $SL_2(\mathbb{R})$ contains $A$ and $B$ above, not only $I$.

### Isomorphism

:::definition Isomorphism
An **isomorphism** is a bijective homomorphism. Groups $G$ and $H$ are **isomorphic**, written $G\cong H$, if there is an isomorphism $G\to H$.

Isomorphic groups have the same structure under different names. For example, $\mathbb{Z}/2\mathbb{Z}$ under addition and $\{1,-1\}$ under multiplication are isomorphic by $0\mapsto1$, $1\mapsto-1$. The two tables match entry by entry: $1+1=0$ corresponds to $(-1)(-1)=1$.

A second example: $\exp:(\mathbb{R},+)\to(\mathbb{R}_{>0},\cdot)$ is a homomorphism, because $e^{a+b}=e^ae^b$. It is a bijection with inverse $\log$. So adding real numbers and multiplying positive real numbers are the same group.

Isomorphic groups agree on every property defined from the operation. So $S_3$ and $\mathbb{Z}/6\mathbb{Z}$ both have six elements but are not isomorphic: one is abelian and the other is not.

:::check
In $\mathbb{Z}/6\mathbb{Z}$ under addition, what is the inverse of $4$?
Find $b$ in $\{0,\dots,5\}$ with $4+b$ a multiple of $6$.
$4+2=6$ leaves remainder $0$, so the inverse of $4$ is $2$.
2

:::exercise
Let $U$ be the set of matrices $\begin{bmatrix}1&a\\0&1\end{bmatrix}$ with $a\in\mathbb{R}$. Show that $U$ is a subgroup of $GL_2(\mathbb{R})$ and that $\varphi(a)=\begin{bmatrix}1&a\\0&1\end{bmatrix}$ is an injective homomorphism from $(\mathbb{R},+)$.
Multiply two such matrices.
$\begin{bmatrix}1&a\\0&1\end{bmatrix}\begin{bmatrix}1&b\\0&1\end{bmatrix}=\begin{bmatrix}1&a+b\\0&1\end{bmatrix}$, so $\varphi(a+b)=\varphi(a)\varphi(b)$ and $U$ is closed under multiplication. It contains $I=\varphi(0)$, and $\varphi(a)^{-1}=\varphi(-a)$ lies in $U$, so $U$ is a subgroup. The kernel is $\{a:\varphi(a)=I\}=\{0\}$, so $\varphi$ is injective, and $U\cong(\mathbb{R},+)$.

:::exercise
Let $\sigma=231$ in $S_3$. Compute $\sigma^2=\sigma\sigma$ and $\sigma^3=\sigma\sigma\sigma$.
Apply $\sigma$ twice to each of $1,2,3$.
$\sigma$ sends $1\mapsto2$, $2\mapsto3$, $3\mapsto1$. Applying it twice: $1\mapsto3$, $2\mapsto1$, $3\mapsto2$, so $\sigma^2=312$. Applying it three times returns each number to itself: $1\mapsto2\mapsto3\mapsto1$, and likewise for $2$ and $3$. So $\sigma^3=123=e$.

### Summary

- A group is a set with an associative operation, an identity and inverses; the identity and inverses are unique.
- The main examples are $(\mathbb{Z},+)$, $\mathbb{Z}/n\mathbb{Z}$ under addition, $GL_n(\mathbb{R})$ and $S_3$; the last two are non-abelian.
- A homomorphism respects the operation; its kernel and image are subgroups, and it is injective exactly when the kernel is trivial.
- $\det:GL_n(\mathbb{R})\to\mathbb{R}^\times$ is a surjective homomorphism with kernel $SL_n(\mathbb{R})$.
- An isomorphism is a bijective homomorphism; isomorphic groups share every group property.

The next lecture uses powers of a single element, as in $\sigma^3=e$, to define the order of an element and prove Lagrange's theorem.

## Cyclic groups, order and Lagrange's theorem | cyclic | Nhóm cyclic, cấp và định lý Lagrange | Elementary proof

The previous lecture ended with a permutation $\sigma$ in $S_3$ whose third power is the identity. This lecture turns that observation into the order of an element and defines cyclic groups. It then proves Lagrange's theorem: the size of a subgroup divides the size of the group. All groups and notation come from [Groups and homomorphisms](#groups).

### The order of an element

In a multiplicative group write $g^0=e$, $g^k=g\cdots g$ ($k$ factors) for $k\ge1$, and $g^{-k}=(g^{-1})^k$. Then $g^{j}g^{k}=g^{j+k}$ for all integers $j,k$. In an additive group the same element is written $kg=g+\dots+g$.

:::definition Order of an element
The **order** of $g\in G$ is the smallest integer $n\ge1$ with $g^n=e$. If no such $n$ exists, $g$ has **infinite order**. The number of elements of a finite group $G$ is also called the **order of $G$**, written $|G|$.

:::example Orders in Z/6Z
In $\mathbb{Z}/6\mathbb{Z}$ under addition, list the multiples of each element until $0$ appears.

| element | multiples | order |
|---|---|---|
| 0 | 0 | 1 |
| 1 | 1, 2, 3, 4, 5, 0 | 6 |
| 2 | 2, 4, 0 | 3 |
| 3 | 3, 0 | 2 |
| 4 | 4, 2, 0 | 3 |
| 5 | 5, 4, 3, 2, 1, 0 | 6 |

In $(\mathbb{Z},+)$ every nonzero element has infinite order, since $k\cdot a\neq0$ for $a\neq0$ and $k\ge1$.

:::note Notation
- $n\mid k$ says that $n$ divides $k$: $k=nq$ for some integer $q$. The opposite is $n\nmid k$.
- $a\equiv b\pmod n$ says that $n$ divides $a-b$, so $a$ and $b$ leave the same remainder. [Divisibility and remainders](#residues) studies both symbols.
- $A\cap B$ is the set of elements in both $A$ and $B$. $A\cup B$ is the set of elements in at least one of them.

:::theorem Powers of an element of order n
Let $g$ have order $n$. Then $g^k=e$ if and only if $n$ divides $k$. The powers $e,g,g^2,\dots,g^{n-1}$ are distinct, and every power $g^k$ equals one of them.

:::proof
Divide with remainder: $k=qn+r$ with $0\le r<n$. Then $g^k=(g^n)^qg^r=g^r$. So every power is one of $g^0,\dots,g^{n-1}$, and $g^k=e$ exactly when $g^r=e$. Since $n$ is the smallest positive exponent giving $e$, $g^r=e$ forces $r=0$, that is, $n\mid k$. If $g^i=g^j$ with $0\le i<j<n$, then $g^{j-i}=e$ with $0<j-i<n$, which is impossible.

### Cyclic groups

:::definition Cyclic group
The **cyclic subgroup generated by $g$** is $\langle g\rangle=\{g^k:k\in\mathbb{Z}\}$. A group $G$ is **cyclic** if $G=\langle g\rangle$ for some $g\in G$; such a $g$ is a **generator**.

$\langle g\rangle$ is a subgroup: it contains $e=g^0$, $g^jg^k=g^{j+k}$, and $(g^k)^{-1}=g^{-k}$. By the theorem above, if $g$ has order $n$, then $\langle g\rangle=\{e,g,\dots,g^{n-1}\}$ has exactly $n$ elements. So **the order of $g$ equals the order of the subgroup $\langle g\rangle$**.

Examples:
- $(\mathbb{Z},+)$ is cyclic with generator $1$; the generator $-1$ also works.
- $\mathbb{Z}/n\mathbb{Z}$ is cyclic with generator $1$. The table above shows that $\mathbb{Z}/6\mathbb{Z}$ has exactly two generators, $1$ and $5$.
- In $S_3$ the element $231$ has order $3$, so $\langle 231\rangle=\{123,231,312\}$. No element of $S_3$ has order $6$ (the others have order $1$ or $2$), so $S_3$ is not cyclic. Every cyclic group is abelian, since $g^jg^k=g^{j+k}=g^kg^j$; this gives a second reason.

### Cosets

:::definition Coset
Let $H$ be a subgroup of $G$ and $g\in G$. The **left coset** of $H$ containing $g$ is $gH=\{gh:h\in H\}$. In additive notation it is $g+H=\{g+h:h\in H\}$.

:::example Cosets in Z/6Z
Take $H=\{0,3\}$ in $\mathbb{Z}/6\mathbb{Z}$. Then $0+H=\{0,3\}$, $1+H=\{1,4\}$, $2+H=\{2,5\}$, and $3+H=\{3,0\}=0+H$, $4+H=1+H$, $5+H=2+H$. There are three different cosets. Each has two elements, and together they contain each of the six elements exactly once.

This pattern holds in every group. We prove it in two steps.

:::theorem Cosets partition the group
Let $H$ be a finite subgroup of $G$. Every coset $gH$ has exactly $|H|$ elements. Two cosets are either equal or disjoint. Every element $g$ lies in the coset $gH$.

:::proof
*Size.* The map $H\to gH$, $h\mapsto gh$, is onto by definition. It is injective: $gh=gh'$ gives $h=h'$ after multiplying on the left by $g^{-1}$. So $|gH|=|H|$.
*Equal or disjoint.* Suppose $x\in aH\cap bH$, so $x=ah_1=bh_2$ with $h_1,h_2\in H$. Then $a=bh_2h_1^{-1}$, so for each $h\in H$, $ah=b(h_2h_1^{-1}h)$ lies in $bH$, because $H$ is closed under products and inverses. So $aH\subseteq bH$. The same argument with $a$ and $b$ swapped gives $bH\subseteq aH$.
*Covering.* $g=ge$ and $e\in H$.

### Lagrange's theorem

:::theorem Lagrange's theorem
Let $G$ be a finite group and $H$ a subgroup. Then $|H|$ divides $|G|$. The quotient $|G|/|H|$ is the number of distinct cosets of $H$, called the **index** $[G:H]$.

:::proof
By the previous theorem, the distinct cosets of $H$ split $G$ into disjoint pieces, each with $|H|$ elements. If there are $m$ distinct cosets, then $|G|=m|H|$.

:::theorem Corollaries
Let $G$ be a finite group with $|G|=N$.
1. The order of every element $g\in G$ divides $N$.
2. $g^N=e$ for every $g\in G$.
3. If $N$ is prime, then $G$ is cyclic, and every element other than $e$ is a generator.

:::proof
(1) The order $n$ of $g$ equals $|\langle g\rangle|$, which divides $N$ by Lagrange. (2) Write $N=nm$. Then $g^N=(g^n)^m=e^m=e$. (3) If $g\neq e$, its order is greater than $1$ and divides the prime $N$, so it equals $N$. Then $\langle g\rangle$ has $N$ elements and equals $G$.

Corollary 1 rules out many things at once. A group of order $10$ has no subgroup of order $4$, and no element of order $3$.

### The group of units mod n

Multiplication of residues is also taken modulo $n$: in $\mathbb{Z}/8\mathbb{Z}$, $3\cdot5=15=1\cdot8+7$, so $3\cdot5=7$. The whole set $\mathbb{Z}/n\mathbb{Z}$ is not a group under multiplication, because $0$ has no inverse. We keep only the residues that do.

:::definition Group of units mod n
A residue $a\in\mathbb{Z}/n\mathbb{Z}$ is a **unit** if there is $b\in\mathbb{Z}/n\mathbb{Z}$ with $ab=1$. The set of units is written $(\mathbb{Z}/n\mathbb{Z})^\times$.

$(\mathbb{Z}/n\mathbb{Z})^\times$ is a group under multiplication mod $n$. Multiplication of residues is associative, $1$ is a unit, the inverse $b$ of $a$ is a unit with inverse $a$, and if $ab=1$ and $cd=1$ then $(ac)(db)=a(cd)b=ab=1$, so a product of units is a unit.

:::example The units mod 8
Every product $2b$, $4b$ or $6b$ is even, and an even number never leaves remainder $1$ on division by $8$. So $0,2,4,6$ are not units. The odd residues are units, each its own inverse: $3\cdot3=9$, $5\cdot5=25=3\cdot8+1$, $7\cdot7=49=6\cdot8+1$. The full table of $(\mathbb{Z}/8\mathbb{Z})^\times=\{1,3,5,7\}$ is:

| $\cdot$ | 1 | 3 | 5 | 7 |
|---|---|---|---|---|
| 1 | 1 | 3 | 5 | 7 |
| 3 | 3 | 1 | 7 | 5 |
| 5 | 5 | 7 | 1 | 3 |
| 7 | 7 | 5 | 3 | 1 |

The group has order $4$. The elements have orders $1,2,2,2$, which all divide $4$, as Lagrange requires. No element has order $4$, so this group is **not** cyclic.

:::example The units mod 7
The inverses are $1\cdot1=1$, $2\cdot4=8=7+1$, $3\cdot5=15=2\cdot7+1$, $6\cdot6=36=5\cdot7+1$. So all six nonzero residues are units, and $(\mathbb{Z}/7\mathbb{Z})^\times=\{1,2,3,4,5,6\}$ has order $6$. The powers of each element, reduced mod $7$, are:

| $a$ | $a^1$ | $a^2$ | $a^3$ | $a^4$ | $a^5$ | $a^6$ | order |
|---|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 2 | 2 | 4 | 1 | 2 | 4 | 1 | 3 |
| 3 | 3 | 2 | 6 | 4 | 5 | 1 | 6 |
| 4 | 4 | 2 | 1 | 4 | 2 | 1 | 3 |
| 5 | 5 | 4 | 6 | 2 | 3 | 1 | 6 |
| 6 | 6 | 1 | 6 | 1 | 6 | 1 | 2 |

For example, the row of $3$ is $3$, $9\to2$, $2\cdot3=6$, $6\cdot3=18\to4$, $4\cdot3=12\to5$, $5\cdot3=15\to1$. The orders $1,3,6,3,6,2$ all divide $6$. The element $3$ has order $6$, so $(\mathbb{Z}/7\mathbb{Z})^\times$ is cyclic with generator $3$. The last column of powers is all $1$: this is Corollary 2, $a^6=1$.

For a prime $p$, the lecture [Fields and the finite fields F_p](#fields) shows that every nonzero residue mod $p$ is a unit. Then $(\mathbb{Z}/p\mathbb{Z})^\times$ has order $p-1$, and Corollary 2 gives $a^{p-1}\equiv1\pmod p$ for every $a$ not divisible by $p$. This is a second proof of Fermat's little theorem, proved with residues alone in [Fermat's little theorem and Euler's theorem](#fermat).

:::check
What is the order of $3$ in $\mathbb{Z}/12\mathbb{Z}$ under addition?
List the multiples $3,6,9,\dots$ until you reach $0$.
$3,6,9,12$, and $12$ leaves remainder $0$, so the order is $4$; it divides $12$.
4

:::exercise
Find $(\mathbb{Z}/10\mathbb{Z})^\times$ and the order of each element. Is it cyclic?
Even residues and $5$ are not units; test the rest.
For even $a$, every product $ab$ is even, hence never $\equiv1\pmod{10}$; for $a=5$, $5b$ always leaves remainder $0$ or $5$. The rest are units: $3\cdot7=21\equiv1$ and $9\cdot9=81\equiv1$. So $(\mathbb{Z}/10\mathbb{Z})^\times=\{1,3,7,9\}$. Powers of $3$: $3,9,27\equiv7,21\equiv1$, so $3$ has order $4$; likewise $7$: $7,49\equiv9,63\equiv3,21\equiv1$, order $4$; $9$ has order $2$; $1$ has order $1$. Since $3$ has order $4=|G|$, the group is cyclic with generator $3$.

:::exercise
Let $H=\{1,2,4\}$ in $(\mathbb{Z}/7\mathbb{Z})^\times$. Check that $H$ is a subgroup and list its cosets.
$H$ is the set of powers of $2$. Multiply every element of $H$ by $3$.
$H=\langle2\rangle$ since $2^1=2$, $2^2=4$, $2^3=1$, so $H$ is a subgroup of order $3$. The coset $1H=H=\{1,2,4\}$. The coset $3H=\{3,6,12\}=\{3,6,5\}$. These two cosets are disjoint and cover all six elements, so there are $6/3=2$ cosets, as Lagrange's theorem predicts.

### Summary

- The order of $g$ is the least $n\ge1$ with $g^n=e$; then $g^k=e$ exactly when $n\mid k$.
- A cyclic group is generated by one element; $\mathbb{Z}$ and $\mathbb{Z}/n\mathbb{Z}$ are cyclic, $S_3$ is not.
- The cosets of a subgroup $H$ all have $|H|$ elements and partition $G$, which proves Lagrange's theorem $|H|\mid|G|$.
- Consequently the order of each element divides $|G|$ and $g^{|G|}=e$.
- $(\mathbb{Z}/8\mathbb{Z})^\times=\{1,3,5,7\}$ is not cyclic; $(\mathbb{Z}/7\mathbb{Z})^\times$ is cyclic of order $6$ with generator $3$.

The next lecture keeps both operations of $\mathbb{Z}/n\mathbb{Z}$, addition and multiplication, and studies them together as a ring.

## Rings, ideals and quotient rings | rings | Vành, iđêan và vành thương | Established

The integers carry two operations, addition and multiplication, linked by the distributive law. A ring is any set with two such operations. This lecture defines rings, units and zero divisors, then ideals and quotient rings, which build $\mathbb{Z}/n\mathbb{Z}$ from $\mathbb{Z}$ in one step. It uses groups, subgroups, cosets and units from [Cyclic groups, order and Lagrange's theorem](#cyclic).

### Rings

:::definition Commutative ring
A **commutative ring with $1$** is a set $R$ with two operations $+$ and $\cdot$ such that:
1. $(R,+)$ is an abelian group, with identity written $0$;
2. multiplication is associative and commutative: $(ab)c=a(bc)$ and $ab=ba$;
3. there is an element $1\in R$ with $1a=a$ for all $a$;
4. the distributive law holds: $a(b+c)=ab+ac$.

In these lectures **ring** means commutative ring with $1$ unless stated otherwise.

Examples:
- $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$ with the usual operations.
- $\mathbb{Z}/n\mathbb{Z}=\{0,1,\dots,n-1\}$, with addition and multiplication followed by taking the remainder on division by $n$.
- $\mathbb{Q}[x]$, the polynomials $a_0+a_1x+\dots+a_dx^d$ with rational coefficients, added and multiplied in the usual way.
- The $2\times2$ real matrices satisfy every axiom except commutativity of multiplication: the lecture [Groups and homomorphisms](#groups) found $AB\neq BA$. They form a **non-commutative ring**. We do not use such rings in this stage.

Familiar rules follow from the axioms. For example $0\cdot a=0$: by distributivity $0a=(0+0)a=0a+0a$, and adding $-0a$ to both sides gives $0=0a$. Similarly $(-1)a=-a$, because $a+(-1)a=(1+(-1))a=0a=0$.

### Units and zero divisors

:::definition Unit and zero divisor
An element $a\in R$ is a **unit** if $ab=1$ for some $b\in R$. The units form a group under multiplication, written $R^\times$. An element $a\neq0$ is a **zero divisor** if $ab=0$ for some $b\neq0$.

Examples: $\mathbb{Z}^\times=\{1,-1\}$. In $\mathbb{Q}[x]$ the degree of a product is the sum of the degrees, so $fg=1$ forces $\deg f=0$; the units are the nonzero constants. The group $(\mathbb{Z}/n\mathbb{Z})^\times$ from the previous lecture is the unit group of the ring $\mathbb{Z}/n\mathbb{Z}$.

A unit is never a zero divisor. If $a$ is a unit with inverse $a^{-1}$ and $ab=0$, then $b=a^{-1}ab=a^{-1}0=0$.

:::example Units and zero divisors in Z/6Z
The multiplication table of $\mathbb{Z}/6\mathbb{Z}$ is:

| $\cdot$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 2 | 3 | 4 | 5 |
| 2 | 0 | 2 | 4 | 0 | 2 | 4 |
| 3 | 0 | 3 | 0 | 3 | 0 | 3 |
| 4 | 0 | 4 | 2 | 0 | 4 | 2 |
| 5 | 0 | 5 | 4 | 3 | 2 | 1 |

A $1$ appears in rows $1$ and $5$ only, so the units are $1$ and $5$ (with $5\cdot5=25=4\cdot6+1$). The zero divisors are $2,3,4$: $2\cdot3=6\equiv0$ and $3\cdot4=12\equiv0$. Each nonzero element is either a unit or a zero divisor.

:::definition Integral domain
An **integral domain** is a ring with $1\neq0$ and no zero divisors: $ab=0$ implies $a=0$ or $b=0$.

$\mathbb{Z}$, $\mathbb{Q}$ and $\mathbb{Q}[x]$ are integral domains; $\mathbb{Z}/6\mathbb{Z}$ is not. In a domain one may cancel a nonzero factor: if $ab=ac$ and $a\neq0$, then $a(b-c)=0$, so $b=c$. In $\mathbb{Z}/6\mathbb{Z}$ cancellation fails: $2\cdot1=2\cdot4$ but $1\neq4$.

### Ideals

:::definition Ideal
An **ideal** of $R$ is a subset $I\subseteq R$ that is a subgroup of $(R,+)$ and satisfies $ra\in I$ for all $r\in R$ and $a\in I$. For $a\in R$, the **principal ideal** generated by $a$ is $(a)=aR=\{ra:r\in R\}$.

In $\mathbb{Z}$, the principal ideal $(n)=n\mathbb{Z}$ is the set of multiples of $n$. It is closed under addition and negation, and any integer times a multiple of $n$ is a multiple of $n$.

The ideal generated by several elements is the set of their combinations with coefficients in $R$. For example $(4,6)=\{4x+6y:x,y\in\mathbb{Z}\}$. Every such number is even, and $6-4=2$ lies in it. So $(4,6)$ contains $(2)$ and is contained in $(2)$: $(4,6)=(2)$.

:::theorem Every ideal of Z is principal
If $I$ is an ideal of $\mathbb{Z}$, then $I=(n)$ for some integer $n\ge0$.

:::proof
If $I=\{0\}$, take $n=0$. Otherwise $I$ contains a nonzero $a$ and also $-a$, so it contains a positive integer; let $n$ be the smallest one. Then $(n)\subseteq I$. For $a\in I$, divide with remainder: $a=qn+r$ with $0\le r<n$. Since $a$ and $qn$ lie in $I$, so does $r=a-qn$. As $r<n$ and $n$ is the smallest positive element, $r=0$. So $a=qn\in(n)$.

An ideal that contains a unit $u$ is the whole ring, since then $r=(ru^{-1})u\in I$ for every $r$. So the interesting ideals contain no units.

### Quotient rings

:::definition Quotient ring
Let $I$ be an ideal of $R$. The cosets $a+I=\{a+i:i\in I\}$ of the additive subgroup $I$ form the **quotient ring** $R/I$, with
$$(a+I)+(b+I)=(a+b)+I,\qquad(a+I)(b+I)=ab+I.$$

The operations do not depend on the chosen representatives. If $a'=a+i$ and $b'=b+j$ with $i,j\in I$, then $a'+b'=(a+b)+(i+j)$ and

$$a'b'=ab+(aj+ib+ij).$$

Each of $aj$, $ib$, $ij$ lies in $I$ by the ideal property, so $a'b'+I=ab+I$. This is exactly where the condition $ra\in I$ is needed; a mere subgroup would not do. The zero of $R/I$ is $0+I=I$, and the one is $1+I$. Two cosets are equal, $a+I=b+I$, exactly when $a-b\in I$.

:::example Z/(6)
Take $R=\mathbb{Z}$ and $I=(6)$. Two integers lie in the same coset when their difference is a multiple of $6$, so each coset contains exactly one of $0,1,2,3,4,5$. For example

$$4+(6)=\{\dots,-8,-2,4,10,16,\dots\}.$$

Compute a product: $(4+(6))(5+(6))=20+(6)$. Since $20=3\cdot6+2$, this is $2+(6)$. Compute a sum: $(4+(6))+(5+(6))=9+(6)=3+(6)$. These match $4\cdot5=2$ and $4+5=3$ in $\mathbb{Z}/6\mathbb{Z}$. So $\mathbb{Z}/(6)$ is the ring $\mathbb{Z}/6\mathbb{Z}$, now built from cosets.

### Ring homomorphisms and the first isomorphism theorem

:::definition Ring homomorphism
A map $\varphi:R\to S$ between rings is a **ring homomorphism** if $\varphi(a+b)=\varphi(a)+\varphi(b)$, $\varphi(ab)=\varphi(a)\varphi(b)$ and $\varphi(1)=1$. Its **kernel** is $\ker\varphi=\{a:\varphi(a)=0\}$.

The kernel is an ideal. It is the kernel of the additive group homomorphism, so it is an additive subgroup; and if $\varphi(a)=0$ then $\varphi(ra)=\varphi(r)\cdot0=0$.

:::theorem First isomorphism theorem
Let $\varphi:R\to S$ be a ring homomorphism. Then $a+\ker\varphi\mapsto\varphi(a)$ is a well-defined ring isomorphism
$$R/\ker\varphi\cong\operatorname{im}\varphi.$$
We state this without proof; see Dummit–Foote, *Abstract Algebra*, Section 7.3. The map is well defined because $a-b\in\ker\varphi$ gives $\varphi(a)=\varphi(b)$, and injective for the converse reason.

:::example Reduction mod n
The reduction map $\pi:\mathbb{Z}\to\mathbb{Z}/n\mathbb{Z}$, $a\mapsto$ remainder of $a$, respects sums and products and sends $1$ to $1$. It is onto, and its kernel is $(n)$. The theorem gives $\mathbb{Z}/(n)\cong\mathbb{Z}/n\mathbb{Z}$, which the example above checked for $n=6$.

:::example Evaluation at 2
The map $\operatorname{ev}_2:\mathbb{Q}[x]\to\mathbb{Q}$, $f\mapsto f(2)$, is a ring homomorphism, since $(f+g)(2)=f(2)+g(2)$ and $(fg)(2)=f(2)g(2)$. It is onto: the constant $c$ maps to $c$. Its kernel is the set of polynomials with $f(2)=0$. By the factor theorem in [Polynomial rings and irreducibility](#polynomials), these are the multiples of $x-2$. So $\mathbb{Q}[x]/(x-2)\cong\mathbb{Q}$: in the quotient, $x$ behaves exactly like the number $2$.

:::check
How many zero divisors does $\mathbb{Z}/8\mathbb{Z}$ have?
The odd residues are units, so they are not zero divisors.
$2\cdot4=8\equiv0$, $4\cdot2\equiv0$ and $6\cdot4=24\equiv0$, so $2,4,6$ are zero divisors; $1,3,5,7$ are units and $0$ is excluded by definition.
3

:::exercise
Show that the ideal $(6,10)$ of $\mathbb{Z}$ equals $(2)$.
Show it contains $2$, and that all its elements are even.
Every element $6x+10y$ is even, so $(6,10)\subseteq(2)$. The ideal contains $10-6=4$, then $6-4=2$, so it contains every multiple of $2$: $(2)\subseteq(6,10)$. Hence $(6,10)=(2)$.

:::exercise
List the units and the zero divisors of $\mathbb{Z}/10\mathbb{Z}$, and find a cancellation that fails.
Multiply each nonzero residue by $5$ and by $2$.
Units: $1,3,7,9$, since $1\cdot1=1$, $3\cdot7=21\equiv1$, $9\cdot9=81\equiv1$. Zero divisors: $2,4,6,8$ (each times $5$ is a multiple of $10$) and $5$ (since $5\cdot2=10\equiv0$). Cancellation fails, for example $5\cdot1=5\cdot3$ because $15\equiv5$, but $1\neq3$.

### Summary

- A ring has addition and multiplication tied by the distributive law; examples are $\mathbb{Z}$, $\mathbb{Z}/n\mathbb{Z}$ and $\mathbb{Q}[x]$.
- Units have multiplicative inverses; zero divisors are nonzero elements with $ab=0$, $b\neq0$; in $\mathbb{Z}/6\mathbb{Z}$ the units are $1,5$ and the zero divisors $2,3,4$.
- An integral domain has no zero divisors, so cancellation holds.
- Ideals are the subsets that can be divided out: $R/I$ is a ring of cosets, and every ideal of $\mathbb{Z}$ is $(n)$.
- A ring homomorphism $\varphi$ gives $R/\ker\varphi\cong\operatorname{im}\varphi$; reduction mod $n$ gives $\mathbb{Z}/(n)\cong\mathbb{Z}/n\mathbb{Z}$.

The next lecture asks when every nonzero element of a ring is a unit, and shows that $\mathbb{Z}/n\mathbb{Z}$ has this property exactly when $n$ is prime.

## Fields and the finite fields $\mathbb{F}_p$ | fields | Trường và các trường hữu hạn $\mathbb{F}_p$ | Established

A field is a ring in which every nonzero element can be divided by. This lecture proves that $\mathbb{Z}/n\mathbb{Z}$ is a field exactly when $n$ is prime, using Lagrange's theorem from [Cyclic groups, order and Lagrange's theorem](#cyclic) and zero divisors from [Rings, ideals and quotient rings](#rings). It then shows that the linear algebra of stage 1 works over every field, and that the rank of an integer matrix can change when the field changes.

### Fields

:::note Notation
- $F\setminus\{0\}$ is $F$ with the element $0$ removed.
- $a\bmod p$ is the remainder of the integer $a$ on division by $p$, so $17\bmod5=2$. To reduce a matrix mod $p$, replace each entry by its remainder.

:::definition Field
A **field** is a commutative ring with $1\neq0$ in which every nonzero element is a unit. Equivalently, $F^\times=F\setminus\{0\}$.

$\mathbb{Q}$, $\mathbb{R}$ and $\mathbb{C}$ are fields. $\mathbb{Z}$ is not, because $2$ has no integer inverse. $\mathbb{Q}[x]$ is not, because its units are the nonzero constants and $x$ is not one of them.

Every field is an integral domain, since a unit is never a zero divisor. In a field one can solve $ax=b$ for any $a\neq0$: the unique solution is $x=a^{-1}b$.

### When Z/nZ is a field

:::theorem Z/nZ is a field exactly for prime n
Let $n\ge2$. The ring $\mathbb{Z}/n\mathbb{Z}$ is a field if and only if $n$ is prime.

:::proof
*Composite $n$.* Write $n=ab$ with $1<a<n$ and $1<b<n$. In $\mathbb{Z}/n\mathbb{Z}$ the residues $a$ and $b$ are nonzero, but $ab=n\equiv0$. So $a$ is a zero divisor, hence not a unit, and $\mathbb{Z}/n\mathbb{Z}$ is not a field.
*Prime $n=p$.* Fix a nonzero residue $a$, and consider the map $m_a:\mathbb{Z}/p\mathbb{Z}\to\mathbb{Z}/p\mathbb{Z}$, $x\mapsto ax$. It is a homomorphism of the additive group, because $a(x+y)=ax+ay$. Its kernel $K=\{x:ax=0\}$ is a subgroup of the additive group $\mathbb{Z}/p\mathbb{Z}$, which has $p$ elements. By Lagrange's theorem $|K|$ divides $p$, so $|K|=1$ or $|K|=p$. The second case is impossible, because $m_a(1)=a\neq0$. So $K=\{0\}$ and $m_a$ is injective. An injective map from a finite set to itself is a bijection, so some $x$ satisfies $ax=1$. Thus every nonzero residue is a unit.

When $p$ is prime the field $\mathbb{Z}/p\mathbb{Z}$ is written $\mathbb{F}_p$. It has exactly $p$ elements. The proof also shows that each row of the multiplication table of $\mathbb{F}_p$ (other than the row of $0$) is a permutation of $0,1,\dots,p-1$.

:::example Inverses in F_7
The row of $3$ in the multiplication table of $\mathbb{F}_7$ is

$$3\cdot0=0,\ 3\cdot1=3,\ 3\cdot2=6,\ 3\cdot3=9\equiv2,\ 3\cdot4=12\equiv5,\ 3\cdot5=15\equiv1,\ 3\cdot6=18\equiv4.$$

Every residue appears once, and the $1$ sits in column $5$, so $3^{-1}=5$. Reading the $1$ in every row gives the table of inverses:

| $a$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $a^{-1}$ | 1 | 4 | 5 | 2 | 3 | 6 |

Check: $2\cdot4=8=7+1$ and $6\cdot6=36=5\cdot7+1$. Now solve $3x+2=6$ in $\mathbb{F}_7$. Subtract $2$: $3x=4$. Multiply by $3^{-1}=5$: $x=20\equiv6$. Check: $3\cdot6+2=20=2\cdot7+6$.

### Characteristic

:::definition Characteristic
The **characteristic** of a field $F$ is the smallest integer $n\ge1$ with $1+1+\dots+1=0$ ($n$ terms). If no such $n$ exists, the characteristic is $0$.

$\mathbb{Q}$, $\mathbb{R}$ and $\mathbb{C}$ have characteristic $0$. $\mathbb{F}_p$ has characteristic $p$, since adding $1$ to itself $p$ times gives $p\equiv0$. In $\mathbb{F}_2$ we have $1+1=0$, so $-1=1$ and subtraction is the same as addition.

:::theorem The characteristic is 0 or a prime
If a field $F$ has characteristic $n\ge1$, then $n$ is prime.

:::proof
Write $n\cdot1$ for the sum of $n$ copies of $1$. The characteristic is not $1$, since $1\neq0$. Suppose $n=ab$ with $1<a,b<n$. By distributivity $(a\cdot1)(b\cdot1)=(ab)\cdot1=0$. A field has no zero divisors, so $a\cdot1=0$ or $b\cdot1=0$. Either one contradicts the minimality of $n$.

In characteristic $p$, every element satisfies $p\cdot x=(p\cdot1)x=0$.

### Linear algebra over any field

Gaussian elimination from [Solving systems by elimination](#elimination) uses only four operations on entries: add, subtract, multiply, and divide by a nonzero pivot. All four exist in every field. So everything built from elimination holds over any field $F$: row echelon form, rank and kernel from [Rank and kernel](#rank), bases and dimension, rank–nullity, and the rule that a square matrix is invertible exactly when its determinant is nonzero.

:::example Elimination over F_3
Take the integer matrix

$$A=\begin{bmatrix}1&1&1\\1&2&0\\2&0&1\end{bmatrix}.$$

Over $\mathbb{Q}$, expand along the first row:

$$\det A=1(2\cdot1-0\cdot0)-1(1\cdot1-0\cdot2)+1(1\cdot0-2\cdot2)=2-1-4=-3.$$

So $A$ has rank $3$ over $\mathbb{Q}$. Now reduce the entries mod $3$ and eliminate over $\mathbb{F}_3$. Replace row 2 by row 2 minus row 1, and row 3 by row 3 minus $2\times$ row 1:

$$\begin{bmatrix}1&1&1\\0&1&-1\\0&-2&-1\end{bmatrix}\equiv\begin{bmatrix}1&1&1\\0&1&2\\0&1&2\end{bmatrix}\pmod 3.$$

Replace row 3 by row 3 minus row 2:

$$\begin{bmatrix}1&1&1\\0&1&2\\0&0&0\end{bmatrix}.$$

There are two pivots, so $A$ has rank $2$ over $\mathbb{F}_3$. By rank–nullity the kernel over $\mathbb{F}_3$ has dimension $3-2=1$. Back-substitute with $x_3=1$: row 2 gives $x_2=-2\equiv1$, and row 1 gives $x_1=-x_2-x_3=-2\equiv1$. So the kernel is spanned by $(1,1,1)$. Check over the integers: $A(1,1,1)^T=(3,3,3)^T$, which is $0$ mod $3$.

:::theorem Determinants commute with reduction
Let $A$ be a square integer matrix and $p$ a prime. Write $\bar A$ for the matrix over $\mathbb{F}_p$ obtained by reducing each entry mod $p$. Then $\det\bar A=\det A\bmod p$. Hence $\bar A$ is invertible over $\mathbb{F}_p$ if and only if $p$ does not divide $\det A$.

:::proof
The determinant is a sum of signed products of entries. Reduction mod $p$ is a ring homomorphism $\mathbb{Z}\to\mathbb{F}_p$, so it respects every sum and product in that formula.

In the example, $\det A=-3$ is divisible by $3$, so the rank over $\mathbb{F}_3$ had to drop. Over $\mathbb{F}_2$ or $\mathbb{F}_5$, $-3\not\equiv0$ and the rank stays $3$.

:::example The same matrix over Q and over F_2
Let

$$B=\begin{bmatrix}1&1\\1&-1\end{bmatrix},\qquad\det B=1\cdot(-1)-1\cdot1=-2.$$

Over $\mathbb{Q}$, $\det B\neq0$, so $B$ has rank $2$. Over $\mathbb{F}_2$, $-1=1$, so

$$\bar B=\begin{bmatrix}1&1\\1&1\end{bmatrix}.$$

The two rows are equal and nonzero, so $\bar B$ has rank $1$. This agrees with the theorem: $2$ divides $-2$. Over $\mathbb{F}_3$, $-2\equiv1\neq0$ and the rank is $2$.

:::note Why this matters later
The same reasoning shows in general that the rank of an integer matrix over $\mathbb{F}_p$ is at most its rank over $\mathbb{Q}$, and drops exactly when $p$ divides every $r\times r$ minor, where $r$ is the rank over $\mathbb{Q}$ ([Determinants and minors](#minors)). The arithmetic tensor geometry stage relies on this: its lower bound reads off divisibility of determinants by a prime ([Step 2 · Divisibility forces size](#lower)), using matrices over $\mathbb{Z}_p$ ([Matrices over Z_p and divisibility of determinants](#padicmatrix)). The lecture [Modules over Z and the Smith normal form](#modules) gives the exact rank over every $\mathbb{F}_p$ at once.

:::check
What is the inverse of $4$ in $\mathbb{F}_{11}$?
Multiply $4$ by $1,2,3,\dots$ until the remainder mod $11$ is $1$.
$4\cdot3=12=11+1$, so $4^{-1}=3$.
3

:::exercise
Solve the system $2x+y=1$, $x+2y=0$ over $\mathbb{F}_5$ and over $\mathbb{F}_3$.
The determinant is $2\cdot2-1\cdot1=3$. Over which of the two fields is it zero?
Over $\mathbb{F}_5$: the second equation gives $x=-2y=3y$; substituting, $6y+y=7y\equiv2y=1$, so $y=2^{-1}=3$ (as $2\cdot3=6\equiv1$) and $x=9\equiv4$. Check: $2\cdot4+3=11\equiv1$ and $4+2\cdot3=10\equiv0$. Over $\mathbb{F}_3$ the determinant $3\equiv0$: twice the second equation is $2x+4y\equiv2x+y=0$, which contradicts $2x+y=1$. So there is no solution over $\mathbb{F}_3$.

:::exercise
Show that $(a+b)^2=a^2+b^2$ for all $a,b$ in a field of characteristic $2$, and check it for $a=b=1$ in $\mathbb{F}_2$.
Expand with the distributive law; what is $2ab$?
$(a+b)^2=a^2+ab+ba+b^2=a^2+2ab+b^2$, and $2ab=(1+1)ab=0\cdot ab=0$ in characteristic $2$. So $(a+b)^2=a^2+b^2$. For $a=b=1$ in $\mathbb{F}_2$: $(1+1)^2=0^2=0$ and $1^2+1^2=1+1=0$.

### Summary

- A field is a ring in which every nonzero element is a unit; $\mathbb{Q},\mathbb{R},\mathbb{C}$ are fields and $\mathbb{Z}$ is not.
- $\mathbb{Z}/n\mathbb{Z}$ is a field exactly when $n$ is prime; the proof for prime $p$ uses Lagrange's theorem, not Euclid's algorithm.
- The characteristic of a field is $0$ or a prime $p$; $\mathbb{F}_p$ has characteristic $p$.
- Elimination, rank, kernel and determinants work over any field, and $\det\bar A=\det A\bmod p$.
- The same integer matrix can have smaller rank over $\mathbb{F}_p$ than over $\mathbb{Q}$, exactly when $p$ divides the relevant determinants.

The next lecture studies polynomials with coefficients in a field $F$, using the division by nonzero leading coefficients that fields allow.

## Polynomial rings and irreducibility | polynomials | Vành đa thức và tính bất khả quy | Established

This lecture studies polynomials with coefficients in a field $F$, such as $\mathbb{Q}$ or $\mathbb{F}_p$ from [fields](#fields). Polynomials form a commutative ring, as in [rings](#rings), and they can be divided with remainder in the same way as integers. From this one fact we get the factor theorem, a bound on the number of roots, a test for irreducibility in degrees 2 and 3, and a way to build new finite fields.

### The ring F[x]

:::definition Polynomial ring
Let $F$ be a field. A **polynomial** over $F$ is an expression $f=a_dx^d+\dots+a_1x+a_0$ with coefficients $a_i\in F$. The set of all such expressions, with the usual addition and multiplication, is the **polynomial ring** $F[x]$. If $a_d\neq0$, the **degree** of $f$ is $\deg f=d$ and $a_d$ is its **leading coefficient**; $f$ is **monic** if $a_d=1$. The zero polynomial has no degree.

Two polynomials are equal when all their coefficients are equal. Coefficients are computed in $F$. For example, in $\mathbb{F}_3[x]$,

$$(x+1)(x+2)=x^2+3x+2=x^2+2,$$

because $3=0$ in $\mathbb{F}_3$.

If $f$ and $g$ are nonzero, the leading coefficient of $fg$ is the product of the two leading coefficients. A field has no zero divisors, so this product is nonzero, and

$$\deg(fg)=\deg f+\deg g.$$

In particular $F[x]$ is an integral domain, and its units are the nonzero constants: if $fg=1$ then $\deg f+\deg g=0$.

:::warning Coefficients outside a field
Over $\mathbb{Z}/4\mathbb{Z}$, which is not a field, $(2x+1)(2x+1)=4x^2+4x+1=1$. Two polynomials of degree 1 multiply to a polynomial of degree 0, and $2x+1$ is a unit. The degree formula needs a ring without zero divisors.

### Division with remainder

:::theorem Division with remainder
Let $f,g\in F[x]$ with $g\neq0$. There are unique $q,r\in F[x]$ with $f=qg+r$ and either $r=0$ or $\deg r<\deg g$.

:::proof
Existence: if $\deg f\ge\deg g$, let $a$ and $b$ be the leading coefficients of $f$ and $g$. Then $f-\tfrac ab x^{\deg f-\deg g}g$ has smaller degree than $f$ or is zero. Repeat until the degree drops below $\deg g$; the subtracted terms add up to $q$. This uses $b^{-1}$, which exists because $F$ is a field. Uniqueness: if $qg+r=q'g+r'$ then $(q-q')g=r'-r$. If $q\neq q'$ the left side has degree at least $\deg g$, while the right side has smaller degree. So $q=q'$ and $r=r'$.

:::example Dividing over Q
Divide $f=x^4+3x^3+2x+1$ by $g=x^2+x+1$ in $\mathbb{Q}[x]$. Each line subtracts a multiple of $g$ that removes the current leading term.

$$\begin{aligned}f-x^2g&=2x^3-x^2+2x+1,\\(2x^3-x^2+2x+1)-2x\,g&=-3x^2+1,\\(-3x^2+1)-(-3)g&=3x+4.\end{aligned}$$

So $q=x^2+2x-3$ and $r=3x+4$. Check: $(x^2+2x-3)(x^2+x+1)=x^4+3x^3-x-3$, and adding $3x+4$ gives $x^4+3x^3+2x+1$.

Since $g$ is monic, no division by coefficients was needed, and the same steps work modulo $2$. In $\mathbb{F}_2[x]$ the polynomials become $f=x^4+x^3+1$, $q=x^2+1$ and $r=x$. Check: $(x^2+1)(x^2+x+1)=x^4+x^3+2x^2+x+1=x^4+x^3+x+1$, and adding $x$ gives $x^4+x^3+1$.

### Roots and the factor theorem

An element $a\in F$ is a **root** of $f$ if $f(a)=0$.

:::theorem Factor theorem
For $f\in F[x]$ and $a\in F$: $f(a)=0$ if and only if $x-a$ divides $f$.

:::proof
Divide by $x-a$: $f=q\cdot(x-a)+r$, where $r$ is a constant because $\deg r<1$ or $r=0$. Substituting $x=a$ gives $f(a)=r$. So $f(a)=0$ exactly when the remainder is zero.

:::theorem At most d roots
A nonzero polynomial of degree $d$ over a field has at most $d$ roots in that field.

:::proof
Induction on $d$. A nonzero constant has no roots. If $\deg f=d\ge1$ and $f(a)=0$, write $f=(x-a)q$ with $\deg q=d-1$. If $b\neq a$ is another root, then $0=f(b)=(b-a)q(b)$. Since $b-a\neq0$ and a field has no zero divisors, $q(b)=0$. So every root other than $a$ is a root of $q$, and $q$ has at most $d-1$ roots.

:::example A full factorization over F_3
Let $f=x^3-x$ in $\mathbb{F}_3[x]$. Its values are $f(0)=0$, $f(1)=0$ and $f(2)=8-2=6=0$. Three roots for degree 3, so $f=x(x-1)(x-2)$. Check: $x(x^2-3x+2)=x^3-3x^2+2x=x^3+2x=x^3-x$ in $\mathbb{F}_3$.

:::warning Not over Z/8
Over $\mathbb{Z}/8\mathbb{Z}$ the polynomial $x^2-1$ has four roots: $1^2=1$, $3^2=9\equiv1$, $5^2=25\equiv1$, $7^2=49\equiv1$. The bound fails because $\mathbb{Z}/8\mathbb{Z}$ has zero divisors, for example $2\cdot4=0$. The bound on roots will be used in [quadres](#quadres) to prove Euler's criterion.

### Irreducible polynomials

:::definition Irreducible polynomial
A polynomial $f\in F[x]$ of degree at least 1 is **irreducible over $F$** if it cannot be written as $f=gh$ with $g,h\in F[x]$ both of degree at least 1. Otherwise it is **reducible**.

Irreducible polynomials play the role of primes. Every polynomial of degree 1 is irreducible. The word "over" matters: $x^2+1$ is irreducible over $\mathbb{R}$ but equals $(x-i)(x+i)$ over $\mathbb{C}$.

:::theorem Degree 2 and 3
A polynomial of degree 2 or 3 over $F$ is irreducible over $F$ if and only if it has no root in $F$.

:::proof
If $f=gh$ with both factors of degree at least 1, the degrees add to 2 or 3, so one factor has degree 1, say $cx+e$ with $c\neq0$. Then $-e/c$ is a root of $f$. Conversely, a root $a$ gives the factor $x-a$ of degree 1 and a cofactor of degree 1 or 2.

This test fails in degree 4: $(x^2+1)^2$ has no rational root but is reducible over $\mathbb{Q}$.

:::example The polynomial x^2+1 over three fields
Substitute every element.

| $a$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $a^2+1$ in $\mathbb{F}_2$ | $1$ | $0$ | | | |
| $a^2+1$ in $\mathbb{F}_3$ | $1$ | $2$ | $2$ | | |
| $a^2+1$ in $\mathbb{F}_5$ | $1$ | $2$ | $0$ | $0$ | $2$ |

Over $\mathbb{F}_2$ there is the root $1$, and $x^2+1=(x+1)^2$ since $2x=0$. Over $\mathbb{F}_3$ there is no root, so $x^2+1$ is irreducible. Over $\mathbb{F}_5$ the roots are $2$ and $3$, and $(x-2)(x-3)=x^2-5x+6=x^2+1$. Over $\mathbb{Q}$ there is no root because $a^2+1\ge1$, so $x^2+1$ is irreducible over $\mathbb{Q}$.

In degree 3, $x^3+x+1$ over $\mathbb{F}_2$ has values $1$ and $3=1$, so it is irreducible. Over $\mathbb{F}_3$ it has the root $1$, since $1+1+1=0$, and $x^3+x+1=(x-1)(x^2+x+2)$ there.

:::theorem Rational root test
Let $f=a_dx^d+\dots+a_0$ have integer coefficients with $a_d\neq0$. If $p/q$ is a root, with $p,q$ integers, $q>0$ and no common prime factor, then $p\mid a_0$ and $q\mid a_d$.

:::proof
Multiply $f(p/q)=0$ by $q^d$: $a_dp^d+a_{d-1}p^{d-1}q+\dots+a_0q^d=0$. Every term except $a_0q^d$ is a multiple of $p$, so $p\mid a_0q^d$. Every term except $a_dp^d$ is a multiple of $q$, so $q\mid a_dp^d$. Since $p$ and $q$ share no prime factor, $p\mid a_0$ and $q\mid a_d$; this last step uses that a prime dividing a product divides one of the factors, proved in [primes](#primes).

:::example The polynomial x^3-2
The candidates are $\pm1$ and $\pm2$. The values are $1-2=-1$, $-1-2=-3$, $8-2=6$ and $-8-2=-10$. None is zero, so $x^3-2$ has no rational root, and by the degree 3 test it is irreducible over $\mathbb{Q}$.

### Quotients F[x]/(f) and new fields

For $f\in F[x]$ of degree $d\ge1$, the ideal $(f)$ consists of all multiples of $f$, and $F[x]/(f)$ is the quotient ring of [rings](#rings). By division with remainder, each coset contains exactly one polynomial $r$ with $r=0$ or $\deg r<d$. So the elements of $F[x]/(f)$ are written $c_0+c_1\alpha+\dots+c_{d-1}\alpha^{d-1}$, where $\alpha$ is the coset of $x$ and $f(\alpha)=0$. If $F=\mathbb{F}_p$, there are $p^d$ elements.

:::theorem Quotient by an irreducible polynomial
If $f\in F[x]$ is irreducible, then $F[x]/(f)$ is a field.

We state this without proof; see D. S. Dummit and R. M. Foote, *Abstract Algebra*, Chapter 9. If $f=gh$ is reducible, the cosets of $g$ and $h$ are nonzero and multiply to zero, so the quotient is not a field.

:::example A field with four elements
The polynomial $x^2+x+1$ is irreducible over $\mathbb{F}_2$: its values at $0$ and $1$ are $1$ and $3=1$. In $\mathbb{F}_4=\mathbb{F}_2[x]/(x^2+x+1)$ the elements are $0,1,\alpha,\alpha+1$, and $\alpha^2=-\alpha-1=\alpha+1$. Then

$$\alpha(\alpha+1)=\alpha^2+\alpha=2\alpha+1=1,\qquad(\alpha+1)^2=\alpha^2+2\alpha+1=\alpha^2+1=\alpha.$$

The multiplication table of the nonzero elements is:

| $\cdot$ | $1$ | $\alpha$ | $\alpha+1$ |
|---|---|---|---|
| $1$ | $1$ | $\alpha$ | $\alpha+1$ |
| $\alpha$ | $\alpha$ | $\alpha+1$ | $1$ |
| $\alpha+1$ | $\alpha+1$ | $1$ | $\alpha$ |

Each row contains $1$, so every nonzero element has an inverse; for example $\alpha^{-1}=\alpha+1$. This field is not $\mathbb{Z}/4\mathbb{Z}$, in which $2\cdot2=0$. In $\mathbb{F}_4$ every element satisfies $u+u=0$.

:::check
In $\mathbb{F}_4=\mathbb{F}_2[x]/(x^2+x+1)$, write $\alpha^3$ in the form $c_0+c_1\alpha$.
Use $\alpha^3=\alpha\cdot\alpha^2$ and $\alpha^2=\alpha+1$.
$\alpha^3=\alpha(\alpha+1)=\alpha^2+\alpha=2\alpha+1=1$, so $\alpha^3=1$.
1

:::exercise
Decide whether $f=2x^3+x^2+x-1$ is irreducible over $\mathbb{Q}$.
List the candidates $p/q$ with $p\mid-1$ and $q\mid2$.
The candidates are $\pm1$ and $\pm\tfrac12$. We have $f(1)=3$, $f(-1)=-3$ and $f(\tfrac12)=\tfrac14+\tfrac14+\tfrac12-1=0$. So $\tfrac12$ is a root and $f$ is reducible: $f=(2x-1)(x^2+x+1)$, since $(2x-1)(x^2+x+1)=2x^3+2x^2+2x-x^2-x-1=2x^3+x^2+x-1$.

:::exercise
In $\mathbb{F}_3[x]/(x^2+1)$, let $i$ be the coset of $x$, so $i^2=-1$. Compute $(1+i)^2$ and the inverse of $1+i$.
For the inverse, solve $(1+i)(a+bi)=1$ for $a,b\in\mathbb{F}_3$.
$(1+i)^2=1+2i+i^2=2i$. Next $(1+i)(a+bi)=(a-b)+(a+b)i$, so $a-b=1$ and $a+b=0$. Adding gives $2a=1$, so $a=2$ because $2\cdot2=4=1$, and $b=-2=1$. The inverse is $2+i$. Check: $(1+i)(2+i)=2+3i+i^2=2-1=1$. This field has $3^2=9$ elements, since $x^2+1$ is irreducible over $\mathbb{F}_3$.

### Summary

- $F[x]$ over a field is an integral domain with $\deg(fg)=\deg f+\deg g$, and it has division with remainder.
- $f(a)=0$ exactly when $x-a$ divides $f$; a nonzero polynomial of degree $d$ has at most $d$ roots in a field.
- A polynomial of degree 2 or 3 is irreducible exactly when it has no root; the rational root test lists the possible rational roots.
- If $f$ is irreducible, $F[x]/(f)$ is a field; over $\mathbb{F}_p$ with $\deg f=d$ it has $p^d$ elements.

The next lecture, [extensions](#extensions), uses irreducible polynomials as minimal polynomials and $F[x]/(f)$ as the model of a field extension.

## Field extensions and degree | extensions | Mở rộng trường và bậc | Established

A field extension is a larger field that contains a given field. The larger field is a vector space over the smaller one, so the basis and dimension of [Span, basis and dimension](#basis) give it a size, called its degree. This lecture computes degrees using the irreducible polynomials of [polynomials](#polynomials), proves the tower law, and describes multiplication by an element as a matrix with a trace and a determinant.

### Extensions as vector spaces

:::definition Field extension and degree
A **field extension** $K\supseteq F$ is a field $K$ together with a subfield $F$, using the same addition and multiplication. Then $K$ is a vector space over $F$: vectors are elements of $K$, and a scalar $c\in F$ acts by multiplication in $K$. The **degree** $[K:F]$ is the dimension of $K$ as a vector space over $F$. The extension is **finite** if this dimension is finite.

Examples:

- $\mathbb{C}\supseteq\mathbb{R}$ has basis $1,i$, so $[\mathbb{C}:\mathbb{R}]=2$.
- The field $\mathbb{F}_4=\mathbb{F}_2[x]/(x^2+x+1)$ from [polynomials](#polynomials) has basis $1,\alpha$ over $\mathbb{F}_2$, so $[\mathbb{F}_4:\mathbb{F}_2]=2$.
- $[K:F]=1$ exactly when $K=F$, because then $1$ alone spans $K$.

### The field Q(sqrt 2)

Let $\mathbb{Q}(\sqrt2)=\{a+b\sqrt2: a,b\in\mathbb{Q}\}$, a subset of $\mathbb{R}$. It is closed under addition, and under multiplication because $(\sqrt2)^2=2$:

$$(a+b\sqrt2)(c+d\sqrt2)=(ac+2bd)+(ad+bc)\sqrt2.$$

The number $\sqrt2$ is irrational: by the rational root test of [polynomials](#polynomials), a rational root of $x^2-2$ would be one of $\pm1,\pm2$, and their squares are $1$ and $4$. So $1,\sqrt2$ are linearly independent over $\mathbb{Q}$: if $a+b\sqrt2=0$ with $b\neq0$, then $\sqrt2=-a/b$ would be rational; so $b=0$ and then $a=0$. They span by definition, so they form a basis and $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$.

To see that $\mathbb{Q}(\sqrt2)$ is a field, we need inverses. For $(a,b)\neq(0,0)$, the number $a^2-2b^2$ is nonzero, since $a^2=2b^2$ with $b\neq0$ would make $\sqrt2=\pm a/b$ rational. Then

$$(a+b\sqrt2)(a-b\sqrt2)=a^2-2b^2,\qquad(a+b\sqrt2)^{-1}=\frac{a}{a^2-2b^2}-\frac{b}{a^2-2b^2}\sqrt2.$$

:::example Two inverses
For $3+2\sqrt2$: $a^2-2b^2=9-8=1$, so $(3+2\sqrt2)^{-1}=3-2\sqrt2$. Check: $(3+2\sqrt2)(3-2\sqrt2)=9-8=1$.
For $1+3\sqrt2$: $a^2-2b^2=1-18=-17$, so $(1+3\sqrt2)^{-1}=-\tfrac1{17}+\tfrac3{17}\sqrt2$. Check: $(1+3\sqrt2)(-1+3\sqrt2)=-1+3\sqrt2-3\sqrt2+18=17$, and dividing by $17$ gives $1$.

### Algebraic elements and minimal polynomials

:::definition Algebraic element and minimal polynomial
Let $K\supseteq F$. An element $\alpha\in K$ is **algebraic over $F$** if $g(\alpha)=0$ for some nonzero $g\in F[x]$. The **minimal polynomial** of $\alpha$ over $F$ is the monic polynomial $m\in F[x]$ of least degree with $m(\alpha)=0$. We write $F(\alpha)$ for the smallest subfield of $K$ containing $F$ and $\alpha$.

:::theorem Properties of the minimal polynomial
Let $m$ be the minimal polynomial of $\alpha$ over $F$. Then $m$ is irreducible over $F$, and $m$ divides every $g\in F[x]$ with $g(\alpha)=0$. In particular $m$ is unique.

:::proof
If $m=gh$ with $g,h$ of degree at least 1, then $g(\alpha)h(\alpha)=0$ in the field $K$, so $g(\alpha)=0$ or $h(\alpha)=0$, with a polynomial of smaller degree than $m$. This contradicts minimality. Next, if $g(\alpha)=0$, divide: $g=qm+r$ with $r=0$ or $\deg r<\deg m$. Then $r(\alpha)=g(\alpha)-q(\alpha)m(\alpha)=0$, so $r=0$ by minimality. If $m'$ is another monic polynomial of the same least degree, then $m\mid m'$ and both are monic of equal degree, so $m'=m$.

Conversely, a monic irreducible polynomial with $\alpha$ as a root is the minimal polynomial: the minimal polynomial divides it, and an irreducible polynomial has no monic divisor of degree at least 1 other than itself.

:::theorem Degree of a simple extension
If the minimal polynomial $m$ of $\alpha$ over $F$ has degree $d$, then $1,\alpha,\dots,\alpha^{d-1}$ is a basis of $F(\alpha)$ over $F$, so $[F(\alpha):F]=d$. Moreover $F(\alpha)\cong F[x]/(m)$, with $\alpha$ corresponding to the coset of $x$.

We state this without proof; see D. S. Dummit and R. M. Foote, *Abstract Algebra*, Section 13.1.

:::example Three minimal polynomials
- $\sqrt2$ over $\mathbb{Q}$: $x^2-2$ is monic, has $\sqrt2$ as a root, and has no rational root, so it is irreducible and $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$.
- $\sqrt[3]2$ over $\mathbb{Q}$: $x^3-2$ is irreducible over $\mathbb{Q}$ by [polynomials](#polynomials), so $[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}]=3$ with basis $1,\sqrt[3]2,\sqrt[3]4$.
- $i$ over $\mathbb{R}$: $x^2+1$ has no real root, so $[\mathbb{C}:\mathbb{R}]=[\mathbb{R}(i):\mathbb{R}]=2$.

### The tower law

:::theorem Tower law
Let $F\subseteq K\subseteq L$ be fields with $[K:F]$ and $[L:K]$ finite. If $u_1,\dots,u_m$ is a basis of $K$ over $F$ and $v_1,\dots,v_n$ is a basis of $L$ over $K$, then the $mn$ products $u_iv_j$ form a basis of $L$ over $F$. Hence $[L:F]=[L:K]\,[K:F]$.

:::proof
Spanning: each $\ell\in L$ is $\ell=\sum_jk_jv_j$ with $k_j\in K$, and each $k_j=\sum_ia_{ij}u_i$ with $a_{ij}\in F$. So $\ell=\sum_{i,j}a_{ij}u_iv_j$. Independence: if $\sum_{i,j}a_{ij}u_iv_j=0$ with $a_{ij}\in F$, group it as $\sum_j\big(\sum_ia_{ij}u_i\big)v_j=0$. The inner sums lie in $K$, and the $v_j$ are independent over $K$, so each inner sum is $0$. The $u_i$ are independent over $F$, so every $a_{ij}=0$.

:::example The field Q(sqrt 2, sqrt 3)
Let $K=\mathbb{Q}(\sqrt2)$ and $L=K(\sqrt3)$. We show that $\sqrt3\notin K$. Suppose $\sqrt3=a+b\sqrt2$ with $a,b\in\mathbb{Q}$. Squaring gives $3=(a^2+2b^2)+2ab\sqrt2$. Since $1,\sqrt2$ are independent, $2ab=0$ and $a^2+2b^2=3$. If $b=0$ then $a^2=3$, but $x^2-3$ has no rational root (candidates $\pm1,\pm3$, squares $1,9$). If $a=0$ then $b^2=\tfrac32$, so $(2b)^2=6$, but $x^2-6$ has no rational root (candidates $\pm1,\pm2,\pm3,\pm6$, squares $1,4,9,36$).

So $x^2-3$ has no root in $K$; by the degree 2 test it is irreducible over $K$, and $[L:K]=2$. The tower law gives

$$[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}]=2\cdot2=4,$$

with basis $1\cdot1,\ \sqrt2\cdot1,\ 1\cdot\sqrt3,\ \sqrt2\cdot\sqrt3$, that is, $1,\sqrt2,\sqrt3,\sqrt6$.

The tower law also forbids some inclusions. If $F\subseteq K\subseteq L$ are finite, then $[K:F]$ divides $[L:F]$.

### Multiplication as a matrix: trace and norm

Let $K\supseteq F$ be finite and $\alpha\in K$. The map $m_\alpha:K\to K$, $x\mapsto\alpha x$, is $F$-linear: $\alpha(x+y)=\alpha x+\alpha y$ and $\alpha(cx)=c(\alpha x)$ for $c\in F$. Choosing a basis turns it into a square matrix, as in [A matrix as a rule](#maps).

:::definition Trace and norm
For a finite extension $K\supseteq F$ and $\alpha\in K$, the **trace** $\operatorname{Tr}_{K/F}(\alpha)$ and the **norm** $N_{K/F}(\alpha)$ are the trace and the determinant of the matrix of $m_\alpha$ in any basis of $K$ over $F$.

A change of basis replaces the matrix $M$ by $P^{-1}MP$, which has the same trace and the same determinant, so these do not depend on the basis. Since $m_{\alpha\beta}=m_\alpha m_\beta$ and the determinant of a product of matrices is the product of their determinants ([minors](#minors)), $N(\alpha\beta)=N(\alpha)N(\beta)$.

:::example Trace and norm in Q(sqrt 2)
Use the basis $1,\sqrt2$ and $\alpha=a+b\sqrt2$. Then $\alpha\cdot1=a+b\sqrt2$ and $\alpha\cdot\sqrt2=2b+a\sqrt2$. The coordinate vectors are the columns:

$$M_\alpha=\begin{bmatrix}a&2b\\b&a\end{bmatrix},\qquad\operatorname{Tr}(\alpha)=2a,\qquad N(\alpha)=a^2-2b^2.$$

The trace $2a$ is the sum $(a+b\sqrt2)+(a-b\sqrt2)$ used in [trace](#trace). The norm $a^2-2b^2$ is the product $(a+b\sqrt2)(a-b\sqrt2)$, the denominator in the inverse formula above. For $3+2\sqrt2$ the trace is $6$ and the norm is $1$; for $1+3\sqrt2$ the trace is $2$ and the norm is $-17$. For $\alpha=\sqrt2$ ($a=0$, $b=1$) the characteristic polynomial of $M_\alpha$ is $x^2-2$, its minimal polynomial.

:::definition Number field
A **number field** is a finite extension of $\mathbb{Q}$.

Examples are $\mathbb{Q}(\sqrt2)$, $\mathbb{Q}(i)$, $\mathbb{Q}(\sqrt[3]2)$ and $\mathbb{Q}(\sqrt2,\sqrt3)$, of degrees 2, 2, 3 and 4. Number fields are the setting of [integers](#integers), [trace](#trace) and [places](#places).

:::check
What is the norm $N(5+2\sqrt2)$ from $\mathbb{Q}(\sqrt2)$ to $\mathbb{Q}$?
Use $N(a+b\sqrt2)=a^2-2b^2$.
$N=25-2\cdot4=25-8=17$.
17

:::exercise
Let $\theta=\sqrt[3]2$ and use the basis $1,\theta,\theta^2$ of $\mathbb{Q}(\theta)$. Write the matrix of $m_\theta$ and compute $\operatorname{Tr}(\theta)$ and $N(\theta)$.
Compute $\theta\cdot1$, $\theta\cdot\theta$ and $\theta\cdot\theta^2=\theta^3=2$ in coordinates.
The images are $\theta=(0,1,0)$, $\theta^2=(0,0,1)$ and $2=(2,0,0)$, so $M_\theta=\begin{bmatrix}0&0&2\\1&0&0\\0&1&0\end{bmatrix}$. The trace is $0+0+0=0$. Expanding along the first row, $\det M_\theta=2\cdot(1\cdot1-0\cdot0)=2$, so $N(\theta)=2$.

:::exercise
Show that $\sqrt2\notin\mathbb{Q}(\sqrt[3]2)$.
If it were, consider $\mathbb{Q}\subseteq\mathbb{Q}(\sqrt2)\subseteq\mathbb{Q}(\sqrt[3]2)$.
If $\sqrt2\in\mathbb{Q}(\sqrt[3]2)$, then $\mathbb{Q}(\sqrt2)\subseteq\mathbb{Q}(\sqrt[3]2)$, since the right side is a field containing $\mathbb{Q}$ and $\sqrt2$. The tower law gives $[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}]=[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}(\sqrt2)]\cdot[\mathbb{Q}(\sqrt2):\mathbb{Q}]$, that is, $3=[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}(\sqrt2)]\cdot2$. But $2$ does not divide $3$, a contradiction.

### Summary

- An extension $K\supseteq F$ is a vector space over $F$; its dimension is the degree $[K:F]$.
- An algebraic element has a unique monic irreducible minimal polynomial, and $[F(\alpha):F]$ equals its degree.
- Tower law: $[L:F]=[L:K][K:F]$, with products of basis elements as a basis; for example $[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}]=4$.
- Multiplication by $\alpha$ is a linear map; its trace and determinant are the trace and norm of $\alpha$, and the norm is multiplicative.
- A number field is a finite extension of $\mathbb{Q}$.

The next lecture, [modules](#modules), keeps the linear algebra but replaces the field of scalars by the integers.

## Modules over Z and the Smith normal form | modules | Môđun trên Z và dạng chuẩn Smith | Established

A module is a vector space whose scalars come from a ring instead of a field. This lecture works with the ring $\mathbb{Z}$, so it combines the abelian groups of [groups](#groups) and the ideals of [rings](#rings) with the elimination of [Solving systems by elimination](#elimination). Over $\mathbb{Z}$ we may not divide by $2$, and elimination ends in the Smith normal form, which describes every quotient $\mathbb{Z}^m/A\mathbb{Z}^n$ and the rank of $A$ modulo every prime at once.

### Abelian groups as Z-modules

:::definition Module
Let $R$ be a commutative ring with $1$. An **$R$-module** is an abelian group $(M,+)$ with a scalar multiplication $R\times M\to M$, $(r,m)\mapsto rm$, such that for all $r,s\in R$ and $m,n\in M$: $r(m+n)=rm+rn$, $(r+s)m=rm+sm$, $(rs)m=r(sm)$ and $1m=m$. A **submodule** is a subgroup $N\subseteq M$ with $rN\subseteq N$ for all $r\in R$.

A module over a field is exactly a vector space. Over $\mathbb{Z}$ there is nothing to choose: in any abelian group, $3m$ must equal $m+m+m$, and $(-3)m=-(m+m+m)$. So every abelian group is a $\mathbb{Z}$-module in exactly one way, and a submodule is the same as a subgroup.

Examples of $\mathbb{Z}$-modules:

- $\mathbb{Z}^n$, column vectors with integer entries.
- $\mathbb{Z}/n\mathbb{Z}$, the residues modulo $n$ under addition.
- Direct sums such as $\mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/4\mathbb{Z}$, pairs $(a,b)$ added coordinatewise.

:::warning Torsion
In $\mathbb{Z}/2\mathbb{Z}$ we have $2\cdot1=0$ with $2\neq0$ and $1\neq0$. In a vector space $cv=0$ with $c\neq0$ forces $v=0$. So $\mathbb{Z}/2\mathbb{Z}$ has no basis over $\mathbb{Z}$, and a module need not look like $R^n$. An element $m$ with $cm=0$ for some nonzero $c\in\mathbb{Z}$ is called a **torsion** element.

A submodule of $\mathbb{Z}$ is a subgroup closed under multiplication by integers, which is the same as an ideal of the ring $\mathbb{Z}$. By [rings](#rings), every ideal of $\mathbb{Z}$ is principal, so the submodules of $\mathbb{Z}$ are exactly the sets $n\mathbb{Z}=\{nk:k\in\mathbb{Z}\}$ with $n\ge0$.

### Lattices and integer changes of basis

Let $A$ be an $m\times n$ integer matrix. Its columns generate the submodule $A\mathbb{Z}^n=\{Ax:x\in\mathbb{Z}^n\}$ of $\mathbb{Z}^m$, the set of integer combinations of the columns. When the columns are independent over $\mathbb{Q}$, such a submodule is called a **lattice**. We want to understand the quotient group $\mathbb{Z}^m/A\mathbb{Z}^n$, called the **cokernel** of $A$.

:::definition The group GL_n(Z)
$GL_n(\mathbb{Z})$ is the group of $n\times n$ integer matrices $U$ that have an inverse with integer entries.

:::note Notation
- $M_n(\mathbb{Z})$ is the set of $n\times n$ matrices with integer entries.
- The **gcd** (greatest common divisor) of some integers is the largest positive integer dividing all of them.
- The label over an arrow records an operation. $R_2-3R_1$ replaces row $2$ by row $2$ minus $3$ times row $1$. $C_2-2C_1$ does the same with columns. $R_2\leftrightarrow R_3$ swaps rows $2$ and $3$.
- $\bigoplus_iM_i$ is the direct sum $M_1\oplus M_2\oplus\cdots$ of all the $M_i$.

A matrix $U\in M_n(\mathbb{Z})$ lies in $GL_n(\mathbb{Z})$ exactly when $\det U=\pm1$. If $UU^{-1}=I$ with both integral, then $\det U\cdot\det U^{-1}=1$ with both integers, so $\det U=\pm1$. Conversely, the adjugate formula $U^{-1}=(\det U)^{-1}\operatorname{adj}U$ has integer entries when $\det U=\pm1$, because the entries of $\operatorname{adj}U$ are signed $(n-1)\times(n-1)$ minors of $U$, as in [minors](#minors). For example

$$U=\begin{bmatrix}2&1\\1&1\end{bmatrix},\quad\det U=1,\quad U^{-1}=\begin{bmatrix}1&-1\\-1&2\end{bmatrix}.$$

The **integer elementary operations** on rows are: swap two rows; add an integer multiple of one row to another; multiply a row by $-1$. Each is multiplication on the left by a matrix in $GL_m(\mathbb{Z})$, and the same operations on columns are multiplication on the right by a matrix in $GL_n(\mathbb{Z})$. Dividing a row by $2$ is not allowed, because $\operatorname{diag}(\tfrac12,1)$ is not integral.

Column operations replace the generators of $A\mathbb{Z}^n$ by other generators of the same submodule. Row operations change the basis of $\mathbb{Z}^m$. Neither changes the cokernel up to isomorphism: if $U\in GL_m(\mathbb{Z})$ and $V\in GL_n(\mathbb{Z})$, then $x\mapsto Ux$ induces an isomorphism $\mathbb{Z}^m/A\mathbb{Z}^n\cong\mathbb{Z}^m/(UAV)\mathbb{Z}^n$.

### The Smith normal form

:::theorem Smith normal form
For every $m\times n$ integer matrix $A$ there are $U\in GL_m(\mathbb{Z})$ and $V\in GL_n(\mathbb{Z})$ such that $UAV$ is zero except for the diagonal entries $d_1,\dots,d_r>0$ in its first $r$ positions, and $d_1\mid d_2\mid\dots\mid d_r$. The numbers $r$ and $d_1,\dots,d_r$, called the **invariant factors**, are uniquely determined by $A$. Moreover, $d_1d_2\cdots d_k$ equals the gcd of all $k\times k$ minors of $A$ for $k\le r$, and all minors of size larger than $r$ are zero.

We state this without proof; see D. S. Dummit and R. M. Foote, *Abstract Algebra*, Chapter 12. Existence follows from an algorithm. Move an entry of least nonzero absolute value to the top left corner. Use division with remainder to subtract integer multiples of the first row and first column from the others; any nonzero remainder is smaller than the corner, so move it to the corner and repeat. The corner shrinks each time, so this stops with the first row and column zero except the corner. If the corner does not divide some other entry, add that entry's row to the first row and repeat. Then continue with the smaller matrix that remains.

:::example A 2×2 matrix
Let $A=\begin{bmatrix}2&4\\6&8\end{bmatrix}$. The corner $2$ divides every entry.

$$\begin{bmatrix}2&4\\6&8\end{bmatrix}\xrightarrow{R_2-3R_1}\begin{bmatrix}2&4\\0&-4\end{bmatrix}\xrightarrow{C_2-2C_1}\begin{bmatrix}2&0\\0&-4\end{bmatrix}\xrightarrow{-R_2}\begin{bmatrix}2&0\\0&4\end{bmatrix}.$$

So $d_1=2$ and $d_2=4$. Minor check: the gcd of the entries $2,4,6,8$ is $2=d_1$, and the only $2\times2$ minor is $16-24=-8$, so $d_1d_2=8$.

:::example A 3×3 matrix
Let

$$A=\begin{bmatrix}2&4&4\\-6&6&12\\10&-4&-16\end{bmatrix}.$$

Clear the first column with $R_2+3R_1$ and $R_3-5R_1$, then the first row with $C_2-2C_1$ and $C_3-2C_1$:

$$A\to\begin{bmatrix}2&4&4\\0&18&24\\0&-24&-36\end{bmatrix}\to\begin{bmatrix}2&0&0\\0&18&24\\0&-24&-36\end{bmatrix}.$$

Now work on the lower right block, writing $R_2,R_3$ and $C_2,C_3$ for the rows and columns of $A$:

$$\begin{bmatrix}18&24\\-24&-36\end{bmatrix}\xrightarrow{R_3+R_2}\begin{bmatrix}18&24\\-6&-12\end{bmatrix}\xrightarrow{R_2\leftrightarrow R_3,\ -R_2}\begin{bmatrix}6&12\\18&24\end{bmatrix}\xrightarrow{R_3-3R_2}\begin{bmatrix}6&12\\0&-12\end{bmatrix}\xrightarrow{C_3-2C_2,\ -R_3}\begin{bmatrix}6&0\\0&12\end{bmatrix}.$$

So the Smith normal form is $\operatorname{diag}(2,6,12)$, and $2\mid6\mid12$. Check with minors: the gcd of the nine entries is $2=d_1$. The nine $2\times2$ minors are $36,48,24,-48,-72,-48,-36,-24,-48$, with gcd $12=d_1d_2$. Expanding along the first row,

$$\det A=2(-96+48)-4(96-120)+4(24-60)=-96+96-144=-144,$$

and $d_1d_2d_3=2\cdot6\cdot12=144$.

```python
from itertools import combinations
from math import gcd

def det(M):
    # Laplace expansion along the first row (fine for small matrices)
    if len(M) == 1:
        return M[0][0]
    return sum((-1) ** j * M[0][j] * det([row[:j] + row[j + 1:] for row in M[1:]])
               for j in range(len(M)))

def invariant_factors(A):
    # d_k = (gcd of k x k minors) / (gcd of (k-1) x (k-1) minors)
    m, n = len(A), len(A[0])
    factors, prev = [], 1
    for k in range(1, min(m, n) + 1):
        g = 0
        for rows in combinations(range(m), k):
            for cols in combinations(range(n), k):
                g = gcd(g, det([[A[i][j] for j in cols] for i in rows]))
        if g == 0:
            break
        factors.append(g // prev)
        prev = g
    return factors

print(invariant_factors([[2, 4], [6, 8]]))      # [2, 4]
A = [[2, 4, 4], [-6, 6, 12], [10, -4, -16]]
d = invariant_factors(A)
print(d)                                        # [2, 6, 12]
for p in (2, 3, 5):
    print(p, sum(1 for x in d if x % p != 0))   # rank of A modulo p: 0, 1, 3
```

### The structure of the cokernel

:::theorem Cokernel of an integer matrix
If $A$ is $m\times n$ with invariant factors $d_1,\dots,d_r$, then

$$\mathbb{Z}^m/A\mathbb{Z}^n\cong\mathbb{Z}/d_1\mathbb{Z}\oplus\dots\oplus\mathbb{Z}/d_r\mathbb{Z}\oplus\mathbb{Z}^{m-r}.$$

:::proof
By the previous section the cokernel of $A$ is isomorphic to the cokernel of $D=UAV$. The submodule $D\mathbb{Z}^n$ consists of the vectors whose $i$-th coordinate is a multiple of $d_i$ for $i\le r$ and whose other coordinates are $0$. The quotient therefore splits coordinate by coordinate into $\mathbb{Z}/d_i\mathbb{Z}$ for $i\le r$ and $\mathbb{Z}$ for $i>r$.

For $A=\begin{bmatrix}2&4\\6&8\end{bmatrix}$ the cokernel is $\mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/4\mathbb{Z}$, a group of order $8=\lvert\det A\rvert$. For the $3\times3$ example it is $\mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/6\mathbb{Z}\oplus\mathbb{Z}/12\mathbb{Z}$, of order $144$. Factors with $d_i=1$ contribute nothing, since $\mathbb{Z}/1\mathbb{Z}=0$.

:::theorem Finitely generated abelian groups
Every abelian group generated by finitely many elements is isomorphic to $\mathbb{Z}^s\oplus\mathbb{Z}/d_1\mathbb{Z}\oplus\dots\oplus\mathbb{Z}/d_k\mathbb{Z}$ with $s\ge0$, $d_i>1$ and $d_1\mid\dots\mid d_k$, and these numbers are unique.

We state this without proof; see Dummit–Foote, Section 12.1. The idea: if $M$ is generated by $m$ elements, then $M\cong\mathbb{Z}^m/N$ for a submodule $N$, and $N$ is generated by finitely many vectors, the columns of an integer matrix. The rational points of an elliptic curve form such a group, by the theorem in [mordell](#mordell).

### Rank modulo $p$

The same integer matrix has a rank over $\mathbb{Q}$ and a rank over each $\mathbb{F}_p$ from [fields](#fields), obtained by reducing every entry modulo $p$. The invariant factors give all of them.

:::theorem Rank over Q and over F_p
Let $A$ have invariant factors $d_1,\dots,d_r$. Then $\operatorname{rank}_{\mathbb{Q}}A=r$, and the rank of $A$ modulo $p$ equals the number of $d_i$ not divisible by $p$.

:::proof
Since $\det U=\pm1$ and $\det V=\pm1$, the matrices $U$ and $V$ are invertible over $\mathbb{Q}$, and their reductions are invertible over $\mathbb{F}_p$ because $\pm1\not\equiv0\pmod p$. Multiplying by invertible matrices does not change rank ([rank](#rank)), so $A$ and $D=UAV$ have the same rank over $\mathbb{Q}$ and over $\mathbb{F}_p$. The diagonal matrix $D$ has $r$ nonzero entries over $\mathbb{Q}$, and modulo $p$ its nonzero entries are the $d_i$ with $p\nmid d_i$.

:::example Ranks of the 3×3 example
With invariant factors $2,6,12$:

| prime $p$ | $d_i$ not divisible by $p$ | rank of $A$ modulo $p$ |
|---|---|---|
| $2$ | none | $0$ |
| $3$ | $2$ | $1$ |
| $5$ | $2,6,12$ | $3$ |

Direct check at $p=3$: modulo $3$ the rows are $(2,1,1)$, $(0,0,0)$ and $(1,2,2)$, and $(1,2,2)=2\cdot(2,1,1)$ modulo $3$, so the rank is $1$. At $p=2$ every entry of $A$ is even. At $p=5$, $\det A=-144\equiv1\pmod5$ is nonzero.

The matrix $\begin{bmatrix}1&1\\1&-1\end{bmatrix}$ from [fields](#fields) has gcd of entries $1$ and determinant $-2$, so its invariant factors are $1,2$: rank 2 over $\mathbb{Q}$ and rank 1 over $\mathbb{F}_2$. In general the rank drops modulo $p$ exactly at the primes dividing $d_r$. The exponents of $p$ in the $d_i$ refine this count; [padicmatrix](#padicmatrix) studies them with $p$-adic numbers, and the divisibility argument of [lower](#lower) is a statement of this kind for $p=2$.

:::check
What is the rank modulo $3$ of $A=\begin{bmatrix}2&4&4\\-6&6&12\\10&-4&-16\end{bmatrix}$?
Count the invariant factors $2,6,12$ that are not divisible by $3$.
Only $d_1=2$ is not divisible by $3$, so the rank modulo $3$ is $1$.
1

:::exercise
Find the Smith normal form of $\operatorname{diag}(2,4,6)$, and describe its cokernel.
The matrix is diagonal, but $4$ does not divide $6$. Use minors, then confirm with operations on the lower right block.
The gcd of the entries is $2$, so $d_1=2$. The nonzero $2\times2$ minors are $8,12,24$, with gcd $4$, so $d_2=4/2=2$. The determinant is $48$, so $d_3=48/4=12$. With operations on $\begin{bmatrix}4&0\\0&6\end{bmatrix}$: add row 2 to row 1 to get $\begin{bmatrix}4&6\\0&6\end{bmatrix}$; subtract column 1 from column 2 to get $\begin{bmatrix}4&2\\0&6\end{bmatrix}$; swap the columns to get $\begin{bmatrix}2&4\\6&0\end{bmatrix}$; subtract twice column 1 from column 2 to get $\begin{bmatrix}2&0\\6&-12\end{bmatrix}$; subtract three times row 1 from row 2 and negate row 2 to get $\operatorname{diag}(2,12)$. So the Smith normal form is $\operatorname{diag}(2,2,12)$ and $\mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/4\mathbb{Z}\oplus\mathbb{Z}/6\mathbb{Z}\cong\mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/12\mathbb{Z}$, a group of order $48$.

:::exercise
Find the invariant factors of $B=\begin{bmatrix}3&6\\6&9\end{bmatrix}$, the cokernel $\mathbb{Z}^2/B\mathbb{Z}^2$, and the rank of $B$ modulo $2$ and modulo $3$.
Use the gcd of the entries and the determinant.
The gcd of $3,6,6,9$ is $3$, so $d_1=3$. The determinant is $27-36=-9$, so $d_1d_2=9$ and $d_2=3$. Operations confirm it: $R_2-2R_1$ gives $\begin{bmatrix}3&6\\0&-3\end{bmatrix}$, $C_2-2C_1$ gives $\begin{bmatrix}3&0\\0&-3\end{bmatrix}$, and $-R_2$ gives $\operatorname{diag}(3,3)$. The cokernel is $\mathbb{Z}/3\mathbb{Z}\oplus\mathbb{Z}/3\mathbb{Z}$. Neither factor is divisible by $2$, so the rank modulo $2$ is $2$; both are divisible by $3$, so the rank modulo $3$ is $0$, and indeed every entry of $B$ is a multiple of $3$.

### Summary

- Abelian groups are the same as $\mathbb{Z}$-modules; unlike vector spaces they can have torsion, and the submodules of $\mathbb{Z}$ are the $n\mathbb{Z}$.
- Integer row and column operations are multiplication by matrices in $GL_n(\mathbb{Z})$, the integer matrices of determinant $\pm1$.
- Smith normal form: $UAV=\operatorname{diag}(d_1,\dots,d_r,0,\dots)$ with $d_1\mid\dots\mid d_r$, and $d_1\cdots d_k$ is the gcd of the $k\times k$ minors.
- The cokernel is $\mathbb{Z}^m/A\mathbb{Z}^n\cong\bigoplus_i\mathbb{Z}/d_i\mathbb{Z}\oplus\mathbb{Z}^{m-r}$.
- The rank of $A$ over $\mathbb{F}_p$ is the number of $d_i$ not divisible by $p$.

The last two lectures of this stage return to residues modulo a prime $p$. [Quadratic residues](#quadres) combines the field $\mathbb{F}_p$ with the polynomial facts of this stage.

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

The next stage fixes one prime and measures the size of a number by how often that prime divides it. It starts with [valuations](#valuation).
