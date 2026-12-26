# 1. Đại số tuyến tính | Vectơ, độc lập tuyến tính, hạng, số chiều và định thức

## Ma trận là gì? | matrix | What is a matrix? | Established

Bài này định nghĩa ma trận, các phần tử và kích thước của nó. Mọi đối tượng về sau trong khóa học, từ tensor đến mô hình hình học tensor số học, đều được xây dựng từ các định nghĩa này.

:::definition Ma trận
Một **ma trận** $m\times n$ là một bảng số hình chữ nhật gồm $m$ hàng và $n$ cột. Số nằm ở hàng $i$ và cột $j$ là **phần tử** $(i,j)$, ký hiệu $a_{ij}$.

### Ví dụ đầu tiên

Dữ liệu sau ghi lại doanh số ba loại đồ uống (trà, cà phê, nước ép, theo thứ tự đó) tại hai cửa hàng. Cửa hàng 1 bán được 2, 5 và 1. Cửa hàng 2 bán được 4, 0 và 7. Mỗi cửa hàng cho một hàng. Mỗi loại đồ uống cho một cột. Ma trận $2\times 3$ thu được gọi là $A$. Hãy chọn một phần tử bên dưới để xem địa chỉ của nó.

```lab
entries
```

Ta đọc **hàng trước, cột sau**. Hàng chạy theo chiều ngang, cột chạy theo chiều dọc. Số không được tô sáng lúc đầu là phần tử $a_{22}$: cửa hàng 2 không bán được cà phê. Một phần tử bằng không vẫn là dữ liệu.

### Học cách đọc các ký hiệu

$$A=\begin{bmatrix}2&5&1\\4&0&7\end{bmatrix},\quad a_{23}=7.$$

Đọc $a_{23}$ là “phần tử của A ở hàng hai, cột ba”. Các chữ số nhỏ gọi là chỉ số dưới. Chúng cho một địa chỉ, nên giữa 2 và 3 không có phép nhân nào. Với chỉ số lớn hơn ta có thể viết $a_{2,13}$ để tách chúng ra.

**Kích thước** của $A$ là $2\times3$, đọc là “hai nhân ba”. Nó có sáu phần tử. Một ma trận $3\times2$ cũng có sáu phần tử, nhưng nó có hàng thứ ba và không có cột thứ ba. Kích thước cho biết câu hỏi nào có nghĩa.

### Máy tính sẽ thấy gì?

Danh sách trong Python bắt đầu đếm từ không. Hãy tách quy ước đó khỏi quy ước trên trang này. Đọc dòng print là “chọn danh sách thứ hai, rồi lấy phần tử thứ ba của nó”.

```python
A = [[2, 5, 1], [4, 0, 7]]
print(A[1][2])  # 7
```

:::check
Số $a_{12}$ trong ma trận doanh số $A$ là bao nhiêu?
Giữ nguyên ở hàng thứ nhất. Di chuyển đến cột cà phê.
Hàng thứ nhất là $2,5,1$. Phần tử thứ hai của nó là $5$. Đảo ngược địa chỉ sẽ cho $a_{21}=4$.
5

:::exercise
Sắp xếp lại các cột theo thứ tự nước ép, trà, cà phê. Viết lại cả hai hàng. Phần tử nào bây giờ ghi số trà mà cửa hàng 2 bán được?
Nhãn di chuyển cùng với giá trị. Áp dụng cùng một phép sắp xếp lại cho cả hai hàng.
Các hàng mới là $(1,2,5)$ và $(7,4,0)$. Trà bây giờ là cột hai, nên phần tử cần tìm là $a_{22}=4$ trong ma trận mới.

### Hướng đi tiếp theo

Ta sẽ dùng cùng thói quen theo dõi địa chỉ khi một số cần ba chỉ số trở lên. Sau đó ta sẽ hỏi điều gì xảy ra khi các vị trí cách xa nhau phải thống nhất về một chỉ số. Lúc này, hãy kiểm tra rằng bạn có thể mô tả một hàng, một cột và một phần tử bằng lời của mình.

## Vectơ và vô hướng | vectors | Vectors and scalars | Established

Bài này định nghĩa vectơ, vô hướng và hai phép toán trên chúng. Một cột của ma trận là ví dụ đầu tiên.

:::definition Vectơ và vô hướng
Một **vectơ** trong $\mathbb{R}^n$ là một danh sách có thứ tự gồm $n$ số thực, gọi là các **tọa độ** của nó. Một **vô hướng** là một số thực đơn lẻ dùng để nhân với vectơ.

:::note Ký hiệu
$\mathbb{R}$ là tập tất cả các số thực, chẳng hạn $-2$, $0$, $1/3$ và $\sqrt2$. $\mathbb{R}^n$ là tập tất cả các danh sách gồm $n$ số thực. Vậy $(2,4)$ thuộc $\mathbb{R}^2$.

Cột thứ nhất của ma trận doanh số, tức số trà bán được ở cả hai cửa hàng, là vectơ $u=(2,4)$.

### Giữ đúng thứ tự tọa độ

$$u=\begin{bmatrix}2\\4\end{bmatrix},\quad v=\begin{bmatrix}5\\0\end{bmatrix}.$$

Tọa độ thứ nhất thuộc về cửa hàng 1 và tọa độ thứ hai thuộc về cửa hàng 2. Ta cũng có thể hình dung $u$ như một mũi tên từ gốc tọa độ đến điểm $(2,4)$. Dưới dạng cột, nó là một ma trận $2\times1$. Biến nó thành hàng gọi là phép chuyển vị, ký hiệu $u^T$.

### Hai phép toán

Gộp số trà và số cà phê nghĩa là cộng các tọa độ tương ứng. Đếm số trà của hai ngày giống hệt nhau nghĩa là nhân mỗi phần tử với hai.

$$u+v=\begin{bmatrix}7\\4\end{bmatrix},\quad 2u=\begin{bmatrix}4\\8\end{bmatrix}.$$

Một **tổ hợp tuyến tính** (linear combination) cho phép ta co giãn nhiều vectơ rồi cộng các kết quả lại. Nếu trà giá 3 đô la và cà phê giá 2 đô la, vectơ doanh thu là $3u+2v$. Cửa hàng 1 thu được $3\cdot2+2\cdot5=16$ đô la. Cửa hàng 2 thu được $3\cdot4+2\cdot0=12$.

### Một bước trừu tượng

Số liệu doanh số của ta không âm. Để nghiên cứu bản thân các phép toán, giờ ta cho phép mọi cặp số thực, kể cả số âm. Không gian vectơ thu được ký hiệu là $\mathbb{R}^2$. Nó chứa vectơ không, mọi tổng và mọi bội thực của bất kỳ vectơ nào trong nó. Riêng các bản ghi doanh số thực tế sẽ không vượt qua phép thử bội số âm.

:::check
Với hai cột ở trên, tọa độ thứ hai của $2u-v$ là bao nhiêu?
Chỉ đọc hàng thứ hai trong mỗi cột.
Nó bằng $2\cdot4-0=8$. Vectơ đầy đủ là $(-1,8)$.
8

:::exercise
Chỉ co giãn $u$ có bao giờ tạo ra được $v$ không? Giải thích bằng cả hai tọa độ.
Gọi hệ số co giãn là $c$ và xét tọa độ thứ hai trước.
Ta cần $4c=0$, do đó $c=0$. Nhưng khi đó $2c$ bằng không, trong khi tọa độ thứ nhất của $v$ là năm. Không có vô hướng nào thỏa mãn.

## Tổ hợp tuyến tính và không gian sinh | lincomb | Linear combinations and span | Established

Bài này định nghĩa tổ hợp tuyến tính của nhiều vectơ và không gian sinh của một danh sách vectơ. Bài dựa trên hai phép toán từ [Vectơ và vô hướng](#vectors): cộng vectơ và nhân vectơ với một vô hướng. Cuối bài ta đọc tích ma trận–vectơ như một tổ hợp tuyến tính của các cột, từ đó có không gian cột của ma trận.

### Tổ hợp tuyến tính

Cố định một số nguyên dương $n$. Tập $\mathbb{R}^n$ gồm mọi danh sách có thứ tự $(x_1,\dots,x_n)$ các số thực. Ta viết một danh sách như vậy dưới dạng cột khi nhân nó với một ma trận.

:::definition Tổ hợp tuyến tính
Cho $v_1,\dots,v_k$ là các vectơ trong $\mathbb{R}^n$ và $c_1,\dots,c_k$ là các số thực. Vectơ $c_1v_1+c_2v_2+\dots+c_kv_k$ được gọi là một **tổ hợp tuyến tính** của $v_1,\dots,v_k$. Các số $c_1,\dots,c_k$ là các **hệ số** của nó.

Định nghĩa chỉ dùng hai phép toán ta đã có. Trước hết nhân mỗi vectơ với hệ số của nó. Sau đó cộng các kết quả theo từng tọa độ.

$$2\begin{bmatrix}1\\0\\3\end{bmatrix}-1\begin{bmatrix}4\\1\\1\end{bmatrix}=\begin{bmatrix}2\\0\\6\end{bmatrix}-\begin{bmatrix}4\\1\\1\end{bmatrix}=\begin{bmatrix}-2\\-1\\5\end{bmatrix}.$$

Hai trường hợp đặc biệt thường gặp. Lấy mọi hệ số bằng $0$ ta được vectơ không. Đây là **tổ hợp tầm thường**. Lấy một hệ số bằng $1$ và các hệ số còn lại bằng $0$ ta được lại một trong các vectơ ban đầu.

### Xác định một vectơ có phải là tổ hợp hay không

Câu hỏi cơ bản là: cho $v_1,\dots,v_k$ và một vectơ đích $b$, có tồn tại các hệ số sao cho $c_1v_1+\dots+c_kv_k=b$ không? So sánh từng tọa độ biến câu hỏi này thành một hệ phương trình tuyến tính với các ẩn $c_1,\dots,c_k$.

:::example (5,7) có phải là tổ hợp của (1,2) và (1,1) không?
Ta tìm các số thực $a$ và $b$ sao cho $a(1,2)+b(1,1)=(5,7)$. Tọa độ thứ nhất cho $a+b=5$. Tọa độ thứ hai cho $2a+b=7$. Lấy phương trình thứ hai trừ phương trình thứ nhất: $(2a+b)-(a+b)=7-5$, nên $a=2$. Khi đó $b=5-a=3$. Kiểm tra: $2(1,2)+3(1,1)=(2,4)+(3,3)=(5,7)$. Vậy $(5,7)$ là một tổ hợp tuyến tính, với các hệ số $2$ và $3$.

Câu trả lời cũng có thể là "không". Lấy $v_1=(1,2)$ và $v_2=(2,4)$ cùng vectơ đích $(1,0)$. Mọi tổ hợp đều có dạng $a(1,2)+b(2,4)=(a+2b)(1,2)$. Tọa độ thứ hai của nó luôn gấp đôi tọa độ thứ nhất. Vectơ đích $(1,0)$ không thỏa điều này, nên không có hệ số nào thỏa mãn.

### Không gian sinh

:::note Ký hiệu
- $x\in S$: $x$ là một phần tử của tập $S$. Ngược lại là $x\notin S$.
- $\{x\in S:\dots\}$: tập tất cả các $x$ trong $S$ thỏa mãn điều kiện viết sau dấu hai chấm. Đọc dấu hai chấm là "sao cho".
- $\sum_{i=1}^{k}c_iv_i$: tổng $c_1v_1+c_2v_2+\dots+c_kv_k$. Chỉ số $i$ lần lượt nhận mỗi số nguyên từ $1$ đến $k$. Ta viết $\sum_i$ khi phạm vi đã rõ.

:::definition Không gian sinh
**Không gian sinh** (span, còn gọi là bao tuyến tính) của các vectơ $v_1,\dots,v_k$ trong $\mathbb{R}^n$ là tập mọi tổ hợp tuyến tính của chúng, $\operatorname{span}(v_1,\dots,v_k)=\{c_1v_1+\dots+c_kv_k : c_1,\dots,c_k\in\mathbb{R}\}$. Theo quy ước, không gian sinh của danh sách rỗng là $\{0\}$.

Không gian sinh luôn chứa $0$ (tổ hợp tầm thường). Nó đóng với phép cộng, vì cộng hai tổ hợp là cộng các hệ số của chúng. Nó đóng với phép nhân vô hướng, vì nhân một tổ hợp với $t$ là nhân mọi hệ số với $t$. Một tập con của $\mathbb{R}^n$ có ba tính chất này là một **không gian con**. Vậy không gian sinh luôn là một không gian con.

Hai trường hợp nhỏ mô tả hình dạng của không gian sinh ở số chiều thấp.

- **Một vectơ khác không.** Không gian sinh của $v\neq0$ là $\{cv : c\in\mathbb{R}\}$. Đây là đường thẳng qua gốc tọa độ theo phương của $v$.
- **Hai vectơ không song song trong $\mathbb{R}^2$.** Hai vectơ là *song song* nếu vectơ này là bội vô hướng của vectơ kia. Hai vectơ không song song trong $\mathbb{R}^2$ sinh ra toàn bộ $\mathbb{R}^2$.

:::theorem Hai vectơ không song song sinh ra mặt phẳng
Cho $u=(u_1,u_2)$ và $v=(v_1,v_2)$ là các vectơ trong $\mathbb{R}^2$ với $u_1v_2-u_2v_1\neq0$. Khi đó mọi $(x,y)\in\mathbb{R}^2$ đều bằng $au+bv$ với đúng một cặp $(a,b)$.

:::proof
Đặt $D=u_1v_2-u_2v_1$. Đặt $a=(xv_2-yv_1)/D$ và $b=(u_1y-u_2x)/D$. Tọa độ thứ nhất của $au+bv$ là $(u_1xv_2-u_1yv_1+v_1u_1y-v_1u_2x)/D=x(u_1v_2-u_2v_1)/D=x$. Tọa độ thứ hai là $(u_2xv_2-u_2yv_1+v_2u_1y-v_2u_2x)/D=y(u_1v_2-u_2v_1)/D=y$. Để chứng minh tính duy nhất, giả sử $au+bv=a'u+b'v$ và đặt $\alpha=a-a'$, $\beta=b-b'$. Khi đó $\alpha u_1+\beta v_1=0$ và $\alpha u_2+\beta v_2=0$. Nhân phương trình thứ nhất với $v_2$, phương trình thứ hai với $v_1$, rồi trừ: $\alpha(u_1v_2-u_2v_1)=0$, nên $\alpha=0$ vì $D\neq0$. Nhân phương trình thứ nhất với $u_2$, phương trình thứ hai với $u_1$, rồi trừ: $\beta(v_1u_2-v_2u_1)=0$, nên $\beta=0$.

Số $D=u_1v_2-u_2v_1$ là định thức của ma trận có các cột $u$ và $v$; nó sẽ trở lại trong [Định thức và định thức con](#minors). Điều kiện $D\neq0$ tương đương với "không song song": nếu $v=tu$ thì $D=u_1tu_2-u_2tu_1=0$, và ngược lại nếu $D=0$ với $u\neq0$ thì có thể kiểm tra rằng $v$ là một bội của $u$.

Phòng thí nghiệm dưới đây cố định $u=(2,1)$ và cho bạn di chuyển $v=(a,b)$ bằng hai thanh trượt. Nó vẽ các điểm $mu+nv$ với $m,n$ nguyên và hiển thị $D=2b-a$. Khi $D\neq0$, hai vectơ sinh ra mặt phẳng. Khi bạn làm cho $v$ song song với $u$, chẳng hạn $v=(4,2)$, mọi điểm rơi trên một đường thẳng và $D=0$.

```lab
span
```

### Tích ma trận với vectơ là một tổ hợp các cột

Cho $A$ là một ma trận $m\times n$ với các cột $a_1,\dots,a_n\in\mathbb{R}^m$. Với $x=(x_1,\dots,x_n)$, tích $Ax$ đã được tính theo từng hàng trong [Ma trận như một ánh xạ](#maps). Cùng kết quả đó cũng có được theo từng cột:

$$Ax=x_1a_1+x_2a_2+\dots+x_na_n.$$

Để thấy điều này, xét tọa độ thứ $i$ của hai vế. Ở vế trái nó là $\sum_j a_{ij}x_j$. Ở vế phải nó là $\sum_j x_j a_{ij}$, vì tọa độ thứ $i$ của cột $a_j$ là $a_{ij}$. Hai biểu thức này bằng nhau.

:::example Ví dụ trên viết dưới dạng phương trình ma trận
Câu hỏi "$(5,7)$ có phải là tổ hợp của $(1,2)$ và $(1,1)$ không?" chính là câu hỏi "$Ax=b$ có nghiệm không?" với ma trận $A$ có các cột $(1,2)$ và $(1,1)$ và với $b=(5,7)$. Nghiệm $x=(2,3)$ cho $Ax=2(1,2)+3(1,1)=(5,7)$.

:::definition Không gian cột
**Không gian cột** của một ma trận $m\times n$ $A$ là không gian sinh bởi các cột của nó, một không gian con của $\mathbb{R}^m$. Theo đẳng thức trên, nó bằng tập mọi đầu ra $\{Ax : x\in\mathbb{R}^n\}$.

Vậy phương trình $Ax=b$ có nghiệm khi và chỉ khi $b$ thuộc không gian cột của $A$. Không gian cột chính là ảnh của $A$ trong [Hạng và hạt nhân](#rank). Số chiều của nó sẽ là hạng.

:::check
Tìm hệ số của $(1,1)$ khi viết $(4,5)$ dưới dạng $a(1,2)+b(1,1)$.
Lấy phương trình tọa độ thứ hai $2a+b=5$ trừ phương trình tọa độ thứ nhất $a+b=4$.
Phép trừ cho $a=1$, rồi $b=4-1=3$. Kiểm tra: $(1,2)+(3,3)=(4,5)$.
3

:::exercise
$(1,2,3)$ có thuộc không gian sinh của $(1,0,1)$ và $(0,1,1)$ trong $\mathbb{R}^3$ không? Nếu có, hãy cho các hệ số; nếu không, hãy giải thích.
Viết $a(1,0,1)+b(0,1,1)$ và đọc $a$, $b$ từ hai tọa độ đầu.
Tổ hợp này bằng $(a,b,a+b)$. Khớp hai tọa độ đầu buộc $a=1$ và $b=2$. Khi đó tọa độ thứ ba là $a+b=3$, khớp với vectơ đích. Vậy $(1,2,3)=1\cdot(1,0,1)+2\cdot(0,1,1)$ và vectơ này thuộc không gian sinh.

:::exercise
Cho $A=\begin{bmatrix}1&2\\2&4\end{bmatrix}$. Mô tả không gian cột của $A$ và xác định xem $Ax=(3,5)$ có nghiệm hay không.
So sánh hai cột.
Cột thứ hai $(2,4)$ gấp đôi cột thứ nhất $(1,2)$, nên không gian cột là $\{c(1,2):c\in\mathbb{R}\}$, đường thẳng trên đó tọa độ thứ hai gấp đôi tọa độ thứ nhất. Với $(3,5)$ ta có $5\neq2\cdot3$, nên $(3,5)$ không thuộc không gian cột và $Ax=(3,5)$ vô nghiệm.

### Tóm tắt

- Một tổ hợp tuyến tính của $v_1,\dots,v_k$ là $c_1v_1+\dots+c_kv_k$ với các hệ số thực $c_i$.
- Xác định $b$ có phải là một tổ hợp hay không nghĩa là giải một hệ tuyến tính để tìm các hệ số.
- Không gian sinh của một danh sách là tập mọi tổ hợp của nó; nó luôn là một không gian con.
- Một vectơ khác không sinh ra một đường thẳng; hai vectơ trong $\mathbb{R}^2$ với $u_1v_2-u_2v_1\neq0$ sinh ra mặt phẳng.
- $Ax$ là tổ hợp các cột của $A$ với hệ số $x_i$, nên $Ax=b$ có nghiệm khi và chỉ khi $b$ thuộc không gian cột.

Bài tiếp theo, về độc lập tuyến tính, dùng các tổ hợp tuyến tính và tổ hợp tầm thường để xác định khi nào một danh sách không chứa vectơ thừa nào.

## Độc lập tuyến tính | independence | Linear independence | Established

Bài này định nghĩa khi nào một danh sách vectơ là độc lập tuyến tính. Bài dùng các tổ hợp tuyến tính và tổ hợp tầm thường từ [Tổ hợp tuyến tính và không gian sinh](#lincomb). Tính độc lập nói rằng không có vectơ nào trong danh sách là thừa: bỏ đi bất kỳ vectơ nào cũng làm không gian sinh nhỏ đi.

### Định nghĩa

:::definition Độc lập tuyến tính
Các vectơ $v_1,\dots,v_k$ trong $\mathbb{R}^n$ là **độc lập tuyến tính** (linearly independent) nếu các hệ số duy nhất thỏa $c_1v_1+\dots+c_kv_k=0$ là $c_1=c_2=\dots=c_k=0$. Ngược lại, chúng là **phụ thuộc tuyến tính**.

Tổ hợp tầm thường luôn cho $0$. Tính độc lập nói rằng đó là cách *duy nhất* để được $0$. Một danh sách là phụ thuộc khi và chỉ khi có một **hệ thức không tầm thường**: các hệ số không đồng thời bằng không mà tổ hợp của chúng bằng $0$.

Ba sự kiện nhỏ suy ra trực tiếp từ định nghĩa.

- Một danh sách chứa vectơ không là phụ thuộc: lấy hệ số $1$ cho vectơ không và $0$ cho các vectơ còn lại.
- Một vectơ đơn lẻ $v$ là độc lập khi và chỉ khi $v\neq0$. Nếu $v\neq0$ và $cv=0$, một tọa độ nào đó $v_i\neq0$ cho $cv_i=0$, nên $c=0$.
- Hai vectơ là phụ thuộc khi và chỉ khi vectơ này là bội vô hướng của vectơ kia.

### Một dạng tương đương: không vectơ nào là tổ hợp của các vectơ còn lại

Định nghĩa thuận tiện cho tính toán. Mệnh đề tiếp theo là ý nghĩa ta dùng khi suy nghĩ về không gian sinh.

:::note Ký hiệu
$\sum_{i\neq j}a_iv_i$ cộng các số hạng $a_iv_i$ với mọi chỉ số $i$ trừ $i=j$. Ở đây $j$ cố định còn $i$ thay đổi.

:::theorem Phụ thuộc nghĩa là có vectơ thừa
Cho $k\ge2$. Các vectơ $v_1,\dots,v_k$ là phụ thuộc tuyến tính khi và chỉ khi ít nhất một trong số chúng là tổ hợp tuyến tính của các vectơ còn lại.

:::proof
Trước hết giả sử $v_j=\sum_{i\neq j}a_iv_i$ với một chỉ số $j$ và các số $a_i$ nào đó. Chuyển tất cả sang một vế: $\sum_{i\neq j}a_iv_i+(-1)v_j=0$. Hệ số của $v_j$ là $-1\neq0$, nên đây là một hệ thức không tầm thường. Danh sách là phụ thuộc.
Ngược lại, giả sử $c_1v_1+\dots+c_kv_k=0$ với một $c_j\neq0$ nào đó. Chuyển số hạng $c_jv_j$ sang vế kia và chia cho $-c_j$: $v_j=\sum_{i\neq j}(-c_i/c_j)v_i$. Vậy $v_j$ là tổ hợp của các vectơ còn lại.

Chứng minh cũng cho biết vectơ *nào* là thừa: bất kỳ vectơ nào có hệ số khác không trong hệ thức. Khi $v_j$ là tổ hợp của các vectơ còn lại, xóa $v_j$ không làm thay đổi không gian sinh. Mọi tổ hợp có dùng $v_j$ đều có thể viết lại bằng cách thay biểu thức của $v_j$ vào.

:::warning Không phải mọi vectơ trong một danh sách phụ thuộc đều thừa
Trong danh sách $(1,0),(2,0),(0,1)$, hệ thức $2(1,0)-(2,0)+0\cdot(0,1)=0$ cho thấy tính phụ thuộc. Vectơ thứ ba có hệ số $0$, và thật vậy $(0,1)$ không phải là tổ hợp của $(1,0)$ và $(2,0)$.

### Ví dụ trong mặt phẳng và trong không gian

:::example Trong mặt phẳng
Các vectơ $(1,2)$ và $(1,1)$ là độc lập. Nếu $a(1,2)+b(1,1)=(0,0)$ thì $a+b=0$ và $2a+b=0$. Trừ hai phương trình cho $a=0$, rồi $b=0$. Các vectơ $(1,2)$ và $(-3,-6)$ là phụ thuộc, vì $3(1,2)+(-3,-6)=(0,0)$.

Trong $\mathbb{R}^3$, các vectơ chuẩn $e_1=(1,0,0)$, $e_2=(0,1,0)$, $e_3=(0,0,1)$ là độc lập: $c_1e_1+c_2e_2+c_3e_3=(c_1,c_2,c_3)$, bằng không chỉ khi mọi $c_i=0$.

Một bộ ba ít hiển nhiên hơn lại là phụ thuộc. Lấy

$$v_1=\begin{bmatrix}1\\2\\3\end{bmatrix},\quad v_2=\begin{bmatrix}4\\5\\6\end{bmatrix},\quad v_3=\begin{bmatrix}7\\8\\9\end{bmatrix}.$$

Không vectơ nào là bội của vectơ khác. Tuy vậy, $v_1-2v_2+v_3=0$. Theo từng tọa độ: $1-8+7=0$, $2-10+8=0$, $3-12+9=0$. Theo định lý, $v_3=-v_1+2v_2$, và không gian sinh của cả ba vectơ bằng không gian sinh của $v_1,v_2$, một mặt phẳng qua gốc tọa độ.

### Kiểm tra tính độc lập bằng một hệ thuần nhất

Đặt $v_1,\dots,v_k$ làm các cột của một ma trận $n\times k$ $A$. Theo cách nhìn theo cột từ [Tổ hợp tuyến tính và không gian sinh](#lincomb), $c_1v_1+\dots+c_kv_k=Ac$ với $c=(c_1,\dots,c_k)$. Vậy phép kiểm tra là:

:::note Phép kiểm tra
Các cột của $A$ là độc lập khi và chỉ khi **hệ thuần nhất** $Ac=0$ chỉ có nghiệm $c=0$.

:::example Tìm hệ thức cho bộ ba ở trên
Giải $c_1v_1+c_2v_2+c_3v_3=0$. Ba tọa độ cho
$c_1+4c_2+7c_3=0$, $2c_1+5c_2+8c_3=0$, $3c_1+6c_2+9c_3=0$.
Lấy phương trình thứ hai trừ hai lần phương trình thứ nhất: $-3c_2-6c_3=0$, nên $c_2=-2c_3$.
Lấy phương trình thứ ba trừ ba lần phương trình thứ nhất: $-6c_2-12c_3=0$, lại cho $c_2=-2c_3$.
Thay vào phương trình thứ nhất: $c_1-8c_3+7c_3=0$, nên $c_1=c_3$.
Mọi nghiệm đều có dạng $(c_1,c_2,c_3)=t(1,-2,1)$ với $t$ thực. Lấy $t=1$ ta được hệ thức $v_1-2v_2+v_3=0$.

Một hệ như thế được giải một cách có hệ thống bằng phép khử, là chủ đề của [Giải hệ phương trình bằng phép khử](#elimination). Ở đó ta cũng sẽ thấy rằng số cột độc lập bằng số phần tử trụ.

### Có bao nhiêu vectơ độc lập trong $\mathbb{R}^n$

Trong $\mathbb{R}^2$ ta đã tìm được hai vectơ độc lập, nhưng không bao giờ được ba. Đây là một sự kiện tổng quát.

:::theorem Có nhiều nhất n vectơ độc lập
Mọi danh sách gồm nhiều hơn $n$ vectơ trong $\mathbb{R}^n$ đều phụ thuộc tuyến tính. Tương đương, một danh sách độc lập trong $\mathbb{R}^n$ có nhiều nhất $n$ vectơ.

Ta phát biểu điều này ở đây và chứng minh nó trong [Không gian sinh, cơ sở và số chiều](#basis), nơi nó suy ra từ lập luận trao đổi: $\mathbb{R}^n$ được sinh bởi $e_1,\dots,e_n$, và một danh sách độc lập không bao giờ dài hơn một danh sách sinh. Một cách nhìn khác: với $k>n$ cột, hệ thuần nhất $Ac=0$ có nhiều ẩn hơn phương trình, và phép khử luôn để lại một ẩn tự do.

| Danh sách trong $\mathbb{R}^3$ | Độc lập? | Lý do |
|---|---|---|
| $(1,0,0),(1,1,0),(1,1,1)$ | có | $Ac=0$ buộc $c_3=0$, rồi $c_2=0$, rồi $c_1=0$ |
| $(1,2,3),(4,5,6),(7,8,9)$ | không | $v_1-2v_2+v_3=0$ |
| bốn vectơ bất kỳ | không | nhiều hơn $3$ vectơ trong $\mathbb{R}^3$ |

:::check
Với giá trị nào của $t$ thì $(1,2)$ và $(3,t)$ phụ thuộc tuyến tính?
Hai vectơ trong mặt phẳng là phụ thuộc khi vectơ này là bội của vectơ kia.
Nếu $(3,t)=c(1,2)$ thì $c=3$ và $t=2c=6$. Tương đương, $1\cdot t-2\cdot3=0$ cho $t=6$.
6

:::exercise
Chứng tỏ rằng $(1,0,1),(0,1,1),(1,1,2)$ là phụ thuộc, tìm một hệ thức không tầm thường, và cho biết những vectơ nào có thể bỏ đi mà không làm thay đổi không gian sinh.
So sánh vectơ thứ ba với tổng của hai vectơ đầu.
$(1,0,1)+(0,1,1)=(1,1,2)$, nên $v_1+v_2-v_3=0$ là một hệ thức không tầm thường. Mọi hệ số đều khác không, nên bất kỳ vectơ nào trong ba vectơ cũng là tổ hợp của hai vectơ kia và có thể bỏ đi mà không làm thay đổi không gian sinh. Bỏ đi một vectơ còn lại hai vectơ không song song, và chúng độc lập.

:::exercise
Chứng minh rằng nếu $v_1,\dots,v_k$ độc lập và $w$ không thuộc $\operatorname{span}(v_1,\dots,v_k)$ thì $v_1,\dots,v_k,w$ độc lập.
Lấy một hệ thức $c_1v_1+\dots+c_kv_k+dw=0$ và xét các trường hợp $d\neq0$ và $d=0$.
Giả sử $c_1v_1+\dots+c_kv_k+dw=0$. Nếu $d\neq0$ thì $w=-(c_1/d)v_1-\dots-(c_k/d)v_k$ thuộc không gian sinh, mâu thuẫn. Vậy $d=0$. Hệ thức trở thành $c_1v_1+\dots+c_kv_k=0$, và tính độc lập của các $v_i$ cho $c_1=\dots=c_k=0$. Do đó mọi hệ số đều bằng không và danh sách dài hơn là độc lập.

### Tóm tắt

- Các vectơ là độc lập khi tổ hợp tầm thường là tổ hợp duy nhất bằng $0$.
- Một danh sách (gồm ít nhất hai vectơ) là phụ thuộc khi và chỉ khi có một vectơ là tổ hợp của các vectơ còn lại; vectơ đó có thể bỏ đi mà không làm thay đổi không gian sinh.
- Các cột của $A$ là độc lập khi và chỉ khi $Ac=0$ chỉ có nghiệm $c=0$.
- Bộ ba $(1,2,3),(4,5,6),(7,8,9)$ là phụ thuộc, với hệ thức $v_1-2v_2+v_3=0$.
- Một danh sách độc lập trong $\mathbb{R}^n$ có nhiều nhất $n$ vectơ.

Bài tiếp theo, về không gian sinh, cơ sở và số chiều, kết hợp tính sinh với tính độc lập và chứng minh cận $n$ vectơ độc lập trong $\mathbb{R}^n$.

## Không gian sinh, cơ sở và số chiều | basis | Span, basis and dimension | Established

Nếu bạn có thể đi về phía đông và phía bắc với bất kỳ quãng đường thực nào, bạn có thể đến mọi điểm trong mặt phẳng. Hai bước đi về phía đông với độ dài khác nhau sẽ khiến bạn bị kẹt trên một đường thẳng. Điều gì quan trọng ở một danh sách các bước đi?

### Các điểm đến được

**Không gian sinh** của một danh sách là tập mọi tổ hợp tuyến tính. Với $u=(1,2)$ và $v=(2,4)$, mọi tổ hợp $au+bv$ đều bằng $(a+2b)u$. Ta đến được đúng một đường thẳng qua gốc tọa độ. Thêm $v$ vào một danh sách đã chứa $u$ không cho ta điểm đến mới nào.

Một danh sách là **độc lập tuyến tính** nếu cách duy nhất để tổ hợp nó thành không là dùng toàn hệ số bằng không. Ở đây $2u-v=0$ là một hệ thức không tầm thường, nên danh sách của ta không thỏa. Ngược lại, mọi hệ thức có một hệ số khác không đều cho phép giải ra vectơ đó theo các vectơ còn lại.

### Một hệ tọa độ do bạn chọn

Một **cơ sở** (basis) là một danh sách độc lập sinh ra toàn bộ không gian đang xét. Các tọa độ theo cơ sở đó là duy nhất. Nếu hai danh sách hệ số cho cùng một vectơ, phép trừ sẽ cho một hệ thức. Tính độc lập buộc mỗi hiệu đều bằng không.

Thử $u=(1,2)$ và $w=(0,1)$. Để đến $(x,y)$, dùng $xu+(y-2x)w$. Tọa độ thứ nhất xác định hệ số thứ nhất, rồi tọa độ thứ hai xác định hệ số còn lại. Điều này chứng minh cả sự tồn tại lẫn tính duy nhất.

### Đếm số phương

**Số chiều** (dimension), ký hiệu $\dim V$, là số vectơ trong một cơ sở của $V$. Định lý trao đổi cơ sở bảo đảm rằng các cơ sở hữu hạn của cùng một không gian có cùng số phần tử. Bước then chốt của nó là: một vectơ mới khác không, khi biểu diễn theo một cơ sở cũ, có thể thay thế bất kỳ vectơ cũ nào có hệ số khác không trong biểu diễn đó. Ta có thể giải ngược ra vectơ bị loại bỏ.

:::check
Trong cơ sở $(u,w)$ ở trên, hệ số của $w$ đối với điểm $(3,8)$ là bao nhiêu?
Dùng tọa độ thứ nhất để quyết định cần lấy bao nhiêu lần $u$.
Ba bản sao đóng góp $(3,6)$. Ta còn cần $(0,2)$, nên hệ số là 2.
2

:::exercise
$(1,0),(0,1),(1,1)$ có thể là một cơ sở của mặt phẳng không? Hãy chỉ ra một hệ thức.
Cộng hai vectơ đầu.
Tổng của chúng bằng vectơ thứ ba. Các hệ số $(1,1,-1)$ cho không, nên danh sách này sinh ra mặt phẳng nhưng phụ thuộc. Bỏ vectơ thứ ba đi ta còn một cơ sở.

## Ma trận như một ánh xạ | maps | A matrix as a rule | Established

Một ma trận $m\times n$ $A$ xác định một hàm từ $\mathbb{R}^n$ vào $\mathbb{R}^m$. Vectơ đầu vào cho biết cần cộng bao nhiêu lần mỗi cột.

:::definition Tích ma trận–vectơ
Với một ma trận $m\times n$ $A$ có các cột $a_1,\dots,a_n$ và $x\in\mathbb{R}^n$, định nghĩa $Ax=x_1a_1+\dots+x_na_n$.

### Dự đoán trước khi di chuyển

Cho $A$ có cột thứ nhất $(2,0)$ và cột thứ hai $(1,1)$. Với đầu vào $(x,y)$, ta lấy $x$ lần cột thứ nhất và $y$ lần cột thứ hai.

$$A\begin{bmatrix}x\\y\end{bmatrix}=x\begin{bmatrix}2\\0\end{bmatrix}+y\begin{bmatrix}1\\1\end{bmatrix}=\begin{bmatrix}2x+y\\y\end{bmatrix}.$$

Đặt $x=0$ và $y=1$. Dự đoán đầu ra trước khi thử. Sau đó đổi chỗ hai đầu vào.

```lab
apply
```

### Đọc cùng phép tính đó theo hàng

Đầu ra thứ nhất lấy phần tử đầu tiên từ mỗi cột đã co giãn. Đó chính là hàng thứ nhất nhân từng phần tử với đầu vào rồi cộng lại. Phép toán này là **tích vô hướng** (dot product). Như vậy cách nhìn theo cột giải thích công thức theo hàng.

Một ma trận có kích thước $m\times n$ có $n$ cột, nên nó cần $n$ trọng số. Mỗi cột có $m$ phần tử, nên kết quả có $m$ tọa độ. Ma trận doanh số $A$ biến ba mức giá thành hai khoản doanh thu.

### Điều gì làm một quy tắc trở nên tuyến tính?

Viết $T(u)=Au$. Cộng hai bộ trọng số trước khi tổ hợp các cột cho cùng kết quả như cộng hai đầu ra. Nhân mọi trọng số với một số thì đầu ra cũng được nhân với số đó. Bằng ký hiệu,

$$T(u+v)=T(u)+T(v),\quad T(cu)=cT(u).$$

Đặc biệt $T(0)=0$. Một quy tắc luôn cộng thêm một phí giao hàng cố định khác không sẽ không thỏa phép thử này.

:::check
Với ma trận trong phòng thí nghiệm, tọa độ thứ nhất nào sinh ra từ $(3,-1)$?
Thay vào $2x+y$.
Ta được $6-1=5$. Tọa độ thứ hai giữ nguyên là $-1$.
5

:::exercise
Tìm đầu vào cho ra $(7,3)$. Có đầu vào thứ hai nào thỏa không?
Bắt đầu với đầu ra chỉ dùng một ẩn.
Đầu ra thứ hai buộc $y=3$. Đầu ra thứ nhất khi đó buộc $2x=4$, do đó $x=2$. Các lựa chọn bị ép buộc này cho thấy tính duy nhất.

## Nhân hai ma trận | product | Multiplying two matrices | Established

Một quy tắc có thể nối tiếp vào một quy tắc khác. Phép nhân ma trận ghi lại phép hợp thành này. Thứ tự là quan trọng vì đầu vào chịu tác động của quy tắc bên phải nhất trước.

### Thử trên một mũi tên

Cho $A$ nhân đôi tọa độ thứ nhất và cho $B$ cộng tọa độ thứ hai vào tọa độ thứ nhất. Cả hai đều giữ nguyên tọa độ thứ hai.

$$A=\begin{bmatrix}2&0\\0&1\end{bmatrix},\quad B=\begin{bmatrix}1&1\\0&1\end{bmatrix}.$$

Bắt đầu với $(0,1)$, quy tắc $B$ cho $(1,1)$ rồi $A$ cho $(2,1)$. Đảo ngược thứ tự các bước cho $(0,1)$ rồi đến $(1,1)$. Chỉ một đầu ra khác nhau cũng đủ chứng minh hai quy tắc là khác nhau.

### Xây dựng tích từng cột một

Các đầu vào $e_1=(1,0)$ và $e_2=(0,1)$ chọn ra các cột. Áp dụng $A$ cho từng cột của $B$ để tìm các cột của $AB$.

$$AB=\begin{bmatrix}2&2\\0&1\end{bmatrix},\quad BA=\begin{bmatrix}2&1\\0&1\end{bmatrix}.$$

Với các kích thước $m\times n$ và $n\times k$, tích có kích thước $m\times k$. Chỉ số $j$ dưới đây chạy qua $n$ tọa độ trung gian. Ký hiệu $\sum$ chỉ đơn giản nói rằng hãy cộng các số hạng được chỉ ra.

$$(AB)_{it}=\sum_{j=1}^{n} A_{ij} B_{jt}.$$

### Quy tắc không làm gì cả

Ma trận đơn vị $I_n$ có các số một trên đường chéo và số không ở những chỗ khác. Nó trả về mỗi tọa độ không đổi. Các phần tử của nó kiểm tra sự bằng nhau của hai chỉ số. Cách hiểu thứ hai này sẽ xuất hiện lại khi ta xây dựng một dây nối.

:::definition Ma trận nghịch đảo
Một ma trận vuông $M$ là **khả nghịch** nếu có ma trận $M^{-1}$ với $MM^{-1}=M^{-1}M=I_n$. Ma trận $M^{-1}$ là **nghịch đảo** của $M$. Nó hoàn tác quy tắc $M$. Số mũ $-1$ là một phần của tên gọi, nên $M^{-1}$ không có nghĩa là lấy một chia cho từng phần tử. Một số ma trận khác không vẫn không có nghịch đảo: $\begin{bmatrix}1&0\\0&0\end{bmatrix}$ gửi cả $(0,1)$ lẫn $(0,0)$ tới $(0,0)$, nên không quy tắc nào khôi phục được đầu vào.

:::check
Với các kích thước $2\times3$ và $3\times4$, tích có bao nhiêu phần tử?
Theo dõi các kích thước bên ngoài.
Kết quả có kích thước $2\times4$, do đó có tám phần tử. Mỗi phần tử là tổng của ba tích.
8

:::exercise
Tìm một quy tắc đảo ngược $B$. Kiểm tra cả hai thứ tự trên một đầu vào tổng quát.
Điều gì triệt tiêu việc cộng $y$ trong khi giữ $y$ cố định?
Dùng $C(x,y)=(x-y,y)$. Cả $C(B(x,y))=(x+y-y,y)$ lẫn $B(C(x,y))=(x-y+y,y)$ đều trả về $(x,y)$. Vậy $C$ là nghịch đảo của $B$.

## Giải hệ phương trình bằng phép khử | elimination | Solving systems by elimination | Established

Bài này trình bày một phương pháp có hệ thống để giải hệ tuyến tính $Ax=b$: phép khử Gauss. Bài dựa trên cách nhìn theo cột của $Ax$ từ [Tổ hợp tuyến tính và không gian sinh](#lincomb) và phép kiểm tra tính độc lập bằng hệ thuần nhất từ [Độc lập tuyến tính](#independence). Phương pháp này cũng tính được hạng của một ma trận và một cơ sở của hạt nhân, là nội dung được nghiên cứu tiếp theo trong [Hạng và hạt nhân](#rank).

### Các phép biến đổi hàng

Một hệ gồm $m$ phương trình tuyến tính với $n$ ẩn được viết là $Ax=b$, với $A$ là ma trận $m\times n$ và $b\in\mathbb{R}^m$. Ta lưu nó dưới dạng **ma trận mở rộng** $[A\mid b]$: ma trận $m\times(n+1)$ có cột cuối là $b$.

:::definition Các phép biến đổi hàng sơ cấp
Ba **phép biến đổi hàng sơ cấp** trên một ma trận là: (1) đổi chỗ hai hàng; (2) nhân một hàng với một số khác không; (3) cộng một bội của một hàng vào một hàng khác.

Mỗi phép biến đổi có thể được hoàn tác bằng một phép biến đổi cùng loại. Phép đổi chỗ tự hoàn tác chính nó. Phép nhân với $c\neq0$ được hoàn tác bằng phép nhân với $1/c$. Phép cộng $t$ lần hàng $i$ vào hàng $j$ được hoàn tác bằng phép cộng $-t$ lần hàng $i$ vào hàng $j$. Mỗi phép biến đổi thay các phương trình bằng các hệ quả của các phương trình cũ, và bước hoàn tác khôi phục các phương trình cũ. Do đó:

:::theorem Các phép biến đổi hàng giữ nguyên tập nghiệm
Nếu $[A'\mid b']$ thu được từ $[A\mid b]$ bằng các phép biến đổi hàng sơ cấp thì $Ax=b$ và $A'x=b'$ có cùng tập nghiệm $x$.

### Dạng bậc thang, phần tử trụ và biến tự do

:::definition Dạng bậc thang theo hàng
Một ma trận ở **dạng bậc thang theo hàng** nếu (1) mọi hàng không đều nằm ở dưới cùng, và (2) phần tử khác không đầu tiên của mỗi hàng khác không nằm hẳn về bên phải phần tử khác không đầu tiên của hàng phía trên. Phần tử khác không đầu tiên đó được gọi là **phần tử trụ** (pivot). Một cột chứa phần tử trụ là một **cột trụ**. Ma trận ở **dạng bậc thang rút gọn theo hàng** nếu thêm vào đó mọi phần tử trụ đều bằng $1$ và là phần tử khác không duy nhất trong cột của nó.

Phép khử đạt tới dạng bậc thang theo hàng từng cột một. Trong cột bên trái nhất có một phần tử khác không ở các hàng còn lại, đổi chỗ để đưa một phần tử khác không lên hàng trên cùng còn lại. Dùng phép biến đổi (3) để làm mọi phần tử bên dưới nó bằng không. Sau đó bỏ qua hàng đó và lặp lại với các hàng phía dưới.

Khi $A$ ở dạng bậc thang, các ẩn chia thành hai loại. Ẩn $x_j$ là một **biến trụ** nếu cột $j$ là cột trụ, và là một **biến tự do** trong trường hợp ngược lại. Các biến tự do có thể nhận giá trị bất kỳ. Phép thế ngược, từ phương trình dưới cùng lên trên, sau đó xác định từng biến trụ.

### Một ví dụ 3×3 chi tiết với một hàng phụ thuộc

Giải

$$\begin{aligned}x_1+2x_2+x_3&=4\\2x_1+5x_2+3x_3&=11\\3x_1+7x_2+4x_3&=15.\end{aligned}$$

Ma trận mở rộng là

$$\left[\begin{array}{ccc|c}1&2&1&4\\2&5&3&11\\3&7&4&15\end{array}\right].$$

**Bước 1.** Phần tử trụ của cột 1 là phần tử $1$ ở hàng 1. Thay hàng 2 bằng hàng 2 trừ $2\times$ hàng 1: $(2-2,\;5-4,\;3-2\mid 11-8)=(0,1,1\mid3)$. Thay hàng 3 bằng hàng 3 trừ $3\times$ hàng 1: $(3-3,\;7-6,\;4-3\mid15-12)=(0,1,1\mid3)$.

**Bước 2.** Phần tử trụ của cột 2 là phần tử $1$ ở hàng 2. Thay hàng 3 bằng hàng 3 trừ hàng 2: $(0,0,0\mid0)$.

$$\left[\begin{array}{ccc|c}1&2&1&4\\0&1&1&3\\0&0&0&0\end{array}\right].$$

Đây là dạng bậc thang theo hàng. Hàng không xuất hiện vì phương trình thứ ba là tổng của hai phương trình đầu: $(1+2,\,2+5,\,1+3\mid4+11)=(3,7,4\mid15)$. Phương trình cuối trở thành $0=0$, mọi $x$ đều thỏa.

**Bước 3.** Để đạt dạng rút gọn, khử phần tử phía trên phần tử trụ thứ hai. Thay hàng 1 bằng hàng 1 trừ $2\times$ hàng 2: $(1,\;2-2,\;1-2\mid4-6)=(1,0,-1\mid-2)$.

$$\left[\begin{array}{ccc|c}1&0&-1&-2\\0&1&1&3\\0&0&0&0\end{array}\right].$$

**Bước 4.** Cột 1 và cột 2 là các cột trụ. Cột 3 không phải, nên $x_3$ là biến tự do. Viết $x_3=t$. Hàng 2 cho $x_2+x_3=3$, nên $x_2=3-t$. Hàng 1 cho $x_1-x_3=-2$, nên $x_1=-2+t$. Mọi nghiệm là

$$x=\begin{bmatrix}-2\\3\\0\end{bmatrix}+t\begin{bmatrix}1\\-1\\1\end{bmatrix},\quad t\in\mathbb{R}.$$

Kiểm tra với $t=0$: $-2+6+0=4$, $-4+15+0=11$, $-6+21+0=15$. Vectơ $(1,-1,1)$ thỏa hệ thuần nhất: $1-2+1=0$, $2-5+3=0$, $3-7+4=0$.

:::note Khi hệ vô nghiệm
Nếu phép khử tạo ra một hàng $(0,\dots,0\mid c)$ với $c\neq0$, hàng đó nói rằng $0=c$, và hệ vô nghiệm. Trong ví dụ, vế phải $b=(4,11,16)$ sẽ kết thúc với hàng $(0,0,0\mid1)$, vì $16\neq4+11$.

### Hạng và hạt nhân từ dạng bậc thang

Có hai thông tin có thể đọc được chỉ từ dạng bậc thang của $A$ (không cần $b$).

:::note Ký hiệu
**Hạng** của $A$, ký hiệu $\operatorname{rank}A$, là số chiều của không gian cột, tức không gian sinh bởi các cột của nó. Bài giảng tiếp theo, [Hạng và hạt nhân](#rank), nghiên cứu khái niệm này chi tiết hơn.

**Hạng là số phần tử trụ.** Các cột trụ của ma trận *ban đầu* $A$ độc lập tuyến tính, và mọi cột khác của $A$ là tổ hợp của chúng. Các phép biến đổi hàng không làm thay đổi những tổ hợp cột nào bằng không (theo định lý trên với $b=0$), và ở dạng bậc thang rút gọn điều này hiện rõ: mỗi cột không trụ là tổ hợp của các cột trụ, với các hệ số đọc từ các phần tử của nó. Vậy không gian cột của $A$ có một cơ sở gồm các cột trụ, và

$$\operatorname{rank}A=\text{number of pivots}.$$

Trong ví dụ, hạng là $2$. Cột 3 của dạng rút gọn là $(-1,1,0)=-1\cdot(1,0,0)+1\cdot(0,1,0)$, nên trong $A$ ta có $\text{col}_3=-\text{col}_1+\text{col}_2$: thật vậy $(1,3,4)=-(1,2,3)+(2,5,7)$.

**Một cơ sở của hạt nhân từ các biến tự do.** **Hạt nhân** (kernel) của $A$ là tập nghiệm của $Ax=0$. Với mỗi biến tự do, đặt nó bằng $1$, đặt các biến tự do khác bằng $0$, và giải ra các biến trụ. Các vectơ thu được tạo thành một cơ sở của hạt nhân. Trong ví dụ có một biến tự do, và $x_3=1$ cho $(1,-1,1)$. Vậy hạt nhân là đường thẳng sinh bởi $(1,-1,1)$, có số chiều $1=3-2$. Điều này khớp với phép đếm trong [Hạng và hạt nhân](#rank): số cột bằng số phần tử trụ cộng số biến tự do.

### Phép khử với số học chính xác

Số dấu phẩy động bị làm tròn, nên máy tính có thể nhầm một phần tử khác không rất nhỏ thành không hoặc ngược lại. Với các ví dụ nhỏ, phân số chính xác tránh được điều này. Đoạn mã dưới đây chỉ dùng thư viện chuẩn của Python.

```python
from fractions import Fraction

def rref(rows):
    """Return the reduced row echelon form and the pivot columns."""
    A = [[Fraction(x) for x in row] for row in rows]
    m, n = len(A), len(A[0])
    pivots = []
    r = 0  # chỉ số của hàng trụ tiếp theo
    for c in range(n):
        # tìm một hàng từ r trở xuống có phần tử khác không ở cột c
        p = next((i for i in range(r, m) if A[i][c] != 0), None)
        if p is None:
            continue  # không có phần tử trụ ở đây: cột c là tự do
        A[r], A[p] = A[p], A[r]          # đổi chỗ hai hàng
        piv = A[r][c]
        A[r] = [x / piv for x in A[r]]   # chuẩn hóa phần tử trụ thành 1
        for i in range(m):               # khử cột c ở các hàng khác
            if i != r and A[i][c] != 0:
                f = A[i][c]
                A[i] = [a - f * b for a, b in zip(A[i], A[r])]
        pivots.append(c)
        r += 1
        if r == m:
            break
    return A, pivots

R, piv = rref([[1, 2, 1], [2, 5, 3], [3, 7, 4]])
for row in R:
    print([str(x) for x in row])
print("pivot columns:", piv, "rank:", len(piv))
# ['1', '0', '-1']
# ['0', '1', '1']
# ['0', '0', '0']
# pivot columns: [0, 1] rank: 2
```

Python đếm cột từ $0$, nên các cột trụ $[0, 1]$ là cột 1 và cột 2 theo cách đánh số của bài giảng.

:::check
Một ma trận $3\times5$ có dạng bậc thang với các phần tử trụ ở cột 1, 2 và 4. Hệ $Ax=0$ có bao nhiêu biến tự do?
Các biến tự do ứng với các cột không trụ.
Có $5$ cột và $3$ phần tử trụ, nên cột 3 và cột 5 cho $5-3=2$ biến tự do.
2

:::exercise
Dùng phép khử để tìm hạng của $A=\begin{bmatrix}1&1&2\\1&2&3\\2&3&5\end{bmatrix}$ và một cơ sở của hạt nhân của nó.
Lấy hàng 2 trừ hàng 1 và hàng 3 trừ hai lần hàng 1, rồi so sánh các hàng mới.
Hàng 2 trừ hàng 1 cho $(0,1,1)$. Hàng 3 trừ $2\times$ hàng 1 cho $(0,1,1)$. Hàng 3 trừ hàng 2 cho $(0,0,0)$. Hàng 1 trừ hàng 2 cho $(1,0,1)$. Dạng rút gọn có các hàng $(1,0,1)$, $(0,1,1)$, $(0,0,0)$, với phần tử trụ ở cột 1 và cột 2, nên hạng là $2$. Đặt biến tự do $x_3=1$: $x_2=-1$, $x_1=-1$. Hạt nhân được sinh bởi $(-1,-1,1)$; kiểm tra: $-1-1+2=0$, $-1-2+3=0$, $-2-3+5=0$.

:::exercise
Giải $x_1+x_2=3$, $x_1-x_2=1$, $2x_1+x_2=5$ bằng phép khử, hoặc chứng tỏ hệ vô nghiệm.
Khử $x_1$ khỏi phương trình thứ hai và thứ ba bằng phương trình thứ nhất.
Hàng 2 trừ hàng 1 cho $(0,-2\mid-2)$, nên $x_2=1$. Hàng 3 trừ $2\times$ hàng 1 cho $(0,-1\mid-1)$; trừ nó cho một nửa hàng 2 mới ta được $(0,0\mid0)$. Không có hàng mâu thuẫn, nên hệ có nghiệm: $x_2=1$ và $x_1=3-1=2$. Kiểm tra: $2+1=3$, $2-1=1$, $4+1=5$. Nghiệm $(2,1)$ là duy nhất vì cả hai cột đều là cột trụ.

### Tóm tắt

- Các phép biến đổi hàng sơ cấp khả nghịch, nên chúng không làm thay đổi tập nghiệm của $Ax=b$.
- Phép khử đưa một ma trận về dạng bậc thang theo hàng; các cột trụ cho các biến trụ, các cột còn lại cho các biến tự do.
- Một hàng $(0,\dots,0\mid c)$ với $c\neq0$ nghĩa là hệ vô nghiệm; ngược lại, các biến tự do tham số hóa mọi nghiệm.
- Hạng của $A$ bằng số phần tử trụ, và các cột trụ của $A$ tạo thành một cơ sở của không gian cột của nó.
- Đặt một biến tự do bằng $1$ và các biến tự do khác bằng $0$ cho ta một cơ sở của hạt nhân.

Bài tiếp theo, về hạng và hạt nhân, dùng số phần tử trụ và cơ sở hạt nhân tính được ở đây để chứng minh định lý hạng–số chiều hạt nhân.

## Hạng và hạt nhân | rank | Rank and kernel | Established

Bài này định nghĩa ảnh, hạng và hạt nhân của một ma trận và chứng minh rằng số chiều của chúng liên hệ với nhau.

:::definition Ảnh, hạng, hạt nhân
Với một ánh xạ tuyến tính $T:V\to W$, **ảnh** là $\{T(v):v\in V\}$ và **hạt nhân** là $\{v:T(v)=0\}$. **Hạng** của $T$ là số chiều của ảnh. Với một ma trận, ảnh là không gian cột.

:::note Ký hiệu
- $T:V\to W$: $T$ là một hàm nhận đầu vào từ $V$ và cho đầu ra trong $W$.
- $\operatorname{im}T$ và $\ker T$: ảnh và hạt nhân của $T$. Vậy $\operatorname{rank}T=\dim\operatorname{im}T$.

### Ép dẹt một mặt phẳng

$$A_t=\begin{bmatrix}2&1\\0&t\end{bmatrix},\quad A_t(x,y)=(2x+y,ty).$$

Thử $t=1$, rồi $t=0$. Các cạnh màu xanh lam và màu cam là hai cột. Không gian sinh của chúng là ảnh. Số chiều của ảnh là **hạng**. Giá trị diện tích hiển thị sẽ có ý nghĩa trong bài tiếp theo.

```lab
rank
```

Khi $t$ khác không, một đầu ra thứ hai mong muốn xác định $y$, rồi đầu ra thứ nhất xác định $x$. Ảnh là cả mặt phẳng và hạt nhân chỉ chứa vectơ không. Tại $t=0$, mọi đầu ra đều có tọa độ thứ hai bằng không. Phương trình $2x+y=0$ để $x$ tự do. Hạt nhân là đường thẳng sinh bởi $(1,-2)$.

### Vì sao số chiều cộng lại khớp

Với một ánh xạ tuyến tính $T$ có miền xác định hữu hạn chiều $V$, định lý hạng–số chiều hạt nhân (rank–nullity) phát biểu

$$\dim V=\dim\ker T+\dim\operatorname{im} T.$$

Bắt đầu với một cơ sở của hạt nhân và bổ sung nó thành một cơ sở của miền xác định bằng cách thêm các vectơ độc lập cho đến khi chúng sinh ra toàn bộ. Ảnh của các vectơ được thêm vào sinh ra ảnh vì mọi vectơ ban đầu trong hạt nhân đều biến mất. Chúng cũng độc lập. Nếu một tổ hợp của các vectơ được thêm vào có ảnh bằng không, tổ hợp đó nằm trong hạt nhân và có thể biểu diễn qua cơ sở của hạt nhân. Tính duy nhất của tọa độ buộc mọi hệ số của các vectơ được thêm vào đều bằng không. Đếm hai nhóm vectơ.

### Thông tin bị mất

Hai đầu vào cho cùng một đầu ra khi và chỉ khi hiệu của chúng nằm trong hạt nhân. Tại $t=0$, các đầu vào $(1,0)$ và $(0,2)$ đều cho $(2,0)$. Hãy trừ chúng và kiểm tra công thức của hạt nhân.

:::check
Một ma trận có năm cột có hạng ba. Số chiều của hạt nhân của nó là bao nhiêu?
Số cột đếm số tọa độ đầu vào.
Định lý hạng–số chiều hạt nhân cho $5-3=2$.
2

:::exercise
Tại $t=0$, tìm mọi đầu vào cho ra $(6,0)$. Biểu diễn câu trả lời bằng một nghiệm riêng và một phương của hạt nhân.
Bắt đầu với $(3,0)$ và hỏi những thay đổi nào không có tác dụng.
Mọi đầu vào là $(3,0)+s(1,-2)$ với $s$ thực. Thay vào ta được $2(3+s)-2s=6$, và mọi nghiệm đều có $s=x-3$.

## Định thức và định thức con | minors | Determinants and minors | Established

Làm sao ta có thể xác nhận rằng một số cột là độc lập mà không cần mô tả toàn bộ không gian sinh của chúng? Một ma trận con vuông có thể đóng vai trò chứng cứ.

### Đo diện tích có dấu

Lấy hai cột $(a,c)$ và $(b,d)$. Định thức là diện tích có dấu của hình bình hành do chúng tạo ra.

$$\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc.$$

Một cách để nhớ là quay mũi tên thứ nhất một góc vuông thành $(-c,a)$ rồi lấy tích vô hướng với mũi tên thứ hai. Điều này đo độ dài đáy nhân với chiều cao vuông góc có dấu. Các cột song song cho kết quả bằng không. Với phòng thí nghiệm trước ta được $2t$, đổi dấu khi mũi tên thứ hai đi qua trục.

:::definition Định thức của ma trận lớn hơn
Đặt $\det[a]=a$ với ma trận $1\times1$. Với ma trận $A$ cỡ $n\times n$, $n\ge2$, khai triển theo hàng thứ nhất:
$$\det A=\sum_{j=1}^{n}(-1)^{1+j}a_{1j}\det A_{1j}.$$
Ở đây $A_{1j}$ là $A$ sau khi bỏ hàng $1$ và cột $j$, và các dấu xen kẽ $+,-,+,\dots$ Với $n=2$, ta lại được $ad-bc$. Với $n=3$,
$$\det\begin{bmatrix}2&0&1\\1&3&0\\0&1&1\end{bmatrix}=2(3\cdot1-0\cdot1)-0(1\cdot1-0\cdot0)+1(1\cdot1-3\cdot0)=7.$$

### Chọn một cửa sổ vuông

Một **định thức con** (minor) là định thức thu được sau khi chọn số hàng và số cột bằng nhau. Các chỉ số được chọn không cần liên tiếp.

$$M=\begin{bmatrix}1&2&0\\2&4&1\end{bmatrix}.$$

Hai cột đầu cho định thức bằng không. Cột một và cột ba cho định thức bằng một. Hai cột đó độc lập ngay cả sau khi hạn chế lên các hàng đã chọn, nên chúng phải độc lập trước khi hạn chế. Hai hàng giới hạn hạng tối đa là hai. Do đó hạng đúng bằng hai.

### Vì sao chứng cứ luôn tồn tại

Với hạng $s$, chọn $s$ cột độc lập. Ma trận thu được có $s$ cột và không có vectơ hạt nhân khác không. Các hàng của nó phải sinh ra toàn bộ không gian tọa độ có số chiều $s$. Nếu không, một vectơ khác không vuông góc với mọi hàng sẽ thuộc hạt nhân. Chọn $s$ hàng độc lập. Ma trận vuông này khả nghịch và định thức của nó khác không.

Ta cũng sẽ dùng **tính đa tuyến tính**. Khi giữ cố định mọi cột khác, định thức tuyến tính theo một cột. Tách mỗi cột thành hai lựa chọn tạo ra $2^s$ số hạng. Mọi số hạng có các cột phụ thuộc đều bằng không. [Bài tiếp theo](#determinants) chứng minh các quy tắc này cho định thức mọi cỡ.

:::check
Định thức dùng cột hai và cột ba của $M$ theo thứ tự đó là bao nhiêu?
Phần tử góc dưới bên phải bằng một.
Kết quả là $2\cdot1-0\cdot4=2$.
2

:::exercise
Vì sao cộng một bội của cột một vào cột hai không làm thay đổi định thức?
Khai triển theo cột thứ hai mới.
Số hạng thứ nhất là định thức cũ. Số hạng còn lại, sau khi đưa vô hướng ra ngoài, có hai bản sao của cột thứ nhất. Định thức của nó bằng không do tính phụ thuộc.

## Định thức cỡ bất kỳ | determinants | Determinants of any size | Established

[Bài trước](#minors) định nghĩa định thức của ma trận $n\times n$ bằng cách khai triển theo hàng thứ nhất. Định nghĩa đó tính chậm và che khuất những tính chất mà các chứng minh cần. Bài này đổi khai triển thành một tổng trên các hoán vị, suy ra các quy tắc cho cột và chứng minh công thức định thức của tích. Bài kết thúc với phép tính làm nền cho [chứng minh hai vị trí](#lower) ở chặng 10.

### Từ khai triển đến hoán vị

:::note Ký hiệu
- Một **hoán vị** (permutation) $\sigma$ của $\{1,\dots,n\}$ là một cách sắp xếp lại, viết thành dãy $\sigma(1)\,\sigma(2)\cdots\sigma(n)$.
- Một **nghịch thế** (inversion) là một cặp chỗ $i<k$ với $\sigma(i)>\sigma(k)$: số lớn hơn đứng trước số nhỏ hơn.
- **Dấu** $\operatorname{sgn}(\sigma)$ là $1$ nếu số nghịch thế chẵn và $-1$ nếu số nghịch thế lẻ.
- $n!=1\cdot2\cdots n$ là số hoán vị của $\{1,\dots,n\}$.

Dãy $312$ có các nghịch thế $(3,1)$ và $(3,2)$, nên dấu của nó là $1$. Dãy $321$ có ba nghịch thế, nên dấu của nó là $-1$.

:::theorem Công thức hoán vị
Với mọi ma trận $A$ cỡ $n\times n$,
$$\det A=\sum_{\sigma}\operatorname{sgn}(\sigma)\,a_{1\sigma(1)}a_{2\sigma(2)}\cdots a_{n\sigma(n)}.$$
Tổng chạy trên mọi hoán vị $\sigma$ của $\{1,\dots,n\}$.

:::proof
Với $n=1$ cả hai vế bằng $a_{11}$. Giả sử công thức đúng với cỡ $n-1$. Khai triển theo hàng thứ nhất lấy $(-1)^{1+j}a_{1j}$ nhân với $\det A_{1j}$, và theo giả thiết $\det A_{1j}$ là một tổng trên các cách sắp xếp những cột còn lại. Ghép lại, ta được mọi dãy bắt đầu bằng $j$. Việc bắt đầu bằng $j$ thêm đúng $j-1$ nghịch thế, mỗi số nhỏ hơn cho một nghịch thế vì chúng đều đứng sau. Vậy dấu đổi theo $(-1)^{j-1}=(-1)^{1+j}$, đúng như khai triển.

Nói bằng lời: chọn một phần tử ở mỗi hàng sao cho không cột nào được dùng hai lần, nhân chúng lại, gắn dấu, rồi cộng trên mọi cách chọn. Với $n=3$ có sáu số hạng:

$$\det A=a_{11}a_{22}a_{33}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}.$$

Một hệ quả thấy được ngay. Nếu mọi phần tử là số nguyên thì định thức là số nguyên, vì nó được tạo từ các phần tử chỉ bằng phép nhân, cộng và trừ.

### Các quy tắc cho cột

:::theorem Quy tắc cho cột
1. Định thức tuyến tính theo từng cột khi các cột khác được giữ cố định.
2. Đổi chỗ hai cột làm đổi dấu định thức.
3. Nếu hai cột bằng nhau thì định thức bằng $0$. Tổng quát hơn, định thức bằng $0$ khi các cột phụ thuộc tuyến tính.
4. $\det A^T=\det A$, nên các quy tắc trên cũng đúng cho hàng.

:::proof
*Quy tắc 1.* Mỗi số hạng của công thức hoán vị chứa đúng một phần tử của cột đang xét.
*Quy tắc 2.* Đổi chỗ hai số đứng cạnh nhau trong một dãy làm số nghịch thế thay đổi đúng một đơn vị. Đổi chỗ hai số có $m$ số ở giữa cần $2m+1$ lần đổi chỗ cạnh nhau, một số lẻ. Vậy đổi chỗ các số $j$ và $k$ trong mọi dãy làm đảo mọi dấu.
*Quy tắc 3.* Khi hai cột bằng nhau, đổi chỗ chúng không thay đổi gì, nhưng lại đảo dấu. Vậy $\det A=-\det A$, suy ra $\det A=0$. Nếu các cột phụ thuộc, một cột là tổ hợp của các cột còn lại. Tách định thức theo tính tuyến tính ở cột đó: mỗi số hạng thu được có hai cột bằng nhau.
*Quy tắc 4.* Đọc một số hạng của $\det A^T$ theo cột thay vì theo hàng sẽ thay $\sigma$ bằng hoán vị ngược. Một cặp chỗ là nghịch thế của $\sigma$ đúng khi cặp giá trị tương ứng là nghịch thế của hoán vị ngược, nên các dấu trùng nhau.

### Tính bằng phép khử

Công thức hoán vị có $n!$ số hạng, với $n=20$ là hơn $2\cdot10^{18}$. [Phép khử](#elimination) nhanh hơn nhiều, vì các quy tắc cho biết mỗi phép biến đổi hàng làm gì:

- cộng một bội của một hàng vào hàng khác không làm đổi định thức;
- đổi chỗ hai hàng làm đổi dấu;
- nhân một hàng với $c$ làm định thức nhân với $c$.

Một ma trận có toàn số không bên dưới đường chéo có định thức bằng tích các phần tử trên đường chéo, vì mọi cách chọn phần tử khác đều gặp một số không.

:::example Ba phép biến đổi hàng
Lấy hàng hai trừ hai lần hàng một, lấy hàng ba trừ hàng một, rồi lấy hàng ba trừ hai lần hàng hai:
$$\begin{bmatrix}2&1&1\\4&3&1\\2&3&5\end{bmatrix}\to\begin{bmatrix}2&1&1\\0&1&-1\\0&2&4\end{bmatrix}\to\begin{bmatrix}2&1&1\\0&1&-1\\0&0&6\end{bmatrix}.$$
Định thức bằng $2\cdot1\cdot6=12$. Khai triển theo hàng thứ nhất cho cùng kết quả: $2\cdot12-1\cdot18+1\cdot6=12$.

:::theorem Tiêu chuẩn khả nghịch
Với một ma trận $n\times n$, các điều sau tương đương: $\det A\ne0$, hạng của $A$ bằng $n$, và $A$ khả nghịch.

:::proof
Các phép biến đổi hàng chỉ nhân định thức với những thừa số khác không và không làm đổi hạng. Chúng đưa về một ma trận có toàn số không bên dưới đường chéo. Nếu có $n$ phần tử trụ thì các phần tử đường chéo khác không, định thức khác không và hạng bằng $n$. Nếu không, hàng cuối bằng không, nên định thức bằng $0$ và hạng nhỏ hơn $n$. Theo bài [hạng và hạt nhân](#rank), hạng bằng $n$ tương đương với khả nghịch.

### Định thức của tích

:::theorem Công thức định thức của tích
Với các ma trận $n\times n$, $\det(AB)=\det A\,\det B$.

:::proof
Gọi $a_1,\dots,a_n$ là các cột của $A$. Cột $j$ của $AB$ là $\sum_i b_{ij}a_i$. Khai triển $\det(AB)$ theo tính tuyến tính ở mọi cột. Các số hạng dùng một $a_i$ nào đó hai lần đều bằng không. Mỗi số hạng còn lại dùng các cột của $A$ theo một thứ tự $\sigma$, và đưa về thứ tự ban đầu đóng góp $\operatorname{sgn}(\sigma)$. Do đó
$$\det(AB)=\det A\,\sum_\sigma\operatorname{sgn}(\sigma)\,b_{\sigma(1)1}\cdots b_{\sigma(n)n}=\det A\,\det B^T=\det A\,\det B.$$

Với $B=A^{-1}$ ta được $\det(A^{-1})=1/\det A$. Giả sử một ma trận nguyên có ma trận nghịch đảo cũng gồm các số nguyên. Khi đó hai số nguyên có tích bằng $1$, nên $\det A=\pm1$. Điều này sẽ trở lại trong bài [môđun](#modules) và bài [ma trận trên $\mathbb{Z}_p$](#padicmatrix).

### Tách cột: phép tính đứng sau chặng 10

Giả sử mỗi cột của một ma trận $s\times s$ là một tổng, tức ma trận có dạng $U+V$. Tính tuyến tính theo từng cột tách $\det(U+V)$ thành $2^s$ định thức. Gắn cho mỗi định thức một từ cho biết ma trận nào cung cấp mỗi cột: với $s=3$, từ UUV lấy cột một và cột hai từ $U$, cột ba từ $V$.

:::theorem Ít cột độc lập buộc phải chia hết
Cho $U$ và $V$ là các ma trận nguyên $s\times s$, cho $\operatorname{rank}U\le R$ với $R\le s$, và giả sử mọi phần tử của $V$ chia hết cho $2^e$. Khi đó $\det(U+V)$ chia hết cho $2^{e(s-R)}$.

:::proof
Một từ có nhiều hơn $R$ chữ U chứa các cột phụ thuộc, nên định thức của nó bằng $0$ theo quy tắc 3. Mọi từ còn lại chứa ít nhất $s-R$ chữ V. Theo tính tuyến tính, ta rút được thừa số $2^e$ từ mỗi cột đó, và định thức còn lại là số nguyên. Tổng các bội của $2^{e(s-R)}$ vẫn là bội của nó.

:::example Hạng một cộng bốn lần ma trận đơn vị
Cho $U$ là ma trận $3\times3$ toàn số một, có hạng $1$, và cho $V=4I_3$. Định lý với $e=2$ dự đoán định thức chia hết cho $2^{2(3-1)}=16$. Tính trực tiếp,
$$\det\begin{bmatrix}5&1&1\\1&5&1\\1&1&5\end{bmatrix}=5\cdot24-1\cdot4+1\cdot(-4)=112=16\cdot7.$$

Cùng với quy tắc này, ta còn dùng thêm một quy tắc nữa. Nhân cả ma trận với $2^b$ là nhân mỗi cột trong $s$ cột với $2^b$, nên định thức được nhân với $2^{bs}$.

:::check
Một ma trận $4\times4$, ký hiệu $A$, có $\det A=3$. Tính $\det(2A)$.
Rút được một thừa số $2$ từ mỗi cột.
Có bốn cột, nên định thức bằng $2^4\cdot3=48$.
48

:::check
Khi tách $\det(U+V)$ với $s=4$ và $\operatorname{rank}U=1$, có nhiều nhất bao nhiêu từ trong $16$ từ có thể khác không?
Một từ khác không có nhiều nhất một chữ U.
Một từ không có chữ U, và bốn từ có đúng một chữ U. Tổng cộng là $1+4=5$.
5

:::exercise
Mọi phần tử của một ma trận nguyên $3\times3$ đều lẻ. Chứng minh định thức của nó chia hết cho $4$.
Lấy hai hàng còn lại trừ hàng thứ nhất.
Phép biến đổi này không làm đổi định thức. Hiệu của hai số lẻ là số chẵn, nên hàng hai và hàng ba giờ gồm các số chẵn. Rút được một thừa số $2$ từ mỗi hàng, và còn lại một định thức nguyên.

:::exercise
Cho $A$ là một ma trận nguyên với $\det A=6$. Với những số nguyên tố $p$ nào thì các cột của $A$ trở nên phụ thuộc modulo $p$?
Công thức hoán vị chỉ dùng tổng và tích, nên có thể rút gọn nó modulo $p$.
Modulo $p$, định thức bằng $6$ modulo $p$, và bằng không đúng khi $p=2$ hoặc $p=3$. Tiêu chuẩn khả nghịch đúng trên mọi [trường](#fields), kể cả các thặng dư modulo $p$. Vậy các cột phụ thuộc đúng khi xét modulo $2$ và modulo $3$.

### Tóm tắt

- Định thức là một tổng có dấu của các tích, mỗi tích lấy một phần tử ở mỗi hàng và mỗi cột. Các phần tử nguyên cho định thức nguyên.
- Định thức tuyến tính theo từng cột, đổi dấu khi hai cột đổi chỗ, và bằng không khi các cột phụ thuộc.
- Phép khử tính định thức nhanh, và $\det(AB)=\det A\,\det B$.
- Nếu $U$ có hạng nhiều nhất $R$ và $V$ chia hết cho $2^e$, thì $\det(U+V)$ chia hết cho $2^{e(s-R)}$.

Chặng 2 tách ma trận thành từng mảnh. Bài tiếp theo bắt đầu với những ma trận khác không đơn giản nhất, các ma trận hạng một.
