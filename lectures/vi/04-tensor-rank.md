# 4. Hạng tensor | Tốc độ tăng, hạng, hạng biên, phép hạn chế và hạng dưới

## Bit, tốc độ tăng và giới hạn | growth | Bits, growth and limits | Established

Hai lựa chọn cần một bit. Bốn lựa chọn cần hai bit. Chia sẻ nhiều nhãn độc lập làm nhân số khả năng lên, nên ta cần một cách biến tích thành tổng.

### Đọc ngược một logarit

Mệnh đề $\log_2 r=b$ nghĩa là $2^b=r$. Chẳng hạn, tám nhãn cần ba bit, và bốn nhãn cần hai bit. Một cặp được chọn độc lập có $8\cdot4=32$ khả năng và logarit bằng năm. Điều này suy ra từ $2^{a+b}=2^a2^b$.

Với ba nhãn, $\log_2 3$ xấp xỉ 1.585. Một thông điệp nhị phân độ dài cố định sẽ cần hai bit nguyên. Chi phí toán học dùng logarit thực. Mã hóa chung $n$ lựa chọn độc lập cần số nguyên nhỏ nhất lớn hơn hoặc bằng $n\log_2 3$, nên phần dư do làm tròn trên mỗi lựa chọn tiến về không.

### Nhỏ so với cái gì?

Viết $a_n=o(n)$ nếu $a_n/n\to0$ khi $n$ tăng. Tử số có thể tăng. Chẳng hạn $\sqrt{n}/n=1/\sqrt{n}$ tiến về không. Một mất mát $0.01n$ không thỏa định nghĩa vì tỉ số của nó luôn bằng 0.01.

:::note Ký hiệu
$o(1)$ thay cho một số hạng tiến tới $0$. $a_n=O(b_n)$ nghĩa là $|a_n|\le c\,b_n$ với một hằng số $c$ nào đó và mọi $n$ đủ lớn. Vậy $0.01n$ là $O(n)$ nhưng không phải $o(n)$.

Ở đây, một số đếm nguyên dương $m_n$ là **dưới mũ** khi $\log_2(m_n)/n\to0$. Ví dụ gồm $n^3$ và $2^{\sqrt n}$. Dãy $2^{0.01n}$ không thỏa, dù ban đầu nó trông tăng chậm.

### Đọc một chặn dưới về sau

Nói $C_n\ge nw-o(n)$ nghĩa là với mọi dung sai cố định $\eta>0$, mọi tỉ số $C_n/n$ đủ về sau đều ít nhất bằng $w-\eta$. Không hề khẳng định rằng $C_n$ có lúc bằng $nw$. Ngưỡng có thể phụ thuộc vào dung sai.

:::check
$\log_2(8\cdot16)$ bằng bao nhiêu?
Cộng số bit lại.
Ba cộng bốn bằng bảy. Quả thật $2^7=128$.
7

:::exercise
Nếu $q_n=n^2$ và $b_n=n$, có phải $b_n=o(q_n)$ không? Còn nếu $q_n$ luôn bằng năm và $b_n$ là số nguyên không âm thì sao?
Xét tỉ số. Một số nguyên dương không thể nhỏ hơn một.
Trong trường hợp đầu tỉ số là $1/n$, do đó tiến về không. Trong trường hợp thứ hai mỗi $b_n$ dương cho tỉ số ít nhất $1/5$, nên điều kiện đòi hỏi dãy này về sau phải bằng không.

## Trải phẳng và hạng tensor | flatten | Flattening and tensor rank | Established

Khó hình dung ba hướng đánh chỉ số độc lập trên một trang giấy. Ta có thể gộp hai chỉ số thành một nhãn cột dài. Phép sắp xếp lại này gọi là một phép trải phẳng (flattening).

### Một lát cắt cụ thể

Xét tensor đẳng thức trên hai nhãn. Giữ $i$ làm chỉ số hàng và liệt kê các cặp $(j,k)$ theo thứ tự 00, 01, 10, 11 làm chỉ số cột. Ma trận thu được là

$$D_{i,(j,k)}=\begin{bmatrix}1&0&0&0\\0&0&0&1\end{bmatrix}.$$

Các hàng của nó độc lập tuyến tính, nên hạng của nó bằng hai. Nếu chọn $j$ làm chỉ số hàng thì ta được một phép trải phẳng khác. Với một ví dụ đối xứng, các hạng này bằng nhau. Các tensor tổng quát hơn không nhất thiết có tính đối xứng này.

### Hai nghĩa của hạng

**Hạng tensor** (tensor rank) của một tensor ba vị trí là số nhỏ nhất các số hạng $u\otimes v\otimes w$ cần dùng trong một tổng. Gộp hai nhân tử cuối trong mỗi số hạng cho ta một ma trận có hạng không quá một. Không gian cột của tổng nằm trong không gian sinh của các vectơ thứ nhất. Do đó mọi hạng trải phẳng đều cho một cận dưới của hạng tensor.

Với ví dụ của ta, bộ ba cơ sở toàn số không cộng với bộ ba cơ sở toàn số một cho hai số hạng. Cận dưới và cận trên trùng nhau, nên hạng tensor bằng hai. Nói chung, cận trải phẳng có thể là bất đẳng thức chặt.

### Vị trí nào ghi nhớ nhãn?

:::note Ký hiệu
"$A$ với $BC$" chỉ phép trải phẳng có các hàng đánh chỉ số bởi vị trí $A$ và các cột đánh chỉ số bởi các cặp từ hai vị trí $B$ và $C$. Nó được viết là $T_{(A\mid BC)}$, hoặc $T_{(1\mid23)}$ khi các vị trí được đánh số. Vạch đứng ngăn các vị trí hàng với các vị trí cột.

Xét $T=e_0\otimes(e_0\otimes e_0+e_1\otimes e_1)$. Vị trí A cố định. Các vị trí B và C trùng nhau trên một bit thay đổi. Qua lát cắt A với BC, chỉ một hàng có thể khác không. Qua lát cắt B với AC, hai hàng chọn hai cột khác nhau.

:::check
Hạng qua lát cắt A với BC trong ví dụ cuối là bao nhiêu?
Một hàng bằng không. Hàng còn lại có khác không không?
Hàng khác không có hai số một. Nó sinh ra một đường thẳng, nên hạng bằng một.
1

:::exercise
Tìm hạng tensor của $T$ và giải thích vì sao chỉ nhìn vào A sẽ gây hiểu lầm.
Dùng lát cắt B để có cận dưới và khai triển tích để có cận trên.
Lát cắt B có hạng hai, buộc phải có ít nhất hai số hạng đơn. Khai triển tổng đã viết cho đúng hai số hạng. Lát cắt A chỉ thấy nhân tử thứ nhất cố định.

## Hạng tensor: ví dụ và các cận | cprank | Tensor rank: examples and bounds | Elementary proof

[Trải phẳng và hạng tensor](#flatten) đã định nghĩa hạng tensor của một tensor ba vị trí và chứng minh rằng mọi hạng trải phẳng đều là cận dưới của nó. Bài giảng này tính chính xác hạng của một số tensor $2\times2\times2$. Bài chứng minh một tiêu chuẩn phát hiện hạng 3. Sau đó bài chỉ ra hai sự kiện không có tương tự đối với ma trận: hạng tensor có thể vượt mọi hạng trải phẳng, và nó có thể phụ thuộc vào trường.

### Ký hiệu và ví dụ đầu tiên

Trong suốt bài, $e_0,e_1$ là cơ sở chuẩn của $F^2$ với $F$ là một trường, và $T$ là một tensor trong $F^2\otimes F^2\otimes F^2$ với các hệ số $T_{ijk}$. Ký hiệu $\operatorname{rank}_F T$ là số $r$ nhỏ nhất sao cho $T=\sum_{t=1}^r x_t\otimes y_t\otimes z_t$ với $x_t,y_t,z_t\in F^2$.

:::note Ký hiệu
- $z[k]$ là tọa độ thứ $k$ của vectơ $z$. Ta đếm từ $0$, nên $z=(z[0],z[1])$.
- $e_1e_0e_0$ là cách viết gọn của $e_1\otimes e_0\otimes e_0$.
- $E_{ab}$ là ma trận $2\times2$ có số $1$ ở hàng $a$, cột $b$ và số $0$ ở những chỗ khác. Hàng và cột cũng đếm từ $0$, nên $E_{00}$ có số $1$ ở góc trên bên trái.
- $i$ là chỉ số khi viết ở dưới. Trong một số như $1+i$, nó là đơn vị ảo với $i^2=-1$.

:::definition Lát
Các **lát** (slices) của $T$ theo chỉ số thứ ba là các ma trận $2\times2$ $T_0$ và $T_1$ với các phần tử $(T_0)_{ij}=T_{ij0}$ và $(T_1)_{ij}=T_{ij1}$. Ở đây $i$ là chỉ số hàng và $j$ là chỉ số cột.

Tensor đẳng thức $G=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_1$ đã được xét trong [bài giảng về trải phẳng](#flatten). Phép trải phẳng của nó qua vị trí thứ nhất có hạng 2, và tổng đã viết có hai số hạng, nên $\operatorname{rank}G=2$. Các lát của nó là $G_0=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ và $G_1=\begin{bmatrix}0&0\\0&1\end{bmatrix}$.

Một cận trên tổng quát có được từ việc cắt lát: $T=T_0\otimes e_0+T_1\otimes e_1$, trong đó một ma trận $2\times2$ được xem như một phần tử của $F^2\otimes F^2$. Mỗi ma trận có hạng không quá 2 và là tổng của không quá 2 tensor đơn, nên $\operatorname{rank}T\le4$. Trên $\mathbb{R}$ và $\mathbb{C}$, giá trị lớn nhất thực sự đối với các tensor $2\times2\times2$ là 3. Ta phát biểu điều này mà không chứng minh; xem Kolda và Bader, "Tensor decompositions and applications", SIAM Review 51 (2009), Mục 3.

### Tiêu chuẩn cho hạng không quá hai

:::theorem Tiêu chuẩn hạng hai
Cho $T\in F^2\otimes F^2\otimes F^2$ có lát $T_0$ khả nghịch. Khi đó $\operatorname{rank}_FT\le2$ khi và chỉ khi ma trận $T_0^{-1}T_1$ chéo hóa được trên $F$.

:::proof
Giả sử $T=x_1\otimes y_1\otimes z_1+x_2\otimes y_2\otimes z_2$ (cho phép một số hạng bằng không). Đọc lát có chỉ số thứ ba $k$ ta được $T_k=z_1[k]\,x_1y_1^{T}+z_2[k]\,x_2y_2^{T}=X D_k Y^{T}$, trong đó $X=[x_1\;x_2]$ và $Y=[y_1\;y_2]$ là các ma trận $2\times2$ có các cột này và $D_k=\operatorname{diag}(z_1[k],z_2[k])$. Vì $T_0=XD_0Y^T$ khả nghịch nên $X$, $D_0$ và $Y$ cũng khả nghịch. Khi đó $T_0^{-1}T_1=(Y^T)^{-1}D_0^{-1}X^{-1}XD_1Y^T=(Y^T)^{-1}(D_0^{-1}D_1)Y^T$, là ma trận chéo hóa được. Ngược lại, nếu $T_0^{-1}T_1=PDP^{-1}$ với $D$ chéo, đặt $X=T_0P$ và $Y^T=P^{-1}$. Khi đó $T_0=XIY^T$ và $T_1=T_0PDP^{-1}=XDY^T$, và đọc lại các cột của $X$ và $Y$ như các vectơ cho ta một tổng của hai tensor đơn.

Tiêu chuẩn này chỉ dùng các sự kiện về ma trận trong [giá trị riêng và vectơ riêng](#eigen). Nó chuyển một câu hỏi về tensor thành một câu hỏi về một ma trận $2\times2$.

### Tensor W: mọi phép trải phẳng có hạng 2, hạng tensor 3

Định nghĩa

$$W=e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1.$$

**Các hạng trải phẳng.** Qua lát cắt vị trí 1 với các vị trí 2 và 3, liệt kê các cột $(j,k)$ theo thứ tự 00, 01, 10, 11. Hàng $i=0$ có số một ở các cột 01 và 10. Hàng $i=1$ có số một ở cột 00.

$$W_{(1\mid23)}=\begin{bmatrix}0&1&1&0\\1&0&0&0\end{bmatrix}.$$

Hai hàng độc lập tuyến tính, nên hạng bằng 2. $W$ không thay đổi khi hoán vị ba vị trí, nên hai phép trải phẳng còn lại cũng có hạng 2. Do đó cận dưới trải phẳng bằng 2.

**Hạng tensor.** Các lát là $W_0=\begin{bmatrix}0&1\\1&0\end{bmatrix}$ (từ $e_1e_0e_0$ và $e_0e_1e_0$) và $W_1=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ (từ $e_0e_0e_1$). $W_0$ khả nghịch và bằng nghịch đảo của chính nó. Tính

$$W_0^{-1}W_1=\begin{bmatrix}0&1\\1&0\end{bmatrix}\begin{bmatrix}1&0\\0&0\end{bmatrix}=\begin{bmatrix}0&0\\1&0\end{bmatrix}=N.$$

$N\ne0$ nhưng $N^2=0$, nên giá trị riêng duy nhất của nó là 0. Một ma trận chéo hóa được chỉ có giá trị riêng 0 là ma trận không. Vì vậy $N$ không chéo hóa được trên bất kỳ trường nào, và tiêu chuẩn cho $\operatorname{rank}W\ge3$. Tổng định nghĩa có ba số hạng, nên

$$\operatorname{rank}W=3.$$

Ở đây cận trải phẳng là chặt. Đối với ma trận, hạng được phát hiện bởi một hạng ma trận duy nhất. Đối với tensor, không phép trải phẳng đơn lẻ nào thấy được toàn bộ hạng.

### Hạng phụ thuộc vào trường

Cho $J=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ và cho $T$ là tensor thực có các lát $T_0=I_2$ và $T_1=J$.

**Trên $\mathbb{R}$.** $T_0^{-1}T_1=J$ có đa thức đặc trưng $\lambda^2+1$, không có nghiệm thực. Vậy $J$ không chéo hóa được trên $\mathbb{R}$, và $\operatorname{rank}_{\mathbb{R}}T\ge3$. Một phân tích thực gồm ba số hạng là

$$T=e_0\otimes e_0\otimes(e_0-e_1)+e_1\otimes e_1\otimes(e_0+e_1)-(e_0+e_1)\otimes(e_1-e_0)\otimes e_1.$$

Kiểm tra các lát. Lát 0 nhận $E_{00}$ từ số hạng thứ nhất, $E_{11}$ từ số hạng thứ hai và không nhận gì từ số hạng thứ ba: $I_2$. Lát 1 nhận $-E_{00}$, rồi $+E_{11}$, rồi $-(e_0+e_1)(e_1-e_0)^T=-\begin{bmatrix}-1&1\\-1&1\end{bmatrix}=\begin{bmatrix}1&-1\\1&-1\end{bmatrix}$. Tổng là $\begin{bmatrix}0&-1\\1&0\end{bmatrix}=J$. Vậy $\operatorname{rank}_{\mathbb{R}}T=3$.

**Trên $\mathbb{C}$.** $J$ có các giá trị riêng $i$ và $-i$, với các vectơ riêng $x_1=(1,-i)$ và $x_2=(1,i)$; kiểm tra $Jx_1=(i,1)=i\,x_1$. Theo chứng minh của tiêu chuẩn với $P=[x_1\;x_2]$, các hàng của $P^{-1}$ là $y_1=\tfrac12(1,i)$ và $y_2=\tfrac12(1,-i)$, và

$$T=x_1\otimes y_1\otimes(e_0+i\,e_1)+x_2\otimes y_2\otimes(e_0-i\,e_1).$$

Kiểm tra hai phần tử. $T_{000}=1\cdot\tfrac12\cdot1+1\cdot\tfrac12\cdot1=1$. $T_{101}=(-i)\cdot\tfrac12\cdot i+i\cdot\tfrac12\cdot(-i)=\tfrac12+\tfrac12=1=J_{10}$. Vậy $\operatorname{rank}_{\mathbb{C}}T=2$, trong khi $\operatorname{rank}_{\mathbb{R}}T=3$.

### Nói chung, tính hạng là bài toán khó

Đối với ma trận, [phép khử](#elimination) Gauss tính hạng trong thời gian đa thức. Chưa biết phương pháp nào như vậy cho tensor.

:::theorem Håstad (1990)
Bài toán quyết định xem một tensor ba chỉ số cho trước với các phần tử hữu tỉ có hạng không quá một số $r$ cho trước hay không là NP-khó; trên một trường hữu hạn, bài toán là NP-đầy đủ. Ta phát biểu điều này mà không chứng minh; xem J. Håstad, "Tensor rank is NP-complete", Journal of Algorithms 11 (1990), và C. Hillar và L.-H. Lim, "Most tensor problems are NP-hard", Journal of the ACM 60 (2013).

Trong thực hành, người ta kết hợp các cận dưới (các phép trải phẳng, các tiêu chuẩn như trên) với các phân tích tường minh, như trong bài giảng này.

:::check
$\operatorname{rank}_{\mathbb{R}}$ của tensor có các lát $T_0=I_2$ và $T_1=\operatorname{diag}(1,2)$ là bao nhiêu?
$T_0^{-1}T_1$ đã là ma trận chéo; để có cận dưới hãy dùng một phép trải phẳng.
Tiêu chuẩn cho hạng không quá 2, chẳng hạn $e_0\otimes e_0\otimes(e_0+e_1)+e_1\otimes e_1\otimes(e_0+2e_1)$. Phép trải phẳng qua vị trí 1 có các hàng $(1,1,0,0)$ và $(0,0,1,2)$, hạng 2. Vậy hạng bằng 2.
2

:::exercise
Tìm hạng, trên một trường bất kỳ, của tensor có các lát $T_0=I_2$ và $T_1=\begin{bmatrix}1&1\\0&1\end{bmatrix}$.
$T_1$ có chéo hóa được không? Để có cận trên, viết $T_1=I_2+E_{01}$.
$T_0^{-1}T_1=T_1$ có giá trị riêng duy nhất 1 và $T_1-I_2=E_{01}\ne0$, nên nó không chéo hóa được và hạng ít nhất là 3. Vì $T=I_2\otimes e_0+(I_2+E_{01})\otimes e_1=e_0\otimes e_0\otimes(e_0+e_1)+e_1\otimes e_1\otimes(e_0+e_1)+e_0\otimes e_1\otimes e_1$, hạng đúng bằng 3.

:::exercise
Chứng minh rằng tensor thực có các lát $T_0=I_2$ và $T_1=\begin{bmatrix}0&1\\1&0\end{bmatrix}$ có hạng thực bằng 2, và viết một phân tích.
$T_1$ có các vectơ riêng $(1,1)$ và $(1,-1)$; làm theo chứng minh của tiêu chuẩn.
Các giá trị riêng là $1$ và $-1$, nên $T_1$ chéo hóa được trên $\mathbb{R}$ và hạng không quá 2; phép trải phẳng qua vị trí 1 có các hàng $(1,0,0,1)$ và $(0,1,1,0)$, nên hạng bằng 2. Với $P=\begin{bmatrix}1&1\\1&-1\end{bmatrix}$, $P^{-1}=\tfrac12\begin{bmatrix}1&1\\1&-1\end{bmatrix}$, phân tích là $T=(1,1)\otimes\tfrac12(1,1)\otimes(e_0+e_1)+(1,-1)\otimes\tfrac12(1,-1)\otimes(e_0-e_1)$. Kiểm tra: $T_{010}=\tfrac12-\tfrac12=0$ và $T_{011}=\tfrac12+\tfrac12=1$.

### Tóm tắt

- Với một tensor $2\times2\times2$ có lát $T_0$ khả nghịch, hạng không quá 2 tương đương với việc $T_0^{-1}T_1$ chéo hóa được.
- Tensor W có mọi hạng trải phẳng bằng 2 nhưng hạng tensor bằng 3.
- Tensor có các lát $I_2$ và một phép quay góc vuông có hạng 3 trên $\mathbb{R}$ và hạng 2 trên $\mathbb{C}$.
- Nói chung, bài toán quyết định hạng tensor là NP-khó (Håstad 1990).

Bài giảng tiếp theo chỉ ra rằng tensor W, mặc dù có hạng 3, là giới hạn của các tensor hạng 2.

## Hạng biên và phép xấp xỉ | border | Border rank and approximation | Established

[Bài giảng trước](#cprank) đã chứng minh rằng tensor W có hạng 3. Bài giảng này chỉ ra rằng W vẫn là giới hạn của các tensor hạng 2, và định nghĩa hạng biên (border rank) để đo hiện tượng này. Bài dùng chuẩn Frobenius từ [đo sai số](#norms) và các định thức con từ [định thức và định thức con](#minors). Bài học rút ra là cho phép một sai số nhỏ có thể làm giảm độ phức tạp bề ngoài của một tensor, nên mọi mô hình cho phép xấp xỉ phải tính đến sai số một cách tường minh.

### Khai triển lũy thừa bậc ba của một vectơ

Làm việc trên $\mathbb{R}$ với cơ sở chuẩn $e_0,e_1$ của $\mathbb{R}^2$. Với một vectơ $a$, viết $a^{\otimes3}=a\otimes a\otimes a$. Nhắc lại

$$W=e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1.$$

:::note Ký hiệu
- $Y:=\dots$ nghĩa là $Y$ được định nghĩa bằng biểu thức ở vế phải.
- $t\to0$ nghĩa là $t$ tiến gần $0$ tùy ý. Với tensor, $X_t\to X$ nghĩa là mỗi hệ số của $X_t$ tiến gần tùy ý tới hệ số tương ứng của $X$.
- Chỉ số trên đặt trong ngoặc là một nhãn, không phải lũy thừa. $T^{(1)},T^{(2)},\dots$ là một dãy tensor, và $W^{(4)}$ là phiên bản của $W$ trên bốn vị trí.

Cho $t$ là một số thực khác không và $a=e_0+t\,e_1$. Khai triển $a^{\otimes3}$ bằng cách phân phối tích tensor qua tổng ở mỗi vị trí trong ba vị trí. Mỗi vị trí đóng góp hoặc $e_0$ hoặc $t\,e_1$, và số mũ của $t$ đếm số vị trí đã chọn $e_1$:

$$\begin{aligned}(e_0+te_1)^{\otimes3}=\;&e_0\otimes e_0\otimes e_0\\&+t\,(e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1)\\&+t^2(e_1\otimes e_1\otimes e_0+e_1\otimes e_0\otimes e_1+e_0\otimes e_1\otimes e_1)\\&+t^3\,e_1\otimes e_1\otimes e_1.\end{aligned}$$

Hệ số của $t$ đúng bằng $W$. Trừ đi $e_0^{\otimes3}$ và chia cho $t$:

$$W_t:=\frac1t\Big[(e_0+te_1)^{\otimes3}-e_0^{\otimes3}\Big]=W+t\,(e_1\otimes e_1\otimes e_0+e_1\otimes e_0\otimes e_1+e_0\otimes e_1\otimes e_1)+t^2\,e_1\otimes e_1\otimes e_1.$$

$W_t$ được viết thành hiệu của hai tensor đơn, $\tfrac1t a^{\otimes3}$ và $\tfrac1t e_0^{\otimes3}$, nên $\operatorname{rank}W_t\le2$ với mọi $t\ne0$.

### Đo sai số

Hiệu $W_t-W$ có ba hệ số bằng $t$ và một hệ số bằng $t^2$. Chuẩn Frobenius của nó, tức căn bậc hai của tổng bình phương các hệ số, là

$$\lVert W_t-W\rVert_F=\sqrt{3t^2+t^4}.$$

| $t$ | hệ số lớn nhất của $W_t-W$ | $\lVert W_t-W\rVert_F$ |
|---|---|---|
| $0.1$ | $0.1$ | $\sqrt{0.0301}\approx0.1735$ |
| $0.01$ | $0.01$ | $\sqrt{0.00030001}\approx0.01732$ |

Khi $t\to0$, sai số dần về 0, nên $W_t\to W$. Một tensor hạng 3 là giới hạn của các tensor hạng không quá 2.

Hai số hạng đơn có độ lớn lớn. $\lVert\tfrac1t e_0^{\otimes3}\rVert_F=\tfrac1{\lvert t\rvert}$ và $\lVert\tfrac1t a^{\otimes3}\rVert_F=\tfrac{(1+t^2)^{3/2}}{\lvert t\rvert}$. Với $t=0.01$, cả hai xấp xỉ 100, trong khi hiệu của chúng có chuẩn khoảng 1.7. Phép xấp xỉ hoạt động nhờ sự triệt tiêu giữa hai số hạng rất lớn. Trong số học dấu phẩy động, sự triệt tiêu như vậy làm mất độ chính xác, nên một xấp xỉ hạng thấp loại này viết ra thì rẻ nhưng tính toán với nó thì dễ đổ vỡ.

### Hạng biên

:::definition Hạng biên
Trên $\mathbb{R}$ hoặc $\mathbb{C}$, **hạng biên** $\underline{\operatorname{rank}}\,T$ của một tensor $T$ là số $r$ nhỏ nhất sao cho $T$ là giới hạn của một dãy tensor, mỗi tensor có hạng không quá $r$. Giới hạn được lấy theo từng hệ số, điều này tương đương với hội tụ theo chuẩn Frobenius.

Một tensor là giới hạn của chính nó, nên $\underline{\operatorname{rank}}\,T\le\operatorname{rank}T$. Phép tính ở trên cho thấy $\underline{\operatorname{rank}}\,W\le2$. Để chứng minh đẳng thức, ta cần một cận dưới được bảo toàn qua giới hạn.

:::theorem Hạng trải phẳng chặn dưới hạng biên
Mọi hạng trải phẳng của $T$ đều không quá $\underline{\operatorname{rank}}\,T$.

:::proof
Cho $T^{(m)}\to T$ với $\operatorname{rank}T^{(m)}\le r$. Theo [bài giảng về trải phẳng](#flatten), mỗi phép trải phẳng $T^{(m)}_{(1\mid23)}$ có hạng ma trận không quá $r$, nên mọi định thức con cấp $(r+1)\times(r+1)$ của nó bằng 0. Phép trải phẳng chỉ sắp xếp lại các hệ số, nên $T^{(m)}_{(1\mid23)}\to T_{(1\mid23)}$ theo từng phần tử. Một định thức con là một đa thức theo các phần tử, do đó liên tục, nên mọi định thức con cấp $(r+1)\times(r+1)$ của $T_{(1\mid23)}$ cũng bằng 0. Một ma trận có mọi định thức con cấp $(r+1)\times(r+1)$ triệt tiêu thì có hạng không quá $r$. Lập luận tương tự áp dụng cho các phép trải phẳng khác.

Mọi phép trải phẳng của $W$ đều có hạng 2, nên $\underline{\operatorname{rank}}\,W\ge2$. Kết hợp với cận trên:

$$\underline{\operatorname{rank}}\,W=2<3=\operatorname{rank}W.$$

Đối với ma trận, hai khái niệm này trùng nhau. Chứng minh trên cho thấy tập các ma trận hạng không quá $r$ là tập đóng, nên giới hạn của các ma trận hạng $r$ có hạng không quá $r$. Khoảng cách giữa hạng và hạng biên là một hiện tượng của các tensor có từ ba chỉ số trở lên.

:::note Nơi điều này xuất hiện lần đầu
Các phân tích xấp xỉ loại này được Bini, Capovani, Lotti và Romani (1979) sử dụng lần đầu cho phép nhân ma trận. Hạng biên hiện là một công cụ tiêu chuẩn trong nghiên cứu [tensor nhân ma trận](#mmtensor).

### Vì sao mô hình phải kiểm soát sai số

Ví dụ này có một hệ quả trực tiếp cho chặng 10. Giả sử một mô hình hỏi liệu một tensor có thể được tạo ra bởi một cấu trúc rẻ nào đó, sai khác một sai số nhỏ, hay không. Khi đó câu trả lời cho W là "hạng 2" khi cho phép sai số bất kỳ và "hạng 3" khi không cho phép sai số. Một cận được chứng minh cho các biểu diễn chính xác không tự động chuyển sang các biểu diễn xấp xỉ. Phiên bản xấp xỉ phải nói rõ sai số được phép lớn đến đâu và được đo như thế nào. [Hai sai số, một đồng nhất thức](#errors) là nơi giáo trình thiết lập việc ghi chép đó cho mô hình hình học tensor số học.

:::check
$W_t$ có bao nhiêu hệ số khác không khi $t\ne0$ cố định?
Đếm riêng các hệ số ở trọng số một, trọng số hai và trọng số ba.
Trọng số một cho 3 hệ số của $W$, trọng số hai cho 3 hệ số bằng $t$, và $e_1\otimes e_1\otimes e_1$ cho một hệ số $t^2$. Tổng cộng $3+3+1=7$.
7

:::exercise
Trong các giá trị $t=0.1,\,0.01,\,0.001$, giá trị lớn nhất nào thỏa $\lVert W_t-W\rVert_F<0.05$? Cho biết chuẩn ứng với giá trị đó, và chuẩn của số hạng đơn lớn hơn $\tfrac1t a^{\otimes3}$.
Dùng $\lVert W_t-W\rVert_F=\sqrt{3t^2+t^4}\approx\sqrt3\,t$ với $t$ nhỏ.
Với $t=0.1$, chuẩn sai số là $\sqrt{0.0301}\approx0.1735>0.05$. Với $t=0.01$, nó là $\sqrt{0.0003+0.00000001}\approx0.01732<0.05$. Vậy $t=0.01$ là giá trị lớn nhất thỏa mãn, với chuẩn sai số khoảng $0.0173$. Khi đó số hạng đơn có chuẩn $(1+0.0001)^{3/2}/0.01\approx100.015$: một sai số dưới $0.05$ phải trả giá bằng các số hạng có độ lớn khoảng 100.

:::exercise
Cho $W^{(4)}=e_1\otimes e_0\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0\otimes e_0+e_0\otimes e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_0\otimes e_1$ trên bốn vị trí. Chứng minh rằng hạng biên của nó không quá 2.
Khai triển $(e_0+te_1)^{\otimes4}$ và xét hệ số của $t$.
$(e_0+te_1)^{\otimes4}=e_0^{\otimes4}+t\,W^{(4)}+t^2R_2+t^3R_3+t^4e_1^{\otimes4}$, trong đó $R_2,R_3$ là các tensor cố định. Vậy $\tfrac1t\big[(e_0+te_1)^{\otimes4}-e_0^{\otimes4}\big]=W^{(4)}+tR_2+t^2R_3+t^3e_1^{\otimes4}$ là hiệu của hai tensor đơn và dần tới $W^{(4)}$ khi $t\to0$. Do đó hạng biên không quá 2.

### Tóm tắt

- $W_t=\tfrac1t[(e_0+te_1)^{\otimes3}-e_0^{\otimes3}]$ có hạng không quá 2 và $W_t-W$ có chuẩn Frobenius $\sqrt{3t^2+t^4}$.
- Hạng biên là số $r$ nhỏ nhất sao cho $T$ là giới hạn của các tensor hạng không quá $r$; nó không bao giờ vượt quá hạng.
- Các hạng trải phẳng là cận dưới của hạng biên, vì các định thức con là hàm liên tục.
- $W$ có hạng biên 2 và hạng 3; phép xấp xỉ dựa vào sự triệt tiêu giữa các số hạng có độ lớn khoảng $1/t$.

Bài giảng tiếp theo quay lại các phân tích chính xác và dùng một phân tích như vậy để nhân các ma trận $2\times2$ với bảy phép nhân.

## Thuật toán Strassen như một cận hạng | strassen | Strassen's algorithm as a rank bound | Established

[Tensor nhân ma trận](#mmtensor) đã chỉ ra rằng một thuật toán song tuyến tính với $r$ phép nhân cũng chính là một phân tích $\langle n,n,n\rangle$ thành $r$ tensor đơn. Thuật toán ngây thơ cần 8 tích cho ma trận $2\times2$. Bài giảng này trình bày thuật toán năm 1969 của Strassen, chỉ dùng 7 tích. Bài đọc thuật toán này như cận $\operatorname{rank}\langle2,2,2\rangle\le7$ và suy ra thời gian chạy $O(n^{\log_2 7})$ bằng đệ quy.

:::note Ký hiệu
- $\log_2x$ là số mũ biến $2$ thành $x$: $2^{\log_2x}=x$. Vậy $\log_28=3$ và $\log_27\approx2.807$.
- $f(n)=O(g(n))$ nghĩa là $|f(n)|\le c\,g(n)$ với một hằng số $c$ nào đó và mọi $n$ đủ lớn. Ký hiệu này chặn tốc độ tăng và bỏ qua các hằng số nhân: $5n^3+n=O(n^3)$.

### Bảy tích

Cho $A=\begin{bmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{bmatrix}$ và $B=\begin{bmatrix}b_{11}&b_{12}\\b_{21}&b_{22}\end{bmatrix}$, và $C=AB$. Thuật toán Strassen lập bảy tích. Mỗi tích là một tổ hợp tuyến tính các phần tử của $A$ nhân với một tổ hợp tuyến tính các phần tử của $B$.

$$\begin{aligned}M_1&=(a_{11}+a_{22})(b_{11}+b_{22}), & M_2&=(a_{21}+a_{22})\,b_{11},\\ M_3&=a_{11}\,(b_{12}-b_{22}), & M_4&=a_{22}\,(b_{21}-b_{11}),\\ M_5&=(a_{11}+a_{12})\,b_{22}, & M_6&=(a_{21}-a_{11})(b_{11}+b_{12}),\\ M_7&=(a_{12}-a_{22})(b_{21}+b_{22}).\end{aligned}$$

Bốn phần tử của $C$ khi đó là tổng và hiệu của các tích này, không cần thêm phép nhân nào.

$$\begin{aligned}c_{11}&=M_1+M_4-M_5+M_7, & c_{12}&=M_3+M_5,\\ c_{21}&=M_2+M_4, & c_{22}&=M_1-M_2+M_3+M_6.\end{aligned}$$

### Kiểm tra các công thức

**Kiểm tra ký hiệu cho $c_{11}$.** Khai triển bốn tích.

$$\begin{aligned}M_1&=a_{11}b_{11}+a_{11}b_{22}+a_{22}b_{11}+a_{22}b_{22},\\ M_4&=a_{22}b_{21}-a_{22}b_{11},\\ -M_5&=-a_{11}b_{22}-a_{12}b_{22},\\ M_7&=a_{12}b_{21}+a_{12}b_{22}-a_{22}b_{21}-a_{22}b_{22}.\end{aligned}$$

Cộng các cột. Các số hạng $a_{11}b_{22}$, $a_{22}b_{11}$, $a_{22}b_{22}$, $a_{22}b_{21}$ và $a_{12}b_{22}$ mỗi số hạng xuất hiện một lần với dấu $+$ và một lần với dấu $-$ nên triệt tiêu. Phần còn lại là $a_{11}b_{11}+a_{12}b_{21}$, chính là $c_{11}$. Việc kiểm tra $c_{12}$ và $c_{21}$ ngắn hơn: $M_3+M_5=a_{11}b_{12}-a_{11}b_{22}+a_{11}b_{22}+a_{12}b_{22}=a_{11}b_{12}+a_{12}b_{22}$, và $M_2+M_4=a_{21}b_{11}+a_{22}b_{11}+a_{22}b_{21}-a_{22}b_{11}=a_{21}b_{11}+a_{22}b_{21}$. Việc kiểm tra $c_{22}$ là một bài tập.

:::example Bằng số
Lấy $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ và $B=\begin{bmatrix}5&6\\7&8\end{bmatrix}$, nên $AB=\begin{bmatrix}19&22\\43&50\end{bmatrix}$. Các tích là $M_1=5\cdot13=65$, $M_2=7\cdot5=35$, $M_3=1\cdot(-2)=-2$, $M_4=4\cdot2=8$, $M_5=3\cdot8=24$, $M_6=2\cdot11=22$, $M_7=(-2)\cdot15=-30$. Khi đó $c_{11}=65+8-24-30=19$, $c_{12}=-2+24=22$, $c_{21}=35+8=43$ và $c_{22}=65-35-2+22=50$.

Một phép thử trên nhiều ma trận nguyên ngẫu nhiên:

```python
# So sánh bảy tích của Strassen với tích thông thường trên các ma trận nguyên 2x2 ngẫu nhiên.
import random

def strassen(A, B):
    (a11, a12), (a21, a22) = A
    (b11, b12), (b21, b22) = B
    M1 = (a11 + a22) * (b11 + b22)
    M2 = (a21 + a22) * b11
    M3 = a11 * (b12 - b22)
    M4 = a22 * (b21 - b11)
    M5 = (a11 + a12) * b22
    M6 = (a21 - a11) * (b11 + b12)
    M7 = (a12 - a22) * (b21 + b22)
    return [[M1 + M4 - M5 + M7, M3 + M5], [M2 + M4, M1 - M2 + M3 + M6]]

def naive(A, B):
    return [[sum(A[i][j] * B[j][k] for j in range(2)) for k in range(2)] for i in range(2)]

random.seed(1)
trials = 1000
for _ in range(trials):
    A = [[random.randint(-50, 50) for _ in range(2)] for _ in range(2)]
    B = [[random.randint(-50, 50) for _ in range(2)] for _ in range(2)]
    assert strassen(A, B) == naive(A, B)
print("all", trials, "tests passed")   # all 1000 tests passed
```

Một phép thử ngẫu nhiên là bằng chứng, không phải chứng minh. Phép khai triển ký hiệu mới là chứng minh.

### Từ bảy tích đến một cận hạng

Dùng bảng tương ứng của [tensor nhân ma trận](#mmtensor). Với mỗi tích $M_t=\alpha_t(A)\beta_t(B)$, nhân tử thứ nhất $\alpha_t$ là ma trận hệ số của tổ hợp theo $A$ và $\beta_t$ là ma trận hệ số của tổ hợp theo $B$. Nhân tử thứ ba $\tilde\gamma_t$ ghi lại nơi $M_t$ được sử dụng: nếu $M_t$ đi vào $c_{ik}$ với hệ số $\gamma$, thì $\tilde\gamma_t$ có $\gamma$ ở vị trí $(k,i)$.

:::example Hai trong bảy số hạng
$M_1$ dùng $a_{11}+a_{22}$ và $b_{11}+b_{22}$, và đi vào $c_{11}$ và $c_{22}$ với hệ số $+1$. Số hạng của nó là $(E_{11}+E_{22})\otimes(E_{11}+E_{22})\otimes(E_{11}+E_{22})$. $M_3$ dùng $a_{11}$ và $b_{12}-b_{22}$, và đi vào $c_{12}$ và $c_{22}$ với $+1$. Số hạng của nó là $E_{11}\otimes(E_{12}-E_{22})\otimes(E_{21}+E_{22})$; lưu ý vị trí chuyển vị $(2,1)$ cho $c_{12}$.

Vì thuật toán Strassen là một thuật toán song tuyến tính đúng với 7 tích, định lý của bài giảng đó cho bảy tensor đơn có tổng bằng $\langle2,2,2\rangle$:

$$\operatorname{rank}\langle2,2,2\rangle\le7.$$

:::theorem Giá trị chính xác
$\operatorname{rank}\langle2,2,2\rangle=7$: không có thuật toán song tuyến tính nào nhân các ma trận $2\times2$ với 6 tích. Ta phát biểu điều này mà không chứng minh; xem S. Winograd, "On multiplication of 2×2 matrices", Linear Algebra and its Applications 4 (1971), và J. Hopcroft và L. Kerr, SIAM Journal on Applied Mathematics 20 (1971). [Hạng biên](#border) của $\langle2,2,2\rangle$ cũng bằng 7 (J. M. Landsberg, Journal of the AMS 19, 2006).

### Đệ quy và số mũ

Các công thức không bao giờ dùng $a_{ij}b_{kl}=b_{kl}a_{ij}$: mọi tích đều giữ tổ hợp theo $A$ ở bên trái. Vì vậy chúng vẫn đúng khi bản thân $a_{ij}$ và $b_{ij}$ là các ma trận. Chia các ma trận $n\times n$, với $n=2^k$, thành bốn khối $\tfrac n2\times\tfrac n2$. Các công thức Strassen tính $AB$ từ 7 tích khối và 18 phép cộng khối. Áp dụng cùng ý tưởng cho mỗi tích khối.

Gọi $P(n)$ là số phép nhân vô hướng. Khi đó $P(1)=1$ và $P(n)=7P(n/2)$, nên $P(2^k)=7^k$. Vì $7=2^{\log_27}$,

$$7^k=\big(2^{\log_27}\big)^k=\big(2^k\big)^{\log_27}=n^{\log_27},\qquad \log_27\approx2.807.$$

| $n$ | 2 | 4 | 8 | 16 |
|---|---|---|---|---|
| ngây thơ $n^3$ | 8 | 64 | 512 | 4096 |
| Strassen $7^k$ | 7 | 49 | 343 | 2401 |

Số phép cộng thỏa $S(n)=7S(n/2)+18(n/2)^2$, cũng tăng như $n^{\log_27}$, nên tổng chi phí là $O(n^{\log_27})$. Tổng quát hơn, một phân tích $\langle m,m,m\rangle$ thành $r$ tensor đơn cho một thuật toán với số mũ $\log_m r$. Đây là lý do hạng của các tensor nhân ma trận được nghiên cứu kỹ lưỡng như vậy.

:::check
Thuật toán Strassen đệ quy hoàn toàn dùng bao nhiêu phép nhân vô hướng cho ma trận $8\times8$?
$8=2^3$, và mỗi tầng nhân số lượng lên 7 lần.
$7^3=343$, so với $8^3=512$ của phương pháp ngây thơ.
343

:::exercise
Kiểm tra $c_{22}=M_1-M_2+M_3+M_6$ bằng cách khai triển.
Trước hết khai triển $M_6=(a_{21}-a_{11})(b_{11}+b_{12})$ thành bốn số hạng.
$M_1=a_{11}b_{11}+a_{11}b_{22}+a_{22}b_{11}+a_{22}b_{22}$, $-M_2=-a_{21}b_{11}-a_{22}b_{11}$, $M_3=a_{11}b_{12}-a_{11}b_{22}$, $M_6=a_{21}b_{11}+a_{21}b_{12}-a_{11}b_{11}-a_{11}b_{12}$. Các số hạng $a_{11}b_{11}$, $a_{11}b_{22}$, $a_{22}b_{11}$, $a_{21}b_{11}$ và $a_{11}b_{12}$ triệt tiêu từng cặp, còn lại $a_{21}b_{12}+a_{22}b_{22}=c_{22}$.

:::exercise
Viết tensor đơn trong phân tích của $\langle2,2,2\rangle$ ứng với $M_2$.
$M_2$ dùng $a_{21}+a_{22}$ và $b_{11}$. Nó đi vào $c_{21}$ với $+1$ và $c_{22}$ với $-1$; hãy chuyển vị các vị trí đầu ra.
Nhân tử thứ nhất là $E_{21}+E_{22}$ và nhân tử thứ hai là $E_{11}$. Đầu ra $c_{21}$ đóng góp $+E_{12}$ và $c_{22}$ đóng góp $-E_{22}$. Số hạng là $(E_{21}+E_{22})\otimes E_{11}\otimes(E_{12}-E_{22})$.

### Tóm tắt

- Thuật toán Strassen nhân các ma trận $2\times2$ bằng bảy tích $M_1,\dots,M_7$.
- Đọc qua bảng tương ứng của giai đoạn trước, nó cho $\operatorname{rank}\langle2,2,2\rangle\le7$; hạng chính xác là 7 (Winograd; Hopcroft và Kerr, 1971).
- Vì các công thức không dùng tính giao hoán, chúng áp dụng được cho các khối, cho $7^k=n^{\log_27}$ phép nhân với $n=2^k$.
- Hạng tensor của $\langle m,m,m\rangle$ càng thấp thì số mũ càng nhỏ.

Bài giảng tiếp theo giải thích vì sao các phân tích như vậy chỉ có thể được chuyển theo một chiều: các ánh xạ tuyến tính cục bộ không bao giờ làm tăng hạng.

## Phép hạn chế: ánh xạ cục bộ không bao giờ làm tăng hạng | restriction | Restrictions: local maps never increase rank | Elementary proof

Bài giảng này định nghĩa phép hạn chế (restriction): thu được một tensor từ một tensor khác bằng cách áp dụng một ánh xạ tuyến tính riêng tại mỗi vị trí. Bài chứng minh rằng phép hạn chế không bao giờ làm tăng hạng tensor hay bất kỳ hạng trải phẳng nào. Bài dựa trên [trải phẳng và hạng tensor](#flatten) và tổng quát hóa phát biểu hai vị trí trong [ánh xạ cục bộ và dây nối](#wires), nơi chỉ ra rằng một ánh xạ cục bộ không thể làm tăng hạng của một ma trận.

### Định nghĩa

Cho $U,V,W$ và $U',V',W'$ là các không gian vectơ hữu hạn chiều trên một trường $F$. Với các ánh xạ tuyến tính $A:U'\to U$, $B:V'\to V$ và $C:W'\to W$, ánh xạ $A\otimes B\otimes C$ gửi $u\otimes v\otimes w$ thành $Au\otimes Bv\otimes Cw$ và được mở rộng tuyến tính lên toàn bộ $U'\otimes V'\otimes W'$.

:::definition Phép hạn chế
Cho $T\in U\otimes V\otimes W$ và $T'\in U'\otimes V'\otimes W'$. Ta nói **$T$ là một phép hạn chế của $T'$**, và viết $T\le T'$, nếu tồn tại các ánh xạ tuyến tính $A:U'\to U$, $B:V'\to V$, $C:W'\to W$ sao cho
$T=(A\otimes B\otimes C)\,T'.$

Trong tọa độ, với các ma trận $A=(A_{ii'})$, $B=(B_{jj'})$, $C=(C_{kk'})$:

$$T_{ijk}=\sum_{i',j',k'}A_{ii'}B_{jj'}C_{kk'}\,T'_{i'j'k'}.$$

Đây là ba [phép co](#contraction), mỗi phép tại một vị trí. Các ánh xạ không nhất thiết khả nghịch và số chiều có thể khác nhau. Phép hạn chế có tính bắc cầu: nếu $T=(A\otimes B\otimes C)T'$ và $T'=(A'\otimes B'\otimes C')T''$, thì $T=(AA'\otimes BB'\otimes CC')T''$.

:::example Hai phép hạn chế của tensor đẳng thức
Cho $G=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_1$.
(1) Lấy $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$, nên $Ae_0=e_0$ và $Ae_1=0$, và $B=C=I_2$. Khi đó $(A\otimes I\otimes I)G=e_0\otimes e_0\otimes e_0+0=e_0\otimes e_0\otimes e_0$.
(2) Lấy $A=B=I_2$ và $C=\begin{bmatrix}1&1\\1&2\end{bmatrix}$, nên $Ce_0=e_0+e_1$ và $Ce_1=e_0+2e_1$. Khi đó $(I\otimes I\otimes C)G=e_0\otimes e_0\otimes(e_0+e_1)+e_1\otimes e_1\otimes(e_0+2e_1)$, chính là tensor có các lát $I_2$ và $\operatorname{diag}(1,2)$ trong [các ví dụ trước](#cprank).

### Hạng tensor không thể tăng

:::theorem Tính đơn điệu của hạng tensor
Nếu $T\le T'$ thì $\operatorname{rank}T\le\operatorname{rank}T'$.

:::proof
Đặt $r=\operatorname{rank}T'$ và viết $T'=\sum_{t=1}^r u_t\otimes v_t\otimes w_t$. Áp dụng $A\otimes B\otimes C$ và dùng tính tuyến tính: $T=\sum_{t=1}^r Au_t\otimes Bv_t\otimes Cw_t$. Điều này viết $T$ thành tổng của $r$ tensor đơn, nên $\operatorname{rank}T\le r$.

Chứng minh chuyển một phân tích theo chiều thuận qua các ánh xạ. Không có gì có thể được chuyển theo chiều ngược lại, vì các ánh xạ có thể phá hủy thông tin. Ví dụ (1) ở trên đã hạ hạng từ 2 xuống 1.

### Hạng trải phẳng không thể tăng

:::theorem Tính đơn điệu của hạng trải phẳng
Nếu $T=(A\otimes B\otimes C)T'$, thì $T_{(1\mid23)}=A\,T'_{(1\mid23)}\,(B\otimes C)^{T}$, trong đó $B\otimes C$ là ma trận tích Kronecker với các phần tử $(B\otimes C)_{(jk),(j'k')}=B_{jj'}C_{kk'}$. Do đó $\operatorname{rank}T_{(1\mid23)}\le\operatorname{rank}T'_{(1\mid23)}$, và điều tương tự đúng cho hai phép trải phẳng còn lại.

:::proof
Theo công thức tọa độ, $T_{i,(jk)}=\sum_{i'}A_{ii'}\sum_{(j'k')}T'_{i',(j'k')}B_{jj'}C_{kk'}$. Tổng bên trong là phần tử $(i',(jk))$ của $T'_{(1\mid23)}(B\otimes C)^T$, và tổng bên ngoài là phép nhân bên trái với $A$. Hạng của một tích các ma trận không quá hạng của mỗi nhân tử, như trong [hạng và hạt nhân](#rank). Các phép trải phẳng khác được xử lý bằng cách hoán vị vai trò của các vị trí.

Định lý thứ hai này đôi khi mạnh hơn định lý thứ nhất, vì hạng tensor và hạng trải phẳng là các bất biến khác nhau. Hai tensor có thể có hạng tensor bằng nhau trong khi một tensor có hạng trải phẳng nhỏ hơn qua một lát cắt nào đó; khi đó tensor thứ nhất không thể hạn chế về tensor thứ hai. Bài tập thứ hai dưới đây cho một ví dụ.

### Mọi tensor hạng r đều đến từ tensor đơn vị

:::definition Tensor đơn vị
Với $r\ge1$, cho $f_1,\dots,f_r$ là cơ sở chuẩn của $F^r$. **Tensor đơn vị** cỡ $r$ là $\langle r\rangle=\sum_{l=1}^r f_l\otimes f_l\otimes f_l\in F^r\otimes F^r\otimes F^r$. Với $r=2$, khi đổi tên $f_1,f_2$ thành $e_0,e_1$, nó chính là tensor đẳng thức $G$.

:::theorem Hạng qua phép hạn chế
Với mọi tensor $T$: $\operatorname{rank}T\le r$ khi và chỉ khi $T\le\langle r\rangle$.

:::proof
Nếu $T\le\langle r\rangle$ thì $\operatorname{rank}T\le\operatorname{rank}\langle r\rangle\le r$ theo tính đơn điệu. Ngược lại, cho $T=\sum_{l=1}^r u_l\otimes v_l\otimes w_l$ (thêm các số hạng bằng không nếu hạng nhỏ hơn). Định nghĩa $A:F^r\to U$ bởi $Af_l=u_l$, và $B$, $C$ bởi $Bf_l=v_l$, $Cf_l=w_l$. Khi đó $(A\otimes B\otimes C)\langle r\rangle=\sum_lAf_l\otimes Bf_l\otimes Cf_l=T$.

Vậy hạng tensor có một mô tả thứ hai: nó là cỡ của tensor đơn vị nhỏ nhất mà từ đó có thể thu được $T$ bằng các ánh xạ tuyến tính cục bộ. Đây là dạng mà hạng xuất hiện trong mạng tensor. Trong [ánh xạ cục bộ và dây nối](#wires), một dây nối là tensor hai vị trí $E_r$, và các vị trí áp dụng ánh xạ cục bộ. Một tài nguyên dùng chung rẻ tiền theo sau bởi xử lý cục bộ chính là một phép hạn chế, và bài giảng này chỉ ra rằng việc xử lý như vậy chỉ có thể làm mất hạng.

:::check
Áp dụng $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ tại vị trí 1 (và ánh xạ đồng nhất tại các vị trí 2 và 3) cho $W=e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1$. Hạng tensor của kết quả là bao nhiêu?
$A$ triệt tiêu $e_1$ tại vị trí 1. Kết quả là $e_0$ nhân với một tensor hai vị trí.
Kết quả là $e_0\otimes(e_1\otimes e_0+e_0\otimes e_1)$, tổng của hai tensor đơn. Phép trải phẳng qua vị trí 2 có các hàng $(0,1,0,0)$ và $(1,0,0,0)$ theo thứ tự cột $(i,k)=00,01,10,11$, hạng 2. Vậy hạng bằng 2.
2

:::exercise
Chỉ ra tường minh rằng $W\le\langle3\rangle$, và giải thích vì sao $W\not\le\langle2\rangle$.
Gửi ba vectơ cơ sở $f_1,f_2,f_3$ tới các nhân tử của ba số hạng của $W$.
Định nghĩa $Af_1=e_1,\;Af_2=e_0,\;Af_3=e_0$; $Bf_1=e_0,\;Bf_2=e_1,\;Bf_3=e_0$; $Cf_1=e_0,\;Cf_2=e_0,\;Cf_3=e_1$. Khi đó $(A\otimes B\otimes C)\langle3\rangle=e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1=W$. Nếu $W\le\langle2\rangle$, định lý về hạng sẽ cho $\operatorname{rank}W\le2$, mâu thuẫn với $\operatorname{rank}W=3$ từ bài giảng về các ví dụ hạng tensor.

:::exercise
Cho $T=e_0\otimes(e_0\otimes e_0+e_1\otimes e_1)$ và $G=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_1$. Cả hai đều có hạng tensor 2. Chứng minh rằng $G$ không phải là một phép hạn chế của $T$.
So sánh các phép trải phẳng qua vị trí 1.
$T_{(1\mid23)}$ có một hàng khác không duy nhất $(1,0,0,1)$, nên hạng của nó là 1. $G_{(1\mid23)}=\begin{bmatrix}1&0&0&0\\0&0&0&1\end{bmatrix}$ có hạng 2. Nếu $G=(A\otimes B\otimes C)T$, tính đơn điệu của hạng trải phẳng sẽ cho $2\le1$, điều này sai. Chỉ riêng hạng tensor không thể quyết định điều này, vì cả hai hạng đều bằng 2.

### Tóm tắt

- $T\le T'$ nghĩa là $T=(A\otimes B\otimes C)T'$ với các ánh xạ tuyến tính được áp dụng riêng tại mỗi vị trí.
- Phép hạn chế không bao giờ làm tăng hạng tensor: các phân tích được đẩy theo chiều thuận qua các ánh xạ.
- Phép hạn chế không bao giờ làm tăng bất kỳ hạng trải phẳng nào, vì $T_{(1\mid23)}=A\,T'_{(1\mid23)}(B\otimes C)^T$.
- $\operatorname{rank}T\le r$ khi và chỉ khi $T$ là một phép hạn chế của tensor đơn vị $\langle r\rangle$.

## Hạng dưới và chiều của ánh xạ cục bộ | subrank | Subrank and the direction of a local map | Established

Cho tensor $T$. Sau khi mỗi vị trí áp dụng một ánh xạ tuyến tính riêng, ba vị trí có thể cùng nhận một chỉ số với bao nhiêu giá trị? Ký hiệu [phép hạn chế](#restriction) cho biết chiều của phép biến đổi. Ta viết $S\le T$ khi các ánh xạ cục bộ biến $T$ thành $S$.

:::definition Hạng và hạng dưới
Cố định một trường và đặt $D_r=\langle r\rangle=\sum_{i=1}^r e_i\otimes e_i\otimes e_i$. Với $T$ khác không, ta định nghĩa
$$R(T)=\min\{r:T\le D_r\},\qquad Q(T)=\max\{r:D_r\le T\}.$$
Hạng là kích thước nhỏ nhất của tensor đường chéo đầu vào đủ để tạo ra tensor đã cho. **Hạng dưới** (subrank) là kích thước lớn nhất của tensor đường chéo có thể thu được ở đầu ra. Với tensor không, cả hai đều bằng không.

### Một tensor có hai đáp số khác nhau

Xét $T=e_0\otimes(e_0\otimes e_0+e_1\otimes e_1)$. Vị trí thứ hai và thứ ba có chung một bit. Vị trí thứ nhất luôn mang cùng một vectơ.

:::theorem Cận từ một lát cắt bất kỳ
Với mọi lát cắt không tầm thường $C$ và ma trận trải phẳng $T_C$, ta có
$$Q(T)\le\operatorname{rank}(T_C)\le R(T).$$

:::proof
Trải phẳng $D_{Q(T)}\le T\le D_{R(T)}$. Ánh xạ cục bộ không làm tăng hạng ma trận và mỗi $D_r$ có đúng $r$ hàng độc lập sau khi bỏ các hàng không.

Lát cắt tách vị trí thứ nhất có hạng một, và giữ lại tọa độ có mọi chỉ số bằng không cho ta $D_1$. Lát cắt tách vị trí thứ hai có hạng hai, và tổng trên gồm hai tensor đơn. Vậy $Q(T)=1$ và $R(T)=2$.

### Xử lý nhiều bản sao cùng lúc

:::note Ký hiệu
- $T^{\otimes k}$ là tích tensor của $k$ bản sao của $T$, gom theo vị trí: vị trí $1$ giữ chỉ số thứ nhất của mọi bản sao, vị trí $2$ giữ chỉ số thứ hai, và cứ thế. Nó có số vị trí bằng $T$ nhưng số chiều lớn hơn.
- $\lim_{k\to\infty}a_k$ là số mà $a_k$ tiến tới khi $k$ tăng không giới hạn.
- **Cận trên đúng** (supremum) của một tập số, ký hiệu $\sup$, là số nhỏ nhất lớn hơn hoặc bằng mọi phần tử. Nó không nhất thiết thuộc tập đó: cận trên đúng của $1-1/k$ với $k\ge1$ là $1$.

Với $T$ khác không, đặt $a_k=\log_2 Q(T^{\otimes k})$. Gom các bản sao tại mỗi vị trí trước khi áp dụng ánh xạ cục bộ. Khi thực hiện hai phép trích xuất độc lập, kích thước đầu ra nhân với nhau vì việc đánh chỉ số bằng cặp biến $D_u\otimes D_v$ thành $D_{uv}$. Do đó $a_{k+l}\ge a_k+a_l$.

:::definition Hạng dưới tiệm cận
$$\widetilde Q(T)=\lim_{k\to\infty}Q(T^{\otimes k})^{1/k}.$$
Logarit cơ số hai của đại lượng này cho số bit chung trên mỗi bản sao khi số bản sao tiến ra vô hạn.

Vì sao giới hạn tồn tại? Đặt $a_0=0$. Cố định $h\ge1$ và viết $k=mh+r$ với $0\le r<h$. Ta có thể bỏ $r$ bản sao cuối bằng cách chọn một hệ số khác không rồi chuẩn hóa, nên $a_k\ge ma_h$. Khi $k$ tăng, $mh/k\to1$. Vì thế giới hạn dưới của $a_k/k$ ít nhất bằng $a_h/h$ với mọi $h$. Giới hạn trên không vượt quá cận trên đúng của các tỉ số này. Cận đó hữu hạn vì một vị trí có số chiều $d$ cho nhiều nhất $d^k$ hàng độc lập. Hai giới hạn bằng nhau.

:::check
Nếu $D_5\le T$ và $D_3\le U$, hai bộ ánh xạ đã cho đảm bảo kích thước đầu ra bao nhiêu trên $T\otimes U$?
Đánh chỉ số đầu ra bằng cặp.
Có $5\cdot3=15$ cặp. Một ánh xạ xử lý đồng thời có thể cho kết quả tốt hơn.
15

:::exercise
Với ví dụ trên, hãy tính $Q(T^{\otimes k})$ với mọi $k$ nguyên dương.
Theo dõi vị trí thứ nhất qua lũy thừa tensor.
Vectơ duy nhất ở đó là $e_0^{\otimes k}$, nên lát cắt thứ nhất vẫn có hạng một. Chọn một phần tử khác không cho thấy dấu bằng xảy ra. Trong [phép dựng trên tam giác](#triangle-rate), cả ba vị trí đều thay đổi.
