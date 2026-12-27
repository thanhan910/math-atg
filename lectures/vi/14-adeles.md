# 14. Ađen và phép so sánh | Từ chuẩn địa phương đến độ cao toàn cục và độ hụt địa phương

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

### Mỗi ađen hữu hạn bằng một số hữu tỉ cộng một phần nguyên

:::theorem
Cho $x=(x_2,x_3,x_5,\ldots)$ là các thành phần hữu hạn của một ađen hữu tỉ. Tồn tại số hữu tỉ $r$ sao cho $x_p-r\in\mathbb Z_p$ với mọi số nguyên tố $p$.

:::proof
Chỉ có hữu hạn thành phần không nguyên. Với số nguyên tố $p$ như vậy, giữ lại các chữ số của $x_p$ đứng trước dấu phẩy. Chúng tạo thành phân số $r_p$ có mẫu là lũy thừa của $p$, và $x_p-r_p\in\mathbb Z_p$. Gọi $r$ là tổng các phân số này. Tại một số nguyên tố $p$ cố định, mọi phân số $r_q$ khác đều nguyên vì $p$ không chia hết mẫu của chúng. Do đó $x_p-r$ nguyên tại mọi $p$.

:::example Hai số nguyên tố xấu
Lấy $x_2=\frac{1}{2}$, $x_3=\frac{1}{3}$ và $x_p=0$ tại mọi số nguyên tố khác. Khi đó $r=\frac{1}{2}+\frac{1}{3}=\frac{5}{6}$. Tại $2$ hiệu là $\frac{1}{2}-\frac{5}{6}=-\frac{1}{3}$, có mẫu lẻ. Tại $3$ hiệu là $\frac{1}{3}-\frac{5}{6}=-\frac{1}{2}$, có mẫu không chia hết cho $3$. Tại mọi số nguyên tố khác hiệu là $-\frac{5}{6}$, nguyên ở đó.

### Hình ảnh của một lưới

Sau khi trừ $r$, ta vẫn có thể trừ thêm một số nguyên mà không làm hỏng tính nguyên tại số nguyên tố nào. Chọn nó sao cho thành phần thực rơi vào khoảng từ $0$ đến $1$. Vậy mỗi ađen bằng một số hữu tỉ cộng một phần tử của $[0,1)\times\prod_p\mathbb Z_p$, và chỉ có một cách viết như vậy.

| | Nhóm con rời rạc | Nhóm chứa nó | Tập đại diện bị chặn |
|---|---|---|---|
| Cổ điển | $\mathbb Z$ | $\mathbb R$ | $[0,1)$ |
| Ađen | $\mathbb Q$ | $\mathbb A_\mathbb Q$ | $[0,1)\times\prod_p\mathbb Z_p$ |

Các số hữu tỉ nằm trong vành ađen giống như các số nguyên nằm trên đường thẳng thực. Đây là lý do chính của định nghĩa. Các phát biểu về số nguyên và số thực trở thành phát biểu về số hữu tỉ và ađen, trong đó mọi số nguyên tố được đối xử ngang hàng với chỗ thực.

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

### Chạy phép dựng trên một ví dụ khác

Tìm một số hữu tỉ sai lệch dưới $\frac1{10}$ so với $\frac{1}{2}$ trên đường thẳng thực và đồng dư với $2$ theo môđun $5$.

1. Thặng dư là $r=2$ và môđun là $M=5$.
2. Điều kiện về khoảng cách là $\frac{M}{2N}<\frac1{10}$, nên cần $N>25$. Lấy $j=5$ và $N=1+5\cdot5=26$.
3. Các ứng viên là $\frac{2+5m}{26}$. Ứng viên gần $\frac{1}{2}=\frac{13}{26}$ nhất là $\frac{12}{26}=\frac6{13}$.

Sai số thực là $\frac1{26}<\frac1{10}$. Theo môđun $5$, mẫu $26$ bằng $1$ và tử $12$ bằng $2$, nên thặng dư đúng.

### Cái giá nằm ở mẫu số

Cách dựng trên dùng $361$ để mẫu số đồng dư với một theo môđun $36$. Các điều kiện ban đầu cho phép nhiều lựa chọn hơn. Thực ra mẫu số dương nhỏ nhất là $67$.

:::proof Tìm mẫu số nhỏ nhất
Viết $x=a/N$ dưới dạng tối giản. Hai điều kiện đồng dư buộc $N$ nguyên tố cùng nhau với $36$. Khử mẫu cho $a\equiv N\pmod4$ và $a\equiv2N\pmod9$. Ghép lại ta được $a\equiv-7N\pmod{36}$. Nhân với $5$ cho $N\equiv5a\pmod{36}$.

Với $N\le67$, cận thực cho $0<|a|<N/50<2$. Nếu $a=1$ thì mẫu số đầu tiên thỏa đồng dư và lớn hơn $50$ là $77$. Nếu $a=-1$ thì mẫu số đó là $67$. Thật vậy, $-1/67$ có giá trị tuyệt đối nhỏ hơn $1/50$, đồng thời $-1-67=-68$ chia hết cho bốn và $-1-2\cdot67=-135$ chia hết cho chín.

:::proof Cận dưới của chi phí
Cho $x=\frac uN$ khác không, ở dạng tối giản, với $N$ nguyên tố cùng nhau với $M$ và $x\equiv0$ theo môđun $M$. Khi đó $M$ chia hết $u$, nên $|u|\ge M$. Nếu thêm $|x|<\epsilon$ thì $N>M/\epsilon$. Nhỏ đồng thời tại nhiều chỗ buộc mẫu số phải lớn tại một chỗ khác.

Đây là [công thức tích](#heights) trong thực tế. Một số hữu tỉ khác không không thể nhỏ ở mọi nơi. [Cận chính](#lower) của hình học tensor số học dùng cùng sự giằng co giữa tính chia hết và độ lớn thực, với ma trận thay cho từng số riêng lẻ.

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

### Một tensor có phân số

Cho $T$ là mảng đường chéo $2$ nhân $2$ với các phần tử $\frac{1}{2},\frac{1}{3}$. Các kích thước địa phương như sau.

| Chỗ | Chuẩn của $T$ |
|---|---|
| Thực | $\sqrt{\frac{1}{4}+\frac{1}{9}}=\frac{\sqrt{13}}6$ |
| $2$ | $\max(2,1)=2$ |
| $3$ | $\max(1,3)=3$ |
| Số nguyên tố khác | $1$ |

Tích của chúng là $\sqrt{13}$, nên $h(T)=\frac{1}{2}\ln13$. Khử mẫu cho mảng nguyên tối giản với các phần tử $3,2$, có độ dài cũng bằng $\sqrt{13}$. Các mẫu số làm chuẩn thực nhỏ đi được trả lại tại $2$ và $3$.

### Hữu hạn mảng dưới một cận

:::theorem
$h(T)\ge0$ với mọi mảng hữu tỉ khác không. Với hình dạng cố định và một số $B$ cố định, sai khác phép nhân vô hướng chỉ có hữu hạn mảng thỏa $h(T)\le B$.

:::proof
Nhân $T$ với một số để được mảng nguyên tối giản. Mọi chuẩn hữu hạn trở thành $1$, nên $h(T)=\ln F_\infty(T)$. Mảng nguyên khác không có độ dài ít nhất $1$, do đó độ cao không âm. Nếu $h(T)\le B$ thì mọi phần tử là số nguyên có độ lớn không quá $e^B$, chỉ còn hữu hạn lựa chọn.

### Đổi cơ sở

Cho $g$ là ma trận nguyên có định thức $\pm1$, tác động tại một vị trí. Khi đó $F_p(gT)=F_p(T)$ với mọi số nguyên tố. [Bất đẳng thức tam giác mạnh](#absvalue) cho thấy $g$ không thể làm tăng giá trị lớn nhất, và $g^{-1}$ cũng là ma trận nguyên nên giá trị ấy cũng không thể giảm. Chuẩn thực thì nói chung có thay đổi. Vậy độ cao phụ thuộc vào cách chọn tọa độ thực, nhưng tại mỗi số nguyên tố nó chỉ nhìn thấy lưới các mảng nguyên mà không phụ thuộc cơ sở được chọn cho lưới ấy.

:::check
Giá trị $\exp(h((9,12)))$ bằng bao nhiêu?
Bỏ thừa số chung.
Vectơ nguyên tối giản là $(3,4)$, có độ dài $5$.
5

:::exercise
Chứng minh $h(T\otimes U)=h(T)+h(U)$ với hai mảng hữu tỉ khác không.
Các phần tử là tất cả các tích $t_i u_j$.
Giá trị tuyệt đối lớn nhất tách thành tích ở chỗ hữu hạn vì tồn tại cặp đạt cực đại. Tại vô cùng, tổng bình phương tách thành tích hai tổng. Lấy logarit rồi cộng.

## Nghiệm nguyên nhỏ | siegel | Small integer solutions | Elementary proof

Hệ phương trình tuyến tính có nhiều ẩn hơn số phương trình luôn có nghiệm hữu tỉ khác không. Một nghiệm nguyên phải lớn đến đâu? Câu trả lời dùng nguyên lý chuồng bồ câu và cho một nghiệm có [độ cao](#tensor-height) được kiểm soát.

### Trước hết là một phương trình

Xét $17x-23y=0$. Mọi nghiệm nguyên là bội của $(23,17)$, nên nghiệm nhỏ nhất lớn cỡ các hệ số. Bây giờ thêm ẩn thứ ba và xét $17x-23y+5z=0$. Vectơ $(1,-1,-8)$ là nghiệm, vì $17+23-40=0$. Vectơ $(2,3,7)$ còn nhỏ hơn, vì $34-69+35=0$. Có thêm ẩn thì có thêm chỗ, và các nghiệm nhỏ hơn xuất hiện.

### Định lý

:::theorem Bổ đề Siegel
Cho $A$ là ma trận nguyên có $M$ hàng và $N>M$ cột, với mọi phần tử có giá trị tuyệt đối không quá $a$, trong đó $a\ge1$ là số nguyên. Tồn tại vectơ nguyên khác không $x$ thỏa $Ax=0$ và
$$\max_i|x_i|\le(Na)^{M/(N-M)}.$$

:::proof
Gọi $B$ là số nguyên lớn nhất không vượt quá vế phải. Xét mọi vectơ có các phần tử từ $0$ đến $B$. Có $(B+1)^N$ vectơ như vậy.

Xét một hàng. Nếu tổng các phần tử dương của nó là $s$ và tổng giá trị tuyệt đối các phần tử âm là $t$ thì giá trị của hàng trên một vectơ như thế nằm giữa $-tB$ và $sB$. Vì $s+t\le Na$, có không quá $NaB+1$ giá trị. Với cả ma trận, có không quá $(NaB+1)^M$ giá trị của $Ax$.

Theo cách chọn $B$, ta có $(B+1)^{N-M}>(Na)^M$. Nhân với $(B+1)^M$ và dùng $Na(B+1)\ge NaB+1$:

$$(B+1)^N>(Na)^M(B+1)^M\ge(NaB+1)^M.$$

Số vectơ nhiều hơn số giá trị. Vì thế có hai vectơ khác nhau cho cùng một ảnh. Hiệu của chúng là một nghiệm nguyên khác không, và các phần tử của nó có giá trị tuyệt đối không quá $B$.

### Số mũ thay đổi ra sao

| Số phương trình $M$ | Số ẩn $N$ | Số mũ | Cận với $a=10$ |
|---|---|---|---|
| $1$ | $2$ | $1$ | $20$ |
| $1$ | $3$ | $1/2$ | $\sqrt{30}\approx5.5$ |
| $1$ | $5$ | $1/4$ | $50^{1/4}\approx2.7$ |
| $5$ | $6$ | $5$ | $60^5$ |

Điều quan trọng là tỉ số giữa số phương trình và số ẩn tự do. Khi số ẩn gấp đôi số phương trình, số mũ bằng $1$, và nghiệm không lớn hơn cỡ của các hệ số nhân với $N$.

### Vì sao bài này nằm ở đây

- **Đa thức phụ trợ.** Các chứng minh siêu việt thường cần một đa thức nguyên khác không triệt tiêu tới cấp cao tại những điểm cho trước. Các điều kiện triệt tiêu là phương trình tuyến tính theo các hệ số. Bổ đề Siegel cho một đa thức có hệ số nhỏ. Sau đó một cận dưới số học, như trong [chặng tiếp theo](#liouville), dẫn tới mâu thuẫn.
- **Nguyên lý chuồng bồ câu không mang tính xây dựng.** Chứng minh cho biết nghiệm nhỏ tồn tại nhưng không chỉ ra nó. Các thuật toán như rút gọn lưới tìm được những nghiệm khá nhỏ.
- **Độ cao đo chi phí.** Định lý chặn độ cao của nghiệm bằng độ cao của hệ phương trình. Trong hình học tensor số học, câu hỏi cũng là dữ liệu của một phân rã có thể nhỏ đến mức nào.

:::check
Một phương trình ba ẩn có các hệ số với giá trị tuyệt đối không quá $12$. Bổ đề cho phép giá trị tuyệt đối lớn nhất của một phần tử là bao nhiêu?
Tính $(3\cdot12)^{1/2}$.
Cận là $\sqrt{36}=6$.
6

:::exercise
Tìm một nghiệm nguyên khác không của $3x+5y-7z=0$ rồi so sánh với cận.
Thử các giá trị nhỏ của $z$.
Vectơ $(-1,2,1)$ là nghiệm vì $-3+10-7=0$. Ở đây $N=3$, $M=1$ và $a=7$, nên cận là $\sqrt{21}\approx4.6$. Phần tử lớn nhất của nghiệm này là $2$.

:::exercise
Vì sao chứng minh cần $N>M$? Cho một ma trận với $N=M$ mà kết luận sai.
So sánh số vectơ với số giá trị.
Với $N=M$, số giá trị có thể bằng số vectơ, nên không bắt buộc có trùng lặp. Ma trận đơn vị chỉ có nghiệm không.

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

### Một ma trận không chéo

Lấy
$$M=\begin{bmatrix}2&4\\6&8\end{bmatrix},\qquad\det M=-8.$$

Ước chung lớn nhất của các phần tử là $2$, nên nhân tử Smith thứ nhất là $2$. Tích của hai nhân tử là $8$, nên nhân tử thứ hai là $4$. Các số mũ tại $2$ là $1,2$, và định lý dự đoán $c_1=2$, $c_2=3$, $c_3=3$.

Đếm trực tiếp cho cùng kết quả. Theo môđun $2$, ma trận bằng không nên cả $4$ vectơ đều là nghiệm. Theo môđun $4$, hai phương trình là $2x=0$ và $2x=0$, vì $4y$ và $8y$ triệt tiêu còn $6x=2x$. Có $2$ lựa chọn cho $x$ và $4$ cho $y$, tổng cộng $8=2^3$.

### Đếm bằng máy tính

Với môđun nhỏ có thể chạy trực tiếp định nghĩa.

```python
from itertools import product
from math import log2

def c(M, k, p=2):
    m = p**k
    solutions = 0
    for x in product(range(m), repeat=len(M)):
        if all(sum(a*b for a, b in zip(row, x)) % m == 0 for row in M):
            solutions += 1
    return log2(solutions) / log2(p)

M = [[2, 4], [6, 8]]
print([c(M, k) for k in (1, 2, 3, 4)])  # [2.0, 3.0, 3.0, 3.0]
```

Các giá trị cuối ngừng tăng ở $v_2(\det M)=3$. Điều này đúng tổng quát: khi $k$ ít nhất bằng số mũ lớn nhất, $c_k$ là tổng mọi số mũ, tức định giá của định thức.

### Ba phép đo của cùng một ma trận

- Hạng theo môđun $p$ đếm số các số mũ bằng $0$. Nó bằng số hàng trừ $c_1$.
- Định giá của định thức là tổng mọi số mũ.
- Danh sách đầy đủ $c_1,c_2,\ldots$ xác định từng số mũ, nên nó chứa cả hai phép đo kia.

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

### Đọc ước chung lớn nhất như một độ sâu

Số $g$ cho biết nhiều hơn danh sách các số nguyên tố ngoại lệ. Trong [dạng Smith](#modules) với các nhân tử $d_1,\ldots,d_r$, ước chung lớn nhất của các định thức con cỡ $r$ nhân $r$ là $g=d_1d_2\cdots d_r$. Phép biến đổi hàng và cột không làm thay đổi nó, và với dạng đường chéo, sai khác dấu, đó là định thức con khác không duy nhất cỡ ấy. Vậy $v_p(g)$ là tổng các số mũ tại $p$, tức giá trị cuối của [phép đếm hạt nhân](#kernel-counts).

| Ma trận | $g$ | Số nguyên tố ngoại lệ | Hạng theo môđun tương ứng |
|---|---|---|---|
| $\operatorname{diag}(1,6)$ | $6$ | $2,3$ | $1,1$ |
| $\operatorname{diag}(1,8)$ | $8$ | $2$ | $1$ |
| $\operatorname{diag}(2,4)$ | $8$ | $2$ | $0$ |

Hai hàng cuối có cùng $g$ nhưng mất lượng hạng khác nhau. Hạng theo môđun $p$ cho biết có bao nhiêu nhân tử chia hết cho $p$. Số $g$ cho biết tổng cộng $p$ chia hết chúng bao nhiêu lần. Ma trận cuối không phải mảng nguyên tối giản. Với mảng tối giản, nhân tử thứ nhất luôn bằng $1$.

### Lát cắt khác nhau, số nguyên tố khác nhau

Tensor trên ba vị trí có nhiều phép trải phẳng, và mỗi phép có tập ngoại lệ riêng. Lấy
$$T=e_0\otimes e_0\otimes e_0+2\,e_1\otimes e_1\otimes e_0.$$

Tách vị trí $1$ cho ma trận hạng $2$ có phần khác không là $\operatorname{diag}(1,2)$, nên hạng giảm tại $2$. Tách vị trí $3$ cho một hàng khác không duy nhất với các phần tử $1$ và $2$. Hạng của nó bằng $1$ theo mọi số nguyên tố vì phần tử $1$ không bao giờ triệt tiêu. Một số nguyên tố có thể vô hại với lát cắt này và ngoại lệ với lát cắt khác. Cận cho một chi phí hình học phải cộng các mất mát trên mọi lát cắt.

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

### Độ hụt bằng số

Cố định $p=2$ và $\lambda=1$ trong công thức hai vị trí.

| $m$ | $T_m$ | $\Gamma_v$ |
|---|---|---|
| $0$ | $\operatorname{diag}(1,1)$ | $0$ |
| $1$ | $\operatorname{diag}(1,2)$ | $0.288$ |
| $2$ | $\operatorname{diag}(1,4)$ | $0.470$ |
| $3$ | $\operatorname{diag}(1,8)$ | $0.575$ |
| $4$ | $\operatorname{diag}(1,16)$ | $0.632$ |

Hạng theo môđun $2$ nhảy từ $2$ xuống $1$ tại $m=1$ rồi giữ nguyên. Độ hụt thay đổi dần và tiến tới $\ln2\approx0.693$, logarit của việc mất hẳn một trong hai hướng. Hệ số $\lambda$ lớn hơn làm quá trình này nhanh hơn.

### Đối chiếu tổng với độ cao

Với $T_1=\operatorname{diag}(1,2)$, mảng là nguyên tối giản nên $h(T_1)=\ln\sqrt5\approx0.805$. Với $\lambda=1$, bất đẳng thức cho phép tổng độ hụt trên mọi chỗ không quá $0.805$. Các chỗ trên $2$ có tổng trọng số $1$ và dùng hết $0.288$. Tại các số nguyên tố khác, cả hai phần tử khả nghịch và cùng công thức cho $0$. Như vậy còn nhiều nhất $0.517$ cho các chỗ vô cùng. Các con số phù hợp với khẳng định. Một ví dụ phù hợp chưa phải là bằng chứng cho phát biểu tổng quát.

### Vì sao một bất đẳng thức như vậy hữu ích

Mỗi $\Gamma_v$ không âm nên tổng chặn được từng số hạng. Tensor có độ cao nhỏ không thể có độ hụt lớn tại nhiều chỗ, và tại hầu hết các chỗ giá trị địa phương phải gần con số chung $H(T)$. Điều này biến thông tin về độ cao, một con số toàn cục, thành sự kiểm soát tại từng số nguyên tố. Cận trong [bài trước](#rank-drop) làm điều đó cho một phép trải phẳng. Bản thảo khẳng định điều đó cho một phiếm hàm hình học liên quan đến mọi lát cắt cùng lúc.

:::check
Giả sử $\lambda h(T)=6$. Cận này cho phép tổng trọng số lớn nhất bao nhiêu tại các chỗ có $\Gamma_v\ge2$?
Bỏ các số hạng không âm còn lại.
Nếu trọng số là $w$ thì $2w\le6$, suy ra $w\le3$.
3

:::exercise
Với vô hướng $c\ne0$, dùng $H(c)=0$ và $P_v(c)=\lambda\ln|c|_v$. Tính mọi độ hụt và độ cao.
Một hệ số duy nhất có chuẩn $|c|_v$.
Mỗi hiệu địa phương bằng không. Công thức tích cho $h(c)=0$ nên có dấu bằng. Khi cộng trên vô hạn chỗ, cần giữ nguyên từng hiệu.
