# 15. Ađen và phép so sánh | Từ chuẩn địa phương đến độ cao toàn cục và độ hụt địa phương

## Trường đầy đủ hóa và vành ađen | adeles | Completions and the adele ring | Established

Khi [đầy đủ hóa trường hữu tỉ](#qp), ta đã chọn trước một số nguyên tố. Nếu muốn lưu đồng thời một xấp xỉ tại mỗi số nguyên tố và tại vô cùng thì sao?

:::definition Đầy đủ hóa tại một chỗ
Trường đầy đủ hóa $K_v$ chứa một bản sao đẳng cự trù mật của $K$ và mọi dãy Cauchy trong đó đều hội tụ. Với $K=\mathbb Q$, ta nhận được $\mathbb R$ tại vô cùng và $\mathbb Q_p$ tại $p$. Ở chỗ hữu hạn, vành số nguyên là $\mathcal O_v=\{x:|x|_v\le1\}$.

### Vì sao giới hạn tích $\prod_p\mathbb Q_p$?

:::note Ký hiệu
$\prod_p\mathbb Q_p$ là tích của các tập hợp, không phải tích của các số. Phần tử của nó là các danh sách $(x_2,x_3,x_5,\ldots)$ có một thành phần $x_p\in\mathbb Q_p$ cho mỗi số nguyên tố $p$.

:::definition Ađen trên trường hữu tỉ
Một ađen là bộ $(x_\infty,x_2,x_3,\ldots)$ có một thành phần cho mỗi chỗ và $x_p\in\mathbb Z_p$ với mọi số nguyên tố trừ hữu hạn ngoại lệ. Tích hạn chế này ký hiệu là $\mathbb A_\mathbb Q$. Tập mở cơ sở đặt điều kiện mở tại hữu hạn chỗ kể cả vô cùng và yêu cầu tính nguyên tại các chỗ còn lại.

Cộng và nhân theo từng thành phần. Ngoài hợp của hai tập ngoại lệ hữu hạn, cả hai đầu vào đều nguyên nên tổng và tích cũng nguyên. Điều này chứng minh tính đóng. Về tôpô, xem [MIT 18.785, Bài 25](https://math.mit.edu/classes/18.785/2025/LectureNotes25.pdf).

:::example Phép nhúng đường chéo
Cùng số hữu tỉ $7/12$ ở mọi chỗ chỉ không nguyên tại $2,3$. Bộ có thành phần $1/p$ tại mỗi số nguyên tố không nguyên ở mọi chỗ hữu hạn. Bộ có thành phần thực bằng một và mọi thành phần hữu hạn bằng không là một ađen, nhưng không có số hữu tỉ nào cho các ảnh ấy.

:::check
Có bao nhiêu thành phần hữu hạn không nguyên trong ađen đường chéo $18/70$?
Rút gọn phân số.
Mẫu của $9/35$ có các ước nguyên tố phân biệt $5,7$, nên có hai.
2

:::exercise
Chứng minh ảnh đường chéo của $\mathbb Q$ là rời rạc.
Yêu cầu tính nguyên tại mọi số nguyên tố và độ lớn thực nhỏ hơn một.
Mẫu tối giản không có ước nguyên tố nên số hữu tỉ là số nguyên. Số nguyên duy nhất trong $(-1,1)$ là không. Tịnh tiến lân cận mở này để cô lập từng số hữu tỉ.

## Một số hữu tỉ tại nhiều chỗ | weak-approximation | One rational number at several places | Elementary proof

Có số hữu tỉ nào có giá trị tuyệt đối thực nhỏ hơn $1/50$, đồng dư với $1$ theo môđun $4$ và với $2$ theo môđun $9$ hay không? Số nguyên không thể thỏa mãn. Mẫu số khả nghịch tại cả hai số nguyên tố sẽ cho ta thêm lựa chọn.

### Dựng ví dụ

[Định lý phần dư Trung Hoa](#crt) cho lớp $-7$ theo môđun $36$. Chia cho $361=1+10\cdot36$. Phân số $-7/361$ vẫn có cả hai thặng dư vì mẫu đồng dư với một. Giá trị tuyệt đối thực đủ nhỏ vì $350<361$. Tuy nhiên tại số nguyên tố $19$ không có trong yêu cầu, giá trị tuyệt đối của nó là $19^2$.

:::theorem Xấp xỉ yếu trên trường hữu tỉ
Chọn một giá trị đích thực $t$, sai số cho phép $\epsilon>0$ và hữu hạn số nguyên tố $p$ với các giá trị đích $a_p\in\mathbb Q_p$ cùng các mức chính xác nguyên dương $k_p$. Tồn tại $x\in\mathbb Q$ đồng thời thỏa mãn các điều kiện sau.

$$|x-t|<\epsilon,\qquad |x-a_p|_p\le p^{-k_p}.$$

:::proof
Trước hết giả sử mọi giá trị đích tại chỗ hữu hạn thuộc $\mathbb Z_p$. Lấy thặng dư của nó theo môđun $p^{k_p}$ rồi ghép tất cả thành số nguyên $r$ theo môđun $M=\prod_p p^{k_p}$. Với mỗi số nguyên dương $j$, đặt $N=1+jM$. Khi đó mỗi phân số $(r+mM)/N$ với $m$ nguyên đều có các thặng dư cần tìm. Trên trục số thực các phân số này cách nhau $M/N$. Chọn $j$ đủ lớn để $M/(2N)<\epsilon$ rồi lấy phân số gần $t$ nhất.

Trong trường hợp tổng quát, chọn số nguyên dương $D$ sao cho mỗi $Da_p$ nguyên tại số nguyên tố tương ứng. Áp dụng trường hợp trên cho $Dt$ với sai số $D\epsilon$ và các đích hữu hạn $Da_p$ ở mức chính xác $k_p+v_p(D)$. Chia số hữu tỉ thu được cho $D$ làm mất đúng số chữ số đã thêm.

Ảnh chéo của các số hữu tỉ trù mật trong mỗi tích hữu hạn như trên nhưng rời rạc trong [vành ađen](#adeles). Một lân cận ađen có thể yêu cầu tính nguyên ở mọi số nguyên tố còn lại. Khi ấy ta mất quyền tự do chọn mẫu số. Xem [MIT 18.785, Bài 3](https://math.mit.edu/classes/18.785/2016fa/ProblemSet4.pdf#page=3).

:::check
Cần yêu cầu bao nhiêu chữ số chính xác trước khi chia cho $D=12$ nếu sau đó cần ba chữ số tại $2$?
Cộng thêm định giá của số chia.
Vì $v_2(12)=2$ nên ta cần $3+2=5$.
5

:::exercise
Có thể thêm điều kiện nguyên tại mọi số nguyên tố ngoài hai và ba vào bài toán mở đầu không?
Xét hệ quả của hai đồng dư đã cho tại hai và ba.
Hai điều kiện ấy cũng buộc số cần tìm nguyên tại hai và ba. Số hữu tỉ nguyên tại mọi chỗ hữu hạn là số nguyên. Chỉ có số không thỏa cận thực và nó vi phạm cả hai đồng dư.

## Độ cao của mảng hệ số | tensor-height | Heights of coefficient arrays | Established

Một tensor có thể có chuẩn thực rất lớn chỉ vì ta nhân mọi hệ số với cùng một số nguyên. Độ cao xạ ảnh cần loại bỏ ảnh hưởng của lựa chọn này. Từ đây ta dùng logarit tự nhiên.

:::definition Độ cao Euclid trên trường hữu tỉ
Với mảng hệ số hữu tỉ khác không $T=(t_i)$, đặt
$$F_\infty(T)=\sqrt{\sum_i |t_i|^2},\qquad F_p(T)=\max_i |t_i|_p,$$
$$h(T)=\ln F_\infty(T)+\sum_p\ln F_p(T).$$
Chỉ hữu hạn số nguyên tố xuất hiện trong các tử và mẫu của phần tử khác không. Tại những chỗ còn lại, giá trị lớn nhất bằng một.

:::note Ký hiệu
$F_p(T)$ và $F_\infty(T)$ là các số: kích thước của $T$ đo tại số nguyên tố $p$ và tại vô cùng. Chúng không liên quan tới trường hữu hạn $\mathbb F_p$.

### Vì sao $h(cT)=h(T)$?

Tại mỗi chỗ, nhân với $c\ne0$ làm tăng thêm $\ln|c|_v$. Tổng các phần tăng bằng không theo [công thức tích](#heights). Chuẩn Euclid tại vô cùng cho độ cao có giá trị khác khi dùng chuẩn cực đại ở đó. Cả hai lựa chọn có cùng tính chất khi nhân vô hướng.

:::example Tính $h((6,8))$
Chuẩn thực bằng $10$. Tại hai, giá trị lớn nhất trong $1/2,1/8$ là $1/2$. Các chuẩn hữu hạn khác bằng một. Do đó $h=\ln 10-\ln 2=\ln 5$, logarit độ dài vectơ nguyên tối giản $(3,4)$.

Với trường số $K$, chuẩn hóa các giá trị tuyệt đối để mở rộng các giá trị trên $\mathbb Q$. Gán cho mỗi logarit trọng số $n_v=[K_v:\mathbb Q_w]/[K:\mathbb Q]$, với $w$ là chỗ dưới $v$. Với $K=\mathbb Q(i)$, chỗ phức duy nhất có trọng số $2/2=1$. Tại một số nguyên tố hữu tỉ tách hoàn toàn, mỗi chỗ trong hai chỗ có trọng số $1/2$.

:::check
Giá trị $\exp(h((9,12)))$ bằng bao nhiêu?
Bỏ thừa số chung.
Vectơ nguyên tối giản là $(3,4)$, có độ dài $5$.
5

:::exercise
Chứng minh $h(T\otimes U)=h(T)+h(U)$ với hai mảng hữu tỉ khác không.
Các phần tử là tất cả các tích $t_i u_j$.
Giá trị tuyệt đối lớn nhất tách thành tích ở chỗ hữu hạn vì tồn tại cặp đạt cực đại. Tại vô cùng, tổng bình phương tách thành tích hai tổng. Lấy logarit rồi cộng.

## Đếm phần tử của hạt nhân khi tăng độ chính xác | kernel-counts | Counting kernels at increasing precision | Elementary proof

Xét $A=\operatorname{diag}(1,2,8)$ và $B=\operatorname{diag}(1,4,4)$. Cả hai đều có định thức $16$ và hạng một theo môđun hai. Ngay cả khi biết cả hai đại lượng này, ta vẫn chưa biết các thừa số hai được phân bố ra sao. Liệu đếm nghiệm có phân biệt được chúng?

### Xét một tọa độ trước

Với số nguyên tố $p$ và số nguyên $a\ge0$, phương trình $p^a x=0$ trong $\mathbb Z/p^k\mathbb Z$ có $p^{\min(a,k)}$ nghiệm. Nếu $a\ge k$ thì mọi thặng dư đều thỏa mãn. Nếu không thì nghiệm là các bội của $p^{k-a}$.

:::definition Logarit của số phần tử trong hạt nhân
Với ma trận vuông nguyên $M$ có định thức khác không, đặt $c_0=0$. Với $k\ge1$, gọi $c_k$ là logarit cơ số $p$ của số nghiệm của $Mx=0$ theo môđun $p^k$.

:::theorem Khôi phục các số mũ Smith
Nếu $a_i=v_p(d_i)$ với các [thừa số Smith](#padicmatrix) của ma trận thì

$$c_k=\sum_i\min(a_i,k),\qquad c_k-c_{k-1}=|\{i:a_i\ge k\}|.$$

:::proof
Các phép biến đổi hàng và cột nguyên trong quá trình đưa về dạng Smith vẫn khả nghịch ở mọi mức chính xác. Chúng tổ hợp các phương trình theo một phép khả nghịch và đổi ẩn qua một song ánh. Bỏ các thừa số khả nghịch ở từng phần tử đường chéo rồi nhân các số nghiệm một tọa độ. Lấy logarit cho đẳng thức đầu. Mỗi số hạng tăng từng đơn vị cho tới khi đạt số mũ tương ứng.

### Phân biệt hai ma trận

| Độ chính xác $k$ | $c_k(A)$ | $c_k(B)$ |
|---|---|---|
| 1 | 2 | 2 |
| 2 | 3 | 4 |
| 3 | 4 | 4 |
| 4 | 4 | 4 |

Theo môđun bốn, hai hạt nhân có $8,16$ phần tử tương ứng. Từ mức chính xác ba trở đi, cả hai logarit đều bằng $v_2(16)=4$. Nếu chỉ đo một lần ở độ chính xác cao, ta lại bỏ sót khác biệt. Trong [ví dụ so sánh](#adelic-gap), với ma trận đường chéo có các số mũ $0,m$, logarit của số nghiệm tăng mỗi bước một đơn vị cho tới mức chính xác $m$.

:::check
Tại $p=3$, phương trình $\operatorname{diag}(1,3,27)x=0$ có bao nhiêu nghiệm theo môđun $9$?
Chặn các số mũ ở mức hai.
Số nghiệm là $3^{0+1+2}=27$.
27

:::exercise
Một ma trận nguyên cấp bốn có $c_1,c_2,c_3,c_4$ lần lượt bằng $3,5,6,6$. Tìm cả bốn số mũ.
Lấy hiệu liên tiếp, bắt đầu từ không.
Các hiệu $3,2,1,0$ cho biết có bao nhiêu số mũ đạt từng ngưỡng. Một số mũ không đạt ngưỡng đầu, ba số mũ còn lại lần lượt dừng ở ba mức tiếp theo. Danh sách tăng dần là $0,1,2,3$.

## Số nguyên tố nào làm giảm hạng khi trải phẳng? | rank-drop | Which primes lower a flattening rank? | Elementary proof

Chọn một lát cắt của tensor hữu tỉ khác không. Khử mẫu trong mảng hệ số rồi chia cho ước chung lớn nhất của các phần tử. Ta được mảng nguyên nguyên thủy, duy nhất sai khác một dấu. Trải phẳng thành ma trận $M$ có hạng trên trường hữu tỉ bằng $r$.

### Một định thức con có thể gây nhầm lẫn

$$M=\begin{bmatrix}1&0&0\\0&6&10\end{bmatrix}.$$

Hai cột đầu phụ thuộc tuyến tính theo môđun $3$ nhưng cột cuối vẫn giúp giữ hạng hai. Theo môđun $2$, cả hàng thứ hai biến mất. Ba định thức con cấp lớn nhất là $6,10,0$. Ước chung của chúng chứa thông tin cần tìm.

:::theorem Tiêu chuẩn giảm hạng
Gọi $g$ là ước chung lớn nhất dương của mọi định thức con kích thước $r$ nhân $r$. Hạng giảm theo môđun $p$ khi và chỉ khi $p$ chia $g$.

:::proof
Các định thức con cấp lớn hơn đã bằng không trên số nguyên và vẫn bằng không sau khi rút gọn. Theo [tiêu chuẩn định thức con](#minors), hạng nhỏ hơn $r$ đúng khi mọi định thức con cấp đó đều trở thành không. Ít nhất một định thức con nguyên cấp ấy khác không nên chỉ có hữu hạn số nguyên tố thỏa mãn.

### Tổng đóng góp của các số nguyên tố ấy lớn đến đâu?

Gọi $E$ là tập các số nguyên tố làm giảm hạng. Chọn một định thức con $D$ khác không có cấp bằng hạng của ma trận. Tích các số nguyên tố phân biệt trong $E$ là ước của $|D|$. Từ [cận thể tích](#norms) và [độ cao Euclid của tensor](#tensor-height) ta được

$$\sum_{p\in E}\ln p\le\ln|D|\le r\ln\frac{\Vert M\Vert_F}{\sqrt r}=r h(M)-\frac r2\ln r.$$

Thật vậy, chuẩn của khối vuông được chọn không vượt quá chuẩn của cả ma trận. Tính nguyên thủy khiến chuẩn hệ số tại mọi chỗ hữu hạn bằng một. Trong ví dụ trên, tích các số nguyên tố ngoại lệ là $2$ còn cận trên sau khi lấy hàm mũ là $137/2$. Đây là một ước lượng thô cho lát cắt đã chọn. Nó không đo mức độ giảm hạng hay hạng tensor.

:::check
Thay $6,10$ bằng $12,18$ trong ví dụ. Tích các số nguyên tố ngoại lệ phân biệt bằng bao nhiêu?
Tính ước chung lớn nhất trước.
Ước chung lớn nhất là $6$ và các ước nguyên tố là $2,3$. Tích của chúng là $6$.
6

:::exercise
Vì sao phải chuẩn hóa trước khi rút gọn một tensor hữu tỉ? So sánh $I_2$ với $5I_2$.
Rút gọn cả hai mảng theo môđun năm.
Ma trận đầu có hạng hai còn ma trận sau trở thành không. Chúng biểu diễn cùng một điểm xạ ảnh. Các đại diện nguyên thủy chỉ khác nhau một dấu nên có cùng hạng tại mọi số nguyên tố.

## Đọc bất đẳng thức so sánh ađen | adelic-gap | Reading the adelic comparison inequality | Preprint claim

[Bài toán hai sai số](#errors) so sánh hai độ lớn của một ma trận. Một bản thảo khác hỏi các phép đo tensor địa phương có thể thấp hơn giá trị so sánh chung bao nhiêu trên mọi chỗ. Bài này phân tích một hệ quả từ phát biểu đó.

:::claim Một số hệ quả của phép so sánh ađen
Trong [bản thảo về so sánh ađen và lọc Hodge](https://github.com/openai/math/tree/main/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026), xét trường số hoàn toàn ảo $K$ (không có phép nhúng thực), tensor khác không $T$ tại các vị trí trong mặt phẳng và $\lambda>0$. Các tác giả nêu một giá trị hình học $H$ và các phân phối của phiếm hàm địa phương $P_v$ thỏa
$$\Gamma_v=H(T)+\lambda\ln F_v(T)-\mathbb E[P_v(T)]\ge0,\qquad\sum_v n_v\Gamma_v\le\lambda h(T).$$
Kỳ vọng lấy trung bình các phép đo tại một chỗ. Trọng số và chuẩn được định nghĩa trong [độ cao tensor](#tensor-height). Ở đây $H$ là phiếm hàm hình học, khác với entropy Shannon.

### Thông tin bị mất khi rút gọn modulo $p$

Dùng $T_m=\operatorname{diag}(1,p^m)$ với $m\ge1$ và khoảng cách đơn vị. Hạng modulo $p$ luôn là một. Tuy vậy, định giá của định thức bằng $m$. Tại chỗ trên $p$, chuẩn cực đại hệ số bằng một. Công thức hai vị trí của bản thảo cho

$$\Gamma_v=\ln 2-\ln(1+p^{-m\lambda}).$$

```lab
gap
```

Với $p=2,\lambda=1$, độ hụt tăng từ $\ln(4/3)$ tại $m=1$ tới giới hạn $\ln2$. Phép tính này kiểm tra hành vi của công thức. Xây dựng đồng thời các phiếm hàm mới là phần khó trong khẳng định.

:::check
Giả sử $\lambda h(T)=6$. Cận này cho phép tổng trọng số lớn nhất bao nhiêu tại các chỗ có $\Gamma_v\ge2$?
Bỏ các số hạng không âm còn lại.
Nếu trọng số là $w$ thì $2w\le6$, suy ra $w\le3$.
3

:::exercise
Với vô hướng $c\ne0$, dùng $H(c)=0$ và $P_v(c)=\lambda\ln|c|_v$. Tính mọi độ hụt và độ cao.
Một hệ số duy nhất có chuẩn $|c|_v$.
Mỗi hiệu địa phương bằng không. Công thức tích cho $h(c)=0$ nên có dấu bằng. Khi cộng trên vô hạn chỗ, cần giữ nguyên từng hiệu.
