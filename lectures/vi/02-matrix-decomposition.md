# 2. Phân tích ma trận | Các ma trận phức tạp được ghép từ những mảnh hạng một đơn giản như thế nào

## Ma trận hạng một và tích ngoài | rankone | Rank-one matrices and outer products | Established

Bài giảng này mở đầu chặng về phân tích ma trận. Bài định nghĩa tích ngoài (outer product) $uv^T$ của hai vectơ và chứng minh rằng đây chính là các ma trận hạng một. Bài dựa trên [Hạng và hạt nhân](#rank) và trên không gian cột trong [Tổ hợp tuyến tính và không gian sinh](#lincomb). Ma trận hạng một là viên gạch cơ bản của mọi phép phân tích trong chặng này, và phiên bản ba chỉ số của chúng định nghĩa hạng tensor ở chặng 4.

### Tích ngoài

Cho $u\in\mathbb{R}^m$ và $v\in\mathbb{R}^n$ là các vectơ cột. Khi đó $u$ là ma trận cỡ $m\times1$ và $v^T$ là ma trận cỡ $1\times n$. Tích ma trận của chúng xác định và có cỡ $m\times n$.

:::definition Tích ngoài
**Tích ngoài** của $u\in\mathbb{R}^m$ và $v\in\mathbb{R}^n$ là ma trận $uv^T$ cỡ $m\times n$ với các phần tử $(uv^T)_{ij}=u_iv_j$.

Công thức phần tử suy ra từ quy tắc nhân $(AB)_{ij}=\sum_k A_{ik}B_{kj}$ trong [Nhân hai ma trận](#product). Ở đây chỉ số trong $k$ chỉ nhận một giá trị, nên tổng chỉ có một số hạng: $u_i\cdot v_j$.

:::example Một tích ngoài cỡ 3×2
Lấy $u=(1,2,3)$ và $v=(4,5)$. Mỗi phần tử bằng $u_iv_j$, nên

$$uv^T=\begin{bmatrix}1\\2\\3\end{bmatrix}\begin{bmatrix}4&5\end{bmatrix}=\begin{bmatrix}1\cdot4&1\cdot5\\2\cdot4&2\cdot5\\3\cdot4&3\cdot5\end{bmatrix}=\begin{bmatrix}4&5\\8&10\\12&15\end{bmatrix}.$$

Ma trận này đọc được theo hai cách. Cột $j$ là $v_j u$: cột thứ nhất là $4u=(4,8,12)$ và cột thứ hai là $5u=(5,10,15)$. Hàng $i$ là $u_i v^T$: hàng thứ hai là $2(4,5)=(8,10)$. Mọi cột đều là bội của cùng một vectơ $u$, và mọi hàng đều là bội của cùng một hàng $v^T$.

Tích ngoài khác với tích vô hướng $u^Tv$; tích vô hướng đòi hỏi $m=n$ và cho một ma trận $1\times1$, tức là một số. Thứ tự các thừa số quyết định ta nhận được tích nào.

### Ma trận hạng một chính là các tích ngoài

Nhắc lại rằng hạng của một ma trận là số chiều của không gian cột của nó.

:::theorem Đặc trưng của hạng một
Ma trận $A$ cỡ $m\times n$ có hạng $1$ khi và chỉ khi $A=uv^T$ với $u\in\mathbb{R}^m$ khác không và $v\in\mathbb{R}^n$ khác không nào đó.

:::proof
Giả sử $A=uv^T$ với $u\neq0$ và $v\neq0$. Cột $j$ của $A$ là $v_ju$, nên không gian cột nằm trong đường thẳng sinh bởi $u$. Có một $v_j\neq0$, nên cột $j$ là vectơ khác không $v_ju$. Do đó không gian cột đúng bằng đường thẳng đó, có số chiều $1$.
Ngược lại, giả sử $\operatorname{rank}A=1$. Không gian cột là một đường thẳng, nên nó bằng $\operatorname{span}(u)$ với một $u$ khác không nào đó. Mỗi cột $a_j$ nằm trên đường thẳng này, nên $a_j=v_ju$ với một số $v_j$ duy nhất. Đặt $v=(v_1,\dots,v_n)$. Khi đó cột $j$ của $uv^T$ là $v_ju=a_j$ với mọi $j$, nên $A=uv^T$. Vì $A\neq0$, có một $v_j\neq0$, nên $v\neq0$.

Các thừa số không duy nhất. Với mọi số $c\neq0$, $(cu)(v/c)^T=uv^T$. Trong ví dụ trên, $u=(2,4,6)$ và $v=(2,2.5)$ cho cùng một ma trận.

:::example Nhận biết hạng một
Ma trận $\begin{bmatrix}2&6\\3&9\end{bmatrix}$ có cột thứ hai bằng $3$ lần cột thứ nhất, nên nó có hạng một: nó bằng $(2,3)(1,3)^T$. Ma trận $\begin{bmatrix}1&2\\3&4\end{bmatrix}$ thì không: $(2,4)$ không phải là bội của $(1,3)$ vì $2/1\neq4/3$.

Ma trận $2\times2$ dạng $\begin{bmatrix}a&b\\c&d\end{bmatrix}$ có hạng không quá một đúng khi $ad-bc=0$. Tổng quát, một ma trận khác không có hạng một đúng khi mọi định thức con $2\times2$ của nó bằng không, một sự kiện liên hệ với [Định thức và định thức con](#minors).

### Lưu trữ

Ma trận cỡ $m\times n$ có $mn$ phần tử. Ma trận hạng một được xác định bởi $m+n$ số trong $u$ và $v$.

| Cỡ | Số phần tử $mn$ | Số trong $u,v$: $m+n$ |
|---|---|---|
| $3\times2$ | $6$ | $5$ |
| $10\times10$ | $100$ | $20$ |
| $1000\times1000$ | $1\,000\,000$ | $2000$ |

Tổng của $r$ ma trận hạng một cần $r(m+n)$ số. Khi $r$ nhỏ so với $m$ và $n$, con số này nhỏ hơn nhiều so với $mn$. Đó là lý do cấu trúc hạng thấp quan trọng trong tính toán, và đó là điểm xuất phát của [Xấp xỉ hạng thấp](#lowrank).

### Tổng các ma trận hạng một

:::theorem Hạng có tính dưới cộng tính theo các số hạng hạng một
Nếu $A=u_1v_1^T+\dots+u_rv_r^T$ thì $\operatorname{rank}A\le r$.

:::proof
Cột $j$ của $A$ là $(v_1)_ju_1+\dots+(v_r)_ju_r$, tổng các cột $j$ của từng số hạng. Vậy mọi cột của $A$ nằm trong $\operatorname{span}(u_1,\dots,u_r)$. Không gian cột của $A$ nằm trong không gian sinh bởi $r$ vectơ, mà số chiều của nó không quá $r$.

:::example Hai số hạng, hạng hai
Ma trận đơn vị $I_2$ là tổng của hai tích ngoài của các vectơ cơ sở chính tắc.

$$\begin{bmatrix}1\\0\end{bmatrix}\begin{bmatrix}1&0\end{bmatrix}+\begin{bmatrix}0\\1\end{bmatrix}\begin{bmatrix}0&1\end{bmatrix}=\begin{bmatrix}1&0\\0&0\end{bmatrix}+\begin{bmatrix}0&0\\0&1\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}.$$

Ma trận đơn vị $I_2$ có hạng $2$, nên ở đây cận $r=2$ đạt được. Một tổng cũng có thể có hạng nhỏ hơn số số hạng: $uv^T+uw^T=u(v+w)^T$ có hạng không quá một.

Định lý cho một nửa của cách mô tả hạng qua các số hạng hạng một. Định nghĩa $r_{\min}(A)$ là số $r$ nhỏ nhất sao cho $A$ là tổng của $r$ ma trận hạng một (với quy ước $r_{\min}(0)=0$).

:::theorem Hạng là số số hạng hạng một ít nhất
Với mọi ma trận $A$, $\operatorname{rank}A=r_{\min}(A)$.

*Chứng minh $\operatorname{rank}A\le r_{\min}(A)$.* Viết $A$ thành tổng của $r_{\min}(A)$ số hạng hạng một và áp dụng định lý trước.

*Phác thảo chứng minh $r_{\min}(A)\le\operatorname{rank}A$.* Đặt $s=\operatorname{rank}A$ và chọn một cơ sở $c_1,\dots,c_s$ của không gian cột. Mỗi cột $a_j$ là một tổ hợp $a_j=\sum_k R_{kj}c_k$. Gom các hệ số thành các hàng $\rho_k=(R_{k1},\dots,R_{kn})$. Khi đó $A=c_1\rho_1+\dots+c_s\rho_s$, tổng của $s$ tích ngoài. Bài giảng sau thực hiện cụ thể điều này bằng phép khử, dưới dạng phân tích $A=CR$.

Cách mô tả hạng này là cách tổng quát hóa được. Với các mảng ba chỉ số, không gian cột không còn đủ, và hạng tensor được *định nghĩa* là số số hạng hạng một ít nhất; xem [Trải phẳng và hạng tensor](#flatten).

:::check
Cần bao nhiêu số để lưu một ma trận $50\times30$ hạng một dưới dạng $u$ và $v$?
Đếm số phần tử của $u\in\mathbb{R}^{50}$ và $v\in\mathbb{R}^{30}$.
Cần $50+30=80$ số, so với $50\cdot30=1500$ phần tử.
80

:::exercise
Viết $A=\begin{bmatrix}3&-6&9\\-1&2&-3\end{bmatrix}$ dưới dạng tích ngoài $uv^T$, và tính phần tử $(uv^T)_{23}$ từ các thừa số đã tìm.
Mọi cột phải là bội của cột thứ nhất.
Các cột là $(3,-1)$, $(-6,2)=-2(3,-1)$ và $(9,-3)=3(3,-1)$. Vậy $A=uv^T$ với $u=(3,-1)$ và $v=(1,-2,3)$. Khi đó $(uv^T)_{23}=u_2v_3=(-1)(3)=-3$, khớp với phần tử của $A$ ở hàng 2, cột 3.

:::exercise
Chứng minh rằng $u_1v_1^T+u_2v_2^T$ với $u_1=(1,1)$, $v_1=(1,0)$, $u_2=(1,-1)$, $v_2=(0,1)$ có hạng $2$, và giải thích vì sao không có tích ngoài đơn lẻ nào bằng nó.
Tính tổng và định thức của nó.
Số hạng thứ nhất là $\begin{bmatrix}1&0\\1&0\end{bmatrix}$ và số hạng thứ hai là $\begin{bmatrix}0&1\\0&-1\end{bmatrix}$. Tổng của chúng là $\begin{bmatrix}1&1\\1&-1\end{bmatrix}$, có định thức $1\cdot(-1)-1\cdot1=-2\neq0$, nên các cột độc lập tuyến tính và hạng bằng $2$. Mọi tích ngoài đều có hạng không quá một, nên tổng không thể là một tích ngoài đơn lẻ.

### Tóm tắt

- Tích ngoài $uv^T$ là ma trận $m\times n$ với các phần tử $u_iv_j$; các cột của nó là bội của $u$ và các hàng là bội của $v^T$.
- Một ma trận có hạng một đúng khi nó bằng $uv^T$ với $u,v$ khác không.
- Lưu $uv^T$ cần $m+n$ số thay vì $mn$.
- Tổng của $r$ ma trận hạng một có hạng không quá $r$.
- Hạng bằng số số hạng hạng một ít nhất cần để viết ma trận.

Bài giảng tiếp theo, về phân tích hạng $A=CR$, dùng cách nhìn tổng như tổng các tích ngoài để hoàn tất chứng minh rằng hạng bằng số số hạng hạng một ít nhất.

## Phân tích hạng A = CR | factor | Rank factorization A = CR | Established

Bài giảng này chứng minh rằng mọi ma trận $A$ cỡ $m\times n$ có hạng $r$ đều phân tích được thành $A=CR$, trong đó $C$ cỡ $m\times r$ và $R$ cỡ $r\times n$. Các thừa số được tính bằng phép khử trong [Giải hệ phương trình bằng phép khử](#elimination). Đọc tích $CR$ như một tổng các tích ngoài sẽ hoàn tất chứng minh, đã bắt đầu trong [Ma trận hạng một và tích ngoài](#rankone), rằng hạng bằng số số hạng hạng một ít nhất.

### Phát biểu

:::definition Phân tích hạng
Cho $A$ là ma trận cỡ $m\times n$ có hạng $r\ge1$. Một **phân tích hạng** (rank factorization) của $A$ là một tích $A=CR$ với $C$ cỡ $m\times r$ và $R$ cỡ $r\times n$.

Trong phiên bản ta xây dựng, $C$ gồm các cột trụ của $A$, còn $R$ gồm các hàng khác không của dạng bậc thang rút gọn theo hàng của $A$.

:::theorem Phân tích cột–hàng
Cho $A$ có hạng $r\ge1$. Gọi $C$ là ma trận $m\times r$ tạo bởi các cột trụ của $A$, theo thứ tự ban đầu. Gọi $R$ là ma trận $r\times n$ tạo bởi các hàng khác không của dạng bậc thang rút gọn theo hàng của $A$. Khi đó $A=CR$.

Chứng minh nằm ở mục cuối. Trước hết ta tính trọn vẹn một ví dụ.

### Một ví dụ chi tiết cỡ 3×4

Lấy

$$A=\begin{bmatrix}1&2&0&3\\2&4&1&8\\3&6&1&11\end{bmatrix}.$$

**Bước 1: khử phía dưới phần tử trụ thứ nhất.** Phần tử trụ thứ nhất là số $1$ ở hàng 1, cột 1. Thay hàng 2 bởi hàng 2 trừ $2\times$ hàng 1: $(2-2,\;4-4,\;1-0,\;8-6)=(0,0,1,2)$. Thay hàng 3 bởi hàng 3 trừ $3\times$ hàng 1: $(3-3,\;6-6,\;1-0,\;11-9)=(0,0,1,2)$.

$$\begin{bmatrix}1&2&0&3\\0&0&1&2\\0&0&1&2\end{bmatrix}.$$

**Bước 2: tìm phần tử trụ tiếp theo.** Cột 2 có các số không ở hàng 2 và 3, nên cột 2 không có phần tử trụ. Cột 3 có phần tử $1$ ở hàng 2: đây là phần tử trụ thứ hai. Thay hàng 3 bởi hàng 3 trừ hàng 2: $(0,0,0,0)$.

$$\begin{bmatrix}1&2&0&3\\0&0&1&2\\0&0&0&0\end{bmatrix}.$$

**Bước 3: kiểm tra dạng rút gọn.** Cả hai phần tử trụ đều bằng $1$. Phía trên phần tử trụ ở cột 3, phần tử đã bằng $0$. Vậy đây là dạng bậc thang rút gọn theo hàng. Có $2$ phần tử trụ, ở cột 1 và cột 3, và $\operatorname{rank}A=2$.

**Bước 4: đọc ra $C$ và $R$.** $C$ lấy cột 1 và cột 3 của ma trận $A$ *ban đầu*. $R$ lấy hai hàng khác không của dạng rút gọn.

$$C=\begin{bmatrix}1&0\\2&1\\3&1\end{bmatrix},\quad R=\begin{bmatrix}1&2&0&3\\0&0&1&2\end{bmatrix}.$$

**Bước 5: kiểm tra.** Hàng $i$ của $CR$ là $C_{i1}\cdot(\text{hàng 1 của }R)+C_{i2}\cdot(\text{hàng 2 của }R)$.

- Hàng 1: $1\cdot(1,2,0,3)+0\cdot(0,0,1,2)=(1,2,0,3)$.
- Hàng 2: $2\cdot(1,2,0,3)+1\cdot(0,0,1,2)=(2,4,1,8)$.
- Hàng 3: $3\cdot(1,2,0,3)+1\cdot(0,0,1,2)=(3,6,1,11)$.

Đây chính là các hàng của $A$. Ma trận $A$ có $12$ phần tử; $C$ và $R$ cộng lại có $6+8=14$, nhưng $R$ luôn chứa một ma trận đơn vị $r\times r$ ở các cột trụ, nên chỉ có $6+4=10$ số mang thông tin. Mức tiết kiệm tăng theo kích thước ma trận.

### Ý nghĩa các phần tử của R

Cột $j$ của $CR$ là $C$ nhân với cột $j$ của $R$, tức là một tổ hợp các cột của $C$. Vậy cột $j$ của $R$ liệt kê các hệ số biểu diễn cột $j$ của $A$ qua các cột trụ.

| Cột của $A$ | Cột của $R$ | Quan hệ trong $A$ |
|---|---|---|
| $a_1=(1,2,3)$ | $(1,0)$ | $a_1=1\cdot a_1$ |
| $a_2=(2,4,6)$ | $(2,0)$ | $a_2=2a_1$ |
| $a_3=(0,1,1)$ | $(0,1)$ | $a_3=1\cdot a_3$ |
| $a_4=(3,8,11)$ | $(3,2)$ | $a_4=3a_1+2a_3$ |

Kiểm tra hàng cuối: $3(1,2,3)+2(0,1,1)=(3,6,9)+(0,2,2)=(3,8,11)$.

### Vì sao A = CR luôn đúng

:::proof
Gọi $p_1<\dots<p_r$ là các cột trụ và $R_0$ là dạng bậc thang rút gọn theo hàng đầy đủ của $A$, nên $R$ là $R_0$ bỏ đi các hàng không. Các phép biến đổi hàng bảo toàn tập nghiệm của $Ax=0$, nên vectơ $x$ thỏa $Ax=0$ đúng khi $R_0x=0$. Nói cách khác, một quan hệ tuyến tính $\sum_j x_ja_j=0$ đúng giữa các cột của $A$ đúng khi cùng quan hệ đó đúng giữa các cột của $R_0$.
Trong $R_0$, cột trụ $p_k$ là vectơ chính tắc $e_k$. Mọi cột $j$ của $R_0$ đều có các số không phía dưới hàng $r$, nên nó bằng $\sum_{k=1}^rR_{kj}e_k$, tức là $\sum_kR_{kj}(\text{cột }p_k\text{ của }R_0)$. Đây là một quan hệ tuyến tính giữa các cột của $R_0$, nên cùng quan hệ đó đúng trong $A$: $a_j=\sum_{k=1}^rR_{kj}a_{p_k}=C\,(\text{cột }j\text{ của }R)$. Vì điều này đúng với mọi $j$, $A=CR$.

### Hoàn tất phép đếm số hạng hạng một

Ký hiệu $c_k$ là cột $k$ của $C$ và $\rho_k$ là hàng $k$ của $R$. Phần tử $(i,j)$ của $CR$ là $\sum_kC_{ik}R_{kj}$, chính là phần tử $(i,j)$ của $\sum_k c_k\rho_k$. Vậy mọi tích của một ma trận $m\times r$ và một ma trận $r\times n$ là tổng của $r$ tích ngoài:

$$CR=c_1\rho_1+c_2\rho_2+\dots+c_r\rho_r.$$

Với ví dụ trên,

$$A=\begin{bmatrix}1\\2\\3\end{bmatrix}\begin{bmatrix}1&2&0&3\end{bmatrix}+\begin{bmatrix}0\\1\\1\end{bmatrix}\begin{bmatrix}0&0&1&2\end{bmatrix}=\begin{bmatrix}1&2&0&3\\2&4&0&6\\3&6&0&9\end{bmatrix}+\begin{bmatrix}0&0&0&0\\0&0&1&2\\0&0&1&2\end{bmatrix}.$$

:::theorem Hạng bằng số số hạng hạng một ít nhất
Với mọi ma trận khác không $A$, số $r$ nhỏ nhất sao cho $A$ là tổng của $r$ ma trận hạng một bằng $\operatorname{rank}A$.

:::proof
Tổng của $r$ ma trận hạng một có hạng không quá $r$ (bài giảng trước), nên cần ít nhất $\operatorname{rank}A$ số hạng. Phân tích $A=CR$ viết $A$ thành tổng của đúng $\operatorname{rank}A$ tích ngoài $c_k\rho_k$. Mỗi số hạng khác không, vì $c_k$ là một cột trụ khác không và $\rho_k$ là một hàng khác không, nên mỗi số hạng có hạng một.

Mọi phân tích hạng $A=C'R'$, không chỉ phân tích theo cột trụ, đều cho một phân tích cực tiểu như vậy. Ngược lại, một phân tích $A$ thành $r=\operatorname{rank}A$ số hạng hạng một $u_kv_k^T$ cho một phân tích hạng với $C'=[u_1\cdots u_r]$ và $R'$ là ma trận có các hàng $v_k^T$. Với tensor ba chỉ số, mô tả thứ hai còn đứng vững còn mô tả thứ nhất thì không: không có phép khử nào tính được hạng tensor, như được bàn trong [Trải phẳng và hạng tensor](#flatten).

:::check
Một ma trận $5\times7$ có hạng $3$. Trong phân tích hạng $A=CR$, ma trận $C$ có bao nhiêu cột?
$C$ gom các cột trụ, và số phần tử trụ bằng hạng.
$C$ có cỡ $5\times3$, nên nó có $3$ cột; $R$ có cỡ $3\times7$.
3

:::exercise
Tìm phân tích hạng $A=CR$ của $A=\begin{bmatrix}1&3&2\\2&6&5\end{bmatrix}$ và kiểm tra lại.
Khử phía dưới phần tử trụ thứ nhất, rồi khử phía trên phần tử trụ thứ hai.
Hàng 2 trừ $2\times$ hàng 1 cho $(0,0,1)$. Các phần tử trụ nằm ở cột 1 và cột 3. Hàng 1 trừ $2\times$ hàng 2 cho $(1,3,0)$. Vậy $R=\begin{bmatrix}1&3&0\\0&0&1\end{bmatrix}$ và $C=\begin{bmatrix}1&2\\2&5\end{bmatrix}$ (cột 1 và cột 3 của $A$). Kiểm tra: hàng 1 của $CR$ là $1(1,3,0)+2(0,0,1)=(1,3,2)$ và hàng 2 là $2(1,3,0)+5(0,0,1)=(2,6,5)$.

:::exercise
Viết $A=\begin{bmatrix}1&2\\2&4\\3&6\end{bmatrix}$ dưới dạng $CR$ và dưới dạng một tích ngoài đơn lẻ. $r_{\min}(A)$ bằng bao nhiêu?
So sánh cột thứ hai với cột thứ nhất.
Hàng 2 trừ $2\times$ hàng 1 và hàng 3 trừ $3\times$ hàng 1 cho các hàng không, nên dạng rút gọn có một hàng khác không $(1,2)$ và phần tử trụ duy nhất nằm ở cột 1. Khi đó $C=(1,2,3)^T$ và $R=\begin{bmatrix}1&2\end{bmatrix}$, nên $A=CR=(1,2,3)(1,2)^T$, một tích ngoài đơn lẻ. Hạng bằng $1$ và $r_{\min}(A)=1$.

### Tóm tắt

- Mọi ma trận hạng $r$ đều phân tích được thành $A=CR$ với $C$ cỡ $m\times r$ và $R$ cỡ $r\times n$.
- $C$ tạo bởi các cột trụ của $A$; $R$ tạo bởi các hàng khác không của dạng bậc thang rút gọn theo hàng.
- Cột $j$ của $R$ cho các hệ số biểu diễn cột $j$ của $A$ qua các cột trụ.
- $CR$ bằng tổng của $r$ tích ngoài (cột $k$ của $C$)(hàng $k$ của $R$).
- Do đó hạng bằng số số hạng hạng một ít nhất; đây là định nghĩa mở rộng được cho tensor.

Bài giảng tiếp theo, về tích vô hướng và tính trực giao, cho một cách thứ hai để chọn cơ sở của không gian cột, gồm các vectơ đơn vị vuông góc với nhau.

## Tích vô hướng, tính trực giao và phép chiếu | orthogonal | Inner products, orthogonality and projections | Established

Bài giảng này bổ sung độ dài và góc cho $\mathbb{R}^n$. Bài định nghĩa tích vô hướng, chứng minh bất đẳng thức Cauchy–Schwarz, và dùng các vectơ đơn vị vuông góc với nhau để chiếu một vectơ lên một đường thẳng hoặc một không gian con. Bài dựa trên tích vô hướng của một hàng với một cột trong [Ma trận như một ánh xạ](#maps) và trên khái niệm cơ sở trong [Không gian sinh, cơ sở và số chiều](#basis).

### Tích vô hướng, độ dài và góc

:::definition Tích vô hướng và độ dài
Với $u,v\in\mathbb{R}^n$, **tích vô hướng** (dot product) là $u\cdot v=u^Tv=u_1v_1+\dots+u_nv_n$. **Độ dài** (chuẩn Euclid) của $u$ là $\lVert u\rVert=\sqrt{u\cdot u}$.

Tích vô hướng có tính đối xứng ($u\cdot v=v\cdot u$) và tuyến tính theo từng đối số: $(au+bw)\cdot v=a(u\cdot v)+b(w\cdot v)$. Ngoài ra $u\cdot u=u_1^2+\dots+u_n^2\ge0$, đẳng thức xảy ra chỉ khi $u=0$.

$$u=\begin{bmatrix}1\\2\\2\end{bmatrix}:\quad u\cdot u=1+4+4=9,\quad \lVert u\rVert=3.$$

:::definition Trực giao
Hai vectơ $u$ và $v$ là **trực giao**, ký hiệu $u\perp v$, nếu $u\cdot v=0$.

Chẳng hạn, $(1,1,0)\cdot(1,-1,2)=1-1+0=0$. Nếu $u\perp v$ thì khai triển cho $\lVert u+v\rVert^2=\lVert u\rVert^2+2u\cdot v+\lVert v\rVert^2=\lVert u\rVert^2+\lVert v\rVert^2$. Đây là định lý Pythagoras trong $\mathbb{R}^n$.

### Bất đẳng thức Cauchy–Schwarz

:::note Ký hiệu
Hai vạch đơn quanh một số cho giá trị tuyệt đối: $|{-3}|=|3|=3$. Hai vạch kép quanh một vectơ cho độ dài: $\lVert(3,4)\rVert=5$.

:::theorem Cauchy–Schwarz
Với mọi $u,v\in\mathbb{R}^n$, $|u\cdot v|\le\lVert u\rVert\,\lVert v\rVert$. Đẳng thức xảy ra đúng khi một vectơ là bội vô hướng của vectơ kia.

:::proof
Nếu $v=0$ thì cả hai vế bằng $0$. Giả sử $v\neq0$. Với mọi số thực $t$, $0\le\lVert u-tv\rVert^2=\lVert u\rVert^2-2t(u\cdot v)+t^2\lVert v\rVert^2$. Chọn $t=(u\cdot v)/\lVert v\rVert^2$. Vế phải trở thành $\lVert u\rVert^2-2(u\cdot v)^2/\lVert v\rVert^2+(u\cdot v)^2/\lVert v\rVert^2=\lVert u\rVert^2-(u\cdot v)^2/\lVert v\rVert^2$. Vậy $(u\cdot v)^2\le\lVert u\rVert^2\lVert v\rVert^2$. Lấy căn bậc hai. Đẳng thức buộc $\lVert u-tv\rVert=0$, tức là $u=tv$.

Cauchy–Schwarz cho biết $(u\cdot v)/(\lVert u\rVert\lVert v\rVert)$ nằm giữa $-1$ và $1$ khi $u,v\neq0$. Điều này cho phép định nghĩa **góc** $\theta\in[0,\pi]$ giữa hai vectơ khác không bởi

$$\cos\theta=\frac{u\cdot v}{\lVert u\rVert\,\lVert v\rVert}.$$

Với $u=(1,0)$ và $v=(1,1)$: $u\cdot v=1$, $\lVert u\rVert=1$, $\lVert v\rVert=\sqrt2$, nên $\cos\theta=1/\sqrt2$ và $\theta=\pi/4$. Hai vectơ khác không trực giao có $\cos\theta=0$, nên $\theta=\pi/2$.

### Cơ sở trực chuẩn và phép chiếu lên một đường thẳng

:::definition Hệ trực chuẩn
Các vectơ $q_1,\dots,q_k$ là **trực chuẩn** nếu $q_i\cdot q_j=0$ với $i\neq j$ và $\lVert q_i\rVert=1$ với mọi $i$. Một hệ trực chuẩn là cơ sở của không gian con $W$ được gọi là một **cơ sở trực chuẩn** của $W$.

Một hệ trực chuẩn là độc lập tuyến tính. Nếu $\sum_ic_iq_i=0$, lấy tích vô hướng với $q_j$: mọi số hạng với $i\neq j$ triệt tiêu và số hạng $i=j$ cho $c_j$, nên $c_j=0$. Cùng phép tính đó cho ta tọa độ: nếu $x=\sum_ic_iq_i$ thì $c_j=x\cdot q_j$. Với một cơ sở trực chuẩn, tọa độ là các tích vô hướng và không cần giải hệ phương trình nào.

:::definition Phép chiếu lên một đường thẳng
Cho $a\neq0$. **Hình chiếu** của $b$ lên đường thẳng sinh bởi $a$ là $p=\dfrac{a\cdot b}{a\cdot a}\,a$.

Ý nghĩa của công thức này là phần dư $b-p$ trực giao với $a$: $a\cdot(b-p)=a\cdot b-\frac{a\cdot b}{a\cdot a}(a\cdot a)=0$.

:::example Chiếu (3,1) lên đường thẳng đi qua (1,1)
Ở đây $a\cdot b=3+1=4$ và $a\cdot a=2$, nên $p=2(1,1)=(2,2)$. Phần dư là $b-p=(1,-1)$, và $(1,-1)\cdot(1,1)=0$.

Hình chiếu $p$ là điểm gần $b$ nhất trên đường thẳng. Với mọi điểm khác $ta$ trên đường thẳng, $b-ta=(b-p)+(p-ta)$ là tổng của hai vectơ trực giao, nên theo Pythagoras $\lVert b-ta\rVert^2=\lVert b-p\rVert^2+\lVert p-ta\rVert^2\ge\lVert b-p\rVert^2$.

### Gram–Schmidt và phép chiếu lên một không gian con

Quá trình Gram–Schmidt biến một hệ độc lập tuyến tính $a_1,\dots,a_k$ thành một hệ trực chuẩn có cùng không gian sinh. Ở mỗi bước, lấy vectơ tiếp theo trừ đi các hình chiếu của nó lên các vectơ đã dựng, rồi chia cho độ dài.

:::example Gram–Schmidt cho hai vectơ trong R^3
Lấy $a_1=(1,1,0)$ và $a_2=(1,0,1)$.
Bước 1: $\lVert a_1\rVert=\sqrt2$, nên $q_1=\frac{1}{\sqrt2}(1,1,0)$.
Bước 2: $a_2\cdot q_1=\frac{1}{\sqrt2}(1+0+0)=\frac{1}{\sqrt2}$. Trừ đi hình chiếu: $w=a_2-(a_2\cdot q_1)q_1=(1,0,1)-\frac12(1,1,0)=(\frac12,-\frac12,1)$.
Bước 3: $\lVert w\rVert^2=\frac14+\frac14+1=\frac32$. Vậy $q_2=w/\sqrt{3/2}=\frac{1}{\sqrt6}(1,-1,2)$.
Kiểm tra: $q_1\cdot q_2=\frac{1}{\sqrt{12}}(1-1+0)=0$ và $\lVert q_2\rVert^2=\frac{1+1+4}{6}=1$.

Nếu $q_1,\dots,q_k$ là một cơ sở trực chuẩn của không gian con $W$, **hình chiếu** của $b$ lên $W$ là

$$p=(b\cdot q_1)q_1+\dots+(b\cdot q_k)q_k.$$

Phần dư $b-p$ trực giao với mọi $q_j$, vì $q_j\cdot(b-p)=b\cdot q_j-b\cdot q_j=0$. Do đó nó trực giao với toàn bộ $W$, và bằng cùng lập luận Pythagoras, $p$ là điểm của $W$ gần $b$ nhất.

:::example Chiếu (1,2,3) lên mặt phẳng sinh bởi a_1 và a_2
Với $b=(1,2,3)$: $b\cdot q_1=\frac{3}{\sqrt2}$ và $b\cdot q_2=\frac{1-2+6}{\sqrt6}=\frac{5}{\sqrt6}$.
Vậy $p=\frac32(1,1,0)+\frac56(1,-1,2)=(\frac{14}{6},\frac{4}{6},\frac{10}{6})=(\frac73,\frac23,\frac53)$.
Phần dư là $b-p=(-\frac43,\frac43,\frac43)$. Kiểm tra: $(-\frac43,\frac43,\frac43)\cdot(1,1,0)=0$ và $(-\frac43,\frac43,\frac43)\cdot(1,0,1)=0$.

### Ma trận trực giao bảo toàn độ dài

:::definition Ma trận trực giao
Ma trận vuông $Q$ là **trực giao** nếu $Q^TQ=I$, tức là các cột của nó trực chuẩn.

Với $Q$ như vậy và mọi $x$, $\lVert Qx\rVert^2=(Qx)^T(Qx)=x^TQ^TQx=x^Tx=\lVert x\rVert^2$. Cùng phép tính đó cho $(Qx)\cdot(Qy)=x\cdot y$, nên góc cũng được bảo toàn. Ma trận vuông $Q$ với $Q^TQ=I$ khả nghịch và $Q^{-1}=Q^T$.

$$Q=\begin{bmatrix}3/5&-4/5\\4/5&3/5\end{bmatrix},\quad Q\begin{bmatrix}1\\2\end{bmatrix}=\begin{bmatrix}3/5-8/5\\4/5+6/5\end{bmatrix}=\begin{bmatrix}-1\\2\end{bmatrix}.$$

Cả $(1,2)$ và $(-1,2)$ đều có độ dài $\sqrt5$. Ma trận trực giao là các phép đổi tọa độ không làm sai lệch phép đo. Chuẩn Frobenius trong [Đo độ lớn của sai số](#norms) và phân tích giá trị kỳ dị ở phần sau của chặng này dựa vào điều đó.

:::check
Hình chiếu của $(3,4)$ lên đường thẳng sinh bởi $(1,0)$ có độ dài bao nhiêu?
Tính $\frac{a\cdot b}{a\cdot a}a$ với $a=(1,0)$.
$a\cdot b=3$ và $a\cdot a=1$, nên $p=(3,0)$, có độ dài $3$.
3

:::exercise
Tìm góc giữa $u=(1,1,0)$ và $v=(0,1,1)$, và chiếu $v$ lên đường thẳng sinh bởi $u$.
Tính $u\cdot v$ và cả hai độ dài.
$u\cdot v=0+1+0=1$ và $\lVert u\rVert=\lVert v\rVert=\sqrt2$, nên $\cos\theta=1/2$ và $\theta=\pi/3$. Hình chiếu là $\frac{u\cdot v}{u\cdot u}u=\frac12(1,1,0)=(\frac12,\frac12,0)$; phần dư $(-\frac12,\frac12,1)$ thỏa $(-\frac12,\frac12,1)\cdot(1,1,0)=0$.

:::exercise
Chứng minh rằng nếu $Q$ trực giao thì $\lVert QA\rVert_F=\lVert A\rVert_F$ với mọi ma trận $A$ có số hàng phù hợp.
Bình phương chuẩn Frobenius là tổng bình phương độ dài các cột.
Cột $j$ của $QA$ là $Qa_j$, trong đó $a_j$ là cột $j$ của $A$. Ma trận trực giao bảo toàn độ dài, nên $\lVert Qa_j\rVert^2=\lVert a_j\rVert^2$. Lấy tổng theo $j$ được $\lVert QA\rVert_F^2=\sum_j\lVert Qa_j\rVert^2=\sum_j\lVert a_j\rVert^2=\lVert A\rVert_F^2$. Lấy căn bậc hai.

### Tóm tắt

- Tích vô hướng $u\cdot v=\sum_iu_iv_i$ định nghĩa độ dài $\lVert u\rVert=\sqrt{u\cdot u}$ và tính trực giao $u\cdot v=0$.
- Cauchy–Schwarz, $|u\cdot v|\le\lVert u\rVert\lVert v\rVert$, làm cho công thức góc có nghĩa.
- Trong một cơ sở trực chuẩn, tọa độ là các tích vô hướng; phép chiếu lên một không gian con là $\sum_j(b\cdot q_j)q_j$ và cho điểm gần nhất.
- Gram–Schmidt tạo ra một cơ sở trực chuẩn có cùng không gian sinh với một hệ độc lập tuyến tính.
- Ma trận trực giao thỏa $Q^TQ=I$ và bảo toàn độ dài và góc.

Bài giảng tiếp theo, về đo độ lớn của sai số, dùng cơ sở trực chuẩn để tính chuẩn Frobenius của một ma trận trong bất kỳ hệ tọa độ vuông góc nào.

## Đo độ lớn của sai số | norms | Measuring an error | Established

Một ma trận sai số chứa nhiều số. Để diễn đạt mệnh đề “toàn bộ sai số này nhỏ”, cần chọn một quy tắc gộp độ lớn của chúng. Ta cần một quy tắc dùng được trong mọi số chiều.

### Từ Pythagoras đến mảng số

:::note Ký hiệu
$\sum_{i,j}$ cộng trên mọi cặp $(i,j)$, ở đây là trên mọi phần tử của ma trận. $\prod_{j=1}^{s}c_j$ là tích $c_1c_2\cdots c_s$, giống như $\sum$ được dùng cho tổng.

Độ dài Euclid của $(3,4)$ là $\sqrt{3^2+4^2}=5$. **Chuẩn Frobenius** coi mọi phần tử của ma trận như một vectơ dài duy nhất.

$$\Vert L\Vert_F=\sqrt{\sum_{i,j}|L_{ij}|^2}.$$

Ma trận đơn vị $I_d$ có đúng $d$ số một, nên chuẩn của nó là $\sqrt{d}$. Một phần tử đường chéo sai với độ lớn một có sai số tuyệt đối bằng một và sai số tương đối $1/\sqrt{d}$. Sai một đơn vị ở mọi phần tử đường chéo cho sai số tương đối bằng một. Luôn để ý đến kích thước tham chiếu.

### Xoay các hướng đo

Một cơ sở trực chuẩn gồm các vectơ đơn vị vuông góc với nhau. Với cơ sở chính tắc, $Le_j$ chọn ra cột $j$, nên tổng bình phương độ dài các đầu ra đếm mỗi bình phương phần tử đúng một lần. Điều này đúng với mọi cơ sở trực chuẩn $u_j$ của không gian đầu vào thực.

$$\sum_j\Vert Lu_j\Vert^2=\Vert L\Vert_F^2.$$

Thật vậy, cố định một hàng của $L$. Các tích vô hướng của nó với các vectơ cơ sở là tọa độ của nó trong cơ sở đó. Theo Pythagoras, tổng bình phương của chúng là bình phương độ dài hàng. Lấy tổng theo mọi hàng.

### Chặn thể tích bằng độ dài

Với ma trận vuông có $s$ cột độ dài $c_j$, thể tích bằng đáy nhân với các chiều cao vuông góc kế tiếp. Mỗi chiều cao không vượt quá độ dài cột tương ứng. Điều này cho bất đẳng thức Hadamard. Bất đẳng thức trung bình cộng–trung bình nhân áp dụng cho $c_j^2$ cho một cận thứ hai.

$$|\det M|\le\prod_{j=1}^s c_j\le\left(\frac{\Vert M\Vert_F}{\sqrt{s}}\right)^s.$$

:::check
Một ma trận đơn vị $100\times100$ mất một số một trên đường chéo. Sai số Frobenius tương đối bằng bao nhiêu, viết dưới dạng thập phân?
Chia chuẩn của sai số cho chuẩn ban đầu.
Tỉ số là $1/\sqrt{100}=0.1$.
0.1

:::exercise
Giả sử $L$ tác động như ánh xạ đồng nhất trên một không gian con số chiều bốn. Hãy cho một cận dưới của chuẩn Frobenius của nó.
Chọn một cơ sở trực chuẩn bắt đầu bằng bốn vectơ thuộc không gian con đó.
Mỗi đầu ra trong số đó đóng góp một vào bình phương chuẩn. Các đóng góp còn lại không âm. Vậy bình phương chuẩn ít nhất là bốn và chuẩn ít nhất là hai.

## Số phức | complex | Complex numbers | Established

Đa thức $x^2+1$ không có nghiệm thực, vì $x^2\ge0$. Số phức thêm vào một số mới thỏa mãn phương trình này, và khi đó mọi đa thức khác hằng đều có nghiệm. Khóa học dùng số phức cho [giá trị riêng](#eigen), cho các phép nhúng của một [trường số](#trace), và cho các [điểm phổ](#spectral) ở chặng 10.

### Một số mới

:::definition Số phức
Một **số phức** (complex number) là một biểu thức $z=a+bi$ với $a,b$ thực, trong đó $i^2=-1$. Số $a=\operatorname{Re}z$ là **phần thực** và $b=\operatorname{Im}z$ là **phần ảo**. Tập các số phức được ký hiệu là $\mathbb{C}$.

Cộng và nhân như bình thường, rồi thay $i^2$ bằng $-1$:

$$(a+bi)+(c+di)=(a+c)+(b+d)i,\qquad(a+bi)(c+di)=(ac-bd)+(ad+bc)i.$$

Chẳng hạn $(2+3i)(1-i)=2-2i+3i+3=5+i$.

### Cùng các số đó dưới dạng ma trận

Giả thiết có một số $i$ như vậy có mâu thuẫn không? Các ma trận thực $2\times2$ cho một phép dựng trực tiếp. Biểu diễn $a+bi$ bằng

$$M(a+bi)=\begin{bmatrix}a&-b\\b&a\end{bmatrix}.$$

Tổng của hai ma trận như vậy biểu diễn tổng của hai số, và nhân chúng với nhau cho

$$\begin{bmatrix}a&-b\\b&a\end{bmatrix}\begin{bmatrix}c&-d\\d&c\end{bmatrix}=\begin{bmatrix}ac-bd&-(ad+bc)\\ad+bc&ac-bd\end{bmatrix},$$

ma trận biểu diễn tích. Số $i$ trở thành phép quay một góc vuông, và hai góc vuông cho $-I_2$. Vậy mọi quy tắc tính với ma trận đều đúng cho số phức, và ở đây phép nhân còn giao hoán.

### Độ lớn và phép chia

:::definition Liên hợp và môđun
**Liên hợp** (conjugate) của $z=a+bi$ là $\bar z=a-bi$. **Môđun** (modulus), hay giá trị tuyệt đối, là $|z|=\sqrt{a^2+b^2}$, độ dài của mũi tên $(a,b)$.

Nhân ra ta được $z\bar z=a^2+b^2=|z|^2$. Đây cũng là $\det M(z)$, nên [công thức định thức của tích](#determinants) cho

$$|zw|=|z|\,|w|.$$

Với $z\ne0$, nghịch đảo là $1/z=\bar z/|z|^2$. Vậy $\mathbb{C}$ là một [trường](#fields). Để chia, nhân tử và mẫu với liên hợp của mẫu:

$$\frac{5}{2+i}=\frac{5(2-i)}{(2+i)(2-i)}=\frac{5(2-i)}{5}=2-i.$$

### Góc

Viết một số $z$ khác không theo độ dài $r=|z|$ và góc $\theta$ tính từ trục thực dương: $z=r(\cos\theta+i\sin\theta)$.

:::note Ký hiệu
$e^{i\theta}$ chỉ $\cos\theta+i\sin\theta$, điểm ở góc $\theta$ trên đường tròn bán kính $1$.

Ma trận $M(e^{i\theta})$ là phép quay góc $\theta$. Hai phép quay liên tiếp cộng góc với nhau, nên $e^{i\theta}e^{i\eta}=e^{i(\theta+\eta)}$. Vì vậy nhân hai số phức là **nhân độ dài và cộng góc**.

:::example Một lũy thừa bậc tám
Số $1+i$ có độ dài $\sqrt2$ và góc $45^\circ$. Lũy thừa bậc tám của nó có độ dài $(\sqrt2)^8=16$ và góc $360^\circ$. Vậy $(1+i)^8=16$.

### Mọi đa thức khác hằng đều có nghiệm

:::theorem Định lý cơ bản của đại số
Mọi đa thức bậc $d\ge1$ với hệ số phức là tích của $d$ nhân tử bậc nhất:
$$c\,(x-z_1)(x-z_2)\cdots(x-z_d),\qquad c\ne0,\quad z_1,\dots,z_d\in\mathbb{C}.$$

Ta dẫn định lý này mà không chứng minh. Nó nói rằng đa thức có đúng $d$ nghiệm khi tính cả nghiệm lặp.

:::example Ba căn bậc ba của hai
Đặt $\omega=e^{2\pi i/3}=-\tfrac12+\tfrac{\sqrt3}2i$, phép quay một phần ba vòng, nên $\omega^3=1$. Phương trình $x^3=2$ có ba nghiệm $\sqrt[3]2$, $\omega\sqrt[3]2$ và $\omega^2\sqrt[3]2$. Chỉ nghiệm thứ nhất là số thực. Hai nghiệm còn lại là liên hợp của nhau.

:::theorem Nghiệm của đa thức thực
Nếu một đa thức có hệ số thực và $z$ là một nghiệm thì $\bar z$ cũng là nghiệm.

:::proof
Phép liên hợp bảo toàn tổng và tích, và giữ nguyên các số thực. Vì vậy lấy liên hợp phương trình $p(z)=0$ ta được $p(\bar z)=0$.

Hai định lý này giải thích các phép nhúng của trường số ở chặng 9. Một số như $\sqrt[3]2$ có thể được gửi tới bất kỳ nghiệm nào của đa thức của nó, và các lựa chọn không thực đi thành từng cặp liên hợp.

### Vectơ và ma trận trên số phức

Phép khử, hạng và định thức chỉ dùng các phép toán của trường, nên chúng dùng được trên $\mathbb{C}$ mà không cần thay đổi. Độ dài cần một điều chỉnh. Với $v=(1,i)$, tổng các bình phương là $1+i^2=0$, mặc dù $v\neq0$. Thay vào đó, ta dùng bình phương môđun.

:::definition Tích vô hướng phức và chuyển vị liên hợp
$$\langle u,v\rangle=\sum_j\overline{u_j}\,v_j,\qquad\Vert v\Vert^2=\langle v,v\rangle=\sum_j|v_j|^2.$$
**Chuyển vị liên hợp** (conjugate transpose) $A^*$ là chuyển vị của $A$ với mọi phần tử được lấy liên hợp. Chuẩn Frobenius là $\Vert A\Vert_F^2=\sum_{i,j}|a_{ij}|^2$.

Với vectơ và ma trận thực, đây chính là các định nghĩa về [tính trực giao](#orthogonal) và [chuẩn](#norms). Phiên bản phức của ma trận [đối xứng](#eigen) và ma trận [trực giao](#orthogonal) là các ma trận thỏa mãn $A^*=A$, gọi là **Hermite**, và các ma trận thỏa mãn $A^*A=I$, gọi là **unita**.

:::check
Tính $|3+4i|$.
Dùng độ dài của mũi tên $(3,4)$.
Môđun bằng $\sqrt{9+16}=5$.
5

:::check
Bình phương độ dài của vectơ $(1+i,2)$ là bao nhiêu?
Cộng bình phương môđun của các phần tử.
$|1+i|^2=2$ và $|2|^2=4$, nên tổng bằng $6$.
6

:::exercise
Chứng minh rằng tích của hai tổng hai bình phương số nguyên cũng là một tổng hai bình phương số nguyên. Áp dụng công thức của bạn cho $5=1^2+2^2$ và $13=2^2+3^2$.
Viết mỗi tổng dưới dạng $|z|^2$ với một số phức có phần thực và phần ảo nguyên.
$(a^2+b^2)(c^2+d^2)=|(a+bi)(c+di)|^2=(ac-bd)^2+(ad+bc)^2$. Với $1+2i$ và $2+3i$, tích là $-4+7i$, nên $65=4^2+7^2$.

:::exercise
Tìm mọi số phức thỏa mãn $z^4=1$ và kiểm tra rằng tổng của chúng bằng $0$.
Độ dài phải bằng $1$, và bốn lần góc phải là một số nguyên vòng.
Các góc là $0^\circ,90^\circ,180^\circ,270^\circ$, cho $1,i,-1,-i$. Tổng bằng $0$. Điều này cũng suy ra từ phân tích $x^4-1=(x-1)(x-i)(x+1)(x+i)$, vì hệ số của $x^3$ bằng trừ tổng các nghiệm.

### Tóm tắt

- $\mathbb{C}$ gồm các số $a+bi$ với $i^2=-1$; dưới dạng ma trận, chúng là các phép quay kèm co giãn của mặt phẳng.
- $z\bar z=|z|^2$, và phép nhân nhân độ dài, cộng góc.
- Một đa thức bậc $d$ có $d$ nghiệm phức, tính cả nghiệm lặp. Các nghiệm không thực của đa thức thực đi thành cặp liên hợp.
- Độ dài của vectơ phức dùng bình phương môđun, và $A^*$ thay cho $A^T$.

Bài tiếp theo, về giá trị riêng, tìm những hướng mà ma trận chỉ kéo giãn. Một số ma trận thực chỉ có những hướng như vậy trên $\mathbb{C}$.

## Giá trị riêng và chéo hóa | eigen | Eigenvalues and diagonalization | Established

Bài giảng này định nghĩa giá trị riêng và vectơ riêng của một ma trận vuông và chỉ ra khi nào một ma trận viết được dưới dạng $A=PDP^{-1}$ với $D$ chéo. Bài dùng hạt nhân trong [Hạng và hạt nhân](#rank), định thức trong [Định thức và định thức con](#minors), và cơ sở trực chuẩn trong [Tích vô hướng, tính trực giao và phép chiếu](#orthogonal). Định lý phổ ở cuối bài là công cụ để xây dựng phân tích giá trị kỳ dị trong bài giảng sau.

### Giá trị riêng và vectơ riêng

:::definition Giá trị riêng và vectơ riêng
Cho $A$ là ma trận cỡ $n\times n$. Số $\lambda$ là một **giá trị riêng** của $A$ nếu tồn tại vectơ khác không $v$ với $Av=\lambda v$. Một $v$ như vậy là một **vectơ riêng** ứng với $\lambda$. Tập mọi $v$ với $Av=\lambda v$, kể cả $0$, là **không gian riêng** của $\lambda$.

Trên một vectơ riêng, $A$ tác động như phép nhân với một số duy nhất $\lambda$. Không gian riêng của $\lambda$ là hạt nhân của $A-\lambda I$, vì $Av=\lambda v$ tương đương với $(A-\lambda I)v=0$. Vậy nó là một không gian con.

Với ma trận chéo, các vectơ riêng hiện ra ngay. Với $D=\begin{bmatrix}5&0\\0&2\end{bmatrix}$ ta có $De_1=5e_1$ và $De_2=2e_2$, nên $5$ và $2$ là các giá trị riêng với vectơ riêng $e_1$ và $e_2$.

### Đa thức đặc trưng

$\lambda$ là giá trị riêng đúng khi $A-\lambda I$ có một vectơ khác không trong hạt nhân, tức là khi $A-\lambda I$ không khả nghịch. Một ma trận vuông không khả nghịch đúng khi định thức của nó bằng $0$.

:::definition Đa thức đặc trưng
**Đa thức đặc trưng** của ma trận $A$ cỡ $n\times n$ là $p_A(\lambda)=\det(A-\lambda I)$. Các nghiệm của nó là các giá trị riêng của $A$.

Với ma trận $2\times2$ dạng $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$,

$$\det(A-\lambda I)=(a-\lambda)(d-\lambda)-bc=\lambda^2-(a+d)\lambda+(ad-bc).$$

Hệ số $a+d$ là **vết** của $A$ và số hạng tự do là $\det A$. Một ma trận thực có thể có nghiệm phức: phép quay $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ có $p(\lambda)=\lambda^2+1$, không có nghiệm thực. Trên [số phức](#complex), các nghiệm của nó là $i$ và $-i$, và mọi ma trận vuông đều có giá trị riêng. Trong bài giảng này mọi ví dụ đều có giá trị riêng thực.

:::example Một ma trận 2×2
Cho $A=\begin{bmatrix}4&1\\2&3\end{bmatrix}$. Vết bằng $7$ và định thức bằng $4\cdot3-1\cdot2=10$, nên $p_A(\lambda)=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$. Các giá trị riêng là $5$ và $2$.
Với $\lambda=5$: $A-5I=\begin{bmatrix}-1&1\\2&-2\end{bmatrix}$. Hàng thứ nhất cho $-x+y=0$, nên $v_1=(1,1)$. Kiểm tra: $A(1,1)=(4+1,2+3)=(5,5)=5(1,1)$.
Với $\lambda=2$: $A-2I=\begin{bmatrix}2&1\\2&1\end{bmatrix}$. Hàng thứ nhất cho $2x+y=0$, nên $v_2=(1,-2)$. Kiểm tra: $A(1,-2)=(4-2,2-6)=(2,-4)=2(1,-2)$.

### Chéo hóa và lũy thừa

:::definition Chéo hóa được
Ma trận $A$ cỡ $n\times n$ là **chéo hóa được** nếu $A=PDP^{-1}$ với một ma trận khả nghịch $P$ và một ma trận chéo $D$.

:::note Ký hiệu
$\operatorname{diag}(\lambda_1,\dots,\lambda_n)$ là ma trận $n\times n$ có $\lambda_1,\dots,\lambda_n$ trên đường chéo theo đúng thứ tự đó, và số không ở mọi chỗ khác.

Chéo hóa được tương đương với việc có một cơ sở gồm các vectơ riêng. Nếu $v_1,\dots,v_n$ là một cơ sở gồm các vectơ riêng với $Av_i=\lambda_iv_i$, đặt $P$ có các cột $v_i$ và $D=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$. Cột $i$ của $AP$ là $Av_i=\lambda_iv_i$, chính là cột $i$ của $PD$. Vậy $AP=PD$, và $A=PDP^{-1}$ vì các cột của $P$ tạo thành một cơ sở. Ngược lại, $A=PDP^{-1}$ cho $AP=PD$, nên các cột của $P$ là vectơ riêng.

Với ví dụ trên, đặt các vectơ riêng vào các cột của $P$:

$$P=\begin{bmatrix}1&1\\1&-2\end{bmatrix},\quad D=\begin{bmatrix}5&0\\0&2\end{bmatrix},\quad P^{-1}=\frac13\begin{bmatrix}2&1\\1&-1\end{bmatrix}.$$

Ở đây $\det P=-2-1=-3$, và $P^{-1}=\frac{1}{-3}\begin{bmatrix}-2&-1\\-1&1\end{bmatrix}$, bằng ma trận đã viết. Kiểm tra: $PD=\begin{bmatrix}5&2\\5&-4\end{bmatrix}$ và $PDP^{-1}=\frac13\begin{bmatrix}10+2&5-2\\10-4&5+4\end{bmatrix}=\frac13\begin{bmatrix}12&3\\6&9\end{bmatrix}=\begin{bmatrix}4&1\\2&3\end{bmatrix}$.

Ứng dụng chính là tính lũy thừa. Trong $A^k=(PDP^{-1})(PDP^{-1})\cdots(PDP^{-1})$ mỗi tích $P^{-1}P$ ở giữa triệt tiêu, nên $A^k=PD^kP^{-1}$, và $D^k$ là ma trận chéo với các phần tử $\lambda_i^k$. Với ví dụ trên,

$$A^k=\frac13\begin{bmatrix}2\cdot5^k+2^k&5^k-2^k\\2\cdot5^k-2\cdot2^k&5^k+2\cdot2^k\end{bmatrix}.$$

Kiểm tra tại $k=2$: công thức cho $\frac13\begin{bmatrix}54&21\\42&33\end{bmatrix}=\begin{bmatrix}18&7\\14&11\end{bmatrix}$, và nhân trực tiếp cho $A^2=\begin{bmatrix}16+2&4+3\\8+6&2+9\end{bmatrix}=\begin{bmatrix}18&7\\14&11\end{bmatrix}$.

:::warning Một ma trận không chéo hóa được
Cho $J=\begin{bmatrix}1&1\\0&1\end{bmatrix}$. Khi đó $p_J(\lambda)=(1-\lambda)^2$, nên giá trị riêng duy nhất là $1$. Không gian riêng là hạt nhân của $J-I=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, tức là đường thẳng sinh bởi $(1,0)$. Một đường thẳng không thể chứa một cơ sở của $\mathbb{R}^2$, nên $J$ không chéo hóa được. (Nếu chéo hóa được thì $D$ phải là $I$ và khi đó $J=PIP^{-1}=I$, vô lý.)

Các vectơ riêng ứng với các giá trị riêng phân biệt là độc lập tuyến tính, nên một ma trận $n\times n$ có $n$ giá trị riêng phân biệt luôn chéo hóa được. Ma trận $J$ cho thấy một giá trị riêng lặp có thể làm điều này thất bại.

### Ma trận đối xứng: định lý phổ

Ma trận $S$ là **đối xứng** nếu $S^T=S$. Ma trận đối xứng luôn chéo hóa được, và chéo hóa được với một cơ sở trực chuẩn.

:::theorem Định lý phổ
Cho $S$ là ma trận đối xứng thực cỡ $n\times n$. Khi đó mọi giá trị riêng của $S$ đều thực, và tồn tại một ma trận trực giao $Q$ (tức là $Q^TQ=I$) và một ma trận chéo thực $\Lambda$ với $S=Q\Lambda Q^T$. Các cột của $Q$ là các vectơ riêng trực chuẩn của $S$.

Ta phát biểu định lý này mà không chứng minh đầy đủ; xem G. Strang, *Introduction to Linear Algebra*, chương về ma trận đối xứng, hoặc S. Axler, *Linear Algebra Done Right*, chương 7. Có một bước ngắn: các vectơ riêng ứng với các giá trị riêng khác nhau thì trực giao. Nếu $Su=\lambda u$ và $Sv=\mu v$ với $\lambda\neq\mu$, thì $\lambda(u\cdot v)=(Su)\cdot v=u^TS^Tv=u^TSv=\mu(u\cdot v)$, nên $(\lambda-\mu)(u\cdot v)=0$ và $u\cdot v=0$.

:::example Một ma trận đối xứng 2×2
Cho $S=\begin{bmatrix}2&1\\1&2\end{bmatrix}$. Khi đó $p_S(\lambda)=\lambda^2-4\lambda+3=(\lambda-3)(\lambda-1)$. Với $\lambda=3$ vectơ riêng là $(1,1)$; với $\lambda=1$ là $(1,-1)$. Hai vectơ này trực giao. Chia cho $\sqrt2$ để được các vectơ đơn vị.

$$S=\underbrace{\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{Q}\begin{bmatrix}3&0\\0&1\end{bmatrix}\underbrace{\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{Q^T}.$$

Kiểm tra: $Q\Lambda=\frac{1}{\sqrt2}\begin{bmatrix}3&1\\3&-1\end{bmatrix}$, và nhân với $Q^T$ cho $\frac12\begin{bmatrix}3+1&3-1\\3-1&3+1\end{bmatrix}=\begin{bmatrix}2&1\\1&2\end{bmatrix}$. Tương đương, $S=3q_1q_1^T+1\cdot q_2q_2^T$, một tổng các ma trận hạng một như trong [Ma trận hạng một và tích ngoài](#rankone).

:::check
Giá trị riêng lớn hơn của $\begin{bmatrix}3&1\\0&2\end{bmatrix}$ là bao nhiêu?
Với ma trận tam giác, $\det(A-\lambda I)$ là tích các phần tử đường chéo của $A-\lambda I$.
$p(\lambda)=(3-\lambda)(2-\lambda)$, nên các giá trị riêng là $3$ và $2$. Giá trị lớn hơn là $3$.
3

:::exercise
Chéo hóa $A=\begin{bmatrix}1&2\\2&1\end{bmatrix}$ bằng một ma trận trực giao $Q$, và dùng nó để tìm $A^3$.
Vết bằng $2$ và định thức bằng $-3$.
$p(\lambda)=\lambda^2-2\lambda-3=(\lambda-3)(\lambda+1)$. Vectơ riêng: $(1,1)$ ứng với $3$ và $(1,-1)$ ứng với $-1$. Với $Q=\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}$, $A=Q\operatorname{diag}(3,-1)Q^T$. Khi đó $A^3=Q\operatorname{diag}(27,-1)Q^T=\frac12\begin{bmatrix}27-1&27+1\\27+1&27-1\end{bmatrix}=\begin{bmatrix}13&14\\14&13\end{bmatrix}$. Kiểm tra: $A^2=\begin{bmatrix}5&4\\4&5\end{bmatrix}$ và $A^2A=\begin{bmatrix}5+8&10+4\\4+10&8+5\end{bmatrix}=\begin{bmatrix}13&14\\14&13\end{bmatrix}$.

:::exercise
Chứng minh rằng $\begin{bmatrix}2&1\\0&2\end{bmatrix}$ không chéo hóa được.
Tìm mọi giá trị riêng và số chiều của từng không gian riêng.
$p(\lambda)=(2-\lambda)^2$, nên giá trị riêng duy nhất là $2$. Không gian riêng là hạt nhân của $\begin{bmatrix}0&1\\0&0\end{bmatrix}$, tức là đường thẳng sinh bởi $(1,0)$. Không có cơ sở nào của $\mathbb{R}^2$ gồm toàn vectơ riêng, nên ma trận không chéo hóa được.

### Tóm tắt

- $\lambda$ là giá trị riêng của $A$ khi $Av=\lambda v$ với một $v\neq0$ nào đó; không gian riêng là $\ker(A-\lambda I)$.
- Các giá trị riêng là nghiệm của $\det(A-\lambda I)$; với ma trận $2\times2$ đa thức này là $\lambda^2-(\text{vết})\lambda+\det$.
- $A=PDP^{-1}$ đúng khi các cột của $P$ tạo thành một cơ sở gồm các vectơ riêng; khi đó $A^k=PD^kP^{-1}$.
- $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ có một giá trị riêng và một không gian riêng một chiều, nên nó không chéo hóa được.
- Một ma trận đối xứng thực bằng $Q\Lambda Q^T$ với $Q$ trực giao và $\Lambda$ chéo thực.

Bài giảng tiếp theo, về phân tích giá trị kỳ dị, áp dụng định lý phổ cho ma trận đối xứng $A^TA$.

## Phân tích giá trị kỳ dị | svd | The singular value decomposition | Established

Bài giảng này định nghĩa phân tích giá trị kỳ dị (SVD) $A=U\Sigma V^T$ của một ma trận thực bất kỳ. Nó nhận được bằng cách áp dụng định lý phổ trong [Giá trị riêng và chéo hóa](#eigen) cho ma trận đối xứng $A^TA$. SVD viết $A$ thành tổng các ma trận hạng một, như trong [Ma trận hạng một và tích ngoài](#rankone), sắp theo độ lớn, và nó tính được chuẩn Frobenius trong [Đo độ lớn của sai số](#norms).

### Định nghĩa

:::definition Phân tích giá trị kỳ dị
Cho $A$ là ma trận thực cỡ $m\times n$. Một **phân tích giá trị kỳ dị** của $A$ là một phân tích $A=U\Sigma V^T$ trong đó $U$ là ma trận trực giao cỡ $m\times m$, $V$ là ma trận trực giao cỡ $n\times n$, và $\Sigma$ là ma trận cỡ $m\times n$ mà các phần tử khác không duy nhất là $\Sigma_{ii}=\sigma_i$ với $\sigma_1\ge\sigma_2\ge\dots\ge0$. Các số $\sigma_i$ là các **giá trị kỳ dị** của $A$. Các cột $u_i$ của $U$ và $v_i$ của $V$ là các **vectơ kỳ dị** trái và phải.

Mọi ma trận thực đều có SVD. Các giá trị kỳ dị được xác định duy nhất bởi $A$; các vectơ kỳ dị thì không (chẳng hạn, có thể thay đồng thời $u_i$ và $v_i$ bởi $-u_i$ và $-v_i$).

Viết lại $A=U\Sigma V^T$ thành $AV=U\Sigma$ và so sánh cột $i$ ở hai vế:

$$Av_i=\sigma_iu_i.$$

Vậy $A$ biến cơ sở trực chuẩn $v_1,\dots,v_n$ của không gian đầu vào thành các vectơ vuông góc $\sigma_iu_i$ có độ dài $\sigma_i$. Mọi ma trận đều trở thành chéo khi ta chọn các cơ sở trực chuẩn thích hợp ở phía đầu vào và phía đầu ra. Khác với $A=PDP^{-1}$, SVD tồn tại với mọi ma trận, vuông hay không, và dùng hai ma trận trực giao khác nhau.

### Giá trị kỳ dị đến từ đâu

Ma trận $A^TA$ có cỡ $n\times n$ và đối xứng, vì $(A^TA)^T=A^TA$. Các giá trị riêng của nó không âm: nếu $A^TAv=\lambda v$ với $\lVert v\rVert=1$ thì $\lambda=v^TA^TAv=\lVert Av\rVert^2\ge0$.

:::theorem Xây dựng SVD
Cho $A^TA=V\Lambda V^T$ là một phân tích phổ với các giá trị riêng $\lambda_1\ge\dots\ge\lambda_n\ge0$ và các vectơ riêng trực chuẩn $v_i$. Đặt $\sigma_i=\sqrt{\lambda_i}$. Với mỗi $i$ có $\sigma_i>0$, đặt $u_i=Av_i/\sigma_i$. Khi đó các $u_i$ này trực chuẩn và $Av_i=\sigma_iu_i$. Bổ sung chúng thành một cơ sở trực chuẩn của $\mathbb{R}^m$ ta được $U$, và $A=U\Sigma V^T$.

:::proof
Với $\sigma_i,\sigma_j>0$: $u_i\cdot u_j=\frac{(Av_i)^T(Av_j)}{\sigma_i\sigma_j}=\frac{v_i^TA^TAv_j}{\sigma_i\sigma_j}=\frac{\lambda_j\,v_i\cdot v_j}{\sigma_i\sigma_j}$. Biểu thức này bằng $0$ khi $i\neq j$ và bằng $\lambda_i/\sigma_i^2=1$ khi $i=j$. Nếu $\sigma_i=0$ thì $\lVert Av_i\rVert^2=\lambda_i=0$, nên $Av_i=0=\sigma_iu_i$ với mọi cách chọn $u_i$. Vậy $AV=U\Sigma$ theo từng cột, và nhân bên phải với $V^T$ cho $A=U\Sigma V^T$.

Vậy **các giá trị kỳ dị của $A$ là căn bậc hai của các giá trị riêng của $A^TA$**.

### Một ví dụ chi tiết cỡ 2×2

Cho

$$A=\begin{bmatrix}3&0\\4&5\end{bmatrix}.$$

**Bước 1: lập $A^TA$.** $A^T=\begin{bmatrix}3&4\\0&5\end{bmatrix}$, nên

$$A^TA=\begin{bmatrix}3\cdot3+4\cdot4&3\cdot0+4\cdot5\\0\cdot3+5\cdot4&0\cdot0+5\cdot5\end{bmatrix}=\begin{bmatrix}25&20\\20&25\end{bmatrix}.$$

**Bước 2: giá trị riêng.** Vết bằng $50$, định thức bằng $625-400=225$, nên $p(\lambda)=\lambda^2-50\lambda+225=(\lambda-45)(\lambda-5)$. Do đó $\sigma_1=\sqrt{45}=3\sqrt5$ và $\sigma_2=\sqrt5$.

**Bước 3: vectơ kỳ dị phải.** Với $\lambda=45$: $A^TA-45I=\begin{bmatrix}-20&20\\20&-20\end{bmatrix}$, nên $v_1=\frac{1}{\sqrt2}(1,1)$. Với $\lambda=5$: $A^TA-5I=\begin{bmatrix}20&20\\20&20\end{bmatrix}$, nên $v_2=\frac{1}{\sqrt2}(1,-1)$.

**Bước 4: vectơ kỳ dị trái.** $Av_1=\frac{1}{\sqrt2}(3,9)$, nên $u_1=\frac{1}{3\sqrt5}\cdot\frac{1}{\sqrt2}(3,9)=\frac{1}{\sqrt{10}}(1,3)$. $Av_2=\frac{1}{\sqrt2}(3,-1)$, nên $u_2=\frac{1}{\sqrt5}\cdot\frac{1}{\sqrt2}(3,-1)=\frac{1}{\sqrt{10}}(3,-1)$. Kiểm tra: $u_1\cdot u_2=\frac{3-3}{10}=0$ và $\lVert u_1\rVert^2=\frac{1+9}{10}=1$.

$$A=\underbrace{\frac{1}{\sqrt{10}}\begin{bmatrix}1&3\\3&-1\end{bmatrix}}_{U}\underbrace{\begin{bmatrix}3\sqrt5&0\\0&\sqrt5\end{bmatrix}}_{\Sigma}\underbrace{\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{V^T}.$$

Hai phép kiểm tra tính nhất quán: $\sigma_1\sigma_2=3\sqrt5\cdot\sqrt5=15=|\det A|$, và $\sigma_1^2+\sigma_2^2=45+5=50=9+0+16+25$, tổng bình phương các phần tử.

### Hạng, các số hạng hạng một và chuẩn Frobenius

Nhân $U\Sigma V^T$ theo kiểu cột nhân hàng, như trong [Phân tích hạng A = CR](#factor), ta được

$$A=\sigma_1u_1v_1^T+\sigma_2u_2v_2^T+\dots+\sigma_ru_rv_r^T,$$

trong đó $r$ là số giá trị kỳ dị khác không. Với ví dụ trên, $\sigma_1u_1v_1^T=3\sqrt5\cdot\frac{1}{\sqrt{20}}\begin{bmatrix}1&1\\3&3\end{bmatrix}=\frac32\begin{bmatrix}1&1\\3&3\end{bmatrix}$ và $\sigma_2u_2v_2^T=\sqrt5\cdot\frac{1}{\sqrt{20}}\begin{bmatrix}3&-3\\-1&1\end{bmatrix}=\frac12\begin{bmatrix}3&-3\\-1&1\end{bmatrix}$. Tổng của chúng là $\begin{bmatrix}1.5+1.5&1.5-1.5\\4.5-0.5&4.5+0.5\end{bmatrix}=\begin{bmatrix}3&0\\4&5\end{bmatrix}$.

:::theorem Hạng từ các giá trị kỳ dị
Hạng của $A$ bằng số giá trị kỳ dị khác không.

:::proof
$U$ và $V^T$ khả nghịch, và nhân với một ma trận khả nghịch ở bất kỳ phía nào cũng không làm đổi hạng. Vậy $\operatorname{rank}A=\operatorname{rank}\Sigma$. Các cột khác không của $\Sigma$ là $\sigma_ie_i$ với $\sigma_i>0$, chúng độc lập tuyến tính; số lượng của chúng là hạng.

:::theorem Chuẩn Frobenius
$\lVert A\rVert_F^2=\sigma_1^2+\sigma_2^2+\dots+\sigma_r^2$.

:::proof
Nhân bên trái với một ma trận trực giao bảo toàn độ dài của mọi cột, do đó bảo toàn chuẩn Frobenius. Phép chuyển vị không làm đổi chuẩn Frobenius, nên nhân bên phải với một ma trận trực giao cũng bảo toàn nó. Do đó $\lVert A\rVert_F=\lVert U^TAV\rVert_F=\lVert\Sigma\rVert_F$, và $\lVert\Sigma\rVert_F^2=\sum_i\sigma_i^2$.

:::note Ký hiệu
$\max_{\lVert x\rVert=1}f(x)$ là giá trị lớn nhất của $f(x)$ trong số mọi $x$ thỏa mãn điều kiện viết bên dưới, ở đây là mọi vectơ có độ dài $1$.

Giá trị kỳ dị lớn nhất có một ý nghĩa riêng: $\sigma_1=\max_{\lVert x\rVert=1}\lVert Ax\rVert$, hệ số giãn lớn nhất của $A$. Trong ví dụ, $\sigma_1=3\sqrt5\approx6.708$ đạt được tại $x=v_1$.

### Tính một SVD

Trong thực tế SVD được tính bằng phương pháp số. Đoạn mã dưới đây cần NumPy, thư viện không thuộc thư viện chuẩn của Python. Dấu của các vectơ kỳ dị tính được có thể khác với dấu của ta; các giá trị kỳ dị thì không.

```python
# Cần NumPy (pip install numpy).
import numpy as np

A = np.array([[3.0, 0.0], [4.0, 5.0]])
U, s, Vt = np.linalg.svd(A)
print(np.round(s, 4))                        # [6.7082 2.2361]
print(np.round(s**2, 6))                     # [45.  5.]
print(np.allclose(U @ np.diag(s) @ Vt, A))   # True
```

:::check
Giá trị kỳ dị lớn hơn của $\begin{bmatrix}0&2\\-3&0\end{bmatrix}$ là bao nhiêu?
Tính $A^TA$; ở đây nó là ma trận chéo.
$A^TA=\begin{bmatrix}9&0\\0&4\end{bmatrix}$, nên các giá trị kỳ dị là $\sqrt9=3$ và $\sqrt4=2$. Giá trị lớn hơn là $3$.
3

:::exercise
Tìm các giá trị kỳ dị của $A=\begin{bmatrix}1&1\\1&1\end{bmatrix}$ và viết $A$ dưới dạng $\sigma_1u_1v_1^T$.
$A^TA=2A$; dùng các vectơ riêng $(1,1)$ và $(1,-1)$.
$A^TA=\begin{bmatrix}2&2\\2&2\end{bmatrix}$ có các giá trị riêng $4$ (vectơ riêng $(1,1)$) và $0$ (vectơ riêng $(1,-1)$). Vậy $\sigma_1=2$, $\sigma_2=0$, và hạng bằng $1$. Với $v_1=\frac{1}{\sqrt2}(1,1)$, $Av_1=\frac{1}{\sqrt2}(2,2)$, nên $u_1=\frac{1}{\sqrt2}(1,1)$. Khi đó $\sigma_1u_1v_1^T=2\cdot\frac12\begin{bmatrix}1&1\\1&1\end{bmatrix}=A$. Kiểm tra: $\lVert A\rVert_F^2=4=\sigma_1^2$.

:::exercise
Chứng minh rằng mọi giá trị kỳ dị của một ma trận trực giao $Q$ đều bằng $1$, và suy ra $\lVert Q\rVert_F$ với $Q$ cỡ $d\times d$.
Tính $Q^TQ$.
$Q^TQ=I_d$, có mọi giá trị riêng bằng $1$, nên mọi giá trị kỳ dị bằng $\sqrt1=1$. Theo công thức Frobenius, $\lVert Q\rVert_F^2=d\cdot1^2=d$, nên $\lVert Q\rVert_F=\sqrt d$, bằng $\lVert I_d\rVert_F$.

### Tóm tắt

- Mọi ma trận thực đều phân tích được thành $A=U\Sigma V^T$ với $U,V$ trực giao và $\Sigma$ chéo với các phần tử $\sigma_1\ge\sigma_2\ge\dots\ge0$.
- Các giá trị kỳ dị là căn bậc hai của các giá trị riêng của $A^TA$, và $Av_i=\sigma_iu_i$.
- $A=\sum_{i=1}^r\sigma_iu_iv_i^T$, và hạng bằng số giá trị kỳ dị khác không.
- $\lVert A\rVert_F^2=\sum_i\sigma_i^2$.
- Với $A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$ các giá trị kỳ dị là $3\sqrt5$ và $\sqrt5$.

Bài giảng tiếp theo, về xấp xỉ hạng thấp, chỉ giữ lại các số hạng lớn nhất $\sigma_iu_iv_i^T$ của tổng này và đo sai số bằng công thức Frobenius.

## Xấp xỉ hạng thấp | lowrank | Low-rank approximation | Established

Bài giảng này trả lời một câu hỏi chính xác: trong mọi ma trận có hạng không quá $k$, ma trận nào gần một ma trận cho trước $A$ nhất theo chuẩn Frobenius, và gần đến mức nào? Câu trả lời, định lý Eckart–Young, dùng phân tích giá trị kỳ dị trong [Phân tích giá trị kỳ dị](#svd) và chuẩn Frobenius trong [Đo độ lớn của sai số](#norms). Bài cũng cho thấy hạng, vốn là một số nguyên, ứng xử kém dưới các sai số nhỏ. Đây là vấn đề mà các chặng sau về mô hình sai số xoay quanh.

### Cắt cụt SVD

Cho $A$ là ma trận cỡ $m\times n$ với SVD $A=\sum_{i=1}^r\sigma_iu_iv_i^T$, trong đó $\sigma_1\ge\dots\ge\sigma_r>0$ và $r=\operatorname{rank}A$.

:::definition SVD cắt cụt
Với $0\le k\le r$, **phép cắt cụt hạng $k$** của $A$ là $A_k=\sum_{i=1}^k\sigma_iu_iv_i^T$, tổng của $k$ số hạng đầu tiên. Theo quy ước $A_0=0$.

$A_k$ có hạng đúng bằng $k$: SVD của nó giống hệt, chỉ thay $\sigma_{k+1},\dots,\sigma_r$ bởi $0$. Sai số $A-A_k=\sum_{i=k+1}^r\sigma_iu_iv_i^T$ tự nó đã được viết dưới dạng SVD, với các giá trị kỳ dị $\sigma_{k+1},\dots,\sigma_r$. Theo công thức Frobenius của bài giảng trước,

$$\lVert A-A_k\rVert_F=\sqrt{\sigma_{k+1}^2+\sigma_{k+2}^2+\dots+\sigma_r^2}.$$

### Định lý Eckart–Young

:::theorem Eckart–Young
Cho $A$ có các giá trị kỳ dị $\sigma_1\ge\sigma_2\ge\dots\ge\sigma_r>0$ và cho $0\le k<r$. Với mọi ma trận $B$ cùng cỡ có $\operatorname{rank}B\le k$,
$\lVert A-B\rVert_F\ge\lVert A-A_k\rVert_F=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}$.
Vậy phép cắt cụt $A_k$ là một xấp xỉ tốt nhất có hạng không quá $k$.

Ta phát biểu định lý này mà không chứng minh đầy đủ. Định lý thuộc về C. Eckart và G. Young (1936); một chứng minh có trong G. Golub và C. Van Loan, *Matrix Computations*, và trong L. N. Trefethen và D. Bau, *Numerical Linear Algebra*. Bước then chốt khá ngắn. Một ma trận $B$ có hạng không quá $k$ có hạt nhân số chiều ít nhất $n-k$. Hạt nhân đó và không gian sinh bởi $v_1,\dots,v_{k+1}$ có tổng số chiều lớn hơn $n$, nên chúng có chung một vectơ đơn vị $w$. Khi đó $(A-B)w=Aw$, và $\lVert Aw\rVert\ge\sigma_{k+1}$ vì $w$ là một tổ hợp đơn vị của $v_1,\dots,v_{k+1}$. Điều này cho thấy $A-B$ giãn một vectơ đơn vị nào đó ít nhất $\sigma_{k+1}$ lần; phát biểu Frobenius đầy đủ áp dụng cùng ý tưởng cho mọi giá trị kỳ dị của $A-B$.

Định lý không chỉ chặn sai số. Nó nói rằng sai số chỉ phụ thuộc vào các giá trị kỳ dị *bị bỏ đi*, và rằng không có cách chọn khéo léo một ma trận hạng $k$ nào tốt hơn việc bỏ đi các số hạng nhỏ nhất.

### Một ví dụ chi tiết

Dùng ma trận của bài giảng trước:

$$A=\begin{bmatrix}3&0\\4&5\end{bmatrix},\quad\sigma_1=3\sqrt5,\quad\sigma_2=\sqrt5,\quad A_1=\sigma_1u_1v_1^T=\frac32\begin{bmatrix}1&1\\3&3\end{bmatrix}=\begin{bmatrix}1.5&1.5\\4.5&4.5\end{bmatrix}.$$

**Bước 1: ma trận sai số.**

$$A-A_1=\begin{bmatrix}3-1.5&0-1.5\\4-4.5&5-4.5\end{bmatrix}=\begin{bmatrix}1.5&-1.5\\-0.5&0.5\end{bmatrix}.$$

**Bước 2: tính trực tiếp chuẩn Frobenius của nó.** $1.5^2+1.5^2+0.5^2+0.5^2=2.25+2.25+0.25+0.25=5$, nên $\lVert A-A_1\rVert_F=\sqrt5\approx2.236$.

**Bước 3: so sánh với Eckart–Young.** Giá trị kỳ dị bị bỏ đi là $\sigma_2=\sqrt5$, và định lý dự đoán sai số $\sqrt{\sigma_2^2}=\sqrt5$. Hai phép tính khớp nhau.

**Bước 4: so sánh với một phỏng đoán hạng một khác.** Thay hàng thứ nhất của $A$ bởi các số không: $B=\begin{bmatrix}0&0\\4&5\end{bmatrix}$ có hạng một, và $A-B=\begin{bmatrix}3&0\\0&0\end{bmatrix}$ có chuẩn $3$. Vì $3>\sqrt5$, phỏng đoán này kém hơn, đúng như định lý khẳng định.

### Sai số tương đối

Một sai số độ lớn $\sqrt5$ không nói lên nhiều nếu không có kích thước tham chiếu. Ta so sánh với độ lớn của $A$.

:::definition Sai số Frobenius tương đối
**Sai số tương đối** của một xấp xỉ $B$ cho ma trận khác không $A$ là $\lVert A-B\rVert_F/\lVert A\rVert_F$.

Trong ví dụ, $\lVert A\rVert_F=\sqrt{50}$, nên sai số tương đối của $A_1$ là $\sqrt5/\sqrt{50}=1/\sqrt{10}\approx0.316$. Theo Eckart–Young, sai số tương đối tốt nhất ở hạng $k$ là

$$\frac{\lVert A-A_k\rVert_F}{\lVert A\rVert_F}=\sqrt{\frac{\sigma_{k+1}^2+\dots+\sigma_r^2}{\sigma_1^2+\dots+\sigma_r^2}}.$$

Đây là cùng cách chuẩn hóa được dùng về sau trong khóa học. Trong [Hai loại sai số, một ma trận đơn vị](#errors), ma trận tham chiếu là ma trận đơn vị $I_d$, có chuẩn Frobenius $\sqrt d$, và độ lớn tương đối của một sai số $L$ được viết là $\epsilon=\lVert L\rVert_F/\sqrt d$.

:::example Ma trận đơn vị chống lại hạng thấp
Cả $d$ giá trị kỳ dị của $I_d$ đều bằng $1$. Theo Eckart–Young, xấp xỉ hạng $k$ tốt nhất có sai số $\sqrt{d-k}$ và sai số tương đối $\sqrt{(d-k)/d}=\sqrt{1-k/d}$. Với $d=4$ và $k=2$ giá trị này là $\sqrt{1/2}\approx0.707$. Để đạt sai số tương đối $\epsilon$ ta cần $1-k/d\le\epsilon^2$, tức là $k\ge(1-\epsilon^2)d$. Các sai số thực nhỏ không thể làm giảm hạng của ma trận đơn vị nhiều.

Phòng thí nghiệm dưới đây hiển thị một ma trận $6\times6$ dưới dạng lưới ô tô bóng (càng đậm nghĩa là phần tử càng lớn). Thanh trượt đặt $k$ từ $0$ đến $6$. Với mỗi $k$ nó vẽ phép cắt cụt $A_k$ và báo sai số Frobenius tương đối. Sai số giảm khi $k$ tăng và bằng $0$ khi $k$ bằng hạng.

```lab
lowrank
```

### Vì sao xấp xỉ làm thay đổi các câu hỏi về hạng

Hạng của một ma trận là một số nguyên, và nó không thay đổi liên tục. Xét, với một số nhỏ $\delta>0$,

$$A_\delta=\begin{bmatrix}1&0\\0&\delta\end{bmatrix},\quad B=\begin{bmatrix}1&0\\0&0\end{bmatrix},\quad A_\delta-B=\begin{bmatrix}0&0\\0&\delta\end{bmatrix}.$$

$A_\delta$ có hạng $2$ với mọi $\delta>0$, nhưng nó nằm cách ma trận hạng một $B$ một khoảng Frobenius bằng $\delta$. Với $d=2$ và cách chuẩn hóa của khóa học, sai số $L=A_\delta-B$ có $\epsilon=\delta/\sqrt2$. Vậy câu hỏi "hạng của $A$ là bao nhiêu?" có câu trả lời không ổn định nếu các phần tử của $A$ chỉ được biết với sai số nhỏ. Câu hỏi ổn định là: hạng nhỏ nhất của một ma trận nằm trong một khoảng cách cho trước đến $A$ là bao nhiêu? Theo Eckart–Young, đó là $k$ nhỏ nhất sao cho $\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}$ không vượt quá khoảng cách đó.

Sự không ổn định chỉ đi theo một chiều. Hạng có thể nhảy *lên* dưới một thay đổi nhỏ tùy ý, nhưng không thể nhảy *xuống*. Nếu $\operatorname{rank}A=s$, có một định thức con $s\times s$ của $A$ khác không (xem [Định thức và định thức con](#minors)). Một định thức con là một đa thức theo các phần tử, nên nó vẫn khác không với mọi ma trận đủ gần $A$, và các ma trận đó có hạng ít nhất $s$.

:::note Điều này dẫn tới đâu
Chặng 4 đặt cùng những câu hỏi này cho tensor. Ở đó, phiên bản tương tự của mục này thất bại theo cách mạnh hơn: một tensor có thể là giới hạn của các tensor hạng $2$ mà vẫn có hạng $3$. Hiện tượng đó là [hạng biên](#border).

:::check
Một ma trận có các giá trị kỳ dị $4,2,1$. Sai số Frobenius của xấp xỉ hạng một tốt nhất của nó bằng bao nhiêu?
Eckart–Young: lấy căn bậc hai của tổng bình phương các giá trị kỳ dị bị bỏ đi.
Các giá trị bị bỏ đi là $2$ và $1$, nên sai số là $\sqrt{4+1}=\sqrt5$, khoảng $2.236$.
2.236|sqrt5|√5|sqrt(5)

:::exercise
Một ma trận $3\times3$ có các giá trị kỳ dị $3,2,1$. Tìm sai số Frobenius tương đối của xấp xỉ hạng $k$ tốt nhất của nó với $k=0,1,2,3$.
Bình phương chuẩn của ma trận là $9+4+1=14$.
$\lVert A\rVert_F^2=14$. Với $k=0$ sai số là $\sqrt{14}$ và sai số tương đối là $1$. Với $k=1$ các giá trị bị bỏ đi cho $\sqrt{4+1}=\sqrt5$, sai số tương đối $\sqrt{5/14}\approx0.598$. Với $k=2$ sai số là $\sqrt1=1$, sai số tương đối $1/\sqrt{14}\approx0.267$. Với $k=3$ sai số bằng $0$.

:::exercise
Cho $A_\delta=\begin{bmatrix}1&1\\1&1+\delta\end{bmatrix}$ với $\delta>0$. Chứng minh rằng $A_\delta$ có hạng $2$ và chỉ ra một ma trận hạng một cách nó một khoảng Frobenius bằng $\delta$.
Tính định thức, rồi thay đổi một phần tử.
$\det A_\delta=1\cdot(1+\delta)-1\cdot1=\delta\neq0$, nên hạng bằng $2$. Ma trận $B=\begin{bmatrix}1&1\\1&1\end{bmatrix}=(1,1)(1,1)^T$ có hạng một, và $A_\delta-B=\begin{bmatrix}0&0\\0&\delta\end{bmatrix}$ có chuẩn Frobenius $\delta$. (Eckart–Young cho một ma trận hạng một còn gần hơn, nhưng khoảng cách $\delta$ đã đủ cho thấy $A_\delta$ gần hạng một tùy ý.)

### Tóm tắt

- Phép cắt cụt $A_k=\sum_{i\le k}\sigma_iu_iv_i^T$ có sai số $\lVert A-A_k\rVert_F=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}$.
- Eckart–Young: không ma trận nào có hạng không quá $k$ gần $A$ hơn $A_k$ theo chuẩn Frobenius.
- Sai số tương đối chia cho $\lVert A\rVert_F$; với ma trận đơn vị $I_d$ đây là $\epsilon=\lVert L\rVert_F/\sqrt d$ của khóa học.
- Ma trận đơn vị $I_d$ cần hạng ít nhất $(1-\epsilon^2)d$ để được xấp xỉ với sai số tương đối $\epsilon$.
- Một ma trận hạng đầy đủ như $\operatorname{diag}(1,\delta)$ có thể gần hạng một tùy ý; hạng có thể nhảy lên dưới thay đổi nhỏ nhưng không nhảy xuống.

Bài giảng tiếp theo, về các mảng ba chỉ số, mở đầu chặng 3 và về sau dùng cùng những câu hỏi về hạng và xấp xỉ cho tensor.
