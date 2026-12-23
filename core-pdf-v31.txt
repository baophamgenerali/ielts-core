/* ==========================================================================
   IELTS CORE v23 · Complete 4-Tab Study System (31 Unified Lessons + SVGs)
   - Restores 100% of SVG charts/diagrams from window.IELTS_DECK_42.SVGS
     plus custom SVGs for Writing Task 1 Process & Map
   - Replaces all broken/unused old tabs with 4 100%-working Study Tabs:
     1. Học bài (3-screen Multi-Layer Filter: 4 Skills + Grammar -> Task -> 2-Layer Lesson)
     2. Kho từ (Live searchable Vocab/Collocation/Paraphrase bank across 31 lessons)
     3. Mẫu & Khung (Live Template & Band 6.5-7.0 Model library with 1-tap Copy)
     4. Tiến độ (Real localStorage progress by skill + Resume last lesson)
   ========================================================================== */
(function () {
  'use strict';

  const DATA_URL = './data/ielts_31_lessons.json?v=31';
  const EX_BANK_URL = './data/ielts_exercise_bank.json?v=26';
  const STORAGE_KEY = 'ielts_core_v22_done';
  const LAST_KEY = 'ielts_core_v23_last';

  const SKILL_ICONS = {
    listening: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
    reading: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    writing: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    speaking: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
    grammar: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
  };

  const EXTRA_SVGS = {
    brickProcess: `<svg viewBox="0 0 360 150" width="100%" role="img" aria-label="Sơ đồ 7 bước sản xuất gạch">
      <rect x="0" y="0" width="360" height="150" rx="10" fill="#F8FAFC"/>
      <text x="12" y="20" font-size="11" font-weight="700" fill="#1E3A5F">QUY TRÌNH 7 BƯỚC SẢN XUẤT GẠCH (TASK 1 PROCESS)</text>
      <g font-size="10" fill="#0F172A" font-weight="700" text-anchor="middle">
        <rect x="12" y="34" width="76" height="34" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.2"/>
        <text x="50" y="49">1. Dig clay</text><text x="50" y="61" font-size="9" font-weight="400" fill="#64748B">Đào đất sét</text>
        <path d="M88 51 H100" stroke="#1E3A5F" stroke-width="1.5" marker-end="url(#arr)"/>
        <rect x="102" y="34" width="76" height="34" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.2"/>
        <text x="140" y="49">2. Metal grid</text><text x="140" y="61" font-size="9" font-weight="400" fill="#64748B">Sàng &amp; nghiền</text>
        <path d="M178 51 H190" stroke="#1E3A5F" stroke-width="1.5"/>
        <rect x="192" y="34" width="76" height="34" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.2"/>
        <text x="230" y="49">3. Mix &amp; Mould</text><text x="230" y="61" font-size="9" font-weight="400" fill="#64748B">Trộn &amp; tạo khuôn</text>
        <path d="M268 51 H280" stroke="#1E3A5F" stroke-width="1.5"/>
        <rect x="282" y="34" width="66" height="34" rx="6" fill="#EFF6FF" stroke="#1E3A5F" stroke-width="1.2"/>
        <text x="315" y="49">4. Drying</text><text x="315" y="61" font-size="9" font-weight="400" fill="#64748B">24-48h</text>

        <path d="M315 68 V84 H315" stroke="#1E3A5F" stroke-width="1.5"/>
        <rect x="252" y="90" width="96" height="42" rx="6" fill="#EFF6FF" stroke="#1E3A5F" stroke-width="1.2"/>
        <text x="300" y="108">5. Kilns (Nung)</text><text x="300" y="122" font-size="9" font-weight="400" fill="#64748B">200-1300°C</text>
        <path d="M252 111 H238" stroke="#1E3A5F" stroke-width="1.5"/>
        <rect x="132" y="90" width="104" height="42" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.2"/>
        <text x="184" y="108">6. Cooling Chamber</text><text x="184" y="122" font-size="9" font-weight="400" fill="#64748B">Làm nguội 48-72h</text>
        <path d="M132 111 H118" stroke="#1E3A5F" stroke-width="1.5"/>
        <rect x="12" y="90" width="104" height="42" rx="6" fill="#1E3A5F"/>
        <text x="64" y="108" fill="#FFFFFF">7. Pack &amp; Deliver</text><text x="64" y="122" font-size="9" font-weight="400" fill="#CBD5E1">Đóng gói &amp; giao</text>
      </g>
    </svg>`,
    townMapCompare: `<svg viewBox="0 0 360 155" width="100%" role="img" aria-label="Sơ đồ so sánh bản đồ trước và sau">
      <rect x="0" y="0" width="360" height="155" rx="10" fill="#F8FAFC"/>
      <text x="12" y="20" font-size="11" font-weight="700" fill="#1E3A5F">SO SÁNH BẢN ĐỒ THEO KHU VỰC (N - S - E - W)</text>
      <rect x="12" y="30" width="158" height="112" rx="8" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="22" y="46" font-size="10" font-weight="700" fill="#64748B">1995 (Trước cải tạo)</text>
      <rect x="22" y="54" width="62" height="32" rx="4" fill="#EFF6FF" stroke="#94A3B8"/><text x="53" y="73" font-size="9" text-anchor="middle" fill="#0F172A">Farmland (N)</text>
      <rect x="92" y="54" width="68" height="32" rx="4" fill="#EFF6FF" stroke="#94A3B8"/><text x="126" y="73" font-size="9" text-anchor="middle" fill="#0F172A">Forest (NE)</text>
      <line x1="22" y1="96" x2="160" y2="96" stroke="#64748B" stroke-width="2"/>
      <rect x="22" y="104" width="62" height="28" rx="4" fill="#FFFFFF" stroke="#94A3B8"/><text x="53" y="121" font-size="9" text-anchor="middle" fill="#0F172A">Shops (SW)</text>
      <rect x="92" y="104" width="68" height="28" rx="4" fill="#FFFFFF" stroke="#94A3B8"/><text x="126" y="121" font-size="9" text-anchor="middle" fill="#0F172A">Housing (SE)</text>

      <rect x="190" y="30" width="158" height="112" rx="8" fill="#FFFFFF" stroke="#1E3A5F"/>
      <text x="200" y="46" font-size="10" font-weight="700" fill="#1E3A5F">NOW (Sau đô thị hóa)</text>
      <rect x="200" y="54" width="62" height="32" rx="4" fill="#1E3A5F"/><text x="231" y="73" font-size="9" text-anchor="middle" fill="#FFFFFF">Golf Course</text>
      <rect x="270" y="54" width="68" height="32" rx="4" fill="#1E3A5F"/><text x="304" y="73" font-size="9" text-anchor="middle" fill="#FFFFFF">Tennis Courts</text>
      <line x1="200" y1="96" x2="338" y2="96" stroke="#1E3A5F" stroke-width="2.5"/>
      <rect x="200" y="104" width="62" height="28" rx="4" fill="#EFF6FF" stroke="#1E3A5F"/><text x="231" y="121" font-size="9" text-anchor="middle" fill="#1E3A5F">Restaurants</text>
      <rect x="270" y="104" width="68" height="28" rx="4" fill="#FFFFFF" stroke="#94A3B8"/><text x="304" y="121" font-size="9" text-anchor="middle" fill="#0F172A">Housing (Keep)</text>
    </svg>`
  };

  let APP_DATA = null;
  const state = {
    tab: 'home',          // 'home' | 'vocab' | 'templates' | 'progress'
    screen: 'home',       // inside tab 'home': 'home' | 'skill' | 'lesson'
    skillId: null,
    taskFilterId: null,
    lessonId: null,
    sectionId: null,
    itemIndex: 0,
    query: '',
    vocabQuery: '',
    vocabSkill: 'all',
    tplSkill: 'all',
    confirmReset: false,
    doneItems: {},
    lastVisited: null
  };

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) state.doneItems = JSON.parse(saved) || {};
    const last = localStorage.getItem(LAST_KEY);
    if (last) state.lastVisited = JSON.parse(last) || null;
  } catch (_) {}

  function saveDone() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.doneItems)); } catch (_) {}
  }

  function saveLast(lessonId, sectionId, itemIndex) {
    state.lastVisited = { lessonId, sectionId, itemIndex };
    try { localStorage.setItem(LAST_KEY, JSON.stringify(state.lastVisited)); } catch (_) {}
  }

  function esc(s) {
    if (s === null || s === undefined) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatVocabLine(str) {
    const s = String(str || '');
    const colonIdx = s.indexOf(':');
    if (colonIdx > 0 && colonIdx < 65) {
      return `<strong>${esc(s.slice(0, colonIdx))}</strong>:${esc(s.slice(colonIdx + 1))}`;
    }
    const posMatch = s.match(/^(\d+\.\s+[^()]+?)(\s+(?:n\.|v\.|adj\.|adv\.|phr\.|prep\.|conj\.|idiom)\b.*)$/i);
    if (posMatch) {
      return `<strong>${esc(posMatch[1])}</strong>${esc(posMatch[2])}`;
    }
    return esc(s);
  }

  function getSvgMarkup(svgKey) {
    if (!svgKey) return '';
    const d42 = window.IELTS_DECK_42;
    if (d42 && d42.SVGS && d42.SVGS[svgKey]) {
      return `<div class="cv23-svg-frame">${d42.SVGS[svgKey]}</div>`;
    }
    if (EXTRA_SVGS[svgKey]) {
      return `<div class="cv23-svg-frame">${EXTRA_SVGS[svgKey]}</div>`;
    }
    return '';
  }

  function getVisualMarkup(item) {
    if (!item) return '';
    if (item.img) {
      const alt = item.imgAlt || item.title || 'Biểu đồ đề thi';
      return `<figure class="cv23-chart-fig">
        <button type="button" class="cv23-chart-btn" data-zoom-src="${esc(item.img)}" data-zoom-alt="${esc(alt)}" aria-label="Phóng to biểu đồ">
          <img src="${esc(item.img)}" alt="${esc(alt)}" loading="lazy" decoding="async" />
        </button>
        <figcaption class="cv23-chart-cap">Ảnh biểu đồ gốc theo đề · Chạm để phóng to</figcaption>
      </figure>`;
    }
    return getSvgMarkup(item.svg);
  }

  function openChartLightbox(src, alt) {
    let lb = document.getElementById('cv23-lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'cv23-lightbox';
      lb.className = 'cv23-lightbox';
      lb.innerHTML = `<div class="cv23-lb-top">
          <span class="cv23-lb-title"></span>
          <button type="button" class="cv23-lb-close" aria-label="Đóng ảnh">&times;</button>
        </div>
        <div class="cv23-lb-body"><img src="" alt="" /></div>`;
      lb.addEventListener('click', (e) => {
        if (e.target === lb || e.target.closest('.cv23-lb-close') || e.target.classList.contains('cv23-lb-body')) {
          lb.classList.remove('open');
        }
      });
      document.body.appendChild(lb);
    }
    lb.querySelector('.cv23-lb-title').textContent = alt || 'Biểu đồ đề thi';
    const imgEl = lb.querySelector('.cv23-lb-body img');
    imgEl.src = src;
    imgEl.alt = alt || '';
    lb.classList.add('open');
  }

  function getSkillObj(skillId) {
    if (!APP_DATA) return null;
    if (skillId === 'grammar') return APP_DATA.nav.grammar;
    return APP_DATA.nav.skills.find(s => s.id === skillId);
  }

  function getLessonObj(lessonId) {
    return APP_DATA ? APP_DATA.lessons[lessonId] : null;
  }

  function copyText(text, btn) {
    const done = () => {
      if (!btn) return;
      const orig = btn.textContent;
      btn.textContent = 'Đã chép ✓';
      setTimeout(() => { btn.textContent = orig; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      cb();
    } catch (_) {}
  }

  function upgradeBottomNavLabels() {
    const nav = document.querySelector('.bottom-nav');
    if (!nav) return;
    const btns = nav.querySelectorAll('.nav-item');
    const config = [
      { tab: 'home', label: 'Học bài' },
      { tab: 'vocab', label: 'Kho từ' },
      { tab: 'templates', label: 'Mẫu & Khung' },
      { tab: 'progress', label: 'Tiến độ' }
    ];
    btns.forEach((btn, idx) => {
      if (!config[idx]) return;
      btn.setAttribute('data-cv23-tab', config[idx].tab);
      const span = btn.querySelector('span:not(.nav-badge)');
      if (span) span.textContent = config[idx].label;
      const badge = btn.querySelector('.nav-badge');
      if (badge) badge.classList.add('hidden');
    });
    syncBottomNavActive();
  }

  function syncBottomNavActive() {
    const btns = document.querySelectorAll('.bottom-nav .nav-item');
    btns.forEach(btn => {
      const isAct = btn.getAttribute('data-cv23-tab') === state.tab;
      btn.classList.toggle('active', isAct);
      if (isAct) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function injectStyles() {
    if (document.getElementById('coreV23Styles')) return;
    const style = document.createElement('style');
    style.id = 'coreV23Styles';
    style.textContent = `
      #coreV23Root {
        --c-navy: var(--navy, #1E3A5F);
        --c-navy-soft: #EFF6FF;
        --c-bg: #FFFFFF;
        --c-surface: #F8FAFC;
        --c-ink: #0F172A;
        --c-muted: #64748B;
        --c-line: #E2E8F0;
        color: var(--c-ink);
        background: var(--c-bg);
        padding-bottom: 76px;
      }
      .cv23-svg-frame {
        margin: 8px 0 14px;
        padding: 10px;
        background: var(--c-surface);
        border: 1px solid var(--c-line);
        border-radius: 12px;
        overflow-x: auto;
      }
      .cv23-svg-frame svg {
        display: block;
        width: 100%;
        height: auto;
        max-width: 100%;
      }
      .cv23-chart-fig {
        margin: 8px 0 14px;
        padding: 10px;
        background: #FFFFFF;
        border: 1px solid var(--c-line);
        border-radius: 12px;
      }
      .cv23-chart-btn {
        display: block;
        width: 100%;
        padding: 0;
        border: 0;
        background: transparent;
        cursor: zoom-in;
      }
      .cv23-chart-btn img {
        display: block;
        width: 100%;
        height: auto;
        border-radius: 6px;
      }
      .cv23-chart-cap {
        margin-top: 8px;
        font-size: 12px;
        color: var(--c-muted);
        text-align: center;
      }
      .cv23-lightbox {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: none;
        flex-direction: column;
        background: rgba(15, 23, 42, 0.94);
        padding: env(safe-area-inset-top, 12px) 12px env(safe-area-inset-bottom, 12px);
      }
      .cv23-lightbox.open {
        display: flex;
      }
      .cv23-lb-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 8px 4px 12px;
        color: #FFFFFF;
      }
      .cv23-lb-title {
        font-size: 13px;
        line-height: 1.35;
        color: rgba(255, 255, 255, 0.88);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .cv23-lb-close {
        flex: 0 0 44px;
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: 22px;
        background: rgba(255, 255, 255, 0.16);
        color: #FFFFFF;
        font-size: 26px;
        line-height: 1;
        cursor: pointer;
      }
      .cv23-lb-body {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: auto;
        -webkit-overflow-scrolling: touch;
      }

      .cv25-ex-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 6px 12px;
        margin-bottom: 10px;
        font-size: 12px;
        color: var(--c-muted);
      }
      .cv25-ex-date {
        font-weight: 600;
        color: #1E3A5F;
      }
      .cv25-ex-src {
        color: #1E3A5F;
        text-decoration: underline;
        text-underline-offset: 2px;
      }
      .cv25-ex-prompt {
        font-size: 15px;
        line-height: 1.55;
        color: var(--c-ink);
        background: var(--c-surface);
        border: 1px solid var(--c-line);
        border-radius: 12px;
        padding: 14px;
        margin-bottom: 12px;
        white-space: pre-line;
      }
      .cv25-ex-data {
        font-size: 13.5px;
        line-height: 1.55;
        color: #334155;
        background: #FFFFFF;
        border: 1px dashed #CBD5E1;
        border-radius: 10px;
        padding: 12px 14px;
        margin-bottom: 12px;
        white-space: pre-line;
      }
      .cv25-ex-data-label {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: #64748B;
        margin-bottom: 6px;
        display: block;
      }
      .cv25-toggle-btn {
        width: 100%;
        min-height: 44px;
        border-radius: 10px;
        padding: 10px 14px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 8px;
        text-align: left;
      }
      .cv25-toggle-hint {
        background: #FFFFFF;
        border: 1px solid #CBD5E1;
        color: #334155;
      }
      .cv25-toggle-model {
        background: #1E3A5F;
        border: 1px solid #1E3A5F;
        color: #FFFFFF;
      }
      .cv25-toggle-model.is-open {
        background: #FFFFFF;
        color: #1E3A5F;
      }
      .cv25-reveal-box {
        display: none;
        margin-top: 8px;
        margin-bottom: 12px;
        padding: 14px;
        background: #FFFFFF;
        border: 1px solid #CBD5E1;
        border-radius: 10px;
        font-size: 14.5px;
        line-height: 1.6;
        color: var(--c-ink);
        white-space: pre-line;
      }
      .cv25-reveal-box.is-open {
        display: block;
      }
      .cv25-reveal-box ul {
        margin: 0;
        padding-left: 18px;
      }
      .cv25-reveal-box li {
        margin-bottom: 6px;
        white-space: normal;
      }
      .cv25-vocab-wrap {
        margin-top: 12px;
        padding-top: 10px;
        border-top: 1px solid var(--c-line);
      }
      .cv25-vocab-title {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: #64748B;
        margin-bottom: 6px;
        display: block;
      }
      .cv25-copy-inline {
        margin-top: 12px;
        min-height: 40px;
        padding: 8px 14px;
        border: 1px solid #1E3A5F;
        background: #FFFFFF;
        color: #1E3A5F;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
      }

      .cv23-lb-body img {
        max-width: 100%;
        max-height: 100%;
        background: #FFFFFF;
        border-radius: 8px;
        padding: 6px;
      }
      .cv23-sticky-top {
        position: sticky;
        top: 0;
        z-index: 15;
        background: var(--c-bg);
        margin: -12px -16px 14px;
        padding: 4px 16px 0;
        border-bottom: 1px solid var(--c-line);
      }
      .cv23-topbar-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 44px;
        gap: 8px;
      }
      .cv23-back-btn {
        appearance: none;
        border: none;
        background: transparent;
        color: var(--c-navy);
        font-family: inherit;
        font-size: 14px;
        font-weight: 700;
        min-height: 44px;
        padding: 8px 8px 8px 0;
        cursor: pointer;
        white-space: nowrap;
      }
      .cv23-context {
        font-size: 12px;
        font-weight: 700;
        color: var(--c-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .cv23-filter-strip {
        display: flex;
        gap: 4px;
        overflow-x: auto;
        white-space: nowrap;
        scrollbar-width: none;
        margin: 0 -16px;
        padding: 0 16px;
        border-top: 1px solid var(--c-line);
        background: var(--c-bg);
      }
      .cv23-filter-strip.standalone {
        margin: 0 0 14px;
        padding: 0;
        border-top: none;
        border-bottom: 1px solid var(--c-line);
      }
      .cv23-filter-strip::-webkit-scrollbar { display: none; }
      .cv23-filter-tab {
        appearance: none;
        border: none;
        border-bottom: 2px solid transparent;
        background: transparent;
        color: var(--c-muted);
        font-family: inherit;
        font-size: 14px;
        font-weight: 400;
        min-height: 44px;
        padding: 10px 10px;
        cursor: pointer;
        white-space: nowrap;
      }
      .cv23-filter-tab.active {
        color: var(--c-navy);
        font-weight: 700;
        border-bottom-color: var(--c-navy);
      }
      .cv23-subfilter-strip {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        white-space: nowrap;
        scrollbar-width: none;
        margin: 0 -16px;
        padding: 8px 16px;
        background: var(--c-surface);
        border-top: 1px solid var(--c-line);
      }
      .cv23-subfilter-strip::-webkit-scrollbar { display: none; }
      .cv23-subfilter-btn {
        appearance: none;
        border: none;
        border-bottom: 2px solid transparent;
        background: transparent;
        color: var(--c-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 400;
        min-height: 36px;
        padding: 6px 8px;
        cursor: pointer;
        white-space: nowrap;
      }
      .cv23-subfilter-btn.active {
        color: var(--c-ink);
        font-weight: 700;
        border-bottom-color: var(--c-navy);
        background: var(--c-bg);
      }
      .cv23-subfilter-btn.is-done::after { content: ' ✓'; color: var(--c-navy); }
      .cv23-home-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        margin-bottom: 14px;
      }
      .cv23-title {
        margin: 0;
        font-size: 24px;
        font-weight: 700;
        line-height: 1.2;
        letter-spacing: -0.02em;
        color: var(--c-navy);
      }
      .cv23-sub { margin: 4px 0 14px; font-size: 12px; font-weight: 400; color: var(--c-muted); line-height: 1.4; }
      .cv27-head-sub { margin: 2px 0 0; font-size: 12px; font-weight: 400; color: var(--c-muted); line-height: 1.35; }
      .cv27-head-right { text-align: right; flex-shrink: 0; }
      .cv23-stat { font-size: 12px; font-weight: 700; color: var(--c-navy); font-variant-numeric: tabular-nums; white-space: nowrap; }
      .cv27-head-pct { display: block; font-size: 12px; font-weight: 400; color: var(--c-muted); margin-top: 2px; font-variant-numeric: tabular-nums; }
      .cv23-track { width: 100%; height: 4px; background: var(--c-line); margin-bottom: 14px; overflow: hidden; border-radius: 2px; }
      .cv23-fill { height: 100%; background: var(--c-navy); }
      .cv27-resume-card {
        appearance: none;
        border: none;
        width: 100%;
        background: var(--c-navy);
        color: #FFFFFF;
        border-radius: 14px;
        padding: 14px 16px;
        margin-bottom: 12px;
        text-align: left;
        cursor: pointer;
        font-family: inherit;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        min-height: 68px;
      }
      .cv27-resume-card:active { opacity: 0.92; }
      .cv27-resume-kicker { display: block; font-size: 12px; font-weight: 400; color: #CBD5E1; margin-bottom: 2px; }
      .cv27-resume-title { display: block; font-size: 16px; font-weight: 700; color: #FFFFFF; line-height: 1.3; }
      .cv27-resume-micro { display: block; font-size: 12px; font-weight: 400; color: #CBD5E1; margin-top: 3px; line-height: 1.35; }
      .cv27-resume-arrow { font-size: 24px; font-weight: 400; color: #FFFFFF; line-height: 1; flex-shrink: 0; }
      .cv23-search-wrap {
        display: flex;
        align-items: center;
        background: #F4F6F9;
        border-radius: 12px;
        padding: 0 8px 0 12px;
        margin-bottom: 14px;
        min-height: 44px;
      }
      .cv23-search-wrap:focus-within { outline: 2px solid var(--c-navy); outline-offset: -2px; background: #FFFFFF; }
      .cv23-search {
        width: 100%;
        min-height: 44px;
        padding: 10px 8px;
        border: none;
        font-family: inherit;
        font-size: 14px;
        font-weight: 400;
        color: var(--c-ink);
        background: transparent;
        outline: none;
      }
      .cv27-search-clear {
        appearance: none;
        border: none;
        background: transparent;
        color: var(--c-muted);
        font-size: 16px;
        font-weight: 700;
        min-width: 36px;
        min-height: 36px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .cv27-kpi-strip {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        background: #F4F6F9;
        border-radius: 12px;
        padding: 12px 8px;
        margin-bottom: 18px;
        text-align: center;
      }
      .cv27-kpi-val { display: block; font-size: 16px; font-weight: 700; color: var(--c-navy); font-variant-numeric: tabular-nums; line-height: 1.2; }
      .cv27-kpi-lbl { display: block; font-size: 12px; font-weight: 400; color: var(--c-muted); margin-top: 2px; }
      .cv23-kicker { font-size: 12px; font-weight: 700; color: var(--c-muted); text-transform: uppercase; letter-spacing: 0.05em; margin: 16px 0 10px; }
      .cv23-skill-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 18px; }
      .cv23-skill-btn {
        appearance: none;
        border: none;
        border-radius: 14px;
        background: #F4F6F9;
        text-align: left;
        padding: 14px;
        min-height: 112px;
        cursor: pointer;
        font-family: inherit;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .cv23-skill-btn:active { background: var(--c-navy-soft); }
      .cv23-skill-top { display: flex; justify-content: space-between; align-items: center; width: 100%; color: var(--c-navy); margin-bottom: 10px; }
      .cv27-skill-count { font-size: 12px; font-weight: 700; color: var(--c-navy); font-variant-numeric: tabular-nums; }
      .cv23-skill-head { display: flex; justify-content: space-between; align-items: baseline; width: 100%; }
      .cv23-skill-name { font-size: 16px; font-weight: 700; color: var(--c-ink); line-height: 1.25; }
      .cv23-skill-arrow { font-size: 16px; font-weight: 700; color: var(--c-navy); }
      .cv23-skill-micro { font-size: 12px; font-weight: 400; color: var(--c-muted); margin-top: 3px; line-height: 1.35; }
      .cv27-skill-track { width: 100%; height: 3px; background: var(--c-line); border-radius: 2px; margin-top: 10px; overflow: hidden; }
      .cv27-skill-fill { height: 100%; background: var(--c-navy); }
      .cv27-grammar-card {
        appearance: none;
        border: none;
        width: 100%;
        background: #F4F6F9;
        border-radius: 14px;
        padding: 14px 16px;
        min-height: 64px;
        text-align: left;
        cursor: pointer;
        font-family: inherit;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .cv27-grammar-card:active { background: var(--c-navy-soft); }
      .cv27-grammar-left { display: flex; align-items: center; gap: 12px; min-width: 0; }
      .cv27-grammar-ico { color: var(--c-navy); flex-shrink: 0; display: flex; align-items: center; }
      .cv27-grammar-meta { font-size: 12px; font-weight: 700; color: var(--c-navy); white-space: nowrap; font-variant-numeric: tabular-nums; flex-shrink: 0; }
      .cv23-row-list { display: flex; flex-direction: column; }
      .cv23-row-btn {
        appearance: none;
        border: none;
        border-bottom: 1px solid var(--c-line);
        background: var(--c-bg);
        width: 100%;
        text-align: left;
        padding: 14px 0;
        min-height: 58px;
        cursor: pointer;
        font-family: inherit;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
      }
      .cv23-row-btn:active { background: var(--c-navy-soft); }
      .cv23-row-num { font-size: 12px; font-weight: 700; color: var(--c-muted); font-variant-numeric: tabular-nums; min-width: 20px; padding-top: 2px; }
      .cv23-row-main { flex: 1; min-width: 0; }
      .cv23-row-title { font-size: 16px; font-weight: 700; color: var(--c-ink); line-height: 1.3; }
      .cv23-row-micro { font-size: 12px; color: var(--c-muted); margin-top: 3px; line-height: 1.35; }
      .cv23-row-meta { font-size: 12px; font-weight: 700; color: var(--c-navy); white-space: nowrap; padding-top: 2px; font-variant-numeric: tabular-nums; }
      .cv23-row-meta.muted { color: var(--c-muted); font-weight: 400; }
      .cv23-item-heading { margin: 4px 0 2px; font-size: 16px; font-weight: 700; color: var(--c-ink); line-height: 1.35; }
      .cv23-item-meta { margin: 0 0 12px; font-size: 12px; color: var(--c-muted); }
      .cv23-block { padding: 14px 0; border-bottom: 1px solid var(--c-line); }
      .cv23-block:last-child { border-bottom: none; }
      .cv23-block-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
      .cv23-block-label { font-size: 12px; font-weight: 700; color: var(--c-navy); text-transform: uppercase; letter-spacing: 0.03em; margin: 0; }
      .cv23-copy-btn { appearance: none; border: none; background: transparent; color: var(--c-navy); font-family: inherit; font-size: 12px; font-weight: 700; padding: 4px 0; cursor: pointer; white-space: nowrap; }
      .cv23-text { margin: 0; font-size: 14px; color: var(--c-ink); white-space: pre-line; line-height: 1.6; }
      .cv23-concept { padding-left: 12px; border-left: 3px solid var(--c-navy); font-size: 14px; color: var(--c-ink); line-height: 1.6; white-space: pre-line; }
      .cv23-sheet { padding: 14px; background: var(--c-surface); border-left: 3px solid var(--c-navy); margin-top: 6px; font-size: 14px; color: var(--c-ink); line-height: 1.65; white-space: pre-line; }
      .cv23-sheet p { margin: 0 0 10px; }
      .cv23-sheet p:last-child { margin-bottom: 0; }
      .cv23-tip { padding: 12px 14px; background: var(--c-navy-soft); border-left: 3px solid var(--c-navy); font-size: 14px; color: var(--c-ink); line-height: 1.55; white-space: pre-line; }
      .cv23-list { margin: 6px 0 0; padding-left: 18px; }
      .cv23-list li { margin-bottom: 10px; font-size: 14px; color: var(--c-ink); line-height: 1.55; }
      .cv23-table-scroll { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; margin-top: 6px; }
      .cv23-table { width: 100%; border-collapse: collapse; font-size: 12px; }
      .cv23-table th { text-align: left; font-weight: 700; color: var(--c-ink); padding: 8px 10px 8px 0; border-bottom: 2px solid var(--c-navy); white-space: nowrap; }
      .cv23-table td { padding: 9px 10px 9px 0; border-bottom: 1px solid var(--c-line); color: var(--c-ink); vertical-align: top; line-height: 1.45; }
      .cv23-pair { padding: 10px 0; border-bottom: 1px solid var(--c-line); }
      .cv23-pair:last-child { border-bottom: none; padding-bottom: 0; }
      .cv23-bad { font-size: 14px; color: var(--c-muted); margin-bottom: 6px; line-height: 1.5; }
      .cv23-good { font-size: 14px; color: var(--c-ink); font-weight: 700; padding-left: 10px; border-left: 3px solid var(--c-navy); line-height: 1.5; }
      .cv23-note { font-size: 12px; color: var(--c-muted); margin-top: 6px; line-height: 1.45; }
      .cv23-vgroup { margin-bottom: 14px; }
      .cv23-vgroup-title { font-size: 14px; font-weight: 700; color: var(--c-ink); margin: 0 0 6px; }
      .cv23-vlist { margin: 0; padding: 0; list-style: none; }
      .cv23-vlist li { padding: 7px 0; border-bottom: 1px solid var(--c-line); font-size: 14px; line-height: 1.45; color: var(--c-ink); }
      .cv23-vlist li:last-child { border-bottom: none; }
      .cv23-thumb-bar { display: flex; align-items: center; gap: 6px; padding: 12px 0 4px; margin-top: 16px; border-top: 1px solid var(--c-line); }
      .cv23-foot-nav {
        appearance: none;
        border: 1px solid var(--c-line);
        border-radius: 10px;
        background: var(--c-bg);
        color: var(--c-ink);
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        min-height: 44px;
        padding: 0 10px;
        cursor: pointer;
        white-space: nowrap;
      }
      .cv23-foot-nav.accent { color: var(--c-navy); border-color: var(--c-navy); }
      .cv23-foot-nav:disabled { opacity: 0.3; cursor: default; }
      .cv23-foot-done {
        appearance: none;
        border: none;
        border-radius: 10px;
        background: var(--c-ink);
        color: #FFFFFF;
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        min-height: 44px;
        padding: 0 10px;
        flex: 1;
        cursor: pointer;
        text-align: center;
      }
      .cv23-foot-done.is-done { background: var(--c-navy); }
      .cv23-prog-row { padding: 12px 0; border-bottom: 1px solid var(--c-line); }
      .cv23-prog-head { display: flex; justify-content: space-between; font-size: 14px; font-weight: 700; margin-bottom: 6px; }
      .cv23-tpl-card { padding: 14px 0; border-bottom: 1px solid var(--c-line); }
      .cv23-tpl-actions { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 8px; }
      .cv26-ex-chart { display: block; width: 100%; background: #fff; border: 1px solid var(--c-line); border-radius: 12px; padding: 8px; margin: 12px 0; text-align: center; cursor: zoom-in; }
      .cv26-ex-chart img { display: block; width: 100%; height: auto; border-radius: 6px; background: #fff; }
      .cv26-zoom-hint { display: block; margin-top: 6px; font-size: 11px; color: var(--c-muted, #64748b); font-weight: 500; }
      .cv29-listen-inst { font-size: 13px; color: var(--c-muted); margin-bottom: 10px; line-height: 1.45; }
      .cv29-audio-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px; background: #F4F6F9; border-radius: 12px; margin-bottom: 10px; flex-wrap: nowrap; }
      .cv29-audio-play { appearance: none; border: none; background: var(--c-navy); color: #FFFFFF; border-radius: 10px; min-height: 44px; padding: 0 16px; font-family: inherit; font-size: 14px; font-weight: 700; display: inline-flex; align-items: center; gap: 8px; cursor: pointer; flex: 1 1 auto; justify-content: center; }
      .cv29-audio-play:active { opacity: 0.9; }
      .cv29-audio-play.is-playing { background: #0F172A; }
      .cv29-speed-group { display: inline-flex; background: #FFFFFF; border-radius: 10px; padding: 3px; gap: 2px; flex-shrink: 0; }
      .cv29-speed-btn { appearance: none; border: none; background: transparent; color: var(--c-muted); font-family: inherit; font-size: 12px; font-weight: 700; min-height: 38px; min-width: 42px; padding: 0 6px; border-radius: 8px; cursor: pointer; font-variant-numeric: tabular-nums; }
      .cv29-speed-btn.active { background: var(--c-navy); color: #FFFFFF; }
      .cv29-toggle-script { margin-bottom: 8px; background: #F8FAFC; }
      .cv29-script-text { font-size: 14px; line-height: 1.6; color: var(--c-ink); }
      .cv30-tts-note { font-size: 11px; color: var(--c-muted); margin: -4px 0 10px; line-height: 1.35; }
      .cv30-real-box { background: #F4F6F9; border-radius: 12px; padding: 12px; margin: 4px 0 14px; }
      .cv30-real-head { font-size: 12px; font-weight: 700; color: var(--c-navy); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 8px; }
      .cv30-real-link { display: block; text-decoration: none; background: #FFFFFF; border-radius: 10px; padding: 10px 12px; margin-bottom: 8px; }
      .cv30-real-link:last-child { margin-bottom: 0; }
      .cv30-real-link:active { background: var(--c-navy-soft); }
      .cv30-real-title { display: block; font-size: 13px; font-weight: 700; color: var(--c-navy); line-height: 1.3; }
      .cv30-real-sub { display: block; font-size: 12px; color: var(--c-muted); margin-top: 2px; line-height: 1.35; }
    `;
    document.head.appendChild(style);
  }

  

  /* ---- LISTENING AUDIO (Web Speech API, en-GB preferred) ---- */
  let audioState = { activeId: null, rate: 1.0, playing: false };
  const audioScripts = {};

  function parseListeningPrompt(promptText) {
    if (!promptText) return null;
    const m = String(promptText).match(/([\s\S]*?)\[(?:Tapescript trích đoạn|Script ngắn)\]\s*\n\s*"?([\s\S]*?)"?\s*(?:\n\n([\s\S]*))?$/);
    if (!m) return null;
    const script = (m[2] || '').replace(/^"|"$/g, '').trim();
    if (!script) return null;
    return {
      before: (m[1] || '').trim(),
      script,
      after: (m[3] || '').trim()
    };
  }

  function pickEnglishVoice() {
    if (!window.speechSynthesis || !speechSynthesis.getVoices) return null;
    const voices = speechSynthesis.getVoices() || [];
    return (
      voices.find(v => /^en[-_]GB$/i.test(v.lang)) ||
      voices.find(v => /^en[-_]GB/i.test(v.lang)) ||
      voices.find(v => /^en[-_]AU/i.test(v.lang)) ||
      voices.find(v => /^en[-_]US/i.test(v.lang)) ||
      voices.find(v => /^en/i.test(v.lang)) ||
      null
    );
  }

  function syncAudioButtons() {
    document.querySelectorAll('.cv29-audio-play').forEach(btn => {
      const id = btn.dataset.cv29Play;
      const isPlaying = audioState.playing && audioState.activeId === id;
      btn.classList.toggle('is-playing', isPlaying);
      btn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
      const lbl = btn.querySelector('.cv29-play-lbl');
      const ico = btn.querySelector('.cv29-play-ico');
      if (lbl) lbl.textContent = isPlaying ? 'Dừng đọc máy' : 'Đọc máy (TTS)';
      if (ico) {
        ico.innerHTML = isPlaying
          ? '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>'
          : '<polygon points="6,4 20,12 6,20" fill="currentColor"/>';
      }
    });
    document.querySelectorAll('.cv29-speed-btn').forEach(btn => {
      const r = parseFloat(btn.dataset.cv29Rate);
      btn.classList.toggle('active', Math.abs(r - audioState.rate) < 0.01);
    });
  }

  function stopListeningAudio() {
    if (window.speechSynthesis) {
      try { speechSynthesis.cancel(); } catch (_) {}
    }
    audioState.playing = false;
    audioState.activeId = null;
    syncAudioButtons();
  }

  function toggleListeningAudio(exId) {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      alert('Trình duyệt hiện tại không hỗ trợ đọc giọng nói tiếng Anh.');
      return;
    }
    if (audioState.playing && audioState.activeId === exId) {
      stopListeningAudio();
      return;
    }
    const text = audioScripts[exId];
    if (!text) return;
    stopListeningAudio();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickEnglishVoice();
    if (v) { u.voice = v; u.lang = v.lang; }
    else { u.lang = 'en-GB'; }
    u.rate = audioState.rate;
    u.onend = () => {
      if (audioState.activeId === exId) {
        audioState.playing = false;
        audioState.activeId = null;
        syncAudioButtons();
      }
    };
    u.onerror = () => {
      if (audioState.activeId === exId) {
        audioState.playing = false;
        audioState.activeId = null;
        syncAudioButtons();
      }
    };
    audioState.activeId = exId;
    audioState.playing = true;
    syncAudioButtons();
    speechSynthesis.speak(u);
  }

  const REAL_LISTENING_AUDIO = {
    'l-shortans': [
      { label: 'British Council — Short-Answer Questions (Audio gốc)', url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/listening', note: 'Part 2 · Hãng thời trang giới thiệu nghề nghiệp · Kèm Answer Key & Transcript PDF' },
      { label: 'IELTS.org — Sample Listening Test (Audio gốc)', url: 'https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test', note: 'Có đủ bộ câu hỏi Short Answer & PDF đáp án chính thức' }
    ],
    'l-mcq': [
      { label: 'British Council — Multiple Choice (Audio gốc)', url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/listening', note: 'Part 1 & Part 3 · Cả dạng chọn 1 đáp án và chọn nhiều đáp án' },
      { label: 'IELTS-up — Sample 14 Section 2 (Audio + MCQ)', url: 'https://ielts-up.com/listening/ielts-listening-sample-14.2.html', note: 'Câu 11–15 chọn A/B/C có audio trực tiếp & nút Check đáp án' }
    ],
    'l-matching': [
      { label: 'IELTS-up — Sample 9 Section 2 (Audio + Matching)', url: 'https://ielts-up.com/listening/ielts-listening-sample-9.2.html', note: 'Câu 16–20 Matching A–G có audio trực tiếp & đáp án' },
      { label: 'IELTS.org — Sample Tasks PDF (Matching 1 & 2)', url: 'https://takeielts.britishcouncil.org/cm/sites/site-cm/files/%5Bdownloads%5D/ielts-listening-sample-tasks-2023.pdf', note: 'Bộ đề mẫu chính thức Cambridge / IELTS.org kèm tapescript & đáp án' }
    ],
    'l-video-coffee': [
      { label: 'British Council LearnEnglish — B1 Listening (Audio thật)', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/b1', note: 'Hội thoại công việc, gọi điện, họp nhóm · Nghe tóm tắt ý chính' },
      { label: 'British Council LearnEnglish — B2 Listening (Audio thật)', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/b2', note: 'Podcast, bài thuyết trình, bài giảng ngắn · Chuẩn tốc độ tự nhiên' }
    ],
    'sup-l-form': [
      { label: 'British Council — Note / Form Completion (Audio gốc)', url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/listening', note: 'Part 1 · Hội thoại mua bán đồ nội thất cũ · Có Transcript & đáp án' },
      { label: 'IELTS.org — Form Completion Sample Task', url: 'https://takeielts.britishcouncil.org/cm/sites/site-cm/files/%5Bdownloads%5D/ielts-listening-sample-tasks-2023.pdf', note: 'Part 1 câu 1–8 · Đánh vần tên, số điện thoại & thông tin cá nhân' }
    ],
    'sup-l-map': [
      { label: 'British Council — Plan, Map & Diagram Labelling (Audio gốc)', url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/listening', note: 'Part 2 · Hướng dẫn viên giới thiệu địa danh thị trấn · Kèm PDF đáp án' },
      { label: 'IELTS-up — Sample 9 Section 2 (Audio + Map Labelling)', url: 'https://ielts-up.com/listening/ielts-listening-sample-9.2.html', note: 'Câu 11–15 dán nhãn bản đồ A–E có audio trực tiếp' },
      { label: 'IELTS-up — Sample 14 Section 2 (Audio + Map Labelling)', url: 'https://ielts-up.com/listening/ielts-listening-sample-14.2.html', note: 'Câu 16–20 dán nhãn bản đồ bệnh viện A–H có audio trực tiếp' }
    ]
  };

  function renderExerciseCard(ex) {
    if (!ex) return '';
    const srcHtml = ex.url
      ? `<a class="cv25-ex-src" href="${esc(ex.url)}" target="_blank" rel="noopener noreferrer">${esc(ex.source || 'Nguồn đề')} ↗</a>`
      : `<span>${esc(ex.source || '')}</span>`;
    const imgHtml = ex.img
      ? `<button type="button" class="cv23-chart-btn cv26-ex-chart" data-zoom-src="${esc(ex.img)}" data-zoom-alt="${esc(ex.imgAlt || 'Task 1 visual')}" aria-label="Phóng to biểu đồ đề bài">
           <img src="${esc(ex.img)}" alt="${esc(ex.imgAlt || 'Task 1 visual')}" loading="lazy" />
           <span class="cv26-zoom-hint">Chạm vào hình để phóng to</span>
         </button>`
      : '';
    const outlineHtml = (ex.outline && ex.outline.length)
      ? `<button type="button" class="cv25-toggle-btn cv25-toggle-hint" data-cv25-toggle="hint-${esc(ex.id)}" aria-expanded="false">
           <span>Gợi ý hướng làm &amp; dàn ý</span>
           <span class="cv25-t-icon">+</span>
         </button>
         <div class="cv25-reveal-box" id="hint-${esc(ex.id)}">
           <ul>${ex.outline.map(o => `<li>${esc(o)}</li>`).join('')}</ul>
         </div>`
      : '';
    const vocabHtml = (ex.vocab && ex.vocab.length)
      ? `<div class="cv25-vocab-wrap">
           <span class="cv25-vocab-title">Từ vựng / Điểm cần nhớ</span>
           <ul>${ex.vocab.map(v => `<li>${esc(v)}</li>`).join('')}</ul>
         </div>`
      : '';
    const parsed = parseListeningPrompt(ex.prompt);
    let promptHtml = `<div class="cv25-ex-prompt">${esc(ex.prompt)}</div>`;
    if (parsed) {
      audioScripts[ex.id] = parsed.script;
      const isPlaying = audioState.playing && audioState.activeId === ex.id;
      const beforeHtml = parsed.before ? `<div class="cv29-listen-inst">${esc(parsed.before)}</div>` : '';
      const afterHtml = parsed.after ? `<div class="cv25-ex-prompt" style="margin-top:10px">${esc(parsed.after)}</div>` : '';
      promptHtml = `
        ${beforeHtml}
        <div class="cv29-audio-bar">
          <button type="button" class="cv29-audio-play ${isPlaying ? 'is-playing' : ''}" data-cv29-play="${esc(ex.id)}" aria-pressed="${isPlaying ? 'true' : 'false'}">
            <svg class="cv29-play-ico" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">${isPlaying ? '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>' : '<polygon points="6,4 20,12 6,20" fill="currentColor"/>'}</svg>
            <span class="cv29-play-lbl">${isPlaying ? 'Dừng đọc máy' : 'Đọc máy (TTS)'}</span>
          </button>
          <div class="cv29-speed-group" role="group" aria-label="Tốc độ đọc">
            ${[0.8, 1.0, 1.25].map(r => `<button type="button" class="cv29-speed-btn ${Math.abs(audioState.rate - r) < 0.01 ? 'active' : ''}" data-cv29-rate="${r}">${r === 1 ? '1.0x' : r + 'x'}</button>`).join('')}
          </div>
        </div>
        <div class="cv30-tts-note">Giọng máy đọc tapescript mô phỏng để tự luyện · Không phải băng thi gốc.</div>
        <button type="button" class="cv25-toggle-btn cv29-toggle-script" data-cv25-toggle="script-${esc(ex.id)}" aria-expanded="false">
          <span>Hiện tapescript</span>
          <span class="cv25-t-icon">+</span>
        </button>
        <div class="cv25-reveal-box" id="script-${esc(ex.id)}">
          <div class="cv29-script-text">&ldquo;${esc(parsed.script)}&rdquo;</div>
        </div>
        ${afterHtml}
      `;
    }
    return `
      <div class="cv25-ex-wrap">
        <div class="cv25-ex-meta">
          <span class="cv25-ex-date">${esc(ex.date || 'Đề luyện tập')}</span>
          ${srcHtml}
        </div>
        ${promptHtml}
        ${imgHtml}
        ${outlineHtml}
        <button type="button" class="cv25-toggle-btn cv25-toggle-model" data-cv25-toggle="model-${esc(ex.id)}" aria-expanded="false">
          <span>Xem bài làm mẫu / Đáp án</span>
          <span class="cv25-t-icon">+</span>
        </button>
        <div class="cv25-reveal-box" id="model-${esc(ex.id)}">
          <div>${esc(ex.model)}</div>
          ${vocabHtml}
          <button type="button" class="cv25-copy-inline" data-cv23-copy="${esc(ex.model)}">Sao chép bài mẫu</button>
        </div>
      </div>
    `;
  }

  function renderBlock(b, inlineVisualHtml) {
    if (b && b.type === 'exerciseCard') return renderExerciseCard(b.ex);
    const type = b.type || 'concept';
    const titleText = b.heading || b.label || b.stage || '';
    const headHtml = titleText ? `<div class="cv23-block-head"><div class="cv23-block-label">${esc(titleText)}</div></div>` : '';

    if (type === 'concept') return `<div class="cv23-block">${headHtml}<div class="cv23-concept">${esc(b.text || b.content || '')}</div></div>`;
    if (type === 'tip') return `<div class="cv23-block">${headHtml}<div class="cv23-tip">${esc(b.text || b.content || '')}</div></div>`;
    if (type === 'example') {
      const parts = [];
      if (b.en) parts.push(`<div class="cv23-sheet">${esc(b.en)}</div>`);
      if (inlineVisualHtml) parts.push(inlineVisualHtml);
      if (b.text) parts.push(`<p class="cv23-text" style="margin-top:8px">${esc(b.text)}</p>`);
      if (b.dataPoints && b.dataPoints.length) parts.push(`<ul class="cv23-list">${b.dataPoints.map(dp => `<li>${esc(dp)}</li>`).join('')}</ul>`);
      return `<div class="cv23-block">${headHtml}${parts.join('')}</div>`;
    }
    if (type === 'examples' || type === 'transformations') {
      return `<div class="cv23-block">${headHtml}<ul class="cv23-list">${(b.items || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
    }
    if (type === 'method' || type === 'checklist') {
      const items = b.steps || b.items || b.points || [];
      const tag = type === 'checklist' ? 'ul' : 'ol';
      const stripNum = s => tag === 'ol' ? String(s).replace(/^\s*\d+\.\s*/, '') : String(s);
      return `
        <div class="cv23-block">
          ${headHtml}
          ${b.text ? `<p class="cv23-text">${esc(b.text)}</p>` : ''}
          <${tag} class="cv23-list">
            ${items.map(x => {
              if (typeof x === 'string') {
                const clean = stripNum(x);
                const ci = clean.indexOf(':');
                if (ci > 0 && ci <= 40) {
                  return `<li><strong>${esc(clean.slice(0, ci + 1))}</strong>${esc(clean.slice(ci + 1))}</li>`;
                }
                return `<li>${esc(clean)}</li>`;
              }
              const head = stripNum(x.title || x.step || x.en || x.q || '');
              const body = x.desc || x.detail || x.vi || x.a || x.text || '';
              return `<li>${head ? `<strong>${esc(head)}</strong>` : ''}${head && body ? ': ' : ''}${esc(body)}</li>`;
            }).join('')}
          </${tag}>
        </div>
      `;
    }
    if (type === 'model' || type === 'fullModel') {
      const copyChunks = [];
      const bodyParts = [];
      if (b.en) { copyChunks.push(b.en); bodyParts.push(`<div class="cv23-sheet">${esc(b.en)}</div>`); }
      if (b.sample) { copyChunks.push(b.sample); bodyParts.push(`<div class="cv23-sheet">${esc(b.sample)}</div>`); }
      if (b.formula) { copyChunks.push(b.formula); bodyParts.push(`<div class="cv23-sheet">${esc(b.formula)}</div>`); }
      if (b.template) { copyChunks.push(b.template); bodyParts.push(`<div class="cv23-sheet">${esc(b.template)}</div>`); }
      if (b.templates && b.templates.length) {
        copyChunks.push(b.templates.join('\n'));
        bodyParts.push(`<div class="cv23-sheet">${b.templates.map(t => `<p>${esc(t)}</p>`).join('')}</div>`);
      }
      if (b.paragraphs && b.paragraphs.length) {
        copyChunks.push(b.paragraphs.join('\n\n'));
        bodyParts.push(`<div class="cv23-sheet">${b.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}</div>`);
      }
      if (b.note) bodyParts.push(`<div class="cv23-note">${esc(b.note)}</div>`);
      if (b.notes && b.notes.length) bodyParts.push(`<ul class="cv23-list">${b.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`);
      const copyPayload = copyChunks.join('\n');
      const copyBtn = copyPayload ? `<button type="button" class="cv23-copy-btn" data-cv23-copy="${esc(copyPayload)}">Sao chép</button>` : '';
      return `<div class="cv23-block"><div class="cv23-block-head"><div class="cv23-block-label">${esc(titleText || 'Mẫu tham khảo')}</div>${copyBtn}</div>${bodyParts.join('')}</div>`;
    }
    if (type === 'table') {
      const headers = b.headers || b.columns || [];
      const rows = b.rows || [];
      return `
        <div class="cv23-block">
          ${headHtml}
          ${b.text ? `<p class="cv23-text">${esc(b.text)}</p>` : ''}
          <div class="cv23-table-scroll">
            <table class="cv23-table">
              ${headers.length ? `<thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}
              <tbody>${rows.map(r => `<tr>${(Array.isArray(r) ? r : Object.values(r)).map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        </div>
      `;
    }
    if (type === 'comparison') {
      return `
        <div class="cv23-block">
          ${headHtml}
          ${(b.rows || []).map(r => {
            if (Array.isArray(r)) {
              const title = r[0] || '';
              const desc = r[1] || '';
              const extra = r.slice(2).filter(Boolean).join(' · ');
              return `<div class="cv23-pair"><div class="cv23-good">${esc(title)}</div>${desc ? `<div class="cv23-text" style="margin-top:4px">${esc(desc)}</div>` : ''}${extra ? `<div class="cv23-note">${esc(extra)}</div>` : ''}</div>`;
            }
            return `<div class="cv23-pair"><div class="cv23-text">${esc(r.text || '')}</div></div>`;
          }).join('')}
        </div>
      `;
    }
    if (type === 'bridging') {
      const items = b.items || (b.before || b.after ? [b] : []);
      return `
        <div class="cv23-block">
          ${headHtml}
          ${items.map(r => `
            <div class="cv23-pair">
              ${r.before || r.bad ? `<div class="cv23-bad">Chưa nâng: ${esc(r.before || r.bad)}</div>` : ''}
              ${r.after || r.good ? `<div class="cv23-good">Nâng cấp: ${esc(r.after || r.good)}</div>` : ''}
              ${r.why ? `<div class="cv23-note">${esc(r.why)}</div>` : ''}
              ${r.moves && r.moves.length ? `<ul class="cv23-list">${r.moves.map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }
    if (type === 'rulePair') {
      const parts = [];
      if (b.wrong || b.right || b.why) {
        parts.push(`<div class="cv23-pair">${b.wrong ? `<div class="cv23-bad">Lỗi sai: ${esc(b.wrong)}</div>` : ''}${b.right ? `<div class="cv23-good">Cách chuẩn: ${esc(b.right)}</div>` : ''}${b.why ? `<div class="cv23-note">${esc(b.why)}</div>` : ''}</div>`);
      }
      if (b.pairs && b.pairs.length) {
        parts.push(b.pairs.map(r => `<div class="cv23-pair">${r.bad || r.wrong ? `<div class="cv23-bad">Lỗi sai: ${esc(r.bad || r.wrong)}</div>` : ''}${r.good || r.right ? `<div class="cv23-good">Cách chuẩn: ${esc(r.good || r.right)}</div>` : ''}${r.why ? `<div class="cv23-note">${esc(r.why)}</div>` : ''}</div>`).join(''));
      }
      if (b.items && b.items.length) parts.push(`<ul class="cv23-list">${b.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`);
      return `<div class="cv23-block">${headHtml}${parts.join('')}</div>`;
    }
    if (type === 'caseStudy') {
      return `
        <div class="cv23-block">
          ${headHtml}
          ${b.data ? `<div class="cv23-sheet"><strong>Dữ liệu:</strong> ${esc(b.data)}</div>` : ''}
          ${b.plan ? `<p class="cv23-text" style="margin-top:8px"><strong>Lập dàn ý:</strong> ${esc(b.plan)}</p>` : ''}
          ${b.guidance ? `<div class="cv23-note">${esc(b.guidance)}</div>` : ''}
        </div>
      `;
    }
    if (type === 'vocabGroups') {
      return `
        <div class="cv23-block">
          ${headHtml}
          ${(b.groups || []).map(g => `<div class="cv23-vgroup"><div class="cv23-vgroup-title">${esc(g.label || '')}</div><ul class="cv23-vlist">${(g.items || []).map(it => `<li>${formatVocabLine(it)}</li>`).join('')}</ul></div>`).join('')}
        </div>
      `;
    }
    if (type === 'vocab' || type === 'vocabList') {
      const items = b.items || b.words || [];
      if (items.length && typeof items[0] === 'string') {
        return `<div class="cv23-block">${headHtml}<ul class="cv23-vlist">${items.map(it => `<li>${formatVocabLine(it)}</li>`).join('')}</ul></div>`;
      }
      return `
        <div class="cv23-block">
          ${headHtml}
          <div class="cv23-table-scroll">
            <table class="cv23-table">
              <thead><tr><th>Từ / Cụm từ</th><th>Nghĩa &amp; Ghi chú</th></tr></thead>
              <tbody>
                ${items.map(w => {
                  const term = w.word || w.term || w.en || w.phrase || '';
                  const mean = [w.ipa, w.pos, w.vi || w.meaning, w.example].filter(Boolean).join(' · ');
                  return `<tr><td><strong>${esc(term)}</strong></td><td>${esc(mean)}</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
    const fallbackText = b.text || b.content || b.body || b.note || '';
    return fallbackText ? `<div class="cv23-block">${headHtml}<div class="cv23-text">${esc(fallbackText)}</div></div>` : '';
  }

  function renderTopicRow(lessonId, idx) {
    const l = getLessonObj(lessonId);
    if (!l) return '';
    const countParts = l.sections.reduce((acc, s) => acc + s.items.length, 0);
    const doneParts = l.sections.reduce((acc, s) => acc + s.items.filter(it => state.doneItems[it.id]).length, 0);
    const numStr = String(idx + 1).padStart(2, '0');
    const metaText = doneParts > 0 ? `${doneParts}/${countParts} ›` : `${countParts} mục ›`;
    return `
      <button type="button" class="cv23-row-btn" data-cv23-lesson="${esc(l.id)}">
        <span class="cv23-row-num">${numStr}</span>
        <div class="cv23-row-main">
          <div class="cv23-row-title">${esc(l.title)}</div>
          <div class="cv23-row-micro">${esc(l.summary || l.pages)}</div>
        </div>
        <span class="cv23-row-meta ${doneParts === countParts && countParts > 0 ? '' : 'muted'}">${metaText}</span>
      </button>
    `;
  }

  function getSkillStats(skillId) {
    const ls = Object.values(APP_DATA.lessons).filter(l => l.skill === skillId);
    let tot = 0, dn = 0, exCount = 0;
    ls.forEach(l => {
      (l.sections || []).forEach(s => {
        const items = s.items || [];
        if (s.id === 'practice') {
          exCount += items.length;
        } else {
          tot += items.length;
          dn += items.filter(it => state.doneItems[it.id]).length;
        }
      });
    });
    return { lessons: ls.length, tot, dn, pct: tot ? Math.round((dn / tot) * 100) : 0, exCount };
  }

  /* ---- TAB 1: HỌC BÀI (3-Screen Multi-Layer Filter) ---- */
  function renderHomeScreen() {
    const doneCount = Object.values(state.doneItems).filter(Boolean).length;
    const totalLessons = Object.keys(APP_DATA.lessons).length;
    const pct = APP_DATA.totalItems ? Math.round((doneCount / APP_DATA.totalItems) * 100) : 0;
    const totalEx = Object.values(APP_DATA.lessons).reduce((sum, l) => {
      const pSec = (l.sections || []).find(s => s.id === 'practice');
      return sum + (pSec ? (pSec.items || []).length : 0);
    }, 0);
    const q = state.query.trim().toLowerCase();

    let searchHtml = '';
    if (q.length >= 2) {
      const matches = Object.values(APP_DATA.lessons).filter(l =>
        l.title.toLowerCase().includes(q) || (l.summary || '').toLowerCase().includes(q) || (l.skill || '').toLowerCase().includes(q)
      );
      searchHtml = `
        <div class="cv23-kicker">Kết quả tìm nhanh (${matches.length})</div>
        <div class="cv23-row-list">
          ${matches.length ? matches.map((l, i) => renderTopicRow(l.id, i)).join('') : '<p class="cv23-sub">Không tìm thấy chuyên đề khớp từ khóa.</p>'}
        </div>
      `;
    }

    const skillNames = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking', grammar: 'Ngữ pháp' };
    const lastL = state.lastVisited ? getLessonObj(state.lastVisited.lessonId) : null;
    const firstL = Object.values(APP_DATA.lessons)[0] || null;
    const heroL = lastL || firstL;
    const heroHtml = heroL ? `
      <button type="button" class="cv27-resume-card" ${lastL ? 'data-cv23-resume="1"' : `data-cv23-lesson="${esc(heroL.id)}"`}>
        <div>
          <span class="cv27-resume-kicker">${lastL ? 'Tiếp tục học' : 'Bắt đầu ngay'}</span>
          <span class="cv27-resume-title">${esc(heroL.title)}</span>
          <span class="cv27-resume-micro">${esc(skillNames[heroL.skill] || 'IELTS Core')} · ${lastL ? 'Mở đúng mục bạn đang xem dở' : 'Chạm để mở chuyên đề đầu tiên'}</span>
        </div>
        <span class="cv27-resume-arrow">›</span>
      </button>
    ` : '';

    const skillGridHtml = APP_DATA.nav.skills.map(sk => {
      const st = getSkillStats(sk.id);
      const micro = st.exCount ? `${st.lessons} dạng · ${st.exCount} đề mẫu` : sk.sub;
      return `
        <button type="button" class="cv23-skill-btn" data-cv23-skill="${esc(sk.id)}">
          <div class="cv23-skill-top">
            ${SKILL_ICONS[sk.id] || ''}
            <span class="cv27-skill-count">${st.dn}/${st.tot}</span>
          </div>
          <div>
            <div class="cv23-skill-head">
              <span class="cv23-skill-name">${esc(sk.title)}</span>
              <span class="cv23-skill-arrow">›</span>
            </div>
            <div class="cv23-skill-micro">${esc(micro)}</div>
            <div class="cv27-skill-track"><div class="cv27-skill-fill" style="width:${st.pct}%"></div></div>
          </div>
        </button>
      `;
    }).join('');

    const gr = APP_DATA.nav.grammar;
    const grSt = getSkillStats('grammar');

    return `
      <div class="cv23-home-head">
        <div>
          <h1 class="cv23-title">IELTS Core</h1>
          <p class="cv27-head-sub">Lộ trình chuẩn Band 6.0+</p>
        </div>
        <div class="cv27-head-right">
          <span class="cv23-stat">${doneCount}/${APP_DATA.totalItems} mục</span>
          <span class="cv27-head-pct">${pct}% hoàn thành</span>
        </div>
      </div>

      ${q.length < 2 ? heroHtml : ''}

      <div class="cv23-search-wrap">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input type="search" id="cv23Search" class="cv23-search" placeholder="Tìm dạng đề (Dynamic, Process, TFNG)..." value="${esc(state.query)}">
        ${state.query ? '<button type="button" class="cv27-search-clear" data-cv27-clear-search="1" aria-label="Xóa từ khóa">×</button>' : ''}
      </div>

      ${q.length >= 2 ? searchHtml : `
        <div class="cv27-kpi-strip">
          <div><span class="cv27-kpi-val">${totalLessons}</span><span class="cv27-kpi-lbl">Chuyên đề</span></div>
          <div><span class="cv27-kpi-val">${totalEx}</span><span class="cv27-kpi-lbl">Đề mẫu</span></div>
          <div><span class="cv27-kpi-val">${pct}%</span><span class="cv27-kpi-lbl">Hoàn thành</span></div>
        </div>

        <div class="cv23-kicker">4 Kỹ năng chính</div>
        <div class="cv23-skill-grid">${skillGridHtml}</div>

        <div class="cv23-kicker">Nền tảng dùng chung</div>
        <button type="button" class="cv27-grammar-card" data-cv23-skill="grammar">
          <div class="cv27-grammar-left">
            <span class="cv27-grammar-ico">${SKILL_ICONS.grammar}</span>
            <div class="cv23-row-main">
              <div class="cv23-row-title">${esc(gr.title)}</div>
              <div class="cv23-row-micro">${grSt.lessons} chuyên đề nền tảng · ${grSt.exCount} bài tập</div>
            </div>
          </div>
          <span class="cv27-grammar-meta">${grSt.dn}/${grSt.tot} ›</span>
        </button>
      `}
    `;
  }

  function renderSkillScreen() {
    const sk = getSkillObj(state.skillId);
    let topics = sk.topics || [];
    let subLine = sk.sub;
    let filterHtml = '';

    if (sk.filters) {
      const activeF = sk.filters.find(f => f.id === state.taskFilterId) || sk.filters[0];
      state.taskFilterId = activeF.id;
      topics = activeF.topics;
      subLine = `${activeF.label} · ${topics.length} dạng đề`;
      filterHtml = `
        <div class="cv23-filter-strip">
          ${sk.filters.map(f => `
            <button type="button" class="cv23-filter-tab ${state.taskFilterId === f.id ? 'active' : ''}" data-cv23-task="${esc(f.id)}">
              ${esc(f.label)}
            </button>
          `).join('')}
        </div>
      `;
    }

    return `
      <div class="cv23-sticky-top">
        <div class="cv23-topbar-row">
          <button type="button" class="cv23-back-btn" data-cv23-back="1">‹ Trang chủ</button>
          <span class="cv23-context">${esc(sk.title)}</span>
        </div>
        ${filterHtml}
      </div>
      <h1 class="cv23-title">${esc(sk.title)}</h1>
      <p class="cv23-sub">${esc(subLine)} · Bấm vào 1 dạng đề để mở bộ lọc kiến thức</p>
      <div class="cv23-row-list">${topics.map((id, i) => renderTopicRow(id, i)).join('')}</div>
    `;
  }

  function renderLessonScreen() {
    const l = getLessonObj(state.lessonId);
    const sec = l.sections.find(s => s.id === state.sectionId) || l.sections[0];
    state.sectionId = sec.id;
    const it = sec.items[state.itemIndex] || sec.items[0];
    const backLabel = state.skillId ? getSkillObj(state.skillId).title : 'Trang chủ';
    const isDone = !!state.doneItems[it.id];
    const hasPrev = state.itemIndex > 0;
    const hasNext = state.itemIndex < sec.items.length - 1;
    const svgHtml = getVisualMarkup(it);

    const layer1Html = `
      <div class="cv23-filter-strip">
        ${l.sections.map(s => `
          <button type="button" class="cv23-filter-tab ${s.id === sec.id ? 'active' : ''}" data-cv23-section="${esc(s.id)}">
            ${esc(s.short)} (${s.items.length})
          </button>
        `).join('')}
      </div>
    `;

    const layer2Html = sec.items.length > 1 ? `
      <div class="cv23-subfilter-strip">
        ${sec.items.map((item, idx) => `
          <button type="button" class="cv23-subfilter-btn ${idx === state.itemIndex ? 'active' : ''} ${state.doneItems[item.id] ? 'is-done' : ''}" data-cv23-item="${idx}">
            ${esc(item.short)}
          </button>
        `).join('')}
      </div>
    ` : '';

    return `
      <div class="cv23-sticky-top">
        <div class="cv23-topbar-row">
          <button type="button" class="cv23-back-btn" data-cv23-back="1">‹ ${esc(backLabel)}</button>
          <span class="cv23-context">${esc(l.title)}</span>
        </div>
        ${layer1Html}
      </div>
      ${layer2Html}

      <h2 class="cv23-item-heading">${esc(it.title)}</h2>
      <p class="cv23-item-meta">${esc(sec.title)} · Phần ${state.itemIndex + 1} / ${sec.items.length}</p>
      ${(() => {
        if (sec.id !== 'practice') return '';
        const list = REAL_LISTENING_AUDIO[l.id];
        if (!list || !list.length) return '';
        return `<div class="cv30-real-box">
          <div class="cv30-real-head">Audio người thật miễn phí (Chính thức)</div>
          ${list.map(a => `<a class="cv30-real-link" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">
            <span class="cv30-real-title">${esc(a.label)} ↗</span>
            <span class="cv30-real-sub">${esc(a.note)}</span>
          </a>`).join('')}
        </div>`;
      })()}
      ${(() => {
        const blocks = it.blocks || [];
        if (!svgHtml) return `<div>${blocks.map(b => renderBlock(b)).join('')}</div>`;
        const exIdx = blocks.findIndex(b => b.type === 'example');
        if (exIdx >= 0) {
          return `<div>${blocks.map((b, i) => renderBlock(b, i === exIdx ? svgHtml : '')).join('')}</div>`;
        }
        const imgUrl = (it.img || '').toLowerCase();
        const csIdx = blocks.findIndex(b => {
          if (b.type !== 'caseStudy') return false;
          const t = ((b.heading || '') + ' ' + (b.title || '') + ' ' + (b.label || '')).toLowerCase();
          if (imgUrl.includes('fastfood')) return t.includes('fast food');
          if (imgUrl.includes('land_degradation')) return t.includes('cambridge') || t.includes('biểu đồ tròn');
          return false;
        });
        if (csIdx >= 0) {
          return `<div>${blocks.map((b, i) => renderBlock(b) + (i === csIdx ? svgHtml : '')).join('')}</div>`;
        }
        if (blocks.length >= 2 && blocks[0].type === 'concept' && blocks[1].type === 'model') {
          return `<div>${blocks.map((b, i) => renderBlock(b) + (i === 0 ? svgHtml : '')).join('')}</div>`;
        }
        return `${svgHtml}<div>${blocks.map(b => renderBlock(b)).join('')}</div>`;
      })()}

      <div class="cv23-thumb-bar">
        <button type="button" class="cv23-foot-nav accent" data-cv23-back="1">‹ Dạng đề</button>
        <button type="button" class="cv23-foot-nav" data-cv23-prev="1" ${hasPrev ? '' : 'disabled'}>‹ Trước</button>
        <button type="button" class="cv23-foot-done ${isDone ? 'is-done' : ''}" data-cv23-done="${esc(it.id)}">
          ${isDone ? 'Đã đọc ✓' : 'Đã đọc'}
        </button>
        <button type="button" class="cv23-foot-nav" data-cv23-next="1" ${hasNext ? '' : 'disabled'}>Tiếp ›</button>
      </div>
    `;
  }

  /* ---- TAB 2: KHO TỪ VỰNG & COLLOCATIONS ---- */
  function collectVocabEntries() {
    const entries = [];
    Object.values(APP_DATA.lessons).forEach(l => {
      l.sections.forEach(sec => {
        sec.items.forEach((it, idx) => {
          (it.blocks || []).forEach(b => {
            if (b.type === 'vocabGroups') {
              (b.groups || []).forEach(g => {
                (g.items || []).forEach(line => {
                  entries.push({ skill: l.skill, lessonId: l.id, lessonTitle: l.title, sectionId: sec.id, itemIndex: idx, group: g.label || it.title, text: String(line) });
                });
              });
            } else if (b.type === 'vocabList' || b.type === 'vocab') {
              (b.items || b.words || []).forEach(w => {
                const txt = typeof w === 'string'
                  ? w
                  : `${w.word || w.term || w.en || ''}: ${[w.vi || w.meaning, w.example].filter(Boolean).join(' · ')}`;
                entries.push({ skill: l.skill, lessonId: l.id, lessonTitle: l.title, sectionId: sec.id, itemIndex: idx, group: b.heading || b.label || it.title, text: txt });
              });
            }
          });
        });
      });
    });
    return entries;
  }

  function renderVocabTab() {
    const all = collectVocabEntries();
    const q = state.vocabQuery.trim().toLowerCase();
    const skills = [
      { id: 'all', label: 'Tất cả' },
      { id: 'writing', label: 'Writing' },
      { id: 'speaking', label: 'Speaking' },
      { id: 'reading', label: 'Reading' },
      { id: 'listening', label: 'Listening' },
      { id: 'grammar', label: 'Ngữ pháp' }
    ];
    const filtered = all.filter(e => {
      if (state.vocabSkill !== 'all' && e.skill !== state.vocabSkill) return false;
      if (q && !e.text.toLowerCase().includes(q) && !e.group.toLowerCase().includes(q) && !e.lessonTitle.toLowerCase().includes(q)) return false;
      return true;
    });
    const shown = filtered.slice(0, 80);

    return `
      <h1 class="cv23-title">Kho từ vựng &amp; Collocations</h1>
      <p class="cv23-sub">Tra nhanh ${all.length} mục từ vựng, cụm từ và paraphrase từ 31 chuyên đề</p>

      <div class="cv23-search-wrap">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input type="search" id="cv23VocabSearch" class="cv23-search" placeholder="Gõ từ tiếng Anh hoặc nghĩa tiếng Việt..." value="${esc(state.vocabQuery)}">
      </div>

      <div class="cv23-filter-strip standalone">
        ${skills.map(s => `
          <button type="button" class="cv23-filter-tab ${state.vocabSkill === s.id ? 'active' : ''}" data-cv23-vskill="${s.id}">
            ${s.label}
          </button>
        `).join('')}
      </div>

      <p class="cv23-sub">Hiển thị ${shown.length} / ${filtered.length} mục khớp${filtered.length > 80 ? ' (gõ từ khóa để thu gọn)' : ''}</p>
      <ul class="cv23-vlist">
        ${shown.map(e => `
          <li>
            <div>${formatVocabLine(e.text)}</div>
            <div class="cv23-row-micro">${esc(e.lessonTitle)}</div>
          </li>
        `).join('')}
      </ul>
    `;
  }

  /* ---- TAB 3: MẪU & KHUNG (Templates + Model Answers) ---- */
  function collectTemplates() {
    const out = [];
    Object.values(APP_DATA.lessons).forEach(l => {
      l.sections.forEach(sec => {
        sec.items.forEach((it, idx) => {
          (it.blocks || []).forEach(b => {
            if (b.type === 'model' || b.type === 'fullModel') {
              const chunks = [];
              if (b.formula) chunks.push(b.formula);
              if (b.template) chunks.push(b.template);
              if (b.templates && b.templates.length) chunks.push(b.templates.join('\n'));
              if (b.en) chunks.push(b.en);
              if (b.sample) chunks.push(b.sample);
              if (b.paragraphs && b.paragraphs.length) chunks.push(b.paragraphs.join('\n\n'));
              const text = chunks.join('\n').trim();
              if (text) {
                out.push({
                  skill: l.skill,
                  lessonId: l.id,
                  lessonTitle: l.title,
                  sectionId: sec.id,
                  itemIndex: idx,
                  heading: b.heading || b.label || it.title,
                  text
                });
              }
            }
          });
        });
      });
    });
    return out;
  }

  function renderTemplatesTab() {
    const all = collectTemplates();
    const skills = [
      { id: 'all', label: 'Tất cả' },
      { id: 'writing', label: 'Writing' },
      { id: 'speaking', label: 'Speaking' },
      { id: 'grammar', label: 'Ngữ pháp' },
      { id: 'reading', label: 'Reading' },
      { id: 'listening', label: 'Listening' }
    ];
    const filtered = all.filter(t => state.tplSkill === 'all' || t.skill === state.tplSkill);

    return `
      <h1 class="cv23-title">Thư viện Mẫu &amp; Khung</h1>
      <p class="cv23-sub">${filtered.length} khung viết, khung nói và bài mẫu Band 6.0-7.0 sẵn sàng sao chép</p>

      <div class="cv23-filter-strip standalone">
        ${skills.map(s => `
          <button type="button" class="cv23-filter-tab ${state.tplSkill === s.id ? 'active' : ''}" data-cv23-tskill="${s.id}">
            ${s.label}
          </button>
        `).join('')}
      </div>

      ${filtered.map(t => `
        <div class="cv23-tpl-card">
          <div class="cv23-block-head">
            <div class="cv23-block-label">${esc(t.heading)}</div>
            <button type="button" class="cv23-copy-btn" data-cv23-copy="${esc(t.text)}">Sao chép</button>
          </div>
          <div class="cv23-sheet">${esc(t.text)}</div>
          <div class="cv23-tpl-actions">
            <span class="cv23-row-micro">${esc(t.lessonTitle)}</span>
            <button type="button" class="cv23-copy-btn" data-cv23-jump="${esc(t.lessonId)}::${esc(t.sectionId)}::${t.itemIndex}">Mở bài ›</button>
          </div>
        </div>
      `).join('')}
    `;
  }

  /* ---- TAB 4: TIẾN ĐỘ THẬT ---- */
  function renderProgressTab() {
    const doneCount = Object.values(state.doneItems).filter(Boolean).length;
    const pct = APP_DATA.totalItems ? Math.round((doneCount / APP_DATA.totalItems) * 100) : 0;

    const groups = [
      { id: 'listening', label: 'Listening' },
      { id: 'reading', label: 'Reading' },
      { id: 'writing', label: 'Writing' },
      { id: 'speaking', label: 'Speaking' },
      { id: 'grammar', label: 'Ngữ pháp cốt lõi' }
    ];

    const skillBarsHtml = groups.map(g => {
      const ls = Object.values(APP_DATA.lessons).filter(l => l.skill === g.id);
      const tot = ls.reduce((a, l) => a + l.sections.reduce((b, s) => b + s.items.length, 0), 0);
      const dn = ls.reduce((a, l) => a + l.sections.reduce((b, s) => b + s.items.filter(it => state.doneItems[it.id]).length, 0), 0);
      const p = tot ? Math.round((dn / tot) * 100) : 0;
      return `
        <div class="cv23-prog-row">
          <div class="cv23-prog-head">
            <span>${g.label} (${ls.length} bài)</span>
            <span class="cv23-stat">${dn}/${tot} (${p}%)</span>
          </div>
          <div class="cv23-track" style="margin-bottom:0"><div class="cv23-fill" style="width:${p}%"></div></div>
        </div>
      `;
    }).join('');

    const resetHtml = state.confirmReset ? `
      <div class="cv23-thumb-bar">
        <button type="button" class="cv23-foot-nav" data-cv23-reset-cancel="1">Hủy</button>
        <button type="button" class="cv23-foot-done" data-cv23-reset-confirm="1">Xác nhận xóa toàn bộ tiến độ</button>
      </div>
    ` : `
      <div class="cv23-thumb-bar">
        <button type="button" class="cv23-foot-nav" data-cv23-reset-ask="1">Đặt lại tiến độ học</button>
      </div>
    `;

    return `
      <div class="cv23-home-head">
        <h1 class="cv23-title">Tiến độ học tập</h1>
        <span class="cv23-stat">${pct}%</span>
      </div>
      <p class="cv23-sub">Đã hoàn thành ${doneCount} / ${APP_DATA.totalItems} mục kiến thức trên 31 chuyên đề</p>
      <div class="cv23-track"><div class="cv23-fill" style="width:${pct}%"></div></div>

      <div class="cv23-kicker">Chi tiết theo từng kỹ năng</div>
      <div>${skillBarsHtml}</div>

      ${resetHtml}
    `;
  }

  let rendering = false;
  function render() {
    if (!APP_DATA || rendering) return;
    const appMain = document.getElementById('appMain');
    if (!appMain) return;

    rendering = true;
    try {
      syncBottomNavActive();
      let root = document.getElementById('coreV23Root');
      if (!root) {
        appMain.innerHTML = '';
        root = document.createElement('div');
        root.id = 'coreV23Root';
        appMain.appendChild(root);
      }

      if (state.tab === 'home') {
        if (state.screen === 'home') root.innerHTML = renderHomeScreen();
        else if (state.screen === 'skill') root.innerHTML = renderSkillScreen();
        else if (state.screen === 'lesson') root.innerHTML = renderLessonScreen();
      } else if (state.tab === 'vocab') {
        root.innerHTML = renderVocabTab();
      } else if (state.tab === 'templates') {
        root.innerHTML = renderTemplatesTab();
      } else if (state.tab === 'progress') {
        root.innerHTML = renderProgressTab();
      }

      const s1 = document.getElementById('cv23Search');
      if (s1) {
        s1.addEventListener('input', e => {
          state.query = e.target.value;
          render();
          const ni = document.getElementById('cv23Search');
          if (ni) { ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); }
        });
      }
      const s2 = document.getElementById('cv23VocabSearch');
      if (s2) {
        s2.addEventListener('input', e => {
          state.vocabQuery = e.target.value;
          render();
          const ni = document.getElementById('cv23VocabSearch');
          if (ni) { ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); }
        });
      }
    } finally {
      rendering = false;
    }
  }

  function goBack() {
    if (state.tab !== 'home') {
      state.tab = 'home';
      render();
      window.scrollTo(0, 0);
      return;
    }
    if (state.screen === 'lesson') {
      state.screen = state.skillId ? 'skill' : 'home';
      state.lessonId = null;
      render();
      window.scrollTo(0, 0);
    } else if (state.screen === 'skill') {
      state.screen = 'home';
      state.skillId = null;
      render();
      window.scrollTo(0, 0);
    }
  }

  function openLessonAt(lessonId, sectionId, itemIndex) {
    const l = getLessonObj(lessonId);
    if (!l) return;
    state.tab = 'home';
    state.screen = 'lesson';
    state.lessonId = l.id;
    state.skillId = l.skill || state.skillId;
    state.sectionId = sectionId || l.sections[0].id;
    state.itemIndex = Number(itemIndex) || 0;
    saveLast(state.lessonId, state.sectionId, state.itemIndex);
    render();
    window.scrollTo(0, 0);
  }

  function bindEvents() {
    // Capture-phase intercept on bottom-nav so old app.js tabs never clash
    document.addEventListener('click', e => {
      const navBtn = e.target.closest('.bottom-nav .nav-item');
      if (navBtn && navBtn.hasAttribute('data-cv23-tab')) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const targetTab = navBtn.getAttribute('data-cv23-tab');
        if (targetTab === 'home') {
          state.tab = 'home';
          state.screen = 'home';
          state.skillId = null;
          state.lessonId = null;
        } else {
          state.tab = targetTab;
          state.confirmReset = false;
        }
        render();
        window.scrollTo(0, 0);
        return;
      }
    }, true);

    document.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn || !btn.closest('#coreV23Root')) return;

      if (btn.dataset.cv25Toggle) {
        const box = document.getElementById(btn.dataset.cv25Toggle);
        if (box) {
          const isOpen = box.classList.toggle('is-open');
          btn.classList.toggle('is-open', isOpen);
          btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          const ico = btn.querySelector('.cv25-t-icon');
          if (ico) ico.textContent = isOpen ? '−' : '+';
          const lbl = btn.querySelector('span');
          if (lbl && btn.classList.contains('cv25-toggle-model')) {
            lbl.textContent = isOpen ? 'Ẩn bài làm mẫu / Đáp án' : 'Xem bài làm mẫu / Đáp án';
          }
          if (lbl && btn.classList.contains('cv25-toggle-hint')) {
            lbl.textContent = isOpen ? 'Ẩn gợi ý dàn ý' : 'Gợi ý hướng làm & dàn ý';
          }
          if (lbl && btn.classList.contains('cv29-toggle-script')) {
            lbl.textContent = isOpen ? 'Ẩn tapescript' : 'Hiện tapescript';
          }
        }
        return;
      }
      if (btn.dataset.cv29Play) { toggleListeningAudio(btn.dataset.cv29Play); return; }
      if (btn.dataset.cv29Rate) {
        audioState.rate = parseFloat(btn.dataset.cv29Rate) || 1.0;
        syncAudioButtons();
        if (audioState.playing && audioState.activeId) {
          const id = audioState.activeId;
          toggleListeningAudio(id);
          toggleListeningAudio(id);
        }
        return;
      }
      if (btn.dataset.cv27ClearSearch) { state.query = ''; render(); const ni = document.getElementById('cv23Search'); if (ni) ni.focus(); return; }
      if (btn.dataset.zoomSrc) { openChartLightbox(btn.dataset.zoomSrc, btn.dataset.zoomAlt); return; }
      if (btn.dataset.cv23Copy !== undefined) { copyText(btn.dataset.cv23Copy, btn); return; }
      if (btn.dataset.cv23Back) { stopListeningAudio(); goBack(); return; }
      if (btn.dataset.cv23Resume && state.lastVisited) {
        openLessonAt(state.lastVisited.lessonId, state.lastVisited.sectionId, state.lastVisited.itemIndex);
        return;
      }
      if (btn.dataset.cv23Jump) {
        const [lid, sid, idx] = btn.dataset.cv23Jump.split('::');
        openLessonAt(lid, sid, Number(idx));
        return;
      }
      if (btn.dataset.cv23Skill) {
        const sk = getSkillObj(btn.dataset.cv23Skill);
        state.tab = 'home';
        state.screen = 'skill';
        state.skillId = btn.dataset.cv23Skill;
        state.lessonId = null;
        state.taskFilterId = (sk && sk.filters && sk.filters.length) ? sk.filters[0].id : null;
        render();
        window.scrollTo(0, 0);
        return;
      }
      if (btn.dataset.cv23Task) {
        state.taskFilterId = btn.dataset.cv23Task;
        render();
        window.scrollTo(0, 0);
        return;
      }
      if (btn.dataset.cv23Lesson) {
        openLessonAt(btn.dataset.cv23Lesson, null, 0);
        return;
      }
      if (btn.dataset.cv23Section) {
        stopListeningAudio();
        state.sectionId = btn.dataset.cv23Section;
        state.itemIndex = 0;
        saveLast(state.lessonId, state.sectionId, state.itemIndex);
        render();
        window.scrollTo(0, 0);
        return;
      }
      if (btn.dataset.cv23Item !== undefined) {
        stopListeningAudio();
        state.itemIndex = Number(btn.dataset.cv23Item);
        saveLast(state.lessonId, state.sectionId, state.itemIndex);
        render();
        window.scrollTo(0, 0);
        return;
      }
      if (btn.dataset.cv23Done) {
        const id = btn.dataset.cv23Done;
        state.doneItems[id] = !state.doneItems[id];
        saveDone();
        render();
        return;
      }
      if (btn.dataset.cv23Prev) {
        if (state.itemIndex > 0) {
          state.itemIndex -= 1;
          saveLast(state.lessonId, state.sectionId, state.itemIndex);
          render();
          window.scrollTo(0, 0);
        }
        return;
      }
      if (btn.dataset.cv23Next) {
        const l = getLessonObj(state.lessonId);
        const sec = l.sections.find(s => s.id === state.sectionId) || l.sections[0];
        if (state.itemIndex < sec.items.length - 1) {
          state.itemIndex += 1;
          saveLast(state.lessonId, state.sectionId, state.itemIndex);
          render();
          window.scrollTo(0, 0);
        }
        return;
      }
      if (btn.dataset.cv23Vskill) { state.vocabSkill = btn.dataset.cv23Vskill; render(); return; }
      if (btn.dataset.cv23Tskill) { state.tplSkill = btn.dataset.cv23Tskill; render(); return; }
      if (btn.dataset.cv23ResetAsk) { state.confirmReset = true; render(); return; }
      if (btn.dataset.cv23ResetCancel) { state.confirmReset = false; render(); return; }
      if (btn.dataset.cv23ResetConfirm) {
        state.doneItems = {};
        state.confirmReset = false;
        saveDone();
        render();
        return;
      }
    });

    // Native iOS swipe-right from left edge to go back
    let sx = 0, sy = 0;
    document.addEventListener('touchstart', e => {
      if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
    }, { passive: true });
    document.addEventListener('touchend', e => {
      if (e.changedTouches.length === 1) {
        const dx = e.changedTouches[0].clientX - sx;
        const dy = Math.abs(e.changedTouches[0].clientY - sy);
        if (sx < 55 && dx > 65 && dy < 50) goBack();
      }
    }, { passive: true });
  }

  function startObserver() {
    const appMain = document.getElementById('appMain');
    if (!appMain) return;
    const obs = new MutationObserver(() => {
      if (rendering) return;
      if (!document.getElementById('coreV23Root')) render();
    });
    obs.observe(appMain, { childList: true });
  }

  function init() {
    if (window.speechSynthesis && speechSynthesis.getVoices) { try { speechSynthesis.getVoices(); } catch (_) {} }
    injectStyles();
    upgradeBottomNavLabels();
    bindEvents();
    Promise.all([
      fetch(DATA_URL, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }),
      fetch(EX_BANK_URL, { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null)
    ])
      .then(([data, bank]) => {
        if (bank && bank.byLesson) {
          Object.keys(bank.byLesson).forEach(lid => {
            const lesson = data.lessons && data.lessons[lid];
            const list = bank.byLesson[lid];
            if (!lesson || !Array.isArray(list) || !list.length) return;
            lesson.sections = lesson.sections || [];
            lesson.sections.push({
              id: 'exbank',
              short: 'Đề mẫu',
              title: 'Đề thi mới & Bài tập thực hành',
              items: list.map((ex, idx) => ({
                id: 'ex-' + ex.id,
                short: 'Đề ' + (idx + 1),
                title: ex.title,
                blocks: [{ type: 'exerciseCard', ex }]
              }))
            });
          });
        }
        APP_DATA = data;
        startObserver();
        render();
      })
      .catch(err => console.error('[core-pdf-v25] Failed to load dataset:', err));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
