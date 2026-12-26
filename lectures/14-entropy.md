# 14. Entropy and quantum functionals | Compare probabilities, reduced matrices and spectral values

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

:::check
For $n=6$, how many strings have weight at most two?
Choose zero, one or two positions.
The count is $1+6+15=22$. The resulting bound $66$ still exceeds the flattening bound $64$ at this size.
22

:::exercise
For nine copies, show that the exact string count already beats every single-site flattening.
Count subsets of at most three positions.
Here $N_9=1+9+36+84=130$. Thus $Q(W^{\otimes9})\le390<512=2^9$. The three sites can each use a different family of slices.
