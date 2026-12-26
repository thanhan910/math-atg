# 11. Convex geometry | Recover perimeter weights from projections and cuts

## Support functions and width | support | Hàm tựa và độ rộng | Established

In [the triangle lab](#geometry) a blue segment measured a projection. Suppose we only know the coordinates of a thousand sites. Do we need to sort the boundary vertices to find that segment?

:::definition Support function
For a nonempty finite set $S$ and its convex hull $K$, the support function in direction $u$ is
$$h_K(u)=\max_{x\in K} u\cdot x.$$
For a unit vector $u$ the width is $w_K(u)=h_K(u)+h_K(-u)$. The second term subtracts the smallest projection.

### Only the extreme values matter

:::proof
Each $x\in K$ is a convex combination $\sum_i a_i x_i$ of sites with $a_i\ge0$ and $\sum_i a_i=1$. Its projection is a weighted average of the projections of the sites. It cannot exceed their maximum, which some site attains. The same argument for $-u$ gives the minimum.

For a rectangle with corners $(0,0),(a,0),(0,b),(a,b)$ and $u=(\cos\theta,\sin\theta)$, the horizontal and vertical coordinates vary independently. Thus

$$w_K(u)=a|\cos\theta|+b|\sin\theta|.$$

```lab
width
```

:::theorem Planar mean width
For a convex polygon of perimeter $P$, the average width over directions is $P/\pi$. Multiplying by $\pi/2$ normalizes a unit segment to one and gives $\Delta(K)=P/2$.

:::proof
The two boundary paths between extreme projections both cover the interval monotonically. The sum of projected edge lengths is twice the width. Each edge of length $\ell$ contributes an average $\ell\int_0^\pi|\cos t|\,dt/\pi=2\ell/\pi$. Sum over edges and divide by two.

:::check
What is the normalized mean width of a $3$ by $4$ rectangle?
Use its perimeter.
The perimeter is $14$, giving $7$. The diagonal length is $5$.
7

:::exercise
Translate every site by $v$. What happens to $h_K(u)$ and $w_K(u)$?
Expand $u\cdot(x+v)$.
The support function gains $u\cdot v$. The opposite direction gains $-u\cdot v$, so the width stays fixed.

## Gaussian projections and the integral over cuts | gaussian | Hình chiếu Gauss và tích phân theo lát cắt | Established

A shared label contributes to a [flattening rank](#onecut) exactly when the cut separates its sites. How much of the real line separates them?

### A threshold moving along a line

Fix a vector $g$. Project $x$ to $g\cdot x$ and cut at $t$, putting values below $t$ on the left. A label on $I$ crosses for an interval of length

$$W_g(I)=\max_{x\in I}g\cdot x-\min_{x\in I}g\cdot x.$$

:::note Notation
$\int_{\mathbb R}f(t)\,dt$ is the integral over the whole real line, also written $\int_{-\infty}^{\infty}f(t)\,dt$.

For a product $Y$ of independent labels, let $r(t)$ be the flattening rank, taking rank one outside the projected range. Crossing sizes multiply. Their logarithms add, so integration gives

$$\int_{\mathbb R}\log_2 r(t)\,dt=\sum_j W_g(I_j)\log_2 d_j.$$

:::example Overlapping intervals
At coordinates $0,2,5$, share a binary label across all three and a four-valued label across the last two. The log rank is $1$ for length $2$ and $3$ for length $3$. The integral is $2+9=11$, also $5+2\cdot3$.

### A Gaussian direction in $\mathbb R^k$

Take independent standard normal coordinates for $g$, each with mean zero and variance one. Write $\mathbb E$ for expectation. Rotational symmetry gives $g\cdot v$ the same distribution as $\Vert v\Vert Z$ for a standard normal $Z$. The normal density gives

$$\mathbb E|Z|=\frac{2}{\sqrt{2\pi}}\int_0^\infty z e^{-z^2/2}\,dz=\sqrt{2/\pi}.$$

Consequently $\sqrt{\pi/2}\,\mathbb E W_g(I)$ equals distance for two sites. By the projected-edge proof in [support functions](#support) it equals half the perimeter in the plane. In higher dimensions this expectation still makes sense. The planar boundary argument uses a polygon and does not compute a polyhedron's surface area.

:::check
A label of size $8$ projects onto an interval of length $4$. What is its contribution before Gaussian averaging?
Multiply the length by the number of bits.
$4\log_2 8=12$.
12

:::exercise
Why does integration fail to prove the planar sum bound immediately?
Compare a maximum of integrals with an integral of maxima.
The largest term can depend on $t$. Two functions supported on disjoint unit intervals, each equal to one there, give maximum integral $1$ but integral of the maximum $2$. This is the obstruction in [cuts](#cuts).

## Exact wire cost on a line | line-cost | Chi phí dây nối chính xác trên đường thẳng | Elementary proof

Three sites lie at $0,2,5$. All three need one common bit, and the outer pair also needs a private label with four values. Can the middle site help us beat the cost of sending each label separately?

### Lower bound from the gaps

Take distinct sites $x_1<\cdots<x_s$ on a line. Use a single product of wires followed by [local linear maps](#wires), with no errors. Across the gap after $x_j$, write $r_j$ for the [target flattening rank](#onecut) and $b_j$ for the sum of the binary logarithms of the sizes of wires crossing the gap.

Each crossing wire of size $d$ supplies a factor $d$ of rank. A wire contained on one side supplies rank one. Local maps cannot raise rank, so $\log_2 r_j\le b_j$. A wire pays once for each gap it spans. Thus its length is counted exactly in the sum

$$C=\sum_{j=1}^{s-1}(x_{j+1}-x_j)b_j\ge\sum_{j=1}^{s-1}(x_{j+1}-x_j)\log_2 r_j.$$

:::theorem Optimal single network on a line
For a product of independent shared labels, the minimum exact cost is $\sum_I(\max I-\min I)\log_2 d_I$, counting repeated labels separately. Here $I$ lists the participating coordinates and $d_I$ is the label size.

:::proof
A label contributes to $\log_2 r_j$ once per gap between its extremes. Summing over gaps gives the claimed lower bound. To attain it, order just the sites carrying that label and connect consecutive participants by wires of size $d_I$. At each interior participant send $e_a\otimes e_b$ to $e_a$ if $a=b$ and to zero otherwise. The endpoints keep their indices. Exactly one wire assignment survives for each common value. For a singleton, prepare the sum of basis vectors locally. Take the product of these constructions.

### Return to the three sites

Both cuts see $2\cdot4=8$ choices. The cost is $2\cdot3+3\cdot3=15$. Use two binary wires along the chain for the bit and one direct four-valued wire between the endpoints. The middle site never needs to see the second label.

:::check
Move the middle site from $2$ to $4$. What is the new optimum?
Which extremes move?
Both spans remain $5$, so the cost stays $15$.
15

:::exercise
Move the four-valued label to the first two sites in the original example. Compute the ranks and exhibit optimal wires.
The second gap now sees just one bit.
The ranks are $8,2$. Combine the bit and the second label on the first wire of size $8$. Test the bit against the last wire of size $2$ at the middle site and output both local labels there. This costs $2\cdot3+3\cdot1=9$.

## When one wire layout serves every summand | shared-layout | Khi mọi số hạng dùng chung một cấu hình dây | Elementary proof

The [integral over cuts](#gaussian) runs into a problem for sums. The most expensive term on a cut may depend on the cut. We can remove this obstacle under one explicit hypothesis and keep both arithmetic and real errors.

### A finite bound with two errors

Use the [planar model](#planar) on a fixed set of sites $S$. For $n$ copies suppose all $m$ summands use the same wire endpoints and sizes, but their local maps may differ. Let $C$ be the cost of that layout and $\Delta(S)$ the half-perimeter of the convex hull of all sites. Write $w(Y)$ for the target weight per copy. For the parameters in the [fixed-cut theorem](#onecut) assume the following factor is positive.

$$a=(1-\epsilon^2)\frac{q-\log_2(1+\epsilon/\sqrt{1-\epsilon^2})}{q+b}.$$

:::theorem Common layout bound
$$C\ge n w(Y)-\Delta(S)\log_2(m/a).$$

:::note Notation
In the proof, $Z_{\mathrm{cut}}$ is the flattening of $Z$ across the chosen cut, where $Z$ is the whole sum of $m$ terms.

:::proof
Fix a direction and threshold separating the sites into two nonempty groups. Let $r$ be the rank of one copy of the target on this cut and $B$ the number of crossing wire bits in the layout. The lower bound concerns the whole sum. Subadditivity gives the other inequality.

$$a r^n\le\operatorname{rank} Z_{\mathrm{cut}}\le m 2^B,\qquad B\ge n\log_2 r-\log_2(m/a).$$

Integrate over thresholds between the extreme projections of $S$. The constant loss is paid over an interval of length $w_S(u)$, the width in direction $u$. Average over uniform directions and multiply by $\pi/2$. By [planar mean width](#support), each wire contributes its cost on the left, each target label contributes its weight per copy on the right, and the interval length becomes $\Delta(S)$. This proves the bound.

### What changes with the number of copies?

The layout may change with $n$. If $\epsilon\to0$, $b/q\to0$ and $q\ge1$, then $a\to1$. With $\log_2 m=o(n)$ the loss divided by $n$ tends to zero. For varying layouts within one sum the same proof bounds an integral of the largest crossing budget. That integral can exceed every individual cost, as in [the cut obstruction](#cuts). The general preprint claim needs another argument.

:::check
For a shared bit on a unit equilateral triangle take $n=10,m=4,a=1$. What lower bound follows?
Both geometric factors equal $3/2$.
The cost is at least $(3/2)(10-2)=12$.
12

:::exercise
Suppose each summand uses a subset of a single collection of wires of cost $C_*$. What can we conclude?
Bound the crossing bits by those of the entire collection.
The same lower bound holds for $C_*$. No summand need use all those wires. Two disjoint unit wires carrying one bit each cost two together, while each alone costs one.
