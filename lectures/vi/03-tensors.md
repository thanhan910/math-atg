# 3. Tensor | Mảng có ba chỉ số trở lên và tích tensor

## Từ hai chỉ số đến ba chỉ số | arrays | From two indices to three | Established

Một ma trận gán một số cho mỗi cặp chỉ số. Một mảng cấp ba gán một số cho mỗi bộ ba chỉ số. Cố định một chỉ số ta được một ma trận gọi là một **lát** (slice).

### Đếm số phần tử trước khi làm đại số

Một mảng có kích thước $2\times3\times7$ chứa 42 phần tử. **Cấp** của nó là ba vì mỗi địa chỉ có ba ô. Kích thước của các ô có thể khác nhau. Cấp và hạng ma trận trả lời những câu hỏi khác nhau. Một mảng cấp hai có thể có hạng một, hai hoặc lớn hơn.

Trong ví dụ tiếp theo, mỗi địa chỉ dùng các nhãn 0, 1 và 2. Định nghĩa $D_{ijk}$ bằng một khi cả ba nhãn trùng nhau và bằng không trong trường hợp ngược lại. Di chuyển chỉ số thứ ba. Hãy so sánh ba lát trong đầu.

```lab
slices
```

### Nhìn thấy một quy tắc bên trong mảng

:::definition Vị trí
Một **vị trí** (site) là một ô chỉ số của mảng. Mảng bậc ba có ba vị trí, thường được đặt tên $A,B,C$ hoặc đánh số $1,2,3$. Ở các chặng sau, mỗi vị trí còn là một điểm trong mặt phẳng.

Cho mỗi vị trí một danh sách số $x_i,y_j,z_k$. Nhân một lựa chọn từ mỗi danh sách, lấy tích đó nhân với phần tử tương ứng làm trọng số rồi cộng mọi số hạng. Với mảng bằng nhau của ta, chỉ có ba tích còn lại.

$$\sum_{i,j,k} D_{ijk}x_i y_j z_k=x_0y_0z_0+x_1y_1z_1+x_2y_2z_2.$$

Cố định hai danh sách. Đầu ra lúc này phụ thuộc tuyến tính vào danh sách còn lại. Tính chất này ở mỗi ô được gọi là **tính đa tuyến tính**. Khi cả ba danh sách đều bằng $(1,2,3)$, kết quả là $1+8+27=36$.

### Chỗ từ tensor xuất hiện

Mảng là tọa độ. Để nói về một tensor mà không phụ thuộc tọa độ, ta còn phải chỉ rõ các không gian vectơ và cách các phép đổi cơ sở tác động. Một mảng hệ số có thể biểu diễn một tensor trong một tích các không gian vectơ. Ghép nó với một quy tắc đo tuyến tính từ mỗi không gian cho ta phép tính đa tuyến tính ở trên. Bài tiếp theo xây dựng tích này.

:::check
Tensor bằng nhau được hiển thị có tổng cộng bao nhiêu phần tử bằng không trên mọi lát?
Đếm số địa chỉ, rồi trừ đi số địa chỉ có ba nhãn bằng nhau.
Có $3^3=27$ địa chỉ, trong đó ba địa chỉ cho giá trị một. 24 phần tử còn lại bằng không.
24

:::exercise
Thay ba danh sách bằng nhau bởi $(1,0,0)$, $(2,3,4)$ và $(5,6,7)$. Số hạng nào còn lại?
Danh sách thứ nhất chỉ chọn một chỉ số.
Chỉ có chỉ số không đóng góp. Tích của nó là $1\cdot2\cdot5=10$. Mẹo chọn lọc này sẽ giúp ta đọc các phần tử của những tensor phức tạp hơn.

## Tích tensor | tensor | The tensor product | Established

Làm sao lưu trữ mọi tích từng cặp tọa độ mà không nhầm lẫn mỗi tọa độ đến từ đầu vào nào? Hãy giữ một địa chỉ riêng cho mỗi cặp vectơ cơ sở.

### Trước hết, tích ngoài

Cho $u=(1,2)$ và $v=(3,4,5)$. Trong các cơ sở đã chọn, tensor đơn $u\otimes v$ có phần tử $u_i v_j$. Ma trận của nó là tích ngoài $uv^T$.

$$u\otimes v=\begin{bmatrix}3&4&5\\6&8&10\end{bmatrix}.$$

Mỗi cột là một bội vô hướng của $u$. Nếu cả hai vectơ đều khác không, ma trận thu được có hạng một. Nếu một trong hai bằng không, mọi phần tử đều bằng không.

### Xây dựng không gian

Cho các cơ sở $e_i$ của $U$ và $f_j$ của $V$, lập một không gian vectơ mới với một ký hiệu cơ sở $e_i\otimes f_j$ cho mỗi cặp. Với các vectơ bất kỳ, dùng

$$u\otimes v=\sum_{i,j}u_i v_j(e_i\otimes f_j).$$

Số chiều của nó là tích của hai số chiều. Việc phân phối phép cộng hoặc chuyển một vô hướng giữa hai ô đều hợp lệ vì chúng hợp lệ ở từng tọa độ. Đây là tính song tuyến tính. Các tổng bất kỳ của tensor đơn lấp đầy không gian. Một tensor đơn duy nhất không nhất thiết đủ.

### Vì sao cách xây dựng này là tự nhiên

Giả sử $B(u,v)$ là một quy tắc song tuyến tính bất kỳ nhận giá trị trong một không gian vectơ khác. Gán cho mỗi ký hiệu cơ sở mới giá trị $B(e_i,f_j)$ và mở rộng tuyến tính. Điều này cho một ánh xạ tuyến tính duy nhất biến $u\otimes v$ thành $B(u,v)$. Khai triển công thức ở trên để kiểm tra. Tính chất phổ dụng này đặc trưng cho tích tensor sai khác một đẳng cấu chính tắc, dù ta đã dùng cơ sở để xây dựng nó.

:::check
Số chiều của tích tensor của hai không gian có số chiều bốn và năm là bao nhiêu?
Đếm số cặp vectơ cơ sở.
Có $4\cdot5=20$ cặp.
20

:::exercise
Viết $I_2$ thành tổng của hai tensor đơn và chứng tỏ rằng một tensor đơn là không đủ.
Dùng riêng hai vị trí trên đường chéo, rồi so sánh hạng.
Với các vectơ cơ sở chuẩn, $I_2=e_1\otimes e_1+e_2\otimes e_2$. Hạng của nó là hai, còn một tensor đơn có hạng nhiều nhất là một.

## Phép co tensor và ký hiệu chỉ số | contraction | Contraction and index notation | Established

Bài này định nghĩa phép co (contraction): phép toán lấy tổng theo một chỉ số chung của hai tensor, hoặc theo hai chỉ số của cùng một tensor. Bài dựa trên [tích tensor](#tensor), phép ghép các tensor lại mà không lấy tổng gì, và trên [phép nhân ma trận](#product), hóa ra là phép co quen thuộc nhất. Mọi phép tính về sau với mạng tensor đều là một dãy các phép co.

### Phép co theo một chỉ số chung

Viết các tensor qua mảng hệ số của chúng trong các cơ sở cố định, như trong [bài trước](#tensor). Một chỉ số là một ô của mảng, và miền giá trị của nó là tập các giá trị nó có thể nhận.

:::definition Phép co theo một chỉ số chung
Cho $S$ là một mảng có các chỉ số $(\alpha,j)$ và $T$ là một mảng có các chỉ số $(j,\beta)$, trong đó $j$ chạy trên cùng miền $\{1,\dots,n\}$ ở cả hai, và $\alpha,\beta$ đại diện cho các chỉ số còn lại (có thể nhiều, có thể không có). **Phép co của $S$ và $T$ theo $j$** là mảng $R$ có các chỉ số $(\alpha,\beta)$ cho bởi
$R_{\alpha\beta}=\sum_{j=1}^{n}S_{\alpha j}T_{j\beta}.$
Chỉ số $j$ được gọi là **bị co** hay **lấy tổng**. Các chỉ số $\alpha,\beta$ được gọi là **tự do**. Cấp của $R$ bằng cấp của $S$ cộng cấp của $T$ trừ hai.

Quy tắc tương tự áp dụng bên trong một mảng duy nhất. Nếu $T$ có hai chỉ số $j,j'$ cùng miền giá trị, việc đặt chúng bằng nhau và lấy tổng, $\sum_j T_{\dots j\dots j\dots}$, là **phép co của $T$ theo cặp $(j,j')$**. Nó làm giảm cấp đi hai.

:::note Phiên bản không dùng cơ sở
Không dùng tọa độ, một phép co ghép một nhân tử $V^{*}$ (các phiếm hàm tuyến tính trên $V$) với một nhân tử $V$ bằng cách tính giá trị của phiếm hàm tại vectơ. Trong cơ sở chuẩn và cơ sở đối ngẫu của nó, phép tính giá trị này chính là tổng theo chỉ số chung. Khóa học làm việc với tọa độ xuyên suốt.

### Ba phép co quen thuộc

Ba phép toán từ chặng 1 là các phép co.

1. **Tích ma trận.** Với ma trận $m\times n$ $A$ và ma trận $n\times p$ $B$, tích là phép co của $A$ và $B$ theo chỉ số giữa chung của chúng: $(AB)_{ik}=\sum_{j=1}^{n}A_{ij}B_{jk}$.
2. **Vết.** Với ma trận $n\times n$ $A$, vết là phép co của $A$ theo hai chỉ số của nó: $\operatorname{tr}A=\sum_{i=1}^{n}A_{ii}$.
3. **Tích vô hướng.** Với các vectơ $u,v\in\mathbb{R}^n$, tích vô hướng là phép co của hai mảng cấp một: $u\cdot v=\sum_{i=1}^n u_iv_i$.

:::example Các số nhỏ
Cho $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$, $u=(1,2)$ và $v=(3,4)$. Khi đó $\operatorname{tr}A=1+4=5$ và $u\cdot v=1\cdot3+2\cdot4=3+8=11$. Tích ma trận–vectơ $Av$ là phép co của $A$ với $v$ theo chỉ số cột: $(Av)_1=1\cdot3+2\cdot4=11$ và $(Av)_2=3\cdot3+4\cdot4=25$.

Đếm cấp cho một phép kiểm tra nhanh. Ma trận có cấp 2 và vectơ có cấp 1. Co một chỉ số chung cho cấp $2+1-2=1$, một vectơ, đúng như dự đoán. Vết đưa cấp 2 về cấp 0, một số.

### Co một mảng ba chỉ số với một vectơ

Đây là một ví dụ được tính đầy đủ. Cho $T$ là mảng $2\times2\times2$ với các chỉ số $i,j,k\in\{0,1\}$ và các phần tử $T_{ijk}=4i+2j+k+1$. Liệt kê theo địa chỉ:

| $ijk$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| $T_{ijk}$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |

Cho $v=(v_0,v_1)=(2,1)$. Co $T$ với $v$ theo chỉ số $k$:

$$S_{ij}=\sum_{k=0}^{1}T_{ijk}v_k=2T_{ij0}+T_{ij1}.$$

Tính từng phần tử trong bốn phần tử.

$$\begin{aligned}S_{00}&=2\cdot1+2=4, & S_{01}&=2\cdot3+4=10,\\ S_{10}&=2\cdot5+6=16, & S_{11}&=2\cdot7+8=22.\end{aligned}$$

Vậy phép co là ma trận

$$S=\begin{bmatrix}4&10\\16&22\end{bmatrix}.$$

Cấp giảm từ $3+1=4$ xuống $4-2=2$. Một phép co thứ hai, theo hai chỉ số còn lại của $S$, cho một số: $\operatorname{tr}S=4+22=26$. Phép co với $v$ theo $k$ tuyến tính theo $v$. Thay $v$ bằng $(1,0)$ trả về lát $T_{ij0}$, và $(0,1)$ trả về lát $T_{ij1}$.

Chi phí của phép co này là một phép nhân cho mỗi địa chỉ $(i,j,k)$: $2\cdot2\cdot2=8$ phép nhân. Tổng quát, co một mảng $a\times b\times c$ với một vectơ theo chỉ số cuối tốn $abc$ phép nhân.

### Ký hiệu chỉ số và mã lệnh

Các nhà vật lý thường dùng **quy ước tổng Einstein**: một chỉ số xuất hiện hai lần trong một tích được lấy tổng mà không cần viết $\sum$. Theo quy ước này $A_{ij}B_{jk}$ nghĩa là $\sum_j A_{ij}B_{jk}$, và $T_{ijk}v_k$ nghĩa là $S_{ij}$ ở trên.

:::warning Quy ước dùng trong khóa học này
Quy ước Einstein chỉ là một quy ước ký hiệu. Khóa học này luôn viết rõ dấu tổng, để mọi tổng và miền chạy của nó đều hiển thị.

Cùng phép co đó bằng Python thuần, chỉ dùng vòng lặp:

```python
# Co T[i][j][k] = 4i + 2j + k + 1 với v = (2, 1) theo k.
T = [[[4*i + 2*j + k + 1 for k in range(2)] for j in range(2)] for i in range(2)]
v = [2, 1]
S = [[sum(T[i][j][k] * v[k] for k in range(2)) for j in range(2)] for i in range(2)]
print(S)                                # [[4, 10], [16, 22]]
print(sum(S[i][i] for i in range(2)))   # 26
```

NumPy có hàm `einsum` mà đối số chuỗi của nó là ký hiệu chỉ số: các chữ cái lặp lại không xuất hiện sau `->` được lấy tổng.

```python
# Cần NumPy (không thuộc thư viện chuẩn của Python).
import numpy as np
T = np.arange(1, 9).reshape(2, 2, 2)    # T[i, j, k] = 4i + 2j + k + 1
v = np.array([2, 1])
S = np.einsum('ijk,k->ij', T, v)
print(S)                                # [[ 4 10]
                                        #  [16 22]]
print(np.einsum('ii->', S))             # 26
```

:::check
Co cùng $T$ đó với $v=(1,1)$ theo $k$, rồi lấy vết của ma trận $2\times2$ thu được. Bạn được số nào?
Với $v=(1,1)$ mỗi phần tử là $T_{ij0}+T_{ij1}$; bạn chỉ cần các phần tử trên đường chéo.
$S_{00}=1+2=3$ và $S_{11}=7+8=15$, nên vết là $3+15=18$.
18

:::exercise
Cho $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ và $B=\begin{bmatrix}0&1\\1&0\end{bmatrix}$. Tính trực tiếp $\sum_{i=1}^2\sum_{j=1}^2A_{ij}B_{ji}$, rồi tính $\operatorname{tr}(AB)$ và so sánh.
Tổng kép co cả hai chỉ số của $A$ với cả hai chỉ số của $B$, theo kiểu bắt chéo.
Chỉ có $B_{12}=B_{21}=1$ khác không, nên tổng kép là $A_{12}B_{21}+A_{21}B_{12}=2+3=5$. Ngoài ra $AB=\begin{bmatrix}2&1\\4&3\end{bmatrix}$, có vết là $2+3=5$. Chúng bằng nhau vì $\operatorname{tr}(AB)=\sum_i(AB)_{ii}=\sum_i\sum_jA_{ij}B_{ji}$: vết của một tích là hai phép co thực hiện liên tiếp.

:::exercise
Một mảng $T$ có kích thước $3\times4\times5$ và $M$ là một ma trận $5\times6$. Co $T$ và $M$ theo chỉ số có kích thước 5. Kết quả có kích thước bao nhiêu, và công thức trực tiếp dùng bao nhiêu phép nhân?
Liệt kê các chỉ số tự do còn lại, và đếm một phép nhân cho mỗi cách chọn tất cả các chỉ số xuất hiện.
Kết quả $R_{ijl}=\sum_{k=1}^5T_{ijk}M_{kl}$ có các chỉ số tự do $i,j,l$, nên kích thước của nó là $3\times4\times6$. Mỗi phần tử trong $3\cdot4\cdot6=72$ phần tử của nó là tổng của 5 tích, nên công thức trực tiếp dùng $72\cdot5=360$ phép nhân, bằng tích $3\cdot4\cdot5\cdot6$ của mọi miền chỉ số liên quan.

### Tóm tắt

- Phép co lấy tổng theo một chỉ số chung của hai mảng, hoặc theo hai chỉ số cùng miền của một mảng; nó làm giảm tổng cấp đi hai.
- Tích ma trận, vết và tích vô hướng là các phép co.
- Co một mảng $2\times2\times2$ với một vectơ theo một chỉ số cho một ma trận $2\times2$; chi phí trực tiếp là tích của mọi miền chỉ số liên quan.
- Quy ước Einstein bỏ dấu tổng; khóa học này luôn viết nó.

Bài tiếp theo dùng phép co để đọc chính phép nhân ma trận như một tensor ba chỉ số duy nhất.

## Tensor nhân ma trận | mmtensor | The matrix multiplication tensor | Established

Bài này định nghĩa một tensor ba chỉ số duy nhất mã hóa phép nhân các ma trận $n\times n$. Bài dùng [tích tensor](#tensor) để xây dựng tensor này và [phép co](#contraction) để đọc nó. Kết quả chính nói rằng một cách nhân ma trận với $r$ phép nhân chính là việc viết tensor này thành tổng của $r$ tensor đơn, nên chi phí của phép nhân ma trận trở thành một câu hỏi về [hạng tensor](#flatten).

### Ma trận đơn vị cơ bản và định nghĩa

:::note Ký hiệu
- $\mathbb{Q}$ là tập các số hữu tỉ (phân số của hai số nguyên). $\mathbb{C}$ là tập các số phức $a+bi$ với $a,b\in\mathbb{R}$ và $i^2=-1$.
- Một **trường** $F$ là một hệ thống số trong đó ta có thể cộng, trừ, nhân, và chia cho mọi phần tử khác không. Định nghĩa đầy đủ nằm trong [một bài giảng sau](#fields).
- $x\mapsto f(x)$ là hàm gửi đầu vào $x$ tới đầu ra $f(x)$.

Cố định một trường $F$ (chẳng hạn $\mathbb{Q}$, $\mathbb{R}$ hoặc $\mathbb{C}$) và một số nguyên $n\ge1$. Gọi $F^{n\times n}$ là không gian vectơ các ma trận $n\times n$. Số chiều của nó là $n^2$.

:::definition Ma trận đơn vị cơ bản
Với $i,j\in\{1,\dots,n\}$, **ma trận đơn vị cơ bản** (matrix unit) $E_{ij}$ là ma trận $n\times n$ có số 1 ở hàng $i$, cột $j$, và 0 ở những chỗ khác. $n^2$ ma trận đơn vị cơ bản tạo thành một cơ sở của $F^{n\times n}$, và mọi ma trận đều có dạng $A=\sum_{i,j}A_{ij}E_{ij}$.

:::definition Tensor nhân ma trận
**Tensor nhân ma trận** $\langle n,n,n\rangle$ là phần tử của $F^{n\times n}\otimes F^{n\times n}\otimes F^{n\times n}$ cho bởi
$\langle n,n,n\rangle=\sum_{i=1}^n\sum_{j=1}^n\sum_{k=1}^n E_{ij}\otimes E_{jk}\otimes E_{ki}.$

Các chỉ số đi theo một vòng. Nhân tử thứ nhất có địa chỉ $(i,j)$, nhân tử thứ hai $(j,k)$, nhân tử thứ ba $(k,i)$. Cột của mỗi nhân tử bằng hàng của nhân tử kế tiếp, và cột của nhân tử thứ ba bằng hàng của nhân tử thứ nhất.

**Số chiều.** Mỗi không gian nhân tử trong ba không gian có số chiều $n^2$, nên tensor nằm trong một không gian có số chiều $n^2\cdot n^2\cdot n^2=n^6$. Trong cơ sở $E_{ab}\otimes E_{cd}\otimes E_{ef}$, hệ số của nó bằng 1 khi và chỉ khi $b=c$, $d=e$ và $f=a$, và bằng 0 trong trường hợp ngược lại. Có $n^3$ địa chỉ như vậy, mỗi địa chỉ ứng với một bộ ba $(i,j,k)$.

:::example Trường hợp n = 2
Với $n=2$, mỗi không gian nhân tử có số chiều 4, toàn bộ không gian có số chiều $4^3=64$, và đúng $2^3=8$ hệ số bằng 1:
$\begin{aligned}\langle2,2,2\rangle=\;&E_{11}\otimes E_{11}\otimes E_{11}+E_{11}\otimes E_{12}\otimes E_{21}+E_{12}\otimes E_{21}\otimes E_{11}+E_{12}\otimes E_{22}\otimes E_{21}\\&+E_{21}\otimes E_{11}\otimes E_{12}+E_{21}\otimes E_{12}\otimes E_{22}+E_{22}\otimes E_{21}\otimes E_{12}+E_{22}\otimes E_{22}\otimes E_{22}.\end{aligned}$
Mỗi số hạng được liệt kê theo $(i,j,k)$ của nó theo thứ tự 111, 112, 121, 122, 211, 212, 221, 222.

### Đọc tensor: vết của ABC

Để thấy vì sao tensor này xứng đáng với tên gọi của nó, hãy ghép mỗi nhân tử với một ma trận. Với các ma trận $A,B,C$, định nghĩa phép ghép của một tensor đơn bởi
$(X\otimes Y\otimes Z)(A,B,C)=\Big(\sum_{a,b}X_{ab}A_{ab}\Big)\Big(\sum_{c,d}Y_{cd}B_{cd}\Big)\Big(\sum_{e,f}Z_{ef}C_{ef}\Big)$
và mở rộng tuyến tính. Ghép $E_{ij}$ với $A$ chọn ra phần tử $A_{ij}$. Do đó

$$\langle n,n,n\rangle(A,B,C)=\sum_{i,j,k}A_{ij}B_{jk}C_{ki}=\sum_{i,k}(AB)_{ik}C_{ki}=\operatorname{tr}(ABC).$$

Bước giữa co theo $j$, tạo ra tích ma trận $AB$. Bước cuối là một phép co theo $i$ và $k$, tức là một vết. Tensor này chính là dạng tam tuyến tính $(A,B,C)\mapsto\operatorname{tr}(ABC)$ viết theo tọa độ.

Lấy $C=E_{ki}$ với một cặp cố định. Khi đó $C_{ki}=1$ và mọi phần tử khác bằng không, nên $\operatorname{tr}(ABE_{ki})=(AB)_{ik}$. Ô thứ ba đọc ra từng phần tử của tích, với các chỉ số của đầu ra bị chuyển vị. Sự chuyển vị này là cái giá của quy ước vòng, quy ước giữ cho ba ô đối xứng.

### Thuật toán song tuyến tính và tensor đơn

Hầu hết các thuật toán nhanh cho phép nhân ma trận đều có một dạng chung.

:::definition Thuật toán song tuyến tính
Một **thuật toán song tuyến tính với $r$ phép nhân** cho các ma trận $n\times n$ gồm các hàm tuyến tính $\alpha_1,\dots,\alpha_r$ và $\beta_1,\dots,\beta_r$ trên $F^{n\times n}$ cùng các vô hướng $\gamma_{t,ik}$, sao cho với mọi $A,B$:
$M_t=\alpha_t(A)\,\beta_t(B)\quad(t=1,\dots,r),\qquad (AB)_{ik}=\sum_{t=1}^r\gamma_{t,ik}M_t.$

Chỉ $r$ tích $M_t$ được tính là phép nhân. Các phép cộng và phép nhân với hằng số cố định không được tính ở đây. Viết $\alpha_t(A)=\sum_{a,b}\alpha_{t,ab}A_{ab}$, như vậy $\alpha_t$ được đồng nhất với ma trận $\sum\alpha_{t,ab}E_{ab}$; làm tương tự với $\beta_t$. Định nghĩa ma trận thứ ba $\tilde\gamma_t=\sum_{i,k}\gamma_{t,ik}E_{ki}$, với các chỉ số bị chuyển vị.

:::theorem Thuật toán là phân tích
Tồn tại một thuật toán song tuyến tính với $r$ phép nhân khi và chỉ khi
$\langle n,n,n\rangle=\sum_{t=1}^r\alpha_t\otimes\beta_t\otimes\tilde\gamma_t.$
Đặc biệt, số phép nhân ít nhất trong một thuật toán song tuyến tính bằng hạng tensor của $\langle n,n,n\rangle$.

:::proof
Ghép cả hai vế với $(A,B,C)$. Vế trái cho $\operatorname{tr}(ABC)=\sum_{i,k}(AB)_{ik}C_{ki}$. Vế phải cho $\sum_t\alpha_t(A)\beta_t(B)\sum_{i,k}\gamma_{t,ik}C_{ki}$. Một tensor trong tích ba không gian được xác định bởi giá trị của nó trên mọi bộ ba ma trận cơ sở, nên đẳng thức tensor đúng khi và chỉ khi hai biểu thức này bằng nhau với mọi $A,B,C$. So sánh các hệ số của $C_{ki}$, điều đó xảy ra khi và chỉ khi $(AB)_{ik}=\sum_t\gamma_{t,ik}\alpha_t(A)\beta_t(B)$ với mọi $i,k$ và mọi $A,B$, đó chính là định nghĩa của thuật toán.

### Thuật toán ngây thơ

Quy tắc sách giáo khoa $(AB)_{ik}=\sum_jA_{ij}B_{jk}$ là một thuật toán song tuyến tính. Nó lập một tích $M_{ijk}=A_{ij}B_{jk}$ cho mỗi bộ ba $(i,j,k)$, nên dùng $n^3$ phép nhân. Ở đây $\alpha=E_{ij}$ và $\beta=E_{jk}$, và $M_{ijk}$ được dùng một lần, trong phần tử đầu ra $(i,k)$, nên $\tilde\gamma=E_{ki}$. Phân tích mà nó tạo ra chính là tổng định nghĩa, từng số hạng một.

:::example n = 2, phần tử góc trên bên trái
Phần tử $(AB)_{11}=A_{11}B_{11}+A_{12}B_{21}$ dùng các tích $M_{111}$ và $M_{121}$. Chúng ứng với các số hạng đơn $E_{11}\otimes E_{11}\otimes E_{11}$ và $E_{12}\otimes E_{21}\otimes E_{11}$. Cả hai có nhân tử thứ ba là $E_{11}$, vì cả hai đều đóng góp vào phần tử đầu ra $(1,1)$.

Vậy $\operatorname{rank}\langle n,n,n\rangle\le n^3$. Với $n=2$ điều này cho nhiều nhất là 8. [Bài về Strassen](#strassen) tìm ra một phân tích với 7 số hạng. Cách xây dựng tương tự áp dụng cho các kích thước chữ nhật: $\langle m,n,p\rangle=\sum E_{ij}\otimes E_{jk}\otimes E_{ki}$ với $i\le m$, $j\le n$, $k\le p$ mã hóa phép nhân một ma trận $m\times n$ với một ma trận $n\times p$ và có $mnp$ hệ số khác không.

:::check
Có bao nhiêu hệ số của $\langle3,3,3\rangle$ bằng 1?
Mỗi bộ ba $(i,j,k)$ với mỗi chỉ số thuộc $\{1,2,3\}$ cho một hệ số.
Có $3^3=27$ bộ ba, nên 27 hệ số bằng 1 và các hệ số còn lại bằng 0.
27

:::exercise
Với $\langle3,3,3\rangle$, hãy cho số chiều của mỗi không gian nhân tử, số chiều của toàn bộ không gian tensor, và tỉ lệ các hệ số khác không.
Mỗi nhân tử là không gian các ma trận $3\times3$.
Mỗi không gian nhân tử có số chiều $3^2=9$. Toàn bộ không gian có số chiều $9^3=729$. Đúng 27 hệ số khác không, nên tỉ lệ là $27/729=1/27$.

:::exercise
Cho $A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$, $B=\begin{bmatrix}1&0\\3&1\end{bmatrix}$ và $C=I_2$. Tính $\langle2,2,2\rangle(A,B,C)$ từ tổng tám số hạng, và đối chiếu với $\operatorname{tr}(ABC)$.
Với $C=I_2$ chỉ các số hạng có $k=i$ còn lại, vì $C_{ki}=0$ khi $k\ne i$.
Các số hạng còn lại có $(i,j,k)$ bằng 111, 121, 212, 222, cho $A_{11}B_{11}+A_{12}B_{21}+A_{21}B_{12}+A_{22}B_{22}=1\cdot1+2\cdot3+0\cdot0+1\cdot1=8$. Tính trực tiếp, $AB=\begin{bmatrix}7&2\\3&1\end{bmatrix}$ và $\operatorname{tr}(AB\,I_2)=7+1=8$.

### Tóm tắt

- $\langle n,n,n\rangle=\sum_{i,j,k}E_{ij}\otimes E_{jk}\otimes E_{ki}$ nằm trong một không gian có số chiều $n^6$ và có $n^3$ hệ số khác không.
- Xét như một dạng tam tuyến tính, nó là $(A,B,C)\mapsto\operatorname{tr}(ABC)$; ô thứ ba đọc các phần tử của $AB$ với các chỉ số bị chuyển vị.
- Các thuật toán song tuyến tính với $r$ phép nhân tương ứng chính xác với các phân tích thành $r$ tensor đơn.
- Thuật toán ngây thơ cho hạng nhiều nhất là $n^3$, nên $\operatorname{rank}\langle2,2,2\rangle\le8$.

Chặng 4 đo độ phức tạp của những tensor như thế này. Chặng mở đầu bằng [bit và tốc độ tăng](#growth), đơn vị dùng cho mọi chi phí trong khóa học. Sau đó bài về Strassen dùng từ điển này để biến bảy tích thành một cận trên của hạng.
