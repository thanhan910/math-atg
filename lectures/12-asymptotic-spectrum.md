# 12. The asymptotic spectrum | From semiring operations to Strassen duality

## Tensors as a semiring | semiring | Nửa vành tensor | Established

The distinction between [ordinary and direct sums](#spectral) matters even for scalars. Two copies of $1$ added in the same coordinate give $2$. In separate blocks they give a diagonal of size two. Only the second operation keeps the two choices distinguishable.

:::definition Commutative semiring
Addition and multiplication are associative and commutative, with identities $0,1$. Multiplication distributes over addition and multiplying by $0$ gives $0$. Additive inverses are optional. The nonnegative integers are an example.

### What counts as the same tensor?

Fix the field and a fixed list of at least two sites. Identify tensors that restrict to one another by [local linear maps](#restriction). This removes differences of basis and padding by zero coordinates. Write $[T]$ for a class. Use direct sum for addition and sitewise tensor product for multiplication. The zero tensor gives zero. A nonzero simple tensor gives one.

:::proof Why the operations descend to classes
Given local maps in the two factors, take their block direct sums or their tensor products at each site. This preserves restriction in either direction. Permuting local coordinates proves commutativity and associativity up to equivalence. Distributivity uses the local identification
$$U\otimes(V\oplus W)\cong(U\otimes V)\oplus(U\otimes W).$$

For the shared diagonal $D_r$ on all sites we therefore have $D_r\oplus D_s\cong D_{r+s}$ and $D_r\otimes D_s\cong D_{rs}$. Tag a choice by its block in the first identity and by a pair in the second.

### Two sites: the semiring is the natural numbers

:::theorem
For tensors on two sites the class $[T]$ is determined by the rank of the matrix $T$. The map $[T]\mapsto\operatorname{rank}T$ turns direct sums into sums and tensor products into products.

:::proof
Suppose $T$ has rank $r$. Gaussian elimination on rows and on columns consists of local maps, one site at a time. It turns $T$ into the diagonal $D_r$ with some zero rows and columns, and the steps can be undone. Hence $[T]=[D_r]$. The two arithmetic rules are the identities $D_r\oplus D_s\cong D_{r+s}$ and $D_r\otimes D_s\cong D_{rs}$.

A matrix therefore has a single measure of size. Any reasonable test on two sites returns the rank again.

### Three sites: more than one size

With three sites the classes are no longer numbers. Let $E_{12}$ be one binary wire between sites $1$ and $2$, with a fixed vector at site $3$, and define $E_{23}$ in the same way. Separating one site at a time gives these ranks.

| Tensor | Site $1$ alone | Site $2$ alone | Site $3$ alone |
|---|---|---|---|
| $E_{12}$ | $2$ | $2$ | $1$ |
| $E_{23}$ | $1$ | $2$ | $2$ |
| $D_2$ | $2$ | $2$ | $2$ |
| $W$ | $2$ | $2$ | $2$ |

Restriction cannot raise any column. Neither of the two wires restricts to the other, so their classes are **incomparable**. The last two rows agree in every column, yet $W$ has [tensor rank $3$](#cprank) and $D_2$ has rank $2$. The classes $[W]$ and $[D_2]$ are different although no cut can tell them apart.

This is the reason for the next lecture. When one number is not enough, we collect all the numerical tests that respect the two operations and the order.

:::check
What is the diagonal size of $D_2\otimes(D_3\oplus D_4)$?
Use the arithmetic of choices.
$2(3+4)=14$.
14

:::exercise
Why is ordinary entrywise addition ill-defined on these classes over the reals?
Replace one copy of $T$ by $-T$.
For nonzero $T$, negating one site is invertible. Yet $T+T=2T$ is nonzero and $T+(-T)=0$. Equivalent inputs gave inequivalent outputs.

:::exercise
Let $E_{13}$ be a binary wire between sites $1$ and $3$. Find the three single-site ranks of $E_{12}\otimes E_{23}\otimes E_{13}$, and name a familiar tensor with the same ranks.
Each site is the end of two wires.
Every site holds two binary labels that cross its cut, so all three ranks are $4$. This product is the tensor of $2$ by $2$ matrix multiplication. The diagonal $D_4$ has the same three ranks.

## Strassen duality and asymptotic rank | duality | Đối ngẫu Strassen và hạng tiệm cận | Established

A [spectral point](#spectral) turns direct sums and products into arithmetic while respecting restriction. How much can all such tests tell us together?

:::definition Asymptotic rank
For a nonzero tensor $T$ set
$$\widetilde R(T)=\lim_{n\to\infty}R(T^{\otimes n})^{1/n}.$$
Multiplying decompositions shows $R(T^{\otimes(m+n)})\le R(T^{\otimes m})R(T^{\otimes n})$. Thus the logarithms are subadditive.

To see convergence write $n=km+r$ with $0\le r<m$. If $a_n$ is the log rank and $a_0=0$, then $a_n/n\le(ka_m+a_r)/n$. For fixed $m$ the remainder stays bounded. The upper limit is at most every $a_m/m$, while the lower limit is at least their infimum. Compare the reversed inequalities for [subrank](#subrank).

### What follows just from the axioms?

Apply a spectral point $\varphi$ to the two restrictions defining rank and subrank for $n$ copies. Because $\varphi(D_r)=r$,

$$Q(T^{\otimes n})\le\varphi(T)^n\le R(T^{\otimes n}).$$

Take roots and limits. Every spectral value lies between the two asymptotic quantities. This argument does not produce a point at either endpoint.

:::theorem Strassen duality for tensors, quoted
For the full [tensor semiring](#semiring) with restriction over a fixed field and fixed order at least two, let $X$ denote its asymptotic spectrum. Then
$$\widetilde Q(T)=\min_{\varphi\in X}\varphi(T),\qquad \widetilde R(T)=\max_{\varphi\in X}\varphi(T).$$
For the existence argument see [Wigderson and Zuiddam, Theorem 4.1](https://www.math.ias.edu/~avi/PUBLICATIONS/Wigderson_Zuiddam_Final_2025.pdf). The geometric systems in ATG have extra requirements across placements.

### Values for four tensors

The table uses three sites and tensor powers grouped site by site.

| Tensor | Asymptotic subrank | Asymptotic rank |
|---|---|---|
| $D_r$ | $r$ | $r$ |
| One binary wire | $1$ | $2$ |
| $W$ | less than $2$ | $2$ |
| $\mathrm{MM}_2$ | $4$ | $2^\omega$ |

- For $D_r$ both sides of the inequality above equal $r^n$, so every spectral point gives $r$.
- For a wire between sites $1$ and $2$, the cut around site $3$ has rank $1$, so no diagonal of size $2$ can appear. The cut around site $1$ has rank $2$, which gives the other end.
- The entries for $W$ are proved in the [next lecture](#interpolation) and in the lecture on [entropy and $W$](#w-entropy).
- For $\mathrm{MM}_2$ the first value is Strassen's theorem. The number $\omega$ is the [exponent of matrix multiplication](#omega), and its value is not settled in the reviewed literature.

### Using a spectral point as an obstruction

:::definition Asymptotic restriction
Write $S\lesssim T$ if $S^{\otimes n}\le T^{\otimes(n+c_n)}$ for all $n$, with integers $c_n\ge0$ such that $c_n/n\to0$. In words, many copies of $T$ produce almost as many copies of $S$.

If $S\lesssim T$ then a spectral point gives $\varphi(S)^n\le\varphi(T)^{n+c_n}$. Taking $n$th roots leaves $\varphi(S)\le\varphi(T)$. So **one** spectral point with $\varphi(S)>\varphi(T)$ proves that the conversion is impossible, even with many copies and a small loss.

The general form of duality says that there are no other obstructions: if $\varphi(S)\le\varphi(T)$ for every spectral point, then $S\lesssim T$. The theorem above is the case where one of the two tensors is a diagonal. The difficulty is practical. We know few spectral points explicitly, and "every" includes the ones we cannot write down.

:::example One bit for a wire
Can many copies of $W$ produce the same number of copies of $D_2$? Each flattening rank is a spectral point and gives $2$ for both tensors, so flattenings allow it. The [entropy bound](#w-entropy) shows that the asymptotic subrank of $W$ is below $2$. By duality some spectral point takes a value below $2$ on $W$, and it forbids the conversion.

:::check
A flattening of $T$ has rank $6$. What lower bound on asymptotic rank follows from this test?
Flattening rank is multiplicative.
The rank on $n$ copies is at least $6^n$, giving $6$.
6

:::exercise
For $T=e_0\otimes I_3$ on three sites, determine both endpoints.
Separate each site in turn.
The first cut has rank $1$ and the second has rank $3$. One entry gives subrank at least one, and three simple terms suffice. Both bounds persist under powers, giving endpoints $1,3$.

## From a limit to an exact decomposition of W powers | interpolation | Từ giới hạn đến phân rã chính xác các lũy thừa của W | Elementary proof

The [W tensor](#cprank) needs three simple terms over the reals. The [border rank calculation](#border) approximates it with two. Can we use that approximation to compute many copies **exactly**?

### A polynomial with a missing value

Write $e_{ijk}=e_i\otimes e_j\otimes e_k$, $W=e_{100}+e_{010}+e_{001}$ and $U=e_{110}+e_{101}+e_{011}$. Expanding the numerator for $t\ne0$ gives

$$P(t)=\frac{(e_0+te_1)^{\otimes3}-e_{000}}{t}=W+tU+t^2e_{111}.$$

The right side defines $P(0)=W$. For each nonzero input the left side gives rank at most two. Recover the constant term by combining evaluations. For instance, $3P(1)-3P(2)+P(3)=W$ because the weights sum to one and cancel both powers of the variable. This uses up to six terms for a single copy.

### One variable for all copies

:::theorem
Grouping corresponding sites, $2^n\le R(W^{\otimes n})\le(2n+1)2^n$. Consequently $\widetilde R(W)=2$.

:::proof
Each entry of $A(t)=P(t)^{\otimes n}$ is a polynomial of degree at most $2n$. For each integer $j$ from one to $2n+1$, set

$$L_j(t)=\prod_{1\le k\le 2n+1,\ k\ne j}\frac{t-k}{j-k}.$$

This polynomial is one at $j$ and zero at every other sample. Hence $A(t)=\sum_j L_j(t)A(j)$ entry by entry. The difference has degree at most $2n$ and at least $2n+1$ distinct roots. Setting $t=0$ recovers the desired tensor. Each sample expands into at most $2^n$ simple terms. Absorb its scalar weight into the first site and add the decompositions.

For the lower bound, the first flattening of $W$ has two independent rows. Taking its matrix tensor power gives rank $2^n$. Taking roots in both bounds proves the [asymptotic rank](#duality) assertion since $(2n+1)^{1/n}\to1$.

For the general interpolation method see [Christandl, Jensen and Zuiddam](https://arxiv.org/abs/1705.09379). Here all evaluations are exact. The argument gives no control of the sizes of intermediate coefficients.

### Check the weights for one copy

The combination $3P(1)-3P(2)+P(3)$ uses the values $1,2,3$ of $t$. Collect the coefficient of each tensor separately.

| Tensor | Coefficient in $P(t)$ | Total |
|---|---|---|
| $W$ | $1$ | $3-3+1=1$ |
| $U$ | $t$ | $3\cdot1-3\cdot2+3=0$ |
| $e_{111}$ | $t^2$ | $3\cdot1-3\cdot4+9=0$ |

For one copy this is worse than the direct formula with three terms. The gain appears only with many copies.

### When does interpolation win?

| Copies $n$ | $(2n+1)2^n$ | $3^n$ |
|---|---|---|
| $1$ | $6$ | $3$ |
| $3$ | $56$ | $27$ |
| $5$ | $352$ | $243$ |
| $6$ | $832$ | $729$ |
| $7$ | $1920$ | $2187$ |
| $10$ | $21504$ | $59049$ |

The first improvement comes at seven copies. After that the polynomial factor $2n+1$ matters less and less, and only the base $2$ survives in the limit.

### The same argument for any border rank

:::theorem Approximation becomes exact in the limit
Let $P(t)=T+tQ_1+\cdots+t^dQ_d$ with fixed real tensors $Q_1,\ldots,Q_d$, and suppose $P(t)$ has rank at most $r$ for every $t\ne0$. Then $R(T^{\otimes n})\le(dn+1)r^n$ and $\widetilde R(T)\le r$.

:::proof
The entries of $P(t)^{\otimes n}$ are polynomials of degree at most $dn$, and the constant term is $T^{\otimes n}$. Interpolate from $dn+1$ nonzero points. Each value has rank at most $r^n$. Finally $(dn+1)^{1/n}\to1$.

For $W$ we have $d=2$ and $r=2$. This explains why [border rank](#border) is the right quantity for fast algorithms. An approximation of polynomial type costs only a polynomial factor, and a polynomial factor disappears in the exponent.

:::warning
The theorem controls the number of terms and nothing else. The interpolation weights grow quickly with $n$, so the coefficients of the exact formula can be very large. In arithmetic tensor geometry the size and the denominators of the coefficients are part of the model, and they need their own bounds.

:::check
How many nonzero sample points does this proof use for seven copies?
Count one more than the degree bound.
We need $2\cdot7+1=15$ samples.
15

:::exercise
Show that the rank of seven copies is strictly below the product of the seven individual ranks. Why is one shared variable useful?
Compare the interpolation bound with $3^7$.
The upper bound is $15\cdot128=1920<2187$. Separate interpolation in seven variables would use $3^7$ sample tuples. Setting every variable equal still preserves the constant term because all powers are nonnegative.

## Error-free codes and the spectrum of graphs | capacity | Mã không lỗi và phổ của đồ thị | Elementary proof

The method of the last three lectures is not only about tensors. Any commutative semiring with a suitable order has an asymptotic spectrum. Graphs give a second example. The question comes from communication, and one case can be solved completely with vectors.

### A channel that confuses symbols

A sender transmits one of five symbols $0,1,2,3,4$. The receiver may confuse two symbols that are neighbors on a pentagon, for instance $0$ with $1$ or $0$ with $4$. We want a set of messages that is never confused.

:::definition Confusability graph and independence number
The **confusability graph** $G$ has the symbols as vertices and an edge between two different symbols that can be confused. The **independence number** $\alpha(G)$ is the largest size of a set of vertices with no edge between any two of them.

:::note Notation
For a graph $G$, the vertices of $G^n$ are the words of length $n$ in the symbols of $G$. Two different words are joined if in every position their symbols are equal or joined in $G$. So two words are safe to use together when at least **one** position separates them.

On the pentagon $\alpha(G)=2$. With words of length two, repeating a safe pair gives $4$ messages. We can do better.

:::example Five words of length two
Take the words $(i,2i)$ with $i=0,\ldots,4$ and arithmetic modulo $5$, that is $00,12,24,31,43$. Two of them differ by $(d,2d)$ with $d\ne0$. If $d=\pm1$, the second difference is $\pm2$, which is not an edge of the pentagon. If $d=\pm2$, the first difference already separates the words. Hence $\alpha(G^2)\ge5$, although $\alpha(G)^2=4$.

:::definition Shannon capacity
$$\Theta(G)=\lim_{n\to\infty}\alpha(G^n)^{1/n}.$$
The limit exists by the same argument as for [asymptotic rank](#duality), with the inequalities reversed.

The five words give $\Theta(G)\ge\sqrt5\approx2.236$ for the pentagon.

### An upper bound from five vectors

Attach to each vertex $k$ of the pentagon a unit vector in $\mathbb R^3$,

$$u_k=\left(\cos\theta,\ \sin\theta\cos\frac{2\pi k}5,\ \sin\theta\sin\frac{2\pi k}5\right),\qquad c=(1,0,0).$$

The vectors look like the ribs of an umbrella with handle $c$. Open the umbrella until $u_0\cdot u_2=0$. This means $\cos^2\theta=C\sin^2\theta$ with $C=-\cos\frac{4\pi}5=\frac{1+\sqrt5}4$, so

$$(c\cdot u_k)^2=\cos^2\theta=\frac C{1+C}=\frac{1+\sqrt5}{5+\sqrt5}=\frac1{\sqrt5}.$$

By symmetry $u_j\cdot u_k=0$ whenever $j$ and $k$ are different and not joined.

:::theorem Lovász
The Shannon capacity of the pentagon is $\sqrt5$.

:::proof
To a word $x=x_1\ldots x_n$ attach the tensor product $u_x=u_{x_1}\otimes\cdots\otimes u_{x_n}$, and use the handle $c^{\otimes n}$. Inner products of tensor products multiply position by position. If two words are safe together, some position has different symbols that are not joined, so one factor is zero and $u_x\cdot u_y=0$.

A set of safe words therefore gives orthonormal vectors. The squared lengths of the projections of the unit vector $c^{\otimes n}$ onto them add up to at most $1$. Each of these squares equals $(1/\sqrt5)^n$. Hence $\alpha(G^n)\le(\sqrt5)^n$. Together with the five words of length two this gives $\Theta(G)=\sqrt5$.

### The dictionary

| Tensors | Graphs |
|---|---|
| Direct sum | Disjoint union |
| Tensor product | Words, one position per factor |
| Diagonal $D_r$ | $r$ vertices without edges |
| Subrank | Independence number |
| Asymptotic subrank | Shannon capacity |
| Spectral point | For example the Lovász number |

The proof above has the same shape as a proof with a spectral point. It uses a number that multiplies under products, does not decrease under the order, and equals $r$ on $r$ separate vertices. [Zuiddam's theorem](https://arxiv.org/abs/1807.00169) is the graph version of [Strassen duality](#duality): the Shannon capacity equals the minimum over all spectral points of graphs.

:::check
What lower bound does the construction of five words give for $\alpha(G^4)$ on the pentagon?
Put two words of length two next to each other.
Independent choices give $5\cdot5=25$ safe words of length four. The upper bound is $(\sqrt5)^4=25$ as well.
25

:::exercise
Find the Shannon capacity of a cycle with four vertices.
Two opposite vertices are safe. Cover the cycle by two edges for the upper bound.
Two opposite vertices give $\alpha(G)=2$, so the capacity is at least $2$. Split the vertices into two joined pairs. In each position a word chooses one of the two pairs, which gives $2^n$ classes. Two words in the same class are always confused. Hence $\alpha(G^n)\le2^n$ and the capacity is $2$.

:::exercise
Why does the proof fail if we use the vectors only to bound $\alpha(G)$ and round down?
Compare $\sqrt5$ with an integer.
For one symbol the bound $\alpha(G)\le\sqrt5$ gives $\alpha(G)\le2$ after rounding. Using $2^n$ for words of length $n$ would be wrong, because $\alpha(G^2)=5>4$. The number that multiplies is $\sqrt5$, not its integer part.
