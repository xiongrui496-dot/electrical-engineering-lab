/* 大白学长 · 电气工程基础实验室 Core Engine */
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const AUTH_SALT = 'dabai-ee-lab-v1:';
  const AUTH_HASH = '1c46f3329be9b08aecfdceae1e99863475b2fdd0305b62258bc321c5f65416e8';
  const TRACKS = [
    { id: 0, label: '1–2章 系统认知', chaps: [1, 2] },
    { id: 1, label: '3–4章 设备与接线', chaps: [3, 4] },
    { id: 2, label: '5–7章 潮流·短路·设计', chaps: [5, 6, 7] },
    { id: 3, label: '8–11章 调频调压·稳定·继保', chaps: [8, 9, 10, 11] }
  ];

  const chapters = (window.EE_CHAPTERS || []).slice().sort((a, b) => a.num - b.num);
  const secIndex = [];
  const secMap = new Map();
  chapters.forEach(ch => {
    ch.sections.forEach(sec => {
      sec._chap = ch;
      secIndex.push(sec);
      secMap.set(sec.id, sec);
    });
  });

  const whutData = window.EE_WHUT_EXAMS || null;
  const whutBySec = new Map();
  const whutWritten = whutData ? [...(whutData.written2026 || []), ...(whutData.writtenPast || [])] : [];
  const whutIntPro = whutData && whutData.interview2026 ? (whutData.interview2026.proQuestions || []) : [];
  [...whutWritten, ...whutIntPro].forEach(item => {
    if (item.secId && secMap.has(item.secId)) {
      if (!whutBySec.has(item.secId)) whutBySec.set(item.secId, []);
      whutBySec.get(item.secId).push(item);
    }
  });

  let currentUser = '';
  let completed = [];
  let currentSec = null;
  let activeFilter = 'all';
  let activeWhutTab = '2026';
  let activeWhutChap = 0;

  /* ===== Pure-JS SHA-256 ===== */
  function sha256(str) {
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    const bytes = typeof TextEncoder !== 'undefined'
      ? new TextEncoder().encode(str)
      : Array.from(unescape(encodeURIComponent(str)), c => c.charCodeAt(0));
    const l = bytes.length, bl = l * 8, padLen = ((l + 9 + 63) >> 6) << 6;
    const m = new Uint8Array(padLen);
    m.set(bytes); m[l] = 0x80;
    const dv = new DataView(m.buffer);
    dv.setUint32(padLen - 8, Math.floor(bl / 0x100000000), false);
    dv.setUint32(padLen - 4, bl >>> 0, false);
    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let i = 0; i < padLen; i += 64) {
      for (let t = 0; t < 16; t++) w[t] = dv.getUint32(i + t * 4, false);
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
      }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let t = 0; t < 64; t++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ ((~e) & g);
        const t1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }
    return [h0, h1, h2, h3, h4, h5, h6, h7].map(v => v.toString(16).padStart(8, '0')).join('');
  }

  /* ===== Auth Persistence (localStorage + 1-year cookie) ===== */
  const normPass = v => String(v ?? '').trim().replace(/[\uFF10-\uFF19]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
  const authPath = () => location.pathname.replace(/[^/]*$/, '') || '/';
  const studyKey = n => n ? 'eeStudy_u_' + encodeURIComponent(n) : 'eeStudy';
  const lastKey = n => n ? 'eeLast_u_' + encodeURIComponent(n) : 'eeLast';
  const isUnlocked = () => document.documentElement.classList.contains('unlocked');

  function readAuth() {
    let r = null;
    try { r = localStorage.getItem('eeAuth'); } catch {}
    if (!r) {
      try {
        const m = document.cookie.match(/(?:^|;\s*)eeAuth=([^;]+)/);
        if (m) {
          r = decodeURIComponent(m[1]);
          try { localStorage.setItem('eeAuth', r); } catch {}
        }
      } catch {}
    }
    try { return JSON.parse(r || 'null'); } catch { return null; }
  }
  function writeAuth(obj) {
    const raw = JSON.stringify(obj);
    try { localStorage.setItem('eeAuth', raw); } catch {}
    try {
      document.cookie = 'eeAuth=' + encodeURIComponent(raw) + '; max-age=31536000; SameSite=Lax; path=' + authPath() + (location.protocol === 'https:' ? '; Secure' : '');
    } catch {}
  }
  function clearAuth() {
    try { localStorage.removeItem('eeAuth'); } catch {}
    try {
      const exp = '=; max-age=0; SameSite=Lax';
      document.cookie = 'eeAuth' + exp + '; path=' + authPath();
      document.cookie = 'eeAuth' + exp + '; path=/';
    } catch {}
  }
  function loadProfile() {
    const a = readAuth();
    currentUser = a && typeof a.name === 'string' ? a.name.trim().slice(0, 24) : '';
    try {
      const arr = JSON.parse(localStorage.getItem(studyKey(currentUser)) || '[]');
      completed = Array.isArray(arr) ? arr.filter(x => typeof x === 'string' && secMap.has(x)) : [];
    } catch { completed = []; }
    updateProgressUI();
  }
  function saveCompleted() {
    try { localStorage.setItem(studyKey(currentUser), JSON.stringify(completed)); } catch {}
    updateProgressUI();
  }

  /* ===== Inline Formatting: KaTeX + Red Highlighting (重点标红) ===== */
  const escHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const b64enc = s => btoa(unescape(encodeURIComponent(s)));
  const b64dec = s => decodeURIComponent(escape(atob(s)));

  function renderTex(tex, display, fallback) {
    try {
      if (window.katex && tex) {
        return window.katex.renderToString(tex, { displayMode: !!display, throwOnError: false, strict: false });
      }
    } catch {}
    return '<span class="eq-fallback">' + escHtml(fallback || tex) + '</span>';
  }

  function renderInline(str) {
    const s = String(str ?? '');
    const tokens = [];
    let raw = '', i = 0;
    while (i < s.length) {
      const start = s.indexOf('$', i);
      if (start === -1) { raw += s.slice(i); break; }
      if (start > 0 && s[start - 1] === '\\') { raw += s.slice(i, start - 1) + '$'; i = start + 1; continue; }
      let end = start + 1;
      while (end < s.length) {
        if (s[end] === '$' && s[end - 1] !== '\\') break;
        end++;
      }
      if (end >= s.length) { raw += s.slice(i); break; }
      raw += s.slice(i, start);
      const tex = s.slice(start + 1, end);
      raw += '\u0000M' + tokens.length + '\u0000';
      tokens.push(renderTex(tex, false, tex));
      i = end + 1;
    }
    return escHtml(raw)
      .replace(/==([\s\S]+?)==/g, '<mark class="hl-key">$1</mark>')
      .replace(/\*\*([\s\S]+?)\*\*/g, '<strong class="hl-bold">$1</strong>')
      .replace(/\u0000M(\d+)\u0000/g, (_, idx) => tokens[+idx]);
  }

  function plainText(str) {
    return String(str ?? '')
      .replace(/==|\*\*/g, '')
      .replace(/\$/g, '')
      .replace(/\\(?:text|mathrm|mathbf)\{([^}]*)\}/g, '$1')
      .replace(/\\d?frac\{([^}]*)\}\{([^}]*)\}/g, '$1/$2')
      .replace(/\\sqrt\{([^}]*)\}/g, '√($1)')
      .replace(/\\Delta/g, 'Δ').replace(/\\delta/g, 'δ').replace(/\\Sigma/g, 'Σ')
      .replace(/\\omega/g, 'ω').replace(/\\varphi|\\phi/g, 'φ').replace(/\\theta/g, 'θ')
      .replace(/\\tau/g, 'τ').replace(/\\beta/g, 'β').replace(/\\alpha/g, 'α')
      .replace(/\\mu/g, 'μ').replace(/\\pi/g, 'π').replace(/\\sigma/g, 'σ').replace(/\\nu/g, 'ν')
      .replace(/\\infty/g, '∞').replace(/\\cdot/g, '·').replace(/\\times/g, '×')
      .replace(/\\pm/g, '±').replace(/\\le/g, '≤').replace(/\\ge/g, '≥').replace(/\\neq/g, '≠')
      .replace(/\\approx/g, '≈').replace(/\\to/g, '→').replace(/\\parallel/g, '∥')
      .replace(/\\circ/g, '°').replace(/\\Omega/g, 'Ω').replace(/\\,/g, ' ').replace(/\\;/g, ' ')
      .replace(/\^\{([^}]*)\}/g, '^($1)').replace(/_\{([^}]*)\}/g, '_$1')
      .replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();
  }

  window.EE_RENDER = { renderInline, renderTex, escHtml };

  /* ===== Progress UI ===== */
  function updateProgressUI() {
    const tot = secIndex.length, n = completed.length;
    if ($('userLabel')) $('userLabel').textContent = currentUser ? '当前学员：' + currentUser + '（独立进度）' : '当前设备 · 独立进度';
    if ($('userProg')) $('userProg').textContent = n + ' / ' + tot + ' 已学';
    if ($('bookProgress')) $('bookProgress').textContent = '已学 ' + n + ' / ' + tot + ' 节（' + Math.round(tot ? n * 100 / tot : 0) + '%）';
    if ($('progFill')) $('progFill').style.width = (tot ? Math.min(100, n * 100 / tot) : 0) + '%';
    if (currentSec) {
      const done = completed.includes(currentSec.id);
      const txt = done ? '✓ 已学本节' : '标记已学';
      if ($('doneTopBtn')) $('doneTopBtn').textContent = txt;
      if ($('doneBtn')) {
        $('doneBtn').textContent = txt;
        $('doneBtn').classList.toggle('done', done);
      }
      document.querySelectorAll('.sec-pill').forEach(b => b.classList.toggle('done', completed.includes(b.dataset.id)));
      document.querySelectorAll('.chap-btn').forEach(b => {
        const ch = chapters.find(c => c.id === b.dataset.chap);
        if (!ch) return;
        const cDone = ch.sections.filter(s => completed.includes(s.id)).length;
        const span = b.querySelector('.chap-cnt');
        if (span) span.textContent = cDone + '/' + ch.sections.length;
      });
    }
  }

  /* ===== Navigation Render ===== */
  function renderTrackNav(activeTrack) {
    const el = $('trackNav');
    el.innerHTML = '';
    TRACKS.forEach(tr => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = tr.label;
      btn.className = tr.id === activeTrack ? 'chosen' : '';
      btn.onclick = () => {
        const firstCh = chapters.find(c => c.track === tr.id);
        if (firstCh && firstCh.sections[0]) showSection(firstCh.sections[0].id);
      };
      el.appendChild(btn);
    });
  }

  function renderChapBar(activeChap) {
    const el = $('chapBar');
    el.innerHTML = '';
    chapters.filter(c => c.track === activeChap.track).forEach(ch => {
      const cDone = ch.sections.filter(s => completed.includes(s.id)).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.chap = ch.id;
      btn.className = 'chap-btn' + (ch.id === activeChap.id ? ' active' : '');
      btn.innerHTML = '<span>第' + ch.num + '章 ' + escHtml(ch.short) + '</span><span class="chap-cnt">' + cDone + '/' + ch.sections.length + '</span>';
      btn.onclick = () => showSection(ch.sections[0].id);
      el.appendChild(btn);
    });
  }

  function renderSecNav(activeChap, activeSec) {
    const el = $('secNav');
    el.innerHTML = '';
    activeChap.sections.forEach(sec => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.id = sec.id;
      btn.className = 'sec-pill'
        + (sec.tier === '进阶篇' ? ' adv' : '')
        + (completed.includes(sec.id) ? ' done' : '')
        + (sec.id === activeSec.id ? ' active' : '');
      let tags = '';
      if (whutBySec.has(sec.id)) tags += '<span class="mini-tag mini-whut" title="命中武理复试真题">真题</span>';
      if (sec.examples && sec.examples.length) tags += '<span class="mini-tag mini-ex" title="含' + sec.examples.length + '道例题">例' + sec.examples.length + '</span>';
      if (sec.labId) tags += '<span class="mini-tag mini-lab" title="含互动仿真">仿真</span>';
      btn.innerHTML = '<span>' + escHtml(sec.num) + ' ' + renderInline(sec.title) + '</span>' + tags;
      btn.onclick = () => showSection(sec.id);
      el.appendChild(btn);
    });
  }

  /* ===== WHUT Exam Card Renderer ===== */
  function renderWhutCard(item, opts) {
    const inModal = !!(opts && opts.inModal);
    const isPast = item.year === '往年经典';
    const isInt = !item.year;
    const yearCls = isInt ? ' int' : (isPast ? ' past' : '');
    const yearLabel = isInt ? '2026 面试' : (item.year + (item.num ? ' 第 ' + item.num + ' 题' : ''));
    const typeLabel = isInt ? (item.subject || '专业课高频提问') : (item.type || '简答');
    const secJumpBtn = inModal && item.secId && secMap.has(item.secId)
      ? '<button type="button" class="whut-jump-btn" data-whut-sec="' + escHtml(item.secId) + '">前往 ' + escHtml(item.secId) + ' 节精学 →</button>'
      : '';
    let bodyHtml = '';
    if (item.steps && item.steps.length) {
      bodyHtml += item.steps.map(st =>
        '<div class="ex-step">'
        + '<div class="ex-step-title">' + renderInline(st.title) + '</div>'
        + (st.content ? '<div class="ex-step-body">' + renderInline(st.content) + '</div>' : '')
        + (st.math ? '<div class="ex-step-math">' + renderTex(st.math, true, '') + '</div>' : '')
        + '</div>'
      ).join('');
    }
    if (item.points && item.points.length) {
      bodyHtml += '<ul class="whut-points">' + item.points.map(p => '<li>' + renderInline(p) + '</li>').join('') + '</ul>';
    }
    if (item.answer) bodyHtml += '<div class="ex-answer"><strong>最终答案：</strong>' + renderInline(item.answer) + '</div>';
    if (item.trap) bodyHtml += '<div class="ex-trap">' + renderInline(item.trap) + '</div>';
    const rels = (item.relatedSecs || []).filter(r => secMap.has(r));
    const relHtml = rels.length
      ? '<div class="whut-related"><span>关联章节：</span>' + rels.map(r => '<button type="button" data-whut-sec="' + escHtml(r) + '">' + escHtml(r) + ' 节</button>').join('') + '</div>'
      : '';
    return '<article class="whut-card" id="' + escHtml((inModal ? 'm-' : '') + (item.id || '')) + '">'
      + '<div class="whut-head"><div class="whut-head-left">'
      + '<span class="whut-tag-year' + yearCls + '">' + escHtml(yearLabel) + '</span>'
      + '<span class="whut-tag-type">' + escHtml(typeLabel) + '</span>'
      + '<h3>' + renderInline(item.title) + '</h3>'
      + '</div>' + secJumpBtn + '</div>'
      + (item.question && item.question !== item.title ? '<div class="whut-problem">' + renderInline(item.question) + '</div>' : '')
      + (item.svg ? '<div class="ex-svg">' + item.svg + '</div>' : '')
      + '<details class="ex-details whut-details"' + (inModal ? '' : ' open') + '>'
      + '<summary>' + (item.steps ? '查看完整分步计算与高分解析' : '查看满分参考要点与阅卷踩分点') + '</summary>'
      + '<div class="ex-sol-body">' + bodyHtml + relHtml + '</div></details></article>';
  }

  /* ===== Accordion Expand/Collapse All Sync ===== */
  function syncToggleAllBtns() {
    const details = Array.from(document.querySelectorAll('#exampleList > .ex-card > details'));
    const hasEx = details.length > 0;
    const allOpen = hasEx && details.every(d => d.open);
    [$('toggleAllExBtn'), $('toggleAllExInner')].forEach(btn => {
      if (!btn) return;
      btn.hidden = !hasEx;
      btn.setAttribute('aria-expanded', String(allOpen));
      btn.textContent = allOpen ? '折叠全部解答' : '展开全部解答';
    });
  }
  function toggleAllExamples() {
    const details = Array.from(document.querySelectorAll('#exampleList > .ex-card > details'));
    if (!details.length) return;
    const expand = !details.every(d => d.open);
    details.forEach(d => { d.open = expand; });
    syncToggleAllBtns();
  }
  document.addEventListener('toggle', e => {
    if (e.target && e.target.matches('#exampleList > .ex-card > details')) syncToggleAllBtns();
  }, { capture: true });

  /* ===== Render Main Section View ===== */
  function showSection(id, skipHash) {
    const sec = secMap.get(id) || secIndex[0];
    if (!sec) return;
    currentSec = sec;
    const ch = sec._chap;
    if (!skipHash && location.hash.slice(1) !== sec.id) {
      try { history.replaceState(null, '', '#' + sec.id); } catch { location.hash = sec.id; }
    }
    try { localStorage.setItem(lastKey(currentUser), sec.id); } catch {}

    renderTrackNav(ch.track);
    renderChapBar(ch);
    renderSecNav(ch, sec);

    // Hero
    $('secEyebrow').textContent = '第 ' + ch.num + ' 章 · ' + ch.short + ' · ' + sec.num + ' 节';
    $('secTier').textContent = sec.tier;
    $('secTier').className = 'tier-badge' + (sec.tier === '进阶篇' ? ' adv' : '');
    const whutHits = whutBySec.get(sec.id) || [];
    $('secWhutBadge').hidden = !whutHits.length;
    if (whutHits.length) $('secWhutBadge').textContent = '命中 ' + whutHits.length + ' 道武理真题';
    const exCnt = (sec.examples || []).length;
    $('secExBadge').hidden = !exCnt;
    $('secExBadge').textContent = '含 ' + exCnt + ' 道计算/分析例题';
    $('secLabBadge').hidden = !sec.labId;
    $('secTitle').innerHTML = renderInline(sec.num + ' ' + sec.title);
    $('secLead').innerHTML = renderInline(sec.lead || '');
    $('toastMsg').textContent = '';

    // Quick Anchor Bar
    const anchors = [];
    if (sec.redHighlights && sec.redHighlights.length) anchors.push(['#redSummaryCard', '必背红线', 'anchor-ex']);
    if (whutHits.length) anchors.push(['#whutSection', '武理真题 (' + whutHits.length + ')', 'anchor-whut']);
    if (sec.labId) anchors.push(['#labSection', '互动仿真', '']);
    if (sec.formulas && sec.formulas.length) anchors.push(['#formulaSection', '核心公式 (' + sec.formulas.length + ')', '']);
    anchors.push(['#knowledgeSection', '知识点精讲', '']);
    if (exCnt) anchors.push(['#exampleSection', '计算例题 (' + exCnt + ')', 'anchor-ex']);
    if ((sec.pitfalls && sec.pitfalls.length) || (sec.checks && sec.checks.length)) anchors.push(['#pitfallSection', '易错与自测', '']);
    $('anchorBar').innerHTML = anchors.map(([href, label, cls]) => '<a class="' + cls + '" href="' + href + '">' + escHtml(label) + '</a>').join('');

    // Red Summary Card
    if (sec.redHighlights && sec.redHighlights.length) {
      $('redSummaryCard').hidden = false;
      $('redSummaryList').innerHTML = sec.redHighlights.map(h => '<li>' + renderInline(h) + '</li>').join('');
    } else {
      $('redSummaryCard').hidden = true;
    }

    // WHUT Real Exam Section Hits
    if (whutHits.length) {
      $('whutSection').hidden = false;
      $('whutSecCount').textContent = '命中 ' + whutHits.length + ' 题';
      $('whutSecList').innerHTML = whutHits.map(item => renderWhutCard(item, { inModal: false })).join('');
      $('whutSecList').querySelectorAll('[data-whut-sec]').forEach(btn => {
        btn.onclick = () => showSection(btn.dataset.whutSec);
      });
    } else {
      $('whutSection').hidden = true;
      $('whutSecList').innerHTML = '';
    }

    // Interactive Lab
    const labDef = sec.labId && window.EE_LABS ? window.EE_LABS[sec.labId] : null;
    if (labDef) {
      $('labSection').hidden = false;
      $('labHeading').textContent = '互动仿真实验台 · ' + labDef.title;
      $('labTag').textContent = labDef.tag || '实时仿真';
      $('labMount').innerHTML = '';
      try {
        labDef.mount($('labMount'), { secId: sec.id, renderInline, renderTex, escHtml });
      } catch (err) {
        console.error('Lab mount failed:', sec.labId, err);
        $('labMount').innerHTML = '<p class="muted">仿真模块加载异常：' + escHtml(err.message || err) + '</p>';
      }
    } else {
      $('labSection').hidden = true;
      $('labMount').innerHTML = '';
    }

    // Formulas
    if (sec.formulas && sec.formulas.length) {
      $('formulaSection').hidden = false;
      $('formulaCount').textContent = sec.formulas.length + ' 条核心公式';
      $('formulaGrid').innerHTML = sec.formulas.map((f, idx) => {
        const wide = f.wide || (sec.formulas.length % 2 === 1 && idx === sec.formulas.length - 1);
        return '<div class="formula-card' + (wide ? ' wide' : '') + '">'
          + '<div class="eq-head"><span class="eq-badge">式 ' + escHtml(sec.num + '.' + (idx + 1)) + ' · ' + renderInline(f.name) + '</span></div>'
          + '<div class="eq-math">' + renderTex(f.tex, true, f.name) + '</div>'
          + (f.vars ? '<div class="eq-vars">' + renderInline(f.vars) + '</div>' : '')
          + (f.note ? '<div class="eq-note">' + renderInline(f.note) + '</div>' : '')
          + '</div>';
      }).join('');
    } else {
      $('formulaSection').hidden = true;
    }

    // Detailed Knowledge Blocks
    const secFig = window.EE_SECTION_SVGS && window.EE_SECTION_SVGS[sec.id];
    const secFigHtml = secFig
      ? '<figure class="kp-figure">' + secFig.svg
        + (secFig.caption ? '<figcaption class="fig-cap">' + renderInline(secFig.caption) + '</figcaption>' : '')
        + '</figure>'
      : '';
    $('knowledgeBlocks').innerHTML = secFigHtml + (sec.blocks || []).map(b => {
      let html = '<article class="kp-block">';
      if (b.heading) html += '<h3>' + renderInline(b.heading) + '</h3>';
      (b.paragraphs || []).forEach(p => { html += '<p>' + renderInline(p) + '</p>'; });
      if (b.bullets && b.bullets.length) {
        html += '<ul>' + b.bullets.map(li => '<li>' + renderInline(li) + '</li>').join('') + '</ul>';
      }
      if (b.table && b.table.headers && b.table.rows) {
        const cap = b.table.caption || (b.heading ? b.heading + ' 对比表' : '参数对照表');
        html += '<div class="table-wrapper" tabindex="0" role="region" aria-label="' + escHtml(plainText(cap)) + '">'
          + '<table class="data-table"><caption>' + renderInline(cap) + '</caption><thead><tr>'
          + b.table.headers.map(h => '<th scope="col">' + renderInline(h) + '</th>').join('')
          + '</tr></thead><tbody>'
          + b.table.rows.map(row => '<tr>' + row.map((cell, ci) =>
            ci === 0
              ? '<th scope="row">' + renderInline(cell) + '</th>'
              : '<td data-label="' + escHtml(plainText(b.table.headers[ci])) + '">' + renderInline(cell) + '</td>'
          ).join('') + '</tr>').join('')
          + '</tbody></table></div>';
      }
      if (b.intuition) html += '<div class="intuition-box">' + renderInline(b.intuition) + '</div>';
      html += '</article>';
      return html;
    }).join('');

    // Worked Calculation Examples
    if (exCnt) {
      $('exampleSection').hidden = false;
      $('exampleCount').textContent = '共 ' + exCnt + ' 道精解例题';
      $('exampleList').innerHTML = sec.examples.map(ex => {
        const extFig = window.EE_EXAMPLE_SVGS && window.EE_EXAMPLE_SVGS[ex.id];
        const svgStr = ex.svg || (extFig && extFig.svg) || '';
        const capStr = (extFig && extFig.caption) || (window.EE_EXAMPLE_CAPTIONS && window.EE_EXAMPLE_CAPTIONS[ex.id]) || '';
        const probFigHtml = svgStr
          ? '<figure class="ex-svg">' + svgStr
            + (capStr ? '<figcaption class="fig-cap">' + renderInline(capStr) + '</figcaption>' : '')
            + '</figure>'
          : '';
        const solFig = window.EE_SOLUTION_SVGS && window.EE_SOLUTION_SVGS[ex.id];
        const solFigHtml = solFig
          ? '<figure class="ex-svg ex-sol-svg">' + solFig.svg
            + (solFig.caption ? '<figcaption class="fig-cap">' + renderInline(solFig.caption) + '</figcaption>' : '')
            + '</figure>'
          : '';
        const stepsHtml = (ex.steps || []).map(st =>
          '<div class="ex-step">'
          + '<div class="ex-step-title">' + renderInline(st.title) + '</div>'
          + (st.content ? '<div class="ex-step-body">' + renderInline(st.content) + '</div>' : '')
          + (st.math ? '<div class="ex-step-math">' + renderTex(st.math, true, '') + '</div>' : '')
          + '</div>'
        ).join('');
        return '<article class="ex-card" id="' + escHtml(ex.id || '') + '">'
          + '<div class="ex-head"><h3>' + renderInline(ex.title) + '</h3>'
          + (ex.tag ? '<span class="ex-tag">' + escHtml(ex.tag) + '</span>' : '') + '</div>'
          + '<div class="ex-problem">' + renderInline(ex.problem) + '</div>'
          + probFigHtml
          + (ex.hint ? '<div class="ex-hint"><strong>解题思路：</strong>' + renderInline(ex.hint) + '</div>' : '')
          + '<details class="ex-details" open>'
          + '<summary>查看分步计算与解析（可点击折叠自测）</summary>'
          + '<div class="ex-sol-body">' + stepsHtml + solFigHtml
          + (ex.answer ? '<div class="ex-answer"><strong>最终答案：</strong>' + renderInline(ex.answer) + '</div>' : '')
          + (ex.trap ? '<div class="ex-trap">' + renderInline(ex.trap) + '</div>' : '')
          + '</div></details></article>';
      }).join('');
    } else {
      $('exampleSection').hidden = true;
      $('exampleList').innerHTML = '';
    }
    syncToggleAllBtns();

    // Pitfalls & Checks
    const hasPit = sec.pitfalls && sec.pitfalls.length;
    const hasChk = sec.checks && sec.checks.length;
    $('pitfallSection').hidden = !(hasPit || hasChk);
    $('pitfallBox').hidden = !hasPit;
    $('checkBox').hidden = !hasChk;
    if (hasPit) $('pitfallList').innerHTML = sec.pitfalls.map(p => '<li>' + renderInline(p) + '</li>').join('');
    if (hasChk) {
      $('checkList').innerHTML = sec.checks.map(c =>
        '<details class="qa-item"><summary>' + renderInline(c.q) + '</summary>'
        + '<div class="qa-ans">' + renderInline(c.a) + '</div></details>'
      ).join('');
    }

    // Prev / Next
    const pos = secIndex.indexOf(sec);
    $('prevBtn').disabled = pos <= 0;
    $('nextBtn').disabled = pos >= secIndex.length - 1;
    $('prevBtn').onclick = () => { if (pos > 0) showSection(secIndex[pos - 1].id); };
    $('nextBtn').onclick = () => { if (pos < secIndex.length - 1) showSection(secIndex[pos + 1].id); };

    updateProgressUI();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ===== Catalog Search & Filter ===== */
  function secSearchBlob(sec) {
    if (sec._blob) return sec._blob;
    const whuts = whutBySec.get(sec.id) || [];
    const parts = [
      sec.num, sec.title, sec.lead, sec.tier,
      (sec.redHighlights || []).join(' '),
      (sec.formulas || []).map(f => f.name + ' ' + f.vars + ' ' + (f.note || '')).join(' '),
      (sec.blocks || []).map(b => (b.heading || '') + ' ' + (b.paragraphs || []).join(' ') + ' ' + (b.bullets || []).join(' ')).join(' '),
      (sec.examples || []).map(e => e.title + ' ' + e.problem + ' ' + (e.answer || '')).join(' '),
      (sec.pitfalls || []).join(' '),
      whuts.length ? '武理 武汉理工 复试真题 真题 ' + whuts.map(w => (w.year || '2026 面试') + ' ' + w.title + ' ' + w.question).join(' ') : ''
    ];
    sec._blob = parts.join(' ').toLowerCase();
    return sec._blob;
  }

  function renderCatalog() {
    const q = ($('searchInput').value || '').trim().toLowerCase();
    const list = $('catalogList');
    let html = '';
    let matched = 0;
    chapters.forEach(ch => {
      const secs = ch.sections.filter(sec => {
        if (activeFilter === 'whut' && !whutBySec.has(sec.id)) return false;
        if (activeFilter === 'ex' && !(sec.examples && sec.examples.length)) return false;
        if (activeFilter === 'lab' && !sec.labId) return false;
        if (activeFilter === 'base' && sec.tier !== '基础篇') return false;
        if (activeFilter === 'adv' && sec.tier !== '进阶篇') return false;
        if (activeFilter === 'todo' && completed.includes(sec.id)) return false;
        if (q && !secSearchBlob(sec).includes(q) && !ch.title.toLowerCase().includes(q)) return false;
        return true;
      });
      if (!secs.length) return;
      matched += secs.length;
      const cDone = ch.sections.filter(s => completed.includes(s.id)).length;
      html += '<section class="cat-group"><h3>' + escHtml(ch.title) + ' <span class="pill">' + cDone + '/' + ch.sections.length + '</span></h3><div class="cat-grid">';
      secs.forEach(sec => {
        const doneDot = completed.includes(sec.id) ? '<span style="color:#16a34a;font-size:12px">✓</span>' : '';
        const wCnt = (whutBySec.get(sec.id) || []).length;
        const tags = (wCnt ? '<span class="mini-tag mini-whut">武理×' + wCnt + '</span>' : '')
          + (sec.examples && sec.examples.length ? '<span class="mini-tag mini-ex">例' + sec.examples.length + '</span>' : '')
          + (sec.labId ? '<span class="mini-tag mini-lab">互动</span>' : '');
        html += '<button type="button" class="cat-item" data-jump="' + escHtml(sec.id) + '">'
          + '<div class="cat-item-top"><span class="cat-item-num">' + escHtml(sec.num) + '</span>' + doneDot + '<span>' + renderInline(sec.title) + '</span>' + tags + '</div>'
          + '<div class="cat-item-snip">' + escHtml(sec.tier + ' · ' + plainText(sec.lead || '').slice(0, 44) + '…') + '</div>'
          + '</button>';
      });
      html += '</div></section>';
    });
    if (!matched) html = '<p class="muted" style="padding:18px 4px;text-align:center">没有找到匹配「' + escHtml($('searchInput').value) + '」的章节或考点，换个关键词试试。</p>';
    list.innerHTML = html;
    list.querySelectorAll('[data-jump]').forEach(btn => {
      btn.onclick = () => {
        $('bookDlg').close();
        showSection(btn.dataset.jump);
      };
    });
  }

  /* ===== 8 Interactive Labs Quick Directory ===== */
  function openLabsDirectory() {
    const grid = $('labsDirGrid');
    const labs = window.EE_LABS || {};
    const labOrder = [
      ['voltage', '1.5', '额定电压与变压器分接头'],
      ['neutral', '4.3', '中性点接地与消弧线圈相量'],
      ['powerflow', '5.2', '输电线路潮流与电压降落'],
      ['shortcircuit', '6.3', '短路瞬态波形与不对称短路'],
      ['equip', '7.6', '热稳定效应与设备校验'],
      ['freqvolt', '8.2', '一次/二次调频与分接头调压'],
      ['stability', '9.5', '功角特性与等面积定则'],
      ['protection', '10.4', '三段式电流保护整定范围']
    ];
    grid.innerHTML = labOrder.filter(([k]) => labs[k]).map(([k, secId, label]) =>
      '<button type="button" class="labs-dir-card" data-sec="' + secId + '">'
      + '<b>' + escHtml(label) + '</b>'
      + '<small>对应 ' + secId + ' 节 · ' + escHtml(labs[k].desc || labs[k].tag || '实时交互计算与绘图') + '</small>'
      + '</button>'
    ).join('');
    grid.querySelectorAll('[data-sec]').forEach(btn => {
      btn.onclick = () => {
        $('labsDlg').close();
        showSection(btn.dataset.sec);
        setTimeout(() => { const el = $('labSection'); if (el && !el.hidden) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
      };
    });
    $('labsDlg').showModal();
  }

  /* ===== WHUT Real Exam Bank Modal ===== */
  function getChapNumForItem(item) {
    if (!item || !item.secId) return 0;
    const sec = secMap.get(item.secId);
    return sec && sec._chap ? sec._chap.num : 0;
  }

  function renderWhutChapMap() {
    const mapEl = $('whutChapMap');
    if (!whutData || !mapEl) return;
    const counts = new Map();
    [...whutWritten, ...whutIntPro].forEach(it => {
      const n = getChapNumForItem(it);
      if (n) counts.set(n, (counts.get(n) || 0) + 1);
    });
    const sorted = [...counts.entries()].sort((a, b) => a[0] - b[0]);
    let html = '<span class="whut-map-label">章节分布：</span>'
      + '<button type="button" class="whut-map-chip' + (activeWhutChap === 0 ? ' active' : '') + '" data-wchap="0">全部</button>';
    sorted.forEach(([num, cnt]) => {
      html += '<button type="button" class="whut-map-chip' + (activeWhutChap === num ? ' active' : '') + '" data-wchap="' + num + '">第' + num + '章(' + cnt + ')</button>';
    });
    mapEl.innerHTML = html;
    mapEl.querySelectorAll('[data-wchap]').forEach(btn => {
      btn.onclick = () => {
        activeWhutChap = +btn.dataset.wchap;
        renderWhutChapMap();
        renderWhutModalBody();
      };
    });
  }

  function renderWhutModalBody() {
    const body = $('whutDlgBody');
    if (!whutData || !body) return;
    $('whutTabs').querySelectorAll('[data-tab]').forEach(b => {
      const on = b.dataset.tab === activeWhutTab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    const byChap = item => activeWhutChap === 0 || getChapNumForItem(item) === activeWhutChap;
    let html = '';

    if (activeWhutTab === '2026') {
      const list = (whutData.written2026 || []).filter(byChap);
      html = list.length
        ? list.map(it => renderWhutCard(it, { inModal: true })).join('')
        : '<p class="muted" style="padding:18px 4px;text-align:center">第 ' + activeWhutChap + ' 章暂无 2026 笔试回忆题，点上方「全部」查看全部题目。</p>';
    } else if (activeWhutTab === 'past') {
      const list = (whutData.writtenPast || []).filter(byChap);
      html = list.length
        ? list.map(it => renderWhutCard(it, { inModal: true })).join('')
        : '<p class="muted" style="padding:18px 4px;text-align:center">第 ' + activeWhutChap + ' 章暂无往年经典笔试题，点上方「全部」查看全部题目。</p>';
    } else {
      const m = whutData.meta || {};
      const iv = whutData.interview2026 || {};
      const statsRows = (m.stats2026 || []).map(row =>
        '<tr>' + row.map((cell, ci) =>
          ci === 0 ? '<th scope="row">' + escHtml(cell) + '</th>'
            : '<td data-label="' + escHtml(['招生专业/方向', '进复试', '实际录取', '复录比', '复试线', '最高/最低', '录取均分'][ci]) + '">' + escHtml(cell) + '</td>'
        ).join('') + '</tr>'
      ).join('');
      html += '<div class="whut-meta-grid">'
        + '<div class="whut-meta-card accent"><b class="card-ttl">计分规则与参考书目</b><div>' + renderInline(m.scoring || '') + '</div><div style="margin-top:6px"><strong>参考书：</strong>' + renderInline(m.book || '') + '</div></div>'
        + '<div class="whut-meta-card"><b class="card-ttl">2027 拟招变化与面试范围</b><div>' + renderInline(m.changes2027 || '') + '</div><div style="margin-top:6px">' + renderInline(m.interviewScope || '') + '</div></div>'
        + '</div>';
      html += '<div class="table-wrapper" tabindex="0" role="region" aria-label="2026 武汉理工大学电气考研录取数据">'
        + '<table class="data-table"><caption>2026 年武汉理工大学电气考研实际录取数据（普通计划）</caption>'
        + '<thead><tr><th scope="col">招生专业 / 方向</th><th scope="col">进复试</th><th scope="col">实际录取</th><th scope="col">复录比</th><th scope="col">复试线</th><th scope="col">最高 / 最低分</th><th scope="col">录取均分</th></tr></thead>'
        + '<tbody>' + statsRows + '</tbody></table></div>'
        + '<p class="muted" style="margin:-4px 0 8px">' + renderInline(m.statsNote || '') + '</p>';
      const proList = (iv.proQuestions || []).filter(byChap);
      html += '<div class="whut-interview-block"><h3>专业课高频提问（' + escHtml(iv.date || '2026 面试') + '）</h3>'
        + (proList.length ? proList.map(it => renderWhutCard(it, { inModal: true })).join('') : '<p class="muted">第 ' + activeWhutChap + ' 章无直接对应面试题，点上方「全部」查看全部 5 题。</p>')
        + '</div>';
      html += '<div class="whut-interview-block"><h3>英语面试真实问题（3 题）</h3><div class="whut-eng-list">'
        + (iv.englishQuestions || []).map(e => '<div class="whut-eng-item"><strong class="eng-q">' + escHtml(e.q) + '</strong><div>' + renderInline(e.tip) + '</div></div>').join('')
        + '</div></div>';
      html += '<div class="whut-interview-block"><h3>综合 / 简历追问与底线提醒</h3><ul class="whut-points">'
        + (iv.generalTips || []).map(t => '<li>' + renderInline(t) + '</li>').join('')
        + '</ul></div>';
    }

    body.innerHTML = html;
    body.querySelectorAll('[data-whut-sec]').forEach(btn => {
      btn.onclick = () => {
        const target = btn.dataset.whutSec;
        $('whutDlg').close();
        showSection(target);
        setTimeout(() => {
          const el = $('whutSection');
          if (el && !el.hidden) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      };
    });
  }

  function openWhutModal(initialTab) {
    if (!whutData) return;
    activeWhutTab = initialTab || '2026';
    activeWhutChap = 0;
    const total = (whutData.written2026 || []).length + (whutData.writtenPast || []).length + whutIntPro.length;
    if ($('whutTotalPill')) $('whutTotalPill').textContent = total + ' 题全解';
    renderWhutChapMap();
    renderWhutModalBody();
    $('whutDlg').showModal();
  }

  /* ===== Light-dismiss fallback for <dialog closedby="any"> ===== */
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach(dlg => {
      let pressedOutside = false;
      dlg.addEventListener('pointerdown', e => { pressedOutside = outside(e, dlg); });
      dlg.addEventListener('pointerup', e => { if (pressedOutside && outside(e, dlg)) dlg.close(); });
    });
  }

  /* ===== Bind Events ===== */
  const whutChip = document.querySelector('#filterChips [data-filter="whut"]');
  if (whutChip) whutChip.textContent = '武理真题 (' + whutBySec.size + '节)';

  function toggleDone() {
    if (!currentSec) return;
    const idx = completed.indexOf(currentSec.id);
    if (idx === -1) completed.push(currentSec.id);
    else completed.splice(idx, 1);
    saveCompleted();
  }
  $('doneTopBtn').onclick = toggleDone;
  $('doneBtn').onclick = toggleDone;

  $('focusRedBtn').onclick = () => {
    const active = !document.body.classList.contains('focus-red');
    document.body.classList.toggle('focus-red', active);
    $('focusRedBtn').setAttribute('aria-pressed', String(active));
    $('focusRedBtn').textContent = active ? '退出只看重点' : '只看红标重点';
  };
  $('toggleAllExBtn').onclick = toggleAllExamples;
  $('toggleAllExInner').onclick = toggleAllExamples;

  $('shareBtn').onclick = async () => {
    if (!currentSec) return;
    const url = location.href.split('#')[0] + '#' + currentSec.id;
    try {
      await navigator.clipboard.writeText(url);
      $('toastMsg').textContent = '已复制本节链接，发给同学打开即可直达 ' + currentSec.num + ' 节。';
    } catch {
      $('toastMsg').textContent = '当前地址：' + url;
    }
  };

  $('brandHome').onclick = e => { e.preventDefault(); showSection('1.1'); };
  $('openWhutBtn').onclick = () => openWhutModal('2026');
  $('openWhutFromSec').onclick = () => openWhutModal('2026');
  $('closeWhutDlg').onclick = () => $('whutDlg').close();
  $('whutTabs').querySelectorAll('[data-tab]').forEach(btn => {
    btn.onclick = () => {
      activeWhutTab = btn.dataset.tab;
      renderWhutModalBody();
    };
  });
  $('openLabsBtn').onclick = openLabsDirectory;
  $('closeLabsDlg').onclick = () => $('labsDlg').close();

  $('openBook').onclick = () => {
    updateProgressUI();
    renderCatalog();
    $('bookDlg').showModal();
    try { $('searchInput').focus(); } catch {}
  };
  $('closeBook').onclick = () => $('bookDlg').close();
  $('searchInput').oninput = renderCatalog;
  $('filterChips').querySelectorAll('.chip').forEach(btn => {
    btn.onclick = () => {
      activeFilter = btn.dataset.filter;
      $('filterChips').querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b === btn));
      renderCatalog();
    };
  });

  /* ===== Auth Form ===== */
  const authPass = $('authPass'), authName = $('authName'), authErr = $('authErr'), togglePass = $('togglePass');
  function setPassVisible(show) {
    authPass.type = show ? 'text' : 'password';
    togglePass.setAttribute('aria-pressed', String(show));
    togglePass.setAttribute('aria-label', show ? '隐藏口令' : '显示口令');
    togglePass.textContent = show ? '隐藏' : '显示';
  }
  togglePass.onclick = () => setPassVisible(authPass.type === 'password');
  authPass.oninput = () => { authErr.textContent = ''; authPass.removeAttribute('aria-invalid'); };
  $('authForm').onsubmit = e => {
    e.preventDefault();
    const pwd = normPass(authPass.value), name = authName.value.trim().slice(0, 24);
    if (!pwd) {
      authErr.textContent = '请输入访问口令。';
      authPass.setAttribute('aria-invalid', 'true');
      authPass.focus(); return;
    }
    if (sha256(AUTH_SALT + pwd) !== AUTH_HASH) {
      authErr.textContent = '口令不正确，请核对后重新输入。';
      authPass.setAttribute('aria-invalid', 'true');
      authPass.focus(); authPass.select(); return;
    }
    authErr.textContent = ''; authPass.removeAttribute('aria-invalid'); setPassVisible(false);
    writeAuth({ t: AUTH_HASH, name });
    document.documentElement.classList.add('unlocked');
    loadProfile();
    let savedLast = ''; try { savedLast = localStorage.getItem(lastKey(currentUser)) || ''; } catch {}
    showSection(location.hash.slice(1) || savedLast || '1.1');
  };

  /* ===== Password-free Nickname Switch ===== */
  $('switchUserBtn').onclick = () => {
    $('editName').value = currentUser;
    $('userDlg').showModal();
    try { $('editName').focus(); $('editName').select(); } catch {}
  };
  $('closeUserDlg').onclick = () => $('userDlg').close();
  $('userForm').onsubmit = e => {
    e.preventDefault();
    const name = $('editName').value.trim().slice(0, 24);
    writeAuth({ t: AUTH_HASH, name });
    loadProfile();
    $('userDlg').close();
    $('toastMsg').textContent = currentUser
      ? '已切换到「' + currentUser + '」的独立进度（免重输口令）'
      : '已切换到当前设备默认进度（免重输口令）';
  };
  $('lockNowBtn').onclick = () => {
    $('userDlg').close();
    clearAuth();
    document.documentElement.classList.remove('unlocked');
    authName.value = currentUser;
    authPass.value = '';
    authErr.textContent = ''; authPass.removeAttribute('aria-invalid'); setPassVisible(false);
    try { authPass.focus(); } catch {}
  };

  /* ===== Backup / Restore (EE1:) ===== */
  const makeBackupCode = () => 'EE1:' + b64enc(JSON.stringify({ u: currentUser, c: completed }));
  function parseBackupCode(raw) {
    const s = String(raw || '').trim();
    if (!s.startsWith('EE1:')) throw new Error('进度码应以 EE1: 开头');
    const obj = JSON.parse(b64dec(s.slice(4)));
    if (!obj || !Array.isArray(obj.c)) throw new Error('进度码内容无效');
    return [...new Set(obj.c.filter(x => typeof x === 'string' && secMap.has(x)))];
  }
  $('backupBtn').onclick = () => {
    $('backupExport').value = makeBackupCode();
    $('backupImport').value = '';
    $('backupMsg').textContent = '';
    $('backupDlg').showModal();
  };
  $('closeBackup').onclick = () => $('backupDlg').close();
  $('copyBackup').onclick = async () => {
    try {
      await navigator.clipboard.writeText($('backupExport').value);
      $('backupMsg').textContent = '已复制专属进度码，去新设备粘贴导入即可。';
    } catch {
      $('backupExport').select();
      $('backupMsg').textContent = '已选中进度码，请长按或按 Ctrl+C 复制。';
    }
  };
  function applyImport(replace) {
    try {
      const list = parseBackupCode($('backupImport').value);
      completed = replace ? list : [...new Set([...completed, ...list])];
      saveCompleted();
      $('backupExport').value = makeBackupCode();
      $('backupMsg').textContent = (replace ? '已覆盖' : '已合并') + '进度，当前共 ' + completed.length + ' / ' + secIndex.length + ' 节已学。';
    } catch (err) {
      $('backupMsg').textContent = '导入失败：' + (err.message || '请确认进度码完整未截断。');
    }
  }
  $('importBackup').onclick = () => applyImport(false);
  $('replaceBackup').onclick = () => applyImport(true);

  /* ===== Boot ===== */
  window.addEventListener('hashchange', () => {
    if (isUnlocked()) showSection(location.hash.slice(1), true);
  });

  if (isUnlocked()) {
    loadProfile();
    let savedLast = ''; try { savedLast = localStorage.getItem(lastKey(currentUser)) || ''; } catch {}
    showSection(location.hash.slice(1) || savedLast || '1.1', !location.hash);
  } else {
    try { authPass.focus(); } catch {}
  }
})();
