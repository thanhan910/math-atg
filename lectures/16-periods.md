# 16. Periods and Hodge structures | Integrate along cycles and describe a filtration using linear algebra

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

### A lattice that comes from an equation

Start with the algebraic curve $y^2=x^3-x$ and the differential $\omega=\frac{dx}y$. All coefficients are rational numbers. One loop runs from $x=1$ out to infinity on the branch with $y>0$ and returns on the branch with $y<0$. Its period is

$$\Omega=2\int_1^\infty\frac{dx}{\sqrt{x^3-x}}\approx5.244.$$

The substitution $(x,y)\mapsto(-x,iy)$ maps the curve to itself, because $(iy)^2=-y^2=(-x)^3-(-x)$. It multiplies the differential by a constant:

$$\frac{d(-x)}{iy}=\frac{-1}i\cdot\frac{dx}y=i\,\omega.$$

So $i\Omega$ is a period as well, and the lattice of periods is mapped to itself under multiplication by $i$. This curve gives the square torus $\tau=i$, up to a scaling of the plane. The equation is arithmetic data. The number $\Omega$ is what integration makes out of it.

### Which numbers are periods?

In arithmetic one allows integrals of algebraic functions with rational coefficients over regions described by polynomial inequalities with rational coefficients.

| Number | Integral |
|---|---|
| $\ln2$ | $\int_1^2\frac{dx}x$ |
| $\pi$ | $2\int_{-1}^1\sqrt{1-x^2}\,dx$ |
| $\Omega$ | the integral above |

There are only countably many such integrals, so most complex numbers are not periods in this sense. When $\tau$ is chosen arbitrarily, the entries of the period matrix need not be numbers of this kind.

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

### Hodge numbers of tensor powers

Take the weight-one example and form its tensor power with $n$ factors. Each factor contributes type $(1,0)$ or $(0,1)$. The number of ways to get type $(p,n-p)$ is the number of ways to choose $p$ factors out of $n$. For $n=3$:

| Threshold $a$ | $h^{a,3-a}$ | $\dim F^a$ |
|---|---|---|
| $3$ | $1$ | $1$ |
| $2$ | $3$ | $4$ |
| $1$ | $3$ | $7$ |
| $0$ | $1$ | $8$ |

Each dimension of the filtration is the sum of the Hodge numbers in its row and above.

### A first consequence

:::theorem
A pure rational Hodge structure of odd weight has even dimension.

:::proof
Complex conjugation maps $V^{p,q}$ onto $V^{q,p}$, so $h^{p,q}=h^{q,p}$. If $p+q$ is odd, then $p\ne q$ and the summands come in pairs of equal dimension.

In particular a rational line can only carry a structure of even weight, and it must be of type $(k,k)$. For $k=1$ this line appears in the next lecture inside the tensor square.

### Why the filtration and not the decomposition

Suppose that $\tau$ varies. The line $F^1$ is spanned by $(1,\tau)$, whose coordinates are polynomials in $\tau$. The complementary line $V^{0,1}$ is spanned by $(1,\bar\tau)$ and involves complex conjugation. So the filtration moves with $\tau$ in an algebraic way, while the decomposition does not.

There is a second reason. Over a $p$-adic field there is no complex conjugation that could produce a decomposition, but filtrations still make sense. A comparison across all places, as in the [adelic setting](#adelic-gap), therefore has to be stated for filtrations.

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

### Check the new basis by expansion

Write out the two mixed products with $u=e+itf$ and $\bar u=e-itf$:

$$u\otimes\bar u=e\otimes e-it\,e\otimes f+it\,f\otimes e+t^2f\otimes f,$$
$$\bar u\otimes u=e\otimes e+it\,e\otimes f-it\,f\otimes e+t^2f\otimes f.$$

Half of the sum is $S$. The second minus the first is $2it(e\otimes f-f\otimes e)$, and dividing by $2it$ gives $A$.

### A table of parameters

| $t$ | $t^2$ | Rational dimension |
|---|---|---|
| $1$ | $1$ | $2$ |
| $\sqrt2$ | $2$ | $2$ |
| $\sqrt{\sqrt2}$ | $\sqrt2$ | $1$ |
| $\pi$ | $\pi^2$ | $1$ |

The last row uses that $\pi^2$ is irrational. The parameters with dimension $2$ are only countably many. For a randomly chosen $t$ the dimension is $1$.

### Where the two tensors come from

The tensor $A$ is present for every torus. It records the crossing number of two loops: the loops $a$ and $b$ of the [torus](#periods) meet once, and exchanging them changes the sign. The tensor $S$ is special. It exists exactly when the torus has more maps to itself than the obvious ones. The next lecture proves this link.

:::check
For $t=\sqrt3$ what is the rational dimension?
Square the parameter.
Since $t^2=3$, both basis tensors are rational. The dimension is two.
2

:::exercise
Can a nonzero rational tensor of this type have matrix rank one?
Compute the determinant for rational $a,b$.
The determinant $a^2t^2+b^2$ is positive unless both coefficients vanish. Every nonzero rational example has rank two. Over the complex numbers the original mixed products already have rank one.

## Maps from a torus to itself | torus-maps | Ánh xạ từ xuyến vào chính nó | Elementary proof

Every torus can be multiplied by an integer. A few special ones can also be multiplied by a complex number that is not an integer. This lecture finds them and explains the extra rational tensor of the [previous lecture](#rational-hodge).

### Which multiplications are allowed?

Let $\Lambda=\mathbb Z+\tau\mathbb Z$ with $\operatorname{Im}\tau>0$, and let $E=\mathbb C/\Lambda$. The map $z\mapsto\alpha z$ of the plane gives a well-defined map $E\to E$ when points that are identified stay identified, that is when $\alpha\lambda\in\Lambda$ for every $\lambda\in\Lambda$. It is enough to check the two generators:

$$\alpha\cdot1=a+b\tau,\qquad\alpha\cdot\tau=c+d\tau,\qquad a,b,c,d\in\mathbb Z.$$

Every integer $\alpha$ works, with $b=c=0$ and $a=d=\alpha$.

:::definition Complex multiplication
The torus has **complex multiplication** if some $\alpha$ that is not an integer satisfies $\alpha\lambda\in\Lambda$ for all $\lambda\in\Lambda$.

:::theorem
The torus $\mathbb C/(\mathbb Z+\tau\mathbb Z)$ has complex multiplication exactly when $\tau$ is a root of a quadratic polynomial with integer coefficients, not all zero.

:::proof
Suppose $\alpha$ is not an integer. Then $b\ne0$, since $b=0$ gives $\alpha=a$. Insert $\alpha=a+b\tau$ into the second equation:
$$b\tau^2+(a-d)\tau-c=0.$$

Conversely let $A\tau^2+B\tau+C=0$ with integers $A,B,C$. Here $A\ne0$, because $\tau$ is not real. Take $\alpha=A\tau$. Then $\alpha\cdot1=A\tau$ and $\alpha\cdot\tau=A\tau^2=-B\tau-C$ both lie in $\Lambda$, and $\alpha$ is not real, so it is not an integer.

### The square torus

For $\tau=i$ take $\alpha=1+i$. Then $\alpha\cdot1=1+i$ and $\alpha\cdot i=-1+i$. The matrix of the map on the lattice and its determinant are

$$\begin{bmatrix}1&1\\-1&1\end{bmatrix},\qquad\det=2=|1+i|^2.$$

The determinant counts the points that the map sends to zero. Here they are $0$ and $\frac{1+i}2$. In general the matrix with rows $(a,b)$ and $(c,d)$ has determinant $|\alpha|^2$, the factor by which areas grow. Its trace is $\alpha+\bar\alpha$. So $\alpha$ is a root of $x^2-(a+d)x+(ad-bc)$, and it is an [algebraic integer](#integers).

The curve $y^2=x^3-x$ shows the same symmetry in its equation. The map $(x,y)\mapsto(-x,iy)$ from the lecture on [periods](#periods) is multiplication by $i$.

### The link with rational tensors

:::theorem
For $\tau=it$ with $t>0$, the rational tensors of type $(1,1)$ have dimension $2$ exactly when the torus has complex multiplication.

:::proof
By the previous lecture the dimension is $2$ exactly when $t^2$ is rational. If $t^2=\frac mn$ with positive integers, then $\tau^2=-\frac mn$, so $n\tau^2+m=0$ and $\tau$ is a root of a quadratic polynomial with integer coefficients.

Conversely let $A\tau^2+B\tau+C=0$ with integers and $A\ne0$. Inserting $\tau=it$ gives $-At^2+C+iBt=0$. The imaginary part forces $B=0$, and then $t^2=\frac CA$ is rational.

An extra symmetry of the torus is therefore visible as an extra rational tensor. This is the simplest case of a general principle: algebraic maps and cycles produce rational tensors of a balanced type $(k,k)$. The Hodge conjecture asks whether, for projective algebraic varieties, every rational class of such a type arises in this way.

:::check
For $\tau=i$ how many points of the torus does multiplication by $2+i$ send to zero?
Compute $|\alpha|^2$.
$|2+i|^2=4+1=5$.
5

:::exercise
Show that the torus with $\tau=\frac{1+i\sqrt3}2$ is mapped to itself by a rotation of $60$ degrees.
Find a quadratic equation for $\tau$.
We have $\tau^2-\tau+1=0$, so $\tau\cdot\tau=\tau-1\in\Lambda$ and $\tau\cdot1=\tau\in\Lambda$. Multiplication by $\alpha=\tau$ is therefore allowed. Since $|\tau|=1$ and its angle is $60$ degrees, it is a rotation. Its sixth power is the identity.

:::exercise
Does the torus with $\tau=i\sqrt{\sqrt2}$ have complex multiplication?
Use the last theorem.
Here $t^2=\sqrt2$ is irrational. The rational dimension is $1$, so only integers multiply the lattice into itself. The answer is no.
