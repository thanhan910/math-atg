# 7. Đại số trừu tượng | Nhóm, vành, trường, đa thức, môđun và luật thuận nghịch bậc hai

## Nhóm và đồng cấu | groups | Groups and homomorphisms | Established

Một nhóm là một tập hợp với một phép toán luôn có thể đảo ngược được. Bài này phát biểu các tiên đề nhóm, đưa ra bốn ví dụ được dùng trong suốt phần còn lại của khóa học, và định nghĩa các ánh xạ giữa các nhóm. Ví dụ then chốt của một ánh xạ như vậy là định thức trong bài [Định thức và định thức con](#minors), biến phép nhân ma trận thành phép nhân các số.

### Các tiên đề nhóm

:::definition Nhóm
Một **nhóm** là một tập $G$ cùng một phép toán gán cho mỗi cặp $a,b\in G$ một phần tử $ab\in G$, sao cho:
1. (tính kết hợp) $(ab)c=a(bc)$ với mọi $a,b,c\in G$;
2. (phần tử đơn vị) tồn tại phần tử $e\in G$ với $ea=ae=a$ với mọi $a\in G$;
3. (phần tử nghịch đảo) với mỗi $a\in G$ tồn tại phần tử $a^{-1}\in G$ với $aa^{-1}=a^{-1}a=e$.

Phần tử đơn vị là duy nhất. Nếu cả $e$ và $e'$ đều thỏa mãn tiên đề 2 thì $e=ee'=e'$. Mỗi phần tử nghịch đảo cũng là duy nhất. Nếu $ab=e$ và $ac=e$, nhân bên trái với $a^{-1}$ và dùng tính kết hợp: $b=(a^{-1}a)b=a^{-1}(ab)=a^{-1}(ac)=c$.

Khi phép toán là phép cộng, ta viết $a+b$, phần tử đơn vị là $0$ và phần tử nghịch đảo là $-a$ (phần tử đối). Hai ví dụ đầu tiên là nhóm cộng.

:::note Ký hiệu
- $\mathbb{Z}$ là tập các số nguyên $\dots,-2,-1,0,1,2,\dots$ và $\mathbb{R}_{>0}$ là tập các số thực dương.
- $H\subseteq G$ nói rằng mọi phần tử của $H$ cũng thuộc $G$.
- Hàm $f:X\to Y$ là **đơn ánh** nếu các đầu vào khác nhau cho các đầu ra khác nhau. Nó là **toàn ánh** nếu mọi phần tử của $Y$ đều là một đầu ra. Nó là **song ánh** nếu có cả hai tính chất, và khi đó nó có hàm ngược.
- $e_G$ và $e_H$ là phần tử đơn vị của các nhóm $G$ và $H$.

:::example Các số nguyên và các thặng dư modulo n
$(\mathbb{Z},+)$ là một nhóm. Phần tử đơn vị là $0$ và nghịch đảo của $a$ là $-a$. Các số tự nhiên $\{0,1,2,\dots\}$ với phép cộng không phải là một nhóm: $3$ không có nghịch đảo trong đó.
Cố định số nguyên $n\ge2$. Phép chia có dư viết mỗi số nguyên một cách duy nhất dưới dạng $a=qn+r$ với $0\le r<n$. Ký hiệu $\mathbb{Z}/n\mathbb{Z}$ là tập $\{0,1,\dots,n-1\}$ các số dư, với phép cộng rồi lấy số dư. Trong $\mathbb{Z}/4\mathbb{Z}$ ta có $3+3=6=1\cdot4+2$, nên $3+3=2$. Phần tử đơn vị là $0$, và nghịch đảo của $3$ là $1$ vì $3+1=4$ có số dư $0$. Đây là các thặng dư của bài [Tính chia hết và đồng dư](#residues), nay được xem như một nhóm.

Hai ví dụ tiếp theo là nhóm nhân. Với số nguyên $n\ge1$, $GL_n(\mathbb{R})$ là tập các ma trận thực khả nghịch cỡ $n\times n$, với phép nhân ma trận. Phép nhân ma trận có tính kết hợp, ma trận đơn vị $I$ là phần tử đơn vị, và $A^{-1}$ là phần tử nghịch đảo. Tích của các ma trận khả nghịch là khả nghịch, vì $(AB)^{-1}=B^{-1}A^{-1}$. Do đó phép toán không đưa ra ngoài $GL_n(\mathbb{R})$.

Nhóm đối xứng $S_3$ là tập các song ánh $\sigma:\{1,2,3\}\to\{1,2,3\}$ (các hoán vị). Viết $\sigma$ dưới dạng dãy $\sigma(1)\sigma(2)\sigma(3)$; chẳng hạn $213$ đổi chỗ $1$ và $2$ và giữ nguyên $3$. Có $3\cdot2\cdot1=6$ dãy như vậy: $123,132,213,231,312,321$. Phép toán là phép hợp thành: $\sigma\tau$ nghĩa là "áp dụng $\tau$ trước, rồi đến $\sigma$". Phần tử đơn vị là $e=123$.

### Nhóm aben và nhóm không aben

:::definition Nhóm aben
Một nhóm là **aben** (giao hoán) nếu $ab=ba$ với mọi $a,b\in G$.

$(\mathbb{Z},+)$ và $\mathbb{Z}/n\mathbb{Z}$ là aben, vì phép cộng số nguyên có tính giao hoán. Các nhóm $GL_2(\mathbb{R})$ và $S_3$ thì không.

:::example Hai ma trận không giao hoán
Lấy

$$A=\begin{bmatrix}1&1\\0&1\end{bmatrix},\qquad B=\begin{bmatrix}1&0\\1&1\end{bmatrix}.$$

Cả hai đều có định thức $1$, nên cả hai thuộc $GL_2(\mathbb{R})$. Khi đó

$$AB=\begin{bmatrix}1\cdot1+1\cdot1&1\cdot0+1\cdot1\\0\cdot1+1\cdot1&0\cdot0+1\cdot1\end{bmatrix}=\begin{bmatrix}2&1\\1&1\end{bmatrix},\qquad BA=\begin{bmatrix}1&1\\1&2\end{bmatrix}.$$

Vậy $AB\neq BA$.

:::example Hai hoán vị không giao hoán
Cho $\sigma=213$ và $\tau=132$. Tính $\sigma\tau$ bằng cách áp dụng $\tau$ rồi đến $\sigma$: $1\mapsto1\mapsto2$, $2\mapsto3\mapsto3$, $3\mapsto2\mapsto1$. Vậy $\sigma\tau=231$. Tính $\tau\sigma$ bằng cách áp dụng $\sigma$ rồi đến $\tau$: $1\mapsto2\mapsto3$, $2\mapsto1\mapsto1$, $3\mapsto3\mapsto2$. Vậy $\tau\sigma=312$. Hai tích khác nhau.

Trong một nhóm không aben, thứ tự các nhân tử là quan trọng. Đó là lý do nghịch đảo của một tích đảo ngược thứ tự: $(ab)(b^{-1}a^{-1})=a(bb^{-1})a^{-1}=aa^{-1}=e$.

### Nhóm con

:::definition Nhóm con
Một tập con $H\subseteq G$ là một **nhóm con** nếu nó chứa $e$, và $a,b\in H$ kéo theo $ab\in H$ và $a^{-1}\in H$. Một nhóm con là một nhóm với cùng phép toán.

Ví dụ:
- Các số nguyên chẵn $2\mathbb{Z}=\{\dots,-2,0,2,4,\dots\}$ tạo thành một nhóm con của $(\mathbb{Z},+)$. Các số nguyên lẻ thì không: $1+1=2$ là số chẵn, và $0$ không lẻ.
- $\{0,2\}$ là một nhóm con của $\mathbb{Z}/4\mathbb{Z}$, vì $2+2=0$.
- Các ma trận có định thức $1$ tạo thành một nhóm con $SL_n(\mathbb{R})$ của $GL_n(\mathbb{R})$, vì $\det(AB)=\det A\det B=1$ và $\det(A^{-1})=1/\det A=1$.
- $\{123,213\}$ là một nhóm con của $S_3$, vì $213$ hợp thành với chính nó cho $123$.

### Đồng cấu, hạt nhân và ảnh

:::definition Đồng cấu
Cho $G$ và $H$ là các nhóm. Một ánh xạ $\varphi:G\to H$ là một **đồng cấu** nếu $\varphi(ab)=\varphi(a)\varphi(b)$ với mọi $a,b\in G$. **Hạt nhân** của nó là $\ker\varphi=\{a\in G:\varphi(a)=e_H\}$ và **ảnh** của nó là $\operatorname{im}\varphi=\{\varphi(a):a\in G\}$.

Hai tính chất suy ra từ định nghĩa. Thứ nhất, $\varphi(e_G)=\varphi(e_Ge_G)=\varphi(e_G)\varphi(e_G)$, và nhân với $\varphi(e_G)^{-1}$ cho $\varphi(e_G)=e_H$. Thứ hai, $\varphi(a)\varphi(a^{-1})=\varphi(e_G)=e_H$, nên $\varphi(a^{-1})=\varphi(a)^{-1}$. Từ đó, hạt nhân là một nhóm con của $G$ và ảnh là một nhóm con của $H$.

:::example Định thức
Ký hiệu $\mathbb{R}^\times$ là tập các số thực khác không với phép nhân; đây là một nhóm. Quy tắc tích $\det(AB)=\det A\cdot\det B$ trong bài [Định thức và định thức con](#minors) nói chính xác rằng

$$\det:GL_n(\mathbb{R})\to\mathbb{R}^\times$$

là một đồng cấu. Hạt nhân của nó là $SL_n(\mathbb{R})$. Ảnh của nó là toàn bộ $\mathbb{R}^\times$: với $t\neq0$, ma trận đường chéo với các phần tử $t,1,\dots,1$ có định thức $t$.

:::example Phép rút gọn modulo n
Ánh xạ $\mathbb{Z}\to\mathbb{Z}/n\mathbb{Z}$ gửi $a$ tới số dư của nó là một đồng cấu đối với phép cộng: số dư của $a+b$ là số dư của (số dư của $a$) + (số dư của $b$). Hạt nhân của nó là tập các bội của $n$, ký hiệu $n\mathbb{Z}$. Ảnh của nó là toàn bộ $\mathbb{Z}/n\mathbb{Z}$.

:::theorem Hạt nhân tầm thường nghĩa là đơn ánh
Một đồng cấu $\varphi$ là đơn ánh khi và chỉ khi $\ker\varphi=\{e\}$.

:::proof
Nếu $\varphi$ là đơn ánh, chỉ có $e$ được gửi tới $e_H$. Ngược lại, giả sử $\ker\varphi=\{e\}$ và $\varphi(a)=\varphi(b)$. Khi đó $\varphi(ab^{-1})=\varphi(a)\varphi(b)^{-1}=e_H$, nên $ab^{-1}=e$ và $a=b$.

Định thức trên $GL_2(\mathbb{R})$ không phải là đơn ánh: hạt nhân $SL_2(\mathbb{R})$ của nó chứa $A$ và $B$ ở trên, không chỉ riêng $I$.

### Đẳng cấu

:::definition Đẳng cấu
Một **đẳng cấu** là một đồng cấu song ánh. Hai nhóm $G$ và $H$ là **đẳng cấu**, viết $G\cong H$, nếu có một đẳng cấu $G\to H$.

Các nhóm đẳng cấu có cùng cấu trúc dưới những tên gọi khác nhau. Chẳng hạn, $\mathbb{Z}/2\mathbb{Z}$ với phép cộng và $\{1,-1\}$ với phép nhân là đẳng cấu qua $0\mapsto1$, $1\mapsto-1$. Hai bảng toán khớp nhau từng ô: $1+1=0$ tương ứng với $(-1)(-1)=1$.

Ví dụ thứ hai: $\exp:(\mathbb{R},+)\to(\mathbb{R}_{>0},\cdot)$ là một đồng cấu, vì $e^{a+b}=e^ae^b$. Nó là một song ánh với ánh xạ ngược $\log$. Vậy phép cộng các số thực và phép nhân các số thực dương là cùng một nhóm.

Các nhóm đẳng cấu có chung mọi tính chất được định nghĩa từ phép toán. Vì thế $S_3$ và $\mathbb{Z}/6\mathbb{Z}$ đều có sáu phần tử nhưng không đẳng cấu: một nhóm là aben còn nhóm kia thì không.

:::check
Trong $\mathbb{Z}/6\mathbb{Z}$ với phép cộng, nghịch đảo của $4$ là gì?
Tìm $b$ trong $\{0,\dots,5\}$ sao cho $4+b$ là bội của $6$.
$4+2=6$ có số dư $0$, nên nghịch đảo của $4$ là $2$.
2

:::exercise
Gọi $U$ là tập các ma trận $\begin{bmatrix}1&a\\0&1\end{bmatrix}$ với $a\in\mathbb{R}$. Chứng minh rằng $U$ là một nhóm con của $GL_2(\mathbb{R})$ và $\varphi(a)=\begin{bmatrix}1&a\\0&1\end{bmatrix}$ là một đồng cấu đơn ánh từ $(\mathbb{R},+)$.
Nhân hai ma trận như vậy.
$\begin{bmatrix}1&a\\0&1\end{bmatrix}\begin{bmatrix}1&b\\0&1\end{bmatrix}=\begin{bmatrix}1&a+b\\0&1\end{bmatrix}$, nên $\varphi(a+b)=\varphi(a)\varphi(b)$ và $U$ đóng với phép nhân. Nó chứa $I=\varphi(0)$, và $\varphi(a)^{-1}=\varphi(-a)$ thuộc $U$, nên $U$ là một nhóm con. Hạt nhân là $\{a:\varphi(a)=I\}=\{0\}$, nên $\varphi$ là đơn ánh, và $U\cong(\mathbb{R},+)$.

:::exercise
Cho $\sigma=231$ trong $S_3$. Tính $\sigma^2=\sigma\sigma$ và $\sigma^3=\sigma\sigma\sigma$.
Áp dụng $\sigma$ hai lần cho từng số $1,2,3$.
$\sigma$ gửi $1\mapsto2$, $2\mapsto3$, $3\mapsto1$. Áp dụng hai lần: $1\mapsto3$, $2\mapsto1$, $3\mapsto2$, nên $\sigma^2=312$. Áp dụng ba lần đưa mỗi số về chính nó: $1\mapsto2\mapsto3\mapsto1$, và tương tự với $2$ và $3$. Vậy $\sigma^3=123=e$.

### Tóm tắt

- Một nhóm là một tập với một phép toán có tính kết hợp, có phần tử đơn vị và phần tử nghịch đảo; phần tử đơn vị và các phần tử nghịch đảo là duy nhất.
- Các ví dụ chính là $(\mathbb{Z},+)$, $\mathbb{Z}/n\mathbb{Z}$ với phép cộng, $GL_n(\mathbb{R})$ và $S_3$; hai nhóm sau không aben.
- Một đồng cấu bảo toàn phép toán; hạt nhân và ảnh của nó là các nhóm con, và nó là đơn ánh đúng khi hạt nhân tầm thường.
- $\det:GL_n(\mathbb{R})\to\mathbb{R}^\times$ là một đồng cấu toàn ánh với hạt nhân $SL_n(\mathbb{R})$.
- Một đẳng cấu là một đồng cấu song ánh; các nhóm đẳng cấu có chung mọi tính chất nhóm.

Bài tiếp theo dùng các lũy thừa của một phần tử, như trong $\sigma^3=e$, để định nghĩa cấp của một phần tử và chứng minh định lý Lagrange.

## Nhóm cyclic, cấp và định lý Lagrange | cyclic | Cyclic groups, order and Lagrange's theorem | Elementary proof

Bài trước kết thúc với một hoán vị $\sigma$ trong $S_3$ có lũy thừa bậc ba bằng phần tử đơn vị. Bài này biến nhận xét đó thành khái niệm cấp của một phần tử và định nghĩa các nhóm cyclic. Sau đó bài chứng minh định lý Lagrange: số phần tử của một nhóm con chia hết số phần tử của nhóm. Mọi nhóm và ký hiệu đều lấy từ bài [Nhóm và đồng cấu](#groups).

### Cấp của một phần tử

Trong một nhóm nhân, viết $g^0=e$, $g^k=g\cdots g$ ($k$ nhân tử) với $k\ge1$, và $g^{-k}=(g^{-1})^k$. Khi đó $g^{j}g^{k}=g^{j+k}$ với mọi số nguyên $j,k$. Trong một nhóm cộng, cùng phần tử đó được viết là $kg=g+\dots+g$.

:::definition Cấp của một phần tử
**Cấp** của $g\in G$ là số nguyên nhỏ nhất $n\ge1$ sao cho $g^n=e$. Nếu không có $n$ như vậy, $g$ có **cấp vô hạn**. Số phần tử của một nhóm hữu hạn $G$ cũng được gọi là **cấp của $G$**, ký hiệu $|G|$.

:::example Cấp của các phần tử trong Z/6Z
Trong $\mathbb{Z}/6\mathbb{Z}$ với phép cộng, liệt kê các bội của mỗi phần tử cho đến khi gặp $0$.

| phần tử | các bội | cấp |
|---|---|---|
| 0 | 0 | 1 |
| 1 | 1, 2, 3, 4, 5, 0 | 6 |
| 2 | 2, 4, 0 | 3 |
| 3 | 3, 0 | 2 |
| 4 | 4, 2, 0 | 3 |
| 5 | 5, 4, 3, 2, 1, 0 | 6 |

Trong $(\mathbb{Z},+)$ mọi phần tử khác không đều có cấp vô hạn, vì $k\cdot a\neq0$ với $a\neq0$ và $k\ge1$.

:::note Ký hiệu
- $n\mid k$ nói rằng $n$ là ước của $k$: $k=nq$ với một số nguyên $q$. Ngược lại là $n\nmid k$.
- $a\equiv b\pmod n$ nói rằng $n$ là ước của $a-b$, nên $a$ và $b$ có cùng số dư. [Tính chia hết và đồng dư](#residues) nghiên cứu cả hai ký hiệu.
- $A\cap B$ là tập các phần tử thuộc cả $A$ và $B$. $A\cup B$ là tập các phần tử thuộc ít nhất một trong hai tập.

:::theorem Lũy thừa của một phần tử cấp n
Cho $g$ có cấp $n$. Khi đó $g^k=e$ khi và chỉ khi $n$ chia hết $k$. Các lũy thừa $e,g,g^2,\dots,g^{n-1}$ đôi một khác nhau, và mọi lũy thừa $g^k$ đều bằng một trong số chúng.

:::proof
Chia có dư: $k=qn+r$ với $0\le r<n$. Khi đó $g^k=(g^n)^qg^r=g^r$. Vậy mọi lũy thừa là một trong $g^0,\dots,g^{n-1}$, và $g^k=e$ đúng khi $g^r=e$. Vì $n$ là số mũ dương nhỏ nhất cho $e$, đẳng thức $g^r=e$ buộc $r=0$, tức là $n\mid k$. Nếu $g^i=g^j$ với $0\le i<j<n$ thì $g^{j-i}=e$ với $0<j-i<n$, điều này không thể xảy ra.

### Nhóm cyclic

:::definition Nhóm cyclic
**Nhóm con cyclic sinh bởi $g$** là $\langle g\rangle=\{g^k:k\in\mathbb{Z}\}$. Một nhóm $G$ là **cyclic** nếu $G=\langle g\rangle$ với một $g\in G$ nào đó; phần tử $g$ như vậy là một **phần tử sinh**.

$\langle g\rangle$ là một nhóm con: nó chứa $e=g^0$, $g^jg^k=g^{j+k}$, và $(g^k)^{-1}=g^{-k}$. Theo định lý trên, nếu $g$ có cấp $n$ thì $\langle g\rangle=\{e,g,\dots,g^{n-1}\}$ có đúng $n$ phần tử. Vậy **cấp của $g$ bằng cấp của nhóm con $\langle g\rangle$**.

Ví dụ:
- $(\mathbb{Z},+)$ là cyclic với phần tử sinh $1$; phần tử sinh $-1$ cũng được.
- $\mathbb{Z}/n\mathbb{Z}$ là cyclic với phần tử sinh $1$. Bảng trên cho thấy $\mathbb{Z}/6\mathbb{Z}$ có đúng hai phần tử sinh là $1$ và $5$.
- Trong $S_3$ phần tử $231$ có cấp $3$, nên $\langle 231\rangle=\{123,231,312\}$. Không phần tử nào của $S_3$ có cấp $6$ (các phần tử còn lại có cấp $1$ hoặc $2$), nên $S_3$ không cyclic. Mọi nhóm cyclic đều aben, vì $g^jg^k=g^{j+k}=g^kg^j$; điều này cho một lý do thứ hai.

### Lớp kề

:::definition Lớp kề
Cho $H$ là một nhóm con của $G$ và $g\in G$. **Lớp kề trái** của $H$ chứa $g$ là $gH=\{gh:h\in H\}$. Trong ký hiệu cộng, đó là $g+H=\{g+h:h\in H\}$.

:::example Các lớp kề trong Z/6Z
Lấy $H=\{0,3\}$ trong $\mathbb{Z}/6\mathbb{Z}$. Khi đó $0+H=\{0,3\}$, $1+H=\{1,4\}$, $2+H=\{2,5\}$, và $3+H=\{3,0\}=0+H$, $4+H=1+H$, $5+H=2+H$. Có ba lớp kề khác nhau. Mỗi lớp có hai phần tử, và chúng cùng nhau chứa mỗi phần tử trong sáu phần tử đúng một lần.

Hiện tượng này đúng trong mọi nhóm. Ta chứng minh nó qua hai bước.

:::theorem Các lớp kề phân hoạch nhóm
Cho $H$ là một nhóm con hữu hạn của $G$. Mọi lớp kề $gH$ có đúng $|H|$ phần tử. Hai lớp kề hoặc bằng nhau hoặc rời nhau. Mọi phần tử $g$ đều thuộc lớp kề $gH$.

:::proof
*Số phần tử.* Ánh xạ $H\to gH$, $h\mapsto gh$, là toàn ánh theo định nghĩa. Nó là đơn ánh: $gh=gh'$ cho $h=h'$ sau khi nhân bên trái với $g^{-1}$. Vậy $|gH|=|H|$.
*Bằng nhau hoặc rời nhau.* Giả sử $x\in aH\cap bH$, tức $x=ah_1=bh_2$ với $h_1,h_2\in H$. Khi đó $a=bh_2h_1^{-1}$, nên với mỗi $h\in H$, $ah=b(h_2h_1^{-1}h)$ thuộc $bH$, vì $H$ đóng với phép nhân và phép lấy nghịch đảo. Vậy $aH\subseteq bH$. Cùng lập luận với $a$ và $b$ đổi vai trò cho $bH\subseteq aH$.
*Phủ.* $g=ge$ và $e\in H$.

### Định lý Lagrange

:::theorem Định lý Lagrange
Cho $G$ là một nhóm hữu hạn và $H$ là một nhóm con. Khi đó $|H|$ chia hết $|G|$. Thương $|G|/|H|$ là số lớp kề phân biệt của $H$, gọi là **chỉ số** $[G:H]$.

:::proof
Theo định lý trước, các lớp kề phân biệt của $H$ chia $G$ thành các phần rời nhau, mỗi phần có $|H|$ phần tử. Nếu có $m$ lớp kề phân biệt thì $|G|=m|H|$.

:::theorem Các hệ quả
Cho $G$ là một nhóm hữu hạn với $|G|=N$.
1. Cấp của mọi phần tử $g\in G$ chia hết $N$.
2. $g^N=e$ với mọi $g\in G$.
3. Nếu $N$ là số nguyên tố thì $G$ là cyclic, và mọi phần tử khác $e$ đều là phần tử sinh.

:::proof
(1) Cấp $n$ của $g$ bằng $|\langle g\rangle|$, số này chia hết $N$ theo định lý Lagrange. (2) Viết $N=nm$. Khi đó $g^N=(g^n)^m=e^m=e$. (3) Nếu $g\neq e$ thì cấp của nó lớn hơn $1$ và chia hết số nguyên tố $N$, nên bằng $N$. Khi đó $\langle g\rangle$ có $N$ phần tử và bằng $G$.

Hệ quả 1 loại bỏ nhiều khả năng cùng lúc. Một nhóm cấp $10$ không có nhóm con cấp $4$, và không có phần tử cấp $3$.

### Nhóm các phần tử khả nghịch modulo n

Phép nhân các thặng dư cũng được lấy modulo $n$: trong $\mathbb{Z}/8\mathbb{Z}$, $3\cdot5=15=1\cdot8+7$, nên $3\cdot5=7$. Toàn bộ tập $\mathbb{Z}/n\mathbb{Z}$ không phải là một nhóm với phép nhân, vì $0$ không có nghịch đảo. Ta chỉ giữ lại những thặng dư có nghịch đảo.

:::definition Nhóm các phần tử khả nghịch modulo n
Một thặng dư $a\in\mathbb{Z}/n\mathbb{Z}$ là một **phần tử khả nghịch** (unit) nếu có $b\in\mathbb{Z}/n\mathbb{Z}$ với $ab=1$. Tập các phần tử khả nghịch được ký hiệu là $(\mathbb{Z}/n\mathbb{Z})^\times$.

$(\mathbb{Z}/n\mathbb{Z})^\times$ là một nhóm với phép nhân modulo $n$. Phép nhân thặng dư có tính kết hợp, $1$ khả nghịch, nghịch đảo $b$ của $a$ là khả nghịch với nghịch đảo $a$, và nếu $ab=1$ và $cd=1$ thì $(ac)(db)=a(cd)b=ab=1$, nên tích của hai phần tử khả nghịch là khả nghịch.

:::example Các phần tử khả nghịch modulo 8
Mọi tích $2b$, $4b$ hay $6b$ đều chẵn, và một số chẵn không bao giờ có số dư $1$ khi chia cho $8$. Vậy $0,2,4,6$ không khả nghịch. Các thặng dư lẻ khả nghịch, mỗi số là nghịch đảo của chính nó: $3\cdot3=9$, $5\cdot5=25=3\cdot8+1$, $7\cdot7=49=6\cdot8+1$. Bảng nhân đầy đủ của $(\mathbb{Z}/8\mathbb{Z})^\times=\{1,3,5,7\}$ là:

| $\cdot$ | 1 | 3 | 5 | 7 |
|---|---|---|---|---|
| 1 | 1 | 3 | 5 | 7 |
| 3 | 3 | 1 | 7 | 5 |
| 5 | 5 | 7 | 1 | 3 |
| 7 | 7 | 5 | 3 | 1 |

Nhóm có cấp $4$. Các phần tử có cấp $1,2,2,2$, tất cả đều chia hết $4$, đúng như định lý Lagrange đòi hỏi. Không phần tử nào có cấp $4$, nên nhóm này **không** cyclic.

:::example Các phần tử khả nghịch modulo 7
Các nghịch đảo là $1\cdot1=1$, $2\cdot4=8=7+1$, $3\cdot5=15=2\cdot7+1$, $6\cdot6=36=5\cdot7+1$. Vậy cả sáu thặng dư khác không đều khả nghịch, và $(\mathbb{Z}/7\mathbb{Z})^\times=\{1,2,3,4,5,6\}$ có cấp $6$. Các lũy thừa của mỗi phần tử, rút gọn modulo $7$, là:

| $a$ | $a^1$ | $a^2$ | $a^3$ | $a^4$ | $a^5$ | $a^6$ | cấp |
|---|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 2 | 2 | 4 | 1 | 2 | 4 | 1 | 3 |
| 3 | 3 | 2 | 6 | 4 | 5 | 1 | 6 |
| 4 | 4 | 2 | 1 | 4 | 2 | 1 | 3 |
| 5 | 5 | 4 | 6 | 2 | 3 | 1 | 6 |
| 6 | 6 | 1 | 6 | 1 | 6 | 1 | 2 |

Chẳng hạn, hàng của $3$ là $3$, $9\to2$, $2\cdot3=6$, $6\cdot3=18\to4$, $4\cdot3=12\to5$, $5\cdot3=15\to1$. Các cấp $1,3,6,3,6,2$ đều chia hết $6$. Phần tử $3$ có cấp $6$, nên $(\mathbb{Z}/7\mathbb{Z})^\times$ là cyclic với phần tử sinh $3$. Cột lũy thừa cuối cùng toàn là $1$: đó là Hệ quả 2, $a^6=1$.

Với số nguyên tố $p$, bài [Trường và các trường hữu hạn F_p](#fields) chỉ ra rằng mọi thặng dư khác không modulo $p$ đều khả nghịch. Khi đó $(\mathbb{Z}/p\mathbb{Z})^\times$ có cấp $p-1$, và Hệ quả 2 cho $a^{p-1}\equiv1\pmod p$ với mọi $a$ không chia hết cho $p$. Đây là chứng minh thứ hai của định lý nhỏ Fermat, vốn đã được chứng minh chỉ bằng thặng dư trong bài [Định lý nhỏ Fermat và định lý Euler](#fermat).

:::check
Cấp của $3$ trong $\mathbb{Z}/12\mathbb{Z}$ với phép cộng là bao nhiêu?
Liệt kê các bội $3,6,9,\dots$ cho đến khi gặp $0$.
$3,6,9,12$, và $12$ có số dư $0$, nên cấp là $4$; số này chia hết $12$.
4

:::exercise
Tìm $(\mathbb{Z}/10\mathbb{Z})^\times$ và cấp của mỗi phần tử. Nhóm này có cyclic không?
Các thặng dư chẵn và $5$ không khả nghịch; kiểm tra các số còn lại.
Với $a$ chẵn, mọi tích $ab$ đều chẵn, do đó không bao giờ $\equiv1\pmod{10}$; với $a=5$, $5b$ luôn có số dư $0$ hoặc $5$. Các số còn lại khả nghịch: $3\cdot7=21\equiv1$ và $9\cdot9=81\equiv1$. Vậy $(\mathbb{Z}/10\mathbb{Z})^\times=\{1,3,7,9\}$. Lũy thừa của $3$: $3,9,27\equiv7,21\equiv1$, nên $3$ có cấp $4$; tương tự $7$: $7,49\equiv9,63\equiv3,21\equiv1$, cấp $4$; $9$ có cấp $2$; $1$ có cấp $1$. Vì $3$ có cấp $4=|G|$, nhóm là cyclic với phần tử sinh $3$.

:::exercise
Cho $H=\{1,2,4\}$ trong $(\mathbb{Z}/7\mathbb{Z})^\times$. Kiểm tra rằng $H$ là một nhóm con và liệt kê các lớp kề của nó.
$H$ là tập các lũy thừa của $2$. Nhân mọi phần tử của $H$ với $3$.
$H=\langle2\rangle$ vì $2^1=2$, $2^2=4$, $2^3=1$, nên $H$ là một nhóm con cấp $3$. Lớp kề $1H=H=\{1,2,4\}$. Lớp kề $3H=\{3,6,12\}=\{3,6,5\}$. Hai lớp kề này rời nhau và phủ cả sáu phần tử, nên có $6/3=2$ lớp kề, đúng như định lý Lagrange dự đoán.

### Tóm tắt

- Cấp của $g$ là số $n\ge1$ nhỏ nhất với $g^n=e$; khi đó $g^k=e$ đúng khi $n\mid k$.
- Một nhóm cyclic được sinh bởi một phần tử; $\mathbb{Z}$ và $\mathbb{Z}/n\mathbb{Z}$ là cyclic, $S_3$ thì không.
- Các lớp kề của một nhóm con $H$ đều có $|H|$ phần tử và phân hoạch $G$, điều này chứng minh định lý Lagrange $|H|\mid|G|$.
- Do đó cấp của mỗi phần tử chia hết $|G|$ và $g^{|G|}=e$.
- $(\mathbb{Z}/8\mathbb{Z})^\times=\{1,3,5,7\}$ không cyclic; $(\mathbb{Z}/7\mathbb{Z})^\times$ là cyclic cấp $6$ với phần tử sinh $3$.

Bài tiếp theo giữ cả hai phép toán của $\mathbb{Z}/n\mathbb{Z}$, phép cộng và phép nhân, và nghiên cứu chúng cùng nhau như một vành.

## Vành, iđêan và vành thương | rings | Rings, ideals and quotient rings | Established

Các số nguyên mang hai phép toán, phép cộng và phép nhân, liên kết với nhau bởi luật phân phối. Một vành là một tập bất kỳ với hai phép toán như vậy. Bài này định nghĩa vành, phần tử khả nghịch và ước của không, rồi đến iđêan và vành thương, cho phép dựng $\mathbb{Z}/n\mathbb{Z}$ từ $\mathbb{Z}$ trong một bước. Bài dùng nhóm, nhóm con, lớp kề và phần tử khả nghịch từ bài [Nhóm cyclic, cấp và định lý Lagrange](#cyclic).

### Vành

:::definition Vành giao hoán
Một **vành giao hoán có đơn vị $1$** là một tập $R$ với hai phép toán $+$ và $\cdot$ sao cho:
1. $(R,+)$ là một nhóm aben, với phần tử đơn vị ký hiệu là $0$;
2. phép nhân có tính kết hợp và giao hoán: $(ab)c=a(bc)$ và $ab=ba$;
3. có một phần tử $1\in R$ với $1a=a$ với mọi $a$;
4. luật phân phối đúng: $a(b+c)=ab+ac$.

Trong các bài giảng này, **vành** nghĩa là vành giao hoán có đơn vị $1$, trừ khi nói khác.

Ví dụ:
- $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$ với các phép toán thông thường.
- $\mathbb{Z}/n\mathbb{Z}=\{0,1,\dots,n-1\}$, với phép cộng và phép nhân rồi lấy số dư khi chia cho $n$.
- $\mathbb{Q}[x]$, các đa thức $a_0+a_1x+\dots+a_dx^d$ với hệ số hữu tỉ, cộng và nhân theo cách thông thường.
- Các ma trận thực $2\times2$ thỏa mãn mọi tiên đề trừ tính giao hoán của phép nhân: bài [Nhóm và đồng cấu](#groups) đã tìm được $AB\neq BA$. Chúng tạo thành một **vành không giao hoán**. Ta không dùng những vành như vậy trong chặng này.

Các quy tắc quen thuộc suy ra từ các tiên đề. Chẳng hạn $0\cdot a=0$: theo luật phân phối $0a=(0+0)a=0a+0a$, và cộng $-0a$ vào hai vế cho $0=0a$. Tương tự $(-1)a=-a$, vì $a+(-1)a=(1+(-1))a=0a=0$.

### Phần tử khả nghịch và ước của không

:::definition Phần tử khả nghịch và ước của không
Một phần tử $a\in R$ là **khả nghịch** (unit) nếu $ab=1$ với một $b\in R$ nào đó. Các phần tử khả nghịch tạo thành một nhóm với phép nhân, ký hiệu $R^\times$. Một phần tử $a\neq0$ là một **ước của không** nếu $ab=0$ với một $b\neq0$ nào đó.

Ví dụ: $\mathbb{Z}^\times=\{1,-1\}$. Trong $\mathbb{Q}[x]$ bậc của một tích bằng tổng các bậc, nên $fg=1$ buộc $\deg f=0$; các phần tử khả nghịch là các hằng số khác không. Nhóm $(\mathbb{Z}/n\mathbb{Z})^\times$ trong bài trước chính là nhóm các phần tử khả nghịch của vành $\mathbb{Z}/n\mathbb{Z}$.

Một phần tử khả nghịch không bao giờ là ước của không. Nếu $a$ khả nghịch với nghịch đảo $a^{-1}$ và $ab=0$, thì $b=a^{-1}ab=a^{-1}0=0$.

:::example Phần tử khả nghịch và ước của không trong Z/6Z
Bảng nhân của $\mathbb{Z}/6\mathbb{Z}$ là:

| $\cdot$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 2 | 3 | 4 | 5 |
| 2 | 0 | 2 | 4 | 0 | 2 | 4 |
| 3 | 0 | 3 | 0 | 3 | 0 | 3 |
| 4 | 0 | 4 | 2 | 0 | 4 | 2 |
| 5 | 0 | 5 | 4 | 3 | 2 | 1 |

Số $1$ chỉ xuất hiện ở hàng $1$ và hàng $5$, nên các phần tử khả nghịch là $1$ và $5$ (với $5\cdot5=25=4\cdot6+1$). Các ước của không là $2,3,4$: $2\cdot3=6\equiv0$ và $3\cdot4=12\equiv0$. Mỗi phần tử khác không hoặc là khả nghịch hoặc là ước của không.

:::definition Miền nguyên
Một **miền nguyên** là một vành với $1\neq0$ và không có ước của không: $ab=0$ kéo theo $a=0$ hoặc $b=0$.

$\mathbb{Z}$, $\mathbb{Q}$ và $\mathbb{Q}[x]$ là các miền nguyên; $\mathbb{Z}/6\mathbb{Z}$ thì không. Trong một miền nguyên ta có thể giản ước một nhân tử khác không: nếu $ab=ac$ và $a\neq0$ thì $a(b-c)=0$, nên $b=c$. Trong $\mathbb{Z}/6\mathbb{Z}$ luật giản ước không đúng: $2\cdot1=2\cdot4$ nhưng $1\neq4$.

### Iđêan

:::definition Iđêan
Một **iđêan** của $R$ là một tập con $I\subseteq R$ là nhóm con của $(R,+)$ và thỏa mãn $ra\in I$ với mọi $r\in R$ và $a\in I$. Với $a\in R$, **iđêan chính** sinh bởi $a$ là $(a)=aR=\{ra:r\in R\}$.

Trong $\mathbb{Z}$, iđêan chính $(n)=n\mathbb{Z}$ là tập các bội của $n$. Nó đóng với phép cộng và phép lấy đối, và bất kỳ số nguyên nào nhân với một bội của $n$ cũng là một bội của $n$.

Iđêan sinh bởi nhiều phần tử là tập các tổ hợp của chúng với hệ số trong $R$. Chẳng hạn $(4,6)=\{4x+6y:x,y\in\mathbb{Z}\}$. Mọi số như vậy đều chẵn, và $6-4=2$ thuộc iđêan này. Vậy $(4,6)$ chứa $(2)$ và được chứa trong $(2)$: $(4,6)=(2)$.

:::theorem Mọi iđêan của Z đều là iđêan chính
Nếu $I$ là một iđêan của $\mathbb{Z}$ thì $I=(n)$ với một số nguyên $n\ge0$ nào đó.

:::proof
Nếu $I=\{0\}$, lấy $n=0$. Ngược lại $I$ chứa một phần tử $a$ khác không và cả $-a$, nên nó chứa một số nguyên dương; gọi $n$ là số nhỏ nhất trong đó. Khi đó $(n)\subseteq I$. Với $a\in I$, chia có dư: $a=qn+r$ với $0\le r<n$. Vì $a$ và $qn$ thuộc $I$, nên $r=a-qn$ cũng vậy. Do $r<n$ và $n$ là phần tử dương nhỏ nhất, $r=0$. Vậy $a=qn\in(n)$.

Một iđêan chứa một phần tử khả nghịch $u$ là toàn bộ vành, vì khi đó $r=(ru^{-1})u\in I$ với mọi $r$. Vì vậy các iđêan đáng quan tâm không chứa phần tử khả nghịch nào.

### Vành thương

:::definition Vành thương
Cho $I$ là một iđêan của $R$. Các lớp kề $a+I=\{a+i:i\in I\}$ của nhóm con cộng $I$ tạo thành **vành thương** $R/I$, với
$$(a+I)+(b+I)=(a+b)+I,\qquad(a+I)(b+I)=ab+I.$$

Các phép toán không phụ thuộc vào đại diện được chọn. Nếu $a'=a+i$ và $b'=b+j$ với $i,j\in I$, thì $a'+b'=(a+b)+(i+j)$ và

$$a'b'=ab+(aj+ib+ij).$$

Mỗi số hạng $aj$, $ib$, $ij$ thuộc $I$ theo tính chất iđêan, nên $a'b'+I=ab+I$. Đây chính là chỗ cần điều kiện $ra\in I$; chỉ một nhóm con thì không đủ. Phần tử không của $R/I$ là $0+I=I$, và phần tử đơn vị là $1+I$. Hai lớp kề bằng nhau, $a+I=b+I$, đúng khi $a-b\in I$.

:::example Z/(6)
Lấy $R=\mathbb{Z}$ và $I=(6)$. Hai số nguyên thuộc cùng một lớp kề khi hiệu của chúng là bội của $6$, nên mỗi lớp kề chứa đúng một trong các số $0,1,2,3,4,5$. Chẳng hạn

$$4+(6)=\{\dots,-8,-2,4,10,16,\dots\}.$$

Tính một tích: $(4+(6))(5+(6))=20+(6)$. Vì $20=3\cdot6+2$, đây là $2+(6)$. Tính một tổng: $(4+(6))+(5+(6))=9+(6)=3+(6)$. Các kết quả này khớp với $4\cdot5=2$ và $4+5=3$ trong $\mathbb{Z}/6\mathbb{Z}$. Vậy $\mathbb{Z}/(6)$ chính là vành $\mathbb{Z}/6\mathbb{Z}$, giờ được dựng từ các lớp kề.

### Đồng cấu vành và định lý đẳng cấu thứ nhất

:::definition Đồng cấu vành
Một ánh xạ $\varphi:R\to S$ giữa hai vành là một **đồng cấu vành** nếu $\varphi(a+b)=\varphi(a)+\varphi(b)$, $\varphi(ab)=\varphi(a)\varphi(b)$ và $\varphi(1)=1$. **Hạt nhân** của nó là $\ker\varphi=\{a:\varphi(a)=0\}$.

Hạt nhân là một iđêan. Nó là hạt nhân của đồng cấu nhóm cộng, nên là một nhóm con cộng; và nếu $\varphi(a)=0$ thì $\varphi(ra)=\varphi(r)\cdot0=0$.

:::theorem Định lý đẳng cấu thứ nhất
Cho $\varphi:R\to S$ là một đồng cấu vành. Khi đó $a+\ker\varphi\mapsto\varphi(a)$ là một đẳng cấu vành được định nghĩa tốt
$$R/\ker\varphi\cong\operatorname{im}\varphi.$$
Ta phát biểu kết quả này không chứng minh; xem Dummit–Foote, *Abstract Algebra*, Mục 7.3. Ánh xạ được định nghĩa tốt vì $a-b\in\ker\varphi$ cho $\varphi(a)=\varphi(b)$, và là đơn ánh vì lý do ngược lại.

:::example Phép rút gọn modulo n
Ánh xạ rút gọn $\pi:\mathbb{Z}\to\mathbb{Z}/n\mathbb{Z}$, $a\mapsto$ số dư của $a$, bảo toàn tổng và tích và gửi $1$ tới $1$. Nó là toàn ánh, và hạt nhân của nó là $(n)$. Định lý cho $\mathbb{Z}/(n)\cong\mathbb{Z}/n\mathbb{Z}$, điều mà ví dụ trên đã kiểm tra với $n=6$.

:::example Phép tính giá trị tại 2
Ánh xạ $\operatorname{ev}_2:\mathbb{Q}[x]\to\mathbb{Q}$, $f\mapsto f(2)$, là một đồng cấu vành, vì $(f+g)(2)=f(2)+g(2)$ và $(fg)(2)=f(2)g(2)$. Nó là toàn ánh: hằng số $c$ được gửi tới $c$. Hạt nhân của nó là tập các đa thức có $f(2)=0$. Theo định lý nhân tử trong bài [Vành đa thức và tính bất khả quy](#polynomials), đó là các bội của $x-2$. Vậy $\mathbb{Q}[x]/(x-2)\cong\mathbb{Q}$: trong vành thương, $x$ hành xử đúng như số $2$.

:::check
$\mathbb{Z}/8\mathbb{Z}$ có bao nhiêu ước của không?
Các thặng dư lẻ là khả nghịch, nên chúng không phải ước của không.
$2\cdot4=8\equiv0$, $4\cdot2\equiv0$ và $6\cdot4=24\equiv0$, nên $2,4,6$ là ước của không; $1,3,5,7$ khả nghịch và $0$ bị loại theo định nghĩa.
3

:::exercise
Chứng minh rằng iđêan $(6,10)$ của $\mathbb{Z}$ bằng $(2)$.
Chứng minh nó chứa $2$, và mọi phần tử của nó đều chẵn.
Mọi phần tử $6x+10y$ đều chẵn, nên $(6,10)\subseteq(2)$. Iđêan chứa $10-6=4$, rồi $6-4=2$, nên nó chứa mọi bội của $2$: $(2)\subseteq(6,10)$. Do đó $(6,10)=(2)$.

:::exercise
Liệt kê các phần tử khả nghịch và các ước của không của $\mathbb{Z}/10\mathbb{Z}$, và tìm một phép giản ước sai.
Nhân mỗi thặng dư khác không với $5$ và với $2$.
Phần tử khả nghịch: $1,3,7,9$, vì $1\cdot1=1$, $3\cdot7=21\equiv1$, $9\cdot9=81\equiv1$. Ước của không: $2,4,6,8$ (mỗi số nhân $5$ là bội của $10$) và $5$ (vì $5\cdot2=10\equiv0$). Luật giản ước không đúng, chẳng hạn $5\cdot1=5\cdot3$ vì $15\equiv5$, nhưng $1\neq3$.

### Tóm tắt

- Một vành có phép cộng và phép nhân liên kết bởi luật phân phối; ví dụ là $\mathbb{Z}$, $\mathbb{Z}/n\mathbb{Z}$ và $\mathbb{Q}[x]$.
- Phần tử khả nghịch có nghịch đảo theo phép nhân; ước của không là các phần tử khác không với $ab=0$, $b\neq0$; trong $\mathbb{Z}/6\mathbb{Z}$ các phần tử khả nghịch là $1,5$ và các ước của không là $2,3,4$.
- Một miền nguyên không có ước của không, nên luật giản ước đúng.
- Iđêan là các tập con có thể "chia ra": $R/I$ là một vành các lớp kề, và mọi iđêan của $\mathbb{Z}$ đều có dạng $(n)$.
- Một đồng cấu vành $\varphi$ cho $R/\ker\varphi\cong\operatorname{im}\varphi$; phép rút gọn modulo $n$ cho $\mathbb{Z}/(n)\cong\mathbb{Z}/n\mathbb{Z}$.

Bài tiếp theo hỏi khi nào mọi phần tử khác không của một vành đều khả nghịch, và chỉ ra rằng $\mathbb{Z}/n\mathbb{Z}$ có tính chất này đúng khi $n$ là số nguyên tố.

## Trường và các trường hữu hạn $\mathbb{F}_p$ | fields | Fields and the finite fields $\mathbb{F}_p$ | Established

Một trường là một vành trong đó có thể chia cho mọi phần tử khác không. Bài này chứng minh rằng $\mathbb{Z}/n\mathbb{Z}$ là một trường đúng khi $n$ là số nguyên tố, dùng định lý Lagrange từ bài [Nhóm cyclic, cấp và định lý Lagrange](#cyclic) và ước của không từ bài [Vành, iđêan và vành thương](#rings). Sau đó bài chỉ ra rằng đại số tuyến tính của chặng 1 đúng trên mọi trường, và hạng của một ma trận nguyên có thể thay đổi khi đổi trường.

### Trường

:::note Ký hiệu
- $F\setminus\{0\}$ là $F$ sau khi bỏ phần tử $0$.
- $a\bmod p$ là số dư của số nguyên $a$ khi chia cho $p$, nên $17\bmod5=2$. Để rút gọn một ma trận theo mod $p$, thay mỗi phần tử bằng số dư của nó.

:::definition Trường
Một **trường** là một vành giao hoán với $1\neq0$ trong đó mọi phần tử khác không đều khả nghịch. Nói cách khác, $F^\times=F\setminus\{0\}$.

$\mathbb{Q}$, $\mathbb{R}$ và $\mathbb{C}$ là các trường. $\mathbb{Z}$ không phải là trường, vì $2$ không có nghịch đảo nguyên. $\mathbb{Q}[x]$ không phải là trường, vì các phần tử khả nghịch của nó là các hằng số khác không và $x$ không nằm trong số đó.

Mọi trường đều là một miền nguyên, vì một phần tử khả nghịch không bao giờ là ước của không. Trong một trường ta có thể giải $ax=b$ với mọi $a\neq0$: nghiệm duy nhất là $x=a^{-1}b$.

### Khi nào Z/nZ là một trường

:::theorem Z/nZ là trường đúng khi n nguyên tố
Cho $n\ge2$. Vành $\mathbb{Z}/n\mathbb{Z}$ là một trường khi và chỉ khi $n$ là số nguyên tố.

:::proof
*$n$ hợp số.* Viết $n=ab$ với $1<a<n$ và $1<b<n$. Trong $\mathbb{Z}/n\mathbb{Z}$ các thặng dư $a$ và $b$ khác không, nhưng $ab=n\equiv0$. Vậy $a$ là một ước của không, do đó không khả nghịch, và $\mathbb{Z}/n\mathbb{Z}$ không phải là trường.
*$n=p$ nguyên tố.* Cố định một thặng dư $a$ khác không, và xét ánh xạ $m_a:\mathbb{Z}/p\mathbb{Z}\to\mathbb{Z}/p\mathbb{Z}$, $x\mapsto ax$. Nó là một đồng cấu của nhóm cộng, vì $a(x+y)=ax+ay$. Hạt nhân $K=\{x:ax=0\}$ của nó là một nhóm con của nhóm cộng $\mathbb{Z}/p\mathbb{Z}$, nhóm này có $p$ phần tử. Theo định lý Lagrange $|K|$ chia hết $p$, nên $|K|=1$ hoặc $|K|=p$. Trường hợp thứ hai không thể xảy ra, vì $m_a(1)=a\neq0$. Vậy $K=\{0\}$ và $m_a$ là đơn ánh. Một đơn ánh từ một tập hữu hạn vào chính nó là một song ánh, nên có $x$ thỏa mãn $ax=1$. Do đó mọi thặng dư khác không đều khả nghịch.

Khi $p$ là số nguyên tố, trường $\mathbb{Z}/p\mathbb{Z}$ được ký hiệu là $\mathbb{F}_p$. Nó có đúng $p$ phần tử. Chứng minh cũng cho thấy mỗi hàng của bảng nhân của $\mathbb{F}_p$ (trừ hàng của $0$) là một hoán vị của $0,1,\dots,p-1$.

:::example Nghịch đảo trong F_7
Hàng của $3$ trong bảng nhân của $\mathbb{F}_7$ là

$$3\cdot0=0,\ 3\cdot1=3,\ 3\cdot2=6,\ 3\cdot3=9\equiv2,\ 3\cdot4=12\equiv5,\ 3\cdot5=15\equiv1,\ 3\cdot6=18\equiv4.$$

Mỗi thặng dư xuất hiện đúng một lần, và số $1$ nằm ở cột $5$, nên $3^{-1}=5$. Đọc vị trí của số $1$ trong mọi hàng cho bảng nghịch đảo:

| $a$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $a^{-1}$ | 1 | 4 | 5 | 2 | 3 | 6 |

Kiểm tra: $2\cdot4=8=7+1$ và $6\cdot6=36=5\cdot7+1$. Bây giờ giải $3x+2=6$ trong $\mathbb{F}_7$. Trừ $2$: $3x=4$. Nhân với $3^{-1}=5$: $x=20\equiv6$. Kiểm tra: $3\cdot6+2=20=2\cdot7+6$.

### Đặc số

:::definition Đặc số
**Đặc số** của một trường $F$ là số nguyên nhỏ nhất $n\ge1$ sao cho $1+1+\dots+1=0$ ($n$ số hạng). Nếu không có $n$ như vậy, đặc số bằng $0$.

$\mathbb{Q}$, $\mathbb{R}$ và $\mathbb{C}$ có đặc số $0$. $\mathbb{F}_p$ có đặc số $p$, vì cộng $1$ với chính nó $p$ lần cho $p\equiv0$. Trong $\mathbb{F}_2$ ta có $1+1=0$, nên $-1=1$ và phép trừ trùng với phép cộng.

:::theorem Đặc số bằng 0 hoặc là số nguyên tố
Nếu một trường $F$ có đặc số $n\ge1$ thì $n$ là số nguyên tố.

:::proof
Viết $n\cdot1$ cho tổng của $n$ bản sao của $1$. Đặc số không bằng $1$, vì $1\neq0$. Giả sử $n=ab$ với $1<a,b<n$. Theo luật phân phối $(a\cdot1)(b\cdot1)=(ab)\cdot1=0$. Một trường không có ước của không, nên $a\cdot1=0$ hoặc $b\cdot1=0$. Cả hai trường hợp đều mâu thuẫn với tính nhỏ nhất của $n$.

Trong đặc số $p$, mọi phần tử thỏa mãn $p\cdot x=(p\cdot1)x=0$.

### Đại số tuyến tính trên mọi trường

Phép khử Gauss trong bài [Giải hệ phương trình bằng phép khử](#elimination) chỉ dùng bốn phép toán trên các phần tử: cộng, trừ, nhân, và chia cho một phần tử trụ khác không. Cả bốn phép toán đều có trong mọi trường. Vì vậy mọi thứ xây dựng từ phép khử đều đúng trên một trường $F$ bất kỳ: dạng bậc thang, hạng và hạt nhân trong bài [Hạng và hạt nhân](#rank), cơ sở và số chiều, định lý hạng–số chiều hạt nhân, và quy tắc một ma trận vuông khả nghịch đúng khi định thức của nó khác không.

:::example Phép khử trên F_3
Lấy ma trận nguyên

$$A=\begin{bmatrix}1&1&1\\1&2&0\\2&0&1\end{bmatrix}.$$

Trên $\mathbb{Q}$, khai triển theo hàng thứ nhất:

$$\det A=1(2\cdot1-0\cdot0)-1(1\cdot1-0\cdot2)+1(1\cdot0-2\cdot2)=2-1-4=-3.$$

Vậy $A$ có hạng $3$ trên $\mathbb{Q}$. Bây giờ rút gọn các phần tử modulo $3$ và khử trên $\mathbb{F}_3$. Thay hàng 2 bằng hàng 2 trừ hàng 1, và hàng 3 bằng hàng 3 trừ $2\times$ hàng 1:

$$\begin{bmatrix}1&1&1\\0&1&-1\\0&-2&-1\end{bmatrix}\equiv\begin{bmatrix}1&1&1\\0&1&2\\0&1&2\end{bmatrix}\pmod 3.$$

Thay hàng 3 bằng hàng 3 trừ hàng 2:

$$\begin{bmatrix}1&1&1\\0&1&2\\0&0&0\end{bmatrix}.$$

Có hai phần tử trụ, nên $A$ có hạng $2$ trên $\mathbb{F}_3$. Theo định lý hạng–số chiều hạt nhân, hạt nhân trên $\mathbb{F}_3$ có số chiều $3-2=1$. Thế ngược với $x_3=1$: hàng 2 cho $x_2=-2\equiv1$, và hàng 1 cho $x_1=-x_2-x_3=-2\equiv1$. Vậy hạt nhân được sinh bởi $(1,1,1)$. Kiểm tra trên các số nguyên: $A(1,1,1)^T=(3,3,3)^T$, bằng $0$ modulo $3$.

:::theorem Định thức giao hoán với phép rút gọn
Cho $A$ là một ma trận nguyên vuông và $p$ là một số nguyên tố. Ký hiệu $\bar A$ là ma trận trên $\mathbb{F}_p$ thu được bằng cách rút gọn mỗi phần tử modulo $p$. Khi đó $\det\bar A=\det A\bmod p$. Do đó $\bar A$ khả nghịch trên $\mathbb{F}_p$ khi và chỉ khi $p$ không chia hết $\det A$.

:::proof
Định thức là một tổng các tích có dấu của các phần tử. Phép rút gọn modulo $p$ là một đồng cấu vành $\mathbb{Z}\to\mathbb{F}_p$, nên nó bảo toàn mọi tổng và tích trong công thức đó.

Trong ví dụ, $\det A=-3$ chia hết cho $3$, nên hạng trên $\mathbb{F}_3$ buộc phải giảm. Trên $\mathbb{F}_2$ hay $\mathbb{F}_5$, $-3\not\equiv0$ và hạng vẫn là $3$.

:::example Cùng một ma trận trên Q và trên F_2
Cho

$$B=\begin{bmatrix}1&1\\1&-1\end{bmatrix},\qquad\det B=1\cdot(-1)-1\cdot1=-2.$$

Trên $\mathbb{Q}$, $\det B\neq0$, nên $B$ có hạng $2$. Trên $\mathbb{F}_2$, $-1=1$, nên

$$\bar B=\begin{bmatrix}1&1\\1&1\end{bmatrix}.$$

Hai hàng bằng nhau và khác không, nên $\bar B$ có hạng $1$. Điều này khớp với định lý: $2$ chia hết $-2$. Trên $\mathbb{F}_3$, $-2\equiv1\neq0$ và hạng bằng $2$.

:::note Vì sao điều này quan trọng về sau
Cùng lập luận đó cho thấy tổng quát rằng hạng của một ma trận nguyên trên $\mathbb{F}_p$ không vượt quá hạng của nó trên $\mathbb{Q}$, và giảm đúng khi $p$ chia hết mọi định thức con cỡ $r\times r$, trong đó $r$ là hạng trên $\mathbb{Q}$ (bài [Định thức và định thức con](#minors)). Chặng hình học tensor số học dựa vào điều này: cận dưới của nó đọc ra từ tính chia hết của định thức cho một số nguyên tố (bài [Bước 2 · Tính chia hết cho cận dưới](#lower)), dùng ma trận trên $\mathbb{Z}_p$ (bài [Ma trận trên Z_p và tính chia hết của định thức](#padicmatrix)). Bài [Môđun trên Z và dạng chuẩn Smith](#modules) cho hạng chính xác trên mọi $\mathbb{F}_p$ cùng một lúc.

:::check
Nghịch đảo của $4$ trong $\mathbb{F}_{11}$ là gì?
Nhân $4$ với $1,2,3,\dots$ cho đến khi số dư modulo $11$ bằng $1$.
$4\cdot3=12=11+1$, nên $4^{-1}=3$.
3

:::exercise
Giải hệ $2x+y=1$, $x+2y=0$ trên $\mathbb{F}_5$ và trên $\mathbb{F}_3$.
Định thức là $2\cdot2-1\cdot1=3$. Trên trường nào trong hai trường này nó bằng không?
Trên $\mathbb{F}_5$: phương trình thứ hai cho $x=-2y=3y$; thế vào, $6y+y=7y\equiv2y=1$, nên $y=2^{-1}=3$ (vì $2\cdot3=6\equiv1$) và $x=9\equiv4$. Kiểm tra: $2\cdot4+3=11\equiv1$ và $4+2\cdot3=10\equiv0$. Trên $\mathbb{F}_3$ định thức $3\equiv0$: hai lần phương trình thứ hai là $2x+4y\equiv2x+y=0$, mâu thuẫn với $2x+y=1$. Vậy hệ vô nghiệm trên $\mathbb{F}_3$.

:::exercise
Chứng minh rằng $(a+b)^2=a^2+b^2$ với mọi $a,b$ trong một trường đặc số $2$, và kiểm tra với $a=b=1$ trong $\mathbb{F}_2$.
Khai triển bằng luật phân phối; $2ab$ bằng bao nhiêu?
$(a+b)^2=a^2+ab+ba+b^2=a^2+2ab+b^2$, và $2ab=(1+1)ab=0\cdot ab=0$ trong đặc số $2$. Vậy $(a+b)^2=a^2+b^2$. Với $a=b=1$ trong $\mathbb{F}_2$: $(1+1)^2=0^2=0$ và $1^2+1^2=1+1=0$.

### Tóm tắt

- Một trường là một vành trong đó mọi phần tử khác không đều khả nghịch; $\mathbb{Q},\mathbb{R},\mathbb{C}$ là trường còn $\mathbb{Z}$ thì không.
- $\mathbb{Z}/n\mathbb{Z}$ là một trường đúng khi $n$ là số nguyên tố; chứng minh cho $p$ nguyên tố dùng định lý Lagrange, không dùng thuật toán Euclid.
- Đặc số của một trường bằng $0$ hoặc là một số nguyên tố $p$; $\mathbb{F}_p$ có đặc số $p$.
- Phép khử, hạng, hạt nhân và định thức đúng trên mọi trường, và $\det\bar A=\det A\bmod p$.
- Cùng một ma trận nguyên có thể có hạng trên $\mathbb{F}_p$ nhỏ hơn hạng trên $\mathbb{Q}$, đúng khi $p$ chia hết các định thức liên quan.

Bài tiếp theo nghiên cứu các đa thức với hệ số trong một trường $F$, dùng phép chia cho hệ số cao nhất khác không mà trường cho phép.

## Vành đa thức và tính bất khả quy | polynomials | Polynomial rings and irreducibility | Established

Bài này nghiên cứu các đa thức với hệ số trong một trường $F$, chẳng hạn $\mathbb{Q}$ hoặc $\mathbb{F}_p$ từ [trường](#fields). Các đa thức tạo thành một vành giao hoán, như trong [vành](#rings), và có thể chia có dư giống như các số nguyên. Từ một sự kiện duy nhất này ta thu được định lý nhân tử, một chặn trên cho số nghiệm, một tiêu chuẩn bất khả quy cho bậc 2 và 3, và một cách xây dựng các trường hữu hạn mới.

### Vành F[x]

:::definition Vành đa thức
Cho $F$ là một trường. Một **đa thức** trên $F$ là một biểu thức $f=a_dx^d+\dots+a_1x+a_0$ với các hệ số $a_i\in F$. Tập mọi biểu thức như vậy, với phép cộng và phép nhân thông thường, là **vành đa thức** $F[x]$. Nếu $a_d\neq0$ thì **bậc** của $f$ là $\deg f=d$ và $a_d$ là **hệ số cao nhất** của nó; $f$ là **đơn khởi** (monic) nếu $a_d=1$. Đa thức không không có bậc.

Hai đa thức bằng nhau khi mọi hệ số của chúng bằng nhau. Các hệ số được tính trong $F$. Ví dụ, trong $\mathbb{F}_3[x]$,

$$(x+1)(x+2)=x^2+3x+2=x^2+2,$$

vì $3=0$ trong $\mathbb{F}_3$.

Nếu $f$ và $g$ khác không, hệ số cao nhất của $fg$ là tích của hai hệ số cao nhất. Một trường không có ước của không, nên tích này khác không, và

$$\deg(fg)=\deg f+\deg g.$$

Đặc biệt $F[x]$ là một miền nguyên, và các phần tử khả nghịch của nó là các hằng số khác không: nếu $fg=1$ thì $\deg f+\deg g=0$.

:::warning Hệ số không nằm trong một trường
Trên $\mathbb{Z}/4\mathbb{Z}$, vốn không phải là trường, ta có $(2x+1)(2x+1)=4x^2+4x+1=1$. Hai đa thức bậc 1 nhân với nhau cho một đa thức bậc 0, và $2x+1$ khả nghịch. Công thức bậc cần một vành không có ước của không.

### Phép chia có dư

:::theorem Phép chia có dư
Cho $f,g\in F[x]$ với $g\neq0$. Tồn tại duy nhất $q,r\in F[x]$ với $f=qg+r$ và hoặc $r=0$ hoặc $\deg r<\deg g$.

:::proof
Sự tồn tại: nếu $\deg f\ge\deg g$, gọi $a$ và $b$ là hệ số cao nhất của $f$ và $g$. Khi đó $f-\tfrac ab x^{\deg f-\deg g}g$ có bậc nhỏ hơn $f$ hoặc bằng không. Lặp lại cho đến khi bậc giảm xuống dưới $\deg g$; tổng các số hạng đã trừ đi chính là $q$. Bước này dùng $b^{-1}$, tồn tại vì $F$ là một trường. Tính duy nhất: nếu $qg+r=q'g+r'$ thì $(q-q')g=r'-r$. Nếu $q\neq q'$, vế trái có bậc ít nhất là $\deg g$, còn vế phải có bậc nhỏ hơn. Vậy $q=q'$ và $r=r'$.

:::example Phép chia trên Q
Chia $f=x^4+3x^3+2x+1$ cho $g=x^2+x+1$ trong $\mathbb{Q}[x]$. Mỗi dòng trừ đi một bội của $g$ để khử số hạng cao nhất hiện tại.

$$\begin{aligned}f-x^2g&=2x^3-x^2+2x+1,\\(2x^3-x^2+2x+1)-2x\,g&=-3x^2+1,\\(-3x^2+1)-(-3)g&=3x+4.\end{aligned}$$

Vậy $q=x^2+2x-3$ và $r=3x+4$. Kiểm tra: $(x^2+2x-3)(x^2+x+1)=x^4+3x^3-x-3$, và cộng thêm $3x+4$ được $x^4+3x^3+2x+1$.

Vì $g$ đơn khởi nên không cần chia cho hệ số nào, và các bước y hệt vẫn đúng modulo $2$. Trong $\mathbb{F}_2[x]$ các đa thức trở thành $f=x^4+x^3+1$, $q=x^2+1$ và $r=x$. Kiểm tra: $(x^2+1)(x^2+x+1)=x^4+x^3+2x^2+x+1=x^4+x^3+x+1$, và cộng thêm $x$ được $x^4+x^3+1$.

### Nghiệm và định lý nhân tử

Một phần tử $a\in F$ là một **nghiệm** của $f$ nếu $f(a)=0$.

:::theorem Định lý nhân tử
Với $f\in F[x]$ và $a\in F$: $f(a)=0$ khi và chỉ khi $x-a$ chia hết $f$.

:::proof
Chia cho $x-a$: $f=q\cdot(x-a)+r$, trong đó $r$ là hằng số vì $\deg r<1$ hoặc $r=0$. Thay $x=a$ được $f(a)=r$. Vậy $f(a)=0$ khi và chỉ khi số dư bằng không.

:::theorem Không quá d nghiệm
Một đa thức khác không bậc $d$ trên một trường có không quá $d$ nghiệm trong trường đó.

:::proof
Quy nạp theo $d$. Một hằng số khác không không có nghiệm. Nếu $\deg f=d\ge1$ và $f(a)=0$, viết $f=(x-a)q$ với $\deg q=d-1$. Nếu $b\neq a$ là một nghiệm khác thì $0=f(b)=(b-a)q(b)$. Vì $b-a\neq0$ và một trường không có ước của không nên $q(b)=0$. Vậy mọi nghiệm khác $a$ đều là nghiệm của $q$, và $q$ có không quá $d-1$ nghiệm.

:::example Một phân tích hoàn toàn trên F_3
Cho $f=x^3-x$ trong $\mathbb{F}_3[x]$. Các giá trị của nó là $f(0)=0$, $f(1)=0$ và $f(2)=8-2=6=0$. Có ba nghiệm với bậc 3, nên $f=x(x-1)(x-2)$. Kiểm tra: $x(x^2-3x+2)=x^3-3x^2+2x=x^3+2x=x^3-x$ trong $\mathbb{F}_3$.

:::warning Không đúng trên Z/8
Trên $\mathbb{Z}/8\mathbb{Z}$ đa thức $x^2-1$ có bốn nghiệm: $1^2=1$, $3^2=9\equiv1$, $5^2=25\equiv1$, $7^2=49\equiv1$. Chặn trên không còn đúng vì $\mathbb{Z}/8\mathbb{Z}$ có ước của không, chẳng hạn $2\cdot4=0$. Chặn trên về số nghiệm sẽ được dùng trong [thặng dư bậc hai](#quadres) để chứng minh tiêu chuẩn Euler.

### Đa thức bất khả quy

:::definition Đa thức bất khả quy
Một đa thức $f\in F[x]$ có bậc ít nhất 1 là **bất khả quy trên $F$** nếu không thể viết $f=gh$ với $g,h\in F[x]$ đều có bậc ít nhất 1. Ngược lại, nó là **khả quy**.

Đa thức bất khả quy đóng vai trò của số nguyên tố. Mọi đa thức bậc 1 đều bất khả quy. Chữ "trên" là quan trọng: $x^2+1$ bất khả quy trên $\mathbb{R}$ nhưng bằng $(x-i)(x+i)$ trên $\mathbb{C}$.

:::theorem Bậc 2 và 3
Một đa thức bậc 2 hoặc 3 trên $F$ là bất khả quy trên $F$ khi và chỉ khi nó không có nghiệm trong $F$.

:::proof
Nếu $f=gh$ với cả hai nhân tử có bậc ít nhất 1, tổng các bậc là 2 hoặc 3, nên một nhân tử có bậc 1, chẳng hạn $cx+e$ với $c\neq0$. Khi đó $-e/c$ là một nghiệm của $f$. Ngược lại, một nghiệm $a$ cho nhân tử bậc 1 là $x-a$ và một thương có bậc 1 hoặc 2.

Tiêu chuẩn này không còn đúng ở bậc 4: $(x^2+1)^2$ không có nghiệm hữu tỉ nhưng khả quy trên $\mathbb{Q}$.

:::example Đa thức x^2+1 trên ba trường
Thay từng phần tử vào.

| $a$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $a^2+1$ trong $\mathbb{F}_2$ | $1$ | $0$ | | | |
| $a^2+1$ trong $\mathbb{F}_3$ | $1$ | $2$ | $2$ | | |
| $a^2+1$ trong $\mathbb{F}_5$ | $1$ | $2$ | $0$ | $0$ | $2$ |

Trên $\mathbb{F}_2$ có nghiệm $1$, và $x^2+1=(x+1)^2$ vì $2x=0$. Trên $\mathbb{F}_3$ không có nghiệm, nên $x^2+1$ bất khả quy. Trên $\mathbb{F}_5$ các nghiệm là $2$ và $3$, và $(x-2)(x-3)=x^2-5x+6=x^2+1$. Trên $\mathbb{Q}$ không có nghiệm vì $a^2+1\ge1$, nên $x^2+1$ bất khả quy trên $\mathbb{Q}$.

Ở bậc 3, $x^3+x+1$ trên $\mathbb{F}_2$ có các giá trị $1$ và $3=1$, nên nó bất khả quy. Trên $\mathbb{F}_3$ nó có nghiệm $1$, vì $1+1+1=0$, và ở đó $x^3+x+1=(x-1)(x^2+x+2)$.

:::theorem Tiêu chuẩn nghiệm hữu tỉ
Cho $f=a_dx^d+\dots+a_0$ có hệ số nguyên với $a_d\neq0$. Nếu $p/q$ là một nghiệm, với $p,q$ nguyên, $q>0$ và không có ước nguyên tố chung, thì $p\mid a_0$ và $q\mid a_d$.

:::proof
Nhân $f(p/q)=0$ với $q^d$: $a_dp^d+a_{d-1}p^{d-1}q+\dots+a_0q^d=0$. Mọi số hạng trừ $a_0q^d$ đều là bội của $p$, nên $p\mid a_0q^d$. Mọi số hạng trừ $a_dp^d$ đều là bội của $q$, nên $q\mid a_dp^d$. Vì $p$ và $q$ không có ước nguyên tố chung nên $p\mid a_0$ và $q\mid a_d$; bước cuối dùng sự kiện một số nguyên tố chia hết một tích thì chia hết một trong các thừa số, được chứng minh trong [số nguyên tố](#primes).

:::example Đa thức x^3-2
Các ứng viên là $\pm1$ và $\pm2$. Các giá trị là $1-2=-1$, $-1-2=-3$, $8-2=6$ và $-8-2=-10$. Không giá trị nào bằng không, nên $x^3-2$ không có nghiệm hữu tỉ, và theo tiêu chuẩn bậc 3 nó bất khả quy trên $\mathbb{Q}$.

### Thương F[x]/(f) và các trường mới

Với $f\in F[x]$ có bậc $d\ge1$, iđêan $(f)$ gồm mọi bội của $f$, và $F[x]/(f)$ là vành thương của [vành](#rings). Theo phép chia có dư, mỗi lớp kề chứa đúng một đa thức $r$ với $r=0$ hoặc $\deg r<d$. Vì vậy các phần tử của $F[x]/(f)$ được viết là $c_0+c_1\alpha+\dots+c_{d-1}\alpha^{d-1}$, trong đó $\alpha$ là lớp kề của $x$ và $f(\alpha)=0$. Nếu $F=\mathbb{F}_p$ thì có $p^d$ phần tử.

:::theorem Thương theo một đa thức bất khả quy
Nếu $f\in F[x]$ bất khả quy thì $F[x]/(f)$ là một trường.

Ta phát biểu điều này không chứng minh; xem D. S. Dummit và R. M. Foote, *Abstract Algebra*, Chương 9. Nếu $f=gh$ khả quy, các lớp kề của $g$ và $h$ khác không và có tích bằng không, nên thương không phải là trường.

:::example Một trường có bốn phần tử
Đa thức $x^2+x+1$ bất khả quy trên $\mathbb{F}_2$: các giá trị của nó tại $0$ và $1$ là $1$ và $3=1$. Trong $\mathbb{F}_4=\mathbb{F}_2[x]/(x^2+x+1)$ các phần tử là $0,1,\alpha,\alpha+1$, và $\alpha^2=-\alpha-1=\alpha+1$. Khi đó

$$\alpha(\alpha+1)=\alpha^2+\alpha=2\alpha+1=1,\qquad(\alpha+1)^2=\alpha^2+2\alpha+1=\alpha^2+1=\alpha.$$

Bảng nhân của các phần tử khác không là:

| $\cdot$ | $1$ | $\alpha$ | $\alpha+1$ |
|---|---|---|---|
| $1$ | $1$ | $\alpha$ | $\alpha+1$ |
| $\alpha$ | $\alpha$ | $\alpha+1$ | $1$ |
| $\alpha+1$ | $\alpha+1$ | $1$ | $\alpha$ |

Mỗi hàng đều chứa $1$, nên mọi phần tử khác không đều có nghịch đảo; chẳng hạn $\alpha^{-1}=\alpha+1$. Trường này không phải là $\mathbb{Z}/4\mathbb{Z}$, nơi $2\cdot2=0$. Trong $\mathbb{F}_4$ mọi phần tử đều thỏa mãn $u+u=0$.

:::check
Trong $\mathbb{F}_4=\mathbb{F}_2[x]/(x^2+x+1)$, viết $\alpha^3$ dưới dạng $c_0+c_1\alpha$.
Dùng $\alpha^3=\alpha\cdot\alpha^2$ và $\alpha^2=\alpha+1$.
$\alpha^3=\alpha(\alpha+1)=\alpha^2+\alpha=2\alpha+1=1$, nên $\alpha^3=1$.
1

:::exercise
Xét xem $f=2x^3+x^2+x-1$ có bất khả quy trên $\mathbb{Q}$ hay không.
Liệt kê các ứng viên $p/q$ với $p\mid-1$ và $q\mid2$.
Các ứng viên là $\pm1$ và $\pm\tfrac12$. Ta có $f(1)=3$, $f(-1)=-3$ và $f(\tfrac12)=\tfrac14+\tfrac14+\tfrac12-1=0$. Vậy $\tfrac12$ là một nghiệm và $f$ khả quy: $f=(2x-1)(x^2+x+1)$, vì $(2x-1)(x^2+x+1)=2x^3+2x^2+2x-x^2-x-1=2x^3+x^2+x-1$.

:::exercise
Trong $\mathbb{F}_3[x]/(x^2+1)$, gọi $i$ là lớp kề của $x$, nên $i^2=-1$. Tính $(1+i)^2$ và nghịch đảo của $1+i$.
Để tìm nghịch đảo, giải $(1+i)(a+bi)=1$ với $a,b\in\mathbb{F}_3$.
$(1+i)^2=1+2i+i^2=2i$. Tiếp theo $(1+i)(a+bi)=(a-b)+(a+b)i$, nên $a-b=1$ và $a+b=0$. Cộng lại được $2a=1$, nên $a=2$ vì $2\cdot2=4=1$, và $b=-2=1$. Nghịch đảo là $2+i$. Kiểm tra: $(1+i)(2+i)=2+3i+i^2=2-1=1$. Trường này có $3^2=9$ phần tử, vì $x^2+1$ bất khả quy trên $\mathbb{F}_3$.

### Tóm tắt

- $F[x]$ trên một trường là một miền nguyên với $\deg(fg)=\deg f+\deg g$, và có phép chia có dư.
- $f(a)=0$ khi và chỉ khi $x-a$ chia hết $f$; một đa thức khác không bậc $d$ có không quá $d$ nghiệm trong một trường.
- Một đa thức bậc 2 hoặc 3 bất khả quy khi và chỉ khi nó không có nghiệm; tiêu chuẩn nghiệm hữu tỉ liệt kê các nghiệm hữu tỉ có thể có.
- Nếu $f$ bất khả quy thì $F[x]/(f)$ là một trường; trên $\mathbb{F}_p$ với $\deg f=d$ nó có $p^d$ phần tử.

Bài tiếp theo, [mở rộng trường](#extensions), dùng các đa thức bất khả quy làm đa thức tối tiểu và dùng $F[x]/(f)$ làm mô hình của một mở rộng trường.

## Mở rộng trường và bậc | extensions | Field extensions and degree | Established

Một mở rộng trường là một trường lớn hơn chứa một trường cho trước. Trường lớn hơn là một không gian vectơ trên trường nhỏ hơn, nên cơ sở và số chiều của [Không gian sinh, cơ sở và số chiều](#basis) cho nó một kích thước, gọi là bậc. Bài này tính bậc bằng các đa thức bất khả quy của [đa thức](#polynomials), chứng minh công thức tháp, và mô tả phép nhân với một phần tử như một ma trận có vết và định thức.

### Mở rộng như không gian vectơ

:::definition Mở rộng trường và bậc
Một **mở rộng trường** $K\supseteq F$ là một trường $K$ cùng với một trường con $F$, dùng chung phép cộng và phép nhân. Khi đó $K$ là một không gian vectơ trên $F$: các vectơ là các phần tử của $K$, và một vô hướng $c\in F$ tác động bằng phép nhân trong $K$. **Bậc** $[K:F]$ là số chiều của $K$ như một không gian vectơ trên $F$. Mở rộng là **hữu hạn** nếu số chiều này hữu hạn.

Ví dụ:

- $\mathbb{C}\supseteq\mathbb{R}$ có cơ sở $1,i$, nên $[\mathbb{C}:\mathbb{R}]=2$.
- Trường $\mathbb{F}_4=\mathbb{F}_2[x]/(x^2+x+1)$ từ [đa thức](#polynomials) có cơ sở $1,\alpha$ trên $\mathbb{F}_2$, nên $[\mathbb{F}_4:\mathbb{F}_2]=2$.
- $[K:F]=1$ khi và chỉ khi $K=F$, vì khi đó riêng $1$ đã sinh ra $K$.

### Trường Q(sqrt 2)

Đặt $\mathbb{Q}(\sqrt2)=\{a+b\sqrt2: a,b\in\mathbb{Q}\}$, một tập con của $\mathbb{R}$. Nó đóng với phép cộng, và với phép nhân vì $(\sqrt2)^2=2$:

$$(a+b\sqrt2)(c+d\sqrt2)=(ac+2bd)+(ad+bc)\sqrt2.$$

Số $\sqrt2$ là vô tỉ: theo tiêu chuẩn nghiệm hữu tỉ của [đa thức](#polynomials), một nghiệm hữu tỉ của $x^2-2$ phải là một trong các số $\pm1,\pm2$, mà bình phương của chúng là $1$ và $4$. Vậy $1,\sqrt2$ độc lập tuyến tính trên $\mathbb{Q}$: nếu $a+b\sqrt2=0$ với $b\neq0$ thì $\sqrt2=-a/b$ sẽ là số hữu tỉ; nên $b=0$ và khi đó $a=0$. Chúng sinh ra theo định nghĩa, nên chúng tạo thành một cơ sở và $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$.

Để thấy $\mathbb{Q}(\sqrt2)$ là một trường, ta cần nghịch đảo. Với $(a,b)\neq(0,0)$, số $a^2-2b^2$ khác không, vì $a^2=2b^2$ với $b\neq0$ sẽ làm $\sqrt2=\pm a/b$ là số hữu tỉ. Khi đó

$$(a+b\sqrt2)(a-b\sqrt2)=a^2-2b^2,\qquad(a+b\sqrt2)^{-1}=\frac{a}{a^2-2b^2}-\frac{b}{a^2-2b^2}\sqrt2.$$

:::example Hai nghịch đảo
Với $3+2\sqrt2$: $a^2-2b^2=9-8=1$, nên $(3+2\sqrt2)^{-1}=3-2\sqrt2$. Kiểm tra: $(3+2\sqrt2)(3-2\sqrt2)=9-8=1$.
Với $1+3\sqrt2$: $a^2-2b^2=1-18=-17$, nên $(1+3\sqrt2)^{-1}=-\tfrac1{17}+\tfrac3{17}\sqrt2$. Kiểm tra: $(1+3\sqrt2)(-1+3\sqrt2)=-1+3\sqrt2-3\sqrt2+18=17$, và chia cho $17$ được $1$.

### Phần tử đại số và đa thức tối tiểu

:::definition Phần tử đại số và đa thức tối tiểu
Cho $K\supseteq F$. Một phần tử $\alpha\in K$ là **đại số trên $F$** nếu $g(\alpha)=0$ với một $g\in F[x]$ khác không nào đó. **Đa thức tối tiểu** của $\alpha$ trên $F$ là đa thức đơn khởi $m\in F[x]$ có bậc nhỏ nhất với $m(\alpha)=0$. Ta viết $F(\alpha)$ cho trường con nhỏ nhất của $K$ chứa $F$ và $\alpha$.

:::theorem Tính chất của đa thức tối tiểu
Gọi $m$ là đa thức tối tiểu của $\alpha$ trên $F$. Khi đó $m$ bất khả quy trên $F$, và $m$ chia hết mọi $g\in F[x]$ với $g(\alpha)=0$. Đặc biệt $m$ là duy nhất.

:::proof
Nếu $m=gh$ với $g,h$ có bậc ít nhất 1 thì $g(\alpha)h(\alpha)=0$ trong trường $K$, nên $g(\alpha)=0$ hoặc $h(\alpha)=0$, với một đa thức có bậc nhỏ hơn $m$. Điều này mâu thuẫn với tính tối tiểu. Tiếp theo, nếu $g(\alpha)=0$, chia: $g=qm+r$ với $r=0$ hoặc $\deg r<\deg m$. Khi đó $r(\alpha)=g(\alpha)-q(\alpha)m(\alpha)=0$, nên $r=0$ theo tính tối tiểu. Nếu $m'$ là một đa thức đơn khởi khác có cùng bậc nhỏ nhất thì $m\mid m'$ và cả hai đều đơn khởi cùng bậc, nên $m'=m$.

Ngược lại, một đa thức đơn khởi bất khả quy nhận $\alpha$ làm nghiệm chính là đa thức tối tiểu: đa thức tối tiểu chia hết nó, và một đa thức bất khả quy không có ước đơn khởi bậc ít nhất 1 nào khác chính nó.

:::theorem Bậc của một mở rộng đơn
Nếu đa thức tối tiểu $m$ của $\alpha$ trên $F$ có bậc $d$ thì $1,\alpha,\dots,\alpha^{d-1}$ là một cơ sở của $F(\alpha)$ trên $F$, nên $[F(\alpha):F]=d$. Hơn nữa $F(\alpha)\cong F[x]/(m)$, với $\alpha$ tương ứng với lớp kề của $x$.

Ta phát biểu điều này không chứng minh; xem D. S. Dummit và R. M. Foote, *Abstract Algebra*, Mục 13.1.

:::example Ba đa thức tối tiểu
- $\sqrt2$ trên $\mathbb{Q}$: $x^2-2$ đơn khởi, nhận $\sqrt2$ làm nghiệm, và không có nghiệm hữu tỉ, nên nó bất khả quy và $[\mathbb{Q}(\sqrt2):\mathbb{Q}]=2$.
- $\sqrt[3]2$ trên $\mathbb{Q}$: $x^3-2$ bất khả quy trên $\mathbb{Q}$ theo [đa thức](#polynomials), nên $[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}]=3$ với cơ sở $1,\sqrt[3]2,\sqrt[3]4$.
- $i$ trên $\mathbb{R}$: $x^2+1$ không có nghiệm thực, nên $[\mathbb{C}:\mathbb{R}]=[\mathbb{R}(i):\mathbb{R}]=2$.

### Công thức tháp

:::theorem Công thức tháp
Cho các trường $F\subseteq K\subseteq L$ với $[K:F]$ và $[L:K]$ hữu hạn. Nếu $u_1,\dots,u_m$ là một cơ sở của $K$ trên $F$ và $v_1,\dots,v_n$ là một cơ sở của $L$ trên $K$ thì $mn$ tích $u_iv_j$ tạo thành một cơ sở của $L$ trên $F$. Do đó $[L:F]=[L:K]\,[K:F]$.

:::proof
Tính sinh: mỗi $\ell\in L$ có dạng $\ell=\sum_jk_jv_j$ với $k_j\in K$, và mỗi $k_j=\sum_ia_{ij}u_i$ với $a_{ij}\in F$. Vậy $\ell=\sum_{i,j}a_{ij}u_iv_j$. Tính độc lập: nếu $\sum_{i,j}a_{ij}u_iv_j=0$ với $a_{ij}\in F$, nhóm lại thành $\sum_j\big(\sum_ia_{ij}u_i\big)v_j=0$. Các tổng bên trong nằm trong $K$, và các $v_j$ độc lập trên $K$, nên mỗi tổng bên trong bằng $0$. Các $u_i$ độc lập trên $F$, nên mọi $a_{ij}=0$.

:::example Trường Q(sqrt 2, sqrt 3)
Đặt $K=\mathbb{Q}(\sqrt2)$ và $L=K(\sqrt3)$. Ta chứng minh $\sqrt3\notin K$. Giả sử $\sqrt3=a+b\sqrt2$ với $a,b\in\mathbb{Q}$. Bình phương được $3=(a^2+2b^2)+2ab\sqrt2$. Vì $1,\sqrt2$ độc lập nên $2ab=0$ và $a^2+2b^2=3$. Nếu $b=0$ thì $a^2=3$, nhưng $x^2-3$ không có nghiệm hữu tỉ (ứng viên $\pm1,\pm3$, bình phương $1,9$). Nếu $a=0$ thì $b^2=\tfrac32$, nên $(2b)^2=6$, nhưng $x^2-6$ không có nghiệm hữu tỉ (ứng viên $\pm1,\pm2,\pm3,\pm6$, bình phương $1,4,9,36$).

Vậy $x^2-3$ không có nghiệm trong $K$; theo tiêu chuẩn bậc 2 nó bất khả quy trên $K$, và $[L:K]=2$. Công thức tháp cho

$$[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}]=2\cdot2=4,$$

với cơ sở $1\cdot1,\ \sqrt2\cdot1,\ 1\cdot\sqrt3,\ \sqrt2\cdot\sqrt3$, tức là $1,\sqrt2,\sqrt3,\sqrt6$.

Công thức tháp cũng ngăn cấm một số bao hàm. Nếu $F\subseteq K\subseteq L$ là hữu hạn thì $[K:F]$ chia hết $[L:F]$.

### Phép nhân như một ma trận: vết và chuẩn

Cho $K\supseteq F$ hữu hạn và $\alpha\in K$. Ánh xạ $m_\alpha:K\to K$, $x\mapsto\alpha x$, là $F$-tuyến tính: $\alpha(x+y)=\alpha x+\alpha y$ và $\alpha(cx)=c(\alpha x)$ với $c\in F$. Chọn một cơ sở sẽ biến nó thành một ma trận vuông, như trong [Ma trận như một ánh xạ](#maps).

:::definition Vết và chuẩn
Với một mở rộng hữu hạn $K\supseteq F$ và $\alpha\in K$, **vết** $\operatorname{Tr}_{K/F}(\alpha)$ và **chuẩn** (norm) $N_{K/F}(\alpha)$ là vết và định thức của ma trận của $m_\alpha$ trong một cơ sở bất kỳ của $K$ trên $F$.

Một phép đổi cơ sở thay ma trận $M$ bằng $P^{-1}MP$, có cùng vết và cùng định thức, nên các đại lượng này không phụ thuộc vào cơ sở. Vì $m_{\alpha\beta}=m_\alpha m_\beta$ và định thức của một tích ma trận bằng tích các định thức ([định thức](#minors)), ta có $N(\alpha\beta)=N(\alpha)N(\beta)$.

:::example Vết và chuẩn trong Q(sqrt 2)
Dùng cơ sở $1,\sqrt2$ và $\alpha=a+b\sqrt2$. Khi đó $\alpha\cdot1=a+b\sqrt2$ và $\alpha\cdot\sqrt2=2b+a\sqrt2$. Các vectơ tọa độ là các cột:

$$M_\alpha=\begin{bmatrix}a&2b\\b&a\end{bmatrix},\qquad\operatorname{Tr}(\alpha)=2a,\qquad N(\alpha)=a^2-2b^2.$$

Vết $2a$ là tổng $(a+b\sqrt2)+(a-b\sqrt2)$ dùng trong [vết](#trace). Chuẩn $a^2-2b^2$ là tích $(a+b\sqrt2)(a-b\sqrt2)$, chính là mẫu số trong công thức nghịch đảo ở trên. Với $3+2\sqrt2$ vết là $6$ và chuẩn là $1$; với $1+3\sqrt2$ vết là $2$ và chuẩn là $-17$. Với $\alpha=\sqrt2$ ($a=0$, $b=1$) đa thức đặc trưng của $M_\alpha$ là $x^2-2$, chính là đa thức tối tiểu của nó.

:::definition Trường số
Một **trường số** là một mở rộng hữu hạn của $\mathbb{Q}$.

Các ví dụ là $\mathbb{Q}(\sqrt2)$, $\mathbb{Q}(i)$, $\mathbb{Q}(\sqrt[3]2)$ và $\mathbb{Q}(\sqrt2,\sqrt3)$, có bậc lần lượt là 2, 2, 3 và 4. Trường số là bối cảnh của [vành số nguyên](#integers), [vết](#trace) và [các chỗ](#places).

:::check
Chuẩn $N(5+2\sqrt2)$ từ $\mathbb{Q}(\sqrt2)$ xuống $\mathbb{Q}$ bằng bao nhiêu?
Dùng $N(a+b\sqrt2)=a^2-2b^2$.
$N=25-2\cdot4=25-8=17$.
17

:::exercise
Đặt $\theta=\sqrt[3]2$ và dùng cơ sở $1,\theta,\theta^2$ của $\mathbb{Q}(\theta)$. Viết ma trận của $m_\theta$ và tính $\operatorname{Tr}(\theta)$ và $N(\theta)$.
Tính $\theta\cdot1$, $\theta\cdot\theta$ và $\theta\cdot\theta^2=\theta^3=2$ theo tọa độ.
Các ảnh là $\theta=(0,1,0)$, $\theta^2=(0,0,1)$ và $2=(2,0,0)$, nên $M_\theta=\begin{bmatrix}0&0&2\\1&0&0\\0&1&0\end{bmatrix}$. Vết là $0+0+0=0$. Khai triển theo hàng đầu, $\det M_\theta=2\cdot(1\cdot1-0\cdot0)=2$, nên $N(\theta)=2$.

:::exercise
Chứng minh rằng $\sqrt2\notin\mathbb{Q}(\sqrt[3]2)$.
Nếu ngược lại, hãy xét $\mathbb{Q}\subseteq\mathbb{Q}(\sqrt2)\subseteq\mathbb{Q}(\sqrt[3]2)$.
Nếu $\sqrt2\in\mathbb{Q}(\sqrt[3]2)$ thì $\mathbb{Q}(\sqrt2)\subseteq\mathbb{Q}(\sqrt[3]2)$, vì vế phải là một trường chứa $\mathbb{Q}$ và $\sqrt2$. Công thức tháp cho $[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}]=[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}(\sqrt2)]\cdot[\mathbb{Q}(\sqrt2):\mathbb{Q}]$, tức là $3=[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}(\sqrt2)]\cdot2$. Nhưng $2$ không chia hết $3$, mâu thuẫn.

### Tóm tắt

- Một mở rộng $K\supseteq F$ là một không gian vectơ trên $F$; số chiều của nó là bậc $[K:F]$.
- Một phần tử đại số có duy nhất một đa thức tối tiểu đơn khởi bất khả quy, và $[F(\alpha):F]$ bằng bậc của đa thức đó.
- Công thức tháp: $[L:F]=[L:K][K:F]$, với các tích của phần tử cơ sở làm cơ sở; chẳng hạn $[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}]=4$.
- Phép nhân với $\alpha$ là một ánh xạ tuyến tính; vết và định thức của nó là vết và chuẩn của $\alpha$, và chuẩn có tính nhân.
- Một trường số là một mở rộng hữu hạn của $\mathbb{Q}$.

Bài tiếp theo, [môđun](#modules), giữ nguyên đại số tuyến tính nhưng thay trường vô hướng bằng các số nguyên.

## Môđun trên Z và dạng chuẩn Smith | modules | Modules over Z and the Smith normal form | Established

Một môđun là một không gian vectơ mà các vô hướng lấy từ một vành thay vì một trường. Bài này làm việc với vành $\mathbb{Z}$, nên nó kết hợp các nhóm abel của [nhóm](#groups) và các iđêan của [vành](#rings) với phép khử của [Giải hệ phương trình bằng phép khử](#elimination). Trên $\mathbb{Z}$ ta không được chia cho $2$, và phép khử kết thúc ở dạng chuẩn Smith, mô tả mọi thương $\mathbb{Z}^m/A\mathbb{Z}^n$ và hạng của $A$ modulo mọi số nguyên tố cùng một lúc.

### Nhóm abel như Z-môđun

:::definition Môđun
Cho $R$ là một vành giao hoán có $1$. Một **$R$-môđun** là một nhóm abel $(M,+)$ cùng với một phép nhân vô hướng $R\times M\to M$, $(r,m)\mapsto rm$, sao cho với mọi $r,s\in R$ và $m,n\in M$: $r(m+n)=rm+rn$, $(r+s)m=rm+sm$, $(rs)m=r(sm)$ và $1m=m$. Một **môđun con** là một nhóm con $N\subseteq M$ với $rN\subseteq N$ với mọi $r\in R$.

Một môđun trên một trường chính là một không gian vectơ. Trên $\mathbb{Z}$ không có gì để chọn: trong mọi nhóm abel, $3m$ phải bằng $m+m+m$, và $(-3)m=-(m+m+m)$. Vì vậy mọi nhóm abel là một $\mathbb{Z}$-môđun theo đúng một cách, và môđun con cũng chính là nhóm con.

Các ví dụ về $\mathbb{Z}$-môđun:

- $\mathbb{Z}^n$, các vectơ cột với phần tử nguyên.
- $\mathbb{Z}/n\mathbb{Z}$, các thặng dư modulo $n$ với phép cộng.
- Các tổng trực tiếp như $\mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/4\mathbb{Z}$, gồm các cặp $(a,b)$ cộng theo từng tọa độ.

:::warning Xoắn
Trong $\mathbb{Z}/2\mathbb{Z}$ ta có $2\cdot1=0$ với $2\neq0$ và $1\neq0$. Trong một không gian vectơ, $cv=0$ với $c\neq0$ kéo theo $v=0$. Vì vậy $\mathbb{Z}/2\mathbb{Z}$ không có cơ sở trên $\mathbb{Z}$, và một môđun không nhất thiết giống $R^n$. Một phần tử $m$ với $cm=0$ cho một $c\in\mathbb{Z}$ khác không nào đó được gọi là phần tử **xoắn** (torsion).

Một môđun con của $\mathbb{Z}$ là một nhóm con đóng với phép nhân với số nguyên, tức là chính là một iđêan của vành $\mathbb{Z}$. Theo [vành](#rings), mọi iđêan của $\mathbb{Z}$ đều là iđêan chính, nên các môđun con của $\mathbb{Z}$ đúng là các tập $n\mathbb{Z}=\{nk:k\in\mathbb{Z}\}$ với $n\ge0$.

### Lưới và phép đổi cơ sở nguyên

Cho $A$ là một ma trận nguyên cỡ $m\times n$. Các cột của nó sinh ra môđun con $A\mathbb{Z}^n=\{Ax:x\in\mathbb{Z}^n\}$ của $\mathbb{Z}^m$, tập các tổ hợp nguyên của các cột. Khi các cột độc lập trên $\mathbb{Q}$, một môđun con như vậy được gọi là một **lưới** (lattice). Ta muốn hiểu nhóm thương $\mathbb{Z}^m/A\mathbb{Z}^n$, gọi là **đối hạt nhân** (cokernel) của $A$.

:::definition Nhóm GL_n(Z)
$GL_n(\mathbb{Z})$ là nhóm các ma trận nguyên cỡ $n\times n$, gồm những ma trận $U$ có nghịch đảo với các phần tử nguyên.

:::note Ký hiệu
- $M_n(\mathbb{Z})$ là tập các ma trận $n\times n$ có phần tử nguyên.
- **Ước chung lớn nhất** (gcd) của một số số nguyên là số nguyên dương lớn nhất mà mọi số đó đều chia hết cho nó.
- Nhãn trên mũi tên ghi lại một phép biến đổi. $R_2-3R_1$ thay hàng $2$ bằng hàng $2$ trừ $3$ lần hàng $1$. $C_2-2C_1$ làm tương tự với các cột. $R_2\leftrightarrow R_3$ đổi chỗ hàng $2$ và hàng $3$.
- $\bigoplus_iM_i$ là tổng trực tiếp $M_1\oplus M_2\oplus\cdots$ của tất cả các $M_i$.

Một ma trận $U\in M_n(\mathbb{Z})$ thuộc $GL_n(\mathbb{Z})$ khi và chỉ khi $\det U=\pm1$. Nếu $UU^{-1}=I$ với cả hai đều nguyên thì $\det U\cdot\det U^{-1}=1$ với cả hai là số nguyên, nên $\det U=\pm1$. Ngược lại, công thức phụ hợp $U^{-1}=(\det U)^{-1}\operatorname{adj}U$ có các phần tử nguyên khi $\det U=\pm1$, vì các phần tử của $\operatorname{adj}U$ là các định thức con cấp $(n-1)\times(n-1)$ có dấu của $U$, như trong [định thức con](#minors). Ví dụ

$$U=\begin{bmatrix}2&1\\1&1\end{bmatrix},\quad\det U=1,\quad U^{-1}=\begin{bmatrix}1&-1\\-1&2\end{bmatrix}.$$

Các **phép biến đổi sơ cấp nguyên** trên hàng là: đổi chỗ hai hàng; cộng một bội nguyên của một hàng vào hàng khác; nhân một hàng với $-1$. Mỗi phép là phép nhân bên trái với một ma trận trong $GL_m(\mathbb{Z})$, và các phép tương tự trên cột là phép nhân bên phải với một ma trận trong $GL_n(\mathbb{Z})$. Không được chia một hàng cho $2$, vì $\operatorname{diag}(\tfrac12,1)$ không nguyên.

Các phép biến đổi cột thay các phần tử sinh của $A\mathbb{Z}^n$ bằng các phần tử sinh khác của cùng môđun con. Các phép biến đổi hàng đổi cơ sở của $\mathbb{Z}^m$. Không phép nào làm thay đổi đối hạt nhân, sai khác một đẳng cấu: nếu $U\in GL_m(\mathbb{Z})$ và $V\in GL_n(\mathbb{Z})$ thì $x\mapsto Ux$ cảm sinh một đẳng cấu $\mathbb{Z}^m/A\mathbb{Z}^n\cong\mathbb{Z}^m/(UAV)\mathbb{Z}^n$.

### Dạng chuẩn Smith

:::theorem Dạng chuẩn Smith
Với mọi ma trận nguyên cỡ $m\times n$, ký hiệu là $A$, tồn tại $U\in GL_m(\mathbb{Z})$ và $V\in GL_n(\mathbb{Z})$ sao cho $UAV$ bằng không trừ các phần tử đường chéo $d_1,\dots,d_r>0$ ở $r$ vị trí đầu, và $d_1\mid d_2\mid\dots\mid d_r$. Các số $r$ và $d_1,\dots,d_r$, gọi là các **nhân tử bất biến**, được xác định duy nhất bởi $A$. Hơn nữa, $d_1d_2\cdots d_k$ bằng ước chung lớn nhất của mọi định thức con cấp $k\times k$ của $A$ với $k\le r$, và mọi định thức con có cấp lớn hơn $r$ đều bằng không.

Ta phát biểu điều này không chứng minh; xem D. S. Dummit và R. M. Foote, *Abstract Algebra*, Chương 12. Sự tồn tại suy ra từ một thuật toán. Đưa một phần tử có giá trị tuyệt đối khác không nhỏ nhất về góc trên bên trái. Dùng phép chia có dư để trừ các bội nguyên của hàng đầu và cột đầu khỏi các hàng và cột khác; mọi số dư khác không đều nhỏ hơn phần tử góc, nên đưa nó về góc và lặp lại. Phần tử góc giảm sau mỗi lần, nên quá trình dừng khi hàng đầu và cột đầu bằng không trừ phần tử góc. Nếu phần tử góc không chia hết một phần tử nào đó khác, cộng hàng của phần tử đó vào hàng đầu và lặp lại. Sau đó tiếp tục với ma trận nhỏ hơn còn lại.

:::example Một ma trận 2×2
Cho $A=\begin{bmatrix}2&4\\6&8\end{bmatrix}$. Phần tử góc $2$ chia hết mọi phần tử.

$$\begin{bmatrix}2&4\\6&8\end{bmatrix}\xrightarrow{R_2-3R_1}\begin{bmatrix}2&4\\0&-4\end{bmatrix}\xrightarrow{C_2-2C_1}\begin{bmatrix}2&0\\0&-4\end{bmatrix}\xrightarrow{-R_2}\begin{bmatrix}2&0\\0&4\end{bmatrix}.$$

Vậy $d_1=2$ và $d_2=4$. Kiểm tra bằng định thức con: ước chung lớn nhất của các phần tử $2,4,6,8$ là $2=d_1$, và định thức con cấp $2\times2$ duy nhất là $16-24=-8$, nên $d_1d_2=8$.

:::example Một ma trận 3×3
Cho

$$A=\begin{bmatrix}2&4&4\\-6&6&12\\10&-4&-16\end{bmatrix}.$$

Khử cột đầu bằng $R_2+3R_1$ và $R_3-5R_1$, rồi khử hàng đầu bằng $C_2-2C_1$ và $C_3-2C_1$:

$$A\to\begin{bmatrix}2&4&4\\0&18&24\\0&-24&-36\end{bmatrix}\to\begin{bmatrix}2&0&0\\0&18&24\\0&-24&-36\end{bmatrix}.$$

Bây giờ làm việc với khối dưới bên phải, ký hiệu $R_2,R_3$ và $C_2,C_3$ là các hàng và cột của $A$:

$$\begin{bmatrix}18&24\\-24&-36\end{bmatrix}\xrightarrow{R_3+R_2}\begin{bmatrix}18&24\\-6&-12\end{bmatrix}\xrightarrow{R_2\leftrightarrow R_3,\ -R_2}\begin{bmatrix}6&12\\18&24\end{bmatrix}\xrightarrow{R_3-3R_2}\begin{bmatrix}6&12\\0&-12\end{bmatrix}\xrightarrow{C_3-2C_2,\ -R_3}\begin{bmatrix}6&0\\0&12\end{bmatrix}.$$

Vậy dạng chuẩn Smith là $\operatorname{diag}(2,6,12)$, và $2\mid6\mid12$. Kiểm tra bằng định thức con: ước chung lớn nhất của chín phần tử là $2=d_1$. Chín định thức con cấp $2\times2$ là $36,48,24,-48,-72,-48,-36,-24,-48$, có ước chung lớn nhất $12=d_1d_2$. Khai triển theo hàng đầu,

$$\det A=2(-96+48)-4(96-120)+4(24-60)=-96+96-144=-144,$$

và $d_1d_2d_3=2\cdot6\cdot12=144$.

```python
from itertools import combinations
from math import gcd

def det(M):
    # Khai triển Laplace theo hàng đầu (đủ dùng cho ma trận nhỏ)
    if len(M) == 1:
        return M[0][0]
    return sum((-1) ** j * M[0][j] * det([row[:j] + row[j + 1:] for row in M[1:]])
               for j in range(len(M)))

def invariant_factors(A):
    # d_k = (ƯCLN các định thức con cấp k) / (ƯCLN các định thức con cấp k-1)
    m, n = len(A), len(A[0])
    factors, prev = [], 1
    for k in range(1, min(m, n) + 1):
        g = 0
        for rows in combinations(range(m), k):
            for cols in combinations(range(n), k):
                g = gcd(g, det([[A[i][j] for j in cols] for i in rows]))
        if g == 0:
            break
        factors.append(g // prev)
        prev = g
    return factors

print(invariant_factors([[2, 4], [6, 8]]))      # [2, 4]
A = [[2, 4, 4], [-6, 6, 12], [10, -4, -16]]
d = invariant_factors(A)
print(d)                                        # [2, 6, 12]
for p in (2, 3, 5):
    print(p, sum(1 for x in d if x % p != 0))   # hạng của A modulo p: 0, 1, 3
```

### Cấu trúc của đối hạt nhân

:::theorem Đối hạt nhân của một ma trận nguyên
Nếu $A$ có cỡ $m\times n$ với các nhân tử bất biến $d_1,\dots,d_r$ thì

$$\mathbb{Z}^m/A\mathbb{Z}^n\cong\mathbb{Z}/d_1\mathbb{Z}\oplus\dots\oplus\mathbb{Z}/d_r\mathbb{Z}\oplus\mathbb{Z}^{m-r}.$$

:::proof
Theo mục trước, đối hạt nhân của $A$ đẳng cấu với đối hạt nhân của $D=UAV$. Môđun con $D\mathbb{Z}^n$ gồm các vectơ có tọa độ thứ $i$ là bội của $d_i$ với $i\le r$ và các tọa độ còn lại bằng $0$. Do đó thương tách theo từng tọa độ thành $\mathbb{Z}/d_i\mathbb{Z}$ với $i\le r$ và $\mathbb{Z}$ với $i>r$.

Với $A=\begin{bmatrix}2&4\\6&8\end{bmatrix}$, đối hạt nhân là $\mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/4\mathbb{Z}$, một nhóm cấp $8=\lvert\det A\rvert$. Với ví dụ $3\times3$, nó là $\mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/6\mathbb{Z}\oplus\mathbb{Z}/12\mathbb{Z}$, có cấp $144$. Các nhân tử với $d_i=1$ không đóng góp gì, vì $\mathbb{Z}/1\mathbb{Z}=0$.

:::theorem Nhóm abel hữu hạn sinh
Mọi nhóm abel sinh bởi hữu hạn phần tử đều đẳng cấu với $\mathbb{Z}^s\oplus\mathbb{Z}/d_1\mathbb{Z}\oplus\dots\oplus\mathbb{Z}/d_k\mathbb{Z}$ với $s\ge0$, $d_i>1$ và $d_1\mid\dots\mid d_k$, và các số này là duy nhất.

Ta phát biểu điều này không chứng minh; xem Dummit–Foote, Mục 12.1. Ý tưởng: nếu $M$ sinh bởi $m$ phần tử thì $M\cong\mathbb{Z}^m/N$ với một môđun con $N$, và $N$ sinh bởi hữu hạn vectơ, là các cột của một ma trận nguyên. Các điểm hữu tỉ của một đường cong elliptic tạo thành một nhóm như vậy, theo định lý trong [Mordell](#mordell).

### Hạng modulo $p$

Cùng một ma trận nguyên có một hạng trên $\mathbb{Q}$ và một hạng trên mỗi $\mathbb{F}_p$ từ [trường](#fields), thu được bằng cách rút gọn mọi phần tử modulo $p$. Các nhân tử bất biến cho tất cả các hạng đó.

:::theorem Hạng trên Q và trên F_p
Cho $A$ có các nhân tử bất biến $d_1,\dots,d_r$. Khi đó $\operatorname{rank}_{\mathbb{Q}}A=r$, và hạng của $A$ modulo $p$ bằng số các $d_i$ không chia hết cho $p$.

:::proof
Vì $\det U=\pm1$ và $\det V=\pm1$, các ma trận $U$ và $V$ khả nghịch trên $\mathbb{Q}$, và các rút gọn của chúng khả nghịch trên $\mathbb{F}_p$ vì $\pm1\not\equiv0\pmod p$. Nhân với các ma trận khả nghịch không làm thay đổi hạng ([hạng](#rank)), nên $A$ và $D=UAV$ có cùng hạng trên $\mathbb{Q}$ và trên $\mathbb{F}_p$. Ma trận đường chéo $D$ có $r$ phần tử khác không trên $\mathbb{Q}$, và modulo $p$ các phần tử khác không của nó là các $d_i$ với $p\nmid d_i$.

:::example Hạng của ví dụ 3×3
Với các nhân tử bất biến $2,6,12$:

| số nguyên tố $p$ | các $d_i$ không chia hết cho $p$ | hạng của $A$ modulo $p$ |
|---|---|---|
| $2$ | không có | $0$ |
| $3$ | $2$ | $1$ |
| $5$ | $2,6,12$ | $3$ |

Kiểm tra trực tiếp tại $p=3$: modulo $3$ các hàng là $(2,1,1)$, $(0,0,0)$ và $(1,2,2)$, và $(1,2,2)=2\cdot(2,1,1)$ modulo $3$, nên hạng là $1$. Tại $p=2$ mọi phần tử của $A$ đều chẵn. Tại $p=5$, $\det A=-144\equiv1\pmod5$ khác không.

Ma trận $\begin{bmatrix}1&1\\1&-1\end{bmatrix}$ từ [trường](#fields) có ước chung lớn nhất của các phần tử là $1$ và định thức $-2$, nên các nhân tử bất biến của nó là $1,2$: hạng 2 trên $\mathbb{Q}$ và hạng 1 trên $\mathbb{F}_2$. Tổng quát, hạng giảm modulo $p$ đúng tại các số nguyên tố chia hết $d_r$. Số mũ của $p$ trong các $d_i$ làm mịn phép đếm này; [ma trận trên Z_p](#padicmatrix) nghiên cứu chúng bằng số $p$-adic, và lập luận chia hết của [cận dưới](#lower) là một phát biểu loại này với $p=2$.

:::check
Hạng modulo $3$ của $A=\begin{bmatrix}2&4&4\\-6&6&12\\10&-4&-16\end{bmatrix}$ bằng bao nhiêu?
Đếm các nhân tử bất biến $2,6,12$ không chia hết cho $3$.
Chỉ có $d_1=2$ không chia hết cho $3$, nên hạng modulo $3$ là $1$.
1

:::exercise
Tìm dạng chuẩn Smith của $\operatorname{diag}(2,4,6)$, và mô tả đối hạt nhân của nó.
Ma trận là đường chéo, nhưng $4$ không chia hết $6$. Dùng định thức con, rồi xác nhận bằng các phép biến đổi trên khối dưới bên phải.
Ước chung lớn nhất của các phần tử là $2$, nên $d_1=2$. Các định thức con cấp $2\times2$ khác không là $8,12,24$, có ước chung lớn nhất $4$, nên $d_2=4/2=2$. Định thức là $48$, nên $d_3=48/4=12$. Với các phép biến đổi trên $\begin{bmatrix}4&0\\0&6\end{bmatrix}$: cộng hàng 2 vào hàng 1 được $\begin{bmatrix}4&6\\0&6\end{bmatrix}$; trừ cột 1 khỏi cột 2 được $\begin{bmatrix}4&2\\0&6\end{bmatrix}$; đổi chỗ hai cột được $\begin{bmatrix}2&4\\6&0\end{bmatrix}$; trừ hai lần cột 1 khỏi cột 2 được $\begin{bmatrix}2&0\\6&-12\end{bmatrix}$; trừ ba lần hàng 1 khỏi hàng 2 rồi đổi dấu hàng 2 được $\operatorname{diag}(2,12)$. Vậy dạng chuẩn Smith là $\operatorname{diag}(2,2,12)$ và $\mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/4\mathbb{Z}\oplus\mathbb{Z}/6\mathbb{Z}\cong\mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/12\mathbb{Z}$, một nhóm cấp $48$.

:::exercise
Tìm các nhân tử bất biến của $B=\begin{bmatrix}3&6\\6&9\end{bmatrix}$, đối hạt nhân $\mathbb{Z}^2/B\mathbb{Z}^2$, và hạng của $B$ modulo $2$ và modulo $3$.
Dùng ước chung lớn nhất của các phần tử và định thức.
Ước chung lớn nhất của $3,6,6,9$ là $3$, nên $d_1=3$. Định thức là $27-36=-9$, nên $d_1d_2=9$ và $d_2=3$. Các phép biến đổi xác nhận điều này: $R_2-2R_1$ cho $\begin{bmatrix}3&6\\0&-3\end{bmatrix}$, $C_2-2C_1$ cho $\begin{bmatrix}3&0\\0&-3\end{bmatrix}$, và $-R_2$ cho $\operatorname{diag}(3,3)$. Đối hạt nhân là $\mathbb{Z}/3\mathbb{Z}\oplus\mathbb{Z}/3\mathbb{Z}$. Không nhân tử nào chia hết cho $2$, nên hạng modulo $2$ là $2$; cả hai đều chia hết cho $3$, nên hạng modulo $3$ là $0$, và quả thật mọi phần tử của $B$ đều là bội của $3$.

### Tóm tắt

- Nhóm abel chính là $\mathbb{Z}$-môđun; khác với không gian vectơ, chúng có thể có xoắn, và các môđun con của $\mathbb{Z}$ là các $n\mathbb{Z}$.
- Các phép biến đổi hàng và cột nguyên là phép nhân với các ma trận trong $GL_n(\mathbb{Z})$, các ma trận nguyên có định thức $\pm1$.
- Dạng chuẩn Smith: $UAV=\operatorname{diag}(d_1,\dots,d_r,0,\dots)$ với $d_1\mid\dots\mid d_r$, và $d_1\cdots d_k$ là ước chung lớn nhất của các định thức con cấp $k\times k$.
- Đối hạt nhân là $\mathbb{Z}^m/A\mathbb{Z}^n\cong\bigoplus_i\mathbb{Z}/d_i\mathbb{Z}\oplus\mathbb{Z}^{m-r}$.
- Hạng của $A$ trên $\mathbb{F}_p$ là số các $d_i$ không chia hết cho $p$.

Hai bài cuối của chặng này quay lại với các thặng dư modulo một số nguyên tố $p$. Bài [thặng dư bậc hai](#quadres) kết hợp trường $\mathbb{F}_p$ với các sự kiện về đa thức của chặng này.

## Thặng dư bậc hai và ký hiệu Legendre | quadres | Quadratic residues and the Legendre symbol | Established

Bài này hỏi những thặng dư nào modulo một số nguyên tố $p$ là số chính phương. Bài định nghĩa thặng dư bậc hai và ký hiệu Legendre, rồi chứng minh tiêu chuẩn Euler, cho phép quyết định tính chính phương chỉ bằng một phép tính lũy thừa. Chứng minh kết hợp [định lý nhỏ Fermat](#fermat) với sự kiện trong bài [đa thức](#polynomials): một đa thức bậc $d$ trên một trường có nhiều nhất $d$ nghiệm.

### Số chính phương modulo một số nguyên tố

Trong toàn bài, $p$ là một số nguyên tố lẻ và $\mathbb{F}_p=\mathbb{Z}/p\mathbb{Z}$ là trường các thặng dư modulo $p$.

:::definition Thặng dư bậc hai
Cho $a$ là số nguyên với $p\nmid a$. Ta nói $a$ là **thặng dư bậc hai** (quadratic residue) modulo $p$ nếu phương trình $x^2\equiv a\pmod p$ có nghiệm $x$. Trái lại, $a$ là **bất thặng dư bậc hai** (quadratic non-residue) modulo $p$. Thặng dư $0$ không được xếp vào loại nào.

Để tìm các thặng dư bậc hai, bình phương mọi thặng dư khác không rồi rút gọn. Với $p=5$:

$$1^2=1,\quad 2^2=4,\quad 3^2=9\equiv4,\quad 4^2=16\equiv1.$$

Với $p=7$:

$$1^2=1,\quad 2^2=4,\quad 3^2=9\equiv2,\quad 4^2=16\equiv2,\quad 5^2=25\equiv4,\quad 6^2=36\equiv1.$$

Với $p=11$, bình phương của $1,\dots,10$ rút gọn thành $1,4,9,5,3,3,5,9,4,1$, vì $16=11+5$, $25=22+3$, $36=33+3$, $49=44+5$, $64=55+9$, $81=77+4$ và $100=99+1$. Với $p=13$, bình phương của $1,\dots,12$ rút gọn thành $1,4,9,3,12,10,10,12,3,9,4,1$.

| $p$ | thặng dư bậc hai | bất thặng dư |
|---|---|---|
| $5$ | $1,4$ | $2,3$ |
| $7$ | $1,2,4$ | $3,5,6$ |
| $11$ | $1,3,4,5,9$ | $2,6,7,8,10$ |
| $13$ | $1,3,4,9,10,12$ | $2,5,6,7,8,11$ |

Ở mỗi hàng, hai danh sách có cùng độ dài. Định lý sau giải thích điều này.

:::theorem Một nửa số thặng dư khác không là số chính phương
Modulo một số nguyên tố lẻ $p$ có đúng $(p-1)/2$ thặng dư bậc hai và $(p-1)/2$ bất thặng dư.

:::proof
Xét ánh xạ $x\mapsto x^2$ trên $p-1$ thặng dư khác không. Giả sử $x^2\equiv y^2\pmod p$. Khi đó $p\mid(x-y)(x+y)$, và vì $p$ nguyên tố nên $p\mid x-y$ hoặc $p\mid x+y$. Vậy $y\equiv x$ hoặc $y\equiv-x$. Hai thặng dư $x$ và $-x$ khác nhau, vì $x\equiv-x$ sẽ cho $p\mid 2x$, điều không thể xảy ra khi $p$ lẻ và $p\nmid x$. Do đó mỗi số chính phương có đúng hai căn bậc hai, ánh xạ là hai-một, và ảnh của nó có $(p-1)/2$ phần tử. $(p-1)/2$ thặng dư khác không còn lại là bất thặng dư.

Chứng minh cũng cho thấy bình phương của $1,2,\dots,(p-1)/2$ đã liệt kê mỗi thặng dư bậc hai đúng một lần. Với $p=13$, đó là $1,4,9,3,12,10$.

### Ký hiệu Legendre và tiêu chuẩn Euler

:::definition Ký hiệu Legendre
Với số nguyên tố lẻ $p$ và số nguyên $a$, **ký hiệu Legendre** là
$$\left(\frac ap\right)=\begin{cases}1&\text{if }p\nmid a\text{ and }a\text{ is a quadratic residue mod }p,\\-1&\text{if }a\text{ is a non-residue mod }p,\\0&\text{if }p\mid a.\end{cases}$$

Ký hiệu chỉ phụ thuộc vào $a$ modulo $p$. Theo bảng, $\left(\frac{2}{7}\right)=1$ và $\left(\frac{2}{11}\right)=-1$.

:::theorem Tiêu chuẩn Euler
Cho $p$ là số nguyên tố lẻ và $a$ là số nguyên. Khi đó
$$a^{(p-1)/2}\equiv\left(\frac ap\right)\pmod p.$$

:::proof
Nếu $p\mid a$ thì cả hai vế bằng $0$. Giả sử $p\nmid a$ và đặt $t=a^{(p-1)/2}$. Theo định lý nhỏ Fermat, $t^2=a^{p-1}\equiv1$, nên $p\mid(t-1)(t+1)$ và $t\equiv1$ hoặc $t\equiv-1$. Nếu $a\equiv b^2$ là thặng dư thì $t\equiv b^{p-1}\equiv1$, lại theo định lý Fermat. Vậy cả $(p-1)/2$ thặng dư bậc hai đều là nghiệm của đa thức $x^{(p-1)/2}-1$ trên trường $\mathbb{F}_p$. Đa thức này có bậc $(p-1)/2$, nên có nhiều nhất $(p-1)/2$ nghiệm, do đó không có nghiệm nào khác. Một bất thặng dư $a$ không phải là nghiệm, nên $t\not\equiv1$, chỉ còn lại $t\equiv-1$.

:::example Tiêu chuẩn Euler modulo 11
Với $a=3$: $3^5=243=22\cdot11+1$, nên $3^5\equiv1$ và $\left(\frac{3}{11}\right)=1$. Quả thật $5^2=25\equiv3$.
Với $a=2$: $2^5=32=3\cdot11-1$, nên $2^5\equiv-1$ và $\left(\frac{2}{11}\right)=-1$, khớp với bảng.

Với $p$ lớn, việc liệt kê các số chính phương cần khoảng $p/2$ phép nhân, trong khi [phương pháp bình phương và nhân](#fermat) tính $a^{(p-1)/2}$ chỉ với khoảng $2\log_2p$ phép nhân.

### Tính nhân tính

:::theorem Ký hiệu có tính nhân tính
Với mọi số nguyên tố lẻ $p$ và mọi số nguyên $a,b$,
$$\left(\frac{ab}{p}\right)=\left(\frac ap\right)\left(\frac bp\right).$$

:::proof
Theo tiêu chuẩn Euler, $\left(\frac{ab}{p}\right)\equiv(ab)^{(p-1)/2}=a^{(p-1)/2}\,b^{(p-1)/2}\equiv\left(\frac ap\right)\left(\frac bp\right)\pmod p$. Cả hai vế thuộc $\{-1,0,1\}$, và hai số trong tập này đồng dư modulo $p\ge3$ thì bằng nhau.

Nói bằng lời: thặng dư nhân thặng dư là thặng dư, thặng dư nhân bất thặng dư là bất thặng dư, và bất thặng dư nhân bất thặng dư là thặng dư.

:::example Tích của hai bất thặng dư modulo 13
$2^6=64=5\cdot13-1$, nên $\left(\frac{2}{13}\right)=-1$. Tiếp theo $5^2=25\equiv-1$, nên $5^6=(5^2)^3\equiv(-1)^3=-1$ và $\left(\frac{5}{13}\right)=-1$. Tính nhân tính cho
$$\left(\frac{10}{13}\right)=(-1)(-1)=1,$$
và quả thật $10$ có trong bảng: $6^2=36=2\cdot13+10$.

Vậy để tính $\left(\frac ap\right)$, chỉ cần phân tích $a$ ra thừa số và biết giá trị của ký hiệu tại $-1$ và tại mỗi thừa số nguyên tố. [Bài tiếp theo](#reciprocity) cho một quy tắc với mỗi thừa số nguyên tố.

### Khi nào $-1$ là số chính phương?

Tiêu chuẩn Euler với $a=-1$ cho $\left(\frac{-1}{p}\right)\equiv(-1)^{(p-1)/2}$. Cả hai vế đều là $\pm1$, nên chúng bằng nhau:

$$\left(\frac{-1}{p}\right)=(-1)^{(p-1)/2}=\begin{cases}1&\text{if }p\equiv1\pmod4,\\-1&\text{if }p\equiv3\pmod4.\end{cases}$$

Bảng cho cùng kết quả: $-1\equiv4$ là số chính phương modulo $5$ và $-1\equiv12$ là số chính phương modulo $13$, còn $-1\equiv6$ modulo $7$ và $-1\equiv10$ modulo $11$ thì không.

Điều này quyết định những số nguyên tố nào là tổng của hai bình phương. Giả sử một số nguyên tố lẻ thỏa mãn $p=x^2+y^2$ với các số nguyên $x,y$. Khi đó $p\nmid y$, vì nếu không thì $p$ cũng chia hết $x$ và $p^2\mid p$. Gọi $y^{-1}$ là một nghịch đảo của $y$ modulo $p$. Nhân $x^2\equiv-y^2$ với $(y^{-1})^2$ ta được $(xy^{-1})^2\equiv-1$. Vậy $-1$ là số chính phương và $p\equiv1\pmod4$. Chiều ngược lại cũng đúng.

:::theorem Định lý hai bình phương của Fermat
Một số nguyên tố lẻ $p$ là tổng của hai bình phương số nguyên khi và chỉ khi $p\equiv1\pmod4$.

Chiều "tổng của hai bình phương kéo theo $p\equiv1\pmod4$" là lập luận ở trên. Ta phát biểu chiều còn lại mà không chứng minh; xem Dummit–Foote, *Abstract Algebra*, Mục 8.3, nơi nó được chứng minh bằng số nguyên Gauss. Ví dụ: $5=1^2+2^2$, $13=2^2+3^2$, $17=1^2+4^2$, trong khi $3,7,11,19$ không là tổng của hai bình phương.

Câu hỏi này trở lại trong bài [đếm điểm](#finitepoints), nơi $\left(\frac{-1}{p}\right)$ quyết định đường tròn $x^2+y^2=1$ có bao nhiêu điểm trên $\mathbb{F}_p$, và trong bài [vành số nguyên](#integers), nơi nó quyết định cách $p$ phân tích trong $\mathbb{Z}[i]$.

```python
def legendre(a, p):
    # tiêu chuẩn Euler: trả về 1, -1 hoặc 0
    t = pow(a, (p - 1) // 2, p)
    return -1 if t == p - 1 else t

p = 13
print(sorted({x * x % p for x in range(1, p)}))   # [1, 3, 4, 9, 10, 12]
print([legendre(a, p) for a in range(1, p)])      # [1, -1, 1, 1, -1, -1, -1, -1, 1, 1, -1, 1]
print([q for q in [5, 7, 11, 13, 17, 19] if legendre(-1, q) == 1])   # [5, 13, 17]
```

:::check
$\left(\frac{6}{13}\right)$ bằng bao nhiêu?
Dùng $6=2\cdot3$ và các giá trị $\left(\frac{2}{13}\right)=-1$, $\left(\frac{3}{13}\right)=1$.
Theo tính nhân tính, $\left(\frac{6}{13}\right)=(-1)\cdot1=-1$. Bảng xác nhận $6$ không nằm trong $1,3,4,9,10,12$.
-1

:::exercise
Dùng tiêu chuẩn Euler để quyết định $3$ có phải là thặng dư bậc hai modulo $17$ hay không, rồi xác nhận bằng cách liệt kê các số chính phương modulo $17$.
Tính $3^8\bmod17$ bằng cách bình phương liên tiếp.
$3^2=9$, $3^4=81=4\cdot17+13\equiv-4$, $3^8\equiv16\equiv-1$. Vậy $\left(\frac{3}{17}\right)=-1$ và $3$ là bất thặng dư. Bình phương của $1,\dots,8$ modulo $17$ là $1,4,9,16,8,2,15,13$, và $3$ không nằm trong số đó.

:::exercise
Liệt kê các số nguyên tố $p<30$ với $\left(\frac{-1}{p}\right)=1$ và viết mỗi số thành tổng của hai bình phương.
Đó là các số nguyên tố $p\equiv1\pmod4$.
Các số nguyên tố nhỏ hơn $30$ đồng dư $1$ modulo $4$ là $5,13,17,29$. Khi đó $5=1^2+2^2$, $13=2^2+3^2$, $17=1^2+4^2$ và $29=2^2+5^2$.

### Tóm tắt

- Modulo một số nguyên tố lẻ $p$, có đúng $(p-1)/2$ thặng dư khác không là số chính phương, vì $x\mapsto x^2$ là ánh xạ hai-một.
- Ký hiệu Legendre $\left(\frac ap\right)$ bằng $1$, $-1$ hoặc $0$ tùy theo $a$ là thặng dư, bất thặng dư hay chia hết cho $p$.
- Tiêu chuẩn Euler: $a^{(p-1)/2}\equiv\left(\frac ap\right)\pmod p$; chứng minh dùng định lý Fermat và cận số nghiệm của đa thức.
- Ký hiệu có tính nhân tính, và $\left(\frac{-1}{p}\right)=1$ đúng khi $p\equiv1\pmod4$, tức là các số nguyên tố là tổng của hai bình phương.

Bài tiếp theo dùng tính nhân tính và $\left(\frac{-1}{p}\right)$ để tính nhanh $\left(\frac ap\right)$ nhờ luật thuận nghịch bậc hai.

## Luật thuận nghịch bậc hai | reciprocity | Quadratic reciprocity | Established

[Bài trước](#quadres) đã định nghĩa ký hiệu Legendre $\left(\frac ap\right)$, chứng minh tiêu chuẩn Euler và chỉ ra rằng ký hiệu có tính nhân tính. Bài này phát biểu luật thuận nghịch bậc hai, liên hệ $\left(\frac pq\right)$ với $\left(\frac qp\right)$ cho hai số nguyên tố lẻ, cùng với hai luật bổ sung cho $-1$ và $2$. Với ba quy tắc này, mọi ký hiệu Legendre đều tính được bằng cách rút gọn lặp lại, giống như [thuật toán Euclid](#euclid).

### Phát biểu

:::theorem Luật thuận nghịch bậc hai
Cho $p$ và $q$ là hai số nguyên tố lẻ phân biệt. Khi đó
$$\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}.$$
**Luật bổ sung thứ nhất:** $\left(\frac{-1}{p}\right)=(-1)^{(p-1)/2}$.
**Luật bổ sung thứ hai:** $\left(\frac{2}{p}\right)=(-1)^{(p^2-1)/8}$.

Số mũ $\frac{p-1}{2}\cdot\frac{q-1}{2}$ lẻ đúng khi cả $\frac{p-1}{2}$ và $\frac{q-1}{2}$ đều lẻ, tức là khi $p\equiv q\equiv3\pmod4$. Vậy luật chính nói rằng:

$$\left(\frac pq\right)=\begin{cases}-\left(\frac qp\right)&\text{if }p\equiv q\equiv3\pmod4,\\\phantom{-}\left(\frac qp\right)&\text{otherwise.}\end{cases}$$

Luật bổ sung thứ nhất đã được chứng minh trong bài trước. Với luật thứ hai, $(p^2-1)/8$ chẵn khi $p\equiv\pm1\pmod8$ và lẻ khi $p\equiv\pm3\pmod8$. Chẳng hạn $p=7$: $(49-1)/8=6$, nên $\left(\frac27\right)=1$, và quả thật $3^2=9\equiv2\pmod7$. Với $p=5$: $(25-1)/8=3$, nên $\left(\frac25\right)=-1$.

| $p\bmod 8$ | $1$ | $3$ | $5$ | $7$ |
|---|---|---|---|---|
| $\left(\frac{-1}{p}\right)$ | $1$ | $-1$ | $1$ | $-1$ |
| $\left(\frac{2}{p}\right)$ | $1$ | $-1$ | $-1$ | $1$ |

### Tính toán bằng luật thuận nghịch

Phương pháp: rút gọn số ở trên modulo số nguyên tố ở dưới, phân tích nó ra thừa số, tách ký hiệu theo tính nhân tính, áp dụng các luật bổ sung cho $-1$ và $2$, và lật mỗi số nguyên tố lẻ bằng luật thuận nghịch. Mỗi lần lật làm các số nhỏ đi.

:::example Ký hiệu (3/7)
Cả $3$ và $7$ đều đồng dư $3$ modulo $4$, nên dấu đổi:
$$\left(\frac37\right)=-\left(\frac73\right)=-\left(\frac13\right)=-1,$$
do $7\equiv1\pmod3$. Kiểm tra bằng tiêu chuẩn Euler: $3^3=27=4\cdot7-1\equiv-1\pmod7$. Kiểm tra bằng cách bình phương: các số chính phương modulo $7$ là $1,2,4$, và $3$ không nằm trong số đó.

:::example Ký hiệu (5/11)
Ở đây $5\equiv1\pmod4$, nên dấu không đổi:
$$\left(\frac5{11}\right)=\left(\frac{11}5\right)=\left(\frac15\right)=1,$$
do $11\equiv1\pmod5$. Kiểm tra bằng tiêu chuẩn Euler: $5^2=25\equiv3$, $5^4\equiv9$, $5^5\equiv45=4\cdot11+1\equiv1\pmod{11}$. Kiểm tra bằng cách bình phương: $4^2=16\equiv5\pmod{11}$.

:::example Ký hiệu (30/67)
Modulo $67$ là số nguyên tố. Phân tích $30=2\cdot3\cdot5$ và dùng tính nhân tính:
$$\left(\frac{30}{67}\right)=\left(\frac{2}{67}\right)\left(\frac{3}{67}\right)\left(\frac{5}{67}\right).$$
Vì $67=8\cdot8+3$, luật bổ sung thứ hai cho $\left(\frac{2}{67}\right)=-1$.
Cả $3$ và $67$ đều đồng dư $3$ modulo $4$, nên $\left(\frac{3}{67}\right)=-\left(\frac{67}{3}\right)=-\left(\frac13\right)=-1$, do $67=22\cdot3+1$.
Vì $5\equiv1\pmod4$, $\left(\frac{5}{67}\right)=\left(\frac{67}{5}\right)=\left(\frac25\right)=-1$, do $67=13\cdot5+2$.
Tích bằng $(-1)(-1)(-1)=-1$, nên $30$ không là số chính phương modulo $67$.

Kết quả cuối có thể kiểm tra bằng tiêu chuẩn Euler. Ta cần $30^{33}\bmod 67$, và $33=32+1$. Bình phương liên tiếp, rút gọn sau mỗi bước:

$$30^2=900=13\cdot67+29,\quad 29^2=841=12\cdot67+37,\quad 37^2=1369=20\cdot67+29.$$

Vậy $30^2\equiv29$, $30^4\equiv37$, $30^8\equiv29$, $30^{16}\equiv37$ và $30^{32}\equiv29$. Khi đó

$$30^{33}\equiv29\cdot30=870=13\cdot67-1\equiv-1\pmod{67},$$

khớp với phép tính bằng luật thuận nghịch.

### Vì sao luật đúng: bổ đề Gauss

Ta phát biểu luật chính mà không chứng minh. Ireland–Rosen, *A Classical Introduction to Modern Number Theory*, Chương 5, cho một chứng minh đầy đủ. Một con đường cổ điển đi qua bổ đề sau, mà ta cũng phát biểu không chứng minh.

:::theorem Bổ đề Gauss
Cho $p$ là số nguyên tố lẻ và $p\nmid a$. Rút gọn mỗi số $a,2a,3a,\dots,\frac{p-1}{2}a$ về thặng dư của nó trong $\{1,\dots,p-1\}$, và gọi $\mu$ là số các thặng dư này lớn hơn $p/2$. Khi đó $\left(\frac ap\right)=(-1)^\mu$.

:::example Bổ đề Gauss với a = 2, p = 7
Các bội là $2,4,6$. Hai trong số đó, $4$ và $6$, lớn hơn $7/2$. Vậy $\mu=2$ và $\left(\frac27\right)=(-1)^2=1$, như đã tìm ở trên.

:::note Ký hiệu
$\lfloor x\rfloor$, **phần nguyên** của $x$, là số nguyên lớn nhất không vượt quá $x$. Vậy $\lfloor7/4\rfloor=1$ và $\lfloor3\rfloor=3$.

Bổ đề Gauss chứng minh luật bổ sung thứ hai. Với $a=2$, các bội $2,4,\dots,p-1$ đã ở dạng rút gọn. Có $\frac{p-1}{2}$ bội như vậy, và số bội không vượt quá $p/2$ là $\lfloor p/4\rfloor$. Vậy $\mu=\frac{p-1}{2}-\lfloor p/4\rfloor$. Viết $p=8k+r$:

| $p$ | $\frac{p-1}{2}$ | $\lfloor p/4\rfloor$ | $\mu$ | $\left(\frac2p\right)$ |
|---|---|---|---|---|
| $8k+1$ | $4k$ | $2k$ | $2k$ | $1$ |
| $8k+3$ | $4k+1$ | $2k$ | $2k+1$ | $-1$ |
| $8k+5$ | $4k+2$ | $2k+1$ | $2k+1$ | $-1$ |
| $8k+7$ | $4k+3$ | $2k+1$ | $2k+2$ | $1$ |

Đây chính là hàng thứ hai của bảng ở mục đầu. Luật chính suy ra từ bổ đề Gauss bằng một phép đếm điểm nguyên; xem tài liệu dẫn ở trên.

### Ký hiệu Jacobi

Luật thuận nghịch như đã phát biểu đòi hỏi số ở dưới là số nguyên tố, nên mỗi bước đều cần phân tích ra thừa số. Ký hiệu Jacobi bỏ đi yêu cầu này.

:::definition Ký hiệu Jacobi
Cho $n$ là số nguyên dương lẻ với phân tích ra thừa số nguyên tố $n=p_1p_2\cdots p_k$ (các số nguyên tố được lặp lại khi cần). Với số nguyên $a$, **ký hiệu Jacobi** là
$$\left(\frac an\right)=\left(\frac a{p_1}\right)\left(\frac a{p_2}\right)\cdots\left(\frac a{p_k}\right).$$

Ký hiệu Jacobi có tính nhân tính theo $a$ và tuân theo cùng luật thuận nghịch và các luật bổ sung với $m,n$ dương, lẻ và nguyên tố cùng nhau (Ireland–Rosen, Chương 5). Vì vậy nó có thể tính bằng cách rút gọn và lật mà không cần phân tích số ở dưới.

:::warning Ký hiệu Jacobi bằng 1 không có nghĩa là số chính phương
Nếu $\left(\frac an\right)=-1$ thì $a$ không là số chính phương modulo $n$, vì nó không là số chính phương modulo một $p_i$ nào đó. Chiều ngược lại sai. Với $n=15$: $\left(\frac2{15}\right)=\left(\frac23\right)\left(\frac25\right)=(-1)(-1)=1$, nhưng các số chính phương modulo $15$ là $0,1,4,6,9,10$, và $2$ không nằm trong số đó.

### Ứng dụng: căn bậc hai nào tồn tại

Luật thuận nghịch quyết định $x^2\equiv a\pmod p$ có giải được hay không mà không cần tìm $x$. Chẳng hạn $x^2\equiv30\pmod{67}$ vô nghiệm theo phép tính ở trên. Theo chiều ngược lại, $x^2\equiv10\pmod{89}$ có nghiệm: $89=11\cdot8+1$ cho $\left(\frac2{89}\right)=1$, và $\left(\frac5{89}\right)=\left(\frac{89}5\right)=\left(\frac45\right)=1$. Tìm kiếm cho $30^2=900=10\cdot89+10$.

Đây là thông tin địa phương được dùng trong [bài nguyên lý địa phương–toàn cục](#localglobal). Cho $p$ là số nguyên tố lẻ và xét dạng toàn phương $x^2+y^2-pz^2$, tức là [đường conic](#conics) $x^2+y^2=p$ sau khi thuần nhất hóa.

- Nếu $\left(\frac{-1}{p}\right)=-1$, lập luận dùng ở đó cho $p=3$ áp dụng nguyên văn: một không điểm nguyên thủy trong $\mathbb{Z}_p$ buộc $x\equiv y\equiv0$, rồi $p\mid z$, mâu thuẫn. Vậy không có không điểm trong $\mathbb{Q}_p$ và không có điểm hữu tỉ. Trường hợp này gồm $p=3,7,11,19$.
- Nếu $\left(\frac{-1}{p}\right)=1$, lấy $c$ với $c^2\equiv-1\pmod p$. [Bổ đề Hensel](#hensel) áp dụng cho $x^2+1$ tại $c$ (đạo hàm $2c$ không chia hết cho $p$) cho $x\in\mathbb{Z}_p$ với $x^2+1=0$, nên $(x,1,0)$ là một không điểm trong $\mathbb{Q}_p$. Thực ra đường conic này có điểm hữu tỉ, vì $p$ là tổng của hai bình phương theo [định lý Fermat](#quadres): $(1,2)$ với $p=5$ và $(2,3)$ với $p=13$.

Vậy điều kiện địa phương tại $p$ của họ này đúng bằng giá trị của một ký hiệu Legendre, và luật thuận nghịch tính được nó.

```python
def legendre(a, p):
    # tiêu chuẩn Euler
    t = pow(a, (p - 1) // 2, p)
    return -1 if t == p - 1 else t

odd_primes = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31]
ok = all(legendre(p, q) * legendre(q, p) == (-1) ** ((p - 1) // 2 * ((q - 1) // 2))
         for p in odd_primes for q in odd_primes if p != q)
print(ok)                                     # True
print(legendre(30, 67), pow(30, 33, 67))      # -1 66
```

:::check
$\left(\frac{7}{19}\right)$ bằng bao nhiêu?
Cả hai số nguyên tố đều đồng dư $3$ modulo $4$; lật, rút gọn $19$ modulo $7$, rồi lật lần nữa.
$\left(\frac7{19}\right)=-\left(\frac{19}7\right)=-\left(\frac57\right)=-\left(\frac75\right)=-\left(\frac25\right)=-(-1)=1$. Quả thật $8^2=64=3\cdot19+7$.
1

:::exercise
Chứng minh rằng với số nguyên tố $p>3$, $\left(\frac{-3}{p}\right)=1$ đúng khi $p\equiv1\pmod3$.
Viết $\left(\frac{-3}p\right)=\left(\frac{-1}p\right)\left(\frac3p\right)$ và áp dụng luật thuận nghịch cho $\left(\frac3p\right)$.
Vì $\frac{3-1}{2}=1$, luật thuận nghịch cho $\left(\frac3p\right)=(-1)^{(p-1)/2}\left(\frac p3\right)$. Luật bổ sung thứ nhất cho $\left(\frac{-1}p\right)=(-1)^{(p-1)/2}$. Nhân lại, $\left(\frac{-3}p\right)=(-1)^{p-1}\left(\frac p3\right)=\left(\frac p3\right)$, bằng $1$ nếu $p\equiv1\pmod3$ và bằng $\left(\frac23\right)=-1$ nếu $p\equiv2\pmod3$. Ví dụ: $p=7$, $2^2=4\equiv-3\pmod7$.

:::exercise
Quyết định $x^2\equiv21\pmod{53}$ có nghiệm hay không, rồi xác nhận bằng cách tìm một nghiệm hoặc bằng tiêu chuẩn Euler.
$53$ là số nguyên tố và $53\equiv1\pmod4$, nên không có lần đổi dấu nào.
$\left(\frac{21}{53}\right)=\left(\frac3{53}\right)\left(\frac7{53}\right)=\left(\frac{53}3\right)\left(\frac{53}7\right)=\left(\frac23\right)\left(\frac47\right)=(-1)(1)=-1$, do $53=17\cdot3+2$ và $53=7\cdot7+4$. Vậy phương trình vô nghiệm. Tiêu chuẩn Euler cho cùng kết quả: $21^{26}\equiv-1\pmod{53}$.

### Tóm tắt

- Luật thuận nghịch: với hai số nguyên tố lẻ phân biệt, $\left(\frac pq\right)=\left(\frac qp\right)$ trừ khi $p\equiv q\equiv3\pmod4$, khi đó $\left(\frac pq\right)=-\left(\frac qp\right)$.
- Các luật bổ sung: $\left(\frac{-1}p\right)=(-1)^{(p-1)/2}$ và $\left(\frac2p\right)=1$ đúng khi $p\equiv\pm1\pmod8$.
- Phân tích, rút gọn và lật cho phép tính mọi ký hiệu Legendre, chẳng hạn $\left(\frac{30}{67}\right)=-1$; tiêu chuẩn Euler xác nhận kết quả.
- Bổ đề Gauss chứng minh luật bổ sung thứ hai; ký hiệu Jacobi mở rộng các quy tắc cho số ở dưới là hợp số lẻ, nhưng giá trị $1$ không còn bảo đảm số chính phương.
- Tính giải được của $x^2+y^2=pz^2$ trong $\mathbb{Q}_p$ được quyết định bởi $\left(\frac{-1}{p}\right)$.

Chặng tiếp theo cố định một số nguyên tố và đo độ lớn của một số bằng số lần số nguyên tố đó chia hết nó. Chặng bắt đầu với [định giá](#valuation).
