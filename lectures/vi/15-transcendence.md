# 15. Độc lập đại số | Tìm quan hệ đa thức và đếm tham số độc lập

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

### Đặt bốn cặp cạnh nhau

Ở đây $s,t$ là hai biến bất định độc lập và trường cơ sở là $\mathbb Q$.

| Cặp | Độc lập tuyến tính | Độc lập đại số | Lý do |
|---|---|---|---|
| $1,\sqrt2$ | có | không | $\sqrt2$ là nghiệm của $Y^2-2$ |
| $t,2t$ | không | không | $Y-2X$ triệt tiêu |
| $t,t^2$ | có | không | $Y-X^2$ triệt tiêu |
| $s,t$ | có | có | theo định nghĩa |

Độc lập đại số là tính chất mạnh hơn. Quan hệ tuyến tính là một quan hệ đa thức bậc một, nên độc lập đại số cũng loại trừ nó.

### Độc lập đại số là độc lập tuyến tính của mọi đơn thức

Một đa thức theo $a_1,\ldots,a_n$ là tổ hợp tuyến tính của các đơn thức $a_1^{i_1}\cdots a_n^{i_n}$. Vậy bộ này độc lập đại số trên $K$ đúng khi tất cả các đơn thức ấy, vô hạn đơn thức, độc lập tuyến tính trên $K$. Nhờ đó câu hỏi về đa thức trở thành đại số tuyến tính, và ta có thể đếm.

:::theorem Hai đa thức một biến
Hai đa thức bất kỳ $f,g$ trong $\mathbb Q[t]$ luôn phụ thuộc đại số.

:::proof
Gọi $a$ và $b$ là bậc của chúng và đặt $D=a+b$. Nếu $D=0$ thì cả hai là hằng số và kết luận hiển nhiên. Nếu không, xét các tích $f^ig^j$ với $0\le i,j\le D$. Có $(D+1)^2$ tích. Tất cả đều có bậc không quá $D(a+b)=D^2$, nên nằm trong một không gian có số chiều $D^2+1$. Vì $(D+1)^2>D^2+1$, giữa chúng có một quan hệ tuyến tính, tức là một quan hệ đa thức giữa $f$ và $g$.

Với $f=t^2$ và $g=t^3$, quan hệ là $X^3-Y^2$. Phép đếm chứng minh quan hệ tồn tại mà không chỉ ra nó. Cùng cách so sánh hai số đếm này chứng minh [bổ đề Siegel](#siegel).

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

### Chạy quy trình theo thứ tự khác

Lấy các phần tử sinh của $\mathbb Q(s,t)$ theo thứ tự $s+t$, $st$, $s$, $t$.

| Phần tử sinh | Quyết định | Lý do |
|---|---|---|
| $s+t$ | giữ | không phải hằng số |
| $st$ | giữ | $s+t$ và $st$ độc lập, xem [bài tiếp theo](#jacobian) |
| $s$ | bỏ qua | nghiệm của $X^2-(s+t)X+st$ |
| $t$ | bỏ qua | bằng $(s+t)-s$ |

Ta giữ hai phần tử, giống như với cơ sở $s,t$. Định lý cơ sở bảo đảm số đếm luôn như nhau. Điều này tương tự [số chiều](#basis) trong đại số tuyến tính, với "đại số trên" thay cho "thuộc không gian sinh bởi".

### Bậc siêu việt cộng dọc theo tháp

:::theorem Trích dẫn
Với các trường $K\subset F\subset L$ có bậc siêu việt hữu hạn,
$$\operatorname{trdeg}_KL=\operatorname{trdeg}_KF+\operatorname{trdeg}_FL.$$

[Bậc của mở rộng trường](#extensions) nhân dọc theo tháp, còn bậc siêu việt thì cộng. Một mở rộng đại số đóng góp $0$. Vì thế việc thêm $\sqrt2$ hoặc $i$ không bao giờ thay đổi đáp số.

### Điều đã biết về các hằng số cụ thể

| Trường | Bậc siêu việt trên $\mathbb Q$ | Tình trạng |
|---|---|---|
| $\mathbb Q(e)$ | $1$ | Hermite, 1873 |
| $\mathbb Q(\pi)$ | $1$ | Lindemann, 1882 |
| $\mathbb Q(\pi,e^\pi)$ | $2$ | Nesterenko, 1996 |
| $\mathbb Q(\pi,e)$ | $1$ hoặc $2$ | chưa được xác định trong tài liệu đã thẩm định |

Hàng cuối rất đáng chú ý. Cả hai số đều siêu việt, nhưng tài liệu đã thẩm định chưa có chứng minh rằng chúng độc lập đại số. Bài về [giả thuyết Schanuel](#schanuel) cho thấy giả thuyết ấy sẽ giải quyết câu hỏi này ra sao.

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

### Thêm hai cặp

Với $f=s^2+t^2$ và $g=st$, ma trận và định thức của nó là

$$J=\begin{bmatrix}2s&2t\\t&s\end{bmatrix},\qquad\det J=2s^2-2t^2.$$

Định thức không phải đa thức không, nên $f$ và $g$ độc lập.

Với $f=s+t$ và $g=s^2+2st+t^2$, ta được

$$J=\begin{bmatrix}1&1\\2s+2t&2s+2t\end{bmatrix},\qquad\det J=0.$$

Ở đây $g=f^2$ nên có một quan hệ. Trên trường đặc số không, điều này không phải ngẫu nhiên. Chiều ngược lại của định lý cũng đúng: nếu định thức là đa thức không thì cặp ấy phụ thuộc. Ta trích dẫn chiều này mà không chứng minh.

### Phép thử ngẫu nhiên

Khai triển định thức lớn gồm các đa thức rất chậm. Tính giá trị của nó tại một điểm thì nhanh. Người học khoa học máy tính có thể dùng kết quả sau.

:::theorem Đa thức khác không có ít nghiệm trong một lưới điểm
Cho $F$ là đa thức khác không có bậc toàn phần $d$ theo $n$ biến trên một trường, và $S$ là tập con hữu hạn của trường đó. Một điểm chọn đều từ $S^n$ thỏa $F=0$ với xác suất không quá $d/|S|$.

:::proof
Với $n=1$, đa thức bậc $d$ có không quá $d$ nghiệm. Với $n$ lớn hơn, viết $F=F_kX_n^k+\cdots$ với $F_k\ne0$ là đa thức bậc không quá $d-k$ theo các biến còn lại. Theo quy nạp, $F_k$ triệt tiêu tại điểm được chọn với xác suất không quá $(d-k)/|S|$. Nếu nó không triệt tiêu thì $F$ là đa thức bậc $k$ theo $X_n$ và tọa độ cuối rơi vào một nghiệm với xác suất không quá $k/|S|$. Tổng hai xác suất không quá $d/|S|$.

Một giá trị khác không chứng minh chắc chắn tính độc lập. Nếu định thức có bậc $2$ và triệt tiêu tại mười điểm ngẫu nhiên có tọa độ trong $\{1,\ldots,1000\}$, thì hoặc nó bằng không, hoặc một biến cố có xác suất không quá $(2/1000)^{10}$ đã xảy ra.

:::check
Tính định thức trên tại $s=7,t=3$.
Giữ đúng thứ tự hai hàng.
Kết quả là $7-3=4$.
4

:::exercise
Trên $\mathbb F_p$, chứng minh $s^p,t$ độc lập đại số dù định thức Jacobi bằng không.
Theo dõi số mũ sau khi thế.
Các đơn thức khác nhau $X^iY^j$ cho các đơn thức khác nhau $s^{pi}t^j$ nên không đa thức khác không nào triệt tiêu. Tuy nhiên $D_s(s^p)=p s^{p-1}=0$ trong trường này. Định thức bằng không ở đây chưa đủ để kết luận.

## Một số siêu việt cụ thể | liouville | An explicit transcendental number | Elementary proof

Hầu hết các số thực là số siêu việt, nhưng chứng minh điều đó cho một số cho trước thì khó. Liouville tìm ra những ví dụ tường minh đầu tiên năm 1844. Chứng minh của ông có cùng hai nửa như các chứng minh trong hình học tensor số học: một cận dưới số học và một cận trên giải tích không thể cùng đúng.

### Một phân số có thể gần $\sqrt2$ đến đâu?

Cho $\frac pq$ là phân số với $q\ge1$ và $|\sqrt2-\frac pq|\le\frac1{10}$. Số nguyên $p^2-2q^2$ khác không vì $\sqrt2$ vô tỉ. Số nguyên khác không có giá trị tuyệt đối ít nhất bằng $1$. Do đó

$$\left|\sqrt2-\frac pq\right|=\frac{|p^2-2q^2|}{q^2\left(\sqrt2+\frac pq\right)}\ge\frac1{3q^2},$$

vì $\sqrt2+\frac pq\le2\sqrt2+\frac1{10}<3$. Hãy so sánh với các phân số tốt nhất.

| $\frac pq$ | Sai số | $\frac1{3q^2}$ |
|---|---|---|
| $\frac{3}{2}$ | $0.08579$ | $0.08333$ |
| $\frac{7}{5}$ | $0.01421$ | $0.01333$ |
| $\frac{17}{12}$ | $0.00245$ | $0.00231$ |
| $\frac{41}{29}$ | $0.00042$ | $0.00040$ |

Cận này gần sát sự thật. Phân số chỉ có thể tiến gần $\sqrt2$ với cái giá là mẫu số lớn.

### Mọi số đại số đều giữ khoảng cách

:::theorem Liouville
Cho $\alpha$ là số thực, nghiệm của một đa thức bậc $n\ge2$ có hệ số nguyên và không có nghiệm hữu tỉ. Tồn tại hằng số $c>0$ sao cho mọi phân số với $q\ge1$ thỏa
$$\left|\alpha-\frac pq\right|\ge\frac c{q^n}.$$

:::proof
Gọi $F$ là đa thức ấy. Số $q^nF(\frac pq)$ là số nguyên vì $q^n$ khử mọi mẫu số. Nó khác không vì $F$ không có nghiệm hữu tỉ. Do đó $|F(\frac pq)|\ge q^{-n}$. Đây là nửa số học.

Với nửa giải tích, ta có thể giả sử $|\alpha-\frac pq|\le1$. Đa thức $F(x)-F(\alpha)=F(x)$ chia hết cho $x-\alpha$, nên $F(x)=(x-\alpha)G(x)$ với một đa thức $G$. Trên đoạn từ $\alpha-1$ đến $\alpha+1$, hàm $|G|$ không vượt quá một số $C\ge1$ nào đó. Do đó $|F(\frac pq)|\le C\,|\alpha-\frac pq|$. Kết hợp hai nửa cho định lý với $c=\frac1C$. Nếu khoảng cách lớn hơn $1$, bất đẳng thức vẫn đúng vì $c\le1$.

### Một số tiến lại quá gần

:::theorem
Số $L=\sum_{k=1}^\infty10^{-k!}=0.110001000000000000000001\ldots$ là số siêu việt.

:::proof
Cắt tổng sau $k=m$. Kết quả là phân số $\frac pq$ với $q=10^{m!}$. Phần còn lại bắt đầu bằng $10^{-(m+1)!}$ và các số hạng sau nhỏ hơn rất nhiều, nên

$$0<L-\frac pq<2\cdot10^{-(m+1)!}=\frac2{q^{m+1}}.$$

Các chữ số thập phân của $L$ không tuần hoàn vì khoảng cách giữa các chữ số một ngày càng tăng. Vậy $L$ vô tỉ. Giả sử $L$ là số đại số. Đa thức nguyên bất khả quy của nó có bậc $n\ge2$ nào đó và không có nghiệm hữu tỉ. Định lý Liouville cho $c/q^n<2/q^{m+1}$, tức là $q^{m+1-n}<2/c$, với mọi $m$. Vế trái tăng không giới hạn khi $m$ tăng. Đây là mâu thuẫn.

### Cùng hai nửa ấy

| Bước | Ở đây | Hình học tensor số học |
|---|---|---|
| Số nguyên khác không | $q^nF(\frac pq)$ | một định thức con của tensor đích sau khi khử mẫu |
| Cận dưới số học | ít nhất $1$ | chia hết cho lũy thừa cao của $2$ và khác không |
| Cận trên giải tích | $\frac pq$ gần $\alpha$ | sai số thứ hai nhỏ |

Bài [Từ cận dưới đến lý thuyết số](#trace-bound) dùng khuôn mẫu này với một vết. Các chứng minh siêu việt hiện đại dùng nó với một đa thức phụ trợ, do [bổ đề Siegel](#siegel) cung cấp.

:::check
Áp dụng định lý Liouville cho nghiệm của một đa thức bậc ba không có nghiệm hữu tỉ. Lũy thừa nào của $q$ xuất hiện trong cận dưới?
Đọc bậc của đa thức.
Bậc là $n=3$ nên cận là $c/q^3$.
3

:::exercise
Chứng minh $p^2-3q^2$ không bao giờ bằng không với $q\ge1$, rồi suy ra một cận giống như với $\sqrt2$.
Dùng tính vô tỉ của $\sqrt3$ và giả sử $|\sqrt3-\frac pq|\le\frac1{10}$.
Nếu bằng không thì $\sqrt3=\frac pq$ là số hữu tỉ. Vậy $|p^2-3q^2|\ge1$. Chia cho $q^2(\sqrt3+\frac pq)$ và dùng $2\sqrt3+\frac1{10}<4$ ta được $|\sqrt3-\frac pq|\ge\frac1{4q^2}$.

:::exercise
Phương pháp này có chứng minh được $e$ siêu việt không?
Hỏi xem các phân số xấp xỉ $e$ tốt đến đâu.
Không trực tiếp. Phương pháp cần các phân số tiến gần hơn mọi lũy thừa cố định của $\frac1q$. Số $e$ không có những xấp xỉ như vậy. Chứng minh của Hermite giữ nguyên hai nửa ấy và thay các phân số bằng các tích phân xấp xỉ đồng thời nhiều lũy thừa của $e$.
