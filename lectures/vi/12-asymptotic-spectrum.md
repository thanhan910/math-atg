# 12. Phổ tiệm cận | Từ phép toán nửa vành đến đối ngẫu Strassen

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

### Hai vị trí: nửa vành chính là các số tự nhiên

:::theorem
Với tensor trên hai vị trí, lớp $[T]$ được xác định bởi hạng của ma trận $T$. Ánh xạ $[T]\mapsto\operatorname{rank}T$ biến tổng trực tiếp thành tổng và tích tensor thành tích.

:::proof
Giả sử $T$ có hạng $r$. Phép khử Gauss theo hàng và theo cột gồm các ánh xạ cục bộ, mỗi lần tại một vị trí. Nó biến $T$ thành tensor đường chéo $D_r$ kèm một số hàng và cột bằng không, và các bước đều có thể đảo ngược. Do đó $[T]=[D_r]$. Hai quy tắc số học chính là các đồng nhất $D_r\oplus D_s\cong D_{r+s}$ và $D_r\otimes D_s\cong D_{rs}$.

Vậy một ma trận chỉ có một thước đo kích thước. Mọi phép thử hợp lý trên hai vị trí đều trả lại hạng.

### Ba vị trí: nhiều hơn một kích thước

Với ba vị trí, các lớp không còn là các con số. Gọi $E_{12}$ là một dây nhị phân giữa vị trí $1$ và $2$, kèm một vectơ cố định tại vị trí $3$, và định nghĩa $E_{23}$ tương tự. Tách riêng từng vị trí cho các hạng sau.

| Tensor | Riêng vị trí $1$ | Riêng vị trí $2$ | Riêng vị trí $3$ |
|---|---|---|---|
| $E_{12}$ | $2$ | $2$ | $1$ |
| $E_{23}$ | $1$ | $2$ | $2$ |
| $D_2$ | $2$ | $2$ | $2$ |
| $W$ | $2$ | $2$ | $2$ |

Phép hạn chế không làm tăng cột nào. Không dây nào trong hai dây hạn chế được thành dây kia, nên hai lớp của chúng **không so sánh được**. Hai hàng cuối giống nhau ở mọi cột, nhưng $W$ có [hạng tensor $3$](#cprank) còn $D_2$ có hạng $2$. Các lớp $[W]$ và $[D_2]$ khác nhau dù không lát cắt nào phân biệt được chúng.

Đây là lý do cho bài tiếp theo. Khi một con số không đủ, ta gom tất cả các phép thử bằng số tôn trọng hai phép toán và thứ tự.

:::check
Kích thước đường chéo của $D_2\otimes(D_3\oplus D_4)$ là bao nhiêu?
Đếm các lựa chọn.
$2(3+4)=14$.
14

:::exercise
Vì sao phép cộng từng phần tử không xác định tốt trên các lớp này khi làm việc trên trường thực?
Thay một bản sao của $T$ bằng $-T$.
Với $T$ khác không, đổi dấu tại một vị trí là khả nghịch. Tuy nhiên $T+T=2T$ khác không và $T+(-T)=0$. Đầu vào tương đương cho đầu ra không tương đương.

:::exercise
Gọi $E_{13}$ là dây nhị phân giữa vị trí $1$ và $3$. Tìm ba hạng ứng với việc tách từng vị trí của $E_{12}\otimes E_{23}\otimes E_{13}$, rồi nêu một tensor quen thuộc có cùng các hạng.
Mỗi vị trí là đầu của hai dây.
Mỗi vị trí giữ hai chỉ số nhị phân đi qua lát cắt của nó, nên cả ba hạng bằng $4$. Tích này là tensor nhân ma trận $2$ nhân $2$. Tensor đường chéo $D_4$ có cùng ba hạng đó.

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

### Giá trị của bốn tensor

Bảng sau dùng ba vị trí và các lũy thừa tensor được nhóm theo từng vị trí.

| Tensor | Hạng dưới tiệm cận | Hạng tiệm cận |
|---|---|---|
| $D_r$ | $r$ | $r$ |
| Một dây nhị phân | $1$ | $2$ |
| $W$ | nhỏ hơn $2$ | $2$ |
| $\mathrm{MM}_2$ | $4$ | $2^\omega$ |

- Với $D_r$, hai đầu của bất đẳng thức trên đều bằng $r^n$, nên mọi điểm phổ cho $r$.
- Với dây nối vị trí $1$ và $2$, lát cắt quanh vị trí $3$ có hạng $1$, nên không thể xuất hiện đường chéo cỡ $2$. Lát cắt quanh vị trí $1$ có hạng $2$, cho đầu mút còn lại.
- Các giá trị của $W$ được chứng minh trong [bài tiếp theo](#interpolation) và trong bài về [entropy và $W$](#w-entropy).
- Với $\mathrm{MM}_2$, giá trị thứ nhất là một định lý của Strassen. Số $\omega$ là [số mũ nhân ma trận](#omega), và các tài liệu đã thẩm định chưa xác định được giá trị của nó.

### Dùng điểm phổ làm chướng ngại

:::definition Hạn chế tiệm cận
Viết $S\lesssim T$ nếu $S^{\otimes n}\le T^{\otimes(n+c_n)}$ với mọi $n$, trong đó các số nguyên $c_n\ge0$ thỏa $c_n/n\to0$. Nói bằng lời, nhiều bản sao của $T$ tạo ra gần bằng ấy bản sao của $S$.

Nếu $S\lesssim T$ thì một điểm phổ cho $\varphi(S)^n\le\varphi(T)^{n+c_n}$. Lấy căn bậc $n$ còn lại $\varphi(S)\le\varphi(T)$. Vì vậy chỉ **một** điểm phổ có $\varphi(S)>\varphi(T)$ đã chứng minh phép chuyển đổi là không thể, kể cả khi có nhiều bản sao và chấp nhận mất mát nhỏ.

Dạng tổng quát của đối ngẫu nói rằng không còn chướng ngại nào khác: nếu $\varphi(S)\le\varphi(T)$ với mọi điểm phổ thì $S\lesssim T$. Định lý ở trên là trường hợp một trong hai tensor là đường chéo. Khó khăn nằm ở thực hành. Ta chỉ biết tường minh một ít điểm phổ, còn "mọi" bao gồm cả những điểm ta không viết ra được.

:::example Một bit đổi lấy một dây
Nhiều bản sao của $W$ có tạo ra được cùng số bản sao của $D_2$ không? Mỗi hạng trải phẳng là một điểm phổ và cho $2$ với cả hai tensor, nên các phép trải phẳng không ngăn cản. [Cận entropy](#w-entropy) cho thấy hạng dưới tiệm cận của $W$ nhỏ hơn $2$. Theo đối ngẫu, có một điểm phổ nhận giá trị nhỏ hơn $2$ tại $W$, và nó cấm phép chuyển đổi này.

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

### Kiểm tra các trọng số cho một bản sao

Tổ hợp $3P(1)-3P(2)+P(3)$ dùng các giá trị $1,2,3$ của $t$. Gom hệ số của từng tensor riêng.

| Tensor | Hệ số trong $P(t)$ | Tổng |
|---|---|---|
| $W$ | $1$ | $3-3+1=1$ |
| $U$ | $t$ | $3\cdot1-3\cdot2+3=0$ |
| $e_{111}$ | $t^2$ | $3\cdot1-3\cdot4+9=0$ |

Với một bản sao, cách này kém công thức trực tiếp gồm ba số hạng. Lợi ích chỉ xuất hiện khi có nhiều bản sao.

### Khi nào nội suy có lợi?

| Số bản sao $n$ | $(2n+1)2^n$ | $3^n$ |
|---|---|---|
| $1$ | $6$ | $3$ |
| $3$ | $56$ | $27$ |
| $5$ | $352$ | $243$ |
| $6$ | $832$ | $729$ |
| $7$ | $1920$ | $2187$ |
| $10$ | $21504$ | $59049$ |

Cải thiện đầu tiên xuất hiện ở bảy bản sao. Sau đó thừa số đa thức $2n+1$ ngày càng ít quan trọng, và chỉ cơ số $2$ còn lại trong giới hạn.

### Cùng lập luận cho hạng biên bất kỳ

:::theorem Xấp xỉ trở thành chính xác trong giới hạn
Cho $P(t)=T+tQ_1+\cdots+t^dQ_d$ với các tensor thực cố định $Q_1,\ldots,Q_d$, và giả sử $P(t)$ có hạng không quá $r$ với mọi $t\ne0$. Khi đó $R(T^{\otimes n})\le(dn+1)r^n$ và $\widetilde R(T)\le r$.

:::proof
Các phần tử của $P(t)^{\otimes n}$ là đa thức bậc không quá $dn$, và hệ số tự do là $T^{\otimes n}$. Nội suy từ $dn+1$ điểm khác không. Mỗi giá trị có hạng không quá $r^n$. Cuối cùng $(dn+1)^{1/n}\to1$.

Với $W$ ta có $d=2$ và $r=2$. Điều này giải thích vì sao [hạng biên](#border) là đại lượng phù hợp cho các thuật toán nhanh. Một xấp xỉ dạng đa thức chỉ tốn thêm một thừa số đa thức, và thừa số đa thức biến mất trong số mũ.

:::warning
Định lý chỉ kiểm soát số số hạng. Các trọng số nội suy tăng nhanh theo $n$, nên hệ số của công thức chính xác có thể rất lớn. Trong hình học tensor số học, độ lớn và mẫu số của các hệ số là một phần của mô hình, và chúng cần các cận riêng.

:::check
Chứng minh này dùng bao nhiêu điểm lấy mẫu khác không cho bảy bản sao?
Lấy cận bậc cộng một.
Cần $2\cdot7+1=15$ mẫu.
15

:::exercise
Chứng minh hạng của bảy bản sao nhỏ hơn hẳn tích bảy hạng riêng. Vì sao dùng chung một biến lại có lợi?
So sánh cận nội suy với $3^7$.
Cận trên là $15\cdot128=1920<2187$. Nội suy riêng theo bảy biến sẽ dùng $3^7$ bộ điểm lấy mẫu. Cho mọi biến bằng nhau vẫn bảo toàn hệ số tự do vì mọi số mũ đều không âm.

## Mã không lỗi và phổ của đồ thị | capacity | Error-free codes and the spectrum of graphs | Elementary proof

Phương pháp của ba bài vừa rồi không chỉ dành cho tensor. Mọi nửa vành giao hoán với một thứ tự thích hợp đều có phổ tiệm cận. Đồ thị cho ta ví dụ thứ hai. Câu hỏi đến từ truyền thông, và có một trường hợp giải được trọn vẹn bằng vectơ.

### Một kênh truyền nhầm lẫn các ký hiệu

Người gửi truyền một trong năm ký hiệu $0,1,2,3,4$. Người nhận có thể nhầm hai ký hiệu kề nhau trên một ngũ giác, chẳng hạn $0$ với $1$ hoặc $0$ với $4$. Ta cần một tập thông điệp không bao giờ bị nhầm.

:::definition Đồ thị nhầm lẫn và số độc lập
**Đồ thị nhầm lẫn** $G$ có các đỉnh là các ký hiệu và một cạnh giữa hai ký hiệu khác nhau có thể bị nhầm. **Số độc lập** $\alpha(G)$ là cỡ lớn nhất của một tập đỉnh mà không có cạnh nào giữa hai đỉnh bất kỳ.

:::note Ký hiệu
Với đồ thị $G$, các đỉnh của $G^n$ là các từ dài $n$ viết bằng ký hiệu của $G$. Hai từ khác nhau được nối nếu tại mọi vị trí, hai ký hiệu của chúng bằng nhau hoặc được nối trong $G$. Vậy hai từ dùng chung được khi có ít nhất **một** vị trí phân biệt chúng.

Trên ngũ giác, $\alpha(G)=2$. Với các từ dài hai, lặp lại một cặp an toàn cho $4$ thông điệp. Ta có thể làm tốt hơn.

:::example Năm từ dài hai
Lấy các từ $(i,2i)$ với $i=0,\ldots,4$ và tính theo môđun $5$, tức là $00,12,24,31,43$. Hai từ trong số đó khác nhau một lượng $(d,2d)$ với $d\ne0$. Nếu $d=\pm1$ thì hiệu thứ hai là $\pm2$, không phải một cạnh của ngũ giác. Nếu $d=\pm2$ thì hiệu thứ nhất đã phân biệt hai từ. Do đó $\alpha(G^2)\ge5$, dù $\alpha(G)^2=4$.

:::definition Dung lượng Shannon
$$\Theta(G)=\lim_{n\to\infty}\alpha(G^n)^{1/n}.$$
Giới hạn tồn tại theo cùng lập luận như với [hạng tiệm cận](#duality), với các bất đẳng thức đổi chiều.

Năm từ trên cho $\Theta(G)\ge\sqrt5\approx2.236$ với ngũ giác.

### Cận trên từ năm vectơ

Gắn cho mỗi đỉnh $k$ của ngũ giác một vectơ đơn vị trong $\mathbb R^3$,

$$u_k=\left(\cos\theta,\ \sin\theta\cos\frac{2\pi k}5,\ \sin\theta\sin\frac{2\pi k}5\right),\qquad c=(1,0,0).$$

Các vectơ này giống nan của một chiếc ô có cán $c$. Mở ô cho đến khi $u_0\cdot u_2=0$. Điều này có nghĩa là $\cos^2\theta=C\sin^2\theta$ với $C=-\cos\frac{4\pi}5=\frac{1+\sqrt5}4$, nên

$$(c\cdot u_k)^2=\cos^2\theta=\frac C{1+C}=\frac{1+\sqrt5}{5+\sqrt5}=\frac1{\sqrt5}.$$

Theo tính đối xứng, $u_j\cdot u_k=0$ mỗi khi $j$ và $k$ khác nhau và không được nối.

:::theorem Lovász
Dung lượng Shannon của ngũ giác bằng $\sqrt5$.

:::proof
Gắn cho từ $x=x_1\ldots x_n$ tích tensor $u_x=u_{x_1}\otimes\cdots\otimes u_{x_n}$, và dùng cán $c^{\otimes n}$. Tích vô hướng của các tích tensor nhân với nhau theo từng vị trí. Nếu hai từ dùng chung được thì có một vị trí mang hai ký hiệu khác nhau không được nối, nên một thừa số bằng không và $u_x\cdot u_y=0$.

Vì vậy một tập từ an toàn cho các vectơ trực chuẩn. Tổng bình phương độ dài các hình chiếu của vectơ đơn vị $c^{\otimes n}$ lên chúng không vượt quá $1$. Mỗi bình phương này bằng $(1/\sqrt5)^n$. Do đó $\alpha(G^n)\le(\sqrt5)^n$. Kết hợp với năm từ dài hai, ta được $\Theta(G)=\sqrt5$.

### Bảng đối chiếu

| Tensor | Đồ thị |
|---|---|
| Tổng trực tiếp | Hợp rời |
| Tích tensor | Các từ, mỗi thừa số một vị trí |
| Đường chéo $D_r$ | $r$ đỉnh không có cạnh |
| Hạng dưới | Số độc lập |
| Hạng dưới tiệm cận | Dung lượng Shannon |
| Điểm phổ | Chẳng hạn số Lovász |

Chứng minh trên có cùng dạng với một chứng minh dùng điểm phổ. Nó dùng một con số có tính nhân đối với tích, không giảm theo thứ tự, và bằng $r$ trên $r$ đỉnh rời nhau. [Định lý Zuiddam](https://arxiv.org/abs/1807.00169) là phiên bản đồ thị của [đối ngẫu Strassen](#duality): dung lượng Shannon bằng giá trị nhỏ nhất trên mọi điểm phổ của đồ thị.

:::check
Phép dựng năm từ cho cận dưới nào của $\alpha(G^4)$ trên ngũ giác?
Ghép hai từ dài hai cạnh nhau.
Các lựa chọn độc lập cho $5\cdot5=25$ từ an toàn dài bốn. Cận trên cũng là $(\sqrt5)^4=25$.
25

:::exercise
Tìm dung lượng Shannon của chu trình bốn đỉnh.
Hai đỉnh đối diện là an toàn. Phủ chu trình bằng hai cạnh để có cận trên.
Hai đỉnh đối diện cho $\alpha(G)=2$, nên dung lượng ít nhất bằng $2$. Chia các đỉnh thành hai cặp được nối. Tại mỗi vị trí, một từ chọn một trong hai cặp, cho $2^n$ lớp. Hai từ trong cùng một lớp luôn bị nhầm. Do đó $\alpha(G^n)\le2^n$ và dung lượng bằng $2$.

:::exercise
Vì sao chứng minh hỏng nếu ta chỉ dùng các vectơ để chặn $\alpha(G)$ rồi làm tròn xuống?
So sánh $\sqrt5$ với một số nguyên.
Với một ký hiệu, cận $\alpha(G)\le\sqrt5$ cho $\alpha(G)\le2$ sau khi làm tròn. Dùng $2^n$ cho các từ dài $n$ là sai, vì $\alpha(G^2)=5>4$. Con số có tính nhân là $\sqrt5$, không phải phần nguyên của nó.
