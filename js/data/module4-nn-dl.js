/**
 * Dữ liệu Học tập — MODULE 4: MẠNG NƠ-RON NHÂN TẠO & HỌC SÂU (NEURAL NETWORKS & DEEP LEARNING)
 * Bao gồm: Lý thuyết (HTML + KaTeX), Bài tập mẫu có lời giải, Trắc nghiệm & Code mẫu Python.
 * Tự động đăng ký vào mảng toàn cục window.COURSE_MODULES.
 */
window.COURSE_MODULES = window.COURSE_MODULES || [];
window.COURSE_MODULES.push(
// ========================================================================
      // MODULE 4: MẠNG NƠ-RON NHÂN TẠO & HỌC SÂU (NEURAL NETWORKS & DEEP LEARNING)
      // ========================================================================
      {
        id: 'module-4',
        shortLabel: 'M4 • NN & CNN',
        badge: 'MODULE 04 / 06',
        title: 'Mạng Nơ-ron Nhân tạo & Học sâu (MLP, CNN, RNN, Transformer)',
        subtitle: 'Perceptron (PLA/LMSE) & XOR, Thiết kế MLP & Backpropagation, Kiến trúc CNN (LeNet → ResNet) / R-CNN / YOLO, RNN / LSTM / GRU, Transformer & Chiến lược Gỡ lỗi / Triển khai DL.',
        tags: ['Perceptron & XOR', 'MLP & Backprop', 'He / Glorot & Adam', 'CNN (LeNet–ResNet)', 'RNN / LSTM / Transformer', 'DL Troubleshooting'],
        theoryHtml: String.raw`
          <h3>1. Perceptron, PLA / LMSE &amp; Giới hạn với Bài toán XOR</h3>
          <p>
            <strong>Perceptron</strong> là mô hình đơn nơ-ron tuyến tính $\hat{y} = \text{sign}(w^T x + b)$ (hoặc viết dạng mở rộng $x = [x_1, \dots, x_n, 1]^T, \; w = [w_1, \dots, w_n, w_{n+1}]^T$). Thuật toán học <strong>PLA (Perceptron Learning Algorithm)</strong> cập nhật $w \leftarrow w + \eta y_i x_i$ mỗi khi gặp điểm bị phân loại sai ($y_i w^T x_i \le 0$) và đảm bảo hội tụ sau hữu hạn bước <em>khi và chỉ khi dữ liệu tách biệt tuyến tính</em>. Khi dữ liệu không tách biệt tuyến tính, quy tắc <strong>LMSE / Widrow-Hoff</strong> cực tiểu hóa sai số bình phương trung bình với đáp ứng mong muốn $r \in \{-1, +1\}$ bằng cập nhật $w \leftarrow w + \alpha(r - w^T x)x$ (thường chọn $0.1 &lt; \alpha &lt; 1.0$).
          </p>
          <p>
            <strong>Giới hạn XOR (Chứng minh đại số):</strong> Cổng logic XOR có $(0,0)\to 0, (1,1)\to 0$ nhưng $(0,1)\to 1, (1,0)\to 1$. Nếu một Perceptron đơn tầng $w_1 x_1 + w_2 x_2 + b$ phân loại đúng cả $4$ điểm thì phải thỏa đồng thời:
          </p>
          <div class="math-card bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
            $$(0,0): \; b &lt; 0, \qquad (0,1): \; w_2 + b \ge 0, \qquad (1,0): \; w_1 + b \ge 0 \implies w_1 + w_2 + 2b \ge 0 \implies w_1 + w_2 + b \ge -b &gt; 0$$
          </div>
          <p>
            Điều này <strong>mâu thuẫn trực tiếp</strong> với điều kiện của $(1,1)$ là $w_1 + w_2 + b &lt; 0$! Khắc phục giới hạn này đòi hỏi xếp chồng nhiều tầng ẩn có hàm kích hoạt phi tuyến — hình thành <strong>Multi-Layer Perceptron (MLP)</strong>.
          </p>

          <h3>2. Mạng Đa tầng (MLP), Hàm Kích hoạt &amp; Lan truyền Ngược (Backpropagation)</h3>
          <ul>
            <li><strong>Các hàm kích hoạt (Activation Functions) &amp; Đạo hàm:</strong>
              <ul>
                <li><strong>Sigmoid:</strong> $\sigma(z) = \frac{1}{1+e^{-z}} \in (0,1)$, đạo hàm $\sigma'(z) = \sigma(z)(1-\sigma(z)) \le 0.25$ nên khi nhân chuỗi qua nhiều tầng gây <em>Triệt tiêu đạo hàm (Vanishing Gradient)</em>.</li>
                <li><strong>Tanh:</strong> $\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}} \in (-1, 1)$, $\tanh'(z) = 1 - \tanh^2(z)$, đối xứng quanh $0$ giúp hội tụ tốt hơn Sigmoid nhưng vẫn bão hòa ở hai đầu.</li>
                <li><strong>ReLU &amp; Leaky ReLU:</strong> $\text{ReLU}(z) = \max(0, z)$ có $\text{ReLU}'(z) = \mathbb{I}(z &gt; 0)$ giải quyết hiệu quả Vanishing Gradient; $\text{Leaky ReLU}(z) = \max(\alpha z, z)$ ($\alpha \approx 0.01$) khắc phục tình trạng <em>Dying ReLU</em>.</li>
                <li><strong>Softmax:</strong> Đặt ở tầng cuối cùng cho bài toán phân loại đa lớp.</li>
              </ul>
            </li>
            <li><strong>Lan truyền tiến (Forward) &amp; Lan truyền ngược (Backpropagation) tổng quát:</strong> Với mỗi tầng $l \in \{1, \dots, L\}$, hàm kích hoạt $f$ và hàm mất mát bất kỳ $C$:</li>
          </ul>
          <div class="math-card bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/70">
            $$z^{[l]} = W^{[l]} a^{[l-1]} + b^{[l]}, \qquad a^{[l]} = f^{[l]}\big(z^{[l]}\big)$$
            $$\delta^{[L]} = \nabla_{a^{[L]}} C \odot f'^{[L]}\big(z^{[L]}\big), \qquad \delta^{[l]} = \Big((W^{[l+1]})^T \delta^{[l+1]}\Big) \odot f'^{[l]}\big(z^{[l]}\big), \qquad \frac{\partial C}{\partial W^{[l]}} = \delta^{[l]} (a^{[l-1]})^T, \qquad \frac{\partial C}{\partial b^{[l]}} = \delta^{[l]}$$
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400">
            Dạng ma trận hóa cho mini-batch $N_p$ mẫu: $Z^{[l]} = W^{[l]} A^{[l-1]} + B^{[l]}, \; A^{[l]} = f^{[l]}(Z^{[l]})$ (với $A^{[0]} = X \in \mathbb{R}^{n_0 \times N_p}, \; W^{[l]} \in \mathbb{R}^{n_l \times n_{l-1}}$). Khi dùng hàm mất mát Cross-Entropy trung bình trên $N_p$ mẫu kết hợp Sigmoid hoặc Softmax ở tầng cuối, $\delta^{[L]}$ rút gọn đẹp thành $\hat{Y} - Y$ và gradient theo $W^{[l]}$ chia thêm cho $N_p$.
          </p>
          <div class="my-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-surface-900/70">
            <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">Nguyên tắc Thiết kế Cấu trúc MLP &amp; Cấu hình Mặc định</h4>
            <div class="overflow-x-auto my-2">
              <table>
                <thead>
                  <tr><th>Loại bài toán</th><th>Activation tầng đầu ra</th><th>Hàm mất mát (Loss)</th><th>Ghi chú thiết kế</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Hồi quy</strong> ($y \in \mathbb{R}$)</td><td>Linear (Identity)</td><td>MSE / MAE</td><td>Số nơ-ron ra = số biến mục tiêu</td></tr>
                  <tr><td><strong>Phân loại nhị phân</strong></td><td>Sigmoid $\sigma(z)$</td><td>Binary Cross-Entropy</td><td>$1$ nơ-ron ra xuất $P(y=1\mid x)$</td></tr>
                  <tr><td><strong>Phân loại đa lớp ($C$)</strong></td><td>Softmax</td><td>Categorical Cross-Entropy</td><td>$C$ nơ-ron ra, nhãn One-hot</td></tr>
                </tbody>
              </table>
            </div>
            <ul class="!mb-0 text-sm space-y-1">
              <li><strong>Độ sâu &amp; Độ rộng:</strong> Bắt đầu nhỏ gọn ($1\text{–}2$ tầng ẩn, số nơ-ron cỡ $32\text{–}128$ hoặc giảm dần dạng tháp), tăng dung lượng khi <em>Underfitting</em> và điều chuẩn khi <em>Overfitting</em>.</li>
              <li><strong>Khởi tạo trọng số (Weight Initialization):</strong> Tránh bão hòa/bùng nổ gradient ngay từ đầu bằng <strong>He Normal</strong> $\mathcal{N}(0, 2/n_{\text{in}})$ cho ReLU và <strong>Xavier / Glorot Normal</strong> $\mathcal{N}(0, 2/(n_{\text{in}} + n_{\text{out}}))$ cho Tanh/Sigmoid.</li>
              <li><strong>Bộ tối ưu (Optimizers):</strong> <em>SGD + Momentum</em> tích lũy vận tốc giúp vượt vùng phẳng và giảm dao động; <em>RMSprop</em> chuẩn hóa theo bình phương gradient; <strong>Adam</strong> kết hợp cả hai và là lựa chọn mặc định tin cậy ($\eta \approx 3\times 10^{-4}$).</li>
            </ul>
          </div>

          <h3>3. Huấn luyện Mạng Sâu (DNN) &amp; Mạng Tích chập (CNN)</h3>
          <ul>
            <li><strong>Batch Normalization &amp; Dropout:</strong>
              <ul>
                <li><strong>BatchNorm:</strong> Chuẩn hóa đầu ra từng mini-batch $\hat{z} = \frac{z - \mu_B}{\sqrt{\sigma_B^2 + \epsilon}}$ rồi dịch-co $y = \gamma \hat{z} + \beta$, giúp ổn định phân phối kích hoạt, cho phép dùng learning rate lớn hơn và giảm phụ thuộc vào khởi tạo trọng số.</li>
                <li><strong>Dropout:</strong> Ngẫu nhiên tắt một tỷ lệ $p$ nơ-ron trong lúc huấn luyện, buộc mạng học các biểu diễn dư thừa bền vững (tương đương trung bình hóa tổ hợp rất nhiều mạng con), chống Overfitting mạnh mẽ.</li>
              </ul>
            </li>
            <li><strong>Kiến trúc CNN (Convolutional Neural Networks):</strong> Bộ lọc kích thước $k_h \times k_w$ trượt với bước nhảy <strong>Stride $s$</strong> và đệm viền <strong>Padding $p$</strong>, theo sau bởi <strong>Pooling</strong>:</li>
          </ul>
          <div class="math-card bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60">
            $$H_{\text{out}} = \left\lfloor \frac{H_{\text{in}} + 2p - k_h}{s} \right\rfloor + 1, \quad W_{\text{out}} = \left\lfloor \frac{W_{\text{in}} + 2p - k_w}{s} \right\rfloor + 1, \qquad \text{Params}_{\text{Conv}} = (k_w \times k_h \times C_{\text{in}} + 1) \times C_{\text{out}}$$
          </div>
          <ul>
            <li><strong>Các cột mốc kiến trúc CNN &amp; Phát hiện vật thể (Object Detection):</strong>
              <ul>
                <li><strong>LeNet-5 (1998) &amp; AlexNet (2012):</strong> LeNet-5 đặt nền móng Conv–Pool–FC cho nhận dạng chữ số viết tay MNIST; AlexNet tiên phong dùng ReLU, Dropout và GPU trên ImageNet.</li>
                <li><strong>VGG16/19 &amp; GoogLeNet / Inception (2014):</strong> VGG chuẩn hóa khối tích chập $3\times 3$ xếp chồng sâu đơn giản; Inception chạy song song nhiều kích thước bộ lọc ($1\times 1, 3\times 3, 5\times 5$) và dùng tích chập $1\times 1$ để giảm chiều kênh.</li>
                <li><strong>ResNet (2015) &amp; DenseNet (2016):</strong> ResNet dùng <strong>Kết nối tắt (Skip / Residual Connection)</strong> $H(x) = \mathcal{F}(x) + x$, khi đạo hàm ngược $\frac{\partial \mathcal{L}}{\partial x} = \frac{\partial \mathcal{L}}{\partial H}\left(\frac{\partial \mathcal{F}}{\partial x} + I\right)$ luôn giữ thành phần đơn vị $I$ bảo toàn gradient qua hơn 100 tầng; DenseNet nối dày đặc đầu ra mọi tầng trước vào tầng sau để tái sử dụng đặc trưng.</li>
                <li><strong>Xception &amp; MobileNet:</strong> Dùng <em>Depthwise Separable Convolution</em> (tách lọc không gian và lọc xuyên kênh $1\times 1$), giảm mạnh tham số và phép tính cho thiết bị di động/nhúng.</li>
                <li><strong>Họ R-CNN (R-CNN, Fast/Faster R-CNN) vs. YOLO:</strong> Họ R-CNN là kiến trúc <em>2 giai đoạn (Two-stage)</em> — đề xuất vùng ứng viên (Region Proposals / RPN) trước rồi phân loại và tinh chỉnh hộp giới hạn, ưu thế độ chính xác cao. <strong>YOLO</strong> là kiến trúc <em>1 giai đoạn (One-stage)</em> — chia ảnh thành lưới $S \times S$ dự đoán đồng thời hộp $(x,y,w,h)$ và xác suất lớp trong một lần quét, đạt tốc độ thời gian thực (FPS cao).</li>
              </ul>
            </li>
          </ul>

          <h3>4. Các Kiến trúc Học sâu Phổ biến &amp; Bảng So sánh Tổng hợp</h3>
          <ul>
            <li><strong>Mạng Nơ-ron Hồi quy (RNN — Recurrent Neural Network):</strong> Xử lý dữ liệu tuần tự (chuỗi thời gian, âm thanh, văn bản) bằng cách duy trì trạng thái ẩn $h_t = \tanh(W_{hh} h_{t-1} + W_{xh} x_t + b_h)$ chia sẻ trọng số qua từng bước thời gian $t$. Huấn luyện bằng lan truyền ngược theo thời gian (<strong>BPTT</strong>), nhưng dễ bị <em>Vanishing/Exploding Gradient</em> khi chuỗi dài nên khó nhớ phụ thuộc xa.</li>
            <li><strong>LSTM &amp; GRU (Gated Recurrent Networks):</strong> <strong>LSTM</strong> bổ sung đường truyền ô nhớ (Cell state $c_t$) và 3 cổng điều tiết (<em>Forget, Input, Output</em>) giúp lưu giữ thông tin hàng trăm bước thời gian. <strong>GRU</strong> rút gọn còn 2 cổng (<em>Update, Reset</em>), ít tham số hơn và huấn luyện nhanh hơn với hiệu năng tương đương trên nhiều bài toán chuỗi vừa.</li>
            <li><strong>Transformer &amp; Cơ chế Self-Attention:</strong> Loại bỏ tính tuần tự của RNN bằng cơ chế <strong>Scaled Dot-Product Attention</strong> (tính tương quan trực tiếp giữa mọi cặp vị trí trong chuỗi) kết hợp <em>Multi-Head Attention</em> và <em>Positional Encoding</em>:
              $$\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{Q K^T}{\sqrt{d_k}}\right)V$$
              Nhờ xử lý song song toàn chuỗi và nắm bắt ngữ cảnh xa hiệu quả, Transformer trở thành nền tảng cho LLM (BERT, GPT) và Vision Transformer (ViT).
            </li>
          </ul>
          <div class="overflow-x-auto my-3">
            <table>
              <thead>
                <tr><th>Kiến trúc DL</th><th>Nguyên lý cốt lõi</th><th>Ưu điểm chính</th><th>Hạn chế</th><th>Ứng dụng điển hình</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>MLP / DNN</strong></td>
                  <td>Các tầng kết nối đầy đủ (Dense) biến đổi phi tuyến toàn cục.</td>
                  <td>Đơn giản, tổng quát cho vector đặc trưng cố định.</td>
                  <td>Bùng nổ tham số với ảnh lớn, mất cấu trúc không gian/thứ tự.</td>
                  <td>Dữ liệu bảng (Tabular), phân loại đặc trưng trích xuất sẵn.</td>
                </tr>
                <tr>
                  <td><strong>CNN</strong><br/>(LeNet, ResNet)</td>
                  <td>Tích chập cục bộ, chia sẻ trọng số (Translation invariance) + Pooling.</td>
                  <td>Ít tham số hơn MLP, học đặc trưng phân cấp (cạnh $\to$ bộ phận $\to$ vật thể).</td>
                  <td>Trường tiếp nhận cục bộ; chưa tối ưu cho chuỗi dài hay quan hệ toàn cục sớm.</td>
                  <td>Phân loại ảnh, nhận diện khuôn mặt, phát hiện vật thể (R-CNN, YOLO).</td>
                </tr>
                <tr>
                  <td><strong>RNN / LSTM / GRU</strong></td>
                  <td>Trạng thái ẩn $h_t$ truyền tuần tự theo bước thời gian; LSTM/GRU thêm cổng nhớ.</td>
                  <td>Xử lý chuỗi độ dài thay đổi; LSTM/GRU giải quyết tốt phụ thuộc ngắn–trung hạn.</td>
                  <td>Khó song song hóa theo thời gian; chậm với chuỗi rất dài.</td>
                  <td>Dự báo chuỗi thời gian, cảm biến IoT, nhận dạng giọng nói, NLP cơ bản.</td>
                </tr>
                <tr>
                  <td><strong>Transformer</strong><br/>(ViT, BERT, GPT)</td>
                  <td>Self-Attention toàn cục $(Q, K, V)$ + Multi-Head + Positional Encoding.</td>
                  <td>Song song hóa GPU mạnh, học phụ thuộc xa vượt trội, mở rộng quy mô tốt.</td>
                  <td>Độ phức tạp bộ nhớ $O(L^2)$ theo độ dài chuỗi $L$; cần rất nhiều dữ liệu.</td>
                  <td>Dịch máy, hỏi đáp/LLM, phân loại ảnh lớn (ViT), dữ liệu đa phương thức.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>5. Lựa chọn Kiến trúc, Gỡ lỗi DNN &amp; Triển khai Thực tế</h3>
          <ul>
            <li><strong>Khung lựa chọn kiến trúc theo bài toán:</strong>
              <ul>
                <li><em>Ảnh / Thị giác:</em> Khởi đầu với CNN đơn giản (kiểu LeNet) để kiểm tra pipeline, sau đó nâng cấp lên <strong>ResNet</strong> (ưu tiên độ chính xác), <strong>MobileNet / YOLO</strong> (ưu tiên tốc độ/thiết bị biên), hoặc dùng <em>Transfer Learning</em> nếu ít dữ liệu.</li>
                <li><em>Chuỗi thời gian / Văn bản:</em> Bắt đầu bằng <strong>LSTM/GRU 1 tầng ẩn</strong> (hoặc Conv1D), nâng cấp lên <strong>Transformer</strong> khi dữ liệu lớn cần ngữ cảnh dài.</li>
                <li><em>Đa phương thức (Multimodal):</em> Dùng nhánh riêng cho từng kiểu dữ liệu (VD: CNN trích xuất ảnh + LSTM/Dense cho văn bản/số), ghép nối (<em>Concatenate</em>) các vector đặc trưng rồi đưa qua tầng Dense đầu ra.</li>
              </ul>
            </li>
            <li><strong>Quy trình 5 bước Gỡ lỗi DNN ("Start Simple"):</strong>
              <ol class="list-decimal pl-5 mt-1 space-y-0.5">
                <li><strong>Chuẩn hóa dữ liệu &amp; Cấu hình mặc định:</strong> Đưa ảnh về $[0, 1]$ (chia $255$) hoặc Z-score; dùng Adam ($\eta = 3\times 10^{-4}$), ReLU + He Normal (hoặc Tanh + Glorot), tạm tắt Regularization.</li>
                <li><strong>Overfit một mini-batch nhỏ:</strong> Thử train trên $1\text{–}32$ mẫu; nếu loss không giảm về sát $0$ thì chắc chắn đang có bug trong code (lệch nhãn, quên chuẩn hóa, sai loss/gradient).</li>
                <li><strong>Chẩn đoán Bias–Variance:</strong> So sánh Train Error với mục tiêu (human-level) và Validation Error.</li>
                <li><strong>Cải thiện có chủ đích:</strong> <em>Underfit</em> $\Rightarrow$ tăng số tầng/nơ-ron hoặc giảm $\lambda$; <em>Overfit</em> $\Rightarrow$ thêm dữ liệu, Data Augmentation, L2 Weight Decay, Dropout hoặc BatchNorm.</li>
                <li><strong>Tinh chỉnh siêu tham số:</strong> Dò <em>Coarse-to-Fine Random Search</em> (tìm khoảng thô trên thang log rồi thu hẹp dần).</li>
              </ol>
            </li>
          </ul>
          <p class="text-xs text-slate-600 dark:text-slate-300 mb-1">
            <strong>Mã khung triển khai CNN bằng Keras/TensorFlow</strong> (tham khảo khi chạy trên máy cục bộ/Google Colab; trong Playground trình duyệt sẽ chạy bản NumPy thuần ở Lab 4.4):
          </p>
          <pre class="overflow-x-auto p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono leading-relaxed my-3"><code class="!bg-transparent !border-0 !p-0 !text-slate-100">from tensorflow.keras import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Dropout

model = Sequential([
    Conv2D(32, (3, 3), activation='relu', padding='same', input_shape=(28, 28, 1)),
    MaxPooling2D(pool_size=(2, 2)),
    Conv2D(64, (3, 3), activation='relu', padding='same'),
    MaxPooling2D(pool_size=(2, 2)),
    Flatten(),
    Dense(128, activation='relu'),
    Dropout(0.5),
    Dense(10, activation='softmax')
])
model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
# model.fit(x_train, y_train, batch_size=32, epochs=10, validation_data=(x_val, y_val))</code></pre>

          <div class="my-5 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-surface-900/70">
            <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">Các dạng bài tập &amp; Cách ra đề thường gặp</h4>
            <ul class="!mb-0 text-sm space-y-1">
              <li><strong>Dạng 1 — Lan truyền tiến MLP 2 tầng:</strong> Cho $W^{[1]}, b^{[1]}, W^{[2]}, b^{[2]}$ và đầu vào $x$, tính lần lượt $z^{[1]}, a^{[1]}, z^{[2]}, a^{[2]}$ với ReLU / Sigmoid.</li>
              <li><strong>Dạng 2 — Giải bài toán XOR bằng MLP:</strong> Thiết kế trọng số 2 tầng ẩn (Step hoặc ReLU) để tách dữ liệu XOR phi tuyến.</li>
              <li><strong>Dạng 3 — Kích thước Feature Map &amp; Tham số CNN:</strong> Cho ảnh đầu vào đi qua chuỗi các tầng Conv2D ($k, p, s, C_{\text{out}}$) và MaxPool, tính kích thước tensor ra và tổng tham số huấn luyện.</li>
              <li><strong>Dạng 4 — Tính tay Lan truyền ngược (Backpropagation):</strong> Tính $\delta^{[L]}, \delta^{[l]}, \nabla W^{[l]}, \nabla b^{[l]}$ và cập nhật trọng số sau $1$ bước Gradient Descent.</li>
            </ul>
          </div>
          <div class="interactive-lab-mount my-6" data-interactive-lab="module-4"></div>
          <div class="theory-quick-check my-5 p-4 rounded-xl border border-emerald-500/25 bg-emerald-500/5 dark:bg-emerald-950/20" data-answer="1">
            <div class="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
              <span>⚡ Kiểm tra nhanh hiểu bài</span>
            </div>
            <p class="text-sm font-semibold text-slate-900 dark:text-white !mb-2.5">Tầng Conv2D có $8$ bộ lọc $3 \times 3$ ($P=0, S=1$, có bias) nhận ảnh RGB đầu vào kích thước $16 \times 16 \times 3$. Kích thước đầu ra và tổng số tham số của tầng là bao nhiêu?</p>
            <div class="flex flex-wrap gap-2">
              <button type="button" data-qc-opt="0" class="qc-opt-btn px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-850 text-xs font-medium cursor-pointer transition">A. $16 \times 16 \times 8$ và $80$ tham số</button>
              <button type="button" data-qc-opt="1" class="qc-opt-btn px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-850 text-xs font-medium cursor-pointer transition">B. $14 \times 14 \times 8$ và $224$ tham số</button>
              <button type="button" data-qc-opt="2" class="qc-opt-btn px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-850 text-xs font-medium cursor-pointer transition">C. $14 \times 14 \times 3$ và $216$ tham số</button>
            </div>
            <div class="qc-explain hidden">Chiều cao/rộng: $\lfloor(16 - 3 + 0)/1\rfloor + 1 = 14$, số kênh ra bằng số bộ lọc $C_{\text{out}} = 8$. Tổng tham số $= (3 \times 3 \times 3 + 1) \times 8 = 28 \times 8 = 224$.</div>
            <div class="qc-feedback hidden mt-2.5 p-2.5 rounded-lg text-xs leading-relaxed"></div>
          </div>
        `,
        exercises: [
          {
            title: 'Bài tập 4.1: Giải bài toán XOR bằng mạng MLP 2 tầng',
            problemHtml: String.raw`
              Cho mạng MLP gồm 2 đầu vào $(x_1, x_2) \in \{0,1\}^2$, tầng ẩn gồm 2 nơ-ron dùng <strong>hàm kích hoạt bước nhảy (Step function)</strong> $g(z) = \mathbb{I}(z \ge 0)$ biểu diễn cổng OR và NAND, ghép vào nơ-ron đầu ra.
              <ol class="list-decimal pl-5 mt-2 space-y-1">
                <li>Hãy chỉ ra bộ trọng số giải chính xác bài toán XOR: $x_1 \oplus x_2 = (x_1 \lor x_2) \land \neg(x_1 \land x_2)$.</li>
                <li><em>Mở rộng:</em> Nếu thay hàm bước nhảy bằng hàm kích hoạt <strong>ReLU</strong> $\max(0, z)$ ở tầng ẩn, thiết kế một bộ trọng số thay thế biểu diễn chính xác phép XOR.</li>
              </ol>
            `,
            solutionHtml: String.raw`
              <p><strong>1. Với hàm kích hoạt bước nhảy $g(z) = \mathbb{I}(z \ge 0)$ (cổng OR &amp; NAND):</strong></p>
              <ul>
                <li>Nơ-ron ẩn $h_1$ (cổng OR): $h_1 = g(x_1 + x_2 - 0.5)$. Cho $h_1 = 1$ khi ít nhất một biến bằng $1$.</li>
                <li>Nơ-ron ẩn $h_2$ (cổng NAND): $h_2 = g(-x_1 - x_2 + 1.5)$. Cho $h_2 = 0$ chỉ khi cả hai biến bằng $1$.</li>
                <li>Nơ-ron ra $\hat{y}$ (cổng AND của $h_1, h_2$): $\hat{y} = g(h_1 + h_2 - 1.5)$.</li>
              </ul>
              <p>Kiểm tra cả 4 mẫu: $(0,0)\to h=(0,1)\to 0$; $(0,1)\to h=(1,1)\to 1$; $(1,0)\to h=(1,1)\to 1$; $(1,1)\to h=(1,0)\to 0$. Trong không gian ẩn $(h_1, h_2)$, dữ liệu đã trở thành khả tách tuyến tính!</p>
              <p><strong>2. Mở rộng với hàm kích hoạt $\text{ReLU}(z) = \max(0, z)$:</strong></p>
              <p><em>Lưu ý:</em> Không thể giữ nguyên trọng số trên cho ReLU vì $\text{ReLU}$ không bị chặn về $\{0,1\}$. Một nghiệm chuẩn dùng ReLU là:</p>
              $$h_1 = \text{ReLU}(x_1 + x_2), \qquad h_2 = \text{ReLU}(x_1 + x_2 - 1), \qquad \hat{y} = h_1 - 2h_2$$
              <p>Kiểm tra: $(0,0)\to 0 - 0 = 0$; $(0,1)\text{ và }(1,0)\to 1 - 0 = 1$; $(1,1)\to 2 - 2(1) = 0$.</p>
            `,
            verifyCode: String.raw`import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y_xor = np.array([0, 1, 1, 0])

print("=== CÁCH 1: MẠNG STEP FUNCTION (CỔNG OR + NAND) ===")
step = lambda z: (z >= 0).astype(int)
h1 = step(X[:, 0] + X[:, 1] - 0.5)        # Cổng OR
h2 = step(-X[:, 0] - X[:, 1] + 1.5)       # Cổng NAND
y_pred_step = step(h1 + h2 - 1.5)         # Cổng AND(h1, h2)

for x_i, h_i, yp, yt in zip(X, np.c_[h1, h2], y_pred_step, y_xor):
    print(f"Input {x_i.astype(int)} -> h_step={h_i} -> Dự đoán = {yp} (Thực: {yt})")

print("\n=== CÁCH 2: MẠNG RELU HIỆN ĐẠI ===")
relu = lambda z: np.maximum(0.0, z)
r1 = relu(X[:, 0] + X[:, 1])
r2 = relu(X[:, 0] + X[:, 1] - 1.0)
y_pred_relu = (r1 - 2.0 * r2).astype(int)

for x_i, r_i, yp, yt in zip(X, np.c_[r1, r2], y_pred_relu, y_xor):
    print(f"Input {x_i.astype(int)} -> h_relu={r_i.astype(int)} -> Dự đoán = {yp} (Thực: {yt})")`
          },
          {
            title: 'Bài tập 4.2: Tính Kích thước Feature Map & Số lượng Tham số chuỗi tầng CNN',
            problemHtml: String.raw`
              Ảnh màu RGB kích thước $32 \times 32 \times 3$ đi tuần tự qua 4 tầng:
              <ol class="list-decimal pl-5 mt-2 space-y-1">
                <li><strong>Tầng Conv1:</strong> $32$ bộ lọc kích thước $3 \times 3$, Padding $P = 1$, Stride $S = 1$ (có dùng bias).</li>
                <li><strong>Tầng MaxPool1:</strong> cửa sổ $2 \times 2$, Stride $S = 2$, Padding $P = 0$.</li>
                <li><strong>Tầng Conv2:</strong> $32$ bộ lọc kích thước $3 \times 3$, Padding $P = 1$, Stride $S = 1$ (có dùng bias).</li>
                <li><strong>Tầng MaxPool2:</strong> cửa sổ $2 \times 2$, Stride $S = 2$, Padding $P = 0$.</li>
              </ol>
              Tính kích thước Tensor đầu ra sau mỗi tầng và tổng số tham số huấn luyện của toàn bộ mạng trích xuất trên.
            `,
            solutionHtml: String.raw`
              <p><strong>1. Sau tầng Conv1:</strong></p>
              $$H_1 = W_1 = \left\lfloor \frac{32 - 3 + 2(1)}{1} \right\rfloor + 1 = 32 \implies \text{Kích thước: } 32 \times 32 \times 32$$
              <p>Số tham số Conv1: $(3 \times 3 \times 3 + 1) \times 32 = 28 \times 32 = \mathbf{896}$ tham số.</p>
              <p><strong>2. Sau tầng MaxPool1:</strong> $H_2 = \left\lfloor \frac{32 - 2}{2} \right\rfloor + 1 = 16 \implies \mathbf{16 \times 16 \times 32}$ ($0$ tham số).</p>
              <p><strong>3. Sau tầng Conv2:</strong> $H_3 = \left\lfloor \frac{16 - 3 + 2(1)}{1} \right\rfloor + 1 = 16 \implies \mathbf{16 \times 16 \times 32}$.</p>
              <p>Số tham số Conv2 (lúc này $C_{\text{in}} = 32$): $(3 \times 3 \times 32 + 1) \times 32 = 289 \times 32 = \mathbf{9,248}$ tham số.</p>
              <p><strong>4. Sau tầng MaxPool2:</strong> $H_4 = \left\lfloor \frac{16 - 2}{2} \right\rfloor + 1 = 8 \implies \mathbf{8 \times 8 \times 32}$ ($0$ tham số).</p>
              <p><strong>Tổng số tham số toàn khối:</strong> $896 + 0 + 9,248 + 0 = \mathbf{10,144}$ tham số.</p>
            `,
            verifyCode: String.raw`def conv_out_dim(h_in, k, p, s):
    return (h_in - k + 2 * p) // s + 1

H1 = conv_out_dim(32, k=3, p=1, s=1)
p_conv1 = (3 * 3 * 3 + 1) * 32
H2 = conv_out_dim(H1, k=2, p=0, s=2)
H3 = conv_out_dim(H2, k=3, p=1, s=1)
p_conv2 = (3 * 3 * 32 + 1) * 32
H4 = conv_out_dim(H3, k=2, p=0, s=2)

print(f"Sau Conv1    : {H1} x {H1} x 32 | Tham số = {p_conv1}")
print(f"Sau MaxPool1 : {H2} x {H2} x 32 | Tham số = 0")
print(f"Sau Conv2    : {H3} x {H3} x 32 | Tham số = {p_conv2}")
print(f"Sau MaxPool2 : {H4} x {H4} x 32 | Tham số = 0")
print(f"Tổng tham số : {p_conv1 + p_conv2}")`
          },
          {
            title: 'Bài tập 4.3: Lan truyền tiến (Forward Pass) qua Mạng MLP 2 tầng',
            problemHtml: String.raw`
              Cho mạng MLP 2 tầng với đầu vào $x = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$. Tầng ẩn dùng hàm kích hoạt $\text{ReLU}(z) = \max(0, z)$ và tầng đầu ra dùng hàm $\text{Sigmoid}$ $\sigma(z) = \frac{1}{1+e^{-z}}$:
              $$W^{[1]} = \begin{bmatrix} 0.5 & -0.5 \\ 1.0 & 0.5 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} 0.2 \\ -1.0 \end{bmatrix}, \qquad W^{[2]} = \begin{bmatrix} 1.0 & 0.8 \end{bmatrix}, \quad b^{[2]} = -0.2$$
              Hãy tính lần lượt $z^{[1]}, a^{[1]}, z^{[2]}$ và đầu ra dự đoán $\hat{y} = a^{[2]}$.
            `,
            solutionHtml: String.raw`
              <p><strong>Bước 1 — Tầng ẩn $l = 1$ (ReLU):</strong></p>
              $$z^{[1]} = W^{[1]}x + b^{[1]} = \begin{bmatrix} 0.5(1) - 0.5(2) + 0.2 \\ 1.0(1) + 0.5(2) - 1.0 \end{bmatrix} = \begin{bmatrix} -0.3 \\ 1.0 \end{bmatrix}$$
              $$a^{[1]} = \text{ReLU}(z^{[1]}) = \begin{bmatrix} \max(0, -0.3) \\ \max(0, 1.0) \end{bmatrix} = \begin{bmatrix} 0.0 \\ 1.0 \end{bmatrix}$$
              <p><strong>Bước 2 — Tầng đầu ra $l = 2$ (Sigmoid):</strong></p>
              $$z^{[2]} = W^{[2]}a^{[1]} + b^{[2]} = 1.0(0.0) + 0.8(1.0) - 0.2 = 0.6$$
              $$\hat{y} = a^{[2]} = \sigma(0.6) = \frac{1}{1 + e^{-0.6}} \approx \mathbf{0.6457}$$
            `,
            verifyCode: String.raw`import numpy as np

x = np.array([1.0, 2.0])
W1 = np.array([[0.5, -0.5], [1.0, 0.5]])
b1 = np.array([0.2, -1.0])
W2 = np.array([[1.0, 0.8]])
b2 = np.array([-0.2])

z1 = W1 @ x + b1
a1 = np.maximum(0.0, z1)
z2 = float((W2 @ a1 + b2)[0])
a2 = 1.0 / (1.0 + np.exp(-z2))

print("z^[1] =", z1)
print("a^[1] (ReLU) =", a1)
print(f"z^[2] = {z2:.4f} -> y_hat = sigma(z^[2]) = {a2:.4f}")`
          },
          {
            title: 'Bài tập 4.4: Tính tay Lan truyền ngược (Backpropagation) & Cập nhật trọng số MLP',
            problemHtml: String.raw`
              Cho mạng MLP 2 tầng ($2$ đầu vào $\to$ $2$ nơ-ron ẩn dùng <strong>ReLU</strong> $\to$ $1$ nơ-ron ra dùng <strong>Sigmoid</strong>) tối ưu hàm mất mát Binary Cross-Entropy $\mathcal{L}_{\text{BCE}}(y, \hat{y}) = -\big[y\ln\hat{y} + (1-y)\ln(1-\hat{y})\big]$. Với mẫu huấn luyện $x = [1, 2]^T$, nhãn $y = 1$, tốc độ học $\eta = 0.5$ và bộ tham số khởi tạo:
              $$W^{[1]} = \begin{bmatrix} 0.5 & 0.5 \\ -1.0 & 0.2 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}, \qquad W^{[2]} = \begin{bmatrix} 0.4 & -0.5 \end{bmatrix}, \quad b^{[2]} = -0.6$$
              <ol class="list-decimal pl-5 mt-2 space-y-1">
                <li>Thực hiện lan truyền thuận (Forward Pass) tính $z^{[1]}, a^{[1]}, z^{[2]}, \hat{y}$ và $\mathcal{L}_{\text{BCE}}$.</li>
                <li>Thực hiện lan truyền ngược (Backpropagation) tính $\delta^{[2]}, \nabla_{W^{[2]}} \mathcal{L}, \nabla_{b^{[2]}} \mathcal{L}$ và $\delta^{[1]}, \nabla_{W^{[1]}} \mathcal{L}, \nabla_{b^{[1]}} \mathcal{L}$.</li>
                <li>Cập nhật bộ trọng số sau $1$ bước Gradient Descent và kiểm tra giá trị $\hat{y}, \mathcal{L}_{\text{BCE}}$ mới.</li>
              </ol>
            `,
            solutionHtml: String.raw`
              <p><strong>1. Lan truyền thuận (Forward Pass):</strong></p>
              $$z^{[1]} = W^{[1]}x + b^{[1]} = \begin{bmatrix} 0.5(1) + 0.5(2) \\ -1.0(1) + 0.2(2) \end{bmatrix} = \begin{bmatrix} 1.5 \\ -0.6 \end{bmatrix}, \qquad a^{[1]} = \text{ReLU}(z^{[1]}) = \begin{bmatrix} 1.5 \\ 0 \end{bmatrix}$$
              $$z^{[2]} = W^{[2]}a^{[1]} + b^{[2]} = 0.4(1.5) + (-0.5)(0) - 0.6 = 0 \implies \hat{y} = \sigma(0) = \mathbf{0.5}$$
              $$\mathcal{L}_{\text{BCE}} = -\ln(0.5) = \ln 2 \approx \mathbf{0.6931}$$
              <p><strong>2. Lan truyền ngược (Backpropagation):</strong></p>
              <ul>
                <li>Tại tầng ra ($l = 2$, ghép Sigmoid + BCE): $\delta^{[2]} = \frac{\partial \mathcal{L}}{\partial z^{[2]}} = \hat{y} - y = 0.5 - 1 = \mathbf{-0.5}$.</li>
                <li>Gradient tầng $2$: $\nabla_{W^{[2]}}\mathcal{L} = \delta^{[2]} (a^{[1]})^T = (-0.5)[1.5, \; 0] = \mathbf{[-0.75, \; 0]}$, $\quad \nabla_{b^{[2]}}\mathcal{L} = \mathbf{-0.5}$.</li>
                <li>Truyền lỗi về tầng ẩn ($l = 1$): vì $z_1^{[1]} = 1.5 &gt; 0 \Rightarrow \text{ReLU}'(z_1^{[1]}) = 1$, còn $z_2^{[1]} = -0.6 &lt; 0 \Rightarrow \text{ReLU}'(z_2^{[1]}) = 0$ (nơ-ron $2$ bị khóa gradient):
                  $$\delta^{[1]} = \Big((W^{[2]})^T \delta^{[2]}\Big) \odot \text{ReLU}'(z^{[1]}) = \begin{bmatrix} 0.4 \\ -0.5 \end{bmatrix}(-0.5) \odot \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} -0.2 \\ 0.25 \end{bmatrix} \odot \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} -0.2 \\ 0 \end{bmatrix}$$
                </li>
                <li>Gradient tầng $1$:
                  $$\nabla_{W^{[1]}}\mathcal{L} = \delta^{[1]} x^T = \begin{bmatrix} -0.2 \\ 0 \end{bmatrix}\begin{bmatrix} 1 & 2 \end{bmatrix} = \begin{bmatrix} -0.2 & -0.4 \\ 0 & 0 \end{bmatrix}, \qquad \nabla_{b^{[1]}}\mathcal{L} = \delta^{[1]} = \begin{bmatrix} -0.2 \\ 0 \end{bmatrix}$$
                </li>
              </ul>
              <p><strong>3. Cập nhật trọng số ($\eta = 0.5$) &amp; Kiểm tra sau 1 bước:</strong></p>
              $$W^{[2]}_{\text{new}} = [0.4, \; -0.5] - 0.5[-0.75, \; 0] = \mathbf{[0.775, \; -0.5]}, \qquad b^{[2]}_{\text{new}} = -0.6 - 0.5(-0.5) = \mathbf{-0.35}$$
              $$W^{[1]}_{\text{new}} = \begin{bmatrix} 0.5 & 0.5 \\ -1.0 & 0.2 \end{bmatrix} - 0.5\begin{bmatrix} -0.2 & -0.4 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0.6 & 0.7 \\ -1.0 & 0.2 \end{bmatrix}, \qquad b^{[1]}_{\text{new}} = \begin{bmatrix} 0.1 \\ 0 \end{bmatrix}$$
              <p>Chạy lại Forward Pass với trọng số mới: $z^{[1]}_{\text{new}} = [2.1, -0.6]^T \Rightarrow a^{[1]}_{\text{new}} = [2.1, 0]^T$, $z^{[2]}_{\text{new}} = 0.775(2.1) - 0.35 = 1.2775 \Rightarrow \hat{y}_{\text{new}} = \sigma(1.2775) \approx \mathbf{0.7820}$ (tiến sát nhãn $y=1$), hàm mất mát giảm mạnh từ $0.6931 \to \mathbf{0.2459}$!</p>
            `,
            verifyCode: String.raw`import numpy as np

x = np.array([1.0, 2.0])
y = 1.0
lr = 0.5

W1 = np.array([[0.5, 0.5], [-1.0, 0.2]])
b1 = np.array([0.0, 0.0])
W2 = np.array([[0.4, -0.5]])
b2 = np.array([-0.6])

def forward(x_in, W1, b1, W2, b2):
    z1 = W1 @ x_in + b1
    a1 = np.maximum(0.0, z1)
    z2 = float((W2 @ a1 + b2)[0])
    y_hat = 1.0 / (1.0 + np.exp(-z2))
    loss = -(y * np.log(y_hat) + (1.0 - y) * np.log(1.0 - y_hat))
    return z1, a1, z2, y_hat, loss

z1, a1, z2, y_hat, loss0 = forward(x, W1, b1, W2, b2)
print(f"Trước cập nhật: z1={z1}, a1={a1}, z2={z2:.4f}, y_hat={y_hat:.4f}, BCE={loss0:.4f}")

# Backpropagation
delta2 = y_hat - y
dW2 = delta2 * a1.reshape(1, -1)
db2 = np.array([delta2])

delta1 = (W2.T.ravel() * delta2) * (z1 > 0).astype(float)
dW1 = np.outer(delta1, x)
db1 = delta1

print(f"Gradient: delta2={delta2:.4f}, dW2={dW2.ravel()}, delta1={delta1}")
print("dW1:\n", dW1)

# Cập nhật 1 bước Gradient Descent
W2_new = W2 - lr * dW2
b2_new = b2 - lr * db2
W1_new = W1 - lr * dW1
b1_new = b1 - lr * db1

_, _, z2_n, y_hat_n, loss1 = forward(x, W1_new, b1_new, W2_new, b2_new)
print(f"\nSau 1 bước GD : W2_new={W2_new.ravel()}, b2_new={b2_new[0]:.4f}")
print("W1_new:\n", W1_new, "b1_new:", b1_new)
print(f"Kết quả mới  : z2={z2_n:.4f}, y_hat={y_hat_n:.4f}, BCE={loss1:.4f} (giảm {loss0-loss1:.4f}!)")`
          }
        ],
        quiz: [
          {
            q: 'Cải tiến cốt lõi nào giúp kiến trúc ResNet huấn luyện thành công mạng sâu hàng trăm tầng mà không bị suy thoái đạo hàm?',
            options: [
              'Thay toàn bộ phép nhân ma trận bằng thuật toán K-Means',
              'Sử dụng kết nối tắt (Skip / Residual Connection) y = F(x) + x cho phép gradient truyền thẳng qua khối dư',
              'Chỉ sử dụng hàm kích hoạt bước nhảy nhị phân',
              'Xóa bỏ hoàn toàn các tầng tích chập'
            ],
            answer: 1,
            explain: 'Nhờ nhánh cộng trực tiếp +x, đạo hàm ∂y/∂x = ∂F(x)/∂x + I luôn có thành phần đơn vị I bảo toàn tín hiệu lỗi truyền ngược về các tầng đầu.'
          },
          {
            q: 'Sự khác biệt kiến trúc chính giữa YOLO và họ mô hình R-CNN trong bài toán Phát hiện vật thể (Object Detection) là gì?',
            options: [
              'YOLO là mô hình 1 giai đoạn dự đoán trực tiếp hộp giới hạn và lớp trong 1 lượt lan truyền (nhanh thời gian thực), còn R-CNN tách thành 2 giai đoạn (đề xuất vùng + phân loại)',
              'YOLO không dùng mạng CNN còn R-CNN chỉ dùng Naive Bayes',
              'YOLO chỉ nhận đầu vào là văn bản',
              'R-CNN không thể dự đoán tọa độ hộp giới hạn'
            ],
            answer: 0,
            explain: 'YOLO quy bài toán phát hiện vật thể về một bài toán hồi quy duy nhất từ pixel ảnh sang tọa độ hộp + xác suất lớp, tối ưu vượt trội về tốc độ khung hình (FPS).'
          },
          {
            q: 'Trong quá trình suy luận kiểm thử (Inference / Test time), kỹ thuật Dropout hoạt động như thế nào?',
            options: [
              'Tiếp tục xóa ngẫu nhiên 50% nơ-ron mỗi lần dự đoán',
              'Giữ nguyên toàn bộ mạng nơ-ron hoạt động đầy đủ (không tắt nơ-ron, với trọng số đã được cân chỉnh tỷ lệ)',
              'Tăng gấp đôi số tầng ẩn',
              'Đặt mọi trọng số bằng 0'
            ],
            answer: 1,
            explain: 'Dropout chỉ tắt ngẫu nhiên nơ-ron trong pha Training để chống đồng thích nghi. Ở pha Test (Inverted Dropout), toàn bộ nơ-ron đều được bật để cho dự đoán ổn định nhất.'
          },
          {
            q: 'Trong quy trình gỡ lỗi mạng nơ-ron sâu (DNN Troubleshooting), bước kiểm tra nhanh hiệu quả nhất ngay sau khi viết xong mô hình để phát hiện lỗi cài đặt (implementation bugs) là gì?',
            options: [
              'Tăng hệ số Dropout lên 0.9 và Weight Decay lên 10.0 ngay từ epoch 1',
              'Thử huấn luyện để mô hình Overfit hoàn toàn một mini-batch rất nhỏ (vài chục mẫu) và kiểm tra Loss có giảm sát 0 không',
              'Chạy Grid Search trên 1,000 tổ hợp siêu tham số ngay lập tức',
              'Xóa bỏ bước chuẩn hóa dữ liệu đầu vào'
            ],
            answer: 1,
            explain: 'Nếu một mạng nơ-ron đủ năng lực không thể làm Loss giảm về sát 0 trên một mini-batch nhỏ (không bật Regularization), gần như chắc chắn code đang có bug (lệch nhãn, sai hàm mất mát hoặc quên chuẩn hóa đầu vào).'
          },
          {
            q: 'Vì sao kiến trúc Transformer (Self-Attention) và LSTM thường vượt trội RNN truyền thống khi xử lý chuỗi văn bản hoặc tín hiệu dài?',
            options: [
              'Vì RNN truyền thống không thể nhận đầu vào là chuỗi số',
              'Vì LSTM có cổng nhớ bảo toàn thông tin dài hạn còn Transformer dùng Self-Attention nối trực tiếp mọi vị trí song song, tránh suy giảm tín hiệu qua nhiều bước tuần tự',
              'Vì Transformer không sử dụng phép nhân ma trận',
              'Vì RNN truyền thống chỉ dùng được cho ảnh màu RGB'
            ],
            answer: 1,
            explain: 'RNN truyền thống nhân lặp ma trận qua từng bước thời gian dẫn đến Vanishing/Exploding Gradient trên chuỗi dài. LSTM khắc phục bằng Cell State và các cổng điều tiết, còn Transformer cho phép mọi token chú ý trực tiếp tới nhau song song.'
          }
        ],
        labs: [
          {
            title: 'Lab 4.1: Đánh giá & Triển khai MLP Nhận dạng Chữ số viết tay (Digits MNIST)',
            code: String.raw`# ==============================================================================
# MODULE 4 - LAB 4.1: ĐÁNH GIÁ & TRIỂN KHAI MLP NHẬN DẠNG CHỮ SỐ VIẾT TAY
# ==============================================================================
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neural_network import MLPClassifier
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report

# 1. Tải dữ liệu chữ số viết tay (1,797 ảnh grayscale 8x8 -> 64 đặc trưng pixel, 10 lớp 0..9)
digits = load_digits()
X_train, X_test, y_train, y_test, img_train, img_test = train_test_split(
    digits.data, digits.target, digits.images, test_size=0.22, random_state=42, stratify=digits.target
)

# Chỉ fit scaler trên tập Train để tránh rò rỉ dữ liệu (Data Leakage)
scaler = StandardScaler()
X_train_sc = scaler.fit_transform(X_train)
X_test_sc = scaler.transform(X_test)

# 2. Thiết kế & So sánh 3 cấu hình MLP (Nông vs. Sâu vừa vs. Regularization quá mạnh)
configs = {
    'MLP Nông (32)':            MLPClassifier(hidden_layer_sizes=(32,), activation='relu', solver='adam', alpha=1e-3, max_iter=110, random_state=42),
    'MLP 2 tầng (64, 32) Chuẩn': MLPClassifier(hidden_layer_sizes=(64, 32), activation='relu', solver='adam', alpha=1e-3, learning_rate_init=0.005, max_iter=110, random_state=42),
    'MLP Phạt nặng (α=3.0)':     MLPClassifier(hidden_layer_sizes=(64, 32), activation='relu', solver='adam', alpha=3.0, learning_rate_init=0.005, max_iter=110, random_state=42),
}

print("=== 1. SO SÁNH CÁC CẤU HÌNH KIẾN TRÚC MLP ===")
trained = {}
for name, clf in configs.items():
    clf.fit(X_train_sc, y_train)
    tr_acc = accuracy_score(y_train, clf.predict(X_train_sc))
    te_acc = accuracy_score(y_test, clf.predict(X_test_sc))
    trained[name] = clf
    print(f"{name:27s} | Train Acc = {tr_acc*100:5.2f}% | Test Acc = {te_acc*100:5.2f}% | Epochs = {clf.n_iter_}")

# Chọn mô hình tốt nhất (64, 32) để đánh giá chi tiết từng lớp & phân tích lỗi
mlp = trained['MLP 2 tầng (64, 32) Chuẩn']
y_pred = mlp.predict(X_test_sc)
y_prob = mlp.predict_proba(X_test_sc)
cm = confusion_matrix(y_test, y_pred)

print("\n=== 2. BÁO CÁO CHI TIẾT 10 CHỮ SỐ (PRECISION / RECALL / F1) ===")
print(classification_report(y_test, y_pred, digits=3))

mis_idx = np.where(y_pred != y_test)[0]
print(f"Tổng số mẫu dự đoán sai: {len(mis_idx)}/{len(y_test)} mẫu")
for i in mis_idx[:5]:
    print(f" -> Mẫu #{i}: Thực tế = {y_test[i]} | Dự đoán = {y_pred[i]} (Độ tự tin {y_prob[i, y_pred[i]]*100:.1f}%)")

# 3. Pipeline Suy luận (Inference) cho ảnh đầu vào mới 8x8 (thang 0..16)
def predict_new_digit(raw_img_8x8, fitted_scaler, fitted_model):
    vec = np.asarray(raw_img_8x8, dtype=float).reshape(1, -1)
    vec_sc = fitted_scaler.transform(vec)
    probs = fitted_model.predict_proba(vec_sc)[0]
    cls = int(np.argmax(probs))
    return cls, float(probs[cls]) * 100.0

demo_cls, demo_conf = predict_new_digit(img_test[0], scaler, mlp)
print(f"\n=== 3. KIỂM THỬ PIPELINE SUY LUẬN ẢNH MỚI ===")
print(f"Ảnh kiểm thử #0 (nhãn thật {y_test[0]}) -> Dự đoán: {demo_cls} ({demo_conf:.2f}%)")

# 4. Trực quan hóa: Loss Curve, Confusion Matrix 10x10 & Phân tích các mẫu lỗi/đúng
fig = plt.figure(figsize=(12.2, 4.6))
gs = fig.add_gridspec(2, 6, width_ratios=[1.8, 2.2, 0.9, 0.9, 0.9, 0.9])

ax_loss = fig.add_subplot(gs[:, 0])
ax_loss.plot(mlp.loss_curve_, color='#4f46e5', linewidth=2.2, label='MLP (64, 32)')
ax_loss.plot(trained['MLP Phạt nặng (α=3.0)'].loss_curve_, '--', color='#f59e0b', linewidth=1.7, label='MLP (α=3.0)')
ax_loss.set_title('Đường cong Cross-Entropy Loss')
ax_loss.set_xlabel('Epoch')
ax_loss.set_ylabel('Training Loss')
ax_loss.legend(fontsize=7.5)
ax_loss.grid(alpha=0.3)

ax_cm = fig.add_subplot(gs[:, 1])
im = ax_cm.imshow(cm, cmap='Blues')
ax_cm.set_title('Confusion Matrix (10 chữ số)')
ax_cm.set_xlabel('Dự đoán')
ax_cm.set_ylabel('Thực tế')
ax_cm.set_xticks(range(10))
ax_cm.set_yticks(range(10))
for r in range(10):
    for c in range(10):
        if cm[r, c] > 0:
            ax_cm.text(c, r, str(cm[r, c]), ha='center', va='center',
                       color='white' if cm[r, c] > cm.max()*0.5 else '#0f172a', fontsize=7.5)

# Ưu tiên hiển thị các mẫu sai (Error Analysis) kèm mẫu dự đoán đúng
show_indices = list(mis_idx[:4]) + [i for i in range(len(y_test)) if i not in set(mis_idx[:4])][:8 - min(4, len(mis_idx))]
for slot, idx in enumerate(show_indices[:8]):
    r, c = slot // 4, (slot % 4) + 2
    ax = fig.add_subplot(gs[r, c])
    ax.imshow(img_test[idx], cmap='gray_r')
    conf = y_prob[idx, y_pred[idx]] * 100
    is_ok = (y_pred[idx] == y_test[idx])
    ax.set_title(f"Đoán:{y_pred[idx]} ({conf:.0f}%)\nThực:{y_test[idx]}",
                 fontsize=8, color='#059669' if is_ok else '#dc2626', fontweight='bold')
    ax.axis('off')

plt.tight_layout()
plt.show()`
          },
          {
            title: 'Lab 4.2: Trích xuất Đặc trưng Ảnh bằng CNN (Conv2D + ReLU + MaxPool)',
            code: String.raw`# ==============================================================================
# MODULE 4 - LAB 4.2: MÔ PHỎNG TẦNG TÍCH CHẬP CNN (CONV2D + RELU + MAX POOLING)
# ==============================================================================
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_digits

# 1. Cài đặt trực tiếp phép Tích chập 2D (Padding, Stride), ReLU & Max Pooling bằng NumPy
def conv2d(image, kernel, padding=1, stride=1):
    padded = np.pad(image, pad_width=padding, mode='constant', constant_values=0.0)
    kh, kw = kernel.shape
    h_out = (padded.shape[0] - kh) // stride + 1
    w_out = (padded.shape[1] - kw) // stride + 1
    out = np.zeros((h_out, w_out))
    for i in range(h_out):
        for j in range(w_out):
            patch = padded[i*stride : i*stride + kh, j*stride : j*stride + kw]
            out[i, j] = np.sum(patch * kernel)
    return out

def relu(feature_map):
    return np.maximum(0.0, feature_map)

def max_pool2d(feature_map, pool_size=2, stride=2):
    h, w = feature_map.shape
    h_out = (h - pool_size) // stride + 1
    w_out = (w - pool_size) // stride + 1
    out = np.zeros((h_out, w_out))
    for i in range(h_out):
        for j in range(w_out):
            out[i, j] = np.max(feature_map[i*stride : i*stride+pool_size, j*stride : j*stride+pool_size])
    return out

# Tạo ảnh chữ số độ phân giải 16x16 (nội suy từ mẫu chữ số "8" trong tập Digits)
digits = load_digits()
sample_digit = digits.images[8]  # Chữ số 8
img_16 = np.kron(sample_digit, np.ones((2, 2))) / 16.0

# 2. Định nghĩa 3 bộ lọc tích chập (Kernels 3x3) kinh điển trong tầng đầu của CNN
kernels = {
    'Dò cạnh đứng (Sobel-X)': np.array([[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], dtype=float),
    'Dò cạnh ngang (Sobel-Y)': np.array([[-1, -2, -1], [0, 0, 0], [1, 2, 1]], dtype=float),
    'Phát hiện đường nét (Laplacian)': np.array([[0, -1, 0], [-1, 4, -1], [0, -1, 0]], dtype=float)
}

print("=== ĐƯỜNG ỐNG TRÍCH XUẤT ĐẶC TRƯNG CNN (INPUT 16x16) ===")
fig, axes = plt.subplots(3, 4, figsize=(11.2, 7.2))

for row, (k_name, kernel) in enumerate(kernels.items()):
    conv_map = conv2d(img_16, kernel, padding=1, stride=1)
    relu_map = relu(conv_map)
    pool_map = max_pool2d(relu_map, pool_size=2, stride=2)

    print(f"Bộ lọc [{k_name:30s}] -> Conv: {conv_map.shape} -> ReLU: {relu_map.shape} -> MaxPool: {pool_map.shape}")

    axes[row, 0].imshow(img_16, cmap='gray_r')
    axes[row, 0].set_title(f'Ảnh gốc (16x16)\n[{k_name.split("(")[0].strip()}]', fontsize=8.5)
    axes[row, 1].imshow(conv_map, cmap='coolwarm')
    axes[row, 1].set_title(f'Conv2D 3x3 (P=1, S=1)\nShape: {conv_map.shape}', fontsize=8.5)
    axes[row, 2].imshow(relu_map, cmap='magma')
    axes[row, 2].set_title(f'Kích hoạt ReLU max(0,z)\nShape: {relu_map.shape}', fontsize=8.5)
    axes[row, 3].imshow(pool_map, cmap='magma')
    axes[row, 3].set_title(f'MaxPool 2x2 (S=2)\nShape: {pool_map.shape}', fontsize=8.5)

    for col in range(4):
        axes[row, col].axis('off')

plt.tight_layout()
plt.show()`
          },
          {
            title: 'Lab 4.3: Huấn luyện mạng MLP giải bài toán XOR (Backprop bằng NumPy)',
            code: String.raw`# ==============================================================================
# MODULE 4 - LAB 4.3: HUẤN LUYỆN MẠNG MLP GIẢI BÀI TOÁN XOR BẰNG BACKPROPAGATION
# ==============================================================================
import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y = np.array([[0], [1], [1], [0]], dtype=float)

def sigmoid(z):
    return 1.0 / (1.0 + np.exp(-np.clip(z, -20, 20)))

# Kiến trúc MLP: 2 -> 4 (Tanh) -> 1 (Sigmoid)
W1 = np.random.randn(2, 4) * 0.9
b1 = np.zeros((1, 4))
W2 = np.random.randn(4, 1) * 0.9
b2 = np.zeros((1, 1))

lr = 0.45
losses = []

for epoch in range(1800):
    # Forward Pass
    z1 = X @ W1 + b1
    a1 = np.tanh(z1)
    z2 = a1 @ W2 + b2
    y_hat = sigmoid(z2)

    # Binary Cross-Entropy Loss
    loss = -np.mean(y * np.log(y_hat + 1e-8) + (1 - y) * np.log(1 - y_hat + 1e-8))
    losses.append(loss)

    # Backpropagation
    dz2 = (y_hat - y) / len(X)
    dW2 = a1.T @ dz2
    db2 = np.sum(dz2, axis=0, keepdims=True)
    da1 = dz2 @ W2.T
    dz1 = da1 * (1.0 - a1 ** 2)
    dW1 = X.T @ dz1
    db1 = np.sum(dz1, axis=0, keepdims=True)

    W2 -= lr * dW2
    b2 -= lr * db2
    W1 -= lr * dW1
    b1 -= lr * db1

print("=== KẾT QUẢ MẠNG MLP HỌC CỔNG XOR SAU 1,800 EPOCHS ===")
for xi, yi, yp in zip(X, y.ravel(), y_hat.ravel()):
    print(f"Input {xi.astype(int)} -> Dự đoán P(XOR=1) = {yp:.4f} (Nhãn {int(yp >= 0.5)}) | Thực tế = {int(yi)}")

# Trực quan hóa đường cong Loss & Biên quyết định phi tuyến giải XOR
xx, yy = np.meshgrid(np.linspace(-0.3, 1.3, 180), np.linspace(-0.3, 1.3, 180))
grid = np.c_[xx.ravel(), yy.ravel()]
grid_pred = sigmoid(np.tanh(grid @ W1 + b1) @ W2 + b2).reshape(xx.shape)

fig, axes = plt.subplots(1, 2, figsize=(11, 4.2))
axes[0].plot(losses, color='#4f46e5', linewidth=2)
axes[0].set_title('Đường cong BCE Loss (MLP 2-4-1)')
axes[0].set_xlabel('Epoch')
axes[0].set_ylabel('Binary Cross-Entropy')
axes[0].grid(alpha=0.3)

axes[1].contourf(xx, yy, grid_pred, levels=20, cmap='RdYlGn', alpha=0.6)
axes[1].contour(xx, yy, grid_pred, levels=[0.5], colors='#0f172a', linewidths=2)
axes[1].scatter(X[y.ravel()==0, 0], X[y.ravel()==0, 1], c='#ef4444', s=120, edgecolors='k', label='Lớp 0: (0,0), (1,1)')
axes[1].scatter(X[y.ravel()==1, 0], X[y.ravel()==1, 1], c='#10b981', s=120, marker='^', edgecolors='k', label='Lớp 1: (0,1), (1,0)')
axes[1].set_title('Biên quyết định Phi tuyến giải bài toán XOR')
axes[1].set_xlabel('x1')
axes[1].set_ylabel('x2')
axes[1].legend(fontsize=8)
axes[1].grid(alpha=0.25)

plt.tight_layout()
plt.show()`
          },
          {
            title: 'Lab 4.4: Huấn luyện Mini-CNN End-to-End bằng NumPy trên ảnh Chữ số',
            code: String.raw`# ==============================================================================
# MODULE 4 - LAB 4.4: HUẤN LUYỆN MINI-CNN END-TO-END (FORWARD + BACKPROP NUMPY)
# Kiến trúc: Input(8x8) -> Conv2D(4 filters, 3x3) + ReLU -> MaxPool(2x2) -> Dense(4) + Softmax
# ==============================================================================
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.metrics import confusion_matrix

np.random.seed(42)

# 1. Chọn 4 lớp chữ số dễ nhầm lẫn hình học [0, 1, 3, 8] từ tập Digits (8x8)
target_classes = [0, 1, 3, 8]
digits = load_digits()
mask = np.isin(digits.target, target_classes)
X_imgs = digits.images[mask] / 16.0  # Chuẩn hóa cường độ pixel về [0, 1]
y_raw = digits.target[mask]
y_idx = np.array([target_classes.index(v) for v in y_raw])

X_train, X_test, y_train, y_test = train_test_split(
    X_imgs, y_idx, test_size=0.22, stratify=y_idx, random_state=42
)

# 2. Khởi tạo tham số CNN theo He Initialization
W_conv = np.random.randn(4, 3, 3) * np.sqrt(2.0 / 9.0)   # 4 bộ lọc 3x3
b_conv = np.zeros(4)
W_fc   = np.random.randn(36, 4) * np.sqrt(2.0 / 36.0)    # 4 * 3 * 3 = 36 -> 4 lớp
b_fc   = np.zeros(4)

vW_c, vb_c = np.zeros_like(W_conv), np.zeros_like(b_conv)
vW_f, vb_f = np.zeros_like(W_fc), np.zeros_like(b_fc)

def cnn_forward(X_in):
    B = len(X_in)
    # Vector hóa phép trượt cửa sổ 3x3 (valid padding -> 6x6)
    patches = np.lib.stride_tricks.sliding_window_view(X_in, (3, 3), axis=(1, 2))
    z_conv = np.einsum('bhwkj,fkj->bfhw', patches, W_conv) + b_conv[None, :, None, None]
    a_conv = np.maximum(0.0, z_conv)  # ReLU: (B, 4, 6, 6)

    # MaxPool 2x2 stride 2 -> (B, 4, 3, 3)
    a_blocks = a_conv.reshape(B, 4, 3, 2, 3, 2)
    a_pool = a_blocks.max(axis=(3, 5))
    pool_mask = (a_blocks == a_pool[:, :, :, None, :, None]).astype(float)
    pool_mask /= pool_mask.sum(axis=(3, 5), keepdims=True)

    a_flat = a_pool.reshape(B, 36)
    logits = a_flat @ W_fc + b_fc
    logits_s = logits - logits.max(axis=1, keepdims=True)
    exp_l = np.exp(logits_s)
    probs = exp_l / exp_l.sum(axis=1, keepdims=True)
    cache = (patches, z_conv, pool_mask, a_flat, probs)
    return probs, cache

def eval_cnn(X_in, y_in):
    probs, _ = cnn_forward(X_in)
    loss = -np.mean(np.log(probs[np.arange(len(y_in)), y_in] + 1e-12))
    acc = np.mean(np.argmax(probs, axis=1) == y_in)
    return float(loss), float(acc)

# 3. Huấn luyện Mini-batch SGD + Momentum (40 Epochs)
epochs, batch_size, lr, momentum, weight_decay = 40, 32, 0.08, 0.85, 1e-4
tr_losses, te_losses, tr_accs, te_accs = [], [], [], []

print("=== HUẤN LUYỆN MINI-CNN TỪ ĐẦU BẰNG NUMPY (LỚP CHỮ SỐ [0, 1, 3, 8]) ===")
for ep in range(1, epochs + 1):
    perm = np.random.permutation(len(X_train))
    for start in range(0, len(X_train), batch_size):
        idx = perm[start : start + batch_size]
        Xb, yb = X_train[idx], y_train[idx]
        B = len(Xb)

        probs, (patches, z_conv, pool_mask, a_flat, _) = cnn_forward(Xb)

        # Backpropagation: Softmax + Cross-Entropy -> Dense -> MaxPool -> ReLU -> Conv2D
        d_logits = probs.copy()
        d_logits[np.arange(B), yb] -= 1.0
        d_logits /= B

        dW_fc = a_flat.T @ d_logits + weight_decay * W_fc
        db_fc = d_logits.sum(axis=0)
        d_pool = (d_logits @ W_fc.T).reshape(B, 4, 3, 3)

        d_aconv = (pool_mask * d_pool[:, :, :, None, :, None]).reshape(B, 4, 6, 6)
        d_zconv = d_aconv * (z_conv > 0)

        dW_conv = np.einsum('bhwkj,bfhw->fkj', patches, d_zconv) + weight_decay * W_conv
        db_conv = d_zconv.sum(axis=(0, 2, 3))

        # Cập nhật SGD + Momentum
        vW_f = momentum * vW_f - lr * dW_fc;     W_fc   += vW_f
        vb_f = momentum * vb_f - lr * db_fc;     b_fc   += vb_f
        vW_c = momentum * vW_c - lr * dW_conv;   W_conv += vW_c
        vb_c = momentum * vb_c - lr * db_conv;   b_conv += vb_c

    l_tr, a_tr = eval_cnn(X_train, y_train)
    l_te, a_te = eval_cnn(X_test, y_test)
    tr_losses.append(l_tr); te_losses.append(l_te)
    tr_accs.append(a_tr * 100); te_accs.append(a_te * 100)
    if ep in (1, 10, 20, 30, 40):
        print(f"Epoch {ep:2d} | Train Loss: {l_tr:.4f} (Acc: {a_tr*100:5.1f}%) | Test Loss: {l_te:.4f} (Acc: {a_te*100:5.1f}%)")

probs_test, _ = cnn_forward(X_test)
cm = confusion_matrix(y_test, np.argmax(probs_test, axis=1))

# 4. Trực quan hóa: Quá trình học, 4 Bộ lọc CNN tự học được & Confusion Matrix
fig = plt.figure(figsize=(12.0, 4.3))
gs = fig.add_gridspec(2, 4, width_ratios=[1.6, 0.7, 0.7, 1.5])

ax_curve = fig.add_subplot(gs[:, 0])
ax_curve.plot(tr_accs, color='#2563eb', linewidth=2, label='Train Acc (%)')
ax_curve.plot(te_accs, color='#10b981', linewidth=2.2, label='Test Acc (%)')
ax_curve.set_title('Độ chính xác Mini-CNN qua 40 Epochs')
ax_curve.set_xlabel('Epoch')
ax_curve.set_ylabel('Accuracy (%)')
ax_curve.set_ylim(30, 102)
ax_curve.legend(fontsize=8)
ax_curve.grid(alpha=0.3)

for k in range(4):
    ax_f = fig.add_subplot(gs[k // 2, 1 + (k % 2)])
    ax_f.imshow(W_conv[k], cmap='coolwarm')
    ax_f.set_title(f'Filter #{k+1} (3×3)', fontsize=8.5)
    ax_f.axis('off')

ax_cm = fig.add_subplot(gs[:, 3])
ax_cm.imshow(cm, cmap='Blues')
ax_cm.set_title(f'Confusion Matrix Test\n(Acc cuối: {te_accs[-1]:.1f}%)')
ax_cm.set_xticks(range(4)); ax_cm.set_yticks(range(4))
ax_cm.set_xticklabels(target_classes); ax_cm.set_yticklabels(target_classes)
ax_cm.set_xlabel('Dự đoán'); ax_cm.set_ylabel('Thực tế')
for i in range(4):
    for j in range(4):
        ax_cm.text(j, i, str(cm[i, j]), ha='center', va='center',
                   color='white' if cm[i, j] > cm.max()*0.5 else '#0f172a', fontsize=10, fontweight='bold')

plt.tight_layout()
plt.show()`
          }
        ]
      }
);
