# 14. Entropy và phiếm hàm lượng tử | So sánh xác suất, ma trận rút gọn và giá trị phổ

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

:::check
Với $n=6$, có bao nhiêu xâu có trọng số không quá hai?
Chọn không, một hoặc hai vị trí.
Có $1+6+15=22$ xâu. Ở kích thước này cận $66$ vẫn lớn hơn cận $64$ từ phép trải phẳng.
22

:::exercise
Với chín bản sao, chứng minh phép đếm chính xác đã cho cận tốt hơn mọi phép trải phẳng theo một vị trí.
Đếm tập con có nhiều nhất ba vị trí.
Ta có $N_9=1+9+36+84=130$. Vì thế $Q(W^{\otimes9})\le390<512=2^9$. Ba vị trí có thể dùng ba họ lát khác nhau.
