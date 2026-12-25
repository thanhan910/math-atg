# 11. Nghiên cứu | Kiểm tra khẳng định, câu hỏi mở và cách đọc bản thảo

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
Hai dây nối mỗi dây mang ba bit, cho $3(3+4)=21$ mỗi bản sao. Điều này cho một chặn trên và để lại khoảng cách bằng ba. Với $8^n$ số hạng, khai triển theo cơ sở không dùng dây nối nào, nhưng $\log_2(8^n)/n=3$ vi phạm giả thiết của định lý.

### Cách tiếp tục đọc

Về đại số tuyến tính, hãy xem lại [khóa Linear Algebra của MIT](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) song song với chặng 1 và 2. Về số học, hãy xem [khóa Introduction to Arithmetic Geometry của MIT](https://ocw.mit.edu/courses/18-782-introduction-to-arithmetic-geometry-fall-2013/) sau khi đã học xong các chặng 6–9.

Đọc [ấn bản ngày 11 tháng 12](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026) với ghi chép ba cột. Ghi lại các định nghĩa, các phát biểu mà giờ bạn đã chứng minh được, và các kết quả bạn tiếp nhận từ các tác giả. Hãy thử dựng lại chứng minh ba bước của chặng 10 mà không nhìn tài liệu. Khi đến lập luận phẳng, hãy xác định chính xác bước nào đòi hỏi nhiều hơn một định thức con của một ma trận. Khóa học này dừng ở phát biểu và các hệ quả của nó. Khóa học không xác nhận toàn bộ chứng minh của bản thảo.

## Câu hỏi mở và hướng mở rộng | open | Open questions and extensions | Research

Bài này tập hợp các câu hỏi để tìm hiểu sau [bài tổng kết](#capstone). Mỗi mục nêu một câu hỏi, ghi lại những gì khóa học đã thực sự xác lập về nó, và gợi ý một bước đầu tiên. Không câu hỏi nào dưới đây là một kết quả, và chúng tôi không khẳng định rằng bất kỳ câu hỏi nào là câu hỏi mở trong tài liệu nghiên cứu; điều đó cần được kiểm tra đối chiếu với [bản thảo](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026) và các bài báo mà nó trích dẫn. Một mục chứa một phép kiểm chứng bạn có thể thực hiện trọn vẹn: chứng minh hai vị trí đúng với mọi số nguyên tố $p$ thay cho 2.

### Câu hỏi 1: khoảng cách đối với tam giác đều đơn vị

[Bài về lát cắt](#cuts) ghi lại hai sự kiện cho $n$ bit được chia sẻ tại các đỉnh của một tam giác đều đơn vị.

- **Đã xác lập trong khóa học.** Cách xây dựng chính xác với [hai dây nối](#wires) có chi phí $2n$.
- **Khẳng định của bản thảo.** [Định lý phẳng](#planar) công bố chặn dưới $3n/2-o(n)$ trong mô hình xấp xỉ.

:::note Đây là một câu hỏi, không phải một kết quả
Chi phí nhỏ nhất đạt được trên mỗi bản sao, $\lim C_n/n$ (nếu giới hạn tồn tại), trong mô hình có số số hạng dưới mũ và cả hai loại sai số là bao nhiêu? Hai sự kiện trên chỉ nói rằng nó nằm giữa $3/2$ (nếu bản thảo đúng) và $2$. Liệu các cách xây dựng với nhiều số hạng, số hạng xấp xỉ, hay một cách định tuyến khéo léo hơn có thể xuống dưới $2$ hay không, không được quyết định bởi bất kỳ điều gì trong khóa học này.

Một bước đầu tiên là tìm kiếm trên các trường hợp nhỏ: với $n=1,2$ và các phân tích chính xác ($G=L=0$), thử viết tensor bằng nhau thành một tổng ngắn các tích dây nối đã xử lý cục bộ mà chi phí lớn nhất nhỏ hơn $2n$, và ghi lại chi phí tốt nhất tìm được.

### Câu hỏi 2: các số nguyên tố khác thay cho 2

Mô hình dùng sai số chia hết cho $2^q$ và mẫu số $2^b$. Không có gì trong [chứng minh hai vị trí](#compare) phụ thuộc vào việc số nguyên tố là 2. Bây giờ ta kiểm chứng điều này từng bước.

:::theorem Chặn hai vị trí cho một số nguyên tố $p$
Cho $p$ là một số nguyên tố. Giả sử $I_d=Z+G+L$ trong đó $p^bZ$ có các phần tử nguyên, $G$ có các phần tử nguyên chia hết cho $p^q$ ($q\ge1$), và $\epsilon=\lVert L\rVert_F/\sqrt d<1$. Đặt $B=Z+G$, $s=\operatorname{rank}B$ và $R=\operatorname{rank}Z$. Khi đó
$$R\ge s\,\frac{q-\log_p\!\left(1+\epsilon\sqrt{d/s}\right)}{q+b},\qquad s\ge(1-\epsilon^2)d.$$

:::proof Theo ba bước với $p$ thay cho 2
**Bước 1** ([mất mát](#loss)) không nhắc đến số nguyên tố: mọi vectơ trong hạt nhân của $B=I_d-L$ thỏa mãn $Lv=v$, nên $d-s\le\lVert L\rVert_F^2=\epsilon^2d$.
**Bước 2** ([chặn dưới](#lower)): chọn một định thức con $s\times s$ khác không $D$ của $B$ và viết $U=p^bZ_*$, $V=p^bG_*$ trên cùng các hàng và cột. Cả hai đều nguyên, và mọi phần tử của $V$ chia hết cho $p^{b+q}$. Nhân $s$ cột với hệ số ta được $p^{bs}D=\det(U+V)$. Nếu $R\le s$, mọi số hạng còn lại của khai triển theo cột có ít nhất $s-R$ cột lấy từ $V$, nên $\det(U+V)$ là một số nguyên khác không chia hết cho $p^{(b+q)(s-R)}$. Do đó $p^{bs}|D|\ge p^{(b+q)(s-R)}$, tức là $|D|\ge p^{qs-(b+q)R}$.
**Bước 3** ([so sánh](#compare)) không nhắc đến số nguyên tố: $|D|\le(1+\epsilon\sqrt{d/s})^s$. Lấy $\log_p$ hai chặn ta được $qs-(b+q)R\le s\log_p(1+\epsilon\sqrt{d/s})$, sắp xếp lại thành bất đẳng thức đã phát biểu. Nếu $R>s$, bất đẳng thức đúng vì vế phải của nó nhiều nhất bằng $s$.

Thay đổi duy nhất là cơ số của logarit. [Ví dụ gần-gian-lận](#errors) cũng chuyển sang được: với $M=p^q$,

$$\begin{bmatrix}1&1/M\\M&1\end{bmatrix}+\begin{bmatrix}0&0\\-M&0\end{bmatrix}+\begin{bmatrix}0&-1/M\\0&0\end{bmatrix}=I_2,$$

và khử mẫu $1/M$ cần $b\ge q$.

:::note Đây là một câu hỏi, không phải một kết quả
Trường hợp hai vị trí chuyển sang được. Liệu phát biểu phẳng có chuyển sang sai số $p$-adic không, và khi đó chi phí liên quan đến $\log_p$ hay vẫn là $\log_2$ của kích thước nhãn? Bản thảo dùng lũy thừa của hai trong mô hình của nó; khóa học chưa kiểm tra lập luận phẳng của nó phụ thuộc vào số nguyên tố như thế nào.

### Câu hỏi 3: vị trí trong số chiều cao hơn

Trọng số dùng nửa chu vi của một bao lồi trong mặt phẳng. Mục 2 của bản thảo biểu diễn nửa chu vi này như một trung bình Gauss trên các lát cắt mặt phẳng bởi đường thẳng; trung bình đó được định nghĩa cho các điểm trong số chiều bất kỳ.

:::note Đây là một câu hỏi, không phải một kết quả
Với các vị trí trong $\mathbb{R}^3$, trọng số đúng cho một nhãn được chia sẻ bởi bốn vị trí trở lên là gì, và liệu một chặn dưới kiểu phẳng có đúng với trọng số đó không? Bài tập thứ hai cho thấy với hai hoặc ba vị trí thì không có gì mới xảy ra, vì các vị trí như vậy nằm trên một đường thẳng hoặc trong một mặt phẳng.

### Câu hỏi 4: các chuẩn khác, và xấp xỉ chính xác so với xấp xỉ biên

Sai số $L_n$ được đo bằng chuẩn Frobenius. Khóa học dùng chuẩn Frobenius vì ước lượng thể tích trong bài [Đo một sai số](#norms).

:::note Đây là các câu hỏi, không phải kết quả
(a) Điều gì xảy ra với chứng minh hai vị trí nếu thay vào đó $L$ nhỏ theo chuẩn toán tử hoặc theo chuẩn phần tử lớn nhất? Bước 1 đã dùng đồng nhất thức $\sum_j\lVert Lu_j\rVert^2=\lVert L\rVert_F^2$; một chuẩn khác cần một cách khác để chặn số chiều của hạt nhân. (b) [Hạng biên](#border) cho phép một họ $Z(\varepsilon)\to Y$ với $\varepsilon\to0$ và không kiểm soát độ lớn của các hệ số. Trong mô hình ATG, ngân sách mẫu số $b_n/q_n\to0$ chính là điều loại trừ [gần-gian-lận](#errors). Các cách xây dựng kiểu biên tương tác với ngân sách mẫu số như thế nào?

### Câu hỏi 5: thực nghiệm tính toán

Các trường hợp nhỏ có thể tính chính xác bằng phân số.

- Với $d=2,3,4$, tìm kiếm trên các ma trận nguyên $Z$ có phần tử nhỏ và hạng $R<d$ sao cho $I_d-Z$ chia hết cho $2$ ngoại trừ một sai số nhỏ; so sánh $\epsilon$ tốt nhất tìm được với chặn của Câu hỏi 2.
- Tính hạng trải phẳng của các tích dây nối đã xử lý cục bộ trên ba vị trí và kiểm tra [chặn lát cắt](#cutbound) trên các ví dụ ngẫu nhiên.
- Lặp lại cả hai thực nghiệm với $p=3$.

:::check
Trong định lý cho số nguyên tố $p$, lấy $p=3$, $d=s=9$, $\epsilon=0$, $q=2$ và $b=1$. Định lý cho chặn dưới nào đối với $R$?
Logarit của một bằng không trong mọi cơ số.
$R\ge9\cdot2/(2+1)=6$.
6

:::exercise
Thực hiện gần-gian-lận với $p=3$ và $q=2$. Viết ra ba ma trận, kiểm tra tổng, và cho giá trị $b$ nhỏ nhất cùng sai số tương đối $\epsilon$.
Đặt $M=9$.
$Z=\begin{bmatrix}1&1/9\\9&1\end{bmatrix}$ có hạng một (cột thứ nhất bằng 9 lần cột thứ hai), $G=\begin{bmatrix}0&0\\-9&0\end{bmatrix}$ chia hết cho $3^2$, và $L=\begin{bmatrix}0&-1/9\\0&0\end{bmatrix}$. Cộng từng phần tử, tổng bằng $I_2$. Khử mẫu $1/9$ đòi hỏi $3^bZ$ nguyên, nên $b\ge2=q$. Khi đó $\lVert L\rVert_F=1/9$ và $\epsilon=1/(9\sqrt2)$.

:::exercise
Chứng tỏ rằng với ba điểm $x,y,z$ trong $\mathbb{R}^3$, một trung bình Gauss được chuẩn hóa sao cho hai điểm nhận khoảng cách giữa chúng làm trọng số sẽ cho nửa chu vi của tam giác $xyz$.
Với các số thực $\alpha\le\beta\le\gamma$, độ trải $\gamma-\alpha$ bằng một nửa của $|\alpha-\beta|+|\beta-\gamma|+|\alpha-\gamma|$. Áp dụng điều này cho các hình chiếu $g\cdot x$, $g\cdot y$, $g\cdot z$.
Với mọi vectơ $g$, độ trải của ba hình chiếu bằng $\tfrac12(|g\cdot(x-y)|+|g\cdot(y-z)|+|g\cdot(x-z)|)$, vì $(\beta-\alpha)+(\gamma-\beta)+(\gamma-\alpha)=2(\gamma-\alpha)$. Với $g$ Gauss chuẩn trong $\mathbb{R}^3$, $g\cdot u$ là biến chuẩn có độ lệch chuẩn $\lVert u\rVert$, nên $\mathbb{E}|g\cdot u|=c\lVert u\rVert$ với một hằng số $c$ không phụ thuộc số chiều. Với cách chuẩn hóa để hai điểm nhận trọng số bằng khoảng cách giữa chúng (độ trải trung bình chia cho $c$), ba điểm nhận $\tfrac12(\lVert x-y\rVert+\lVert y-z\rVert+\lVert x-z\rVert)$, tức nửa chu vi.

### Tóm tắt

- Với tam giác đơn vị, khóa học có chi phí chính xác $2n$ và bản thảo công bố $3n/2-o(n)$; tốc độ tốt nhất là một câu hỏi cần tìm hiểu.
- Chứng minh hai vị trí đúng nguyên văn với mọi số nguyên tố $p$, với $\log_p$ thay cho $\log_2$; điều này đã được kiểm chứng ở trên.
- Vị trí trong số chiều cao hơn, các chuẩn sai số khác và xấp xỉ kiểu biên là các câu hỏi, không phải kết quả.
- Tính toán chính xác bằng phân số là một cách thực tế để kiểm tra các trường hợp nhỏ.

Bài tiếp theo biến các câu hỏi này thành một kế hoạch đọc chính bản thảo.

## Cách đọc bản thảo | reading | How to read the manuscript | Research

Bài cuối cùng này là một kế hoạch đọc bản thảo *Arithmetic tensor geometry* (Hình học tensor số học) ([thư mục nguồn](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026), [paper.pdf](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)). Bài đưa ra một phương pháp ghi chép, một danh sách đối chiếu gắn mỗi thành phần của bài báo với bài giảng chuẩn bị cho nó, một quy trình kiểm tra một khẳng định bằng trường hợp nhỏ và mã, và một danh sách giáo trình. Bài tiếp nối các [câu hỏi mở](#open) và lời khuyên ở cuối [bài tổng kết](#capstone).

### Biết mình đang đọc gì

:::note Tài liệu
Trang tiêu đề của tệp PDF ghi "Arithmetic tensor geometry", ghi tác giả là OpenAI, và đề ngày 9 tháng 12 năm 2026; tên thư mục ghi ngày 11 tháng 12 năm 2026. Đây là một bản thảo: nó chưa được bình duyệt. Dàn ý trong phần mở đầu chia bài báo thành Mục 2 (một chặn hạng cho một phép trải phẳng), Phần I (các phiếm hàm phổ cộng đúng trên các tổng), Phần II (phép so sánh với cả hai loại sai số, Mục 6–8), Phần III (một cách xây dựng bằng quy nạp theo số chiều, Mục 9–15) và Phần IV (vết của trường và ứng dụng, Mục 16–17), tiếp theo là các phụ lục.

:::claim Điều bài báo nói rằng nó chứng minh
Phần tóm tắt phát biểu một chặn dưới $nw(Y)-o(n)$ cho chi phí lớn nhất của một số hạng, chặn tam giác $3n/2-o(n)$, và các ứng dụng cho xấp xỉ đồng thời tại các chỗ (place) archimedes và tại các chỗ nằm trên một số nguyên tố cố định. Khóa học chưa kiểm tra điều nào trong số này ngoài trường hợp hai vị trí.

Hãy lường trước rằng bài báo dựa vào các công trình trước. Định lý 1.1 của nó xây dựng trên các kết quả được trích dẫn về phổ tiệm cận của tensor, mà khóa học này không đề cập. Một phát biểu phụ thuộc vào một trích dẫn là một phát biểu bạn tạm tin cho đến khi đọc bài báo được trích dẫn.

### Ghi chép ba cột

:::definition Ghi chép ba cột
Với mỗi mục, giữ một trang có ba cột: **Định nghĩa** (mọi thuật ngữ và ký hiệu mới, viết bằng lời của bạn kèm một ví dụ nhỏ), **Phát biểu bạn chứng minh được** (kèm bài giảng của khóa học chuẩn bị cho chứng minh), và **Phát biểu tạm tin** (kèm lý do: một trích dẫn, một chứng minh dài bạn chưa đọc xong, hoặc một bước bạn chưa hiểu).

Một hàng mẫu cho Mục 2 của bài báo:

| Định nghĩa | Phát biểu bạn chứng minh được | Phát biểu tạm tin |
|---|---|---|
| Lát cắt, trải phẳng, hạng $r$ của một tích các chỉ số chung qua một lát cắt | Định lý 2.1 với $Y=I_d$: đây là [mất mát](#loss), [chặn dưới](#lower), [so sánh](#compare) | Định lý 2.1 với $Y$ tổng quát, cho đến khi bạn kiểm tra bước chọn khối |
| Tích phân Gauss trên lát cắt của $\log_2$ hạng | Với ba điểm, độ trải của ba hình chiếu bằng nửa tổng các hiệu từng cặp ([câu hỏi mở](#open), bài tập 2) | Sự đồng nhất với nửa chu vi cho mọi đa giác lồi, cho đến khi bạn kiểm tra nó |

Chỉ chuyển một phát biểu từ cột thứ ba sang cột thứ hai khi bạn đã tự viết ra một chứng minh.

### Danh sách đối chiếu: các thành phần và bài giảng chuẩn bị cho chúng

| Thành phần trong bài báo | Được chuẩn bị bởi |
|---|---|
| Ma trận, hạng, hạt nhân, định thức con | [hạng](#rank), [định thức con](#minors) |
| Chuẩn Frobenius và chặn thể tích (kiểu Hadamard) | [chuẩn](#norms) |
| Tích tensor, trải phẳng, hạng lát cắt | [tensor](#tensor), [trải phẳng](#flatten), [chặn lát cắt](#cutbound) |
| Ánh xạ cục bộ (phép hạn chế tensor) | [dây nối](#wires), [phép hạn chế](#restriction) |
| Chỉ số chung, dây nối, độ dài dây nối có trọng số, trọng số nửa chu vi | [dây nối](#wires), [hình học](#geometry) |
| Mẫu số dạng lũy thừa của hai và sai số chia hết cho $2^q$ | [định giá](#valuation), [số p-adic](#padics), [sai số](#errors) |
| Chặn hạng với hai loại sai số (Định lý 2.1) | [mất mát](#loss), [chặn dưới](#lower), [so sánh](#compare) |
| Vì sao hạng lát cắt không cộng lại qua các số hạng | [lát cắt](#cuts) |
| Chặn phẳng được công bố (Hệ quả 1.2) | [định lý phẳng](#planar) |
| Vết của trường, phép nhúng, chỗ | [vết](#trace), [chỗ](#places), [độ cao](#heights) |
| Giới hạn kiểu biên so với mẫu số bị chặn | [hạng biên](#border), [sai số](#errors) |
| Phiếm hàm phổ (Phần I) và Phần II–III | ngoài phạm vi khóa học này |

### Kiểm chứng một khẳng định: trường hợp nhỏ và mã

Một khẳng định về mọi $n$ có thể được kiểm tra tại $n=1,2,3$. Một quy trình:

1. Viết khẳng định với mọi lượng từ được nêu rõ.
2. Chọn trường hợp nhỏ nhất không tầm thường.
3. Tính chính xác bằng phân số, không bao giờ dùng số dấu phẩy động khi tính chia hết có ý nghĩa.
4. Nếu trường hợp đó khớp, thử phá khẳng định bằng cách thay đổi từng giả thiết một.

Chương trình sau kiểm tra hai phát biểu từ khóa học. Nó chỉ cần thư viện chuẩn của Python.

```python
# Kiểm tra chính xác bằng phân số (chỉ dùng thư viện chuẩn).
from fractions import Fraction as F
from itertools import product

def rank(rows):
    """Rank of a matrix given as a list of rows, by exact Gaussian elimination."""
    m = [[F(x) for x in row] for row in rows]
    r = 0
    for c in range(len(m[0]) if m else 0):
        p = next((i for i in range(r, len(m)) if m[i][c] != 0), None)
        if p is None:
            continue
        m[r], m[p] = m[p], m[r]
        for i in range(len(m)):
            if i != r and m[i][c] != 0:
                f = m[i][c] / m[r][c]
                m[i] = [a - f * b for a, b in zip(m[i], m[r])]
        r += 1
    return r

# 1. "Gần-gian-lận" 2x2: Z + G + L = I_2 với M = 2^q.
# In ra True với q = 1..6, với ||L||_F = 1/2, 1/4, ..., 1/64.
for q in range(1, 7):
    M = 2 ** q
    Z = [[F(1), F(1, M)], [F(M), F(1)]]
    G = [[0, 0], [-M, 0]]
    L = [[0, F(-1, M)], [0, 0]]
    S = [[Z[i][j] + G[i][j] + L[i][j] for j in range(2)] for i in range(2)]
    ok = S == [[1, 0], [0, 1]] and rank(Z) == 1 and all(g % M == 0 for row in G for g in row)
    print(f"q={q}: identity holds and rank(Z)=1: {ok}; ||L||_F = 1/{M}")

# 2. Hạng trải phẳng của tensor bằng nhau ba vị trí T[a][b][c] = 1 khi và chỉ khi a = b = c.
# In ra d d d với d = 2, 3, 4.
for d in (2, 3, 4):
    T = {(a, b, c): int(a == b == c) for a, b, c in product(range(d), repeat=3)}
    A_BC = [[T[a, b, c] for b in range(d) for c in range(d)] for a in range(d)]
    B_AC = [[T[a, b, c] for a in range(d) for c in range(d)] for b in range(d)]
    C_AB = [[T[a, b, c] for a in range(d) for b in range(d)] for c in range(d)]
    print(f"d={d}: ranks across A|BC, B|AC, C|AB =", rank(A_BC), rank(B_AC), rank(C_AB))
```

Phần thứ nhất xác nhận đồng nhất thức trong bài [sai số](#errors) và rằng $Z$ có hạng một. Phần thứ hai xác nhận rằng mọi lát cắt của tensor bằng nhau ba vị trí kích thước $d$ đều có hạng $d$, bằng với một dây nối đơn kích thước $d$. Chỉ riêng hạng lát cắt không thể thấy phần nửa chu vi tăng thêm, đó là lý do [bài về lát cắt](#cuts) và bài báo cần nhiều hơn các phép trải phẳng.

### Giáo trình

- Gilbert Strang, *Introduction to Linear Algebra*: chặng 1–2, góc nhìn tính toán.
- Sheldon Axler, *Linear Algebra Done Right*: chặng 1–2, chứng minh không dùng định thức trước.
- J. M. Landsberg, *Tensors: Geometry and Applications*: chặng 3–4, hạng tensor, hạng biên, trải phẳng.
- Peter Bürgisser, Michael Clausen và M. Amin Shokrollahi, *Algebraic Complexity Theory*: hạng tensor và phép nhân ma trận.
- David S. Dummit và Richard M. Foote, *Abstract Algebra*: nhóm, vành, trường và môđun (chặng 6).
- Kenneth Ireland và Michael Rosen, *A Classical Introduction to Modern Number Theory*: chặng 7.
- Fernando Q. Gouvêa, *p-adic Numbers: An Introduction*: chặng 8.
- Jean-Pierre Serre, *A Course in Arithmetic*: trường $p$-adic và định lý Hasse–Minkowski (chặng 9).
- Joseph H. Silverman và John Tate, *Rational Points on Elliptic Curves*: điểm hữu tỉ và độ cao (chặng 9 trở đi).
- David Cox, John Little và Donal O'Shea, *Ideals, Varieties, and Algorithms*: đa tạp affine và xạ ảnh (chặng 9).
- Jürgen Neukirch, *Algebraic Number Theory*: trường số, chỗ và phép làm đầy đủ.

:::check
Trong đầu ra của chương trình, hạng của phép trải phẳng A|BC của tensor bằng nhau ba vị trí với $d=3$ là bao nhiêu?
Mỗi hàng $a$ có đúng một số 1, ở cột $(a,a)$.
Ba hàng khác không và có giá rời nhau, nên hạng bằng 3.
3

:::exercise
Đặt phát biểu "với tam giác đều đơn vị, $n$ bit chia sẻ cần chi phí ít nhất $3n/2-o(n)$ ở một số hạng nào đó" vào ghi chép ba cột của bạn, và nêu các bài giảng của khóa học liên quan đến nó.
Tự hỏi khóa học chứng minh nó hay chỉ thuật lại nó.
Nó thuộc cột thứ ba (tạm tin): đó là Hệ quả 1.2 của bản thảo áp dụng cho tam giác, và khóa học không chứng minh trường hợp phẳng. Các bài liên quan: [hình học](#geometry) cho trọng số $3n/2$, [định lý phẳng](#planar) cho phát biểu, [lát cắt](#cuts) cho lý do hạng trải phẳng không chứng minh được nó, và [dây nối](#wires) cho chặn trên tương ứng $2n$.

:::exercise
Phần mở đầu của bài báo mô tả một tensor trên ba vị trí, $U=\sum_{j=2}^{d}(e_1\otimes e_j\otimes e_j+e_j\otimes e_1\otimes e_j+e_j\otimes e_j\otimes e_1)$, và phát biểu rằng nó có hạng $d$ qua mọi lát cắt. Hãy sửa chương trình để kiểm tra điều này với $d=3$ và $d=4$ (chỉ số $0,\dots,d-1$ trong mã).
Dựng `T` như một từ điển toàn số không và cộng 1 tại $(0,j,j)$, $(j,0,j)$ và $(j,j,0)$ với $j=1,\dots,d-1$.
Thay định nghĩa của `T` bằng `T = {k: 0 for k in product(range(d), repeat=3)}`, tiếp theo là một vòng lặp qua `j in range(1, d)` cộng 1 vào `T[0, j, j]`, `T[j, 0, j]` và `T[j, j, 0]`, và lặp qua `d in (3, 4)`. Chương trình in ra các hạng 3 3 3 và 4 4 4. Tính tay cho A|BC: hàng 0 có các số một tại các cột $(j,j)$, và hàng $j\ge1$ có các số một tại $(0,j)$ và $(j,0)$; các giá này rời nhau và khác rỗng, nên hạng bằng $d$. Phát biểu đúng trong các trường hợp này.

### Tóm tắt

- Bản thảo chưa được bình duyệt; hãy đọc nó với ba cột: định nghĩa, phát biểu bạn chứng minh được, phát biểu tạm tin.
- Mỗi thành phần của bài báo tương ứng với một bài giảng của khóa học, trừ các phiếm hàm phổ và Phần II–III, vốn vượt ra ngoài khóa học.
- Kiểm tra các khẳng định trên những trường hợp nhỏ nhất không tầm thường bằng số học chính xác trước khi tin hay mở rộng chúng.
- Chương trình kiểm chứng đồng nhất thức gần-gian-lận và rằng mọi lát cắt của tensor bằng nhau ba vị trí đều có hạng $d$.

Đây là bài giảng cuối cùng; những gì nó dùng từ tất cả các bài khác chính là danh sách đối chiếu ở trên.
