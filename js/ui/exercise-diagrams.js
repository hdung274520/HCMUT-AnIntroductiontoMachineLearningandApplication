/**
 * Thư viện Hình minh họa SVG nội tuyến cho Toàn bộ Bài tập Mẫu (Module 1–6)
 * Nguồn bổ trợ cho Exercise cards: responsive, tương thích Dark/Light mode,
 * không chứa ký tự '$' trong <text> để tránh xung đột KaTeX.
 */
window.ExerciseDiagrams = (function () {
  function escXml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function wrapFigure(inner, vw, vh, label, extraClass) {
    return `<figure class="my-3.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-surface-950 overflow-x-auto"><svg viewBox="0 0 ${vw} ${vh}" role="img" aria-label="${escXml(label)}" class="w-full ${extraClass || 'max-w-xl'} mx-auto h-auto block">${inner}</svg></figure>`;
  }

  function arrowDef(id, color) {
    return `<marker id="${id}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="${color}" /></marker>`;
  }

  function makeMapper(xMin, xMax, yMin, yMax, px0, px1, pyBottom, pyTop) {
    return {
      xMin, xMax, yMin, yMax, px0, px1, pyBottom, pyTop,
      x(v) { return +(px0 + ((v - xMin) / (xMax - xMin)) * (px1 - px0)).toFixed(1); },
      y(v) { return +(pyBottom - ((v - yMin) / (yMax - yMin)) * (pyBottom - pyTop)).toFixed(1); }
    };
  }

  function drawAxes(m, xStep, yStep, xLabel, yLabel, arrowId) {
    let out = `<rect x="${m.px0}" y="${m.pyTop}" width="${m.px1 - m.px0}" height="${m.pyBottom - m.pyTop}" fill="none" stroke="#cbd5e1" stroke-width="0.9" />`;
    out += '<g stroke="#e2e8f0" stroke-width="0.65" stroke-dasharray="3 3" opacity="0.7">';
    for (let x = Math.ceil(m.xMin / xStep) * xStep; x <= m.xMax + 1e-9; x += xStep) {
      const px = m.x(x);
      out += `<line x1="${px}" y1="${m.pyTop}" x2="${px}" y2="${m.pyBottom}" />`;
    }
    for (let y = Math.ceil(m.yMin / yStep) * yStep; y <= m.yMax + 1e-9; y += yStep) {
      const py = m.y(y);
      out += `<line x1="${m.px0}" y1="${py}" x2="${m.px1}" y2="${py}" />`;
    }
    out += '</g>';

    const axY = (m.yMin <= 0 && m.yMax >= 0) ? m.y(0) : m.pyBottom;
    const axX = (m.xMin <= 0 && m.xMax >= 0) ? m.x(0) : m.px0;
    out += `<line x1="${m.px0}" y1="${axY}" x2="${m.px1 + 8}" y2="${axY}" stroke="#64748b" stroke-width="1.4" marker-end="url(#${arrowId})" />`;
    out += `<line x1="${axX}" y1="${m.pyBottom}" x2="${axX}" y2="${m.pyTop - 8}" stroke="#64748b" stroke-width="1.4" marker-end="url(#${arrowId})" />`;

    out += '<g font-size="9.5" font-family="monospace" class="fill-slate-500 dark:fill-slate-400">';
    for (let x = Math.ceil(m.xMin / xStep) * xStep; x <= m.xMax + 1e-9; x += xStep) {
      const rx = Math.round(x * 100) / 100;
      if (Math.abs(rx) < 1e-9 && m.xMin < 0 && m.yMin < 0) continue;
      out += `<text x="${m.x(x)}" y="${m.pyBottom + 13}" text-anchor="middle">${rx}</text>`;
    }
    for (let y = Math.ceil(m.yMin / yStep) * yStep; y <= m.yMax + 1e-9; y += yStep) {
      const ry = Math.round(y * 100) / 100;
      if (Math.abs(ry) < 1e-9 && m.xMin < 0 && m.yMin < 0) continue;
      out += `<text x="${m.px0 - 6}" y="${m.y(y) + 3.5}" text-anchor="end">${ry}</text>`;
    }
    out += '</g>';
    out += `<text x="${m.px1 + 4}" y="${axY - 6}" text-anchor="end" font-size="10.5" font-weight="700" class="fill-slate-700 dark:fill-slate-200">${escXml(xLabel)}</text>`;
    out += `<text x="${axX + 8}" y="${m.pyTop + 4}" font-size="10.5" font-weight="700" class="fill-slate-700 dark:fill-slate-200">${escXml(yLabel)}</text>`;
    return out;
  }

  function samplePath(fn, x0, x1, steps, m) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const x = x0 + ((x1 - x0) * i) / steps;
      const y = fn(x);
      if (y >= m.yMin && y <= m.yMax) {
        pts.push(`${m.x(x)},${m.y(y)}`);
      }
    }
    return pts.length > 1 ? `M ${pts.join(' L ')}` : '';
  }

  function normalPdf(x, mu, variance) {
    return (1 / Math.sqrt(2 * Math.PI * variance)) * Math.exp(-((x - mu) ** 2) / (2 * variance));
  }

  function box3d(x, yBottom, w, h, d, fillF, fillT, fillS, stroke) {
    const dx = Math.round(d * 0.55);
    const dy = Math.round(d * 0.42);
    const yTop = yBottom - h;
    return (
      `<polygon points="${x},${yTop} ${x + dx},${yTop - dy} ${x + w + dx},${yTop - dy} ${x + w},${yTop}" fill="${fillT}" stroke="${stroke}" stroke-width="1.2" />` +
      `<polygon points="${x + w},${yTop} ${x + w + dx},${yTop - dy} ${x + w + dx},${yBottom - dy} ${x + w},${yBottom}" fill="${fillS}" stroke="${stroke}" stroke-width="1.2" />` +
      `<rect x="${x}" y="${yTop}" width="${w}" height="${h}" rx="2" fill="${fillF}" stroke="${stroke}" stroke-width="1.3" />`
    );
  }

  // Bộ vẽ chung sơ đồ mạng MLP 2 -> 2 -> 1 (dùng cho BT 4.1, 4.3, 4.4)
  function drawMlp221(prefix, cfg) {
    const a1 = `${prefix}arr`, a2 = `${prefix}bias`;
    const xIn = 110, xHid = 315, xOut = 520, yTop = 98, yBot = 200, yMid = 149;
    let s = `<defs>${arrowDef(a1, '#64748b')}${arrowDef(a2, '#f59e0b')}`;
    if (cfg.backArrow) s += arrowDef(`${prefix}back`, '#ef4444');
    s += '</defs>';
    s += `<text x="320" y="20" text-anchor="middle" font-size="12" font-weight="700" class="fill-slate-800 dark:fill-slate-100">${escXml(cfg.title)}</text>`;
    s += `<text x="${xIn}" y="44" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0284c7">${escXml(cfg.inHdr || 'Đầu vào (x)')}</text>`;
    s += `<text x="${xHid}" y="44" text-anchor="middle" font-size="10.5" font-weight="600" fill="#059669">${escXml(cfg.hidHdr)}</text>`;
    s += `<text x="${xOut}" y="44" text-anchor="middle" font-size="10.5" font-weight="600" fill="#4f46e5">${escXml(cfg.outHdr)}</text>`;

    // 4 cạnh Input -> Hidden
    const edges1 = [
      [xIn + 22, yTop, xHid - 24, yTop, 188, yTop - 7, cfg.w1[0][0], false],
      [xIn + 20, yTop + 10, xHid - 22, yBot - 8, 165, 134, cfg.w1[1][0], true],
      [xIn + 20, yBot - 10, xHid - 22, yTop + 8, 165, 168, cfg.w1[0][1], true],
      [xIn + 22, yBot, xHid - 24, yBot, 188, yBot + 15, cfg.w1[1][1], false]
    ];
    edges1.forEach(([x1, y1, x2, y2, lx, ly, lbl, dash]) => {
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${dash ? '#94a3b8' : '#64748b'}" stroke-width="1.6" ${dash ? 'stroke-dasharray="4 2"' : ''} marker-end="url(#${a1})" />`;
      s += `<rect x="${lx - 20}" y="${ly - 10}" width="40" height="13" rx="3" class="fill-white dark:fill-slate-900" fill-opacity="0.92" />`;
      s += `<text x="${lx}" y="${ly}" text-anchor="middle" font-size="9.5" font-family="monospace" font-weight="600" class="fill-slate-700 dark:fill-slate-200">${escXml(lbl)}</text>`;
    });

    // 2 cạnh Hidden -> Output
    [[yTop, 108, cfg.w2[0]], [yBot, 198, cfg.w2[1]]].forEach(([yh, ly, lbl], idx) => {
      const dead = cfg.deadHid && idx === 1;
      s += `<line x1="${xHid + 22}" y1="${yh + (idx ? -6 : 6)}" x2="${xOut - 24}" y2="${yMid + (idx ? 7 : -7)}" stroke="${dead ? '#cbd5e1' : '#64748b'}" stroke-width="${dead ? '1.3' : '1.7'}" ${dead ? 'stroke-dasharray="3 3"' : ''} marker-end="url(#${a1})" />`;
      s += `<rect x="405" y="${ly}" width="44" height="13" rx="3" class="fill-white dark:fill-slate-900" fill-opacity="0.92" />`;
      s += `<text x="427" y="${ly + 10}" text-anchor="middle" font-size="9.5" font-family="monospace" font-weight="600" class="fill-slate-700 dark:fill-slate-200">${escXml(lbl)}</text>`;
    });

    // Bias pills
    if (cfg.b1) {
      s += `<rect x="${xHid - 40}" y="53" width="80" height="17" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1" />`;
      s += `<text x="${xHid}" y="65" text-anchor="middle" font-size="9" font-family="monospace" font-weight="700" fill="#92400e">${escXml(cfg.b1[0])}</text>`;
      s += `<line x1="${xHid}" y1="70" x2="${xHid}" y2="${yTop - 24}" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#${a2})" />`;

      s += `<rect x="${xHid - 40}" y="232" width="80" height="17" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1" />`;
      s += `<text x="${xHid}" y="244" text-anchor="middle" font-size="9" font-family="monospace" font-weight="700" fill="#92400e">${escXml(cfg.b1[1])}</text>`;
      s += `<line x1="${xHid}" y1="232" x2="${xHid}" y2="${yBot + 24}" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#${a2})" />`;
    }
    if (cfg.b2) {
      s += `<rect x="${xOut - 40}" y="88" width="80" height="17" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1" />`;
      s += `<text x="${xOut}" y="100" text-anchor="middle" font-size="9" font-family="monospace" font-weight="700" fill="#92400e">${escXml(cfg.b2)}</text>`;
      s += `<line x1="${xOut}" y1="105" x2="${xOut}" y2="${yMid - 25}" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#${a2})" />`;
    }

    // Luồng Backward minh họa nếu có (BT 4.4)
    if (cfg.backNote) {
      s += `<path d="M 518 228 L 122 228" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#${prefix}back)" />`;
      s += `<rect x="200" y="218" width="235" height="17" rx="4" fill="#fee2e2" stroke="#ef4444" stroke-width="1" />`;
      s += `<text x="317" y="230" text-anchor="middle" font-size="9" font-weight="700" fill="#b91c1c">${escXml(cfg.backNote)}</text>`;
    }

    // Nút Input, Hidden, Output
    [[yTop, cfg.inNodes[0]], [yBot, cfg.inNodes[1]]].forEach(([yc, n]) => {
      s += `<circle cx="${xIn}" cy="${yc}" r="21" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.9" />`;
      s += `<text x="${xIn}" y="${yc - 1}" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">${escXml(n[0])}</text>`;
      s += `<text x="${xIn}" y="${yc + 12}" text-anchor="middle" font-size="9" font-family="monospace" fill="#0c4a6e">${escXml(n[1])}</text>`;
    });
    [[yTop, cfg.hidNodes[0], false], [yBot, cfg.hidNodes[1], !!cfg.deadHid]].forEach(([yc, n, dead]) => {
      s += `<circle cx="${xHid}" cy="${yc}" r="21" fill="${dead ? '#f1f5f9' : '#d1fae5'}" stroke="${dead ? '#94a3b8' : '#059669'}" stroke-width="1.9" />`;
      s += `<text x="${xHid}" y="${yc - 1}" text-anchor="middle" font-size="11" font-weight="700" fill="${dead ? '#475569' : '#047857'}">${escXml(n[0])}</text>`;
      s += `<text x="${xHid}" y="${yc + 12}" text-anchor="middle" font-size="8.8" font-family="monospace" fill="${dead ? '#64748b' : '#065f46'}">${escXml(n[1])}</text>`;
    });
    s += `<circle cx="${xOut}" cy="${yMid}" r="22" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2" />`;
    s += `<text x="${xOut}" y="${yMid - 1}" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">${escXml(cfg.outNode[0])}</text>`;
    s += `<text x="${xOut}" y="${yMid + 12}" text-anchor="middle" font-size="8.8" font-family="monospace" fill="#4338ca">${escXml(cfg.outNode[1])}</text>`;
    if (cfg.footer) {
      s += `<text x="320" y="268" text-anchor="middle" font-size="10" font-weight="600" class="fill-slate-600 dark:fill-slate-300">${escXml(cfg.footer)}</text>`;
    }
    return wrapFigure(s, 640, 278, cfg.title);
  }

  // Hàm dựng đồ thị đường đồng mức BT 1.1
  function buildM1Ex1(showSteps) {
    const pid = `ex-m1-0-${showSteps ? 's' : 'p'}-`;
    const m = makeMapper(-1.6, 3.4, -2.4, 4.4, 62, 435, 248, 28);
    let s = `<defs>${arrowDef(`${pid}ax`, '#64748b')}${arrowDef(`${pid}tr`, '#ef4444')}</defs>`;
    s += drawAxes(m, 1, 1, 'w₁', 'w₂', `${pid}ax`);
    [0.2, 0.8, 2.0, 5.0].forEach((c, idx) => {
      const r = Math.sqrt(c);
      const pts = [];
      for (let i = 0; i <= 72; i++) {
        const t = (2 * Math.PI * i) / 72;
        const w1 = 1 + r * Math.cos(t);
        const w2 = 1 + r * (Math.sin(t) - Math.cos(t));
        pts.push(`${m.x(w1)},${m.y(w2)}`);
      }
      s += `<polygon points="${pts.join(' ')}" fill="none" stroke="${idx === 0 ? '#10b981' : '#6366f1'}" stroke-width="${idx === 3 ? 1.5 : 1.15}" opacity="${0.85 - idx * 0.12}" />`;
    });
    // w*(1, 1) và w^(0)(0, 0)
    s += `<circle cx="${m.x(1)}" cy="${m.y(1)}" r="5" fill="#10b981" stroke="#ffffff" stroke-width="1.5" />`;
    s += `<text x="${m.x(1) + 8}" y="${m.y(1) - 6}" font-size="10" font-weight="700" fill="#059669">w*(1, 1)</text>`;
    s += `<circle cx="${m.x(0)}" cy="${m.y(0)}" r="4.8" fill="#f59e0b" stroke="#ffffff" stroke-width="1.4" />`;
    s += `<text x="${m.x(0) - 8}" y="${m.y(0) + 15}" text-anchor="end" font-size="10" font-weight="700" fill="#d97706">w⁽⁰⁾(0,0)</text>`;
    if (showSteps) {
      s += `<line x1="${m.x(0)}" y1="${m.y(0)}" x2="${m.x(1.2)}" y2="${m.y(0.8)}" stroke="#ef4444" stroke-width="2" marker-end="url(#${pid}tr)" />`;
      s += `<line x1="${m.x(1.2)}" y1="${m.y(0.8)}" x2="${m.x(1.12)}" y2="${m.y(0.8)}" stroke="#ef4444" stroke-width="2" />`;
      s += `<circle cx="${m.x(1.2)}" cy="${m.y(0.8)}" r="4" fill="#ef4444" />`;
      s += `<circle cx="${m.x(1.12)}" cy="${m.y(0.8)}" r="3.6" fill="#be123c" />`;
      s += `<text x="${m.x(1.2) + 8}" y="${m.y(0.8) + 13}" font-size="9.5" font-weight="700" fill="#dc2626">w⁽¹⁾(1.2, 0.8) → w⁽²⁾(1.12, 0.8)</text>`;
    } else {
      s += `<line x1="${m.x(0)}" y1="${m.y(0)}" x2="${m.x(0.85)}" y2="${m.y(0.57)}" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#${pid}tr)" />`;
      s += `<text x="${m.x(0.45)}" y="${m.y(0.5) - 6}" font-size="9.5" font-weight="600" fill="#dc2626">-η∇f(w⁽⁰⁾)</text>`;
    }
    s += `<rect x="452" y="34" width="172" height="118" rx="7" class="fill-slate-50 dark:fill-slate-900" stroke="#cbd5e1" stroke-width="1" />`;
    s += `<text x="464" y="54" font-size="11" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Đường đồng mức lồi chặt</text>`;
    s += `<text x="464" y="74" font-size="10" class="fill-slate-600 dark:fill-slate-300">f(w) = (w₁-1)² + (w₁+w₂-2)²</text>`;
    s += `<text x="464" y="94" font-size="10" fill="#059669">H ≻ 0 ⇒ Cực tiểu toàn cục</text>`;
    s += `<text x="464" y="114" font-size="10" fill="#d97706">Khởi tạo: w⁽⁰⁾ = (0, 0), η = 0.2</text>`;
    s += `<text x="464" y="134" font-size="10" class="fill-slate-500 dark:fill-slate-400">Các elip mức f ∈ {0.2, 0.8, 2, 5}</text>`;
    return wrapFigure(s, 640, 275, 'Đường đồng mức hàm lồi hai biến và quỹ đạo Gradient Descent');
  }

  // Hàm dựng BT 4.2 chuỗi 4 tầng CNN
  function buildM4Ex2(showAns) {
    const pid = `ex-m4-1-${showAns ? 's' : 'p'}-`;
    const dim = (t) => showAns ? t : '?×?×32';
    let s = `<defs>${arrowDef(`${pid}a`, '#64748b')}</defs>`;
    s += `<text x="360" y="20" text-anchor="middle" font-size="12" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Chuỗi 4 tầng CNN: Input 32×32×3 → Conv1 → MaxPool1 → Conv2 → MaxPool2</text>`;

    const blocks = [
      { x: 32,  w: 44, h: 100, d: 10, f: '#dbeafe', t: '#eff6ff', sd: '#bfdbfe', st: '#2563eb', name: 'Input',    sz: '32×32×3',      pm: '' },
      { x: 175, w: 44, h: 92,  d: 24, f: '#d1fae5', t: '#ecfdf5', sd: '#a7f3d0', st: '#059669', name: 'Conv1',    sz: dim('32×32×32'), pm: showAns ? '896 params' : '' },
      { x: 325, w: 36, h: 64,  d: 24, f: '#fef3c7', t: '#fffbeb', sd: '#fde68a', st: '#d97706', name: 'MaxPool1', sz: dim('16×16×32'), pm: showAns ? '0 params' : '' },
      { x: 465, w: 36, h: 64,  d: 24, f: '#d1fae5', t: '#ecfdf5', sd: '#a7f3d0', st: '#059669', name: 'Conv2',    sz: dim('16×16×32'), pm: showAns ? '9,248 params' : '' },
      { x: 605, w: 28, h: 42,  d: 24, f: '#fef3c7', t: '#fffbeb', sd: '#fde68a', st: '#d97706', name: 'MaxPool2', sz: dim('8×8×32'),  pm: showAns ? 'Tổng: 10,144' : '' }
    ];
    const arrows = [
      [85,  170, 'Conv1', '3×3, P=1, S=1', '32 filters'],
      [238, 320, 'Pool1', '2×2, P=0, S=2', ''],
      [380, 460, 'Conv2', '3×3, P=1, S=1', '32 filters'],
      [520, 600, 'Pool2', '2×2, P=0, S=2', '']
    ];
    blocks.forEach((b) => {
      s += box3d(b.x, 165, b.w, b.h, b.d, b.f, b.t, b.sd, b.st);
      const cx = b.x + b.w / 2;
      s += `<text x="${cx}" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="${b.st}">${b.name}</text>`;
      s += `<text x="${cx}" y="198" text-anchor="middle" font-size="9.5" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">${b.sz}</text>`;
      if (b.pm) s += `<text x="${cx}" y="212" text-anchor="middle" font-size="9" font-weight="700" fill="#4f46e5">${b.pm}</text>`;
    });
    arrows.forEach(([x1, x2, nm, spec, flt]) => {
      const mx = (x1 + x2) / 2;
      s += `<line x1="${x1}" y1="120" x2="${x2}" y2="120" stroke="#64748b" stroke-width="1.6" marker-end="url(#${pid}a)" />`;
      s += `<text x="${mx}" y="102" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">${nm}</text>`;
      s += `<text x="${mx}" y="113" text-anchor="middle" font-size="8.6" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">${spec}</text>`;
      if (flt) s += `<text x="${mx}" y="133" text-anchor="middle" font-size="8.6" font-family="monospace" class="fill-slate-500 dark:fill-slate-400">${flt}</text>`;
    });
    return wrapFigure(s, 710, 228, 'Sơ đồ chuỗi 4 tầng tích chập và gộp CNN', 'max-w-2xl');
  }

  // Hàm dựng BT 6.4 đồ thị Train vs Val Error theo Epoch
  function buildM6Ex4(showZones) {
    const m = makeMapper(0, 32, 0, 44, 58, 595, 225, 32);
    const epochs = [1, 5, 10, 15, 20, 25, 30];
    const tr = [38.0, 19.5, 10.2, 5.8, 2.6, 1.4, 0.9];
    const va = [39.2, 20.8, 12.1, 8.2, 10.5, 14.8, 19.4];
    let s = `<defs>${arrowDef(`ex-m6-3-${showZones ? 's' : 'p'}-ax`, '#64748b')}</defs>`;
    if (showZones) {
      s += `<rect x="${m.x(1)}" y="${m.pyTop}" width="${m.x(10) - m.x(1)}" height="${m.pyBottom - m.pyTop}" fill="#e0f2fe" fill-opacity="0.35" />`;
      s += `<rect x="${m.x(15)}" y="${m.pyTop}" width="${m.x(30) - m.x(15)}" height="${m.pyBottom - m.pyTop}" fill="#fee2e2" fill-opacity="0.35" />`;
    }
    s += drawAxes(m, 5, 10, 'Epoch', 'Error (%)', `ex-m6-3-${showZones ? 's' : 'p'}-ax`);
    const trPts = epochs.map((e, i) => `${m.x(e)},${m.y(tr[i])}`).join(' L ');
    const vaPts = epochs.map((e, i) => `${m.x(e)},${m.y(va[i])}`).join(' L ');
    s += `<path d="M ${trPts}" fill="none" stroke="#2563eb" stroke-width="2.3" />`;
    s += `<path d="M ${vaPts}" fill="none" stroke="#ef4444" stroke-width="2.3" />`;
    epochs.forEach((e, i) => {
      s += `<circle cx="${m.x(e)}" cy="${m.y(tr[i])}" r="4" fill="#2563eb" />`;
      s += `<circle cx="${m.x(e)}" cy="${m.y(va[i])}" r="4" fill="#ef4444" />`;
    });
    if (showZones) {
      s += `<line x1="${m.x(15)}" y1="${m.pyTop}" x2="${m.x(15)}" y2="${m.pyBottom}" stroke="#059669" stroke-width="1.8" stroke-dasharray="5 3" />`;
      s += `<text x="${m.x(5.5)}" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">Underfitting ban đầu</text>`;
      s += `<text x="${m.x(15)}" y="${m.y(8.2) + 16}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">Early Stopping (8.2%)</text>`;
      s += `<text x="${m.x(22.5)}" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Overfitting (Val tăng)</text>`;
    }
    s += `<rect x="435" y="18" width="160" height="40" rx="5" class="fill-slate-50 dark:fill-slate-900" stroke="#cbd5e1" stroke-width="1" />`;
    s += `<line x1="445" y1="31" x2="465" y2="31" stroke="#2563eb" stroke-width="2.2" /><text x="472" y="34" font-size="10" class="fill-slate-700 dark:fill-slate-200">Train Error (%)</text>`;
    s += `<line x1="445" y1="47" x2="465" y2="47" stroke="#ef4444" stroke-width="2.2" /><text x="472" y="50" font-size="10" class="fill-slate-700 dark:fill-slate-200">Validation Error (%)</text>`;
    return wrapFigure(s, 640, 260, 'Đường cong Train Error và Validation Error qua 30 Epoch');
  }

  const BUILDERS = {
    'module-1': {
      0: {
        problem: () => buildM1Ex1(false),
        solution: () => buildM1Ex1(true)
      },
      1: {
        problem: () => {
          const pid = 'ex-m1-1-p-';
          const m1 = makeMapper(0, 6, 0, 7, 48, 285, 225, 32);
          const m2 = makeMapper(-3, 3, -3, 3, 365, 595, 225, 32);
          let s = `<defs>${arrowDef(`${pid}a`, '#64748b')}${arrowDef(`${pid}v`, '#10b981')}</defs>`;
          s += `<text x="166" y="18" text-anchor="middle" font-size="11" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Dữ liệu gốc X &amp; Tâm mẫu μ = (3, 4)</text>`;
          s += `<text x="480" y="18" text-anchor="middle" font-size="11" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Quy tâm X_tilde &amp; Thành phần chính v₁</text>`;
          s += drawAxes(m1, 1, 1, 'x₁', 'x₂', `${pid}a`);
          s += drawAxes(m2, 1, 1, 'x̃₁', 'x̃₂', `${pid}a`);
          s += `<line x1="${m1.x(0.5)}" y1="${m1.y(1.5)}" x2="${m1.x(5.5)}" y2="${m1.y(6.5)}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 3" />`;
          [[1,2],[3,4],[5,6]].forEach(([x,y]) => {
            s += `<circle cx="${m1.x(x)}" cy="${m1.y(y)}" r="4.8" fill="#4f46e5" stroke="#fff" stroke-width="1.4" />`;
            s += `<text x="${m1.x(x) + 8}" y="${m1.y(y) + 4}" font-size="9.5" font-family="monospace" class="fill-slate-700 dark:fill-slate-200">(${x},${y})</text>`;
          });
          s += `<circle cx="${m1.x(3)}" cy="${m1.y(4)}" r="6" fill="none" stroke="#f59e0b" stroke-width="2" />`;
          s += `<line x1="${m2.x(0)}" y1="${m2.y(0)}" x2="${m2.x(1.6)}" y2="${m2.y(1.6)}" stroke="#10b981" stroke-width="2.4" marker-end="url(#${pid}v)" />`;
          s += `<text x="${m2.x(1.5) + 6}" y="${m2.y(1.5) - 6}" font-size="10" font-weight="700" fill="#059669">v₁ (100% Var)</text>`;
          [[-2,-2],[0,0],[2,2]].forEach(([x,y]) => {
            s += `<circle cx="${m2.x(x)}" cy="${m2.y(y)}" r="4.5" fill="#4f46e5" stroke="#fff" stroke-width="1.3" />`;
          });
          return wrapFigure(s, 635, 255, 'Chuẩn hóa tâm dữ liệu và hướng thành phần chính v1');
        }
      },
      2: {
        problem: () => {
          const pid = 'ex-m1-2-p-';
          const m1 = makeMapper(-2.1, 2.1, -2.5, 4.5, 48, 290, 225, 34);
          const m2 = makeMapper(-0.2, 4.2, -2.5, 4.5, 365, 600, 225, 34);
          let s = `<defs>${arrowDef(`${pid}a`, '#64748b')}</defs>`;
          s += `<text x="169" y="18" text-anchor="middle" font-size="11" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Mặt cắt theo x (y = 2): g(x) = x³ - 3x + 1</text>`;
          s += `<text x="482" y="18" text-anchor="middle" font-size="11" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Mặt cắt theo y (x = 1): h(y) = y² - 4y + 3</text>`;
          s += drawAxes(m1, 1, 1, 'x', 'f', `${pid}a`);
          s += drawAxes(m2, 1, 1, 'y', 'f', `${pid}a`);
          s += `<path d="${samplePath((x) => x ** 3 - 3 * x + 1, -2.0, 2.0, 60, m1)}" fill="none" stroke="#4f46e5" stroke-width="2.2" />`;
          s += `<path d="${samplePath((y) => y ** 2 - 4 * y + 3, 0.0, 4.0, 50, m2)}" fill="none" stroke="#10b981" stroke-width="2.2" />`;
          s += `<circle cx="${m1.x(-1)}" cy="${m1.y(3)}" r="5" fill="#ef4444" /><text x="${m1.x(-1)}" y="${m1.y(3) - 8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">P₂(-1,2) Yên ngựa</text>`;
          s += `<circle cx="${m1.x(1)}" cy="${m1.y(-1)}" r="5" fill="#10b981" /><text x="${m1.x(1)}" y="${m1.y(-1) + 15}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">P₁(1,2) Cực tiểu</text>`;
          s += `<circle cx="${m2.x(2)}" cy="${m2.y(-1)}" r="5" fill="#10b981" /><text x="${m2.x(2)}" y="${m2.y(-1) + 15}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">Đáy y = 2 (H₂₂ = 2 &gt; 0)</text>`;
          return wrapFigure(s, 635, 255, 'Phân loại điểm cực tiểu cục bộ và điểm yên ngựa theo hai lát cắt');
        }
      }
    },

    'module-2': {
      0: {
        problem: () => {
          const m = makeMapper(1, 8, 1, 4, 58, 560, 225, 28);
          let s = `<defs>${arrowDef('ex-m2-0-p-a', '#64748b')}</defs>`;
          s += `<text x="310" y="18" text-anchor="middle" font-size="11.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Dữ liệu Giá nhà (3 căn hộ) &amp; Điểm cần dự đoán x = 6 (60 m²)</text>`;
          s += drawAxes(m, 1, 0.5, 'x (chục m²)', 'y (tỷ)', 'ex-m2-0-p-a');
          [[3, 1.5], [5, 2.6], [7, 3.4]].forEach(([x, y]) => {
            s += `<circle cx="${m.x(x)}" cy="${m.y(y)}" r="5.2" fill="#4f46e5" stroke="#fff" stroke-width="1.5" />`;
            s += `<text x="${m.x(x) + 8}" y="${m.y(y) - 6}" font-size="10" font-family="monospace" font-weight="600" class="fill-slate-700 dark:fill-slate-200">(${x}, ${y})</text>`;
          });
          s += `<line x1="${m.x(6)}" y1="${m.pyBottom}" x2="${m.x(6)}" y2="${m.y(3.3)}" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="4 3" />`;
          s += `<text x="${m.x(6)}" y="${m.y(3.3) - 6}" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">x = 6 → ŷ = ?</text>`;
          return wrapFigure(s, 600, 255, 'Dữ liệu giá nhà 3 mẫu và mốc x=6 cần dự đoán');
        },
        solution: () => {
          const m = makeMapper(1, 8, 1, 4, 58, 560, 225, 28);
          const f = (x) => 0.475 * x + 0.125;
          let s = `<defs>${arrowDef('ex-m2-0-s-a', '#64748b')}</defs>`;
          s += `<text x="310" y="18" text-anchor="middle" font-size="11.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Đường hồi quy ŷ = 0.475x + 0.125 &amp; Dự đoán tại x = 6 (2.975 tỷ)</text>`;
          s += drawAxes(m, 1, 0.5, 'x (chục m²)', 'y (tỷ)', 'ex-m2-0-s-a');
          s += `<line x1="${m.x(2)}" y1="${m.y(f(2))}" x2="${m.x(7.6)}" y2="${m.y(f(7.6))}" stroke="#10b981" stroke-width="2.4" />`;
          [[3, 1.5], [5, 2.6], [7, 3.4]].forEach(([x, y]) => {
            s += `<line x1="${m.x(x)}" y1="${m.y(y)}" x2="${m.x(x)}" y2="${m.y(f(x))}" stroke="#ef4444" stroke-width="1.8" />`;
            s += `<circle cx="${m.x(x)}" cy="${m.y(y)}" r="5" fill="#4f46e5" stroke="#fff" stroke-width="1.5" />`;
          });
          s += `<circle cx="${m.x(6)}" cy="${m.y(f(6))}" r="5.5" fill="#f59e0b" stroke="#fff" stroke-width="1.5" />`;
          s += `<text x="${m.x(6) - 8}" y="${m.y(f(6)) - 10}" text-anchor="end" font-size="10" font-weight="700" fill="#d97706">ŷ(6) = 2.975 tỷ</text>`;
          return wrapFigure(s, 600, 255, 'Đường hồi quy Normal Equation và phần dư');
        }
      },
      1: {
        problem: () => {
          const m1 = makeMapper(0, 10, 0, 12, 46, 305, 225, 32);
          const m2 = makeMapper(-5, 5, 0, 1.1, 365, 600, 225, 32);
          let s = `<defs>${arrowDef('ex-m2-1-p-a', '#64748b')}</defs>`;
          s += `<text x="175" y="18" text-anchor="middle" font-size="11" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Sinh viên A(4, 7) trong không gian (x₁, x₂)</text>`;
          s += `<text x="482" y="18" text-anchor="middle" font-size="11" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Hàm kích hoạt Sigmoid σ(z)</text>`;
          s += drawAxes(m1, 2, 2, 'x₁ (giờ)', 'x₂ (đqt)', 'ex-m2-1-p-a');
          s += drawAxes(m2, 2, 0.25, 'z', 'σ(z)', 'ex-m2-1-p-a');
          s += `<circle cx="${m1.x(4)}" cy="${m1.y(7)}" r="5.5" fill="#10b981" stroke="#fff" stroke-width="1.5" />`;
          s += `<text x="${m1.x(4) + 8}" y="${m1.y(7) - 6}" font-size="10" font-weight="700" fill="#059669">SV A (4, 7)</text>`;
          s += `<path d="${samplePath((z) => 1 / (1 + Math.exp(-z)), -4.8, 4.8, 60, m2)}" fill="none" stroke="#4f46e5" stroke-width="2.3" />`;
          s += `<line x1="${m2.x(-5)}" y1="${m2.y(0.5)}" x2="${m2.x(5)}" y2="${m2.y(0.5)}" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="4 3" />`;
          s += `<text x="${m2.x(-4.5)}" y="${m2.y(0.5) - 5}" font-size="9.5" fill="#d97706">Ngưỡng 0.5 (z=0)</text>`;
          return wrapFigure(s, 635, 255, 'Vị trí sinh viên A và hàm Sigmoid');
        },
        solution: () => {
          const m1 = makeMapper(0, 10, 0, 12, 46, 305, 225, 32);
          const m2 = makeMapper(-5, 5, 0, 1.1, 365, 600, 225, 32);
          let s = `<defs>${arrowDef('ex-m2-1-s-a', '#64748b')}</defs>`;
          s += `<text x="175" y="18" text-anchor="middle" font-size="11" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Biên 0.8x₁ + 0.5x₂ - 5.2 = 0</text>`;
          s += `<text x="482" y="18" text-anchor="middle" font-size="11" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Tại z = 1.5 ⇒ ŷ = 0.8176</text>`;
          s += drawAxes(m1, 2, 2, 'x₁', 'x₂', 'ex-m2-1-s-a');
          s += drawAxes(m2, 2, 0.25, 'z', 'σ(z)', 'ex-m2-1-s-a');
          s += `<line x1="${m1.x(0)}" y1="${m1.y(10.4)}" x2="${m1.x(6.5)}" y2="${m1.y(0)}" stroke="#dc2626" stroke-width="2.2" />`;
          s += `<circle cx="${m1.x(4)}" cy="${m1.y(7)}" r="5.5" fill="#10b981" stroke="#fff" stroke-width="1.5" />`;
          s += `<text x="${m1.x(4) + 8}" y="${m1.y(7) - 4}" font-size="9.5" font-weight="700" fill="#059669">SV A (Đỗ: z=1.5&gt;0)</text>`;
          s += `<text x="${m1.x(1.6)}" y="${m1.y(2)}" font-size="9.5" font-weight="600" fill="#dc2626">Miền Trượt</text>`;
          s += `<text x="${m1.x(5.8)}" y="${m1.y(9.5)}" font-size="9.5" font-weight="600" fill="#059669">Miền Đỗ</text>`;
          s += `<path d="${samplePath((z) => 1 / (1 + Math.exp(-z)), -4.8, 4.8, 60, m2)}" fill="none" stroke="#4f46e5" stroke-width="2.3" />`;
          s += `<circle cx="${m2.x(1.5)}" cy="${m2.y(0.8176)}" r="5" fill="#10b981" stroke="#fff" stroke-width="1.4" />`;
          s += `<line x1="${m2.x(1.5)}" y1="${m2.y(0)}" x2="${m2.x(1.5)}" y2="${m2.y(0.8176)}" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 2" />`;
          s += `<text x="${m2.x(1.5)}" y="${m2.y(0.8176) - 8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">(1.5, 0.818)</text>`;
          return wrapFigure(s, 635, 255, 'Đường biên quyết định và xác suất Sigmoid của SV A');
        }
      },
      2: {
        problem: () => {
          // Hình chiếu 2.5D của 4 điểm (x1, x2) -> y trên mặt phẳng x1, x2
          const proj = (x1, x2, y) => [170 + x1 * 95 + x2 * 48, 225 - x2 * 34 - y * 17];
          const p00 = proj(0, 0, 0), p20 = proj(2, 0, 0), p02 = proj(0, 2, 0), p22 = proj(2, 2, 0);
          const pts = [[0, 0, 1], [2, 0, 5], [0, 2, 2], [2, 2, 8]];
          let s = `<defs>${arrowDef('ex-m2-2-p-a', '#64748b')}</defs>`;
          s += `<text x="300" y="20" text-anchor="middle" font-size="11.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">4 mẫu trong không gian (x₁, x₂, y) &amp; Mặt phẳng hồi quy ŷ = θ₀ + θ₁x₁ + θ₂x₂</text>`;
          s += `<polygon points="${p00} ${p20} ${p22} ${p02}" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2" />`;
          // Mặt phẳng hồi quy y_hat = [0.5, 5.5, 2.5, 7.5]
          const h00 = proj(0,0,0.5), h20 = proj(2,0,5.5), h02 = proj(0,2,2.5), h22 = proj(2,2,7.5);
          s += `<polygon points="${h00} ${h20} ${h22} ${h02}" fill="#10b981" fill-opacity="0.22" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 2" />`;
          pts.forEach(([x1, x2, y]) => {
            const b = proj(x1, x2, 0), t = proj(x1, x2, y);
            s += `<line x1="${b[0]}" y1="${b[1]}" x2="${t[0]}" y2="${t[1]}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2" />`;
            s += `<circle cx="${t[0]}" cy="${t[1]}" r="5.2" fill="#4f46e5" stroke="#fff" stroke-width="1.4" />`;
            s += `<text x="${t[0] + 8}" y="${t[1] + 4}" font-size="10" font-family="monospace" font-weight="700" class="fill-slate-700 dark:fill-slate-200">(${x1},${x2})→y=${y}</text>`;
          });
          s += `<text x="${p20[0] + 10}" y="${p20[1] + 5}" font-size="10.5" font-weight="700" class="fill-slate-600 dark:fill-slate-300">x₁</text>`;
          s += `<text x="${p02[0] - 20}" y="${p02[1] - 4}" font-size="10.5" font-weight="700" class="fill-slate-600 dark:fill-slate-300">x₂</text>`;
          return wrapFigure(s, 600, 255, 'Hình chiếu 3D của 4 mẫu dữ liệu và mặt phẳng hồi quy đa biến');
        }
      }
    },

    'module-3': {
      0: {
        problem: () => {
          const words = ['free', 'win', 'money', 'project', 'meeting'];
          const spam = [3, 2, 2, 0, 1];
          const ham  = [0, 0, 1, 3, 3];
          const m = makeMapper(0, 5, 0, 3.6, 52, 560, 225, 36);
          let s = `<text x="310" y="20" text-anchor="middle" font-size="11.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Tần suất từ khóa trong Spam vs. Ham (Email thử: "free project")</text>`;
          s += `<rect x="52" y="36" width="508" height="189" fill="none" stroke="#cbd5e1" stroke-width="1" />`;
          [0, 1, 2, 3].forEach((v) => {
            s += `<line x1="52" y1="${m.y(v)}" x2="560" y2="${m.y(v)}" stroke="#e2e8f0" stroke-width="0.7" stroke-dasharray="3 3" />`;
            s += `<text x="45" y="${m.y(v) + 4}" text-anchor="end" font-size="10" font-family="monospace" class="fill-slate-500 dark:fill-slate-400">${v}</text>`;
          });
          words.forEach((w, i) => {
            const cx = m.x(i + 0.5);
            const isTest = w === 'free' || w === 'project';
            if (isTest) s += `<rect x="${cx - 42}" y="40" width="84" height="185" rx="4" fill="#fef3c7" fill-opacity="0.35" />`;
            const hs = m.pyBottom - m.y(spam[i]);
            const hh = m.pyBottom - m.y(ham[i]);
            if (hs > 0) s += `<rect x="${cx - 28}" y="${m.y(spam[i])}" width="24" height="${hs}" rx="2" fill="#ef4444" />`;
            if (hh > 0) s += `<rect x="${cx + 4}" y="${m.y(ham[i])}" width="24" height="${hh}" rx="2" fill="#10b981" />`;
            s += `<text x="${cx - 16}" y="${m.y(spam[i]) - 4}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">${spam[i] === 0 ? '0*' : spam[i]}</text>`;
            s += `<text x="${cx + 16}" y="${m.y(ham[i]) - 4}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">${ham[i] === 0 ? '0*' : ham[i]}</text>`;
            s += `<text x="${cx}" y="243" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="${isTest ? '700' : '500'}" class="fill-slate-700 dark:fill-slate-200">${w}</text>`;
          });
          s += `<rect x="370" y="42" width="182" height="52" rx="6" class="fill-white dark:fill-slate-900" stroke="#cbd5e1" stroke-width="1" />`;
          s += `<rect x="380" y="52" width="10" height="10" fill="#ef4444" /><text x="396" y="61" font-size="9.5" class="fill-slate-700 dark:fill-slate-200">Spam (N=8)</text>`;
          s += `<rect x="468" y="52" width="10" height="10" fill="#10b981" /><text x="484" y="61" font-size="9.5" class="fill-slate-700 dark:fill-slate-200">Ham (N=7)</text>`;
          s += `<text x="380" y="81" font-size="9.2" fill="#d97706">0*: cần Laplace (α=1, |V|=5)</text>`;
          return wrapFigure(s, 600, 260, 'Biểu đồ tần suất từ khóa lọc email Spam bằng Multinomial Naive Bayes');
        }
      },
      1: {
        problem: () => {
          const m = makeMapper(0, 5, 0, 4.5, 58, 430, 230, 28);
          let s = `<defs>${arrowDef('ex-m3-1-p-a', '#64748b')}</defs>`;
          s += drawAxes(m, 1, 1, 'x₁', 'x₂', 'ex-m3-1-p-a');
          s += `<circle cx="${m.x(1)}" cy="${m.y(1)}" r="6" fill="#ef4444" stroke="#fff" stroke-width="1.5" /><text x="${m.x(1) + 9}" y="${m.y(1) + 4}" font-size="10" font-weight="700" fill="#dc2626">A(1,1) [y=-1]</text>`;
          s += `<circle cx="${m.x(3)}" cy="${m.y(3)}" r="6" fill="#10b981" stroke="#fff" stroke-width="1.5" /><text x="${m.x(3) - 8}" y="${m.y(3) - 9}" text-anchor="end" font-size="10" font-weight="700" fill="#059669">B(3,3) [y=+1]</text>`;
          s += `<circle cx="${m.x(4)}" cy="${m.y(3)}" r="6" fill="#10b981" stroke="#fff" stroke-width="1.5" /><text x="${m.x(4) + 8}" y="${m.y(3) + 14}" font-size="10" font-weight="700" fill="#059669">C(4,3) [y=+1]</text>`;
          s += `<rect x="448" y="36" width="168" height="82" rx="7" class="fill-slate-50 dark:fill-slate-900" stroke="#cbd5e1" stroke-width="1" />`;
          s += `<text x="460" y="57" font-size="10.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Hard-Margin SVM</text>`;
          s += `<text x="460" y="77" font-size="10" class="fill-slate-600 dark:fill-slate-300">Tìm siêu phẳng wᵀx + b = 0</text>`;
          s += `<text x="460" y="96" font-size="10" class="fill-slate-600 dark:fill-slate-300">và độ rộng lề cực đại γ</text>`;
          return wrapFigure(s, 630, 260, 'Vị trí 3 điểm A, B, C của bài toán Hard-Margin SVM');
        },
        solution: () => {
          const m = makeMapper(0, 5, 0, 4.5, 58, 430, 230, 28);
          let s = `<defs>${arrowDef('ex-m3-1-s-a', '#64748b')}${arrowDef('ex-m3-1-s-g', '#f59e0b')}</defs>`;
          s += drawAxes(m, 1, 1, 'x₁', 'x₂', 'ex-m3-1-s-a');
          // Biên wᵀx+b = ±1: x1+x2=2 (0,2)->(2,0) và x1+x2=6 (1.5,4.5)->(5,1)
          s += `<line x1="${m.x(0)}" y1="${m.y(2)}" x2="${m.x(2)}" y2="${m.y(0)}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 3" />`;
          s += `<line x1="${m.x(1.5)}" y1="${m.y(4.5)}" x2="${m.x(5)}" y2="${m.y(1)}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 3" />`;
          // Siêu phẳng tối ưu x1+x2-4=0: (0,4)->(4,0)
          s += `<line x1="${m.x(0)}" y1="${m.y(4)}" x2="${m.x(4)}" y2="${m.y(0)}" stroke="#4f46e5" stroke-width="2.5" />`;
          // Mũi tên độ rộng lề giữa A(1,1) và B(3,3)
          s += `<line x1="${m.x(1)}" y1="${m.y(1)}" x2="${m.x(3)}" y2="${m.y(3)}" stroke="#f59e0b" stroke-width="1.8" marker-start="url(#ex-m3-1-s-g)" marker-end="url(#ex-m3-1-s-g)" />`;
          s += `<text x="${m.x(2.1)}" y="${m.y(2.1) + 14}" font-size="10" font-weight="700" fill="#d97706">γ = 2√2 ≈ 2.83</text>`;
          // Support vectors khoanh vàng
          [[1, 1, '#ef4444', 'A(1,1) SV'], [3, 3, '#10b981', 'B(3,3) SV']].forEach(([x, y, c, t]) => {
            s += `<circle cx="${m.x(x)}" cy="${m.y(y)}" r="9.5" fill="none" stroke="#f59e0b" stroke-width="2" />`;
            s += `<circle cx="${m.x(x)}" cy="${m.y(y)}" r="5.5" fill="${c}" stroke="#fff" stroke-width="1.4" />`;
            s += `<text x="${m.x(x) + 12}" y="${m.y(y) - 6}" font-size="9.5" font-weight="700" fill="${c}">${t}</text>`;
          });
          s += `<circle cx="${m.x(4)}" cy="${m.y(3)}" r="5.5" fill="#10b981" stroke="#fff" stroke-width="1.4" />`;
          s += `<text x="${m.x(4) + 8}" y="${m.y(3) + 14}" font-size="9.5" class="fill-slate-600 dark:fill-slate-300">C(4,3) ngoài lề</text>`;
          s += `<rect x="448" y="36" width="168" height="92" rx="7" class="fill-slate-50 dark:fill-slate-900" stroke="#cbd5e1" stroke-width="1" />`;
          s += `<text x="460" y="57" font-size="10.5" font-weight="700" fill="#4f46e5">x₁ + x₂ - 4 = 0</text>`;
          s += `<text x="460" y="77" font-size="10" class="fill-slate-600 dark:fill-slate-300">w = [0.5, 0.5]ᵀ, b = -2</text>`;
          s += `<text x="460" y="97" font-size="10" fill="#d97706">Margin γ = 2 / ||w||₂ = 2√2</text>`;
          return wrapFigure(s, 630, 260, 'Siêu phẳng SVM tối ưu, hai biên lề và hai Support Vectors A, B');
        }
      },
      2: {
        problem: () => {
          const pid = 'ex-m3-2-p-';
          const m1 = makeMapper(-1, 8, 0, 0.45, 44, 300, 222, 34);
          const m2 = makeMapper(0, 11, 0, 0.45, 358, 610, 222, 34);
          let s = `<defs>${arrowDef(`${pid}a`, '#64748b')}</defs>`;
          s += `<text x="172" y="18" text-anchor="middle" font-size="10.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Đặc trưng x₁ = 3: N(2,1) vs. N(5,1)</text>`;
          s += `<text x="484" y="18" text-anchor="middle" font-size="10.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Đặc trưng x₂ = 4: N(3,1) vs. N(6,4)</text>`;
          s += drawAxes(m1, 2, 0.1, 'x₁', 'P', `${pid}a`);
          s += drawAxes(m2, 2, 0.1, 'x₂', 'P', `${pid}a`);
          s += `<path d="${samplePath((x) => normalPdf(x, 2, 1), -0.8, 7.8, 70, m1)}" fill="none" stroke="#2563eb" stroke-width="2.2" />`;
          s += `<path d="${samplePath((x) => normalPdf(x, 5, 1), -0.8, 7.8, 70, m1)}" fill="none" stroke="#ef4444" stroke-width="2.2" />`;
          s += `<line x1="${m1.x(3)}" y1="${m1.pyBottom}" x2="${m1.x(3)}" y2="${m1.y(0.32)}" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3" />`;
          s += `<circle cx="${m1.x(3)}" cy="${m1.y(normalPdf(3,2,1))}" r="4.2" fill="#2563eb" />`;
          s += `<circle cx="${m1.x(3)}" cy="${m1.y(normalPdf(3,5,1))}" r="4.2" fill="#ef4444" />`;
          s += `<path d="${samplePath((x) => normalPdf(x, 3, 1), 0.2, 10.8, 70, m2)}" fill="none" stroke="#2563eb" stroke-width="2.2" />`;
          s += `<path d="${samplePath((x) => normalPdf(x, 6, 4), 0.2, 10.8, 70, m2)}" fill="none" stroke="#ef4444" stroke-width="2.2" />`;
          s += `<line x1="${m2.x(4)}" y1="${m2.pyBottom}" x2="${m2.x(4)}" y2="${m2.y(0.32)}" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3" />`;
          s += `<circle cx="${m2.x(4)}" cy="${m2.y(normalPdf(4,3,1))}" r="4.2" fill="#2563eb" />`;
          s += `<circle cx="${m2.x(4)}" cy="${m2.y(normalPdf(4,6,4))}" r="4.2" fill="#ef4444" />`;
          s += `<text x="320" y="250" text-anchor="middle" font-size="10" class="fill-slate-600 dark:fill-slate-300">Xanh: Lớp y = 0 | Đỏ: Lớp y = 1 | Vạch đứt: Điểm kiểm thử x = (3, 4)</text>`;
          return wrapFigure(s, 640, 260, 'Mật độ xác suất Gaussian Naive Bayes trên 2 đặc trưng');
        }
      }
    },

    'module-4': {
      0: {
        problem: () => drawMlp221('ex-m4-0-p-', {
          title: 'Kiến trúc MLP 2 → 2 → 1 giải bài toán phi tuyến XOR',
          hidHdr: 'Tầng ẩn (Step / ReLU)',
          outHdr: 'Ngõ ra (AND)',
          w1: [['+1 / +1', '+1 / +1'], ['-1 / +1', '-1 / +1']],
          w2: ['+1 / +1', '+1 / -2'],
          b1: ['OR: -0.5 | 0', 'NAND: +1.5 | -1'],
          b2: 'AND: -1.5 | 0',
          inNodes: [['x₁', '∈{0,1}'], ['x₂', '∈{0,1}']],
          hidNodes: [['h₁', 'OR/ReLU'], ['h₂', 'NAND/ReLU']],
          outNode: ['ŷ', 'x₁⊕x₂']
        }),
        solution: () => {
          const m = makeMapper(-0.3, 1.4, -0.3, 1.4, 58, 340, 225, 32);
          let s = `<defs>${arrowDef('ex-m4-0-s-a', '#64748b')}</defs>`;
          s += `<text x="315" y="18" text-anchor="middle" font-size="11" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Không gian ẩn (h₁, h₂) biến XOR thành khả tách tuyến tính</text>`;
          s += drawAxes(m, 0.5, 0.5, 'h₁ (OR)', 'h₂ (NAND)', 'ex-m4-0-s-a');
          s += `<line x1="${m.x(0.3)}" y1="${m.y(1.2)}" x2="${m.x(1.3)}" y2="${m.y(0.2)}" stroke="#4f46e5" stroke-width="2.2" />`;
          s += `<circle cx="${m.x(0)}" cy="${m.y(1)}" r="6" fill="#ef4444" /><text x="${m.x(0) + 9}" y="${m.y(1) - 6}" font-size="9.5" fill="#dc2626">(0,0)→h=(0,1) [0]</text>`;
          s += `<circle cx="${m.x(1)}" cy="${m.y(0)}" r="6" fill="#ef4444" /><text x="${m.x(1) - 6}" y="${m.y(0) - 9}" text-anchor="end" font-size="9.5" fill="#dc2626">(1,1)→h=(1,0) [0]</text>`;
          s += `<circle cx="${m.x(1)}" cy="${m.y(1)}" r="6.5" fill="#10b981" stroke="#fff" stroke-width="1.5" /><text x="${m.x(1) + 9}" y="${m.y(1) + 4}" font-size="9.5" font-weight="700" fill="#059669">(0,1),(1,0)→h=(1,1) [1]</text>`;
          s += `<rect x="365" y="45" width="235" height="90" rx="7" class="fill-slate-50 dark:fill-slate-900" stroke="#cbd5e1" stroke-width="1" />`;
          s += `<text x="378" y="68" font-size="10.5" font-weight="700" fill="#4f46e5">Đường biên: h₁ + h₂ - 1.5 = 0</text>`;
          s += `<text x="378" y="88" font-size="10" class="fill-slate-600 dark:fill-slate-300">Hai điểm (0,1) &amp; (1,0) chập vào (1,1)</text>`;
          s += `<text x="378" y="108" font-size="10" fill="#059669">Tách gọn khỏi h=(0,1) và h=(1,0)!</text>`;
          return wrapFigure(s, 620, 255, 'Không gian ẩn (h1, h2) tách biệt tuyến tính cổng XOR');
        }
      },
      1: {
        problem: () => buildM4Ex2(false),
        solution: () => buildM4Ex2(true)
      },
      2: {
        problem: () => drawMlp221('ex-m4-2-p-', {
          title: 'Lan truyền tiến (Forward Pass) mạng MLP 2 → 2 → 1 (ReLU → Sigmoid)',
          hidHdr: 'Tầng ẩn (ReLU)',
          outHdr: 'Đầu ra (Sigmoid)',
          w1: [['0.5', '-0.5'], ['1.0', '0.5']],
          w2: ['1.0', '0.8'],
          b1: ['b₁=+0.2', 'b₂=-1.0'],
          b2: 'b^[2]=-0.2',
          inNodes: [['x₁', '= 1'], ['x₂', '= 2']],
          hidNodes: [['a₁⁽¹⁾', 'ReLU'], ['a₂⁽¹⁾', 'ReLU']],
          outNode: ['ŷ', 'σ(z^[2])']
        })
      },
      3: {
        problem: () => drawMlp221('ex-m4-3-p-', {
          title: 'Sơ đồ mạng MLP 2 → 2 → 1 cho bài tập Lan truyền ngược (η = 0.5)',
          hidHdr: 'Tầng ẩn (ReLU)',
          outHdr: 'Đầu ra (Sigmoid)',
          w1: [['0.5', '0.5'], ['-1.0', '0.2']],
          w2: ['0.4', '-0.5'],
          b1: ['b₁=0', 'b₂=0'],
          b2: 'b^[2]=-0.6',
          inNodes: [['x₁', '= 1'], ['x₂', '= 2']],
          hidNodes: [['a₁⁽¹⁾', 'ReLU'], ['a₂⁽¹⁾', 'ReLU']],
          outNode: ['ŷ', 'y = 1'],
          backNote: 'Backprop: δ^[2] → δ^[1] → ∇W^[1], ∇b^[1]'
        }),
        solution: () => drawMlp221('ex-m4-3-s-', {
          title: 'Kết quả Backprop: Nhánh dưới bị khóa ReLU′(z₂ = -0.6) = 0',
          hidHdr: 'Tầng ẩn (Đạo hàm ReLU)',
          outHdr: 'Loss: 0.693 → 0.246',
          w1: [['0.5→0.6', '0.5→0.7'], ['-1.0', '0.2']],
          w2: ['0.4→0.775', '-0.5'],
          b1: ['δ₁=-0.2', 'δ₂=0 (Khóa)'],
          b2: 'δ^[2]=-0.5',
          inNodes: [['x₁', '= 1'], ['x₂', '= 2']],
          hidNodes: [['z₁=1.5', 'a₁=1.5'], ['z₂=-0.6', 'a₂=0']],
          outNode: ['ŷ=0.5', '→0.782'],
          deadHid: true,
          backNote: 'Nhánh dưới δ₂=0 (không cập nhật W₂*, b₂)'
        })
      }
    },

    'module-5': {
      0: {
        problem: () => {
          const m = makeMapper(0, 7, 0, 6, 52, 430, 230, 28);
          let s = `<defs>${arrowDef('ex-m5-0-p-a', '#64748b')}</defs>`;
          s += drawAxes(m, 1, 1, 'x₁', 'x₂', 'ex-m5-0-p-a');
          [[1,1,'x₁(1,1)'], [2,1,'x₂(2,1)'], [5,4,'x₃(5,4)'], [6,5,'x₄(6,5)']].forEach(([x,y,t]) => {
            s += `<circle cx="${m.x(x)}" cy="${m.y(y)}" r="5" fill="#4f46e5" stroke="#fff" stroke-width="1.4" />`;
            s += `<text x="${m.x(x)}" y="${m.y(y) - 9}" text-anchor="middle" font-size="9.5" font-family="monospace" class="fill-slate-700 dark:fill-slate-200">${t}</text>`;
          });
          s += `<polygon points="${m.x(1)},${m.y(1)-9} ${m.x(1)+8},${m.y(1)+6} ${m.x(1)-8},${m.y(1)+6}" fill="none" stroke="#ef4444" stroke-width="2" />`;
          s += `<polygon points="${m.x(2)},${m.y(1)-9} ${m.x(2)+8},${m.y(1)+6} ${m.x(2)-8},${m.y(1)+6}" fill="none" stroke="#10b981" stroke-width="2" />`;
          s += `<rect x="448" y="36" width="168" height="82" rx="7" class="fill-slate-50 dark:fill-slate-900" stroke="#cbd5e1" stroke-width="1" />`;
          s += `<text x="460" y="57" font-size="10.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Khởi tạo K = 2</text>`;
          s += `<text x="460" y="77" font-size="10" fill="#dc2626">△ μ₁⁽⁰⁾ = (1, 1)</text>`;
          s += `<text x="460" y="97" font-size="10" fill="#059669">△ μ₂⁽⁰⁾ = (2, 1)</text>`;
          return wrapFigure(s, 630, 255, 'Dữ liệu 4 điểm và 2 tâm khởi tạo K-Means');
        },
        solution: () => {
          const m = makeMapper(0, 7, 0, 6, 52, 430, 230, 28);
          let s = `<defs>${arrowDef('ex-m5-0-s-a', '#64748b')}${arrowDef('ex-m5-0-s-m', '#f59e0b')}</defs>`;
          s += drawAxes(m, 1, 1, 'x₁', 'x₂', 'ex-m5-0-s-a');
          const mu2 = [4.333, 3.333];
          [[2,1], [5,4], [6,5]].forEach(([x,y]) => {
            s += `<line x1="${m.x(x)}" y1="${m.y(y)}" x2="${m.x(mu2[0])}" y2="${m.y(mu2[1])}" stroke="#10b981" stroke-width="1.3" stroke-dasharray="4 3" />`;
            s += `<circle cx="${m.x(x)}" cy="${m.y(y)}" r="5" fill="#10b981" stroke="#fff" stroke-width="1.3" />`;
          });
          s += `<circle cx="${m.x(1)}" cy="${m.y(1)}" r="5.5" fill="#ef4444" stroke="#fff" stroke-width="1.4" />`;
          s += `<line x1="${m.x(2)}" y1="${m.y(1)}" x2="${m.x(mu2[0])}" y2="${m.y(mu2[1])}" stroke="#f59e0b" stroke-width="2" marker-end="url(#ex-m5-0-s-m)" />`;
          s += `<circle cx="${m.x(mu2[0])}" cy="${m.y(mu2[1])}" r="6.5" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4" />`;
          s += `<text x="${m.x(mu2[0]) + 10}" y="${m.y(mu2[1]) + 4}" font-size="9.5" font-weight="700" fill="#d97706">μ₂⁽¹⁾(4.33, 3.33)</text>`;
          s += `<rect x="448" y="36" width="168" height="92" rx="7" class="fill-slate-50 dark:fill-slate-900" stroke="#cbd5e1" stroke-width="1" />`;
          s += `<text x="460" y="57" font-size="10.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Sau vòng lặp 1</text>`;
          s += `<text x="460" y="77" font-size="10" fill="#dc2626">Cụm 1: {x₁}, μ₁=(1,1)</text>`;
          s += `<text x="460" y="96" font-size="10" fill="#059669">Cụm 2: {x₂,x₃,x₄}</text>`;
          s += `<text x="460" y="114" font-size="10" fill="#4f46e5">WCSS⁽¹⁾ = 17.33</text>`;
          return wrapFigure(s, 630, 255, 'Cập nhật tâm cụm và đường nối WCSS sau vòng 1 K-Means');
        }
      },
      1: {
        problem: () => {
          const m = makeMapper(-3.5, 3.5, -3.5, 3.5, 58, 390, 232, 24);
          const cx = m.x(0), cy = m.y(0);
          const rx = Math.round(Math.sqrt(6) * ((390 - 58) / 7)), ry = Math.round(1 * ((232 - 24) / 7));
          const ang = -26.565; // hướng v1=[2,1]
          let s = `<defs>${arrowDef('ex-m5-1-p-a', '#64748b')}${arrowDef('ex-m5-1-p-v1', '#10b981')}${arrowDef('ex-m5-1-p-v2', '#4f46e5')}</defs>`;
          s += drawAxes(m, 1, 1, 'z₁', 'z₂', 'ex-m5-1-p-a');
          s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${ang} ${cx} ${cy})" fill="#10b981" fill-opacity="0.12" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5 3" />`;
          s += `<line x1="${cx}" y1="${cy}" x2="${m.x(2 * Math.sqrt(6/5))}" y2="${m.y(1 * Math.sqrt(6/5))}" stroke="#059669" stroke-width="2.5" marker-end="url(#ex-m5-1-p-v1)" />`;
          s += `<line x1="${cx}" y1="${cy}" x2="${m.x(-1 / Math.sqrt(5))}" y2="${m.y(2 / Math.sqrt(5))}" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#ex-m5-1-p-v2)" />`;
          s += `<text x="${m.x(2.2)}" y="${m.y(1.3)}" font-size="10" font-weight="700" fill="#059669">v₁ (λ₁=6: 85.7%)</text>`;
          s += `<text x="${m.x(-0.6)}" y="${m.y(1.2)}" text-anchor="end" font-size="10" font-weight="700" fill="#4f46e5">v₂ (λ₂=1)</text>`;
          s += `<rect x="415" y="34" width="200" height="86" rx="7" class="fill-slate-50 dark:fill-slate-900" stroke="#cbd5e1" stroke-width="1" />`;
          s += `<text x="427" y="54" font-size="10.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Elip hiệp phương sai S</text>`;
          s += `<text x="427" y="74" font-size="10" fill="#059669">Trục chính v₁ = ±[0.894, 0.447]ᵀ</text>`;
          s += `<text x="427" y="94" font-size="10" class="fill-slate-600 dark:fill-slate-300">Giữ k=1 chiều: 6/(6+1) = 85.71%</text>`;
          return wrapFigure(s, 630, 260, 'Elip hiệp phương sai và các trục thành phần chính PCA');
        }
      },
      2: {
        problem: () => {
          const m = makeMapper(-1, 8, 0, 0.45, 54, 570, 224, 30);
          let s = `<defs>${arrowDef('ex-m5-2-p-a', '#64748b')}</defs>`;
          s += `<text x="315" y="18" text-anchor="middle" font-size="11.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Mô hình GMM 1D (K = 2): Phân tích E-step tại x = 3</text>`;
          s += drawAxes(m, 1, 0.1, 'x', 'Mật độ', 'ex-m5-2-p-a');
          s += `<path d="${samplePath((x) => normalPdf(x, 2, 1), -0.8, 7.8, 80, m)}" fill="#2563eb" fill-opacity="0.1" stroke="#2563eb" stroke-width="2.3" />`;
          s += `<path d="${samplePath((x) => normalPdf(x, 5, 1), -0.8, 7.8, 80, m)}" fill="#ef4444" fill-opacity="0.1" stroke="#ef4444" stroke-width="2.3" />`;
          s += `<line x1="${m.x(3)}" y1="${m.pyBottom}" x2="${m.x(3)}" y2="${m.y(0.32)}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 3" />`;
          const y1 = normalPdf(3, 2, 1), y2 = normalPdf(3, 5, 1);
          s += `<circle cx="${m.x(3)}" cy="${m.y(y1)}" r="4.8" fill="#2563eb" />`;
          s += `<circle cx="${m.x(3)}" cy="${m.y(y2)}" r="4.8" fill="#ef4444" />`;
          s += `<text x="${m.x(3) + 8}" y="${m.y(y1)}" font-size="10" font-weight="700" fill="#2563eb">N(3|2,1) = 0.242 (γ₁ ≈ 81.8%)</text>`;
          s += `<text x="${m.x(3) + 8}" y="${m.y(y2) - 6}" font-size="10" font-weight="700" fill="#dc2626">N(3|5,1) = 0.054 (γ₂ ≈ 18.2%)</text>`;
          return wrapFigure(s, 610, 255, 'Phân phối mật độ 2 cụm Gaussian 1D tại điểm x=3');
        }
      }
    },

    'module-6': {
      0: {
        problem: () => {
          const labels = ['Mô hình A', 'Mô hình B', 'Mô hình C'];
          const tr = [18.5, 1.8, 2.4];
          const va = [19.2, 14.6, 3.1];
          const m = makeMapper(0, 3, 0, 22, 54, 560, 220, 36);
          let s = `<text x="307" y="20" text-anchor="middle" font-size="11.5" font-weight="700" class="fill-slate-800 dark:fill-slate-100">So sánh Train Error vs. Validation Error của 3 mô hình (Mốc chuyên gia = 2%)</text>`;
          s += `<rect x="54" y="36" width="506" height="184" fill="none" stroke="#cbd5e1" stroke-width="1" />`;
          [0, 5, 10, 15, 20].forEach((v) => {
            s += `<line x1="54" y1="${m.y(v)}" x2="560" y2="${m.y(v)}" stroke="#e2e8f0" stroke-width="0.7" stroke-dasharray="3 3" />`;
            s += `<text x="46" y="${m.y(v) + 4}" text-anchor="end" font-size="10" font-family="monospace" class="fill-slate-500 dark:fill-slate-400">${v}%</text>`;
          });
          s += `<line x1="54" y1="${m.y(2)}" x2="560" y2="${m.y(2)}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5 3" />`;
          s += `<text x="554" y="${m.y(2) - 5}" text-anchor="end" font-size="9.5" font-weight="700" fill="#059669">Human-level ≈ 2.0%</text>`;
          labels.forEach((lb, i) => {
            const cx = m.x(i + 0.5);
            const h1 = m.pyBottom - m.y(tr[i]), h2 = m.pyBottom - m.y(va[i]);
            s += `<rect x="${cx - 34}" y="${m.y(tr[i])}" width="30" height="${h1}" rx="2" fill="#4f46e5" />`;
            s += `<rect x="${cx + 4}" y="${m.y(va[i])}" width="30" height="${h2}" rx="2" fill="#f59e0b" />`;
            s += `<text x="${cx - 19}" y="${m.y(tr[i]) - 4}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4f46e5">${tr[i]}%</text>`;
            s += `<text x="${cx + 19}" y="${m.y(va[i]) - 4}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706">${va[i]}%</text>`;
            s += `<text x="${cx}" y="238" text-anchor="middle" font-size="10.5" font-weight="600" class="fill-slate-700 dark:fill-slate-200">${lb}</text>`;
          });
          s += `<rect x="375" y="42" width="176" height="44" rx="6" class="fill-white dark:fill-slate-900" stroke="#cbd5e1" stroke-width="1" />`;
          s += `<rect x="385" y="51" width="10" height="10" fill="#4f46e5" /><text x="401" y="60" font-size="9.5" class="fill-slate-700 dark:fill-slate-200">Train Error (%)</text>`;
          s += `<rect x="385" y="68" width="10" height="10" fill="#f59e0b" /><text x="401" y="77" font-size="9.5" class="fill-slate-700 dark:fill-slate-200">Validation Error (%)</text>`;
          return wrapFigure(s, 600, 255, 'Biểu đồ chẩn đoán Bias-Variance của 3 mô hình');
        }
      },
      1: {
        problem: () => {
          const rows = [
            ['U₁', ['+2', '-2', '+1', '?']],
            ['U₂', ['+2', '-1', '+2', '+1.5']],
            ['U₃', ['-2', '+2', '-1', '-1.8']]
          ];
          const pid = 'ex-m6-1-p-';
          let s = `<defs>${arrowDef(`${pid}u1`, '#4f46e5')}${arrowDef(`${pid}u2`, '#10b981')}${arrowDef(`${pid}u3`, '#ef4444')}</defs>`;
          s += `<text x="175" y="20" text-anchor="middle" font-size="11" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Ma trận Độ lệch Đánh giá (Centered)</text>`;
          s += `<text x="495" y="20" text-anchor="middle" font-size="11" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Tương đồng Cosine trên 3 SP chung</text>`;
          ['SP1', 'SP2', 'SP3', 'SP4'].forEach((sp, c) => {
            s += `<text x="${98 + c * 58}" y="44" text-anchor="middle" font-size="10" font-weight="700" class="fill-slate-600 dark:fill-slate-300">${sp}</text>`;
          });
          rows.forEach(([u, vals], r) => {
            const ry = 54 + r * 48;
            s += `<text x="46" y="${ry + 24}" text-anchor="middle" font-size="11" font-weight="700" class="fill-slate-700 dark:fill-slate-200">${u}</text>`;
            vals.forEach((v, c) => {
              const cx = 72 + c * 58;
              const isQ = v === '?';
              const bg = isQ ? '#fef3c7' : (v.startsWith('+') ? '#d1fae5' : '#fee2e2');
              const fg = isQ ? '#b45309' : (v.startsWith('+') ? '#047857' : '#b91c1c');
              s += `<rect x="${cx}" y="${ry}" width="52" height="38" rx="5" fill="${bg}" stroke="#cbd5e1" stroke-width="1" />`;
              s += `<text x="${cx + 26}" y="${ry + 23}" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="${fg}">${v}</text>`;
            });
          });
          // Panel Cosine góc vector
          const ox = 495, oy = 135;
          s += `<circle cx="${ox}" cy="${oy}" r="66" fill="none" stroke="#e2e8f0" stroke-width="1.2" stroke-dasharray="3 3" />`;
          s += `<line x1="${ox}" y1="${oy}" x2="${ox + 58}" y2="${oy - 32}" stroke="#4f46e5" stroke-width="2.4" marker-end="url(#${pid}u1)" />`;
          s += `<line x1="${ox}" y1="${oy}" x2="${ox + 42}" y2="${oy - 52}" stroke="#10b981" stroke-width="2.4" marker-end="url(#${pid}u2)" />`;
          s += `<line x1="${ox}" y1="${oy}" x2="${ox - 58}" y2="${oy + 32}" stroke="#ef4444" stroke-width="2.4" marker-end="url(#${pid}u3)" />`;
          s += `<text x="${ox + 64}" y="${oy - 32}" font-size="10" font-weight="700" fill="#4f46e5">u₁</text>`;
          s += `<text x="${ox + 48}" y="${oy - 54}" font-size="10" font-weight="700" fill="#059669">u₂ (+0.89)</text>`;
          s += `<text x="${ox - 64}" y="${oy + 45}" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">u₃ (-1.00)</text>`;
          return wrapFigure(s, 635, 222, 'Ma trận đánh giá Collaborative Filtering và góc tương đồng Cosine');
        }
      },
      2: {
        problem: () => {
          let s = `<text x="280" y="20" text-anchor="middle" font-size="12" font-weight="700" class="fill-slate-800 dark:fill-slate-100">Ma trận Nhầm lẫn (Confusion Matrix — N = 300 mẫu)</text>`;
          s += `<text x="245" y="46" text-anchor="middle" font-size="10.5" font-weight="700" class="fill-slate-700 dark:fill-slate-200">Dự đoán Dương (ŷ=1)</text>`;
          s += `<text x="385" y="46" text-anchor="middle" font-size="10.5" font-weight="700" class="fill-slate-700 dark:fill-slate-200">Dự đoán Âm (ŷ=0)</text>`;
          s += `<text x="505" y="46" text-anchor="middle" font-size="10" font-weight="700" class="fill-slate-500 dark:fill-slate-400">Tổng thực tế</text>`;
          s += `<text x="165" y="98" text-anchor="end" font-size="10.5" font-weight="700" class="fill-slate-700 dark:fill-slate-200">Thực Dương (y=1)</text>`;
          s += `<text x="165" y="168" text-anchor="end" font-size="10.5" font-weight="700" class="fill-slate-700 dark:fill-slate-200">Thực Âm (y=0)</text>`;
          const cells = [
            [180, 60,  '#d1fae5', '#059669', 'TP = 80',  'Đúng Dương'],
            [320, 60,  '#fef3c7', '#d97706', 'FN = 10',  'Bỏ sót'],
            [180, 130, '#fee2e2', '#dc2626', 'FP = 20',  'Báo động giả'],
            [320, 130, '#dbeafe', '#2563eb', 'TN = 190', 'Đúng Âm']
          ];
          cells.forEach(([x, y, bg, fg, main, sub]) => {
            s += `<rect x="${x}" y="${y}" width="132" height="62" rx="6" fill="${bg}" stroke="${fg}" stroke-width="1.4" />`;
            s += `<text x="${x + 66}" y="${y + 29}" text-anchor="middle" font-size="14" font-family="monospace" font-weight="700" fill="${fg}">${main}</text>`;
            s += `<text x="${x + 66}" y="${y + 47}" text-anchor="middle" font-size="10" fill="${fg}">${sub}</text>`;
          });
          s += `<text x="505" y="96" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" class="fill-slate-700 dark:fill-slate-200">90</text>`;
          s += `<text x="505" y="166" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" class="fill-slate-700 dark:fill-slate-200">210</text>`;
          s += `<text x="246" y="212" text-anchor="middle" font-size="10.5" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">Tổng: 100</text>`;
          s += `<text x="386" y="212" text-anchor="middle" font-size="10.5" font-family="monospace" class="fill-slate-600 dark:fill-slate-300">Tổng: 200</text>`;
          return wrapFigure(s, 560, 228, 'Heatmap Confusion Matrix gồm TP=80, FP=20, FN=10, TN=190');
        }
      },
      3: {
        problem: () => buildM6Ex4(false),
        solution: () => buildM6Ex4(true)
      }
    }
  };

  function get(moduleId, exIndex, part) {
    const mod = BUILDERS[moduleId];
    if (!mod || !mod[exIndex] || typeof mod[exIndex][part] !== 'function') return '';
    return mod[exIndex][part]();
  }

  return { get };
})();
