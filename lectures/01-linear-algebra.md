# 1. Linear algebra | Vectors, independence, rank, dimension and determinants

## What is a matrix? | matrix | Ma trận là gì?

This lecture defines a matrix, its entries and its shape. Every later object in the course, from tensors to the arithmetic tensor geometry model, is built from these definitions.

:::definition Matrix
An $m\times n$ **matrix** is a rectangular array of numbers with $m$ rows and $n$ columns. The number in row $i$ and column $j$ is the $(i,j)$ **entry**, written $a_{ij}$.

### A first example

The following data records sales of three drinks (tea, coffee, juice, in that order) at two shops. Shop 1 sold 2, 5 and 1. Shop 2 sold 4, 0 and 7. Each shop gives one row. Each drink gives one column. The resulting $2\times 3$ matrix is called $A$. Select an entry below to see its address.

```lab
entries
```

We read **row first, column second**. Rows run across and columns run down. The highlighted zero at the start is the entry $a_{22}$: shop 2 sold no coffee. A zero entry is still data.

### Learn to say the symbols

$$A=\begin{bmatrix}2&5&1\\4&0&7\end{bmatrix},\quad a_{23}=7.$$

Read $a_{23}$ aloud as “entry of A in row two, column three”. The small digits are called subscripts. They give an address, so there is no multiplication between 2 and 3. For larger indices we can write $a_{2,13}$ to keep them apart.

The **shape** of $A$ is $2\times3$, pronounced “two by three”. It has six entries. A $3\times2$ matrix also has six entries, but its third row exists and its third column does not. Shape tells you which questions make sense.

### What would a computer see?

Python lists start counting at zero. Keep that convention separate from the one on this page. Read the print line as “choose the second list, then its third item”.

```python
A = [[2, 5, 1], [4, 0, 7]]
print(A[1][2])  # 7
```

:::check
What number is $a_{12}$ in the sales matrix $A$?
Stay in the first row. Move to the coffee column.
The first row is $2,5,1$. Its second entry is $5$. Reversing the address would give $a_{21}=4$.
5

:::exercise
Reorder the columns as juice, tea, coffee. Write both rows again. Which entry now records the tea sold by shop 2?
The labels move with the values. Apply the same rearrangement to both rows.
The new rows are $(1,2,5)$ and $(7,4,0)$. Tea is now column two, so the desired entry is $a_{22}=4$ in the new matrix.

### Where this is going

We will use the same habit of tracking addresses when a number needs three or more indices. Then we will ask what happens when distant locations must agree on one index. For now, check that you can describe a row, a column and an entry in your own words.

## Vectors and scalars | vectors | Vectơ và vô hướng

This lecture defines vectors, scalars and the two operations on them. A column of a matrix is the first example.

:::definition Vector and scalar
A **vector** in $\mathbb{R}^n$ is an ordered list of $n$ real numbers, its **coordinates**. A **scalar** is a single real number used to multiply a vector.

:::note Notation
$\mathbb{R}$ is the set of all real numbers, such as $-2$, $0$, $1/3$ and $\sqrt2$. $\mathbb{R}^n$ is the set of all lists of $n$ real numbers. So $(2,4)$ belongs to $\mathbb{R}^2$.

The first column of the sales matrix, the tea sold at both shops, is the vector $u=(2,4)$.

### Keep the coordinates in order

$$u=\begin{bmatrix}2\\4\end{bmatrix},\quad v=\begin{bmatrix}5\\0\end{bmatrix}.$$

The first coordinate belongs to shop 1 and the second to shop 2. We can also picture $u$ as an arrow from the origin to the point $(2,4)$. As a column it is a $2\times1$ matrix. Turning it into a row is called transposing, written $u^T$.

### Two operations

Combining tea and coffee counts means adding matching coordinates. Counting two identical days of tea means multiplying each entry by two.

$$u+v=\begin{bmatrix}7\\4\end{bmatrix},\quad 2u=\begin{bmatrix}4\\8\end{bmatrix}.$$

A **linear combination** lets us scale several vectors and then add the results. If tea costs 3 dollars and coffee costs 2, the revenue vector is $3u+2v$. Shop 1 receives $3\cdot2+2\cdot5=16$ dollars. Shop 2 receives $3\cdot4+2\cdot0=12$.

### An abstract step

Our sales counts are nonnegative. To study the operations themselves we now allow every pair of real numbers, including negative ones. The resulting vector space is written $\mathbb{R}^2$. It contains zero, every sum and every real multiple of any vector in it. Actual sales records alone would fail the negative-multiple test.

:::check
For the two columns above, what is the second coordinate of $2u-v$?
Read only the second row in each column.
It is $2\cdot4-0=8$. The full vector is $(-1,8)$.
8

:::exercise
Can scaling $u$ alone ever produce $v$? Explain using both coordinates.
Call the scale factor $c$ and look at the second coordinate first.
We would need $4c=0$, hence $c=0$. But $2c$ would then be zero, whereas the first coordinate of $v$ is five. No single scalar works.

## Linear combinations and span | lincomb | Tổ hợp tuyến tính và không gian sinh | Established

This lecture defines a linear combination of several vectors and the span of a list of vectors. It builds on the two operations from [Vectors and scalars](#vectors): adding vectors and multiplying a vector by a scalar. At the end we read a matrix–vector product as a linear combination of columns, which gives the column space of a matrix.

### Linear combinations

Fix a positive integer $n$. The set $\mathbb{R}^n$ consists of all ordered lists $(x_1,\dots,x_n)$ of real numbers. We write such a list as a column when we multiply it by a matrix.

:::definition Linear combination
Let $v_1,\dots,v_k$ be vectors in $\mathbb{R}^n$ and let $c_1,\dots,c_k$ be real numbers. The vector $c_1v_1+c_2v_2+\dots+c_kv_k$ is called a **linear combination** of $v_1,\dots,v_k$. The numbers $c_1,\dots,c_k$ are its **coefficients**.

The definition uses only the two operations we already have. First scale each vector by its coefficient. Then add the results coordinate by coordinate.

$$2\begin{bmatrix}1\\0\\3\end{bmatrix}-1\begin{bmatrix}4\\1\\1\end{bmatrix}=\begin{bmatrix}2\\0\\6\end{bmatrix}-\begin{bmatrix}4\\1\\1\end{bmatrix}=\begin{bmatrix}-2\\-1\\5\end{bmatrix}.$$

Two special cases appear often. Taking every coefficient equal to $0$ gives the zero vector. This is the **trivial combination**. Taking one coefficient equal to $1$ and the rest equal to $0$ gives back one of the original vectors.

### Deciding whether a vector is a combination

The basic question is: given $v_1,\dots,v_k$ and a target $b$, do coefficients exist with $c_1v_1+\dots+c_kv_k=b$? Comparing coordinates turns this into a system of linear equations in the unknowns $c_1,\dots,c_k$.

:::example Is (5,7) a combination of (1,2) and (1,1)?
We look for real numbers $a$ and $b$ with $a(1,2)+b(1,1)=(5,7)$. The first coordinate gives $a+b=5$. The second coordinate gives $2a+b=7$. Subtract the first equation from the second: $(2a+b)-(a+b)=7-5$, so $a=2$. Then $b=5-a=3$. Check: $2(1,2)+3(1,1)=(2,4)+(3,3)=(5,7)$. So $(5,7)$ is a linear combination, with coefficients $2$ and $3$.

The answer can also be "no". Take $v_1=(1,2)$ and $v_2=(2,4)$ and target $(1,0)$. Every combination is $a(1,2)+b(2,4)=(a+2b)(1,2)$. Its second coordinate is always twice its first. The target $(1,0)$ fails this, so no coefficients work.

### Span

:::note Notation
- $x\in S$: $x$ is an element of the set $S$. The opposite is $x\notin S$.
- $\{x\in S:\dots\}$: the set of all $x$ in $S$ that satisfy the condition after the colon. Read the colon as "such that".
- $\sum_{i=1}^{k}c_iv_i$: the sum $c_1v_1+c_2v_2+\dots+c_kv_k$. The index $i$ takes each whole number from $1$ to $k$. We write $\sum_i$ when the range is clear.

:::definition Span
The **span** of vectors $v_1,\dots,v_k$ in $\mathbb{R}^n$ is the set of all their linear combinations, $\operatorname{span}(v_1,\dots,v_k)=\{c_1v_1+\dots+c_kv_k : c_1,\dots,c_k\in\mathbb{R}\}$. By convention the span of the empty list is $\{0\}$.

The span always contains $0$ (the trivial combination). It is closed under addition, because adding two combinations adds their coefficients. It is closed under scaling, because scaling a combination by $t$ multiplies every coefficient by $t$. A subset of $\mathbb{R}^n$ with these three properties is a **subspace**. So a span is always a subspace.

Two small cases describe what spans look like in low dimension.

- **One nonzero vector.** The span of $v\neq0$ is $\{cv : c\in\mathbb{R}\}$. This is the line through the origin in the direction of $v$.
- **Two non-parallel vectors in $\mathbb{R}^2$.** Two vectors are *parallel* if one is a scalar multiple of the other. Non-parallel vectors in $\mathbb{R}^2$ span all of $\mathbb{R}^2$.

:::theorem Two non-parallel vectors span the plane
Let $u=(u_1,u_2)$ and $v=(v_1,v_2)$ be vectors in $\mathbb{R}^2$ with $u_1v_2-u_2v_1\neq0$. Then every $(x,y)\in\mathbb{R}^2$ equals $au+bv$ for exactly one pair $(a,b)$.

:::proof
Write $D=u_1v_2-u_2v_1$. Set $a=(xv_2-yv_1)/D$ and $b=(u_1y-u_2x)/D$. The first coordinate of $au+bv$ is $(u_1xv_2-u_1yv_1+v_1u_1y-v_1u_2x)/D=x(u_1v_2-u_2v_1)/D=x$. The second coordinate is $(u_2xv_2-u_2yv_1+v_2u_1y-v_2u_2x)/D=y(u_1v_2-u_2v_1)/D=y$. For uniqueness, suppose $au+bv=a'u+b'v$ and set $\alpha=a-a'$, $\beta=b-b'$. Then $\alpha u_1+\beta v_1=0$ and $\alpha u_2+\beta v_2=0$. Multiply the first equation by $v_2$, the second by $v_1$, and subtract: $\alpha(u_1v_2-u_2v_1)=0$, so $\alpha=0$ because $D\neq0$. Multiply the first by $u_2$, the second by $u_1$, and subtract: $\beta(v_1u_2-v_2u_1)=0$, so $\beta=0$.

The number $D=u_1v_2-u_2v_1$ is the determinant of the matrix with columns $u$ and $v$; it returns in [Determinants and minors](#minors). The condition $D\neq0$ is the same as "not parallel": if $v=tu$ then $D=u_1tu_2-u_2tu_1=0$, and conversely if $D=0$ with $u\neq0$ one checks that $v$ is a multiple of $u$.

The lab below fixes $u=(2,1)$ and lets you move $v=(a,b)$ with two sliders. It draws the points $mu+nv$ for integers $m,n$ and reports $D=2b-a$. When $D\neq0$ the two vectors span the plane. When you make $v$ parallel to $u$, for example $v=(4,2)$, every point falls on one line and $D=0$.

```lab
span
```

### A matrix times a vector is a combination of columns

Let $A$ be an $m\times n$ matrix with columns $a_1,\dots,a_n\in\mathbb{R}^m$. For $x=(x_1,\dots,x_n)$, the product $Ax$ was computed in [A matrix as a rule](#maps) row by row. The same number arises column by column:

$$Ax=x_1a_1+x_2a_2+\dots+x_na_n.$$

To see this, look at coordinate $i$ of both sides. On the left it is $\sum_j a_{ij}x_j$. On the right it is $\sum_j x_j a_{ij}$, since coordinate $i$ of the column $a_j$ is $a_{ij}$. These are equal.

:::example The worked example as a matrix equation
The question "is $(5,7)$ a combination of $(1,2)$ and $(1,1)$?" is the question "does $Ax=b$ have a solution?" for the matrix $A$ with columns $(1,2)$ and $(1,1)$ and for $b=(5,7)$. The solution $x=(2,3)$ gives $Ax=2(1,2)+3(1,1)=(5,7)$.

:::definition Column space
The **column space** of an $m\times n$ matrix $A$ is the span of its columns, a subspace of $\mathbb{R}^m$. By the identity above it equals the set of all outputs $\{Ax : x\in\mathbb{R}^n\}$.

So the equation $Ax=b$ has a solution exactly when $b$ lies in the column space of $A$. The column space is the same set as the image of $A$ in [Rank and kernel](#rank). Its dimension will be the rank.

:::check
Find the coefficient of $(1,1)$ when $(4,5)$ is written as $a(1,2)+b(1,1)$.
Subtract the first-coordinate equation $a+b=4$ from the second $2a+b=5$.
Subtracting gives $a=1$, then $b=4-1=3$. Check: $(1,2)+(3,3)=(4,5)$.
3

:::exercise
Is $(1,2,3)$ in the span of $(1,0,1)$ and $(0,1,1)$ in $\mathbb{R}^3$? If yes, give the coefficients; if no, explain.
Write $a(1,0,1)+b(0,1,1)$ and read off $a$ and $b$ from the first two coordinates.
The combination equals $(a,b,a+b)$. Matching the first two coordinates forces $a=1$ and $b=2$. Then the third coordinate is $a+b=3$, which matches. So $(1,2,3)=1\cdot(1,0,1)+2\cdot(0,1,1)$ and the vector is in the span.

:::exercise
Let $A=\begin{bmatrix}1&2\\2&4\end{bmatrix}$. Describe the column space of $A$ and decide whether $Ax=(3,5)$ has a solution.
Compare the two columns.
The second column $(2,4)$ is twice the first $(1,2)$, so the column space is $\{c(1,2):c\in\mathbb{R}\}$, the line where the second coordinate is twice the first. For $(3,5)$ we have $5\neq2\cdot3$, so $(3,5)$ is not in the column space and $Ax=(3,5)$ has no solution.

### Summary

- A linear combination of $v_1,\dots,v_k$ is $c_1v_1+\dots+c_kv_k$ for real coefficients $c_i$.
- Deciding whether $b$ is a combination means solving a linear system for the coefficients.
- The span of a list is the set of all its combinations; it is always a subspace.
- One nonzero vector spans a line; two vectors in $\mathbb{R}^2$ with $u_1v_2-u_2v_1\neq0$ span the plane.
- $Ax$ is the combination of the columns of $A$ with coefficients $x_i$, so $Ax=b$ is solvable exactly when $b$ is in the column space.

The next lecture, on linear independence, uses linear combinations and the trivial combination to decide when a list contains no redundant vector.

## Linear independence | independence | Độc lập tuyến tính | Established

This lecture defines when a list of vectors is linearly independent. It uses the linear combinations and the trivial combination from [Linear combinations and span](#lincomb). Independence says that no vector in the list is redundant: removing any one of them makes the span smaller.

### The definition

:::definition Linear independence
Vectors $v_1,\dots,v_k$ in $\mathbb{R}^n$ are **linearly independent** if the only coefficients with $c_1v_1+\dots+c_kv_k=0$ are $c_1=c_2=\dots=c_k=0$. Otherwise they are **linearly dependent**.

The trivial combination always gives $0$. Independence says it is the *only* way to get $0$. A list is dependent exactly when there is a **nontrivial relation**: coefficients, not all zero, whose combination is $0$.

Three small facts follow directly from the definition.

- A list containing the zero vector is dependent: take coefficient $1$ on the zero vector and $0$ on the others.
- A single vector $v$ is independent exactly when $v\neq0$. If $v\neq0$ and $cv=0$, some coordinate $v_i\neq0$ gives $cv_i=0$, so $c=0$.
- Two vectors are dependent exactly when one is a scalar multiple of the other.

### An equivalent form: no vector is a combination of the others

The definition is convenient for computation. The next statement is the meaning we use when we think about spans.

:::note Notation
$\sum_{i\neq j}a_iv_i$ adds the terms $a_iv_i$ for every index $i$ except $i=j$. Here $j$ is fixed and $i$ varies.

:::theorem Dependence means redundancy
Let $k\ge2$. The vectors $v_1,\dots,v_k$ are linearly dependent if and only if at least one of them is a linear combination of the others.

:::proof
Suppose first that $v_j=\sum_{i\neq j}a_iv_i$ for some index $j$ and some numbers $a_i$. Move everything to one side: $\sum_{i\neq j}a_iv_i+(-1)v_j=0$. The coefficient of $v_j$ is $-1\neq0$, so this is a nontrivial relation. The list is dependent.
Conversely, suppose $c_1v_1+\dots+c_kv_k=0$ with some $c_j\neq0$. Move the term $c_jv_j$ to the other side and divide by $-c_j$: $v_j=\sum_{i\neq j}(-c_i/c_j)v_i$. So $v_j$ is a combination of the others.

The proof also shows *which* vector is redundant: any vector whose coefficient in the relation is nonzero. When $v_j$ is a combination of the others, deleting $v_j$ does not change the span. Every combination that used $v_j$ can be rewritten by substituting the expression for $v_j$.

:::warning Not every vector in a dependent list is redundant
In the list $(1,0),(2,0),(0,1)$ the relation $2(1,0)-(2,0)+0\cdot(0,1)=0$ shows dependence. The third vector has coefficient $0$, and indeed $(0,1)$ is not a combination of $(1,0)$ and $(2,0)$.

### Examples in the plane and in space

:::example In the plane
The vectors $(1,2)$ and $(1,1)$ are independent. If $a(1,2)+b(1,1)=(0,0)$, then $a+b=0$ and $2a+b=0$. Subtracting gives $a=0$, then $b=0$. The vectors $(1,2)$ and $(-3,-6)$ are dependent, because $3(1,2)+(-3,-6)=(0,0)$.

In $\mathbb{R}^3$ the standard vectors $e_1=(1,0,0)$, $e_2=(0,1,0)$, $e_3=(0,0,1)$ are independent: $c_1e_1+c_2e_2+c_3e_3=(c_1,c_2,c_3)$, which is zero only when each $c_i=0$.

A less obvious triple is dependent. Take

$$v_1=\begin{bmatrix}1\\2\\3\end{bmatrix},\quad v_2=\begin{bmatrix}4\\5\\6\end{bmatrix},\quad v_3=\begin{bmatrix}7\\8\\9\end{bmatrix}.$$

No vector is a multiple of another. Still, $v_1-2v_2+v_3=0$. Coordinate by coordinate: $1-8+7=0$, $2-10+8=0$, $3-12+9=0$. By the theorem, $v_3=-v_1+2v_2$, and the span of all three equals the span of $v_1,v_2$, a plane through the origin.

### Testing independence with a homogeneous system

Put $v_1,\dots,v_k$ as the columns of an $n\times k$ matrix $A$. By the column picture from [Linear combinations and span](#lincomb), $c_1v_1+\dots+c_kv_k=Ac$ with $c=(c_1,\dots,c_k)$. So the test is:

:::note The test
The columns of $A$ are independent if and only if the **homogeneous system** $Ac=0$ has only the solution $c=0$.

:::example Finding the relation for the triple above
Solve $c_1v_1+c_2v_2+c_3v_3=0$. The three coordinates give
$c_1+4c_2+7c_3=0$, $2c_1+5c_2+8c_3=0$, $3c_1+6c_2+9c_3=0$.
Subtract twice the first equation from the second: $-3c_2-6c_3=0$, so $c_2=-2c_3$.
Subtract three times the first equation from the third: $-6c_2-12c_3=0$, which again gives $c_2=-2c_3$.
Substitute into the first: $c_1-8c_3+7c_3=0$, so $c_1=c_3$.
Every solution is $(c_1,c_2,c_3)=t(1,-2,1)$ for a real $t$. Taking $t=1$ gives the relation $v_1-2v_2+v_3=0$.

A system of this kind is solved systematically by elimination, which is the subject of [Solving systems by elimination](#elimination). There we will also see that the number of independent columns is the number of pivots.

### How many independent vectors fit in $\mathbb{R}^n$

In $\mathbb{R}^2$ we found two independent vectors, but never three. This is a general fact.

:::theorem At most n independent vectors
Any list of more than $n$ vectors in $\mathbb{R}^n$ is linearly dependent. Equivalently, an independent list in $\mathbb{R}^n$ has at most $n$ vectors.

We state this here and prove it in [Span, basis and dimension](#basis), where it follows from the exchange argument: $\mathbb{R}^n$ is spanned by $e_1,\dots,e_n$, and an independent list can never be longer than a spanning list. A second view: with $k>n$ columns the homogeneous system $Ac=0$ has more unknowns than equations, and elimination will always leave a free unknown.

| List in $\mathbb{R}^3$ | Independent? | Reason |
|---|---|---|
| $(1,0,0),(1,1,0),(1,1,1)$ | yes | $Ac=0$ forces $c_3=0$, then $c_2=0$, then $c_1=0$ |
| $(1,2,3),(4,5,6),(7,8,9)$ | no | $v_1-2v_2+v_3=0$ |
| any four vectors | no | more than $3$ vectors in $\mathbb{R}^3$ |

:::check
For which value of $t$ are $(1,2)$ and $(3,t)$ linearly dependent?
Two vectors in the plane are dependent when one is a multiple of the other.
If $(3,t)=c(1,2)$ then $c=3$ and $t=2c=6$. Equivalently $1\cdot t-2\cdot3=0$ gives $t=6$.
6

:::exercise
Show that $(1,0,1),(0,1,1),(1,1,2)$ are dependent, find a nontrivial relation, and say which vectors can be removed without changing the span.
Compare the third vector with the sum of the first two.
$(1,0,1)+(0,1,1)=(1,1,2)$, so $v_1+v_2-v_3=0$ is a nontrivial relation. Every coefficient is nonzero, so any one of the three vectors is a combination of the other two and can be removed without changing the span. Removing one leaves two non-parallel vectors, which are independent.

:::exercise
Prove that if $v_1,\dots,v_k$ are independent and $w$ is not in $\operatorname{span}(v_1,\dots,v_k)$, then $v_1,\dots,v_k,w$ are independent.
Take a relation $c_1v_1+\dots+c_kv_k+dw=0$ and consider the cases $d\neq0$ and $d=0$.
Suppose $c_1v_1+\dots+c_kv_k+dw=0$. If $d\neq0$, then $w=-(c_1/d)v_1-\dots-(c_k/d)v_k$ lies in the span, a contradiction. So $d=0$. The relation becomes $c_1v_1+\dots+c_kv_k=0$, and independence of the $v_i$ gives $c_1=\dots=c_k=0$. Hence all coefficients are zero and the longer list is independent.

### Summary

- Vectors are independent when the trivial combination is the only one equal to $0$.
- A list (of at least two vectors) is dependent exactly when some vector is a combination of the others; that vector can be removed without changing the span.
- The columns of $A$ are independent exactly when $Ac=0$ has only the solution $c=0$.
- The triple $(1,2,3),(4,5,6),(7,8,9)$ is dependent, with relation $v_1-2v_2+v_3=0$.
- An independent list in $\mathbb{R}^n$ has at most $n$ vectors.

The next lecture, on span, basis and dimension, combines spanning with independence and proves the bound of $n$ independent vectors in $\mathbb{R}^n$.

## Span, basis and dimension | basis | Không gian sinh, cơ sở và số chiều

If you can move east and north in any real amounts, you can reach every point in a plane. Two eastward moves of different lengths would leave you stuck on a line. What matters about a list of moves?

### Reachable points

The **span** of a list is the set of all linear combinations. For $u=(1,2)$ and $v=(2,4)$ every combination $au+bv$ equals $(a+2b)u$. We can reach exactly a line through the origin. Adding $v$ to a list already containing $u$ bought us no new destinations.

A list is **linearly independent** if the only way to combine it to get zero is to use all zero coefficients. Here $2u-v=0$ is a nontrivial relation, so our list fails. Conversely, any relation with a nonzero coefficient lets us solve for that vector using the others.

### A coordinate system you choose

A **basis** is an independent list spanning the entire space in question. The coordinates in that basis are unique. If two coefficient lists gave the same vector, subtracting would give a relation. Independence forces each difference to vanish.

Try $u=(1,2)$ and $w=(0,1)$. To reach $(x,y)$ use $xu+(y-2x)w$. The first coordinate forces the first coefficient, then the second forces the other. This proves both existence and uniqueness.

### Count the directions

The **dimension**, written $\dim V$, is the number of vectors in a basis of $V$. The basis exchange theorem guarantees that finite bases of the same space have the same size. Its key step is that a new nonzero vector expressed in an old basis can replace any old vector with a nonzero coefficient in that expression. We can solve back for the discarded vector.

:::check
In the basis $(u,w)$ above, what is the coefficient of $w$ for the point $(3,8)$?
Use the first coordinate to decide how many copies of $u$ to take.
Three copies contribute $(3,6)$. We still need $(0,2)$, so the coefficient is 2.
2

:::exercise
Can $(1,0),(0,1),(1,1)$ be a basis for the plane? Exhibit a relation.
Add the first two vectors.
Their sum equals the third. Coefficients $(1,1,-1)$ give zero, so the list spans but is dependent. Removing the third leaves a basis.

## A matrix as a rule | maps | Ma trận như một ánh xạ

An $m\times n$ matrix $A$ defines a function from $\mathbb{R}^n$ to $\mathbb{R}^m$. The input vector lists how many copies of each column to add.

:::definition Matrix–vector product
For an $m\times n$ matrix $A$ with columns $a_1,\dots,a_n$ and $x\in\mathbb{R}^n$, define $Ax=x_1a_1+\dots+x_na_n$.

### Predict before moving

Let $A$ have first column $(2,0)$ and second column $(1,1)$. For input $(x,y)$ we take $x$ copies of the first column and $y$ copies of the second.

$$A\begin{bmatrix}x\\y\end{bmatrix}=x\begin{bmatrix}2\\0\end{bmatrix}+y\begin{bmatrix}1\\1\end{bmatrix}=\begin{bmatrix}2x+y\\y\end{bmatrix}.$$

Set $x=0$ and $y=1$. Predict the output before trying it. Then swap the inputs.

```lab
apply
```

### Read the same calculation by rows

The first output takes the first entry from each scaled column. That is exactly the first row multiplied entry by entry with the input and added up. This operation is a **dot product**. Thus the column story explains the row recipe.

A matrix of shape $m\times n$ has $n$ columns, so it needs $n$ weights. Each column has $m$ entries, so the result has $m$ coordinates. The sales matrix $A$ takes three prices to two revenues.

### What makes a rule linear?

Write $T(u)=Au$. Adding two sets of weights before combining columns gives the same answer as adding the two outputs. Scaling all the weights scales the output. In symbols,

$$T(u+v)=T(u)+T(v),\quad T(cu)=cT(u).$$

In particular $T(0)=0$. A rule that always adds a fixed nonzero delivery fee fails this test.

:::check
With the matrix in the lab, which first coordinate comes from $(3,-1)$?
Substitute in $2x+y$.
We obtain $6-1=5$. The second coordinate stays at $-1$.
5

:::exercise
Find the input that produces $(7,3)$. Could a second input work?
Start with the output that uses only one unknown.
The second output forces $y=3$. The first then forces $2x=4$, hence $x=2$. These forced choices show uniqueness.

## Multiplying two matrices | product | Nhân hai ma trận

One rule can feed into another. Matrix multiplication records this composition. The order matters because the input experiences the rightmost rule first.

### Test it on an arrow

Let $A$ double the first coordinate and let $B$ add the second coordinate to the first. Both leave the second coordinate alone.

$$A=\begin{bmatrix}2&0\\0&1\end{bmatrix},\quad B=\begin{bmatrix}1&1\\0&1\end{bmatrix}.$$

Starting with $(0,1)$, the rule $B$ gives $(1,1)$ and then $A$ gives $(2,1)$. Reversing the steps gives $(0,1)$ followed by $(1,1)$. One different output proves that the rules are different.

### Build the product a column at a time

The inputs $e_1=(1,0)$ and $e_2=(0,1)$ pick out the columns. Apply $A$ to each column of $B$ to find the columns of $AB$.

$$AB=\begin{bmatrix}2&2\\0&1\end{bmatrix},\quad BA=\begin{bmatrix}2&1\\0&1\end{bmatrix}.$$

For shapes $m\times n$ and $n\times k$, the product has shape $m\times k$. The index $j$ below runs over the $n$ intermediate coordinates. The symbol $\sum$ simply says to add the indicated terms.

$$(AB)_{it}=\sum_{j=1}^{n} A_{ij} B_{jt}.$$

### The rule that does nothing

The identity matrix $I_n$ has ones on the diagonal and zeros elsewhere. It returns each coordinate unchanged. Its entries test equality of two indices. This second interpretation will reappear when we build a wire.

:::definition Inverse matrix
A square matrix $M$ is **invertible** if there is a matrix $M^{-1}$ with $MM^{-1}=M^{-1}M=I_n$. The matrix $M^{-1}$ is the **inverse** of $M$. It undoes the rule $M$. The exponent $-1$ is part of the name, so $M^{-1}$ does not mean dividing each entry into one. Some nonzero matrices have no inverse: $\begin{bmatrix}1&0\\0&0\end{bmatrix}$ sends both $(0,1)$ and $(0,0)$ to $(0,0)$, so no rule can recover the input.

:::check
For shapes $2\times3$ and $3\times4$, how many entries does the product have?
Track the outer dimensions.
The result has shape $2\times4$, hence eight entries. Each entry sums three products.
8

:::exercise
Find a rule undoing $B$. Check both orders on a general input.
What cancels adding $y$ while keeping $y$ fixed?
Use $C(x,y)=(x-y,y)$. Both $C(B(x,y))=(x+y-y,y)$ and $B(C(x,y))=(x-y+y,y)$ return $(x,y)$. Thus $C$ is the inverse of $B$.

## Solving systems by elimination | elimination | Giải hệ phương trình bằng phép khử | Established

This lecture gives a systematic method for solving a linear system $Ax=b$: Gaussian elimination. It builds on the column picture of $Ax$ from [Linear combinations and span](#lincomb) and on the homogeneous test for independence from [Linear independence](#independence). The method also computes the rank of a matrix and a basis of its kernel, which [Rank and kernel](#rank) studies next.

### Row operations

A system of $m$ linear equations in $n$ unknowns is written $Ax=b$, with $A$ an $m\times n$ matrix and $b\in\mathbb{R}^m$. We store it as the **augmented matrix** $[A\mid b]$: the $m\times(n+1)$ matrix whose last column is $b$.

:::definition Elementary row operations
The three **elementary row operations** on a matrix are: (1) swap two rows; (2) multiply a row by a nonzero number; (3) add a multiple of one row to a different row.

Each operation can be undone by an operation of the same kind. A swap undoes itself. Multiplying by $c\neq0$ is undone by multiplying by $1/c$. Adding $t$ times row $i$ to row $j$ is undone by adding $-t$ times row $i$ to row $j$. Each operation replaces equations by consequences of the old equations, and the undo step recovers the old ones. Therefore:

:::theorem Row operations keep the solutions
If $[A'\mid b']$ is obtained from $[A\mid b]$ by elementary row operations, then $Ax=b$ and $A'x=b'$ have exactly the same solutions $x$.

### Echelon form, pivots and free variables

:::definition Row echelon form
A matrix is in **row echelon form** if (1) all zero rows are at the bottom, and (2) the first nonzero entry of each nonzero row lies strictly to the right of the first nonzero entry of the row above. That first nonzero entry is called a **pivot**. A column containing a pivot is a **pivot column**. It is in **reduced row echelon form** if moreover every pivot equals $1$ and is the only nonzero entry in its column.

Elimination reaches row echelon form column by column. In the leftmost column that has a nonzero entry in the remaining rows, swap a nonzero entry into the top remaining row. Use operation (3) to make every entry below it zero. Then ignore that row and repeat on the rows below.

When $A$ is in echelon form, the unknowns split into two kinds. The unknown $x_j$ is a **pivot variable** if column $j$ is a pivot column, and a **free variable** otherwise. Free variables may take any value. Back substitution, from the bottom equation upward, then determines each pivot variable.

### A worked 3×3 example with a dependent row

Solve

$$\begin{aligned}x_1+2x_2+x_3&=4\\2x_1+5x_2+3x_3&=11\\3x_1+7x_2+4x_3&=15.\end{aligned}$$

The augmented matrix is

$$\left[\begin{array}{ccc|c}1&2&1&4\\2&5&3&11\\3&7&4&15\end{array}\right].$$

**Step 1.** The pivot of column 1 is the entry $1$ in row 1. Replace row 2 by row 2 minus $2\times$ row 1: $(2-2,\;5-4,\;3-2\mid 11-8)=(0,1,1\mid3)$. Replace row 3 by row 3 minus $3\times$ row 1: $(3-3,\;7-6,\;4-3\mid15-12)=(0,1,1\mid3)$.

**Step 2.** The pivot of column 2 is the entry $1$ in row 2. Replace row 3 by row 3 minus row 2: $(0,0,0\mid0)$.

$$\left[\begin{array}{ccc|c}1&2&1&4\\0&1&1&3\\0&0&0&0\end{array}\right].$$

This is row echelon form. The zero row appeared because the third equation is the sum of the first two: $(1+2,\,2+5,\,1+3\mid4+11)=(3,7,4\mid15)$. The last equation became $0=0$, which every $x$ satisfies.

**Step 3.** To reach reduced form, clear the entry above the second pivot. Replace row 1 by row 1 minus $2\times$ row 2: $(1,\;2-2,\;1-2\mid4-6)=(1,0,-1\mid-2)$.

$$\left[\begin{array}{ccc|c}1&0&-1&-2\\0&1&1&3\\0&0&0&0\end{array}\right].$$

**Step 4.** Columns 1 and 2 are pivot columns. Column 3 is not, so $x_3$ is free. Write $x_3=t$. Row 2 says $x_2+x_3=3$, so $x_2=3-t$. Row 1 says $x_1-x_3=-2$, so $x_1=-2+t$. All solutions are

$$x=\begin{bmatrix}-2\\3\\0\end{bmatrix}+t\begin{bmatrix}1\\-1\\1\end{bmatrix},\quad t\in\mathbb{R}.$$

Check with $t=0$: $-2+6+0=4$, $-4+15+0=11$, $-6+21+0=15$. The vector $(1,-1,1)$ satisfies the homogeneous system: $1-2+1=0$, $2-5+3=0$, $3-7+4=0$.

:::note When there is no solution
If elimination produces a row $(0,\dots,0\mid c)$ with $c\neq0$, that row says $0=c$, and the system has no solution. In the example, a right-hand side $b=(4,11,16)$ would end with the row $(0,0,0\mid1)$, because $16\neq4+11$.

### Rank and kernel from the echelon form

Two pieces of information can be read from the echelon form of $A$ alone (without $b$).

:::note Notation
The **rank** of $A$, written $\operatorname{rank}A$, is the dimension of its column space, the span of its columns. The next lecture, [Rank and kernel](#rank), studies it in detail.

**Rank as number of pivots.** The pivot columns of the *original* matrix $A$ are linearly independent, and every other column of $A$ is a combination of them. Row operations do not change which combinations of columns equal zero (by the theorem above with $b=0$), and in reduced echelon form this is visible: each non-pivot column is a combination of the pivot columns, with coefficients read from its entries. So the column space of $A$ has a basis consisting of the pivot columns, and

$$\operatorname{rank}A=\text{number of pivots}.$$

In the example the rank is $2$. Column 3 of reduced form is $(-1,1,0)=-1\cdot(1,0,0)+1\cdot(0,1,0)$, so in $A$ we have $\text{col}_3=-\text{col}_1+\text{col}_2$: indeed $(1,3,4)=-(1,2,3)+(2,5,7)$.

**A kernel basis from free variables.** The **kernel** of $A$ is the set of solutions of $Ax=0$. For each free variable, set it equal to $1$, set the other free variables equal to $0$, and solve for the pivot variables. The resulting vectors form a basis of the kernel. In the example there is one free variable, and $x_3=1$ gives $(1,-1,1)$. So the kernel is the line spanned by $(1,-1,1)$, of dimension $1=3-2$. This matches the count in [Rank and kernel](#rank): number of columns equals number of pivots plus number of free variables.

### Elimination in exact arithmetic

Floating-point numbers round, so a computer can mistake a tiny nonzero entry for zero or the reverse. For small examples, exact fractions avoid this. The code below uses only the Python standard library.

```python
from fractions import Fraction

def rref(rows):
    """Return the reduced row echelon form and the pivot columns."""
    A = [[Fraction(x) for x in row] for row in rows]
    m, n = len(A), len(A[0])
    pivots = []
    r = 0  # index of the next pivot row
    for c in range(n):
        # find a row at or below r with a nonzero entry in column c
        p = next((i for i in range(r, m) if A[i][c] != 0), None)
        if p is None:
            continue  # no pivot here: column c is free
        A[r], A[p] = A[p], A[r]          # swap rows
        piv = A[r][c]
        A[r] = [x / piv for x in A[r]]   # scale pivot to 1
        for i in range(m):               # clear column c elsewhere
            if i != r and A[i][c] != 0:
                f = A[i][c]
                A[i] = [a - f * b for a, b in zip(A[i], A[r])]
        pivots.append(c)
        r += 1
        if r == m:
            break
    return A, pivots

R, piv = rref([[1, 2, 1], [2, 5, 3], [3, 7, 4]])
for row in R:
    print([str(x) for x in row])
print("pivot columns:", piv, "rank:", len(piv))
# ['1', '0', '-1']
# ['0', '1', '1']
# ['0', '0', '0']
# pivot columns: [0, 1] rank: 2
```

Python counts columns from $0$, so the pivot columns $[0, 1]$ are columns 1 and 2 in the lecture's numbering.

:::check
A $3\times5$ matrix has an echelon form with pivots in columns 1, 2 and 4. How many free variables does $Ax=0$ have?
Free variables correspond to the non-pivot columns.
There are $5$ columns and $3$ pivots, so columns 3 and 5 give $5-3=2$ free variables.
2

:::exercise
Use elimination to find the rank of $A=\begin{bmatrix}1&1&2\\1&2&3\\2&3&5\end{bmatrix}$ and a basis of its kernel.
Subtract row 1 from row 2 and twice row 1 from row 3, then compare the new rows.
Row 2 minus row 1 gives $(0,1,1)$. Row 3 minus $2\times$ row 1 gives $(0,1,1)$. Row 3 minus row 2 gives $(0,0,0)$. Row 1 minus row 2 gives $(1,0,1)$. The reduced form has rows $(1,0,1)$, $(0,1,1)$, $(0,0,0)$, with pivots in columns 1 and 2, so the rank is $2$. Set the free variable $x_3=1$: $x_2=-1$, $x_1=-1$. The kernel is spanned by $(-1,-1,1)$; check: $-1-1+2=0$, $-1-2+3=0$, $-2-3+5=0$.

:::exercise
Solve $x_1+x_2=3$, $x_1-x_2=1$, $2x_1+x_2=5$ by elimination, or show that no solution exists.
Eliminate $x_1$ from the second and third equations using the first.
Row 2 minus row 1 gives $(0,-2\mid-2)$, so $x_2=1$. Row 3 minus $2\times$ row 1 gives $(0,-1\mid-1)$; subtracting half of the new row 2 from it gives $(0,0\mid0)$. There is no contradictory row, so a solution exists: $x_2=1$ and $x_1=3-1=2$. Check: $2+1=3$, $2-1=1$, $4+1=5$. The solution $(2,1)$ is unique because both columns are pivot columns.

### Summary

- Elementary row operations are reversible, so they do not change the solutions of $Ax=b$.
- Elimination brings a matrix to row echelon form; pivot columns give pivot variables, the other columns give free variables.
- A row $(0,\dots,0\mid c)$ with $c\neq0$ means there is no solution; otherwise the free variables parametrize all solutions.
- The rank of $A$ equals the number of pivots, and the pivot columns of $A$ form a basis of its column space.
- Setting one free variable to $1$ and the others to $0$ produces a basis of the kernel.

The next lecture, on rank and kernel, uses the pivot count and the kernel basis computed here to prove the rank–nullity theorem.

## Rank and kernel | rank | Hạng và hạt nhân

This lecture defines the image, rank and kernel of a matrix and proves that their dimensions are linked.

:::definition Image, rank, kernel
For a linear map $T:V\to W$, the **image** is $\{T(v):v\in V\}$ and the **kernel** is $\{v:T(v)=0\}$. The **rank** of $T$ is the dimension of its image. For a matrix, the image is the column space.

:::note Notation
- $T:V\to W$: $T$ is a function that takes inputs from $V$ and gives outputs in $W$.
- $\operatorname{im}T$ and $\ker T$: the image and the kernel of $T$. So $\operatorname{rank}T=\dim\operatorname{im}T$.

### Collapse a plane

$$A_t=\begin{bmatrix}2&1\\0&t\end{bmatrix},\quad A_t(x,y)=(2x+y,ty).$$

Try $t=1$, then $t=0$. The blue and orange edges are the two columns. Their span is the image. Its dimension is the **rank**. The area readout will make sense in the next lecture.

```lab
rank
```

When $t$ is nonzero, a desired second output determines $y$, then the first determines $x$. The image is the plane and the kernel contains only zero. At $t=0$ every output has second coordinate zero. The equation $2x+y=0$ leaves $x$ free. The kernel is the line spanned by $(1,-2)$.

### Why the dimensions add up

For a linear map $T$ with finite-dimensional domain $V$, the rank–nullity theorem says

$$\dim V=\dim\ker T+\dim\operatorname{im} T.$$

Start with a basis of the kernel and extend it to a basis of the domain by adding independent vectors until they span. The images of the added vectors span the image because all original kernel vectors disappear. They are also independent. If a combination of the added vectors maps to zero, that combination lies in the kernel and can be expressed using its basis. Uniqueness of coordinates forces every added coefficient to be zero. Count the two groups.

### Lost information

Two inputs produce the same output exactly when their difference lies in the kernel. At $t=0$, the inputs $(1,0)$ and $(0,2)$ both give $(2,0)$. Subtract them and check the kernel formula.

:::check
A matrix with five columns has rank three. What is the dimension of its kernel?
The number of columns counts input coordinates.
Rank–nullity gives $5-3=2$.
2

:::exercise
At $t=0$, find every input producing $(6,0)$. Express your answer using one particular solution and a kernel direction.
Start with $(3,0)$ and ask which changes have zero effect.
All inputs are $(3,0)+s(1,-2)$ for real $s$. Substitution gives $2(3+s)-2s=6$, and every solution has $s=x-3$.

## Determinants and minors | minors | Định thức và định thức con

How can we certify that some columns are independent without describing their entire span? A square submatrix can serve as a witness.

### Measure signed area

Take two columns $(a,c)$ and $(b,d)$. The determinant is the signed area of the parallelogram they generate.

$$\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc.$$

One way to remember this is to rotate the first arrow through a right angle to $(-c,a)$ and dot it with the second. This measures base length times signed perpendicular height. Parallel columns give zero. For the previous lab we get $2t$, changing sign as the second arrow crosses the axis.

:::definition Determinant of a larger matrix
Set $\det[a]=a$ for a $1\times1$ matrix. For an $n\times n$ matrix $A$ with $n\ge2$, expand along the first row:
$$\det A=\sum_{j=1}^{n}(-1)^{1+j}a_{1j}\det A_{1j}.$$
Here $A_{1j}$ is $A$ with row $1$ and column $j$ removed, and the signs alternate $+,-,+,\dots$ For $n=2$ this gives $ad-bc$ again. For $n=3$,
$$\det\begin{bmatrix}2&0&1\\1&3&0\\0&1&1\end{bmatrix}=2(3\cdot1-0\cdot1)-0(1\cdot1-0\cdot0)+1(1\cdot1-3\cdot0)=7.$$

### Pick a square window

A **minor** is the determinant obtained after selecting equally many rows and columns. The selected indices need not be consecutive.

$$M=\begin{bmatrix}1&2&0\\2&4&1\end{bmatrix}.$$

The first two columns give determinant zero. Columns one and three give determinant one. Those two are independent even after restricting to the selected rows, so they must have been independent before restriction. Two rows cap the rank at two. Therefore the rank is exactly two.

### Why a witness always exists

For rank $s$, choose $s$ independent columns. The resulting matrix with $s$ columns has no nonzero kernel vector. Its rows must span the full coordinate space of dimension $s$. Otherwise a nonzero vector perpendicular to all rows would belong to the kernel. Choose $s$ independent rows. This square matrix is invertible and its determinant is nonzero.

We will also use **multilinearity**. Holding all other columns fixed, the determinant is linear in one column. Splitting every column into two choices produces $2^s$ terms. Any term with dependent columns vanishes. The [next lecture](#determinants) proves these rules for determinants of every size.

:::check
What is the determinant using columns two and three of $M$ in that order?
The bottom right entry is one.
The result is $2\cdot1-0\cdot4=2$.
2

:::exercise
Why does adding a multiple of column one to column two leave a determinant unchanged?
Expand in the new second column.
The first term is the old determinant. The other term has two copies of the first column after the scalar is taken out. Its determinant is zero by dependence.

## Determinants of any size | determinants | Định thức cỡ bất kỳ | Established

The [previous lecture](#minors) defined the determinant of an $n\times n$ matrix by expanding along the first row. That definition is slow to compute and hides the properties that proofs use. This lecture turns the expansion into a sum over permutations, derives the column rules, and proves the product formula. It ends with the calculation on which the [two-site proof](#lower) of stage 10 rests.

### From the expansion to permutations

:::note Notation
- A **permutation** $\sigma$ of $\{1,\dots,n\}$ is a reordering, written as the list $\sigma(1)\,\sigma(2)\cdots\sigma(n)$.
- An **inversion** is a pair of places $i<k$ with $\sigma(i)>\sigma(k)$: a larger number stands before a smaller one.
- The **sign** $\operatorname{sgn}(\sigma)$ is $1$ if the number of inversions is even and $-1$ if it is odd.
- $n!=1\cdot2\cdots n$ is the number of permutations of $\{1,\dots,n\}$.

The list $312$ has the inversions $(3,1)$ and $(3,2)$, so its sign is $1$. The list $321$ has three inversions, so its sign is $-1$.

:::theorem Permutation formula
For every $n\times n$ matrix $A$,
$$\det A=\sum_{\sigma}\operatorname{sgn}(\sigma)\,a_{1\sigma(1)}a_{2\sigma(2)}\cdots a_{n\sigma(n)}.$$
The sum runs over all permutations $\sigma$ of $\{1,\dots,n\}$.

:::proof
For $n=1$ both sides are $a_{11}$. Suppose the formula holds for size $n-1$. The first-row expansion takes $(-1)^{1+j}a_{1j}$ times $\det A_{1j}$, and by assumption $\det A_{1j}$ is a sum over the orderings of the remaining columns. Together these give every list that starts with $j$. Starting with $j$ adds exactly $j-1$ inversions, one for each smaller number, which all come later. So the sign changes by $(-1)^{j-1}=(-1)^{1+j}$, as the expansion says.

In words: choose one entry from every row so that no column is used twice, multiply them, attach the sign, and add over all choices. For $n=3$ there are six terms:

$$\det A=a_{11}a_{22}a_{33}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}.$$

One consequence is immediate. If all entries are integers, the determinant is an integer, because it is built from the entries by multiplication, addition and subtraction alone.

### The column rules

:::theorem Rules for columns
1. The determinant is linear in each column when the other columns are held fixed.
2. Exchanging two columns changes the sign.
3. If two columns are equal, the determinant is $0$. More generally it is $0$ whenever the columns are linearly dependent.
4. $\det A^T=\det A$, so the same rules hold for rows.

:::proof
*Rule 1.* Every term of the permutation formula contains exactly one entry from the given column.
*Rule 2.* Exchanging two neighbouring entries of a list changes the number of inversions by exactly one. Exchanging two entries with $m$ entries between them takes $2m+1$ neighbouring exchanges, an odd number. So exchanging the numbers $j$ and $k$ in every list reverses every sign.
*Rule 3.* With two equal columns, exchanging them changes nothing, yet it reverses the sign. So $\det A=-\det A$, which gives $\det A=0$. If the columns are dependent, one of them is a combination of the others. Split the determinant by linearity in that column: every resulting term has two equal columns.
*Rule 4.* Reading a term of $\det A^T$ by columns instead of rows replaces $\sigma$ by the inverse permutation. A pair of places is an inversion of $\sigma$ exactly when the corresponding pair of values is an inversion of the inverse, so the signs agree.

### Computing by elimination

The permutation formula has $n!$ terms, which for $n=20$ is more than $2\cdot10^{18}$. [Elimination](#elimination) is much faster, because the rules say what each row operation does:

- adding a multiple of one row to another leaves the determinant unchanged;
- exchanging two rows changes its sign;
- multiplying a row by $c$ multiplies it by $c$.

A matrix with zeros below the diagonal has determinant equal to the product of its diagonal entries, since every other choice of entries meets a zero.

:::example Three row operations
Subtract twice row one from row two, subtract row one from row three, then subtract twice row two from row three:
$$\begin{bmatrix}2&1&1\\4&3&1\\2&3&5\end{bmatrix}\to\begin{bmatrix}2&1&1\\0&1&-1\\0&2&4\end{bmatrix}\to\begin{bmatrix}2&1&1\\0&1&-1\\0&0&6\end{bmatrix}.$$
The determinant is $2\cdot1\cdot6=12$. The first-row expansion agrees: $2\cdot12-1\cdot18+1\cdot6=12$.

:::theorem Invertibility test
For an $n\times n$ matrix the following are equivalent: $\det A\ne0$, the rank of $A$ is $n$, and $A$ is invertible.

:::proof
Row operations change the determinant by nonzero factors only and do not change the rank. They lead to a matrix with zeros below the diagonal. If there are $n$ pivots, the diagonal entries are nonzero, the determinant is nonzero and the rank is $n$. Otherwise the last row is zero, so the determinant is $0$ and the rank is below $n$. Rank $n$ is the same as invertible by [rank and kernel](#rank).

### Products

:::theorem Product formula
For $n\times n$ matrices, $\det(AB)=\det A\,\det B$.

:::proof
Write $a_1,\dots,a_n$ for the columns of $A$. Column $j$ of $AB$ is $\sum_i b_{ij}a_i$. Expand $\det(AB)$ by linearity in every column. Terms that use some $a_i$ twice vanish. Each remaining term uses the columns of $A$ in some order $\sigma$, and restoring the order contributes $\operatorname{sgn}(\sigma)$. Hence
$$\det(AB)=\det A\,\sum_\sigma\operatorname{sgn}(\sigma)\,b_{\sigma(1)1}\cdots b_{\sigma(n)n}=\det A\,\det B^T=\det A\,\det B.$$

With $B=A^{-1}$ this gives $\det(A^{-1})=1/\det A$. Suppose an integer matrix has an inverse with integer entries. Then two integers multiply to $1$, so $\det A=\pm1$. This returns in [modules](#modules) and in [matrices over $\mathbb{Z}_p$](#padicmatrix).

### Splitting columns: the calculation behind stage 10

Suppose every column of an $s\times s$ matrix is a sum, so the matrix is $U+V$. Linearity in each column splits $\det(U+V)$ into $2^s$ determinants. Label each one by a word that says which matrix supplies each column: for $s=3$ the word UUV takes columns one and two from $U$ and column three from $V$.

:::theorem Few independent columns force divisibility
Let $U$ and $V$ be integer $s\times s$ matrices, let $\operatorname{rank}U\le R$ with $R\le s$, and let every entry of $V$ be divisible by $2^e$. Then $\det(U+V)$ is divisible by $2^{e(s-R)}$.

:::proof
A word with more than $R$ letters U contains dependent columns, so its determinant is $0$ by rule 3. Every other word contains at least $s-R$ letters V. By linearity a factor $2^e$ comes out of each of those columns, and the determinant that remains is an integer. A sum of multiples of $2^{e(s-R)}$ is a multiple of it.

:::example Rank one plus four times the identity
Let $U$ be the $3\times3$ matrix of ones, which has rank $1$, and let $V=4I_3$. The theorem with $e=2$ predicts divisibility by $2^{2(3-1)}=16$. Directly,
$$\det\begin{bmatrix}5&1&1\\1&5&1\\1&1&5\end{bmatrix}=5\cdot24-1\cdot4+1\cdot(-4)=112=16\cdot7.$$

One more rule is used beside this one. Multiplying the whole matrix by $2^b$ multiplies each of its $s$ columns by $2^b$, so the determinant is multiplied by $2^{bs}$.

:::check
A $4\times4$ matrix $A$ has $\det A=3$. What is $\det(2A)$?
A factor of $2$ comes out of each column.
There are four columns, so the determinant is $2^4\cdot3=48$.
48

:::check
In the splitting of $\det(U+V)$ with $s=4$ and $\operatorname{rank}U=1$, how many of the $16$ words can be nonzero?
A nonzero word has at most one letter U.
One word has no U, and four words have exactly one. The total is $1+4=5$.
5

:::exercise
Every entry of a $3\times3$ integer matrix is odd. Prove that its determinant is divisible by $4$.
Subtract the first row from the other two.
The operation leaves the determinant unchanged. Differences of odd numbers are even, so rows two and three now have even entries. A factor of $2$ comes out of each, and an integer determinant remains.

:::exercise
Let $A$ be an integer matrix with $\det A=6$. For which primes $p$ do the columns of $A$ become dependent modulo $p$?
The permutation formula uses only sums and products, so it can be reduced modulo $p$.
Modulo $p$ the determinant is $6$ modulo $p$, which is zero exactly for $p=2$ and $p=3$. The invertibility test works over every [field](#fields), including the residues modulo $p$. So the columns are dependent exactly modulo $2$ and modulo $3$.

### Summary

- The determinant is a signed sum of products, one entry from each row and each column. Integer entries give an integer determinant.
- It is linear in each column, changes sign when two columns are exchanged, and vanishes on dependent columns.
- Elimination computes it quickly, and $\det(AB)=\det A\,\det B$.
- If $U$ has rank at most $R$ and $V$ is divisible by $2^e$, then $\det(U+V)$ is divisible by $2^{e(s-R)}$.

Stage 2 takes matrices apart. The next lecture starts with the simplest nonzero matrices, those of rank one.
