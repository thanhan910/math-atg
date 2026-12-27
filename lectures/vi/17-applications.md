# 17. Đọc các ứng dụng | Kiểm tra khẳng định về nhân ma trận, Schanuel, abc và BSD

## Số mũ nhân ma trận | omega | The matrix multiplication exponent | Guided synthesis

[Phép dựng tam giác](#triangle-rate) trích xuất đường chéo từ ba dây. Tính tích ma trận bằng tensor đơn dùng phép hạn chế theo chiều ngược lại. Nhầm hai chiều sẽ làm thay đổi bài toán.

:::note Ký hiệu
- $\inf S$, **cận dưới đúng** (infimum) của một tập số $S$, là số lớn nhất nhỏ hơn hoặc bằng mọi phần tử của $S$. Nó không nhất thiết thuộc $S$.
- $\mathrm{MM}_n$ là cách viết gọn của [tensor nhân ma trận](#mmtensor) cho các ma trận $n\times n$.

:::definition Số mũ trên một trường cố định
Gọi $C(n)$ là số phép toán số học ít nhất để nhân hai ma trận kích thước $n$ nhân $n$ trên trường đã chọn trong mô hình mạch số học. Đặt
$$\omega=\inf\{\alpha:C(n)=O(n^\alpha)\}.$$
Cận dưới đúng không đòi hỏi cận đạt được tại chính đầu mút. Chẳng hạn $n^2\log n$ bị chặn bởi một hằng số nhân $n^{2+\epsilon}$ với mỗi $\epsilon>0$ cố định.

### Hai chiều đối với $\mathrm{MM}_2$

Đặt $M=\mathrm{MM}_2$. Gom các chỉ số nhị phân cho $M^{\otimes k}\cong\mathrm{MM}_{2^k}$. [Bảy tích của Strassen](#strassen) cho $M\le D_7$. Đệ quy tốn $O(7^k)$ phép toán vì các phép cộng theo mức tạo thành cấp số nhân. Điều này chứng minh $\omega\le\log_2 7$.

Ngược lại, đường chéo trích xuất từ $M^{\otimes k}$ có cỡ tối đa $4^k$ theo một lát cắt. Phương pháp tam giác tiến tới cơ số này. [Đối ngẫu](#duality) đồng nhất hạng dưới tiệm cận với giá trị phổ nhỏ nhất. Khẳng định về giá trị lớn nhất cần lập luận riêng.

:::claim Một bản thảo riêng về độ phức tạp
[Bản thảo tháng 11](https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026) nêu $\omega=9/4$ trên mọi trường. Cận dưới cho mạch cần các lập luận vượt quá phép tính chỉ số chung trong mặt phẳng. Khóa học chưa kiểm chứng các lập luận đó.

### Đếm mọi phép toán của phép đệ quy

Các công thức của Strassen dùng $7$ phép nhân và $18$ phép cộng các khối. Đặt $n=2^k$. Ở mức trên cùng, các phép cộng tác động lên những khối cỡ $n/2$, nên tốn $18\cdot4^{k-1}$ phép cộng vô hướng. Tổng số $S(k)$ phép cộng vô hướng thỏa

$$S(k)=7S(k-1)+18\cdot4^{k-1},\qquad S(0)=0,\qquad S(k)=6\cdot7^k-6\cdot4^k.$$

Có thể kiểm tra công thức đóng bằng cách thế vào: $7(6\cdot7^{k-1}-6\cdot4^{k-1})+18\cdot4^{k-1}=6\cdot7^k-24\cdot4^{k-1}$. Tổng chi phí là $7^k+S(k)=7\cdot7^k-6\cdot4^k$.

| Cỡ $n=2^k$ | Số phép nhân, cách thông thường | Số phép nhân, Strassen |
|---|---|---|
| $2$ | $8$ | $7$ |
| $32$ | $32768$ | $16807$ |
| $1024$ | $1073741824$ | $282475249$ |

Các phép cộng làm thay đổi hằng số chứ không thay đổi số mũ. Vì thế số mũ chỉ phụ thuộc vào hạng của tensor.

### Đọc một khẳng định về $\omega$ như thế nào

- Cận **trên** $\omega\le\beta$ cần các phép dựng: chứng minh rằng các lũy thừa tensor của $\mathrm{MM}_2$ là hạn chế của những đường chéo nhỏ.
- Cận **dưới** $\omega\ge\beta$ là phát biểu về mọi mạch. Một phép dựng không bao giờ chứng minh được nó.
- Các cận hiển nhiên là $2\le\omega\le3$. Mọi thuật toán ít nhất phải đọc $n^2$ phần tử.
- Năm 2024, cận trên đã công bố là [$\omega<2.3714$](https://arxiv.org/abs/2404.16349), và sau đó có thêm những cải thiện nhỏ.

Vì vậy khẳng định $\omega=\frac{9}{4}$ chứa hai kết quả riêng. Nửa trên sẽ cải thiện cận đã công bố từ khoảng $2.371$ xuống $2.25$. Nửa dưới sẽ loại trừ $\omega=2$, điều mà nhiều nhà nghiên cứu từng cho là có thể. Người đọc cẩn thận kiểm tra hai nửa độc lập với nhau.

:::check
Sau ba mức đệ quy bảy tích, cần bao nhiêu phép nhân vô hướng?
Mỗi mức nhân số lượng với bảy.
$7^3=343$.
343

:::exercise
Riêng $D_{16}\le M^{\otimes 2}$ có cho thuật toán nhân bằng mười sáu tích không?
Xác định đầu vào của phép hạn chế.
Không. Ngay cả khi có phép hạn chế đã nêu, thuật toán vẫn cần $M^{\otimes 2}\le D_{16}$.

## Schanuel và một suy luận có điều kiện | schanuel | Schanuel and a conditional deduction | Guided synthesis

Cần gì để chứng minh $\pi+e$ siêu việt? Biết từng số hạng siêu việt vẫn để ngỏ khả năng triệt tiêu. Cặp $t,-t$ đã minh họa điều này.

:::definition Giả thuyết Schanuel
Nếu các số phức $z_1,\ldots,z_n$ độc lập tuyến tính trên $\mathbb Q$, bất đẳng thức được đề xuất là
$$\operatorname{trdeg}_{\mathbb Q}\mathbb Q(z_1,\ldots,z_n,e^{z_1},\ldots,e^{z_n})\ge n.$$
Ôn lại sự khác biệt giữa [độc lập đại số](#alg-independence) và [bậc siêu việt](#trdeg). Với các hàm đa thức, có thể đối chiếu với [phép thử Jacobi](#jacobian). Chứng minh ấy cũng giải thích vì sao việc tính giá trị hàm tại một điểm làm thay đổi bài toán.

### Thế $1$ và $i\pi$

:::proof Với giả thiết phỏng đoán đúng
Một quan hệ hữu tỉ $a+b i\pi=0$ buộc $a=b=0$ khi xét phần thực và phần ảo. Các giá trị hàm mũ là $e$ và $-1$. Giả thuyết do đó cho
$$\operatorname{trdeg}_{\mathbb Q}\mathbb Q(i\pi,e)\ge2.$$
Thêm $i$ là mở rộng đại số và trường thu được là $\mathbb Q(i,\pi,e)$. Bỏ phần tử sinh đại số không đổi bậc siêu việt. Do đó $\pi,e$ sẽ độc lập đại số.

Nếu $\pi+e$ đại số, sẽ có $P\in\mathbb Q[X]$ khác không sao cho $P(\pi+e)=0$. Khi ấy $P(X+Y)$ là quan hệ khác không vì đặt $Y=0$ thu lại $P(X)$. Điều này mâu thuẫn với kết luận có điều kiện.

:::claim Điều còn phải kiểm tra
[Bản thảo Schanuel](https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026) nêu một chứng minh dùng ước lượng chu kỳ. [Phép tính chu kỳ](#periods) cho biểu diễn tích phân. Ước lượng độc lập cần thiết là một dữ kiện riêng.

### Những phép thế khác

Mỗi hàng áp dụng giả thuyết cho một danh sách số. Cột thứ hai là giả thiết phải kiểm tra trước.

| Đầu vào | Vì sao độc lập tuyến tính trên $\mathbb Q$ | Hệ quả |
|---|---|---|
| $1$ | khác không | $e$ siêu việt, đã biết |
| $\ln2$ | khác không | $\ln2$ siêu việt, đã biết |
| $\ln2,\ln3$ | $2^a3^b=1$ chỉ khi $a=b=0$ | $\ln2,\ln3$ độc lập đại số, chưa nằm trong các định lý đã biết |
| $1,e$ | $e$ vô tỉ | $e,e^e$ độc lập đại số, chưa nằm trong các định lý đã biết |

Ở hàng thứ ba, các giá trị hàm mũ là $2$ và $3$, đều hữu tỉ. Toàn bộ bậc siêu việt $2$ phải đến từ hai logarit. Ở hàng thứ tư, trường được sinh bởi $1,e,e,e^e$, nên chỉ còn hai ứng viên siêu việt khác nhau.

Giả thiết ở hàng thứ ba dùng [tính duy nhất của phân tích thừa số](#primes). Quan hệ $a\ln2+b\ln3=0$ với các số nguyên $a,b$ cho $2^a3^b=1$, và điều này buộc cả hai số mũ bằng không.

### Các định lý đã chứng minh dừng ở đâu

:::theorem Lindemann và Weierstrass, trích dẫn
Nếu $z_1,\ldots,z_n$ là các số **đại số** độc lập tuyến tính trên $\mathbb Q$ thì $e^{z_1},\ldots,e^{z_n}$ độc lập đại số trên $\mathbb Q$.

Đây là bất đẳng thức Schanuel trong trường hợp đầu vào đại số. Cặp $1,i\pi$ nằm ngoài định lý vì $i\pi$ siêu việt. Chứng minh của các định lý như vậy theo khuôn mẫu của bài về [số Liouville](#liouville): một bên là số nguyên khác không, bên kia là một đại lượng giải tích rất nhỏ. Giả thuyết đòi hỏi cùng kết luận khi chính các đầu vào không mang thông tin đại số nào.

:::check
Trong ví dụ này có bao nhiêu giá trị hàm mũ hữu tỉ?
Dùng đồng nhất thức Euler và tính vô tỉ của $e$.
Chỉ $-1$ hữu tỉ.
1

:::exercise
Vì sao lập luận hai biến trên không áp dụng cho $z_1=i\pi,z_2=2i\pi$?
Kiểm tra giả thiết đầu vào trước.
Quan hệ hữu tỉ $2z_1-z_2=0$ ngăn việc dùng cận với $n=2$.

## Bất đẳng thức abc và các lượng từ | abc | The abc inequality and its quantifiers | Guided synthesis

Tổng $1+8=9$ chỉ dùng lũy thừa cao của hai số nguyên tố. Bài toán abc hỏi tổng như vậy có thể lớn đến đâu so với tích các ước nguyên tố phân biệt.

:::definition Tích các ước nguyên tố phân biệt và chất lượng
Với số nguyên dương $m$, đặt $\operatorname{rad}(m)=\prod_{p\mid m}p$, mỗi số nguyên tố chỉ tính một lần. Với $a,b$ nguyên dương nguyên tố cùng nhau và $a+b=c$, đặt
$$q(a,b,c)=\frac{\ln c}{\ln\operatorname{rad}(abc)}.$$
Ví dụ trên có tích các ước nguyên tố phân biệt bằng $6$ và chất lượng $\ln 9/\ln 6\approx1.226$.

### Vì sao một ví dụ không thể giải quyết khẳng định?

Giả thuyết abc yêu cầu với mọi $\epsilon>0$ tồn tại $K_\epsilon>0$ hữu hạn sao cho **mọi** bộ ba như trên thỏa

$$c\le K_\epsilon\operatorname{rad}(abc)^{1+\epsilon}.$$

Với $\epsilon=0.1$, bộ ba chỉ buộc $K_\epsilon\ge9/6^{1.1}$. Để bác bỏ khẳng định, cần các tỉ số không bị chặn với cùng một $\epsilon$ dương cố định.

:::proof Phát biểu hữu hạn tương đương
Giả sử dạng có hằng số đúng cho $\epsilon/2$. Một bộ ba thỏa $c>\operatorname{rad}(abc)^{1+\epsilon}$ khi đó có $\operatorname{rad}(abc)^{\epsilon/2}<K_{\epsilon/2}$. Vậy tích các ước nguyên tố phân biệt bị chặn, và dạng có hằng số cũng chặn $c$. Chỉ còn hữu hạn lựa chọn. Ngược lại, nếu mỗi $\epsilon$ chỉ có hữu hạn ngoại lệ, lấy giá trị lớn nhất giữa một và các tỉ số ngoại lệ làm hằng số.

:::claim Phạm vi nguồn
[Bản thảo abc](https://github.com/openai/math/tree/main/preprints/The-abc-conjecture-December-11-2026) nêu một cận trên tường minh. Phép chứng minh tương đương vừa rồi chưa cung cấp hằng số như vậy. So sánh [độ cao](#heights) với tích các ước nguyên tố bỏ qua số mũ.

### Một bảng nhỏ các bộ ba

| $a+b=c$ | $\operatorname{rad}(abc)$ | Chất lượng |
|---|---|---|
| $5+27=32$ | $30$ | $1.019$ |
| $1+48=49$ | $42$ | $1.041$ |
| $1+8=9$ | $6$ | $1.226$ |
| $1+80=81$ | $30$ | $1.292$ |
| $2+3^{10}\cdot109=23^5$ | $15042$ | $1.630$ |

Hầu hết các bộ ba có chất lượng dưới $1$. Với $4+5=9$, tích các ước nguyên tố phân biệt là $30$ và chất lượng khoảng $0.65$. Hàng cuối do Reyssat tìm ra và có chất lượng lớn nhất đã biết.

### Không thể thay số mũ $1+\epsilon$ bằng $1$

:::theorem
Không có hằng số $K$ nào thỏa $c\le K\operatorname{rad}(abc)$ với mọi bộ ba nguyên tố cùng nhau.

:::proof
Đặt $c=3^{2^k}$, $a=1$ và $b=c-1$ với $k\ge1$. Trước hết ta chứng minh $2^{k+2}$ chia hết $b$. Với $k=1$ ta có $b=8=2^3$. Bước từ $k$ đến $k+1$ dùng
$$3^{2^{k+1}}-1=\left(3^{2^k}-1\right)\left(3^{2^k}+1\right),$$
trong đó thừa số thứ hai chẵn và đóng góp thêm một số $2$.

Tích các ước nguyên tố phân biệt chỉ tính số nguyên tố $2$ một lần, nên $\operatorname{rad}(b)\le2\cdot\frac b{2^{k+2}}$. Kết hợp với số nguyên tố $3$ từ $c$, ta được
$$\operatorname{rad}(abc)\le3\cdot2\cdot\frac b{2^{k+2}}<\frac{3c}{2^{k+1}}.$$
Do đó $c>\frac{2^{k+1}}3\operatorname{rad}(abc)$, và hệ số này tăng không giới hạn.

Với $k=2$, đây là bộ ba $1+80=81$ trong bảng. Chứng minh chỉ bảo đảm $c/\operatorname{rad}(abc)$ vượt một bội của $\ln c$, nhỏ hơn nhiều so với mọi lũy thừa của $c$. Vì vậy họ này không mâu thuẫn với giả thuyết. Nó cho thấy cần một $\epsilon$ dương, dù nhỏ đến đâu.

:::check
Tính tích các ước nguyên tố phân biệt cho $5+27=32$.
Phân tích cả ba số.
$2\cdot3\cdot5=30$.
30

:::exercise
Vì sao bỏ điều kiện nguyên tố cùng nhau làm khẳng định sai?
Nhân cả hai vế của $1+1=2$ với $2^k$.
Tích các ước nguyên tố phân biệt luôn là $2$ trong khi $c=2^{k+1}$ tăng vô hạn. Không có hằng số cố định nào thỏa mãn.

## Định lý abc cho đa thức | abc-polynomials | The abc theorem for polynomials | Elementary proof

Với số nguyên, bất đẳng thức abc là một câu hỏi sâu. Với đa thức, cùng phát biểu ấy là một định lý có chứng minh dài một trang. So sánh hai trường hợp cho thấy chính xác công cụ nào còn thiếu với số nguyên.

### Dịch các khái niệm

| Số nguyên | Đa thức hệ số phức |
|---|---|
| Số nguyên tố $p$ | Thừa số $t-r$, mỗi nghiệm $r$ một thừa số |
| Độ lớn $\ln c$ | Bậc của $c$ |
| $\ln\operatorname{rad}(m)$ | Số nghiệm phân biệt |
| Ước chung | Nghiệm chung |

:::note Ký hiệu
$N_0(f)$ là số nghiệm phức **phân biệt** của một đa thức khác không $f$. Với $f=t^3(t-1)$, bậc bằng $4$ và $N_0(f)=2$. Đạo hàm của $f$ là $f'$.

:::theorem Mason và Stothers
Cho $a,b,c$ là các đa thức hệ số phức, $a+b=c$, không có nghiệm chung và không đồng thời là hằng số. Khi đó
$$\max(\deg a,\deg b,\deg c)\le N_0(abc)-1.$$

### Công cụ: đạo hàm

Nếu $f$ có một nghiệm bội $m$ thì $f'$ có nghiệm ấy với bội $m-1$. Vì vậy ước chung lớn nhất của $f$ và $f'$ có bậc $\deg f-N_0(f)$. Đạo hàm đo đúng phần mà tích các ước nguyên tố phân biệt bỏ qua.

:::proof
Xét $D=ab'-a'b$. Thế $b=c-a$ được $D=ac'-a'c$, và tương tự $D=cb'-c'b$. Vậy cả ba đa thức có vai trò như nhau.

Trước hết, $D\ne0$. Nếu $D=0$ thì $ab'=a'b$. Hai đa thức $a$ và $b$ không có nghiệm chung, vì nghiệm như vậy cũng là nghiệm của $c$. Vậy $a$ chia hết $a'$, đa thức có bậc nhỏ hơn, do đó $a'=0$. Tương tự $b'=0$. Khi đó $a,b,c$ đều là hằng số, trường hợp đã bị loại.

Đa thức $D$ chia hết cho các ước chung lớn nhất của $a,a'$, của $b,b'$ và của $c,c'$. Ba ước này không có nghiệm chung nên tích của chúng chia hết $D$:

$$\deg a+\deg b+\deg c-N_0(abc)\le\deg D\le\deg a+\deg b-1.$$

Từ đó $\deg c\le N_0(abc)-1$. Hai biểu thức còn lại của $D$ cho cùng cận đối với $\deg a$ và $\deg b$.

### Thử định lý

Đồng nhất thức $(1-t^2)^2+(2t)^2=(1+t^2)^2$ có bậc $4$. Các nghiệm phân biệt là $1,-1$ từ số hạng thứ nhất, $0$ từ số hạng thứ hai và $i,-i$ từ số hạng thứ ba. Tổng cộng $5$ nghiệm, và $4\le5-1$ đúng với dấu bằng. Trong định lý cho đa thức không có hằng số $K_\epsilon$ và cũng không có $\epsilon$.

### Số nguyên thiếu điều gì

Chứng minh dùng đạo hàm. Một số nguyên như $72=2^3\cdot3^2$ không có đạo hàm nào biến nó thành thứ chia hết cho $2^2\cdot3$ mà vẫn tôn trọng phép cộng. Riêng quy tắc đạo hàm của tích có thể mô phỏng cho số nguyên, nhưng khi đó quy tắc $(a+b)'=a'+b'$ không còn đúng, và chứng minh dùng nó ngay ở dòng đầu. [Giả thuyết abc](#abc) đòi hỏi cùng kết luận mà không có công cụ này.

:::check
Cho $a=t^3$, $b=1$ và $c=t^3+1$. Đa thức $abc$ có bao nhiêu nghiệm phân biệt?
Các nghiệm của $c$ là ba số khác nhau.
Có một nghiệm từ $a$, không có nghiệm từ $b$ và ba nghiệm từ $c$, tổng cộng $4$. Định lý nói $3\le4-1$, lại là dấu bằng.
4

:::exercise
Chứng minh $x^n+y^n=z^n$ không có nghiệm là các đa thức không có nghiệm chung, không đồng thời là hằng số, với $n\ge3$.
Áp dụng định lý cho $a=x^n$, $b=y^n$, $c=z^n$.
Gọi $d$ là bậc lớn nhất trong $x,y,z$. Khi đó bậc lớn nhất trong $a,b,c$ là $nd$. Số nghiệm phân biệt của $x^ny^nz^n$ không quá $3d$. Định lý cho $nd\le3d-1$, nên $n<3$.

:::exercise
Trên trường $\mathbb F_p$, bộ ba $t^p+1=(t+1)^p$ có vẻ mâu thuẫn với định lý. Bước nào của chứng minh hỏng?
Tính các đạo hàm.
Bậc là $p$ và chỉ có hai nghiệm phân biệt, $0$ và $-1$. Mọi đạo hàm triệt tiêu trong đặc số $p$, nên $D=0$ dù các đa thức không phải hằng số. Bước từ $a'=0$ đến "hằng số" cần đặc số không.

## BSD và hai khái niệm hạng | bsd | BSD and two meanings of rank | Guided synthesis

Với một [đường cong elliptic](#elliptic) trên $\mathbb Q$, một số nguyên đến từ nhóm và số thứ hai đến từ hàm. Đẳng thức giữa chúng thực sự nói điều gì?

:::note Ký hiệu
$A\otimes_{\mathbb Z}\mathbb Q$ là tích tensor trên $\mathbb Z$: các thừa số nguyên có thể chuyển qua dấu tensor, nên $mP\otimes x=P\otimes mx$. Nó biến nhóm abel $A$ thành một không gian vectơ trên $\mathbb Q$.

:::definition Hạng đại số
Theo [Mordell–Weil](#mordell), $E(\mathbb Q)\cong\mathbb Z^r\oplus T$ với $T$ hữu hạn. Số nguyên $r$ đếm số phần tử sinh độc lập có cấp vô hạn sau khi lấy thương theo phần xoắn. Tương đương, nó bằng $\dim_{\mathbb Q}(E(\mathbb Q)\otimes_{\mathbb Z}\mathbb Q)$. Lấy tích tensor loại bỏ phần xoắn vì $mP=0$ kéo theo $P\otimes1=mP\otimes(1/m)=0$.

### Từ số điểm đến $L(E,s)$

Tại số nguyên tố có phép rút gọn tốt, đặt $a_p=p+1-\#E(\mathbb F_p)$, tính cả điểm vô cùng. Nhân tử Euler tương ứng là

$$\left(1-a_pp^{-s}+p^{1-2s}\right)^{-1}.$$

Với $y^2=x^3-x$ modulo $5$, các vế phải tại $x=0,1,2,3,4$ là $0,0,1,4,0$. Chúng cho $1+1+2+2+1$ điểm afin. Cộng điểm vô cùng được tám nên $a_5=-2$. Các số nguyên tố khác có nhân tử riêng, với quy tắc thay đổi tại các số nguyên tố rút gọn xấu.

:::definition Hàm L
$L(E,s)$ là tích của các nhân tử Euler trên mọi số nguyên tố $p$, kể cả các nhân tử đã thay đổi tại các số nguyên tố xấu. Ở đây $s$ là một biến phức. Tích hội tụ khi phần thực của $s$ lớn hơn $3/2$, nên chỉ đến được $s=1$ bằng cách thác triển hàm này.

:::definition Hạng giải tích
Dùng thác triển giải tích của tích Euler gần $s=1$. Nếu $L(E,s)=c_m(s-1)^m+\cdots$ với hệ số đầu khác không $c_m$, hạng giải tích bằng $m$. Thế một vào danh sách hữu hạn nhân tử Euler không xác định được cấp triệt tiêu này.

:::claim Hạng và hệ số đầu
[Bản thảo tháng 12 về hạng](https://github.com/openai/math/tree/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026) khẳng định $r=m$ trên trường hữu tỉ. Công thức BSD mạnh hơn còn dự đoán giá trị $c_m$ qua các bất biến số học. Chỉ riêng đẳng thức hai hạng chưa cho giá trị số của hệ số ấy. Xem [mô tả của Viện Clay](https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/).

### Thêm số điểm của một đường cong

Với $y^2=x^3-x$, số điểm theo môđun các số nguyên tố nhỏ, tính cả điểm vô cùng, như sau.

| $p$ | $3$ | $5$ | $7$ | $11$ | $13$ | $17$ | $29$ |
|---|---|---|---|---|---|---|---|
| Số điểm | $4$ | $8$ | $8$ | $12$ | $8$ | $16$ | $40$ |
| $a_p$ | $0$ | $-2$ | $0$ | $0$ | $6$ | $2$ | $-10$ |

Với các số nguyên tố $3,7,11$, có số dư $3$ theo môđun $4$, bảng cho $a_p=0$. Điều này đúng với mọi số nguyên tố như vậy và phản ánh đối xứng phụ trội $(x,y)\mapsto(-x,iy)$ trong bài về [ánh xạ của xuyến](#torus-maps).

### Thí nghiệm đứng sau giả thuyết

Nếu một đường cong có nhiều điểm hữu tỉ, chúng cũng nên tạo ra nhiều điểm hơn theo môđun các số nguyên tố. Birch và Swinnerton-Dyer nhân các tỉ số $\frac{N_p}p$, trong đó $N_p$ là số điểm theo môđun $p$ kể cả điểm vô cùng. Dưới đây là cùng phép tính ấy cho hai đường cong.

| Tích trên các số nguyên tố đến | $y^2=x^3-x$ | $y^2=x^3-25x$ |
|---|---|---|
| $10$ | $3.66$ | $2.74$ |
| $100$ | $2.47$ | $10.93$ |
| $1000$ | $3.36$ | $15.07$ |

Đường cong thứ nhất có hạng $0$. Các điểm hữu tỉ duy nhất của nó là ba điểm có $y=0$ và điểm vô cùng. Với đường cong thứ hai, đẳng thức $-64+100=36$ cho thấy $P=(-4,6)$ nằm trên đường cong. Làm sao biết cấp của điểm này?

:::proof Cấp vô hạn
Với $y^2=x^3+ax+b$, áp dụng [tiêu chuẩn Nagell–Lutz](#mordell) với $D=-4a^3-27b^2$. Ở đây $a=-25$, $b=0$ nên $D=62500$. Điểm xoắn hữu tỉ có tung độ khác không phải thỏa $y\mid D$. Nhưng $6\nmid62500$. Vậy $P$ có cấp vô hạn và hạng ít nhất bằng một.

Cận trên tương ứng cần một lập luận riêng. [Ví dụ của Silverberg, trang 22](https://cacr.uwaterloo.ca/conferences/2001/ecc/silverberg.pdf#page=22) cho biết phương pháp hạ bậc cho một hệ sinh gồm $P$ và các điểm cấp hai. Do đó hạng bằng $1$. Trong bảng, tích thứ nhất dao động còn tích thứ hai tăng. Giả thuyết ban đầu dự đoán tích tăng như một hằng số nhân với $(\ln X)^r$ khi xét các số nguyên tố đến $X$.

```python
def points(A, p):                      # y^2 = x^3 + A x modulo p
    roots = [0]*p
    for y in range(p):
        roots[y*y % p] += 1
    return 1 + sum(roots[(x**3 + A*x) % p] for x in range(p))

product = 1
for p in range(2, 101):
    if all(p % d for d in range(2, p)):
        product *= points(-25, p) / p
print(round(product, 2))               # 10.93
```

Sự tăng trưởng này chậm và không đều, nên một bảng số chỉ là gợi ý chứ không phải chứng minh. Định nghĩa qua $L(E,s)$ thay tích không ổn định ấy bằng cấp triệt tiêu tại $s=1$. Tại các số nguyên tố rút gọn xấu, bảng dùng số nghiệm thông thường của phương trình, điều này chỉ làm thay đổi hằng số.

:::check
Nếu $L(E,1)=L'(E,1)=0$ nhưng $L''(E,1)\ne0$ thì hạng giải tích là bao nhiêu?
Tìm số hạng Taylor đầu khác không.
Số hạng đầu khác không có bậc $2$.
2

:::exercise
Giả sử một điểm hữu tỉ có cấp vô hạn và hạng giải tích bằng một. Không giả sử BSD, điểm đó chứng minh được điều gì?
Phân biệt cận dưới và cận trên.
Điểm đó chứng minh $r\ge1$. Để chứng minh $r=1$ vẫn cần cận trên, chẳng hạn từ phép giáng. Khi kiểm tra bản thảo, ghi riêng nơi chứng minh từng bất đẳng thức và định lý đã dùng.
