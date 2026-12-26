# 5. Tensor networks | Connecting tensors by shared indices and bounding cut ranks

## Tensor network diagrams | diagrams | Sơ đồ mạng tensor | Established

This lecture introduces a graphical notation for tensors and contractions. A tensor is drawn as a node with one leg per index, and a contraction is drawn by joining two legs. The notation records exactly the sums defined in [contraction and index notation](#contraction), and it makes the structure of long contractions visible at a glance. The rest of this stage uses it.

### Nodes and legs

:::definition Tensor diagram
A **tensor diagram** consists of nodes and legs. Each **node** stands for an array of coefficients. Each **leg** attached to a node stands for one index of that array, labelled by the index name. The number of legs of a node equals the order of its array.

Basic pictures, described in words:

| object | order | picture |
|---|---|---|
| number $c$ | 0 | a node with no legs |
| vector $v_i$ | 1 | a node with one leg $i$ |
| matrix $A_{ij}$ | 2 | a node with two legs $i$, $j$ |
| three-index tensor $T_{ijk}$ | 3 | a node with three legs $i$, $j$, $k$ |

Legs have no direction. Which side of the node a leg is drawn on carries no meaning; only the label matters. In the diagrams below a node is a circle, each leg is a line labelled by its index, and an open leg ends in empty space.

A three-index tensor:

```mermaid
flowchart LR
  T((T)) ----|i| a[" "]
  T ----|j| b[" "]
  T ----|k| c[" "]
  classDef open fill:none,stroke:none
  class a,b,c open
```

### Joining legs is contraction

:::definition Open and bond legs
In a diagram with several nodes, a leg that joins two nodes is a **bond leg** (or bond); its index is summed over. A leg attached to only one node is an **open leg**; its index is free. The value of the diagram is the array indexed by the open legs, obtained by multiplying the coefficients of all nodes and summing over all bond indices.

Two legs can be joined only if their indices have the same range.

**Matrix product.** Nodes $A$ (legs $i,j$) and $B$ (legs $j,k$) with the $j$ legs joined:

```mermaid
flowchart LR
  x[" "] ----|i| A((A)) ----|j| B((B)) ----|k| y[" "]
  classDef open fill:none,stroke:none
  class x,y open
```

The open legs are $i$ and $k$, so the value is a matrix, and the rule gives $\sum_jA_{ij}B_{jk}=(AB)_{ik}$.

**Matrix–vector product.** A node $A$ with legs $i,j$ and a node $v$ with leg $j$, joined along $j$, has one open leg $i$ and value $(Av)_i=\sum_jA_{ij}v_j$.

**Trace.** A single node $A$ whose two legs are joined to each other forms a closed loop. There are no open legs, so the value is a number: $\sum_iA_{ii}=\operatorname{tr}A$. Two nodes $A$ and $B$ joined by two bonds, $j$ from $A$ to $B$ and $i$ from $B$ back to $A$, form a loop with value $\sum_{i,j}A_{ij}B_{ji}=\operatorname{tr}(AB)$.

```mermaid
flowchart LR
  A((A)) ----|j| B((B))
  B ----|i| A
```

### Reading a diagram: a worked example

Take the diagram with three nodes in a row: a vector $u$ with leg $i$, a matrix $A$ with legs $i,j$, and a vector $v$ with leg $j$. Both legs are bonds, so there are no open legs and the value is the number

$$\sum_{i}\sum_{j}u_iA_{ij}v_j=u^{T}Av.$$

Let $u=(1,2)$, $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ and $v=(1,1)$. The diagram does not prescribe an order of summation. Two orders:

$$\begin{aligned}&\text{contract }j\text{ first:} && Av=(1+2,\;3+4)=(3,7), && u\cdot(Av)=1\cdot3+2\cdot7=17,\\ &\text{contract }i\text{ first:} && u^{T}A=(1+6,\;2+8)=(7,10), && (u^{T}A)\cdot v=7+10=17.\end{aligned}$$

Both orders give 17. This holds in general, because a finite double sum may be summed in either order. The value of a diagram depends only on the diagram. The cost of computing it, however, depends on the order; the lecture on [bond dimension and contraction cost](#bonds) counts this.

### Counting legs

Two rules make diagrams quick to check.

1. **Order of the value.** The order of the result equals the number of open legs.
2. **Shape of the value.** The result has one index for each open leg, with that leg's range.

:::example A three-index tensor with a vector attached
Let $T$ be the $2\times2\times2$ array with $T_{ijk}=4i+2j+k+1$ from [the contraction lecture](#contraction), and attach the vector $v=(2,1)$ to leg $k$. The open legs are $i$ and $j$, so the value is a $2\times2$ matrix. The rule gives $S_{ij}=\sum_kT_{ijk}v_k$, and that lecture computed $S=\begin{bmatrix}4&10\\16&22\end{bmatrix}$. Joining the two open legs of $S$ to each other closes a loop and gives $\operatorname{tr}S=26$.

The same notation describes the objects of earlier stages. A simple tensor $u\otimes v\otimes w$ is three separate one-leg nodes with no bonds between them, drawn side by side. A sum of $r$ simple tensors, written as $\sum_{t=1}^r u_t\otimes v_t\otimes w_t$, is three nodes $U$, $V$, $W$ (matrices whose columns are the $u_t$, $v_t$, $w_t$) all attached to a central unit tensor $\langle r\rangle$ by bonds of range $r$. This is the statement from [restrictions](#restriction) that rank at most $r$ means a restriction of $\langle r\rangle$, drawn as a picture.

:::check
A node $T$ with legs $i,j,k$ has its leg $k$ joined to a vector node, and its leg $i$ joined to one leg of a matrix node $M$ whose other leg $l$ is left free. How many open legs does the diagram have?
Count the legs that are attached to only one node.
The bonds are $k$ and $i$. The open legs are $j$ on $T$ and $l$ on $M$. The value is a matrix with indices $j,l$.
2

:::exercise
Draw (in words) the diagram for $\sum_{i}x_iy_iz_i$ as a contraction of the equality tensor $D$ on three labels with three vectors, and evaluate it for $x=(1,1,1)$, $y=(1,2,3)$, $z=(2,0,1)$.
$D_{ijk}$ is 1 when $i=j=k$ and 0 otherwise; attach one vector to each of its legs.
The diagram is a node $D$ with three legs, each joined to a one-leg node $x$, $y$ or $z$. All legs are bonds, so the value is a number: $\sum_{i,j,k}D_{ijk}x_iy_jz_k=\sum_ix_iy_iz_i=1\cdot1\cdot2+1\cdot2\cdot0+1\cdot3\cdot1=2+0+3=5$.

:::exercise
Describe the diagram of $\operatorname{tr}(ABC)$ for $n\times n$ matrices, and use it to explain why $\operatorname{tr}(ABC)=\operatorname{tr}(BCA)$.
Write $\operatorname{tr}(ABC)$ as a triple sum and read off which indices are shared.
$\operatorname{tr}(ABC)=\sum_{i,j,k}A_{ij}B_{jk}C_{ki}$. The diagram is a closed loop of three nodes: $A$ and $B$ share bond $j$, $B$ and $C$ share bond $k$, $C$ and $A$ share bond $i$. $\operatorname{tr}(BCA)=\sum_{j,k,i}B_{jk}C_{ki}A_{ij}$ gives the same three nodes with the same three bonds, so it is the same diagram and has the same value. This is also why [the matrix multiplication tensor](#mmtensor) is written with the cyclic index pattern.

### Summary

- A node is an array; each leg is one of its indices.
- Joining two legs of equal range is a contraction; joined legs are bonds, unjoined legs are open.
- The value of a diagram is indexed by its open legs and does not depend on the order of summation.
- Matrix product, matrix–vector product and trace are the simplest diagrams; a trace is a closed loop.

The next lecture, on local maps and wires, uses diagrams in which the nodes are sites and the bonds are shared labels.



## Local maps and wires | wires | Ánh xạ cục bộ và dây nối | Model definitions

Take two sites A and B, each with a slot holding one of $r$ labels. A **wire** of size $r$ between them is the tensor in which both ends carry the same label. Its coefficient array is the $r\times r$ identity matrix.

### One label or two?

$$E_r=\sum_{i=1}^r e_i\otimes e_i.$$

Take a second independent wire of size $s$. Grouping factors by site, each endpoint sees the pair $(i,j)$. There are $rs$ pairs and the two endpoints agree on the entire pair. After ordering pairs consistently, the product is $E_{rs}$. In particular $n$ independent binary wires give $I_{2^n}$.

### Local processing

A local map acts linearly at a single site. On a simple tensor the joint action sends $u\otimes v$ to $Pu\otimes Qv$. Extend this to sums. In matrix coordinates it sends $M$ to $PMQ^T$. The image of a composition cannot have greater rank than the intervening map. A local transformation therefore cannot raise this two-site rank.

At a site with two slots, the local map can process the two jointly. It can test equality on the basis pairs and send a mismatched pair to zero. Defining images on a basis determines a linear map even when the description sounds like an if-statement.

### Make three sites agree

Send one wire from A to B and a second from A to C. Before processing, A holds $(i,j)$, B holds $i$, and C holds $j$. At A keep matched pairs, outputting $e_i$ when $i=j$. Extend linearly. The surviving sum is exactly the three-site equality tensor.

```mermaid
flowchart TD
A[Site A holds i and j] --> B[Site B holds i]
A --> C[Site C holds j]
A --> D[A keeps equal pairs]
```

:::check
Two independent wires of sizes three and four join the same two sites. What is the rank before further local maps?
Use one label per ordered pair.
After regrouping we have the twelve by twelve identity. Its rank is 12.
12

:::exercise
For binary labels, list all basis pairs at A in the three-site construction. Which are killed? Why does the operation preserve sums?
Write down the images of all four basis vectors.
The pairs 00 and 11 become the corresponding single labels. The pairs 01 and 10 map to zero. On any sum of basis vectors apply those replacements with their original coefficients. This rule is linear by construction.

## Bond dimension and contraction cost | bonds | Chiều liên kết và chi phí phép co | Established

This lecture attaches numbers to the bonds of a [tensor network diagram](#diagrams). The bond dimension measures how much a bond can carry, and the contraction cost measures how much arithmetic it takes to evaluate the network. It builds on the cost of [multiplying two matrices](#product) and on [local maps and wires](#wires), where a bond of size $r$ is a wire $E_r$.

### Bond dimension

:::definition Bond dimension
The **bond dimension** of a bond in a tensor network is the number of values its index can take. If the bond index runs over $\{1,\dots,r\}$, the bond dimension is $r$.

A bond of dimension 1 carries only one label. Summing over it is a sum with one term, so the two nodes it joins are multiplied without any shared index. A network whose bonds all have dimension 1 therefore represents a simple tensor. Larger bonds allow correlations between nodes.

In [local maps and wires](#wires) two independent wires of sizes $r$ and $s$ between the same two sites combine into one wire of size $rs$. In bond language, parallel bonds of dimensions $r$ and $s$ between the same two nodes can be merged into a single bond of dimension $rs$ by pairing their labels. In particular $n$ parallel bonds of dimension 2 are one bond of dimension $2^n$.

:::definition Bits of a bond
The **size in bits** of a bond of dimension $r$ is $\log_2 r$. A bond of dimension $2^n$ has size $n$ bits, matching $n$ parallel binary wires. For a network with bond dimensions $r_1,\dots,r_m$, the total bond size is $\sum_{e=1}^m\log_2r_e=\log_2\big(r_1r_2\cdots r_m\big)$.

Logarithms turn the merging rule into addition: merging bonds of $a$ bits and $b$ bits gives a bond of $a+b$ bits. Stage 10 assigns a cost to shared labels in a related additive way; [a price for a shared label](#geometry) gives the definition the course uses. This lecture only sets up the bookkeeping of bits and does not anticipate that definition.

### The cost of one contraction

:::definition Contraction cost
Contracting two nodes over their shared bonds by the direct formula costs one multiplication for every assignment of values to all indices involved, open and bonded. The **cost** of the contraction is therefore the product of the ranges of all distinct indices of the two nodes.

For matrices this is the familiar count. A $p\times q$ matrix times a $q\times s$ matrix involves the indices $i\le p$, $j\le q$, $k\le s$, so it costs $pqs$ multiplications and produces a $p\times s$ matrix. The contraction of a $3\times4\times5$ array with a $5\times6$ matrix in the [contraction lecture](#contraction) cost $3\cdot4\cdot5\cdot6=360$.

To evaluate a network with several nodes, contract two nodes at a time until one node remains. The order of these pairwise steps is called the **contraction order**. The final value does not depend on the order. The cost does.

### Contraction order: a worked example

Let $A$ be $10\times100$, $B$ be $100\times5$ and $C$ be $5\times50$. The diagram is a chain $A - B - C$ with bonds of dimensions 100 and 5 and open legs of dimensions 10 and 50. The value is the $10\times50$ matrix $ABC$. There are two orders.

**Order 1: $(AB)C$.**

$$\begin{aligned}AB:&\quad 10\cdot100\cdot5=5000\text{ multiplications, result }10\times5,\\ (AB)C:&\quad 10\cdot5\cdot50=2500\text{ multiplications, result }10\times50.\end{aligned}$$

Total: $5000+2500=7500$.

**Order 2: $A(BC)$.**

$$\begin{aligned}BC:&\quad 100\cdot5\cdot50=25000\text{ multiplications, result }100\times50,\\ A(BC):&\quad 10\cdot100\cdot50=50000\text{ multiplications, result }10\times50.\end{aligned}$$

Total: $25000+50000=75000$.

The second order costs ten times as much. The reason is visible in the diagram. Order 1 first eliminates the bond of dimension 100, leaving an intermediate with a small leg of dimension 5. Order 2 first eliminates the small bond and creates a $100\times50$ intermediate. A good order removes large bonds early and keeps intermediate nodes small.

| order | first step | second step | total |
|---|---|---|---|
| $(AB)C$ | 5000 | 2500 | 7500 |
| $A(BC)$ | 25000 | 50000 | 75000 |

For chains of matrices the best order can be found efficiently by dynamic programming. For general networks, finding the cheapest contraction order is a hard optimization problem, and in practice one uses heuristics.

### Bond dimension controls cost

Consider a chain of $n$ nodes in which each interior bond has dimension $r$ and each node has one open leg of dimension $d$. Contracting from left to right, each step joins an intermediate node with one more node. Joining an intermediate node that carries $k$ open legs and one bond to the next node (legs: bond $r$, open $d$, bond $r$) costs $d^k\cdot r\cdot d\cdot r=d^{k+1}r^2$. Doubling every bond dimension multiplies the cost of each such step by 4. Bond dimension is the main parameter that decides whether a network can be evaluated in practice, which is why later lectures try to bound it from below and keep it small from above.

The following code counts the cost of both orders in the worked example.

```python
# Cost of multiplying a p x q matrix by a q x s matrix is p*q*s.
def cost(p, q, s):
    return p * q * s

order1 = cost(10, 100, 5) + cost(10, 5, 50)     # (AB)C
order2 = cost(100, 5, 50) + cost(10, 100, 50)   # A(BC)
print(order1, order2)                           # 7500 75000
```

:::check
Let $A$ be $2\times3$, $B$ be $3\times4$ and $C$ be $4\times5$. What is the cost of the cheaper of the two orders for computing $ABC$?
Compute $2\cdot3\cdot4+2\cdot4\cdot5$ and $3\cdot4\cdot5+2\cdot3\cdot5$.
Order $(AB)C$ costs $24+40=64$. Order $A(BC)$ costs $60+30=90$. The cheaper cost is 64.
64

:::exercise
A network has three bonds of dimensions 2, 4 and 8. What is its total bond size in bits, and what single bond dimension would carry the same number of bits?
Add the logarithms base 2.
$\log_22+\log_24+\log_28=1+2+3=6$ bits. A single bond of dimension $2^6=64=2\cdot4\cdot8$ carries the same number of bits.

:::exercise
Let $A$ and $B$ be $100\times100$ matrices and $x,y$ vectors of length 100. Compare the costs of computing the number $x^TABy$ by the orders $((x^TA)B)y$ and $x^T((AB)y)$.
A row vector times a $100\times100$ matrix costs $1\cdot100\cdot100$; a dot product of length 100 costs 100.
Order $((x^TA)B)y$: $x^TA$ costs $10^4$, times $B$ costs $10^4$, the dot product with $y$ costs 100, total $20100$. Order $x^T((AB)y)$: $AB$ costs $100^3=10^6$, then $(AB)y$ costs $10^4$, then the dot product costs 100, total $1010100$. The first order is about 50 times cheaper, because it never creates a node with two legs of dimension 100.

### Summary

- The bond dimension is the range of a bond index; parallel bonds of dimensions $r$ and $s$ merge into one bond of dimension $rs$.
- The size of a bond in bits is $\log_2r$; bits of merged bonds add.
- A pairwise contraction costs the product of the ranges of all indices involved; for matrices, $pqs$.
- The contraction order does not change the value but can change the cost by large factors.

The next lecture studies a network shape whose bond dimensions are easy to control: the chain, called a matrix product state.

## Matrix product states | mps | Trạng thái tích ma trận | Established

This lecture defines matrix product states, also called tensor trains: tensor networks whose diagram is a chain. Each entry of the tensor is a product of small matrices, one chosen at each site. It builds on [tensor network diagrams](#diagrams) and [bond dimension](#bonds), and it ends with an algorithm sketch that uses the [singular value decomposition](#svd).

### The definition

Fix $n\ge2$ sites. At site $k$ the index $i_k$ takes $d$ values, $i_k\in\{0,\dots,d-1\}$. A tensor $T$ on these sites has $d^n$ entries $T_{i_1i_2\cdots i_n}$.

:::definition Matrix product state
A **matrix product state** (MPS), or **tensor train**, with bond dimensions $r_1,\dots,r_{n-1}$ consists of matrices $A_k[i]$, one for each site $k$ and each value $i$ of its index, with sizes
$A_1[i]:1\times r_1,\qquad A_k[i]:r_{k-1}\times r_k\;(2\le k\le n-1),\qquad A_n[i]:r_{n-1}\times1.$
It represents the tensor with entries
$T_{i_1i_2\cdots i_n}=A_1[i_1]\,A_2[i_2]\cdots A_n[i_n].$

The product is a $1\times1$ matrix, so it is a number. Written with sums, it is

$$T_{i_1\cdots i_n}=\sum_{a_1=1}^{r_1}\cdots\sum_{a_{n-1}=1}^{r_{n-1}}A_1[i_1]_{1,a_1}\,A_2[i_2]_{a_1,a_2}\cdots A_n[i_n]_{a_{n-1},1}.$$

In the diagram language, site $k$ is a node with an open leg $i_k$ and bond legs $a_{k-1}$ and $a_k$. The bonds join neighbouring sites in a chain, and $r_k$ is the dimension of the bond between sites $k$ and $k+1$.

```mermaid
flowchart LR
  S1((A1)) ----|a1| S2((A2)) ----|a2| S3((A3))
  S1 ----|i1| o1[" "]
  S2 ----|i2| o2[" "]
  S3 ----|i3| o3[" "]
  classDef open fill:none,stroke:none
  class o1,o2,o3 open
```

Each site node carries one open leg $i_k$, the index of the tensor at that site, and one or two bond legs.

### Worked example: the equality tensor on three sites

Let $d=2$ and $n=3$, and let $G$ be the equality tensor: $G_{000}=G_{111}=1$ and all other six entries are 0. Take bond dimensions $r_1=r_2=2$ and

$$A_1[0]=\begin{bmatrix}1&0\end{bmatrix},\quad A_1[1]=\begin{bmatrix}0&1\end{bmatrix},\quad A_2[0]=\begin{bmatrix}1&0\\0&0\end{bmatrix},\quad A_2[1]=\begin{bmatrix}0&0\\0&1\end{bmatrix},\quad A_3[0]=\begin{bmatrix}1\\0\end{bmatrix},\quad A_3[1]=\begin{bmatrix}0\\1\end{bmatrix}.$$

The bond index records "the label seen so far". $A_1[i]$ sets it to $i$. $A_2[i]$ keeps it only if it equals $i$. $A_3[i]$ reads it and checks it equals $i$. Compute four entries step by step.

$$\begin{aligned}G_{000}&=\begin{bmatrix}1&0\end{bmatrix}\begin{bmatrix}1&0\\0&0\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}1&0\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=1,\\ G_{010}&=\begin{bmatrix}1&0\end{bmatrix}\begin{bmatrix}0&0\\0&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}0&0\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=0,\\ G_{110}&=\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}0&0\\0&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=0,\\ G_{111}&=\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}0&0\\0&1\end{bmatrix}\begin{bmatrix}0\\1\end{bmatrix}=\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}0\\1\end{bmatrix}=1.\end{aligned}$$

The other four entries are 0 by the same reasoning. The same pattern, with $A_k[i]=E_{ii}$ at every interior site, represents the equality tensor on any number of binary sites with all bond dimensions 2.

Bond dimension 1 would not suffice. With $r_1=1$, the entry would factor as $T_{i_1i_2i_3}=x_{i_1}\cdot y_{i_2i_3}$, so the flattening across site 1 would have rank at most 1. The flattening of $G$ across site 1 has rank 2, as computed in [the flattening lecture](#flatten). The [cut bound](#cutbound) makes this argument general.

The code below evaluates this MPS on four sites and lists the nonzero entries.

```python
# Equality tensor on n binary sites as an MPS with bond dimension 2.
from itertools import product

def matmul(X, Y):
    return [[sum(X[i][k] * Y[k][j] for k in range(len(Y))) for j in range(len(Y[0]))] for i in range(len(X))]

n = 4
first = {0: [[1, 0]], 1: [[0, 1]]}                     # 1 x 2
middle = {0: [[1, 0], [0, 0]], 1: [[0, 0], [0, 1]]}    # 2 x 2
last = {0: [[1], [0]], 1: [[0], [1]]}                  # 2 x 1

nonzero = []
for idx in product([0, 1], repeat=n):
    M = first[idx[0]]
    for i in idx[1:-1]:
        M = matmul(M, middle[i])
    value = matmul(M, last[idx[-1]])[0][0]
    if value != 0:
        nonzero.append(("".join(map(str, idx)), value))
print(nonzero)   # [('0000', 1), ('1111', 1)]
```

### Storage

An MPS stores the entries of all its matrices. With $d$ values per site and all bond dimensions equal to $r$, the count is

$$d\,r+(n-2)\,d\,r^2+d\,r=d\big(2r+(n-2)r^2\big),$$

compared with $d^n$ entries for the full array. For the equality tensor ($d=r=2$) this is $2(4+4(n-2))=8n-8$.

| $n$ | full array $2^n$ | MPS $8n-8$ |
|---|---|---|
| 3 | 8 | 16 |
| 10 | 1024 | 72 |
| 20 | 1048576 | 152 |

For three sites the MPS is larger than the array. The saving appears as $n$ grows: storage is linear in $n$ when bond dimensions are bounded, while the full array grows exponentially. Not every tensor has small bond dimensions; for a generic tensor the required bond dimensions grow exponentially towards the middle of the chain.

### Computing an MPS: the TT-SVD idea

Given a full array, an MPS can be computed by repeated SVDs of flattenings. The sketch, for $n$ sites with $d$ values each:

1. Reshape $T$ into a $d\times d^{n-1}$ matrix (rows $i_1$, columns $i_2\cdots i_n$). Compute its SVD $U\Sigma V^T$. Let $r_1$ be its rank and keep the first $r_1$ columns of $U$, a $d\times r_1$ matrix. Row $i_1$ of this matrix is the $1\times r_1$ matrix $A_1[i_1]$.
2. Keep the remaining factor $\Sigma V^T$, an $r_1\times d^{n-1}$ matrix. Reshape it into an $(r_1d)\times d^{n-2}$ matrix (rows $(a_1,i_2)$). Its SVD gives $r_2$ and the matrices $A_2[i_2]$.
3. Repeat until the last site, whose matrices are the final remainder.

:::theorem TT-SVD (Oseledets, 2011)
The procedure above produces an exact MPS whose bond dimension $r_k$ equals the rank of the flattening of $T$ that groups sites $1,\dots,k$ against sites $k+1,\dots,n$. If at each step the singular values below a threshold are discarded, with discarded part of Frobenius norm $\varepsilon_k$ at step $k$, the resulting MPS differs from $T$ by at most $\sqrt{\varepsilon_1^2+\cdots+\varepsilon_{n-1}^2}$ in Frobenius norm. We state this without proof; see I. Oseledets, "Tensor-train decomposition", SIAM Journal on Scientific Computing 33 (2011).

The truncation step uses the optimality of [low-rank approximation](#lowrank) at each flattening.

:::check
How many numbers does the bond-dimension-2 MPS of the equality tensor on 10 binary sites store?
Use $8n-8$.
$8\cdot10-8=72$, compared with $2^{10}=1024$ entries in the full array.
72

:::exercise
Verify that the MPS with $A_1[0]=\begin{bmatrix}1&0\end{bmatrix}$, $A_1[1]=\begin{bmatrix}0&1\end{bmatrix}$, $A_2[0]=I_2$, $A_2[1]=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, $A_3[0]=\begin{bmatrix}0\\1\end{bmatrix}$, $A_3[1]=\begin{bmatrix}1\\0\end{bmatrix}$ represents $W$, with $W_{100}=W_{010}=W_{001}=1$ and all other entries 0.
The bond index records whether a 1 has been seen (value 1) or not (value 0); $A_3$ accepts only "exactly one 1 in total".
$W_{100}=\begin{bmatrix}0&1\end{bmatrix}I_2\begin{bmatrix}0\\1\end{bmatrix}=1$. $W_{010}$: $\begin{bmatrix}1&0\end{bmatrix}\begin{bmatrix}0&1\\0&0\end{bmatrix}=\begin{bmatrix}0&1\end{bmatrix}$, times $\begin{bmatrix}0\\1\end{bmatrix}$ gives 1. $W_{001}=\begin{bmatrix}1&0\end{bmatrix}I_2\begin{bmatrix}1\\0\end{bmatrix}=1$. $W_{000}=\begin{bmatrix}1&0\end{bmatrix}\begin{bmatrix}0\\1\end{bmatrix}=0$. $W_{110}$: $\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}0&1\\0&0\end{bmatrix}=\begin{bmatrix}0&0\end{bmatrix}$, so 0, and $W_{111}=0$ likewise. $W_{101}=\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=0$. $W_{011}$: $\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=0$. All eight entries match.

:::exercise
Run exact TT-SVD in your head on the equality tensor $G$ on three binary sites. What bond dimensions $r_1$ and $r_2$ does it produce, and why?
By the theorem, $r_k$ is the rank of the flattening that groups sites $1..k$ against the rest.
The flattening of sites $\{1\}$ against $\{2,3\}$ is $\begin{bmatrix}1&0&0&0\\0&0&0&1\end{bmatrix}$, of rank 2, so $r_1=2$. The flattening of $\{1,2\}$ against $\{3\}$ has rows indexed by $i_1i_2=00,01,10,11$ and columns by $i_3$; its nonzero rows are $00\mapsto(1,0)$ and $11\mapsto(0,1)$, so its rank is 2 and $r_2=2$. This matches the hand-built MPS above.

### Summary

- An MPS writes each entry as a product $A_1[i_1]A_2[i_2]\cdots A_n[i_n]$ of matrices; its diagram is a chain with bond dimensions $r_1,\dots,r_{n-1}$.
- The equality tensor on $n$ binary sites has an MPS with all bond dimensions 2.
- Storage is $d(2r+(n-2)r^2)$ numbers for constant bond dimension $r$, linear in $n$.
- TT-SVD computes an MPS by successive SVDs of flattenings, with $r_k$ equal to a flattening rank.

The next lecture proves the general statement behind these examples: a flattening rank is at most the product of the bond dimensions cut.



## The cut bound | cutbound | Cận theo lát cắt | Elementary proof

This lecture proves the basic lower-bound tool for tensor networks: across any cut of the network, the rank of the corresponding flattening is at most the product of the dimensions of the bonds that cross the cut. It combines [flattening](#flatten), [bond dimension](#bonds) and the examples of [matrix product states](#mps). The result is standard, established mathematics, and the proof uses only the fact that a sum of $N$ matrices of rank at most 1 has rank at most $N$.

### Networks and cuts

:::note Notation
- $(i_v)_{v\in V}$ is a family: one index $i_v$ for each element $v$ of $V$.
- $\prod_{v\in V}$ multiplies one factor for each $v$ in $V$.
- $e\ni v$ says that the edge $e$ has $v$ as one of its ends. It is $v\in e$ read from right to left.
- $V\setminus S$ is the set of elements of $V$ that are not in $S$.

:::definition Tensor network
A **tensor network** consists of a finite graph with vertex set $V$ (the sites) and edge set $E$ (the bonds), a bond dimension $r_e$ for each edge $e$, and at each site $v$ an array $N^{(v)}$. The array at $v$ has one open index $i_v$ (its physical leg) and one bond index $a_e$ for each edge $e$ at $v$. The network represents the tensor
$T_{(i_v)_{v\in V}}=\sum_{(a_e)_{e\in E}}\;\prod_{v\in V}N^{(v)}_{i_v,\,(a_e)_{e\ni v}},$
where each $a_e$ runs over $\{1,\dots,r_e\}$.

:::definition Cut and crossing edges
A **cut** is a split of the sites into two nonempty sets $S$ and $\bar S=V\setminus S$. An edge **crosses** the cut if it has one end in $S$ and the other in $\bar S$; write $\partial S$ for the set of crossing edges. The **flattening across the cut**, $T_{(S\mid\bar S)}$, is the matrix whose rows are indexed by the open indices at sites in $S$ and whose columns are indexed by the open indices at sites in $\bar S$.

### The theorem

:::theorem Cut bound
For every tensor network and every cut $(S,\bar S)$,
$\operatorname{rank}T_{(S\mid\bar S)}\le\prod_{e\in\partial S}r_e,\qquad\text{equivalently}\qquad\log_2\operatorname{rank}T_{(S\mid\bar S)}\le\sum_{e\in\partial S}\log_2r_e.$

:::proof
Split the bond indices into three groups: those on edges inside $S$, those on edges inside $\bar S$, and those on crossing edges. Write $\beta=(a_e)_{e\in\partial S}$ for an assignment of values to the crossing bonds; there are $\prod_{e\in\partial S}r_e$ such assignments. Fix $\beta$. Every factor $N^{(v)}$ with $v\in S$ depends only on open indices in $S$, internal bonds of $S$, and $\beta$. So the sum over internal bonds of $S$ of the product of these factors is a function $X_\beta$ of the open indices in $S$ alone. Similarly the factors at sites of $\bar S$ give a function $Y_\beta$ of the open indices in $\bar S$ alone. The defining sum regroups as $T=\sum_\beta X_\beta\otimes Y_\beta$. As a matrix with rows indexed by $S$ and columns by $\bar S$, each term $X_\beta\otimes Y_\beta$ is a column vector times a row vector, so it has rank at most 1. A sum of $\prod_{e\in\partial S}r_e$ matrices of rank at most 1 has rank at most $\prod_{e\in\partial S}r_e$.

The logarithmic form says: the number of bits of rank across a cut is at most the number of bits of bond that cross it. Read in reverse, the theorem is a lower bound on resources. If a tensor has flattening rank $R$ across a cut, then every network that represents it exactly must have $\prod_{e\in\partial S}r_e\ge R$ for that cut. For an MPS the cut between sites $1,\dots,k$ and $k+1,\dots,n$ crosses only bond $k$, so $r_k$ is at least the rank of that flattening. TT-SVD in [the MPS lecture](#mps) attains this.

### Worked example: a triangle of three sites

Take three sites $A,B,C$ joined in a triangle by bonds $AB$, $BC$, $CA$, each of dimension 2. Each site keeps the labels of its two bonds as its open index. Site $A$ has open index $(a,c)$, with $a$ the label on bond $AB$ and $c$ the label on bond $CA$; site $B$ has $(a',b)$; site $C$ has $(b',c')$. Each node array is 1 when its open index equals the pair of its bond labels and 0 otherwise. Summing over the bond labels gives

$$T_{(a,c),(a',b),(b',c')}=[a=a']\,[b=b']\,[c=c'],$$

where $[\,\cdot\,]$ is 1 if the condition holds and 0 otherwise. This is the triangle of three wires from [local maps and wires](#wires): $E_2$ on each pair of sites.

**Cut $\{A\}\mid\{B,C\}$.** The crossing edges are $AB$ and $CA$, so the bound is $2\cdot2=4$. The flattening has 4 rows, indexed by $(a,c)$, and $4\cdot4=16$ columns, indexed by $(a',b,b',c')$. Row $(a,c)$ has a 1 exactly in the columns with $a'=a$, $c'=c$ and $b=b'$. There are two such columns ($b=b'=0$ and $b=b'=1$). Different rows have their ones in disjoint sets of columns, and every row is nonzero, so the four rows are independent and the rank is 4. **The bound is attained.**

**Strictness.** Remove bond $BC$ and replace the node at $A$ by the local map of [local maps and wires](#wires) that keeps only matched pairs $a=c$ and outputs that label. The network now represents the three-site equality tensor $G$ with $d=2$. The cut $\{A\}\mid\{B,C\}$ still crosses two bonds of dimension 2, so the bound is 4, but $\operatorname{rank}G_{(A\mid BC)}=2$. The cut $\{B\}\mid\{A,C\}$ crosses only bond $AB$, giving the bound 2, which equals the rank. The bound is an inequality: tight for some cuts and some networks, strict for others.

| network | cut | crossing bonds | bound | actual rank |
|---|---|---|---|---|
| triangle of wires | $A\mid BC$ | $AB$, $CA$ | 4 | 4 |
| equality via $A$ | $A\mid BC$ | $AB$, $CA$ | 4 | 2 |
| equality via $A$ | $B\mid AC$ | $AB$ | 2 | 2 |

### One network, not a sum of networks

The proof used the structure of a single network: one graph, one sum over bond labels. If a tensor is written as a sum $T=T^{(1)}+T^{(2)}$ of two networks, each satisfying the cut bound with product $P$, then subadditivity of matrix rank gives only $\operatorname{rank}T_{(S\mid\bar S)}\le2P$. With many terms the bound degrades further. Lower bounds for sums of networks, and for approximations as in [border rank](#border), need more than this lecture's argument. [Why one cut falls short](#cuts) returns to this point in stage 10.

:::check
A triangle network has bonds $AB$, $BC$, $CA$ of dimensions 2, 3 and 5. What is the cut bound for the cut $\{A\}\mid\{B,C\}$?
Multiply the dimensions of the bonds with exactly one end at $A$.
The crossing bonds are $AB$ (dimension 2) and $CA$ (dimension 5), so the bound is $2\cdot5=10$.
10

:::exercise
An MPS on four sites has bond dimensions $r_1,r_2,r_3$ (bond $k$ joins sites $k$ and $k+1$). Give the cut bound for the cuts $\{1,2\}\mid\{3,4\}$ and $\{1,3\}\mid\{2,4\}$.
List the edges with one end on each side.
For $\{1,2\}\mid\{3,4\}$ only bond 2 crosses, so the bound is $r_2$. For $\{1,3\}\mid\{2,4\}$ the bonds $1$–$2$, $2$–$3$ and $3$–$4$ all cross, so the bound is $r_1r_2r_3$. Cuts that are not contiguous in the chain cross more bonds and give weaker bounds.

:::exercise
Show that the cut bound is attained for the equality tensor on $n$ binary sites, written as the MPS with all bond dimensions 2, for every contiguous cut $\{1,\dots,k\}\mid\{k+1,\dots,n\}$ with $1\le k\le n-1$.
The bound is 2; compute the flattening's rank directly.
The cut crosses only bond $k$, of dimension 2, so the rank is at most 2. The flattening has rows indexed by $i_1\cdots i_k$ and columns by $i_{k+1}\cdots i_n$. Only the row $0\cdots0$ (with a 1 in column $0\cdots0$) and the row $1\cdots1$ (with a 1 in column $1\cdots1$) are nonzero, and they are independent. So the rank is 2 and the bound is attained.

### Summary

- For one tensor network and any cut, the flattening rank across the cut is at most the product of the dimensions of the crossing bonds.
- In bits: $\log_2$ of the flattening rank is at most the sum of $\log_2r_e$ over crossing bonds.
- Read in reverse, a large flattening rank forces large bonds across every network that represents the tensor exactly.
- The bound can be attained (triangle of wires) or strict (equality tensor across the site that does the matching), and it does not directly apply to sums of networks.

The next stage leaves tensors for abstract algebra and number theory; stage 10 returns to the cut bound and asks how much of it survives for sums and approximations.
