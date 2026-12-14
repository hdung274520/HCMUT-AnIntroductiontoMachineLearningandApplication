/**
 * Dữ liệu Học tập — MODULE 7: LUYỆN TẬP & ĐỀ THI MẪU TRỌNG TÂM (EE3169)
 * Nguồn chân lý duy nhất cho 4 dạng bài tập ôn thi trọng tâm kèm hình minh họa SVG nội tuyến,
 * lời giải chi tiết từng bước, code Python kiểm chứng & trắc nghiệm củng cố.
 */
(function () {
  function box3d(x, yBottom, w, h, d, fillFront, fillTop, fillSide, stroke) {
    const dx = Math.round(d * 0.55);
    const dy = Math.round(d * 0.42);
    const yTop = yBottom - h;
    return [
      `<polygon points="${x},${yTop} ${x + dx},${yTop - dy} ${x + w + dx},${yTop - dy} ${x + w},${yTop}" fill="${fillTop}" stroke="${stroke}" stroke-width="1.2" />`,
      `<polygon points="${x + w},${yTop} ${x + w + dx},${yTop - dy} ${x + w + dx},${yBottom - dy} ${x + w},${yBottom}" fill="${fillSide}" stroke="${stroke}" stroke-width="1.2" />`,
      `<rect x="${x}" y="${yTop}" width="${w}" height="${h}" rx="2" fill="${fillFront}" stroke="${stroke}" stroke-width="1.3" />`
    ].join('');
  }

  const SVG_XOR = String.raw`
<figure class="my-4 p-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-surface-950">
  <svg viewBox="0 0 680 305" role="img" aria-label="Sơ đồ mạng Neural Network 3 lớp giải bài toán XOR" class="w-full max-w-2xl mx-auto h-auto block">
    <defs>
      <marker id="xor-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#64748b" />
      </marker>
      <marker id="xor-bias-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f59e0b" />
      </marker>
    </defs>

    <!-- Tiêu đề & Nhãn các lớp -->
    <text x="340" y="20" text-anchor="middle" font-size="12.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Sơ đồ mạng MLP 3 lớp thực hiện cổng XOR (ngõ vào x₁ = 1, x₂ = 1)</text>
    <text x="115" y="46" text-anchor="middle" font-size="11" font-weight="600" fill="#0284c7">Lớp nhập (Input)</text>
    <text x="340" y="46" text-anchor="middle" font-size="11" font-weight="600" fill="#059669">Lớp ẩn (Hidden • σ)</text>
    <text x="565" y="46" text-anchor="middle" font-size="11" font-weight="600" fill="#4f46e5">Lớp xuất (Output)</text>

    <!-- Mũi tên từ Input sang Hidden: W(2) -->
    <line x1="139" y1="112" x2="313" y2="112" stroke="#64748b" stroke-width="1.7" marker-end="url(#xor-arrow)" />
    <line x1="137" y1="122" x2="314" y2="206" stroke="#64748b" stroke-width="1.5" marker-end="url(#xor-arrow)" />
    <line x1="137" y1="202" x2="314" y2="120" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 2" marker-end="url(#xor-arrow)" />
    <line x1="139" y1="212" x2="313" y2="212" stroke="#94a3b8" stroke-width="1.7" stroke-dasharray="4 2" marker-end="url(#xor-arrow)" />

    <!-- Nhãn trọng số W(2) -->
    <rect x="200" y="95" width="44" height="15" rx="3" class="fill-white dark:fill-slate-900" fill-opacity="0.9" />
    <text x="222" y="106" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="600" class="fill-slate-700 dark:fill-slate-200">4.792</text>

    <rect x="163" y="137" width="42" height="14" rx="3" class="fill-white dark:fill-slate-900" fill-opacity="0.9" />
    <text x="184" y="148" text-anchor="middle" font-size="10" font-family="monospace" font-weight="600" class="fill-slate-600 dark:fill-slate-300">4.486</text>

    <rect x="163" y="171" width="42" height="14" rx="3" class="fill-white dark:fill-slate-900" fill-opacity="0.9" />
    <text x="184" y="182" text-anchor="middle" font-size="10" font-family="monospace" font-weight="600" class="fill-slate-600 dark:fill-slate-300">4.792</text>

    <rect x="200" y="216" width="44" height="15" rx="3" class="fill-white dark:fill-slate-900" fill-opacity="0.9" />
    <text x="222" y="227" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="600" class="fill-slate-700 dark:fill-slate-200">4.486</text>

    <!-- Mũi tên từ Hidden sang Output: W(3) -->
    <line x1="364" y1="112" x2="538" y2="112" stroke="#64748b" stroke-width="1.7" marker-end="url(#xor-arrow)" />
    <line x1="362" y1="122" x2="539" y2="206" stroke="#64748b" stroke-width="1.5" marker-end="url(#xor-arrow)" />
    <line x1="362" y1="202" x2="539" y2="120" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 2" marker-end="url(#xor-arrow)" />
    <line x1="364" y1="212" x2="538" y2="212" stroke="#94a3b8" stroke-width="1.7" stroke-dasharray="4 2" marker-end="url(#xor-arrow)" />

    <!-- Nhãn trọng số W(3) -->
    <rect x="424" y="95" width="48" height="15" rx="3" class="fill-white dark:fill-slate-900" fill-opacity="0.9" />
    <text x="448" y="106" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="600" class="fill-slate-700 dark:fill-slate-200">-9.180</text>

    <rect x="389" y="137" width="44" height="14" rx="3" class="fill-white dark:fill-slate-900" fill-opacity="0.9" />
    <text x="411" y="148" text-anchor="middle" font-size="10" font-family="monospace" font-weight="600" class="fill-slate-600 dark:fill-slate-300">9.178</text>

    <rect x="389" y="171" width="44" height="14" rx="3" class="fill-white dark:fill-slate-900" fill-opacity="0.9" />
    <text x="411" y="182" text-anchor="middle" font-size="10" font-family="monospace" font-weight="600" class="fill-slate-600 dark:fill-slate-300">9.429</text>

    <rect x="424" y="216" width="48" height="15" rx="3" class="fill-white dark:fill-slate-900" fill-opacity="0.9" />
    <text x="448" y="227" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="600" class="fill-slate-700 dark:fill-slate-200">-9.427</text>

    <!-- Bias b(2) & b(3) -->
    <rect x="292" y="57" width="96" height="20" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.1" />
    <text x="340" y="71" text-anchor="middle" font-size="10" font-family="monospace" font-weight="700" fill="#92400e">b₁(2) = +4.590</text>
    <line x1="340" y1="77" x2="340" y2="87" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3 2" marker-end="url(#xor-bias-arrow)" />

    <rect x="292" y="247" width="96" height="20" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.1" />
    <text x="340" y="261" text-anchor="middle" font-size="10" font-family="monospace" font-weight="700" fill="#92400e">b₂(2) = -4.486</text>
    <line x1="340" y1="247" x2="340" y2="237" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3 2" marker-end="url(#xor-bias-arrow)" />

    <rect x="517" y="57" width="96" height="20" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.1" />
    <text x="565" y="71" text-anchor="middle" font-size="10" font-family="monospace" font-weight="700" fill="#92400e">b₁(3) = +4.420</text>
    <line x1="565" y1="77" x2="565" y2="87" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3 2" marker-end="url(#xor-bias-arrow)" />

    <rect x="517" y="247" width="96" height="20" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.1" />
    <text x="565" y="261" text-anchor="middle" font-size="10" font-family="monospace" font-weight="700" fill="#92400e">b₂(3) = -4.419</text>
    <line x1="565" y1="247" x2="565" y2="237" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3 2" marker-end="url(#xor-bias-arrow)" />

    <!-- Nút Input -->
    <circle cx="115" cy="112" r="23" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
    <text x="115" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">x₁</text>
    <text x="115" y="124" text-anchor="middle" font-size="10" font-family="monospace" fill="#0c4a6e">= 1</text>

    <circle cx="115" cy="212" r="23" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
    <text x="115" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">x₂</text>
    <text x="115" y="224" text-anchor="middle" font-size="10" font-family="monospace" fill="#0c4a6e">= 1</text>

    <!-- Nút Hidden -->
    <circle cx="340" cy="112" r="23" fill="#d1fae5" stroke="#059669" stroke-width="2" />
    <text x="340" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">a₁⁽²⁾</text>
    <text x="340" y="124" text-anchor="middle" font-size="10" fill="#065f46">σ(z₁)</text>

    <circle cx="340" cy="212" r="23" fill="#d1fae5" stroke="#059669" stroke-width="2" />
    <text x="340" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">a₂⁽²⁾</text>
    <text x="340" y="224" text-anchor="middle" font-size="10" fill="#065f46">σ(z₂)</text>

    <!-- Nút Output -->
    <circle cx="565" cy="112" r="23" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2" />
    <text x="565" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">y₁</text>
    <text x="565" y="123" text-anchor="middle" font-size="9.5" fill="#4338ca">Lớp 0</text>

    <circle cx="565" cy="212" r="23" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2" />
    <text x="565" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">y₂</text>
    <text x="565" y="223" text-anchor="middle" font-size="9.5" fill="#4338ca">Lớp 1</text>

    <!-- Chú thích ma trận chân hình -->
    <text x="227" y="290" text-anchor="middle" font-size="10.5" font-weight="600" class="fill-slate-600 dark:fill-slate-300">Khối trọng số W(2) + b(2)</text>
    <text x="452" y="290" text-anchor="middle" font-size="10.5" font-weight="600" class="fill-slate-600 dark:fill-slate-300">Khối trọng số W(3) + b(3)</text>
  </svg>
</figure>`;

  const PLUS_SVG_PTS = [
    [167.3, 197.9], [189.0, 167.6], [205.3, 140.8], [216.1, 187.8], [232.4, 160.9],
    [237.9, 124.0], [254.1, 177.7], [270.4, 137.4], [286.7, 191.1], [297.6, 164.3],
    [313.9, 184.4], [178.1, 117.3], [221.6, 107.2], [308.4, 147.5], [259.6, 204.6]
  ];
  const CIRC_SVG_PTS = [
    [292.1, 87.1], [313.9, 124.0], [324.7, 70.3], [341.0, 110.6], [351.9, 56.9],
    [368.1, 144.1], [379.0, 93.8], [389.9, 66.9], [400.7, 120.6], [417.0, 83.7],
    [427.9, 60.2], [275.9, 63.6], [346.4, 167.6], [395.3, 154.2], [297.6, 144.1]
  ];

  const SVG_LOGISTIC_PROBLEM = String.raw`
<figure class="my-4 p-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-surface-950">
  <svg viewBox="0 0 640 310" role="img" aria-label="Biểu đồ phân tán 2 lớp dữ liệu cho bài toán Logistic Regression" class="w-full max-w-2xl mx-auto h-auto block">
    <defs>
      <marker id="lr-prob-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#64748b" />
      </marker>
    </defs>

    <!-- Khung biểu đồ & lưới tọa độ -->
    <rect x="75" y="30" width="380" height="235" rx="4" fill="none" stroke="#cbd5e1" stroke-width="1" />
    <g stroke="#e2e8f0" stroke-width="0.7" stroke-dasharray="3 3" opacity="0.65">
      <line x1="102.1" y1="30" x2="102.1" y2="265" /><line x1="210.7" y1="30" x2="210.7" y2="265" />
      <line x1="265.0" y1="30" x2="265.0" y2="265" /><line x1="319.3" y1="30" x2="319.3" y2="265" />
      <line x1="373.6" y1="30" x2="373.6" y2="265" /><line x1="427.9" y1="30" x2="427.9" y2="265" />
      <line x1="75" y1="248.2" x2="455" y2="248.2" /><line x1="75" y1="181.1" x2="455" y2="181.1" />
      <line x1="75" y1="147.5" x2="455" y2="147.5" /><line x1="75" y1="113.9" x2="455" y2="113.9" />
      <line x1="75" y1="80.4" x2="455" y2="80.4" /><line x1="75" y1="46.8" x2="455" y2="46.8" />
    </g>

    <!-- Hai trục tọa độ đi qua gốc (0, 0) tại (156.4, 214.6) -->
    <line x1="75" y1="214.6" x2="465" y2="214.6" stroke="#64748b" stroke-width="1.6" marker-end="url(#lr-prob-axis)" />
    <line x1="156.4" y1="265" x2="156.4" y2="20" stroke="#64748b" stroke-width="1.6" marker-end="url(#lr-prob-axis)" />
    <circle cx="156.4" cy="214.6" r="3" fill="#64748b" />
    <text x="147" y="229" text-anchor="end" font-size="10.5" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">(0,0)</text>
    <text x="462" y="232" text-anchor="end" font-size="12" font-weight="700" class="fill-slate-700 dark:fill-slate-200">x₁</text>
    <text x="142" y="24" text-anchor="end" font-size="12" font-weight="700" class="fill-slate-700 dark:fill-slate-200">x₂</text>

    <!-- Đường biên quyết định tuyến tính minh họa & vùng chuyển tiếp hơi cong -->
    <path d="M 155 44 Q 275 162 425 235" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 4" />
    <line x1="129.3" y1="56.9" x2="438.7" y2="248.2" stroke="#4f46e5" stroke-width="2.2" stroke-dasharray="7 4" />

    <!-- Nhóm dấu + (Lớp y = 1, góc dưới trái) -->
    ${PLUS_SVG_PTS.map(([x, y]) =>
      `<path d="M ${x - 5} ${y} L ${x + 5} ${y} M ${x} ${y - 5} L ${x} ${y + 5}" stroke="#10b981" stroke-width="2.4" stroke-linecap="round" />`
    ).join('')}

    <!-- Nhóm dấu o (Lớp y = 0, góc trên phải) -->
    ${CIRC_SVG_PTS.map(([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="4.8" fill="#fecaca" fill-opacity="0.35" stroke="#ef4444" stroke-width="2.1" />`
    ).join('')}

    <!-- Nhãn chú thích bên phải -->
    <rect x="472" y="42" width="154" height="165" rx="8" class="fill-slate-50 dark:fill-slate-900" stroke="#cbd5e1" stroke-width="1" />
    <text x="486" y="64" font-size="11.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Chú giải phân bố</text>

    <path d="M 488 85 L 498 85 M 493 80 L 493 90" stroke="#10b981" stroke-width="2.4" stroke-linecap="round" />
    <text x="508" y="89" font-size="11" class="fill-slate-700 dark:fill-slate-200">Lớp y = 1 (dấu +)</text>

    <circle cx="493" cy="112" r="4.8" fill="#fecaca" fill-opacity="0.35" stroke="#ef4444" stroke-width="2.1" />
    <text x="508" y="116" font-size="11" class="fill-slate-700 dark:fill-slate-200">Lớp y = 0 (dấu o)</text>

    <line x1="484" y1="139" x2="504" y2="139" stroke="#4f46e5" stroke-width="2.2" stroke-dasharray="6 3" />
    <text x="510" y="143" font-size="10.5" class="fill-slate-700 dark:fill-slate-200">Biên tuyến tính</text>

    <line x1="484" y1="163" x2="504" y2="163" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3" />
    <text x="510" y="167" font-size="10.5" class="fill-slate-500 dark:fill-slate-400">Ranh giới tự nhiên</text>

    <text x="484" y="191" font-size="9.5" class="fill-slate-500 dark:fill-slate-400">Biên tối ưu không qua (0,0)</text>

    <text x="265" y="292" text-anchor="middle" font-size="11" font-weight="600" class="fill-slate-600 dark:fill-slate-300">Phân bố hai lớp dữ liệu gần nhau trên mặt phẳng đặc trưng (x₁, x₂)</text>
  </svg>
</figure>`;

  const SVG_LOGISTIC_SOLUTION = String.raw`
<figure class="my-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-surface-900/70">
  <svg viewBox="0 0 660 220" role="img" aria-label="Ảnh hưởng của việc ép từng hệ số w0, w1, w2 về 0 lên biên quyết định" class="w-full h-auto block">
    <!-- Panel 1: j=0 (w0 -> 0) -->
    <g>
      <rect x="15" y="28" width="195" height="162" rx="6" class="fill-white dark:fill-slate-950" stroke="#cbd5e1" stroke-width="1" />
      <text x="112" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">(a) Phạt w₀ → 0: qua gốc (0,0)</text>
      <line x1="22" y1="154" x2="202" y2="154" stroke="#94a3b8" stroke-width="1" />
      <line x1="58" y1="184" x2="58" y2="34" stroke="#94a3b8" stroke-width="1" />
      <circle cx="58" cy="154" r="3" fill="#f59e0b" />
      <text x="64" y="166" font-size="9" font-family="monospace" fill="#d97706">(0,0)</text>
      <!-- Cụm điểm thu nhỏ -->
      <path d="M 74 134 h6 M 77 131 v6 M 88 120 h6 M 91 117 v6 M 100 132 h6 M 103 129 v6 M 112 114 h6 M 115 111 v6 M 96 105 h6 M 99 102 v6" stroke="#10b981" stroke-width="1.8" />
      <circle cx="136" cy="82" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <circle cx="152" cy="70" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <circle cx="164" cy="95" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <circle cx="144" cy="106" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <circle cx="174" cy="64" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <!-- Đường w1*x1 + w2*x2 = 0 đi qua (58,154) -->
      <line x1="26" y1="126" x2="104" y2="186" stroke="#dc2626" stroke-width="2" />
      <text x="112" y="207" text-anchor="middle" font-size="9.5" class="fill-slate-600 dark:fill-slate-300">w₁x₁ + w₂x₂ = 0 (Lỗi tăng)</text>
    </g>

    <!-- Panel 2: j=1 (w1 -> 0) -->
    <g>
      <rect x="232" y="28" width="195" height="162" rx="6" class="fill-white dark:fill-slate-950" stroke="#cbd5e1" stroke-width="1" />
      <text x="330" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">(b) Phạt w₁ → 0: biên nằm ngang</text>
      <line x1="239" y1="154" x2="419" y2="154" stroke="#94a3b8" stroke-width="1" />
      <line x1="275" y1="184" x2="275" y2="34" stroke="#94a3b8" stroke-width="1" />
      <path d="M 291 134 h6 M 294 131 v6 M 305 120 h6 M 308 117 v6 M 317 132 h6 M 320 129 v6 M 329 114 h6 M 332 111 v6 M 313 94 h6 M 316 91 v6" stroke="#10b981" stroke-width="1.8" />
      <circle cx="353" cy="82" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <circle cx="369" cy="70" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <circle cx="381" cy="112" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <circle cx="361" cy="106" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <circle cx="391" cy="64" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <!-- Đường ngang w0 + w2*x2 = 0 -->
      <line x1="238" y1="103" x2="421" y2="103" stroke="#dc2626" stroke-width="2" />
      <text x="330" y="207" text-anchor="middle" font-size="9.5" class="fill-slate-600 dark:fill-slate-300">Chỉ tách theo x₂ (Bỏ x₁ ⇒ Lỗi tăng)</text>
    </g>

    <!-- Panel 3: j=2 (w2 -> 0) -->
    <g>
      <rect x="450" y="28" width="195" height="162" rx="6" class="fill-white dark:fill-slate-950" stroke="#cbd5e1" stroke-width="1" />
      <text x="548" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">(c) Phạt w₂ → 0: biên thẳng đứng</text>
      <line x1="457" y1="154" x2="637" y2="154" stroke="#94a3b8" stroke-width="1" />
      <line x1="493" y1="184" x2="493" y2="34" stroke="#94a3b8" stroke-width="1" />
      <path d="M 509 134 h6 M 512 131 v6 M 523 120 h6 M 526 117 v6 M 535 132 h6 M 538 129 v6 M 562 128 h6 M 565 125 v6 M 531 105 h6 M 534 102 v6" stroke="#10b981" stroke-width="1.8" />
      <circle cx="571" cy="82" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <circle cx="587" cy="70" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <circle cx="599" cy="95" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <circle cx="552" cy="72" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <circle cx="609" cy="64" r="3.4" fill="none" stroke="#ef4444" stroke-width="1.6" />
      <!-- Đường dọc w0 + w1*x1 = 0 -->
      <line x1="557" y1="34" x2="557" y2="184" stroke="#dc2626" stroke-width="2" />
      <text x="548" y="207" text-anchor="middle" font-size="9.5" class="fill-slate-600 dark:fill-slate-300">Chỉ tách theo x₁ (Bỏ x₂ ⇒ Lỗi tăng)</text>
    </g>
  </svg>
</figure>`;

  const SVG_POLY = String.raw`
<figure class="my-4 p-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-surface-950">
  <svg viewBox="0 0 640 310" role="img" aria-label="Đồ thị dữ liệu Nhiệt độ và Tiền điện theo đường cong Parabol bậc 2" class="w-full max-w-2xl mx-auto h-auto block">
    <defs>
      <marker id="poly-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#64748b" />
      </marker>
    </defs>

    <!-- Lưới tọa độ -->
    <g stroke="#e2e8f0" stroke-width="0.7" stroke-dasharray="3 3" opacity="0.75">
      <line x1="128.9" y1="30" x2="128.9" y2="260" /><line x1="187.8" y1="30" x2="187.8" y2="260" />
      <line x1="246.7" y1="30" x2="246.7" y2="260" /><line x1="305.6" y1="30" x2="305.6" y2="260" />
      <line x1="364.4" y1="30" x2="364.4" y2="260" /><line x1="423.3" y1="30" x2="423.3" y2="260" />
      <line x1="482.2" y1="30" x2="482.2" y2="260" /><line x1="541.1" y1="30" x2="541.1" y2="260" />
      <line x1="70" y1="221.7" x2="600" y2="221.7" /><line x1="70" y1="183.3" x2="600" y2="183.3" />
      <line x1="70" y1="145.0" x2="600" y2="145.0" /><line x1="70" y1="106.7" x2="600" y2="106.7" />
      <line x1="70" y1="68.3" x2="600" y2="68.3" />
    </g>

    <!-- Trục tọa độ -->
    <line x1="70" y1="260" x2="608" y2="260" stroke="#64748b" stroke-width="1.6" marker-end="url(#poly-axis)" />
    <line x1="70" y1="260" x2="70" y2="22" stroke="#64748b" stroke-width="1.6" marker-end="url(#poly-axis)" />

    <!-- Nhãn trục X & Y -->
    <g font-size="10.5" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">
      <text x="128.9" y="276" text-anchor="middle">20</text>
      <text x="187.8" y="276" text-anchor="middle">30</text>
      <text x="246.7" y="276" text-anchor="middle">40</text>
      <text x="305.6" y="276" text-anchor="middle">50</text>
      <text x="364.4" y="276" text-anchor="middle">60</text>
      <text x="423.3" y="276" text-anchor="middle">70</text>
      <text x="482.2" y="276" text-anchor="middle">80</text>
      <text x="541.1" y="276" text-anchor="middle">90</text>
      <text x="62" y="264" text-anchor="end">80</text>
      <text x="62" y="225.7" text-anchor="end">90</text>
      <text x="62" y="187.3" text-anchor="end">100</text>
      <text x="62" y="149.0" text-anchor="end">110</text>
      <text x="62" y="110.7" text-anchor="end">120</text>
      <text x="62" y="72.3" text-anchor="end">130</text>
      <text x="62" y="34.0" text-anchor="end">140</text>
    </g>
    <text x="335" y="297" text-anchor="middle" font-size="11.5" font-weight="600" class="fill-slate-700 dark:fill-slate-200">X: Nhiệt độ trung bình hàng ngày</text>
    <text x="22" y="145" text-anchor="middle" transform="rotate(-90 22 145)" font-size="11.5" font-weight="600" class="fill-slate-700 dark:fill-slate-200">Y: Tiền điện hàng tháng</text>

    <!-- Đường Parabol bậc 2 khớp chính xác: Y = 177.80 - 3.1683*X + 0.02917*X^2 -->
    <path d="M 105.3,50.8 L 117.1,67.5 L 128.9,83.3 L 140.7,98.2 L 152.4,112.2 L 164.2,125.3 L 176.0,137.5 L 187.8,148.8 L 199.6,159.3 L 211.3,168.8 L 223.1,177.4 L 234.9,185.2 L 246.7,192.0 L 258.4,198.0 L 270.2,203.0 L 282.0,207.2 L 293.8,210.5 L 305.6,212.9 L 317.3,214.3 L 329.1,214.9 L 340.9,214.6 L 352.7,213.4 L 364.4,211.3 L 376.2,208.3 L 388.0,204.4 L 399.8,199.7 L 411.6,194.0 L 423.3,187.4 L 435.1,180.0 L 446.9,171.6 L 458.7,162.4 L 470.4,152.2 L 482.2,141.2 L 494.0,129.2 L 505.8,116.4 L 517.6,102.7 L 529.3,88.1 L 541.1,72.6 L 552.9,56.1 L 564.7,38.8"
          fill="none" stroke="#10b981" stroke-width="2.6" stroke-linecap="round" />

    <!-- Đánh dấu điểm cực tiểu Parabol -->
    <line x1="331.0" y1="214.9" x2="331.0" y2="260" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3 3" />
    <circle cx="331.0" cy="214.9" r="3.5" fill="#f59e0b" />
    <text x="331.0" y="246" text-anchor="middle" font-size="9.5" font-weight="600" fill="#d97706">Đáy chữ U (c &gt; 0)</text>

    <!-- 6 điểm dữ liệu thực tế -->
    <g fill="#4f46e5" stroke="#ffffff" stroke-width="1.8">
      <circle cx="128.9" cy="87.5" r="5.5" />
      <circle cx="187.8" cy="145.0" r="5.5" />
      <circle cx="305.6" cy="202.5" r="5.5" />
      <circle cx="364.4" cy="221.7" r="5.5" />
      <circle cx="482.2" cy="145.0" r="5.5" />
      <circle cx="541.1" cy="68.3" r="5.5" />
    </g>

    <!-- Nhãn tọa độ từng điểm -->
    <g font-size="10" font-family="monospace" font-weight="600" class="fill-slate-700 dark:fill-slate-200">
      <text x="140" y="84">(20, 125)</text>
      <text x="198" y="142">(30, 110)</text>
      <text x="298" y="191" text-anchor="end">(50, 95)</text>
      <text x="373" y="233">(60, 90)</text>
      <text x="472" y="141" text-anchor="end">(80, 110)</text>
      <text x="530" y="65" text-anchor="end">(90, 130)</text>
    </g>

    <!-- Chú thích góc trên -->
    <rect x="215" y="34" width="248" height="44" rx="6" class="fill-slate-50 dark:fill-slate-900" stroke="#cbd5e1" stroke-width="1" />
    <circle cx="230" cy="48" r="4.5" fill="#4f46e5" />
    <text x="242" y="52" font-size="10.5" class="fill-slate-700 dark:fill-slate-200">Dữ liệu quan sát (6 mẫu)</text>
    <line x1="224" y1="67" x2="240" y2="67" stroke="#10b981" stroke-width="2.6" />
    <text x="246" y="70" font-size="10.5" class="fill-slate-700 dark:fill-slate-200">Hồi quy đa thức bậc 2 (c &gt; 0)</text>
  </svg>
</figure>`;

  const SVG_ALEXNET = String.raw`
<figure class="my-4 p-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-surface-950 overflow-x-auto">
  <svg viewBox="0 0 760 415" role="img" aria-label="Sơ đồ khối kiến trúc mạng CNN AlexNet 2 hàng từ Input 227x227x3 đến Softmax 1000" class="w-full min-w-[540px] mx-auto h-auto block">
    <defs>
      <marker id="alex-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#64748b" />
      </marker>
    </defs>

    <!-- Tiêu đề sơ đồ -->
    <text x="380" y="20" text-anchor="middle" font-size="13" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Kiến trúc CNN AlexNet: Khối Tensor đầu ra &amp; Thông số Bộ lọc qua các tầng</text>

    <!-- HÀNG 1: Input -> Conv1 -> Pool1 -> Conv2 -> Pool2 -->
    ${box3d(44, 155, 42, 95, 10, '#dbeafe', '#eff6ff', '#bfdbfe', '#2563eb')}
    <text x="65" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">Input</text>
    <text x="65" y="185" text-anchor="middle" font-size="9.5" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">227×227×3</text>

    <line x1="96" y1="115" x2="191" y2="115" stroke="#64748b" stroke-width="1.6" marker-end="url(#alex-arrow)" />
    <text x="144" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">Conv1</text>
    <text x="144" y="111" text-anchor="middle" font-size="8.8" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">11×11, s=4</text>
    <text x="144" y="128" text-anchor="middle" font-size="8.8" font-family="monospace" class="fill-slate-500 dark:fill-slate-400">96 filters</text>

    ${box3d(196, 155, 48, 72, 22, '#d1fae5', '#ecfdf5', '#a7f3d0', '#059669')}
    <text x="222" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">Conv1</text>
    <text x="222" y="185" text-anchor="middle" font-size="9.5" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">55×55×96</text>

    <line x1="262" y1="115" x2="345" y2="115" stroke="#64748b" stroke-width="1.6" marker-end="url(#alex-arrow)" />
    <text x="303" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706">Max-Pool 1</text>
    <text x="303" y="111" text-anchor="middle" font-size="8.8" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">3×3, s=2</text>

    ${box3d(350, 155, 40, 58, 22, '#fef3c7', '#fffbeb', '#fde68a', '#d97706')}
    <text x="372" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Pool1</text>
    <text x="372" y="185" text-anchor="middle" font-size="9.5" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">27×27×96</text>

    <line x1="408" y1="115" x2="493" y2="115" stroke="#64748b" stroke-width="1.6" marker-end="url(#alex-arrow)" />
    <text x="450" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">Conv2</text>
    <text x="450" y="111" text-anchor="middle" font-size="8.8" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">5×5, same</text>
    <text x="450" y="128" text-anchor="middle" font-size="8.8" font-family="monospace" class="fill-slate-500 dark:fill-slate-400">256 filters</text>

    ${box3d(498, 155, 44, 58, 30, '#d1fae5', '#ecfdf5', '#a7f3d0', '#059669')}
    <text x="524" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">Conv2</text>
    <text x="524" y="185" text-anchor="middle" font-size="9.5" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">27×27×256</text>

    <line x1="564" y1="115" x2="652" y2="115" stroke="#64748b" stroke-width="1.6" marker-end="url(#alex-arrow)" />
    <text x="608" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706">Max-Pool 2</text>
    <text x="608" y="111" text-anchor="middle" font-size="8.8" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">3×3, s=2</text>

    ${box3d(657, 155, 36, 46, 30, '#fef3c7', '#fffbeb', '#fde68a', '#d97706')}
    <text x="680" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Pool2</text>
    <text x="680" y="185" text-anchor="middle" font-size="9.5" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">13×13×256</text>

    <!-- Mũi tên chuyển tiếp từ Hàng 1 (Pool2) xuống Hàng 2 (Conv3) -->
    <path d="M 680 192 L 680 218 L 68 218 L 68 258" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#alex-arrow)" />
    <rect x="275" y="207" width="215" height="20" rx="5" class="fill-slate-100 dark:fill-slate-800" stroke="#cbd5e1" stroke-width="1" />
    <text x="382" y="221" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">Conv3: 3×3, same (P=1), 384 filters</text>

    <!-- HÀNG 2: Conv3 -> Conv4 -> Conv5 -> Pool3 -> Flatten -> FC1 -> FC2 -> Softmax -->
    ${box3d(47, 330, 36, 46, 32, '#d1fae5', '#ecfdf5', '#a7f3d0', '#059669')}
    <text x="68" y="347" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">Conv3</text>
    <text x="68" y="360" text-anchor="middle" font-size="9.2" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">13×13×384</text>

    <line x1="106" y1="302" x2="162" y2="302" stroke="#64748b" stroke-width="1.6" marker-end="url(#alex-arrow)" />
    <text x="134" y="286" text-anchor="middle" font-size="9" font-weight="700" fill="#059669">Conv4</text>
    <text x="134" y="297" text-anchor="middle" font-size="8.2" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">3×3, same</text>
    <text x="134" y="314" text-anchor="middle" font-size="8.2" font-family="monospace" class="fill-slate-500 dark:fill-slate-400">384</text>

    ${box3d(167, 330, 36, 46, 32, '#d1fae5', '#ecfdf5', '#a7f3d0', '#059669')}
    <text x="188" y="347" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">Conv4</text>
    <text x="188" y="360" text-anchor="middle" font-size="9.2" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">13×13×384</text>

    <line x1="226" y1="302" x2="282" y2="302" stroke="#64748b" stroke-width="1.6" marker-end="url(#alex-arrow)" />
    <text x="254" y="286" text-anchor="middle" font-size="9" font-weight="700" fill="#059669">Conv5</text>
    <text x="254" y="297" text-anchor="middle" font-size="8.2" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">3×3, same</text>
    <text x="254" y="314" text-anchor="middle" font-size="8.2" font-family="monospace" class="fill-slate-500 dark:fill-slate-400">256</text>

    ${box3d(287, 330, 36, 46, 26, '#d1fae5', '#ecfdf5', '#a7f3d0', '#059669')}
    <text x="307" y="347" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">Conv5</text>
    <text x="307" y="360" text-anchor="middle" font-size="9.2" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">13×13×256</text>

    <line x1="342" y1="302" x2="400" y2="302" stroke="#64748b" stroke-width="1.6" marker-end="url(#alex-arrow)" />
    <text x="371" y="288" text-anchor="middle" font-size="9" font-weight="700" fill="#d97706">Pool 3</text>
    <text x="371" y="298" text-anchor="middle" font-size="8.2" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">3×3, s=2</text>

    ${box3d(405, 330, 30, 36, 26, '#fef3c7', '#fffbeb', '#fde68a', '#d97706')}
    <text x="422" y="347" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Pool3</text>
    <text x="422" y="360" text-anchor="middle" font-size="9.2" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">6×6×256</text>

    <line x1="454" y1="302" x2="498" y2="302" stroke="#64748b" stroke-width="1.6" marker-end="url(#alex-arrow)" />
    <text x="476" y="293" text-anchor="middle" font-size="8.2" font-weight="600" class="fill-slate-500 dark:fill-slate-400">Duỗi</text>

    <!-- Flatten & Dense Layers -->
    <rect x="503" y="266" width="18" height="72" rx="4" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5" />
    <text x="512" y="352" text-anchor="middle" font-size="10" font-weight="700" fill="#4338ca">Flatten</text>
    <text x="512" y="364" text-anchor="middle" font-size="9.2" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">9216</text>

    <line x1="523" y1="302" x2="568" y2="302" stroke="#64748b" stroke-width="1.6" marker-end="url(#alex-arrow)" />

    <rect x="573" y="271" width="18" height="62" rx="4" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.5" />
    <text x="582" y="352" text-anchor="middle" font-size="10" font-weight="700" fill="#3730a3">FC1</text>
    <text x="582" y="364" text-anchor="middle" font-size="9.2" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">4096</text>

    <line x1="593" y1="302" x2="636" y2="302" stroke="#64748b" stroke-width="1.6" marker-end="url(#alex-arrow)" />

    <rect x="641" y="271" width="18" height="62" rx="4" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.5" />
    <text x="650" y="352" text-anchor="middle" font-size="10" font-weight="700" fill="#3730a3">FC2</text>
    <text x="650" y="364" text-anchor="middle" font-size="9.2" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">4096</text>

    <line x1="661" y1="302" x2="704" y2="302" stroke="#64748b" stroke-width="1.6" marker-end="url(#alex-arrow)" />

    <rect x="709" y="278" width="18" height="48" rx="4" fill="#fae8ff" stroke="#a21caf" stroke-width="1.5" />
    <text x="718" y="352" text-anchor="middle" font-size="10" font-weight="700" fill="#86198f">Softmax</text>
    <text x="718" y="364" text-anchor="middle" font-size="9.2" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">1000</text>

    <!-- Chú giải màu sắc chân sơ đồ -->
    <g font-size="10" class="fill-slate-600 dark:fill-slate-300">
      <rect x="145" y="388" width="12" height="12" rx="2" fill="#dbeafe" stroke="#2563eb" />
      <text x="163" y="398">Ảnh đầu vào</text>
      <rect x="255" y="388" width="12" height="12" rx="2" fill="#d1fae5" stroke="#059669" />
      <text x="273" y="398">Tầng Tích chập (Conv2D)</text>
      <rect x="425" y="388" width="12" height="12" rx="2" fill="#fef3c7" stroke="#d97706" />
      <text x="443" y="398">Tầng Gộp (Max-Pool)</text>
      <rect x="570" y="388" width="12" height="12" rx="2" fill="#c7d2fe" stroke="#4338ca" />
      <text x="588" y="398">Flatten / FC / Softmax</text>
    </g>
  </svg>
</figure>`;

  const EXAM_EXERCISES = [
    {
      badge: 'Đề thi mẫu • Dạng 1 (NN/MLP)',
      title: 'Dạng thi 1: Mạng Neural Network – Lan truyền thuận cho cổng XOR',
      problemHtml: String.raw`
        <p>
          Để thực hiện cổng XOR, người ta sử dụng một mạng neural network đã được huấn luyện đơn giản có $01$ lớp ẩn (hidden layer) với hàm kích hoạt là sigmoid như sau:
        </p>
        <ul>
          <li>Ma trận trọng số từ lớp nhập sang lớp ẩn:
            $$\mathbf{W}(2) = \begin{bmatrix} 4.792 & 4.792 \\ 4.486 & 4.486 \end{bmatrix}$$
          </li>
          <li>Vector bias lớp ẩn:
            $$\mathbf{b}(2) = \begin{bmatrix} 4.590 \\ -4.486 \end{bmatrix}$$
          </li>
          <li>Ma trận trọng số từ lớp ẩn sang lớp xuất:
            $$\mathbf{W}(3) = \begin{bmatrix} -9.180 & 9.429 \\ 9.178 & -9.427 \end{bmatrix}$$
          </li>
          <li>Vector bias lớp xuất:
            $$\mathbf{b}(3) = \begin{bmatrix} 4.420 \\ -4.419 \end{bmatrix}$$
          </li>
        </ul>
        ` + SVG_XOR + String.raw`
        <p><strong>Câu hỏi:</strong> Xác định giá trị ngõ ra khi $x_1 = 1$ và $x_2 = 1$ (lưu ý chọn hàm kích hoạt phù hợp cho ngõ ra).</p>
      `,
      solutionHtml: String.raw`
        <p><strong>Quy ước tính toán (chuẩn vector cột của môn học):</strong> Với mỗi tầng $l \in \{2, 3\}$, tổng có trọng số là $\mathbf{z}^{(l)} = \mathbf{W}(l)\mathbf{a}^{(l-1)} + \mathbf{b}(l)$ (trong đó hàng thứ $i$ của $\mathbf{W}(l)$ chứa các trọng số đi vào nơ-ron thứ $i$ của tầng $l$) và đầu ra kích hoạt là $\mathbf{a}^{(l)} = f^{(l)}\big(\mathbf{z}^{(l)}\big)$.</p>
        <p><strong>Bước 1 — Lan truyền thuận qua lớp ẩn ($l = 2$, hàm kích hoạt Sigmoid):</strong></p>
        <p>Với vector đầu vào $\mathbf{x} = \mathbf{a}^{(1)} = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$:</p>
        $$\mathbf{z}^{(2)} = \mathbf{W}(2)\mathbf{x} + \mathbf{b}(2) = \begin{bmatrix} 4.792 & 4.792 \\ 4.486 & 4.486 \end{bmatrix}\begin{bmatrix} 1 \\ 1 \end{bmatrix} + \begin{bmatrix} 4.590 \\ -4.486 \end{bmatrix} = \begin{bmatrix} 4.792 + 4.792 + 4.590 \\ 4.486 + 4.486 - 4.486 \end{bmatrix} = \begin{bmatrix} 14.174 \\ 4.486 \end{bmatrix}$$
        <p>Áp dụng hàm kích hoạt Sigmoid $\sigma(z) = \frac{1}{1 + e^{-z}}$ theo từng phần tử:</p>
        $$\mathbf{a}^{(2)} = \sigma\big(\mathbf{z}^{(2)}\big) = \begin{bmatrix} \frac{1}{1 + e^{-14.174}} \\ \frac{1}{1 + e^{-4.486}} \end{bmatrix} \approx \begin{bmatrix} 0.9999993 \\ 0.988860 \end{bmatrix} \approx \begin{bmatrix} 1.0000 \\ 0.9889 \end{bmatrix}$$
        <p><strong>Bước 2 — Tổng có trọng số tại lớp xuất ($l = 3$):</strong></p>
        $$\mathbf{z}^{(3)} = \mathbf{W}(3)\mathbf{a}^{(2)} + \mathbf{b}(3) = \begin{bmatrix} -9.180 & 9.429 \\ 9.178 & -9.427 \end{bmatrix}\begin{bmatrix} 1.0000 \\ 0.98886 \end{bmatrix} + \begin{bmatrix} 4.420 \\ -4.419 \end{bmatrix}$$
        <ul>
          <li>$z_1^{(3)} = -9.180(1.0000) + 9.429(0.98886) + 4.420 = -9.180 + 9.3240 + 4.420 \approx \mathbf{+4.5640}$</li>
          <li>$z_2^{(3)} = 9.178(1.0000) - 9.427(0.98886) - 4.419 = 9.178 - 9.3220 - 4.419 \approx \mathbf{-4.5630}$</li>
        </ul>
        <p><strong>Bước 3 — Chọn hàm kích hoạt ngõ ra &amp; Kết luận:</strong></p>
        <p>Vì mạng có <strong>$2$ nút ngõ ra</strong> mã hóa dạng <em>One-hot</em> cho bài toán phân loại $2$ lớp của cổng XOR ($y_1$ đại diện cho Lớp $0$ tức $\text{XOR}=0$, $y_2$ đại diện cho Lớp $1$ tức $\text{XOR}=1$), ta có hai cách kích hoạt chuẩn:</p>
        <ul>
          <li><strong>Cách 1 — Dùng Softmax (chuẩn xác suất đa lớp, $\sum y_k = 1$):</strong>
            $$\mathbf{y} = \text{Softmax}\begin{bmatrix} 4.5640 \\ -4.5630 \end{bmatrix} = \frac{1}{e^{4.5640} + e^{-4.5630}}\begin{bmatrix} e^{4.5640} \\ e^{-4.5630} \end{bmatrix} \approx \begin{bmatrix} \mathbf{0.9999} \\ \mathbf{0.0001} \end{bmatrix} \approx \begin{bmatrix} 1 \\ 0 \end{bmatrix}$$
          </li>
          <li><strong>Cách 2 — Dùng Sigmoid độc lập từng ngõ ra (theo đúng bộ tham số kinh điển của Gonzalez &amp; Woods):</strong>
            $$\mathbf{y} = \sigma\big(\mathbf{z}^{(3)}\big) = \begin{bmatrix} \sigma(+4.5640) \\ \sigma(-4.5630) \end{bmatrix} \approx \begin{bmatrix} \mathbf{0.9897} \\ \mathbf{0.0103} \end{bmatrix} \approx \begin{bmatrix} 1 \\ 0 \end{bmatrix}$$
          </li>
        </ul>
        <p><strong>Kết luận:</strong> Ngõ ra $y_1 \approx 1 \gg y_2 \approx 0 \implies$ mạng phân loại mẫu $(1, 1)$ thuộc <strong>Lớp $0$</strong>, hoàn toàn trùng khớp với bảng chân trị cổng XOR: $1 \oplus 1 = \mathbf{0}$. <em>(Ghi chú: Bộ trọng số này tương ứng với biểu diễn lưỡng cực $x_i \in \{-1, +1\}$ trong giáo trình, nơi $(-1, -1)$ và $(+1, +1)$ cho Lớp $0$, còn $(-1, +1)$ và $(+1, -1)$ cho Lớp $1$.)</em></p>
      `,
      verifyCode: String.raw`import numpy as np

W2 = np.array([[4.792, 4.792],
               [4.486, 4.486]])
b2 = np.array([4.590, -4.486])

W3 = np.array([[-9.180, 9.429],
               [ 9.178, -9.427]])
b3 = np.array([4.420, -4.419])

def sigmoid(z):
    return 1.0 / (1.0 + np.exp(-z))

def softmax(z):
    e = np.exp(z - np.max(z))
    return e / np.sum(e)

# Kiểm chứng tại x = [1, 1]^T
x = np.array([1.0, 1.0])
z2 = W2 @ x + b2
a2 = sigmoid(z2)
z3 = W3 @ a2 + b3
y_sig = sigmoid(z3)
y_sm = softmax(z3)

print("=== LAN TRUYỀN THUẬN MẠNG XOR TẠI x = [1, 1]^T ===")
print("z^(2) =", np.round(z2, 4))
print("a^(2) =", np.round(a2, 6))
print("z^(3) =", np.round(z3, 4))
print("Ngõ ra Sigmoid :", np.round(y_sig, 4), "-> Dự đoán Lớp", int(np.argmax(y_sig)))
print("Ngõ ra Softmax :", np.round(y_sm, 4),  "-> Dự đoán Lớp", int(np.argmax(y_sm)))

print("\n=== BẢNG CHÂN TRỊ LƯỠNG CỰC {-1, +1} CỦA BỘ TRỌNG SỐ NÀY ===")
for x_vec in [(-1, -1), (-1, 1), (1, -1), (1, 1)]:
    xv = np.array(x_vec, dtype=float)
    z_out = W3 @ sigmoid(W2 @ xv + b2) + b3
    p = softmax(z_out)
    print(f"x = {str(x_vec):8s} -> Softmax = {np.round(p, 4)} => Lớp {np.argmax(p)} (XOR = {int(x_vec[0] != x_vec[1])})")`
    },
    {
      badge: 'Đề thi mẫu • Dạng 2 (Logistic & Reg.)',
      title: 'Dạng thi 2: Hồi quy Logistic & Chính quy hóa (Regularization)',
      problemHtml: String.raw`
        <p>
          Cho bài toán phân loại $2$ lớp cho tập dữ liệu trên mặt phẳng tọa độ $(x_1, x_2)$ như hình dưới đây (trong đó dấu <code>+</code> tương ứng với lớp $y = 1$ ở góc dưới trái, dấu <code>o</code> tương ứng với lớp $y = 0$ ở góc trên phải, ranh giới phân tách hơi cong/lồng nhẹ vào nhau):
        </p>
        ` + SVG_LOGISTIC_PROBLEM + String.raw`
        <p>
          Chúng ta giải bài toán phân loại $2$ lớp này bằng mô hình hồi quy logistic:
          $$P(y = 1 \mid \vec{x}, \vec{w}) = g(w_0 + w_1 x_1 + w_2 x_2) = \frac{1}{1 + \exp(-w_0 - w_1 x_1 - w_2 x_2)}$$
          Xét mô hình hồi quy logistic có chính quy hóa (Regularization) ở đó ta <strong>tối đa hóa</strong> biểu thức sau:
          $$\sum_{i=1}^{n} \log \Big( P(y_i \mid x_i, w_0, w_1, w_2) \Big) - C w_j^2$$
        </p>
        <p>
          <strong>Câu hỏi:</strong> Trong đó $C$ là hằng số chính quy hóa được chọn rất lớn ($C \to \infty$), $j \in \{0, 1, 2\}$, nghĩa là chỉ một trong những thông số $w_j$ được chính quy hóa trong mỗi trường hợp. <strong>Lỗi huấn luyện (Training Error)</strong> thay đổi như thế nào khi áp dụng chính quy hóa cho từng $w_j$ ($j \in \{0, 1, 2\}$) — tăng, giảm hay giữ nguyên? Giải thích.
        </p>
      `,
      solutionHtml: String.raw`
        <p><strong>Nguyên lý chung:</strong> Mục tiêu cần cực đại hóa là $J(w) = \ell(w) - C w_j^2$. Vì $C$ được chọn <strong>rất lớn</strong> ($C \to \infty$), để tổng không bị kéo xuống $-\infty$, thuật toán tối ưu buộc phải ép hệ số bị phạt <strong>$w_j \to 0$</strong> (làm giảm bậc tự do của siêu phẳng biên quyết định $w_0 + w_1 x_1 + w_2 x_2 = 0$). Do biên không chính quy hóa ($C = 0$) đã tối ưu cực tiểu hóa sai số trên tập huấn luyện, mọi ràng buộc thêm lên $w_j$ đều khiến <strong>Training Error không thể giảm</strong> mà chỉ có thể <strong>tăng hoặc giữ nguyên</strong>.</p>
        ` + SVG_LOGISTIC_SOLUTION + String.raw`
        <ul>
          <li><strong>Trường hợp 1 ($j = 0$, phạt $w_0 \implies w_0 \to 0$):</strong>
            Phương trình biên quyết định trở thành $w_1 x_1 + w_2 x_2 = 0$ — tức là đường thẳng <strong>bị ép phải đi qua gốc tọa độ $(0, 0)$</strong>.
            <ul>
              <li><em>Kết luận:</em> Với phân bố dữ liệu hai cụm ở góc phần tư thứ I như hình (đường biên tối ưu không đi qua gốc tọa độ), ép đường biên quay về $(0,0)$ làm mô hình mất khả năng dịch chuyển tịnh tiến và phân loại sai rất nhiều điểm $\implies$ <strong>Training Error TĂNG</strong>. <em>(Ngoại lệ: Chỉ giữ nguyên nếu dữ liệu đối xứng sao cho đường biên tối ưu vốn dĩ đi qua $(0,0)$.)</em></li>
            </ul>
          </li>
          <li><strong>Trường hợp 2 ($j = 1$, phạt $w_1 \implies w_1 \to 0$):</strong>
            Đặc trưng $x_1$ bị triệt tiêu khỏi mô hình; biên quyết định rút gọn thành $w_0 + w_2 x_2 = 0 \iff x_2 = -\frac{w_0}{w_2}$, là một <strong>đường thẳng nằm ngang</strong> (chỉ dựa vào $x_2$).
            <ul>
              <li><em>Kết luận:</em> Hai cụm dữ liệu phân bố chéo theo cả hai trục $x_1$ và $x_2$; chỉ dùng một đường nằm ngang không tách được hai lớp $\implies$ <strong>Training Error TĂNG</strong>.</li>
            </ul>
          </li>
          <li><strong>Trường hợp 3 ($j = 2$, phạt $w_2 \implies w_2 \to 0$):</strong>
            Đặc trưng $x_2$ bị triệt tiêu khỏi mô hình; biên quyết định trở thành $w_0 + w_1 x_1 = 0 \iff x_1 = -\frac{w_0}{w_1}$, là một <strong>đường thẳng đứng</strong> (chỉ dựa vào $x_1$).
            <ul>
              <li><em>Kết luận:</em> Tương tự trường hợp $j=1$, việc bỏ mất thông tin trục $x_2$ làm giảm năng lực biểu diễn của đường biên chéo $\implies$ <strong>Training Error TĂNG</strong>.</li>
            </ul>
          </li>
        </ul>
      `,
      verifyCode: String.raw`import numpy as np
import matplotlib.pyplot as plt

# Dữ liệu 30 điểm khớp với hình minh họa: cụm '+' (y=1) góc dưới trái, cụm 'o' (y=0) góc trên phải
plus_pts = np.array([
    [0.2, 0.5], [0.6, 1.4], [0.9, 2.2], [1.1, 0.8], [1.4, 1.6],
    [1.5, 2.7], [1.8, 1.1], [2.1, 2.3], [2.4, 0.7], [2.6, 1.5],
    [2.9, 0.9], [0.4, 2.9], [1.2, 3.2], [2.8, 2.0], [1.9, 0.3]
])
circ_pts = np.array([
    [2.5, 3.8], [2.9, 2.7], [3.1, 4.3], [3.4, 3.1], [3.6, 4.7],
    [3.9, 2.1], [4.1, 3.6], [4.3, 4.4], [4.5, 2.8], [4.8, 3.9],
    [5.0, 4.6], [2.2, 4.5], [3.5, 1.4], [4.4, 1.8], [2.6, 2.1]
])

X_raw = np.vstack([plus_pts, circ_pts])
X = np.c_[np.ones(len(X_raw)), X_raw]
y = np.array([1]*len(plus_pts) + [0]*len(circ_pts), dtype=float)

# Tối đa hóa sum log P(y|x,w) - C * w_j^2 bằng phương pháp Newton-Raphson
def fit_logistic_reg(pen_j=None, C=1e4):
    w = np.zeros(3)
    for _ in range(30):
        z = np.clip(X @ w, -25, 25)
        p = 1.0 / (1.0 + np.exp(-z))
        r = p * (1.0 - p) + 1e-9
        grad = X.T @ (y - p)
        H = -(X.T * r) @ X
        if pen_j is not None:
            grad[pen_j] -= 2.0 * C * w[pen_j]
            H[pen_j, pen_j] -= 2.0 * C
        else:
            H -= 1e-6 * np.eye(3)
        w = w - np.linalg.solve(H, grad)
    err = np.mean(((X @ w) >= 0) != (y == 1)) * 100
    return w, err

cases = [
    ('Không phạt (C = 0)', None, 0.0, '#4f46e5'),
    ('j = 0 (C = 10^4 ⇒ w0 ≈ 0)', 0, 1e4, '#dc2626'),
    ('j = 1 (C = 10^4 ⇒ w1 ≈ 0)', 1, 1e4, '#f59e0b'),
    ('j = 2 (C = 10^4 ⇒ w2 ≈ 0)', 2, 1e4, '#0ea5e9'),
]

print("=== KIỂM CHỨNG TRAINING ERROR KHI PHẠT TỪNG TRỌNG SỐ w_j ===")
fig, axes = plt.subplots(1, 4, figsize=(12.6, 3.3), sharex=True, sharey=True)
x1_grid = np.linspace(-1.0, 5.5, 200)

for ax, (title, pj, C_val, color) in zip(axes, cases):
    w, err = fit_logistic_reg(pj, C_val)
    print(f"{title:28s} | w = {np.round(w, 3)} | Training Error = {err:.1f}%")
    ax.scatter(plus_pts[:, 0], plus_pts[:, 1], marker='+', s=65, c='#10b981', linewidths=2, label='y=1 (+)')
    ax.scatter(circ_pts[:, 0], circ_pts[:, 1], marker='o', s=42, facecolors='none', edgecolors='#ef4444', linewidths=1.7, label='y=0 (o)')
    ax.axhline(0, color='#94a3b8', linewidth=0.8)
    ax.axvline(0, color='#94a3b8', linewidth=0.8)
    if abs(w[2]) > 1e-2:
        ax.plot(x1_grid, -(w[0] + w[1]*x1_grid)/w[2], color=color, linewidth=2.2)
    else:
        ax.axvline(-w[0]/w[1], color=color, linewidth=2.2)
    ax.set_xlim(-1.0, 5.5); ax.set_ylim(-1.0, 5.5)
    ax.set_title(f"{title}\nTrain Err = {err:.1f}%", fontsize=8.5, fontweight='bold')
    ax.grid(alpha=0.25)

plt.tight_layout()
plt.show()`
    },
    {
      badge: 'Đề thi mẫu • Dạng 3 (Polynomial Reg.)',
      title: 'Dạng thi 3: Hồi quy Tuyến tính / Đa thức (Nhiệt độ & Tiền điện)',
      problemHtml: String.raw`
        <p>Cho tập dữ liệu thể hiện mối quan hệ giữa $X$: nhiệt độ trung bình hàng ngày và $Y$: tiền điện phải trả hàng tháng:</p>
        <div class="overflow-x-auto my-2">
          <table>
            <thead><tr><th>$X$ (Nhiệt độ)</th><th>$20$</th><th>$30$</th><th>$50$</th><th>$60$</th><th>$80$</th><th>$90$</th></tr></thead>
            <tbody><tr><td><strong>$Y$ (Tiền điện)</strong></td><td>$125$</td><td>$110$</td><td>$95$</td><td>$90$</td><td>$110$</td><td>$130$</td></tr>
          </table>
        </div>
        ` + SVG_POLY + String.raw`
        <p><strong>Câu hỏi:</strong> Mô hình hồi quy nào sau đây là phù hợp với tập dữ liệu trên? Giải thích và tìm các hệ số $a, b, c$.</p>
        <ul class="!list-none !pl-2 space-y-1">
          <li><strong>A.</strong> $Y = a + bX$ với $b &lt; 0$</li>
          <li><strong>B.</strong> $Y = a + bX$ với $b &gt; 0$</li>
          <li><strong>C.</strong> $Y = a + bX + cX^2$ với $c &lt; 0$</li>
          <li><strong>D.</strong> $Y = a + bX + cX^2$ với $c &gt; 0$</li>
        </ul>
      `,
      solutionHtml: String.raw`
        <p><strong>1. Đáp án đúng: D ($Y = a + bX + cX^2$ với $c &gt; 0$).</strong></p>
        <p><strong>Giải thích:</strong> Quan sát bảng dữ liệu và đồ thị, khi $X$ tăng từ $20 \to 60$, giá trị $Y$ <em>giảm</em> liên tục từ $125 \to 90$; nhưng khi $X$ tiếp tục tăng từ $60 \to 90$, $Y$ lại <em>tăng ngược trở lại</em> từ $90 \to 130$. Do đó một đường thẳng bậc nhất ($A$ hoặc $B$) không thể mô tả xu hướng đảo chiều này. Dữ liệu có dạng đường cong <strong>Parabol hình chữ U (bề lõm quay lên trên)</strong> đạt cực tiểu quanh $X \approx 54\text{–}60$, nên hệ số bậc hai phải dương ($c &gt; 0$). <em>(Ý nghĩa thực tế: trời quá lạnh tốn điện bật máy sưởi, trời quá nóng tốn điện bật điều hòa, còn nhiệt độ ôn hòa quanh $55^\circ\text{F}$ tiêu thụ điện ít nhất.)</em></p>
        <p><strong>2. Tìm cụ thể bộ hệ số $a, b, c$ bằng Normal Equation:</strong></p>
        <p>Mở rộng đặc trưng đa thức bậc $2$: $\mathbf{x}_i = [1,\; X_i,\; X_i^2]^T$ và vector tham số $\mathbf{w} = [a,\; b,\; c]^T$. Ma trận thiết kế $\mathbf{X} \in \mathbb{R}^{6 \times 3}$ và vector $\mathbf{Y} \in \mathbb{R}^6$ là:</p>
        $$\mathbf{X} = \begin{bmatrix} 1 & 20 & 400 \\ 1 & 30 & 900 \\ 1 & 50 & 2500 \\ 1 & 60 & 3600 \\ 1 & 80 & 6400 \\ 1 & 90 & 8100 \end{bmatrix}, \qquad \mathbf{Y} = \begin{bmatrix} 125 \\ 110 \\ 95 \\ 90 \\ 110 \\ 130 \end{bmatrix}$$
        <p>Tính $\mathbf{X}^T \mathbf{X}$ và $\mathbf{X}^T \mathbf{Y}$:</p>
        $$\mathbf{X}^T \mathbf{X} = \begin{bmatrix} 6 & 330 & 21{,}900 \\ 330 & 21{,}900 & 1{,}617{,}000 \\ 21{,}900 & 1{,}617{,}000 & 126{,}750{,}000 \end{bmatrix}, \qquad \mathbf{X}^T \mathbf{Y} = \begin{bmatrix} 660 \\ 36{,}450 \\ 2{,}467{,}500 \end{bmatrix}$$
        <p>Giải phương trình chuẩn $\mathbf{w}^* = (\mathbf{X}^T \mathbf{X})^{-1}\mathbf{X}^T \mathbf{Y}$, ta thu được nghiệm chính xác:</p>
        $$a = \frac{889}{5} = \mathbf{177.80}, \qquad b = -\frac{1901}{600} \approx \mathbf{-3.1683}, \qquad c = \frac{7}{240} \approx \mathbf{+0.0292} &gt; 0$$
        <p>Phương trình hồi quy đa thức khớp được là $\hat{Y} = 177.80 - 3.1683 X + 0.02917 X^2$, cho giá trị dự đoán $\hat{Y} = [126.1,\; 109.0,\; 92.3,\; 92.7,\; 111.0,\; 128.9]^T$, sai số $\text{MSE} \approx \mathbf{3.17}$ và hệ số xác định $R^2 = \mathbf{98.48\%}$ (cực tiểu tại $X^* = -\frac{b}{2c} \approx 54.31$).</p>
      `,
      verifyCode: String.raw`import numpy as np
import matplotlib.pyplot as plt

X_data = np.array([20, 30, 50, 60, 80, 90], dtype=float)
Y_data = np.array([125, 110, 95, 90, 110, 130], dtype=float)

# 1. Thiết lập ma trận thiết kế bậc 2: [1, X, X^2] và giải Normal Equation
X_poly = np.column_stack([np.ones_like(X_data), X_data, X_data**2])
w_poly = np.linalg.inv(X_poly.T @ X_poly) @ (X_poly.T @ Y_data)
a, b, c = w_poly

y_pred_poly = X_poly @ w_poly
mse_poly = np.mean((Y_data - y_pred_poly) ** 2)
r2_poly = 1.0 - np.sum((Y_data - y_pred_poly)**2) / np.sum((Y_data - Y_data.mean())**2)

# So sánh với Hồi quy tuyến tính bậc 1
X_lin = np.column_stack([np.ones_like(X_data), X_data])
w_lin = np.linalg.inv(X_lin.T @ X_lin) @ (X_lin.T @ Y_data)
y_pred_lin = X_lin @ w_lin
r2_lin = 1.0 - np.sum((Y_data - y_pred_lin)**2) / np.sum((Y_data - Y_data.mean())**2)

print("=== KẾT QUẢ GIẢI NORMAL EQUATION CHO DỮ LIỆU NHIỆT ĐỘ - TIỀN ĐIỆN ===")
print(f"Mô hình bậc 2: Y = {a:.4f} + ({b:.4f})*X + ({c:.6f})*X^2  (c > 0 -> Đáp án D)")
print(f"Độ khớp bậc 2: MSE = {mse_poly:.4f} | RMSE = {np.sqrt(mse_poly):.4f} | R^2 = {r2_poly*100:.2f}%")
print(f"Độ khớp bậc 1: R^2 = {r2_lin*100:.2f}% (Không mô tả được xu hướng chữ U!)")
print("Dự đoán từng điểm:", np.round(y_pred_poly, 2))

# 2. Vẽ đồ thị kiểm chứng
x_grid = np.linspace(15, 95, 200)
fig, ax = plt.subplots(figsize=(7.6, 4.2))
ax.scatter(X_data, Y_data, color='#4f46e5', s=70, zorder=5, label='Dữ liệu thực tế (6 mẫu)')
ax.plot(x_grid, w_lin[0] + w_lin[1]*x_grid, '--', color='#ef4444', linewidth=1.8, label=f'Bậc 1 (R²={r2_lin*100:.1f}%)')
ax.plot(x_grid, a + b*x_grid + c*x_grid**2, '-', color='#10b981', linewidth=2.4, label=f'Bậc 2: c={c:+.4f} > 0 (R²={r2_poly*100:.1f}%)')
ax.set_title('So sánh Hồi quy Tuyến tính bậc 1 vs. Đa thức bậc 2')
ax.set_xlabel('X: Nhiệt độ trung bình')
ax.set_ylabel('Y: Tiền điện hàng tháng')
ax.legend(fontsize=8.5)
ax.grid(alpha=0.3)
plt.tight_layout()
plt.show()`
    },
    {
      badge: 'Đề thi mẫu • Dạng 4 (CNN AlexNet)',
      title: 'Dạng thi 4: Phân tích kiến trúc Mạng Neural Tích chập (CNN – AlexNet)',
      problemHtml: String.raw`
        <p>
          Cho sơ đồ kiến trúc mạng CNN (<strong>AlexNet</strong>) nhận ảnh màu đầu vào kích thước $227 \times 227 \times 3$ qua các tầng trích xuất đặc trưng và phân loại như hình minh họa bên dưới:
        </p>
        ` + SVG_ALEXNET + String.raw`
        <ul class="text-xs sm:text-sm space-y-0.5">
          <li><strong>Conv1:</strong> Kernel $11 \times 11$, stride $s = 4$, $96$ filters $\to 55 \times 55 \times 96$; <strong>Max-Pool 1:</strong> $3 \times 3$, $s = 2 \to 27 \times 27 \times 96$.</li>
          <li><strong>Conv2:</strong> Kernel $5 \times 5$, padding <code>same</code>, $256$ filters $\to 27 \times 27 \times 256$; <strong>Max-Pool 2:</strong> $3 \times 3$, $s = 2 \to 13 \times 13 \times 256$.</li>
          <li><strong>Conv3, Conv4, Conv5:</strong> Kernel $3 \times 3$, padding <code>same</code>, lần lượt $384, 384, 256$ filters $\to 13 \times 13 \times 256$; <strong>Max-Pool 3:</strong> $3 \times 3$, $s = 2 \to 6 \times 6 \times 256$.</li>
          <li><strong>Flatten &amp; FC:</strong> $9216 \to 4096 \to 4096 \to \text{Softmax } 1000$.</li>
        </ul>
        <p class="mt-2"><strong>Câu hỏi thực hành (5 ý — chuẩn cấu trúc thi + mở rộng):</strong></p>
        <ol class="list-decimal pl-5 space-y-1">
          <li><strong>Kích thước khối đặc trưng (Feature Map):</strong> Kiểm chứng công thức $O = \left\lfloor \frac{W - K + 2P}{S} \right\rfloor + 1$ tại tầng <strong>Conv1</strong>, <strong>Max-Pool 1</strong> (và đối chiếu nhanh <strong>Max-Pool 2</strong>, <strong>Max-Pool 3</strong>).</li>
          <li><strong>Padding <code>same</code>:</strong> Xác định giá trị đệm $P$ bằng công thức $P = \frac{K - 1}{2}$ tại <strong>Conv2</strong> ($K=5$) và <strong>Conv3–Conv5</strong> ($K=3$) khi $S=1$.</li>
          <li><strong>Tầng Duỗi phẳng (Flatten):</strong> Giải thích tại sao lớp <strong>Flatten</strong> đầu tiên có đúng $9{,}216$ nút.</li>
          <li><strong>Tổng số tham số (Weights + Bias):</strong> Tính số lượng tham số cần huấn luyện tại tầng <strong>Conv1</strong>, <strong>Conv2</strong>, nêu rõ số tham số của các tầng <strong>Max-Pool</strong>, và tính số tham số tại <strong>FC1</strong> ($9216 \to 4096$) cùng tầng <strong>Output Softmax / FC3</strong> ($4096 \to 1000$).</li>
          <li><strong>Mở rộng (Receptive Field &amp; FLOPs):</strong> Tính kích thước vùng cảm nhận $RF$ (kèm bước nhảy tích lũy $J$) qua <strong>Conv1</strong>, <strong>Max-Pool 1</strong>, <strong>Conv2</strong> và <strong>Max-Pool 3</strong>; đồng thời tính số phép tính <strong>MACs</strong> và <strong>FLOPs</strong> ($\approx 2\times\text{MACs}$) tại <strong>Conv1</strong>, <strong>Conv2</strong>, <strong>FC1</strong> để so sánh với tỷ trọng tham số.</li>
        </ol>
      `,
      solutionHtml: String.raw`
        <p><strong>1. Tính kích thước khối đặc trưng (Feature Map) qua các tầng:</strong></p>
        <p>Áp dụng công thức chung $O = \left\lfloor \frac{W - K + 2P}{S} \right\rfloor + 1$:</p>
        <ul>
          <li><strong>Tầng Conv1</strong> ($W = 227, K = 11, S = 4, P = 0$):
            $$O = \left\lfloor \frac{227 - 11 + 2(0)}{4} \right\rfloor + 1 = \left\lfloor \frac{216}{4} \right\rfloor + 1 = 54 + 1 = \mathbf{55} \implies 55 \times 55 \times 96$$
          </li>
          <li><strong>Tầng Max-Pool 1</strong> ($W = 55, K = 3, S = 2, P = 0$):
            $$O = \left\lfloor \frac{55 - 3 + 0}{2} \right\rfloor + 1 = \frac{52}{2} + 1 = \mathbf{27} \implies 27 \times 27 \times 96$$
          </li>
          <li><strong>Đối chiếu nhanh:</strong> Max-Pool 2 cho $\lfloor(27-3)/2\rfloor + 1 = 13 \implies 13\times 13\times 256$; Max-Pool 3 cho $\lfloor(13-3)/2\rfloor + 1 = 6 \implies 6\times 6\times 256$.</li>
        </ul>
        <p><strong>2. Xác định giá trị Padding $P$ khi dùng <code>same</code> padding ($S = 1$):</strong></p>
        <p>Để kích thước đầu ra bằng đầu vào ($O = W$) khi $S = 1$, ta giải $\frac{W - K + 2P}{1} + 1 = W \iff P = \frac{K - 1}{2}$:</p>
        <ul>
          <li><strong>Tại Conv2</strong> ($K = 5$, <code>same</code>): $P = \frac{5 - 1}{2} = \mathbf{2}$ (thêm $2$ lớp viền số $0$ mỗi cạnh, giữ nguyên $27 \times 27$).</li>
          <li><strong>Tại Conv3, Conv4, Conv5</strong> ($K = 3$, <code>same</code>): $P = \frac{3 - 1}{2} = \mathbf{1}$ (thêm $1$ lớp viền số $0$ mỗi cạnh, giữ nguyên $13 \times 13$).</li>
        </ul>
        <p><strong>3. Tính số lượng nút ở tầng Duỗi phẳng (Flatten = $9{,}216$):</strong></p>
        <p>Khối đặc trưng ngay sau tầng <strong>Max-Pool 3</strong> có kích thước $6 \times 6 \times 256$. Khi duỗi phẳng thành vector $1$ chiều để nối vào tầng Dense đầu tiên:</p>
        $$N_{\text{Flatten}} = 6 \times 6 \times 256 = 36 \times 256 = \mathbf{9{,}216}\text{ nút}$$
        <p><strong>4. Tính tổng số lượng tham số (Weights + Bias) từng tầng:</strong></p>
        <ul>
          <li><strong>Tầng Tích chập (Conv):</strong> $\text{Params}_{\text{Conv}} = (K \times K \times C_{\text{in}} + 1) \times C_{\text{out}}$ (cộng $+1$ bias cho mỗi filter):
            <ul>
              <li><strong>Conv1</strong> ($K=11, C_{\text{in}}=3, C_{\text{out}}=96$): $(11 \times 11 \times 3 + 1) \times 96 = 364 \times 96 = \mathbf{34{,}944}$ tham số.</li>
              <li><strong>Conv2</strong> ($K=5, C_{\text{in}}=96, C_{\text{out}}=256$): $(5 \times 5 \times 96 + 1) \times 256 = 2401 \times 256 = \mathbf{614{,}656}$ tham số.</li>
            </ul>
          </li>
          <li><strong>Tầng Gộp (Max-Pool 1, 2, 3):</strong> Có đúng <strong>$\mathbf{0}$ tham số</strong> (chỉ lấy giá trị lớn nhất trong cửa sổ $3\times 3$, hoàn toàn không có trọng số hay bias học được).</li>
          <li><strong>Tầng Kết nối đầy đủ (FC):</strong> $\text{Params}_{\text{FC}} = (N_{\text{in}} + 1) \times N_{\text{out}}$:
            <ul>
              <li><strong>FC1</strong> ($9216 \to 4096$): $(9216 + 1) \times 4096 = 9217 \times 4096 = \mathbf{37{,}752{,}832}$ tham số.</li>
              <li><strong>Output Softmax / FC3</strong> ($4096 \to 1000$): $(4096 + 1) \times 1000 = 4097 \times 1000 = \mathbf{4{,}097{,}000}$ tham số.</li>
            </ul>
          </li>
        </ul>
        <p class="text-xs italic text-slate-600 dark:text-slate-400">Tổng toàn mạng AlexNet là $62{,}378{,}344$ tham số, trong đó khối FC chiếm $\mathbf{94.0\%}$ ($58.63\text{M}$, riêng FC1 đã $60.5\%$) còn khối Conv chỉ chiếm $\mathbf{6.0\%}$ ($3.75\text{M}$).</p>
        <p><strong>5. Mở rộng — Receptive Field ($RF$) &amp; Số phép tính (MACs / FLOPs):</strong></p>
        <ul>
          <li><strong>Vùng cảm nhận (Receptive Field):</strong> Khởi tạo $RF_0 = 1, J_0 = 1$; với mỗi tầng đi qua (không phụ thuộc padding $P$):
            $$RF_l = RF_{l-1} + (K_l - 1)\cdot J_{l-1}, \qquad J_l = J_{l-1}\cdot S_l$$
            <ul>
              <li><strong>Conv1</strong> ($K=11, S=4$): $RF_1 = 1 + (11-1)\cdot 1 = \mathbf{11}$, $J_1 = 1\cdot 4 = \mathbf{4}$.</li>
              <li><strong>Max-Pool 1</strong> ($K=3, S=2$): $RF_2 = 11 + (3-1)\cdot 4 = \mathbf{19}$, $J_2 = 4\cdot 2 = \mathbf{8}$.</li>
              <li><strong>Conv2</strong> ($K=5, S=1$): $RF_3 = 19 + (5-1)\cdot 8 = \mathbf{51}$, $J_3 = 8\cdot 1 = \mathbf{8}$.</li>
              <li>Đi tiếp Pool 2 ($RF=67, J=16$), Conv3–5 ($RF = 99 \to 131 \to 163$) tới <strong>Max-Pool 3</strong> ($K=3, S=2$): $RF_8 = 163 + 2\cdot 16 = \mathbf{195}$, $J_8 = \mathbf{32}$ (mỗi ô $6\times 6$ bao quát vùng $195\times 195$ trên ảnh gốc $227\times 227$).</li>
            </ul>
          </li>
          <li><strong>Chi phí tính toán MACs &amp; FLOPs</strong> (quy ước $1\text{ MAC} = 1\text{ nhân} + 1\text{ cộng} \approx 2\text{ FLOPs}$):
            <ul>
              <li>Công thức: $\text{MACs}_{\text{Conv}} = H_{\text{out}} W_{\text{out}} C_{\text{out}} (K^2 C_{\text{in}})$, $\text{MACs}_{\text{FC}} = N_{\text{in}} N_{\text{out}}$, $\text{FLOPs} \approx 2\times \text{MACs}$.</li>
              <li><strong>Conv1:</strong> $55^2 \times 96 \times (11^2 \times 3) = \mathbf{105{,}415{,}200}\text{ MACs} \approx \mathbf{210.83\text{M FLOPs}}$.</li>
              <li><strong>Conv2:</strong> $27^2 \times 256 \times (5^2 \times 96) = \mathbf{447{,}897{,}600}\text{ MACs} \approx \mathbf{895.80\text{M FLOPs}}$ (tốn compute nhất mạng).</li>
              <li><strong>FC1:</strong> $9216 \times 4096 = \mathbf{37{,}748{,}736}\text{ MACs} \approx \mathbf{75.50\text{M FLOPs}}$.</li>
              <li><strong>Tổng toàn mạng:</strong> $\mathbf{1{,}135{,}256{,}096}\text{ MACs} \approx \mathbf{1.135\text{G MACs}} \approx \mathbf{2.271\text{G FLOPs}}$. Trái ngược với tham số, khối <strong>Conv</strong> chiếm tới $\mathbf{94.8\%}$ tổng FLOPs còn khối <strong>FC</strong> chỉ chiếm $\mathbf{5.2\%}$.</li>
            </ul>
          </li>
        </ul>
      `,
      verifyCode: String.raw`import matplotlib.pyplot as plt

# Bảng cấu hình từng tầng AlexNet: (tên, loại, k, s, p, c_in, c_out)
arch = [
    ("Conv1", "conv", 11, 4, 0,   3,   96),
    ("Pool1", "pool",  3, 2, 0,  96,   96),
    ("Conv2", "conv",  5, 1, 2,  96,  256),
    ("Pool2", "pool",  3, 2, 0, 256,  256),
    ("Conv3", "conv",  3, 1, 1, 256,  384),
    ("Conv4", "conv",  3, 1, 1, 384,  384),
    ("Conv5", "conv",  3, 1, 1, 384,  256),
    ("Pool3", "pool",  3, 2, 0, 256,  256),
]

w, rf, jump = 227, 1, 1
layer_stats = []

print("=== 1. KÍCH THƯỚC, RECEPTIVE FIELD (RF), THAM SỐ & FLOPs ALEXNET ===")
print(f"{'Tầng':6s} | {'Output':11s} | {'RF':>3s} | {'Jump':>4s} | {'Params':>11s} | {'MACs (M)':>9s} | {'FLOPs (M)':>10s}")
print("-" * 72)

for name, typ, k, s, p, cin, cout in arch:
    w_out = (w - k + 2 * p) // s + 1
    rf_out = rf + (k - 1) * jump
    jump_out = jump * s
    if typ == "conv":
        params = (k * k * cin + 1) * cout
        macs = w_out * w_out * cout * (k * k * cin)
    else:
        params, macs = 0, 0
    flops = 2 * macs
    layer_stats.append((name, typ, params, flops))
    print(f"{name:6s} | {w_out:2d}x{w_out:2d}x{cout:<3d}   | {rf_out:3d} | {jump_out:4d} | {params:11,d} | {macs/1e6:9.2f} | {flops/1e6:10.2f}")
    w, rf, jump = w_out, rf_out, jump_out

n_flat = w * w * 256
print("-" * 72)
print(f"Flatten sau Pool3: {w} * {w} * 256 = {n_flat:,d} nút\n")

for name, nin, nout in [("FC1", n_flat, 4096), ("FC2", 4096, 4096), ("FC3", 4096, 1000)]:
    params = (nin + 1) * nout
    macs = nin * nout
    flops = 2 * macs
    layer_stats.append((name, "fc", params, flops))
    print(f"{name:6s} | {nout:<11d} |   - |    - | {params:11,d} | {macs/1e6:9.2f} | {flops/1e6:10.2f}")

tot_params = sum(x[2] for x in layer_stats)
tot_flops = sum(x[3] for x in layer_stats)
conv_params = sum(x[2] for x in layer_stats if x[1] == "conv")
fc_params = sum(x[2] for x in layer_stats if x[1] == "fc")
conv_flops = sum(x[3] for x in layer_stats if x[1] == "conv")
fc_flops = sum(x[3] for x in layer_stats if x[1] == "fc")

print("-" * 72)
print(f"TỔNG   : {tot_params:,d} tham số | {tot_flops/2e9:.3f}G MACs | {tot_flops/1e9:.3f}G FLOPs")
print(f"Tỷ trọng Conv: {conv_params/tot_params*100:5.2f}% Params | {conv_flops/tot_flops*100:5.2f}% FLOPs")
print(f"Tỷ trọng FC  : {fc_params/tot_params*100:5.2f}% Params | {fc_flops/tot_flops*100:5.2f}% FLOPs")

# Trực quan hóa nghịch lý: Params tập trung ở FC, FLOPs tập trung ở Conv
weighted = [x for x in layer_stats if x[1] != "pool"]
names = [x[0] for x in weighted]
p_m = [x[2] / 1e6 for x in weighted]
f_m = [x[3] / 1e6 for x in weighted]
colors = ["#10b981" if x[1] == "conv" else "#4f46e5" for x in weighted]

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10.5, 4.0))
b1 = ax1.bar(names, p_m, color=colors, edgecolor="white")
for bar, v in zip(b1, p_m):
    ax1.text(bar.get_x() + bar.get_width()/2, v + 0.5, f"{v:.1f}M", ha="center", fontsize=7.5, fontweight="bold")
ax1.set_title("Tham số (Triệu) — FC chiếm 94.0%")
ax1.set_ylabel("Triệu tham số")
ax1.set_ylim(0, max(p_m) * 1.15)
ax1.grid(axis="y", alpha=0.3)

b2 = ax2.bar(names, f_m, color=colors, edgecolor="white")
for bar, v in zip(b2, f_m):
    ax2.text(bar.get_x() + bar.get_width()/2, v + 12, f"{v:.0f}M", ha="center", fontsize=7.5, fontweight="bold")
ax2.set_title("Chi phí tính toán (Triệu FLOPs) — Conv chiếm 94.8%")
ax2.set_ylabel("Triệu FLOPs")
ax2.set_ylim(0, max(f_m) * 1.15)
ax2.grid(axis="y", alpha=0.3)

plt.tight_layout()
plt.show()`
    }
  ];

  // Xuất nguồn chân lý duy nhất để tái sử dụng cho cả Module 07 và các Module chuyên đề
  window.EXAM_PRACTICE_EXERCISES = EXAM_EXERCISES;

  window.COURSE_MODULES = window.COURSE_MODULES || [];

  // Gắn các bài tập trọng tâm vào đúng chuyên đề tương ứng (không trùng lặp mã)
  const m2 = window.COURSE_MODULES.find((m) => m.id === 'module-2');
  if (m2) {
    m2.exercises.push(EXAM_EXERCISES[1], EXAM_EXERCISES[2]);
  }
  const m4 = window.COURSE_MODULES.find((m) => m.id === 'module-4');
  if (m4) {
    m4.exercises.push(EXAM_EXERCISES[0], EXAM_EXERCISES[3]);
  }

  window.COURSE_MODULES.push({
    id: 'module-7',
    shortLabel: 'M7 • Đề thi mẫu',
    badge: 'ĐỀ THI MẪU • 04 DẠNG',
    defaultSubtab: 'exercises',
    title: 'Luyện tập & Đề thi mẫu Trọng tâm (EE3169)',
    subtitle: 'Tổng hợp 4 dạng bài tập ôn thi trọng tâm kèm hình minh họa SVG trực quan, lời giải chi tiết từng bước và mã Python kiểm chứng.',
    tags: ['XOR Forward Pass', 'Logistic Regularization', 'Polynomial Normal Eq.', 'AlexNet CNN'],
    theoryHtml: String.raw`
      <h3>1. Cấu trúc 4 Dạng Bài tập Ôn thi Trọng tâm (EE3169)</h3>
      <p>
        Phần này tổng hợp $4$ dạng bài tự luận/tính toán thường xuyên xuất hiện trong đề thi cuối kỳ học phần <strong>Máy học cơ bản &amp; Ứng dụng (EE3169)</strong>. Mỗi bài tập đều đi kèm <strong>hình vẽ minh họa trực quan (SVG)</strong>, lời giải chi tiết ẩn/hiện để bạn tự làm trước khi đối chiếu, và nút chạy mã kiểm chứng bằng Python trên trình duyệt.
      </p>
      <div class="overflow-x-auto my-3">
        <table>
          <thead>
            <tr><th>STT</th><th>Dạng bài tập</th><th>Kiến thức &amp; Công thức trọng tâm</th><th>Lưu ý dễ mất điểm</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Bài 1</strong></td>
              <td>Mạng Neural Network — Forward Pass cổng XOR</td>
              <td>$\mathbf{z}^{(l)} = \mathbf{W}(l)\mathbf{a}^{(l-1)} + \mathbf{b}(l)$, $\sigma(z)=\frac{1}{1+e^{-z}}$, Softmax 2 ngõ ra</td>
              <td>Xác định đúng quy ước nhân ma trận hàng/cột và giải thích ý nghĩa $2$ nút ngõ ra Lớp 0 / Lớp 1.</td>
            </tr>
            <tr>
              <td><strong>Bài 2</strong></td>
              <td>Hồi quy Logistic &amp; Chính quy hóa ($C w_j^2$)</td>
              <td>Biên quyết định $w_0 + w_1 x_1 + w_2 x_2 = 0$; phạt $C \to \infty$ ép $w_j \to 0$</td>
              <td>Phân biệt rõ hệ quả hình học khi ép $w_0=0$ (qua gốc $(0,0)$), $w_1=0$ (ngang), $w_2=0$ (dọc).</td>
            </tr>
            <tr>
              <td><strong>Bài 3</strong></td>
              <td>Hồi quy Tuyến tính &amp; Đa thức bậc 2</td>
              <td>Nhận diện dạng chữ U ($c &gt; 0$); giải $\mathbf{w}^*=(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{Y}$</td>
              <td>Nhớ thêm cột toàn $1$ vào ma trận thiết kế $\mathbf{X} = [1, X_i, X_i^2]$.</td>
            </tr>
            <tr>
              <td><strong>Bài 4</strong></td>
              <td>Phân tích kiến trúc CNN (AlexNet)</td>
              <td>$O=\lfloor\frac{W-K+2P}{S}\rfloor+1$; <code>same</code> $P=\frac{K-1}{2}$; Max-Pool $=0$ tham số; $RF_l = RF_{l-1}+(K_l-1)J_{l-1}$; FLOPs</td>
              <td>Không quên $+1$ bias (Conv &amp; FC/Softmax), Max-Pool $=0$ tham số, và Conv chiếm $\sim 95\%$ FLOPs còn FC chiếm $\sim 94\%$ tham số.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="my-4 p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p class="text-sm font-semibold text-slate-900 dark:text-white !mb-0.5">Bắt đầu giải 4 Dạng Bài tập Trọng tâm</p>
          <p class="text-xs text-slate-600 dark:text-slate-400 !mb-0">Mở tab <strong>Bài tập mẫu</strong> để xem đầy đủ đề bài, hình SVG trực quan và tự kiểm tra trước khi bấm xem lời giải.</p>
        </div>
        <button type="button" data-goto-subtab="exercises"
                class="px-3.5 py-2 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition cursor-pointer shrink-0">
          Vào 4 Bài tập Ôn thi →
        </button>
      </div>
    `,
    exercises: EXAM_EXERCISES,
    quiz: [
      {
        q: 'Trong Bài tập 1 (mạng MLP giải XOR có 2 nút ngõ ra ứng với Lớp 0 và Lớp 1), nếu z^(3) = [+4.564, -4.563]^T thì mạng dự đoán đầu vào (1, 1) cho kết quả XOR bằng bao nhiêu?',
        options: [
          '1, vì z_1^(3) dương lớn',
          '0, vì ngõ ra thứ nhất (Lớp 0) có xác suất ≈ 1 và ngõ ra thứ hai (Lớp 1) ≈ 0',
          '0.5, vì hai ngõ ra triệt tiêu nhau',
          'Không xác định được vì phải dùng hàm ReLU ở ngõ ra'
        ],
        answer: 1,
        explain: 'Hai ngõ ra mã hóa One-hot cho Lớp 0 và Lớp 1. Vì z_1^(3) = +4.564 >> z_2^(3) = -4.563 nên y_1 ≈ 1, y_2 ≈ 0 => Lớp 0 (tức 1 XOR 1 = 0).'
      },
      {
        q: 'Trong Bài tập 2 (Logistic Regression tối đa hóa log-likelihood trừ C*w_j^2 với C rất lớn), điều gì xảy ra với đường biên quyết định nếu chỉ phạt w_0 (j = 0)?',
        options: [
          'Đường biên trở thành đường nằm ngang song song trục x_1',
          'Đường biên trở thành đường thẳng đứng song song trục x_2',
          'w_0 bị ép về 0 khiến đường biên quyết định w_1*x_1 + w_2*x_2 = 0 bắt buộc đi qua gốc tọa độ (0, 0)',
          'Lỗi huấn luyện luôn giảm xuống 0%'
        ],
        answer: 2,
        explain: 'w_0 là hệ số chặn (bias). Khi w_0 -> 0, đường biên w_1*x_1 + w_2*x_2 = 0 luôn đi qua (0,0), làm mất bậc tự do tịnh tiến và khiến Training Error tăng với dữ liệu nằm lệch khỏi gốc.'
      },
      {
        q: 'Trong Bài tập 3 (Nhiệt độ X và Tiền điện Y giảm từ 20->60 rồi tăng từ 60->90), vì sao chọn Y = a + bX + cX^2 với c > 0?',
        options: [
          'Vì c > 0 tạo Parabol bề lõm quay lên trên (hình chữ U) khớp với sự giảm rồi tăng trở lại của Y',
          'Vì c > 0 đảm bảo đường hồi quy luôn là đường thẳng đi qua gốc tọa độ',
          'Vì hàm bậc 2 với c > 0 luôn đạt cực đại tại giữa khoảng dữ liệu',
          'Vì hồi quy tuyến tính bậc nhất không có nghiệm đóng'
        ],
        answer: 0,
        explain: 'Hệ số bậc hai c > 0 cho đồ thị hình chữ U có cực tiểu tại X* = -b/(2c) ≈ 54.3, khớp chính xác xu hướng giảm từ 125 về 90 rồi tăng lên 130.'
      },
      {
        q: 'Trong Bài tập 4 (AlexNet), vì sao tầng Conv2 (kernel 5×5, stride 1) dùng padding "same" lại tương ứng với P = 2?',
        options: [
          'Vì công thức P = K - 1 cho 5 - 1 = 4 chia đôi bằng 2, giúp (W - 5 + 2*2)/1 + 1 = W bảo toàn kích thước 27×27',
          'Vì stride của Conv2 bằng 4',
          'Vì AlexNet luôn thêm 2 pixel đen cho mọi tầng kể cả Max-Pool',
          'Vì 256 filters chia hết cho 2'
        ],
        answer: 0,
        explain: 'Với stride S = 1, để W_out = W_in thì W_in - K + 2P = W_in - 1 => P = (K - 1) / 2. Khi K = 5 thì P = 2; khi K = 3 (Conv3..5) thì P = 1.'
      },
      {
        q: 'Trong Bài tập 4 (AlexNet), nhận định nào sau đây ĐÚNG về tham số, Receptive Field và FLOPs?',
        options: [
          'Max-Pool có 0 tham số; RF sau Pool 1 bằng 19×19; khối Conv chiếm ~95% tổng FLOPs nhưng chỉ ~6% tham số',
          'Max-Pool 1 có (3×3×96 + 1)×96 tham số học được và RF sau Pool 1 giữ nguyên 11×11',
          'Khối FC (FC1–FC3) tiêu tốn hơn 90% tổng FLOPs của mạng AlexNet',
          'Tầng Output Softmax (4096 -> 1000) có 4,096 tham số'
        ],
        answer: 0,
        explain: 'Max-Pool không có trọng số (0 tham số); RF sau Pool 1 = 11 + (3-1)*4 = 19; khối Conv nhân trượt trên hàng nghìn vị trí nên tốn ~94.8% FLOPs, còn khối FC (FC1: 37.75M, FC3: 4.097M) chiếm tới ~94% tham số.'
      }
    ],
    labs: [
      {
        title: 'Lab 7.1 (BT 1): Kiểm chứng Lan truyền thuận mạng XOR MLP',
        code: ''
      },
      {
        title: 'Lab 7.2 (BT 2): Thử nghiệm Logistic Regularization từng trọng số w_j',
        code: ''
      },
      {
        title: 'Lab 7.3 (BT 3): Hồi quy Đa thức bậc 2 (Nhiệt độ & Tiền điện)',
        code: ''
      },
      {
        title: 'Lab 7.4 (BT 4): Kiểm chứng Kích thước, Tham số, Receptive Field & FLOPs AlexNet',
        code: ''
      }
    ]
  });

  const m7 = window.COURSE_MODULES[window.COURSE_MODULES.length - 1];
  m7.labs.forEach((lab, i) => {
    lab.code = EXAM_EXERCISES[i].verifyCode;
  });
})();
