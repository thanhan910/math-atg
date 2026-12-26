# 12. Hình học lồi | Từ hình chiếu và lát cắt đến trọng số chu vi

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
