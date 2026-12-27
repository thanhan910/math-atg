# 16. Chu kỳ và cấu trúc Hodge | Tích phân dọc chu trình và mô tả phép lọc bằng đại số tuyến tính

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

### Một lưới đến từ một phương trình

Bắt đầu với đường cong đại số $y^2=x^3-x$ và vi phân $\omega=\frac{dx}y$. Mọi hệ số đều hữu tỉ. Một vòng đi từ $x=1$ ra vô cùng trên nhánh $y>0$ rồi trở về trên nhánh $y<0$. Chu kỳ của nó là

$$\Omega=2\int_1^\infty\frac{dx}{\sqrt{x^3-x}}\approx5.244.$$

Phép thế $(x,y)\mapsto(-x,iy)$ biến đường cong thành chính nó, vì $(iy)^2=-y^2=(-x)^3-(-x)$. Nó nhân vi phân với một hằng số:

$$\frac{d(-x)}{iy}=\frac{-1}i\cdot\frac{dx}y=i\,\omega.$$

Vậy $i\Omega$ cũng là một chu kỳ, và lưới chu kỳ được biến thành chính nó khi nhân với $i$. Đường cong này cho xuyến vuông $\tau=i$, sai khác một phép co giãn của mặt phẳng. Phương trình là dữ liệu số học. Số $\Omega$ là thứ mà phép tích phân tạo ra từ đó.

### Những số nào là chu kỳ?

Trong số học, ta xét tích phân của các hàm đại số có hệ số hữu tỉ trên những miền mô tả bởi các bất đẳng thức đa thức hệ số hữu tỉ.

| Số | Tích phân |
|---|---|
| $\ln2$ | $\int_1^2\frac{dx}x$ |
| $\pi$ | $2\int_{-1}^1\sqrt{1-x^2}\,dx$ |
| $\Omega$ | tích phân ở trên |

Chỉ có đếm được tích phân như vậy, nên hầu hết các số phức không phải chu kỳ theo nghĩa này. Khi $\tau$ được chọn tùy ý, các phần tử của ma trận chu kỳ không nhất thiết là những số thuộc loại đó.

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

### Số Hodge của các lũy thừa tensor

Lấy ví dụ trọng số một và lập lũy thừa tensor với $n$ thừa số. Mỗi thừa số đóng góp kiểu $(1,0)$ hoặc $(0,1)$. Số cách có được kiểu $(p,n-p)$ là số cách chọn $p$ thừa số trong $n$. Với $n=3$:

| Ngưỡng $a$ | $h^{a,3-a}$ | $\dim F^a$ |
|---|---|---|
| $3$ | $1$ | $1$ |
| $2$ | $3$ | $4$ |
| $1$ | $3$ | $7$ |
| $0$ | $1$ | $8$ |

Mỗi số chiều của lọc bằng tổng các số Hodge ở hàng của nó và các hàng phía trên.

### Một hệ quả đầu tiên

:::theorem
Cấu trúc Hodge hữu tỉ thuần có trọng số lẻ có số chiều chẵn.

:::proof
Phép liên hợp phức biến $V^{p,q}$ thành $V^{q,p}$, nên $h^{p,q}=h^{q,p}$. Nếu $p+q$ lẻ thì $p\ne q$ và các thành phần ghép thành từng cặp có cùng số chiều.

Nói riêng, một đường thẳng hữu tỉ chỉ có thể mang cấu trúc trọng số chẵn, và phải có kiểu $(k,k)$. Với $k=1$, đường thẳng này xuất hiện trong bài tiếp theo, bên trong bình phương tensor.

### Vì sao dùng lọc mà không dùng phân rã

Giả sử $\tau$ thay đổi. Đường thẳng $F^1$ sinh bởi $(1,\tau)$, có tọa độ là đa thức theo $\tau$. Đường thẳng bù $V^{0,1}$ sinh bởi $(1,\bar\tau)$ và cần đến phép liên hợp phức. Vậy lọc thay đổi theo $\tau$ một cách đại số, còn phân rã thì không.

Còn một lý do thứ hai. Trên trường $p$-adic không có phép liên hợp phức nào để tạo ra phân rã, nhưng các lọc vẫn có nghĩa. Vì vậy một phép so sánh trên mọi chỗ, như trong [bối cảnh ađen](#adelic-gap), phải được phát biểu cho các lọc.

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

### Kiểm tra cơ sở mới bằng khai triển

Viết hai tích hỗn hợp với $u=e+itf$ và $\bar u=e-itf$:

$$u\otimes\bar u=e\otimes e-it\,e\otimes f+it\,f\otimes e+t^2f\otimes f,$$
$$\bar u\otimes u=e\otimes e+it\,e\otimes f-it\,f\otimes e+t^2f\otimes f.$$

Một nửa của tổng là $S$. Lấy tích thứ hai trừ tích thứ nhất được $2it(e\otimes f-f\otimes e)$, và chia cho $2it$ cho $A$.

### Bảng các tham số

| $t$ | $t^2$ | Số chiều hữu tỉ |
|---|---|---|
| $1$ | $1$ | $2$ |
| $\sqrt2$ | $2$ | $2$ |
| $\sqrt{\sqrt2}$ | $\sqrt2$ | $1$ |
| $\pi$ | $\pi^2$ | $1$ |

Hàng cuối dùng tính vô tỉ của $\pi^2$. Chỉ có đếm được tham số cho số chiều $2$. Với $t$ chọn ngẫu nhiên, số chiều là $1$.

### Hai tensor này từ đâu ra

Tensor $A$ có mặt với mọi xuyến. Nó ghi lại số giao của hai vòng: các vòng $a$ và $b$ của [xuyến](#periods) gặp nhau một lần, và đổi chỗ chúng làm đổi dấu. Tensor $S$ thì đặc biệt. Nó tồn tại đúng khi xuyến có nhiều ánh xạ vào chính nó hơn các ánh xạ hiển nhiên. Bài tiếp theo chứng minh mối liên hệ này.

:::check
Với $t=\sqrt3$, số chiều hữu tỉ là bao nhiêu?
Bình phương tham số.
Vì $t^2=3$ nên cả hai tensor cơ sở đều hữu tỉ. Số chiều bằng hai.
2

:::exercise
Tensor hữu tỉ khác không thuộc kiểu này có thể có hạng ma trận bằng một không?
Tính định thức với $a,b$ hữu tỉ.
Định thức $a^2t^2+b^2$ dương trừ khi cả hai hệ số đều bằng không. Mọi ví dụ hữu tỉ khác không đều có hạng hai. Trên trường số phức, hai tích hỗn hợp ban đầu đã có hạng một.

## Ánh xạ từ xuyến vào chính nó | torus-maps | Maps from a torus to itself | Elementary proof

Mọi xuyến đều có thể nhân với một số nguyên. Một số ít xuyến đặc biệt còn nhân được với một số phức không phải số nguyên. Bài này tìm chúng và giải thích tensor hữu tỉ phụ trội của [bài trước](#rational-hodge).

### Những phép nhân nào được phép?

Cho $\Lambda=\mathbb Z+\tau\mathbb Z$ với $\operatorname{Im}\tau>0$, và $E=\mathbb C/\Lambda$. Ánh xạ $z\mapsto\alpha z$ của mặt phẳng cho một ánh xạ xác định $E\to E$ khi các điểm đã đồng nhất vẫn được đồng nhất, tức là khi $\alpha\lambda\in\Lambda$ với mọi $\lambda\in\Lambda$. Chỉ cần kiểm tra hai phần tử sinh:

$$\alpha\cdot1=a+b\tau,\qquad\alpha\cdot\tau=c+d\tau,\qquad a,b,c,d\in\mathbb Z.$$

Mọi số nguyên $\alpha$ đều được, với $b=c=0$ và $a=d=\alpha$.

:::definition Phép nhân phức
Xuyến có **phép nhân phức** nếu một số $\alpha$ không nguyên thỏa $\alpha\lambda\in\Lambda$ với mọi $\lambda\in\Lambda$.

:::theorem
Xuyến $\mathbb C/(\mathbb Z+\tau\mathbb Z)$ có phép nhân phức đúng khi $\tau$ là nghiệm của một đa thức bậc hai có các hệ số nguyên không đồng thời bằng không.

:::proof
Giả sử $\alpha$ không phải số nguyên. Khi đó $b\ne0$, vì $b=0$ cho $\alpha=a$. Thế $\alpha=a+b\tau$ vào phương trình thứ hai:
$$b\tau^2+(a-d)\tau-c=0.$$

Ngược lại, cho $A\tau^2+B\tau+C=0$ với các số nguyên $A,B,C$. Ở đây $A\ne0$ vì $\tau$ không phải số thực. Lấy $\alpha=A\tau$. Khi đó $\alpha\cdot1=A\tau$ và $\alpha\cdot\tau=A\tau^2=-B\tau-C$ đều thuộc $\Lambda$, và $\alpha$ không phải số thực nên không phải số nguyên.

### Xuyến vuông

Với $\tau=i$, lấy $\alpha=1+i$. Khi đó $\alpha\cdot1=1+i$ và $\alpha\cdot i=-1+i$. Ma trận của ánh xạ trên lưới và định thức của nó là

$$\begin{bmatrix}1&1\\-1&1\end{bmatrix},\qquad\det=2=|1+i|^2.$$

Định thức đếm số điểm mà ánh xạ gửi về không. Ở đây chúng là $0$ và $\frac{1+i}2$. Nói chung, ma trận có các hàng $(a,b)$ và $(c,d)$ có định thức $|\alpha|^2$, hệ số phóng đại diện tích. Vết của nó là $\alpha+\bar\alpha$. Vậy $\alpha$ là nghiệm của $x^2-(a+d)x+(ad-bc)$, và nó là một [số nguyên đại số](#integers).

Đường cong $y^2=x^3-x$ thể hiện cùng tính đối xứng trong phương trình của nó. Ánh xạ $(x,y)\mapsto(-x,iy)$ trong bài về [chu kỳ](#periods) chính là phép nhân với $i$.

### Mối liên hệ với tensor hữu tỉ

:::theorem
Với $\tau=it$ và $t>0$, các tensor hữu tỉ kiểu $(1,1)$ có số chiều $2$ đúng khi xuyến có phép nhân phức.

:::proof
Theo bài trước, số chiều bằng $2$ đúng khi $t^2$ hữu tỉ. Nếu $t^2=\frac mn$ với các số nguyên dương thì $\tau^2=-\frac mn$, nên $n\tau^2+m=0$ và $\tau$ là nghiệm của một đa thức bậc hai hệ số nguyên.

Ngược lại, cho $A\tau^2+B\tau+C=0$ với các số nguyên và $A\ne0$. Thế $\tau=it$ được $-At^2+C+iBt=0$. Phần ảo buộc $B=0$, và khi đó $t^2=\frac CA$ hữu tỉ.

Vậy một đối xứng phụ trội của xuyến hiện ra dưới dạng một tensor hữu tỉ phụ trội. Đây là trường hợp đơn giản nhất của một nguyên lý chung: các ánh xạ và chu trình đại số tạo ra tensor hữu tỉ có kiểu cân bằng $(k,k)$. Giả thuyết Hodge hỏi liệu với các đa tạp đại số xạ ảnh, mọi lớp hữu tỉ thuộc kiểu như vậy có đến từ con đường này hay không.

:::check
Với $\tau=i$, phép nhân với $2+i$ gửi bao nhiêu điểm của xuyến về không?
Tính $|\alpha|^2$.
$|2+i|^2=4+1=5$.
5

:::exercise
Chứng minh xuyến với $\tau=\frac{1+i\sqrt3}2$ được biến thành chính nó bởi phép quay $60$ độ.
Tìm một phương trình bậc hai cho $\tau$.
Ta có $\tau^2-\tau+1=0$, nên $\tau\cdot\tau=\tau-1\in\Lambda$ và $\tau\cdot1=\tau\in\Lambda$. Vậy phép nhân với $\alpha=\tau$ được phép. Vì $|\tau|=1$ và góc của nó là $60$ độ, đây là phép quay. Lũy thừa bậc sáu của nó là ánh xạ đồng nhất.

:::exercise
Xuyến với $\tau=i\sqrt{\sqrt2}$ có phép nhân phức không?
Dùng định lý cuối.
Ở đây $t^2=\sqrt2$ vô tỉ. Số chiều hữu tỉ bằng $1$, nên chỉ các số nguyên nhân lưới vào chính nó. Câu trả lời là không.
