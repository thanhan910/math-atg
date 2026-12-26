# 17. Periods and Hodge structures | Integrate along cycles and describe a filtration using linear algebra

## Periods of a complex torus | periods | Chu kỳ của xuyến phức | Established

The number $2\pi i$ is an integral. Follow the circle $z(t)=e^{it}$ once counterclockwise. Since $dz=ie^{it}dt$,

$$\int_{|z|=1}\frac{dz}{z}=\int_0^{2\pi}i\,dt=2\pi i.$$

:::definition A period of a differential
Integrating a closed differential form over a closed cycle gives a period. Here a cycle can be a loop or an integer combination of loops. Along a path $z(t)$ integrate $f(z)\,dz$ by integrating $f(z(t))z'(t)$ over the parameter interval. Reversing orientation negates the integral.

### The lattice $\Lambda=\mathbb Z+\tau\mathbb Z$

:::note Notation
For a complex number $\tau=x+iy$ with $x,y$ real, $\operatorname{Im}\tau=y$ is the imaginary part and $\bar\tau=x-iy$ is the complex conjugate. In the same way $dz=dx+i\,dy$ and $d\bar z=dx-i\,dy$.

Choose $\operatorname{Im}\tau>0$. Identify two complex numbers when their difference lies in $\Lambda$. The quotient $E=\mathbb C/\Lambda$ is a complex torus. Opposite edges of its fundamental parallelogram are glued. The paths from zero to $1$ and from zero to $\tau$ therefore become loops $a,b$.

Translation by a lattice element leaves $dz$ unchanged, so it defines a differential on the torus. Its two periods are $1,\tau$. The conjugate differential $d\bar z$ gives $1,\bar\tau$. Putting cycles in rows gives

$$P=\begin{bmatrix}1&1\\\tau&\bar\tau\end{bmatrix},\qquad\det P=\bar\tau-\tau\ne0.$$

The coordinate $z$ itself changes by a lattice element. Thus it cannot serve as a single-valued global primitive of $dz$. For arithmetic applications one must also specify algebraic data for the variety and differential. Choosing an arbitrary complex $\tau$ imposes no such condition.

:::check
For $\tau=i$, what is the imaginary part of the period of $dz$ on $2a+3b$?
Add periods with the indicated coefficients.
The period is $2+3i$, with imaginary part $3$.
3

:::exercise
Replace $b$ by $b+a$. Does the lattice of periods change?
Express the old generators in terms of the new ones.
The generators become $1,\tau+1$. Subtracting the first from the second recovers $\tau$, so the two integer spans agree.

## From a decomposition to a Hodge filtration | hodge | Từ phân rã đến lọc Hodge | Established

In the [period matrix](#periods), two conjugate columns span distinct complex lines. This is the linear algebra behind the simplest weight-one Hodge structure.

:::note Notation
- In $V^{p,q}$ the letters $p,q$ are two integer labels. They are neither primes nor exponents.
- $V\otimes_{\mathbb Q}\mathbb C$ is the tensor product over $\mathbb Q$: rational factors may move across the sign $\otimes$. In a basis, it replaces rational coordinates by complex ones.
- $\overline{V^{p,q}}$ is the set of complex conjugates of the vectors in $V^{p,q}$.
- $\mathbb C(1,\tau)$ is the set of complex multiples of the vector $(1,\tau)$.

:::definition Pure rational Hodge structure
Start with a finite-dimensional rational vector space $V$. Its complexification $V_{\mathbb C}=V\otimes_{\mathbb Q}\mathbb C$ allows complex coefficients in a rational basis. A pure structure of weight $n$ is a decomposition
$$V_{\mathbb C}=\bigoplus_{p+q=n} V^{p,q},\qquad \overline{V^{p,q}}=V^{q,p}.$$
Its Hodge numbers are $h^{p,q}=\dim_{\mathbb C}V^{p,q}$. The decreasing filtration is $F^a=\bigoplus_{p\ge a}V^{p,n-p}$.

### Recovering a summand from $F^p$

:::proof
Conjugating $F^q$ keeps the terms whose second index is at least $q$. Intersecting with $F^p$ requires both lower bounds. When $p+q=n$, their sum leaves no room to increase either index. Hence
$$V^{p,q}=F^p\cap\overline{F^q}.$$

For $V=\mathbb Q^2$ use $V^{1,0}=\mathbb C(1,\tau)$ and its conjugate for $V^{0,1}$. The determinant computed earlier proves directness. The filtration has dimensions $2,1,0$ for $a=0,1,2$. Moving $\tau$ changes the middle line while preserving these dimensions.

On tensor products the two indices add separately. This is where a filtered vector space meets tensor algebra. Comparing such filtrations at different embeddings needs extra arithmetic hypotheses. See the [Hodge structure notes](https://math.umd.edu/~abmelrod/periodDomains.pdf) and the separate [adelic comparison statement](#adelic-gap).

:::check
For the tensor square of the example, what is $h^{1,1}$?
Pair the two different types in both orders.
Each order contributes one dimension, giving $2$.
2

:::exercise
Find the dimensions of $F^0,F^1,F^2,F^3$ in the tensor square.
The Hodge numbers in descending first index are $1,2,1$.
Sum dimensions for first index at least the threshold. The dimensions are $4,3,1,0$. The total dimension checks against $2^2$.

## Rational tensors of type $(1,1)$ | rational-hodge | Tensor hữu tỉ kiểu $(1,1)$ | Elementary proof

Two [weight-one structures](#hodge) can have identical Hodge numbers and different numbers of independent rational tensors of a given type. We can see the difference in a four-dimensional space.

### A moving complex line

Take $V=\mathbb Q^2$ with basis $e,f$. For a positive real $t$ set $\tau=it$ in the [torus example](#periods). Put $u=e+itf$. Its complex span has type $(1,0)$ and the span of $\bar u$ has type $(0,1)$. In the tensor square the mixed products

$$u\otimes\bar u,\qquad\bar u\otimes u$$

span the entire component of type $(1,1)$. Its complex dimension is always two. A **rational tensor** here means an element whose four coefficients in the original tensor basis are rational.

### Separate the symmetric and alternating parts

Add the two products and divide by two. Subtract them in reverse order and divide by $2it$. We get a new complex basis

$$S=e\otimes e+t^2 f\otimes f,\qquad A=e\otimes f-f\otimes e.$$

:::theorem Dimension over the rationals
The rational tensors of type $(1,1)$ form a space of dimension two if $t^2\in\mathbb Q$ and dimension one otherwise.

:::proof
Represent $aS+bA$ by its coefficient matrix.
$$\begin{bmatrix}a&b\\-b&at^2\end{bmatrix}.$$
The first row forces $a,b$ to be rational. If $a\ne0$, dividing the last entry by the first forces $t^2$ to be rational as well. Conversely these conditions suffice. The alternating tensor survives for every parameter.

For $t=\sqrt2$, both directions are rational. For $t=\sqrt{\sqrt2}$ only the alternating direction remains rational. The filtration dimensions do not detect this change. Determining whether a rational class on an algebraic variety comes from algebraic cycles is a separate geometric question.

:::check
For $t=\sqrt3$ what is the rational dimension?
Square the parameter.
Since $t^2=3$, both basis tensors are rational. The dimension is two.
2

:::exercise
Can a nonzero rational tensor of this type have matrix rank one?
Compute the determinant for rational $a,b$.
The determinant $a^2t^2+b^2$ is positive unless both coefficients vanish. Every nonzero rational example has rank two. Over the complex numbers the original mixed products already have rank one.
