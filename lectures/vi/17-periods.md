# 17. Chu kỳ và cấu trúc Hodge | Tích phân dọc chu trình và mô tả phép lọc bằng đại số tuyến tính

## Chu kỳ của xuyến phức | periods | Periods of a complex torus | Established

Số $2\pi i$ là một tích phân. Đi một vòng ngược chiều kim đồng hồ trên đường tròn $z(t)=e^{it}$. Vì $dz=ie^{it}dt$ nên

$$\int_{|z|=1}\frac{dz}{z}=\int_0^{2\pi}i\,dt=2\pi i.$$

:::definition Chu kỳ của một vi phân
Tích phân một dạng vi phân đóng trên một chu trình kín cho một chu kỳ. Ở đây chu trình có thể là đường khép kín hoặc tổ hợp nguyên của các đường đó. Dọc đường $z(t)$, tích phân $f(z)\,dz$ bằng tích phân $f(z(t))z'(t)$ trên khoảng tham số. Đảo hướng làm đổi dấu tích phân.

### Lưới $\Lambda=\mathbb Z+\tau\mathbb Z$

:::note Ký hiệu
Với số phức $\tau=x+iy$, trong đó $x,y$ là số thực, $\operatorname{Im}\tau=y$ là phần ảo và $\bar\tau=x-iy$ là số phức liên hợp. Tương tự, $dz=dx+i\,dy$ và $d\bar z=dx-i\,dy$.

Chọn $\operatorname{Im}\tau>0$. Đồng nhất hai số phức khi hiệu thuộc $\Lambda$. Không gian thương $E=\mathbb C/\Lambda$ là xuyến phức. Các cạnh đối của hình bình hành cơ sở được dán lại. Vì vậy hai đường từ không đến $1$ và từ không đến $\tau$ trở thành các vòng $a,b$.

Tịnh tiến theo một phần tử lưới giữ nguyên $dz$, nên vi phân này xác định trên xuyến. Hai chu kỳ là $1,\tau$. Vi phân liên hợp $d\bar z$ cho $1,\bar\tau$. Đặt các chu trình theo hàng ta được

$$P=\begin{bmatrix}1&1\\\tau&\bar\tau\end{bmatrix},\qquad\det P=\bar\tau-\tau\ne0.$$

Bản thân tọa độ $z$ thay đổi một phần tử lưới nên không thể làm nguyên hàm đơn trị toàn cục của $dz$. Với ứng dụng số học còn cần chỉ rõ dữ liệu đại số của đa tạp và vi phân. Việc chọn $\tau$ phức tùy ý không áp đặt điều kiện đó.

:::check
Với $\tau=i$, phần ảo của chu kỳ của $dz$ trên $2a+3b$ bằng bao nhiêu?
Cộng các chu kỳ với hệ số đã cho.
Chu kỳ là $2+3i$, có phần ảo $3$.
3

:::exercise
Thay $b$ bằng $b+a$. Lưới chu kỳ có thay đổi không?
Biểu diễn hệ sinh cũ theo hệ sinh mới.
Hệ sinh trở thành $1,\tau+1$. Trừ phần tử thứ nhất khỏi phần tử thứ hai thu lại $\tau$, nên hai môđun sinh trên các số nguyên trùng nhau.

## Từ phân rã đến lọc Hodge | hodge | From a decomposition to a Hodge filtration | Established

Trong [ma trận chu kỳ](#periods), hai cột liên hợp sinh hai đường thẳng phức phân biệt. Đây là đại số tuyến tính đằng sau cấu trúc Hodge trọng số một đơn giản nhất.

:::note Ký hiệu
- Trong $V^{p,q}$, các chữ $p,q$ là hai nhãn nguyên. Chúng không phải số nguyên tố, cũng không phải số mũ.
- $V\otimes_{\mathbb Q}\mathbb C$ là tích tensor trên $\mathbb Q$: các thừa số hữu tỉ có thể chuyển qua dấu $\otimes$. Trong một cơ sở, nó thay các tọa độ hữu tỉ bằng tọa độ phức.
- $\overline{V^{p,q}}$ là tập các liên hợp phức của các vectơ trong $V^{p,q}$.
- $\mathbb C(1,\tau)$ là tập các bội phức của vectơ $(1,\tau)$.

:::definition Cấu trúc Hodge hữu tỉ thuần
Bắt đầu với không gian vectơ hữu tỉ hữu hạn chiều $V$. Phức hóa $V_{\mathbb C}=V\otimes_{\mathbb Q}\mathbb C$ cho phép hệ số phức theo cơ sở hữu tỉ. Cấu trúc thuần trọng số $n$ là một phân rã
$$V_{\mathbb C}=\bigoplus_{p+q=n} V^{p,q},\qquad \overline{V^{p,q}}=V^{q,p}.$$
Các số Hodge là $h^{p,q}=\dim_{\mathbb C}V^{p,q}$. Lọc giảm được cho bởi $F^a=\bigoplus_{p\ge a}V^{p,n-p}$.

### Khôi phục một thành phần từ $F^p$

:::proof
Lấy liên hợp của $F^q$ giữ các thành phần có chỉ số thứ hai ít nhất bằng $q$. Giao với $F^p$ áp đặt cả hai cận dưới. Khi $p+q=n$, tổng của chúng không cho phép tăng chỉ số nào. Do đó
$$V^{p,q}=F^p\cap\overline{F^q}.$$

Với $V=\mathbb Q^2$, lấy $V^{1,0}=\mathbb C(1,\tau)$ và liên hợp của nó làm $V^{0,1}$. Định thức đã tính chứng minh tổng là trực tiếp. Lọc có số chiều $2,1,0$ ứng với $a=0,1,2$. Thay đổi $\tau$ làm đổi đường thẳng ở giữa nhưng giữ nguyên các số chiều này.

Trên tích tensor, từng chỉ số được cộng riêng. Đây là chỗ không gian có lọc gặp đại số tensor. So sánh các lọc tại những phép nhúng khác nhau cần thêm giả thiết số học. Xem [ghi chú về cấu trúc Hodge](https://math.umd.edu/~abmelrod/periodDomains.pdf) và [phát biểu so sánh ađen](#adelic-gap).

:::check
Với bình phương tensor của ví dụ, $h^{1,1}$ bằng bao nhiêu?
Ghép hai kiểu khác nhau theo cả hai thứ tự.
Mỗi thứ tự đóng góp một chiều, cho $2$.
2

:::exercise
Tìm số chiều của $F^0,F^1,F^2,F^3$ trong bình phương tensor.
Các số Hodge theo thứ tự giảm của chỉ số đầu là $1,2,1$.
Cộng số chiều của các thành phần có chỉ số đầu ít nhất bằng ngưỡng. Ta được $4,3,1,0$. Tổng số chiều khớp với $2^2$.

## Tensor hữu tỉ kiểu $(1,1)$ | rational-hodge | Rational tensors of type $(1,1)$ | Elementary proof

Hai [cấu trúc trọng số một](#hodge) có thể có cùng các số Hodge nhưng số tensor hữu tỉ độc lập thuộc một kiểu lại khác nhau. Ta có thể thấy khác biệt ngay trong không gian bốn chiều.

### Một đường thẳng phức thay đổi

Lấy $V=\mathbb Q^2$ với cơ sở $e,f$. Với số thực dương $t$, đặt $\tau=it$ trong [ví dụ xuyến phức](#periods). Đặt $u=e+itf$. Không gian phức sinh bởi vectơ này có kiểu $(1,0)$ và không gian sinh bởi $\bar u$ có kiểu $(0,1)$. Trong bình phương tensor, hai tích hỗn hợp

$$u\otimes\bar u,\qquad\bar u\otimes u$$

sinh ra toàn bộ thành phần kiểu $(1,1)$. Số chiều phức của nó luôn bằng hai. Ở đây **tensor hữu tỉ** là phần tử có cả bốn hệ số hữu tỉ trong cơ sở tensor ban đầu.

### Tách phần đối xứng và phản đối xứng

Cộng hai tích rồi chia cho hai. Lấy tích thứ hai trừ tích thứ nhất rồi chia cho $2it$. Ta được cơ sở phức mới

$$S=e\otimes e+t^2 f\otimes f,\qquad A=e\otimes f-f\otimes e.$$

:::theorem Số chiều trên trường hữu tỉ
Các tensor hữu tỉ kiểu $(1,1)$ tạo thành không gian có số chiều bằng hai nếu $t^2\in\mathbb Q$ và bằng một trong trường hợp còn lại.

:::proof
Biểu diễn $aS+bA$ bằng ma trận hệ số.
$$\begin{bmatrix}a&b\\-b&at^2\end{bmatrix}.$$
Hàng đầu buộc $a,b$ phải hữu tỉ. Nếu $a\ne0$, chia phần tử cuối cho phần tử đầu cho thấy $t^2$ cũng phải hữu tỉ. Ngược lại, các điều kiện ấy là đủ. Tensor phản đối xứng luôn tồn tại với mọi giá trị tham số.

Với $t=\sqrt2$, cả hai hướng đều hữu tỉ. Với $t=\sqrt{\sqrt2}$, chỉ còn hướng phản đối xứng là hữu tỉ. Số chiều của các bước lọc không phát hiện thay đổi này. Việc xác định một lớp hữu tỉ trên đa tạp đại số có đến từ các chu trình đại số hay không là một câu hỏi hình học riêng.

:::check
Với $t=\sqrt3$, số chiều hữu tỉ là bao nhiêu?
Bình phương tham số.
Vì $t^2=3$ nên cả hai tensor cơ sở đều hữu tỉ. Số chiều bằng hai.
2

:::exercise
Tensor hữu tỉ khác không thuộc kiểu này có thể có hạng ma trận bằng một không?
Tính định thức với $a,b$ hữu tỉ.
Định thức $a^2t^2+b^2$ dương trừ khi cả hai hệ số đều bằng không. Mọi ví dụ hữu tỉ khác không đều có hạng hai. Trên trường số phức, hai tích hỗn hợp ban đầu đã có hạng một.
