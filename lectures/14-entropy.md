# 14. Entropy and quantum functionals | Compare probabilities, reduced matrices and spectral values

## Entropy and the size of a choice | entropy | Entropy và kích thước của một lựa chọn | Established

A binary label can be perfectly predictable or equally likely to take either value. Counting the two possibilities ignores this difference. Entropy measures average information in a specified distribution.

:::definition Shannon entropy
For probabilities $p_i\ge0$ with $\sum_i p_i=1$, define
$$H(p)=-\sum_{i:p_i>0} p_i\log_2 p_i.$$
An outcome of probability $p_i$ contributes $-\log_2 p_i$ bits when observed. The expectation weights this by $p_i$. The continuous convention at zero is $0\log_2 0=0$.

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
