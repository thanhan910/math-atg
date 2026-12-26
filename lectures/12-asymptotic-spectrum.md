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

:::check
What is the diagonal size of $D_2\otimes(D_3\oplus D_4)$?
Use the arithmetic of choices.
$2(3+4)=14$.
14

:::exercise
Why is ordinary entrywise addition ill-defined on these classes over the reals?
Replace one copy of $T$ by $-T$.
For nonzero $T$, negating one site is invertible. Yet $T+T=2T$ is nonzero and $T+(-T)=0$. Equivalent inputs gave inequivalent outputs.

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

:::check
How many nonzero sample points does this proof use for seven copies?
Count one more than the degree bound.
We need $2\cdot7+1=15$ samples.
15

:::exercise
Show that the rank of seven copies is strictly below the product of the seven individual ranks. Why is one shared variable useful?
Compare the interpolation bound with $3^7$.
The upper bound is $15\cdot128=1920<2187$. Separate interpolation in seven variables would use $3^7$ sample tuples. Setting every variable equal still preserves the constant term because all powers are nonnegative.
