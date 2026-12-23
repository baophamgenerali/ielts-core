/* ==========================================================================
   IELTS CORE PDF ENGINE (Study-First, Zero-Omission, Flexible cards[] Reader)
   - Reads data/core_pdf_lessons.json (17 lessons, 134 cards, 100% of 181-page PDF)
   - Replaces fixed 6-step quiz flow with Study-Only flexible cards[] for Core PDF
   - Reuses window.IELTS_DECK_42.SVGS without modifying app.js
   - Separates Core PDF (17 lessons) from Extended (31 lessons) cleanly
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'ielts_core_pdf_done_v1';
  const SKILL_ORDER = ['all', 'grammar', 'writing', 'reading', 'listening', 'speaking'];
  const SKILL_LABELS = {
    all: 'Tất cả',
    grammar: 'Ngữ pháp',
    writing: 'Writing',
    reading: 'Reading',
    listening: 'Listening',
    speaking: 'Speaking'
  };

  let coreData = null;
  let coreById = {};
  let activeFilter = 'all';
  let activeLessonId = null;
  let activeCardIdx = 0;

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadDoneMap() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
    } catch (_) {
      return {};
    }
  }

  function saveDoneMap(map) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function isCoreDone(id) {
    return Boolean(loadDoneMap()[id]);
  }

  function markCoreDone(id) {
    const map = loadDoneMap();
    map[id] = true;
    saveDoneMap(map);
  }

  function getSvgMarkup(svgKey) {
    if (!svgKey) return '';
    const d42 = window.IELTS_DECK_42;
    if (d42 && d42.SVGS && d42.SVGS[svgKey]) {
      return `<div class="deck-svg-frame">${d42.SVGS[svgKey]}</div>`;
    }
    return '';
  }

  function injectStyles() {
    if (document.getElementById('corePdfStyles')) return;
    const style = document.createElement('style');
    style.id = 'corePdfStyles';
    style.textContent = `
      .cpdf-panel {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 16px;
        padding: 16px;
        margin: 0 0 18px 0;
      }
      .cpdf-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 10px;
      }
      .cpdf-title {
        font-size: 17px;
        font-weight: 700;
        color: var(--navy, #1E3A5F);
        margin: 0 0 4px 0;
        line-height: 1.3;
      }
      .cpdf-sub {
        font-size: 13px;
        color: #475569;
        margin: 0;
        line-height: 1.45;
      }
      .cpdf-badge {
        flex-shrink: 0;
        background: #EFF6FF;
        color: var(--navy, #1E3A5F);
        font-size: 12px;
        font-weight: 700;
        padding: 5px 10px;
        border-radius: 8px;
      }
      .cpdf-filters {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        padding-bottom: 6px;
        margin-bottom: 10px;
        -webkit-overflow-scrolling: touch;
      }
      .cpdf-filter-btn {
        flex-shrink: 0;
        border: 1px solid #CBD5E1;
        background: #FFFFFF;
        color: #334155;
        font-size: 13px;
        font-weight: 600;
        padding: 7px 12px;
        border-radius: 10px;
        cursor: pointer;
        min-height: 36px;
      }
      .cpdf-filter-btn.active {
        background: var(--navy, #1E3A5F);
        border-color: var(--navy, #1E3A5F);
        color: #FFFFFF;
      }
      .cpdf-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .cpdf-item {
        width: 100%;
        text-align: left;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        background: #F8FAFC;
        border: 1px solid #E2E8F0;
        border-radius: 12px;
        padding: 12px 14px;
        cursor: pointer;
      }
      .cpdf-item-main {
        min-width: 0;
        flex: 1;
      }
      .cpdf-item-meta {
        font-size: 11px;
        font-weight: 700;
        color: #64748B;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        margin-bottom: 2px;
      }
      .cpdf-item-title {
        font-size: 15px;
        font-weight: 700;
        color: #0F172A;
        line-height: 1.35;
        margin-bottom: 3px;
      }
      .cpdf-item-desc {
        font-size: 13px;
        color: #475569;
        line-height: 1.4;
        margin: 0;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .cpdf-block {
        margin-bottom: 14px;
      }
      .cpdf-block-h {
        font-size: 14px;
        font-weight: 700;
        color: var(--navy, #1E3A5F);
        margin: 0 0 6px 0;
      }
      .cpdf-concept {
        font-size: 15px;
        line-height: 1.55;
        color: #0F172A;
        background: #F8FAFC;
        border-left: 3px solid var(--navy, #1E3A5F);
        padding: 10px 12px;
        border-radius: 0 10px 10px 0;
        margin: 0;
      }
      .cpdf-tip {
        font-size: 14px;
        line-height: 1.5;
        color: #1E293B;
        background: #FEF2F2;
        border-left: 3px solid var(--crimson, #B91C1C);
        padding: 10px 12px;
        border-radius: 0 10px 10px 0;
      }
      .cpdf-ul {
        margin: 0;
        padding-left: 18px;
        display: flex;
        flex-direction: column;
        gap: 7px;
        font-size: 14px;
        line-height: 1.5;
        color: #1E293B;
      }
      .cpdf-table-wrap {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        border: 1px solid #E2E8F0;
        border-radius: 10px;
      }
      .cpdf-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 13px;
        line-height: 1.45;
      }
      .cpdf-table th {
        background: #F1F5F9;
        color: var(--navy, #1E3A5F);
        text-align: left;
        padding: 8px 10px;
        font-weight: 700;
        border-bottom: 1px solid #CBD5E1;
      }
      .cpdf-table td {
        padding: 8px 10px;
        border-bottom: 1px solid #E2E8F0;
        vertical-align: top;
        color: #1E293B;
      }
      .cpdf-table tr:last-child td {
        border-bottom: none;
      }
      .cpdf-model-box {
        background: #F8FAFC;
        border: 1px solid #CBD5E1;
        border-radius: 10px;
        padding: 12px;
        font-size: 14px;
        line-height: 1.55;
        color: #0F172A;
        margin-bottom: 8px;
      }
      .cpdf-template-box {
        background: #EFF6FF;
        border: 1px solid #BFDBFE;
        border-radius: 10px;
        padding: 10px 12px;
        font-size: 13px;
        font-weight: 600;
        color: var(--navy, #1E3A5F);
        line-height: 1.45;
        margin-bottom: 8px;
      }
      .cpdf-pair-wrong {
        background: #FEF2F2;
        border: 1px solid #FECACA;
        border-radius: 10px;
        padding: 10px 12px;
        margin-bottom: 8px;
        font-size: 14px;
        color: #991B1B;
      }
      .cpdf-pair-right {
        background: #F0FDF4;
        border: 1px solid #BBF7D0;
        border-radius: 10px;
        padding: 10px 12px;
        margin-bottom: 8px;
        font-size: 14px;
        color: #14532D;
      }
      .cpdf-tag-small {
        display: inline-block;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        margin-bottom: 4px;
      }
      .cpdf-vocab-group {
        background: #F8FAFC;
        border: 1px solid #E2E8F0;
        border-radius: 10px;
        padding: 10px 12px;
        margin-bottom: 10px;
      }
      .cpdf-vocab-label {
        font-size: 13px;
        font-weight: 700;
        color: var(--navy, #1E3A5F);
        margin: 0 0 6px 0;
      }
      .cpdf-ext-note {
        font-size: 12px;
        color: #64748B;
        background: #F1F5F9;
        padding: 8px 12px;
        border-radius: 10px;
        margin: 12px 0;
      }
    `;
    document.head.appendChild(style);
  }

  function renderBlockHtml(b) {
    if (!b) return '';
    const h = b.heading ? `<h3 class="cpdf-block-h">${escHtml(b.heading)}</h3>` : '';
    const t = b.type;

    if (t === 'concept') {
      return `<div class="cpdf-block">${h}<p class="cpdf-concept">${escHtml(b.text)}</p></div>`;
    }
    if (t === 'tip') {
      return `<div class="cpdf-block"><div class="cpdf-tip"><strong>Lưu ý:</strong> ${escHtml(b.text)}</div></div>`;
    }
    if (t === 'method' || t === 'examples' || t === 'transformations' || t === 'vocabList') {
      const items = (b.items || []).map((x) => `<li>${escHtml(x)}</li>`).join('');
      return `<div class="cpdf-block">${h}<ul class="cpdf-ul">${items}</ul></div>`;
    }
    if (t === 'checklist') {
      const stage = b.stage ? `<h3 class="cpdf-block-h">${escHtml(b.stage)}</h3>` : h;
      const items = (b.items || []).map((x) => `<li>${escHtml(x)}</li>`).join('');
      return `<div class="cpdf-block">${stage}<ul class="cpdf-ul">${items}</ul></div>`;
    }
    if (t === 'table' || t === 'comparison') {
      const headers = b.headers || (t === 'comparison' ? ['Phương án', 'Cách triển khai', 'Khi nào dùng'] : []);
      const thead = headers.length
        ? `<thead><tr>${headers.map((x) => `<th>${escHtml(x)}</th>`).join('')}</tr></thead>`
        : '';
      const tbody = (b.rows || [])
        .map((r) => `<tr>${r.map((c) => `<td>${escHtml(c)}</td>`).join('')}</tr>`)
        .join('');
      return `<div class="cpdf-block">${h}<div class="cpdf-table-wrap"><table class="cpdf-table">${thead}<tbody>${tbody}</tbody></table></div></div>`;
    }
    if (t === 'example') {
      const pts = (b.dataPoints || []).map((x) => `<li>${escHtml(x)}</li>`).join('');
      return `<div class="cpdf-block">${h}${b.en ? `<div class="cpdf-model-box"><strong>Đề mẫu:</strong> ${escHtml(b.en)}</div>` : ''}${pts ? `<ul class="cpdf-ul">${pts}</ul>` : ''}</div>`;
    }
    if (t === 'model' || t === 'fullModel') {
      const q = b.question ? `<div class="cpdf-model-box"><strong>Đề bài:</strong> ${escHtml(b.question)}</div>` : '';
      const en = b.en ? `<div class="cpdf-model-box">${escHtml(b.en)}</div>` : '';
      const paras = (b.paragraphs || []).map((p) => `<div class="cpdf-model-box">${escHtml(p)}</div>`).join('');
      const tpl = b.template ? `<div class="cpdf-template-box">Template: ${escHtml(b.template)}</div>` : '';
      const tpls = (b.templates || []).map((x) => `<div class="cpdf-template-box">${escHtml(x)}</div>`).join('');
      const notes = (b.notes || []).length
        ? `<ul class="cpdf-ul">${b.notes.map((n) => `<li>${escHtml(n)}</li>`).join('')}</ul>`
        : '';
      return `<div class="cpdf-block">${h}${q}${en}${paras}${tpl}${tpls}${notes}</div>`;
    }
    if (t === 'rulePair') {
      const items = (b.items || []).length
        ? `<ul class="cpdf-ul" style="margin-bottom:8px;">${b.items.map((x) => `<li>${escHtml(x)}</li>`).join('')}</ul>`
        : '';
      const w = b.wrong ? `<div class="cpdf-pair-wrong"><div class="cpdf-tag-small">Chưa chuẩn</div><div>${escHtml(b.wrong)}</div></div>` : '';
      const r = b.right ? `<div class="cpdf-pair-right"><div class="cpdf-tag-small">Cách dùng chuẩn</div><div>${escHtml(b.right)}</div></div>` : '';
      const why = b.why ? `<div class="deck-causal-note"><strong>Vì sao:</strong> ${escHtml(b.why)}</div>` : '';
      return `<div class="cpdf-block">${h}${items}${w}${r}${why}</div>`;
    }
    if (t === 'bridging') {
      const bef = b.before ? `<div class="cpdf-pair-wrong"><div class="cpdf-tag-small">Câu nền (Band 4.5–5.0)</div><div>${escHtml(b.before)}</div></div>` : '';
      const aft = b.after ? `<div class="cpdf-pair-right"><div class="cpdf-tag-small">Câu nâng cấp (Band 6.5)</div><div>${escHtml(b.after)}</div></div>` : '';
      const moves = (b.moves || []).length
        ? `<ul class="cpdf-ul">${b.moves.map((m) => `<li>${escHtml(m)}</li>`).join('')}</ul>`
        : '';
      return `<div class="cpdf-block">${h}${bef}${aft}${moves}</div>`;
    }
    if (t === 'vocabGroups') {
      const gs = (b.groups || []).map((g) => `
        <div class="cpdf-vocab-group">
          <div class="cpdf-vocab-label">${escHtml(g.label)}</div>
          <ul class="cpdf-ul">${(g.items || []).map((x) => `<li>${escHtml(x)}</li>`).join('')}</ul>
        </div>
      `).join('');
      return `<div class="cpdf-block">${h}${gs}</div>`;
    }
    if (t === 'caseStudy') {
      const q = b.question ? `<div class="cpdf-model-box"><strong>Đề bài:</strong> ${escHtml(b.question)}</div>` : '';
      const d = b.data ? `<p class="cpdf-concept" style="margin-bottom:8px;"><strong>Số liệu:</strong> ${escHtml(b.data)}</p>` : '';
      const p = b.plan ? `<div class="deck-causal-note" style="margin-bottom:8px;"><strong>Hướng xử lý:</strong> ${escHtml(b.plan)}</div>` : '';
      const g = (b.guidance || []).length
        ? `<ul class="cpdf-ul">${b.guidance.map((x) => `<li>${escHtml(x)}</li>`).join('')}</ul>`
        : '';
      return `<div class="cpdf-block">${h}${q}${d}${p}${g}</div>`;
    }
    return '';
  }

  function openCoreFullText(lesson) {
    const backdrop = document.getElementById('fullTextBackdrop');
    const ftMeta = document.getElementById('ftMeta');
    const ftTitle = document.getElementById('ftTitle');
    const ftBody = document.getElementById('ftBody');
    if (!backdrop || !ftBody) return;
    if (ftMeta) ftMeta.textContent = `${lesson.part.toUpperCase()} · ${lesson.sourcePages} · ${lesson.cards.length} KHUNG`;
    if (ftTitle) ftTitle.textContent = lesson.title;
    ftBody.innerHTML = lesson.cards.map((c) => `
      <div style="margin-bottom:20px;padding-bottom:14px;border-bottom:1px solid #E2E8F0;">
        <div style="font-size:12px;font-weight:700;color:var(--crimson,#B91C1C);margin-bottom:4px;">
          KHUNG ${c.cardNo}/${lesson.cards.length} · ${escHtml(c.groupLabel.toUpperCase())}
        </div>
        <h3 style="font-size:16px;font-weight:700;color:var(--navy,#1E3A5F);margin:0 0 10px 0;">${escHtml(c.title)}</h3>
        ${getSvgMarkup(c.svg)}
        ${(c.blocks || []).map(renderBlockHtml).join('')}
      </div>
    `).join('');
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
  }

  function closeCoreDeck() {
    activeLessonId = null;
    const overlay = document.getElementById('deckOverlay');
    if (overlay) {
      overlay.classList.add('hidden');
      overlay.setAttribute('aria-hidden', 'true');
    }
    renderCorePanel();
  }

  function renderCoreDeck() {
    const lesson = coreById[activeLessonId];
    const overlay = document.getElementById('deckOverlay');
    const shell = document.getElementById('deckShell');
    if (!lesson || !overlay || !shell) return;

    const total = lesson.cards.length;
    const card = lesson.cards[activeCardIdx];
    const isLast = activeCardIdx >= total - 1;
    const nextCard = !isLast ? lesson.cards[activeCardIdx + 1] : null;
    const nextText = isLast
      ? `Hoàn thành bài học (${total}/${total} khung)`
      : `Tiếp: Khung ${nextCard.cardNo}/${total}`;

    const segs = lesson.cards
      .map((_, i) => `<span class="deck-seg ${i < activeCardIdx ? 'done' : i === activeCardIdx ? 'active' : ''}"></span>`)
      .join('');

    shell.innerHTML = `
      <header class="deck-top">
        <div class="deck-top-bar">
          <button type="button" class="icon-btn" data-cpdf-close="1" aria-label="Đóng bài học">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          <button type="button" class="deck-fulltext-btn" data-cpdf-fulltext="1">
            Xem trọn bộ ${total} khung
          </button>
        </div>
        <div class="deck-meta-line">${escHtml(lesson.part.toUpperCase())} · ${escHtml(lesson.sourcePages)} · KHUNG ${card.cardNo}/${total}</div>
        <div class="deck-seg-bar" aria-hidden="true">${segs}</div>
      </header>

      <div class="deck-body" id="deckStepViewport">
        <div class="deck-step-head">
          <div class="deck-step-kicker">${escHtml(card.group)} · ${escHtml(card.groupLabel.toUpperCase())}</div>
          <h2 id="deckStepTitle" class="deck-step-title">${escHtml(card.title)}</h2>
        </div>
        ${getSvgMarkup(card.svg)}
        ${(card.blocks || []).map(renderBlockHtml).join('')}
      </div>

      <footer class="deck-bottom">
        ${activeCardIdx > 0 ? `<button type="button" class="deck-prev-btn" data-cpdf-prev="1">Quay lại</button>` : ''}
        <button type="button" class="deck-next-btn ${isLast ? 'finish' : ''}" data-cpdf-next="1">
          ${escHtml(nextText)}
        </button>
      </footer>
    `;

    overlay.classList.remove('hidden');
    overlay.setAttribute('aria-hidden', 'false');
    const vp = document.getElementById('deckStepViewport');
    if (vp) vp.scrollTop = 0;
  }

  function openCoreLesson(id) {
    const lesson = coreById[id];
    if (!lesson) return false;
    activeLessonId = id;
    activeCardIdx = 0;
    renderCoreDeck();
    return true;
  }

  function buildCorePanelHtml() {
    if (!coreData || !Array.isArray(coreData.lessons)) return '';
    const doneMap = loadDoneMap();
    const totalCount = coreData.lessons.length;
    const doneCount = coreData.lessons.filter((l) => doneMap[l.id]).length;

    const filtered = activeFilter === 'all'
      ? coreData.lessons
      : coreData.lessons.filter((l) => l.skill === activeFilter);

    const filterBtns = SKILL_ORDER.map((sk) => {
      const cnt = sk === 'all' ? totalCount : coreData.lessons.filter((l) => l.skill === sk).length;
      return `<button type="button" class="cpdf-filter-btn ${activeFilter === sk ? 'active' : ''}" data-cpdf-filter="${sk}">${SKILL_LABELS[sk]} (${cnt})</button>`;
    }).join('');

    const rows = filtered.map((l) => {
      const done = Boolean(doneMap[l.id]);
      return `
        <button type="button" class="cpdf-item" data-cpdf-open="${escHtml(l.id)}">
          <div class="cpdf-item-main">
            <div class="cpdf-item-meta">${escHtml(SKILL_LABELS[l.skill] || l.part)} · ${escHtml(l.sourcePages)} · ${l.cards.length} khung</div>
            <div class="cpdf-item-title">${escHtml(l.title)}</div>
            <p class="cpdf-item-desc">${escHtml(l.summary)}</p>
          </div>
          ${done ? '<span class="done-mark">Đã xong</span>' : '<span class="tag-navy">Học</span>'}
        </button>
      `;
    }).join('');

    return `
      <section class="cpdf-panel" id="corePdfPanel" data-core-injected="1">
        <div class="cpdf-head">
          <div>
            <h2 class="cpdf-title">Giáo trình chuẩn Core PDF (17 học phần)</h2>
            <p class="cpdf-sub">Đủ 100% kiến thức từ 181 trang tài liệu gốc, chia thành 134 khung đọc ngắn gọn, không trắc nghiệm.</p>
          </div>
          <span class="cpdf-badge">${doneCount}/${totalCount} bài</span>
        </div>
        <div class="cpdf-filters">${filterBtns}</div>
        <div class="cpdf-list">${rows}</div>
        <div class="cpdf-ext-note">Các học phần phía dưới thuộc nhóm mở rộng ngoài giáo trình PDF (31 bài bổ sung).</div>
      </section>
    `;
  }

  function renderCorePanel() {
    if (!coreData) return;
    const appMain = document.getElementById('appMain');
    if (!appMain) return;

    // Only inject on Home or Knowledge tabs
    const activeNav = document.querySelector('.bottom-nav .nav-item.active');
    const tab = activeNav ? activeNav.getAttribute('data-tab') : 'home';
    if (tab !== 'home' && tab !== 'knowledge') {
      const existing = document.getElementById('corePdfPanel');
      if (existing) existing.remove();
      return;
    }

    const existing = document.getElementById('corePdfPanel');
    const html = buildCorePanelHtml();
    if (existing) {
      existing.outerHTML = html;
    } else {
      appMain.insertAdjacentHTML('afterbegin', html);
    }
  }

  function wireEvents() {
    // Capture clicks for Core PDF panel & intercept legacy [data-open-deck] when ID matches Core PDF
    document.addEventListener('click', (e) => {
      const t = e.target;

      // Filter chips inside Core PDF panel
      const fBtn = t.closest('[data-cpdf-filter]');
      if (fBtn) {
        activeFilter = fBtn.getAttribute('data-cpdf-filter') || 'all';
        renderCorePanel();
        return;
      }

      // Open lesson from Core PDF panel
      const openBtn = t.closest('[data-cpdf-open]');
      if (openBtn) {
        const id = openBtn.getAttribute('data-cpdf-open');
        if (openCoreLesson(id)) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
        return;
      }

      // Deck navigation when Core PDF deck is active
      if (activeLessonId) {
        if (t.closest('[data-cpdf-close]')) {
          e.preventDefault();
          e.stopImmediatePropagation();
          closeCoreDeck();
          return;
        }
        if (t.closest('[data-cpdf-fulltext]')) {
          e.preventDefault();
          e.stopImmediatePropagation();
          const lesson = coreById[activeLessonId];
          if (lesson) openCoreFullText(lesson);
          return;
        }
        if (t.closest('[data-cpdf-prev]')) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (activeCardIdx > 0) {
            activeCardIdx -= 1;
            renderCoreDeck();
          }
          return;
        }
        if (t.closest('[data-cpdf-next]')) {
          e.preventDefault();
          e.stopImmediatePropagation();
          const lesson = coreById[activeLessonId];
          if (!lesson) return;
          if (activeCardIdx < lesson.cards.length - 1) {
            activeCardIdx += 1;
            renderCoreDeck();
          } else {
            markCoreDone(lesson.id);
            closeCoreDeck();
          }
          return;
        }
      }

      // Intercept legacy [data-open-deck] if it belongs to Core PDF
      const legacyBtn = t.closest('[data-open-deck]');
      if (legacyBtn && coreData) {
        const lid = legacyBtn.getAttribute('data-open-deck');
        if (lid && coreById[lid]) {
          e.preventDefault();
          e.stopImmediatePropagation();
          openCoreLesson(lid);
        }
      }
    }, true);

    // Wrap window.openLessonDeck so programmatic calls also open Core PDF cards[]
    const origOpen = window.openLessonDeck;
    window.openLessonDeck = function (idOrNum, startStep) {
      if (coreData && idOrNum && coreById[String(idOrNum)]) {
        openCoreLesson(String(idOrNum));
        return;
      }
      if (typeof origOpen === 'function') {
        origOpen(idOrNum, startStep);
      }
    };

    // Observe #appMain re-renders so Core PDF panel stays visible on Home & Knowledge tabs
    const appMain = document.getElementById('appMain');
    if (appMain) {
      let timer = null;
      const obs = new MutationObserver(() => {
        if (document.getElementById('corePdfPanel')) return;
        clearTimeout(timer);
        timer = setTimeout(renderCorePanel, 30);
      });
      obs.observe(appMain, { childList: true });
    }
  }

  async function init() {
    injectStyles();
    wireEvents();
    try {
      const resp = await fetch('./data/core_pdf_lessons.json?v=21', { cache: 'no-cache' });
      if (!resp.ok) return;
      coreData = await resp.json();
      coreById = {};
      (coreData.lessons || []).forEach((l) => {
        coreById[l.id] = l;
      });
      renderCorePanel();
    } catch (err) {
      console.warn('Core PDF Engine load skipped:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
