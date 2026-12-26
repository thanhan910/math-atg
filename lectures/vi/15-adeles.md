# 15. Ađen và phép so sánh | Từ chuẩn địa phương đến độ cao toàn cục và độ hụt địa phương

## Trường đầy đủ hóa và vành ađen | adeles | Completions and the adele ring | Established

Khi [đầy đủ hóa trường hữu tỉ](#qp), ta đã chọn trước một số nguyên tố. Nếu muốn lưu đồng thời một xấp xỉ tại mỗi số nguyên tố và tại vô cùng thì sao?

:::definition Đầy đủ hóa tại một chỗ
Trường đầy đủ hóa $K_v$ chứa một bản sao đẳng cự trù mật của $K$ và mọi dãy Cauchy trong đó đều hội tụ. Với $K=\mathbb Q$, ta nhận được $\mathbb R$ tại vô cùng và $\mathbb Q_p$ tại $p$. Ở chỗ hữu hạn, vành số nguyên là $\mathcal O_v=\{x:|x|_v\le1\}$.

### Vì sao giới hạn tích $\prod_p\mathbb Q_p$?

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

## Độ cao của mảng hệ số | tensor-height | Heights of coefficient arrays | Established

Một tensor có thể có chuẩn thực rất lớn chỉ vì ta nhân mọi hệ số với cùng một số nguyên. Độ cao xạ ảnh cần loại bỏ ảnh hưởng của lựa chọn này. Từ đây ta dùng logarit tự nhiên.

:::definition Độ cao Euclid trên trường hữu tỉ
Với mảng hệ số hữu tỉ khác không $T=(t_i)$, đặt
$$F_\infty(T)=\sqrt{\sum_i |t_i|^2},\qquad F_p(T)=\max_i |t_i|_p,$$
$$h(T)=\ln F_\infty(T)+\sum_p\ln F_p(T).$$
Chỉ hữu hạn số nguyên tố xuất hiện trong các tử và mẫu của phần tử khác không. Tại những chỗ còn lại, giá trị lớn nhất bằng một.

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
