# 13. Entropy and quantum functionals | Compare probabilities, reduced matrices and spectral values

## Entropy and the size of a choice | entropy | Entropy và kích thước của một lựa chọn | Established

A binary label can be perfectly predictable or equally likely to take either value. Counting the two possibilities ignores this difference. Entropy measures average information in a specified distribution.

:::definition Shannon entropy
For probabilities $p_i\ge0$ with $\sum_i p_i=1$, define
$$H(p)=-\sum_{i:p_i>0} p_i\log_2 p_i.$$
An outcome of probability $p_i$ contributes $-\log_2 p_i$ bits when observed. The expectation weights this by $p_i$. The continuous convention at zero is $0\log_2 0=0$.

:::note Notation
- $H(p)$ is an entropy in this stage. In [Heights](#heights) the same letter meant the height of a number.
- $\ln x$ is the natural logarithm, in base $e\approx2.718$. It is related to bits by $\ln x=\ln2\cdot\log_2x$.
- $p\otimes q$ is the distribution of an independent pair. Its probabilities are the products $p_iq_j$.

### Why the uniform distribution wins

:::theorem
If $r$ outcomes have positive probability then $0\le H(p)\le\log_2 r$. Equality on the right requires equal positive probabilities.

:::proof
The lower bound follows term by term. Use $\ln x\le x-1$ for $x>0$ with equality only at one. This follows by minimizing $x-1-\ln x$ via its derivative $1-1/x$. Substitute $x=1/(rp_i)$, multiply by $p_i$ and sum over positive probabilities. The right side becomes $1-1=0$, the left side $(H(p)-\log_2 r)\ln 2$.

```lab
entropy
```

For independent choices the joint probabilities are $p_iq_j$. Splitting the logarithm of each product and summing gives $H(p\otimes q)=H(p)+H(q)$. Thus the effective number $2^{H(p)}$ multiplies.

### Entropy counts words

Entropy has a concrete meaning for a computer scientist. It is the number of bits per symbol needed to name a long word with given letter frequencies.

:::theorem Words with $k$ ones
Let $N(n,k)$ be the number of binary words of length $n$ with exactly $k$ ones, and let $H=H(k/n,1-k/n)$. Then
$$\frac{2^{nH}}{n+1}\le N(n,k)\le2^{nH}.$$

:::proof
Generate the bits independently with probability $p=k/n$ for a one. Every word with $k$ ones then has the same probability $p^k(1-p)^{n-k}=2^{-nH}$. The total probability of these words is at most $1$, which is the upper bound.

For the lower bound compare the probabilities of $j$ and $j+1$ ones. Their ratio is $\frac{(n-j)p}{(j+1)(1-p)}$. It is at least $1$ when $j<k$ and at most $1$ when $j\ge k$. So $k$ is a most likely number of ones among the $n+1$ possibilities, and its probability $N(n,k)2^{-nH}$ is at least $\frac1{n+1}$.

For $n=4$ and $k=2$ the bounds are $16/5\le6\le16$. The factor $n+1$ looks large here. Its logarithm divided by $n$ tends to zero, so the number of bits per symbol is exactly $H$ in the limit.

### Two dependent choices

Let $r_{ij}$ be the joint probabilities of two choices, with single probabilities $p_i=\sum_jr_{ij}$ and $q_j=\sum_ir_{ij}$. Use $\ln x\le x-1$ once more, now with $x=p_iq_j/r_{ij}$ wherever $r_{ij}>0$. Multiply by $r_{ij}$ and sum:

$$\sum_{i,j}r_{ij}\ln\frac{p_iq_j}{r_{ij}}\le\sum_{i,j}p_iq_j-1=0.$$

The left side is $(H(r)-H(p)-H(q))\ln2$. Hence $H(r)\le H(p)+H(q)$, with equality only for independent choices. Knowing one choice can only reduce the information that remains in the other.

:::check
How many bits are in the distribution $(1/2,1/4,1/4)$?
The information values are $1,2,2$.
$1/2+2/4+2/4=1.5$.
1.5|3/2

:::exercise
A fair bit is copied to three sites. Compute the joint entropy and the sum of the three individual entropies.
List the possible triples.
Only $000$ and $111$ occur, each with probability $1/2$. Joint entropy is $1$ bit. The individual entropies sum to $3$. The copies are dependent.

## From singular values to reduced matrices | reduced | Từ giá trị kỳ dị đến ma trận rút gọn | Established

A tensor over the complex numbers has amplitudes. To obtain probabilities for one site, flatten that site against the rest and use the [singular values](#svd).

:::definition Reduced density matrix
Let $M$ be the flattening of nonzero $T$, with the chosen site indexing rows. Write $M^*$ for conjugate transpose. Define
$$\rho=\frac{MM^*}{\Vert M\Vert_F^2}.$$
Its trace is one because the diagonal entries before normalization are squared row lengths. For any column $v$, $v^*\rho v=\Vert M^*v\Vert^2/\Vert M\Vert_F^2\ge0$. Hence its eigenvalues form a probability distribution.

### Compute $S(\rho)$

The **von Neumann entropy** $S(\rho)$ is the [Shannon entropy](#entropy) of these eigenvalues. Substituting $M=U\Sigma V^*$ cancels $V^*V$. The nonzero eigenvalues are $\sigma_i^2/\sum_j\sigma_j^2$. Thus $S(\rho)\le\log_2\operatorname{rank}M$.

:::example Unequal amplitudes
For $T=3e_0\otimes e_0+4e_1\otimes e_1$, the flattening has diagonal $3,4$. The probabilities are $9/25,16/25$. The entropy is about $0.943$ bits. Scaling the first basis vector at one site by $4/3$ gives equal probabilities and one bit while preserving rank.

### A matrix that is not diagonal

Take $M$ with rows $(1,1)$ and $(0,1)$. Then $\Vert M\Vert_F^2=3$ and

$$\rho=\frac{1}{3}\begin{bmatrix}2&1\\1&1\end{bmatrix}.$$

The trace is $1$ and the determinant is $\frac{2\cdot1-1\cdot1}9=\frac{1}{9}$. The eigenvalues solve $x^2-x+\frac{1}{9}=0$, so they are $\frac{3\pm\sqrt5}6$, about $0.873$ and $0.127$. The entropy is about $0.550$ bits. The rank is $2$, which only says that the entropy is at most $1$ bit. Entropy records how unevenly the two directions are used.

### Both sides of a cut agree, different sites need not

The matrices $MM^*$ and $M^*M$ have the same nonzero eigenvalues, the squares of the singular values. The entropy of a cut is therefore the same whether we compute it on the rows or on the columns.

With three sites there are three different cuts. For $T=e_0\otimes(e_0\otimes e_0+e_1\otimes e_1)$ the first site holds a fixed vector and has entropy $0$. The other two sites have entropy $1$ each. A tensor on several sites has a list of entropies, one per site, and the next lecture combines them with weights.

### Which local changes matter

Multiply $M$ on the left by a unitary matrix $Q$, one with $Q^*Q=I$. Then $\rho$ becomes $Q\rho Q^*$, which has the same eigenvalues. A rotation of the basis at one site changes no entropy. A stretch does, as the example with amplitudes $3$ and $4$ shows. The rank survives every invertible change, while the entropy survives only the unitary ones.

:::check
What is the entropy in bits of an identity matrix of size $8$ after this normalization?
All eight eigenvalues agree.
$\log_2 8=3$.
3

:::exercise
For $M$ with both rows $(1,1)$, why would using row lengths alone give a wrong answer?
Keep the off-diagonal entries of $MM^*$.
Every entry of $\rho$ is $1/2$. Its eigenvalues are $1,0$, so entropy is zero. The diagonal alone would suggest one bit.

## Quantum functionals and a square of sites | quantum | Phiếm hàm lượng tử và bốn đỉnh hình vuông | Established

The [previous example](#reduced) changed entropy by an invertible local map. A spectral point must be unchanged because the inverse also gives a restriction. Optimizing over all local changes removes that dependence.

:::definition Single-site quantum functional
Choose weights $\theta_i\ge0$ summing to one. For a nonzero complex tensor let $gT$ range over invertible local changes of basis. With $\rho_i$ the normalized reduced matrix at site $i$, define
$$F_\theta(T)=2^{\sup_g\sum_i\theta_i S(\rho_i(gT))}.$$
Put $F_\theta(0)=0$. Taking the supremum allows limiting configurations. The same $g$ must serve every site.

:::theorem Quoted result
These functionals are [spectral points](#spectral) for complex tensors with single-site weights. The full additivity and multiplicativity proof is in [Christandl, Vrana and Zuiddam, Section 3](https://arxiv.org/abs/1709.07851).

### What distance does one bit see?

For a binary wire between $i,j$, only those two sites have nonzero entropy, each at most one bit by cut rank. The original wire attains both maxima together. Thus $\log_2 F_\theta=\theta_i+\theta_j$. A global scale factor changes these distances to $d_{ij}=a_i+a_j$.

For four vertices in cyclic order the sums of distances of opposite pairs must then agree. In a Euclidean unit square $d_{12}+d_{34}=2$ whereas $d_{13}+d_{24}=2\sqrt2$. This rules out that family for this placement. It motivates the compatibility problem in [Euclidean tensor geometry](https://github.com/openai/math/tree/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026).

### Corner weights give flattening ranks

Put all the weight on one site, say $\theta_1=1$. Only the first flattening $M$ matters. If it has rank $r$, an invertible change at site $1$ turns $M$ into a matrix with $r$ orthonormal rows and the remaining rows zero. Then $\rho_1$ has $r$ eigenvalues equal to $1/r$, its entropy is $\log_2r$, and no change can do better. So

$$F_{(1,0,0)}(T)=\operatorname{rank}M.$$

The quantum functionals fill the space between the three flattening ranks. The corners are elementary. The interior weights give new tests.

### What an interior weight sees on $W$

For $W=e_{100}+e_{010}+e_{001}$ the first flattening has two orthogonal rows. The row of $e_0$ has squared length $2$ and the row of $e_1$ has squared length $1$. Thus $\rho_1$ has diagonal entries $\frac{2}{3},\frac{1}{3}$, and the other two sites are the same by symmetry. For every weight $\theta$ this gives

$$F_\theta(W)\ge2^{H(1/3,2/3)}\approx1.890.$$

For equal weights the value is known to be exactly this number, by the article cited above. On the diagonal $D_2$ the same functional gives $2$. Equal weights therefore separate two tensors that have the same flattening ranks.

### Which triangles fit

For three sites the equations $d_{ij}=a_i+a_j$ always have the solution

$$a_1=\frac{d_{12}+d_{13}-d_{23}}2,$$

and similarly for the other two. The triangle inequality makes all three numbers nonnegative. For sides $3,4,5$ they are $1,2,3$. A bit shared by all three sites then gets $1+2+3=6$, half the perimeter. So a single quantum functional reproduces the geometry of any triangle. With four sites there are six distances and only four parameters, and the square shows that they can disagree.

:::check
With three equal weights, what is the log value of a single binary wire before rescaling?
Add the two endpoint weights.
$1/3+1/3=2/3$.
2/3

:::exercise
Rescale the preceding example so every edge of a unit equilateral triangle has value one in logarithmic units. Find the resulting value of a shared binary diagonal on all three sites.
All three one-site entropies equal one.
Multiply the log value by $3/2$. The diagonal had weighted entropy $1$, giving $3/2$, in agreement with [half the perimeter](#support).

## Slice rank and the diagonal lemma | slice-rank | Hạng lát cắt và bổ đề đường chéo | Elementary proof

The [subrank](#subrank) asks how large a diagonal can be extracted by local maps. A bound from one flattening must choose a site in advance. What happens if we let every term choose its own site?

:::definition Slice rank of a three-site tensor
A slice has one of the forms $a_i B_{jk}$, $b_j C_{ik}$ or $c_k D_{ij}$. Its matrix factor may have any rank. The slice rank $\operatorname{sr}(T)$ is the smallest number of slices summing to $T$, mixing all three forms freely.

For example $e_0\otimes I_5$ has slice rank one. Its tensor rank is five, by flattening the second site and expanding the identity. Local maps take a slice to a slice or zero because they act separately on the vector and matrix factors.

### Why mixing directions cannot compress a diagonal

:::theorem Diagonal lemma
Over any field the diagonal $D_d=\sum_{i=1}^d e_i\otimes e_i\otimes e_i$ has slice rank $d$.

:::proof
The displayed sum gives the upper bound. Suppose a decomposition singles out the first, second and third sites in $a,b,c$ slices respectively. If $a\ge d$ we are done. Otherwise choose a linear functional on the first site annihilating the $a$ selected vectors there. The space of such functionals has dimension at least $d-a$.

We can choose a functional $f$ with at least $d-a$ nonzero coordinates. Row reduce a basis of this space and add the rows of the reduced basis. Every pivot column of the sum contains one, even over a finite field.

[Contract](#contraction) the first site with $f$. The diagonal becomes a matrix with entries $f(e_i)$ on its diagonal, hence rank at least $d-a$. The first group vanishes and each remaining slice gives at most a rank-one matrix. Thus $d-a\le b+c$, as required.

Consequently $Q(T)\le\operatorname{sr}(T)\le R(T)$. The first inequality uses monotonicity and the lemma. The second holds because each simple tensor is a slice. See [Tao's diagonal argument](https://terrytao.wordpress.com/2016/05/18/a-symmetric-formulation-of-the-croot-lev-pach-ellenberg-gijswijt-capset-bound/).

### Slice rank against one flattening

Flatten $T$ with the first site as rows, and suppose the rank is $r$. A [rank factorization](#factor) writes $T$ as a sum of $r$ products of a vector at site $1$ with a matrix on the other two sites. These are slices of the first form. Hence the slice rank is at most each of the three flattening ranks:

$$Q(T)\le\operatorname{sr}(T)\le\min(R_1,R_2,R_3),$$

where $R_i$ is the rank of the flattening that separates site $i$. The slice bound on subrank is therefore never worse than a flattening bound. It can be strictly better when the pieces are assigned to different sites, which is what happens for many copies of $W$ in the next lecture.

### The choice of the functional in a small case

Take $d=3$ over the field with two elements, and suppose one slice of the first form uses the vector $(1,1,0)$. A functional $f=(f_1,f_2,f_3)$ kills it when $f_1+f_2=0$. A reduced basis of these functionals is $(1,1,0)$ and $(0,0,1)$. Their sum $(1,1,1)$ has three nonzero coordinates, and the proof promised at least $d-a=2$.

Adding the reduced rows is important. In a small field a random combination may cancel, for instance $(1,1,0)+(1,1,0)=(0,0,0)$. In reduced form each pivot column contains a single $1$, so nothing can cancel there.

:::check
A decomposition of $D_{11}$ uses three slices of the first form and two of the second. What is the minimum number of the third form?
Assign each diagonal entry to one form.
The lemma requires $11-3-2=6$. Assigning distinct diagonal entries attains this.
6

:::exercise
Find the slice rank of $W=e_{100}+e_{010}+e_{001}$.
Test whether any one-site flattening has rank one.
Every such flattening has rank two, so a single slice is impossible. Grouping by the first bit gives two slices. The next lesson counts slices across many copies.

## How entropy limits the subrank of W | w-entropy | Entropy giới hạn hạng dưới của W như thế nào | Elementary proof

We proved that $W$ has [asymptotic rank two](#interpolation). Does it also yield a diagonal growing at base two? Every one-site flattening permits this. A count of binary strings gives a stricter answer.

### Three strings sharing one budget

Group $n$ copies by site. A nonzero coefficient of $W^{\otimes n}$ is indexed by three binary strings $x,y,z$. In each column exactly one bit is one. If $|x|$ counts ones, then

$$|x|+|y|+|z|=n.$$

At least one string has weight at most $n/3$. Assign the coefficient to the **first** such site, so ties count once. Group entries assigned to a given site with the same string there. Each group is a [slice](#slice-rank), with that basis vector times a matrix recording the remaining pairs.

### Count light strings with a biased coin

Let $N_n$ count strings of weight at most $n/3$. Generate independent bits with probability $1/3$ of one. The probability of any particular string of weight $k\le n/3$ is

$$(1/3)^k(2/3)^{n-k}\ge(1/3)^{n/3}(2/3)^{2n/3}=2^{-nH},$$

where $H=H(1/3,2/3)$ is the [binary entropy](#entropy). Each extra one halves the probability. Summing over these strings gives $N_n 2^{-nH}\le1$.

:::theorem A strict separation
$$Q(W^{\otimes n})\le3N_n\le3\cdot2^{nH},\qquad\widetilde Q(W)\le2^H=\frac{3}{2^{2/3}}<2.$$

Indeed there are three choices of site, and the [diagonal lemma](#slice-rank) bounds subrank by the number of slices. Take $n$th roots and use $3^{1/n}\to1$. Strictness follows because the coin is biased. This argument gives an upper bound. Proving equality would require a matching extraction.

### The assignment for three copies

For $n=3$ the budget is $n/3=1$. Here are three of the $27$ nonzero coefficients.

| $x$ | $y$ | $z$ | Ones in $x,y,z$ | Assigned site |
|---|---|---|---|---|
| $100$ | $010$ | $001$ | $1,1,1$ | first |
| $110$ | $001$ | $000$ | $2,1,0$ | second |
| $110$ | $000$ | $001$ | $2,0,1$ | second |

The last two rows have different strings at the second site, so they go into different slices. All coefficients with $y=001$ that are assigned to the second site share one slice, whatever their $x$ and $z$ are.

### When does counting beat the cut?

| Copies $n$ | Slices $3N_n$ | One-site flattening $2^n$ |
|---|---|---|
| $3$ | $12$ | $8$ |
| $6$ | $66$ | $64$ |
| $9$ | $390$ | $512$ |
| $12$ | $2382$ | $4096$ |
| $15$ | $14832$ | $32768$ |

The factor $3$ hides the gain for small $n$. From nine copies on, the slices win. The ratio of the two columns shrinks at least like $3\cdot(1.890/2)^n$.

### What this says about $W$

In the limit $W$ behaves like a diagonal of size $2$ from above and like one of size at most $1.890$ from below. A diagonal has equal asymptotic rank and subrank. So $W$ is not equivalent to any diagonal, even if we allow many copies and small losses. The value $1.890$ is known to be exact. The missing extraction is due to Strassen, and the article cited under [quantum functionals](#quantum) places it in the general theory.

:::check
For $n=6$, how many strings have weight at most two?
Choose zero, one or two positions.
The count is $1+6+15=22$. The resulting bound $66$ still exceeds the flattening bound $64$ at this size.
22

:::exercise
For nine copies, show that the exact string count already beats every single-site flattening.
Count subsets of at most three positions.
Here $N_9=1+9+36+84=130$. Thus $Q(W^{\otimes9})\le390<512=2^9$. The three sites can each use a different family of slices.

## Cap sets: slice rank solves a counting problem | capset | Tập cap: hạng lát cắt giải một bài toán đếm | Elementary proof

Slice rank has a famous application outside tensors. It answers a question about sets of vectors with three possible entries, which had been open for decades. The proof uses only the [diagonal lemma](#slice-rank) and a count of monomials.

### The question

:::definition Cap set
Let $\mathbb F_3^n$ be the set of vectors of length $n$ with entries $0,1,2$ and addition modulo $3$. A **cap set** is a subset $A$ in which $x+y+z=0$ with $x,y,z\in A$ happens only for $x=y=z$.

For three different vectors, $x+y+z=0$ means that in every position the three entries are all equal or all different. Card players know this rule from the game SET, where $n=4$.

All vectors with entries $0$ and $1$ form a cap set. In each position a sum of three such entries is $0$ modulo $3$ only for $0+0+0$ and $1+1+1$. This gives a cap set of size $2^n$, while the whole space has $3^n$ vectors. Does the largest size grow like $3^n$, up to slower factors, or with a smaller base?

### Turn the set into a diagonal tensor

For $x,y,z\in A$ define the array over $\mathbb F_3$

$$T(x,y,z)=\prod_{i=1}^n\left(1-(x_i+y_i+z_i)^2\right).$$

A nonzero element of $\mathbb F_3$ has square $1$. So a factor is $1$ if $x_i+y_i+z_i=0$ and $0$ otherwise. The product is $1$ exactly when $x+y+z=0$. On a cap set this means $x=y=z$. Hence $T$ is the diagonal tensor of size $|A|$, and its slice rank is $|A|$.

### Count the slices

Expand the product into monomials. Each factor has degree $2$, so each monomial has total degree at most $2n$ in the $3n$ variables. The exponents of a single variable are $0,1,2$. In every monomial at least one of the three groups $x,y,z$ has degree at most $2n/3$.

:::theorem Croot, Lev, Pach, Ellenberg, Gijswijt
Let $M_n$ be the number of monomials in $n$ variables with exponents $0,1,2$ and total degree at most $2n/3$. Every cap set satisfies $|A|\le3M_n$, and $3M_n\le3\cdot2.756^n$.

:::proof
Assign each monomial to the first group of degree at most $2n/3$. Collect the monomials that are assigned to $x$ and have the same part $m(x)$. Their sum is $m(x)$ times a function of $y$ and $z$, which is one slice. There are at most $M_n$ slices for each group, so the slice rank of $T$ is at most $3M_n$. The diagonal lemma gives $|A|\le3M_n$.

To bound $M_n$ take a number $0<t\le1$. A monomial of degree $k\le2n/3$ satisfies $t^{k-2n/3}\ge1$. Summing $t^k$ over all monomials with exponents $0,1,2$ gives $(1+t+t^2)^n$. Hence

$$M_n\le\left(\frac{1+t+t^2}{t^{2/3}}\right)^n.$$

For $t=\frac{3}{5}$ the base is $1.96/0.6^{2/3}\approx2.7552$.

### Compare the numbers

| Dimension $n$ | Entries $0,1$ only | Bound $3M_n$ | All vectors $3^n$ |
|---|---|---|---|
| $3$ | $8$ | $30$ | $27$ |
| $6$ | $64$ | $504$ | $729$ |
| $9$ | $512$ | $9183$ | $19683$ |

As with [copies of $W$](#w-entropy), the method needs some size before it beats the trivial bound. The best base lies between $2$ and $2.756$. The proof appeared in 2016 in a short [article by Ellenberg and Gijswijt](https://arxiv.org/abs/1605.09223), based on an idea of Croot, Lev and Pach. The formulation with slice rank is due to Tao.

:::check
How many monomials in $3$ variables have exponents at most $2$ and total degree at most $2$?
Count degrees zero, one and two separately.
There is $1$ of degree zero, $3$ of degree one, and $3+3=6$ of degree two. The total is $10$.
10

:::exercise
Where does the proof use that $T$ is diagonal on $A$, and what happens for a set that contains a solution of $x+y+z=0$ with different vectors?
The bound on the slice rank holds for every set. Look at the lower bound.
The upper bound $3M_n$ holds for any $A$. The lower bound uses the diagonal lemma. With an extra solution the array has a nonzero entry off the diagonal, so the lemma no longer applies and the slice rank can be smaller than $|A|$.

:::exercise
The two proofs in this stage use a biased coin and the parameter $t$. Show that $t=\frac{1}{2}$ in $(1+t)^n/t^{n/3}$ gives the entropy bound $2^{nH(1/3,2/3)}$ for light binary strings.
Compute the base and compare with $3/2^{2/3}$.
The base is $\frac{3}{2}\cdot2^{1/3}=3\cdot2^{-2/3}$, the same number. A weight $t^k$ divided by its total $(1+t)^n$ is the probability of a word under a coin with odds $t$ to $1$.
