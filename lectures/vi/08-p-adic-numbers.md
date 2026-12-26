# 8. Số p-adic | Đo độ lớn bằng tính chia hết: định giá, Z_p và Q_p

## Khoảng cách p-adic | valuation | A prime changes distance | Established

Số nào gần ba hơn, bốn hay ba mươi lăm? Trên thước kẻ, câu trả lời là bốn. Nếu ta quan tâm đến sự trùng khớp ở các chữ số nhị phân thấp, ba mươi lăm thắng. Ta có thể biến ý tưởng đó thành một khoảng cách thực thụ.

### Đếm thừa số

Một số nguyên tố $p$ là một số nguyên lớn hơn một chỉ có hai ước dương là một và chính nó. Với số nguyên khác không $a$, **định giá** (valuation) $v_p(a)$ là số mũ $k$ lớn nhất sao cho $p^k$ chia hết $a$. Đặt $v_p(0)=+\infty$.

Vì $40=2^3\cdot5$, ta có $v_2(40)=3$ và $v_5(40)=1$. Trên các số hữu tỉ khác không, định nghĩa $v_p(a/b)=v_p(a)-v_p(b)$. Giản ước một thừa số chung làm thay đổi hai số đếm như nhau.

### Biến sự trùng khớp thành độ nhỏ

$$|x|_p=p^{-v_p(x)}\quad(x\ne0),\quad |0|_p=0,\quad d_p(x,y)=|x-y|_p.$$

Theo metric này, khoảng cách từ 3 đến 35 là $2^{-5}=1/32$. Thay đổi một số bởi một bội của $2^q$ làm nó thay đổi nhiều nhất $2^{-q}$ theo khoảng cách 2-adic. Hãy dịch một trong hai thanh trượt đi một đơn vị và quan sát điều xảy ra.

```lab
distance
```

### Vì sao điều này tuân theo một luật tam giác

Nếu hai hiệu số nguyên cùng chia hết cho $p^k$ thì tổng của chúng cũng vậy. Với số hữu tỉ, hãy quy đồng mẫu số rồi trừ đi định giá của mẫu chung sau đó. Do đó $v_p(x+y)$ ít nhất bằng định giá nhỏ hơn. Số mũ âm đảo chiều phép so sánh.

$$|x+y|_p\le\max(|x|_p,|y|_p).$$

**Bất đẳng thức siêu metric** (ultrametric inequality) này mạnh hơn bất đẳng thức tam giác thông thường. Hai bước ngắn không thể hợp lại thành một bước dài hơn bước dài hơn trong hai bước đó.

:::check
$v_2(3/16)$ bằng bao nhiêu?
Lấy số đếm của tử số trừ đi số đếm của mẫu số.
Tử số lẻ và $16=2^4$, cho $0-4=-4$. Giá trị tuyệt đối 2-adic của nó là 16.
-4

:::exercise
Tìm một dãy trở nên rất lớn trên thước kẻ và rất nhỏ tại số nguyên tố hai. Đảo ngược hành vi đó.
Dùng các lũy thừa dương và âm của hai.
Các số $2^n$ có độ lớn thông thường $2^n$ và độ lớn 2-adic $2^{-n}$. Các nghịch đảo đổi chỗ hai độ lớn. Sự đối lập này sẽ cho phép hai sai số khác nhau triệt tiêu nhau.

## Giá trị tuyệt đối trên tập số hữu tỉ | absvalue | Absolute values on the rationals | Established

[Bài về định giá](#valuation) đã định nghĩa $v_p$, độ lớn $p$-adic $|x|_p=p^{-v_p(x)}$ và khoảng cách 2-adic. Bài này phát biểu các tiên đề mà mọi "hàm độ lớn" trên $\mathbb{Q}$ phải thỏa mãn, kiểm tra chúng cho $|\cdot|_p$ tại mọi số nguyên tố $p$, và rút ra các hệ quả hình học khác thường của bất đẳng thức tam giác mạnh. Bài kết thúc bằng công thức tích, gắn kết mọi giá trị tuyệt đối của $\mathbb{Q}$ với nhau.

:::note Ký hiệu
$|\cdot|$ là tên của chính hàm số, và dấu chấm đánh dấu chỗ đặt đầu vào. Vậy $|\cdot|_p$ là hàm gửi $x$ tới $|x|_p$.

### Các tiên đề của giá trị tuyệt đối

:::definition Giá trị tuyệt đối
Một **giá trị tuyệt đối** (absolute value) trên $\mathbb{Q}$ là một hàm $|\cdot|:\mathbb{Q}\to\mathbb{R}$ sao cho với mọi $x,y\in\mathbb{Q}$: (1) $|x|\ge0$, và $|x|=0$ khi và chỉ khi $x=0$; (2) $|xy|=|x|\,|y|$; (3) $|x+y|\le|x|+|y|$, gọi là **bất đẳng thức tam giác**.
Một giá trị tuyệt đối là **phi Archimedes** (non-archimedean) nếu nó thỏa mãn bất đẳng thức mạnh hơn $|x+y|\le\max(|x|,|y|)$. Ngược lại, nó là **Archimedes** (archimedean).

Mọi giá trị tuyệt đối xác định một khoảng cách $d(x,y)=|x-y|$. Ba ví dụ tiêu chuẩn:

| Tên | Công thức | Loại |
|---|---|---|
| giá trị tuyệt đối thông thường $|\cdot|_\infty$ | $|x|_\infty=x$ nếu $x\ge0$, $-x$ nếu $x<0$ | Archimedes |
| giá trị tuyệt đối tầm thường | $|0|=0$, $|x|=1$ với $x\neq0$ | phi Archimedes |
| giá trị tuyệt đối $p$-adic $|\cdot|_p$ | $|x|_p=p^{-v_p(x)}$, $|0|_p=0$ | phi Archimedes |

Giá trị tuyệt đối thông thường là Archimedes vì $|1+1|_\infty=2>\max(1,1)$. Chỉ số dưới $\infty$ là tên gọi tiêu chuẩn; lý do sẽ xuất hiện trong [định lý Ostrowski](#ostrowski).

Chỉ riêng tiên đề 2 đã cho hai sự kiện. Vì $|1|=|1\cdot1|=|1|^2$ và $|1|\neq0$, ta được $|1|=1$. Vì $|-1|^2=|(-1)^2|=1$ và $|-1|>0$, ta được $|-1|=1$, do đó $|-x|=|x|$.

### Giá trị tuyệt đối p-adic tại một số nguyên tố bất kỳ

Nhắc lại rằng với số hữu tỉ khác không $x=a/b$, $v_p(x)=v_p(a)-v_p(b)$. Một lũy thừa lớn của $p$ ở tử số làm $|x|_p$ nhỏ; một lũy thừa của $p$ ở mẫu số làm nó lớn.

:::example Các giá trị với p = 3 và p = 5
Mỗi dòng trước hết tìm $v_p$, rồi áp dụng $|x|_p=p^{-v_p(x)}$.

$$|18|_3:\ 18=2\cdot3^2,\ v_3=2,\ |18|_3=3^{-2}=\tfrac19.$$

$$\left|\tfrac{5}{9}\right|_3:\ v_3=0-2=-2,\ \left|\tfrac59\right|_3=3^{2}=9.$$

$$|7|_3:\ v_3(7)=0,\ |7|_3=1.$$

$$|50|_5:\ 50=2\cdot5^2,\ v_5=2,\ |50|_5=\tfrac1{25}.$$

$$\left|\tfrac{3}{25}\right|_5:\ v_5=0-2=-2,\ \left|\tfrac{3}{25}\right|_5=25.$$

Mọi số nguyên $n$ có $|n|_p\le1$, với dấu bằng khi và chỉ khi $p\nmid n$.

Tiên đề 1 đúng theo định nghĩa. Tiên đề 2 đúng vì $v_p(xy)=v_p(x)+v_p(y)$: viết $x=p^{v}a/b$ và $y=p^{w}c/d$ với $a,b,c,d$ không chia hết cho $p$; khi đó $xy=p^{v+w}(ac)/(bd)$, và $p\nmid ac$, $p\nmid bd$ theo bổ đề Euclid. Bất đẳng thức tam giác suy ra từ bất đẳng thức mạnh dưới đây.

### Bất đẳng thức tam giác mạnh

:::theorem Định giá của một tổng
Với $x,y\in\mathbb{Q}$ khác không và $x+y\neq0$, $v_p(x+y)\ge\min(v_p(x),v_p(y))$.

:::proof
Viết $x=p^{v}a/b$ và $y=p^{w}c/d$ với $p\nmid abcd$, và giả sử $v\le w$. Khi đó $x+y=p^{v}\,\dfrac{ad+p^{w-v}cb}{bd}$. Tử số $ad+p^{w-v}cb$ là một số nguyên, nên định giá của nó ít nhất bằng $0$, và $v_p(bd)=0$. Do đó $v_p(x+y)\ge v=\min(v,w)$.

Áp dụng hàm giảm $t\mapsto p^{-t}$ làm đảo chiều bất đẳng thức:

$$|x+y|_p=p^{-v_p(x+y)}\le p^{-\min(v_p(x),v_p(y))}=\max(|x|_p,|y|_p).$$

Điều này cũng bao gồm trực tiếp các trường hợp $x=0$, $y=0$ hoặc $x+y=0$. Vậy $|\cdot|_p$ là một giá trị tuyệt đối phi Archimedes, và vì $\max(s,t)\le s+t$ với $s,t$ không âm, nó thỏa mãn tiên đề 3.

:::theorem Trường hợp chặt
Nếu $|x|_p\neq|y|_p$ thì $|x+y|_p=\max(|x|_p,|y|_p)$.

:::proof
Giả sử $|x|_p<|y|_p$. Khi đó $|x+y|_p\le|y|_p$. Mặt khác $y=(x+y)+(-x)$, nên $|y|_p\le\max(|x+y|_p,|x|_p)$. Giá trị lớn nhất không thể là $|x|_p$, vốn nhỏ hơn $|y|_p$, nên $|y|_p\le|x+y|_p$. Hai bất đẳng thức cho dấu bằng.

Chẳng hạn $|9+3|_3=|12|_3=\tfrac13=\max(\tfrac19,\tfrac13)$. Khi hai độ lớn bằng nhau, tổng có thể nhỏ hơn: $|3+6|_3=|9|_3=\tfrac19$, trong khi $|3|_3=|6|_3=\tfrac13$.

### Hình học siêu metric

Một khoảng cách thỏa mãn $d(x,z)\le\max(d(x,y),d(y,z))$ được gọi là một **siêu metric** (ultrametric). Trường hợp chặt có hai hệ quả không có tương tự đối với khoảng cách thông thường.

:::theorem Mọi tam giác đều cân
Với ba điểm bất kỳ $x,y,z$, hai giá trị lớn nhất trong các khoảng cách $d(x,y),d(y,z),d(x,z)$ bằng nhau.

:::proof
Viết $x-z=(x-y)+(y-z)$. Nếu $d(x,y)\neq d(y,z)$, trường hợp chặt cho $d(x,z)=\max(d(x,y),d(y,z))$, nên giá trị lớn nhất xuất hiện hai lần. Nếu $d(x,y)=d(y,z)$, hai giá trị này bằng nhau và $d(x,z)$ không vượt quá giá trị chung của chúng.

:::example Một tam giác 3-adic
Lấy $x=0$, $y=3$, $z=9$ với khoảng cách 3-adic.

$$d(0,3)=|3|_3=\tfrac13,\qquad d(3,9)=|6|_3=\tfrac13,\qquad d(0,9)=|9|_3=\tfrac19.$$

Hai cạnh dài nhất có độ dài $\tfrac13$; cạnh thứ ba ngắn hơn. Với khoảng cách thông thường, ba cạnh là $3$, $6$ và $9$, đôi một khác nhau.

:::definition Hình cầu đóng
Với $a\in\mathbb{Q}$ và $r>0$, **hình cầu đóng** bán kính $r$ tâm $a$ là $B(a,r)=\{x\in\mathbb{Q}:|x-a|_p\le r\}$.

:::theorem Mọi điểm của một hình cầu đều là tâm
Nếu $b\in B(a,r)$ thì $B(b,r)=B(a,r)$.

:::proof
Cho $x\in B(a,r)$. Khi đó $|x-b|_p\le\max(|x-a|_p,|a-b|_p)\le\max(r,r)=r$, nên $x\in B(b,r)$. Đổi vai trò của $a$ và $b$ cho bao hàm ngược lại.

Với $p=3$, các số nguyên trong $B(0,\tfrac19)$ là các bội của $9$. Các số nguyên trong $B(9,\tfrac19)$ là các số nguyên $x$ với $9\mid x-9$, cũng lại là các bội của $9$. Hai hình cầu cùng bán kính hoặc trùng nhau hoặc rời nhau.

### Công thức tích

:::theorem Công thức tích
Với mọi $x\in\mathbb{Q}$ khác không,
$|x|_\infty\cdot\prod_{p\ \text{prime}}|x|_p=1.$
Chỉ có hữu hạn thừa số khác $1$.

:::proof
Theo tính phân tích duy nhất, $x=\pm\prod_p p^{e_p}$ với các số nguyên $e_p=v_p(x)$, chỉ hữu hạn cái khác không. Khi đó $|x|_\infty=\prod_p p^{e_p}$ và $|x|_p=p^{-e_p}$, nên tích bằng $\prod_p p^{e_p}p^{-e_p}=1$.

:::example x = 12/35
Phân tích: $12/35=2^2\cdot3\cdot5^{-1}\cdot7^{-1}$.

| chỗ | giá trị |
|---|---|
| $\infty$ | $12/35$ |
| $2$ | $2^{-2}=1/4$ |
| $3$ | $3^{-1}=1/3$ |
| $5$ | $5^{1}=5$ |
| $7$ | $7^{1}=7$ |
| mọi $p$ khác | $1$ |

$$\frac{12}{35}\cdot\frac14\cdot\frac13\cdot5\cdot7=\frac{12}{35}\cdot\frac{35}{12}=1.$$

Công thức tích nói rằng độ lớn của một số hữu tỉ tại mọi chỗ (place) của nó cân bằng chính xác. Một số không thể nhỏ tại mọi chỗ cùng lúc. [Chặng 10](#errors) dùng cùng sự đối lập này giữa độ lớn thông thường và độ lớn 2-adic.

:::check
$|{-}\tfrac{45}{2}|_3$ bằng bao nhiêu?
Tìm $v_3$ của tử số và mẫu số.
$45=3^2\cdot5$ và $v_3(2)=0$, nên $v_3=2$ và giá trị tuyệt đối là $3^{-2}$.
1/9

:::exercise
Kiểm chứng công thức tích cho $x=-\tfrac{8}{75}$.
Phân tích $75=3\cdot5^2$.
$|x|_\infty=8/75$, $|x|_2=2^{-3}=1/8$, $|x|_3=3$, $|x|_5=25$, và mọi thừa số khác bằng $1$. Tích bằng $\tfrac{8}{75}\cdot\tfrac18\cdot3\cdot25=\tfrac{75}{75}=1$.

:::exercise
Theo khoảng cách 5-adic, tính $d(1,6)$, $d(6,26)$ và $d(1,26)$, và xác nhận rằng hai giá trị lớn nhất bằng nhau.
Tính các hiệu $5$, $20$ và $25$ cùng định giá của chúng.
$d(1,6)=|5|_5=1/5$, $d(6,26)=|20|_5=1/5$ vì $20=4\cdot5$, và $d(1,26)=|25|_5=1/25$. Hai giá trị lớn nhất đều bằng $1/5$.

### Tóm tắt

- Một giá trị tuyệt đối không âm, chỉ bằng không tại $0$, có tính nhân, và thỏa mãn bất đẳng thức tam giác; nó là phi Archimedes nếu $|x+y|\le\max(|x|,|y|)$.
- Với mọi số nguyên tố $p$, $|x|_p=p^{-v_p(x)}$ là một giá trị tuyệt đối phi Archimedes, suy từ $v_p(x+y)\ge\min(v_p(x),v_p(y))$.
- Nếu $|x|_p\neq|y|_p$ thì $|x+y|_p=\max(|x|_p,|y|_p)$; do đó mọi tam giác đều cân và mọi điểm của một hình cầu đều là tâm.
- Công thức tích: $|x|_\infty\prod_p|x|_p=1$ với mọi số hữu tỉ khác không $x$.

Bài tiếp theo dùng khoảng cách $p$-adic để định nghĩa dãy hội tụ và chuỗi hội tụ.

## Sự hội tụ theo metric p-adic | pconverge | Convergence in the p-adic metric | Established

Bài này định nghĩa dãy hội tụ, dãy Cauchy và chuỗi hội tụ đối với khoảng cách $p$-adic $d_p(x,y)=|x-y|_p$ từ bài [Giá trị tuyệt đối trên tập số hữu tỉ](#absvalue). Các định nghĩa giống từng chữ với giải tích thực, chỉ thay $|\cdot|_\infty$ bằng $|\cdot|_p$. Kết quả thì khác: các lũy thừa của $p$ dần tới $0$, và một chuỗi hội tụ ngay khi các số hạng của nó dần tới $0$. Cuối bài ta chỉ ra rằng $\mathbb{Q}$ có "lỗ hổng" theo khoảng cách $p$-adic, điều dẫn đến [số p-adic](#padics).

### Dãy hội tụ

Xuyên suốt bài, $p$ là một số nguyên tố cố định và $(a_n)_{n\ge1}$ là một dãy số hữu tỉ.

:::definition Sự hội tụ
Dãy $(a_n)$ **hội tụ** tới $a\in\mathbb{Q}$ theo khoảng cách $p$-adic, ký hiệu $a_n\to a$, nếu với mọi số thực $\varepsilon>0$ tồn tại $N$ sao cho $|a_n-a|_p<\varepsilon$ với mọi $n\ge N$. Tương đương, các số thực $|a_n-a|_p$ dần tới $0$.

Vì $|x|_p$ chỉ nhận các giá trị $0$ và $p^{k}$ với $k$ nguyên, chỉ cần dùng $\varepsilon=p^{-k}$. Vậy $a_n\to a$ nghĩa là: với mọi $k$, kể từ một lúc nào đó $v_p(a_n-a)\ge k$. Nói cách khác, kể từ một lúc nào đó $a_n-a$ chia hết cho mọi lũy thừa cố định của $p$.

:::example Lũy thừa của p dần tới 0
Với $a_n=p^n$, $|p^n-0|_p=p^{-n}$, và $p^{-n}\to0$. Vậy $p^n\to0$ theo khoảng cách $p$-adic, trong khi $p^n\to\infty$ theo khoảng cách thông thường. Với $p=3$: $|3|_3=\tfrac13$, $|9|_3=\tfrac19$, $|27|_3=\tfrac1{27}$, và cứ thế.

:::example Một dãy không hội tụ
Với $a_n=n$, các số hạng liên tiếp thỏa mãn $|a_{n+1}-a_n|_p=|1|_p=1$. Nếu $a_n\to a$ thì với $n$ lớn, cả $|a_n-a|_p<1$ và $|a_{n+1}-a|_p<1$, nên $|1|_p\le\max(|a_{n+1}-a|_p,|a_n-a|_p)<1$, vô lý. Vậy $(n)$ không hội tụ theo nghĩa $p$-adic.

Giới hạn là duy nhất: nếu $a_n\to a$ và $a_n\to b$ thì $|a-b|_p\le\max(|a-a_n|_p,|a_n-b|_p)\to0$, nên $a=b$. Giới hạn cũng tương thích với tổng và tích, với cùng các chứng minh như trong giải tích thực.

### Dãy Cauchy

:::definition Dãy Cauchy
Dãy $(a_n)$ là **dãy Cauchy** đối với $|\cdot|_p$ nếu với mọi $\varepsilon>0$ tồn tại $N$ sao cho $|a_m-a_n|_p<\varepsilon$ với mọi $m,n\ge N$.

Mọi dãy hội tụ đều là dãy Cauchy: $|a_m-a_n|_p\le\max(|a_m-a|_p,|a-a_n|_p)$. Bất đẳng thức siêu metric cho một tiêu chuẩn dễ hơn trường hợp thực.

:::theorem Chỉ cần xét hiệu liên tiếp
$(a_n)$ là dãy Cauchy đối với $|\cdot|_p$ khi và chỉ khi $|a_{n+1}-a_n|_p\to0$.

:::proof
Nếu dãy là Cauchy, lấy $m=n+1$. Ngược lại, với $m>n$ viết $a_m-a_n=(a_m-a_{m-1})+\dots+(a_{n+1}-a_n)$. Áp dụng lặp lại bất đẳng thức tam giác mạnh, ta được $|a_m-a_n|_p\le\max_{n\le k<m}|a_{k+1}-a_k|_p$. Nếu kể từ một lúc nào đó các hiệu liên tiếp đều nhỏ hơn $\varepsilon$, thì mọi $|a_m-a_n|_p$ với $m>n\ge N$ cũng vậy.

:::warning Trường hợp thực thì khác
Với khoảng cách thông thường, tiêu chuẩn này sai. Các tổng riêng $s_n=1+\tfrac12+\dots+\tfrac1n$ có $|s_{n+1}-s_n|_\infty=\tfrac1{n+1}\to0$, nhưng $s_n\to\infty$.

### Chuỗi

Một chuỗi $\sum_{k\ge0}c_k$ **hội tụ** tới $s$ nếu các tổng riêng $s_n=c_0+c_1+\dots+c_n$ của nó hội tụ tới $s$.

:::example 1 + p + p² + ... = 1/(1 − p)
Các tổng riêng là tổng cấp số nhân:

$$s_n=1+p+\dots+p^{n}=\frac{p^{n+1}-1}{p-1}.$$

Trừ đi giới hạn dự kiến $\frac1{1-p}=-\frac1{p-1}$:

$$s_n-\frac1{1-p}=\frac{p^{n+1}-1}{p-1}+\frac1{p-1}=\frac{p^{n+1}}{p-1}.$$

Số nguyên $p-1$ không chia hết cho $p$, nên $|p-1|_p=1$ và

$$\left|s_n-\frac1{1-p}\right|_p=\frac{|p^{n+1}|_p}{|p-1|_p}=p^{-(n+1)}\to0.$$

Với $p=2$, điều này nói rằng $1+2+4+8+\dots=-1$, chính là chuỗi các chữ số một nhị phân gặp trong bài [padics](#padics). Với $p=3$, giới hạn là $-\tfrac12$: các tổng riêng $1,4,13,40$ thỏa mãn $1+\tfrac12=\tfrac32$, $4+\tfrac12=\tfrac92$, $13+\tfrac12=\tfrac{27}2$, $40+\tfrac12=\tfrac{81}2$, với độ lớn 3-adic $\tfrac13,\tfrac19,\tfrac1{27},\tfrac1{81}$.

```python
from fractions import Fraction

def v(x, p):
    # định giá p-adic của một Fraction khác không
    x, k = Fraction(x), 0
    while x.numerator % p == 0:
        x, k = x / p, k + 1
    while x.denominator % p == 0:
        x, k = x * p, k - 1
    return k

p, s, limit = 3, Fraction(0), Fraction(1, 1 - 3)
for n in range(5):
    s += p**n
    print(n, s, v(s - limit, p))   # định giá 1, 2, 3, 4, 5
```

:::theorem Tiêu chuẩn siêu metric cho chuỗi
Các tổng riêng của $\sum c_k$ tạo thành một dãy Cauchy đối với $|\cdot|_p$ khi và chỉ khi $|c_k|_p\to0$. Nếu $\sum c_k$ hội tụ thì $|c_k|_p\to0$.

:::proof
Các hiệu liên tiếp của tổng riêng là $s_k-s_{k-1}=c_k$. Áp dụng định lý trước. Nếu chuỗi hội tụ tới $s$ thì $|c_k|_p=|s_k-s_{k-1}|_p\le\max(|s_k-s|_p,|s-s_{k-1}|_p)\to0$.

Trong một không gian mà mọi dãy Cauchy đều hội tụ, tiêu chuẩn trở thành: **một chuỗi hội tụ khi và chỉ khi các số hạng của nó dần tới $0$**. Trường $\mathbb{Q}_p$, được xây dựng trong [padics](#padics) và [qp](#qp), là một không gian như vậy. Trên chính $\mathbb{Q}$, các tổng riêng Cauchy chưa chắc có giới hạn, như mục tiếp theo cho thấy.

### Tập số hữu tỉ không đầy đủ theo khoảng cách p-adic

:::definition Đầy đủ
Một trường với một giá trị tuyệt đối là **đầy đủ** nếu mọi dãy Cauchy trong nó hội tụ tới một phần tử của trường.

$\mathbb{Q}$ không đầy đủ đối với $|\cdot|_\infty$: các phần cắt thập phân $1,\ 1.4,\ 1.41,\ 1.414,\dots$ của $\sqrt2$ là dãy Cauchy không có giới hạn hữu tỉ. Điều tương tự xảy ra với $|\cdot|_p$. Ta chỉ ra điều đó với $p=7$.

:::example Một dãy Cauchy 7-adic không có giới hạn hữu tỉ
Ta tìm các số nguyên $a_n$ với $a_n^2\equiv2\pmod{7^n}$ và $a_{n+1}\equiv a_n\pmod{7^n}$. Ba số đầu tiên:

$$a_1=3:\ 3^2=9=7+2.$$

$$a_2=10:\ 10^2=100=2\cdot49+2.$$

$$a_3=108:\ 108^2=11664=34\cdot343+2.$$

Ngoài ra $a_2-a_1=7$ và $a_3-a_2=98=2\cdot49$. [Bổ đề Hensel](#hensel) chứng minh rằng các $a_n$ như vậy tồn tại với mọi $n$, và chỉ ra cách tìm chúng.

:::theorem Q không đầy đủ theo nghĩa 7-adic
Dãy $(a_n)$ ở trên là dãy Cauchy đối với $|\cdot|_7$ và không có giới hạn trong $\mathbb{Q}$.

:::proof
Vì $7^n\mid a_{n+1}-a_n$, $|a_{n+1}-a_n|_7\le7^{-n}\to0$, nên dãy là Cauchy. Giả sử $a_n\to r$ với $r\in\mathbb{Q}$. Mỗi $a_n$ là số nguyên, nên $|a_n|_7\le1$, và $|r+a_n|_7\le\max(|r-a_n|_7,|2a_n|_7)\le1$ với $n$ lớn. Khi đó $|r^2-a_n^2|_7=|r-a_n|_7\,|r+a_n|_7\to0$, và $|a_n^2-2|_7\le7^{-n}\to0$. Do đó $|r^2-2|_7\le\max(|r^2-a_n^2|_7,|a_n^2-2|_7)\to0$, nên $r^2=2$. Nhưng $\sqrt2$ là số vô tỉ (xem bài tập trong [primes](#primes)). Mâu thuẫn này cho thấy không có giới hạn hữu tỉ.

Lấp các lỗ hổng này, bằng cách bổ sung một giới hạn cho mọi dãy Cauchy, ta thu được $\mathbb{Q}_p$. Phép xây dựng đó là chủ đề của [bài tiếp theo](#padics).

:::check
$v_5\!\left(s_3-\tfrac{1}{1-5}\right)$ bằng bao nhiêu, với $s_3=1+5+25+125$?
Dùng công thức $s_n-\frac1{1-p}=\frac{p^{n+1}}{p-1}$ với $n=3$.
$s_3+\tfrac14=156+\tfrac14=\tfrac{625}{4}$, và $625=5^4$, nên định giá bằng $4$.
4

:::exercise
Xác định xem $\sum_{k\ge1}k\,2^k$ có các tổng riêng Cauchy đối với $|\cdot|_2$ hay không, và $\sum_{k\ge1}2^{-k}$ thì sao.
Tính $|k2^k|_2$ và $|2^{-k}|_2$.
$|k2^k|_2=|k|_2\,2^{-k}\le2^{-k}\to0$, nên các tổng riêng thứ nhất là Cauchy. $|2^{-k}|_2=2^k\to\infty$, nên các số hạng không dần tới $0$ và các tổng riêng thứ hai không phải Cauchy. (Theo khoảng cách thông thường, hành vi bị đảo ngược.)

:::exercise
Chứng minh rằng $a_n=1+3+3^2+\dots+3^{n-1}$ thỏa mãn $2a_n+1=3^n$, và suy ra giới hạn 3-adic của $a_n$.
Nhân tổng cấp số nhân với $3-1=2$.
$2a_n=(3-1)(1+3+\dots+3^{n-1})=3^n-1$, nên $2a_n+1=3^n$. Khi đó $|a_n-(-\tfrac12)|_3=|\tfrac{2a_n+1}{2}|_3=|3^n|_3/|2|_3=3^{-n}\to0$. Giới hạn là $-\tfrac12$.

### Tóm tắt

- $a_n\to a$ theo nghĩa $p$-adic nghĩa là kể từ một lúc nào đó $a_n-a$ chia hết cho mọi lũy thừa cố định của $p$; chẳng hạn $p^n\to0$.
- Một dãy là Cauchy đối với $|\cdot|_p$ khi và chỉ khi các hiệu liên tiếp dần tới $0$.
- $1+p+p^2+\dots=\frac1{1-p}$ theo khoảng cách $p$-adic, vì sai số là $\frac{p^{n+1}}{p-1}$.
- Các tổng riêng của $\sum c_k$ là Cauchy khi và chỉ khi $|c_k|_p\to0$; trong một trường đầy đủ, điều này tương đương với sự hội tụ.
- $\mathbb{Q}$ không đầy đủ đối với $|\cdot|_7$: các số nguyên xấp xỉ $\sqrt2$ tạo thành một dãy Cauchy không có giới hạn hữu tỉ.

Bài tiếp theo lấp các lỗ hổng này, xây dựng $\mathbb{Z}_p$ từ các thặng dư tương thích.

## Từ đồng dư đến số p-adic | padics | From residues to p-adic numbers | Established

Giá trị tuyệt đối 2-adic là một quy tắc đo. Một số 2-adic là một đối tượng ta có thể đo bằng quy tắc đó. Để thấy sự phân biệt này, hãy xây dựng một số từng chữ số nhị phân một.

### Xấp xỉ thông qua sự trùng khớp

Bắt đầu với $1,3,7,15,31$. Số thứ $n$ là $2^n-1$. Mỗi bước giữ nguyên mọi chữ số thấp đã chọn trước đó. Theo metric thông thường, dãy tăng không bị chặn. Theo metric 2-adic,

$$|(2^n-1)-(-1)|_2=2^{-n}\to0.$$

Vậy chuỗi vô hạn các chữ số một kéo dài về bên trái biểu diễn $-1$. Ý nghĩa của nó là giới hạn của các phần cắt hữu hạn theo chính metric này. Không có khẳng định nào rằng tổng vô hạn thông thường hội tụ.

### Thế nào được tính là một số?

Một **dãy Cauchy** là một dãy mà các số hạng đủ muộn trở nên gần nhau tùy ý. Làm đầy đủ tập số hữu tỉ nghĩa là cung cấp một giới hạn cho mỗi dãy như vậy, coi hai dãy là tương đương nếu khoảng cách giữa các số hạng tương ứng của chúng dần tới không. Dùng metric thông thường ta được số thực. Dùng $d_p$ ta được $\mathbb{Q}_p$.

Bên trong đó, các **số nguyên p-adic** $\mathbb{Z}_p$ có giá trị tuyệt đối nhiều nhất là một. Tương đương, ta có thể chỉ định một thặng dư ở mỗi độ chính xác, đòi hỏi mỗi thặng dư cao hơn rút gọn về thặng dư trước. Để thấy vì sao, hãy chọn các đại diện thông thường. Sự trùng khớp đến độ chính xác $q$ làm cho các khoảng cách ở phần đuôi nhiều nhất là $p^{-q}$.

:::note Ký hiệu
$\mathbb{Z}_p$ và $\mathbb{Z}/p\mathbb{Z}$ khác nhau. $\mathbb{Z}/p\mathbb{Z}$ có $p$ phần tử. $\mathbb{Z}_p$ là vô hạn và chứa mọi số nguyên thông thường. Một số sách viết $\mathbb{Z}_p$ cho các thặng dư. Khóa học này không bao giờ làm vậy.

### Xây dựng một phần ba

Giải $3r\equiv1$ lần lượt theo modulo 2, 4, 8 và 16. Chọn $1,3,3,11$. Ở mỗi bước, thử đáp án trước đó trước, rồi cộng thêm modulo cũ nếu cần. Một nhân tử lẻ làm bật bit mới khi ta thực hiện phép cộng đó. Cùng một quy tắc tiếp diễn mãi mãi.

:::check
Thặng dư nào giữa 0 và 31 biểu diễn một phần ba modulo 32?
Kiểm tra đáp án trước đó 11 trước khi cộng 16.
Tích $3\cdot11=33$ đã khác một đúng 32. Đáp án vẫn là 11.
11

:::exercise
Một phần tử của $\mathbb{Z}_2$ có thể là nghiệm của $2x=1$ không? Có nghiệm trong $\mathbb{Q}_2$ không?
Thử rút gọn phương trình đã cho theo modulo hai.
Mọi số nguyên 2-adic cho vế trái bằng không theo modulo hai. Vế phải cho một. Trong trường lớn hơn, $1/2$ là nghiệm, với giá trị tuyệt đối 2-adic bằng hai.

## Trường số p-adic $\mathbb{Q}_p$ | qp | The field of p-adic numbers $\mathbb{Q}_p$ | Established

Bài [padics](#padics) đã xây dựng các số nguyên $p$-adic $\mathbb{Z}_p$ từ các thặng dư tương thích và chỉ ra rằng $1/3$ nằm trong $\mathbb{Z}_2$. Bài này mở rộng $\mathbb{Z}_p$ thành một trường $\mathbb{Q}_p$ bằng cách cho phép chia cho $p$, viết mọi phần tử dưới dạng một lũy thừa của $p$ nhân với một phần tử khả nghịch, và mô tả các phần tử bằng khai triển chữ số. Bài dùng sự hội tụ của chuỗi từ [Sự hội tụ theo metric p-adic](#pconverge) và các nghịch đảo modulo $p^n$ từ [bài về định lý thặng dư Trung Hoa](#crt).

### Khai triển chữ số của số nguyên p-adic

Nhắc lại rằng một phần tử $x\in\mathbb{Z}_p$ là một dãy các thặng dư $x_n\in\{0,1,\dots,p^n-1\}$, mỗi $n\ge1$ một thặng dư, với $x_{n+1}\equiv x_n\pmod{p^n}$.

Viết $x_n$ trong cơ số $p$. Vì $x_{n+1}$ rút gọn về $x_n$ theo modulo $p^n$, $n$ chữ số cơ số $p$ thấp nhất của $x_{n+1}$ chính là các chữ số của $x_n$. Mỗi bước thêm một chữ số mới và không bao giờ thay đổi các chữ số cũ. Vậy $x$ xác định một dãy chữ số vô hạn duy nhất $a_0,a_1,a_2,\dots$ với $a_n\in\{0,\dots,p-1\}$ và

$$x_n=a_0+a_1p+\dots+a_{n-1}p^{n-1}.$$

:::definition Khai triển p-adic
**Khai triển $p$-adic** của $x\in\mathbb{Z}_p$ là $x=\sum_{n\ge0}a_np^n$ với các chữ số $a_n\in\{0,1,\dots,p-1\}$. Chuỗi hội tụ theo $|\cdot|_p$ vì các số hạng có độ lớn nhiều nhất là $p^{-n}$. Ta viết các chữ số từ phải sang trái: $x=\dots a_3a_2a_1a_0$.

Các dãy chữ số khác nhau cho các phần tử khác nhau, vì chúng khác nhau ở một thặng dư $x_n$ nào đó. Vậy mọi phần tử của $\mathbb{Z}_p$ có đúng một khai triển.

:::note Ký hiệu
Số nhỏ viết sau một dãy chữ số là cơ số: $44_5=4\cdot5+4=24$. Dấu ba chấm ở bên trái, như trong $\dots4444_5$, nghĩa là các chữ số tiếp tục mãi về bên trái.

:::example −1 trong Z_5
Các thặng dư của $-1$ là $x_n=5^n-1$: $4,\ 24,\ 124,\ 624,\dots$. Trong cơ số $5$ chúng là $4,\ 44,\ 444,\ 4444$. Vậy

$$-1=\dots4444_5=\sum_{n\ge0}4\cdot5^n.$$

Kiểm tra bằng chuỗi cấp số nhân từ [pconverge](#pconverge): $\sum_{n\ge0}4\cdot5^n=4\cdot\frac1{1-5}=4\cdot\left(-\frac14\right)=-1.$

Cộng $1$ vào $\dots4444_5$ thì nhớ mãi mãi và để lại $\dots0000_5=0$, đúng như mong đợi.

### Phần tử khả nghịch của $\mathbb{Z}_p$

:::definition Phần tử khả nghịch
Một phần tử $u\in\mathbb{Z}_p$ là **khả nghịch** (unit) nếu tồn tại $w\in\mathbb{Z}_p$ với $uw=1$. Tập các phần tử khả nghịch được ký hiệu là $\mathbb{Z}_p^\times$.

:::theorem Phần tử khả nghịch là các phần tử có chữ số cuối khác không
Với $x\in\mathbb{Z}_p$ có chữ số cuối $a_0$, các điều sau tương đương: (1) $x$ khả nghịch; (2) $a_0\neq0$, tức là $p\nmid x_1$; (3) $|x|_p=1$.

:::proof
(1)⇒(2): nếu $xw=1$, rút gọn theo modulo $p$: $a_0w_1\equiv1\pmod p$, nên $a_0\neq0$.
(2)⇒(1): nếu $p\nmid a_0$ thì mỗi thặng dư $x_n$ nguyên tố cùng nhau với $p^n$, nên nó có một nghịch đảo $w_n$ modulo $p^n$ (xem [crt](#crt)). Rút gọn $w_{n+1}$ theo modulo $p^n$ cho một nghịch đảo của $x_{n+1}\equiv x_n$, và nghịch đảo là duy nhất, nên $w_{n+1}\equiv w_n\pmod{p^n}$. Các thặng dư tương thích $w_n$ xác định $w\in\mathbb{Z}_p$ với $xw=1$.
(2)⇔(3): $|x|_p=1$ nghĩa là $v_p(x)=0$, tức là $x$ không chia hết cho $p$, tức là $a_0\neq0$.

Chẳng hạn, trong $\mathbb{Z}_5$ phần tử $2$ khả nghịch. Chứng minh của định lý tính $1/2$ từng thặng dư một: $2\cdot3=6\equiv1\pmod5$, $2\cdot13=26\equiv1\pmod{25}$, $2\cdot63=126\equiv1\pmod{125}$. Trong cơ số $5$, $3=3_5$, $13=23_5$, $63=223_5$, nên $\frac12=\dots2223_5$. Kiểm tra: $3+\sum_{n\ge1}2\cdot5^n=3+2\cdot\frac{5}{1-5}=3-\frac52=\frac12$.

:::theorem Tách lũy thừa của p
Mọi $x\in\mathbb{Z}_p$ khác không có thể viết duy nhất dưới dạng $x=p^vu$ với số nguyên $v\ge0$ và một phần tử khả nghịch $u$. Ở đây $v=v_p(x)$ là vị trí của chữ số khác không đầu tiên.

:::proof
Nếu $a_0=\dots=a_{v-1}=0$ và $a_v\neq0$ thì $x=p^v(a_v+a_{v+1}p+\dots)$ và biểu thức trong ngoặc có chữ số cuối khác không, nên nó khả nghịch. Tính duy nhất: $p^vu=p^{v'}u'$ với $v<v'$ sẽ cho $u=p^{v'-v}u'$, có chữ số cuối bằng $0$.

### Trường $\mathbb{Q}_p$

:::definition Số p-adic
$\mathbb{Q}_p$ là tập các biểu thức $p^{-k}x$ với $k\ge0$ và $x\in\mathbb{Z}_p$, trong đó $p^{-k}x=p^{-l}y$ nghĩa là $p^lx=p^ky$ trong $\mathbb{Z}_p$. Phép cộng và phép nhân theo quy tắc của phân số. Giá trị tuyệt đối được mở rộng bởi $|p^{-k}x|_p=p^{k}|x|_p$.

Ta phát biểu không chứng minh rằng trường này trùng với phần làm đầy đủ của $\mathbb{Q}$ theo $|\cdot|_p$ mô tả trong [padics](#padics), và rằng nó đầy đủ; xem F. Q. Gouvêa, *p-adic Numbers: An Introduction*, Chương 3. Nó chứa $\mathbb{Q}$: một số hữu tỉ $a/b$ với $b=p^kb'$ và $p\nmid b'$ bằng $p^{-k}\cdot(a/b')$, và $a/b'\in\mathbb{Z}_p$ vì $b'$ khả nghịch.

$\mathbb{Q}_p$ là một trường. Một phần tử khác không có dạng $p^{-k}p^vu=p^{v-k}u$ với $u$ khả nghịch, và nghịch đảo của nó là $p^{k-v}u^{-1}$.

:::theorem Cấu trúc của Q_p
Mọi $x\in\mathbb{Q}_p$ khác không viết được duy nhất dưới dạng $x=p^vu$ với $v\in\mathbb{Z}$ và $u\in\mathbb{Z}_p^\times$. Khi đó $v_p(x)=v$, $|x|_p=p^{-v}$, và $x$ có một khai triển duy nhất với hữu hạn lũy thừa âm:

$$x=\sum_{n\ge v}a_np^n,\qquad a_n\in\{0,\dots,p-1\},\ a_v\neq0.$$

Ta viết các chữ số có chỉ số âm sau một dấu chấm, như trong ký hiệu cơ số $p$: $\dots a_2a_1a_0.a_{-1}a_{-2}\dots a_v$.

:::example 1/5 và 1/10 trong Q_5
$\frac15=5^{-1}\cdot1$, nên $v_5=-1$, $|\tfrac15|_5=5$, và khai triển là $0.1_5$: một chữ số sau dấu chấm và các số không ở bên trái.

$\frac1{10}=5^{-1}\cdot\frac12$. Dùng $\frac12=\dots2223_5$,

$$\frac1{10}=\frac{3}{5}+2+2\cdot5+2\cdot5^2+\dots=\dots222.3_5.$$

Kiểm tra: $\frac35+2\cdot\frac1{1-5}=\frac35-\frac12=\frac1{10}$. Ở đây $v_5(\tfrac1{10})=-1$ và $|\tfrac1{10}|_5=5$.

### $\mathbb{Z}_p$ là hình cầu đơn vị đóng

Kết hợp định lý cấu trúc với $|x|_p=p^{-v_p(x)}$:

| tập hợp | mô tả theo độ lớn | mô tả theo chữ số |
|---|---|---|
| $\mathbb{Z}_p$ | $|x|_p\le1$ | không có chữ số sau dấu chấm |
| $\mathbb{Z}_p^\times$ | $|x|_p=1$ | không có chữ số sau dấu chấm, $a_0\neq0$ |
| $p\mathbb{Z}_p$ | $|x|_p\le p^{-1}$ | $a_0=0$ |
| $p^{-1}\mathbb{Z}_p$ | $|x|_p\le p$ | nhiều nhất một chữ số sau dấu chấm |

Vậy $\mathbb{Z}_p$ là hình cầu đơn vị đóng $B(0,1)$ trong $\mathbb{Q}_p$, và các phần tử khả nghịch tạo thành mặt cầu đơn vị. Theo tính chất siêu metric từ [absvalue](#absvalue), $\mathbb{Z}_p$ đóng với phép cộng: $|x+y|_p\le\max(|x|_p,|y|_p)\le1$. Nó đóng với phép nhân vì $|xy|_p=|x|_p|y|_p$.

```python
from fractions import Fraction

def padic_digits(x, p, count=8):
    # trả về (v, digits) với x = p**v * (d0 + d1*p + d2*p**2 + ...)
    x, v = Fraction(x), 0
    while x.numerator % p == 0:
        x, v = x / p, v + 1
    while x.denominator % p == 0:
        x, v = x * p, v - 1
    a, b, digits = x.numerator, x.denominator, []
    for _ in range(count):
        d = a * pow(b, -1, p) % p
        digits.append(d)
        a = (a - d * b) // p
    return v, digits

print(padic_digits(-1, 5))               # (0, [4, 4, 4, 4, 4, 4, 4, 4])
print(padic_digits(Fraction(1, 10), 5))  # (-1, [3, 2, 2, 2, 2, 2, 2, 2])
print(padic_digits(Fraction(1, 3), 2))   # (0, [1, 1, 0, 1, 0, 1, 0, 1])
```

Dòng cuối liệt kê các chữ số của $\frac13$ trong $\mathbb{Z}_2$, chữ số thấp nhất trước. Các thặng dư $1,3,3,11$ của nó khớp với bài [padics](#padics). Phòng thí nghiệm tính cùng khai triển đó cho mọi số hữu tỉ và mọi số nguyên tố.

```lab
padic
```

:::check
Chữ số cuối $a_0$ của $\frac12$ trong $\mathbb{Z}_7$ là bao nhiêu?
Giải $2a_0\equiv1\pmod7$.
$2\cdot4=8\equiv1\pmod7$, nên $a_0=4$.
4

:::exercise
Tìm bốn chữ số đầu tiên của $\frac14$ trong $\mathbb{Z}_5$ và kiểm chứng kết quả bằng một chuỗi cấp số nhân.
Giải $4x\equiv1$ theo modulo $5$, $25$, $125$, $625$, hoặc dùng $-\frac14=1+5+25+\dots$.
Các nghịch đảo của $4$ là $4$ mod $5$ ($16=3\cdot5+1$), $19$ mod $25$ ($76=3\cdot25+1$), $94$ mod $125$ ($376=3\cdot125+1$) và $469$ mod $625$ ($1876=3\cdot625+1$). Trong cơ số $5$ chúng là $4$, $34$, $334$, $3334$, nên $\frac14=\dots3334_5$. Kiểm tra: $4+\sum_{n\ge1}3\cdot5^n=4+3\cdot\frac{5}{1-5}=4-\frac{15}4=\frac14$.

:::exercise
Viết $\frac{3}{50}$ dưới dạng $5^vu$ với $u\in\mathbb{Z}_5^\times$, cho biết $|\frac{3}{50}|_5$, và cho khai triển 5-adic của nó.
$50=2\cdot5^2$, và $\frac32$ khả nghịch trong $\mathbb{Z}_5$.
$\frac3{50}=5^{-2}\cdot\frac32$, nên $v=-2$ và $|\frac3{50}|_5=25$. Từ $3\cdot3\equiv4\pmod5$ ta được $\frac32\equiv4\pmod5$, và $\frac32=4+\sum_{n\ge1}2\cdot5^n$ vì $4+2\cdot\frac5{1-5}=4-\frac52=\frac32$. Vậy $\frac3{50}=4\cdot5^{-2}+2\cdot5^{-1}+2+2\cdot5+\dots=\dots222.24_5$.

### Tóm tắt

- Mỗi $x\in\mathbb{Z}_p$ có một khai triển duy nhất $\sum_{n\ge0}a_np^n$; thặng dư $x_n$ được cho bởi $n$ chữ số đầu tiên.
- $x\in\mathbb{Z}_p$ khả nghịch khi và chỉ khi chữ số cuối của nó khác không, khi và chỉ khi $|x|_p=1$.
- $\mathbb{Q}_p=\{p^{-k}x: x\in\mathbb{Z}_p\}$ là một trường chứa $\mathbb{Q}$; mọi phần tử khác không có dạng $p^vu$ với $v\in\mathbb{Z}$, $u$ khả nghịch.
- Các phần tử của $\mathbb{Q}_p$ có khai triển với hữu hạn chữ số sau dấu chấm; $\mathbb{Z}_p$ là hình cầu đơn vị đóng.

Bài tiếp theo, bổ đề Hensel, xây dựng các phần tử của $\mathbb{Z}_p$ như nghiệm của đa thức bằng cách chọn từng chữ số một.

## Bổ đề Hensel | hensel | Hensel's lemma | Established

Bài này chứng minh bổ đề Hensel: một nghiệm của đa thức modulo $p$ không phải nghiệm kép sẽ mở rộng được, từng chữ số $p$-adic một, thành một nghiệm duy nhất trong $\mathbb{Z}_p$. Bài dùng mô tả $\mathbb{Z}_p$ bằng các thặng dư tương thích từ [padics](#padics) và khai triển chữ số của [qp](#qp). Để áp dụng, ta xây dựng $\sqrt2$ trong $\mathbb{Z}_7$, hoàn tất lập luận về tính không đầy đủ của [pconverge](#pconverge), và $\sqrt{-1}$ trong $\mathbb{Z}_5$.

### Bài toán: từ mod $p$ đến mod $p^n$

Cho $f(x)=c_dx^d+\dots+c_1x+c_0$ là một đa thức hệ số nguyên, và $f'(x)=dc_dx^{d-1}+\dots+c_1$ là đạo hàm hình thức của nó.

:::definition Nghiệm modulo p^n, và phép nâng
Một số nguyên $a$ là một **nghiệm của $f$ modulo $p^n$** nếu $f(a)\equiv0\pmod{p^n}$. Một nghiệm $b$ modulo $p^{n+1}$ là một **phép nâng** (lift) của nghiệm $a$ modulo $p^n$ nếu $b\equiv a\pmod{p^n}$.

Một nghiệm của $f$ trong $\mathbb{Z}_p$ chính là một dãy nghiệm tương thích: các thặng dư $a_n$ modulo $p^n$, mỗi cái là một phép nâng của cái trước. Câu hỏi là khi nào một nghiệm modulo $p$ có thể được nâng ở mọi bước.

### Khai triển Taylor với hệ số nguyên

:::theorem Khai triển Taylor nguyên
Với các số nguyên $a$ và $h$, $f(a+h)=f(a)+f'(a)h+h^2g$ với một số nguyên $g$ nào đó.

:::note Ký hiệu
$\binom kj=\frac{k!}{j!\,(k-j)!}$ là số cách chọn $j$ vật từ $k$ vật. Nó là hệ số của $a^{k-j}h^j$ trong $(a+h)^k$. Chẳng hạn $\binom42=6$.

:::proof
Chỉ cần kiểm tra cho một lũy thừa $x^k$, vì cả hai vế đều cộng tính theo $f$. Theo định lý nhị thức, $(a+h)^k=a^k+ka^{k-1}h+\sum_{j\ge2}\binom kj a^{k-j}h^j$. Các hệ số nhị thức là số nguyên, và mọi số hạng của tổng cuối đều chứa $h^2$.

Ta áp dụng điều này với $h=tp^n$. Khi đó $h^2=t^2p^{2n}$ chia hết cho $p^{n+1}$ vì $2n\ge n+1$ với $n\ge1$. Vậy

$$f(a+tp^n)\equiv f(a)+tp^nf'(a)\pmod{p^{n+1}}.$$

### Bổ đề Hensel và chứng minh

:::theorem Bổ đề Hensel (nghiệm đơn)
Cho $f$ có hệ số nguyên, $p$ là số nguyên tố, và $a$ là số nguyên với $f(a)\equiv0\pmod p$ và $f'(a)\not\equiv0\pmod p$. Khi đó tồn tại đúng một $\alpha\in\mathbb{Z}_p$ với $f(\alpha)=0$ và $\alpha\equiv a\pmod p$.

:::proof
Đặt $a_1=a$. Giả sử $a_n$ là một nghiệm modulo $p^n$ với $a_n\equiv a\pmod p$. Mọi phép nâng có dạng $a_n+tp^n$ với $t\in\{0,\dots,p-1\}$. Viết $f(a_n)=p^nc$ với $c$ nguyên. Theo đồng dư Taylor, $f(a_n+tp^n)\equiv p^n\bigl(c+tf'(a_n)\bigr)\pmod{p^{n+1}}$. Biểu thức này bằng $0$ modulo $p^{n+1}$ khi và chỉ khi $c+tf'(a_n)\equiv0\pmod p$. Vì $a_n\equiv a$, $f'(a_n)\equiv f'(a)\not\equiv0\pmod p$, nên $f'(a_n)$ khả nghịch modulo $p$ và có đúng một nghiệm $t\equiv-c\cdot f'(a_n)^{-1}\pmod p$. Vậy mỗi nghiệm có đúng một phép nâng. Dãy tương thích $(a_n)$ thu được xác định $\alpha\in\mathbb{Z}_p$ với $f(\alpha)\equiv0\pmod{p^n}$ với mọi $n$, nên $|f(\alpha)|_p\le p^{-n}$ với mọi $n$ và $f(\alpha)=0$. Mọi nghiệm khác đồng dư với $a$ modulo $p$ cho một dãy phép nâng tương thích, dãy này phải trùng với $(a_n)$ ở mọi bước.

Quy tắc nâng là một **bước Newton**. Với $c=f(a_n)/p^n$,

$$a_{n+1}=a_n+tp^n,\qquad t\equiv-\frac{f(a_n)}{p^n}\cdot f'(a_n)^{-1}\pmod p,$$

đây là dạng $p$-adic của phương pháp Newton $x\mapsto x-f(x)/f'(x)$.

```mermaid
flowchart LR
  A["nghiệm a mod p"] --> B["f'(a) khác không mod p?"]
  B --> C["giải t mod p"]
  C --> D["nâng a + t p^n"]
  D --> E["nghiệm mod p^(n+1)"]
```

### Ví dụ chi tiết: căn bậc hai của 2 trong $\mathbb{Z}_7$

Lấy $f(x)=x^2-2$, $f'(x)=2x$, $p=7$. Vì $3^2=9=7+2$, $a_1=3$ là một nghiệm modulo $7$, và $f'(3)=6\not\equiv0\pmod7$. Nghịch đảo của $6$ modulo $7$ là $6$, vì $36=5\cdot7+1$.

:::example Nâng lên mod 49
$f(3)=7$, nên $c=7/7=1$. Khi đó $t\equiv-1\cdot6=-6\equiv1\pmod7$.

$$a_2=3+1\cdot7=10,\qquad 10^2-2=98=2\cdot49.$$

:::example Nâng lên mod 343
$f(10)=98$, nên $c=98/49=2$. Bây giờ $f'(10)=20\equiv6\pmod7$, với nghịch đảo $6$. Khi đó $t\equiv-2\cdot6=-12\equiv2\pmod7$.

$$a_3=10+2\cdot49=108,\qquad 108^2-2=11664-2=11662=34\cdot343.$$

Thêm một bước nữa cho $a_4=2166$, và $2166^2-2=4691554=1954\cdot2401$. Các chữ số cho đến giờ: $3=3_7$, $10=13_7$, $108=213_7$, $2166=6213_7$. Vậy

$$\sqrt2=\dots6213_7\in\mathbb{Z}_7.$$

Bắt đầu từ nghiệm kia $a_1=4\equiv-3$ cho $-\sqrt2$. Đây là các số nguyên đã dùng trong [pconverge](#pconverge), nên dãy Cauchy ở đó tồn tại với mọi $n$.

### Ví dụ chi tiết: căn bậc hai của −1 trong $\mathbb{Z}_5$

Lấy $f(x)=x^2+1$, $p=5$. Vì $2^2+1=5$, $a_1=2$ là một nghiệm modulo $5$, và $f'(2)=4\not\equiv0$. Nghịch đảo của $4$ modulo $5$ là $4$.

$$\begin{aligned}a_2:&\ c=f(2)/5=1,\ t\equiv-1\cdot4\equiv1,\ a_2=2+5=7,\ 7^2+1=50=2\cdot25.\\a_3:&\ c=f(7)/25=2,\ f'(7)=14\equiv4,\ t\equiv-2\cdot4=-8\equiv2,\ a_3=7+2\cdot25=57,\\&\ 57^2+1=3250=26\cdot125.\end{aligned}$$

Vậy $\mathbb{Z}_5$ chứa một căn bậc hai của $-1$, với các chữ số $\dots212_5$ (vì $57=2\cdot25+1\cdot5+2$). Đặc biệt $\mathbb{Q}_5$ không phải là một trường sắp thứ tự: không có thứ tự nào cho phép một bình phương $x^2=-1<0$.

```python
def hensel_lift(f, df, a, p, steps):
    # nâng nghiệm a của f mod p thành các nghiệm mod p**2, ..., p**(steps+1)
    roots, k = [a], 1
    for _ in range(steps):
        pk = p**k
        t = (-(f(a) // pk) * pow(df(a), -1, p)) % p
        a = a + t * pk
        k += 1
        roots.append(a)
    return roots

print(hensel_lift(lambda x: x*x - 2, lambda x: 2*x, 3, 7, 3))  # [3, 10, 108, 2166]
print(hensel_lift(lambda x: x*x + 1, lambda x: 2*x, 2, 5, 3))  # [2, 7, 57, 182]
```

Phòng thí nghiệm hiển thị các phép nâng liên tiếp của một căn bậc hai modulo $p^k$ và chữ số được thêm vào ở mỗi bước.

```lab
hensel
```

:::warning Điều kiện đạo hàm là quan trọng
Đồng dư $x^2\equiv5\pmod2$ có nghiệm $1$, nhưng $f'(1)=2\equiv0\pmod2$. Nghiệm không nâng được xa: mọi bình phương lẻ đều $\equiv1\pmod8$ (kiểm tra $1,9,25,49$), và $5\not\equiv1\pmod8$. Vậy $5$ không có căn bậc hai trong $\mathbb{Z}_2$. Khi $f'(a)\equiv0\pmod p$, một nghiệm có thể nâng thành nhiều nghiệm hoặc không nâng được.

:::check
Nâng nghiệm $3$ của $x^2+1$ modulo $5$, nghiệm modulo $25$ là bao nhiêu?
Tính $c=f(3)/5$ và $t\equiv-c\cdot f'(3)^{-1}\pmod5$.
$f(3)=10$, $c=2$, $f'(3)=6\equiv1$, nên $t\equiv-2\equiv3$ và $a_2=3+15=18$. Kiểm tra: $18^2+1=325=13\cdot25$.
18

:::exercise
Nâng nghiệm $18$ của $x^2+1$ từ modulo $25$ lên modulo $125$, và so sánh với nghiệm $57$ tìm được ở trên.
$f(18)=325$, nên $c=13$; $f'(18)=36\equiv1\pmod5$.
$t\equiv-13\equiv2\pmod5$, nên $a_3=18+2\cdot25=68$. Kiểm tra: $68^2+1=4625=37\cdot125$. Ngoài ra $57+68=125$, nên $68\equiv-57\pmod{125}$: hai nghiệm đối nhau, đúng như $\pm\sqrt{-1}$ phải vậy.

:::exercise
Chứng minh rằng $x^3\equiv2\pmod5$ có nghiệm $3$, kiểm tra điều kiện đạo hàm, và nâng nghiệm lên modulo $125$.
$f(x)=x^3-2$, $f'(x)=3x^2$.
$3^3-2=25\equiv0\pmod5$ và $f'(3)=27\equiv2\not\equiv0$. Modulo $25$: $c=25/5=5\equiv0$, nên $t=0$ và $a_2=3$ (thật vậy $25\equiv0\pmod{25}$). Modulo $125$: $c=25/25=1$, nghịch đảo của $2$ mod $5$ là $3$, nên $t\equiv-3\equiv2$ và $a_3=3+2\cdot25=53$. Kiểm tra: $53^3-2=148877-2=148875=1191\cdot125$.

### Tóm tắt

- Một nghiệm của $f$ trong $\mathbb{Z}_p$ là một dãy tương thích các nghiệm modulo $p^n$.
- Khai triển Taylor nguyên cho $f(a+tp^n)\equiv f(a)+tp^nf'(a)\pmod{p^{n+1}}$.
- Hensel: nếu $f(a)\equiv0$ và $f'(a)\not\equiv0\pmod p$, tồn tại đúng một nghiệm $\alpha\in\mathbb{Z}_p$ với $\alpha\equiv a\pmod p$, tìm được bằng các bước Newton $p$-adic.
- $\sqrt2\in\mathbb{Z}_7$ có các thặng dư $3,10,108,2166$; $\sqrt{-1}\in\mathbb{Z}_5$ có các thặng dư $2,7,57,182$.
- Không có điều kiện đạo hàm, phép nâng có thể thất bại, như với $x^2=5$ trong $\mathbb{Z}_2$.

Bài tiếp theo, định lý Ostrowski, chỉ ra rằng các giá trị tuyệt đối $|\cdot|_p$ và $|\cdot|_\infty$ về bản chất là những giá trị tuyệt đối duy nhất trên $\mathbb{Q}$.

## Định lý Ostrowski | ostrowski | Ostrowski's theorem | Established

Bài [Giá trị tuyệt đối trên tập số hữu tỉ](#absvalue) đã đưa ra một danh sách các giá trị tuyệt đối trên $\mathbb{Q}$: giá trị thông thường $|\cdot|_\infty$, một $|\cdot|_p$ cho mỗi số nguyên tố $p$, và giá trị tầm thường. Định lý Ostrowski nói rằng danh sách này là đầy đủ, một khi ta đồng nhất các giá trị tuyệt đối xác định cùng một khái niệm hội tụ. Bài này định nghĩa phép đồng nhất đó, chứng minh nửa phi Archimedes của định lý, phát biểu nửa Archimedes kèm tài liệu tham khảo, và giới thiệu từ *chỗ* (place).

### Giá trị tuyệt đối tương đương

:::definition Giá trị tuyệt đối tương đương
Hai giá trị tuyệt đối $|\cdot|_1$ và $|\cdot|_2$ trên $\mathbb{Q}$ là **tương đương** nếu tồn tại số thực $s>0$ với $|x|_2=|x|_1^{\,s}$ với mọi $x\in\mathbb{Q}$.

Các giá trị tuyệt đối tương đương có cùng các dãy hội tụ, vì $|a_n-a|_1\to0$ khi và chỉ khi $|a_n-a|_1^{\,s}\to0$. Chúng cũng có cùng các dãy Cauchy, nên có cùng phần làm đầy đủ.

:::example Một giá trị tuyệt đối 2-adic đã đổi thang
Định nghĩa $\|x\|=4^{-v_2(x)}$ với $x\neq0$ và $\|0\|=0$. Khi đó $\|x\|=(2^{-v_2(x)})^2=|x|_2^{\,2}$, nên $\|\cdot\|$ tương đương với $|\cdot|_2$ với $s=2$. Chẳng hạn $\|12\|=4^{-2}=\tfrac1{16}$ và $|12|_2^{\,2}=(\tfrac14)^2=\tfrac1{16}$.

:::warning Không phải lũy thừa nào cũng là giá trị tuyệt đối
Với $|\cdot|$ phi Archimedes, mọi lũy thừa $|\cdot|^s$ với $s>0$ lại là một giá trị tuyệt đối phi Archimedes, vì $t\mapsto t^s$ là hàm tăng. Với $|\cdot|_\infty$, điều này sai khi $s>1$: với $s=2$, $|1+1|_\infty^{\,2}=4>|1|_\infty^{\,2}+|1|_\infty^{\,2}=2$. Các lũy thừa $|\cdot|_\infty^{\,s}$ với $0<s\le1$ là giá trị tuyệt đối.

### Định lý

:::theorem Định lý Ostrowski
Mọi giá trị tuyệt đối không tầm thường trên $\mathbb{Q}$ tương đương với đúng một trong các giá trị $|\cdot|_\infty$ hoặc $|\cdot|_p$ với $p$ là số nguyên tố.

Chữ "đúng một" đúng vì không có hai giá trị tuyệt đối nào trong danh sách tương đương với nhau. Với hai số nguyên tố $p\neq q$: $|p|_p=p^{-1}<1$ nhưng $|p|_q=1$, và $1^s=1$ với mọi $s$. Ngoài ra $|2|_\infty=2>1$, trong khi $|2|_p\le1$ với mọi số nguyên tố.

Chứng minh chia trường hợp theo độ lớn của các số nguyên. Trước hết ta chỉ ra rằng tính "phi Archimedes" có thể kiểm tra chỉ trên các số nguyên.

:::theorem Tiêu chuẩn số nguyên cho bất đẳng thức tam giác mạnh
Một giá trị tuyệt đối $|\cdot|$ trên $\mathbb{Q}$ là phi Archimedes khi và chỉ khi $|n|\le1$ với mọi số nguyên $n$.

:::proof
Nếu $|\cdot|$ phi Archimedes thì $|n|=|1+\dots+1|\le|1|=1$ với $n>0$, và $|-n|=|n|$. Ngược lại, giả sử $|n|\le1$ với mọi số nguyên $n$, và cho $x,y\in\mathbb{Q}$ với $M=\max(|x|,|y|)$. Với mọi $N\ge1$, theo định lý nhị thức và bất đẳng thức tam giác, $|x+y|^N=\bigl|\sum_{k=0}^N\binom Nk x^ky^{N-k}\bigr|\le\sum_{k=0}^N\bigl|\binom Nk\bigr|\,|x|^k|y|^{N-k}\le(N+1)M^N$. Lấy căn bậc $N$, $|x+y|\le(N+1)^{1/N}M$. Khi $N\to\infty$, $(N+1)^{1/N}\to1$, nên $|x+y|\le M$.

Vậy các giá trị tuyệt đối Archimedes chính là những giá trị có một số nguyên $n$ nào đó thỏa mãn $|n|>1$.

### Chứng minh trường hợp phi Archimedes

Cho $|\cdot|$ là một giá trị tuyệt đối phi Archimedes không tầm thường trên $\mathbb{Q}$. Theo tiêu chuẩn số nguyên, $|n|\le1$ với mọi $n\in\mathbb{Z}$.

**Bước 1: có một số nguyên với $|n|<1$.** Nếu $|n|=1$ với mọi số nguyên khác không thì $|a/b|=|a|/|b|=1$ với mọi số hữu tỉ khác không, và $|\cdot|$ sẽ là tầm thường.

**Bước 2: tập $I=\{n\in\mathbb{Z}:|n|<1\}$ là một iđêan nguyên tố.**

:::proof
*Iđêan.* Nếu $m,n\in I$ thì $|m+n|\le\max(|m|,|n|)<1$, nên $m+n\in I$. Nếu $n\in I$ và $k\in\mathbb{Z}$ thì $|kn|=|k|\,|n|\le|n|<1$, nên $kn\in I$. Ngoài ra $0\in I$.
*Thực sự.* $|1|=1$, nên $1\notin I$.
*Nguyên tố.* Nếu $ab\in I$ thì $|a|\,|b|<1$. Cả hai thừa số đều không vượt quá $1$, nên ít nhất một cái nhỏ hơn $1$, tức là $a\in I$ hoặc $b\in I$.

**Bước 3: $I=p\mathbb{Z}$ với một số nguyên tố $p$.** Gọi $p$ là phần tử dương nhỏ nhất của $I$; nó tồn tại theo Bước 1. Chia một $n\in I$ bất kỳ cho $p$: $n=pq+r$ với $0\le r<p$. Khi đó $r=n-pq\in I$, và tính nhỏ nhất buộc $r=0$. Vậy $I=p\mathbb{Z}$. Nếu $p=ab$ với $1<a,b<p$, tính nguyên tố của $I$ đặt $a$ hoặc $b$ vào $I$, mâu thuẫn với tính nhỏ nhất. Vậy $p$ là số nguyên tố.

:::note Ký hiệu
$\log_pc$ là số thực thỏa mãn $p^{\log_pc}=c$. Đó là logarit thông thường cơ số $p$. Không có gì $p$-adic trong đó.

**Bước 4: nhận diện giá trị tuyệt đối.** Đặt $c=|p|$, khi đó $0<c<1$, và viết $c=p^{-s}$ với $s=-\log_p c>0$. Với số nguyên khác không $n=p^vm$ với $p\nmid m$, ta có $m\notin I$, nên $|m|=1$ và

$$|n|=|p|^v|m|=c^{v}=p^{-sv}=\bigl(p^{-v_p(n)}\bigr)^s=|n|_p^{\,s}.$$

Với số hữu tỉ $a/b$, lấy thương: $|a/b|=|a|_p^{\,s}/|b|_p^{\,s}=|a/b|_p^{\,s}$. Vậy $|\cdot|$ tương đương với $|\cdot|_p$.

:::example Khôi phục p và s
Giả sử một giá trị tuyệt đối $|\cdot|$ trên $\mathbb{Q}$ thỏa mãn $|n|\le1$ với mọi số nguyên, $|3|=\tfrac19$, và $|m|=1$ với mọi số nguyên $m$ không chia hết cho $3$. Khi đó $I=3\mathbb{Z}$, $c=\tfrac19=3^{-2}$, nên $s=2$ và $|x|=|x|_3^{\,2}$. Chẳng hạn $|18|=|2|\cdot|3|^2=1\cdot\tfrac1{81}$, và $|18|_3^{\,2}=(\tfrac19)^2=\tfrac1{81}$.

### Trường hợp Archimedes

:::theorem Trường hợp Archimedes
Nếu $|\cdot|$ là một giá trị tuyệt đối trên $\mathbb{Q}$ với $|n|>1$ cho một số nguyên $n$ nào đó, thì tồn tại $s$ với $0<s\le1$ và $|x|=|x|_\infty^{\,s}$ với mọi $x\in\mathbb{Q}$.

Ta phát biểu điều này không chứng minh. Lập luận tiêu chuẩn so sánh khai triển cơ số $m$ và cơ số $n$ của các lũy thừa lớn $n^k$ và chỉ ra rằng $|n|^{1/\log n}$ không phụ thuộc vào $n\ge2$. Một chứng minh đầy đủ có trong F. Q. Gouvêa, *p-adic Numbers: An Introduction* (Springer, Universitext), Chương 3, và trong N. Koblitz, *p-adic Numbers, p-adic Analysis, and Zeta-Functions*, Chương I.

### Chỗ

:::definition Chỗ
Một **chỗ** (place) của $\mathbb{Q}$ là một lớp tương đương của các giá trị tuyệt đối không tầm thường trên $\mathbb{Q}$. Theo định lý Ostrowski, các chỗ là $\infty$ và các số nguyên tố $2,3,5,7,\dots$. Chỗ $\infty$ được gọi là **Archimedes** hay **vô hạn**; các số nguyên tố là các chỗ **hữu hạn**.

Mỗi chỗ $v$ cho một phần làm đầy đủ của $\mathbb{Q}$, ký hiệu $\mathbb{Q}_v$.

```mermaid
flowchart TD
  Q["số hữu tỉ Q"] --> R["chỗ ∞: làm đầy đủ R"]
  Q --> Q2["chỗ 2: làm đầy đủ Q_2"]
  Q --> Q3["chỗ 3: làm đầy đủ Q_3"]
  Q --> Q5["chỗ 5: làm đầy đủ Q_5"]
```

Với từ vựng này, [công thức tích](#absvalue) được phát biểu: với $x\in\mathbb{Q}$ khác không, dùng các đại diện chuẩn hóa $|\cdot|_\infty$ và $|\cdot|_p$, tích của $|x|_v$ trên mọi chỗ $v$ bằng $1$. Công thức tích chọn ra chính các chuẩn hóa này: thay $|\cdot|_3$ bằng $|\cdot|_3^{\,2}$ sẽ phá vỡ nó, như $x=3$ cho thấy ($3\cdot\tfrac19\neq1$). Bài [places](#places) ở chặng 9 mở rộng khái niệm chỗ cho trường số.

:::check
Nếu $|\cdot|$ tương đương với $|\cdot|_5$ và $|5|=\tfrac1{25}$, số mũ $s$ với $|x|=|x|_5^{\,s}$ là bao nhiêu?
So sánh $|5|$ với $|5|_5=\tfrac15$.
$\tfrac1{25}=(\tfrac15)^s$ cho $s=2$.
2

:::exercise
Cho $|\cdot|$ là một giá trị tuyệt đối phi Archimedes trên $\mathbb{Q}$ với $|2|=\tfrac12$. Tìm $|12|$, $|7|$ và $|\tfrac3{8}|$.
Tìm số nguyên tố $p$ từ Bước 3 và số mũ $s$ từ Bước 4.
$|2|<1$ đặt $2$ vào $I$, và $2$ là phần tử dương nhỏ nhất của $I$ vì $1\notin I$, nên $I=2\mathbb{Z}$ và $|\cdot|=|\cdot|_2^{\,s}$ với $2^{-s}=\tfrac12$, nên $s=1$. Khi đó $|12|=\tfrac14$, $|7|=1$, $|\tfrac38|=8$.

:::exercise
Chứng minh rằng không có giá trị tuyệt đối nào trên $\mathbb{Q}$ thỏa mãn đồng thời $|2|<1$ và $|3|<1$.
Dùng tiêu chuẩn số nguyên và Bước 2.
Nếu $|2|<1$ thì $|\cdot|$ là phi Archimedes theo tiêu chuẩn số nguyên, vì một giá trị Archimedes tương đương với $|\cdot|_\infty^{\,s}$ và có $|2|=2^s>1$. Khi đó $I$ chứa $2$ và $3$, do đó chứa $3-2=1$, mâu thuẫn với $|1|=1$.

### Tóm tắt

- Các giá trị tuyệt đối $|\cdot|_1,|\cdot|_2$ là tương đương nếu $|\cdot|_2=|\cdot|_1^{\,s}$ với một $s>0$ nào đó; các giá trị tuyệt đối tương đương có cùng các dãy hội tụ.
- Một giá trị tuyệt đối trên $\mathbb{Q}$ là phi Archimedes khi và chỉ khi $|n|\le1$ với mọi số nguyên $n$.
- Ostrowski: mọi giá trị tuyệt đối không tầm thường trên $\mathbb{Q}$ tương đương với $|\cdot|_\infty$ hoặc với đúng một $|\cdot|_p$.
- Trong trường hợp phi Archimedes, $\{n:|n|<1\}$ là một iđêan nguyên tố $p\mathbb{Z}$, và $|\cdot|=|\cdot|_p^{\,s}$ với $|p|=p^{-s}$.
- Một chỗ của $\mathbb{Q}$ là một lớp tương đương: $\infty,2,3,5,\dots$; mỗi chỗ có một phần làm đầy đủ $\mathbb{R}$ hoặc $\mathbb{Q}_p$.

Bài tiếp theo làm việc trên các phần làm đầy đủ $\mathbb{Z}_p$ và hỏi khi nào một ma trận với các phần tử là số nguyên $p$-adic là khả nghịch.

## Ma trận trên $\mathbb{Z}_p$ và tính chia hết của định thức | padicmatrix | Matrices over $\mathbb{Z}_p$ and divisibility of determinants | Established

Bài này quay lại với ma trận, giờ với các phần tử trong $\mathbb{Z}$ hoặc trong các số nguyên $p$-adic $\mathbb{Z}_p$ từ [qp](#qp). Bài chứng minh rằng một ma trận trên $\mathbb{Z}_p$ khả nghịch khi và chỉ khi định thức của nó khả nghịch, khi và chỉ khi rút gọn modulo $p$ của nó khả nghịch. Sau đó bài dùng dạng chuẩn Smith để đo, theo từng số nguyên tố, một ma trận nguyên cách xa tính khả nghịch bao nhiêu. Định thức và định thức con lấy từ [Định thức và định thức con](#minors).

### Ma trận trên $\mathbb{Z}_p$ và rút gọn modulo $p$

:::definition Ma trận trên một vành
Với một vành giao hoán $R$ (chẳng hạn $\mathbb{Z}$, $\mathbb{Z}_p$, $\mathbb{Q}_p$ hoặc $\mathbb{F}_p=\mathbb{Z}/p\mathbb{Z}$), $M_n(R)$ là tập các ma trận $n\times n$ với phần tử trong $R$. Một ma trận $A\in M_n(R)$ là **khả nghịch trên $R$** nếu tồn tại $B\in M_n(R)$ với $AB=BA=I_n$.

Chữ "trên" là quan trọng. Ma trận $[2]$ khả nghịch trên $\mathbb{Q}$, với nghịch đảo $[\tfrac12]$, nhưng không khả nghịch trên $\mathbb{Z}$, như trong [Số học là gì?](#arithmetic).

:::definition Rút gọn modulo p
Với $A\in M_n(\mathbb{Z}_p)$, **rút gọn** $\bar A\in M_n(\mathbb{F}_p)$ thay mỗi phần tử bằng chữ số $p$-adic cuối của nó, tức là thặng dư của nó modulo $p$.

:::note Ký hiệu
- Một **hoán vị** $\sigma$ của $\{1,\dots,n\}$ là một cách sắp xếp lại, và $\sigma(i)$ là số ở chỗ thứ $i$. **Dấu** của nó, $\operatorname{sgn}(\sigma)$, bằng $1$ nếu cần một số chẵn lần đổi chỗ để tạo ra nó và bằng $-1$ nếu cần một số lẻ lần.
- $\overline a$ là thặng dư của số $a$ modulo $p$, giống như $\bar A$ đối với ma trận.

Định thức là một đa thức hệ số nguyên theo các phần tử. Với ma trận $2\times2$ nó là $ad-bc$; với $n\times n$ nó là [công thức hoán vị](#determinants), còn gọi là tổng Leibniz, $\sum_\sigma\operatorname{sgn}(\sigma)a_{1\sigma(1)}\cdots a_{n\sigma(n)}$ trên các hoán vị $\sigma$. Rút gọn modulo $p$ tương thích với tổng và tích, nên

$$\det(\bar A)=\overline{\det A}\quad\text{in }\mathbb{F}_p.$$

:::example Rút gọn một ma trận 2×2
Cho

$$A=\begin{bmatrix}1&2\\3&4\end{bmatrix},\qquad\det A=1\cdot4-2\cdot3=-2.$$

Modulo $3$: $\bar A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$ và $\det\bar A=1$. Cũng vậy $-2\equiv1\pmod3$. Modulo $2$: $\bar A=\begin{bmatrix}1&0\\1&0\end{bmatrix}$ và $\det\bar A=0$. Cũng vậy $-2\equiv0\pmod2$.

### Khi nào một ma trận trên $\mathbb{Z}_p$ khả nghịch?

Với ma trận $2\times2$, **ma trận phụ hợp** (adjugate) là

$$\operatorname{adj}\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}d&-b\\-c&a\end{bmatrix},\qquad A\cdot\operatorname{adj}A=\operatorname{adj}A\cdot A=(\det A)I_2.$$

Với ma trận $n\times n$, ma trận phụ hợp có phần tử $(i,j)$ là định thức con cấp $(n-1)\times(n-1)$ có dấu $(-1)^{i+j}\det A_{(j,i)}$, trong đó $A_{(j,i)}$ là ma trận bỏ hàng $j$ và cột $i$. Đẳng thức $A\operatorname{adj}A=\operatorname{adj}A\,A=(\det A)I_n$ đúng trên mọi vành giao hoán; ta dùng nó không chứng minh. Các phần tử của $\operatorname{adj}A$ là đa thức hệ số nguyên theo các phần tử của $A$, nên $\operatorname{adj}A\in M_n(\mathbb{Z}_p)$ mỗi khi $A\in M_n(\mathbb{Z}_p)$.

:::theorem Tính khả nghịch trên Z_p
Với $A\in M_n(\mathbb{Z}_p)$, các điều sau tương đương: (1) $A$ khả nghịch trên $\mathbb{Z}_p$; (2) $\det A$ là phần tử khả nghịch của $\mathbb{Z}_p$, tức là $|\det A|_p=1$; (3) $\bar A$ khả nghịch trên $\mathbb{F}_p$.

:::proof
(1)⇒(2): $AB=I_n$ cho $\det A\cdot\det B=1$ với $\det B\in\mathbb{Z}_p$, nên $\det A$ khả nghịch.
(2)⇒(1): $B=(\det A)^{-1}\operatorname{adj}A$ có các phần tử trong $\mathbb{Z}_p$ và $AB=BA=I_n$.
(2)⇔(3): theo [qp](#qp), $\det A$ khả nghịch khi và chỉ khi chữ số cuối của nó khác không, tức là $\overline{\det A}\neq0$. Vì $\det\bar A=\overline{\det A}$ và $\mathbb{F}_p$ là một trường, điều này đúng khi và chỉ khi $\bar A$ khả nghịch trên $\mathbb{F}_p$.

:::example Cùng một ma trận tại hai số nguyên tố
Với $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$, nghịch đảo trên $\mathbb{Q}$ là

$$A^{-1}=\frac{1}{-2}\begin{bmatrix}4&-2\\-3&1\end{bmatrix}=\begin{bmatrix}-2&1\\ \tfrac32&-\tfrac12\end{bmatrix}.$$

Tại $p=3$: $|-2|_3=1$, và các phần tử $\tfrac32$, $-\tfrac12$ có mẫu số $2$, là phần tử khả nghịch trong $\mathbb{Z}_3$. Vậy $A$ khả nghịch trên $\mathbb{Z}_3$. Tại $p=2$: $|-2|_2=\tfrac12<1$, và $|\tfrac32|_2=2>1$, nên $A^{-1}\notin M_2(\mathbb{Z}_2)$. Cả hai đều khớp với các phép rút gọn đã tính ở trên.

Trên chính $\mathbb{Z}$, cùng chứng minh đó cho thấy: $A\in M_n(\mathbb{Z})$ khả nghịch trên $\mathbb{Z}$ khi và chỉ khi $\det A=\pm1$, các phần tử khả nghịch của $\mathbb{Z}$. Một ma trận nguyên khả nghịch trên $\mathbb{Z}_p$ khi và chỉ khi $p\nmid\det A$, nên nó khả nghịch trên mọi $\mathbb{Z}_p$ khi và chỉ khi $\det A=\pm1$.

### Độ lớn 2-adic của một định thức

Với $A\in M_n(\mathbb{Z})$ có $\det A\neq0$, số $v_2(\det A)$ đếm số thừa số $2$ trong định thức. Nó bằng $0$ khi và chỉ khi $A$ khả nghịch trên $\mathbb{Z}_2$.

:::theorem Ma trận đồng dư với ma trận đơn vị modulo 2
Nếu $A\in M_n(\mathbb{Z})$ và mọi phần tử của $A-I_n$ đều chẵn thì $\det A$ lẻ. Đặc biệt $\det A\neq0$, nên $A$ có hạng đầy đủ trên $\mathbb{Q}$, và $A$ khả nghịch trên $\mathbb{Z}_2$.

:::proof
Ở đây $\bar A=I_n$ trong $M_n(\mathbb{F}_2)$, nên $\overline{\det A}=\det\bar A=\det I_n=1$. Vậy $\det A\equiv1\pmod2$, nên nó lẻ và đặc biệt khác không. Áp dụng định lý về tính khả nghịch với $p=2$.

:::example Hai ma trận đồng dư với I modulo 2
Cả hai ma trận dưới đây có các phần tử đường chéo lẻ và các phần tử ngoài đường chéo chẵn.

$$\det\begin{bmatrix}3&2\\4&5\end{bmatrix}=15-8=7,\qquad\det\begin{bmatrix}1&2\\2&1\end{bmatrix}=1-4=-3.$$

Cả hai định thức đều lẻ. Ma trận thứ hai khả nghịch trên $\mathbb{Z}_2$ nhưng không khả nghịch trên $\mathbb{Z}$, vì $-3\neq\pm1$; nghịch đảo của nó $\tfrac1{-3}\begin{bmatrix}1&-2\\-2&1\end{bmatrix}$ có mẫu số $3$, là các phần tử khả nghịch trong $\mathbb{Z}_2$.

Đây là lập luận đã dùng trong [Bước 2 của chứng minh sơ cấp](#lower): một ma trận bằng ma trận đơn vị modulo $2$ có định thức lẻ, do đó khác không.

### Dạng chuẩn Smith

:::theorem Dạng chuẩn Smith
Với mọi $A\in M_n(\mathbb{Z})$ tồn tại $U,V\in M_n(\mathbb{Z})$ với $\det U,\det V=\pm1$ sao cho $UAV=\operatorname{diag}(d_1,\dots,d_n)$ với các số nguyên $d_i\ge0$ và $d_1\mid d_2\mid\dots\mid d_n$. Các $d_i$, gọi là **nhân tử bất biến** (invariant factors), được xác định duy nhất bởi $A$. Với mỗi $k$, $d_1d_2\cdots d_k$ bằng ƯCLN của mọi định thức con cấp $k\times k$ của $A$.

Ta phát biểu điều này không chứng minh; xem bất kỳ sách nào về môđun trên miền iđêan chính, chẳng hạn D. S. Dummit và R. M. Foote, *Abstract Algebra*, Chương 12. Nhân với $U$ và $V$ tương ứng với các phép biến đổi hàng và cột nguyên: đổi chỗ hai hàng, cộng một bội nguyên của một hàng vào hàng khác, nhân một hàng với $-1$, và tương tự cho cột.

:::example Dạng chuẩn Smith của một ma trận 2×2
Cho $A=\begin{bmatrix}2&4\\6&8\end{bmatrix}$, với $\det A=16-24=-8$.

$$\begin{bmatrix}2&4\\6&8\end{bmatrix}\xrightarrow{R_2-3R_1}\begin{bmatrix}2&4\\0&-4\end{bmatrix}\xrightarrow{C_2-2C_1}\begin{bmatrix}2&0\\0&-4\end{bmatrix}\xrightarrow{-R_2}\begin{bmatrix}2&0\\0&4\end{bmatrix}.$$

Vậy $d_1=2$, $d_2=4$, và $2\mid4$. Kiểm tra bằng định thức con: ƯCLN của các phần tử $2,4,6,8$ là $2=d_1$, và định thức con $2\times2$ duy nhất là $-8$, nên $d_1d_2=8$.

Vì $U$ và $V$ khả nghịch trên mọi $\mathbb{Z}_p$, các nhân tử bất biến cho cấu trúc của $A$ tại mỗi số nguyên tố. Trong $\mathbb{Z}_p$ viết $d_i=p^{a_i}u_i$ với $u_i$ khả nghịch; các phần tử khả nghịch có thể được hấp thụ vào $U$. Khi đó:

- $v_p(\det A)=a_1+a_2+\dots+a_n$;
- hạng của $\bar A$ trên $\mathbb{F}_p$ bằng số chỉ số $i$ có $a_i=0$;
- $A$ khả nghịch trên $\mathbb{Z}_p$ khi và chỉ khi mọi $a_i=0$.

| ma trận | nhân tử bất biến | $v_2$ của $d_i$ | $v_3$ của $d_i$ | hạng mod 2 | hạng mod 3 |
|---|---|---|---|---|---|
| $\begin{bmatrix}2&4\\6&8\end{bmatrix}$ | $2,4$ | $1,2$ | $0,0$ | $0$ | $2$ |
| $\begin{bmatrix}1&2\\3&4\end{bmatrix}$ | $1,2$ | $0,1$ | $0,0$ | $1$ | $2$ |

Danh sách $(a_1,\dots,a_n)$ mịn hơn $v_p(\det A)$. Các ma trận $\operatorname{diag}(1,4)$ và $\operatorname{diag}(2,2)$ đều có định thức $4$, nhưng tại $p=2$ ma trận thứ nhất có số mũ $(0,2)$ và hạng $1$ modulo $2$, trong khi ma trận thứ hai có $(1,1)$ và hạng $0$ modulo $2$. Các số mũ ghi lại mức độ suy biến của ma trận "tại $p$".

```python
from math import gcd

def snf_2x2(a, b, c, d):
    # nhân tử bất biến (d1, d2) của [[a, b], [c, d]], dùng công thức định thức con
    d1 = gcd(gcd(a, b), gcd(c, d))
    det = abs(a * d - b * c)
    return (d1, det // d1) if d1 else (0, 0)

print(snf_2x2(2, 4, 6, 8))   # (2, 4)
print(snf_2x2(1, 2, 3, 4))   # (1, 2)
print(snf_2x2(4, 6, 2, 8))   # (2, 10)
```

:::check
$v_2$ của định thức của $\begin{bmatrix}6&2\\2&4\end{bmatrix}$ bằng bao nhiêu?
Tính $ad-bc$ và tách các lũy thừa của 2.
$\det=24-4=20=2^2\cdot5$, nên $v_2=2$.
2

:::exercise
Tìm dạng chuẩn Smith của $\begin{bmatrix}4&6\\2&8\end{bmatrix}$ bằng các phép biến đổi hàng và cột, và cho các số mũ $a_i$ tại $p=2$ và tại $p=5$.
Đổi chỗ hai hàng trước để phần tử $2$ nằm ở góc trên bên trái.
Đổi chỗ hai hàng: $\begin{bmatrix}2&8\\4&6\end{bmatrix}$. $R_2-2R_1$: $\begin{bmatrix}2&8\\0&-10\end{bmatrix}$. $C_2-4C_1$: $\begin{bmatrix}2&0\\0&-10\end{bmatrix}$. $-R_2$: $\operatorname{diag}(2,10)$. Kiểm tra: ƯCLN của các phần tử là $2$ và $\lvert\det\rvert=\lvert32-12\rvert=20=2\cdot10$. Tại $p=2$ các số mũ là $(1,1)$; tại $p=5$ chúng là $(0,1)$, nên rút gọn modulo $5$ có hạng $1$.

:::exercise
Cho $A\in M_n(\mathbb{Z})$ với mọi phần tử của $A-I_n$ chia hết cho $4$. Chứng minh rằng $\det A\equiv1\pmod4$ và $v_2(\det A)=0$.
Rút gọn modulo 4 và dùng việc định thức là một đa thức nguyên theo các phần tử.
Rút gọn modulo $4$ tương thích với tổng và tích, và $A\equiv I_n$ theo từng phần tử modulo $4$, nên $\det A\equiv\det I_n=1\pmod4$. Khi đó $\det A$ lẻ, nên $v_2(\det A)=0$ và $A$ khả nghịch trên $\mathbb{Z}_2$.

### Tóm tắt

- Rút gọn modulo $p$ giao hoán với định thức: $\det\bar A=\overline{\det A}$.
- $A\in M_n(\mathbb{Z}_p)$ khả nghịch trên $\mathbb{Z}_p$ khi và chỉ khi $|\det A|_p=1$ khi và chỉ khi $\bar A$ khả nghịch trên $\mathbb{F}_p$; nghịch đảo là $(\det A)^{-1}\operatorname{adj}A$.
- Một ma trận đồng dư với $I_n$ modulo $2$ có định thức lẻ, do đó có hạng đầy đủ.
- Dạng chuẩn Smith $UAV=\operatorname{diag}(d_1,\dots,d_n)$ với $d_1\mid\dots\mid d_n$; các số mũ $v_p(d_i)$ đo mức độ suy biến của $A$ tại $p$ và có tổng bằng $v_p(\det A)$.

Giai đoạn 9 bắt đầu với các phương trình trên $\mathbb{Z}$ và $\mathbb{Q}$, và dùng rút gọn modulo $p$ cùng tính giải được $p$-adic từ giai đoạn này làm các phép kiểm tra địa phương.
