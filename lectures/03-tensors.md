# 3. Tensors | Arrays with three or more indices and the tensor product

## From two indices to three | arrays | Từ hai chỉ số đến ba chỉ số

A matrix assigns a number to each pair of indices. An array of order three assigns a number to each triple of indices. Fixing one index gives a matrix called a **slice**.

### Count entries before doing algebra

An array with shape $2\times3\times7$ contains 42 entries. Its **order** is three because an address has three slots. The sizes of the slots can differ. Order and matrix rank answer different questions. An order-two array can have rank one, two or more.

For the next example, each address uses labels 0, 1 and 2. Define $D_{ijk}$ to be one when all three labels agree and zero otherwise. Move the third index. Compare the three slices in your head.

```lab
slices
```

### See a rule inside the array

:::definition Site
A **site** is one index slot of an array. An array of order three has three sites, often named $A,B,C$ or numbered $1,2,3$. In later stages each site is also a point in the plane.

Give each site a list of numbers $x_i,y_j,z_k$. Multiply one choice from each list, weight the product by the corresponding entry and add all terms. Only three products survive for our equality array.

$$\sum_{i,j,k} D_{ijk}x_i y_j z_k=x_0y_0z_0+x_1y_1z_1+x_2y_2z_2.$$

Freeze two lists. The output now depends linearly on the remaining list. This property in each slot is called **multilinearity**. For all three lists equal to $(1,2,3)$ the result is $1+8+27=36$.

### Where the word tensor enters

Arrays are coordinates. To speak about a tensor independently of coordinates we also specify the vector spaces and how basis changes act. A coefficient array can represent a tensor in a product of vector spaces. Pairing it with one linear measuring rule from each space gives the multilinear calculation above. The next lecture constructs this product.

:::check
How many zero entries does the displayed equality tensor have across all slices?
Count the addresses, then subtract the all-equal addresses.
There are $3^3=27$ addresses, of which three give one. The other 24 entries vanish.
24

:::exercise
Replace the three equal lists by $(1,0,0)$, $(2,3,4)$ and $(5,6,7)$. What survives?
The first list selects just one index.
Only index zero contributes. Its product is $1\cdot2\cdot5=10$. This selection trick will let us read entries of more complicated tensors.

## The tensor product | tensor | Tích tensor

How can we store every pairwise product of coordinates without confusing which input each coordinate came from? Keep an independent address for each pair of basis vectors.

### First, an outer product

Let $u=(1,2)$ and $v=(3,4,5)$. In chosen bases the simple tensor $u\otimes v$ has entry $u_i v_j$. Its matrix is the outer product $uv^T$.

$$u\otimes v=\begin{bmatrix}3&4&5\\6&8&10\end{bmatrix}.$$

Each column is a scalar multiple of $u$. If both vectors are nonzero, the resulting matrix has rank one. If either is zero, every entry vanishes.

### Construct the space

Given bases $e_i$ of $U$ and $f_j$ of $V$, make a new vector space with one basis symbol $e_i\otimes f_j$ for each pair. For arbitrary vectors use

$$u\otimes v=\sum_{i,j}u_i v_j(e_i\otimes f_j).$$

Its dimension is the product of the two dimensions. Distributing addition or moving a scalar between the two slots works because it works in each coordinate. This is bilinearity. Arbitrary sums of simple tensors fill the space. A single simple tensor need not suffice.

### Why the construction is natural

Suppose $B(u,v)$ is any bilinear rule taking values in another vector space. Assign each new basis symbol the value $B(e_i,f_j)$ and extend linearly. This gives a unique linear map sending $u\otimes v$ to $B(u,v)$. Expand the formula above to check it. This universal property characterizes the tensor product up to a canonical isomorphism, even if we used bases to construct it.

:::check
What is the dimension of the tensor product of spaces of dimensions four and five?
Count the pairs of basis vectors.
There are $4\cdot5=20$ pairs.
20

:::exercise
Write $I_2$ as a sum of two simple tensors and show that one cannot suffice.
Use the two diagonal positions separately, then compare ranks.
With standard basis vectors, $I_2=e_1\otimes e_1+e_2\otimes e_2$. Its rank is two and a simple tensor has rank at most one.

## Contraction and index notation | contraction | Phép co tensor và ký hiệu chỉ số | Established

This lecture defines contraction: the operation that sums over an index shared by two tensors, or over two indices of one tensor. It builds on [the tensor product](#tensor), which puts tensors together without summing anything, and on [matrix multiplication](#product), which turns out to be the most familiar contraction. Every later computation with tensor networks is a sequence of contractions.

### Contraction of a shared index

Write tensors through their coefficient arrays in fixed bases, as in [the previous lecture](#tensor). An index is a slot of the array, and its range is the set of values it can take.

:::definition Contraction of a shared index
Let $S$ be an array with indices $(\alpha,j)$ and $T$ an array with indices $(j,\beta)$, where $j$ runs over the same range $\{1,\dots,n\}$ in both, and $\alpha,\beta$ stand for the remaining indices (possibly several, possibly none). The **contraction of $S$ and $T$ over $j$** is the array $R$ with indices $(\alpha,\beta)$ given by
$R_{\alpha\beta}=\sum_{j=1}^{n}S_{\alpha j}T_{j\beta}.$
The index $j$ is called **contracted** or **summed**. The indices $\alpha,\beta$ are called **free**. The order of $R$ equals the order of $S$ plus the order of $T$ minus two.

The same rule applies inside a single array. If $T$ has two indices $j,j'$ with the same range, setting them equal and summing, $\sum_j T_{\dots j\dots j\dots}$, is the **contraction of $T$ over the pair $(j,j')$**. It lowers the order by two.

:::note Basis-free version
Without coordinates, a contraction pairs a factor $V^{*}$ (linear functionals on $V$) with a factor $V$ by evaluating the functional on the vector. In the standard basis and its dual basis, this evaluation is exactly the sum over the shared index. The course works with coordinates throughout.

### Three familiar contractions

Three operations from stage 1 are contractions.

1. **Matrix product.** For an $m\times n$ matrix $A$ and an $n\times p$ matrix $B$, the product is the contraction of $A$ and $B$ over their shared middle index: $(AB)_{ik}=\sum_{j=1}^{n}A_{ij}B_{jk}$.
2. **Trace.** For an $n\times n$ matrix $A$, the trace is the contraction of $A$ over its two indices: $\operatorname{tr}A=\sum_{i=1}^{n}A_{ii}$.
3. **Inner product.** For vectors $u,v\in\mathbb{R}^n$, the dot product is the contraction of two order-one arrays: $u\cdot v=\sum_{i=1}^n u_iv_i$.

:::example Small numbers
Let $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$, $u=(1,2)$ and $v=(3,4)$. Then $\operatorname{tr}A=1+4=5$ and $u\cdot v=1\cdot3+2\cdot4=3+8=11$. The matrix–vector product $Av$ is the contraction of $A$ with $v$ over the column index: $(Av)_1=1\cdot3+2\cdot4=11$ and $(Av)_2=3\cdot3+4\cdot4=25$.

Counting orders gives a quick check. A matrix has order 2 and a vector order 1. Contracting one shared index gives order $2+1-2=1$, a vector, as expected. The trace takes order 2 to order 0, a number.

### Contracting a three-index array with a vector

Here is a fully worked example. Let $T$ be the $2\times2\times2$ array with indices $i,j,k\in\{0,1\}$ and entries $T_{ijk}=4i+2j+k+1$. Listed by address:

| $ijk$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| $T_{ijk}$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |

Let $v=(v_0,v_1)=(2,1)$. Contract $T$ with $v$ over the index $k$:

$$S_{ij}=\sum_{k=0}^{1}T_{ijk}v_k=2T_{ij0}+T_{ij1}.$$

Compute each of the four entries.

$$\begin{aligned}S_{00}&=2\cdot1+2=4, & S_{01}&=2\cdot3+4=10,\\ S_{10}&=2\cdot5+6=16, & S_{11}&=2\cdot7+8=22.\end{aligned}$$

So the contraction is the matrix

$$S=\begin{bmatrix}4&10\\16&22\end{bmatrix}.$$

The order dropped from $3+1=4$ to $4-2=2$. A second contraction, over the two remaining indices of $S$, gives a number: $\operatorname{tr}S=4+22=26$. Contracting with $v$ over $k$ is linear in $v$. Replacing $v$ by $(1,0)$ returns the slice $T_{ij0}$, and $(0,1)$ returns the slice $T_{ij1}$.

The cost of this contraction is one multiplication for each address $(i,j,k)$: $2\cdot2\cdot2=8$ multiplications. In general, contracting an $a\times b\times c$ array with a vector over the last index costs $abc$ multiplications.

### Index notation and code

Physicists often use the **Einstein summation convention**: an index that appears twice in a product is summed without writing $\sum$. Under this convention $A_{ij}B_{jk}$ means $\sum_j A_{ij}B_{jk}$, and $T_{ijk}v_k$ means $S_{ij}$ above.

:::warning Convention used in this course
The Einstein convention is only a convention of notation. This course always writes the summation sign explicitly, so that every sum and its range are visible.

The same contraction in plain Python, using only loops:

```python
# Contract T[i][j][k] = 4i + 2j + k + 1 with v = (2, 1) over k.
T = [[[4*i + 2*j + k + 1 for k in range(2)] for j in range(2)] for i in range(2)]
v = [2, 1]
S = [[sum(T[i][j][k] * v[k] for k in range(2)) for j in range(2)] for i in range(2)]
print(S)                                # [[4, 10], [16, 22]]
print(sum(S[i][i] for i in range(2)))   # 26
```

NumPy has a function `einsum` whose string argument is index notation: repeated letters that do not appear after `->` are summed.

```python
# Requires NumPy (not part of the Python standard library).
import numpy as np
T = np.arange(1, 9).reshape(2, 2, 2)    # T[i, j, k] = 4i + 2j + k + 1
v = np.array([2, 1])
S = np.einsum('ijk,k->ij', T, v)
print(S)                                # [[ 4 10]
                                        #  [16 22]]
print(np.einsum('ii->', S))             # 26
```

:::check
Contract the same $T$ with $v=(1,1)$ over $k$, then take the trace of the resulting $2\times2$ matrix. What number do you get?
With $v=(1,1)$ each entry is $T_{ij0}+T_{ij1}$; you only need the diagonal entries.
$S_{00}=1+2=3$ and $S_{11}=7+8=15$, so the trace is $3+15=18$.
18

:::exercise
Let $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ and $B=\begin{bmatrix}0&1\\1&0\end{bmatrix}$. Compute $\sum_{i=1}^2\sum_{j=1}^2A_{ij}B_{ji}$ directly, then compute $\operatorname{tr}(AB)$ and compare.
The double sum contracts both indices of $A$ with both indices of $B$, crossing them over.
Only $B_{12}=B_{21}=1$ are nonzero, so the double sum is $A_{12}B_{21}+A_{21}B_{12}=2+3=5$. Also $AB=\begin{bmatrix}2&1\\4&3\end{bmatrix}$, whose trace is $2+3=5$. They agree because $\operatorname{tr}(AB)=\sum_i(AB)_{ii}=\sum_i\sum_jA_{ij}B_{ji}$: the trace of a product is two contractions done in sequence.

:::exercise
An array $T$ has shape $3\times4\times5$ and $M$ is a $5\times6$ matrix. Contract $T$ and $M$ over the index of size 5. What is the shape of the result, and how many multiplications does the direct formula use?
List the free indices that remain, and count one multiplication per choice of all indices that appear.
The result $R_{ijl}=\sum_{k=1}^5T_{ijk}M_{kl}$ has free indices $i,j,l$, so its shape is $3\times4\times6$. Each of its $3\cdot4\cdot6=72$ entries is a sum of 5 products, so the direct formula uses $72\cdot5=360$ multiplications, which is the product $3\cdot4\cdot5\cdot6$ of all index ranges involved.

### Summary

- Contraction sums over an index shared by two arrays, or over two equal-range indices of one array; it lowers the total order by two.
- Matrix product, trace and dot product are contractions.
- Contracting a $2\times2\times2$ array with a vector over one index gives a $2\times2$ matrix; the direct cost is the product of all index ranges involved.
- The Einstein convention omits the summation sign; this course always writes it.

The next lecture uses contraction to read matrix multiplication itself as a single three-index tensor.

## The matrix multiplication tensor | mmtensor | Tensor nhân ma trận | Established

This lecture defines a single three-index tensor that encodes the multiplication of $n\times n$ matrices. It uses [the tensor product](#tensor) to build the tensor and [contraction](#contraction) to read it. The main result says that a way of multiplying matrices with $r$ multiplications is the same thing as writing this tensor as a sum of $r$ simple tensors, so the cost of matrix multiplication becomes a question about [tensor rank](#flatten).

### Matrix units and the definition

:::note Notation
- $\mathbb{Q}$ is the set of rational numbers (fractions of integers). $\mathbb{C}$ is the set of complex numbers $a+bi$ with $a,b\in\mathbb{R}$ and $i^2=-1$.
- A **field** $F$ is a number system in which we can add, subtract, multiply, and divide by anything except zero. The full definition is in [a later lecture](#fields).
- $x\mapsto f(x)$ names the function that sends the input $x$ to the output $f(x)$.

Fix a field $F$ (for example $\mathbb{Q}$, $\mathbb{R}$ or $\mathbb{C}$) and an integer $n\ge1$. Let $F^{n\times n}$ be the vector space of $n\times n$ matrices. Its dimension is $n^2$.

:::definition Matrix unit
For $i,j\in\{1,\dots,n\}$ the **matrix unit** $E_{ij}$ is the $n\times n$ matrix with a 1 in row $i$, column $j$, and 0 elsewhere. The $n^2$ matrix units form a basis of $F^{n\times n}$, and every matrix is $A=\sum_{i,j}A_{ij}E_{ij}$.

:::definition Matrix multiplication tensor
The **matrix multiplication tensor** $\langle n,n,n\rangle$ is the element of $F^{n\times n}\otimes F^{n\times n}\otimes F^{n\times n}$ given by
$\langle n,n,n\rangle=\sum_{i=1}^n\sum_{j=1}^n\sum_{k=1}^n E_{ij}\otimes E_{jk}\otimes E_{ki}.$

The indices follow a cycle. The first factor has address $(i,j)$, the second $(j,k)$, the third $(k,i)$. The column of each factor equals the row of the next, and the column of the third equals the row of the first.

**Dimensions.** Each of the three factor spaces has dimension $n^2$, so the tensor lives in a space of dimension $n^2\cdot n^2\cdot n^2=n^6$. In the basis $E_{ab}\otimes E_{cd}\otimes E_{ef}$ its coefficient is 1 exactly when $b=c$, $d=e$ and $f=a$, and 0 otherwise. There are $n^3$ such addresses, one for each triple $(i,j,k)$.

:::example The case n = 2
For $n=2$ each factor space has dimension 4, the whole space has dimension $4^3=64$, and exactly $2^3=8$ coefficients equal 1:
$\begin{aligned}\langle2,2,2\rangle=\;&E_{11}\otimes E_{11}\otimes E_{11}+E_{11}\otimes E_{12}\otimes E_{21}+E_{12}\otimes E_{21}\otimes E_{11}+E_{12}\otimes E_{22}\otimes E_{21}\\&+E_{21}\otimes E_{11}\otimes E_{12}+E_{21}\otimes E_{12}\otimes E_{22}+E_{22}\otimes E_{21}\otimes E_{12}+E_{22}\otimes E_{22}\otimes E_{22}.\end{aligned}$
Each term is listed by its $(i,j,k)$ in the order 111, 112, 121, 122, 211, 212, 221, 222.

### Reading the tensor: the trace of ABC

To see why this tensor deserves its name, pair each factor with a matrix. For matrices $A,B,C$ define the pairing of a simple tensor by
$(X\otimes Y\otimes Z)(A,B,C)=\Big(\sum_{a,b}X_{ab}A_{ab}\Big)\Big(\sum_{c,d}Y_{cd}B_{cd}\Big)\Big(\sum_{e,f}Z_{ef}C_{ef}\Big)$
and extend linearly. Pairing $E_{ij}$ with $A$ picks out the entry $A_{ij}$. Therefore

$$\langle n,n,n\rangle(A,B,C)=\sum_{i,j,k}A_{ij}B_{jk}C_{ki}=\sum_{i,k}(AB)_{ik}C_{ki}=\operatorname{tr}(ABC).$$

The middle step contracts over $j$, which produces the matrix product $AB$. The last step is a contraction over $i$ and $k$, which is a trace. The tensor is the trilinear form $(A,B,C)\mapsto\operatorname{tr}(ABC)$ written in coordinates.

Take $C=E_{ki}$ for one fixed pair. Then $C_{ki}=1$ and all other entries vanish, so $\operatorname{tr}(ABE_{ki})=(AB)_{ik}$. The third slot reads off individual entries of the product, with the indices of the output transposed. This transposition is the price of the cyclic convention, which keeps the three slots symmetric.

### Bilinear algorithms and simple tensors

Most fast algorithms for matrix multiplication have one form.

:::definition Bilinear algorithm
A **bilinear algorithm with $r$ multiplications** for $n\times n$ matrices consists of linear functions $\alpha_1,\dots,\alpha_r$ and $\beta_1,\dots,\beta_r$ on $F^{n\times n}$ and scalars $\gamma_{t,ik}$, such that for all $A,B$:
$M_t=\alpha_t(A)\,\beta_t(B)\quad(t=1,\dots,r),\qquad (AB)_{ik}=\sum_{t=1}^r\gamma_{t,ik}M_t.$

Only the $r$ products $M_t$ count as multiplications. Additions and multiplications by fixed constants are not counted here. Write $\alpha_t(A)=\sum_{a,b}\alpha_{t,ab}A_{ab}$, so $\alpha_t$ is identified with the matrix $\sum\alpha_{t,ab}E_{ab}$; do the same for $\beta_t$. Define the third matrix $\tilde\gamma_t=\sum_{i,k}\gamma_{t,ik}E_{ki}$, with the indices transposed.

:::theorem Algorithms are decompositions
A bilinear algorithm with $r$ multiplications exists if and only if
$\langle n,n,n\rangle=\sum_{t=1}^r\alpha_t\otimes\beta_t\otimes\tilde\gamma_t.$
In particular the least number of multiplications in a bilinear algorithm equals the tensor rank of $\langle n,n,n\rangle$.

:::proof
Pair both sides with $(A,B,C)$. The left side gives $\operatorname{tr}(ABC)=\sum_{i,k}(AB)_{ik}C_{ki}$. The right side gives $\sum_t\alpha_t(A)\beta_t(B)\sum_{i,k}\gamma_{t,ik}C_{ki}$. A tensor in the triple product is determined by its values on all triples of basis matrices, so the tensor identity holds if and only if these two expressions agree for all $A,B,C$. Comparing the coefficients of $C_{ki}$, that happens if and only if $(AB)_{ik}=\sum_t\gamma_{t,ik}\alpha_t(A)\beta_t(B)$ for all $i,k$ and all $A,B$, which is the definition of the algorithm.

### The naive algorithm

The schoolbook rule $(AB)_{ik}=\sum_jA_{ij}B_{jk}$ is a bilinear algorithm. It forms one product $M_{ijk}=A_{ij}B_{jk}$ for every triple $(i,j,k)$, so it uses $n^3$ multiplications. Here $\alpha=E_{ij}$ and $\beta=E_{jk}$, and $M_{ijk}$ is used once, in the output entry $(i,k)$, so $\tilde\gamma=E_{ki}$. The decomposition it produces is the defining sum term by term.

:::example n = 2, top-left entry
The entry $(AB)_{11}=A_{11}B_{11}+A_{12}B_{21}$ uses the products $M_{111}$ and $M_{121}$. They correspond to the simple terms $E_{11}\otimes E_{11}\otimes E_{11}$ and $E_{12}\otimes E_{21}\otimes E_{11}$. Both have third factor $E_{11}$, because both feed the output entry $(1,1)$.

So $\operatorname{rank}\langle n,n,n\rangle\le n^3$. For $n=2$ this gives at most 8. The [Strassen lecture](#strassen) finds a decomposition with 7 terms. The same construction works for rectangular shapes: $\langle m,n,p\rangle=\sum E_{ij}\otimes E_{jk}\otimes E_{ki}$ with $i\le m$, $j\le n$, $k\le p$ encodes multiplying an $m\times n$ matrix by an $n\times p$ matrix and has $mnp$ nonzero coefficients.

:::check
How many coefficients of $\langle3,3,3\rangle$ are equal to 1?
One coefficient for each triple $(i,j,k)$ with each index in $\{1,2,3\}$.
There are $3^3=27$ triples, so 27 coefficients are 1 and the rest are 0.
27

:::exercise
For $\langle3,3,3\rangle$, give the dimension of each factor space, the dimension of the whole tensor space, and the fraction of coefficients that are nonzero.
Each factor is the space of $3\times3$ matrices.
Each factor space has dimension $3^2=9$. The whole space has dimension $9^3=729$. Exactly 27 coefficients are nonzero, so the fraction is $27/729=1/27$.

:::exercise
Let $A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$, $B=\begin{bmatrix}1&0\\3&1\end{bmatrix}$ and $C=I_2$. Compute $\langle2,2,2\rangle(A,B,C)$ from the eight-term sum, and check it against $\operatorname{tr}(ABC)$.
With $C=I_2$ only terms with $k=i$ survive, because $C_{ki}=0$ when $k\ne i$.
The surviving terms have $(i,j,k)$ equal to 111, 121, 212, 222, giving $A_{11}B_{11}+A_{12}B_{21}+A_{21}B_{12}+A_{22}B_{22}=1\cdot1+2\cdot3+0\cdot0+1\cdot1=8$. Directly, $AB=\begin{bmatrix}7&2\\3&1\end{bmatrix}$ and $\operatorname{tr}(AB\,I_2)=7+1=8$.

### Summary

- $\langle n,n,n\rangle=\sum_{i,j,k}E_{ij}\otimes E_{jk}\otimes E_{ki}$ lives in a space of dimension $n^6$ and has $n^3$ nonzero coefficients.
- As a trilinear form it is $(A,B,C)\mapsto\operatorname{tr}(ABC)$; the third slot reads entries of $AB$ with indices transposed.
- Bilinear algorithms with $r$ multiplications correspond exactly to decompositions into $r$ simple tensors.
- The naive algorithm gives rank at most $n^3$, so $\operatorname{rank}\langle2,2,2\rangle\le8$.

Stage 4 measures the complexity of tensors like this one. It opens with [bits and growth rates](#growth), the units used for every cost in the course. Its Strassen lecture then uses this dictionary to turn seven products into a rank bound.
