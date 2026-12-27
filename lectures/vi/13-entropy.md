# 13. Entropy và phiếm hàm lượng tử | So sánh xác suất, ma trận rút gọn và giá trị phổ

## Entropy và kích thước của một lựa chọn | entropy | Entropy and the size of a choice | Established

Một chỉ số nhị phân có thể hoàn toàn dự đoán được hoặc nhận mỗi giá trị với xác suất bằng nhau. Đếm hai khả năng bỏ qua sự khác biệt này. Entropy đo lượng thông tin trung bình của một phân phối cho trước.

:::definition Entropy Shannon
Với các xác suất $p_i\ge0$ thỏa $\sum_i p_i=1$, đặt
$$H(p)=-\sum_{i:p_i>0} p_i\log_2 p_i.$$
Khi quan sát một kết quả có xác suất $p_i$, ta nhận $-\log_2 p_i$ bit. Kỳ vọng gán trọng số $p_i$ cho lượng này. Theo quy ước liên tục tại không, $0\log_2 0=0$.

:::note Ký hiệu
- $H(p)$ là entropy trong chặng này. Trong bài [Độ cao](#heights), cùng chữ cái đó chỉ độ cao của một số.
- $\ln x$ là logarit tự nhiên, cơ số $e\approx2.718$. Nó liên hệ với bit qua $\ln x=\ln2\cdot\log_2x$.
- $p\otimes q$ là phân phối của một cặp độc lập. Các xác suất của nó là các tích $p_iq_j$.

### Vì sao phân phối đều đạt cực đại?

:::theorem
Nếu $r$ kết quả có xác suất dương thì $0\le H(p)\le\log_2 r$. Dấu bằng bên phải đòi hỏi mọi xác suất dương bằng nhau.

:::proof
Cận dưới đúng cho từng số hạng. Dùng $\ln x\le x-1$ với $x>0$, dấu bằng chỉ tại một. Điều này suy ra khi tìm cực tiểu của $x-1-\ln x$ bằng đạo hàm $1-1/x$. Thay $x=1/(rp_i)$, nhân với $p_i$ rồi cộng trên các xác suất dương. Vế phải bằng $1-1=0$, vế trái bằng $(H(p)-\log_2 r)\ln 2$.

```lab
entropy
```

Với các lựa chọn độc lập, xác suất đồng thời là $p_iq_j$. Tách logarit mỗi tích rồi cộng cho $H(p\otimes q)=H(p)+H(q)$. Do đó số lựa chọn hiệu dụng $2^{H(p)}$ có tính nhân.

### Entropy đếm số từ

Với người học khoa học máy tính, entropy có một ý nghĩa cụ thể. Nó là số bit trên mỗi ký hiệu cần để gọi tên một từ dài có tần suất chữ cho trước.

:::theorem Các từ có $k$ bit một
Gọi $N(n,k)$ là số từ nhị phân dài $n$ có đúng $k$ bit một, và đặt $H=H(k/n,1-k/n)$. Khi đó
$$\frac{2^{nH}}{n+1}\le N(n,k)\le2^{nH}.$$

:::proof
Sinh các bit độc lập với xác suất $p=k/n$ cho bit một. Khi đó mọi từ có $k$ bit một có cùng xác suất $p^k(1-p)^{n-k}=2^{-nH}$. Tổng xác suất của các từ này không vượt quá $1$, đó là cận trên.

Để có cận dưới, so sánh xác suất có $j$ và $j+1$ bit một. Tỉ số của chúng là $\frac{(n-j)p}{(j+1)(1-p)}$. Nó ít nhất bằng $1$ khi $j<k$ và không quá $1$ khi $j\ge k$. Vậy $k$ là số bit một có khả năng cao nhất trong $n+1$ trường hợp, và xác suất $N(n,k)2^{-nH}$ của nó ít nhất bằng $\frac1{n+1}$.

Với $n=4$ và $k=2$, các cận là $16/5\le6\le16$. Thừa số $n+1$ ở đây có vẻ lớn. Logarit của nó chia cho $n$ tiến về không, nên trong giới hạn số bit trên mỗi ký hiệu đúng bằng $H$.

### Hai lựa chọn phụ thuộc nhau

Gọi $r_{ij}$ là các xác suất đồng thời của hai lựa chọn, với các xác suất riêng $p_i=\sum_jr_{ij}$ và $q_j=\sum_ir_{ij}$. Dùng $\ln x\le x-1$ một lần nữa, lần này với $x=p_iq_j/r_{ij}$ tại những chỗ $r_{ij}>0$. Nhân với $r_{ij}$ rồi cộng:

$$\sum_{i,j}r_{ij}\ln\frac{p_iq_j}{r_{ij}}\le\sum_{i,j}p_iq_j-1=0.$$

Vế trái bằng $(H(r)-H(p)-H(q))\ln2$. Do đó $H(r)\le H(p)+H(q)$, dấu bằng chỉ xảy ra khi hai lựa chọn độc lập. Biết một lựa chọn chỉ có thể làm giảm lượng thông tin còn lại trong lựa chọn kia.

:::check
Phân phối $(1/2,1/4,1/4)$ có bao nhiêu bit?
Các lượng thông tin là $1,2,2$.
$1/2+2/4+2/4=1.5$.
1.5|3/2|1,5

:::exercise
Sao chép một bit công bằng tới ba vị trí. Tính entropy đồng thời và tổng ba entropy riêng.
Liệt kê các bộ ba có thể xuất hiện.
Chỉ có $000$ và $111$, mỗi bộ có xác suất $1/2$. Entropy đồng thời là $1$ bit. Các entropy riêng cộng lại bằng $3$. Các bản sao phụ thuộc nhau.

## Từ giá trị kỳ dị đến ma trận rút gọn | reduced | From singular values to reduced matrices | Established

Tensor trên trường số phức có các biên độ. Để thu được xác suất tại một vị trí, trải phẳng vị trí đó đối với phần còn lại và dùng [giá trị kỳ dị](#svd).

:::definition Ma trận mật độ rút gọn
Cho $M$ là ma trận trải phẳng của $T$ khác không, vị trí được chọn đánh chỉ số hàng. Ký hiệu $M^*$ là chuyển vị liên hợp. Đặt
$$\rho=\frac{MM^*}{\Vert M\Vert_F^2}.$$
Vết bằng một vì các phần tử đường chéo trước khi chuẩn hóa là bình phương độ dài từng hàng. Với mọi cột $v$, $v^*\rho v=\Vert M^*v\Vert^2/\Vert M\Vert_F^2\ge0$. Vì thế các trị riêng tạo thành một phân phối xác suất.

### Tính $S(\rho)$

**Entropy von Neumann** $S(\rho)$ là [entropy Shannon](#entropy) của các trị riêng này. Thay $M=U\Sigma V^*$ làm triệt tiêu $V^*V$. Các trị riêng khác không là $\sigma_i^2/\sum_j\sigma_j^2$. Do đó $S(\rho)\le\log_2\operatorname{rank}M$.

:::example Biên độ không đều
Với $T=3e_0\otimes e_0+4e_1\otimes e_1$, ma trận trải phẳng có đường chéo $3,4$. Các xác suất là $9/25,16/25$. Entropy xấp xỉ $0.943$ bit. Nhân vectơ cơ sở thứ nhất tại một vị trí với $4/3$ cho hai xác suất bằng nhau và một bit trong khi hạng không đổi.

### Một ma trận không chéo

Lấy $M$ có các hàng $(1,1)$ và $(0,1)$. Khi đó $\Vert M\Vert_F^2=3$ và

$$\rho=\frac{1}{3}\begin{bmatrix}2&1\\1&1\end{bmatrix}.$$

Vết bằng $1$ và định thức bằng $\frac{2\cdot1-1\cdot1}9=\frac{1}{9}$. Các trị riêng là nghiệm của $x^2-x+\frac{1}{9}=0$, tức là $\frac{3\pm\sqrt5}6$, xấp xỉ $0.873$ và $0.127$. Entropy xấp xỉ $0.550$ bit. Hạng bằng $2$ chỉ cho biết entropy không quá $1$ bit. Entropy ghi lại hai hướng được dùng không đều đến mức nào.

### Hai phía của một lát cắt cho cùng entropy, các vị trí khác nhau thì chưa chắc

Hai ma trận $MM^*$ và $M^*M$ có cùng các trị riêng khác không, là bình phương các giá trị kỳ dị. Vì vậy entropy của một lát cắt không phụ thuộc vào việc ta tính trên hàng hay trên cột.

Với ba vị trí có ba lát cắt khác nhau. Với $T=e_0\otimes(e_0\otimes e_0+e_1\otimes e_1)$, vị trí thứ nhất giữ một vectơ cố định và có entropy $0$. Hai vị trí kia đều có entropy $1$. Tensor trên nhiều vị trí có một danh sách entropy, mỗi vị trí một số, và bài sau sẽ kết hợp chúng bằng các trọng số.

### Phép đổi cục bộ nào có ảnh hưởng

Nhân bên trái $M$ với một ma trận unita $Q$, tức ma trận thỏa $Q^*Q=I$. Khi đó $\rho$ trở thành $Q\rho Q^*$, có cùng các trị riêng. Phép quay cơ sở tại một vị trí không đổi entropy nào. Phép co giãn thì có, như ví dụ với biên độ $3$ và $4$ cho thấy. Hạng không đổi dưới mọi phép đổi khả nghịch, còn entropy chỉ không đổi dưới các phép đổi unita.

:::check
Entropy tính bằng bit của ma trận đơn vị cỡ $8$ sau chuẩn hóa là bao nhiêu?
Cả tám trị riêng bằng nhau.
$\log_2 8=3$.
3

:::exercise
Với $M$ có cả hai hàng bằng $(1,1)$, vì sao chỉ dùng độ dài hàng sẽ sai?
Giữ các phần tử ngoài đường chéo của $MM^*$.
Mọi phần tử của $\rho$ bằng $1/2$. Các trị riêng là $1,0$ nên entropy bằng không. Riêng đường chéo sẽ gợi ý một bit.

## Phiếm hàm lượng tử và bốn đỉnh hình vuông | quantum | Quantum functionals and a square of sites | Established

[Ví dụ trước](#reduced) thay đổi entropy bằng ánh xạ cục bộ khả nghịch. Điểm phổ phải giữ nguyên vì ánh xạ ngược cũng cho một phép hạn chế. Tối ưu trên mọi phép đổi cục bộ loại bỏ sự phụ thuộc đó.

:::definition Phiếm hàm lượng tử theo từng vị trí
Chọn các trọng số $\theta_i\ge0$ có tổng bằng một. Với tensor phức khác không, cho $gT$ chạy qua các phép đổi cơ sở cục bộ khả nghịch. Dùng $\rho_i$ là ma trận rút gọn đã chuẩn hóa tại vị trí $i$, đặt
$$F_\theta(T)=2^{\sup_g\sum_i\theta_i S(\rho_i(gT))}.$$
Đặt $F_\theta(0)=0$. Cận trên đúng cho phép xét cả các cấu hình giới hạn. Phải dùng cùng một $g$ cho mọi vị trí.

:::theorem Kết quả trích dẫn
Các phiếm hàm này là [điểm phổ](#spectral) cho tensor phức với trọng số theo từng vị trí. Chứng minh đầy đủ tính cộng và tính nhân nằm trong [Christandl, Vrana và Zuiddam, Mục 3](https://arxiv.org/abs/1709.07851).

### Một bit đo khoảng cách nào?

Với dây nhị phân nối $i,j$, chỉ hai vị trí đó có entropy khác không, mỗi giá trị nhiều nhất một bit theo hạng lát cắt. Dây ban đầu đạt đồng thời cả hai cực đại. Do đó $\log_2 F_\theta=\theta_i+\theta_j$. Nhân với một hệ số chung cho khoảng cách $d_{ij}=a_i+a_j$.

Với bốn đỉnh theo thứ tự vòng quanh, các tổng khoảng cách ghép cặp phải bằng nhau. Trong hình vuông Euclid cạnh một, $d_{12}+d_{34}=2$ còn $d_{13}+d_{24}=2\sqrt2$. Vậy họ này không thể biểu diễn cách đặt điểm đó. Đây là động cơ cho bài toán tương thích trong [hình học tensor Euclid](https://github.com/openai/math/tree/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026).

### Trọng số ở góc cho hạng trải phẳng

Đặt toàn bộ trọng số vào một vị trí, chẳng hạn $\theta_1=1$. Khi đó chỉ ma trận trải phẳng thứ nhất $M$ có vai trò. Nếu nó có hạng $r$, một phép đổi khả nghịch tại vị trí $1$ biến $M$ thành ma trận có $r$ hàng trực chuẩn và các hàng còn lại bằng không. Khi ấy $\rho_1$ có $r$ trị riêng bằng $1/r$, entropy của nó là $\log_2r$, và không phép đổi nào cho kết quả lớn hơn. Vậy

$$F_{(1,0,0)}(T)=\operatorname{rank}M.$$

Các phiếm hàm lượng tử lấp đầy khoảng giữa ba hạng trải phẳng. Các góc là sơ cấp. Các trọng số bên trong cho những phép thử mới.

### Trọng số bên trong nhìn thấy gì ở $W$

Với $W=e_{100}+e_{010}+e_{001}$, ma trận trải phẳng thứ nhất có hai hàng trực giao. Hàng của $e_0$ có bình phương độ dài $2$ và hàng của $e_1$ có bình phương độ dài $1$. Do đó $\rho_1$ có các phần tử đường chéo $\frac{2}{3},\frac{1}{3}$, và hai vị trí kia cũng vậy theo tính đối xứng. Với mọi trọng số $\theta$, điều này cho

$$F_\theta(W)\ge2^{H(1/3,2/3)}\approx1.890.$$

Với các trọng số bằng nhau, bài báo đã trích dẫn ở trên cho biết giá trị đúng bằng con số này. Với tensor đường chéo $D_2$, cùng phiếm hàm cho $2$. Vậy các trọng số bằng nhau phân biệt được hai tensor có cùng các hạng trải phẳng.

### Những tam giác nào khớp

Với ba vị trí, hệ phương trình $d_{ij}=a_i+a_j$ luôn có nghiệm

$$a_1=\frac{d_{12}+d_{13}-d_{23}}2,$$

và tương tự cho hai số còn lại. Bất đẳng thức tam giác làm cho cả ba số không âm. Với các cạnh $3,4,5$, chúng là $1,2,3$. Một bit chung cho cả ba vị trí khi đó nhận $1+2+3=6$, đúng nửa chu vi. Vậy một phiếm hàm lượng tử duy nhất tái tạo được hình học của mọi tam giác. Với bốn vị trí có sáu khoảng cách và chỉ bốn tham số, và hình vuông cho thấy chúng có thể mâu thuẫn.

:::check
Với ba trọng số bằng nhau, logarit giá trị của một dây nhị phân trước khi đổi tỉ lệ là bao nhiêu?
Cộng trọng số hai đầu.
$1/3+1/3=2/3$.
2/3

:::exercise
Đổi tỉ lệ ví dụ trên để mỗi cạnh của tam giác đều đơn vị có giá trị logarit bằng một. Tìm giá trị sau khi đổi tỉ lệ của tensor đường chéo nhị phân chung cho ba vị trí.
Cả ba entropy đều bằng một.
Nhân giá trị logarit với $3/2$. Tensor đường chéo có entropy trọng số $1$ nên được $3/2$, đúng bằng [nửa chu vi](#support).

## Hạng lát cắt và bổ đề đường chéo | slice-rank | Slice rank and the diagonal lemma | Elementary proof

[Hạng dưới](#subrank) cho biết ta có thể trích được đường chéo lớn đến đâu bằng các ánh xạ cục bộ. Cận từ một phép trải phẳng đòi hỏi chọn trước một vị trí. Điều gì xảy ra nếu mỗi số hạng được chọn vị trí riêng?

:::definition Hạng lát cắt của tensor ba vị trí
Một lát có dạng $a_i B_{jk}$, $b_j C_{ik}$ hoặc $c_k D_{ij}$. Thừa số ma trận có thể có hạng bất kỳ. Hạng lát cắt $\operatorname{sr}(T)$ là số lát ít nhất có tổng bằng $T$, cho phép kết hợp cả ba dạng.

Chẳng hạn $e_0\otimes I_5$ có hạng lát cắt bằng một. Hạng tensor bằng năm, như ta thấy bằng cách trải phẳng theo vị trí thứ hai rồi khai triển ma trận đơn vị. Ánh xạ cục bộ biến một lát thành một lát hoặc không vì chúng tác động riêng lên thừa số vectơ và ma trận.

### Vì sao phối hợp nhiều hướng không nén được đường chéo

:::theorem Bổ đề đường chéo
Trên mọi trường, tensor đường chéo $D_d=\sum_{i=1}^d e_i\otimes e_i\otimes e_i$ có hạng lát cắt bằng $d$.

:::proof
Tổng trên cho cận trên. Giả sử một phân rã tách riêng vị trí thứ nhất, thứ hai và thứ ba trong lần lượt $a,b,c$ lát. Nếu $a\ge d$ thì đã xong. Nếu không, chọn một phiếm hàm tuyến tính trên vị trí đầu triệt tiêu $a$ vectơ đã tách ở đó. Không gian các phiếm hàm như thế có số chiều ít nhất $d-a$.

Ta chọn được phiếm hàm $f$ có ít nhất $d-a$ tọa độ khác không. Đưa một cơ sở của không gian này về dạng bậc thang rút gọn theo hàng rồi cộng các hàng. Ở mỗi cột trụ, tổng có giá trị một, kể cả trên trường hữu hạn.

[Co tensor](#contraction) tại vị trí đầu với $f$. Tensor đường chéo trở thành ma trận có các phần tử $f(e_i)$ trên đường chéo, nên hạng ít nhất bằng $d-a$. Nhóm đầu biến mất và mỗi lát còn lại cho ma trận hạng nhiều nhất một. Vậy $d-a\le b+c$, điều phải chứng minh.

Suy ra $Q(T)\le\operatorname{sr}(T)\le R(T)$. Bất đẳng thức đầu dùng tính đơn điệu và bổ đề. Bất đẳng thức sau đúng vì mỗi tensor đơn là một lát. Xem [lập luận đường chéo của Tao](https://terrytao.wordpress.com/2016/05/18/a-symmetric-formulation-of-the-croot-lev-pach-ellenberg-gijswijt-capset-bound/).

### Hạng lát cắt so với một phép trải phẳng

Trải phẳng $T$ với vị trí thứ nhất làm hàng, và giả sử hạng bằng $r$. Một [phân tích theo hạng](#factor) viết $T$ thành tổng của $r$ tích, mỗi tích gồm một vectơ tại vị trí $1$ và một ma trận trên hai vị trí còn lại. Đó là các lát dạng thứ nhất. Do đó hạng lát cắt không vượt quá từng hạng trong ba hạng trải phẳng:

$$Q(T)\le\operatorname{sr}(T)\le\min(R_1,R_2,R_3),$$

trong đó $R_i$ là hạng của ma trận trải phẳng tách riêng vị trí $i$. Vì vậy cận cho hạng dưới bằng số lát không bao giờ kém cận từ phép trải phẳng. Nó có thể tốt hơn hẳn khi các mảnh được gán cho những vị trí khác nhau, như sẽ xảy ra với nhiều bản sao của $W$ ở bài sau.

### Chọn phiếm hàm trong một trường hợp nhỏ

Lấy $d=3$ trên trường hai phần tử, và giả sử một lát dạng thứ nhất dùng vectơ $(1,1,0)$. Phiếm hàm $f=(f_1,f_2,f_3)$ triệt tiêu nó khi $f_1+f_2=0$. Một cơ sở rút gọn của các phiếm hàm này là $(1,1,0)$ và $(0,0,1)$. Tổng $(1,1,1)$ của chúng có ba tọa độ khác không, trong khi chứng minh bảo đảm ít nhất $d-a=2$.

Việc cộng các hàng đã rút gọn là quan trọng. Trên trường nhỏ, một tổ hợp ngẫu nhiên có thể triệt tiêu, chẳng hạn $(1,1,0)+(1,1,0)=(0,0,0)$. Ở dạng rút gọn, mỗi cột trụ chỉ chứa một số $1$, nên không gì bị triệt tiêu tại đó.

:::check
Một phân rã của $D_{11}$ dùng ba lát dạng đầu và hai lát dạng thứ hai. Cần ít nhất bao nhiêu lát dạng thứ ba?
Gán mỗi phần tử đường chéo cho một dạng.
Bổ đề đòi hỏi $11-3-2=6$. Gán các phần tử đường chéo khác nhau cho từng lát thì đạt cận.
6

:::exercise
Tìm hạng lát cắt của $W=e_{100}+e_{010}+e_{001}$.
Kiểm tra xem có phép trải phẳng theo một vị trí nào cho hạng một không.
Mọi phép trải phẳng như vậy đều có hạng hai nên một lát không đủ. Nhóm theo bit đầu tiên cho hai lát. Bài sau sẽ đếm số lát khi có nhiều bản sao.

## Entropy giới hạn hạng dưới của W như thế nào | w-entropy | How entropy limits the subrank of W | Elementary proof

Ta đã chứng minh $W$ có [hạng tiệm cận bằng hai](#interpolation). Có thể trích từ nó một đường chéo tăng trưởng theo cơ số hai hay không? Mọi phép trải phẳng theo một vị trí đều cho phép điều này. Đếm các xâu nhị phân cho ta một cận chặt hơn.

### Ba xâu cùng chia một giới hạn

Nhóm $n$ bản sao theo vị trí. Mỗi hệ số khác không của $W^{\otimes n}$ có chỉ số là ba xâu nhị phân $x,y,z$. Trong mỗi cột có đúng một bit bằng một. Ký hiệu $|x|$ là số bit một, ta có

$$|x|+|y|+|z|=n.$$

Ít nhất một xâu có trọng số không quá $n/3$. Gán hệ số cho vị trí **đầu tiên** thỏa điều kiện để tránh đếm lặp. Nhóm các phần tử được gán cho cùng một vị trí và có cùng xâu tại đó. Mỗi nhóm là một [lát](#slice-rank), bằng vectơ cơ sở ấy nhân với ma trận ghi các cặp còn lại.

### Đếm xâu có ít bit một bằng đồng xu lệch

Gọi $N_n$ là số xâu có trọng số không quá $n/3$. Sinh các bit độc lập với xác suất xuất hiện bit một là $1/3$. Xác suất của từng xâu cụ thể có trọng số $k\le n/3$ là

$$(1/3)^k(2/3)^{n-k}\ge(1/3)^{n/3}(2/3)^{2n/3}=2^{-nH},$$

trong đó $H=H(1/3,2/3)$ là [entropy nhị phân](#entropy). Thêm một bit một làm xác suất giảm một nửa. Lấy tổng trên các xâu này cho $N_n 2^{-nH}\le1$.

:::theorem Hai đại lượng khác nhau nghiêm ngặt
$$Q(W^{\otimes n})\le3N_n\le3\cdot2^{nH},\qquad\widetilde Q(W)\le2^H=\frac{3}{2^{2/3}}<2.$$

Thật vậy, có ba cách chọn vị trí và [bổ đề đường chéo](#slice-rank) chặn hạng dưới bởi số lát. Lấy căn bậc $n$ và dùng $3^{1/n}\to1$. Bất đẳng thức nghiêm vì đồng xu lệch. Lập luận này cho cận trên. Muốn chứng minh đẳng thức cần một cách trích đường chéo đạt cùng tốc độ.

### Cách gán với ba bản sao

Với $n=3$, giới hạn là $n/3=1$. Dưới đây là ba trong số $27$ hệ số khác không.

| $x$ | $y$ | $z$ | Số bit một của $x,y,z$ | Vị trí được gán |
|---|---|---|---|---|
| $100$ | $010$ | $001$ | $1,1,1$ | thứ nhất |
| $110$ | $001$ | $000$ | $2,1,0$ | thứ hai |
| $110$ | $000$ | $001$ | $2,0,1$ | thứ hai |

Hai hàng cuối có các xâu khác nhau tại vị trí thứ hai nên thuộc hai lát khác nhau. Mọi hệ số có $y=001$ và được gán cho vị trí thứ hai nằm chung một lát, bất kể $x$ và $z$ của chúng là gì.

### Khi nào phép đếm thắng lát cắt?

| Số bản sao $n$ | Số lát $3N_n$ | Trải phẳng một vị trí $2^n$ |
|---|---|---|
| $3$ | $12$ | $8$ |
| $6$ | $66$ | $64$ |
| $9$ | $390$ | $512$ |
| $12$ | $2382$ | $4096$ |
| $15$ | $14832$ | $32768$ |

Thừa số $3$ che mất lợi ích khi $n$ nhỏ. Từ chín bản sao trở đi, cách đếm lát cho cận tốt hơn. Tỉ số của hai cột giảm ít nhất nhanh như $3\cdot(1.890/2)^n$.

### Điều này nói gì về $W$

Trong giới hạn, $W$ giống một đường chéo cỡ $2$ khi nhìn từ trên và cỡ không quá $1.890$ khi nhìn từ dưới. Một tensor đường chéo có hạng tiệm cận bằng hạng dưới tiệm cận. Vậy $W$ không tương đương với đường chéo nào, kể cả khi cho phép nhiều bản sao và mất mát nhỏ. Giá trị $1.890$ được biết là chính xác. Phép trích còn thiếu là của Strassen, và bài báo trích dẫn trong mục [phiếm hàm lượng tử](#quantum) đặt nó vào lý thuyết tổng quát.

:::check
Với $n=6$, có bao nhiêu xâu có trọng số không quá hai?
Chọn không, một hoặc hai vị trí.
Có $1+6+15=22$ xâu. Ở kích thước này cận $66$ vẫn lớn hơn cận $64$ từ phép trải phẳng.
22

:::exercise
Với chín bản sao, chứng minh phép đếm chính xác đã cho cận tốt hơn mọi phép trải phẳng theo một vị trí.
Đếm tập con có nhiều nhất ba vị trí.
Ta có $N_9=1+9+36+84=130$. Vì thế $Q(W^{\otimes9})\le390<512=2^9$. Ba vị trí có thể dùng ba họ lát khác nhau.

## Tập cap: hạng lát cắt giải một bài toán đếm | capset | Cap sets: slice rank solves a counting problem | Elementary proof

Hạng lát cắt có một ứng dụng nổi tiếng bên ngoài lý thuyết tensor. Nó trả lời một câu hỏi về tập các vectơ có ba giá trị phần tử, vốn để ngỏ suốt nhiều thập kỷ. Chứng minh chỉ dùng [bổ đề đường chéo](#slice-rank) và một phép đếm đơn thức.

### Câu hỏi

:::definition Tập cap
Gọi $\mathbb F_3^n$ là tập các vectơ dài $n$ có phần tử $0,1,2$ với phép cộng theo môđun $3$. **Tập cap** là một tập con $A$ mà trong đó $x+y+z=0$ với $x,y,z\in A$ chỉ xảy ra khi $x=y=z$.

Với ba vectơ khác nhau, $x+y+z=0$ có nghĩa là tại mỗi vị trí, ba phần tử hoặc bằng nhau cả, hoặc khác nhau từng đôi. Người chơi bài biết quy tắc này từ trò SET, ứng với $n=4$.

Mọi vectơ có phần tử $0$ và $1$ tạo thành một tập cap. Tại mỗi vị trí, tổng ba phần tử như thế bằng $0$ theo môđun $3$ chỉ khi là $0+0+0$ hoặc $1+1+1$. Ta được tập cap cỡ $2^n$, trong khi toàn không gian có $3^n$ vectơ. Cỡ lớn nhất tăng như $3^n$, sai khác các thừa số chậm hơn, hay với một cơ số nhỏ hơn?

### Biến tập thành tensor đường chéo

Với $x,y,z\in A$, định nghĩa mảng trên $\mathbb F_3$

$$T(x,y,z)=\prod_{i=1}^n\left(1-(x_i+y_i+z_i)^2\right).$$

Phần tử khác không của $\mathbb F_3$ có bình phương bằng $1$. Vậy một thừa số bằng $1$ nếu $x_i+y_i+z_i=0$ và bằng $0$ trong trường hợp còn lại. Tích bằng $1$ đúng khi $x+y+z=0$. Trên một tập cap, điều này nghĩa là $x=y=z$. Do đó $T$ là tensor đường chéo cỡ $|A|$, và hạng lát cắt của nó bằng $|A|$.

### Đếm số lát

Khai triển tích thành các đơn thức. Mỗi thừa số có bậc $2$, nên mỗi đơn thức có bậc toàn phần không quá $2n$ theo $3n$ biến. Số mũ của từng biến là $0,1,2$. Trong mỗi đơn thức, ít nhất một trong ba nhóm $x,y,z$ có bậc không quá $2n/3$.

:::theorem Croot, Lev, Pach, Ellenberg, Gijswijt
Gọi $M_n$ là số đơn thức theo $n$ biến có số mũ $0,1,2$ và bậc toàn phần không quá $2n/3$. Mọi tập cap thỏa $|A|\le3M_n$, và $3M_n\le3\cdot2.756^n$.

:::proof
Gán mỗi đơn thức cho nhóm đầu tiên có bậc không quá $2n/3$. Gom các đơn thức được gán cho $x$ và có cùng phần $m(x)$. Tổng của chúng bằng $m(x)$ nhân với một hàm của $y$ và $z$, tức là một lát. Mỗi nhóm có không quá $M_n$ lát, nên hạng lát cắt của $T$ không quá $3M_n$. Bổ đề đường chéo cho $|A|\le3M_n$.

Để chặn $M_n$, lấy một số $0<t\le1$. Đơn thức có bậc $k\le2n/3$ thỏa $t^{k-2n/3}\ge1$. Cộng $t^k$ trên mọi đơn thức có số mũ $0,1,2$ được $(1+t+t^2)^n$. Do đó

$$M_n\le\left(\frac{1+t+t^2}{t^{2/3}}\right)^n.$$

Với $t=\frac{3}{5}$, cơ số là $1.96/0.6^{2/3}\approx2.7552$.

### So sánh các con số

| Số chiều $n$ | Chỉ dùng $0,1$ | Cận $3M_n$ | Mọi vectơ $3^n$ |
|---|---|---|---|
| $3$ | $8$ | $30$ | $27$ |
| $6$ | $64$ | $504$ | $729$ |
| $9$ | $512$ | $9183$ | $19683$ |

Giống như với [các bản sao của $W$](#w-entropy), phương pháp cần kích thước đủ lớn mới thắng cận hiển nhiên. Cơ số tốt nhất nằm giữa $2$ và $2.756$. Chứng minh xuất hiện năm 2016 trong một [bài báo ngắn của Ellenberg và Gijswijt](https://arxiv.org/abs/1605.09223), dựa trên ý tưởng của Croot, Lev và Pach. Cách phát biểu bằng hạng lát cắt là của Tao.

:::check
Có bao nhiêu đơn thức theo $3$ biến với số mũ không quá $2$ và bậc toàn phần không quá $2$?
Đếm riêng bậc không, bậc một và bậc hai.
Có $1$ đơn thức bậc không, $3$ đơn thức bậc một, và $3+3=6$ đơn thức bậc hai. Tổng cộng là $10$.
10

:::exercise
Chứng minh dùng tính đường chéo của $T$ trên $A$ ở đâu, và điều gì xảy ra với một tập chứa nghiệm của $x+y+z=0$ gồm các vectơ khác nhau?
Cận trên của hạng lát cắt đúng với mọi tập. Hãy xem cận dưới.
Cận trên $3M_n$ đúng với mọi $A$. Cận dưới dùng bổ đề đường chéo. Khi có thêm một nghiệm, mảng có phần tử khác không nằm ngoài đường chéo, nên bổ đề không còn áp dụng và hạng lát cắt có thể nhỏ hơn $|A|$.

:::exercise
Hai chứng minh trong chặng này dùng đồng xu lệch và tham số $t$. Chứng minh rằng $t=\frac{1}{2}$ trong $(1+t)^n/t^{n/3}$ cho đúng cận entropy $2^{nH(1/3,2/3)}$ của các xâu nhị phân ít bit một.
Tính cơ số rồi so sánh với $3/2^{2/3}$.
Cơ số là $\frac{3}{2}\cdot2^{1/3}=3\cdot2^{-2/3}$, cùng một con số. Trọng số $t^k$ chia cho tổng $(1+t)^n$ chính là xác suất của một từ khi tung đồng xu có tỉ lệ $t$ trên $1$.
