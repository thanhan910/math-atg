# 2. Matrix decomposition | How complicated matrices arise from simple rank-one pieces

## Rank-one matrices and outer products | rankone | Ma trận hạng một và tích ngoài | Established

This lecture opens the stage on matrix decomposition. It defines the outer product $uv^T$ of two vectors and shows that these are exactly the matrices of rank one. It builds on [Rank and kernel](#rank) and on the column space from [Linear combinations and span](#lincomb). Rank-one matrices are the building blocks for every decomposition in this stage, and their three-index analogue defines tensor rank in stage 4.

### The outer product

Let $u\in\mathbb{R}^m$ and $v\in\mathbb{R}^n$ be column vectors. Then $u$ is an $m\times1$ matrix and $v^T$ is a $1\times n$ matrix. Their matrix product is defined and has shape $m\times n$.

:::definition Outer product
The **outer product** of $u\in\mathbb{R}^m$ and $v\in\mathbb{R}^n$ is the $m\times n$ matrix $uv^T$ with entries $(uv^T)_{ij}=u_iv_j$.

The entry formula comes from the product rule $(AB)_{ij}=\sum_k A_{ik}B_{kj}$ in [Multiplying two matrices](#product). Here the inner index $k$ takes only one value, so the sum has one term: $u_i\cdot v_j$.

:::example A 3×2 outer product
Take $u=(1,2,3)$ and $v=(4,5)$. Each entry is $u_iv_j$, so

$$uv^T=\begin{bmatrix}1\\2\\3\end{bmatrix}\begin{bmatrix}4&5\end{bmatrix}=\begin{bmatrix}1\cdot4&1\cdot5\\2\cdot4&2\cdot5\\3\cdot4&3\cdot5\end{bmatrix}=\begin{bmatrix}4&5\\8&10\\12&15\end{bmatrix}.$$

Read this matrix two ways. Column $j$ is $v_j u$: the first column is $4u=(4,8,12)$ and the second is $5u=(5,10,15)$. Row $i$ is $u_i v^T$: the second row is $2(4,5)=(8,10)$. Every column is a multiple of the single vector $u$, and every row is a multiple of the single row $v^T$.

The outer product is different from the dot product $u^Tv$, which needs $m=n$ and gives a $1\times1$ matrix, that is, a number. The order of the factors decides which one we get.

### Rank-one matrices are exactly the outer products

Recall that the rank of a matrix is the dimension of its column space.

:::theorem Characterization of rank one
An $m\times n$ matrix $A$ has rank $1$ if and only if $A=uv^T$ for some nonzero $u\in\mathbb{R}^m$ and nonzero $v\in\mathbb{R}^n$.

:::proof
Suppose $A=uv^T$ with $u\neq0$ and $v\neq0$. Column $j$ of $A$ is $v_ju$, so the column space is contained in the line spanned by $u$. Some $v_j\neq0$, so column $j$ is the nonzero vector $v_ju$. The column space is therefore exactly that line, of dimension $1$.
Conversely, suppose $\operatorname{rank}A=1$. The column space is a line, so it equals $\operatorname{span}(u)$ for some nonzero $u$. Each column $a_j$ lies in this line, so $a_j=v_ju$ for a unique number $v_j$. Put $v=(v_1,\dots,v_n)$. Then column $j$ of $uv^T$ is $v_ju=a_j$ for every $j$, so $A=uv^T$. Since $A\neq0$, some $v_j\neq0$, so $v\neq0$.

The factors are not unique. For any number $c\neq0$, $(cu)(v/c)^T=uv^T$. In the example, $u=(2,4,6)$ and $v=(2,2.5)$ give the same matrix.

:::example Recognizing rank one
The matrix $\begin{bmatrix}2&6\\3&9\end{bmatrix}$ has second column $3$ times the first, so it has rank one: it equals $(2,3)(1,3)^T$. The matrix $\begin{bmatrix}1&2\\3&4\end{bmatrix}$ does not: $(2,4)$ is not a multiple of $(1,3)$ because $2/1\neq4/3$.

A $2\times2$ matrix $\begin{bmatrix}a&b\\c&d\end{bmatrix}$ has rank at most one exactly when $ad-bc=0$. In general a nonzero matrix has rank one exactly when all its $2\times2$ minors vanish, a fact connected to [Determinants and minors](#minors).

### Storage

An $m\times n$ matrix has $mn$ entries. A rank-one matrix is determined by the $m+n$ numbers in $u$ and $v$.

| Shape | Entries $mn$ | Numbers in $u,v$: $m+n$ |
|---|---|---|
| $3\times2$ | $6$ | $5$ |
| $10\times10$ | $100$ | $20$ |
| $1000\times1000$ | $1\,000\,000$ | $2000$ |

A sum of $r$ rank-one matrices needs $r(m+n)$ numbers. When $r$ is small compared with $m$ and $n$ this is much less than $mn$. This is the reason low-rank structure matters in computation, and it is the starting point of [Low-rank approximation](#lowrank).

### Sums of rank-one matrices

:::theorem Rank is subadditive over rank-one terms
If $A=u_1v_1^T+\dots+u_rv_r^T$, then $\operatorname{rank}A\le r$.

:::proof
Column $j$ of $A$ is $(v_1)_ju_1+\dots+(v_r)_ju_r$, the sum of column $j$ of each term. So every column of $A$ lies in $\operatorname{span}(u_1,\dots,u_r)$. The column space of $A$ is contained in a span of $r$ vectors, whose dimension is at most $r$.

:::example Two terms, rank two
The identity $I_2$ is a sum of two outer products of standard basis vectors.

$$\begin{bmatrix}1\\0\end{bmatrix}\begin{bmatrix}1&0\end{bmatrix}+\begin{bmatrix}0\\1\end{bmatrix}\begin{bmatrix}0&1\end{bmatrix}=\begin{bmatrix}1&0\\0&0\end{bmatrix}+\begin{bmatrix}0&0\\0&1\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}.$$

The identity $I_2$ has rank $2$, so here the bound $r=2$ is reached. A sum can also have smaller rank than the number of terms: $uv^T+uw^T=u(v+w)^T$ has rank at most one.

The theorem gives one half of a description of rank by rank-one terms. Define $r_{\min}(A)$ as the least number $r$ such that $A$ is a sum of $r$ rank-one matrices (with $r_{\min}(0)=0$).

:::theorem Rank as the least number of rank-one terms
For every matrix $A$, $\operatorname{rank}A=r_{\min}(A)$.

*Proof of $\operatorname{rank}A\le r_{\min}(A)$.* Write $A$ as a sum of $r_{\min}(A)$ rank-one terms and apply the previous theorem.

*Proof sketch of $r_{\min}(A)\le\operatorname{rank}A$.* Let $s=\operatorname{rank}A$ and choose a basis $c_1,\dots,c_s$ of the column space. Each column $a_j$ is a combination $a_j=\sum_k R_{kj}c_k$. Collect the coefficients into rows $\rho_k=(R_{k1},\dots,R_{kn})$. Then $A=c_1\rho_1+\dots+c_s\rho_s$, a sum of $s$ outer products. The next lecture carries this out concretely with elimination, as the factorization $A=CR$.

This description of rank is the one that generalizes. For arrays with three indices, column spaces are no longer enough, and tensor rank is *defined* as the least number of rank-one terms; see [Flattening and tensor rank](#flatten).

:::check
How many numbers are needed to store a $50\times30$ matrix of rank one as $u$ and $v$?
Count the entries of $u\in\mathbb{R}^{50}$ and $v\in\mathbb{R}^{30}$.
We need $50+30=80$ numbers, compared with $50\cdot30=1500$ entries.
80

:::exercise
Write $A=\begin{bmatrix}3&-6&9\\-1&2&-3\end{bmatrix}$ as an outer product $uv^T$, and give the entry $(uv^T)_{23}$ from your factors.
Every column should be a multiple of the first column.
The columns are $(3,-1)$, $(-6,2)=-2(3,-1)$ and $(9,-3)=3(3,-1)$. So $A=uv^T$ with $u=(3,-1)$ and $v=(1,-2,3)$. Then $(uv^T)_{23}=u_2v_3=(-1)(3)=-3$, which matches the entry of $A$ in row 2, column 3.

:::exercise
Show that $u_1v_1^T+u_2v_2^T$ with $u_1=(1,1)$, $v_1=(1,0)$, $u_2=(1,-1)$, $v_2=(0,1)$ has rank $2$, and explain why no single outer product equals it.
Compute the sum and its determinant.
The first term is $\begin{bmatrix}1&0\\1&0\end{bmatrix}$ and the second is $\begin{bmatrix}0&1\\0&-1\end{bmatrix}$. Their sum is $\begin{bmatrix}1&1\\1&-1\end{bmatrix}$, with determinant $1\cdot(-1)-1\cdot1=-2\neq0$, so the columns are independent and the rank is $2$. Every outer product has rank at most one, so the sum cannot be a single outer product.

### Summary

- The outer product $uv^T$ is the $m\times n$ matrix with entries $u_iv_j$; its columns are multiples of $u$ and its rows are multiples of $v^T$.
- A matrix has rank one exactly when it equals $uv^T$ with $u,v$ nonzero.
- Storing $uv^T$ takes $m+n$ numbers instead of $mn$.
- A sum of $r$ rank-one matrices has rank at most $r$.
- The rank equals the least number of rank-one terms needed to write the matrix.

The next lecture, on the rank factorization $A=CR$, uses the outer-product view of a sum to finish the proof that rank equals the least number of rank-one terms.

## Rank factorization A = CR | factor | Phân tích hạng A = CR | Established

This lecture shows that every $m\times n$ matrix $A$ of rank $r$ factors as $A=CR$, where $C$ is $m\times r$ and $R$ is $r\times n$. The factors are computed by the elimination of [Solving systems by elimination](#elimination). Reading the product $CR$ as a sum of outer products completes the proof, begun in [Rank-one matrices and outer products](#rankone), that rank equals the least number of rank-one terms.

### The statement

:::definition Rank factorization
Let $A$ be an $m\times n$ matrix of rank $r\ge1$. A **rank factorization** of $A$ is a product $A=CR$ with $C$ of shape $m\times r$ and $R$ of shape $r\times n$.

In the version we construct, $C$ consists of the pivot columns of $A$, and $R$ consists of the nonzero rows of the reduced row echelon form of $A$.

:::theorem Column–row factorization
Let $A$ have rank $r\ge1$. Let $C$ be the $m\times r$ matrix formed by the pivot columns of $A$, in their original order. Let $R$ be the $r\times n$ matrix formed by the nonzero rows of the reduced row echelon form of $A$. Then $A=CR$.

The proof is in the last section. First we compute an example in full.

### A worked 3×4 example

Take

$$A=\begin{bmatrix}1&2&0&3\\2&4&1&8\\3&6&1&11\end{bmatrix}.$$

**Step 1: eliminate below the first pivot.** The first pivot is the $1$ in row 1, column 1. Replace row 2 by row 2 minus $2\times$ row 1: $(2-2,\;4-4,\;1-0,\;8-6)=(0,0,1,2)$. Replace row 3 by row 3 minus $3\times$ row 1: $(3-3,\;6-6,\;1-0,\;11-9)=(0,0,1,2)$.

$$\begin{bmatrix}1&2&0&3\\0&0&1&2\\0&0&1&2\end{bmatrix}.$$

**Step 2: find the next pivot.** Column 2 has zeros in rows 2 and 3, so column 2 has no pivot. Column 3 has the entry $1$ in row 2: this is the second pivot. Replace row 3 by row 3 minus row 2: $(0,0,0,0)$.

$$\begin{bmatrix}1&2&0&3\\0&0&1&2\\0&0&0&0\end{bmatrix}.$$

**Step 3: check reduced form.** Both pivots equal $1$. Above the pivot in column 3 the entry is already $0$. So this is the reduced row echelon form. There are $2$ pivots, in columns 1 and 3, and $\operatorname{rank}A=2$.

**Step 4: read off $C$ and $R$.** $C$ takes columns 1 and 3 of the *original* $A$. $R$ takes the two nonzero rows of the reduced form.

$$C=\begin{bmatrix}1&0\\2&1\\3&1\end{bmatrix},\quad R=\begin{bmatrix}1&2&0&3\\0&0&1&2\end{bmatrix}.$$

**Step 5: verify.** Row $i$ of $CR$ is $C_{i1}\cdot(\text{row 1 of }R)+C_{i2}\cdot(\text{row 2 of }R)$.

- Row 1: $1\cdot(1,2,0,3)+0\cdot(0,0,1,2)=(1,2,0,3)$.
- Row 2: $2\cdot(1,2,0,3)+1\cdot(0,0,1,2)=(2,4,1,8)$.
- Row 3: $3\cdot(1,2,0,3)+1\cdot(0,0,1,2)=(3,6,1,11)$.

These are the rows of $A$. The matrix $A$ had $12$ entries; $C$ and $R$ together have $6+8=14$, but $R$ always contains an $r\times r$ identity in its pivot columns, so only $6+4=10$ numbers carry information. The saving grows with the size of the matrix.

### What the entries of R mean

Column $j$ of $CR$ is $C$ times column $j$ of $R$, that is, a combination of the columns of $C$. So column $j$ of $R$ lists the coefficients that express column $j$ of $A$ in terms of the pivot columns.

| Column of $A$ | Column of $R$ | Relation in $A$ |
|---|---|---|
| $a_1=(1,2,3)$ | $(1,0)$ | $a_1=1\cdot a_1$ |
| $a_2=(2,4,6)$ | $(2,0)$ | $a_2=2a_1$ |
| $a_3=(0,1,1)$ | $(0,1)$ | $a_3=1\cdot a_3$ |
| $a_4=(3,8,11)$ | $(3,2)$ | $a_4=3a_1+2a_3$ |

Check the last row: $3(1,2,3)+2(0,1,1)=(3,6,9)+(0,2,2)=(3,8,11)$.

### Why A = CR always holds

:::proof
Let $p_1<\dots<p_r$ be the pivot columns and let $R_0$ be the full reduced row echelon form of $A$, so $R$ is $R_0$ without its zero rows. Row operations preserve the solutions of $Ax=0$, so a vector $x$ satisfies $Ax=0$ exactly when $R_0x=0$. In other words, a linear relation $\sum_j x_ja_j=0$ holds among the columns of $A$ exactly when the same relation holds among the columns of $R_0$.
In $R_0$, pivot column $p_k$ is the standard vector $e_k$. Any column $j$ of $R_0$ has zeros below row $r$, so it equals $\sum_{k=1}^rR_{kj}e_k$, that is, $\sum_kR_{kj}(\text{column }p_k\text{ of }R_0)$. This is a linear relation among columns of $R_0$, so the same relation holds in $A$: $a_j=\sum_{k=1}^rR_{kj}a_{p_k}=C\,(\text{column }j\text{ of }R)$. Since this holds for every $j$, $A=CR$.

### Completing the rank-one count

Write $c_k$ for column $k$ of $C$ and $\rho_k$ for row $k$ of $R$. Entry $(i,j)$ of $CR$ is $\sum_kC_{ik}R_{kj}$, which is the $(i,j)$ entry of $\sum_k c_k\rho_k$. So any product of an $m\times r$ and an $r\times n$ matrix is a sum of $r$ outer products:

$$CR=c_1\rho_1+c_2\rho_2+\dots+c_r\rho_r.$$

For the example,

$$A=\begin{bmatrix}1\\2\\3\end{bmatrix}\begin{bmatrix}1&2&0&3\end{bmatrix}+\begin{bmatrix}0\\1\\1\end{bmatrix}\begin{bmatrix}0&0&1&2\end{bmatrix}=\begin{bmatrix}1&2&0&3\\2&4&0&6\\3&6&0&9\end{bmatrix}+\begin{bmatrix}0&0&0&0\\0&0&1&2\\0&0&1&2\end{bmatrix}.$$

:::theorem Rank equals the least number of rank-one terms
For every nonzero matrix $A$, the least $r$ such that $A$ is a sum of $r$ rank-one matrices equals $\operatorname{rank}A$.

:::proof
A sum of $r$ rank-one matrices has rank at most $r$ (previous lecture), so at least $\operatorname{rank}A$ terms are needed. The factorization $A=CR$ writes $A$ as a sum of exactly $\operatorname{rank}A$ outer products $c_k\rho_k$. Each term is nonzero, because $c_k$ is a nonzero pivot column and $\rho_k$ is a nonzero row, so each term has rank one.

Every rank factorization $A=C'R'$, not only the pivot one, gives such a minimal decomposition. Conversely, a decomposition of $A$ into $r=\operatorname{rank}A$ rank-one terms $u_kv_k^T$ gives a rank factorization with $C'=[u_1\cdots u_r]$ and $R'$ the matrix with rows $v_k^T$. For tensors with three indices the second description survives and the first does not: there is no elimination that computes tensor rank, as discussed in [Flattening and tensor rank](#flatten).

:::check
A $5\times7$ matrix has rank $3$. How many columns does $C$ have in its rank factorization $A=CR$?
$C$ collects the pivot columns, and there are as many pivots as the rank.
$C$ has shape $5\times3$, so it has $3$ columns; $R$ has shape $3\times7$.
3

:::exercise
Find the rank factorization $A=CR$ of $A=\begin{bmatrix}1&3&2\\2&6&5\end{bmatrix}$ and verify it.
Eliminate below the first pivot, then clear above the second pivot.
Row 2 minus $2\times$ row 1 gives $(0,0,1)$. The pivots are in columns 1 and 3. Row 1 minus $2\times$ row 2 gives $(1,3,0)$. So $R=\begin{bmatrix}1&3&0\\0&0&1\end{bmatrix}$ and $C=\begin{bmatrix}1&2\\2&5\end{bmatrix}$ (columns 1 and 3 of $A$). Check: row 1 of $CR$ is $1(1,3,0)+2(0,0,1)=(1,3,2)$ and row 2 is $2(1,3,0)+5(0,0,1)=(2,6,5)$.

:::exercise
Write $A=\begin{bmatrix}1&2\\2&4\\3&6\end{bmatrix}$ as $CR$ and as a single outer product. What is $r_{\min}(A)$?
Compare the second column with the first.
Row 2 minus $2\times$ row 1 and row 3 minus $3\times$ row 1 give zero rows, so the reduced form has one nonzero row $(1,2)$ and the only pivot is in column 1. Then $C=(1,2,3)^T$ and $R=\begin{bmatrix}1&2\end{bmatrix}$, so $A=CR=(1,2,3)(1,2)^T$, a single outer product. The rank is $1$ and $r_{\min}(A)=1$.

### Summary

- Every matrix of rank $r$ factors as $A=CR$ with $C$ of shape $m\times r$ and $R$ of shape $r\times n$.
- $C$ is formed by the pivot columns of $A$; $R$ is formed by the nonzero rows of the reduced row echelon form.
- Column $j$ of $R$ gives the coefficients expressing column $j$ of $A$ in the pivot columns.
- $CR$ equals the sum of the $r$ outer products (column $k$ of $C$)(row $k$ of $R$).
- Therefore the rank equals the least number of rank-one terms; this is the definition that extends to tensors.

The next lecture, on inner products and orthogonality, gives a second way to choose a basis of the column space, one whose vectors are perpendicular unit vectors.

## Inner products, orthogonality and projections | orthogonal | Tích vô hướng, tính trực giao và phép chiếu | Established

This lecture adds lengths and angles to $\mathbb{R}^n$. It defines the dot product, proves the Cauchy–Schwarz inequality, and uses perpendicular unit vectors to project a vector onto a line or a subspace. It builds on the dot product of a row and a column from [A matrix as a rule](#maps) and on bases from [Span, basis and dimension](#basis).

### Dot product, length and angle

:::definition Dot product and length
For $u,v\in\mathbb{R}^n$ the **dot product** is $u\cdot v=u^Tv=u_1v_1+\dots+u_nv_n$. The **length** (Euclidean norm) of $u$ is $\lVert u\rVert=\sqrt{u\cdot u}$.

The dot product is symmetric ($u\cdot v=v\cdot u$) and linear in each argument: $(au+bw)\cdot v=a(u\cdot v)+b(w\cdot v)$. Also $u\cdot u=u_1^2+\dots+u_n^2\ge0$, with equality only when $u=0$.

$$u=\begin{bmatrix}1\\2\\2\end{bmatrix}:\quad u\cdot u=1+4+4=9,\quad \lVert u\rVert=3.$$

:::definition Orthogonal
Vectors $u$ and $v$ are **orthogonal**, written $u\perp v$, if $u\cdot v=0$.

For example, $(1,1,0)\cdot(1,-1,2)=1-1+0=0$. If $u\perp v$, then expanding gives $\lVert u+v\rVert^2=\lVert u\rVert^2+2u\cdot v+\lVert v\rVert^2=\lVert u\rVert^2+\lVert v\rVert^2$. This is the Pythagorean theorem in $\mathbb{R}^n$.

### The Cauchy–Schwarz inequality

:::note Notation
Single bars around a number give its absolute value: $|{-3}|=|3|=3$. Double bars around a vector give its length: $\lVert(3,4)\rVert=5$.

:::theorem Cauchy–Schwarz
For all $u,v\in\mathbb{R}^n$, $|u\cdot v|\le\lVert u\rVert\,\lVert v\rVert$. Equality holds exactly when one vector is a scalar multiple of the other.

:::proof
If $v=0$ both sides are $0$. Let $v\neq0$. For every real $t$, $0\le\lVert u-tv\rVert^2=\lVert u\rVert^2-2t(u\cdot v)+t^2\lVert v\rVert^2$. Choose $t=(u\cdot v)/\lVert v\rVert^2$. The right side becomes $\lVert u\rVert^2-2(u\cdot v)^2/\lVert v\rVert^2+(u\cdot v)^2/\lVert v\rVert^2=\lVert u\rVert^2-(u\cdot v)^2/\lVert v\rVert^2$. So $(u\cdot v)^2\le\lVert u\rVert^2\lVert v\rVert^2$. Take square roots. Equality forces $\lVert u-tv\rVert=0$, that is, $u=tv$.

Cauchy–Schwarz says that $(u\cdot v)/(\lVert u\rVert\lVert v\rVert)$ lies between $-1$ and $1$ when $u,v\neq0$. This allows the definition of the **angle** $\theta\in[0,\pi]$ between nonzero vectors by

$$\cos\theta=\frac{u\cdot v}{\lVert u\rVert\,\lVert v\rVert}.$$

For $u=(1,0)$ and $v=(1,1)$: $u\cdot v=1$, $\lVert u\rVert=1$, $\lVert v\rVert=\sqrt2$, so $\cos\theta=1/\sqrt2$ and $\theta=\pi/4$. Orthogonal nonzero vectors have $\cos\theta=0$, so $\theta=\pi/2$.

### Orthonormal bases and projection onto a line

:::definition Orthonormal list
Vectors $q_1,\dots,q_k$ are **orthonormal** if $q_i\cdot q_j=0$ for $i\neq j$ and $\lVert q_i\rVert=1$ for every $i$. An orthonormal list that is a basis of a subspace $W$ is an **orthonormal basis** of $W$.

An orthonormal list is independent. If $\sum_ic_iq_i=0$, take the dot product with $q_j$: every term with $i\neq j$ vanishes and the term $i=j$ gives $c_j$, so $c_j=0$. The same computation finds coordinates: if $x=\sum_ic_iq_i$ then $c_j=x\cdot q_j$. With an orthonormal basis, coordinates are dot products and no system has to be solved.

:::definition Projection onto a line
Let $a\neq0$. The **projection** of $b$ onto the line spanned by $a$ is $p=\dfrac{a\cdot b}{a\cdot a}\,a$.

The point of this formula is that the residual $b-p$ is orthogonal to $a$: $a\cdot(b-p)=a\cdot b-\frac{a\cdot b}{a\cdot a}(a\cdot a)=0$.

:::example Projecting (3,1) onto the line through (1,1)
Here $a\cdot b=3+1=4$ and $a\cdot a=2$, so $p=2(1,1)=(2,2)$. The residual is $b-p=(1,-1)$, and $(1,-1)\cdot(1,1)=0$.

The projection $p$ is the closest point to $b$ on the line. For any other point $ta$ on the line, $b-ta=(b-p)+(p-ta)$ is a sum of orthogonal vectors, so by Pythagoras $\lVert b-ta\rVert^2=\lVert b-p\rVert^2+\lVert p-ta\rVert^2\ge\lVert b-p\rVert^2$.

### Gram–Schmidt and projection onto a subspace

Gram–Schmidt turns an independent list $a_1,\dots,a_k$ into an orthonormal list with the same span. At each step, subtract from the next vector its projections onto the vectors already built, then divide by the length.

:::example Gram–Schmidt on two vectors in R^3
Take $a_1=(1,1,0)$ and $a_2=(1,0,1)$.
Step 1: $\lVert a_1\rVert=\sqrt2$, so $q_1=\frac{1}{\sqrt2}(1,1,0)$.
Step 2: $a_2\cdot q_1=\frac{1}{\sqrt2}(1+0+0)=\frac{1}{\sqrt2}$. Subtract the projection: $w=a_2-(a_2\cdot q_1)q_1=(1,0,1)-\frac12(1,1,0)=(\frac12,-\frac12,1)$.
Step 3: $\lVert w\rVert^2=\frac14+\frac14+1=\frac32$. So $q_2=w/\sqrt{3/2}=\frac{1}{\sqrt6}(1,-1,2)$.
Check: $q_1\cdot q_2=\frac{1}{\sqrt{12}}(1-1+0)=0$ and $\lVert q_2\rVert^2=\frac{1+1+4}{6}=1$.

If $q_1,\dots,q_k$ is an orthonormal basis of a subspace $W$, the **projection** of $b$ onto $W$ is

$$p=(b\cdot q_1)q_1+\dots+(b\cdot q_k)q_k.$$

The residual $b-p$ is orthogonal to every $q_j$, because $q_j\cdot(b-p)=b\cdot q_j-b\cdot q_j=0$. Hence it is orthogonal to all of $W$, and by the same Pythagoras argument $p$ is the point of $W$ closest to $b$.

:::example Projecting (1,2,3) onto the plane spanned by a_1 and a_2
With $b=(1,2,3)$: $b\cdot q_1=\frac{3}{\sqrt2}$ and $b\cdot q_2=\frac{1-2+6}{\sqrt6}=\frac{5}{\sqrt6}$.
So $p=\frac32(1,1,0)+\frac56(1,-1,2)=(\frac{14}{6},\frac{4}{6},\frac{10}{6})=(\frac73,\frac23,\frac53)$.
The residual is $b-p=(-\frac43,\frac43,\frac43)$. Check: $(-\frac43,\frac43,\frac43)\cdot(1,1,0)=0$ and $(-\frac43,\frac43,\frac43)\cdot(1,0,1)=0$.

### Orthogonal matrices preserve length

:::definition Orthogonal matrix
A square matrix $Q$ is **orthogonal** if $Q^TQ=I$, that is, its columns are orthonormal.

For such $Q$ and every $x$, $\lVert Qx\rVert^2=(Qx)^T(Qx)=x^TQ^TQx=x^Tx=\lVert x\rVert^2$. The same computation shows $(Qx)\cdot(Qy)=x\cdot y$, so angles are preserved as well. A square $Q$ with $Q^TQ=I$ is invertible with $Q^{-1}=Q^T$.

$$Q=\begin{bmatrix}3/5&-4/5\\4/5&3/5\end{bmatrix},\quad Q\begin{bmatrix}1\\2\end{bmatrix}=\begin{bmatrix}3/5-8/5\\4/5+6/5\end{bmatrix}=\begin{bmatrix}-1\\2\end{bmatrix}.$$

Both $(1,2)$ and $(-1,2)$ have length $\sqrt5$. Orthogonal matrices are the changes of coordinates that do not distort measurements. The Frobenius norm in [Measuring an error](#norms) and the singular value decomposition later in this stage rely on this.

:::check
What is the length of the projection of $(3,4)$ onto the line spanned by $(1,0)$?
Compute $\frac{a\cdot b}{a\cdot a}a$ with $a=(1,0)$.
$a\cdot b=3$ and $a\cdot a=1$, so $p=(3,0)$, of length $3$.
3

:::exercise
Find the angle between $u=(1,1,0)$ and $v=(0,1,1)$, and project $v$ onto the line spanned by $u$.
Compute $u\cdot v$ and both lengths.
$u\cdot v=0+1+0=1$ and $\lVert u\rVert=\lVert v\rVert=\sqrt2$, so $\cos\theta=1/2$ and $\theta=\pi/3$. The projection is $\frac{u\cdot v}{u\cdot u}u=\frac12(1,1,0)=(\frac12,\frac12,0)$; the residual $(-\frac12,\frac12,1)$ satisfies $(-\frac12,\frac12,1)\cdot(1,1,0)=0$.

:::exercise
Prove that if $Q$ is orthogonal then $\lVert QA\rVert_F=\lVert A\rVert_F$ for every matrix $A$ with the right number of rows.
The squared Frobenius norm is the sum of the squared lengths of the columns.
Column $j$ of $QA$ is $Qa_j$, where $a_j$ is column $j$ of $A$. Orthogonal matrices preserve length, so $\lVert Qa_j\rVert^2=\lVert a_j\rVert^2$. Summing over $j$ gives $\lVert QA\rVert_F^2=\sum_j\lVert Qa_j\rVert^2=\sum_j\lVert a_j\rVert^2=\lVert A\rVert_F^2$. Take square roots.

### Summary

- The dot product $u\cdot v=\sum_iu_iv_i$ defines length $\lVert u\rVert=\sqrt{u\cdot u}$ and orthogonality $u\cdot v=0$.
- Cauchy–Schwarz, $|u\cdot v|\le\lVert u\rVert\lVert v\rVert$, makes the angle formula well defined.
- In an orthonormal basis, coordinates are dot products; projection onto a subspace is $\sum_j(b\cdot q_j)q_j$ and gives the closest point.
- Gram–Schmidt produces an orthonormal basis with the same span as an independent list.
- Orthogonal matrices satisfy $Q^TQ=I$ and preserve lengths and angles.

The next lecture, on measuring an error, uses orthonormal bases to compute the Frobenius norm of a matrix in any perpendicular coordinate system.

## Measuring an error | norms | Đo độ lớn của sai số

An error matrix contains many numbers. To express the statement “this whole error is small”, choose a rule for combining their sizes. We need one rule that works in every dimension.

### From Pythagoras to arrays

:::note Notation
$\sum_{i,j}$ adds over every pair $(i,j)$, here over all entries of the matrix. $\prod_{j=1}^{s}c_j$ is the product $c_1c_2\cdots c_s$, just as $\sum$ is used for a sum.

The Euclidean length of $(3,4)$ is $\sqrt{3^2+4^2}=5$. The **Frobenius norm** treats all entries of a matrix as one long vector.

$$\Vert L\Vert_F=\sqrt{\sum_{i,j}|L_{ij}|^2}.$$

An identity matrix $I_d$ has exactly $d$ ones, so its norm is $\sqrt{d}$. One mistaken diagonal entry of magnitude one has absolute error one and relative error $1/\sqrt{d}$. A mistake of one at every diagonal entry has relative error one. Keep track of the reference size.

### Rotate the measuring directions

An orthonormal basis consists of perpendicular unit vectors. For the standard basis, $Le_j$ selects column $j$, so summing squared output lengths counts every squared entry once. This works for any orthonormal basis $u_j$ of the real input space.

$$\sum_j\Vert Lu_j\Vert^2=\Vert L\Vert_F^2.$$

Indeed, fix one row of $L$. Its dot products with the basis vectors are its coordinates in that basis. By Pythagoras their squared sum is the squared row length. Sum over all rows.

### Bound volume by length

For a square matrix with $s$ columns of lengths $c_j$, volume is base times successive perpendicular heights. Each height is at most its column length. This gives Hadamard's inequality. The arithmetic–geometric mean inequality applied to $c_j^2$ gives a second bound.

$$|\det M|\le\prod_{j=1}^s c_j\le\left(\frac{\Vert M\Vert_F}{\sqrt{s}}\right)^s.$$

:::check
A $100\times100$ identity matrix loses one diagonal one. What is the relative Frobenius error as a decimal?
Divide the error norm by the original norm.
The ratio is $1/\sqrt{100}=0.1$.
0.1

:::exercise
Suppose $L$ acts as the identity on a subspace of dimension four. Give a lower bound for its Frobenius norm.
Choose an orthonormal basis starting with four vectors from that subspace.
Each of those outputs contributes one to the squared norm. The remaining contributions are nonnegative. Thus the squared norm is at least four and the norm is at least two.

## Complex numbers | complex | Số phức | Established

The polynomial $x^2+1$ has no real root, because $x^2\ge0$. The complex numbers add one new number that solves this equation, and then every nonconstant polynomial has a root. The course uses them for [eigenvalues](#eigen), for the embeddings of a [number field](#trace), and for the [spectral points](#spectral) of stage 10.

### One new number

:::definition Complex number
A **complex number** is an expression $z=a+bi$ with real $a,b$, where $i^2=-1$. The number $a=\operatorname{Re}z$ is the **real part** and $b=\operatorname{Im}z$ is the **imaginary part**. The set of complex numbers is written $\mathbb{C}$.

Add and multiply as usual, and replace $i^2$ by $-1$:

$$(a+bi)+(c+di)=(a+c)+(b+d)i,\qquad(a+bi)(c+di)=(ac-bd)+(ad+bc)i.$$

For example $(2+3i)(1-i)=2-2i+3i+3=5+i$.

### The same numbers as matrices

Is it consistent to assume that such an $i$ exists? Real $2\times2$ matrices give a direct construction. Represent $a+bi$ by

$$M(a+bi)=\begin{bmatrix}a&-b\\b&a\end{bmatrix}.$$

The sum of two such matrices represents the sum of the numbers, and multiplying them out gives

$$\begin{bmatrix}a&-b\\b&a\end{bmatrix}\begin{bmatrix}c&-d\\d&c\end{bmatrix}=\begin{bmatrix}ac-bd&-(ad+bc)\\ad+bc&ac-bd\end{bmatrix},$$

which represents the product. The number $i$ becomes the rotation by a right angle, and two right angles make $-I_2$. So all rules of matrix arithmetic hold for complex numbers, and here multiplication is also commutative.

### Size and division

:::definition Conjugate and modulus
The **conjugate** of $z=a+bi$ is $\bar z=a-bi$. The **modulus**, or absolute value, is $|z|=\sqrt{a^2+b^2}$, the length of the arrow $(a,b)$.

Multiplying out gives $z\bar z=a^2+b^2=|z|^2$. This is also $\det M(z)$, so the [product formula for determinants](#determinants) gives

$$|zw|=|z|\,|w|.$$

For $z\ne0$ the inverse is $1/z=\bar z/|z|^2$. So $\mathbb{C}$ is a [field](#fields). To divide, multiply numerator and denominator by the conjugate of the denominator:

$$\frac{5}{2+i}=\frac{5(2-i)}{(2+i)(2-i)}=\frac{5(2-i)}{5}=2-i.$$

### Angles

Write a nonzero $z$ with its length $r=|z|$ and its angle $\theta$ from the positive real axis: $z=r(\cos\theta+i\sin\theta)$.

:::note Notation
$e^{i\theta}$ stands for $\cos\theta+i\sin\theta$, the point at angle $\theta$ on the circle of radius $1$.

The matrix $M(e^{i\theta})$ is the rotation by $\theta$. Two rotations in a row add their angles, so $e^{i\theta}e^{i\eta}=e^{i(\theta+\eta)}$. Multiplying complex numbers therefore **multiplies lengths and adds angles**.

:::example An eighth power
The number $1+i$ has length $\sqrt2$ and angle $45^\circ$. Its eighth power has length $(\sqrt2)^8=16$ and angle $360^\circ$. So $(1+i)^8=16$.

### Every nonconstant polynomial has a root

:::theorem Fundamental theorem of algebra
Every polynomial of degree $d\ge1$ with complex coefficients is a product of $d$ linear factors:
$$c\,(x-z_1)(x-z_2)\cdots(x-z_d),\qquad c\ne0,\quad z_1,\dots,z_d\in\mathbb{C}.$$

We quote this theorem without proof. It says that the polynomial has exactly $d$ roots when repeated roots are counted.

:::example Three cube roots of two
Put $\omega=e^{2\pi i/3}=-\tfrac12+\tfrac{\sqrt3}2i$, the rotation by a third of a turn, so $\omega^3=1$. The equation $x^3=2$ has the three roots $\sqrt[3]2$, $\omega\sqrt[3]2$ and $\omega^2\sqrt[3]2$. Only the first is real. The other two are conjugates of each other.

:::theorem Roots of a real polynomial
If a polynomial has real coefficients and $z$ is a root, then $\bar z$ is a root.

:::proof
Conjugation preserves sums and products and fixes real numbers. Conjugating the equation $p(z)=0$ therefore gives $p(\bar z)=0$.

These two theorems explain the embeddings of number fields in stage 9. A number such as $\sqrt[3]2$ can be sent to any of the roots of its polynomial, and the non-real choices come in conjugate pairs.

### Vectors and matrices over the complex numbers

Elimination, rank and determinants use only the field operations, so they work over $\mathbb{C}$ without change. Lengths need one adjustment. For $v=(1,i)$ the sum of squares is $1+i^2=0$, although $v\neq0$. Use the squared moduli instead.

:::definition Complex inner product and conjugate transpose
$$\langle u,v\rangle=\sum_j\overline{u_j}\,v_j,\qquad\Vert v\Vert^2=\langle v,v\rangle=\sum_j|v_j|^2.$$
The **conjugate transpose** $A^*$ is the transpose of $A$ with every entry conjugated. The Frobenius norm is $\Vert A\Vert_F^2=\sum_{i,j}|a_{ij}|^2$.

For real vectors and matrices these are the definitions of [orthogonality](#orthogonal) and [norms](#norms). The complex versions of [symmetric](#eigen) and [orthogonal](#orthogonal) matrices are the matrices with $A^*=A$, called **Hermitian**, and those with $A^*A=I$, called **unitary**.

:::check
What is $|3+4i|$?
Use the length of the arrow $(3,4)$.
The modulus is $\sqrt{9+16}=5$.
5

:::check
What is the squared length of the vector $(1+i,2)$?
Add the squared moduli of the entries.
$|1+i|^2=2$ and $|2|^2=4$, so the sum is $6$.
6

:::exercise
Show that a product of two sums of two integer squares is again a sum of two integer squares. Apply your formula to $5=1^2+2^2$ and $13=2^2+3^2$.
Write each sum as $|z|^2$ for a complex number with integer parts.
$(a^2+b^2)(c^2+d^2)=|(a+bi)(c+di)|^2=(ac-bd)^2+(ad+bc)^2$. For $1+2i$ and $2+3i$ the product is $-4+7i$, so $65=4^2+7^2$.

:::exercise
Find all complex numbers with $z^4=1$ and check that their sum is $0$.
The length must be $1$, and four times the angle must be a whole number of turns.
The angles are $0^\circ,90^\circ,180^\circ,270^\circ$, giving $1,i,-1,-i$. The sum is $0$. This also follows from the factorization $x^4-1=(x-1)(x-i)(x+1)(x+i)$, since the coefficient of $x^3$ is minus the sum of the roots.

### Summary

- $\mathbb{C}$ consists of the numbers $a+bi$ with $i^2=-1$; as matrices they are scaled rotations of the plane.
- $z\bar z=|z|^2$, and multiplication multiplies lengths and adds angles.
- A polynomial of degree $d$ has $d$ complex roots, counted with repetition. Non-real roots of a real polynomial come in conjugate pairs.
- Lengths of complex vectors use squared moduli, and $A^*$ replaces $A^T$.

The next lecture, on eigenvalues, looks for directions that a matrix only stretches. Some real matrices have such directions only over $\mathbb{C}$.

## Eigenvalues and diagonalization | eigen | Giá trị riêng và chéo hóa | Established

This lecture defines eigenvalues and eigenvectors of a square matrix and shows when a matrix can be written as $A=PDP^{-1}$ with $D$ diagonal. It uses the kernel from [Rank and kernel](#rank), determinants from [Determinants and minors](#minors), and orthonormal bases from [Inner products, orthogonality and projections](#orthogonal). The spectral theorem at the end is the tool from which the singular value decomposition is built in the next lecture.

### Eigenvalues and eigenvectors

:::definition Eigenvalue and eigenvector
Let $A$ be an $n\times n$ matrix. A number $\lambda$ is an **eigenvalue** of $A$ if there is a nonzero vector $v$ with $Av=\lambda v$. Such a $v$ is an **eigenvector** for $\lambda$. The set of all $v$ with $Av=\lambda v$, including $0$, is the **eigenspace** of $\lambda$.

On an eigenvector, $A$ acts as multiplication by the single number $\lambda$. The eigenspace of $\lambda$ is the kernel of $A-\lambda I$, because $Av=\lambda v$ is the same as $(A-\lambda I)v=0$. So it is a subspace.

For a diagonal matrix the eigenvectors are visible. With $D=\begin{bmatrix}5&0\\0&2\end{bmatrix}$ we have $De_1=5e_1$ and $De_2=2e_2$, so $5$ and $2$ are eigenvalues with eigenvectors $e_1$ and $e_2$.

### The characteristic polynomial

$\lambda$ is an eigenvalue exactly when $A-\lambda I$ has a nonzero kernel vector, that is, when $A-\lambda I$ is not invertible. A square matrix is not invertible exactly when its determinant is $0$.

:::definition Characteristic polynomial
The **characteristic polynomial** of an $n\times n$ matrix $A$ is $p_A(\lambda)=\det(A-\lambda I)$. Its roots are the eigenvalues of $A$.

For a $2\times2$ matrix $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$,

$$\det(A-\lambda I)=(a-\lambda)(d-\lambda)-bc=\lambda^2-(a+d)\lambda+(ad-bc).$$

The coefficient $a+d$ is the **trace** of $A$ and the constant term is $\det A$. A real matrix can have complex roots: the rotation $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ has $p(\lambda)=\lambda^2+1$, with no real root. Over the [complex numbers](#complex) its roots are $i$ and $-i$, and every square matrix has an eigenvalue. In this lecture all examples have real eigenvalues.

:::example A 2×2 matrix
Let $A=\begin{bmatrix}4&1\\2&3\end{bmatrix}$. The trace is $7$ and the determinant is $4\cdot3-1\cdot2=10$, so $p_A(\lambda)=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$. The eigenvalues are $5$ and $2$.
For $\lambda=5$: $A-5I=\begin{bmatrix}-1&1\\2&-2\end{bmatrix}$. The first row says $-x+y=0$, so $v_1=(1,1)$. Check: $A(1,1)=(4+1,2+3)=(5,5)=5(1,1)$.
For $\lambda=2$: $A-2I=\begin{bmatrix}2&1\\2&1\end{bmatrix}$. The first row says $2x+y=0$, so $v_2=(1,-2)$. Check: $A(1,-2)=(4-2,2-6)=(2,-4)=2(1,-2)$.

### Diagonalization and powers

:::definition Diagonalizable
An $n\times n$ matrix $A$ is **diagonalizable** if $A=PDP^{-1}$ for an invertible matrix $P$ and a diagonal matrix $D$.

:::note Notation
$\operatorname{diag}(\lambda_1,\dots,\lambda_n)$ is the $n\times n$ matrix with $\lambda_1,\dots,\lambda_n$ on the diagonal, in that order, and zeros elsewhere.

Diagonalizability is the same as having a basis of eigenvectors. If $v_1,\dots,v_n$ is a basis of eigenvectors with $Av_i=\lambda_iv_i$, let $P$ have columns $v_i$ and $D=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$. Column $i$ of $AP$ is $Av_i=\lambda_iv_i$, which is column $i$ of $PD$. So $AP=PD$, and $A=PDP^{-1}$ because the columns of $P$ form a basis. Conversely, $A=PDP^{-1}$ gives $AP=PD$, so the columns of $P$ are eigenvectors.

For the example, put the eigenvectors in the columns of $P$:

$$P=\begin{bmatrix}1&1\\1&-2\end{bmatrix},\quad D=\begin{bmatrix}5&0\\0&2\end{bmatrix},\quad P^{-1}=\frac13\begin{bmatrix}2&1\\1&-1\end{bmatrix}.$$

Here $\det P=-2-1=-3$, and $P^{-1}=\frac{1}{-3}\begin{bmatrix}-2&-1\\-1&1\end{bmatrix}$, which equals the matrix shown. Check: $PD=\begin{bmatrix}5&2\\5&-4\end{bmatrix}$ and $PDP^{-1}=\frac13\begin{bmatrix}10+2&5-2\\10-4&5+4\end{bmatrix}=\frac13\begin{bmatrix}12&3\\6&9\end{bmatrix}=\begin{bmatrix}4&1\\2&3\end{bmatrix}$.

The main use is computing powers. In $A^k=(PDP^{-1})(PDP^{-1})\cdots(PDP^{-1})$ each inner $P^{-1}P$ cancels, so $A^k=PD^kP^{-1}$, and $D^k$ is diagonal with entries $\lambda_i^k$. For the example,

$$A^k=\frac13\begin{bmatrix}2\cdot5^k+2^k&5^k-2^k\\2\cdot5^k-2\cdot2^k&5^k+2\cdot2^k\end{bmatrix}.$$

Check at $k=2$: the formula gives $\frac13\begin{bmatrix}54&21\\42&33\end{bmatrix}=\begin{bmatrix}18&7\\14&11\end{bmatrix}$, and direct multiplication gives $A^2=\begin{bmatrix}16+2&4+3\\8+6&2+9\end{bmatrix}=\begin{bmatrix}18&7\\14&11\end{bmatrix}$.

:::warning A matrix that is not diagonalizable
Let $J=\begin{bmatrix}1&1\\0&1\end{bmatrix}$. Then $p_J(\lambda)=(1-\lambda)^2$, so the only eigenvalue is $1$. The eigenspace is the kernel of $J-I=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, which is the line spanned by $(1,0)$. One line cannot contain a basis of $\mathbb{R}^2$, so $J$ is not diagonalizable. (If it were, $D$ would be $I$ and then $J=PIP^{-1}=I$, which is false.)

Eigenvectors for distinct eigenvalues are independent, so an $n\times n$ matrix with $n$ distinct eigenvalues is always diagonalizable. The matrix $J$ shows that a repeated eigenvalue can fail.

### Symmetric matrices: the spectral theorem

A matrix $S$ is **symmetric** if $S^T=S$. Symmetric matrices are always diagonalizable, and with an orthonormal basis.

:::theorem Spectral theorem
Let $S$ be a real symmetric $n\times n$ matrix. Then all eigenvalues of $S$ are real, and there is an orthogonal matrix $Q$ (so $Q^TQ=I$) and a real diagonal matrix $\Lambda$ with $S=Q\Lambda Q^T$. The columns of $Q$ are orthonormal eigenvectors of $S$.

We state this without full proof; see G. Strang, *Introduction to Linear Algebra*, chapter on symmetric matrices, or S. Axler, *Linear Algebra Done Right*, chapter 7. One step is short: eigenvectors for different eigenvalues are orthogonal. If $Su=\lambda u$ and $Sv=\mu v$ with $\lambda\neq\mu$, then $\lambda(u\cdot v)=(Su)\cdot v=u^TS^Tv=u^TSv=\mu(u\cdot v)$, so $(\lambda-\mu)(u\cdot v)=0$ and $u\cdot v=0$.

:::example A symmetric 2×2 matrix
Let $S=\begin{bmatrix}2&1\\1&2\end{bmatrix}$. Then $p_S(\lambda)=\lambda^2-4\lambda+3=(\lambda-3)(\lambda-1)$. For $\lambda=3$ the eigenvector is $(1,1)$; for $\lambda=1$ it is $(1,-1)$. These are orthogonal. Divide by $\sqrt2$ to make them unit vectors.

$$S=\underbrace{\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{Q}\begin{bmatrix}3&0\\0&1\end{bmatrix}\underbrace{\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{Q^T}.$$

Check: $Q\Lambda=\frac{1}{\sqrt2}\begin{bmatrix}3&1\\3&-1\end{bmatrix}$, and multiplying by $Q^T$ gives $\frac12\begin{bmatrix}3+1&3-1\\3-1&3+1\end{bmatrix}=\begin{bmatrix}2&1\\1&2\end{bmatrix}$. Equivalently, $S=3q_1q_1^T+1\cdot q_2q_2^T$, a sum of rank-one matrices as in [Rank-one matrices and outer products](#rankone).

:::check
What is the larger eigenvalue of $\begin{bmatrix}3&1\\0&2\end{bmatrix}$?
For a triangular matrix, $\det(A-\lambda I)$ is the product of the diagonal entries of $A-\lambda I$.
$p(\lambda)=(3-\lambda)(2-\lambda)$, so the eigenvalues are $3$ and $2$. The larger is $3$.
3

:::exercise
Diagonalize $A=\begin{bmatrix}1&2\\2&1\end{bmatrix}$ with an orthogonal $Q$, and use it to find $A^3$.
The trace is $2$ and the determinant is $-3$.
$p(\lambda)=\lambda^2-2\lambda-3=(\lambda-3)(\lambda+1)$. Eigenvectors: $(1,1)$ for $3$ and $(1,-1)$ for $-1$. With $Q=\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}$, $A=Q\operatorname{diag}(3,-1)Q^T$. Then $A^3=Q\operatorname{diag}(27,-1)Q^T=\frac12\begin{bmatrix}27-1&27+1\\27+1&27-1\end{bmatrix}=\begin{bmatrix}13&14\\14&13\end{bmatrix}$. Check: $A^2=\begin{bmatrix}5&4\\4&5\end{bmatrix}$ and $A^2A=\begin{bmatrix}5+8&10+4\\4+10&8+5\end{bmatrix}=\begin{bmatrix}13&14\\14&13\end{bmatrix}$.

:::exercise
Show that $\begin{bmatrix}2&1\\0&2\end{bmatrix}$ is not diagonalizable.
Find all eigenvalues and the dimension of each eigenspace.
$p(\lambda)=(2-\lambda)^2$, so the only eigenvalue is $2$. The eigenspace is the kernel of $\begin{bmatrix}0&1\\0&0\end{bmatrix}$, which is the line spanned by $(1,0)$. There is no basis of $\mathbb{R}^2$ consisting of eigenvectors, so the matrix is not diagonalizable.

### Summary

- $\lambda$ is an eigenvalue of $A$ when $Av=\lambda v$ for some $v\neq0$; the eigenspace is $\ker(A-\lambda I)$.
- Eigenvalues are the roots of $\det(A-\lambda I)$; for $2\times2$ matrices this is $\lambda^2-(\text{trace})\lambda+\det$.
- $A=PDP^{-1}$ exactly when the columns of $P$ form a basis of eigenvectors; then $A^k=PD^kP^{-1}$.
- $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ has one eigenvalue and a one-dimensional eigenspace, so it is not diagonalizable.
- A real symmetric matrix equals $Q\Lambda Q^T$ with $Q$ orthogonal and $\Lambda$ real diagonal.

The next lecture, on the singular value decomposition, applies the spectral theorem to the symmetric matrix $A^TA$.

## The singular value decomposition | svd | Phân tích giá trị kỳ dị | Established

This lecture defines the singular value decomposition (SVD) $A=U\Sigma V^T$ of any real matrix. It is obtained by applying the spectral theorem from [Eigenvalues and diagonalization](#eigen) to the symmetric matrix $A^TA$. The SVD writes $A$ as a sum of rank-one matrices, as in [Rank-one matrices and outer products](#rankone), ordered by size, and it computes the Frobenius norm of [Measuring an error](#norms).

### The definition

:::definition Singular value decomposition
Let $A$ be a real $m\times n$ matrix. A **singular value decomposition** of $A$ is a factorization $A=U\Sigma V^T$ where $U$ is an $m\times m$ orthogonal matrix, $V$ is an $n\times n$ orthogonal matrix, and $\Sigma$ is an $m\times n$ matrix whose only nonzero entries are $\Sigma_{ii}=\sigma_i$ with $\sigma_1\ge\sigma_2\ge\dots\ge0$. The numbers $\sigma_i$ are the **singular values** of $A$. The columns $u_i$ of $U$ and $v_i$ of $V$ are the left and right **singular vectors**.

Every real matrix has an SVD. The singular values are uniquely determined by $A$; the singular vectors are not (for instance, $u_i$ and $v_i$ can both be replaced by $-u_i$ and $-v_i$).

Rewrite $A=U\Sigma V^T$ as $AV=U\Sigma$ and compare column $i$ on both sides:

$$Av_i=\sigma_iu_i.$$

So $A$ maps the orthonormal basis $v_1,\dots,v_n$ of the input space to perpendicular vectors $\sigma_iu_i$ of lengths $\sigma_i$. Any matrix becomes diagonal once we choose suitable orthonormal bases on the input side and the output side. Unlike $A=PDP^{-1}$, the SVD exists for every matrix, square or not, and uses two different orthogonal matrices.

### Where the singular values come from

The matrix $A^TA$ is $n\times n$ and symmetric, since $(A^TA)^T=A^TA$. Its eigenvalues are nonnegative: if $A^TAv=\lambda v$ with $\lVert v\rVert=1$, then $\lambda=v^TA^TAv=\lVert Av\rVert^2\ge0$.

:::theorem Construction of the SVD
Let $A^TA=V\Lambda V^T$ be a spectral decomposition with eigenvalues $\lambda_1\ge\dots\ge\lambda_n\ge0$ and orthonormal eigenvectors $v_i$. Put $\sigma_i=\sqrt{\lambda_i}$. For each $i$ with $\sigma_i>0$, put $u_i=Av_i/\sigma_i$. Then these $u_i$ are orthonormal and $Av_i=\sigma_iu_i$. Completing them to an orthonormal basis of $\mathbb{R}^m$ gives $U$, and $A=U\Sigma V^T$.

:::proof
For $\sigma_i,\sigma_j>0$: $u_i\cdot u_j=\frac{(Av_i)^T(Av_j)}{\sigma_i\sigma_j}=\frac{v_i^TA^TAv_j}{\sigma_i\sigma_j}=\frac{\lambda_j\,v_i\cdot v_j}{\sigma_i\sigma_j}$. This is $0$ for $i\neq j$ and $\lambda_i/\sigma_i^2=1$ for $i=j$. If $\sigma_i=0$, then $\lVert Av_i\rVert^2=\lambda_i=0$, so $Av_i=0=\sigma_iu_i$ for any choice of $u_i$. Thus $AV=U\Sigma$ column by column, and multiplying on the right by $V^T$ gives $A=U\Sigma V^T$.

So the **singular values of $A$ are the square roots of the eigenvalues of $A^TA$**.

### A worked 2×2 example

Let

$$A=\begin{bmatrix}3&0\\4&5\end{bmatrix}.$$

**Step 1: form $A^TA$.** $A^T=\begin{bmatrix}3&4\\0&5\end{bmatrix}$, so

$$A^TA=\begin{bmatrix}3\cdot3+4\cdot4&3\cdot0+4\cdot5\\0\cdot3+5\cdot4&0\cdot0+5\cdot5\end{bmatrix}=\begin{bmatrix}25&20\\20&25\end{bmatrix}.$$

**Step 2: eigenvalues.** Trace $50$, determinant $625-400=225$, so $p(\lambda)=\lambda^2-50\lambda+225=(\lambda-45)(\lambda-5)$. Hence $\sigma_1=\sqrt{45}=3\sqrt5$ and $\sigma_2=\sqrt5$.

**Step 3: right singular vectors.** For $\lambda=45$: $A^TA-45I=\begin{bmatrix}-20&20\\20&-20\end{bmatrix}$, so $v_1=\frac{1}{\sqrt2}(1,1)$. For $\lambda=5$: $A^TA-5I=\begin{bmatrix}20&20\\20&20\end{bmatrix}$, so $v_2=\frac{1}{\sqrt2}(1,-1)$.

**Step 4: left singular vectors.** $Av_1=\frac{1}{\sqrt2}(3,9)$, so $u_1=\frac{1}{3\sqrt5}\cdot\frac{1}{\sqrt2}(3,9)=\frac{1}{\sqrt{10}}(1,3)$. $Av_2=\frac{1}{\sqrt2}(3,-1)$, so $u_2=\frac{1}{\sqrt5}\cdot\frac{1}{\sqrt2}(3,-1)=\frac{1}{\sqrt{10}}(3,-1)$. Check: $u_1\cdot u_2=\frac{3-3}{10}=0$ and $\lVert u_1\rVert^2=\frac{1+9}{10}=1$.

$$A=\underbrace{\frac{1}{\sqrt{10}}\begin{bmatrix}1&3\\3&-1\end{bmatrix}}_{U}\underbrace{\begin{bmatrix}3\sqrt5&0\\0&\sqrt5\end{bmatrix}}_{\Sigma}\underbrace{\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{V^T}.$$

Two consistency checks: $\sigma_1\sigma_2=3\sqrt5\cdot\sqrt5=15=|\det A|$, and $\sigma_1^2+\sigma_2^2=45+5=50=9+0+16+25$, the sum of squared entries.

### Rank, rank-one terms and the Frobenius norm

Multiplying out $U\Sigma V^T$ column by row, as in [Rank factorization A = CR](#factor), gives

$$A=\sigma_1u_1v_1^T+\sigma_2u_2v_2^T+\dots+\sigma_ru_rv_r^T,$$

where $r$ is the number of nonzero singular values. For the example, $\sigma_1u_1v_1^T=3\sqrt5\cdot\frac{1}{\sqrt{20}}\begin{bmatrix}1&1\\3&3\end{bmatrix}=\frac32\begin{bmatrix}1&1\\3&3\end{bmatrix}$ and $\sigma_2u_2v_2^T=\sqrt5\cdot\frac{1}{\sqrt{20}}\begin{bmatrix}3&-3\\-1&1\end{bmatrix}=\frac12\begin{bmatrix}3&-3\\-1&1\end{bmatrix}$. Their sum is $\begin{bmatrix}1.5+1.5&1.5-1.5\\4.5-0.5&4.5+0.5\end{bmatrix}=\begin{bmatrix}3&0\\4&5\end{bmatrix}$.

:::theorem Rank from singular values
The rank of $A$ equals the number of nonzero singular values.

:::proof
$U$ and $V^T$ are invertible, and multiplying by an invertible matrix on either side does not change rank. So $\operatorname{rank}A=\operatorname{rank}\Sigma$. The nonzero columns of $\Sigma$ are $\sigma_ie_i$ for $\sigma_i>0$, which are independent; their number is the rank.

:::theorem Frobenius norm
$\lVert A\rVert_F^2=\sigma_1^2+\sigma_2^2+\dots+\sigma_r^2$.

:::proof
Multiplying by an orthogonal matrix on the left preserves the length of every column, hence the Frobenius norm. Transposition does not change the Frobenius norm, so multiplying by an orthogonal matrix on the right preserves it too. Therefore $\lVert A\rVert_F=\lVert U^TAV\rVert_F=\lVert\Sigma\rVert_F$, and $\lVert\Sigma\rVert_F^2=\sum_i\sigma_i^2$.

:::note Notation
$\max_{\lVert x\rVert=1}f(x)$ is the largest value of $f(x)$ among all $x$ that satisfy the condition written underneath, here all vectors of length $1$.

The largest singular value has a separate meaning: $\sigma_1=\max_{\lVert x\rVert=1}\lVert Ax\rVert$, the largest stretch factor of $A$. In the example, $\sigma_1=3\sqrt5\approx6.708$ is reached at $x=v_1$.

### Computing an SVD

In practice the SVD is computed numerically. The code below needs NumPy, which is not part of the Python standard library. The signs of the computed singular vectors may differ from ours; the singular values do not.

```python
# Requires NumPy (pip install numpy).
import numpy as np

A = np.array([[3.0, 0.0], [4.0, 5.0]])
U, s, Vt = np.linalg.svd(A)
print(np.round(s, 4))                        # [6.7082 2.2361]
print(np.round(s**2, 6))                     # [45.  5.]
print(np.allclose(U @ np.diag(s) @ Vt, A))   # True
```

:::check
What is the larger singular value of $\begin{bmatrix}0&2\\-3&0\end{bmatrix}$?
Compute $A^TA$; it is diagonal here.
$A^TA=\begin{bmatrix}9&0\\0&4\end{bmatrix}$, so the singular values are $\sqrt9=3$ and $\sqrt4=2$. The larger is $3$.
3

:::exercise
Find the singular values of $A=\begin{bmatrix}1&1\\1&1\end{bmatrix}$ and write $A$ as $\sigma_1u_1v_1^T$.
$A^TA=2A$; use the eigenvectors $(1,1)$ and $(1,-1)$.
$A^TA=\begin{bmatrix}2&2\\2&2\end{bmatrix}$ has eigenvalues $4$ (eigenvector $(1,1)$) and $0$ (eigenvector $(1,-1)$). So $\sigma_1=2$, $\sigma_2=0$, and the rank is $1$. With $v_1=\frac{1}{\sqrt2}(1,1)$, $Av_1=\frac{1}{\sqrt2}(2,2)$, so $u_1=\frac{1}{\sqrt2}(1,1)$. Then $\sigma_1u_1v_1^T=2\cdot\frac12\begin{bmatrix}1&1\\1&1\end{bmatrix}=A$. Check: $\lVert A\rVert_F^2=4=\sigma_1^2$.

:::exercise
Show that the singular values of an orthogonal matrix $Q$ are all equal to $1$, and deduce $\lVert Q\rVert_F$ for $Q$ of size $d\times d$.
Compute $Q^TQ$.
$Q^TQ=I_d$, whose eigenvalues are all $1$, so every singular value is $\sqrt1=1$. By the Frobenius formula, $\lVert Q\rVert_F^2=d\cdot1^2=d$, so $\lVert Q\rVert_F=\sqrt d$, the same as $\lVert I_d\rVert_F$.

### Summary

- Every real matrix factors as $A=U\Sigma V^T$ with $U,V$ orthogonal and $\Sigma$ diagonal with entries $\sigma_1\ge\sigma_2\ge\dots\ge0$.
- The singular values are the square roots of the eigenvalues of $A^TA$, and $Av_i=\sigma_iu_i$.
- $A=\sum_{i=1}^r\sigma_iu_iv_i^T$, and the rank is the number of nonzero singular values.
- $\lVert A\rVert_F^2=\sum_i\sigma_i^2$.
- For $A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$ the singular values are $3\sqrt5$ and $\sqrt5$.

The next lecture, on low-rank approximation, keeps only the largest terms $\sigma_iu_iv_i^T$ of this sum and measures the error with the Frobenius formula.

## Low-rank approximation | lowrank | Xấp xỉ hạng thấp | Established

This lecture answers a precise question: among all matrices of rank at most $k$, which one is closest to a given matrix $A$ in the Frobenius norm, and how close is it? The answer, the Eckart–Young theorem, uses the singular value decomposition from [The singular value decomposition](#svd) and the Frobenius norm from [Measuring an error](#norms). It also shows that rank, a whole number, behaves badly under small errors. This is the issue the later stages on error models are built around.

### Truncating the SVD

Let $A$ be an $m\times n$ matrix with SVD $A=\sum_{i=1}^r\sigma_iu_iv_i^T$, where $\sigma_1\ge\dots\ge\sigma_r>0$ and $r=\operatorname{rank}A$.

:::definition Truncated SVD
For $0\le k\le r$, the **rank-$k$ truncation** of $A$ is $A_k=\sum_{i=1}^k\sigma_iu_iv_i^T$, the sum of the first $k$ terms. By convention $A_0=0$.

$A_k$ has rank exactly $k$: its SVD is the same with $\sigma_{k+1},\dots,\sigma_r$ replaced by $0$. The error $A-A_k=\sum_{i=k+1}^r\sigma_iu_iv_i^T$ is itself written in SVD form, with singular values $\sigma_{k+1},\dots,\sigma_r$. By the Frobenius formula of the previous lecture,

$$\lVert A-A_k\rVert_F=\sqrt{\sigma_{k+1}^2+\sigma_{k+2}^2+\dots+\sigma_r^2}.$$

### The Eckart–Young theorem

:::theorem Eckart–Young
Let $A$ have singular values $\sigma_1\ge\sigma_2\ge\dots\ge\sigma_r>0$ and let $0\le k<r$. For every matrix $B$ of the same shape with $\operatorname{rank}B\le k$,
$\lVert A-B\rVert_F\ge\lVert A-A_k\rVert_F=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}$.
So the truncation $A_k$ is a best approximation of rank at most $k$.

We state this without full proof. It is due to C. Eckart and G. Young (1936); a proof is in G. Golub and C. Van Loan, *Matrix Computations*, and in L. N. Trefethen and D. Bau, *Numerical Linear Algebra*. The key step is short. A matrix $B$ of rank at most $k$ has a kernel of dimension at least $n-k$. That kernel and the span of $v_1,\dots,v_{k+1}$ have dimensions adding to more than $n$, so they share a unit vector $w$. Then $(A-B)w=Aw$, and $\lVert Aw\rVert\ge\sigma_{k+1}$ because $w$ is a unit combination of $v_1,\dots,v_{k+1}$. This shows that $A-B$ stretches some unit vector by at least $\sigma_{k+1}$; the full Frobenius statement applies the same idea to every singular value of $A-B$.

The theorem does more than bound the error. It says that the error depends only on the *discarded* singular values, and that no clever choice of a rank-$k$ matrix can do better than throwing away the smallest terms.

### A worked example

Use the matrix from the previous lecture:

$$A=\begin{bmatrix}3&0\\4&5\end{bmatrix},\quad\sigma_1=3\sqrt5,\quad\sigma_2=\sqrt5,\quad A_1=\sigma_1u_1v_1^T=\frac32\begin{bmatrix}1&1\\3&3\end{bmatrix}=\begin{bmatrix}1.5&1.5\\4.5&4.5\end{bmatrix}.$$

**Step 1: the error matrix.**

$$A-A_1=\begin{bmatrix}3-1.5&0-1.5\\4-4.5&5-4.5\end{bmatrix}=\begin{bmatrix}1.5&-1.5\\-0.5&0.5\end{bmatrix}.$$

**Step 2: its Frobenius norm directly.** $1.5^2+1.5^2+0.5^2+0.5^2=2.25+2.25+0.25+0.25=5$, so $\lVert A-A_1\rVert_F=\sqrt5\approx2.236$.

**Step 3: compare with Eckart–Young.** The discarded singular value is $\sigma_2=\sqrt5$, and the theorem predicts error $\sqrt{\sigma_2^2}=\sqrt5$. The two computations agree.

**Step 4: compare with another rank-one guess.** Replace the first row of $A$ by zeros: $B=\begin{bmatrix}0&0\\4&5\end{bmatrix}$ has rank one, and $A-B=\begin{bmatrix}3&0\\0&0\end{bmatrix}$ has norm $3$. Since $3>\sqrt5$, this guess is worse, as the theorem says it must be.

### Relative error

An error of size $\sqrt5$ means little without a reference size. We compare with the size of $A$.

:::definition Relative Frobenius error
The **relative error** of an approximation $B$ to a nonzero matrix $A$ is $\lVert A-B\rVert_F/\lVert A\rVert_F$.

In the example, $\lVert A\rVert_F=\sqrt{50}$, so the relative error of $A_1$ is $\sqrt5/\sqrt{50}=1/\sqrt{10}\approx0.316$. By Eckart–Young, the best relative error at rank $k$ is

$$\frac{\lVert A-A_k\rVert_F}{\lVert A\rVert_F}=\sqrt{\frac{\sigma_{k+1}^2+\dots+\sigma_r^2}{\sigma_1^2+\dots+\sigma_r^2}}.$$

This is the same normalization used later in the course. In [Two errors, one identity](#errors) the reference matrix is the identity $I_d$, whose Frobenius norm is $\sqrt d$, and the relative size of an error $L$ is written $\epsilon=\lVert L\rVert_F/\sqrt d$.

:::example The identity resists low rank
All $d$ singular values of $I_d$ equal $1$. By Eckart–Young, the best rank-$k$ approximation has error $\sqrt{d-k}$ and relative error $\sqrt{(d-k)/d}=\sqrt{1-k/d}$. For $d=4$ and $k=2$ this is $\sqrt{1/2}\approx0.707$. To reach relative error $\epsilon$ we need $1-k/d\le\epsilon^2$, that is, $k\ge(1-\epsilon^2)d$. Small real errors cannot reduce the rank of the identity by much.

The lab below shows a $6\times6$ matrix drawn as a grid of shaded cells (darker means a larger entry). The slider sets $k$ from $0$ to $6$. For each $k$ it draws the truncation $A_k$ and reports the relative Frobenius error. The error decreases as $k$ grows and reaches $0$ when $k$ equals the rank.

```lab
lowrank
```

### Why approximation changes rank questions

The rank of a matrix is a whole number, and it does not change continuously. Consider, for a small number $\delta>0$,

$$A_\delta=\begin{bmatrix}1&0\\0&\delta\end{bmatrix},\quad B=\begin{bmatrix}1&0\\0&0\end{bmatrix},\quad A_\delta-B=\begin{bmatrix}0&0\\0&\delta\end{bmatrix}.$$

$A_\delta$ has rank $2$ for every $\delta>0$, but it lies at Frobenius distance $\delta$ from the rank-one matrix $B$. With $d=2$ and the course normalization, the error $L=A_\delta-B$ has $\epsilon=\delta/\sqrt2$. So the question "what is the rank of $A$?" has an unstable answer if the entries of $A$ are only known up to small errors. The stable question is: what is the least rank of a matrix within a given distance of $A$? By Eckart–Young, it is the least $k$ with $\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}$ at most that distance.

The instability goes in one direction only. Rank can jump *up* under an arbitrarily small change, but not *down*. If $\operatorname{rank}A=s$, some $s\times s$ minor of $A$ is nonzero (see [Determinants and minors](#minors)). A minor is a polynomial in the entries, so it stays nonzero for all matrices close enough to $A$, and those matrices have rank at least $s$.

:::note Where this goes
Stage 4 asks the same questions for tensors. There, the analogue of this section fails in a stronger way: a tensor can be a limit of tensors of rank $2$ and still have rank $3$. That phenomenon is [border rank](#border).

:::check
A matrix has singular values $4,2,1$. What is the Frobenius error of its best rank-one approximation?
Eckart–Young: take the square root of the sum of squares of the discarded singular values.
The discarded values are $2$ and $1$, so the error is $\sqrt{4+1}=\sqrt5$, about $2.236$.
2.236|sqrt5|√5|sqrt(5)

:::exercise
A $3\times3$ matrix has singular values $3,2,1$. Find the relative Frobenius error of its best rank-$k$ approximation for $k=0,1,2,3$.
The squared norm of the matrix is $9+4+1=14$.
$\lVert A\rVert_F^2=14$. For $k=0$ the error is $\sqrt{14}$ and the relative error is $1$. For $k=1$ the discarded values give $\sqrt{4+1}=\sqrt5$, relative error $\sqrt{5/14}\approx0.598$. For $k=2$ the error is $\sqrt1=1$, relative error $1/\sqrt{14}\approx0.267$. For $k=3$ the error is $0$.

:::exercise
Let $A_\delta=\begin{bmatrix}1&1\\1&1+\delta\end{bmatrix}$ with $\delta>0$. Show that $A_\delta$ has rank $2$ and exhibit a rank-one matrix at Frobenius distance $\delta$ from it.
Compute the determinant, then change one entry.
$\det A_\delta=1\cdot(1+\delta)-1\cdot1=\delta\neq0$, so the rank is $2$. The matrix $B=\begin{bmatrix}1&1\\1&1\end{bmatrix}=(1,1)(1,1)^T$ has rank one, and $A_\delta-B=\begin{bmatrix}0&0\\0&\delta\end{bmatrix}$ has Frobenius norm $\delta$. (Eckart–Young gives an even closer rank-one matrix, but distance $\delta$ already shows that $A_\delta$ is arbitrarily close to rank one.)

### Summary

- The truncation $A_k=\sum_{i\le k}\sigma_iu_iv_i^T$ has error $\lVert A-A_k\rVert_F=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}$.
- Eckart–Young: no matrix of rank at most $k$ is closer to $A$ in the Frobenius norm than $A_k$.
- Relative error divides by $\lVert A\rVert_F$; for the identity $I_d$ this is the course's $\epsilon=\lVert L\rVert_F/\sqrt d$.
- The identity $I_d$ needs rank at least $(1-\epsilon^2)d$ to be approximated within relative error $\epsilon$.
- A full-rank matrix such as $\operatorname{diag}(1,\delta)$ can be arbitrarily close to rank one; rank can jump up under small changes but not down.

The next lecture, on arrays with three indices, starts stage 3 and later uses the same questions about rank and approximation for tensors.
