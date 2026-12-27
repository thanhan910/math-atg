# 10. Hình học tensor số học | Hai sai số, hạng qua lát cắt, phép dựng trên tam giác, cận phẳng và phác thảo chứng minh

## Hình học tensor số học đặt ra câu hỏi gì | atgintro | What arithmetic tensor geometry asks | Model definitions

Ba vị trí có thể chia sẻ năm bit với chi phí dây dưới mười đơn vị không? [Có, bằng ba dây chín giá trị](#triangle-rate). Bây giờ cho phép cộng nhiều mạng và chấp nhận hai loại sai số rất khác nhau. Chi phí có thể giảm tới đâu? Đó là câu hỏi trong [bản thảo ATG](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026).

### Chọn lộ trình

- **Theo dõi chứng minh.** Ôn [định thức con](#minors), [chuẩn Frobenius](#norms), [tính chia hết](#residues) và [giới hạn](#growth). Bắt đầu từ [ma trận đơn vị](#errors), rồi mở rộng sang [một lát cắt cố định](#onecut).
- **Dựng mô hình tam giác.** Ôn [tensor nhân ma trận](#mmtensor), [hạng dưới](#subrank) và [dây nối](#wires). Khảo sát [độ rộng hình chiếu](#geometry), rồi thử [ba ánh xạ cục bộ](#triangle-rate).
- **Đọc bản thảo.** So sánh [lát cắt](#cuts) với [điểm phổ](#spectral), đo [khoảng cách giữa các vị trí](#site-distance) và đi theo [phác thảo chứng minh](#proof-outline). Để tìm hiểu ứng dụng trên trường số, xem lại [chỗ](#places) và [độ cao](#heights), đọc [cận dưới dẫn đến lý thuyết số như thế nào](#trace-bound), rồi dùng [bảng hướng dẫn đọc](#reading).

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
[Chứng minh cho một lát cắt](#onecut) suy ra Định lý 2.1 bằng cách chọn một khối đơn vị. [Bài về tam giác](#triangle-rate) chứng minh chi phí tiệm cận tối ưu cho một số hạng chính xác. [Bài về điểm phổ](#spectral) suy ra cận tiệm cận tổng quát với giả thiết Định lý 1.1 đúng. [Phác thảo chứng minh](#proof-outline) mô tả cách bản thảo lập luận cho định lý đó.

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
S6["Chặng 6: tính chia hết"] --> P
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

Trước hết giả sử $R=\operatorname{rank} Z\le s$. Khai triển bằng [tính tuyến tính theo từng cột](#determinants). Khi $s=3$ và $R=1$, các lựa chọn UUU, UUV, UVU và VUU triệt tiêu vì hai cột của $U$ phải phụ thuộc tuyến tính. Bốn lựa chọn còn lại đều chứa ít nhất hai cột của $V$.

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

## Đọc định lý trong mặt phẳng | planar | Reading the planar theorem | Preprint claim · Dec 11, 2026

Bài giảng này phân tích [phát biểu của các tác giả](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026). Ta dùng nó như một kết quả được thuật lại. Lập luận sơ cấp ở các bước 1–3 của chặng này chứng minh một trường hợp hai vị trí. Kết quả tổng quát cần thêm công cụ toán học, được mô tả trong bài [phác thảo chứng minh](#proof-outline).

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

## Khoảng cách giữa các vị trí | site-distance | Distance between sites | Elementary proof

Một [điểm phổ](#spectral) tuân theo ba quy tắc đại số, và không quy tắc nào nhắc đến mặt phẳng. Bài này chỉ ra rằng mỗi điểm phổ vẫn chứa một hình học. Hãy xem giá của một dây nối giữa hai vị trí là khoảng cách giữa chúng. Khi đó các quy tắc buộc phải có bất đẳng thức tam giác, và chúng chặn giá của mọi chỉ số chung bằng các độ dài.

### Giá của một dây nối

Cố định một tập hữu hạn $S$ gồm ít nhất hai vị trí và một điểm phổ $\varphi$ cho các tensor trên $S$. Chọn một tỉ lệ $a>0$ và đặt $H(T)=a\log_2\varphi(T)$ với $T\ne0$. Theo ba quy tắc, $H$ không thể tăng qua phép hạn chế, và $H(T\otimes U)=H(T)+H(U)$. Một tensor đơn khác không có $H=0$.

:::definition Khoảng cách và giá của chỉ số chung
Với một tập con khác rỗng $P\subseteq S$, gọi $D_P(q)$ là [chỉ số chung](#atgintro) cỡ $q$ trên $P$, với một vectơ cố định khác không tại mọi vị trí còn lại. **Giá trên mỗi bit** của nó là
$$\delta(P)=H(D_P(2)).$$
Với hai vị trí, viết $d(x,y)=\delta(\{x,y\})$, giá của một dây nối nhị phân. Ta gọi nó là **khoảng cách** mà $\varphi$ và $a$ gán cho $x$ và $y$.

Nếu $P$ chỉ gồm một vị trí thì $D_P(2)$ là tensor đơn, nên $\delta(P)=0$ và $d(x,x)=0$. Hai vị trí khác nhau cũng có thể có khoảng cách $0$; bên dưới có một ví dụ.

:::theorem Chỉ số lớn hơn
Với mọi cỡ $q\ge1$, $H(D_P(q))=\delta(P)\log_2q$.

:::proof
Các chỉ số độc lập trên cùng các vị trí ghép lại được: $D_P(q)\otimes D_P(r)=D_P(qr)$ sau khi nhóm lại. Bỏ bớt giá trị của chỉ số là một phép hạn chế, nên $H(D_P(q))$ không giảm khi $q$ tăng. Với mỗi $n$, chọn số nguyên $k$ sao cho $2^k\le q^n<2^{k+1}$. Khi đó
$$k\,\delta(P)\le n\,H(D_P(q))\le(k+1)\,\delta(P).$$
Chia cho $n$. Vì $k/n$ và $(k+1)/n$ đều tiến tới $\log_2q$, ta có điều cần chứng minh.

Vậy một dây nối cỡ $r$ có giá $d(x,y)\log_2r$, tức độ dài nhân số bit. Đây là [quy tắc chi phí](#atgintro) của mô hình, với khoảng cách của $\varphi$ thay cho khoảng cách trong mặt phẳng.

### Bất đẳng thức tam giác

:::theorem Nối hai dây
Với mọi vị trí $x,y,z$ trong $S$, $d(x,z)\le d(x,y)+d(y,z)$.

:::proof
Lấy một dây nối nhị phân giữa $x$ và $y$ và một dây khác giữa $y$ và $z$. Tổng giá của chúng là $d(x,y)+d(y,z)$. Tại $y$, áp dụng ánh xạ tuyến tính gửi $e_i\otimes e_j$ tới $1$ nếu $i=j$ và tới $0$ nếu không. Phần còn lại là một dây nối nhị phân giữa $x$ và $z$. Phép hạn chế không thể làm tăng $H$.

:::example Khoảng cách của một lát cắt
Cho $\varphi$ là hạng trải phẳng qua một lát cắt $A\mid B$ và cho $a=1$. Một dây nối nhị phân có hạng $2$ nếu lát cắt tách hai đầu của nó và hạng $1$ nếu không. Vậy $d(x,y)=1$ với hai vị trí bị tách và $d(x,y)=0$ với hai vị trí cùng phía. Tổng quát, $\delta(P)=1$ khi $P$ có vị trí ở cả hai phía, và $\delta(P)=0$ trong trường hợp còn lại.

Một lát cắt chỉ cho biết một vị trí nằm ở phía nào. Lấy trung bình khoảng cách của nhiều lát cắt có thể cho độ dài thông thường, như trong [lập luận hình chiếu](#geometry). Nhưng bài [một lát cắt chưa đủ](#cuts) đã chỉ ra rằng trung bình các log hạng vi phạm quy tắc cho tổng. Việc cần làm là tìm **một** $\varphi$ duy nhất mà khoảng cách của chính nó là độ dài trong mặt phẳng.

### Chỉ số chung nằm giữa hai độ dài

:::theorem Cận theo đường kính và theo cây
Cho $P\subseteq S$ có ít nhất hai vị trí. Nối các vị trí của $P$ bằng một cây có tập đỉnh đúng là các vị trí này, và gọi $E$ là tập cạnh của nó. Khi đó
$$\max_{x,y\in P}d(x,y)\ \le\ \delta(P)\ \le\ \sum_{xy\in E}d(x,y).$$

:::proof
*Cận dưới.* Bắt đầu từ $D_P(2)$ và giữ lại hai vị trí $x,y$. Tại mọi vị trí khác, gửi mỗi vectơ cơ sở tới $1$. Còn lại một dây nối nhị phân giữa $x$ và $y$.
*Cận trên.* Đặt một dây nối nhị phân trên mỗi cạnh của cây. Tại mỗi vị trí chỉ giữ các tổ hợp trong đó mọi chỉ số đi tới vị trí đó bằng nhau. Cây là liên thông nên mọi chỉ số bằng nhau, và kết quả là $D_P(2)$. Giá của các dây là tổng độ dài của chúng.

:::theorem Ba vị trí tốn nhiều nhất nửa chu vi
Với ba vị trí bất kỳ $x,y,z$ và một điểm phổ bất kỳ,
$$2\,\delta(\{x,y,z\})\le d(x,y)+d(y,z)+d(z,x).$$

:::proof
[Phép dựng ba dây](#triangle-rate) biến ba dây nối cỡ $N$ thành một chỉ số chung cỡ $N|D|$. Các ánh xạ cục bộ của nó không hề nhắc đến độ dài, nên nó dùng được cho mọi cách đặt ba vị trí. Với lựa chọn $\log_2N=t^2+t$, nó đạt $\log_2(N|D|)\ge2t^2-2t$. Do đó
$$(2t^2-2t)\,\delta(\{x,y,z\})\le(t^2+t)\bigl(d(x,y)+d(y,z)+d(z,x)\bigr).$$
Chia cho $t^2$ rồi cho $t\to\infty$.

Cận theo cây cho tổng hai cạnh ngắn hơn. Theo bất đẳng thức tam giác, nửa chu vi không bao giờ lớn hơn tổng đó.

### Di chuyển một chỉ số

:::theorem Giá của việc di chuyển
Cho $T\ne0$ có một chỉ số cỡ $q$ tại vị trí $x$, và gọi $T'$ là cùng tensor đó sau khi chỉ số này được chuyển đến $y$. Khi đó $|H(T')-H(T)|\le d(x,y)\log_2q$.

:::proof
Gắn thêm một dây nối cỡ $q$ giữa $x$ và $y$. Tại $x$, giữ các cặp trong đó chỉ số của $T$ trùng với đầu dây, và gửi mỗi cặp như vậy tới $1$. Đầu kia của dây giờ mang chỉ số đó tại $y$. Vậy $T'$ là một hạn chế của tích tensor giữa $T$ và dây nối, và $H(T')\le H(T)+d(x,y)\log_2q$. Chuyển ngược lại cho bất đẳng thức còn lại.

Điều này biến $H$ thành một hàm liên tục theo vị trí. Nếu các vị trí dịch chuyển một chút, giá trị của một tensor cố định thay đổi một chút.

### Không gian phẳng: khi khoảng cách là Euclid

Bây giờ cho các vị trí là những điểm của $\mathbb{R}^k$ và đòi hỏi có giá trị $H$ cho mọi cách đặt hữu hạn. Các giá trị ứng với những cách đặt khác nhau phải **tương thích**: thêm hoặc bớt một vị trí chỉ mang một vectơ cố định không làm thay đổi gì.

:::definition Không gian phẳng
Một **không gian phẳng phổ $k$ chiều** (spectral flat) là một hệ giá trị tương thích như vậy cho mọi tập hữu hạn điểm trong $\mathbb{R}^k$, với $d(x,y)=|x-y|$ cho mọi cặp điểm.

Trên một không gian phẳng, giá của một dây nối bằng độ dài thật của nó nhân số bit. Các cận ở trên vẫn đúng, nhưng riêng chúng chưa xác định được giá của một tam giác.

:::claim Giá trên không gian phẳng
Định lý 4.2 của [bản thảo](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) phát biểu rằng trên một không gian phẳng, $\delta(P)$ bằng độ rộng trung bình chuẩn hóa của $P$. Với $k=2$, đó là nửa chu vi của bao lồi, tức [trọng số](#geometry) dùng trong khóa học này. Định lý 1.1 phát biểu rằng có những hệ như vậy trên mặt phẳng, và Định lý 5.8 phát biểu rằng có không gian phẳng ở mọi số chiều, ngay cả với phép so sánh cho phép cả hai loại sai số.

:::claim Mặt phẳng là trường hợp cực trị
Giả sử các vị trí thuộc một không gian đầy đủ loại này, trong đó hai điểm bất kỳ được nối bằng một đường ngắn nhất. Định lý 3.4 phát biểu rằng với trung điểm $m$ của $x$ và $y$ và mọi điểm $z$,
$$d(z,m)^2\le\tfrac12d(z,x)^2+\tfrac12d(z,y)^2-\tfrac14d(x,y)^2.$$
Trong mặt phẳng, đây là đẳng thức. Vậy hình học của giá có thể phẳng, hoặc tỏa ra nhanh hơn mặt phẳng, nhưng không bao giờ cong như mặt cầu.

:::check
Một điểm phổ gán khoảng cách $3$ cho hai vị trí $x$ và $y$. $H$ có thể thay đổi nhiều nhất bao nhiêu khi một chỉ số cỡ $16$ chuyển từ $x$ đến $y$?
Nhân khoảng cách với số bit.
Chỉ số có $\log_216=4$ bit, nên thay đổi nhiều nhất là $3\cdot4=12$.
12

:::check
Trên một không gian phẳng, ba vị trí tạo thành tam giác có các cạnh $3$, $4$ và $5$. Với cây tốt nhất, cận theo cây cho $\delta$ của ba vị trí là bao nhiêu?
Một cây trên ba vị trí có hai cạnh.
Dùng hai cạnh ngắn hơn: $3+4=7$.
7

:::exercise
Ba điểm của một không gian phẳng nằm trên một đường thẳng tại các tọa độ $0$, $1$ và $3$. Tìm $\delta$ của ba điểm mà không dùng khẳng định nào của bản thảo.
So sánh cận theo đường kính với cây nằm dọc theo đường thẳng.
Đường kính là $3$. Cây có các cạnh từ $0$ đến $1$ và từ $1$ đến $3$ có độ dài $1+2=3$. Hai cận trùng nhau, nên $\delta=3$, bằng nửa chu vi của bao lồi suy biến thành đoạn thẳng.

:::exercise
Lấy lát cắt tách $x$ khỏi $y$ và $z$, với $a=1$. Tính cả hai vế của định lý ba vị trí.
Tìm ba khoảng cách trước.
$d(x,y)=d(z,x)=1$ và $d(y,z)=0$, nên vế phải bằng $2$. Chỉ số chung đi qua lát cắt, nên $\delta=1$ và vế trái bằng $2$. Định lý đúng với dấu bằng.

### Tóm tắt

- $d(x,y)=H(D_{\{x,y\}}(2))$ đối xứng, không âm và thỏa mãn bất đẳng thức tam giác.
- Một chỉ số chung cỡ $q$ trên $P$ có giá $\delta(P)\log_2q$, và $\delta(P)$ nằm giữa đường kính của $P$ và độ dài của mọi cây trên $P$.
- Với mọi điểm phổ, ba vị trí tốn nhiều nhất nửa chu vi trên mỗi bit. Việc giá đúng bằng nửa chu vi trên không gian phẳng là một khẳng định của bản thảo.
- Di chuyển một chỉ số cỡ $q$ qua khoảng cách $d$ làm $H$ thay đổi nhiều nhất $d\log_2q$.

Bài tiếp theo phác thảo cách bản thảo kết hợp một không gian phẳng với hai loại sai số.

## Bản thảo chứng minh cận dưới như thế nào | proof-outline | How the preprint proves the bound | Preprint claim

[Định lý trong mặt phẳng](#planar) nói rằng phép xấp xỉ với hai loại sai số không thể rẻ hơn trọng số nửa chu vi. Khóa học đã chứng minh trường hợp [một lát cắt cố định](#onecut) và dùng phát biểu tổng quát như một kết quả được thuật lại. Bài này đi theo lập luận của chính bản thảo: nó kết hợp những ý tưởng nào, theo thứ tự nào, và những bước nào bạn đã có thể tự kiểm tra. Đây là một bản đồ của chứng minh, không phải một chứng minh.

### Vì sao hạng qua các lát cắt là chưa đủ

Bản thảo so sánh hai tensor trên tam giác đều cạnh một. Tensor thứ nhất là chỉ số chung $Y=D_{ABC}(d)$. Tensor thứ hai là
$$U=\sum_{j=2}^{d}\bigl(e_1\otimes e_j\otimes e_j+e_j\otimes e_1\otimes e_j+e_j\otimes e_j\otimes e_1\bigr).$$

Cả hai có hạng $d$ qua mỗi lát cắt trong ba lát cắt. Với $U$, các hàng tại mỗi vị trí đều khác không và có các giá rời nhau. Nhưng $U$ là tổng của ba dây nối cỡ $d-1$, mỗi dây kèm một vectơ cố định tại vị trí thứ ba. Số hạng lớn nhất của nó tốn $\log_2(d-1)$, trong khi $Y$ có trọng số $\tfrac32\log_2d$. Vậy không lập luận nào chỉ nhìn vào ba hạng theo lát cắt có thể chứng minh cận trong mặt phẳng. Cần có [quy tắc cho tổng](#spectral) của một điểm phổ, cùng với một điểm phổ có [khoảng cách](#site-distance) là độ dài trong mặt phẳng.

### Bất đẳng thức cần chứng minh

:::note Ký hiệu
- $w(Y)$ là trọng số nửa chu vi, $\operatorname{diam}(S)$ là khoảng cách lớn nhất giữa hai vị trí, và $\Delta(S)$ là nửa chu vi bao lồi của mọi vị trí.
- $\mathcal P(T)$ là cận trên nhỏ nhất (supremum) của $H(T)$ trên mọi hệ tương thích trên mặt phẳng gán cho mỗi dây nối nhị phân đúng độ dài của nó.
- $D_Y$ là số tất cả các phần tử của $Y$, kể cả các số không.

:::claim Cận với hai loại sai số, phương trình (1.1)
Cho $Y$ là tích của các chỉ số chung và $Y=Z+G+L$ với $2^bZ$ nguyên và $G$ chia hết cho $2^q$. Đặt
$$\alpha=\log_2\!\Bigl(1+3\,\frac{\Vert L\Vert_F}{\Vert Y\Vert_F}\Bigr),\qquad\beta=\frac{b}{b+q}.$$
Nếu $\alpha+\beta<1$ thì
$$(1-\alpha-\beta)\bigl(w(Y)-\mathcal P(Z)\bigr)\le(\alpha+\beta)\operatorname{diam}(S)\log_2D_Y+\Delta(S)\log_23.$$

Áp dụng cho $n$ bản sao, bất đẳng thức này cho cận tiệm cận của định lý trong mặt phẳng. [Bài về điểm phổ](#spectral) thực hiện phép suy diễn đó.

### Bước 1: một phép so sánh cho phép cả hai loại sai số

Một điểm phổ thông thường tôn trọng các phép hạn chế chính xác. Chứng minh cần những điểm phổ còn chịu được hai loại sai số.

:::definition So sánh modular (dạng giản lược)
Viết $X\preceq Y$ nếu với mọi $\varepsilon>0$ và mọi số nguyên $c\ge1$, mọi $n$ đủ lớn đều có một phân tích
$$X^{\otimes n}=P_n+G_n+L_n.$$
Ở đây $P_n$ là tổng của nhiều nhất $2^{\varepsilon n}$ hạn chế của $Y^{\otimes n}$, các phần tử của $G_n$ là bội nguyên của $2^{cn}$, và các phần tử của $L_n$ có giá trị tuyệt đối nhiều nhất $2^{-cn}$. Các ánh xạ cục bộ có phần tử nhị nguyên, tức là phân số có mẫu là lũy thừa của hai, với $O(n)$ bit. Một **điểm phổ modular** là một điểm phổ còn thỏa mãn $\varphi(X)\le\varphi(Y)$ mỗi khi $X\preceq Y$.

Cả hai sai số phải tốt ở **mọi** tốc độ mũ $c$. Các hạng trải phẳng thỏa mãn điều kiện này. Chứng minh là lập luận định thức của [trường hợp hai vị trí](#lower): một số nguyên khác không modulo hai không thể gần bằng không.

:::claim Có những khoảng cách Euclid
Với mọi số chiều $k$, có một không gian phẳng phổ $k$ chiều tạo từ các điểm phổ modular (Định lý 5.8). Đây là phần khó nhất của bản thảo, và Bước 4 sẽ quay lại với nó.

Trên một không gian phẳng như vậy, một tổng các mạng rẻ xấp xỉ $m$ bản sao với sai số tốt hơn mọi tốc độ $2^{-cm}$ phải tốn ít nhất $m\,w(Y)-o(m)$ (Định lý 6.1). Các sai số cho trước trong (1.1) là những số cố định, không nhỏ theo hàm mũ. Bước tiếp theo tạo ra độ chính xác còn thiếu.

### Bước 2: lặp lại phép xấp xỉ trong một hộp lớn

Trước hết lấy một dây nối trên đường thẳng, tức $Y=I_d$ với hai đầu ở các vị trí $0$ và $1$. Cắt đoạn thẳng thành $R$ phần. Ma trận đơn vị là tích của $R$ ma trận đơn vị, mỗi phần một ma trận:

$$I_d=I_d\,I_d\cdots I_d.$$

Nếu khai triển cả ba chữ cùng lúc thì có $3^R$ từ. Để ước lượng chuẩn, trước tiên viết $Y=L+B$ với $B=Z+G=Y-L$. Mỗi vị trí chỉ có **hai** lựa chọn. Lợi ích là $\Vert B\Vert_F\le(1+\epsilon)\Vert Y\Vert_F$ với $\epsilon=\Vert L\Vert_F/\Vert Y\Vert_F$, ngay cả khi chuẩn riêng của $Z$ và $G$ đều lớn.

:::example Ba thừa số
Với đúng một chữ $L$, các từ sau khi nhóm là $LBB,BLB,BBL$. Nếu tách cả hai vị trí còn lại trong mỗi từ thì ta được $3\cdot2^2=12$ số hạng. Cận cho chuẩn của mỗi từ đã nhóm có thể tận dụng sự triệt tiêu giữa $Z$ và $G$.

:::theorem Hai ước lượng liên tiếp
Với $n$ thừa số, chọn $v>\alpha$ và $u>\beta$ sao cho $u+v<1$. Giả sử mỗi từ đã nhóm có $j$ chữ $L$ có độ lớn sau chuẩn hóa không quá $\epsilon^j(1+\epsilon)^{n-j}$. Tổng độ lớn của các từ bị loại do $j>vn$ không vượt quá $\bigl(2^{-v}(1+3\epsilon)\bigr)^n$. Sau khi tách các thừa số $B$ còn lại, mỗi từ chứa $g>un$ chữ $G$ có mọi phần tử chia hết cho $2^{qg-b(n-g)}$.

:::proof Đếm sai số nhỏ trước
Chọn $j$ vị trí cho chữ $L$ là xác định được toàn bộ từ đã nhóm. Với $j>vn$, nhân từng cận với $2^{j-vn}\ge1$ rồi lấy tổng trên mọi số lượng có thể. Theo định lý nhị thức, ta được
$$\sum_{j>vn}\binom nj\epsilon^j(1+\epsilon)^{n-j}\le2^{-vn}(2\epsilon+1+\epsilon)^n.$$
Biểu thức này giảm theo hàm mũ vì $v>\log_2(1+3\epsilon)$.

:::proof Sau đó xét tính chia hết
Chỉ trong các từ được giữ lại, thay mỗi $B$ bằng $Z+G$ rồi khai triển. Mỗi chữ $G$ đóng góp thừa số $2^q$. Mẫu số của cả $Z$ và $L=Y-Z-G$ đều là ước của $2^b$. Do đó từng tích và mọi tổng các tích có cùng số lượng từng chữ đều chia hết cho lũy thừa đã nêu. Số mũ thỏa mãn
$$qg-b(n-g)>(uq-(1-u)b)n>0,$$
vì $u>b/(b+q)$.

:::claim Nguồn gốc của giả thiết về chuẩn
Trong [Mục 8 của bản thảo](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L2226-L2279), các dấu và hoán vị ngẫu nhiên cho ước lượng trên đối với căn bậc hai của trung bình bình phương chuẩn sau khi chia cho thừa số biên $2^{A/2}$, với $A$ là số bit đi vào. Bất đẳng thức tam giác cho cận tương ứng đối với tổng bị loại. Có ít nhất một cách chọn dấu và hoán vị sao cho chuẩn của tổng không vượt quá cận đó.

Trong mặt phẳng, cùng ý tưởng đó dùng một hộp gồm $R\times R$ bản sao thu nhỏ, gọi là các ô lát (tile). Với một chỉ số được ba vị trí trở lên dùng chung, một chuỗi là không đủ. Bản thảo nối các ô lát kề nhau bằng các **phép kiểm tra chẵn lẻ** (parity check): tại mỗi điểm lưới, các ký hiệu cỡ $q_\nu$ đi tới đó phải có tổng bằng không modulo $q_\nu$. Nếu biết mọi ký hiệu trừ một, ký hiệu cuối cùng được xác định.

:::example Thể tích so với biên
Một hộp $R\times R$ ô lát có $R^2$ ô nhưng chỉ có khoảng $4R$ ô ở biên. Độ chính xác tăng theo thể tích. Số chỉ số mở tăng theo biên. Với $R=100$, đó là $10000$ so với khoảng $400$, nên có khoảng $25$ ô lát cho mỗi ô ở biên. Tỉ số này tăng không giới hạn.

### Bước 3: đếm những gì đi qua biên

Chọn một hướng trong mặt phẳng và quét hộp theo hướng đó. Các chỉ số đi vào ở biên xác định mọi chỉ số bên trong, từng ô lát một, thông qua các phép kiểm tra chẵn lẻ. Vậy tensor lý tưởng trên biên mang đúng số bit độc lập của các chỉ số đi vào.

:::claim Thông lượng qua biên, Bổ đề 7.1
Trên một không gian phẳng modular, một xấp xỉ có độ chính xác cao của tensor biên này tốn ít nhất trung bình, trên mọi hướng, của tổng vị trí theo hướng đó nhân số bit trên các chỉ số đi vào. Với hộp đang xét, trung bình này là $w(Y)$ cho mỗi ô lát trước khi thu nhỏ. Đây chính là phép lấy trung bình đã biến [độ rộng hình chiếu](#geometry) thành nửa chu vi.

Các từ được giữ lại cho một cận trên. Trên toàn hộp, tỉ lệ chữ L nhiều nhất khoảng $\alpha$, tỉ lệ chữ G nhiều nhất khoảng $\beta$, và phần còn lại là chữ Z. Mọi vị trí của một ô lát đều phải biết chữ nào được chọn, nên lựa chọn đó lại là một chỉ số chung trên $S$. Cỡ của nó trên mỗi ô lát do [entropy](#entropy) của ba tỉ lệ quyết định, nhiều nhất là $\log_23$ bit. Các số hạng sai số tốn nhiều nhất $w(Y)+\operatorname{diam}(S)\log_2D_Y$, bằng cách dồn mọi chỉ số về một vị trí. So sánh chi phí và thông lượng cho mỗi ô lát ta được

$$w(Y)\le(1-\alpha-\beta)\,\mathcal P(Z)+(\alpha+\beta)\bigl(w(Y)+\operatorname{diam}(S)\log_2D_Y\bigr)+\Delta(S)\log_23.$$

Chuyển $(\alpha+\beta)w(Y)$ sang vế trái, ta được (1.1).

### Bước 4: vì sao có không gian phẳng

Phép dựng là một quy nạp theo số chiều $k$. Có một đường thẳng modular vì một hạng trải phẳng cho khoảng cách một giữa hai vị trí bị tách, và đoạn thẳng giữa chúng có thể được lấp đầy rồi phóng to. Giả sử có một không gian phẳng modular $k$ chiều nhưng không có không gian phẳng modular $(k+1)$ chiều.

1. **Không có hình lập phương.** Khi đó các đỉnh của một hình lập phương Euclid $(k+1)$ chiều thậm chí không thể được xấp xỉ bằng khoảng cách của bất kỳ điểm phổ modular nào. Bản thảo dùng điều này để thay các nhóm dây nối xếp như một hình lập phương bằng một nguồn dây có tổng độ dài nhỏ hơn, sai khác hai loại sai số.
2. **Nén một phép tính.** Lấy một chương trình rất lớn dựng từ các cổng nhỏ, có ít đầu vào và đầu ra. Xem các dây bên trong nó như cạnh của những hình lập phương và thay chúng bằng những dây rẻ hơn.
3. **Mô phỏng kết quả.** Mạng đã nén được chạy như một phép tính có bộ nhớ. Mỗi lần truy cập bộ nhớ được xác minh bằng cách kiểm tra rằng một danh sách địa chỉ là một hoán vị, như trong một mạng sắp xếp.
4. **Lặp lại.** Các hoán vị được định tuyến với địa chỉ ngày càng ngắn, mỗi vòng tiết kiệm một lũy thừa cố định.
5. **Mâu thuẫn.** Cuối cùng, $E$ dây nối dài $2$ có thể được mô phỏng với chi phí nhiều nhất $(2-\delta)E$, với $\delta>0$ cố định. Các sai số nhỏ theo hàm mũ, và các mẫu số có nhiều nhất $E^{1+o(1)}$ bit. Bước 2 và Bước 3 trên không gian phẳng $k$ chiều sẵn có không cho phép điều này.

Nói ngắn gọn: nếu không gian hết chiều, mọi phép tính đều có thể được nén mãi mãi, kể cả một phép tính chỉ chuyển tiếp đầu vào của nó.

Với $k=1$, cận dưới cần dùng ở điểm 5 là một phát biểu về một ma trận, và nó suy ra từ [định lý cho một lát cắt cố định](#onecut) đã được chứng minh trong khóa học này.

### Thứ tự của lập luận

```mermaid
flowchart TD
A["Cận cho một lát cắt<br/>Mục 2"] --> L["Đường thẳng modular, k = 1"]
L --> F["Không gian phẳng modular k chiều"]
F --> H["Độ chính xác cao và thông lượng qua biên<br/>Mục 6-7"]
H --> B["Hộp ô lát, cận với hai loại sai số<br/>Mục 8"]
B --> I["Lập luận nén<br/>Mục 9-15"]
I --> F
B --> T["Định lý trong mặt phẳng, k = 2"]
B --> N["Trường số<br/>Mục 16"]
```

| Bước | Tình trạng trong khóa học |
|---|---|
| Cận hạng trên một lát cắt | Đã chứng minh: [loss](#loss), [lower](#lower), [compare](#compare), [onecut](#onecut) |
| Quy tắc cho tổng, khoảng cách, cận trên cho ba vị trí | Đã chứng minh: [spectral](#spectral), [site-distance](#site-distance), [triangle-rate](#triangle-rate) |
| Tính chia hết và độ lớn của các từ | Đã chứng minh ở trên với giả thiết về chuẩn sau khi nhóm |
| Không gian phẳng, giá của chỉ số chung trên đó, thông lượng qua biên, phép nén | Khẳng định của bản thảo, chưa được kiểm chứng ở đây |

:::check
Cho $b=1$ và $q=3$. $\beta$ bằng bao nhiêu?
Dùng $\beta=b/(b+q)$.
$1/(1+3)=0.25$.
0.25|1/4|0,25

:::check
Giữ $b=1$ và $q=3$. Một từ có $100$ chữ, trong đó $40$ chữ là G. Từ đó chắc chắn chia hết cho lũy thừa nào của hai? Nhập số mũ.
Mỗi chữ G đóng góp $3$, và mỗi chữ còn lại có thể làm mất $1$.
Số mũ là $3\cdot40-1\cdot60=60$.
60

:::exercise
Suy ra (1.1) từ phép so sánh chi phí và thông lượng ở Bước 3.
Gom các số hạng chứa $w(Y)$.
Viết $\gamma=\alpha+\beta$. Phép so sánh nói rằng $w(Y)\le(1-\gamma)\mathcal P(Z)+\gamma w(Y)+\gamma\operatorname{diam}(S)\log_2D_Y+\Delta(S)\log_23$. Trừ $\gamma w(Y)$ và $(1-\gamma)\mathcal P(Z)$ ở cả hai vế. Vế trái trở thành $(1-\gamma)(w(Y)-\mathcal P(Z))$, và đó chính là (1.1).

:::exercise
Chứng minh rằng cả ba phép trải phẳng của $U$ có hạng $d$.
Xét các hàng tại vị trí $A$ và dùng tính đối xứng của $U$.
Hàng ứng với $e_1$ có các số một ở các cột $(j,j)$ với $2\le j\le d$. Hàng ứng với $e_j$, $j\ge2$, có các số một ở $(1,j)$ và $(j,1)$. Cả $d$ hàng này khác không và không có hai hàng nào cùng có số một ở một cột, nên chúng độc lập. Tensor không đổi khi hoán vị ba vị trí, nên các lát cắt khác cho cùng hạng.

### Tóm tắt

- Hạng qua các lát cắt không phân biệt được $Y$ với tổng rẻ hơn $U$, nên chứng minh cần một phiếm hàm duy nhất có quy tắc cho tổng và có khoảng cách Euclid.
- Lặp lại phép xấp xỉ trong một hộp biến các sai số cố định thành các sai số nhỏ theo hàm mũ. Thể tích cung cấp độ chính xác, còn biên cung cấp các chỉ số.
- So sánh chi phí của các từ được giữ lại với thông lượng qua biên cho cận với hai loại sai số.
- Các không gian phẳng được dựng bằng quy nạp theo số chiều. Nếu thiếu chiều tiếp theo, các phép tính có thể được nén xuống dưới một cận đã chứng minh.
- Các bước được ghi là khẳng định chưa được kiểm tra ở đây, và bản thảo chưa qua bình duyệt.

Bài tiếp theo cho thấy vì sao một cận về tensor lại nói được điều gì đó về các con số.

## Từ cận dưới đến lý thuyết số | trace-bound | From the bound to number theory | Preprint claim

Chặng 9 gặp đi gặp lại một trở ngại: một số nguyên không thể nhỏ tại mọi [chỗ](#places) cùng một lúc. Bài này biến trở ngại đó thành một giới hạn cho phép xấp xỉ, trước hết với từng con số rồi với tensor. Phiên bản tensor dùng cả hai loại sai số của [mô hình](#atgintro) cùng một lúc, và đó là lý do bản thảo gọi chủ đề của mình là số học.

### Một số tại hai chỗ

Lấy $\alpha=a+b\sqrt2$ với $a,b$ nguyên. Hai phép nhúng thực gửi nó tới $\sigma_1(\alpha)=a+b\sqrt2$ và $\sigma_2(\alpha)=a-b\sqrt2$. Tổng của chúng là [vết](#trace) $2a$.

:::theorem Hai mục tiêu loại trừ nhau
Không có $\alpha=a+b\sqrt2$ nào với $a,b$ nguyên thỏa mãn cả $|\sigma_1(\alpha)-1|<\tfrac12$ và $|\sigma_2(\alpha)|<\tfrac12$.

:::proof
Giả sử cả hai bất đẳng thức đều đúng. Khi đó vết $\sigma_1(\alpha)+\sigma_2(\alpha)$ nằm thực sự giữa $0$ và $2$. Nhưng nó bằng $2a$, một số nguyên chẵn. Không có số nguyên chẵn nào nằm giữa $0$ và $2$.

Chứng minh có hai phần, và mọi phiên bản về sau đều giữ chúng. Số học nói rằng vết **chia hết**. Giải tích nói rằng vết **gần mục tiêu**. Không số nào làm được cả hai.

Mẫu số làm kết luận yếu đi. Số $\tfrac12+\tfrac5{14}\sqrt2$ cách $1$ không quá $0.006$ tại chỗ thứ nhất và cách $0$ không quá $0.006$ tại chỗ thứ hai. Vì vậy một phiên bản định lượng phải tính đến [độ cao](#heights) của $\alpha$.

### Chọn một nhân tử

Giả sử chỉ một trong các chỗ cho thông tin hữu ích về $\alpha$. Ta có thể thay $\alpha$ bằng $\xi\alpha$, trong đó nhân tử $\xi$ là một phần tử của trường do ta chọn. Ta muốn

- $\xi$ chia hết cho $2^q$, để vết của $\xi\alpha$ chia hết cho $2^q$ mỗi khi $\alpha$ không có mẫu số;
- $\sigma(\xi)$ gần $1$ tại chỗ mà ta quan tâm;
- $\sigma(\xi)$ gần $0$ tại các chỗ khác.

:::example Cái giá của một nhân tử
Lấy $\xi=8(27-19\sqrt2)$. Nó chia hết cho $2^3$, và
$$\sigma_1(\xi)\approx1.0395,\qquad\sigma_2(\xi)\approx430.96,\qquad\sigma_1(\xi)\,\sigma_2(\xi)=64\cdot(27^2-2\cdot19^2)=448.$$
Hai mong muốn đầu được thỏa mãn. Mong muốn thứ ba thất bại nặng nề, và buộc phải như vậy. Với $\xi=2^q\eta$ khác không và $\eta$ thuộc $\mathbb{Z}[\sqrt2]$, tích bằng $4^q$ nhân với số nguyên khác không $N(\eta)$. Vậy $|\sigma_1(\xi)|\approx1$ buộc $|\sigma_2(\xi)|$ phải vào khoảng $4^q$ hoặc lớn hơn.

Việc nhỏ tại số nguyên tố $2$ và được kiểm soát tại một chỗ thực phải được trả giá bằng việc lớn ở một nơi khác. Trên $\mathbb{Q}$, cái giá đó có thể chuyển sang một số nguyên tố khác.

:::theorem Một nhân tử trên các số hữu tỉ
Với mọi $q\ge1$ và $\eta>0$, có một phân số $\xi=2^qm/3^k$ với các số nguyên $m$ và $k\ge0$ sao cho $|\xi-1|\le\eta$.

:::proof
Chọn $k$ sao cho $2^q/(2\cdot3^k)\le\eta$, và gọi $m$ là một số nguyên gần $3^k/2^q$ nhất. Khi đó $|m-3^k/2^q|\le\tfrac12$. Nhân với $2^q/3^k$.

Với $q=3$ và $k=4$, $3^4/8=10.125$, nên $m=10$ và $\xi=80/81$. Số $\xi$ này chia hết cho $8$ và gần $1$, và mẫu số $3^4$ làm nó lớn tại số nguyên tố $3$.

:::claim Bổ đề phủ, Bổ đề 16.3
Trên một trường số $K$ bậc $r$, tại mỗi chỗ $v$ hãy cho trước một mục tiêu và một sai số cho phép cỡ $2^{r_v}$ quanh nó, trong đó tại hầu hết các số nguyên tố chỉ yêu cầu tính nguyên. Viết $d_v$ cho bậc địa phương tại $v$ chia cho $r$. Có một phần tử của $K$ thỏa mãn mọi điều kiện này nếu
$$\sum_vd_vr_v\ge\log_2\bigl(r\,|\operatorname{disc}K|^{1/r}\bigr).$$
Ở đây $\operatorname{disc}K$ là biệt thức của $K$, một số nguyên chỉ phụ thuộc vào trường. Với $\mathbb{Q}(\sqrt2)$ nó bằng $8$.

Tổng này là một ngân sách. Yêu cầu chặt có $r_v$ âm, và yêu cầu rộng rãi có $r_v$ dương. Chứng minh kết hợp định lý thặng dư Trung Hoa tại các số nguyên tố với một phát biểu về dàn (lattice) tại các chỗ thực và phức.

### Cùng lập luận đó cho tensor

Bây giờ cho $T$ là một tensor có các phần tử thuộc một trường số $K$. Áp dụng một phép nhúng $\sigma$ vào mọi phần tử cho một tensor phức $\sigma(T)$. Giả sử tại một phép nhúng thực $\iota$, tensor $\iota(T)$ rất gần một tích $Y$ của các chỉ số chung. Cũng giả sử rằng tại một số chỗ khác, gọi là các chỗ **được chọn**, $\sigma(T)$ rất gần một mạng rẻ $A_\sigma$. Viết $C$ cho tập các phép nhúng ứng với những chỗ này.

Chọn $\xi$ sao cho vết chia hết cho $2^q$, với $\sigma(\xi)$ gần $1$ tại $\iota$, gần $0$ tại các chỗ không được chọn, và lớn đến mức cần thiết tại các chỗ được chọn. Cộng các số hạng theo từng phần tử:

$$G=\sum_\sigma\sigma(\xi)\,\sigma(T)=Y+A+R,\qquad A=\sum_{\sigma\in C}\sigma(\xi)\,A_\sigma.$$

Ở đây $R$ gom mọi thứ đã bị xấp xỉ. Sắp xếp lại ta được

$$Y=(-A)+G-R.$$

Đây là một phân tích thuộc loại được nghiên cứu ở chặng 10. Phần $-A$ là một tổng các mạng rẻ, $G$ chia hết cho $2^q$, và $R$ nhỏ theo chuẩn.

Hãy so sánh với trường hợp từng con số. Ở đó, mọi số hạng của vết trừ một số hạng đều phải nhỏ. Ở đây, các số hạng tại những chỗ được chọn có thể **rất lớn**, vì một thừa số vô hướng không làm thay đổi chi phí của một mạng. Chúng chỉ cần rẻ. Nếu mẫu số của $A$ và số số hạng của nó cũng được kiểm soát, cận dưới nói rằng $A$ không thể tốn ít hơn $w(Y)$ một cách đáng kể.

### Phép xấp xỉ rẻ có thể chính xác đến đâu?

Tại một chỗ được chọn, sai số trong $\sigma(T)$ bị nhân với $\sigma(\xi)$. Nếu $\sigma(T)$ khớp với $A_\sigma$ tới $Q$ bit và $|\sigma(\xi)|=2^h$, sai số thu được vào khoảng $2^{h-Q}$. Vậy lập luận cần $Q$ lớn hơn $h$. Ngân sách ở trên quyết định $h$ phải lớn đến đâu: chia hết nhiều hơn và triệt tiêu nhiều hơn tại các chỗ khác cần $h$ lớn hơn. Nếu các chỗ được chọn có tổng trọng số $\rho$, mỗi chỗ nhận khoảng tổng nhu cầu chia cho $\rho$.

:::definition Chứng nhận đa thức (dạng giản lược)
Một tensor $V$ có một **chứng nhận với cận $u$** (polynomial certificate) nếu nó thuộc một họ tensor cho bởi các đa thức hệ số nguyên theo một số tham số, và mọi thành viên của họ có $\mathcal P\le u$. Với một mạng, các tham số là các phần tử của những ánh xạ cục bộ, và $u$ là chi phí dây nối của nó.

Cần đến chứng nhận vì $Z$ phải có các phần tử nhị nguyên. Bản thảo đổi các tham số thành tham số nhị nguyên, đôi khi thay đổi rất nhiều. Cận vẫn còn đúng vì nó đúng cho cả họ.

:::claim Chuyển qua các chỗ archimedes, Định lý 16.4
Cho mục tiêu có trọng số $w$, và cho $g>0$ là một khoảng hở có thể giảm chậm dọc theo dãy. Xét các tensor $T$ trên các trường số có cỡ nhiều nhất $H$, trong đó cỡ đếm số bit của các phần tử và của mẫu số chung. Dưới các điều kiện tăng trưởng cụ thể, không có dãy $T$ nào có đủ các tính chất sau.
1. Mọi liên hợp $\sigma(T)$ có một chứng nhận với cận $w+1$.
2. Tại một phép nhúng, $T$ cực kỳ gần mục tiêu.
3. Tại các chỗ thực hoặc phức khác có tổng trọng số $\rho$, $T$ khớp tới $Q$ bit với các tensor có chứng nhận với cận $w-g$, và $\rho Q\ge H/g^4$.

Nói bằng lời: một tensor cỡ $H$ trông giống mục tiêu đắt tại một chỗ thì không thể trông rẻ với độ chính xác cao tại quá nhiều chỗ khác. Định lý 16.7 là một phát biểu tương tự, trong đó các phép xấp xỉ rẻ nằm tại những chỗ trên một số nguyên tố cố định.

### Điều này cho gì và không cho gì

Định lý hạn chế các tensor đại số có dạng đặc biệt. Để áp dụng nó cho một câu hỏi cổ điển, trước hết phải dựng các tensor như vậy từ câu hỏi đó và kiểm tra mọi điều kiện tăng trưởng. [Chặng ứng dụng](#omega) xem xét các bản thảo thử làm điều này. Không bước nào trong số đó được kiểm chứng trong khóa học.

:::check
Số nguyên $m$ nào làm cho $\xi=8m/27$ gần $1$ nhất?
So sánh $m$ với $27/8$.
$27/8=3.375$, và số nguyên gần nhất là $3$, với $\xi=24/27$. Với $m=4$, khoảng cách lớn hơn: $32/27-1=5/27$ so với $3/27$.
3

:::check
Tại một chỗ được chọn, $|\sigma(\xi)|=2^{20}$. $\sigma(T)$ phải khớp với phép xấp xỉ rẻ của nó tới bao nhiêu bit để sai số thu được nhiều nhất là $2^{-10}$?
Nhân tử tiêu tốn đúng số bit của chính nó.
Ta cần $2^{20-Q}\le2^{-10}$, nên $Q\ge30$.
30

:::exercise
Cho $d\ge2$ là một số nguyên không chính phương. Chứng minh rằng định lý đầu tiên vẫn đúng khi thay $\sqrt2$ bằng $\sqrt d$. Sau đó giải thích vì sao nó sai với phần tử $\alpha=\tfrac{1+\sqrt5}2$ nếu cận $\tfrac12$ được thay bằng $0.62$.
Tính cả hai vết.
Với $a+b\sqrt d$, vết vẫn là $2a$, nên cùng chứng minh đó dùng được. Số $\tfrac{1+\sqrt5}2\approx1.618$ có giá trị kia là $\tfrac{1-\sqrt5}2\approx-0.618$. Cả hai khoảng cách đều vào khoảng $0.618$, nhỏ hơn $0.62$. Vết của nó là $1$, một số lẻ. Số này không có dạng $a+b\sqrt5$ với $a,b$ nguyên, mặc dù nó là một [số nguyên đại số](#integers).

:::exercise
Trong lập luận cho từng con số, mọi số hạng trừ một số hạng đều phải nhỏ. Hãy cho một tổng $G=Y+A+R$ các ma trận $2\times2$ với $Y=I_2$ và $G$ chia hết cho $2^q$, trong đó $A$ có hạng một, một số phần tử của $A$ có giá trị tuyệt đối ít nhất $2^q$, và $R$ nhỏ.
Dùng phép ["gần như gian lận"](#errors).
Đặt $M=2^q$. Phép đó viết $I_2=Z+G+L$ với $Z=\begin{bmatrix}1&1/M\\M&1\end{bmatrix}$, $G=\begin{bmatrix}0&0\\-M&0\end{bmatrix}$ và $L=\begin{bmatrix}0&-1/M\\0&0\end{bmatrix}$. Đặt $A=-Z$ và $R=-L$. Khi đó $Y+A+R=I_2-Z-L=G$. Ở đây $A$ có hạng một và có một phần tử $-M$. Cận dưới không bị vi phạm, vì $Z$ cần $q$ bit mẫu số. Đây là lý do bản thảo phải kiểm soát mẫu số khi thay $-A$ bằng một tensor nhị nguyên.

### Tóm tắt

- Một vết vừa chia hết cho $2^q$ vừa gần mục tiêu thì ngăn cản phép xấp xỉ đồng thời, ngay cả với các số trong $\mathbb{Z}[\sqrt2]$.
- Một nhân tử thêm tính chia hết và triệt tiêu các chỗ không mong muốn. Công thức tích làm nó lớn tại một chỗ khác.
- Với tensor, các số hạng lớn được cho phép miễn là chúng là các mạng rẻ. Điều này tạo ra đúng phân tích $Y=Z+G+L$ của mô hình.
- Các định lý chuyển của bản thảo làm điều này trở nên định lượng. Ở đây chúng là các khẳng định, không phải kết quả đã được kiểm chứng.

Bài tiếp theo dùng cả chặng này để kiểm tra một khẳng định về chỉ số chung.

## Bài tổng kết · Kiểm tra một khẳng định | capstone | Capstone · Audit a claim | Guided synthesis

Có người đề xuất lối tắt sau. “Tôi có thể chia sẻ tám nhãn trên một tam giác 3–4–5 với chi phí 15 đơn vị cho mỗi bản sao. Tôi chỉ cần một dây nối dọc theo cạnh dài nhất. Tôi có thể làm cho đỉnh còn lại khớp bằng xử lý cục bộ.” Bạn sẽ xem xét khẳng định đó như thế nào?

### Xét một bản sao trước

Gọi đỉnh thứ ba là C. Một dây nối giữa A và B, với C cố định, có hạng trải phẳng bằng một qua lát cắt C với AB. Các ánh xạ cục bộ bảo toàn chặn trên bằng một qua lát cắt này. Tensor bằng nhau ba chiều mong muốn có tám hàng độc lập trong phép trải phẳng đó. Điều này lập tức loại bỏ cách xây dựng chính xác một số hạng được đề xuất.

### Sau đó kiểm tra một phiên bản mạnh hơn

Giả sử có $n^3$ số hạng đã xử lý cục bộ cho $n$ bản sao. Mỗi số hạng có chi phí nhiều nhất $15n$. Cho phép $Z_n$ nguyên, lấy $q_n=n$, cho phép $G_n$ chia hết cho $2^n$ và $L_n$ có chuẩn tương đối nhiều nhất $1/n$. Giả sử mọi điều kiện về tensor đích và về phân tích trong [định lý phẳng](#planar) đều được thỏa mãn.

Số số hạng thỏa điều kiện vì $3\log_2(n)/n\to0$. Ta có thể lấy $b_n=0$. Trọng số hình học bằng 18. Chọn $\eta=1$, định lý đã phát biểu về sau sẽ đòi hỏi một chi phí nào đó ít nhất bằng $17n$. Điều đó mâu thuẫn với mức trần được đề xuất. Kết luận thứ hai này có điều kiện, phụ thuộc vào kết quả của bản thảo (preprint).

```mermaid
flowchart TD
A[Đọc khẳng định được đề xuất] --> B[Một dây nối chính xác]
A --> C[Nhiều số hạng xấp xỉ]
B --> D[So sánh hạng qua lát cắt]
C --> E[Kiểm tra mọi giả thiết]
E --> F[Áp dụng chặn đã công bố]
```

:::check
Giữ mức trần chi phí 15 cho mỗi bản sao. Hiệu giữa mức 17 bắt buộc và mức trần được đề xuất cho mỗi bản sao là bao nhiêu?
Trừ hai tốc độ, không nhân với số bản sao.
Khoảng cách là hai cho mỗi bản sao, hay $2n$ tổng cộng.
2

:::exercise
Xây dựng một cách xây dựng chính xác hợp lệ cho cùng tam giác và so sánh chi phí của nó với 18. Sau đó giải thích tác động của việc cho phép $8^n$ số hạng.
Dùng hai cạnh ngắn hơn và phép kiểm tra bằng nhau tại đỉnh chung của chúng.
Hai dây tốn $3(3+4)=21$ mỗi bản sao. [Phương pháp ba dây](#triangle-rate) chia sẻ $3n$ bit với $3n/2+o(n)$ bit trên mỗi cạnh. Tổng chi phí bằng $(3+4+5)(3n/2+o(n))=18n+o(n)$. Với $8^n$ số hạng, khai triển theo cơ sở không cần dây nhưng $\log_2(8^n)/n=3$ vi phạm điều kiện về số số hạng.

### Cách tiếp tục đọc

Về đại số tuyến tính, hãy xem lại [khóa Linear Algebra của MIT](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) song song với chặng 1 và 2. Về số học, hãy xem [khóa Introduction to Arithmetic Geometry của MIT](https://ocw.mit.edu/courses/18-782-introduction-to-arithmetic-geometry-fall-2013/) sau khi đã học xong các chặng 6–9.

Đọc [ấn bản ngày 11 tháng 12](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026) với ghi chép ba cột. Ghi lại các định nghĩa, các phát biểu mà giờ bạn đã chứng minh được, và các kết quả bạn tiếp nhận từ các tác giả. Hãy thử dựng lại chứng minh ba bước của chặng 10 mà không nhìn tài liệu. Khi đến lập luận phẳng, hãy xác định chính xác bước nào đòi hỏi nhiều hơn một định thức con của một ma trận. Khóa học này chứng minh trường hợp một lát cắt cố định, [phác thảo lập luận tổng quát](#proof-outline) và suy ra các hệ quả. Khóa học không xác nhận toàn bộ chứng minh của bản thảo.
