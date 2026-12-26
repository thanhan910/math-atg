# 9. Hình học số học | Trường số, chỗ và độ cao, rồi đường conic, đa tạp và đường cong elliptic

## Phương trình đa thức trên các hệ số khác nhau | equations | Polynomial equations over different number systems | Established

Bài giảng này mở đầu giai đoạn hình học số học. Ta lấy một phương trình đa thức và tìm nghiệm của nó trong nhiều hệ số: số nguyên, số hữu tỉ, số thực, số phức, các thặng dư modulo một số nguyên tố, và các số $p$-adic từ [giai đoạn trước](#padics). Các câu trả lời khác nhau, và việc so sánh chúng là công cụ đầu tiên của hình học số học.

### Tập nghiệm phụ thuộc vào hệ số

:::note Ký hiệu
- $K^n$ là tập các danh sách gồm $n$ phần tử của $K$.
- $\mathbb{Z}/m$ là cách viết gọn của $\mathbb{Z}/m\mathbb{Z}$, các thặng dư modulo $m$.
- $A\subset B$ nói rằng mọi phần tử của $A$ cũng thuộc $B$.

:::definition Tập nghiệm
Cho $f_1,\dots,f_k$ là các đa thức theo $x_1,\dots,x_n$ với hệ số hữu tỉ. Với một hệ số $K$ chứa $\mathbb{Q}$ (chẳng hạn $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$ hoặc $\mathbb{Q}_p$), **tập nghiệm trên $K$** là $X(K)=\{(a_1,\dots,a_n)\in K^n : f_1(a)=\dots=f_k(a)=0\}$. Khi các hệ số là số nguyên, cùng định nghĩa này có nghĩa trên $\mathbb{Z}$, trên $\mathbb{Z}_p$ và trên các thặng dư $\mathbb{Z}/m$.

Nói một cách không chính thức, một **đa tạp affine** (affine variety) là một tập nghiệm như vậy, được xem như một đối tượng hình học duy nhất có thể được xét trong nhiều hệ số. Ký hiệu $X(\mathbb{Q})$ chỉ các **điểm hữu tỉ** (rational points) của $X$, và $X(\mathbb{R})$ chỉ các điểm thực của nó.

:::note Điều mà chữ "không chính thức" che giấu
Các định nghĩa đa tạp trong sách giáo khoa thêm các điều kiện (chẳng hạn tính bất khả quy) và xem $X$ là một đối tượng tự thân, không chỉ là một tập hợp. Khóa học này chỉ cần các tập nghiệm $X(K)$.

Các bao hàm $\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}\subset\mathbb{C}$ và $\mathbb{Z}\subset\mathbb{Z}_p\subset\mathbb{Q}_p$ cho các bao hàm giữa các tập nghiệm. Một nghiệm hữu tỉ cũng là một nghiệm thực và một nghiệm $p$-adic. Đọc theo chiều ngược lại, điều này cho một phép thử: nếu không có nghiệm thực, hoặc không có nghiệm $p$-adic với một số nguyên tố $p$ nào đó, thì không có nghiệm hữu tỉ.

### Ví dụ chi tiết: $x^2=2$

Trên $\mathbb{R}$ có hai nghiệm, $\pm\sqrt2$. Trên $\mathbb{C}$ cũng chỉ có đúng hai nghiệm đó.

Trên $\mathbb{Q}$ không có nghiệm nào. Giả sử $x=a/b$ với $a,b$ nguyên và $b\neq0$. Khi đó $a^2=2b^2$. So sánh [định giá 2-adic](#valuation) của hai vế:

$$v_2(a^2)=2v_2(a),\qquad v_2(2b^2)=1+2v_2(b).$$

Vế trái chẵn còn vế phải lẻ, nên chúng không thể bằng nhau. Do đó $X(\mathbb{Q})$ rỗng với $X:\ x^2=2$.

Modulo 7 có hai nghiệm. Các bình phương modulo 7 là

$$0^2=0,\ 1^2=1,\ 2^2=4,\ 3^2=9\equiv2,\ 4^2=16\equiv2,\ 5^2=25\equiv4,\ 6^2=36\equiv1.$$

Vậy $x\equiv3$ và $x\equiv4\pmod 7$.

Mỗi nghiệm này nâng lên thành một nghiệm trong $\mathbb{Z}_7$ theo [bổ đề Hensel](#hensel): đạo hàm $2x$ bằng $6\not\equiv0$ tại $x=3$. Ta có thể thực hiện bước nâng đầu tiên bằng tay. Viết $x=3+7t$. Khi đó

$$x^2-2=9+42t+49t^2-2\equiv7+42t\pmod{49}.$$

Ta cần $7+42t\equiv0\pmod{49}$. Chia cho 7: $1+6t\equiv0\pmod 7$, nên $6t\equiv6$ và $t\equiv1$. Như vậy $x\equiv10\pmod{49}$. Kiểm tra: $10^2-2=98=2\cdot49$. Lặp lại bước này cho $x\equiv108\pmod{343}$, và quả thật $108^2-2=11662=34\cdot343$. Các thặng dư tương thích $3,10,108,\dots$ này xác định một phần tử của $\mathbb{Z}_7$ có bình phương bằng 2. Nghiệm còn lại bắt đầu bằng $4,39,235,\dots$.

Modulo 3 không có nghiệm, vì các bình phương modulo 3 chỉ là 0 và 1. Do đó $x^2=2$ không có nghiệm trong $\mathbb{Z}_3$. Nó cũng không có nghiệm trong $\mathbb{Q}_3$: một nghiệm sẽ thỏa $2v_3(x)=v_3(2)=0$, nên $x\in\mathbb{Z}_3$.

| Hệ số | Nghiệm của $x^2=2$ |
|---|---|
| $\mathbb{Z}$, $\mathbb{Q}$ | không có |
| $\mathbb{R}$, $\mathbb{C}$ | $\pm\sqrt2$ |
| $\mathbb{Z}/7$ | $3,4$ |
| $\mathbb{Z}_7$, $\mathbb{Q}_7$ | hai nghiệm, bắt đầu bằng $3,10,108$ và $4,39,235$ |
| $\mathbb{Z}/3$, $\mathbb{Z}_3$, $\mathbb{Q}_3$ | không có |

### Ví dụ chi tiết: $x^2+y^2=3$ không có điểm hữu tỉ

Các nghiệm thực tạo thành một đường tròn bán kính $\sqrt3$, chẳng hạn $(\sqrt3,0)$. Ta chứng minh rằng $X(\mathbb{Q})$ rỗng.

:::theorem Không có điểm hữu tỉ
Không tồn tại các số hữu tỉ $x,y$ với $x^2+y^2=3$.

:::proof Rút gọn modulo 3
Giả sử $x,y$ là các nghiệm hữu tỉ. Viết chúng với một mẫu số dương chung: $x=a/c$, $y=b/c$ với $a,b$ nguyên và $c\ge1$. Chia $a,b,c$ cho ước chung lớn nhất của chúng, để $\gcd(a,b,c)=1$. Nhân phương trình với $c^2$ ta được
$a^2+b^2=3c^2$.
Vế phải chia hết cho 3. Các bình phương modulo 3 là 0 (với bội của 3) và 1 (trường hợp còn lại). Tổng của hai số trong đó bằng $0$ chỉ khi là $0+0$; các tổng khác là $1$ và $2$. Do đó $3\mid a$ và $3\mid b$. Khi đó $9\mid a^2+b^2=3c^2$, nên $3\mid c^2$, và vì 3 là số nguyên tố, $3\mid c$. Bây giờ 3 chia hết $a$, $b$ và $c$, mâu thuẫn với $\gcd(a,b,c)=1$.

Chứng minh chỉ dùng các thặng dư modulo 3. Trong [bài giảng địa phương–toàn cục](#localglobal) ta sẽ thấy rằng thực ra nó chứng minh một điều mạnh hơn: không có nghiệm trong $\mathbb{Q}_3$. Nghiệm hữu tỉ không thể có vì nghiệm 3-adic không thể có.

Bài tập đầu tiên đưa ra một chứng minh thứ hai dùng các thặng dư modulo 4.

### Vì sao so sánh các hệ số?

Mỗi hệ số cho một phần thông tin:

- $\mathbb{R}$ phát hiện các vật cản về dấu và độ lớn. Chẳng hạn $x^2+y^2=-1$ không có nghiệm thực, do đó không có nghiệm hữu tỉ.
- $\mathbb{Z}/p$ và $\mathbb{Z}_p$ phát hiện các vật cản về tính chia hết, như trong cả hai ví dụ trên.
- $\mathbb{Q}$ là hệ số ta quan tâm, và cũng là hệ khó quyết định trực tiếp nhất.

Ở phần sau của khóa học, cùng mô thức này sẽ trở lại. Trong [chứng minh hai vị trí](#lower), một số nguyên được kiểm soát tại số nguyên tố 2 (nó chia hết cho một lũy thừa của 2) và tại chỗ thực (nó bị chặn bởi một chuẩn). Mâu thuẫn đến từ việc so sánh hai điều đó.

:::check
Thặng dư nào modulo 49, khác 10, có bình phương đồng dư với 2?
Dùng tính đối xứng $x\mapsto-x$.
Vì $(-10)^2=100$, thặng dư $49-10=39$ thỏa mãn: $39^2-2=1519=31\cdot49$.
39

:::exercise
Hãy đưa ra một chứng minh thứ hai rằng $x^2+y^2=3$ không có nghiệm hữu tỉ, dùng các thặng dư modulo 4.
Bắt đầu từ $a^2+b^2=3c^2$ với $\gcd(a,b,c)=1$ và liệt kê các bình phương modulo 4.
Các bình phương modulo 4 là 0 (số chẵn) và 1 (số lẻ), nên $a^2+b^2\bmod 4$ bằng 0, 1 hoặc 2. Nếu $c$ lẻ thì $3c^2\equiv3\pmod 4$, điều không thể xảy ra. Nếu $c$ chẵn thì $3c^2\equiv0\pmod4$, buộc $a^2+b^2\equiv0$, nên $a$ và $b$ đều chẵn. Khi đó 2 chia hết $a$, $b$ và $c$, mâu thuẫn với $\gcd(a,b,c)=1$.

:::exercise
Tìm tất cả nghiệm của $x^2=-1$ trong $\mathbb{R}$, $\mathbb{C}$, $\mathbb{Z}/5$ và $\mathbb{Z}/3$. Bạn kết luận gì về $\mathbb{Q}_5$ và $\mathbb{Q}_3$?
Bình phương mọi thặng dư. Với $\mathbb{Q}_5$ hãy dùng bổ đề Hensel.
Không có nghiệm thực; trên $\mathbb{C}$ các nghiệm là $\pm i$. Modulo 5 các bình phương là $0,1,4,4,1$, và $-1\equiv4$, nên $x\equiv2,3$. Đạo hàm $2x$ khác không modulo 5 tại cả hai, nên mỗi nghiệm nâng lên $\mathbb{Z}_5\subset\mathbb{Q}_5$. Modulo 3 các bình phương là $0,1,1$ và $-1\equiv2$ không nằm trong số đó, nên không có nghiệm trong $\mathbb{Z}_3$; một nghiệm trong $\mathbb{Q}_3$ sẽ thỏa $2v_3(x)=0$ và nằm trong $\mathbb{Z}_3$, nên cũng không có nghiệm trong $\mathbb{Q}_3$.

### Tóm tắt

- Cùng một phương trình đa thức có một tập nghiệm $X(K)$ trong mỗi hệ số $K$.
- Một nghiệm hữu tỉ cũng là một nghiệm thực và một nghiệm $p$-adic, nên việc thiếu nghiệm thực hoặc nghiệm $p$-adic loại trừ nghiệm hữu tỉ.
- $x^2=2$ không có nghiệm hữu tỉ (tính chẵn lẻ của định giá), có hai nghiệm thực, hai nghiệm modulo 7 nâng lên được $\mathbb{Z}_7$, và không có nghiệm modulo 3.
- $x^2+y^2=3$ không có điểm hữu tỉ, được chứng minh bằng cách khử mẫu và rút gọn modulo 3 hoặc 4.

Các bài giảng tiếp theo mở rộng $\mathbb{Q}$ thành các trường số, rồi nghiên cứu các chỗ và độ cao của chúng. Sau đó [bài giảng về đường conic](#conics) dùng ký hiệu $X(\mathbb{Q})$ để mô tả mọi điểm hữu tỉ của một đường tròn.

## Vết và trường số | trace | A bridge to number fields | Foundations & motivation

Vì sao một kết quả về các nhãn dùng chung lại có thể nói điều gì đó về các con số? Số học có thể cung cấp một tổng có tính chia hết mạnh, trong khi hình học giới hạn mức độ đơn giản mà các số hạng khác của tổng đó có thể được mô tả.

### Hai cách nhìn một con số

Một **trường số** (number field) là một mở rộng trường của các số hữu tỉ có số chiều hữu hạn khi xem như một không gian vectơ hữu tỉ. Chẳng hạn $\mathbb{Q}(\sqrt2)$ gồm các số $a+b\sqrt2$ với $a,b$ hữu tỉ. Phép nhân giữ nguyên dạng này vì $(\sqrt2)^2=2$. Để chia cho một phần tử khác không, nhân tử và mẫu với liên hợp $a-b\sqrt2$ của nó.

Một phép nhúng (embedding) vào các [số phức](#complex) bảo toàn phép cộng, phép nhân và phần tử đơn vị. Nó cố định các số hữu tỉ và phải gửi $\sqrt2$ tới một nghiệm của $x^2=2$. Hai lựa chọn cho hai cách nhìn cùng một phần tử của trường. Cộng hai giá trị đó lại cho **vết** (field trace) của nó trong ví dụ này.

$$(a+b\sqrt2)+(a-b\sqrt2)=2a.$$

Với $a,b$ nguyên, vết này chẵn. Nó không nhất thiết chia hết cho bốn. Chẳng hạn $1+\sqrt2$ có vết bằng hai.

### Áp dụng phép tính theo từng phần tử

Giả sử hai mảng đã nhúng có tổng là một mảng chia hết $G$. Tổng của chúng có thể được viết $Y+A+E$ nếu một đóng góp gần $Y$ và các đóng góp còn lại có một xấp xỉ đơn giản $A$, với sai số tổng hợp $E$. Sắp xếp lại ta được

$$Y=(-A)+G+(-E).$$

Điều này có dạng của mô hình được nghiên cứu ở chặng 10, với $Z=-A$ và $L=-E$. Bài [từ cận dưới đến lý thuyết số](#trace-bound) phân tích kỹ điều đó. Để dùng định lý, vẫn phải kiểm tra các yêu cầu về độ chính xác, mẫu số, sai số, độ phức tạp dây nối và số số hạng cho một dãy. Một phép sắp xếp lại hình thức không chứng minh được ước lượng nào trong số đó.

### Nơi nghiên cứu bắt đầu

Bản thảo (preprint) mô tả các ứng dụng vào xấp xỉ đồng thời tại các chỗ khác nhau. Ở đây một chỗ chỉ một cách đo độ lớn, chẳng hạn một phép nhúng thông thường hoặc một giá trị tuyệt đối theo một số nguyên tố. Phép tính vết bậc hai minh họa một cơ chế. Nó không xác lập một kết quả siêu việt mới. Xem [bản thảo](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) để biết các giả thiết định lượng.

:::check
Vết của $7-3\sqrt2$ trong trường này là bao nhiêu?
Cộng với phiên bản có dấu ngược lại ở phần vô tỉ.
Các phần vô tỉ triệt tiêu và vết bằng mười bốn.
14

:::exercise
Giải thích vì sao $1/2+\sqrt2$ làm cho khẳng định “mọi vết trong trường này đều chẵn” sai.
Thử cùng phép tính với một hệ số hữu tỉ.
Vết của nó bằng một. Lập luận về tính chẵn trước đó đòi hỏi hệ số hữu tỉ $a$ phải nguyên. Đây là một ví dụ thu nhỏ cho thấy vì sao các mẫu số đáng được chú ý.

## Vành số nguyên và cách các số nguyên tố phân tích | integers | Rings of integers and how primes factor | Established

Một [trường số](#extensions) $K$ là một mở rộng hữu hạn của $\mathbb{Q}$. Bên trong nó có một vành đóng vai trò của $\mathbb{Z}$ bên trong $\mathbb{Q}$: vành số nguyên $\mathcal{O}_K$. Bài giảng này định nghĩa vành đó, chỉ ra rằng sự phân tích duy nhất thành các phần tử bất khả quy có thể không còn đúng ở đó, và giải thích cách các iđêan khôi phục nó. Mục cuối mô tả cách một số nguyên tố thông thường $p$ phân tích trong một trường bậc hai, dùng ký hiệu Legendre trong [quadres](#quadres).

### Số nguyên đại số

:::definition Số nguyên đại số; vành số nguyên
Một số phức $\alpha$ là một **số nguyên đại số** (algebraic integer) nếu nó là nghiệm của một đa thức **monic** với hệ số nguyên, tức là $\alpha^n+c_{n-1}\alpha^{n-1}+\dots+c_0=0$ với mọi $c_i\in\mathbb{Z}$. Với một trường số $K$, **vành số nguyên** (ring of integers) $\mathcal{O}_K$ là tập các số nguyên đại số nằm trong $K$.

Ví dụ:
- $\sqrt2$ là nghiệm của $x^2-2$, và $i$ là nghiệm của $x^2+1$.
- $(1+\sqrt5)/2$ là nghiệm của $x^2-x-1$: bình phương của nó là $(6+2\sqrt5)/4=(3+\sqrt5)/2$, và $(3+\sqrt5)/2-(1+\sqrt5)/2-1=0$.
- $1/2$ không phải là số nguyên đại số. Nếu $r=u/v$ ở dạng tối giản là nghiệm của một đa thức nguyên monic, thì tiêu chuẩn nghiệm hữu tỉ ([polynomials](#polynomials)) cho biết $v$ chia hết hệ số cao nhất 1. Vậy các số nguyên đại số hữu tỉ chính là các số nguyên: $\mathcal{O}_{\mathbb{Q}}=\mathbb{Z}$.

Ta thừa nhận không chứng minh rằng $\mathcal{O}_K$ là một vành (tổng và tích của các số nguyên đại số là số nguyên đại số) và mô tả nó cho các trường bậc hai (Marcus, *Number Fields*, Chương 2). Cho $d\neq0,1$ là một số nguyên không có ước chính phương và $K=\mathbb{Q}(\sqrt d)$. Khi đó

$$\mathcal{O}_K=\begin{cases}\mathbb{Z}[\sqrt d]=\{a+b\sqrt d: a,b\in\mathbb{Z}\} & \text{if } d\equiv2,3\pmod4,\\ \mathbb{Z}\left[\tfrac{1+\sqrt d}{2}\right] & \text{if } d\equiv1\pmod4.\end{cases}$$

Vậy $\mathcal{O}_{\mathbb{Q}(i)}=\mathbb{Z}[i]$ (ở đây $d=-1\equiv3$), $\mathcal{O}_{\mathbb{Q}(\sqrt2)}=\mathbb{Z}[\sqrt2]$ và $\mathcal{O}_{\mathbb{Q}(\sqrt{-5})}=\mathbb{Z}[\sqrt{-5}]$ (ở đây $-5\equiv3\pmod4$).

### Chuẩn

:::definition Chuẩn trong một vành bậc hai
Với $\alpha=a+b\sqrt d$, $a,b\in\mathbb{Z}$, đặt $\bar\alpha=a-b\sqrt d$ và
$$N(\alpha)=\alpha\bar\alpha=a^2-db^2.$$
Đây là định thức của phép nhân với $\alpha$ trong cơ sở $1,\sqrt d$ ([extensions](#extensions)).

Chuẩn là một số nguyên và có tính nhân: $N(\alpha\beta)=N(\alpha)N(\beta)$, vì phép liên hợp bảo toàn tích. Một phần tử $u$ là một **phần tử khả nghịch** (unit; có nghịch đảo trong vành) khi và chỉ khi $N(u)=\pm1$: nếu $uv=1$ thì $N(u)N(v)=1$, và nếu $N(u)=\pm1$ thì $\pm\bar u$ là nghịch đảo. Một phần tử khác không, không khả nghịch $\alpha$ là **bất khả quy** (irreducible) nếu mọi phân tích $\alpha=\beta\gamma$ đều có $\beta$ hoặc $\gamma$ khả nghịch.

Chuẩn biến các câu hỏi về phân tích trong vành thành các câu hỏi về phân tích số nguyên. Nếu $\alpha=\beta\gamma$ với không thừa số nào khả nghịch, thì $N(\alpha)=N(\beta)N(\gamma)$ với $|N(\beta)|,|N(\gamma)|>1$.

| vành | chuẩn của $a+b\sqrt d$ | phần tử khả nghịch |
|---|---|---|
| $\mathbb{Z}[i]$ | $a^2+b^2$ | $\pm1,\pm i$ |
| $\mathbb{Z}[\sqrt{-5}]$ | $a^2+5b^2$ | $\pm1$ |
| $\mathbb{Z}[\sqrt2]$ | $a^2-2b^2$ | vô hạn, ví dụ $1+\sqrt2$ |

### Phân tích duy nhất không còn đúng trong $\mathbb{Z}[\sqrt{-5}]$

Trong $\mathbb{Z}[\sqrt{-5}]$ số 6 có hai cách phân tích:

$$6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5}).$$

Kiểm tra cách thứ hai: $(1+\sqrt{-5})(1-\sqrt{-5})=1-(-5)=6$. Các chuẩn là

$$N(2)=4,\qquad N(3)=9,\qquad N(1+\sqrt{-5})=N(1-\sqrt{-5})=1+5=6.$$

Các giá trị của $a^2+5b^2$ là $0,1,4,5,6,9,\dots$: với $b=0$ ta được các số chính phương, và với $|b|\ge1$ ta được ít nhất 5. Đặc biệt, **không có phần tử nào có chuẩn 2 hoặc 3**.

- $2$ bất khả quy: một phân tích thành các phần tử không khả nghịch sẽ cần hai thừa số có chuẩn 2.
- $3$ bất khả quy: nó sẽ cần hai thừa số có chuẩn 3.
- $1\pm\sqrt{-5}$ bất khả quy: nó sẽ cần các thừa số có chuẩn 2 và 3.

Các phần tử khả nghịch duy nhất là $\pm1$, vì $a^2+5b^2=1$ buộc $b=0$, $a=\pm1$. Vậy cả $2$ lẫn $3$ đều không phải là bội khả nghịch của $1+\sqrt{-5}$ hay $1-\sqrt{-5}$: các bội khả nghịch có chuẩn bằng nhau, mà các chuẩn 4 và 9 khác 6. Hai cách phân tích của 6 thực sự khác nhau.

:::theorem Các iđêan phân tích duy nhất
Trong vành số nguyên $\mathcal{O}_K$ của một trường số bất kỳ, mọi iđêan khác không và khác $\mathcal{O}_K$ là tích của các iđêan nguyên tố, duy nhất sai khác thứ tự. Các vành có tính chất này (và một vài tính chất tương đương) được gọi là **miền Dedekind** (Dedekind domain). Ta thừa nhận định lý này không chứng minh (Marcus, *Number Fields*, Chương 3; Neukirch, *Algebraic Number Theory*, Chương I).

:::note Ký hiệu
- $\mathfrak p$ và $\mathfrak q$ là các chữ p và q viết theo kiểu Fraktur. Chúng là tên của các iđêan.
- $(a,b)$ ở đây là iđêan sinh bởi $a$ và $b$, tức tập mọi $ra+sb$ với $r,s$ thuộc vành. Nó không phải là một điểm.
- Tích $\mathfrak p\mathfrak q$ là iđêan sinh bởi mọi tích $xy$ với $x\in\mathfrak p$ và $y\in\mathfrak q$.

Trong $\mathbb{Z}[\sqrt{-5}]$ đặt $\mathfrak p=(2,1+\sqrt{-5})$, $\mathfrak q=(3,1+\sqrt{-5})$ và $\mathfrak q'=(3,1-\sqrt{-5})$. Khi đó $(2)=\mathfrak p^2$, $(3)=\mathfrak q\mathfrak q'$, $(1+\sqrt{-5})=\mathfrak p\mathfrak q$ và $(1-\sqrt{-5})=\mathfrak p\mathfrak q'$, nên cả hai cách phân tích của 6 đều được làm mịn thành $(6)=\mathfrak p^2\mathfrak q\mathfrak q'$. Ta kiểm tra đẳng thức đầu tiên. Iđêan $\mathfrak p^2$ được sinh bởi các tích $4$, $2+2\sqrt{-5}$ và $(1+\sqrt{-5})^2=-4+2\sqrt{-5}$. Cả ba đều là bội của 2, nên $\mathfrak p^2\subseteq(2)$. Ngược lại $(2+2\sqrt{-5})-(-4+2\sqrt{-5})=6$ nằm trong $\mathfrak p^2$, và do đó $6-4=2$ cũng vậy. Vậy $\mathfrak p^2=(2)$.

### Các số nguyên tố phân tích thế nào trong $\mathbb{Z}[i]$

Vành $\mathbb{Z}[i]$ các số nguyên Gauss có phân tích duy nhất thành các phần tử bất khả quy sai khác phần tử khả nghịch; ta thừa nhận điều này không chứng minh (Ireland–Rosen, Chương 1). Một số nguyên tố hữu tỉ $p$ hoặc vẫn bất khả quy trong $\mathbb{Z}[i]$, hoặc $p=\pi\bar\pi$ với $N(\pi)=p$. Trường hợp thứ hai xảy ra khi và chỉ khi $p=a^2+b^2$ với $a,b$ nguyên.

:::example Ba kiểu hành xử
- **Tách:** $5=(2+i)(2-i)$, vì $4+1=5$. Cả hai thừa số có chuẩn 5, một số nguyên tố, nên chúng bất khả quy. Chúng không phải là bội khả nghịch của nhau: $i(2-i)=1+2i$, $-(2-i)=-2+i$ và $-i(2-i)=-1-2i$ đều khác $2+i$. Tương tự $13=(3+2i)(3-2i)$, vì $9+4=13$.
- **Trơ:** $3$ vẫn bất khả quy. Một phân tích thành các phần tử không khả nghịch sẽ cần một phần tử có chuẩn 3, tức là $a^2+b^2=3$. Các số chính phương là $0,1,4,\dots$, và không có hai số nào trong đó cộng lại bằng 3.
- **Rẽ nhánh:** $2=-i(1+i)^2$, vì $(1+i)^2=2i$ và $-i\cdot2i=2$. Số nguyên tố 2 trở thành một phần tử khả nghịch nhân với bình phương của phần tử bất khả quy $1+i$ (chuẩn 2).

Modulo $2+i$ ta có $i\equiv-2\equiv3$, và $3^2=9\equiv-1\pmod5$. Vậy việc 5 tách tương ứng với một căn bậc hai của $-1$ modulo 5. Đây là quy tắc tổng quát: một số nguyên tố lẻ $p$ tách trong $\mathbb{Z}[i]$ khi và chỉ khi $x^2\equiv-1\pmod p$ có nghiệm, tức là khi $\left(\frac{-1}{p}\right)=1$, mà theo [quadres](#quadres) nghĩa là $p\equiv1\pmod4$.

| $p$ | $p\bmod4$ | $\left(\frac{-1}{p}\right)$ | trong $\mathbb{Z}[i]$ |
|---|---|---|---|
| 2 | — | — | rẽ nhánh: $-i(1+i)^2$ |
| 3 | 3 | $-1$ | trơ |
| 5 | 1 | $1$ | tách: $(2+i)(2-i)$ |
| 7 | 3 | $-1$ | trơ |
| 13 | 1 | $1$ | tách: $(3+2i)(3-2i)$ |

:::theorem Số nguyên tố trong trường bậc hai
Cho $d\neq0,1$ không có ước chính phương, $K=\mathbb{Q}(\sqrt d)$, và $p$ là một số nguyên tố lẻ. Nếu $p\nmid d$ thì iđêan $p\mathcal{O}_K$ là tích của hai iđêan nguyên tố phân biệt khi $\left(\frac dp\right)=1$ (**tách**), và bản thân nó là nguyên tố khi $\left(\frac dp\right)=-1$ (**trơ**). Nếu $p\mid d$ thì $p\mathcal{O}_K=\mathfrak p^2$ với một iđêan nguyên tố (**rẽ nhánh**). Ta thừa nhận định lý này không chứng minh (Marcus, Chương 3).

Với $d=2$ điều này giải thích bảng trong [places](#places): $\left(\frac27\right)=1$ vì $3^2=9\equiv2\pmod7$, nên 7 tách; $\left(\frac23\right)=-1$, nên 3 trơ. Với $d=-5$ và $p=3$: $-5\equiv1\pmod3$ là một bình phương, nên 3 tách, khớp với $(3)=\mathfrak q\mathfrak q'$ ở trên, mặc dù không có phần tử nào có chuẩn 3. Các chỗ nằm trên $p$ trong [places](#places) chính là các iđêan nguyên tố trong phân tích này, và hai phép nhúng đứng sau [vết](#trace) là phần tương ứng archimedes.

:::check
Chuẩn của $3+2\sqrt{-5}$ trong $\mathbb{Z}[\sqrt{-5}]$ bằng bao nhiêu?
Dùng $N(a+b\sqrt{-5})=a^2+5b^2$.
$N=3^2+5\cdot2^2=9+20=29$.
29

:::exercise
Phân tích 29 trong $\mathbb{Z}[i]$, và chứng minh rằng 7 trơ trong $\mathbb{Z}[i]$.
Viết 29 thành tổng hai bình phương; với 7, liệt kê các tổng $a^2+b^2$ đến 8.
$29=25+4$, nên $29=(5+2i)(5-2i)$, mỗi thừa số có chuẩn nguyên tố 29 nên bất khả quy. Với 7: các tổng hai bình phương lấy từ $0,1,4$ là $0,1,2,4,5,8$, và 7 không nằm trong đó, nên không có phần tử nào có chuẩn 7 và 7 bất khả quy. Điều này khớp với $29\equiv1$ và $7\equiv3\pmod4$.

:::exercise
Chứng minh rằng $3$ bất khả quy nhưng không nguyên tố trong $\mathbb{Z}[\sqrt{-5}]$: nó chia hết tích $(1+\sqrt{-5})(1-\sqrt{-5})$ nhưng không chia hết thừa số nào.
Một phần tử $a+b\sqrt{-5}$ chia hết cho 3 trong vành khi và chỉ khi $3\mid a$ và $3\mid b$.
Tính bất khả quy đã được chứng minh bằng chuẩn: không có phần tử nào có chuẩn 3. Tích bằng $6=3\cdot2$, nên 3 chia hết nó. Nhưng $(1\pm\sqrt{-5})/3=\tfrac13\pm\tfrac13\sqrt{-5}$ không có hệ số nguyên, nên 3 không chia hết thừa số nào. Một phần tử chia hết một tích mà không chia hết thừa số nào thì không nguyên tố. Trong $\mathbb{Z}$ bất khả quy và nguyên tố trùng nhau; ở đây thì không.

### Tóm tắt

- Một số nguyên đại số là nghiệm của một đa thức nguyên monic; $\mathcal{O}_K$ là vành các số như vậy trong $K$, ví dụ $\mathbb{Z}[i]$, $\mathbb{Z}[\sqrt2]$, $\mathbb{Z}[\sqrt{-5}]$.
- Chuẩn $N(a+b\sqrt d)=a^2-db^2$ có tính nhân và phát hiện các phần tử khả nghịch và bất khả quy.
- Trong $\mathbb{Z}[\sqrt{-5}]$, $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$ với cả bốn thừa số bất khả quy; các iđêan nguyên tố khôi phục tính duy nhất.
- Trong $\mathbb{Z}[i]$ một số nguyên tố lẻ tách nếu $p\equiv1\pmod4$ và trơ nếu $p\equiv3\pmod4$; $2$ rẽ nhánh. Trong $\mathbb{Q}(\sqrt d)$ ký hiệu Legendre $\left(\frac dp\right)$ quyết định.

Bài giảng tiếp theo dùng các thừa số nguyên tố này làm các chỗ hữu hạn của một trường số.

## Các chỗ (place) của một trường số | places | Places of a number field | Established

Một **chỗ** (place) là một cách đo độ lớn của các số trong một trường, sai khác một quan hệ tương đương. Với $\mathbb{Q}$, các chỗ được liệt kê bởi [định lý Ostrowski](#ostrowski). Bài giảng này liệt kê chúng, sau đó mô tả các chỗ của trường $\mathbb{Q}(\sqrt2)$ từ [bài giảng về vết](#trace), và kết thúc bằng xấp xỉ đồng thời tại nhiều chỗ.

### Các chỗ của $\mathbb{Q}$

:::definition Giá trị tuyệt đối tương đương; chỗ
Hai giá trị tuyệt đối $|\cdot|_1$ và $|\cdot|_2$ trên một trường được gọi là **tương đương** nếu có một hằng số $c>0$ với $|x|_2=|x|_1^{\,c}$ với mọi $x$. Một **chỗ** của trường là một lớp tương đương các giá trị tuyệt đối không tầm thường. (Giá trị tuyệt đối tầm thường gán cho mọi phần tử khác không độ lớn 1.)

:::theorem Ostrowski
Mọi giá trị tuyệt đối không tầm thường trên $\mathbb{Q}$ tương đương với đúng một trong các giá trị sau: giá trị tuyệt đối thông thường $|\cdot|_\infty$, hoặc giá trị tuyệt đối $p$-adic $|\cdot|_p$ với một số nguyên tố $p$.

Đây là nội dung của [bài giảng Ostrowski](#ostrowski). Vậy các chỗ của $\mathbb{Q}$ là

$$\infty,\ 2,\ 3,\ 5,\ 7,\ 11,\ \dots$$

Chỗ $\infty$ được gọi là **archimedes** (archimedean); các chỗ $p$ được gọi là **hữu hạn** hoặc **phi archimedes** (non-archimedean). Mỗi chỗ có một bổ sung đầy đủ: $\mathbb{R}$ cho $\infty$ và $\mathbb{Q}_p$ cho $p$. Đây chính là các trường địa phương mà [bài giảng địa phương–toàn cục](#localglobal) sẽ dùng.

### Hai chỗ archimedes của $\mathbb{Q}(\sqrt2)$

Nhắc lại từ bài giảng về vết rằng $K=\mathbb{Q}(\sqrt2)=\{a+b\sqrt2: a,b\in\mathbb{Q}\}$ có hai phép nhúng vào $\mathbb{C}$:

$$\sigma_1(a+b\sqrt2)=a+b\sqrt2,\qquad \sigma_2(a+b\sqrt2)=a-b\sqrt2,$$

trong đó $\sqrt2$ ở vế phải là số thực dương $1.41421\ldots$. Cả hai ảnh đều thực, nên cả hai phép nhúng đều là **phép nhúng thực**.

:::definition Giá trị tuyệt đối archimedes từ các phép nhúng
Với một phép nhúng $\sigma:K\to\mathbb{R}$, định nghĩa $|\alpha|_\sigma=|\sigma(\alpha)|$, giá trị tuyệt đối thông thường của số thực $\sigma(\alpha)$.

Hai phép nhúng cho hai chỗ khác nhau. Lấy $\alpha=\sqrt2-1$:

$$|\alpha|_{\sigma_1}=|1.41421\ldots-1|=0.41421\ldots<1,\qquad |\alpha|_{\sigma_2}=|-1.41421\ldots-1|=2.41421\ldots>1.$$

Nếu hai giá trị tuyệt đối tương đương thì $|\alpha|_{\sigma_2}=|\alpha|_{\sigma_1}^{\,c}$ với $c>0$ cũng sẽ nhỏ hơn 1. Nhưng không phải vậy, nên chúng không tương đương. Do đó $\mathbb{Q}(\sqrt2)$ có **hai chỗ archimedes**, cả hai đều thực. Cả hai đều thu hẹp thành giá trị tuyệt đối thông thường trên $\mathbb{Q}$, nên ta nói cả hai nằm **trên** $\infty$.

**Chuẩn** (norm) $N(\alpha)=\sigma_1(\alpha)\sigma_2(\alpha)=a^2-2b^2$ kết hợp hai chỗ bằng phép nhân, cũng như vết $\sigma_1(\alpha)+\sigma_2(\alpha)=2a$ kết hợp chúng bằng phép cộng. Chuẩn có tính nhân: $N(\alpha\beta)=N(\alpha)N(\beta)$, vì mỗi $\sigma_i$ bảo toàn tích.

### Các chỗ hữu hạn: các số nguyên tố phân tích thế nào trong $\mathbb{Z}[\sqrt2]$

:::note Ký hiệu
Trong mục này $\pi$ là tên của một phần tử nguyên tố của vành $\mathbb{Z}[\sqrt2]$. Nó không phải là số $3.14159\dots$

Vành $\mathbb{Z}[\sqrt2]=\{a+b\sqrt2: a,b\in\mathbb{Z}\}$ đóng vai trò các số nguyên bên trong $K$. Ta thừa nhận không chứng minh rằng nó có phân tích duy nhất thành các phần tử nguyên tố, sai khác các phần tử khả nghịch (các phần tử có chuẩn $\pm1$, chẳng hạn $1+\sqrt2$, có chuẩn bằng $1-2=-1$). Với mỗi phần tử nguyên tố $\pi$ có một định giá $v_\pi(\alpha)$, là số mũ của $\pi$ trong $\alpha$, và một chỗ hữu hạn đo tính chia hết cho $\pi$. Các chỗ nằm trên một số nguyên tố hữu tỉ $p$ đến từ các phần tử nguyên tố chia hết $p$. Ta kiểm tra ba số nguyên tố.

:::example Số nguyên tố 7 tách thành hai
$$(3+\sqrt2)(3-\sqrt2)=9-2=7.$$
Mỗi thừa số có chuẩn $9-2=7$, một số nguyên tố. Nếu $3+\sqrt2=\beta\gamma$ thì $N(\beta)N(\gamma)=7$, nên một thừa số có chuẩn $\pm1$ và là phần tử khả nghịch. Vậy $3+\sqrt2$ bất khả quy, và tương tự với $3-\sqrt2$. Chúng không phải là bội khả nghịch của nhau: $(3+\sqrt2)/(3-\sqrt2)=(3+\sqrt2)^2/7=(11+6\sqrt2)/7$, không nằm trong $\mathbb{Z}[\sqrt2]$. Vậy có **hai chỗ nằm trên 7**. Modulo $3+\sqrt2$ ta có $\sqrt2\equiv-3\equiv4$; modulo $3-\sqrt2$ ta có $\sqrt2\equiv3$. Đây là hai căn bậc hai của 2 modulo 7 đã tìm được trong [bài giảng về phương trình](#equations).

:::example Số nguyên tố 2 rẽ nhánh
$$2=(\sqrt2)^2.$$
Phần tử $\sqrt2$ có chuẩn $0-2\cdot1=-2$, là số nguyên tố sai khác dấu, nên nó bất khả quy. Số nguyên tố 2 trở thành bình phương của một phần tử nguyên tố. Có **một chỗ nằm trên 2**, và $v_{\sqrt2}(2)=2$.

:::example Số nguyên tố 3 vẫn nguyên tố
Rút gọn modulo 3 cho $\mathbb{Z}[\sqrt2]/(3)\cong(\mathbb{Z}/3)[x]/(x^2-2)$. Các bình phương modulo 3 là 0 và 1, nên $x^2-2$ không có nghiệm modulo 3 và, vì có bậc 2, nó bất khả quy. Do đó thương là một trường có 9 phần tử, nghĩa là 3 là một phần tử nguyên tố của $\mathbb{Z}[\sqrt2]$. Có **một chỗ nằm trên 3**.

| $p$ | nghiệm của $x^2\equiv2\pmod p$ | phân tích trong $\mathbb{Z}[\sqrt2]$ | số chỗ nằm trên $p$ |
|---|---|---|---|
| 2 | $x\equiv0$ (kép) | $(\sqrt2)^2$ | 1 |
| 3 | không có | $3$ | 1 |
| 7 | $3,4$ | $(3+\sqrt2)(3-\sqrt2)$ | 2 |

Bảng minh họa một định lý tổng quát (tiêu chuẩn phân tích Dedekind) liên hệ sự phân tích của $p$ với sự phân tích của $x^2-2$ modulo $p$. Ta chỉ dùng ba trường hợp đã kiểm tra.

### Xấp xỉ đồng thời tại nhiều chỗ

:::definition Xấp xỉ đồng thời
Cho trước nhiều chỗ $v_1,\dots,v_k$ của một trường và các giá trị đích $t_1,\dots,t_k$ (trong các bổ sung đầy đủ tương ứng), bài toán **xấp xỉ đồng thời** (simultaneous approximation) tìm một phần tử $\alpha$ của trường sao cho $|\alpha-t_i|_{v_i}$ nhỏ với mọi $i$ cùng một lúc.

Với $\mathbb{Q}(\sqrt2)$ và hai chỗ thực của nó, điều này rất cụ thể. Ta muốn $\alpha=a+b\sqrt2$ với $\sigma_1(\alpha)\approx u$ và $\sigma_2(\alpha)\approx w$ cho các số thực $u,w$ cho trước. Giải chính xác $a+b\sqrt2=u$, $a-b\sqrt2=w$ ta được $a=(u+w)/2$ và $b=(u-w)/(2\sqrt2)$. Đây là các số thực; thay chúng bằng các số hữu tỉ gần đó cho một $\alpha\in K$ gần cả hai đích.

:::example Một chỗ gần 1, chỗ kia gần 0
Lấy $u=1$, $w=0$. Khi đó $a=1/2$ và $b=1/(2\sqrt2)$. Thay $\sqrt2$ trong $b$ bằng xấp xỉ hữu tỉ $7/5$, ta có $b=5/14$ và $\alpha=\tfrac12+\tfrac{5}{14}\sqrt2$. Bây giờ
$$\sigma_1(\alpha)=0.5+\tfrac{5}{14}(1.41421\ldots)=1.00508\ldots,\qquad \sigma_2(\alpha)=0.5-0.50508\ldots=-0.00508\ldots$$
Các xấp xỉ hữu tỉ tốt hơn của $\sqrt2$ làm cả hai sai số nhỏ hơn.

Vết của $\alpha$ này là $2a=1$: gần như toàn bộ đến từ chỗ thứ nhất, còn chỗ thứ hai đóng góp gần như không gì. Bài giảng về vết đã dùng đúng kiểu kiểm soát này, một tổng trên các phép nhúng trong đó các chỗ được chọn chiếm ưu thế. Như bài giảng về vết đã nêu, bản thảo ATG mô tả các ứng dụng vào xấp xỉ đồng thời tại các chỗ khác nhau; đó là các khẳng định của bản thảo và không được dùng ở đây.

:::check
Có bao nhiêu chỗ của $\mathbb{Q}(\sqrt2)$ nằm trên số nguyên tố 7?
Đếm các thừa số nguyên tố không liên kết của 7 trong $\mathbb{Z}[\sqrt2]$.
$7=(3+\sqrt2)(3-\sqrt2)$ với hai thừa số nguyên tố không liên kết, nên có hai chỗ.
2

:::exercise
Chứng minh rằng 5 vẫn nguyên tố trong $\mathbb{Z}[\sqrt2]$.
Làm theo lập luận cho 3.
Các bình phương modulo 5 là $0,1,4,4,1$, nên $x^2\equiv2\pmod5$ vô nghiệm và $x^2-2$ bất khả quy trên $\mathbb{Z}/5$. Do đó $\mathbb{Z}[\sqrt2]/(5)\cong(\mathbb{Z}/5)[x]/(x^2-2)$ là một trường có 25 phần tử, và 5 là nguyên tố. Có một chỗ nằm trên 5.

:::exercise
Tìm $\alpha\in\mathbb{Q}(\sqrt2)$ với $|\sigma_1(\alpha)|<0.01$ và $|\sigma_2(\alpha)-1|<0.01$.
Hoán đổi vai trò của $u$ và $w$ trong ví dụ chi tiết.
Với $u=0$, $w=1$ ta được $a=1/2$, $b=-1/(2\sqrt2)$. Dùng $7/5$ cho $\sqrt2$ ta có $\alpha=\tfrac12-\tfrac5{14}\sqrt2$. Khi đó $\sigma_1(\alpha)=0.5-0.50508\ldots=-0.00508\ldots$ và $\sigma_2(\alpha)=0.5+0.50508\ldots=1.00508\ldots$, cả hai đều cách đích không quá 0.01.

### Tóm tắt

- Một chỗ là một lớp tương đương các giá trị tuyệt đối không tầm thường; các chỗ của $\mathbb{Q}$ là $\infty$ và các số nguyên tố.
- Mỗi phép nhúng thực của một trường số cho một chỗ archimedes; $\mathbb{Q}(\sqrt2)$ có hai chỗ như vậy, cả hai nằm trên $\infty$.
- Các chỗ hữu hạn của $\mathbb{Q}(\sqrt2)$ đến từ các thừa số nguyên tố trong $\mathbb{Z}[\sqrt2]$: 7 tách, 2 rẽ nhánh, 3 vẫn nguyên tố.
- Xấp xỉ đồng thời tìm một phần tử của trường gần các đích cho trước tại nhiều chỗ; với hai chỗ thực của $\mathbb{Q}(\sqrt2)$ nó quy về việc xấp xỉ $a$ và $b$ bằng các số hữu tỉ.

Bài giảng tiếp theo nhân các giá trị tuyệt đối trên mọi chỗ để định nghĩa độ cao và công thức tích.

## Độ cao và công thức tích | heights | Heights and the product formula | Established

**Độ cao** (height) của một số hữu tỉ đo lượng thông tin cần thiết để viết nó ra. Bài giảng này định nghĩa độ cao ngây thơ, chỉ ra rằng chỉ có hữu hạn số hữu tỉ có độ cao bị chặn, và viết lại độ cao thành một tích trên mọi [chỗ](#places). Cùng tích trên các chỗ đó, [công thức tích](#absvalue), giải thích cơ chế cơ bản của nhiều chứng minh số học, trong đó có [chứng minh hai vị trí](#lower) của giai đoạn 10.

### Độ cao ngây thơ

:::definition Độ cao ngây thơ
Viết một số hữu tỉ khác không dưới dạng tối giản $x=a/b$, với $a,b$ nguyên, $b\ge1$ và $\gcd(a,b)=1$. **Độ cao** của nó là $H(x)=\max(|a|,|b|)$. Đặt $H(0)=1$ (từ $0=0/1$).

Ví dụ:

$$H(3)=\max(3,1)=3,\qquad H\!\left(-\tfrac{6}{4}\right)=H\!\left(-\tfrac32\right)=3,\qquad H\!\left(\tfrac{12}{35}\right)=35.$$

Phân số phải được rút gọn trước: $-6/4$ và $-3/2$ là cùng một số, và độ cao dùng dạng tối giản.

Độ cao không phải là độ lớn. Các số $1/1000$ và $1000$ cách xa nhau trên đường thẳng thực nhưng cả hai đều có độ cao 1000. Các số $1/2$ và $500/1001$ gần nhau trên đường thẳng thực, nhưng độ cao của chúng là 2 và 1001.

### Hữu hạn số hữu tỉ có độ cao bị chặn

:::theorem Tính hữu hạn
Với mọi $N\ge1$, tập các số hữu tỉ $x$ với $H(x)\le N$ là hữu hạn. Nó có không quá $(2N+1)N$ phần tử.

:::proof Đếm tử số và mẫu số
Nếu $H(a/b)\le N$ ở dạng tối giản thì $|a|\le N$ và $1\le b\le N$. Có $2N+1$ lựa chọn cho $a$ và $N$ cho $b$, nên có không quá $(2N+1)N$ cặp.

Số lượng chính xác nhỏ hơn, vì cần các cặp tối giản. Với độ cao đúng bằng $k\ge2$, các phân số tối giản là $a/b$ với $|a|=k$ và $b<k$ nguyên tố cùng nhau với $k$, hoặc $b=k$ và $|a|<k$ nguyên tố cùng nhau với $k$. Ký hiệu $\varphi(k)$ là số các số nguyên trong $1,\dots,k$ nguyên tố cùng nhau với $k$, ta có $4\varphi(k)$ số. Độ cao 1 cho $0,1,-1$.

| $N$ | các số hữu tỉ mới có độ cao đúng bằng $N$ | tổng số với $H\le N$ |
|---|---|---|
| 1 | $0,\ \pm1$ | 3 |
| 2 | $\pm2,\ \pm\tfrac12$ | 7 |
| 3 | $\pm3,\ \pm\tfrac13,\ \pm\tfrac23,\ \pm\tfrac32$ | 15 |

Tính hữu hạn này là lý do độ cao hữu ích: một mệnh đề về "mọi điểm hữu tỉ có độ cao không quá $N$" là một mệnh đề về một danh sách hữu hạn, tính toán được.

### Công thức tích và độ cao qua các chỗ

Nhắc lại [công thức tích](#absvalue): với mọi số hữu tỉ khác không $x$,

$$|x|_\infty\prod_p|x|_p=1,$$

trong đó chỉ hữu hạn thừa số khác 1.

:::example Công thức tích cho $x=12/35$
Phân tích: $12=2^2\cdot3$ và $35=5\cdot7$. Các thừa số không tầm thường là
$$|x|_\infty=\tfrac{12}{35},\quad |x|_2=2^{-2}=\tfrac14,\quad |x|_3=3^{-1}=\tfrac13,\quad |x|_5=5^{1}=5,\quad |x|_7=7^{1}=7.$$
Mọi số nguyên tố khác cho 1. Tích bằng $\tfrac{12}{35}\cdot\tfrac14\cdot\tfrac13\cdot5\cdot7=\tfrac{12}{35}\cdot\tfrac{35}{12}=1$.

Độ cao có thể được viết thành một tích trên các chỗ cùng kiểu.

:::theorem Độ cao như một tích trên các chỗ
Với mọi số hữu tỉ khác không $x$,
$$H(x)=\prod_{v}\max(1,|x|_v),$$
trong đó $v$ chạy qua $\infty$ và mọi số nguyên tố.

:::proof
Viết $x=a/b$ ở dạng tối giản với $b\ge1$. Với một số nguyên tố $p$ chia hết $b$, $p$ không chia hết $a$, nên $|x|_p=p^{v_p(b)}>1$. Với một số nguyên tố không chia hết $b$, $|x|_p\le1$ và thừa số bằng 1. Do đó $\prod_p\max(1,|x|_p)=\prod_{p\mid b}p^{v_p(b)}=b$. Thừa số archimedes là $\max(1,|a|/b)$. Nhân lại, $b\cdot\max(1,|a|/b)=\max(b,|a|)=H(x)$.

Kiểm tra với $x=12/35$: các thừa số là $\max(1,12/35)=1$ tại $\infty$, $\max(1,1/4)=1$ tại 2, $\max(1,1/3)=1$ tại 3, $\max(1,5)=5$ tại 5 và $\max(1,7)=7$ tại 7. Tích bằng $35=\max(12,35)$, đúng như mong đợi.

Dạng định nghĩa này mở rộng được cho các trường số, dùng các chỗ của chúng, và là điểm xuất phát của lý thuyết độ cao trong hình học số học.

### Nhỏ tại một số chỗ, lớn tại các chỗ khác

Công thức tích có một hệ quả trực tiếp cho các số nguyên. Nếu $N$ là một số nguyên khác không thì $|N|_p\le1$ với mọi số nguyên tố $p$, nên

$$|N|_\infty=\frac{1}{\prod_p|N|_p}\ge1.$$

Nếu hơn nữa $2^k$ chia hết $N$ thì $|N|_2\le2^{-k}$, và cùng phép tính cho $|N|_\infty\ge2^k$. Đây là mệnh đề được dùng trong [Bước 2 của chứng minh hai vị trí](#lower): một bội nguyên khác không của $2^k$ có giá trị tuyệt đối ít nhất $2^k$.

Nhiều chứng minh số học theo một mô thức:

1. Xây dựng một số $N$ là một số nguyên khác không (hoặc một số nguyên đại số khác không).
2. Chỉ ra rằng $N$ nhỏ tại một số chỗ, dùng giải tích (ước lượng, chuẩn, xấp xỉ).
3. Chỉ ra rằng $N$ nhỏ theo nghĩa $p$-adic, tức là chia hết, tại các chỗ khác, dùng số học.
4. Công thức tích không cho phép $N$ nhỏ tại mọi chỗ cùng lúc, dẫn đến một mâu thuẫn hoặc một bất đẳng thức.

:::example Một số nguyên không thể nhỏ: xấp xỉ $\sqrt2$
Cho $a,b$ là các số nguyên với $b\ge1$. Khi đó $a^2-2b^2=(a+b\sqrt2)(a-b\sqrt2)$ là một số nguyên, chính là chuẩn từ [bài giảng về các chỗ](#places). Nó khác không vì $\sqrt2$ vô tỉ ([bài giảng về phương trình](#equations)). Vậy $|a^2-2b^2|\ge1$. Chia cho $b^2$:
$$\left|\frac ab-\sqrt2\right|\cdot\left|\frac ab+\sqrt2\right|\ge\frac1{b^2}.$$
Nếu $|a/b-\sqrt2|\le1$ thì $0<a/b+\sqrt2\le2\sqrt2+1<4$, nên $|a/b-\sqrt2|>1/(4b^2)$. Các số hữu tỉ có độ cao nhỏ không thể cực kỳ gần $\sqrt2$.

Trong chứng minh hai vị trí, các vai trò là như nhau. Số nguyên là một định thức. Tính chia hết cho một lũy thừa của 2 (chỗ 2) làm nó lớn trên đường thẳng thực; ước lượng chuẩn Frobenius (chỗ $\infty$) làm nó nhỏ. Hai cận này cùng nhau giới hạn hạng.

:::check
Độ cao của $-6/4$ là bao nhiêu?
Rút gọn phân số trước.
$-6/4=-3/2$ ở dạng tối giản, nên $H=\max(3,2)=3$.
3

:::exercise
Liệt kê các số hữu tỉ có độ cao đúng bằng 4 và cho biết số các số hữu tỉ với $H(x)\le4$.
Dùng $|a|=4$ với $b\in\{1,3\}$, và $b=4$ với $|a|\in\{1,3\}$.
Độ cao đúng bằng 4: $\pm4$, $\pm\tfrac43$, $\pm\tfrac14$, $\pm\tfrac34$, tức $8=4\varphi(4)$ số. Cộng thêm 15 số có độ cao không quá 3 ta được 23.

:::exercise
Dùng công thức tích trên các chỗ để chứng minh $H(1/x)=H(x)$ với số hữu tỉ khác không $x$.
Chỉ ra rằng $\max(1,|1/x|_v)=\max(1,|x|_v)/|x|_v$ tại mỗi chỗ.
Tại mỗi chỗ, $\max(1,1/t)=\max(t,1)/t$ với $t=|x|_v>0$. Lấy tích trên mọi chỗ, $H(1/x)=\prod_v\max(1,|x|_v)\big/\prod_v|x|_v=H(x)/1$ theo công thức tích. (Trực tiếp: $a/b$ và $b/a$ có cùng hai số $|a|,|b|$.)

### Tóm tắt

- Độ cao ngây thơ của $a/b$ ở dạng tối giản là $\max(|a|,|b|)$; nó đo độ phức tạp, không phải độ lớn.
- Chỉ có hữu hạn số hữu tỉ có độ cao không quá $N$: 3, 7, 15, 23 với $N=1,2,3,4$.
- Công thức tích cho $H(x)=\prod_v\max(1,|x|_v)$, được kiểm tra trên $12/35$ với cả hai vế bằng 35.
- Một số nguyên khác không có $|N|_\infty\ge1$, và $|N|_\infty\ge2^k$ nếu $2^k\mid N$: nhỏ tại một chỗ buộc lớn tại chỗ khác.

Cơ chế "chia hết nhưng bị chặn" này sẽ trở lại ở chặng 10, khi [hình học tensor số học](#atgintro) áp dụng nó cho phép xấp xỉ tensor. Bài giảng tiếp theo quay lại với phương trình và tìm mọi điểm hữu tỉ của một đường tròn.

## Điểm hữu tỉ trên đường conic | conics | Rational points on conics | Established

[Bài giảng về phương trình](#equations) đã chỉ ra rằng $x^2+y^2=3$ không có điểm hữu tỉ. Bài giảng này chỉ ra hiện tượng ngược lại đối với $x^2+y^2=1$: nó có vô hạn điểm hữu tỉ, và ta có thể liệt kê tất cả chúng bằng một công thức. Phương pháp dùng các đường thẳng có hệ số góc hữu tỉ và sự kiện rằng một phương trình bậc hai có một nghiệm hữu tỉ thì có nghiệm hữu tỉ thứ hai.

### Đường conic và đường thẳng hữu tỉ

:::definition Đường conic
Một **đường conic** (conic) trên $\mathbb{Q}$ là tập nghiệm của một phương trình $f(x,y)=0$, trong đó $f$ là một đa thức bậc 2 với hệ số hữu tỉ. Ta giả sử $f$ không phân tích được thành tích hai đa thức bậc nhất, kể cả trên $\mathbb{C}$. Các điểm hữu tỉ của nó là $X(\mathbb{Q})=\{(x,y)\in\mathbb{Q}^2: f(x,y)=0\}$.

Đường thẳng qua điểm $P=(x_0,y_0)$ với hệ số góc $t$ là tập các điểm $(x,\,y_0+t(x-x_0))$. Nếu $P$ có tọa độ hữu tỉ và $t$ hữu tỉ, thì mọi $x$ hữu tỉ cho một điểm hữu tỉ trên đường thẳng.

Sự kiện then chốt là về phương trình bậc hai.

:::theorem Nghiệm thứ hai của phương trình bậc hai
Cho $\alpha u^2+\beta u+\gamma=0$ với $\alpha\neq0,\beta,\gamma$ hữu tỉ. Nếu một nghiệm $u_1$ hữu tỉ thì nghiệm còn lại $u_2$ cũng hữu tỉ.

:::proof Tổng hai nghiệm
Khai triển $\alpha(u-u_1)(u-u_2)$ và so sánh hệ số ta được $u_1+u_2=-\beta/\alpha$. Do đó $u_2=-\beta/\alpha-u_1$ là hiệu của hai số hữu tỉ.

### Ví dụ chi tiết: đường tròn đơn vị

Cho $X$ là đường tròn $x^2+y^2=1$ và lấy điểm hữu tỉ $P=(-1,0)$. Đường thẳng qua $P$ với hệ số góc $t$ là $y=t(x+1)$. Thay vào phương trình đường tròn:

$$x^2+t^2(x+1)^2=1.$$

Khai triển và nhóm theo lũy thừa của $x$:

$$(1+t^2)x^2+2t^2x+(t^2-1)=0.$$

Một nghiệm là $x=-1$, vì $P$ nằm trên cả đường thẳng lẫn đường tròn. Kiểm tra: $(1+t^2)-2t^2+t^2-1=0$. Tích hai nghiệm là $(t^2-1)/(1+t^2)$. Chia cho nghiệm đã biết $-1$ ta được nghiệm thứ hai

$$x=\frac{1-t^2}{1+t^2},\qquad y=t(x+1)=t\cdot\frac{2}{1+t^2}=\frac{2t}{1+t^2}.$$

Kiểm tra trực tiếp rằng điểm này nằm trên đường tròn:

$$\left(\frac{1-t^2}{1+t^2}\right)^2+\left(\frac{2t}{1+t^2}\right)^2=\frac{1-2t^2+t^4+4t^2}{(1+t^2)^2}=\frac{(1+t^2)^2}{(1+t^2)^2}=1.$$

Ngược lại, một điểm hữu tỉ $(x,y)\neq(-1,0)$ trên đường tròn xác định hệ số góc hữu tỉ $t=y/(x+1)$ của đường thẳng nối nó với $P$. (Nếu $x=-1$ thì $y^2=0$, nên điểm đó chính là $P$.) Điểm $P$ ứng với đường thẳng đứng qua $P$, đường này không có hệ số góc. Vậy

$$X(\mathbb{Q})=\left\{\left(\tfrac{1-t^2}{1+t^2},\tfrac{2t}{1+t^2}\right): t\in\mathbb{Q}\right\}\cup\{(-1,0)\}.$$

```mermaid
flowchart TD
A["Tìm một điểm hữu tỉ P"] --> B["Đường thẳng qua P với hệ số góc hữu tỉ t"]
B --> C["Thay vào: phương trình bậc hai theo x"]
C --> D["Nghiệm đã biết tại P"]
D --> E["Nghiệm thứ hai là hữu tỉ"]
E --> F["Điểm hữu tỉ mới"]
F --> G["Ngược lại: hệ số góc từ P đến điểm"]
```

### Bộ ba Pythagore

Viết $t=m/n$ với $m,n$ nguyên, $n\ge1$. Nhân tử và mẫu với $n^2$:

$$x=\frac{n^2-m^2}{n^2+m^2},\qquad y=\frac{2mn}{n^2+m^2}.$$

Khử mẫu chung trong $x^2+y^2=1$ ta được đồng nhất thức nguyên

$$(n^2-m^2)^2+(2mn)^2=(n^2+m^2)^2.$$

Lấy $t=1/2$, tức $m=1,n=2$: $n^2-m^2=3$, $2mn=4$, $n^2+m^2=5$. Điều này cho $(3,4,5)$ và điểm $(3/5,4/5)$.

Lấy $t=2/3$, tức $m=2,n=3$: $n^2-m^2=5$, $2mn=12$, $n^2+m^2=13$. Điều này cho $(5,12,13)$ và điểm $(5/13,12/13)$.

:::warning Thừa số chung
Khi $m$ và $n$ đều lẻ, cả ba số đều chẵn. Với $t=1/3$ công thức cho $(8,6,10)$, gấp đôi $(4,3,5)$. Điểm trên đường tròn, $(4/5,3/5)$, vẫn như nhau trong cả hai cách.

### Một điểm hữu tỉ cho vô hạn điểm

:::theorem Đường conic có một điểm hữu tỉ
Nếu một đường conic trên $\mathbb{Q}$ có một điểm hữu tỉ $P$ thì nó có vô hạn điểm hữu tỉ.

:::proof Phác thảo
Thay đường thẳng qua $P$ với hệ số góc hữu tỉ $t$ vào $f(x,y)=0$. Kết quả là một đa thức theo $x$ bậc không quá 2 với hệ số hữu tỉ, và $x_0$ là một nghiệm. Với mọi $t$ trừ hữu hạn giá trị, hệ số của $x^2$ khác không (nó là một đa thức khác không theo $t$ bậc không quá 2, vì $f$ có bậc 2 và không phân tích được). Với những $t$ đó, nghiệm thứ hai là hữu tỉ theo định lý trên, cho một điểm hữu tỉ $Q_t$ (có thể $Q_t=P$ khi đường thẳng là tiếp tuyến, điều xảy ra với nhiều nhất một hệ số góc). Các hệ số góc khác nhau cho các điểm khác nhau $Q_t\neq P$, vì $Q_t$ và $P$ xác định đường thẳng. Vẫn còn vô hạn hệ số góc hữu tỉ, nên có vô hạn điểm hữu tỉ.

Định lý không nói gì về các đường conic không có điểm hữu tỉ nào. Với $x^2+y^2=3$ không có điểm xuất phát, và phương pháp không thể bắt đầu. Việc quyết định có tồn tại điểm xuất phát hay không là chủ đề của [bài giảng địa phương–toàn cục](#localglobal).

:::check
Với $t=1/4$, số lớn nhất trong bộ ba nguyên $(n^2-m^2,\,2mn,\,n^2+m^2)$ là bao nhiêu?
Ở đây $m=1$ và $n=4$.
Bộ ba là $(15,8,17)$ và $15^2+8^2=225+64=289=17^2$.
17

:::exercise
Hệ số góc hữu tỉ $t$ nào qua $(-1,0)$ cho điểm $(8/17,15/17)$? Kiểm tra câu trả lời bằng các công thức.
Dùng ánh xạ ngược $t=y/(x+1)$.
$t=(15/17)/(25/17)=15/25=3/5$. Khi đó $1+t^2=34/25$, $x=(1-9/25)/(34/25)=16/34=8/17$ và $y=(6/5)/(34/25)=30/34=15/17$.

:::exercise
Đường conic $x^2+y^2=2$ chứa $P=(1,1)$. Dùng đường thẳng $y-1=t(x-1)$ để tìm giao điểm thứ hai như một hàm của $t$, và tính nó tại $t=2$.
Đặt $u=x-1$; phương trình bậc hai theo $u$ có nghiệm $u=0$.
Thay $x=1+u$, $y=1+tu$ ta được $(1+u)^2+(1+tu)^2=2$, khai triển thành $(1+t^2)u^2+(2+2t)u=0$. Nghiệm thứ hai là $u=-2(1+t)/(1+t^2)$. Tại $t=2$, $u=-6/5$, nên $x=-1/5$ và $y=1+2(-6/5)=-7/5$. Kiểm tra: $1/25+49/25=2$.

### Tóm tắt

- Một đường conic là tập không điểm của một đa thức bậc 2 bất khả quy; các điểm hữu tỉ của nó tạo thành $X(\mathbb{Q})$.
- Một phương trình bậc hai với hệ số hữu tỉ và một nghiệm hữu tỉ thì có nghiệm hữu tỉ thứ hai.
- Các đường thẳng qua $(-1,0)$ với hệ số góc hữu tỉ $t$ cho mọi điểm hữu tỉ $\left(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\right)$ của đường tròn đơn vị, ngoại trừ chính $(-1,0)$.
- Viết $t=m/n$ tạo ra các bộ ba Pythagore như $(3,4,5)$ và $(5,12,13)$.
- Một điểm hữu tỉ trên đường conic cho vô hạn điểm; nếu không có điểm nào, phương pháp không thể bắt đầu.

Bài giảng tiếp theo thêm các điểm ở vô cực, biến phép tham số hóa thành một song ánh với đường thẳng xạ ảnh. Các bài sau hỏi làm thế nào để quyết định một đường conic có điểm hữu tỉ đầu tiên hay không, dùng các tập nghiệm thực và $p$-adic.

## Không gian xạ ảnh và đường conic xạ ảnh | projective | Projective space and projective conics | Established

Trong [bài giảng về đường conic](#conics), mọi điểm hữu tỉ của đường tròn $x^2+y^2=1$ đều đến từ một hệ số góc $t$, trừ điểm xuất phát $(-1,0)$, điểm này cần đến đường thẳng đứng, vốn không có hệ số góc. Bài giảng này giới thiệu không gian xạ ảnh, trong đó hệ số góc bị thiếu trở thành một điểm thực sự và hai đường thẳng phân biệt bất kỳ luôn cắt nhau. Bài giảng cũng giải thích vì sao các bài giảng sau, bắt đầu từ [bài giảng địa phương–toàn cục](#localglobal), thay một phương trình như $x^2+y^2=3$ bằng một phương trình thuần nhất như $x^2+y^2-3z^2$.

### Điểm là đường thẳng qua gốc tọa độ

Cho $F$ là một trường, chẳng hạn $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$ hoặc $\mathbb{F}_p=\mathbb{Z}/p\mathbb{Z}$.

:::definition Không gian xạ ảnh
**Không gian xạ ảnh** (projective space) $\mathbb{P}^n(F)$ là tập các đường thẳng qua gốc tọa độ trong $F^{n+1}$. Một vectơ khác không $(x_0,\dots,x_n)$ sinh ra một đường thẳng như vậy, và hai vectơ khác không sinh ra cùng một đường thẳng khi và chỉ khi vectơ này là một bội vô hướng khác không của vectơ kia. Ta viết $[x_0:\dots:x_n]$ cho đường thẳng sinh bởi $(x_0,\dots,x_n)$ và gọi $x_0,\dots,x_n$ là các **tọa độ thuần nhất** (homogeneous coordinates) của nó. Vậy $[x_0:\dots:x_n]=[\lambda x_0:\dots:\lambda x_n]$ với mọi $\lambda\neq0$, và $[0:\dots:0]$ không phải là một điểm.

Ví dụ, trong $\mathbb{P}^2(\mathbb{Q})$ ta có $[1:2:3]=[2:4:6]=[-\tfrac13:-\tfrac23:-1]$. Trong $\mathbb{P}^2(\mathbb{F}_5)$, nhân với $2$ ta được $[1:2:3]=[2:4:6]=[2:4:1]$, vì $6\equiv1\pmod 5$.

**Đường thẳng xạ ảnh** $\mathbb{P}^1(F)$ có các điểm $[x:y]$. Nếu $y\neq0$, chia cho $y$: $[x:y]=[t:1]$ với $t=x/y$, và các giá trị $t$ khác nhau cho các điểm khác nhau. Nếu $y=0$ thì $x\neq0$ và $[x:0]=[1:0]$. Do đó

$$\mathbb{P}^1(F)=\{[t:1]: t\in F\}\cup\{[1:0]\}.$$

Điểm $[1:0]$ được ký hiệu là $\infty$. Nếu đọc như một hệ số góc $x/y$, nó là hệ số góc của một đường thẳng đứng, chính là điểm mà bài giảng về đường conic còn thiếu.

### Bản đồ affine và các điểm ở vô cực

**Mặt phẳng xạ ảnh** $\mathbb{P}^2(F)$ có các điểm $[x:y:z]$. Ta chia chúng theo $z=0$ hay không.

- Nếu $z\neq0$ thì $[x:y:z]=[x/z:y/z:1]$. Ánh xạ $(a,b)\mapsto[a:b:1]$ là một song ánh từ $F^2$ lên các điểm này. Bản sao này của $F^2$ là **bản đồ affine** (affine chart) $z\neq0$.
- Nếu $z=0$, các điểm $[x:y:0]$ tạo thành một bản sao của $\mathbb{P}^1(F)$. Chúng là các **điểm ở vô cực**, và cùng nhau tạo thành **đường thẳng ở vô cực** $z=0$.

Một đa thức $f(x,y)$ bậc $d$ được biến thành một phương trình xạ ảnh bằng cách **thuần nhất hóa** (homogenizing): đặt $G(X,Y,Z)=Z^d f(X/Z,Y/Z)$. Khi đó mọi đơn thức của $G$ đều có bậc đúng bằng $d$, nên $G(\lambda X,\lambda Y,\lambda Z)=\lambda^d G(X,Y,Z)$. Vì vậy việc $G$ có triệt tiêu tại một điểm hay không không phụ thuộc vào tọa độ thuần nhất được chọn, và tập không điểm của $G$ trong $\mathbb{P}^2(F)$ được xác định tốt.

:::example Đường tròn ở vô cực
Thuần nhất hóa $x^2+y^2-1$ (bậc $d=2$) cho $Z^2\left((X/Z)^2+(Y/Z)^2-1\right)=X^2+Y^2-Z^2$, nên đường tròn xạ ảnh là $X^2+Y^2=Z^2$. Trong bản đồ $Z=1$ nó là đường tròn cũ. Các điểm ở vô cực của nó thỏa mãn $Z=0$ và $X^2+Y^2=0$. Trên $\mathbb{Q}$ hoặc $\mathbb{R}$ điều này buộc $X=Y=0$, không phải là một điểm, nên đường tròn không có điểm thực nào ở vô cực. Trên $\mathbb{C}$, đặt $X=1$: $Y^2=-1$ cho hai điểm $[1:i:0]$ và $[1:-i:0]$.

### Hai đường thẳng phân biệt cắt nhau tại đúng một điểm

:::definition Đường thẳng trong mặt phẳng xạ ảnh
Một **đường thẳng** trong $\mathbb{P}^2(F)$ là tập các điểm $[X:Y:Z]$ với $aX+bY+cZ=0$, trong đó $(a,b,c)\in F^3$ khác không. Các vectơ $(a,b,c)$ và $\lambda(a,b,c)$ với $\lambda\neq0$ cho cùng một đường thẳng.

Đường thẳng affine $ax+by+c=0$ được thuần nhất hóa thành $aX+bY+cZ=0$. Đường thẳng ở vô cực là $Z=0$, với $(a,b,c)=(0,0,1)$.

:::theorem Hai đường thẳng cắt nhau một lần
Hai đường thẳng phân biệt trong $\mathbb{P}^2(F)$ cắt nhau tại đúng một điểm.

:::proof Định lý hạng–số chiều hạt nhân
Gọi các vectơ hệ số của hai đường thẳng là $u=(a,b,c)$ và $u'=(a',b',c')$. Một điểm $[X:Y:Z]$ nằm trên cả hai khi và chỉ khi $(X,Y,Z)$ là một nghiệm khác không của $M(X,Y,Z)^T=0$, trong đó $M$ là ma trận $2\times3$ có các hàng $u$ và $u'$. Hai đường thẳng phân biệt, nên $u'$ không phải là một bội của $u$, và cả hai đều khác không. Do đó các hàng độc lập tuyến tính và $\operatorname{rank}M=2$. Theo [định lý hạng–số chiều hạt nhân](#rank), $\dim\ker M=3-2=1$. Hạt nhân là một đường thẳng qua gốc trong $F^3$, tức là đúng một điểm của $\mathbb{P}^2(F)$.

Để tìm điểm đó, dùng tích có hướng. Với $u=(a,b,c)$ và $u'=(a',b',c')$,

$$u\times u'=(bc'-cb',\ ca'-ac',\ ab'-ba').$$

Khai triển trực tiếp cho thấy $u\cdot(u\times u')=0$ và $u'\cdot(u\times u')=0$. Ba thành phần của $u\times u'$, sai khác dấu, là các [định thức con](#minors) cấp $2\times2$ của $M$, và có ít nhất một định thức con khác không khi $\operatorname{rank}M=2$. Vậy $u\times u'$ là một vectơ khác không trong hạt nhân, và nó cho giao điểm.

:::example Các đường thẳng song song cắt nhau ở vô cực
Các đường thẳng affine $y=2x$ và $y=2x+1$ song song và không cắt nhau trong $F^2$. Sau khi thuần nhất hóa, chúng là $2X-Y=0$ và $2X-Y+Z=0$, với $u=(2,-1,0)$ và $u'=(2,-1,1)$. Khi đó
$$u\times u'=\big((-1)(1)-(0)(-1),\ (0)(2)-(2)(1),\ (2)(-1)-(-1)(2)\big)=(-1,-2,0).$$
Giao điểm là $[-1:-2:0]=[1:2:0]$. Nó nằm trên đường thẳng ở vô cực, và nó là phương chung $(1,2)$ của hai đường thẳng, vốn có hệ số góc $2$.

Với hai đường thẳng cắt nhau trong bản đồ affine, lấy $x+y=1$ và $x-y=0$. Các vectơ của chúng là $(1,1,-1)$ và $(1,-1,0)$, và

$$(1,1,-1)\times(1,-1,0)=\big((1)(0)-(-1)(-1),\ (-1)(1)-(1)(0),\ (1)(-1)-(1)(1)\big)=(-1,-1,-2).$$

Vậy giao điểm là $[1:1:2]=[\tfrac12:\tfrac12:1]$, tức điểm affine $(\tfrac12,\tfrac12)$. Kiểm tra: $\tfrac12+\tfrac12=1$ và $\tfrac12-\tfrac12=0$.

### Một đường conic có điểm hữu tỉ là một đường thẳng xạ ảnh

Cho $C$ là đường tròn xạ ảnh $X^2+Y^2=Z^2$ trên $\mathbb{Q}$. Định nghĩa một ánh xạ từ $\mathbb{P}^1(\mathbb{Q})$ vào $C$ bởi

$$[m:n]\longmapsto[\,n^2-m^2:\ 2mn:\ n^2+m^2\,].$$

Ba thành phần đều thuần nhất bậc 2 theo $(m,n)$, nên nhân $(m,n)$ với $\lambda$ sẽ nhân cả ba với $\lambda^2$, và điểm ảnh không phụ thuộc vào đại diện được chọn. Các thành phần không bao giờ đồng thời bằng không, vì $n^2+m^2=0$ buộc $m=n=0$ trên $\mathbb{Q}$. Ảnh nằm trên $C$ nhờ đồng nhất thức $(n^2-m^2)^2+(2mn)^2=(n^2+m^2)^2$ trong bài giảng về đường conic.

Với $n\neq0$ ta có $[m:n]=[t:1]$ với $t=m/n$, và ảnh là $\left[\frac{1-t^2}{1+t^2}:\frac{2t}{1+t^2}:1\right]$, chính là phép tham số hóa theo hệ số góc trong bài giảng về đường conic. Điểm mới là $\infty=[1:0]$:

$$[1:0]\longmapsto[\,0-1:\ 0:\ 0+1\,]=[-1:0:1],$$

tức điểm affine $(-1,0)$. Điểm trước đây không có hệ số góc nay có hệ số góc $\infty$.

Ánh xạ ngược gửi một điểm $[X:Y:Z]$ của $C$ tới hệ số góc của nó nhìn từ $(-1,0)$, tức là $y/(x+1)=Y/(X+Z)$. Vì $Y^2=Z^2-X^2=(Z-X)(Z+X)$ trên $C$, cùng hệ số góc đó có thể viết là $(Z-X)/Y$. Vậy

$$[X:Y:Z]\longmapsto[\,Y:\ X+Z\,]=[\,Z-X:\ Y\,].$$

Hai biểu thức trùng nhau ở mọi nơi cả hai đều xác định, và chúng không bao giờ cùng thất bại: nếu $Y=0$, $X+Z=0$ và $Z-X=0$ thì $X=Y=Z=0$. Tại $[-1:0:1]$ biểu thức thứ nhất thất bại và biểu thức thứ hai cho $[2:0]=[1:0]$. Hợp thành với ánh xạ xuôi, $X+Z=2n^2$ và $Y=2mn$ cho $[2mn:2n^2]=[m:n]$ khi $n\neq0$, và $Z-X=2m^2$ cho $[2m^2:2mn]=[m:n]$ khi $m\neq0$. Vậy hai ánh xạ là các song ánh ngược nhau giữa $\mathbb{P}^1(\mathbb{Q})$ và $C(\mathbb{Q})$.

:::theorem Đường conic có một điểm
Cho $F$ là một trường trong đó $2\neq0$, và cho $C$ là một đường conic trên $F$ mà phương trình không phân tích được thành tích các đa thức bậc nhất trên bất kỳ trường lớn hơn nào (một đường conic như vậy được gọi là **trơn**; [bài giảng về đa tạp](#varieties) giải thích từ này). Nếu $C$ có một điểm $P$ với tọa độ trong $F$, thì phép chiếu từ $P$ cho một song ánh giữa $\mathbb{P}^1(F)$ và các điểm xạ ảnh của $C$ trên $F$. Cả ánh xạ lẫn ánh xạ ngược đều được cho bởi các đa thức thuần nhất, nên $C$ **đẳng cấu** với $\mathbb{P}^1$.

Chứng minh là lập luận đường thẳng của [bài giảng về đường conic](#conics), thực hiện trong $\mathbb{P}^2$: mỗi đường thẳng qua $P$ cắt $C$ tại thêm một điểm nữa, tiếp tuyến tại $P$ ứng với chính $P$, và trong tọa độ xạ ảnh không có hệ số góc nào bị thiếu. Ta phát biểu trường hợp tổng quát mà không chứng minh; xem Silverman–Tate, *Rational Points on Elliptic Curves*, Chương I. Một hệ quả trên trường hữu hạn: một đường conic trơn có một $\mathbb{F}_p$-điểm có số điểm xạ ảnh đúng bằng số điểm của $\mathbb{P}^1(\mathbb{F}_p)$, con số mà mục tiếp theo sẽ đếm.

### Đếm điểm trên trường hữu hạn

:::theorem Số điểm của mặt phẳng xạ ảnh
Với số nguyên tố $p$, $\mathbb{P}^1(\mathbb{F}_p)$ có $p+1$ điểm và $\mathbb{P}^2(\mathbb{F}_p)$ có $p^2+p+1$ điểm.

:::proof Đếm vectơ rồi chia
Có $p^3-1$ vectơ khác không trong $\mathbb{F}_p^3$. Mỗi điểm của $\mathbb{P}^2(\mathbb{F}_p)$ là tập các bội khác không $\lambda v$ của một vectơ khác không $v$. Có $p-1$ cách chọn $\lambda\neq0$, và chúng cho các vectơ khác nhau, vì $\lambda v=\mu v$ với $v\neq0$ buộc $\lambda=\mu$. Vậy mỗi điểm chứa đúng $p-1$ vectơ khác không, và số điểm là
$$\frac{p^3-1}{p-1}=p^2+p+1.$$
Cùng lập luận trong $\mathbb{F}_p^2$ cho $(p^2-1)/(p-1)=p+1$ điểm của $\mathbb{P}^1(\mathbb{F}_p)$.

Bản đồ affine cho cùng tổng số: $p^2$ điểm với $z\neq0$, cộng với đường thẳng ở vô cực, một bản sao của $\mathbb{P}^1(\mathbb{F}_p)$ có $p+1$ điểm.

Với $p=2$, vô hướng khác không duy nhất là $1$, nên mỗi điểm là một vectơ khác không của $\mathbb{F}_2^3$, và có $2^3-1=7$ điểm. Mỗi đường thẳng $aX+bY+cZ=0$ cũng được cho bởi một vectơ khác không $(a,b,c)$, nên có 7 đường thẳng, và mỗi đường thẳng có $2+1=3$ điểm. Cấu hình này được gọi là **mặt phẳng Fano**.

:::note Ký hiệu
$\#S$ là số phần tử của tập hữu hạn $S$. Nó có cùng nghĩa với $|S|$.

| $p$ | $\#\mathbb{P}^1(\mathbb{F}_p)$ | $\#\mathbb{P}^2(\mathbb{F}_p)$ |
|---|---|---|
| 2 | 3 | 7 |
| 3 | 4 | 13 |
| 5 | 6 | 31 |
| 7 | 8 | 57 |

:::check
Mặt phẳng xạ ảnh $\mathbb{P}^2(\mathbb{F}_3)$ có bao nhiêu điểm?
Đếm các vectơ khác không trong $\mathbb{F}_3^3$ rồi chia cho số vô hướng khác không.
Có $3^3-1=26$ vectơ khác không và $2$ vô hướng khác không, nên $26/2=13=9+3+1$.
13

:::exercise
Tìm giao điểm trong $\mathbb{P}^2(\mathbb{Q})$ của các đường thẳng affine $x+2y=3$ và $2x+4y=1$, và giải thích kết quả.
Thuần nhất hóa cả hai phương trình và lấy tích có hướng của các vectơ hệ số.
Hai đường thẳng là $X+2Y-3Z=0$ và $2X+4Y-Z=0$, với các vectơ $(1,2,-3)$ và $(2,4,-1)$. Tích có hướng là $\big((2)(-1)-(-3)(4),\ (-3)(2)-(1)(-1),\ (1)(4)-(2)(2)\big)=(10,-5,0)$, nên giao điểm là $[10:-5:0]=[2:-1:0]$. Kiểm tra: $2+2(-1)-0=0$ và $2\cdot2+4(-1)-0=0$. Điểm này nằm trên đường thẳng ở vô cực vì cả hai đường thẳng affine đều có hệ số góc $-\tfrac12$ và song song; $(2,-1)$ là phương chung của chúng.

:::exercise
Trên $\mathbb{F}_5$, tính ảnh của mỗi điểm trong sáu điểm của $\mathbb{P}^1(\mathbb{F}_5)$ qua $[m:n]\mapsto[n^2-m^2:2mn:n^2+m^2]$, và kiểm tra rằng ta thu được sáu điểm khác nhau của $X^2+Y^2=Z^2$.
Dùng các điểm $[1:0]$ và $[m:1]$ với $m=0,1,2,3,4$, rút gọn modulo 5, và nhân với một vô hướng để tọa độ khác không cuối cùng trở nên đơn giản.
$[1:0]\mapsto[-1:0:1]=[4:0:1]$. $[0:1]\mapsto[1:0:1]$. $[1:1]\mapsto[0:2:2]=[0:1:1]$. $[2:1]\mapsto[1-4:4:5]=[2:4:0]=[1:2:0]$. $[3:1]\mapsto[1-9:6:10]=[2:1:0]=[1:3:0]$ (nhân với 3). $[4:1]\mapsto[1-16:8:17]=[0:3:2]=[0:4:1]$ (nhân với 3). Sáu điểm này khác nhau. Bốn điểm affine là $(4,0),(1,0),(0,1),(0,4)$, các nghiệm của $x^2+y^2=1$ trong $\mathbb{F}_5$; hai điểm ở vô cực là $[1:2:0]$ và $[1:3:0]$, tại đó $X^2+Y^2=0$ vì $2^2=4\equiv-1$ và $3^2=9\equiv-1$. Điều này khớp với số đếm $5+1=6$ từ định lý về đường conic có một điểm.

### Tóm tắt

- $\mathbb{P}^n(F)$ là tập các đường thẳng qua gốc tọa độ trong $F^{n+1}$, viết bằng tọa độ thuần nhất $[x_0:\dots:x_n]$ sai khác một vô hướng khác không.
- $\mathbb{P}^2(F)$ là mặt phẳng affine $z\neq0$ cùng với đường thẳng ở vô cực $z=0$; thuần nhất hóa $x^2+y^2=1$ cho $X^2+Y^2=Z^2$.
- Hai đường thẳng phân biệt cắt nhau tại đúng một điểm, theo định lý hạng–số chiều hạt nhân; tích có hướng tìm ra điểm đó, và các đường thẳng song song cắt nhau ở vô cực.
- Một đường conic trơn có một điểm thì đẳng cấu với $\mathbb{P}^1$; với đường tròn, $[1:0]$ được gửi tới điểm $(-1,0)$ vốn không có hệ số góc.
- $\mathbb{P}^2(\mathbb{F}_p)$ có $p^2+p+1$ điểm và $\mathbb{P}^1(\mathbb{F}_p)$ có $p+1$ điểm.

Bài giảng tiếp theo, về [đa tạp](#varieties), dùng các đa thức thuần nhất và các điểm ở vô cực để định nghĩa đa tạp xạ ảnh.

## Đa tạp affine và đa tạp xạ ảnh | varieties | Affine and projective varieties | Established

[Bài giảng về phương trình](#equations) đã viết $X(K)$ cho tập nghiệm của một hệ phương trình đa thức trong một hệ số $K$, và gọi một tập nghiệm như vậy một cách không chính thức là một đa tạp affine. Bài giảng này làm cho định nghĩa đó chính xác, bổ sung phiên bản xạ ảnh của nó bằng tọa độ thuần nhất của [không gian xạ ảnh](#projective), và giới thiệu hai công cụ được dùng trong suốt phần còn lại của chặng: điểm trơn và điểm kỳ dị, và phép đếm giao điểm của Bézout.

### Đa tạp affine

Cho $F$ là một trường và cho $F[x_1,\dots,x_n]$ là vành các đa thức $n$ biến với hệ số trong $F$.

:::definition Đa tạp affine
Với các đa thức $f_1,\dots,f_m\in F[x_1,\dots,x_n]$, **đa tạp affine** (affine variety) mà chúng xác định là
$$V(f_1,\dots,f_m)=\{a\in F^n : f_1(a)=\dots=f_m(a)=0\}\subseteq F^n.$$
Đó là tập các không điểm chung của các $f_i$.

Các ví dụ trong mặt phẳng $F^2$, với các biến $x,y$:

- $V(y-2x-1)$ là một đường thẳng.
- $V(x^2+y^2-1)$ là đường tròn trong [bài giảng về đường conic](#conics).
- $V(x,y)=\{(0,0)\}$ là một điểm duy nhất.
- $V(xy)$ là hợp của hai trục tọa độ. Trong một trường, $ab=0$ buộc $a=0$ hoặc $b=0$, nên $xy=0$ khi và chỉ khi $x=0$ hoặc $y=0$. Do đó $V(xy)=V(x)\cup V(y)$.

Ví dụ cuối là một trường hợp của hai quy tắc tổng quát. Với các đa thức $f$ và $g$,

$$V(f)\cap V(g)=V(f,g),\qquad V(f)\cup V(g)=V(fg).$$

Quy tắc thứ nhất đúng theo định nghĩa; quy tắc thứ hai đúng vì $f(a)g(a)=0$ khi và chỉ khi $f(a)=0$ hoặc $g(a)=0$.

:::example Đường bậc ba xoắn
Trong $F^3$ với các biến $x,y,z$, cho $W=V(y-x^2,\ z-x^3)$. Nếu $(a,b,c)\in W$ thì $b=a^2$ và $c=a^3$, nên điểm đó là $(t,t^2,t^3)$ với $t=a$. Ngược lại, mọi $(t,t^2,t^3)$ đều thỏa mãn cả hai phương trình. Vậy
$$W=\{(t,t^2,t^3): t\in F\}.$$
Đó là một đường cong trong không gian, được cắt ra bởi hai phương trình. Nó được gọi là **đường bậc ba xoắn** (twisted cubic).

### Iđêan của một tập điểm

Câu hỏi ngược lại là: những đa thức nào triệt tiêu trên một tập điểm cho trước?

:::definition Iđêan của một tập
Với một tập con $S\subseteq F^n$, **iđêan của $S$** là
$$I(S)=\{f\in F[x_1,\dots,x_n]: f(a)=0\text{ for every }a\in S\}.$$

$I(S)$ là một [iđêan](#rings) của vành đa thức: nếu $f$ và $g$ triệt tiêu trên $S$ thì $f+g$ cũng vậy, và $hf$ cũng vậy với mọi đa thức $h$.

:::example Trục $x$ trên $\mathbb{Q}$
Cho $S=V(y)\subseteq\mathbb{Q}^2$, tức trục $x$. Viết một đa thức dưới dạng $f(x,y)=f(x,0)+y\,g(x,y)$ (gom các số hạng không chứa $y$; mọi số hạng còn lại đều có thừa số $y$). Nếu $f$ triệt tiêu trên $S$ thì $f(a,0)=0$ với mọi $a\in\mathbb{Q}$. Khi đó đa thức một biến $f(x,0)$ có vô hạn nghiệm. Một đa thức khác không bậc $d$ có nhiều nhất $d$ nghiệm ([đa thức](#polynomials)), nên $f(x,0)$ là đa thức không và $f=y\,g$. Do đó $I(S)=(y)$, tập các bội của $y$.

Trên một trường hữu hạn, cùng một tập có thể có thêm những đa thức triệt tiêu. Trong $\mathbb{F}_3$ ta có $0^3-0=0$, $1^3-1=0$ và $2^3-2=6\equiv0$. Vậy $x^3-x$ triệt tiêu tại mọi điểm của $\mathbb{F}_3^2$, mặc dù nó không phải là đa thức không. Xét như các tập hợp, $V(x^3-x)=V(0)=\mathbb{F}_3^2$.

Trên $\mathbb{R}$, các tập $V(x^2+y^2+1)$ và $V(1)$ đều rỗng. Trên $\mathbb{C}$, tập thứ nhất chứa $(i,0)$ còn tập thứ hai vẫn rỗng. Một tập điểm trên một trường có thể làm mất thông tin mà các phương trình vẫn giữ. Đây là lý do hình học số học làm việc với các phương trình và tính giá trị của chúng trên nhiều trường.

:::note Định lý không điểm của Hilbert (Nullstellensatz)
Trên một trường đóng đại số như $\mathbb{C}$, phương trình và tập điểm tương ứng với nhau tốt: $V(f_1,\dots,f_m)$ rỗng khi và chỉ khi $1=h_1f_1+\dots+h_mf_m$ với các đa thức $h_i$ nào đó. Ta phát biểu điều này mà không chứng minh; xem Cox–Little–O'Shea, *Ideals, Varieties, and Algorithms*, Chương 4.

### Đa tạp xạ ảnh và số chiều

Một đa thức là **thuần nhất bậc $d$** nếu mọi đơn thức trong nó có tổng bậc bằng $d$. Với $G$ như vậy, $G(\lambda x_0,\dots,\lambda x_n)=\lambda^dG(x_0,\dots,x_n)$, nên việc $G$ có triệt tiêu tại một điểm của $\mathbb{P}^n(F)$ hay không không phụ thuộc vào tọa độ thuần nhất được chọn.

:::definition Đa tạp xạ ảnh
Với các đa thức thuần nhất $G_1,\dots,G_m\in F[x_0,\dots,x_n]$, **đa tạp xạ ảnh** (projective variety) mà chúng xác định là tập các điểm $[a_0:\dots:a_n]\in\mathbb{P}^n(F)$ với $G_1(a)=\dots=G_m(a)=0$.

Thuần nhất hóa một phương trình affine, như trong [bài giảng về không gian xạ ảnh](#projective), cho một đa tạp xạ ảnh mà các điểm của nó trong bản đồ $Z\neq0$ là các điểm affine, cùng với một số điểm ở vô cực.

:::example Một đường cong bậc ba ở vô cực
Đường cong affine $y^2=x^3-x$ có bậc 3. Thuần nhất hóa $y^2-x^3+x$ cho $Y^2Z-X^3+XZ^2$, nên đường cong xạ ảnh là $Y^2Z=X^3-XZ^2$. Tại $Z=0$ phương trình trở thành $0=X^3$, nên $X=0$. Khi đó $Y\neq0$, và điểm ở vô cực duy nhất là $[0:1:0]$. Điểm ở vô cực duy nhất này sẽ trở thành phần tử đơn vị của luật nhóm trong [bài giảng về đường cong elliptic](#elliptic).

**Số chiều**, một cách không chính thức, đếm số hướng độc lập mà ta có thể di chuyển bên trong đa tạp. Một điểm có số chiều 0. Một đường thẳng, một đường conic, $V(xy)$ và đường bậc ba xoắn là các đường cong, có số chiều 1. Một mặt phẳng $V(z)$ hoặc một mặt cầu $V(x^2+y^2+z^2-1)$ trong $F^3$ là một mặt, có số chiều 2. Ở đây mỗi phương trình làm giảm số chiều đi một, nhưng đây là một chỉ dẫn, không phải một quy tắc: trên $\mathbb{R}$, một phương trình duy nhất $x^2+y^2=0$ trong mặt phẳng chỉ xác định điểm $(0,0)$. Một lý thuyết chính xác về số chiều có trong Cox–Little–O'Shea, Chương 9.

### Một đa tạp, nhiều trường điểm

Giả sử các $f_i$ có hệ số nguyên. Khi đó $V$ có thể được tính trên mọi trường: trên $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$, và, sau khi rút gọn các hệ số modulo $p$, trên $\mathbb{F}_p$. Ta viết $V(K)$ cho tập các điểm có tọa độ trong $K$. Vì $\mathbb{Q}\subseteq\mathbb{R}\subseteq\mathbb{C}$,

$$V(\mathbb{Q})\subseteq V(\mathbb{R})\subseteq V(\mathbb{C}).$$

So sánh các tập điểm của một hệ phương trình trên tất cả các trường này là ý tưởng trung tâm của hình học số học. Bảng dưới so sánh hai đường tròn. Các số đếm trên trường hữu hạn được tính bằng cách bình phương mọi thặng dư: các số chính phương là $\{0,1\}$ modulo 3 và $\{0,1,4\}$ modulo 5.

| | $x^2+y^2=1$ | $x^2+y^2=3$ |
|---|---|---|
| $V(\mathbb{Q})$ | vô hạn | rỗng |
| $V(\mathbb{R})$ | đường tròn bán kính $1$ | đường tròn bán kính $\sqrt3$ |
| $V(\mathbb{F}_3)$ | $(0,\pm1),(\pm1,0)$: 4 điểm | $(0,0)$: 1 điểm |
| $V(\mathbb{F}_5)$ | $(0,\pm1),(\pm1,0)$: 4 điểm | $(\pm2,\pm2)$: 4 điểm |

Với $x^2+y^2=3$ trên $\mathbb{F}_5$, cách duy nhất để viết $3$ thành tổng hai số chính phương từ $\{0,1,4\}$ là $4+4=8\equiv3$, nên $x,y\in\{2,3\}=\{\pm2\}$. Trên $\mathbb{F}_3$ phương trình trở thành $x^2+y^2=0$, và vì $-1\equiv2$ không phải là số chính phương modulo 3, chỉ còn lại $(0,0)$. Phép rút gọn modulo 3 không còn là một đường tròn: số nguyên tố 3 chia hết hệ số $3$. [Bài giảng địa phương–toàn cục](#localglobal) giải thích tập rỗng $V(\mathbb{Q})$ của đường cong này bằng $\mathbb{Q}_3$, và [bài giảng đếm điểm trên trường hữu hạn](#finitepoints) nghiên cứu $\#V(\mathbb{F}_p)$ một cách có hệ thống.

### Điểm kỳ dị và định lý Bézout

:::note Ký hiệu
$\frac{\partial f}{\partial x}$ là **đạo hàm riêng**: lấy đạo hàm của $f$ theo $x$ và coi $y$ là hằng số. Với $f=x^2y+y^3$ ta được $\frac{\partial f}{\partial x}=2xy$ và $\frac{\partial f}{\partial y}=x^2+3y^2$. Viết $(P)$ phía sau nghĩa là tính giá trị tại điểm $P$.

:::definition Điểm kỳ dị
Cho $f(x,y)$ là một đa thức khác hằng và $C=V(f)$ là đường cong phẳng mà nó xác định. Một điểm $P$ của $C$ là **kỳ dị** (singular) nếu
$$\frac{\partial f}{\partial x}(P)=\frac{\partial f}{\partial y}(P)=0.$$
Ngược lại $P$ là **trơn** (smooth), và $C$ có tiếp tuyến $\frac{\partial f}{\partial x}(P)(x-a)+\frac{\partial f}{\partial y}(P)(y-b)=0$ tại $P=(a,b)$. Đường cong là **trơn** nếu nó không có điểm kỳ dị nào với tọa độ trong $\mathbb{C}$ (hoặc, với một đường cong trên $\mathbb{F}_p$, trong bất kỳ trường nào chứa $\mathbb{F}_p$).

:::example Một điểm lùi và một đường bậc ba trơn
Với $f=y^2-x^3$: $\partial f/\partial x=-3x^2$ và $\partial f/\partial y=2y$. Cả hai chỉ cùng triệt tiêu tại $x=0,y=0$, và $(0,0)$ nằm trên đường cong, vì $0^2=0^3$. Vậy $y^2=x^3$ có đúng một điểm kỳ dị, là gốc tọa độ, nơi đường cong có một mũi nhọn gọi là **điểm lùi** (cusp).
Với $f=y^2-x^3+x$: $\partial f/\partial x=-3x^2+1$ và $\partial f/\partial y=2y$. Một điểm kỳ dị cần $y=0$, rồi $x^3-x=0$ để nằm trên đường cong, nên $x\in\{0,1,-1\}$. Tại các giá trị này, $-3x^2+1$ bằng $1$, $-2$, $-2$, đều khác không. Vậy $y^2=x^3-x$ trơn trên $\mathbb{C}$, và trên mọi $\mathbb{F}_p$ với $p\neq2$.

Thêm hai trường hợp: đường tròn $x^2+y^2-1$ có các đạo hàm riêng $2x$ và $2y$, chúng chỉ cùng triệt tiêu tại $(0,0)$, không nằm trên đường tròn, nên đường tròn trơn. Các trục $xy$ có các đạo hàm riêng $y$ và $x$, nên giao điểm $(0,0)$ là điểm kỳ dị.

:::theorem Định lý Bézout
Cho $C$ và $D$ là các đường cong phẳng xạ ảnh bậc $d$ và $e$ trên một trường đóng đại số như $\mathbb{C}$, không có thành phần chung. Khi đó $C$ và $D$ cắt nhau tại đúng $de$ điểm, tính cả bội.

Ta phát biểu điều này mà không chứng minh; xem Cox–Little–O'Shea, Chương 8. Cả ba điều kiện đều cần thiết, như một đường thẳng ($d=1$) cắt đường tròn $x^2+y^2=1$ ($e=2$) cho thấy:

- Đường thẳng $y=x+1$ cho $x^2+(x+1)^2=1$, nên $2x^2+2x=0$ và $x\in\{0,-1\}$. Hai điểm là $(0,1)$ và $(-1,0)$, và $1\cdot2=2$.
- Đường thẳng $y=1$ cho $x^2=0$, một nghiệm kép. Tiếp điểm $(0,1)$ được tính với **bội** 2.
- Đường thẳng $y=2$ cho $x^2=-3$. Không có điểm thực nào, nhưng trên $\mathbb{C}$ có hai điểm: $(\pm i\sqrt3,2)$. Cần tính đóng đại số.
- Đường thẳng ở vô cực $Z=0$ hoàn toàn không gặp mặt phẳng affine, nhưng vẫn cắt $X^2+Y^2=Z^2$ tại $[1:i:0]$ và $[1:-i:0]$. Cần không gian xạ ảnh.

:::check
Đường cong $y^2=x^2(x+1)$ có bao nhiêu điểm kỳ dị trên $\mathbb{C}$?
Đặt $f=y^2-x^3-x^2$ và giải $\partial f/\partial x=\partial f/\partial y=0$, rồi kiểm tra nghiệm nào nằm trên đường cong.
$\partial f/\partial y=2y=0$ cho $y=0$, và $\partial f/\partial x=-3x^2-2x=-x(3x+2)=0$ cho $x=0$ hoặc $x=-2/3$. Điểm $(0,0)$ nằm trên đường cong; tại $x=-2/3$ ta sẽ cần $0=\tfrac49\cdot\tfrac13=\tfrac4{27}$, điều này sai. Vậy có đúng một điểm kỳ dị, là gốc tọa độ.
1

:::exercise
Tìm mọi giao điểm của $x^2+y^2=1$ và $x^2-y^2=0$ trên $\mathbb{Q}$ và trên $\mathbb{R}$, và so sánh với định lý Bézout.
Cộng hai phương trình để tìm $x^2$, rồi dùng $y=\pm x$.
Cộng lại ta được $2x^2=1$, nên $x=\pm\tfrac{1}{\sqrt2}$, và $x^2-y^2=0$ cho $y=\pm x$. Trên $\mathbb{R}$ có bốn điểm $(\pm\tfrac1{\sqrt2},\pm\tfrac1{\sqrt2})$ với cả bốn cách chọn dấu; mỗi điểm là một giao điểm đơn, và $2\cdot2=4$ khớp với định lý Bézout. Trên $\mathbb{Q}$ không có điểm nào, vì $x^2=\tfrac12$ không có nghiệm hữu tỉ ($\sqrt2$ là số vô tỉ). Cùng một cặp đa tạp có 4 điểm thực và 0 điểm hữu tỉ.

:::exercise
Tìm mọi điểm kỳ dị của đường cong $x^3+y^3=3xy$ trên $\mathbb{C}$.
Đặt $f=x^3+y^3-3xy$. Các đạo hàm riêng cho $y=x^2$ và $x=y^2$.
$\partial f/\partial x=3x^2-3y$ và $\partial f/\partial y=3y^2-3x$, nên $y=x^2$ và $x=y^2=x^4$. Do đó $x=0$ hoặc $x^3=1$. Nếu $x=0$ thì $y=0$, và $(0,0)$ nằm trên đường cong, nên nó là điểm kỳ dị. Nếu $x^3=1$ thì $y=x^2$ thỏa mãn $y^3=x^6=1$ và $xy=x^3=1$, nên $f=1+1-3=-1\neq0$ và các điểm này không nằm trên đường cong. Điểm kỳ dị duy nhất là $(0,0)$.

### Tóm tắt

- Một đa tạp affine $V(f_1,\dots,f_m)\subseteq F^n$ là tập các không điểm chung của các đa thức; $V(f)\cup V(g)=V(fg)$ và $V(f)\cap V(g)=V(f,g)$.
- Iđêan $I(S)$ gồm các đa thức triệt tiêu trên $S$; trên một trường hữu hạn, như $x^3-x$ trên $\mathbb{F}_3$, một tập điểm có thể che giấu những phương trình khác không.
- Các đa thức thuần nhất xác định đa tạp xạ ảnh; $y^2=x^3-x$ có điểm ở vô cực duy nhất $[0:1:0]$.
- Một hệ phương trình có các tập điểm $V(\mathbb{Q})\subseteq V(\mathbb{R})\subseteq V(\mathbb{C})$ và $V(\mathbb{F}_p)$; so sánh chúng là cốt lõi của hình học số học.
- Điểm kỳ dị là nơi mọi đạo hàm riêng triệt tiêu; định lý Bézout đếm $de$ giao điểm trên một trường đóng đại số, trong không gian xạ ảnh, tính cả bội.

Bài giảng tiếp theo, về [nguyên lý địa phương–toàn cục](#localglobal), so sánh $V(\mathbb{Q})$ với các điểm trên $\mathbb{R}$ và trên mọi $\mathbb{Q}_p$.

## Nguyên lý địa phương–toàn cục | localglobal | Local–global principle | Established

[Bài giảng về đường conic](#conics) đã chỉ ra rằng một đường conic có một điểm hữu tỉ thì có vô hạn điểm. Bài giảng này hỏi làm thế nào để quyết định có tồn tại điểm hữu tỉ đầu tiên hay không. Câu trả lời cho các phương trình bậc hai là định lý Hasse–Minkowski: một nghiệm hữu tỉ tồn tại khi và chỉ khi các nghiệm thực và $p$-adic tồn tại. Nó dựa trên các [bổ sung đầy đủ](#qp) $\mathbb{R}$ và $\mathbb{Q}_p$ của $\mathbb{Q}$.

### Tính giải được địa phương

Theo [định lý Ostrowski](#ostrowski), mọi giá trị tuyệt đối không tầm thường trên $\mathbb{Q}$ đều tương đương với giá trị tuyệt đối thông thường hoặc với một giá trị tuyệt đối $p$-adic. Làm đầy đủ $\mathbb{Q}$ theo từng giá trị tuyệt đối đó cho $\mathbb{R}$ và các trường $\mathbb{Q}_2,\mathbb{Q}_3,\mathbb{Q}_5,\dots$. Chúng được gọi là các **trường địa phương** (local fields) của $\mathbb{Q}$, còn bản thân $\mathbb{Q}$ được gọi là **toàn cục** (global).

:::definition Tính giải được địa phương
Một hệ phương trình đa thức với hệ số hữu tỉ được gọi là **giải được địa phương** (locally solvable) nếu nó có một nghiệm trong $\mathbb{R}$ và một nghiệm trong $\mathbb{Q}_p$ với mọi số nguyên tố $p$. Đối với một phương trình thuần nhất, "nghiệm" nghĩa là một nghiệm khác nghiệm toàn không.

:::note Ký hiệu
$P\Longrightarrow Q$ nói rằng nếu $P$ đúng thì $Q$ đúng. Nó không khẳng định gì theo chiều ngược lại. Mũi tên ngắn $P\Rightarrow Q$ có cùng nghĩa.

Vì $\mathbb{Q}\subset\mathbb{R}$ và $\mathbb{Q}\subset\mathbb{Q}_p$, mọi nghiệm hữu tỉ đều là một nghiệm địa phương tại mọi chỗ. Vậy:

$$\text{solvable over }\mathbb{Q}\ \Longrightarrow\ \text{locally solvable}.$$

**Nguyên lý địa phương–toàn cục** (local–global principle) cho một họ phương trình là phép kéo theo ngược lại. Nó đúng với một số họ và sai với những họ khác.

### Thuần nhất hóa trước

Đối với một đường conic, thuận tiện là làm việc với một phương trình thuần nhất. Phương trình affine $x^2+y^2=3$ trở thành dạng toàn phương

$$Q(x,y,z)=x^2+y^2-3z^2.$$

Một nghiệm hữu tỉ $(x,y)$ của phương trình affine cho không điểm $(x,y,1)$ của $Q$. Ngược lại, một không điểm hữu tỉ $(x,y,z)$ của $Q$ với $z\neq0$ cho nghiệm $(x/z,y/z)$. Một không điểm với $z=0$ sẽ thỏa $x^2+y^2=0$, điều mà trên $\mathbb{Q}$ buộc $x=y=0$. Vậy phương trình affine có một điểm hữu tỉ khi và chỉ khi $Q$ có một không điểm hữu tỉ khác không.

Một phương trình thuần nhất có thể được co giãn. Nếu $(x,y,z)$ là một không điểm khác không trong $\mathbb{Q}_p$, nhân nó với một lũy thừa của $p$ sao cho mọi tọa độ nằm trong $\mathbb{Z}_p$ và ít nhất một tọa độ không chia hết cho $p$. Ta gọi một không điểm như vậy là **nguyên thủy** (primitive).

### Ví dụ chi tiết: $x^2+y^2-3z^2$ không có không điểm trong $\mathbb{Q}_3$

:::example Không có không điểm 3-adic
Giả sử $(x,y,z)$ là một không điểm nguyên thủy trong $\mathbb{Z}_3$. Rút gọn $x^2+y^2=3z^2$ modulo 3. Vế phải bằng $0$. Các bình phương modulo 3 là $0$ và $1$, và $0+0$ là tổng duy nhất của hai số trong đó bằng $0$. Vậy $x\equiv y\equiv0\pmod 3$. Khi đó $x^2+y^2$ chia hết cho 9, nên $3z^2$ chia hết cho 9 và $z^2$ chia hết cho 3. Do đó $z\equiv0\pmod3$. Cả ba tọa độ đều chia hết cho 3, mâu thuẫn với tính nguyên thủy.

Đây là cùng phép tính như trong [bài giảng về phương trình](#equations), nay được thực hiện trong $\mathbb{Z}_3$ thay vì $\mathbb{Z}$. Nó cho thấy vật cản đối với điểm hữu tỉ trên $x^2+y^2=3$ mang tính địa phương: nó đã hiện ra tại chỗ $3$. Chỗ thực không cho vật cản nào, vì $(\sqrt3,0,1)$ là một không điểm thực.

### Định lý Hasse–Minkowski

:::theorem Hasse–Minkowski
Cho $Q(x_1,\dots,x_n)=\sum_{i,j}a_{ij}x_ix_j$ là một dạng toàn phương với hệ số hữu tỉ và định thức khác không. Khi đó $Q$ có một không điểm khác không trong $\mathbb{Q}^n$ khi và chỉ khi nó có một không điểm khác không trong $\mathbb{R}^n$ và trong $\mathbb{Q}_p^n$ với mọi số nguyên tố $p$.

Ta phát biểu định lý này mà không chứng minh. Một chứng minh đầy đủ có trong J.-P. Serre, *A Course in Arithmetic* (Giáo trình số học), Chương IV. Chiều "hữu tỉ kéo theo địa phương" là lập luận bao hàm ở trên. Chiều còn lại là nội dung cốt lõi của định lý.

Định lý đòi hỏi vô hạn phép kiểm tra, mỗi số nguyên tố một phép. Đối với một dạng tam biến chéo, chỉ hữu hạn số nguyên tố là đáng kể.

:::note Chỉ cần kiểm tra hữu hạn số nguyên tố
Cho $Q=ax^2+by^2+cz^2$ với $a,b,c$ là các số nguyên khác không, và cho $p$ là một số nguyên tố lẻ không chia hết số nào trong chúng. Một dạng ba biến trên $\mathbb{Z}/p$ có một không điểm khác không (định lý Chevalley–Warning; xem Serre, Chương I). Tại không điểm đó, một tọa độ nào đó, chẳng hạn $x$, khác không modulo $p$, nên đạo hàm riêng $2ax$ khác không modulo $p$. [Bổ đề Hensel](#hensel), áp dụng cho $x$ với $y,z$ cố định, nâng không điểm lên $\mathbb{Z}_p$. Vậy chỉ cần xem xét $p=2$ và các số nguyên tố chia hết $abc$, cùng với $\mathbb{R}$.

Với $x^2+y^2-3z^2$ danh sách này là $\mathbb{R}$, $\mathbb{Q}_2$ và $\mathbb{Q}_3$. Ví dụ trên đã thất bại tại $\mathbb{Q}_3$, nên theo bất kỳ chiều nào của định lý cũng không có điểm hữu tỉ.

### Một phản ví dụ bậc ba

Nguyên lý địa phương–toàn cục là một tính chất của các dạng toàn phương. Nó không mở rộng được cho mọi phương trình.

:::theorem Phương trình bậc ba của Selmer (trích dẫn)
Phương trình
$$3x^3+4y^3+5z^3=0$$
có nghiệm khác không trong $\mathbb{R}$ và trong $\mathbb{Q}_p$ với mọi số nguyên tố $p$, nhưng không có nghiệm hữu tỉ khác không.

Ta phát biểu điều này như một sự kiện được trích dẫn. Nó được E. S. Selmer chứng minh (1951). Phần hữu tỉ đòi hỏi các phương pháp vượt xa khóa học này; nó được thảo luận trong các sách về đường cong elliptic và phương trình Diophantine.

Các nghiệm thực dễ tìm: mọi số thực đều có căn bậc ba thực, nên với $y=1,z=0$ ta có thể lấy $x=-(4/3)^{1/3}$. Bài tập thứ hai tìm một nghiệm 7-adic. Việc chứng minh tính giải được địa phương tại mọi số nguyên tố và sự vắng mặt của nghiệm hữu tỉ đòi hỏi nhiều công sức hơn hẳn, và ta không thử làm điều đó.

| Phương trình | Nghiệm địa phương | Nghiệm hữu tỉ | Nguyên lý |
|---|---|---|---|
| $x^2+y^2-3z^2$ | không có trong $\mathbb{Q}_3$ | không có | nhất quán |
| $x^2+y^2-z^2$ | có ở mọi nơi | $(3,4,5)$ | nhất quán |
| $3x^3+4y^3+5z^3$ | có ở mọi nơi (trích dẫn) | không có (trích dẫn) | thất bại |

:::check
Dạng $x^2+y^2-7z^2$ có không điểm khác không trong $\mathbb{Q}_7$ không? Trả lời có hoặc không.
Lặp lại lập luận 3-adic với các bình phương modulo 7, là $0,1,2,4$.
Vì $-1\equiv6$ không phải là bình phương modulo 7, $x^2+y^2\equiv0$ buộc $x\equiv y\equiv0$. Khi đó $49\mid7z^2$, nên $7\mid z$, mâu thuẫn với tính nguyên thủy. Vậy không có không điểm.
no|không

:::exercise
Chứng minh rằng $x^2+y^2-3z^2$ cũng không có không điểm khác không trong $\mathbb{Q}_2$.
Lấy một không điểm nguyên thủy trong $\mathbb{Z}_2$ và dùng các bình phương modulo 4. Một phần tử của $\mathbb{Z}_2$ là lẻ nếu nó không chia hết cho 2, và khi đó bình phương của nó bằng $1$ modulo 4.
Các bình phương trong $\mathbb{Z}_2$ bằng $0$ hoặc $1$ modulo 4, nên $x^2+y^2$ bằng $0$, $1$ hoặc $2$ modulo 4. Nếu $z$ lẻ thì $3z^2\equiv3\pmod 4$, điều không thể xảy ra. Nếu $z$ chẵn thì $3z^2\equiv0\pmod4$, buộc $x$ và $y$ đều chẵn, nên cả ba đều chẵn, mâu thuẫn với tính nguyên thủy. (Đây là chứng minh modulo 4 từ bài giảng về phương trình, thực hiện trong $\mathbb{Z}_2$.)

:::exercise
Tìm một nghiệm khác không của $3x^3+4y^3+5z^3\equiv0\pmod 7$ và giải thích vì sao nó nâng lên thành một nghiệm trong $\mathbb{Z}_7$.
Thử $z=0$ và $x=y=1$. Sau đó cố định $y$ và $z$ rồi áp dụng bổ đề Hensel cho $x$.
Tại $(1,1,0)$ giá trị là $3+4=7\equiv0\pmod7$. Cố định $y=1,z=0$ và đặt $g(x)=3x^3+4$. Khi đó $g(1)\equiv0$ và $g'(1)=9\equiv2\not\equiv0\pmod 7$, nên bổ đề Hensel cho $x\in\mathbb{Z}_7$ với $x\equiv1$ và $g(x)=0$. Như vậy $(x,1,0)$ là một nghiệm khác không trong $\mathbb{Z}_7$.

### Tóm tắt

- Một nghiệm hữu tỉ là một nghiệm trong $\mathbb{R}$ và trong mọi $\mathbb{Q}_p$; nguyên lý địa phương–toàn cục là chiều đảo.
- Với các phương trình thuần nhất, co giãn một không điểm $p$-adic thành một không điểm nguyên thủy trước khi rút gọn modulo $p$.
- $x^2+y^2-3z^2$ không có không điểm trong $\mathbb{Q}_3$ (hay $\mathbb{Q}_2$), điều này giải thích vì sao $x^2+y^2=3$ không có điểm hữu tỉ.
- Hasse–Minkowski: với các dạng toàn phương, tính giải được địa phương kéo theo tính giải được hữu tỉ (Serre, *A Course in Arithmetic*, Chương IV).
- Phương trình bậc ba của Selmer $3x^3+4y^3+5z^3=0$ giải được địa phương nhưng không có nghiệm hữu tỉ, nên nguyên lý thất bại với phương trình bậc ba.

Các bổ sung đầy đủ $\mathbb{R},\mathbb{Q}_2,\mathbb{Q}_3,\dots$ ứng với các [chỗ](#places) của $\mathbb{Q}$. Có thể đặt cùng câu hỏi địa phương–toàn cục trên một [trường số](#trace) như $\mathbb{Q}(\sqrt2)$, dùng mọi chỗ của nó. Với phương trình bậc hai, câu trả lời giống như trên $\mathbb{Q}$ (Hasse). Bài giảng tiếp theo đếm điểm trên trường hữu hạn.

## Đếm điểm trên trường hữu hạn | finitepoints | Counting points over finite fields | Established

[Bài đa tạp](#varieties) đã xét các điểm của cùng một hệ phương trình trên những trường khác nhau. Bài này đếm các điểm trên trường hữu hạn $\mathbb{F}_p$, nơi số điểm là một số hữu hạn. Ta đếm chính xác số điểm của đường tròn $x^2+y^2=1$ bằng [ký hiệu Legendre](#quadres), đếm một đường cong bậc ba bằng bảng, phát biểu cận Hasse, và giải thích vì sao số điểm bằng không chứng minh rằng không có điểm hữu tỉ, bổ sung cho [nguyên lý địa phương–toàn cục](#localglobal).

### Điểm trên một trường hữu hạn

:::definition Điểm trên F_p
Cho $f(x,y)$ là đa thức hệ số nguyên và $p$ là số nguyên tố. Các **$\mathbb{F}_p$-điểm** của đường cong afin $f=0$ là các cặp $(x,y)\in\mathbb{F}_p^2$ với $f(x,y)\equiv0\pmod p$. Với đa thức thuần nhất $F(X,Y,Z)$, các $\mathbb{F}_p$-điểm của đường cong xạ ảnh $F=0$ là các điểm $[X:Y:Z]$ của $\mathbb{P}^2(\mathbb{F}_p)$ với $F(X,Y,Z)=0$. Ta ký hiệu $N_p$ là số điểm afin.

Vì $\mathbb{F}_p^2$ có $p^2$ phần tử, có thể tìm $N_p$ bằng cách kiểm tra mọi cặp. Với $x^2+y^2=1$ trên $\mathbb{F}_5$, các bình phương là $0^2=0$, $1^2=4^2=1$ và $2^2=3^2=4$. Bảng liệt kê $1-x^2$ với mỗi $x$ và các giá trị $y$ thỏa $y^2=1-x^2$.

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $1-x^2$ | $1$ | $0$ | $2$ | $2$ | $0$ |
| $y$ | $1,4$ | $0$ | không có | không có | $0$ |

Vậy $N_5=4$: các điểm là $(0,1),(0,4),(1,0),(4,0)$. Giá trị $2$ không là số chính phương modulo $5$, nên $x=2,3$ không cho điểm nào.

Với $p=3$, cùng phương pháp cho bốn điểm $(0,\pm1),(\pm1,0)$, nên $N_3=4$. Với $p=7$, các bình phương là $0,1,2,4$, và $1-x^2$ nhận các giá trị $1,0,4,6,6,4,0$ tại $x=0,\dots,6$. Giá trị $1$ cho $2$ điểm, mỗi giá trị $0$ cho $1$ điểm, mỗi giá trị $4$ cho $2$ điểm, mỗi giá trị $6$ không cho điểm nào: $N_7=2+1+2+0+0+2+1=8$.

### Đường tròn: một công thức chính xác

Các số đếm $N_3=4$, $N_5=4$, $N_7=8$ tuân theo một quy tắc.

:::theorem Số điểm trên đường tròn
Với số nguyên tố lẻ $p$, số nghiệm của $x^2+y^2=1$ trong $\mathbb{F}_p^2$ là
$$N_p=p-\left(\frac{-1}{p}\right).$$

:::proof
Ta lặp lại [phép dựng bằng đường thẳng cho đường conic](#conics) trên $\mathbb{F}_p$. Đặt $P=(-1,0)$. Với mỗi $t\in\mathbb{F}_p$, đường thẳng $y=t(x+1)$ cắt đường tròn tại các điểm thỏa
$$(1+t^2)x^2+2t^2x+(t^2-1)=0.$$
**Trường hợp $1+t^2\neq0$.** Các nghiệm của phương trình bậc hai này là $x=-1$ và $x=\frac{1-t^2}{1+t^2}$, theo cùng phép tính như trên $\mathbb{Q}$. Điều này cho điểm $Q_t=\left(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\right)$. Điểm này khác $P$: $\frac{1-t^2}{1+t^2}=-1$ sẽ có nghĩa là $1-t^2=-1-t^2$, tức là $2=0$, sai khi $p$ lẻ.
**Trường hợp $1+t^2=0$.** Phương trình trở thành $2t^2x+t^2-1=-2x-2=0$, nên $x=-1$ và đường thẳng chỉ cắt đường tròn tại $P$.
**Mỗi điểm khác được đạt đúng một lần.** Một điểm $(x,y)\neq P$ trên đường tròn có $x\neq-1$, vì $x=-1$ buộc $y^2=0$. Nó nằm trên đúng một đường thẳng qua $P$ có hệ số góc, cụ thể là $t=y/(x+1)$, và hệ số góc đó thỏa $1+t^2\neq0$ theo trường hợp thứ hai. Vậy các điểm khác $P$ tương ứng một-một với các hệ số góc $t$ thỏa $1+t^2\neq0$.
Phương trình $t^2=-1$ có $1+\left(\frac{-1}{p}\right)$ nghiệm trong $\mathbb{F}_p$: hai nghiệm nếu $-1$ là số chính phương, không nghiệm nào nếu không. Đếm thêm $P$,
$$N_p=\left(p-1-\left(\tfrac{-1}{p}\right)\right)+1=p-\left(\tfrac{-1}{p}\right).$$

| $p$ | $3$ | $5$ | $7$ | $11$ | $13$ |
|---|---|---|---|---|---|
| $\left(\frac{-1}{p}\right)$ | $-1$ | $1$ | $-1$ | $-1$ | $1$ |
| $N_p$ | $4$ | $4$ | $8$ | $12$ | $12$ |

Các giá trị với $p=3,5,7$ khớp với các bảng ở trên. Với $p=13$, công thức dự đoán $12$; các hệ số góc $t=5$ và $t=8$ bị loại, vì $5^2+1=26\equiv0$ và $8^2+1=65\equiv0\pmod{13}$.

### Số điểm xạ ảnh: p + 1

Thuần nhất hóa cho [đường conic xạ ảnh](#projective) $X^2+Y^2=Z^2$. Các điểm của nó với $Z\neq0$ là $N_p$ điểm afin. Các điểm ở vô cực có $Z=0$ và $X^2+Y^2=0$. Ở đây $Y\neq0$ (nếu không thì cả $X=0$), nên chuẩn hóa về $Y=1$: các điểm là $[X:1:0]$ với $X^2=-1$, và có $1+\left(\frac{-1}{p}\right)$ điểm như vậy. Tổng số là

$$\left(p-\left(\tfrac{-1}{p}\right)\right)+\left(1+\left(\tfrac{-1}{p}\right)\right)=p+1.$$

Ký hiệu triệt tiêu. Đây không phải ngẫu nhiên. Theo [bài không gian xạ ảnh](#projective), một đường conic xạ ảnh trơn có một điểm thì đẳng cấu với đường thẳng xạ ảnh $\mathbb{P}^1$, và $\mathbb{P}^1(\mathbb{F}_p)$ có $p+1$ điểm: $p$ điểm $[t:1]$ và điểm $[1:0]$. Số điểm afin $p-\left(\frac{-1}{p}\right)$ khác $p+1$ chỉ do cách chọn đường thẳng nào là đường ở vô cực.

:::note Đường conic trên trường hữu hạn luôn có điểm
Theo định lý Chevalley–Warning được dẫn trong [bài nguyên lý địa phương–toàn cục](#localglobal), mọi dạng toàn phương ba biến trên $\mathbb{F}_p$ đều có một không điểm khác không. Vậy mọi đường conic xạ ảnh trơn trên $\mathbb{F}_p$ có đúng $p+1$ điểm.

### Một đường cong bậc ba và cận Hasse

Bây giờ xét đường cong bậc ba $y^2=x^3-x$. Với $p$ lẻ, nó trơn theo phép thử bằng đạo hàm riêng trong [bài đa tạp](#varieties); các đường cong như vậy là [đường cong elliptic](#elliptic) của bài tiếp theo. Đường cong xạ ảnh $Y^2Z=X^3-XZ^2$ có đúng một điểm ở vô cực: $Z=0$ buộc $X^3=0$, còn lại $[0:1:0]$. Gọi điểm này là $O$. Vậy số điểm xạ ảnh là $N_p+1$.

Trên $\mathbb{F}_5$, các bình phương là $0,1,4$. Giá trị $x^3-x$ và các nghiệm $y$:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $x^3-x$ | $0$ | $0$ | $6\equiv1$ | $24\equiv4$ | $60\equiv0$ |
| $y$ | $0$ | $0$ | $1,4$ | $2,3$ | $0$ |

Vậy $N_5=1+1+2+2+1=7$, và cùng với $O$ đường cong có $8$ điểm trên $\mathbb{F}_5$.

Trên $\mathbb{F}_7$, các bình phương là $0,1,2,4$:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|---|
| $x^3-x$ | $0$ | $0$ | $6$ | $24\equiv3$ | $60\equiv4$ | $120\equiv1$ | $210\equiv0$ |
| $y$ | $0$ | $0$ | không có | không có | $2,5$ | $1,6$ | $0$ |

Vậy $N_7=1+1+0+0+2+2+1=7$, và cùng với $O$ đường cong có $8$ điểm trên $\mathbb{F}_7$.

Với đường conic, số điểm xạ ảnh luôn là $p+1$. Với đường cong bậc ba, số điểm thay đổi theo $p$, nhưng luôn ở gần $p+1$.

:::theorem Cận Hasse
Cho $E$ là một đường cong bậc ba xạ ảnh trơn trên $\mathbb{F}_p$ có một điểm $O$, và gọi $\#E(\mathbb{F}_p)$ là số điểm xạ ảnh của nó. Khi đó
$$\left|\#E(\mathbb{F}_p)-(p+1)\right|\le2\sqrt p.$$

Ta phát biểu điều này mà không chứng minh; xem Silverman–Tate, *Rational Points on Elliptic Curves*, chương về đường cong bậc ba trên trường hữu hạn. Với $y^2=x^3-x$: trên $\mathbb{F}_5$, $|8-6|=2\le2\sqrt5\approx4.47$; trên $\mathbb{F}_7$, $|8-8|=0$.

```python
def count_affine(f, p):
    # số cặp (x, y) trong F_p x F_p với f(x, y) = 0 mod p
    return sum(1 for x in range(p) for y in range(p) if f(x, y) % p == 0)

circle = lambda x, y: x * x + y * y - 1
cubic = lambda x, y: y * y - (x ** 3 - x)
print([count_affine(circle, p) for p in [3, 5, 7, 11, 13]])   # [4, 4, 8, 12, 12]
print([count_affine(cubic, p) + 1 for p in [5, 7, 11, 13]])   # [8, 8, 12, 8]
```

Số đếm cuối cùng cũng nằm trong khoảng của Hasse: $|8-14|=6\le2\sqrt{13}\approx7.21$.

### Rút gọn modulo p: không có điểm mod p thì không có điểm hữu tỉ

Cho $F(X,Y,Z)$ là đa thức thuần nhất hệ số nguyên, và $[X:Y:Z]$ là một điểm hữu tỉ của $F=0$. Nhân các tọa độ với một mẫu số chung rồi chia cho ước chung lớn nhất của chúng. Ta được các số nguyên $X,Y,Z$ với $\gcd(X,Y,Z)=1$ và $F(X,Y,Z)=0$. Rút gọn modulo $p$ cho $F(\bar X,\bar Y,\bar Z)=0$ trong $\mathbb{F}_p$, và $(\bar X,\bar Y,\bar Z)\neq(0,0,0)$ vì $p$ không chia hết cả ba số. Vậy:

$$\text{a rational point}\ \Longrightarrow\ \text{an }\mathbb{F}_p\text{-point for every }p.$$

Lấy phản đảo: chỉ cần một số nguyên tố mà không có $\mathbb{F}_p$-điểm là đủ chứng minh không có điểm hữu tỉ.

:::example Một đường cong bậc ba không có điểm trên F_2
Cho $F=X^3+Y^3+Z^3+X^2Y+Y^2Z+Z^2X+XYZ$. Mặt phẳng $\mathbb{P}^2(\mathbb{F}_2)$ có bảy điểm. Tại $[1:0:0]$, $[0:1:0]$, $[0:0:1]$ chỉ còn lại một lập phương, nên $F=1$. Tại $[1:1:0]$: $1+1+1=3\equiv1$. Tại $[0:1:1]$: $1+1+1\equiv1$. Tại $[1:0:1]$: $1+1+1\equiv1$. Tại $[1:1:1]$: $3+3+1=7\equiv1$. Vậy $F=0$ không có $\mathbb{F}_2$-điểm nào, do đó không có điểm hữu tỉ. Nó vẫn có điểm thực: với $Y=1$, $Z=0$ cố định, đa thức bậc ba $X^3+X^2+1$ theo $X$ có một nghiệm thực.

Phép thử này chỉ nhìn thấy các rút gọn modulo $p$. Với đường conic nó không bao giờ thành công, vì mọi dạng toàn phương ba biến trên $\mathbb{F}_p$ đều có không điểm khác không. Đường conic $X^2+Y^2=3Z^2$ có $\mathbb{F}_3$-điểm $[0:0:1]$, tại đó đường cong rút gọn kỳ dị; chứng minh trong [bài nguyên lý địa phương–toàn cục](#localglobal) rằng nó không có điểm hữu tỉ cần đến tính chia hết cho $9$, tức là thông tin modulo $p^2$ mà $\mathbb{Z}_3$ mang theo.

:::check
Phương trình $x^2+y^2=1$ có bao nhiêu nghiệm trong $\mathbb{F}_{11}^2$?
Dùng $N_p=p-\left(\frac{-1}{p}\right)$ và $11\equiv3\pmod4$.
$\left(\frac{-1}{11}\right)=-1$, nên $N_{11}=11+1=12$.
12

:::exercise
Đếm số điểm xạ ảnh của $y^2=x^3+1$ trên $\mathbb{F}_5$, và kiểm tra cận Hasse.
Lập bảng $x^3+1$ với $x=0,\dots,4$; các bình phương modulo $5$ là $0,1,4$. Thêm điểm ở vô cực.
Các giá trị là $1,2,9\equiv4,28\equiv3,65\equiv0$. Chúng cho lần lượt $2,0,2,0,1$ giá trị của $y$, nên $N_5=5$: các điểm $(0,1),(0,4),(2,2),(2,3),(4,0)$. Cùng với $O$ có $6=p+1$ điểm, và $|6-6|=0\le2\sqrt5$.

:::exercise
Với $p=13$, cận Hasse cho phép những giá trị nào của $\#E(\mathbb{F}_{13})$? Số đếm $8$ của $y^2=x^3-x$ trong kết quả Python có được phép không?
Tính $2\sqrt{13}$ và dùng việc số đếm là số nguyên.
$2\sqrt{13}\approx7.21$, nên $|\#E-14|\le7$ với số đếm nguyên, cho phép $7,8,\dots,21$. Số đếm $8$ nằm trong khoảng này, vì $|8-14|=6$.

### Tóm tắt

- Trên $\mathbb{F}_p$, một đường cong có hữu hạn điểm, có thể đếm bằng một bảng các bình phương.
- Đường tròn $x^2+y^2=1$ có $p-\left(\frac{-1}{p}\right)$ điểm afin, chứng minh bằng phép dựng đường thẳng qua $(-1,0)$.
- Bao đóng xạ ảnh của nó có $p+1$ điểm; mọi đường conic xạ ảnh trơn trên $\mathbb{F}_p$ đều như vậy.
- Đường cong bậc ba $y^2=x^3-x$ có $8$ điểm trên $\mathbb{F}_5$ và trên $\mathbb{F}_7$; cận Hasse $|\#E(\mathbb{F}_p)-(p+1)|\le2\sqrt p$ đúng với mọi đường cong bậc ba trơn.
- Một điểm hữu tỉ rút gọn thành một $\mathbb{F}_p$-điểm, nên một số nguyên tố không có $\mathbb{F}_p$-điểm loại trừ mọi điểm hữu tỉ.

Bài tiếp theo xây dựng một luật nhóm trên các điểm của một đường cong bậc ba trơn như $y^2=x^3-x$, kể cả điểm $O$ được đếm ở đây.

## Đường cong elliptic và luật nhóm | elliptic | Elliptic curves and the group law | Established

Một đường conic có một điểm hữu tỉ thì có vô hạn điểm hữu tỉ, tất cả cho bởi một công thức ([conics](#conics)). Các đường cong bậc ba hành xử khác: các điểm hữu tỉ của chúng mang cấu trúc của một nhóm abel. Bài giảng này định nghĩa đường cong elliptic, thêm điểm vô cực từ [không gian xạ ảnh](#projective), và rút ra các công thức tường minh để cộng hai điểm. Cùng các công thức đó áp dụng được trên các trường hữu hạn của [finitepoints](#finitepoints).

### Phương trình Weierstrass

:::definition Đường cong elliptic
Cho $F$ là một trường trong đó $2\neq0$ và $3\neq0$. Một **đường cong elliptic** (elliptic curve) trên $F$ được cho bởi một **phương trình Weierstrass**
$$E:\ y^2=x^3+ax+b,\qquad a,b\in F,$$
có **biệt thức** (discriminant) $\Delta=-16(4a^3+27b^2)$ khác không. Tập các $F$-điểm của nó là $E(F)=\{(x,y)\in F^2: y^2=x^3+ax+b\}\cup\{O\}$, trong đó $O$ là một điểm thêm vào, gọi là điểm vô cực.

Điều kiện $\Delta\neq0$ nói rằng đa thức bậc ba $x^3+ax+b$ có ba nghiệm phân biệt (trên một trường đóng đại số chứa $F$). Ta thừa nhận điều này không chứng minh; đó là biệt thức chuẩn của một đa thức bậc ba không có hạng tử $x^2$. Đây chính là điều kiện để đường cong không có điểm kỳ dị ([varieties](#varieties)): tại một điểm kỳ dị cả hai đạo hàm riêng $2y$ và $3x^2+a$ đều bằng không, nên $y=0$ và $x$ là nghiệm bội của $x^3+ax+b$.

:::example Một đường cong trơn và hai đường cong kỳ dị
Với $y^2=x^3+17$ ta có $a=0$, $b=17$ và $\Delta=-16\cdot27\cdot289=-124848\neq0$. Với $y^2=x^3$ ta có $a=b=0$, nên $\Delta=0$; đường cong có một điểm lùi (cusp) tại gốc tọa độ. Với $y^2=x^3-3x+2=(x-1)^2(x+2)$ ta được $4a^3+27b^2=4(-27)+27\cdot4=0$; đường cong tự cắt tại $(1,0)$.

### Điểm vô cực

Thuần nhất hóa phương trình bằng $x=X/Z$, $y=Y/Z$ và nhân với $Z^3$:

$$Y^2Z=X^3+aXZ^2+bZ^3.$$

Một điểm $[X:Y:Z]$ với $Z\neq0$ là điểm afin $(X/Z,Y/Z)$. Các điểm với $Z=0$ thỏa mãn $0=X^3$, nên $X=0$, và khi đó $Y\neq0$. Tất cả các điểm như vậy đều bằng $[0:1:0]$. Vậy đường cong xạ ảnh có đúng một điểm vô cực, và ta gọi nó là $O=[0:1:0]$.

Một đường thẳng đứng $x=c$ thuần nhất hóa thành $X=cZ$, đường này chứa $[0:1:0]$. Vậy mọi đường thẳng đứng đi qua $O$. Một đường thẳng không thẳng đứng $y=\lambda x+\nu$ thuần nhất hóa thành $Y=\lambda X+\nu Z$; tại $Z=0$ nó buộc $Y=\lambda X$, và $[0:1:0]$ không thỏa mãn điều này. Vậy các đường thẳng không thẳng đứng không đi qua $O$.

### Dây cung và tiếp tuyến

Một đường thẳng cắt đường cong bậc ba tại ba điểm, tính cả bội (một trường hợp của định lý Bézout trong [varieties](#varieties)). Với một đường thẳng không thẳng đứng $y=\lambda x+\nu$ ta có thể thấy trực tiếp điều này. Thay vào ta được

$$(\lambda x+\nu)^2=x^3+ax+b\quad\Longleftrightarrow\quad x^3-\lambda^2x^2+(a-2\lambda\nu)x+(b-\nu^2)=0.$$

Đa thức bậc ba monic này có các nghiệm $x_1,x_2,x_3$ với $x_1+x_2+x_3=\lambda^2$, bằng cách so sánh hệ số của $x^2$. Nếu hai nghiệm nằm trong $F$ thì nghiệm thứ ba $\lambda^2-x_1-x_2$ cũng nằm trong $F$.

:::definition Luật nhóm
Cho $P,Q\in E(F)$. Vẽ đường thẳng qua $P$ và $Q$ (tiếp tuyến tại $P$ nếu $P=Q$). Nó cắt $E$ tại một điểm thứ ba $R$. Định nghĩa $P+Q$ là điểm đối xứng của $R$ qua trục $x$: nếu $R=(x,y)$ thì $P+Q=(x,-y)$. Điểm $O$ là phần tử đơn vị, và $-(x,y)=(x,-y)$.

Viết $P=(x_1,y_1)$ và $Q=(x_2,y_2)$. Các quy tắc trở thành công thức:

- Nếu $x_1\neq x_2$: đặt $\lambda=\dfrac{y_2-y_1}{x_2-x_1}$.
- Nếu $P=Q$ và $y_1\neq0$: đặt $\lambda=\dfrac{3x_1^2+a}{2y_1}$, hệ số góc của tiếp tuyến (từ việc lấy vi phân $y^2=x^3+ax+b$).
- Nếu $x_1=x_2$ và $y_1=-y_2$ (bao gồm cả trường hợp $P=Q$ với $y_1=0$): đường thẳng là thẳng đứng, điểm thứ ba của nó là $O$, và $P+Q=O$.

Trong hai trường hợp đầu

$$x_3=\lambda^2-x_1-x_2,\qquad y_3=\lambda(x_1-x_3)-y_1,\qquad P+Q=(x_3,y_3).$$

Giao điểm thứ ba là $(x_3,\lambda(x_3-x_1)+y_1)$ trên đường thẳng, và $y_3$ là số đối của tung độ đó.

:::theorem Các tiên đề nhóm
Với phép cộng này, $E(F)$ là một nhóm abel với phần tử đơn vị $O$. Luật đơn vị, luật nghịch đảo và tính giao hoán suy ra từ cách xây dựng: đường thẳng qua $P$ và $Q$ không phụ thuộc vào thứ tự của chúng. Tính kết hợp đúng nhưng khó hơn; ta thừa nhận không chứng minh (Silverman–Tate, *Rational Points on Elliptic Curves*, Chương I).

Mọi công thức chỉ dùng phép cộng, trừ, nhân và chia trong $F$. Vậy nếu $P,Q$ có tọa độ trong $F$ thì $P+Q$ cũng vậy. Với $F=\mathbb{Q}$ điều này có nghĩa các điểm hữu tỉ tạo thành một nhóm con của các điểm thực.

### Ví dụ chi tiết trên trường số hữu tỉ

Lấy $E:y^2=x^3+17$, $P=(-2,3)$ và $Q=(-1,4)$. Kiểm tra: $(-2)^3+17=9=3^2$ và $(-1)^3+17=16=4^2$.

**Tổng $P+Q$.** Hệ số góc là $\lambda=(4-3)/(-1-(-2))=1$, nên đường thẳng là $y=x+5$. Khi đó

$$x_3=1^2-(-2)-(-1)=4,\qquad y_3=1\cdot(-2-4)-3=-9.$$

Vậy $P+Q=(4,-9)$. Kiểm tra: $4^3+17=81=(-9)^2$. Kiểm tra thứ hai: thay $y=x+5$ ta được $x^3-x^2-10x-8=0$, và $(x+2)(x+1)(x-4)=x^3-x^2-10x-8$. Điểm thứ ba của đường thẳng là $(4,9)$, và điểm đối xứng của nó là $(4,-9)$.

**Điểm gấp đôi $2P$.** Hệ số góc tiếp tuyến là $\lambda=\dfrac{3\cdot(-2)^2+0}{2\cdot3}=\dfrac{12}{6}=2$. Khi đó

$$x_3=2^2-2\cdot(-2)=8,\qquad y_3=2\cdot(-2-8)-3=-23.$$

Vậy $2P=(8,-23)$. Kiểm tra: $8^3+17=512+17=529=23^2$.

### Cùng luật đó trên $\mathbb{F}_5$

Rút gọn cùng phương trình modulo 5: $17\equiv2$, nên $E:y^2=x^3+2$ trên $\mathbb{F}_5$. Biệt thức $-124848=-2^4\cdot3^3\cdot17^2$ không chia hết cho 5, nên đường cong rút gọn vẫn là một đường cong elliptic. Các bình phương trong $\mathbb{F}_5$ là $0,1,4$ ($1^2=1$, $2^2=4$, $3^2=4$, $4^2=1$).

| $x$ | $x^3$ | $x^3+2$ | $y$ |
|---|---|---|---|
| 0 | 0 | 2 | không có |
| 1 | 1 | 3 | không có |
| 2 | 3 | 0 | 0 |
| 3 | 2 | 4 | 2, 3 |
| 4 | 4 | 1 | 1, 4 |

Vậy $E(\mathbb{F}_5)=\{O,(2,0),(3,2),(3,3),(4,1),(4,4)\}$ có 6 phần tử. Lấy $T=(4,1)$ và tính các bội của nó bằng các công thức, mọi phép tính modulo 5 (lưu ý $2^{-1}=3$).

- $2T$: $\lambda=(3\cdot16)\cdot2^{-1}=48\cdot3\equiv3\cdot3=9\equiv4$; $x_3=16-8=8\equiv3$; $y_3=4(4-3)-1=3$. Vậy $2T=(3,3)$.
- $3T=2T+T$: $\lambda=(1-3)/(4-3)=-2\equiv3$; $x_3=9-3-4=2$; $y_3=3(3-2)-3=0$. Vậy $3T=(2,0)$.
- $4T=3T+T$: $\lambda=(1-0)/(4-2)=2^{-1}=3$; $x_3=9-2-4=3$; $y_3=3(2-3)-0=-3\equiv2$. Vậy $4T=(3,2)$.
- $5T=4T+T$: $\lambda=(1-2)/(4-3)=-1\equiv4$; $x_3=16-3-4=9\equiv4$; $y_3=4(3-4)-2=-6\equiv4$. Vậy $5T=(4,4)=-T$.
- $6T=5T+T=(4,4)+(4,1)=O$, vì hai điểm này đối xứng với nhau.

Vậy $T$ sinh ra toàn bộ nhóm, và $E(\mathbb{F}_5)\cong\mathbb{Z}/6\mathbb{Z}$ với $kT+lT=(k+l)T$, chỉ số lấy modulo 6. Phép rút gọn tôn trọng luật nhóm: $P=(-2,3)\equiv(3,3)=2T$, $Q=(-1,4)\equiv(4,4)=5T$, và đúng là $P+Q=(4,-9)\equiv(4,1)=T=7T$ và $2P=(8,-23)\equiv(3,2)=4T$.

:::check
Đường cong $y^2=x^3+3$ trên $\mathbb{F}_7$ có bao nhiêu điểm, tính cả $O$?
Các lập phương modulo 7 là $0,1,1,6,1,6,6$ với $x=0,\dots,6$, và các bình phương khác không modulo 7 là $1,2,4$.
Các giá trị $x^3+3$ là $3,4,4,2,4,2,2$. Giá trị 3 không phải là bình phương; 4 và 2 là bình phương, mỗi số có hai căn bậc hai. Vậy sáu giá trị $x=1,\dots,6$ mỗi giá trị cho hai điểm, và $12+1=13$.
13

:::exercise
Trên $y^2=x^3+17$ hãy tính $2Q$ với $Q=(-1,4)$ và kiểm tra rằng nó nằm trên đường cong.
Dùng hệ số góc tiếp tuyến $\lambda=(3x_1^2+a)/(2y_1)$.
$\lambda=3/8$. Khi đó $x_3=9/64-2(-1)=137/64$ và $y_3=\tfrac38(-1-\tfrac{137}{64})-4=-\tfrac{603}{512}-\tfrac{2048}{512}=-\tfrac{2651}{512}$. Kiểm tra: $137^3=2571353$ và $17\cdot64^3=4456448$, nên $x_3^3+17=7027801/262144$; và $2651^2=7027801$, $512^2=262144$. Vậy $2Q=(137/64,-2651/512)$ nằm trên đường cong.

:::exercise
Trên $y^2=x^3+2$ trên $\mathbb{F}_5$ hãy tính $(3,3)+(2,0)$ bằng các công thức và so sánh với bảng các bội của $T$.
Hai điểm này là $2T$ và $3T$.
$\lambda=(0-3)/(2-3)=3$, $x_3=9-3-2=4$, $y_3=3(3-4)-3=-6\equiv4$. Tổng là $(4,4)=5T$, khớp với $2T+3T=5T$.

### Tóm tắt

- Một đường cong elliptic là $y^2=x^3+ax+b$ với $\Delta=-16(4a^3+27b^2)\neq0$, cộng thêm một điểm vô cực $O=[0:1:0]$.
- Một đường thẳng cắt đường cong tại ba điểm; $P+Q$ là điểm đối xứng của điểm thứ ba, với $O$ là phần tử đơn vị.
- Công thức tường minh: $\lambda$ là hệ số góc dây cung hoặc tiếp tuyến, $x_3=\lambda^2-x_1-x_2$, $y_3=\lambda(x_1-x_3)-y_1$.
- Trên $y^2=x^3+17$: $(-2,3)+(-1,4)=(4,-9)$ và $2(-2,3)=(8,-23)$; trên $\mathbb{F}_5$ đường cong $y^2=x^3+2$ có nhóm điểm cyclic $\mathbb{Z}/6\mathbb{Z}$.
- Các công thức chỉ dùng phép toán trường, nên $E(\mathbb{Q})$ là một nhóm và phép rút gọn modulo một số nguyên tố tốt tôn trọng phép cộng.

Bài giảng tiếp theo nghiên cứu cấu trúc của nhóm $E(\mathbb{Q})$ các điểm hữu tỉ: hạng và phần xoắn của nó.

## Điểm hữu tỉ trên đường cong elliptic | mordell | Rational points on elliptic curves | Established

[Bài giảng trước](#elliptic) đã chỉ ra rằng các điểm hữu tỉ của một đường cong elliptic tạo thành một nhóm abel $E(\mathbb{Q})$. Bài giảng này mô tả hình dạng của nhóm đó. Nó hữu hạn sinh, nên tách thành một phần tự do có hạng $r$ nào đó và một phần xoắn hữu hạn, như trong sự phân loại các [môđun](#modules) trên $\mathbb{Z}$. Phần xoắn có thể tính được bằng các kiểm tra nhỏ trên số nguyên; hạng thì khó hơn nhiều.

Trong suốt bài, $E:y^2=x^3+ax+b$ với $a,b$ nguyên và $4a^3+27b^2\neq0$.

### Định lý Mordell–Weil

:::note Ký hiệu
$nP$ là $P+P+\dots+P$ với $n$ số hạng, dùng phép cộng điểm trên đường cong. Nó không nhân các tọa độ với $n$. Điểm vô cùng $O$ là phần tử đơn vị, nên $0P=O$ và $(-n)P=-(nP)$.

:::definition Điểm xoắn; nhóm con xoắn
Một điểm $P\in E(\mathbb{Q})$ có **cấp hữu hạn** $n$ nếu $n$ là số nguyên dương nhỏ nhất với $nP=O$. Các điểm có cấp hữu hạn là các **điểm xoắn** (torsion points). Chúng tạo thành một nhóm con $E(\mathbb{Q})_{\mathrm{tors}}$, vì $mP=O$ và $nQ=O$ cho $mn(P+Q)=O$ trong một nhóm abel.

:::theorem Mordell–Weil
Nhóm $E(\mathbb{Q})$ hữu hạn sinh. Do đó
$$E(\mathbb{Q})\cong\mathbb{Z}^r\oplus T,$$
trong đó $r\ge0$ là một số nguyên, gọi là **hạng**, và $T\cong E(\mathbb{Q})_{\mathrm{tors}}$ là một nhóm abel hữu hạn. Ta thừa nhận định lý này không chứng minh (Silverman–Tate, *Rational Points on Elliptic Curves*, Chương III; Mordell chứng minh năm 1922).

Bước từ "hữu hạn sinh" đến $\mathbb{Z}^r\oplus T$ là định lý cấu trúc của các nhóm abel hữu hạn sinh. Đó là phát biểu về đối hạt nhân của dạng chuẩn Smith trong [modules](#modules): một nhóm abel hữu hạn sinh là $\mathbb{Z}^n$ modulo ảnh của một ma trận nguyên, và nhóm đó là $\bigoplus\mathbb{Z}/d_i\oplus\mathbb{Z}^{r}$.

Vậy hai đại lượng mô tả $E(\mathbb{Q})$ sai khác đẳng cấu: hạng $r$ và nhóm hữu hạn $T$. Hạng bằng $0$ khi và chỉ khi $E(\mathbb{Q})$ hữu hạn.

### Tìm điểm xoắn: định lý Nagell–Lutz

:::theorem Nagell–Lutz
Đặt $D=-4a^3-27b^2$. Nếu $P=(x,y)\in E(\mathbb{Q})$ là một điểm xoắn thì $x$ và $y$ là số nguyên, và hoặc $y=0$ hoặc $y$ chia hết $D$. Ta thừa nhận định lý này không chứng minh (Silverman–Tate, Chương II).

Định lý biến việc tìm điểm xoắn thành một kiểm tra hữu hạn. Chiều ngược lại nói chung sai: một điểm vượt qua phép thử vẫn phải được kiểm tra bằng luật nhóm.

:::example Đường cong $y^2=x^3+1$
Ở đây $a=0$, $b=1$ và $D=-27$. Một điểm xoắn có $y=0$ hoặc $y\in\{\pm1,\pm3,\pm9,\pm27\}$.
- $y=0$: $x^3=-1$, nên $x=-1$.
- $y=\pm1$: $x^3=0$, nên $x=0$.
- $y=\pm3$: $x^3=8$, nên $x=2$.
- $y=\pm9$: $x^3=80$, không phải lập phương ($4^3=64$, $5^3=125$).
- $y=\pm27$: $x^3=728$, không phải lập phương ($9^3=729$).

Vậy các ứng viên là $O$, $(-1,0)$, $(0,\pm1)$, $(2,\pm3)$. Bây giờ kiểm tra chúng bằng luật nhóm. Lấy $P=(2,3)$ và nhắc lại $\lambda=(3x_1^2+a)/(2y_1)$ cho phép nhân đôi.

- $2P$: $\lambda=12/6=2$, $x_3=4-4=0$, $y_3=2(2-0)-3=1$. Vậy $2P=(0,1)$.
- $3P=2P+P$: $\lambda=(3-1)/(2-0)=1$, $x_3=1-0-2=-1$, $y_3=1\cdot(0-(-1))-1=0$. Vậy $3P=(-1,0)$.
- $4P=3P+P$: $\lambda=(3-0)/(2-(-1))=1$, $x_3=1+1-2=0$, $y_3=1\cdot(-1-0)-0=-1$. Vậy $4P=(0,-1)$.
- $5P=4P+P$: $\lambda=(3-(-1))/(2-0)=2$, $x_3=4-0-2=2$, $y_3=2(0-2)-(-1)=-3$. Vậy $5P=(2,-3)=-P$.
- $6P=5P+P=O$, vì $(2,-3)$ và $(2,3)$ nằm trên một đường thẳng đứng.

Cả sáu ứng viên đều là bội của $P$, và $P$ có cấp 6. Vậy $E(\mathbb{Q})_{\mathrm{tors}}=\{O,(2,\pm3),(0,\pm1),(-1,0)\}\cong\mathbb{Z}/6\mathbb{Z}$. Người ta còn biết đường cong này có hạng 0, nên sáu điểm này là toàn bộ $E(\mathbb{Q})$ (một kết quả cổ điển có từ thời Euler).

:::example Một điểm có cấp vô hạn
Trên $y^2=x^3+17$ của bài giảng trước, $P=(-2,3)$ và $2P=(8,-23)$. Ở đây $D=-27\cdot289=-7803=-3^3\cdot17^2$. Điểm $2P$ có tọa độ nguyên, nhưng $y=-23\neq0$ và $23$ không chia hết $7803$. Theo Nagell–Lutz, $2P$ không phải là điểm xoắn. Nếu $P$ có cấp hữu hạn $n$ thì $n(2P)=2(nP)=O$, nên $2P$ sẽ là điểm xoắn. Do đó $P$ có cấp vô hạn, và hạng của đường cong này ít nhất là 1.

### Định lý Mazur và phép rút gọn modulo $p$

:::theorem Mazur
Nhóm con xoắn của một đường cong elliptic trên $\mathbb{Q}$ đẳng cấu với một trong 15 nhóm sau:
$$\mathbb{Z}/n\mathbb{Z}\ \ (1\le n\le10\ \text{or}\ n=12),\qquad \mathbb{Z}/2\mathbb{Z}\oplus\mathbb{Z}/2m\mathbb{Z}\ \ (1\le m\le4).$$
Mỗi nhóm trong số đó đều xuất hiện. Ta thừa nhận định lý này không chứng minh (Mazur, 1977; phát biểu được thảo luận trong Silverman–Tate).

Một công cụ thứ hai chặn trên phần xoắn. Gọi một số nguyên tố lẻ $p$ là **tốt** đối với $E$ nếu $p\nmid D$. Khi đó phương trình rút gọn trên $\mathbb{F}_p$ lại là một đường cong elliptic, và luật nhóm giao hoán với phép rút gọn, như đã kiểm tra với $p=5$ trong bài giảng trước.

:::theorem Phép rút gọn đơn ánh trên phần xoắn
Nếu $p$ là một số nguyên tố lẻ với $p\nmid D$ thì phép rút gọn modulo $p$ ánh xạ $E(\mathbb{Q})_{\mathrm{tors}}$ một cách đơn ánh vào $E(\mathbb{F}_p)$. Đặc biệt $\#E(\mathbb{Q})_{\mathrm{tors}}$ chia hết $\#E(\mathbb{F}_p)$, theo định lý Lagrange ([cyclic](#cyclic)). Ta thừa nhận định lý này không chứng minh (Silverman–Tate, Chương IV).

:::example Hai phép đếm xác định phần xoắn của $y^2=x^3+1$
$D=-27$, nên $p=5$ và $p=7$ là tốt. Modulo 5 các bình phương là $0,1,4$ và $x^3+1$ nhận các giá trị $1,2,4,3,0$ với $x=0,\dots,4$. Điều này cho $(0,1),(0,4),(2,2),(2,3),(4,0)$, nên $\#E(\mathbb{F}_5)=5+1=6$. Modulo 7 các bình phương là $0,1,2,4$ và $x^3+1$ nhận các giá trị $1,2,2,0,2,0,0$ với $x=0,\dots,6$. Điều này cho $2$ điểm tại $x=0$, $2$ điểm tại mỗi $x=1,2,4$, và $1$ điểm tại mỗi $x=3,5,6$, nên $\#E(\mathbb{F}_7)=2+6+3+1=12$. Do đó $\#E(\mathbb{Q})_{\mathrm{tors}}$ chia hết $\gcd(6,12)=6$, khớp với sáu điểm xoắn đã tìm được ở trên.

Cùng phương pháp áp dụng cho $y^2=x^3+17$ cho $\#E(\mathbb{F}_5)=6$ (bài giảng trước) và $\#E(\mathbb{F}_7)=13$. Vì $\gcd(6,13)=1$, nhóm con xoắn là tầm thường. Điều này một lần nữa xác nhận rằng $P=(-2,3)$ có cấp vô hạn.

### Hạng là khó

Có thể tính nhóm con xoắn hữu hạn như trên. Tìm các điểm độc lập cho cận dưới của hạng trên $\mathbb{Q}$. Phép giáng có thể cho cận trên. Hai cận này có thể chưa trùng nhau trong một phép tính cụ thể.

:::note Giả thuyết Birch–Swinnerton-Dyer
Giả thuyết về hạng dự đoán $r$ bằng cấp triệt tiêu của $L(E,s)$ tại $s=1$. Xem [BSD và hai khái niệm hạng](#bsd) để tính số điểm, đọc phát biểu cụ thể trong bản thảo tháng 12 và phân biệt với công thức hệ số đầu.

Độ cao giải thích vì sao các điểm có cấp vô hạn khó tìm. Với $P=(-2,3)$ trên $y^2=x^3+17$, các tọa độ $x$ của $P$, $2P$, $4P$ là

$$-2,\qquad 8,\qquad \frac{752}{529}.$$

Tử số và mẫu số tăng nhanh. Về lâu dài, logarit của số lớn hơn trong tử số và mẫu số xấp xỉ tăng gấp bốn mỗi khi bội số tăng gấp đôi. [Bài giảng về độ cao](#heights) đo kích thước này; trên một đường cong elliptic, một phiên bản tinh chỉnh, độ cao chính tắc $\hat h$, thỏa mãn $\hat h(nP)=n^2\hat h(P)$.

:::check
Đường cong $y^2=x^3+1$ trên $\mathbb{F}_{11}$ có bao nhiêu điểm, tính cả $O$?
Vì $3\cdot7=21\equiv1\pmod{10}$, định lý Fermat cho $(x^3)^7=x$, nên phép lập phương là một song ánh của $\mathbb{F}_{11}$ và $x^3+1$ nhận mỗi giá trị đúng một lần.
Trong 11 giá trị, 5 bình phương khác không mỗi số cho 2 điểm, giá trị 0 cho 1 điểm, và 5 số không chính phương không cho điểm nào. Vậy có $10+1=11$ điểm afin cộng thêm $O$; và $6$ chia hết $12$, đúng như định lý rút gọn đòi hỏi.
12

:::exercise
Dùng luật nhóm để chứng minh rằng $(-1,0)$ có cấp 2 trên $y^2=x^3+1$ và $(0,1)$ có cấp 3.
Với $(0,1)$, hãy tính $2(0,1)$ bằng hệ số góc tiếp tuyến.
Điểm $(-1,0)$ có $y=0$, nên tiếp tuyến của nó thẳng đứng và $2(-1,0)=O$; nó khác $O$, nên cấp của nó là 2. Với $(0,1)$: $\lambda=(3\cdot0+0)/(2\cdot1)=0$, $x_3=0-0=0$, $y_3=0\cdot(0-0)-1=-1$, nên $2(0,1)=(0,-1)=-(0,1)$. Khi đó $3(0,1)=O$, và $(0,1)\neq O$, $2(0,1)\neq O$, nên cấp là 3. Điều này khớp với $2P=(0,1)$ và $3P=(-1,0)$ cho $P=(2,3)$ có cấp 6.

:::exercise
Trên $y^2=x^3+17$, điểm $P+Q=(4,-9)$ của bài giảng trước có tọa độ nguyên và $9$ chia hết $7803$. Hãy giải thích vì sao riêng định lý Nagell–Lutz không quyết định được nó có phải là điểm xoắn hay không, và quyết định điều đó bằng cách khác.
Nagell–Lutz chỉ cho một điều kiện cần. Hãy dùng phép đếm phần xoắn qua phép rút gọn.
$7803=9\cdot867$, nên $(4,-9)$ vượt qua phép thử Nagell–Lutz, điều này không chứng minh được gì. Nhưng $\#E(\mathbb{F}_5)=6$ và $\#E(\mathbb{F}_7)=13$ với $5,7\nmid7803$, nên nhóm con xoắn có cấp chia hết $\gcd(6,13)=1$. Điểm xoắn duy nhất là $O$, nên $(4,-9)$ có cấp vô hạn.

### Tóm tắt

- Mordell–Weil: $E(\mathbb{Q})\cong\mathbb{Z}^r\oplus T$ với hạng $r$ và phần xoắn hữu hạn $T$.
- Nagell–Lutz: các điểm xoắn có tọa độ nguyên với $y=0$ hoặc $y\mid D$; trên $y^2=x^3+1$ điều này tìm ra $T\cong\mathbb{Z}/6\mathbb{Z}$ sinh bởi $(2,3)$.
- Mazur: chỉ có 15 nhóm xoắn xuất hiện trên $\mathbb{Q}$.
- Phép rút gọn modulo một số nguyên tố lẻ tốt là đơn ánh trên phần xoắn, nên $\#T$ chia hết mỗi $\#E(\mathbb{F}_p)$; với $y^2=x^3+17$ điều này chỉ ra $T$ là tầm thường.
- Giả thuyết BSD về hạng liên hệ hạng của phần tự do với cấp triệt tiêu của hàm $L$.

Chặng 10 quay lại với tensor. Chặng này kết hợp tính chia hết và độ lớn của chặng hiện tại với cận lát cắt của chặng 5, bắt đầu từ [câu hỏi mà hình học tensor số học đặt ra](#atgintro).
