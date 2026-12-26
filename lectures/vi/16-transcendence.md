# 16. Độc lập đại số | Tìm quan hệ đa thức và đếm tham số độc lập

## Độc lập tuyến tính và độc lập đại số | alg-independence | Linear and algebraic independence | Established

Hai số $1,\sqrt2$ độc lập tuyến tính trên $\mathbb Q$. Nếu một tổ hợp tuyến tính hữu tỉ bằng không và hệ số thứ hai khác không thì $\sqrt2$ là số hữu tỉ. Tuy nhiên, một đa thức có thể triệt tiêu tại $\sqrt2$ mà không gây mâu thuẫn.

:::note Ký hiệu
- $L/K$ nói rằng trường $L$ chứa trường $K$. Dấu gạch chéo ở đây không phải là phép lấy thương.
- $K[X_1,\ldots,X_n]$ là vành các đa thức theo $X_1,\ldots,X_n$ có hệ số trong $K$.

:::definition Độc lập đại số trên một trường
Cho [mở rộng trường](#extensions) $L/K$. Bộ $a_1,\ldots,a_n$ trong $L$ độc lập đại số trên $K$ nếu phép thế
$$K[X_1,\ldots,X_n]\longrightarrow L,\qquad P\mapsto P(a_1,\ldots,a_n)$$
là đơn ánh. Tương đương, chỉ đa thức không nhận giá trị không. Với một phần tử, đây là định nghĩa của tính siêu việt trên $K$.

### Cặp $t,t^2$

Lấy $t$ là biến bất định và làm việc trong trường hàm hữu tỉ $\mathbb Q(t)$. Cặp này độc lập tuyến tính trên $\mathbb Q$ vì các hệ số của đơn thức khác nhau phải triệt tiêu riêng rẽ. Cả hai phần tử đều siêu việt, nhưng $Y-X^2$ triệt tiêu trên cặp đó.

Thực ra mọi quan hệ đều là bội của quan hệ đó. Chia $P(X,Y)$ cho đa thức monic $Y-X^2$ theo biến $Y$. Phần dư chỉ là đa thức $r(X)$. Thế $(t,t^2)$ còn $r(t)$, chỉ bằng không khi $r=0$. Hạt nhân của phép thế chính là [iđêan](#rings) sinh bởi $Y-X^2$.

:::check
Bậc toàn phần nhỏ nhất của quan hệ khác không cho cặp này là bao nhiêu?
Xét xem một hằng số cộng hai số hạng tuyến tính có thể triệt tiêu không.
Các đơn thức $1,t,t^2$ độc lập. Quan hệ bậc hai ở trên thỏa mãn, nên đáp số là hai.
2

:::exercise
Nếu $s,t$ là hai biến bất định độc lập, hãy chứng minh $s,s+t$ độc lập đại số.
Tìm phép thế ngược.
Phép thế $X=s,Y=s+t$ có nghịch đảo $s=X,t=Y-X$. Áp dụng phép ngược cho đồng nhất thức đa thức cho thấy đa thức ban đầu là đa thức không.

## Bậc siêu việt và hệ sinh | trdeg | Transcendence degree and generators | Established

Một trường có thể có danh sách phần tử sinh dài nhưng rất ít tham số độc lập đại số. Ta cần một số đếm không đổi khi thay danh sách.

:::definition Cơ sở siêu việt
Tập $B\subset L$ là cơ sở siêu việt của $L/K$ nếu nó [độc lập đại số](#alg-independence) trên $K$ và $L$ đại số trên $K(B)$, trường nhỏ nhất chứa $K$ và $B$. Lực lượng của nó là $\operatorname{trdeg}_K L$.

:::theorem Định lý cơ sở, trích dẫn
Cơ sở siêu việt luôn tồn tại và mọi hai cơ sở đều có cùng lực lượng. Xem lập luận trao đổi trong [Stacks Project, Mục 9.26](https://stacks.math.columbia.edu/tag/030D).

### Quy trình hữu hạn khi đã biết các quan hệ

Duyệt lần lượt từng phần tử sinh. Giữ lại nếu nó siêu việt trên trường sinh bởi các phần tử đã giữ. Nếu xuất hiện quan hệ đa thức đầu tiên, gom các lũy thừa của phần tử cuối sẽ cho thấy nó đại số, nên các phần tử đã giữ độc lập. Các phần tử bỏ qua vẫn đại số trên trường cuối. Với các hằng số cụ thể, khó khăn là quyết định có quan hệ hay không.

:::example Một cơ sở khác của $\mathbb Q(t)$
Với biến bất định $t$, đặt $u=t+1/t$. Khi đó $t^2-ut+1=0$. Nếu $u$ đại số trên $\mathbb Q$, tính bắc cầu của mở rộng đại số sẽ làm $t$ đại số. Do đó $\{u\}$ là một cơ sở siêu việt khác, dù để tìm lại $t$ cần giải phương trình bậc hai.

:::check
Với các biến bất định độc lập $s,t$, tìm $\operatorname{trdeg}_{\mathbb Q}\mathbb Q(s,t,s+t,st,\sqrt2)$.
Giữ hai phần tử đầu.
Hai phần tử tiếp theo đã thuộc $\mathbb Q(s,t)$ và phần tử cuối đại số. Đáp số là hai.
2

:::exercise
Vì sao khẳng định bậc siêu việt ít nhất $n$ cho danh sách $2n$ số chưa xác định những số nào độc lập?
Thử $n=1$ rồi đảo thứ tự.
Cả $(1,t)$ và $(t,1)$ sinh cùng trường có bậc siêu việt một. Tọa độ siêu việt đổi vị trí. Phân biệt này quan trọng cho [giả thuyết Schanuel](#schanuel).

## Kiểm tra tính độc lập của đa thức bằng ma trận Jacobi | jacobian | A Jacobian test for polynomial independence | Elementary proof

Cho $s,t$ là hai biến độc lập trên $\mathbb Q$. Hai biểu thức $f=s+t$ và $g=st$ không phân biệt thứ tự đầu vào. Tính đối xứng ấy có buộc hai đầu ra thỏa mãn một quan hệ đa thức không?

### Đạo hàm hình thức

Ký hiệu $D_s$ là phép lấy đạo hàm khi coi $t$ là hằng số. Với đơn thức có $a>0$, đặt $D_s(s^a t^b)=a s^{a-1}t^b$. Cho các số hạng không phụ thuộc $s$ có đạo hàm bằng không rồi mở rộng theo tính tuyến tính. Định nghĩa $D_t$ tương tự. Quy tắc đạo hàm tích suy ra từ phép cộng số mũ khi nhân đơn thức.

:::definition Ma trận Jacobi
Xếp các đạo hàm của từng đầu ra thành một hàng. Với cặp ở trên ta được
$$J=\begin{bmatrix}D_s f&D_t f\\D_s g&D_t g\end{bmatrix}=\begin{bmatrix}1&1\\t&s\end{bmatrix},\qquad\det J=s-t.$$

:::theorem Điều kiện đủ trên trường hữu tỉ
Với hai đa thức bất kỳ $f,g$ trong $\mathbb Q[s,t]$, nếu định thức là đa thức khác không thì chúng [độc lập đại số](#alg-independence) trên $\mathbb Q$.

:::proof
Giả sử có một quan hệ khác không $P(f,g)=0$ với bậc toàn phần nhỏ nhất, trong đó $P$ có hai biến $X,Y$. Lấy đạo hàm của đồng nhất thức theo từng đầu vào. Áp dụng quy tắc đạo hàm tích cho từng đơn thức $f^i g^j$ cho ta quy tắc dây chuyền dưới dạng ma trận.

$$\begin{bmatrix}(D_X P)(f,g)&(D_Y P)(f,g)\end{bmatrix}J=\begin{bmatrix}0&0\end{bmatrix}.$$

Lấy nghịch đảo của $J$ trên $\mathbb Q(s,t)$. Cả hai phần tử của hàng đều bằng không. Nhưng $P$ không phải hằng số nên trong đặc số không, ít nhất một đạo hàm của nó là đa thức khác không. Ta thu được quan hệ có bậc nhỏ hơn hẳn, mâu thuẫn.

### Hàm và giá trị của hàm

Trong ví dụ, định thức triệt tiêu trên đường $s=t$ nhưng khác không tại $(2,3)$. Một giá trị khác không đủ chứng nhận tính độc lập của các **đa thức**. Tại điểm ấy hai đầu ra là $5,6$, đều hữu tỉ. Phép thử này không chứng minh tính độc lập của các hằng số cụ thể trong [giả thuyết Schanuel](#schanuel).

:::check
Tính định thức trên tại $s=7,t=3$.
Giữ đúng thứ tự hai hàng.
Kết quả là $7-3=4$.
4

:::exercise
Trên $\mathbb F_p$, chứng minh $s^p,t$ độc lập đại số dù định thức Jacobi bằng không.
Theo dõi số mũ sau khi thế.
Các đơn thức khác nhau $X^iY^j$ cho các đơn thức khác nhau $s^{pi}t^j$ nên không đa thức khác không nào triệt tiêu. Tuy nhiên $D_s(s^p)=p s^{p-1}=0$ trong trường này. Định thức bằng không ở đây chưa đủ để kết luận.
