# 5. Mạng tensor | Nối các tensor bằng chỉ số chung và chặn hạng theo lát cắt

## Sơ đồ mạng tensor | diagrams | Tensor network diagrams | Established

Bài giảng này giới thiệu một ký hiệu đồ họa cho tensor và phép co. Một tensor được vẽ thành một nút với mỗi chỉ số một chân (leg), và một phép co được vẽ bằng cách nối hai chân. Ký hiệu này ghi lại chính xác các tổng đã định nghĩa trong [phép co và ký hiệu chỉ số](#contraction), và giúp nhìn thấy ngay cấu trúc của các phép co dài. Phần còn lại của giai đoạn này sử dụng ký hiệu đó.

### Nút và chân

:::definition Sơ đồ tensor
Một **sơ đồ tensor** gồm các nút và các chân. Mỗi **nút** đại diện cho một mảng hệ số. Mỗi **chân** gắn với một nút đại diện cho một chỉ số của mảng đó, được ghi nhãn bằng tên chỉ số. Số chân của một nút bằng cấp của mảng tương ứng.

Các hình cơ bản, mô tả bằng lời:

| đối tượng | cấp | hình vẽ |
|---|---|---|
| số $c$ | 0 | một nút không có chân |
| vectơ $v_i$ | 1 | một nút có một chân $i$ |
| ma trận $A_{ij}$ | 2 | một nút có hai chân $i$, $j$ |
| tensor ba chỉ số $T_{ijk}$ | 3 | một nút có ba chân $i$, $j$, $k$ |

Các chân không có hướng. Việc một chân được vẽ ở phía nào của nút không mang ý nghĩa gì; chỉ nhãn là quan trọng. Trong các sơ đồ dưới đây, một nút là một hình tròn, mỗi chân là một đoạn thẳng ghi nhãn bằng chỉ số của nó, và một chân mở kết thúc ở khoảng trống.

Một tensor ba chỉ số:

```mermaid
flowchart LR
  T((T)) ----|i| a[" "]
  T ----|j| b[" "]
  T ----|k| c[" "]
  classDef open fill:none,stroke:none
  class a,b,c open
```

### Nối chân là phép co

:::definition Chân mở và chân liên kết
Trong một sơ đồ có nhiều nút, một chân nối hai nút là một **chân liên kết** (hay liên kết, bond); chỉ số của nó được lấy tổng. Một chân chỉ gắn với một nút là một **chân mở**; chỉ số của nó là tự do. Giá trị của sơ đồ là mảng được đánh chỉ số bởi các chân mở, thu được bằng cách nhân các hệ số của mọi nút và lấy tổng theo mọi chỉ số liên kết.

Hai chân chỉ có thể được nối nếu các chỉ số của chúng có cùng miền giá trị.

**Tích ma trận.** Các nút $A$ (chân $i,j$) và $B$ (chân $j,k$) với các chân $j$ được nối:

```mermaid
flowchart LR
  x[" "] ----|i| A((A)) ----|j| B((B)) ----|k| y[" "]
  classDef open fill:none,stroke:none
  class x,y open
```

Các chân mở là $i$ và $k$, nên giá trị là một ma trận, và quy tắc cho $\sum_jA_{ij}B_{jk}=(AB)_{ik}$.

**Tích ma trận–vectơ.** Một nút $A$ với các chân $i,j$ và một nút $v$ với chân $j$, nối theo $j$, có một chân mở $i$ và giá trị $(Av)_i=\sum_jA_{ij}v_j$.

**Vết.** Một nút đơn $A$ có hai chân nối với nhau tạo thành một vòng kín. Không có chân mở, nên giá trị là một số: $\sum_iA_{ii}=\operatorname{tr}A$. Hai nút $A$ và $B$ nối bởi hai liên kết, $j$ từ $A$ sang $B$ và $i$ từ $B$ trở lại $A$, tạo thành một vòng với giá trị $\sum_{i,j}A_{ij}B_{ji}=\operatorname{tr}(AB)$.

```mermaid
flowchart LR
  A((A)) ----|j| B((B))
  B ----|i| A
```

### Đọc một sơ đồ: ví dụ chi tiết

Xét sơ đồ có ba nút xếp thành hàng: một vectơ $u$ với chân $i$, một ma trận $A$ với các chân $i,j$, và một vectơ $v$ với chân $j$. Cả hai chân đều là liên kết, nên không có chân mở và giá trị là số

$$\sum_{i}\sum_{j}u_iA_{ij}v_j=u^{T}Av.$$

Cho $u=(1,2)$, $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ và $v=(1,1)$. Sơ đồ không quy định thứ tự lấy tổng. Hai thứ tự:

$$\begin{aligned}&\text{contract }j\text{ first:} && Av=(1+2,\;3+4)=(3,7), && u\cdot(Av)=1\cdot3+2\cdot7=17,\\ &\text{contract }i\text{ first:} && u^{T}A=(1+6,\;2+8)=(7,10), && (u^{T}A)\cdot v=7+10=17.\end{aligned}$$

Cả hai thứ tự đều cho 17. Điều này đúng tổng quát, vì một tổng kép hữu hạn có thể được lấy theo thứ tự bất kỳ. Giá trị của một sơ đồ chỉ phụ thuộc vào sơ đồ. Tuy nhiên, chi phí tính nó phụ thuộc vào thứ tự; bài giảng về [chiều liên kết và chi phí phép co](#bonds) đếm chi phí này.

### Đếm chân

Hai quy tắc giúp kiểm tra sơ đồ nhanh chóng.

1. **Cấp của giá trị.** Cấp của kết quả bằng số chân mở.
2. **Hình dạng của giá trị.** Kết quả có một chỉ số cho mỗi chân mở, với miền giá trị của chân đó.

:::example Một tensor ba chỉ số gắn với một vectơ
Cho $T$ là mảng $2\times2\times2$ với $T_{ijk}=4i+2j+k+1$ từ [bài giảng về phép co](#contraction), và gắn vectơ $v=(2,1)$ vào chân $k$. Các chân mở là $i$ và $j$, nên giá trị là một ma trận $2\times2$. Quy tắc cho $S_{ij}=\sum_kT_{ijk}v_k$, và bài giảng đó đã tính được $S=\begin{bmatrix}4&10\\16&22\end{bmatrix}$. Nối hai chân mở của $S$ với nhau sẽ khép một vòng và cho $\operatorname{tr}S=26$.

Cùng ký hiệu này mô tả các đối tượng của các giai đoạn trước. Một tensor đơn $u\otimes v\otimes w$ là ba nút một chân tách rời, không có liên kết giữa chúng, vẽ cạnh nhau. Một tổng của $r$ tensor đơn, viết là $\sum_{t=1}^r u_t\otimes v_t\otimes w_t$, là ba nút $U$, $V$, $W$ (các ma trận có các cột là $u_t$, $v_t$, $w_t$) cùng gắn với một tensor đơn vị trung tâm $\langle r\rangle$ bởi các liên kết có miền giá trị $r$. Đây chính là phát biểu trong [phép hạn chế](#restriction) rằng hạng không quá $r$ nghĩa là một phép hạn chế của $\langle r\rangle$, được vẽ thành hình.

:::check
Một nút $T$ với các chân $i,j,k$ có chân $k$ nối với một nút vectơ, và chân $i$ nối với một chân của nút ma trận $M$ có chân còn lại $l$ để tự do. Sơ đồ có bao nhiêu chân mở?
Đếm các chân chỉ gắn với một nút.
Các liên kết là $k$ và $i$. Các chân mở là $j$ trên $T$ và $l$ trên $M$. Giá trị là một ma trận với các chỉ số $j,l$.
2

:::exercise
Vẽ (bằng lời) sơ đồ cho $\sum_{i}x_iy_iz_i$ như một phép co của tensor đẳng thức $D$ trên ba nhãn với ba vectơ, và tính giá trị với $x=(1,1,1)$, $y=(1,2,3)$, $z=(2,0,1)$.
$D_{ijk}$ bằng 1 khi $i=j=k$ và bằng 0 trong các trường hợp khác; gắn một vectơ vào mỗi chân của nó.
Sơ đồ là một nút $D$ có ba chân, mỗi chân nối với một nút một chân $x$, $y$ hoặc $z$. Mọi chân đều là liên kết, nên giá trị là một số: $\sum_{i,j,k}D_{ijk}x_iy_jz_k=\sum_ix_iy_iz_i=1\cdot1\cdot2+1\cdot2\cdot0+1\cdot3\cdot1=2+0+3=5$.

:::exercise
Mô tả sơ đồ của $\operatorname{tr}(ABC)$ với các ma trận $n\times n$, và dùng nó để giải thích vì sao $\operatorname{tr}(ABC)=\operatorname{tr}(BCA)$.
Viết $\operatorname{tr}(ABC)$ thành một tổng ba lớp và đọc ra các chỉ số dùng chung.
$\operatorname{tr}(ABC)=\sum_{i,j,k}A_{ij}B_{jk}C_{ki}$. Sơ đồ là một vòng kín gồm ba nút: $A$ và $B$ chung liên kết $j$, $B$ và $C$ chung liên kết $k$, $C$ và $A$ chung liên kết $i$. $\operatorname{tr}(BCA)=\sum_{j,k,i}B_{jk}C_{ki}A_{ij}$ cho cùng ba nút với cùng ba liên kết, nên đó là cùng một sơ đồ và có cùng giá trị. Đây cũng là lý do [tensor nhân ma trận](#mmtensor) được viết với mẫu chỉ số vòng.

### Tóm tắt

- Một nút là một mảng; mỗi chân là một chỉ số của nó.
- Nối hai chân có cùng miền giá trị là một phép co; các chân được nối là liên kết, các chân không được nối là chân mở.
- Giá trị của một sơ đồ được đánh chỉ số bởi các chân mở và không phụ thuộc vào thứ tự lấy tổng.
- Tích ma trận, tích ma trận–vectơ và vết là các sơ đồ đơn giản nhất; vết là một vòng kín.

Bài giảng tiếp theo, về ánh xạ cục bộ và dây nối, dùng các sơ đồ trong đó các nút là vị trí và các liên kết là các nhãn dùng chung.

## Ánh xạ cục bộ và dây nối | wires | Local maps and wires | Model definitions

Xét hai vị trí A và B, mỗi vị trí có một khe chứa một trong $r$ nhãn. Một **dây nối** (wire) cỡ $r$ giữa chúng là tensor trong đó cả hai đầu mang cùng một nhãn. Mảng hệ số của nó là ma trận đơn vị $r\times r$.

### Một nhãn hay hai?

$$E_r=\sum_{i=1}^r e_i\otimes e_i.$$

Xét thêm một dây nối độc lập thứ hai cỡ $s$. Gộp các nhân tử theo vị trí, mỗi đầu mút thấy cặp $(i,j)$. Có $rs$ cặp và hai đầu mút trùng nhau trên toàn bộ cặp. Sau khi sắp thứ tự các cặp một cách nhất quán, tích là $E_{rs}$. Đặc biệt, $n$ dây nhị phân độc lập cho $I_{2^n}$.

### Xử lý cục bộ

Một ánh xạ cục bộ (local map) tác động tuyến tính tại một vị trí duy nhất. Trên một tensor đơn, tác động chung gửi $u\otimes v$ thành $Pu\otimes Qv$. Mở rộng điều này cho các tổng. Trong tọa độ ma trận, nó gửi $M$ thành $PMQ^T$. Ảnh của một hợp thành không thể có hạng lớn hơn ánh xạ ở giữa. Do đó một phép biến đổi cục bộ không thể làm tăng hạng hai vị trí này.

Tại một vị trí có hai khe, ánh xạ cục bộ có thể xử lý đồng thời cả hai. Nó có thể kiểm tra sự bằng nhau trên các cặp cơ sở và gửi một cặp không khớp về không. Việc xác định ảnh trên một cơ sở xác định một ánh xạ tuyến tính, ngay cả khi mô tả nghe giống như một câu lệnh if.

### Làm cho ba vị trí đồng nhất

Gửi một dây nối từ A đến B và một dây thứ hai từ A đến C. Trước khi xử lý, A giữ $(i,j)$, B giữ $i$, và C giữ $j$. Tại A, giữ lại các cặp khớp, xuất ra $e_i$ khi $i=j$. Mở rộng tuyến tính. Tổng còn lại chính là tensor đẳng thức ba vị trí.

```mermaid
flowchart TD
A[Vị trí A giữ i và j] --> B[Vị trí B giữ i]
A --> C[Vị trí C giữ j]
A --> D[A giữ lại các cặp bằng nhau]
```

:::check
Hai dây nối độc lập cỡ ba và bốn nối cùng hai vị trí. Hạng trước khi áp dụng thêm ánh xạ cục bộ là bao nhiêu?
Dùng một nhãn cho mỗi cặp có thứ tự.
Sau khi gộp lại ta có ma trận đơn vị mười hai nhân mười hai. Hạng của nó là 12.
12

:::exercise
Với các nhãn nhị phân, liệt kê mọi cặp cơ sở tại A trong cách dựng ba vị trí. Những cặp nào bị triệt tiêu? Vì sao phép toán bảo toàn tổng?
Viết ra ảnh của cả bốn vectơ cơ sở.
Các cặp 00 và 11 trở thành các nhãn đơn tương ứng. Các cặp 01 và 10 được gửi về không. Trên một tổng bất kỳ của các vectơ cơ sở, áp dụng các phép thay thế đó với các hệ số ban đầu. Quy tắc này tuyến tính theo cách xây dựng.

## Chiều liên kết và chi phí phép co | bonds | Bond dimension and contraction cost | Established

Bài giảng này gắn các con số với các liên kết của một [sơ đồ mạng tensor](#diagrams). Chiều liên kết đo một liên kết có thể mang bao nhiêu, và chi phí phép co đo lượng phép tính số học cần để tính giá trị của mạng. Bài dựa trên chi phí [nhân hai ma trận](#product) và trên [ánh xạ cục bộ và dây nối](#wires), trong đó một liên kết cỡ $r$ là một dây nối $E_r$.

### Chiều liên kết

:::definition Chiều liên kết
**Chiều liên kết** (bond dimension) của một liên kết trong một mạng tensor là số giá trị mà chỉ số của nó có thể nhận. Nếu chỉ số liên kết chạy trên $\{1,\dots,r\}$, chiều liên kết bằng $r$.

Một liên kết có chiều 1 chỉ mang một nhãn. Lấy tổng theo nó là một tổng có một số hạng, nên hai nút mà nó nối được nhân với nhau mà không có chỉ số chung nào. Do đó một mạng có mọi liên kết đều có chiều 1 biểu diễn một tensor đơn. Các liên kết lớn hơn cho phép tương quan giữa các nút.

Trong [ánh xạ cục bộ và dây nối](#wires), hai dây nối độc lập cỡ $r$ và $s$ giữa cùng hai vị trí kết hợp thành một dây nối cỡ $rs$. Trong ngôn ngữ liên kết, các liên kết song song có chiều $r$ và $s$ giữa cùng hai nút có thể được gộp thành một liên kết duy nhất có chiều $rs$ bằng cách ghép cặp các nhãn của chúng. Đặc biệt, $n$ liên kết song song có chiều 2 là một liên kết có chiều $2^n$.

:::definition Số bit của một liên kết
**Kích thước tính bằng bit** của một liên kết có chiều $r$ là $\log_2 r$. Một liên kết có chiều $2^n$ có kích thước $n$ bit, khớp với $n$ dây nhị phân song song. Với một mạng có các chiều liên kết $r_1,\dots,r_m$, tổng kích thước liên kết là $\sum_{e=1}^m\log_2r_e=\log_2\big(r_1r_2\cdots r_m\big)$.

Logarit biến quy tắc gộp thành phép cộng: gộp các liên kết $a$ bit và $b$ bit cho một liên kết $a+b$ bit. Chặng 10 gán một chi phí cho các nhãn dùng chung theo một cách cộng tính có liên quan; [một cái giá cho một nhãn dùng chung](#geometry) đưa ra định nghĩa mà giáo trình sử dụng. Bài giảng này chỉ thiết lập việc ghi chép số bit và không đi trước định nghĩa đó.

### Chi phí của một phép co

:::definition Chi phí phép co
Co hai nút theo các liên kết chung của chúng bằng công thức trực tiếp tốn một phép nhân cho mỗi cách gán giá trị cho mọi chỉ số liên quan, cả mở lẫn liên kết. Do đó **chi phí** của phép co là tích các miền giá trị của mọi chỉ số phân biệt của hai nút.

Với ma trận, đây là phép đếm quen thuộc. Một ma trận $p\times q$ nhân với một ma trận $q\times s$ liên quan đến các chỉ số $i\le p$, $j\le q$, $k\le s$, nên tốn $pqs$ phép nhân và cho một ma trận $p\times s$. Phép co một mảng $3\times4\times5$ với một ma trận $5\times6$ trong [bài giảng về phép co](#contraction) tốn $3\cdot4\cdot5\cdot6=360$.

Để tính giá trị một mạng có nhiều nút, co lần lượt hai nút một cho đến khi chỉ còn một nút. Thứ tự của các bước theo cặp này được gọi là **thứ tự co**. Giá trị cuối cùng không phụ thuộc vào thứ tự. Chi phí thì có.

### Thứ tự co: ví dụ chi tiết

Cho $A$ là $10\times100$, $B$ là $100\times5$ và $C$ là $5\times50$. Sơ đồ là một chuỗi $A - B - C$ với các liên kết có chiều 100 và 5 và các chân mở có chiều 10 và 50. Giá trị là ma trận $10\times50$ $ABC$. Có hai thứ tự.

**Thứ tự 1: $(AB)C$.**

$$\begin{aligned}AB:&\quad 10\cdot100\cdot5=5000\text{ multiplications, result }10\times5,\\ (AB)C:&\quad 10\cdot5\cdot50=2500\text{ multiplications, result }10\times50.\end{aligned}$$

Tổng: $5000+2500=7500$.

**Thứ tự 2: $A(BC)$.**

$$\begin{aligned}BC:&\quad 100\cdot5\cdot50=25000\text{ multiplications, result }100\times50,\\ A(BC):&\quad 10\cdot100\cdot50=50000\text{ multiplications, result }10\times50.\end{aligned}$$

Tổng: $25000+50000=75000$.

Thứ tự thứ hai tốn gấp mười lần. Lý do có thể thấy trên sơ đồ. Thứ tự 1 loại bỏ trước liên kết có chiều 100, để lại một kết quả trung gian có một chân nhỏ chiều 5. Thứ tự 2 loại bỏ trước liên kết nhỏ và tạo ra một kết quả trung gian $100\times50$. Một thứ tự tốt loại bỏ sớm các liên kết lớn và giữ cho các nút trung gian nhỏ.

| thứ tự | bước thứ nhất | bước thứ hai | tổng |
|---|---|---|---|
| $(AB)C$ | 5000 | 2500 | 7500 |
| $A(BC)$ | 25000 | 50000 | 75000 |

Với chuỗi ma trận, thứ tự tốt nhất có thể được tìm hiệu quả bằng quy hoạch động. Với mạng tổng quát, việc tìm thứ tự co rẻ nhất là một bài toán tối ưu khó, và trong thực hành người ta dùng các phương pháp heuristic.

### Chiều liên kết quyết định chi phí

Xét một chuỗi $n$ nút trong đó mỗi liên kết bên trong có chiều $r$ và mỗi nút có một chân mở chiều $d$. Co từ trái sang phải, mỗi bước nối một nút trung gian với thêm một nút. Nối một nút trung gian mang $k$ chân mở và một liên kết với nút kế tiếp (các chân: liên kết $r$, mở $d$, liên kết $r$) tốn $d^k\cdot r\cdot d\cdot r=d^{k+1}r^2$. Nhân đôi mọi chiều liên kết sẽ nhân chi phí của mỗi bước như vậy lên 4 lần. Chiều liên kết là tham số chính quyết định một mạng có thể được tính trong thực tế hay không, đó là lý do các bài giảng sau cố gắng chặn dưới nó và giữ nó nhỏ từ phía trên.

Đoạn mã sau đếm chi phí của cả hai thứ tự trong ví dụ chi tiết.

```python
# Chi phí nhân một ma trận p x q với một ma trận q x s là p*q*s.
def cost(p, q, s):
    return p * q * s

order1 = cost(10, 100, 5) + cost(10, 5, 50)     # (AB)C
order2 = cost(100, 5, 50) + cost(10, 100, 50)   # A(BC)
print(order1, order2)                           # 7500 75000
```

:::check
Cho $A$ là $2\times3$, $B$ là $3\times4$ và $C$ là $4\times5$. Chi phí của thứ tự rẻ hơn trong hai thứ tự tính $ABC$ là bao nhiêu?
Tính $2\cdot3\cdot4+2\cdot4\cdot5$ và $3\cdot4\cdot5+2\cdot3\cdot5$.
Thứ tự $(AB)C$ tốn $24+40=64$. Thứ tự $A(BC)$ tốn $60+30=90$. Chi phí rẻ hơn là 64.
64

:::exercise
Một mạng có ba liên kết có chiều 2, 4 và 8. Tổng kích thước liên kết tính bằng bit là bao nhiêu, và một liên kết duy nhất có chiều bao nhiêu sẽ mang cùng số bit?
Cộng các logarit cơ số 2.
$\log_22+\log_24+\log_28=1+2+3=6$ bit. Một liên kết duy nhất có chiều $2^6=64=2\cdot4\cdot8$ mang cùng số bit.

:::exercise
Cho $A$ và $B$ là các ma trận $100\times100$ và $x,y$ là các vectơ độ dài 100. So sánh chi phí tính số $x^TABy$ theo các thứ tự $((x^TA)B)y$ và $x^T((AB)y)$.
Một vectơ hàng nhân với một ma trận $100\times100$ tốn $1\cdot100\cdot100$; một tích vô hướng độ dài 100 tốn 100.
Thứ tự $((x^TA)B)y$: $x^TA$ tốn $10^4$, nhân với $B$ tốn $10^4$, tích vô hướng với $y$ tốn 100, tổng $20100$. Thứ tự $x^T((AB)y)$: $AB$ tốn $100^3=10^6$, sau đó $(AB)y$ tốn $10^4$, rồi tích vô hướng tốn 100, tổng $1010100$. Thứ tự thứ nhất rẻ hơn khoảng 50 lần, vì nó không bao giờ tạo ra một nút có hai chân chiều 100.

### Tóm tắt

- Chiều liên kết là miền giá trị của một chỉ số liên kết; các liên kết song song có chiều $r$ và $s$ gộp thành một liên kết có chiều $rs$.
- Kích thước tính bằng bit của một liên kết là $\log_2r$; số bit của các liên kết được gộp cộng lại với nhau.
- Một phép co theo cặp tốn tích các miền giá trị của mọi chỉ số liên quan; với ma trận là $pqs$.
- Thứ tự co không làm thay đổi giá trị nhưng có thể làm thay đổi chi phí với hệ số rất lớn.

Bài giảng tiếp theo nghiên cứu một dạng mạng có chiều liên kết dễ kiểm soát: chuỗi, gọi là trạng thái tích ma trận.

## Trạng thái tích ma trận | mps | Matrix product states | Established

Bài giảng này định nghĩa trạng thái tích ma trận, còn gọi là tensor train: các mạng tensor có sơ đồ là một chuỗi. Mỗi phần tử của tensor là một tích của các ma trận nhỏ, mỗi vị trí chọn một ma trận. Bài dựa trên [sơ đồ mạng tensor](#diagrams) và [chiều liên kết](#bonds), và kết thúc bằng phác thảo một thuật toán dùng [phân tích giá trị kỳ dị](#svd).

### Định nghĩa

Cố định $n\ge2$ vị trí. Tại vị trí $k$, chỉ số $i_k$ nhận $d$ giá trị, $i_k\in\{0,\dots,d-1\}$. Một tensor $T$ trên các vị trí này có $d^n$ phần tử $T_{i_1i_2\cdots i_n}$.

:::definition Trạng thái tích ma trận
Một **trạng thái tích ma trận** (MPS), hay **tensor train**, với các chiều liên kết $r_1,\dots,r_{n-1}$ gồm các ma trận $A_k[i]$, mỗi ma trận ứng với một vị trí $k$ và một giá trị $i$ của chỉ số tại đó, với kích thước
$A_1[i]:1\times r_1,\qquad A_k[i]:r_{k-1}\times r_k\;(2\le k\le n-1),\qquad A_n[i]:r_{n-1}\times1.$
Nó biểu diễn tensor có các phần tử
$T_{i_1i_2\cdots i_n}=A_1[i_1]\,A_2[i_2]\cdots A_n[i_n].$

Tích là một ma trận $1\times1$, nên nó là một số. Viết bằng tổng, nó là

$$T_{i_1\cdots i_n}=\sum_{a_1=1}^{r_1}\cdots\sum_{a_{n-1}=1}^{r_{n-1}}A_1[i_1]_{1,a_1}\,A_2[i_2]_{a_1,a_2}\cdots A_n[i_n]_{a_{n-1},1}.$$

Trong ngôn ngữ sơ đồ, vị trí $k$ là một nút có một chân mở $i_k$ và các chân liên kết $a_{k-1}$ và $a_k$. Các liên kết nối các vị trí lân cận thành một chuỗi, và $r_k$ là chiều của liên kết giữa các vị trí $k$ và $k+1$.

```mermaid
flowchart LR
  S1((A1)) ----|a1| S2((A2)) ----|a2| S3((A3))
  S1 ----|i1| o1[" "]
  S2 ----|i2| o2[" "]
  S3 ----|i3| o3[" "]
  classDef open fill:none,stroke:none
  class o1,o2,o3 open
```

Mỗi nút vị trí mang một chân mở $i_k$, là chỉ số của tensor tại vị trí đó, và một hoặc hai chân liên kết.

### Ví dụ chi tiết: tensor đẳng thức trên ba vị trí

Cho $d=2$ và $n=3$, và cho $G$ là tensor đẳng thức: $G_{000}=G_{111}=1$ và sáu phần tử còn lại bằng 0. Lấy các chiều liên kết $r_1=r_2=2$ và

$$A_1[0]=\begin{bmatrix}1&0\end{bmatrix},\quad A_1[1]=\begin{bmatrix}0&1\end{bmatrix},\quad A_2[0]=\begin{bmatrix}1&0\\0&0\end{bmatrix},\quad A_2[1]=\begin{bmatrix}0&0\\0&1\end{bmatrix},\quad A_3[0]=\begin{bmatrix}1\\0\end{bmatrix},\quad A_3[1]=\begin{bmatrix}0\\1\end{bmatrix}.$$

Chỉ số liên kết ghi lại "nhãn đã thấy cho đến lúc này". $A_1[i]$ đặt nó bằng $i$. $A_2[i]$ chỉ giữ nó nếu nó bằng $i$. $A_3[i]$ đọc nó và kiểm tra nó bằng $i$. Tính bốn phần tử từng bước.

$$\begin{aligned}G_{000}&=\begin{bmatrix}1&0\end{bmatrix}\begin{bmatrix}1&0\\0&0\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}1&0\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=1,\\ G_{010}&=\begin{bmatrix}1&0\end{bmatrix}\begin{bmatrix}0&0\\0&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}0&0\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=0,\\ G_{110}&=\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}0&0\\0&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=0,\\ G_{111}&=\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}0&0\\0&1\end{bmatrix}\begin{bmatrix}0\\1\end{bmatrix}=\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}0\\1\end{bmatrix}=1.\end{aligned}$$

Bốn phần tử còn lại bằng 0 theo cùng lập luận. Cùng mẫu này, với $A_k[i]=E_{ii}$ tại mọi vị trí bên trong, biểu diễn tensor đẳng thức trên số vị trí nhị phân bất kỳ với mọi chiều liên kết bằng 2.

Chiều liên kết 1 sẽ không đủ. Với $r_1=1$, phần tử sẽ phân tích thành $T_{i_1i_2i_3}=x_{i_1}\cdot y_{i_2i_3}$, nên phép trải phẳng qua vị trí 1 sẽ có hạng không quá 1. Phép trải phẳng của $G$ qua vị trí 1 có hạng 2, như đã tính trong [bài giảng về trải phẳng](#flatten). [Cận theo lát cắt](#cutbound) tổng quát hóa lập luận này.

Đoạn mã dưới đây tính MPS này trên bốn vị trí và liệt kê các phần tử khác không.

```python
# Tensor đẳng thức trên n vị trí nhị phân dưới dạng MPS với chiều liên kết 2.
from itertools import product

def matmul(X, Y):
    return [[sum(X[i][k] * Y[k][j] for k in range(len(Y))) for j in range(len(Y[0]))] for i in range(len(X))]

n = 4
first = {0: [[1, 0]], 1: [[0, 1]]}                     # 1 x 2
middle = {0: [[1, 0], [0, 0]], 1: [[0, 0], [0, 1]]}    # 2 x 2
last = {0: [[1], [0]], 1: [[0], [1]]}                  # 2 x 1

nonzero = []
for idx in product([0, 1], repeat=n):
    M = first[idx[0]]
    for i in idx[1:-1]:
        M = matmul(M, middle[i])
    value = matmul(M, last[idx[-1]])[0][0]
    if value != 0:
        nonzero.append(("".join(map(str, idx)), value))
print(nonzero)   # [('0000', 1), ('1111', 1)]
```

### Lưu trữ

Một MPS lưu các phần tử của mọi ma trận của nó. Với $d$ giá trị tại mỗi vị trí và mọi chiều liên kết bằng $r$, số lượng là

$$d\,r+(n-2)\,d\,r^2+d\,r=d\big(2r+(n-2)r^2\big),$$

so với $d^n$ phần tử của mảng đầy đủ. Với tensor đẳng thức ($d=r=2$), số này là $2(4+4(n-2))=8n-8$.

| $n$ | mảng đầy đủ $2^n$ | MPS $8n-8$ |
|---|---|---|
| 3 | 8 | 16 |
| 10 | 1024 | 72 |
| 20 | 1048576 | 152 |

Với ba vị trí, MPS lớn hơn mảng. Sự tiết kiệm xuất hiện khi $n$ tăng: lượng lưu trữ tuyến tính theo $n$ khi các chiều liên kết bị chặn, trong khi mảng đầy đủ tăng theo hàm mũ. Không phải tensor nào cũng có chiều liên kết nhỏ; với một tensor tổng quát, các chiều liên kết cần thiết tăng theo hàm mũ khi tiến về giữa chuỗi.

### Tính một MPS: ý tưởng TT-SVD

Cho một mảng đầy đủ, có thể tính một MPS bằng các SVD lặp lại của các phép trải phẳng. Phác thảo, cho $n$ vị trí, mỗi vị trí $d$ giá trị:

1. Định dạng lại $T$ thành một ma trận $d\times d^{n-1}$ (hàng $i_1$, cột $i_2\cdots i_n$). Tính SVD $U\Sigma V^T$ của nó. Gọi $r_1$ là hạng của nó và giữ $r_1$ cột đầu của $U$, một ma trận $d\times r_1$. Hàng $i_1$ của ma trận này là ma trận $1\times r_1$ $A_1[i_1]$.
2. Giữ nhân tử còn lại $\Sigma V^T$, một ma trận $r_1\times d^{n-1}$. Định dạng lại nó thành một ma trận $(r_1d)\times d^{n-2}$ (hàng $(a_1,i_2)$). SVD của nó cho $r_2$ và các ma trận $A_2[i_2]$.
3. Lặp lại cho đến vị trí cuối, có các ma trận là phần dư cuối cùng.

:::theorem TT-SVD (Oseledets, 2011)
Quy trình trên tạo ra một MPS chính xác có chiều liên kết $r_k$ bằng hạng của phép trải phẳng của $T$ nhóm các vị trí $1,\dots,k$ đối với các vị trí $k+1,\dots,n$. Nếu tại mỗi bước các giá trị kỳ dị dưới một ngưỡng bị loại bỏ, với phần bị loại có chuẩn Frobenius $\varepsilon_k$ ở bước $k$, thì MPS thu được sai khác $T$ không quá $\sqrt{\varepsilon_1^2+\cdots+\varepsilon_{n-1}^2}$ theo chuẩn Frobenius. Ta phát biểu điều này mà không chứng minh; xem I. Oseledets, "Tensor-train decomposition", SIAM Journal on Scientific Computing 33 (2011).

Bước cắt cụt dùng tính tối ưu của [xấp xỉ hạng thấp](#lowrank) tại mỗi phép trải phẳng.

:::check
MPS chiều liên kết 2 của tensor đẳng thức trên 10 vị trí nhị phân lưu bao nhiêu số?
Dùng $8n-8$.
$8\cdot10-8=72$, so với $2^{10}=1024$ phần tử trong mảng đầy đủ.
72

:::exercise
Kiểm tra rằng MPS với $A_1[0]=\begin{bmatrix}1&0\end{bmatrix}$, $A_1[1]=\begin{bmatrix}0&1\end{bmatrix}$, $A_2[0]=I_2$, $A_2[1]=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, $A_3[0]=\begin{bmatrix}0\\1\end{bmatrix}$, $A_3[1]=\begin{bmatrix}1\\0\end{bmatrix}$ biểu diễn $W$, với $W_{100}=W_{010}=W_{001}=1$ và mọi phần tử khác bằng 0.
Chỉ số liên kết ghi lại việc đã thấy một số 1 (giá trị 1) hay chưa (giá trị 0); $A_3$ chỉ chấp nhận "tổng cộng đúng một số 1".
$W_{100}=\begin{bmatrix}0&1\end{bmatrix}I_2\begin{bmatrix}0\\1\end{bmatrix}=1$. $W_{010}$: $\begin{bmatrix}1&0\end{bmatrix}\begin{bmatrix}0&1\\0&0\end{bmatrix}=\begin{bmatrix}0&1\end{bmatrix}$, nhân với $\begin{bmatrix}0\\1\end{bmatrix}$ cho 1. $W_{001}=\begin{bmatrix}1&0\end{bmatrix}I_2\begin{bmatrix}1\\0\end{bmatrix}=1$. $W_{000}=\begin{bmatrix}1&0\end{bmatrix}\begin{bmatrix}0\\1\end{bmatrix}=0$. $W_{110}$: $\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}0&1\\0&0\end{bmatrix}=\begin{bmatrix}0&0\end{bmatrix}$, nên bằng 0, và tương tự $W_{111}=0$. $W_{101}=\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=0$. $W_{011}$: $\begin{bmatrix}0&1\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}=0$. Cả tám phần tử đều khớp.

:::exercise
Thực hiện nhẩm TT-SVD chính xác trên tensor đẳng thức $G$ trên ba vị trí nhị phân. Nó tạo ra các chiều liên kết $r_1$ và $r_2$ nào, và vì sao?
Theo định lý, $r_k$ là hạng của phép trải phẳng nhóm các vị trí $1..k$ đối với phần còn lại.
Phép trải phẳng của các vị trí $\{1\}$ đối với $\{2,3\}$ là $\begin{bmatrix}1&0&0&0\\0&0&0&1\end{bmatrix}$, hạng 2, nên $r_1=2$. Phép trải phẳng của $\{1,2\}$ đối với $\{3\}$ có các hàng đánh chỉ số bởi $i_1i_2=00,01,10,11$ và các cột bởi $i_3$; các hàng khác không của nó là $00\mapsto(1,0)$ và $11\mapsto(0,1)$, nên hạng của nó là 2 và $r_2=2$. Điều này khớp với MPS dựng bằng tay ở trên.

### Tóm tắt

- Một MPS viết mỗi phần tử thành một tích $A_1[i_1]A_2[i_2]\cdots A_n[i_n]$ của các ma trận; sơ đồ của nó là một chuỗi với các chiều liên kết $r_1,\dots,r_{n-1}$.
- Tensor đẳng thức trên $n$ vị trí nhị phân có một MPS với mọi chiều liên kết bằng 2.
- Lượng lưu trữ là $d(2r+(n-2)r^2)$ số với chiều liên kết hằng $r$, tuyến tính theo $n$.
- TT-SVD tính một MPS bằng các SVD liên tiếp của các phép trải phẳng, với $r_k$ bằng một hạng trải phẳng.

Bài giảng tiếp theo chứng minh phát biểu tổng quát đứng sau các ví dụ này: một hạng trải phẳng không quá tích các chiều liên kết bị cắt.

## Cận theo lát cắt | cutbound | The cut bound | Elementary proof

Bài giảng này chứng minh công cụ cận dưới cơ bản cho mạng tensor: qua bất kỳ lát cắt nào của mạng, hạng của phép trải phẳng tương ứng không quá tích các chiều của các liên kết đi qua lát cắt. Bài kết hợp [trải phẳng](#flatten), [chiều liên kết](#bonds) và các ví dụ về [trạng thái tích ma trận](#mps). Kết quả là toán học tiêu chuẩn, đã được xác lập, và chứng minh chỉ dùng sự kiện rằng tổng của $N$ ma trận hạng không quá 1 có hạng không quá $N$.

### Mạng và lát cắt

:::note Ký hiệu
- $(i_v)_{v\in V}$ là một họ: mỗi phần tử $v$ của $V$ có một chỉ số $i_v$.
- $\prod_{v\in V}$ nhân các thừa số, mỗi $v$ trong $V$ cho một thừa số.
- $e\ni v$ nói rằng cạnh $e$ có $v$ là một đầu mút. Đó là $v\in e$ đọc từ phải sang trái.
- $V\setminus S$ là tập các phần tử của $V$ không thuộc $S$.

:::definition Mạng tensor
Một **mạng tensor** gồm một đồ thị hữu hạn với tập đỉnh $V$ (các vị trí) và tập cạnh $E$ (các liên kết), một chiều liên kết $r_e$ cho mỗi cạnh $e$, và tại mỗi vị trí $v$ một mảng $N^{(v)}$. Mảng tại $v$ có một chỉ số mở $i_v$ (chân vật lý của nó) và một chỉ số liên kết $a_e$ cho mỗi cạnh $e$ tại $v$. Mạng biểu diễn tensor
$T_{(i_v)_{v\in V}}=\sum_{(a_e)_{e\in E}}\;\prod_{v\in V}N^{(v)}_{i_v,\,(a_e)_{e\ni v}},$
trong đó mỗi $a_e$ chạy trên $\{1,\dots,r_e\}$.

:::definition Lát cắt và cạnh đi qua
Một **lát cắt** là một cách chia các vị trí thành hai tập khác rỗng $S$ và $\bar S=V\setminus S$. Một cạnh **đi qua** lát cắt nếu nó có một đầu trong $S$ và đầu kia trong $\bar S$; ký hiệu $\partial S$ là tập các cạnh đi qua. **Phép trải phẳng qua lát cắt**, $T_{(S\mid\bar S)}$, là ma trận có các hàng được đánh chỉ số bởi các chỉ số mở tại các vị trí trong $S$ và các cột được đánh chỉ số bởi các chỉ số mở tại các vị trí trong $\bar S$.

### Định lý

:::theorem Cận theo lát cắt
Với mọi mạng tensor và mọi lát cắt $(S,\bar S)$,
$\operatorname{rank}T_{(S\mid\bar S)}\le\prod_{e\in\partial S}r_e,\qquad\text{equivalently}\qquad\log_2\operatorname{rank}T_{(S\mid\bar S)}\le\sum_{e\in\partial S}\log_2r_e.$

:::proof
Chia các chỉ số liên kết thành ba nhóm: các chỉ số trên cạnh nằm trong $S$, các chỉ số trên cạnh nằm trong $\bar S$, và các chỉ số trên cạnh đi qua. Viết $\beta=(a_e)_{e\in\partial S}$ cho một cách gán giá trị cho các liên kết đi qua; có $\prod_{e\in\partial S}r_e$ cách gán như vậy. Cố định $\beta$. Mọi nhân tử $N^{(v)}$ với $v\in S$ chỉ phụ thuộc vào các chỉ số mở trong $S$, các liên kết bên trong $S$, và $\beta$. Vì vậy tổng theo các liên kết bên trong $S$ của tích các nhân tử này là một hàm $X_\beta$ chỉ của các chỉ số mở trong $S$. Tương tự, các nhân tử tại các vị trí của $\bar S$ cho một hàm $Y_\beta$ chỉ của các chỉ số mở trong $\bar S$. Tổng định nghĩa được nhóm lại thành $T=\sum_\beta X_\beta\otimes Y_\beta$. Như một ma trận có hàng đánh chỉ số bởi $S$ và cột bởi $\bar S$, mỗi số hạng $X_\beta\otimes Y_\beta$ là một vectơ cột nhân với một vectơ hàng, nên có hạng không quá 1. Tổng của $\prod_{e\in\partial S}r_e$ ma trận hạng không quá 1 có hạng không quá $\prod_{e\in\partial S}r_e$.

Dạng logarit nói rằng: số bit của hạng qua một lát cắt không quá số bit của các liên kết đi qua nó. Đọc theo chiều ngược lại, định lý là một cận dưới về tài nguyên. Nếu một tensor có hạng trải phẳng $R$ qua một lát cắt, thì mọi mạng biểu diễn chính xác tensor đó phải có $\prod_{e\in\partial S}r_e\ge R$ với lát cắt đó. Với một MPS, lát cắt giữa các vị trí $1,\dots,k$ và $k+1,\dots,n$ chỉ đi qua liên kết $k$, nên $r_k$ ít nhất bằng hạng của phép trải phẳng đó. TT-SVD trong [bài giảng về MPS](#mps) đạt được cận này.

### Ví dụ chi tiết: tam giác ba vị trí

Xét ba vị trí $A,B,C$ nối thành tam giác bởi các liên kết $AB$, $BC$, $CA$, mỗi liên kết có chiều 2. Mỗi vị trí giữ nhãn của hai liên kết của nó làm chỉ số mở. Vị trí $A$ có chỉ số mở $(a,c)$, với $a$ là nhãn trên liên kết $AB$ và $c$ là nhãn trên liên kết $CA$; vị trí $B$ có $(a',b)$; vị trí $C$ có $(b',c')$. Mỗi mảng nút bằng 1 khi chỉ số mở của nó bằng cặp nhãn liên kết của nó và bằng 0 trong các trường hợp khác. Lấy tổng theo các nhãn liên kết ta được

$$T_{(a,c),(a',b),(b',c')}=[a=a']\,[b=b']\,[c=c'],$$

trong đó $[\,\cdot\,]$ bằng 1 nếu điều kiện đúng và bằng 0 nếu ngược lại. Đây là tam giác ba dây nối trong [ánh xạ cục bộ và dây nối](#wires): $E_2$ trên mỗi cặp vị trí.

**Lát cắt $\{A\}\mid\{B,C\}$.** Các cạnh đi qua là $AB$ và $CA$, nên cận là $2\cdot2=4$. Phép trải phẳng có 4 hàng, đánh chỉ số bởi $(a,c)$, và $4\cdot4=16$ cột, đánh chỉ số bởi $(a',b,b',c')$. Hàng $(a,c)$ có số 1 đúng tại các cột với $a'=a$, $c'=c$ và $b=b'$. Có hai cột như vậy ($b=b'=0$ và $b=b'=1$). Các hàng khác nhau có các số 1 nằm trong các tập cột rời nhau, và mọi hàng đều khác không, nên bốn hàng độc lập tuyến tính và hạng bằng 4. **Cận đạt được.**

**Tính chặt.** Bỏ liên kết $BC$ và thay nút tại $A$ bằng ánh xạ cục bộ trong [ánh xạ cục bộ và dây nối](#wires), chỉ giữ các cặp khớp $a=c$ và xuất ra nhãn đó. Mạng giờ biểu diễn tensor đẳng thức ba vị trí $G$ với $d=2$. Lát cắt $\{A\}\mid\{B,C\}$ vẫn đi qua hai liên kết có chiều 2, nên cận là 4, nhưng $\operatorname{rank}G_{(A\mid BC)}=2$. Lát cắt $\{B\}\mid\{A,C\}$ chỉ đi qua liên kết $AB$, cho cận 2, bằng với hạng. Cận là một bất đẳng thức: chặt với một số lát cắt và một số mạng, ngặt với những trường hợp khác.

| mạng | lát cắt | liên kết đi qua | cận | hạng thực tế |
|---|---|---|---|---|
| tam giác dây nối | $A\mid BC$ | $AB$, $CA$ | 4 | 4 |
| đẳng thức qua $A$ | $A\mid BC$ | $AB$, $CA$ | 4 | 2 |
| đẳng thức qua $A$ | $B\mid AC$ | $AB$ | 2 | 2 |

### Một mạng, không phải tổng các mạng

Chứng minh đã dùng cấu trúc của một mạng duy nhất: một đồ thị, một tổng theo các nhãn liên kết. Nếu một tensor được viết thành tổng $T=T^{(1)}+T^{(2)}$ của hai mạng, mỗi mạng thỏa cận theo lát cắt với tích $P$, thì tính dưới cộng tính của hạng ma trận chỉ cho $\operatorname{rank}T_{(S\mid\bar S)}\le2P$. Với nhiều số hạng, cận còn yếu đi nữa. Các cận dưới cho tổng các mạng, và cho các xấp xỉ như trong [hạng biên](#border), cần nhiều hơn lập luận của bài giảng này. [Vì sao một lát cắt là không đủ](#cuts) quay lại điểm này trong giai đoạn 10.

:::check
Một mạng tam giác có các liên kết $AB$, $BC$, $CA$ có chiều 2, 3 và 5. Cận theo lát cắt cho lát cắt $\{A\}\mid\{B,C\}$ là bao nhiêu?
Nhân các chiều của những liên kết có đúng một đầu tại $A$.
Các liên kết đi qua là $AB$ (chiều 2) và $CA$ (chiều 5), nên cận là $2\cdot5=10$.
10

:::exercise
Một MPS trên bốn vị trí có các chiều liên kết $r_1,r_2,r_3$ (liên kết $k$ nối các vị trí $k$ và $k+1$). Cho biết cận theo lát cắt cho các lát cắt $\{1,2\}\mid\{3,4\}$ và $\{1,3\}\mid\{2,4\}$.
Liệt kê các cạnh có một đầu ở mỗi phía.
Với $\{1,2\}\mid\{3,4\}$ chỉ liên kết 2 đi qua, nên cận là $r_2$. Với $\{1,3\}\mid\{2,4\}$ các liên kết $1$–$2$, $2$–$3$ và $3$–$4$ đều đi qua, nên cận là $r_1r_2r_3$. Các lát cắt không liên tiếp trên chuỗi đi qua nhiều liên kết hơn và cho cận yếu hơn.

:::exercise
Chứng minh rằng cận theo lát cắt đạt được với tensor đẳng thức trên $n$ vị trí nhị phân, viết dưới dạng MPS với mọi chiều liên kết bằng 2, cho mọi lát cắt liên tiếp $\{1,\dots,k\}\mid\{k+1,\dots,n\}$ với $1\le k\le n-1$.
Cận là 2; tính trực tiếp hạng của phép trải phẳng.
Lát cắt chỉ đi qua liên kết $k$, có chiều 2, nên hạng không quá 2. Phép trải phẳng có các hàng đánh chỉ số bởi $i_1\cdots i_k$ và các cột bởi $i_{k+1}\cdots i_n$. Chỉ hàng $0\cdots0$ (có số 1 ở cột $0\cdots0$) và hàng $1\cdots1$ (có số 1 ở cột $1\cdots1$) là khác không, và chúng độc lập tuyến tính. Vậy hạng bằng 2 và cận đạt được.

### Tóm tắt

- Với một mạng tensor và một lát cắt bất kỳ, hạng trải phẳng qua lát cắt không quá tích các chiều của các liên kết đi qua.
- Tính bằng bit: $\log_2$ của hạng trải phẳng không quá tổng các $\log_2r_e$ trên các liên kết đi qua.
- Đọc theo chiều ngược lại, một hạng trải phẳng lớn buộc phải có các liên kết lớn trong mọi mạng biểu diễn chính xác tensor đó.
- Cận có thể đạt được (tam giác dây nối) hoặc ngặt (tensor đẳng thức qua vị trí thực hiện việc so khớp), và nó không áp dụng trực tiếp cho tổng các mạng.

Các chặng tiếp theo rời tensor để sang lý thuyết số và đại số trừu tượng; chặng 10 quay lại cận theo lát cắt và hỏi phần nào của nó còn đúng đối với tổng và xấp xỉ.
