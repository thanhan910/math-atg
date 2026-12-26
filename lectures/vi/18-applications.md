# 18. Đọc các ứng dụng | Kiểm tra khẳng định về nhân ma trận, Schanuel, abc và BSD

## Số mũ nhân ma trận | omega | The matrix multiplication exponent | Guided synthesis

[Phép dựng tam giác](#triangle-rate) trích xuất đường chéo từ ba dây. Tính tích ma trận bằng tensor đơn dùng phép hạn chế theo chiều ngược lại. Nhầm hai chiều sẽ làm thay đổi bài toán.

:::note Ký hiệu
- $\inf S$, **cận dưới đúng** (infimum) của một tập số $S$, là số lớn nhất nhỏ hơn hoặc bằng mọi phần tử của $S$. Nó không nhất thiết thuộc $S$.
- $\mathrm{MM}_n$ là cách viết gọn của [tensor nhân ma trận](#mmtensor) cho các ma trận $n\times n$.

:::definition Số mũ trên một trường cố định
Gọi $C(n)$ là số phép toán số học ít nhất để nhân hai ma trận kích thước $n$ nhân $n$ trên trường đã chọn trong mô hình mạch số học. Đặt
$$\omega=\inf\{\alpha:C(n)=O(n^\alpha)\}.$$
Cận dưới đúng không đòi hỏi cận đạt được tại chính đầu mút. Chẳng hạn $n^2\log n$ bị chặn bởi một hằng số nhân $n^{2+\epsilon}$ với mỗi $\epsilon>0$ cố định.

### Hai chiều đối với $\mathrm{MM}_2$

Đặt $M=\mathrm{MM}_2$. Gom các chỉ số nhị phân cho $M^{\otimes k}\cong\mathrm{MM}_{2^k}$. [Bảy tích của Strassen](#strassen) cho $M\le D_7$. Đệ quy tốn $O(7^k)$ phép toán vì các phép cộng theo mức tạo thành cấp số nhân. Điều này chứng minh $\omega\le\log_2 7$.

Ngược lại, đường chéo trích xuất từ $M^{\otimes k}$ có cỡ tối đa $4^k$ theo một lát cắt. Phương pháp tam giác tiến tới cơ số này. [Đối ngẫu](#duality) đồng nhất hạng dưới tiệm cận với giá trị phổ nhỏ nhất. Khẳng định về giá trị lớn nhất cần lập luận riêng.

:::claim Một bản thảo riêng về độ phức tạp
[Bản thảo tháng 11](https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026) nêu $\omega=9/4$ trên mọi trường. Cận dưới cho mạch cần các lập luận vượt quá phép tính chỉ số chung trong mặt phẳng. Khóa học chưa kiểm chứng các lập luận đó.

:::check
Sau ba mức đệ quy bảy tích, cần bao nhiêu phép nhân vô hướng?
Mỗi mức nhân số lượng với bảy.
$7^3=343$.
343

:::exercise
Riêng $D_{16}\le M^{\otimes 2}$ có cho thuật toán nhân bằng mười sáu tích không?
Xác định đầu vào của phép hạn chế.
Không. Ngay cả khi có phép hạn chế đã nêu, thuật toán vẫn cần $M^{\otimes 2}\le D_{16}$.

## Schanuel và một suy luận có điều kiện | schanuel | Schanuel and a conditional deduction | Guided synthesis

Cần gì để chứng minh $\pi+e$ siêu việt? Biết từng số hạng siêu việt vẫn để ngỏ khả năng triệt tiêu. Cặp $t,-t$ đã minh họa điều này.

:::definition Giả thuyết Schanuel
Nếu các số phức $z_1,\ldots,z_n$ độc lập tuyến tính trên $\mathbb Q$, bất đẳng thức được đề xuất là
$$\operatorname{trdeg}_{\mathbb Q}\mathbb Q(z_1,\ldots,z_n,e^{z_1},\ldots,e^{z_n})\ge n.$$
Ôn lại sự khác biệt giữa [độc lập đại số](#alg-independence) và [bậc siêu việt](#trdeg). Với các hàm đa thức, có thể đối chiếu với [phép thử Jacobi](#jacobian). Chứng minh ấy cũng giải thích vì sao việc tính giá trị hàm tại một điểm làm thay đổi bài toán.

### Thế $1$ và $i\pi$

:::proof Với giả thiết phỏng đoán đúng
Một quan hệ hữu tỉ $a+b i\pi=0$ buộc $a=b=0$ khi xét phần thực và phần ảo. Các giá trị hàm mũ là $e$ và $-1$. Giả thuyết do đó cho
$$\operatorname{trdeg}_{\mathbb Q}\mathbb Q(i\pi,e)\ge2.$$
Thêm $i$ là mở rộng đại số và trường thu được là $\mathbb Q(i,\pi,e)$. Bỏ phần tử sinh đại số không đổi bậc siêu việt. Do đó $\pi,e$ sẽ độc lập đại số.

Nếu $\pi+e$ đại số, sẽ có $P\in\mathbb Q[X]$ khác không sao cho $P(\pi+e)=0$. Khi ấy $P(X+Y)$ là quan hệ khác không vì đặt $Y=0$ thu lại $P(X)$. Điều này mâu thuẫn với kết luận có điều kiện.

:::claim Điều còn phải kiểm tra
[Bản thảo Schanuel](https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026) nêu một chứng minh dùng ước lượng chu kỳ. [Phép tính chu kỳ](#periods) cho biểu diễn tích phân. Ước lượng độc lập cần thiết là một dữ kiện riêng.

:::check
Trong ví dụ này có bao nhiêu giá trị hàm mũ hữu tỉ?
Dùng đồng nhất thức Euler và tính vô tỉ của $e$.
Chỉ $-1$ hữu tỉ.
1

:::exercise
Vì sao lập luận hai biến trên không áp dụng cho $z_1=i\pi,z_2=2i\pi$?
Kiểm tra giả thiết đầu vào trước.
Quan hệ hữu tỉ $2z_1-z_2=0$ ngăn việc dùng cận với $n=2$.

## Bất đẳng thức abc và các lượng từ | abc | The abc inequality and its quantifiers | Guided synthesis

Tổng $1+8=9$ chỉ dùng lũy thừa cao của hai số nguyên tố. Bài toán abc hỏi tổng như vậy có thể lớn đến đâu so với tích các ước nguyên tố phân biệt.

:::definition Tích các ước nguyên tố phân biệt và chất lượng
Với số nguyên dương $m$, đặt $\operatorname{rad}(m)=\prod_{p\mid m}p$, mỗi số nguyên tố chỉ tính một lần. Với $a,b$ nguyên dương nguyên tố cùng nhau và $a+b=c$, đặt
$$q(a,b,c)=\frac{\ln c}{\ln\operatorname{rad}(abc)}.$$
Ví dụ trên có tích các ước nguyên tố phân biệt bằng $6$ và chất lượng $\ln 9/\ln 6\approx1.226$.

### Vì sao một ví dụ không thể giải quyết khẳng định?

Giả thuyết abc yêu cầu với mọi $\epsilon>0$ tồn tại $K_\epsilon>0$ hữu hạn sao cho **mọi** bộ ba như trên thỏa

$$c\le K_\epsilon\operatorname{rad}(abc)^{1+\epsilon}.$$

Với $\epsilon=0.1$, bộ ba chỉ buộc $K_\epsilon\ge9/6^{1.1}$. Để bác bỏ khẳng định, cần các tỉ số không bị chặn với cùng một $\epsilon$ dương cố định.

:::proof Phát biểu hữu hạn tương đương
Giả sử dạng có hằng số đúng cho $\epsilon/2$. Một bộ ba thỏa $c>\operatorname{rad}(abc)^{1+\epsilon}$ khi đó có $\operatorname{rad}(abc)^{\epsilon/2}<K_{\epsilon/2}$. Vậy tích các ước nguyên tố phân biệt bị chặn, và dạng có hằng số cũng chặn $c$. Chỉ còn hữu hạn lựa chọn. Ngược lại, nếu mỗi $\epsilon$ chỉ có hữu hạn ngoại lệ, lấy giá trị lớn nhất giữa một và các tỉ số ngoại lệ làm hằng số.

:::claim Phạm vi nguồn
[Bản thảo abc](https://github.com/openai/math/tree/main/preprints/The-abc-conjecture-December-11-2026) nêu một cận trên tường minh. Phép chứng minh tương đương vừa rồi chưa cung cấp hằng số như vậy. So sánh [độ cao](#heights) với tích các ước nguyên tố bỏ qua số mũ.

:::check
Tính tích các ước nguyên tố phân biệt cho $5+27=32$.
Phân tích cả ba số.
$2\cdot3\cdot5=30$.
30

:::exercise
Vì sao bỏ điều kiện nguyên tố cùng nhau làm khẳng định sai?
Nhân cả hai vế của $1+1=2$ với $2^k$.
Tích các ước nguyên tố phân biệt luôn là $2$ trong khi $c=2^{k+1}$ tăng vô hạn. Không có hằng số cố định nào thỏa mãn.

## BSD và hai khái niệm hạng | bsd | BSD and two meanings of rank | Guided synthesis

Với một [đường cong elliptic](#elliptic) trên $\mathbb Q$, một số nguyên đến từ nhóm và số thứ hai đến từ hàm. Đẳng thức giữa chúng thực sự nói điều gì?

:::note Ký hiệu
$A\otimes_{\mathbb Z}\mathbb Q$ là tích tensor trên $\mathbb Z$: các thừa số nguyên có thể chuyển qua dấu tensor, nên $mP\otimes x=P\otimes mx$. Nó biến nhóm abel $A$ thành một không gian vectơ trên $\mathbb Q$.

:::definition Hạng đại số
Theo [Mordell–Weil](#mordell), $E(\mathbb Q)\cong\mathbb Z^r\oplus T$ với $T$ hữu hạn. Số nguyên $r$ đếm số phần tử sinh độc lập có cấp vô hạn sau khi lấy thương theo phần xoắn. Tương đương, nó bằng $\dim_{\mathbb Q}(E(\mathbb Q)\otimes_{\mathbb Z}\mathbb Q)$. Lấy tích tensor loại bỏ phần xoắn vì $mP=0$ kéo theo $P\otimes1=mP\otimes(1/m)=0$.

### Từ số điểm đến $L(E,s)$

Tại số nguyên tố có phép rút gọn tốt, đặt $a_p=p+1-\#E(\mathbb F_p)$, tính cả điểm vô cùng. Nhân tử Euler tương ứng là

$$\left(1-a_pp^{-s}+p^{1-2s}\right)^{-1}.$$

Với $y^2=x^3-x$ modulo $5$, các vế phải tại $x=0,1,2,3,4$ là $0,0,1,4,0$. Chúng cho $1+1+2+2+1$ điểm afin. Cộng điểm vô cùng được tám nên $a_5=-2$. Các số nguyên tố khác có nhân tử riêng, với quy tắc thay đổi tại các số nguyên tố rút gọn xấu.

:::definition Hàm L
$L(E,s)$ là tích của các nhân tử Euler trên mọi số nguyên tố $p$, kể cả các nhân tử đã thay đổi tại các số nguyên tố xấu. Ở đây $s$ là một biến phức. Tích hội tụ khi phần thực của $s$ lớn hơn $3/2$, nên chỉ đến được $s=1$ bằng cách thác triển hàm này.

:::definition Hạng giải tích
Dùng thác triển giải tích của tích Euler gần $s=1$. Nếu $L(E,s)=c_m(s-1)^m+\cdots$ với hệ số đầu khác không $c_m$, hạng giải tích bằng $m$. Thế một vào danh sách hữu hạn nhân tử Euler không xác định được cấp triệt tiêu này.

:::claim Hạng và hệ số đầu
[Bản thảo tháng 12 về hạng](https://github.com/openai/math/tree/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026) khẳng định $r=m$ trên trường hữu tỉ. Công thức BSD mạnh hơn còn dự đoán giá trị $c_m$ qua các bất biến số học. Chỉ riêng đẳng thức hai hạng chưa cho giá trị số của hệ số ấy. Xem [mô tả của Viện Clay](https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/).

:::check
Nếu $L(E,1)=L'(E,1)=0$ nhưng $L''(E,1)\ne0$ thì hạng giải tích là bao nhiêu?
Tìm số hạng Taylor đầu khác không.
Số hạng đầu khác không có bậc $2$.
2

:::exercise
Giả sử một điểm hữu tỉ có cấp vô hạn và hạng giải tích bằng một. Không giả sử BSD, điểm đó chứng minh được điều gì?
Phân biệt cận dưới và cận trên.
Điểm đó chứng minh $r\ge1$. Để chứng minh $r=1$ vẫn cần cận trên, chẳng hạn từ phép giáng. Khi kiểm tra bản thảo, ghi riêng nơi chứng minh từng bất đẳng thức và định lý đã dùng.
