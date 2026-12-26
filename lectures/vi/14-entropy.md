# 14. Entropy và phiếm hàm lượng tử | So sánh xác suất, ma trận rút gọn và giá trị phổ

## Entropy và kích thước của một lựa chọn | entropy | Entropy and the size of a choice | Established

Một chỉ số nhị phân có thể hoàn toàn dự đoán được hoặc nhận mỗi giá trị với xác suất bằng nhau. Đếm hai khả năng bỏ qua sự khác biệt này. Entropy đo lượng thông tin trung bình của một phân phối cho trước.

:::definition Entropy Shannon
Với các xác suất $p_i\ge0$ thỏa $\sum_i p_i=1$, đặt
$$H(p)=-\sum_{i:p_i>0} p_i\log_2 p_i.$$
Khi quan sát một kết quả có xác suất $p_i$, ta nhận $-\log_2 p_i$ bit. Kỳ vọng gán trọng số $p_i$ cho lượng này. Theo quy ước liên tục tại không, $0\log_2 0=0$.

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
