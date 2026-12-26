# 11. Hình học lồi | Từ hình chiếu và lát cắt đến trọng số chu vi

## Hàm tựa và độ rộng | support | Support functions and width | Established

Trong [thí nghiệm tam giác](#geometry), đoạn màu xanh đo hình chiếu. Nếu chỉ biết tọa độ của một nghìn vị trí, ta có cần sắp thứ tự các đỉnh trên biên để tìm đoạn đó không?

:::definition Hàm tựa
Với tập hữu hạn khác rỗng $S$ và bao lồi $K$ của nó, hàm tựa theo hướng $u$ là
$$h_K(u)=\max_{x\in K} u\cdot x.$$
Với vectơ đơn vị $u$, độ rộng là $w_K(u)=h_K(u)+h_K(-u)$. Số hạng thứ hai có tác dụng trừ đi hình chiếu nhỏ nhất.

### Chỉ cần hai giá trị cực trị

:::proof
Mỗi $x\in K$ là tổ hợp lồi $\sum_i a_i x_i$ của các vị trí với $a_i\ge0$ và $\sum_i a_i=1$. Hình chiếu của nó là trung bình có trọng số của các hình chiếu. Nó không vượt quá giá trị lớn nhất mà một vị trí đạt được. Áp dụng cho $-u$ ta tìm được giá trị nhỏ nhất.

Với hình chữ nhật có các đỉnh $(0,0),(a,0),(0,b),(a,b)$ và $u=(\cos\theta,\sin\theta)$, hai tọa độ thay đổi độc lập. Do đó

$$w_K(u)=a|\cos\theta|+b|\sin\theta|.$$

```lab
width
```

:::theorem Độ rộng trung bình trong mặt phẳng
Với đa giác lồi có chu vi $P$, độ rộng trung bình theo các hướng bằng $P/\pi$. Nhân với $\pi/2$ để chuẩn hóa đoạn đơn vị về một, ta được $\Delta(K)=P/2$.

:::proof
Hai đường trên biên nối các điểm có hình chiếu cực trị đều phủ khoảng chiếu một cách đơn điệu. Tổng độ dài các cạnh sau khi chiếu bằng hai lần độ rộng. Mỗi cạnh dài $\ell$ đóng góp trung bình $\ell\int_0^\pi|\cos t|\,dt/\pi=2\ell/\pi$. Cộng trên các cạnh rồi chia hai.

:::check
Độ rộng trung bình chuẩn hóa của hình chữ nhật $3$ nhân $4$ bằng bao nhiêu?
Dùng chu vi.
Chu vi bằng $14$, cho kết quả $7$. Đường chéo dài $5$.
7

:::exercise
Tịnh tiến mọi vị trí theo $v$. Khi đó $h_K(u)$ và $w_K(u)$ thay đổi ra sao?
Khai triển $u\cdot(x+v)$.
Hàm tựa tăng thêm $u\cdot v$. Hướng đối diện tăng thêm $-u\cdot v$ nên độ rộng không đổi.

## Hình chiếu Gauss và tích phân theo lát cắt | gaussian | Gaussian projections and the integral over cuts | Established

Một chỉ số chung đóng góp vào [hạng trải phẳng](#onecut) đúng khi lát cắt phân tách các vị trí của nó. Phần nào của trục số phân tách được chúng?

### Ngưỡng di chuyển trên đường thẳng

Cố định vectơ $g$. Chiếu $x$ thành $g\cdot x$ rồi cắt tại $t$, đặt các giá trị nhỏ hơn $t$ bên trái. Một chỉ số trên $I$ đi qua lát cắt trong một khoảng có độ dài

$$W_g(I)=\max_{x\in I}g\cdot x-\min_{x\in I}g\cdot x.$$

:::note Ký hiệu
$\int_{\mathbb R}f(t)\,dt$ là tích phân trên toàn bộ đường thẳng thực, cũng viết là $\int_{-\infty}^{\infty}f(t)\,dt$.

Với tích $Y$ gồm các chỉ số độc lập, gọi $r(t)$ là hạng trải phẳng, quy ước hạng bằng một ngoài khoảng chiếu. Các kích thước đi qua lát cắt nhân với nhau. Logarit cộng lại nên lấy tích phân cho ta

$$\int_{\mathbb R}\log_2 r(t)\,dt=\sum_j W_g(I_j)\log_2 d_j.$$

:::example Các khoảng chồng nhau
Tại các tọa độ $0,2,5$, chia sẻ một chỉ số nhị phân ở cả ba và một chỉ số bốn giá trị ở hai vị trí cuối. Logarit hạng bằng $1$ trên khoảng dài $2$ và $3$ trên khoảng dài $3$. Tích phân bằng $2+9=11$, cũng bằng $5+2\cdot3$.

### Hướng Gauss trong $\mathbb R^k$

Chọn các tọa độ của $g$ độc lập, phân phối chuẩn tắc với kỳ vọng không và phương sai một. Dùng $\mathbb E$ chỉ kỳ vọng. Tính đối xứng quay cho $g\cdot v$ cùng phân phối với $\Vert v\Vert Z$ khi $Z$ có phân phối chuẩn tắc. Từ mật độ chuẩn ta có

$$\mathbb E|Z|=\frac{2}{\sqrt{2\pi}}\int_0^\infty z e^{-z^2/2}\,dz=\sqrt{2/\pi}.$$

Do đó $\sqrt{\pi/2}\,\mathbb E W_g(I)$ bằng khoảng cách với hai vị trí. Theo chứng minh bằng cạnh chiếu trong [hàm tựa](#support), nó bằng nửa chu vi trong mặt phẳng. Trong không gian nhiều chiều hơn, kỳ vọng này vẫn có nghĩa. Lập luận trên biên đa giác không tính diện tích mặt của đa diện.

:::check
Chỉ số cỡ $8$ chiếu lên khoảng dài $4$. Nó đóng góp bao nhiêu trước khi lấy trung bình Gauss?
Nhân độ dài với số bit.
$4\log_2 8=12$.
12

:::exercise
Vì sao lấy tích phân chưa đủ để chứng minh ngay cận phẳng cho tổng?
So sánh cực đại của các tích phân với tích phân của cực đại.
Số hạng lớn nhất có thể phụ thuộc vào $t$. Hai hàm bằng một trên hai khoảng đơn vị rời nhau tương ứng và bằng không bên ngoài cho cực đại của tích phân bằng $1$ nhưng tích phân của cực đại bằng $2$. Đây là trở ngại trong [lát cắt](#cuts).

## Chi phí dây nối chính xác trên đường thẳng | line-cost | Exact wire cost on a line | Elementary proof

Ba vị trí nằm ở $0,2,5$. Cả ba cần một bit chung, còn hai đầu cần thêm một chỉ số riêng có bốn giá trị. Nhờ vị trí ở giữa, liệu ta có thể giảm chi phí so với việc truyền từng chỉ số riêng rẽ?

### Cận dưới từ các khoảng cách liên tiếp

Xét các vị trí phân biệt $x_1<\cdots<x_s$ trên một đường thẳng. Ta dùng một tích các dây nối rồi áp dụng [ánh xạ tuyến tính cục bộ](#wires), không cho phép sai số. Với khoảng ngay sau $x_j$, gọi $r_j$ là [hạng của ma trận trải phẳng tensor đích](#onecut) và $b_j$ là tổng logarit cơ số hai của kích thước các dây đi qua khoảng đó.

Mỗi dây cỡ $d$ đi qua lát cắt đóng góp thừa số $d$ vào hạng. Dây nằm trọn một phía đóng góp hạng một. Ánh xạ cục bộ không làm tăng hạng nên $\log_2 r_j\le b_j$. Mỗi dây phải trả phí cho từng khoảng mà nó đi qua. Vì vậy tổng sau tính đúng chiều dài của mỗi dây.

$$C=\sum_{j=1}^{s-1}(x_{j+1}-x_j)b_j\ge\sum_{j=1}^{s-1}(x_{j+1}-x_j)\log_2 r_j.$$

:::theorem Mạng đơn tối ưu trên đường thẳng
Với tích các chỉ số chung độc lập, chi phí chính xác nhỏ nhất là $\sum_I(\max I-\min I)\log_2 d_I$, trong đó các chỉ số trùng tập vị trí vẫn được tính riêng. Ở đây $I$ liệt kê các tọa độ tham gia và $d_I$ là kích thước của chỉ số.

:::proof
Mỗi chỉ số đóng góp vào $\log_2 r_j$ đúng một lần tại mỗi khoảng giữa hai đầu mút của nó. Cộng theo khoảng cho cận dưới đã nêu. Để đạt cận, chỉ sắp thứ tự các vị trí mang chỉ số ấy và nối hai vị trí tham gia liên tiếp bằng dây cỡ $d_I$. Tại mỗi vị trí tham gia ở bên trong, gửi $e_a\otimes e_b$ tới $e_a$ nếu $a=b$, còn lại gửi về không. Hai đầu giữ nguyên chỉ số. Mỗi giá trị chung còn đúng một cách gán giá trị cho các dây. Nếu chỉ có một vị trí, tạo tổng các vectơ cơ sở ngay tại đó. Lấy tích các cách dựng này.

### Trở lại ba vị trí ban đầu

Cả hai lát cắt đều thấy $2\cdot4=8$ lựa chọn. Chi phí là $2\cdot3+3\cdot3=15$. Dùng hai dây nhị phân dọc theo chuỗi cho bit chung và một dây bốn giá trị nối thẳng hai đầu. Vị trí ở giữa không cần biết chỉ số thứ hai.

:::check
Dời vị trí ở giữa từ $2$ đến $4$. Chi phí tối ưu mới là bao nhiêu?
Đầu mút nào thay đổi?
Cả hai khoảng trải dài vẫn bằng $5$ nên chi phí vẫn là $15$.
15

:::exercise
Trong ví dụ ban đầu, chuyển chỉ số bốn giá trị sang hai vị trí đầu. Tính các hạng và dựng các dây tối ưu.
Khoảng thứ hai giờ chỉ mang một bit.
Các hạng là $8,2$. Gộp bit với chỉ số thứ hai trên dây đầu cỡ $8$. Tại vị trí giữa, đối chiếu bit với dây cuối cỡ $2$ rồi xuất cả hai chỉ số cục bộ. Chi phí là $2\cdot3+3\cdot1=9$.

## Khi mọi số hạng dùng chung một cấu hình dây | shared-layout | When one wire layout serves every summand | Elementary proof

Khi xét tổng, [tích phân theo lát cắt](#gaussian) gặp một trở ngại. Số hạng tốn kém nhất trên một lát cắt có thể thay đổi theo lát cắt. Ta sẽ khắc phục điều này bằng một giả thiết cụ thể, đồng thời giữ cả sai số số học và sai số thực.

### Cận hữu hạn với hai sai số

Dùng [mô hình phẳng](#planar) trên tập vị trí cố định $S$. Với $n$ bản sao, giả sử cả $m$ số hạng có cùng các đầu dây và kích thước dây, nhưng các ánh xạ cục bộ có thể khác nhau. Gọi $C$ là chi phí cấu hình đó và $\Delta(S)$ là nửa chu vi bao lồi của mọi vị trí. Ký hiệu $w(Y)$ là trọng số của một bản sao tensor đích. Với các tham số trong [định lý cho một lát cắt](#onecut), giả sử hệ số sau dương.

$$a=(1-\epsilon^2)\frac{q-\log_2(1+\epsilon/\sqrt{1-\epsilon^2})}{q+b}.$$

:::theorem Cận cho cấu hình chung
$$C\ge n w(Y)-\Delta(S)\log_2(m/a).$$

:::note Ký hiệu
Trong chứng minh, $Z_{\mathrm{cut}}$ là ma trận trải phẳng của $Z$ theo lát cắt đã chọn, trong đó $Z$ là cả tổng gồm $m$ số hạng.

:::proof
Chọn một hướng và một ngưỡng chia các vị trí thành hai nhóm khác rỗng. Gọi $r$ là hạng của một bản sao tensor đích trên lát cắt này và $B$ là số bit của các dây đi qua lát cắt trong cấu hình. Cận dưới áp dụng cho cả tổng. Tính dưới cộng cho bất đẳng thức còn lại.

$$a r^n\le\operatorname{rank} Z_{\mathrm{cut}}\le m 2^B,\qquad B\ge n\log_2 r-\log_2(m/a).$$

Lấy tích phân theo các ngưỡng giữa hai hình chiếu cực trị của $S$. Khoản hụt cố định được tính trên đoạn dài $w_S(u)$, tức độ rộng theo hướng $u$. Lấy trung bình đều theo hướng rồi nhân với $\pi/2$. Theo [độ rộng trung bình trong mặt phẳng](#support), mỗi dây đóng góp chi phí của nó ở vế trái, mỗi chỉ số đích đóng góp trọng số cho mỗi bản sao ở vế phải, còn độ dài đoạn trở thành $\Delta(S)$. Ta thu được cận cần chứng minh.

### Điều gì thay đổi theo số bản sao?

Cấu hình có thể thay đổi theo $n$. Nếu $\epsilon\to0$, $b/q\to0$ và $q\ge1$ thì $a\to1$. Khi $\log_2 m=o(n)$, khoản hụt chia cho $n$ tiến về không. Nếu các cấu hình thay đổi ngay trong cùng một tổng, chứng minh này cho cận đối với tích phân của ngân sách lớn nhất qua từng lát cắt. Tích phân ấy có thể vượt chi phí của mọi số hạng riêng lẻ như trong [trở ngại về lát cắt](#cuts). Khẳng định tổng quát của bản thảo cần một lập luận khác.

:::check
Với một bit chung trên tam giác đều cạnh một, lấy $n=10,m=4,a=1$. Cận dưới bằng bao nhiêu?
Cả hai hệ số hình học đều bằng $3/2$.
Chi phí ít nhất là $(3/2)(10-2)=12$.
12

:::exercise
Giả sử mỗi số hạng dùng một tập con của cùng một bộ dây có chi phí $C_*$. Ta kết luận được gì?
Chặn số bit qua lát cắt bằng số bit của cả bộ.
Cận dưới trên vẫn đúng cho $C_*$. Có thể không số hạng nào dùng hết bộ dây. Hai dây rời nhau dài một đơn vị, mỗi dây mang một bit, có tổng chi phí bằng hai trong khi từng dây chỉ tốn một.
