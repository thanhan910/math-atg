# 10. Hình học tensor số học | Hai sai số, hạng qua lát cắt, cận phẳng và phép dựng chính xác trên tam giác

## Hình học tensor số học đặt ra câu hỏi gì | atgintro | What arithmetic tensor geometry asks | Model definitions

Ba vị trí có thể chia sẻ năm bit với chi phí dây dưới mười đơn vị không? [Có, bằng ba dây chín giá trị](#triangle-rate). Bây giờ cho phép cộng nhiều mạng và chấp nhận hai loại sai số rất khác nhau. Chi phí có thể giảm tới đâu? Đó là câu hỏi trong [bản thảo ATG](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026).

### Chọn lộ trình

- **Theo dõi chứng minh.** Ôn [định thức con](#minors), [chuẩn Frobenius](#norms), [tính chia hết](#residues) và [giới hạn](#growth). Bắt đầu từ [ma trận đơn vị](#errors), rồi mở rộng sang [một lát cắt cố định](#onecut).
- **Dựng mô hình tam giác.** Ôn [tensor nhân ma trận](#mmtensor), [hạng dưới](#subrank) và [dây nối](#wires). Khảo sát [độ rộng hình chiếu](#geometry), rồi thử [ba ánh xạ cục bộ](#triangle-rate).
- **Đọc bản thảo.** So sánh [lát cắt](#cuts) với [điểm phổ](#spectral). Để tìm hiểu ứng dụng trên trường số, xem lại [chỗ](#places) và [độ cao](#heights), rồi dùng [bảng hướng dẫn đọc](#reading).

### Lộ trình nâng cao

- **Hình học và độ phức tạp.** [Hình chiếu Gauss](#gaussian) → [đối ngẫu Strassen](#duality) → [phiếm hàm lượng tử](#quantum) → [nhân ma trận](#omega).
- **Số học và chu kỳ.** [Ađen](#adeles) → [độ cao tensor](#tensor-height) → [so sánh địa phương](#adelic-gap) → [chu kỳ](#periods) và [cấu trúc Hodge](#hodge) → [tensor hữu tỉ kiểu (1,1)](#rational-hodge).
- **Đọc một khẳng định.** Bắt đầu từ [độc lập đại số](#alg-independence) cho [Schanuel](#schanuel), [phân tích thừa số nguyên tố](#primes) cho [abc](#abc), hoặc [điểm hữu tỉ](#mordell) cho [BSD](#bsd).

### Ba hướng luyện chứng minh

- **Chi phí dây nối.** Tìm [chi phí chính xác trên đường thẳng](#line-cost), rồi chứng minh [cận trong mặt phẳng khi dùng chung cấu hình dây](#shared-layout). Xác định bước nào cần giả thiết cấu hình chung.
- **Hạng và hạng dưới.** Khôi phục các lũy thừa của W bằng [nội suy](#interpolation). Dùng [bổ đề đường chéo](#slice-rank) và [xâu nhị phân](#w-entropy) để chứng minh tốc độ tăng theo hàm mũ khi trích đường chéo nhỏ hơn tốc độ tăng của hạng.
- **Số học địa phương.** Dựng [một số hữu tỉ tại nhiều chỗ](#weak-approximation), đếm [nghiệm theo môđun lũy thừa nguyên tố](#kernel-counts), rồi dùng [định thức con và độ cao](#rank-drop) để chặn các số nguyên tố làm giảm hạng tại một lát cắt.

### Mục tiêu: các chỉ số chung tại các vị trí trong mặt phẳng

:::note Ký hiệu
- $|I|$ là số phần tử của tập $I$.
- $\bigotimes_{x\in I}e_j$ là tích tensor có một thừa số $e_j$ cho mỗi vị trí $x$ trong $I$. Với ba vị trí, nó là $e_j\otimes e_j\otimes e_j$.

:::definition Vị trí, chỉ số chung và tensor mục tiêu
Cố định một tập hữu hạn $S$ các điểm (**vị trí**, site) trong mặt phẳng. Một **chỉ số chung** (shared label) cỡ $d$ trên một tập con khác rỗng $I\subseteq S$ là tensor $D_I(d)=\sum_{j=1}^d\bigotimes_{x\in I}e_j$: mọi vị trí trong $I$ mang cùng một chỉ số $j$. Khi $|I|=2$ nó là một **dây nối** (wire), và mảng hệ số của nó là ma trận đơn vị $I_d$ ([bài giảng về dây nối](#wires)). **Mục tiêu** $Y$ là tích tensor của các chỉ số chung độc lập, được nhóm theo vị trí.

Với hai vị trí cách nhau một đơn vị, một chỉ số đơn lẻ cỡ $d$ là ma trận đơn vị $I_d$. Với ba vị trí, một chỉ số đơn lẻ là tensor bằng nhau ba vị trí, có phần tử tại $(a,b,c)$ bằng 1 khi $a=b=c$ và bằng 0 trong các trường hợp còn lại.

### Ba thành phần của phép xấp xỉ

Mô hình hỏi $Y^{\otimes n}$ ($n$ bản sao độc lập, [tích tensor](#tensor)) có thể được xấp xỉ với chi phí thấp đến mức nào. Một phép xấp xỉ là một phân tích

$$Y^{\otimes n}=Z_n+G_n+L_n$$

gồm ba phần, mỗi phần có nhiệm vụ riêng ([bài giảng về sai số](#errors)):

| Phần | Yêu cầu | Đo tại |
|---|---|---|
| $Z_n$ | tổng của $m_n$ số hạng rẻ; $2^{b_n}Z_n$ có các phần tử nguyên | chi phí (hình học) |
| $G_n$ | các phần tử nguyên, tất cả chia hết cho $2^{q_n}$ | chỗ 2 |
| $L_n$ | chuẩn Frobenius tương đối nhỏ $\lVert L_n\rVert_F/\lVert Y\rVert_F^n$ | chỗ $\infty$ |

Mỗi số hạng của $Z_n$ là một tích các dây nối giữa các cặp vị trí, tiếp theo là một ánh xạ tuyến tính riêng tại mỗi vị trí ([ánh xạ cục bộ](#wires)). Các điều kiện tiệm cận trong [bài giảng về mặt phẳng](#planar) là

$$\frac{b_n}{q_n}\to0,\qquad\frac{\lVert L_n\rVert_F}{\lVert Y\rVert_F^n}\to0,\qquad\frac{\log_2 m_n}{n}\to0.$$

Sai số số học $G_n$ nhỏ theo nghĩa 2-adic và có thể rất lớn trên trục số thực. Sai số thông thường $L_n$ nhỏ trên trục số thực và có thể lớn theo nghĩa 2-adic. Đây là tình huống "nhỏ tại một số chỗ, lớn tại các chỗ khác" trong bài giảng về độ cao.

### Chi phí: hình học

:::definition Chi phí của một số hạng và trọng số của một chỉ số (theo bản thảo)
Một dây nối cỡ $r$ giữa hai vị trí cách nhau $\ell$ có chi phí $\ell\log_2 r$. Chi phí của một tích các dây nối là tổng các chi phí này; chi phí $C_n$ của $Z_n$ là chi phí **lớn nhất** trong số $m_n$ số hạng của nó. Một chỉ số chung cỡ $d$ trên $I$ có **trọng số** $w=\tfrac12\operatorname{perimeter}(\operatorname{hull}(I))\log_2 d$, và trọng số $w(Y)$ của một tích bằng tổng trọng số của các chỉ số của nó ([bài giảng về hình học](#geometry)).

Với một dây nối, nửa chu vi của đoạn thẳng là độ dài của nó, nên trọng số của một dây nối bằng chi phí của nó. Với ba vị trí tại các đỉnh của một tam giác đều cạnh đơn vị, một chỉ số có $2^n$ giá trị có trọng số $\tfrac32n$, trong khi cách dựng chính xác bằng [hai dây nối](#wires) có chi phí $2n$.

### Điều gì được chứng minh và điều gì được thuật lại

:::claim Định lý chính của bản thảo
Phần tóm tắt của bản thảo phát biểu rằng dưới các điều kiện trên, có một tích dây nối trong $Z_n$ có chi phí ít nhất $nw(Y)-o(n)$; với $n$ bit được chia sẻ tại các đỉnh của một tam giác đều cạnh đơn vị, điều này cho ít nhất $3n/2-o(n)$. Phần tóm tắt cũng phát biểu rằng cận này được áp dụng cho phép xấp xỉ đồng thời tại các chỗ archimedes và tại các chỗ nằm trên một số nguyên tố cố định ([paper.pdf](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf), phần tóm tắt và Hệ quả 1.2). Khóa học này không kiểm chứng các phát biểu đó.

:::note Những điều ta chứng minh được ở đây
[Chứng minh cho một lát cắt](#onecut) suy ra Định lý 2.1 bằng cách chọn một khối đơn vị. [Bài về tam giác](#triangle-rate) chứng minh chi phí tiệm cận tối ưu cho một số hạng chính xác. [Bài về điểm phổ](#spectral) suy ra cận tiệm cận tổng quát với giả thiết Định lý 1.1 đúng.

| Được chứng minh trong khóa học này | Định nghĩa từ bản thảo | Khẳng định của bản thảo không được kiểm chứng ở đây |
|---|---|---|
| Cận hạng hai vị trí: [loss](#loss), [lower](#lower), [compare](#compare) | Trọng số bao lồi $\tfrac12\operatorname{perimeter}\cdot\log_2 d$ ([geometry](#geometry)) | Cận dưới trong mặt phẳng $nw(Y)-o(n)$ ([planar](#planar)) |
| Phép "gần như gian lận" hạng một và chi phí mẫu số của nó ([errors](#errors)) | Chi phí của một số hạng: tổng của độ dài nhân $\log_2$ cỡ; $C_n$ là giá trị lớn nhất trên các số hạng | Cận cho tam giác $3n/2-o(n)$ với tổng có sai số |
| Các số hạng khác nhau có thể chi phối các lát cắt khác nhau ([ví dụ](#cuts)) | Ba điều kiện tiệm cận về $b_n/q_n$, $L_n$, $m_n$ | Ứng dụng cho phép xấp xỉ tại nhiều chỗ |

```mermaid
flowchart LR
S1["Chặng 1-2: hạng, định thức con, chuẩn"] --> P["Chứng minh hai vị trí"]
S3["Chặng 3-4: tensor, trải phẳng"] --> M["Mô hình ATG"]
S5["Chặng 5: dây nối, ánh xạ cục bộ"] --> M
S7["Chặng 7: tính chia hết"] --> P
S8["Chặng 8: độ lớn 2-adic"] --> P
S9["Chặng 9: chỗ, độ cao"] --> M
P --> M
M --> C["Định lý trong mặt phẳng được thuật lại"]
```

:::check
Một chỉ số 4 giá trị được chia sẻ bởi hai vị trí cách nhau 3. Trọng số của nó bằng bao nhiêu?
Với hai vị trí, nửa chu vi bằng khoảng cách.
Trọng số là $3\cdot\log_2 4=3\cdot2=6$.
6

:::exercise
Một mục tiêu trên tam giác đều cạnh đơn vị với các đỉnh A, B, C là tích của một dây nối nhị phân giữa A và B và một chỉ số 4 giá trị được chia sẻ bởi A, B và C. Tính $w(Y)$ và $w(Y^{\otimes n})$.
Trọng số cộng được qua các chỉ số độc lập; tam giác có chu vi 3.
Dây nối đóng góp $1\cdot\log_2 2=1$. Chỉ số trên tam giác đóng góp $\tfrac32\cdot\log_2 4=3$. Vậy $w(Y)=4$ và $w(Y^{\otimes n})=4n$.

:::exercise
Chứng tỏ rằng khóa học chứng minh phát biểu trong mặt phẳng ở trường hợp hai vị trí: hai vị trí cách nhau một đơn vị, $Y=I_2$, nên $Y^{\otimes n}=I_{2^n}$ và $w(Y)=1$.
Một tích các dây nối cỡ $r_1,\dots,r_k$ giữa hai vị trí là một ma trận đơn vị cỡ $\prod r_i$, và các ánh xạ cục bộ không làm tăng hạng.
Một số hạng có các dây nối cỡ $r_1,\dots,r_k$ có chi phí $\sum\log_2r_i$, và hạng của nó không quá $\prod r_i=2^{\text{chi phí}}\le2^{C_n}$. Hạng có tính dưới cộng tính, nên $\operatorname{rank}Z_n\le m_n2^{C_n}$. [Bài giảng so sánh](#compare) chỉ ra $\operatorname{rank}Z_n/2^n\to1$ dưới các điều kiện đã nêu, nên $\log_2\operatorname{rank}Z_n=n+o(1)$ với $n$ lớn. Do đó $C_n\ge n+o(1)-\log_2m_n=n-o(n)=nw(Y)-o(n)$.

### Tóm tắt

- Mục tiêu $Y$ là tích các chỉ số chung tại các vị trí trong mặt phẳng; ta nghiên cứu $n$ bản sao $Y^{\otimes n}$.
- Một phép xấp xỉ $Y^{\otimes n}=Z_n+G_n+L_n$ có một phần rẻ, một sai số chia hết cho $2^{q_n}$, và một sai số nhỏ theo chuẩn Frobenius.
- Chi phí mang tính hình học: độ dài nhân $\log_2$ cỡ cho mỗi dây nối, lấy giá trị lớn nhất trên các số hạng; trọng số dùng nửa chu vi của một bao lồi.
- Ta chứng minh định lý cho một lát cắt và kết quả trên tam giác với một số hạng. Cận dưới tổng quát trong mặt phẳng vẫn là khẳng định của bản thảo.

Bài giảng tiếp theo bắt đầu chứng minh cho hai vị trí với phân tích $I=Z+G+L$ cho một ma trận đơn lẻ.

## Hai loại sai số, một ma trận đơn vị | errors | Two errors, one identity | Worked model

Giả sử ta muốn tái tạo một chỉ số chung bằng một ma trận có hạng nhỏ. Nếu ta chấp nhận nhiễu đo thông thường và đồng thời bỏ qua các bội của một lũy thừa lớn của hai, liệu ta có thể xoay xở chỉ với hạng một?

### Giao cho mỗi chữ cái một nhiệm vụ

$$I_d=Z+G+L.$$

Ứng viên của ta là $Z$. Ta yêu cầu $2^b Z$ có các phần tử nguyên. Các phần tử như vậy của $Z$ là **số hữu tỉ nhị phân** (dyadic rational), các phân số có mẫu là lũy thừa của hai. Số nguyên không âm $b$ giới hạn số chữ số nhị phân sau dấu phẩy.

Sai số số học $G$ có các phần tử nguyên chia hết cho $2^q$, với số nguyên $q\ge1$. Mỗi phần tử có giá trị tuyệt đối 2-adic không quá $2^{-q}$. Nó có thể rất lớn khi đo bằng thước. Sai số thông thường $L$ phải có độ lớn tương đối nhỏ $\epsilon=\Vert L\Vert_F/\sqrt d$. Nó có thể lớn trong metric 2-adic.

### Một cách dựng gần như gian lận

Đặt $M=2^q$. Hãy kiểm tra riêng từng phần tử trong bốn phần tử của đẳng thức sau.

$$\begin{bmatrix}1&1/M\\M&1\end{bmatrix}+\begin{bmatrix}0&0\\-M&0\end{bmatrix}+\begin{bmatrix}0&-1/M\\0&0\end{bmatrix}=I_2.$$

Ma trận thứ nhất có hạng một vì cột thứ nhất bằng $M$ lần cột thứ hai. Phần tử góc dưới bên trái được triệt tiêu bởi một sai số số học được phép. Phần tử góc trên bên phải được triệt tiêu bởi một sai số thông thường có chuẩn $1/M$. Điều đó có vẻ hứa hẹn cho đến khi ta hỏi ma trận thứ nhất phải được viết chính xác đến mức nào.

```lab
errors
```

### Vì sao phải kiểm soát mẫu số?

Khử mẫu của phần tử $1/M$ đòi hỏi $b\ge q$. Muốn sai số thông thường nhỏ hơn trong họ này thì cần thêm chữ số nhị phân sau dấu phẩy. Chế độ mà ta sẽ chứng minh một cận đòi hỏi $b/q\to0$. Ví dụ này vi phạm đúng giả thiết đó.

:::check
Với $M=128$, giá trị nhỏ nhất có thể của $b$ là bao nhiêu?
Viết 128 dưới dạng lũy thừa của hai.
Vì $128=2^7$, khử mẫu phần tử góc trên bên phải cần bảy chữ số sau dấu phẩy.
7

:::exercise
Nếu bỏ ràng buộc về ngân sách, ta có thể biến điều này thành một phản ví dụ với số chiều tăng dần không?
Đặt các bản sao giống hệt nhau dọc theo đường chéo và số không ở các chỗ khác.
Với $k$ khối, $d=2k$ và hạng bằng $k$. Bình phương chuẩn của $L$ là $k/M^2$, nên sai số tương đối vẫn là $1/(M\sqrt2)$. Cho cả $k$ và $q$ tăng. Tỉ lệ hạng vẫn là một nửa.

## Bước 1 · Đếm số chiều bị mất | loss | Step 1 · Count lost directions | Elementary proof

Mục tiêu của ta là chứng tỏ hạng $R$ của $Z$ gần bằng $d$ khi sai số tương đối và tỉ số ngân sách chữ số sau dấu phẩy đều nhỏ. Ta bắt đầu bằng cách đưa sai số số học trở lại vào ứng viên.

### Nhóm lại trước khi ước lượng

$$B=I_d-L=Z+G,\quad s=\operatorname{rank} B.$$

Tạm thời bỏ qua vế phải. Đặt $\epsilon=\Vert L\Vert_F/\sqrt d<1$. Ta muốn một cận dưới cho $s$. Mỗi vectơ $v$ trong hạt nhân của $B$ thỏa $v-Lv=0$, nên $Lv=v$. Mọi hướng mà ma trận mới đánh mất phải được sai số tái tạo hoàn toàn.

### Trả một đơn vị cho mỗi hướng

Theo [định lý hạng–số chiều hạt nhân](#rank), hạt nhân có số chiều $d-s$. Chọn các vectơ đơn vị vuông góc với nhau sinh ra nó và bổ sung thành một cơ sở trực chuẩn của toàn không gian. Điều này làm được bằng cách lần lượt trừ đi các hình chiếu lên các vectơ trước đó và chuẩn hóa các phần dư khác không.

Với $d-s$ vectơ cơ sở đầu tiên, bình phương độ dài đầu ra qua $L$ bằng một. Các vectơ còn lại đóng góp các lượng không âm. Theo [công thức cơ sở cho chuẩn Frobenius](#norms),

$$d-s\le\sum_{j=1}^d\Vert Lu_j\Vert^2=\Vert L\Vert_F^2=\epsilon^2d.$$

Biến đổi lại ta được $s\ge(1-\epsilon^2)d$. Nói riêng $s>0$. Ta có thể chọn một định thức con vuông khác không cỡ $s$. Gọi ma trận của nó là $B_*$ và định thức của nó là $D$.

### Dừng lại ở chỗ hổng

Nếu $d=100$ và $\epsilon=0.2$ thì ít nhất 96 chiều còn lại trong $B$. Ở giai đoạn này vẫn có khả năng $G$ đóng góp phần lớn hạng đó. Ta cần một lập luận khác để chuyển thông tin sang $Z$.

:::check
Với $d=400$ và $\epsilon=0.1$, hạng tối thiểu được bảo đảm của $B$ là bao nhiêu?
Bình phương sai số tương đối trước khi nhân với số chiều.
Mất nhiều nhất $400\cdot0.01=4$ hướng. Còn lại ít nhất 396.
396

:::exercise
Chứng tỏ rằng ước lượng có thể là chặt khi $d-s$ là một số nguyên được chọn nhỏ hơn $d$.
Thử một sai số chéo có các phần tử bằng không hoặc một.
Đặt các số một ở $d-s$ phần tử đường chéo đầu tiên của $L$ và số không ở các chỗ khác. Khi đó $B$ có hạng $s$ và bình phương chuẩn sai số bằng $d-s$. Mọi bất đẳng thức trong phép đếm đều là đẳng thức.

## Bước 2 · Tính chia hết cho cận dưới | lower | Step 2 · Divisibility forces size | Elementary proof

Một bội nguyên khác không của tám có độ lớn thông thường ít nhất là tám. Ta sẽ áp dụng nhận xét nhỏ này cho một định thức. Phần khó là đếm xem có bao nhiêu lũy thừa của hai chia hết nó.

### Khử mẫu trước

:::note Ký hiệu
- Dấu sao chỉ phần được chọn của một ma trận. $B_*$, $Z_*$ và $G_*$ là các ma trận $s\times s$ còn lại sau khi giữ cùng $s$ hàng và $s$ cột của $B$, $Z$ và $G$. Như trong [bài giảng trước](#loss), $D=\det B_*$.
- Một từ như UUV cho biết mỗi cột lấy từ ma trận nào: cột $1$ và $2$ lấy từ $U$, cột $3$ lấy từ $V$.

Dùng cùng các hàng và cột đã chọn ở cả hai vế của $B=Z+G$. Viết $U=2^b Z_*$ và $V=2^b G_*$. Cả hai đều nguyên. Mọi phần tử của $V$ chia hết cho $2^{b+q}$. Nhân cả $s$ cột với cùng một hệ số làm định thức nhân với $2^{bs}$.

$$2^{bs}D=\det(U+V).$$

### Đếm các cột bắt buộc

Trước hết giả sử $R=\operatorname{rank} Z\le s$. Khai triển bằng tính đa tuyến tính theo từng cột. Khi $s=3$ và $R=1$, các lựa chọn UUU, UUV, UVU và VUU triệt tiêu vì hai cột của $U$ phải phụ thuộc tuyến tính. Bốn lựa chọn còn lại đều chứa ít nhất hai cột của $V$.

Tổng quát, bất kỳ nhiều hơn $R$ cột nào của $U$ đều phụ thuộc tuyến tính, vì lấy ma trận con không làm tăng hạng. Do đó mọi số hạng còn lại chứa ít nhất $s-R$ cột của $V$. Rút $2^{b+q}$ ra khỏi mỗi cột đó. Định thức còn lại là số nguyên.

### Sự triệt tiêu không phá hủy tính chia hết

Các số hạng có thể triệt tiêu một phần. Nhưng tổng của các bội của cùng một số nguyên vẫn là bội của số nguyên đó. Ta đã chọn $D\ne0$. Do đó lấy giá trị tuyệt đối ta được

$$2^{bs}|D|\ge 2^{(b+q)(s-R)}.$$

Trừ $bs$ khỏi số mũ ở vế phải ta được $|D|\ge2^{qs-(b+q)R}$. Với $R$ nhỏ đây là một cận dưới lớn. Ở bước tiếp theo, cũng định thức đó sẽ bị ràng buộc từ phía trên.

:::check
Với $s=4$, $R=2$, $b=1$ và $q=5$, số mũ trong cận dưới của $|D|$ sau khi khử mẫu rồi hoàn tác phép nhân bằng bao nhiêu?
Dùng $qs-(b+q)R$.
Tính $5\cdot4-(1+5)2=8$. Do đó $|D|\ge256$.
8

:::exercise
Giả sử $G$ chia hết cho hai, $b=0$, $L=0$ và $Z$ nguyên. Hãy cho một chứng minh thứ hai cho hạng đầy đủ bằng cách rút gọn modulo hai.
Rút gọn $I_d=Z+G$ theo từng phần tử.
Modulo hai, $Z$ là ma trận đơn vị. Định thức nguyên của nó là số lẻ vì đa thức định thức rút gọn thành một. Một số nguyên lẻ thì khác không, nên $Z$ có hạng hữu tỉ đầy đủ.

## Bước 3 · So sánh hai cận | compare | Step 3 · Compare the bounds | Elementary proof

Ta có một thể tích khác không $|D|$ phải lớn nếu hạng của ứng viên nhỏ. Cũng thể tích đó đến từ một ma trận gần như ma trận đơn vị. Điều đó còn chừa lại bao nhiêu khoảng trống?

### Chặn sai số đã chọn

Phần được chọn của ma trận đơn vị có không quá $s$ số một. Các tập hàng và cột được chọn có thể khác nhau, nên bản thân nó không nhất thiết là ma trận đơn vị. Việc chọn ra các phần tử không làm tăng chuẩn Frobenius. Bất đẳng thức tam giác cho

$$\Vert B_*\Vert_F\le\sqrt{s}+\Vert L\Vert_F=\sqrt{s}+\epsilon\sqrt{d}.$$

Áp dụng ước lượng thể tích trong [Đo độ lớn của sai số](#norms). Chia biểu thức cuối cho $\sqrt s$ trước khi nâng lên lũy thừa $s$.

$$|D|\le\left(1+\epsilon\sqrt{d/s}\right)^s.$$

### Lấy cùng một logarit ở hai vế

Kết hợp cận dưới và cận trên rồi lấy logarit cơ số hai ta được

$$qs-(b+q)R\le s\log_2(1+\epsilon\sqrt{d/s}).$$

Chuyển số hạng chứa hạng sang vế phải, chuyển logarit sang vế trái, và chia cho đại lượng dương $q+b$.

$$R\ge s\frac{q-\log_2(1+\epsilon\sqrt{d/s})}{q+b}.$$

Nếu $R>s$ thì bất đẳng thức cuối tự động đúng vì vế phải của nó không quá $s$. Điều này bao quát trường hợp ta đã để sang một bên.

```lab
bound
```

### Chuyển sang một dãy

Chia kết quả cho $d$ và chia cả tử lẫn mẫu của phân số cho $q$. Khi $\epsilon\to0$, Bước 1 kẹp $s/d$ giữa $1-\epsilon^2$ và một. Do đó $d/s\to1$ và logarit dần về không. Vì $q\ge1$, chia logarit cho $q$ vẫn giữ giới hạn đó. Với $b/q\to0$ phân số dần về một. Cận trên $R/d\le1$ hoàn tất phép kẹp.

Với $d=2^n$, từ một lúc nào đó $R>0$ và $\log_2 R=n+\log_2(R/d)=n+o(1)$. Đây là một chứng minh cho hai vị trí chỉ dùng đại số tuyến tính thông thường và tính chia hết của số nguyên.

:::check
Với $d=s=32$, $\epsilon=0$, $q=3$ và $b=1$, công thức này cho cận dưới nào của $R$?
Logarit của một bằng không.
Công thức cho $32\cdot3/4=24$. Đây là một bảo đảm, không phải một cách dựng đạt được 24.
24

:::exercise
Giả sử $Z$ là tổng của $m$ ma trận, mỗi ma trận có hạng không quá $r$. Suy ra một cận dưới cho $r$ và giải thích nó khi $m$ dưới mũ.
Ảnh của tổng nằm trong tổng các ảnh.
Ta có $R\le mr$, nên $r\ge R/m$. Khi $d=2^n$ trong giới hạn trên, $\log_2 r\ge n+o(1)-\log_2 m$. Nếu $\log_2 m=o(n)$, điều này buộc ngân sách hạng lớn nhất phải có ít nhất $n-o(n)$ bit.

## Từ ma trận đơn vị đến một lát cắt bất kỳ | onecut | From one identity to any fixed cut | Elementary proof

[Chứng minh cho ma trận](#compare) bắt đầu với ma trận đơn vị. Ma trận trải phẳng có thể là ma trận chữ nhật, với các hàng lặp lại và cả những cột bằng không. Ma trận đơn vị nằm ở đâu? Ta chứng minh cận cho một lát cắt cố định trong [Mục 2, Định lý 2.1](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf#page=6) bằng ba bước đã học.

### Sáu bản sao của một ma trận hai hàng hai cột

Chia bốn vị trí theo lát cắt $AB\mid CD$. Đặt một chỉ số nhị phân trong $AB$, một chỉ số ba giá trị trong $CD$ và một chỉ số nhị phân nối $BC$. Bỏ những hàng mà hai bản sao của chỉ số nội bộ bên trái không khớp, rồi làm tương tự với các cột bên phải. Các phần tử đó của tensor đích đều bằng không. Sắp các hàng và cột còn lại theo chỉ số nội bộ trước, rồi theo chỉ số đi qua lát cắt.

$$\begin{bmatrix}I_2&I_2&I_2\\I_2&I_2&I_2\end{bmatrix}=\begin{bmatrix}1&0&1&0&1&0\\0&1&0&1&0&1\\1&0&1&0&1&0\\0&1&0&1&0&1\end{bmatrix}.$$

Có mười hai phần tử bằng một nhưng chỉ có hai hàng khác không phân biệt. Ma trận chéo khối với sáu khối đơn vị sẽ có hạng mười hai. Ở đây, hàng thứ ba lặp lại hàng thứ nhất và hàng thứ tư lặp lại hàng thứ hai.

### Chọn khối bằng cách lấy trung bình

:::definition Chỉ số đi qua lát cắt và chỉ số nội bộ
Một chỉ số **đi qua lát cắt** nếu nó xuất hiện ở cả hai phía. Gọi $r$ là tích các kích thước của mọi chỉ số đi qua lát cắt. Gọi $u,v$ là số cách gán giá trị cho các chỉ số nội bộ bên trái và bên phải. Tích rỗng bằng một.

Sau khi bỏ và hoán vị hàng, cột như trên, ta được $J_{u,v}\otimes I_r$, với $J_{u,v}$ là ma trận toàn số một. Thật vậy, sau khi cố định các chỉ số nội bộ, điều kiện còn lại là hai bộ chỉ số đi qua lát cắt phải trùng nhau. Hạng bằng $r$ và $\Vert Y\Vert_F^2=uvr$.

:::theorem Hạng khi có hai loại sai số trên một lát cắt cố định
Cho $Y$ là tích các chỉ số chung, $Y=Z+G+L$, với $2^b Z$ nguyên và từng phần tử của $G$ chia hết cho $2^q$, trong đó $b\ge0,q\ge1$ là các số nguyên. Giả sử $\Vert L\Vert_F\le\epsilon\Vert Y\Vert_F$ với $0\le\epsilon<1$. Hạng $R$ của ma trận trải phẳng của $Z$ theo lát cắt này thỏa mãn
$$R\ge (1-\epsilon^2)r\,\frac{q-\log_2(1+\epsilon/\sqrt{1-\epsilon^2})}{q+b}.$$

:::note Ký hiệu
Chỉ số dưới $0$ chỉ khối được chọn. $Z_0$, $G_0$ và $L_0$ là các phần cỡ $r\times r$ của $Z$, $G$ và $L$ nằm trong khối đó.

:::proof
Áp dụng cùng một cách chọn cho mọi tensor. Các khối trong số $uv$ khối không dùng chung phần tử nào. Tổng bình phương sai số của chúng không vượt quá $\epsilon^2uvr$, kể cả khi một phần sai số nằm ở các hàng đã bỏ. Ít nhất một khối thỏa $\Vert L_0\Vert_F^2\le\epsilon^2 r$. Phương trình trên khối này là $I_r=Z_0+G_0+L_0$. Việc chọn phần tử bảo toàn cả hai điều kiện số học.

Theo [Bước 1](#loss), $s=\operatorname{rank}(I_r-L_0)\ge(1-\epsilon^2)r$. [Lập luận về định thức con](#lower) và [bước so sánh](#compare) cho ta

$$R\ge\operatorname{rank} Z_0\ge s\,\frac{q-\log_2(1+\epsilon\sqrt{r/s})}{q+b}.$$

Dùng $\sqrt{r/s}\le1/\sqrt{1-\epsilon^2}$ bên trong logarit. Nếu tử số thu được dương, thay $s$ bên ngoài bằng cận dưới của nó. Nếu không, định lý suy ra từ $R\ge0$.

:::note Điều chứng minh chưa giải quyết
Cận áp dụng cho **tổng** $Z$. Trên mỗi lát cắt, một số hạng khác nhau có thể đóng góp phần lớn hạng. Xem [vì sao một lát cắt chưa đủ](#cuts). Ngoài ra, $R$ có thể lớn hơn $r$ trên ma trận trải phẳng chữ nhật, nên riêng ước lượng này không cho cận trên của $R/r$.

:::check
Với sáu khối trên, giả sử $\Vert L\Vert_F^2=3$. Phép lấy trung bình cho cận trên nào của bình phương sai số nhỏ nhất trên một khối?
Chia cho số khối.
Ít nhất một khối có bình phương sai số không quá $3/6=0.5$.
0.5|1/2|0,5

:::exercise
Thêm một chỉ số độc lập có năm giá trị dùng chung cho $A,B,D$. Tìm hạng và bình phương chuẩn mới của tensor đích.
Chỉ đếm chỉ số này một lần dù nó xuất hiện tại hai vị trí bên trái.
Chỉ số này đi qua lát cắt nên $r=2\cdot5=10$. Số cách gán nội bộ vẫn là $2,3$, nên bình phương chuẩn bằng $6\cdot10=60$.

## Trọng số của một chỉ số chung | geometry | A price for a shared label | Preprint definitions

Giờ ta có thể kết hợp ba ý tưởng. Một tensor ghi lại những chỉ số nào trùng nhau. Số học quy định những sai số nào được phép. Hình học gán một trọng số cho các vị trí cùng chia sẻ mỗi chỉ số.

### Bao lồi

:::definition Tập lồi và bao lồi
Một tập trong mặt phẳng là **lồi** nếu nó chứa toàn bộ đoạn thẳng nối hai điểm bất kỳ của nó. **Bao lồi** của hữu hạn điểm là tập lồi nhỏ nhất chứa chúng. Với ba điểm không thẳng hàng, đó là tam giác đặc.

Đặt hữu hạn vị trí trong mặt phẳng. Với mỗi chỉ số, lấy bao lồi của các vị trí cùng chia sẻ chỉ số đó.

[Bản thảo ngày 11 tháng 12](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026) gán cho một chỉ số có $r$ lựa chọn trọng số

$$w=\frac{1}{2}\operatorname{perimeter}(\operatorname{hull})\log_2 r.$$

Với hai vị trí, quy ước chu vi tính đoạn thẳng cả chiều đi lẫn chiều về. Nửa chu vi là khoảng cách. Một vị trí đơn lẻ có trọng số không. Một vị trí nằm bên trong bao lồi không làm tăng chu vi. Đây là một định nghĩa riêng của mô hình.

### Quan sát tam giác dẹt dần

Cố định A và B cách nhau một đơn vị. Đặt C ở độ cao $h$ phía trên trung điểm của chúng. Mỗi cạnh xiên có độ dài $\sqrt{1/4+h^2}$ theo Pythagoras. Với $b$ bit chung, trọng số là $b(1/2+\sqrt{1/4+h^2})$.

```lab
triangle
```

Ở độ cao không, vị trí thứ ba không thêm trọng số. Tại $h=\sqrt3/2$ cả hai cạnh xiên đều bằng một. Khi đó trọng số là $3b/2$. Phòng thí nghiệm bắt đầu với một giá trị làm tròn xấp xỉ độ cao này.

### Vì sao lại là nửa chu vi?

Chiếu các đỉnh lên một đường thẳng. **Độ rộng** theo hướng đó là hiệu giữa tọa độ lớn nhất và nhỏ nhất sau khi chiếu. Đoạn màu xanh biểu diễn hình chiếu khi tam giác quay. Hãy thử góc $0$ và $30$ độ.

```lab
projection
```

Sắp các tọa độ hình chiếu theo thứ tự $a\le b\le c$. Tổng độ dài ba cạnh sau khi chiếu là $(b-a)+(c-b)+(c-a)=2(c-a)$. Vậy theo **mọi** hướng, độ rộng bằng nửa tổng độ dài các hình chiếu của ba cạnh.

Lấy trung bình trên các hướng được chọn đều. Gọi $c_0$ là độ dài hình chiếu trung bình của đoạn thẳng đơn vị. Do tính đối xứng quay và tính tỉ lệ, cạnh dài $\ell$ đóng góp trung bình $c_0\ell$. Chia độ rộng trung bình cho $c_0$ để dây đơn vị có giá trị một. **Độ rộng trung bình chuẩn hóa** này bằng đúng nửa chu vi. Với đa giác lồi, hai đường trên biên nối điểm đạt cực tiểu đến điểm đạt cực đại đều chiếu đơn điệu lên khoảng đó, nên phép tính vẫn đúng.

Với tam giác đều cạnh một, hãy so sánh trọng số $3/2$, ba đoạn nối tới tâm có tổng độ dài $\sqrt3$ và hai cạnh có tổng độ dài $2$. Dùng tâm đòi hỏi thêm một vị trí. Chỉ biết trọng số chưa cho ta các ánh xạ cục bộ. Xem [phép dựng chính xác](#triangle-rate) để biết ba vị trí làm được gì.

### Chi phí nào cộng được?

Hai chỉ số độc lập cho một tích tensor. Trọng số của chúng cộng lại, ngay cả khi chúng dùng chung một số vị trí. Ngược lại, cộng hai tensor theo từng phần tử là một phép toán khác. Định lý sẽ chặn chi phí lớn nhất trong các số hạng của tổng. Cộng chi phí của mọi số hạng sẽ trả lời một câu hỏi khác.

:::check
Một chỉ số tám giá trị được chia sẻ tại mọi đỉnh của một tam giác có các cạnh 3, 4 và 5. Trọng số của nó bằng bao nhiêu?
Nhân nửa chu vi với số bit.
Chu vi là 12, một nửa là 6, và $\log_2 8=3$. Trọng số là 18.
18

:::exercise
Di chuyển vị trí thứ ba lên cạnh dài nhất của tam giác đó, giữ cố định hai đầu mút của cạnh. Bao nhiêu trọng số biến mất?
Bao lồi mới là một đoạn thẳng.
Trọng số mới là $5\cdot3=15$. Ba đơn vị biến mất mặc dù cùng ba vị trí đó vẫn chia sẻ cùng chỉ số tám giá trị.

## Đọc định lý trong mặt phẳng | planar | Reading the planar theorem | Preprint claim · Dec 11, 2026

Bài giảng này phân tích [phát biểu của các tác giả](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026). Ta dùng nó như một kết quả được thuật lại. Lập luận sơ cấp ở các bước 1–3 của chặng này chứng minh một trường hợp hai vị trí. Kết quả tổng quát cần thêm công cụ toán học.

### Cố định mục tiêu trước

Chọn các vị trí cố định trong mặt phẳng. Dựng $Y$ từ các chỉ số chung độc lập và cộng trọng số của chúng để được $w(Y)$. Lũy thừa tensor $Y^{\otimes n}$ nghĩa là $n$ bản sao độc lập với các khe được nhóm lại tại mỗi vị trí. Trọng số của nó là $nw(Y)$. Chuẩn Frobenius của nó là $\Vert Y\Vert_F^n$ vì tổng bình phương nhân với nhau qua các tích độc lập.

### Mô tả một phép xấp xỉ được đề xuất

Với mỗi số nguyên dương $n$, viết

$$Y^{\otimes n}=Z_n+G_n+L_n.$$

Dựng $Z_n$ như một tổng của $m_n\ge1$ số hạng. Mỗi số hạng bắt đầu bằng một tích các dây nối hai vị trí. Áp dụng một ánh xạ tuyến tính riêng tại mỗi vị trí lên các thừa số cục bộ của nó. Các ánh xạ có thể khác nhau giữa các số hạng. Với một số hạng, cộng độ dài của mỗi dây nối nhân với logarit nhị phân của số giá trị chỉ số. Gọi $C_n$ là giá trị **lớn nhất** của tổng như vậy trên các số hạng.

Yêu cầu các số nguyên không âm $b_n$ và các số nguyên dương $q_n$ sao cho $2^{b_n}Z_n$ nguyên và mọi phần tử của $G_n$ là bội nguyên của $2^{q_n}$. Các ràng buộc còn lại là các giới hạn.

$$\frac{b_n}{q_n}\to0,\quad\frac{\Vert L_n\Vert_F}{\Vert Y\Vert_F^n}\to0,\quad\frac{\log_2 m_n}{n}\to0.$$

### Đọc kết luận từng lượng từ một

Bản thảo phát biểu rằng với mọi $\eta>0$, từ một lúc nào đó, tại mỗi $n$ có ít nhất một số hạng phải có chi phí ít nhất $n(w(Y)-\eta)$. Tương đương,

$$\operatorname{lim inf}_{n\to\infty}\frac{C_n}{n}\ge w(Y).$$

Ký hiệu ở vế trái là giới hạn dưới, giá trị giới hạn của cận dưới đúng trên các đuôi càng về sau của dãy. Một vài ví dụ rẻ ở đầu dãy không thể bác bỏ khẳng định này. Số hạng đắt có thể thay đổi theo $n$.

:::check
Với một tam giác đều cạnh đơn vị chia sẻ một chỉ số tám giá trị, cận dưới được thuật lại cho chi phí giới hạn trên mỗi bản sao là bao nhiêu?
Dùng ba bit và nửa chu vi.
Trọng số là $1.5\cdot3=4.5$. Con số này chặn giới hạn dưới của chi phí lớn nhất trên mỗi bản sao.
4.5

:::exercise
Kiểm tra $q_n=n$, $b_n=1$, $m_n=n^2$ và sai số tương đối $1/\sqrt n$. Bản thân các điều kiện tiệm cận này có đủ không?
Tách ba giới hạn khỏi các yêu cầu đại số.
Các tỉ số là $1/n$, $2\log_2(n)/n$ và $1/\sqrt n$, tất cả đều dần về không. Ta vẫn cần một phân tích thực sự thỏa các tính chất nguyên, chia hết và cấu trúc dây nối cục bộ đã nêu.

## Vì sao một lát cắt chưa đủ | cuts | Why one cut falls short | Worked examples

Một ý tưởng hấp dẫn là trải phẳng một tensor qua nhiều lát cắt và cộng logarit của các hạng. Mỗi lát cắt riêng lẻ ứng xử tốt dưới các ánh xạ cục bộ. Việc lấy tổng qua các lát cắt gây ra khó khăn khi tensor là tổng của nhiều số hạng.

### Để các số hạng khác nhau thắng

Đặt A, B và C tại các vị trí 0, 1 và 2 trên một đường thẳng. Trong số hạng thứ nhất chỉ AB chia sẻ một chỉ số cỡ $d$. C mang một vectơ khác không cố định. Trong số hạng thứ hai chỉ BC chia sẻ một chỉ số cỡ $d$. A mang một vectơ khác không cố định.

Qua khoảng hở thứ nhất, A đối với BC, các hạng là $d$ và một. Qua khoảng hở thứ hai, AB đối với C, các hạng là một và $d$. Do đó tổng logarit của các hạng cho mỗi số hạng riêng lẻ là $\log_2 d$.

### Cộng bằng các khối rời nhau

Dành các khối tọa độ riêng cho mỗi số hạng tại mỗi vị trí. Cách làm này gọi là tổng trực tiếp. Qua khoảng hở nào cũng vậy, ma trận nhận được là chéo khối sau khi sắp xếp lại các hàng và cột, có thể có thêm các hàng hoặc cột không. Hạng của nó bằng tổng hai hạng vì hai ảnh chiếm các khối tọa độ rời nhau.

Tổng logarit của các hạng bây giờ là $2\log_2(d+1)$. Khoảng chênh so với $\log_2 d$ tăng không bị chặn, mặc dù chỉ có hai số hạng. Một số hạng đơn lẻ không nhất thiết gánh hết mọi lát cắt lớn. Điều này đánh đổ nỗ lực cụ thể này nhằm chứng minh cận chi phí tổng quát.

### Trở lại tam giác

[Phép dựng hai dây](#wires) tốn $2n$. Ba dây nhỏ hơn có cải thiện được không? [Phép dựng trên tam giác](#triangle-rate) cho kết quả chính xác với chi phí $3n/2+o(n)$. Chiều khó hơn là loại trừ các tổng rẻ hơn với hai sai số. Bài tiếp theo xét quy tắc cho tổng cần dùng trong lập luận ấy.

:::check
Khi $d=7$, tổng của hai logarit hạng sau khi lấy tổng trực tiếp bằng bao nhiêu?
Cả hai hạng mới đều bằng tám.
Ta được $2\log_2(8)=6$.
6

:::exercise
Vì sao ràng buộc về số số hạng lại quan trọng? Khai triển tensor bằng nhau $n$ bit theo các bộ ba cơ sở.
Mỗi bộ ba cơ sở là tích của ba vectơ cục bộ.
Có $2^n$ chuỗi bit khả dĩ. Cộng một bộ ba cơ sở trùng khớp cho mỗi chuỗi. Mỗi bộ ba có thể được chuẩn bị mà không cần dây nối, nhưng số số hạng là hàm mũ. Bỏ ràng buộc về số lượng sẽ cho phép chi phí bằng không trên mỗi số hạng.

## Điểm phổ và chi phí của một tổng | spectral | Spectral points and the cost of a sum | Established

[Ví dụ hai khoảng hở](#cuts) chỉ ra một trở ngại khi cộng các logarit của hạng. Quy tắc nào giúp ta ước lượng tổng nhiều số hạng mà chỉ tính chi phí của số hạng đắt nhất một lần?

### Ba phép toán cần phân biệt

Cố định các vị trí và làm việc trên trường số phức. Trong $T+U$, hai tensor dùng chung tọa độ nên các phần tử có thể triệt tiêu nhau. Trong $T\oplus U$, mỗi vị trí có các khối tọa độ riêng cho hai tensor và các khối hỗn hợp bằng không. Trong $T\otimes U$, mỗi vị trí mang một cặp chỉ số.

:::definition Điểm phổ
Một **điểm phổ** gán một số thực không âm $\varphi(T)$ cho mỗi tensor trên các vị trí này. Giá trị tại tensor không bằng không và tại tensor đơn đơn vị bằng một. Ta có
$$S\le T\ \Rightarrow\ \varphi(S)\le\varphi(T),$$
$$\varphi(T\oplus U)=\varphi(T)+\varphi(U),$$
$$\varphi(T\otimes U)=\varphi(T)\varphi(U).$$
Bất đẳng thức đầu dùng [phép hạn chế](#restriction). Tập hợp các điểm như vậy là phổ tiệm cận ứng với quan hệ tiền thứ tự này trên tensor.

:::example Hạng của một phép trải phẳng cố định
Chọn một lát cắt không tầm thường. Ánh xạ cục bộ không làm tăng hạng tương ứng. Tổng trực tiếp cho ma trận chéo khối sau khi bỏ các hàng và cột không. Tích tensor cho tích Kronecker sai khác một phép hoán vị hàng, cột. Đưa hai ma trận về dạng khối đơn vị với các phần tử còn lại bằng không cho thấy hạng của chúng nhân với nhau. Vậy hạng này thỏa cả ba quy tắc.

### Cách tính chi phí của nhiều số hạng

Mọi tensor khác không đều có thể hạn chế thành tensor đơn vị cỡ một bằng cách chọn rồi chuẩn hóa một phần tử khác không. Do đó $\varphi(T)\ge1$ khi $T\ne0$. Đặt $H(T)=\log_2\varphi(T)$ và $H(0)=-\infty$.

:::theorem Cận cho tổng thông thường
Với $m\ge1$ tensor cùng khuôn dạng,
$$H(T_1+\cdots+T_m)\le\max_i H(T_i)+\log_2 m.$$

:::proof
Bắt đầu với tổng trực tiếp. Tại mỗi vị trí áp dụng ánh xạ tuyến tính $(v_1,\ldots,v_m)\mapsto v_1+\cdots+v_m$. Chỉ những khối có chỉ số trùng nhau mới đóng góp, nên đầu ra là tổng thông thường. Tính đơn điệu cho $\varphi(\sum_i T_i)\le\sum_i\varphi(T_i)\le m\max_i\varphi(T_i)$. Lấy logarit khi đầu ra khác không. Nếu đầu ra bằng không thì cận tự động đúng.

### Điều còn thiếu

Với $m=n^2$, chi phí phụ là $2\log_2 n=o(n)$. Tuy nhiên, một lát cắt cho logarit hạng bằng không đối với dây nằm cùng một phía dù dây có độ dài dương. Riêng các quy tắc trên chưa cho ta trọng số hình học.

:::claim Đi xa hơn cận cho tổng
[Bản thảo](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf#page=3) dùng các hệ tương thích giữa các cách đặt điểm, được chuẩn hóa trên dây nhị phân, cùng một ước lượng ổn định cho hai loại sai số. Cận cho tổng chưa chứng minh sự tồn tại của các hệ đó hay ước lượng ổn định ấy.

### Từ bất đẳng thức hữu hạn đến chi phí tiệm cận

Sau đây là mối liên hệ cụ thể với [Hệ quả 1.2](#planar). Ký hiệu $\Delta(S)$ là nửa chu vi bao lồi của mọi vị trí và $\operatorname{diam}(S)$ là khoảng cách lớn nhất giữa hai vị trí. Khi có ít nhất hai vị trí phân biệt, bản thảo nhân logarit ở trên với $\Delta(S)$. Đại lượng $\mathcal P$ là cận trên đúng tại từng tensor của các giá trị đã nhân này trên mọi hệ chuẩn hóa tương thích trên mặt phẳng. Các hệ cho cùng giá trị trên tích chỉ số chung, nên $\mathcal P(Y)=w(Y)$.

:::claim Giả thiết lấy từ Định lý 1.1, công thức (1.1)
Trong [mô hình hai sai số](#atgintro), gọi $D_Y$ là số phần tử của một bản sao, kể cả các số không. Đặt $\epsilon_n=\Vert L_n\Vert_F/\Vert Y\Vert_F^n$ và $\delta_n=\log_2(1+3\epsilon_n)+b_n/(b_n+q_n)$. Khi $\delta_n<1$, áp dụng bất đẳng thức của bản thảo cho $n$ bản sao cho ta
$$(1-\delta_n)(nw(Y)-\mathcal P(Z_n))\le \delta_n\,\operatorname{diam}(S)\,n\log_2 D_Y+\Delta(S)\log_2 3.$$

Phần suy luận còn lại là sơ cấp. Do tính đơn điệu qua phép hạn chế, giá trị đã nhân của mỗi số hạng không vượt chi phí dây. Áp dụng cận cho tổng với từng hệ **trước khi** lấy cận trên đúng. Ta được $\mathcal P(Z_n)\le C_n+\Delta(S)\log_2 m_n$. Không cần một hệ đạt cực đại đồng thời cho mọi số hạng.

$$\frac{C_n}{n}\ge w(Y)-\frac{\delta_n\operatorname{diam}(S)\log_2 D_Y+\Delta(S)(\log_2 3)/n}{1-\delta_n}-\Delta(S)\frac{\log_2 m_n}{n}.$$

Số hạng hao hụt đầu tiến về không vì $\delta_n\to0$ và các vị trí cùng tensor đích được cố định. Số hạng sau tiến về không vì số lượng số hạng tăng dưới mức hàm mũ. Đó là vai trò của cả ba giới hạn.

:::check
Tám số hạng đều thỏa $H(T_i)\le12$. Quy tắc cho tổng cho cận trên nào?
Dùng logarit của số lượng số hạng.
$12+\log_2 8=15$.
15

:::exercise
Dùng [hạng dưới](#subrank) để chứng minh $Q(T)\le\varphi(T)\le R(T)$.
Viết tensor đường chéo thành tổng trực tiếp của các tensor đơn vị cỡ một.
Vì $\varphi(D_r)=r$, áp dụng tính đơn điệu cho $D_{Q(T)}\le T\le D_{R(T)}$.

## Chia sẻ năm bit bằng ba dây chín giá trị | triangle-rate | Sharing five bits with three nine-valued wires | Elementary proof

Hai dây có thể chia sẻ năm bit tại các đỉnh tam giác đều cạnh một với chi phí $10$. Ba dây nhỏ hơn làm được điều đó với chi phí $3\log_2 9\approx9.51$. Ta sẽ dựng các ánh xạ cục bộ rồi chứng minh rằng chi phí mỗi bit có thể tiến tới $3/2$ với **một số hạng chính xác**.

### Ba phép kiểm tra cục bộ

Gán cho ba dây các chỉ số độc lập $i,j,k$ theo modulo $N$. Ba vị trí lần lượt thấy $(i,j),(j,k),(k,i)$. Đây là [tensor nhân ma trận](#mmtensor). Trích xuất một chỉ số chung là bài toán về [hạng dưới](#subrank).

Chọn tập thặng dư $D$ sao cho nếu $a+b=2c$ theo modulo $N$ với $a,b,c\in D$ thì $a=b=c$. Đồng thời yêu cầu phép nhân đôi đơn ánh trên $D$. Mỗi vị trí gửi vectơ cơ sở không đạt về không, còn vectơ đạt được gửi tới vectơ cơ sở mang cặp chỉ số đầu ra. Sau đó mở rộng tuyến tính.

| Vị trí | Giữ lại nếu | Đầu ra |
|---|---|---|
| $A$ | $a=j-i\in D$ | $(i,a)$ |
| $B$ | $b=k-j\in D$ | $(j-b,b)$ |
| $C$ | $k-i=2c$ với một $c\in D$ | $(i,c)$ |

:::note Ký hiệu
$|D|$ là số thặng dư trong tập $D$. $D_{ABC}(r)$ là chỉ số chung cỡ $r$ trên các vị trí $A,B,C$. Hai cách dùng chữ $D$ này không liên quan với nhau.

Mọi bộ ba còn lại thỏa $a+b=k-i=2c$, nên ba đầu ra trùng nhau. Ngược lại, mỗi $(i,a)$ xuất hiện đúng một lần, từ $(i,i+a,i+2a)$. Kết quả chính là $D_{ABC}(N|D|)$.

### Thử ba dây chín giá trị

Lấy $N=9$ và $D=\{0,1,3,4\}$. Các giá trị sau khi nhân đôi là $0,2,6,8$. Tổng của hai phần tử phân biệt chỉ có thể là $1,3,4,5,7$, không trùng với danh sách trên. Hãy thử $(7,2,6)$, rồi chỉ đổi dây cuối thành $5$.

```lab
wiretest
```

Ta thu được $9\cdot4=36$ chỉ số đường chéo. Giữ cùng $32$ chỉ số ở cả ba vị trí rồi đánh lại chỉ số bằng các chuỗi năm bit. Cả hai sai số đều bằng không, $m=1$, $b=0$ và có thể chọn bất kỳ $q\ge1$.

### Tiến tới chi phí giới hạn

:::theorem Một số hạng chính xác trên tam giác đều cạnh một
Với $n$ bit chung, chi phí nhỏ nhất khi dùng một tích dây duy nhất rồi áp dụng ánh xạ cục bộ tại ba vị trí này là $3n/2+o(n)$.

:::proof Cận dưới
Gọi $x,y,z$ là tổng logarit kích thước trên từng cạnh. Ba [cận theo lát cắt](#cutbound) cho $x+y,y+z,z+x\ge n$ vì mọi phép trải phẳng của đích đều có hạng $2^n$. Cộng lại được $2(x+y+z)\ge3n$. Lập luận này dùng cùng một số hạng trên cả ba lát cắt.

Để có cận trên, ta cần các tập $D$ lớn. Phép dựng dùng các vectơ cùng bán kính sau đây là một dạng của phương pháp Behrend. Lấy số nguyên dương $t$, đặt $h=2^t$ và $N=(2h)^t$. Viết số bằng $t$ chữ số trong cơ số $2h$, chỉ dùng các chữ số $0,\ldots,h-1$.

1. Nhóm $h^t$ vectơ chữ số theo tổng bình phương các chữ số. Chọn một nhóm đông nhất làm $D$. Có nhiều nhất $1+t(h-1)^2\le th^2$ nhóm, nên $|D|\ge h^t/(th^2)$.
2. Cộng hai số như vậy không phát sinh nhớ và tổng luôn nhỏ hơn $N$. Vì thế phép nhân đôi đơn ánh và $a+b=2c$ theo modulo $N$ đúng trên từng chữ số. Vectơ chữ số của $c$ là trung điểm của hai vectơ ứng với $a,b$.
3. Trung điểm của hai vectơ phân biệt trên cùng mặt cầu nằm hẳn bên trong vì $\Vert(u+v)/2\Vert^2=(\Vert u\Vert^2+\Vert v\Vert^2)/2-\Vert u-v\Vert^2/4$. Vậy $a=b=c$.

Ba phép kiểm tra cục bộ cho ta

$$\log_2(N|D|)\ge2t^2-t-\log_2 t\ge2t^2-2t.$$

Chọn $t$ nhỏ nhất sao cho $2t^2-2t\ge n$ và giữ đúng $2^n$ chỉ số. Vì $2(t-1)(t-2)<n\le2t(t-1)$ nên $n/t^2\to2$. Chi phí là $3\log_2 N=3(t^2+t)$, chia cho $n$ cho ta giới hạn cần tìm.

:::note Phạm vi và tài liệu đọc thêm
Phép dựng chính xác này hợp lệ trong mô hình rộng hơn. Cận dưới cho **tổng với hai loại sai số** vẫn dựa vào [kết quả phẳng trong bản thảo](#planar). Về định lý cổ điển cho hạng dưới tiệm cận, xem kết quả của Strassen trong [Wigderson và Zuiddam, Định lý 4.22](https://www.math.ias.edu/~avi/PUBLICATIONS/Wigderson_Zuiddam_2025.pdf#page=58).

:::check
Trước khi cắt bớt, có bao nhiêu bộ ba trong $9^3$ bộ được giữ lại?
Chọn chỉ số đầu và bước nhảy.
$9\cdot4=36$.
36

:::exercise
Vì sao thêm $2$ vào tập của ví dụ chín giá trị lại làm hỏng phép dựng?
Thử $a=0,b=2,c=1$.
Bộ ba $(0,0,2)$ vượt qua cả ba phép kiểm tra nhưng tạo các cặp khác nhau $(0,0),(7,2),(0,1)$. Do đó xuất hiện một phần tử ngoài đường chéo.
