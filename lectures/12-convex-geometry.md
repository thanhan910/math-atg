# 12. Convex geometry | Recover perimeter weights from projections and cuts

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
