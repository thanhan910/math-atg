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

### One direction computed by hand

Take the sites $(0,0)$, $(4,0)$, $(1,3)$, $(2,1)$ and the unit vector $u=(3/5,4/5)$. The projections are

$$0,\qquad \frac{12}5,\qquad \frac{3+12}5=3,\qquad \frac{6+4}5=2.$$

Hence $h_K(u)=3$, $h_K(-u)=0$ and the width is $3$. The fourth site lies inside the triangle of the other three, so it never attains the maximum in any direction. One pass over the list of sites finds both extreme values. No sorting is needed.

### Support functions add

:::definition Minkowski sum
For two sets $K$ and $L$ in the plane, $K+L$ is the set of all sums $x+y$ with $x\in K$ and $y\in L$.

:::theorem Additivity
$$h_{K+L}(u)=h_K(u)+h_L(u),\qquad \Delta(K+L)=\Delta(K)+\Delta(L).$$

:::proof
The points $x$ and $y$ are chosen independently. The largest value of $u\cdot x+u\cdot y$ is therefore the sum of the two separate maxima. Adding the same identity for $-u$ shows that widths add. The average over directions is linear, so the normalized mean widths add too.

:::example A rectangle and a hexagon
A horizontal segment of length $a$ plus a vertical segment of length $b$ is an $a$ by $b$ rectangle. Each segment has normalized mean width equal to its length, and $a+b$ is half the perimeter of the rectangle. In the same way a unit equilateral triangle $K$ plus its reflection $-K$ is a regular hexagon of side $1$. Its half-perimeter is $3=\frac{3}{2}+\frac{3}{2}$.

### Two properties that a price needs

- **More sites never lower the price.** If $K\subset L$ then the maximum over $K$ is at most the maximum over $L$, so $w_K(u)\le w_L(u)$ in every direction and $\Delta(K)\le\Delta(L)$.
- **Area would be a bad price.** Two sites always span area $0$, although moving a label between them is not free. Area also fails to add: the unit square is a sum of two segments of area $0$.

The half-perimeter passes both tests. It equals the distance for two sites, which fixes the scale.

:::check
What is the normalized mean width of a $3$ by $4$ rectangle?
Use its perimeter.
The perimeter is $14$, giving $7$. The diagonal length is $5$.
7

:::exercise
Translate every site by $v$. What happens to $h_K(u)$ and $w_K(u)$?
Expand $u\cdot(x+v)$.
The support function gains $u\cdot v$. The opposite direction gains $-u\cdot v$, so the width stays fixed.

:::exercise
A regular hexagon of side $1$ is the sum of three unit segments. Find its half-perimeter in two ways.
Add three lengths, then use the boundary.
Each unit segment contributes $1$, so additivity gives $3$. The boundary has six sides of length $1$, and half of $6$ is again $3$.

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

### Follow the threshold through the example

Return to the sites $0,2,5$ with the binary label on all three and the four-valued label on the last two. The labels that are cut change only when $t$ passes a site.

| Threshold | Labels that cross | $r(t)$ | $\log_2 r(t)$ | Length |
|---|---|---|---|---|
| $t<0$ | none | $1$ | $0$ | no contribution |
| $0<t<2$ | binary | $2$ | $1$ | $2$ |
| $2<t<5$ | both | $8$ | $3$ | $3$ |
| $t>5$ | none | $1$ | $0$ | no contribution |

Reading the table by rows gives $1\cdot2+3\cdot3=11$. Reading it by labels gives $1\cdot5+2\cdot3=11$. The identity above says that these two orders of summation always agree.

### Why a Gaussian vector and a random direction agree

In the plane the density of $g$ is $\frac1{2\pi}e^{-\Vert g\Vert^2/2}$. It depends only on the length of $g$, so the direction $u=g/\Vert g\Vert$ is uniform and independent of the length. Since $W_g(I)=\Vert g\Vert\,W_u(I)$, the expectation factors:

$$\mathbb E W_g(I)=\mathbb E\Vert g\Vert\cdot\mathbb E W_u(I),\qquad \mathbb E\Vert g\Vert=\int_0^\infty r^2e^{-r^2/2}\,dr=\sqrt{\pi/2}.$$

Multiplying by $\sqrt{\pi/2}$ gives $\frac\pi2\mathbb E W_u(I)$, which is the normalized mean width of the previous lecture. The Gaussian version has one advantage. The same formula makes sense in every dimension, with no new constant.

:::example A tetrahedron
For the four vertices of a regular tetrahedron with unit edges, $\sqrt{\pi/2}\,\mathbb E W_g$ is about $1.825$. Half the perimeter of one face is $1.5$, so the fourth site raises the price. The surface area of the tetrahedron is $\sqrt3\approx1.732$, a different number.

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

### Check the middle map on one bit

Put binary wires $\sum_a e_a\otimes e_a$ between the first two sites and $\sum_b e_b\otimes e_b$ between the last two. The product of the wires is

$$\sum_{a,b}e_a\otimes(e_a\otimes e_b)\otimes e_b.$$

The bracket is the space held by the middle site. The map $e_a\otimes e_b\mapsto e_a$ for $a=b$, and zero otherwise, kills the two mixed terms. What remains is $e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_1$, one bit shared by all three sites. The construction is exact, with no error of either kind.

### Two layouts for the same bit

| Layout for the shared bit at $0,2,5$ | Wires crossing the gaps | Cost |
|---|---|---|
| Chain $0$ to $2$ to $5$ | $1$ and $1$ | $5$ |
| Star $0$ to $2$ and $0$ to $5$ | $2$ and $1$ | $7$ |

The star sends two binary wires through the first gap, although the target has rank $2$ there. The difference of $2$ in the cost is the length of that gap times the one wasted bit. In general every gap has positive length, so a layout is optimal exactly when the sizes of the crossing wires multiply to the target rank at **every** gap.

### What the line hides

On a line one chain is best at all cuts at the same time. In the plane there is a family of cuts for every direction. For three sites at the vertices of a triangle, a chain through the vertices carries two bits across every line that separates the middle vertex from the other two. The target needs only one bit there. No layout of whole binary wires avoids this waste, which is why the [triangle construction](#triangle-rate) needs many copies and larger wires.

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

### Put numbers into the bound

Share one bit between the vertices of a unit equilateral triangle, so $w(Y)=\Delta(S)=3/2$. Suppose the sum has $m=n^2$ terms and the errors leave $a=1/2$. Dividing the theorem by $n$ gives a lower bound for the cost per copy:

$$\frac Cn\ge\frac{3}{2}-\frac{3}{2}\cdot\frac{\log_2(2n^2)}n.$$

| Copies $n$ | Lower bound for $C/n$ |
|---|---|
| $10$ | $0.353$ |
| $100$ | $1.286$ |
| $1000$ | $1.469$ |

For ten copies the bound says little. For a thousand it is within about $2$ percent of $3/2$. A number of terms growing like a fixed power of $n$ costs nothing in the limit. A number of terms like $2^{n/10}$ would cost $\frac{3}{2}\cdot\frac1{10}$ per copy forever.

### Where each hypothesis is used

- **Same layout for every term.** On each cut all $m$ terms have rank at most the same $2^B$. Without this, the right side would contain the largest crossing budget among the terms.
- **Both errors under control.** They enter only through $a$. The fixed-cut theorem gives rank at least $ar^n$ even though $Z$ is not equal to the target.
- **Sites in the plane.** This is where the average width turns into the half-perimeter.
- **Independent labels.** The logarithm of the rank of the target is then a sum over the labels that cross, which is what the integral over thresholds needs.

:::check
For a shared bit on a unit equilateral triangle take $n=10,m=4,a=1$. What lower bound follows?
Both geometric factors equal $3/2$.
The cost is at least $(3/2)(10-2)=12$.
12

:::exercise
Suppose each summand uses a subset of a single collection of wires of cost $C_*$. What can we conclude?
Bound the crossing bits by those of the entire collection.
The same lower bound holds for $C_*$. No summand need use all those wires. Two disjoint unit wires carrying one bit each cost two together, while each alone costs one.
