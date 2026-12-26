# 7. Lý thuyết số | Tính chia hết, số nguyên tố, số học modulo và luật thuận nghịch bậc hai

## Số học là gì? | arithmetic | What is arithmetic? | Established

Phương trình $2x=3$ có nghiệm $x=3/2$ trong tập số hữu tỉ và không có nghiệm trong tập số nguyên. Một phương trình có nghiệm hay không phụ thuộc vào những số nào được phép dùng. Bài này gọi tên các hệ thống số được dùng trong phần còn lại của khóa học.

### Từ phép toán đến cấu trúc

**Số học** bắt đầu từ các phép tính như cộng, trừ, nhân và chia. Trong toán học cao cấp, một câu hỏi số học thường liên quan đến nghiệm nguyên hoặc nghiệm hữu tỉ, tính chia hết, hoặc hành vi tại một số nguyên tố. Ta phải nói rõ những số nào và những phép toán nào được phép dùng.

Tập số nguyên $\mathbb{Z}$ gồm số không và các số nguyên âm. Tổng, hiệu và tích của các số nguyên vẫn là số nguyên. Đây là một ví dụ về **vành** (ring) ([vành](#rings)). Trong các vành giao hoán mà ta dùng, phép cộng và phép nhân tuân theo các luật kết hợp, giao hoán và phân phối thông thường, có phần tử không, phần tử đơn vị và phần tử đối.

Một **trường** (field) còn cho phép chia cho mọi phần tử khác không. Tập số hữu tỉ $\mathbb{Q}$ gồm các phân số của số nguyên với mẫu khác không. Chúng tạo thành một trường, và tập số thực $\mathbb{R}$ cũng vậy. Ta giải được $2x=3$ trong cả hai trường này. Ta không giải được nó trong $\mathbb{Z}$.

### Nhắc lại một ma trận

Xét ma trận một phần tử $[2]$. Xem như một ánh xạ trên tập số thực, nó đạt tới mọi số thực. Xem như một ánh xạ từ số nguyên vào số nguyên, nó chỉ đạt tới các số chẵn. Trong cả hai cách mô tả, nó có đúng cùng các phần tử.

Trên một trường, ta có thể chia cho một phần tử trụ khác không trong quá trình khử. Trên tập số nguyên, chia cho hai có thể sinh ra phân số. Nếu mẫu số có ý nghĩa, chỉ ghi lại hạng sẽ làm mất thông tin hữu ích.

:::check
Có bao nhiêu số nguyên $x$ thỏa mãn $3x=8$?
Xét các bội của ba ở hai bên số tám.
Đó là sáu và chín, nên không có nghiệm nguyên nào. Có một nghiệm hữu tỉ $8/3$.
0

:::exercise
Mô tả chính xác những cặp số nguyên mà ma trận đường chéo với các phần tử 2 và 3 có thể đạt tới từ đầu vào nguyên.
Viết đầu ra của nó dưới dạng $(2x,3y)$.
Tọa độ thứ nhất phải chẵn và tọa độ thứ hai phải là bội của ba. Ngược lại, mọi cặp $(a,b)$ như vậy đều đạt được từ $(a/2,b/3)$, là cặp số nguyên theo giả thiết.

## Tính chia hết, ước chung lớn nhất và thuật toán Euclid | euclid | Divisibility, gcd and Euclid's algorithm | Established

Bài này định nghĩa tính chia hết, chứng minh định lý chia có dư, và tính ước chung lớn nhất bằng thuật toán Euclid. Bài dựa trên vành số nguyên $\mathbb{Z}$, đã giới thiệu trong [Số học là gì?](#arithmetic). Kết quả chính là đẳng thức Bézout, về sau sẽ cho ta nghịch đảo modulo, tính phân tích duy nhất và định lý thặng dư Trung Hoa.

### Tính chia hết

:::definition Tính chia hết
Cho $a,b\in\mathbb{Z}$. Ta nói $b$ **chia hết** $a$ (divides), viết $b\mid a$, nếu tồn tại số nguyên $k$ sao cho $a=bk$. Khi đó ta gọi $b$ là một **ước** của $a$ và $a$ là một **bội** của $b$.

Chẳng hạn $6\mid 42$ vì $42=6\cdot7$, và $6\nmid 40$ vì $40/6$ không phải số nguyên. Mọi số nguyên đều là ước của $0$, vì $0=b\cdot 0$. Số nguyên duy nhất chia hết cho $0$ là chính $0$.

Ba quy tắc sau suy ra trực tiếp từ định nghĩa. Chúng được dùng liên tục ở phần dưới.

| Quy tắc | Lý do |
|---|---|
| Nếu $d\mid a$ và $d\mid b$ thì $d\mid ax+by$ với mọi số nguyên $x,y$ | $a=dk$, $b=dl$ cho $ax+by=d(kx+ly)$ |
| Nếu $d\mid a$ và $a\mid c$ thì $d\mid c$ | $a=dk$, $c=al$ cho $c=d(kl)$ |
| Nếu $d\mid a$ và $a\neq0$ thì $\lvert d\rvert\le\lvert a\rvert$ | $a=dk$ với $k\neq0$, nên $\lvert k\rvert\ge1$ |

### Phép chia có dư

:::theorem Phép chia có dư
Cho $a\in\mathbb{Z}$ và $b$ là một số nguyên dương. Tồn tại duy nhất các số nguyên $q$ và $r$ sao cho $a=bq+r$ và $0\le r<b$. Ta gọi $q$ là **thương** và $r$ là **số dư**.

:::proof
*Sự tồn tại.* Đặt $S=\{a-bq : q\in\mathbb{Z},\ a-bq\ge0\}$. Tập $S$ khác rỗng: lấy $q=-\lvert a\rvert$ ta được $a+b\lvert a\rvert\ge a+\lvert a\rvert\ge0$. Một tập khác rỗng các số nguyên không âm có phần tử nhỏ nhất; gọi nó là $r=a-bq$. Nếu $r\ge b$ thì $r-b=a-b(q+1)$ cũng thuộc $S$ và nhỏ hơn $r$, mâu thuẫn. Do đó $0\le r<b$.
*Tính duy nhất.* Giả sử $a=bq+r=bq'+r'$ với $0\le r,r'<b$. Khi đó $b(q-q')=r'-r$, nên $b\mid r'-r$. Nhưng $-b<r'-r<b$, và bội duy nhất của $b$ nằm ngặt giữa $-b$ và $b$ là $0$. Vậy $r=r'$ và do đó $q=q'$.

Hai ví dụ, trình bày mọi bước:

$$252=1\cdot198+54,\qquad -17=4\cdot(-5)+3.$$

Trong trường hợp thứ hai $q=-5$ và $r=3$, vì số dư phải không âm. Bài [thặng dư](#residues) dùng chính định lý này để định nghĩa thặng dư của $a$ modulo $b$.

### Ước chung lớn nhất và thuật toán Euclid

:::definition Ước chung lớn nhất
Cho $a,b$ là các số nguyên không đồng thời bằng không. **Ước chung lớn nhất** (ƯCLN) $\gcd(a,b)$ của chúng là số nguyên dương lớn nhất chia hết cả $a$ lẫn $b$. Ta quy ước $\gcd(0,0)=0$. Nếu $\gcd(a,b)=1$, ta gọi $a$ và $b$ là **nguyên tố cùng nhau**.

Thuật toán dựa trên một bổ đề.

:::theorem Bổ đề then chốt
Nếu $a=bq+r$ thì các ước chung của $a$ và $b$ đúng là các ước chung của $b$ và $r$. Đặc biệt $\gcd(a,b)=\gcd(b,r)$.

:::proof
Nếu $d\mid a$ và $d\mid b$ thì $d\mid a-qb=r$. Ngược lại, nếu $d\mid b$ và $d\mid r$ thì $d\mid bq+r=a$. Hai tập ước chung trùng nhau, nên chúng có cùng phần tử lớn nhất.

**Thuật toán Euclid.** Chia $a$ cho $b$, rồi chia $b$ cho số dư, và lặp lại. Các số dư giảm ngặt và luôn không âm, nên sau hữu hạn bước sẽ xuất hiện số dư $0$. Số dư khác không cuối cùng là ƯCLN, nhờ áp dụng lặp lại bổ đề then chốt.

:::example Thuật toán Euclid cho (252, 198)
Mỗi dòng chia số chia ở dòng trước cho số dư ở dòng trước.

$$\begin{aligned}252&=1\cdot198+54\\198&=3\cdot54+36\\54&=1\cdot36+18\\36&=2\cdot18+0\end{aligned}$$

Số dư khác không cuối cùng là $18$. Theo bổ đề then chốt,

$$\gcd(252,198)=\gcd(198,54)=\gcd(54,36)=\gcd(36,18)=\gcd(18,0)=18.$$

Kiểm tra: $252=18\cdot14$ và $198=18\cdot11$, và $14$, $11$ không có ước chung nào lớn hơn một.

### Đẳng thức Bézout

:::theorem Đẳng thức Bézout
Với mọi số nguyên $a,b$ tồn tại các số nguyên $x,y$ sao cho $ax+by=\gcd(a,b)$.

:::proof
Chạy thuật toán Euclid. Mỗi số dư là một tổ hợp nguyên của $a$ và $b$: số dư thứ nhất là $r_1=a-q_1b$, số dư thứ hai là $r_2=b-q_2r_1$, và mỗi số dư sau đó bằng số dư cách nó hai bước trừ đi một bội của số dư ngay trước. Tổ hợp của các tổ hợp vẫn là tổ hợp. Số dư khác không cuối cùng là ƯCLN, nên nó cũng là một tổ hợp $ax+by$.

Để tìm $x$ và $y$ bằng tay, giải mỗi dòng của thuật toán theo số dư của nó rồi thế ngược lại, bắt đầu từ dòng cho ra ƯCLN.

:::example Thế ngược cho (252, 198)
Từ bảng trên, $54=252-198$, $36=198-3\cdot54$ và $18=54-36$.

$$\begin{aligned}18&=54-36\\&=54-(198-3\cdot54)=4\cdot54-198\\&=4\cdot(252-198)-198\\&=4\cdot252-5\cdot198.\end{aligned}$$

Kiểm tra: $4\cdot252=1008$ và $5\cdot198=990$, và $1008-990=18$. Vậy $x=4$, $y=-5$.

Cặp $(x,y)$ không duy nhất. Cộng $198/18=11$ vào $x$ và trừ $252/18=14$ khỏi $y$ cho một nghiệm khác: $15\cdot252-19\cdot198=3780-3762=18$.

**Thuật toán Euclid mở rộng** theo dõi các hệ số trong khi chia, nên không cần thế ngược. Ở mỗi bước, cặp hiện tại $(a,b)$ thỏa mãn $a=a_0x_0+b_0y_0$ và $b=a_0x_1+b_0y_1$ với các đầu vào ban đầu $a_0,b_0$.

```python
def ext_gcd(a, b):
    # trả về (g, x, y) với a*x + b*y == g == gcd(a, b)
    x0, y0, x1, y1 = 1, 0, 0, 1
    while b != 0:
        q = a // b
        a, b = b, a - q * b
        x0, x1 = x1, x0 - q * x1
        y0, y1 = y1, y0 - q * y1
    return a, x0, y0

g, x, y = ext_gcd(252, 198)
print(g, x, y)              # 18 4 -5
print(252 * x + 198 * y)    # 18
```

Phòng thí nghiệm dưới đây chạy cùng thuật toán đó. Di chuyển thanh trượt cho $a$ và $b$ rồi đọc từng bước chia và các hệ số Bézout.

```lab
euclid
```

:::check
$\gcd(84,36)$ bằng bao nhiêu?
Chia 84 cho 36, rồi chia 36 cho số dư.
$84=2\cdot36+12$ và $36=3\cdot12+0$, nên ƯCLN là 12.
12

:::exercise
Tìm $\gcd(161,46)$ và các số nguyên $x,y$ sao cho $161x+46y=\gcd(161,46)$.
Chạy thuật toán Euclid rồi thế ngược.
$161=3\cdot46+23$ và $46=2\cdot23+0$, nên $\gcd=23$. Từ dòng đầu $23=161-3\cdot46$, nên $x=1$, $y=-3$. Kiểm tra: $161-138=23$.

:::exercise
Chứng minh rằng $a$ và $b$ nguyên tố cùng nhau khi và chỉ khi tồn tại các số nguyên $x,y$ sao cho $ax+by=1$.
Một chiều là Bézout. Với chiều kia, dùng quy tắc chia hết thứ nhất.
Nếu $\gcd(a,b)=1$, Bézout cho $x,y$ với $ax+by=1$. Ngược lại, nếu $ax+by=1$ và $d$ là một ước chung dương của $a$ và $b$, thì $d\mid ax+by=1$, nên $d=1$. Do đó ước chung lớn nhất bằng $1$.

### Tóm tắt

- $b\mid a$ nghĩa là $a=bk$ với một số nguyên $k$; các ước chung của $a$ và $b$ chia hết mọi tổ hợp $ax+by$.
- Phép chia có dư: với $b>0$ tồn tại duy nhất $q,r$ sao cho $a=bq+r$ và $0\le r<b$.
- Thuật toán Euclid thay $(a,b)$ bởi $(b,r)$ cho đến khi số dư bằng $0$; số dư khác không cuối cùng là $\gcd(a,b)$.
- Bézout: $\gcd(a,b)=ax+by$ với các số nguyên $x,y$ nào đó, tìm được bằng thế ngược hoặc thuật toán mở rộng.

Bài tiếp theo dùng đẳng thức Bézout để chứng minh bổ đề Euclid và tính duy nhất của phân tích ra thừa số nguyên tố.

## Số nguyên tố và phân tích duy nhất | primes | Primes and unique factorization | Established

Bài này định nghĩa số nguyên tố và chứng minh định lý cơ bản của số học: mọi số nguyên lớn hơn một là tích của các số nguyên tố theo đúng một cách. Nửa về tính duy nhất dựa trên bổ đề Euclid, mà ta chứng minh bằng đẳng thức Bézout từ bài [thuật toán Euclid](#euclid). Cuối bài, với mỗi số nguyên tố $p$, ta ghi lại số mũ của $p$ trong một số; số mũ này sẽ trở thành định giá ở [chương p-adic](#valuation).

### Số nguyên tố

:::definition Số nguyên tố và hợp số
Một số nguyên $p>1$ là **số nguyên tố** nếu các ước dương duy nhất của nó là $1$ và $p$. Một số nguyên $n>1$ không phải số nguyên tố là **hợp số**: nó viết được dưới dạng $n=ab$ với $1<a,b<n$. Số nguyên $1$ không phải số nguyên tố cũng không phải hợp số.

Các số nguyên tố nhỏ hơn $30$ là

$$2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29.$$

Chẳng hạn $91$ là hợp số vì $91=7\cdot13$, còn $97$ là số nguyên tố: nó không chia hết cho $2,3,5$ hay $7$, và nếu $97=ab$ với $1<a\le b$ thì $a^2\le97$, nên $a\le9$.

:::theorem Mọi số nguyên lớn hơn một đều có ước nguyên tố
Nếu $n>1$ thì ước nhỏ nhất $d>1$ của $n$ là số nguyên tố.

:::proof
Nếu $d$ là hợp số thì $d=ab$ với $1<a<d$. Khi đó $a\mid d$ và $d\mid n$, nên $a\mid n$, mâu thuẫn với tính nhỏ nhất của $d$.

### Bổ đề Euclid

:::theorem Bổ đề Euclid
Cho $p$ là số nguyên tố và $a,b\in\mathbb{Z}$. Nếu $p\mid ab$ thì $p\mid a$ hoặc $p\mid b$.

:::proof
Giả sử $p\mid ab$ và $p\nmid a$. Các ước dương duy nhất của $p$ là $1$ và $p$, và $p$ không chia hết $a$, nên $\gcd(p,a)=1$. Theo Bézout tồn tại các số nguyên $x,y$ với $px+ay=1$. Nhân với $b$: $b=pbx+aby$. Số hạng thứ nhất là bội của $p$, và số hạng thứ hai là bội của $ab$, do đó là bội của $p$. Vậy $p\mid b$.

Bằng quy nạp theo số thừa số, nếu $p\mid a_1a_2\cdots a_k$ thì $p$ chia hết một $a_i$ nào đó.

:::warning Cần tính nguyên tố
Bổ đề sai với hợp số. Chẳng hạn $6\mid 4\cdot9=36$, nhưng $6\nmid4$ và $6\nmid9$.

### Định lý cơ bản của số học

:::theorem Định lý cơ bản của số học
Mọi số nguyên $n>1$ viết được thành tích các số nguyên tố $n=p_1p_2\cdots p_k$. Tích này là duy nhất nếu không kể thứ tự các thừa số.

:::proof
*Sự tồn tại.* Giả sử có số nguyên lớn hơn một không phải là tích các số nguyên tố, và gọi $n$ là số nhỏ nhất như vậy. Khi đó $n$ không phải số nguyên tố, nên $n=ab$ với $1<a,b<n$. Do tính nhỏ nhất, $a$ và $b$ là tích các số nguyên tố, nên $n=ab$ cũng vậy. Mâu thuẫn này chứng minh sự tồn tại.
*Tính duy nhất.* Giả sử $p_1\cdots p_k=q_1\cdots q_l$ với mọi $p_i,q_j$ đều nguyên tố. Khi đó $p_1$ chia hết $q_1\cdots q_l$, nên theo bổ đề Euclid $p_1\mid q_j$ với một $j$ nào đó. Vì $q_j$ nguyên tố và $p_1>1$ nên $p_1=q_j$. Giản ước thừa số này ở hai vế và lặp lại. Quá trình kết thúc với $1=1$, cho thấy hai danh sách chứa cùng các số nguyên tố với cùng số bội.

Gom các số nguyên tố bằng nhau ta được **dạng chính tắc** $n=p_1^{e_1}p_2^{e_2}\cdots p_r^{e_r}$ với $p_1<p_2<\dots<p_r$ và các số mũ $e_i\ge1$.

:::example Phân tích bằng phép chia lặp
Chia cho số nguyên tố nhỏ nhất chia hết, rồi lặp lại với thương.

$$360=2\cdot180=2^2\cdot90=2^3\cdot45=2^3\cdot3\cdot15=2^3\cdot3^2\cdot5.$$

$$252=2\cdot126=2^2\cdot63=2^2\cdot3\cdot21=2^2\cdot3^2\cdot7.$$

$$198=2\cdot99=2\cdot3\cdot33=2\cdot3^2\cdot11.$$

### Có vô hạn số nguyên tố

:::theorem Định lý Euclid
Có vô hạn số nguyên tố.

:::proof
Cho $p_1,\dots,p_k$ là một danh sách hữu hạn bất kỳ các số nguyên tố. Đặt $N=p_1p_2\cdots p_k+1$. Khi đó $N>1$, nên $N$ có một ước nguyên tố $q$. Nếu $q$ là một $p_i$ nào đó thì $q$ chia hết cả $N$ lẫn $p_1\cdots p_k$, do đó chia hết hiệu của chúng là $1$, điều không thể. Vậy $q$ là một số nguyên tố không có trong danh sách. Không danh sách hữu hạn nào chứa mọi số nguyên tố.

Bản thân số $N$ không nhất thiết là số nguyên tố. Với sáu số nguyên tố đầu tiên,

$$N=2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30030+1=30031=59\cdot509.$$

Cả $59$ và $509$ đều là số nguyên tố không có trong danh sách, đúng như chứng minh dự đoán.

### Số mũ của một số nguyên tố trong một số

Với số nguyên tố $p$ và số nguyên khác không $n$, ký hiệu $v_p(n)$ là số mũ của $p$ trong dạng chính tắc của $\lvert n\rvert$, với $v_p(n)=0$ nếu $p$ không xuất hiện. Tương đương, $v_p(n)$ là số $k$ lớn nhất sao cho $p^k\mid n$. Tính phân tích duy nhất làm cho số này được xác định tốt. Đây là phần giới thiệu trước: bài [định giá](#valuation) định nghĩa $v_p$ một cách chính thức, mở rộng nó cho phân số, và biến nó thành một khoảng cách.

| $n$ | phân tích | $v_2$ | $v_3$ | $v_5$ | $v_7$ | $v_{11}$ |
|---|---|---|---|---|---|---|
| $360$ | $2^3\cdot3^2\cdot5$ | 3 | 2 | 1 | 0 | 0 |
| $252$ | $2^2\cdot3^2\cdot7$ | 2 | 2 | 0 | 1 | 0 |
| $198$ | $2\cdot3^2\cdot11$ | 1 | 2 | 0 | 0 | 1 |
| $18$ | $2\cdot3^2$ | 1 | 2 | 0 | 0 | 0 |

Hai quy tắc suy ra từ tính phân tích duy nhất. Thứ nhất, số mũ cộng lại khi nhân:

$$v_p(mn)=v_p(m)+v_p(n).$$

Thứ hai, $d\mid n$ (với $d,n$ dương) khi và chỉ khi $v_p(d)\le v_p(n)$ với mọi số nguyên tố $p$. Do đó ƯCLN lấy số mũ nhỏ hơn tại mỗi số nguyên tố:

$$v_p(\gcd(m,n))=\min(v_p(m),v_p(n)).$$

So sánh các hàng của $252$ và $198$: các giá trị nhỏ nhất là $1,2,0,0,0$, chính là hàng của $18$. Điều này khớp với $\gcd(252,198)=18$ đã tính bằng thuật toán Euclid.

```python
def factor(n):
    # chia thử; trả về {số nguyên tố: số mũ}
    out, p = {}, 2
    while p * p <= n:
        while n % p == 0:
            out[p] = out.get(p, 0) + 1
            n //= p
        p += 1
    if n > 1:
        out[n] = out.get(n, 0) + 1
    return out

print(factor(360))    # {2: 3, 3: 2, 5: 1}
print(factor(30031))  # {59: 1, 509: 1}
```

:::check
$v_3(162)$ bằng bao nhiêu?
Chia cho 3 cho đến khi thương không còn là bội của 3.
$162=2\cdot81=2\cdot3^4$, nên $v_3(162)=4$.
4

:::exercise
Phân tích $1001$ và $1716$ ra thừa số nguyên tố, và dùng các phân tích đó để tìm $\gcd(1001,1716)$.
Thử các số nguyên tố nhỏ 2, 3, 7, 11 và 13.
$1001=7\cdot11\cdot13$ và $1716=2^2\cdot3\cdot11\cdot13$. Lấy số mũ nhỏ hơn tại mỗi số nguyên tố cho $\gcd=11\cdot13=143$. Kiểm tra: $1001=143\cdot7$ và $1716=143\cdot12$.

:::exercise
Chứng minh $\sqrt2$ là số vô tỉ bằng cách dùng $v_2$.
Giả sử $\sqrt2=a/b$ với các số nguyên dương $a,b$, bình phương hai vế, và so sánh số mũ của 2 ở mỗi vế.
Từ $a^2=2b^2$ ta có $v_2(a^2)=v_2(2b^2)$. Vế trái bằng $2v_2(a)$, một số chẵn. Vế phải bằng $1+2v_2(b)$, một số lẻ. Một số nguyên không thể vừa chẵn vừa lẻ, nên không tồn tại $a,b$ như vậy.

### Tóm tắt

- Số nguyên tố là số nguyên $p>1$ mà các ước dương duy nhất là $1$ và $p$.
- Bổ đề Euclid: nếu một số nguyên tố chia hết $ab$ thì nó chia hết $a$ hoặc $b$; chứng minh dùng Bézout.
- Mọi số nguyên $n>1$ phân tích được thành tích các số nguyên tố, duy nhất nếu không kể thứ tự.
- Có vô hạn số nguyên tố.
- $v_p(n)$, số mũ của $p$ trong $n$, có tính cộng khi nhân và cho ƯCLN bằng cách lấy giá trị nhỏ nhất.

Các bài tiếp theo dùng tính nguyên tố cùng nhau và bổ đề Euclid để nghịch đảo thặng dư và kết hợp các đồng dư bằng định lý thặng dư Trung Hoa.

## Tính chia hết và đồng dư | residues | Divisibility and remainders | Established

Một chiếc đồng hồ chỉ cùng một giờ sau một số nguyên vòng quay. Số học modulo chỉ giữ lại vị trí trong một vòng. Ta sẽ dùng các đồng hồ có 2, 4, 8 và 16 vị trí.

### Dịch ký hiệu

Với các số nguyên, $m\mid a$ nghĩa là $a=mk$ với một số nguyên $k$ nào đó. Cố định $m>0$. Thuật toán chia viết mỗi số nguyên một cách duy nhất dưới dạng $a=mk+r$ với $0\le r<m$. Ở đây ta gọi $r$ là thặng dư.

Ta viết $a\equiv b\ (\mod m)$ khi $m$ chia hết $a-b$. Chẳng hạn $13$ và $5$ đồng dư modulo tám vì hiệu của chúng bằng tám. Tương tự $-1$ và $7$ đồng dư modulo tám.

```lab
residue
```

### Vì sao các chữ số cuối lại quan trọng?

Trong hệ nhị phân, mỗi vị trí có giá trị là một lũy thừa của hai. Mọi vị trí kể từ $2^q$ trở lên đều là bội của $2^q$. Do đó $q$ chữ số thấp nhất xác định số dư modulo $2^q$. Chẳng hạn $13=8+4+1$ có các chữ số nhị phân 1101. Ba chữ số cuối 101 biểu diễn số năm.

### Tính toán bằng thặng dư

Nếu $a-b$ và $c-d$ là bội của $m$ thì tổng của chúng cũng vậy. Hiệu của tích $ac-bd=(a-b)c+b(c-d)$ cũng chứa thừa số $m$ ở mỗi số hạng. Điều này giải thích vì sao ta có thể cộng và nhân bằng bất kỳ đại diện nào.

Phép chia cần cẩn thận. Modulo tám, phép nhân với ba có nghịch đảo vì $3\cdot3$ có số dư một. Phép nhân với hai đưa cả không lẫn bốn về không. Không có cách duy nhất để đi ngược lại.

:::check
Thặng dư không âm nhỏ nhất của $-3$ modulo 16 là bao nhiêu?
Cộng thêm một vòng đầy đủ.
Ta có $-3=(-1)16+13$, nên thặng dư là 13.
13

:::exercise
So sánh hạng của ma trận có các cột $(1,1)$ và $(1,-1)$ trên trường số hữu tỉ và trên trường hai phần tử.
Modulo hai, $-1$ và $1$ trùng nhau.
Trên trường số hữu tỉ, định thức bằng $-2$, cho hạng hai. Modulo hai, hai cột khác không trùng nhau, cho hạng một. Việc chỉ rõ trường là quan trọng.

## Nghịch đảo modulo và định lý thặng dư Trung Hoa | crt | Modular inverses and the Chinese remainder theorem | Established

Bài này trả lời hai câu hỏi về đồng dư. Khi nào ta có thể chia cho $a$ modulo $m$? Khi nào có thể giải đồng thời nhiều đồng dư với các modulo khác nhau? Cả hai câu trả lời đều đến từ đẳng thức Bézout của bài [thuật toán Euclid](#euclid) cùng với số học thặng dư từ bài [Tính chia hết và đồng dư](#residues).

### Nghịch đảo modulo

Cố định số nguyên $m\ge2$. Ký hiệu $\mathbb{Z}/m\mathbb{Z}$ là tập các thặng dư $\{0,1,\dots,m-1\}$ với phép cộng và phép nhân lấy modulo $m$. Bài [thặng dư](#residues) đã chỉ ra rằng các phép toán này không phụ thuộc vào đại diện được chọn.

:::definition Nghịch đảo modulo m
Số nguyên $b$ là một **nghịch đảo của $a$ modulo $m$** nếu $ab\equiv1\pmod m$. Nếu nghịch đảo tồn tại, $a$ được gọi là một **phần tử khả nghịch** (unit) modulo $m$, và ta viết $a^{-1}\bmod m$ cho thặng dư nghịch đảo.

Chẳng hạn $3\cdot3=9\equiv1\pmod 8$, nên $3$ là nghịch đảo của chính nó modulo $8$. Mặt khác $2$ không có nghịch đảo modulo $8$: mọi tích $2b$ đều chẵn, còn mọi số đồng dư với $1$ modulo $8$ đều lẻ.

:::theorem Sự tồn tại nghịch đảo
Số nguyên $a$ có nghịch đảo modulo $m$ khi và chỉ khi $\gcd(a,m)=1$. Nghịch đảo là duy nhất modulo $m$.

:::proof
Nếu $\gcd(a,m)=1$, Bézout cho $ax+my=1$, nên $ax\equiv1\pmod m$ và $x$ là một nghịch đảo. Ngược lại, nếu $ab\equiv1\pmod m$ thì $ab-1=mk$ với một $k$ nào đó, nên $ab-mk=1$, và mọi ước chung của $a$ và $m$ đều chia hết $1$. Về tính duy nhất, nếu $ab\equiv ab'\equiv1$, nhân $ab\equiv ab'$ với $b$ và dùng $ba\equiv1$ để được $b\equiv b'$.

:::example Nghịch đảo của 7 modulo 26
Chạy thuật toán Euclid cho $(26,7)$ rồi thế ngược.

$$\begin{aligned}26&=3\cdot7+5\\7&=1\cdot5+2\\5&=2\cdot2+1\end{aligned}$$

$$\begin{aligned}1&=5-2\cdot2\\&=5-2\cdot(7-5)=3\cdot5-2\cdot7\\&=3\cdot(26-3\cdot7)-2\cdot7=3\cdot26-11\cdot7.\end{aligned}$$

Vậy $7\cdot(-11)\equiv1\pmod{26}$. Đại diện không âm nhỏ nhất là $-11+26=15$. Kiểm tra: $7\cdot15=105=4\cdot26+1$.

Trong Python 3.8 trở lên, `pow(a, -1, m)` trả về nghịch đảo và báo lỗi `ValueError` khi $\gcd(a,m)\neq1$.

```python
print(pow(7, -1, 26))   # 15
print(pow(3, -1, 8))    # 3
```

Khi $m=p$ là số nguyên tố, mọi $a$ với $p\nmid a$ đều nguyên tố cùng nhau với $p$. Do đó mọi thặng dư khác không modulo $p$ đều khả nghịch, và $\mathbb{Z}/p\mathbb{Z}$ là một trường. Trường này thường được ký hiệu là $\mathbb{F}_p$.

### Định lý thặng dư Trung Hoa

:::theorem Định lý thặng dư Trung Hoa
Cho $m_1,\dots,m_k$ là các số nguyên dương đôi một nguyên tố cùng nhau, và đặt $M=m_1m_2\cdots m_k$. Với mọi số nguyên $a_1,\dots,a_k$, hệ
$x\equiv a_1\pmod{m_1},\ \dots,\ x\equiv a_k\pmod{m_k}$
có nghiệm, và hai nghiệm bất kỳ đồng dư với nhau modulo $M$.

:::proof
*Xây dựng.* Đặt $M_i=M/m_i$, tích của các modulo còn lại. Mỗi $m_j$ với $j\neq i$ nguyên tố cùng nhau với $m_i$, nên $M_i$ nguyên tố cùng nhau với $m_i$ (một số nguyên tố chia hết $m_i$ và $M_i$ sẽ chia hết một $m_j$ nào đó, theo bổ đề Euclid). Gọi $y_i$ là một nghịch đảo của $M_i$ modulo $m_i$. Đặt $x=\sum_i a_iM_iy_i$. Với $j\neq i$, $m_i\mid M_j$, nên modulo $m_i$ chỉ còn lại số hạng thứ $i$: $x\equiv a_iM_iy_i\equiv a_i\pmod{m_i}$.
*Tính duy nhất.* Nếu $x$ và $x'$ là các nghiệm thì mỗi $m_i$ chia hết $x-x'$. Các số đôi một nguyên tố cùng nhau cùng chia hết $n$ thì tích của chúng chia hết $n$ (theo tính phân tích duy nhất, các ước nguyên tố của những $m_i$ khác nhau là rời nhau). Vậy $M\mid x-x'$.

:::example x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7)
Ở đây $M=105$, $M_1=35$, $M_2=21$, $M_3=15$. Tìm từng nghịch đảo:

$$\begin{aligned}M_1=35&\equiv2\pmod3, & 2\cdot2&=4\equiv1, & y_1&=2,\\M_2=21&\equiv1\pmod5, & & & y_2&=1,\\M_3=15&\equiv1\pmod7, & & & y_3&=1.\end{aligned}$$

$$x=2\cdot35\cdot2+3\cdot21\cdot1+2\cdot15\cdot1=140+63+30=233.$$

Rút gọn modulo $105$: $233-2\cdot105=23$. Kiểm tra: $23=7\cdot3+2$, $23=4\cdot5+3$, $23=3\cdot7+2$. Các nghiệm đúng là $x\equiv23\pmod{105}$.

Giả thiết nguyên tố cùng nhau là cần thiết. Hệ $x\equiv0\pmod2$, $x\equiv1\pmod4$ vô nghiệm, vì đồng dư thứ hai buộc $x$ phải lẻ.

### Z/15 như một tích

:::note Ký hiệu
$A\times B$ là tập các cặp $(a,b)$ với $a\in A$ và $b\in B$. Với các thặng dư, các cặp được cộng và nhân theo từng thành phần.

Định lý nói nhiều hơn "có nghiệm". Rút gọn modulo $3$ và modulo $5$ xác định một ánh xạ

$$\varphi:\mathbb{Z}/15\mathbb{Z}\to\mathbb{Z}/3\mathbb{Z}\times\mathbb{Z}/5\mathbb{Z},\qquad x\mapsto(x\bmod3,\ x\bmod5).$$

Định lý thặng dư Trung Hoa nói rằng $\varphi$ là một song ánh. Nó bảo toàn phép cộng và phép nhân theo từng tọa độ, vì rút gọn modulo $3$ hay modulo $5$ đều bảo toàn chúng. Một song ánh bảo toàn cả hai phép toán là một **đẳng cấu vành**, viết là $\mathbb{Z}/15\mathbb{Z}\cong\mathbb{Z}/3\mathbb{Z}\times\mathbb{Z}/5\mathbb{Z}$.

Bảng liệt kê, với mỗi cặp $(r,s)$, số $x$ duy nhất giữa $0$ và $14$ sao cho $x\equiv r\pmod3$ và $x\equiv s\pmod5$.

| hàng $x\bmod3$, cột $x\bmod5$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 0 | 0 | 6 | 12 | 3 | 9 |
| 1 | 10 | 1 | 7 | 13 | 4 |
| 2 | 5 | 11 | 2 | 8 | 14 |

Mỗi thặng dư trong mười lăm thặng dư xuất hiện đúng một lần. Phép nhân có thể thực hiện trong cách nhìn nào cũng được. Chẳng hạn $7\cdot8=56=3\cdot15+11$, nên $7\cdot8\equiv11\pmod{15}$. Theo cặp, $\varphi(7)=(1,2)$ và $\varphi(8)=(2,3)$, và

$$(1,2)\cdot(2,3)=(1\cdot2\bmod3,\ 2\cdot3\bmod5)=(2,1)=\varphi(11).$$

Một thặng dư khả nghịch modulo $15$ khi và chỉ khi cả hai tọa độ đều khả nghịch, tức là $r\neq0$ và $s\neq0$. Điều đó cho $2\cdot4=8$ phần tử khả nghịch modulo $15$.

Dùng phòng thí nghiệm để chọn một thặng dư modulo $3$ và một thặng dư modulo $5$. Lưới sẽ tô sáng thặng dư duy nhất modulo $15$ khớp với cả hai.

```lab
crt
```

:::check
Số $x$ nào với $0\le x<15$ thỏa mãn $x\equiv2\pmod3$ và $x\equiv4\pmod5$?
Đọc hàng 2, cột 4 của bảng, hoặc liệt kê các số đồng dư với 4 mod 5.
Trong các số $4,9,14$, chỉ có $14=4\cdot3+2$ cho số dư $2$ khi chia cho $3$.
14

:::exercise
Tìm nghịch đảo của $11$ modulo $40$ bằng thuật toán Euclid mở rộng.
Chia 40 cho 11, rồi chia 11 cho số dư, và tiếp tục.
$40=3\cdot11+7$, $11=1\cdot7+4$, $7=1\cdot4+3$, $4=1\cdot3+1$. Thế ngược: $1=4-3=4-(7-4)=2\cdot4-7=2(11-7)-7=2\cdot11-3\cdot7=2\cdot11-3(40-3\cdot11)=11\cdot11-3\cdot40$. Vậy $11^{-1}\equiv11\pmod{40}$. Kiểm tra: $121=3\cdot40+1$.

:::exercise
Giải hệ $x\equiv1\pmod4$ và $x\equiv3\pmod9$.
Dùng chứng minh kiến thiết với $M=36$, $M_1=9$, $M_2=4$.
$9\equiv1\pmod4$, nên $y_1=1$. $4\cdot7=28\equiv1\pmod9$, nên $y_2=7$. Khi đó $x=1\cdot9\cdot1+3\cdot4\cdot7=9+84=93\equiv93-72=21\pmod{36}$. Kiểm tra: $21=5\cdot4+1$ và $21=2\cdot9+3$.

### Tóm tắt

- $a$ khả nghịch modulo $m$ khi và chỉ khi $\gcd(a,m)=1$; thuật toán Euclid mở rộng tính được nghịch đảo.
- Modulo một số nguyên tố $p$, mọi thặng dư khác không đều khả nghịch, nên $\mathbb{Z}/p\mathbb{Z}=\mathbb{F}_p$ là một trường.
- Với các modulo đôi một nguyên tố cùng nhau, hệ đồng dư có nghiệm, duy nhất modulo tích, cho bởi $x=\sum a_iM_iy_i$.
- Phép rút gọn cho một đẳng cấu vành $\mathbb{Z}/15\mathbb{Z}\cong\mathbb{Z}/3\mathbb{Z}\times\mathbb{Z}/5\mathbb{Z}$, và tổng quát $\mathbb{Z}/M\cong\prod\mathbb{Z}/m_i$.

Bài tiếp theo dùng các phần tử khả nghịch modulo $m$, cùng sự kiện rằng nhân với một phần tử khả nghịch hoán vị chúng, để chứng minh định lý Fermat và định lý Euler.

## Định lý nhỏ Fermat và định lý Euler | fermat | Fermat's little theorem and Euler's theorem | Established

Bài này chứng minh rằng $a^{p-1}\equiv1\pmod p$ với số nguyên tố $p$ không chia hết $a$, và mở rộng phát biểu cho mọi modulo bằng hàm Euler $\varphi$. Cả hai chứng minh chỉ dùng một sự kiện từ [bài định lý thặng dư Trung Hoa](#crt): nhân với một phần tử khả nghịch modulo $m$ hoán vị các phần tử khả nghịch modulo $m$. Ta cũng chỉ ra cách tính nhanh lũy thừa lớn modulo $m$, và cách một phép thử Fermat thất bại chứng minh một số là hợp số.

### Nhân với một phần tử khả nghịch hoán vị các thặng dư

:::theorem Bổ đề hoán vị
Cho $m\ge2$ và $a$ nguyên tố cùng nhau với $m$. Nếu $r_1,\dots,r_n$ là các thặng dư trong $\{1,\dots,m-1\}$ nguyên tố cùng nhau với $m$, thì $ar_1,\dots,ar_n$, sau khi rút gọn modulo $m$, là chính các thặng dư đó theo một thứ tự nào đó.

:::proof
Mỗi $ar_i$ nguyên tố cùng nhau với $m$, vì một số nguyên tố chia hết $m$ và $ar_i$ sẽ chia hết $a$ hoặc $r_i$ theo bổ đề Euclid. Nếu $ar_i\equiv ar_j\pmod m$, nhân với $a^{-1}\bmod m$ ta được $r_i\equiv r_j$, nên $i=j$. Như vậy phép nhân với $a$ đưa $n$ thặng dư thành $n$ thặng dư phân biệt của cùng tập đó. Một đơn ánh từ một tập hữu hạn vào chính nó là một hoán vị.

:::example Nhân với 3 modulo 7
Các thặng dư khác không modulo $7$ là $1,2,3,4,5,6$. Nhân mỗi số với $3$ rồi rút gọn:

$$3,\ 6,\ 9\equiv2,\ 12\equiv5,\ 15\equiv1,\ 18\equiv4.$$

Danh sách $3,6,2,5,1,4$ chứa mỗi số $1,\dots,6$ đúng một lần.

### Định lý nhỏ Fermat

:::theorem Định lý nhỏ Fermat
Cho $p$ là số nguyên tố và $a$ là số nguyên với $p\nmid a$. Khi đó $a^{p-1}\equiv1\pmod p$. Với mọi số nguyên $a$, $a^p\equiv a\pmod p$.

:::note Ký hiệu
$n!$, đọc là "$n$ giai thừa", là tích $1\cdot2\cdots n$. Vậy $4!=24$, và $(p-1)!=1\cdot2\cdots(p-1)$. Theo quy ước $0!=1$.

:::proof
Theo bổ đề hoán vị, $a\cdot1,a\cdot2,\dots,a\cdot(p-1)$ là $1,2,\dots,p-1$ theo một thứ tự nào đó modulo $p$. Nhân tất cả lại: $a^{p-1}\cdot(p-1)!\equiv(p-1)!\pmod p$. Mỗi thừa số của $(p-1)!$ nguyên tố cùng nhau với $p$, nên $(p-1)!$ khả nghịch modulo $p$. Giản ước nó ta được $a^{p-1}\equiv1$. Nhân với $a$ cho $a^p\equiv a$; khi $p\mid a$ cả hai vế đều bằng $0$ modulo $p$.

:::example Kiểm tra p = 5 và p = 7
Với $p=5$ và $a=1,2,3,4$:

$$1^4=1,\quad 2^4=16=3\cdot5+1,\quad 3^4=81=16\cdot5+1,\quad 4^4=256=51\cdot5+1.$$

Với $p=7$, $a=3$: $3^2=9\equiv2$, $3^3\equiv2\cdot3=6$, $3^6=(3^3)^2\equiv36=5\cdot7+1\equiv1$.

Một hệ quả: để rút gọn $a^e$ modulo $p$, trước hết rút gọn số mũ modulo $p-1$. Chẳng hạn $100=16\cdot6+4$, nên

$$3^{100}=(3^6)^{16}\cdot3^4\equiv1^{16}\cdot81\equiv81-77=4\pmod7.$$

### Hàm Euler và định lý Euler

:::definition Hàm Euler
Với $m\ge1$, $\varphi(m)$ là số các số nguyên $k$ với $1\le k\le m$ và $\gcd(k,m)=1$. Tương đương, $\varphi(m)$ là số phần tử khả nghịch modulo $m$.

Một số giá trị nhỏ: $\varphi(1)=1$, và với số nguyên tố $p$, $\varphi(p)=p-1$. Với $m=12$, các số nguyên tố cùng nhau với $12$ trong $1,\dots,12$ là $1,5,7,11$, nên $\varphi(12)=4$. Với $m=15$, [bảng định lý thặng dư Trung Hoa](#crt) cho thấy $\varphi(15)=2\cdot4=8$. Tổng quát, với $m,n$ nguyên tố cùng nhau, định lý thặng dư Trung Hoa cho $\varphi(mn)=\varphi(m)\varphi(n)$, và với lũy thừa của số nguyên tố $\varphi(p^k)=p^k-p^{k-1}$, vì các phần tử không khả nghịch trong $1,\dots,p^k$ là $p^{k-1}$ bội của $p$.

| $m$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 12 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $\varphi(m)$ | 1 | 2 | 2 | 4 | 2 | 6 | 4 | 6 | 4 | 4 | 8 |

:::theorem Định lý Euler
Nếu $\gcd(a,m)=1$ thì $a^{\varphi(m)}\equiv1\pmod m$.

:::proof
Gọi $r_1,\dots,r_n$ với $n=\varphi(m)$ là các phần tử khả nghịch modulo $m$. Theo bổ đề hoán vị, $ar_1,\dots,ar_n$ là chính các thặng dư đó theo thứ tự khác. Nhân lại ta được $a^n\,r_1\cdots r_n\equiv r_1\cdots r_n\pmod m$. Tích $r_1\cdots r_n$ khả nghịch, nên giản ước nó.

Với $m=p$ nguyên tố, đây là định lý Fermat. Với $m=8$, $\varphi(8)=4$, và quả thật $3^4=81=10\cdot8+1$, $5^4=625=78\cdot8+1$, $7^4=2401=300\cdot8+1$.

### Lũy thừa modulo nhanh

Tính $a^e$ rồi mới rút gọn là lãng phí: $a^e$ có khoảng $e\log_{10}a$ chữ số thập phân. Thay vào đó, viết $e$ trong hệ nhị phân, bình phương liên tiếp, và rút gọn sau mỗi phép nhân. Khi đó các số xuất hiện không bao giờ vượt quá $m^2$, và số phép nhân nhiều nhất khoảng $2\log_2 e$. Logarit đã được giới thiệu trong bài [Bit, tốc độ tăng và giới hạn](#growth).

:::example 3 mũ 13 modulo 7
Vì $13=8+4+1$, bình phương ba lần:

$$3^1\equiv3,\quad 3^2=9\equiv2,\quad 3^4\equiv2^2=4,\quad 3^8\equiv4^2=16\equiv2\pmod7.$$

$$3^{13}=3^8\cdot3^4\cdot3^1\equiv2\cdot4\cdot3=24\equiv3\pmod7.$$

Định lý Fermat cho cùng kết quả: $3^{13}=3^{12}\cdot3=(3^6)^2\cdot3\equiv3$.

Hàm có sẵn `pow(a, e, m)` của Python dùng phương pháp này.

```python
def power_mod(a, e, m):
    # bình phương và nhân: trả về a**e % m
    result, base = 1, a % m
    while e > 0:
        if e & 1:
            result = result * base % m
        base = base * base % m
        e >>= 1
    return result

print(power_mod(3, 13, 7), pow(3, 13, 7))   # 3 3
print(pow(2, 14, 15))                        # 4
```

### Một phép thử chứng minh tính hợp số

Định lý Fermat nói: nếu $n$ nguyên tố và $n\nmid a$ thì $a^{n-1}\equiv1\pmod n$. Đọc theo dạng phản đảo, nếu $a^{n-1}\not\equiv1\pmod n$ với một $a$ nào đó mà $n\nmid a$, thì $n$ **không** phải số nguyên tố. Điều này chứng minh $n$ là hợp số mà không cần tìm ra một ước.

:::example 15 là hợp số
Lấy $n=15$, $a=2$. Vì $2^4=16\equiv1\pmod{15}$,

$$2^{14}=(2^4)^3\cdot2^2\equiv1\cdot4=4\pmod{15}.$$

Vì $4\neq1$, $15$ là hợp số.

:::warning Mệnh đề đảo sai
Vượt qua phép thử không chứng minh được tính nguyên tố. Với $n=341=11\cdot31$ ta có $2^{340}\equiv1\pmod{341}$, nhưng $341$ là hợp số. Thử một cơ số khác sẽ lộ ra điều này: $3^{340}\equiv56\pmod{341}$. Các phép thử nguyên tố trong thực tế dùng những biến thể mạnh hơn của ý tưởng này.

:::check
$2^{10}$ modulo $11$ bằng bao nhiêu?
Dùng định lý Fermat với $p=11$.
$11$ là số nguyên tố và không chia hết $2$, nên $2^{10}\equiv1$. Tính trực tiếp, $1024=93\cdot11+1$.
1

:::exercise
Tính $5^{117}\bmod 13$ bằng tay.
Rút gọn số mũ modulo $12$.
$13$ là số nguyên tố, nên $5^{12}\equiv1$. Vì $117=9\cdot12+9$, $5^{117}\equiv5^9$. Ta có $5^2=25\equiv12\equiv-1$, nên $5^4\equiv1$ và $5^8\equiv1$, do đó $5^9\equiv5$. Đáp số là $5$.

:::exercise
Chứng tỏ $21$ là hợp số bằng phép thử Fermat với cơ số $2$, không cần phân tích.
Tính $2^{20}\bmod 21$ bằng cách dùng $2^6=64$.
$64=3\cdot21+1$, nên $2^6\equiv1\pmod{21}$. Khi đó $2^{20}=(2^6)^3\cdot2^2\equiv4$. Vì $4\not\equiv1\pmod{21}$, định lý Fermat cho thấy $21$ không phải số nguyên tố.

### Tóm tắt

- Nhân với một phần tử khả nghịch modulo $m$ hoán vị các phần tử khả nghịch modulo $m$.
- Fermat: $a^{p-1}\equiv1\pmod p$ khi $p$ nguyên tố và $p\nmid a$.
- Euler: $a^{\varphi(m)}\equiv1\pmod m$ khi $\gcd(a,m)=1$, trong đó $\varphi(m)$ đếm số phần tử khả nghịch modulo $m$.
- Phương pháp bình phương và nhân tính $a^e\bmod m$ với khoảng $2\log_2e$ phép nhân; `pow(a, e, m)` làm điều này.
- Một cơ số $a$ với $a^{n-1}\not\equiv1\pmod n$ chứng minh $n$ là hợp số; mệnh đề đảo sai.

Bài tiếp theo dùng định lý Fermat để xác định thặng dư nào là số chính phương; bài về tốc độ tăng và logarit sau đó dùng lại các khai triển nhị phân là nền tảng của phương pháp bình phương và nhân.

## Thặng dư bậc hai và ký hiệu Legendre | quadres | Quadratic residues and the Legendre symbol | Established

Bài này hỏi những thặng dư nào modulo một số nguyên tố $p$ là số chính phương. Bài định nghĩa thặng dư bậc hai và ký hiệu Legendre, rồi chứng minh tiêu chuẩn Euler, cho phép quyết định tính chính phương chỉ bằng một phép tính lũy thừa. Chứng minh kết hợp [định lý nhỏ Fermat](#fermat) với sự kiện trong bài [đa thức](#polynomials): một đa thức bậc $d$ trên một trường có nhiều nhất $d$ nghiệm.

### Số chính phương modulo một số nguyên tố

Trong toàn bài, $p$ là một số nguyên tố lẻ và $\mathbb{F}_p=\mathbb{Z}/p\mathbb{Z}$ là trường các thặng dư modulo $p$.

:::definition Thặng dư bậc hai
Cho $a$ là số nguyên với $p\nmid a$. Ta nói $a$ là **thặng dư bậc hai** (quadratic residue) modulo $p$ nếu phương trình $x^2\equiv a\pmod p$ có nghiệm $x$. Trái lại, $a$ là **bất thặng dư bậc hai** (quadratic non-residue) modulo $p$. Thặng dư $0$ không được xếp vào loại nào.

Để tìm các thặng dư bậc hai, bình phương mọi thặng dư khác không rồi rút gọn. Với $p=5$:

$$1^2=1,\quad 2^2=4,\quad 3^2=9\equiv4,\quad 4^2=16\equiv1.$$

Với $p=7$:

$$1^2=1,\quad 2^2=4,\quad 3^2=9\equiv2,\quad 4^2=16\equiv2,\quad 5^2=25\equiv4,\quad 6^2=36\equiv1.$$

Với $p=11$, bình phương của $1,\dots,10$ rút gọn thành $1,4,9,5,3,3,5,9,4,1$, vì $16=11+5$, $25=22+3$, $36=33+3$, $49=44+5$, $64=55+9$, $81=77+4$ và $100=99+1$. Với $p=13$, bình phương của $1,\dots,12$ rút gọn thành $1,4,9,3,12,10,10,12,3,9,4,1$.

| $p$ | thặng dư bậc hai | bất thặng dư |
|---|---|---|
| $5$ | $1,4$ | $2,3$ |
| $7$ | $1,2,4$ | $3,5,6$ |
| $11$ | $1,3,4,5,9$ | $2,6,7,8,10$ |
| $13$ | $1,3,4,9,10,12$ | $2,5,6,7,8,11$ |

Ở mỗi hàng, hai danh sách có cùng độ dài. Định lý sau giải thích điều này.

:::theorem Một nửa số thặng dư khác không là số chính phương
Modulo một số nguyên tố lẻ $p$ có đúng $(p-1)/2$ thặng dư bậc hai và $(p-1)/2$ bất thặng dư.

:::proof
Xét ánh xạ $x\mapsto x^2$ trên $p-1$ thặng dư khác không. Giả sử $x^2\equiv y^2\pmod p$. Khi đó $p\mid(x-y)(x+y)$, và vì $p$ nguyên tố nên $p\mid x-y$ hoặc $p\mid x+y$. Vậy $y\equiv x$ hoặc $y\equiv-x$. Hai thặng dư $x$ và $-x$ khác nhau, vì $x\equiv-x$ sẽ cho $p\mid 2x$, điều không thể xảy ra khi $p$ lẻ và $p\nmid x$. Do đó mỗi số chính phương có đúng hai căn bậc hai, ánh xạ là hai-một, và ảnh của nó có $(p-1)/2$ phần tử. $(p-1)/2$ thặng dư khác không còn lại là bất thặng dư.

Chứng minh cũng cho thấy bình phương của $1,2,\dots,(p-1)/2$ đã liệt kê mỗi thặng dư bậc hai đúng một lần. Với $p=13$, đó là $1,4,9,3,12,10$.

### Ký hiệu Legendre và tiêu chuẩn Euler

:::definition Ký hiệu Legendre
Với số nguyên tố lẻ $p$ và số nguyên $a$, **ký hiệu Legendre** là
$$\left(\frac ap\right)=\begin{cases}1&\text{if }p\nmid a\text{ and }a\text{ is a quadratic residue mod }p,\\-1&\text{if }a\text{ is a non-residue mod }p,\\0&\text{if }p\mid a.\end{cases}$$

Ký hiệu chỉ phụ thuộc vào $a$ modulo $p$. Theo bảng, $\left(\frac{2}{7}\right)=1$ và $\left(\frac{2}{11}\right)=-1$.

:::theorem Tiêu chuẩn Euler
Cho $p$ là số nguyên tố lẻ và $a$ là số nguyên. Khi đó
$$a^{(p-1)/2}\equiv\left(\frac ap\right)\pmod p.$$

:::proof
Nếu $p\mid a$ thì cả hai vế bằng $0$. Giả sử $p\nmid a$ và đặt $t=a^{(p-1)/2}$. Theo định lý nhỏ Fermat, $t^2=a^{p-1}\equiv1$, nên $p\mid(t-1)(t+1)$ và $t\equiv1$ hoặc $t\equiv-1$. Nếu $a\equiv b^2$ là thặng dư thì $t\equiv b^{p-1}\equiv1$, lại theo định lý Fermat. Vậy cả $(p-1)/2$ thặng dư bậc hai đều là nghiệm của đa thức $x^{(p-1)/2}-1$ trên trường $\mathbb{F}_p$. Đa thức này có bậc $(p-1)/2$, nên có nhiều nhất $(p-1)/2$ nghiệm, do đó không có nghiệm nào khác. Một bất thặng dư $a$ không phải là nghiệm, nên $t\not\equiv1$, chỉ còn lại $t\equiv-1$.

:::example Tiêu chuẩn Euler modulo 11
Với $a=3$: $3^5=243=22\cdot11+1$, nên $3^5\equiv1$ và $\left(\frac{3}{11}\right)=1$. Quả thật $5^2=25\equiv3$.
Với $a=2$: $2^5=32=3\cdot11-1$, nên $2^5\equiv-1$ và $\left(\frac{2}{11}\right)=-1$, khớp với bảng.

Với $p$ lớn, việc liệt kê các số chính phương cần khoảng $p/2$ phép nhân, trong khi [phương pháp bình phương và nhân](#fermat) tính $a^{(p-1)/2}$ chỉ với khoảng $2\log_2p$ phép nhân.

### Tính nhân tính

:::theorem Ký hiệu có tính nhân tính
Với mọi số nguyên tố lẻ $p$ và mọi số nguyên $a,b$,
$$\left(\frac{ab}{p}\right)=\left(\frac ap\right)\left(\frac bp\right).$$

:::proof
Theo tiêu chuẩn Euler, $\left(\frac{ab}{p}\right)\equiv(ab)^{(p-1)/2}=a^{(p-1)/2}\,b^{(p-1)/2}\equiv\left(\frac ap\right)\left(\frac bp\right)\pmod p$. Cả hai vế thuộc $\{-1,0,1\}$, và hai số trong tập này đồng dư modulo $p\ge3$ thì bằng nhau.

Nói bằng lời: thặng dư nhân thặng dư là thặng dư, thặng dư nhân bất thặng dư là bất thặng dư, và bất thặng dư nhân bất thặng dư là thặng dư.

:::example Tích của hai bất thặng dư modulo 13
$2^6=64=5\cdot13-1$, nên $\left(\frac{2}{13}\right)=-1$. Tiếp theo $5^2=25\equiv-1$, nên $5^6=(5^2)^3\equiv(-1)^3=-1$ và $\left(\frac{5}{13}\right)=-1$. Tính nhân tính cho
$$\left(\frac{10}{13}\right)=(-1)(-1)=1,$$
và quả thật $10$ có trong bảng: $6^2=36=2\cdot13+10$.

Vậy để tính $\left(\frac ap\right)$, chỉ cần phân tích $a$ ra thừa số và biết giá trị của ký hiệu tại $-1$ và tại mỗi thừa số nguyên tố. [Bài tiếp theo](#reciprocity) cho một quy tắc với mỗi thừa số nguyên tố.

### Khi nào $-1$ là số chính phương?

Tiêu chuẩn Euler với $a=-1$ cho $\left(\frac{-1}{p}\right)\equiv(-1)^{(p-1)/2}$. Cả hai vế đều là $\pm1$, nên chúng bằng nhau:

$$\left(\frac{-1}{p}\right)=(-1)^{(p-1)/2}=\begin{cases}1&\text{if }p\equiv1\pmod4,\\-1&\text{if }p\equiv3\pmod4.\end{cases}$$

Bảng cho cùng kết quả: $-1\equiv4$ là số chính phương modulo $5$ và $-1\equiv12$ là số chính phương modulo $13$, còn $-1\equiv6$ modulo $7$ và $-1\equiv10$ modulo $11$ thì không.

Điều này quyết định những số nguyên tố nào là tổng của hai bình phương. Giả sử một số nguyên tố lẻ thỏa mãn $p=x^2+y^2$ với các số nguyên $x,y$. Khi đó $p\nmid y$, vì nếu không thì $p$ cũng chia hết $x$ và $p^2\mid p$. Gọi $y^{-1}$ là một nghịch đảo của $y$ modulo $p$. Nhân $x^2\equiv-y^2$ với $(y^{-1})^2$ ta được $(xy^{-1})^2\equiv-1$. Vậy $-1$ là số chính phương và $p\equiv1\pmod4$. Chiều ngược lại cũng đúng.

:::theorem Định lý hai bình phương của Fermat
Một số nguyên tố lẻ $p$ là tổng của hai bình phương số nguyên khi và chỉ khi $p\equiv1\pmod4$.

Chiều "tổng của hai bình phương kéo theo $p\equiv1\pmod4$" là lập luận ở trên. Ta phát biểu chiều còn lại mà không chứng minh; xem Dummit–Foote, *Abstract Algebra*, Mục 8.3, nơi nó được chứng minh bằng số nguyên Gauss. Ví dụ: $5=1^2+2^2$, $13=2^2+3^2$, $17=1^2+4^2$, trong khi $3,7,11,19$ không là tổng của hai bình phương.

Câu hỏi này trở lại trong bài [đếm điểm](#finitepoints), nơi $\left(\frac{-1}{p}\right)$ quyết định đường tròn $x^2+y^2=1$ có bao nhiêu điểm trên $\mathbb{F}_p$, và trong bài [vành số nguyên](#integers), nơi nó quyết định cách $p$ phân tích trong $\mathbb{Z}[i]$.

```python
def legendre(a, p):
    # tiêu chuẩn Euler: trả về 1, -1 hoặc 0
    t = pow(a, (p - 1) // 2, p)
    return -1 if t == p - 1 else t

p = 13
print(sorted({x * x % p for x in range(1, p)}))   # [1, 3, 4, 9, 10, 12]
print([legendre(a, p) for a in range(1, p)])      # [1, -1, 1, 1, -1, -1, -1, -1, 1, 1, -1, 1]
print([q for q in [5, 7, 11, 13, 17, 19] if legendre(-1, q) == 1])   # [5, 13, 17]
```

:::check
$\left(\frac{6}{13}\right)$ bằng bao nhiêu?
Dùng $6=2\cdot3$ và các giá trị $\left(\frac{2}{13}\right)=-1$, $\left(\frac{3}{13}\right)=1$.
Theo tính nhân tính, $\left(\frac{6}{13}\right)=(-1)\cdot1=-1$. Bảng xác nhận $6$ không nằm trong $1,3,4,9,10,12$.
-1

:::exercise
Dùng tiêu chuẩn Euler để quyết định $3$ có phải là thặng dư bậc hai modulo $17$ hay không, rồi xác nhận bằng cách liệt kê các số chính phương modulo $17$.
Tính $3^8\bmod17$ bằng cách bình phương liên tiếp.
$3^2=9$, $3^4=81=4\cdot17+13\equiv-4$, $3^8\equiv16\equiv-1$. Vậy $\left(\frac{3}{17}\right)=-1$ và $3$ là bất thặng dư. Bình phương của $1,\dots,8$ modulo $17$ là $1,4,9,16,8,2,15,13$, và $3$ không nằm trong số đó.

:::exercise
Liệt kê các số nguyên tố $p<30$ với $\left(\frac{-1}{p}\right)=1$ và viết mỗi số thành tổng của hai bình phương.
Đó là các số nguyên tố $p\equiv1\pmod4$.
Các số nguyên tố nhỏ hơn $30$ đồng dư $1$ modulo $4$ là $5,13,17,29$. Khi đó $5=1^2+2^2$, $13=2^2+3^2$, $17=1^2+4^2$ và $29=2^2+5^2$.

### Tóm tắt

- Modulo một số nguyên tố lẻ $p$, có đúng $(p-1)/2$ thặng dư khác không là số chính phương, vì $x\mapsto x^2$ là ánh xạ hai-một.
- Ký hiệu Legendre $\left(\frac ap\right)$ bằng $1$, $-1$ hoặc $0$ tùy theo $a$ là thặng dư, bất thặng dư hay chia hết cho $p$.
- Tiêu chuẩn Euler: $a^{(p-1)/2}\equiv\left(\frac ap\right)\pmod p$; chứng minh dùng định lý Fermat và cận số nghiệm của đa thức.
- Ký hiệu có tính nhân tính, và $\left(\frac{-1}{p}\right)=1$ đúng khi $p\equiv1\pmod4$, tức là các số nguyên tố là tổng của hai bình phương.

Bài tiếp theo dùng tính nhân tính và $\left(\frac{-1}{p}\right)$ để tính nhanh $\left(\frac ap\right)$ nhờ luật thuận nghịch bậc hai.

## Luật thuận nghịch bậc hai | reciprocity | Quadratic reciprocity | Established

[Bài trước](#quadres) đã định nghĩa ký hiệu Legendre $\left(\frac ap\right)$, chứng minh tiêu chuẩn Euler và chỉ ra rằng ký hiệu có tính nhân tính. Bài này phát biểu luật thuận nghịch bậc hai, liên hệ $\left(\frac pq\right)$ với $\left(\frac qp\right)$ cho hai số nguyên tố lẻ, cùng với hai luật bổ sung cho $-1$ và $2$. Với ba quy tắc này, mọi ký hiệu Legendre đều tính được bằng cách rút gọn lặp lại, giống như [thuật toán Euclid](#euclid).

### Phát biểu

:::theorem Luật thuận nghịch bậc hai
Cho $p$ và $q$ là hai số nguyên tố lẻ phân biệt. Khi đó
$$\left(\frac pq\right)\left(\frac qp\right)=(-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}.$$
**Luật bổ sung thứ nhất:** $\left(\frac{-1}{p}\right)=(-1)^{(p-1)/2}$.
**Luật bổ sung thứ hai:** $\left(\frac{2}{p}\right)=(-1)^{(p^2-1)/8}$.

Số mũ $\frac{p-1}{2}\cdot\frac{q-1}{2}$ lẻ đúng khi cả $\frac{p-1}{2}$ và $\frac{q-1}{2}$ đều lẻ, tức là khi $p\equiv q\equiv3\pmod4$. Vậy luật chính nói rằng:

$$\left(\frac pq\right)=\begin{cases}-\left(\frac qp\right)&\text{if }p\equiv q\equiv3\pmod4,\\\phantom{-}\left(\frac qp\right)&\text{otherwise.}\end{cases}$$

Luật bổ sung thứ nhất đã được chứng minh trong bài trước. Với luật thứ hai, $(p^2-1)/8$ chẵn khi $p\equiv\pm1\pmod8$ và lẻ khi $p\equiv\pm3\pmod8$. Chẳng hạn $p=7$: $(49-1)/8=6$, nên $\left(\frac27\right)=1$, và quả thật $3^2=9\equiv2\pmod7$. Với $p=5$: $(25-1)/8=3$, nên $\left(\frac25\right)=-1$.

| $p\bmod 8$ | $1$ | $3$ | $5$ | $7$ |
|---|---|---|---|---|
| $\left(\frac{-1}{p}\right)$ | $1$ | $-1$ | $1$ | $-1$ |
| $\left(\frac{2}{p}\right)$ | $1$ | $-1$ | $-1$ | $1$ |

### Tính toán bằng luật thuận nghịch

Phương pháp: rút gọn số ở trên modulo số nguyên tố ở dưới, phân tích nó ra thừa số, tách ký hiệu theo tính nhân tính, áp dụng các luật bổ sung cho $-1$ và $2$, và lật mỗi số nguyên tố lẻ bằng luật thuận nghịch. Mỗi lần lật làm các số nhỏ đi.

:::example Ký hiệu (3/7)
Cả $3$ và $7$ đều đồng dư $3$ modulo $4$, nên dấu đổi:
$$\left(\frac37\right)=-\left(\frac73\right)=-\left(\frac13\right)=-1,$$
do $7\equiv1\pmod3$. Kiểm tra bằng tiêu chuẩn Euler: $3^3=27=4\cdot7-1\equiv-1\pmod7$. Kiểm tra bằng cách bình phương: các số chính phương modulo $7$ là $1,2,4$, và $3$ không nằm trong số đó.

:::example Ký hiệu (5/11)
Ở đây $5\equiv1\pmod4$, nên dấu không đổi:
$$\left(\frac5{11}\right)=\left(\frac{11}5\right)=\left(\frac15\right)=1,$$
do $11\equiv1\pmod5$. Kiểm tra bằng tiêu chuẩn Euler: $5^2=25\equiv3$, $5^4\equiv9$, $5^5\equiv45=4\cdot11+1\equiv1\pmod{11}$. Kiểm tra bằng cách bình phương: $4^2=16\equiv5\pmod{11}$.

:::example Ký hiệu (30/67)
Modulo $67$ là số nguyên tố. Phân tích $30=2\cdot3\cdot5$ và dùng tính nhân tính:
$$\left(\frac{30}{67}\right)=\left(\frac{2}{67}\right)\left(\frac{3}{67}\right)\left(\frac{5}{67}\right).$$
Vì $67=8\cdot8+3$, luật bổ sung thứ hai cho $\left(\frac{2}{67}\right)=-1$.
Cả $3$ và $67$ đều đồng dư $3$ modulo $4$, nên $\left(\frac{3}{67}\right)=-\left(\frac{67}{3}\right)=-\left(\frac13\right)=-1$, do $67=22\cdot3+1$.
Vì $5\equiv1\pmod4$, $\left(\frac{5}{67}\right)=\left(\frac{67}{5}\right)=\left(\frac25\right)=-1$, do $67=13\cdot5+2$.
Tích bằng $(-1)(-1)(-1)=-1$, nên $30$ không là số chính phương modulo $67$.

Kết quả cuối có thể kiểm tra bằng tiêu chuẩn Euler. Ta cần $30^{33}\bmod 67$, và $33=32+1$. Bình phương liên tiếp, rút gọn sau mỗi bước:

$$30^2=900=13\cdot67+29,\quad 29^2=841=12\cdot67+37,\quad 37^2=1369=20\cdot67+29.$$

Vậy $30^2\equiv29$, $30^4\equiv37$, $30^8\equiv29$, $30^{16}\equiv37$ và $30^{32}\equiv29$. Khi đó

$$30^{33}\equiv29\cdot30=870=13\cdot67-1\equiv-1\pmod{67},$$

khớp với phép tính bằng luật thuận nghịch.

### Vì sao luật đúng: bổ đề Gauss

Ta phát biểu luật chính mà không chứng minh. Ireland–Rosen, *A Classical Introduction to Modern Number Theory*, Chương 5, cho một chứng minh đầy đủ. Một con đường cổ điển đi qua bổ đề sau, mà ta cũng phát biểu không chứng minh.

:::theorem Bổ đề Gauss
Cho $p$ là số nguyên tố lẻ và $p\nmid a$. Rút gọn mỗi số $a,2a,3a,\dots,\frac{p-1}{2}a$ về thặng dư của nó trong $\{1,\dots,p-1\}$, và gọi $\mu$ là số các thặng dư này lớn hơn $p/2$. Khi đó $\left(\frac ap\right)=(-1)^\mu$.

:::example Bổ đề Gauss với a = 2, p = 7
Các bội là $2,4,6$. Hai trong số đó, $4$ và $6$, lớn hơn $7/2$. Vậy $\mu=2$ và $\left(\frac27\right)=(-1)^2=1$, như đã tìm ở trên.

:::note Ký hiệu
$\lfloor x\rfloor$, **phần nguyên** của $x$, là số nguyên lớn nhất không vượt quá $x$. Vậy $\lfloor7/4\rfloor=1$ và $\lfloor3\rfloor=3$.

Bổ đề Gauss chứng minh luật bổ sung thứ hai. Với $a=2$, các bội $2,4,\dots,p-1$ đã ở dạng rút gọn. Có $\frac{p-1}{2}$ bội như vậy, và số bội không vượt quá $p/2$ là $\lfloor p/4\rfloor$. Vậy $\mu=\frac{p-1}{2}-\lfloor p/4\rfloor$. Viết $p=8k+r$:

| $p$ | $\frac{p-1}{2}$ | $\lfloor p/4\rfloor$ | $\mu$ | $\left(\frac2p\right)$ |
|---|---|---|---|---|
| $8k+1$ | $4k$ | $2k$ | $2k$ | $1$ |
| $8k+3$ | $4k+1$ | $2k$ | $2k+1$ | $-1$ |
| $8k+5$ | $4k+2$ | $2k+1$ | $2k+1$ | $-1$ |
| $8k+7$ | $4k+3$ | $2k+1$ | $2k+2$ | $1$ |

Đây chính là hàng thứ hai của bảng ở mục đầu. Luật chính suy ra từ bổ đề Gauss bằng một phép đếm điểm nguyên; xem tài liệu dẫn ở trên.

### Ký hiệu Jacobi

Luật thuận nghịch như đã phát biểu đòi hỏi số ở dưới là số nguyên tố, nên mỗi bước đều cần phân tích ra thừa số. Ký hiệu Jacobi bỏ đi yêu cầu này.

:::definition Ký hiệu Jacobi
Cho $n$ là số nguyên dương lẻ với phân tích ra thừa số nguyên tố $n=p_1p_2\cdots p_k$ (các số nguyên tố được lặp lại khi cần). Với số nguyên $a$, **ký hiệu Jacobi** là
$$\left(\frac an\right)=\left(\frac a{p_1}\right)\left(\frac a{p_2}\right)\cdots\left(\frac a{p_k}\right).$$

Ký hiệu Jacobi có tính nhân tính theo $a$ và tuân theo cùng luật thuận nghịch và các luật bổ sung với $m,n$ dương, lẻ và nguyên tố cùng nhau (Ireland–Rosen, Chương 5). Vì vậy nó có thể tính bằng cách rút gọn và lật mà không cần phân tích số ở dưới.

:::warning Ký hiệu Jacobi bằng 1 không có nghĩa là số chính phương
Nếu $\left(\frac an\right)=-1$ thì $a$ không là số chính phương modulo $n$, vì nó không là số chính phương modulo một $p_i$ nào đó. Chiều ngược lại sai. Với $n=15$: $\left(\frac2{15}\right)=\left(\frac23\right)\left(\frac25\right)=(-1)(-1)=1$, nhưng các số chính phương modulo $15$ là $0,1,4,6,9,10$, và $2$ không nằm trong số đó.

### Ứng dụng: căn bậc hai nào tồn tại

Luật thuận nghịch quyết định $x^2\equiv a\pmod p$ có giải được hay không mà không cần tìm $x$. Chẳng hạn $x^2\equiv30\pmod{67}$ vô nghiệm theo phép tính ở trên. Theo chiều ngược lại, $x^2\equiv10\pmod{89}$ có nghiệm: $89=11\cdot8+1$ cho $\left(\frac2{89}\right)=1$, và $\left(\frac5{89}\right)=\left(\frac{89}5\right)=\left(\frac45\right)=1$. Tìm kiếm cho $30^2=900=10\cdot89+10$.

Đây là thông tin địa phương được dùng trong [bài nguyên lý địa phương–toàn cục](#localglobal). Cho $p$ là số nguyên tố lẻ và xét dạng toàn phương $x^2+y^2-pz^2$, tức là [đường conic](#conics) $x^2+y^2=p$ sau khi thuần nhất hóa.

- Nếu $\left(\frac{-1}{p}\right)=-1$, lập luận dùng ở đó cho $p=3$ áp dụng nguyên văn: một không điểm nguyên thủy trong $\mathbb{Z}_p$ buộc $x\equiv y\equiv0$, rồi $p\mid z$, mâu thuẫn. Vậy không có không điểm trong $\mathbb{Q}_p$ và không có điểm hữu tỉ. Trường hợp này gồm $p=3,7,11,19$.
- Nếu $\left(\frac{-1}{p}\right)=1$, lấy $c$ với $c^2\equiv-1\pmod p$. [Bổ đề Hensel](#hensel) áp dụng cho $x^2+1$ tại $c$ (đạo hàm $2c$ không chia hết cho $p$) cho $x\in\mathbb{Z}_p$ với $x^2+1=0$, nên $(x,1,0)$ là một không điểm trong $\mathbb{Q}_p$. Thực ra đường conic này có điểm hữu tỉ, vì $p$ là tổng của hai bình phương theo [định lý Fermat](#quadres): $(1,2)$ với $p=5$ và $(2,3)$ với $p=13$.

Vậy điều kiện địa phương tại $p$ của họ này đúng bằng giá trị của một ký hiệu Legendre, và luật thuận nghịch tính được nó.

```python
def legendre(a, p):
    # tiêu chuẩn Euler
    t = pow(a, (p - 1) // 2, p)
    return -1 if t == p - 1 else t

odd_primes = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31]
ok = all(legendre(p, q) * legendre(q, p) == (-1) ** ((p - 1) // 2 * ((q - 1) // 2))
         for p in odd_primes for q in odd_primes if p != q)
print(ok)                                     # True
print(legendre(30, 67), pow(30, 33, 67))      # -1 66
```

:::check
$\left(\frac{7}{19}\right)$ bằng bao nhiêu?
Cả hai số nguyên tố đều đồng dư $3$ modulo $4$; lật, rút gọn $19$ modulo $7$, rồi lật lần nữa.
$\left(\frac7{19}\right)=-\left(\frac{19}7\right)=-\left(\frac57\right)=-\left(\frac75\right)=-\left(\frac25\right)=-(-1)=1$. Quả thật $8^2=64=3\cdot19+7$.
1

:::exercise
Chứng minh rằng với số nguyên tố $p>3$, $\left(\frac{-3}{p}\right)=1$ đúng khi $p\equiv1\pmod3$.
Viết $\left(\frac{-3}p\right)=\left(\frac{-1}p\right)\left(\frac3p\right)$ và áp dụng luật thuận nghịch cho $\left(\frac3p\right)$.
Vì $\frac{3-1}{2}=1$, luật thuận nghịch cho $\left(\frac3p\right)=(-1)^{(p-1)/2}\left(\frac p3\right)$. Luật bổ sung thứ nhất cho $\left(\frac{-1}p\right)=(-1)^{(p-1)/2}$. Nhân lại, $\left(\frac{-3}p\right)=(-1)^{p-1}\left(\frac p3\right)=\left(\frac p3\right)$, bằng $1$ nếu $p\equiv1\pmod3$ và bằng $\left(\frac23\right)=-1$ nếu $p\equiv2\pmod3$. Ví dụ: $p=7$, $2^2=4\equiv-3\pmod7$.

:::exercise
Quyết định $x^2\equiv21\pmod{53}$ có nghiệm hay không, rồi xác nhận bằng cách tìm một nghiệm hoặc bằng tiêu chuẩn Euler.
$53$ là số nguyên tố và $53\equiv1\pmod4$, nên không có lần đổi dấu nào.
$\left(\frac{21}{53}\right)=\left(\frac3{53}\right)\left(\frac7{53}\right)=\left(\frac{53}3\right)\left(\frac{53}7\right)=\left(\frac23\right)\left(\frac47\right)=(-1)(1)=-1$, do $53=17\cdot3+2$ và $53=7\cdot7+4$. Vậy phương trình vô nghiệm. Tiêu chuẩn Euler cho cùng kết quả: $21^{26}\equiv-1\pmod{53}$.

### Tóm tắt

- Luật thuận nghịch: với hai số nguyên tố lẻ phân biệt, $\left(\frac pq\right)=\left(\frac qp\right)$ trừ khi $p\equiv q\equiv3\pmod4$, khi đó $\left(\frac pq\right)=-\left(\frac qp\right)$.
- Các luật bổ sung: $\left(\frac{-1}p\right)=(-1)^{(p-1)/2}$ và $\left(\frac2p\right)=1$ đúng khi $p\equiv\pm1\pmod8$.
- Phân tích, rút gọn và lật cho phép tính mọi ký hiệu Legendre, chẳng hạn $\left(\frac{30}{67}\right)=-1$; tiêu chuẩn Euler xác nhận kết quả.
- Bổ đề Gauss chứng minh luật bổ sung thứ hai; ký hiệu Jacobi mở rộng các quy tắc cho số ở dưới là hợp số lẻ, nhưng giá trị $1$ không còn bảo đảm số chính phương.
- Tính giải được của $x^2+y^2=pz^2$ trong $\mathbb{Q}_p$ được quyết định bởi $\left(\frac{-1}{p}\right)$.

Bài tiếp theo, về bit và tốc độ tăng, đo các số theo độ dài tính bằng bit, thang đo dùng để đánh giá chi phí của những phép tính như thế này.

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
