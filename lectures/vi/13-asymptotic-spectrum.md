# 13. Phổ tiệm cận | Từ phép toán nửa vành đến đối ngẫu Strassen

## Nửa vành tensor | semiring | Tensors as a semiring | Established

Sự khác biệt giữa [tổng thông thường và tổng trực tiếp](#spectral) đã xuất hiện với vô hướng. Cộng hai bản sao của $1$ trong cùng tọa độ cho $2$. Đặt trong hai khối riêng cho tensor đường chéo cỡ hai. Chỉ phép thứ hai giữ được hai lựa chọn riêng biệt.

:::definition Nửa vành giao hoán
Phép cộng và phép nhân có tính kết hợp và giao hoán, với các phần tử đơn vị tương ứng $0,1$. Phép nhân phân phối đối với phép cộng và nhân với $0$ cho $0$. Không đòi hỏi phần tử đối. Các số nguyên không âm là một ví dụ.

### Khi nào coi hai tensor là như nhau?

Cố định trường và danh sách gồm ít nhất hai vị trí. Đồng nhất các tensor có thể hạn chế qua lại bằng [ánh xạ tuyến tính cục bộ](#restriction). Điều này loại bỏ khác biệt do đổi cơ sở và thêm tọa độ không. Ký hiệu lớp là $[T]$. Dùng tổng trực tiếp làm phép cộng và tích tensor theo từng vị trí làm phép nhân. Tensor không đóng vai trò số không. Tensor đơn khác không đóng vai trò số một.

:::proof Vì sao các phép toán xác định trên lớp
Với các ánh xạ cục bộ trên hai thừa số, lấy tổng trực tiếp theo khối hoặc tích tensor của chúng tại mỗi vị trí. Cách này bảo toàn phép hạn chế theo cả hai chiều. Hoán vị tọa độ cục bộ cho tính giao hoán và kết hợp đến sai khác tương đương. Tính phân phối dùng đồng nhất cục bộ
$$U\otimes(V\oplus W)\cong(U\otimes V)\oplus(U\otimes W).$$

Với tensor đường chéo chung $D_r$ trên mọi vị trí, ta có $D_r\oplus D_s\cong D_{r+s}$ và $D_r\otimes D_s\cong D_{rs}$. Trong đẳng thức đầu, phân biệt lựa chọn bằng khối. Trong đẳng thức sau, dùng một cặp.

:::check
Kích thước đường chéo của $D_2\otimes(D_3\oplus D_4)$ là bao nhiêu?
Đếm các lựa chọn.
$2(3+4)=14$.
14

:::exercise
Vì sao phép cộng từng phần tử không xác định tốt trên các lớp này khi làm việc trên trường thực?
Thay một bản sao của $T$ bằng $-T$.
Với $T$ khác không, đổi dấu tại một vị trí là khả nghịch. Tuy nhiên $T+T=2T$ khác không và $T+(-T)=0$. Đầu vào tương đương cho đầu ra không tương đương.

## Đối ngẫu Strassen và hạng tiệm cận | duality | Strassen duality and asymptotic rank | Established

Một [điểm phổ](#spectral) biến tổng trực tiếp và tích thành phép toán số học, đồng thời tôn trọng phép hạn chế. Toàn bộ các phép thử như vậy cho biết điều gì?

:::definition Hạng tiệm cận
Với tensor $T$ khác không, đặt
$$\widetilde R(T)=\lim_{n\to\infty}R(T^{\otimes n})^{1/n}.$$
Nhân các phân tích cho $R(T^{\otimes(m+n)})\le R(T^{\otimes m})R(T^{\otimes n})$. Vì thế các logarit có tính dưới cộng.

Để thấy sự hội tụ, viết $n=km+r$ với $0\le r<m$. Nếu $a_n$ là logarit hạng và $a_0=0$ thì $a_n/n\le(ka_m+a_r)/n$. Với $m$ cố định, phần dư bị chặn. Giới hạn trên không vượt quá bất kỳ $a_m/m$ nào, còn giới hạn dưới ít nhất bằng cận dưới đúng của chúng. So sánh với chiều bất đẳng thức ngược lại cho [hạng dưới](#subrank).

### Điều gì suy ra chỉ từ tiên đề?

Áp dụng điểm phổ $\varphi$ cho hai phép hạn chế định nghĩa hạng và hạng dưới của $n$ bản sao. Vì $\varphi(D_r)=r$, ta có

$$Q(T^{\otimes n})\le\varphi(T)^n\le R(T^{\otimes n}).$$

Lấy căn rồi lấy giới hạn. Mọi giá trị phổ đều nằm giữa hai đại lượng tiệm cận. Lập luận này chưa tạo ra điểm đạt một trong hai đầu mút.

:::theorem Đối ngẫu Strassen cho tensor, trích dẫn
Với toàn bộ [nửa vành tensor](#semiring) cùng phép hạn chế, trường cố định và bậc cố định ít nhất là hai, gọi $X$ là phổ tiệm cận. Khi đó
$$\widetilde Q(T)=\min_{\varphi\in X}\varphi(T),\qquad \widetilde R(T)=\max_{\varphi\in X}\varphi(T).$$
Về lập luận tồn tại, xem [Wigderson và Zuiddam, Định lý 4.1](https://www.math.ias.edu/~avi/PUBLICATIONS/Wigderson_Zuiddam_Final_2025.pdf). Các hệ hình học trong ATG còn phải thỏa điều kiện giữa các cách đặt điểm.

:::check
Một phép trải phẳng của $T$ có hạng $6$. Phép thử này cho cận dưới nào của hạng tiệm cận?
Hạng trải phẳng có tính nhân.
Hạng của $n$ bản sao ít nhất là $6^n$, cho kết quả $6$.
6

:::exercise
Với $T=e_0\otimes I_3$ trên ba vị trí, xác định hai đầu mút.
Lần lượt tách từng vị trí.
Lát cắt thứ nhất có hạng $1$, lát cắt thứ hai có hạng $3$. Chọn một phần tử cho hạng dưới ít nhất bằng một, và ba số hạng đơn là đủ. Cả hai cận được duy trì khi lấy lũy thừa, cho hai đầu mút $1,3$.

## Từ giới hạn đến phân rã chính xác các lũy thừa của W | interpolation | From a limit to an exact decomposition of W powers | Elementary proof

Trên trường số thực, [tensor W](#cprank) cần ba số hạng đơn. [Phép tính hạng biên](#border) xấp xỉ nó bằng hai số hạng. Ta có thể dùng xấp xỉ ấy để tính **chính xác** nhiều bản sao hay không?

### Đa thức khuyết một giá trị

Viết $e_{ijk}=e_i\otimes e_j\otimes e_k$, $W=e_{100}+e_{010}+e_{001}$ và $U=e_{110}+e_{101}+e_{011}$. Với $t\ne0$, khai triển tử số cho ta

$$P(t)=\frac{(e_0+te_1)^{\otimes3}-e_{000}}{t}=W+tU+t^2e_{111}.$$

Vế phải xác định $P(0)=W$. Với mỗi đầu vào khác không, vế trái cho hạng nhiều nhất bằng hai. Ta khôi phục hệ số tự do bằng cách tổ hợp các giá trị. Chẳng hạn, $3P(1)-3P(2)+P(3)=W$ vì tổng các trọng số bằng một và chúng triệt tiêu cả hai lũy thừa dương của biến. Cách này cần tới sáu số hạng cho một bản sao.

### Một biến cho mọi bản sao

:::theorem
Khi nhóm các vị trí tương ứng, ta có $2^n\le R(W^{\otimes n})\le(2n+1)2^n$. Do đó $\widetilde R(W)=2$.

:::proof
Mỗi phần tử của $A(t)=P(t)^{\otimes n}$ là một đa thức bậc không quá $2n$. Với mỗi số nguyên $j$ từ một đến $2n+1$, đặt

$$L_j(t)=\prod_{1\le k\le 2n+1,\ k\ne j}\frac{t-k}{j-k}.$$

Đa thức này bằng một tại $j$ và bằng không tại mọi điểm lấy mẫu còn lại. Do đó $A(t)=\sum_j L_j(t)A(j)$ theo từng phần tử. Hiệu hai vế có bậc không quá $2n$ và có ít nhất $2n+1$ nghiệm phân biệt. Thay $t=0$ thu được tensor cần tìm. Mỗi mẫu khai triển thành nhiều nhất $2^n$ số hạng đơn. Gộp hệ số của mẫu vào vị trí đầu rồi cộng các phân rã.

Để có cận dưới, ma trận trải phẳng theo vị trí đầu của $W$ có hai hàng độc lập. Lũy thừa tensor của ma trận này có hạng $2^n$. Lấy căn ở hai cận chứng minh kết luận về [hạng tiệm cận](#duality) vì $(2n+1)^{1/n}\to1$.

Xem phương pháp nội suy tổng quát trong [bài của Christandl, Jensen và Zuiddam](https://arxiv.org/abs/1705.09379). Ở đây mọi phép tính đều chính xác. Lập luận này không kiểm soát độ lớn của các hệ số trung gian.

:::check
Chứng minh này dùng bao nhiêu điểm lấy mẫu khác không cho bảy bản sao?
Lấy cận bậc cộng một.
Cần $2\cdot7+1=15$ mẫu.
15

:::exercise
Chứng minh hạng của bảy bản sao nhỏ hơn hẳn tích bảy hạng riêng. Vì sao dùng chung một biến lại có lợi?
So sánh cận nội suy với $3^7$.
Cận trên là $15\cdot128=1920<2187$. Nội suy riêng theo bảy biến sẽ dùng $3^7$ bộ điểm lấy mẫu. Cho mọi biến bằng nhau vẫn bảo toàn hệ số tự do vì mọi số mũ đều không âm.
