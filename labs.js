/* 大白学长 · 电气工程基础实验室 — 8 大互动工程仿真台 */
(function () {
  'use strict';

  const rad = d => (d * Math.PI) / 180;
  const deg = r => (r * 180) / Math.PI;
  const fmt = (x, n = 2) => (Number.isFinite(x) ? (Math.abs(x) < 0.5 / 10 ** n ? (0).toFixed(n) : x.toFixed(n)) : '—');

  function makeEl(tag, cls, html) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (html != null) el.innerHTML = html;
    return el;
  }

  function addSlider(parent, cfg, onChange) {
    const row = makeEl('label', 'lab-slider');
    const nameSpan = document.createElement('span');
    nameSpan.textContent = cfg.label;
    const input = document.createElement('input');
    input.type = 'range';
    input.min = cfg.min;
    input.max = cfg.max;
    input.step = cfg.step;
    input.value = cfg.value;
    input.setAttribute('aria-label', cfg.label);
    const valEl = document.createElement('b');
    const renderVal = () => {
      valEl.textContent = (cfg.format ? cfg.format(+input.value) : fmt(+input.value, cfg.dec ?? 2)) + (cfg.unit || '');
    };
    renderVal();
    input.addEventListener('input', () => {
      renderVal();
      onChange(+input.value);
    });
    row.append(nameSpan, input, valEl);
    parent.appendChild(row);
    return {
      input,
      set(v) { input.value = v; renderVal(); }
    };
  }

  function addSelect(parent, label, options, value, onChange) {
    const row = makeEl('label', 'lab-select-row');
    const sp = document.createElement('span');
    sp.textContent = label;
    const sel = document.createElement('select');
    options.forEach(([val, txt]) => {
      const o = document.createElement('option');
      o.value = String(val);
      o.textContent = txt;
      if (String(val) === String(value)) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', () => onChange(sel.value));
    row.append(sp, sel);
    parent.appendChild(row);
    return sel;
  }

  function setMetrics(container, items) {
    container.innerHTML = items.map(it =>
      `<div class="lab-metric"><small>${it.k}</small><b class="${it.cls || ''}">${it.v}</b></div>`
    ).join('');
  }

  function setupCanvas(canvas, w, h) {
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    return ctx;
  }

  function drawGrid(ctx, x0, y0, pw, ph, nx, ny) {
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 197, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= nx; i++) {
      const x = x0 + (pw * i) / nx;
      ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + ph); ctx.stroke();
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (ph * j) / ny;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + pw, y); ctx.stroke();
    }
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.6, dashed = false) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    if (dashed) ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.setLineDash([]);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const len = 9;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - len * Math.cos(ang - 0.38), y2 - len * Math.sin(ang - 0.38));
    ctx.lineTo(x2 - len * Math.cos(ang + 0.38), y2 - len * Math.sin(ang + 0.38));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  window.EE_LABS = {
    /* ===== 1. 额定电压与变压器分接头计算器 ===== */
    voltage: {
      title: '额定电压与变压器分接头速查/变比计算器',
      tag: 'SVG 单线图',
      desc: '选择电网等级、升/降压模式与高压分接头档位，直观查看各绕组额定电压与二次输出。',
      mount(root) {
        const defaults = { level: '110', mode: 'stepdown_far', tap: 0, u1Pct: 96.4, dUTPct: 3.8 };
        const st = { ...defaults };
        const grid = makeEl('div', 'lab-grid');
        const ctrl = makeEl('div', 'lab-controls');
        const scope = makeEl('div', 'lab-scope');
        scope.innerHTML = `<div class="scope-head"><h3>系统单线图与电压配合</h3><span class="scope-badge" id="lvBadge">110 kV</span></div>
          <div class="lab-svg-wrap" id="lvSvg"></div>
          <div class="lab-metrics" id="lvMetrics"></div>
          <div class="lab-caption">提示：降压变压器分接头均设在高压侧，分接头往下调（-2.5% / -5%），变比减小，低压输出反而升高！</div>`;
        grid.append(ctrl, scope);
        root.appendChild(grid);

        const selLevel = addSelect(ctrl, '电网标称等级', [
          ['10', '10 kV'], ['35', '35 kV'], ['110', '110 kV'], ['220', '220 kV'], ['330', '330 kV'], ['500', '500 kV']
        ], st.level, v => { st.level = v; draw(); });
        const selMode = addSelect(ctrl, '变压器类型', [
          ['stepdown_far', '降压变（二次送远端线路 +10%）'],
          ['stepdown_near', '降压变（二次近端直供 +5%）'],
          ['stepup', '升压变（一次直连发电机）']
        ], st.mode, v => { st.mode = v; draw(); });
        const slTap = addSlider(ctrl, { label: '高压分接头档位', min: -5, max: 5, step: 2.5, value: st.tap, dec: 1, unit: '%' }, v => { st.tap = v; draw(); });
        const slU1 = addSlider(ctrl, { label: '高压侧运行电压', min: 90, max: 110, step: 0.2, value: st.u1Pct, dec: 1, unit: '%UN' }, v => { st.u1Pct = v; draw(); });
        const slDU = addSlider(ctrl, { label: '变压器内部压降', min: 0, max: 8, step: 0.2, value: st.dUTPct, dec: 1, unit: '%' }, v => { st.dUTPct = v; draw(); });
        const status = makeEl('div', 'lab-status');
        ctrl.appendChild(status);
        const rstRow = makeEl('div', 'lab-reset-row');
        const rstBtn = makeEl('button', '', '重置默认');
        rstBtn.type = 'button';
        rstBtn.onclick = () => {
          Object.assign(st, defaults);
          selLevel.value = st.level; selMode.value = st.mode;
          slTap.set(st.tap); slU1.set(st.u1Pct); slDU.set(st.dUTPct);
          draw();
        };
        rstRow.appendChild(rstBtn); ctrl.appendChild(rstRow);

        function draw() {
          const label = st.mode === 'stepup' ? '一次侧运行电压（发电机侧）' : '高压侧运行电压';
          slU1.input.previousElementSibling.textContent = label;
          slU1.input.setAttribute('aria-label', label);
          const UN = Number(st.level);
          const lowMap = { 10: 0.38, 35: 10, 110: 10, 220: 35, 330: 110, 500: 220 };
          const Ulow = lowMap[UN];
          const Ugen = +(Ulow * 1.05).toFixed(2);
          const U1N = st.mode === 'stepup' ? Ugen : UN;
          const U2N = st.mode === 'stepup' ? (UN === 500 ? 525 : +(UN * 1.10).toFixed(2)) : +(Ulow * (st.mode === 'stepdown_far' ? 1.10 : 1.05)).toFixed(2);
          const U_hv_tap = +(UN * (1 + st.tap / 100)).toFixed(2);
          const U_hv_nom = st.mode === 'stepup' ? +(U2N * (1 + st.tap / 100)).toFixed(2) : U_hv_tap;
          const U_in = st.mode === 'stepup' ? +(Ugen * st.u1Pct / 100).toFixed(2) : +(UN * st.u1Pct / 100).toFixed(2);
          let Uout, devPct, ratioText;
          if (st.mode === 'stepup') {
            Uout = U_in * (U_hv_nom / U1N) * (1 - st.dUTPct / 100);
            devPct = ((Uout - UN) / UN) * 100;
            ratioText = `${fmt(U1N, 2)} / ${fmt(U_hv_nom, 2)} kV`;
          } else {
            Uout = U_in * (U2N / U_hv_nom) - Ulow * (st.dUTPct / 100);
            devPct = ((Uout - Ulow) / Ulow) * 100;
            ratioText = `${fmt(U_hv_nom, 2)} / ${fmt(U2N, 2)} kV`;
          }
          const ok = st.mode === 'stepup' ? (Math.abs(devPct) <= 10) : (Ulow <= 20 ? Math.abs(devPct) <= 7 : Math.abs(devPct) <= 10);
          scope.querySelector('#lvBadge').textContent = `${UN} kV · ${st.tap >= 0 ? '+' : ''}${st.tap}% 档`;
          scope.querySelector('#lvSvg').innerHTML = `<svg viewBox="0 0 600 175" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="175" rx="8" fill="#f8fbff"/>
            <circle cx="72" cy="90" r="30" fill="${st.mode === 'stepup' ? '#e6f0ff' : '#fff1f2'}" stroke="${st.mode === 'stepup' ? '#145de5' : '#dc2626'}" stroke-width="2.5"/>
            <text x="72" y="95" text-anchor="middle" font-size="16" font-weight="800" fill="${st.mode === 'stepup' ? '#145de5' : '#dc2626'}">${st.mode === 'stepup' ? 'G' : '源'}</text>
            <text x="72" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#102a52">${st.mode === 'stepup' ? '发电机端' : '高压电源'}</text>
            <text x="72" y="160" text-anchor="middle" font-size="12" fill="#145de5">${fmt(U_in, 2)} kV</text>
            <line x1="102" y1="90" x2="236" y2="90" stroke="#145de5" stroke-width="3"/>
            <text x="169" y="76" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0d3575">一次 ${fmt(st.mode === 'stepup' ? U1N : U_hv_nom, 2)} kV</text>
            <text x="169" y="112" text-anchor="middle" font-size="11.5" fill="#c81e1e">${st.mode === 'stepup' ? '直连发电机 +5%' : `分接头 ${st.tap >= 0 ? '+' : ''}${st.tap}%`}</text>
            <circle cx="272" cy="90" r="36" fill="#fff" stroke="#102a52" stroke-width="2.5"/>
            <circle cx="316" cy="90" r="36" fill="#fff" stroke="#102a52" stroke-width="2.5"/>
            <text x="294" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#c81e1e">${st.mode === 'stepup' ? '升压变压器' : '降压变压器'}</text>
            <text x="294" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#102a52">变比 ${ratioText}</text>
            <line x1="352" y1="90" x2="492" y2="90" stroke="#145de5" stroke-width="3"/>
            <text x="422" y="76" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0d3575">二次 ${fmt(st.mode === 'stepup' ? U_hv_nom : U2N, 2)} kV</text>
            <text x="422" y="112" text-anchor="middle" font-size="11.5" fill="#c81e1e">${st.mode === 'stepup' ? `分接头 ${st.tap >= 0 ? '+' : ''}${st.tap}%` : (st.mode === 'stepdown_far' ? '送远端 +10%' : '近端直供 +5%')}</text>
            <rect x="492" y="60" width="76" height="60" rx="10" fill="${ok ? '#ecfdf5' : '#fff1f2'}" stroke="${ok ? '#059669' : '#dc2626'}" stroke-width="2.5"/>
            <text x="530" y="88" text-anchor="middle" font-size="14" font-weight="800" fill="${ok ? '#065f46' : '#9f1239'}">${fmt(Uout, 2)}</text>
            <text x="530" y="106" text-anchor="middle" font-size="11" fill="${ok ? '#065f46' : '#9f1239'}">kV (实际)</text>
            <text x="530" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="#102a52">${st.mode === 'stepup' ? `送 ${UN} kV 网` : `${Ulow} kV 母线`}</text>
            <text x="530" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="${ok ? '#059669' : '#dc2626'}">偏差 ${devPct >= 0 ? '+' : ''}${fmt(devPct, 2)}%</text>
          </svg>`;
          setMetrics(scope.querySelector('#lvMetrics'), [
            { k: '一次绕组定值', v: `${fmt(st.mode === 'stepup' ? U1N : U_hv_nom, 2)} kV` },
            { k: '二次绕组定值', v: `${fmt(st.mode === 'stepup' ? U_hv_nom : U2N, 2)} kV` },
            { k: '实际输出电压', v: `${fmt(Uout, 2)} kV`, cls: ok ? 'good' : 'bad' },
            { k: '相对标称偏差', v: `${devPct >= 0 ? '+' : ''}${fmt(devPct, 2)}%`, cls: ok ? 'good' : 'bad' }
          ]);
          status.className = 'lab-status ' + (ok ? 'ok' : 'warn');
          status.textContent = ok
            ? `✓ 合格：输出电压偏差在允许范围内（当前档位 ${st.tap >= 0 ? '+' : ''}${st.tap}%）。`
            : `⚠ 越限：偏差达 ${devPct >= 0 ? '+' : ''}${fmt(devPct, 2)}%，请尝试${devPct < 0 ? (st.mode === 'stepup' ? '上调' : '下调') : (st.mode === 'stepup' ? '下调' : '上调')}高压侧分接头档位！`;
        }
        draw();
      }
    },

    /* ===== 2. 中性点接地方式单相接地相量仿真器 ===== */
    neutral: {
      title: '中性点接地方式单相接地相量仿真器',
      tag: 'Canvas 相量图',
      desc: '切换不接地、消弧线圈欠/全/过补偿、直接接地与经电阻接地，实时看三相相量与中性点偏移。',
      mount(root) {
        const defaults = { mode: 'isolated', ic: 12, nu: -10, rnFactor: 1.5 };
        const st = { ...defaults };
        const grid = makeEl('div', 'lab-grid');
        const ctrl = makeEl('div', 'lab-controls');
        const scope = makeEl('div', 'lab-scope');
        scope.innerHTML = `<div class="scope-head"><h3>A 相单相接地相量与中性点位移</h3><span class="scope-badge" id="ntBadge">不接地</span></div>
          <canvas class="lab-canvas" id="ntCanvas" width="640" height="360"></canvas>
          <div class="lab-metrics" id="ntMetrics"></div>
          <div class="lab-caption">虚线为正常对称三相电压；实线为 A 相金属性接地后的对地电压。橙色箭头为中性点位移电压 Ů_N。</div>`;
        grid.append(ctrl, scope);
        root.appendChild(grid);

        const selMode = addSelect(ctrl, '中性点接地方式', [
          ['isolated', '中性点不接地（小电流）'],
          ['arc_over', '经消弧线圈 · 过补偿 (ν < 0 推荐)'],
          ['arc_full', '经消弧线圈 · 全补偿 (ν = 0 危险)'],
          ['arc_under', '经消弧线圈 · 欠补偿 (ν > 0 不推荐)'],
          ['solid', '中性点直接接地（110 kV+ 大电流）'],
          ['resistor', '中性点经中低电阻接地']
        ], st.mode, v => {
          st.mode = v;
          if (v === 'arc_over') { st.nu = -10; slNu.set(-10); }
          if (v === 'arc_full') { st.nu = 0; slNu.set(0); }
          if (v === 'arc_under') { st.nu = 10; slNu.set(10); }
          draw();
        });
        const slIC = addSlider(ctrl, { label: '单相对地电容电流 I_C', min: 2, max: 30, step: 0.5, value: st.ic, dec: 1, unit: ' A' }, v => { st.ic = v; draw(); });
        const slNu = addSlider(ctrl, { label: '脱谐度 ν (负=过补偿)', min: -25, max: 25, step: 1, value: st.nu, dec: 0, unit: '%' }, v => { st.nu = v;
          if (st.mode.startsWith('arc_')) {
            st.mode = v < 0 ? 'arc_over' : v > 0 ? 'arc_under' : 'arc_full';
            selMode.value = st.mode;
          }
          draw(); });
        const status = makeEl('div', 'lab-status');
        ctrl.appendChild(status);
        const rstRow = makeEl('div', 'lab-reset-row');
        const rstBtn = makeEl('button', '', '重置默认');
        rstBtn.type = 'button';
        rstBtn.onclick = () => {
          Object.assign(st, defaults); selMode.value = st.mode; slIC.set(st.ic); slNu.set(st.nu); draw();
        };
        rstRow.appendChild(rstBtn); ctrl.appendChild(rstRow);

        const canvas = scope.querySelector('#ntCanvas');
        function draw() {
          const ctx = setupCanvas(canvas, 640, 360);
          drawGrid(ctx, 20, 20, 600, 320, 12, 8);
          const Id = 3 * st.ic;
          const given = ['solid', 'resistor'].includes(st.mode);
          slIC.input.disabled = given;
          slNu.input.disabled = !st.mode.startsWith('arc_');
          scope.querySelector('.lab-caption').textContent = given
            ? 'A 相在故障点金属性接地，电压为零。虚线为故障前相量，实线为健全相对地电压。位移与电流均为教学给定值，未作序网求解。'
            : 'A 相金属性接地，故障点电压为零。虚线为故障前相量，实线为健全相对地电压。忽略线路压降与有功残流。';
          let shift = 1, faultDesc = '', resCurrent = Id, badge = '', isWarn = false, isOk = false;
          if (st.mode === 'isolated') {
            badge = '不接地';
            faultDesc = 'A 相对地电压为零。B、C 相对地电压升至原相电压的 √3 倍，即线电压。三相线电压仍对称。';

          } else if (st.mode.startsWith('arc_')) {
            const nu = st.nu / 100;
            const IL = (1 - nu) * Id;
            resCurrent = Math.abs(Id - IL);
            badge = nu < 0 ? `过补偿 ν=${st.nu}%` : (nu === 0 ? '全补偿 危险' : `欠补偿 ν=+${st.nu}%`);
            isWarn = nu >= 0;
            faultDesc = nu === 0 ? '全补偿时理想残流为零，实际系统需防范谐振过电压。'
              : (nu > 0 ? '欠补偿时残流呈容性。线路退出后电容减小，可能接近全补偿。'
                : `过补偿时残流呈感性。线圈电流 ${fmt(IL, 1)} A，残流 ${fmt(resCurrent, 1)} A。`);
          } else if (st.mode === 'solid') {
            shift = 0;
            resCurrent = 3500;

            badge = '直接接地';
            faultDesc = '理想直接接地示例取中性点电位为零，健全相电压保持原相电压。短路电流示例为 3500 A。';
          } else {
            shift = 0.42;
            resCurrent = 400;
            badge = '经电阻接地';
            faultDesc = '示例取中性点沿 A 相电势反向偏移 0.42 Uφ，接地电流为 400 A。实际值取决于接地电阻及系统阻抗。';
          }

          // Center drawing at left-center
          const cx = 315, cy = 195, R = 105;
          const pA = [cx, cy - R]; // 90 deg up
          const pB = [cx + R * Math.cos(rad(-30)), cy - R * Math.sin(rad(-30))]; // -30 deg
          const pC = [cx + R * Math.cos(rad(210)), cy - R * Math.sin(rad(210))]; // 210 deg
          // Idealized healthy-phase EMFs relative to N, with U_N = −shift × E_A.
          const gx = cx, gy = cy - shift * R;
          const vMult = Math.hypot(pB[0] - gx, pB[1] - gy) / R;

          // Healthy dashed triad
          ctx.save();
          ctx.strokeStyle = 'rgba(200,220,255,0.4)';
          ctx.setLineDash([5, 5]); ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(...pA); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(...pB); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(...pC); ctx.stroke();
          // Line voltage triangle
          ctx.strokeStyle = 'rgba(131,220,255,0.55)';
          ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(...pA); ctx.lineTo(...pB); ctx.lineTo(...pC); ctx.closePath(); ctx.stroke();
          ctx.restore();

          // Faulted phase vectors from new ground g -> A, B, C
          ctx.fillStyle = '#fb7185';
          ctx.beginPath(); ctx.arc(gx, gy, 4, 0, Math.PI * 2); ctx.fill();
          drawArrow(ctx, gx, gy, ...pB, '#4ade80', 2.8);
          drawArrow(ctx, gx, gy, ...pC, '#60a5fa', 2.8);
          if (Math.hypot(gx - cx, gy - cy) > 4) {
            drawArrow(ctx, gx, gy, cx, cy, '#fbbf24', 2.6, true);
          }

          // Labels
          ctx.fillStyle = '#fff'; ctx.font = 'bold 14px "Microsoft YaHei",sans-serif';
          if (given) ctx.fillText('故障前 A', pA[0] - 28, pA[1] - 10);
          ctx.fillText('B', pB[0] + 10, pB[1] + 5);
          ctx.fillText('C', pC[0] - 20, pC[1] + 5);
          ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 13px Consolas,monospace';
          ctx.fillText('N', cx + 8, cy + 5);
          ctx.fillStyle = '#fda4af';
          ctx.fillText('A 接地 · 0 V', gx - 94, gy - 6);
          ctx.fillStyle = '#cbd5e1'; ctx.font = '12px "Microsoft YaHei",sans-serif';
          ctx.fillText(`非故障相对地电压 ≈ ${fmt(vMult, 2)} Uφ`, 34, 42);
          ctx.fillText('绿 B 相    蓝 C 相    红点 A 相接地点    黄虚线 中性点位移', 34, 336);

          scope.querySelector('#ntBadge').textContent = badge;
          setMetrics(scope.querySelector('#ntMetrics'), [
            given ? { k: '中性点位移幅值（示例）', v: fmt(shift, 2) + ' Uφ' } : { k: '总电容电流 3I_C', v: `${fmt(Id, 1)} A` },
            { k: given ? '故障电流（示例）' : '故障点残流/电流', v: resCurrent >= 100 ? `~${fmt(resCurrent, 0)} A` : `${fmt(resCurrent, 1)} A`, cls: resCurrent > 1000 ? 'bad' : (resCurrent < 10 ? 'good' : '') },
            { k: '非故障相电压倍数', v: `${fmt(vMult, 2)} × Uφ`, cls: vMult > 1.3 ? 'bad' : 'good' },
            { k: '脱谐度 ν', v: st.mode.startsWith('arc_') ? `${st.nu >= 0 ? '+' : ''}${st.nu}%` : '—' }
          ]);
          status.className = 'lab-status ' + (isWarn ? 'warn' : (isOk ? 'ok' : ''));
          status.textContent = faultDesc;
        }
        draw();
      }
    },

    /* ===== 3. 输电线路潮流与电压降落相量仿真器 ===== */
    powerflow: {
      title: '输电线路潮流与电压降落相量仿真器',
      tag: 'Canvas 相量几何',
      desc: '独立调节有功 P₂、无功 Q₂、长度 L 与电纳 b₁，直观验证“无功主导 ΔU、有功主导 δU”与费兰蒂效应！',
      mount(root) {
        const defaults = { p2: 30, q2: 15, u2: 108, len: 80, r1: 0.125, x1: 0.313, b1: 2.25 };
        const st = { ...defaults };
        const grid = makeEl('div', 'lab-grid');
        const ctrl = makeEl('div', 'lab-controls');
        const scope = makeEl('div', 'lab-scope');
        scope.innerHTML = `<div class="scope-head"><h3>电压降落纵/横分量相量几何图（放大示角）</h3><span class="scope-badge" id="pfBadge">110 kV</span></div>
          <canvas class="lab-canvas" id="pfCanvas" width="640" height="330"></canvas>
          <div class="lab-metrics" id="pfMetrics"></div>
          <div class="lab-caption">技巧：把有功 P₂ 设为 0、长度 L 拉长，立刻观察容性充电功率 Q_C 如何让首端 U₁ &lt; U₂（费兰蒂效应）！</div>`;
        grid.append(ctrl, scope);
        root.appendChild(grid);

        const slP = addSlider(ctrl, { label: '末端有功 P₂', min: 0, max: 90, step: 1, value: st.p2, dec: 0, unit: ' MW' }, v => { st.p2 = v; draw(); });
        const slQ = addSlider(ctrl, { label: '末端无功 Q₂', min: -30, max: 70, step: 1, value: st.q2, dec: 0, unit: ' Mvar' }, v => { st.q2 = v; draw(); });
        const slU = addSlider(ctrl, { label: '末端电压 U₂', min: 95, max: 121, step: 0.5, value: st.u2, dec: 1, unit: ' kV' }, v => { st.u2 = v; draw(); });
        const slL = addSlider(ctrl, { label: '线路长度 L', min: 10, max: 200, step: 5, value: st.len, dec: 0, unit: ' km' }, v => { st.len = v; draw(); });
        const slR = addSlider(ctrl, { label: '单位电阻 r₁', min: 0.05, max: 0.40, step: 0.005, value: st.r1, dec: 3, unit: ' Ω/km' }, v => { st.r1 = v; draw(); });
        const slX = addSlider(ctrl, { label: '单位电抗 x₁', min: 0.25, max: 0.48, step: 0.001, value: st.x1, dec: 3, unit: ' Ω/km' }, v => { st.x1 = v; draw(); });
        const slB = addSlider(ctrl, { label: '单位电纳 b₁', min: 1.5, max: 4.5, step: 0.05, value: st.b1, dec: 2, unit: ' μS/km' }, v => { st.b1 = v; draw(); });
        const status = makeEl('div', 'lab-status');
        ctrl.appendChild(status);
        const rstRow = makeEl('div', 'lab-reset-row');
        const rstBtn = makeEl('button', '', '重置例题 5.3 默认');
        rstBtn.type = 'button';
        rstBtn.onclick = () => {
          Object.assign(st, defaults);
          slP.set(st.p2); slQ.set(st.q2); slU.set(st.u2); slL.set(st.len); slR.set(st.r1); slX.set(st.x1); slB.set(st.b1);
          draw();
        };
        rstRow.appendChild(rstBtn); ctrl.appendChild(rstRow);

        const canvas = scope.querySelector('#pfCanvas');
        function draw() {
          const R = st.r1 * st.len, X = st.x1 * st.len, B = st.b1 * st.len * 1e-6;
          const Qc2 = 0.5 * st.u2 * st.u2 * B;
          const Q2p = st.q2 - Qc2;
          const dP = ((st.p2 ** 2 + Q2p ** 2) / (st.u2 ** 2)) * R;
          const dQ = ((st.p2 ** 2 + Q2p ** 2) / (st.u2 ** 2)) * X;
          const dU = (st.p2 * R + Q2p * X) / st.u2;
          const ddU = (st.p2 * X - Q2p * R) / st.u2;
          const U1 = Math.hypot(st.u2 + dU, ddU);
          const theta = deg(Math.atan2(ddU, st.u2 + dU));
          const lossPct = ((U1 - st.u2) / 110) * 100;

          const ctx = setupCanvas(canvas, 640, 330);
          drawGrid(ctx, 20, 20, 600, 290, 12, 6);
          const ox = 60, oy = 235;
          const baseLen = 290;
          const scale = 11.5; // magnify voltage drop so geometry is super readable!
          const u2x = ox + baseLen;
          const ux = Math.max(ox + 80, Math.min(600, u2x + dU * scale));
          const uy = Math.max(45, Math.min(295, oy - ddU * scale));

          drawArrow(ctx, ox, oy, u2x, oy, '#60a5fa', 3.2);
          drawArrow(ctx, u2x, oy, ux, oy, '#fbbf24', 2.8);
          drawArrow(ctx, ux, oy, ux, uy, '#2dd4bf', 2.8);
          drawArrow(ctx, ox, oy, ux, uy, '#fb7185', 3.0);

          ctx.fillStyle = '#93c5fd'; ctx.font = 'bold 14px Consolas,monospace';
          ctx.fillText(`Ů₂ = ${fmt(st.u2, 1)} kV`, ox + 100, oy + 24);
          ctx.fillStyle = '#fbbf24';
          ctx.fillText(`ΔU = ${dU >= 0 ? '+' : ''}${fmt(dU, 2)} kV`, (u2x + ux) / 2 - 42, oy + 24);
          ctx.fillStyle = '#5eead4';
          ctx.fillText(`jδU = ${fmt(ddU, 2)} kV`, Math.min(520, ux + 8), (oy + uy) / 2 + 4);
          ctx.fillStyle = '#fda4af';
          ctx.fillText(`Ů₁ = ${fmt(U1, 2)} kV ∠${fmt(theta, 2)}°`, (ox + ux) / 2 - 60, (oy + uy) / 2 - 14);
          ctx.fillStyle = '#cbd5e1'; ctx.font = '12px "Microsoft YaHei",sans-serif';
          ctx.fillText(`串联总阻抗 Z = ${fmt(R, 2)} + j${fmt(X, 2)} Ω   |   ΔU 主要由 Q·X 决定，δU 主要由 P·X 决定`, 36, 40);

          scope.querySelector('#pfBadge').textContent = `电压损耗 ${lossPct >= 0 ? '+' : ''}${fmt(lossPct, 2)}%`;
          setMetrics(scope.querySelector('#pfMetrics'), [
            { k: '首端电压 U₁', v: `${fmt(U1, 2)} kV`, cls: U1 < st.u2 ? 'good' : '' },
            { k: '纵/横分量', v: `${fmt(dU, 2)} / ${fmt(ddU, 2)}` },
            { k: '有功/无功损耗', v: `${fmt(dP, 2)} / ${fmt(dQ, 2)}` },
            { k: '末端半充电 Q_C2', v: `${fmt(Qc2, 2)} Mvar` }
          ]);
          status.className = 'lab-status ' + (U1 < st.u2 ? 'warn' : (Math.abs(lossPct) <= 10 ? 'ok' : 'warn'));
          status.textContent = U1 < st.u2
            ? `⚡ 出现电压末端升高（费兰蒂效应）！线路容性充电无功（${fmt(2 * Qc2, 2)} Mvar）大于负荷无功，导致 U₂ 高于 U₁。`
            : `首端需抬高至 ${fmt(U1, 2)} kV（相角超前 ${fmt(theta, 2)}°），总电压损耗率 ${fmt(lossPct, 2)}%。`;
        }
        draw();
      }
    },

    /* ===== 4. 短路电流波形与不对称短路对比仿真器 ===== */
    shortcircuit: {
      title: '短路瞬态波形 & 四种短路类型对比仿真台',
      tag: '双模式 Canvas',
      desc: '左栏看三相短路全电流与 半周期冲击电流估算值 i_sh；右栏调 X₀ 看单相接地如何反超三相短路！',
      mount(root, ctxInfo) {
        let mode = ctxInfo && ctxInfo.secId === '6.10' ? 'asym' : 'wave';
        const st = { ipm: 10, ta: 0.05, alpha: 0, x1: 0.25, x2: 0.25, x0: 0.40 };
        const grid = makeEl('div', 'lab-grid');
        const ctrl = makeEl('div', 'lab-controls');
        const scope = makeEl('div', 'lab-scope');
        scope.innerHTML = `<div class="scope-head"><h3 id="scHead">无限大电源三相短路全电流波形</h3><span class="scope-badge" id="scBadge">t = 0 ~ 0.12 s</span></div>
          <canvas class="lab-canvas" id="scCanvas" width="640" height="330"></canvas>
          <div class="lab-metrics" id="scMetrics"></div>
          <div class="lab-caption" id="scCap">红点标出半周期采样时刻 t = 0.01 s（半个工频周期）。</div>`;
        grid.append(ctrl, scope);
        root.appendChild(grid);

        const tabs = makeEl('div', 'lab-tabs');
        const bWave = makeEl('button', mode === 'wave' ? 'active' : '', '三相短路瞬态波形');
        const bAsym = makeEl('button', mode === 'asym' ? 'active' : '', '四种短路对比 (X₀/X₁)');
        bWave.type = bAsym.type = 'button';
        tabs.append(bWave, bAsym);
        ctrl.appendChild(tabs);

        const ctrlWave = makeEl('div');
        const ctrlAsym = makeEl('div');
        ctrl.append(ctrlWave, ctrlAsym);

        const slIpm = addSlider(ctrlWave, { label: '周期有效值 I_pm', min: 1, max: 30, step: 0.5, value: st.ipm, dec: 1, unit: ' kA' }, v => { st.ipm = v; draw(); });
        const slTa = addSlider(ctrlWave, { label: '衰减常数 T_a', min: 0.01, max: 0.15, step: 0.005, value: st.ta, dec: 3, unit: ' s' }, v => { st.ta = v; draw(); });
        const slAl = addSlider(ctrlWave, { label: '合闸初相角 α', min: 0, max: 90, step: 5, value: st.alpha, dec: 0, unit: '°' }, v => { st.alpha = v; draw(); });

        const slX1 = addSlider(ctrlAsym, { label: '正序电抗 X₁*', min: 0.10, max: 0.80, step: 0.01, value: st.x1, dec: 2, unit: '' }, v => { st.x1 = v; draw(); });
        const slX2 = addSlider(ctrlAsym, { label: '负序电抗 X₂*', min: 0.10, max: 0.80, step: 0.01, value: st.x2, dec: 2, unit: '' }, v => { st.x2 = v; draw(); });
        const slX0 = addSlider(ctrlAsym, { label: '零序电抗 X₀*', min: 0.05, max: 1.20, step: 0.01, value: st.x0, dec: 2, unit: '' }, v => { st.x0 = v; draw(); });

        const status = makeEl('div', 'lab-status');
        ctrl.appendChild(status);
        const rstRow = makeEl('div', 'lab-reset-row');
        const rstBtn = makeEl('button', '', '重置默认');
        rstBtn.type = 'button';
        rstBtn.onclick = () => {
          Object.assign(st, { ipm: 10, ta: 0.05, alpha: 0, x1: 0.25, x2: 0.25, x0: 0.40 });
          slIpm.set(10); slTa.set(0.05); slAl.set(0); slX1.set(0.25); slX2.set(0.25); slX0.set(0.40);
          draw();
        };
        rstRow.appendChild(rstBtn); ctrl.appendChild(rstRow);

        bWave.onclick = () => { mode = 'wave'; syncMode(); };
        bAsym.onclick = () => { mode = 'asym'; syncMode(); };

        const canvas = scope.querySelector('#scCanvas');
        function syncMode() {
          bWave.classList.toggle('active', mode === 'wave');
          bAsym.classList.toggle('active', mode === 'asym');
          ctrlWave.hidden = mode !== 'wave';
          ctrlAsym.hidden = mode !== 'asym';
          draw();
        }

        function draw() {
          const ctx = setupCanvas(canvas, 640, 330);
          if (mode === 'wave') {
            scope.querySelector('#scHead').textContent = '无限大电源三相短路全电流波形';
            scope.querySelector('#scBadge').textContent = `α = ${st.alpha}° · Ta = ${fmt(st.ta, 3)} s`;
            scope.querySelector('#scCap').textContent = '黄实线=全电流 i_k(t)  蓝虚线=周期分量 i_p(t)  绿实线=直流分量 i_ap(t)  红点为 t=0.01 s 采样值。';
            const Im = Math.SQRT2 * st.ipm;
            const kshMax = 1 + Math.exp(-0.01 / st.ta);
            const ishTheory = Math.SQRT2 * kshMax * st.ipm;
            const Ish = st.ipm * Math.sqrt(1 + 2 * (kshMax - 1) ** 2);
            const phi = Math.PI / 2;
            const aRad = rad(st.alpha);
            const iap0 = -Im * Math.sin(aRad - phi);
            const x0 = 56, y0 = 28, pw = 556, ph = 266;
            const Tmax = 0.12;
            const Ymax = Im * 2.15;
            const toX = t => x0 + (t / Tmax) * pw;
            const toY = v => y0 + ph / 2 - (v / Ymax) * (ph / 2 - 8);
            drawGrid(ctx, x0, y0, pw, ph, 12, 6);
            ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(x0, toY(0)); ctx.lineTo(x0 + pw, toY(0)); ctx.stroke();

            // Periodic
            ctx.strokeStyle = '#60a5fa'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.8;
            ctx.beginPath();
            for (let k = 0; k <= 360; k++) {
              const t = (Tmax * k) / 360;
              const ip = Im * Math.sin(100 * Math.PI * t + aRad - phi);
              if (k === 0) ctx.moveTo(toX(t), toY(ip)); else ctx.lineTo(toX(t), toY(ip));
            }
            ctx.stroke(); ctx.setLineDash([]);
            // Aperiodic
            ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2.0;
            ctx.beginPath();
            for (let k = 0; k <= 360; k++) {
              const t = (Tmax * k) / 360;
              const iap = iap0 * Math.exp(-t / st.ta);
              if (k === 0) ctx.moveTo(toX(t), toY(iap)); else ctx.lineTo(toX(t), toY(iap));
            }
            ctx.stroke();
            // Total
            ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.8;
            ctx.beginPath();
            for (let k = 0; k <= 360; k++) {
              const t = (Tmax * k) / 360;
              const val = Im * Math.sin(100 * Math.PI * t + aRad - phi) + iap0 * Math.exp(-t / st.ta);
              if (k === 0) ctx.moveTo(toX(t), toY(val)); else ctx.lineTo(toX(t), toY(val));
            }
            ctx.stroke();
            // Mark t = 0.01 s
            const i01 = Im * Math.sin(Math.PI + aRad - phi) + iap0 * Math.exp(-0.01 / st.ta);
            ctx.fillStyle = '#f43f5e';
            ctx.beginPath(); ctx.arc(toX(0.01), toY(i01), 6, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fda4af'; ctx.font = 'bold 12px Consolas,monospace';
            ctx.fillText(`t=0.01s: ${fmt(i01, 2)} kA`, toX(0.01) + 10, Math.max(46, toY(i01) + 4));
            ctx.fillStyle = '#cbd5e1'; ctx.font = '11px Consolas,monospace';
            ctx.fillText('0', x0 - 4, y0 + ph + 16);
            ctx.fillText('0.06 s', toX(0.06) - 18, y0 + ph + 16);
            ctx.fillText('0.12 s', toX(0.12) - 34, y0 + ph + 16);

            setMetrics(scope.querySelector('#scMetrics'), [
              { k: '冲击系数 K_sh', v: fmt(kshMax, 3) },
              { k: '最严重冲击 i_sh', v: `${fmt(ishTheory, 2)} kA`, cls: 'bad' },
              { k: '当前 t=0.01s 值', v: `${fmt(i01, 2)} kA` },
              { k: '最大有效值 I_sh', v: `${fmt(Ish, 2)} kA` }
            ]);
            status.className = 'lab-status ' + (st.alpha === 0 ? 'warn' : 'ok');
            status.textContent = st.alpha === 0
              ? `⚠ α = 0° 为电压过零瞬间短路，激发出最大直流分量，按半周期 t=0.01 s 估算冲击电流 i_sh = ${fmt(ishTheory, 2)} kA！`
              : `当前初相角 α = ${st.alpha}° 直流分量减小（α = 90° 时纯正弦零直流冲击！）。`;
          } else {
            scope.querySelector('#scHead').textContent = '四种短路故障相电流标幺值对比（E*=1.0）';
            scope.querySelector('#scBadge').textContent = `X₀/X₁ = ${fmt(st.x0 / st.x1, 2)}`;
            scope.querySelector('#scCap').textContent = '单相接地电流超过三相短路电流的条件是 X₀ < 2X₁ − X₂。仅当 X₂ = X₁ 时可简化为 X₀ < X₁。柱图比较故障相电流，3I₀ 为两相接地时的入地电流。';
            const If3 = 1 / st.x1;
            const If1 = 3 / (st.x1 + st.x2 + st.x0);
            const If2 = Math.sqrt(3) / (st.x1 + st.x2);
            const Xpar = (st.x2 * st.x0) / (st.x2 + st.x0);
            const m11 = Math.sqrt(3) * Math.sqrt(Math.max(0, 1 - (st.x2 * st.x0) / (st.x2 + st.x0) ** 2));
            const If11 = m11 / (st.x1 + Xpar);
            const I0g = (3 / (st.x1 + Xpar)) * (st.x2 / (st.x2 + st.x0));
            const bars = [
              { label: '三相短路 f⁽³⁾', v: If3, color: '#60a5fa' },
              { label: '单相接地 f⁽¹⁾', v: If1, color: If1 > If3 ? '#f43f5e' : '#34d399' },
              { label: '两相短路 f⁽²⁾', v: If2, color: '#fbbf24' },
              { label: '两相接地 f⁽¹·¹⁾', v: If11, color: '#a78bfa' }
            ];
            const vmax = Math.max(...bars.map(b => b.v)) * 1.18;
            drawGrid(ctx, 56, 34, 550, 240, 8, 5);
            bars.forEach((b, i) => {
              const bx = 92 + i * 130;
              const bh = (b.v / vmax) * 230;
              const by = 274 - bh;
              ctx.fillStyle = b.color;
              ctx.beginPath(); ctx.roundRect(bx, by, 72, bh, [8, 8, 0, 0]); ctx.fill();
              ctx.fillStyle = '#fff'; ctx.font = 'bold 15px Consolas,monospace'; ctx.textAlign = 'center';
              ctx.fillText(fmt(b.v, 2), bx + 36, by - 9);
              ctx.fillStyle = '#cbd5e1'; ctx.font = '12.5px "Microsoft YaHei",sans-serif';
              ctx.fillText(b.label, bx + 36, 298);
            });
            ctx.textAlign = 'left';
            const exceed = If1 > If3 + 1e-9;
            setMetrics(scope.querySelector('#scMetrics'), [
              { k: '三相 f⁽³⁾', v: `${fmt(If3, 2)} p.u.` },
              { k: '单相接地 f⁽¹⁾', v: `${fmt(If1, 2)} p.u.`, cls: exceed ? 'bad' : 'good' },
              { k: '两相 f⁽²⁾ / f⁽³⁾', v: fmt(If2 / If3, 3) },
              { k: '两相接地 3I₀', v: `${fmt(I0g, 2)} p.u.` }
            ]);
            const peak = Math.max(...bars.map(b => b.v));
            const winners = bars.filter(b => Math.abs(b.v - peak) < 1e-9);
            status.className = 'lab-status';
            status.textContent = winners.map(b => b.label).join('、') +
              (winners.length > 1 ? ' 并列最大' : ' 的故障相电流最大') + '，为 ' + fmt(peak, 3) + ' p.u.（按未舍入值比较）。';

          }
        }
        syncMode();
      }
    },

    /* ===== 5. 电气设备热稳定与动稳定校验计算器 ===== */
    equip: {
      title: '高压断路器与母线热/动稳定校验计算器',
      tag: '实时校验',
      desc: '调节工作电流、短路电流、保护动作时间与设备额定值，实时给出开断/热稳/动稳三关通过判定及最小截面 S_min。',
      mount(root) {
        const defaults = { imax: 450, iinf: 12, top: 0.50, tbr: 0.08, ta: 0.05, ish: 30.6, inb: 20, it: 20, ies: 50 };
        const st = { ...defaults };
        const grid = makeEl('div', 'lab-grid');
        const ctrl = makeEl('div', 'lab-controls');
        const scope = makeEl('div', 'lab-scope');
        scope.innerHTML = `<div class="scope-head"><h3>设备校验裕度条形图（实测 vs 额定耐受）</h3><span class="scope-badge" id="eqBadge">校验中</span></div>
          <canvas class="lab-canvas" id="eqCanvas" width="640" height="290"></canvas>
          <div class="lab-metrics" id="eqMetrics"></div>
          <div class="lab-caption">工程提示：当 t_k ≤ 1 s 时，绝不可省略非周期分量时间常数 T_a！</div>`;
        grid.append(ctrl, scope);
        root.appendChild(grid);

        const slInf = addSlider(ctrl, { label: '稳态短路 I_∞', min: 2, max: 35, step: 0.5, value: st.iinf, dec: 1, unit: ' kA' }, v => { st.iinf = v; draw(); });
        const slTop = addSlider(ctrl, { label: '保护动作 t_op', min: 0.05, max: 2.0, step: 0.05, value: st.top, dec: 2, unit: ' s' }, v => { st.top = v; draw(); });
        const slTbr = addSlider(ctrl, { label: '全开断 t_br', min: 0.04, max: 0.16, step: 0.01, value: st.tbr, dec: 2, unit: ' s' }, v => { st.tbr = v; draw(); });
        const slTa = addSlider(ctrl, { label: '时间常数 T_a', min: 0.02, max: 0.12, step: 0.01, value: st.ta, dec: 2, unit: ' s' }, v => { st.ta = v; draw(); });
        const slIsh = addSlider(ctrl, { label: '冲击电流 i_sh', min: 5, max: 90, step: 0.1, value: st.ish, dec: 1, unit: ' kA' }, v => { st.ish = v; draw(); });
        const slInb = addSlider(ctrl, { label: '开关开断 I_Nbr', min: 10, max: 50, step: 1, value: st.inb, dec: 0, unit: ' kA' }, v => { st.inb = v; st.it = v; draw(); });
        const slIes = addSlider(ctrl, { label: '动稳定 i_es', min: 25, max: 125, step: 5, value: st.ies, dec: 0, unit: ' kA' }, v => { st.ies = v; draw(); });
        const status = makeEl('div', 'lab-status');
        ctrl.appendChild(status);
        const rstRow = makeEl('div', 'lab-reset-row');
        const rstBtn = makeEl('button', '', '重置例题 7.3 默认');
        rstBtn.type = 'button';
        rstBtn.onclick = () => {
          Object.assign(st, defaults);
          slInf.set(st.iinf); slTop.set(st.top); slTbr.set(st.tbr); slTa.set(st.ta); slIsh.set(st.ish); slInb.set(st.inb); slIes.set(st.ies);
          draw();
        };
        rstRow.appendChild(rstBtn); ctrl.appendChild(rstRow);

        const canvas = scope.querySelector('#eqCanvas');
        function draw() {
          const tk = st.top + st.tbr;
          const Qk = st.iinf ** 2 * (tk + st.ta);
          const Qrated = st.it ** 2 * 4; // 4s thermal rating
          const SminAl = (Math.sqrt(Qk) * 1000) / 87;
          const SminCu = (Math.sqrt(Qk) * 1000) / 171;
          const okBr = st.inb >= st.iinf;
          const okTh = Qrated >= Qk;
          const okDy = st.ies >= st.ish;
          const allOk = okBr && okTh && okDy;

          const ctx = setupCanvas(canvas, 640, 290);
          const rows = [
            { name: '开断电流 (I_∞ / I_Nbr)', act: st.iinf, lim: st.inb, unit: 'kA', ok: okBr },
            { name: '热稳定 (Q_k / I_t²·4s)', act: Qk, lim: Qrated, unit: 'kA²·s', ok: okTh },
            { name: '动稳定 (i_sh / i_es)', act: st.ish, lim: st.ies, unit: 'kA', ok: okDy }
          ];
          rows.forEach((r, i) => {
            const y = 52 + i * 78;
            const ratio = Math.min(1.18, r.act / r.lim);
            ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 13.5px "Microsoft YaHei",sans-serif';
            ctx.fillText(r.name, 34, y - 10);
            ctx.fillStyle = r.ok ? '#6ee7b7' : '#fda4af'; ctx.textAlign = 'right';
            ctx.fillText(`${fmt(r.act, r.unit === 'kA²·s' ? 1 : 1)} / ${fmt(r.lim, 0)} ${r.unit} (${fmt(r.act / r.lim * 100, 1)}%) ${r.ok ? '✓' : '✗'}`, 606, y - 10);
            ctx.textAlign = 'left';
            ctx.fillStyle = 'rgba(255,255,255,0.12)';
            ctx.beginPath(); ctx.roundRect(34, y, 572, 26, 8); ctx.fill();
            const bw = Math.min(572, (ratio / 1.18) * 572);
            ctx.fillStyle = r.ok ? '#22c55e' : '#ef4444';
            ctx.beginPath(); ctx.roundRect(34, y, Math.max(8, bw), 26, 8); ctx.fill();
            // 100% limit line
            const lx = 34 + (1 / 1.18) * 572;
            ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
            ctx.beginPath(); ctx.moveTo(lx, y - 4); ctx.lineTo(lx, y + 30); ctx.stroke(); ctx.setLineDash([]);
            if (i === 2) { ctx.fillStyle = '#fde047'; ctx.font = '11px Consolas,monospace'; ctx.fillText('100% 限值', lx - 28, y + 44); }
          });

          scope.querySelector('#eqBadge').textContent = allOk ? '✓ 全部通过' : '✗ 校验不合格';
          setMetrics(scope.querySelector('#eqMetrics'), [
            { k: '总持续时间 t_k', v: `${fmt(tk, 2)} s` },
            { k: '热效应 Q_k', v: `${fmt(Qk, 1)} kA²·s`, cls: okTh ? 'good' : 'bad' },
            { k: '铝母线最小 S_min', v: `${fmt(SminAl, 1)} mm²` },
            { k: '铜母线最小 S_min', v: `${fmt(SminCu, 1)} mm²` }
          ]);
          status.className = 'lab-status ' + (allOk ? 'ok' : 'warn');
          status.textContent = allOk
            ? `✓ 三关全部通过！所选断路器满足开断、热稳定（${fmt(Qk, 1)} ≤ ${fmt(Qrated, 0)}）与动稳定要求。`
            : `⚠ 校验不合格：${!okBr ? '开断不足 ' : ''}${!okTh ? '热稳定超限 ' : ''}${!okDy ? '动稳定超限' : ''}，需升档断路器或加装限流电抗器！`;
        }
        draw();
      }
    },

    /* ===== 6. 一次/二次调频与变压器分接头调压双模式仿真台 ===== */
    freqvolt: {
      title: '调频静特性 & 分接头调压双模式仿真台',
      tag: '双模式交互',
      desc: '左栏演示负荷突变后一次调频（有差）与二次调频（无差恢复 50 Hz）；右栏自动优选降压变分接头！',
      mount(root, ctxInfo) {
        let mode = ctxInfo && (ctxInfo.secId === '8.4' || ctxInfo.secId === '8.5' || ctxInfo.secId === '8.6') ? 'volt' : 'freq';
        const st = { dPL: 36.8, kg: 140, kl: 7.2, secOn: false, u1max: 112, duMax: 5.0, u1min: 106, duMin: 1.5, reqMax: 10.5, reqMin: 10.0 };
        const grid = makeEl('div', 'lab-grid');
        const ctrl = makeEl('div', 'lab-controls');
        const scope = makeEl('div', 'lab-scope');
        scope.innerHTML = `<div class="scope-head"><h3 id="fvHead">发电机与负荷功频静特性曲线</h3><span class="scope-badge" id="fvBadge">f = 49.75 Hz</span></div>
          <canvas class="lab-canvas" id="fvCanvas" width="640" height="330"></canvas>
          <div class="lab-metrics" id="fvMetrics"></div>
          <div class="lab-caption" id="fvCap">蓝色=发电机下垂特性  红=突变后负荷特性  绿=投入二次调频上移曲线。</div>`;
        grid.append(ctrl, scope);
        root.appendChild(grid);

        const tabs = makeEl('div', 'lab-tabs');
        const bFreq = makeEl('button', mode === 'freq' ? 'active' : '', '一次/二次调频');
        const bVolt = makeEl('button', mode === 'volt' ? 'active' : '', '分接头调压推荐');
        bFreq.type = bVolt.type = 'button';
        tabs.append(bFreq, bVolt);
        ctrl.appendChild(tabs);

        const ctrlF = makeEl('div'), ctrlV = makeEl('div');
        ctrl.append(ctrlF, ctrlV);

        const slDPL = addSlider(ctrlF, { label: '负荷突变 ΔP_L0', min: -50, max: 80, step: 0.4, value: st.dPL, dec: 1, unit: ' MW' }, v => { st.dPL = v; draw(); });
        const slKG = addSlider(ctrlF, { label: '发电机总 K_G', min: 40, max: 300, step: 5, value: st.kg, dec: 0, unit: ' MW/Hz' }, v => { st.kg = v; draw(); });
        const slKL = addSlider(ctrlF, { label: '负荷效应 K_L', min: 2, max: 25, step: 0.2, value: st.kl, dec: 1, unit: ' MW/Hz' }, v => { st.kl = v; draw(); });
        const secWrap = makeEl('label', 'lab-select-row');
        secWrap.innerHTML = '<span>投入二次调频（无差拉回 50 Hz）</span>';
        const secChk = document.createElement('input');
        secChk.type = 'checkbox'; secChk.checked = st.secOn;
        secChk.onchange = () => { st.secOn = secChk.checked; draw(); };
        secWrap.appendChild(secChk); ctrlF.appendChild(secWrap);

        const slU1x = addSlider(ctrlV, { label: '高峰高压侧 U₁max', min: 102, max: 118, step: 0.5, value: st.u1max, dec: 1, unit: ' kV' }, v => { st.u1max = v; draw(); });
        const slDUx = addSlider(ctrlV, { label: '高峰压降 ΔU_max', min: 1, max: 9, step: 0.2, value: st.duMax, dec: 1, unit: ' kV' }, v => { st.duMax = v; draw(); });
        const slU1n = addSlider(ctrlV, { label: '低谷高压侧 U₁min', min: 102, max: 118, step: 0.5, value: st.u1min, dec: 1, unit: ' kV' }, v => { st.u1min = v; draw(); });
        const slDUn = addSlider(ctrlV, { label: '低谷压降 ΔU_min', min: 0.5, max: 6, step: 0.2, value: st.duMin, dec: 1, unit: ' kV' }, v => { st.duMin = v; draw(); });

        const status = makeEl('div', 'lab-status');
        ctrl.appendChild(status);
        const rstRow = makeEl('div', 'lab-reset-row');
        const rstBtn = makeEl('button', '', '重置默认');
        rstBtn.type = 'button';
        rstBtn.onclick = () => {
          Object.assign(st, { dPL: 36.8, kg: 140, kl: 7.2, secOn: false, u1max: 112, duMax: 5.0, u1min: 106, duMin: 1.5 });
          slDPL.set(36.8); slKG.set(140); slKL.set(7.2); secChk.checked = false;
          slU1x.set(112); slDUx.set(5.0); slU1n.set(106); slDUn.set(1.5);
          draw();
        };
        rstRow.appendChild(rstBtn); ctrl.appendChild(rstRow);

        bFreq.onclick = () => { mode = 'freq'; sync(); };
        bVolt.onclick = () => { mode = 'volt'; sync(); };
        function sync() {
          bFreq.classList.toggle('active', mode === 'freq');
          bVolt.classList.toggle('active', mode === 'volt');
          ctrlF.hidden = mode !== 'freq';
          ctrlV.hidden = mode !== 'volt';
          draw();
        }
        const canvas = scope.querySelector('#fvCanvas');
        function draw() {
          const ctx = setupCanvas(canvas, 640, 330);
          if (mode === 'freq') {
            scope.querySelector('#fvHead').textContent = '发电机与负荷功频静特性曲线（P₀=240 MW）';
            scope.querySelector('#fvCap').textContent = '交点纵坐标即系统稳态频率；开启二次调频可将蓝线整体右移拉回 50.00 Hz 虚线！';
            const P0 = 240, f0 = 50;
            const Ks = st.kg + st.kl;
            const df1 = -st.dPL / Ks;
            const dPG1 = -st.kg * df1;
            const dPLeff = st.kl * df1;
            const fCur = st.secOn ? f0 : f0 + df1;
            const dfCur = st.secOn ? 0 : df1;
            const x0 = 60, y0 = 32, pw = 548, ph = 250;
            const Pmin = 180, Pmax = 330, Fmin = 49.0, Fmax = 50.8;
            const toX = p => x0 + ((p - Pmin) / (Pmax - Pmin)) * pw;
            const toY = f => y0 + ph - ((f - Fmin) / (Fmax - Fmin)) * ph;
            drawGrid(ctx, x0, y0, pw, ph, 6, 6);
            // 50Hz reference
            ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(x0, toY(50)); ctx.lineTo(x0 + pw, toY(50)); ctx.stroke(); ctx.setLineDash([]);
            // Gen original: f = 50 - (P - 240)/KG
            ctx.strokeStyle = '#60a5fa'; ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(toX(Pmin), toY(50 - (Pmin - P0) / st.kg));
            ctx.lineTo(toX(Pmax), toY(50 - (Pmax - P0) / st.kg));
            ctx.stroke();
            // Load original: f = 50 + (P - 240)/KL
            ctx.strokeStyle = 'rgba(251,191,36,0.45)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(toX(P0 + st.kl * (Fmin - 50)), toY(Fmin));
            ctx.lineTo(toX(P0 + st.kl * (Fmax - 50)), toY(Fmax));
            ctx.stroke(); ctx.setLineDash([]);
            // Load shifted
            ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(toX(P0 + st.dPL + st.kl * (Fmin - 50)), toY(Fmin));
            ctx.lineTo(toX(P0 + st.dPL + st.kl * (Fmax - 50)), toY(Fmax));
            ctx.stroke();
            // Secondary shifted gen
            if (st.secOn) {
              ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2.8;
              ctx.beginPath();
              ctx.moveTo(toX(Pmin), toY(50 - (Pmin - P0 - st.dPL) / st.kg));
              ctx.lineTo(toX(Pmax), toY(50 - (Pmax - P0 - st.dPL) / st.kg));
              ctx.stroke();
            }
            const eqP = st.secOn ? P0 + st.dPL : P0 + dPG1;
            ctx.fillStyle = st.secOn ? '#4ade80' : '#fde047';
            ctx.beginPath(); ctx.arc(toX(eqP), toY(fCur), 6.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.font = 'bold 12.5px Consolas,monospace';
            ctx.fillText(`(${fmt(eqP, 1)} MW, ${fmt(fCur, 3)} Hz)`, Math.min(450, toX(eqP) + 10), Math.max(48, toY(fCur) - 8));
            ctx.fillStyle = '#cbd5e1'; ctx.font = '11px Consolas,monospace';
            ctx.fillText('50.0 Hz', x0 + 6, toY(50) - 5);
            ctx.fillText('180 MW', x0 - 10, y0 + ph + 18);
            ctx.fillText('240', toX(240) - 10, y0 + ph + 18);
            ctx.fillText('330 MW', x0 + pw - 36, y0 + ph + 18);

            const ok = Math.abs(dfCur) <= 0.2;
            scope.querySelector('#fvBadge').textContent = `f = ${fmt(fCur, 3)} Hz`;
            setMetrics(scope.querySelector('#fvMetrics'), [
              { k: '稳态频率 f', v: `${fmt(fCur, 3)} Hz`, cls: ok ? 'good' : 'bad' },
              { k: '频差 Δf', v: `${dfCur >= 0 ? '+' : ''}${fmt(dfCur, 3)} Hz`, cls: ok ? 'good' : 'bad' },
              { k: '发电机增发', v: `${st.secOn ? fmt(st.dPL, 1) : fmt(dPG1, 1)} MW` },
              { k: '负荷自调量', v: `${st.secOn ? '0.0' : fmt(dPLeff, 1)} MW` }
            ]);
            status.className = 'lab-status ' + (ok ? 'ok' : 'warn');
            status.textContent = st.secOn
              ? `✓ 二次调频已生效：主调频厂补足 ${fmt(st.dPL, 1)} MW，频率精准无差恢复至 50.000 Hz！`
              : (ok ? `一次调频后频差 ${fmt(df1, 3)} Hz，在 ±0.2 Hz 国标内。` : `⚠ 仅靠一次调频频差达 ${fmt(df1, 3)} Hz（超出 ±0.2 Hz），需启动二次调频！`);
          } else {
            scope.querySelector('#fvHead').textContent = '110/11 kV 降压变分接头五档电压校验图';
            scope.querySelector('#fvCap').textContent = '绿色带为 10 kV 用户允许区间（9.5 ~ 10.7 kV）；菱形=高峰 U₂max，圆点=低谷 U₂min。';
            const u1em = st.u1max - st.duMax, u1en = st.u1min - st.duMin;
            const tMax = (u1em * 11) / st.reqMax, tMin = (u1en * 11) / st.reqMin;
            const tAv = (tMax + tMin) / 2;
            const taps = [104.5, 107.25, 110.0, 112.75, 115.5];
            let best = taps[0];
            taps.forEach(t => { if (Math.abs(t - tAv) < Math.abs(best - tAv)) best = t; });
            const u2mx = (u1em * 11) / best, u2mn = (u1en * 11) / best;
            const ok = u2mx >= 9.5 && u2mx <= 10.7 && u2mn >= 9.5 && u2mn <= 10.7;

            drawGrid(ctx, 56, 36, 548, 240, 5, 6);
            const yMin = 9.0, yMax = 11.4;
            const toY = u => 276 - ((u - yMin) / (yMax - yMin)) * 240;
            // Allowable band
            ctx.fillStyle = 'rgba(34,197,94,0.16)';
            ctx.fillRect(56, toY(10.7), 548, toY(9.5) - toY(10.7));
            ctx.strokeStyle = 'rgba(74,222,128,0.6)'; ctx.setLineDash([4, 4]);
            ctx.beginPath(); ctx.moveTo(56, toY(10.7)); ctx.lineTo(604, toY(10.7)); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(56, toY(9.5)); ctx.lineTo(604, toY(9.5)); ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = '#86efac'; ctx.font = '11px Consolas,monospace';
            ctx.fillText('10.7 kV 上限', 62, toY(10.7) - 5);
            ctx.fillText('9.5 kV 下限', 62, toY(9.5) + 13);

            taps.forEach((t, idx) => {
              const cx = 112 + idx * 109;
              const v1 = Math.max(yMin, Math.min(yMax, (u1em * 11) / t));
              const v2 = Math.max(yMin, Math.min(yMax, (u1en * 11) / t));
              const isBest = t === best;
              ctx.strokeStyle = isBest ? '#fde047' : 'rgba(255,255,255,0.35)';
              ctx.lineWidth = isBest ? 3.5 : 2;
              ctx.beginPath(); ctx.moveTo(cx, toY(v1)); ctx.lineTo(cx, toY(v2)); ctx.stroke();
              ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.arc(cx, toY(v1), isBest ? 6 : 4.5, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = '#60a5fa'; ctx.beginPath(); ctx.arc(cx, toY(v2), isBest ? 6 : 4.5, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = isBest ? '#fde047' : '#cbd5e1'; ctx.textAlign = 'center';
              ctx.font = isBest ? 'bold 12px Consolas,monospace' : '11px Consolas,monospace';
              ctx.fillText(`${t} kV`, cx, 298);
              if (isBest) ctx.fillText('★推荐', cx, 314);
            });
            ctx.textAlign = 'left';
            const tapPct = ((best - 110) / 110) * 100;
            scope.querySelector('#fvBadge').textContent = `推荐 ${best} kV (${tapPct >= 0 ? '+' : ''}${fmt(tapPct, 1)}%)`;
            setMetrics(scope.querySelector('#fvMetrics'), [
              { k: '平均理想抽头', v: `${fmt(tAv, 2)} kV` },
              { k: '推荐标准档', v: `${best} kV`, cls: 'good' },
              { k: '高峰实际 U₂', v: `${fmt(u2mx, 2)} kV`, cls: (u2mx >= 9.5 && u2mx <= 10.7) ? 'good' : 'bad' },
              { k: '低谷实际 U₂', v: `${fmt(u2mn, 2)} kV`, cls: (u2mn >= 9.5 && u2mn <= 10.7) ? 'good' : 'bad' }
            ]);
            status.className = 'lab-status ' + (ok ? 'ok' : 'warn');
            status.textContent = ok
              ? `✓ 无励磁分接头 ${best} kV 可同时兼顾高峰与低谷！`
              : `⚠ 固定抽头无法同时满足最大/最小负荷（落出绿带），建议采用有载调压 (OLTC) 或投切并联电容器！`;
          }
        }
        sync();
      }
    },

    /* ===== 7. 功角特性与等面积定则暂态稳定动态 Canvas ===== */
    stability: {
      title: '同步发电机功角特性与等面积定则动态仿真',
      tag: '红绿面积判稳',
      desc: '调节 P_m、三条曲线峰值及切除角 δ_c，比较故障期间的净加速面积和切除后的净减速能力，观察首摆最大角与极限切除角。',
      mount(root) {
        const defaults = { pm: 0.80, p1: 1.80, p2: 0.60, p3: 1.40, dc: 70 };
        const st = { ...defaults };
        const grid = makeEl('div', 'lab-grid');
        const ctrl = makeEl('div', 'lab-controls');
        const scope = makeEl('div', 'lab-scope');
        scope.innerHTML = `<div class="scope-head"><h3>P–δ 功角特性与等面积定则实时图解</h3><span class="scope-badge" id="stBadge">稳定</span></div>
          <canvas class="lab-canvas" id="stCanvas" width="640" height="340"></canvas>
          <div class="lab-metrics" id="stMetrics"></div>
          <div class="lab-caption">蓝=P_I(正常)  红=P_II(故障)  绿=P_III(切除后)  红影=加速面积 S_acc  绿影=最大减速面积 S_dec,max。</div>`;
        grid.append(ctrl, scope);
        root.appendChild(grid);

        const slPm = addSlider(ctrl, { label: '机械功率 P_m', min: 0.30, max: 1.35, step: 0.02, value: st.pm, dec: 2, unit: '' }, v => { st.pm = v; draw(); });
        const slP1 = addSlider(ctrl, { label: '正常峰值 P_I', min: 1.20, max: 2.50, step: 0.05, value: st.p1, dec: 2, unit: '' }, v => { st.p1 = v; draw(); });
        const slP2 = addSlider(ctrl, { label: '故障峰值 P_II', min: 0.00, max: 1.10, step: 0.05, value: st.p2, dec: 2, unit: '' }, v => { st.p2 = v; draw(); });
        const slP3 = addSlider(ctrl, { label: '切除峰值 P_III', min: 0.85, max: 2.20, step: 0.05, value: st.p3, dec: 2, unit: '' }, v => { st.p3 = v; draw(); });
        const slDc = addSlider(ctrl, { label: '切除角 δ_c', min: 0, max: 180, step: 0.1, value: st.dc, dec: 1, unit: '°' }, v => { st.dc = v; draw(); });
        const status = makeEl('div', 'lab-status');
        ctrl.appendChild(status);
        const rstRow = makeEl('div', 'lab-reset-row');
        const rstBtn = makeEl('button', '', '重置例题 9.2/9.3 默认');
        rstBtn.type = 'button';
        rstBtn.onclick = () => {
          Object.assign(st, defaults);
          slPm.set(st.pm); slP1.set(st.p1); slP2.set(st.p2); slP3.set(st.p3); slDc.set(st.dc); draw();
        };
        rstRow.appendChild(rstBtn); ctrl.appendChild(rstRow);

        const canvas = scope.querySelector('#stCanvas');
        function draw() {
          const ctx = setupCanvas(canvas, 640, 340);
          const x0 = 52, y0 = 26, pw = 562, ph = 272;
          const PmaxY = Math.max(st.p1, st.p3, st.pm) * 1.14;
          const toX = d => x0 + (d / 180) * pw;
          const toY = p => y0 + ph - (p / PmaxY) * ph;
          drawGrid(ctx, x0, y0, pw, ph, 6, 5);

          const eps = 1e-9;
          const caption = scope.querySelector('.lab-caption');
          function invalid(title, reason) {
            scope.querySelector('#stBadge').textContent = title;
            status.className = 'lab-status warn';
            status.textContent = reason;
            caption.textContent = '首摆模型要求机械功率恒定，故障降低传输能力，切除后传输能力有所恢复。';
            setMetrics(scope.querySelector('#stMetrics'), [{ k: '状态', v: title, cls: 'bad' }]);
            ctx.fillStyle = '#fde047'; ctx.font = 'bold 20px "Microsoft YaHei",sans-serif';
            ctx.fillText(title, 100, 154);
          }
          if (st.pm >= st.p1) return invalid('无稳定初始点', '机械功率须低于故障前峰值，才能从稳定运行点出发。');
          if (st.pm >= st.p3) return invalid('故障后无稳定平衡点', '切除后传输功率峰值未超过机械功率，无法形成有效减速区。');
          if (st.p2 >= st.p3 || st.p2 >= st.p1) return invalid('不符合首摆模型', '请将故障中峰值设得低于故障前和切除后峰值。');
          const d0r = Math.asin(st.pm / st.p1), d0 = deg(d0r);
          const ds = Math.asin(st.pm / st.p3), dhr = Math.PI - ds, dh = deg(dhr);
          const dcr = rad(st.dc);
          if (dcr < d0r - eps) return invalid('切除角过小', `初始角 δ₀ = ${fmt(d0, 2)}°。首摆向前时，切除角不能小于初始角。`);
          // Signed work in radians. If fault power exceeds Pm, check the FIRST
          // turning point even if the work subsequently becomes positive again.
          const work = x => st.pm * (x - d0r) + st.p2 * (Math.cos(x) - Math.cos(d0r));
          function root(fn, lo, hi) {
            for (let i = 0; i < 55; ++i) {
              const m = (lo + hi) / 2;
              if (fn(m) < 0) lo = m; else hi = m;
            }
            return (lo + hi) / 2;
          }
          let limit = Math.PI;
          if (st.p2 > st.pm) {
            const low = Math.asin(st.pm / st.p2), high = Math.PI - low;
            if (work(high) <= eps) {
              limit = work(high) < -eps ? root(x => -work(x), low, high) : high;
              if (dcr > limit + eps || (Math.abs(work(high)) <= eps && dcr >= high - eps))
                return invalid('首摆不可达', `故障持续时，首摆上限约为 ${fmt(deg(limit), 2)}°，无法在 ${fmt(st.dc, 1)}° 切除。请减小切除角。`);
            }
          }
          const Sacc = work(dcr);
          const braking = x => st.p3 * (Math.cos(dcr) - Math.cos(x)) - st.pm * (x - dcr);
          const Sdec = dcr <= dhr ? braking(dhr) : 0;
          const margin = Sdec - Sacc;
          const stable = dcr < dhr && margin > eps;
          const critical = dcr <= dhr + eps && Math.abs(margin) <= eps;
          const cosCr = (st.pm * (dhr - d0r) + st.p3 * Math.cos(dhr) - st.p2 * Math.cos(d0r)) / (st.p3 - st.p2);
          const cr = Math.acos(Math.min(1, Math.max(-1, cosCr)));
          const dCrit = cr >= d0r - eps && cr <= Math.min(limit, dhr) + eps ? deg(cr) : NaN;
          const turn = stable ? root(x => braking(x) - Sacc, Math.max(ds, dcr), dhr) : null;
          const Kp = ((st.p1 - st.pm) / st.pm) * 100;
          caption.textContent = '蓝线为故障前，红线为故障中，绿线为切除后，黄线为机械功率。红色面积计加速，绿色面积计减速。两阶段均按带符号积分计算。';

          function shade(a, b, amp) {
            if (a >= b) return;
            for (let x = a; x < b; x += 0.25) {
              const y = Math.min(b, x + 0.25);
              const p = amp * Math.sin(rad((x + y) / 2));
              ctx.fillStyle = p < st.pm ? 'rgba(244,63,94,.34)' : 'rgba(34,197,94,.32)';
              ctx.fillRect(toX(x), toY(st.pm), toX(y) - toX(x), toY(p) - toY(st.pm));
            }
          }
          shade(d0, st.dc, st.p2);
          shade(st.dc, dh, st.p3);

          // Curves
          const drawSin = (amp, col, lw = 2.4) => {
            ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
            for (let d = 0; d <= 180; d += 2) {
              const x = toX(d), y = toY(amp * Math.sin(rad(d)));
              if (d === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.stroke();
          };
          drawSin(st.p1, '#60a5fa', 2.4);
          drawSin(st.p2, '#fb7185', 2.4);
          drawSin(st.p3, '#4ade80', 2.6);
          // Pm line
          ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.moveTo(x0, toY(st.pm)); ctx.lineTo(x0 + pw, toY(st.pm)); ctx.stroke(); ctx.setLineDash([]);
          // Vertical markers
          const markV = (d, col, label) => {
            ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
            ctx.beginPath(); ctx.moveTo(toX(d), y0); ctx.lineTo(toX(d), y0 + ph); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = col; ctx.font = 'bold 11.5px Consolas,monospace';
            ctx.fillText(label, Math.min(568, toX(d) - 12), y0 + ph + (label.startsWith("δc") ? 32 : 15));
          };
          markV(d0, '#93c5fd', `δ₀=${fmt(d0, 1)}°`);
          markV(st.dc, '#fde047', `δc=${fmt(st.dc, 1)}°`);
          markV(dh, '#86efac', `δh=${fmt(dh, 1)}°`);
          if (Number.isFinite(dCrit)) {
            ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 1.5; ctx.setLineDash([2, 3]);
            ctx.beginPath(); ctx.moveTo(toX(dCrit), y0 + 18); ctx.lineTo(toX(dCrit), y0 + ph); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = '#f9a8d4'; ctx.font = 'bold 11px Consolas,monospace';
            ctx.fillText(`δcr=${fmt(dCrit, 1)}°`, toX(dCrit) - 22, y0 + 12);
          }

          const state = critical ? '临界稳定' : stable ? '暂态稳定' : '暂态失步';
          const cls = stable ? 'good' : critical ? '' : 'bad';
          scope.querySelector('#stBadge').textContent = state;
          setMetrics(scope.querySelector('#stMetrics'), [
            { k: '故障中净加速面积', v: fmt(Sacc, 4) },
            { k: '最大可用净减速面积', v: fmt(Sdec, 4), cls },
            { k: '极限切除角 δ_cr', v: Number.isFinite(dCrit) ? fmt(dCrit, 2) + '°' : '可达区间内无临界角' },
            { k: '首摆最大角', v: stable ? fmt(deg(turn), 2) + '°' : critical ? '趋近 δh' : '失步' },
            { k: '不稳定平衡角 δh', v: fmt(dh, 2) + '°' },
            { k: '静稳储备 K_p', v: fmt(Kp, 1) + '%' }
          ]);
          status.className = 'lab-status ' + (stable ? 'ok' : 'warn');
          const atRest = Math.abs(dcr - ds) < eps && Math.abs(Sacc) < eps;
          status.textContent = (Math.abs(dcr - d0r) < eps ? '瞬时切除。' : '') +
            (critical ? '临界稳定。两面积相等，理想无阻尼模型中转子趋近不稳定平衡点。'
              : stable ? (atRest ? '切除后处于稳定平衡点。' :
                `暂态稳定。首摆至 ${fmt(deg(turn), 2)}° 后回摆，未达到 δh = ${fmt(dh, 2)}°。`)
              : dcr >= dhr ? '切除时已达到或越过不稳定平衡角，且无法回摆。'
              : '暂态失步。故障中积累的动能超过切除后的净减速能力。');

        }
        draw();
      }
    },

    /* ===== 8. 三段式电流保护整定与保护范围可视化 ===== */
    protection: {
      title: '110 kV 三段式电流保护整定与保护范围曲线',
      tag: 'Canvas 曲线',
      desc: '调节系统电抗、AB/BC 线长与负荷电流，实时查看 I 段最大/最小保护范围与 II/III 段灵敏度校验！',
      mount(root) {
        const defaults = { xsMin: 6, xsMax: 8, lAB: 30, lBC: 70, ilMax: 250 };
        const st = { ...defaults };
        const grid = makeEl('div', 'lab-grid');
        const ctrl = makeEl('div', 'lab-controls');
        const scope = makeEl('div', 'lab-scope');
        scope.innerHTML = `<div class="scope-head"><h3>沿线短路电流分布与三段式整定线</h3><span class="scope-badge" id="prBadge">110 kV</span></div>
          <canvas class="lab-canvas" id="prCanvas" width="640" height="330"></canvas>
          <div class="lab-metrics" id="prMetrics"></div>
          <div class="lab-caption">青实线=最大方式三相 I_k⁽³⁾(l)  黄虚线=最小方式两相 I_k⁽²⁾(l)  蓝底区=I 段最小稳定保护范围。</div>`;
        grid.append(ctrl, scope);
        root.appendChild(grid);

        const slXs1 = addSlider(ctrl, { label: '最小电抗 X_s.min', min: 2, max: 16, step: 0.5, value: st.xsMin, dec: 1, unit: ' Ω' }, v => { st.xsMin = v; slXs2.input.min = Math.max(4, v); if (st.xsMax < v) { st.xsMax = v; slXs2.set(v); } draw(); });
        const slXs2 = addSlider(ctrl, { label: '最大电抗 X_s.max', min: Math.max(4, st.xsMin), max: 24, step: 0.5, value: st.xsMax, dec: 1, unit: ' Ω' }, v => { st.xsMax = Math.max(v, st.xsMin); draw(); });
        const slLAB = addSlider(ctrl, { label: '本线 AB 长度', min: 10, max: 80, step: 2, value: st.lAB, dec: 0, unit: ' km' }, v => { st.lAB = v; draw(); });
        const slLBC = addSlider(ctrl, { label: '下级 BC 长度', min: 15, max: 100, step: 1, value: st.lBC, dec: 0, unit: ' km' }, v => { st.lBC = v; draw(); });
        const slIL = addSlider(ctrl, { label: '最大负荷 I_L.max', min: 100, max: 600, step: 10, value: st.ilMax, dec: 0, unit: ' A' }, v => { st.ilMax = v; draw(); });
        const status = makeEl('div', 'lab-status');
        ctrl.appendChild(status);
        const rstRow = makeEl('div', 'lab-reset-row');
        const rstBtn = makeEl('button', '', '重置例题 10.1 默认');
        rstBtn.type = 'button';
        rstBtn.onclick = () => {
          Object.assign(st, defaults);
          slXs2.input.min = Math.max(4, st.xsMin); slXs1.set(st.xsMin); slXs2.set(st.xsMax); slLAB.set(st.lAB); slLBC.set(st.lBC); slIL.set(st.ilMax); draw();
        };
        rstRow.appendChild(rstBtn); ctrl.appendChild(rstRow);

        const canvas = scope.querySelector('#prCanvas');
        function draw() {
          const Uph = 115000 / Math.sqrt(3);
          const x1 = 0.4;
          const XAB = st.lAB * x1, XBC = st.lBC * x1;
          const IkBmax3 = Uph / (st.xsMin + XAB);
          const Iset1 = 1.2 * IkBmax3;
          const lmax = Math.max(0, (Uph / Iset1 - st.xsMin) / x1);
          const lmin = Math.max(0, ((Math.sqrt(3) / 2) * Uph / Iset1 - st.xsMax) / x1);
          const IkCmax3 = Uph / (st.xsMin + XAB + XBC);
          const Iset2 = 1.15 * 1.2 * IkCmax3;
          const IkBmin2 = (Math.sqrt(3) / 2) * Uph / (st.xsMax + XAB);
          const Ksen2 = IkBmin2 / Iset2;
          const Iset3 = ((1.2 * 1.5) / 0.85) * st.ilMax;
          const IkCmin2 = (Math.sqrt(3) / 2) * Uph / (st.xsMax + XAB + XBC);
          const Ksen3n = IkBmin2 / Iset3;
          const Ksen3f = IkCmin2 / Iset3;

          const ctx = setupCanvas(canvas, 640, 330);
          const x0 = 58, y0 = 28, pw = 552, ph = 262;
          const Ltot = st.lAB + st.lBC;
          const ImaxPlot = Math.min(12000, Math.max(Iset1 * 1.15, (Uph / st.xsMin) * 0.85));
          const toX = l => x0 + (l / Ltot) * pw;
          const toY = I => y0 + ph - Math.min(1.03, I / ImaxPlot) * ph;
          drawGrid(ctx, x0, y0, pw, ph, 8, 5);

          // Stage I minimum protected zone shade
          ctx.fillStyle = 'rgba(56,189,248,0.16)';
          ctx.fillRect(x0, y0, Math.max(0, toX(Math.min(st.lAB, lmin)) - x0), ph);
          // Bus B line
          ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(toX(st.lAB), y0); ctx.lineTo(toX(st.lAB), y0 + ph); ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = 'bold 12px "Microsoft YaHei",sans-serif';
          ctx.fillText('母线 B', toX(st.lAB) - 18, y0 + ph + 18);
          ctx.fillText('A (0 km)', x0 - 12, y0 + ph + 18);
          ctx.fillText(`C (${Ltot} km)`, x0 + pw - 52, y0 + ph + 18);

          // Curves
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.6; ctx.beginPath();
          for (let k = 0; k <= 200; k++) {
            const l = (Ltot * k) / 200;
            const I = Uph / (st.xsMin + x1 * l);
            if (k === 0) ctx.moveTo(toX(l), toY(I)); else ctx.lineTo(toX(l), toY(I));
          }
          ctx.stroke();
          ctx.strokeStyle = '#fbbf24'; ctx.setLineDash([5, 4]); ctx.lineWidth = 2.3; ctx.beginPath();
          for (let k = 0; k <= 200; k++) {
            const l = (Ltot * k) / 200;
            const I = (Math.sqrt(3) / 2) * Uph / (st.xsMax + x1 * l);
            if (k === 0) ctx.moveTo(toX(l), toY(I)); else ctx.lineTo(toX(l), toY(I));
          }
          ctx.stroke(); ctx.setLineDash([]);

          // Setting lines
          const drawSet = (I, col, txt) => {
            const y = toY(I);
            ctx.strokeStyle = col; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + pw, y); ctx.stroke();
            ctx.fillStyle = col; ctx.font = 'bold 11.5px Consolas,monospace';
            ctx.fillText(txt, x0 + pw - 150, Math.max(y0 + 13, y - 5));
          };
          drawSet(Iset1, '#fb7185', `I段 = ${fmt(Iset1, 0)} A`);
          drawSet(Iset2, '#4ade80', `II段 = ${fmt(Iset2, 0)} A`);
          drawSet(Iset3, '#c4b5fd', `III段 = ${fmt(Iset3, 0)} A`);

          const ok1 = (lmin / st.lAB) * 100 >= 15;
          const ok2 = Ksen2 >= 1.3;
          const ok3 = Ksen3n >= 1.5 && Ksen3f >= 1.2;
          const allOk = ok1 && ok2 && ok3;
          scope.querySelector('#prBadge').textContent = allOk ? '✓ 三段全达标' : '⚠ 灵敏度告警';
          setMetrics(scope.querySelector('#prMetrics'), [
            { k: 'I 段保护范围', v: `${fmt(lmin / st.lAB * 100, 1)}%~${fmt(lmax / st.lAB * 100, 1)}%`, cls: ok1 ? 'good' : 'bad' },
            { k: 'II 段灵敏度 K_sen2', v: `${fmt(Ksen2, 2)} (≥1.3)`, cls: ok2 ? 'good' : 'bad' },
            { k: 'III 段近后备', v: `${fmt(Ksen3n, 2)} (≥1.5)`, cls: Ksen3n >= 1.5 ? 'good' : 'bad' },
            { k: 'III 段远后备', v: `${fmt(Ksen3f, 2)} (≥1.2)`, cls: Ksen3f >= 1.2 ? 'good' : 'bad' }
          ]);
          status.className = 'lab-status ' + (allOk ? 'ok' : 'warn');
          status.textContent = allOk
            ? `✓ 三段全部校验合格！I 段最小范围达 ${fmt(lmin / st.lAB * 100, 1)}%，II 段灵敏度 ${fmt(Ksen2, 2)} ≥ 1.3，III 段远后备 ${fmt(Ksen3f, 2)} ≥ 1.2。`
            : `⚠ 校验告警：${!ok1 ? 'I段最小范围<15% ' : ''}${!ok2 ? 'II段灵敏度<1.3(短线需与下级II段配合！) ' : ''}${!ok3 ? 'III段灵敏度不足' : ''}`;
        }
        draw();
      }
    }
  };
})();
