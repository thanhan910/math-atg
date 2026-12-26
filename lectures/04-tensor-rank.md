# 4. Tensor rank | Growth rates, rank, border rank, restrictions and subrank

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

## Flattening and tensor rank | flatten | Trải phẳng và hạng tensor

It is hard to visualize three independent directions of indexing on a page. We can group two indices into one long column label. This rearrangement is a flattening.

### A concrete cut

Take the equality tensor on two labels. Keep $i$ for rows and list the pairs $(j,k)$ as 00, 01, 10, 11 for columns. The resulting matrix is

$$D_{i,(j,k)}=\begin{bmatrix}1&0&0&0\\0&0&0&1\end{bmatrix}.$$

Its rows are independent, so its rank is two. Choosing $j$ instead gives another flattening. For a symmetric example the ranks agree. More general tensors need not have this symmetry.

### Two meanings of rank

The **tensor rank** of a three-site tensor is the least number of terms $u\otimes v\otimes w$ needed in a sum. Grouping the last two factors in each term gives a matrix of rank at most one. The column space of the sum lies inside the span of the first vectors. Every flattening rank therefore gives a lower bound for tensor rank.

For our example the all-zero basis triple plus the all-one basis triple gives two terms. The lower and upper bounds meet, so the tensor rank is two. In general a flattening bound can be strict.

### Which site remembers the label?

:::note Notation
"$A$ versus $BC$" names the flattening whose rows are indexed by site $A$ and whose columns are indexed by pairs from sites $B$ and $C$. It is written $T_{(A\mid BC)}$, or $T_{(1\mid23)}$ when the sites are numbered. The bar separates row sites from column sites.

Try $T=e_0\otimes(e_0\otimes e_0+e_1\otimes e_1)$. Site A is fixed. Sites B and C agree on a varying bit. Across A versus BC only one row can be nonzero. Across B versus AC the two rows select distinct columns.

:::check
What is the rank across A versus BC in the last example?
One row is zero. Is the other nonzero?
The nonzero row has two ones. It spans a line, so the rank is one.
1

:::exercise
Find the tensor rank of $T$ and explain why looking only at A would be misleading.
Use the B cut for a lower bound and distribute the product for an upper bound.
The B cut has rank two, forcing at least two simple terms. Expanding the displayed sum gives two. The A cut saw only the fixed first factor.

## Tensor rank: examples and bounds | cprank | Hạng tensor: ví dụ và các cận | Elementary proof

[Flattening and tensor rank](#flatten) defined the tensor rank of a three-site tensor and proved that every flattening rank is a lower bound for it. This lecture computes the rank of several $2\times2\times2$ tensors exactly. It proves a criterion that detects rank 3. It then shows two facts that have no analogue for matrices: tensor rank can exceed every flattening rank, and it can depend on the field.

### Notation and the first example

Throughout, $e_0,e_1$ is the standard basis of $F^2$ for a field $F$, and $T$ is a tensor in $F^2\otimes F^2\otimes F^2$ with coefficients $T_{ijk}$. Write $\operatorname{rank}_F T$ for the least $r$ such that $T=\sum_{t=1}^r x_t\otimes y_t\otimes z_t$ with $x_t,y_t,z_t\in F^2$.

:::note Notation
- $z[k]$ is coordinate $k$ of the vector $z$. Counting starts at $0$, so $z=(z[0],z[1])$.
- $e_1e_0e_0$ is short for $e_1\otimes e_0\otimes e_0$.
- $E_{ab}$ is the $2\times2$ matrix with $1$ in row $a$, column $b$ and $0$ elsewhere. Rows and columns also count from $0$, so $E_{00}$ has its $1$ in the top left corner.
- $i$ is an index when it is a subscript. In a number such as $1+i$ it is the complex unit with $i^2=-1$.

:::definition Slices
The **slices** of $T$ along the third index are the $2\times2$ matrices $T_0$ and $T_1$ with entries $(T_0)_{ij}=T_{ij0}$ and $(T_1)_{ij}=T_{ij1}$. Here $i$ is the row index and $j$ the column index.

The equality tensor $G=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_1$ was treated in the [flattening lecture](#flatten). Its flattening across the first site has rank 2, and the displayed sum has two terms, so $\operatorname{rank}G=2$. Its slices are $G_0=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ and $G_1=\begin{bmatrix}0&0\\0&1\end{bmatrix}$.

A general upper bound comes from slicing: $T=T_0\otimes e_0+T_1\otimes e_1$, where a $2\times2$ matrix is read as an element of $F^2\otimes F^2$. Each matrix has rank at most 2 and is a sum of at most 2 simple tensors, so $\operatorname{rank}T\le4$. Over $\mathbb{R}$ and $\mathbb{C}$ the true maximum for $2\times2\times2$ tensors is 3. We state this without proof; see Kolda and Bader, "Tensor decompositions and applications", SIAM Review 51 (2009), Section 3.

### A criterion for rank at most two

:::theorem Rank-two criterion
Let $T\in F^2\otimes F^2\otimes F^2$ have an invertible slice $T_0$. Then $\operatorname{rank}_FT\le2$ if and only if the matrix $T_0^{-1}T_1$ is diagonalizable over $F$.

:::proof
Suppose $T=x_1\otimes y_1\otimes z_1+x_2\otimes y_2\otimes z_2$ (a zero term is allowed). Reading off the slice with third index $k$ gives $T_k=z_1[k]\,x_1y_1^{T}+z_2[k]\,x_2y_2^{T}=X D_k Y^{T}$, where $X=[x_1\;x_2]$ and $Y=[y_1\;y_2]$ are $2\times2$ matrices with these columns and $D_k=\operatorname{diag}(z_1[k],z_2[k])$. Since $T_0=XD_0Y^T$ is invertible, so are $X$, $D_0$ and $Y$. Then $T_0^{-1}T_1=(Y^T)^{-1}D_0^{-1}X^{-1}XD_1Y^T=(Y^T)^{-1}(D_0^{-1}D_1)Y^T$, which is diagonalizable. Conversely, if $T_0^{-1}T_1=PDP^{-1}$ with $D$ diagonal, put $X=T_0P$ and $Y^T=P^{-1}$. Then $T_0=XIY^T$ and $T_1=T_0PDP^{-1}=XDY^T$, and reading the columns of $X$ and $Y$ back as vectors gives a sum of two simple tensors.

The criterion uses only matrix facts from [eigenvalues and eigenvectors](#eigen). It turns a question about tensors into a question about one $2\times2$ matrix.

### The W tensor: all flattenings 2, rank 3

Define

$$W=e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1.$$

**Flattening ranks.** Across site 1 versus sites 2 and 3, list the columns $(j,k)$ in the order 00, 01, 10, 11. Row $i=0$ has ones at columns 01 and 10. Row $i=1$ has a one at column 00.

$$W_{(1\mid23)}=\begin{bmatrix}0&1&1&0\\1&0&0&0\end{bmatrix}.$$

The two rows are independent, so the rank is 2. $W$ does not change when the three sites are permuted, so the other two flattenings also have rank 2. The flattening lower bound is therefore 2.

**Tensor rank.** The slices are $W_0=\begin{bmatrix}0&1\\1&0\end{bmatrix}$ (from $e_1e_0e_0$ and $e_0e_1e_0$) and $W_1=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ (from $e_0e_0e_1$). $W_0$ is invertible and equals its own inverse. Compute

$$W_0^{-1}W_1=\begin{bmatrix}0&1\\1&0\end{bmatrix}\begin{bmatrix}1&0\\0&0\end{bmatrix}=\begin{bmatrix}0&0\\1&0\end{bmatrix}=N.$$

$N\ne0$ but $N^2=0$, so its only eigenvalue is 0. A diagonalizable matrix with only eigenvalue 0 is the zero matrix. Hence $N$ is not diagonalizable over any field, and the criterion gives $\operatorname{rank}W\ge3$. The defining sum has three terms, so

$$\operatorname{rank}W=3.$$

The flattening bound is strict here. For matrices, rank is detected by one matrix rank. For tensors, no single flattening sees the full rank.

### Rank depends on the field

Let $J=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ and let $T$ be the real tensor with slices $T_0=I_2$ and $T_1=J$.

**Over $\mathbb{R}$.** $T_0^{-1}T_1=J$ has characteristic polynomial $\lambda^2+1$, which has no real roots. So $J$ is not diagonalizable over $\mathbb{R}$, and $\operatorname{rank}_{\mathbb{R}}T\ge3$. A real decomposition with three terms is

$$T=e_0\otimes e_0\otimes(e_0-e_1)+e_1\otimes e_1\otimes(e_0+e_1)-(e_0+e_1)\otimes(e_1-e_0)\otimes e_1.$$

Check the slices. Slice 0 receives $E_{00}$ from the first term, $E_{11}$ from the second and nothing from the third: $I_2$. Slice 1 receives $-E_{00}$, then $+E_{11}$, then $-(e_0+e_1)(e_1-e_0)^T=-\begin{bmatrix}-1&1\\-1&1\end{bmatrix}=\begin{bmatrix}1&-1\\1&-1\end{bmatrix}$. The sum is $\begin{bmatrix}0&-1\\1&0\end{bmatrix}=J$. So $\operatorname{rank}_{\mathbb{R}}T=3$.

**Over $\mathbb{C}$.** $J$ has eigenvalues $i$ and $-i$, with eigenvectors $x_1=(1,-i)$ and $x_2=(1,i)$; check $Jx_1=(i,1)=i\,x_1$. Following the proof of the criterion with $P=[x_1\;x_2]$, the rows of $P^{-1}$ are $y_1=\tfrac12(1,i)$ and $y_2=\tfrac12(1,-i)$, and

$$T=x_1\otimes y_1\otimes(e_0+i\,e_1)+x_2\otimes y_2\otimes(e_0-i\,e_1).$$

Check two entries. $T_{000}=1\cdot\tfrac12\cdot1+1\cdot\tfrac12\cdot1=1$. $T_{101}=(-i)\cdot\tfrac12\cdot i+i\cdot\tfrac12\cdot(-i)=\tfrac12+\tfrac12=1=J_{10}$. So $\operatorname{rank}_{\mathbb{C}}T=2$, while $\operatorname{rank}_{\mathbb{R}}T=3$.

### Computing rank is hard in general

For matrices, Gaussian [elimination](#elimination) computes rank in polynomial time. No such method is known for tensors.

:::theorem Håstad (1990)
Deciding whether a given three-index tensor with rational entries has rank at most a given $r$ is NP-hard; over a finite field the problem is NP-complete. We state this without proof; see J. Håstad, "Tensor rank is NP-complete", Journal of Algorithms 11 (1990), and C. Hillar and L.-H. Lim, "Most tensor problems are NP-hard", Journal of the ACM 60 (2013).

In practice one combines lower bounds (flattenings, criteria like the one above) with explicit decompositions, as in this lecture.

:::check
What is $\operatorname{rank}_{\mathbb{R}}$ of the tensor with slices $T_0=I_2$ and $T_1=\operatorname{diag}(1,2)$?
$T_0^{-1}T_1$ is already diagonal; for the lower bound use a flattening.
The criterion gives rank at most 2, for instance $e_0\otimes e_0\otimes(e_0+e_1)+e_1\otimes e_1\otimes(e_0+2e_1)$. The flattening across site 1 has rows $(1,1,0,0)$ and $(0,0,1,2)$, of rank 2. So the rank is 2.
2

:::exercise
Find the rank, over any field, of the tensor with slices $T_0=I_2$ and $T_1=\begin{bmatrix}1&1\\0&1\end{bmatrix}$.
Is $T_1$ diagonalizable? For the upper bound write $T_1=I_2+E_{01}$.
$T_0^{-1}T_1=T_1$ has the single eigenvalue 1 and $T_1-I_2=E_{01}\ne0$, so it is not diagonalizable and the rank is at least 3. Since $T=I_2\otimes e_0+(I_2+E_{01})\otimes e_1=e_0\otimes e_0\otimes(e_0+e_1)+e_1\otimes e_1\otimes(e_0+e_1)+e_0\otimes e_1\otimes e_1$, the rank is exactly 3.

:::exercise
Show that the real tensor with slices $T_0=I_2$ and $T_1=\begin{bmatrix}0&1\\1&0\end{bmatrix}$ has real rank 2, and write a decomposition.
$T_1$ has eigenvectors $(1,1)$ and $(1,-1)$; follow the proof of the criterion.
The eigenvalues are $1$ and $-1$, so $T_1$ is diagonalizable over $\mathbb{R}$ and the rank is at most 2; the flattening across site 1 has rows $(1,0,0,1)$ and $(0,1,1,0)$, so the rank is 2. With $P=\begin{bmatrix}1&1\\1&-1\end{bmatrix}$, $P^{-1}=\tfrac12\begin{bmatrix}1&1\\1&-1\end{bmatrix}$, the decomposition is $T=(1,1)\otimes\tfrac12(1,1)\otimes(e_0+e_1)+(1,-1)\otimes\tfrac12(1,-1)\otimes(e_0-e_1)$. Check: $T_{010}=\tfrac12-\tfrac12=0$ and $T_{011}=\tfrac12+\tfrac12=1$.

### Summary

- For a $2\times2\times2$ tensor with invertible slice $T_0$, rank at most 2 is equivalent to $T_0^{-1}T_1$ being diagonalizable.
- The W tensor has all flattening ranks 2 but tensor rank 3.
- The tensor with slices $I_2$ and a rotation by a right angle has rank 3 over $\mathbb{R}$ and 2 over $\mathbb{C}$.
- Deciding tensor rank is NP-hard in general (Håstad 1990).

The next lecture shows that the W tensor, although of rank 3, is a limit of tensors of rank 2.

## Border rank and approximation | border | Hạng biên và phép xấp xỉ | Established

The [previous lecture](#cprank) proved that the W tensor has rank 3. This lecture shows that W is nevertheless a limit of tensors of rank 2, and it defines border rank to measure this. It uses the Frobenius norm from [measuring an error](#norms) and the minors from [determinants and minors](#minors). The lesson is that allowing a small error can lower the apparent complexity of a tensor, so any model that permits approximation must account for the error explicitly.

### Expanding a cube of a vector

Work over $\mathbb{R}$ with standard basis $e_0,e_1$ of $\mathbb{R}^2$. For a vector $a$ write $a^{\otimes3}=a\otimes a\otimes a$. Recall

$$W=e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1.$$

:::note Notation
- $Y:=\dots$ means that $Y$ is defined to be the expression on the right.
- $t\to0$ means that $t$ gets arbitrarily close to $0$. For tensors, $X_t\to X$ means that every coefficient of $X_t$ gets arbitrarily close to the matching coefficient of $X$.
- A superscript in parentheses is a label, not a power. $T^{(1)},T^{(2)},\dots$ is a sequence of tensors, and $W^{(4)}$ is the version of $W$ on four sites.

Let $t$ be a nonzero real number and $a=e_0+t\,e_1$. Expand $a^{\otimes3}$ by distributing the tensor product over the sum in each of the three slots. Each slot contributes either $e_0$ or $t\,e_1$, and the power of $t$ counts how many slots chose $e_1$:

$$\begin{aligned}(e_0+te_1)^{\otimes3}=\;&e_0\otimes e_0\otimes e_0\\&+t\,(e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1)\\&+t^2(e_1\otimes e_1\otimes e_0+e_1\otimes e_0\otimes e_1+e_0\otimes e_1\otimes e_1)\\&+t^3\,e_1\otimes e_1\otimes e_1.\end{aligned}$$

The coefficient of $t$ is exactly $W$. Subtract $e_0^{\otimes3}$ and divide by $t$:

$$W_t:=\frac1t\Big[(e_0+te_1)^{\otimes3}-e_0^{\otimes3}\Big]=W+t\,(e_1\otimes e_1\otimes e_0+e_1\otimes e_0\otimes e_1+e_0\otimes e_1\otimes e_1)+t^2\,e_1\otimes e_1\otimes e_1.$$

$W_t$ is written as a difference of two simple tensors, $\tfrac1t a^{\otimes3}$ and $\tfrac1t e_0^{\otimes3}$, so $\operatorname{rank}W_t\le2$ for every $t\ne0$.

### Measuring the error

The difference $W_t-W$ has three coefficients equal to $t$ and one equal to $t^2$. Its Frobenius norm, the square root of the sum of squared coefficients, is

$$\lVert W_t-W\rVert_F=\sqrt{3t^2+t^4}.$$

| $t$ | largest coefficient of $W_t-W$ | $\lVert W_t-W\rVert_F$ |
|---|---|---|
| $0.1$ | $0.1$ | $\sqrt{0.0301}\approx0.1735$ |
| $0.01$ | $0.01$ | $\sqrt{0.00030001}\approx0.01732$ |

As $t\to0$ the error tends to 0, so $W_t\to W$. A tensor of rank 3 is a limit of tensors of rank at most 2.

The two simple terms are large. $\lVert\tfrac1t e_0^{\otimes3}\rVert_F=\tfrac1{\lvert t\rvert}$ and $\lVert\tfrac1t a^{\otimes3}\rVert_F=\tfrac{(1+t^2)^{3/2}}{\lvert t\rvert}$. For $t=0.01$ both are about 100, while their difference has norm about 1.7. The approximation works by cancellation between two huge terms. In floating-point arithmetic such cancellation loses precision, so a low-rank approximation of this kind is cheap to write down but fragile to compute with.

### Border rank

:::definition Border rank
Over $\mathbb{R}$ or $\mathbb{C}$, the **border rank** $\underline{\operatorname{rank}}\,T$ of a tensor $T$ is the least $r$ such that $T$ is a limit of a sequence of tensors each of rank at most $r$. Limits are taken coefficientwise, which is the same as convergence in the Frobenius norm.

A tensor is a limit of itself, so $\underline{\operatorname{rank}}\,T\le\operatorname{rank}T$. The computation above shows $\underline{\operatorname{rank}}\,W\le2$. To show equality we need a lower bound that survives limits.

:::theorem Flattening ranks bound border rank
Every flattening rank of $T$ is at most $\underline{\operatorname{rank}}\,T$.

:::proof
Let $T^{(m)}\to T$ with $\operatorname{rank}T^{(m)}\le r$. By the [flattening lecture](#flatten), each flattening $T^{(m)}_{(1\mid23)}$ has matrix rank at most $r$, so all of its $(r+1)\times(r+1)$ minors are 0. Flattening only rearranges coefficients, so $T^{(m)}_{(1\mid23)}\to T_{(1\mid23)}$ entrywise. A minor is a polynomial in the entries, hence continuous, so every $(r+1)\times(r+1)$ minor of $T_{(1\mid23)}$ is also 0. A matrix whose $(r+1)\times(r+1)$ minors all vanish has rank at most $r$. The same argument applies to the other flattenings.

Every flattening of $W$ has rank 2, so $\underline{\operatorname{rank}}\,W\ge2$. Combined with the upper bound:

$$\underline{\operatorname{rank}}\,W=2<3=\operatorname{rank}W.$$

For matrices the two notions agree. The proof above shows that the set of matrices of rank at most $r$ is closed, so a limit of rank-$r$ matrices has rank at most $r$. The gap between rank and border rank is a phenomenon of tensors with three or more indices.

:::note Where this appeared first
Approximate decompositions of this kind were first used for matrix multiplication by Bini, Capovani, Lotti and Romani (1979). Border rank is now a standard tool in the study of [the matrix multiplication tensor](#mmtensor).

### Why the model must control errors

The example has a direct consequence for stage 10. Suppose a model asks whether a tensor can be produced by some cheap structure, up to a small error. Then the answer for W is "rank 2" when any error is allowed and "rank 3" when none is. A bound proved for exact representations does not transfer automatically to approximate ones. The approximate version must say how large the error is allowed to be and how it is measured. [Two errors, one identity](#errors) is where the course sets up that bookkeeping for the arithmetic tensor geometry model.

:::check
How many nonzero coefficients does $W_t$ have for a fixed $t\ne0$?
Count the coefficients at weight one, weight two and weight three separately.
Weight one gives the 3 coefficients of $W$, weight two gives 3 coefficients equal to $t$, and $e_1\otimes e_1\otimes e_1$ gives one coefficient $t^2$. In total $3+3+1=7$.
7

:::exercise
Among $t=0.1,\,0.01,\,0.001$, which is the largest value for which $\lVert W_t-W\rVert_F<0.05$? Give the norm for that value, and the norm of the larger simple term $\tfrac1t a^{\otimes3}$.
Use $\lVert W_t-W\rVert_F=\sqrt{3t^2+t^4}\approx\sqrt3\,t$ for small $t$.
For $t=0.1$ the error norm is $\sqrt{0.0301}\approx0.1735>0.05$. For $t=0.01$ it is $\sqrt{0.0003+0.00000001}\approx0.01732<0.05$. So $t=0.01$ is the largest value that works, with error norm about $0.0173$. The simple term then has norm $(1+0.0001)^{3/2}/0.01\approx100.015$: an error below $0.05$ costs terms of size about 100.

:::exercise
Let $W^{(4)}=e_1\otimes e_0\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0\otimes e_0+e_0\otimes e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_0\otimes e_1$ on four sites. Show that its border rank is at most 2.
Expand $(e_0+te_1)^{\otimes4}$ and look at the coefficient of $t$.
$(e_0+te_1)^{\otimes4}=e_0^{\otimes4}+t\,W^{(4)}+t^2R_2+t^3R_3+t^4e_1^{\otimes4}$, where $R_2,R_3$ are fixed tensors. So $\tfrac1t\big[(e_0+te_1)^{\otimes4}-e_0^{\otimes4}\big]=W^{(4)}+tR_2+t^2R_3+t^3e_1^{\otimes4}$ is a difference of two simple tensors and tends to $W^{(4)}$ as $t\to0$. Hence the border rank is at most 2.

### Summary

- $W_t=\tfrac1t[(e_0+te_1)^{\otimes3}-e_0^{\otimes3}]$ has rank at most 2 and $W_t-W$ has Frobenius norm $\sqrt{3t^2+t^4}$.
- Border rank is the least $r$ such that $T$ is a limit of tensors of rank at most $r$; it never exceeds rank.
- Flattening ranks are lower bounds for border rank, because minors are continuous.
- $W$ has border rank 2 and rank 3; the approximation relies on cancelling terms of size about $1/t$.

The next lecture returns to exact decompositions and uses one to multiply $2\times2$ matrices with seven products.

## Strassen's algorithm as a rank bound | strassen | Thuật toán Strassen như một cận hạng | Established

[The matrix multiplication tensor](#mmtensor) showed that a bilinear algorithm with $r$ multiplications is the same as a decomposition of $\langle n,n,n\rangle$ into $r$ simple tensors. The naive algorithm gives 8 products for $2\times2$ matrices. This lecture presents Strassen's 1969 algorithm, which uses 7. It reads the algorithm as the bound $\operatorname{rank}\langle2,2,2\rangle\le7$ and derives the running time $O(n^{\log_2 7})$ by recursion.

:::note Notation
- $\log_2x$ is the exponent that turns $2$ into $x$: $2^{\log_2x}=x$. So $\log_28=3$ and $\log_27\approx2.807$.
- $f(n)=O(g(n))$ means that $|f(n)|\le c\,g(n)$ for some constant $c$ and all large enough $n$. It bounds growth and ignores constant factors: $5n^3+n=O(n^3)$.

### The seven products

Let $A=\begin{bmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{bmatrix}$ and $B=\begin{bmatrix}b_{11}&b_{12}\\b_{21}&b_{22}\end{bmatrix}$, and $C=AB$. Strassen's algorithm forms seven products. Each is a linear combination of entries of $A$ times a linear combination of entries of $B$.

$$\begin{aligned}M_1&=(a_{11}+a_{22})(b_{11}+b_{22}), & M_2&=(a_{21}+a_{22})\,b_{11},\\ M_3&=a_{11}\,(b_{12}-b_{22}), & M_4&=a_{22}\,(b_{21}-b_{11}),\\ M_5&=(a_{11}+a_{12})\,b_{22}, & M_6&=(a_{21}-a_{11})(b_{11}+b_{12}),\\ M_7&=(a_{12}-a_{22})(b_{21}+b_{22}).\end{aligned}$$

The four entries of $C$ are then sums and differences of these products, with no further multiplications.

$$\begin{aligned}c_{11}&=M_1+M_4-M_5+M_7, & c_{12}&=M_3+M_5,\\ c_{21}&=M_2+M_4, & c_{22}&=M_1-M_2+M_3+M_6.\end{aligned}$$

### Checking the formulas

**Symbolic check of $c_{11}$.** Expand the four products.

$$\begin{aligned}M_1&=a_{11}b_{11}+a_{11}b_{22}+a_{22}b_{11}+a_{22}b_{22},\\ M_4&=a_{22}b_{21}-a_{22}b_{11},\\ -M_5&=-a_{11}b_{22}-a_{12}b_{22},\\ M_7&=a_{12}b_{21}+a_{12}b_{22}-a_{22}b_{21}-a_{22}b_{22}.\end{aligned}$$

Add the columns. The terms $a_{11}b_{22}$, $a_{22}b_{11}$, $a_{22}b_{22}$, $a_{22}b_{21}$ and $a_{12}b_{22}$ each appear once with $+$ and once with $-$ and cancel. What remains is $a_{11}b_{11}+a_{12}b_{21}$, which is $c_{11}$. The checks of $c_{12}$ and $c_{21}$ are shorter: $M_3+M_5=a_{11}b_{12}-a_{11}b_{22}+a_{11}b_{22}+a_{12}b_{22}=a_{11}b_{12}+a_{12}b_{22}$, and $M_2+M_4=a_{21}b_{11}+a_{22}b_{11}+a_{22}b_{21}-a_{22}b_{11}=a_{21}b_{11}+a_{22}b_{21}$. The check of $c_{22}$ is an exercise.

:::example Numbers
Take $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ and $B=\begin{bmatrix}5&6\\7&8\end{bmatrix}$, so $AB=\begin{bmatrix}19&22\\43&50\end{bmatrix}$. The products are $M_1=5\cdot13=65$, $M_2=7\cdot5=35$, $M_3=1\cdot(-2)=-2$, $M_4=4\cdot2=8$, $M_5=3\cdot8=24$, $M_6=2\cdot11=22$, $M_7=(-2)\cdot15=-30$. Then $c_{11}=65+8-24-30=19$, $c_{12}=-2+24=22$, $c_{21}=35+8=43$ and $c_{22}=65-35-2+22=50$.

A test on many random integer matrices:

```python
# Compare Strassen's seven products with the schoolbook product on random 2x2 integer matrices.
import random

def strassen(A, B):
    (a11, a12), (a21, a22) = A
    (b11, b12), (b21, b22) = B
    M1 = (a11 + a22) * (b11 + b22)
    M2 = (a21 + a22) * b11
    M3 = a11 * (b12 - b22)
    M4 = a22 * (b21 - b11)
    M5 = (a11 + a12) * b22
    M6 = (a21 - a11) * (b11 + b12)
    M7 = (a12 - a22) * (b21 + b22)
    return [[M1 + M4 - M5 + M7, M3 + M5], [M2 + M4, M1 - M2 + M3 + M6]]

def naive(A, B):
    return [[sum(A[i][j] * B[j][k] for j in range(2)) for k in range(2)] for i in range(2)]

random.seed(1)
trials = 1000
for _ in range(trials):
    A = [[random.randint(-50, 50) for _ in range(2)] for _ in range(2)]
    B = [[random.randint(-50, 50) for _ in range(2)] for _ in range(2)]
    assert strassen(A, B) == naive(A, B)
print("all", trials, "tests passed")   # all 1000 tests passed
```

A random test is evidence, not a proof. The symbolic expansion is the proof.

### From seven products to a rank bound

Use the dictionary of [the matrix multiplication tensor](#mmtensor). For each product $M_t=\alpha_t(A)\beta_t(B)$, the first factor $\alpha_t$ is the matrix of coefficients of the $A$-combination and $\beta_t$ that of the $B$-combination. The third factor $\tilde\gamma_t$ records where $M_t$ is used: if $M_t$ enters $c_{ik}$ with coefficient $\gamma$, then $\tilde\gamma_t$ has $\gamma$ in position $(k,i)$.

:::example Two of the seven terms
$M_1$ uses $a_{11}+a_{22}$ and $b_{11}+b_{22}$, and enters $c_{11}$ and $c_{22}$ with coefficient $+1$. Its term is $(E_{11}+E_{22})\otimes(E_{11}+E_{22})\otimes(E_{11}+E_{22})$. $M_3$ uses $a_{11}$ and $b_{12}-b_{22}$, and enters $c_{12}$ and $c_{22}$ with $+1$. Its term is $E_{11}\otimes(E_{12}-E_{22})\otimes(E_{21}+E_{22})$; note the transposed position $(2,1)$ for $c_{12}$.

Since Strassen's algorithm is a correct bilinear algorithm with 7 products, the theorem of that lecture gives seven simple tensors summing to $\langle2,2,2\rangle$:

$$\operatorname{rank}\langle2,2,2\rangle\le7.$$

:::theorem Exact value
$\operatorname{rank}\langle2,2,2\rangle=7$: no bilinear algorithm multiplies $2\times2$ matrices with 6 products. We state this without proof; see S. Winograd, "On multiplication of 2×2 matrices", Linear Algebra and its Applications 4 (1971), and J. Hopcroft and L. Kerr, SIAM Journal on Applied Mathematics 20 (1971). The [border rank](#border) of $\langle2,2,2\rangle$ is also 7 (J. M. Landsberg, Journal of the AMS 19, 2006).

### Recursion and the exponent

The formulas never use $a_{ij}b_{kl}=b_{kl}a_{ij}$: every product keeps the $A$-combination on the left. So they remain valid when $a_{ij}$ and $b_{ij}$ are themselves matrices. Split $n\times n$ matrices, with $n=2^k$, into four $\tfrac n2\times\tfrac n2$ blocks. Strassen's formulas compute $AB$ from 7 block products and 18 block additions. Apply the same idea to each block product.

Let $P(n)$ be the number of scalar multiplications. Then $P(1)=1$ and $P(n)=7P(n/2)$, so $P(2^k)=7^k$. Since $7=2^{\log_27}$,

$$7^k=\big(2^{\log_27}\big)^k=\big(2^k\big)^{\log_27}=n^{\log_27},\qquad \log_27\approx2.807.$$

| $n$ | 2 | 4 | 8 | 16 |
|---|---|---|---|---|
| naive $n^3$ | 8 | 64 | 512 | 4096 |
| Strassen $7^k$ | 7 | 49 | 343 | 2401 |

The additions satisfy $S(n)=7S(n/2)+18(n/2)^2$, which also grows like $n^{\log_27}$, so the total cost is $O(n^{\log_27})$. More generally, a decomposition of $\langle m,m,m\rangle$ into $r$ simple tensors gives an algorithm with exponent $\log_m r$. This is why the rank of matrix multiplication tensors is studied so closely.

:::check
How many scalar multiplications does fully recursive Strassen use for $8\times8$ matrices?
$8=2^3$, and each level multiplies the count by 7.
$7^3=343$, compared with $8^3=512$ for the naive method.
343

:::exercise
Verify $c_{22}=M_1-M_2+M_3+M_6$ by expanding.
Expand $M_6=(a_{21}-a_{11})(b_{11}+b_{12})$ into four terms first.
$M_1=a_{11}b_{11}+a_{11}b_{22}+a_{22}b_{11}+a_{22}b_{22}$, $-M_2=-a_{21}b_{11}-a_{22}b_{11}$, $M_3=a_{11}b_{12}-a_{11}b_{22}$, $M_6=a_{21}b_{11}+a_{21}b_{12}-a_{11}b_{11}-a_{11}b_{12}$. The terms $a_{11}b_{11}$, $a_{11}b_{22}$, $a_{22}b_{11}$, $a_{21}b_{11}$ and $a_{11}b_{12}$ cancel in pairs, leaving $a_{21}b_{12}+a_{22}b_{22}=c_{22}$.

:::exercise
Write the simple tensor in the decomposition of $\langle2,2,2\rangle$ that corresponds to $M_2$.
$M_2$ uses $a_{21}+a_{22}$ and $b_{11}$. It enters $c_{21}$ with $+1$ and $c_{22}$ with $-1$; transpose the output positions.
The first factor is $E_{21}+E_{22}$ and the second is $E_{11}$. The output $c_{21}$ contributes $+E_{12}$ and $c_{22}$ contributes $-E_{22}$. The term is $(E_{21}+E_{22})\otimes E_{11}\otimes(E_{12}-E_{22})$.

### Summary

- Strassen's algorithm multiplies $2\times2$ matrices with the seven products $M_1,\dots,M_7$.
- Read through the dictionary of the previous stage, it gives $\operatorname{rank}\langle2,2,2\rangle\le7$; the exact rank is 7 (Winograd; Hopcroft and Kerr, 1971).
- Because the formulas do not use commutativity, they apply to blocks, giving $7^k=n^{\log_27}$ multiplications for $n=2^k$.
- Lower tensor rank of $\langle m,m,m\rangle$ means a smaller exponent.

The next lecture explains why such decompositions can only be transported in one direction: local linear maps never increase rank.

## Restrictions: local maps never increase rank | restriction | Phép thu hẹp: ánh xạ cục bộ không bao giờ làm tăng hạng | Elementary proof

This lecture defines restriction: obtaining one tensor from another by applying a separate linear map at each site. It proves that restriction can never increase tensor rank or any flattening rank. It builds on [flattening and tensor rank](#flatten) and generalizes the two-site statement in [local maps and wires](#wires), which shows that a local map cannot raise the rank of a matrix.

### The definition

Let $U,V,W$ and $U',V',W'$ be finite-dimensional vector spaces over a field $F$. For linear maps $A:U'\to U$, $B:V'\to V$ and $C:W'\to W$, the map $A\otimes B\otimes C$ sends $u\otimes v\otimes w$ to $Au\otimes Bv\otimes Cw$ and is extended linearly to all of $U'\otimes V'\otimes W'$.

:::definition Restriction
Let $T\in U\otimes V\otimes W$ and $T'\in U'\otimes V'\otimes W'$. We say **$T$ is a restriction of $T'$**, and write $T\le T'$, if there are linear maps $A:U'\to U$, $B:V'\to V$, $C:W'\to W$ with
$T=(A\otimes B\otimes C)\,T'.$

In coordinates, with matrices $A=(A_{ii'})$, $B=(B_{jj'})$, $C=(C_{kk'})$:

$$T_{ijk}=\sum_{i',j',k'}A_{ii'}B_{jj'}C_{kk'}\,T'_{i'j'k'}.$$

This is three [contractions](#contraction), one at each site. The maps need not be invertible and the dimensions may differ. Restriction is transitive: if $T=(A\otimes B\otimes C)T'$ and $T'=(A'\otimes B'\otimes C')T''$, then $T=(AA'\otimes BB'\otimes CC')T''$.

:::example Two restrictions of the equality tensor
Let $G=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_1$.
(1) Take $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$, so $Ae_0=e_0$ and $Ae_1=0$, and $B=C=I_2$. Then $(A\otimes I\otimes I)G=e_0\otimes e_0\otimes e_0+0=e_0\otimes e_0\otimes e_0$.
(2) Take $A=B=I_2$ and $C=\begin{bmatrix}1&1\\1&2\end{bmatrix}$, so $Ce_0=e_0+e_1$ and $Ce_1=e_0+2e_1$. Then $(I\otimes I\otimes C)G=e_0\otimes e_0\otimes(e_0+e_1)+e_1\otimes e_1\otimes(e_0+2e_1)$, the tensor with slices $I_2$ and $\operatorname{diag}(1,2)$ from [the previous examples](#cprank).

### Tensor rank cannot increase

:::theorem Monotonicity of tensor rank
If $T\le T'$ then $\operatorname{rank}T\le\operatorname{rank}T'$.

:::proof
Let $r=\operatorname{rank}T'$ and write $T'=\sum_{t=1}^r u_t\otimes v_t\otimes w_t$. Apply $A\otimes B\otimes C$ and use linearity: $T=\sum_{t=1}^r Au_t\otimes Bv_t\otimes Cw_t$. This writes $T$ as a sum of $r$ simple tensors, so $\operatorname{rank}T\le r$.

The proof transports a decomposition forward through the maps. Nothing can be transported backward, because the maps may destroy information. Example (1) above lowered the rank from 2 to 1.

### Flattening ranks cannot increase

:::theorem Monotonicity of flattening rank
If $T=(A\otimes B\otimes C)T'$, then $T_{(1\mid23)}=A\,T'_{(1\mid23)}\,(B\otimes C)^{T}$, where $B\otimes C$ is the Kronecker product matrix with entries $(B\otimes C)_{(jk),(j'k')}=B_{jj'}C_{kk'}$. Consequently $\operatorname{rank}T_{(1\mid23)}\le\operatorname{rank}T'_{(1\mid23)}$, and the same holds for the other two flattenings.

:::proof
By the coordinate formula, $T_{i,(jk)}=\sum_{i'}A_{ii'}\sum_{(j'k')}T'_{i',(j'k')}B_{jj'}C_{kk'}$. The inner sum is the $(i',(jk))$ entry of $T'_{(1\mid23)}(B\otimes C)^T$, and the outer sum multiplies on the left by $A$. The rank of a product of matrices is at most the rank of each factor, as in [rank and kernel](#rank). The other flattenings are handled by permuting the roles of the sites.

This second theorem is sometimes stronger than the first, because tensor rank and flattening ranks are different invariants. Two tensors can have equal tensor rank while one has a smaller flattening rank across some cut; then the first cannot restrict to the second. The second exercise below gives an example.

### Every tensor of rank r comes from the unit tensor

:::definition Unit tensor
For $r\ge1$ let $f_1,\dots,f_r$ be the standard basis of $F^r$. The **unit tensor** of size $r$ is $\langle r\rangle=\sum_{l=1}^r f_l\otimes f_l\otimes f_l\in F^r\otimes F^r\otimes F^r$. For $r=2$, with $f_1,f_2$ renamed $e_0,e_1$, it is the equality tensor $G$.

:::theorem Rank through restriction
For every tensor $T$: $\operatorname{rank}T\le r$ if and only if $T\le\langle r\rangle$.

:::proof
If $T\le\langle r\rangle$ then $\operatorname{rank}T\le\operatorname{rank}\langle r\rangle\le r$ by monotonicity. Conversely, let $T=\sum_{l=1}^r u_l\otimes v_l\otimes w_l$ (pad with zero terms if the rank is smaller). Define $A:F^r\to U$ by $Af_l=u_l$, and $B$, $C$ by $Bf_l=v_l$, $Cf_l=w_l$. Then $(A\otimes B\otimes C)\langle r\rangle=\sum_lAf_l\otimes Bf_l\otimes Cf_l=T$.

So tensor rank has a second description: it is the size of the smallest unit tensor from which $T$ can be obtained by local linear maps. This is the form in which rank enters tensor networks. In [local maps and wires](#wires) a wire is the two-site tensor $E_r$, and sites apply local maps. A cheap shared resource followed by local processing is exactly a restriction, and this lecture shows that such processing can only lose rank.

:::check
Apply $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ at site 1 (and the identity at sites 2 and 3) to $W=e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1$. What is the tensor rank of the result?
$A$ kills $e_1$ at site 1. The result is $e_0$ times a two-site tensor.
The result is $e_0\otimes(e_1\otimes e_0+e_0\otimes e_1)$, a sum of two simple tensors. The flattening across site 2 has rows $(0,1,0,0)$ and $(1,0,0,0)$ in column order $(i,k)=00,01,10,11$, of rank 2. So the rank is 2.
2

:::exercise
Show explicitly that $W\le\langle3\rangle$, and explain why $W\not\le\langle2\rangle$.
Send the three basis vectors $f_1,f_2,f_3$ to the factors of the three terms of $W$.
Define $Af_1=e_1,\;Af_2=e_0,\;Af_3=e_0$; $Bf_1=e_0,\;Bf_2=e_1,\;Bf_3=e_0$; $Cf_1=e_0,\;Cf_2=e_0,\;Cf_3=e_1$. Then $(A\otimes B\otimes C)\langle3\rangle=e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1=W$. If $W\le\langle2\rangle$, the rank theorem would give $\operatorname{rank}W\le2$, contradicting $\operatorname{rank}W=3$ from the tensor rank examples lecture.

:::exercise
Let $T=e_0\otimes(e_0\otimes e_0+e_1\otimes e_1)$ and $G=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_1$. Both have tensor rank 2. Show that $G$ is not a restriction of $T$.
Compare the flattenings across site 1.
$T_{(1\mid23)}$ has a single nonzero row $(1,0,0,1)$, so its rank is 1. $G_{(1\mid23)}=\begin{bmatrix}1&0&0&0\\0&0&0&1\end{bmatrix}$ has rank 2. If $G=(A\otimes B\otimes C)T$, flattening monotonicity would give $2\le1$, which is false. Tensor rank alone could not decide this, since both ranks are 2.

### Summary

- $T\le T'$ means $T=(A\otimes B\otimes C)T'$ for linear maps applied separately at each site.
- Restriction never increases tensor rank: decompositions are pushed forward through the maps.
- Restriction never increases any flattening rank, because $T_{(1\mid23)}=A\,T'_{(1\mid23)}(B\otimes C)^T$.
- $\operatorname{rank}T\le r$ exactly when $T$ is a restriction of the unit tensor $\langle r\rangle$.

## Subrank and the direction of a local map | subrank | Hạng dưới và chiều của ánh xạ cục bộ | Established

Given a tensor $T$, how many independent choices can three sites share after each site applies its own linear map? The [restriction](#restriction) symbol tells us which way to read this question. Write $S\le T$ when local maps turn $T$ into $S$.

:::definition Rank and subrank
Fix a field and write $D_r=\langle r\rangle=\sum_{i=1}^r e_i\otimes e_i\otimes e_i$. For nonzero $T$ define
$$R(T)=\min\{r:T\le D_r\},\qquad Q(T)=\max\{r:D_r\le T\}.$$
Rank counts the smallest diagonal input that suffices. **Subrank** counts the largest diagonal output we can extract. Set both to zero for the zero tensor.

### A tensor with two different answers

Take $T=e_0\otimes(e_0\otimes e_0+e_1\otimes e_1)$. The second and third sites share a bit. The first site always has the same vector.

:::theorem Bounds from any cut
For every nontrivial cut $C$, with flattening matrix $T_C$,
$$Q(T)\le\operatorname{rank}(T_C)\le R(T).$$

:::proof
Flatten $D_{Q(T)}\le T\le D_{R(T)}$. Local maps cannot raise matrix rank and each $D_r$ has exactly $r$ independent rows after removing zero rows.

The first cut has rank one, and keeping the all-zero coordinate gives $D_1$. The second cut has rank two, and the displayed sum has two simple terms. Hence $Q(T)=1$ and $R(T)=2$.

### Many copies at once

:::note Notation
- $T^{\otimes k}$ is the tensor product of $k$ copies of $T$, grouped by site: site $1$ holds the first index of every copy, site $2$ the second, and so on. It has as many sites as $T$, with larger dimensions.
- $\lim_{k\to\infty}a_k$ is the number that $a_k$ approaches as $k$ grows without bound.
- The **supremum** of a set of numbers, written $\sup$, is the smallest number that is at least as large as every element. It need not belong to the set: the supremum of $1-1/k$ over $k\ge1$ is $1$.

For nonzero $T$, put $a_k=\log_2 Q(T^{\otimes k})$. Regroup all copies at each site before applying the local maps. Independent extractions multiply their output sizes because $D_u\otimes D_v$ becomes $D_{uv}$ by indexing with pairs. Thus $a_{k+l}\ge a_k+a_l$.

:::definition Asymptotic subrank
$$\widetilde Q(T)=\lim_{k\to\infty}Q(T^{\otimes k})^{1/k}.$$
Its base-two logarithm measures the limiting number of shared bits per copy.

Why does the limit exist? Set $a_0=0$. Fix $h\ge1$ and write $k=mh+r$ with $0\le r<h$. We can discard the last $r$ copies by selecting a nonzero coefficient and rescaling, so $a_k\ge ma_h$. As $k$ grows, $mh/k\to1$. Thus the lower limit of $a_k/k$ is at least $a_h/h$ for every $h$. The upper limit is at most the supremum of these ratios, finite because a site of dimension $d$ gives at most $d^k$ independent rows. The two limits agree.

:::check
If $D_5\le T$ and $D_3\le U$, what output size do the two given maps guarantee together on $T\otimes U$?
Index the output by pairs.
There are $5\cdot3=15$ pairs. A joint map might do better.
15

:::exercise
For the example above, determine $Q(T^{\otimes k})$ for every positive $k$.
Follow the first site through the tensor power.
Its only vector is $e_0^{\otimes k}$, so the first cut still has rank one. Selecting one nonzero entry gives equality. Later the [triangle construction](#triangle-rate) uses three varying sites.
